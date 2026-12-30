import type { BiText, LessonData, ReadingRef } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

const REF_MONGO: ReadingRef = {
  title: "MongoDB Official Manual — Architecture & Data Modeling",
  author: "MongoDB",
  section: t("Replica Sets, Sharding & Schema Patterns", "Replica Sets, Sharding & Schema Patterns"),
  isFree: true,
  url: "https://www.mongodb.com/docs/manual/architecture/",
};

const REF_CASSANDRA: ReadingRef = {
  title: "Apache Cassandra Docs — Architecture Overview",
  author: "Apache Software Foundation",
  section: t("Leaderless Ring, SSTables & Tunable Consistency", "Leaderless Ring, SSTables & Tunable Consistency"),
  isFree: true,
  url: "https://cassandra.apache.org/doc/latest/cassandra/architecture/",
};

const REF_FLYWAY: ReadingRef = {
  title: "Flyway Official Docs — Database Migrations",
  author: "Redgate Flyway",
  section: t("Versioned Migrations & Schema History", "Versioned Migrations & Schema History"),
  isFree: true,
  url: "https://documentation.red-gate.com/fd/migrations-184127470.html",
};

const REF_PG_BACKUP: ReadingRef = {
  title: "PostgreSQL Official Docs — Backup and Restore (PITR)",
  author: "PostgreSQL Global Development Group",
  section: t("pg_dump vs pg_basebackup & WAL Archiving", "pg_dump vs pg_basebackup & WAL Archiving"),
  isFree: true,
  url: "https://www.postgresql.org/docs/current/backup.html",
};

