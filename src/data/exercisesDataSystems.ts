import type { ExerciseItem } from "@/types/content";

export const DATA_SYSTEMS_EXERCISES: ExerciseItem[] = [
  // =========================================================================
  // Group 1: Storage & DB Internals (6 exercises, trackId: 4)
  // =========================================================================
  {
    id: "ex-data-1",
    trackId: 4,
    lessonSlug: "db-slotted-pages-btree-splits",
    tier: "Apprentice",
    category: "Storage & DB Internals",
    title: {
      bn: "Slotted Page-এ Row ঠিকানা অক্ষত থাকে কীভাবে?",
      en: "How Slotted Pages Keep Row IDs Stable",
    },
    scenario: {
      bn: "একটি ভ্যারিয়েবল-লেন্থ রো আপডেট বা ডিলিট করে পেজ কম্প্যাক্ট করার সময়ও ইনডেক্সে থাকা `(page_id, slot_id)` পয়েন্টার ভাঙেনি। Slotted Page লেআউটের কোন নকশা এটি সম্ভব করে?",
      en: "After compacting variable-length rows inside a database page, external index references `(page_id, slot_id)` remain valid. Which Slotted Page design detail enables this?",
    },
    options: [
      { bn: "প্রতিটি রো-কে ফিক্সড ৪ KB সাইজ দেওয়া হয়", en: "Every row is padded to a fixed 4 KB size" },
      { bn: "পেজ কম্প্যাক্ট হলেই পুরো B-Tree ইনডেক্স রি-বিল্ড করা হয়", en: "The entire B-Tree index is rebuilt on every compaction" },
      { bn: "Slot array-তে শুধু byte offset আপডেট হয়; রো payload পেজের শেষ থেকে উল্টো দিকে বাড়ে, কিন্তু `slot_id` অপরিবর্তিত থাকে", en: "Only the slot array's byte offset updates while tuple payloads compact from the end of the page, keeping `slot_id` unchanged" },
      { bn: "ডিলিটেড রো ডিস্ক থেকে কখনোই সরানো হয় না", en: "Deleted rows are never moved or reclaimed on disk" },
    ],
    correctIndex: 2,
    explanation: {
      bn: "Slotted Page-এ slot array ইনডাইরেকশন দেয়: slot নম্বর (`slot_id`) স্থির থাকে, আর ভেতরের byte offset বদলে ডেটা পেজের শেষ প্রান্তের দিকে গুছিয়ে নেওয়া যায় — ফলে বাইরে থাকা সব ইনডেক্স পয়েন্টার নিরাপদ থাকে।",
      en: "The slot array adds indirection: `slot_id` stays fixed while the engine rewrites only the slot's internal offset during compaction, sparing every external index pointer.",
    },
    xp: 20,
  },
  {
    id: "ex-data-2",
    trackId: 4,
    lessonSlug: "db-slotted-pages-btree-splits",
    tier: "Practitioner",
    category: "Storage & DB Internals",
    mysteryHint: {
      bn: "একটি অর্ডার টেবিলে Primary Key `UUIDv4` করার পর থেকেই ইনসার্ট স্পিড ৩x পড়ে গেছে, আর `pg_stat_io` দেখাচ্ছে B-Tree লিফ পেজগুলো গড়ে মাত্র ৫২% ভরা!",
      en: "After switching an orders table's primary key to random `UUIDv4`, insert throughput dropped 3x and B-Tree leaf pages average only 52% fill!",
    },
    title: {
      bn: "র‍্যান্ডম UUIDv4 B-Tree পেজ স্প্লিট ট্রায়াজ!",
      en: "Triage Random UUIDv4 B-Tree Splits",
    },
    scenario: {
      bn: "সমান রো সংখ্যা থাকা সত্ত্বেও `BIGSERIAL` / `UUIDv7`-এর তুলনায় র‍্যান্ডম `UUIDv4` প্রাইমারি কি কেন প্রচুর Write Amplification ও পেজ ব্লোট ঘটাচ্ছে?",
      en: "Why does random `UUIDv4` cause far worse write amplification and page bloat than monotonic `BIGSERIAL` or `UUIDv7` keys?",
    },
    options: [
      { bn: "র‍্যান্ডম কি প্রতিটি ইনসার্টকে ভিন্ন ভিন্ন B-Tree লিফ পেজে ছড়িয়ে দেয় — ফলে ক্যাশ মিস ও মাঝখান থেকে বারবার পেজ স্প্লিট (৫০% খালি) হয়", en: "Random keys scatter inserts across cold leaf pages, causing buffer-pool misses and constant mid-page splits (~50% fill)" },
      { bn: "`UUIDv4` ডিস্কে স্ট্রিং হিসেবে এনক্রিপ্ট হয় বলে ধীর", en: "`UUIDv4` is automatically encrypted on disk before indexing" },
      { bn: "B-Tree শুধু পূর্ণসংখ্যা কী সাপোর্ট করে, ১২৮-বিট কী নয়", en: "B-Trees only support integer keys and scan linearly on 128-bit keys" },
      { bn: "`UUIDv4` দিলে ডেটাবেস স্বয়ংক্রিয়ভাবে WAL বন্ধ করে দেয়", en: "`UUIDv4` disables WAL batching inside storage engines" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "র‍্যান্ডম কী হলে নতুন রো B-Tree-এর ডান প্রান্তে না বসে যেকোনো পুরনো পেজের মাঝখানে ঢোকে। পেজ পূর্ণ থাকলে অর্ধেক ডেটা সরিয়ে নতুন পেজ স্প্লিট করতে হয় এবং হট ক্যাশ থেকে বের হয়ে র‍্যান্ডম ডিস্ক I/O বেড়ে যায়। সময়-সাজানো `UUIDv7` বা `BIGSERIAL` এই সমস্যা দূর করে।",
      en: "Random keys force inserts into arbitrary cold pages, triggering mid-page splits and random buffer churn. Time-ordered keys (`UUIDv7`, `BIGSERIAL`) append sequentially at the rightmost leaf, preserving locality and high fill factor.",
    },
    xp: 40,
  },
  {
    id: "ex-data-3",
    trackId: 4,
    lessonSlug: "db-wal-recovery-aries-compaction",
    tier: "Practitioner",
    category: "Storage & DB Internals",
    mysteryHint: {
      bn: "সার্ভারে হঠাৎ পাওয়ার চলে যাওয়ার পর রিস্টার্ট হতেই একটি কমিট হওয়া পেমেন্ট রো হারিয়ে গেল — অথচ ক্লায়েন্ট ২ মিনিট আগেই `200 OK` পেয়েছিল!",
      en: "After a sudden power loss and reboot, a committed payment row vanished even though the client received `200 OK` two minutes earlier!",
    },
    title: {
      bn: "ক্র্যাশে কমিট হওয়া ট্রানজ্যাকশন গায়েব!",
      en: "Diagnose a Lost Committed Transaction",
    },
    scenario: {
      bn: "নিচের স্টোরেজ ইঞ্জিন কনফিগটি দেখো। Steal/No-Force পলিসি ব্যবহার করা সত্ত্বেও কমিট হওয়া রো হারিয়ে যাওয়ার আসল কারণ কোনটি?",
      en: "Review the storage engine commit path below. Under a Steal/No-Force buffer policy, why was the committed row lost on crash?",
    },
    codeLang: "text",
    codeSnippet: `COMMIT(tx42):
  1. apply dirty edit in RAM buffer pool
  2. buffer WAL record in OS page cache (no fsync!)
  3. return OK to client
  // background checkpoint flushes data page 5s later`,
    options: [
      { bn: "B-Tree পেজ সাইজ ১৬ KB না হয়ে ৮ KB ছিল", en: "The B-Tree page size was 8 KB instead of 16 KB" },
      { bn: "অপ্রয়োজনীয় Index থাকার কারণে ডেটা ডুপ্লিকেট হয়েছিল", en: "An extra secondary index shadowed the row" },
      { bn: "Steal পলিসিতে রিস্টার্টের সময় Undo কখনো চালানো উচিত নয়", en: "Steal policy forbids running Undo during crash recovery" },
      { bn: "WAL রেকর্ড `fsync()` করে ডিস্কে নিরাপদ করার আগেই ক্লায়েন্টকে `OK` দেওয়া হয়েছিল — OS ক্যাশ হারিয়ে গেছে", en: "The WAL record was not `fsync`-ed to durable storage before acknowledging `COMMIT`, so OS page cache dropped it" },
    ],
    correctIndex: 3,
    explanation: {
      bn: "Write-Ahead Logging (WAL)-এর অলঙ্ঘনীয় নিয়ম হলো: কমিট সফল বলার আগে এবং কোনো ডার্টি ডেটা পেজ ডিস্কে লেখার আগে সংশ্লিষ্ট WAL রেকর্ড অবশ্যই `fsync()` দিয়ে স্থায়ী ডিস্কে নামাতে হবে। তা না হলে No-Force পলিসিতে Redo করার কোনো প্রমাণই থাকে না!",
      en: "WAL requires flushing the commit log record via `fsync()` before returning `OK` (and before flushing dirty pages). Without durable WAL bytes, recovery has nothing to Redo after a power cut.",
    },
    xp: 40,
  },
  {
    id: "ex-data-4",
    trackId: 4,
    lessonSlug: "db-wal-recovery-aries-compaction",
    tier: "Expert",
    category: "Storage & DB Internals",
    title: {
      bn: "ARIES রিকভারির ৩ ধাপ ও CLR-এর ভূমিকা",
      en: "ARIES 3-Phase Recovery & CLRs",
    },
    scenario: {
      bn: "ARIES রিকভারি অ্যালগরিদমে Analysis, Redo এবং Undo — এই ৩ ধাপে ক্র্যাশের সময় চলমান আনকমিটেড ট্রানজ্যাকশন রোলব্যাক করার সময় `Compensation Log Record (CLR)` কেন লেখা হয়?",
      en: "In ARIES recovery (Analysis → Redo → Undo), why does the engine append Compensation Log Records (CLRs) while undoing uncommitted loser transactions?",
    },
    options: [
      { bn: "ডেটাবেস টেবিল স্বয়ংক্রিয়ভাবে শূন্য থেকে কম্প্যাক্ট করার জন্য", en: "To compact secondary indexes immediately during boot" },
      { bn: "Undo চলাকালেই যদি আবার ক্র্যাশ হয়, তবে একই Undo বারবার না করে নির্ভুলভাবে (idempotent) পরের ধাপ থেকে এগিয়ে যাওয়ার জন্য", en: "So a crash during Undo stays idempotent — Redo repeats history cleanly and `undoNextLSN` skips already-undone actions" },
      { bn: "Redo ধাপে কমিট হওয়া ট্রানজ্যাকশন মুছে ফেলার জন্য", en: "To erase committed transactions during the Redo phase" },
      { bn: "রেপ্লিকেশন ল্যাগ কমানোর জন্য ফলোয়ারকে CLR পাঠানো হয়", en: "To compress WAL segments before sending them to followers" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "ARIES 'Repeating History' নীতি মানে। Undo-র প্রতিটি ধাপ একটি CLR হিসেবে `undoNextLSN` সহ লগে লেখা হয়। ফলে রিকভারির মাঝপথে দ্বিতীয়বার বিদ্যুৎ চলে গেলেও Undo লুপে আটকে যায় না বা ভুলভাবে ডাবল রোলব্যাক করে না।",
      en: "ARIES logs each undo action as a CLR pointing to `undoNextLSN`. Even repeated crashes during recovery converge cleanly without re-undoing finished work.",
    },
    xp: 55,
  },
  {
    id: "ex-data-5",
    trackId: 4,
    lessonSlug: "btree-vs-lsm-wal",
    tier: "Practitioner",
    category: "Storage & DB Internals",
    mysteryHint: {
      bn: "একটি RocksDB সার্ভিসে রাইট চলছে দারুণ, কিন্তু অজানা `user_id` (যেটা ডেটাবেসে নেই) সার্চ করলেই p99 রিড ল্যাটেন্সি ১ ms থেকে লাফিয়ে ৪৫ ms হয়ে যাচ্ছে!",
      en: "A RocksDB service handles writes effortlessly, yet lookups for nonexistent keys spike p99 read latency from 1 ms to 45 ms!",
    },
    title: {
      bn: "অজানা কী লুকআপে LSM রিড স্পাইক!",
      en: "Triage LSM Read Spikes on Missing Keys",
    },
    scenario: {
      bn: "একটি কী ডেটাবেসে আদৌ নেই—তবুও LSM-Tree-কে প্রতিবার প্রায় সব লেভেলের SSTable ডিস্ক থেকে খুঁজতে হচ্ছে কেন, এবং কোন স্ট্রাকচার এই I/O বন্ধ করে?",
      en: "Why is the LSM-Tree scanning almost every SSTable level for nonexistent keys, and which compact structure eliminates those wasted disk reads?",
    },
    options: [
      { bn: "B-Tree ফ্র্যাগমেন্টেশন — প্রতিদিন `VACUUM FULL` চালাও", en: "B-Tree fragmentation — run `VACUUM FULL` nightly" },
      { bn: "WAL রোটেশন — চেকপয়েন্ট সাইজ দ্বিগুণ করো", en: "WAL rotation — double the checkpoint interval" },
      { bn: "Bloom Filter অনুপস্থিত বা অতিরিক্ত ছোট — সঠিক Bloom Filter থাকলে 'Definitely NOT in this SSTable' বলে সাথে সাথে ডিস্ক স্কিপ করে", en: "Missing/undersized Bloom filters — a Bloom filter proves a key is definitely absent and skips reading the SSTable" },
      { bn: "সিকিউরিটি এনক্রিপশন — TLS 1.3 চালু করো", en: "Missing TLS encryption on SSTable reads" },
    ],
    correctIndex: 2,
    explanation: {
      bn: "LSM-Tree-এ নতুন ও পুরনো বহু SSTable থাকে। কোনো কী না থাকলে সবগুলো পড়তে গেলে Read Amplification ভয়াবহ হয়! প্রতি SSTable-এর সঙ্গে Bloom Filter রাখলে false negative শূন্য হওয়ায় অনুপস্থিত কী প্রায় শূন্য ডিস্ক I/O-তেই রিটার্ন করা যায়।",
      en: "Bloom filters have zero false negatives: if the filter says 'not present', the engine safely skips that SSTable entirely, slashing wasted read amplification on missing keys.",
    },
    xp: 35,
  },
  {
    id: "ex-data-6",
    trackId: 4,
    lessonSlug: "ddia-data-models-encoding-evolution",
    tier: "Apprentice",
    category: "Storage & DB Internals",
    title: {
      bn: "Protobuf স্কিমা ইভোলিউশনে ফিল্ড ট্যাগ ট্র্যাপ",
      en: "Protobuf Field Tag Evolution Trap",
    },
    scenario: {
      bn: "রোলিং ডিপ্লয়ের সময় পুরনো সার্ভারগুলো এখনো `tag 3 = email` পড়ছে। একজন ডেভেলপার `email` মুছে দিয়ে `tag 3 = phone_number` করে দিলে কী ঘটবে?",
      en: "During a rolling deploy, older nodes still read `tag 3 = email`. If a developer removes `email` and reuses `tag 3` for `phone_number`, what breaks?",
    },
    options: [
      { bn: "পুরনো ও নতুন নোড একই বাইনারি ট্যাগকে ভিন্ন অর্থ ধরে ডেটা নষ্ট করবে (wire corruption) — পুরনো ট্যাগ `reserved` রেখে নতুন ট্যাগ নম্বর ব্যবহার করতে হবে", en: "Silent wire corruption across old and new nodes because Protobuf identifies fields by tag number, not name — mark tag 3 `reserved` and allocate a new tag" },
      { bn: "Protobuf নিজেই ফিল্ডের নাম মিলিয়ে অটোমেটিক কনভার্ট করে নেবে", en: "Protobuf matches field names on the wire and auto-migrates them" },
      { bn: "কোনো সমস্যা হবে না, শুধু JSON বড় হবে", en: "Nothing breaks; only JSON payload size increases slightly" },
      { bn: "TCP কানেকশন স্বয়ংক্রিয়ভাবে `404` রিটার্ন করবে", en: "TCP automatically responds with HTTP `404`" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "Protobuf/Thrift-এর বাইনারি ফরম্যাটে ফিল্ডের নাম নয়, শুধু তার numeric tag পাঠানো হয়। তাই কখনোই পুরনো ট্যাগ পুনর্ব্যবহার করা যাবে না; `reserved 3;` দিয়ে লক করে নতুন ফিল্ডে নতুন ট্যাগ (`4`) দিতে হয়।",
      en: "Binary formats like Protobuf encode numeric field tags, not field names. Reusing a retired tag corrupts mixed-version traffic; always mark removed tags `reserved`.",
    },
    xp: 25,
  },

  // =========================================================================
  // Group 2: Transactions & Replication (6 exercises, trackId: 4)
  // =========================================================================
  {
    id: "ex-data-7",
    trackId: 4,
    lessonSlug: "ddia-transactions-mvcc-isolation",
    tier: "Apprentice",
    category: "Transactions & Replication",
    title: {
      bn: "MVCC-তে রিডার ও রাইটার একে অপরকে ব্লক করে না কেন?",
      en: "Why Readers Never Block Writers in MVCC",
    },
    scenario: {
      bn: "একটি দীর্ঘ অ্যানালিটিক্যাল `SELECT` কুয়েরি চলাকালীনও ইউজাররা নির্বিঘ্নে সেই একই টেবিলে `UPDATE` করতে পারছে। PostgreSQL/InnoDB-এর MVCC এটি কীভাবে সম্ভব করে?",
      en: "Users keep running `UPDATE` smoothly while a long analytical `SELECT` scans the same rows. How does MVCC achieve this?",
    },
    options: [
      { bn: "`SELECT` কুয়েরিটি সব সময় আনকমিটেড ডার্টি ডেটা পড়ে", en: "`SELECT` simply reads uncommitted dirty bytes in place" },
      { bn: "প্রতিটি `UPDATE`-এ পুরো টেবিলের নতুন ফাইল কপি বানানো হয়", en: "Every `UPDATE` clones the entire table file on disk" },
      { bn: "ডেটাবেস সব রাইট Redis ক্যাশে জমিয়ে রেখে পরে লেখে", en: "Writes are queued in Redis until every `SELECT` ends" },
      { bn: "একই রো-এর একাধিক ভার্সন রাখা হয়, এবং প্রতিটি রিড ট্রানজ্যাকশন তার স্ন্যাপশট অনুযায়ী বৈধ ভার্সনটি (`xmin`/`xmax` বা tx ID) পড়ে", en: "Multiple versions of each row coexist in a version chain, and readers view only versions visible to their snapshot timestamp/tx ID" },
    ],
    correctIndex: 3,
    explanation: {
      bn: "MVCC (Multi-Version Concurrency Control) পুরনো ভার্সন সঙ্গে সঙ্গে ওভাররাইট না করে ভার্সন চেইনে রাখে। ফলে 'readers never block writers, writers never block readers' নীতিতে উচ্চ কনকারেন্সি পাওয়া যায়।",
      en: "MVCC retains prior row versions so each transaction reads a consistent point-in-time snapshot without taking blocking read locks against concurrent writers.",
    },
    xp: 20,
  },
  {
    id: "ex-data-8",
    trackId: 4,
    lessonSlug: "ddia-transactions-mvcc-isolation",
    tier: "Practitioner",
    category: "Transactions & Replication",
    mysteryHint: {
      bn: "হাসপাতালের অন-কল নিয়ম: প্রতি শিফটে অন্তত ১ জন ডাক্তার থাকতেই হবে। Snapshot Isolation থাকা সত্ত্বেও দুজন ডাক্তার একই মুহূর্তে লিভ নিতে গিয়ে শিফটে ০ জন ডাক্তার রেখে ফেলল!",
      en: "Hospital rule: at least 1 doctor must stay on call. Under Snapshot Isolation, both doctors clicked 'step down' simultaneously — leaving 0 doctors on call!",
    },
    title: {
      bn: "Write Skew অ্যানোমালি ডিবাগ করো!",
      en: "Triage a Snapshot Isolation Write Skew Bug",
    },
    scenario: {
      bn: "নিচের দুটি কনকারেন্ট ট্রানজ্যাকশনই Snapshot Isolation-এ কমিট হয়ে গেল! কোন অ্যানোমালি ঘটেছে এবং নিরাপদ ফিক্স কী?",
      en: "Both concurrent transactions commit cleanly under Snapshot Isolation, violating the invariant! What happened and how do you fix it?",
    },
    codeLang: "text",
    codeSnippet: `T1 (Alice): SELECT count(*) FROM doctors WHERE on_call = true; // sees 2
T2 (Bob):   SELECT count(*) FROM doctors WHERE on_call = true; // sees 2
T1:         UPDATE doctors SET on_call = false WHERE id = 'alice'; COMMIT;
T2:         UPDATE doctors SET on_call = false WHERE id = 'bob';   COMMIT;
// Result: 0 doctors on call!`,
    options: [
      { bn: "Dirty Read — `READ UNCOMMITTED` চালু করো", en: "Dirty Read — switch to `READ UNCOMMITTED`" },
      { bn: "Write Skew — আলাদা রো আপডেট হওয়ায় SI কনফ্লিক্ট ধরেনি! ফিক্স: `SELECT ... FOR UPDATE`, SSI (`SERIALIZABLE`), বা লক-রো কনস্ট্রেইন্ট", en: "Write Skew — disjoint row updates bypassed SI write-conflict checks! Fix with `SELECT ... FOR UPDATE`, `SERIALIZABLE` (SSI), or a materialized lock row" },
      { bn: "Replication Lag — ফলোয়ার বাড়িয়ে দাও", en: "Replication Lag — add two more read replicas" },
      { bn: "Deadlock — কানেকশন পুল সাইজ ১০x করো", en: "Deadlock — raise connection pool size by 10x" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "Snapshot Isolation কেবল তখনই কনফ্লিক্ট ধরে যখন দুটি ট্রানজ্যাকশন *একই রো* আপডেট করে। Write Skew-তে তারা একই শর্ত পড়ে *আলাদা রো* বদলায়। `FOR UPDATE` লক অথবা true `SERIALIZABLE` (SSI) ব্যবহার করলেই এটি আটকানো যায়।",
      en: "Snapshot Isolation only detects write-write conflicts on the same row. Write Skew occurs when transactions check a shared precondition and modify disjoint rows — requiring `FOR UPDATE`, `SERIALIZABLE` (SSI), or explicit locking rows.",
    },
    xp: 45,
  },
  {
    id: "ex-data-9",
    trackId: 4,
    lessonSlug: "ddia-transactions-mvcc-isolation",
    tier: "Expert",
    category: "Transactions & Replication",
    title: {
      bn: "SSI কীভাবে 2PL-এর মতো রিড ব্লক না করে সিরিয়ালাইজেবিলিটি দেয়?",
      en: "How SSI Achieves Serializability Without 2PL Blocking",
    },
    scenario: {
      bn: "Two-Phase Locking (2PL)-এর বদলে PostgreSQL-এর Serializable Snapshot Isolation (SSI) কীভাবে কনকারেন্ট রিড চালু রেখেও Write Skew আটকায়?",
      en: "Compared to Two-Phase Locking (2PL), how does PostgreSQL's Serializable Snapshot Isolation (SSI) prevent Write Skew without blocking readers?",
    },
    options: [
      { bn: "সব ট্রানজ্যাকশনকে একক গ্লোবাল থ্রেডে সিরিয়ালি চালিয়ে", en: "By executing every transaction sequentially on a single thread" },
      { bn: "রাইটের আগেই পুরো টেবিলে `LOCK TABLE EXCLUSIVE` নিয়ে", en: "By acquiring an exclusive table lock before every read" },
      { bn: "অপ্টিমিস্টিকভাবে MVCC স্ন্যাপশটে চালিয়ে `SIREAD`/rw-antidependency ট্র্যাক করে — বিপজ্জনক সাইকেল মিললে কমিটের সময় একটিকে abort করে রিট্রাই করায়", en: "It runs optimistically on MVCC snapshots while tracking `SIREAD` rw-antidependencies, aborting one transaction only when a dangerous serialization cycle forms" },
      { bn: "ডেটাবেসের বদলে ক্লায়েন্ট ব্রাউজারে কনস্ট্রেইন্ট চেক করে", en: "By delegating invariant checks to the client browser" },
    ],
    correctIndex: 2,
    explanation: {
      bn: "SSI পেসিমিস্টিক লকের বদলে অপ্টিমিস্টিক পদ্ধতি নেয়: পড়ার সময় কাউকে আটকায় না, শুধু কে কোন পুরনো ভার্সন পড়েছে তা হালকা মেটাডেটায় (`SIREAD`) নজর রাখে। সিরিয়াল অর্ডারে অসঙ্গতি দেখা দিলেই একটিকে রোলব্যাক করে (`40001`), অ্যাপ তা রিট্রাই করে।",
      en: "SSI never blocks readers with locks; it watches for dangerous rw-antidependency structures using lightweight `SIREAD` locks and aborts (`40001`) only when serializability would actually break.",
    },
    xp: 55,
  },
  {
    id: "ex-data-10",
    trackId: 4,
    lessonSlug: "ddia-replication-partitioning-sharding",
    tier: "Apprentice",
    category: "Transactions & Replication",
    mysteryHint: {
      bn: "ইউজার নতুন একটি কমেন্ট পোস্ট করার পর পেজ রিলোড দিল — আর তার নিজের কমেন্টটাই গায়েব! ৫ সেকেন্ড পর আবার রিলোড দিতেই ফেরত এল!",
      en: "A user posts a comment, refreshes immediately, and their comment disappears — then magically reappears 5 seconds later!",
    },
    title: {
      bn: "পোস্ট করেই নিজের কমেন্ট গায়েব!",
      en: "Triage a Missing Post-After-Refresh Comment",
    },
    scenario: {
      bn: "সিস্টেমে রাইট যায় Leader DB-তে এবং রিড যায় Async Read Replica-তে। কোন কনসিস্টেন্সি গ্যারান্টি ভেঙেছে এবং প্র্যাকটিক্যাল সমাধান কী?",
      en: "Writes hit the Leader DB while reads route to async Read Replicas. Which consistency guarantee broke, and what is the practical fix?",
    },
    options: [
      { bn: "**Read-Your-Writes** ভেঙেছে — ইউজার নিজের কিছুক্ষণ আগের রাইট (বা timestamp/LSN পর্যন্ত) সরাসরি লিডার থেকে বা আপ-টু-ডেট রেপ্লিকা থেকে পড়বে", en: "**Read-Your-Writes** consistency broke — route the author's own recent reads (or reads requiring >= write LSN) to the leader or caught-up replica" },
      { bn: "Linearizability কখনো রেপ্লিকায় দরকার নেই, ব্রাউজার ক্যাশ মুছে দাও", en: "Browser cache corruption — force users to clear cookies" },
      { bn: "LSM compaction ভুল হয়েছে, B-Tree-তে যাও", en: "LSM compaction lag — switch every table to CSV" },
      { bn: "Consistent Hashing ভাঙার কারণে কমেন্ট ডিলিট হয়ে গেছে", en: "Consistent hashing deleted the row permanently" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "অ্যাসিংক্রোনাস রেপ্লিকেশনে ফলোয়ার কয়েক মিলিসেকেন্ড থেকে সেকেন্ড পিছিয়ে থাকতে পারে। ইউজারের নিজের এডিট করা ডেটা (বা `last_write_ts`-এর পরের নির্দিষ্ট সময়) লিডার থেকে পড়লেই Read-Your-Writes নিশ্চিত হয়।",
      en: "Async replication lag causes a user's immediate refresh to hit a stale follower. Pinning the author's reads briefly to the leader (or comparing LSN watermarks) restores Read-Your-Writes.",
    },
    xp: 25,
  },
  {
    id: "ex-data-11",
    trackId: 4,
    lessonSlug: "ddia-replication-partitioning-sharding",
    tier: "Practitioner",
    category: "Transactions & Replication",
    title: {
      bn: "Dynamo Quorum শর্ত (`W + R > N`) যাচাই",
      en: "Verify a Dynamo Quorum Configuration",
    },
    scenario: {
      bn: "একটি লিডারলেস Dynamo-স্টাইল স্টোরে `N = 5` রেপ্লিকা আছে। কনফিগারেশনে `W = 3, R = 2` সেট করা হলো। এই সেটিং নিয়ে নিচের কোন বিশ্লেষণটি সঠিক?",
      en: "A leaderless Dynamo-style cluster has `N = 5` replicas configured with `W = 3` and `R = 2`. Which statement is accurate?",
    },
    options: [
      { bn: "`W + R = 5` মানে স্ট্রং লিনিয়ারালাইজেবিলিটি নিশ্চিত", en: "`W + R = 5` guarantees strong linearizability automatically" },
      { bn: "কোনো নোড ডাউন হলেও `W = 3` কখনোই ব্যর্থ হবে না", en: "`W = 3` can survive 4 simultaneous node outages" },
      { bn: "এই কনফিগে সবসময় ৫টি নোড থেকে রিড হয়", en: "Reads always consult all 5 replicas anyway" },
      { bn: "এটি স্ট্রিক্ট কোরম নয় (`3 + 2 = 5`, `> 5` নয়) — রাইট ও রিড সেট ওভারল্যাপ না করে stale ডেটা ফিরতে পারে! আর `W + R > N` হলেও sloppy quorum/concurrent write-এ edge case থাকে", en: "Not a strict quorum (`3 + 2 = 5`, not `> 5`), so write and read sets can be disjoint and return stale values — and even with `W + R > N`, sloppy quorums or concurrent writes still need care" },
    ],
    correctIndex: 3,
    explanation: {
      bn: "Pigeonhole principle অনুযায়ী অন্তত ১টি সাধারণ আপ-টু-ডেট নোড পেতে হলে `W + R > N` হতে হবে (যেমন `W=3, R=3`)। `W=3, R=2`-এ ২টি পুরনো নোডেই রিড শেষ হয়ে যেতে পারে! তাছাড়া read repair/anti-entropy ও version clocks ছাড়া কোরম একা যথেষ্ট নয়।",
      en: "Strict overlap requires `W + R > N` (e.g., `W=3, R=3` for `N=5`). With `W=3, R=2`, reads may hit only the 2 stale replicas. Even strict quorums still need vector clocks, anti-entropy, and awareness of sloppy quorums.",
    },
    xp: 35,
  },
  {
    id: "ex-data-12",
    trackId: 4,
    lessonSlug: "ddia-replication-partitioning-sharding",
    tier: "Expert",
    category: "Transactions & Replication",
    mysteryHint: {
      bn: "১৬টি শার্ড থাকা সত্ত্বেও একটি ফ্ল্যাশ-সেলের সময় Shard #4-এর CPU ১০০% এবং বাকি ১৫টি শার্ড মাত্র ৪% লোডে অলস বসে আছে!",
      en: "During a celebrity flash sale, Shard #4 pins at 100% CPU while the other 15 shards sit nearly idle at 4%!",
    },
    title: {
      bn: "সিঙ্গেল শার্ড হট-কি (Skew) প্রশমন",
      en: "Fix a Hot-Key Shard Skew Bottleneck",
    },
    scenario: {
      bn: "`hash(merchant_id) % 16` দিয়ে শার্ডিং করেও একটি মাত্র সুপার-পপুলার মার্চেন্টের কারণে পুরো সিস্টেম বসে যাচ্ছে। সেরা আর্কিটেকচারাল ফিক্স কোনটি?",
      en: "Even with `hash(merchant_id) % 16`, one viral merchant swamps a single shard. What is the cleanest fix?",
    },
    options: [
      { bn: "মার্চেন্ট সংখ্যা কমিয়ে ১টি বড় টেবিলে নিয়ে আসা", en: "Merge all 16 shards back onto one large database host" },
      { bn: "হট কিগুলোর সাথে র‍্যান্ডম সল্ট (`merchant_id_00..09`) জুড়ে রাইট একাধিক শার্ডে ছড়িয়ে দেওয়া এবং রিডের সময় শুধু সেই হট কি-তে scatter-gather বা ক্যাশ করা", en: "Salt hot keys (e.g., `merchant_id_00..09`) to spread writes across shards, and merge/read-cache specifically for flagged hot keys" },
      { bn: "শার্ড সংখ্যা ১৬ থেকে ১২৮ করা (`hash(merchant_id) % 128`)", en: "Increase shard count from 16 to 128 using the same `merchant_id`" },
      { bn: "র‍্যান্ডমভাবে কিছু অর্ডার ড্রপ করে দেওয়া", en: "Randomly drop writes exceeding 10k req/s without queuing" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "শার্ড ১৬ থেকে ১২৮ করলেও একই `merchant_id` সব সময় একই একটি শার্ডেই পড়বে! হট-কি রাইটে ২-ডিজিট র‍্যান্ডম সল্ট যোগ করলে তা বহু শার্ডে ভাগ হয়ে যায় (skew ভেঙে দেয়); বিনিময়ে শুধু ওই হট কি-এর রিডে সল্টগুলো জোড়া লাগাতে হয়।",
      en: "More shards won't help because one key hashes to one shard. Key salting (`key_00..key_09`) fans hot writes across multiple shards, trading a small read-side fan-in only for known hot keys.",
    },
    xp: 50,
  },

  // =========================================================================
  // Group 3: Distributed Systems (6 exercises, trackId: 5)
  // =========================================================================
  {
    id: "ex-data-13",
    trackId: 5,
    lessonSlug: "ddia-distributed-faults-clocks",
    tier: "Apprentice",
    category: "Distributed Systems",
    title: {
      bn: "ল্যাটেন্সি মাপতে Wall Clock বনাম Monotonic Clock",
      en: "Wall Clock vs Monotonic Clock for Latency",
    },
    scenario: {
      bn: "সার্ভারে NTP সিঙ্ক হওয়ার পর একটি RPC কলের সময় হঠাৎ `-142 ms` লগ হয়েছে! ল্যাটেন্সি ও টাইমআউট মাপার জন্য কোন ঘড়ি ব্যবহার করতে হবে?",
      en: "After an NTP sync jump, your telemetry logged an RPC duration of `-142 ms`! Which clock must you use to measure durations and timeouts?",
    },
    options: [
      { bn: "**Monotonic Clock** (`CLOCK_MONOTONIC`, `Instant::now()`, `Stopwatch.GetTimestamp()`), কারণ এটি কখনোই পেছনে যায় না", en: "A **Monotonic Clock** (`CLOCK_MONOTONIC`, `Instant::now()`, `Stopwatch.GetTimestamp()`), which never jumps backward" },
      { bn: "ক্লায়েন্ট ব্রাউজারের লোকাল টাইমজোন ঘড়ি", en: "The client browser's local timezone wall clock" },
      { bn: "সার্ভারের `DateTime.UtcNow` / `gettimeofday()` — শুধু UTC হলেই নিরাপদ", en: "`DateTime.UtcNow` / `gettimeofday()` — UTC never jumps backward" },
      { bn: "ডেটাবেস অটো-ইনক্রিমেন্ট আইডি বিয়োগ করে সময় মাপা", en: "Subtracting database auto-increment IDs" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "Time-of-day (Wall) clock NTP সিঙ্কের কারণে সামনে বা পেছনে লাফাতে পারে, তাই দুটো টাইমস্ট্যাম্প বিয়োগ করলে ঋণাত্মক সময় আসতে পারে! ডিউরেশন ও টাইমআউটের জন্য সব সময় Monotonic Clock নিরাপদ।",
      en: "Wall clocks can jump backward on NTP adjustments. Always compute elapsed durations and timeouts from a monotonic clock, reserving wall clocks for calendar timestamps.",
    },
    xp: 20,
  },
  {
    id: "ex-data-14",
    trackId: 5,
    lessonSlug: "ddia-distributed-faults-clocks",
    tier: "Practitioner",
    category: "Distributed Systems",
    mysteryHint: {
      bn: "Node A একটি ডিস্ট্রিবিউটেড লক নিল, এরপর ১৮ সেকেন্ডের GC পজে থেমে গেল। লক মেয়াদ শেষে Node B লক নিয়ে নতুন ফাইল লিখল — তারপর Node A জেগে উঠেই B-এর ডেটা ওভাররাইট করে দিল!",
      en: "Node A grabbed a distributed lease, froze for 18s in a GC pause, lost the lease to Node B, then woke up and clobbered Node B's write!",
    },
    title: {
      bn: "GC পজের পর জম্বি লিডার ডেটা ওভাররাইট!",
      en: "Triage a Stale-Lease Overwrite After GC Pause",
    },
    scenario: {
      bn: "Node A জেগে উঠে নিজের মেমোরিতে ভাবছে লক এখনো তারই দখলে! কেবল লকের মেয়াদ (`TTL`) বাড়ালে কি এই সমস্যা গাণিতিকভাবে সমাধান হবে? সঠিক সুরক্ষা কী?",
      en: "Node A resumes assuming it still holds the lease. Raising the TTL never fully eliminates pauses. Which mechanism actually prevents the overwrite?",
    },
    options: [
      { bn: "NTP সিঙ্ক প্রতি ১ সেকেন্ডে চালিয়ে দিলেই হবে", en: "Run NTP sync every 1 second across all nodes" },
      { bn: "Node A-কে কেবল নিজের লোকাল `if (DateTime.Now < expiry)` চেক করতে বলো", en: "Have Node A check `if (DateTime.Now < expiry)` locally right before writing" },
      { bn: "**Fencing Tokens** — লক সার্ভিস প্রতিটি গ্র্যান্টে মনোটোনিক নম্বর (`33`, `34`) দেবে, আর **স্টোরেজ সার্ভার নিজেই** পুরনো টোকেনের (`33 < 34`) রাইট রিজেক্ট করবে", en: "**Fencing Tokens** — the lock service issues monotonically increasing tokens (`33`, `34`), and the **storage server** rejects writes carrying any stale token (`< max_seen`)" },
      { bn: "সব GC বন্ধ করে ইনফিনিট মেমোরি ধরে নাও", en: "Disable garbage collection and ignore network delays" },
    ],
    correctIndex: 2,
    explanation: {
      bn: "প্রসেস পজ বা নেটওয়ার্ক ডিলের পর ক্লায়েন্টের নিজের টাইমার বিশ্বাস করা যায় না! তাই স্টোরেজ লেয়ারেই Fencing Token চেক বাধ্যতামূলক — Node B-এর `34` গ্রহণ হওয়ার পর Node A-এর পুরনো `33` স্বয়ংক্রিয়ভাবে বাতিল হয়ে যাবে।",
      en: "A paused client cannot prove its own lease is still live. True safety requires the lock service to hand out monotonic fencing tokens that the downstream storage service enforces.",
    },
    xp: 45,
  },
  {
    id: "ex-data-15",
    trackId: 5,
    lessonSlug: "ddia-consistency-consensus-raft",
    tier: "Practitioner",
    category: "Distributed Systems",
    mysteryHint: {
      bn: "৫-নোডের একটি Raft ক্লাস্টার নেটওয়ার্ক পার্টিশনে `[Old Leader, F1]` এবং `[F2, F3, F4]` দুই ভাগে ভাগ হয়ে গেল। ক্লায়েন্ট এখনো Old Leader-এ রাইট পাঠাচ্ছে!",
      en: "A 5-node Raft cluster splits into `[Old Leader, F1]` and `[F2, F3, F4]`. A client keeps sending writes to the Old Leader!",
    },
    title: {
      bn: "স্প্লিট-ব্রেইন পার্টিশনে পুরনো Raft লিডার",
      en: "Split-Brain Safety in a 5-Node Raft Cluster",
    },
    scenario: {
      bn: "দ্বিতীয় ভাগের `[F2, F3, F4]` মিলে term 7-এ নতুন লিডার নির্বাচিত করেছে। পুরনো লিডার (term 6) কেন ক্লায়েন্টের নতুন রাইট কমিট করতে পারবে না?",
      en: "`[F2, F3, F4]` elects a new leader in term 7. Why can the partitioned old leader (term 6) never commit new client writes?",
    },
    options: [
      { bn: "ক্লায়েন্ট স্বয়ংক্রিয়ভাবে নেটওয়ার্ক পার্টিশন সারিয়ে ফেলে", en: "TCP auto-heals the network partition within 10 ms" },
      { bn: "পুরনো লিডারের লগ ফাইল read-only মোডে লক হয়ে যায়", en: "Linux flips the old leader's disk to read-only mode" },
      { bn: "Raft-এ একই সাথে ২টা লিডারই আলাদা ডেটা কমিট করতে পারে", en: "Raft allows both sides to commit conflicting entries and merges them later" },
      { bn: "কমিটের জন্য **majority quorum (3/5)** ভোট লাগে, যা ২-নোডের পক্ষে কখনোই পাওয়া সম্ভব নয়; পার্টিশন জুড়লে উচ্চ term (`7 > 6`) দেখে সে স্বেচ্ছায় ফলোয়ার হয়ে যায়", en: "Committing requires a **majority quorum (3/5)**, impossible inside the 2-node minority; when healed, seeing term `7 > 6` forces it to step down" },
    ],
    correctIndex: 3,
    explanation: {
      bn: "দুটি আলাদা majority কখনোই একই সময়ে তৈরি হতে পারে না (`2 + 2 < 5`, `3 + 3 > 5`)! তাই Split-Brain হলেও কেবল সংখ্যাগরিষ্ঠ অংশেই ডেটা কমিট হয় — সংখ্যালঘু অংশের পুরনো লিডারের আনকমিটেড এন্ট্রি পরে রোলব্যাক হয়ে যায়।",
      en: "Two disjoint majorities cannot coexist in a 5-node cluster. Only the 3-node partition can commit; the isolated old leader stalls uncommitted writes and steps down once it hears term 7.",
    },
    xp: 40,
  },
  {
    id: "ex-data-16",
    trackId: 5,
    lessonSlug: "ddia-consistency-consensus-raft",
    tier: "Expert",
    category: "Distributed Systems",
    title: {
      bn: "Raft লিডার নির্বাচনে লগ আপ-টু-ডেট চেক",
      en: "Why Raft Rejects Outdated Vote Candidates",
    },
    scenario: {
      bn: "একটি নোডের term নম্বর বেশি হলেও ফলোয়াররা তাকে ভোট দিতে অস্বীকার করতে পারে যদি তার শেষ লগ এন্ট্রি ফলোয়ারের চেয়ে পুরনো হয়। Raft-এর এই 'Up-to-Date Log' নিয়মটি কী গ্যারান্টি দেয়?",
      en: "Even when a candidate presents a higher term, Raft voters reject it if its log is less up-to-date than theirs. Which fundamental safety property does this preserve?",
    },
    options: [
      { bn: "নেটওয়ার্ক ব্যান্ডউইথ ৫০% কমানো", en: "Cutting heartbeat bandwidth in half during quiet periods" },
      { bn: "**Leader Completeness** — আগে যে কোনো কমিটেড এন্ট্রি অন্তত একটি মেজরিটিতে আছে, তাই প্রতিটি ভবিষ্যৎ লিডারের লগেও সব কমিটেড এন্ট্রি অবশ্যই থাকবে", en: "**Leader Completeness** — since every committed entry lives on a majority, no stale candidate can win without holding all committed entries" },
      { bn: "প্রতিটি ক্লায়েন্ট যেন কাছের ডেটাসেন্টারে রাউট হয়", en: "Routing every client read to the geographically closest replica" },
      { bn: "ভোটের সময় ফলোয়ারের লগ মুছে নতুন করে শুরু করা", en: "Wiping follower logs cleanly on every new election" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "যদি পুরনো লগের কেউ লিডার হয়ে যেত, তবে সে কমিট হয়ে যাওয়া ডেটা ওভাররাইট করে ফেলত! তাই Raft `(lastLogTerm, lastLogIndex)` তুলনা করে নিশ্চিত করে যে নতুন লিডার কমপক্ষে মেজরিটির সব কমিটেড এন্ট্রি বহন করছে।",
      en: "Without the up-to-date log check, a lagging node could win election and overwrite committed entries. Comparing `(lastLogTerm, lastLogIndex)` guarantees every majority intersects a voter with all committed state.",
    },
    xp: 55,
  },
  {
    id: "ex-data-17",
    trackId: 5,
    lessonSlug: "ddia-consistency-consensus-raft",
    tier: "Practitioner",
    category: "Distributed Systems",
    title: {
      bn: "Linearizability বনাম Serializability পার্থক্য",
      en: "Linearizability vs Serializability",
    },
    scenario: {
      bn: "অনেক ইন্টারভিউতে দুটি শব্দ গুলিয়ে ফেলা হয়। নিচের কোন বিবৃতিটি **Linearizability** এবং **Serializability**-এর সঠিক পার্থক্য তুলে ধরে?",
      en: "Candidates frequently confuse these two terms. Which statement accurately separates **Linearizability** from **Serializability**?",
    },
    options: [
      { bn: "Serializability হলো *মাল্টি-অবজেক্ট ট্রানজ্যাকশন* আইসোলেশন (যেন সিরিয়াল অর্ডারে চলেছে, রিয়েল-টাইম না মানলেও চলে); Linearizability হলো *সিঙ্গেল রেজিস্টারের রিয়েল-টাইম recency* গ্যারান্টি", en: "Serializability is *multi-object transaction isolation* (some serial order, not necessarily real-time); Linearizability is a *real-time recency* guarantee on a single register/object" },
      { bn: "দুটি সম্পূর্ণ একই ধারণা, শুধু দুটি আলাদা বইয়ের নাম", en: "They are identical synonyms used by different database vendors" },
      { bn: "Linearizability শুধু সিঙ্গেল-থ্রেড CPU ক্যাশে থাকে, ডিস্ট্রিবিউটেড সিস্টেমে নয়", en: "Linearizability applies only to single-threaded programs, never distributed stores" },
      { bn: "Serializability হলেই রাইট শেষ হওয়ার পরপরই সব রেপ্লিকায় রিয়েল-টাইম রিড মেলে", en: "Serializability alone always guarantees real-time reads across stale followers" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "DDIA Ch 7 ও Ch 9-এর ক্লাসিক পার্থক্য: Serializability বলে একাধিক রো-র ট্রানজ্যাকশন যেন একটি বৈধ ক্রমে চলেছে (Write Skew আটকায়), আর Linearizability বলে একবার রাইট শেষ হলে *রিয়েল-টাইমে* তার পরের যেকোনো রিড অবশ্যই নতুন ভ্যালু দেখবে (strict serializability = দুটোই একসাথে!)।",
      en: "Serializability prevents multi-object isolation anomalies (like Write Skew) without requiring real-time ordering; Linearizability enforces fresh real-time visibility on single operations. Combining both yields Strict Serializability.",
    },
    xp: 40,
  },
  {
    id: "ex-data-18",
    trackId: 5,
    lessonSlug: "ddia-batch-stream-processing",
    tier: "Expert",
    category: "Distributed Systems",
    mysteryHint: {
      bn: "সাবওয়েতে অফলাইন থাকা মোবাইল অ্যাপ ৪ মিনিট পরে ক্লিক ইভেন্ট পাঠাল — আর স্ট্রিম প্রসেসর সেই ক্লিকগুলো পরের ঘণ্টার বিলিং উইন্ডোতে গুনে ইনভয়েস ভুল করে দিল!",
      en: "Offline subway riders uploaded click events 4 minutes late, and your streaming pipeline counted them inside the next hour's billing bucket!",
    },
    title: {
      bn: "লেট স্ট্রিম ইভেন্টে ভুল উইন্ডো কাউন্ট!",
      en: "Fix Late Events Corrupting Stream Windows",
    },
    scenario: {
      bn: "বর্তমান পাইপলাইন **Processing Time** ধরে ৫-মিনিটের tumbling window বানাচ্ছে। নির্ভুল বিলিং রিপোর্ট পেতে স্ট্রিম ইঞ্জিনে কোন ডিজাইন আনতে হবে?",
      en: "The pipeline currently groups 5-minute tumbling windows by **processing time**. What design change fixes late-arriving mobile events?",
    },
    options: [
      { bn: "সব মোবাইল অ্যাপ অফলাইন হলে ক্লিক ডিলিট করে দেওয়া", en: "Drop any mobile event older than 1 second at ingestion" },
      { bn: "Kafka পার্টিশন সংখ্যা ১ করে দিলে সব ঠিকমতো সাজানো হবে", en: "Reduce Kafka partitions to 1 so global order restores event time" },
      { bn: "**Event Time** ধরে উইন্ডো করা, **Watermark** দিয়ে প্রগ্রেস ট্র্যাক করা এবং নির্দিষ্ট allowed lateness / side-output দিয়ে দেরিতে আসা ইভেন্ট আপডেট করা", en: "Window by **Event Time**, track progress with **Watermarks**, and handle stragglers via bounded allowed lateness or side outputs" },
      { bn: "ইভেন্টগুলো CSV-তে লিখে সপ্তাহে একবার ম্যানুয়ালি যোগ করা", en: "Ignore event timestamps and double every hourly metric" },
    ],
    correctIndex: 2,
    explanation: {
      bn: "Processing time শুধু সার্ভারের ঘড়ি জানে, নেটওয়ার্ক দেরি নয়। Event Time + Watermark (`t_w`: 'এই সময়ের আগের সব ইভেন্ট সম্ভবত এসে গেছে') ব্যবহার করলে দেরিতে আসা ইভেন্টও তার আসল উইন্ডোতেই পড়ে এবং বিলিং নির্ভুল থাকে।",
      en: "Event-time windowing assigns each record to when it actually occurred. Watermarks estimate completeness while allowed lateness / retractions absorb stragglers arriving after the watermark.",
    },
    xp: 55,
  },

  // =========================================================================
  // Group 4: System Design (6 exercises, trackId: 5)
  // =========================================================================
  {
    id: "ex-data-19",
    trackId: 5,
    lessonSlug: "sysdesign-scale-zero-to-millions",
    tier: "Apprentice",
    category: "System Design",
    title: {
      bn: "Back-of-the-Envelope QPS হিসাব",
      en: "Back-of-the-Envelope Peak QPS Math",
    },
    scenario: {
      bn: "তোমার অ্যাপে ১ কোটি (`10M`) DAU আছে। গড়ে প্রতিটি ইউজার দিনে ২০টি রিড রিকোয়েস্ট পাঠায়, আর পিক ট্রাফিক গড়ের ২ গুণ। ১ দিন ≈ `100,000` সেকেন্ড ধরে আনুমানিক Peak QPS কত?",
      en: "Your app has `10M` DAU. Each user averages 20 reads/day, and peak traffic is 2× average. Using `1 day ≈ 100,000 s` (`86,400`), what is the rough Peak QPS?",
    },
    options: [
      { bn: "প্রায় `40` QPS", en: "Roughly `40` QPS" },
      { bn: "প্রায় `200` QPS", en: "Roughly `200` QPS" },
      { bn: "প্রায় `400,000` QPS", en: "Roughly `400,000` QPS" },
      { bn: "প্রায় `4,000–4,630` QPS (মোট ২০০M/দিন → গড় ~২,০০০–২,৩১৫ QPS × ২)", en: "Roughly `4,000–4,630` QPS (200M/day → ~2,000–2,315 avg QPS × 2)" },
    ],
    correctIndex: 3,
    explanation: {
      bn: "ইন্টারভিউতে দ্রুত মানসিক হিসাব: `10M × 20 = 200M req/day`। একে `10^5` (`100,000` s) দিয়ে ভাগ করলে গড় QPS ≈ `2,000` (`86,400` হলে `2,315`), পিক `2×` = প্রায় `4,000–4,630 QPS`!",
      en: "Mental math shortcut: `10M × 20 = 200M/day`. Divide by `10^5` s/day → `2,000` avg QPS (exact `86,400` → `2,315`), times `2` for peak → `~4,000–4,630 QPS`.",
    },
    xp: 20,
  },
  {
    id: "ex-data-20",
    trackId: 5,
    lessonSlug: "sysdesign-kv-store-unique-id-url",
    tier: "Practitioner",
    category: "System Design",
    title: {
      bn: "64-বিট Snowflake ID থ্রুপুট ও সর্টিং",
      en: "64-Bit Snowflake ID Capacity & Ordering",
    },
    scenario: {
      bn: "একটি স্ট্যান্ডার্ড Snowflake ID-এর গঠন হলো `1 sign + 41 timestamp + 5 datacenter + 5 worker + 12 sequence` বিট। প্রতিটি ওয়ার্কার প্রতি মিলিসেকেন্ডে সর্বোচ্চ কতটি ইউনিক আইডি তৈরি করতে পারে?",
      en: "A classic Snowflake ID uses `1 sign + 41 timestamp + 5 datacenter + 5 worker + 12 sequence` bits. How many unique IDs can one worker generate per millisecond?",
    },
    options: [
      { bn: "`1,024` আইডি/মিলিসেকেন্ড", en: "`1,024` IDs/ms" },
      { bn: "`4,096` আইডি/মিলিসেকেন্ড (`2^12`), এবং timestamp সবার বাঁয়ে থাকায় আইডিগুলো প্রায় সময়-অনুসারে সাজানো থাকে", en: "`4,096` IDs/ms (`2^12`), and placing timestamp in the high bits keeps IDs roughly time-sorted" },
      { bn: "`65,536` আইডি/মিলিসেকেন্ড", en: "`65,536` IDs/ms" },
      { bn: "প্রতি মিলিসেকেন্ডে মাত্র `1`টি — বাকিটা সেন্ট্রাল DB লক করে নেয়", en: "Only `1` ID/ms because a central DB issues them" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "`12` সিকোয়েন্স বিট মানে প্রতি ওয়ার্কারে `2^12 = 4,096` আইডি/মিলিসেকেন্ড (~৪ মিলিয়ন/সেকেন্ড!)। আর ৪১-বিট টাইমস্ট্যাম্প সবচেয়ে বড় (MSB) অংশে থাকায় B-Tree ইনডেক্সে র‍্যান্ডম UUIDv4-এর বদলে প্রায় সিকোয়েনশিয়াল ইনসার্ট হয়।",
      en: "Twelve sequence bits yield `2^12 = 4,096` IDs/ms per worker with zero coordination. Leading timestamp bits make IDs k-sorted, keeping B-Tree index inserts mostly sequential.",
    },
    xp: 35,
  },
  {
    id: "ex-data-21",
    trackId: 5,
    lessonSlug: "sysdesign-kv-store-unique-id-url",
    tier: "Apprentice",
    category: "System Design",
    title: {
      bn: "URL Shortener-এ `301` বনাম `302` রিডাইরেক্ট",
      en: "URL Shortener: `301` vs `302` Redirects",
    },
    scenario: {
      bn: "একটি URL Shortener সার্ভিসে প্রোডাক্ট টিম প্রতিটি শর্ট লিংকের ক্লিক অ্যানালিটিক্স নির্ভুলভাবে ট্র্যাক করতে চায়। কোন HTTP স্ট্যাটাস কোড বেছে নেবে এবং কেন?",
      en: "A URL shortener team must count every single click accurately for analytics. Which HTTP redirect code should it return and why?",
    },
    options: [
      { bn: "`302 Found` — কারণ `301` ব্রাউজার স্থায়ীভাবে ক্যাশ করে ফেলে এবং পরের ক্লিকগুলো আর সার্ভারে আসে না, ফলে অ্যানালিটিক্স কমে যায়", en: "`302 Found` — browsers cache `301` permanently and bypass the shortener on repeat visits, undercounting analytics" },
      { bn: "`301 Moved Permanently` — যাতে ব্রাউজার কখনো আর সার্ভারকে না ডাকে", en: "`301 Moved Permanently` — permanent caching guarantees exact click logs" },
      { bn: "`404 Not Found` — রিডাইরেক্ট হেডার সহ", en: "`404 Not Found` with a custom `Location` header" },
      { bn: "`503 Service Unavailable` — CDN রিট্রাই করার জন্য", en: "`503 Service Unavailable` so clients retry through CDN" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`301` সার্ভার লোড কমাতে দারুণ, কিন্তু ব্রাউজার তা মনে রেখে সরাসরি গন্তব্যে চলে যায়। তাই প্রতিটি ক্লিক সার্ভারের অ্যানালিটিক্সে গুনতে হলে `302 Found` (অস্থায়ী রিডাইরেক্ট) ব্যবহার করা হয়।",
      en: "`301` cuts server load because clients skip future lookups; `302` routes every click back through the shortener so analytics pipelines observe every hit.",
    },
    xp: 20,
  },
  {
    id: "ex-data-22",
    trackId: 5,
    lessonSlug: "sysdesign-feed-chat-drive-patterns",
    tier: "Practitioner",
    category: "System Design",
    mysteryHint: {
      bn: "সাধারণ ইউজাররা পোস্ট করলে ১০ ms-এ নিউজফিড আপডেট হয়; কিন্তু ৪ কোটি ফলোয়ার থাকা এক সেলিব্রিটি পোস্ট করতেই Redis CPU ১০০% এবং ফিড ২৫ মিনিট পিছিয়ে গেল!",
      en: "Regular posts land in feeds in 10 ms, yet the moment a 40M-follower pop star posts, Redis hits 100% CPU and feeds stall for 25 minutes!",
    },
    title: {
      bn: "সেলিব্রিটি পোস্টে নিউজফিড ফ্যানআউট স্টর্ম!",
      en: "Triage a Celebrity Feed Fanout Storm",
    },
    scenario: {
      bn: "সিস্টেমটি সবার জন্য বিশুদ্ধ **fanout-on-write** (পুশ) চালাচ্ছে। সেলিব্রিটি ঝড় সামলাতে ইন্ডাস্ট্রি-স্ট্যান্ডার্ড সমাধান কোনটি?",
      en: "The service runs pure push-based **fanout-on-write** for every author. Which architecture solves the celebrity problem cleanly?",
    },
    options: [
      { bn: "সব ইউজারের জন্যই রিড-টাইমে SQL `JOIN` চালানো", en: "Switch everyone to uncached SQL `JOIN`s on every feed load" },
      { bn: "সেলিব্রিটি অ্যাকাউন্টের ফলোয়ার সংখ্যা ১ লাখের বেশি হলে ব্লক করা", en: "Cap every account at 100,000 followers" },
      { bn: "**Hybrid Fanout** — সাধারণ ইউজারদের পোস্ট পুশ (fanout-on-write) করো, আর সেলিব্রিটিদের পোস্ট রিড-টাইমে পুল (fanout-on-read) করে মার্জ করো", en: "**Hybrid Fanout** — push (fanout-on-write) normal users into precomputed caches, and pull (fanout-on-read) celebrity posts at read time" },
      { bn: "Redis-এ TTL ০ করে দেওয়া", en: "Set Redis TTL to 0 so keys expire immediately" },
    ],
    correctIndex: 2,
    explanation: {
      bn: "একজন সেলিব্রিটির ১টি পোস্ট ৪ কোটি ফলোয়ারের ইনবক্সে পুশ করতে গেলে প্রচুর write amplification ও হট-কি তৈরি হয়। হাইব্রিড ফ্যানআউটে (Twitter/X-এর মতো) সাধারণ ইউজার দ্রুত পুশ পায়, আর সেলিব্রিটির পোস্ট রিড-টাইমে মার্জ হয়ে আসে।",
      en: "Pushing one post into 40M cached timelines explodes write load. Hybrid fanout keeps push fast for normal accounts while pulling high-follower celebrity posts dynamically at read time.",
    },
    xp: 40,
  },
  {
    id: "ex-data-23",
    trackId: 5,
    lessonSlug: "sysdesign-feed-chat-drive-patterns",
    tier: "Expert",
    category: "System Design",
    title: {
      bn: "স্কেলেবল WebSocket চ্যাট রাউটিং আর্কিটেকচার",
      en: "Stateful WebSocket Chat Routing at Scale",
    },
    scenario: {
      bn: "ইউজার A (Chat Server #3-এ যুক্ত) ইউজার B-কে (Chat Server #19-এ যুক্ত) মেসেজ পাঠাল। সাধারণ স্টেটলেস রাউন্ড-রবিন লোড ব্যালেন্সার এখানে একাই যথেষ্ট নয় কেন?",
      en: "User A (connected to Chat Server #3) messages User B (connected to Chat Server #19). Why isn't a plain round-robin HTTP load balancer enough?",
    },
    options: [
      { bn: "WebSocket কেবল HTTPS পোর্ট ছাড়া কাজ করে না", en: "WebSocket cannot traverse TLS or reverse proxies" },
      { bn: "কারণ WebSocket কানেকশন দীর্ঘস্থায়ী ও **স্টেটফুল** — B-এর লাইভ সকেট ঠিক কোন চ্যাট সার্ভারে আছে তা জানতে আলাদা Connection Routing / Presence ও অফলাইন সিঙ্কের জন্য Message KV স্টোর দরকার", en: "Because WebSocket sockets are persistent and **stateful** — delivering to B requires routing/presence state identifying which chat host holds B's socket, plus ordered KV storage for offline sync" },
      { bn: "চ্যাট সার্ভারে TCP ব্যবহার করা নিষিদ্ধ", en: "Chat backends must use stateless UDP broadcasts" },
      { bn: "সব মেসেজ DNS TXT রেকর্ডে রেখে সিঙ্ক করতে হয়", en: "Message delivery must piggyback on DNS TXT records" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "REST রিকোয়েস্ট যেকোনো সার্ভারে গেলেই চলে, কিন্তু WebSocket একটি নির্দিষ্ট সার্ভারের মেমোরিতে লাইভ TCP সকেট ধরে রাখে। তাই চ্যাট সিস্টেমে সার্ভিস ডিসকভারি/রাউটিং লেয়ার, হাব/পাব-সাব ব্রোকার এবং `channel_id + msg_id` ভিত্তিক KV স্টোর থাকা জরুরি।",
      en: "Unlike stateless REST calls, live WebSocket sessions pin to specific chat servers. Scalable chat pairs stateful gateways with a session-routing/pub-sub layer, presence tracking, and a KV store keyed by channel/message ID for offline sync.",
    },
    xp: 50,
  },
  {
    id: "ex-data-24",
    trackId: 5,
    lessonSlug: "sysdesign-interview-framework-tradeoffs",
    tier: "Practitioner",
    category: "System Design",
    title: {
      bn: "Alex Xu-এর ৪-ধাপ System Design ফ্রেমওয়ার্কের প্রথম ভুল",
      en: "Top Mistake in Step 1 of System Design Interviews",
    },
    scenario: {
      bn: "ইন্টারভিউয়ার বললেন: 'Design YouTube'। ৪-ধাপ সিস্টেম ডিজাইন ফ্রেমওয়ার্ক অনুযায়ী প্রথম ৫ মিনিটে সবচেয়ে বড় ভুল কোনটি?",
      en: "An interviewer asks: 'Design YouTube.' Under the 4-step System Design framework, what is the biggest mistake in the first 5 minutes?",
    },
    options: [
      { bn: "প্রশ্ন করে ফিচার স্কোপ, টার্গেট DAU এবং রিড/রাইট অনুপাত জেনে নেওয়া", en: "Asking clarifying questions about scope, DAU, and read/write ratios" },
      { bn: "শর্ট বা লং ভিডিওর আকার অনুমান করে স্টোরেজ খরচ হিসাব করা", en: "Estimating average video size and rough daily storage needs" },
      { bn: "ব্যবহারকারীর মূল ফাংশনাল ও নন-ফাংশনাল চাহিদা (ল্যাটেন্সি, কনসিস্টেন্সি) যাচাই করা", en: "Clarifying latency, availability, and consistency expectations" },
      { bn: "চাহিদা, স্কেল ও ট্রেড-অফ না বুঝেই সরাসরি Kafka/Kubernetes বক্স আঁকা শুরু করা", en: "Jumping straight into drawing Kafka/Kubernetes boxes without clarifying requirements, scale, and constraints" },
    ],
    correctIndex: 3,
    explanation: {
      bn: "সঠিক ক্রম (Alex Xu Ch 3): ১) সমস্যা বোঝা ও স্কোপ নির্ধারণ → ২) হাই-লেভেল ডিজাইন ও কনট্রাক্ট → ৩) ডিপ-ডাইভ (বটলনেক ও ট্রেড-অফ) → ৪) সারসংক্ষেপ ও স্কেলিং। স্কোপ ছাড়াই ওভার-ইঞ্জিনিয়ারিং করলে ইন্টারভিউয়ে বড় রেড ফ্ল্যাগ আসে!",
      en: "Follow the 4 steps: (1) Understand & scope requirements, (2) Propose high-level design, (3) Deep-dive bottlenecks/trade-offs, (4) Wrap up with scaling/operations. Drawing buzzwords before scoping wastes time and fails trade-off evaluation.",
    },
    xp: 30,
  },

  // =========================================================================
  // Group 5: DDD & Architecture (6 exercises, trackId: 6)
  // =========================================================================
  {
    id: "ex-data-25",
    trackId: 6,
    lessonSlug: "code-simplicity-design-laws",
    tier: "Apprentice",
    category: "DDD & Architecture",
    title: {
      bn: "Code Simplicity-এর ডিজাইন সমীকরণ",
      en: "Max Kanat-Alexander's Design Equation",
    },
    scenario: {
      bn: "Code Simplicity বইয়ে ডিজাইনের মান মাপার সমীকরণ `D = (V_n + V_f) / (E_i + E_m)`। এখনো দরকার নেই এমন 'ভবিষ্যতে কাজে লাগতে পারে' অ্যাবস্ট্রাকশন বানালে `D`-এর কী হয়?",
      en: "In *Code Simplicity*, desirability is `D = (V_n + V_f) / (E_i + E_m)`. What happens to `D` when you build speculative abstractions for hypothetical future needs?",
    },
    options: [
      { bn: "`E_m` শূন্যে নেমে যায় কারণ জেনেরিক কোডে বাগ হয় না", en: "`E_m` drops to zero because generic code never has bugs" },
      { bn: "`D` স্বয়ংক্রিয়ভাবে অসীম হয়ে যায়", en: "`D` jumps to infinity because future value is guaranteed" },
      { bn: "অনিশ্চিত ভবিষ্যৎ মূল্যের (`V_f`) আশায় এখনকার ইমপ্লিমেন্টেশন (`E_i`) ও দীর্ঘমেয়াদি মেইনটেন্যান্স খরচ (`E_m`) বেড়ে গিয়ে ডিজাইনের মান `D` কমে যায়", en: "Speculative `V_f` rarely pays off while inflating `E_i` (implementation effort) and `E_m` (maintenance effort), shrinking overall `D`" },
      { bn: "সমীকরণে `E_m`-এর কোনো প্রভাব নেই", en: "`E_m` has no effect on software longevity" },
    ],
    correctIndex: 2,
    explanation: {
      bn: "ভবিষ্যতের অনুমান প্রায়ই ভুল হয়! তাই অযথা বড় ফ্রেমওয়ার্ক না বানিয়ে এখনকার আসল প্রয়োজন মেটায় এমন সরল কোড লেখাই বুদ্ধিমানের কাজ — যাতে `E_i + E_m` ছোট থাকে এবং প্রয়োজনে সহজে পরিবর্তন করা যায়।",
      en: "You can predict today's value (`V_n`) far better than uncertain future value (`V_f`). Minimizing `E_i + E_m` with simple, evolvable code beats speculative over-abstraction.",
    },
    xp: 20,
  },
  {
    id: "ex-data-26",
    trackId: 6,
    lessonSlug: "code-simplicity-design-laws",
    tier: "Practitioner",
    category: "DDD & Architecture",
    mysteryHint: {
      bn: "৬টি সার্ভিসে একই ৩০ লাইনের ডিসকাউন্ট হিসাব কপি-পেস্ট করা ছিল। নতুন ট্যাক্স নিয়ম চালুর পর ৪টি সার্ভিস আপডেট হলো, কিন্তু ২টি পুরনো সার্ভিস এক সপ্তাহ ধরে কম বিল কাটছে!",
      en: "A 30-line discount formula was copy-pasted across 6 services. When tax law changed, 4 got updated — leaving 2 silently undercharging customers for a week!",
    },
    title: {
      bn: "কপি-পেস্ট করা বিজনেস রুলের নীরব বাগ!",
      en: "Triage a Duplicated Business-Rule Drift",
    },
    scenario: {
      bn: "এখানে Code Simplicity ও আর্কিটেকচারের কোন নীতি লঙ্ঘিত হয়েছে, এবং কখন কোড শেয়ার না করে আলাদা রাখা উচিত?",
      en: "Which design flaw bit the team here — and when should similar-looking code stay *unshared*?",
    },
    options: [
      { bn: "কোনো নীতি লঙ্ঘন হয়নি; ৬ সার্ভিসে আলাদা আলাদা ভ্যালু থাকাই নিরাপদ", en: "No flaw; intentional drift across billing services is desirable" },
      { bn: "সব সার্ভিস এক ডাটাবেস ফাইলে নিয়ে এলে আর কখনো বাগ হবে না", en: "Putting every team into one untyped global script fixes drift forever" },
      { bn: "কোডের লাইন মিললেই সব কিছু একটি God Utility ক্লাসে ঢোকাতে হবে", en: "Merge any two functions with matching line counts regardless of meaning" },
      { bn: "**একই ডোমেইন নলেজ** ছয় জায়গায় ডুপ্লিকেট হয়েছিল (Single Source of Truth / DRY ভঙ্গ) — সত্যিকারের শেয়ার্ড বিজনেস রুল এক জায়গায় আনো, তবে ভিন্ন কারণের *কাকতালীয়* মিল আলাদা রাখো", en: "Duplicated **domain knowledge** broke DRY/Single Source of Truth — centralize true shared rules, while keeping unrelated *coincidental* similarity separate" },
    ],
    correctIndex: 3,
    explanation: {
      bn: "DRY মানে 'একই কোড লাইন নয়', বরং 'একই ডোমেইন সত্য সিস্টেমে এক জায়গায় থাকবে'! একই ট্যাক্স/ডিসকাউন্ট রুল ছয় জায়গায় থাকলে নিশ্চিতভাবে ড্রিফট হবে; তবে দুই ভিন্ন Bounded Context-এর কাকতালীয় মিল জোড়া লাগালে অপ্রয়োজনীয় কাপলিং বাড়ে।",
      en: "True DRY targets duplicated *knowledge*, not coincidental syntax. Centralize rules that must change together; leave unrelated concepts decoupled even if they look alike today.",
    },
    xp: 35,
  },
  {
    id: "ex-data-27",
    trackId: 6,
    lessonSlug: "ddd-tactical-entities-aggregates",
    tier: "Apprentice",
    category: "DDD & Architecture",
    title: {
      bn: "DDD-তে Entity বনাম Value Object নির্বাচন",
      en: "Classify Entity vs Value Object in DDD",
    },
    scenario: {
      bn: "একটি ই-কমার্স ডোমেইনে `Money(amount: 500, currency: \"BDT\")` এবং `Order(orderId: \"ORD-91\")` মডেল করতে হবে। নিচের কোন ম্যাপিংটি Eric Evans-এর DDD অনুযায়ী সঠিক?",
      en: "How should you model `Money(amount: 500, currency: \"BDT\")` and `Order(orderId: \"ORD-91\")` in Eric Evans' DDD?",
    },
    options: [
      { bn: "`Money` হলো Immutable **Value Object** (আইডি নেই, মান দিয়ে সমতা), আর `Order` হলো **Entity** (ধারাবাহিক `orderId` ও লাইফসাইকেল দিয়ে সমতা)", en: "`Money` is an immutable **Value Object** (equality by value, no ID); `Order` is an **Entity** (equality by persistent identity across changes)" },
      { bn: "দুটিই Entity, কারণ প্রতিটি `500 BDT` নোটের আলাদা প্রাইমারি কি টেবিল লাগবে", en: "Both must be Entities with dedicated auto-increment tables" },
      { bn: "দুটিই Value Object, কারণ অর্ডারও শুধু একটি ডেটা স্ট্রাক্ট", en: "Both should be Value Objects with no identity tracking" },
      { bn: "`Money` হলো Mutable Singleton, আর `Order` হলো Static Helper", en: "`Money` is a mutable singleton and `Order` is a static utility class" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "দুটি `Money(500, \"BDT\")` একে অপরের সাথে পুরোপুরি বিনিময়যোগ্য — এদের আলাদা আইডির দরকার নেই (Value Object)। কিন্তু একই আইটেম থাকা দুটি `Order`-ও আলাদা ট্রানজ্যাকশন ও আলাদা লাইফসাইকেল বহন করে (Entity)।",
      en: "Two `Money(500, \"BDT\")` instances are interchangeable (Value Object, immutable). Two orders with identical items are still distinct orders with their own lifecycle (Entity).",
    },
    xp: 20,
  },
  {
    id: "ex-data-28",
    trackId: 6,
    lessonSlug: "ddd-tactical-entities-aggregates",
    tier: "Expert",
    category: "DDD & Architecture",
    mysteryHint: {
      bn: "একটি অর্ডারের `items`-এর যোগফল `2,400` টাকা, অথচ ডাটাবেসে `order.total` সংরক্ষিত আছে `1,900` টাকা! লগ বলছে একটি প্রাইস-এডিট সার্ভিস সরাসরি `OrderItem` টেবিল আপডেট করে দিয়েছে!",
      en: "An order's items sum to `2,400`, yet `order.total` sits in the DB at `1,900`! Logs reveal a pricing handler updated `OrderItem` rows directly!",
    },
    title: {
      bn: "অর্ডারের টোটাল অমিল — Aggregate লঙ্ঘন!",
      en: "Triage a Broken Aggregate Invariant",
    },
    scenario: {
      bn: "নিচের C# ডোমেইন অ্যান্টি-প্যাটার্নটি দেখো। DDD-এর কোন ট্যাকটিক্যাল নিয়মটি ভাঙায় ইনভ্যারিয়েন্ট নষ্ট হলো?",
      en: "Look at the anti-pattern below. Which tactical DDD boundary was broken, corrupting the order invariant?",
    },
    codeLang: "csharp",
    codeSnippet: `// PricingService bypasses Order root!
var item = await db.OrderItems.FindAsync(itemId);
item.UnitPrice = newPrice; // Order.Total is now stale!
await db.SaveChangesAsync();`,
    options: [
      { bn: "Value Object-এ `ToString()` ওভাররাইড করা হয়নি", en: "Missing `ToString()` override on a Value Object" },
      { bn: "**Aggregate Root Consistency Boundary** — বাইরের কোড শুধু `Order` রুটের মাধ্যমেই চাইল্ড (`OrderItem`) পরিবর্তন করবে যাতে `recalculateTotal()` ইনভ্যারিয়েন্ট সবসময় রক্ষা পায় (এক ট্রানজ্যাকশনে ১টি অ্যাগ্রিগেট)", en: "**Aggregate Root Consistency Boundary** — external callers must mutate children exclusively through the `Order` root so invariants stay enforced atomically in one transaction" },
      { bn: "JSON সিরিয়ালাইজেশনে camelCase ছিল না", en: "JSON serialization used PascalCase instead of camelCase" },
      { bn: "ডাটাবেসে `OrderItem` টেবিলে কলাম বেশি ছিল", en: "`OrderItem` had too many columns for EF Core" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "Aggregate হলো ট্রানজ্যাকশনাল কনসিস্টেন্সি বাউন্ডারি। বাইরের সার্ভিস যদি রুট (`Order`) এড়িয়ে সরাসরি ভেতরের `OrderItem` বদলে দেয়, তবে বিজনেস ইনভ্যারিয়েন্ট (`total == sum(items)`) ভেঙে যায়!",
      en: "An Aggregate Root guards its internal invariants. Never expose child repositories for direct mutation; route every state change through a root method like `order.ChangeItemPrice(itemId, newPrice)`.",
    },
    xp: 50,
  },
  {
    id: "ex-data-29",
    trackId: 6,
    lessonSlug: "ddd-strategic-bounded-contexts",
    tier: "Practitioner",
    category: "DDD & Architecture",
    title: {
      bn: "একই `Customer` শব্দের ৩ অর্থ ও Bounded Context",
      en: "Resolve Conflicting Models with Bounded Contexts",
    },
    scenario: {
      bn: "একই কোম্পানিতে `Billing` টিমের কাছে `Customer` মানে ট্যাক্স আইডি ও ক্রেডিট লিমিট, `Shipping`-এর কাছে ডেলিভারি ঠিকানা, আর `Marketing`-এর কাছে ইমেইল সেগমেন্ট। সবাই মিলে ১টি বিশাল ৪৮-কলামের `Customer` ক্লাস বানালে কী হবে ও সঠিক DDD সমাধান কী?",
      en: "`Billing`, `Shipping`, and `Marketing` each mean something different by `Customer`. What happens if they share one 48-field `Customer` class, and what is the Strategic DDD fix?",
    },
    options: [
      { bn: "সবার ফিল্ড মিলিয়ে `MegaCustomer` বানিয়ে সব সার্ভিসে একই DLL শেয়ার করো", en: "Merge all 48 fields into one shared `MegaCustomer` NuGet/crate" },
      { bn: "সব ফিল্ড `Dictionary<string, object>` করে দিলে কোনো মডেলই লাগবে না", en: "Replace the model with `Dictionary<string, object>` everywhere" },
      { bn: "এরা সব ভিন্ন টিম — শুধু `CustomerId` নিয়ে প্রতিটা কনটেক্সটের ভেতর আলাদা মডেল বানানো যাবে না", en: "DDD forbids referencing another context even by `CustomerId`" },
      { bn: "বিশাল ক্লাস কাপলিং ও বাগ বাড়াবে — প্রতিটি **Bounded Context**-এ নিজের স্পষ্ট **Ubiquitous Language** ও ছোট মডেল রাখো এবং Context Map (ID/Event) দিয়ে যুক্ত করো", en: "One giant model breeds coupling and confusion — define separate **Bounded Contexts** with focused **Ubiquitous Language** models linked via Context Map contracts (IDs/events)" },
    ],
    correctIndex: 3,
    explanation: {
      bn: "প্রতিটি শব্দের অর্থ কেবল তার বাউন্ডেড কনটেক্সটের ভেতরেই নিখুঁত। `BillingAccount`, `Recipient` ও `Lead` আলাদা কনটেক্সটে থাকলে টিমগুলো একে অপরের পরিবর্তন ছাড়াই দ্রুত কাজ করতে পারে!",
      en: "A word is unambiguous only inside its Bounded Context. Separating `BillingAccount`, `Recipient`, and `Subscriber` removes accidental coupling and keeps each team's Ubiquitous Language crisp.",
    },
    xp: 35,
  },
  {
    id: "ex-data-30",
    trackId: 6,
    lessonSlug: "ddd-strategic-bounded-contexts",
    tier: "Expert",
    category: "DDD & Architecture",
    title: {
      bn: "লেগ্যাসি ERP ইন্টিগ্রেশনে Anti-Corruption Layer (ACL)",
      en: "Protect Core Domain with an Anti-Corruption Layer",
    },
    scenario: {
      bn: "তোমার পরিষ্কার নতুন `Order` সার্ভিসকে ১৫ বছরের পুরনো একটি ERP SOAP API-এর সাথে কথা বলতে হচ্ছে, যার পেলোডে `CUST_FLG_09` ও `AMT_NEG_STR`-এর মতো অদ্ভুত কোড ভরা। কোন Strategic DDD প্যাটার্ন তোমার কোর ডোমেইনকে দূষণমুক্ত রাখবে?",
      en: "Your clean `Order` core domain must integrate with a 15-year-old ERP SOAP API emitting cryptic fields like `CUST_FLG_09` and `AMT_NEG_STR`. Which Context Map pattern shields your domain model?",
    },
    options: [
      { bn: "**Anti-Corruption Layer (ACL)** — একটি ট্রান্সলেটর/অ্যাডাপ্টার লেয়ার যা বাইরের নোংরা DTO ও এরর কোড অনুবাদ করে ভেতরে পরিষ্কার ডোমেইন অবজেক্টে রূপান্তর করে", en: "**Anti-Corruption Layer (ACL)** — a dedicated translator/adapter boundary converting ugly external DTOs and error codes into clean internal domain concepts" },
      { bn: "**Conformist** — লেগ্যাসি `CUST_FLG_09` নামগুলো সরাসরি নিজের কোর এন্টিটিতে ব্যবহার করা", en: "**Conformist** — copy `CUST_FLG_09` directly into your core `Order` entity" },
      { bn: "**Shared Kernel** — লেগ্যাসি ERP টিমের সাথে কোর DB টেবিল শেয়ার করে নেওয়া", en: "**Shared Kernel** — let the legacy ERP mutate your core tables directly" },
      { bn: "সব ট্রাফিক UI ব্রাউজার থেকে সরাসরি SOAP সার্ভারে পাঠিয়ে দেওয়া", en: "Let the frontend browser call the legacy ERP SOAP endpoint directly" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "Conformist হলে লেগ্যাসি মডেল তোমার পুরো নতুন সিস্টেমকে বিষিয়ে দেবে। ACL বাউন্ডারিতে একটি পাতলা Facade + Translator বসালে লেগ্যাসি API বদলালেও শুধু ACL আপডেট করতে হয় — কোর ডোমেইন ১০০% পরিচ্ছন্ন থাকে!",
      en: "An ACL isolates legacy vocabulary, quirks, and failures behind a translation layer. Your core domain stays expressive and resilient even if the legacy ERP changes or gets replaced later.",
    },
    xp: 50,
  },
];
