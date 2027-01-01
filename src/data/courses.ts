import type {
  BiText,
  CourseDef,
  CourseGroup,
  CourseModule,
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
import { CATALOG_BLUEPRINT_COURSES, EXTRA_COURSE_GROUPS } from "./catalogCourses";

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
  legacyTierMap: Record<string, 0 | 1 | 2 | 3 | 4 | 5 | 6>,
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
  ...EXTRA_COURSE_GROUPS,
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
      bn: "প্রথম `dotnet run app.cs` থেকে শুরু করে C# 13/14, ASP.NET Core 9/10, EF Core, Modular Monolith, CLR/GC ও ওয়ার-রুম ডিবাগিং পর্যন্ত।",
      en: "From your first `dotnet run app.cs` to C# 13/14, ASP.NET Core 9/10, EF Core tuning, Modular Monolith, CLR/GC internals, and war-room debugging.",
    },
    description: {
      bn: "একদম শূন্য (L0–L1) থেকে টপ ১% প্রিন্সিপাল (L8–L9+) .NET ইঞ্জিনিয়ার হওয়ার পূর্ণাঙ্গ ৭-লেভেল কোর্স। C# 13/14 সিনট্যাক্স, OOP, LINQ, `async`/`await`, ASP.NET Core 9/10 (`HybridCache`, Keyed Services, DI), EF Core 9/10 টিউনিং, Vertical Slice ও Modular Monolith/Outbox থেকে শুরু করে GC DATAS, `Span<T>`, ThreadPool এবং প্রোডাকশন ওয়ার-রুম ডিবাগিং পর্যন্ত হাতে-কলমে শিখবে।",
      en: "A complete 7-level (L0–L1 → L8–L9+) C# and .NET curriculum. Progress from C# 13/14 syntax, OOP, LINQ, and async/await through ASP.NET Core 9/10 (`HybridCache`, Keyed Services), EF Core 9/10 tuning, Vertical Slice & Modular Monolith/Outbox, all the way to CLR/JIT Dynamic PGO, GC DATAS, `Span<T>`, and production war-room debugging.",
    },
    outcomes: [
      {
        bn: "পরিষ্কার, টাইপ-সেফ মডার্ন C# 13/14 (Generics, `allows ref struct`, Extension Members, `field`, Records, LINQ `CountBy`/`AggregateBy` ও `async`/`await`) লেখা।",
        en: "Write idiomatic modern C# 13/14 using generics, `allows ref struct`, extension members, `field`, records, LINQ `CountBy`/`AggregateBy`, and async/await.",
      },
      {
        bn: "ASP.NET Core 9/10, DI লাইফটাইম (Captive Dependency মুক্ত), `HybridCache`, JWT Auth, রেজিলিয়েন্স ও Testcontainers/Docker দিয়ে প্রোডাকশন API তৈরি করা।",
        en: "Build production ASP.NET Core 9/10 services with safe DI lifetimes, `HybridCache`, JWT auth, resilience, Testcontainers, and Docker.",
      },
      {
        bn: "EF Core 9/10-এর N+1, Cartesian explosion ও নন-SARGable SQL কোয়েরি শনাক্ত করে ইনডেক্স, `AsSplitQuery` ও `LeftJoin`/প্রজেকশন দিয়ে টিউন করা।",
        en: "Diagnose EF Core 9/10 N+1 queries and tune SQL execution plans, covering indexes, `AsSplitQuery`, `LeftJoin`, and projections.",
      },
      {
        bn: "SOLID, DDD, Vertical Slice Architecture, Modular Monolith ও Transactional Outbox মেনে মেইনটেইনেবল ব্যাকএন্ড ডিজাইন করা।",
        en: "Design maintainable backends using SOLID, DDD boundaries, Vertical Slice Architecture, Modular Monoliths, and the Transactional Outbox pattern.",
      },
      {
        bn: "CLR, RyuJIT Dynamic PGO, GC Gen2/LOH/DATAS, `System.Threading.Lock`, ThreadPool starvation ও `Span<T>` দিয়ে প্রোডাকশন আউটেজ ডিবাগ ও অপ্টিমাইজ করা।",
        en: "Diagnose outages and optimize hot paths with RyuJIT Dynamic PGO, GC Gen2/LOH/DATAS, `System.Threading.Lock`, ThreadPool diagnostics, and `Span<T>`.",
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
      "dotnet-modular-monolith-angular-nextjs",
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
      bn: "বাইট, পয়েন্টার ও ISO C23 থেকে POSIX.1-2024, `epoll`, APUE ইন্টারনালস, স্যানিটাইজার ও ওয়ার-রুম ডিবাগিং পর্যন্ত।",
      en: "From raw bytes, pointers, and ISO C23 to POSIX.1-2024, `epoll`, APUE internals, sanitizers, and war-room debugging.",
    },
    description: {
      bn: "একদম শূন্য (L0–L1) থেকে টপ ১% প্রিন্সিপাল (L8–L9+) সিস্টেমস ইঞ্জিনিয়ার হওয়ার পূর্ণাঙ্গ ৭-লেভেল C ও POSIX কোর্স। GCC 15 (`-std=gnu23`), ISO C23 (`nullptr`, `#embed`, `ckd_add`), POSIX.1-2024 (`pipe2`, `dup3`, `SOCK_CLOEXEC`, `reallocarray`, `strlcpy`), `epoll`, `signal-safety(7)`, ASan/UBSan/TSan, GDB, `strace`, `perf` ও Flame Graphs দিয়ে প্রোডাকশন-মানের সিস্টেম প্রোগ্রামিং শেখো।",
      en: "A complete 7-level (L0–L1 → L8–L9+) C and POSIX systems curriculum. Progress from GCC/Clang basics, pointers, and ISO C23 through POSIX.1-2024 safe APIs, `epoll`, `signal-safety(7)`, APUE internals, sanitizers, strict aliasing, System V ABI, and live outage triage with `strace` and `perf`.",
    },
    outcomes: [
      {
        bn: "পয়েন্টার অ্যারিথমেটিক, Struct প্যাডিং, বাইট অর্ডারিং, স্ট্যাক/হিপ ও ISO C23 (`nullptr`, `constexpr`, `#embed`, `ckd_add`, `typeof`) আয়ত্ত করা।",
        en: "Master pointer arithmetic, struct padding, manual memory lifetimes, and ISO C23 (`nullptr`, `constexpr`, `#embed`, `ckd_add`, `typeof`).",
      },
      {
        bn: "মাল্টি-ফাইল C প্রজেক্ট, হেডার গার্ড, লিংকার, Make/CMake ও নিরাপদ প্রিপ্রসেসর/ম্যাক্রো পরিচালনা করা।",
        en: "Structure multi-file C projects with clean headers, Make/CMake builds, and safe preprocessor patterns.",
      },
      {
        bn: "POSIX.1-2024 (`pipe2`, `dup3`, `SOCK_CLOEXEC`, `reallocarray`, `strlcpy`), `fork`/`exec`, `signal-safety(7)`, `mmap`, `epoll` ও C11 atomics দিয়ে নিরাপদ সিস্টেম কোড বানানো।",
        en: "Build race-free POSIX.1-2024 systems software using `pipe2`, `dup3`, `SOCK_CLOEXEC`, `reallocarray`, `epoll`, `signal-safety`, and C11 atomics.",
      },
      {
        bn: "APUE-মানের ডেমন, রেকর্ড লকিং, টার্মিনাল/PTY, Unix Domain Socket FD-passing ও DB লাইব্রেরি ক্যাপস্টোন বোঝা।",
        en: "Apply APUE engineering patterns for daemons, I/O multiplexing, record locking, PTYs, UDS FD-passing, and storage libraries.",
      },
      {
        bn: "ASan/UBSan/TSan, Valgrind, GDB/LLDB, `strace`, `perf`/Flame Graphs ও স্ট্রিক্ট অ্যালায়াসিং নিয়ম দিয়ে বাস্তব UB ও প্রোডাকশন আউটেজ নির্মূল করা।",
        en: "Eliminate UB and triage real outages with ASan/UBSan/TSan, Valgrind, GDB, `strace`, `perf`/Flame Graphs, and strict-aliasing discipline.",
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
      bn: "Ownership ও Rust 2024 Edition থেকে Async Tokio (`Pin`/Cancel Safety), `axum`, Miri ও প্রোডাকশন ওয়ার-রুম পর্যন্ত।",
      en: "From Ownership and Rust 2024 Edition to Async Tokio (`Pin`/cancel safety), `axum`, Miri Tree Borrows, and war-room soundness.",
    },
    description: {
      bn: "একদম শূন্য (L0–L1) থেকে টপ ১% প্রিন্সিপাল (L8–L9+) Rust ইঞ্জিনিয়ার হওয়ার পূর্ণাঙ্গ ৭-লেভেল রোডম্যাপ। Cargo, Ownership, Traits, Lifetimes ও Rust 2024 Edition (`unsafe extern`, RPIT `use<..>`, `let` chains) থেকে শুরু করে `Arc`/`Weak`, Tokio `Pin`/`Unpin` ও cancel safety, `axum`/`sqlx`, Macros/FFI এবং Miri (Stacked/Tree Borrows) ও প্রোডাকশন সাউন্ডনেস ওয়ার-রুম পর্যন্ত।",
      en: "A complete 7-level (L0–L1 → L8–L9+) Rust curriculum. Progress from Cargo, ownership, traits, lifetimes, and Rust 2024 Edition through `Arc`/`Weak`, Tokio `Pin`/`Unpin` and cancel safety, `axum`/`sqlx`, macros/FFI, and Miri-verified unsafe soundness war-rooms.",
    },
    outcomes: [
      {
        bn: "Ownership, Borrowing, Lifetimes ও **Rust 2024 Edition** (`use<..>`, `let` chains, `unsafe extern`, `env::set_var` unsafe) আয়ত্ত করা।",
        en: "Master ownership, borrowing, lifetimes, and **Rust 2024 Edition** (`use<..>`, `let` chains, `unsafe extern`).",
      },
      {
        bn: "Generics, Traits, `dyn Trait`, ইটারেটর ও Newtype/Typestate দিয়ে ইডিওম্যাটিক ও zero-cost API ডিজাইন করা।",
        en: "Design idiomatic Rust APIs with monomorphized generics, trait objects, iterators, and typestate patterns.",
      },
      {
        bn: "`Arc`/`Weak`, `Send`/`Sync`, Tokio `Pin`/`Unpin`, `tokio::select!` cancel safety ও `axum`/`sqlx` দিয়ে প্রোডাকশন ব্যাকএন্ড বানানো।",
        en: "Build safe async services mastering `Pin`/`Unpin`, cancel safety, `Mutex` scoping, `axum`, `sqlx`, and `tracing`.",
      },
      {
        bn: "Unsafe কোডের সাউন্ডনেস, Miri (Stacked বনাম Tree Borrows), `#[repr(C)]` ও `MaybeUninit` সঠিকভাবে ভেরিফাই করা।",
        en: "Write sound `unsafe` abstractions verified with Miri (Stacked & Tree Borrows), `#[repr(C)]`, and `MaybeUninit`.",
      },
      {
        bn: "অ্যাটমিক্স, ম্যাক্রো, C FFI, `no_std` ও প্রোডাকশন সাউন্ডনেস ওয়ার-রুম ডিবাগিং আয়ত্ত করা।",
        en: "Build lock-free atomics, macros, safe C FFI, `no_std` crates, and diagnose real async/unsafe production outages.",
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

  // 3b. Modern C++20 / C++23 / C++26 Complete Track (7-Level Ladder: L0–L1 → L8–L9+)
  {
    slug: "cpp",
    group: "languages",
    level: "Zero → Top 1%",
    accent: "indigo",
    title: { bn: "Modern C++20 / C++23 / C++26 কমপ্লিট ট্র্যাক", en: "Modern C++20 / C++23 / C++26 Complete Track" },
    shortTitle: "Modern C++",
    tagline: {
      bn: "Hello World/`cout`/`cin`/`fstream` থেকে RAII, STL, GoogleTest/vcpkg, Boost.Asio/SQLite, C++23 `std::generator`, C++26 (Reflection/Contracts/`std::execution`), Lock-Free ও Profiling/War-Room।",
      en: "From Hello World, `fstream` & `gdb` through RAII, STL, GoogleTest/vcpkg, Boost.Asio/SQLite, C++23 `std::generator`, C++26 (Reflection, Contracts, `std::execution`), Lock-Free DS & Profiling.",
    },
    description: {
      bn: "cppreference (C++20/23), C++26 (লন্ডন মার্চ ২০২৬ — Reflection P2996, Contracts P2900, std::execution P2300), C++ Core Guidelines ও LearnCpp অনুসারে ৭-স্তরের আধুনিক C++ ট্র্যাক। ৪টি শেয়ার্ড মেমোরি লেসন + ১৭টি গভীর C++ লেসন = মোট ২১টি লেসন।",
      en: "A complete 7-level C++20/23/26 track grounded in cppreference, WG21 C++26 (Reflection P2996, Contracts P2900, `std::execution` P2300), C++ Core Guidelines, and LearnCpp — 4 shared memory foundations + 17 deep C++ chapters (21 total).",
    },
    outcomes: [
      {
        bn: "Hello World, `cout`/`cin`, loops, `fstream`, `gdb`/`lldb`, CMake/Ninja ও RAII Rule of Zero/Five দিয়ে মেমরি-লিকমুক্ত C++23 লেখা।",
        en: "Start from zero with `cout`/`cin`, `fstream`, `gdb`/`lldb`, CMake/Ninja, and RAII Rule of Zero/Five.",
      },
      {
        bn: "Smart Pointers, STL (`vector`/`map`/`unordered_map`/`<algorithm>`), `GoogleTest`/`Catch2`, `vcpkg`/`Conan`, `std::span` ও `std::expected` আয়ত্ত করা।",
        en: "Master ownership, STL algorithms/associative containers, unit testing, `vcpkg`/`Conan`, zero-copy views & `std::expected`.",
      },
      {
        bn: "Boost.Asio/SQLite/cpp-httplib, Hexagonal Architecture, Retry/Backoff/Jitter/Idempotency, gRPC/OTel, Canary Rollout ও C++23 `std::generator` প্রয়োগ করা।",
        en: "Build resilient services with `Boost.Asio`, `SQLite`, Hexagonal ports, retry/idempotency, gRPC/OTel, canaries & `std::generator`.",
      },
      {
        bn: "C++26 (Reflection, Contracts, `std::execution`), Lock-Free ABA, `perf`/`Valgrind`/`Google Benchmark` ও প্রিন্সিপাল ADR/War-Room আয়ত্ত করা।",
        en: "Adopt C++26 (`P2996`/`P2900`/`P2300`), analyze lock-free ABA, profile honestly with `perf`/`Valgrind`/GBench & write ADRs.",
      },
    ],
    prerequisites: {
      bn: "কোনো পূর্ব অভিজ্ঞতা লাগবে না — Tier 0 একদম প্রথম Hello World, `cout`/`cin` ও লুপ থেকেই শুরু করে।",
      en: "No prior C++ experience required — Tier 0 starts cleanly from Hello World, `cout`/`cin`, loops, and functions.",
    },
    modules: [
      {
        id: "cpp-tier-0",
        order: 1,
        badge: "L0–L1 · ZERO, I/O & MEMORY",
        title: { bn: "Hello World, `cout`/`cin`, `fstream`, `gdb` ও CMake/মেমোরি", en: "Hello World, I/O, fstream, gdb & CMake/Memory" },
        subtitle: { bn: "প্রথম প্রোগ্রাম, লুপ/ফাংশন, `fstream`, Segfault/`gdb` ডিবাগিং, GCC/Clang -std=c++23, -Werror ও বাইট/পয়েন্টার।", en: "Beginner I/O, loops, functions, `fstream`, `gdb`/`lldb`, CMake toolchain, bytes & pointers." },
        books: "learncpp.com · cppreference (fstream) · C++ Core Guidelines",
        lessonSlugs: [
          "cpp-beginner-io-loops-functions-fstream",
          "cpp-setup-cmake-types-references",
          "bytes-and-addresses",
          "pointers-and-references",
        ],
      },
      {
        id: "cpp-tier-1",
        order: 2,
        badge: "L2 · RAII, OWNERSHIP & STL",
        title: { bn: "Stack/Heap, RAII, Smart Pointers, `unordered_map` ও Fold", en: "Stack/Heap, RAII, Smart Pointers, Assoc STL & Variadics" },
        subtitle: { bn: "Rule of Zero/Five, `unique_ptr`/`shared_ptr`, Move Semantics, `map`/`unordered_map`, `<algorithm>` ও Variadic Fold।", en: "Deterministic lifetimes, smart pointer cycles, associative STL traps, algorithms & fold expressions." },
        books: "isocpp.github.io/CppCoreGuidelines · cppreference (unordered_map, algorithm)",
        lessonSlugs: [
          "stack-vs-heap",
          "cpp-raii-rule-of-zero-five",
          "cpp-smart-pointers-move-semantics",
          "cpp-stl-assoc-algorithms-variadics",
        ],
      },
      {
        id: "cpp-tier-2",
        order: 3,
        badge: "L3 · CLASSES, TESTING & PACKAGES",
        title: { bn: "STL `span`/`expected`, Class Basics, `GoogleTest` ও `vcpkg`/`Conan`", en: "STL Views, Expected, Classes, GoogleTest & vcpkg/Conan" },
        subtitle: { bn: "vector invalidation, `std::span`, `std::expected`, `explicit`, `<=>`, Inheritance, `GoogleTest`/`Catch2` ও `vcpkg`/`Conan`।", en: "Contiguous views, value errors, class invariants, operator overloading, unit tests & manifests." },
        books: "cppreference.com (C++20/23) · C++ Core Guidelines · learncpp.com",
        lessonSlugs: [
          "cpp-stl-vector-span-string-view",
          "cpp-errors-optional-expected-exceptions",
          "cpp-classes-operators-testing-vcpkg",
        ],
      },
      {
        id: "cpp-tier-3",
        order: 4,
        badge: "L4 · OOP, NETWORKING & DB",
        title: { bn: "Vtables/Pimpl, `Boost.Asio`, `SQLite`, Hexagonal ও Retry/Idempotency", en: "Vtables/Pimpl, Boost.Asio, SQLite, Hexagonal & Resilience" },
        subtitle: { bn: "Safety models, virtual destructor, Pimpl, `cpp-httplib`, `Boost.Asio`, SQLite WAL, Ports & Adapters এবং Full-Jitter Retry।", en: "Cross-language safety, polymorphism, async networking, parameterized SQLite, Hexagonal & retries." },
        books: "isocpp.github.io/CppCoreGuidelines · cppreference.com",
        lessonSlugs: [
          "memory-safety-models",
          "cpp-oop-vtables-slicing-pimpl",
          "cpp-networking-db-resilience-hexagonal",
        ],
      },
      {
        id: "cpp-tier-4",
        order: 5,
        badge: "L5 · CONCEPTS, CONCURRENCY & DIST",
        title: { bn: "Concepts/Ranges, `jthread`/Atomics, `std::generator`, gRPC ও Rollouts", en: "Concepts, Atomics, std::generator, gRPC & Canary Rollouts" },
        subtitle: { bn: "Concepts, lazy Ranges, `consteval`, `stop_token`, false sharing, C++23 `std::generator`, gRPC/OTel ও Feature Flags।", en: "Generic contracts, RAII threads, memory ordering, lazy generators, gRPC deadlines & canaries." },
        books: "cppreference.com (C++20/23 coroutines) · C++ Core Guidelines",
        lessonSlugs: [
          "cpp-templates-concepts-ranges-constexpr",
          "cpp-concurrency-jthread-atomics-memory-order",
          "cpp-distributed-generator-rollouts",
        ],
      },
      {
        id: "cpp-tier-5",
        order: 6,
        badge: "L6–L7 · C++26, MODULES & SANITIZERS",
        title: { bn: "Modules, Coroutines, Sanitizers ও C++26 (Reflection/Contracts/Exec)", en: "Modules, Coros, Sanitizers & C++26 Trio + C++29" },
        subtitle: { bn: "`import std;`, ASan/UBSan/TSan, C++26 Reflection (`P2996`), Contracts (`P2900`), `std::execution` (`P2300`) ও C++29।", en: "Header-free modules, CI sanitizers, C++26 reflection/contracts/senders lab & C++29 direction." },
        books: "isocpp.org · cppreference.com (C++23/26)",
        lessonSlugs: [
          "cpp-modules-coroutines-sanitizers",
          "cpp-26-reflection-contracts-execution",
        ],
      },
      {
        id: "cpp-tier-6",
        order: 7,
        badge: "L8–L9+ · UB, LOCK-FREE & PROFILING",
        title: { bn: "UB/Arenas/ABI, Lock-Free (ABA), `perf`/`Valgrind`/GBench ও War-Room", en: "UB/ABI, Lock-Free DS, Profiling & Principal ADR/War-Room" },
        subtitle: { bn: "Strict aliasing, `std::bit_cast`, PMR arenas, AoS/SoA, ABI, Lock-Free ABA, `perf`, `Valgrind`, `Google Benchmark` ও ADR।", en: "Optimizers, safe punning, arenas, lock-free reclamation, honest benchmarking & ADRs." },
        books: "isocpp.github.io/CppCoreGuidelines · isocpp.org",
        lessonSlugs: [
          "cpp-ub-allocators-cache-abi-internals",
          "cpp-lockfree-profiling-warroom",
          "cpp-embedded-freestanding-inplace-vector",
          "cpp-pybind11-python-interop",
          "cpp-webassembly-emscripten",
        ],
      },
    ],
    relatedProjectSlugs: ["deadlock-free-worker-pool", "mini-kv-wal-engine"],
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

  // 6. DSA & Algorithms (7-Level Ladder: L0–L1 → L8–L9+)
  {
    slug: "dsa-problem-solving",
    group: "architecture-data",
    level: "Zero → Top 1%",
    accent: "blue",
    title: { bn: "DSA ও অ্যালগরিদম", en: "DSA & Algorithms" },
    shortTitle: "DSA & Algorithms",
    tagline: {
      bn: "Big-O ও ম্যাথ থেকে Arrays/Hashing, Monotonic Stack, Trees/Heaps/Tries, DSU/Dijkstra/MST, DP/Greedy ও Segment Tree/KMP/B-Tree/LSM।",
      en: "From Big-O & math through Hashing/Windows, Monotonic Stacks, Trees/Heaps/Tries, DSU/Dijkstra/MST, DP/Greedy, and Segment Trees/KMP/B-Tree/LSM.",
    },
    description: {
      bn: "roadmap.sh, Princeton Algorithms 4e ও CP-Algorithms-এর সমন্বয়ে ৭-স্তরের সম্পূর্ণ DSA ও Algorithms কোর্স। প্রতিটি লেসনে সহজ বাংলা উপমা, C/Rust/C# কোড, Predict Puzzle, Diagnose-First ফাঁদ, Mid→Staff+ ফলো-আপ প্রশ্ন এবং আমাদের /practice অ্যারেনার ৯০টি লাইভ রানএবল প্রবলেমের সাথে সরাসরি ক্রস-লিংক!",
      en: "A complete 7-level DSA & Algorithms track synthesized from roadmap.sh, Princeton Algorithms 4e, and CP-Algorithms. Pair every deep bilingual chapter (with C/Rust/C# code, prediction traps, and Mid→Staff+ probes) directly with 90 live runnable problems inside /practice.",
    },
    outcomes: [
      {
        bn: "Big-O, Recurrences, Master Theorem, Modular Arithmetic ও Binary Exponentiation দিয়ে কনস্ট্রেইন্ট দেখে সঠিক অ্যাপ্রোচ বাছাই করা।",
        en: "Select optimal approaches directly from constraints using Big-O, recurrences, modular math, and binary exponentiation.",
      },
      {
        bn: "Arrays, Hash Tables, Prefix Sums, Two Pointers, Sliding Windows, Linked Lists, Monotonic Stacks/Deques, Binary Search ও Backtracking মাস্টার করা।",
        en: "Master linear O(n) patterns, overflow-safe binary search on answer spaces, sorting stability, and pruned backtracking.",
      },
      {
        bn: "Trees, BST/AVL/RB, O(n) Heapify, Tries, BFS/DFS, DSU, Kahn Topo Sort, Dijkstra, Bellman-Ford ও Kruskal MST দিয়ে গ্রাফ ও হায়ারার্কি সমাধান।",
        en: "Solve hierarchy and network challenges across balanced trees, heaps, tries, DSU, topological sort, shortest paths, and MST.",
      },
      {
        bn: "0/1 বনাম Unbounded Knapsack DP, LCS/LIS/Edit Distance, Greedy Exchange Proofs, Fenwick/Segment Tree, KMP ও প্রোডাকশন B-Tree/LSM/Consistent Hashing আয়ত্ত করা।",
        en: "Apply DP state design, greedy proofs, BIT/Segment trees, KMP string matching, and production B-Tree/LSM/consistent-hashing structures.",
      },
    ],
    prerequisites: {
      bn: "যেকোনো ১টি ভাষায় লুপ, অ্যারে, ফাংশন এবং মৌলিক রিকার্শন সম্পর্কে ধারণা।",
      en: "Comfort with loops, arrays, functions, and basic recursion in any language.",
    },
    modules: [
      {
        id: "dsa-tier-0",
        order: 1,
        badge: "L0–L1 · COMPLEXITY, MATH & BITS",
        title: {
          bn: "কমপ্লেক্সিটি অ্যানালাইসিস, বেসিক ম্যাথ, বিট ও নাম্বার থিওরি",
          en: "Complexity Analysis, CS Math, Bits & Number Theory",
        },
        subtitle: {
          bn: "Big-O/Omega/Theta, GCD/Sieve, Fast Power, Master Theorem, XOR, Brian Kernighan, Extended GCD, Modular Inverse ও nCr mod p।",
          en: "Asymptotic bounds, GCD/Sieve, recurrences, XOR, bitmasks, Brian Kernighan, Extended Euclid, modular inverse & O(1) nCr.",
        },
        books: "Cracking the Coding Interview (708 pp) · cp-algorithms.com · roadmap.sh",
        lessonSlugs: [
          "problem-solving-big-o",
          "dsa-math-recursion-divide-conquer",
          "dsa-bit-manipulation-number-theory",
        ],
      },
      {
        id: "dsa-tier-1",
        order: 2,
        badge: "L2 · LINEAR & MONOTONIC",
        title: {
          bn: "Arrays, Hashing, Windows, Linked Lists ও Monotonic Stack",
          en: "Arrays, Hashing, Windows, Linked Lists & Monotonic Stack",
        },
        subtitle: {
          bn: "Dynamic arrays, hash collisions/tombstones, Prefix Sum+Map, Two Pointers, Sliding Window, Floyd Cycle, LRU ও Monotonic Stack/Deque।",
          en: "Amortized growth, SipHash, prefix sums, two pointers, sliding windows, dummy heads, LRU & monotonic structures.",
        },
        books: "Cracking the Coding Interview · /practice (90 live problems)",
        lessonSlugs: [
          "dsa-arrays-strings-hashing-windows",
          "dsa-linked-list-stack-monotonic-queue",
        ],
      },
      {
        id: "dsa-tier-2",
        order: 3,
        badge: "L3 · SEARCH, SORT, MATRIX & KADANE",
        title: {
          bn: "Binary Search, Sorting, Backtracking, Kadane, Matrix ও Quickselect",
          en: "Binary Search, Sorting, Backtracking, Kadane, Matrix & Quickselect",
        },
        subtitle: {
          bn: "ওভারফ্লো-সেফ midpoint, Answer Space, Merge/Quick/TimSort, Backtracking, Kadane's (all-negative ও circular), Matrix Rotate/Spiral ও Quickselect।",
          en: "Overflow-safe binary search, sorting stability, backtracking, Kadane's algorithm, matrix rotate/spiral & randomized Quickselect.",
        },
        books: "roadmap.sh/datastructures-and-algorithms · CTCI",
        lessonSlugs: [
          "dsa-binary-search-sorting-backtracking",
          "dsa-matrix-kadane-quickselect",
        ],
      },
      {
        id: "dsa-tier-3",
        order: 4,
        badge: "L4 · TREES, HEAPS, TRIES & LCA",
        title: {
          bn: "Trees, BST, AVL/RB, Heaps, Tries, Tree DP ও LCA (Binary Lifting)",
          en: "Trees, BSTs, Heaps, Tries, Tree DP & LCA (Binary Lifting)",
        },
        subtitle: {
          bn: "Global BST bounds, AVL/Red-Black, O(n) heapify, Trie/Radix, O(log n) Binary Lifting LCA, Tree DP ও Rerooting DP।",
          en: "Ancestor bounds, balanced trees, linear heapify, prefix tries, O(log n) Binary Lifting LCA & 2-pass Rerooting Tree DP.",
        },
        books: "Princeton Algorithms 4e (§2.4, §5.2) · cp-algorithms.com · CTCI",
        lessonSlugs: [
          "dsa-trees-bst-heaps-tries",
          "dsa-tree-dp-lca-binary-lifting",
        ],
      },
      {
        id: "dsa-tier-4",
        order: 5,
        badge: "L5 · GRAPHS, SHORTEST PATHS & TARJAN",
        title: {
          bn: "BFS/DFS, DSU, Topo, Dijkstra, Floyd-Warshall, Bipartite ও Tarjan",
          en: "BFS/DFS, DSU, Topo, Dijkstra, Floyd-Warshall, Bipartite & Tarjan",
        },
        subtitle: {
          bn: "Multi-source BFS, O(α(n)) DSU, Kahn Topo, Lazy Dijkstra, Bellman-Ford, MST, Floyd-Warshall, Bipartite ও Tarjan SCC/Bridges।",
          en: "Traversals, Union-Find, shortest paths, MST, all-pairs Floyd-Warshall, 2-coloring bipartite & Tarjan SCC/Bridges.",
        },
        books: "Princeton Algorithms 4e (§1.5, §4.1–4.4) · cp-algorithms.com",
        lessonSlugs: [
          "graphs-bfs-dfs",
          "dsa-dsu-topo-dijkstra-mst",
          "dsa-floyd-tarjan-bipartite",
        ],
      },
      {
        id: "dsa-tier-5",
        order: 6,
        badge: "L6–L7 · DP, GREEDY & INTERVALS",
        title: {
          bn: "DP (Knapsack, Grid, Interval, Bitmask, Digit), Greedy ও Intervals",
          en: "DP (Knapsack, Grid, Interval, Bitmask, Digit), Greedy & Intervals",
        },
        subtitle: {
          bn: "0/1 বনাম Unbounded Knapsack, LCS/LIS/Edit, Grid DP, Interval DP (len loop), Bitmask TSP, Digit DP (tight), Exchange Proofs ও Sweep Line।",
          en: "Knapsack invariants, Grid/Interval/Bitmask/Digit DP templates, greedy exchange proofs & interval sweep lines.",
        },
        books: "cp-algorithms.com · usaco.guide · roadmap.sh · CTCI",
        lessonSlugs: [
          "dsa-dp-memo-tabulation-knapsack",
          "dsa-dp-grid-interval-bitmask-digit",
          "dsa-greedy-intervals-exchange-proofs",
        ],
      },
      {
        id: "dsa-tier-6",
        order: 7,
        badge: "L8–L9+ · ADVANCED, FLOW & PROBABILISTIC",
        title: {
          bn: "Segment/Fenwick, KMP/Z/Manacher/Aho, Sqrt/Mo's, Flow, Bloom ও Skip List",
          en: "Segment/Fenwick, Strings, Sqrt/Mo's, Max Flow, Bloom, Skip List & Storage",
        },
        subtitle: {
          bn: "Fenwick/Segment Tree, KMP/Z/Manacher/Aho-Corasick, Sqrt/Mo's, Edmonds-Karp Max Flow, Bloom Filter, Skip List, B-Tree/LSM ও Consistent Hashing।",
          en: "Range trees, linear string automata, offline Mo's, residual max flow, Bloom filters, Skip Lists & disk/hash-ring engines.",
        },
        books: "cp-algorithms.com · Wikipedia · Database Internals (590 pp) · DDIA (613 pp)",
        lessonSlugs: [
          "dsa-segment-fenwick-kmp-strings",
          "dsa-adv-strings-range-flow-probabilistic",
          "dsa-heap-sort-priority-internals",
          "dsa-reservoir-sampling-randomized",
          "dsa-computational-geometry-basics",
          "btree-vs-lsm-wal",
          "consistent-hashing-ring",
        ],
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
        lessonSlugs: [
          "ipv4-tcp-tls-handshake",
          "net-dns-internals-dnssec-anycast",
          "net-http3-quic-migration",
          "net-troubleshooting-tcpdump-wireshark",
          "zero-trust-iam-firewall",
        ],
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
      {
        id: "databases-sql-ops",
        order: 4,
        badge: "OPS",
        title: {
          bn: "NoSQL মডেলিং, জিরো-ডাউনটাইম মাইগ্রেশন ও PITR ব্যাকআপ",
          en: "NoSQL Modeling, Migrations & PITR Backups",
        },
        subtitle: {
          bn: "MongoDB বনাম Cassandra, Expand-Contract (Flyway/EF Core), এবং 3-2-1-1-0 রিস্টোর ড্রিল।",
          en: "Document/wide-column modeling, lock-safe schema evolution, and tested disaster recovery.",
        },
        books: "MongoDB Docs · Apache Cassandra Docs · Flyway Docs · PostgreSQL Backup Docs",
        lessonSlugs: [
          "db-nosql-mongodb-cassandra-modeling",
          "db-schema-migrations-flyway-ef",
          "db-backup-restore-pitr-drills",
        ],
      },
    ],
    relatedProjectSlugs: [
      "mini-kv-wal-engine",
      "mvcc-transactional-store",
      "raft-consensus-kv",
    ],
  },

  // 9. Unified Flagship: Systems Thinking, Architecture & Design
  {
    slug: "system-design",
    group: "architecture-data",
    level: "Zero → Top 1%",
    accent: "sky",
    title: {
      bn: "সিস্টেম থিংকিং, আর্কিটেকচার ও ডিস্ট্রিবিউটেড ডিজাইন (ফ্ল্যাগশিপ)",
      en: "Systems Thinking, Architecture & Design (Flagship)",
    },
    shortTitle: "Systems & Architecture",
    tagline: {
      bn: "Mindset → Blueprint → Details: Meadows/Cynefin/Wardley ও C4/ADR/DDD থেকে Raft, Cell-Based স্কেলিং, FinOps ও AI-Native সিস্টেম ডিজাইন।",
      en: "Mindset → Blueprint → Details: from Meadows, Cynefin & Wardley to C4/ADR/DDD, Raft, Cell-Based scale, FinOps & 2027 AI systems.",
    },
    description: {
      bn: "আগের ৩টি আলাদা ট্র্যাক (Systems Thinking, System Architecture ও System Design) একত্র করে তৈরি ৭-স্তরের একক ফ্ল্যাগশিপ কোর্স। L0–L1-এ ডোনেলা মিডোস, Gall's Law, Cynefin, Conway ও Wardley Mapping; L2-এ C4 Model, ADR, Quanta, Fitness Functions ও DDD; এবং L3–L9+-এ Traffic, Storage, Consistency/Raft, Saga/Outbox, Cell-Based Shuffle Sharding, FinOps, Blameless Postmortems ও ২০২৭ AI-Native সিস্টেম ডিজাইন শেখানো হয়েছে।",
      en: "One unified 7-level flagship course merging Systems Thinking (the Mindset), System Architecture (the Blueprint), and Distributed System Design (the Details) with zero duplicate lessons. Progress from Meadows' leverage points, Cynefin, Wardley Mapping, C4, ADRs, Fitness Functions, and DDD through storage internals, Raft consensus, Cell-Based Shuffle Sharding, FinOps unit economics, blameless postmortems, and 2027 AI-native architectures.",
    },
    outcomes: [
      {
        bn: "Meadows Leverage Points, Gall's Law, Cynefin, Conway's Law ও Wardley Mapping দিয়ে মূল সিস্টেমিক বটলনেক শনাক্ত করা।",
        en: "Diagnose systemic bottlenecks using Meadows' leverage points, Gall's Law, Cynefin, Conway's Law, and Wardley Mapping.",
      },
      {
        bn: "C4 Model (L1–L4), Git-ভিত্তিক ADR, Architectural Quanta, Connascence, DDD ও CI Fitness Functions দিয়ে পরিবর্তনযোগ্য ব্লুপ্রিন্ট বানানো।",
        en: "Keep architecture evolvable with C4 diagrams, ADRs, Architectural Quanta, Connascence, DDD, and automated CI fitness functions.",
      },
      {
        bn: "ল্যাটেন্সি/P99, ক্যাশিং, B-Tree/LSM, Consistent Hashing, Rate Limiting, Raft কনসেনসাস, Saga ও Outbox দিয়ে হাই-স্কেল ও ফল্ট-টলারেন্ট সিস্টেম ডিজাইন করা।",
        en: "Engineer fault-tolerant scale across caching, B-Tree/LSM engines, consistent hashing, rate limiting, Raft quorums, Sagas, and Outbox.",
      },
      {
        bn: "Strangler Fig, Cell-Based Shuffle Sharding, FinOps (Cross-AZ/NAT/unit economics), Blameless Postmortem ও LLM Gateway/Token Budget ডিজাইন করা।",
        en: "Bound blast radius via Strangler Fig & Cell-Based Shuffle Sharding while mastering FinOps, blameless postmortems, and AI gateway economics.",
      },
    ],
    prerequisites: {
      bn: "ব্যাকএন্ড API, ডেটাবেস ও নেটওয়ার্কিংয়ের প্রাথমিক অভিজ্ঞতা (L0–L1 মডিউল থেকে ধীরে ধীরে শুরু করা যাবে)।",
      en: "Basic familiarity with APIs, databases, and networking (starts cleanly from L0–L1 Systems Thinking).",
    },
    modules: [
      {
        id: "system-design-tier-0",
        order: 1,
        badge: "L0–L1 · MINDSET",
        title: {
          bn: "সিস্টেম থিংকিং: Leverage, Cynefin, Wardley ও Simplicity",
          en: "Systems Thinking: Leverage, Cynefin, Wardley & Simplicity",
        },
        subtitle: {
          bn: "ফিডব্যাক লুপ, Meadows ১২ লিভারেজ পয়েন্ট, Gall's Law, Cynefin, Conway's Law, Wardley Mapping, Code Simplicity ও ৪-ধাপের ডিজাইন ফ্রেমওয়ার্ক।",
          en: "Feedback loops, Meadows' leverage points, Gall's Law, Cynefin, Conway's Law, Wardley Mapping, Code Simplicity & the 4-step design framework.",
        },
        books: "Code Simplicity (90 pp) · Asking the Right Questions (226 pp) · martinfowler.com",
        lessonSlugs: [
          "systems-thinking-leverage-cynefin-wardley",
          "system-thinking-tradeoffs",
          "code-simplicity-design-laws",
          "sysdesign-interview-framework-tradeoffs",
        ],
      },
      {
        id: "system-design-tier-1",
        order: 2,
        badge: "L2 · BLUEPRINT",
        title: {
          bn: "আর্কিটেকচার ব্লুপ্রিন্ট: C4, ADR, Fitness Functions ও DDD",
          en: "Architecture Blueprint: C4, ADRs, Fitness Functions & DDD",
        },
        subtitle: {
          bn: "C4 Model (L1–L4), Git ADR, Architectural Quanta, Connascence, CI Fitness Functions, SOLID/Clean, DDD Tactical/Strategic ও DI লাইফটাইম।",
          en: "C4 Model, Git ADRs, Architectural Quanta, Connascence, CI Fitness Functions, SOLID/Clean, DDD Tactical/Strategic & DI lifetimes.",
        },
        books: "Domain-Driven Design (359 pp) · c4model.com · adr.github.io · martinfowler.com",
        lessonSlugs: [
          "arch-c4-adr-quanta-fitness-functions",
          "system-architecture-solid-ddd",
          "ddd-tactical-entities-aggregates",
          "ddd-strategic-bounded-contexts",
          "dotnet-aspnetcore-di",
        ],
      },
      {
        id: "system-design-tier-2",
        order: 3,
        badge: "L3 · CORE SCALE",
        title: {
          bn: "কোর ট্রাফিক, প্রোটোকল, API ও Real-Time সিস্টেম",
          en: "Core Traffic, Protocols, APIs & Real-Time",
        },
        subtitle: {
          bn: "Little's Law, P99, L4/L7 LB, Zero-to-Millions, TCP/TLS, REST/gRPC/GraphQL, OAuth2/OIDC এবং Polling/SSE/WebSockets/WebRTC।",
          en: "Little's Law, P99, L4/L7 LB, Zero-to-Millions, TCP/TLS, REST/gRPC/GraphQL, OAuth2/OIDC & real-time transports.",
        },
        books: "System Design Interview 2e (269 pp) · AlgoMaster · roadmap.sh",
        lessonSlugs: [
          "sysdesign-core-metrics-lb-ha",
          "sysdesign-scale-zero-to-millions",
          "ipv4-tcp-tls-handshake",
          "backend-rest-grpc-graphql",
          "backend-oauth2-oidc-jwt-sessions",
          "sysdesign-realtime-polling-sse-ws-webrtc",
        ],
      },
      {
        id: "system-design-tier-3",
        order: 4,
        badge: "L4 · DATA & EDGES",
        title: {
          bn: "স্টোরেজ ইঞ্জিন, ক্যাশিং, Rate Limiter ও Async Queues",
          en: "Storage Engines, Caching, Rate Limiting & Async Queues",
        },
        subtitle: {
          bn: "DB মডেল ও CDN/S3, Redis Stampede ডিফেন্স, B-Tree বনাম LSM/WAL, Consistent Hashing, PG ইনডেক্স, Rate Limiter এবং Kafka/RabbitMQ।",
          en: "8 DB models & S3/CDN, Redis stampede defense, B-Tree vs LSM/WAL, Consistent Hashing, PG indexes, Rate Limiter & Kafka/RabbitMQ.",
        },
        books: "DDIA (613 pp) · Database Internals (590 pp) · stripe.com/blog · cloudflare",
        lessonSlugs: [
          "sysdesign-specialized-dbs-storage-cdn",
          "backend-redis-caching-stampede",
          "btree-vs-lsm-wal",
          "consistent-hashing-ring",
          "pg-indexes-gin-gist-brin-skipscan",
          "api-rate-limiter",
          "sysdesign-async-queues-kafka-rabbitmq",
        ],
      },
      {
        id: "system-design-tier-4",
        order: 5,
        badge: "L5 · HARD PARTS",
        title: {
          bn: "ডিস্ট্রিবিউটেড রিলায়েবিলিটি, কনটেনশন ও Zero Trust",
          en: "Distributed Reliability, Contention & Zero Trust",
        },
        subtitle: {
          bn: "Deadlock/Event-Loop, Microservices/CQRS/Resilience, Faults/Clocks, Raft Consensus, 2PC বনাম Saga/Outbox এবং Zero Trust বাউন্ডারি।",
          en: "Deadlocks/event loops, Microservices/CQRS/resilience, faults & clocks, Raft consensus, Saga/Outbox & Zero Trust boundaries.",
        },
        books: "DDIA Ch. 7–9 · microservices.io · AWS Builders' Library",
        lessonSlugs: [
          "locks-deadlock-event-loop",
          "sysdesign-architecture-microservices-patterns",
          "ddia-distributed-faults-clocks",
          "ddia-consistency-consensus-raft",
          "sysdesign-distributed-tx-saga-outbox",
          "zero-trust-iam-firewall",
        ],
      },
      {
        id: "system-design-tier-5",
        order: 6,
        badge: "L6–L7 · SCALE & EVOLUTION",
        title: {
          bn: "মাইগ্রেশন, Cell-Based Shuffle Sharding, Data Scale ও Prod Ops",
          en: "Migration, Cells, Shuffle Sharding, Data Scale & Ops",
        },
        subtitle: {
          bn: "Strangler Fig, AWS Cell-Based & Shuffle Sharding, Retry Jitter/Netflix Shedding, H3/Bloom/HLL, CDC/Lakehouse, Canary, K8s ও OpenTelemetry।",
          en: "Strangler Fig, AWS cells & shuffle sharding, jitter & load shedding, H3/Bloom/HLL, CDC/Lakehouse, canary deploys, K8s & OTel.",
        },
        books: "AWS Cell-Based Guide · Netflix TechBlog · OpenTelemetry · DDIA Ch. 10–12",
        lessonSlugs: [
          "arch-strangler-cells-shuffle-sharding",
          "sysdesign-geospatial-probabilistic-lakehouse",
          "ddia-batch-stream-processing",
          "sysdesign-deployment-strategies-prod",
          "devops-kubernetes-pods-gateway-pss",
          "backend-opentelemetry-structured-logs",
        ],
      },
      {
        id: "system-design-tier-6",
        order: 7,
        badge: "L8–L9+ · PRINCIPAL",
        title: {
          bn: "রিয়েল কেস স্টাডি, FinOps, Postmortems ও ২০২৭ AI সিস্টেম",
          en: "Case Studies, FinOps, Postmortems & 2027 AI Systems",
        },
        subtitle: {
          bn: "KV/Snowflake/URL, Feed/Chat/Drive, Uber/YouTube/Notification/Ticketmaster এবং FinOps, Google SRE Blameless Postmortems ও AI Gateway অর্থনীতি।",
          en: "KV/Snowflake/URL, Feed/Chat/Drive, Uber/YouTube/Notify/Booking plus FinOps unit economics, blameless postmortems & AI gateways.",
        },
        books: "Google SRE Book · FinOps Foundation · Uber H3 · System Design Interview 2e",
        lessonSlugs: [
          "sysdesign-kv-store-unique-id-url",
          "sysdesign-feed-chat-drive-patterns",
          "sysdesign-cases-uber-youtube-notify-booking",
          "sysdesign-finops-postmortems-ai-2027",
        ],
      },
      {
        id: "system-design-tier-7",
        order: 8,
        badge: "L8–L9+",
        title: {
          bn: "অ্যাডভান্সড প্যাটার্ন: AI/LLM Serving, LLD, Mesh, Resilience ও Payments",
          en: "Advanced Patterns: AI Serving, LLD, Mesh, Resilience & Payments",
        },
        subtitle: {
          bn: "LLM Serving/RAG, LLD প্যাটার্ন, Istio Ambient Mesh, Search, Idempotency/Jitter, Rate Limiter ভ্যারিয়েন্ট, Redlock, Multi-Region, HLS/DASH ও Chaos + Payment Ledger।",
          en: "Production deep dives closing every Staff+ system design gap across AI, LLD, mesh, resilience, streaming, and ledgers.",
        },
        books: "Stripe Blog · AWS Builders' Library · Istio Ambient Docs · RFC 8216 · vLLM Docs · principlesofchaos.org",
        lessonSlugs: [
          "sysdesign-ai-ml-llm-rag-serving",
          "sysdesign-lld-oop-design-patterns",
          "sysdesign-service-discovery-mesh",
          "sysdesign-search-inverted-index",
          "sysdesign-idempotency-retry-backoff",
          "sysdesign-rate-limiter-variants",
          "sysdesign-distributed-locks-redlock",
          "sysdesign-multi-region-geo-routing",
          "sysdesign-video-streaming-hls-dash",
          "sysdesign-chaos-payment-ledger",
        ],
      },
    ],
    relatedProjectSlugs: [
      "gateway-rate-limiter",
      "event-driven-order-ddd",
      "deadlock-free-worker-pool",
      "mini-kv-wal-engine",
      "raft-consensus-kv",
      "mvcc-transactional-store",
      "zero-trust-reverse-proxy",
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
          "sec-threat-modeling-stride",
          "sec-pentesting-methodology-labs",
          "sec-secure-coding-cloud-iam",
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
  ...CATALOG_BLUEPRINT_COURSES,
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
  plannedLessonCount: number;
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

  const plannedLessonCount = course.modules.reduce(
    (sum, m) => sum + (m.plannedLessons?.length ?? 0),
    0,
  );
  const totalMinutes =
    lessons.reduce((sum, l) => sum + l.readMinutes, 0) + plannedLessonCount * 15;
  const visualizerCount = new Set(lessons.map((l) => l.visualizerId)).size;
  const quizCount = lessons.reduce((sum, l) => sum + l.quiz.length, 0);
  const deepCount = lessons.filter((l) => Boolean(l.deepChapter)).length;

  return {
    moduleCount: course.modules.length,
    lessonCount: lessons.length,
    plannedLessonCount,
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

export { formatCourseDuration } from "@/lib/format";
