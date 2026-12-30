import type { BiText, LessonData, ReadingRef } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

const REF_PGVECTOR: ReadingRef = {
  title: "pgvector Official GitHub & Index Guide",
  author: "Andrew Kane",
  section: t("HNSW, IVFFlat, Distance Ops & Partitioning", "HNSW, IVFFlat, Distance Ops & Partitioning"),
  isFree: true,
  url: "https://github.com/pgvector/pgvector",
};

const REF_PG_PART: ReadingRef = {
  title: "PostgreSQL Official Docs — Table Partitioning",
  author: "PostgreSQL Global Development Group",
  section: t("Declarative Partitioning & Pruning", "Declarative Partitioning & Pruning"),
  isFree: true,
  url: "https://www.postgresql.org/docs/current/ddl-partitioning.html",
};

const REF_PG_LOGICAL: ReadingRef = {
  title: "PostgreSQL Official Docs — Logical Replication",
  author: "PostgreSQL Global Development Group",
  section: t("Publications, Subscriptions & Failover Slots (PG 17/18)", "Publications, Subscriptions & Failover Slots (PG 17/18)"),
  isFree: true,
  url: "https://www.postgresql.org/docs/current/logical-replication.html",
};

export const PG_GAP_WAVE_B_LESSONS: LessonData[] = [
  // =========================================================================
  // 1. pgvector (HNSW vs IVFFlat, Recall, RAM & Multi-Tenant Partitioning)
  // =========================================================================
  {
    slug: "pg-pgvector-hnsw-ivfflat-rag",
    stageId: 11,
    order: 1110,
    codeMode: "postgres-dba",
    title: t(
      "pgvector ইন্টারনালস: HNSW বনাম IVFFlat, Recall/RAM ট্রেড-অফ ও Hybrid RAG",
      "pgvector Internals: HNSW vs IVFFlat, Recall/RAM & Hybrid RAG",
    ),
    shortTitle: t("pgvector: HNSW & IVFFlat", "pgvector: HNSW & IVFFlat"),
    summary: t(
      "আলাদা ভেক্টর DB না খুলেই Postgres-এ AI সার্চ! **`vector` ডিসট্যান্স অপারেটর (`<=>`, `<->`, `<#>`)**, **HNSW বনাম IVFFlat**, খালি টেবিলে IVFFlat তৈরি করার ফাঁদ, এবং `WHERE tenant_id` প্রি-ফিল্টারিং সমস্যা।",
      "Run production semantic search inside PostgreSQL with `pgvector`: distance operators, HNSW vs IVFFlat trade-offs, empty-table traps, iterative scans, and multi-tenant partitioning.",
    ),
    readMinutes: 22,
    difficulty: "Advanced",
    prerequisites: ["pg-indexes-gin-gist-brin-skipscan"],
    whyItMatters: t(
      "খালি টেবিলে `IVFFlat` ইনডেক্স তৈরি করলে রিকল মারাত্মকভাবে ভেঙে যায়! আর **হোয়্যার ক্লজে (`WHERE tenant_id = 42`)** গ্লোবাল HNSW ইনডেক্স থেকে কম রেজাল্ট ফেরত আসতে পারে (post-filtering starvation)!",
      "Building IVFFlat on an empty table cripples recall silently, and unfiltered HNSW graphs can starve selective tenant queries unless partitioned or tuned with iterative scans.",
    ),
    mentalModel: {
      heading: t("ঝুলন্ত রোড ম্যাপ (HNSW) বনাম জেলা-ভিত্তিক বাকেট (IVFFlat)", "Multi-Layer Graph (HNSW) vs Clustered Cells (IVFFlat)"),
      paragraphs: [
        t(
          "**HNSW:** মাল্টি-লেয়ার গ্রাফ। ডেটা বাড়লেও রিকল ঠিক থাকে (রি-ইনডেক্স লাগে না), কোয়েরি সুপার ফাস্ট। খরচ: **বেশি RAM (`maintenance_work_mem`) ও ধীর বিল্ড**।",
          "**HNSW:** Excellent recall and dynamic inserts without retraining—higher RAM footprint and slower index builds.",
        ),
        t(
          "**IVFFlat:** `k-means` দিয়ে `lists` ক্লাস্টারে ভাগ করে। অনেক কম RAM ও দ্রুত বিল্ড — কিন্তু **ডেটা লোডের আগে তৈরি করলে বা ডেটা ডিস্ট্রিবিউশন বদলালে `REINDEX` করতে হয়!**",
          "**IVFFlat:** Compact and fast to build, but strictly tied to data distribution at build time.",
        ),
      ],
      analogy: t("IVFFlat মানে শহরের এলাকায় পোস্টকোড বসানো — জনসংখ্যা না আসতেই পোস্টকোড বসালে সব খালি! HNSW মানে এক্সপ্রেসওয়ে নেটওয়ার্ক — বাড়ি বাড়লেই রাস্তা জুড়ে নেয়।", "IVFFlat clusters existing points; HNSW weaves new points into a navigable graph dynamically."),
    },
    predictPuzzle: {
      prompt: t("মাইগ্রেশনে টেবিল তৈরি করেই `CREATE INDEX ... USING ivfflat (embedding vector_cosine_ops)` দিলে ১০ লাখ রো ইনসার্টের পর কী হবে?", "You create an IVFFlat index in your initial migration on an empty table, then load 1M embeddings. What happens?"),
      answer: t("**জঘন্য Recall (অনেক সঠিক উত্তর মিস)!** খালি টেবিলে কোনো ক্লাস্টার সেন্টার তৈরি হয়নি। ডেটা লোডের **পরে** IVFFlat বানাও, অথবা **HNSW** ব্যবহার করো!", "**Terrible recall!** Empty-table IVFFlat produces random centroids. Load data first or use HNSW!"),
    },
    visualizerId: "sql-index",
    visualizerIntro: t("এক্স্যাক্ট স্ক্যান বনাম ইনডেক্সড সিলেক্টিভিটি দেখে নাও।", "Compare exact full scans against approximate indexed lookups."),
    codeExample: {
      title: t("pgvector HNSW + Hybrid Query + Halfvec", "pgvector Production SQL"),
      description: t("HNSW ইনডেক্স ও কোসাইন ডিসট্যান্স কুয়েরি (ও `halfvec` দিয়ে ৫০% RAM সেভ!)।", "Create an HNSW cosine index and tune `ef_search` per session."),
      sql: {
        code: `CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE doc_chunks (
  id BIGSERIAL PRIMARY KEY,
  tenant_id INT NOT NULL,
  content TEXT NOT NULL,
  embedding vector(1536)
);

-- Build HNSW with cosine distance; tune m & ef_construction
CREATE INDEX doc_chunks_hnsw_idx ON doc_chunks
  USING hnsw (embedding vector_cosine_ops)
  WITH (m = 16, ef_construction = 64);

-- Query time recall tuning + exact matching operator (<=>)
SET LOCAL hnsw.ef_search = 100;
SELECT id, content, 1 - (embedding <=> $1::vector) AS score
FROM doc_chunks
WHERE tenant_id = 42
ORDER BY embedding <=> $1::vector
LIMIT 10;`,
        note: t("`<=>` হলো cosine distance (`vector_cosine_ops` এর সাথেই মিলতে হবে — ভুল অপারেটর দিলে Seq Scan হয়!)।", "Query operator MUST match the index opclass (`<=>` ↔ `vector_cosine_ops`) or Postgres falls back to a Seq Scan!"),
       runCmd: "psql -f query.sql", },
    },
    keyTakeaways: [
      { title: t("অপারেটর (`<=>`, `<->`, `<#>`) আর opclass না মিললে ইনডেক্স ব্যবহার হয় না।", "Match operator and opclass strictly."), detail: t("অপারেটর (`<=>`, `<->`, `<#>`) আর opclass না মিললে ইনডেক্স ব্যবহার হয় না।", "Match operator and opclass strictly.") },
      { title: t("বেশি RAM থাকলে HNSW; মেমোরি কম ও বড় ব্যাচ হলে `halfvec` + IVFFlat।", "Use `halfvec` (float16) to cut vector index RAM by ~50%."), detail: t("বেশি RAM থাকলে HNSW; মেমোরি কম ও বড় ব্যাচ হলে `halfvec` + IVFFlat।", "Use `halfvec` (float16) to cut vector index RAM by ~50%.") },
      { title: t("মাল্টি-টেন্যান্টে `LIST` partitioning বা `hnsw.iterative_scan` চালু রাখো।", "Prevent post-filtering starvation with partitioning or iterative scans."), detail: t("মাল্টি-টেন্যান্টে `LIST` partitioning বা `hnsw.iterative_scan` চালু রাখো।", "Prevent post-filtering starvation with partitioning or iterative scans.") },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("HNSW", "HNSW"), c: t("সেরা recall, ইনক্রিমেন্টাল ইনসার্ট সেফ", "High recall & dynamic writes"), rust: t("বেশি RAM ও ধীর বিল্ড", "More RAM & slower build"), csharp: t("৯০% প্রোডাকশন RAG (< ২০M)", "Default choice for live RAG") },
      { label: t("IVFFlat", "IVFFlat"), c: t("কম RAM ও দ্রুত বিল্ড", "Low RAM, fast build"), rust: t("খালি টেবিলে ভাঙা recall, রি-ইনডেক্স", "Needs training data first"), csharp: t("বিশাল স্ট্যাটিক ডেটাসেট", "Huge static corpora") },
    ],
    quiz: [
      { id: "pg-vec-1", question: t("`vector_cosine_ops` ইনডেক্স তৈরি করে `ORDER BY embedding <-> $1` (L2) চালালে কী হয়?", "You indexed with `vector_cosine_ops` but queried with `<->` (L2). What does Postgres do?"), options: [t("অটো কনভার্ট", "Auto-converts"), t("ইনডেক্স ইগনোর করে ধীর **Seq Scan** চালায়!", "Ignores the index and runs a sequential scan"), t("সিনট্যাক্স এরর", "Syntax error"), t("খালি রেজাল্ট", "Empty")], correctIndex: 1, explanation: t("Cosine এর জন্য `<=>`, L2 এর জন্য `<->`, Inner Product এর জন্য `<#>`।", "Operators must match index operator classes."), },
      { id: "pg-vec-2", question: t("`pgvector` HNSW ইনডেক্স RAM-এর ৫০% বাঁচানোর আধুনিক উপায়?", "How do you cut `pgvector` HNSW memory footprint roughly in half?"), options: [t("Vacuum বন্ধ", "Stop vacuum"), t("`halfvec` (16-bit float) বা binary quantization ব্যবহার করা", "Use `halfvec` (float16) or binary quantization"), t("`LIMIT 1`", "LIMIT 1"), t("JSONB-তে রাখা", "Store as JSONB")], correctIndex: 1, explanation: t("`halfvec` সামান্য রিকল ক্ষয়ে প্রায় অর্ধেক RAM ও ডিস্ক নেয়।", "`halfvec` halves memory while keeping high recall."), },
      { id: "pg-vec-3", question: t("Logical Replication-এ `pgvector` টেবিল রেপ্লিকেট করলে কী সাবধানতা লাগে?", "Caveat when replicating a `pgvector` table via logical replication?"), options: [t("ভেক্টর কলাম যায় না", "Drops vectors"), t("HNSW/IVFFlat ইনডেক্স সাবস্ক্রাইবারে নিজে বানাতে হয় (DDL অটো যায় না)", "Indexes/DDL must be created separately on the subscriber"), t("Cosine বদলে যায়", "Flips cosine"), t("শুধু int যায়", "Ints only")], correctIndex: 1, explanation: t("PostgreSQL logical replication শুধু DML ডেটা স্ট্রিম করে।", "Run `CREATE INDEX` on subscribers independently."), },
      { id: "pg-vec-4", question: t("মাল্টি-টেন্যান্ট RAG-এ `WHERE tenant_id = 7 LIMIT 10` চালালে মাত্র ২টা রো আসছে। কারণ?", "Filtered HNSW query returns only 2 rows instead of 10 despite 500 matching rows existing. Why?"), options: [t("ডিলিট হয়েছে", "Deleted"), t("Post-filtering starvation — টপ `ef_search` ক্যান্ডিডেটে ওই টেন্যান্টের মাত্র ২টাই ছিল", "Post-filtering exhausted `ef_search` candidates from other tenants"), t("Vacuum বাগ", "Vacuum"), t("UTF-8 বাগ", "UTF-8")], correctIndex: 1, explanation: t("Partitioning by `tenant_id` বা `hnsw.iterative_scan` ব্যবহার করো।", "Use partitioning or pgvector 0.8+ iterative index scans."), },
    ],
    furtherReading: [REF_PGVECTOR],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("ভেক্টর টার্ম:", "Terms:"), terms: [{ term: "Recall", meaning: t("সত্যিকারের টপ-K রেজাল্টের কত শতাংশ ANN খুঁজে পেয়েছে।", "Fraction of true nearest neighbors returned.") }, { term: "maintenance_work_mem", meaning: t("HNSW ইনডেক্স দ্রুত বানানোর RAM বাজেট।", "Memory cap accelerating HNSW graph builds.") }] },
      naiveExample: { heading: t("Naive: খালি টেবিলে IVFFlat + ভুল অপারেটর", "Naive: Empty IVFFlat & Wrong Opclass"), intro: t("কোয়েরি ১.৫ সেকেন্ড ও প্রাসঙ্গিক রেজাল্ট নেই।", "Slow scans & terrible relevance."), lang: "c", code: `/* CREATE INDEX ... USING ivfflat (emb vector_l2_ops); -- before load! */`, output: `Seq Scan on doc_chunks (cost=0..185000)`, whyItFailed: [t("খালি টেবিলে সেন্ট্রয়েড তৈরি হয়নি এবং অপারেটর মিলেনি।", "Check `EXPLAIN ANALYZE` to confirm Index Scan.")] },
      microSteps: [
        { stepTitle: t("১. সঠিক Dimension ও Opclass", "1. Type & Opclass"), explain: t("OpenAI/embedding ডাইমেনশন মিলিয়ে `vector_cosine_ops` + `<=>`।", "Always align opclass."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("ইনডেক্স হিট", "Index Scan")] },
        { stepTitle: t("২. Build Speed & RAM", "2. Tune `maintenance_work_mem`"), explain: t("HNSW গ্রাফ পুরোটা RAM-এ ফিট করলে বিল্ড ১০× দ্রুত।", "Keep graph in RAM."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("দ্রুত বিল্ড", "Fast graph")] },
        { stepTitle: t("৩. Tenant Isolation", "3. Partition / Iterative"), explain: t("বড় SaaS-এ `LIST (tenant_id)` বা `iterative_scan`।", "Zero empty results."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("হাই রিকল", "Tenant-safe")] },
      ],
      traps: [
        { title: t("Trap 1: Operator Mismatch", "Silent Seq Scan"), severity: "perf", lang: "c", incorrectCode: `/* Index: vector_cosine_ops, Query: ORDER BY embedding <-> $1 */`, errorOutput: `EXPLAIN shows Seq Scan taking 900ms!`, correctCode: `/* Match query operator <=> with vector_cosine_ops */`, explanation: t("`EXPLAIN` দিয়ে সবসময় ভেরিফাই করো।", "Always verify index usage with EXPLAIN ANALYZE."), },
        { title: t("Trap 2: Forgetting `work_mem` & `VACUUM`", "Bloated Vector Graph"), severity: "perf", lang: "c", incorrectCode: `/* Heavy UPDATE/DELETE on embedding table without tuning autovacuum */`, errorOutput: `Deleted tombstones slow HNSW traversal & bloat disk`, correctCode: `/* Avoid churning identical embeddings; tune autovacuum + periodic REINDEX */`, explanation: t("ডেড টিউপল ভেক্টর গ্রাফে জমে স্পিড কমায়।", "Monitor bloat and reindex periodically on churn-heavy tables."), },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** `<=>` বনাম `<->`? **Senior:** কখন আলাদা Vector DB (Qdrant/Milvus) বনাম `pgvector`? **Staff+:** ১০M ভেক্টরে `pgvectorscale`/DiskANN বা `halfvec` + HNSW + BM25 (`tsvector`) Hybrid SQL কোয়েরি কীভাবে ডিজাইন করবে?", "**Staff+:** Stay on `pgvector` when ACID joins with app tables matter and dataset fits comfortably in RAM; move out only for massive multi-billion scale.") }], checklist: [t("Operator = opclass verified।", "Verified Index Scan."), t("Pre-filter/partition strategy active।", "No tenant starvation.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Hybrid BM25 + pgvector SQL", "Mini Challenge: Hybrid RRF in One SQL Query"), prompt: t("CTE দিয়ে `tsvector` টপ-২০ ও `pgvector` টপ-২০ বের করে RRF স্কোরে টপ-৫ রিটার্ন করার SQL লেখো।", "Write a single SQL query combining FTS rank and cosine vector rank via RRF."), hint: t("`FULL OUTER JOIN` দিয়ে দুই CTE জোড়া লাগাও।", "Use `COALESCE(1.0 / (60 + rank), 0)`."), lang: "c", sampleSolution: `// WITH kw AS (...), vec AS (...) SELECT ... ORDER BY rrf DESC LIMIT 5;`, variationTwists: [{ title: t("Halfvec", "Save 50% RAM"), prompt: t("`halfvec(1536)` দিয়ে HNSW ইনডেক্স সাইজ তুলনা করো।", "Compare `pg_relation_size`.") }] },
      nextBridge: { text: t("এবার টেরাবাইট টেবিল সামলানোর চাবিকাঠি: **PostgreSQL Declarative Partitioning ও Pruning**!", "Next: range/list/hash table partitioning, pruning diagnostics, and zero-vacuum archival!"), nextSlug: "pg-declarative-partitioning-pruning", nextTitle: t("Declarative Partitioning", "Declarative Partitioning") },
    },
  },

  // =========================================================================
  // 2. Declarative Table Partitioning & Partition Pruning
  // =========================================================================
  {
    slug: "pg-declarative-partitioning-pruning",
    stageId: 11,
    order: 1111,
    codeMode: "postgres-dba",
    title: t(
      "PostgreSQL Declarative Partitioning: Range/List/Hash, Pruning ও Drop-in Archival",
      "PostgreSQL Partitioning: Range/List/Hash, Pruning & Fast Archival",
    ),
    shortTitle: t("Declarative Partitioning", "Declarative Partitioning"),
    summary: t(
      "৫০ কোটির ইভেন্ট/লগ টেবিলে `DELETE` দিলে ভয়াবহ bloat ও autovacuum ঝড় ওঠে! **`PARTITION BY RANGE (created_at)`**, `EXPLAIN` pruning ভেরিফিকেশন, **PK/UNIQUE constraint নিয়ম**, ও ১ সেকেন্ডে `DETACH PARTITION CONCURRENTLY`!",
      "Manage multi-billion-row tables cleanly: declarative Range/List/Hash partitions, partition pruning checks, the partition-key UNIQUE constraint rule, and instant archival via `DETACH PARTITION CONCURRENTLY`.",
    ),
    readMinutes: 20,
    difficulty: "Advanced",
    prerequisites: ["pg-autovacuum-bloat-xid-mxid"],
    whyItMatters: t(
      "একটি ৫০০GB টেবিল থেকে `DELETE WHERE created_at < now() - '90 days'` চালালে ঘণ্টার পর ঘণ্টা WAL জেনারেট ও bloat হয়! পার্টিশন করলে পুরোনো মাস **`DETACH` করে ১ সেকেন্ডেই** আর্কাইভ হয়!",
      "Bulk `DELETE` on monolithic tables causes WAL storms and massive bloat; dropping or detaching a monthly partition is instant metadata work.",
    ),
    mentalModel: {
      heading: t("১২টা আলমারির ড্রয়ার (Months) বনাম ১টা বিশাল স্তূপ", "Filing Cabinet Drawers Instead of One Giant Pile"),
      paragraphs: [
        t(
          "**Partition Pruning:** `WHERE created_at >= '2026-12-01'` দিলে প্ল্যানার বাকি ১১টা ড্রয়ার ছোঁয়ই না! কিন্তু কলামের ওপর ফাংশন (`WHERE date(created_at) = ...`) বসালে pruning ভেঙে সব পার্টিশন স্ক্যান হয়!",
          "**Pruning:** Keep partition keys bare in `WHERE` clauses (`>=`, `<`). Wrapping the key in a non-immutable or mismatched expression disables pruning!",
        ),
        t(
          "**Global UNIQUE নেই:** Postgres-এ পার্টিশনড টেবিলের সব `PRIMARY KEY` / `UNIQUE` কনস্ট্রেইন্টে অবশ্যই **partition key** থাকতে হবে (`PRIMARY KEY (id, created_at)`)।",
          "**Unique Key Rule:** Every `PRIMARY KEY` or `UNIQUE` constraint on a partitioned table must include all partition key columns.",
        ),
      ],
      analogy: t("পুরোনো মাসের হিসাব মুছতে ৫০০ পাতার খাতা ছেঁড়ার বদলে (`DELETE`) ওই মাসের আলাদা খাতাটা তুলে আলমারিতে (`DETACH`) রেখে দাও!", "Archive a whole binder instantly instead of erasing millions of lines by hand."),
    },
    predictPuzzle: {
      prompt: t("মাসিক পার্টিশন করা টেবিলে `SELECT * FROM events WHERE created_at::date = '2026-12-01'` চালালে প্ল্যানার কয়টি পার্টিশন স্ক্যান করে?", "Your table is partitioned by `RANGE (created_at)` (`timestamptz`). You query `WHERE created_at::date = '2026-12-01'`. How many partitions get scanned?"),
      answer: t("**সবগুলো পার্টিশন!** `::date` টাইপ কাস্ট pruning ভেঙে দেয়! লেখো: `created_at >= '2026-12-01' AND created_at < '2026-12-02'`।", "**ALL partitions!** Casting breaks pruning—always write clean range bounds on the raw column."),
    },
    visualizerId: "pg-explain-vacuum",
    visualizerIntro: t("EXPLAIN প্ল্যান ও VACUUM/Bloat সাশ্রয়ের ধারণা দেখে নাও।", "Connect partition pruning directly to query planner diagnostics."),
    codeExample: {
      title: t("PostgreSQL Range Partitioning + Safe Detach", "Declarative Range Partitioning SQL"),
      description: t("মাসিক পার্টিশন ও কনকারেন্ট ডিটাচ।", "Create partitioned event table with partition-key composite PK."),
      sql: {
        code: `CREATE TABLE events (
  id BIGINT GENERATED ALWAYS AS IDENTITY,
  tenant_id INT NOT NULL,
  payload JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL,
  PRIMARY KEY (id, created_at)
) PARTITION BY RANGE (created_at);

CREATE TABLE events_2026_12 PARTITION OF events
  FOR VALUES FROM ('2026-12-01 00:00+00') TO ('2027-01-01 00:00+00');

-- Always query raw range bounds so pruning hits ONLY 1 partition:
EXPLAIN SELECT count(*) FROM events
WHERE created_at >= '2026-12-01' AND created_at < '2026-12-10';

-- Instant archival without massive DELETE bloat:
ALTER TABLE events DETACH PARTITION events_2025_01 CONCURRENTLY;`,
        note: t("কখনোই ১০,০০০+ পার্টিশন বানাবে না — প্ল্যানিং টাইম বেড়ে যায়! (সাধারণত ১০০–১,০০০ সীমায় রাখো।)", "Keep active partition count reasonable (dozens to low hundreds) to avoid planner overhead."),
       runCmd: "psql -f query.sql", },
    },
    keyTakeaways: [
      { title: t("ছোট টেবিলে (< ~50–100M রো বা < 50GB) পার্টিশনিং ওভার-ইঞ্জিনিয়ারিং — আগে ইনডেক্স টিউন করো।", "Don't partition prematurely; start once archival/size hurts."), detail: t("ছোট টেবিলে (< ~50–100M রো বা < 50GB) পার্টিশনিং ওভার-ইঞ্জিনিয়ারিং — আগে ইনডেক্স টিউন করো।", "Don't partition prematurely; start once archival/size hurts.") },
      { title: t("সবসময় `DEFAULT` নয় বরং `pg_partman` বা ক্রন দিয়ে পরের মাসের পার্টিশন আগেই তৈরি করো।", "Pre-create future partitions to avoid `no partition found` write outages."), detail: t("সবসময় `DEFAULT` নয় বরং `pg_partman` বা ক্রন দিয়ে পরের মাসের পার্টিশন আগেই তৈরি করো।", "Pre-create future partitions to avoid `no partition found` write outages.") },
      { title: t("সর্বদা bare column range (`>=` & `<`) ব্যবহার করে pruning ভেরিফাই করো।", "Confirm `Subplans Removed` or single child in `EXPLAIN`."), detail: t("সর্বদা bare column range (`>=` & `<`) ব্যবহার করে pruning ভেরিফাই করো।", "Confirm `Subplans Removed` or single child in `EXPLAIN`.") },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("Range Partitioning", "Range (Time)"), c: t("সহজ আর্কাইভ (`DETACH`)", "Instant time-window archival"), rust: t("সর্বশেষ পার্টিশনেই সব রাইট (hot)", "Hot latest partition"), csharp: t("লগ, অডিট, ইভেন্ট, ইনভয়েস", "Time-series / event tables") },
      { label: t("List / Hash Partitioning", "List / Hash"), c: t("টেন্যান্ট আইসোলেশন / সমান বণ্টন", "Tenant isolation / even spread"), rust: t("আর্কাইভ কঠিন, রিশার্ড কষ্টকর", "Harder time-based expiry"), csharp: t("মাল্টি-টেন্যান্ট `pgvector` বা বড় lookup", "Multi-tenant / hot tables") },
    ],
    quiz: [
      { id: "pg-pt-1", question: t("নতুন মাস (`2027-01`) শুরু হওয়ার পর `events_2027_01` তৈরি না থাকলে এবং কোনো `DEFAULT` পার্টিশন না থাকলে কী হবে?", "Midnight on Jan 1 hits with no `events_2027_01` partition and no DEFAULT partition. Result?"), options: [t("অটো তৈরি হয়", "Auto-created"), t("সব নতুন `INSERT` ফেল (`no partition of relation found`) → ১০০% রাইট আউটেজ!", "Total write outage rejecting every INSERT"), t("পুরোনো মাসে লেখে", "Writes to prior month"), t("ড্রপ হয়", "Silently dropped")], correctIndex: 1, explanation: t("`pg_partman` + মনিটরিং দিয়ে অন্তত ৩ মাস আগে পার্টিশন তৈরি রাখো।", "Automate future partition creation and alert early."), },
      { id: "pg-pt-2", question: t("`PARTITION BY RANGE (created_at)` টেবিলে `UNIQUE (order_code)` লিখলে Postgres কী বলে?", "What happens when defining `UNIQUE (order_code)` on a table partitioned by `created_at`?"), options: [t("পাস করে", "Succeeds"), t("এরর দেয় — `UNIQUE` কনস্ট্রেইন্টে অবশ্যই `created_at` থাকতে হবে", "Error: unique constraint must include all partition key columns"), t("সাইলেন্ট ইগনোর", "Ignored"), t("B-Tree বন্ধ", "Disables B-Tree")], correctIndex: 1, explanation: t("Postgres-এ গ্লোবাল ক্রস-পার্টিশন ইউনিক ইনডেক্স নেই।", "Postgres enforces uniqueness strictly per partition."), },
      { id: "pg-pt-3", question: t("পুরোনো পার্টিশন আর্কাইভ করতে `DETACH PARTITION ... CONCURRENTLY` ভালো কেন?", "Why pass `CONCURRENTLY` to `DETACH PARTITION`?"), options: [t("দ্রুত ডিস্ক মুছে", "Faster deletion"), t("পুরো টেবিলে `ACCESS EXCLUSIVE` লক না ধরেই প্রোডাকশন চালু রাখে", "Avoids heavy AccessExclusiveLock blocking live queries"), t("কম্প্রেশন করে", "Compresses data"), t("S3 আপলোড করে", "Uploads to S3")], correctIndex: 1, explanation: t("সাধারণ `DETACH` পুরো ট্রাফিক থামিয়ে দেয়।", "Always prefer concurrent detach in production."), },
      { id: "pg-pt-4", question: t("২,০০০টি দৈনিক পার্টিশন বানালে কী অপ্রত্যাশিত পারফরম্যান্স সমস্যা দেখা দেয়?", "Downside of creating 2,000+ daily partitions on one table?"), options: [t("RAM শূন্য", "Zero RAM"), t("প্ল্যানিং টাইম, মেমোরি ও লক-টেবিল ওভারহেড নাটকীয়ভাবে বেড়ে যায়", "Query planning time & lock/memory overhead spike"), t("Backup বন্ধ", "Breaks backup"), t("TLS ডাউন", "TLS fails")], correctIndex: 1, explanation: t("মাসিক বা সাপ্তাহিক চাঙ্ক বেছে সংখ্যা সীমিত রাখো।", "Right-size granularity to keep partition counts modest."), },
    ],
    furtherReading: [REF_PG_PART],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("পার্টিশন টার্ম:", "Terms:"), terms: [{ term: "Partition Pruning", meaning: t("প্ল্যানার অপ্রাসঙ্গিক পার্টিশন বাদ দিয়ে স্ক্যান করা।", "Skipping irrelevant child tables at plan/exec time.") }, { term: "DEFAULT Partition", meaning: t("কোনো রেঞ্জে না মিললে যেখানে যায় — পরে অ্যাটাচ করা কঠিন করে!", "Catch-all partition (makes adding matching ranges slow).") }] },
      naiveExample: { heading: t("Naive: ৫০০M রো টেবিলে `DELETE` ক্রন", "Naive: Nightly Mass DELETE Job"), intro: t("প্রতি রাতে ডিস্ক ১০০% ও WAL স্পাইক।", "Severe autovacuum lag."), lang: "c", code: `/* DELETE FROM events WHERE created_at < now() - interval '90 days'; */`, output: `Table bloated 3x, replication lag spiked to 45 minutes`, whyItFailed: [t("`DELETE` রো মুছে না — শুধু dead tuple তৈরি করে।", "Partition by month and detach/drop instantly.")] },
      microSteps: [
        { stepTitle: t("১. Key & Granularity", "1. Choose Key"), explain: t("রেঞ্জের আকার ~১০–৫০GB (মাসিক/সাপ্তাহিক)।", "Balance count vs size."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("রাইট সাইজ", "Modest count")] },
        { stepTitle: t("২. Composite PK", "2. Include Key in PK"), explain: t("`PRIMARY KEY (id, created_at)`।", "Satisfies Postgres rule."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("বৈধ স্কিমা", "Valid DDL")] },
        { stepTitle: t("৩. Auto Create + Detach", "3. Automate Lifecycle"), explain: t("`pg_partman` + `DETACH CONCURRENTLY` → S3 Parquet।", "Zero bloat."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("১-সেকেন্ড আর্কাইভ", "Instant drop")] },
      ],
      traps: [
        { title: t("Trap 1: Function Wrapping Partition Key", "Broken Pruning"), severity: "perf", lang: "c", incorrectCode: `/* WHERE date_trunc('day', created_at) = '2026-12-01' */`, errorOutput: `EXPLAIN scans all 36 monthly partitions!`, correctCode: `/* WHERE created_at >= '2026-12-01' AND created_at < '2026-12-02' */`, explanation: t("কলামের ওপর ফাংশন না চাপিয়ে রেঞ্জ বাউন্ড দাও।", "Keep partition key unwrapped."), },
        { title: t("Trap 2: Giant `DEFAULT` Partition", "Blocked New Partition Attach"), severity: "crash", lang: "c", incorrectCode: `/* Millions of rows land in events_default; now CREATE PARTITION for that month */`, errorOutput: `Full-table scan & lock rejecting the new partition!`, correctCode: `/* Pre-create partitions ahead & alert if default row count > 0 */`, explanation: t("`DEFAULT` পার্টিশনকে শুধুই জরুরি অ্যালার্ট বাফার হিসেবে রাখো।", "Keep DEFAULT empty via proactive pre-creation."), },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** `DROP` বনাম `DETACH`? **Senior:** UUIDv7 কীভাবে B-Tree write amplification ও time-partition locality উন্নত করে? **Staff+:** ৫০০GB লাইভ মনোলিথিক টেবিলকে জিরো-ডাউনটাইমে পার্টিশনড টেবিলে মাইগ্রেট করার ডুয়াল-রাইট/ট্রিগার + কাটওভার ধাপ কী?", "**Staff+:** Create partitioned shadow table, attach trigger or logical repl, backfill old chunks, verify row counts, then swap names in a short metadata TX.") }], checklist: [t("Bare range pruning verified।", "EXPLAIN checked."), t("Future partitions automated।", "No midnight write failure.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Pruning Audit", "Mini Challenge: Audit Partition DDL"), prompt: t("`audit_logs` টেবিলকে মাসিক RANGE পার্টিশন করে `EXPLAIN` প্রুনিং প্রমাণ করার SQL লেখো।", "Write DDL for monthly partitions plus a pruning-friendly query and detach command."), hint: t("PK-তে `created_at` রাখো।", "Composite PK required."), lang: "c", sampleSolution: `// PARTITION BY RANGE (created_at) + PK(id, created_at) + DETACH CONCURRENTLY`, variationTwists: [{ title: t("Sub-Partition", "Tenant + Month"), prompt: t("কখন Range → Hash sub-partitionিং দরকার হয় তা ব্যাখ্যা করো।", "Evaluate lock/planning cost.") }] },
      nextBridge: { text: t("এবার PostgreSQL 17/18-এর জিরো-ডাউনটাইম সুপারপাওয়ার: **Logical Replication ও Failover Slots**!", "Next: WAL logical decoding, PG 17 failover slots, conflict monitoring, and zero-downtime upgrades!"), nextSlug: "pg-logical-replication-failover-slots", nextTitle: t("Logical Replication (PG 17/18)", "Logical Replication (PG 17/18)") },
    },
  },

  // =========================================================================
  // 3. Logical Replication & Failover Slots (PG 17/18)
  // =========================================================================
  {
    slug: "pg-logical-replication-failover-slots",
    stageId: 11,
    order: 1112,
    codeMode: "postgres-dba",
    title: t(
      "PostgreSQL Logical Replication: Pub/Sub, Failover Slots (PG 17/18) ও Zero-Downtime Upgrade",
      "PostgreSQL Logical Replication: Pub/Sub, Failover Slots & Upgrades",
    ),
    shortTitle: t("Logical Replication (PG 17/18)", "Logical Replication (PG 17/18)"),
    summary: t(
      "Physical (byte-for-byte) বনাম **Logical Replication (row-level WAL decoding)**, `PUBLICATION`/`SUBSCRIPTION`, **PG 17 Failover Slots (`sync_replication_slots`)**, **PG 18 `publish_generated_columns`**, **inactive slot disk-full বিপদ**, এবং জিরো-ডাউনটাইম মেজর আপগ্রেড!",
      "Stream row changes selectively across versions with PostgreSQL logical replication—avoiding runaway WAL slot bloat, enabling PG 17 failover slots, monitoring conflicts, and running zero-downtime major upgrades.",
    ),
    readMinutes: 22,
    difficulty: "Advanced",
    prerequisites: ["pg-pgbouncer-patroni-pitr-zero-downtime"],
    whyItMatters: t(
      "একটি পরিত্যক্ত (inactive) logical replication slot **প্রাইমারির ডিস্ক ১০০% ভরে দিয়ে পুরো ডেটাবেস ক্র্যাশ করে!** আর ঠিকভাবে ব্যবহার করলে PG 15 → PG 18 আপগ্রেড হয় **১ মিনিটেরও কম ডাউনটাইমে**!",
      "One forgotten inactive replication slot pins WAL indefinitely until the primary runs out of disk and crashes—yet mastered properly, it powers CDC and near-zero-downtime upgrades.",
    ),
    mentalModel: {
      heading: t("পুরো ফটোকপি (Physical) বনাম শুধু লেখাগুলো পাঠানো (Logical)", "Byte-Level Mirror vs Row-Level Event Stream"),
      paragraphs: [
        t(
          "**Physical বনাম Logical:** Physical একই মেজর ভার্সন ও পুরো ক্লাস্টার হুবহু কপি করে। Logical **`wal_level = logical`** চালু করে নির্দিষ্ট টেবিল/কলাম/রো-এর DML (`INSERT/UPDATE/DELETE`) ভিন্ন মেজর ভার্সনেও পাঠায়!",
          "**Selective Streaming:** Logical replication streams row-level DML across major versions and even different schemas/indexes.",
        ),
        t(
          "**DDL ও Sequence সিঙ্ক হয় না!** (সাবধান!): স্কিমা পরিবর্তন (`ALTER TABLE`) দুই দিকে ম্যানুয়ালি চালাতে হয়, আর কাটওভারের আগে **`sequence` মান এগিয়ে না দিলে** `duplicate key` এরর হবে!",
          "**Critical Caveats:** DDL changes and sequences are NOT replicated automatically—always apply DDL subscriber-first and advance sequences before cutover!",
        ),
      ],
      analogy: t("Physical মানে পুরো বইয়ের জেরক্স কপি; Logical মানে প্রতিটা লাইনে যা পরিবর্তন হয়েছে তার রিয়েল-টাইম নোট পাঠানো!", "Physical clones every disk byte; logical sends a clean changelog of row changes."),
    },
    predictPuzzle: {
      prompt: t("একটি CDC কনজিউমার বন্ধ হয়ে গেছে ৩ দিন ধরে, কিন্তু তার replication slot ড্রপ করা হয়নি। প্রোডাকশন প্রাইমারির ডিস্কে কী ঘটবে?", "A CDC subscriber crashes for 3 days while its replication slot remains active on Postgres primary. What happens to disk?"),
      answer: t("**প্রাইমারির ডিস্ক ১০০% ভরে ক্র্যাশ করবে!** স্লট WAL ফাইল রিসাইকেল করা আটকে রাখে। সবসময় `max_slot_wal_keep_size` সেট ও ল্যাগ অ্যালার্ট দাও!", "**Primary disk fills 100% and shuts down!** Always set `max_slot_wal_keep_size` and alert on inactive slots."),
    },
    visualizerId: "replication-quorum",
    visualizerIntro: t("প্রাইমারি থেকে সাবস্ক্রাইবারে রেপ্লিকেশন ও ল্যাগ ট্র্যাকিং ধারণা দেখে নাও।", "Explore publisher-to-subscriber replication flow and lag risks."),
    codeExample: {
      title: t("PostgreSQL Logical Publication / Subscription & Guardrails", "Logical Replication SQL (PG 17/18)"),
      description: t("নিরাপদ পাবলিকেশন, ফেইলওভার স্লট ও স্লট-ব্লোট প্রোটেকশন।", "Protect primary disk with `max_slot_wal_keep_size` and monitor `pg_replication_slots`."),
      sql: {
        code: `-- postgresql.conf (requires restart for wal_level):
-- wal_level = logical
-- max_slot_wal_keep_size = '50GB'   -- safety brake against disk-full!
-- sync_replication_slots = on       -- PG 17+ standby failover sync

-- Publisher:
CREATE PUBLICATION orders_pub FOR TABLE orders, order_items;

-- Subscriber (enable failover = true on PG 17+):
CREATE SUBSCRIPTION orders_sub
  CONNECTION 'host=primary dbname=app user=repl password=...'
  PUBLICATION orders_pub
  WITH (failover = true);

-- Monitor retained WAL & inactive slots!
SELECT slot_name, active,
       pg_size_pretty(pg_wal_lsn_diff(pg_current_wal_lsn(), restart_lsn)) AS retained_wal
FROM pg_replication_slots;`,
        note: t("কলাম বাদে `UPDATE`/`DELETE` রেপ্লিকেট করতে `REPLICA IDENTITY FULL` দিলে WAL অনেক বেড়ে যায় — তাই Primary Key রাখো!", "Keep a Primary Key on replicated tables; `REPLICA IDENTITY FULL` bloats WAL heavily."),
       runCmd: "psql -f query.sql", },
    },
    keyTakeaways: [
      { title: t("সবসময় `max_slot_wal_keep_size` সেট ও `pg_replication_slots` মনিটর করো।", "Never run replication slots without disk-retention safety limits."), detail: t("সবসময় `max_slot_wal_keep_size` সেট ও `pg_replication_slots` মনিটর করো।", "Never run replication slots without disk-retention safety limits.") },
      { title: t("DDL ও Sequences অটো-সিঙ্ক হয় না — আপগ্রেডে **cutover-এর আগে sequences রিসেট** করো।", "Advance sequences before cutover."), detail: t("DDL ও Sequences অটো-সিঙ্ক হয় না — আপগ্রেডে **cutover-এর আগে sequences রিসেট** করো।", "Advance sequences before cutover.") },
      { title: t("PG 17+ Failover Slots প্রাইমারি ফেইলওভারে CDC/সাবস্ক্রিপশন ভেঙে যাওয়া ঠেকায়।", "Enable `failover = true` on PG 17+ HA setups."), detail: t("PG 17+ Failover Slots প্রাইমারি ফেইলওভারে CDC/সাবস্ক্রিপশন ভেঙে যাওয়া ঠেকায়।", "Enable `failover = true` on PG 17+ HA setups.") },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("Logical Replication", "Logical"), c: t("ক্রস-ভার্সন, টেবিল/কলাম সিলেক্টেবল, CDC", "Cross-version & selective"), rust: t("DDL ও Sequence সিঙ্ক নয়, slot bloat ঝুঁকি", "Manual DDL & slot risk"), csharp: t("মেজর আপগ্রেড, অ্যানালিটিক্স, CDC", "Upgrades & CDC streams") },
      { label: t("Physical Streaming", "Physical"), c: t("হুবহু HA, DDL/Seq সহ", "Exact HA clone with DDL"), rust: t("একই মেজর ভার্সন, read-only standby", "Same major version only"), csharp: t("HA ফেইলওভার ও Read Replicas", "Primary HA replicas") },
    ],
    quiz: [
      { id: "pg-lr-1", question: t("`max_slot_wal_keep_size` না দিয়ে replication slot বানালে বড় ঝুঁকি কী?", "Biggest risk of creating a replication slot without `max_slot_wal_keep_size`?"), options: [t("রেপ্লিকা ধীর", "Slow replica"), t("সাবস্ক্রাইবার বন্ধ থাকলে WAL জমে প্রাইমারির ডিস্ক ১০০% ভরে ক্র্যাশ হয়!", "Stale slot pins WAL until primary runs out of disk"), t("TLS বন্ধ", "TLS breaks"), t("UUID বদলায়", "Changes UUID")], correctIndex: 1, explanation: t("`max_slot_wal_keep_size` একটি সার্কিট ব্রেকার যা প্রাইমারি বাঁচায়।", "Bound max WAL retention strictly."), },
      { id: "pg-lr-2", question: t("Logical Replication দিয়ে PG 15 → PG 18 আপগ্রেডে কাটওভারের পর প্রথম `INSERT`-এই `duplicate key` এরর এল। কারণ?", "Right after cutting over to the new PG 18 logical subscriber, new INSERTs fail with `duplicate key`. Why?"), options: [t("RAM কম", "Low RAM"), t("Sequence মানগুলো অটো-সিঙ্ক হয়নি (আগের পুরোনো ভ্যালুতে ছিল)!", "Sequences are not replicated automatically and lagged behind"), t("WAL ডিলিট", "Deleted WAL"), t("VACUUM বন্ধ", "No vacuum")], correctIndex: 1, explanation: t("কাটওভারের সময় `setval()` দিয়ে সব sequence আপডেট করতে হয়।", "Reset every sequence past `MAX(id)` before enabling writes."), },
      { id: "pg-lr-3", question: t("PG 17-এ যুক্ত `sync_replication_slots` কী সমস্যার সমাধান করে?", "What classic HA headache did PG 17's `sync_replication_slots` solve?"), options: [t("SQL গতি", "SQL speed"), t("প্রাইমারি ফেইলওভারের পর লজিকাল স্লট হারিয়ে CDC ভেঙে যাওয়া", "Preserves logical slots on promoted standbys after failover"), t("Backup মুছা", "Drops backups"), t("JSONB সাইজ", "JSONB size")], correctIndex: 1, explanation: t("আগে ফেইলওভারে সব লজিকাল স্লট রিবিল্ড করতে হতো।", "Failover slots keep CDC and subscribers alive through HA switches."), },
      { id: "pg-lr-4", question: t("রেপ্লিকেটেড টেবিলে `ALTER TABLE ADD COLUMN` করার সঠিক ক্রম কী?", "Safe order to add a column to a logically replicated table?"), options: [t("শুধু Publisher-এ", "Publisher only"), t("আগে **Subscriber**-এ, তারপর **Publisher**-এ!", "Apply DDL on Subscriber first, then Publisher"), t("কখনোই করা যায় না", "Impossible"), t("ড্রপ করে বানাও", "Drop table")], correctIndex: 1, explanation: t("সাবস্ক্রাইবারে কলাম না থাকলে Publisher-এর নতুন রো এলে সাবস্ক্রিপশন থেমে যাবে!", "Adding on subscriber first prevents replication apply errors."), },
    ],
    furtherReading: [REF_PG_LOGICAL],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("রেপ্লিকেশন টার্ম:", "Terms:"), terms: [{ term: "Replication Slot", meaning: t("সাবস্ক্রাইবার যতটুকু পড়েছে সেই পজিশন মনে রাখে (WAL পিন করে)।", "Cursor preventing WAL deletion before consumer reads.") }, { term: "REPLICA IDENTITY", meaning: t("UPDATE/DELETE রো চিনতে কোন কলাম পাঠাবে (ডিফল্ট PK)।", "Row identifier logged for updates/deletes.") }] },
      naiveExample: { heading: t("Naive: স্কিমা চেঞ্জ শুধু প্রাইমারিতে", "Naive: DDL Applied Only on Primary"), intro: t("মাইগ্রেশন চালানোর ১ সেকেন্ডেই সাবস্ক্রিপশন স্টপ।", "Replication halted silently."), lang: "c", code: `/* ALTER TABLE orders ADD COLUMN coupon TEXT; -- forgot subscriber! */`, output: `ERROR: logical replication target relation is missing column "coupon"`, whyItFailed: [t("সাবস্ক্রাইবার অজানা কলাম পেলে ক্র্যাশ-স্টপ হয়ে ল্যাগ জমায়।", "Always apply backward-compatible DDL subscriber-first.")] },
      microSteps: [
        { stepTitle: t("১. Safety Caps", "1. Guard Primary Disk"), explain: t("`max_slot_wal_keep_size` ও অ্যালার্ট সেট করো।", "Protect disk."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("জিরো ক্র্যাশ", "Disk safe")] },
        { stepTitle: t("২. Subscriber-First DDL", "2. Order Schema Changes"), explain: t("নতুন nullable কলাম আগে সাবস্ক্রাইবারে যোগ করো।", "Smooth apply."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("জিরো ল্যাগ", "No stall")] },
        { stepTitle: t("৩. Upgrade Cutover", "3. Sequence Sync"), explain: t("Read-only → wait lag=0 → sync sequences → flip traffic।", "Sub-minute upgrade."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("জিরো ডাউনটাইম", "Safe flip")] },
      ],
      traps: [
        { title: t("Trap 1: Abandoned Test Slot", "Disk-Full Outage From Dev Slot"), severity: "crash", lang: "c", incorrectCode: `/* Created slot for temporary Debezium test, forgot DROP SLOT */`, errorOutput: `PANIC: could not write to file pg_wal: No space left on device`, correctCode: `/* Set max_slot_wal_keep_size + alert on active=false slots > 30m */`, explanation: t("প্রতিটি অপ্রয়োজনীয় স্লট সাথে সাথে ড্রপ করো।", "Drop unused slots and enforce retention limits."), },
        { title: t("Trap 2: Missing Primary Key", "Update/Delete Rejected"), severity: "crash", lang: "c", incorrectCode: `/* CREATE TABLE logs (msg text); -- published for UPDATE */`, errorOutput: `cannot update table "logs" because it does not have a replica identity`, correctCode: `/* Always define a PRIMARY KEY on published tables */`, explanation: t("PK না থাকলে সাবস্ক্রাইবার কোন রো আপডেট করবে চিনতে পারে না।", "Add a PK instead of defaulting to heavy FULL identity."), },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** Physical বনাম Logical? **Senior:** `pg_stat_subscription_stats` (PG 15–18) দিয়ে apply error ডিবাগ কীভাবে? **Staff+:** Bi-directional logical replication কেন কনফ্লিক্টের কারণে বিপজ্জনক এবং একমুখী CDC/read-model কেন শ্রেয়?", "**Staff+:** Keep replication unidirectional whenever possible to avoid conflict-resolution nightmares.") }], checklist: [t("`max_slot_wal_keep_size` সেট।", "WAL safety cap active."), t("Sequence কাটওভার স্ক্রিপ্ট রেডি।", "Upgrade sequence sync ready.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Zero-Downtime Upgrade Checklist", "Mini Challenge: PG 15 → PG 18 Cutover"), prompt: t("Logical Replication দিয়ে মেজর আপগ্রেডের ৬-ধাপ ও রোলব্যাক প্ল্যান লেখো।", "List the 6 cutover steps including lag verification, sequence advance, and rollback safety."), hint: t("কাটওভারের পর রিভার্স রেপ্লিকেশন রাখলে রোলব্যাক সম্ভব।", "Sync sequences before opening writes on target."), lang: "c", sampleSolution: `// 1) Schema copy 2) Pub/Sub sync 3) Wait lag=0 4) Freeze writes 5) Sync sequences 6) Cutover`, variationTwists: [{ title: t("Failover Slot", "HA Test"), prompt: t("সাবস্ক্রাইবার চলাকালীন প্রাইমারি ফেইলওভার হলে PG 17 স্লট কীভাবে বাঁচায় ব্যাখ্যা করো।", "Trace `sync_replication_slots`.") }] },
      nextBridge: { text: t("PostgreSQL DBA ট্র্যাকের সব মিসিং টপিক সম্পূর্ণ! এবার দেখো **Database Internals (NoSQL, Migrations ও Backup/PITR)**।", "Next: Databases track — MongoDB vs Cassandra, zero-downtime migrations, and PITR restore drills!"), nextSlug: "db-nosql-mongodb-cassandra-modeling", nextTitle: t("NoSQL: MongoDB & Cassandra", "NoSQL: MongoDB & Cassandra") },
    },
  },
];
