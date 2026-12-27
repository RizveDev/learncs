import type {
  BiText,
  CourseDef,
  CourseGroup,
  CourseModule,
  Lang,
  LessonData,
  LessonStatus,
} from "@/types/content";
import { ALL_LESSONS } from "./lessons";
import { TOPIC_CATEGORIES } from "./topics";
import { CSHARP_LEGACY_TIER_MAP, CSHARP_TIERS } from "./csharpSyllabus";
import {
  C_LEGACY_TIER_MAP,
  C_TIERS,
  RUST_LEGACY_TIER_MAP,
  RUST_TIERS,
  type CurriculumTierMeta,
} from "./cRustSyllabus";
import {
  OS_LEGACY_TIER_MAP,
  OS_TIERS,
  SYSTEMS_LEGACY_TIER_MAP,
  SYSTEMS_TIERS,
} from "./osSystemsSyllabus";

const LESSON_BY_SLUG = new Map<string, LessonData>(
  ALL_LESSONS.map((lesson) => [lesson.slug, lesson]),
);

type CurriculumTierKey =
  | "csharpCurriculumTier"
  | "cCurriculumTier"
  | "rustCurriculumTier"
  | "osCurriculumTier"
  | "systemsCurriculumTier";

function buildTierModules(
  courseSlug: string,
  tiers: CurriculumTierMeta[],
  tierKey: CurriculumTierKey,
  legacyTierMap: Record<string, 0 | 1 | 2 | 3 | 4>,
): CourseModule[] {
  const category = TOPIC_CATEGORIES.find((c) => c.id === courseSlug);
  const categorySlugs = category ? category.lessonSlugs : [];
  const seen = new Set<string>();
  const buckets = new Map<number, string[]>();

  for (const slug of categorySlugs) {
    if (seen.has(slug)) continue;
    const lesson = LESSON_BY_SLUG.get(slug);
    if (!lesson) continue;
    seen.add(slug);
    const tier = lesson[tierKey] ?? legacyTierMap[slug];
    if (tier === undefined) continue;
    const list = buckets.get(tier) ?? [];
    list.push(slug);
    buckets.set(tier, list);
  }

  const modules: CourseModule[] = [];
  let order = 1;
  for (const meta of tiers) {
    const slugs = buckets.get(meta.tier) ?? [];
    if (slugs.length === 0) continue;
    modules.push({
      id: `${courseSlug}-tier-${meta.tier}`,
      order: order++,
      badge: meta.badge,
      title: meta.title,
      subtitle: meta.subtitle,
      books: meta.books,
      lessonSlugs: slugs,
    });
  }

  return modules;
}

export const COURSE_GROUPS: { id: CourseGroup; label: BiText }[] = [
  {
    id: "languages",
    label: { bn: "ল্যাঙ্গুয়েজ ট্র্যাক", en: "Language Tracks" },
  },
  {
    id: "systems-os",
    label: { bn: "সিস্টেমস, OS ও নেটওয়ার্কিং", en: "Systems, OS & Networking" },
  },
  {
    id: "architecture-data",
    label: { bn: "ডেটা, ডিজাইন ও আর্কিটেকচার", en: "Data, Design & Architecture" },
  },
  {
    id: "security-ai",
    label: { bn: "সিকিউরিটি ও AI ডিফেন্স", en: "Security & AI Defense" },
  },
];

