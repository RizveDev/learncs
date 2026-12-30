import type { BiText, LessonData } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

export const PG_TUNING_EXPLAIN_LESSONS: LessonData[] = [
  // =========================================================================
  // 6. pg-indexes-gin-gist-brin-skipscan
  // =========================================================================
  {
    slug: "pg-indexes-gin-gist-brin-skipscan",
    stageId: 11,
    order: 1101,
    codeMode: "postgres-dba",
    tradeoffColumns: ["B-Tree / Hash", "GIN / GiST / SP-GiST", "BRIN / Bloom"],
    title: t(
      "PostgreSQL 18/19 ইনডেক্স মাস্টারি: B-Tree, Hash, GIN, GiST, SP-GiST, BRIN, `uuidv7()` ও Skip Scan",
      "PostgreSQL 18/19 Index Mastery: B-Tree, Hash, GIN, GiST, SP-GiST, BRIN, `uuidv7()` & Skip Scan",
    ),
    shortTitle: t("PG Indexes & Skip Scan", "PG Indexes & Skip Scan"),
    summary: t(
      "প্রতিটি কলামে অন্ধভাবে B-Tree দিলেই হবে না! অফিসিয়াল **PostgreSQL 19 ডকস** অনুযায়ী সব **৬টি বিল্ট-ইন ইনডেক্স (`B-Tree`, `Hash`, `GiST`, `SP-GiST`, `GIN`, `BRIN`) + `bloom`**, **Partial/Covering (`INCLUDE`)**, **PG 18-এর `uuidv7()`** (UUIDv4 page-split ও WAL bloat শেষ!), এবং **PG 18 B-Tree Skip Scan**!",
      "Stop slapping B-trees on every column. Master all **6 built-in PostgreSQL index types (`B-Tree`, `Hash`, `GiST`, `SP-GiST`, `GIN`, `BRIN`) + `bloom`**, **Partial & Covering (`INCLUDE`) indexes**, **PG 18 `uuidv7()`** (killing UUIDv4 bloat), and **PG 18 B-tree Skip Scan**.",
    ),
    readMinutes: 26,
    difficulty: "Intermediate",
    prerequisites: ["db-slotted-pages-btree-splits"],
    whyItMatters: t(
      "ভুল ইনডেক্স বেছে নিলে ১০ কোটি লাইনের টেবিলে `SELECT` ১০ সেকেন্ড নেয়, অথবা অপ্রয়োজনীয় ইনডেক্স `INSERT` ৩× ধীর করে দেয়। PostgreSQL 18-এর `uuidv7()` ও B-Tree Skip Scan প্রোডাকশন পারফরম্যান্সে বিশাল পরিবর্তন এনেছে!",
      "Wrong indexes turn millisecond reads into 10-second scans and crush write throughput. PG 18's `uuidv7()` and B-tree Skip Scan unlock dramatic real-world gains.",
    ),
    mentalModel: {
      heading: t("লাইব্রেরিতে বই খোঁজার ৬টি আলাদা ক্যাটালগ!", "Six Different Library Catalogs Inside PostgreSQL"),
      paragraphs: [
        t(
          "**`L0–L2` Absolute Zero:** একটা ১০ কোটি পাতার বইয়ে *“বিরিয়ানি”* খুঁজতে গেলে শুরু থেকে শেষ পর্যন্ত পড়া (Seq Scan) অসম্ভব ধীর! **Index** হলো বইয়ের পেছনের সূচিপত্র। তবে সব সূচিপত্র এক নয় — `postgresql.org/docs/current/indexes-types.html` অনুযায়ী PostgreSQL-এ **৬টি আলাদা ইনডেক্স** আছে (এবং `bloom` এক্সটেনশন)।",
          "**`L0–L2` Absolute Zero:** Scanning every row (`Seq Scan`) dies at scale. PostgreSQL offers **6 specialized built-in index engines** (plus `bloom`) matched to different query operators.",
        ),
        t(
          "**`PG 18` বড় আপডেট — `uuidv7()` ও B-Tree Skip Scan:** এলোমেলো **UUIDv4** প্রতি ইনসার্টে B-Tree-এর মাঝখানে গিয়ে পেজ ভেঙে (page-split) প্রচুর WAL ও ব্লট বানায়! PG 18-এর **`uuidv7()`** সময়-অনুযায়ী সাজানো হওয়ায় সব ইনসার্ট ডানদিকে সুন্দরভাবে বসে। আর **B-Tree Skip Scan** দিয়ে `(region, created_at)` ইনডেক্স থাকলেও `region` ছাড়া শুধু `created_at` কোয়েরিতে ইনডেক্স কাজ করে!",
          "**PG 18 Upgrades:** Random UUIDv4 scatters inserts causing page splits and WAL bloat; **`uuidv7()`** stays time-ordered. **B-tree Skip Scan** lets queries omit low-cardinality leading index columns!",
        ),
      ],
      analogy: t("দামের রেঞ্জে **B-Tree**, JSONB/ট্যাগে **GIN**, ম্যাপ/তারিখের ওভারল্যাপে **GiST**, আর টেরাবাইট লগ টেবিলে মাত্র ১ MB-র **BRIN**!", "Use B-Tree for order, GIN for JSONB/arrays, GiST for ranges/geo, and tiny BRIN summaries for ordered TB logs."),
    },
    predictPuzzle: {
      prompt: t(
        "একটি ৫ TB লগ টেবিলে `created_at` দিয়ে সময়-অনুযায়ী ডেটা ঢুকতো, তাই BRIN ইনডেক্স ছিল মাত্র ২ MB ও সুপার-ফাস্ট। একদিন ডেটা মাইগ্রেশনে পুরোনো ডেটা এলোমেলো ক্রমে ইনসার্ট হলো — হঠাৎ BRIN ইনডেক্স পুরোপুরি অকেজো হয়ে গেল! কেন?",
        "A 2 MB BRIN index on a 5 TB log table suddenly stopped accelerating queries after an out-of-order backfill! Why?",
      ),
      answer: t(
        "BRIN প্রতিটি physical block range-এর শুধু **`min` আর `max`** মান রাখে! এলোমেলো ক্রমে ডেটা ঢুকলে প্রতিটি রেঞ্জের `min..max` পুরো সময়সীমা ছড়িয়ে পড়ে (`pg_stats.correlation` শূন্যের কাছাকাছি) — তাই BRIN কোনো ব্লক বাদ দিতে পারে না!",
        "BRIN stores only per-range `min`/`max` summaries. Once physical row correlation collapses, every range matches every filter (`postgresql.org`).",
      ),
    },
    visualizerId: "pg-explain-vacuum",
    visualizerIntro: t("উপরের **`Indexes ও EXPLAIN BUFFERS`** ট্যাবে ক্লিক করে `B-Tree (UUIDv7)`, `Skip Scan`, `GIN`, `GiST` ও `BRIN`-এর সাইজ ও buffer hits তুলনা করো।", "Compare size, buffer hits, and queries across all Postgres index types in the lab above."),
    codeExample: {
      title: t("All 6 Index Types + `uuidv7()` + Partial/Covering + `EXCLUDE USING gist`", "PostgreSQL 18/19 Indexing Toolkit"),
      description: t("অফিসিয়াল `postgresql.org/docs/current/indexes-types.html` মেনে প্রোডাকশন ইনডেক্স DDL:", "Production-ready index DDL covering every core engine."),
      sql: {
        code: `-- 1. PG 18 uuidv7() prevents random UUIDv4 B-Tree page-split & WAL bloat!
CREATE TABLE orders (
  id          uuid PRIMARY KEY DEFAULT uuidv7(),
  region      text NOT NULL,
  status      text NOT NULL,
  total_paisa bigint NOT NULL,
  tags        jsonb NOT NULL DEFAULT '[]',
  created_at  timestamptz NOT NULL DEFAULT now()
);

-- 2. Partial + Covering B-Tree (Index-Only Scan on active orders only!)
CREATE INDEX CONCURRENTLY idx_orders_active_region
  ON orders (region, created_at)
  INCLUDE (total_paisa)
  WHERE status = 'pending';

-- 3. GIN for JSONB containment (@>) & arrays (tune fastupdate for write bursts)
CREATE INDEX CONCURRENTLY idx_orders_tags_gin
  ON orders USING gin (tags) WITH (fastupdate = on, gin_pending_list_limit = 4096);

-- 4. GiST for overlapping ranges (double-booking impossible at DB level!)
CREATE TABLE bookings (
  room_id int NOT NULL,
  stay    daterange NOT NULL,
  EXCLUDE USING gist (room_id WITH =, stay WITH &&)
);

-- 5. BRIN for multi-TB append-only logs (check pg_stats.correlation first!)
CREATE INDEX CONCURRENTLY idx_events_ts_brin
  ON events USING brin (created_at) WITH (pages_per_range = 128);`,
        note: t("মনে রাখো: `CREATE INDEX CONCURRENTLY` কখনোই `BEGIN...COMMIT` ট্রানজ্যাকশন ব্লকের ভেতরে চলবে না; আর `LIKE 'foo%'` B-Tree-তে non-C লোকেলে `text_pattern_ops` লাগে।", "Never wrap `CONCURRENTLY` in a transaction block. Verify BRIN correlation via `pg_stats`."),
        runCmd: "psql -f indexes.sql",
      },
    },
    keyTakeaways: [
      { title: t("৬টি বিল্ট-ইন ইনডেক্স + `bloom`", "Pick the Right Index Engine"), detail: t("`B-Tree` (order/range), `Hash` (equality only), `GiST` (geo/ranges/k-NN), `SP-GiST` (tries/quadtrees), `GIN` (JSONB/arrays), `BRIN` (correlated TB logs)।", "Match operator class directly to the index engine.") },
      { title: t("PG 18 `uuidv7()` ও Skip Scan", "Modern PG 18 Wins"), detail: t("`uuidv7()` পেজ-স্প্লিট ও WAL কমায়; Skip Scan লিডিং কলাম ছাড়াও মাল্টিকলাম B-Tree ব্যবহার করে।", "Adopt `uuidv7()` for new PKs and leverage B-tree Skip Scan.") },
      { title: t("Partial + Covering (`INCLUDE`)", "Tiny Fast Index-Only Scans"), detail: t("`WHERE status='pending'` ও `INCLUDE (...)` দিয়ে ইনডেক্স ছোট রেখে heap হিট শূন্যে নামাও।", "Partial indexes cut RAM footprint while `INCLUDE` unlocks Index-Only Scans.") },
    ],
    tradeoffs: [
      { label: t("অপারেটর", "Operators"), c: t("`< = >`, `BETWEEN`, `IS NULL` (Hash: `=` only)", "Range/order (Hash: `=` only)"), rust: t("`@> <@ &&` (GIN), `<->` k-NN (GiST/SP-GiST)", "Containment & geometric/k-NN"), csharp: t("Linear `< = >` summaries (BRIN)", "Range summaries (correlated)") },
      { label: t("সাইজ/রাইট খরচ", "Size & Writes"), c: t("মাঝারি; UUIDv4-এ bloat", "Medium; UUIDv4 bloats"), rust: t("GIN রাইট ভারী (`fastupdate`)", "GIN heavy on writes"), csharp: t("BRIN ~৩০০× ছোট!", "BRIN ~300× smaller") },
      { label: t("বিশেষ সতর্কতা", "Gotcha"), c: t("Non-C locale `LIKE 'a%'` এ opclass চাই", "Needs `text_pattern_ops`"), rust: t("`SP-GiST` non-balanced trie/quadtree", "Best for skewed prefixes/points"), csharp: t("এলোমেলো ইনসার্টে BRIN অকেজো!", "Useless if correlation drops") },
    ],
    quiz: [
      { id: "q-pg-idx-1", question: t("PostgreSQL `Hash` ইনডেক্স কোন অপারেটর সাপোর্ট করে?", "Which operator does a PostgreSQL `Hash` index support?"), options: [t("কেবল সাধারণ সমতা (`=`)", "Only simple equality (`=`)"), t("`BETWEEN` ও `ORDER BY`", "`BETWEEN` and `ORDER BY`"), t("JSONB `@>`", "JSONB `@>`")], correctIndex: 0, explanation: t("`postgresql.org/docs/current/indexes-types.html` অনুযায়ী Hash ইনডেক্স ৩২-বিট হ্যাশ রাখে এবং শুধু `=` সাপোর্ট করে।", "Hash indexes support equality comparisons (`=`) exclusively.") },
      { id: "q-pg-idx-2", question: t("হোটেল রুমে একই তারিখে ডাবল-বুকিং ডেটাবেস লেভেলেই অসম্ভব করতে কোন ইনডেক্স/কনস্ট্রেইন্ট ব্যবহার করবে?", "Which constraint/index prevents overlapping date bookings directly inside Postgres?"), options: [t("`EXCLUDE USING gist (room_id WITH =, stay WITH &&)`", "`EXCLUDE USING gist (room_id WITH =, stay WITH &&)`"), t("`HASH` index", "`HASH` index"), t("`BRIN` index", "`BRIN` index")], correctIndex: 0, explanation: t("GiST ওভারল্যাপিং রেঞ্জ (`&&`) চেক করে atomicভাবে ডাবল-বুকিং ব্লক করে।", "GiST supports overlap operators for exclusion constraints.") },
      { id: "q-pg-idx-3", question: t("PostgreSQL 18-এ UUIDv4-এর বদলে `uuidv7()` ব্যবহারের মূল সুবিধা কী?", "Why prefer PG 18's `uuidv7()` over random UUIDv4 as a primary key?"), options: [t("সময়-অনুযায়ী সাজানো থাকায় B-Tree page-split ও WAL bloat অনেক কমে", "Time-ordered keys drastically reduce B-tree page splits and WAL bloat"), t("UUIDv7 মাত্র ২ বাইট", "It's only 2 bytes"), t("এটি ইনডেক্স ছাড়া কাজ করে", "Needs no index")], correctIndex: 0, explanation: t("PG 18 রিলিজ নোটস অনুযায়ী `uuidv7()` র‍্যান্ডম B-Tree স্ক্যাটার দূর করে।", "Monotonic timestamp prefixes keep B-tree inserts localized.") },
      { id: "q-pg-idx-4", question: t("`BRIN` ইনডেক্স কার্যকর হওয়ার প্রধান পূর্বশর্ত কী?", "What is the key requirement for a `BRIN` index to perform well?"), options: [t("কলামের মান টেবিলের physical row order-এর সাথে উচ্চভাবে correlated থাকতে হবে", "Column values must correlate closely with physical table row order"), t("প্রতিটি রো JSONB হতে হবে", "Every row must be JSONB"), t("টেবিল ছোট হতে হবে", "Table must be tiny")], correctIndex: 0, explanation: t("`pg_stats.correlation` চেক করে দেখো মান ~`±1.0` কি না।", "Out-of-order inserts destroy BRIN pruning efficiency.") },
      { id: "q-pg-idx-5", question: t("`CREATE INDEX CONCURRENTLY` সম্পর্কে কোন কথাটি সত্য?", "Which rule applies to `CREATE INDEX CONCURRENTLY`?"), options: [t("এটি explicit `BEGIN...COMMIT` ট্রানজ্যাকশন ব্লকের ভেতরে চালানো যায় না", "It CANNOT run inside an explicit transaction block"), t("এটি পুরো টেবিল write-lock করে", "It blocks all writes"), t("এটি শুধু Hash ইনডেক্স বানায়", "Only builds Hash indexes")], correctIndex: 0, explanation: t("`CONCURRENTLY` একাধিক ট্রানজ্যাকশন ধাপে চলে তাই `BEGIN` ব্লকে এরর দেয়।", "Run it outside explicit transaction blocks to avoid write locking.") },
    ],
    furtherReading: [
      { title: "PostgreSQL 19 Index Types", author: "PostgreSQL Global Dev Group", section: t("B-Tree, Hash, GiST, SP-GiST, GIN, BRIN & bloom", "B-Tree, Hash, GiST, SP-GiST, GIN, BRIN & bloom"), isFree: true, url: "https://www.postgresql.org/docs/current/indexes-types.html" },
      { title: "PostgreSQL 18 Release Notes", author: "PostgreSQL", section: t("`uuidv7()`, B-tree Skip Scan & Async I/O", "`uuidv7()`, B-tree Skip Scan & Async I/O"), isFree: true, url: "https://www.postgresql.org/docs/18/release-18.html" },
    ],
    deepChapter: {
      primer: { title: t("প্রাথমিক পরিভাষা (Indexes)", "Pre-Flight Primer (Indexes)"), intro: t("৩টি মূল শব্দ:", "Three essentials:"), terms: [{ term: "Index-Only Scan", meaning: t("টেবিল (heap)-এ না গিয়েই শুধু ইনডেক্স + Visibility Map থেকে উত্তর দেওয়া।", "Answers queries without touching heap pages.") }, { term: "Correlation", meaning: t("কলামের মান ডিস্কে সাজানো আছে কি না (`-1` থেকে `+1`)।", "Physical row order alignment measured in `pg_stats`.") }, { term: "Skip Scan (PG 18)", meaning: t("মাল্টিকলাম ইনডেক্সের প্রথম কলাম বাদ দিলেও ইনডেক্স ব্যবহার করতে পারা।", "Scans trailing columns across distinct leading values.") }] },
      naiveExample: { heading: t("সাধারণ ভুল: `uuid` v4 PK + `LIKE '%biryani%'` B-Tree-তে!", "Naive Attempt: UUIDv4 PK & Leading-Wildcard `LIKE`"), intro: t("রাইট স্পিড ও রিড স্পিড দুটোই ধ্বংস:", "Double performance trap:"), lang: "sql", code: `CREATE TABLE logs (id uuid DEFAULT gen_random_uuid() PRIMARY KEY, msg text);
CREATE INDEX ON logs (msg);
SELECT * FROM logs WHERE msg LIKE '%timeout%';  -- Ignores B-Tree!`, output: `Seq Scan + massive WAL amplification from random UUIDv4 inserts!`, whyItFailed: [t("Leading `%` থাকলে B-Tree কাজ করে না (`pg_trgm` GIN লাগে!)।", "B-tree only accelerates anchored prefix `LIKE 'foo%'`."), t("UUIDv4 প্রতি ইনসার্টে র‍্যান্ডম পেজ স্প্লিট ঘটায়।", "Random UUIDv4 destroys cache locality.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: `pg_trgm` GIN দিয়ে `%timeout%` ফাস্ট করো", "Step 1: `pg_trgm` GIN for Substring Search"), explain: t("সাবস্ট্রিং সার্চে `pg_trgm` এক্সটেনশন + GIN ব্যবহার করো।", "Accelerate wildcard matches with trigram GIN indexes."), lang: "sql", code: `CREATE EXTENSION IF NOT EXISTS pg_trgm;\nCREATE INDEX CONCURRENTLY idx_logs_msg_trgm ON logs USING gin (msg gin_trgm_ops);`, output: `Query drops from 4,200ms -> 6ms!`, breakdown: [t("ট্রিগ্রাম (`%`) ইনভার্টেড ইনডেক্স ব্যবহার করে।", "Indexes 3-char trigrams for fast substring lookup.")] }],
      traps: [{ title: t("অপ্রয়োজনীয় ডজনখানেক ইনডেক্স রাখা", "Over-Indexing Crushes Write Throughput"), severity: "perf", lang: "sql", incorrectCode: `-- 12 redundant B-Tree indexes on a high-write orders table!`, errorOutput: `INSERTs 4x slower + extra WAL + autovacuum backlog!`, correctCode: `-- Audit unused indexes regularly via pg_stat_user_indexes (idx_scan = 0)!`, explanation: t("প্রতিটি `INSERT`/`UPDATE`-এ সব ইনডেক্স আপডেট করতে হয়।", "Drop unused indexes after checking `pg_stat_user_indexes`.") }],
      advancedDive: { heading: t("সিনিয়র → Fellow (`L5–L9+`): SP-GiST, `bloom` ও PG 18 Skip Scan", "Senior → Fellow (`L5–L9+`): Specialist Engines"), intro: t("বিশেষায়িত ডেটা স্ট্রাকচার:", "Advanced access methods:"), blocks: [{ title: t("`L5–L9+` · SP-GiST, `bloom` & Visibility Map", "`L5–L9+` · SP-GiST, `bloom` & Visibility Map"), body: t("আন-ব্যালেন্সড radix trie/quadtree ডেটায় **SP-GiST**, অনেকগুলো কলামের এলোমেলো equality ফিল্টারে **`bloom`** এক্সটেনশন, আর Index-Only Scan পেতে Visibility Map (`all-visible`/`all-frozen`) সতেজ রাখা অপরিহার্য!", "Use SP-GiST for skewed tries/points, `bloom` for multi-column equality combinations, and eager vacuuming for Index-Only Scans.") }], checklist: [t("নতুন PK-তে `uuidv7()` ব্যবহার?", "Using `uuidv7()` for new UUID PKs?"), t("অব্যবহৃত ইনডেক্স (`idx_scan=0`) অডিট?", "Auditing unused indexes?"), t("BRIN-এর আগে `correlation` চেক?", "Verified `pg_stats.correlation` for BRIN?"), t("`CONCURRENTLY` ট্রানজ্যাকশন বাইরে?", "CONCURRENTLY run outside tx blocks?")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Index for Active Orders", "Mini Challenge: Write a Covering Partial Index"), prompt: t("`status='pending'` অর্ডারের জন্য `(region, created_at)` ও `INCLUDE (total_paisa)` দিয়ে একটি `CONCURRENTLY` ইনডেক্স লেখো।", "Write a partial covering index on pending orders for `(region, created_at)` including `total_paisa`."), hint: t("`WHERE status = 'pending'` যোগ করো।", "Combine `INCLUDE` and `WHERE`."), lang: "sql", sampleSolution: `CREATE INDEX CONCURRENTLY idx_pending_orders
  ON orders (region, created_at)
  INCLUDE (total_paisa)
  WHERE status = 'pending';` },
      nextBridge: { text: t("ইনডেক্স তো বানালে — এবার **PostgreSQL 18/19-এর `EXPLAIN (ANALYZE, BUFFERS, SERIALIZE, IO, WAL)`** পড়ে প্রমাণ করো কোয়েরিটি আসলেই ফাস্ট কি না!", "Next: verify plans deeply with **PG 18/19 `EXPLAIN (ANALYZE, BUFFERS, IO, WAL, SERIALIZE)`**."), nextSlug: "pg-explain-analyze-buffers-io", nextTitle: t("EXPLAIN ANALYZE ও IO/WAL", "EXPLAIN ANALYZE & IO/WAL") },
    },
  },

  // =========================================================================
  // 7. pg-explain-analyze-buffers-io
  // =========================================================================
  {
    slug: "pg-explain-analyze-buffers-io",
    stageId: 11,
    order: 1102,
    codeMode: "postgres-dba",
    tradeoffColumns: ["`BUFFERS` / `IO`", "`WAL` / `MEMORY`", "`SERIALIZE` / `GENERIC_PLAN`"],
    title: t(
      "PostgreSQL 18/19 `EXPLAIN (ANALYZE, BUFFERS, IO, WAL, SERIALIZE)`: স্লো কোয়েরির এক্স-রে!",
      "Mastering PostgreSQL 18/19 EXPLAIN: BUFFERS, IO, WAL, MEMORY, SERIALIZE & Index Searches",
    ),
    shortTitle: t("EXPLAIN BUFFERS & IO", "EXPLAIN BUFFERS & IO"),
    summary: t(
      "প্লেইন `EXPLAIN` শুধু অনুমান দেখায়! **PG 18/19 অফিসিয়াল আপডেটসহ** শিখো: **`BUFFERS` এখন `ANALYZE`-এ ডিফল্ট**, **fractional row counts**, **`Index Searches: N` (Skip Scan/ANY ডিবাগ!)**, **`SERIALIZE [TEXT|BINARY]` (TOAST খরচ!)**, **`WAL` / `MEMORY` / `IO`**, **`SETTINGS`**, **`GENERIC_PLAN`**, ও PG 18 **Async I/O (`pg_aios`)**।",
      "Plain `EXPLAIN` only guesses! Master **PG 18/19**: **`BUFFERS` on by default**, **fractional row counts**, **`Index Searches: N`**, **`SERIALIZE [TEXT|BINARY]`**, **`WAL` / `MEMORY` / `IO`**, **`SETTINGS`**, **`GENERIC_PLAN`**, DML rollback safety, and PG 18 **Async I/O (`pg_aios`)**.",
    ),
    readMinutes: 25,
    difficulty: "Advanced",
    prerequisites: ["pg-indexes-gin-gist-brin-skipscan"],
    whyItMatters: t(
      "একটি কোয়েরি যদি `100ms` নেয় — সেটা কি RAM কম, `work_mem` ডিস্ক স্পিল, TOAST ডিকম্প্রেশন, নাকি planner estimate ভুল হওয়ার কারণে? `EXPLAIN (ANALYZE, BUFFERS, IO, SERIALIZE)` ছাড়া তুমি শুধু অন্ধকারে অনুমান করবে!",
      "Without `BUFFERS`, `IO`, and `SERIALIZE`, you're guessing whether latency came from cold disk reads, `work_mem` spills, TOAST decoding, or bad planner stats.",
    ),
    mentalModel: {
      heading: t("শুধু স্পিডোমিটার নয় — পুরো ইঞ্জিনের এক্স-রে রিপোর্ট!", "Don't Just Time It — X-Ray Every Buffer, Disk Read & Spill"),
      paragraphs: [
        t(
          "**`L0–L2` Absolute Zero:** `EXPLAIN` হলো গুগল ম্যাপের অনুমান (*“১৫ মিনিট লাগতে পারে”*), আর **`EXPLAIN ANALYZE`** হলো সত্যি সত্যি গাড়ি চালিয়ে মাপা! **সাবধান:** `UPDATE`/`DELETE`-এ `ANALYZE` চালালে আসল ডেটা বদলে যায় — তাই সবসময় **`BEGIN; EXPLAIN ANALYZE ...; ROLLBACK;`** ব্যবহার করো!",
          "**`L0–L2` Absolute Zero:** `EXPLAIN` is an estimate; `EXPLAIN ANALYZE` *executes* the query! Always wrap DML inside `BEGIN; EXPLAIN ANALYZE ...; ROLLBACK;`.",
        ),
        t(
          "**`PG 18/19` নতুন সুপারপাওয়ার (`using-explain.html`):**\n- **`BUFFERS` ডিফল্ট!** `shared hit` = RAM; `shared read` = ডিস্ক/OS ক্যাশ; `temp read/written` = `work_mem` কম পড়ে ডিস্কে spill করেছে!\n- **`Index Searches: N`:** `= ANY(...)` বা **B-Tree Skip Scan** কতবার ইনডেক্স খুঁজল তা ধরা পড়ে।\n- **`SERIALIZE TEXT|BINARY`:** TOAST fetch ও output ফরম্যাটিংয়ের লুকানো খরচ দেখায় (যদিও নেটওয়ার্ক send বাদে)।\n- **`IO` ও PG 18 Async I/O (`pg_aios`):** prefetch queue distance ও concurrent I/O waits!",
          "**PG 18/19 Highlights:** `BUFFERS` enabled by default, fractional row counts, **`Index Searches: N`**, **`SERIALIZE`**, **`WAL`**, **`MEMORY`**, **`IO`**, and PG 18 **Async I/O (`pg_aios`)**!",
        ),
      ],
      analogy: t("`shared hit` হলো টেবিলের ওপর থেকে বই নেওয়া (০.০০১ms), আর `temp written` হলো টেবিল ছোট হওয়ায় বারবার ফ্লোরে বই রাখা (`work_mem` বাড়াও!)।", "`shared hit` = RAM fast path; `temp written` = disk spill signaling `work_mem` is too small."),
    },
    predictPuzzle: {
      prompt: t(
        "একটি `EXPLAIN ANALYZE` রিপোর্টে মোট সময় এসেছে `12ms`, অথচ ক্লায়েন্ট অ্যাপে ওই একই `SELECT` নিতে সময় লাগছে `900ms`! নেটওয়ার্ক ঠিক আছে — কেন এত বিশাল পার্থক্য?",
        "`EXPLAIN ANALYZE` prints `Execution Time: 12ms`, yet the app takes `900ms` over a fast LAN! What hidden cost did default `EXPLAIN ANALYZE` hide?",
      ),
      answer: t(
        "**TOAST fetch ও Output Serialization!** ডিফল্ট `SERIALIZE NONE` কলামের বিশাল JSONB/TEXT ডিকম্প্রেশন বা আউটপুট রূপান্তর মাপে না! PG 17/18/19-এ **`EXPLAIN (ANALYZE, SERIALIZE TEXT)`** (অথবা `BINARY`) চালালেই লুকানো `888ms` বেরিয়ে আসবে (`sql-explain.html`)!",
        "**TOAST decompression & output conversion!** Default `SERIALIZE NONE` skips serializing rows. Run **`EXPLAIN (ANALYZE, SERIALIZE TEXT)`** (or `BINARY`) to expose hidden TOAST/output costs!",
      ),
    },
    visualizerId: "pg-explain-vacuum",
    visualizerIntro: t("উপরের **`Indexes ও EXPLAIN BUFFERS`** ট্যাবে হিট ও ডিস্ক রিড ব্লকের পার্থক্য যাচাই করো।", "Inspect `shared hit` vs `shared read` block patterns in the lab above."),
    codeExample: {
      title: t("Full PG 18/19 EXPLAIN Suite + Safe DML + `pg_stat_statements` + AIO View", "PG 18/19 Diagnostic SQL Suite"),
      description: t("অফিসিয়াল `sql-explain.html` ও `release-18/19` অনুযায়ী প্রোডাকশন ডায়াগনস্টিক কোয়েরি:", "Real DBA diagnostic queries from PostgreSQL 18/19 docs."),
      sql: {
        code: `-- 1. Complete X-ray (PG 18+: BUFFERS is default with ANALYZE!)
EXPLAIN (ANALYZE, BUFFERS, SERIALIZE TEXT, WAL, MEMORY, IO, SETTINGS)
SELECT id, total_paisa FROM orders WHERE region = 'dhaka' ORDER BY created_at DESC LIMIT 50;

-- 2. Parameterized generic plan WITHOUT executing query
EXPLAIN (GENERIC_PLAN) SELECT * FROM orders WHERE id = $1;

-- 3. ALWAYS wrap mutating DML inside ROLLBACK!
BEGIN;
EXPLAIN (ANALYZE, BUFFERS) DELETE FROM temp_events WHERE created_at < now() - interval '90 days';
ROLLBACK;

-- 4. Find top total-time offenders via pg_stat_statements
SELECT left(query, 80) AS q, calls, round(mean_exec_time::numeric, 2) AS avg_ms,
       shared_blks_read, temp_blks_written
FROM pg_stat_statements
ORDER BY total_exec_time DESC LIMIT 10;

-- 5. PG 18 Async I/O diagnostics & tuning check
SHOW io_method;  -- worker | io_uring | sync
SELECT * FROM pg_aios LIMIT 10;`,
        note: t("`TIMING OFF` দিলে খুব বড় কোয়েরিতে clock-read ওভারহেড বাদ পড়ে; আর `BEFORE` trigger মূল নোডে, `AFTER` আলাদা, এবং deferred constraint trigger একেবারেই মাপা হয় না!", "`BEFORE` triggers count inside modifying node; `AFTER` separately; deferred constraint triggers aren't timed."),
        runCmd: "psql -f explain_lab.sql",
      },
    },
    keyTakeaways: [
      { title: t("`BUFFERS` + `SERIALIZE` + `IO` + `WAL`", "Never Stop at Plain `EXPLAIN`"), detail: t("PG 18+-এ `BUFFERS` ডিফল্ট; TOAST ধরতে `SERIALIZE`, ডিস্ক স্পিলে `temp written`, prefetch-এ `IO`।", "Inspect memory, spills, TOAST decoding, WAL FPIs & IO waits together.") },
      { title: t("`BEGIN ... ROLLBACK` + Trigger Caveat", "Safe DML Analysis"), detail: t("DML-এ `ANALYZE` আসল ডেটা বদলায়; deferred triggers-এর সময় `EXPLAIN`-এ দেখা যায় না!", "Always roll back DML tests and remember deferred trigger blind spots.") },
      { title: t("PG 18 AIO (`pg_aios`) ও `Index Searches`", "Diagnose Modern PG 18/19"), detail: t("`Index Searches: N` দিয়ে Skip Scan ও `= ANY(...)` array efficiency ধরো।", "Watch `Index Searches` and `io_method` (`worker` / `io_uring`).") },
    ],
    tradeoffs: [
      { label: t("`shared hit` বনাম `read`", "RAM vs Disk"), c: t("বেশি `hit` = দ্রুত RAM", "High hit = hot cache"), rust: t("বেশি `read` = cold / small `shared_buffers`", "High read = I/O bound"), csharp: t("`temp written > 0` = `work_mem` কম!", "Spill = raise `work_mem`") },
      { label: t("`EXPLAIN` অপশন", "Options"), c: t("`SERIALIZE TEXT` (TOAST)", "Exposes TOAST cost"), rust: t("`GENERIC_PLAN` (`$1`)", "Plans without running"), csharp: t("`TIMING OFF` (low overhead)", "Skips per-row clock calls") },
      { label: t("অতিরিক্ত টুল", "Tools"), c: t("`pg_stat_statements`", "Top queries over time"), rust: t("PEV2 / Depesz", "Visual plan flamegraphs"), csharp: t("`pg_overexplain` / `pg_plan_advice`", "PG 18/19 deep debug") },
    ],
    quiz: [
      { id: "q-pg-exp-1", question: t("PostgreSQL 18+-এ `EXPLAIN ANALYZE` চালালে কোন অপশনটি এখন **ডিফল্টভাবেই** যুক্ত থাকে?", "Starting in PostgreSQL 18, which option is enabled BY DEFAULT with `EXPLAIN ANALYZE`?"), options: [t("`BUFFERS`", "`BUFFERS`"), t("`DROP TABLE`", "`DROP TABLE`"), t("`VACUUM FULL`", "`VACUUM FULL`")], correctIndex: 0, explanation: t("`release-18.html` অনুযায়ী `ANALYZE` চালু থাকলে `BUFFERS` স্বয়ংক্রিয়ভাবেই প্রিন্ট হয়।", "PG 18 turns on `BUFFERS` automatically when `ANALYZE` is specified.") },
      { id: "q-pg-exp-2", question: t("`EXPLAIN ANALYZE`-এ `temp written` মান > 0 দেখলে এর আসল অর্থ কী?", "What does a non-zero `temp written` count in `EXPLAIN ANALYZE` indicate?"), options: [t("`work_mem` কম হওয়ায় Sort/Hash ডিস্কে spill করেছে", "Sort/Hash exceeded `work_mem` and spilled to disk"), t("RAM সম্পূর্ণ খালি", "RAM is 100% free"), t("TLS হ্যান্ডশেক ব্যর্থ", "TLS failed")], correctIndex: 0, explanation: t("টার্গেটেড সেশনে `work_mem` টিউন বা কোয়েরি/ইনডেক্স অপ্টিমাইজ করো।", "Disk spills hammer latency—tune `work_mem` carefully.") },
      { id: "q-pg-exp-3", question: t("কোন ধরনের Trigger-এর সময় `EXPLAIN ANALYZE` একেবারেই **মাপে না**?", "Which trigger execution time is NOT measured at all by `EXPLAIN ANALYZE`?"), options: [t("Deferred constraint triggers", "Deferred constraint triggers"), t("`BEFORE` triggers", "`BEFORE` triggers"), t("`AFTER` triggers", "`AFTER` triggers")], correctIndex: 0, explanation: t("`using-explain.html`: `BEFORE` মূল নোডে, `AFTER` আলাদা রিপোর্ট হয়, কিন্তু deferred constraint triggers মাপা হয় না।", "Official PG docs explicitly note this timing blind spot.") },
      { id: "q-pg-exp-4", question: t("`EXPLAIN (ANALYZE, WAL)`-এ PG 18 নতুন কী তথ্য যোগ করেছে?", "What WAL metric did PostgreSQL 18 add to `EXPLAIN (ANALYZE, WAL)`?"), options: [t("Full WAL buffer count (records, FPIs, bytes সহ)", "Count of full WAL buffers alongside records, FPIs & bytes"), t("DNS latency", "DNS latency"), t("Git commit hash", "Git commit hash")], correctIndex: 0, explanation: t("PG 18 রিলিজ নোটস অনুযায়ী WAL buffer saturation এখন সরাসরি ধরা যায়।", "Exposes write-heavy WAL buffer bottlenecks directly.") },
      { id: "q-pg-exp-5", question: t("`UPDATE`/`DELETE`-এ `EXPLAIN ANALYZE` চালানোর নিরাপদ উপায় কী?", "How must you safely run `EXPLAIN ANALYZE` on mutating `UPDATE`/`DELETE` queries?"), options: [t("`BEGIN; EXPLAIN ANALYZE ...; ROLLBACK;`", "`BEGIN; EXPLAIN ANALYZE ...; ROLLBACK;`"), t("সরাসরি প্রোডাকশনে অটোকমিটে চালানো", "Run directly in autocommit"), t("সার্ভার বন্ধ করে", "Stop Postgres first")], correctIndex: 0, explanation: t("`ANALYZE` সত্যিই কোয়েরি এক্সিকিউট করে — তাই `ROLLBACK` না দিলে আসল ডেটা বদলে যাবে!", "Always wrap DML experiments inside a rolled-back transaction.") },
    ],
    furtherReading: [
      { title: "PostgreSQL 19 Using EXPLAIN", author: "PostgreSQL Docs", section: t("BUFFERS, SERIALIZE, WAL, MEMORY, IO & Trigger caveats", "BUFFERS, SERIALIZE, WAL, MEMORY, IO & Trigger caveats"), isFree: true, url: "https://www.postgresql.org/docs/current/using-explain.html" },
      { title: "PostgreSQL 19 SQL EXPLAIN", author: "PostgreSQL Docs", section: t("Complete option syntax (`GENERIC_PLAN`, `SETTINGS`, `IO`)", "Complete option syntax (`GENERIC_PLAN`, `SETTINGS`, `IO`)"), isFree: true, url: "https://www.postgresql.org/docs/current/sql-explain.html" },
    ],
    deepChapter: {
      primer: { title: t("প্রাথমিক পরিভাষা (EXPLAIN)", "Pre-Flight Primer (EXPLAIN)"), intro: t("৩টি মূল মেট্রিক:", "Three essentials:"), terms: [{ term: "Planner Estimate vs Actual", meaning: t("অনুমান ১০ রো কিন্তু আসল ১০ লাখ → `ANALYZE` চালিয়ে stats আপডেট করো!", "Huge mismatch means stale stats or correlated columns.") }, { term: "FPI (Full Page Image)", meaning: t("চেকপয়েন্টের পর প্রথম পরিবর্তনে পুরো ৮ KB পেজ WAL-এ লেখা।", "First write after checkpoint logs entire page to prevent torn writes.") }, { term: "AIO (PG 18)", meaning: t("Asynchronous I/O (`worker` / `io_uring`) — একসাথে অনেক ব্লক পড়া।", "Parallel disk reads via `io_method` & `pg_aios`.") }] },
      naiveExample: { heading: t("সাধারণ ভুল: `EXPLAIN UPDATE ...` অটোকমিটে চালানো!", "Naive Attempt: Running `EXPLAIN ANALYZE DELETE` Without `ROLLBACK`"), intro: t("প্রোডাকশনে টেবিল খালি করার ক্লাসিক অ্যাক্সিডেন্ট:", "Instant career-limiting mistake:"), lang: "sql", code: `EXPLAIN ANALYZE DELETE FROM orders WHERE status = 'old'; -- COMMITS PERMANENTLY!`, output: `DELETE 4,210,000 rows -> PERMANENTLY GONE!`, whyItFailed: [t("`ANALYZE` সত্যিই কোয়েরি চালায় এবং অটোকমিটে সেভ করে দেয়।", "Default autocommit persists every deleted row immediately.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: Fractional rows ও `Index Searches` পড়া", "Step 1: Fractional Rows & `Index Searches`"), explain: t("PG 18+ লুপড নোডে `rows=3.33 loops=3` দেখায় এবং B-Tree Skip Scan efficiency মাপে।", "Look for huge `Index Searches` counts on `= ANY(...)` arrays."), lang: "sql", code: `EXPLAIN (ANALYZE, BUFFERS) SELECT * FROM orders WHERE region IN ('dhaka','ctg') AND created_at > now() - '1 day'::interval;`, output: `Index Searches: 2 | Buffers: shared hit=14`, breakdown: [t("বেশি `Index Searches` মানে প্ল্যানার অকারণে বারবার ইনডেক্সে ঢুকছে।", "Diagnoses `= ANY(...)` clustering and Skip Scan overhead.")] }],
      traps: [{ title: t("উচ্চ `work_mem` গ্লোবাল সেট করে OOM ঘটানো", "Setting Huge Global `work_mem` Triggers OOM"), severity: "crash", lang: "sql", incorrectCode: `ALTER SYSTEM SET work_mem = '2GB';  -- Per sort node × 200 connections = 400GB OOM!`, errorOutput: `Linux OOM Killer terminates Postgres postmaster!`, correctCode: `-- Keep global work_mem modest (e.g. 16MB–64MB); override ONLY per report session!`, explanation: t("`work_mem` কানেকশন নয়, **প্রতি sort/hash নোডের জন্য** বরাদ্দ হয়!", "Multiply `work_mem` by nodes per query × max active queries.") }],
      advancedDive: { heading: t("সিনিয়র → Fellow (`L5–L9+`): `pg_overexplain`, `pg_plan_advice` ও `io_uring`", "Senior → Fellow (`L5–L9+`): PG 19 Planner Controls"), intro: t("গভীরতম কোয়েরি অপ্টিমাইজার:", "Cutting-edge PG 18/19 diagnostics:"), blocks: [{ title: t("`L6–L9+` · `pg_plan_advice`, `pg_stash_advice` ও `io_uring`", "`L6–L9+` · Plan Advice & Async I/O"), body: t("PG 19-এর **`pg_plan_advice` ও `pg_stash_advice`** এক্সটেনশন দিয়ে কোয়েরি প্ল্যান লক/টিউন করা যায়; আর PG 18-এ `io_method = io_uring` বা অটো-স্কেলিং I/O ওয়ার্কার দিয়ে sequential/bitmap/vacuum স্ক্যান বহু গুণ দ্রুত হয়।", "Stabilize bad plans with PG 19 `pg_plan_advice` and accelerate scans via PG 18 AIO.") }], checklist: [t("`BEGIN...ROLLBACK` দিয়ে DML টেস্ট?", "DML EXPLAIN wrapped in ROLLBACK?"), t("`SERIALIZE` ও `IO` চেক করা?", "Checked TOAST/IO overhead?"), t("`work_mem` গ্লোবালি নিরাপদ?", "Global `work_mem` OOM-safe?"), t("`pg_stat_statements` চালু?", "`pg_stat_statements` tracking top SQL?")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Safe DELETE Explain", "Mini Challenge: Safe `EXPLAIN ANALYZE` on DML"), prompt: t("`sessions` টেবিলে পুরোনো সেশন ডিলিট প্ল্যান দেখতে নিরাপদ ৩-লাইনের SQL লেখো (ডেটা যেন না মোছে)।", "Write safe SQL to measure a `DELETE` plan with `BUFFERS` without persisting changes."), hint: t("`BEGIN; ... ROLLBACK;`", "Wrap inside a rolled-back transaction."), lang: "sql", sampleSolution: `BEGIN;
EXPLAIN (ANALYZE, BUFFERS) DELETE FROM sessions WHERE expires_at < now();
ROLLBACK;` },
      nextBridge: { text: t("কোয়েরি এক্স-রে শেষ! এবার PostgreSQL-এর সবচেয়ে বড় ভয় — **Autovacuum, Bloat, XID/MXID Wraparound ও PG 19 `REPACK (CONCURRENTLY)`!**", "Next: defeat MVCC bloat, **XID & MXID wraparound**, and reclaim space online with **PG 19 `REPACK (CONCURRENTLY)`**."), nextSlug: "pg-autovacuum-bloat-xid-mxid", nextTitle: t("Autovacuum, Wraparound & REPACK", "Autovacuum, Wraparound & REPACK") },
    },
  },
];
