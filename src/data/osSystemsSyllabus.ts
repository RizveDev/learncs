import type { PlannedTopicCard } from "@/types/content";
import type { CurriculumTierMeta } from "./cRustSyllabus";

export const OS_TIERS: CurriculumTierMeta[] = [
  {
    tier: 0,
    badge: "TIER 0 · CPU VIRTUALIZATION",
    title: {
      bn: "OS ভূমিকা, প্রসেস অ্যাবস্ট্রাকশন ও Limited Direct Execution",
      en: "OS Intro, Processes & Limited Direct Execution",
    },
    subtitle: {
      bn: "তিনটি মূল স্তম্ভ (Virtualization, Concurrency, Persistence), প্রসেস স্টেট, `fork`/`exec`/`wait` এবং user বনাম kernel মোড।",
      en: "The three easy pieces, process states & PCBs, `fork`/`exec`/`wait`, and hardware-assisted Limited Direct Execution.",
    },
    books: "Operating Systems: Three Easy Pieces (OSTEP, Ch. 2, 4–6)",
  },
  {
    tier: 1,
    badge: "TIER 1 · SCHED & VM BASICS",
    title: {
      bn: "CPU শিডিউলিং ও ভার্চুয়াল মেমোরির ভিত্তি",
      en: "CPU Scheduling & Virtual Memory Basics",
    },
    subtitle: {
      bn: "FIFO/SJF/STCF/Round Robin, অ্যাড্রেস স্পেস, বাইট/পয়েন্টার, স্ট্যাক/হিপ, সেগমেন্টেশন ও ফ্রি-স্পেস ম্যানেজমেন্ট।",
      en: "FIFO/SJF/STCF/Round Robin, address spaces, bytes & pointers, stack vs heap, segmentation, and free-space management.",
    },
    books: "OSTEP (Ch. 7, 13–17) · Beej's Guide to C",
  },
  {
    tier: 2,
    badge: "TIER 2 · PAGING & MEMORY",
    title: {
      bn: "ভার্চুয়াল মেমোরি ডিপ ডাইভ: Paging, TLB ও Swapping",
      en: "VM Deep Dive: Paging, TLB & Swapping",
    },
    subtitle: {
      bn: "পেজ টেবিল, TLB হিট/মিস, মাল্টি-লেভেল পেজ টেবিল, সোয়্যাপিং মেকানিজম ও পেজ রিপ্লেসমেন্ট পলিসি।",
      en: "Page tables, TLB caching, multi-level tables, swapping mechanics, and page-replacement policies.",
    },
    books: "OSTEP (Ch. 18–23)",
  },
  {
    tier: 3,
    badge: "TIER 3 · CONCURRENCY",
    title: {
      bn: "কনকারেন্সি: থ্রেড, লক, Condition Variable ও Semaphore",
      en: "Concurrency: Threads, Locks, CVs & Semaphores",
    },
    subtitle: {
      bn: "রেস কন্ডিশন, Mutex ও লক ডিজাইন, কন্ডিশন ভ্যারিয়েবল, সেমাফোর, ডেডলক ও ইভেন্ট-লুপ আর্কিটেকচার।",
      en: "Race conditions, locks & atomics, condition variables, semaphores, deadlocks, and event-driven concurrency.",
    },
    books: "OSTEP (Ch. 26–33)",
  },
  {
    tier: 4,
    badge: "TIER 4 · PERSISTENCE",
    title: {
      bn: "পার্সিস্টেন্স: ফাইল সিস্টেম, জার্নালিং ও ডিস্ট্রিবিউটেড স্টোরেজ",
      en: "Persistence: File Systems, Journaling & Distributed Storage",
    },
    subtitle: {
      bn: "I/O ডিভাইস, inode ও ডিরেক্টরি লেআউট, ক্র্যাশ-কনসিস্টেন্সি (FSCK/Journaling/LFS) ও ডিস্ট্রিবিউটেড ফাইল সিস্টেম।",
      en: "I/O devices, inodes & directory structures, crash consistency (FSCK/journaling/LFS), and distributed storage.",
    },
    books: "OSTEP (Ch. 36–48)",
  },
];