export const COURSES: CourseDef[] = [
  // 1. C# & .NET
  {
    slug: "csharp-dotnet",
    group: "languages",
    level: "Zero → Top 1%",
    accent: "violet",
    title: { bn: "C# ও .NET কমপ্লিট ট্র্যাক", en: "C# & .NET Complete Track" },
    shortTitle: "C# & .NET",
    tagline: {
      bn: "প্রথম `dotnet new` থেকে শুরু করে ASP.NET Core, EF Core, CLR/GC ও প্রোডাকশন পারফরম্যান্স পর্যন্ত।",
      en: "From your first `dotnet new` to ASP.NET Core, EF Core tuning, CLR/GC internals, and production engineering.",
    },
    description: {
      bn: "একদম শূন্য থেকে টপ ১% .NET ব্যাকএন্ড ইঞ্জিনিয়ার হওয়ার পূর্ণাঙ্গ কোর্স। C# সিনট্যাক্স, OOP, LINQ, `async`/`await`, ASP.NET Core মিডলওয়্যার ও DI লাইফটাইম থেকে শুরু করে GC জেনারেশন, `Span<T>`, ThreadPool এবং Native AOT পর্যন্ত হাতে-কলমে শিখবে।",
      en: "A complete zero-to-top-1% C# and .NET curriculum. Progress from syntax, OOP, LINQ, and async/await through ASP.NET Core middleware, DI lifetimes, and EF Core optimization all the way to CLR/JIT internals, GC generations, `Span<T>`, and Native AOT.",
    },
    outcomes: [
      {
        bn: "পরিষ্কার, টাইপ-সেফ মডার্ন C# (Generics, Records, Pattern Matching, LINQ ও `async`/`await`) লেখা।",
        en: "Write idiomatic modern C# using generics, nullability, records, pattern matching, LINQ, and async/await.",
      },
      {
        bn: "ASP.NET Core, DI লাইফটাইম, JWT Auth, রেজিলিয়েন্স ও Docker দিয়ে প্রোডাকশন API তৈরি করা।",
        en: "Build production ASP.NET Core services with proper DI lifetimes, JWT auth, resilience, testing, and Docker.",
      },
      {
        bn: "EF Core-এর N+1 ও স্লো SQL কোয়েরি শনাক্ত করে ইনডেক্স ও প্রজেকশন দিয়ে টিউন করা।",
        en: "Diagnose EF Core N+1 queries and tune SQL execution plans, indexes, and projections.",
      },
      {
        bn: "CLR, RyuJIT, GC জেনারেশন ও `Span<T>` ব্যবহার করে জিরো-অ্যালোকেশন হাই-থ্রুপুট কোড অপ্টিমাইজ করা।",
        en: "Optimize high-throughput .NET workloads using CLR/RyuJIT insight, GC generations, `Span<T>`, and profiling tools.",
      },
      {
        bn: "SOLID ও DDD বাউন্ডারি মেনে মেইনটেইনেবল এন্টারপ্রাইজ ব্যাকএন্ড আর্কিটেকচার ডিজাইন করা।",
        en: "Design maintainable backend architectures with SOLID principles, DDD boundaries, and OpenTelemetry observability.",
      },
    ],
    prerequisites: {
      bn: "কোনো পূর্ব অভিজ্ঞতা লাগবে না — Tier 0 একদম প্রথম দিন থেকে শুরু করে।",
      en: "No prior experience required — Tier 0 starts from absolute zero.",
    },
    modules: buildTierModules(
      "csharp-dotnet",
      CSHARP_TIERS,
      "csharpCurriculumTier",
      CSHARP_LEGACY_TIER_MAP,
    ),
    relatedProjectSlugs: [
      "gateway-rate-limiter",
      "deadlock-free-worker-pool",
      "mini-kv-wal-engine",
    ],
  },

  // 2. C Language
  {
    slug: "c",
    group: "languages",
    level: "Zero → Top 1%",
    accent: "emerald",
    title: { bn: "C ল্যাঙ্গুয়েজ ও POSIX সিস্টেমস", en: "C & POSIX Systems Programming" },
    shortTitle: "C",
    tagline: {
      bn: "বাইট, পয়েন্টার ও `malloc` থেকে POSIX সকেট, `epoll`, APUE ইন্টারনালস ও C ABI পর্যন্ত।",
      en: "From raw bytes, pointers, and `malloc` to POSIX sockets, `epoll`, APUE internals, and System V ABI.",
    },
    description: {
      bn: "কম্পিউটার হার্ডওয়্যার ও অপারেটিং সিস্টেম আসলেই কীভাবে কাজ করে তা বোঝার সবচেয়ে শক্তিশালী ট্র্যাক। GCC/Clang কম্পাইলেশন, পয়েন্টার অ্যারিথমেটিক, স্ট্যাক/হিপ মেমোরি, POSIX প্রসেস/IPC/নেটওয়ার্কিং এবং ASan/UBSan/GDB দিয়ে প্রোডাকশন-মানের C কোড লেখা শিখবে।",
      en: "Master how software actually talks to hardware and the OS kernel. Move from GCC/Clang basics, pointers, and heap ownership into POSIX file descriptors, `fork`/`exec`, IPC, `epoll` servers, APUE system idioms, sanitizers, strict aliasing, and C ABI/FFI.",
    },
    outcomes: [
      {
        bn: "পয়েন্টার অ্যারিথমেটিক, Struct প্যাডিং, বাইট অর্ডারিং এবং স্ট্যাক বনাম হিপ মেমোরি আত্মবিশ্বাসের সাথে নিয়ন্ত্রণ করা।",
        en: "Reason precisely about pointer arithmetic, struct padding, byte layout, and manual stack/heap lifetimes.",
      },
      {
        bn: "মাল্টি-ফাইল C প্রজেক্ট, হেডার গার্ড, লিংকার, Make/CMake ও প্রিপ্রসেসর ম্যাক্রো পরিচালনা করা।",
        en: "Structure multi-file C projects with clean headers, Make/CMake builds, and safe preprocessor patterns.",
      },
      {
        bn: "POSIX API (`fork`, `exec`, signals, pipes, `mmap`, `epoll`, `pthreads`, C11 atomics) দিয়ে সিস্টেম প্রোগ্রাম বানানো।",
        en: "Build real POSIX systems software using `fork`/`exec`, signals, pipes, `mmap`, `epoll`, `pthreads`, and C11 atomics.",
      },
      {
        bn: "APUE-মানের ডেমন, ফাইল লকিং, টার্মিনাল/PTY ও Unix Domain Socket FD-passing বোঝা।",
        en: "Apply APUE engineering patterns for daemons, I/O multiplexing, record locking, PTYs, and Unix domain sockets.",
      },
      {
        bn: "ASan/UBSan/TSan, Valgrind, GDB/LLDB ও স্ট্রিক্ট অ্যালায়াসিং নিয়ম দিয়ে মেমোরি বাগ ও UB নির্মূল করা।",
        en: "Eliminate undefined behavior and memory bugs using ASan/UBSan/TSan, Valgrind, GDB/LLDB, and strict-aliasing discipline.",
      },
    ],
    prerequisites: {
      bn: "কোনো পূর্ব অভিজ্ঞতা লাগবে না — Tier 0 থেকে ধাপে ধাপে শুরু করা হয়েছে।",
      en: "No prior C experience required — Tier 0 starts from scratch with GCC/Clang setup.",
    },
    modules: buildTierModules(
      "c",
      C_TIERS,
      "cCurriculumTier",
      C_LEGACY_TIER_MAP,
    ),
    relatedProjectSlugs: [
      "mini-unix-shell",
      "epoll-http-daemon",
      "deadlock-free-worker-pool",
      "mini-kv-wal-engine",
      "gateway-rate-limiter",
    ],
  },

  // 3. Rust
  {
    slug: "rust",
    group: "languages",
    level: "Zero → Top 1%",
    accent: "amber",
    title: { bn: "Rust জিরো টু টপ ১%", en: "Rust Zero to Top 1%" },
    shortTitle: "Rust",
    tagline: {
      bn: "Ownership ও Borrow Checker থেকে Async Tokio, `axum` ব্যাকএন্ড, Unsafe ও Atomics পর্যন্ত।",
      en: "From Ownership and the Borrow Checker to Async Tokio, `axum` backends, Unsafe soundness, and Atomics.",
    },
    description: {
      bn: "Garbage Collector ছাড়াই কীভাবে জিরো-কস্ট মেমোরি সেফটি ও ডেটা-রেস-ফ্রি কনকারেন্সি পাওয়া যায় তা ধাপে ধাপে শিখবে। Cargo ও Move সিম্যান্টিকস থেকে Traits, Lifetimes, Async Tokio, প্রোডাকশন Web API এবং Rustonomicon-লেভেল Unsafe/Miri পর্যন্ত পূর্ণাঙ্গ রোডম্যাপ।",
      en: "Learn how Rust delivers memory safety and data-race-free concurrency without a garbage collector. Progress from Cargo and ownership through traits, lifetimes, Tokio async services, `axum`/`sqlx` backends, and Rustonomicon-grade unsafe, atomics, macros, and FFI.",
    },
    outcomes: [
      {
        bn: "Ownership, Borrowing, Lifetimes ও Borrow Checker-এর মানসিক মডেল আয়ত্ত করে কম্পাইল-টাইম সেফটি অর্জন করা।",
        en: "Master ownership, borrowing, and lifetimes so the compiler guarantees memory safety without a GC.",
      },
      {
        bn: "Generics, Traits, `dyn Trait`, ইটারেটর ও Newtype/Typestate দিয়ে ইডিওম্যাটিক Rust API ডিজাইন করা।",
        en: "Design idiomatic Rust APIs with monomorphized generics, trait objects, iterators, and typestate patterns.",
      },
      {
        bn: "`Arc<Mutex<T>>`, `Send`/`Sync`, Async Tokio ও `axum` + `sqlx` দিয়ে প্রোডাকশন ব্যাকএন্ড তৈরি করা।",
        en: "Build concurrent and async production web services with Tokio, `axum`, `sqlx`, and structured `tracing`.",
      },
      {
        bn: "Unsafe কোডের সাউন্ডনেস, Miri ভেরিফিকেশন, `#[repr(C)]` ডেটা লেআউট ও `MaybeUninit` সঠিকভাবে ব্যবহার করা।",
        en: "Write sound `unsafe` abstractions verified with Miri, understanding `#[repr(C)]`, variance, and `MaybeUninit`.",
      },
      {
        bn: "অ্যাটমিক্স, ডিক্লারেটিভ/প্রসিডিউরাল ম্যাক্রো, C FFI ও `no_std` পারফরম্যান্স টিউনিং আয়ত্ত করা।",
        en: "Build lock-free primitives with atomics, author macros, integrate C FFI, and profile for top-1% performance.",
      },
    ],
    prerequisites: {
      bn: "কোনো পূর্ব Rust অভিজ্ঞতা লাগবে না — Tier 0 Cargo ইনস্টল ও প্রথম প্রোগ্রাম থেকেই শুরু করে।",
      en: "No prior Rust experience required — Tier 0 starts with `rustup`, `cargo`, and basic syntax.",
    },
    modules: buildTierModules(
      "rust",
      RUST_TIERS,
      "rustCurriculumTier",
      RUST_LEGACY_TIER_MAP,
    ),
    relatedProjectSlugs: [
      "mini-kv-wal-engine",
      "gateway-rate-limiter",
      "deadlock-free-worker-pool",
    ],
  },

  // 4. OS & Memory
  {
    slug: "os-memory",
    group: "systems-os",
    level: "Zero → Top 1%",
    accent: "teal",
    title: { bn: "অপারেটিং সিস্টেম ও মেমোরি (OSTEP)", en: "Operating Systems & Memory (OSTEP)" },
    shortTitle: "OS & Memory",
    tagline: {
      bn: "প্রসেস, CPU শিডিউলিং, ভার্চুয়াল মেমোরি, Paging/TLB, কনকারেন্সি ও ফাইল সিস্টেম — OSTEP অনুসারে।",
      en: "Processes, CPU scheduling, virtual memory, paging/TLB, concurrency primitives, and file systems — powered by OSTEP.",
    },
    description: {
      bn: "Operating Systems: Three Easy Pieces (OSTEP)-এর তিনটি মূল স্তম্ভ — Virtualization, Concurrency ও Persistence — ভিজ্যুয়ালাইজারসহ হাতে-কলমে বোঝার কোর্স। `fork`/`exec`, Limited Direct Execution, পেজ টেবিল, Futex লক, সেমাফোর এবং inode ফাইল সিস্টেম গভীরে গিয়ে শিখবে।",
      en: "Master the three pillars of Operating Systems (Virtualization, Concurrency, and Persistence) following OSTEP. Explore `fork`/`exec`, Limited Direct Execution, CPU schedulers, multi-level page tables, TLBs, futex locks, condition variables, inodes, and crash-consistent storage.",
    },
    outcomes: [
      {
        bn: "প্রসেস স্টেট, `fork`/`exec`/`wait`, ট্র্যাপ হ্যান্ডলার এবং Limited Direct Execution (LDE) মেকানিজম ব্যাখ্যা করা।",
        en: "Explain process lifecycles, `fork`/`exec`/`wait`, kernel traps, and Limited Direct Execution (LDE).",
      },
      {
        bn: "FIFO, SJF, STCF, Round Robin ও MLFQ শিডিউলিং ট্রেড-অফ এবং অ্যাড্রেস স্পেস ভার্চুয়ালাইজেশন বিশ্লেষণ করা।",
        en: "Evaluate CPU scheduling policies (SJF, STCF, RR, MLFQ) and virtual address-space layouts.",
      },
      {
        bn: "Paging, TLB হিট/মিস, মাল্টি-লেভেল পেজ টেবিল ও পেজ রিপ্লেসমেন্ট পলিসি (LRU/Clock) ভিজ্যুয়ালি বোঝা।",
        en: "Trace paging, TLB translation, multi-level page tables, and swapping/page-replacement algorithms.",
      },
      {
        bn: "CAS/Futex লক, Condition Variable, Semaphore, Monitor ও ডেডলক প্রতিরোধে কনকারেন্সি বাগ ট্রায়াজ করা।",
        en: "Design and debug concurrent systems using CAS/futex locks, condition variables, semaphores, and monitors.",
      },
      {
        bn: "VSFS/inode অন-ডিস্ক ফাইল সিস্টেম, ক্র্যাশ কনসিস্টেন্সি এবং ডিস্ট্রিবিউটেড RPC ভিত্তি বোঝা।",
        en: "Understand inode-based file system layouts, directory resolution, crash consistency, and distributed RPC foundations.",
      },
    ],
    prerequisites: {
      bn: "যেকোনো একটি প্রোগ্রামিং ভাষার প্রাথমিক ধারণা থাকলেই শুরু করা যাবে; মেমোরি বেসিক Tier 1-এ কভার করা হয়েছে।",
      en: "Basic programming familiarity in any language; low-level byte and memory foundations are covered inside Tier 1.",
    },
    modules: buildTierModules(
      "os-memory",
      OS_TIERS,
      "osCurriculumTier",
      OS_LEGACY_TIER_MAP,
    ),
    relatedProjectSlugs: [
      "mini-unix-shell",
      "epoll-http-daemon",
      "toy-vsfs-disk-tool",
      "deadlock-free-worker-pool",
      "mini-kv-wal-engine",
    ],
  },

  // 5. Systems Internals & Toolchain
  {
    slug: "systems-internals",
    group: "systems-os",
    level: "Zero → Top 1%",
    accent: "amber",
    title: { bn: "সিস্টেমস ইন্টারনালস ও টুলচেইন", en: "Systems Internals & Toolchain" },
    shortTitle: "Systems Internals",
    tagline: {
      bn: "Donovan-এর মেশিন আর্কিটেকচার, টু-পাস অ্যাসেম্বলার ও হ্যাশ টেবিল থেকে ম্যাক্রো, লোডার, ELF লিংকার ও System V ABI পর্যন্ত।",
      en: "From Donovan's machine structure, two-pass assemblers, and hash tables to macros, loaders, ELF linkers, and System V ABI.",
    },
    description: {
      bn: "John J. Donovan-এর ক্লাসিক Systems Programming (Ch. 1–3)-এর ভিত্তি থেকে আধুনিক ELF লিংকার, Make/CMake বিল্ড পাইপলাইন ও ABI/FFI পর্যন্ত পুরো নেটিভ টুলচেইন উন্মোচন করে এই কোর্স। রেজিস্টার ও অ্যাড্রেসিং মোড, লোকেশন কাউন্টার (LC) ও ফরোয়ার্ড রেফারেন্স সমাধান, ওপেন-অ্যাড্রেসিং হ্যাশ টেবিল, ম্যাক্রো/লোডার এবং ডায়নামিক লিংকিং (GOT/PLT) হাতে-কলমে শিখবে।",
      en: "Demystify the entire native toolchain from John J. Donovan's classic Systems Programming (Ch. 1–3) to modern ELF linkers, Make/CMake builds, and ABI/FFI. Master machine structure and addressing modes, two-pass assemblers (MOT/POT/ST/LC), open-addressing hash tables, macros, loaders, dynamic linking (GOT/PLT), and register-level calling conventions.",
    },
    outcomes: [
      {
        bn: "মেশিন আর্কিটেকচার (IBM 360 বনাম আধুনিক x86-64/ARM64), রেজিস্টার, ইনস্ট্রাকশন ফরম্যাট ও অ্যাড্রেসিং মোড ব্যাখ্যা করা।",
        en: "Explain machine structure (IBM 360 to modern x86-64/ARM64), registers, instruction formats, and addressing modes.",
      },
      {
        bn: "টু-পাস অ্যাসেম্বলার ডিজাইন করে MOT/POT, লোকেশন কাউন্টার (LC), সিম্বল টেবিল ও ফরোয়ার্ড রেফারেন্স সমাধান করা।",
        en: "Design a two-pass assembler with MOT/POT, location counter (LC), symbol tables, and forward-reference resolution.",
      },
      {
        bn: "লিনিয়ার/বাইনারি সার্চ ও ওপেন-অ্যাড্রেসিং হ্যাশ টেবিল দিয়ে সিস্টেম টুলের সিম্বল লুকআপ অপ্টিমাইজ করা।",
        en: "Optimize symbol-table lookups in assemblers and compilers using binary search and open-addressing hash tables.",
      },
      {
        bn: "ম্যাক্রো প্রসেসর, লোডার, রিলোকেশন, ELF স্ট্যাটিক/ডায়নামিক লিংকিং (GOT/PLT) এবং Make/CMake বিল্ড পাইপলাইন পরিচালনা করা।",
        en: "Trace macro expansion, loaders, relocation, ELF static/dynamic linking (GOT/PLT), and Make/CMake build pipelines.",
      },
      {
        bn: "System V / Windows x64 ABI, স্ট্যাক ফ্রেম ও রেজিস্টার কনভেনশন বুঝে নিরাপদ ক্রস-ল্যাঙ্গুয়েজ FFI বাউন্ডারি তৈরি করা।",
        en: "Apply System V / x64 ABI calling conventions and struct layout rules to build safe cross-language FFI bridges.",
      },
    ],
    prerequisites: {
      bn: "যেকোনো একটি প্রোগ্রামিং ভাষার মৌলিক ধারণা ও বাইট/মেমোরি সম্পর্কে প্রাথমিক আগ্রহ; Tier 0 মেশিন ও অ্যাসেম্বলির একদম গোড়া থেকে শুরু করে।",
      en: "Basic programming familiarity and curiosity about bytes/memory; Tier 0 starts from machine structure and assembly fundamentals.",
    },
    modules: buildTierModules(
      "systems-internals",
      SYSTEMS_TIERS,
      "systemsCurriculumTier",
      SYSTEMS_LEGACY_TIER_MAP,
    ),
    relatedProjectSlugs: [
      "two-pass-mini-assembler",
      "mini-kv-wal-engine",
      "deadlock-free-worker-pool",
    ],
  },

  // 6. DSA & Problem Solving
  {
    slug: "dsa-problem-solving",
    group: "architecture-data",
    level: "Intermediate",
    accent: "blue",
    title: { bn: "DSA ও প্রবলেম সলভিং", en: "DSA & Problem Solving" },
    shortTitle: "DSA & Problem Solving",
    tagline: {
      bn: "Big-O কমপ্লেক্সিটি, BFS/DFS গ্রাফ ট্রাভার্সাল থেকে রিয়েল-ওয়ার্ল্ড B-Tree, LSM ও Consistent Hashing।",
      en: "From Big-O complexity and BFS/DFS graph traversal to real-world B-Trees, LSM-Trees, and Consistent Hashing.",
    },
    description: {
      bn: "শুধু ইন্টারভিউ মুখস্থ নয় — কনস্ট্রেইন্ট দেখে সঠিক ডেটা স্ট্রাকচার ও অ্যালগরিদম বেছে নেওয়ার মানসিক মডেল তৈরি করো। অ্যাসেম্পটোটিক গ্রোথ ও গ্রাফ ট্রাভার্সাল থেকে সরাসরি প্রোডাকশন ডেটাবেস ও ডিস্ট্রিবিউটেড হ্যাশ রিংয়ের ডেটা স্ট্রাকচারে সেতুবন্ধন গড়বে।",
      en: "Go beyond rote memorization to build a constraint-driven problem-solving model. Master Big-O growth and BFS/DFS graph traversal, then connect those algorithmic foundations directly to production storage trees (B-Tree/LSM) and consistent hashing rings.",
    },
    outcomes: [
      {
        bn: "ইনপুট কনস্ট্রেইন্ট দেখেই টাইম ও স্পেস কমপ্লেক্সিটি (Big-O) অনুমান করে বটলনেক বাদ দেওয়া।",
        en: "Estimate time and space complexity from input constraints to rule out brute-force bottlenecks early.",
      },
      {
        bn: "BFS ও DFS ব্যবহার করে শর্টেস্ট পাথ, সাইকেল ডিটেকশন ও কানেক্টেড কম্পোনেন্ট সমস্যা সমাধান করা।",
        en: "Apply BFS and DFS to solve shortest-path, cycle-detection, and graph connectivity problems.",
      },
      {
        bn: "ডিস্ক-অপ্টিমাইজড B-Tree বনাম রাইট-অপ্টিমাইজড LSM-Tree ডেটা স্ট্রাকচারের ট্রেড-অফ ব্যাখ্যা করা।",
        en: "Compare disk-optimized B-Trees against write-optimized LSM-Trees and append-only WALs.",
      },
      {
        bn: "Consistent Hashing ও ভার্চুয়াল নোড দিয়ে কীভাবে ডেটা রিব্যালেন্সিং মিনিমাইজ করা হয় তা ইমপ্লিমেন্ট করা।",
        en: "Use consistent hashing and virtual nodes to minimize key remapping when nodes join or leave.",
      },
    ],
    prerequisites: {
      bn: "লুপ, অ্যারে, ফাংশন এবং মৌলিক রিকার্শন সম্পর্কে ধারণা।",
      en: "Comfort with loops, arrays, functions, and basic recursion in any language.",
    },
    modules: [
      {
        id: "dsa-problem-solving-mod-1",
        order: 1,
        badge: "MODULE 1 · CORE ALGORITHMS",
        title: {
          bn: "কমপ্লেক্সিটি অ্যানালাইসিস ও গ্রাফ ট্রাভার্সাল",
          en: "Complexity Analysis & Graph Traversal",
        },
        subtitle: {
          bn: "Big-O গ্রোথ, কনস্ট্রেইন্ট-ভিত্তিক প্রবলেম ডিকম্পোজিশন এবং BFS/DFS গ্রাফ প্যাটার্ন।",
          en: "Big-O growth curves, constraint-driven decomposition, and BFS/DFS graph traversal patterns.",
        },
        lessonSlugs: ["problem-solving-big-o", "graphs-bfs-dfs"],
      },
      {
        id: "dsa-problem-solving-mod-2",
        order: 2,
        badge: "MODULE 2 · SYSTEMS DATA STRUCTURES",
        title: {
          bn: "প্রোডাকশন স্কেলের ডেটা স্ট্রাকচার",
          en: "Production-Scale Data Structures",
        },
        subtitle: {
          bn: "ডেটাবেস ইনডেক্সের B-Tree/LSM-Tree এবং ডিস্ট্রিবিউটেড সিস্টেমের Consistent Hashing রিং।",
          en: "Database B-Tree vs LSM-Tree indexing and distributed consistent hashing rings.",
        },
        lessonSlugs: ["btree-vs-lsm-wal", "consistent-hashing-ring"],
      },
    ],
    relatedProjectSlugs: ["mini-kv-wal-engine", "gateway-rate-limiter"],
  },

  // 7. Networking
  {
    slug: "networking",
    group: "systems-os",
    level: "Intermediate",
    accent: "cyan",
    title: { bn: "নেটওয়ার্কিং ও ট্রাফিক সিকিউরিটি", en: "Networking & Traffic Security" },
    shortTitle: "Networking",
    tagline: {
      bn: "IPv4, DNS, TCP 3-way Handshake ও TLS 1.3 থেকে Zero Trust, Rate Limiting ও Web/API সুরক্ষা।",
      en: "From IPv4, DNS, TCP 3-way handshakes, and TLS 1.3 to Zero Trust, rate limiting, and Web/API defense.",
    },
    description: {
      bn: "ব্রাউজারে URL টাইপ করার পর প্যাকেট কীভাবে রাউট হয়, এনক্রিপ্ট হয় এবং সার্ভার কীভাবে DoS ও ওয়েব অ্যাটাক থেকে নিজেকে রক্ষা করে — পুরো নেটওয়ার্ক স্ট্যাক ভিজ্যুয়াল সিমুলেশনসহ শিখবে।",
      en: "Trace every packet from DNS lookup and TCP 3-way handshake through TLS 1.3 encryption, Zero Trust mTLS/firewall boundaries, token-bucket rate limiting, and OWASP Web/API traffic defense.",
    },
    outcomes: [
      {
        bn: "IPv4 সাবনেটিং, DNS রেজোলিউশন, TCP 3-way Handshake ও TLS 1.3 এনক্রিপশন ধাপে ধাপে ব্যাখ্যা করা।",
        en: "Trace IPv4 routing, DNS resolution, TCP 3-way handshakes, and TLS 1.3 session establishment.",
      },
      {
        bn: "Zero Trust নেটওয়ার্ক সেগমেন্টেশন, ফায়ারওয়াল রুল, IAM ও mTLS দিয়ে ল্যাটারাল মুভমেন্ট আটকানো।",
        en: "Apply Zero Trust segmentation, firewall policies, IAM, and mTLS to prevent lateral movement.",
      },
      {
        bn: "Token-Bucket ও Sliding-Window রেট লিমিটার ডিজাইন করে বার্স্ট ট্রাফিক ও DoS আক্রমণ সামলানো।",
        en: "Design token-bucket rate limiters to absorb bursts and defend APIs against abuse and DoS floods.",
      },
      {
        bn: "OWASP Web ও API সিকিউরিটি দুর্বলতা (SSRF, IDOR, XSS, Injection) নেটওয়ার্ক ও HTTP স্তরে প্রতিরোধ করা।",
        en: "Mitigate OWASP Web & API vulnerabilities (SSRF, IDOR, injection, broken auth) at the HTTP boundary.",
      },
    ],
    prerequisites: {
      bn: "HTTP রিকোয়েস্ট/রেসপন্স এবং ওয়েব অ্যাপ কীভাবে চলে তার সাধারণ ধারণা।",
      en: "Basic familiarity with HTTP requests/responses and how web apps communicate.",
    },
    modules: [
      {
        id: "networking-mod-1",
        order: 1,
        badge: "MODULE 1 · TRANSPORT & PERIMETER",
        title: {
          bn: "কোর ট্রান্সপোর্ট প্রোটোকল ও পেরিমিটার ডিফেন্স",
          en: "Core Transport Protocols & Perimeter Defense",
        },
        subtitle: {
          bn: "IPv4/DNS/TCP/TLS 1.3 হ্যান্ডশেক এবং Zero Trust IAM/mTLS ফায়ারওয়াল আর্কিটেকচার।",
          en: "IPv4/DNS/TCP/TLS 1.3 handshakes and Zero Trust IAM, mTLS, and firewall boundaries.",
        },
        lessonSlugs: ["ipv4-tcp-tls-handshake", "zero-trust-iam-firewall"],
      },
      {
        id: "networking-mod-2",
        order: 2,
        badge: "MODULE 2 · TRAFFIC & API DEFENSE",
        title: {
          bn: "ট্রাফিক শেপিং ও ওয়েব/API সিকিউরিটি",
          en: "Traffic Shaping & Web/API Security",
        },
        subtitle: {
          bn: "API রেট লিমিটিং, DoS প্রতিরোধ এবং OWASP Web/API অ্যাটাক সারফেস হার্ডেনিং।",
          en: "API rate limiting, DoS resilience, and hardening against OWASP Web/API attacks.",
        },
        lessonSlugs: ["api-rate-limiter", "web-api-security-owasp"],
      },
    ],
    relatedProjectSlugs: ["zero-trust-reverse-proxy", "gateway-rate-limiter"],
  },

  // 8. Databases & SQL
  {
    slug: "databases-sql",
    group: "architecture-data",
    level: "Intermediate",
    accent: "indigo",
    title: { bn: "ডেটাবেস ইন্টারনালস ও SQL টিউনিং", en: "Databases Internals & SQL Tuning" },
    shortTitle: "Databases & SQL",
    tagline: {
      bn: "DDIA ফাউন্ডেশন ও স্লটেড পেজ থেকে B-Tree/LSM, ARIES WAL, MVCC, রেপ্লিকেশন, Raft কনসেনসাস ও স্ট্রিম প্রসেসিং।",
      en: "From DDIA foundations and slotted pages to B-Tree/LSM, ARIES WAL, MVCC, replication, Raft consensus, and stream processing.",
    },
    description: {
      bn: "শুধু `SELECT`/`JOIN` লেখা নয় — Martin Kleppmann-এর DDIA এবং Alex Petrov-এর Database Internals অনুসারে ডেটা মডেল ও এনকোডিং, স্লটেড পেজ ও B-Tree স্প্লিট, ARIES ক্র্যাশ রিকভারি, MVCC আইসোলেশন, রেপ্লিকেশন/শার্ডিং, ডিস্ট্রিবিউটেড ফল্ট, Raft কনসেনসাস এবং লগ-ভিত্তিক স্ট্রিম প্রসেসিং গভীরভাবে শিখবে।",
      en: "Move far beyond basic SQL queries with a curriculum grounded in Martin Kleppmann's DDIA and Alex Petrov's Database Internals. Master reliability and schema evolution, slotted pages and B-Tree splits, ARIES WAL crash recovery, SQL/EF Core tuning, MVCC isolation, quorum replication, distributed faults, Raft consensus, and batch/stream processing.",
    },
    outcomes: [
      {
        bn: "রিলায়েবিলিটি, স্কেলেবিলিটি (p95/p99 টেইল ল্যাটেন্সি), ডেটা মডেল ও ফরোয়ার্ড/ব্যাকওয়ার্ড-কম্প্যাটিবল স্কিমা এনকোডিং ডিজাইন করা।",
        en: "Reason about reliability, p95/p99 tail latency, data models, and forward/backward-compatible schema evolution.",
      },
      {
        bn: "স্লটেড পেজ লেআউট, B-Tree স্প্লিট/মার্জ, LSM-Tree কম্প্যাকশন, ARIES WAL রিকভারি এবং SQL/EF Core ইনডেক্স টিউনিং ব্যাখ্যা করা।",
        en: "Explain slotted-page layouts, B-Tree splits, LSM-Tree compaction, ARIES WAL crash recovery, and SQL/EF Core index tuning.",
      },
      {
        bn: "MVCC স্ন্যাপশট আইসোলেশন, ডার্টি রিড, ফ্যান্টম, রাইট-স্কিউ এবং সিরিয়ালাইজেবিলিটি (2PL/SSI) ট্রেড-অফ শনাক্ত ও প্রতিরোধ করা।",
        en: "Diagnose and prevent concurrency anomalies across Read Committed, MVCC Snapshot Isolation, 2PL, and Serializable (SSI) transactions.",
      },
      {
        bn: "লিডার-ফলোয়ার ও কোরাম (`W + R > N`) রেপ্লিকেশন, পার্টিশনিং, নেটওয়ার্ক ফল্ট/ক্লক স্কিউ এবং Raft কনসেনসাস ও লগ-ভিত্তিক স্ট্রিমিং ডিজাইন করা।",
        en: "Design leader/quorum (`W + R > N`) replication, sharding, fault/clock safety, Raft consensus, and log-based CDC/stream processing pipelines.",
      },
    ],
    prerequisites: {
      bn: "মৌলিক SQL (`SELECT`, `WHERE`, `JOIN`) এবং রিলেশনাল টেবিল সম্পর্কে ধারণা।",
      en: "Basic familiarity with SQL queries (`SELECT`, `WHERE`, `JOIN`) and relational tables.",
    },
    modules: [
      {
        id: "databases-sql-mod-1",
        order: 1,
        badge: "MODULE 1 · DATA FOUNDATIONS & MODELS",
        title: {
          bn: "ডেটা সিস্টেম ফাউন্ডেশন, মডেল ও এনকোডিং",
          en: "Data Systems Foundations, Models & Encoding",
        },
        subtitle: {
          bn: "রিলায়েবিলিটি, স্কেলেবিলিটি, মেইনটেইনেবিলিটি, রিলেশনাল বনাম ডকুমেন্ট/গ্রাফ মডেল এবং স্কিমা ইভোলিউশন (JSON/Protobuf/Avro)।",
          en: "Reliability, scalability, maintainability, relational vs document/graph models, and schema evolution (JSON/Protobuf/Avro).",
        },
        books: "Designing Data-Intensive Applications (Ch. 1, 2, 4)",
        lessonSlugs: [
          "ddia-foundations-reliability-scalability",
          "ddia-data-models-encoding-evolution",
        ],
      },
      {
        id: "databases-sql-mod-2",
        order: 2,
        badge: "MODULE 2 · STORAGE ENGINES & RECOVERY",
        title: {
          bn: "স্টোরেজ ইঞ্জিন, পেজ লেআউট, WAL ও কোয়েরি টিউনিং",
          en: "Storage Engines, Page Layout, WAL & Query Tuning",
        },
        subtitle: {
          bn: "B-Tree বনাম LSM-Tree, স্লটেড পেজ ও B-Tree স্প্লিট, ARIES WAL ক্র্যাশ রিকভারি/কম্প্যাকশন এবং EF Core/SQL ইনডেক্স টিউনিং।",
          en: "B-Tree vs LSM-Tree, slotted pages & B-Tree splits, ARIES WAL recovery/compaction, and EF Core/SQL index tuning.",
        },
        books: "Database Internals (Ch. 1–7) · Designing Data-Intensive Applications (Ch. 3)",
        lessonSlugs: [
          "btree-vs-lsm-wal",
          "db-slotted-pages-btree-splits",
          "db-wal-recovery-aries-compaction",
          "efcore-sql-query-tuning",
        ],
      },
      {
        id: "databases-sql-mod-3",
        order: 3,
        badge: "MODULE 3 · TRANSACTIONS & DISTRIBUTED DATA",
        title: {
          bn: "ট্রানজ্যাকশন, MVCC, রেপ্লিকেশন ও শার্ডিং",
          en: "Transactions, MVCC, Replication & Sharding",
        },
        subtitle: {
          bn: "ACID, MVCC স্ন্যাপশট আইসোলেশন ও রাইট-স্কিউ, লিডার/কোরাম রেপ্লিকেশন, পার্টিশনিং এবং Consistent Hashing রিং।",
          en: "ACID, MVCC snapshot isolation & write skew, leader/quorum replication, partitioning, and consistent hashing rings.",
        },
        books: "Designing Data-Intensive Applications (Ch. 5, 6, 7) · Database Internals (Ch. 5, 8–10)",
        lessonSlugs: [
          "ddia-transactions-mvcc-isolation",
          "ddia-replication-partitioning-sharding",
          "consistent-hashing-ring",
        ],
      },
      {
        id: "databases-sql-mod-4",
        order: 4,
        badge: "MODULE 4 · CONSENSUS, FAULTS & STREAMING",
        title: {
          bn: "ডিস্ট্রিবিউটেড কনসেনসাস, ফল্ট ও স্ট্রিমিং",
          en: "Distributed Consensus, Faults & Streaming",
        },
        subtitle: {
          bn: "পার্শিয়াল ফেইলিউর ও ক্লক স্কিউ, লিনিয়ারাইজেবিলিটি ও Raft কনসেনসাস, এবং ব্যাচ/লগ-ভিত্তিক স্ট্রিম প্রসেসিং (CDC ও ওয়াটারমার্ক)।",
          en: "Partial failures and clock skew, linearizability and Raft consensus, plus batch/log-based stream processing (CDC & watermarks).",
        },
        books: "Designing Data-Intensive Applications (Ch. 8–12) · Database Internals (Ch. 8–9, 14)",
        lessonSlugs: [
          "ddia-distributed-faults-clocks",
          "ddia-consistency-consensus-raft",
          "ddia-batch-stream-processing",
        ],
      },
    ],
    relatedProjectSlugs: [
      "mini-kv-wal-engine",
      "mvcc-transactional-store",
      "raft-consensus-kv",
    ],
  },

  // 9. System Design
  {
    slug: "system-design",
    group: "architecture-data",
    level: "Advanced",
    accent: "sky",
    title: { bn: "ডিস্ট্রিবিউটেড সিস্টেম ডিজাইন", en: "Distributed System Design" },
    shortTitle: "System Design",
    tagline: {
      bn: "জিরো-টু-মিলিয়ন স্কেলিং, Consistent Hashing, Rate Limiter, Raft কনসেনসাস, স্ট্রিমিং ও রিয়েল-ওয়ার্ল্ড কেস স্টাডি।",
      en: "Zero-to-millions scaling, consistent hashing, rate limiters, Raft consensus, streaming pipelines, and real-world case studies.",
    },
    description: {
      bn: "Alex Xu-এর System Design Interview এবং Martin Kleppmann-এর DDIA-এর সমন্বয়ে হাই-থ্রুপুট ও ফল্ট-টলারেন্ট সিস্টেম ডিজাইনের পূর্ণাঙ্গ কোর্স। ব্যাক-অফ-দ্য-এনভেলপ এস্টিমেশন, Consistent Hashing ও Rate Limiter থেকে নেটওয়ার্ক ফল্ট, Raft কনসেনসাস, ইভেন্ট স্ট্রিমিং এবং ডিস্ট্রিবিউটেড KV স্টোর, নিউজ ফিড, চ্যাট ও ফাইল স্টোরেজ আর্কিটেকচার হাতে-কলমে শিখবে।",
      en: "A comprehensive system design track combining Alex Xu's System Design Interview with Martin Kleppmann's DDIA. Progress from zero-to-millions scaling, consistent hashing, and rate limiters through distributed faults, Raft consensus, and event streaming to real-world KV store, Snowflake ID, URL shortener, News Feed, Chat, and Drive architectures.",
    },
    outcomes: [
      {
        bn: "ব্যাক-অফ-দ্য-এনভেলপ এস্টিমেশন, লোড ব্যালান্সার, CDN, ক্যাশিং, Consistent Hashing ও ডিস্ট্রিবিউটেড রেট লিমিটার ডিজাইন করা।",
        en: "Scale systems from zero to millions using capacity estimation, load balancing, caching, consistent hashing, and distributed rate limiters.",
      },
      {
        bn: "পার্শিয়াল ফেইলিউর, ক্লক স্কিউ, ফেন্সিং টোকেন, লিনিয়ারাইজেবিলিটি ও Raft কনসেনসাস দিয়ে স্প্লিট-ব্রেইনমুক্ত সিস্টেম বানানো।",
        en: "Prevent split-brain and silent corruption using fencing tokens, monotonic clocks, linearizability, and Raft consensus quorums.",
      },
      {
        bn: "লগ-ভিত্তিক ইভেন্ট স্ট্রিমিং, কনজিউমার গ্রুপ, CDC ও ইভেন্ট-টাইম ওয়াটারমার্ক দিয়ে ডিরাইভড ডেটা পাইপলাইন ডিজাইন করা।",
        en: "Architect log-based stream processing pipelines with consumer groups, CDC, event-time watermarks, and idempotent sinks.",
      },
      {
        bn: "ডিস্ট্রিবিউটেড KV স্টোর, Snowflake ID, URL Shortener, নিউজ ফিড/চ্যাট/Google Drive এবং B-Tree/LSM, SQL ও DI স্কেলিং ডিজাইন করা।",
        en: "Design production architectures for KV stores, Snowflake IDs, URL shorteners, News Feeds, Chat, and Drive backed by tuned storage and services.",
      },
    ],
    prerequisites: {
      bn: "ব্যাকএন্ড API ডেভেলপমেন্ট, ডেটাবেস এবং নেটওয়ার্কিংয়ের প্রাথমিক অভিজ্ঞতা।",
      en: "Working familiarity with backend APIs, relational databases, and basic networking.",
    },
    modules: [
      {
        id: "system-design-mod-1",
        order: 1,
        badge: "MODULE 1 · SCALING FOUNDATIONS & CORE PRIMITIVES",
        title: {
          bn: "জিরো টু মিলিয়ন স্কেলিং ও কোর বিল্ডিং ব্লক",
          en: "Zero-to-Millions Scaling & Core Primitives",
        },
        subtitle: {
          bn: "ব্যাক-অফ-দ্য-এনভেলপ এস্টিমেশন, ৪-ধাপ ডিজাইন ইন্টারভিউ ফ্রেমওয়ার্ক, LB/CDN/ক্যাশ স্কেলিং, Consistent Hashing রিং এবং Token-Bucket রেট লিমিটার।",
          en: "Back-of-the-envelope estimation, 4-step design interview framework, LB/CDN/cache scaling, consistent hashing rings, and distributed token-bucket rate limiters.",
        },
        books: "System Design Interview Vol. 1 (Ch. 1–5)",
        lessonSlugs: [
          "sysdesign-scale-zero-to-millions",
          "sysdesign-interview-framework-tradeoffs",
          "consistent-hashing-ring",
          "api-rate-limiter",
        ],
      },
      {
        id: "system-design-mod-2",
        order: 2,
        badge: "MODULE 2 · DISTRIBUTED FAULTS, CONSENSUS & STREAMING",
        title: {
          bn: "ডিস্ট্রিবিউটেড ফল্ট, Raft কনসেনসাস ও স্ট্রিম পাইপলাইন",
          en: "Distributed Faults, Raft Consensus & Stream Pipelines",
        },
        subtitle: {
          bn: "নেটওয়ার্ক পার্টিশন ও ক্লক স্কিউ, লিনিয়ারাইজেবিলিটি ও Raft লিডার ইলেকশন এবং লগ-ভিত্তিক ইভেন্ট স্ট্রিমিং ও ওয়াটারমার্ক।",
          en: "Network partitions and clock skew, linearizability and Raft consensus, and log-based batch/stream processing pipelines.",
        },
        books: "Designing Data-Intensive Applications (Ch. 8–12) · Database Internals (Ch. 8–9, 14)",
        lessonSlugs: [
          "ddia-distributed-faults-clocks",
          "ddia-consistency-consensus-raft",
          "ddia-batch-stream-processing",
        ],
      },
      {
        id: "system-design-mod-3",
        order: 3,
        badge: "MODULE 3 · REAL-WORLD CASE STUDIES & BACKEND SCALE",
        title: {
          bn: "রিয়েল-ওয়ার্ল্ড সিস্টেম ডিজাইন কেস স্টাডি ও ব্যাকএন্ড স্কেল",
          en: "Real-World Case Studies & Backend Storage Scale",
        },
        subtitle: {
          bn: "ডিস্ট্রিবিউটেড KV স্টোর, Snowflake ID, URL Shortener, নিউজ ফিড/চ্যাট/Google Drive এবং B-Tree/LSM, SQL ও DI স্কেলিং।",
          en: "Distributed KV stores, Snowflake IDs, URL shorteners, News Feed/Chat/Drive patterns, plus B-Tree/LSM, SQL, and DI backend tuning.",
        },
        books: "System Design Interview Vol. 1 (Ch. 6–8, 10–15) · Designing Data-Intensive Applications (Ch. 3)",
        lessonSlugs: [
          "sysdesign-kv-store-unique-id-url",
          "sysdesign-feed-chat-drive-patterns",
          "btree-vs-lsm-wal",
          "efcore-sql-query-tuning",
          "dotnet-aspnetcore-di",
        ],
      },
    ],
    relatedProjectSlugs: [
      "gateway-rate-limiter",
      "mini-kv-wal-engine",
      "raft-consensus-kv",
      "mvcc-transactional-store",
      "zero-trust-reverse-proxy",
    ],
  },

  // 10. System Architecture
  {
    slug: "system-architecture",
    group: "architecture-data",
    level: "Advanced",
    accent: "slate",
    title: { bn: "সিস্টেম আর্কিটেকচার ও DDD", en: "System Architecture & DDD" },
    shortTitle: "System Architecture",
    tagline: {
      bn: "SOLID, Clean/Layered Architecture, DDD Bounded Context, DI ও Security-by-Design বাউন্ডারি।",
      en: "SOLID, Clean/Layered Architecture, DDD Bounded Contexts, DI composition, and Security-by-Design boundaries.",
    },
    description: {
      bn: "বড় কোডবেস কীভাবে বছরের পর বছর পরিবর্তনযোগ্য ও নিরাপদ থাকে? এই কোর্সে মডিউল বাউন্ডারি, ডিপেন্ডেন্সি ইনভার্সন, DDD Bounded Context, আর্কিটেকচারাল ট্রেড-অফ এবং Zero Trust সিকিউরিটি বাউন্ডারি ডিজাইন শিখবে।",
      en: "Learn how large codebases stay evolvable and secure over years of change. Master SOLID, Clean/Layered boundaries, DDD Bounded Contexts, dependency injection composition, architectural trade-offs, and Zero Trust trust boundaries.",
    },
    outcomes: [
      {
        bn: "SOLID ও Dependency Inversion প্রয়োগ করে ডোমেইন লজিককে ইনফ্রাস্ট্রাকচার থেকে আলাদা রাখা।",
        en: "Isolate domain logic from infrastructure using SOLID principles and Dependency Inversion.",
      },
      {
        bn: "DDD Bounded Context ও Clean/Modular Monolith বাউন্ডারি নির্ধারণ করে টিম স্কেল করা।",
        en: "Define DDD Bounded Contexts and modular boundaries that scale across teams without accidental coupling.",
      },
      {
        bn: "Dependency Injection কম্পোজিশন রুট ও লাইফটাইম (Singleton/Scoped/Transient) সঠিকভাবে পরিচালনা করা।",
        en: "Structure clean DI composition roots and avoid captive-dependency bugs across lifetimes.",
      },
      {
        bn: "আর্কিটেকচারাল ট্রেড-অফ (সরলতা বনাম ফ্লেক্সিবিলিটি) ও Zero Trust সিকিউরিটি বাউন্ডারি মূল্যায়ন করা।",
        en: "Evaluate architectural trade-offs and embed Zero Trust security boundaries from day one.",
      },
    ],
    prerequisites: {
      bn: "OOP, ব্যাকএন্ড সার্ভিস ডেভেলপমেন্ট এবং অন্তত একটি মাঝারি প্রজেক্টে কাজের অভিজ্ঞতা।",
      en: "Experience with OOP and building at least one multi-module backend application.",
    },
    modules: [
      {
        id: "system-architecture-mod-1",
        order: 1,
        badge: "MODULE 1 · SIMPLICITY & CORE FOUNDATIONS",
        title: {
          bn: "SOLID ফাউন্ডেশন ও Code Simplicity সূত্র",
          en: "SOLID Foundations & Code Simplicity Laws",
        },
        subtitle: {
          bn: "ক্লিন মডিউল বাউন্ডারি, SOLID নীতি এবং দীর্ঘমেয়াদি রক্ষণাবেক্ষণ খরচ কমানোর সফটওয়্যার ডিজাইন সমীকরণ।",
          en: "Clean module boundaries, SOLID principles, and the Equation of Software Design for sustainable change.",
        },
        books: "Code Simplicity (Max Kanat-Alexander, Ch. 1–12)",
        lessonSlugs: [
          "system-architecture-solid-ddd",
          "code-simplicity-design-laws",
        ],
      },
      {
        id: "system-architecture-mod-2",
        order: 2,
        badge: "MODULE 2 · DDD TACTICAL & STRATEGIC DESIGN",
        title: {
          bn: "DDD ট্যাকটিক্যাল/স্ট্র্যাটেজিক ডিজাইন ও DI",
          en: "DDD Tactical/Strategic Design & DI",
        },
        subtitle: {
          bn: "Entity/Value Object/Aggregate ইনভ্যারিয়েন্ট, Bounded Context, Context Map/ACL এবং Dependency Injection কম্পোজিশন।",
          en: "Entity/Value Object/Aggregate invariants, Bounded Contexts, Context Maps/ACL, and Dependency Injection composition.",
        },
        books: "Domain-Driven Design (Eric Evans, Parts I–IV)",
        lessonSlugs: [
          "ddd-tactical-entities-aggregates",
          "ddd-strategic-bounded-contexts",
          "dotnet-aspnetcore-di",
        ],
      },
      {
        id: "system-architecture-mod-3",
        order: 3,
        badge: "MODULE 3 · TRADEOFFS & TRUST",
        title: {
          bn: "আর্কিটেকচারাল ট্রেড-অফ ও Security-by-Design",
          en: "Architectural Trade-offs & Security-by-Design",
        },
        subtitle: {
          bn: "জটিলতার দীর্ঘমেয়াদি খরচ, CAP/PACELC ট্রেড-অফ এবং Zero Trust নেটওয়ার্ক/IAM বাউন্ডারি।",
          en: "Long-term complexity costs, CAP/PACELC trade-offs, and Zero Trust IAM/network boundaries.",
        },
        books: "Designing Data-Intensive Applications (Ch. 1, 12)",
        lessonSlugs: ["system-thinking-tradeoffs", "zero-trust-iam-firewall"],
      },
    ],
    relatedProjectSlugs: [
      "event-driven-order-ddd",
      "zero-trust-reverse-proxy",
      "gateway-rate-limiter",
    ],
  },

  // 11. System Thinking
  {
    slug: "system-thinking",
    group: "architecture-data",
    level: "Advanced",
    accent: "emerald",
    title: { bn: "সিস্টেম থিংকিং ও ইঞ্জিনিয়ারিং ট্রেড-অফ", en: "System Thinking & Engineering Trade-offs" },
    shortTitle: "System Thinking",
    tagline: {
      bn: "ফিডব্যাক লুপ, ব্যাকপ্রেশার, CAP/PACELC ট্রেড-অফ, Code Simplicity এবং সিস্টেম ডিজাইন ইন্টারভিউ ফ্রেমওয়ার্ক।",
      en: "Mental models for feedback loops, backpressure, CAP/PACELC trade-offs, Code Simplicity, and design frameworks.",
    },
    description: {
      bn: "সিনিয়র ও স্টাফ ইঞ্জিনিয়াররা শুধু কোড নয়, পুরো সিস্টেমের ডায়নামিকস দেখেন। রিট্রাই স্টর্ম, কিউ ব্যাকপ্রেশার, লক কনটেনশন, Code Simplicity-র ডিজাইন সূত্র এবং ৪-ধাপের সিস্টেম ডিজাইন ট্রেড-অফ ফ্রেমওয়ার্ক গভীরভাবে বিশ্লেষণ করতে শিখবে।",
      en: "Senior and staff engineers reason about whole-system dynamics, not isolated functions. Analyze feedback loops, retry storms, bounded-queue backpressure, lock contention, Code Simplicity design laws, and structured system design trade-offs.",
    },
    outcomes: [
      {
        bn: "রিইনফোর্সিং বনাম ব্যালেন্সিং ফিডব্যাক লুপ (যেমন রিট্রাই স্টর্ম ও ক্যাসকেডিং ফেইলিওর) শনাক্ত করা।",
        en: "Identify reinforcing and balancing feedback loops such as retry storms and cascading failures.",
      },
      {
        bn: "CAP/PACELC এবং Code Simplicity-র ভ্যালু বনাম এফর্ট ট্রেড-অফ যুক্তিসহ উপস্থাপন করা।",
        en: "Articulate CAP/PACELC and Code Simplicity value-vs-effort trade-offs in design reviews.",
      },
      {
        bn: "৪-ধাপ সিস্টেম ডিজাইন ফ্রেমওয়ার্ক, রেট লিমিটিং ও বাউন্ডেড কিউয়ের মাধ্যমে ব্যাকপ্রেশার ও স্কেল পরিচালনা করা।",
        en: "Apply the 4-step system design framework, rate limiting, and bounded queues to handle scale and overload.",
      },
      {
        bn: "লক কনটেনশন, ডেডলক ও ইভেন্ট-লুপ ব্লকিং কীভাবে থ্রুপুট ধসিয়ে দেয় তা নির্ণয় করা।",
        en: "Diagnose how lock contention, deadlocks, and event-loop starvation collapse system throughput.",
      },
    ],
    prerequisites: {
      bn: "ব্যাকএন্ড সিস্টেম, কনকারেন্সি বা আর্কিটেকচার সম্পর্কে মধ্যম পর্যায়ের ধারণা।",
      en: "Intermediate familiarity with backend services, concurrency, or system architecture.",
    },
    modules: [
      {
        id: "system-thinking-mod-1",
        order: 1,
        badge: "MODULE 1 · FEEDBACK, SIMPLICITY & BOUNDARIES",
        title: {
          bn: "ফিডব্যাক লুপ, সরলতার সূত্র ও বাউন্ডারি ডিজাইন",
          en: "Feedback Loops, Simplicity Laws & Boundary Design",
        },
        subtitle: {
          bn: "CAP/PACELC, Code Simplicity সমীকরণ এবং টেকসই মডিউল বাউন্ডারি।",
          en: "CAP/PACELC, Code Simplicity design laws, and sustainable module boundaries.",
        },
        books: "Code Simplicity (Max Kanat-Alexander) · DDIA (Ch. 1, 12)",
        lessonSlugs: [
          "system-thinking-tradeoffs",
          "code-simplicity-design-laws",
          "system-architecture-solid-ddd",
        ],
      },
      {
        id: "system-thinking-mod-2",
        order: 2,
        badge: "MODULE 2 · FRAMEWORKS, BACKPRESSURE & CONTENTION",
        title: {
          bn: "ডিজাইন ফ্রেমওয়ার্ক, ব্যাকপ্রেশার ও কনটেনশন ডায়নামিকস",
          en: "Design Frameworks, Backpressure & Contention Dynamics",
        },
        subtitle: {
          bn: "৪-ধাপ সিস্টেম ডিজাইন ও ট্রেড-অফ ফ্রেমওয়ার্ক, রেট লিমিটিং, লক কনটেনশন ও ইভেন্ট-লুপ স্থিতিশীলতা।",
          en: "4-step system design trade-off framework, rate limiting, lock contention, deadlocks, and event-loop stability.",
        },
        books: "System Design Interview Vol. 1 (Ch. 2–3)",
        lessonSlugs: [
          "sysdesign-interview-framework-tradeoffs",
          "api-rate-limiter",
          "locks-deadlock-event-loop",
        ],
      },
    ],
    relatedProjectSlugs: [
      "gateway-rate-limiter",
      "deadlock-free-worker-pool",
      "event-driven-order-ddd",
    ],
  },

  // 12. Cybersecurity & AI
  {
    slug: "cybersecurity-ai",
    group: "security-ai",
    level: "Advanced",
    accent: "rose",
    title: { bn: "সাইবার সিকিউরিটি ও AI ডিফেন্স", en: "Cybersecurity & AI Security" },
    shortTitle: "Cybersecurity & AI",
    tagline: {
      bn: "Zero Trust ও OWASP Web/API থেকে OWASP LLM Top 10, Prompt Injection প্রতিরোধ ও Secure RAG।",
      en: "From Zero Trust and OWASP Web/API defense to OWASP LLM Top 10, prompt-injection defense, and Secure RAG.",
    },
    description: {
      bn: "আধুনিক সফটওয়্যার ও AI অ্যাপ্লিকেশনের পুরো অ্যাটাক সারফেস সুরক্ষিত করার কোর্স। প্রথম মডিউলে নেটওয়ার্ক, ওয়েব/API ও মেমোরি সেফটি ভিত্তি এবং দ্বিতীয় মডিউলে LLM Prompt Injection, এজেন্ট স্যান্ডবক্সিং ও পারমিশন-অ্যাওয়ার Secure RAG শিখবে।",
      en: "Defend the full modern attack surface across cloud backends and AI applications. Module 1 builds Zero Trust, OWASP Web/API, and memory-safety foundations; Module 2 tackles OWASP LLM Top 10, prompt injection, and permission-aware Secure RAG architectures.",
    },
    outcomes: [
      {
        bn: "Zero Trust IAM, mTLS, নেটওয়ার্ক ফায়ারওয়াল ও Least-Privilege প্রিন্সিপাল বাস্তবায়ন করা।",
        en: "Implement Zero Trust IAM, mTLS, network segmentation, and least-privilege controls.",
      },
      {
        bn: "OWASP Web/API Top 10 এবং মেমোরি-আনসেফ বাগ (Buffer Overflow/UAF) শনাক্ত ও প্রতিরোধ করা।",
        en: "Prevent OWASP Web/API Top 10 flaws and reason about memory-safety vulnerability classes.",
      },
      {
        bn: "OWASP LLM Top 10 (Prompt Injection, Data Leakage, Excessive Agency) থ্রেট মডেলিং করা।",
        en: "Threat-model AI systems against OWASP LLM Top 10 risks including prompt injection and excessive agency.",
      },
      {
        bn: "Pre-retrieval ACL, Egress DLP ও আউটপুট গার্ডরেইল দিয়ে প্রোডাকশন Secure RAG আর্কিটেকচার বানানো।",
        en: "Architect Secure RAG pipelines with pre-retrieval ACL filtering, egress DLP redaction, and guardrails.",
      },
    ],
    prerequisites: {
      bn: "ওয়েব API, অথেনটিকেশন এবং আধুনিক ব্যাকএন্ড আর্কিটেকচার সম্পর্কে প্রাথমিক ধারণা।",
      en: "Basic familiarity with web APIs, authentication, and backend application architecture.",
    },
    modules: [
      {
        id: "cybersecurity-ai-mod-1",
        order: 1,
        badge: "MODULE 1 · NETWORK, WEB & MEMORY",
        title: {
          bn: "নেটওয়ার্ক, ওয়েব/API ও মেমোরি সিকিউরিটি",
          en: "Network, Web/API & Memory Security",
        },
        subtitle: {
          bn: "Zero Trust IAM/mTLS, OWASP Web/API অ্যাটাক প্রতিরোধ এবং মেমোরি সেফটি মডেল।",
          en: "Zero Trust IAM/mTLS, OWASP Web/API defense, and memory-safety models.",
        },
        lessonSlugs: [
          "zero-trust-iam-firewall",
          "web-api-security-owasp",
          "memory-safety-models",
        ],
      },
      {
        id: "cybersecurity-ai-mod-2",
        order: 2,
        badge: "MODULE 2 · AI-ERA LLM & RAG",
        title: {
          bn: "AI যুগের LLM ও Secure RAG সিকিউরিটি",
          en: "AI-Era LLM & Secure RAG Security",
        },
        subtitle: {
          bn: "OWASP LLM Top 10, Prompt Injection প্রতিরোধ, এজেন্ট গার্ডরেইল ও পারমিশন-অ্যাওয়ার Secure RAG।",
          en: "OWASP LLM Top 10, prompt-injection defense, agent guardrails, and permission-aware Secure RAG.",
        },
        lessonSlugs: ["owasp-llm-top10", "secure-rag-defense"],
      },
    ],
    relatedProjectSlugs: [
      "secure-rag-guardrails",
      "agent-mcp-hardening",
      "zero-trust-reverse-proxy",
    ],
  },
];

