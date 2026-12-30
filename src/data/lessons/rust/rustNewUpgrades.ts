import type { LessonData } from "@/types/content";

export const RUST_NEW_UPGRADE_LESSONS: LessonData[] = [
  // =========================================================================
  // NEW LESSON 31: Rust 2024 Edition Deep Dive
  // =========================================================================
  {
    slug: "rust-2024-edition-deep-dive",
    stageId: 1,
    order: 31,
    rustCurriculumTier: 2,
    codeMode: "rust-only",
    title: {
      bn: "Rust 2024 Edition গভীর বিশ্লেষণ: `unsafe extern`, `use<..>`, `let` Chains ও `env::set_var`",
      en: "Rust 2024 Edition Deep Dive: `unsafe extern`, `use<..>`, `let` Chains & `env::set_var`",
    },
    shortTitle: {
      bn: "Rust 2024 Edition",
      en: "Rust 2024 Edition",
    },
    summary: {
      bn: "Rust 1.85+-এর **Rust 2024 Edition**-এর সবচেয়ে গুরুত্বপূর্ণ নিরাপত্তা ও ergonomics পরিবর্তনসমূহ: **`unsafe extern \"C\"`**, **`std::env::set_var` এখন `unsafe`**, **RPIT `use<..>` precise lifetime capture**, **`let` chains** (`if let ... && let ...`), এবং `unsafe_op_in_unsafe_fn` — `cargo fix --edition` মাইগ্রেশনসহ।",
      en: "Master **Rust 2024 Edition** (Rust 1.85+): **`unsafe extern \"C\"`**, newly `unsafe` **`std::env::set_var`/`remove_var`**, **RPIT precise capturing (`use<..>`)**, **`let` chains**, and `unsafe_op_in_unsafe_fn`—with real soundness traps.",
    },
    readMinutes: 19,
    difficulty: "Intermediate",
    prerequisites: ["rust-lifetimes-mastery", "rust-traits-dyn-dispatch"],
    whyItMatters: {
      bn: "নতুন Rust 2024 প্রজেক্ট বা লাইব্রেরি পড়ার সময় হঠাৎ দেখবে `extern \"C\"` আর `std::env::set_var` এখন `unsafe` চায়, `impl Trait` রিটার্নে `use<'a, T>` আসছে, আর `if let Some(a) = x && let Some(b) = y` কাজ করছে! এগুলো শুধু সিনট্যাক্স নয় — মাল্টি-থ্রেডেড UB (যেমন `setenv` বনাম `getenv` রেস) এবং অস্পষ্ট FFI কন্ট্রাক্ট গোড়া থেকে বন্ধ করার বাস্তব আপগ্রেড।",
      en: "Rust 2024 closes long-standing soundness holes (`setenv` races in multithreaded tests, implicit FFI trust) while removing lifetime friction with RPIT `use<..>` and `let` chains. Knowing why each rule changed instantly levels up your Rust fluency.",
    },
    mentalModel: {
      heading: {
        bn: "স্পষ্টতার চুক্তি: 'নিরাপদ মনে হচ্ছে' থেকে 'কম্পাইলার-প্রমাণিত স্পষ্ট কন্ট্রাক্ট'",
        en: "Explicit Contracts: Replacing Implicit Assumptions With Audited Boundaries",
      },
      paragraphs: [
        {
          bn: "**`unsafe extern \"C\"`:** আগে যেকোনো ভুল FFI সিগনেচার লিখলেও `extern` ব্লকে কোনো `unsafe` লাগতো না। এখন পুরো `extern` ব্লকটাই `unsafe` — ভেতরের প্রতিটি ফাংশনকে স্পষ্টভাবে `safe fn` বা `unsafe fn` চিহ্নিত করে FFI অডিট সহজ করা যায়।",
          en: "**`unsafe extern \"C\"`:** Declaring foreign signatures is itself an unsafe promise—Rust 2024 marks the block `unsafe extern \"C\"` and lets authors annotate individually audited `safe fn` vs `unsafe fn` items.",
        },
        {
          bn: "**`std::env::set_var` / `remove_var` এখন `unsafe`:** Linux/POSIX-এ `setenv()` কল করলে অন্য থ্রেডের `getenv()` পয়েন্টার dangling হয়ে **UB / crash** ঘটাতে পারে! তাই Rust 2024 মাল্টি-থ্রেডেড প্রসেসে এনভায়রনমেন্ট মিউটেশনকে স্পষ্টভাবে `unsafe` ঘোষণা করেছে।",
          en: "**`env::set_var` is now `unsafe`:** POSIX forbids concurrent `setenv()`/`getenv()` across threads. Rust 2024 acknowledges this reality by marking global env mutation `unsafe`.",
        },
        {
          bn: "**RPIT Precise Capture (`use<..>`) ও `let` Chains:** এখন `fn foo<'a, 'b>(x: &'a str, y: &'b str) -> impl Display + use<'a>` লিখে কম্পাইলারকে ঠিক বলে দেওয়া যায় রিটার্ন করা `impl Trait` কোন লাইফটাইম ক্যাপচার করছে। আর `if let Some(a) = x && let Some(b) = y && a < b` নেস্টেড পিরামিড দূর করে!",
          en: "**RPIT `use<..>` & `let` chains:** Control exactly which lifetimes and generic types an `impl Trait` return captures (`use<'a>`), and flatten nested `if let` pyramids cleanly with `&&`.",
        },
      ],
      analogy: {
        bn: "আগে রান্নাঘরের দরজায় কোনো সতর্কতা সাইন ছিল না (`env::set_var`), ফলে একই সাথে দুজন শেফ মেনু বদলে ফেলত! Rust 2024 সেই বিপজ্জনক দরজায় স্পষ্ট লাল `unsafe` স্টিকার লাগিয়ে দিয়েছে।",
        en: "Rust 2024 puts clear hazard tape on doors that were always dangerous (`extern` blocks and `env::set_var`) while smoothing daily ergonomics (`let` chains, `use<..>`).",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "একটি Rust 2024 ইউনিট টেস্টে `cargo test` চালালে প্যারালাল টেস্ট থ্রেডগুলো চালু থাকা অবস্থায় `unsafe { std::env::set_var(\"API_KEY\", \"123\"); }` লেখা কি সম্পূর্ণ নিরাপদ?",
        en: "Inside a Rust 2024 `cargo test` suite running tests in parallel, is `unsafe { std::env::set_var(\"API_KEY\", \"123\"); }` actually sound?",
      },
      answer: {
        bn: "**না!!** `unsafe { ... }` কেবল কম্পাইলারকে চুপ করায় — প্যারালাল অন্য টেস্ট থ্রেড একই সময়ে `env::var()` কল করলে Linux/POSIX-এ এটি **আসল UB ও random segfault** ঘটাতে পারে! নিরাপদ ফিক্স: কনফিগ প্যারামিটার হিসেবে পাস করো অথবা `temp-env`/`serial_test` বা সিঙ্গেল-থ্রেডেড প্রসেস টেস্ট ব্যবহার করো।",
        en: "**No!!** Wrapping `set_var` in `unsafe` does NOT make it thread-safe! If another parallel test reads env vars concurrently, it is real UB on POSIX. Pass config explicitly or run isolated subprocess tests!",
      },
    },
    visualizerId: "rust-ownership-move",
    visualizerIntro: {
      bn: "RPIT `use<'a>` ক্যাপচার ও লাইফটাইম স্কোপ কীভাবে অনাবশ্যক বোরো লক করে না তা Ownership/Borrow ফ্লো ভিউতে দেখো।",
      en: "Track how precise borrowing and lifetime capture prevent unrelated variables from staying locked.",
    },
    codeExample: {
      title: {
        bn: "Rust 2024: `unsafe extern`, `use<'a>` RPIT ও `let` Chains",
        en: "Rust 2024: `unsafe extern`, `use<'a>` RPIT & `let` Chains",
      },
      description: {
        bn: "`Cargo.toml`-এ `edition = \"2024\"` রেখে কম্পাইলযোগ্য আধুনিক Rust প্যাটার্ন।",
        en: "Idiomatic Rust 2024 code requiring `edition = \"2024\"` (Rust 1.85+).",
      },
      c: {
        code: `// C counterpart: mutating env in multithreaded programs is UB in POSIX!
#include <stdlib.h>
int main(void) {
    // Only safe while strictly single-threaded!
    setenv("APP_MODE", "dev", 1);
    return 0;
}`,
        note: {
          bn: "C/POSIX-এই `setenv` ও `getenv` থ্রেড-সেফ নয় — সেই একই OS রিয়েলিটি Rust 2024-এ `unsafe` হিসেবে স্পষ্ট করা হয়েছে।",
          en: "POSIX explicitly warns `setenv` is not thread-safe—Rust 2024 mirrors that exact kernel/libc contract.",
        },
        runCmd: "gcc -O2 env_demo.c -o env_demo && ./env_demo",
      },
      rust: {
        code: `// Cargo.toml: edition = "2024" (Rust 1.85+)
use std::fmt::Display;

unsafe extern "C" {
    pub safe fn abs(n: i32) -> i32; // Audited safe FFI binding
}

// Precise capturing: ONLY borrows 'a, NOT 'b!
fn pick_first<'a, 'b>(a: &'a str, _b: &'b str) -> impl Display + use<'a> {
    a
}

fn check_pair(x: Option<i32>, y: Option<i32>) -> bool {
    // Rust 2024 let-chains: no nested pyramid!
    if let Some(a) = x && let Some(b) = y && a < b {
        return true;
    }
    false
}

fn main() {
    let other = String::from("temp");
    let borrowed = pick_first("hello", &other);
    drop(other); // Allowed because use<'a> did NOT capture 'b!
    println!("{borrowed} | abs={} | pair={}", abs(-7), check_pair(Some(1), Some(3)));
}`,
        note: {
          bn: "`unsafe extern \"C\"` ব্লকে `safe fn` লিখতে গেলে তোমাকে অবশ্যই যাচাই করতে হবে যে কোনো ইনপুটেই UB ঘটবে না!",
          en: "Only mark foreign functions `safe fn` inside `unsafe extern` after verifying total soundness across all inputs.",
        },
        runCmd: "cargo run",
      },
      csharp: {
        code: `// C# comparison: P/Invoke LibraryImport source-gen replaces raw extern guesswork
Console.WriteLine(Math.Abs(-7));`,
        note: {
          bn: "C# `.NET 7+` `LibraryImport` কম্পাইল-টাইম মার্শালিং অডিট করে; Rust 2024 `unsafe extern \"C\"` সেই একই FFI সচেতনতা জোরদার করে।",
          en: "Both ecosystems push FFI boundaries to be explicit and auditable.",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "`env::set_var` `unsafe` মানে 'চুপচাপ `unsafe{}` দাও' নয়!", en: "Don't blindly wrap `env::set_var` in `unsafe`" },
        detail: {
          bn: "প্যারালাল টেস্ট বা টোকিও ওয়ার্কার চালু থাকলে `set_var` আসল UB — ডিপেন্ডেন্সি ইনজেকশন/কনফিগ স্ট্রাক্ট পাস করো।",
          en: "Pass config structs instead of mutating process-global env vars under concurrency.",
        },
      },
      {
        title: { bn: "RPIT `use<..>` অকারণ লাইফটাইম ক্যাপচার বন্ধ করে", en: "Use `use<..>` for precise `impl Trait` captures" },
        detail: {
          bn: "Rust 2024-এ `-> impl Trait` ডিফল্টে সব জেনেরিক প্যারামিটার ক্যাপচার করে — তাই কলারকে মুক্ত রাখতে `use<'a>` দাও।",
          en: "Narrow captures explicitly with `use<'a>` so callers can drop unrelated borrows early.",
        },
      },
      {
        title: { bn: "`cargo fix --edition` বেশিরভাগ মাইগ্রেশন নিজে করে", en: "Migrate safely with `cargo fix --edition`" },
        detail: {
          bn: "তবে `unsafe extern` ও `unsafe_op_in_unsafe_fn` ফিক্সগুলো সবসময় হাতে রিভিউ করে `// SAFETY:` কমেন্ট লেখো।",
          en: "Always audit generated `unsafe` blocks and document `// SAFETY:` invariants.",
        },
      },
    ],
    tradeoffColumns: ["Rust 2021", "Rust 2024 Edition", "Best Practice"],
    tradeoffs: [
      {
        label: { bn: "FFI `extern`", en: "FFI `extern`" },
        c: { bn: "Safe-looking `extern \"C\"`", en: "Unmarked `extern \"C\"`" },
        rust: { bn: "`unsafe extern \"C\"` (`safe`/`unsafe fn`)", en: "`unsafe extern \"C\"`" },
        csharp: { bn: "Audit every signature + `// SAFETY:`", en: "Audit ABI + doc invariants" },
      },
      {
        label: { bn: "`env::set_var`", en: "`env::set_var`" },
        c: { bn: "Implicitly safe (soundness hole!)", en: "Safe (hidden UB!)" },
        rust: { bn: "Explicitly `unsafe`", en: "Explicitly `unsafe`" },
        csharp: { bn: "Pass config struct; mutate before threads", en: "DI config struct over globals" },
      },
      {
        label: { bn: "RPIT capture", en: "RPIT Capture" },
        c: { bn: "Lifetimes only", en: "Captured lifetimes only" },
        rust: { bn: "All params unless narrowed via `use<..>`", en: "All params unless `use<..>`" },
        csharp: { bn: "Explicit `use<'a>` for minimal borrows", en: "Use `use<'a>` in public APIs" },
      },
    ],
    quiz: [
      {
        id: "rs24-q1",
        question: {
          bn: "Rust 2024-এ `std::env::set_var` কে `unsafe` করা হয়েছে কেন?",
          en: "Why did Rust 2024 make `std::env::set_var` and `std::env::remove_var` `unsafe`?",
        },
        options: [
          { bn: "মাল্টি-থ্রেডেড প্রোগ্রামে অন্য থ্রেডের `getenv`/`env::var` কলের সাথে `setenv` চালালে POSIX-এ ডেটা রেস ও UB/ক্র্যাশ হতে পারে!", en: "Concurrent `setenv`/`getenv` across threads is UB/data-race on POSIX platforms!" },
          { bn: "এটি মেমোরি লিক করে", en: "It always leaks memory" },
          { bn: "Windows-এ env var নেই", en: "Windows lacks env vars" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "এমনকি `cargo test`-ও ডিফল্টে প্যারালাল থ্রেড চালায় — তাই টেস্টে `unsafe { env::set_var(...) }` লিখলেও সেটি আনসাউন্ড!",
          en: "Even `cargo test` spawns multiple threads by default; avoid mutating global env vars in parallel tests.",
        },
      },
      {
        id: "rs24-q2",
        question: {
          bn: "একটি Rust 2024 লাইব্রেরি ফাংশন `fn bar<'a, 'b>(a: &'a str, b: &'b str) -> impl Display` লিখলে এবং কলার `let r = bar(&s1, &s2); drop(s2);` করলে কম্পাইল এরর আসতে পারে কেন?",
          en: "In Rust 2024, why might `fn bar<'a, 'b>(a: &'a str, b: &'b str) -> impl Display` prevent dropping `s2` even if `bar` only returns `a`?",
        },
        options: [
          { bn: "Rust 2024-এ RPIT ডিফল্টে **সব** ইন-স্কোপ জেনেরিক ও লাইফটাইম (`'a` ও `'b`) ক্যাপচার করে — সমাধান: **`+ use<'a>`**!", en: "Rust 2024 RPIT captures all in-scope lifetimes by default — narrow it explicitly with **`+ use<'a>`**!" },
          { bn: "`Display` `'static` চায়", en: "`Display` requires `'static`" },
          { bn: "`drop()` অবৈধ", en: "`drop()` cannot run on `&str`" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "Precise capturing syntax `use<'a>` দিয়ে স্পষ্টভাবে শুধু ব্যবহৃত লাইফটাইম ক্যাপচার করা যায়।",
          en: "Explicit `use<'a>` keeps callers free to drop uncaptured borrows immediately.",
        },
      },
      {
        id: "rs24-q3",
        question: {
          bn: "Rust 2024-এ `unsafe fn foo(p: *const i32) { let x = *p; }` লিখলে কম্পাইলার কী করবে?",
          en: "In Rust 2024, what happens to `unsafe fn foo(p: *const i32) { let x = *p; }` without an inner `unsafe { }` block?",
        },
        options: [
          { bn: "নীরবে কম্পাইল হবে", en: "Compiles silently" },
          { bn: "`unsafe_op_in_unsafe_fn` warn-by-default/error — `unsafe fn`-এর ভেতরেও প্রতি অনিরাপদ অপারেশন আলাদা `unsafe { }` ব্লকে মুড়তে হয়!", en: "`unsafe_op_in_unsafe_fn` warns by default so unsafe operations inside an `unsafe fn` must be wrapped explicitly in `unsafe { }`!" },
          { bn: "স্বয়ংক্রিয়ভাবে `Mutex` বসাবে", en: "Inserts an implicit `Mutex`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "এতে বড় `unsafe fn`-এর কোন ৩টি লাইন সত্যিই unsafe তা রিভিউয়ার এক নজরে বুঝতে পারে।",
          en: "Separating the unsafe caller contract from individual unsafe operations makes audits far safer.",
        },
      },
      {
        id: "rs24-q4",
        question: {
          bn: "`unsafe extern \"C\"` ব্লকে কোন ফাংশনটি `pub safe fn` চিহ্নিত করা **ভুল**?",
          en: "Inside `unsafe extern \"C\"`, which function is UNSOUND to mark `pub safe fn`?",
        },
        options: [
          { bn: "`fn sqrt(x: f64) -> f64` (যে কোনো `f64`-এ নিরাপদ)", en: "`fn sqrt(x: f64) -> f64`" },
          { bn: "`fn strlen(s: *const c_char) -> usize` (যদি `NULL` বা নন-NUL-টার্মিনেটেড পয়েন্টার দিলে UB হয়!)", en: "`fn strlen(s: *const c_char) -> usize` (UB on null or unterminated pointers!)" },
          { bn: "`fn getpid() -> i32`", en: "`fn getpid() -> i32`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "যে C ফাংশনে কোনো পয়েন্টার/প্রিকন্ডিশন ভাঙলে UB হতে পারে, সেটি সবসময় `unsafe fn` রাখতে হবে!",
          en: "Mark any foreign function with preconditions as `unsafe fn`.",
        },
      },
      {
        id: "rs24-q5",
        question: {
          bn: "Rust 2024 `let` chains-এ কোনটি বৈধ ও ক্লিন সিনট্যাক্স?",
          en: "Which Rust 2024 `let` chain syntax eliminates deeply nested `if let` blocks?",
        },
        options: [
          { bn: "`if let Some(a) = x && let Some(b) = y && a > b { ... }`", en: "`if let Some(a) = x && let Some(b) = y && a > b { ... }`" },
          { bn: "`if let Some(a) = x || let Some(b) = y { ... }`", en: "`if let Some(a) = x || let Some(b) = y { ... }`" },
          { bn: "`while a = Some(1) { ... }`", en: "`while a = Some(1) { ... }`" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "`let` chains কেবল `&&` (logical AND) দিয়ে শর্ট-সার্কিট করে — `||`-এ বাইন্ডিংগুলো নিশ্চিত না থাকায় অনুমোদিত নয়।",
          en: "Only `&&` guarantees all prior `let` bindings stay initialized in the `if` body.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Rust 2024 Edition Guide",
        author: "The Rust Project",
        section: { bn: "অফিশিয়াল মাইগ্রেশন গাইড (`unsafe extern`, `env::set_var`, RPIT `use<..>`, `let` chains)", en: "Official Rust 2024 edition guide" },
        isFree: true,
        url: "https://doc.rust-lang.org/edition-guide/rust-2024/index.html",
      },
      {
        title: "Unsafe extern blocks — Rust 2024 Guide",
        author: "The Rust Project",
        section: { bn: "`unsafe extern \"C\"` ও `missing_unsafe_on_extern` lint", en: "`unsafe extern` syntax & migration" },
        isFree: true,
        url: "https://doc.rust-lang.org/edition-guide/rust-2024/unsafe-extern-blocks.html",
      },
      {
        title: "Newly unsafe functions (`env::set_var`)",
        author: "The Rust Project",
        section: { bn: "কেন `set_var`/`remove_var` এখন `unsafe`", en: "Why global env mutation is now `unsafe`" },
        isFree: true,
        url: "https://doc.rust-lang.org/edition-guide/rust-2024/newly-unsafe-functions.html",
      },
      {
        title: "RPIT Lifetime Capture Rules (`use<..>`)",
        author: "The Rust Project",
        section: { bn: "RFC 3498 precise capturing syntax", en: "RFC 3498 precise capturing syntax" },
        isFree: true,
        url: "https://doc.rust-lang.org/edition-guide/rust-2024/rpit-lifetime-capture.html",
      },
    ],
    deepChapter: {
      primer: {
        title: { bn: "Rust 2024-এর ৪টি মূল ধারণা", en: "4 Core Rust 2024 Concepts" },
        intro: { bn: "আগের কোডবেস আপগ্রেড করার আগে এই ৪টি পরিবর্তন স্পষ্ট রাখো।", en: "Know these four changes before running `cargo fix --edition`." },
        terms: [
          { term: "unsafe extern", meaning: { bn: "বিদেশী ABI সিগনেচার ঘোষণা নিজেই `unsafe` প্রতিশ্রুতি।", en: "Marks foreign declaration blocks explicitly `unsafe`." } },
          { term: "use<..> (RPIT)", meaning: { bn: "`impl Trait` রিটার্নে কোন লাইফটাইম/টাইপ ক্যাপচার হবে তার স্পষ্ট তালিকা।", en: "Precise capturing list for Return-Position `impl Trait`." } },
          { term: "let chains", meaning: { bn: "`&&` দিয়ে একাধিক `if let` শর্ত এক লাইনে জোড়া লাগানো।", en: "Chains `let` patterns and booleans via `&&`." } },
          { term: "unsafe_op_in_unsafe_fn", meaning: { bn: "`unsafe fn`-এর ভেতরেও প্রতিটি অনিরাপদ অপারেশন আলাদা `unsafe {}`-এ রাখা।", en: "Requires inner `unsafe {}` blocks even inside `unsafe fn`." } },
        ],
      },
      naiveExample: {
        heading: { bn: "নাইভ কোড: প্যারালাল টেস্টে `unsafe { env::set_var(...) }`", en: "Naive Fix: Wrapping `env::set_var` Blindly in `unsafe`" },
        intro: { bn: "কম্পাইল এরর সরানোর জন্য অনেকেই `unsafe` লাগিয়ে রেখে দেয় — অথচ প্যারালাল টেস্টে এটি সত্যিকারের UB!", en: "Silencing the compiler error leaves a real POSIX race condition alive!" },
        lang: "rust",
        code: `#[test]
fn test_prod_mode() {
    // UNSOUND: runs concurrently with other tests calling env::var("MODE")!
    unsafe { std::env::set_var("MODE", "prod"); }
    assert_eq!(load_mode(), "prod");
}`,
        output: `Intermittent flaky test failure or SIGSEGV on glibc under parallel cargo test!`,
        whyItFailed: [
          { bn: "`cargo test` একই প্রসেসে একাধিক থ্রেড চালায়।", en: "`cargo test` executes unit tests concurrently across threads." },
          { bn: "সমাধান: `fn load_mode_from(mode: Option<&str>)` লিখে ডিপেন্ডেন্সি ইনজেক্ট করো।", en: "Inject config values directly instead of mutating process-global env." },
        ],
      },
      microSteps: [
        {
          stepTitle: { bn: "ধাপ ১: কনফিগ ইনজেকশন দিয়ে `unsafe` পুরোপুরি মুছে ফেলো", en: "Step 1: Inject Config & Delete `unsafe`" },
          explain: { bn: "পিওর ফাংশন টেস্ট করো — কোনো গ্লোবাল স্টেট বা রেস কন্ডিশন নেই!", en: "Test pure config resolution without touching process env." },
          lang: "rust",
          code: `fn resolve_mode(raw: Option<&str>) -> &str {
    raw.unwrap_or("dev")
}
#[test]
fn test_prod_mode() {
    assert_eq!(resolve_mode(Some("prod")), "prod");
}`,
          output: `test test_prod_mode ... ok (100% deterministic, zero unsafe!)`,
          breakdown: [{ bn: "ভালো Rust কোড `unsafe` লুকায় না — আর্কিটেকচার দিয়ে সেটি এড়িয়ে চলে।", en: "Idiomatic Rust eliminates unnecessary `unsafe` through clean API seams." }],
        },
      ],
      traps: [
        {
          title: { bn: "Trap 1: পাবলিক API-তে `use<..>` বাদ দিয়ে কলার ভাঙা", en: "Trap 1: Accidental Over-Capture in RPIT" },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `fn first<'a, 'b>(a: &'a str, _b: &'b str) -> impl std::fmt::Display { a }`,
          errorOutput: `error[E0505]: cannot move out of 's2' because it is borrowed`,
          correctCode: `fn first<'a, 'b>(a: &'a str, _b: &'b str) -> impl std::fmt::Display + use<'a> { a }`,
          explanation: { bn: "Rust 2024-এ `use<'a>` দিয়ে শুধু `'a` ক্যাপচার নিশ্চিত করো।", en: "Narrow return lifetimes explicitly with `use<'a>`." },
        },
        {
          title: { bn: "Trap 2: `unsafe extern`-এ ভুলভাবে `safe fn` দেওয়া", en: "Trap 2: Marking Precondition FFI as `safe fn`" },
          severity: "security",
          lang: "rust",
          incorrectCode: `unsafe extern "C" {
    pub safe fn strlen(s: *const std::ffi::c_char) -> usize; // UNSOUND!
}`,
          errorOutput: `Soundness bug: safe callers can pass null or invalid pointers!`,
          correctCode: `unsafe extern "C" {
    pub unsafe fn strlen(s: *const std::ffi::c_char) -> usize;
}`,
          explanation: { bn: "পয়েন্টার ভ্যালিডিটি দাবি করে এমন যেকোনো C ফাংশনকে `unsafe fn` রাখো।", en: "Any foreign function with pointer/memory preconditions must remain `unsafe fn`." },
        },
        {
          title: { bn: "Trap 3: `gen` এখন reserved keyword", en: "Trap 3: Using `gen` as an Identifier" },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `let gen = 42; // Fails on edition = "2024"!`,
          errorOutput: `error: expected identifier, found reserved keyword 'gen'`,
          correctCode: `let generator = 42; // Or raw identifier r#gen`,
          explanation: { bn: "ভবিষ্যৎ generator ব্লকের জন্য Rust 2024 `gen` কিওয়ার্ড রিজার্ভ করেছে।", en: "Rename `gen` variables or escape with `r#gen` when migrating." },
        },
      ],
      advancedDive: {
        heading: { bn: "Mid / Senior / Staff+ ইন্টারভিউ Follow-Up Probes", en: "Mid / Senior / Staff+ Interview Follow-Up Probes" },
        intro: { bn: "মডার্ন Rust ইন্টারভিউতে সংস্করণ-পরিবর্তনের পেছনের *soundness* কারণ জানতে চায়:", en: "Expect soundness-focused probes around Rust 2024:" },
        blocks: [
          {
            title: { bn: "Mid Probe: `use<..>` বনাম Explicit Named Return Struct", en: "Mid Probe: `impl Trait + use<..>` vs Named Types" },
            body: { bn: "পাবলিক ক্রেটে RPIT অত্যাধিক ফ্লেক্সিবল কিন্তু কলারে নাম লেখা যায় না এবং অটোট্রেইট (`Send`/`Sync`) লিক হতে পারে — বড় লাইব্রেরিতে কখন explicit struct ভালো?", en: "Named structs stabilize `Send`/`Sync` guarantees and readable docs; use `impl Trait + use<..>` for lean internal/iterator helpers." },
          },
          {
            title: { bn: "Senior Probe: Edition Compatibility Across Crates", en: "Senior Probe: Mixing 2021 & 2024 Crates" },
            body: { bn: "একটি workspace-এ কিছু crate `edition = \"2021\"` ও কিছু `edition = \"2024\"` একসাথে কম্পাইল হয় কীভাবে? (সব এডিশন একই MIR/HIR ও ABI শেয়ার করে — শুধু ফ্রন্টএন্ড পার্সিং ও লিন্ট আলাদা!)", en: "Editions compile into the exact same HIR/MIR/ABI, allowing incremental crate-by-crate migration." },
          },
        ],
        checklist: [
          { bn: "`Cargo.toml`-এ `edition = \"2024\"` ও CI-তে `cargo clippy -- -D warnings`।", en: "Adopt `edition = \"2024\"` and enforce Clippy cleanly." },
          { bn: "প্রতিটি `unsafe extern` ও `env::set_var` কলে `// SAFETY:` কমেন্ট রাখো।", en: "Document every `// SAFETY:` invariant explicitly." },
        ],
      },
      practicePrompt: {
        title: { bn: "প্র্যাকটিস: Clean Config Loader (Zero `unsafe`)", en: "Practice: Refactor Unsafe Env Test to DI" },
        prompt: {
          bn: "একটি `load_timeout()` ফাংশন লেখো যা `fn from_env(get: impl Fn(&str) -> Option<String>)` ট্রিক দিয়ে টেস্টে কোনো `env::set_var` ছাড়াই কাজ করে।",
          en: "Design a config loader taking `impl Fn(&str) -> Option<String>` so unit tests never touch `env::set_var`.",
        },
        hint: {
          bn: "প্রোডাকশনে `|k| std::env::var(k).ok()` পাস করো; টেস্টে ছোট `match` ক্লোজার!",
          en: "Pass `|k| env::var(k).ok()` in `main` and a pure closure in tests.",
        },
        lang: "rust",
        sampleSolution: `fn load_timeout(get: impl Fn(&str) -> Option<String>) -> u64 {
    get("TIMEOUT_MS").and_then(|v| v.parse().ok()).unwrap_or(3000)
}
#[test]
fn parses_custom() {
    assert_eq!(load_timeout(|k| (k == "TIMEOUT_MS").then(|| "750".into())), 750);
}`,
        variationTwists: [
          { title: { bn: "Twist 1: Add `let` Chain", en: "Twist 1: Rust 2024 `let` Chain" }, prompt: { bn: "`if let Some(raw) = get(\"TIMEOUT_MS\") && let Ok(ms) = raw.parse::<u64>() && ms > 0` দিয়ে নেস্টিং সরাও।", en: "Flatten parsing and validation using a single Rust 2024 `let` chain." } },
          { title: { bn: "Twist 2: Precise `use<..>`", en: "Twist 2: `use<'a>` Lifetime" }, prompt: { bn: "একটি হেল্পার লেখো যা দুটি `&str` নিয়ে শুধু প্রথমটি `impl Display + use<'a>` রিটার্ন করে।", en: "Prove dropping the second input works with `+ use<'a>`." } },
        ],
      },
      nextBridge: {
        text: {
          bn: "Rust 2024 হাতে! এবার চলো Async Rust-এর সবচেয়ে কুখ্যাত ২টি প্রোডাকশন বাগ — **`Pin`/`Unpin`** ও **`tokio::select!` Cancellation Safety** — গভীরভাবে ভেঙে দেখি।",
          en: "Next, conquer Async Rust's toughest production traps: **`Pin`/`Unpin`** and **`tokio::select!` cancellation safety**.",
        },
        nextSlug: "rust-pin-cancel-safety-tokio",
        nextTitle: { bn: "Pin/Unpin ও Cancel Safety", en: "Pin/Unpin & Cancel Safety" },
      },
    },
  },

  // =========================================================================
  // NEW LESSON 32: Async Cancellation Safety, Pin/Unpin & Tokio Pitfalls
  // =========================================================================
  {
    slug: "rust-pin-cancel-safety-tokio",
    stageId: 2,
    order: 32,
    rustCurriculumTier: 4,
    codeMode: "rust-only",
    title: {
      bn: "Async Rust: `Pin`/`Unpin`, `tokio::select!` Cancellation Safety ও `Mutex` Across `.await`",
      en: "Async Rust: `Pin`/`Unpin`, `tokio::select!` Cancellation Safety & `Mutex` Across `.await`",
    },
    shortTitle: {
      bn: "Pin & Cancel Safety",
      en: "Pin & Cancel Safety",
    },
    summary: {
      bn: "কেন `async fn` নিজেই একটি self-referential স্টেট মেশিন, কেন **`Pin<&mut Self>`** মেমোরি নড়তে দেয় না, **`tokio::select!`**-এ কীভাবে ডেটা ও কিউ-পজিশন হারায় (**cancel safety**), এবং **`std::sync::Mutex` বনাম `tokio::sync::Mutex`** across `.await` — রিয়েল প্রোডাকশন ফিক্সসহ।",
      en: "Demystify self-referential async state machines, **`Pin`/`Unpin`**, **`tokio::select!` cancellation safety** (dropped futures, `write_all` corruption, `Mutex::lock()` fairness queue loss), and **`std::sync::Mutex` vs `tokio::sync::Mutex`** across `.await`.",
    },
    readMinutes: 23,
    difficulty: "Advanced",
    prerequisites: ["rust-async-tokio", "rust-smart-pointers"],
    whyItMatters: {
      bn: "Rust-এ কোনো async প্রোডাকশন বাগ সবচেয়ে বেশি ঘুম কেড়ে নেয় তা Borrow Checker নয় — তা হলো **silent data loss inside `tokio::select!`**, **`tokio::time::timeout` দিয়ে cancel-unsafe `write_all` কেটে ফেলা**, এবং **`MutexGuard` `.await`-এর ওপারে ধরে রেখে পুরো সার্ভিস হ্যাং করে দেওয়া!**",
      en: "The scariest bugs in production async Rust compile cleanly: silent data loss in `tokio::select!`, half-written frames dropped by `timeout()`, and lock guards held across `.await` stalling every worker task.",
    },
    mentalModel: {
      heading: {
        bn: "রিসিট-ছাড়া বাতিল: Rust-এ Future ক্যান্সেল মানেই `drop()` — কোনো রোলব্যাক নিজে থেকে হয় না!",
        en: "Cancellation Is Just `drop()`: No Hidden Runtime Unwind or Rollback",
      },
      paragraphs: [
        {
          bn: "**`Pin`/`Unpin` কেন দরকার:** কম্পাইলার প্রতিটি `async fn`-কে একটি `enum` স্টেট মেশিনে রূপান্তর করে। একটি লোকাল রেফারেন্স (`let x = ...; foo(&x).await;`) যদি `.await`-এর ওপারে বেঁচে থাকে, স্টেট মেশিনটি **self-referential** হয়ে যায়! মেমোরিতে সেটি নড়ে গেলে (`mem::swap`/move) ইন্টারনাল পয়েন্টার dangling হয়ে যেত — `Pin` গ্যারান্টি দেয় একবার পোল শুরু হলে সেটি আর নড়বে না (যদি না `T: Unpin` হয়)।",
          en: "**Why `Pin`/`Unpin` exists:** Locals borrowed across `.await` turn async state machines self-referential. Moving one would leave an internal pointer dangling—`Pin` guarantees address stability until `Drop` (unless `T: Unpin`).",
        },
        {
          bn: "**Cancel Safety (`tokio::select!`):** দুটি ব্রাঞ্চ রেস করলে যে ব্রাঞ্চটি হারে, Tokio সেটি তাৎক্ষণিকভাবে **`drop()`** করে দেয়! `mpsc::Receiver::recv()` **cancel-safe** (কারণ মেসেজ চ্যানেলেই থাকে), কিন্তু `AsyncWriteExt::write_all`, `AsyncBufReadExt::read_line` (কিছু ক্ষেত্রে), ও `tokio::sync::Mutex::lock()` (queue fairness হারায়!) **cancel-unsafe**!",
          en: "**Cancel safety:** When a `select!` branch loses (or a `timeout` fires), Tokio immediately drops its future. `mpsc::Receiver::recv()` is cancel-safe, whereas `write_all()` can stop mid-frame and `Mutex::lock()` loses its fairness queue slot!",
        },
        {
          bn: "**`std::sync::Mutex` vs `tokio::sync::Mutex`:** শুধু ইন-মেমোরি `HashMap`/কাউন্টার আপডেট করার জন্য (যেখানে ভেতরে কোনো `.await` নেই!) `std::sync::Mutex` অনেক দ্রুত এবং নিরাপদ। **কখনোই** `.await`-এর ওপারে লক গার্ড ধরে রেখো না — গার্ডটি ছোট `{ ... }` ব্লকে ছেড়ে দাও অথবা Actor (`mpsc`) ব্যবহার করো!",
          en: "**`std::sync::Mutex` vs `tokio::sync::Mutex`:** For pure in-memory critical sections with no `.await`, prefer `std::sync::Mutex` (faster, zero async overhead). Never hold locks across slow `.await` calls—scope guards tightly or use an actor task with channels!",
        },
      ],
      analogy: {
        bn: "`write_all` কে `select!` বা `timeout`-এ রাখা মানে ডেলিভারি ম্যানকে অর্ধেক আসবাবপত্র ঘরে ঢুকিয়েই মাঝপথে বের করে দেওয়া — ফ্লোরটা ছড়িয়ে-ছিটিয়ে নষ্ট হয়ে থাকবে!",
        en: "Racing `write_all` inside `select!` is like pulling the mover out of your doorway halfway through carrying the sofa.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "একটি `tokio::select!` লুপে দুটি ব্রাঞ্চ আছে: (১) `rx.recv()` ও (২) `stream.write_all(&frame)`। `rx.recv()` জিতে গেলে `write_all(&frame)`-এর কী হবে?",
        en: "Inside a `tokio::select!` loop racing `rx.recv()` against `stream.write_all(&frame)`, what happens when `rx.recv()` wins?",
      },
      answer: {
        bn: "`write_all(&frame)` ফিউচারটি সাথে সাথে **`drop()`** হয়ে যায় — হয়তো ততক্ষণে `frame`-এর **অর্ধেক বাইট** TCP সকেটে চলে গেছে, বাকি অর্ধেক চিরতরে হারিয়ে গেল! পুরো প্রোটোকল ফ্রেম **নীরবে করাপ্ট** হবে!",
        en: "The `write_all` future is immediately **dropped**—potentially after sending half the bytes over TCP—permanently corrupting the stream framing!",
      },
    },
    visualizerId: "csharp-async-flow",
    visualizerIntro: {
      bn: "async স্টেট মেশিনের সাসপেন্ড/পোল/ড্রপ জীবনচক্র ধাপে ধাপে দেখো — ঠিক কোথায় `drop()` ক্যান্সেলেশন ঘটে!",
      en: "Step through an async state machine's poll/suspend/drop lifecycle to see exactly where cancellation fires.",
    },
    codeExample: {
      title: {
        bn: "Cancel-Safe Tokio Pattern: Short Mutex Scope + `mpsc::reserve()`",
        en: "Cancel-Safe Tokio Pattern: Short Mutex Scope + `mpsc::reserve()`",
      },
      description: {
        bn: "`.await`-এর আগে লক ছেড়ে দেওয়া এবং `tokio::select!`-এ `write_all` না রেখে আলাদা টাস্ক/চ্যানেল ব্যবহার করা।",
        en: "Release locks before `.await` and isolate cancel-unsafe writes inside dedicated tasks.",
      },
      c: {
        code: `// C counterpart: explicit state machine keeps partial write progress outside select
// (Unlike Rust futures, C forces you to store 'sent' offset in your struct explicitly!)
struct conn { char buf[256]; size_t sent, len; };`,
        note: {
          bn: "C `epoll` লুপে `sent` অফসেট ম্যানুয়ালি `conn` স্ট্রাক্টে থাকে বলে ইভেন্ট মিস হয় না — Rust-এও cancel-unsafe অপারেশনে স্টেট ফিউচারের বাইরে রাখতে হয়!",
          en: "Storing write progress inside a persistent struct—not an ephemeral future—is the exact same principle behind C `epoll` loops.",
        },
        runCmd: "gcc -c conn.c",
      },
      rust: {
        code: `use std::sync::{Arc, Mutex}; // Fast sync mutex — NEVER held across .await!
use tokio::sync::mpsc;

async fn handle_work(
    counter: Arc<Mutex<u64>>,
    mut rx: mpsc::Receiver<String>,
    tx: mpsc::Sender<String>,
) {
    loop {
        tokio::select! {
            // Cancel-safe: mpsc::Receiver::recv keeps unread msgs in the channel!
            Some(msg) = rx.recv() => {
                // Scope lock tightly so guard drops BEFORE any .await!
                let id = {
                    let mut c = counter.lock().expect("poisoned");
                    *c += 1;
                    *c
                }; // std::sync::MutexGuard dropped here!

                // Safe async send outside the lock
                let _ = tx.send(format!("#{id}: {msg}")).await;
            }
            else => break,
        }
    }
}`,
        note: {
          bn: "`std::sync::MutexGuard` `!Send` হওয়ায় যদি ভুল করে `.await`-এর ওপারে ধরে রাখো, `tokio::spawn` কম্পাইল-টাইমেই তোমাকে বাঁচিয়ে দেবে!",
          en: "`std::sync::MutexGuard` is `!Send`, so `tokio::spawn` catches accidental locks across `.await` at compile time!",
        },
        runCmd: "cargo test",
      },
      csharp: {
        code: `// C# comparison: SemaphoreSlim for async, never lock() across await (CS1996)
private readonly SemaphoreSlim _sem = new(1, 1);`,
        note: {
          bn: "C# `lock` ব্লকে `await` কম্পাইল-এরর (`CS1996`); Rust `std::sync::Mutex`ও `!Send` দিয়ে একই বিপদ আটকায় — কিন্তু `tokio::sync::Mutex` ব্যবহার করলে লক-স্কোপ নিজেকেই ছোট রাখতে হয়!",
          en: "C# forbids `await` in `lock`; Rust's `std::sync::Mutex` blocks it under `tokio::spawn`, while `tokio::sync::Mutex` demands disciplined scoping.",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "`tokio::select!` মানেই cancel-safe চেকলিস্ট যাচাই করা", en: "Audit every `select!` branch for cancel safety" },
        detail: {
          bn: "কোনো branch-এ `write_all` বা মাল্টি-স্টেপ লজিক থাকলে সেটিকে `tokio::spawn` টাস্কে সরিয়ে চ্যানেলে কথা বলো।",
          en: "Keep `write_all` and transactions inside dedicated tasks or persistent state machines.",
        },
      },
      {
        title: { bn: "পিওর ডেটায় `std::sync::Mutex`, `.await`-এর আগে `{}` স্কোপে ড্রপ", en: "Prefer `std::sync::Mutex` with tight scopes" },
        detail: {
          bn: "`tokio::sync::Mutex` কেবল তখনই যখন লক ধরেই async I/O করতেই হবে — এবং মনে রেখো `.lock().await` `select!`-এ fairness হারায়।",
          en: "Use `tokio::sync::Mutex` sparingly and watch for queue-position loss under `select!`.",
        },
      },
      {
        title: { bn: "`Pin` কেবল `!Unpin` self-referential ফিউচার আটকায়", en: "Understand `Pin` as an address-stability contract" },
        detail: {
          bn: "স্ট্যাকে পিন করতে `std::pin::pin!(fut)` (বা `tokio::pin!`) ব্যবহার করো — কাঁচা `unsafe { Pin::new_unchecked(...) }` এড়িয়ে চলো।",
          en: "Prefer safe `pin!()` / `Box::pin()` over manual `Pin::new_unchecked`.",
        },
      },
    ],
    tradeoffColumns: ["std::sync::Mutex", "tokio::sync::Mutex", "Actor (mpsc task)"],
    tradeoffs: [
      {
        label: { bn: "Hold across `.await`?", en: "Across `.await`?" },
        c: { bn: "না (`!Send`)", en: "No (`!Send`)" },
        rust: { bn: "হ্যাঁ (কিন্তু contention ঝুঁকি!)", en: "Yes (contention risk)" },
        csharp: { bn: "দরকার নেই (এক টাস্কের মালিকানা)", en: "N/A (single-task owner)" },
      },
      {
        label: { bn: "Cancel safety in `select!`", en: "In `tokio::select!`" },
        c: { bn: "ব্লক করে (কখনো `select!` নয়)", en: "Sync only" },
        rust: { bn: "ফায়ারনেস কিউ পজিশন হারায়!", en: "Loses queue fairness!" },
        csharp: { bn: "`rx.recv()` সম্পূর্ণ cancel-safe", en: "`rx.recv()` is cancel-safe" },
      },
      {
        label: { bn: "Speed / Overhead", en: "Overhead" },
        c: { bn: "সবচেয়ে দ্রুত", en: "Fastest" },
        rust: { bn: "বেশি (async wait queue)", en: "Higher async queue cost" },
        csharp: { bn: "মাঝারি (ম্যাসেজ কিউ)", en: "Clean & lock-free design" },
      },
    ],
    quiz: [
      {
        id: "rspin-q1",
        question: {
          bn: "Tokio ডক অনুযায়ী নিচের কোন অপারেশনটি `tokio::select!` ব্রাঞ্চে **cancel-safe**?",
          en: "According to Tokio's official docs, which operation IS **cancel-safe** inside `tokio::select!`?",
        },
        options: [
          { bn: "`tokio::sync::mpsc::Receiver::recv`", en: "`tokio::sync::mpsc::Receiver::recv`" },
          { bn: "`AsyncWriteExt::write_all`", en: "`AsyncWriteExt::write_all`" },
          { bn: "`tokio::sync::Mutex::lock` (fairness queue হারানোর কারণে)", en: "`tokio::sync::Mutex::lock`" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "চ্যানেলের মেসেজ ফিউচারের বাইরে কিউতে থাকে — তাই `recv()` ড্রপ হলেও একটি মেসেজও হারায় না!",
          en: "`mpsc::Receiver::recv` holds state in the channel, never inside the future.",
        },
      },
      {
        id: "rspin-q2",
        question: {
          bn: "একটি `async fn` স্টেট মেশিনকে `Pin<&mut Self>` দিয়ে পোল করতে হয় কেন?",
          en: "Why does `Future::poll` take `Pin<&mut Self>` instead of `&mut Self`?",
        },
        options: [
          { bn: "`.await`-এর ওপারে লোকাল ভ্যারিয়েবলের রেফারেন্স থাকলে ফিউচার self-referential হয় — মুভ হলে dangling pointer হতো, `Pin` ঠিকানা স্থির রাখে!", en: "Locals borrowed across `.await` create self-referential pointers; `Pin` guarantees the future will not move in memory!" },
          { bn: "GC-কে অবজেক্ট সরাতে না দেওয়ার জন্য", en: "To stop the Rust garbage collector" },
          { bn: "CPU cache line-এ রাখার জন্য", en: "For L1 cache alignment only" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "সাধারণ টাইপ (`i32`, `String`, `Vec`) হলো `Unpin` — কেবল compiler-generated self-referential ফিউচারের জন্যই `Pin` আসল রক্ষা-কবচ।",
          en: "Most types are `Unpin`; `Pin` specifically protects self-referential `!Unpin` futures.",
        },
      },
      {
        id: "rspin-q3",
        question: {
          bn: "তোমার async টাস্কটি একটি `HashMap`-এ ডেটা রাখে (ভেতরে কোনো `.await` নেই)। `tokio::sync::Mutex` নাকি `std::sync::Mutex` ব্যবহার করবে?",
          en: "Shared async state is a plain `HashMap` updated synchronously with no `.await` while locked. Which mutex is best?",
        },
        options: [
          { bn: "`std::sync::Mutex` (অনেক দ্রুত, লক স্কোপ ছোট রেখে `.await`-এর আগেই ড্রপ করো)", en: "`std::sync::Mutex` — faster and catches accidental `.await` holds at compile time via `!Send`" },
          { bn: "সবসময় `tokio::sync::Mutex`", en: "Always `tokio::sync::Mutex` inside async code" },
          { bn: "`RefCell`", en: "`RefCell`" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "Tokio ডক স্পষ্টভাবে বলে: `.await`-এর ওপারে লক না ধরলে `std::sync::Mutex` (বা `parking_lot::Mutex`) সেরা!",
          en: "Tokio's official shared-state guide recommends `std::sync::Mutex` whenever guards drop before `.await`.",
        },
      },
      {
        id: "rspin-q4",
        question: {
          bn: "একটি `tokio::sync::MutexGuard` ধরে `.await` করার সময় যদি `tokio::time::timeout` ফায়ার হয় এবং ফিউচারটি ড্রপ হয়ে যায়, কী ঝুঁকি থাকে?",
          en: "If a future holding a `tokio::sync::MutexGuard` across `.await` is cancelled by `tokio::time::timeout`, what happens?",
        },
        options: [
          { bn: "লকটি চিরতরে ডেডলক হয়ে যায়", en: "The mutex stays permanently locked forever" },
          { bn: "গার্ড ড্রপ হওয়ায় লক রিলিজ হয় — **কিন্তু শেয়ার্ড ডেটা অর্ধেক পরিবর্তিত (logically inconsistent) অবস্থায় থেকে যেতে পারে!**", en: "Dropping the guard unlocks the mutex, **but shared state can remain half-mutated / logically inconsistent!**" },
          { bn: "Tokio স্বয়ংক্রিয়ভাবে রোলব্যাক করে", en: "Tokio rolls back mutated memory" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "মেমোরি সেফটি ভাঙে না, কিন্তু লজিক্যাল ইনভ্যারিয়েন্ট ভেঙে যায়! তাই গুরুত্বপূর্ণ আপডেট স্পন করা টাস্কে বা অ্যাটমিক ট্রানজ্যাকশনে করো।",
          en: "Memory remains sound, yet multi-step business invariants silently tear on mid-flight cancellation.",
        },
      },
      {
        id: "rspin-q5",
        question: {
          bn: "`tokio::select!` লুপে `tx.send(item)` বারবার বাতিল হওয়ার ঝুঁকি কমাতে কোন প্যাটার্নটি ব্যবহার করা হয়?",
          en: "Which Tokio channel pattern prevents losing an item or stalling when sending inside a `select!` loop?",
        },
        options: [
          { bn: "`tx.reserve().await` (আগে ক্যাপাসিটি রিজার্ভ করে তারপর সিনক্রোনাসলি `permit.send(item)`)", en: "`tx.reserve().await` — acquire a send permit first, then move `item` synchronously via `permit.send(item)`" },
          { bn: "`tx.try_send()` অসীম স্পিন লুপে", en: "Spinning `try_send()` forever" },
          { bn: "`std::thread::sleep`", en: "Sleeping the worker thread" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "`reserve()` ক্যাপাসিটি না পাওয়া পর্যন্ত wait করে — ক্যান্সেল হলে `item` এখনো তোমার হাতেই অক্ষত থাকে!",
          en: "`reserve()` separates waiting from consuming `item`, keeping cancellation spotless.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Pin and suffering",
        author: "Amos Wenger (fasterthanlime)",
        section: { bn: "`Pin`, `Unpin` ও self-referential struct-এর সেরা ভিজ্যুয়াল গাইড", en: "Deep, clear visual guide to `Pin`/`Unpin`" },
        isFree: true,
        url: "https://fasterthanli.me/articles/pin-and-suffering",
      },
      {
        title: "Understanding Rust futures by going way too deep",
        author: "Amos Wenger (fasterthanlime)",
        section: { bn: "State machines, wakers ও async polling internals", en: "Future state machines, wakers & polling" },
        isFree: true,
        url: "https://fasterthanli.me/articles/understanding-rust-futures-by-going-way-too-deep",
      },
      {
        title: "tokio::select! — Cancellation safety",
        author: "Tokio Docs (docs.rs)",
        section: { bn: "অফিশিয়াল cancel-safe ও cancel-unsafe মেথডের তালিকা", en: "Official cancel-safety reference" },
        isFree: true,
        url: "https://docs.rs/tokio/latest/tokio/macro.select.html#cancellation-safety",
      },
      {
        title: "Shared state — Tokio Tutorial",
        author: "Tokio Project",
        section: { bn: "`std::sync::Mutex` vs `tokio::sync::Mutex` ও actor pattern", en: "`std::sync::Mutex` vs `tokio::sync::Mutex` guidance" },
        isFree: true,
        url: "https://tokio.rs/tokio/tutorial/shared-state",
      },
    ],
    deepChapter: {
      primer: {
        title: { bn: "Async Rust-এর ৪টি মূল পরিভাষা", en: "4 Essential Async Rust Terms" },
        intro: { bn: "টোকিও বাগ ধরতে এই ৪টি ধারণা আয়ত্ত করো।", en: "Master these four mechanics before debugging Tokio outages." },
        terms: [
          { term: "Pin / Unpin", meaning: { bn: "মেমোরি ঠিকানা স্থির রাখার কন্ট্রাক্ট — self-referential ফিউচারের জন্য জরুরি।", en: "Contract keeping `!Unpin` self-referential values stationary." } },
          { term: "Cancel Safe", meaning: { bn: "যেকোনো `.await`-এ ফিউচার ড্রপ হলেও ডেটা/ইনভ্যারিয়েন্ট না হারানো।", en: "Safe to drop mid-`.await` and invoke again without data loss." } },
          { term: "Mutex Across .await", meaning: { bn: "লক ধরে দীর্ঘ async I/O করলে বাকি সব টাস্ক আটকে পড়া।", en: "Holding a lock while suspended stalls concurrent tasks." } },
          { term: "reserve() Pattern", meaning: { bn: "চ্যানেল ক্যাপাসিটি আগে নিশ্চিত করে তারপর ডেটা মুভ করে পাঠানো।", en: "Secure channel capacity before consuming the payload." } },
        ],
      },
      naiveExample: {
        heading: { bn: "ভুল কোড: `timeout` দিয়ে `write_all` + `.await`-এ লক ধরা", en: "Broken Code: `write_all` Inside `select!` + Long Mutex Hold" },
        intro: { bn: "কম্পাইল হয় ০ এররে — কিন্তু পিক ট্র্যাফিকে ফ্রেম করাপশন ও পুরো সার্ভার লক-স্টল ঘটায়!", en: "Compiles cleanly, yet tears frames and stalls all tasks under load!" },
        lang: "rust",
        code: `async fn bad_loop(mut stream: TcpStream, mut rx: mpsc::Receiver<Vec<u8>>, state: Arc<tokio::sync::Mutex<u64>>) {
    loop {
        let mut guard = state.lock().await; // Held across select! & I/O!
        tokio::select! {
            Some(msg) = rx.recv() => { *guard += 1; }
            _ = stream.write_all(&[1, 2, 3, 4]) => {} // CANCEL-UNSAFE!
        }
    }
}`,
        output: `1. Every other task starves waiting on state.lock() while select! sleeps!
2. Partial write dropped on rx.recv() -> corrupt wire framing!`,
        whyItFailed: [
          { bn: "`guard` পুরো `select!` চলাকালীন ধরে রাখা হয়েছে।", en: "The lock stays acquired while waiting on network/channel events." },
          { bn: "`write_all` ক্যান্সেল হলে অর্ধেক বাইট চলে গিয়ে ফ্রেম নষ্ট হয়।", en: "Dropping `write_all` mid-transfer breaks protocol framing." },
        ],
      },
      microSteps: [
        {
          stepTitle: { bn: "ধাপ ১: গার্ড ড্রপ করো ও I/O আলাদা টাস্কে নাও", en: "Step 1: Scope Lock & Isolate Writes" },
          explain: { bn: "শুধু `rx.recv()` `select!`-এ রাখো; কাউন্টার আপডেট করেই গার্ড ছেড়ে দাও!", en: "Keep only cancel-safe branches in `select!` and drop guards immediately." },
          lang: "rust",
          code: `if let Some(msg) = rx.recv().await {
    { *std_state.lock().unwrap() += 1; } // Dropped instantly!
    writer_tx.send(msg).await.ok();
}`,
          output: `Zero contention, zero torn writes!`,
          breakdown: [{ bn: "ডেডিকেটেড writer task কখনোই বাইরের `select!`-এর শিকার হয় না।", en: "Dedicated writer tasks finish framed writes without silent cancellation." }],
        },
      ],
      traps: [
        {
          title: { bn: "Trap 1: `tokio::select!`-এ `Mutex::lock()` কিউ ফেয়ারনেস হারানো", en: "Trap 1: `Mutex::lock()` Losing Fairness in `select!`" },
          severity: "perf",
          lang: "rust",
          incorrectCode: `tokio::select! {
    guard = mutex.lock() => { /* Loses queue spot when timer fires! */ }
    _ = tokio::time::sleep(Duration::from_millis(5)) => {}
}`,
          errorOutput: `Tail starvation: contending task keeps losing its FIFO queue place!`,
          correctCode: `// Prefer message passing (mpsc Actor) or timeout around a dedicated future
// when strict fairness matters!`,
          explanation: { bn: "Tokio ডক স্পষ্টভাবে জানায় `Mutex::lock`, `RwLock`, `Semaphore::acquire` এবং `Notify::notified` `select!`-এ fairness হারায়।", en: "Cancelling `lock()` discards your place in Tokio's fairness wait queue." },
        },
        {
          title: { bn: "Trap 2: `std::sync::MutexGuard` Across `.await`", en: "Trap 2: Holding `std::sync::MutexGuard` Across `.await`" },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `tokio::spawn(async move {
    let mut g = mu.lock().unwrap();
    tokio::time::sleep(Duration::from_millis(1)).await; // !Send!
    *g += 1;
});`,
          errorOutput: `error: future cannot be sent between threads safely (MutexGuard is not Send)`,
          correctCode: `tokio::spawn(async move {
    tokio::time::sleep(Duration::from_millis(1)).await;
    *mu.lock().unwrap() += 1;
});`,
          explanation: { bn: "ড্রপ করার আগে `.await` লিখলে কম্পাইলার `!Send` দিয়ে ধরে — সবসময় গার্ডের স্কোপ `.await`-এর আগেই শেষ করো।", en: "Move lock acquisition out of `.await` spans so the future remains `Send`." },
        },
        {
          title: { bn: "Trap 3: Tokio ওয়ার্কারে Blocking `std::thread::sleep` / `fs::read`", en: "Trap 3: Blocking Calls Starving Tokio Workers" },
          severity: "perf",
          lang: "rust",
          incorrectCode: `async fn read_big() -> Vec<u8> {
    std::fs::read("huge.bin").unwrap() // Blocks executor worker thread!
}`,
          errorOutput: `All unrelated HTTP requests stall during disk I/O!`,
          correctCode: `async fn read_big() -> std::io::Result<Vec<u8>> {
    tokio::task::spawn_blocking(|| std::fs::read("huge.bin")).await?
}`,
          explanation: { bn: "Tokio-র অল্প কয়েকটি ওয়ার্কার থ্রেড থাকে — CPU-heavy বা সিঙ্ক I/O সবসময় `spawn_blocking`-এ পাঠাও!", en: "Offload blocking disk/CPU work via `spawn_blocking` or `tokio::fs`." },
        },
      ],
      advancedDive: {
        heading: { bn: "Mid / Senior / Staff+ ইন্টারভিউ Follow-Up Probes", en: "Mid / Senior / Staff+ Interview Follow-Up Probes" },
        intro: { bn: "সিনিয়র Rust ব্যাকএন্ড ইন্টারভিউয়ের সবচেয়ে পরিচিত প্রশ্ন:", en: "High-frequency senior async Rust probes:" },
        blocks: [
          {
            title: { bn: "Mid Probe: `select!` বনাম `join!`", en: "Mid Probe: `select!` vs `join!`" },
            body: { bn: "`join!` সবগুলো ফিউচার শেষ না হওয়া পর্যন্ত অপেক্ষা করে (কোনোটি cancel হয় না); `select!` প্রথমটি শেষ হলেই বাকিগুলো `drop()` করে।", en: "`join!` drives all futures to completion; `select!` drops losing branches immediately." },
          },
          {
            title: { bn: "Senior Probe: Graceful Shutdown With `CancellationToken`", en: "Senior Probe: Cooperative Shutdown" },
            body: { bn: "`abort()` দিয়ে টাস্ক কাটার বদলে `tokio_util::sync::CancellationToken` পাঠিয়ে প্রতিটি টাস্ককে ইন-ফ্লাইট কাজ শেষ করে ক্লিনভাবে এক্সিট হতে দাও।", en: "Prefer cooperative `CancellationToken` + draining over blunt `JoinHandle::abort()`." },
          },
        ],
        checklist: [
          { bn: "প্রতিটি `select!` ব্রাঞ্চের cancel-safety ডক চেক করো।", en: "Verify cancel-safety docs for every `select!` branch." },
          { bn: "লক গার্ড কখনোই অপ্রয়োজনীয় `.await`-এর ওপারে রেখো না।", en: "Drop `MutexGuard` before hitting `.await`." },
          { bn: "ব্লকিং CPU/I/O-তে `spawn_blocking` ব্যবহার করো।", en: "Offload sync/CPU-bound work to `spawn_blocking`." },
        ],
      },
      practicePrompt: {
        title: { bn: "প্র্যাকটিস: Cancel-Safe Bounded Relay", en: "Practice: Cancel-Safe Channel Relay" },
        prompt: {
          bn: "একটি async রিলে লেখো যা `mpsc::Receiver::recv()` ও `CancellationToken::cancelled()`-এর মধ্যে `tokio::select!` করে এবং `tx.reserve().await` দিয়ে জিরো-মেসেজ-লস নিশ্চিত করে।",
          en: "Write a Tokio relay racing `rx.recv()` vs shutdown using `tx.reserve().await` so zero messages drop on cancellation.",
        },
        hint: {
          bn: "শাটডাউনের আগে চ্যানেলের ইন-ফ্লাইট আইটেমগুলো ড্রেন করার কথাও ভাবো!",
          en: "Reserve capacity first or drain remaining buffered items on shutdown.",
        },
        lang: "rust",
        sampleSolution: `async fn relay(mut rx: mpsc::Receiver<String>, tx: mpsc::Sender<String>, stop: tokio::sync::oneshot::Receiver<()>) {
    tokio::pin!(stop);
    loop {
        tokio::select! {
            _ = &mut stop => break,
            Some(msg) = rx.recv() => {
                if let Ok(permit) = tx.reserve().await {
                    permit.send(msg);
                } else { break; }
            }
            else => break,
        }
    }
}`,
        variationTwists: [
          { title: { bn: "Twist 1: Add `std::sync::Mutex` Metric", en: "Twist 1: Scoped Sync Metric" }, prompt: { bn: "প্রতিটি রিলে মেসেজে `std::sync::Mutex<u64>` কাউন্টার বাড়াও ও নিশ্চিত করো `tokio::spawn` পাস করে।", en: "Increment a `std::sync::Mutex<u64>` counter per message and confirm `Send` holds." } },
          { title: { bn: "Twist 2: Pinning With `pin!`", en: "Twist 2: Use `tokio::pin!`" }, prompt: { bn: "একই ফিউচারকে `select!` লুপে বারবার পোল করতে `tokio::pin!` ব্যবহার করো।", en: "Keep a persistent timer pinned across loop iterations using `tokio::pin!`." } },
        ],
      },
      nextBridge: {
        text: {
          bn: "Async সাউন্ডনেস এখন ক্লিয়ার! এবার চলো **L8–L9+ Principal War-Room**-এ ঢুকে `Arc` সাইকেল লিক, Miri Stacked vs Tree Borrows ও `MaybeUninit` UB ধরি!",
          en: "Step into the **L8–L9+ Rust Soundness War-Room** for `Arc` cycle leaks, Miri Tree Borrows, and `MaybeUninit` UB!",
        },
        nextSlug: "rust-production-soundness-warroom",
        nextTitle: { bn: "Rust সাউন্ডনেস ওয়ার-রুম", en: "Rust Soundness War-Room" },
      },
    },
  },

  // =========================================================================
  // NEW LESSON 33: Rust Production Soundness & Debugging War-Room (L8–L9+)
  // =========================================================================
  {
    slug: "rust-production-soundness-warroom",
    stageId: 2,
    order: 33,
    rustCurriculumTier: 6,
    codeMode: "rust-only",
    title: {
      bn: "Rust প্রোডাকশন সাউন্ডনেস ওয়ার-রুম: `Arc` Cycle Leak, Tokio Starvation, Miri Tree Borrows ও `MaybeUninit`",
      en: "Rust Production Soundness War-Room: `Arc` Cycle Leaks, Tokio Starvation, Miri Tree Borrows & `MaybeUninit`",
    },
    shortTitle: {
      bn: "Rust সাউন্ডনেস ওয়ার-রুম",
      en: "Rust War-Room",
    },
    summary: {
      bn: "Safe ও Unsafe Rust-এর ৪টি বাস্তব প্রোডাকশন আউটেজ ট্রায়াজ করো: (১) **`Arc<Mutex<Node>>` reference cycle memory leak** (`Weak`), (২) **Tokio blocking starvation**, (৩) **Miri Stacked vs Tree Borrows** (`-Zmiri-tree-borrows`) aliasing UB, এবং (৪) **`MaybeUninit` / `Drop` panic unwind double-free**।",
      en: "Triage 4 real Rust production outages: (1) **`Arc<Mutex<Node>>` cycle leaks** (`Weak`), (2) **Tokio executor starvation**, (3) **Miri Stacked vs Tree Borrows aliasing UB**, and (4) **`MaybeUninit` / unwind double-drop** soundness bugs.",
    },
    readMinutes: 24,
    difficulty: "Expert",
    prerequisites: ["rust-unsafe-soundness-miri", "rust-data-layout-uninit", "rust-pin-cancel-safety-tokio"],
    whyItMatters: {
      bn: "অনেকের ভুল ধারণা 'Rust কম্পাইল হলেই কোনো বাগ বা মেমোরি লিক হতে পারে না'! বাস্তবে Safe Rust-এও **`Arc` cycle leak**, **`RefCell` runtime panic**, এবং **Tokio blocking starvation** প্রোডাকশন নামিয়ে দেয় — আর `unsafe` কোডে ১টি ভুল অ্যালায়াসিং **Miri** ছাড়া LLVM-এ নীরবে মিস-কম্পাইল হয়!",
      en: "Safe Rust eliminates data races and UAF—not `Arc` leaks, `RefCell` panics, or Tokio starvation! And in `unsafe` code, a single aliasing mistake silently miscompiles unless caught by Miri.",
    },
    mentalModel: {
      heading: {
        bn: "রিস্ক-ফ্রি নয়, রিস্ক-দৃশ্যমান: Leak Safe, কিন্তু OOM বাস্তব — এবং প্রতিটি `unsafe` Miri-তে প্রমাণযোগ্য হতে হবে!",
        en: "Memory-Safe ≠ Bug-Free: Leaks Are Safe, Aliasing UB Is Not",
      },
      paragraphs: [
        {
          bn: "**১. `Arc` Reference Cycle Leak (100% Safe Rust!):** `Node A → Arc<B>` এবং `Node B → Arc<A>` থাকলে দুটির strong count কখনোই `0` হয় না — Rust এটিকে safe ধরে (`std::mem::forget`-ও safe!)। সমাধান: back-reference/parent লিংকে সর্বদা **`Weak<T>`** ব্যবহার করো।",
          en: "**1. `Arc` cycle leaks:** Mutual `Arc` references keep strong counts `>= 1` forever. Memory leaking is safe in Rust—always break cycles with **`Weak<T>`**!",
        },
        {
          bn: "**২. Miri: Stacked Borrows বনাম Tree Borrows:** `cargo +nightly miri test` ডিফল্টে **Stacked Borrows** দিয়ে প্রতিটি বাইটের পয়েন্টার পারমিশন স্ট্যাক ট্র্যাক করে। এটি মাঝেমধ্যে কঠোর হওয়ায় **`MIRIFLAGS=\"-Zmiri-tree-borrows\"`** দিয়ে **Tree Borrows** মডেলও যাচাই করা হয় (অনেক বাস্তব safe-looking unsafe প্যাটার্নে false-positive কমায়)।",
          en: "**2. Miri Stacked vs Tree Borrows:** Miri catches aliasing UB dynamically. Default Stacked Borrows is strict; run `MIRIFLAGS=\"-Zmiri-tree-borrows\"` to test against the newer tree-based aliasing model too.",
        },
        {
          bn: "**৩. `MaybeUninit<T>` + Panic Unwind Safety:** অ্যারে অর্ধেক ইনিশিয়ালাইজ করেই যদি কনস্ট্রাক্টর `panic!` করে, তাহলে আন-ইনিশিয়ালাইজড গার্বেজের ওপর `Drop` চললে (বা `assume_init` করলে) **instant UB / double-free**! সবসময় `ptr::write` ও ইনিশিয়ালাইজড কাউন্ট গার্ড (`Drop` guard) ব্যবহার করো।",
          en: "**3. `MaybeUninit` panic safety:** Initializing elements in a loop that might panic demands a drop guard tracking exactly how many slots were written—never call `assume_init()` early!",
        },
      ],
      analogy: {
        bn: "`Arc` সাইকেল মানে দুজন বন্ধু একে অপরের চাবি ধরে বসে আছে — যতক্ষণ দুজনই ধরে থাকবে, ঘরটা কোনোদিন খালি হবে না! `Weak` হলো ফটোকপি চাবি যা ঘর খালি হওয়া আটকায় না।",
        en: "Mutual `Arc`s are two roommates refusing to lock up until the other leaves first. `Weak` is a forwarding address that doesn't keep the lease alive.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "একটি `Vec<MaybeUninit<String>>` বানিয়ে `for i in 0..n { ptr::write(slot, f()?); }` করার সময় মাঝপথে `f()` `Err` দিলে বা `panic!` করলে কী ঘটবে?",
        en: "If a loop filling `MaybeUninit<String>` returns `Err` or panics halfway through without a drop guard, what happens?",
      },
      answer: {
        bn: "`MaybeUninit<T>` নিজে থেকে `Drop` চালায় না — তাই আগে তৈরি হওয়া `String`গুলো **মেমোরি লিক** করবে (অথবা ভুল করে `assume_init()` করলে আন-ইনিশিয়ালাইজড বাইট ড্রপ হয়ে **UB / crash** হবে!)।",
        en: "`MaybeUninit` skips automatic `Drop`—leaving initialized elements leaked (or causing UB if prematurely cast via `assume_init()`). Track written count inside a dedicated drop guard!",
      },
    },
    visualizerId: "safety-compare",
    visualizerIntro: {
      bn: "Safe Rust (borrow checker) বনাম `unsafe` Miri ভেরিফিকেশন ও ম্যানুয়াল C-এর ঝুঁকি পাশাপাশি তুলনা করো।",
      en: "Compare compile-time borrow checking, Miri-verified unsafe Rust, and manual C hazards side by side.",
    },
    codeExample: {
      title: {
        bn: "`Arc`/`Weak` Cycle-Free Tree ও Miri টেস্ট কমান্ড",
        en: "Cycle-Free `Arc`/`Weak` Parent Link & Miri Commands",
      },
      description: {
        bn: "Safe Rust-এ মেমোরি লিক ঠেকানো ও `unsafe` কোড Miri-তে পরীক্ষা করার স্ট্যান্ডার্ড পদ্ধতি।",
        en: "Preventing `Arc` reference cycles in safe Rust and auditing `unsafe` with Miri.",
      },
      c: {
        code: `// C comparison: manual refcounting requires explicit weak/parent pointer discipline too
// Verify C code with ASan/UBSan: gcc -fsanitize=address,undefined app.c
#include <stdio.h>
int main(void) { puts("Always break ownership cycles with non-owning back-pointers!"); return 0; }`,
        note: {
          bn: "রেফারেন্স কাউন্টিংয়ে সাইকেল লিক C, Swift, Python, C++ (`shared_ptr`) ও Rust (`Arc`) — সব ভাষাতেই একই সমস্যা!",
          en: "Reference cycles leak in every refcounted model—C, C++ `shared_ptr`, Swift, and Rust `Arc`.",
        },
        runCmd: "gcc cycle.c -o cycle && ./cycle",
      },
      rust: {
        code: `use std::sync::{Arc, Mutex, Weak};

struct Node {
    name: &'static str,
    // Non-owning back-pointer breaks the reference cycle!
    parent: Mutex<Weak<Node>>,
    children: Mutex<Vec<Arc<Node>>>,
}

fn main() {
    let root = Arc::new(Node {
        name: "root",
        parent: Mutex::new(Weak::new()),
        children: Mutex::new(vec![]),
    });
    let child = Arc::new(Node {
        name: "child",
        parent: Mutex::new(Arc::downgrade(&root)), // Weak!
        children: Mutex::new(vec![]),
    });
    root.children.lock().unwrap().push(child);

    // Run unsafe test suites with:
    //   cargo +nightly miri test
    //   MIRIFLAGS="-Zmiri-tree-borrows" cargo +nightly miri test
    println!("root strong_count = {} (drops cleanly to 0!)", Arc::strong_count(&root));
}`,
        note: {
          bn: "`root` স্কোপ ছাড়তেই `strong_count` `0` হয়ে `child` সহ পুরো ট্রি ফ্রি হয় — `Weak` না থাকলে চিরকাল লিক হতো!",
          en: "Using `Weak` keeps `root`'s strong count at `1`, so the whole tree frees deterministically when dropped.",
        },
        runCmd: "cargo run",
      },
      csharp: {
        code: `// C# comparison: Tracing GC collects cycles automatically, unlike Arc refcounting!
// (Event handlers / static roots still leak in .NET.)
Console.WriteLine("Tracing GC reclaims unreachable cycles; Arc needs Weak<T>.");`,
        note: {
          bn: ".NET GC unreachable সাইকেল কালেক্ট করতে পারে — Rust `Arc` GC নয়, তাই `Weak<T>` অপরিহার্য!",
          en: "Tracing GCs collect dead cycles; Rust's deterministic `Arc` relies on `Weak<T>` to avoid cycles.",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "Parent/Back-Pointer-এ সর্বদা `Weak<T>` ব্যবহার করো", en: "Break `Arc`/`Rc` cycles with `Weak<T>`" },
        detail: {
          bn: "মনে রেখো Rust-এ memory leak `safe` — তাই দীর্ঘায়ু গ্রাফে `Arc::strong_count` ও মেমোরি প্রোফাইলিং করো।",
          en: "Leaking memory is memory-safe in Rust; monitor heap growth and use `Weak` on back-edges.",
        },
      },
      {
        title: { bn: "প্রতিটি `unsafe` ক্রেটের CI-তে Miri চালাও", en: "Gate `unsafe` PRs with Miri" },
        detail: {
          bn: "`cargo +nightly miri test` এবং `MIRIFLAGS=\"-Zmiri-tree-borrows\"` উভয়েই পাস নিশ্চিত করো।",
          en: "Verify aliasing soundness under both Stacked Borrows and Tree Borrows.",
        },
      },
      {
        title: { bn: "`MaybeUninit` লুপে Drop Guard রাখো", en: "Protect partial `MaybeUninit` initialization" },
        detail: {
          bn: "ইন-প্রগ্রেস অ্যারেতে panic হলে যেন ইতোমধ্যে ইনিশিয়ালাইজড আইটেমগুলো `drop_in_place` হয়।",
          en: "Track initialized count so panics clean up written slots without double-dropping.",
        },
      },
    ],
    tradeoffColumns: ["Stacked Borrows", "Tree Borrows", "Valgrind / ASan"],
    tradeoffs: [
      {
        label: { bn: "Tool", en: "Engine" },
        c: { bn: "Miri (default)", en: "Miri (default)" },
        rust: { bn: "Miri (`-Zmiri-tree-borrows`)", en: "Miri (`-Zmiri-tree-borrows`)" },
        csharp: { bn: "Native binary runtime", en: "Compiled native runtime" },
      },
      {
        label: { bn: "Strictness", en: "Strictness" },
        c: { bn: "অত্যধিক কঠোর (কিছু বৈধ কোড ফ্ল্যাগ করে)", en: "Very strict (linear stack)" },
        rust: { bn: "আরও বাস্তবসম্মত (কম false positive)", en: "Permissive tree model (~54% fewer rejections)" },
        csharp: { bn: "FFI / native C অংশও দেখে", en: "Inspects linked C/FFI too" },
      },
      {
        label: { bn: "Detects FFI C UB?", en: "Sees Foreign C Code?" },
        c: { bn: "সীমিত", en: "No (pure Rust MIR)" },
        rust: { bn: "সীমিত", en: "No (pure Rust MIR)" },
        csharp: { bn: "হ্যাঁ (ASan/Valgrind)", en: "Yes (full native process)" },
      },
    ],
    quiz: [
      {
        id: "rswar-q1",
        question: {
          bn: "একটি Safe Rust অ্যাপে (শূন্য `unsafe`!) মেমোরি ধীরে ধীরে বেড়ে OOM-Kill হচ্ছে। সবচেয়ে সম্ভাব্য কারণ কোনটি?",
          en: "A 100% safe Rust server (zero `unsafe`!) slowly grows RAM until OOM-Killed. What is a classic culprit?",
        },
        options: [
          { bn: "`Arc<Mutex<Node>>` রেফারেন্স সাইকেল (`Weak` না থাকায়) অথবা আনবাউন্ডেড `HashMap`/`mpsc::unbounded_channel`", en: "`Arc`/`Rc` reference cycles (missing `Weak`) or unbounded caches/channels" },
          { bn: "Borrow Checker ভেঙে গেছে", en: "The borrow checker malfunctioned" },
          { bn: "Garbage Collector দেরিতে চলছে", en: "Rust's GC lagged behind" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "Safe Rust UAF ও data race ঠেকায়, কিন্তু `Arc` সাইকেল বা আনবাউন্ডেড কালেকশন লিক আটকায় না!",
          en: "Rust prevents dangling pointers, not unbounded retention or `Arc` cycles.",
        },
      },
      {
        id: "rswar-q2",
        question: {
          bn: "`cargo +nightly miri test`-এ ডিফল্ট Stacked Borrows-এর বদলে Tree Borrows চালু করার ফ্ল্যাগ কোনটি?",
          en: "Which flag switches Miri from Stacked Borrows to the Tree Borrows aliasing model?",
        },
        options: [
          { bn: "`MIRIFLAGS=\"-Zmiri-tree-borrows\" cargo +nightly miri test`", en: "`MIRIFLAGS=\"-Zmiri-tree-borrows\" cargo +nightly miri test`" },
          { bn: "`cargo miri --no-aliasing`", en: "`cargo miri --no-aliasing`" },
          { bn: "`RUSTFLAGS=\"-C tree\"`", en: "`RUSTFLAGS=\"-C tree\"`" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "Tree Borrows অনেক বাস্তবসম্মত অ্যালায়াসিং প্যাটার্ন অনুমোদন করে এবং LLVM অপ্টিমাইজেশন-সেফ UB তবুও ধরে।",
          en: "Pass `MIRIFLAGS=\"-Zmiri-tree-borrows\"` when evaluating code under Tree Borrows.",
        },
      },
      {
        id: "rswar-q3",
        question: {
          bn: "`MaybeUninit::<String>::uninit().assume_init()` (কোনো মান লেখার আগেই!) কল করলে কী ঘটবে?",
          en: "What happens if you call `MaybeUninit::<String>::uninit().assume_init()` without writing a valid `String` first?",
        },
        options: [
          { bn: "খালি স্ট্রিং `\"\"` তৈরি হবে", en: "Creates an empty `String`" },
          { bn: "তাৎক্ষণিক **Undefined Behavior** — `Drop`-এ আন-ইনিশিয়ালাইজড গার্বেজ পয়েন্টার `free()` করতে গিয়ে ক্র্যাশ বা সিকিউরিটি হোল!", en: "Immediate **UB** — reading uninitialized bytes as a valid `String` and freeing garbage on `Drop`!" },
          { bn: "কম্পাইল-টাইমে এরর দেবে", en: "Fails to compile" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`String` কখনোই all-zero বা uninitialized বাইটে বৈধ নয় (`ptr` non-null হতেই হবে)।",
          en: "`assume_init()` is only sound after every validity invariant of `T` is fully initialized.",
        },
      },
      {
        id: "rswar-q4",
        question: {
          bn: "একটি টোকিও সার্ভিসে CPU ১৫%, অথচ সব HTTP এন্ডপয়েন্ট ৩০ সেকেন্ডে টাইমআউট দিচ্ছে! কোন বাগটি সন্দেহ করবে?",
          en: "A Tokio `axum` API runs at 15% CPU yet times out every HTTP request. Which Rust async bug fits best?",
        },
        options: [
          { bn: "কোনো `async fn`-এর ভেতরে ব্লকিং `std::fs`/`std::thread::sleep`/সিঙ্ক DB কল সব Tokio worker thread আটকে রেখেছে (বা লক কনটেনশন)!", en: "Blocking sync I/O/CPU work (`std::fs`, `std::thread::sleep`, sync client) starved the Tokio worker threads!" },
          { bn: "`Box<T>` খুব বড়", en: "`Box<T>` is too large" },
          { bn: "`#[derive(Debug)]` ধীর", en: "`#[derive(Debug)]` stalled" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "`tokio-console` বা flamegraph দিয়ে ব্লকিং ফ্রেম খুঁজে `spawn_blocking`-এ সরাও!",
          en: "Use `tokio-console` or a profiler to find blocking frames and move them to `spawn_blocking`.",
        },
      },
      {
        id: "rswar-q5",
        question: {
          bn: "`std::mem::forget(x)` কি `unsafe`?",
          en: "Is `std::mem::forget(x)` marked `unsafe` in Rust?",
        },
        options: [
          { bn: "হ্যাঁ, কারণ এটি মেমোরি লিক করে", en: "Yes, because it leaks memory" },
          { bn: "না, এটি সম্পূর্ণ **safe** — তাই `unsafe` কোড কখনোই ধরে নিতে পারে না যে `Drop` অবশ্যই চলবে (Leakpocalypse rule!)", en: "No, it is **safe** — so `unsafe` code must never rely on `Drop` running for memory soundness!" },
          { bn: "শুধু `no_std`-এ `unsafe`", en: "Only `unsafe` in `no_std`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "এই কারণেই `std::thread::scope` স্ট্যাক বোরো নিরাপদ করতে গ্যারান্টি দেয় কাজটি স্কোপ ছাড়ার আগেই শেষ হয়েছে — কেবল `Drop`-এর ওপর ভরসা করে না!",
          en: "Sound APIs (`thread::scope`, `Pin`) never depend solely on `Drop` executing.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Miri — Undefined Behavior Detector for Rust",
        author: "rust-lang/miri (GitHub)",
        section: { bn: "Stacked Borrows, Tree Borrows ও CI ইন্টিগ্রেশন", en: "Official Miri documentation & flags" },
        isFree: true,
        url: "https://github.com/rust-lang/miri",
      },
      {
        title: "Tree Borrows Specification",
        author: "Unsafe Code Guidelines (GitHub)",
        section: { bn: "Hierarchical tree-based pointer aliasing model", en: "Tree Borrows operational semantics" },
        isFree: true,
        url: "https://github.com/rust-lang/unsafe-code-guidelines/blob/master/wip/tree-borrows.md",
      },
      {
        title: "Stacked Borrows Specification",
        author: "Ralf Jung (Unsafe Code Guidelines)",
        section: { bn: "Default Miri aliasing rules", en: "Stacked Borrows aliasing rules" },
        isFree: true,
        url: "https://github.com/rust-lang/unsafe-code-guidelines/blob/master/wip/stacked-borrows.md",
      },
      {
        title: "The Rustonomicon",
        author: "The Rust Project",
        section: { bn: "Soundness, leaking (`mem::forget`) ও aliasing", en: "Official dark-arts unsafe guide" },
        isFree: true,
        url: "https://doc.rust-lang.org/nomicon/",
      },
    ],
    deepChapter: {
      primer: {
        title: { bn: "Rust সাউন্ডনেসের ৪টি মূল স্তম্ভ", en: "4 Rust Soundness Pillars" },
        intro: { bn: "Safe ও Unsafe উভয় ক্ষেত্রেই এই ৪টি নিয়ম জানো।", en: "Soundness guarantees hold against *all* safe callers." },
        terms: [
          { term: "Weak<T>", meaning: { bn: "নন-ওনিং `Arc`/`Rc` পয়েন্টার — সাইকেল লিক ভাঙে।", en: "Non-owning pointer that breaks reference cycles." } },
          { term: "Leak Safety", meaning: { bn: "Rust-এ লিক বৈধ (`mem::forget` safe); `Drop` না চললেও UB হতে পারবে না।", en: "Safe Rust may leak values; unsafe code cannot assume `Drop` runs." } },
          { term: "Miri", meaning: { bn: "MIR ইন্টারপ্রেটার যা রানটাইমে aliasing, uninit ও UAF UB ধরে।", en: "Rust interpreter detecting UB dynamically." } },
          { term: "Tree Borrows", meaning: { bn: "Stacked Borrows-এর আধুনিক বিকল্প (`-Zmiri-tree-borrows`)।", en: "Refined tree-based aliasing model in Miri." } },
        ],
      },
      naiveExample: {
        heading: { bn: "ভুল কোড: `Arc` সাইকেল + `unsafe` Aliasing Read", en: "Broken Code: Safe `Arc` Leak + Unsafe Aliasing" },
        intro: { bn: "একটি নিরাপদে লিক করে, অন্যটি `-O`-এ LLVM-কে নীরবে ভুল কোড জেনারেট করতে বলে!", en: "One leaks silently in safe Rust; the other triggers aliasing UB!" },
        lang: "rust",
        code: `// Safe Rust cycle leak:
// parent.children.push(child.clone());
// child.parent = Some(parent.clone()); // NEVER hits strong_count == 0!

// Unsafe aliasing UB (caught by Miri!):
let mut x = 10i32;
let p = &mut x as *mut i32;
let r = &mut x; // Invalidates p under Stacked Borrows!
*r = 20;
unsafe { println!("{}", *p); } // UB!`,
        output: `Miri error: Undefined Behavior: trying to retag/read using invalidated pointer <tag>!`,
        whyItFailed: [
          { bn: "`r = &mut x` এক্সক্লুসিভ বোরো তৈরি করেই কাঁচা পয়েন্টার `p`-কে invalidate করে ফেলে!", en: "Creating `&mut x` invalidates the earlier raw pointer derived from `x`." },
          { bn: "সমাধান: raw pointer কেবল একটি provenance চেইন দিয়েই রাখো (`let p = &raw mut x;`)।", en: "Keep a single provenance lineage (`&raw mut`) instead of mixing live `&mut` and raw pointers." },
        ],
      },
      microSteps: [
        {
          stepTitle: { bn: "ধাপ ১: Miri চালিয়ে UB হাতেনাতে ধরো", en: "Step 1: Verify Under Both Aliasing Models" },
          explain: { bn: "একটি `unsafe` ক্রেটে ছোট টেস্ট লিখে Miri রান করো — লিক ও aliasing দুটোই সাথে সাথে ধরা পড়ে!", en: "Miri catches leaks, uninit reads, and aliasing violations automatically." },
          lang: "rust",
          code: `// $ cargo +nightly miri test
// $ MIRIFLAGS="-Zmiri-tree-borrows" cargo +nightly miri test`,
          output: `test result: ok. 0 UB, 0 leaked allocations!`,
          breakdown: [{ bn: "মনে রেখো: Miri টেস্টের সময় **memory leaks**-ও ডিফল্টে এরর হিসেবে রিপোর্ট করে!", en: "Miri even flags leaked allocations at test exit!" }],
        },
      ],
      traps: [
        {
          title: { bn: "Trap 1: `mem::transmute` দিয়ে লাইফটাইম বাড়িয়ে নেওয়া", en: "Trap 1: Extending Lifetimes via `transmute`" },
          severity: "security",
          lang: "rust",
          incorrectCode: `unsafe fn cheat<'a>(s: &'a str) -> &'static str {
    std::mem::transmute(s) // Instant UAF once caller drops 's'!
}`,
          errorOutput: `Miri: dangling reference dereferenced after allocation freed!`,
          correctCode: `// Return owned String or Cow<'a, str> — never fake 'static!
fn owned(s: &str) -> String { s.to_owned() }`,
          explanation: { bn: "`transmute` দিয়ে লাইফটাইম বাড়ানো প্রায় সবসময়ই UAF তৈরি করে।", en: "Faking `'static` with `transmute` destroys Rust's core safety proof." },
        },
        {
          title: { bn: "Trap 2: `RefCell` ডাবল-বোরো রানটাইম প্যানিক", en: "Trap 2: `RefCell` Runtime Borrow Panic" },
          severity: "crash",
          lang: "rust",
          incorrectCode: `let cell = RefCell::new(vec![1, 2]);
let r = cell.borrow();
cell.borrow_mut().push(3); // Panics at runtime while 'r' is alive!`,
          errorOutput: `thread 'main' panicked at 'already borrowed: BorrowMutError'`,
          correctCode: `let cell = RefCell::new(vec![1, 2]);
let first = cell.borrow()[0]; // Drop Ref guard immediately!
cell.borrow_mut().push(first);`,
          explanation: { bn: "`RefCell` বোরো চেকিং রানটাইমে সরিয়ে দেয় — তাই `borrow()` গার্ডটি দ্রুত স্কোপ-আউট করো।", en: "Drop `Ref`/`RefMut` guards promptly before re-borrowing." },
        },
        {
          title: { bn: "Trap 3: `MaybeUninit::zeroed()` on Non-Zero Type", en: "Trap 3: `zeroed()` on Types With Non-Null Niches" },
          severity: "crash",
          lang: "rust",
          incorrectCode: `// References (&T), NonNull<T>, fn ptrs CANNOT be zero!
let bad: &i32 = unsafe { std::mem::MaybeUninit::zeroed().assume_init() };`,
          errorOutput: `Miri: Undefined Behavior: null reference encountered!`,
          correctCode: `// Wrap nullable pointers safely in Option<&i32> or Option<NonNull<i32>>!`,
          explanation: { bn: "যে টাইপের null niche নিষিদ্ধ (`&T`, `Box<T>`, `bool` outside 0/1), তাতে `zeroed()` সরাসরি UB!", en: "Never zero-initialize references or `NonNull<T>`; use `Option`." },
        },
      ],
      advancedDive: {
        heading: { bn: "Staff / Principal War-Room Follow-Up Probes", en: "Staff / Principal War-Room Follow-Up Probes" },
        intro: { bn: "L6–L9+ Rust প্ল্যাটফর্ম টিমের আসল সাউন্ডনেস প্রশ্ন:", en: "Staff/Principal soundness probes:" },
        blocks: [
          {
            title: { bn: "Probe 1: `Arc` vs `Arena` (`typed-arena` / `bumpalo`)", en: "Probe 1: Replacing Cyclic `Arc` Graphs" },
            body: { bn: "AST, DOM বা গ্রাফের মতো সাইক্লিক ডেটায় `Arc<Mutex<Node>>` না নিয়ে **Index Arena (`Vec<Node>` + `usize` handle)** ব্যবহার করো — জিরো সাইকেল, জিরো অ্যাটমিক ওভারহেড, দুর্দান্ত ক্যাশ লোকালিটি!", en: "Model cyclic graphs with arena indices (`petgraph`/`slotmap`) instead of `Arc<Mutex>` webs." },
          },
          {
            title: { bn: "Probe 2: Why `Send` ≠ `Sync`?", en: "Probe 2: Explaining `Cell`/`RefCell` & `MutexGuard`" },
            body: { bn: "`RefCell<T>` হলো **`Send` (যদি `T: Send`) কিন্তু `!Sync`** — এক থ্রেডে পাঠানো নিরাপদ, কিন্তু শেয়ার্ড রেফারেন্সে দুটি থ্রেডে নয়! আর `MutexGuard<T>` হলো **`!Send`** (কিছু OS mutex একই থ্রেডে unlock বাধ্যতামূলক!) কিন্তু `Sync` (যদি `T: Sync`)।", en: "`RefCell<T>` is `Send` yet `!Sync`; `std::sync::MutexGuard<T>` is `!Send` yet `Sync` (when `T: Sync`)." },
          },
        ],
        checklist: [
          { bn: "সাইক্লিক গ্রাফে `Weak<T>` বা `slotmap`/arena index ব্যবহার করো।", en: "Break ownership cycles with `Weak` or arena indices." },
          { bn: "`unsafe` কোড Miri (Stacked + Tree Borrows)-তে যাচাই করো।", en: "Test every `unsafe` crate under Miri." },
          { bn: "Tokio সার্ভারে ব্লকিং ফ্রেম আলাদা করতে `tokio-console`/profiling ব্যবহার করো।", en: "Audit async handlers for hidden blocking calls." },
        ],
      },
      practicePrompt: {
        title: { bn: "প্র্যাকটিস: Sound `Drop` Guard for Partial Array Init", en: "Practice: Panic-Safe `MaybeUninit` Drop Guard" },
        prompt: {
          bn: "একটি ছোট `InitGuard` স্ট্রাক্ট লেখো যা `[MaybeUninit<String>; 4]` পূরণের সময় ২য় স্টেপে প্যানিক করলে কেবল প্রথম ২টি `String` নিরাপদে `drop_in_place` করে!",
          en: "Write a panic-safe `InitGuard` tracking initialized slots in `[MaybeUninit<String>; 4]` so early panics drop only initialized entries.",
        },
        hint: {
          bn: "`Drop` ইমপ্লিমেন্টেশনে `for i in 0..self.len { unsafe { self.buf[i].assume_init_drop(); } }` চালাও, আর সব হয়ে গেলে `mem::forget(guard)`!",
          en: "Drop `0..self.init_count` in `Drop::drop`, then disarm the guard when complete.",
        },
        lang: "rust",
        sampleSolution: `use std::mem::MaybeUninit;
struct Guard<'a, T> { buf: &'a mut [MaybeUninit<T>], init: usize }
impl<T> Drop for Guard<'_, T> {
    fn drop(&mut self) {
        for slot in &mut self.buf[..self.init] {
            unsafe { slot.assume_init_drop(); }
        }
    }
}`,
        variationTwists: [
          { title: { bn: "Twist 1: Test With Miri", en: "Twist 1: Run Under Miri" }, prompt: { bn: "একটি `should_panic` টেস্ট লিখে Miri-তে প্রমাণ করো ০ memory leak ও ০ UB!", en: "Write a `should_panic` test and confirm zero leaks/UB under `cargo +nightly miri test`." } },
          { title: { bn: "Twist 2: Use `Weak` Upgrade", en: "Twist 2: Handle Dead Parent" }, prompt: { bn: "`parent.upgrade()` `None` রিটার্ন করলে নিরাপদে হ্যান্ডেল করো।", en: "Handle `Weak::upgrade()` returning `None` cleanly after root drops." } },
        ],
      },
      nextBridge: {
        text: {
          bn: "অভিনন্দন! তুমি L0–L1 থেকে **L8–L9+ Principal Rust Engineering** পর্যন্ত সব ৩৩টি লেসন সম্পন্ন করেছো। এবার **Micro-Builds** ও **Triage Exercises** দিয়ে প্র্যাকটিস করো!",
          en: "Congrats! You reached **L8–L9+ Principal Rust** across all 33 lessons. Sharpen instincts with **Micro-Builds** & **Triage Exercises**!",
        },
        nextSlug: "rust-unsafe-soundness-miri",
        nextTitle: { bn: "Unsafe ও Miri রিভিশন", en: "Review Unsafe & Miri" },
      },
    },
  },
];
