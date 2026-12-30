import type { BiText, LessonData, ReadingRef } from "@/types/content";

interface RustLessonEnrichment {
  tierOverride?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  interviewProbe: {
    title: BiText;
    body: BiText;
  };
  variationTwists: { title: BiText; prompt: BiText }[];
  extraRefs?: ReadingRef[];
}

const REF_RUST_2024: ReadingRef = {
  title: "Rust 2024 Edition Guide",
  author: "The Rust Project",
  section: { bn: "`unsafe extern`, `env::set_var` unsafe, RPIT `use<..>`, `let` chains", en: "Official Rust 2024 edition guide" },
  isFree: true,
  url: "https://doc.rust-lang.org/edition-guide/rust-2024/index.html",
};

const REF_PIN_FTL: ReadingRef = {
  title: "Pin and suffering",
  author: "Amos Wenger (fasterthanlime)",
  section: { bn: "`Pin`, `Unpin` ও self-referential futures ভিজ্যুয়াল ব্যাখ্যা", en: "Deep guide to `Pin` & `Unpin`" },
  isFree: true,
  url: "https://fasterthanli.me/articles/pin-and-suffering",
};

const REF_FUTURES_FTL: ReadingRef = {
  title: "Understanding Rust futures by going way too deep",
  author: "Amos Wenger (fasterthanlime)",
  section: { bn: "Async state machines, polling ও wakers", en: "Future state machines & executors" },
  isFree: true,
  url: "https://fasterthanli.me/articles/understanding-rust-futures-by-going-way-too-deep",
};

const REF_BURNTSUSHI_ERR: ReadingRef = {
  title: "Error Handling in Rust",
  author: "Andrew Gallant (BurntSushi)",
  section: { bn: "`Result`, `Option`, error composition ও library ergonomics", en: "Foundational Rust error handling guide" },
  isFree: true,
  url: "https://blog.burntsushi.net/rust-error-handling/",
};

const REF_BURNTSUSHI_RG: ReadingRef = {
  title: "ripgrep is faster than grep, ag, git grep, ucg, pt, sift",
  author: "Andrew Gallant (BurntSushi)",
  section: { bn: "বাস্তব Rust SIMD, I/O ও পারফরম্যান্স আর্কিটেকচার", en: "Real-world Rust performance architecture" },
  isFree: true,
  url: "https://blog.burntsushi.net/ripgrep/",
};

const REF_TOKIO_SELECT: ReadingRef = {
  title: "tokio::select! — Cancellation safety",
  author: "Tokio Docs (docs.rs)",
  section: { bn: "Cancel-safe vs cancel-unsafe async APIs ও fairness queue", en: "Official cancel-safety matrix" },
  isFree: true,
  url: "https://docs.rs/tokio/latest/tokio/macro.select.html#cancellation-safety",
};

const REF_TOKIO_SHARED: ReadingRef = {
  title: "Shared state — Tokio Tutorial",
  author: "Tokio Project",
  section: { bn: "`std::sync::Mutex` বনাম `tokio::sync::Mutex` ও Actor pattern", en: "Safe shared state in Tokio" },
  isFree: true,
  url: "https://tokio.rs/tokio/tutorial/shared-state",
};

const REF_MIRI: ReadingRef = {
  title: "Miri — UB Detector (Stacked & Tree Borrows)",
  author: "rust-lang/miri (GitHub)",
  section: { bn: "`cargo +nightly miri test` ও `-Zmiri-tree-borrows`", en: "Official Miri docs & flags" },
  isFree: true,
  url: "https://github.com/rust-lang/miri",
};

const REF_TREE_BORROWS: ReadingRef = {
  title: "Tree Borrows Specification",
  author: "Unsafe Code Guidelines (GitHub)",
  section: { bn: "Refined tree-based pointer aliasing semantics", en: "Tree Borrows model specification" },
  isFree: true,
  url: "https://github.com/rust-lang/unsafe-code-guidelines/blob/master/wip/tree-borrows.md",
};

const REF_DB_INTERNALS: ReadingRef = {
  title: "Database Internals",
  author: "Alex Petrov (Local EBooks Vault — 590 pp)",
  section: { bn: "B-Tree, LSM-Tree, compaction ও WAL recovery", en: "B-Tree, LSM-Tree & WAL storage internals" },
  isFree: false,
};

const REF_DDIA: ReadingRef = {
  title: "Designing Data-Intensive Applications",
  author: "Martin Kleppmann (Local EBooks Vault — 613 pp)",
  section: { bn: "Storage engines, SSTables, WAL ও durability", en: "Storage engines & SSTables/LSM trade-offs" },
  isFree: false,
};