export function getCourseBySlug(slug: string): CourseDef | undefined {
  return COURSES.find((c) => c.slug === slug);
}

export function getCourseLessonSlugs(course: CourseDef): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const mod of course.modules) {
    for (const slug of mod.lessonSlugs) {
      if (!seen.has(slug)) {
        seen.add(slug);
        result.push(slug);
      }
    }
  }
  return result;
}

export function getCoursesForLesson(lessonSlug: string): CourseDef[] {
  return COURSES.filter((course) =>
    course.modules.some((mod) => mod.lessonSlugs.includes(lessonSlug)),
  );
}

export interface ResolvedCourseContext {
  course: CourseDef;
  module: CourseModule;
  moduleIndex: number;
  lessonIndexInCourse: number;
  totalLessonsInCourse: number;
  prevSlug: string | null;
  nextSlug: string | null;
  allCoursesForLesson: CourseDef[];
}

export function resolveCourseContext(
  lessonSlug: string,
  preferredCourseSlug?: string | null,
): ResolvedCourseContext | null {
  const allCoursesForLesson = getCoursesForLesson(lessonSlug);
  if (allCoursesForLesson.length === 0) return null;

  const course =
    (preferredCourseSlug
      ? allCoursesForLesson.find((c) => c.slug === preferredCourseSlug)
      : undefined) ?? allCoursesForLesson[0];

  const moduleIndex = course.modules.findIndex((m) =>
    m.lessonSlugs.includes(lessonSlug),
  );
  if (moduleIndex === -1) return null;

  const courseSlugs = getCourseLessonSlugs(course);
  const lessonIndexInCourse = courseSlugs.indexOf(lessonSlug);
  if (lessonIndexInCourse === -1) return null;

  return {
    course,
    module: course.modules[moduleIndex],
    moduleIndex,
    lessonIndexInCourse,
    totalLessonsInCourse: courseSlugs.length,
    prevSlug: lessonIndexInCourse > 0 ? courseSlugs[lessonIndexInCourse - 1] : null,
    nextSlug:
      lessonIndexInCourse < courseSlugs.length - 1
        ? courseSlugs[lessonIndexInCourse + 1]
        : null,
    allCoursesForLesson,
  };
}

