import type { PlannedTopicCard } from "@/types/content";
import type { CSharpTierMeta } from "./csharpSyllabus";

export type CurriculumTierMeta = CSharpTierMeta;

export const C_TIERS: CurriculumTierMeta[] = [
  {
    tier: 0,
    badge: "L0–L1 · ZERO",
    title: {
      bn: "একদম শুরু: GCC/Clang সেটআপ, C23 ফ্ল্যাগ ও C বেসিক",
      en: "Zero / Absolute Beginner: Setup & C Basics",
    },
    subtitle: {
      bn: "প্রথম দিন থেকে শুরু — কম্পাইলার পাইপলাইন (GCC 15 `-std=gnu23`), ডেটা টাইপ, ইমপ্লিসিট কনভার্শন, কন্ট্রোল ফ্লো, ফাংশন ও অ্যারে।",
      en: "Start from zero — GCC/Clang compilation pipeline, types & conversions, operators, control flow, functions, and arrays.",
    },
    books: "Beej's Guide to C (332 pp, local vault) · GCC Manual · W3Schools C",
  },
  {
    tier: 1,
    badge: "L2 · FOUNDATION",
    title: {
      bn: "কোর C: পয়েন্টার, স্ট্রিং, Struct প্যাডিং ও ফাইল I/O",
      en: "Core Foundation: Pointers, Strings, Structs & File I/O",
    },
    subtitle: {
      bn: "বাইট ও অ্যাড্রেস, পয়েন্টার অ্যারিথমেটিক, NUL-টার্মিনেটেড স্ট্রিং, Struct প্যাডিং, `FILE*`, CLI আর্গুমেন্ট ও ফাংশন পয়েন্টার।",
      en: "Bytes & addresses, pointer arithmetic, NUL-terminated strings, struct padding, file I/O, CLI args, and function pointers.",
    },
    books: "Beej's Guide to C (local vault) · K. N. King (Ch. 11–17, 22) · Modern C 3e",
  },
  {
    tier: 2,
    badge: "L3 · BUILDER / JUNIOR",
    title: {
      bn: "মেমোরি কন্ট্রোল, মডিউল, প্রিপ্রসেসর ও ISO C23",
      en: "Builder / Junior: Memory Control, Modules & ISO C23",
    },
    subtitle: {
      bn: "স্ট্যাক বনাম হিপ (`malloc`/`free`), মেমোরি সেফটি, হেডার ও লিংকার, ম্যাক্রো/`_Generic`, `restrict`, FAM, Make/CMake ও **ISO C23** (`nullptr`, `#embed`, `ckd_add`)।",
      en: "Heap ownership, safety models, headers & linking, macros/`_Generic`, qualifiers, FAMs, Make/CMake, and **ISO C23** features.",
    },
    books: "Beej's Guide to C · ISO C23 (GCC 14/15) · Modern C 3e (Jens Gustedt)",
  },
  {
    tier: 3,
    badge: "L4 · PRACTICAL / MID",
    title: {
      bn: "কোর POSIX: Virtual Memory, ফাইল, `fork`/`exec` ও `stdio`",
      en: "Practical / Mid: POSIX Files, Processes & `stdio`",
    },
    subtitle: {
      bn: "ভার্চুয়াল মেমোরি, POSIX ফাইল ডেসক্রিপ্টর, `fork`/`exec`/`sigaction`, `errno` স্ট্যান্ডার্ডস, `stat`/TOCTOU, `stdio` বাফারিং ও সেশন।",
      en: "Virtual memory, file descriptors, process control & signals, POSIX limits/`errno`, `stat`/TOCTOU, `stdio` buffering, and sessions.",
    },
    books: "APUE 3e (1034 pp, local vault) · OSTEP (local vault) · Linux man7.org",
  },
  {
    tier: 4,
    badge: "L5 · PRODUCTION / SENIOR",
    title: {
      bn: "কনকারেন্সি, IPC, `epoll` ও POSIX.1-2024 সেফটি",
      en: "Production / Senior: Concurrency, `epoll` & POSIX.1-2024",
    },
    subtitle: {
      bn: "Race conditions, IPC/`mmap`, সকেট ও edge-triggered `epoll`, `pthreads`/C11 atomics, এবং **POSIX.1-2024** (`pipe2`, `dup3`, `SOCK_CLOEXEC`, `reallocarray`, `strlcpy`)।",
      en: "Data races, IPC/`mmap`, sockets & edge-triggered `epoll`, `pthreads`/C11 atomics, and **POSIX.1-2024** safe APIs.",
    },
    books: "POSIX.1-2024 (Issue 8) · Linux man7.org · OSTEP Threads (local vault)",
  },
  {
    tier: 5,
    badge: "L6–L7 · SCALE / STAFF",
    title: {
      bn: "APUE সিস্টেমস আর্কিটেকচার: ডেমন, লকিং, PTY ও DB ক্যাপস্টোন",
      en: "Scale / Staff: APUE Daemons, Locking, IPC & DB Capstone",
    },
    subtitle: {
      bn: "ডেমন ও `syslog`, Advanced I/O মাল্টিপ্লেক্সিং ও রেকর্ড লকিং, Unix Domain Socket FD-passing, টার্মিনাল/PTY এবং ফাইল-বেসড DB লাইব্রেরি ক্যাপস্টোন।",
      en: "Daemons & `syslog`, I/O multiplexing & record locking, UDS FD-passing, terminals/PTYs, and the APUE DB library capstone.",
    },
    books: "APUE 3e (Stevens & Rago, local vault) · Donovan (local vault) · Brendan Gregg",
  },
  {
    tier: 6,
    badge: "L8–L9+ · PRINCIPAL / FELLOW",
    title: {
      bn: "স্যানিটাইজার, UB, স্ট্রিক্ট অ্যালায়াসিং, ABI ও ওয়ার-রুম ডিবাগিং",
      en: "Principal / Fellow: Sanitizers, UB, ABI & War-Room Debugging",
    },
    subtitle: {
      bn: "ASan/UBSan/TSan/Valgrind, GDB/LLDB ও `-fanalyzer`, স্ট্রিক্ট অ্যালায়াসিং ও অ্যালাইনমেন্ট, System V ABI/`libffi` এবং বাস্তব C/POSIX ওয়ার-রুম আউটেজ ট্রায়াজ (`strace`, `perf`, Flame Graphs)।",
      en: "ASan/UBSan/TSan/Valgrind, GDB/LLDB & `-fanalyzer`, strict aliasing & alignment, System V ABI/`libffi`, and war-room outage triage.",
    },
    books: "Clang Sanitizers · Brendan Gregg (perf / Flame Graphs) · Julia Evans (strace / gdb)",
  },
];

