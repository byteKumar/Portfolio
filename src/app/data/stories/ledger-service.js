const story = {
  slug: "ledger-service",
  kind: "project",
  title: "Double-entry ledger service",
  summary:
    "A Java and Spring Boot double-entry ledger with idempotent transfers and a Kafka outbox: 0 invariant violations across 2,000,000 concurrent transfers.",
  role: "Solo project",
  period: "Nov 2026",
  links: [{ label: "GitHub", href: "https://github.com/byteKumar/ledger-service" }],
  stack: [
    "Java 21",
    "Spring Boot 3.5",
    "PostgreSQL 14",
    "Flyway",
    "Kafka 4.4",
    "Micrometer/Prometheus",
    "JUnit 5",
    "Testcontainers",
    "k6",
    "GitHub Actions",
  ],
  pitch:
    "I built a double-entry ledger service in Java 21 and Spring Boot. Every transfer moves money between two accounts in one Postgres transaction with a matching debit and credit, an idempotency key makes a retried request replay the original instead of moving money twice, and a transactional outbox gets every transfer event to Kafka. Across 10 runs of 200,000 concurrent transfers with about 5% duplicate requests, there were 0 invariant violations and 0 duplicate money movements. p99 stayed under 50 ms up to 750 req/s, and with the outbox relay killed mid-run all 30,000 events were still published and consumed. Along the way I hit an internal error in Postgres 14.17 under contention and fixed it with a narrow retry.",
  numbers: [
    {
      value: "0",
      label: "invariant violations and duplicate money movements in 10 runs × 200,000 transfers (32 threads, ~5% duplicates)",
    },
    { value: "26.77 ms", label: "p99 at 750 req/s, the highest tested rate under 50 ms, 0% errors" },
    {
      value: "8.17 vs 120.65 ms",
      label: "p99, pessimistic vs optimistic locking at high contention (10 accounts, 1000 req/s)",
    },
    { value: "30,000 of 30,000", label: "events published and consumed with the outbox relay killed mid-run" },
  ],
  sections: [
    {
      title: "Why I built it",
      paragraphs: [
        "A ledger has rules that are easy to state and hard to keep under concurrency: the books always balance, a retried request never moves money twice, and an event goes out for every transfer that committed and for no other. The goal was a service that keeps those rules with plain SQL in Postgres, where every query and lock is visible in the code.",
        "I also wanted to measure the choices: optimistic and pessimistic locking side by side under low and high contention, and what happens to events when the Kafka relay is killed in the middle of a run.",
      ],
    },
    {
      title: "How it works",
      paragraphs: [
        "The schema has accounts (balance as BIGINT cents, a version column, and CHECK (balance >= 0)), deposits (money entering from outside), entries (an append-only history of signed amounts, each from exactly one deposit or one transfer), transfers (with a UNIQUE idempotency key) and outbox_events. Flyway creates it in three migrations. Data access is plain SQL through Spring's JdbcClient.",
        "Each transfer attempt is one database transaction, retried if it loses an optimistic race:",
      ],
      steps: [
        "A client sends POST /transfers with from, to, amount in cents, currency and idempotencyKey. The same account on both sides is a 400, and a single amount is capped at $10B in cents.",
        "If the key already has a transfer, the service returns it: 200 with Idempotent-Replayed: true, or 409 if the body differs.",
        "It reads both accounts, lower id first. In pessimistic mode these reads are SELECT ... FOR UPDATE, so they take the row locks.",
        "It claims the key with INSERT INTO transfers ... ON CONFLICT (idempotency_key) DO NOTHING. If a duplicate is in flight, Postgres makes this insert wait. If the original commits, no row comes back, the attempt retries and then replays the original.",
        "It checks currency and funds. A failure is a 422 and rolls back everything, including the key claim, so the key can be used again later.",
        "It writes both balances, lower id first, with UPDATE accounts SET balance = ?, version = version + 1 WHERE id = ? AND version = ?. Zero rows means another transaction changed the account, so the attempt rolls back and retries with fresh data after a random backoff of up to 2^attempt ms (capped at 64 ms). After 10 attempts the client gets a 503 with Retry-After.",
        "It inserts two entries, -amount and +amount, each with the balance after it.",
        "It inserts an outbox row with a new event UUID, then commits. The money movement and the event commit or roll back together.",
        "The outbox relay polls every 100 ms. In one transaction it locks up to 500 unpublished rows, oldest first, with FOR UPDATE SKIP LOCKED, sends them to the Kafka topic ledger.transfers (keyed by transfer id, acks=all, idempotent producer), waits for every ack, and only then sets published_at. If anything fails, the transaction rolls back and the batch is sent again later.",
        "An example consumer records each event id in consumer_processed_events in the same transaction as its work. A repeat delivery hits the primary key, bumps a delivery count and is skipped.",
        "GET /admin/reconcile checks the books in one REPEATABLE READ transaction and returns 200 if they balance or 500 if not. Micrometer exports latency, retry, outbox backlog and consumer metrics at /actuator/prometheus.",
      ],
    },
    {
      title: "Key decisions",
      items: [
        {
          title: "Money as BIGINT cents, plus CHECK (balance >= 0)",
          body: "Integer cents mean no floating-point rounding, and the database refuses an overdraft even if the code has a bug. The cost: clients must know each currency's minor unit.",
        },
        {
          title: "Claim the idempotency key inside the transfer transaction, before the business checks",
          body: "The unique index makes a racing duplicate wait and then replay the original, so money moves at most once per key. Claiming before the checks means a duplicate isn't judged on a balance the original already changed. The cost: a rejected request (422) rolls back the claim, so the key can be reused. Storing errors under the key, as Stripe does, would be the alternative.",
        },
        {
          title: "Optimistic or pessimistic locking, chosen by one setting",
          body: "ledger.transfer.locking switches between a version-checked UPDATE (up to 10 attempts, then 503) and SELECT ... FOR UPDATE, so I could measure both. Optimistic holds no locks while reading but redoes work under contention; pessimistic makes requests wait in line on the row lock. Both lock or update the lower account id first, so transfers can't deadlock.",
        },
        {
          title: "Transactional outbox to Kafka, marked published only after the ack",
          body: "An event exists if and only if its transfer committed, and Kafka downtime doesn't block transfers. The cost: delivery is at-least-once, so consumers must dedupe by event id, events arrive after a delay, the outbox table grows, and SKIP LOCKED gives up global ordering across relay instances.",
        },
        {
          title: "Reconciliation as single SQL statements in one REPEATABLE READ transaction",
          body: "It checks three things: per currency, the sum of balances equals the sum of deposits; every transfer has exactly one debit and one credit summing to 0; and every balance equals the sum of that account's entries. Balances and deposits are summed in the same statement, so a deposit committing in between can't cause a false alarm. The cost: it scans every entry, so at large scale it would need to run incrementally.",
        },
        {
          title: "Retry exactly one Postgres internal error",
          body: "Optimistic rollbacks plus foreign-key KEY SHARE locks trigger a Postgres bug (XX000, \"new multixact has more than one updating member\"). The failed transaction has already rolled back, so retrying it is safe. The classifier matches that SQLSTATE and message only. Any other XX000 error still fails immediately, because it may mean real corruption. The cost: it depends on the error text.",
        },
      ],
    },
    {
      title: "How I tested and measured it",
      paragraphs: [
        "All benchmarks ran on one fanless MacBook Air M3 (8 cores, 16 GB RAM) with PostgreSQL 14.17, Kafka 4.4.0, Java 21.0.13 and k6 v2.4.0, all competing for the same 8 cores. Nothing was picked as the best of several runs.",
        "The concurrency test calls the transfer service in-process (no HTTP) with 32 threads, 100 accounts and 200,000 transfers per run, 10 runs, from empty tables each time. About 5% of requests resend one of the previous 64 requests unchanged, so many duplicates race their original. Correctness is counted from the database after each run: invariant violations are currencies where balances don't equal deposits, transfers without one debit and one credit summing to 0, accounts whose balance doesn't match their entries, and negative balances. Duplicate movements are a key that created two transfers, or any mismatch between transfer rows and the successes the threads saw.",
        "The load tests use k6 at a constant arrival rate for 60 s per step, so a slow server shows up as latency instead of a lower request rate. Each step starts with a fresh app and empty tables and a 10 s warm-up that isn't recorded, and /admin/reconcile returned 200 after every step. The 45 tests run against real Postgres 14 and Kafka 4.4 containers through Testcontainers, and GitHub Actions runs them on every push to main and every pull request (45 passing, 1 min 15 s).",
      ],
      table: {
        head: ["Test", "Setup", "Result"],
        rows: [
          [
            "Concurrency",
            "10 runs × 200,000 transfers, 32 threads, 100 accounts, optimistic",
            "0 invariant violations, 0 duplicate movements; 797,589 version-conflict retries, 55 gave up (503)",
          ],
          ["Load, 250 req/s", "k6, 1,000 accounts, optimistic, 60 s", "p99 20.14 ms, 0% errors"],
          ["Load, 750 req/s", "same", "p99 26.77 ms, 0% errors (highest rate under 50 ms)"],
          ["Load, 1000 req/s", "same", "p99 51.07 ms, 0% errors"],
          ["Load, 2000 req/s", "same", "1985.9 transfers/s, p99 312.92 ms, 0% errors"],
          [
            "Load, 3000 and 4000 req/s",
            "same",
            "saturated at 2503.5 and 3171.4 transfers/s, latency in seconds, 0% errors",
          ],
          [
            "Locking, low contention",
            "1,000 accounts, 1000 req/s, one run each",
            "optimistic p99 36.49 ms (77 retries); pessimistic p99 22.09 ms",
          ],
          [
            "Locking, high contention",
            "10 accounts, 1000 req/s, one run each",
            "optimistic p99 120.65 ms, 0.128% gave up, 5,878 retries; pessimistic p99 8.17 ms, 0% errors",
          ],
          [
            "Outbox relay kill",
            "500 req/s for 60 s, relay kill -9 at 20 s, restarted at 35 s",
            "30,000 committed, published, on the topic and consumed; max backlog 8,335; API p99 31.11 ms, 0% errors",
          ],
        ],
      },
    },
    {
      title: "What broke and what I learned",
      items: [
        {
          title: "I found an internal error in Postgres 14.17",
          body: "Under optimistic contention, ERROR: new multixact has more than one updating member (SQLSTATE XX000) hit 147 of 2,000,000 requests. A transfer updates an account and then rolls back after a lost version check, while foreign-key checks from other transfers hold KEY SHARE locks on that row, and Postgres keeps the rolled-back updater in the row's lock record. It matches a bug with a proposed upstream patch (pgsql-hackers, Sept 2026) that isn't released. No money was affected because the transaction rolls back. I retry exactly that error and count it as a separate metric: with the retry, 143 retries and 0 failures.",
        },
        {
          title: "My first benchmark harness hung",
          body: "The 'one outbox event per transfer' check was a correlated subquery on an unindexed column, which is O(n^2), and it ran for 14+ minutes. I rewrote it as a join plus GROUP BY. The service wasn't involved; the bug was in my checking code.",
        },
        {
          title: "Outbox publish delays came out negative",
          body: "The delay mixed the database clock (in a Colima VM) with the JVM clock, about 25 ms apart. I fixed it by computing the delay entirely in SQL, using clock_timestamp() for the publish time, since now() would be the start of the transaction, before the Kafka sends.",
        },
        {
          title: "Without lock ordering, transfers deadlocked within seconds",
          body: "As an experiment I updated from then to instead of lower id first, and Postgres reported deadlock detected within seconds. Locking and updating the lower account id first fixed it. Lock order still differs between the two modes for the key versus the accounts, so two instances in different modes could deadlock on a shared key. That is untested, and the README says to use one mode per database.",
        },
        {
          title: "Pessimistic beat optimistic under high contention",
          body: "With 10 accounts, optimistic kept redoing transactions that lost a race (5,878 retries), some used all 10 attempts and got a 503, and p99 was 120.65 ms. Pessimistic made transfers wait in line on the row lock and gave p99 8.17 ms with no errors. Pessimistic also had a lower p99 with 10 accounts than with 1,000. That is one run each in a fixed order on a laptop that may heat up, so I report it rather than explain it.",
        },
        {
          title: "Laptop numbers are noisy",
          body: "The same 1000 req/s optimistic setup measured p99 51.07 ms in the load ladder and 36.49 ms in the locking run, about 15 ms apart, so the real p99 < 50 ms limit is somewhere around 750 to 1000 req/s. I added the 750 step after 1000 came in just over 50 ms, and didn't rerun 1000. Concurrency throughput also fell run after run (7,915 to 5,199 requests/s), likely heat throttling, but not confirmed.",
        },
        {
          title: "The relay-kill test never exercised the dedupe path",
          body: "It needed 0 consumer dedupes because the kill landed between relay batches, so nothing was acknowledged by Kafka without being marked published. Re-send and dedupe are covered by the test OutboxTest.resentEventIsDeduplicatedByConsumer (2 deliveries, one row), not by the benchmark. A kill during the post-restart drain would be more likely to produce duplicates; I haven't tested that.",
        },
      ],
    },
  ],
  code: [
    {
      title: "The optimistic version check",
      lang: "java",
      file: "src/main/java/io/github/bytekumar/ledger/account/AccountRepository.java",
      source:
        "/**\n * Optimistic locking: write the new balance only if nobody changed the row since we\n * read it (same version). Returns false if we lost the race; the caller rolls back\n * and retries with fresh data.\n */\npublic boolean compareAndSetBalance(long accountId, long expectedVersion, long newBalance) {\n    return jdbc.sql(\"UPDATE accounts SET balance = :balance, version = version + 1 WHERE id = :id AND version = :version\")\n            .param(\"balance\", newBalance)\n            .param(\"id\", accountId)\n            .param(\"version\", expectedVersion)\n            .update() == 1;\n}",
    },
    {
      title: "The outbox relay: mark published only after every Kafka ack",
      lang: "java",
      file: "src/main/java/io/github/bytekumar/ledger/outbox/OutboxRelay.java",
      source:
        "/** One transaction: lock a batch, send it, wait for every ack, mark it published. Returns the batch size. */\npublic int publishBatch() {\n    Integer sent = tx.execute(status -> {\n        List<OutboxEvent> batch = outbox.lockUnpublishedBatch(batchSize);\n        if (batch.isEmpty()) {\n            return 0;\n        }\n        List<CompletableFuture<SendResult<String, String>>> acks = batch.stream().map(this::send).toList();\n        for (CompletableFuture<SendResult<String, String>> ack : acks) {\n            awaitAck(ack); // throws -> transaction rolls back -> whole batch retried later\n        }\n        List<Double> waitedSeconds = outbox.markPublished(batch.stream().map(OutboxEvent::id).toList());\n        for (double seconds : waitedSeconds) {\n            publishDelay.record(Duration.ofNanos((long) (seconds * 1e9)));\n        }\n        return batch.size();\n    });\n    return sent == null ? 0 : sent;\n}",
    },
  ],
  questions: [
    {
      q: "How do you make sure a retried request never moves money twice?",
      a: "Every transfer carries an idempotency key with a UNIQUE index on the transfers table. Inside the transfer transaction, the service first looks the key up and replays the original if it exists (200 with Idempotent-Replayed: true, or 409 if the body differs). Otherwise it claims the key with INSERT ... ON CONFLICT DO NOTHING, so the database, not the application, decides who wins. Across the 10 concurrency runs it replayed 100,068 duplicate requests with 0 duplicate money movements.",
    },
    {
      q: "What happens when two identical requests arrive at the same moment?",
      a: "Both try to insert the same key. Postgres makes the second insert wait on the unique index until the first transaction finishes. If the first commits, the second gets no row back, rolls back, retries, finds the key, and replays the original. If the first rolls back, the second's insert goes ahead. The concurrency test counted 16,839 of these idempotency-race retries, and a test fires 32 threads with one key and checks money moved once.",
    },
    {
      q: "Optimistic or pessimistic locking: which would you pick?",
      a: "It depends on contention, and I measured both. At low contention (1,000 accounts, 1000 req/s) both kept up, with p99 36.49 ms optimistic and 22.09 ms pessimistic, within run-to-run noise. At high contention (10 accounts) optimistic retried 5,878 times, 0.128% of requests gave up with a 503, and p99 was 120.65 ms, while pessimistic had p99 8.17 ms and no errors. So for hot accounts I would pick pessimistic. These are single runs on one laptop.",
    },
    {
      q: "How do you prevent deadlocks between transfers?",
      a: "Both modes read and update the lower account id first, so two transfers over the same pair of accounts can never each hold one lock while waiting for the other. When I tried updating from then to instead, Postgres reported deadlock detected within seconds. The one gap: the two modes take the key lock and the account locks in different orders, so mixing modes on one database could deadlock, and the README says to use one mode per database.",
    },
    {
      q: "Why a transactional outbox instead of publishing to Kafka from the request?",
      a: "The outbox row is written in the same transaction as the money movement, so an event exists if and only if its transfer committed. A separate relay publishes it later, so Kafka being down doesn't block transfers. In the relay-kill test the API held 500 req/s with 0% errors and p99 31.11 ms while the backlog grew to 8,335, and every one of the 30,000 events was published and consumed.",
    },
    {
      q: "What if the relay dies after Kafka acknowledges a batch but before marking it published?",
      a: "The rows are still unpublished, so the next relay run sends them again. That makes delivery at-least-once, and consumers dedupe by event id: the example consumer inserts the event id into consumer_processed_events in the same transaction as its work, and a repeat hits the primary key and is skipped. The opposite failure, marked published but never sent, can't happen because rows are marked only after every ack in the batch.",
    },
    {
      q: "How do you know the books balance?",
      a: "GET /admin/reconcile runs three checks in one REPEATABLE READ transaction: per currency, the sum of balances equals the sum of deposits; every transfer has exactly two entries summing to 0; and every account balance equals the sum of its entries. Each check is one SQL statement, so it sees one snapshot while transfers keep committing, and a test runs it during live transfers to check it never reports a false violation. The concurrency benchmark runs the same kinds of checks from the database after each run.",
    },
    {
      q: "Tell me about the Postgres bug you found.",
      a: "Under optimistic contention, 147 of 2,000,000 requests failed with internal error XX000, \"new multixact has more than one updating member\". Optimistic transfers roll back a lot, and foreign keys from transfers and entries take KEY SHARE locks on account rows, and that mix leaves a rolled-back updater in the row's lock record. It matches a bug with a proposed but unreleased upstream patch. I retry only that exact SQLSTATE and message, which took failures to 0 with 143 retries.",
    },
    {
      q: "Why store money as BIGINT cents?",
      a: "Integers avoid floating-point rounding, so sums like balances against deposits are exact. A CHECK (balance >= 0) constraint is the last line of defence: even buggy code can't overdraw an account. The cost is that clients must know each currency's minor unit.",
    },
    {
      q: "What's missing before this could run in production?",
      a: "Not built: cleanup of published outbox rows, authentication on /admin/*, a per-account balance cap, and incremental reconciliation. Not tested: two instances in different locking modes on one database. The load, locking and outbox numbers are single runs on one shared laptop, and the Postgres-bug retry would stop applying if a future Postgres changed the error message.",
    },
  ],
  terms: [
    {
      term: "Double-entry",
      def: "Every transfer writes one debit and one credit that sum to zero, so money is only ever moved, never created.",
    },
    {
      term: "Idempotency key",
      def: "A client-chosen token with a unique index, so repeating a request returns the original result instead of doing it again.",
    },
    {
      term: "Optimistic locking",
      def: "Read without locks, then update only WHERE version = the version you read; zero rows means someone else won, so retry.",
    },
    {
      term: "Pessimistic locking",
      def: "SELECT ... FOR UPDATE takes the row lock on read, so concurrent writers wait in line instead of retrying.",
    },
    {
      term: "Transactional outbox",
      def: "Write the event to a table in the same transaction as the change, and have a separate relay publish it to the broker.",
    },
    {
      term: "At-least-once delivery",
      def: "Every event is delivered, but possibly more than once, so consumers must dedupe.",
    },
    {
      term: "REPEATABLE READ",
      def: "A Postgres isolation level where every statement in the transaction sees the same snapshot.",
    },
    {
      term: "MultiXact",
      def: "Postgres's lock record for a row that several transactions lock at once; the bug I hit involved one that still listed a rolled-back updater.",
    },
  ],
};

export default story;
