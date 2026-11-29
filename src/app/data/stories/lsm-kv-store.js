const story = {
  slug: "lsm-kv-store",
  kind: "project",
  title: "LSM-tree key-value store",
  summary:
    "A C++20 LSM-tree storage engine that does 525,023 sequential writes/s on one thread and lost 0 acknowledged writes in 100 kill -9 crashes.",
  role: "Solo project",
  period: "Nov 2026",
  links: [{ label: "GitHub", href: "https://github.com/byteKumar/lsm-kv-store" }],
  stack: ["C++20", "CMake", "GoogleTest", "ASan, UBSan, LeakSanitizer, TSan", "Python", "GitHub Actions"],
  pitch:
    "I built a persistent key-value storage engine in C++20 as a log-structured merge tree: a write-ahead log, a skiplist memtable with lock-free reads, SSTables with a sparse index and Bloom filters, size-tiered compaction on a background thread, and a small TCP server. On an Apple M3 with 10M keys it does 525,023 sequential writes/s on one thread, and Bloom filters make missing-key reads 23× faster. In a kill -9 crash test with F_FULLFSYNC on every write, 100 crashes lost 0 of 29,531 acknowledged puts. All 89 tests pass in normal, ASan + UBSan + LeakSanitizer and TSan builds, on macOS and in CI on Linux.",
  numbers: [
    { value: "525,023/s", label: "sequential writes, 10M keys, one thread (WAL written, not fsynced per write)" },
    { value: "23.0×", label: "faster missing-key reads with Bloom filters (155,336 to 3,565,132 reads/s)" },
    { value: "0 of 29,531", label: "acknowledged puts lost across 100 kill -9 crashes with --sync full" },
    { value: "4.59", label: "write amplification after loading 10M keys, including the WAL (3.38 without)" },
  ],
  sections: [
    {
      title: "Why I built it",
      paragraphs: [
        "A log-structured merge tree is the design behind LevelDB, RocksDB and Cassandra's storage layer. My plan was to build every piece of one myself in C++20: a skiplist memtable, a write-ahead log with CRC32 checksums and crash recovery, SSTables with a block index and Bloom filters, size-tiered compaction on a background thread, range scans, and a text protocol over TCP.",
        "I built it so each result has a measurement behind it. The engine counts its own work: bytes written by the WAL, flushes, compaction and the manifest; data blocks read per lookup; Bloom filter checks and false positives. I left out a block cache and compression on purpose, so every block read is a counted pread and the numbers stay easy to explain.",
      ],
    },
    {
      title: "How it works",
      paragraphs: [
        "Writes go to an append-only log and an in-memory sorted table. Full memtables become immutable SSTable files on disk, and a background thread merges those files over time. Reads check memory first, then the files from newest to oldest.",
        "An SSTable is a run of about 4 KB data blocks, each with a CRC32, followed by an index block (last key, offset and size per data block), a Bloom filter block, a properties block (min and max key, counts) and a 56-byte footer. Opening a table reads the footer and keeps the index, filter and properties in memory, so a point lookup reads at most one data block.",
        "Recovery reads the MANIFEST, opens the tables it lists, and replays any WAL files not yet covered by a table. Replay stops at the first torn record (a short header, a short payload or a CRC mismatch) and keeps everything before it. The replayed data is written to a new table, a fresh WAL starts, and orphan files are deleted. A LOCK file held with flock stops a second process from opening the same directory; the lock goes away when the process dies, even after kill -9.",
      ],
      steps: [
        "A client sends PUT over TCP. The server uses one thread per connection. DB::Write takes write_mu_, so writes are serialized.",
        "The write gets the next sequence number. The WAL record is [crc32][length][payload], built in one buffer and sent in a single write(2), then synced per the --sync mode: none, fsync, or full (F_FULLFSYNC on macOS).",
        "The entry goes into the skiplist memtable as a new version, ordered by key ascending and sequence number descending, so the newest version is found first. Only then does the server reply OK.",
        "When the memtable passes 64 MB (the default), it is frozen, a new memtable and WAL take over, and the flush thread wakes up. Only one frozen memtable exists at a time; if the last one is still flushing, writers wait.",
        "The flush thread writes the newest version of each key to a new SSTable and syncs it. It then writes MANIFEST.tmp, syncs it, renames it over MANIFEST and syncs the directory. Only after that does it delete the old WAL.",
        "A separate compaction thread merges runs of at least 4 adjacent tables whose sizes are within 2× of each other (up to 16 tables), newest run first. It keeps only the newest version of each key and drops tombstones only when the run includes the oldest table.",
        "A GET checks the active memtable, then the frozen one, then each SSTable newest first: key range check, Bloom filter, binary search of the in-memory index, then one pread of a data block with a CRC check. The first version found wins, and a tombstone means NOT_FOUND.",
        "A range scan merges iterators over both memtables and every SSTable. It reads the visible sequence number before it takes the table list, and shows only the newest version of each key as of that moment.",
      ],
    },
    {
      title: "Key decisions",
      items: [
        {
          title: "Skiplist memtable with lock-free reads",
          body: "A new node is fully built, then linked in with a release store; readers use acquire loads. Gets and scans never take a lock, even while a write runs. The cost: nodes are never freed until the whole memtable is dropped, and every write adds a new versioned entry, so a memtable holds old versions until it is flushed.",
        },
        {
          title: "A sequence number on every entry",
          body: "The newest version wins by sequence number, and an iterator can ignore writes made after it was created, which gives point-in-time scans. It costs extra bytes per entry on disk; flush and compaction drop the older versions.",
        },
        {
          title: "Size-tiered compaction on its own thread",
          body: "Merging runs of adjacent, similar-size tables rewrites data fewer times than leveled compaction, which keeps write amplification low. A separate thread means a long merge never blocks a flush. The cost: more tables can overlap a key, so a lookup may check several; a merge needs space for its inputs and output at once; and writers wait when 40 tables pile up.",
        },
        {
          title: "F_FULLFSYNC per write, then a strict file order",
          body: "On macOS a plain fsync does not wait for the drive to flush its cache; F_FULLFSYNC does. New tables and the manifest are synced, and the manifest is replaced by rename, before the old WAL is deleted. The cost is 336 durable writes/s, because there is no group commit and each write waits for its own flush.",
        },
        {
          title: "Sparse index and Bloom filter per table, kept in memory",
          body: "A point lookup costs at most one data block read, and the filter skips most tables that don't hold the key. Index and filter memory grows with the number of keys.",
        },
        {
          title: "Bloom filter: 10 bits per key, 7 probes from one hash",
          body: "The probe count is round(10 × ln 2) = 7. The 7 bit positions come from one 64-bit MurmurHash64A split into two 32-bit halves, using (h1 + i × h2) mod m (double hashing). A 'no' from the filter is always right, so a lookup can skip the disk read entirely.",
        },
        {
          title: "No block cache and no compression",
          body: "Every block read is a counted pread, so blocks read per lookup is exact, and the format stays simple. The cost: hit-read speed depends on the OS file cache, and blocks use more disk and I/O than compressed ones would.",
        },
      ],
    },
    {
      title: "How I tested and measured it",
      paragraphs: [
        "Machine: Apple M3, 8 cores (4 performance + 4 efficiency), 16 GB RAM, internal Apple SSD (APFS), macOS 26.6.2. Every number comes from one single-threaded run; nothing was repeated to pick a best run. Before each timed run I checked that no other benchmark or load test was running.",
        "lsm_bench loads 10M keys (16 B keys, 100 B values) with a 64 MB memtable, 4 KB blocks and 10 bits/key Bloom filters. Loaded keys are even numbers and missing keys are the odd numbers between them, so missing keys fall inside every table's key range and only the Bloom filter can skip them. The Bloom off and on runs reopen the same files with filters ignored or used. Load runs use WAL sync none (write(2) per record, no fsync), the same default as RocksDB; a separate workload measures what each sync mode costs per write.",
        "The crash test (scripts/crash_test.py) runs 4 client connections that write keys and delete every 10th one. A write counts as acknowledged only when OK arrives. After a random 0.3 to 1.5 s the server gets SIGKILL, restarts, and every key with a known outcome is checked: acknowledged puts must return the exact value and acknowledged deletes must be NOT_FOUND. Writes in flight at the kill are not judged.",
        "There are 89 GoogleTest tests, all passing in three builds: normal (Release), ASan + UBSan + LeakSanitizer, and TSan. They include truncating the WAL at every byte, bit flips in the last record, corrupt SSTable blocks and footers, random operations checked against a model across flushes and reopens, and concurrent readers and writers. GitHub Actions runs all 89 on Ubuntu 24.04 with clang 18 (Release, ASan + UBSan + LSan, TSan) and on macOS in Release; the Linux Release job also runs a short benchmark and a 5-kill crash test.",
      ],
      table: {
        head: ["Measurement", "Result"],
        rows: [
          ["Sequential writes, 10M keys, fresh DB", "525,023 writes/s"],
          ["Random-order writes, 10M keys, fresh DB", "394,026 writes/s"],
          ["Random reads, existing keys, first pass after reopen", "111,419 reads/s (mostly cold cache)"],
          ["Random reads, existing keys, warm cache (separate run, passes 2 and 3)", "503,412 and 508,281 reads/s"],
          ["Missing-key reads, Bloom off / on", "155,336 / 3,565,132 reads/s"],
          ["Data blocks read per missing-key lookup, Bloom off / on", "4.0000 / 0.0324"],
          ["Bloom false-positive rate", "0.809% measured, 0.819% in theory"],
          ["Range scan of 1,000 keys (10,000 scans)", "p50 0.112 ms, p99 0.127 ms"],
          ["Write amplification after 10M keys", "4.59 with WAL, 3.38 without"],
          ["Per-write cost, sync none / fsync / full", "548,434 / 48,031 / 336 writes/s (p50 1.5 µs / 17.8 µs / 3.0 ms)"],
          ["Crash test, 100 kills, --sync full, 256 KB memtable", "0 of 29,531 acked puts lost, 0 of 2,925 acked deletes undone, recovery p50 24 ms, max 32 ms"],
        ],
      },
    },
    {
      title: "What broke and what I learned",
      items: [
        {
          title: "A write-stall deadlock",
          body: "Writers wait when there are too many tables, but size-tiered compaction only merges runs of similar-size tables. Tables whose sizes each differ by about 2× never form a run, so writers waited forever. ConcurrentLoadWithCompaction hung; I found it by running each test under a watchdog and sampling the stuck process, which showed every writer inside DB::Write. The fix: at the stall limit, compaction merges the cheapest group of adjacent tables. The regression test is ForcedMergeAtStallLimit.",
        },
        {
          title: "Compaction reads skewed the lookup counters",
          body: "Compaction's block reads were counted as lookup block reads. BlockReadsAndBloomStats failed intermittently, and the bug would have skewed the Bloom numbers. Compaction reads are now counted separately.",
        },
        {
          title: "The sanitizers crashed before my code ran",
          body: "On macOS 26.6.2 the ASan and TSan runtimes that ship with Apple clang 17 hang or segfault at startup, even for hello-world. I moved the sanitizer builds to Homebrew LLVM 23.1.5, which works and also supports leak detection on Apple Silicon. After that, the sanitizers reported no issues in project code.",
        },
        {
          title: "On macOS, fsync is not durability",
          body: "A plain fsync took 17.8 µs at p50, which shows it does not wait for the drive cache. F_FULLFSYNC does, and costs about 3 ms, so durable writes run at 336/s with no group commit. All durability claims in the project rest on --sync full.",
        },
        {
          title: "kill -9 cannot tell sync on from sync off",
          body: "kill -9 kills the process, not the machine, so data already passed to write(2) survives in the OS cache. The 20-kill run with --sync none also lost 0 of 814,378 acknowledged puts. The crash test checks the WAL format, recovery, manifest order and file cleanup. Power-loss durability is argued from the design, not measured.",
        },
        {
          title: "Few kills landed during background work",
          body: "In the instrumented run, which read flush_running and compaction_running from STATS just before each kill, only 15 of 100 kills landed during a flush and 1 during a compaction. Compacting tiny tables takes milliseconds, so the riskiest window got the least coverage.",
        },
        {
          title: "Hit reads depend on the OS cache",
          body: "The 111,419 reads/s figure is a first pass, mostly from the SSD. A separate run measured 69,966 reads/s on its first pass and about 505k reads/s once the 1.36 GB dataset was cached. Without a block cache, that gap is the OS file cache.",
        },
        {
          title: "A wrong denominator in my own benchmark",
          body: "The raw output printed a hit-read false-positive rate of 0.579%. It counted the one check per lookup that correctly says present. Recomputed from the same counters it is 0.822%. I fixed the formula in lsm_bench.cc but did not repeat the run.",
        },
      ],
    },
  ],
  code: [
    {
      title: "Publishing a skiplist node so readers need no lock",
      lang: "cpp",
      file: "src/skiplist.h",
      source: "    int height = RandomHeight();\n    int max_height = max_height_.load(std::memory_order_relaxed);\n    if (height > max_height) {\n      for (int i = max_height; i < height; i++) prev[i] = head_;\n      // A reader that sees the new height before the node is linked just\n      // finds head_->next == nullptr at the new levels and drops down a level.\n      max_height_.store(height, std::memory_order_relaxed);\n    }\n\n    Node* node = new Node(key, height);\n    for (int i = 0; i < height; i++) {\n      // The node is not visible yet, so relaxed stores are enough here.\n      node->NoBarrierSetNext(i, prev[i]->NoBarrierNext(i));\n      // Publishing store: readers that load this pointer see a complete node.\n      prev[i]->SetNext(i, node);\n    }",
    },
    {
      title: "The forced merge that fixed the write-stall deadlock",
      lang: "cpp",
      file: "src/db.cc",
      source: "  // No similar-size run, but so many tables that writers are about to stall.\n  // Waiting for a run that may never form would block writers forever (sizes\n  // that each differ by 2x never qualify), so merge the cheapest group of\n  // adjacent tables instead.\n  if (n >= options.stall_table_count) {\n    const size_t w = options.compaction_min_tables;\n    uint64_t best = UINT64_MAX;\n    for (size_t b = 0; b + w <= n; b++) {\n      uint64_t total = 0;\n      for (size_t i = b; i < b + w; i++) total += sizes[i];\n      if (total <= best) {  // ties go to the newer group\n        best = total;\n        *begin = b;\n        *end = b + w;\n      }\n    }\n    return true;\n  }",
    },
  ],
  questions: [
    {
      q: "Walk me through what happens on a PUT.",
      a: "The writer takes write_mu_, gets the next sequence number, and appends a [crc32][length][payload] record to the WAL in one write(2), synced per --sync. Then it inserts a new versioned entry into the skiplist memtable and replies OK. When the memtable passes 64 MB it is frozen, a new memtable and WAL take over, and a background thread flushes it to an SSTable. The old WAL is deleted only after the manifest that lists the new table is durable.",
    },
    {
      q: "How does a GET find a key, and what does it cost?",
      a: "It checks the active memtable, the frozen memtable, then each SSTable newest first. For each table it checks the key range and the Bloom filter in memory, binary-searches the in-memory sparse index, and preads one data block. The first version found wins, and a tombstone means NOT_FOUND. With Bloom filters, a missing-key lookup read 0.0324 data blocks on average, down from 4.0000.",
    },
    {
      q: "How do you know acknowledged writes survive a crash?",
      a: "The crash test kills the server with SIGKILL at a random point, restarts it and checks every write whose OK had arrived. With --sync full, 100 kills lost 0 of 29,531 acknowledged puts and undid 0 of 2,925 deletes. Two more 100-kill runs with a 16 KB memtable also lost 0. kill -9 is not power loss, though: a --sync none run also lost 0, so power-loss safety rests on F_FULLFSYNC and the sync order, not on a measurement.",
    },
    {
      q: "Why are durable writes only 336 per second?",
      a: "With --sync full, every write calls F_FULLFSYNC, which makes the drive flush its cache and costs about 3 ms (p50 3.0 ms, p99 4.1 ms). There is no group commit, so each write waits for its own flush. Plain fsync is 48,031 writes/s on macOS, but at 17.8 µs it clearly does not reach the drive. Group commit is the listed missing piece.",
    },
    {
      q: "Why size-tiered compaction instead of leveled?",
      a: "Size-tiered merges runs of similar-size adjacent tables, which rewrites data fewer times and keeps write amplification low: 4.59 including the WAL after 10M keys. The cost is that more tables can overlap a key, so a lookup may check several, and a merge needs space for inputs and output at once. Leveled compaction is not implemented.",
    },
    {
      q: "How do concurrent readers and writers avoid stepping on each other?",
      a: "Writes are serialized by write_mu_. The skiplist publishes a finished node with a release store and readers use acquire loads, so memtable reads take no lock. Readers take a short lock on mu_ only to copy a shared_ptr to the current Version (memtables plus table list), then read without a lock; flush and compaction install a new Version instead of changing the old one. A compaction can unlink input files right away because readers holding the old Version keep their open file descriptors.",
    },
    {
      q: "How did you size the Bloom filter, and did it match theory?",
      a: "10 bits per key with k = 7 probes, which is round(10 × ln 2). The probes come from one 64-bit MurmurHash64A split into two halves (double hashing). Over 3,999,998 filter checks, the measured false-positive rate was 0.809% against 0.819% from (1 − e^(−kn/m))^k. Missing-key reads went from 155,336 to 3,565,132 per second, mostly CPU and syscall work avoided since both runs hit a warm OS cache.",
    },
    {
      q: "What was the hardest bug?",
      a: "A write-stall deadlock. Writers wait at 40 tables for compaction to catch up, but tables whose sizes each differ by about 2× never form a size-tiered run, so compaction never ran and writers waited forever. I found it when ConcurrentLoadWithCompaction hung, by running tests under a watchdog and sampling the stuck process. At the stall limit, compaction now merges the cheapest group of adjacent tables, covered by ForcedMergeAtStallLimit.",
    },
    {
      q: "How are deletes handled?",
      a: "A delete writes a tombstone entry with its own sequence number, which hides older values of the key in older tables. Compaction keeps a tombstone unless the merged run includes the oldest table, since otherwise an older table could still hold a value it must hide. CompactAll merges every table into one and drops all tombstones.",
    },
    {
      q: "What would you add next?",
      a: "The README lists the gaps: no group commit (so durable writes top out at 336/s), no leveled compaction, no block cache, no compression, and benchmarks that are single-threaded single runs on one machine. The server is simple too: no authentication, keys cannot contain spaces, values cannot contain newlines, and it uses one thread per connection.",
    },
  ],
  terms: [
    { term: "Write-ahead log (WAL)", def: "An append-only file every write goes to before the memtable, so the memtable can be rebuilt after a crash." },
    { term: "Memtable", def: "The in-memory sorted buffer (here a skiplist) that holds recent writes until it is flushed to an SSTable." },
    { term: "SSTable", def: "An immutable, sorted file of entries with an index, a Bloom filter and a footer." },
    { term: "Tombstone", def: "A delete marker stored as an entry, so it can hide older values of the same key in older tables." },
    { term: "Bloom filter", def: "A bit array that answers 'possibly present' or 'definitely absent' for a key, with no false negatives and a tunable false-positive rate." },
    { term: "Write amplification", def: "Bytes written to disk divided by bytes the user wrote; here 4.59 including the WAL." },
    { term: "Size-tiered compaction", def: "Merging groups of similar-size tables into one larger table, which rewrites data fewer times than leveled compaction." },
    { term: "F_FULLFSYNC", def: "A macOS fcntl that makes the drive flush its own cache, which plain fsync on macOS does not wait for." },
  ],
};

export default story;