export interface CourseStats {
  moduleCount: number;
  lessonCount: number;
  totalMinutes: number;
  visualizerCount: number;
  quizCount: number;
  deepCount: number;
  projectCount: number;
}

export function getCourseStats(course: CourseDef): CourseStats {
  const slugs = getCourseLessonSlugs(course);
  const lessons: LessonData[] = [];
  for (const slug of slugs) {
    const lesson = LESSON_BY_SLUG.get(slug);
    if (lesson) lessons.push(lesson);
  }

  const totalMinutes = lessons.reduce((sum, l) => sum + l.readMinutes, 0);
  const visualizerCount = new Set(lessons.map((l) => l.visualizerId)).size;
  const quizCount = lessons.reduce((sum, l) => sum + l.quiz.length, 0);
  const deepCount = lessons.filter((l) => Boolean(l.deepChapter)).length;

  return {
    moduleCount: course.modules.length,
    lessonCount: lessons.length,
    totalMinutes,
    visualizerCount,
    quizCount,
    deepCount,
    projectCount: course.relatedProjectSlugs.length,
  };
}

export function getResumeLessonSlug(
  course: CourseDef,
  lessonStatus: Record<string, LessonStatus>,
): string | null {
  const slugs = getCourseLessonSlugs(course);
  if (slugs.length === 0) return null;

  const learningSlug = slugs.find((s) => lessonStatus[s] === "learning");
  if (learningSlug) return learningSlug;

  const untouchedSlug = slugs.find(
    (s) => lessonStatus[s] !== "done" && lessonStatus[s] !== "skip",
  );
  if (untouchedSlug) return untouchedSlug;

  const incompleteSlug = slugs.find((s) => lessonStatus[s] !== "done");
  if (incompleteSlug) return incompleteSlug;

  return slugs[0];
}

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

function toBnDigits(num: number): string {
  return String(num).replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

export function formatCourseDuration(minutes: number, lang: Lang): string {
  const safeMinutes = Math.max(0, Math.round(minutes));
  const hrs = Math.floor(safeMinutes / 60);
  const mins = safeMinutes % 60;

  if (hrs === 0) {
    return lang === "bn" ? `${toBnDigits(mins)} মি.` : `${mins}m`;
  }
  if (mins === 0) {
    return lang === "bn" ? `${toBnDigits(hrs)} ঘ.` : `${hrs}h`;
  }
  return lang === "bn"
    ? `${toBnDigits(hrs)} ঘ. ${toBnDigits(mins)} মি.`
    : `${hrs}h ${mins}m`;
}
