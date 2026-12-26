import type { PlannedTopicCard } from "@/types/content";
import type { CSharpTierMeta } from "./csharpSyllabus";

export type CurriculumTierMeta = CSharpTierMeta;

export const C_TIERS: CurriculumTierMeta[] = [
  {
    tier: 0,
    badge: "TIER 0 · ZERO",
    title: {
      bn: "একদম শুরু: GCC/Clang সেটআপ ও C বেসিক",
      en: "Zero / Absolute Beginner: Setup & C Basics",
    },
    subtitle: {
      bn: "প্রথম দিন থেকে শুরু — কম্পাইলার পাইপলাইন, ডেটা টাইপ, ইমপ্লিসিট কনভার্শন, কন্ট্রোল ফ্লো, ফাংশন ও অ্যারে।",
      en: "Start from zero — GCC/Clang compilation pipeline, types & conversions, operators, control flow, functions, and arrays.",
    },
    books: "W3Schools C · Beej's Guide to C · K. N. King (C Programming: A Modern Approach, 2e)",
  },
  {
    tier: 1,
    badge: "TIER 1 · CORE C",
    title: {
      bn: "কোর C: পয়েন্টার, স্ট্রিং, Struct ও ফাইল I/O",
      en: "Core C: Pointers, Strings, Structs & File I/O",
    },
    subtitle: {
      bn: "বাইট ও অ্যাড্রেস, পয়েন্টার অ্যারিথমেটিক, NUL-টার্মিনেটেড স্ট্রিং, Struct প্যাডিং, `FILE*`, CLI আর্গুমেন্ট ও ফাংশন পয়েন্টার।",
      en: "Bytes & addresses, pointer arithmetic, NUL-terminated strings, struct padding, file I/O, CLI args, and function pointers.",
    },
    books: "Beej's Guide to C · K. N. King (Ch. 11–17, 22) · Modern C 3e (Jens Gustedt)",
  },
  {
    tier: 2,
    badge: "TIER 2 · MEMORY & MODULES",
    title: {
      bn: "মেমোরি ম্যানেজমেন্ট, মাল্টি-ফাইল প্রজেক্ট ও প্রিপ্রসেসর",
      en: "Memory Control, Multi-File Projects & Preprocessor",
    },
    subtitle: {
      bn: "স্ট্যাক বনাম হিপ (`malloc`/`free`), মেমোরি সেফটি, হেডার ও লিংকার, ম্যাক্রো/`_Generic`, কোয়ালিফায়ার ও `Make`/`CMake`।",
      en: "Heap ownership, safety trade-offs, headers & linking, preprocessor & `_Generic`, qualifiers, FAMs, and Make/CMake.",
    },
    books: "K. N. King · Modern C 3e (Jens Gustedt) · Beej's Guide to C",
  },
  {
    tier: 3,
    badge: "TIER 3 · POSIX SYSTEMS",
    title: {
      bn: "POSIX সিস্টেম প্রোগ্রামিং, নেটওয়ার্কিং ও কনকারেন্সি",
      en: "POSIX Systems Programming, Networking & Concurrency",
    },
    subtitle: {
      bn: "ভার্চুয়াল মেমোরি, POSIX ফাইল ডেসক্রিপ্টর, `fork`/`exec`/`sigaction`, IPC/`mmap`, সকেট ও `epoll`, `pthreads` ও `<stdatomic.h>`।",
      en: "Virtual memory, file descriptors, process control & signals, IPC/`mmap`, sockets & `epoll`, `pthreads`, and C11 atomics.",
    },
    books: "APUE 3e (Stevens & Rago) · TLPI (Michael Kerrisk) · Modern C 3e",
  },
  {
    tier: 4,
    badge: "TIER 4 · TOP 1%",
    title: {
      bn: "টপ ১% C: স্যানিটাইজার, স্ট্রিক্ট অ্যালায়াসিং, ABI ও পারফরম্যান্স",
      en: "Top 1% C: Sanitizers, Strict Aliasing, ABI & Performance",
    },
    subtitle: {
      bn: "ASan/UBSan/TSan ও Valgrind, GDB/LLDB ও `-fanalyzer`, ইফেক্টিভ টাইপ ও অ্যালাইনমেন্ট, C ABI ও `libffi`।",
      en: "GCC/Clang Sanitizers & Valgrind, GDB/LLDB & static analysis, strict aliasing & alignment, and C ABI / `libffi`.",
    },
    books: "Modern C 3e · GCC/Clang Sanitizers · Valgrind · libffi & System V ABI",
  },
];

export const C_PLANNED_ITEMS: PlannedTopicCard[] = [];

export const C_LEGACY_TIER_MAP: Record<string, 0 | 1 | 2 | 3 | 4> = {
  "bytes-and-addresses": 1,
  "pointers-and-references": 1,
  "stack-vs-heap": 2,
  "memory-safety-models": 2,
  "virtual-memory-address-space": 3,
  "threads-and-race-conditions": 3,
};