const RUST_ENRICHMENTS: Record<string, RustLessonEnrichment> = {
  // ===== TIER 0 (L0–L1) =====
  "rust-setup-cargo-hello": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: `Cargo.lock` Rules & Rust 2024 Edition", en: "Mid / Senior Probe: `Cargo.lock` Bin vs Lib & Clippy Gates" },
      body: {
        bn: "**Mid:** Binary crate-এ `Cargo.lock` কমিট করতে হয় কিন্তু Library crate-এ কেন নয় (অবশ্য আধুনিক Cargo-তে অ্যাপ ও CI reproducibility-তে গুরুত্বপূর্ণ)? **Senior:** `cargo clippy -- -D warnings` ও `rustfmt --check` CI-তে বাধ্যতামূলক কেন? **Staff+:** Release প্রোফাইলে `lto = \"thin\"`, `codegen-units = 1`, ও `panic = \"abort\"` বাইনারি সাইজ ও স্পিডে কী প্রভাব ফেলে?",
        en: "**Mid:** Binary vs library `Cargo.lock` convention. **Senior:** Why gate CI on `clippy -- -D warnings` and `rustfmt --check`? **Staff+:** Trade-offs of `lto`, `codegen-units = 1`, and `panic = \"abort\"`.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Switch to Edition 2024", en: "Twist 1: `edition = \"2024\"`" }, prompt: { bn: "`Cargo.toml`-এ `edition = \"2024\"` সেট করে `cargo clippy` ০ ওয়ার্নিংয়ে পাস করো।", en: "Set `edition = \"2024\"` and run `cargo clippy -- -D warnings`." } },
      { title: { bn: "Twist 2: Inspect Release Size", en: "Twist 2: Compare Debug vs Release" }, prompt: { bn: "`cargo build` ও `cargo build --release`-এর বাইনারি সাইজ তুলনা করো।", en: "Compare binary size and runtime speed between debug and release builds." } },
    ],
    extraRefs: [REF_RUST_2024],
  },
  "rust-variables-types-control": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: Integer Overflow (Debug Panic vs Release Wrap!)", en: "Mid / Senior Probe: Integer Overflow in Debug vs Release" },
      body: {
        bn: "**Mid:** `u8::MAX + 1` Debug মোডে কী করে (**panic!**) আর `--release` মোডে কী করে (**two's complement wrap → 0!**)? **Senior:** পেমেন্ট/বাইট ক্যালকুলেশনে `checked_add`, `saturating_add` ও `wrapping_add`-এর মধ্যে কোনটি কখন নেবে? **Staff+:** Rust 2024 `let` chains (`if let Some(a) = x && let Some(b) = y`) কীভাবে নেস্টেড `match` কমায়?",
        en: "**Mid:** Debug panics vs release wrapping on `u8::MAX + 1`. **Senior:** Pick between `checked_*`, `saturating_*`, and `wrapping_*`. **Staff+:** Simplify nested guards with Rust 2024 `let` chains.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Release Wrap Test", en: "Twist 1: Debug vs Release Overflow" }, prompt: { bn: "`let x: u8 = 255; x + 1` বদলে `x.checked_add(1)` দিয়ে নিরাপদ করো।", en: "Swap unchecked overflow for `checked_add` and handle `None`." } },
      { title: { bn: "Twist 2: Shadowing Upgrade", en: "Twist 2: Immutable Transform" }, prompt: { bn: "`let mut s` বাদ দিয়ে shadowing দিয়ে `s` কে `usize`-এ রূপান্তর করো।", en: "Replace mutable reassignment with clean immutable shadowing." } },
    ],
    extraRefs: [REF_RUST_2024],
  },
  "rust-functions-ownership-move": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: Move Semantics (`memcpy`), `Copy` vs `Clone` & NLL", en: "Mid / Senior Probe: Move Cost, `Copy` vs `Drop` & NLL" },
      body: {
        bn: "**Mid:** `Copy` এবং `Drop` একসাথে একটি টাইপে ইমপ্লিমেন্ট করা যায় না কেন? (`Copy` মানে bitwise copy; `Drop` থাকলে ডাবল-ফ্রি হতো!) **Senior:** `let s2 = s1;` বড় `String`-এ কি হিপ ডেটা কপি করে? (না — কেবল ৩টি word: `ptr/len/cap`!) **Staff+:** Non-Lexical Lifetimes (NLL) কীভাবে লাস্ট-ইউজের পরই বোরো ছেড়ে দেয়?",
        en: "**Mid:** Why are `Copy` and `Drop` mutually exclusive? **Senior:** Explain why moving a 1 GB `Vec` copies only 24 bytes on the stack. **Staff+:** Show how NLL ends borrows at last use rather than closing braces.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Fix Move Error", en: "Twist 1: Borrow Instead of Move" }, prompt: { bn: "একটি `String` ফাংশনে মুভ করার পর প্রিন্ট করতে গিয়ে `E0382` তৈরি ও `&str` নিয়ে ঠিক করো।", en: "Reproduce `E0382`, then refactor the function to borrow `&str`." } },
      { title: { bn: "Twist 2: `mem::size_of` Check", en: "Twist 2: Inspect Move Size" }, prompt: { bn: "`size_of::<String>()` ও `size_of::<Vec<u8>>()` প্রিন্ট করো (২৪ বাইট!)।", en: "Print `std::mem::size_of` for `String`, `Vec<u8>`, and `Box<u8>`." } },
    ],
    extraRefs: [REF_BURNTSUSHI_ERR],
  },

  // ===== TIER 1 (L2) =====
  "pointers-and-references": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe (Rust Lens): Aliasing XOR Mutability & Fat Pointers", en: "Mid / Senior Probe (Rust Lens): `&T`/`&mut T` & Fat Pointers" },
      body: {
        bn: "**Mid:** `size_of::<&str>()` `16` বাইট কেন (thin pointer নয় — **`(ptr, len)` fat pointer**!)? **Senior:** Rust-এ একই সময়ে `&x` ও `&mut x` নিষিদ্ধ কেন — এটিই LLVM-কে `noalias` অপ্টিমাইজেশন ও ইটারেটর ইনভ্যালিডেশন-মুক্তি দেয়! **Staff+:** `Option<&T>` ও `Option<Box<T>>` কেন `size_of` বাড়ায় না (**null pointer niche optimization**)?",
        en: "**Mid:** Why is `&str` 16 bytes on 64-bit (`ptr + len` fat pointer)? **Senior:** How does aliasing-XOR-mutability enable LLVM `noalias` and prevent dangling references? **Staff+:** Explain null-pointer niche optimization for `Option<&T>`.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Niche Size Proof", en: "Twist 1: Verify `Option<&T>` Size" }, prompt: { bn: "`assert_eq!(size_of::<&i32>(), size_of::<Option<&i32>>());` চালিয়ে প্রমাণ করো।", en: "Verify `size_of::<Option<&i32>>() == size_of::<&i32>()`." } },
      { title: { bn: "Twist 2: Disjoint Split", en: "Twist 2: `split_at_mut`" }, prompt: { bn: "একই স্লাইসের দুটি ভিন্ন অংশে মিউটেবল রেফারেন্স নিতে `split_at_mut` ব্যবহার করো।", en: "Borrow two disjoint slices mutably using `slice::split_at_mut`." } },
    ],
    extraRefs: [REF_MIRI],
  },
  "stack-vs-heap": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe (Rust Lens): `Box` Large Stack Structs & `Vec` Realloc", en: "Mid / Senior Probe (Rust Lens): `Vec` Realloc & `Box::new` Stack Spike" },
      body: {
        bn: "**Mid:** `let first = &v[0]; v.push(4); println!(\"{first}\");` Rust কেন আটকায়? (`push` রিলোকেট হলে `first` dangling হয়ে যেত!) **Senior:** `let b = Box::new([0u8; 10_000_000]);` কখনো ডিবাগ মোডে **stack overflow** করে কেন? (আগে স্ট্যাকে তৈরি হয়ে তারপর হিপে কপি হয়! সমাধান: `vec![0u8; 10_000_000].into_boxed_slice()`!) **Staff+:** ছোট স্ট্রিংয়ে `SmallVec`/`CompactString` কখন `String`-কে হারায়?",
        en: "**Mid:** Why does holding `&v[0]` across `v.push()` fail borrow checking? **Senior:** Why can `Box::new([0u8; 10_000_000])` blow the stack in debug builds (use `vec![...].into_boxed_slice()`)? **Staff+:** When do inline-buffer types beat heap `String`/`Vec`?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Watch `Vec::capacity`", en: "Twist 1: Track Realloc Growth" }, prompt: { bn: "`v.push(i)` লুপে `v.capacity()` বদলালেই প্রিন্ট করো এবং `with_capacity` দিয়ে ০ রিলোকেশন করো।", en: "Log `Vec::capacity()` changes and eliminate reallocations with `with_capacity`." } },
      { title: { bn: "Twist 2: Safe Large Heap Array", en: "Twist 2: `vec![].into_boxed_slice()`" }, prompt: { bn: "`Box::new([0u8; ...])` না লিখে `vec![0u8; ...].into_boxed_slice()` ব্যবহার করো।", en: "Allocate large arrays directly on the heap via `into_boxed_slice`." } },
    ],
    extraRefs: [REF_BURNTSUSHI_RG],
  },
  "rust-structs-methods-enums": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: Tagged Union Size & Niche Optimization", en: "Mid / Senior Probe: Enum Size Skew & `Box` Variant Fix" },
      body: {
        bn: "**Mid:** একটি `enum` ভ্যারিয়্যান্টের সাইজ যদি ১ KB আর বাকিগুলোর সাইজ ৮ বাইট হয়, প্রতিটি ছোট ভ্যারিয়্যান্টও ১ KB জায়গা নেয় কেন? (`Box<LargeVariant>` দিয়ে কমাও!) **Senior:** `Option<Result<...>>` বনাম `enum State` দিয়ে অবৈধ স্টেট অপ্রতিনিধিত্বযোগ্য (illegal states unrepresentable) করো কীভাবে? **Staff+:** `#[non_exhaustive]` পাবলিক API-তে ভবিষ্যৎ ভ্যারিয়্যান্ট যোগ করলে কলার না ভাঙতে সাহায্য করে কীভাবে?",
        en: "**Mid:** Why does one giant enum variant bloat every small variant — and how does boxing it help? **Senior:** Model strict state machines cleanly with enums. **Staff+:** Use `#[non_exhaustive]` for forward-compatible public crates.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Shrink Enum Size", en: "Twist 1: `Box` Large Variant" }, prompt: { bn: "`clippy::large_enum_variant` সিমুলেট করে `Box<Big>` দিয়ে `size_of::<MyEnum>()` কমাও।", en: "Measure enum size before and after boxing a large variant." } },
      { title: { bn: "Twist 2: Exhaustive Match", en: "Twist 2: Remove Wildcard `_`" }, prompt: { bn: "`_ =>` ওয়াইল্ডকার্ড বাদ দিয়ে সব ভ্যারিয়্যান্ট স্পষ্টভাবে হ্যান্ডেল করো।", en: "Remove catch-all `_ =>` arms so new variants trigger compiler checks." } },
    ],
    extraRefs: [REF_BURNTSUSHI_ERR],
  },
  "rust-collections-utf8-strings": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: UTF-8 Byte Slicing Panic & `HashMap::entry`", en: "Mid / Senior Probe: UTF-8 Multi-Byte Panic & `Entry` API" },
      body: {
        bn: "**Mid:** বাংলা স্ট্রিং `\"বাংলা\"`-এ `&s[0..1]` দিলে রানটাইমে **panic** করে কেন? (একটি বাংলা অক্ষর ৩ বাইট — UTF-8 char boundary কাটে!) **Senior:** `String` বনাম `&str` বনাম `Cow<'a, str>` — API প্যারামিটারে `&str` আর কন্ডিশনাল মিউটেশনে `Cow` কেন সেরা? **Staff+:** HashDoS ঠেকাতে Rust-এর ডিফল্ট `HashMap` `SipHash` ব্যবহার করে (ধীর কিন্তু নিরাপদ!) — ইন-মেমোরি ট্রাস্টেড কী-তে `FxHashMap`/`ahash` কখন নেবে?",
        en: "**Mid:** Why does `&\"বাংলা\"[0..1]` panic at runtime? (3-byte UTF-8 boundary!) **Senior:** When to accept `&str` vs return `Cow<'a, str>`. **Staff+:** Why `HashMap` defaults to SipHash (HashDoS defense) vs `ahash`/`FxHashMap`.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Safe Bangla Slice", en: "Twist 1: `.chars().take(2)`" }, prompt: { bn: "`\"বাংলা\"` থেকে নিরাপদে প্রথম ২টি অক্ষর (`chars().take(2)`) বের করো, কোনো প্যানিক ছাড়া।", en: "Extract the first 2 Unicode scalar values safely without byte-indexing panics." } },
      { title: { bn: "Twist 2: Zero Double Lookup", en: "Twist 2: `entry().or_insert()`" }, prompt: { bn: "`if !map.contains_key(&k) { map.insert(...); }` সরিয়ে `entry(k).or_insert(...)` করো।", en: "Collapse two map lookups into one `Entry` call." } },
    ],
    extraRefs: [REF_BURNTSUSHI_RG],
  },
  "rust-error-handling-result": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: `thiserror` (Lib) vs `anyhow` (App) & Zero `unwrap()`", en: "Mid / Senior Probe: `thiserror` vs `anyhow` & Error Context" },
      body: {
        bn: "**Mid:** `unwrap()` প্রোডাকশন সার্ভারে রাখা বিপজ্জনক কেন (`expect` বা `?` ব্যবহার করো)? **Senior:** লাইব্রেরি ক্রেটে `thiserror` (typed enum errors) আর অ্যাপ্লিকেশন/CLI-তে `anyhow` (contextual stack chain) ব্যবহারের নিয়ম কী? **Staff+:** `Result<T, Box<Error>>`-এ `Error` খুব বড় হলে (`size_of::<Result>()` > 128 B!) প্রতিটি হ্যাপি-পাথ কলেও স্ট্যাক ভারী হয় কেন?",
        en: "**Mid:** Why ban raw `.unwrap()` in request handlers? **Senior:** Explain `thiserror` for libraries vs `anyhow` for binaries (BurntSushi's classic pattern!). **Staff+:** Keep `Err` variants small so happy-path `Result<T, E>` stays register-friendly.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Add `.context()`", en: "Twist 1: Actionable Errors" }, prompt: { bn: "ফাইল না পাওয়ার এররে কোন ফাইলপাথ ফেইল করেছে তা কাস্টম এরর মেসেজে যুক্ত করো।", en: "Attach the failing filename context to an I/O error." } },
      { title: { bn: "Twist 2: Zero `unwrap` Audit", en: "Twist 2: Clippy `unwrap_used`" }, prompt: { bn: "`#![deny(clippy::unwrap_used)]` দিয়ে ফাংশন থেকে সব `unwrap()` সরাও।", en: "Enable `clippy::unwrap_used` and eliminate every `unwrap()` in a module." } },
    ],
    extraRefs: [REF_BURNTSUSHI_ERR],
  },
  "rust-modules-crates-workspaces": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: Feature Flag Unification & SemVer Breaking Changes", en: "Mid / Senior Probe: Additive Features & Workspace Sharing" },
      body: {
        bn: "**Mid:** `pub(crate)` বনাম `pub` — ইন্টারনাল হেল্পার এক্সপোজ করলে API বিবর্তন কঠিন হয় কেন? **Senior:** Cargo feature flags সবসময় **additive** হতে হয় — একটি crate ফিচার অন করলে অন্য crate ভেঙে গেলে তা বাগ! **Staff+:** Workspace `dependencies` ও `cargo-semver-checks` দিয়ে মাল্টি-ক্রেট রিপোতে নির্ভরশীলতা সিঙ্ক রাখবে কীভাবে?",
        en: "**Mid:** Use `pub(crate)` to keep public SemVer surfaces tight. **Senior:** Why must Cargo features be strictly additive? **Staff+:** Use workspace inheritance to prevent duplicate dependency versions.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Tighten Visibility", en: "Twist 1: `pub` → `pub(crate)`" }, prompt: { bn: "ইন্টারনাল ফাংশনগুলো `pub(crate)` করে এক্সটার্নাল সারফেস ছোট করো।", en: "Restrict internal items to `pub(crate)`." } },
      { title: { bn: "Twist 2: Feature Gate", en: "Twist 2: Optional `#[cfg(feature)]`" }, prompt: { bn: "একটি অপশনাল লগিং ফিচার `#[cfg(feature = \"json\")]` দিয়ে আলাদা করো।", en: "Gate an extra output format behind an additive Cargo feature." } },
    ],
    extraRefs: [REF_RUST_2024],
  },
  "rust-testing-tdd-cli": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: Parallel Env Test Trap (Rust 2024!) & Integration Tests", en: "Mid / Senior Probe: Parallel `cargo test` & `env::set_var`" },
      body: {
        bn: "**Mid:** `src/` ইউনিট টেস্ট বনাম `tests/` ইন্টিগ্রেশন টেস্টের ভিজিবিলিটি পার্থক্য কী (`tests/` শুধু পাবলিক API দেখে!)? **Senior (Rust 2024):** প্যারালাল `cargo test`-এ `unsafe { env::set_var(...) }` আসল রেস কন্ডিশন ঘটায় — কীভাবে ডিপেন্ডেন্সি ইনজেকশন দিয়ে এড়াবে? **Staff+:** Property testing (`proptest`) ও fuzzing (`cargo-fuzz`) কীভাবে hand-written unit test-এর অন্ধ বিন্দু ধরে?",
        en: "**Mid:** Contrast `src/` unit tests vs `tests/` black-box integration tests. **Senior (Rust 2024):** Why global `env::set_var` breaks parallel `cargo test`. **Staff+:** When to add `proptest` / `cargo-fuzz`.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Inject Env Reader", en: "Twist 1: Pure Config Test" }, prompt: { bn: "ক্লোজার ইনজেকশন দিয়ে `env::set_var` ছাড়াই CLI কনফিগ টেস্ট লেখো।", en: "Test config parsing cleanly via closure injection instead of env mutation." } },
      { title: { bn: "Twist 2: Doc-Test Example", en: "Twist 2: Runnable `///` Doc-Test" }, prompt: { bn: "পাবলিক ফাংশনে একটি `///` উদাহরণ লিখে `cargo test --doc` পাস করো।", en: "Add a runnable doc-test and verify with `cargo test --doc`." } },
    ],
    extraRefs: [REF_RUST_2024],
  },

  // ===== TIER 2 (L3) =====
  "memory-safety-models": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe (Rust Lens): Safe Leaks & `unsafe` Encapsulation", en: "Mid / Senior Probe (Rust Lens): What Safe Rust Does NOT Prevent" },
      body: {
        bn: "**Mid:** Rust কি memory leak, deadlock, ও logic bug অসম্ভব করে? (না — শুধু data race ও memory unsafety!) **Senior:** `std::mem::forget` কেন `safe` — এবং এটি `unsafe` লাইব্রেরির সাউন্ডনেসে কী প্রভাব ফেলে? **Staff+:** Rust-কে C/C++ প্রজেক্টে ইনক্রিমেন্টালি যুক্ত করতে পার্সার ও নেটওয়ার্ক বাউন্ডারি আগে পোর্ট করা হয় কেন?",
        en: "**Mid:** Name 3 real bugs Safe Rust still allows (leaks, deadlocks, panics/logic bugs). **Senior:** Why `mem::forget` being safe shapes `unsafe` API invariants. **Staff+:** Best incremental Rust adoption seams (parsers, untrusted input).",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Safe Leak Proof", en: "Twist 1: Leak With `mem::forget`" }, prompt: { bn: "`Vec::new()`-এর ওপর `std::mem::forget` চালিয়ে দেখাও এটি কোনো `unsafe` ছাড়াই কম্পাইল হয়।", en: "Confirm `std::mem::forget` compiles cleanly in safe Rust." } },
      { title: { bn: "Twist 2: Audit Unsafe Boundary", en: "Twist 2: `#![forbid(unsafe_code)]`" }, prompt: { bn: "অ্যাপ ক্রেটের টপে `#![forbid(unsafe_code)]` বসিয়ে কম্পাইল চেক করো।", en: "Add `#![forbid(unsafe_code)]` to a pure business-logic module." } },
    ],
    extraRefs: [REF_MIRI],
  },
  "rust-generics-monomorphization": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: Code Bloat vs Speed & Inner Non-Generic Helper", en: "Mid / Senior Probe: Monomorphization Bloat & `dyn` Boundary" },
      body: {
        bn: "**Mid:** `fn foo<T: Display>(x: T)` ১০টি ভিন্ন টাইপে কল হলে বাইনারিতে কয়টি মেশিন-কোড কপি হয় (`10`!) — এতে কী সুবিধা (inlining) ও কী ক্ষতি (binary bloat / I-cache miss)? **Senior:** **Mommified / Outline Pattern:** বড় জেনেরিক ফাংশনের ভেতর শুধু হালকা কনভার্সন (`p.as_ref()`) রেখে মূল কাজটি একটি নন-জেনেরিক `fn inner(p: &Path)`-এ নামাও! **Staff+:** Rust 2024 `impl Trait + use<..>` লাইব্রেরি রিটার্ন জেনেরিকে কী পরিবর্তন এনেছে?",
        en: "**Mid:** Monomorphization trades compile time & binary size for zero-cost inlining. **Senior:** Use the `fn outer<P: AsRef<Path>>(p: P) { inner(p.as_ref()) }` pattern to curb bloat. **Staff+:** Narrow RPIT captures via Rust 2024 `use<..>`.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: De-Bloat `AsRef<Path>`", en: "Twist 1: Outline Inner Fn" }, prompt: { bn: "একটি জেনেরিক `read_cfg<P: AsRef<Path>>` ফাংশনকে পাতলা wrapper + নন-জেনেরিক `inner(&Path)`-এ ভাগ করো।", en: "Split a generic function into a thin wrapper calling a non-generic inner function." } },
      { title: { bn: "Twist 2: Explicit `use<'a>`", en: "Twist 2: RPIT Capture" }, prompt: { bn: "একটি `-> impl Iterator` রিটার্নে Rust 2024 `+ use<'a>` যুক্ত করো।", en: "Add explicit `+ use<'a>` to an `impl Iterator` return signature." } },
    ],
    extraRefs: [REF_RUST_2024],
  },
  "rust-traits-dyn-dispatch": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: `dyn`-Compatibility (Object Safety) & Vtable Cost", en: "Mid / Senior Probe: `dyn Trait` Compatibility & `Self: Sized`" },
      body: {
        bn: "**Mid:** কোন ট্রেইট দিয়ে `Box<dyn MyTrait>` বানানো যায় না? (যে ট্রেইটে generic method বা `-> Self` রিটার্ন থাকে!) **Senior:** `dyn Trait`-এর ভেরি-টেবিল পয়েন্টার সাইজ ১৬ বাইট (`data_ptr + vtable_ptr`) — কখন static `impl Trait` ছেড়ে `Box<dyn Trait>` নেবে (heterogeneous `Vec`, compile-time speed)? **Staff+:** Rust 1.75+ native `async fn` in traits কেন সরাসরি `dyn`-compatible নয় (এবং `trait_variant` / `async_trait` কখন লাগে)?",
        en: "**Mid:** Why do generic methods or `-> Self` break `dyn Trait` compatibility? **Senior:** Explain 16-byte trait-object fat pointers and when dynamic dispatch actually wins. **Staff+:** Why native AFIT isn't directly `dyn`-compatible yet.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Fix Non-`dyn` Trait", en: "Twist 1: Add `where Self: Sized`" }, prompt: { bn: "একটি হেল্পার মেথডে `where Self: Sized` দিয়ে ট্রেইটটিকে `dyn`-compatible করো।", en: "Make a trait `dyn`-compatible by bounding a generic helper with `where Self: Sized`." } },
      { title: { bn: "Twist 2: Heterogeneous `Vec`", en: "Twist 2: `Vec<Box<dyn Shape>>`" }, prompt: { bn: "একাধিক টাইপ একই ভেক্টরে `Box<dyn Trait>` হিসেবে রেখে পলিফর্মিক লুপ চালাও।", en: "Store mixed concrete types in `Vec<Box<dyn Trait>>`." } },
    ],
    extraRefs: [REF_RUST_2024],
  },
  "rust-lifetimes-mastery": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: Self-Referential Trap & `'a: 'static` Misconception", en: "Mid / Senior Probe: `T: 'static` Myth & Lifetime Elision" },
      body: {
        bn: "**Mid:** `T: 'static` মানে কি `T` আজীবন বাঁচবে বা compile-time constant হবে? (**না!!** মানে `T`-এর ভেতর কোনো অ-`'static` বোরো নেই — owned `String`ও `'static`!) **Senior:** `fn longest<'a>(x: &'a str, y: &'a str) -> &'a str`-এ ছোট লাইফটাইমটি কীভাবে দুটোরই ওপর চাপিয়ে দেওয়া হয়? **Staff+:** Rust 2024-এ `impl Trait + use<'a>` কীভাবে ওভার-ক্যাপচারিং লাইফটাইম বাগ দূর করে?",
        en: "**Mid:** Debunk the `T: 'static` myth (`String: 'static`!). **Senior:** Explain how shared `'a` forces the intersection (shorter) lifetime. **Staff+:** Fix over-capturing returns with Rust 2024 `use<'a>`.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Prove `String: 'static`", en: "Twist 1: Owned `T: 'static`" }, prompt: { bn: "একটি ডাইনামিক `String` এমন ফাংশনে পাঠাও যেটি `T: 'static` চায় এবং দেখো পাস করে!", en: "Pass a runtime-created `String` into a `fn take<T: 'static>(_: T)` bound." } },
      { title: { bn: "Twist 2: Split `'a` and `'b`", en: "Twist 2: Independent Lifetimes" }, prompt: { bn: "একটি স্ট্রাক্টে দুটি ভিন্ন ফিল্ডে আলাদা `'a` ও `'b` দিয়ে অকারণ বোরো কনফ্লিক্ট দূর করো।", en: "Split a single `'a` into `'a` and `'b` so short borrows don't poison long ones." } },
    ],
    extraRefs: [REF_RUST_2024],
  },
  "rust-closures-iterators": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: `Fn`/`FnMut`/`FnOnce` & Lazy Iterators", en: "Mid / Senior Probe: Closure Traits & Zero-Cost Adapters" },
      body: {
        bn: "**Mid:** `iter()`, `iter_mut()`, `into_iter()`-এর Ownership পার্থক্য কী? **Senior:** ক্লোজারকে `FnOnce` vs `FnMut` vs `Fn` ইমপ্লিমেন্ট করতে কম্পাইলার কীভাবে সিদ্ধান্ত নেয় (capture-mode least privilege)? **Staff+:** `for` লুপের চেয়ে `iter().filter().map().sum()` দ্রুত হতে পারে কীভাবে (bounds-check elimination & LLVM auto-vectorization)?",
        en: "**Mid:** Contrast `iter()`, `iter_mut()`, and `into_iter()`. **Senior:** How Rust picks `Fn`, `FnMut`, or `FnOnce` automatically from capture usage. **Staff+:** Why iterator adapters often eliminate bounds checks vs indexing loops.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Single-Pass `fold`", en: "Twist 1: Drop Intermediate `collect`" }, prompt: { bn: "মাঝখানের `.collect::<Vec<_>>()` সরিয়ে পুরো পাইপলাইনকে এক পাসে চালাও।", en: "Eliminate an intermediate `.collect()` allocation in a filter/map chain." } },
      { title: { bn: "Twist 2: Force `move`", en: "Twist 2: Spawnable Closure" }, prompt: { bn: "ক্লোজারে `move` বসিয়ে কলারের ফ্রেম থেকে নিরাপদে রিটার্ন করো।", en: "Return a `move` closure from a factory without dangling references." } },
    ],
    extraRefs: [REF_BURNTSUSHI_RG],
  },
  "rust-idiomatic-api-design": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: Newtype, Typestate & `#[must_use]`", en: "Mid / Senior Probe: Typestate Pattern & `From`/`Into` Bounds" },
      body: {
        bn: "**Mid:** `fn greet(s: &str)` বনাম `fn greet(s: String)` — কেন `&str` সবসময় বেশি ফ্লেক্সিবল? **Senior:** `UserId(u64)` ও `OrderId(u64)` **Newtype** দিয়ে আইডি অদলবদল কম্পাইল-টাইমেই আটকাও এবং `#[must_use]` দিয়ে ভুলে ইগনোর করা `Result` ধরো। **Staff+:** Typestate প্যাটার্ন (`Order<Draft>` → `Order<Paid>`) ব্যবহার করলে কবে জিরো-কস্ট সেফটি মেলে, আর কবে এটি অতিরিক্ত জটিলতা তৈরি করে?",
        en: "**Mid:** Accept `&str` / `&[T]` rather than `&String` / `&Vec<T>`. **Senior:** Prevent ID mix-ups with Newtypes and catch ignored values with `#[must_use]`. **Staff+:** Know when Typestate shines vs when runtime enums are cleaner.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Newtype Guard", en: "Twist 1: Distinct ID Types" }, prompt: { bn: "`u64` আইডি বদলে `UserId(u64)` ও `OrderId(u64)` দিয়ে ভুল অর্ডার পাস কম্পাইল-টাইমে আটকাও।", en: "Wrap raw `u64` IDs in distinct Newtypes to block accidental swaps." } },
      { title: { bn: "Twist 2: Typestate Transition", en: "Twist 2: `Draft` → `Sent`" }, prompt: { bn: "`PhantomData<State>` দিয়ে `send()` কেবল `Draft` স্টেটেই কলযোগ্য বানাও।", en: "Model a two-state `Email<Draft>` → `Email<Sent>` transition." } },
    ],
    extraRefs: [REF_BURNTSUSHI_ERR],
  },

  // ===== TIER 3 (L4) =====
  "threads-and-race-conditions": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe (Rust Lens): `Send`/`Sync` Guarantees & What Still Races", en: "Mid / Senior Probe (Rust Lens): Data Race vs Logic Race" },
      body: {
        bn: "**Mid:** Rust ডেটা রেস কম্পাইল-টাইমেই আটকায় — কিন্তু **logic race** (যেমন check-then-act দুটো আলাদা লক কলে!) কি আটকায়? (না!) **Senior:** `Rc<T>` কেন `!Send` ও `!Sync` (`Arc<T>` লাগে কেন)? **Staff+:** `Mutex<T>` ডেটাকে *ভেতরে* রাখে — এতে C/C++/C#-এর মতো ভুল করে আনলকড ডেটা পড়া অসম্ভব হয় কীভাবে?",
        en: "**Mid:** Distinguish data races (impossible in safe Rust) from race conditions / logic races (still possible!). **Senior:** Why `Rc<T>` is `!Send + !Sync`. **Staff+:** How `Mutex<T>` couples the lock to the protected value.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Fix Check-Then-Act", en: "Twist 1: Merge Lock Scope" }, prompt: { bn: "দুটো আলাদা `lock()` কল একত্রিত করে অ্যাটমিক চেক-অ্যান্ড-আপডেট করো।", en: "Merge split `lock()` calls into one critical section to fix a logic race." } },
      { title: { bn: "Twist 2: Use `thread::scope`", en: "Twist 2: Scoped Stack Borrows" }, prompt: { bn: "`Arc` ছাড়াই `std::thread::scope` দিয়ে লোকাল স্লাইস ২টি থ্রেডে শেয়ার করো।", en: "Borrow a local slice across threads safely using `std::thread::scope`." } },
    ],
    extraRefs: [REF_TOKIO_SHARED],
  },
  "locks-deadlock-event-loop": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe (Rust Lens): Same-Thread Reentrant Mutex Deadlock", en: "Mid / Senior Probe (Rust Lens): Reentrant Lock & Poisoning" },
      body: {
        bn: "**Mid:** একই থ্রেডে `let a = mu.lock(); let b = mu.lock();` করলে Rust কী করে? (নিজেই নিজের ওপর **চুপচাপ deadlock**!) **Senior:** `std::sync::Mutex` কেন **poisoned** হয় যদি কোনো থ্রেড লক ধরে প্যানিক করে? (`parking_lot::Mutex` পয়জন করে না!) **Staff+:** AB-BA deadlock ভাঙতে consistent lock ordering বা actor channels কেন সেরা?",
        en: "**Mid:** `std::sync::Mutex` is NOT reentrant—locking twice on one thread deadlocks! **Senior:** Explain mutex poisoning vs `parking_lot`. **Staff+:** Prevent AB-BA deadlocks with lock ordering or message passing.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Drop Guard Before Second Lock", en: "Twist 1: Kill Reentrant Hang" }, prompt: { bn: "`drop(guard)` স্পষ্টভাবে কল করে একই থ্রেডের সেলফ-ডেডলক ফিক্স করো।", en: "Drop the first `MutexGuard` before calling a helper that re-acquires the lock." } },
      { title: { bn: "Twist 2: Deterministic Lock Order", en: "Twist 2: Order by Account ID" }, prompt: { bn: "দুটি অ্যাকাউন্ট লক করার সময় সর্বদা ছোট `id` আগে লক করো।", en: "Sort resource IDs before locking two mutexes to prevent AB-BA deadlocks." } },
    ],
    extraRefs: [REF_TOKIO_SHARED],
  },
  "rust-smart-pointers": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: `Arc` Cycle Leaks (`Weak`) & `RefCell` Panic", en: "Mid / Senior Probe: Breaking `Arc`/`Rc` Cycles With `Weak`" },
      body: {
        bn: "**Mid:** `Rc<RefCell<T>>` বনাম `Arc<Mutex<T>>` — সিঙ্গেল-থ্রেড বনাম মাল্টি-থ্রেড! **Senior:** Parent→`Rc<Child>` ও Child→`Rc<Parent>` দিলে মেমোরি লিক হয় কেন — আর `Weak<Parent>` কীভাবে সেটি সমাধান করে? **Staff+:** `Arc::make_mut` (copy-on-write) রিড-হেভি কনফিগ শেয়ারিংয়ে কীভাবে কাজ করে?",
        en: "**Mid:** Contrast `Rc<RefCell<T>>` vs `Arc<Mutex<T>>`. **Senior:** Always break parent-child cycles with `Weak<T>`. **Staff+:** Copy-on-write optimizations via `Arc::make_mut`.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Prove Cycle Leak", en: "Twist 1: Print `strong_count`" }, prompt: { bn: "`Arc::strong_count` প্রিন্ট করে `Arc` বনাম `Weak` পার্থক্য দেখাও।", en: "Print `strong_count` and `weak_count` to prove `Weak` breaks cycles." } },
      { title: { bn: "Twist 2: `try_borrow_mut`", en: "Twist 2: Panic-Free `RefCell`" }, prompt: { bn: "`borrow_mut()` বদলে `try_borrow_mut()` ব্যবহার করে প্যানিক ছাড়া এরর হ্যান্ডেল করো।", en: "Handle overlapping `RefCell` borrows gracefully via `try_borrow_mut`." } },
    ],
    extraRefs: [REF_MIRI],
  },
  "rust-fearless-concurrency": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: Bounded `mpsc` Backpressure & `Send`/`Sync` Rules", en: "Mid / Senior Probe: `sync_channel` vs Unbounded & `Send`/`Sync`" },
      body: {
        bn: "**Mid:** `mpsc::channel()` (unbounded) পিক লোডে OOM করে কেন — `sync_channel(cap)` কেন নিরাপদ? **Senior:** `Cell<T>` এবং `RefCell<T>` কেন `Send` (যদি `T: Send`) কিন্তু **`!Sync`**? **Staff+:** Rayons work-stealing CPU পুল আর Tokio I/O পুল আলাদা রাখা জরুরি কেন?",
        en: "**Mid:** Prefer bounded channels for backpressure. **Senior:** Explain why `RefCell<T>` is `Send` yet `!Sync`. **Staff+:** Separate CPU-bound Rayon pools from async Tokio executors.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Bounded Backpressure", en: "Twist 1: `sync_channel(4)`" }, prompt: { bn: "বাউন্ডেড চ্যানেলে ধীর কনজ্যুমার রেখে প্রডিউসারকে থামতে দেখাও।", en: "Verify `sync_channel(4)` blocks fast producers cleanly." } },
      { title: { bn: "Twist 2: Test `Send` Bound", en: "Twist 2: Compile-Time Assertion" }, prompt: { bn: "`fn assert_send<T: Send>() {}` দিয়ে তোমার স্টেট স্ট্রাক্ট যাচাই করো।", en: "Add a static `assert_send::<MyState>()` check in unit tests." } },
    ],
    extraRefs: [REF_TOKIO_SHARED],
  },
  "rust-web-axum-sqlx": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: SQLx Compile-Time Checks, `axum` Error Map & Blocking", en: "Mid / Senior Probe: `axum` State, `sqlx` Pools & Graceful Shutdown" },
      body: {
        bn: "**Mid:** `axum` হ্যান্ডলারে `State<Arc<AppState>>` ক্লোন করা কি ভারী? (না — শুধু atomic refcount bump!) **Senior:** `sqlx::query!` কম্পাইল-টাইমে SQL যাচাই করে, আর CI-তে ডেটাবেস ছাড়া বিল্ডে `.sqlx/` offline cache (`SQLX_OFFLINE=true`) লাগে! **Staff+:** Kubernetes `SIGTERM`-এ `axum::serve(...).with_graceful_shutdown(...)` ইন-ফ্লাইট HTTP রিকোয়েস্ট বাঁচায় কীভাবে?",
        en: "**Mid:** `State<Arc<T>>` cloning is cheap (one pointer increment). **Senior:** Offline `sqlx` metadata cache for DB-less CI builds. **Staff+:** Wire `with_graceful_shutdown` for zero-drop Kubernetes rollouts.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: `IntoResponse` Error", en: "Twist 1: Typed API Errors" }, prompt: { bn: "একটি `AppError` enum-এ `IntoResponse` ইমপ্লিমেন্ট করে `ProblemDetails` JSON রিটার্ন করো।", en: "Implement `IntoResponse` on `AppError` emitting RFC 9457 JSON." } },
      { title: { bn: "Twist 2: Request Timeout Layer", en: "Twist 2: Tower Timeout" }, prompt: { bn: "ধীর হ্যান্ডলারে `tower::ServiceBuilder` দিয়ে হার্ড টাইমআউট বসাও।", en: "Wrap routes with a timeout middleware returning HTTP 504." } },
    ],
    extraRefs: [REF_TOKIO_SELECT, REF_BURNTSUSHI_ERR],
  },

  // ===== TIER 4 (L5) =====
  "rust-async-tokio": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: Futures Are Lazy, Cancel Safety & `spawn_blocking`", en: "Mid / Senior Probe: Lazy Futures, `select!` & Blocking" },
      body: {
        bn: "**Mid:** `let f = do_work();` কল করলেই কি কাজ শুরু হয়? (না — Rust futures **lazy**, `.await` বা `spawn` না করা পর্যন্ত ১ লাইনও চলে না!) **Senior:** `tokio::select!`-এ cancel-unsafe অপারেশন (`write_all`) ড্রপ হলে কী ঘটে? **Staff+:** Tokio worker থ্রেডে সিঙ্ক CPU কাজ চলাকালীন পুরো সার্ভিস কীভাবে স্টার্ভ করে (`spawn_blocking` বনাম Rayon)?",
        en: "**Mid:** Rust futures do nothing until polled (unlike eager JS Promises/C# Tasks!). **Senior:** Audit `select!` branches for cancel safety. **Staff+:** Prevent worker starvation with `spawn_blocking` or Rayon.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Fix Unused Future", en: "Twist 1: Catch Lazy Bug" }, prompt: { bn: "`tokio::time::sleep` without `.await` লিখে compiler warning দেখো এবং ফিক্স করো।", en: "Spot the `must_use` warning on an un-awaited future and fix it." } },
      { title: { bn: "Twist 2: Offload Heavy Work", en: "Twist 2: `spawn_blocking`" }, prompt: { bn: "একটি সিঙ্ক CPU লুপকে `tokio::task::spawn_blocking`-এ সরিয়ে HTTP রিকোয়েস্ট আনব্লক করো।", en: "Move blocking work off the async executor via `spawn_blocking`." } },
    ],
    extraRefs: [REF_TOKIO_SELECT, REF_TOKIO_SHARED, REF_FUTURES_FTL, REF_PIN_FTL],
  },
  "rust-production-hardening": {
    tierOverride: 4,
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: Minimal Distroless Image, `cargo-audit` & Panic Policy", en: "Mid / Senior Probe: Supply-Chain Audits & Panic Safety" },
      body: {
        bn: "**Mid:** Rust Docker বিল্ডে `cargo-chef` ব্যবহার করলে প্রতিটি কোড চেঞ্জে সব ডিপেন্ডেন্সি রিকম্পাইল হয় না কেন? **Senior:** `cargo-audit` / `cargo-deny` দিয়ে vulnerable বা disallowed license crate CI-তে আটকাবে কীভাবে? **Staff+:** `panic = \"abort\"` বনাম `unwind` — web server (এক রিকোয়েস্ট প্যানিকে শুধু সেটি 500) বনাম embedded/hard-abort সার্ভিসে কোনটি নেবে?",
        en: "**Mid:** Cache dependency compilation in Docker with `cargo-chef`. **Senior:** Gate CI with `cargo-audit` / `cargo-deny`. **Staff+:** Choose `panic = \"unwind\"` (isolate crashing request tasks) vs `panic = \"abort\"` (minimal binary).",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Structured Span", en: "Twist 1: `#[tracing::instrument]`" }, prompt: { bn: "হ্যান্ডলারে `#[tracing::instrument(skip(pool))]` জুড়ে `request_id` ট্রেস স্প্যান যোগ করো।", en: "Instrument a handler while skipping sensitive/noisy arguments." } },
      { title: { bn: "Twist 2: Drop Root User", en: "Twist 2: Non-Root Container" }, prompt: { bn: "Dockerfile-এ `USER 10001` ও multi-stage minimal image কনফিগার করো।", en: "Harden a Rust Dockerfile to run as a non-root user." } },
    ],
    extraRefs: [REF_RUST_2024],
  },
  "btree-vs-lsm-wal": {
    tierOverride: 4,
    interviewProbe: {
      title: { bn: "Mid / Senior Probe (Rust/Storage Lens): Write Amplification & Crash Recovery", en: "Mid / Senior Probe: B-Tree vs LSM-Tree & WAL `fsync`" },
      body: {
        bn: "**Mid:** Read-heavy workload-এ B-Tree, আর write-heavy append workload-এ LSM-Tree (RocksDB/sled) এগিয়ে কেন? **Senior:** LSM compaction-এ space/write amplification নিয়ন্ত্রণ না করলে SSD ও tail latency কীভাবে নষ্ট হয়? **Staff+:** ক্র্যাশ-সেফ WAL-এ CRC32 চেকসাম ও `fsync` ছাড়া রিকভারি ভাঙবে কীভাবে?",
        en: "**Mid:** Contrast B-Tree read latency vs LSM write throughput. **Senior:** How compaction storms cause tail-latency spikes. **Staff+:** Enforce WAL checksums and `fsync` durability.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Truncated WAL Recovery", en: "Twist 1: Skip Partial Tail" }, prompt: { bn: "WAL-এর শেষ রেকর্ডে ভাঙা চেকসাম দিয়ে রিকভারি লুপটিকে নিরাপদে শেষ ভ্যালিড অফসেটে থামাও।", en: "Handle torn tail records gracefully using CRC checksums during replay." } },
      { title: { bn: "Twist 2: Bloom Filter Check", en: "Twist 2: Skip Missing SSTs" }, prompt: { bn: "অ-বিদ্যমান কী খোঁজার খরচ কমাতে Bloom filter যোগ করার আর্কিটেকচার লেখো।", en: "Add a per-SSTable Bloom filter sketch to eliminate wasted disk reads." } },
    ],
    extraRefs: [REF_DB_INTERNALS, REF_DDIA, REF_BURNTSUSHI_RG],
  },

  // ===== TIER 5 (L6–L7) =====
  "rust-macros-declarative-proc": {
    tierOverride: 5,
    interviewProbe: {
      title: { bn: "Senior / Staff+ Probe: Hygiene, Compile-Time Cost & `syn`/`quote`", en: "Senior / Staff+ Probe: Macro Hygiene & Compile-Time Impact" },
      body: {
        bn: "**Senior:** `macro_rules!` hygiene কীভাবে কলারের লোকাল ভ্যারিয়েবলের সাথে নাম-কনফ্লিক্ট ঠেকায়? **Staff+:** বড় `proc_macro` ক্রেট (`syn` features = `full`) কম্পাইল-টাইম বাড়িয়ে দেয় — কখন সাধারণ `macro_rules!` বা জেনেরিক ফাংশন যথেষ্ট?",
        en: "**Senior:** Explain Rust declarative macro hygiene. **Staff+:** Weigh `syn`/`quote` compile-time cost against simpler `macro_rules!` or functions.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Fully Qualified Paths", en: "Twist 1: `$crate::` Paths" }, prompt: { bn: "ম্যাক্রোর ভেতর `Result` নয়, `::core::result::Result` ব্যবহার করে কলার-শ্যাডোয়িং ঠেকাও।", en: "Use absolute `::core::...` paths inside a `macro_rules!` definition." } },
      { title: { bn: "Twist 2: `trybuild` Compile-Fail", en: "Twist 2: Test Bad Input" }, prompt: { bn: "ম্যাক্রোতে ভুল সিনট্যাক্স দিলে পরিষ্কার এরর আসে — তা নোট/টেস্ট করো।", en: "Verify invalid macro invocations emit clear compiler diagnostics." } },
    ],
    extraRefs: [REF_RUST_2024],
  },
  "rust-ffi-nostd-perf": {
    tierOverride: 5,
    interviewProbe: {
      title: { bn: "Senior / Staff+ Probe: Rust 2024 `unsafe extern`, Panic Across FFI & SIMD", en: "Senior / Staff+ Probe: Unwinding Across `extern \"C\"` & Allocator Ownership" },
      body: {
        bn: "**Senior:** `extern \"C\" fn` থেকে Rust `panic!` unwind হলে কী ঘটে (**instant UB!** — `catch_unwind` বা abort করো!)? **Staff+:** Rust 2024 `unsafe extern \"C\"` + `CString` NUL-byte এরর ও allocator pairing (`lib_alloc`/`lib_free`) ছাড়া FFI সেগফল্ট হয় কেন?",
        en: "**Senior:** Unwinding a Rust panic across `extern \"C\"` is UB — catch with `catch_unwind`! **Staff+:** Always pair allocation/deallocation on the owning side and migrate blocks to `unsafe extern \"C\"`.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Migrate `unsafe extern`", en: "Twist 1: Rust 2024 FFI Block" }, prompt: { bn: "`extern \"C\"` ব্লকটিকে Rust 2024 `unsafe extern \"C\"`-এ আপগ্রেড করে প্রতিটি ফাংশন অডিট করো।", en: "Wrap foreign declarations in `unsafe extern \"C\"` with explicit `safe`/`unsafe fn` annotations." } },
      { title: { bn: "Twist 2: Reject Interior NUL", en: "Twist 2: `CString::new` Error" }, prompt: { bn: "`\"ab\\0cd\"` ইনপুটে `CString::new` ফেইল করে — স্পষ্ট `Result` রিটার্ন করো।", en: "Handle interior NUL errors cleanly via `CString::new`." } },
    ],
    extraRefs: [REF_RUST_2024, REF_BURNTSUSHI_RG],
  },

  // ===== TIER 6 (L8–L9+) =====
  "rust-unsafe-soundness-miri": {
    tierOverride: 6,
    interviewProbe: {
      title: { bn: "Senior / Principal Probe: Stacked vs Tree Borrows & Validity Invariants", en: "Senior / Principal Probe: Miri Stacked/Tree Borrows & Soundness" },
      body: {
        bn: "**Senior:** `unsafe` ব্লকের ভেতরের বাগ ছাড়াও নিরাপদ পাবলিক মেথড (যেমন ভুল `set_len`) কীভাবে পুরো ক্রেটটিকে **unsound** করে? **Principal:** **Stacked Borrows** বনাম **Tree Borrows** (`MIRIFLAGS=\"-Zmiri-tree-borrows\"`) কী পার্থক্য এবং `// SAFETY:` কমেন্টে কী প্রমাণ লিখতেই হবে?",
        en: "**Senior:** Explain how a safe wrapper can be unsound if it violates preconditions relied on by `unsafe` blocks. **Principal:** Contrast Stacked Borrows vs Tree Borrows under Miri.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Run Tree Borrows", en: "Twist 1: Miri Both Models" }, prompt: { bn: "`MIRIFLAGS=\"-Zmiri-tree-borrows\" cargo +nightly miri test` চালিয়ে তুলনা করো।", en: "Test an unsafe module under both default Stacked Borrows and Tree Borrows." } },
      { title: { bn: "Twist 2: Document `// SAFETY:`", en: "Twist 2: Audit Invariants" }, prompt: { bn: "প্রতিটি `unsafe` ব্লকের ওপর প্রাক-শর্তসহ `// SAFETY:` কমেন্ট যুক্ত করো।", en: "Enable `clippy::undocumented_unsafe_blocks` and document every block." } },
    ],
    extraRefs: [REF_MIRI, REF_TREE_BORROWS],
  },
  "rust-data-layout-uninit": {
    tierOverride: 6,
    interviewProbe: {
      title: { bn: "Senior / Principal Probe: `#[repr(C)]`, Padding Bytes & `MaybeUninit` Drop", en: "Senior / Principal Probe: `MaybeUninit` Drop Safety & Padding" },
      body: {
        bn: "**Senior:** `#[repr(Rust)]` কেন ফিল্ড রি-অর্ডার করে কিন্তু C FFI-তে `#[repr(C)]` বাধ্যতামূলক? **Principal:** একটি `struct`-এ আন-ইনিশিয়ালাইজড প্যাডিং বাইট `&[u8]` স্লাইস হিসেবে পড়া সরাসরি **UB** কেন (`MaybeUninit<u8>` লাগে!)?",
        en: "**Senior:** Why `#[repr(C)]` is mandatory for FFI structs. **Principal:** Reading uninitialized padding bytes as `u8` (instead of `MaybeUninit<u8>`) is UB under Miri!",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Panic-Safe Init", en: "Twist 1: Guarded `MaybeUninit`" }, prompt: { bn: "`MaybeUninit` অ্যারে পূরণের সময় প্যানিকে `drop_in_place` করে এমন গার্ড লেখো।", en: "Add a drop guard for partial `MaybeUninit` initialization." } },
      { title: { bn: "Twist 2: Check `size_of`", en: "Twist 2: Compare `repr(C)` vs Default" }, prompt: { bn: "একই স্ট্রাক্টে `#[repr(C)]` বনাম ডিফল্ট `size_of` পার্থক্য প্রিন্ট করো।", en: "Compare `size_of` between default layout and `#[repr(C)]`." } },
    ],
    extraRefs: [REF_MIRI, REF_TREE_BORROWS],
  },
  "rust-advanced-lifetimes-variance": {
    tierOverride: 6,
    interviewProbe: {
      title: { bn: "Senior / Principal Probe: `Cell<&'a T>` Invariance & HRTB (`for<'a>`)", en: "Senior / Principal Probe: Variance & `PhantomData` Drop Check" },
      body: {
        bn: "**Senior:** `&'a T` covariant হলেও `&'a mut T` ও `Cell<T>` **invariant** কেন? (যদি `&mut` covariant হতো, ছোট লাইফটাইম বড় স্লটে ঢুকিয়ে UAF করা যেত!) **Principal:** কখন `PhantomData<fn() -> T>` বনাম `PhantomData<T>` (`Send`/`Sync` ও dropck) ব্যবহার করবে?",
        en: "**Senior:** Prove why `&mut T` must be invariant over `T` to prevent UAF. **Principal:** Contrast `PhantomData<T>` vs `PhantomData<fn(T) -> T>` for variance and auto-traits.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Prove Invariance", en: "Twist 1: Trigger Variance Error" }, prompt: { bn: "`fn bad<'a>(r: &mut &'a str, s: String)`-এ লোকাল `&s` অ্যাসাইন করে কম্পাইল এররটি পড়ো।", en: "Reproduce why `&mut &'a str` rejects shortening `'a`." } },
      { title: { bn: "Twist 2: HRTB Callback", en: "Twist 2: `for<'a> Fn(&'a str)`" }, prompt: { bn: "একটি ফাংশন লেখো যা যেকোনো শর্ট লাইফটাইম ক্লোজার `for<'a> Fn(&'a str)` নেয়।", en: "Use HRTB `for<'a>` so a closure handles references created inside the callee." } },
    ],
    extraRefs: [REF_TREE_BORROWS],
  },
  "rust-atomics-vec-arc": {
    tierOverride: 6,
    interviewProbe: {
      title: { bn: "Senior / Principal Probe: `Release`/`Acquire` vs `SeqCst` & `loom`", en: "Senior / Principal Probe: Weak Memory Ordering & `loom`" },
      body: {
        bn: "**Senior:** x86-64-এ অনেক ভুল `Relaxed` কোড পাস করলেও ARM64 (Apple Silicon / Graviton)-এ ক্র্যাশ করে কেন? (ARM weakly ordered!) **Principal:** কনকারেন্ট অ্যাটমিক্স টেস্ট করতে `std::thread` নয় বরং **`loom`** মডেল চেকার ও Miri দরকার কেন?",
        en: "**Senior:** Why buggy `Relaxed` ordering hides on x86-64 yet fails on weakly-ordered ARM64. **Principal:** Exhaustively test lock-free permutations using `loom`.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Drop Fence", en: "Twist 1: `Arc::drop` Ordering" }, prompt: { bn: "`Arc::drop`-এ কেন `Release` decrement ও কেবল শেষ রেফারেন্সে `Acquire` fence লাগে তা ব্যাখ্যা করো।", en: "Trace why `Arc::drop` pairs `Release` fetch_sub with an `Acquire` fence on count == 1." } },
      { title: { bn: "Twist 2: `compare_exchange_weak`", en: "Twist 2: Spurious Failure Loop" }, prompt: { bn: "লুপে `compare_exchange_weak` দিয়ে লক-ফ্রি max আপডেট লেখো।", en: "Implement a lock-free `fetch_max` loop with `compare_exchange_weak`." } },
    ],
    extraRefs: [REF_MIRI, REF_TREE_BORROWS],
  },
};

