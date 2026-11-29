// Revision questions for the Amazon and Hydrow stories. Every answer restates facts from
// AmazonExperience.jsx, HydroExperience.jsx or the resume (Nov 2026); nothing new is claimed.

export const amazonQuestions = [
  {
    q: "What problem were you solving on Redshift?",
    a: "JDBC, ODBC and the Python driver can ask for only some objects, for example only the views, but the SHOW command underneath them only took a LIKE pattern on the object name. The driver fetched every row and filtered on the client, and a legacy cap of about 100,000 rows applied before that filter, so matches past the cap never arrived.",
  },
  {
    q: "What did you build?",
    a: "Server-side WHERE filtering in C++ for SHOW TABLES, SCHEMAS, COLUMNS and GRANTS. The server filters first, and the row cap and LIMIT count only matching rows instead of the unfiltered catalog.",
  },
  {
    q: "Why reuse PostgreSQL's analyzer and executor instead of writing a new evaluator?",
    a: "It keeps SELECT semantics: type coercion (table_name = 42 is accepted because PostgreSQL inserts the cast), SQL NULL behaviour (a comparison with NULL is unknown and IS NULL is what matches) and the same LIKE, ILIKE and IN rules. A separate evaluator would drift from what users already expect from SELECT.",
  },
  {
    q: "SHOW has no table. How does the analyzer resolve column names in the WHERE clause?",
    a: "I built a synthetic range-table entry from the command's result descriptor. Analysis then resolves table_type, table_name and ordinal_position the way it would for a SELECT.",
  },
  {
    q: "Which expressions are supported, and how are the rest rejected?",
    a: "Equality and inequality, LIKE and NOT LIKE, ILIKE and NOT ILIKE, IN and NOT IN, IS NULL and IS NOT NULL, AND, OR, NOT, parentheses, string literals and bound parameters: 13 operators in all. A walker keeps that subset and rejects the rest with a specific error (unknown column, function call, subquery, aggregate, window). The walker is the compatibility promise.",
  },
  {
    q: "How does evaluation work per row, and how did you keep memory flat?",
    a: "ExecPrepareExpr builds the runtime tree once per statement. Each candidate becomes a heap tuple and ExecQual keeps or drops it. Buffered callers (TABLES, SCHEMAS, COLUMNS) keep matches and sort; streaming callers (GRANTS) evaluate and emit immediately. The tuple lives in a scratch context emptied after each match, so the peak stays about one tuple (around 300 bytes) instead of roughly 6 MB for 20,000 rows.",
  },
  {
    q: "Where did the 21x speedup come from, and was it always that large?",
    a: "From narrowing: for supported name-based filters the source is asked for less, so it scans less of the catalog, but the full WHERE still decides which rows come back, so results are identical. Exact-name lookups on 30K tables went from about 2.7 s to 127 ms. A broad filter that still matches most rows was only about 1.3x faster.",
  },
  {
    q: "How did you test it?",
    a: "Parse-analyze tests for the valid and rejected shapes, end-to-end tests for equality, IN, LIKE, ILIKE, AND, OR, IS NULL, NOT LIKE and LIMIT, and edge cases: an empty list returns before any executor state is built, NULL comparisons, implicit casts, a legacy path that errors instead of ignoring the clause, no extra work without a WHERE, and PG_TRY / PG_CATCH clearing executor state before rethrowing. It ran behind a feature flag.",
  },
  {
    q: "What happens if an old code path receives a WHERE clause?",
    a: "A legacy discovery path that still sees WHERE raises an error, so an old path can never silently ignore the predicate and return unfiltered rows.",
  },
  {
    q: "What was left unfinished?",
    a: "It was implemented and validated in review; production driver integration remained a follow-up. The official JDBC driver does not emit the predicate yet. I proved the driver side with a patched demo driver: materialized-view discovery went from 0 rows to all 40, and rows fetched dropped from about 2,041 to 40 (about 2.2x faster). Projection stayed a separate feature.",
  },
];

export const hydrowQuestions = [
  {
    q: "What was LYQUID, and where did your work sit?",
    a: "LYQUID is Hydrow's strength product, added beside the rowing experience. One strength workout touches four surfaces: Allegrow (the Next.js studio where a producer builds the video), the NestJS and TypeORM workout API, HyAdmin (the Next.js operations console) and the member site. I authored changes in each of them.",
  },
  {
    q: "Walk me through the firmware diagnostics tool.",
    a: "The firmware team can inspect any strength session from its workout ID: a NestJS lookup endpoint, the log fetched from S3, and a dependency-free TypeScript protobuf decoder that charts 7 signals per handle. Sampling defaults to 20 Hz and drops frequencies above 25 Hz so the chart stays readable; left and right series can be combined in contrasting colours; force in pounds sits with the position trace and range-of-motion lines; and a permalink reopens the same chart instead of asking someone to re-upload the file.",
  },
  {
    q: "Which APIs did you add, and how did you test them?",
    a: "Workout history for a single workout, interval stats returned with the internal workout-by-id response, custom routines, body-focus tags (copied by the video sync job) and max-weight fields, with rower movement weight storing a max one-rep max in newtons. One interval-stats mapper is shared across two endpoints, and the new flows are covered by 15 Jest end-to-end tests.",
  },
  {
    q: "Tell me about a bug you fixed.",
    a: "A merge had dropped the accessory adjustment on starting weight and max weight, and I restored that logic. Separately, a zero total no longer divides by zero when muscle usage is computed.",
  },
  {
    q: "How did you stop producers from publishing a workout the player cannot run?",
    a: "I added 3 save-time rules in Allegrow that block invalid workout videos. Two examples: a single-set tag has to apply to every movement (the annotation and its enforcement landed together), and an athlete-led bodyweight movement needs an intro duration and a work duration instead of a silent zero. Autosave also shows when the draft was last saved, so a producer can tell the write succeeded.",
  },
  {
    q: "What did you build for scheduling routines?",
    a: "Allegrow's routine list and editor in React and Next.js, so a producer can save an athlete-developed routine now and publish it at a chosen time.",
  },
  {
    q: "Did you do any frontend performance work?",
    a: "For hour-long workout logs I halved the plotted chart points from 360K to 180K with time-based downsampling, and memoized the rowing-log parsing so re-renders no longer re-parse the log.",
  },
  {
    q: "What would you not claim from this co-op?",
    a: "Anything without commit history behind it. Log-plot scripts with no author history are left out of the story, and a PDF viewer at the end of May was only a proof of concept.",
  },
];
