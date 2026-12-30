import type { BiText, LessonData } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

export const PG_VACUUM_HA_LESSONS: LessonData[] = [
  // =========================================================================
  // 8. pg-autovacuum-bloat-xid-mxid
  // =========================================================================
  {
    slug: "pg-autovacuum-bloat-xid-mxid",
    stageId: 11,
    order: 1103,
    codeMode: "postgres-dba",
    tradeoffColumns: ["XID Wraparound", "Multixact (MXID)", "PG 18/19 Vacuum/REPACK"],
    title: t(
      "PostgreSQL Autovacuum, Bloat, XID/MXID Wraparound ও PG 19 `REPACK (CONCURRENTLY)`",
      "PostgreSQL Autovacuum, Bloat, XID/MXID Wraparound Emergency Playbook & PG 19 REPACK",
    ),
    shortTitle: t("Autovacuum & Wraparound", "Autovacuum & Wraparound"),
    summary: t(
      "একদিন হঠাৎ PostgreSQL বললো: *“database is not accepting commands to avoid wraparound data loss!”* — কী করবে? **অফিসিয়াল PG 19 ডকস** অনুযায়ী: **কেন single-user mode ও `VACUUM FULL`/`FREEZE` নয়**, ৩টি আসল ব্লকার, **Multixact (`MXID`) Wraparound**, **Partitioned/Temp টেবিল ফাঁদ**, **PG 18 `autovacuum_worker_slots` / `autovacuum_vacuum_max_threshold`**, ও **PG 19 Autovacuum Prioritization + `REPACK (CONCURRENTLY)`**!",
      "When Postgres refuses writes to stop wraparound, what do you actually do? Official **PG 18/19** rules: **why NOT single-user mode or `VACUUM FULL`/`FREEZE`**, clearing the 3 real blockers, **Multixact (`MXID`) wraparound**, partitioned-table blind spots, **PG 18 `autovacuum_worker_slots`**, and **PG 19 Prioritization + Parallel Index Vacuum + `REPACK (CONCURRENTLY)`**.",
    ),
    readMinutes: 28,
    difficulty: "Advanced",
    prerequisites: ["pg-explain-analyze-buffers-io"],
    whyItMatters: t(
      "XID Wraparound ও নিয়ন্ত্রণহীন MVCC bloat হলো PostgreSQL-এর সবচেয়ে বড় প্রোডাকশন আউটেজের কারণ — এবং পুরোনো ব্লগ পোস্টের ভুল উপদেশ (`single-user mode` / `VACUUM FULL`) মেনে চললে আউটেজ কয়েক ঘণ্টা থেকে কয়েক দিনে গড়াতে পারে!",
      "XID/MXID wraparound outages can freeze an entire platform read-only. Following outdated advice (`single-user mode` or `VACUUM FULL`) wastes scarce XIDs and disables safety guards.",
    ),
    mentalModel: {
      heading: t("MVCC-র পুরোনো রশিদ ও ৩২-বিট ঘড়ির সীমা!", "Dead Tuples, 32-Bit Clocks & Online `REPACK`"),
      paragraphs: [
        t(
          "**`L0–L2` Absolute Zero:** PostgreSQL যখন একটি রো `UPDATE` করে, পুরোনো রো-টি সাথে সাথে মুছে না ফেলে পাশে নতুন কপি লেখে (MVCC)! ফলে পুরোনো “মৃত” রো (**dead tuple / bloat**) জমতে থাকে। **`Autovacuum`** হলো রাতের পরিচ্ছন্নতাকর্মী যে এই জায়গা পুনর্ব্যবহারযোগ্য করে ও পুরোনো ট্রানজ্যাকশন আইডি (**XID**) ফ্রিজ (`frozen`) করে রাখে।",
          "**`L0–L2` Absolute Zero:** Updates create new row versions leaving dead tuples (**bloat**). **Autovacuum** sweeps dead tuples and **freezes** old 32-bit Transaction IDs (`XIDs`) so the clock never wraps around.",
        ),
        t(
          "**জরুরি সতর্কতা (`routine-vacuuming.html`):** ১০০M XID বাকি থাকতেই warning আসে, **<3M বাকি থাকলেই ডেটাবেস Read-Only!** অফিসিয়াল ডকস এখন স্পষ্ট বলে: **postmaster থামিয়ে single-user mode-এ যাবে না** (সেখানে safeguard বন্ধ থাকে!) এবং **`VACUUM FULL` বা `FREEZE` চালাবে না** (`VACUUM FULL` নিজেই XID চায় এবং ব্লক হয়!)। আগে ৩টি ব্লকার সরাও → তারপর সাধারণ superuser `VACUUM`!",
          "**Wraparound Rule (`routine-vacuuming.html`):** Warnings fire at 100M remaining; writes stop at <3M. Do **NOT** enter single-user mode (disables guards) or run `VACUUM FULL`/`FREEZE`. Kill blockers first, then run plain superuser `VACUUM`!",
        ),
      ],
      analogy: t("দোকানের পুরোনো রশিদগুলো (dead tuples) না ফেলে জমাতে থাকলে গুদাম ভরে যাবে; আর **PG 19 `REPACK (CONCURRENTLY)`** মানে দোকান বন্ধ না করেই তাকগুলো সুন্দর করে গুছিয়ে নেওয়া!", "PG 19 `REPACK (CONCURRENTLY)` reorganizes bloated shelves online without shutting the shop."),
    },
    predictPuzzle: {
      prompt: t(
        "তোমার ডেটাবেসে `age(datfrozenxid)` ক্রমাগত বাড়ছে — ম্যানুয়াল `VACUUM` চালালেও এক চুলও কমছে না! একটি `pg_stat_activity` চেক করে দেখলে কোনো লং-রানিং কোয়েরিও নেই। আর কোন দুটি গোপন ব্লকার XID ফ্রিজ আটকে রাখতে পারে?",
        "Your `age(datfrozenxid)` keeps climbing despite running `VACUUM`, yet `pg_stat_activity` shows zero active long queries! Which two hidden blockers pin old XIDs?",
      ),
      answer: t(
        "**(১) অনাথ/stale `pg_replication_slots`** (`age(xmin)` / `age(catalog_xmin)`) এবং **(২) পুরোনো `pg_prepared_xacts`** (2PC prepared transactions)! *(উল্লেখ্য: replication slot সরাসরি **MXID** আটকায় না — শুধু XID!)*",
        "**(1) Stale `pg_replication_slots`** (`xmin`/`catalog_xmin`) and **(2) forgotten `pg_prepared_xacts`**! *(Note: slots don't directly hold back MXID cleanup.)*",
      ),
    },
    visualizerId: "pg-explain-vacuum",
    visualizerIntro: t("উপরের **`XID Wraparound ও Autovacuum`** ট্যাবে স্লাইডার `<100M` ও `<3M` পর্যন্ত নিয়ে ওয়ার্নিং ও রিকভারি চেকলিস্ট দেখো।", "Slide `age(datfrozenxid)` in the **`XID Wraparound & Autovacuum`** tab above to simulate healthy, warning, and read-only states."),
    codeExample: {
      title: t("Wraparound Blocker Hunt + MXID Stats + PG 18/19 Tuning & `REPACK (CONCURRENTLY)`", "PostgreSQL 18/19 Vacuum & Wraparound SQL"),
      description: t("অফিসিয়াল PG 18/19 `routine-vacuuming.html` মেনে জরুরি ডায়াগনস্টিক SQL:", "Exact commands for diagnosing XID/MXID pressure and reclaiming bloat online."),
      sql: {
        code: `-- 1. Check XID age per database (warn <100M left, freeze <3M left!)
SELECT datname, age(datfrozenxid) AS xid_age,
       2147483647 - age(datfrozenxid) AS xids_remaining
FROM pg_database ORDER BY xid_age DESC;

-- 2. Hunt the 3 REAL XID blockers BEFORE running VACUUM!
SELECT gid, prepared FROM pg_prepared_xacts;
SELECT pid, age(backend_xid), age(backend_xmin), state, left(query, 60)
FROM pg_stat_activity WHERE backend_xid IS NOT NULL OR backend_xmin IS NOT NULL ORDER BY 2 DESC;
SELECT slot_name, active, age(xmin), age(catalog_xmin) FROM pg_replication_slots;

-- 3. Multixact (MXID) wraparound health (FK checks / FOR SHARE / savepoints!)
SELECT * FROM pg_get_multixact_stats();
SELECT relname, mxid_age(relminmxid) FROM pg_class
WHERE relkind IN ('r','m') ORDER BY 2 DESC LIMIT 10;

-- 4. PG 19 Autovacuum Prioritization & Online Bloat Reclamation!
SELECT * FROM pg_stat_autovacuum_scores ORDER BY score DESC LIMIT 10;
REPACK (CONCURRENTLY) orders;  -- PG 19 online reclaim (no AccessExclusive block!)

-- 5. PG 18+ per-table tuning (note: setting cost_delay opts out of global balancing!)
ALTER TABLE orders SET (
  autovacuum_vacuum_scale_factor = 0.02,
  autovacuum_vacuum_max_threshold = 500000
);`,
        note: t("সতর্কতা: **partitioned parent টেবিলে** autovacuum কখনো `ANALYZE` চালায় না — ম্যানুয়ালি `ANALYZE` দাও! আর Wraparound জরুরি অবস্থায় `VACUUM FULL`/`FREEZE` চালাবে না।", "Autovacuum skips partitioned parents (no auto-`ANALYZE`) and temp tables."),
        runCmd: "psql -f vacuum_audit.sql",
      },
    },
    keyTakeaways: [
      { title: t("No Single-User Mode & No `VACUUM FULL`", "Modern Wraparound Playbook"), detail: t("আগে `pg_prepared_xacts`, লং TX ও stale replication slot কাটো → তারপর সাধারণ superuser `VACUUM`।", "Drop blockers first; plain superuser `VACUUM` also advances catalogs.") },
      { title: t("MXID Wraparound আলাদা করে মনিটর করো", "Watch Multixacts Too"), detail: t("`pg_multixact/members` (~2B / ~10GB limit) শুধু write-lock চাহিদা ব্লক করে — `pg_get_multixact_stats()` দেখো।", "Slots don't block MXID cleanup directly; monitor `mxid_age(relminmxid)`.") },
      { title: t("PG 18/19 মেগা আপগ্রেড", "PG 18 & PG 19 Leap Forward"), detail: t("PG 18: `autovacuum_worker_slots`, `max_threshold`, eager freeze; PG 19: Priority scoring, parallel index vacuum, **`REPACK (CONCURRENTLY)`**!", "Online bloat recovery & priority scheduling arrive natively in PG 19.") },
    ],
    tradeoffs: [
      { label: t("ব্লট পরিষ্কার", "Bloat Removal"), c: t("`VACUUM` (space reuse, no shrink)", "Reuses space in-place"), rust: t("`VACUUM FULL` (locks EVERYTHING!)", "AccessExclusive lock!"), csharp: t("PG 19 `REPACK (CONCURRENTLY)`", "Online shrink, zero lock block!") },
      { label: t("ব্লকার", "Blockers"), c: t("Stale slot (XID আটকায়)", "Pins XID only"), rust: t("`pg_prepared_xacts` (XID!)", "Pins XID forever"), csharp: t("Scheduled `ANALYZE` (`SHARE UPDATE EXCLUSIVE`!)", "Starves normal autovacuum!") },
      { label: t("টিউনিং ফাঁদ", "Cost Delay"), c: t("গ্লোবাল cost balancing", "Balanced across workers"), rust: t("Per-table `cost_delay` (opts OUT!)", "Excludes from balancing"), csharp: t("`autovacuum_worker_slots` (PG 18)", "No restart to scale workers") },
    ],
    quiz: [
      { id: "q-pg-vac-1", question: t("XID wraparound জরুরি অবস্থায় (<3M বাকি) অফিসিয়াল PG ডকস কোন কাজটি করতে **নিষেধ** করে?", "During XID wraparound recovery (<3M left), what do official Postgres docs advise AGAINST?"), options: [t("single-user mode-এ যাওয়া এবং `VACUUM FULL`/`FREEZE` চালানো", "Entering single-user mode and running `VACUUM FULL` / `FREEZE`"), t("ব্লকার replication slot সরানো", "Dropping stale replication slots"), t("সাধারণ superuser `VACUUM` চালানো", "Running plain superuser `VACUUM`")], correctIndex: 0, explanation: t("Single-user mode safeguards বন্ধ করে, আর `VACUUM FULL` নিজেই XID চায় (`routine-vacuuming.html`).", "Clear blockers and run plain superuser `VACUUM` in normal mode.") },
      { id: "q-pg-vac-2", question: t("PostgreSQL 19-এ রিড/রাইট ব্লক না করেই অনলাইনে টেবিল ব্লট কমানোর নতুন কমান্ড কোনটি?", "Which new PostgreSQL 19 command shrinks bloated tables online without blocking reads/writes?"), options: [t("`REPACK (CONCURRENTLY)`", "`REPACK (CONCURRENTLY)`"), t("`TRUNCATE CASCADE`", "`TRUNCATE CASCADE`"), t("`VACUUM FREEZE`", "`VACUUM FREEZE`")], correctIndex: 0, explanation: t("`release-19.html`: `REPACK (CONCURRENTLY)` `pg_repack`-এর মতো কাজ বিল্ট-ইন দেয়!", "Reorganizes tables online natively in PG 19.") },
      { id: "q-pg-vac-3", question: t("নিচের কোন টেবিলগুলোতে Autovacuum কখনোই `ANALYZE` চালায় না (ফলে খারাপ প্ল্যান তৈরি হয়)?", "Which tables does Autovacuum skip for automatic `ANALYZE`?"), options: [t("Partitioned parent টেবিল ও Temp টেবিল", "Partitioned parent tables & temp tables"), t("সব সাধারণ heap টেবিল", "All heap tables"), t("শুধু JSONB টেবিল", "Only JSONB tables")], correctIndex: 0, explanation: t("`routine-vacuuming.html`: partitioned parent টেবিলে ম্যানুয়ালি `ANALYZE` চালাতে হয় (PG 18 added `ONLY` stats)।", "Run scheduled `ANALYZE` on partitioned parents explicitly.") },
      { id: "q-pg-vac-4", question: t("কোন কমান্ডটি নিয়মিত চালালে `SHARE UPDATE EXCLUSIVE` লকের কারণে সাধারণ autovacuum বারবার বাতিল (starve) হতে পারে?", "Which regularly scheduled command can interrupt and starve non-wraparound autovacuums?"), options: [t("ম্যানুয়াল `ANALYZE` (কিন্তু `(to prevent wraparound)` autovacuum থামে না!)", "Manual `ANALYZE` (`SHARE UPDATE EXCLUSIVE` lock; wraparound autovacuum is NOT interrupted)"), t("`SELECT 1`", "`SELECT 1`"), t("`EXPLAIN`", "`EXPLAIN`")], correctIndex: 0, explanation: t("wraparound autovacuum অটো-ইন্টারাপ্ট হয় না, কিন্তু সাধারণ autovacuum বারবার abort হয়।", "Schedule DDL/manual `ANALYZE` carefully on huge write-heavy tables.") },
      { id: "q-pg-vac-5", question: t("PG 18-এ রিস্টার্ট ছাড়াই রানটাইমে `autovacuum_max_workers` বাড়ানোর জন্য কোন নতুন প্যারামিটার যুক্ত হয়েছে?", "Which PG 18 parameter lets you adjust `autovacuum_max_workers` dynamically without restarting?"), options: [t("`autovacuum_worker_slots`", "`autovacuum_worker_slots`"), t("`shared_buffers`", "`shared_buffers`"), t("`max_connections`", "`max_connections`")], correctIndex: 0, explanation: t("PG 18 রিলিজ নোটস অনুযায়ী `autovacuum_worker_slots` প্রি-অ্যালোকেটেড স্লট রাখে।", "Avoids disruptive restarts during unexpected vacuum spikes.") },
    ],
    furtherReading: [
      { title: "PostgreSQL 19 Routine Vacuuming", author: "PostgreSQL Docs", section: t("Wraparound, Multixacts, Cost Balancing & Partitioned caveat", "Wraparound, Multixacts, Cost Balancing & Partitioned caveat"), isFree: true, url: "https://www.postgresql.org/docs/current/routine-vacuuming.html" },
      { title: "PostgreSQL 19 Release Notes (Nov 2026)", author: "PostgreSQL", section: t("Autovacuum Prioritization, Parallel Index Vacuum & `REPACK (CONCURRENTLY)`", "Autovacuum Prioritization, Parallel Index Vacuum & `REPACK (CONCURRENTLY)`"), isFree: true, url: "https://www.postgresql.org/docs/current/release-19.html" },
    ],
    deepChapter: {
      primer: { title: t("প্রাথমিক পরিভাষা (Vacuum)", "Pre-Flight Primer (Vacuum)"), intro: t("৩টি মূল ধারণা:", "Three essentials:"), terms: [{ term: "XID", meaning: t("৩২-বিট ট্রানজ্যাকশন আইডি (~৪.২B চক্র; ২B পার হলে বিপর্যয়!)।", "32-bit transaction ID requiring freezing before wraparound.") }, { term: "MXID", meaning: t("একাধিক ট্রানজ্যাকশন একই রো লক করলে (`FOR SHARE`/FK) তৈরি হয়।", "Multixact ID for shared row locks.") }, { term: "Visibility Map", meaning: t("কোন পেজে সব রো সবার জন্য দৃশ্যমান (`all-visible`/`all-frozen`) তার বিটম্যাপ।", "Enables fast vacuums and Index-Only Scans.") }] },
      naiveExample: { heading: t("সাধারণ ভুল: Wraparound-এ `VACUUM FULL` চালানো!", "Naive Attempt: Running `VACUUM FULL` During Wraparound"), intro: t("ভুল পদক্ষেপে ডাউনটাইম কয়েক গুণ:", "Makes emergencies far worse:"), lang: "sql", code: `-- DON'T DO THIS when <3M XIDs remain!
VACUUM FULL orders;`, output: `Acquires AccessExclusiveLock + consumes scarce XIDs + crashes disk if <2x table size free!`, whyItFailed: [t("`VACUUM FULL` নিজেই নতুন XID ও বিশাল ডিস্ক স্পেস চায়।", "Rewrites the entire table under an exclusive lock.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: Non-superuser নয়, superuser `VACUUM`", "Step 1: Superuser `VACUUM` Advances Catalogs"), explain: t("সাধারণ ইউজার সিস্টেম ক্যাটালগ ভ্যাকুয়াম করতে পারে না — তাই `datfrozenxid` বাড়ে না।", "Only superuser can vacuum system catalogs to advance `datfrozenxid`."), lang: "sql", code: `SET vacuum_cost_delay = 0;\nVACUUM (VERBOSE) pg_catalog.pg_class;`, output: `Catalogs frozen & datfrozenxid advances!`, breakdown: [t("আগে ব্লকার সরিয়ে নিলেই দ্রুত ফ্রিজে পৌঁছে যায়।", "Run after clearing stale slots and prepared transactions.")] }],
      traps: [{ title: t("Stale Logical Replication Slot = Disk Full PANIC!", "Abandoned Replication Slot Keeps `pg_wal` Forever"), severity: "crash", lang: "sql", incorrectCode: `-- Subscriber crashed 3 weeks ago; slot stayed active=false!`, errorOutput: `pg_wal fills 100% disk -> Postgres PANIC shutdown!`, correctCode: `SELECT pg_drop_replication_slot('dead_sub');  -- Guard with max_slot_wal_keep_size!`, explanation: t("`max_slot_wal_keep_size` সেট রাখো যেন মৃত সাবস্ক্রাইবার কখনো প্রাইমারির ডিস্ক না ভরে!", "Cap retained WAL per slot in production.") }],
      advancedDive: { heading: t("সিনিয়র → Fellow (`L5–L9+`): Prioritization ও `pg_signal_autovacuum_worker`", "Senior → Fellow (`L5–L9+`): PG 18/19 Ops"), intro: t("টারাবাইট ফ্লিট পরিচালনা:", "Enterprise vacuum engineering:"), blocks: [{ title: t("`L7–L9+` · PG 19 `pg_stat_autovacuum_scores` & Parallel Workers", "`L7–L9+` · Priority Scoring & Parallel Index Vacuum"), body: t("পুরোনো `pg_class` ক্রমের বদলে PG 19 `autovacuum_*_score_weight` দিয়ে জরুরি টেবিল আগে ভ্যাকুয়াম করে; `autovacuum_parallel_workers` দিয়ে বিশাল ইনডেক্স প্যারালালে পরিষ্কার করে।", "Eliminates head-of-line vacuum starvation across thousands of tables.") }], checklist: [t("`age(datfrozenxid)` ও MXID অ্যালার্ট?", "Alerting on XID & MXID age?"), t("`max_slot_wal_keep_size` সেট?", "WAL slot retention capped?"), t("Partitioned parent-এ scheduled `ANALYZE`?", "Scheduled `ANALYZE` on parents?"), t("`REPACK (CONCURRENTLY)` ব্যবহার?", "Online bloat reclamation plan?")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Spot Dead Slots", "Mini Challenge: Find Inactive Replication Slots"), prompt: t("যেসব replication slot নিষ্ক্রিয় (`active = false`) এবং WAL ধরে রেখেছে, সেগুলো দেখানোর SQL লেখো।", "Query inactive replication slots ordered by retained XID age."), hint: t("`pg_replication_slots` থেকে `WHERE NOT active`।", "Inspect `age(xmin)` and `pg_wal_lsn_diff`."), lang: "sql", sampleSolution: `SELECT slot_name, slot_type, age(xmin), age(catalog_xmin),
       pg_wal_lsn_diff(pg_current_wal_lsn(), restart_lsn) AS lag_bytes
FROM pg_replication_slots WHERE NOT active ORDER BY lag_bytes DESC;` },
      nextBridge: { text: t("ভ্যাকুয়াম ও ব্লট নিয়ন্ত্রণে! এবার শেষ অধ্যায়: **PgBouncer Pooling Matrix, Patroni 5.0 HA/Watchdog, PITR, PG 19 `WAIT`, ও Zero-Downtime DDL!**", "Final PG chapter: **PgBouncer compatibility, Patroni 5.0 HA/watchdog, PITR timelines, PG 19 `WAIT` & Zero-Downtime DDL**."), nextSlug: "pg-pgbouncer-patroni-pitr-zero-downtime", nextTitle: t("PgBouncer, Patroni HA & PITR", "PgBouncer, Patroni HA & PITR") },
    },
  },

  // =========================================================================
  // 9. pg-pgbouncer-patroni-pitr-zero-downtime
  // =========================================================================
  {
    slug: "pg-pgbouncer-patroni-pitr-zero-downtime",
    stageId: 11,
    order: 1104,
    codeMode: "postgres-dba",
    tradeoffColumns: ["PgBouncer Modes", "Patroni 5.0 HA", "PITR / Zero-Downtime DDL"],
    title: t(
      "প্রোডাকশন HA ও রিকভারি: PgBouncer, Patroni 5.0 (Watchdog/Failsafe), PITR, PG 19 `WAIT` ও Zero-Downtime DDL",
      "Production Postgres HA & Recovery: PgBouncer, Patroni 5.0, PITR Timelines, PG 19 `WAIT` & Zero-Downtime DDL",
    ),
    shortTitle: t("PgBouncer, Patroni & PITR", "PgBouncer, Patroni & PITR"),
    summary: t(
      "হাজারো কানেকশন, সার্ভার ক্র্যাশ ও ভুল `DROP TABLE` — সব সামলানোর পূর্ণ প্লেবুক! অফিসিয়াল **PgBouncer** কম্প্যাটিবিলিটি ম্যাট্রিক্স (`protocol-level prepared` YES with `max_prepared_statements > 0`, `SQL PREPARE` NO, `NOTIFY` YES vs `LISTEN` NO), **Patroni 5.0** (`loop_wait + 2*retry_timeout <= ttl`, **`watchdog.safety_margin: -1`**, **`failsafe_mode`**, **`use_pg_rewind`**), **PITR** (`recovery.signal` বনাম `standby.signal`, timelines, `pg_combinebackup`, `archive_command` PANIC), **PG 19 `WAIT`**, **PG 18 `oauth`**, ও **lock-safe DDL**!",
      "Official production HA & recovery: **PgBouncer** pooling matrix, **Patroni 5.0** timing invariant, watchdog fencing (`safety_margin: -1`), `failsafe_mode`, **PITR** (`recovery.signal` vs `standby.signal`, timelines, `pg_combinebackup`), **PG 19 `WAIT`** standby read-your-writes, **PG 18 `oauth`**, and **zero-downtime DDL**.",
    ),
    readMinutes: 32,
    difficulty: "Advanced",
    prerequisites: ["pg-autovacuum-bloat-xid-mxid"],
    whyItMatters: t(
      "ব্যাকআপ কখনো টেস্ট না করা আর ব্যাকআপ না থাকা সমান! আর PgBouncer `transaction` পুলে ভুলে `LISTEN` বা `SET` ব্যবহার করলে নীরবে সেশন ক্রস-পলিউশন ঘটে; আবার ভুল Patroni TTL/Watchdog সেটআপে নেটওয়ার্ক ফ্ল্যাপেই Split-Brain ডেটা লস হয়!",
      "Untested backups fail when you need them most. Using `SET`/`LISTEN` under PgBouncer transaction pooling leaks state across users, and misconfigured Patroni TTL/watchdog invites split-brain corruption.",
    ),
    mentalModel: {
      heading: t("কানেকশন দারোয়ান (PgBouncer), রেফারি (Patroni+etcd), ও টাইম-মেশিন (PITR)!", "Pooler (PgBouncer), Referee (Patroni + etcd) & Time Machine (PITR)"),
      paragraphs: [
        t(
          "**`L0–L2` Absolute Zero:** PostgreSQL প্রতিটি কানেকশনের জন্য একটি আলাদা প্রসেস বানায় — ৫,০০০ কানেকশন মানে RAM শেষ! **PgBouncer** মাত্র ৫০টি আসল DB কানেকশনের ওপর ৫,০০০ অ্যাপ কানেকশন চালায় (`~2 kB`/কানেকশন!)। **Patroni** (সাথে ৩-ডোমেইন **etcd/Consul** রেফারি) মূল সার্ভার মরলে অটোমেটিক standby-কে লিডার বানায়। আর **PITR** (`pg_basebackup` + WAL আর্কাইভ) দিয়ে তুমি ভুল `DROP TABLE`-এর ঠিক ১ সেকেন্ড আগে ফিরে যেতে পারো!",
          "**`L0–L2` Absolute Zero:** Postgres forks a process per connection; **PgBouncer** multiplexes thousands onto dozens (~2 kB/client). **Patroni + etcd** automates leader failover safely, and **PITR** replays WAL to restore any exact second after your base backup.",
        ),
        t(
          "**Patroni 5.0-এর গাণিতিক নিয়ম:** `loop_wait` (`10s`) + `2 * retry_timeout` (`20s`) **<= `ttl` (`30s`)** হতেই হবে! আর `SIGSTOP`/VM pause-এ split-brain ঠেকাতে **Linux watchdog (`softdog`, `watchdog.safety_margin: -1` → `ttl // 2`)** চালু রাখো।",
          "**Patroni 5.0 Invariant:** Always keep `loop_wait + 2 * retry_timeout <= ttl` and enable `/dev/watchdog` (`safety_margin: -1`) to fence paused primaries before TTL expires.",
        ),
      ],
      analogy: t("`standby.signal` ও `recovery.signal` দুটোই যদি থাকে, **`standby.signal` সবসময় জেতে** — আর `archive_command` যদি বারবার fail করে, `pg_wal/` ভরে পুরো সার্ভার **PANIC** করে বন্ধ হয়ে যাবে!", "If both signal files exist, `standby.signal` wins. Failing `archive_command` retains WAL until disk fills and Postgres PANICs."),
    },
    predictPuzzle: {
      prompt: t(
        "তুমি PgBouncer **Transaction Pooling** চালু করলে — হঠাৎ ইউজাররা অভিযোগ করলো যে মাঝে মাঝে `LISTEN` কাজ করছে না, `WITH HOLD` কার্সর ক্র্যাশ করছে, কিন্তু `NOTIFY` ঠিকই কাজ করছে! কেন?",
        "After enabling PgBouncer **Transaction Pooling**, `LISTEN` and `WITH HOLD` cursors break—yet `NOTIFY` still works! Why?",
      ),
      answer: t(
        "`pgbouncer.org/features.html` অনুযায়ী Transaction Pooling-এ ট্রানজ্যাকশন শেষেই সার্ভার কানেকশন ফেরত যায়! তাই সেশন-লেভেলের `SET`/`RESET`, `LISTEN`, `WITH HOLD CURSOR`, `SQL PREPARE/DEALLOCATE`, `LOAD` ও session advisory locks **কখনোই কাজ করে না**। *(তবে **protocol-level prepared plans** কাজ করে যদি **`max_prepared_statements > 0`** দাও!)*",
        "Transaction pooling frees the backend after each tx, breaking `SET`, `LISTEN`, `WITH HOLD CURSOR`, SQL `PREPARE`, `LOAD`, and session advisory locks—while `NOTIFY` and protocol-level prepared statements (`max_prepared_statements > 0`) DO work!",
      ),
    },
    visualizerId: "pg-explain-vacuum",
    visualizerIntro: t("উপরের ল্যাবে XID/Autovacuum প্রেশার ও ইনডেক্স প্ল্যান দেখে HA ক্লাস্টারের স্বাস্থ্য নিয়ন্ত্রণ বোঝো।", "Keep replica XID/vacuum lag healthy alongside Patroni failover readiness."),
    codeExample: {
      title: t("Zero-Downtime DDL + PG 19 `WAIT` + PITR Config + PgBouncer/Patroni Rules", "Zero-Downtime DDL, PITR & PG 19 Standby `WAIT`"),
      description: t("অফিসিয়াল PG 19, PgBouncer ও Patroni 5.0 কনফিগারেশন স্নিপেট:", "Verified production snippets across recovery, pooling & HA."),
      sql: {
        code: `-- 1. ZERO-DOWNTIME DDL: NEVER run bare ALTER TABLE on hot tables!
SET lock_timeout = '2s';        -- Fail fast instead of queueing every web query!
SET statement_timeout = '10s';
ALTER TABLE orders ADD COLUMN coupon_code text;  -- Fast metadata-only!

-- Adding NOT NULL safely (expand/contract without blocking writes!):
ALTER TABLE orders ADD CONSTRAINT chk_coupon CHECK (coupon_code IS NOT NULL) NOT VALID;
ALTER TABLE orders VALIDATE CONSTRAINT chk_coupon;  -- ShareUpdateExclusive (allows reads/writes!)

-- 2. PG 19 Standby Read-Your-Writes!
-- On standby after receiving LSN from primary:
WAIT FOR LSN '0/3000148' WITH (timeout '2s');
SELECT * FROM orders WHERE id = '0195...';

-- 3. postgresql.conf PITR essentials (recovery_target_* are mutually exclusive!):
-- wal_level = replica
-- archive_mode = on
-- archive_command = 'pgbackrest --stanza=prod archive-push %p'  # Exit 0 ONLY on success!
-- restore_command = 'pgbackrest --stanza=prod archive-get %f "%p"'  # Nonzero if missing!
-- recovery_target_time = '2026-12-30 14:25:00+06'  # MUST be AFTER pg_backup_stop!
-- recovery_target_action = 'pause'  # Inspect first, then pg_wal_replay_resume()!

-- 4. PG 18+ OAuth auth in pg_hba.conf (MD5 deprecated, RADIUS removed in PG 19!)
-- hostssl all all 10.0.0.0/8 oauth issuer="https://auth.food.test" scope="pg"`,
        note: t("মনে রাখো: `CREATE TABLESPACE` আক্ষরিক absolute path লগ করে — একই হোস্টে রিস্টোর করলে ওভাররাইট ঝুঁকি! আর PG 19-এ `wal_level=replica`-তেই রিস্টার্ট ছাড়া Logical Replication ও sequence replication চলে।", "Mind absolute paths in `CREATE TABLESPACE` WAL records; PG 19 supports toggling logical replication without restart."),
        runCmd: "psql -f safe_ddl.sql",
      },
    },
    keyTakeaways: [
      { title: t("PgBouncer Matrix মুখস্থ নয়, বোঝো!", "Know Transaction Pooling Limits"), detail: t("`SET`/`LISTEN`/`SQL PREPARE`/advisory lock নিষিদ্ধ; কিন্তু `max_prepared_statements > 0` দিলে protocol-level prepared চলে।", "Use session pooling (or direct conn) for `LISTEN` / `advisory locks`.") },
      { title: t("Patroni 5.0 + 3 Failure Domains", "Zero Split-Brain HA"), detail: t("`loop_wait + 2*retry_timeout <= ttl`, `/dev/watchdog` (`safety_margin: -1`), `use_pg_rewind` (`--data-checksums` / `wal_log_hints: on`), এবং ৩টি আলাদা সাইটে etcd quorum!", "Three DCS failure domains + watchdog fencing stop split-brain.") },
      { title: t("PITR ও Zero-Downtime DDL", "Survive Mistakes Safely"), detail: t("`lock_timeout = '2s'`, `NOT VALID` + `VALIDATE`, `pg_combinebackup` (incremental!), এবং `standby.signal` precedence।", "Always test real restores (RPO/RTO drills) and guard every migration with `lock_timeout`.") },
    ],
    tradeoffs: [
      { label: t("PgBouncer মোড", "Pooling"), c: t("Session (সব ফিচার, বেশি RAM)", "Full compatibility"), rust: t("Transaction (~2kB, `SET`/`LISTEN` নয়)", "Best scale, limited state"), csharp: t("Statement (no multi-stmt tx)", "Autocommit only") },
      { label: t("Patroni Sync", "Replication"), c: t("`synchronous_mode: on/quorum`", "Zero loss; write latency"), rust: t("`strict`: নোড মরে গেলে writes block!", "Blocks writes if no sync"), csharp: t("`failsafe_mode: true` (DCS outage)", "REST consensus fallback") },
      { label: t("PG 18/19 নিরাপত্তা", "Security"), c: t("PG 18 `oauth` in `pg_hba.conf`", "Modern token auth"), rust: t("MD5 deprecated warning", "Migrate to `scram-sha-256`"), csharp: t("PG 19 RADIUS removed!", "Insecure UDP dropped") },
    ],
    quiz: [
      { id: "q-pg-ha-1", question: t("Patroni 5.0-এ `loop_wait`, `retry_timeout` ও `ttl`-এর বাধ্যতামূলক গাণিতিক নিয়ম কোনটি?", "What is Patroni 5.0's mandatory timing invariant for leader lease renewal?"), options: [t("`loop_wait + 2 * retry_timeout <= ttl`", "`loop_wait + 2 * retry_timeout <= ttl`"), t("`ttl < loop_wait`", "`ttl < loop_wait`"), t("`retry_timeout == ttl`", "`retry_timeout == ttl`")], correctIndex: 0, explanation: t("`patroni.github.io/latest/yaml_configuration.html` অনুযায়ী এটি মানতে ব্যর্থ হলে অপ্রয়োজনীয় ফেইলওভার ঘটে।", "Ensures leader can retry DCS renewal safely before lease expiry.") },
      { id: "q-pg-ha-2", question: t("PITR রিকভারির সময় ডেটা ডিরেক্টরিতে `recovery.signal` এবং `standby.signal` **দুটোই** থাকলে কোনটি জেতে?", "If both `recovery.signal` and `standby.signal` exist at Postgres startup, which wins?"), options: [t("`standby.signal`", "`standby.signal`"), t("`recovery.signal`", "`recovery.signal`"), t("PostgreSQL টেবিল মুছে ফেলে", "Drops tables")], correctIndex: 0, explanation: t("`runtime-config-wal.html` (§19.5.5) অনুযায়ী দুটোই থাকলে `standby.signal` প্রাধান্য পায়।", "Standby mode takes precedence over targeted archive recovery.") },
      { id: "q-pg-ha-3", question: t("PgBouncer Transaction Pooling-এ নিচের কোন ফিচারটি **কাজ করে**?", "Which feature DOES work under PgBouncer Transaction Pooling (`pgbouncer.org/features.html`)?"), options: [t("`NOTIFY` এবং protocol-level prepared plans (`max_prepared_statements > 0` হলে)", "`NOTIFY` and protocol-level prepared plans (with `max_prepared_statements > 0`)"), t("`LISTEN`", "`LISTEN`"), t("`WITH HOLD CURSOR` ও session advisory lock", "`WITH HOLD CURSOR` & session advisory locks")], correctIndex: 0, explanation: t("`NOTIFY` ও protocol-level prepared কাজ করে, কিন্তু `LISTEN`/`SET`/SQL `PREPARE`/advisory lock কখনো নয়।", "Check the exact PgBouncer feature matrix before migrating ORMs.") },
      { id: "q-pg-ha-4", question: t("বড় প্রোডাকশন টেবিলে `ALTER TABLE` চালানোর সময় অন্য সব `SELECT` আটকে আউটেজ ঠেকাতে কোন সেটিং আগে দেওয়া আবশ্যক?", "Which session setting prevents a blocked `ALTER TABLE` from piling up a fatal lock queue?"), options: [t("`SET lock_timeout = '2s';`", "`SET lock_timeout = '2s';`"), t("`SET work_mem = '1GB';`", "`SET work_mem = '1GB';`"), t("`DISABLE TRIGGER ALL`", "`DISABLE TRIGGER ALL`")], correctIndex: 0, explanation: t("`AccessExclusiveLock` কিউয়ে দাঁড়ালে পেছনের সব রিকোয়েস্ট থেমে যায় — `lock_timeout` সাথে সাথে নিরাপদে fail-fast করে!", "Pair `lock_timeout` with retry loops and `NOT VALID` + `VALIDATE`.") },
      { id: "q-pg-ha-5", question: t("PostgreSQL 19-এ রিড রেপ্লিকা (standby) থেকে নিজের সর্বশেষ রাইট দেখতে (read-your-writes) কোন নতুন কমান্ড এসেছে?", "Which new PostgreSQL 19 command supports read-your-writes directly on a standby?"), options: [t("`WAIT` (যেমন `WAIT FOR LSN ...`)", "`WAIT` (waiting for target LSN replay)"), t("`PAUSE READ`", "`PAUSE READ`"), t("`FORCE PRIMARY`", "`FORCE PRIMARY`")], correctIndex: 0, explanation: t("PG 19 রিলিজ নোটস অনুযায়ী `WAIT` কমান্ড standby-তে নির্দিষ্ট LSN রিপ্লে হওয়া পর্যন্ত অপেক্ষা করে।", "Eliminates stale-read races right after primary commits.") },
    ],
    furtherReading: [
      { title: "PostgreSQL 19 Continuous Archiving & PITR", author: "PostgreSQL Docs", section: t("`archive_command`, `pg_combinebackup`, signals, timelines & tablespace caveats", "`archive_command`, `pg_combinebackup`, signals, timelines & tablespace caveats"), isFree: true, url: "https://www.postgresql.org/docs/current/continuous-archiving.html" },
      { title: "PgBouncer Features Matrix", author: "PgBouncer", section: t("Session vs Transaction vs Statement compatibility", "Session vs Transaction vs Statement compatibility"), isFree: true, url: "https://www.pgbouncer.org/features.html" },
      { title: "Patroni 5.0 HA & Watchdog Docs", author: "Patroni / Zalando", section: t("DCS Quorum, TTL invariant, Watchdog `safety_margin: -1` & `failsafe_mode`", "DCS Quorum, TTL invariant, Watchdog `safety_margin: -1` & `failsafe_mode`"), isFree: true, url: "https://patroni.github.io/latest/watchdog.html" },
    ],
    deepChapter: {
      primer: { title: t("প্রাথমিক পরিভাষা (HA & PITR)", "Pre-Flight Primer (HA & PITR)"), intro: t("৪টি মূল শব্দ:", "Four essentials:"), terms: [{ term: "DCS (etcd/Consul)", meaning: t("Split-brain ঠেকাতে ৩-ডোমেইন কোরাম রেফারি।", "Distributed consensus store owning Patroni's leader lock.") }, { term: "Watchdog (`softdog`)", meaning: t("Patroni হ্যাং/SIGSTOP হলে প্রাইমারি রিবুট করে split-brain থামায়।", "Hardware/kernel deadman switch fencing frozen primaries.") }, { term: "Timeline", meaning: t("প্রতিবার PITR করলে WAL-এর নতুন শাখা (`00000002...`) তৈরি হয়।", "Branch ID preventing recovered WAL from clobbering history.") }, { term: "Expand / Contract", meaning: t("জিরো-ডাউনটাইম স্কিমা বদলের নিরাপদ ধাপ-পদ্ধতি।", "Backwards-compatible multi-step migration pattern.") }] },
      naiveExample: { heading: t("সাধারণ ভুল: ২-নোড etcd + `lock_timeout` ছাড়া `ALTER TABLE`!", "Naive Attempt: Bare `ALTER TABLE` & 2-DC etcd Split"), intro: t("একটি মাইগ্রেশনে পুরো সাইট ডাউন:", "Instant lock-queue outage:"), lang: "sql", code: `-- Production orders table (50M rows), NO lock_timeout!
ALTER TABLE orders ADD CONSTRAINT fk_user FOREIGN KEY (user_id) REFERENCES users(id);`, output: `Blocks behind 1 long query -> queues 1,200 SELECTs -> Pool exhausted -> 504!`, whyItFailed: [t("Bare `FOREIGN KEY` validation দীর্ঘ `ShareRowExclusive`/queue তৈরি করে।", "Always add `NOT VALID` first, then `VALIDATE CONSTRAINT`.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: Safe `NOT VALID` + `VALIDATE CONSTRAINT`", "Step 1: Two-Step Lock-Safe Constraint"), explain: t("তাত্ক্ষণিক মেটাডেটা লক (`NOT VALID`), তারপর রিড/রাইট চালু রেখে ভ্যালিডেশন।", "Validate existing rows asynchronously without blocking traffic."), lang: "sql", code: `SET lock_timeout = '2s';\nALTER TABLE orders ADD CONSTRAINT fk_u FOREIGN KEY (user_id) REFERENCES users(id) NOT VALID;\nALTER TABLE orders VALIDATE CONSTRAINT fk_u;`, output: `Zero write downtime!`, breakdown: [t("`VALIDATE` শুধু `ShareUpdateExclusiveLock` নেয় — CRUD চলেই যায়।", "Allows concurrent SELECT/INSERT/UPDATE/DELETE.")] }],
      traps: [{ title: t("`archive_command` ফেইল করতে থাকলে `pg_wal/` ভরে PANIC!", "Failing `archive_command` Fills Disk & PANICs Postgres"), severity: "crash", lang: "sql", incorrectCode: `-- archive_command = 'cp %p /broken_nfs/%f'  (returns nonzero continuously!)`, errorOutput: `pg_wal reaches 100% disk -> Postgres PANIC shutdown!`, correctCode: `-- Monitor pg_stat_archiver.failed_count + pg_wal size + use pgBackRest/Barman/WAL-G!`, explanation: t("অসফল WAL মুছে ফেলা হয় না — ডিস্ক শেষ হলেই সার্ভার থামে (`continuous-archiving.html`).", "Alert immediately whenever `pg_stat_archiver.failed_count` climbs.") }],
      advancedDive: { heading: t("সিনিয়র → Fellow (`L5–L9+`): Incremental PITR, `use_pg_rewind` ও Multi-Region", "Senior → Fellow (`L5–L9+`): Enterprise DR"), intro: t("টেরাবাইট-স্কেল Postgres আর্কিটেকচার:", "Production fleet excellence:"), blocks: [{ title: t("`L6–L9+` · `pg_combinebackup`, `use_pg_rewind` ও ৩-ডোমেইন কোরাম", "`L6–L9+` · Incremental Backups, Rewind & 3-Site Quorum"), body: t("`pg_basebackup --incremental` ও **`pg_combinebackup`** দিয়ে বিশাল DB-তে দ্রুত ব্যাকআপ; **`use_pg_rewind: true`** চালাতে `initdb --data-checksums` বা `wal_log_hints: on` বাধ্যতামূলক; আর **`failsafe_mode: true`** চালু থাকলে DCS আউটেজে REST peer ACK দিয়ে প্রাইমারি বেঁচে থাকে!", "Combine incremental PITR backups, `wal_log_hints` for `pg_rewind`, Patroni `failsafe_mode`, and 3 failure domains.") }], checklist: [t("`loop_wait + 2*retry_timeout <= ttl`?", "Patroni TTL invariant satisfied?"), t("Watchdog `safety_margin: -1` চালু?", "Watchdog fencing enabled?"), t("PgBouncer ম্যাট্রিক্স যাচাই করা?", "Verified PgBouncer compatibility?"), t("নিয়মিত PITR রিস্টোর ড্রিল হয়?", "Automated RPO/RTO restore drills?")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Safe NOT NULL Migration", "Mini Challenge: Zero-Downtime `NOT NULL`"), prompt: t("`orders.email` কলামে ডাউনটাইম ছাড়াই `NOT NULL` বসাতে safe `CHECK (...) NOT VALID` + `VALIDATE` SQL লেখো।", "Write the 3-line zero-downtime `CHECK IS NOT NULL` migration with `lock_timeout`."), hint: t("`SET lock_timeout = '2s';` দিয়ে শুরু করো।", "Use `NOT VALID` then `VALIDATE CONSTRAINT`."), lang: "sql", sampleSolution: `SET lock_timeout = '2s';
ALTER TABLE orders ADD CONSTRAINT chk_email_nn CHECK (email IS NOT NULL) NOT VALID;
ALTER TABLE orders VALIDATE CONSTRAINT chk_email_nn;` },
      nextBridge: { text: t("অভিনন্দন! **Wave 2 (`devops-cloud-kubernetes` ও `postgresql-internals-dba`)** শেষ — এবার `Replication, Partitioning & Sharding` দিয়ে টেরাবাইট স্কেলে যাও!", "Wave 2 complete! Continue into **Replication, Partitioning & Sharding** next."), nextSlug: "ddia-replication-partitioning-sharding", nextTitle: t("Replication, Partitioning & Sharding", "Replication, Partitioning & Sharding") },
    },
  },
];
