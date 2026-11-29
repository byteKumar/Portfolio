const story = {
  slug: "pg-durable-queue",
  kind: "project",
  title: "Durable job queue on PostgreSQL",
  summary:
    "A background-job queue built only on PostgreSQL that lost 0 of 1,000,000 jobs across 530 worker SIGKILLs.",
  role: "Solo project",
  period: "Nov 2026",
  links: [{ label: "GitHub", href: "https://github.com/byteKumar/pg-durable-queue" }],
  stack: [
    "TypeScript",
    "Node.js 24",
    "PostgreSQL",
    "Fastify",
    "Prometheus",
    "Grafana",
    "k6",
    "Vitest",
    "Docker Compose",
    "GitHub Actions",
  ],
  pitch:
    "Most services need background jobs that must not be lost when a worker crashes and must not run twice when retried, and most teams already run Postgres. I built a durable job queue in TypeScript that needs nothing but Postgres: a Fastify API enqueues jobs, and worker processes claim them with FOR UPDATE SKIP LOCKED, renew a lease with heartbeats, and get their jobs taken back by a reaper if they die. To prove it, I ran a crash test that SIGKILLed 530 workers across 1,000,000 jobs, with 0 lost jobs and 0 duplicate side effects. It peaks at 12,632 jobs/s on one laptop, SKIP LOCKED drains 1.9× faster than a naive FOR UPDATE at 16 workers, and job wait p99 stays at 19 ms at 2,000 enqueues/s.",
  numbers: [
    {
      value: "0 of 1,000,000",
      label: "jobs lost across 20 crash runs and 530 worker SIGKILLs, with 0 duplicate side effects",
    },
    { value: "12,632 jobs/s", label: "peak drain throughput (4 workers, no-op jobs, median of 3 runs)" },
    { value: "1.9×", label: "SKIP LOCKED vs naive FOR UPDATE at 16 workers (4,596 vs 2,404 jobs/s)" },
    { value: "19 ms", label: "job wait p99 at 2,000 enqueues/s for 60 s, 0% errors" },
  ],
  sections: [
    {
      title: "Why I built it",
      paragraphs: [
        "Background jobs (emails, billing runs, video processing) have two hard rules: a job must not be lost if its worker crashes, and its side effect must not happen twice when it is retried. Many teams already run Postgres, so a queue that needs no Redis and no SQS is a real trade-off: simpler operations in exchange for a throughput ceiling. I wanted to build that trade-off and measure where the ceiling is.",
        "I set five goals before writing code: at-least-once delivery, effectively-once side effects through idempotency keys, no double-claims under concurrent workers, a dashboard for queue depth, latency and retries, and throughput and tail latency from repeatable load tests. The design README said numbers would be added only after they were measured.",
      ],
    },
    {
      title: "How it works",
      paragraphs: [
        "Everything lives in two tables: jobs (status queued, running, done or dead, plus attempts, locked_by and locked_until) and job_effects, which the test handler writes to. Each queue operation in src/queue.ts is one SQL statement. A partial index holds only queued rows in the order the claim reads them, and a second partial index lets the reaper find running jobs with expired locks without scanning finished ones.",
      ],
      steps: [
        "A client sends POST /jobs with a type, a payload and optionally an idempotencyKey, queue, priority, runAt and maxAttempts (default 5). Fastify validates the body and rejects unknown fields, so a client that sends idempotency_key by mistake gets a 400 instead of a job with no dedupe.",
        "Enqueue is one statement: INSERT ... ON CONFLICT (queue, idempotency_key) DO NOTHING, with pg_notify in the same statement. Postgres delivers the notification only when the transaction commits, so a worker can't wake up before the job is visible. The API returns 201 for a new job and 200 with the existing id for a repeated key.",
        "Each worker process holds one dedicated connection that LISTENs on the channel jobs_<queue>, and runs N concurrency slots (default 4). An idle slot waits for a NOTIFY or a 1 s poll. A NOTIFY wakes one slot, and a slot that finds a job wakes one more, so a backlog wakes every slot within a few claims.",
        "A slot claims with UPDATE jobs SET status = 'running' ... WHERE id = (SELECT id ... ORDER BY priority DESC, run_at FOR UPDATE SKIP LOCKED LIMIT 1) RETURNING *. That sets locked_by, a lease (locked_until = now() + visibility timeout, default 30 s) and attempts + 1.",
        "While the handler runs, a heartbeat extends locked_until every visibility timeout / 3.",
        "On success, complete marks the job done. On failure, fail re-queues it with run_at pushed out by exponential backoff with full jitter (1 s base, 5 min cap), or moves it to dead at max_attempts. Both only apply WHERE locked_by still matches this worker, so a stalled worker can't overwrite a job someone else now owns.",
        "Every worker runs a reaper every 5 s. It re-queues running jobs whose locked_until has passed (using SKIP LOCKED so two reapers never fight over a row) and sends a NOTIFY so idle workers pick them up.",
        "On SIGTERM a worker stops claiming and waits up to 30 s for in-flight jobs. Anything still running keeps its lease until it expires, and another worker's reaper re-queues it. A second signal exits at once.",
        "The API and every worker expose /metrics (queue_depth, job_wait_seconds, job_duration_seconds, jobs_total, reaped_jobs_total). docker-compose runs Postgres, the API, two workers, Prometheus and a 7-panel Grafana dashboard.",
      ],
    },
    {
      title: "Key decisions",
      items: [
        {
          title: "Claim with one UPDATE and FOR UPDATE SKIP LOCKED",
          body: "Workers skip rows another worker has locked instead of waiting on them, so they never block each other or claim the same job. At 16 workers it drained 1.9× faster than plain FOR UPDATE (4,596 vs 2,404 jobs/s). The cost: strict FIFO is lost under contention, and every claim is a row update, which creates vacuum work.",
        },
        {
          title: "At-least-once execution, effectively-once side effects",
          body: "Exactly-once isn't possible when a worker can die after doing the work but before recording it. So jobs may re-run, and side effects are made idempotent instead: enqueue dedupes on an idempotency key, and the test handler writes its effect with ON CONFLICT (job_id) DO NOTHING. The cost: every handler has to be written idempotently.",
        },
        {
          title: "Visibility timeout, heartbeats and a reaper",
          body: "A claim takes a lease, a running job renews it every timeout/3, and if the worker dies the lease expires and any worker's reaper re-queues the job. complete and fail check locked_by, so a worker that lost its lease can't mark the job. The cost: recovery takes up to one visibility timeout.",
        },
        {
          title: "LISTEN/NOTIFY wake-ups with a 1 s polling fallback",
          body: "Idle workers wake within milliseconds of an enqueue, and a dropped notification costs at most 1 s. If the LISTEN connection drops, the poll keeps work moving while it reconnects. The cost: one extra connection per worker.",
        },
        {
          title: "Exponential backoff with full jitter, then a dead state",
          body: "A retry waits a random time between 0 and min(1 s × 2^(attempt-1), 5 min), so jobs that failed together (for example during a downstream outage) don't all come back at the same instant. After max_attempts the job goes to dead, so a failing job can't spin forever.",
        },
        {
          title: "Migrations under a Postgres advisory lock",
          body: "The API and workers may all start at once and run migrations. A session-level advisory lock makes them take turns, and a schema_migrations table records each file, so every migration is applied exactly once.",
        },
      ],
    },
    {
      title: "How I tested and measured it",
      paragraphs: [
        "Everything ran on one laptop: Apple M3 with 8 cores, 16 GB RAM, PostgreSQL 14.17, Node.js 24.20.0 and k6 2.4.0. Postgres, the API, the workers and the load generator all shared the same 8 cores. No benchmark was tuned after seeing its numbers.",
        "The crash test pre-loads 50,000 write-effect jobs per run (insert a side-effect row, then sleep 5 to 50 ms), runs 8 worker processes × 4 concurrency with a 5 s visibility timeout, and SIGKILLs a random worker every 1 to 3 s, starting a replacement at once, until the queue drains. It then checks the database: every job done and exactly 50,000 job_effects rows. The count of duplicate runs absorbed is taken from worker logs and cross-checked against the database, and the two agree. The spec said 10,000 jobs, but those drain in about 14 s, which allows only about 6 kills, so I raised it to 50,000 to get at least 20 kills per run.",
        "There are 43 integration tests in Vitest against a real Postgres, with no mocks: idempotency under 20 concurrent duplicate requests, 50 concurrent claims on 20 jobs (each claimed exactly once), backoff and dead-lettering, reaper recovery, heartbeats, delayed and priority jobs, API validation, metrics and a real SIGTERM to a worker process. I checked two tests by breaking the code on purpose: with heartbeats disabled the heartbeat test fails (the job is reaped 3 times, so it starts 4 times), and with NOTIFY ignored the wake-up test times out. GitHub Actions runs the tests against Postgres 16 (26 s) and a docker-compose smoke test that sends a job through the stack and checks Prometheus and Grafana (61 s).",
      ],
      table: {
        head: ["Test", "Setup", "Result"],
        rows: [
          [
            "Crash recovery",
            "20 runs × 50,000 jobs, 8 workers × 4, random SIGKILL every 1-3 s",
            "1,000,000 jobs, 530 kills, 0 lost, 0 duplicate side effects",
          ],
          [
            "Drain, no-op jobs",
            "50,000 pre-loaded jobs, median of 3",
            "10,445 / 12,632 / 4,596 jobs/s at 1 / 4 / 16 workers",
          ],
          [
            "Drain, 10 ms sleep jobs",
            "50,000 pre-loaded jobs, median of 3",
            "285 / 1,169 / 4,895 jobs/s at 1 / 4 / 16 workers",
          ],
          [
            "SKIP LOCKED vs naive FOR UPDATE",
            "16 workers, no-op, median of 3",
            "4,596 vs 2,404 jobs/s (1.9×); naive ranged 1,317-2,840",
          ],
          [
            "Steady state, 1,000 req/s",
            "k6 constant arrival rate, 60 s, 1 API + 8 workers × 4",
            "999.9 req/s achieved, job wait p99 8.7 ms, 0% errors",
          ],
          [
            "Steady state, 2,000 req/s",
            "same",
            "1,979.9 req/s achieved, job wait p99 19.0 ms, enqueue p99 265.03 ms, 0% errors",
          ],
          [
            "Steady state, 4,000 req/s",
            "same",
            "saturated: 2,345.1 req/s achieved, enqueue p99 2,737.83 ms",
          ],
        ],
      },
    },
    {
      title: "What broke and what I learned",
      items: [
        {
          title: "More workers made no-op jobs slower",
          body: "Throughput peaked at 4 workers (12,632 jobs/s) and dropped to 4,596 at 16. Sampling pg_stat_activity showed the 8 cores saturated (0.2% idle) and backends waiting on Lock:transactionid, LWLock:LockManager and LWLock:BufferContent: 64 claimers fighting over the rows at the head of the queue. I/O-bound jobs scaled instead (285 to 4,895 jobs/s, about 17×) because a sleeping slot doesn't touch the database. The lesson: the head of the queue is the contention point, and adding workers only helps when the work is outside Postgres.",
        },
        {
          title: "The enqueue ceiling was the HTTP layer, not the queue",
          body: "One Node API process tops out around 2,345 enqueues/s. At 4,000 req/s requests piled up at the HTTP layer (enqueue p99 about 2.7 s), while jobs that did get in were still picked up quickly. The 6,000 req/s row has better wait numbers than 4,000 only because far fewer jobs got in, so I learned to check how many requests actually landed before reading a latency number. Going further means running more API processes.",
        },
        {
          title: "One crash run took 93 s instead of about 51 s",
          body: "In run 3, about 35 jobs were re-run without being in flight at a kill: live workers went over 5 s without a heartbeat, and the reaper handed their jobs to other workers. Nothing was lost, which is the design working. The Postgres log and macOS power log showed nothing. I added per-worker logging and stall tracking, and 15 more runs were all normal (longest stretch with no progress 1.9 to 3.3 s). A laptop stall is the likely cause, but it isn't proven.",
        },
        {
          title: "My crash test's own cross-check was wrong at first",
          body: "It counted a job as 'should have conflicted' when its worker finished it in the same fraction of a millisecond as the kill, and it stopped reading a worker's log when the process exited instead of when its output stream closed. I fixed both before the official runs. The handler also writes its conflict line with a synchronous write to stderr, so the line isn't lost if the process is SIGKILLed right after.",
        },
        {
          title: "Naive FOR UPDATE was slow but never wrong",
          body: "I expected plain FOR UPDATE to sometimes return nothing while jobs were waiting. It didn't: after waiting on a locked row, Postgres re-checks it and moves on to the next one. Naive mode never double-claimed in the tests or the benchmark; its cost is workers waiting in line, and it was less predictable (one run fell to 1,317 jobs/s).",
        },
        {
          title: "Noisy numbers, reported as measured",
          body: "The 16-worker drain runs ranged from 4,147 to 6,187 jobs/s for the same case, which is why every drain case ran 3 times. At 500 req/s the enqueue p99 spiked to 143 ms with 182 requests k6 couldn't send on time, while 1,000 req/s was smoother. It looks like a machine hiccup, and I reported it rather than rerunning until it looked better.",
        },
      ],
    },
  ],
  code: [
    {
      title: "The claim query (both modes share it; naive mode passes plain FOR UPDATE)",
      lang: "ts",
      file: "src/queue.ts",
      source:
        "function claimSql(lockClause: string): string {\n  return `\n    UPDATE jobs SET status = 'running', locked_by = $1, locked_until = now() + $2::interval,\n           attempts = attempts + 1, started_at = COALESCE(started_at, now())\n    WHERE id = (SELECT id FROM jobs\n                WHERE queue = $3 AND status = 'queued' AND run_at <= now()\n                ORDER BY priority DESC, run_at\n                ${lockClause} LIMIT 1)\n    RETURNING *`;\n}",
    },
    {
      title: "Only the lock holder can complete a job",
      lang: "ts",
      file: "src/queue.ts",
      source:
        "// Marks a job done. Only the worker that holds the lock can do this; returns false if the\n// lock was lost (the reaper took the job back after the lock expired).\nexport async function complete(pool: Pool, jobId: number, workerId: string): Promise<boolean> {\n  const { rowCount } = await pool.query(\n    `UPDATE jobs SET status = 'done', finished_at = now(), locked_by = NULL, locked_until = NULL\n     WHERE id = $1 AND status = 'running' AND locked_by = $2`,\n    [jobId, workerId],\n  );\n  return rowCount === 1;\n}",
    },
  ],
  questions: [
    {
      q: "Why use PostgreSQL as a queue instead of Kafka, SQS or Redis?",
      a: "Many teams already run Postgres, so a Postgres queue adds no new infrastructure: no Redis, no SQS. The trade-off is a throughput ceiling: vacuum pressure from row updates, index bloat and lock contention at the head of the queue all grow with load. On my laptop, drain throughput peaked at 12,632 jobs/s with no-op jobs. Once those limits bite, a dedicated broker like SQS or Kafka fits better.",
    },
    {
      q: "How does SKIP LOCKED stop two workers from claiming the same job?",
      a: "The claim is one UPDATE whose subquery selects the next ready row FOR UPDATE SKIP LOCKED LIMIT 1. A row another transaction has locked is skipped instead of waited on, so each worker locks a different row and the UPDATE marks it running in the same statement. A test runs 50 concurrent claims on 20 jobs and checks each job is claimed exactly once and 30 claims get nothing. The cost is that strict FIFO order is lost under contention.",
    },
    {
      q: "Why at-least-once and not exactly-once?",
      a: "A worker can die after doing the work but before recording it, so no queue can promise exactly-once execution. I accept re-runs and make side effects idempotent instead: enqueue dedupes on (queue, idempotency_key), and the test handler inserts its effect row keyed by job id with ON CONFLICT DO NOTHING. In the crash test jobs did re-run (83 to 165 times per run in the first five runs), but every run ended with exactly one effect row per job.",
    },
    {
      q: "What happens if a worker stalls but doesn't die?",
      a: "Its lease expires because no heartbeat renews it, and the reaper re-queues the job for another worker. When the stalled worker wakes up and tries to complete, the UPDATE checks locked_by, matches 0 rows, and the worker logs that it lost its lock. That exact case happened in crash run 3: live workers went over 5 s without a heartbeat, their jobs were handed to others, and nothing was lost or duplicated.",
    },
    {
      q: "Why did throughput drop from 4 to 16 workers?",
      a: "With no-op jobs, almost all the work is the claim itself, so 64 claimers contend for the same rows at the head of the queue. pg_stat_activity showed the 8 cores at 0.2% idle and backends waiting on Lock:transactionid, LWLock:LockManager and LWLock:BufferContent. At 4 workers the waits were mostly CPU and WAL commit flushes, close to this single Postgres's ceiling. Jobs that sleep 10 ms scaled about 17× from 1 to 16 workers because they don't hit the database while they run.",
    },
    {
      q: "Why the partial indexes?",
      a: "jobs_ready_idx is on (queue, priority DESC, run_at) WHERE status = 'queued', which is exactly the order the claim reads, and it holds only claimable rows, so finished jobs piling up don't slow the claim. jobs_running_idx on locked_until WHERE status = 'running' lets the reaper find expired leases without scanning done jobs.",
    },
    {
      q: "How do idle workers find out about new jobs quickly?",
      a: "Enqueue calls pg_notify in the same statement as the INSERT, and Postgres delivers the notification at commit, so a worker never wakes before the job is visible. Each worker LISTENs on its own connection and wakes one idle slot per notification. A 1 s poll covers dropped notifications or a lost LISTEN connection. A test checks that a job runs on NOTIFY without waiting for the poll, and it times out when NOTIFY is ignored.",
    },
    {
      q: "How did you prove zero jobs were lost?",
      a: "I counted from the database, not from logs. Each crash run loads 50,000 jobs, SIGKILLs a random worker every 1 to 3 s until the queue drains, then checks that every job is done and that job_effects has exactly 50,000 rows. Duplicate runs counted from worker logs are cross-checked against the database. Across 20 runs that was 1,000,000 jobs and 530 kills with 0 lost and 0 duplicate side effects.",
    },
    {
      q: "How does graceful shutdown work?",
      a: "On SIGTERM the worker stops claiming, wakes idle slots so they exit, and waits up to SHUTDOWN_TIMEOUT_MS (30 s) for in-flight jobs. If a job is still running at the timeout, it keeps its lease until it expires and another worker's reaper re-queues it, so nothing is lost. A second signal exits immediately. A test sends a real SIGTERM to a worker process and checks the in-flight job finishes first.",
    },
    {
      q: "What would you change or add next?",
      a: "It runs on one machine and hasn't been deployed to a cloud or tested on managed Postgres, and there is no OpenTelemetry tracing. My original build plan listed Terraform on AWS (ECS Fargate and RDS) and autoscaling on queue depth as later work, and none of it is built. To raise the enqueue ceiling I would run more API processes, since one Node process tops out around 2,345 enqueues/s.",
    },
  ],
  terms: [
    {
      term: "SKIP LOCKED",
      def: "A Postgres row-locking option that skips rows other transactions have locked instead of waiting for them.",
    },
    {
      term: "Visibility timeout (lease)",
      def: "How long a claimed job stays owned by its worker (locked_until) before the reaper may give it to someone else.",
    },
    {
      term: "Heartbeat",
      def: "A periodic update that pushes locked_until forward while a job is still running, here every visibility timeout / 3.",
    },
    {
      term: "Reaper",
      def: "A loop in every worker that re-queues running jobs whose lease has expired because their worker died or stalled.",
    },
    {
      term: "Idempotency key",
      def: "A client-chosen key with a unique index, so sending the same job twice creates it only once.",
    },
    {
      term: "LISTEN/NOTIFY",
      def: "Postgres's built-in pub/sub; a NOTIFY is delivered to listeners only when the sending transaction commits.",
    },
    {
      term: "Full jitter",
      def: "Backoff where the delay is random between 0 and the exponential ceiling, so retries of jobs that failed together spread out.",
    },
    {
      term: "Partial index",
      def: "An index over only the rows matching a WHERE clause, such as status = 'queued'.",
    },
  ],
};

export default story;