export const C_PLANNED_ITEMS: PlannedTopicCard[] = [];

export const C_LEGACY_TIER_MAP: Record<string, 0 | 1 | 2 | 3 | 4 | 5 | 6> = {
  "bytes-and-addresses": 1,
  "pointers-and-references": 1,
  "stack-vs-heap": 2,
  "memory-safety-models": 2,
  "virtual-memory-address-space": 3,
  "threads-and-race-conditions": 4,
};

export const RUST_TIERS: CurriculumTierMeta[] = [
  {
    tier: 0,
    badge: "L0–L1 · ZERO",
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
    badge: "L2 · FOUNDATION",
    title: {
      bn: "কোর Rust: Struct, Enum, UTF-8 Collection, Error ও Testing",
      en: "Core Foundation: Structs, Enums, Collections, Errors & Testing",
    },
    subtitle: {
      bn: "বোরোয়িং ও স্লাইস, Struct/Enum/Pattern Matching, UTF-8 `String`/`Vec`/`HashMap`, `Result`/`?`, মডিউল ও TDD CLI।",
      en: "Borrowing, stack vs heap, structs/enums/match, UTF-8 collections, `Result`/`Option` error handling, crates, and TDD CLI apps.",
    },
    books: "The Rust Book (Ch. 4–12) · BurntSushi Error Handling",
  },
  {
    tier: 2,
    badge: "L3 · BUILDER / JUNIOR",
    title: {
      bn: "Generics, Traits, Lifetimes, API ডিজাইন ও Rust 2024 Edition",
      en: "Builder / Junior: Traits, Lifetimes, Idiomatic APIs & Rust 2024",
    },
    subtitle: {
      bn: "মেমোরি সেফটি তুলনা, মনমরফাইজেশন, `dyn Trait`, লাইফটাইম, ক্লোজার/ইটারেটর, টাইপস্টেট API ও **Rust 2024** (`unsafe extern`, `use<..>`, `let` chains)।",
      en: "Monomorphization, trait objects, lifetimes, closures/iterators, typestate APIs, and **Rust 2024 Edition** (`unsafe extern`, `use<..>`, `let` chains).",
    },
    books: "Rust 2024 Edition Guide · Rust for Rustaceans · BurntSushi",
  },
  {
    tier: 3,
    badge: "L4 · PRACTICAL / MID",
    title: {
      bn: "Smart Pointers, থ্রেড কনকারেন্সি ও `axum`/`sqlx` ব্যাকএন্ড",
      en: "Practical / Mid: Smart Pointers, Concurrency & `axum`/`sqlx`",
    },
    subtitle: {
      bn: "`Box`/`Rc`/`RefCell`/`Weak`, `Arc<Mutex<T>>` ও `Send`/`Sync`, ডেডলক প্রতিরোধ এবং `axum`/`sqlx`/`tracing` প্রোডাকশন API।",
      en: "Smart pointers & `Weak` cycles, `Arc<Mutex<T>>`, `Send`/`Sync`, deadlocks, and `axum`/`sqlx`/`tracing` backends.",
    },
    books: "The Rust Book (Ch. 15–16) · Zero To Production In Rust · OSTEP (local vault)",
  },
  {
    tier: 4,
    badge: "L5 · PRODUCTION / SENIOR",
    title: {
      bn: "Async Tokio, `Pin`/`Unpin`, Cancel Safety ও প্রোডাকশন হার্ডেনিং",
      en: "Production / Senior: Async Tokio, `Pin`/`Unpin` & Cancel Safety",
    },
    subtitle: {
      bn: "Tokio executor, `Pin`/`Unpin`, `tokio::select!` cancellation safety, `MutexGuard`-across-`.await`, স্টোরেজ ইঞ্জিন (`LSM`/`WAL`) ও Docker হার্ডেনিং।",
      en: "Tokio runtime, `Pin`/`Unpin`, `select!` cancel safety, `Mutex` across `.await`, storage engines, and container hardening.",
    },
    books: "Tokio Docs · fasterthanlime (Pin & Futures) · Database Internals / DDIA (local vault)",
  },
  {
    tier: 5,
    badge: "L6–L7 · SCALE / STAFF",
    title: {
      bn: "Macros, C FFI, `no_std` ও টপ-১% পারফরম্যান্স",
      en: "Scale / Staff: Macros, FFI, `no_std` & Performance",
    },
    subtitle: {
      bn: "Declarative (`macro_rules!`) ও Procedural macros, Rust 2024 `unsafe extern` FFI, `no_std` এবং Rust Performance Book টিউনিং।",
      en: "Declarative & procedural macros, Rust 2024 `unsafe extern` FFI, `no_std`, and profiling with the Rust Performance Book.",
    },
    books: "Little Book of Rust Macros · Embedded Rust Book · Rust Performance Book",
  },
  {
    tier: 6,
    badge: "L8–L9+ · PRINCIPAL / FELLOW",
    title: {
      bn: "Unsafe সাউন্ডনেস, Miri (Stacked/Tree Borrows), Atomics ও ওয়ার-রুম",
      en: "Principal / Fellow: Unsafe, Miri, Layout, Atomics & War-Room",
    },
    subtitle: {
      bn: "Unsafe soundness ও Miri (`-Zmiri-tree-borrows`), `#[repr(C)]`/`MaybeUninit`, Variance/HRTB, Atomics (`Vec`/`Arc`) ও বাস্তব প্রোডাকশন ওয়ার-রুম।",
      en: "Unsafe soundness & Miri (Stacked/Tree Borrows), `MaybeUninit`, variance/HRTBs, atomics, and production soundness war-room.",
    },
    books: "The Rustonomicon · Miri / Unsafe Code Guidelines · fasterthanlime",
  },
];

export const RUST_PLANNED_ITEMS: PlannedTopicCard[] = [];

export const RUST_LEGACY_TIER_MAP: Record<string, 0 | 1 | 2 | 3 | 4 | 5 | 6> = {
  "pointers-and-references": 1,
  "stack-vs-heap": 1,
  "memory-safety-models": 2,
  "threads-and-race-conditions": 3,
  "locks-deadlock-event-loop": 3,
  "btree-vs-lsm-wal": 4,
};