function mergeReadingRefs(base: ReadingRef[], extras?: ReadingRef[]): ReadingRef[] {
  if (!extras || extras.length === 0) return base;
  const seen = new Set(base.map((r) => r.url ?? r.title));
  const out = [...base];
  for (const r of extras) {
    const key = r.url ?? r.title;
    if (!seen.has(key)) {
      seen.add(key);
      out.push(r);
    }
  }
  return out;
}

export function applyRustEnrichment(lesson: LessonData): LessonData {
  const enrich = RUST_ENRICHMENTS[lesson.slug];
  if (!enrich) return lesson;

  const updatedTier = enrich.tierOverride ?? lesson.rustCurriculumTier;
  const updatedRefs = mergeReadingRefs(lesson.furtherReading, enrich.extraRefs);

  if (!lesson.deepChapter) {
    return {
      ...lesson,
      rustCurriculumTier: updatedTier,
      furtherReading: updatedRefs,
    };
  }

  const deep = lesson.deepChapter;
  const hasRustProbe = deep.advancedDive.blocks.some((b) =>
    /Rust Lens|Rust 2024|Tokio|Miri|Tree Borrows|Storage Lens/i.test(b.title.en) && /Probe/i.test(b.title.en),
  );
  const blocks = hasRustProbe
    ? deep.advancedDive.blocks
    : [...deep.advancedDive.blocks, enrich.interviewProbe];

  const practicePrompt = deep.practicePrompt
    ? {
        ...deep.practicePrompt,
        variationTwists:
          deep.practicePrompt.variationTwists && deep.practicePrompt.variationTwists.length > 0
            ? deep.practicePrompt.variationTwists
            : enrich.variationTwists,
      }
    : undefined;

  return {
    ...lesson,
    rustCurriculumTier: updatedTier,
    furtherReading: updatedRefs,
    deepChapter: {
      ...deep,
      advancedDive: {
        ...deep.advancedDive,
        blocks,
      },
      practicePrompt,
    },
  };
}
