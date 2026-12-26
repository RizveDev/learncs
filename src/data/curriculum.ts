import type { StageInfo } from "@/types/content";

export const STAGES: StageInfo[] = [
  {
    id: 1,
    code: "TRACK 01",
    title: {
      bn: "মেমোরি, পয়েন্টার ও সেফটি",
      en: "Memory, Pointers & Safety",
    },
    subtitle: {
      bn: "বাইট ও অ্যাড্রেস থেকে শুরু করে C (Manual), Rust (Ownership) ও C# (GC)-এর গভীর তুলনা।",
      en: "Bytes, addresses, stack vs heap, and C vs Rust Ownership vs C# GC safety.",
    },
    status: "live",
    accent: "emerald",
    prerequisites: [],
    dagPos: { col: 1, row: 0 },
    lessonSlugs: [
      "bytes-and-addresses",
      "pointers-and-references",
      "stack-vs-heap",
      "memory-safety-models",
    ],
  },
  {
    id: 2,
    code: "TRACK 02",
    title: {
      bn: "OS অ্যাবস্ট্রাকশন ও কনকারেন্সি",
      en: "OS Abstractions & Concurrency",
    },
    subtitle: {
      bn: "প্রসেস, fork/exec, LDE, CPU শিডিউলিং, Virtual Memory, Paging/TLB, Race Condition, Mutex ও Deadlock।",
      en: "Processes, fork/exec, LDE, CPU scheduling, virtual memory, paging/TLB, race conditions & deadlocks.",
    },
    status: "live",
    accent: "blue",
    prerequisites: [1],
    dagPos: { col: 1, row: 1 },
    lessonSlugs: [
      "ostep-os-intro-three-pieces",
      "ostep-process-abstraction-states",
      "ostep-process-api-fork-exec-wait",
      "ostep-limited-direct-execution",
      "ostep-cpu-scheduling-basics",
      "virtual-memory-address-space",
      "ostep-vm-segmentation-freespace",
      "paging-and-tlb",
      "ostep-multilevel-page-tables",
      "ostep-swapping-page-replacement",
      "ostep-complete-vm-linux",
      "threads-and-race-conditions",
      "locks-deadlock-event-loop",
      "ostep-lock-internals-cas-futex",
      "ostep-concurrent-data-structures",
      "ostep-condition-variables",
      "ostep-semaphores-rwlocks",
      "ostep-concurrency-bugs-triage",
      "ostep-event-based-and-monitors",
      "ostep-files-dirs-api",
      "ostep-fs-implementation-vsfs-inodes",
      "ostep-distributed-systems-rpc",
    ],
  },
  {
    id: 3,
    code: "TRACK 03",
    title: {
      bn: "নেটওয়ার্কিং ও ট্রান্সপোর্ট (TCP/TLS)",
      en: "Networking & Transport (TCP/TLS)",
    },
    subtitle: {
      bn: "IPv4/DNS, TCP 3-way handshake, MTU ও TLS 1.3 এনক্রিপ্টেড চ্যানেল কীভাবে কাজ করে।",
      en: "IPv4/DNS, TCP 3-way handshake, MTU, and how TLS 1.3 secures traffic on the wire.",
    },
    status: "live",
    accent: "cyan",
    prerequisites: [2],
    dagPos: { col: 0, row: 2 },
    lessonSlugs: ["ipv4-tcp-tls-handshake"],
  },
  {
    id: 4,
    code: "TRACK 04",
    title: {
      bn: "স্টোরেজ ও ডেটাবেস ইন্টারনালস",
      en: "Storage & Database Internals",
    },
    subtitle: {
      bn: "B-Tree বনাম LSM-Tree, SSTables, Compaction ও Write-Ahead Log (WAL)।",
      en: "B-Trees vs LSM-Trees, SSTables, compaction, and Write-Ahead Logging (WAL).",
    },
    status: "live",
    accent: "violet",
    prerequisites: [2],
    dagPos: { col: 1, row: 2 },
    lessonSlugs: ["btree-vs-lsm-wal"],
  },
  {
    id: 5,
    code: "TRACK 05",
    title: {
      bn: "ডিস্ট্রিবিউটেড সিস্টেম ও সিস্টেম ডিজাইন",
      en: "Distributed Systems & System Design",
    },
    subtitle: {
      bn: "Consistent Hashing, Virtual Nodes, Token-Bucket Rate Limiter ও স্কেলিং আর্কিটেকচার।",
      en: "Consistent hashing, virtual nodes, token-bucket rate limiters & horizontal scaling.",
    },
    status: "live",
    accent: "amber",
    prerequisites: [3, 4],
    dagPos: { col: 2, row: 2 },
    lessonSlugs: ["consistent-hashing-ring", "api-rate-limiter"],
  },
  {
    id: 6,
    code: "TRACK 06",
    title: {
      bn: "সফটওয়্যার আর্কিটেকচার ও প্রবলেম সলভিং",
      en: "Architecture, Testing & DSA",
    },
    subtitle: {
      bn: "Simplicity laws, DDD Bounded Context, Big-O, Graphs ও P বনাম NP।",
      en: "Laws of simplicity, DDD bounded contexts, Big-O growth, graphs & P vs NP.",
    },
    status: "coming-soon",
    accent: "slate",
    prerequisites: [4, 5],
    dagPos: { col: 2, row: 3 },
    lessonSlugs: [],
    plannedLessons: [
      {
        title: { bn: "Equation of Software Design & DDD", en: "Equation of Software Design & DDD" },
        summary: { bn: "রক্ষণাবেক্ষণ খরচ কমানো ও Bounded Context", en: "Reducing maintenance effort & isolating domains" },
      },
      {
        title: { bn: "Big-O, Graphs ও Complexity (P/NP)", en: "Big-O, Graphs & Complexity (P/NP)" },
        summary: { bn: "সিস্টেম স্কেলের পেছনের অ্যালগরিদমিক চিন্তা", en: "Algorithmic thinking behind scalable software" },
      },
    ],
  },
  {
    id: 7,
    code: "TRACK 07",
    title: {
      bn: "নেটওয়ার্ক ইঞ্জিনিয়ারিং ও Zero Trust সিকিউরিটি",
      en: "Network Security & Zero Trust",
    },
    subtitle: {
      bn: "Zero Trust IAM/mTLS, ফায়ারওয়াল, ও ওয়েব/API অ্যাটাক ডিফেন্স (SQLi, IDOR, SSRF)।",
      en: "Zero Trust micro-segmentation, IAM/mTLS, and defending SQLi, IDOR & SSRF.",
    },
    status: "live",
    accent: "rose",
    prerequisites: [3],
    dagPos: { col: 0, row: 3 },
    lessonSlugs: ["zero-trust-iam-firewall", "web-api-security-owasp"],
  },
  {
    id: 8,
    code: "TRACK 08",
    title: {
      bn: "AI যুগের সাইবার সিকিউরিটি (OWASP LLM)",
      en: "AI-Era Cybersecurity (OWASP LLM)",
    },
    subtitle: {
      bn: "Prompt Injection, Insecure Output, Excessive Agency, Secure RAG, DLP ও AI Gateway DoS ডিফেন্স।",
      en: "Prompt injection, insecure output, excessive agency, secure RAG, DLP & gateway DoS defense.",
    },
    status: "live",
    accent: "fuchsia",
    prerequisites: [5, 7],
    dagPos: { col: 1, row: 3 },
    lessonSlugs: ["owasp-llm-top10", "secure-rag-defense"],
  },
  // TRACK 09 readiness: RoadmapClient.tsx currently hardcodes STAGES[0..7] in a 4-row grid
  // (dagPos rows 0..3, cols 0..2). Add TRACK 09 (Systems Internals, e.g. dagPos { col: 1, row: 4 })
  // once RoadmapClient.tsx adds a 5th row node slot so it renders cleanly with no layout overlap.
];