export const DB_GAP_WAVE_B_LESSONS: LessonData[] = [
  // =========================================================================
  // 1. NoSQL Deep Dive (MongoDB & Apache Cassandra)
  // =========================================================================
  {
    slug: "db-nosql-mongodb-cassandra-modeling",
    stageId: 4,
    order: 450,
    codeMode: "tri-lang",
    title: t(
      "NoSQL আর্কিটেকচার: MongoDB (Document) ও Apache Cassandra (Wide-Column)",
      "NoSQL Architecture: MongoDB (Document) & Apache Cassandra (Wide-Column)",
    ),
    shortTitle: t("NoSQL: MongoDB & Cassandra", "NoSQL: MongoDB & Cassandra"),
    summary: t(
      "কখন SQL ছেড়ে NoSQL নেবে? **MongoDB** (Embedding বনাম Referencing, **16MB ডকুমেন্ট লিমিট**, Replica Set Write Concern `majority`) বনাম **Cassandra** (Masterless Ring, **Query-First Modeling**, Partition Key, **Tombstone** বিপর্যয় ও `QUORUM`)!",
      "Model NoSQL properly: MongoDB schema patterns, replica sets & 16MB unbounded-array trap vs Cassandra's masterless ring, query-first partitions, tunable consistency, and tombstone traps.",
    ),
    readMinutes: 24,
    difficulty: "Intermediate",
    prerequisites: ["ddia-data-models-encoding-evolution"],
    whyItMatters: t(
      "MongoDB-তে কমেন্ট লিস্ট একই ডকুমেন্টে পুশ করলে একদিন **16MB লিমিট ক্র্যাশ**! আর Cassandra-তে SQL-এর মতো `DELETE` ও `ALLOW FILTERING` চালালে ক্লাস্টার **tombstone ও ফুল স্ক্যানে** মারা যায়!",
      "Unbounded arrays hit MongoDB's 16MB limit, while SQL-style deletes and `ALLOW FILTERING` destroy Cassandra read latency via tombstones and scatter-gather.",
    ),
    mentalModel: {
      heading: t("JSON ফোল্ডার (MongoDB) বনাম বিশাল ডিস্ট্রিবিউটেড লগ-রিং (Cassandra)", "Access-Driven Modeling Over Joins"),
      paragraphs: [
        t(
          "**MongoDB (Document):** যা একসাথে পড়া হয় তাই এক ডকুমেন্টে রাখো (`embed`), কিন্তু **আনবাউন্ডেড লিস্ট** (যেমন মিলিয়ন ফলোয়ার/অর্ডার) আলাদা কালেকশনে (`reference`) রাখো! `writeConcern: 'majority'` না দিলে ফেইলওভারে ডেটা হারায়।",
          "**MongoDB:** Embed bounded sub-documents read together; reference unbounded growth. Use `w: \"majority\"` so failover never loses acknowledged writes.",
        ),
        t(
          "**Cassandra (Wide-Column, Masterless):** কোনো লিডার নেই! ডেটা কনসিস্টেন্ট হ্যাশিং রিংয়ে ছড়িয়ে থাকে। **Query-First Modeling:** আগে ঠিক করো কোন কুয়েরি চালাবে, তারপর টেবিল বানাও। **`R + W > N`** (যেমন `QUORUM + QUORUM > 3`) = strong consistency!",
          "**Cassandra:** Masterless LSM-backed ring built for huge write throughput. Model tables strictly around query patterns, pick partition keys carefully, and watch tombstone accumulation.",
        ),
      ],
      analogy: t("MongoDB হলো স্মার্ট অফিস ফাইল (একটা ক্লিপে সব সম্পর্কিত কাগজ); Cassandra হলো ২৪/৭ চালু থাকা ১০০টা শাখার খাতা — প্রতি শাখা দ্রুত লেখে, কিন্তু পুরোনো পাতা মোছা (`tombstone`) ভারী!", "MongoDB groups related documents; Cassandra optimizes massive append-heavy distributed writes."),
    },
    predictPuzzle: {
      prompt: t("Cassandra-তে ১ লাখ রো `DELETE` করার পরের দিন `SELECT * FROM items WHERE bucket=1 LIMIT 10` চালাতে ১০ সেকেন্ড ও `TombstoneOverwhelmingException` এল! কেন?", "After deleting 100k rows in Cassandra, `SELECT ... LIMIT 10` throws `TombstoneOverwhelmingException`. Why?"),
      answer: t("**Cassandra-তে `DELETE` মানে আসলে একটা `tombstone` মার্কার লেখা!** রিডের সময় ১০টি লাইভ রো পাওয়ার আগে ওকে ১ লাখ মৃত tombstone স্ক্যান করতে হয়েছে। টাইম-সিরিজে `DELETE`-এর বদলে **TTL বা নতুন পার্টিশন** ব্যবহার করো!", "**Deletes write tombstone markers!** Reading must skip all 100k tombstones to find 10 live rows—use TTL/time-bucketed partitions instead."),
    },
    visualizerId: "replication-quorum",
    visualizerIntro: t("Cassandra-এর `R + W > N` কোরাম ও কনসিস্টেন্সি ইন্টার‍্যাক্টিভলি দেখো।", "Test tunable `R + W > N` quorum consistency in the visualizer."),
    codeExample: {
      title: t("Quorum Overlap Check — C / Rust / C#", "Cassandra Quorum Safety — C / Rust / C#"),
      description: t("`R + W > N` হলেই প্রতিটি রিড অন্তত ১টি লেটেস্ট রাইট রেপ্লিকা স্পর্শ করে।", "Verify strong overlap between read and write quorums."),
      c: {
        code: `#include <stdio.h>
int strong_overlap(int n, int r, int w) { return (r + w) > n; }
int main(void) { printf("N=3,R=2,W=2 -> %d\\n", strong_overlap(3,2,2)); return 0; }`,
        note: t("`N=3, R=1, W=1` হলে স্টেল রিড নিশ্চিত!", "`ONE + ONE <= 3` trades consistency for raw speed."),
       runCmd: "gcc main.c -o main && ./main", },
      rust: {
        code: `fn is_strong(n: u8, r: u8, w: u8) -> bool { r + w > n }
fn main() { println!("quorum={} one={}", is_strong(3,2,2), is_strong(3,1,1)); }`,
        note: t("Cassandra-তে `ALLOW FILTERING` প্রোডাকশনে সবসময় নিষিদ্ধ!", "Never ship `ALLOW FILTERING` queries to production."),
       runCmd: "rustc main.rs && ./main", },
      csharp: {
        code: `bool IsStrong(int n, int r, int w) => r + w > n;
Console.WriteLine($"QUORUM={IsStrong(3,2,2)}, ONE={IsStrong(3,1,1)}");`,
        note: t("MongoDB 4.0+ মাল্টি-ডকুমেন্ট ACID ট্রানজ্যাকশন আছে, তবে সিঙ্গেল-ডকুমেন্ট অ্যাটমিক ডিজাইনই সেরা।", "In MongoDB, design so common invariants stay inside one document."),
       runCmd: "dotnet run", },
    },
    keyTakeaways: [
      { title: t("MongoDB-তে কখনো আনবাউন্ডেড অ্যারে এমবেড করবে না (16MB লিমিট + RAM থ্র্যাশ)।", "Prevent unbounded array growth in MongoDB."), detail: t("MongoDB-তে কখনো আনবাউন্ডেড অ্যারে এমবেড করবে না (16MB লিমিট + RAM থ্র্যাশ)।", "Prevent unbounded array growth in MongoDB.") },
      { title: t("Cassandra-তে `Query-First` টেবিল, no `ALLOW FILTERING`, ও no heavy `DELETE` (use TTL)।", "Avoid tombstones and scatter-gather in Cassandra."), detail: t("Cassandra-তে `Query-First` টেবিল, no `ALLOW FILTERING`, ও no heavy `DELETE` (use TTL)।", "Avoid tombstones and scatter-gather in Cassandra.") },
      { title: t("জটিল জয়েন ও স্ট্রং ACID লাগলে **PostgreSQL (SQL)** এখনো ডিফল্ট সেরা পছন্দ!", "Default to relational Postgres unless scale/shape clearly demands NoSQL."), detail: t("জটিল জয়েন ও স্ট্রং ACID লাগলে **PostgreSQL (SQL)** এখনো ডিফল্ট সেরা পছন্দ!", "Default to relational Postgres unless scale/shape clearly demands NoSQL.") },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("MongoDB", "MongoDB"), c: t("নমনীয় JSON, ফাস্ট ডেভেলপমেন্ট, ACID", "Flexible documents & indexes"), rust: t("16MB লিমিট, দুর্বল জটিল জয়েন", "No deep joins, 16MB doc cap"), csharp: t("ক্যাটালগ, CMS, প্রোফাইল", "Document-centric apps") },
      { label: t("Cassandra / ScyllaDB", "Cassandra"), c: t("ম্যাসিভ রাইট স্কেল, জিরো সিঙ্গেল-পয়েন্ট", "Massive write throughput & HA"), rust: t("জটিল ডেটা মডেলিং, tombstone ফাঁদ", "Rigid query-first design"), csharp: t("IoT, মেসেজিং ইনবক্স, টাইম-সিরিজ", "Write-heavy global logs") },
    ],
    quiz: [
      { id: "db-ns-1", question: t("MongoDB-তে একটি ব্লগ পোস্ট ডকুমেন্টে **১০ লাখ কমেন্ট** অ্যারে হিসেবে রাখলে কী হবে?", "What breaks if you embed 1M comments inside one MongoDB post document?"), options: [t("দ্রুত রিড", "Faster reads"), t("16MB BSON ডকুমেন্ট লিমিট ছাড়িয়ে রাইট ফেল!", "Exceeds 16MB BSON limit and causes massive working-set bloat"), t("অটো শার্ড হয়", "Auto-shards"), t("SQL-এ কনভার্ট", "Converts to SQL")], correctIndex: 1, explanation: t("আনবাউন্ডেড সম্পর্ক সবসময় আলাদা কালেকশন বা bucket pattern-এ রাখো।", "Reference unbounded children in a separate collection."), },
      { id: "db-ns-2", question: t("Cassandra-তে কোন পার্টিশন কি (`PRIMARY KEY`) সবচেয়ে খারাপ?", "Worst Cassandra partition key choice for a high-traffic event log?"), options: [t("`(sensor_id, day)`", "`(sensor_id, day)`"), t("শুধু `day` (সব রাইট ১টি নোডে হটস্পট + বিশাল পার্টিশন!)", "Only `day` (creates huge hot partition on one node)"), t("`(user_id, month)`", "`(user_id, month)`"), t("`(device_id, hour)`", "`(device_id, hour)`")], correctIndex: 1, explanation: t("বড় পার্টিশন (>100MB) GC ও কম্প্যাকশন ভেঙে দেয় — composite key দিয়ে ভাগ করো।", "Bucket partition keys so they stay evenly spread and bounded."), },
      { id: "db-ns-3", question: t("MongoDB-তে `w: 1` দিয়ে রাইট করার ঠিক পর প্রাইমারি ক্র্যাশ করলে কী ঝুঁকি?", "Risk of writing with `w: 1` in a MongoDB replica set?"), options: [t("কিছুই না", "Safe"), t("সেকেন্ডারিতে রেপ্লিকেট না হওয়া অ্যাকনলেজড রাইট রোলব্যাক/লস হতে পারে!", "Unreplicated acknowledged write can roll back on failover"), t("CSS ভাঙে", "UI"), t("DNS ডাউন", "DNS")], correctIndex: 1, explanation: t("ক্রিটিকাল ডেটায় `w: \"majority\"` ব্যবহার করো।", "Always use `w: \"majority\"` for durable writes."), },
      { id: "db-ns-4", question: t("Cassandra-তে `ALLOW FILTERING` প্রোডাকশনে নিষিদ্ধ কেন?", "Why is `ALLOW FILTERING` banned in production Cassandra?"), options: [t("HTTPS ভাঙে", "Breaks TLS"), t("ক্লাস্টারের সব নোড স্ক্যান (scatter-gather) করে ল্যাটেন্সি ধ্বংস করে", "Triggers full-cluster scans across all partitions"), t("Tombstone মুছে", "Deletes tombstones"), t("কনকারেন্সি বন্ধ", "Blocks writes")], correctIndex: 1, explanation: t("নতুন কুয়েরির জন্য আলাদা denormalized টেবিল বানাও।", "Design a dedicated query table instead."), },
    ],
    furtherReading: [REF_MONGO, REF_CASSANDRA],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("NoSQL টার্ম:", "Terms:"), terms: [{ term: "Tombstone", meaning: t("LSM/Cassandra-তে ডিলিট বোঝাতে রাখা বিশেষ মার্কার।", "Deletion marker skipped during reads until compaction.") }, { term: "Write Concern", meaning: t("কত নোডে ডেটা লেখা হলে সফল ধরা হবে।", "Acknowledgement durability guarantee.") }] },
      naiveExample: { heading: t("Naive: SQL-এর মতো Cassandra-তে `DELETE` ও Join চিন্তা করা", "Naive: Treating Cassandra Like Postgres"), intro: t("টম্বস্টোন ওভারফ্লো ও ৫-সেকেন্ড রিড।", "Catastrophic read stalls."), lang: "c", code: `/* SELECT * FROM orders WHERE email='x@y.com' ALLOW FILTERING; */`, output: `ReadTimeoutException across 12-node ring!`, whyItFailed: [t("পার্টিশন কি ছাড়া রিড সব নোডে ছড়িয়ে পড়ে।", "Model a dedicated `orders_by_email` table.")] },
      microSteps: [
        { stepTitle: t("১. SQL vs NoSQL Test", "1. Fit Check"), explain: t("প্রথমে জিজ্ঞেস করো: Postgres কি এই লোড পারবে না?", "Don't add NoSQL without clear need."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("রাইট টুল", "Pragmatism")] },
        { stepTitle: t("২. Bound Growth", "2. Size Limits"), explain: t("Mongo < 16MB; Cassandra partition < 100MB।", "Avoid hot giants."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("বাউন্ডেড", "Healthy nodes")] },
        { stepTitle: t("৩. Durability Settings", "3. Majority / Quorum"), explain: t("Mongo `w: majority`; Cassandra `QUORUM`।", "Zero silent loss."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("ডুরেবল", "Consistent")] },
      ],
      traps: [
        { title: t("Trap 1: `null` Writes Creating Tombstones", "Accidental Cassandra Tombstones"), severity: "perf", lang: "c", incorrectCode: `/* INSERT INTO users (id, bio) VALUES (1, null) // inserts tombstone! */`, errorOutput: `Millions of silent tombstones slow point reads!`, correctCode: `/* Omit unset optional columns instead of inserting explicit nulls */`, explanation: t("Cassandra-তে `null` লেখা মানেই tombstone তৈরি!", "Skip null columns in INSERT statements."), },
        { title: t("Trap 2: Missing MongoDB Index on Lookup", "Collection Scan"), severity: "perf", lang: "c", incorrectCode: `/* db.orders.find({ userId: 42 }) // no index */`, errorOutput: `COLLSCAN reads 5M docs, CPU pegged at 100%`, correctCode: `/* db.orders.createIndex({ userId: 1, createdAt: -1 }) */`, explanation: t("NoSQL-এও ইনডেক্স ছাড়া সব রিড ধীর!", "Follow ESR (Equality, Sort, Range) index ordering."), },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** MongoDB embed vs reference? **Senior:** Cassandra hinted handoff ও read repair কীভাবে ড্রিফট সারায়? **Staff+:** ডিস্ট্রিবিউটেড ScyllaDB/Cassandra-তে লগইন বা ফিন্যান্সিয়াল ব্যালেন্স না রেখে Postgres + Cassandra হাইব্রিড কীভাবে ডিজাইন করবে?", "**Staff+:** Keep authoritative ACID state in Postgres and push append-heavy feeds/telemetry to Cassandra.") }], checklist: [t("Mongo < 16MB + `w: majority`।", "Safe doc modeling."), t("No `ALLOW FILTERING` / null tombstones।", "Clean Cassandra.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Query-First Chat Inbox", "Mini Challenge: Cassandra Partition Key"), prompt: t("একটি চ্যাট অ্যাপে `messages_by_conversation` টেবিলের Cassandra `PRIMARY KEY` ডিজাইন করো যেন ১০ বছর পরও পার্টিশন ১০০MB-এর নিচে থাকে।", "Design a bucketed composite partition key for chat history with newest-first clustering."), hint: t("`((conversation_id, month_bucket), message_id)`।", "Add time bucket to partition key!"), lang: "c", sampleSolution: `// PRIMARY KEY ((conversation_id, yyyymm), message_id) WITH CLUSTERING ORDER BY (message_id DESC)`, variationTwists: [{ title: t("Mongo Version", "MongoDB Bucket"), prompt: t("একই চ্যাট হিস্টোরি MongoDB-তে **Bucket Pattern** (প্রতি ডকে ৫০ মেসেজ) দিয়ে মডেল করো।", "Avoid 16MB growth.") }] },
      nextBridge: { text: t("এবার প্রতিটি প্রোডাকশন টিমের জীবন-মরণ স্কিল: **Zero-Downtime Schema Migrations (Flyway & EF Core)**!", "Next: expand-contract schema migrations, Flyway/EF Core rules, and lock-timeout protection!"), nextSlug: "db-schema-migrations-flyway-ef", nextTitle: t("Schema Migrations: Flyway & EF", "Schema Migrations: Flyway & EF") },
    },
  },

  // =========================================================================
  // 2. Zero-Downtime Schema Migrations (Flyway / EF Core / Expand-Contract)
  // =========================================================================
  {
    slug: "db-schema-migrations-flyway-ef",
    stageId: 4,
    order: 451,
    codeMode: "tri-lang",
    title: t(
      "জিরো-ডাউনটাইম Schema Migrations: Expand-Contract, Flyway ও EF Core Migrations",
      "Zero-Downtime Schema Migrations: Expand-Contract, Flyway & EF Core",
    ),
    shortTitle: t("Schema Migrations: Flyway & EF", "Schema Migrations: Flyway & EF"),
    summary: t(
      "একটি ছোট `ALTER TABLE` কীভাবে পুরো প্রোডাকশন সাইট ৩০ সেকেন্ডের জন্য ফ্রিজ করে দেয়! **Expand-Contract প্যাটার্ন**, **Flyway** (`flyway_schema_history`), **EF Core Migrations** রিভিউ, `SET lock_timeout`, ও `CREATE INDEX CONCURRENTLY`!",
      "Ship schema changes with zero downtime: Expand-Contract deploys, Flyway versioned SQL & EF Core migration pitfalls, `lock_timeout` queues, and concurrent index creation.",
    ),
    readMinutes: 20,
    difficulty: "Intermediate",
    prerequisites: ["ddia-data-models-encoding-evolution"],
    whyItMatters: t(
      "রোলিং ডিপ্লয়ে পুরোনো পড এখনো `old_col` পড়ছে, ঠিক তখন `RENAME COLUMN` চালালে **১০০% API 500!** আর লং-রানিং কোয়েরির পেছনে `ALTER TABLE` দাঁড়িয়ে পুরো ট্রাফিক লাইন (lock queue) জ্যাম করে দেয়!",
      "Destructive migrations break old pods mid-rollout, and unguarded `ALTER TABLE` locks queue every live query behind one slow transaction.",
    ),
    mentalModel: {
      heading: t("রাস্তা বন্ধ না করে ব্রিজ বদলানো (Expand → Dual-Write → Backfill → Contract)", "Expand-Contract Multi-Step Evolution"),
      paragraphs: [
        t(
          "**৪ ধাপ:** ১) **Expand:** নতুন `nullable` কলাম যোগ করো (পুরোনো অ্যাপও চলে!), ২) অ্যাপ আপডেট করে দুটোতে লেখো (Dual-write), ৩) পুরোনো রো ব্যাকফিল করো, ৪) **Contract:** পুরোনো কোড রোলআউট শেষ হলে পরের ডিপ্লয়ে পুরোনো কলাম ড্রপ করো।",
          "**Expand-Contract:** Add new nullable column → deploy code reading/writing safely → backfill in small batches → remove old column in a *later* release.",
        ),
        t(
          "**`SET lock_timeout = '3s'`:** কোনো `ALTER TABLE` যদি ৩ সেকেন্ডে লক না পায়, সে চুপচাপ ব্যর্থ হবে — কিন্তু পেছনের ১০,০০০ `SELECT` রিকোয়েস্টকে জিম্মি করবে না!",
          "**Fail Fast With `lock_timeout`:** Prevent an `ALTER TABLE` waiting for an exclusive lock from piling up every subsequent read/write behind it.",
        ),
      ],
      analogy: t("পুরোনো সেতু ভেঙে নতুন সেতু বানানো মানে শহর বন্ধ (Downtime); পাশে নতুন সেতু বানিয়ে (Expand) গাড়ি ঘুরিয়ে তারপর পুরোনোটা ভাঙা (Contract) মানে জিরো-ডাউনটাইম!", "Build the new bridge beside the old one, shift traffic, then demolish."),
    },
    predictPuzzle: {
      prompt: t("একটি ১০M রো টেবিলে `CREATE INDEX idx ON users(email)` (সাধারণ, `CONCURRENTLY` ছাড়া) প্রোডাকশনে চালালে কী হবে?", "Running plain `CREATE INDEX` on a busy 10M-row table in Postgres—what happens to `INSERT`/`UPDATE`?"),
      answer: t("**সব `INSERT`/`UPDATE`/`DELETE` ব্লক হয়ে যাবে** যতক্ষণ না পুরো ইনডেক্স তৈরি শেষ হয়! সবসময় `CREATE INDEX CONCURRENTLY` ব্যবহার করো (এবং মনে রেখো এটি `BEGIN...COMMIT` ব্লকের বাইরে চলে!)।", "**All writes block** for the entire build duration! Use `CREATE INDEX CONCURRENTLY` outside a transaction block."),
    },
    visualizerId: "mvcc-isolation",
    visualizerIntro: t("ট্রানজ্যাকশন লক ও কনকারেন্ট রিড/রাইট ব্লকিং ধারণা দেখে নাও।", "Understand how exclusive DDL locks stall concurrent transactions."),
    codeExample: {
      title: t("Safe Postgres Migration Patterns — C / Rust / C#", "Safe Migration Snippets (Flyway & EF Core)"),
      description: t("লক-সেফ `ALTER`, `NOT VALID` চেক কনস্ট্রেইন্ট ও `CONCURRENTLY` ইনডেক্স।", "Avoid full-table write locks during DDL changes."),
      c: {
        code: `/* Flyway V042__add_status.sql (raw SQL, non-transactional for CONCURRENTLY)
SET lock_timeout = '3s';
ALTER TABLE orders ADD COLUMN IF NOT EXISTS status_v2 TEXT;
-- Separate non-TX migration:
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_orders_status_v2 ON orders(status_v2); */
#include <stdio.h>
int main(void) { puts("Always split Expand and Contract across deploys!"); return 0; }`,
        note: t("Flyway-তে `V042__` ফাইল একবার রান হলে আর **এডিট করবে না** — checksum মিসম্যাচ হবে!", "Never edit an already-applied Flyway versioned script."),
       runCmd: "gcc main.c -o main && ./main", },
      rust: {
        code: `fn main() {
    // Check constraints in 2 non-blocking steps:
    // 1) ADD CONSTRAINT c CHECK (amt >= 0) NOT VALID;
    // 2) VALIDATE CONSTRAINT c;  (only ShareUpdateExclusive lock!)
    println!("Two-step NOT VALID constraint validation");
}`,
        note: t("`NOT VALID` + `VALIDATE CONSTRAINT` পুরো টেবিল স্ক্যানে রাইট ব্লক করে না!", "Two-step constraint validation keeps writes live."),
       runCmd: "rustc main.rs && ./main", },
      csharp: {
        code: `// EF Core: NEVER run db.Database.Migrate() inside multi-pod app startup!
// Prefer CI/CD migration bundle:
// dotnet ef migrations bundle --self-contained -o efbundle
Console.WriteLine("Run migrations as a dedicated CI/CD step before rollout.");`,
        note: t("৫টি পড একসাথে স্টার্টআপে `Database.Migrate()` চালালে রেস কন্ডিশন ও লক ক্র্যাশ হয়!", "Use `efbundle` in CI/CD instead of startup auto-migrate."),
       runCmd: "dotnet run", },
    },
    keyTakeaways: [
      { title: t("অ্যাপ স্টার্টআপে auto-migrate নয় — CI/CD ডেডিকেটেড ধাপে চালাও।", "Never race `Migrate()` across replicas at boot."), detail: t("অ্যাপ স্টার্টআপে auto-migrate নয় — CI/CD ডেডিকেটেড ধাপে চালাও।", "Never race `Migrate()` across replicas at boot.") },
      { title: t("সবসময় `SET lock_timeout = '3s'` + `statement_timeout` দাও।", "Prevent DDL lock queues from taking down live APIs."), detail: t("সবসময় `SET lock_timeout = '3s'` + `statement_timeout` দাও।", "Prevent DDL lock queues from taking down live APIs.") },
      { title: t("রোলআউটে Expand ও Contract সবসময় **আলাদা ডিপ্লয়ে** করো।", "Keep schema backward compatible with N-1 pods."), detail: t("রোলআউটে Expand ও Contract সবসময় **আলাদা ডিপ্লয়ে** করো।", "Keep schema backward compatible with N-1 pods.") },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("Flyway / SQL-First", "Flyway (SQL-First)"), c: t("পুরো SQL কন্ট্রোল, ল্যাঙ্গুয়েজ-অ্যাগনস্টিক", "Exact SQL control, polyglot"), rust: t("ম্যানুয়ালি SQL লিখতে হয়", "Hand-authored SQL"), csharp: t("প্রোডাকশন DBA ও পলিগ্লট টিম", "High-control production DBs") },
      { label: t("EF Core / Prisma Code-First", "ORM Code-First"), c: t("দ্রুত ডেভেলপমেন্ট ও সি-শার্প/TS সিঙ্ক", "Fast iteration"), rust: t("জেনারেটেড SQL না দেখলে বিপদ!", "Can emit destructive locks blindly"), csharp: t("C# / TS অ্যাপ (SQL রিভিউ সহ)", "App teams reviewing generated SQL") },
    ],
    quiz: [
      { id: "db-mg-1", question: t("মাল্টি-পড K8s ডিপ্লয়ে `app.Startup`-এ `Database.Migrate()` চালালে কী বিপদ?", "Danger of running `Database.Migrate()` inside app startup with 10 K8s replicas?"), options: [t("কোনো বিপদ নেই", "None"), t("১০টি পড একসাথে মাইগ্রেশন লক নিয়ে রেস/ফেইল করে ও রোলব্যাক জটিল করে", "Concurrent startup race conditions, failed probes & broken rollbacks"), t("DNS ভাঙে", "DNS"), t("TLS বন্ধ", "TLS")], correctIndex: 1, explanation: t("মাইগ্রেশন সবসময় আলাদা CI/CD জব বা init step-এ চালাও।", "Run migrations once prior to rolling out pods."), },
      { id: "db-mg-2", question: t("`CREATE INDEX CONCURRENTLY` কেন `BEGIN ... COMMIT` ট্রানজ্যাকশন ব্লকের ভেতর চলে না?", "Why must Postgres `CREATE INDEX CONCURRENTLY` run outside a transaction block?"), options: [t("ধীর হয়", "Slower"), t("এটি অভ্যন্তরীণভাবে একাধিক শর্ট ট্রানজ্যাকশন ও স্ন্যাপশট ওয়েট করে", "It executes multiple internal transactions & snapshot waits"), t("Flyway বাগ", "Flyway bug"), t("শুধু MySQL-এ চলে", "MySQL only")], correctIndex: 1, explanation: t("Flyway-তে আলাদা ফাইল বা `no-transaction` কনফিগ ব্যবহার করো।", "Disable wrapping TX for concurrent index files."), },
      { id: "db-mg-3", question: t("কলাম `full_name` থেকে `display_name`-এ জিরো-ডাউনটাইম রিনেমের সঠিক প্রথম ধাপ?", "Safe first step to rename column `full_name` → `display_name` with zero downtime?"), options: [t("সরাসরি `RENAME COLUMN`", "Direct RENAME"), t("নতুন `display_name` যোগ করো (nullable) এবং পুরোনো `full_name` অক্ষত রাখো (Expand)", "Add `display_name` nullable while keeping `full_name` intact"), t("টেবিল ড্রপ", "Drop table"), t("সব পড বন্ধ", "Stop all pods")], correctIndex: 1, explanation: t("সরাসরি রিনেম করলে পুরোনো রোলিং পড সাথে সাথে ক্র্যাশ করবে।", "Follow Expand → Dual-Write → Backfill → Contract."), },
      { id: "db-mg-4", question: t("`ALTER TABLE ... ADD CONSTRAINT ... NOT VALID` এর সুবিধা কী?", "Why add a foreign key or CHECK constraint with `NOT VALID` first?"), options: [t("ডেটা চেক হয় না", "Skips checking"), t("রাইট লক ছাড়াই নতুন রো চেক চালু করে; তারপর `VALIDATE CONSTRAINT` হালকা লকে পুরোনো রো চেক করে", "Immediate enforcement on new rows; low-lock validation of old rows"), t("কম ডিস্ক", "Less disk"), t("ড্রপ করে", "Drops bad rows")], correctIndex: 1, explanation: t("বড় টেবিলে আউটেজ ঠেকানোর ক্লাসিক Postgres ট্রিক।", "Separates metadata lock from full-table validation scan."), },
    ],
    furtherReading: [REF_FLYWAY],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("মাইগ্রেশন টার্ম:", "Terms:"), terms: [{ term: "Lock Queue", meaning: t("একটি অপেক্ষমান DDL লকের পেছনে সব সাধারণ SELECT/INSERT আটকে পড়া।", "Waiting exclusive lock blocking incoming reads/writes.") }, { term: "Expand-Contract", meaning: t("আগে নতুন যোগ করো, সব পড বদলালে পরে পুরোনো সরাও।", "Multi-release backward-compatible evolution.") }] },
      naiveExample: { heading: t("Naive: `ALTER TABLE` + `RENAME` + `DROP` একই PR-এ", "Naive: Destructive Single-PR Migration"), intro: t("রোলিং আপডেটে ৪ মিনিট ধরে ১০০% চেকআউট 500।", "Old pods break against new schema."), lang: "c", code: `/* ALTER TABLE users RENAME COLUMN name TO full_name; */`, output: `ERROR: column users.name does not exist (5,400 failed requests!)`, whyItFailed: [t("N-1 কোড এখনো পুরোনো কলাম নাম খুঁজছে।", "Keep N-1 schema compatibility across releases.")] },
      microSteps: [
        { stepTitle: t("১. Review Generated SQL", "1. Inspect SQL"), explain: t("ORM মাইগ্রেশনের SQL সবসময় PR-এ রিভিউ করো।", "Never merge blind migrations."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("PR গেট", "Reviewed SQL")] },
        { stepTitle: t("২. `lock_timeout` Guard", "2. Timeout + Retry"), explain: t("৩s না পেলে ব্যর্থ হয়ে ব্যাকঅফে রিট্রাই।", "Zero queue outage."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("সেফ DDL", "No stall")] },
        { stepTitle: t("৩. CI Migration Runner", "3. Dedicated Job"), explain: t("`flyway migrate` বা `efbundle` একবার রান করো।", "Deterministic rollout."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("জিরো রেস", "Single runner")] },
      ],
      traps: [
        { title: t("Trap 1: Editing Applied Flyway SQL", "Checksum Mismatch Crash"), severity: "crash", lang: "c", incorrectCode: `/* Edit V010__users.sql after merging to prod */`, errorOutput: `Validate failed: Migration checksum mismatch for migration 10`, correctCode: `/* Always create a brand-new forward migration V043__fix.sql */`, explanation: t("মাইগ্রেশন হিস্টোরি immutable রাখো।", "Append new migrations; never rewrite history."), },
        { title: t("Trap 2: Backfilling 50M Rows in One TX", "Giant Transaction Bloat"), severity: "perf", lang: "c", incorrectCode: `/* UPDATE users SET role='member' WHERE role IS NULL; */`, errorOutput: `WAL spike, lock timeouts, replication lag 25 minutes`, correctCode: `/* Batch 5,000 rows per short TX with small pause between batches */`, explanation: t("ব্যাচ ব্যাকফিল ভ্যাকুয়াম ও রেপ্লিকেশন সুস্থ রাখে।", "Throttle backfills to protect prod I/O."), },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** `DROP` করার আগে কোড থেকে রেফারেন্স সরাবে নাকি আগে কলাম? **Senior:** MySQL (`pt-online-schema-change`/gh-ost) বনাম Postgres metadata-only `ADD COLUMN DEFAULT` (PG 11+) পার্থক্য কী? **Staff+:** CI-তে `squawk`/`strong_migrations` অটোমেটেড লিন্টার বসিয়ে কীভাবে ভুল DDL মার্জ হওয়াই বন্ধ করবে?", "**Staff+:** Enforce automated SQL migration linting in CI banning unsafe rewrites and non-concurrent indexes.") }], checklist: [t("Expand-Contract ২ ডিপ্লয়ে।", "N-1 safe."), t("`lock_timeout` ও `CONCURRENTLY`।", "No table freeze.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Split `full_name` Safely", "Mini Challenge: 4-Release Expand-Contract"), prompt: t("`full_name` কলামকে `first_name` + `last_name`-এ জিরো-ডাউনটাইমে ভাগ করার ৪টি আলাদা রিলিজ লেখো।", "Outline all 4 releases (Expand → Dual-Write → Backfill → Contract) safely."), hint: t("Batch backfill-এর আগে dual-write অন করো।", "Dual-write BEFORE backfilling so no new row is missed."), lang: "c", sampleSolution: `// R1: add nullable cols | R2: dual-write | R3: batch backfill + read new | R4: drop old`, variationTwists: [{ title: t("Failed Index", "Cleanup INVALID"), prompt: t("`CREATE INDEX CONCURRENTLY` মাঝপথে ফেইল হলে `INVALID` ইনডেক্স কীভাবে সরাবে?", "Use `DROP INDEX CONCURRENTLY`.") }] },
      nextBridge: { text: t("ডেটাবেসের শেষ প্রতিরক্ষা স্তর: **Backup, Restore ও PITR (Point-in-Time Recovery) Drills**!", "Next: logical vs physical backups, WAL archiving, PITR, and automated restore game-days!"), nextSlug: "db-backup-restore-pitr-drills", nextTitle: t("Backup, Restore & PITR", "Backup, Restore & PITR") },
    },
  },

  // =========================================================================
  // 3. Backup, Restore & PITR Drills
  // =========================================================================
  {
    slug: "db-backup-restore-pitr-drills",
    stageId: 4,
    order: 452,
    codeMode: "tri-lang",
    title: t(
      "ডেটাবেস Backup, Restore ও PITR ড্রিল: `pg_dump` বনাম Basebackup + WAL ও RPO/RTO",
      "Database Backups, Restore & PITR: `pg_dump` vs WAL Archiving Drills",
    ),
    shortTitle: t("Backup, Restore & PITR", "Backup, Restore & PITR"),
    summary: t(
      "‘টেস্ট না করা ব্যাকআপ আসলে ব্যাকআপ নয়!’ **Logical (`pg_dump`) বনাম Physical (`pg_basebackup` + WAL)**, **PITR (Point-in-Time Recovery)**, **3-2-1-1-0 (Immutable)** নিয়ম ও অটোমেটেড রিস্টোর গেম-ডে।",
      "Untested backups are illusions: compare logical vs physical backups, configure continuous WAL archiving for PITR, adopt immutable 3-2-1-1-0 copies, and run automated restore drills.",
    ),
    readMinutes: 18,
    difficulty: "Intermediate",
    prerequisites: ["db-wal-recovery-aries-compaction"],
    whyItMatters: t(
      "একজন ডেভেলপার ভুল করে `WHERE` ছাড়া **`DELETE FROM users;`** চালিয়ে দিল! Cloud Snapshot ২৪ ঘণ্টা আগের — মানে **২৩ ঘণ্টার পেমেন্ট হারানো**! শুধু **PITR** তোমাকে ঠিক দুর্ঘটনার **১ সেকেন্ড আগে** ফিরিয়ে নিতে পারে!",
      "Daily snapshots lose up to 24 hours of orders on an accidental `DELETE`. Continuous WAL archiving + PITR lets you rewind to the exact second before human error.",
    ),
    mentalModel: {
      heading: t("সপ্তাহের ছবি (`pg_basebackup`) + প্রতিটি কলমের দাগ (`WAL Archive`)", "Base Snapshot + Continuous Transaction Tape"),
      paragraphs: [
        t(
          "**Logical (`pg_dump`):** SQL/কাস্টম ফরম্যাটে স্কিমা ও ডেটা — ছোট DB ও ক্রস-ভার্সন মাইগ্রেশনে দারুণ, কিন্তু টেরাবাইট রিস্টোরে অনেক ঘণ্টা লাগে ও RPO বড়।",
          "**Logical (`pg_dump`):** Portable across versions and selective per table, but slow to restore at multi-TB scale.",
        ),
        t(
          "**Physical + WAL (`pgBackRest` / `WAL-G`):** বেসব্যাকআপ + অবিরাম WAL সেগমেন্ট S3/অবজেক্ট স্টোরেজে পাঠায় → **যেকোনো সেকেন্ডে (`recovery_target_time`)** রিস্টোর করা যায় (**PITR**)! মনে রেখো **Replica কখনোই Backup নয়** — ভুল `DROP TABLE` রেপ্লিকাতেও ১ সেকেন্ডে কপি হয়ে যায়!",
          "**Physical + WAL (PITR):** Replays WAL segments over a base backup to any exact timestamp. Remember: **replication is NOT a backup**—human mistakes replicate instantaneously!",
        ),
      ],
      analogy: t("রেপ্লিকা মানে কার্বন কপি — আসল পাতায় ভুল করলে কার্বন কপিতেও একই ভুল ছাপ পড়ে! PITR হলো **টাইম-মেশিন** যা ঠিক ভুল করার ১ সেকেন্ড আগে থামে!", "Replication faithfully copies your mistake; PITR rewinds time to one second before it."),
    },
    predictPuzzle: {
      prompt: t("‘আমাদের ৩টি Read Replica ও Synchronous Standby আছে, তাই আলাদা ব্যাকআপ লাগবে না।’ — কেন এই ধারণা মারাত্মক?", "‘We have 3 synchronous replicas across AZs, so we don’t need backups.’ Why is this dangerously false?"),
      answer: t("**`DROP TABLE` বা ransomware বা বাগী মাইগ্রেশন সব রেপ্লিকাতেও এক সেকেন্ডে ছড়িয়ে পড়ে!** অফলাইন/ইমিউটেবল আলাদা অ্যাকাউন্টে PITR ব্যাকআপ ছাড়া কোনো সুরক্ষা নেই।", "**Logical errors replicate instantly to every replica!** You need isolated, immutable, versioned backups."),
    },
    visualizerId: "pg-explain-vacuum",
    visualizerIntro: t("রিস্টোরের আগে/পরে WAL ও পেজ-লেভেল রিকভারি ধারণা দেখে নাও।", "Tie WAL durability directly to point-in-time recovery mechanics."),
    codeExample: {
      title: t("PITR Recovery Target & Restore Drill Checklist", "Backup & PITR Configuration Concepts"),
      description: t("সঠিক `recovery_target_time` ও অটোমেটেড রিস্টোর যাচাই।", "Always test restoring into a fresh isolated instance regularly."),
      c: {
        code: `/* pg_basebackup + WAL-G/pgBackRest PITR target:
   restore_command = 'wal-g wal-fetch %f %p'
   recovery_target_time = '2026-12-30 14:21:55+06'
   recovery_target_action = 'promote' */
#include <stdio.h>
int main(void) { puts("Test restore weekly: verify row counts & checksums!"); return 0; }`,
        note: t("কখনোই লাইভ প্রাইমারি অ্যাকাউন্টের ডিলিট পারমিশন দিয়ে ব্যাকআপ বাকেট খুলো না (ransomware ঝুঁকি)!", "Store immutable backups in a separate account with Object Lock/WORM."),
       runCmd: "gcc main.c -o main && ./main", },
      rust: {
        code: `fn rto_ok(measured_restore_min: u32, sla_rto_min: u32) -> bool {
    measured_restore_min <= sla_rto_min
}
fn main() { println!("RTO met? {}", rto_ok(42, 60)); }`,
        note: t("অব্যবহৃত ব্যাকআপের RTO কখনোই জানা যায় না — শুধু রিস্টোর টাইম মাপলেই বোঝা যায়!", "Measure real restore duration—never estimate it on paper."),
       runCmd: "rustc main.rs && ./main", },
      csharp: {
        code: `// 3-2-1-1-0 rule: 3 copies, 2 media, 1 offsite, 1 immutable (air-gapped), 0 restore errors!
Console.WriteLine("3-2-1-1-0 verified backups save companies.");`,
        note: t("এনক্রিপশন কী (KMS) আলাদা ভল্টে না রাখলে ব্যাকআপ থাকলেও ডিক্রিপ্ট করা যাবে না!", "Verify decryption key availability inside your restore drill too."),
       runCmd: "dotnet run", },
    },
    keyTakeaways: [
      { title: t("Replica ≠ Backup! ভুল `DELETE`/`DROP` তাৎক্ষণিক রেপ্লিকেট হয়।", "Replicas protect against hardware failure, never human error."), detail: t("Replica ≠ Backup! ভুল `DELETE`/`DROP` তাৎক্ষণিক রেপ্লিকেট হয়।", "Replicas protect against hardware failure, never human error.") },
      { title: t("3-2-1-1-0 নিয়ম: ইমিউটেবল (WORM) কপি আলাদা অ্যাকাউন্টে + **0 restore errors**।", "Use cross-account immutable backups."), detail: t("3-2-1-1-0 নিয়ম: ইমিউটেবল (WORM) কপি আলাদা অ্যাকাউন্টে + **0 restore errors**।", "Use cross-account immutable backups.") },
      { title: t("সাপ্তাহিক/মাসিক অটোমেটেড রিস্টোর ড্রিল করে আসল **RTO** মাপো।", "A backup isn't real until restored and queried."), detail: t("সাপ্তাহিক/মাসিক অটোমেটেড রিস্টোর ড্রিল করে আসল **RTO** মাপো।", "A backup isn't real until restored and queried.") },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("`pg_dump` (Logical)", "`pg_dump`"), c: t("ক্রস-ভার্সন পোর্টেবল, ১টি টেবিল রিস্টোর", "Portable & selective"), rust: t("বড় DB-তে ধীর, PITR নেই", "Slow at TB scale, no PITR"), csharp: t("ছোট DB ও মাইগ্রেশন", "Small DBs / logical exports") },
      { label: t("`pgBackRest` / `WAL-G` (PITR)", "Basebackup + WAL"), c: t("প্যারালাল ফাস্ট রিস্টোর, সেকেন্ড-লেভেল PITR", "Fast & sub-minute RPO"), rust: t("একই মেজর ভার্সন, S3/WAL অপস", "Same major version, setup cost"), csharp: t("সব প্রোডাকশন DB", "Tier-0 production databases") },
    ],
    quiz: [
      { id: "db-bk-1", question: t("সিনক্রোনাস রেপ্লিকা থাকা সত্ত্বেও আলাদা ব্যাকআপ বাধ্যতামূলক কেন?", "Why aren't synchronous replicas a replacement for backups?"), options: [t("রেপ্লিকা ধীর", "Too slow"), t("ভুল `DROP TABLE`/ransomware রেপ্লিকাতেও তাৎক্ষণিক কপি হয়", "Logical corruption & human errors replicate immediately"), t("বেশি RAM", "Uses RAM"), t("DNS ডাউন", "DNS")], correctIndex: 1, explanation: t("রেপ্লিকা শুধু হার্ডওয়্যার ক্র্যাশ থেকে বাঁচায়।", "Backups protect against logical mistakes and attacks."), },
      { id: "db-bk-2", question: t("3-2-1-1-0 ব্যাকআপ নিয়মে শেষের `0` এবং আগের `1` কী বোঝায়?", "In the 3-2-1-1-0 rule, what do the last `1` and `0` stand for?"), options: [t("1 GB, 0 MB", "Sizes"), t("1টি Immutable/Offline কপি ও 0 Restore Verification Errors!", "1 immutable/air-gapped copy & 0 errors in tested restores"), t("1 দিন, 0 ঘণ্টা", "Time"), t("1 রিজিয়ন", "Region")], correctIndex: 1, explanation: t("Ransomware প্রোটেকশন + প্রমাণিত রিস্টোর।", "Immutability plus verified restore tests."), },
      { id: "db-bk-3", question: t("প্রোডাকশন KMS কী হারিয়ে গেলে এনক্রিপ্টেড ব্যাকআপের কী হবে?", "If the KMS encryption key for backups is permanently lost, what happens?"), options: [t("পাসওয়ার্ড দিয়ে খোলা যায়", "Password fallback"), t("ব্যাকআপ ফাইল অক্ষত থাকলেও ডেটা চিরতরে অপাঠযোগ্য!", "Backups are permanently unreadable"), t("AWS নিজেই দেয়", "Auto-recovered"), t("সাপোর্ট খোলে", "Support resets")], correctIndex: 1, explanation: t("রিস্টোর ড্রিলে আলাদাভাবে কী অ্যাক্সেসও টেস্ট করো।", "Protect and test backup decryption keys."), },
      { id: "db-bk-4", question: t("ঠিক দুপুর ২:১৫ মিনিটের ভুল `DELETE`-এর আগে ফিরতে কোন ব্যাকআপ কৌশল লাগে?", "Which capability rewinds a database to the exact second before an accidental DELETE at 14:15?"), options: [t("সাপ্তাহিক `pg_dump`", "Weekly dump"), t("Continuous WAL Archiving + PITR", "Continuous WAL Archiving + PITR"), t("Read Replica", "Read Replica"), t("Vacuum", "VACUUM")], correctIndex: 1, explanation: t("`recovery_target_time` দিয়ে সেকেন্ডে রিকভারি হয়।", "PITR replays WAL to one second before the mistake."), },
    ],
    furtherReading: [REF_PG_BACKUP],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("রিকভারি টার্ম:", "Terms:"), terms: [{ term: "PITR", meaning: t("Point-in-Time Recovery — যেকোনো নির্দিষ্ট মুহূর্তে রিস্টোর।", "Restore to any exact timestamp.") }, { term: "WORM", meaning: t("Write Once Read Many — নির্দিষ্ট মেয়াদ পর্যন্ত মুছা অসম্ভব।", "Immutable storage blocking deletion/encryption.") }] },
      naiveExample: { heading: t("Naive: একই সার্ভারে ক্রন `pg_dump` (কখনো টেস্ট করা হয়নি)", "Naive: Same-Disk Unverified Cron Dump"), intro: t("ডিস্ক ক্র্যাশে DB এবং ব্যাকআপ একসাথেই হারাল।", "Silent cron failure went unnoticed 4 months."), lang: "c", code: `/* 0 2 * * * pg_dump app > /var/backups/app.sql # failed with 0-byte file! */`, output: `Latest backup is 0 bytes due to expired password!`, whyItFailed: [t("না আছে অফসাইট স্টোরেজ, না আছে অ্যালার্ট, না আছে রিস্টোর ড্রিল।", "Ship offsite immutable backups with automated restore tests.")] },
      microSteps: [
        { stepTitle: t("১. Automated WAL Push", "1. Base + WAL"), explain: t("`pgBackRest`/`WAL-G` → ক্রস-অ্যাকাউন্ট S3 (Object Lock)।", "Low RPO (< 1–5m)."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("ইমিউটেবল", "WORM safe")] },
        { stepTitle: t("২. Failure Alerts", "2. Freshness Monitor"), explain: t("শেষ সফল ব্যাকআপ/WAL পুশ > ১৫মিঃ হলে পেজ করো।", "Never discover dead cron late."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("অ্যালার্টেড", "Live check")] },
        { stepTitle: t("৩. Restore Game Day", "3. Automated Test Restore"), explain: t("সপ্তাহে ১ বার স্যান্ডবক্সে রিস্টোর + `SELECT count(*)` + সময় লগ।", "Prove real RTO."), lang: "c", code: "/* key checkpoint */", output: "verified", breakdown: [t("ভেরিফায়েড", "0 errors")] },
      ],
      traps: [
        { title: t("Trap 1: Overwriting Prod During PITR", "Destructive In-Place Restore"), severity: "crash", lang: "c", incorrectCode: `/* Restore PITR directly over the live primary data directory */`, errorOutput: `Forensics lost & double-outage if target timestamp was slightly off!`, correctCode: `/* Restore into a brand-new isolated instance, verify, then swap */`, explanation: t("সর্বদা নতুন ইনস্ট্যান্সে রিস্টোর করে যাচাই করার পর ট্রাফিক ঘোরাও।", "Never overwrite the broken primary before verifying the clone."), },
        { title: t("Trap 2: Shared IAM Delete Role", "Ransomware Wipes Backups"), severity: "security", lang: "c", incorrectCode: `/* Same admin IAM key can drop DB AND delete S3 backup bucket */`, errorOutput: `Attacker wipes both live DB and all backups in 10 seconds`, correctCode: `/* Cross-account S3 Object Lock (Governance/Compliance mode) */`, explanation: t("প্রোডাকশন অ্যাকাউন্ট থেকে ব্যাকআপ ডিলিট করা অসম্ভব রাখো।", "Isolate backup account & enable WORM lock."), },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** `pg_dump` বনাম `pg_basebackup`? **Senior:** ১০TB DB-তে রিস্টোর RTO কমাতে incremental backups ও parallel fetch কীভাবে কাজ করে? **Staff+:** Multi-service microservices-এ DB রিস্টোরের পর Kafka/S3-এর সাথে consistency mismatch কীভাবে মেলাবে?", "**Staff+:** Design backup boundaries and reconciliation jobs across primary DB, object storage, and downstream event logs.") }], checklist: [t("3-2-1-1-0 ও আলাদা অ্যাকাউন্ট।", "Immutable offsite."), t("অটোমেটেড রিস্টোর টাইম মাপা।", "Measured RTO.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Automated Restore Drill Script", "Mini Challenge: Verify Backup Health"), prompt: t("একটি চেকলিস্ট/স্ক্রিপ্ট ডিজাইন করো যা প্রতি সপ্তাহে লেটেস্ট ব্যাকআপ নতুন কন্টেইনারে রিস্টোর করে ৩টি integrity query ও RTO মেপে Slack-এ পোস্ট করে।", "Design a weekly CI/cron restore verification pipeline with checksum & row-count checks."), hint: t("ডেডম্যান সুইচ (alert if job didn't run) যোগ করো।", "Alert both on failure AND on silence."), lang: "c", sampleSolution: `// Fetch backup -> isolated PG -> smoke SQL + checksum -> report RTO -> destroy`, variationTwists: [{ title: t("Ransomware Drill", "IAM Check"), prompt: t("প্রোডাকশন রোল দিয়ে `DeleteObject` টেস্ট করে `AccessDenied` প্রমাণ করো।", "Verify WORM lock enforcement.") }] },
      nextBridge: { text: t("Batch 1-এর ২২টি ডিপ লেসন শেষ! এবার শুরু হবে **Batch 2 (OS, Systems Internals, C ও Rust)**।", "Batch 1 complete! Next: OS containers/eBPF, compilers, C embedded/testing, and Rust embedded/Wasm/Serde/Criterion!"), nextSlug: "os-linux-namespaces-cgroups-containers", nextTitle: t("Linux Namespaces & cgroups", "Linux Namespaces & cgroups") },
    },
  },
];