export const RUST_TIERS: CurriculumTierMeta[] = [
  {
    tier: 0,
    badge: "TIER 0 · ZERO",
    title: {
      bn: "একদম শুরু: Cargo সেটআপ, সিনট্যাক্স ও Ownership ভিত্তি",
      en: "Zero / Absolute Beginner: Cargo, Basics & Ownership",
    },
    subtitle: {
      bn: "`rustup` ও `cargo` ওয়ার্কফ্লো, ইমিউটেবল ভ্যারিয়েবল, টাইপ, এক্সপ্রেশন-ভিত্তিক কন্ট্রোল ফ্লো ও Move সিম্যান্টিকস।",
      en: "Start with `rustup` and `cargo`, immutability, scalar/compound types, expression-based control flow, and ownership/move.",
    },
    books: "The Rust Book (Ch. 1–4) · Rust by Example",
  },
  {
    tier: 1,
    badge: "TIER 1 · CORE RUST",
    title: {
      bn: "কোর Rust: Struct, Enum, Collection, Error ও Testing",
      en: "Core Rust: Structs, Enums, Collections, Errors & Testing",
    },
    subtitle: {
      bn: "বোরোয়িং ও স্লাইস, Struct/Enum/Pattern Matching, UTF-8 `String`/`Vec`/`HashMap`, `Result`/`?`, মডিউল ও TDD CLI।",
      en: "Borrowing, stack vs heap, structs/enums/match, UTF-8 collections, `Result`/`Option` error handling, crates, and TDD CLI apps.",
    },
    books: "The Rust Book (Ch. 4–12)",
  },
  {
    tier: 2,
    badge: "TIER 2 · ABSTRACTIONS",
    title: {
      bn: "Generics, Traits, Lifetimes, Iterators ও API ডিজাইন",
      en: "Generics, Traits, Lifetimes, Iterators & Idiomatic APIs",
    },
    subtitle: {
      bn: "মেমোরি সেফটি তুলনা, জিরো-কস্ট মনমরফাইজেশন, `dyn Trait`, লাইফটাইম প্যারামিটার, ক্লোজার/ইটারেটর ও টাইপস্টেট API।",
      en: "Monomorphization, trait bounds & trait objects, lifetime elision, `Fn`/`Iterator` pipelines, and idiomatic Newtype/Typestate APIs.",
    },
    books: "The Rust Book (Ch. 10, 13) · Rust for Rustaceans (Jon Gjengset)",
  },
  {
    tier: 3,
    badge: "TIER 3 · SYSTEMS & WEB",
    title: {
      bn: "Smart Pointers, কনকারেন্সি, Async Tokio ও প্রোডাকশন Web",
      en: "Smart Pointers, Concurrency, Async Tokio & Production Web",
    },
    subtitle: {
      bn: "`Box`/`Rc`/`RefCell`, `Arc<Mutex<T>>` ও `Send`/`Sync`, Async Tokio, `axum`/`sqlx`/`tracing`, স্টোরেজ ইঞ্জিন ও হার্ডেনিং।",
      en: "Smart pointers, fearless concurrency, Async Rust & Tokio, `axum`/`actix-web` + `sqlx` + `tracing`, storage engines, and Docker hardening.",
    },
    books: "The Rust Book (Ch. 15–17) · Tokio Tutorial · Axum · Zero To Production In Rust",
  },
  {
    tier: 4,
    badge: "TIER 4 · TOP 1%",
    title: {
      bn: "টপ ১% Rust: Unsafe, Rustonomicon, Atomics, Macros ও Perf",
      en: "Top 1% Rust: Unsafe, Rustonomicon, Atomics, FFI & Perf",
    },
    subtitle: {
      bn: "Unsafe ও Miri, ডেটা লেআউট ও `MaybeUninit`, Variance/HRTB, অ্যাটমিক্স দিয়ে `Vec`/`Arc`, ম্যাক্রো, FFI ও পারফরম্যান্স টিউনিং।",
      en: "Unsafe soundness & Miri, `#[repr(C)]`/DSTs/`PhantomData`, variance & HRTBs, atomics, proc macros, FFI/`no_std`, and Rust Perf Book.",
    },
    books: "The Rustonomicon · Rust for Rustaceans · Rust Performance Book",
  },
];

export const RUST_PLANNED_ITEMS: PlannedTopicCard[] = [];

export const RUST_LEGACY_TIER_MAP: Record<string, 0 | 1 | 2 | 3 | 4> = {
  "pointers-and-references": 1,
  "stack-vs-heap": 1,
  "memory-safety-models": 2,
  "threads-and-race-conditions": 3,
  "locks-deadlock-event-loop": 3,
  "btree-vs-lsm-wal": 3,
};