export const OS_PLANNED_ITEMS: PlannedTopicCard[] = [];

export const OS_LEGACY_TIER_MAP: Record<string, 0 | 1 | 2 | 3 | 4> = {
  "bytes-and-addresses": 1,
  "pointers-and-references": 1,
  "stack-vs-heap": 1,
  "memory-safety-models": 1,
  "virtual-memory-address-space": 1,
  "paging-and-tlb": 2,
  "threads-and-race-conditions": 3,
  "locks-deadlock-event-loop": 3,
};

export const SYSTEMS_TIERS: CurriculumTierMeta[] = [
  {
    tier: 0,
    badge: "TIER 0 · MACHINE & ASM",
    title: {
      bn: "মেশিন আর্কিটেকচার, অ্যাসেম্বলি ও অ্যাড্রেস অ্যারিথমেটিক",
      en: "Machine Structure, Assembly & Address Arithmetic",
    },
    subtitle: {
      bn: "রেজিস্টার, ইনস্ট্রাকশন ফরম্যাট, অ্যাড্রেসিং মোড এবং অ্যাসেম্বলি ল্যাঙ্গুয়েজে প্রোগ্রাম কীভাবে চলে তার ভিত্তি।",
      en: "Registers, instruction formats, addressing modes, and how programs execute directly on machine hardware.",
    },
    books: "Systems Programming (John J. Donovan, Ch. 1–2)",
  },
  {
    tier: 1,
    badge: "TIER 1 · ASSEMBLER",
    title: {
      bn: "টু-পাস অ্যাসেম্বলার ও সিম্বল টেবিল ডিজাইন",
      en: "Two-Pass Assembler & Symbol Tables",
    },
    subtitle: {
      bn: "ফরোয়ার্ড রেফারেন্স সমস্যা, লোকেশন কাউন্টার (LC), Pass 1 বনাম Pass 2 এবং MOT/POT/ST/LT টেবিল গঠন।",
      en: "Forward references, location counter (LC), Pass 1 vs Pass 2 translation, and MOT/POT/ST/LT table design.",
    },
    books: "Systems Programming (John J. Donovan, Ch. 3)",
  },
  {
    tier: 2,
    badge: "TIER 2 · TABLE PROCESSING",
    title: {
      bn: "টেবিল প্রসেসিং, সার্চিং ও হ্যাশিং",
      en: "Table Processing, Searching & Hashing",
    },
    subtitle: {
      bn: "লিনিয়ার ও বাইনারি সার্চ, সর্টিং, ওপেন/চেইনড হ্যাশ টেবিল ও অ্যাসেম্বলারের সিম্বল লুকআপ অপ্টিমাইজেশন।",
      en: "Linear and binary search, sorting, open/chained hash tables, and fast symbol lookup in system tools.",
    },
    books: "Systems Programming (John J. Donovan, Ch. 3–4)",
  },
  {
    tier: 3,
    badge: "TIER 3 · LOADERS & LINKERS",
    title: {
      bn: "ম্যাক্রো, লোডার, ELF লিংকার ও বিল্ড টুলচেইন",
      en: "Macros, Loaders, ELF Linkers & Build Toolchains",
    },
    subtitle: {
      bn: "হেডার ফাইল, অবজেক্ট লিংকিং, ডায়নামিক লোডিং, ABI/কলিং কনভেনশন এবং Make/CMake বিল্ড অটোমেশন।",
      en: "Headers, object linking, dynamic loading, ABI calling conventions, and Make/CMake build automation.",
    },
    books: "Systems Programming (Donovan, Ch. 4–5) · System V ABI · Make/CMake",
  },
];

export const SYSTEMS_PLANNED_ITEMS: PlannedTopicCard[] = [];

export const SYSTEMS_LEGACY_TIER_MAP: Record<string, 0 | 1 | 2 | 3 | 4> = {
  "c-multifile-headers-linker": 3,
  "c-build-make-cmake": 3,
  "c-abi-calling-conventions-ffi": 3,
};
