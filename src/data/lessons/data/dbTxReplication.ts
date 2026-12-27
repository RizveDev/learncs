import type { BiText, LessonData } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

export const DB_TX_REPLICATION_LESSONS: LessonData[] = [
  // =========================================================================
  // LESSON 604: db-wal-recovery-aries-compaction
  // =========================================================================
  {
    slug: "db-wal-recovery-aries-compaction",
    stageId: 4,
    order: 604,
    codeMode: "tri-lang",
    title: t(
      "WAL, ARIES ক্র্যাশ রিকভারি ও LSM-Tree Compaction: ডেটাবেস কীভাবে বিদ্যুৎ চলে গেলেও ডেটা বাঁচায়",
      "WAL, ARIES Crash Recovery & LSM-Tree Compaction: Surviving Power Loss and Scaling Writes",
    ),
    shortTitle: t("WAL, ARIES ও LSM Compaction", "WAL, ARIES & LSM Compaction"),
    summary: t(
      "কেন র‍্যান্ডম ডিস্ক পেজ আপডেটের আগে সিকুয়েনশিয়াল Write-Ahead Log (WAL) ও `fsync()` অপরিহার্য, Steal/No-Force বাফার পলিসিতে ARIES কীভাবে Analysis → Redo (Repeating History) → Undo (+ CLR) তিন ধাপে ক্র্যাশ থেকে ফেরে, এবং কীভাবে LSM-Tree MemTable, Immutable SSTable, Bloom Filter ও Size-Tiered বনাম Leveled Compaction দিয়ে Write Amplification ও Read Amplification ব্যালেন্স করে।",
      "Why sequential Write-Ahead Logging (WAL) and `fsync()` must precede random page writes, how ARIES recovers a Steal/No-Force buffer pool in three phases (Analysis → Redo repeating history → Undo with CLRs), and how LSM-Trees pair a MemTable, immutable SSTables, Bloom Filters, and Size-Tiered vs. Leveled Compaction to trade write amplification against read and space amplification.",
    ),
    readMinutes: 28,
    difficulty: "Advanced",
    prerequisites: ["db-slotted-pages-btree-splits"],
    whyItMatters: t(
      "ব্যাংক ট্রান্সফারের মাঝপথে সার্ভারের পাওয়ার কেবল খুলে গেলে B-Tree-এর অর্ধেক স্প্লিট হওয়া পেজ পুরো ইনডেক্স নষ্ট করে দিতে পারে; আবার প্রতি সেকেন্ডে লাখ লাখ টাইম-সিরিজ রাইট এলে B-Tree-এর র‍্যান্ডম পেজ রাইট ডিস্ককে শ্বাসরুদ্ধ করে দেয়। WAL + ARIES রিকভারি ও LSM-Tree Compaction বুঝলে তুমি PostgreSQL/InnoDB বনাম RocksDB/Cassandra-র পারফরম্যান্স, ডিস্ক স্পাইক (compaction storm) ও durability টিউনিং আত্মবিশ্বাসের সাথে করতে পারবে।",
      "Pulling the power cord mid-transfer can leave a half-split B-Tree corrupted on disk, while ingesting millions of writes per second can choke a B-Tree with random page I/O. Mastering WAL + ARIES recovery and LSM-Tree compaction lets you reason about durability, checkpoint stalls, compaction storms, and choosing PostgreSQL/InnoDB vs. RocksDB/Cassandra in production.",
    ),
    mentalModel: {
      heading: t(
        "অ্যাকাউন্ট্যান্ট কখনো ইরেজার ব্যবহার করে না: আগে খাতায় ক্রমিক এন্ট্রি (WAL), পরে মূল বই হালনাগাদ!",
        "Accountants Never Use Erasers: Append to the Ledger (WAL) First, Mutate or Merge Pages Later",
      ),
      paragraphs: [
        t(
          "আগের অধ্যায়ে আমরা দেখেছি B-Tree-তে পেজ ইন-প্লেস (in-place) আপডেট হয়। কিন্তু একটি পেজ স্প্লিট বা ব্যালেন্স ট্রান্সফারে একাধিক ডিস্ক পেজ বদলাতে হয়। মাঝপথে বিদ্যুৎ চলে গেলে অর্ধেক পেজ ডিস্কে লেখা হয়েছে, বাকি অর্ধেক হয়নি! এর সমাধান হলো **Write-Ahead Log (WAL)** — একটি append-only সিকুয়েনশিয়াল ফাইল, যেখানে প্রতিটি পরিবর্তনের একটি ক্রমবর্ধমান **LSN (Log Sequence Number)** থাকে। নিয়মটা কঠোর: **কোনো dirty page ডিস্কে ফ্লাশ করার আগেই তার WAL রেকর্ড ডিস্কে `fsync()` হতে হবে**, আর ট্রানজ্যাকশন কমিট হওয়ার আগেই তার `COMMIT` রেকর্ড WAL-এ ফোর্স হতে হবে (Database Internals Ch 5, pp. 157–160)।",
          "B-Trees update pages in place, yet a page split or bank transfer touches multiple disk pages. A crash mid-operation leaves half-written state on disk. The cure is a **Write-Ahead Log (WAL)**: an immutable, append-only sequential file where every record gets a monotonically increasing **LSN (Log Sequence Number)**. The golden rule: **flush the WAL record to disk before flushing the modified dirty page**, and never acknowledge `COMMIT` until the commit record's LSN is forced to durable storage (Database Internals Ch 5, pp. 157–160).",
        ),
        t(
          "বাফার পুল ম্যানেজার দুইটি পলিসি ঠিক করে (Database Internals p. 162): **Steal** মানে আনকমিটেড ট্রানজ্যাকশনের dirty page র‍্যাম খালি করতে ডিস্কে ফ্লাশ করা যাবে (তাই ক্র্যাশ হলে **Undo** লাগবে); **No-Force** মানে কমিটের সময় সব ডেটা পেজ ডিস্কে ফ্লাশ না করে শুধু WAL ফোর্স করলেই চলবে (তাই ক্র্যাশ হলে **Redo** লাগবে)। আধুনিক ডেটাবেস (PostgreSQL, InnoDB, SQL Server) পারফরম্যান্সের জন্য **Steal / No-Force** ব্যবহার করে, আর ক্র্যাশ রিকভারির জন্য **ARIES** (Mohan et al., 1992) অ্যালগরিদম চালায়।",
          "Buffer pools choose two policies (Database Internals p. 162): **Steal** allows evicting an uncommitted transaction's dirty page to disk (requiring **Undo** on crash); **No-Force** avoids flushing all data pages on commit as long as the WAL is forced (requiring **Redo** on crash). Production RDBMSs choose **Steal / No-Force** for speed and rely on **ARIES** (Mohan et al., 1992) to recover cleanly.",
        ),
        t(
          "ARIES ক্র্যাশের পর তিনটি ধাপে ডেটাবেসকে ঠিক করে (Database Internals p. 164): (১) **Analysis** — শেষ fuzzy checkpoint থেকে WAL স্ক্যান করে Dirty Page Table (কোন পেজ ডার্টি ছিল) এবং Active Transaction Table (কোন ট্রানজ্যাকশনগুলো কমিট হতে পারেনি) পুনর্গঠন করে। (২) **Redo (Repeating History)** — সবচেয়ে পুরোনো `RecLSN` থেকে শুরু করে কমিটেড *এবং* আনকমিটেড সব পরিবর্তন হুবহু আবার চালিয়ে ক্র্যাশের ঠিক আগের মুহূর্তে ফিরে যায় (যে পেজের `PageLSN >= record.LSN`, সেটি স্কিপ করে)। (৩) **Undo** — অসমাপ্ত ট্রানজ্যাকশনগুলোর অপারেশন উল্টো ক্রমে রোলব্যাক করে এবং প্রতিটি আনডু-র জন্য একটি **CLR (Compensation Log Record)** লেখে, যাতে রিকভারির মাঝপথে আবার ক্র্যাশ করলেও একই আনডু দুবার না চলে!",
          "On restart, **ARIES** runs three phases (Database Internals p. 164): (1) **Analysis** scans forward from the last fuzzy checkpoint to rebuild the Dirty Page Table and Active Transaction Table; (2) **Redo (Repeating History)** replays logged changes from the smallest `RecLSN` forward — including uncommitted ones — skipping any page whose `PageLSN >= record.LSN`; (3) **Undo** walks backward rolling back loser transactions and appending **CLRs (Compensation Log Records)** so a second crash during recovery never repeats already-undone work.",
        ),
        t(
          "এবার উল্টো দৃষ্টিভঙ্গি: **LSM-Tree (Log-Structured Merge-Tree)** (DDIA Ch 3, PDF pp. 98–107; Database Internals Ch 7, pp. 220–244)। B-Tree যেখানে র‍্যান্ডম পেজ ইন-প্লেস বদলায়, LSM-Tree সেখানে ডিস্ক ফাইলকে **immutable** রাখে! নতুন রাইট আগে WAL-এ যায় (ক্র্যাশ সেফটির জন্য), তারপর র‍্যামে সাজানো **MemTable**-এ (Red-Black Tree বা SkipList) ঢোকে। MemTable ভরে গেলে সিকুয়েনশিয়াল I/O-তে ডিস্কে **SSTable (Sorted String Table)** হিসেবে ফ্লাশ হয়। ডিলিট মানেও ডিস্ক থেকে মোছা নয় — একটি **Tombstone** মার্কার অ্যাপেন্ড করা! ব্যাকগ্রাউন্ডে **Compaction** একাধিক SSTable-কে merge-sort করে পুরোনো ভার্সন ও Tombstone ছেঁটে ফেলে। **Size-Tiered Compaction** (Cassandra) বড় ফাইল কম রাইট অ্যাম্পলিফিকেশনে মার্জ করে (কিন্তু ডিস্কে ৫০% অতিরিক্ত স্পেস লাগে), আর **Leveled Compaction** (RocksDB, LevelDB) প্রতিটি লেভেলে নন-ওভারল্যাপিং কী-রেঞ্জ রাখে যাতে রিড ফাস্ট হয় ও স্পেস কম লাগে। অস্তিত্বহীন কী খুঁজতে গিয়ে সব SSTable ঘাঁটা ঠেকাতে প্রতিটি SSTable-এর সামনে থাকে একটি **Bloom Filter**!",
          "Now flip the design: **LSM-Trees** (DDIA Ch 3, PDF pp. 98–107; Database Internals Ch 7, pp. 220–244) never overwrite disk files in place. Writes append to a WAL (durability) and insert into an in-memory sorted **MemTable**. When full, the MemTable flushes sequentially as an immutable **SSTable**. Deletes append a **tombstone** record. Background **Compaction** merge-sorts SSTables to drop shadowed values and tombstones: **Size-Tiered Compaction** favors write throughput at the cost of higher temporary space amplification, while **Leveled Compaction** enforces non-overlapping key ranges per level for tighter space and faster point reads. **Bloom Filters** let lookups skip SSTables that definitely do not contain a missing key.",
        ),
      ],
      analogy: t(
        "B-Tree + WAL হলো একটি মুদি দোকানের পাকা হিসাবের খাতা (B-Tree) এবং ক্যাশ কাউন্টারের রসিদ বই (WAL): কাস্টমার টাকা দিলেই আগে দ্রুত রসিদ বইয়ে লিখে `fsync` করো; রাতে দোকান বন্ধ হলে খাতায় তুলবে, আর আগুন লাগলেও রসিদ বই দেখে সব হিসাব ফেরত আনা যাবে! আর LSM-Tree হলো শুধু নতুন নতুন তারিখ-অনুযায়ী সিল করা রসিদের বান্ডেল (SSTable) জমিয়ে রাখা, আর সপ্তাহান্তে পুরোনো বান্ডেলগুলো একসাথে সাজিয়ে-গুছিয়ে নতুন পরিষ্কার বান্ডেল বানানো (Compaction)!",
        "B-Tree + WAL is a master ledger backed by a sequential receipt book: every sale goes into the receipt book first so you can rebuild the ledger after a fire. An LSM-Tree skips updating the ledger in place altogether — it writes sorted receipt bundles (SSTables) sequentially and periodically merges them into clean consolidated volumes (Compaction).",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "ARIES রিকভারির **Redo** ধাপে আমরা কেবল কমিটেড ট্রানজ্যাকশনগুলো রি-প্লে না করে **আনকমিটেড (অসমাপ্ত) ট্রানজ্যাকশনগুলোর** অপারেশনও কেন রি-প্লে ('Repeating History') করি, যেখানে পরের ধাপেই (Undo) সেগুলো আবার মুছে ফেলতে হবে?",
        "In ARIES recovery's **Redo** phase, why do we replay logged changes for **uncommitted** transactions too ('Repeating History'), only to roll them back seconds later in the **Undo** phase?",
      ),
      answer: t(
        "কারণ ডিস্কে থাকা পেজগুলোতে Steal পলিসির ফলে আনকমিটেড পরিবর্তন ও ফিজিক্যাল পেজ-স্ট্রাকচার (যেমন B-Tree স্প্লিট বা লজিক্যাল আনডু-র পূর্বশর্ত) আংশিকভাবে থাকতে পারে। আগে হুবহু ক্র্যাশের মুহূর্তের স্টেটে ফিরে এলে তবেই **Logical Undo** এবং **CLR** নির্ভরযোগ্যভাবে কাজ করতে পারে এবং রিকভারির মাঝে আবার ক্র্যাশ হলেও পুরো প্রক্রিয়া idempotent থাকে!",
        "Because under Steal, disk pages may hold partial physical effects of uncommitted transactions or structural changes. Reconstructing the exact pre-crash state first guarantees that logical Undo and CLRs apply cleanly and remain idempotent even if the database crashes again mid-recovery.",
      ),
    },
    visualizerId: "btree-lsm",
    visualizerIntro: t(
      "B-Tree-এর ইন-প্লেস র‍্যান্ডম আপডেট বনাম LSM-Tree-এর MemTable → SSTable সিকুয়েনশিয়াল ফ্লাশ ও Compaction-এর পার্থক্য নিচের ইন্টারেক্টিভ ভিজ্যুয়ালাইজারে দেখো।",
      "Compare B-Tree in-place updates against LSM-Tree MemTable flushes, SSTable levels, and background compaction in the interactive visualizer below.",
    ),
    codeExample: {
      title: t(
        "মিনি WAL + ARIES 3-Phase রিকভারি এবং LSM SSTable Merge-Compaction (C, Rust ও C#)",
        "Mini WAL + ARIES 3-Phase Recovery & LSM SSTable Merge-Compaction in C, Rust & C#",
      ),
      description: t(
        "একটি append-only WAL থেকে Analysis → Redo → Undo (+ CLR) চালিয়ে আনকমিটেড ট্রানজ্যাকশন রোলব্যাক করা এবং দুটি সাজানো SSTable-কে Tombstone সহ Compaction মার্জ করার বাস্তব কোড তিন ভাষায় দেখো।",
        "Replay an append-only WAL through ARIES Analysis → Redo → Undo (with CLR emission) and merge-compact two sorted SSTables with tombstone pruning in C, Rust, and C#.",
      ),
      c: {
        code: `#include <stdio.h>
#include <stdbool.h>

typedef enum { REC_WRITE, REC_COMMIT, REC_CLR } RecType;

typedef struct {
    int lsn;
    int tx_id;
    RecType type;
    int page_id;
    int before_val;
    int after_val;
} WalRec;

int main(void) {
    // Simulated disk page state at crash (Steal/No-Force: page 0 flushed uncommitted tx 2!)
    int pages[2] = { 999, 10 };   // page 0 has tx2's stolen value 999; page 1 missed tx1's commit 50!
    int page_lsn[2] = { 3, 0 };

    WalRec wal[] = {
        { 1, 1, REC_WRITE,  1, 10,  50  }, // tx1 writes page 1: 10 -> 50
        { 2, 1, REC_COMMIT, -1, 0,  0   }, // tx1 commits (durable in WAL, page 1 not flushed!)
        { 3, 2, REC_WRITE,  0, 100, 999 }, // tx2 writes page 0: 100 -> 999 (stolen to disk, NO COMMIT!)
    };
    int n = 3;

    // 1. ANALYSIS: find loser (uncommitted) transactions
    bool committed[8] = { false };
    for (int i = 0; i < n; i++) {
        if (wal[i].type == REC_COMMIT) committed[wal[i].tx_id] = true;
    }

    // 2. REDO (Repeating History): apply all writes where page_lsn < rec.lsn
    for (int i = 0; i < n; i++) {
        if (wal[i].type == REC_WRITE && page_lsn[wal[i].page_id] < wal[i].lsn) {
            pages[wal[i].page_id] = wal[i].after_val;
            page_lsn[wal[i].page_id] = wal[i].lsn;
            printf("[REDO] LSN %d -> page[%d] = %d\\n", wal[i].lsn, wal[i].page_id, wal[i].after_val);
        }
    }

    // 3. UNDO: reverse scan loser transactions & emit CLR
    int next_lsn = 4;
    for (int i = n - 1; i >= 0; i--) {
        if (wal[i].type == REC_WRITE && !committed[wal[i].tx_id]) {
            pages[wal[i].page_id] = wal[i].before_val;
            page_lsn[wal[i].page_id] = next_lsn;
            printf("[UNDO + CLR LSN %d] rolled back tx%d on page[%d] -> %d\\n",
                   next_lsn++, wal[i].tx_id, wal[i].page_id, wal[i].before_val);
        }
    }

    printf("Recovered pages: page[0]=%d, page[1]=%d\\n", pages[0], pages[1]);
    return 0;
}`,
        note: t(
          "লক্ষ্য করো: `page[1]` ডিস্কে ফ্লাশ হয়নি তবু Redo তাকে `50`-এ ফিরিয়ে এনেছে (No-Force), আর `page[0]`-এ tx2-এর আনকমিটেড `999` ডিস্কে চলে গিয়েছিল (Steal) যা Undo + CLR দিয়ে `100`-এ ফিরিয়ে আনা হয়েছে!",
          "Notice both halves of Steal/No-Force: `page[1]` missed disk flush yet Redo restored `50`, while `page[0]` had uncommitted `999` stolen to disk and Undo + CLR rolled it back to `100`.",
        ),
        runCmd: "gcc -O2 -Wall aries_wal.c -o aries_wal && ./aries_wal",
      },
      rust: {
        code: `#[derive(Debug, Clone)]
struct Entry {
    key: &'static str,
    ts: u64,
    value: Option<&'static str>, // None == Tombstone
}

fn compact_sstables(newer: &[Entry], older: &[Entry], drop_tombstones: bool) -> Vec<Entry> {
    let (mut i, mut j) = (0, 0);
    let mut out = Vec::with_capacity(newer.len() + older.len());

    while i < newer.len() && j < older.len() {
        let pick = if newer[i].key < older[j].key {
            i += 1; &newer[i - 1]
        } else if older[j].key < newer[i].key {
            j += 1; &older[j - 1]
        } else {
            // Same key: higher timestamp wins, shadowed entry discarded!
            let winner = if newer[i].ts >= older[j].ts { &newer[i] } else { &older[j] };
            i += 1; j += 1;
            winner
        };
        if !(drop_tombstones && pick.value.is_none()) {
            out.push(pick.clone());
        }
    }
    for e in &newer[i..] { if !(drop_tombstones && e.value.is_none()) { out.push(e.clone()); } }
    for e in &older[j..] { if !(drop_tombstones && e.value.is_none()) { out.push(e.clone()); } }
    out
}

fn main() {
    let l0_newer = vec![
        Entry { key: "acct:1", ts: 20, value: Some("500") },
        Entry { key: "acct:2", ts: 21, value: None }, // Tombstone!
    ];
    let l1_older = vec![
        Entry { key: "acct:1", ts: 10, value: Some("100") },
        Entry { key: "acct:2", ts: 12, value: Some("250") },
        Entry { key: "acct:3", ts: 15, value: Some("700") },
    ];
    let compacted = compact_sstables(&l0_newer, &l1_older, true); // bottommost level drops tombstones
    for e in compacted {
        println!("{} @ts={} => {:?}", e.key, e.ts, e.value);
    }
}`,
        note: t(
          "Rust-এর `Option<&str>` দিয়ে Tombstone (`None`) টাইপ-সেফভাবে প্রকাশ করা হয়েছে। `drop_tombstones = true` কেবল তখনই নিরাপদ যখন এটি সবচেয়ে নিচের লেভেল (bottommost level) হয় — নইলে নিচের পুরোনো SSTable থেকে ডিলিট হওয়া ডেটা 'জম্বি' হয়ে ফিরে আসবে!",
          "Rust models tombstones cleanly via `Option<&str>` (`None`). Only the bottommost compaction level may safely drop tombstones — dropping them higher up would resurrect stale values from deeper SSTables!",
        ),
        runCmd: "rustc -O lsm_compact.rs && ./lsm_compact",
      },
      csharp: {
        code: `using System;
using System.Collections;

public sealed class SimpleBloomFilter
{
    private readonly BitArray _bits;
    private readonly int _m;

    public SimpleBloomFilter(int bitCount)
    {
        _m = bitCount;
        _bits = new BitArray(bitCount);
    }

    private (int h1, int h2) Hashes(string key)
    {
        unchecked
        {
            uint a = 2166136261u, b = 5381u;
            foreach (char c in key)
            {
                a = (a ^ c) * 16777619u; // FNV-1a
                b = ((b << 5) + b) + c;  // djb2
            }
            return ((int)(a % (uint)_m), (int)(b % (uint)_m));
        }
    }

    public void Add(string key)
    {
        var (h1, h2) = Hashes(key);
        _bits[h1] = true;
        _bits[h2] = true;
    }

    // False => DEFINITELY NOT in SSTable (0 disk reads!)
    // True  => PROBABLY in SSTable (check sparse index on disk)
    public bool MightContain(string key)
    {
        var (h1, h2) = Hashes(key);
        return _bits[h1] && _bits[h2];
    }
}

public static class Program
{
    public static void Main()
    {
        var bf = new SimpleBloomFilter(64);
        bf.Add("order:1001");
        bf.Add("order:1002");

        Console.WriteLine($"order:1001 -> {bf.MightContain("order:1001")}");
        Console.WriteLine($"order:9999 -> {bf.MightContain("order:9999")}");
    }
}`,
        note: t(
          "Bloom Filter কখনো **False Negative** দেয় না — `MightContain == false` মানে ওই SSTable-এ কী-টি নেই-ই, ফলে ডিস্ক রিড পুরোপুরি এড়ানো যায়! তবে হ্যাশ কলিশনের কারণে অল্প হারে **False Positive** হতে পারে।",
          "A Bloom Filter guarantees zero **false negatives**: `false` lets the LSM engine skip that SSTable with zero disk I/O, while occasional **false positives** merely trigger one extra index lookup.",
        ),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: t("WAL-এর গোল্ডেন রুল (Write-Ahead)", "The Write-Ahead Golden Rule"),
        detail: t(
          "ডেটা পেজ ডিস্কে ফ্লাশ করার আগেই সংশ্লিষ্ট WAL রেকর্ড `fsync()` হতে হবে এবং `COMMIT` রেকর্ড WAL-এ না নামা পর্যন্ত ট্রানজ্যাকশন কমিটেড বলা যাবে না।",
          "WAL records must hit durable storage (`fsync`) before their corresponding dirty pages flush, and before acknowledging `COMMIT`.",
        ),
      },
      {
        title: t("Steal/No-Force ও ARIES-এর ৩ ধাপ", "Steal/No-Force & ARIES 3 Phases"),
        detail: t(
          "Analysis (ডার্টি পেজ ও অসমাপ্ত tx খোঁজা) → Redo (Repeating History, `PageLSN` চেক) → Undo (উল্টো ক্রমে রোলব্যাক + CLR লেখা) — রিকভারি নিজেই ক্র্যাশ-সেফ।",
          "Analysis rebuilds state from the fuzzy checkpoint; Redo repeats history using `PageLSN` checks; Undo reverses losers while logging CLRs for crash-safe recovery.",
        ),
      },
      {
        title: t("B-Tree বনাম LSM-Tree ট্রেড-অফ", "B-Tree vs. LSM-Tree Trade-Off"),
        detail: t(
          "B-Tree রিড-অপ্টিমাইজড ও predictable ল্যাটেন্সি দেয় কিন্তু র‍্যান্ডম রাইট ও পেজ রাইট অ্যাম্পলিফিকেশন বেশি; LSM-Tree সিকুয়েনশিয়াল রাইটে দুর্দান্ত কিন্তু ব্যাকগ্রাউন্ড Compaction I/O ও tail latency স্পাইক সামলাতে হয়।",
          "B-Trees offer predictable reads and in-place row locking at the cost of random writes; LSM-Trees excel at sequential write throughput and density but pay background compaction I/O.",
        ),
      },
      {
        title: t("Size-Tiered বনাম Leveled Compaction + Bloom Filter", "Size-Tiered vs. Leveled Compaction + Bloom Filters"),
        detail: t(
          "Size-Tiered রাইট-বান্ধব কিন্তু স্পেস অ্যাম্পলিফিকেশন বেশি; Leveled প্রতিটি লেভেলে নন-ওভারল্যাপিং রেঞ্জ রেখে স্পেস ও রিড কমায়। Bloom Filter অস্তিত্বহীন কী-র জন্য অযথা SSTable রিড ঠেকায়।",
          "Size-Tiered favors writes with higher space overhead; Leveled keeps non-overlapping key ranges per level for tighter space and reads. Bloom filters eliminate unnecessary SSTable reads for missing keys.",
        ),
      },
    ],
    tradeoffs: [
      {
        label: t("WAL Durability (`fsync`)", "WAL Durability (`fsync`)"),
        c: t("সরাসরি `fsync(fd)` / `fdatasync(fd)` ও `O_DIRECT`", "Direct `fsync(fd)` / `fdatasync(fd)` & `O_DIRECT`"),
        rust: t("`File::sync_data()` / `sync_all()` + `Result` এরর হ্যান্ডলিং", "`File::sync_data()` / `sync_all()` with mandatory `Result` handling"),
        csharp: t("`FileStream.Flush(flushToDisk: true)` / `RandomAccess.Write`", "`FileStream.Flush(flushToDisk: true)` / `RandomAccess.Write`"),
      },
      {
        label: t("MemTable ডেটা স্ট্রাকচার", "In-Memory MemTable Structure"),
        c: t("কাস্টম SkipList বা Red-Black Tree (জিরো অ্যালোকেশন এরিনা)", "Custom arena-allocated SkipList or Red-Black Tree"),
        rust: t("`BTreeMap<K, V>` বা lock-free `crossbeam-skiplist`", "`BTreeMap<K, V>` or lock-free `crossbeam-skiplist`"),
        csharp: t("`SortedDictionary<K, V>` বা `ConcurrentDictionary` + সর্টেড স্ন্যাপশট", "`SortedDictionary<K, V>` or immutable sorted snapshot"),
      },
      {
        label: t("Compaction মেমোরি ও GC প্রভাব", "Compaction Memory & GC Impact"),
        c: t("ম্যানুয়াল বাফার পুল — কোনো GC pause নেই", "Manual buffer pools — zero GC pauses"),
        rust: t("স্ট্রিমিং ইটারেটর + জিরো-কপি স্লাইস — প্রেডিক্টেবল ল্যাটেন্সি", "Streaming iterators + zero-copy slices — predictable tail latency"),
        csharp: t("`ArrayPool<byte>` + `Span<byte>` ব্যবহার না করলে Gen2 GC স্পাইক", "Use `ArrayPool<byte>` + `Span<byte>` to avoid Gen2 GC spikes"),
      },
    ],
    quiz: [
      {
        id: "db-wal-q1",
        question: t(
          "একটি ডেটাবেস যদি **Steal / No-Force** বাফার পুল পলিসি ব্যবহার করে (যেমন PostgreSQL বা InnoDB), তবে ক্র্যাশ রিকভারির সময় কোন দুটি অপারেশনই অপরিহার্য?",
          "When a database uses a **Steal / No-Force** buffer pool policy (like PostgreSQL or InnoDB), which recovery capabilities are required?",
        ),
        options: [
          t("শুধু Undo, কারণ সব কমিটেড পেজ আগেই ফ্লাশ হয়ে যায়", "Undo only, because all committed pages are flushed on commit"),
          t("শুধু Redo, কারণ আনকমিটেড পেজ কখনো ডিস্কে যায় না", "Redo only, because uncommitted pages never reach disk"),
          t("**Redo এবং Undo দুটোই** — No-Force-এর কারণে কমিটেড ডেটা ফেরাতে Redo, আর Steal-এর কারণে আনকমিটেড ডার্টি পেজ মুছতে Undo লাগে!", "**Both Redo and Undo** — Redo restores committed changes not yet flushed (No-Force), and Undo rolls back uncommitted pages evicted to disk (Steal)"),
          t("কোনোটিরই দরকার নেই, শুধু Shadow Paging যথেষ্ট", "Neither; a simple file checksum suffices"),
        ],
        correctIndex: 2,
        explanation: t(
          "Database Internals Ch 5 (pp. 162–164): Steal মানে আনকমিটেড পেজ ডিস্কে যেতে পারে (Undo চাই), আর No-Force মানে কমিটের সময় ডেটা পেজ ডিস্কে না-ও যেতে পারে (Redo চাই)।",
          "Steal permits evicting uncommitted dirty pages (requiring Undo), while No-Force avoids forcing data pages on commit (requiring Redo).",
        ),
      },
      {
        id: "db-wal-q2",
        question: t(
          "ARIES-এ Undo ধাপে প্রতিটি রোলব্যাক অপারেশনের জন্য **CLR (Compensation Log Record)** লেখা হয় কেন?",
          "Why does ARIES append a **CLR (Compensation Log Record)** to the WAL for every rollback step during the Undo phase?",
        ),
        options: [
          t("রিকভারির মাঝপথে আবার ক্র্যাশ হলে যেন ইতিমধ্যে সম্পন্ন হওয়া Undo কাজগুলো দ্বিতীয়বার না চলে এবং রিকভারি idempotent থাকে!", "So if the database crashes again mid-recovery, already-completed Undo actions are never repeated and recovery remains idempotent"),
          t("WAL ফাইলের সাইজ অর্ধেক কমানোর জন্য", "To compress the WAL file size by 50%"),
          t("Analysis ধাপটি পুরোপুরি বাদ দেওয়ার জন্য", "To skip the Analysis phase completely"),
          t("Bloom Filter পুনর্গঠনের জন্য", "To rebuild SSTable Bloom Filters"),
        ],
        correctIndex: 0,
        explanation: t(
          "Database Internals p. 159 & p. 164: CLR নিজেই redo-only রেকর্ড হিসেবে লগে থাকে; তাই রিকভারির সময় দ্বিতীয়বার ক্র্যাশ হলেও Redo ধাপে CLR-গুলো পুনরায় চালানো হয় এবং Undo আর আগের কাজ রিপিট করে না।",
          "CLRs record completed undo actions in the WAL so a second crash during recovery replays them in Redo and skips repeating the same undo.",
        ),
      },
      {
        id: "db-wal-q3",
        question: t(
          "Database Internals (p. 158) আলোচিত **'PostgreSQL vs. `fsync()`'** বাগটিতে লিনাক্স কার্নেলের কোন আচরণের কারণে ডেটা লস বা করাপশনের ঝুঁকি তৈরি হয়েছিল?",
          "In the famous **PostgreSQL vs. `fsync()`** issue (Database Internals p. 158), what Linux kernel behavior risked silent data loss?",
        ),
        options: [
          t("`fsync()` কখনো রিটার্ন করে না", "`fsync()` hangs forever on NVMe drives"),
          t("`fsync()` কেবল প্রথম 4 KB ফ্লাশ করে", "`fsync()` only flushes the first 4 KB"),
          t("`fsync()` সবসময় WAL ফাইল ডিলিট করে দেয়", "`fsync()` truncates the WAL automatically"),
          t("I/O এরর হওয়ার পরও কার্নেল ডার্টি পেজের dirty flag মুছে ফেলে এবং কেবল তখন খোলা file descriptor-কেই এরর জানায় — ফলে পরের `fsync()` মিথ্যা সাফল্য (success) ফেরত দিতে পারে!", "After an I/O error, the kernel cleared the page's dirty flag and reported the error only to currently open FDs, letting a subsequent `fsync()` appear to succeed despite lost writes"),
        ],
        correctIndex: 3,
        explanation: t(
          "Database Internals p. 158: চেকপয়েন্টার সব ফাইল সবসময় খুলে রাখে না; তাই ডার্টি ফ্ল্যাগ মুছে গেলে ডেটা ডিস্কে না লেখা হলেও পরের `fsync()` কোনো এরর না দেখিয়েই চেকপয়েন্ট সফল ধরে নিতে পারত!",
          "Because the kernel cleared dirty bits on failed writeback and didn't report prior errors to newly opened FDs, a checkpointer could assume data was durable when it had been lost.",
        ),
      },
      {
        id: "db-wal-q4",
        question: t(
          "LSM-Tree-তে একটি কী ডিলিট (`DELETE key`) করার সময় ডিস্ক থেকে সঙ্গে সঙ্গে রো মুছে না ফেলে **Tombstone** লেখা হয় কেন, এবং Tombstone কখন নিরাপদে মুছে ফেলা যায়?",
          "Why does an LSM-Tree write a **Tombstone** instead of erasing a key in place, and when can that tombstone be safely discarded?",
        ),
        options: [
          t("ডিলিট করার ১ সেকেন্ড পরেই MemTable-এ মুছে ফেলা যায়", "It can be discarded in the MemTable after 1 second"),
          t("কারণ SSTable গুলো immutable; আর Tombstone কেবল তখনই মুছে ফেলা নিরাপদ যখন Compaction **সবচেয়ে নিচের লেভেলে (bottommost level)** পৌঁছে নিশ্চিত হয় নিচে ওই কী-র আর কোনো পুরোনো ভার্সন নেই!", "Because SSTables are immutable; a tombstone can only be dropped during compaction at the **bottommost level** where no older version of that key can exist"),
          t("Tombstone কখনোই মোছা যায় না, ডিস্কে চিরকাল থাকে", "Tombstones can never be removed and stay forever"),
          t("শুধু Bloom Filter ভরে গেলে Tombstone মোছা হয়", "Tombstones are dropped whenever the Bloom Filter fills up"),
        ],
        correctIndex: 1,
        explanation: t(
          "উপরের লেভেলে Tombstone মুছে ফেললে নিচের পুরোনো SSTable-এ থাকা ডিলিট হওয়া ডেটা আবার রিডে ফেরত চলে আসবে (resurrection bug)!",
          "Dropping a tombstone before the bottommost level would expose an older copy of the deleted key in a deeper SSTable (data resurrection).",
        ),
      },
      {
        id: "db-wal-q5",
        question: t(
          "**Size-Tiered Compaction** বনাম **Leveled Compaction** (DDIA Ch 3, PDF p. 103)-এর মূল ট্রেড-অফ কী?",
          "What is the core trade-off between **Size-Tiered** and **Leveled Compaction** (DDIA Ch 3, PDF p. 103)?",
        ),
        options: [
          t("Size-Tiered কেবল SQL-এ কাজ করে, Leveled কেবল NoSQL-এ", "Size-Tiered works only for SQL; Leveled works only for NoSQL"),
          t("Leveled Compaction-এ কোনো WAL লাগে না", "Leveled Compaction eliminates the need for a WAL"),
          t("Size-Tiered রাইট অ্যাম্পলিফিকেশন কম রাখে কিন্তু কম্প্যাকশনের সময় অনেক অতিরিক্ত ডিস্ক স্পেস ও বেশি SSTable রিড নেয়; Leveled প্রতিটি লেভেলে নন-ওভারল্যাপিং কী-রেঞ্জ রেখে স্পেস ও রিড কমায় কিন্তু রাইট অ্যাম্পলিফিকেশন বেশি হয়!", "Size-Tiered reduces write amplification at the cost of higher temporary space usage and read amplification; Leveled enforces non-overlapping key ranges per level for lower space/read amplification at higher write amplification"),
          t("দুটির পারফরম্যান্স হুবহু এক", "Both have identical read, write, and space amplification"),
        ],
        correctIndex: 2,
        explanation: t(
          "DDIA Ch 3 & Database Internals Ch 7: Leveled Compaction (RocksDB/LevelDB) ছোট ছোট ফিক্সড-সাইজ SSTable-এ রেঞ্জ ভাগ করে স্পেস বাঁচায়, আর Size-Tiered (Cassandra) বড় টেবিল একসাথে মার্জ করে রাইট-হেভি লোডে ভালো করে।",
          "Leveled compaction keeps space and read amplification tight via non-overlapping sorted runs, whereas size-tiered compaction favors write-heavy workloads with higher space overhead.",
        ),
      },
      {
        id: "db-wal-q6",
        question: t(
          "LSM-Tree-তে যে কী ডেটাবেসে **নেই** (`GET nonexistent_key`), তার লুকআপ দ্রুত করতে **Bloom Filter** কীভাবে সাহায্য করে?",
          "How does a **Bloom Filter** speed up lookups for keys that **do not exist** in an LSM-Tree?",
        ),
        options: [
          t("Bloom Filter `false` বললে নিশ্চিতভাবে ওই SSTable-এ কী-টি নেই — তাই ডিস্ক রিড ছাড়াই সেই SSTable স্কিপ করা যায়!", "If the Bloom Filter returns `false`, the key is guaranteed absent from that SSTable, skipping disk I/O completely"),
          t("Bloom Filter পুরো ডেটাবেসকে র‍্যামে ক্যাশ করে রাখে", "It caches every key and value in RAM"),
          t("Bloom Filter সবসময় ১০০% নির্ভুলভাবে বলে কী কোথায় আছে (কোনো False Positive নেই)", "It has zero false positives and points directly to the exact byte offset"),
          t("Bloom Filter রাইট অ্যাম্পলিফিকেশন শূন্যে নামিয়ে আনে", "It reduces write amplification to zero"),
        ],
        correctIndex: 0,
        explanation: t(
          "DDIA Ch 3 (PDF p. 102): Bloom Filter-এ কখনো false negative হয় না; তাই `false` পেলেই অপ্রয়োজনীয় SSTable রিড বাদ দেওয়া যায়।",
          "Because Bloom Filters have zero false negatives, a negative check immediately skips probing that SSTable on disk.",
        ),
      },
    ],
    furtherReading: [
      {
        title: "Database Internals",
        author: "Alex Petrov",
        section: t(
          "Ch 5: Transaction Processing and Recovery (WAL, LSN, Fuzzy Checkpoints, Steal/No-Force, ARIES, `fsync()` — PDF পৃ. ১৫৭–১৬৫) এবং Ch 7: Log-Structured Storage (LSM Trees, Merge-Iteration, Tombstones, Compaction — PDF পৃ. ২২০–২৪৫)",
          "Ch 5: Transaction Processing and Recovery (WAL, LSN, Fuzzy Checkpoints, Steal/No-Force, ARIES, `fsync()` — PDF pp. 157–165) & Ch 7: Log-Structured Storage (LSM Trees, Merge-Iteration, Tombstones, Compaction — PDF pp. 220–245)",
        ),
      },
      {
        title: "Designing Data-Intensive Applications (DDIA, 2017 Final Ed.)",
        author: "Martin Kleppmann",
        section: t(
          "Ch 3: Storage and Retrieval (SSTables, LSM-Trees, Bloom Filters, Size-Tiered vs Leveled Compaction, B-Trees vs LSM-Trees — PDF পৃ. ৯১–১১২, বই পৃ. ৬৯–৯০)",
          "Ch 3: Storage and Retrieval (SSTables, LSM-Trees, Bloom Filters, Size-Tiered vs. Leveled Compaction, B-Trees vs. LSM-Trees — PDF pp. 91–112, book pp. 69–90)",
        ),
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে: স্টোরেজ ও রিকভারির ৫টি মূল শব্দ", "Before You Start: 5 Core Storage & Recovery Terms"),
        intro: t("WAL, ARIES ও LSM-Tree বুঝতে এই পাঁচটি শব্দ পরিষ্কার থাকা জরুরি।", "Master these five terms before diving into recovery and compaction internals."),
        terms: [
          { term: "LSN (Log Sequence Number)", meaning: t("WAL-এর প্রতিটি রেকর্ডের ক্রমবর্ধমান আইডি; প্রতিটি ডিস্ক পেজের হেডারেও তার সর্বশেষ প্রয়োগকৃত `PageLSN` থাকে।", "Monotonically increasing ID for each WAL record; data pages store `PageLSN` to track the latest applied change.") },
          { term: "Fuzzy Checkpoint", meaning: t("ডেটাবেস না থামিয়েই ব্যাকগ্রাউন্ডে ডার্টি পেজ ফ্লাশ করে `begin_checkpoint` ও `end_checkpoint` রেকর্ড লেখা।", "Non-blocking checkpointing that logs dirty page/transaction tables and flushes asynchronously.") },
          { term: "CLR (Compensation Log Record)", meaning: t("Undo ধাপে রোলব্যাক করা প্রতিটি কাজের redo-only লগ রেকর্ড, যাতে দ্বিতীয় ক্র্যাশে কাজটি রিপিট না হয়।", "A redo-only WAL record logging an undo step so repeated crashes during recovery never re-undo.") },
          { term: "SSTable (Sorted String Table)", meaning: t("ডিস্কে সংরক্ষিত immutable, কী-অনুযায়ী সাজানো ডেটা ফাইল (সাথে স্পার্স ইনডেক্স ও Bloom Filter)।", "An immutable, key-sorted on-disk file paired with a sparse index and Bloom Filter.") },
          { term: "Write / Read / Space Amplification", meaning: t("একটি লজিক্যাল রাইট/রিড/ডেটার বিপরীতে ডিস্কে প্রকৃত যত গুণ বেশি বাইট লেখা, পড়া বা জায়গা দখল হয়।", "The multiplier of actual disk bytes written, read, or stored per logical operation or byte of live data.") },
        ],
      },
      naiveExample: {
        heading: t("নাইভ কোড: WAL ছাড়া সরাসরি ডেটা ফাইলে `pwrite()` এবং `fsync()` ভুলে যাওয়া!", "Naive Code: Overwriting Data Pages Directly Without a WAL or `fsync()`"),
        intro: t("ধরো একটি ব্যাংক ট্রান্সফারে `from_acct` থেকে ১০০ টাকা কেটে `to_acct`-এ যোগ করা হচ্ছে — WAL ছাড়া সরাসরি ফাইলে লিখলে কী ঘটে?", "Suppose a transfer debits `from_acct` and credits `to_acct` directly in the data file without a WAL:"),
        lang: "c",
        code: `void naive_transfer(int fd, off_t from_off, off_t to_off, int amount) {
    int from_bal = 0, to_bal = 0;
    pread(fd, &from_bal, sizeof(int), from_off);
    pread(fd, &to_bal, sizeof(int), to_off);

    from_bal -= amount;
    pwrite(fd, &from_bal, sizeof(int), from_off);
    // <--- POWER LOSS RIGHT HERE! ---
    to_bal += amount;
    pwrite(fd, &to_bal, sizeof(int), to_off);
    // Also no fsync(): OS page cache may reorder or drop writes!
}`,
        output: `Before crash: from=500, to=200 (total=700)
After power loss mid-function:
  from=400, to=200 (total=600 -> 100 Taka vanished permanently!)`,
        whyItFailed: [
          t("দুটি আলাদা ডিস্ক অফসেটে `pwrite()` অ্যাটমিক নয়; মাঝপথে বিদ্যুৎ গেলে ডেটা অর্ধেক লেখা অবস্থায় থেকে যায় (torn transaction)।", "Two separate `pwrite()` calls are not atomic; a crash between them permanently loses money."),
          t("`fsync()` না থাকায় OS page cache রাইটগুলো নিজের ইচ্ছামতো রিঅর্ডার করতে পারে বা র‍্যামেই রেখে দিতে পারে।", "Without `fsync()`, the OS page cache may reorder or lose buffered writes on power failure."),
          t("কোনো `before_image` লগ না থাকায় রিস্টার্টের পর অর্ধেক কাজ রোলব্যাক করার কোনো উপায়ই নেই!", "With no logged before-image, restart has no way to undo the partial debit."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: Append-Only WAL + Checksum + `fsync()`", "Step 1: Append-Only WAL with CRC32 Checksum & `fsync()`"),
          explain: t("প্রতিটি পরিবর্তনের আগে `LSN`, `tx_id`, `before/after`, এবং `CRC32` চেকসাম সিকুয়েনশিয়ালি WAL-এ লিখে `fsync()` করো। ক্র্যাশের সময় অর্ধেক লেখা টেইল রেকর্ড চেকসাম ফেল করলেই নিরাপদে ট্রাঙ্কেট করা যায়।", "Append `LSN`, `tx_id`, before/after payload, and a CRC32 checksum sequentially to the WAL and `fsync()`. Partial tail writes on crash fail checksum validation and are safely truncated."),
          lang: "c",
          code: `typedef struct {
    uint64_t lsn;
    uint32_t tx_id;
    uint32_t page_id;
    int32_t  before_val;
    int32_t  after_val;
    uint32_t crc32; // protects against torn tail write!
} WalDiskRecord;`,
          output: `WAL record #1042 appended (28 bytes, CRC32=0x9A4F21C0) -> fsync() OK`,
          breakdown: [
            t("সিকুয়েনশিয়াল অ্যাপেন্ড HDD ও SSD উভয়েই র‍্যান্ডম পেজ রাইটের চেয়ে কয়েক গুণ দ্রুত।", "Sequential appends are orders of magnitude faster than random page writes."),
            t("CRC32 চেকসাম অর্ধেক লেখা (torn) WAL রেকর্ড শনাক্ত করে।", "CRC32 detects torn WAL records written right as power failed."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: ARIES-এ `PageLSN` দিয়ে Idempotent Redo", "Step 2: Idempotent Redo via `PageLSN` Comparison"),
          explain: t("Redo ধাপে প্রতিটি পেজের হেডারে থাকা `PageLSN` পরীক্ষা করা হয়: যদি `page.lsn >= rec.lsn` হয়, তবে পরিবর্তনটি ক্র্যাশের আগেই ডিস্কে পৌঁছে গেছে — তাই আর দ্বিতীয়বার প্রয়োগ করা হয় না।", "During Redo, each page header's `PageLSN` is checked: if `page.lsn >= rec.lsn`, the update already reached disk before the crash and is skipped."),
          lang: "rust",
          code: `fn redo_record(page: &mut Page, rec: &WalRec) {
    if page.page_lsn >= rec.lsn {
        return; // Already persisted before crash -> skip!
    }
    page.apply_physical(rec.offset, &rec.after_bytes);
    page.page_lsn = rec.lsn;
}`,
          output: `LSN 101 skipped (PageLSN=105 >= 101); LSN 106 replayed -> PageLSN=106`,
          breakdown: [
            t("`PageLSN` চেকের কারণে Redo পুরোপুরি **idempotent** — যতবারই চালানো হোক ফলাফল এক।", "The `PageLSN` guard makes Redo strictly idempotent across repeated crashes."),
            t("ফিজিক্যাল রিডো দ্রুত পেজ স্টেট ফিরিয়ে আনে।", "Physical redo restores disk pages quickly without re-running query logic."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: LSM-Tree MemTable → Immutable SSTable Flush", "Step 3: LSM-Tree MemTable Freeze & Sequential SSTable Flush"),
          explain: t("রাইট প্রথমে WAL + Active MemTable-এ যায়। MemTable সাইজ সীমা (যেমন 64 MB) ছুঁলে সেটিকে immutable করে নতুন MemTable চালু হয়, আর ব্যাকগ্রাউন্ড থ্রেড পুরোনোটিকে সাজানো অবস্থায় সিকুয়েনশিয়াল SSTable-এ ফ্লাশ করে।", "Writes hit WAL + Active MemTable. Once the MemTable reaches its threshold (e.g., 64 MB), it freezes into an immutable MemTable while a fresh one takes writes, and a background worker flushes it sequentially into an L0 SSTable."),
          lang: "csharp",
          code: `// Freeze active MemTable and flush sorted entries sequentially
var frozen = Interlocked.Exchange(ref _activeMemTable, new SortedDictionary<string, string?>());
using var writer = new StreamWriter("sst_L0_00042.dat");
foreach (var (k, v) in frozen)
{
    writer.WriteLine(v is null ? $"{k}\\t<TOMBSTONE>" : $"{k}\\t{v}");
}
writer.Flush(); // + fsync + manifest update`,
          output: `Flushed 64 MB MemTable -> sst_L0_00042.dat in 1 sequential pass`,
          breakdown: [
            t("ফ্লাশ চলাকালীন নতুন রাইট ব্লক হয় না — নতুন Active MemTable-এ ঢুকতে থাকে।", "Incoming writes never stall during flush because they go to the new active MemTable."),
            t("ডিস্কে SSTable সিকুয়েনশিয়ালি লেখা হয়, কোনো র‍্যান্ডম সিক নেই।", "Disk I/O is purely sequential with zero random seeks."),
          ],
        },
      ],
      symbolWarning: {
        title: t("সতর্কতা: যে ৩টি স্টোরেজ সিগন্যাল ও ফ্ল্যাগ ভুল বুঝলে ডেটা হারায়", "Warning: 3 Storage Signals That Cause Silent Data Loss If Misread"),
        items: [
          {
            symbol: "write() vs fsync()",
            context: t("POSIX / Windows ফাইল I/O", "POSIX / Windows file I/O"),
            meaning: t("`write()` শুধু OS page cache-এ কপি করেই সফল বলে দেয়; ডিস্ক কন্ট্রোলার পর্যন্ত নামাতে `fsync()` / `Flush(true)` বাধ্যতামূলক।", "`write()` only copies into OS RAM buffers; `fsync()` / `Flush(true)` is required for durability."),
          },
          {
            symbol: "Tombstone",
            context: t("LSM-Tree ডিলিট অপারেশন", "LSM-Tree deletion marker"),
            meaning: t("এটি কোনো ফাঁকা মান নয় — এটি একটি বিশেষ ডিলিট রেকর্ড, যা bottommost compaction-এর আগে মুছে ফেললে ডিলিট করা ডেটা আবার জীবিত হয়!", "A special delete sentinel; dropping it before bottommost compaction resurrects deleted keys!"),
          },
          {
            symbol: "L0 Overlapping Ranges",
            context: t("Leveled Compaction-এর Level 0", "Level 0 in Leveled Compaction"),
            meaning: t("L1+ লেভেলে SSTable-গুলোর কী-রেঞ্জ নন-ওভারল্যাপিং হলেও, **L0-এর SSTable গুলো ওভারল্যাপ করে** — তাই রিডে সব L0 ফাইল চেক করতে হয়!", "Unlike L1+, L0 SSTables have overlapping key ranges, so reads must check every L0 file (using Bloom Filters)."),
          },
        ],
      },
      traps: [
        {
          title: t("ফাঁদ ১: WAL-এ শুধু `write()` করে `fsync()` না করা", "Trap 1: Calling `write()` on WAL Without `fsync()`"),
          severity: "crash",
          lang: "c",
          incorrectCode: `write(wal_fd, &commit_rec, sizeof(commit_rec));
// Acknowledging COMMIT before fsync()!
return TX_COMMITTED;`,
          errorOutput: `Power failure 200ms later: OS page cache lost -> committed transaction vanished!`,
          correctCode: `if (write(wal_fd, &commit_rec, sizeof(commit_rec)) != sizeof(commit_rec)
    || fdatasync(wal_fd) != 0) {
    return TX_IO_ERROR; // Never claim committed on failed sync!
}
return TX_COMMITTED;`,
          explanation: t("`fdatasync()` সফল না হওয়া পর্যন্ত ক্লায়েন্টকে `COMMIT` জানানো যাবে না; Group Commit দিয়ে একাধিক ট্রানজ্যাকশন এক `fsync()`-এ ব্যাচ করা যায়।", "Never acknowledge `COMMIT` before `fdatasync()` succeeds; use group commit to amortize sync latency across concurrent transactions."),
        },
        {
          title: t("ফাঁদ ২: LSM Compaction-এ উপরের লেভেলেই Tombstone ফেলে দেওয়া", "Trap 2: Dropping Tombstones Above the Bottommost Level"),
          severity: "crash",
          lang: "rust",
          incorrectCode: `// Compaction between L0 and L1 (L2 still exists below!)
if entry.value.is_none() {
    continue; // BUG: drops tombstone while L2 still holds old value!
}`,
          errorOutput: `GET deleted_user -> returns stale value from L2 (Zombie Resurrection!)`,
          correctCode: `if is_bottommost_level && entry.value.is_none() {
    continue; // Safe ONLY when no older SSTable exists below
}`,
          explanation: t("L2 বা তার নিচে যদি পুরোনো মান থেকে থাকে, L1-এ Tombstone মুছে ফেললেই সেই মুছে ফেলা ডেটা আবার রিডে ফিরে আসবে।", "If an older SSTable exists at a deeper level, dropping the tombstone early resurrects the deleted key."),
        },
        {
          title: t("ফাঁদ ৩: Compaction I/O থ্রটলিং না করে Write Stall ঘটানো", "Trap 3: Unthrottled L0 Flushes Causing Compaction Storm & Write Stalls"),
          severity: "perf",
          lang: "csharp",
          incorrectCode: `// Spawning unbounded compaction threads on every flush
Task.Run(() => CompactAllLevelsFullSpeed()); // Saturates NVMe bandwidth!`,
          errorOutput: `p99 read latency jumps from 2ms to 480ms during compaction storm!`,
          correctCode: `// Rate-limit compaction I/O (e.g., RocksDB RateLimiter) & bound L0 count
await _compactionLimiter.WaitAsync(ct);
await CompactRangeThrottledAsync(l0Files, bytesPerSecLimit: 100 * 1024 * 1024, ct);`,
          explanation: t("DDIA Ch 3 (PDF p. 105): LSM-Tree-এর সবচেয়ে বড় প্রোডাকশন ঝুঁকি হলো ব্যাকগ্রাউন্ড কম্প্যাকশন ফোরগ্রাউন্ড রিড/রাইটের ডিস্ক ব্যান্ডউইথ খেয়ে ফেলা — তাই I/O rate-limiting জরুরি।", "DDIA Ch 3 warns that background compaction can starve foreground queries for disk I/O unless compaction bandwidth is rate-limited."),
        },
      ],
      advancedDive: {
        heading: t("ডিপ ডাইভ: Group Commit, RUM Conjecture ও B-Tree বনাম LSM-Tree নির্বাচন", "Deep Dive: Group Commit, RUM Conjecture & Choosing B-Tree vs. LSM-Tree"),
        intro: t("প্রোডাকশন স্টোরেজ ইঞ্জিন কীভাবে `fsync()`-এর খরচ কমায় এবং কীভাবে তোমার ওয়ার্কলোডের জন্য সঠিক ইঞ্জিন বেছে নেবে:", "How production engines amortize `fsync()` overhead and choose between B-Trees and LSM-Trees:"),
        blocks: [
          {
            title: t("১. Group Commit: প্রতি সেকেন্ডে ১ লাখ ট্রানজ্যাকশন কীভাবে সম্ভব?", "1. Group Commit: Surviving `fsync()` Latency at High Throughput"),
            body: t("একটি NVMe `fsync()`-এ ~50–200 µs লাগলে একটার পর একটা ট্রানজ্যাকশন করলে সেকেন্ডে সর্বোচ্চ ৫,০০০–২০,০০০ কমিট হতো। তাই PostgreSQL/InnoDB একই মিলিসেকেন্ডে আসা ৫০টি ট্রানজ্যাকশনের WAL রেকর্ড এক বাফারে জমিয়ে **একটিমাত্র `fsync()`** করে সবাইকে একসাথে কমিট জানায়!", "A single `fsync()` takes tens to hundreds of microseconds. Group Commit batches multiple concurrent transactions' WAL records into one flush so a single `fsync()` commits dozens of transactions together."),
          },
          {
            title: t("২. RUM Conjecture (Read, Update, Memory/Space Amplification)", "2. The RUM Conjecture: Read, Update, and Space Overhead"),
            body: t("Harvard-এর বিখ্যাত RUM কনজেকচার বলে: কোনো স্টোরেজ ইঞ্জিন একইসাথে **Read Overhead**, **Update (Write) Overhead** এবং **Memory/Space Overhead** — এই তিনটিকেই সর্বনিম্ন করতে পারে না; দুটিতে ভালো করলে তৃতীয়টিতে মূল্য দিতেই হয়। B-Tree রিড কম রাখে (রাইট বেশি), Size-Tiered LSM রাইট কম রাখে (স্পেস/রিড বেশি), আর Leveled LSM স্পেস/রিড ব্যালেন্স করে (রাইট বেশি)।", "You can optimize at most two of Read, Update (Write), and Space/Memory overhead. B-Trees favor reads; Size-Tiered LSMs favor writes; Leveled LSMs tighten space and reads at higher write amplification."),
          },
          {
            title: t("৩. কখন B-Tree, কখন LSM-Tree?", "3. Production Decision Guide: B-Tree vs. LSM-Tree"),
            body: t("পয়েন্ট-রিড ভারী OLTP, প্রেডিক্টেবল p99 ল্যাটেন্সি এবং শক্তিশালী রো-লেভেল ট্রানজ্যাকশন লকিং চাইলে **B-Tree** (PostgreSQL, MySQL InnoDB)। আর বিশাল রাইট-থ্রুপুট, টাইম-সিরিজ/লগ/মেট্রিক্স ইনজেশন এবং উচ্চ ডিস্ক কম্প্রেশন চাইলে **LSM-Tree** (RocksDB, Cassandra, Pebble, ScyllaDB)।", "Choose **B-Trees** (PostgreSQL, InnoDB) for read-heavy OLTP, predictable tail latency, and simple row-lock attachment. Choose **LSM-Trees** (RocksDB, Cassandra, Pebble) for write-heavy ingestion, time-series, and tighter disk compression."),
          },
        ],
        checklist: [
          t("প্রতিটি `COMMIT`-এর আগে WAL `fsync()` নিশ্চিত করেছ (অথবা async commit-এর ডেটা লস ঝুঁকি জেনে নিয়েছ)?", "Verified WAL `fsync()` before `COMMIT` (or explicitly accepted async commit loss window)?"),
          t("PostgreSQL `checkpoint_timeout` ও `max_wal_size` টিউন করে checkpoint I/O স্পাইক এড়িয়েছ?", "Tuned `checkpoint_timeout` and `max_wal_size` to smooth checkpoint I/O spikes?"),
          t("RocksDB/Cassandra-তে Bloom Filter (যেমন 10 bits/key → ~1% FP) এবং compaction rate limiter চালু আছে?", "Enabled Bloom Filters (~10 bits/key for ~1% FP) and compaction rate limiting in LSM stores?"),
        ],
      },
      practicePrompt: {
        title: t("হাতে-কলমে চ্যালেঞ্জ: Fuzzy Checkpoint ও `RecLSN` হিসাব", "Hands-On Challenge: Compute the ARIES Redo Start Point (`RecLSN`)"),
        prompt: t(
          "ধরো শেষ Fuzzy Checkpoint-এ Dirty Page Table-এ আছে: `{ Page 3: RecLSN=120, Page 7: RecLSN=105, Page 9: RecLSN=140 }`। ক্র্যাশের সময় WAL-এর সর্বশেষ LSN ছিল `210`। ARIES-এর Redo ধাপ কোন LSN থেকে শুরু হবে এবং কেন? একটি ছোট ফাংশনে `min_redo_lsn` বের করে দেখাও।",
          "Suppose the Dirty Page Table after Analysis contains `{ Page 3: RecLSN=120, Page 7: RecLSN=105, Page 9: RecLSN=140 }` and the WAL ends at LSN `210`. Write a short function to compute the exact starting LSN for ARIES Redo and explain why.",
        ),
        hint: t("Redo শুরু হয় Dirty Page Table-এর **সবচেয়ে ছোট `RecLSN`** থেকে, কারণ তার আগের সব পরিবর্তন ইতিমধ্যে ডিস্কে ফ্লাশ হয়ে গেছে!", "Redo begins at the minimum `RecLSN` across all entries in the Dirty Page Table, because every earlier modification is already durable on disk."),
        lang: "rust",
        sampleSolution: `fn redo_start_lsn(dirty_page_table: &[(u32, u64)]) -> Option<u64> {
    dirty_page_table.iter().map(|&(_page_id, rec_lsn)| rec_lsn).min()
}

fn main() {
    let dpt = [(3, 120), (7, 105), (9, 140)];
    println!("ARIES Redo starts at LSN: {:?}", redo_start_lsn(&dpt)); // Some(105)
}`,
      },
      nextBridge: {
        text: t(
          "আমরা শিখলাম বিদ্যুৎ চলে গেলেও ডেটা কীভাবে নিরাপদ থাকে (Durability ও Atomicity)। এবার পরের অধ্যায়ে দেখব একসাথে হাজারটা ট্রানজ্যাকশন চললে তারা কীভাবে একে অপরের ডেটা নষ্ট না করে চলে — **ACID, MVCC Snapshot Isolation, Write Skew এবং Serializable Snapshot Isolation (SSI)**!",
          "Now that single-node Durability and Atomicity are rock solid, let's tackle Isolation under heavy concurrency: **ACID, MVCC Snapshot Isolation, Write Skew, 2PL, and Serializable Snapshot Isolation (SSI)**!",
        ),
        nextSlug: "ddia-transactions-mvcc-isolation",
        nextTitle: t(
          "ট্রানজ্যাকশন, MVCC ও Isolation Levels: Read Committed থেকে SSI পর্যন্ত",
          "Transactions, MVCC & Isolation Levels: From Read Committed to SSI",
        ),
      },
    },
  },

  // =========================================================================
  // LESSON 605: ddia-transactions-mvcc-isolation
  // =========================================================================
  {
    slug: "ddia-transactions-mvcc-isolation",
    stageId: 4,
    order: 605,
    codeMode: "tri-lang",
    title: t(
      "ট্রানজ্যাকশন, MVCC ও Isolation Levels: Read Committed, Snapshot Isolation, Write Skew ও SSI",
      "Transactions, MVCC & Isolation Levels: Read Committed, Snapshot Isolation, Write Skew & SSI",
    ),
    shortTitle: t("MVCC, Write Skew ও SSI", "MVCC, Write Skew & SSI"),
    summary: t(
      "ACID-এর আসল মানে (বিশেষ করে 'C' কেন অ্যাপ্লিকেশনের দায়িত্ব!), Read Committed কীভাবে Dirty Read ও Dirty Write ঠেকায় কিন্তু Read Skew ঠেকাতে পারে না, MVCC (`created_by`/`deleted_by` txid) কীভাবে লক ছাড়াই Snapshot Isolation দেয়, কীভাবে Lost Update ও Write Skew / Phantom অ্যানোমালি তৈরি হয়, এবং কীভাবে 2PL (Predicate/Index-Range Locks) বনাম Serializable Snapshot Isolation (SSI) সত্যিকারের Serializability নিশ্চিত করে।",
      "What ACID really means (and why Consistency is an application invariant), how Read Committed stops dirty reads/writes yet fails on read skew, how MVCC (`created_by`/`deleted_by` txids) powers non-blocking Snapshot Isolation, how Lost Updates, Write Skew, and Phantoms sneak through, and how 2PL (predicate/index-range locks) vs. Serializable Snapshot Isolation (SSI) achieve true Serializability.",
    ),
    readMinutes: 30,
    difficulty: "Advanced",
    prerequisites: ["db-wal-recovery-aries-compaction"],
    whyItMatters: t(
      "প্রোডাকশনে সবচেয়ে ভয়ানক বাগগুলো ক্র্যাশ করে না — তারা চুপচাপ ডেটা করাপ্ট করে! যেমন: দুটি কনকারেন্ট উইথড্রয়াল মিলে অ্যাকাউন্ট ব্যালেন্স মাইনাস করে ফেলা, দুই ডাক্তার একসাথে অন-কল শিফট ছেড়ে দেওয়া (Write Skew), বা ডাবল-বুকিং (Phantom)। PostgreSQL-এর ডিফল্ট `READ COMMITTED` বনাম `REPEATABLE READ` বনাম `SERIALIZABLE (SSI)` না বুঝে ফাইন্যান্সিয়াল বা বুকিং সিস্টেম বানালে রেস কন্ডিশন অনিবার্য।",
      "The scariest production bugs don't crash — they silently corrupt business invariants: negative account balances, double-booked meeting rooms, or zero doctors left on call (Write Skew). Understanding PostgreSQL/InnoDB isolation levels (`READ COMMITTED`, Snapshot Isolation, 2PL, and SSI) is essential before shipping any financial, inventory, or booking system.",
    ),
    mentalModel: {
      heading: t(
        "Isolation কোনো একক সুইচ নয় — এটি একটি স্পেকট্রাম, যেখানে প্রতিটি ধাপ একেকটি নির্দিষ্ট রেস কন্ডিশন ঠেকায়!",
        "Isolation Is Not a Single Switch — It's a Ladder Where Each Level Eliminates Specific Anomalies",
      ),
      paragraphs: [
        t(
          "DDIA Ch 7 (PDF pp. 245–249) আমাদের প্রথম ভুল ধারণা ভাঙে: **ACID**-এর মধ্যে **Atomicity** (আংশিক ব্যর্থতা রোলব্যাক), **Isolation** (কনকারেন্ট ট্রানজ্যাকশনের হস্তক্ষেপ ঠেকানো) এবং **Durability** (কমিটের পর ডেটা টিকে থাকা) — এই তিনটি ডেটাবেসের দায়িত্ব; কিন্তু **Consistency** (যেমন: 'ডেবিট আর ক্রেডিট সমান থাকবে') মূলত **অ্যাপ্লিকেশনের ইনভ্যারিয়েন্ট**! ডেটাবেস একা জানে না তোমার বিজনেস রুল কী।",
          "DDIA Ch 7 (PDF pp. 245–249) clears up a classic myth about **ACID**: **Atomicity** (abortability), **Isolation** (concurrency safety), and **Durability** are database properties, whereas **Consistency** (e.g., debits equal credits) is fundamentally an **application-level invariant** that the database merely helps you preserve.",
        ),
        t(
          "সবচেয়ে সাধারণ ডিফল্ট লেভেল **Read Committed** (PostgreSQL, Oracle, SQL Server-এর ডিফল্ট) কেবল দুটি জিনিস নিশ্চিত করে (DDIA pp. 255–258): (১) **No Dirty Reads** — অন্য ট্রানজ্যাকশনের আনকমিটেড লেখা দেখা যাবে না; (২) **No Dirty Writes** — রো-লেভেল রাইট লক দিয়ে আনকমিটেড লেখার ওপর ওভাররাইট ঠেকানো। কিন্তু এতে **Read Skew (Nonrepeatable Read)** ঘটে: ধরো তোমার দুটি অ্যাকাউন্টে ৫০০ + ৫০০ = ১০০০ টাকা আছে; ট্রান্সফার চলাকালীন তুমি প্রথমে অ্যাকাউন্ট A (৫০০) পড়লে, মাঝখানে ১০০ টাকা ট্রান্সফার কমিট হলো, তারপর অ্যাকাউন্ট B (৪০০) পড়লে — তোমার ব্যাকআপ বা অডিটে মোট ৯০০ টাকা দেখাবে!",
          "The most common default, **Read Committed** (PostgreSQL, Oracle, SQL Server), guarantees only two things (DDIA pp. 255–258): **no dirty reads** and **no dirty writes** (via row-level write locks). It still permits **Read Skew**: if a transfer moves $100 from Account A to B mid-query, a reader can see the old A ($500) and new B ($400) and conclude $100 vanished!",
        ),
        t(
          "এর সমাধান হলো **Snapshot Isolation** (PostgreSQL-এ `REPEATABLE READ` নামেই পরিচিত), যা **MVCC (Multi-Version Concurrency Control)** দিয়ে তৈরি (DDIA pp. 259–263)। প্রতিটি রো-র একাধিক ভার্সন থাকে, সাথে দুটি মেটাডেটা: **`created_by` (txid)** এবং **`deleted_by` (txid)** (আপডেট মানে আসলে পুরোনো ভার্সনে `deleted_by` বসানো + নতুন ভার্সন ইনসার্ট করা!)। যখন ট্রানজ্যাকশন শুরু হয়, সে তার শুরু মুহূর্তের একটি **স্ন্যাপশট** পায়: কেবল সেই ভার্সনগুলোই দৃশ্যমান যেগুলো তার শুরুর আগেই কমিট হয়েছিল এবং তখনো ডিলিট হয়নি। এর জাদুকরী নীতি হলো: **রিডার কখনো রাইটারকে ব্লক করে না, এবং রাইটার কখনো রিডারকে ব্লক করে না!**",
          "**Snapshot Isolation** (called `REPEATABLE READ` in PostgreSQL) solves read skew using **MVCC (Multi-Version Concurrency Control)** (DDIA pp. 259–263). Each row keeps multiple versions tagged with **`created_by` (txid)** and **`deleted_by` (txid)** (an `UPDATE` is a delete + insert). A transaction sees only versions committed before its snapshot began. The golden rule of MVCC: **readers never block writers, and writers never block readers!**",
        ),
        t(
          "কিন্তু Snapshot Isolation-ও সব বাগ ঠেকাতে পারে না! দুটি কুখ্যাত রাইট কনফ্লিক্ট থেকে যায় (DDIA pp. 265–275): (১) **Lost Update** — দুটি ট্রানজ্যাকশন একই রো পড়ে-বদলে-লেখে (`read-modify-write`), পরেরটা আগেরটা মুছে দেয় (সমাধান: Atomic `UPDATE x = x + 1`, `SELECT ... FOR UPDATE`, বা CAS)। (২) **Write Skew ও Phantoms** — হাসপাতালের ২ জন ডাক্তার অন-কল আছে (নিয়ম: কমপক্ষে ১ জন থাকতেই হবে)। দুজনই একসাথে স্ন্যাপশটে দেখে `count == 2`, এবং **দুটি ভিন্ন রো** আপডেট করে `on_call = false` করে কমিট করে ফেলে! যেহেতু তারা ভিন্ন রো লিখেছে, কোনো রো-লক বা Lost-Update চেক একে ধরতে পারে না! একেবারে নিশ্ছিদ্র **Serializability** পেতে লাগে: (ক) **Actual Serial Execution** (Redis/VoltDB সিঙ্গেল-থ্রেড), (খ) **Two-Phase Locking (2PL)** + Predicate/Index-Range Locks (পessimistic — রিডার ও রাইটার একে অপরকে ব্লক করে, ডেডলক ও p99 ল্যাটেন্সি স্পাইক হয়), অথবা (গ) **Serializable Snapshot Isolation (SSI)** (PostgreSQL `SERIALIZABLE` — optimistic! MVCC-র ওপর দাঁড়িয়ে **SIREAD** ট্র্যাকিং দিয়ে দেখে কোনো ট্রানজ্যাকশন স্টেল স্ন্যাপশটের ওপর ভিত্তি করে লিখেছে কি না; কনফ্লিক্ট হলে কমিটের সময় একটিকে অ্যাবর্ট করে রিট্রাই করতে বলে)!",
          "Yet Snapshot Isolation still allows two subtle write anomalies (DDIA pp. 265–275): (1) **Lost Updates** in read-modify-write cycles (fixed by atomic `UPDATE`, `SELECT ... FOR UPDATE`, or CAS); and (2) **Write Skew & Phantoms**, where two transactions read the same premise (e.g., 2 on-call doctors) and update **two different rows** (`on_call = false`), breaking the global invariant! True **Serializability** comes in three forms: **Actual Serial Execution** (VoltDB/Redis), **Two-Phase Locking (2PL)** with predicate/index-range locks (pessimistic, blocking, deadlock-prone), or **Serializable Snapshot Isolation (SSI)** (PostgreSQL `SERIALIZABLE`) — optimistic MVCC that tracks read-write dependencies (`SIREAD` locks) and aborts only when a serialization conflict actually occurs.",
        ),
      ],
      analogy: t(
        "Read Committed হলো লাইভ শেয়ারবাজারের বোর্ড দেখা — প্রতিবার তাকানোর সময় দাম বদলে যেতে পারে। Snapshot Isolation (MVCC) হলো দুপুর ১২:০০ টার বোর্ডের একটি ছবি তুলে শান্তিতে হিসাব করা — কেউ তোমার ছবিতে দাগ কাটতে পারবে না। আর Write Skew হলো দুই বন্ধু একই ছবিতে দেখে রুমে ২ জন পাহারাদার আছে, তাই দুজনেই আলাদা আলাদা খাতায় নাম কেটে লাঞ্চে চলে যাওয়া — শেষমেশ রুম পাহারাদার-শূন্য! SSI হলো দারোয়ান, যে গেটে বেরোনোর সময় (Commit) চেক করে 'তোমার দেখা ছবিটা কিন্তু আর সত্যি নয় — ফিরে গিয়ে আবার চেক করো!'",
        "Snapshot Isolation is taking a photograph of the stock board at 12:00 and working calmly from your photo while others trade. Write Skew is two guards both checking their 12:00 photo, seeing two guards on duty, and each signing *their own* row off shift — leaving the vault unguarded. SSI is a gatekeeper at commit time who checks whether the premise of your photo was invalidated and asks one transaction to retry.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "ধরো তুমি মিটিং রুম বুকিং সিস্টেমে **Phantoms** ঠেকাতে `SELECT * FROM bookings WHERE room = 101 AND time = '10:00' FOR UPDATE;` চালালে — কিন্তু ওই সময়ে এখনো **কোনো রো-ই টেবিলে নেই (0 rows returned)**! তাহলে `FOR UPDATE` কি দুটি কনকারেন্ট বুকিং ঠেকাতে পারবে?",
        "To prevent double-booking a meeting room, you run `SELECT * FROM bookings WHERE room = 101 AND time = '10:00' FOR UPDATE;` — and it returns **0 rows** because the slot is currently free. Does `FOR UPDATE` prevent two concurrent transactions from both inserting a booking?",
      ),
      answer: t(
        "**না!** কারণ যে রো এখনো অস্তিত্বেই নেই, তার ওপর সাধারণ রো-লেভেল লক (`FOR UPDATE`) বসানো যায় না! একেই বলে **Phantom**। এর সমাধান হলো: (১) **Serializable Isolation** (2PL-এ Index-Range/Gap Lock বা PostgreSQL-এ SSI), (২) ডেটাবেসে `UNIQUE (room, time)` কনস্ট্রেইন্ট / Exclusion Constraint, অথবা (৩) **Materializing Conflicts** (আগে থেকেই সব রুম×টাইম স্লটের রো বানিয়ে রাখা যাতে `FOR UPDATE` লক করার মতো আসল রো পায়)!",
        "**No!** You cannot attach a row-level lock to rows that do not exist yet — that is a classic **Phantom**. Fix it via **Serializable** isolation (2PL index-range/gap locks or SSI), a `UNIQUE`/exclusion constraint, or **materializing conflicts** (pre-creating slot rows so `FOR UPDATE` has concrete rows to lock).",
      ),
    },
    visualizerId: "mvcc-isolation",
    visualizerIntro: t(
      "MVCC-র `created_by`/`deleted_by` ভার্সন চেইন, Read Committed বনাম Snapshot Isolation এবং Write Skew / SSI অ্যাবর্ট কীভাবে কাজ করে — নিচের ইন্টারেক্টিভ ল্যাবে ধাপে ধাপে দেখো।",
      "Explore MVCC version chains (`created_by`/`deleted_by`), Read Committed vs. Snapshot Isolation visibility, and Write Skew detection under SSI in the interactive lab below.",
    ),
    codeExample: {
      title: t(
        "MVCC ভিজিবিলিটি রুল, Write Skew সিমুলেশন ও Optimistic Retry Loop (C, Rust ও C#)",
        "MVCC Visibility Rules, Write Skew Detection & SSI Retry Loop in C, Rust & C#",
      ),
      description: t(
        "C-তে PostgreSQL-স্টাইল MVCC `is_visible()` ফাংশন, Rust-এ Write Skew বনাম SSI কনফ্লিক্ট ডিটেকশন, এবং C#-এ `SERIALIZABLE` অ্যাবর্ট (`40001`) হ্যান্ডল করার প্রোডাকশন রিট্রাই লুপ দেখো।",
        "Inspect PostgreSQL-style MVCC row visibility in C, Write Skew vs. SSI conflict detection in Rust, and a production `40001` serialization-failure retry loop in C#.",
      ),
      c: {
        code: `#include <stdio.h>
#include <stdbool.h>
#include <stdint.h>

typedef struct {
    uint64_t created_by; // txid that inserted this row version
    uint64_t deleted_by; // 0 if still live, else txid that deleted/updated it
    int balance;
} RowVersion;

typedef struct {
    uint64_t snapshot_txid; // txid of reader
    uint64_t active_txids[4];
    int active_count;
} Snapshot;

static bool is_committed_before(uint64_t txid, const Snapshot *s) {
    if (txid == 0 || txid >= s->snapshot_txid) return false;
    for (int i = 0; i < s->active_count; i++) {
        if (s->active_txids[i] == txid) return false; // still in-progress when snapshot taken!
    }
    return true;
}

static bool is_visible(const RowVersion *row, const Snapshot *s) {
    bool created = (row->created_by == s->snapshot_txid)
                || is_committed_before(row->created_by, s);
    if (!created) return false;

    bool deleted = (row->deleted_by == s->snapshot_txid)
                || is_committed_before(row->deleted_by, s);
    return !deleted;
}

int main(void) {
    // tx 12 started while tx 11 is still uncommitted (in-progress)
    Snapshot snap12 = { .snapshot_txid = 12, .active_txids = { 11 }, .active_count = 1 };

    RowVersion v_old = { .created_by = 5,  .deleted_by = 11, .balance = 500 };
    RowVersion v_new = { .created_by = 11, .deleted_by = 0,  .balance = 400 };

    printf("tx12 sees v_old (500)? %s\\n", is_visible(&v_old, &snap12) ? "YES" : "NO");
    printf("tx12 sees v_new (400)? %s\\n", is_visible(&v_new, &snap12) ? "YES" : "NO");
    return 0;
}`,
        note: t(
          "DDIA Fig 7-7-এর হুবহু MVCC নিয়ম: `tx11` তখনো কমিট হয়নি (active list-এ আছে), তাই `tx12` নির্বিঘ্নে `v_old (500)` দেখতে পায় এবং `v_new (400)` এড়িয়ে যায় — কোনো লক ছাড়াই!",
          "This implements DDIA Fig 7-7's MVCC visibility rules verbatim: because `tx11` was still active when `tx12`'s snapshot began, `tx12` reads `v_old (500)` and ignores `v_new (400)` without taking a single lock.",
        ),
        runCmd: "gcc -O2 -Wall mvcc_vis.c -o mvcc_vis && ./mvcc_vis",
      },
      rust: {
        code: `use std::collections::HashSet;

#[derive(Debug)]
struct SsiTx {
    id: u64,
    read_predicate_keys: HashSet<&'static str>, // SIREAD tracked keys
    write_keys: HashSet<&'static str>,
    committed: bool,
}

fn check_ssi_conflict(committing: &SsiTx, concurrent: &[SsiTx]) -> bool {
    // Simplified SSI check: did a concurrent committed tx write to our SIREAD set
    // while we also wrote to its SIREAD set (a rw-antidependency cycle)?
    for other in concurrent {
        if other.id == committing.id || !other.committed { continue; }
        let other_wrote_my_read = !committing.read_predicate_keys.is_disjoint(&other.write_keys);
        let i_wrote_other_read  = !other.read_predicate_keys.is_disjoint(&committing.write_keys);
        if other_wrote_my_read && i_wrote_other_read {
            return true; // Serialization conflict -> ABORT & RETRY!
        }
    }
    false
}

fn main() {
    // Classic On-Call Doctors Write Skew (DDIA Fig 7-8):
    // Both Alice (tx42) and Bob (tx43) read {"alice", "bob"} and see 2 on-call doctors.
    let tx42 = SsiTx {
        id: 42,
        read_predicate_keys: HashSet::from(["alice", "bob"]),
        write_keys: HashSet::from(["alice"]), // Alice goes off-call
        committed: true,                      // tx42 commits first -> OK!
    };
    let tx43 = SsiTx {
        id: 43,
        read_predicate_keys: HashSet::from(["alice", "bob"]),
        write_keys: HashSet::from(["bob"]),   // Bob tries to go off-call too!
        committed: false,
    };

    let conflict = check_ssi_conflict(&tx43, &[tx42]);
    println!("SSI detects Write Skew on tx43 commit? {} (SQLSTATE 40001)", conflict);
}`,
        note: t(
          "SSI-তে দুটি ট্রানজ্যাকশনই লক ছাড়াই রান করে; `tx42` প্রথমে কমিট করে সফল হয়, কিন্তু `tx43` কমিট করতে এলেই `SIREAD` কনফ্লিক্ট ধরা পড়ে এবং PostgreSQL `SQLSTATE 40001` (`serialization_failure`) দিয়ে অ্যাবর্ট করে!",
          "Under SSI, both doctors' transactions run lock-free; `tx42` commits cleanly, and when `tx43` attempts to commit, the rw-antidependency cycle is detected and `tx43` aborts with `SQLSTATE 40001`.",
        ),
        runCmd: "rustc -O ssi_check.rs && ./ssi_check",
      },
      csharp: {
        code: `using System;
using System.Threading;
using System.Threading.Tasks;

// Production pattern for PostgreSQL SERIALIZABLE (SQLSTATE 40001) / SQL Server Deadlock (1205)
public sealed class SerializationFailureException : Exception
{
    public string SqlState { get; }
    public SerializationFailureException(string sqlState) : base($"Tx conflict: {sqlState}")
        => SqlState = sqlState;
}

public static class TxRetryRunner
{
    public static async Task<T> ExecuteSerializableAsync<T>(
        Func<CancellationToken, Task<T>> txBody,
        int maxAttempts = 5,
        CancellationToken ct = default)
    {
        for (int attempt = 1; attempt <= maxAttempts; attempt++)
        {
            try
            {
                return await txBody(ct);
            }
            catch (SerializationFailureException ex) when (ex.SqlState == "40001" && attempt < maxAttempts)
            {
                // Exponential backoff + jitter prevents thundering-herd retry storms!
                int backoffMs = (1 << attempt) * 10 + Random.Shared.Next(0, 25);
                Console.WriteLine($"[Retry {attempt}] 40001 conflict; backing off {backoffMs}ms...");
                await Task.Delay(backoffMs, ct);
            }
        }
        throw new InvalidOperationException("Exceeded max serializable retry attempts.");
    }
}

public static class Program
{
    public static async Task Main()
    {
        int calls = 0;
        string result = await TxRetryRunner.ExecuteSerializableAsync(async _ =>
        {
            await Task.Yield();
            if (++calls < 3) throw new SerializationFailureException("40001");
            return "Doctor shift updated safely!";
        });
        Console.WriteLine(result);
    }
}`,
        note: t(
          "`SERIALIZABLE` (SSI) ব্যবহার করার শর্ত একটাই: অ্যাপ্লিকেশন কোডে `SQLSTATE 40001` ধরার জন্য **idempotent retry loop** (backoff + jitter সহ) থাকতেই হবে — এবং ট্রানজ্যাকশনের ভেতর ইমেইল পাঠানো বা পেমেন্ট গেটওয়ে কল করা যাবে না!",
          "Using `SERIALIZABLE` (SSI) requires an **idempotent retry loop** with jittered backoff for `SQLSTATE 40001` — never perform irreversible external side effects (emails, payment webhooks) inside a retryable transaction!",
        ),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: t("Read Committed বনাম Snapshot Isolation (MVCC)", "Read Committed vs. Snapshot Isolation (MVCC)"),
        detail: t(
          "Read Committed কেবল Dirty Read ও Dirty Write ঠেকায়; ব্যাকআপ/অ্যানালিটিক্স বা মাল্টি-রো অডিটের জন্য Read Skew ঠেকাতে MVCC Snapshot Isolation অপরিহার্য।",
          "Read Committed stops dirty reads/writes but allows read skew; MVCC Snapshot Isolation gives consistent point-in-time reads without blocking writers.",
        ),
      },
      {
        title: t("Lost Update বনাম Write Skew", "Lost Updates vs. Write Skew"),
        detail: t(
          "Lost Update ঘটে একই রো-তে `read-modify-write` করলে; Write Skew ঘটে যখন দুটি ট্রানজ্যাকশন একই শর্ত পড়ে **দুটি ভিন্ন রো** বদলে দেয় — ফলে রো-লকও একে ধরতে পারে না।",
          "Lost updates overwrite the same row; write skew occurs when concurrent transactions read an overlapping premise and write **disjoint rows**, bypassing row locks.",
        ),
      },
      {
        title: t("2PL বনাম SSI (Serializable Snapshot Isolation)", "2PL vs. Serializable Snapshot Isolation (SSI)"),
        detail: t(
          "2PL পessimistic (রিডার-রাইটার একে অপরকে ব্লক করে, ডেডলক ও অস্থির ল্যাটেন্সি); SSI অপটিমিস্টিক (MVCC-র মতো নন-ব্লকিং রিড + কমিটে `SIREAD` কনফ্লিক্ট চেক, কনফ্লিক্ট হলে `40001` অ্যাবর্ট)।",
          "2PL blocks readers and writers pessimistically with unstable tail latency; SSI preserves non-blocking MVCC reads and aborts only on actual serialization conflicts.",
        ),
      },
      {
        title: t("Phantoms ও Materializing Conflicts", "Phantoms & Materializing Conflicts"),
        detail: t(
          "অস্তিত্বহীন রো-তে `SELECT ... FOR UPDATE` কাজ করে না। Phantom ঠেকাতে Serializable (SSI বা Index-Range Lock), `UNIQUE`/Exclusion constraint, অথবা আগে থেকে স্লট রো তৈরি (materializing conflicts) করতে হয়।",
          "`SELECT ... FOR UPDATE` cannot lock nonexistent rows; stop phantoms with Serializable isolation, unique/exclusion constraints, or materialized slot rows.",
        ),
      },
    ],
    tradeoffs: [
      {
        label: t("Read Committed (Default)", "Read Committed (Default)"),
        c: t("libpq / SQLite WAL-এ ডিফল্ট বা রো-লক", "Default in libpq/PostgreSQL; row write locks"),
        rust: t("`sqlx::Transaction` ডিফল্ট — Read Skew সম্ভব", "`sqlx::Transaction` default — read skew possible"),
        csharp: t("`IsolationLevel.ReadCommitted` (EF Core / ADO.NET ডিফল্ট)", "`IsolationLevel.ReadCommitted` (EF Core / ADO.NET default)"),
      },
      {
        label: t("Snapshot Isolation (MVCC)", "Snapshot Isolation (MVCC)"),
        c: t("PostgreSQL `REPEATABLE READ` (আসলে Snapshot Isolation!)", "PostgreSQL `REPEATABLE READ` (actually Snapshot Isolation)"),
        rust: t("রিডার ব্লক করে না, কিন্তু Write Skew সম্ভব", "Non-blocking reads, but Write Skew still possible"),
        csharp: t("`IsolationLevel.Snapshot` (SQL Server) / `RepeatableRead` (PG)", "`IsolationLevel.Snapshot` (SQL Server) / `RepeatableRead` (PG)"),
      },
      {
        label: t("Serializable (SSI / 2PL)", "Serializable (SSI / 2PL)"),
        c: t("PostgreSQL `SERIALIZABLE` (SSI); MySQL InnoDB (2PL + Gap Locks)", "PostgreSQL `SERIALIZABLE` (SSI); InnoDB (2PL + Gap Locks)"),
        rust: t("কনফ্লিক্টে `40001` এরর — retry loop আবশ্যক", "Returns `40001` on conflict — must wrap in retry loop"),
        csharp: t("`IsolationLevel.Serializable` + Polly / custom retry policy", "`IsolationLevel.Serializable` + Polly / custom retry policy"),
      },
    ],
    quiz: [
      {
        id: "db-tx-q1",
        question: t(
          "DDIA Ch 7 (PDF p. 259) অনুযায়ী **Snapshot Isolation (MVCC)**-এর মূল পারফরম্যান্স ও কনকারেন্সি নীতি কোনটি?",
          "According to DDIA Ch 7 (PDF p. 259), what is the key concurrency principle of **Snapshot Isolation (MVCC)**?",
        ),
        options: [
          t("রাইট চলাকালীন পুরো টেবিল লক করে রাখা", "Locking the entire table during every write"),
          t("**রিডার কখনো রাইটারকে ব্লক করে না, এবং রাইটার কখনো রিডারকে ব্লক করে না!**", "**Readers never block writers, and writers never block readers!**"),
          t("সব ট্রানজ্যাকশন একটিমাত্র সিঙ্গেল থ্রেডে চালানো", "Executing all transactions on a single CPU thread"),
          t("প্রতিটি রিডের আগে WAL ডিলিট করে দেওয়া", "Truncating the WAL before every read"),
        ],
        correctIndex: 1,
        explanation: t(
          "MVCC প্রতিটি রো-র একাধিক ভার্সন রাখায় রিডার তার স্ন্যাপশট অনুযায়ী পুরোনো ভার্সন পড়তে পারে, আর রাইটার নতুন ভার্সন যোগ করতে পারে — কেউ কাউকে আটকে রাখে না।",
          "Because MVCC retains multiple timestamped row versions, readers read their consistent snapshot while writers append new versions without blocking each other.",
        ),
      },
      {
        id: "db-tx-q2",
        question: t(
          "হাসপাতালে কমপক্ষে ১ জন ডাক্তার অন-কল থাকতে হবে। অ্যালিস ও বব দুজনেই Snapshot Isolation-এ দেখে ২ জন অন-কল আছে, তারপর অ্যালিস নিজের রো ও বব নিজের রো `on_call = false` করে কমিট করে ফেলে — ফলে ০ জন ডাক্তার থাকে! এই অ্যানোমালির নাম কী?",
          "A hospital requires at least 1 doctor on call. Under Snapshot Isolation, Alice and Bob both read `count = 2`, then Alice updates *her* row and Bob updates *his* row to `on_call = false` — leaving 0 doctors on call! What is this anomaly called?",
        ),
        options: [
          t("Dirty Read", "Dirty Read"),
          t("Read Skew", "Read Skew"),
          t("Dirty Write", "Dirty Write"),
          t("**Write Skew** (দুটি ট্রানজ্যাকশন একই প্রেমিস পড়ে দুটি ভিন্ন রো আপডেট করে গ্লোবাল ইনভ্যারিয়েন্ট ভাঙা)", "**Write Skew** (two transactions read an overlapping premise and update disjoint rows, violating an invariant)"),
        ],
        correctIndex: 3,
        explanation: t(
          "DDIA Ch 7 (PDF pp. 269–271, Fig 7-8): যেহেতু অ্যালিস ও বব দুটি ভিন্ন রো বদলেছে, তাই রো-লক বা Lost-Update ডিটেকশন একে ঠেকাতে পারে না — এটি Write Skew!",
          "Because Alice and Bob modify different rows, neither row locks nor lost-update detection stops them — this is the textbook Write Skew anomaly.",
        ),
      },
      {
        id: "db-tx-q3",
        question: t(
          "একটি কাউন্টার বাড়ানোর সময় **Lost Update** ঠেকাতে নিচের কোন পদ্ধতিটি ORM-এর `read → +1 → write` চক্রের চেয়ে সবচেয়ে নিরাপদ ও সহজ (DDIA p. 265)?",
          "To prevent **Lost Updates** when incrementing a counter, which approach is safest and cleanest compared to an ORM read-modify-write cycle (DDIA p. 265)?",
        ),
        options: [
          t("ডেটাবেসের **Atomic Update** ব্যবহার করা: `UPDATE counters SET value = value + 1 WHERE key = 'foo';`", "Using an **Atomic Update** in the database: `UPDATE counters SET value = value + 1 WHERE key = 'foo';`"),
          t("Read Uncommitted আইসোলেশন লেভেল চালু করা", "Switching to Read Uncommitted isolation"),
          t("রাইটের আগে `Thread.Sleep(100)` দেওয়া", "Adding `Thread.Sleep(100)` before writing"),
          t("WAL বন্ধ করে দেওয়া", "Disabling the Write-Ahead Log"),
        ],
        correctIndex: 0,
        explanation: t(
          "DDIA p. 265: ডেটাবেস ইঞ্জিন Atomic Update-এ রো-টির ওপর exclusive lock (cursor stability) নিয়ে অ্যাটমিকভাবে মান বাড়ায়, ফলে Lost Update অসম্ভব।",
          "Atomic database updates acquire an exclusive lock (cursor stability) internally during the update, eliminating application-level read-modify-write races.",
        ),
      },
      {
        id: "db-tx-q4",
        question: t(
          "**Two-Phase Locking (2PL)**-এ 'Two-Phase' নামটি কোথা থেকে এসেছে এবং এর প্রধান পারফরম্যান্স দুর্বলতা কী (DDIA pp. 280–281)?",
          "Where does the name **Two-Phase Locking (2PL)** come from, and what is its main performance drawback (DDIA pp. 280–281)?",
        ),
        options: [
          t("এটি ২টি ডেটাসেন্টারে চলে এবং নেটওয়ার্ক কেবল লাগে", "It requires two data centers and dedicated fiber"),
          t("এতে শুধু রিড লক আছে, কোনো রাইট লক নেই", "It only uses shared read locks and no exclusive locks"),
          t("প্রথম ধাপে ট্রানজ্যাকশন চলার সময় লক নেওয়া হয় এবং দ্বিতীয় ধাপে (commit/abort-এ) সব লক ছাড়া হয়; এর দুর্বলতা হলো **রিডার-রাইটার ব্লকিং, ঘন ঘন ডেডলক ও অস্থির p99 ল্যাটেন্সি**!", "Phase 1 acquires locks while executing and Phase 2 releases all locks at commit/abort; its drawback is **reader-writer blocking, frequent deadlocks, and unstable tail latencies**"),
          t("এটি কেবল LSM-Tree-তে কাজ করে", "It only works on LSM-Trees"),
        ],
        correctIndex: 2,
        explanation: t(
          "DDIA pp. 280–281: একটি ধীর ট্রানজ্যাকশন বা অনেক রো লক করা কোয়েরি 2PL-এ বাকি সব কনকারেন্ট ট্রানজ্যাকশনকে কিউতে আটকে দিয়ে ল্যাটেন্সি স্পাইক তৈরি করে।",
          "Under 2PL, one slow transaction holding shared or exclusive locks can queue up many concurrent transactions and trigger deadlocks.",
        ),
      },
      {
        id: "db-tx-q5",
        question: t(
          "**Serializable Snapshot Isolation (SSI)** কীভাবে 2PL-এর মতো রিডার-রাইটার ব্লক না করেই Write Skew ঠেকায় (DDIA pp. 285–287)?",
          "How does **Serializable Snapshot Isolation (SSI)** prevent Write Skew without blocking readers and writers like 2PL (DDIA pp. 285–287)?",
        ),
        options: [
          t("সব কোয়েরি একটি সিঙ্গেল থ্রেডে সিরিয়ালি চালিয়ে", "By running every query sequentially on a single thread"),
          t("অপটিমিস্টিকভাবে MVCC স্ন্যাপশটে চালিয়ে, `SIREAD` লক/ট্র্যাকিং দিয়ে দেখে কোনো ট্রানজ্যাকশন স্টেল স্ন্যাপশট বা অন্যের প্রাক্তন রিড-সেটে লিখেছে কি না — কনফ্লিক্ট হলে কমিটের সময় অ্যাবর্ট করে!", "By running optimistically on MVCC snapshots, tracking read-write dependencies (`SIREAD`), and aborting at commit time if a transaction acted on an outdated premise"),
          t("ডিস্কের সব পেজ রিড-অনলি করে দিয়ে", "By marking all disk pages read-only"),
          t("প্রতিটি `SELECT`-এ পুরো টেবিল লক করে", "By locking the entire table on every `SELECT`"),
        ],
        correctIndex: 1,
        explanation: t(
          "DDIA pp. 285–287: SSI-তে `SIREAD` লক কাউকে ব্লক করে না — এটি শুধু রেকর্ড রাখে কে কী পড়েছে, যাতে কনকারেন্ট রাইট এলে কমিটের সময় কনফ্লিক্ট শনাক্ত করে একটিকে রিট্রাই করানো যায়।",
          "`SIREAD` locks in SSI are non-blocking metadata trackers that detect stale MVCC reads or writes affecting prior reads, aborting only conflicting transactions at commit.",
        ),
      },
      {
        id: "db-tx-q6",
        question: t(
          "PostgreSQL-এর MVCC-তে যখন অনেক পুরোনো রো আপডেট বা ডিলিট হয়, তখন ডিস্কে জমে থাকা মৃত ভার্সন (dead tuples) পরিষ্কার করে জায়গা ফেরত আনার প্রক্রিয়াটির নাম কী?",
          "In PostgreSQL's MVCC engine, what background process reclaims dead row versions (`deleted_by` tuples) that are no longer visible to any active transaction?",
        ),
        options: [
          t("Bloom Filter Rebuild", "Bloom Filter Rebuild"),
          t("Shadow Paging", "Shadow Paging"),
          t("Fuzzy Checkpointer", "Fuzzy Checkpointer"),
          t("**VACUUM / Autovacuum** (যা ডেড টাপল পরিষ্কার করে এবং txid wraparound ঠেকায়!)", "**VACUUM / Autovacuum** (which reclaims dead tuples and prevents txid wraparound)"),
        ],
        correctIndex: 3,
        explanation: t(
          "Database Internals Ch 4 (p. 134) & DDIA Ch 7 (p. 261): MVCC-তে আপডেট/ডিলিট পুরোনো ভার্সন রেখে দেয় যতক্ষণ না সব সক্রিয় স্ন্যাপশট শেষ হয়; পরে `VACUUM` সেই ডেড টাপলগুলো রিক্লেইম করে।",
          "Once no active transaction snapshot can see an older row version, `VACUUM` reclaims the dead tuple space and freezes old txids.",
        ),
      },
    ],
    furtherReading: [
      {
        title: "Designing Data-Intensive Applications (DDIA, 2017 Final Ed.)",
        author: "Martin Kleppmann",
        section: t(
          "Ch 7: Transactions — ACID, Read Committed, Snapshot Isolation & MVCC (PDF পৃ. ২৪৩–২৬৪, বই পৃ. ২২১–২৪২), Lost Updates, Write Skew & Phantoms (PDF পৃ. ২৬৫–২৭৫, বই পৃ. ২৪৩–২৫৩), Serializability: 2PL & SSI (PDF পৃ. ২৭৬–২৯০, বই পৃ. ২৫৪–২৬৮)",
          "Ch 7: Transactions — ACID, Read Committed, Snapshot Isolation & MVCC (PDF pp. 243–264, book pp. 221–242), Lost Updates, Write Skew & Phantoms (PDF pp. 265–275, book pp. 243–253), Serializability: 2PL & SSI (PDF pp. 276–290, book pp. 254–268)",
        ),
      },
      {
        title: "Database Internals",
        author: "Alex Petrov",
        section: t(
          "Ch 5: Concurrency Control — OCC, MVCC, PCC ও Isolation Levels (PDF পৃ. ১৬৫–১৭৮)",
          "Ch 5: Concurrency Control — OCC, MVCC, PCC & Isolation Levels (PDF pp. 165–178)",
        ),
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে: কনকারেন্সি কন্ট্রোলের ৫টি শব্দ", "Before You Start: 5 Concurrency Control Terms"),
        intro: t("আইসোলেশন লেভেল ও MVCC বুঝতে এই ৫টি শব্দ একদম পরিষ্কার রাখো।", "Keep these five terms sharp as we dissect isolation anomalies."),
        terms: [
          { term: "Read Skew (Nonrepeatable Read)", meaning: t("একই ট্রানজ্যাকশনের ভেতর দুটি রিডে ডেটাবেসের দুটি ভিন্ন সময়ের স্টেট দেখা।", "Observing two inconsistent points in time across reads within one transaction.") },
          { term: "MVCC (Multi-Version Concurrency Control)", meaning: t("একই রো-র একাধিক txid-ট্যাগযুক্ত ভার্সন রেখে রিডার-রাইটার ব্লকিং দূর করা।", "Maintaining multiple txid-tagged versions of each row so readers and writers never block each other.") },
          { term: "Lost Update", meaning: t("দুটি কনকারেন্ট `read-modify-write` চক্রের একটির আপডেট আরেকটি দ্বারা চুপচাপ মুছে যাওয়া।", "One concurrent read-modify-write transaction silently clobbering another's update.") },
          { term: "Write Skew / Phantom", meaning: t("দুটি ট্রানজ্যাকশন একই শর্ত পড়ে ভিন্ন রো লিখে বা নতুন রো ইনসার্ট করে বিজনেস ইনভ্যারিয়েন্ট ভাঙা।", "Concurrent transactions reading an overlapping premise and writing disjoint or newly inserted rows, breaking an invariant.") },
          { term: "SSI (`SIREAD` Lock)", meaning: t("নন-ব্লকিং রিড-ট্র্যাকার, যা কনকারেন্ট রাইটের সাথে সিরিয়ালাইজেশন সাইকেল হলে কমিটে অ্যাবর্ট করে।", "Non-blocking read dependency tracker used by SSI to detect serialization cycles at commit.") },
        ],
      },
      naiveExample: {
        heading: t("নাইভ কোড: ORM-এ `SELECT` → ইন-মেমোরি বিয়োগ → `UPDATE` (Lost Update + Double Spend!)", "Naive Code: ORM Read-Modify-Write Without Locking or Atomic Update"),
        intro: t("দুটি কনকারেন্ট রিকোয়েস্ট একই অ্যাকাউন্ট (ব্যালেন্স ১,০০০ টাকা) থেকে একসাথে ৮০০ টাকা তুললে কী ঘটে?", "Watch what happens when two concurrent $800 withdrawals hit a $1,000 balance under `READ COMMITTED`:"),
        lang: "csharp",
        code: `// BROKEN under READ COMMITTED and even Snapshot Isolation without locking!
public async Task WithdrawNaiveAsync(AppDbContext db, int acctId, decimal amount)
{
    var acct = await db.Accounts.FindAsync(acctId); // Both Tx1 & Tx2 read Balance = 1000!
    if (acct!.Balance < amount)
        throw new InvalidOperationException("Insufficient funds");

    acct.Balance -= amount; // Both compute 1000 - 800 = 200!
    await db.SaveChangesAsync(); // Last writer clobbers first -> 1600 withdrawn, balance still 200!
}`,
        output: `Initial Balance: 1000
Tx1 withdraws 800 -> OK (writes 200)
Tx2 withdraws 800 -> OK (writes 200)
Total cash dispensed: 1600! Account still shows 200 -> 800 Taka Lost Update!`,
        whyItFailed: [
          t("`FindAsync` ও `SaveChangesAsync`-এর মাঝখানে কোনো রো-লক বা ভার্সন চেক (`xmin` / `RowVersion`) নেই।", "No exclusive lock or optimistic concurrency token (`xmin` / `RowVersion`) guards the read-modify-write gap."),
          t("দুটি ট্রানজ্যাকশনই `Balance == 1000` পড়ে `>= 800` শর্ত পাস করে ফেলে এবং দ্বিতীয় `UPDATE` প্রথমটিকে ওভাররাইট করে।", "Both transactions observe `1000 >= 800` and the second `UPDATE` silently overwrites the first."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: Atomic Conditional `UPDATE` (সবচেয়ে ফাস্ট ও লক-মিনিমাল)", "Step 1: Atomic Conditional `UPDATE` (Fastest & Safest for Single Row)"),
          explain: t("একই রো-তে ব্যালেন্স কমাতে অ্যাপ্লিকেশনে `if` চেক না করে সরাসরি SQL `WHERE balance >= @amount` দিয়ে অ্যাটমিক আপডেট করো। Affected rows `0` এলে ইনসাফিশিয়েন্ট ফান্ডস!", "Push the invariant into a single atomic SQL `UPDATE ... WHERE balance >= @amount`. If `rowsAffected == 0`, reject the withdrawal."),
          lang: "csharp",
          code: `int rows = await db.Database.ExecuteSqlInterpolatedAsync(
    $"UPDATE accounts SET balance = balance - {amount} WHERE id = {acctId} AND balance >= {amount}");
if (rows == 0) throw new InvalidOperationException("Insufficient funds!");`,
          output: `Tx1: rows=1 (balance=200) | Tx2: rows=0 -> Rejected cleanly!`,
          breakdown: [
            t("ডেটাবেস কেবল ওই রো-তে সংক্ষিপ্ত exclusive lock নিয়ে চেক ও বিয়োগ একসাথে অ্যাটমিকভাবে করে।", "The database atomically checks and decrements under a brief row-level exclusive lock."),
            t("কোনো Lost Update বা Double Spend সম্ভব নয়।", "Eliminates both Lost Update and double-spend races completely."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: Optimistic Concurrency Control (CAS / `RowVersion`)", "Step 2: Optimistic Concurrency Control (Compare-And-Set / `RowVersion`)"),
          explain: t("জটিল বিজনেস লজিক থাকলে রো-র সাথে একটি `version` কলাম রাখো এবং `UPDATE ... SET version = version + 1 WHERE id = @id AND version = @expectedVersion` চালাও।", "When complex domain logic spans multiple fields, guard writes with a `version` column (CAS) so concurrent edits fail fast instead of clobbering."),
          lang: "rust",
          code: `// Compare-And-Set style SQL update in Rust
let updated_rows = sqlx::query!(
    "UPDATE wiki_pages SET body = $1, version = version + 1 WHERE id = $2 AND version = $3",
    new_body, page_id, expected_version
).execute(&pool).await?.rows_affected();

if updated_rows == 0 {
    return Err("Concurrent edit detected — reload & merge!");
}`,
          output: `User A: updated_rows=1 (v2) | User B (expected v1): updated_rows=0 -> Safe conflict error!`,
          breakdown: [
            t("রিডের সময় কোনো লক ধরে রাখতে হয় না — তাই হিউম্যান থিঙ্ক-টাইম (যেমন উইকি এডিট) এর জন্য সেরা।", "Holds zero locks while the user edits — ideal for interactive workflows."),
            t("সতর্কতা: PostgreSQL-এ Snapshot Isolation-এর ভেতরে CAS `WHERE` ক্লজ পুরোনো স্ন্যাপশট পড়তে পারে — তাই `READ COMMITTED` বা `FOR UPDATE` চেক করা জরুরি (DDIA p. 268)।", "Watch out: DDIA p. 268 warns that CAS `WHERE` clauses must evaluate against the latest committed value, not a stale snapshot!"),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: মাল্টি-রো ইনভ্যারিয়েন্টে `SELECT ... FOR UPDATE` বনাম `SERIALIZABLE` (SSI)", "Step 3: Multi-Row Invariants via `SELECT ... FOR UPDATE` or `SERIALIZABLE` (SSI)"),
          explain: t("যখন ইনভ্যারিয়েন্ট একাধিক রো-র ওপর নির্ভর করে (যেমন অন-কল ডাক্তার), তখন হয় সংশ্লিষ্ট সব রো লক করতে হয় (`SELECT ... FOR UPDATE`) অথবা ট্রানজ্যাকশনটি `ISOLATION LEVEL SERIALIZABLE` (SSI)-এ চালিয়ে `40001` রিট্রাই করতে হয়।", "For multi-row invariants like on-call doctors, either lock every row participating in the check with `FOR UPDATE` or run under `ISOLATION LEVEL SERIALIZABLE` (SSI) with a `40001` retry loop."),
          lang: "c",
          code: `// PostgreSQL libpq: start an SSI Serializable transaction
PGresult *r = PQexec(conn, "BEGIN ISOLATION LEVEL SERIALIZABLE;");
// 1) SELECT count(*) FROM doctors WHERE on_call = true AND shift_id = 1234;
// 2) UPDATE doctors SET on_call = false WHERE name = 'Alice' AND shift_id = 1234;
// 3) COMMIT; -> if PQresultErrorField(res, PG_DIAG_SQLSTATE) == "40001", retry!`,
          output: `Alice commits OK; Bob gets SQLSTATE 40001 -> retries -> sees count=1 -> stays on call!`,
          breakdown: [
            t("SSI-তে রিড ব্লক হয় না, তাই রিড-হেভি ওয়ার্কলোডে 2PL-এর চেয়ে অনেক বেশি কনকারেন্সি মেলে।", "SSI avoids blocking readers, giving far better concurrency than 2PL on read-heavy workloads."),
            t("ট্রানজ্যাকশন যত ছোট রাখবে, SSI অ্যাবর্ট রেট তত কম হবে (DDIA p. 288)।", "Keeping read-write transactions short minimizes SSI abort rates (DDIA p. 288)."),
          ],
        },
      ],
      expressionInspector: [
        {
          expr: "READ COMMITTED",
          type: "IsolationLevel",
          value: "No Dirty Read / Write",
          explanation: t("প্রতিটি SQL স্টেটমেন্ট আলাদা স্ন্যাপশট দেখে; Read Skew, Lost Update ও Write Skew সবই সম্ভব।", "Each statement sees its own snapshot; Read Skew, Lost Updates, and Write Skew remain possible."),
        },
        {
          expr: "REPEATABLE READ (PG)",
          type: "IsolationLevel",
          value: "Snapshot Isolation (MVCC)",
          explanation: t("পুরো ট্রানজ্যাকশন একটি স্ন্যাপশট দেখে; Read Skew ও Lost Update ঠেকায়, কিন্তু Write Skew সম্ভব!", "Single snapshot per transaction; stops Read Skew and Lost Updates in PG, yet still allows Write Skew!"),
        },
        {
          expr: "SERIALIZABLE (PG)",
          type: "IsolationLevel",
          value: "SSI (Optimistic)",
          explanation: t("MVCC + `SIREAD` কনফ্লিক্ট ডিটেকশন; Write Skew ও Phantom সব ঠেকায় — অ্যাপে `40001` রিট্রাই লাগবে।", "MVCC + `SIREAD` tracking; prevents Write Skew and Phantoms — requires `40001` retry in app code."),
        },
      ],
      traps: [
        {
          title: t("ফাঁদ ১: PostgreSQL-এ `REPEATABLE READ` মানেই 'কোনো Write Skew হবে না' ভাবা!", "Trap 1: Assuming `REPEATABLE READ` Prevents Write Skew"),
          severity: "security",
          lang: "csharp",
          incorrectCode: `using var tx = await db.Database.BeginTransactionAsync(IsolationLevel.RepeatableRead);
// Checks SUM(accounts) >= 0 across 2 accounts, then updates only Account A!
// Concurrent Tx updates only Account B -> Both commit, total goes negative!`,
          errorOutput: `Account A = -200, Account B = +100 -> Combined balance = -100 (Write Skew!)`,
          correctCode: `using var tx = await db.Database.BeginTransactionAsync(IsolationLevel.Serializable);
// Wrapped in SQLSTATE 40001 retry loop -> SSI catches the multi-row Write Skew!`,
          explanation: t("DDIA p. 260: SQL স্ট্যান্ডার্ডের `REPEATABLE READ` নামটি বিভ্রান্তিকর — PostgreSQL-এ এটি আসলে Snapshot Isolation, যা Write Skew ঠেকায় না।", "PostgreSQL's `REPEATABLE READ` implements Snapshot Isolation, which does NOT prevent Write Skew across disjoint rows."),
        },
        {
          title: t("ফাঁদ ২: দীর্ঘ-চলমান (Long-Running) রিড ট্রানজ্যাকশন খুলে রেখে MVCC Bloat তৈরি করা", "Trap 2: Idle-in-Transaction Sessions Causing MVCC Table Bloat"),
          severity: "perf",
          lang: "c",
          incorrectCode: `PQexec(conn, "BEGIN;");
PQexec(conn, "SELECT * FROM orders LIMIT 1;");
// Application waits 40 minutes for user input / external HTTP call before COMMIT!`,
          errorOutput: `Autovacuum cannot reclaim millions of dead tuples -> table bloats 10x & queries crawl!`,
          correctCode: `// Always set idle_in_transaction_session_timeout = '30s' and finish tx before HTTP calls!
PQexec(conn, "SET idle_in_transaction_session_timeout = '30s';");`,
          explanation: t("যতক্ষণ একটি পুরোনো স্ন্যাপশট খোলা থাকে, `VACUUM` তার পরের কোনো ডেড ভার্সন মুছতে পারে না — ফলে পুরো ডেটাবেসে টেবিল ব্লোট হয়!", "Any open snapshot pins the MVCC horizon, preventing `VACUUM` from reclaiming dead tuples across the entire database."),
        },
        {
          title: t("ফাঁদ ৩: Retryable `SERIALIZABLE` ট্রানজ্যাকশনের ভেতর নন-আইডেমপোটেন্ট এক্সটার্নাল কল করা", "Trap 3: Triggering External Side Effects Inside a Retryable SSI Transaction"),
          severity: "crash",
          lang: "rust",
          incorrectCode: `loop {
    let mut tx = pool.begin_serializable().await?;
    charge_credit_card(user_id, 500).await?; // BUG: charges card BEFORE commit!
    insert_order(&mut tx).await?;
    match tx.commit().await { Ok(_) => break, Err(e) if is_40001(&e) => continue, Err(e) => return Err(e) }
}`,
          errorOutput: `40001 retry fires twice -> customer's credit card charged 3 times for 1 order!`,
          correctCode: `// Commit order + Outbox row in DB first, then asynchronously process payment with idempotency key!
tx.commit().await?;
enqueue_payment_with_idempotency_key(order_id).await?;`,
          explanation: t("SSI অ্যাবর্ট করলে রিট্রাই লুপ পুরো ফাংশন আবার চালায় — তাই ট্রানজ্যাকশনের ভেতর শুধু ডেটাবেস অপারেশন রাখো এবং এক্সটার্নাল কাজের জন্য Transactional Outbox + Idempotency Key ব্যবহার করো।", "Because `40001` retries re-execute the transaction body, keep external API calls outside the DB transaction using an Outbox + Idempotency Key."),
        },
      ],
      advancedDive: {
        heading: t("ডিপ ডাইভ: 2PL Gap Locks (InnoDB) বনাম SSI (PostgreSQL) ও দুর্বল আইসোলেশন কখন যথেষ্ট?", "Deep Dive: InnoDB 2PL Gap Locks vs. PostgreSQL SSI & Picking the Right Isolation Level"),
        intro: t("রিয়েল-ওয়ার্ল্ড সিস্টেমে সব ট্রানজ্যাকশন `SERIALIZABLE` করা জরুরি নয় — কখন কোন লেভেল বেছে নেবে:", "Choosing the right isolation level per workload separates senior database engineers from guesswork:"),
        blocks: [
          {
            title: t("১. MySQL InnoDB-এর Next-Key / Gap Locks বনাম PostgreSQL SSI", "1. MySQL InnoDB Next-Key / Gap Locks vs. PostgreSQL SSI"),
            body: t("InnoDB-তে `REPEATABLE READ` সাধারণ রিডে MVCC স্ন্যাপশট দেয়, কিন্তু `FOR UPDATE` বা `SERIALIZABLE`-এ ইনডেক্সের ফাঁকা জায়গাতেও **Gap Lock / Next-Key Lock** বসিয়ে Phantom ঠেকায় — যার ফলে ডেডলক বেশি হয়। অন্যদিকে PostgreSQL SSI কোনো লক দিয়ে রিড ব্লক করে না, বরং কমিটে কনফ্লিক্ট চেক করে।", "InnoDB uses 2PL with Next-Key/Gap Locks to block phantom inserts into index ranges, increasing lock contention and deadlocks. PostgreSQL's SSI avoids read blocking altogether and resolves conflicts optimistically via commit-time aborts."),
          },
          {
            title: t("২. SSI-এ False-Positive Aborts কেন হয়?", "2. Why Does SSI Sometimes Abort Non-Conflicting Transactions?"),
            body: t("DDIA p. 287: প্রতিটি আলাদা রো-র বদলে পেজ বা টেবিল গ্র্যানুলারিটিতে `SIREAD` ট্র্যাক করলে মেমোরি বাঁচে, কিন্তু মাঝেমধ্যে সত্যিকারের কনফ্লিক্ট না থাকলেও নিরাপদ থাকার জন্য SSI অ্যাবর্ট (false positive) করতে পারে। তাই `SERIALIZABLE` কোডে রিট্রাই লুপ বাধ্যতামূলক।", "To keep bookkeeping memory bounded, SSI may promote row-level `SIREAD` locks to page/relation granularity, causing occasional false-positive `40001` aborts — another reason retry loops are non-negotiable."),
          },
          {
            title: t("৩. প্রোডাকশন চয়েস গাইড", "3. Practical Isolation Selection Guide"),
            body: t("সাধারণ CRUD ও সিঙ্গেল-রো Atomic `UPDATE`-এ `READ COMMITTED` যথেষ্ট। রিপোর্টিং, ব্যাকআপ ও কনসিস্টেন্ট ড্যাশবোর্ডে `REPEATABLE READ` (Snapshot)। আর ডাবল-বুকিং, অ্যাকাউন্ট ট্রান্সফার বা মাল্টি-রো ইনভ্যারিয়েন্টে `SERIALIZABLE` (SSI + retry) অথবা `UNIQUE`/Exclusion constraint + `FOR UPDATE` ব্যবহার করো।", "Use `READ COMMITTED` + atomic updates for simple single-row CRUD; Snapshot (`REPEATABLE READ`) for consistent reporting/backups; and `SERIALIZABLE` (with retries) or explicit constraints/`FOR UPDATE` for multi-row business invariants."),
          },
        ],
        checklist: [
          t("প্রতিটি `read-modify-write` কোডপাথ অ্যাটমিক SQL, `FOR UPDATE`, বা Optimistic `RowVersion` দিয়ে সুরক্ষিত?", "Audited every read-modify-write path for atomic SQL, `FOR UPDATE`, or optimistic `RowVersion`?"),
          t("মাল্টি-রো বা অস্তিত্বহীন রো (Phantom) ইনভ্যারিয়েন্টের জন্য `UNIQUE`/Exclusion constraint বা `SERIALIZABLE` ব্যবহার করেছ?", "Protected multi-row and phantom invariants with constraints or `SERIALIZABLE`?"),
          t("সব `SERIALIZABLE` ট্রানজ্যাকশনে `40001` jittered retry এবং `idle_in_transaction_session_timeout` সেট করা আছে?", "Wrapped `SERIALIZABLE` transactions in jittered `40001` retries and set `idle_in_transaction_session_timeout`?"),
        ],
      },
      practicePrompt: {
        title: t("হাতে-কলমে চ্যালেঞ্জ: MVCC স্ন্যাপশট ভিজিবিলিটি যাচাই", "Hands-On Challenge: Trace MVCC Snapshot Visibility"),
        prompt: t(
          "ধরো `tx100` শুরু হওয়ার সময় সক্রিয় (uncommitted) ট্রানজ্যাকশন ছিল `{98}` এবং `tx97` ইতিমধ্যেই কমিট হয়ে গিয়েছিল। পরে `tx101` শুরু হয়ে একটি রো আপডেট করে কমিট করে ফেলে। `tx100` নিচের ৩টি ভার্সনের মধ্যে কোনটি দেখবে? (A) `created=95, deleted=98`, (B) `created=98, deleted=0`, (C) `created=97, deleted=101`। কোড বা যুক্তিতে প্রমাণ করো।",
          "When `tx100` begins, `tx98` is still active, `tx97` is committed, and `tx101` starts later and commits. Which of these three versions are visible to `tx100`? (A) `created=95, deleted=98`, (B) `created=98, deleted=0`, (C) `created=97, deleted=101`.",
        ),
        hint: t("স্ন্যাপশট নেওয়ার সময় যারা active (`98`) বা পরে এসেছে (`101`), তাদের তৈরি বা ডিলিট — কোনোটিই `tx100`-এর কাছে দৃশ্যমান নয়!", "Both creation and deletion by active (`98`) or future (`101`) transactions are invisible to `tx100`!"),
        lang: "c",
        sampleSolution: `// (A) created=95 (visible) AND deleted=98 (active -> deletion invisible!) => VISIBLE!
// (B) created=98 (active -> creation invisible!) => NOT visible!
// (C) created=97 (committed < 100 -> visible) AND deleted=101 (future -> deletion invisible!) => VISIBLE!`,
      },
      nextBridge: {
        text: t(
          "এখন আমরা একটি সিঙ্গেল নোডের ভেতর স্টোরেজ, ক্র্যাশ রিকভারি এবং ট্রানজ্যাকশন আইসোলেশন সম্পূর্ণ আয়ত্ত করেছি। কিন্তু যখন একটি মেশিন আর ডেটা বা ট্র্যাফিক সামলাতে পারে না, তখন ডেটাকে একাধিক সার্ভারে কপি (**Replication**) ও ভাগ (**Partitioning / Sharding**) করতে হয় — চলো পরের অধ্যায়ে ডিস্ট্রিবিউটেড ডেটার জগতে ঢুকি!",
          "With single-node durability and isolation mastered, what happens when one machine can no longer hold the data or survive outages? Next up: **Replication, Leaderless Quorums, and Partitioning / Sharding**!",
        ),
        nextSlug: "ddia-replication-partitioning-sharding",
        nextTitle: t(
          "রেপ্লিকেশন, কোয়োরাম ও শার্ডিং: সিঙ্গেল-লিডার থেকে ডায়নামো `W+R>N` ও পার্টিশনিং",
          "Replication, Quorums & Sharding: Single-Leader Lag, Dynamo `W+R>N` & Partitioning",
        ),
      },
    },
  },

  // =========================================================================
  // LESSON 606: ddia-replication-partitioning-sharding
  // =========================================================================
  {
    slug: "ddia-replication-partitioning-sharding",
    stageId: 4,
    order: 606,
    codeMode: "tri-lang",
    title: t(
      "রেপ্লিকেশন, কোয়োরাম ও শার্ডিং: সিঙ্গেল-লিডার ল্যাগ, ডায়নামো `W+R>N`, Sloppy Quorum ও পার্টিশনিং",
      "Replication, Quorums & Sharding: Single-Leader Lag, Dynamo `W+R>N`, Sloppy Quorums & Partitioning",
    ),
    shortTitle: t("রেপ্লিকেশন, কোয়োরাম ও শার্ডিং", "Replication, Quorums & Sharding"),
    summary: t(
      "Single-Leader (Sync, Semi-Sync ও Async) রেপ্লিকেশনে Replication Lag কীভাবে Read-After-Write ও Monotonic Reads ভাঙে, Multi-Leader-এ রাইট কনফ্লিক্ট ও LWW/CRDT কীভাবে কাজ করে, Leaderless Dynamo সিস্টেমে `W + R > N` কোয়োরাম, Read Repair, Anti-Entropy Merkle Tree ও Sloppy Quorum / Hinted Handoff-এর ট্রেড-অফ, এবং Key-Range বনাম Hash Partitioning, Hotspot ও Local বনাম Global Secondary Index-এর ডিজাইন।",
      "How Single-Leader replication lag breaks Read-After-Write and Monotonic Reads, how Multi-Leader conflict resolution (LWW vs. CRDTs) works, how Leaderless Dynamo quorums (`W + R > N`), Read Repair, Anti-Entropy Merkle Trees, and Sloppy Quorums / Hinted Handoff trade consistency for availability, and how Key-Range vs. Hash Partitioning, hotspots, and local vs. global secondary indexes scale writes.",
    ),
    readMinutes: 30,
    difficulty: "Advanced",
    prerequisites: ["ddia-transactions-mvcc-isolation", "consistent-hashing-ring"],
    whyItMatters: t(
      "যখন একটি সার্ভারের CPU বা ডিস্ক আর ডেটা সামলাতে পারে না, অথবা একটি ডেটাসেন্টার ডাউন হলেও সার্ভিস চালু রাখতে হয়, তখন রেপ্লিকেশন (কপি) ও পার্টিশনিং (শার্ডিং) অপরিহার্য। কিন্তু ভুল কনফিগারেশন — যেমন Async রিড-রেপ্লিকা থেকে নিজের প্রোফাইল আপডেট পড়ে 'ডেটা হারিয়েছে' মনে হওয়া, বা টাইমস্ট্যাম্প দিয়ে Key-Range পার্টিশন করে একটি শার্ডে ১০০% হটস্পট বানানো — বড় স্কেলে প্রোডাকশন ভেঙে দেয়।",
      "Scaling beyond one machine or surviving datacenter outages requires Replication and Partitioning. Misunderstanding them leads directly to painful production incidents: users seeing vanished edits from lagging async replicas, silent data loss under Last-Write-Wins, or a single hot shard melting under timestamp-range partitioning.",
    ),
    mentalModel: {
      heading: t(
        "Replication ডেটাকে কপি করে বাঁচায় ও রিড বাড়ায়; Partitioning ডেটাকে ভাগ করে রাইট ও স্টোরেজ বাড়ায়!",
        "Replication Copies Data for Fault Tolerance & Read Scale; Partitioning Splits Data for Write & Storage Scale",
      ),
      paragraphs: [
        t(
          "সবচেয়ে জনপ্রিয় মডেল **Single-Leader Replication** (PostgreSQL, MySQL, MongoDB, Kafka): সব রাইট **Leader**-এ যায় এবং WAL/Binlog স্ট্রিম হয়ে **Followers**-এ পৌঁছায় (DDIA Ch 5, PDF pp. 174–188)। **Fully Synchronous** করলে একটি ফলোয়ার ডাউন হলেই পুরো রাইট থেমে যায়; তাই বাস্তবে **Semi-Synchronous** (১টি ফলোয়ার sync, বাকিগুলো async) বা **Asynchronous** ব্যবহৃত হয়। কিন্তু Async রেপ্লিকেশনে **Replication Lag** তৈরি হয়, যার ফলে তিনটি বাস্তব সমস্যা দেখা দেয়: (১) **Read-After-Write (Read-Your-Writes)** ভঙ্গ — ইউজার কমেন্ট পোস্ট করে রিলোড দিলে স্টেল ফলোয়ার থেকে নিজের কমেন্টটাই দেখতে পায় না (সমাধান: ইউজার যা বদলেছে তা লিডার থেকে পড়া, অথবা শেষ রাইটের LSN/timestamp ট্র্যাক করা); (২) **Monotonic Reads** ভঙ্গ — প্রথম রিড ফাস্ট ফলোয়ার থেকে নতুন ডেটা দেখে, পরের রিড স্লো ফলোয়ার থেকে 'অতীতে ফিরে যাওয়া' দেখে (সমাধান: একই ইউজারকে সবসময় একই রেপ্লিকায় পিন করা); (৩) **Consistent Prefix Reads** ভঙ্গ — প্রশ্ন দেখার আগেই উত্তর দেখা!",
          "**Single-Leader Replication** (PostgreSQL, MySQL, Kafka) routes writes to one leader and streams logs to followers (DDIA Ch 5, PDF pp. 174–188). Because full synchronous replication halts writes whenever any follower dies, systems use **semi-synchronous** or **asynchronous** replication — introducing **replication lag**. Lag causes three concrete user-visible anomalies: violating **Read-After-Write** (posting a comment and seeing it vanish on refresh), **Monotonic Reads** (jumping backward in time across followers), and **Consistent Prefix Reads** (seeing an answer before its question).",
        ),
        t(
          "মাল্টি-ডেটাসেন্টার বা অফলাইন অ্যাপে **Multi-Leader Replication** ব্যবহৃত হয়, কিন্তু দুটি লিডার একই কী একসাথে বদলালে **Write Conflict** হয়। **Leaderless (Dynamo-style)** ডেটাবেসে (Cassandra, Riak, DynamoDB) কোনো লিডার নেই — ক্লায়েন্ট সরাসরি `N`টি রেপ্লিকায় রাইট পাঠায় এবং অন্তত `W`টির অ্যাকনলেজমেন্ট নেয়; রিডে `R`টি রেপ্লিকা থেকে পড়ে সবচেয়ে নতুন ভার্সন বেছে নেয়। যদি **`W + R > N`** হয় (যেমন `N=3, W=2, R=2`), তবে রাইট-সেট ও রিড-সেটে অন্তত ১টি নোড **ওভারল্যাপ** করবেই! পিছিয়ে থাকা রেপ্লিকা ঠিক করতে চলে **Read Repair** (রিডের সময় স্টেল নোড আপডেট) এবং ব্যাকগ্রাউন্ড **Anti-Entropy** (যার জন্য **Merkle Tree** হ্যাশ তুলনা করে কেবল ভিন্ন রেঞ্জ সিঙ্ক করা হয় — Database Internals Ch 11)। আর নেটওয়ার্ক পার্টিশনে হোম নোড না পেলে পাশের সুস্থ নোডে অস্থায়ীভাবে রেখে **Sloppy Quorum & Hinted Handoff** অ্যাভেইলেবিলিটি বাঁচায় — তবে এতে `W + R > N` থাকলেও স্টেল রিড হতে পারে! আর কনকারেন্ট রাইটে **Last-Write-Wins (LWW)** চুপচাপ ডেটা হারায়; নিরাপদ মার্জের জন্য লাগে **Version Vectors** বা **CRDTs** (DDIA pp. 206–215)।",
          "Multi-datacenter setups use **Multi-Leader** (which introduces write conflicts) or **Leaderless Dynamo-style** replication (Cassandra, Riak, DynamoDB). In leaderless stores, writes wait for `W` of `N` replicas and reads query `R` replicas; whenever **`W + R > N`**, the write and read sets overlap on at least one up-to-date node. Stale nodes catch up via **Read Repair** and background **Anti-Entropy** powered by **Merkle Trees** (Database Internals Ch 11). During network partitions, **Sloppy Quorums & Hinted Handoff** preserve write availability by writing to reachable non-home nodes temporarily, at the cost of breaking strict `W + R > N` freshness. Beware **Last-Write-Wins (LWW)** — it silently discards concurrent writes unless paired with **Version Vectors** or **CRDTs** (DDIA pp. 206–215).",
        ),
        t(
          "এবার বিশাল ডেটাসেট ভাগ করার পালা — **Partitioning (Sharding)** (DDIA Ch 6, PDF pp. 221–240)। দুটি প্রধান পদ্ধতি: (১) **Key-Range Partitioning** (HBase, Bigtable, TiKV) — এনসাইক্লোপিডিয়ার ভলিউমের মতো সাজানো রেঞ্জে ভাগ, ফলে **Range Scan** দারুণ দ্রুত; কিন্তু কী যদি টাইমস্ট্যাম্প হয়, তবে আজকের সব রাইট একটিমাত্র শার্ডে গিয়ে **Hot Spot** বানায়! (২) **Hash Partitioning** (Cassandra, DynamoDB, MongoDB hashed) — কী-র হ্যাশ নিয়ে সুষমভাবে সব শার্ডে ছড়িয়ে দেয় (হটস্পট কমে), কিন্তু Range Scan করতে সব শার্ডে কোয়েরি পাঠাতে হয়। তবু কোনো সেলিব্রিটির অ্যাকাউন্টে লাখো লাইক এলে হ্যাশও হটস্পট ঠেকাতে পারে না — তখন কী-র সাথে ছোট র‍্যান্ডম সাফিক্স (`celebrity_id#00..#99`) যোগ করে **Key Salting** করতে হয়!",
          "To scale writes and storage beyond one machine, we use **Partitioning (Sharding)** (DDIA Ch 6, PDF pp. 221–240). **Key-Range Partitioning** (Bigtable, HBase) preserves sorted order for fast range scans, but monotonic keys like timestamps send 100% of writes to one hot shard. **Hash Partitioning** (Cassandra, DynamoDB) spreads keys uniformly to avoid range skew, sacrificing efficient range scans — yet an extreme celebrity key still requires application-level **key salting** (appending `00..99` to split writes across shards).",
        ),
        t(
          "শার্ডেড ডেটাবেসে সবচেয়ে জটিল অংশ হলো **Secondary Indexes** (DDIA pp. 228–232): (ক) **Document-Partitioned (Local Index)** — প্রতিটি শার্ড শুধু নিজের ডকুমেন্টের সেকেন্ডারি ইনডেক্স রাখে; ফলে রাইট ফাস্ট (১টি শার্ডেই), কিন্তু সেকেন্ডারি কী দিয়ে রিড করতে হলে সব শার্ডে **Scatter/Gather** চালাতে হয় (tail latency amplification!)। (খ) **Term-Partitioned (Global Index)** — সেকেন্ডারি ইনডেক্স নিজেই আলাদাভাবে শার্ডেড; ফলে রিড ১টি শার্ড থেকেই হয়, কিন্তু একটি ডকুমেন্ট লিখলে একাধিক শার্ডের গ্লোবাল ইনডেক্স আপডেট করতে হয় (প্রায়ই asynchronously)।",
          "Sharding makes **Secondary Indexes** tricky (DDIA pp. 228–232): **Document-Partitioned (Local) Indexes** keep writes fast on one shard, but reads must **scatter/gather** across every shard (amplifying tail latency). **Term-Partitioned (Global) Indexes** let reads hit a single index shard, but writes touch multiple shards and are usually updated asynchronously.",
        ),
      ],
      analogy: t(
        "Single-Leader Replication হলো একজন মূল শিক্ষকের নোটবুক (Leader), যা দেখে ৩ জন ছাত্র নিজের খাতায় কপি করছে (Followers) — স্লো ছাত্রের খাতা দেখলে (Replication Lag) সর্বশেষ বোর্ডের লেখাটা মিস হতে পারে! Dynamo `W + R > N` হলো ৩ জন পাহারাদারের মধ্যে অন্তত ২ জনকে নতুন পাসওয়ার্ড বলা (`W=2`) এবং ঢোকার সময় যেকোনো ২ জনকে জিজ্ঞেস করা (`R=2`) — অন্তত ১ জন নতুন পাসওয়ার্ড জানবেই! আর Sharding হলো লাইব্রেরির বই A–Z ভলিউমে ভাগ করা (Key-Range) বনাম বইয়ের ISBN হ্যাশ করে তাক বরাদ্দ করা (Hash Partitioning)!",
        "Dynamo `W + R > N` is telling a new passcode to at least 2 of 3 guards (`W=2`) and asking any 2 guards on entry (`R=2`) — by the pigeonhole principle, at least one guard knows the latest code! Sharding is splitting a library by alphabet ranges (fast A–C scans, hot 'S' shelf) versus hashing ISBNs evenly across shelves (uniform load, no range scans).",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি ৩-নোড (`N = 3`) Dynamo ক্লাস্টারে `W = 2, R = 2` (`W + R = 4 > 3`) সেট করা আছে। তবুও কি কখনো একটি সফল রাইটের পর রিড করলে **পুরোনো (stale) মান** ফেরত আসতে পারে?",
        "In a 3-node (`N = 3`) Dynamo cluster configured with `W = 2, R = 2` (`W + R = 4 > 3`), can a read after a successful write STILL return a **stale value**?",
      ),
      answer: t(
        "**হ্যাঁ! অন্তত ৪টি কারণে (DDIA pp. 203–204):** (১) **Sloppy Quorum** চালু থাকলে `W=2` রাইট হয়তো হোম নোডের বদলে বাইরের নোডে গেছে, আর `R=2` রিড হোম নোড থেকে পুরোনো ডেটা পড়েছে! (২) দুটি **কনকারেন্ট রাইট** একসাথে চললে (LWW ক্লক স্কিউ) একটির মান হারাতে পারে; (৩) একটি রাইট একটি রিডের সাথে **একই সময়ে (concurrently)** চললে কোনো নোড নতুন আর কোনো নোড পুরোনো মান দেখাতে পারে; (৪) কোনো নোড ক্র্যাশ করে ব্যাকআপ থেকে রিস্টোর হলে তার নতুন ডেটা মুছে গিয়ে কোয়োরামের নিচে নেমে যেতে পারে!",
        "**Yes — for at least four reasons (DDIA pp. 203–204):** (1) **Sloppy Quorums** route writes to temporary non-home nodes that `R` doesn't query; (2) concurrent writes with LWW/clock skew can drop a write; (3) a read overlapping an in-progress write may see either value; (4) a failed node restored from an older backup can drop the live replicas below `W`!",
      ),
    },
    visualizerId: "replication-quorum",
    visualizerIntro: t(
      "Single-Leader Replication Lag, `W + R > N` কোয়োরাম ওভারল্যাপ এবং Sloppy Quorum / Hinted Handoff কীভাবে কাজ করে নিচের ইন্টারেক্টিভ ভিজ্যুয়ালাইজারে পরীক্ষা করো।",
      "Experiment with `N`, `W`, `R` quorum overlap, replication lag, and Sloppy Quorums in the interactive visualizer below.",
    ),
    codeExample: {
      title: t(
        "Dynamo কোয়োরাম রিড/রিপেয়ার, Anti-Entropy Merkle Tree ও Hash-Partitioned Router (C, Rust ও C#)",
        "Dynamo Quorum + Read Repair, Anti-Entropy Merkle Tree & Partition Router in C, Rust & C#",
      ),
      description: t(
        "C-তে Anti-Entropy Merkle Tree নোড হ্যাশ তুলনা, Rust-এ `W + R > N` কোয়োরাম রিড + Read Repair সিমুলেশন, এবং C#-এ Read-After-Write সেশন LSN রাউটিং + Celebrity Key Salting দেখো।",
        "Inspect Merkle Tree anti-entropy diffing in C, Dynamo quorum read + read repair in Rust, and Read-After-Write LSN routing + key salting in C#.",
      ),
      c: {
        code: `#include <stdio.h>
#include <stdint.h>

// Simple FNV-1a 32-bit hash for Merkle Tree leaf & parent nodes
static uint32_t fnv1a(uint32_t a, uint32_t b) {
    uint32_t h = 2166136261u;
    h = (h ^ a) * 16777619u;
    h = (h ^ b) * 16777619u;
    return h;
}

typedef struct {
    uint32_t leaf[4];   // 4 key-range buckets
    uint32_t mid[2];    // internal nodes
    uint32_t root;      // root hash
} MerkleTree;

static void build_merkle(MerkleTree *t, const uint32_t buckets[4]) {
    for (int i = 0; i < 4; i++) t->leaf[i] = buckets[i];
    t->mid[0] = fnv1a(t->leaf[0], t->leaf[1]);
    t->mid[1] = fnv1a(t->leaf[2], t->leaf[3]);
    t->root   = fnv1a(t->mid[0],  t->mid[1]);
}

static void diff_merkle(const MerkleTree *a, const MerkleTree *b) {
    if (a->root == b->root) {
        printf("Replicas in sync (0 keys transferred!)\\n");
        return;
    }
    for (int m = 0; m < 2; m++) {
        if (a->mid[m] != b->mid[m]) {
            for (int k = m * 2; k < m * 2 + 2; k++) {
                if (a->leaf[k] != b->leaf[k]) {
                    printf("Divergence isolated to bucket #%d -> sync ONLY this range!\\n", k);
                }
            }
        }
    }
}

int main(void) {
    MerkleTree r1, r2;
    uint32_t b1[4] = { 0x11, 0x22, 0x33, 0x44 };
    uint32_t b2[4] = { 0x11, 0x22, 0x99, 0x44 }; // Only bucket #2 diverged!
    build_merkle(&r1, b1);
    build_merkle(&r2, b2);
    diff_merkle(&r1, &r2);
    return 0;
}`,
        note: t(
          "Merkle Tree-তে রুট হ্যাশ মিললেই **০ বাইট** ডেটা পাঠিয়ে সিঙ্ক নিশ্চিত করা যায়; আর না মিললে শুধু ভিন্ন সাব-ট্রি ধরে নিচে নেমে ঠিক যে বাকেটটি আলাদা, কেবল সেটিই সিঙ্ক করা হয় (O(log N) নেটওয়ার্ক এক্সচেঞ্জ)!",
          "When Merkle root hashes match, zero keys are exchanged; when they differ, anti-entropy descends only the mismatched branch to sync the exact diverged range in O(log N) comparisons.",
        ),
        runCmd: "gcc -O2 -Wall merkle_sync.c -o merkle_sync && ./merkle_sync",
      },
      rust: {
        code: `#[derive(Debug, Clone)]
struct Replica {
    id: usize,
    version: u64,
    value: String,
    online: bool,
}

fn quorum_read_and_repair(replicas: &mut [Replica], r: usize) -> Result<(u64, String), &'static str> {
    let mut responses: Vec<(usize, u64, String)> = Vec::new();
    for rep in replicas.iter() {
        if rep.online && responses.len() < r {
            responses.push((rep.id, rep.version, rep.value.clone()));
        }
    }
    if responses.len() < r {
        return Err("Quorum R not met!");
    }

    // Pick highest version among R responses
    let (_, best_ver, best_val) = responses.iter().max_by_key(|x| x.1).unwrap().clone();

    // Read Repair: asynchronously push newer version to any stale responder!
    for (id, ver, _) in responses {
        if ver < best_ver {
            println!("[Read Repair] Updating stale replica {} (v{} -> v{})", id, ver, best_ver);
            replicas[id].version = best_ver;
            replicas[id].value = best_val.clone();
        }
    }
    Ok((best_ver, best_val))
}

fn main() {
    // N=3, W=2 wrote v5 to replicas 0 & 1; replica 2 was lagging at v4
    let mut cluster = vec![
        Replica { id: 0, version: 5, value: "Dhaka".into(), online: true },
        Replica { id: 1, version: 5, value: "Dhaka".into(), online: true },
        Replica { id: 2, version: 4, value: "Old".into(),   online: true },
    ];
    // Read from R=2 (including stale replica 2 by taking replicas 1 & 2)
    cluster[0].online = false;
    let res = quorum_read_and_repair(&mut cluster, 2).unwrap();
    println!("Client got: {:?} | Replica 2 now: v{}={}", res, cluster[2].version, cluster[2].value);
}`,
        note: t(
          "`N=3, W=2, R=2`: রিডে একটি স্টেল রেপ্লিকা (v4) এবং একটি আপ-টু-ডেট রেপ্লিকা (v5) মিললে ক্লায়েন্ট সর্বশেষ `v5` পায় এবং সাথে সাথেই **Read Repair** চালিয়ে স্টেল রেপ্লিকাটিকেও `v5`-এ তুলে দেয়!",
          "With `N=3, W=2, R=2`, even if one queried replica is stale (`v4`), the overlap guarantees a fresh replica (`v5`), and **Read Repair** immediately heals the stale node.",
        ),
        runCmd: "rustc -O dynamo_quorum.rs && ./dynamo_quorum",
      },
      csharp: {
        code: `using System;

public sealed class ReplicationAndShardRouter
{
    private readonly int _shardCount;
    private readonly int _saltBuckets;

    public ReplicationAndShardRouter(int shardCount, int saltBuckets = 16)
    {
        _shardCount = shardCount;
        _saltBuckets = saltBuckets;
    }

    // 1. Read-After-Write Consistency via LSN watermark
    public string PickReadTarget(long userLastWriteLsn, long followerAppliedLsn)
    {
        return followerAppliedLsn >= userLastWriteLsn
            ? "AsyncFollower (caught up!)"
            : "Leader (follower lagging behind user's write LSN)";
    }

    // 2. Hash Partitioning + Celebrity Key Salting to eliminate hot shards
    public int RouteWriteShard(string entityKey, bool isHotCelebrity)
    {
        string routedKey = isHotCelebrity
            ? $"{entityKey}#{Random.Shared.Next(0, _saltBuckets):D2}"
            : entityKey;

        uint hash = 2166136261u;
        foreach (char c in routedKey) hash = (hash ^ c) * 16777619u;
        return (int)(hash % (uint)_shardCount);
    }
}

public static class Program
{
    public static void Main()
    {
        var router = new ReplicationAndShardRouter(shardCount: 8, saltBuckets: 16);
        Console.WriteLine(router.PickReadTarget(userLastWriteLsn: 5020, followerAppliedLsn: 5012));
        Console.WriteLine(router.PickReadTarget(userLastWriteLsn: 5020, followerAppliedLsn: 5025));

        Console.WriteLine($"Normal user shard:    {router.RouteWriteShard("user:42", false)}");
        Console.WriteLine($"Celebrity write #1 -> {router.RouteWriteShard("celeb:1", true)}");
        Console.WriteLine($"Celebrity write #2 -> {router.RouteWriteShard("celeb:1", true)}");
    }
}`,
        note: t(
          "দুটি প্রোডাকশন টেকনিক একসাথে: (১) ইউজারের শেষ রাইট LSN ট্র্যাক করে স্টেল ফলোয়ার এড়ানো (**Read-After-Write**), এবং (২) সেলিব্রিটি কী-তে `#00..#15` সাফিক্স যোগ করে রাইট হটস্পট ভাগ করা (রিডে ১৬টি বাকেট মার্জ করতে হবে)!",
          "Two battle-tested patterns: (1) routing by `userLastWriteLsn` to guarantee **Read-After-Write**, and (2) salting celebrity keys across 16 buckets to break hot-shard bottlenecks (at the cost of merging 16 buckets on read).",
        ),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: t("Async Replication Lag-এর ৩টি গ্যারান্টি", "3 Consistency Guarantees Against Replication Lag"),
        detail: t(
          "**Read-After-Write** (নিজের রাইট সাথে সাথে দেখা), **Monotonic Reads** (সময়ে পেছনে না যাওয়া), এবং **Consistent Prefix Reads** (কার্যকারণ ক্রম বজায় রাখা)।",
          "**Read-After-Write** (see your own updates), **Monotonic Reads** (never jump backward in time), and **Consistent Prefix Reads** (preserve causal order).",
        ),
      },
      {
        title: t("Dynamo Quorums (`W + R > N`), Read Repair ও Anti-Entropy", "Dynamo Quorums (`W + R > N`), Read Repair & Anti-Entropy"),
        detail: t(
          "`W + R > N` ওভারল্যাপ নিশ্চিত করে; Read Repair রিডের সময় ও Anti-Entropy Merkle Tree ব্যাকগ্রাউন্ডে স্টেল রেপ্লিকা সিঙ্ক করে। Sloppy Quorum অ্যাভেইলেবিলিটি বাড়ালেও স্টেল রিড হতে পারে।",
          "`W + R > N` ensures overlap in healthy quorums; Read Repair and Merkle-Tree Anti-Entropy heal stale replicas, while Sloppy Quorums trade freshness for write availability.",
        ),
      },
      {
        title: t("Key-Range বনাম Hash Partitioning + Hot Spots", "Key-Range vs. Hash Partitioning + Hot Spots"),
        detail: t(
          "Key-Range রেঞ্জ-স্ক্যান ফাস্ট করে কিন্তু টাইমস্ট্যাম্পে হটস্পট তৈরি করে; Hash লোড ছড়ায় কিন্তু রেঞ্জ-স্ক্যান ভাঙে। এক্সট্রিম সেলিব্রিটি কী-তে Key Salting লাগে।",
          "Key-Range enables range scans but risks timestamp hotspots; Hash spreads load uniformly at the cost of range scans. Celebrity keys still require key salting.",
        ),
      },
      {
        title: t("Local বনাম Global Secondary Indexes", "Local vs. Global Secondary Indexes"),
        detail: t(
          "Local (Document-Partitioned) ইনডেক্সে রাইট সস্তা কিন্তু রিডে Scatter/Gather; Global (Term-Partitioned) ইনডেক্সে রিড সস্তা কিন্তু রাইটে ক্রস-শার্ড আপডেট লাগে।",
          "Local indexes keep writes single-shard but force scatter/gather reads; Global indexes serve single-shard reads but require cross-shard (often async) index updates.",
        ),
      },
    ],
    tradeoffs: [
      {
        label: t("Single-Leader Replication", "Single-Leader Replication"),
        c: t("PostgreSQL Streaming Replication / MySQL Binlog", "PostgreSQL Streaming Replication / MySQL Binlog"),
        rust: t("সহজ কনফ্লিক্ট-মুক্ত রাইট; ফেইলওভারে Split-Brain ঝুঁকি", "Conflict-free writes; watch for failover split-brain"),
        csharp: t("Read/Write Splitting (`DbContext` primary vs replica)", "Read/Write splitting (`DbContext` primary vs. read replica)"),
      },
      {
        label: t("Leaderless Dynamo (`W+R>N`)", "Leaderless Dynamo (`W+R>N`)"),
        c: t("Cassandra / ScyllaDB (C++) / Riak", "Cassandra / ScyllaDB (C++) / Riak"),
        rust: t("উচ্চ রাইট অ্যাভেইলেবিলিটি; LWW ডেটা হারাতে পারে!", "High write availability; beware silent LWW data loss!"),
        csharp: t("Azure Cosmos DB / DynamoDB SDK (Tunable Consistency)", "Azure Cosmos DB / DynamoDB SDK (tunable consistency)"),
      },
      {
        label: t("Partitioning & Routing", "Partitioning & Routing"),
        c: t("ZooKeeper / etcd রাউটিং মেটাডেটা + প্রক্সি (Vitess/Citus)", "ZooKeeper / etcd routing metadata + proxy (Vitess/Citus)"),
        rust: t("ক্লায়েন্ট-সাইড Gossip / Consistent Hashing রিং", "Client-side Gossip / Consistent Hashing ring"),
        csharp: t("YARP / Citus / Cosmos Partition Key ডিজাইন", "YARP / Citus / Cosmos Partition Key design"),
      },
    ],
    quiz: [
      {
        id: "db-rep-q1",
        question: t(
          "একজন ইউজার তার প্রোফাইল বায়ো আপডেট করার সাথে সাথে পেজ রিলোড দিল, কিন্তু Async ফলোয়ারে তখনো আপডেট না পৌঁছানোয় পুরোনো বায়ো দেখল। এই সমস্যাটি ঠেকাতে কোন গ্যারান্টি দরকার (DDIA Ch 5, PDF p. 185)?",
          "A user updates their profile bio, immediately refreshes the page, and sees the old bio from a lagging async follower. Which consistency guarantee prevents this (DDIA Ch 5, PDF p. 185)?",
        ),
        options: [
          t("**Read-After-Write (Read-Your-Writes) Consistency** — ইউজার যা বদলেছে তা লিডার থেকে পড়া বা শেষ রাইটের LSN/timestamp পর্যন্ত সিঙ্ক হওয়া রেপ্লিকা থেকে পড়া!", "**Read-After-Write (Read-Your-Writes) Consistency** — routing user-editable reads to the leader or to a replica caught up to the user's write timestamp/LSN"),
          t("Last-Write-Wins (LWW)", "Last-Write-Wins (LWW)"),
          t("Sloppy Quorum", "Sloppy Quorum"),
          t("Bloom Filter Filtering", "Bloom Filter Filtering"),
        ],
        correctIndex: 0,
        explanation: t(
          "DDIA p. 185: Read-After-Write নিশ্চিত করে ইউজার নিজের করা আপডেট রিলোড দিলেই দেখতে পাবে (অন্য ইউজারদের আপডেট একটু দেরিতে এলেও সমস্যা নেই)।",
          "Read-After-Write guarantees a user always sees their own submitted writes on reload, even while other users' updates propagate asynchronously.",
        ),
      },
      {
        id: "db-rep-q2",
        question: t(
          "একটি Leaderless Dynamo ডেটাবেসে `N = 5`টি রেপ্লিকা এবং `W = 3` সেট করা আছে। স্ট্রিক্ট কোয়োরাম ওভারল্যাপ (`W + R > N`) নিশ্চিত করতে সর্বনিম্ন `R`-এর মান কত হতে হবে?",
          "In a Leaderless Dynamo datastore with `N = 5` replicas and `W = 3`, what is the minimum value of `R` required to satisfy strict quorum overlap (`W + R > N`)?",
        ),
        options: [
          t("`R = 1`", "`R = 1`"),
          t("`R = 2`", "`R = 2`"),
          t("**`R = 3`** (কারণ `3 + 3 = 6 > 5`, ফলে অন্তত ১টি রেপ্লিকা ওভারল্যাপ করবেই!)", "**`R = 3`** (since `3 + 3 = 6 > 5`, guaranteeing at least one overlapping replica)"),
          t("`R = 5`", "`R = 5`"),
        ],
        correctIndex: 2,
        explanation: t(
          "যদি `R = 2` হতো, তবে `W + R = 5` — রাইট সেট `{1,2,3}` ও রিড সেট `{4,5}` সম্পূর্ণ আলাদা হতে পারত! `R = 3` হলে `3 + 3 > 5`, তাই ওভারল্যাপ নিশ্চিত।",
          "With `R = 2`, the write set `{1,2,3}` and read set `{4,5}` could be disjoint; `R = 3` guarantees at least one node in common.",
        ),
      },
      {
        id: "db-rep-q3",
        question: t(
          "DDIA Ch 5 (PDF p. 208) কেন **Last-Write-Wins (LWW)** কনফ্লিক্ট রেজোলিউশনকে সাধারণ ডেটার জন্য বিপজ্জনক বলে সতর্ক করেছে?",
          "Why does DDIA Ch 5 (PDF p. 208) warn that **Last-Write-Wins (LWW)** conflict resolution is dangerous for general mutable data?",
        ),
        options: [
          t("কারণ এটি কেবল সিঙ্গেল-লিডার ডেটাবেসে চলে", "Because it only works in single-leader databases"),
          t("কারণ দুটি কনকারেন্ট রাইট দুটোই ক্লায়েন্টকে 'সফল' জানানো হলেও LWW কেবল একটিকে রাখে এবং অন্যটিকে **চুপচাপ মুছে ফেলে (silent data loss)** — এমনকি ক্লক স্কিউ-র কারণে নন-কনকারেন্ট নতুন রাইটও হারাতে পারে!", "Because even when both concurrent writes are acknowledged as successful, LWW **silently discards** all but one — and clock skew can even drop causally newer writes"),
          t("কারণ LWW-তে সব নোড লক হয়ে যায়", "Because LWW locks every node globally"),
          t("কারণ LWW-তে কোনো টাইমস্ট্যাম্প লাগে না", "Because LWW uses no timestamps"),
        ],
        correctIndex: 1,
        explanation: t(
          "DDIA p. 208: LWW কনভার্জেন্স দেয় বটে, কিন্তু ডিউরেবিলিটি বিসর্জন দিয়ে। এটি কেবল তখনই নিরাপদ যখন প্রতিটি কী একবারই লেখা হয় (যেমন UUID কী) অথবা ক্যাশিংয়ে ডেটা হারানো গ্রহণযোগ্য।",
          "LWW achieves convergence by sacrificing durability; it is only safe for immutable write-once keys (e.g., UUIDs) or lossy caches.",
        ),
      },
      {
        id: "db-rep-q4",
        question: t(
          "ডিস্ট্রিবিউটেড রেপ্লিকাগুলোর মধ্যে ব্যাকগ্রাউন্ড **Anti-Entropy** সিঙ্ক করার সময় **Merkle Tree** ব্যবহার করার মূল সুবিধা কী (Database Internals Ch 11)?",
          "What is the primary advantage of using a **Merkle Tree** during background **Anti-Entropy** synchronization between replicas (Database Internals Ch 11)?",
        ),
        options: [
          t("এটি SQL জয়েইনের গতি ১০ গুণ বাড়ায়", "It speeds up SQL JOIN queries by 10x"),
          t("এটি WAL-এর বদলে ব্যবহৃত হয়", "It replaces the Write-Ahead Log"),
          t("এটি নেটওয়ার্ক পার্টিশন সম্পূর্ণ বন্ধ করে দেয়", "It prevents network partitions from occurring"),
          t("পুরো ডেটাসেট নেটওয়ার্কে না পাঠিয়ে কেবল রুট ও সাব-ট্রি হ্যাশ তুলনা করেই খুব কম ব্যান্ডউইথে ঠিক কোন কী-রেঞ্জ আলাদা হয়েছে তা শনাক্ত করা যায়!", "Replicas compare only compact root and subtree hashes to pinpoint exact diverged key ranges without transferring the entire dataset over the network"),
        ],
        correctIndex: 3,
        explanation: t(
          "যদি দুই রেপ্লিকার রুট হ্যাশ মিলে যায়, তবে কোনো ডেটাই পাঠাতে হয় না; না মিললে কেবল ভিন্ন চাইল্ড নোড ধরে নেমে নির্দিষ্ট রেঞ্জ সিঙ্ক করা হয়।",
          "Matching root hashes prove replicas are identical in O(1) bandwidth; mismatches narrow down to only the differing key buckets.",
        ),
      },
      {
        id: "db-rep-q5",
        question: t(
          "সেন্সর ডেটাবেসে কী যদি শুধু `timestamp` হয় এবং তুমি **Key-Range Partitioning** ব্যবহার করো, তবে কোন সমস্যাটি নিশ্চিতভাবে ঘটবে (DDIA Ch 6, PDF p. 225)?",
          "In a sensor database using **Key-Range Partitioning** where the partition key is simply `timestamp`, what bottleneck is guaranteed to occur (DDIA Ch 6, PDF p. 225)?",
        ),
        options: [
          t("**Write Hot Spot** — বর্তমান সময়ের সব রাইট একটিমাত্র শার্ডে গিয়ে পড়বে, আর বাকি পুরোনো দিনের শার্ডগুলো অলস বসে থাকবে!", "**Write Hot Spot** — all live writes pile onto the single shard covering today's time range while all other shards sit idle"),
          t("সব রেঞ্জ-স্ক্যান অকার্যকর হয়ে যাবে", "Range scans stop working completely"),
          t("ডেটাবেস আর নতুন কী ইনসার্ট করতে পারবে না", "The database rejects all new inserts"),
          t("সব শার্ডে সমানভাবে রাইট ভাগ হয়ে যাবে", "Writes spread evenly across every shard automatically"),
        ],
        correctIndex: 0,
        explanation: t(
          "DDIA p. 225: এর সমাধান হলো কম্পোজিট কী ব্যবহার করা — যেমন `(sensor_id, timestamp)` — যাতে প্রথমে সেন্সর অনুযায়ী লোড ছড়ায়, তারপর প্রতি সেন্সরের ভেতর টাইমস্ট্যাম্প রেঞ্জ স্ক্যান করা যায়।",
          "Prefixing the timestamp with `sensor_id` spreads concurrent writes across partitions while preserving per-sensor time-range scans.",
        ),
      },
      {
        id: "db-rep-q6",
        question: t(
          "শার্ডেড ডেটাবেসে **Document-Partitioned (Local) Secondary Index** বনাম **Term-Partitioned (Global) Secondary Index**-এর মূল পার্থক্য কী (DDIA Ch 6, PDF pp. 228–232)?",
          "What is the core trade-off between **Document-Partitioned (Local)** and **Term-Partitioned (Global)** secondary indexes in a sharded database (DDIA Ch 6, PDF pp. 228–232)?",
        ),
        options: [
          t("Local ইনডেক্সে রাইট সব শার্ডে যায়, Global-এ ১ শার্ডে", "Local indexes write to all shards; Global writes to one shard"),
          t("Global ইনডেক্সে সবসময় Scatter/Gather রিড লাগে", "Global indexes always require scatter/gather reads"),
          t("Local ইনডেক্সে রাইট ১টি শার্ডেই দ্রুত হয় কিন্তু সেকেন্ডারি রিডে সব শার্ডে **Scatter/Gather** লাগে; Global ইনডেক্সে রিড ১টি শার্ডে দ্রুত হয় কিন্তু রাইটে একাধিক শার্ডের ইনডেক্স আপডেট করতে হয়!", "Local indexes keep writes fast on 1 shard but require **scatter/gather** across all shards on secondary reads; Global indexes serve single-shard reads but require multi-shard (often async) updates on writes"),
          t("দুটিতেই কোনো নেটওয়ার্ক কল লাগে না", "Neither requires any cross-node network calls"),
        ],
        correctIndex: 2,
        explanation: t(
          "DDIA pp. 228–232: MongoDB, Cassandra, Elasticsearch ও Riak সাধারণত Local ইনডেক্স (scatter/gather) ব্যবহার করে, আর DynamoDB GSI বা Oracle/Citus-এ Global ইনডেক্স প্রায়ই asynchronously আপডেট হয়।",
          "Local indexes optimize write locality at the cost of scatter/gather tail latency; Global indexes optimize read locality at the cost of cross-shard index maintenance.",
        ),
      },
    ],
    furtherReading: [
      {
        title: "Designing Data-Intensive Applications (DDIA, 2017 Final Ed.)",
        author: "Martin Kleppmann",
        section: t(
          "Ch 5: Replication (Single-Leader, Replication Lag, Multi-Leader, Leaderless Dynamo `W+R>N`, Sloppy Quorums, LWW & Version Vectors — PDF পৃ. ১৭৩–২২০, বই পৃ. ১৫১–১৯৮) এবং Ch 6: Partitioning (Key-Range vs Hash, Hot Spots, Local vs Global Secondary Indexes — PDF পৃ. ২২১–২৪২, বই পৃ. ১৯৯–২২০)",
          "Ch 5: Replication (Single-Leader, Replication Lag, Multi-Leader, Leaderless Dynamo `W+R>N`, Sloppy Quorums, LWW & Version Vectors — PDF pp. 173–220, book pp. 151–198) & Ch 6: Partitioning (Key-Range vs. Hash, Hot Spots, Local vs. Global Secondary Indexes — PDF pp. 221–242, book pp. 199–220)",
        ),
      },
      {
        title: "Database Internals",
        author: "Alex Petrov",
        section: t(
          "Ch 10–11: Leader Election, Failure Detection, Replication, Consistency Models, Anti-Entropy Merkle Trees ও CRDTs (PDF পৃ. ৩৪৫–৩৮০)",
          "Ch 10–11: Leader Election, Failure Detection, Replication, Consistency Models, Anti-Entropy Merkle Trees & CRDTs (PDF pp. 345–380)",
        ),
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে: ডিস্ট্রিবিউটেড ডেটার ৫টি মূল শব্দ", "Before You Start: 5 Distributed Data Terms"),
        intro: t("রেপ্লিকেশন ও শার্ডিংয়ের ডিজাইন ডকুমেন্ট পড়তে এই ৫টি শব্দ একদম মুখস্থ থাকা চাই।", "Keep these five terms ready for every distributed database architecture review."),
        terms: [
          { term: "Replication Lag", meaning: t("লিডারে রাইট হওয়ার পর Async ফলোয়ারে পৌঁছাতে যে সময় দেরি হয়।", "The delay between a write committing on the leader and being applied on an async follower.") },
          { term: "Quorum (`W + R > N`)", meaning: t("`N` রেপ্লিকার মধ্যে রাইট `W` ও রিড `R` এমনভাবে বেছে নেওয়া যাতে অন্তত ১টি নোড ওভারল্যাপ করে।", "Choosing write (`W`) and read (`R`) counts out of `N` replicas so the sets overlap.") },
          { term: "Sloppy Quorum & Hinted Handoff", meaning: t("হোম নোড অপ্রাপ্য হলে বাইরের সুস্থ নোডে অস্থায়ীভাবে রাইট রেখে পরে ফিরিয়ে দেওয়া।", "Temporarily accepting writes on reachable non-home nodes during a partition and handing them back upon recovery.") },
          { term: "Merkle Tree", meaning: t("হ্যাশ-ট্রি, যা দুটি রেপ্লিকার বিশাল ডেটার মধ্যে ঠিক কোন রেঞ্জ আলাদা হয়েছে তা কম ব্যান্ডউইথে খুঁজে দেয়।", "A hash tree enabling replicas to detect exact diverged key ranges with minimal network traffic.") },
          { term: "Scatter / Gather", meaning: t("কোনো কোয়েরি সব শার্ডে সমান্তরালভাবে পাঠিয়ে ফলাফল একত্র করা (যা p99 ল্যাটেন্সি বাড়ায়)।", "Fanning out a query to every partition in parallel and merging results (amplifying tail latency).") },
        ],
      },
      naiveExample: {
        heading: t("নাইভ কোড: ইউজারের প্রোফাইল সেভ করেই অন্ধভাবে র‍্যান্ডম Async ফলোয়ার থেকে রিড করা!", "Naive Code: Reading User Edits From a Random Async Follower Immediately After Write"),
        intro: t("লোড ব্যালেন্সার রাইট পাঠায় লিডারে, আর পরের `GET /profile` পাঠায় র‍্যান্ডম Async ফলোয়ারে — দেখো কী ঘটে:", "The app writes to the leader, then immediately reads from a random async read replica:"),
        lang: "csharp",
        code: `// Write goes to Primary (Leader) -> LSN 9001
await _leaderDb.ExecuteAsync("UPDATE users SET bio = @bio WHERE id = @id", new { bio, id });

// Next request 40ms later hits a random Async Read Replica still at LSN 8980!
var profile = await _randomReplicaDb.QuerySingleAsync<User>("SELECT * FROM users WHERE id = @id", new { id });
// User sees OLD bio -> thinks "Save button is broken!" and clicks Save 5 more times!`,
        output: `Leader LSN: 9001 (bio="Senior Engineer")
Replica #2 LSN: 8980 (lag=350ms) -> returns bio="Junior Engineer" (Read-After-Write violated!)`,
        whyItFailed: [
          t("Async ফলোয়ারে 350ms ল্যাগ থাকায় ইউজার নিজের করা আপডেটই দেখতে পেল না (Read-After-Write violation)।", "A 350ms replication lag makes the user's own committed edit appear vanished."),
          t("পরের রিকোয়েস্টে যদি Replica #1 (LSN 9001) আর তার পরেরটিতে Replica #2 (LSN 8980) পড়ে, তবে **Monotonic Reads**-ও ভাঙবে!", "Hitting Replica #1 then Replica #2 also violates Monotonic Reads — the bio flickers backward in time!"),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: Read-After-Write + Monotonic Reads নিশ্চিত করা", "Step 1: Guaranteeing Read-After-Write & Monotonic Reads"),
          explain: t("ইউজারের সেশন কুকি/টোকেনে `last_write_lsn` রাখো: রিডের সময় যে ফলোয়ার `pg_last_wal_replay_lsn() >= last_write_lsn`, কেবল সেটি থেকে পড়ো — নইলে লিডার থেকে পড়ো! আর Monotonic Reads-এর জন্য `hash(user_id) % replica_count` দিয়ে ইউজারকে নির্দিষ্ট রেপ্লিকায় স্টিকি রাখো।", "Store `last_write_lsn` in the user session: route reads to a follower only if its applied LSN caught up, otherwise fall back to the leader. Pin users deterministically to one replica (`hash(user_id) % replicas`) for Monotonic Reads."),
          lang: "csharp",
          code: `int stickyIdx = Math.Abs(userId.GetHashCode()) % _replicas.Length;
var target = _replicas[stickyIdx].AppliedLsn >= session.LastWriteLsn
    ? _replicas[stickyIdx]
    : _leader;`,
          output: `User 42 pinned to Replica #1 (LSN 9005 >= 9001) -> Fresh + Monotonic!`,
          breakdown: [
            t("স্টিকি রেপ্লিকা রাউটিং একই ইউজারকে কখনো সময়ে পেছনে যেতে দেয় না।", "Sticky replica assignment prevents jumping backward in time across replicas."),
            t("LSN ওয়াটারমার্ক চেক ইউজারের নিজের রাইট হারিয়ে যাওয়ার বিভ্রান্তি দূর করে।", "LSN watermark checks guarantee Read-After-Write even during lag spikes."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: Split-Brain ঠেকাতে Fencing Token / Epoch Number", "Step 2: Preventing Split-Brain With Fencing Tokens (Epochs)"),
          explain: t("সিঙ্গেল-লিডারে নেটওয়ার্ক পার্টিশন বা GC pause-এ পুরোনো লিডার নিজেকে এখনো লিডার ভাবলে দুটি লিডার একসাথে ডেটা লিখতে পারে (**Split-Brain**)! তাই নতুন লিডার নির্বাচিত হলে ক্রমবর্ধমান **Epoch / Fencing Token** পায় এবং স্টোরেজ লেয়ার পুরোনো টোকেনের সব রাইট রিজেক্ট করে।", "During a network partition or long GC pause, a zombie old leader may keep accepting writes alongside the new leader (**Split-Brain**). Storage rejects any write carrying a stale monotonically increasing **Fencing Token / Epoch**."),
          lang: "rust",
          code: `struct StorageNode { highest_epoch: u64 }

impl StorageNode {
    fn write(&mut self, epoch: u64, key: &str, val: &str) -> Result<(), &'static str> {
        if epoch < self.highest_epoch {
            return Err("REJECTED: stale leader fencing token (split-brain prevented)!");
        }
        self.highest_epoch = epoch;
        println!("Accepted write ({}={}) at epoch {}", key, val, epoch);
        Ok(())
    }
}`,
          output: `New leader (epoch=34) accepted | Zombie old leader (epoch=33) REJECTED!`,
          breakdown: [
            t("পুরোনো লিডার নেটওয়ার্কে ফিরে এলেও তার কম epoch নম্বর দেখেই স্টোরেজ তাকে আটকে দেয়।", "Even if the old leader wakes up after a GC pause, its stale epoch is rejected at the storage boundary."),
            t("রিয়েল ওয়ার্ল্ডে একে STONITH বা Fencing Token বলে (DDIA Ch 8–9)।", "Used across ZooKeeper, Raft, Kafka controller epochs, and distributed locks."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: কম্পোজিট পার্টিশন কী দিয়ে টাইম-সিরিজ হটস্পট সমাধান", "Step 3: Fixing Time-Series Hot Spots With a Composite Partition Key"),
          explain: t("কেবল `timestamp` পার্টিশন কী হলে আজকের সব রাইট ১ শার্ডে জমে। তাই `(tenant_or_sensor_id, timestamp)` ব্যবহার করলে রাইট সব শার্ডে ছড়ায়, আবার নির্দিষ্ট সেন্সরের টাইম-রেঞ্জ স্ক্যানও এক শার্ডেই দ্রুত হয়!", "Replacing `timestamp` with `(sensor_id, timestamp)` spreads concurrent writes across partitions while keeping per-sensor time-range scans fast on a single shard."),
          lang: "c",
          code: `// Composite key: hash(sensor_id) picks shard; timestamp sorts rows inside the shard!
uint32_t shard = fnv1a_str(sensor_id) % NUM_SHARDS;
// Inside shard: B-Tree / SSTable key = (sensor_id, timestamp) -> fast range scan!`,
          output: `10,000 sensors -> writes evenly distributed across 16 shards + O(log N) per-sensor range scans!`,
          breakdown: [
            t("Cassandra ও DynamoDB-তে প্রথম অংশকে **Partition Key** এবং দ্বিতীয় অংশকে **Clustering / Sort Key** বলে।", "Cassandra and DynamoDB formalize this as **(Partition Key, Clustering/Sort Key)**."),
            t("এটি Hash Partitioning-এর লোড ব্যালেন্সিং ও Key-Range-এর রেঞ্জ-স্ক্যান — দুটি সুবিধাই একসাথে দেয়!", "Combines Hash Partitioning's write spread with Key-Range's fast ordered scans."),
          ],
        },
      ],
      symbolWarning: {
        title: t("সতর্কতা: ডিস্ট্রিবিউটেড সিস্টেমের ৩টি বিভ্রান্তিকর কনফিগারেশন", "Warning: 3 Distributed Configurations That Surprise Teams in Production"),
        items: [
          {
            symbol: "W + R > N + Sloppy Quorum",
            context: t("Dynamo-style ক্লাস্টার (Cassandra/Riak)", "Dynamo-style clusters (Cassandra/Riak)"),
            meaning: t("Sloppy Quorum চালু থাকলে হোম নোডের বাইরের নোডে রাইট যায়, তাই `W + R > N` থাকা সত্ত্বেও স্টেল রিড হতে পারে!", "Sloppy quorums write to non-home nodes during partitions, breaking strict `W + R > N` overlap."),
          },
          {
            symbol: "AUTO_INCREMENT / Timestamp PK",
            context: t("Key-Range শার্ডেড ডেটাবেস", "Key-Range sharded databases"),
            meaning: t("মনোটনিক্যালি বাড়তে থাকা কী সব নতুন রাইটকে সর্বশেষ শার্ডে পাঠিয়ে ১০০% রাইট হটস্পট তৈরি করে!", "Monotonically increasing keys funnel 100% of new writes into the rightmost shard."),
          },
          {
            symbol: "Scatter/Gather Tail Latency",
            context: t("Local Secondary Index কোয়েরি", "Queries hitting Local Secondary Indexes"),
            meaning: t("১০০ শার্ডে ফ্যান-আউট করলে একটিমাত্র ধীর শার্ড (p99) পুরো কোয়েরির রেসপন্স টাইম আটকে দেয়!", "Fanning out to 100 shards means the single slowest shard dictates your entire query latency!"),
          },
        ],
      },
      traps: [
        {
          title: t("ফাঁদ ১: সব রেপ্লিকাকে Synchronous করে দিয়ে অ্যাভেইলেবিলিটি শূন্য করা", "Trap 1: Making Every Follower Synchronous"),
          severity: "perf",
          lang: "c",
          incorrectCode: `-- PostgreSQL postgresql.conf (DANGEROUS for availability!)
synchronous_standby_names = 'ALL 3 (replica1, replica2, replica3)'`,
          errorOutput: `Replica #3 reboots for OS patch -> ENTIRE production database freezes all writes!`,
          correctCode: `-- Semi-synchronous: wait for ANY 1 healthy replica (survives 2 replica outages!)
synchronous_standby_names = 'FIRST 1 (replica1, replica2, replica3)'`,
          explanation: t("DDIA p. 176: সব ফলোয়ার sync করলে ১টি নোড ডাউন হলেই রাইট বন্ধ হয়ে যায়; Semi-Synchronous (`FIRST 1` বা quorum) একইসাথে ড্যুরেবিলিটি ও অ্যাভেইলেবিলিটি দেয়।", "Waiting for ALL followers halts writes on any single node failure; semi-synchronous replication balances durability with uptime."),
        },
        {
          title: t("ফাঁদ ২: Multi-Leader বা Cassandra-এ কাউন্টার/ব্যালেন্সে LWW ব্যবহার করা", "Trap 2: Using LWW for Counters or Financial Balances in Multi-Leader / Dynamo"),
          severity: "crash",
          lang: "rust",
          incorrectCode: `// Two datacenters concurrently add +100 to balance=500 -> both write 600 with LWW!
// Result after sync: 600 instead of 700 -> 100 silently vanished!`,
          errorOutput: `DC-1 writes (val=600, ts=1001), DC-2 writes (val=600, ts=1002) -> LWW keeps 600 (Lost +100!)`,
          correctCode: `// Use a single-leader/Raft consensus group for balances, OR a PN-Counter CRDT for distributed counters!
// CRDT state: { dc1_inc: 100, dc2_inc: 100 } -> merged sum = 500 + 100 + 100 = 700!`,
          explanation: t("কনকারেন্ট রাইটে LWW একটি রাইট মুছে ফেলে। আর্থিক ব্যালেন্সে সিঙ্গেল-লিডার বা কনসেন্সাস (Raft/Spanner) এবং ডিস্ট্রিবিউটেড কাউন্টারে CRDT ব্যবহার করো।", "LWW drops concurrent updates silently. Use consensus/single-leader for invariants and CRDTs for convergent counters/sets."),
        },
        {
          title: t("ফাঁদ ৩: Hash Modulo `hash(k) % N` দিয়ে শার্ড রিব্যালেন্স করা", "Trap 3: Using Naive `hash(k) % N` When Adding a New Shard"),
          severity: "perf",
          lang: "csharp",
          incorrectCode: `// Moving from N=10 shards to N=11 shards with naive modulo:
int shard = Math.Abs(Hash(key)) % currentNodeCount; // ~91% of ALL keys move across network!`,
          errorOutput: `Adding 1 node triggers 91% full cluster data reshuffle -> network & disk saturation!`,
          correctCode: `// Use Fixed Number of Virtual Partitions (e.g., 1024 vnodes) or Consistent Hashing Ring!
int vnode = (int)(Fnv1a(key) % 1024); // Only ~1/11th of vnodes migrate to the new node!`,
          explanation: t("DDIA Ch 6 (p. 233): `hash(k) % N` ব্যবহার করলে নোড সংখ্যা বদলালেই প্রায় সব ডেটা সরাতে হয়; ফিক্সড সংখ্যক পার্টিশন (vnodes) বা কনসিস্টেন্ট হ্যাশিংয়ে কেবল `1/N` ডেটা সরে।", "Fixed virtual partitions (vnodes) or consistent hashing move only ~`1/N` of the data when adding a node instead of reshuffling the entire cluster."),
        },
      ],
      advancedDive: {
        heading: t("ডিপ ডাইভ: রিকোয়েস্ট রাউটিং, রি-ব্যালেন্সিং ও রেপ্লিকেশন + শার্ডিংয়ের সমন্বয়", "Deep Dive: Request Routing, Rebalancing & Combining Replication With Sharding"),
        intro: t("বাস্তব ডিস্ট্রিবিউটেড ডেটাবেস (Cassandra, CockroachDB, Citus, Kafka) কীভাবে রেপ্লিকেশন ও পার্টিশনিং একসাথে চালায়:", "How real distributed databases combine replication, partitioning, and routing in production:"),
        blocks: [
          {
            title: t("১. রেপ্লিকেশন + পার্টিশনিং একসাথে (DDIA Fig 6-1)", "1. Combining Replication & Partitioning (DDIA Fig 6-1)"),
            body: t("প্রতিটি পার্টিশন (শার্ড) একাধিক নোডে রেপ্লিকেট থাকে। ফলে একই ফিজিক্যাল সার্ভার কিছু পার্টিশনের জন্য **Leader** এবং অন্য কিছু পার্টিশনের জন্য **Follower** হিসেবে কাজ করে — এতে কোনো সার্ভার অলস থাকে না এবং যেকোনো নোড ক্র্যাশ করলেও তার পার্টিশনগুলোর ফলোয়ার সাথে সাথে লিডার হয়ে যায়!", "Each node acts as leader for some partitions and follower for others (DDIA Fig 6-1). Every machine serves both reads and writes while surviving node failures seamlessly."),
          },
          {
            title: t("২. রিকোয়েস্ট রাউটিং-এর ৩টি আর্কিটেকচার (DDIA Fig 6-7)", "2. Three Request Routing Architectures (DDIA Fig 6-7)"),
            body: t("(ক) **যেকোনো নোডে পাঠাও** — নোডটি নিজে না রাখলে সঠিক নোডে ফরওয়ার্ড করে (Cassandra Gossip); (খ) **Routing Tier / Proxy** — মাঝখানে পার্টিশন-অ্যাওয়ার লোড ব্যালেন্সার থাকে (Vitess, Mongos); (গ) **Partition-Aware Client** — ক্লায়েন্ট সরাসরি জানে কোন কী কোন নোডে আছে (Kafka, Redis Cluster)। ZooKeeper/etcd-এর মতো কোঅর্ডিনেশন সার্ভিস পার্টিশন-টু-নোড ম্যাপ সংরক্ষণ করে।", "Requests reach the right shard via (a) node-to-node forwarding (Gossip), (b) a partition-aware routing proxy (Vitess, `mongos`), or (c) a partition-aware smart client (Kafka, Redis Cluster) backed by ZooKeeper/etcd metadata."),
          },
          {
            title: t("৩. অটোমেটিক বনাম হিউম্যান-ইন-দ্য-লুপ রি-ব্যালেন্সিং", "3. Automatic vs. Human-in-the-Loop Rebalancing"),
            body: t("DDIA p. 236 সতর্ক করে: পুরোপুরি অটোমেটিক রি-ব্যালেন্সিং অনেক সময় বিপজ্জনক! একটি ওভারলোডেড নোড সাময়িকভাবে ধীর হলে সিস্টেম তাকে মৃত ভেবে তার বিশাল ডেটা অন্য নোডে সরাতে শুরু করে — ফলে নেটওয়ার্ক আরও জ্যাম হয়ে **Cascading Failure** ঘটে। তাই অনেক প্রোডাকশন সিস্টেমে অটোমেটিক প্ল্যান তৈরি হলেও অ্যাডমিন অনুমোদনের পর রি-ব্যালেন্স চালানো নিরাপদ।", "Fully automatic rebalancing can trigger cascading failures if a temporarily slow node is misdiagnosed as dead and its data migration overloads the remaining cluster. Many teams prefer generating rebalance plans automatically but triggering execution with guardrails."),
          },
        ],
        checklist: [
          t("Async রিড-রেপ্লিকা ব্যবহার করলে ইউজারের নিজের রাইটের জন্য Read-After-Write (লিডার রাউটিং বা LSN ওয়াটারমার্ক) নিশ্চিত করেছ?", "Guaranteed Read-After-Write for user-editable data when using async read replicas?"),
          t("পার্টিশন কী বাছার সময় মনোটনিক টাইমস্ট্যাম্প হটস্পট ও সেলিব্রিটি কী স্কিউ বিশ্লেষণ করেছ?", "Checked partition key choice against timestamp write hotspots and celebrity key skew?"),
          t("ডায়নামো/Cassandra-এ `QUORUM`/`LOCAL_QUORUM` (`W + R > N`) সেট করেছ এবং LWW-এর ডেটা লস ঝুঁকি যাচাই করেছ?", "Configured `LOCAL_QUORUM` (`W + R > N`) where freshness matters and audited any LWW conflict risk?"),
        ],
      },
      practicePrompt: {
        title: t("হাতে-কলমে চ্যালেঞ্জ: কোয়োরাম ও হটস্পট ডিজাইন অডিট", "Hands-On Challenge: Quorum Math & Partition Key Audit"),
        prompt: t(
          "একটি `N = 3` রেপ্লিকা ক্লাস্টারে তুমি দুটি কনফিগারেশন তুলনা করছ: (A) `W = 3, R = 1` বনাম (B) `W = 1, R = 3`। কোন কনফিগারেশনটি রিড-হেভি ওয়ার্কলোডে ফাস্ট রিড দেয়, কোনটিতে ১টি নোড ডাউন হলে রাইট বন্ধ হয়ে যায়, আর কেন সাধারণত `W = 2, R = 2` বেশি জনপ্রিয়? ছোট কোডে সব `(W, R)` জোড়া যাচাই করে প্রিন্ট করো।",
          "Compare `(A) W=3, R=1`, `(B) W=1, R=3`, and `(C) W=2, R=2` for an `N=3` cluster. Write a quick function checking `strict_overlap` (`W+R > N`), `max_write_failures_tolerated` (`N - W`), and `max_read_failures_tolerated` (`N - R`).",
        ),
        hint: t("রাইট টলারেন্স = `N - W`, রিড টলারেন্স = `N - R`। তাই `W = 3, R = 1`-এ রিড ফাস্ট কিন্তু ১টি নোড ডাউন হলেই রাইট ফেল করে (`N - W = 0`)!", "Write fault tolerance is `N - W` and read fault tolerance is `N - R`. With `W=3, R=1`, reads are fast but even 1 node failure blocks writes!"),
        lang: "rust",
        sampleSolution: `fn analyze_quorum(n: usize, w: usize, r: usize) {
    println!(
        "N={n}, W={w}, R={r} => overlap={}, write_tol={}, read_tol={}",
        w + r > n, n - w, n - r
    );
}
fn main() {
    analyze_quorum(3, 3, 1); // overlap=true, write_tol=0, read_tol=2 (fast reads, fragile writes)
    analyze_quorum(3, 1, 3); // overlap=true, write_tol=2, read_tol=0 (fast writes, fragile reads)
    analyze_quorum(3, 2, 2); // overlap=true, write_tol=1, read_tol=1 (balanced!)
}`,
      },
      nextBridge: {
        text: t(
          "স্টোরেজ ইঞ্জিন (WAL/ARIES/LSM), ট্রানজ্যাকশন (MVCC/SSI) এবং ডিস্ট্রিবিউটেড রেপ্লিকেশন ও শার্ডিং — পুরো ডেটা সিস্টেমের ভিত্তি এখন তোমার হাতের মুঠোয়! এবার পরের অধ্যায়ে আমরা অ্যাপ্লিকেশন লেয়ারে নেমে দেখব কীভাবে **EF Core ও SQL Query Tuning** দিয়ে বাস্তব কোয়েরি ১০০ গুণ ফাস্ট করা যায়!",
          "With storage engines (WAL/ARIES/LSM), transactions (MVCC/SSI), and distributed replication/sharding under your belt, let's bring it all back to application engineering: **EF Core & SQL Query Tuning**!",
        ),
        nextSlug: "efcore-sql-query-tuning",
        nextTitle: t(
          "EF Core ও SQL Query Tuning: Execution Plan, N+1, Indexing ও Paging",
          "EF Core & SQL Query Tuning: Execution Plans, N+1, Indexing & Keyset Paging",
        ),
      },
    },
  },
];
