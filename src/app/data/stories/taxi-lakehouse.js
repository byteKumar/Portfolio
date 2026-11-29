const story = {
  slug: "taxi-lakehouse",
  kind: "project",
  title: "NYC taxi lakehouse",
  summary:
    "Batch and incremental DuckDB, dbt and Dagster pipeline over 98.3M NYC taxi trips; one new month builds in 6.99 s, not 35.62 s.",
  role: "Solo project",
  period: "Nov 2026",
  links: [{ label: "GitHub", href: "https://github.com/byteKumar/taxi-lakehouse" }],
  stack: ["Python", "DuckDB", "dbt", "Dagster", "Parquet", "PyArrow", "pytest", "GitHub Actions"],
  pitch:
    "I built a lakehouse that turns 25 months of public NYC TLC yellow and green taxi records, 98,275,510 trips in 1.69 GB of Parquet, into tested facts and marts with DuckDB, dbt and Dagster, on one Mac with no cloud account. Bad rows go to a quarantine table with exactly one reason code instead of being dropped, so I can prove for each of the 50 partitions that bronze equals facts plus rejects: 98,275,510 = 92,362,220 + 5,913,290. Every model is incremental by service and month, driven by a watermark on the bronze load log, so adding a month takes 6.99 s against 35.62 s for a full rebuild, with all 45 dbt tests included. Running the same month twice through Dagster leaves every row count unchanged.",
  numbers: [
    { value: "98.3M", label: "trips over 25 months (2024-09 to 2026-09), 1.69 GB of raw Parquet" },
    { value: "6.99 s", label: "to add one new month, vs 35.62 s for a full rebuild (medians of 3, tests included)" },
    { value: "50 of 50", label: "partitions where bronze rows = fct_trips + rejected_trips" },
    { value: "45", label: "dbt tests: 44 pass, 1 warns by design, 0 fail" },
  ],
  sections: [
    {
      title: "Why I built it",
      paragraphs: [
        "The NYC TLC publishes yellow and green taxi trips as one Parquet file per service per month, about 6 to 8 weeks after the month ends. The data is messy in ways a real pipeline has to handle: files can be republished, columns appear over time (cbd_congestion_fee from 2025-01, request_source from 2026-06), and many rows are bad. 3.6% of yellow rows have a negative fare or total, from refunds and voids.",
        "The project is built around four questions, each answered with a measurement: does every raw row end up somewhere I can count, how much cheaper is one new month than a full rebuild, does re-running a month change anything, and does month partitioning actually make queries faster. Everything runs with Python 3.12, no Docker and no cloud account.",
      ],
    },
    {
      title: "How it works",
      paragraphs: [
        "Three layers. Bronze is the raw files plus a load log. Silver, in dbt, puts both services into one schema and splits rows into valid and quarantined. Gold, in dbt, holds the fact table, two dimensions and two marts. Dagster runs the ingest and dbt build for the selected months.",
      ],
      steps: [
        "Ingest (pipeline/ingest.py) handles one (service, month) file at a time, in 4 worker threads. It sends a HEAD request first: if the ETag and size match the last good load and the local file still has the recorded SHA-256, it skips. Otherwise it streams the file to a .part file, hashes it, reads its row count (which also proves it is Parquet) and swaps it in with os.replace, which is atomic.",
        "Every attempt, whether loaded, replaced, skipped or failed, becomes a row in bronze.load_log with the checksum, row count and timing. Files land in Hive folders: service=/year=/month=.",
        "A dbt macro reads the raw Parquet in place with read_parquet: Hive partitioning on, Hive types declared explicitly, union_by_name, and file_row_number. An empty, typed UNION ALL BY NAME branch adds columns that older files lack, so staging always binds.",
        "Staging views (stg_yellow_trips, stg_green_trips) rename and type both services into one schema. One row per raw row, no filtering.",
        "int_trips_checked unions both services, builds a deterministic trip_id from service, source month and row position in the file, and assigns at most one reject reason from 7 ordered rules. The first match wins.",
        "rejected_trips (an incremental table) keeps every bad row with its reason. silver_trips (a view) keeps valid rows joined to the 265 taxi zones.",
        "Gold: fct_trips is incremental by (service, pickup_month); dim_zone and dim_date are small tables; mart_daily_revenue_by_borough and mart_airport_trip_share are incremental by the same partitions.",
        "Incremental logic: meta.partition_watermark stores the bronze load_id each model last built for each partition. If load_log has a newer loaded or replaced load_id, the partition is stale. A pre-hook deletes it, the model re-inserts it, and a post-hook records the new mark.",
        "dbt build runs each model's tests before its children, so a failing test stops everything downstream. Dagster has monthly-partitioned assets, a job, a schedule on the 20th of each month, and a single-run backfill policy.",
      ],
    },
    {
      title: "Key decisions",
      items: [
        {
          title: "Quarantine bad rows instead of dropping them",
          body: "Each bad row goes to rejected_trips with exactly one reason code. Because every raw row lands in exactly one place, bronze = valid + rejected can be checked per partition, and rules can be re-checked later without the raw files. The cost is storage for 5,913,290 rejected rows, and rule order decides the reason a row with several problems gets.",
        },
        {
          title: "Incremental partitions driven by a watermark",
          body: "A partition is one raw file, (service, month). New months and months TLC republishes are both picked up, and re-runs replace rows instead of appending. The month list is compiled into the SQL, so DuckDB opens only that month's files. The cost: dbt tests still scan whole tables, and a logic change such as a new reject threshold needs --full-refresh.",
        },
        {
          title: "Tests block downstream models",
          body: "dbt build tests each model before building its children, and Dagster turns dbt tests into asset checks. A broken partition never reaches the marts, and the run exits non-zero. The cost: the model that failed its own test is already written. Write-audit-publish would fix that at about 2× the disk.",
        },
        {
          title: "Read the raw Parquet in place",
          body: "Bronze is the raw files in Hive folders, not a copy inside DuckDB. Month filters skip whole files. The cost: bronze is only as reliable as the folder layout, and Hive types must be declared because auto-detection reads month=09 as VARCHAR.",
        },
        {
          title: "Single-run backfills",
          body: "DuckDB allows one writer at a time. So a Dagster backfill of 12 months launches one run that passes all 12 months to one ingest and one dbt build, instead of 12 runs fighting over the writer lock. The cost is that months are not processed in parallel.",
        },
        {
          title: "A trip_id derived from the file",
          body: "trip_id = service code × 10^15 + (year × 100 + month) × 10^8 + row position in the raw file. It needs no sequence and is stable across rebuilds as long as the file is unchanged. Silver also rejects pickups outside the file's month, so one raw file maps to exactly one fct_trips partition.",
        },
        {
          title: "silver_trips is a view, not a table",
          body: "To stay within the disk budget, gold.fct_trips is the only large materialized copy of the trips. Partition filters on the source year and month push down through the view to the Parquet scan.",
        },
      ],
    },
    {
      title: "How I tested and measured it",
      paragraphs: [
        "All timings were measured on an Apple M3 (8 cores, 16 GB) with DuckDB capped at 6 GB and 4 dbt threads. The Mac was shared with six other projects, so each timed run first waited until no other benchmark was running and the 1-minute load average was below 4, and recorded the load it started at. I report the median, never the best run, and every run is saved in bench/results/*.json.",
        "Correctness has two layers. 45 dbt tests run inside every build: 41 generic tests (unique, not_null, accepted_values, relationships, plus two custom ones, expression_is_true and unique_combination_of_columns) and 4 singular tests (bronze reconciliation, no future dates, pickup in partition month, marts match facts). 22 pytest tests run the real code: ingest against a local HTTP server, dbt models on hand-built rows, quality gates that tamper with the data on purpose, and the Dagster job.",
        "CI (GitHub Actions) runs scripts/ci_pipeline.sh on an 8,000-row sample cut from real TLC files: it serves the sample over HTTP, ingests it, runs dbt build with all tests twice, then runs pytest. Run 43897711477 passed: 55 pass and 1 warn in the pipeline step, and 22 pytest tests.",
      ],
      bullets: [
        "Rejected rows by reason: NEGATIVE_FARE 3,333,632; ZERO_DISTANCE 2,569,152; DROPOFF_BEFORE_PICKUP 4,857; ABSURD_DISTANCE (over 100 mi) 4,648; PICKUP_OUTSIDE_FILE_MONTH 1,001; UNKNOWN_ZONE 0; MISSING_TIMESTAMP 0. Total 5,913,290, 6.0% of rows.",
        "The one warning is fct_trips_longer_than_24h: 513 valid trips last more than 24 h (the longest is about 11.9 days). Long trips are not a reject rule, so that test has severity warn.",
        "Tamper tests: deleting the rejected rows fails assert_bronze_reconciles; duplicating one fact row fails both unique_fct_trips_trip_id and the reconciliation; a future-dated trip fails the build and blocks the marts.",
        "Dagster tests: one partition run, a backfill range that is one run and idempotent, a missing source file that fails the run before dbt, a failing dbt test that fails the run, and definitions that load without dbt on PATH.",
      ],
      table: {
        head: ["Measurement", "Result"],
        rows: [
          ["Full rebuild, --full-refresh, 25 months (3 runs)", "23.37 s, 35.62 s, 49.82 s; median 35.62 s"],
          ["One new month, 2026-09, 3,922,720 rows, incremental (3 runs)", "8.07 s, 6.54 s, 6.99 s; median 6.99 s"],
          ["Download of the new month (68.5 MB)", "1.35 s, measured once"],
          ["2026-09 run twice through Dagster", "3,922,720 bronze = 3,760,044 fct + 162,676 rejected both times; sum(trip_id) unchanged"],
          ["Partitioned vs single file, Q2 to Q4 (one month or quarter, no join)", "3.10× to 3.85× faster"],
          ["Partitioned vs single file, Q1 (one month, joins zones)", "0.66× (slower)"],
          ["Partitioned vs single file, Q5 control (all months, no filter)", "2.19× faster"],
        ],
      },
    },
    {
      title: "What broke and what I learned",
      items: [
        {
          title: "Out of memory on the first gold build",
          body: "ORDER BY pickup_month over 88M wide rows hit the 6 GB DuckDB limit. I removed the sort. Incremental runs insert one month at a time, so those row groups stay clustered by month anyway; a full rebuild interleaves months.",
        },
        {
          title: "DuckDB never shrinks its file",
          body: "Three --full-refresh runs grew warehouse.duckdb from 3.1 to 6.95 GB (13,460 of 26,722 blocks free) and pushed free disk down to 5.7 GB. Freed blocks are reused but never returned to the OS. I compacted it by copying bronze.load_log to a fresh file and rebuilding, since every other table can be rebuilt from the raw files.",
        },
        {
          title: "Schema drift hidden by the data",
          body: "cbd_congestion_fee and request_source exist only in newer files. The full range worked by luck, because union_by_name only knows the columns of the files present. A test with only 2024 files failed. The fix is an explicit schema contract: an empty, typed UNION ALL BY NAME branch.",
        },
        {
          title: "Partitioning made one query slower",
          body: "Q1 ran at 0.66× when partitioned. EXPLAIN on a 3-month copy showed pruning worked (it read 1 of 3 files), but after the Hive filter DuckDB estimated the trips side at about 1 row, so it built the hash table on millions of trips instead of the 265 zones. Same 3-month data: 0.018 s vs 0.063 s. I left the query as written instead of tuning it to the layout.",
        },
        {
          title: "My baseline was already well pruned",
          body: "The single file was mostly ordered by month: only 55 of its 752 row groups can contain 2026-03 by their min/max statistics, so DuckDB already skips about 93% of it. Partitioning still won 3.10× to 3.85× on filtered queries without joins, but a randomly ordered file would show a larger gain.",
        },
        {
          title: "Tests set the floor for an incremental run",
          body: "In the new-month run the models took about 1.8 s. The rest of the 6.99 s is dbt tests, which scan whole tables, for example unique on 92M trip_ids.",
        },
        {
          title: "Noisy timings on a shared machine",
          body: "Full rebuilds ranged from 23.37 s to 49.82 s on identical data, and fct_trips alone took 16.4 s, 17.3 s and 33.9 s. The script waited 442 s and 564 s for quiet before runs 2 and 3, but the gate cannot stop other work from starting mid-run. That is why I report medians and keep every run.",
        },
        {
          title: "Smaller bugs along the way",
          body: "A trip_id int32 overflow (202412 × 10^8 overflows int32, so the code casts to bigint first), Hive auto-typing month=09 as VARCHAR, relative paths baked into views, a CTE/alias name clash, an unbounded watermark table, and dagster dev failing when the venv is not on PATH, which now has a regression test.",
        },
        {
          title: "Not done or not verified",
          body: "No write-audit-publish step, so a model that fails its own test stays written. The Dagster schedule was defined and validated but has not been seen firing on its own. Full rebuild and new month have 3 runs each; downloads and exports were measured once. Free disk briefly fell to 2.7 GB during the partitioning benchmark.",
        },
      ],
    },
  ],
  code: [
    {
      title: "Reject rules: first match wins",
      lang: "sql",
      file: "dbt/models/silver/int_trips_checked.sql",
      source: "    case\n        when u.pickup_at is null or u.dropoff_at is null           then 'MISSING_TIMESTAMP'\n        when u.pickup_at <  make_date(u.src_year, u.src_month, 1)\n          or u.pickup_at >= make_date(u.src_year, u.src_month, 1) + interval 1 month\n                                                                     then 'PICKUP_OUTSIDE_FILE_MONTH'\n        when u.dropoff_at < u.pickup_at                             then 'DROPOFF_BEFORE_PICKUP'\n        when u.fare_amount < 0 or u.total_amount < 0                then 'NEGATIVE_FARE'\n        when u.trip_distance_mi is null or u.trip_distance_mi <= 0  then 'ZERO_DISTANCE'\n        when u.trip_distance_mi > {{ var('max_trip_miles', 100) }}  then 'ABSURD_DISTANCE'\n        when pz.location_id is null or dz.location_id is null       then 'UNKNOWN_ZONE'\n    end                                                          as reject_reason",
    },
    {
      title: "Which partitions are stale",
      lang: "sql",
      file: "dbt/macros/partitions.sql",
      source: "    {% set q %}\n        with latest as ({{ latest_loads_sql() }}),\n        done as (\n            select service, year_month, max(load_id) as load_id\n            from meta.partition_watermark where model = '{{ model_name }}'\n            group by service, year_month\n        )\n        select l.service || '|' || l.year_month\n        from latest l left join done d using (service, year_month)\n        where d.load_id is null or l.load_id > d.load_id\n        order by 1\n    {% endset %}",
    },
  ],
  questions: [
    {
      q: "How do you prove no rows were lost or duplicated?",
      a: "A singular dbt test, assert_bronze_reconciles, compares for every (service, month) the row count in bronze.load_log with fct_trips rows plus rejected_trips rows, using full joins so a missing partition also fails. On the full data it holds for all 50 partitions: 98,275,510 = 92,362,220 + 5,913,290. pytest tampers on purpose: deleting the rejected rows or duplicating one fact row makes the test fail and the run exit non-zero.",
    },
    {
      q: "Walk me through the incremental logic. What happens when TLC republishes a month?",
      a: "Ingest compares the remote ETag and size and the local SHA-256 with the last good load. If the bytes changed, it downloads to a .part file, checks it is Parquet, swaps it in with os.replace and logs a 'replaced' row with a new load_id. Each incremental model then sees that partition's latest load_id is newer than its mark in meta.partition_watermark, deletes the partition, re-inserts it and updates the mark. A republished month is rebuilt exactly like a brand-new one.",
    },
    {
      q: "Why DuckDB, dbt and Dagster instead of Spark or a cloud warehouse?",
      a: "It all runs on one Mac with Python 3.12, no Docker and no cloud account, and DuckDB reads the raw Parquet in place, so the 1.69 GB of raw data is never copied. At this scale a full rebuild of 98.3M rows with all 45 tests has a median of 35.62 s. The costs: DuckDB allows one writer, so backfills run as one run, and its file never shrinks (3.1 to 6.95 GB after three full refreshes).",
    },
    {
      q: "Why quarantine bad rows instead of filtering them out?",
      a: "So every raw row ends up in exactly one place and the counts can be proven per partition. Rules can also be re-checked from rejected_trips without the raw files. The trade-off is storing 5,913,290 extra rows, and with first-match-wins ordering, a row with several problems only records the first reason.",
    },
    {
      q: "Your partitioned layout made one query slower. Why?",
      a: "Not because pruning failed: on a 3-month copy, Q1 read 1 of 3 files as it should. After the Hive filter, DuckDB estimated the trips side of the join at about 1 row and built the hash table on the trips instead of the 265 zones; on the single file it estimated about 179K rows and built on the zones. I left the query as written. The other filtered queries were 3.10× to 3.85× faster.",
    },
    {
      q: "What makes a re-run idempotent?",
      a: "Ingest skips a month whose ETag, size and checksum are unchanged and logs it as 'skipped'. Incremental models delete a partition before inserting it, the watermark table replaces its mark instead of appending, and trip_id comes from the file itself, so the same file gives the same ids. Running 2026-09 twice through Dagster gave 3,922,720 bronze = 3,760,044 fct + 162,676 rejected both times, with sum(trip_id) unchanged.",
    },
    {
      q: "What happens when a dbt test fails?",
      a: "dbt build exits non-zero and skips every model downstream of the failing test, and in Dagster the asset check fails the run. The weakness is that the model that failed its own test is already written. Write-audit-publish (build to staging, test, swap) would close that at about 2× the disk.",
    },
    {
      q: "Why does one new month take 6.99 s and not under 2 s?",
      a: "The incremental run processed only yellow|2026-09 and green|2026-09, and the models took about 1.8 s. The rest is dbt tests, which are not incremental and scan whole tables, for example unique on 92M trip_ids. So the tests set the floor for an incremental run.",
    },
    {
      q: "How did you handle columns that only exist in some months?",
      a: "read_parquet with union_by_name fills missing columns with NULL, but only for columns that exist in at least one file present. A test run with only 2024 files failed because cbd_congestion_fee did not exist at all. The fix was an empty, typed UNION ALL BY NAME branch listing the optional columns per service, so staging always binds; silver then treats fees that did not exist as 0.",
    },
    {
      q: "How is it orchestrated and scheduled?",
      a: "Dagster has two monthly-partitioned assets: bronze/load_log (the Python ingest) and the dbt project, which runs dbt build with the selected months passed as a var. The newest partition is the month before last because TLC publishes 6 to 8 weeks late, and a schedule runs it on the 20th of each month at 06:00. The schedule was validated but has not been seen firing on its own yet.",
    },
  ],
  terms: [
    { term: "Bronze / silver / gold", def: "Lakehouse layers: raw data as delivered, cleaned and validated rows, and facts, dimensions and marts ready for analysis." },
    { term: "Hive partitioning", def: "Storing files in key=value folders such as service=yellow/year=2026/month=09, so the folder names become columns and filters can skip whole files." },
    { term: "Watermark", def: "A record of how far processing got; here, the bronze load_id each model last built for each (service, month)." },
    { term: "Idempotent", def: "Running the same job twice leaves the same result as running it once." },
    { term: "Quarantine table", def: "A table that keeps rejected rows with the reason they failed, instead of deleting them." },
    { term: "Write-audit-publish", def: "Build into a staging location, run the tests, and only then swap the result into place, so failed data is never visible." },
    { term: "Row-group statistics", def: "Min and max values Parquet stores for each chunk of rows, which let a reader skip chunks that cannot match a filter." },
    { term: "Asset check", def: "A data-quality check attached to a Dagster asset; dagster-dbt turns each dbt test into one." },
  ],
};

export default story;
