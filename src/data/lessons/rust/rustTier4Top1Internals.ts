import type { LessonData } from "@/types/content";

export const RUST_TIER4_LESSONS: LessonData[] = [
  // =========================================================================
  // LESSON 72: Unsafe Rust, Soundness Invariants & Miri UB Detection
  // =========================================================================
  {
    slug: "rust-unsafe-soundness-miri",
    stageId: 1,
    order: 72,
    rustCurriculumTier: 4,
    codeMode: "rust-only",
    title: {
      bn: "Unsafe Rust, Soundness Invariants ও Miri — নিরাপদ বিমূর্ততার নিচে নিয়ন্ত্রিত শক্তি",
      en: "Unsafe Rust, Soundness Invariants & Miri — Controlled Power Behind Safe APIs",
    },
    shortTitle: {
      bn: "Unsafe, Soundness & Miri",
      en: "Unsafe, Soundness & Miri",
    },
    summary: {
      bn: "Rust-এর ৫টি `unsafe` সুপারপাওয়ার (`E0133`), `unsafe fn` বনাম `unsafe` ব্লক, বাধ্যতামূলক `// SAFETY:` ইনভ্যারিয়েন্ট, সেফ API-এর ভেতর `unsafe` এনক্যাপসুলেশন, Stacked/Tree Borrows অ্যালিয়াসিং ঝুঁকি, এবং `cargo +nightly miri test` দিয়ে অদৃশ্য UB ধরা শিখো।",
      en: "Master Rust's five `unsafe` superpowers (`E0133`), `unsafe fn` vs `unsafe` blocks, rigorous `// SAFETY:` invariants, encapsulating `unsafe` behind sound safe abstractions, aliasing hazards, and catching UB with `cargo +nightly miri test`.",
    },
    readMinutes: 22,
    difficulty: "Advanced",
    prerequisites: ["rust-production-hardening"],
    whyItMatters: {
      bn: "Rust-এর স্ট্যান্ডার্ড লাইব্রেরির `Vec<T>`, `Arc<T>`, `slice::split_at_mut`, এমনকি Tokio ও SQLx-এর ভেতরেও `unsafe` আছে! কারণ হার্ডওয়্যার এবং কিছু বৈধ অ্যালিয়াসিং প্যাটার্ন (যেমন একটি স্লাইসকে দুটি disjoint `&mut` অংশে ভাগ করা) borrow checker স্ট্যাটিকভাবে প্রমাণ করতে পারে না। একজন Top 1% Rust ইঞ্জিনিয়ারের আসল দক্ষতা `unsafe` এড়িয়ে যাওয়া নয় — বরং সেটিকে ক্ষুদ্রতম সীমানায় বেঁধে রেখে গাণিতিকভাবে **sound** প্রমাণ করা এবং **Miri** দিয়ে যাচাই করা।",
      en: "Even Rust's standard library (`Vec<T>`, `Arc<T>`, `slice::split_at_mut`) and async runtimes rely on `unsafe` because static analysis cannot prove every valid hardware or disjoint-aliasing invariant. Top 1% Rust engineers do not blindly avoid `unsafe`—they isolate it inside minimal, auditable boundaries, prove **soundness** with explicit invariants, and verify execution under **Miri**.",
    },
    mentalModel: {
      heading: {
        bn: "`unsafe` মানে borrow checker বন্ধ করা নয় — শুধু ৫টি অতিরিক্ত ক্ষমতায় নিজের কাঁধে প্রমাণের দায়িত্ব নেওয়া",
        en: "`unsafe` Does Not Turn Off the Borrow Checker—It Unlocks 5 Superpowers Under Your Proof",
      },
      paragraphs: [
        {
          bn: "একটি জনপ্রিয় ভুল ধারণা হলো `unsafe { ... }` ব্লকের ভেতরে Rust-এর সব সেফটি চেক বন্ধ হয়ে যায়। আসলে মোটেও না! Borrow checker, type checker, এবং lifetime checker আগের মতোই পুরোদমে সচল থাকে। `unsafe` শুধু **৫টি নির্দিষ্ট সুপারপাওয়ার** আনলক করে: (১) raw pointer (`*const T` / `*mut T`) dereference করা, (২) `unsafe fn` বা ফাংশন কল করা (Rust 2024-এ `extern` ফাংশনসহ), (৩) `static mut` ভেরিয়েবল অ্যাক্সেস বা পরিবর্তন করা, (৪) `unsafe trait` ইমপ্লিমেন্ট করা (`Send`, `Sync`), এবং (৫) `union`-এর ফিল্ড পড়া (Rust Book Ch. 20.1)।",
          en: "A common myth says `unsafe { ... }` disables the borrow checker. It does not! Lifetime, type, and borrow checks remain fully active. `unsafe` unlocks exactly **five superpowers** (Rust Book Ch. 20.1): (1) dereferencing raw pointers (`*const T` / `*mut T`), (2) calling `unsafe` functions or methods, (3) accessing or modifying `static mut` variables, (4) implementing `unsafe` traits (like `Send`/`Sync`), and (5) reading fields of a `union`.",
        },
        {
          bn: "সেফ আর আনসেফের মধ্যে চুক্তিটাকে বলে **Soundness**। একটি safe API তখনই **sound**, যখন কোনো নিরাপদ কলার কোনোভাবেই — অদ্ভুত ইনপুট, প্যানিক, রি-এন্ট্র্যান্ট কলব্যাক, বা মাল্টিথ্রেডিং দিয়েও — Undefined Behavior (UB) ঘটাতে না পারে। তাই প্রতিটি `unsafe` ব্লকের ঠিক ওপরে `// SAFETY:` কমেন্টে লিখতে হয় *কেন* প্রতিটি প্রিকন্ডিশন সত্য, আর প্রতিটি `unsafe fn`-এর ডক-কমেন্টে `# Safety` সেকশনে লিখতে হয় কলারকে কী মেনে চলতে হবে।",
          en: "The contract between safe and unsafe Rust is **soundness**: a safe API is *sound* if no possible sequence of safe calls—even with bizarre inputs, panics, re-entrant callbacks, or threads—can ever trigger Undefined Behavior (UB). Every `unsafe` block must carry a `// SAFETY:` comment proving its preconditions hold, and every `unsafe fn` must document its caller obligations in a `# Safety` section.",
        },
        {
          bn: "UB-এর সবচেয়ে সূক্ষ্ম শত্রু হলো **aliasing violation** — যেমন একই মেমোরিতে দুটি `&mut` রেফারেন্স একসাথে জীবিত থাকা, বা `&T` থাকা অবস্থায় সেই ঠিকানায় raw pointer দিয়ে লেখা। সাধারণ `cargo test` অনেক সময় এই বাগে পাস করে যায়, কিন্তু **`cargo +nightly miri test`** Rust-এর MIR ইন্টারপ্রিটারে প্রোগ্রামটি চালিয়ে uninitialized read, dangling pointer, misaligned access, এবং Stacked Borrows / Tree Borrows ভায়োলেশন সাথে সাথে ধরে ফেলে!",
          en: "The subtlest UB in Rust is **aliasing violation**: two live `&mut` references to the same byte, or mutating through a raw pointer derived outside the active borrow tag. Regular `cargo test` often passes silently under UB, whereas **`cargo +nightly miri test`** interprets MIR directly and deterministically flags uninitialized reads, invalid alignment, use-after-free, data races, and Stacked/Tree Borrows violations.",
        },
      ],
      analogy: {
        bn: "`unsafe` ব্লক হলো একটি বিমানের ককপিটের লাল কভারওয়ালা সুইচ। কভারটা তুললেই অটোপাইলট বন্ধ হয় না, কিন্তু যে সুইচটা টিপছ তার পুরো ফ্লাইট-সেফটি চেকলিস্ট (`// SAFETY:`) পাইলটকেই যাচাই করতে হয় — আর Miri হলো ফ্লাইট সিমুলেটর যেটা টেকঅফের আগেই প্রতিটি ভুল ধরিয়ে দেয়।",
        en: "Think of `unsafe` as lifting a guarded cover in a cockpit. The autopilot stays on for everything else, but you assume full legal responsibility for the guarded switch—writing down the pre-flight checklist (`// SAFETY:`), while Miri acts as the ruthless flight simulator catching hidden faults before takeoff.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে অনুমান করো: তুমি একটি `let mut x = 10;` বানালে, তারপর `let p: *mut i32 = &mut x;` তৈরি করে `*p = 20;` লিখলে — কোনো `unsafe` ছাড়া। `rustc --edition 2024` কি কম্পাইল করবে, নাকি কোন এরর কোড দেবে?",
        en: "Predict first: you create `let mut x = 10;`, cast `let p: *mut i32 = &mut x;`, and write `*p = 20;` without an `unsafe` block. Does `rustc --edition 2024` compile it, or emit a specific error code?",
      },
      answer: {
        bn: "Raw pointer তৈরি করা (`&mut x as *mut i32`) সম্পূর্ণ নিরাপদ! কিন্তু সেটিকে dereference করা (`*p = 20`) কম্পাইল এরর দেয়: **`error[E0133]: dereference of raw pointer is unsafe and requires unsafe block`**।",
        en: "Creating a raw pointer (`&mut x as *mut i32`) is completely safe! Dereferencing it (`*p = 20`) fails with **`error[E0133]: dereference of raw pointer is unsafe and requires unsafe block`**.",
      },
    },
    visualizerId: "safety-compare",
    visualizerIntro: {
      bn: "নিচের মেমোরি সেফটি তুলনায় দেখো কীভাবে C-তে প্রতিটি পয়েন্টার অপারেশনই অরক্ষিত, আর Rust কীভাবে সাধারণ কোডকে কম্পাইল-টাইমে নিরাপদ রেখে কেবল `unsafe` সীমানায় ম্যানুয়াল প্রুফ ও Miri ভেরিফিকেশন সীমাবদ্ধ করে।",
      en: "Compare how C leaves every pointer dereference unchecked, whereas Rust keeps everyday code statically verified and isolates manual proofs and Miri checks strictly inside `unsafe` boundaries.",
    },
    codeExample: {
      title: {
        bn: "সেফ API-এর ভেতরে Sound `unsafe`: `split_two` (`slice::split_at_mut`-এর মূল প্যাটার্ন)",
        en: "Sound `unsafe` Behind a Safe API: `split_two` (Core `slice::split_at_mut` Pattern)",
      },
      description: {
        bn: "Rust-এর borrow checker নিজে প্রমাণ করতে পারে না যে একই স্লাইসের `[0..mid)` এবং `[mid..len)` অংশ দুটি পরস্পরবিচ্ছিন্ন (disjoint)। এখানে বাউন্ডারি চেক ও `// SAFETY:` ইনভ্যারিয়েন্ট দিয়ে একটি সম্পূর্ণ sound সেফ ফাংশন তৈরি করা হয়েছে।",
        en: "Rust's borrow checker cannot statically prove that `[0..mid)` and `[mid..len)` of the same slice are disjoint. A runtime `assert!` plus four explicit `// SAFETY:` invariants turn raw pointer math into a sound safe abstraction.",
      },
      c: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
#include <stdio.h>
int main(void) {
    printf("Open the Rust tab for the full runnable Rust 2024 example.\\n");
    return 0;
}`,
        note: {
          bn: "এই লেসনটি Rust-কেন্দ্রিক (`rust-only` মোডে C ট্যাব লুকানো থাকে)।",
          en: "This lesson is Rust-focused (hidden under `rust-only` mode).",
        },
        runCmd: "gcc note.c -o note && ./note",
      },
      rust: {
        code: `use std::slice;

/// Splits a mutable slice into two disjoint mutable slices at \`mid\`.
/// Mirrors the core pattern behind \`slice::split_at_mut\`.
fn split_two<T>(values: &mut [T], mid: usize) -> (&mut [T], &mut [T]) {
    let len = values.len();
    assert!(mid <= len, "mid ({mid}) out of bounds for len ({len})");

    let ptr = values.as_mut_ptr();
    // SAFETY:
    // 1. \`mid <= len\`, so both ranges [0..mid) and [mid..len) stay within the allocation.
    // 2. \`ptr\` is properly aligned and non-null (derived from \`&mut [T]\`).
    // 3. The two returned slices are strictly disjoint, so no aliasing \`&mut\` exists.
    // 4. The lifetime of both slices is tied to \`values\`.
    unsafe {
        (
            slice::from_raw_parts_mut(ptr, mid),
            slice::from_raw_parts_mut(ptr.add(mid), len - mid),
        )
    }
}

fn main() {
    let mut nums = [10, 20, 30, 40, 50];
    let (left, right) = split_two(&mut nums, 2);
    left[0] = 99;
    right[2] = 77;
    println!("left={left:?}, right={right:?}");
    println!("nums={nums:?}");
}`,
        note: {
          bn: "`rustc --edition 2024` ও `cargo +nightly miri test` দুটোতেই ক্লিন পাস করে। `left` এবং `right`-এর কোনো ওভারল্যাপ নেই বলেই অ্যালিয়াসিং অক্ষুণ্ণ থাকে।",
          en: "Compiles cleanly under `rustc --edition 2024` and passes `cargo +nightly miri test` with zero UB. Disjointness guarantees aliasing soundness.",
        },
        runCmd: "rustc --edition 2024 main.rs -o app && ./app",
      },
      csharp: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
Console.WriteLine("Open the Rust tab for the full runnable Rust 2024 example.");`,
        note: {
          bn: "এই লেসনটি Rust-কেন্দ্রিক (`rust-only` মোডে C# ট্যাব লুকানো থাকে)।",
          en: "This lesson is Rust-focused (hidden under `rust-only` mode).",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "`unsafe` মাত্র ৫টি ক্ষমতা দেয় — borrow checker বন্ধ করে না", en: "`unsafe` unlocks 5 superpowers; borrow checking stays on" },
        detail: {
          bn: "Raw pointer deref, `unsafe fn` কল, `static mut` অ্যাক্সেস, `unsafe trait` ইমপ্লিমেন্ট, এবং `union` ফিল্ড পড়া — এগুলোর বাইরে সব নিয়ম অপরিবর্তিত থাকে।",
          en: "Raw pointer deref, calling `unsafe fn`, touching `static mut`, implementing `unsafe trait`, and reading `union` fields are the only gated operations.",
        },
      },
      {
        title: { bn: "সফটওয়্যার আর্কিটেকচারে `unsafe` মানেই ছোট্ট নিরাপদ সীমানা", en: "Keep `unsafe` tiny and wrap it in a sound safe API" },
        detail: {
          bn: "পাবলিক API যতটা সম্ভব safe রাখো, `unsafe` ফাংশনকে প্রাইভেট মডিউলে আটকে দাও, এবং প্রতিটি `unsafe` ব্লকে `// SAFETY:` প্রমাণ লেখো।",
          en: "Keep public surfaces safe, isolate invariants inside a small module boundary, and attach explicit `// SAFETY:` proofs to every block.",
        },
      },
      {
        title: { bn: "Soundness হলো সর্বজনীন চুক্তি, শুধু হ্যাপি-পাথ নয়", en: "Soundness must hold against every possible safe caller" },
        detail: {
          bn: "যদি একটি safe ফাংশনকে কোনো অদ্ভুত ইনপুট দিয়েও UB ঘটানো যায়, তবে সেই ফাংশনটি **unsound** — এমনকি বর্তমান প্রোগ্রামে ক্র্যাশ না করলেও।",
          en: "If *any* safe call sequence can trigger UB (even via panics or unusual lengths), the abstraction is **unsound** regardless of whether tests happen to crash.",
        },
      },
      {
        title: { bn: "`cargo +nightly miri test` হলো Rust-এর UB রেডার", en: "Run `cargo +nightly miri test` to catch invisible UB" },
        detail: {
          bn: "অ্যালিয়াসিং ভায়োলেশন, dangling pointer, uninitialized memory ও data race সাধারণ টেস্টে লুকিয়ে থাকে; Miri সেগুলো নির্ভুলভাবে ধরে।",
          en: "Aliasing bugs, dangling pointers, uninit reads, and data races often evade optimized builds; Miri flags them deterministically.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "ডিফল্ট মেমোরি সেফটি", en: "Default Memory Safety" },
        c: { bn: "সব ফাংশনই ডিফল্টভাবে unsafe", en: "Every function is implicitly unsafe" },
        rust: { bn: "ডিফল্ট safe; `unsafe` সুনির্দিষ্টভাবে চিহ্নিত", en: "Safe by default; `unsafe` explicitly fenced" },
        csharp: { bn: "ম্যানেজড ও টাইপ-সেফ; `unsafe` ব্লকে পয়েন্টার অপশনাল", en: "Managed safe by default; opt-in `unsafe` pointer blocks" },
      },
      {
        label: { bn: "অদৃশ্য UB ডিটেকশন", en: "Invisible UB Detection" },
        c: { bn: "ASan / UBSan / TSan / Valgrind", en: "ASan / UBSan / TSan / Valgrind" },
        rust: { bn: "Miri (MIR ইন্টারপ্রিটার + Stacked/Tree Borrows)", en: "Miri (MIR interpreter + Stacked/Tree Borrows)" },
        csharp: { bn: "GC/বাউন্ডস চেক; `unsafe` কোডে সীমিত ডায়াগনস্টিক", en: "Runtime bounds/GC checks; limited checks inside `unsafe`" },
      },
    ],
    quiz: [
      {
        id: "rs-t4-l1-q1",
        question: {
          bn: "Rust Book Ch. 20.1 অনুযায়ী নিচের কোন কাজটি করার জন্য `unsafe` ব্লকের **দরকার হয় না**?",
          en: "According to Rust Book Ch. 20.1, which of the following does **NOT** require an `unsafe` block?",
        },
        options: [
          { bn: "একটি `*const i32` raw pointer dereference করা", en: "Dereferencing a `*const i32` raw pointer" },
          { bn: "একটি রেফারেন্স থেকে raw pointer তৈরি করা (`let p = &x as *const i32;`)", en: "Creating a raw pointer from a reference (`let p = &x as *const i32;`)" },
          { bn: "একটি `union`-এর ফিল্ড পড়া", en: "Reading a field of a `union`" },
          { bn: "একটি `unsafe trait` ইমপ্লিমেন্ট করা", en: "Implementing an `unsafe trait`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Raw pointer তৈরি করা কখনোই UB ঘটাতে পারে না, তাই এটি safe কোডেই করা যায়। শুধু সেটিকে dereference করলেই `E0133` এরর আসে এবং `unsafe` ব্লক লাগে।",
          en: "Constructing a raw pointer cannot cause UB by itself, so Rust allows it in safe code. Only dereferencing it requires `unsafe` (`E0133`).",
        },
      },
      {
        id: "rs-t4-l1-q2",
        question: {
          bn: "Rust-এ একটি `pub fn` কে কখন **unsound** বলা হয়?",
          en: "When is a `pub fn` (safe API) considered **unsound** in Rust?",
        },
        options: [
          { bn: "যখন ফাংশনটি ভুল ইনপুটে `panic!` করে", en: "Whenever the function calls `panic!` on bad input" },
          { bn: "যখন ফাংশনের ভেতরে কোনো `unsafe` ব্লক থাকে", en: "Whenever its body contains an `unsafe` block" },
          { bn: "যখন কোনো নিরাপদ কলার এমনভাবে ফাংশনটি কল করতে পারে যা Undefined Behavior ঘটায়", en: "Whenever any safe caller can invoke it in a way that causes Undefined Behavior" },
          { bn: "যখন ফাংশনটি `Option` রিটার্ন না করে `Result` রিটার্ন করে", en: "Whenever it returns `Result` instead of `Option`" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "`panic!` মেমোরি-সেফ; কিন্তু একটি safe API যদি কলারের যেকোনো বৈধ ব্যবহারে UB ঘটানোর সুযোগ দেয় (যেমন বাউন্ড চেক বাদ দেওয়া), তবে তা unsound।",
          en: "Panicking is memory-safe. An API is unsound specifically if *some* safe usage can trigger Undefined Behavior.",
        },
      },
      {
        id: "rs-t4-l1-q3",
        question: {
          bn: "`slice::from_raw_parts_mut(ptr, len)` কল করার আগে নিচের কোনটি সত্য হওয়া বাধ্যতামূলক?",
          en: "Which condition MUST hold before calling `slice::from_raw_parts_mut(ptr, len)`?",
        },
        options: [
          { bn: "`len == 0` হলেও `ptr` ইচ্ছেমতো `0x0` (null) হতে পারবে", en: "`ptr` may be null (`0x0`) whenever `len == 0`" },
          { bn: "`ptr` অবশ্যই non-null ও properly aligned হতে হবে, `[ptr..ptr+len)` একই allocation-এর ভেতরে initialized ও aliasing-মুক্ত হতে হবে", en: "`ptr` must be non-null and aligned, and the entire range must be one initialized allocation with no aliasing references" },
          { bn: "`len` যেকোনো `u128` মান হতে পারে", en: "`len` may be any `u128` integer" },
          { bn: "`ptr` অবশ্যই হিপে (`Box`) বরাদ্দ থাকতে হবে", en: "`ptr` must point to heap memory allocated via `Box`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "এমনকি `len == 0` হলেও null বা misaligned পয়েন্টার দিয়ে `from_raw_parts_mut` কল করা সরাসরি UB! ফাঁকা স্লাইসের জন্য `NonNull::dangling()` ব্যবহার করতে হয়।",
          en: "Even when `len == 0`, passing a null or misaligned pointer is instant UB; empty raw slices must use `NonNull::dangling()`.",
        },
      },
      {
        id: "rs-t4-l1-q4",
        question: {
          bn: "`cargo +nightly miri test` সাধারণ `cargo test`-এর চেয়ে ভিন্নভাবে কী পরীক্ষা করতে পারে?",
          en: "What class of bugs can `cargo +nightly miri test` catch that normal `cargo test` routinely misses?",
        },
        options: [
          { bn: "SQL কোয়েরির ইনডেক্স মিসিং", en: "Missing database indexes in SQL queries" },
          { bn: "Undefined Behavior — যেমন uninitialized read, aliasing violation (Stacked/Tree Borrows), dangling pointer, ও data race", en: "Undefined Behavior such as uninitialized reads, aliasing violations (Stacked/Tree Borrows), dangling pointers, and data races" },
          { bn: "Cargo.toml-এ পুরোনো ডিপেন্ডেন্সি ভার্সন", en: "Outdated crate versions inside `Cargo.toml`" },
          { bn: "সিনট্যাক্স ফরম্যাটিং (`rustfmt`)", en: "Code formatting violations (`rustfmt`)" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Miri সরাসরি Rust-এর Mid-level IR (MIR) ইন্টারপ্রিট করে এবং প্রতিটি বাইটের initialization ও borrow stack ট্র্যাক করে, ফলে নীরব UB-ও সাথে সাথেই ধরা পড়ে।",
          en: "Miri executes MIR while tracking per-byte initialization and borrow provenance tags, catching UB even when native tests appear to pass.",
        },
      },
      {
        id: "rs-t4-l1-q5",
        question: {
          bn: "Rust 2024 এডিশনে `unsafe fn` এর ভেতরে কোনো `unsafe` অপারেশন করলে কোনটি ঘটে?",
          en: "In Rust 2024 edition, what happens if you perform an `unsafe` operation directly inside an `unsafe fn` body without wrapping it in an `unsafe { ... }` block?",
        },
        options: [
          { bn: "কোনো ওয়ার্নিং বা এরর ছাড়াই কম্পাইল হয়", en: "It compiles silently with no warning or error" },
          { bn: "`unsafe_op_in_unsafe_fn` নিয়ম অনুযায়ী এখন ভেতরেও সুস্পষ্ট `unsafe { ... }` ব্লক লিখতে হয় (নয়তো কম্পাইলার ওয়ার্নিং দেয়)", en: "Because `unsafe_op_in_unsafe_fn` is enabled by default in Rust 2024, inner unsafe operations must be wrapped in explicit `unsafe { ... }` blocks (otherwise warned)" },
          { bn: "`unsafe fn` Rust 2024 থেকে মুছে ফেলা হয়েছে", en: "`unsafe fn` was removed from Rust 2024" },
          { bn: "এটি রানটাইমে স্বয়ংক্রিয়ভাবে `Result::Err` রিটার্ন করে", en: "It automatically converts panics to `Result::Err`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Rust 2024 এডিশন `unsafe_op_in_unsafe_fn` lint চালু করেছে — ফলে `unsafe fn` শুধু কলারের জন্য কন্ট্রাক্ট বোঝায়, আর ফাংশনের ভেতরের প্রতিটি unsafe কাজকে আলাদা `unsafe {}` ব্লক ও `// SAFETY:` কমেন্ট দিয়ে অডিটযোগ্য রাখতে হয়।",
          en: "Rust 2024 enables `unsafe_op_in_unsafe_fn` by default so each inner unsafe operation is explicitly fenced and documented with `// SAFETY:`.",
        },
      },
    ],
    furtherReading: [
      {
        title: "The Rust Programming Language — Ch. 20.1: Unsafe Rust",
        author: "Steve Klabnik & Carol Nichols",
        section: { bn: "Five unsafe superpowers & safe abstractions", en: "Five unsafe superpowers & safe abstractions" },
        isFree: true,
        url: "https://doc.rust-lang.org/book/ch20-01-unsafe-rust.html",
      },
      {
        title: "The Rustonomicon — Meet Safe and Unsafe",
        author: "The Rust Project Developers",
        section: { bn: "Soundness contract between safe and unsafe Rust", en: "Soundness contract between safe and unsafe Rust" },
        isFree: true,
        url: "https://doc.rust-lang.org/nomicon/meet-safe-and-unsafe.html",
      },
      {
        title: "Rust Compiler Error Index — E0133",
        author: "The Rust Project Developers",
        section: { bn: "Unsafe operations require unsafe blocks", en: "Unsafe operations require unsafe blocks" },
        isFree: true,
        url: "https://doc.rust-lang.org/error_codes/E0133.html",
      },
      {
        title: "Miri — Undefined Behavior Detector for Rust",
        author: "Rust Project (Ralf Jung et al.)",
        section: { bn: "Running cargo +nightly miri test in CI", en: "Running cargo +nightly miri test in CI" },
        isFree: true,
        url: "https://github.com/rust-lang/miri",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "Unsafe Rust ও Soundness-এর ৫টি মূল পরিভাষা",
          en: "5 Core Terms Behind Unsafe Rust & Soundness",
        },
        intro: {
          bn: "বড় সিস্টেম লাইব্রেরি রিভিউ বা লেখার আগে এই ৫টি শব্দে পুরো স্পষ্টতা থাকা দরকার।",
          en: "Before authoring or auditing `unsafe` code, lock in these five exact terms.",
        },
        terms: [
          {
            term: "Undefined Behavior (UB)",
            meaning: {
              bn: "এমন অবৈধ অবস্থা যার পর কম্পাইলার ও CPU যেকোনো ফলাফল (ক্র্যাশ, ডেটা করাপশন, কোড মুছে ফেলা) তৈরি করতে স্বাধীন।",
              en: "An illegal state after which the compiler may assume the code path never happens, causing arbitrary miscompilation or crashes.",
            },
          },
          {
            term: "Soundness",
            meaning: {
              bn: "গ্যারান্টি যে কোনো নিরাপদ কলার কোনোভাবেই এই API ব্যবহার করে UB ঘটাতে পারবে না।",
              en: "The guarantee that no possible safe usage of an API can ever produce Undefined Behavior.",
            },
          },
          {
            term: "Safety Invariant",
            meaning: {
              bn: "একটি স্ট্রাক্ট বা মডিউলের ভেতরের শর্ত (যেমন `len <= cap`), যা প্রতিটি পাবলিক মেথডের আগে ও পরে অবশ্যই সত্য থাকতে হয়।",
              en: "An internal property (such as `len <= cap`) preserved across every public method boundary to justify `unsafe` blocks.",
            },
          },
          {
            term: "Aliasing Violation",
            meaning: {
              bn: "একই মেমোরি বাইটের ওপর একসাথে দুটি `&mut` অথবা `&T` জীবিত থাকাকালীন অবৈধ রাইট করা।",
              en: "Creating overlapping active `&mut` references or mutating bytes through a pointer outside the active borrow provenance.",
            },
          },
          {
            term: "Miri",
            meaning: {
              bn: "Rust-এর অফিশিয়াল MIR ইন্টারপ্রিটার (`cargo +nightly miri test`) যা রানটাইমে UB এবং borrow-stack লঙ্ঘন শনাক্ত করে।",
              en: "Rust's official MIR interpreter (`cargo +nightly miri test`) detecting UB, leaks, races, and borrow-model violations.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "ভুল পদ্ধতি: `unsafe` ছাড়া raw pointer deref (`E0133`) এবং ইনভ্যারিয়েন্ট ছাড়া লেখা",
          en: "Anti-Pattern: Raw Pointer Dereference Without `unsafe` (`E0133`)",
        },
        intro: {
          bn: "নতুনরা অনেক সময় মনে করে raw pointer-ও সাধারণ রেফারেন্সের মতোই পড়া/লেখা যায় — `rustc` সাথে সাথে `E0133` দিয়ে থামিয়ে দেয়।",
          en: "Trying to dereference a raw pointer directly triggers `E0133`, reminding you that raw pointers carry zero validity guarantees.",
        },
        lang: "rust",
        code: `fn main() {
    let mut x = 5;
    let p = &mut x as *mut i32;
    *p = 10;
}`,
        output: `error[E0133]: dereference of raw pointer is unsafe and requires unsafe block
 --> main.rs:4:5
  |
4 |     *p = 10;
  |     ^^ dereference of raw pointer
  |
  = note: raw pointers may be null, dangling or unaligned; they can violate aliasing rules and cause data races: all of these are undefined behavior`,
        whyItFailed: [
          {
            bn: "Raw pointer তৈরি করা (`as *mut i32`) বৈধ, কিন্তু dereference (`*p`) Rust-এর ৫টি `unsafe` ক্ষমতার প্রথমটি।",
            en: "Constructing `*mut i32` is safe, whereas dereferencing `*p` requires the first of Rust's five `unsafe` superpowers.",
          },
          {
            bn: "কম্পাইলার নিজে প্রমাণ করে না যে `p` নাল নয়, অ্যালাইনড, বা অন্য কোনো `&`/`&mut`-এর সাথে ওভারল্যাপ করছে না।",
            en: "The compiler makes no guarantees that a raw pointer is non-null, aligned, initialized, or free from aliasing conflicts.",
          },
          {
            bn: "শুধু `unsafe {}` যোগ করাই যথেষ্ট নয় — প্রতিটি `unsafe` ব্লকে `// SAFETY:` প্রমাণ থাকা চাই।",
            en: "Wrapping `*p = 10` in `unsafe {}` silences the compiler, but only an explicit `// SAFETY:` proof makes it sound.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: সেফ বাউন্ডারি চেক দিয়ে প্রিকন্ডিশন এনফোর্স করা",
            en: "Step 1: Enforce Preconditions in Safe Rust First",
          },
          explain: {
            bn: "`unsafe` শুরু করার আগেই `assert!` দিয়ে `mid <= len` নিশ্চিত করো — ভুল ইনপুটে UB হওয়ার বদলে নিরাপদে প্যানিক করবে।",
            en: "Validate `mid <= len` before touching any raw pointers so invalid inputs panic safely instead of corrupting memory.",
          },
          lang: "rust",
          code: `fn check_split<T>(values: &[T], mid: usize) {
    let len = values.len();
    assert!(mid <= len, "mid ({mid}) > len ({len})");
    println!("safe precondition ok: [0..{mid}) and [{mid}..{len})");
}
fn main() {
    check_split(&[1, 2, 3, 4], 2);
}`,
          output: `safe precondition ok: [0..2) and [2..4)`,
          breakdown: [
            {
              bn: "কোনো `unsafe` ব্যবহার না করেই আমরা ইনডেক্স রেঞ্জের গাণিতিক প্রমাণ তৈরি করে নিয়েছি।",
              en: "Zero `unsafe` is needed to lock down the range invariant `0 <= mid <= len`.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: একই `&mut [T]` থেকে একটাই base raw pointer বের করা",
            en: "Step 2: Derive One Base Raw Pointer From `&mut [T]`",
          },
          explain: {
            bn: "ভুলে `values.as_mut_ptr()` দুবার কল করলে প্রথম pointer-এর borrow tag বাতিল হয়ে যেতে পারে (Stacked Borrows UB)! তাই একবারই `let ptr = values.as_mut_ptr();` নাও।",
            en: "Calling `values.as_mut_ptr()` twice invalidates the first pointer under Stacked Borrows! Derive a single root pointer `ptr` once and split offsets from it.",
          },
          lang: "rust",
          code: `fn main() {
    let mut data = [10, 20, 30, 40];
    let ptr: *mut i32 = data.as_mut_ptr();
    let second_half = unsafe { ptr.add(2) };
    println!("same provenance? {}", !ptr.is_null() && !second_half.is_null());
}`,
          output: `same provenance? true`,
          breakdown: [
            {
              bn: "`ptr.add(2)` মূল allocation-এর provenance অক্ষুণ্ণ রেখেই ২টি `i32` (৮ বাইট) এগোয়।",
              en: "`ptr.add(2)` advances by `2 * size_of::<i32>()` bytes while preserving the exact allocation provenance.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: `// SAFETY:` প্রমাণসহ দুটি Disjoint Slice তৈরি",
            en: "Step 3: Construct Disjoint Slices With `// SAFETY:` Proof",
          },
          explain: {
            bn: "`from_raw_parts_mut(ptr, mid)` ও `from_raw_parts_mut(ptr.add(mid), len - mid)` একে অপরের একটি বাইটও স্পর্শ করে না।",
            en: "Ranges `[0..mid)` and `[mid..len)` partition the buffer without overlapping a single byte.",
          },
          lang: "rust",
          code: `use std::slice;
fn main() {
    let mut nums = [1, 2, 3, 4];
    let len = nums.len();
    let mid = 2;
    let ptr = nums.as_mut_ptr();
    // SAFETY: mid <= len, ptr derived once, ranges [0..mid) and [mid..len) are disjoint.
    let (l, r) = unsafe {
        (
            slice::from_raw_parts_mut(ptr, mid),
            slice::from_raw_parts_mut(ptr.add(mid), len - mid),
        )
    };
    l[1] = 22;
    r[0] = 33;
    println!("nums={nums:?}");
}`,
          output: `nums=[1, 22, 33, 4]`,
          breakdown: [
            {
              bn: "রিটার্ন করা দুটি `&mut [i32]`-এর লাইফটাইম ইনপুট `nums`-এর সাথে বাঁধা থাকায় dangling হওয়ার সুযোগ নেই।",
              en: "Lifetime elision ties both output slices directly to `nums`, preventing use-after-free.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: `cargo +nightly miri test` দিয়ে প্রুফ যাচাই করা",
            en: "Step 4: Verify Aliasing & Provenance Under Miri",
          },
          explain: {
            bn: "ইউনিট টেস্টে edge case (`len == 0`, `mid == 0`, `mid == len`, ZST `()` স্লাইস!) চালিয়ে Miri দিয়ে অ্যালিয়াসিং ভায়োলেশন শূন্য কি না দেখো।",
            en: "Run edge cases (`len == 0`, `mid == 0`, `mid == len`, and ZST slices) through Miri to mechanically check aliasing rules.",
          },
          lang: "rust",
          code: `// Run: cargo +nightly miri test
#[test]
fn split_two_edge_cases() {
    let mut empty: [i32; 0] = [];
    let (a, b) = split_two(&mut empty, 0);
    assert!(a.is_empty() && b.is_empty());

    let mut zst = [(), (), ()];
    let (za, zb) = split_two(&mut zst, 1);
    assert_eq!((za.len(), zb.len()), (1, 2));
}`,
          output: `test split_two_edge_cases ... ok`,
          breakdown: [
            {
              bn: "Miri-তে `-Zmiri-tree-borrows` দিয়েও আধুনিক Tree Borrows মডেলের অধীনে অ্যালিয়াসিং পরীক্ষা করা যায়।",
              en: "Add `MIRIFLAGS=\"-Zmiri-strict-provenance\"` or `-Zmiri-tree-borrows` for even stricter CI auditing.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: { bn: "Unsafe Rust-এ ৪টি বিশেষ সিনট্যাক্স সতর্কতা", en: "4 High-Stakes Unsafe Syntax Warnings" },
        items: [
          {
            symbol: "*const T / *mut T",
            context: { bn: "Raw pointer", en: "Raw pointer types" },
            meaning: { bn: "এরা নাল, আনঅ্যালাইনড বা ড্যাংলিং হতে পারে এবং কোনো লাইফটাইম ট্র্যাক করে না।", en: "May be null, unaligned, or dangling; carries no lifetime tracking." },
          },
          {
            symbol: "unsafe fn",
            context: { bn: "ফাংশন সিগনেচার", en: "Function signature" },
            meaning: { bn: "কলারকে `# Safety` ডকে লেখা শর্তগুলো মেনে চলতে হবে — নতুবা UB।", en: "Declares caller preconditions documented in `# Safety`; violating them causes UB." },
          },
          {
            symbol: "unsafe trait",
            context: { bn: "ট্রেইট ডিক্লারেশন", en: "Trait contract" },
            meaning: { bn: "`Send`/`Sync`-এর মতো কম্পাইলার-নির্ভর ইনভ্যারিয়েন্ট; ভুল ইমপ্লিমেন্টে ডেটা রেস ঘটে।", en: "A marker contract the compiler trusts (like `Send`/`Sync`); wrong impls cause data races." },
          },
          {
            symbol: "// SAFETY:",
            context: { bn: "অডিট কমেন্ট", en: "Audit comment" },
            meaning: { bn: "কম্পাইলার পড়ে না, কিন্তু Top 1% কোড রিভিউয়ে ও `clippy::undocumented_unsafe_blocks`-এ বাধ্যতামূলক।", en: "Enforced by top teams and `clippy::undocumented_unsafe_blocks` to prove preconditions." },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "values.as_mut_ptr()",
          type: "*mut T",
          value: "0x... (aligned, non-null)",
          explanation: {
            bn: "স্লাইসের প্রথম এলিমেন্টের ঠিকানা দেয়; Rust-এ `unsafe` ছাড়াই কল করা যায়।",
            en: "Returns a raw mutable pointer to element 0; calling it is completely safe.",
          },
        },
        {
          expr: "ptr.add(mid)",
          type: "*mut T",
          value: "ptr + mid * size_of::<T>()",
          explanation: {
            bn: "বাইট নয় বরং `T` এর সংখ্যায় এগোয়; allocation-এর বাইরে গেলে UB (`wrapping_add` নিরাপদ অফসেট দেয়)।",
            en: "Advances by `mid` elements (not bytes); staying inside the same allocation is required.",
          },
        },
        {
          expr: "unsafe { *p = 10; }",
          type: "()",
          value: "writes 10 to *p",
          explanation: {
            bn: "প্রথম `unsafe` সুপারপাওয়ার — `p` বৈধ, অ্যালাইনড ও exclusive না হলে UB।",
            en: "First unsafe superpower; triggers UB if `p` is null, dangling, unaligned, or aliased.",
          },
        },
        {
          expr: "cargo +nightly miri test",
          type: "CLI check",
          value: "MIR UB verification",
          explanation: {
            bn: "বাইনারি চালানোর বদলে MIR ইন্টারপ্রিট করে অদৃশ্য UB, লিক ও রেস ধরে।",
            en: "Interprets MIR instead of machine code to flag invisible UB, leaks, and data races.",
          },
        },
      ],
      traps: [
        {
          title: { bn: "দুবার `as_mut_ptr()` ডেকে প্রথম পয়েন্টারকে invalidate করা", en: "Calling `as_mut_ptr()` Twice (Stacked Borrows UB)" },
          severity: "crash",
          lang: "rust",
          incorrectCode: `let mut buf = [1, 2, 3, 4];
let p1 = buf.as_mut_ptr();
let p2 = buf.as_mut_ptr().add(2); // reborrows buf, pops p1!
unsafe { *p1 = 9; *p2 = 8; }`,
          errorOutput: `error: Undefined Behavior: trying to retag from <tag> for Unique permission,
but that tag does not exist in the borrow stack for this location`,
          correctCode: `let mut buf = [1, 2, 3, 4];
let base = buf.as_mut_ptr();
unsafe {
    let p1 = base;
    let p2 = base.add(2);
    *p1 = 9;
    *p2 = 8;
}`,
          explanation: {
            bn: "দ্বিতীয় `buf.as_mut_ptr()` কলটি নতুন একটি `&mut buf` তৈরি করে, যা Stacked Borrows অনুযায়ী `p1`-এর অধিকার বাতিল করে দেয়! সবসময় একটি base পয়েন্টার থেকে অফসেট নাও।",
            en: "The second `buf.as_mut_ptr()` takes a fresh exclusive reborrow of `buf`, invalidating `p1` under Stacked Borrows. Derive all sibling pointers from a single root pointer.",
          },
        },
        {
          title: { bn: "Safe ফাংশনে বাউন্ডস চেক বাদ দিয়ে unsound API বানানো", en: "Missing Bounds Check Makes a Safe API Unsound" },
          severity: "security",
          lang: "rust",
          incorrectCode: `pub fn fast_get(slice: &[u8], idx: usize) -> u8 {
    unsafe { *slice.as_ptr().add(idx) } // UNSOUND!
}`,
          errorOutput: `Miri: pointer arithmetic failed: offset past end of allocation`,
          correctCode: `pub unsafe fn fast_get_unchecked(slice: &[u8], idx: usize) -> u8 {
    // Caller must guarantee idx < slice.len()
    unsafe { *slice.as_ptr().add(idx) }
}`,
          explanation: {
            bn: "যদি প্রিকন্ডিশন রানটাইমে চেক না করো, তাহলে ফাংশনটিকে অবশ্যই `pub unsafe fn` করতে হবে — নিরাপদ সিগনেচার রেখে UB-এর দরজা খোলা রাখা Rust-এ গুরুতর বাগ।",
            en: "If you omit runtime checks, the function *must* be marked `unsafe fn` with a `# Safety` contract. Leaving it safe creates an unsound API.",
          },
        },
        {
          title: { bn: "Rust 2024-এ `unsafe fn` ভেতরে `unsafe {}` ব্লক ছাড়া অপারেশন", en: "Omitting Inner `unsafe {}` Blocks in Rust 2024" },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `unsafe fn write_val(p: *mut i32, v: i32) {
    *p = v; // warned/denied by unsafe_op_in_unsafe_fn in Rust 2024
}`,
          errorOutput: `warning[unsafe_op_in_unsafe_fn]: dereference of raw pointer is unsafe and requires unsafe block`,
          correctCode: `/// # Safety
/// \`p\` must be valid for writes and properly aligned.
unsafe fn write_val(p: *mut i32, v: i32) {
    // SAFETY: guaranteed by caller contract.
    unsafe { *p = v; }
}`,
          explanation: {
            bn: "Rust 2024 থেকে প্রতিটি `unsafe` অপারেশনকে সুনির্দিষ্ট `unsafe { ... }` ব্লকে ঘিরে রাখা বাধ্যতামূলক মানদণ্ড — এতে অডিট করা সহজ হয়।",
            en: "Rust 2024 enforces `unsafe_op_in_unsafe_fn` so reviewers can pinpoint the exact unsafe line rather than scanning an entire function body.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "প্রোডাকশন Unsafe অডিটিং: `clippy`, Strict Provenance ও Miri CI",
          en: "Production Unsafe Auditing: Clippy Lints, Strict Provenance & Miri CI",
        },
        intro: {
          bn: "বড় Rust টিমগুলো কীভাবে হাজার লাইন `unsafe` কোডকে সম্পূর্ণ UB-মুক্ত রাখে?",
          en: "How top systems teams keep low-level Rust crates provably sound across every commit.",
        },
        blocks: [
          {
            title: { bn: "Crate-লেভেল Lints (Cargo.toml / lib.rs)", en: "Strict Crate-Level Unsafe Lints" },
            body: {
              bn: "`#![deny(unsafe_op_in_unsafe_fn)]` ও `#![warn(clippy::undocumented_unsafe_blocks)]` চালু রাখলে কোনো ডেভেলপার `// SAFETY:` প্রমাণ ছাড়া `unsafe` মার্জ করতে পারবে না।",
              en: "Deny undocumented unsafe blocks and implicit unsafe ops inside `unsafe fn` at the crate root so CI blocks sloppy reviews automatically.",
            },
            lang: "rust",
            code: `#![deny(unsafe_op_in_unsafe_fn)]
#![warn(clippy::undocumented_unsafe_blocks)]
#![warn(clippy::multiple_unsafe_ops_per_block)]`,
          },
          {
            title: { bn: "CI-তে Miri চালানো", en: "Running Miri on Every Pull Request" },
            body: {
              bn: "সব `unsafe` মডিউলের ইউনিট টেস্ট ও প্রোপার্টি টেস্ট Miri-তে চালাও — `rustc` ওপটিমাইজার যা লুকিয়ে রাখে, Miri তা সাথে সাথে প্রকাশ করে।",
              en: "Run unit tests covering every unsafe invariant under Miri in GitHub Actions so regressions never silently enter `main`.",
            },
            lang: "rust",
            code: `// Shell CI command:
// rustup +nightly component add miri
// MIRIFLAGS="-Zmiri-backtrace=full" cargo +nightly miri test`,
          },
        ],
        checklist: [
          { bn: "এই `unsafe` ব্লকটি সত্যিই কি safe Rust দিয়ে লেখা অসম্ভব বা মেপে দেখা বটলনেক?", en: "Is `unsafe` genuinely unavoidable or justified by a measured benchmark?" },
          { bn: "প্রতিটি `unsafe` ব্লকের ঠিক আগে সুস্পষ্ট `// SAFETY:` প্রমাণ লেখা আছে?", en: "Does every `unsafe` block carry an explicit `// SAFETY:` proof?" },
          { bn: "সব `unsafe fn`-এ `# Safety` ডক সেকশন ও প্রাইভেট সীমানা আছে?", en: "Does every `unsafe fn` document caller preconditions under `# Safety`?" },
          { bn: "এজ-কেসসহ `cargo +nightly miri test` পাস করেছে?", en: "Have edge-case tests passed under `cargo +nightly miri test`?" },
        ],
      },
      practicePrompt: {
        title: { bn: "চ্যালেঞ্জ: Safe `swap_bytes` বাফার হেল্পার লেখো", en: "Challenge: Write a Sound `swap_indices<T>` Using Disjoint Raw Pointers" },
        prompt: {
          bn: "একটি safe ফাংশন `swap_indices<T>(slice: &mut [T], i: usize, j: usize)` লেখো যা `i == j` হলে কিছুই করবে না, আর `i != j` হলে `ptr::swap` দিয়ে নিরাপদে মান দুটি অদলবদল করবে। বাউন্ডারি চেক ও `// SAFETY:` কমেন্ট যোগ করো।",
          en: "Implement a safe `swap_indices<T>(slice: &mut [T], i: usize, j: usize)` that handles out-of-bounds indices via `assert!`, early-returns on `i == j`, and swaps elements with `ptr::swap` backed by explicit `// SAFETY:` invariants.",
        },
        hint: {
          bn: "একবারই `let base = slice.as_mut_ptr();` নাও, এবং `ptr::swap(base.add(i), base.add(j))` ব্যবহার করো।",
          en: "Call `slice.as_mut_ptr()` once, then invoke `ptr::swap(base.add(i), base.add(j))`.",
        },
        lang: "rust",
        sampleSolution: `use std::ptr;

fn swap_indices<T>(slice: &mut [T], i: usize, j: usize) {
    let len = slice.len();
    assert!(i < len && j < len, "index out of bounds for len {len}");
    if i == j {
        return;
    }
    let base = slice.as_mut_ptr();
    // SAFETY: i < len and j < len, base is valid/aligned from &mut [T],
    // and both pointers derive from the same allocation.
    unsafe {
        ptr::swap(base.add(i), base.add(j));
    }
}

fn main() {
    let mut xs = ["a", "b", "c", "d"];
    swap_indices(&mut xs, 1, 3);
    assert_eq!(xs, ["a", "d", "c", "b"]);
    println!("{xs:?}");
}`,
      },
      nextBridge: {
        text: {
          bn: "এখন যেহেতু তুমি `unsafe` ও Miri-এর নিয়ম জেনেছ, পরের লেসনে চলো দেখি মেমোরির একদম বাইট লেভেলে Rust কীভাবে স্ট্রাক্ট সাজায়, কীভাবে `MaybeUninit<T>` দিয়ে নিরাপদে ইনিশিয়ালাইজ করে, এবং `PhantomData<T>` কী কাজে লাগে!",
          en: "Now that you command `unsafe` soundness and Miri, step inside byte-level memory layout: `#[repr(Rust)]` vs `#[repr(C)]`, DSTs/ZSTs, `MaybeUninit<T>` with `&raw mut`, and `PhantomData<T>`.",
        },
        nextSlug: "rust-data-layout-uninit",
        nextTitle: {
          bn: "Data Layout, `MaybeUninit<T>` ও `PhantomData<T>`",
          en: "Data Layout, `MaybeUninit<T>` & `PhantomData<T>`",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 73: Data Layout, #[repr], DSTs/ZSTs, MaybeUninit<T> & PhantomData<T>
  // =========================================================================
  {
    slug: "rust-data-layout-uninit",
    stageId: 1,
    order: 73,
    rustCurriculumTier: 4,
    codeMode: "rust-only",
    title: {
      bn: "Data Layout (`#[repr(C)]`), DST/ZST, `MaybeUninit<T>` ও `PhantomData<T>`",
      en: "Data Layout (`#[repr(C)]`), DSTs/ZSTs, `MaybeUninit<T>` & `PhantomData<T>`",
    },
    shortTitle: {
      bn: "Layout, MaybeUninit & PhantomData",
      en: "Layout, MaybeUninit & PhantomData",
    },
    summary: {
      bn: "`#[repr(Rust)]` ফিল্ড রিঅর্ডারিং ও niche optimization (`Option<&T>` = ৮ বাইট), C ABI-এর জন্য `#[repr(C)]`, fat-pointer DST ও শূন্য-বাইট ZST, `&raw mut` দিয়ে নিরাপদ `MaybeUninit<T>` ইনিশিয়ালাইজেশন এবং `PhantomData<T>` মার্কার টাইপ শেখো।",
      en: "Understand `#[repr(Rust)]` field reordering and niche optimization (`size_of::<Option<&T>>() == 8`), `#[repr(C)]` ABI layout, fat-pointer DSTs and zero-sized types, safe `MaybeUninit<T>` initialization with `&raw mut`, and `PhantomData<T>` markers.",
    },
    readMinutes: 21,
    difficulty: "Advanced",
    prerequisites: ["rust-unsafe-soundness-miri"],
    whyItMatters: {
      bn: "সিস্টেম প্রোগ্রামিংয়ে ভুল মেমোরি লেআউট বা অসম্পূর্ণভাবে ইনিশিয়ালাইজ করা স্ট্রাক্ট (`mem::uninitialized`!) তাৎক্ষণিক Undefined Behavior তৈরি করে। `#[repr(C)]`, DST fat pointers, ZST, `MaybeUninit<T>` এবং `PhantomData<T>` ছাড়া কোনো হাই-পারফরম্যান্স পার্সার, FFI বাউন্ডারি, বা কাস্টম কালেকশন (`Vec<T>`) নিরাপদে বানানো সম্ভব নয়।",
      en: "Wrong memory layout assumptions or creating references to uninitialized bytes trigger instant UB. Mastering `#[repr(C)]`, fat-pointer DSTs, ZSTs, `MaybeUninit<T>`, and `PhantomData<T>` is mandatory for zero-copy parsers, FFI structs, allocators, and custom collections.",
    },
    mentalModel: {
      heading: {
        bn: "`#[repr(Rust)]` প্যাডিং কমায়, `#[repr(C)]` লেআউট ফিক্স করে, `MaybeUninit` অর্ধ-তৈরি বাইট লুকায়",
        en: "`#[repr(Rust)]` Optimizes Layout, `#[repr(C)]` Freezes It, `MaybeUninit` Protects Uninit Bytes",
      },
      paragraphs: [
        {
          bn: "ডিফল্ট **`#[repr(Rust)]`**-এ কম্পাইলার ফিল্ডের ক্রম বদলে (reorder করে) অপ্রয়োজনীয় প্যাডিং কমাতে পারে — যেমন `(bool, u64, u8)` সাজিয়ে মাত্র **১৬ বাইট** করে ফেলে (যেখানে C লেআউটে ২৪ বাইট লাগত!)। তাছাড়া **niche optimization** দিয়ে অবৈধ বিট প্যাটার্ন (যেমন `&T`-এর `0`) কাজে লাগায় বলে `size_of::<Option<&T>>() == 8`! আর FFI বা ওয়্যার ফরম্যাটের জন্য **`#[repr(C)]`** লিখলে ফিল্ডের ক্রম হুবহু C কম্পাইলারের মতোই স্থির থাকে।",
          en: "Under default **`#[repr(Rust)]`**, `rustc` freely reorders fields to minimize padding—packing `(bool, u64, u8)` into **16 bytes** instead of 24! It also applies **niche optimization** so `size_of::<Option<&T>>() == 8` by reusing the forbidden `0` bit pattern for `None`. When crossing FFI or binary protocols, **`#[repr(C)]`** locks field order to match C ABI rules exactly.",
        },
        {
          bn: "**Dynamically Sized Types (DSTs)** — যেমন `str`, `[T]`, বা `dyn Trait` — এগুলোর সাইজ কম্পাইল-টাইমে অজানা, তাই রেফারেন্স (`&str`, `&[T]`, `&dyn Trait`) হয় **fat pointer** (১৬ বাইট: data ptr + length বা vtable ptr)। উল্টোদিকে **Zero-Sized Types (ZSTs)** — যেমন `()` বা ইউনিট স্ট্রাক্ট — **০ বাইট** জায়গা নেয়; `Vec<()>` কোনো হিপ মেমোরিই বরাদ্দ করে না!",
          en: "**Dynamically Sized Types (DSTs)** such as `str`, `[T]`, and `dyn Trait` have runtime sizes, so references to them are **fat pointers** (16 bytes on 64-bit: data pointer plus length or vtable pointer). **Zero-Sized Types (ZSTs)** like `()` or unit structs occupy **0 bytes**—allocating zero heap bytes even inside collections.",
        },
        {
          bn: "অ-ইনিশিয়ালাইজড মেমোরি থেকে কখনোই `T` বা `&mut T` বানানো যাবে না — এটাই Rust-এর কঠোর নিয়ম। তাই **`MaybeUninit<T>`** ব্যবহার করে আগে `&raw mut (*ptr).field` দিয়ে raw pointer নাও, `.write(val)` দিয়ে প্রতিটি ফিল্ড পূরণ করো, আর সব ফিল্ড ইনিশিয়ালাইজড হলেই কেবল `unsafe { slot.assume_init() }` কল করো। পাশাপাশি যেসব কাস্টম স্ট্রাক্টে শুধু `*const T` বা `*mut T` আছে, সেখানে লাইফটাইম, ওনারশিপ ও variance বোঝাতে **০-বাইট `PhantomData<T>`** ব্যবহার করা হয় (Rustonomicon Ch. 3)।",
          en: "Creating `&mut T` or a live `T` pointing to uninitialized bytes is instant UB. Instead, allocate **`MaybeUninit<T>`**, take field pointers via **`&raw mut (*ptr).field`** (never creating an intermediate reference!), populate them with **`.write(val)`**, and call **`unsafe { slot.assume_init() }`** once fully initialized. For custom smart pointers storing raw pointers, zero-sized **`PhantomData<T>`** restores exact lifetime, dropck, and variance semantics.",
        },
      ],
      analogy: {
        bn: "`MaybeUninit<Packet>` হলো একটি নির্মাণাধীন ফ্ল্যাট যার গায়ে 'প্রবেশ নিষেধ' বোর্ড ঝোলানো। `&raw mut (*ptr).seq` দিয়ে মিস্ত্রি ভেতরে ইলেকট্রিক কাজ করে (বাইরের কেউ সেটিকে সম্পূর্ণ ফ্ল্যাট ভাবে না); সব কাজ শেষ হলে তবেই `assume_init()` করে চাবি হস্তান্তর করা হয়!",
        en: "Think of `MaybeUninit<Packet>` as a house under construction wrapped in caution tape. `&raw mut (*ptr).seq` lets builders finish one room at a time without declaring the house livable; only once every room is finished does `assume_init()` hand over the keys.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে অনুমান করো (৬৪-বিট সিস্টেমে): `size_of::<Option<&i32>>()`, `size_of::<&str>()`, এবং `size_of::<PhantomData<String>>()` — এই তিনটির মান কত হবে?",
        en: "Predict first (on 64-bit): what are `size_of::<Option<&i32>>()`, `size_of::<&str>()`, and `size_of::<PhantomData<String>>()`?",
      },
      answer: {
        bn: "`Option<&i32>` = **8 বাইট** (niche optimization!), `&str` = **16 বাইট** (DST fat pointer: ptr + len), আর `PhantomData<String>` = **0 বাইট** (ZST মার্কার)!",
        en: "`Option<&i32>` = **8 bytes** (niche optimization!), `&str` = **16 bytes** (fat pointer: ptr + len), and `PhantomData<String>` = **0 bytes** (zero-sized marker)!",
      },
    },
    visualizerId: "byte-memory",
    visualizerIntro: {
      bn: "নিচের বাইট-মেমোরি ভিজ্যুয়ালাইজারে অ্যালাইনমেন্ট বাউন্ডারি ও প্যাডিং গ্যাপগুলো খেয়াল করো — `#[repr(Rust)]` কীভাবে প্যাডিং কমিয়ে টাইট লেআউট বানায় আর `#[repr(C)]` কীভাবে C-সামঞ্জস্যপূর্ণ অফসেট রাখে।",
      en: "Inspect byte boundaries, alignment, and padding gaps below to see why field order directly drives struct size under `#[repr(C)]` versus compiler reordering under `#[repr(Rust)]`.",
    },
    codeExample: {
      title: {
        bn: "`#[repr(Rust)]` বনাম `#[repr(C)]`, DST/ZST, `MaybeUninit` (`&raw mut`) ও `PhantomData`",
        en: "`#[repr(Rust)]` vs `#[repr(C)]`, DSTs/ZSTs, `MaybeUninit` (`&raw mut`) & `PhantomData`",
      },
      description: {
        bn: "একটি সম্পূর্ণ রানএবল Rust 2024 প্রোগ্রামে মেমোরি সাইজ পরীক্ষা, নিরাপদ field-by-field `MaybeUninit<Packet>` ইনিশিয়ালাইজেশন (`&raw mut` + `.write()`), এবং `PhantomData<&'a T>` মার্কার।",
        en: "A runnable Rust 2024 program measuring struct layouts, niche optimization, fat pointers, ZSTs, sound `MaybeUninit<Packet>` initialization with `&raw mut` + `.write()`, and `PhantomData<&'a T>`.",
      },
      c: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
#include <stdio.h>
int main(void) {
    printf("Open the Rust tab for the full runnable Rust 2024 example.\\n");
    return 0;
}`,
        note: {
          bn: "এই লেসনটি Rust-কেন্দ্রিক (`rust-only` মোডে C ট্যাব লুকানো থাকে)।",
          en: "This lesson is Rust-focused (hidden under `rust-only` mode).",
        },
        runCmd: "gcc note.c -o note && ./note",
      },
      rust: {
        code: `use std::marker::PhantomData;
use std::mem::{MaybeUninit, align_of, size_of};

#[allow(dead_code)]
#[repr(Rust)]
struct Unordered {
    flag: bool,   // 1 byte
    id: u64,      // 8 bytes
    tag: u8,      // 1 byte
}

#[allow(dead_code)]
#[repr(C)]
struct CHeader {
    version: u8,  // 1 byte (+ 3 padding)
    length: u32,  // 4 bytes
    flags: u16,   // 2 bytes (+ 2 tail padding)
}

#[derive(Debug)]
struct Packet {
    seq: u32,
    tag: u8,
}

// Zero-cost lifetime/variance marker without storing a real reference.
struct BorrowedView<'a, T> {
    ptr: *const T,
    _marker: PhantomData<&'a T>,
}

impl<'a, T> BorrowedView<'a, T> {
    fn new(r: &'a T) -> Self {
        Self { ptr: r as *const T, _marker: PhantomData }
    }
    fn get(&self) -> &'a T {
        // SAFETY: PhantomData<&'a T> binds Self to \`'a\`, so \`ptr\` stays valid for \`'a\`.
        unsafe { &*self.ptr }
    }
}

struct ZstMarker;

fn main() {
    println!("size Unordered (repr Rust) = {} (align {})", size_of::<Unordered>(), align_of::<Unordered>());
    println!("size CHeader   (repr C)    = {} (align {})", size_of::<CHeader>(), align_of::<CHeader>());
    println!("size &i32 = {}, Option<&i32> = {}", size_of::<&i32>(), size_of::<Option<&i32>>());
    println!("size &str (DST fat ptr) = {}, ZstMarker = {}", size_of::<&str>(), size_of::<ZstMarker>());

    // Safe field-by-field init using MaybeUninit + &raw mut (no intermediate UB reference!)
    let mut slot = MaybeUninit::<Packet>::uninit();
    let ptr = slot.as_mut_ptr();
    unsafe {
        (&raw mut (*ptr).seq).write(42);
        (&raw mut (*ptr).tag).write(7);
        let pkt = slot.assume_init();
        let view = BorrowedView::new(&pkt);
        println!("initialized: {:?}", view.get());
    }
}`,
        note: {
          bn: "`&raw mut (*ptr).seq` কোনো মধ্যবর্তী `&mut u32` তৈরি করে না, তাই Miri-তে কোনো UB ধরা পড়ে না।",
          en: "`&raw mut (*ptr).seq` avoids creating an intermediate `&mut` to uninitialized memory—zero UB under Miri.",
        },
        runCmd: "rustc --edition 2024 main.rs -o app && ./app",
      },
      csharp: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
Console.WriteLine("Open the Rust tab for the full runnable Rust 2024 example.");`,
        note: {
          bn: "এই লেসনটি Rust-কেন্দ্রিক (`rust-only` মোডে C# ট্যাব লুকানো থাকে)।",
          en: "This lesson is Rust-focused (hidden under `rust-only` mode).",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "`#[repr(Rust)]` প্যাডিং কমায়, `#[repr(C)]` ABI ফিক্স করে", en: "`#[repr(Rust)]` optimizes; `#[repr(C)]` freezes ABI" },
        detail: {
          bn: "অভ্যন্তরীণ স্ট্রাক্টে ডিফল্ট `repr(Rust)` রাখো; শুধু C FFI বা বাইনারি প্রোটোকলের জন্য `repr(C)` ব্যবহার করো।",
          en: "Keep default `repr(Rust)` internally for packing and niche optimizations; use `repr(C)` for FFI and stable layouts.",
        },
      },
      {
        title: { bn: "`Option<&T>` ও `Option<NonNull<T>>` = ৮ বাইট (Niche Optimization)", en: "Niche optimization shrinks `Option<&T>` to 8 bytes" },
        detail: {
          bn: "অবৈধ বিট প্যাটার্ন (`0`) পুনর্ব্যবহার করে কম্পাইলার অতিরিক্ত ট্যাগ বাইট ছাড়াই `None` প্রকাশ করে।",
          en: "Unused bit patterns (`0` for references and `NonNull`) encode `None` with zero extra space.",
        },
      },
      {
        title: { bn: "`MaybeUninit<T>` + `&raw mut` — কখনো অ-ইনিশিয়ালাইজড `&mut T` বানিও না", en: "Initialize `MaybeUninit<T>` via `&raw mut`, never `&mut`" },
        detail: {
          bn: "`mem::uninitialized()` পুরোনো ও UB-প্রবণ; আধুনিক Rust-এ `MaybeUninit` ও `(&raw mut (*ptr).field).write(...)` ব্যবহার করো।",
          en: "`mem::uninitialized()` is deprecated UB; always use `MaybeUninit` with `&raw mut (*ptr).field` and `.write()`.",
        },
      },
      {
        title: { bn: "`PhantomData<T>` = ০ বাইট, কিন্তু কম্পাইলারের কাছে আসল টাইপ চুক্তি", en: "`PhantomData<T>` costs 0 bytes yet enforces type contracts" },
        detail: {
          bn: "Raw pointer হোল্ড করা স্ট্রাক্টে লাইফটাইম, `Send`/`Sync`, drop check এবং variance সঠিকভাবে বেঁধে দেয়।",
          en: "Guides lifetime checking, variance, auto-trait inference, and drop check on structs holding raw pointers.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "ডিফল্ট স্ট্রাক্ট রিঅর্ডারিং", en: "Default Field Reordering" },
        c: { bn: "অনুমোদিত নয় (ডিক্লারেশন ক্রম স্থির)", en: "Forbidden; fixed declaration order" },
        rust: { bn: "`repr(Rust)`-এ স্বয়ংক্রিয়; `repr(C)`-এ স্থির", en: "Automatic under `repr(Rust)`; fixed under `repr(C)`" },
        csharp: { bn: "CLR অটো-লেআউট (class); `StructLayout(Sequential)` অপশনাল", en: "CLR auto layout; opt-in `StructLayout(Sequential)`" },
      },
      {
        label: { bn: "শূন্য-ওভারহেড Optional রেফারেন্স", en: "Zero-Overhead Optional Ref" },
        c: { bn: "`T *` (নাল পয়েন্টার — চেক ছাড়া UB)", en: "`T *` (unchecked nullable pointer)" },
        rust: { bn: "`Option<&T>` = ৮ বাইট (নিরাপদ + niche)", en: "`Option<&T>` = 8 bytes (checked + niche)" },
        csharp: { bn: "`T?` = ৮ বাইট রেফারেন্স (রানটাইম NRE ঝুঁকি)", en: "`T?` = 8-byte ref (runtime NRE possible)" },
      },
    ],
    quiz: [
      {
        id: "rs-t4-l2-q1",
        question: {
          bn: "৬৪-বিট আর্কিটেকচারে `size_of::<Option<&T>>()` কেন `16` না হয়ে `8` বাইট হয়?",
          en: "Why is `size_of::<Option<&T>>()` equal to `8` bytes instead of `16` on 64-bit platforms?",
        },
        options: [
          { bn: "কারণ Rust রেফারেন্সে ৩২-বিট কম্প্রেশন ব্যবহার করে", en: "Because Rust compresses references to 32 bits" },
          { bn: "Niche optimization: `&T` কখনো নাল (`0`) হতে পারে না বলে `rustc` সেই `0` বিট-প্যাটার্নটি `None` বোঝাতে পুনর্ব্যবহার করে", en: "Niche optimization: since `&T` can never be `0`, the compiler reuses the `0` bit pattern to represent `None`" },
          { bn: "কারণ `Option` হিপে বরাদ্দ হয়", en: "Because `Option` is heap-allocated" },
          { bn: "কারণ `None` আসলে কোনো মান রাখে না, তাই সাইজ ০ হয়", en: "Because `None` discards the whole variable at runtime" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "নন-নাল ইনভ্যারিয়েন্ট থাকায় (`&T`, `Box<T>`, `NonNull<T>`, `NonZeroU32`) `0` বিট প্যাটার্নটি একটি niche — এতে আলাদা ডিসক্রিমিন্যান্ট ট্যাগ লাগে না।",
          en: "Non-null pointer types guarantee `0` is never a valid value, giving the compiler a free niche to represent `None` with zero overhead.",
        },
      },
      {
        id: "rs-t4-l2-q2",
        question: {
          bn: "`MaybeUninit<Packet>`-এর একটি ফিল্ডে নিরাপদে মান লিখতে নিচের কোন সিনট্যাক্সটি UB-মুক্ত?",
          en: "Which syntax soundly writes to a field of an uninitialized `MaybeUninit<Packet>` without creating an invalid reference?",
        },
        options: [
          { bn: "`(*slot.as_mut_ptr()).seq = 42;`", en: "`(*slot.as_mut_ptr()).seq = 42;`" },
          { bn: "`(&mut (*slot.as_mut_ptr()).seq).write(42);`", en: "`(&mut (*slot.as_mut_ptr()).seq).write(42);`" },
          { bn: "`(&raw mut (*slot.as_mut_ptr()).seq).write(42);`", en: "`(&raw mut (*slot.as_mut_ptr()).seq).write(42);`" },
          { bn: "`let p: Packet = std::mem::uninitialized();`", en: "`let p: Packet = std::mem::uninitialized();`" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "`&raw mut` কোনো মধ্যবর্তী `&mut` রেফারেন্স তৈরি না করে সরাসরি raw pointer দেয়, আর `.write(42)` পুরোনো অ-ইনিশিয়ালাইজড মান drop করার চেষ্টা না করেই বাইট লিখে দেয়।",
          en: "`&raw mut` forms a raw pointer without asserting initialization, and `.write(42)` writes without dropping garbage bytes.",
        },
      },
      {
        id: "rs-t4-l2-q3",
        question: {
          bn: "একটি স্ট্রাক্টে `PhantomData<&'a T>` ফিল্ড যোগ করলে স্ট্রাক্টের মেমোরি সাইজ কত বাড়ে?",
          en: "How many bytes does adding a `PhantomData<&'a T>` field add to a struct's runtime size?",
        },
        options: [
          { bn: "৮ বাইট (একটি পয়েন্টার)", en: "8 bytes (one pointer)" },
          { bn: "১৬ বাইট (fat pointer)", en: "16 bytes (fat pointer)" },
          { bn: "০ বাইট — এটি সম্পূর্ণ Zero-Sized Type (ZST)", en: "0 bytes — it is a Zero-Sized Type (ZST)" },
          { bn: "`size_of::<T>()` বাইট", en: "`size_of::<T>()` bytes" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "`PhantomData<T>` একটি ZST — রানটাইমে কোনো জায়গা নেয় না, শুধু কম্পাইলারকে লাইফটাইম, variance, `Send`/`Sync` ও drop check সম্পর্কিত তথ্য দেয়।",
          en: "`PhantomData<T>` disappears completely at runtime (0 bytes) while conveying ownership, lifetime, variance, and auto-trait semantics to `rustc`.",
        },
      },
      {
        id: "rs-t4-l2-q4",
        question: {
          bn: "`#[repr(Rust)]` বনাম `#[repr(C)]` সম্পর্কে কোন বক্তব্যটি সঠিক?",
          en: "Which statement accurately contrasts `#[repr(Rust)]` and `#[repr(C)]`?",
        },
        options: [
          { bn: "`#[repr(Rust)]` সবসময় ডিক্লারেশন ক্রম ধরে রাখে", en: "`#[repr(Rust)]` always preserves exact source field order" },
          { bn: "`#[repr(C)]` প্যাডিং কমাতে ফিল্ড রিঅর্ডার করে", en: "`#[repr(C)]` reorders fields to minimize padding" },
          { bn: "`#[repr(Rust)]` প্যাডিং কমাতে ফিল্ড রিঅর্ডার করতে পারে, আর `#[repr(C)]` C ABI অনুযায়ী ডিক্লারেশন ক্রম স্থির রাখে", en: "`#[repr(Rust)]` may reorder fields to pack padding away, while `#[repr(C)]` locks field order per C ABI rules" },
          { bn: "`#[repr(C)]` স্ট্রাক্টে `impl` মেথড লেখা যায় না", en: "Structs marked `#[repr(C)]` cannot have `impl` blocks" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "ডিফল্ট `repr(Rust)`-এ কোনো ABI স্থায়িত্বের গ্যারান্টি নেই কিন্তু মেমোরি দক্ষতা বেশি; FFI-এর জন্য অবশ্যই `#[repr(C)]` ব্যবহার করতে হয়।",
          en: "Default `repr(Rust)` trades ABI stability for better packing; `#[repr(C)]` guarantees C-compatible offsets and ordering.",
        },
      },
      {
        id: "rs-t4-l2-q5",
        question: {
          bn: "কোন টাইপটি একটি **Dynamically Sized Type (DST)** যার রেফারেন্স ৬৪-বিটে ১৬-বাইট **fat pointer** হয়?",
          en: "Which type is a **Dynamically Sized Type (DST)** whose reference is a 16-byte **fat pointer** on 64-bit systems?",
        },
        options: [
          { bn: "`[u8; 16]`", en: "`[u8; 16]`" },
          { bn: "`str` (তাই `&str` = ptr + len)", en: "`str` (so `&str` = ptr + len)" },
          { bn: "`u64`", en: "`u64`" },
          { bn: "`()`", en: "`()`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`[u8; 16]` ও `u64`-এর সাইজ কম্পাইল-টাইমে জানা, `()` হলো ZST; কিন্তু `str`, `[T]`, ও `dyn Trait` হলো DST যাদের রেফারেন্সে metadata (len বা vtable ptr) থাকে।",
          en: "`str`, `[T]`, and `dyn Trait` have runtime-determined layouts, so references to them carry a second word of metadata alongside the data pointer.",
        },
      },
    ],
    furtherReading: [
      {
        title: "The Rustonomicon — Data Layout",
        author: "The Rust Project Developers",
        section: { bn: "repr(Rust), repr(C), repr(packed) & repr(transparent)", en: "repr(Rust), repr(C), repr(packed) & repr(transparent)" },
        isFree: true,
        url: "https://doc.rust-lang.org/nomicon/data.html",
      },
      {
        title: "The Rustonomicon — Uninitialized Memory & MaybeUninit",
        author: "The Rust Project Developers",
        section: { bn: "Checked & unchecked uninit initialization", en: "Checked & unchecked uninit initialization" },
        isFree: true,
        url: "https://doc.rust-lang.org/nomicon/unchecked-uninit.html",
      },
      {
        title: "The Rustonomicon — PhantomData",
        author: "The Rust Project Developers",
        section: { bn: "Encoding ownership, lifetimes & variance with ZST markers", en: "Encoding ownership, lifetimes & variance with ZST markers" },
        isFree: true,
        url: "https://doc.rust-lang.org/nomicon/phantom-data.html",
      },
      {
        title: "The Rustonomicon — Dynamically Sized Types & ZSTs",
        author: "The Rust Project Developers",
        section: { bn: "Exotically sized types (exotic-sizes.html)", en: "Exotically sized types (exotic-sizes.html)" },
        isFree: true,
        url: "https://doc.rust-lang.org/nomicon/exotic-sizes.html",
      },
    ],
    deepChapter: {
      primer: {
        title: { bn: "Data Layout-এর ৫টি মূল পরিভাষা", en: "5 Core Terms Behind Rust Data Layout" },
        intro: { bn: "মেমোরির প্রতিটি বাইট নিয়ন্ত্রণ করতে এই ৫টি কনসেপ্ট অপরিহার্য।", en: "These five terms explain how Rust maps types to exact bytes." },
        terms: [
          { term: "Niche Optimization", meaning: { bn: "কোনো টাইপের অবৈধ বিট প্যাটার্ন (যেমন `0`) দিয়ে `Option` ট্যাগ লুকিয়ে ফেলা।", en: "Reusing impossible bit patterns (like null `0`) to eliminate enum discriminant bytes." } },
          { term: "repr(C)", meaning: { bn: "C কম্পাইলারের মতোই স্থির ফিল্ড অর্ডার ও অ্যালাইনমেন্ট রুল।", en: "Attribute guaranteeing C-ABI-compatible field ordering and padding." } },
          { term: "Fat Pointer (DST)", meaning: { bn: "ডেটা পয়েন্টার + মেটাডেটা (দৈর্ঘ্য অথবা vtable ptr) — সাধারণত ২ ওয়ার্ড (১৬ বাইট)।", en: "Two-word pointer pairing a data address with length (`&str`/`&[T]`) or vtable (`&dyn Trait`)." } },
          { term: "MaybeUninit<T>", meaning: { bn: "সম্ভাব্য অ-ইনিশিয়ালাইজড বাইট ধরে রাখার নিরাপদ ইউনিয়ন র‍্যাপার।", en: "Wrapper telling the compiler its inner bytes may be uninitialized and must not be auto-dropped." } },
          { term: "PhantomData<T>", meaning: { bn: "০-বাইট মার্কার যা raw pointer স্ট্রাক্টকে সঠিক লাইফটাইম ও variance দেয়।", en: "Zero-sized marker restoring ownership, lifetime, and variance semantics." } },
        ],
      },
      naiveExample: {
        heading: { bn: "ভুল পদ্ধতি: অ-ইনিশিয়ালাইজড `MaybeUninit<String>`-এ `*ptr = val` লেখা", en: "Anti-Pattern: Assigning `*ptr = val` Directly on Uninitialized Memory" },
        intro: { bn: "অ-ইনিশিয়ালাইজড `String` স্লটে `=` অ্যাসাইন করলে Rust পুরোনো 'garbage' `String` drop করার চেষ্টা করে — সাথে সাথেই segfault/UB!", en: "Using plain assignment (`*ptr = ...`) on uninitialized memory tries to **drop the old garbage value**, causing immediate UB for non-`Copy` types like `String`." },
        lang: "rust",
        code: `use std::mem::MaybeUninit;
fn main() {
    let mut slot = MaybeUninit::<String>::uninit();
    let ptr = slot.as_mut_ptr();
    unsafe {
        *ptr = String::from("boom"); // Tries to DROP garbage bytes first!
        println!("{}", slot.assume_init());
    }
}`,
        output: `Miri error: Undefined Behavior: reading memory at alloc...[0x0..0x18], but memory is uninitialized`,
        whyItFailed: [
          { bn: "`*ptr = ...` মানে আগে পুরোনো মান drop করো, তারপর নতুন মান বসাও।", en: "Assignment drops the previous value at `*ptr` before overwriting it." },
          { bn: "`String`-এর ক্ষেত্রে আবর্জনা বাইটকে pointer ভেবে `free()` করতে গেলেই ক্র্যাশ বা UB হয়।", en: "For `String`, dropping uninitialized bytes frees a random garbage address." },
          { bn: "সঠিক সমাধান: `ptr.write(String::from(\"safe\"))` অথবা `slot.write(...)`!", en: "Always use `ptr.write(...)` (or `slot.write(...)`) which overwrites without dropping." },
        ],
      },
      microSteps: [
        {
          stepTitle: { bn: "ধাপ ১: `#[repr(Rust)]` বনাম `#[repr(C)]` মাপা", en: "Step 1: Measure `repr(Rust)` vs `repr(C)`" },
          explain: { bn: "একই ফিল্ড `bool, u64, u8` দুইভাবে সাজালে `repr(Rust)` ৮ বাইট বাঁচায়।", en: "Same three fields shrink by 8 bytes when `repr(Rust)` packs the two 1-byte fields together." },
          lang: "rust",
          code: `use std::mem::size_of;
#[allow(dead_code)] #[repr(C)] struct AsC { a: bool, b: u64, c: u8 }
#[allow(dead_code)] #[repr(Rust)] struct AsRust { a: bool, b: u64, c: u8 }
fn main() {
    println!("C={} bytes, Rust={} bytes", size_of::<AsC>(), size_of::<AsRust>());
}`,
          output: `C=24 bytes, Rust=16 bytes`,
          breakdown: [
            { bn: "হাজার হাজার এলিমেন্টের অ্যারেতে প্রতি স্ট্রাক্টে ৮ বাইট বাঁচানো মানে ক্যাশ-ফ্রেন্ডলি পারফরম্যান্স।", en: "Saving 8 bytes per element cuts cache footprint by 33% across large arrays." },
          ],
        },
        {
          stepTitle: { bn: "ধাপ ২: Niche Optimization ও DST যাচাই", en: "Step 2: Verify Niche Optimization & Fat Pointers" },
          explain: { bn: "`Option<&i32>`, `Option<NonNull<i32>>` ও `&[u8]` এর সাইজ চেক করো।", en: "Observe zero-overhead optional pointers and 16-byte slice fat pointers." },
          lang: "rust",
          code: `use std::mem::size_of;
use std::ptr::NonNull;
fn main() {
    println!("Option<&i32>={} Option<NonNull<i32>>={} &[u8]={}",
        size_of::<Option<&i32>>(),
        size_of::<Option<NonNull<i32>>>(),
        size_of::<&[u8]>());
}`,
          output: `Option<&i32>=8 Option<NonNull<i32>>=8 &[u8]=16`,
          breakdown: [
            { bn: "`NonNull<T>`-এ niche থাকার কারণেই `Option<NonNull<T>>` মাত্র ৮ বাইট।", en: "`NonNull<T>` enables the same null-pointer niche optimization as `&T`." },
          ],
        },
        {
          stepTitle: { bn: "ধাপ ৩: `&raw mut` দিয়ে ফিল্ড-বাই-ফিল্ড ইনিশিয়ালাইজেশন", en: "Step 3: Field-by-Field Init via `&raw mut`" },
          explain: { bn: "কখনোই মধ্যবর্তী `&mut` না বানিয়ে সরাসরি raw field pointer-এ `.write()` কল করো।", en: "Take raw pointers to each field and write values without touching uninit bytes." },
          lang: "rust",
          code: `use std::mem::MaybeUninit;
#[derive(Debug)]
struct Pair { x: u32, label: String }
fn main() {
    let mut slot = MaybeUninit::<Pair>::uninit();
    let ptr = slot.as_mut_ptr();
    unsafe {
        (&raw mut (*ptr).x).write(7);
        (&raw mut (*ptr).label).write(String::from("ok"));
        println!("{:?}", slot.assume_init());
    }
}`,
          output: `Pair { x: 7, label: "ok" }`,
          breakdown: [
            { bn: "`Pair` সম্পূর্ণ ইনিশিয়ালাইজড হওয়ার পরই `assume_init()` কল করা হয়েছে — এবং ড্রপ হলে `label` নিজেই মুক্ত হবে।", en: "Once `assume_init()` returns `Pair`, Rust owns and drops `label` normally." },
          ],
        },
        {
          stepTitle: { bn: "ধাপ ৪: `PhantomData` দিয়ে লাইফটাইম ও ওনারশিপ বেঁধে দেওয়া", en: "Step 4: Bind Lifetimes With `PhantomData`" },
          explain: { bn: "`PhantomData<&'a T>` থাকলে borrow checker raw-pointer wrapper-কেও আসল `&'a T`-এর মতোই সুরক্ষিত রাখে।", en: "`PhantomData<&'a T>` forces the wrapper to obey the exact borrow lifetime `'a`." },
          lang: "rust",
          code: `use std::marker::PhantomData;
use std::mem::size_of;
struct Handle<'a, T> { raw: *const T, _lt: PhantomData<&'a T> }
fn main() {
    println!("Handle size={}", size_of::<Handle<'_, u64>>());
}`,
          output: `Handle size=8`,
          breakdown: [
            { bn: "মার্কার যোগ করেও পুরো স্ট্রাক্টের সাইজ মাত্র ১টি পয়েন্টার (৮ বাইট)!", en: "Full borrow-checker protection at zero extra memory cost." },
          ],
        },
      ],
      symbolWarning: {
        title: { bn: "Layout ও Uninit কোডের ৪টি গুরুত্বপূর্ণ প্রতীক", en: "4 Critical Layout & Uninit Symbols" },
        items: [
          { symbol: "#[repr(C)]", context: { bn: "অ্যাট্রিবিউট", en: "Layout attribute" }, meaning: { bn: "C ABI অনুযায়ী ফিল্ড অর্ডার ও প্যাডিং ফিক্স করে।", en: "Freezes struct layout to match C rules." } },
          { symbol: "&raw mut", context: { bn: "Raw borrow অপারেটর", en: "Raw borrow syntax" }, meaning: { bn: "কোনো মধ্যবর্তী `&mut` তৈরি না করেই `*mut T` বানায় — `MaybeUninit`-এ অপরিহার্য।", en: "Forms `*mut` directly without creating an intermediate `&mut` reference." } },
          { symbol: "assume_init()", context: { bn: "Unsafe মেথড", en: "Unsafe transition" }, meaning: { bn: "সব বাইট/ফিল্ড ১০০% বৈধ ও ইনিশিয়ালাইজড হলেই কেবল কল করা যায়।", en: "Declares all bytes valid for `T`; premature calls are instant UB." } },
          { symbol: "PhantomData<T>", context: { bn: "ZST মার্কার", en: "Zero-sized marker" }, meaning: { bn: "০ বাইট জায়গায় কম্পাইলারকে লাইফটাইম, variance ও dropck বোঝায়।", en: "Signals ownership, variance, and drop check without storing bytes." } },
        ],
      },
      expressionInspector: [
        { expr: "size_of::<Option<&T>>()", type: "usize", value: "8 (64-bit)", explanation: { bn: "নাল-পয়েন্টার niche অপটিমাইজেশন।", en: "Zero-overhead optional reference via null niche." } },
        { expr: "size_of::<&str>()", type: "usize", value: "16 (64-bit)", explanation: { bn: "DST fat pointer: ptr (8B) + len (8B)।", en: "Data pointer plus byte length." } },
        { expr: "size_of::<PhantomData<T>>()", type: "usize", value: "0", explanation: { bn: "সম্পূর্ণ কম্পাইল-টাইম মার্কার।", en: "Pure compile-time marker, zero runtime bytes." } },
        { expr: "(&raw mut (*ptr).field).write(v)", type: "()", value: "sound init write", explanation: { bn: "পুরোনো মান drop না করেই নিরাপদে ফিল্ডে লেখে।", en: "Initializes field without dropping uninit bytes or creating `&mut`." } },
      ],
      traps: [
        {
          title: { bn: "`MaybeUninit` অ্যারের ভেতর আংশিক ইনিশিয়ালাইজেশন প্যানিক করলে লিক/UB", en: "Forgetting Drop Guard on Partial Array Initialization" },
          severity: "crash",
          lang: "rust",
          incorrectCode: `let mut arr = [const { MaybeUninit::<String>::uninit() }; 4];
for i in 0..4 {
    arr[i].write(may_panic(i)); // if i==2 panics, items 0 and 1 leak!
}`,
          errorOutput: `Memory leak (or UB if incorrectly assuming all 4 initialized in drop)`,
          correctCode: `// Track initialized count in a Drop guard, or use std::array::from_fn
let arr: [String; 4] = std::array::from_fn(|i| format!("item-{i}"));`,
          explanation: {
            bn: "`MaybeUninit` ভেতরের আইটেম নিজে drop করে না। লুপে প্যানিক হলে আগে লেখা `String`-গুলো ড্রপ গার্ড ছাড়া লিক হয়ে যাবে!",
            en: "Because `MaybeUninit` disables automatic drops, panicking halfway leaks earlier initialized elements unless a drop guard tracks `initialized_count`.",
          },
        },
        {
          title: { bn: "`#[repr(packed)]` ফিল্ডের সাধারণ রেফারেন্স নেওয়া (`E0793`)", en: "Borrowing Unaligned Fields of `#[repr(packed)]` (`E0793`)" },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `#[repr(packed)]
struct Packed { a: u8, b: u32 }
fn main() {
    let p = Packed { a: 1, b: 42 };
    let r = &p.b; // unaligned reference!
    println!("{r}");
}`,
          errorOutput: `error[E0793]: reference to packed field is unaligned`,
          correctCode: `#[repr(packed)]
struct Packed { a: u8, b: u32 }
fn main() {
    let p = Packed { a: 1, b: 42 };
    let b = p.b; // copy out by value instead of taking &p.b
    println!("{b}");
}`,
          explanation: {
            bn: "`repr(packed)` ফিল্ডে অ্যালাইনমেন্ট ১ হয়ে যায় — কিন্তু Rust রেফারেন্স অবশ্যই টাইপের অ্যালাইনমেন্ট মেনে চলবে। তাই রেফারেন্স না নিয়ে কপি বা `ptr::read_unaligned` ব্যবহার করো।",
            en: "References in Rust must always be aligned. Copy the value out or use `addr_of!` + `read_unaligned` instead of creating `&p.b`.",
          },
        },
        {
          title: { bn: "Raw-pointer স্ট্রাক্টে `PhantomData` না দিলে `unbounded lifetime` বাগ", en: "Missing `PhantomData` Creates Unbounded Lifetimes" },
          severity: "security",
          lang: "rust",
          incorrectCode: `struct BadView<'a, T> { ptr: *const T } // error[E0392]: parameter 'a is never used`,
          errorOutput: `error[E0392]: lifetime parameter \`'a\` is never used`,
          correctCode: `use std::marker::PhantomData;
struct GoodView<'a, T> { ptr: *const T, _marker: PhantomData<&'a T> }`,
          explanation: {
            bn: "`PhantomData<&'a T>` না দিলে Rust জানেই না `'a` কীভাবে ব্যবহার হবে — এমনকি ভুলবশত `PhantomData<*const T>` দিলে `Send`/`Sync` ও variance বদলে যেতে পারে!",
            en: "Choosing the right `PhantomData` flavor (`&'a T`, `&'a mut T`, `T`, `fn(T) -> T`) determines lifetime bounds, variance, and auto-traits.",
          },
        },
      ],
      advancedDive: {
        heading: { bn: "`repr(transparent)` ও `PhantomData` ভ্যারিয়েন্ট চিটশিট", en: "`repr(transparent)` & Choosing the Right `PhantomData`" },
        intro: { bn: "Rustonomicon-এর অফিসিয়াল টেবিল অনুযায়ী প্রতিটি `PhantomData<...>`-এর অর্থ আলাদা।", en: "Picking the wrong `PhantomData` signature silently breaks `Send`, `Sync`, or variance." },
        blocks: [
          {
            title: { bn: "FFI Newtype-এর জন্য `#[repr(transparent)]`", en: "Zero-ABI-Change Newtypes With `#[repr(transparent)]`" },
            body: { bn: "একটি ফিল্ডওয়ালা wrapper স্ট্রাক্টের ABI ভেতরের ফিল্ডের হুবহু সমান রাখতে `#[repr(transparent)]` ব্যবহার করো।", en: "Guarantees a single-field wrapper (plus ZSTs like `PhantomData`) has the exact ABI of its inner field across C FFI." },
            lang: "rust",
            code: `#[repr(transparent)]
pub struct Fd(i32); // Guaranteed identical ABI to C int`,
          },
          {
            title: { bn: "PhantomData Ownership & Variance ম্যাপিং", en: "PhantomData Semantics Quick Table" },
            body: { bn: "`PhantomData<T>` মানে owning (dropck + covariant); `PhantomData<&'a T>` মানে shared borrow; `PhantomData<&'a mut T>` মানে invariant over `T`; `PhantomData<fn(T) -> T>` মানে invariant without owning!", en: "Match the marker to your real relationship: `T` (owned), `&'a T` (shared ref), `&'a mut T` (mut ref), or `fn(T) -> T` (invariant, no dropck/auto-trait drag)." },
          },
        ],
        checklist: [
          { bn: "FFI বা বাইনারি স্ট্রাক্টে `#[repr(C)]` বা `#[repr(transparent)]` দেওয়া আছে?", en: "Are FFI structs marked `#[repr(C)]` or `#[repr(transparent)]`?" },
          { bn: "অ-ইনিশিয়ালাইজড মেমোরিতে `MaybeUninit<T>` + `&raw mut` + `.write()` ব্যবহার করেছো?", en: "Does uninit setup use `MaybeUninit<T>`, `&raw mut`, and `.write()`?" },
          { bn: "প্যানিক-সম্ভব আংশিক ইনিশিয়ালাইজেশনে drop guard আছে?", en: "Are partial initializations guarded against panics?" },
          { bn: "Raw-pointer স্ট্রাক্টে সঠিক `PhantomData` ফ্লেভার দেওয়া আছে?", en: "Does every raw-pointer wrapper carry the exact right `PhantomData`?" },
        ],
      },
      practicePrompt: {
        title: { bn: "চ্যালেঞ্জ: `MaybeUninit` দিয়ে `[u32; 5]` স্কয়ার টেবিল বানাও", en: "Challenge: Build a `[u32; 5]` Table via `MaybeUninit` & `assume_init`" },
        prompt: {
          bn: "`[const { MaybeUninit::<u32>::uninit() }; 5]` তৈরি করে লুপে `i * i` লিখে দাও, এবং শেষে নিরাপদে `transmute` বা `map` দিয়ে `[u32; 5]` রিটার্ন করো।",
          en: "Allocate `[const { MaybeUninit::<u32>::uninit() }; 5]`, initialize every element with `(i * i) as u32` via `.write()`, and safely convert it to `[u32; 5]`.",
        },
        hint: {
          bn: "`let result = arr.map(|x| unsafe { x.assume_init() });` — যেহেতু সব ৫টি স্লটে মান লেখা শেষ, এটি সম্পূর্ণ sound!",
          en: "Use `arr.map(|slot| unsafe { slot.assume_init() })` once all 5 slots are written.",
        },
        lang: "rust",
        sampleSolution: `use std::mem::MaybeUninit;

fn main() {
    let mut slots = [const { MaybeUninit::<u32>::uninit() }; 5];
    for (i, slot) in slots.iter_mut().enumerate() {
        slot.write((i * i) as u32);
    }
    // SAFETY: loop visited every index 0..5 and wrote a valid u32.
    let squares: [u32; 5] = slots.map(|s| unsafe { s.assume_init() });
    println!("squares={squares:?}");
}`,
      },
      nextBridge: {
        text: {
          bn: "মেমোরি লেআউট আর `PhantomData` বোঝার পর এবার চলো Rust টাইপ সিস্টেমের সবচেয়ে গভীর বিষয়গুলোতে: **Subtyping, Variance**, **`for<'a>` HRTBs**, এবং **Drop Check (`#[may_dangle]`)**!",
          en: "Now that you know how `PhantomData` alters variance and drop check, dive into Rust's deepest type-system laws: **Variance**, **Higher-Ranked Trait Bounds (`for<'a>`)**, and **Drop Check (`#[may_dangle]`)**.",
        },
        nextSlug: "rust-advanced-lifetimes-variance",
        nextTitle: {
          bn: "Variance, HRTBs (`for<'a>`) ও Drop Check",
          en: "Variance, HRTBs (`for<'a>`) & Drop Check",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 74: Subtyping, Variance, HRTBs (for<'a>) & Drop Check
  // =========================================================================
  {
    slug: "rust-advanced-lifetimes-variance",
    stageId: 1,
    order: 74,
    rustCurriculumTier: 4,
    codeMode: "rust-only",
    title: {
      bn: "Subtyping ও Variance, HRTBs (`for<'a>`) এবং Drop Check (`#[may_dangle]`)",
      en: "Subtyping & Variance, HRTBs (`for<'a>`) & Drop Check (`#[may_dangle]`)",
    },
    shortTitle: {
      bn: "Variance, HRTBs & Dropck",
      en: "Variance, HRTBs & Dropck",
    },
    summary: {
      bn: "কেন `&mut &'static str` কে `&mut &'a str` হিসেবে পাঠানো যায় না (Invariance), ফাংশন পয়েন্টার `fn(T) -> U`-এর contravariance, Higher-Ranked Trait Bounds (`for<'a> Fn(&'a str)`), এবং Drop Check (`dropck`) + `#[may_dangle]` RFC 1327-এর সাউন্ডনেস শিখো।",
      en: "Master Rust subtyping and variance (`&'a T` covariant, `&'a mut T` invariant over `T`, `fn(T) -> U` contravariant over `T`), Higher-Ranked Trait Bounds (`for<'a> Fn(&'a str)`), and drop check soundness including the `#[may_dangle]` concept.",
    },
    readMinutes: 22,
    difficulty: "Advanced",
    prerequisites: ["rust-data-layout-uninit"],
    whyItMatters: {
      bn: "Rust-এর সবচেয়ে রহস্যময় কম্পাইল এররগুলো (যেমন 'borrowed value does not live long enough' যখন দেখেই মনে হচ্ছে কোড ঠিক আছে!) আসে **Variance** আর **Drop Check** থেকে। যেদিন এই তিনটি নিয়ম পরিষ্কার হবে — সেদিন থেকে তুমি যেকোনো জটিল লাইফটাইম এরর, কলব্যাক API বা কাস্টম কালেকশনের `Drop` ইমপ্লিমেন্টেশন অনায়াসে সমাধান করতে পারবে।",
      en: "The most baffling Rust borrow-checker errors usually stem from **variance** or **drop check**. Once you grasp how Rust decides lifetime substitutability, higher-ranked closure bounds, and destructor ordering, complex lifetime signatures and custom `Drop` implementations stop feeling like guesswork.",
    },
    mentalModel: {
      heading: {
        bn: "লাইফটাইমে `'long: 'short` (দীর্ঘ মানেই সাবটাইপ), কিন্তু `mut` ও `fn(T)` সেই দিক উল্টে বা আটকে দেয়!",
        en: "Longer Lifetimes Are Subtypes (`'static <: 'a`), Until Mutability Freezes or Function Args Flip It",
      },
      paragraphs: [
        {
          bn: "Rust-এ সাবটাইপিং শুধু লাইফটাইমের ওপর কাজ করে: `'static` যেকোনো `'a`-এর সাবটাইপ (`'static: 'a`)। **Covariance** মানে দীর্ঘতর লাইফটাইমকে ছোট জায়গায় বসানো যায় — তাই **`&'a T`** (এবং `Box<T>`, `Vec<T>`, `Cell` ছাড়া সাধারণ স্ট্রাক্ট) `'a` এবং `T`-এ covariant। কিন্তু **`&'a mut T`** `'a`-তে covariant হলেও **`T`-তে STRICTLY INVARIANT**! কারণ তা না হলে `&mut &'static str`-কে `&mut &'short str` বানিয়ে ভেতরে ছোট লাইফটাইমের রেফারেন্স লিখে ফেলা যেত — যা স্কোপ শেষে dangling pointer তৈরি করত! একই কারণে **`UnsafeCell<T>`** এবং **`*mut T`** ও `T`-তে **invariant**।",
          en: "In Rust, subtyping exists over lifetimes (`'static <: 'a`: longer satisfies shorter). A **covariant** type preserves direction: **`&'a T`** is covariant over both `'a` and `T`. However, **`&'a mut T`** is covariant over `'a` yet **invariant over `T`**—otherwise you could coerce `&mut &'static str` to `&mut &'short str`, overwrite it with a dying local borrow, and leave a dangling `'static` reference! Likewise, **`UnsafeCell<T>`** and **`*mut T`** are **invariant over `T`**.",
        },
        {
          bn: "তৃতীয় রূপটি হলো **Contravariance**: ফাংশন পয়েন্টার **`fn(T) -> U`** রিটার্ন টাইপ `U`-তে covariant, কিন্তু **ইনপুট আর্গুমেন্ট `T`-তে contravariant**! যুক্তিটি একদম সহজ: যে ফাংশন যেকোনো ছোট `&'a str` গ্রহণ করতে পারে (`fn(&'a str)`), সে নিশ্চিতভাবেই `'static` স্ট্রিংও গ্রহণ করতে পারবে (`fn(&'static str)`), তাই দিকটি উল্টে যায়!",
          en: "The third flavor is **contravariance**: **`fn(T) -> U`** is covariant in return type `U` and **contravariant in argument `T`**. If a caller demands a callback that accepts `&'static str`, passing a more general function `fn(&'a str)` is totally safe—the subtype direction reverses on inputs.",
        },
        {
          bn: "এখন ধরো একটি ফাংশনের ভেতরে লোকাল `String` বানিয়ে কলারের দেওয়া ক্লোজারে `&local` পাঠাবে — এখানে লাইফটাইম `'a` ফাংশনের ভেতরেই শুরু ও শেষ হয়, তাই কলার আগে থেকে `'a` নাম দিতে পারে না। এই সমস্যার সমাধান **`for<'a> Fn(&'a str)` (Higher-Ranked Trait Bound / HRTB)**: মানে 'যেকোনো লাইফটাইম `'a`-এর জন্য ক্লোজারটি কাজ করতে বাধ্য'! আর **Drop Check (`dropck`)** নিশ্চিত করে যে `Drop` ইমপ্লিমেন্ট করার সময় স্ট্রাক্টটি যেকোনো ভেতরের রেফারেন্সের (`&'a T`) চেয়ে বেশি বেঁচে থাকলে ভুলেও যেন dead রেফারেন্স পড়ে না ফেলে; `std::vec::Vec` এই সীমাবদ্ধতা শিথিল করতে nightly RFC 1327-এর **`unsafe impl<#[may_dangle] T> Drop`** কনসেপ্ট ব্যবহার করে (Rustonomicon Ch. 3.6)।",
          en: "When a function creates a local `String` and passes `&local` into a caller-supplied closure, the caller cannot name that internal lifetime. **HRTBs (`for<'a> Fn(&'a str)`)** express 'works for *every* lifetime `'a`'. Meanwhile, **Drop Check (`dropck`)** ensures a type's `Drop::drop` cannot observe dangling references held inside generic fields; the standard library loosens this conservatively using the unstable RFC 1327 **`#[may_dangle]`** guarantee (promising not to inspect the dangling `T`).",
        },
      ],
      analogy: {
        bn: "Covariance হলো পড়া-শুধু গ্লাস (দীর্ঘদিনের পাস নিয়ে ছোট অনুষ্ঠানে যাওয়া যায়)। Invariance হলো লকার (যেখানে ভেতরের স্টিকার পাল্টানো যায় — তাই দীর্ঘদিনের পাসকে ছোট পাসের লকারে রাখা নিষেধ!)। Contravariance হলো ডোনার — যে যেকোনো ব্লাড গ্রুপ নিতে পারে, সে বিশেষ গ্রুপও নিতে পারবে।",
        en: "Covariance is read-only access (a lifetime pass valid forever works for a 1-day event). Invariance is a mutable box (shrinking the label lets someone sneak a dying item inside). Contravariance is a universal input requirement (a handler accepting any lifetime happily handles `'static`).",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে অনুমান করো: `fn overwrite<'a>(target: &mut &'a str, val: &'a str) { *target = val; }` — এখন `let mut s: &'static str = \"forever\";` আর একটি ইনার ব্লকে `let local = String::from(\"short\"); overwrite(&mut s, &local);` লিখলে কী ঘটবে?",
        en: "Predict first: given `fn overwrite<'a>(target: &mut &'a str, val: &'a str) { *target = val; }`, `let mut s: &'static str = \"forever\";`, and inside an inner block `let local = String::from(\"short\"); overwrite(&mut s, &local);`, why does `rustc` reject it?",
      },
      answer: {
        bn: "কম্পাইল এরর **`error[E0597]: local does not live long enough`**! কারণ `&mut &'a str` তার ভেতরের টাইপ `&'a str`-এর ওপর **invariant** — তাই `s` এর `'static` লাইফটাইম ছোট করা যায় না, ফলে কম্পাইলার বাধ্য হয় `local`-কেও `'static` হিসেবে দাবি করতে!",
        en: "Compile error **`error[E0597]: local does not live long enough`**! Because `&mut T` is **invariant** in `T`, `&mut &'static str` cannot coerce to `&mut &'short str`, forcing `val` (`&local`) to also live for `'static`.",
      },
    },
    visualizerId: "rust-ownership-move",
    visualizerIntro: {
      bn: "নিচের ওনারশিপ ও লাইফটাইম ভিজ্যুয়ালাইজারে খেয়াল করো কীভাবে রেফারেন্স স্কোপের ভেতরে বসবাস করে — এবং কখন `mut` রেফারেন্সের লাইফটাইম ছোট করা বিপজ্জনক হয়ে পড়ে।",
      en: "Track how reference scopes nest inside owning scopes below—making it crystal clear why mutating a long-lived reference through an inner scope would dangle without invariance.",
    },
    codeExample: {
      title: {
        bn: "Variance (Covariant / Contravariant / Invariant) ও HRTB (`for<'a>`) লাইভ ডেমো",
        en: "Live Demo: Covariance, Contravariance (`fn`), Invariance (`Cell`) & HRTB (`for<'a>`)",
      },
      description: {
        bn: "একটি রানএবল Rust 2024 প্রোগ্রাম যেখানে `fn(&'a str)` → `fn(&'static str)` contravariance, `for<'a> Fn(&'a str) -> usize` HRTB, covariant `ReadBox`, এবং invariant `MutCell` একসাথে দেখানো হয়েছে।",
        en: "A runnable Rust 2024 program demonstrating contravariant function pointers, Higher-Ranked Trait Bounds (`for<'a>`), a covariant shared wrapper, and an invariant `Cell` wrapper.",
      },
      c: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
#include <stdio.h>
int main(void) {
    printf("Open the Rust tab for the full runnable Rust 2024 example.\\n");
    return 0;
}`,
        note: { bn: "এই লেসনটি Rust-কেন্দ্রিক (`rust-only` মোডে C ট্যাব লুকানো থাকে)।", en: "This lesson is Rust-focused (hidden under `rust-only` mode)." },
        runCmd: "gcc note.c -o note && ./note",
      },
      rust: {
        code: `use std::cell::Cell;

// Contravariance of function parameters: a function accepting ANY \`&'a str\`
// can safely be passed where a \`fn(&'static str)\` is expected.
fn run_with_static(f: fn(&'static str)) {
    f("static literal");
}

fn accept_any<'a>(s: &'a str) {
    println!("accepted len={} value={s}", s.len());
}

// Higher-Ranked Trait Bound (HRTB): closure must work for EVERY lifetime \`'a\`.
fn apply_to_local<F>(f: F) -> usize
where
    F: for<'a> Fn(&'a str) -> usize,
{
    let local = String::from("stack-owned-bytes");
    f(&local)
}

// Covariant wrapper vs invariant interior mutability wrapper
struct ReadBox<'a>(&'a str);
struct MutCell<'a>(Cell<&'a str>);

fn shorten_read<'a>(b: ReadBox<'static>) -> ReadBox<'a> {
    b // OK: ReadBox<'a> is covariant over 'a
}

fn main() {
    let f_any: fn(&str) = accept_any;
    run_with_static(f_any);

    let len = apply_to_local(|s| s.len());
    println!("HRTB result len={len}");

    let rb = shorten_read(ReadBox("hello"));
    println!("covariant read={}", rb.0);

    let mc = MutCell(Cell::new("safe"));
    println!("invariant cell={}", mc.0.get());
}`,
        note: {
          bn: "`rustc --edition 2024` তে জিরো ওয়ার্নিংয়ে চলে; লক্ষ্য করো `fn(&'static str)` প্যারামিটারে `accept_any` অনায়াসে পাস হয়েছে।",
          en: "Compiles cleanly under `rustc --edition 2024`—watch `accept_any` coerce cleanly into `fn(&'static str)` via contravariance.",
        },
        runCmd: "rustc --edition 2024 main.rs -o app && ./app",
      },
      csharp: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
Console.WriteLine("Open the Rust tab for the full runnable Rust 2024 example.");`,
        note: { bn: "এই লেসনটি Rust-কেন্দ্রিক (`rust-only` মোডে C# ট্যাব লুকানো থাকে)।", en: "This lesson is Rust-focused (hidden under `rust-only` mode)." },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "`&'a T` covariant; `&'a mut T` শুধু `'a`-তে covariant, `T`-তে invariant!", en: "`&'a mut T` is covariant in `'a`, invariant in `T`" },
        detail: {
          bn: "`&mut T`, `UnsafeCell<T>`, এবং `*mut T` তাদের ভেতরের `T`-এর লাইফটাইম ছোট বা বড় করতে দেয় না।",
          en: "Mutable references, `UnsafeCell<T>`, and `*mut T` lock `T`'s exact lifetime to prevent dangling overwrites.",
        },
      },
      {
        title: { bn: "`fn(T) -> U` আর্গুমেন্ট `T`-তে contravariant", en: "`fn(T) -> U` is contravariant in argument `T`" },
        detail: {
          bn: "একটি ফাংশন যেটি সাধারণ `'a` গ্রহণ করে, সেটি `'static` প্রত্যাশী জায়গায় নির্দ্বিধায় পাস করা যায়।",
          en: "Function inputs reverse subtype ordering: accepting any lifetime satisfies accepting `'static`.",
        },
      },
      {
        title: { bn: "`for<'a>` HRTB দিয়ে ফাংশন-অভ্যন্তরীণ বোরো কলব্যাকে পাঠাও", en: "Use `for<'a>` HRTBs for locally borrowed callback args" },
        detail: {
          bn: "যখন কলার জানেই না `&local` কতক্ষণ বাঁচবে, `for<'a> Fn(&'a str)` সেই চুক্তি প্রকাশ করে।",
          en: "Quantifies a bound over *all* possible lifetimes rather than one caller-chosen `'a`.",
        },
      },
      {
        title: { bn: "Drop Check (`dropck`) + `#[may_dangle]` কনসেপ্ট", en: "Drop check guards custom destructors (`#[may_dangle]`)" },
        detail: {
          bn: "`Drop` ইমপ্লিমেন্ট করলে `rustc` ধরে নেয় ডিস্ট্রাক্টর `T`-এর ভেতরের রেফারেন্স পড়তে পারে; স্ট্যান্ডার্ড `Vec<T>` nightly `#[may_dangle]` ব্যবহার করে এটি শিথিল করে।",
          en: "Custom `Drop` tells dropck that `T` must strictly outlive the container unless `#[may_dangle]` (unstable RFC 1327) promises not to read it.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "Variance-এর ক্ষেত্র", en: "Variance Domain" },
        c: { bn: "কোনো লাইফটাইম সাবটাইপিং নেই", en: "No lifetime subtyping system" },
        rust: { bn: "লাইফটাইম variance (covariant, invariant, contravariant)", en: "Lifetime variance (covariant, invariant, contravariant)" },
        csharp: { bn: "জেনেরিক `out T` (covariant) / `in T` (contravariant) ইন্টারফেস", en: "Generic `out T` (covariant) / `in T` (contravariant) interfaces" },
      },
      {
        label: { bn: "Destructor / Drop Safety", en: "Destructor Safety" },
        c: { bn: "ম্যানুয়াল `free()`; অর্ডার ভুললে UAF", en: "Manual `free()`; wrong order causes UAF" },
        rust: { bn: "কম্পাইল-টাইম `dropck` + `PhantomData` নিয়ম", en: "Compile-time `dropck` + `PhantomData` rules" },
        csharp: { bn: "GC ও `IDisposable` (রানটাইম অর্ডার)", en: "Tracing GC + `IDisposable` (runtime scope)" },
      },
    ],
    quiz: [
      {
        id: "rs-t4-l3-q1",
        question: {
          bn: "Rust-এ `&'a mut T` টাইপটির variance কী?",
          en: "What is the variance of `&'a mut T` in Rust?",
        },
        options: [
          { bn: "`'a` এবং `T` উভয়েই covariant", en: "Covariant over both `'a` and `T`" },
          { bn: "`'a`-তে covariant এবং `T`-তে **invariant**", en: "Covariant over `'a` and **invariant** over `T`" },
          { bn: "`'a`-তে invariant এবং `T`-তে contravariant", en: "Invariant over `'a` and contravariant over `T`" },
          { bn: "`'a` এবং `T` উভয়েই contravariant", en: "Contravariant over both `'a` and `T`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "বাইরের ধারের সময়কাল `'a` ছোট করা নিরাপদ (reborrow), কিন্তু ভেতরের `T` ছোট করা গেলে `&mut &'static str`-এ ডাইং রেফারেন্স লিখে dangling তৈরি করা যেত।",
          en: "Shrinking the outer borrow `'a` is safe, whereas altering `T` would allow stuffing a short-lived reference into a `'static` slot.",
        },
      },
      {
        id: "rs-t4-l3-q2",
        question: {
          bn: "`UnsafeCell<T>` এবং `*mut T` তাদের টাইপ প্যারামিটার `T`-তে কোন ধরনের variance রাখে?",
          en: "What variance do `UnsafeCell<T>` and `*mut T` have over `T`?",
        },
        options: [
          { bn: "Covariant", en: "Covariant" },
          { bn: "Contravariant", en: "Contravariant" },
          { bn: "Invariant", en: "Invariant" },
          { bn: "Bivariant", en: "Bivariant" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "যেকোনো টাইপ যেটি ভেতরের `T` মিউটেট করার সুযোগ দেয় (`&mut T`, `UnsafeCell<T>`, `Cell<T>`, `RefCell<T>`, `*mut T`) — তা অবশ্যই `T`-তে **invariant**।",
          en: "Any interior-mutability or mutable-pointer wrapper must be invariant in `T` to stay memory-sound.",
        },
      },
      {
        id: "rs-t4-l3-q3",
        question: {
          bn: "ফাংশন পয়েন্টার `fn(T) -> U` এর ক্ষেত্রে কোনটি সঠিক?",
          en: "Which variance statement holds for a function pointer `fn(T) -> U`?",
        },
        options: [
          { bn: "`T`-তে covariant, `U`-তে contravariant", en: "Covariant over `T`, contravariant over `U`" },
          { bn: "`T`-তে **contravariant**, `U`-তে **covariant**", en: "**Contravariant** over `T`, **covariant** over `U`" },
          { bn: "উভয়েই invariant", en: "Invariant over both" },
          { bn: "উভয়েই covariant", en: "Covariant over both" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "আর্গুমেন্ট ইনপুট গ্রহণের দিক উল্টে যায় (contravariant), আর রিটার্ন মান প্রদানের দিক সোজা থাকে (covariant)।",
          en: "Accepting a wider lifetime input works wherever a narrower input is expected (contravariant), while returning a longer lifetime works wherever a shorter output is expected (covariant).",
        },
      },
      {
        id: "rs-t4-l3-q4",
        question: {
          bn: "একটি ফাংশনে `where F: for<'a> Fn(&'a str)` লেখার অর্থ কী?",
          en: "What does `where F: for<'a> Fn(&'a str)` express in Rust?",
        },
        options: [
          { bn: "ক্লোজারটি শুধু `'static` স্ট্রিংই গ্রহণ করবে", en: "The closure only accepts `'static` string slices" },
          { bn: "একটি Higher-Ranked Trait Bound (HRTB): ক্লোজারটিকে **যেকোনো** লাইফটাইম `'a`-এর `&'a str`-এর জন্য কাজ করতে হবে", en: "A Higher-Ranked Trait Bound (HRTB): the closure must work for **every** lifetime `'a`" },
          { bn: "ক্লোজারটি নিজে একটি লুপ চালাবে", en: "The closure runs inside a `for` loop automatically" },
          { bn: "`'a` লাইফটাইমটি কলারের স্ট্যাক থেকে অ্যালোকেট হবে", en: "The lifetime `'a` must outlive the caller's stack frame" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "যখন কোনো ফাংশন নিজের ভেতরে তৈরি হওয়া লোকাল ডেটার রেফারেন্স কলব্যাকে পাঠায়, তখন কলারের অজানা যেকোনো লাইফটাইমের জন্য কাজ করার চুক্তি দিতে `for<'a>` লাগে।",
          en: "HRTBs quantify universally over all lifetimes, letting functions pass borrows of locally created values into caller closures.",
        },
      },
      {
        id: "rs-t4-l3-q5",
        question: {
          bn: "Drop Check (`dropck`)-এ nightly RFC 1327-এর `#[may_dangle]` কনসেপ্টের মূল উদ্দেশ্য কী?",
          en: "What is the purpose of the unstable `#[may_dangle]` attribute (RFC 1327) in Rust's drop check (`dropck`)?",
        },
        options: [
          { bn: "এটি মেমোরি লিক বন্ধ করে দেয়", en: "It automatically eliminates all memory leaks" },
          { bn: "`Drop::drop` ইমপ্লিমেন্টেশনকে কম্পাইলারের কাছে প্রতিশ্রুতি দিতে দেয় যে সে `T`-এর ভেতরের সম্ভাব্য dangling রেফারেন্স অ্যাক্সেস করবে না (যেমন `Vec<T>` নিজস্ব বাফার মুক্ত করতে পারে)", en: "It lets an `unsafe impl Drop` promise the compiler it will not inspect dangling references inside `T` (so `Vec<T>` can drop elements safely)" },
          { bn: "এটি `Send` এবং `Sync` স্বয়ংক্রিয়ভাবে চালু করে", en: "It automatically derives `Send` and `Sync`" },
          { bn: "এটি `unsafe` ছাড়াই ব্যবহার করা যায়", en: "It is completely safe and requires no `unsafe` keyword" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "যদি `unsafe impl<#[may_dangle] T> Drop` লেখা হয় (যার সাথে সাধারণত `PhantomData<T>` থাকে যাতে `dropck` `T`-কে ড্রপ করতে না ভোলে!), তবে `Vec<&'a str>`-এ `s` এর আগেই স্ট্রাক্ট তৈরি হলেও dropck নিরাপদে অনুমোদন দেয়।",
          en: "Because `Vec` promises not to dereference `T`'s borrowed contents during deallocation (it only drops `T` via `PhantomData<T>` ownership), `#[may_dangle]` allows safe collection ordering.",
        },
      },
    ],
    furtherReading: [
      {
        title: "The Rustonomicon — Subtyping and Variance",
        author: "The Rust Project Developers",
        section: { bn: "Covariance, invariance & contravariance table", en: "Covariance, invariance & contravariance table" },
        isFree: true,
        url: "https://doc.rust-lang.org/nomicon/subtyping.html",
      },
      {
        title: "The Rustonomicon — Higher-Rank Trait Bounds (HRTBs)",
        author: "The Rust Project Developers",
        section: { bn: "for<'a> bounds and closure desugaring", en: "for<'a> bounds and closure desugaring" },
        isFree: true,
        url: "https://doc.rust-lang.org/nomicon/hrtb.html",
      },
      {
        title: "The Rustonomicon — Drop Check",
        author: "The Rust Project Developers",
        section: { bn: "dropck rules & unstable #[may_dangle] (RFC 1327)", en: "dropck rules & unstable #[may_dangle] (RFC 1327)" },
        isFree: true,
        url: "https://doc.rust-lang.org/nomicon/dropck.html",
      },
    ],
    deepChapter: {
      primer: {
        title: { bn: "Variance, HRTB ও Drop Check-এর ৫টি মূল পরিভাষা", en: "5 Core Terms Behind Advanced Lifetimes" },
        intro: { bn: "কম্পাইলারের লাইফটাইম চেকার কীভাবে চিন্তা করে তা বুঝতে এই ৫টি শব্দ যথেষ্ট।", en: "Five exact terms unlock Rust's deepest lifetime diagnostics." },
        terms: [
          { term: "Covariant", meaning: { bn: "`'static <: 'a` হলে `F<'static> <: F<'a>` (দিক এক থাকে, যেমন `&'a T`)।", en: "Preserves subtyping direction (`&'static T` works where `&'a T` is expected)." } },
          { term: "Invariant", meaning: { bn: "লাইফটাইম বড় বা ছোট কোনোটাই করা যায় না (যেমন `&mut T`, `UnsafeCell<T>`, `*mut T`)।", en: "No lifetime coercion permitted in either direction (`&mut T`, `UnsafeCell<T>`)." } },
          { term: "Contravariant", meaning: { bn: "দিক উল্টে যায়: `fn(&'a str) <: fn(&'static str)`।", en: "Reverses subtyping direction on function argument positions." } },
          { term: "HRTB (for<'a>)", meaning: { bn: "সকল সম্ভাব্য লাইফটাইমের ওপর প্রযোজ্য ট্রেইট বাউন্ড (`for<'a> Fn(&'a str)`)।", en: "Higher-Ranked Trait Bound quantifying over every lifetime `'a`." } },
          { term: "Drop Check (dropck)", meaning: { bn: "নিশ্চিত করে যে `Drop::drop` কখনোই মৃত রেফারেন্স অ্যাক্সেস করতে পারবে না।", en: "Soundness check preventing destructors from reading already-dropped references." } },
        ],
      },
      naiveExample: {
        heading: { bn: "ভুল পদ্ধতি: `&mut &'static str` কে `&mut &'a str` ভাবা (`E0597`)", en: "Anti-Pattern: Expecting `&mut &'static str` to Coerce to `&mut &'a str`" },
        intro: { bn: "অনেকে ধরে নেয় যেহেতু `'static` যেকোনো `'a`-এর চেয়ে বড়, তাই `&mut s` অনায়াসে ছোট `&local` ধরে নিতে পারবে — Rust এটি আটকে দেয়!", en: "Assuming mut-ref payloads are covariant would let a dying local borrow escape into a `'static` variable." },
        lang: "rust",
        code: `fn overwrite<'a>(target: &mut &'a str, val: &'a str) {
    *target = val;
}
fn main() {
    let mut s: &'static str = "forever";
    {
        let local = String::from("short");
        overwrite(&mut s, &local);
    }
    println!("{s}");
}`,
        output: `error[E0597]: \`local\` does not live long enough
 --> main.rs:8:27
  |
5 |     let mut s: &'static str = "forever";
  |                ------------ type annotation requires that \`local\` is borrowed for \`'static\`
8 |         overwrite(&mut s, &local);
  |                           ^^^^^^ borrowed value does not live long enough
9 |     }
  |     - \`local\` dropped here while still borrowed`,
        whyItFailed: [
          { bn: "`target: &mut &'a str`-এ `'a` রয়েছে `&mut`-এর ভেতরে — তাই এটি invariant!", en: "`'a` sits inside `&mut`, making `&mut &'a str` invariant over `'a`." },
          { bn: "তাই `rustc` বাধ্য হয়েছে `'a = 'static` ধরে নিতে — নইলে লাইন ১০-এ `println!(\"{s}\")` ড্যাংলিং মেমোরি পড়ত!", en: "Forcing `'a = 'static` stops line 10 from printing a dangling pointer to dropped `local`." },
          { bn: "সমাধান: `s` এর টাইপ ছোট স্কোপের সাথে মিলিয়ে নাও বা `overwrite` দুইটি আলাদা লাইফটাইম দিয়ে নয় বরং owned `String` দিয়ে ডিজাইন করো।", en: "Match lifetimes properly or store owned data when references must outlive inner scopes." },
        ],
      },
      microSteps: [
        {
          stepTitle: { bn: "ধাপ ১: Covariance যাচাই (`&'static str` → `&'a str`)", en: "Step 1: Verify Covariance on Shared Borrows" },
          explain: { bn: "রিড-অনলি রেফারেন্সে বড় লাইফটাইম অনায়াসে ছোট জায়গায় বসে যায়।", en: "Immutable borrows safely shrink from `'static` to any shorter `'a`." },
          lang: "rust",
          code: `fn pick_shorter<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() >= b.len() { a } else { b }
}
fn main() {
    let long: &'static str = "forever-literal";
    let local = String::from("short");
    println!("{}", pick_shorter(long, &local));
}`,
          output: `forever-literal`,
          breakdown: [{ bn: "`long` স্বয়ংক্রিয়ভাবে `local`-এর ছোট লাইফটাইমে shrink হয়েছে কারণ `&'a str` covariant।", en: "`&'static str` coerces cleanly to `&'local str` under covariance." }],
        },
        {
          stepTitle: { bn: "ধাপ ২: Contravariance (`fn(&'a str)` → `fn(&'static str)`)", en: "Step 2: Observe Contravariance on Function Pointers" },
          explain: { bn: "যে ফাংশন যেকোনো `&'a str` নিতে পারে, তাকে `'static` প্রত্যাশী কলব্যাকে পাঠানো যায়।", en: "A general function accepting any lifetime satisfies a caller promising `'static`." },
          lang: "rust",
          code: `fn call_static(f: fn(&'static str)) { f("ok"); }
fn any_ref<'a>(s: &'a str) { println!("got {s}"); }
fn main() {
    call_static(any_ref);
}`,
          output: `got ok`,
          breakdown: [{ bn: "এটি ঠিক উল্টো দিকের coercion — `fn(&'a str)` হলো `fn(&'static str)`-এর সাবটাইপ।", en: "`fn(&'a str)` is a subtype of `fn(&'static str)`." }],
        },
        {
          stepTitle: { bn: "ধাপ ৩: `for<'a>` HRTB ছাড়া এরর বনাম HRTB-তে সমাধান", en: "Step 3: Solve Local Callback Borrows With `for<'a>`" },
          explain: { bn: "লোকাল স্ট্রিংয়ের রেফারেন্স ক্লোজারে পাঠাতে `F: for<'a> Fn(&'a str) -> &'a str` ব্যবহার করো।", en: "Express universally quantified callback lifetimes with `for<'a>`." },
          lang: "rust",
          code: `fn with_local<F>(f: F) -> usize
where
    F: for<'a> Fn(&'a str) -> &'a str,
{
    let tmp = String::from("  rust-hrtb  ");
    f(&tmp).len()
}
fn main() {
    println!("trimmed len={}", with_local(|s| s.trim()));
}`,
          output: `trimmed len=9`,
          breakdown: [{ bn: "`|s| s.trim()` যেকোনো লাইফটাইমে কাজ করে, তাই HRTB বাউন্ড অনায়াসে পূরণ হয়।", en: "The closure works uniformly for every `'a`, passing the HRTB bound." }],
        },
        {
          stepTitle: { bn: "ধাপ ৪: Drop Check (`dropck`) এর বাস্তব চিত্র", en: "Step 4: Understand Drop Check Ordering" },
          explain: { bn: "একটি স্ট্রাক্টে যদি কাস্টম `Drop` থাকে, তবে `T` ভেতরের লাইফটাইমকে অবশ্যই ছাড়িয়ে বাঁচতে হবে।", en: "A custom `Drop` impl makes `rustc` verify held references stay valid when `drop` runs." },
          lang: "rust",
          code: `struct Inspector<'a>(&'a str);
impl<'a> Drop for Inspector<'a> {
    fn drop(&mut self) { println!("dropping {}", self.0); }
}
fn main() {
    let text = String::from("alive");
    let _obs = Inspector(&text);
}`,
          output: `dropping alive`,
          breakdown: [{ bn: "`text` আগে ডিক্লেয়ার হওয়ায় `_obs` আগে ড্রপ হয় — বিপরীত ক্রমে লিখলে `dropck` সাথে সাথে `E0597` দিত!", en: "Reversing declaration order causes `dropck` to reject the dangling access in `drop()`." }],
        },
      ],
      symbolWarning: {
        title: { bn: "Advanced Lifetimes-এর ৪টি মূল প্রতীক", en: "4 Advanced Lifetime Symbols to Watch" },
        items: [
          { symbol: "for<'a>", context: { bn: "HRTB বাউন্ড", en: "Higher-ranked bound" }, meaning: { bn: "যেকোনো লাইফটাইম `'a`-এর জন্য সত্য হতে হবে।", en: "Universally quantified over all possible lifetimes `'a`." } },
          { symbol: "&'a mut T", context: { bn: "মিউটেবল রেফারেন্স", en: "Mutable borrow" }, meaning: { bn: "`'a`-তে covariant কিন্তু `T`-তে strictly invariant!", en: "Covariant in `'a`, strictly invariant in `T`." } },
          { symbol: "UnsafeCell<T>", context: { bn: "ইনটেরিয়র মিউটেবিলিটি", en: "Interior mutability" }, meaning: { bn: "Rust-এ shared-to-mutable করার একমাত্র primitive; `T`-তে invariant।", en: "The sole primitive for interior mutability; forces invariance in `T`." } },
          { symbol: "#[may_dangle]", context: { bn: "Nightly RFC 1327", en: "Unstable dropck attr" }, meaning: { bn: "`unsafe impl Drop` এ প্রতিশ্রুতি দেয় যে dangling `T` পড়া হবে না।", en: "Unstable contract letting `Drop` run even if `T`'s borrows expired." } },
        ],
      },
      expressionInspector: [
        { expr: "&'static T <: &'a T", type: "subtyping", value: "covariant (allowed)", explanation: { bn: "দীর্ঘ লাইফটাইমের শেয়ার্ড রেফারেন্স ছোট জায়গায় বসে।", en: "Shared refs shrink freely to shorter lifetimes." } },
        { expr: "&mut &'static T <: &mut &'a T", type: "subtyping", value: "FORBIDDEN (invariant)", explanation: { bn: "অনুমোদিত হলে ছোট রেফারেন্স ঢুকিয়ে UB ঘটানো যেত।", en: "Blocked to prevent writing dying borrows into `'static` slots." } },
        { expr: "fn(&'a T) <: fn(&'static T)", type: "subtyping", value: "contravariant (allowed)", explanation: { bn: "যেকোনো লাইফটাইম গ্রহণকারী ফাংশন `'static` ও গ্রহণ করে।", en: "More general input functions substitute for stricter ones." } },
        { expr: "for<'a> Fn(&'a str)", type: "HRTB", value: "all lifetimes 'a", explanation: { bn: "ক্লোজারকে যেকোনো লোকাল বোরোয় কাজ করতে বাধ্য করে।", en: "Lets callers supply closures compatible with internal locals." } },
      ],
      traps: [
        {
          title: { bn: "সাধারণ `Fn(&'a str)` বনাম `for<'a> Fn(&'a str)` গুলিয়ে ফেলা", en: "Missing `for<'a>` When Passing Local Borrows to Closures" },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `fn run<'a, F: Fn(&'a str)>(f: F) {
    let local = String::from("hi");
    f(&local); // local doesn't live as long as caller's 'a!
}`,
          errorOutput: `error[E0597]: \`local\` does not live long enough`,
          correctCode: `fn run<F: for<'a> Fn(&'a str)>(f: F) {
    let local = String::from("hi");
    f(&local);
}`,
          explanation: {
            bn: "ফাংশনের হেডারে `'a` দিলে কলার সেটি নির্ধারণ করে (যা ফাংশনের চেয়ে বড়)। `for<'a>` দিলে ফাংশন নিজে যেকোনো ছোট লাইফটাইম বেছে নিতে পারে!",
            en: "A named parameter `'a` is chosen by the caller (always outliving the function body). `for<'a>` lets the callee instantiate `'a` locally.",
          },
        },
        {
          title: { bn: "একই টাইপের ভেতর `PhantomData<*mut T>` বনাম `PhantomData<*const T>`", en: "Accidentally Making a Wrapper Invariant With `PhantomData<*mut T>`" },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `use std::marker::PhantomData;
struct Wrapper<'a, T> { p: *const T, _m: PhantomData<&'a mut T> } // invariant over T!`,
          errorOutput: `error[E0597]: borrowed value does not live long enough (unexpected invariance)`,
          correctCode: `use std::marker::PhantomData;
struct Wrapper<'a, T> { p: *const T, _m: PhantomData<&'a T> } // covariant over 'a and T`,
          explanation: {
            bn: "রিড-অনলি wrapper-এ ভুল করে `PhantomData<&'a mut T>` দিলে সেটি `T`-তে invariant হয়ে যায় এবং বৈধ কোডও রিজেক্ট করে!",
            en: "Choosing `PhantomData<&'a mut T>` for a read-only view unnecessarily locks `T` as invariant.",
          },
        },
        {
          title: { bn: "Drop অর্ডারের ভুলে `dropck` এরর (ডিক্লেয়ারেশন উল্টে যাওয়া)", en: "Reverse Declaration Order Triggering Drop Check (`E0597`)" },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `struct Watch<'a>(&'a str);
impl Drop for Watch<'_> { fn drop(&mut self) { println!("{}", self.0); } }
fn main() {
    let w;
    let s = String::from("temp");
    w = Watch(&s); // s drops BEFORE w!
}`,
          errorOutput: `error[E0597]: \`s\` does not live long enough`,
          correctCode: `struct Watch<'a>(&'a str);
impl Drop for Watch<'_> { fn drop(&mut self) { println!("{}", self.0); } }
fn main() {
    let s = String::from("temp");
    let _w = Watch(&s); // _w drops BEFORE s!
}`,
          explanation: {
            bn: "Rust সবসময় ডিক্লারেশনের **উল্টো ক্রমে** (LIFO) ভেরিয়েবল drop করে; তাই যেটি ধার দেয় (`s`), তাকে অবশ্যই ধারগ্রহীতার (`w`) আগে ডিক্লেয়ার করতে হবে।",
            en: "Locals drop in LIFO order. Because `Watch` has a custom `Drop`, the referent `s` must be declared before `w` so `w` drops first.",
          },
        },
      ],
      advancedDive: {
        heading: { bn: "স্ব-রেফারেন্সিয়াল স্ট্রাক্ট কেন কঠিন ও `PhantomData<fn(T) -> T>` কৌশল", en: "Why Self-Referential Structs Bite & the `PhantomData<fn(T) -> T>` Idiom" },
        intro: { bn: "Invariance-এর দুইটি বাস্তব প্রোডাকশন ব্যবহার যা Top 1% লাইব্রেরি লেখকেরা কাজে লাগায়।", en: "Two real-world variance idioms used across foundational Rust crates." },
        blocks: [
          {
            title: { bn: "Zero-Side-Effect Invariance", en: "Pure Invariance Without Owning or Affecting `Send`/`Sync`" },
            body: { bn: "`PhantomData<fn(T) -> T>` লিখলে টাইপটি `T`-তে invariant হয় (কারণ ইনপুট contravariant + আউটপুট covariant = invariant!), কিন্তু `Send`/`Sync` বা dropck-কে কোনোভাবেই বাধাগ্রস্ত করে না।", en: "`fn(T) -> T` combines contravariance and covariance into pure invariance while staying `Send + Sync + Unpin` regardless of `T`." },
            lang: "rust",
            code: `use std::marker::PhantomData;
pub struct InvariantId<'id>(PhantomData<fn(&'id ()) -> &'id ()>);`,
          },
          {
            title: { bn: "`dropck` ও `PhantomData<T>`-এর জুটি", en: "Pairing `#[may_dangle]` With `PhantomData<T>`" },
            body: { bn: "যদি কোনো কাস্টম কালেকশন `NonNull<T>` রাখে ও nightly `#[may_dangle]` ব্যবহার করে, তবুও ভেতরে `PhantomData<T>` রাখা বাধ্যতামূলক — নতুবা `rustc` ধরে নেয় কালেকশনটি `T`-এর মালিক নয়!", en: "In `std::vec::Vec`, `PhantomData<T>` tells dropck that dropping `Vec<T>` will transitively drop `T` values—essential when combined with `#[may_dangle]`." },
          },
        ],
        checklist: [
          { bn: "সব `&mut` / `UnsafeCell` / `*mut` wrapper-এ `T`-এর invariance মাথায় রেখেছো?", en: "Did you account for invariance on `&mut T`, `UnsafeCell<T>`, and `*mut T`?" },
          { bn: "লোকাল বোরো পাঠানো কলব্যাকে `for<'a>` HRTB দিয়েছো?", en: "Are locally borrowed callbacks bounded with `for<'a>`?" },
          { bn: "ড্রপ করার ক্রমে (LIFO) রেফারেন্ট আগে ডিক্লেয়ার আছে?", en: "Are referents declared before custom-`Drop` observers?" },
          { bn: "সঠিক `PhantomData` ফ্লেভার (ownership বনাম pure variance) বেছে নিয়েছো?", en: "Did you pick the exact `PhantomData` matching ownership and variance?" },
        ],
      },
      practicePrompt: {
        title: { bn: "চ্যালেঞ্জ: HRTB-ভিত্তিক `parse_pair` ফাংশন লেখো", en: "Challenge: Write an HRTB Function Accepting a Parsing Closure" },
        prompt: {
          bn: "একটি ফাংশন `inspect_line<F>(raw: &str, f: F) -> usize` লেখো যেটি `raw.to_uppercase()` দিয়ে একটি লোকাল `String` বানিয়ে `f` ক্লোজারে `&str` হিসেবে পাঠাবে। সঠিক `for<'a>` বাউন্ড ব্যবহার করো।",
          en: "Implement `inspect_line<F>(raw: &str, f: F) -> usize` that builds an uppercase local `String`, passes a slice to `f`, and returns the result using a `for<'a> Fn(&'a str) -> usize` bound.",
        },
        hint: {
          bn: "`where F: for<'a> Fn(&'a str) -> usize` লিখলেই ফাংশনটি লোকাল `upper` ধার দিতে পারবে।",
          en: "Bind `F: for<'a> Fn(&'a str) -> usize` so `f(&upper)` compiles cleanly.",
        },
        lang: "rust",
        sampleSolution: `fn inspect_line<F>(raw: &str, f: F) -> usize
where
    F: for<'a> Fn(&'a str) -> usize,
{
    let upper = raw.to_uppercase();
    f(&upper)
}

fn main() {
    let n = inspect_line("hello rust", |s| s.split_whitespace().count());
    println!("words={n}");
}`,
      },
      nextBridge: {
        text: {
          bn: "এবার তোমার সব অস্ত্র — `unsafe`, `MaybeUninit`, `PhantomData`, ও Variance — একসাথে কাজে লাগিয়ে চলো শূন্য থেকে নিজের **`MyVec<T>`** এবং অ্যাটমিক **`MyArc<T>`** তৈরি করি!",
          en: "Time to combine everything—`unsafe`, `NonNull`, `PhantomData`, and atomic memory ordering—to build sound minimal **`MyVec<T>`** and **`MyArc<T>`** from scratch!",
        },
        nextSlug: "rust-atomics-vec-arc",
        nextTitle: {
          bn: "Atomics, `MyVec<T>` ও `MyArc<T>` ফ্রম স্ক্র্যাচ",
          en: "Atomics, `MyVec<T>` & `MyArc<T>` From Scratch",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 75: Atomics, Memory Ordering, MyVec<T> & MyArc<T>
  // =========================================================================
  {
    slug: "rust-atomics-vec-arc",
    stageId: 1,
    order: 75,
    rustCurriculumTier: 4,
    codeMode: "rust-only",
    title: {
      bn: "Atomics (`Ordering`), এবং শূন্য থেকে `MyVec<T>` ও `MyArc<T>` তৈরি",
      en: "Atomics (`Ordering`), Building `MyVec<T>` & `MyArc<T>` From Scratch",
    },
    shortTitle: {
      bn: "Atomics, Vec & Arc",
      en: "Atomics, Vec & Arc",
    },
    summary: {
      bn: "`Ordering::{Relaxed, Acquire, Release, AcqRel, SeqCst}` মেমোরি অর্ডারিং, `NonNull<T>` ও `std::alloc` দিয়ে ZST-সচেতন `MyVec<T>` (growth + `Drop`), এবং `fetch_add(Relaxed)` + `fetch_sub(Release)` + `fence(Acquire)` দিয়ে sound `MyArc<T>` ইমপ্লিমেন্ট করো।",
      en: "Master atomic memory orderings (`Relaxed`, `Acquire`, `Release`, `AcqRel`, `SeqCst`), build a sound minimal `MyVec<T>` using `NonNull<T>` and `std::alloc` (with growth, ZSTs, and `Drop`), and craft `MyArc<T>` using `fetch_add(Relaxed)`, `fetch_sub(Release)`, and `fence(Acquire)`.",
    },
    readMinutes: 25,
    difficulty: "Advanced",
    prerequisites: ["rust-advanced-lifetimes-variance"],
    whyItMatters: {
      bn: "যতদিন নিজে হাতে `Vec<T>` আর `Arc<T>` বানাওনি, ততদিন Rust-এর আসল শক্তি ও জটিলতা অর্ধেকই অজানা থাকে! Rustonomicon-এর এই দুটি ক্লাসিক প্রজেক্ট একসাথে শেখায় কীভাবে হিপ অ্যালোকেশন, ওভারফ্লো গার্ড, ZST, `PhantomData`, এবং হার্ডওয়্যার-লেভেল happens-before অ্যাটমিক সিঙ্ক্রোনাইজেশন একত্রে কাজ করে।",
      en: "Building minimal `Vec<T>` and `Arc<T>` (the crown jewels of The Rustonomicon) unites heap allocation, overflow guards, ZSTs, `PhantomData`, and lock-free atomic happens-before edges into real standard-library craftsmanship.",
    },
    mentalModel: {
      heading: {
        bn: "`Release` মানে 'আমার আগের সব লেখা প্রকাশ করো', `Acquire` মানে 'তার সব লেখা এখন আমার কাছে দৃশ্যমান করো'",
        en: "`Release` Publishes Prior Writes; `Acquire` Synchronizes Them Into Your Thread",
      },
      paragraphs: [
        {
          bn: "CPU ও কম্পাইলার স্পিড বাড়াতে মেমোরি রিড/রাইট রিঅর্ডার করতে পারে! Rust-এর ৫টি **`Ordering`** ঠিক করে কোন রিঅর্ডারিং নিষিদ্ধ: **`Relaxed`** (শুধু ওই একটি ভেরিয়েবল অ্যাটমিক, কোনো ক্রম-গ্যারান্টি নেই — যেমন কাউন্টার), **`Release`** (স্টোরের *আগের* সব রাইট আগে ঘটবে), **`Acquire`** (লোডের *পরের* সব রিড পরে ঘটবে — `Release` এর সাথে জুটি বেঁধে happens-before তৈরি করে!), **`AcqRel`** (read-modify-write-এ দুটোই), এবং **`SeqCst`** (সব থ্রেডের জন্য একটি একক গ্লোবাল অর্ডার, সবচেয়ে ভারী)।",
          en: "CPUs and compilers reorder memory operations freely unless constrained by **`Ordering`**: **`Relaxed`** (atomic only, no cross-variable ordering), **`Release`** (publishes prior writes on store), **`Acquire`** (makes published writes visible after load—pairing with `Release` creates happens-before!), **`AcqRel`** (both on RMW ops), and **`SeqCst`** (a single global total order across all threads).",
        },
        {
          bn: "**`MyVec<T>`** (Rustonomicon Ch. 9): মাত্র তিনটি ফিল্ড — `ptr: NonNull<T>` (যা `Option<MyVec<T>>` কে ২৪ বাইটেই রাখে niche দিয়ে এবং covariant হয়!), `cap: usize`, ও `len: usize` + `PhantomData<T>`। ZST-এর ক্ষেত্রে হিপ অ্যালোকেশন না করে `NonNull::dangling()` ও `cap = usize::MAX` রাখা হয়; `push`/`pop`-এ `ptr::write`/`ptr::read` ব্যবহার করে পুরোনো আবর্জনা drop এড়ানো হয়; আর `Drop`-এ আগে সব এলিমেন্ট পপ করে শেষে `alloc::dealloc` দিয়ে বাফার মুক্ত করা হয়।",
          en: "**`MyVec<T>`** stores `ptr: NonNull<T>` (non-null niche + covariance), `cap: usize`, `len: usize`, and `PhantomData<T>`. Zero-sized types never hit the allocator (`NonNull::dangling()` and `cap = usize::MAX`). `push` and `pop` use `ptr::write` and `ptr::read` so uninitialized slots are never dropped, and `Drop` pops every live element before calling `alloc::dealloc`.",
        },
        {
          bn: "**`MyArc<T>`** (Rustonomicon Ch. 10): হিপে `ArcInner<T> { rc: AtomicUsize, data: T }` থাকে। **`clone()`**-এ শুধু **`fetch_add(1, Ordering::Relaxed)`** যথেষ্ট (কারণ আমাদের হাতে আগে থেকেই একটি বৈধ `Arc` আছে!), সাথে `isize::MAX` ওভারফ্লো হলে `abort()`। কিন্তু **`drop()`**-এ অবশ্যই **`fetch_sub(1, Ordering::Release)`** করতে হবে — যাতে এই থ্রেডের সব ডেটা-অ্যাক্সেস শেষ থ্রেডের আগে ঘটে — এবং কেবল **শেষ ক্লোনটিই (`old == 1`)** একটি **`fence(Ordering::Acquire)`** চালিয়ে তবেই `Box::from_raw` দিয়ে ডেটা ধ্বংস করে!",
          en: "**`MyArc<T>`** wraps `ArcInner<T> { rc: AtomicUsize, data: T }` on the heap. **`clone()`** needs only **`fetch_add(1, Ordering::Relaxed)`** (plus an `isize::MAX` overflow abort) because the caller already owns a live handle. **`drop()`** performs **`fetch_sub(1, Ordering::Release)`** so prior reads/writes finish before deallocation; only the final owner (`old == 1`) executes **`fence(Ordering::Acquire)`** before calling `Box::from_raw`—avoiding `Acquire` cost on every non-final drop!",
        },
      ],
      analogy: {
        bn: "`MyArc` হলো একটি অফিসের আলো বন্ধ করার নিয়ম: প্রত্যেকে বের হওয়ার সময় কাউন্টার ১ কমায় ও দরজা লাগায় (`Release`)। যে দেখে কাউন্টার শূন্য হয়ে গেছে (`1 -> 0`), সে-ই শেষ বার পুরো ঘরে চোখ বুলিয়ে (`fence(Acquire)`) তবেই মেইন সুইচ বন্ধ (`dealloc`) করে!",
        en: "Think of `MyArc::drop` as the last person locking up an office: each exiting worker decrements the counter and logs out (`Release`). Only the worker seeing `1 -> 0` checks every room (`fence(Acquire)`) before demolishing the building (`dealloc`).",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে অনুমান করো: `MyArc::drop`-এ যদি `fetch_sub(1, Ordering::Relaxed)` ব্যবহার করি (কোনো `Release` বা `Acquire` fence ছাড়া), তাহলে কী ধরনের ভয়ংকর বাগ ঘটতে পারে?",
        en: "Predict first: what catastrophic bug happens if `MyArc::drop` uses `fetch_sub(1, Ordering::Relaxed)` without `Release` or `fence(Acquire)`?",
      },
      answer: {
        bn: "**Use-after-free / Data Race (UB)!** থ্রেড A-এর `data` পড়া শেষ হওয়ার আগেই CPU সেটিকে রিঅর্ডার করে `fetch_sub`-এর পরে নিয়ে যেতে পারে; ফলে থ্রেড B `rc == 0` দেখে `data` ফ্রি করে ফেলবে ঠিক যখন থ্রেড A এখনো তা পড়ছে!",
        en: "A **data race / use-after-free UB**! The CPU could reorder Thread A's reads of `data` past the `Relaxed` decrement, allowing Thread B to see `1 -> 0` and free `data` while Thread A is still reading it.",
      },
    },
    visualizerId: "race-condition",
    visualizerIntro: {
      bn: "নিচের রেস-কন্ডিশন ভিজ্যুয়ালাইজারে খেয়াল করো কীভাবে অ্যাটমিক `Release`/`Acquire` সিঙ্ক্রোনাইজেশন ছাড়া দুটি থ্রেডের অপারেশন একে অপরের ওপর ওভারল্যাপ করে ডেটা রেস ও ডাবল-ফ্রি ঘটায়।",
      en: "Watch how unsynchronized interleavings corrupt shared state below—and why atomic `Release`/`Acquire` ordering establishes strict happens-before edges in `MyArc<T>`.",
    },
    codeExample: {
      title: {
        bn: "শূন্য থেকে Sound `MyVec<T>` (ZST-সচেতন) এবং `MyArc<T>` (`Release` + `Acquire` fence)",
        en: "Sound Minimal `MyVec<T>` (ZST-Aware) & `MyArc<T>` (`Release` + `Acquire` Fence)",
      },
      description: {
        bn: "Rustonomicon-এর দুইটি ক্লাসিক স্ট্রাক্ট একটি সম্পূর্ণ রানএবল Rust 2024 প্রোগ্রামে: `NonNull<T>`, `Layout::array`, ওভারফ্লো গার্ড, ZST ড্যাংলিং পাথ, এবং মাল্টিথ্রেডেড `MyArc`।",
        en: "A complete runnable Rust 2024 program combining minimal `MyVec<T>` (`NonNull<T>`, `std::alloc`, growth, ZST branch, `Drop`) with thread-safe `MyArc<T>` (`fetch_add(Relaxed)`, `fetch_sub(Release)`, `fence(Acquire)`).",
      },
      c: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
#include <stdio.h>
int main(void) {
    printf("Open the Rust tab for the full runnable Rust 2024 example.\\n");
    return 0;
}`,
        note: { bn: "এই লেসনটি Rust-কেন্দ্রিক (`rust-only` মোডে C ট্যাব লুকানো থাকে)।", en: "This lesson is Rust-focused (hidden under `rust-only` mode)." },
        runCmd: "gcc note.c -o note && ./note",
      },
      rust: {
        code: `use std::alloc::{self, Layout};
use std::marker::PhantomData;
use std::mem::{self, size_of};
use std::ptr::{self, NonNull};
use std::sync::atomic::{AtomicUsize, Ordering, fence};
use std::thread;

struct MyVec<T> {
    ptr: NonNull<T>,
    cap: usize,
    len: usize,
    _marker: PhantomData<T>,
}

impl<T> MyVec<T> {
    fn new() -> Self {
        let cap = if size_of::<T>() == 0 { usize::MAX } else { 0 };
        Self { ptr: NonNull::dangling(), cap, len: 0, _marker: PhantomData }
    }

    fn grow(&mut self) {
        assert!(size_of::<T>() != 0, "capacity overflow for ZST");
        let (new_cap, new_layout) = if self.cap == 0 {
            (4, Layout::array::<T>(4).expect("layout"))
        } else {
            let new_cap = self.cap.checked_mul(2).expect("cap overflow");
            (new_cap, Layout::array::<T>(new_cap).expect("layout"))
        };
        assert!(new_layout.size() <= isize::MAX as usize, "allocation too large");

        let new_ptr = unsafe {
            if self.cap == 0 {
                alloc::alloc(new_layout)
            } else {
                let old_layout = Layout::array::<T>(self.cap).expect("layout");
                alloc::realloc(self.ptr.as_ptr() as *mut u8, old_layout, new_layout.size())
            }
        };
        self.ptr = match NonNull::new(new_ptr as *mut T) {
            Some(p) => p,
            None => alloc::handle_alloc_error(new_layout),
        };
        self.cap = new_cap;
    }

    fn push(&mut self, elem: T) {
        if self.len == self.cap {
            self.grow();
        }
        unsafe {
            ptr::write(self.ptr.as_ptr().add(self.len), elem);
        }
        self.len += 1;
    }

    fn pop(&mut self) -> Option<T> {
        if self.len == 0 {
            None
        } else {
            self.len -= 1;
            unsafe { Some(ptr::read(self.ptr.as_ptr().add(self.len))) }
        }
    }
}

impl<T> Drop for MyVec<T> {
    fn drop(&mut self) {
        while self.pop().is_some() {}
        if self.cap != 0 && size_of::<T>() != 0 {
            let layout = Layout::array::<T>(self.cap).expect("layout");
            unsafe { alloc::dealloc(self.ptr.as_ptr() as *mut u8, layout) };
        }
    }
}

struct ArcInner<T> {
    rc: AtomicUsize,
    data: T,
}

struct MyArc<T> {
    ptr: NonNull<ArcInner<T>>,
    _marker: PhantomData<ArcInner<T>>,
}

unsafe impl<T: Sync + Send> Send for MyArc<T> {}
unsafe impl<T: Sync + Send> Sync for MyArc<T> {}

impl<T> MyArc<T> {
    fn new(data: T) -> Self {
        let boxed = Box::new(ArcInner { rc: AtomicUsize::new(1), data });
        Self { ptr: NonNull::new(Box::into_raw(boxed)).unwrap(), _marker: PhantomData }
    }

    fn get(&self) -> &T {
        unsafe { &self.ptr.as_ref().data }
    }

    fn strong_count(&self) -> usize {
        unsafe { self.ptr.as_ref().rc.load(Ordering::Relaxed) }
    }
}

impl<T> Clone for MyArc<T> {
    fn clone(&self) -> Self {
        let inner = unsafe { self.ptr.as_ref() };
        let old = inner.rc.fetch_add(1, Ordering::Relaxed);
        if old > isize::MAX as usize {
            std::process::abort();
        }
        Self { ptr: self.ptr, _marker: PhantomData }
    }
}

impl<T> Drop for MyArc<T> {
    fn drop(&mut self) {
        let inner = unsafe { self.ptr.as_ref() };
        if inner.rc.fetch_sub(1, Ordering::Release) != 1 {
            return;
        }
        fence(Ordering::Acquire);
        unsafe { drop(Box::from_raw(self.ptr.as_ptr())) };
    }
}

fn main() {
    let mut v = MyVec::new();
    for i in 1..=5 {
        v.push(i * 10);
    }
    let popped = v.pop();
    println!("MyVec cap={}, pop={popped:?}, len={}", v.cap, v.len);

    let shared = MyArc::new(String::from("lock-free-arc"));
    let s1 = MyArc::clone(&shared);
    let handle = thread::spawn(move || {
        format!("worker saw '{}' (rc={})", s1.get(), s1.strong_count())
    });
    println!("{}", handle.join().unwrap());
    println!("after join rc={}, size={}", shared.strong_count(), mem::size_of_val(&shared));
}`,
        note: {
          bn: "`rustc --edition 2024` তে ক্লিন কম্পাইল ও আউটপুট দেয়: `MyVec cap=8, pop=Some(50), len=4` এবং `after join rc=1, size=8`।",
          en: "Compiles cleanly under `rustc --edition 2024` with exact output `MyVec cap=8, pop=Some(50), len=4` and `after join rc=1, size=8`.",
        },
        runCmd: "rustc --edition 2024 main.rs -o app && ./app",
      },
      csharp: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
Console.WriteLine("Open the Rust tab for the full runnable Rust 2024 example.");`,
        note: { bn: "এই লেসনটি Rust-কেন্দ্রিক (`rust-only` মোডে C# ট্যাব লুকানো থাকে)।", en: "This lesson is Rust-focused (hidden under `rust-only` mode)." },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "`Release` + `Acquire` মিলেই happens-before সেতু তৈরি হয়", en: "`Release` + `Acquire` forms the happens-before bridge" },
        detail: {
          bn: "`SeqCst` সবসময় দরকার হয় না; `Arc::drop`-এ `fetch_sub(Release)` আর শেষ ড্রপে `fence(Acquire)` সবচেয়ে দ্রুত ও sound।",
          en: "`SeqCst` is rarely needed; `Release` on every decrement plus `Acquire` fence only on the final drop is optimal and sound.",
        },
      },
      {
        title: { bn: "`Arc::clone`-এ `Relaxed` + `isize::MAX` abort গার্ড", en: "`Arc::clone` uses `Relaxed` plus overflow abort" },
        detail: {
          bn: "ক্লোন করার সময় রেফারেন্স কাউন্ট কমার কোনো আশঙ্কা নেই কারণ কলারের হাতেই একটি লাইভ রেফারেন্স আছে।",
          en: "Existing ownership prevents deallocation during clone, so only counter overflow needs guarding (`abort()`).",
        },
      },
      {
        title: { bn: "`MyVec<T>`-এ `NonNull<T>`, `ptr::write`/`read` ও `dealloc`", en: "`MyVec<T>` uses `NonNull<T>`, `ptr::write`/`read`, and `dealloc`" },
        detail: {
          bn: "`NonNull` দেয় null-niche ও covariance; `ptr::write`/`read` এড়ায় uninit drop; ZST-এ কখনো `alloc` কল করতে হয় না।",
          en: "`NonNull` gives niche optimization and covariance; ZSTs skip heap allocation completely.",
        },
      },
      {
        title: { bn: "`MyArc<T>`-এর `Send`/`Sync` বাউন্ড: `T: Send + Sync`!", en: "`MyArc<T>` requires `T: Send + Sync` for both `Send` and `Sync`" },
        detail: {
          bn: "শুধু `T: Send` যথেষ্ট নয়, কারণ অন্য থ্রেড `&T` শেয়ার করে পড়ে — আবার শুধু `T: Sync`ও যথেষ্ট নয়, কারণ শেষ থ্রেড `T`-কে drop করে!",
          en: "Both bounds are mandatory: another thread reads `&T` (`Sync`) and may become the last thread dropping `T` (`Send`).",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "Atomic Memory Model", en: "Atomic Memory Model" },
        c: { bn: "C11 `<stdatomic.h>` (`memory_order_*`)", en: "C11 `<stdatomic.h>` (`memory_order_*`)" },
        rust: { bn: "`std::sync::atomic::Ordering` (C++20 মডেলের সমতুল্য)", en: "`std::sync::atomic::Ordering` (mirrors C++20 model)" },
        csharp: { bn: "`Interlocked` / `Volatile` (তুলনামূলকভাবে শক্তিশালী গ্যারান্টি)", en: "`Interlocked` / `Volatile` (stronger default barriers)" },
      },
      {
        label: { bn: "Custom Vector / Collection", en: "Custom Vector Internals" },
        c: { bn: "`realloc` + ম্যানুয়াল এলিমেন্ট ডিস্ট্রাক্টর", en: "`realloc` + manual element cleanup" },
        rust: { bn: "`NonNull<T>` + `Layout` + `ptr::write`/`read` + `Drop`", en: "`NonNull<T>` + `Layout` + `ptr::write`/`read` + `Drop`" },
        csharp: { bn: "`List<T>` (`T[]` রি-অ্যালোকেশন, GC ক্লিনআপ)", en: "`List<T>` (managed `T[]` growth, GC cleanup)" },
      },
    ],
    quiz: [
      {
        id: "rs-t4-l4-q1",
        question: {
          bn: "`MyArc<T>`-এ `clone()` করার সময় `Ordering::Relaxed` যথেষ্ট কিন্তু `drop()`-এ `fetch_sub(1, Ordering::Release)` + `fence(Ordering::Acquire)` কেন দরকার?",
          en: "Why is `Ordering::Relaxed` sufficient in `Arc::clone()`, while `Arc::drop()` needs `fetch_sub(1, Ordering::Release)` followed by `fence(Ordering::Acquire)` when `old == 1`?",
        },
        options: [
          { bn: "`clone()` কখনোই মাল্টিথ্রেডে চলে না", en: "`clone()` can never run concurrently on two threads" },
          { bn: "ক্লোনের সময় আমাদের হাতে আগে থেকেই একটি জীবিত `Arc` আছে; কিন্তু `drop()`-এ শেষ থ্রেডটি `data` ফ্রি করার আগে অন্য সব থ্রেডের রিড/রাইট শেষ হওয়া নিশ্চিত করতে happens-before দরকার", en: "Clone already holds a live handle so deallocation cannot race; drop needs Release/Acquire happens-before so the final owner frees `data` only after all other threads finish reading it" },
          { bn: "`Release` শুধু `fetch_add`-এ কাজ করে না", en: "`Release` is syntactically forbidden on `fetch_add`" },
          { bn: "এটি শুধু কম্পাইলার ওয়ার্নিং থামাতে লেখা হয়", en: "It only silences a compiler warning" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "শেষ `drop()`-এ `fence(Acquire)` প্রতিটি আগের `Release` স্টোরের সাথে synchronize করে — ফলে কোনো থ্রেডের use-after-free সম্ভব হয় না এবং নন-ফাইনাল ড্রপে `Acquire` খরচও লাগে না।",
          en: "The Acquire fence synchronizes with every preceding Release decrement, preventing UAF while avoiding Acquire overhead on intermediate drops.",
        },
      },
      {
        id: "rs-t4-l4-q2",
        question: {
          bn: "`unsafe impl<T: Send + Sync> Send for MyArc<T> {}` — এখানে `T: Send` এবং `T: Sync` দুটি বাউন্ডই কেন বাধ্যতামূলক?",
          en: "Why does `MyArc<T>` require **both** `T: Send` and `T: Sync` in its `Send` and `Sync` impls?",
        },
        options: [
          { bn: "কারণ `AtomicUsize` নিজেই `Send + Sync` নয়", en: "Because `AtomicUsize` itself is neither `Send` nor `Sync`" },
          { bn: "একাধিক থ্রেড `&T` শেয়ার করে পড়তে পারে (`T: Sync`), আর যেকোনো থ্রেড শেষ মালিক হয়ে `T`-কে অন্য থ্রেডে `Drop` করতে পারে (`T: Send`)", en: "Threads share `&T` concurrently (`T: Sync`), and whichever thread drops the final handle drops `T` on that thread (`T: Send`)" },
          { bn: "শুধু `Display` ট্রেইট চালু করার জন্য", en: "Only to satisfy `Display`" },
          { bn: "`T: Sync` না থাকলে `clone()` কম্পাইল হয় না", en: "`clone()` will not compile without `T: Sync`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "যদি `T` শুধু `Sync` হয় কিন্তু `Send` না হয় (যেমন `MutexGuard`), `Arc<T>` অন্য থ্রেডে পাঠিয়ে সেখানে শেষ ড্রপ করলে UB ঘটতে পারে!",
          en: "Moving `Arc<MutexGuard>` to another thread and dropping it last would unlock a mutex from the wrong thread—violating `Send`!",
        },
      },
      {
        id: "rs-t4-l4-q3",
        question: {
          bn: "`MyVec<T>`-এ `T` যদি একটি Zero-Sized Type (যেমন `()`) হয়, তাহলে `alloc::alloc` সম্পর্কে কোনটি সত্য?",
          en: "When `T` is a Zero-Sized Type (like `()`) in `MyVec<T>`, what happens with heap allocation?",
        },
        options: [
          { bn: "প্রতিটি `push(())` ১ বাইট হিপ মেমোরি বরাদ্দ করে", en: "Each `push(())` allocates 1 byte on the heap" },
          { bn: "ZST-এর জন্য `std::alloc::alloc(Layout)`-এ size 0 পাঠানো UB! তাই `cap = usize::MAX` এবং `ptr = NonNull::dangling()` ব্যবহার করে কোনো হিপ অ্যালোকেশনই করা হয় না", en: "Passing size 0 to `std::alloc::alloc` is UB; ZSTs skip the allocator entirely using `NonNull::dangling()` and `cap = usize::MAX`" },
          { bn: "`Vec<()>` কম্পাইল করা যায় না", en: "`Vec<()>` is forbidden by `rustc`" },
          { bn: "`MyVec<()>` সবসময় প্যানিক করে", en: "`MyVec<()>` always panics on `new()`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Rust-এর `GlobalAlloc` চুক্তি অনুযায়ী `size == 0` লেআউটে `alloc` কল করা সরাসরি UB — তাই `MyVec` ZST-কে শূন্য অ্যালোকেশনে হ্যান্ডেল করে।",
          en: "`GlobalAlloc::alloc` explicitly forbids zero-sized layouts; `NonNull::dangling()` is properly aligned and non-null for ZST reads/writes.",
        },
      },
      {
        id: "rs-t4-l4-q4",
        question: {
          bn: "কোন `Ordering`টি সব থ্রেডের মধ্যে একটি একক গ্লোবাল টোটাল অর্ডার (total order) গ্যারান্টি দেয়, যা সবচেয়ে শক্তিশালী ও সাধারণত সবচেয়ে ধীর?",
          en: "Which `Ordering` guarantees a single total modification order observed consistently across all threads (strongest and typically slowest)?",
        },
        options: [
          { bn: "`Ordering::Relaxed`", en: "`Ordering::Relaxed`" },
          { bn: "`Ordering::Acquire`", en: "`Ordering::Acquire`" },
          { bn: "`Ordering::Release`", en: "`Ordering::Release`" },
          { bn: "`Ordering::SeqCst`", en: "`Ordering::SeqCst`" },
        ],
        correctIndex: 3,
        explanation: {
          bn: "`SeqCst` (Sequentially Consistent) সব `Acquire`/`Release` গ্যারান্টির পাশাপাশি একটি বৈশ্বিক অর্ডার দেয় — তবে আধুনিক ARM/x86 হার্ডওয়্যারে এটি বেশি ফেন্স খরচ করে।",
          en: "`SeqCst` enforces a single global ordering across all `SeqCst` operations at higher barrier cost on weakly ordered CPUs.",
        },
      },
      {
        id: "rs-t4-l4-q5",
        question: {
          bn: "`MyVec<T>::grow()`-এ কেন `new_layout.size() <= isize::MAX as usize` চেক করা হয়?",
          en: "Why does `MyVec<T>::grow()` assert `new_layout.size() <= isize::MAX as usize`?",
        },
        options: [
          { bn: "কারণ Rust-এ `usize` নেগেটিভ হতে পারে", en: "Because `usize` can store negative numbers" },
          { bn: "LLVM এবং Rust-এর `ptr.add()` অফসেট হিসাব signed `isize` রেঞ্জের মধ্যে থাকা বাধ্যতামূলক — নতুবা pointer arithmetic UB!", en: "LLVM and Rust's `pointer::add` contract require every allocation size not to exceed `isize::MAX` bytes" },
          { bn: "শুধু ৩২-বিট CPU-র জন্য", en: "Only for 32-bit CPUs" },
          { bn: "`Layout::array` চেক ছাড়াই কাজ করে না", en: "`Layout::array` refuses to compile without that assert" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "একটি allocation `isize::MAX` বাইটের বড় হলে `ptr.add(offset)` ও GEP ইনস্ট্রাকশনের ওভারফ্লো-মুক্ত চুক্তি ভেঙে UB তৈরি হয়।",
          en: "Allocations exceeding `isize::MAX` violate the signed-offset invariant required by `ptr::add` and LLVM's `inbounds` GEP.",
        },
      },
    ],
    furtherReading: [
      {
        title: "The Rustonomicon — Atomics & Memory Ordering",
        author: "The Rust Project Developers",
        section: { bn: "Relaxed, Acquire, Release, AcqRel & SeqCst", en: "Relaxed, Acquire, Release, AcqRel & SeqCst" },
        isFree: true,
        url: "https://doc.rust-lang.org/nomicon/atomics.html",
      },
      {
        title: "The Rustonomicon — Implementing Vec<T>",
        author: "The Rust Project Developers",
        section: { bn: "Layout, RawVec, push/pop, Drop & ZSTs", en: "Layout, RawVec, push/pop, Drop & ZSTs" },
        isFree: true,
        url: "https://doc.rust-lang.org/nomicon/vec/vec.html",
      },
      {
        title: "The Rustonomicon — Implementing Arc<T>",
        author: "The Rust Project Developers",
        section: { bn: "fetch_add(Relaxed), fetch_sub(Release) & fence(Acquire)", en: "fetch_add(Relaxed), fetch_sub(Release) & fence(Acquire)" },
        isFree: true,
        url: "https://doc.rust-lang.org/nomicon/arc-mutex/arc.html",
      },
    ],
    deepChapter: {
      primer: {
        title: { bn: "Atomics, `Vec<T>` ও `Arc<T>`-এর ৫টি মূল পরিভাষা", en: "5 Core Terms Behind Atomics & Stdlib Collections" },
        intro: { bn: "লক-ফ্রি কনকারেন্সি ও কাস্টম অ্যালোকেটর বুঝতে এই ৫টি ভিত্তি জরুরি।", en: "Master these five primitives behind Rust's core collections." },
        terms: [
          { term: "NonNull<T>", meaning: { bn: "নন-নাল ও `T`-তে covariant raw pointer — `Option` niche ও `Vec`-এর আদর্শ ভিত্তি।", en: "Non-null covariant wrapper around `*mut T` enabling null niche optimization." } },
          { term: "Happens-Before", meaning: { bn: "গ্যারান্টি যে এক থ্রেডের মেমোরি রাইট আরেক থ্রেডের রিডে অবশ্যই দৃশ্যমান হবে।", en: "Partial ordering guaranteeing writes in thread A are visible to reads in thread B." } },
          { term: "Release / Acquire", meaning: { bn: "`Release` আগে লেখা প্রকাশ করে, `Acquire` পরে পড়া সিঙ্ক্রোনাইজ করে।", en: "Paired atomic orderings creating a happens-before synchronization edge." } },
          { term: "fence(Acquire)", meaning: { bn: "স্ট্যান্ডঅ্যালোন মেমোরি ব্যারিয়ার — `MyArc::drop`-এ কেবল শেষ থ্রেডটিই এটি চালায়।", en: "Standalone barrier executed only on the final `1 -> 0` drop in `Arc`." } },
          { term: "Layout::array::<T>", meaning: { bn: "`n` সংখ্যক `T`-এর সাইজ ও অ্যালাইনমেন্ট ওভারফ্লো-সেফভাবে বের করে।", en: "Computes overflow-checked byte size and alignment for `n` contiguous `T` values." } },
        ],
      },
      naiveExample: {
        heading: { bn: "ভুল পদ্ধতি: `MyVec::push`-এ `ptr::write` না করে সাধারণ `*ptr = elem` লেখা", en: "Anti-Pattern: Assigning `*ptr = elem` Into Uninitialized Heap Buffer" },
        intro: { bn: "নতুন বরাদ্দকৃত `alloc::alloc` বাফার অ-ইনিশিয়ালাইজড আবর্জনা বাইটে ভরা — সেখানে `*ptr = elem` দিলে সাথে সাথে পুরোনো আবর্জনা `T` drop করার চেষ্টা হয়!", en: "Freshly allocated heap memory is uninitialized; normal assignment tries to drop garbage bytes as a live `T`." },
        lang: "rust",
        code: `// Inside MyVec<String>::push:
unsafe {
    *self.ptr.as_ptr().add(self.len) = elem; // UB: drops uninit String!
}`,
        output: `Miri error: Undefined Behavior: reading memory at heap alloc, but memory is uninitialized`,
        whyItFailed: [
          { bn: "`=` অ্যাসাইনমেন্ট নতুন মান লেখার আগে ওই ঠিকানায় থাকা পুরোনো `String`-কে drop করে।", en: "Assignment drops the previous slot contents before overwriting." },
          { bn: "কিন্তু স্লটটি এখনো অ-ইনিশিয়ালাইজড — তাই `free(garbage)` ঘটে!", en: "Dropping uninitialized memory triggers instant UB / crash." },
          { bn: "সমাধান: `ptr::write(self.ptr.as_ptr().add(self.len), elem)`!", en: "Use `ptr::write` to move `elem` straight into raw uninitialized memory." },
        ],
      },
      microSteps: [
        {
          stepTitle: { bn: "ধাপ ১: `AtomicUsize` দিয়ে `Release`/`Acquire` ফ্ল্যাগ প্যাটার্ন", en: "Step 1: Publish Data Across Threads With `Release` + `Acquire`" },
          explain: { bn: "একটি সাধারণ `AtomicBool` কীভাবে লক ছাড়াই নিরাপদে ডেটা হস্তান্তর করে দেখো।", en: "See how a `Release` store publishes prior writes to a thread performing an `Acquire` load." },
          lang: "rust",
          code: `use std::sync::atomic::{AtomicBool, Ordering};
use std::sync::{Arc, Mutex};
use std::thread;
fn main() {
    let ready = Arc::new(AtomicBool::new(false));
    let data = Arc::new(Mutex::new(0));
    let (r2, d2) = (Arc::clone(&ready), Arc::clone(&data));
    let h = thread::spawn(move || {
        *d2.lock().unwrap() = 99;
        r2.store(true, Ordering::Release);
    });
    while !ready.load(Ordering::Acquire) { thread::yield_now(); }
    println!("observed={}", *data.lock().unwrap());
    h.join().unwrap();
}`,
          output: `observed=99`,
          breakdown: [{ bn: "`Release` স্টোরটি `99` লেখাকে ফ্ল্যাগের *আগে* বেঁধে রাখে, আর `Acquire` লোডটি রিডকে ফ্ল্যাগের *পরে*!", en: "`Release` anchors writes before the flag; `Acquire` anchors reads after it." }],
        },
        {
          stepTitle: { bn: "ধাপ ২: `MyVec<T>` বাফার গ্রোথ ও `Layout::array`", en: "Step 2: Overflow-Safe Buffer Allocation With `Layout::array`" },
          explain: { bn: "প্রতিবার ক্যাপাসিটি দ্বিগুণ করার সময় `checked_mul` ও `isize::MAX` চেক করো।", en: "Guard both `usize` multiplication and `isize::MAX` before calling `alloc`/`realloc`." },
          lang: "rust",
          code: `use std::alloc::Layout;
fn next_layout<T>(cap: usize) -> (usize, Layout) {
    let new_cap = if cap == 0 { 4 } else { cap.checked_mul(2).unwrap() };
    let layout = Layout::array::<T>(new_cap).unwrap();
    assert!(layout.size() <= isize::MAX as usize);
    (new_cap, layout)
}
fn main() {
    let (c, l) = next_layout::<u64>(4);
    println!("cap={c}, bytes={}, align={}", l.size(), l.align());
}`,
          output: `cap=8, bytes=64, align=8`,
          breakdown: [{ bn: "`Layout::array` সাইজ এবং অ্যালাইনমেন্ট দুটোই সঠিক হিসাব করে।", en: "`Layout::array` guarantees exact size and alignment for contiguous `T`." }],
        },
        {
          stepTitle: { bn: "ধাপ ৩: `MyVec<T>`-এর `Drop` অর্ডার", en: "Step 3: Drop Elements First, Deallocate Second" },
          explain: { bn: "আগে প্রতিটি লাইভ এলিমেন্ট `pop()` করে ড্রপ করো, তারপর `dealloc` চালাও — নতুবা `String`/`Box` লিক হবে!", en: "Always run destructors for all `0..len` elements before freeing the backing heap block." },
          lang: "rust",
          code: `// Drop sequence inside impl<T> Drop for MyVec<T>:
// 1. while self.pop().is_some() {}   // drops elements [0..len)
// 2. if self.cap != 0 && size_of::<T>() != 0 {
//        alloc::dealloc(self.ptr.as_ptr() as *mut u8, layout);
//    }
fn main() { println!("Drop elements before freeing backing memory!"); }`,
          output: `Drop elements before freeing backing memory!`,
          breakdown: [{ bn: "একই `Layout` দিয়ে `dealloc` না করলে অ্যালোকেটর ক্র্যাশ বা UB হয়।", en: "Always pass the exact `Layout` matching the current `cap` to `dealloc`." }],
        },
        {
          stepTitle: { bn: "ধাপ ৪: `MyArc::drop`-এ `fetch_sub(Release)` + `fence(Acquire)`", en: "Step 4: Final-Owner Cleanup via `fence(Acquire)`" },
          explain: { bn: "অন্তর্বর্তী ড্রপগুলো শুধু `Release` করে চলে যায়; একমাত্র শেষ থ্রেড (`prev == 1`) `fence(Acquire)` চালিয়ে `Box::from_raw` দিয়ে মুক্ত করে।", en: "Only the thread transitioning the count from `1` to `0` executes the `Acquire` fence and drops the inner allocation." },
          lang: "rust",
          code: `use std::sync::atomic::{AtomicUsize, Ordering, fence};
fn release_step(rc: &AtomicUsize) -> bool {
    if rc.fetch_sub(1, Ordering::Release) != 1 {
        return false;
    }
    fence(Ordering::Acquire);
    true // safe to destroy inner data
}
fn main() {
    let rc = AtomicUsize::new(2);
    println!("first={}, second={}", release_step(&rc), release_step(&rc));
}`,
          output: `first=false, second=true`,
          breakdown: [{ bn: "দ্বিতীয় থ্রেডটিই `true` পেয়ে `fence(Acquire)` চালায় এবং নিরাপদে `data` মুক্ত করে।", en: "The final decrement synchronizes with all earlier releases before freeing memory." }],
        },
      ],
      symbolWarning: {
        title: { bn: "Atomics ও Collections-এর ৪টি গুরুত্বপূর্ণ সতর্কতা", en: "4 Critical Atomic & Allocator Warnings" },
        items: [
          { symbol: "Ordering::Relaxed", context: { bn: "মেমোরি অর্ডারিং", en: "Memory ordering" }, meaning: { bn: "অন্য মেমোরি অ্যাক্সেসের সাথে কোনো ক্রম-গ্যারান্টি নেই; শুধু একক কাউন্টার বা `Arc::clone`-এ বৈধ।", en: "Atomicity only—no happens-before ordering with surrounding memory." } },
          { symbol: "fence(Acquire)", context: { bn: "ব্যারিয়ার", en: "Acquire fence" }, meaning: { bn: "আগের `Release` স্টোরগুলোর সাথে সিঙ্ক্রোনাইজ করে।", en: "Pairs with prior `Release` operations before final deallocation." } },
          { symbol: "NonNull::dangling()", context: { bn: "ZST / Empty Ptr", en: "Empty pointer" }, meaning: { bn: "অ্যালোকেশন ছাড়া বৈধ aligned non-null পয়েন্টার — তবে deref করা নিষিদ্ধ (ZST ছাড়া)!", en: "Valid non-null aligned address with no backing allocation; never deref for non-ZST." } },
          { symbol: "alloc::handle_alloc_error", context: { bn: "OOM হ্যান্ডলার", en: "OOM abort" }, meaning: { bn: "`alloc`/`realloc` নাল ফিরলে UB না ঘটিয়ে নির্ধারিত OOM অ্যাবর্ট ঘটায়।", en: "Aborts cleanly when the allocator returns null." } },
        ],
      },
      expressionInspector: [
        { expr: "rc.fetch_add(1, Ordering::Relaxed)", type: "usize", value: "previous count", explanation: { bn: "`Arc::clone`-এ নিরাপদ ও সবচেয়ে দ্রুত কাউন্ট বৃদ্ধি।", en: "Fast atomic increment returning the old reference count." } },
        { expr: "rc.fetch_sub(1, Ordering::Release)", type: "usize", value: "previous count", explanation: { bn: "সকল পূর্ববর্তী অ্যাক্সেস প্রকাশ করে কাউন্ট কমায়; `1` ফিরলে শেষ মালিক!", en: "Publishes prior reads/writes; returning `1` identifies the last owner." } },
        { expr: "ptr::write(dst, elem)", type: "()", value: "raw move write", explanation: { bn: "পুরোনো মান drop না করে `elem` কে `dst`-এ move করে।", en: "Writes into uninitialized storage without running `Drop`." } },
        { expr: "ptr::read(src)", type: "T", value: "raw move read", explanation: { bn: "বাফার থেকে `T`-কে সরিয়ে নেয় (ব্যবহারের পর আর ওই স্লট ড্রপ করা যাবে না!)।", en: "Moves `T` out of the raw slot without leaving ownership behind." } },
      ],
      traps: [
        {
          title: { bn: "`MyArc::clone`-এ কাউন্টার ওভারফ্লো চেক বাদ দেওয়া", en: "Omitting Reference-Count Overflow Abort in `MyArc::clone`" },
          severity: "security",
          lang: "rust",
          incorrectCode: `let old = inner.rc.fetch_add(1, Ordering::Relaxed);
// Missing overflow check: forgetting Arc 2^64 times wraps rc to 0 -> UAF!`,
          errorOutput: `Potential soundness hole (wraparound causes premature deallocation)`,
          correctCode: `let old = inner.rc.fetch_add(1, Ordering::Relaxed);
if old > isize::MAX as usize {
    std::process::abort();
}`,
          explanation: {
            bn: "`mem::forget` সেফ Rust-এ বৈধ! তাই তাত্ত্বিকভাবে কাউন্টার wrap-around আটকাতে `isize::MAX`-এ `abort()` করা বাধ্যতামূলক (std `Arc` ঠিক এটাই করে)।",
            en: "Because `mem::forget` is safe, real `std::sync::Arc` aborts past `isize::MAX` to prevent wraparound use-after-free.",
          },
        },
        {
          title: { bn: "`dealloc` করার সময় ভুল `Layout` দেওয়া", en: "Passing Mismatched `Layout` to `alloc::dealloc`" },
          severity: "crash",
          lang: "rust",
          incorrectCode: `let layout = Layout::array::<T>(self.len).unwrap(); // WRONG: used len instead of cap!
unsafe { alloc::dealloc(self.ptr.as_ptr() as *mut u8, layout); }`,
          errorOutput: `Miri / Allocator UB: deallocating with wrong layout size`,
          correctCode: `let layout = Layout::array::<T>(self.cap).unwrap(); // EXACT allocated cap!
unsafe { alloc::dealloc(self.ptr.as_ptr() as *mut u8, layout); }`,
          explanation: {
            bn: "অ্যালোকেট হয়েছিল `cap` সাইজে, `len` সাইজে নয়! ভুল সাইজে `dealloc` করলে allocator করাপ্ট হয়।",
            en: "Always deallocate using the exact `cap` layout originally passed to `alloc`/`realloc`.",
          },
        },
        {
          title: { bn: "`Drop` ইমপ্লিমেন্টেশনে এলিমেন্ট না ড্রপ করে সরাসরি `dealloc`", en: "Freeing Backing Buffer Without Dropping Live Elements" },
          severity: "crash",
          lang: "rust",
          incorrectCode: `impl<T> Drop for MyVec<T> {
    fn drop(&mut self) {
        // Forgot: while self.pop().is_some() {}
        // Leaks every String/Box inside!
    }
}`,
          errorOutput: `Miri: memory leaked (inner allocations never freed)`,
          correctCode: `impl<T> Drop for MyVec<T> {
    fn drop(&mut self) {
        while self.pop().is_some() {}
        if self.cap != 0 && size_of::<T>() != 0 {
            let layout = Layout::array::<T>(self.cap).unwrap();
            unsafe { alloc::dealloc(self.ptr.as_ptr() as *mut u8, layout) };
        }
    }
}`,
          explanation: {
            bn: "বাফার মুক্ত করলেই ভেতরের `String` বা `File`-এর `Drop` চলে না — আগে `0..len` প্রতিটি এলিমেন্ট পপ করে ড্রপ করতে হবে।",
            en: "`dealloc` only frees the outer array bytes; live elements must be dropped individually first.",
          },
        },
      ],
      advancedDive: {
        heading: { bn: "`RawVec<T>` বিচ্ছেদ, `Unique<T>` ও Loom/Miri কনকারেন্সি টেস্টিং", en: "`RawVec<T>` Decomposition & Testing Atomics With Miri / Loom" },
        intro: { bn: "আসল স্ট্যান্ডার্ড লাইব্রেরির `Vec<T>` ও `Arc<T>` কীভাবে আরও পরিষ্কারভাবে গঠন করা হয়।", en: "How `alloc::vec::Vec` and `alloc::sync::Arc` harden these patterns for production." },
        blocks: [
          {
            title: { bn: "`RawVec<T>` দিয়ে অ্যালোকেশন ও প্যানিক-সেফটি আলাদা রাখা", en: "Factoring Allocation Into `RawVec<T>`" },
            body: { bn: "`Vec<T>` সরাসরি `alloc`/`dealloc` করে না — সেটি একটি আলাদা `RawVec<T>` স্ট্রাক্টে রাখে, যাতে এলিমেন্ট drop করার সময় কোনো `T::drop` প্যানিক করলেও `RawVec::drop` অটোমেটিকভাবে বাফার মুক্ত করে!", en: "Putting buffer ownership inside `RawVec<T>` guarantees backing memory is freed even if an element's `Drop` panics mid-cleanup." },
          },
          {
            title: { bn: "Miri + Loom দিয়ে লক-ফ্রি কোড পরীক্ষা", en: "Exhaustive Interleaving Tests With Loom" },
            body: { bn: "সাধারণ টেস্ট লক্ষ বার চালিয়েও দুর্বল `Ordering` বাগ নাও ধরতে পারে; `loom` crate প্রতিটি সম্ভাব্য থ্রেড ইন্টারলিভিং মডেল-চেক করে!", en: "While Miri checks UB on one schedule, `loom` exhaustively permutes atomic interleavings to expose missing `Acquire`/`Release` edges." },
          },
        ],
        checklist: [
          { bn: "`MyVec`-এ ZST কেসে `alloc` এড়িয়ে `NonNull::dangling()` ব্যবহার করেছো?", en: "Do ZSTs bypass `alloc` via `NonNull::dangling()`?" },
          { bn: "`dealloc`-এ `len` নয় বরং সঠিক `cap` লেআউট ব্যবহার করেছো?", en: "Does `dealloc` use the exact `cap` `Layout`?" },
          { bn: "`MyArc::clone` ওভারফ্লোতে `abort()` ও `MyArc::drop`-এ `Release` + `fence(Acquire)` আছে?", en: "Does `MyArc` guard overflow and pair `Release` with `fence(Acquire)`?" },
          { bn: "`Send`/`Sync` impl-এ `T: Send + Sync` দুটোই দেওয়া আছে?", en: "Do `Send` and `Sync` impls both require `T: Send + Sync`?" },
        ],
      },
      practicePrompt: {
        title: { bn: "চ্যালেঞ্জ: `MyVec<T>`-এ `get(&self, idx: usize) -> Option<&T>` যোগ করো", en: "Challenge: Add Safe `get(&self, idx: usize) -> Option<&T>` to `MyVec<T>`" },
        prompt: {
          bn: "`idx < self.len` চেক করে `Option<&T>` রিটার্ন করা মেথডটি লেখো, এবং `// SAFETY:` কমেন্টে ব্যাখ্যা করো কেন রিটার্ন করা `&T` কখনোই ড্যাংলিং বা আন-ইনিশিয়ালাইজড হবে না।",
          en: "Add `fn get(&self, idx: usize) -> Option<&T>` checking `idx < self.len` and documenting the `// SAFETY:` invariants (including ZST safety).",
        },
        hint: {
          bn: "`if idx >= self.len { return None; }` এরপর `unsafe { Some(&*self.ptr.as_ptr().add(idx)) }`।",
          en: "Bounds-check against `self.len`, then return `unsafe { Some(&*self.ptr.as_ptr().add(idx)) }`.",
        },
        lang: "rust",
        sampleSolution: `impl<T> MyVec<T> {
    fn get(&self, idx: usize) -> Option<&T> {
        if idx >= self.len {
            return None;
        }
        // SAFETY: idx < self.len guarantees the slot was initialized via ptr::write
        // and lies inside the current allocation (or is valid dangling ZST).
        // Lifetime is tied to &self, preventing reallocation while borrowed.
        unsafe { Some(&*self.ptr.as_ptr().add(idx)) }
    }
}`,
      },
      nextBridge: {
        text: {
          bn: "মেমোরি আর কনকারেন্সির একদম গভীর থেকে এবার চলো Rust-এর কম্পাইল-টাইম মেটাপ্রোগ্রামিং সুপারপাওয়ারে: **হাইজিনিক `macro_rules!`** এবং **`syn` + `quote` Procedural Macros**!",
          en: "From runtime memory internals, leap to compile-time metaprogramming: hygienic **`macro_rules!`** (including TT-munchers) and **Procedural Macros** (`syn` + `quote` + `proc_macro2`).",
        },
        nextSlug: "rust-macros-declarative-proc",
        nextTitle: {
          bn: "Macros: `macro_rules!` ও Procedural Macros",
          en: "Macros: `macro_rules!` & Procedural Macros",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 76: Declarative macro_rules! & Procedural Macros (syn + quote)
  // =========================================================================
  {
    slug: "rust-macros-declarative-proc",
    stageId: 1,
    order: 76,
    rustCurriculumTier: 4,
    codeMode: "rust-only",
    title: {
      bn: "Macros: হাইজিনিক `macro_rules!` ও Procedural Macros (`syn` + `quote`)",
      en: "Macros: Hygienic `macro_rules!` & Procedural Macros (`syn` + `quote`)",
    },
    shortTitle: {
      bn: "Declarative & Proc Macros",
      en: "Declarative & Proc Macros",
    },
    summary: {
      bn: "Rust Book Ch. 20.5 অনুযায়ী AST-স্তরের হাইজিনিক `macro_rules!` (fragment specifiers, repetition, TT-munchers) এবং ৩ ধরনের Procedural Macro (`#[derive]`, attribute, function-like — `syn` + `quote` + `proc_macro2`) দিয়ে শূন্য-বয়লারপ্লেট API তৈরি শেখো।",
      en: "Master hygienic AST-level declarative `macro_rules!` (fragment specifiers, repetitions, TT-munchers) and all three procedural macro kinds (`#[derive]`, attribute, function-like) powered by `syn`, `quote`, and `proc_macro2`.",
    },
    readMinutes: 21,
    difficulty: "Advanced",
    prerequisites: ["rust-atomics-vec-arc"],
    whyItMatters: {
      bn: "Rust-এর প্রিয়তম সব জাদু — `vec![]`, `println!()`, `#[derive(Serialize, Deserialize)]`, `#[tokio::main]`, `sqlx::query!` — সবই ম্যাক্রো! C-এর অন্ধ টেক্সট প্রতিস্থাপনের মতো নয়, Rust-এর ম্যাক্রো সরাসরি **টোকেন ও AST** নিয়ে কাজ করে। তাই বড় DSL, অটোমেটিক কোড জেনারেশন, এবং `#[derive]` লাইব্রেরি বানাতে ম্যাক্রো বোঝা অপরিহার্য।",
      en: "Rust's ergonomics—`vec![]`, `println!()`, `#[derive(Serialize)]`, `#[tokio::main]`, `sqlx::query!`—run on macros. Unlike C's blind text-substitution preprocessor, Rust macros operate cleanly on **token trees and ASTs** with compiler hygiene.",
    },
    mentalModel: {
      heading: {
        bn: "`macro_rules!` = প্যাটার্ন-ম্যাচিং টোকেন ট্রান্সফর্মার; Proc Macro = কম্পাইলারের ভেতর চলা Rust প্লাগইন!",
        en: "`macro_rules!` Matches Token Patterns; Procedural Macros Are Rust Compiler Plugins",
      },
      paragraphs: [
        {
          bn: "**Declarative Macro (`macro_rules!`)** হলো কম্পাইল-টাইম `match` এক্সপ্রেশন — তবে ভ্যালুর বদলে এটি **টোকেন** ম্যাচ করে। এখানে শক্তিশালী **fragment specifiers** থাকে: `expr` (এক্সপ্রেশন), `ident` (নাম), `ty` (টাইপ), `pat` (প্যাটার্ন), `stmt`, `block`, `literal`, এবং সবচেয়ে নমনীয় **`tt` (token tree)**। আর **repetition** (`$( ... ),* $(,)?`) দিয়ে যেকোনো সংখ্যক আর্গুমেন্ট ও trailing comma গ্রহণ করা যায়। C ম্যাক্রোর মতো ভেরিয়েবল সংঘর্ষ হয় না — কারণ Rust-এর **`let` বাইন্ডিং হাইজিনিক (hygienic)**!",
          en: "**Declarative macros (`macro_rules!`)** act like compile-time `match` arms operating on **syntax tokens** using fragment specifiers (`expr`, `ident`, `ty`, `pat`, `stmt`, `block`, `literal`, and flexible `tt` token trees) plus repetitions (`$( ... ),* $(,)?`). Rust macros are **hygienic** for local `let` bindings—a variable created inside the macro never accidentally shadows or collides with the caller's variable of the same name!",
        },
        {
          bn: "জটিল ইনপুট ধাপে ধাপে পার্স করতে ব্যবহার হয় **TT-Muncher প্যাটার্ন**: রিকার্সিভভাবে `($head:tt $(, $tail:tt)*)` ম্যাচ করে একটি একটি করে টোকেন খেয়ে ফেলা ও অ্যাকুমুলেটরে জমা রাখা (যেমন `count_items!(a, b, c, d)` বা কাস্টম SQL/JSON DSL)।",
          en: "When parsing arbitrary nested syntax, reach for the **TT-muncher** pattern: recursively peel off the leading token tree (`$head:tt`) and pass the remainder (`$($tail:tt)*`) back into the macro until the base case `()` triggers.",
        },
        {
          bn: "যে কাজ `macro_rules!` দিয়ে সম্ভব নয় — যেমন `struct`-এর ফিল্ডগুলোর নাম পড়ে কোড জেনারেট করা বা ফাংশনকে র‍্যাপ করা — তার জন্য লাগে **Procedural Macros** (আলাদা ক্রেটে `proc-macro = true` দিয়ে!)। এটি ৩ প্রকার: (১) **`#[derive(MyTrait)]`** (Custom Derive), (২) **Attribute Macro** (`#[tokio::main]`, `#[route(GET, \"/\")]`), এবং (৩) **Function-like Macro** (`sqlx::query!(...)`)। আধুনিক ইকোসিস্টেমে প্রায় সব proc macro **৩টি ক্রেট** দিয়ে তৈরি হয়: **`syn`** (টোকেন → AST পার্সার), **`quote`** (AST/কোড → টোকেন জেনারেটর), এবং **`proc_macro2`** (ইউনিট-টেস্টেবল টোকেন API)।",
          en: "When you need to inspect struct fields or transform items (like `#[derive]`), write a **Procedural Macro** in a dedicated crate with `proc-macro = true`. Rust supports three kinds: **custom `#[derive]`**, **attribute macros** (`#[tokio::main]`), and **function-like macros** (`sqlx::query!`). Almost every production proc macro combines **`syn`** (parsing tokens to AST), **`quote`** (generating Rust tokens cleanly), and **`proc_macro2`** (making logic unit-testable outside the compiler!).",
        },
      ],
      analogy: {
        bn: "C ম্যাক্রো হলো ফাইন্ড-অ্যান্ড-রিপ্লেস (অপারেটর প্রেসিডেন্স ভেঙে বাগ তৈরি করে)। `macro_rules!` হলো স্মার্ট স্ট্যাম্প মেশিন যা আগে ব্যাকরণ দেখে। আর Procedural Macro হলো একটা ছোট্ট রোবট কোড-জেনারেটর যে কম্পাইল চলাকালীন তোমার `struct` পড়ে নতুন `impl` ফাইল লিখে দেয়!",
        en: "C macros are blind find-and-replace. `macro_rules!` is a grammar-aware template engine. Procedural macros are miniature Rust programs running *inside* `rustc`, reading your AST and emitting freshly generated Rust source.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে অনুমান করো: একটি ম্যাক্রো `macro_rules! add_ten { ($e:expr) => {{ let x = 10; $e + x }}; }` কল করা হলো `let x = 32; add_ten!(x)` দিয়ে। উত্তর কি `20` (কারণ ভেতরের `x = 10` বাইরে ঢুকেছে), নাকি `42`?",
        en: "Predict first: given `macro_rules! add_ten { ($e:expr) => {{ let x = 10; $e + x }}; }`, what does `let x = 32; add_ten!(x)` evaluate to—`20` or `42`?",
      },
      answer: {
        bn: "**`42`!** Rust ম্যাক্রোর **হাইজিন (hygiene)**-এর কারণে ম্যাক্রোর ভেতরের `x = 10` এবং কলারের `x = 32` কম্পাইলারের চোখে সম্পূর্ণ আলাদা সিনট্যাক্স কনটেক্সটের দুটি ভিন্ন ভেরিয়েবল!",
        en: "**`42`!** Thanks to Rust macro **hygiene**, the macro's internal `let x = 10` lives in a distinct syntax context and never shadows the caller's `x = 32`.",
      },
    },
    visualizerId: "architecture-layers",
    visualizerIntro: {
      bn: "নিচের আর্কিটেকচার স্তরে দেখো কীভাবে একটি proc-macro ক্রেট আলাদা কম্পাইলেশন বাউন্ডারিতে (`syn` → transform → `quote`) কাজ করে এবং মূল অ্যাপ ক্রেটকে পরিষ্কার ও বয়লারপ্লেট-মুক্ত রাখে।",
      en: "Picture the compile-time pipeline below: source tokens cross into a `proc-macro` crate (`TokenStream` → `proc_macro2` → `syn` AST → `quote!` emission) before `rustc` type-checks the expanded output.",
    },
    codeExample: {
      title: {
        bn: "হাইজিনিক `macro_rules!`: `kv_map!`, রিকার্সিভ TT-muncher `count_items!` ও Hygiene ডেমো",
        en: "Hygienic `macro_rules!`: `kv_map!`, TT-Muncher `count_items!` & Variable Hygiene",
      },
      description: {
        bn: "fragment specifiers (`expr`, `tt`), repetition with trailing comma (`$(,)?`), রিকার্সিভ TT-muncher, এবং হাইজিন ডেমো একসাথে একটি রানএবল Rust 2024 প্রোগ্রামে।",
        en: "A runnable Rust 2024 program combining `expr` repetition with optional trailing comma, a recursive TT-muncher token counter, and proof of macro hygiene.",
      },
      c: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
#include <stdio.h>
int main(void) {
    printf("Open the Rust tab for the full runnable Rust 2024 example.\\n");
    return 0;
}`,
        note: { bn: "এই লেসনটি Rust-কেন্দ্রিক (`rust-only` মোডে C ট্যাব লুকানো থাকে)।", en: "This lesson is Rust-focused (hidden under `rust-only` mode)." },
        runCmd: "gcc note.c -o note && ./note",
      },
      rust: {
        code: `// 1. Declarative macro with fragment specifiers + repetition
macro_rules! kv_map {
    ($($key:expr => $val:expr),* $(,)?) => {{
        let mut map = std::collections::BTreeMap::new();
        $( map.insert($key, $val); )*
        map
    }};
}

// 2. TT-muncher recursively processing one token tree at a time
macro_rules! count_items {
    () => { 0usize };
    ($head:tt $(, $tail:tt)*) => { 1usize + count_items!($($tail),*) };
}

// 3. Hygiene demo: macro-local \`let x\` never clashes with caller's \`x\`
macro_rules! add_ten {
    ($e:expr) => {{
        let x = 10;
        $e + x
    }};
}

fn main() {
    let scores = kv_map! {
        "alice" => 95,
        "bob" => 88,
        "cara" => 99,
    };
    println!("scores={scores:?}");
    println!("count={}", count_items!(a, b, c, d));

    let x = 32;
    println!("hygienic result={}", add_ten!(x));
}`,
        note: {
          bn: "`rustc --edition 2024` আউটপুট: `scores={\"alice\": 95, \"bob\": 88, \"cara\": 99}`, `count=4`, `hygienic result=42`। `cargo expand` দিয়ে এক্সপ্যান্ড করা কোড সরাসরি দেখা যায়।",
          en: "Outputs `scores={\"alice\": 95, \"bob\": 88, \"cara\": 99}`, `count=4`, `hygienic result=42`. Inspect expansions anytime with `cargo expand`.",
        },
        runCmd: "rustc --edition 2024 main.rs -o app && ./app",
      },
      csharp: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
Console.WriteLine("Open the Rust tab for the full runnable Rust 2024 example.");`,
        note: { bn: "এই লেসনটি Rust-কেন্দ্রিক (`rust-only` মোডে C# ট্যাব লুকানো থাকে)।", en: "This lesson is Rust-focused (hidden under `rust-only` mode)." },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "সঠিক fragment specifier বেছে নাও (`expr`, `ident`, `ty`, `tt`)", en: "Pick the tightest fragment specifier (`expr`, `ident`, `ty`, `tt`)" },
        detail: {
          bn: "সাধারণ রিপিটিশনে `expr`/`ty`, আর রিকার্সিভ DSL বা TT-muncher-এ `tt` ব্যবহার করো।",
          en: "Use `expr`/`ty` for direct substitutions and `tt` when forwarding tokens recursively through arms.",
        },
      },
      {
        title: { bn: "হাইজিন `let` সংঘর্ষ বন্ধ করে — কিন্তু `$crate::` ব্যবহার করো", en: "Macros are hygienic, yet always qualify paths with `$crate::`" },
        detail: {
          bn: "পাবলিক ম্যাক্রোর ভেতর স্ট্যান্ডার্ড বা ক্র্যাটের টাইপ কল করতে `::std::...` বা `$crate::...` লিখলে কলারের ইমপোর্টের ওপর নির্ভর করতে হয় না।",
          en: "Qualifying helper paths with `$crate::` or `::std::` guarantees your macro expands correctly regardless of caller imports.",
        },
      },
      {
        title: { bn: "Proc Macro = আলাদা `proc-macro = true` ক্রেট (`syn` + `quote` + `proc_macro2`)", en: "Procedural macros live in `proc-macro = true` crates" },
        detail: {
          bn: "তিন প্রকার: `#[derive(Trait)]`, attribute macro, ও function-like macro। `proc_macro2` ব্যবহার করলে সাধারণ `cargo test`-এ ইউনিট টেস্ট করা যায়।",
          en: "All three kinds (`#[derive]`, attribute, function-like) decouple core logic onto `proc_macro2::TokenStream` for easy unit testing.",
        },
      },
      {
        title: { bn: "প্রথমে ফাংশন/জেনেরিকস চেষ্টা করো — শেষে ম্যাক্রো!", en: "Prefer functions and traits before reaching for macros" },
        detail: {
          bn: "ম্যাক্রো কম্পাইল টাইম ও এরর মেসেজের জটিলতা বাড়ায়; শুধু বয়লারপ্লেট কমানো বা DSL-এর ক্ষেত্রেই ম্যাক্রো নাও।",
          en: "Macros increase compile latency and diagnostic complexity; use them only when generics and traits cannot express the pattern.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "ম্যাক্রো প্রক্রিয়াকরণ স্তর", en: "Macro Operating Level" },
        c: { bn: "টেক্সট প্রিপ্রসেসর (হাইজিন নেই)", en: "Raw text preprocessor (unhygienic)" },
        rust: { bn: "হাইজিনিক টোকেন ট্রি (`macro_rules!`) ও AST (`syn`/`quote`)", en: "Hygienic token trees & typed AST plugins" },
        csharp: { bn: "Roslyn Source Generators (C# কম্পাইল-টাইম AST জেনারেশন)", en: "Roslyn Source Generators (compile-time syntax/semantic API)" },
      },
      {
        label: { bn: "ডিবাগিং ও এক্সপ্যানশন", en: "Expansion Inspection" },
        c: { bn: "`gcc -E`", en: "`gcc -E`" },
        rust: { bn: "`cargo expand` ও `rustc -Zunpretty=expanded`", en: "`cargo expand` & structured `syn::Error` spans" },
        csharp: { bn: "IDE Generated Files ভিউ", en: "IDE-integrated Generated Files explorer" },
      },
    ],
    quiz: [
      {
        id: "rs-t4-l5-q1",
        question: {
          bn: "C প্রিপ্রসেসর ম্যাক্রোর তুলনায় Rust-এর `macro_rules!` ম্যাক্রোর অন্যতম বড় সুবিধা কোনটি?",
          en: "What major advantage does Rust's `macro_rules!` have over C preprocessor `#define` macros?",
        },
        options: [
          { bn: "এটি রানটাইমে ডাইনামিকভাবে এক্সপ্যান্ড হয়", en: "It expands dynamically at runtime" },
          { bn: "এটি টেক্সট স্ট্রিং নয় বরং টোকেন ট্রির ওপর কাজ করে এবং লোকাল `let` বাইন্ডিং হাইজিনিক (hygienic)", en: "It operates on token trees rather than raw text and enforces hygiene for local bindings" },
          { bn: "এটি কোনো কম্পাইল টাইম নেয় না", en: "It adds zero compile time" },
          { bn: "এটি শুধু `#[derive]` হিসেবেই লেখা যায়", en: "It can only be invoked via `#[derive]`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "টোকেন-স্তরে কাজ করার ফলে অপারেটর প্রেসিডেন্স বাগ হয় না, আর হাইজিন কলারের ভেরিয়েবলের সাথে নাম-সংঘর্ষ বন্ধ করে।",
          en: "Operating on structured token trees avoids precedence traps, and hygiene prevents accidental variable capture.",
        },
      },
      {
        id: "rs-t4-l5-q2",
        question: {
          bn: "একটি `macro_rules!`-এ রিকার্সিভ **TT-muncher** লিখতে সবচেয়ে নমনীয় fragment specifier কোনটি?",
          en: "Which fragment specifier is best suited for recursively peeling arbitrary tokens in a **TT-muncher** macro?",
        },
        options: [
          { bn: "`$x:literal`", en: "`$x:literal`" },
          { bn: "`$x:tt` (token tree)", en: "`$x:tt` (token tree)" },
          { bn: "`$x:stmt`", en: "`$x:stmt`" },
          { bn: "`$x:path`", en: "`$x:path`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`expr` বা `ty`-তে একবার ম্যাচ হয়ে গেলে সেটি opaque AST নোড হয়ে যায় এবং পরের রুল দিয়ে আর ভেঙে পড়া যায় না — কিন্তু `tt` যেকোনো টোকেন বা বন্ধনী-গ্রুপকে আবার ম্যাচ করতে দেয়!",
          en: "Once captured as `expr`/`ty`, fragments become opaque and cannot be re-matched structurally; `tt` remains inspectable across recursive macro arms.",
        },
      },
      {
        id: "rs-t4-l5-q3",
        question: {
          bn: "আধুনিক Rust Procedural Macro (`#[derive]`, attribute, function-like) তৈরি করতে কোন ৩টি ক্রেটের সমন্বয় স্ট্যান্ডার্ড হিসেবে ব্যবহৃত হয়?",
          en: "Which trio of crates forms the standard ecosystem toolkit for writing Rust procedural macros?",
        },
        options: [
          { bn: "`tokio`, `axum`, `sqlx`", en: "`tokio`, `axum`, `sqlx`" },
          { bn: "`syn`, `quote`, `proc_macro2`", en: "`syn`, `quote`, `proc_macro2`" },
          { bn: "`serde`, `anyhow`, `thiserror`", en: "`serde`, `anyhow`, `thiserror`" },
          { bn: "`criterion`, `dhat`, `hyperfine`", en: "`criterion`, `dhat`, `hyperfine`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`syn` টোকেন স্ট্রিমকে Rust AST-এ পার্স করে, `quote` টেমপ্লেট থেকে টোকেন তৈরি করে, আর `proc_macro2` কম্পাইলারের বাইরেও ইউনিট টেস্টের সুবিধা দেয়।",
          en: "`syn` parses tokens into ASTs, `quote` generates Rust tokens with `#var` interpolation, and `proc_macro2` enables testable non-compiler contexts.",
        },
      },
      {
        id: "rs-t4-l5-q4",
        question: {
          bn: "পাবলিক `macro_rules!` ম্যাক্রোর ভেতর একই ক্রেটের কোনো হেল্পার ফাংশন কল করতে কেন `$crate::helper()` লেখা উচিত?",
          en: "Why should exported `macro_rules!` macros qualify internal helpers using `$crate::helper()`?",
        },
        options: [
          { bn: "এটি রানটাইম স্পিড দ্বিগুণ করে", en: "It doubles runtime speed" },
          { bn: "অন্য ক্রেট থেকে ম্যাক্রোটি কল করা হলেও যাতে সঠিক মূল ক্রেটের পাথ খুঁজে পায় (কোনো `use` ছাড়াই)", en: "So it resolves unambiguously to your crate's helper regardless of what the caller imported" },
          { bn: "হাইজিন বন্ধ করে দেয়", en: "It disables macro hygiene" },
          { bn: "এটি `unsafe` অটো-রাপ করে", en: "It wraps calls in `unsafe`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "কলারের স্কোপে তোমার হেল্পার ইমপোর্ট করা নাও থাকতে পারে; `$crate::` সরাসরি ম্যাক্রো-সংজ্ঞায়িত ক্রেটে পয়েন্ট করে।",
          en: "`$crate` expands to the absolute path of the defining crate, making exported macros resilient to caller imports.",
        },
      },
      {
        id: "rs-t4-l5-q5",
        question: {
          bn: "কোন `Cargo.toml` সেটিংস ছাড়া একটি ক্রেট থেকে Procedural Macro এক্সপোর্ট করা যায় না?",
          en: "Which `Cargo.toml` declaration is required to define a procedural macro crate?",
        },
        options: [
          { bn: "`[lib] proc-macro = true`", en: "`[lib] proc-macro = true`" },
          { bn: "`[package] macro = \"v2\"`", en: "`[package] macro = \"v2\"`" },
          { bn: "`[profile.release] macro = true`", en: "`[profile.release] macro = true`" },
          { bn: "`[features] derive = []`", en: "`[features] derive = []`" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "Procedural macro-গুলো অবশ্যই আলাদা একটি ক্রেটে `[lib] proc-macro = true` দিয়ে কম্পাইল করতে হয় যাতে `rustc` সেগুলো হোস্ট প্ল্যাটফর্মের প্লাগইন হিসেবে লোড করতে পারে।",
          en: "`proc-macro = true` tells Cargo to compile the crate as a compiler plugin dylib executed during macro expansion.",
        },
      },
    ],
    furtherReading: [
      {
        title: "The Rust Programming Language — Ch. 20.5: Macros",
        author: "Steve Klabnik & Carol Nichols",
        section: { bn: "macro_rules!, derive, attribute & function-like proc macros", en: "macro_rules!, derive, attribute & function-like proc macros" },
        isFree: true,
        url: "https://doc.rust-lang.org/book/ch20-05-macros.html",
      },
      {
        title: "The Little Book of Rust Macros",
        author: "Daniel Keep & Lukas Wirth",
        section: { bn: "Hygiene, fragment specifiers & TT-munchers", en: "Hygiene, fragment specifiers & TT-munchers" },
        isFree: true,
        url: "https://veykril.github.io/tlborm/",
      },
      {
        title: "syn — Parser for Rust Source Code",
        author: "David Tolnay",
        section: { bn: "DeriveInput, parse_macro_input! & syn::Error", en: "DeriveInput, parse_macro_input! & syn::Error" },
        isFree: true,
        url: "https://docs.rs/syn/latest/syn/",
      },
      {
        title: "quote — Quasi-quoting for Procedural Macros",
        author: "David Tolnay",
        section: { bn: "quote! interpolation & proc_macro2 integration", en: "quote! interpolation & proc_macro2 integration" },
        isFree: true,
        url: "https://docs.rs/quote/latest/quote/",
      },
    ],
    deepChapter: {
      primer: {
        title: { bn: "Rust Macros-এর ৫টি মূল পরিভাষা", en: "5 Core Terms Behind Rust Macros" },
        intro: { bn: "টোকেন থেকে AST পর্যন্ত পুরো ম্যাক্রো পাইপলাইন বুঝতে এই ৫টি শব্দ যথেষ্ট।", en: "These five terms explain declarative and procedural macro mechanics." },
        terms: [
          { term: "Hygiene", meaning: { bn: "ম্যাক্রোর ভেতরের লোকাল ভেরিয়েবল কখনো কলারের ভেরিয়েবলের সাথে সংঘর্ষ করে না।", en: "Syntax-context isolation preventing accidental variable shadowing." } },
          { term: "Fragment Specifier", meaning: { bn: "ম্যাক্রো প্যাটার্নে টোকেন ধরার টাইপ যেমন `expr`, `ident`, `ty`, `literal`, `tt`।", en: "Grammar tag (`expr`, `ident`, `ty`, `tt`) constraining matched input tokens." } },
          { term: "TT-Muncher", meaning: { bn: "একটি করে `tt` টোকেন রিকার্সিভভাবে প্রক্রিয়াকরণ করার প্যাটার্ন।", en: "Recursive macro peeling one token tree per expansion step." } },
          { term: "Procedural Macro", meaning: { bn: "আলাদা `proc-macro = true` ক্রেটের Rust ফাংশন যা `TokenStream` → `TokenStream` রূপান্তর করে।", en: "Compiler-plugin function transforming `TokenStream` into Rust code." } },
          { term: "syn / quote / proc_macro2", meaning: { bn: "AST পার্সার (`syn`), টোকেন জেনারেটর (`quote`), এবং টেস্টেবল API (`proc_macro2`)।", en: "Standard trio for parsing, emitting, and unit-testing proc macros." } },
        ],
      },
      naiveExample: {
        heading: { bn: "ভুল পদ্ধতি: `expr` দিয়ে ম্যাচ করা টোকেনকে আবার TT-muncher-এ ভাঙার চেষ্টা", en: "Anti-Pattern: Trying to Re-Match an Already-Captured `$e:expr` Fragment" },
        intro: { bn: "একবার `$e:expr` দিয়ে ম্যাচ করলে `macro_rules!` সেটি একটি opaque বাক্সে ভরে ফেলে — ভেতরের `+` বা `,` আর আলাদা করে ম্যাচ করা যায় না!", en: "Once matched as `$e:expr`, Rust seals it as an opaque node; recursive arms cannot peek inside it." },
        lang: "rust",
        code: `macro_rules! bad_check {
    ($e:expr) => { inner!($e) };
}
macro_rules! inner {
    (a + b) => { "matched literal pattern!" };
    ($other:expr) => { "fallback" };
}
fn main() {
    println!("{}", bad_check!(a + b)); // prints fallback, never matches \`a + b\`!
}`,
        output: `fallback (opaque expr fragment cannot match token pattern \`a + b\`)`,
        whyItFailed: [
          { bn: "প্রথম ম্যাক্রোতে `$e:expr` ব্যবহার করায় সেটি opaque AST নোড হয়ে গেছে।", en: "Capturing as `:expr` wraps tokens in an opaque group that only matches `:expr` downstream." },
          { bn: "যেখানে ডাউনস্ট্রিম ম্যাক্রোকে ভেতরের টোকেন দেখতে হবে, সেখানে `:tt` ব্যবহার করো।", en: "Forward raw tokens using `$($t:tt)*` whenever another macro arm must inspect them." },
          { bn: "একই কারণে TT-muncher সবসময় `:tt` নিয়েই লেখা হয়।", en: "That rule is why every TT-muncher consumes `:tt` instead of `:expr`." },
        ],
      },
      microSteps: [
        {
          stepTitle: { bn: "ধাপ ১: Repetition ও Optional Trailing Comma (`$(,)?`)", en: "Step 1: Repetition & Optional Trailing Comma" },
          explain: { bn: "`$( $k:expr => $v:expr ),* $(,)?` প্যাটার্ন কমা দিয়ে আলাদা করা যেকোনো সংখ্যক এন্ট্রি এবং শেষের কমাও মেনে নেয়।", en: "Allow idiomatic trailing commas with `$(,)?` after repetition groups." },
          lang: "rust",
          code: `macro_rules! str_vec {
    ($($s:expr),* $(,)?) => {
        vec![ $( String::from($s) ),* ]
    };
}
fn main() {
    let v = str_vec!["one", "two", "three",];
    println!("{v:?}");
}`,
          output: `["one", "two", "three"]`,
          breakdown: [{ bn: "শেষের কমা থাকায় `rustfmt` ও বড় মাল্টি-লাইন ইনপুট দুটোই ক্লিন থাকে।", en: "Trailing commas make diffs and multi-line invocations effortless." }],
        },
        {
          stepTitle: { bn: "ধাপ ২: রিকার্সিভ TT-Muncher কাউন্টার", en: "Step 2: Recursive TT-Muncher Pattern" },
          explain: { bn: "বেস কেস `()` আগে লেখো, তারপর `($head:tt $(, $tail:tt)*)` দিয়ে একটি একটি করে টোকেন কমিয়ে আনো।", en: "Match the terminating empty arm first, then peel one token tree at a time." },
          lang: "rust",
          code: `macro_rules! count_tt {
    () => { 0usize };
    ($head:tt $(, $tail:tt)*) => { 1usize + count_tt!($($tail),*) };
}
fn main() {
    println!("n={}", count_tt!(x, y, z));
}`,
          output: `n=3`,
          breakdown: [{ bn: "খুব বড় ইনপুটে `recursion_limit` লাগতে পারে — তখন accumulator আর্গুমেন্ট বা proc macro ব্যবহার করো।", en: "Switch to accumulators or proc macros if inputs approach Rust's macro recursion limit." }],
        },
        {
          stepTitle: { bn: "ধাপ ৩: `#[derive]` Proc Macro-এর কঙ্কাল (`syn` + `quote`)", en: "Step 3: Anatomy of a `#[derive]` Proc Macro (`syn` + `quote`)" },
          explain: { bn: "একটি আলাদা `proc-macro = true` ক্রেটে কীভাবে `DeriveInput` পার্স করে `impl` জেনারেট করা হয় তা দেখো।", en: "Blueprint of a minimal derive macro parsing struct names with `syn` and generating code with `quote`." },
          lang: "rust",
          code: `// Cargo.toml (my_derive crate):
// [lib]
// proc-macro = true
// [dependencies]
// syn = "2"
// quote = "1"
// proc-macro2 = "1"
//
// src/lib.rs:
// #[proc_macro_derive(TypeName)]
// pub fn derive_type_name(input: proc_macro::TokenStream) -> proc_macro::TokenStream {
//     let ast = syn::parse_macro_input!(input as syn::DeriveInput);
//     let name = &ast.ident;
//     quote::quote! {
//         impl #name {
//             pub const TYPE_NAME: &'static str = stringify!(#name);
//         }
//     }.into()
// }
fn main() { println!("proc-macro blueprint ready"); }`,
          output: `proc-macro blueprint ready`,
          breakdown: [{ bn: "`#name` দিয়ে `quote!` সরাসরি AST আইডেন্টিফায়ার ইনজেক্ট করে — ভুল সিনট্যাক্সে `syn::Error::new_spanned` দিলে সুন্দর লাল আন্ডারলাইন দেখায়!", en: "Report errors with `syn::Error::new_spanned` so `rustc` underlines the exact offending token." }],
        },
        {
          stepTitle: { bn: "ধাপ ৪: `proc_macro2` দিয়ে ইউনিট-টেস্টেবল কোডজেন", en: "Step 4: Keep Core Logic Pure on `proc_macro2::TokenStream`" },
          explain: { bn: "`proc_macro::TokenStream` কেবল কম্পাইলারের ভেতরেই তৈরি হয়; তাই মূল লজিক `proc_macro2::TokenStream -> Result<TokenStream, syn::Error>` ফাংশনে রাখলে সাধারণ `cargo test` চলে!", en: "Isolate macro transformation on `proc_macro2::TokenStream` so you can unit-test expansions with plain `cargo test`." },
          lang: "rust",
          code: `// Pattern:
// pub fn expand(input: proc_macro2::TokenStream)
//     -> syn::Result<proc_macro2::TokenStream> { ... }
//
// #[proc_macro_derive(MyTrait)]
// pub fn my_derive(item: proc_macro::TokenStream) -> proc_macro::TokenStream {
//     expand(item.into()).unwrap_or_else(|e| e.to_compile_error()).into()
// }
fn main() { println!("testable proc_macro2 separation!"); }`,
          output: `testable proc_macro2 separation!`,
          breakdown: [{ bn: "এমনকি `trybuild` ক্রেট দিয়ে কম্পাইল-ফেইল এরর মেসেজের স্ন্যাপশট টেস্টও করা যায়।", en: "Pair with `trybuild` to regression-test compile-fail diagnostics automatically." }],
        },
      ],
      symbolWarning: {
        title: { bn: "Macro লেখার ৪টি গুরুত্বপূর্ণ প্রতীক", en: "4 Crucial Macro Syntax Warnings" },
        items: [
          { symbol: "$( ... ),*", context: { bn: "Repetition", en: "Zero-or-more repeat" }, meaning: { bn: "শূন্য বা ততোধিক আইটেম ধরে; `+` মানে অন্তত একটি লাগবে, `?` মানে ঐচ্ছিক।", en: "`*` = 0+, `+` = 1+, `?` = optional (great for trailing commas)." } },
          { symbol: "$crate::", context: { bn: "ম্যাক্রো পাথ", en: "Crate-root anchor" }, meaning: { bn: "সবসময় ম্যাক্রো ডিফাইন করা ক্রেটের রুট নির্দেশ করে।", en: "Resolves safely to the macro-defining crate from any caller." } },
          { symbol: "stringify!", context: { bn: "বিল্ট-ইন ম্যাক্রো", en: "Built-in macro" }, meaning: { bn: "যেকোনো টোকেনকে কম্পাইল-টাইমে `&'static str`-এ বদলে দেয়।", en: "Turns tokens into a `&'static str` literal at compile time." } },
          { symbol: "proc_macro2", context: { bn: "ক্রেট API", en: "Testable token API" }, meaning: { bn: "ইউনিট টেস্টে কাজ করে, যেখানে `proc_macro` শুধু কম্পাইলারের ভেতর চলে।", en: "Drop-in wrapper enabling unit tests outside compiler expansion." } },
        ],
      },
      expressionInspector: [
        { expr: "$($k:expr => $v:expr),* $(,)?", type: "matcher", value: "map entries", explanation: { bn: "ঐচ্ছিক trailing comma-সহ কী-ভ্যালু জোড়া ম্যাচ করে।", en: "Matches zero or more key=>value pairs with optional trailing comma." } },
        { expr: "$head:tt $(, $tail:tt)*", type: "TT-muncher", value: "head + rest", explanation: { bn: "একবারে একটি টোকেন খেয়ে বাকিটা রিকার্সনে পাঠায়।", en: "Peels one token tree per recursive step." } },
        { expr: "quote! { impl #name {} }", type: "TokenStream", value: "generated AST", explanation: { bn: "`#name` ইনজেক্ট করে Rust টোকেন তৈরি করে।", en: "Interpolates AST nodes directly into generated Rust code." } },
        { expr: "cargo expand", type: "CLI tool", value: "expanded source", explanation: { bn: "ম্যাক্রো এক্সপ্যান্ড হওয়ার পর আসল Rust কোড প্রিন্ট করে।", en: "Shows the exact post-expansion Rust code for debugging." } },
      ],
      traps: [
        {
          title: { bn: "ম্যাক্রোতে `$e:expr` দুবার ব্যবহার করে সাইড-ইফেক্ট ডাবল করা", en: "Evaluating `$e:expr` Twice Causes Double Side Effects" },
          severity: "perf",
          lang: "rust",
          incorrectCode: `macro_rules! double_it {
    ($e:expr) => { $e + $e }; // calls expensive()/side_effect() TWICE!
}`,
          errorOutput: `Logic bug: side-effect executed 2x per macro call`,
          correctCode: `macro_rules! double_it {
    ($e:expr) => {{
        let v = $e;
        v + v
    }};
}`,
          explanation: {
            bn: "ম্যাক্রোর ভেতর `$e` দুবার বসালে এক্সপ্রেশনটি দুবার রান হয়! সবসময় হাইজিনিক `let v = $e;` দিয়ে একবারই ইভ্যালুয়েট করো।",
            en: "Bind `$e` into a hygienic local `let v = $e;` once so expressions with side effects execute exactly once.",
          },
        },
        {
          title: { bn: "Proc macro-তে `unwrap()` করে ভয়াবহ panic এরর দেখানো", en: "Panicking With `unwrap()` Inside a Proc Macro" },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `// let ast: syn::DeriveInput = syn::parse(input).unwrap();`,
          errorOutput: `error: proc-macro derive panicked (loses exact source span!)`,
          correctCode: `// let ast = syn::parse_macro_input!(input as syn::DeriveInput);
// Or return syn::Error::new_spanned(tok, "expected named struct").to_compile_error()`,
          explanation: {
            bn: "`unwrap()` প্যানিক করলে IDE সঠিক লাইন হাইলাইট করতে পারে না; `syn::Error::to_compile_error()` ব্যবহার করলে কলার একদম নির্ভুল এরর পায়।",
            en: "Returning `syn::Error::to_compile_error()` preserves exact source spans for IDE diagnostics.",
          },
        },
        {
          title: { bn: "`#[derive]`-এ জেনেরিক লাইফটাইম/বাউন্ড বাদ দেওয়া", en: "Ignoring Generic Parameters in `#[derive]` Expansions" },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `// quote! { impl MyTrait for #name {} } // fails on struct Foo<'a, T>!`,
          errorOutput: `error[E0107]: missing generics for struct \`Foo\``,
          correctCode: `// let (impl_g, ty_g, where_c) = ast.generics.split_for_impl();
// quote! { impl #impl_g MyTrait for #name #ty_g #where_c {} }`,
          explanation: {
            bn: "`syn::Generics::split_for_impl()` ব্যবহার না করলে লাইফটাইম বা জেনেরিক প্যারামিটারওয়ালা যেকোনো স্ট্রাক্টে তোমার derive ফেইল করবে!",
            en: "Always call `ast.generics.split_for_impl()` so derived impls work on generic and lifetime-parameterized types.",
          },
        },
      ],
      advancedDive: {
        heading: { bn: "পাবলিক ম্যাক্রো লাইব্রেরি: `cargo expand`, `trybuild` ও ডায়াগনস্টিক স্প্যান", en: "Shipping Production Macros: `cargo expand` & `trybuild`" },
        intro: { bn: "কীভাবে `serde` বা `clap`-মানের ম্যাক্রো তৈরি ও মেইনটেইন করা হয়।", en: "Practices behind battle-tested crates like `serde`, `thiserror`, and `clap`." },
        blocks: [
          {
            title: { bn: "Span সংরক্ষণ ও পরিষ্কার এরর মেসেজ", en: "Span Preservation & `#[macro_export]`" },
            body: { bn: "`macro_rules!`-কে অন্য ক্রেটে পাঠাতে `#[macro_export]` দাও এবং সব অভ্যন্তরীণ পাথে `$crate::` বসাও। `proc_macro`-তে `syn::Error::new_spanned` দিয়ে কলারকে সরাসরি ভুল ফিল্ডে নিয়ে যাও।", en: "Export declarative macros with `#[macro_export]` and `$crate::`, and anchor proc-macro errors to exact spans." },
          },
          {
            title: { bn: "কম্পাইল-টাইম ওজন কমানো", en: "Controlling Proc-Macro Compile Cost" },
            body: { bn: "`syn`-এর ডিফল্ট ফিচার ছোট রাখো (`features = [\"derive\", \"parsing\"]`) — অপ্রয়োজনীয় `full` ফিচার না নিলে বিল্ড টাইম উল্লেখযোগ্য কমে!", en: "Keep `syn` features minimal (only enable `full` when parsing arbitrary function bodies) to speed up downstream builds." },
          },
        ],
        checklist: [
          { bn: "ম্যাক্রোতে `$e` কি হাইজিনিক `let` দিয়ে ঠিক একবারই ইভ্যালুয়েট হয়েছে?", en: "Is every `$e:expr` bound once to avoid double side effects?" },
          { bn: "পাবলিক ম্যাক্রোর সব অভ্যন্তরীণ পাথে `$crate::` বা `::std::` আছে?", en: "Are helper paths qualified with `$crate::` or `::std::`?" },
          { bn: "Proc macro-তে `generics.split_for_impl()` ও `syn::Error` ব্যবহার করেছো?", en: "Does your proc macro handle generics and emit spanned `syn::Error`s?" },
          { bn: "সম্ভব হলে `macro_rules!` বা সাধারণ ফাংশন/জেনেরিকস দিয়ে করা যায় কি না যাচাই করেছো?", en: "Could plain generics or traits replace this macro cleanly?" },
        ],
      },
      practicePrompt: {
        title: { bn: "চ্যালেঞ্জ: `assert_between!` ডিক্লারেটিভ ম্যাক্রো লেখো", en: "Challenge: Write a Hygienic `assert_between!(val, lo, hi)` Macro" },
        prompt: {
          bn: "একটি `macro_rules! assert_between` লেখো যা তিনটি `expr` নেবে, প্রতিটি ঠিক একবার করে ইভ্যালুয়েট করবে, এবং `lo <= val && val <= hi` না হলে স্পষ্ট মেসেজসহ `panic!` করবে।",
          en: "Implement `assert_between!(val, lo, hi)` evaluating each argument exactly once in a hygienic block and panicking with a clear range message if out of bounds.",
        },
        hint: {
          bn: "ব্লকের ভেতর `let (v, lo, hi) = ($val, $lo, $hi);` লিখে `assert!` কল করো।",
          en: "Bind `let (v, lo, hi) = ($val, $lo, $hi);` once, then assert `v >= lo && v <= hi`.",
        },
        lang: "rust",
        sampleSolution: `macro_rules! assert_between {
    ($val:expr, $lo:expr, $hi:expr $(,)?) => {{
        let v = $val;
        let lo = $lo;
        let hi = $hi;
        assert!(
            v >= lo && v <= hi,
            "assertion failed: {v} not in [{lo}..={hi}]"
        );
    }};
}

fn main() {
    assert_between!(42, 0, 100);
    println!("range check passed!");
}`,
      },
      nextBridge: {
        text: {
          bn: "Rust ট্র্যাকের গ্র্যান্ড ফিনালে! শেষ লেসনে চলো দেখি **Rust 2024 C/Rust FFI (`#[unsafe(no_mangle)]`)**, বেয়ার-মেটাল **`#![no_std]`**, এবং **The Rust Performance Book**-এর প্রোফাইলিং ও রিলিজ অপটিমাইজেশন ওয়ার্কফ্লো!",
          en: "Grand finale of the Rust track! Master **Rust 2024 bidirectional C/Rust FFI (`#[unsafe(no_mangle)]`)**, bare-metal **`#![no_std]`**, and **The Rust Performance Book** benchmarking, profiling, and release tuning workflow!",
        },
        nextSlug: "rust-ffi-nostd-perf",
        nextTitle: {
          bn: "C/Rust FFI (Rust 2024), `#![no_std]` ও Performance Book",
          en: "C/Rust FFI (Rust 2024), `#![no_std]` & Performance Book",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 77: Bidirectional C/Rust FFI (Rust 2024), #![no_std] & Performance Book
  // =========================================================================
  {
    slug: "rust-ffi-nostd-perf",
    stageId: 1,
    order: 77,
    rustCurriculumTier: 4,
    codeMode: "rust-only",
    title: {
      bn: "C/Rust FFI (Rust 2024 `#[unsafe(no_mangle)]`), `#![no_std]` ও Performance Book",
      en: "C/Rust FFI (Rust 2024 `#[unsafe(no_mangle)]`), `#![no_std]` & Performance Book",
    },
    shortTitle: {
      bn: "FFI, no_std & Perf Book",
      en: "FFI, no_std & Perf Book",
    },
    summary: {
      bn: "Rust 2024-এ বাধ্যতামূলক `#[unsafe(no_mangle)] pub extern \"C\"`, `CStr`/`CString`, প্যানিক-বিরোধী `catch_unwind`, `bindgen`/`cbindgen`, বেয়ার-মেটাল `#![no_std]` (`core` + `alloc` + `#[panic_handler]`), এবং Performance Book (`criterion`, `divan`, `hyperfine`, `cargo flamegraph`, `dhat-rs`, `lto = \"fat\"`, `codegen-units = 1`, `target-cpu=native`) শেখো।",
      en: "Master Rust 2024 bidirectional C/Rust FFI (`#[unsafe(no_mangle)] pub extern \"C\"`, `CStr`/`CString`, `catch_unwind`, `bindgen`/`cbindgen`), bare-metal `#![no_std]` (`core`, `alloc`, `#[panic_handler]`), and the Rust Performance Book workflow (`criterion`, `divan`, `hyperfine`, `cargo flamegraph`, `perf`, `samply`, `dhat-rs`, `heaptrack`, `lto = \"fat\"`, `codegen-units = 1`, `target-cpu=native`).",
    },
    readMinutes: 25,
    difficulty: "Advanced",
    prerequisites: ["rust-macros-declarative-proc", "c-abi-calling-conventions-ffi"],
    whyItMatters: {
      bn: "বাস্তব বিশ্বে Rust একা বেঁচে থাকে না — Linux কার্নেল, Python (PyO3), Node.js, C/C++ ইঞ্জিন ও মাইক্রোকন্ট্রোলারের সাথে **C ABI দিয়ে** কথা বলে, আর প্রোডাকশনে ল্যাটেন্সি ও মেমোরি বাজেট বাঁচাতে **পরিমাপ-নির্ভর প্রোফাইলিং** লাগে। এই একটি লেসনই তোমাকে C, Rust ও C#-কে একসাথে মিলিয়ে ভাবতে শেখানো Top 1% Systems Architect-এ রূপান্তর করবে।",
      en: "Production Rust constantly interfaces with C libraries, Python/Node native modules, kernels, and bare-metal MCUs over the **C ABI**, and hits aggressive latency targets through **measurement-driven profiling**. This capstone lesson connects Rust 2024 FFI, `#![no_std]`, and the Rust Performance Book into a complete Top-1% systems engineering toolkit.",
    },
    mentalModel: {
      heading: {
        bn: "FFI সীমানা মানে শূন্য অনুমান, `#![no_std]` মানে শুধু `core`, আর Performance মানে 'মাপো, তারপর অপটিমাইজ করো'",
        en: "Zero Trust at FFI Borders, Minimal `core` Under `#![no_std]`, and Measure Before Optimizing",
      },
      paragraphs: [
        {
          bn: "**Rust 2024 Edition-এ বড় পরিবর্তন!** প্রতীক ম্যাংলিং বন্ধ করা লিংকারের সাথে সংঘর্ষ ও UB ঘটাতে পারে বলে এখন **`#[unsafe(no_mangle)]`**, **`#[unsafe(export_name = \"...\")]`**, এবং **`#[unsafe(link_section = \"...\")]`** লেখা **বাধ্যতামূলক** (পুরোনো `#[no_mangle]` কম্পাইল এরর দেয়!)। এছাড়া `extern \"C\"` ব্লকও `unsafe extern \"C\" { ... }` লিখতে হয়। C থেকে Rust-এ প্যানিক unwind হওয়া সরাসরি **Undefined Behavior** — তাই প্রতিটি FFI এন্ট্রি পয়েন্টে `std::panic::catch_unwind` ব্যবহার করো, স্ট্রিংয়ের জন্য `CStr`/`CString` ব্যবহার করো, এবং হেডার অটো-জেনারেট করতে **`bindgen`** (C → Rust) ও **`cbindgen`** (Rust → C) চালাও।",
          en: "**Rust 2024 breaking safety upgrade!** Linker attributes can collide symbols and trigger silent UB, so **`#[unsafe(no_mangle)]`**, **`#[unsafe(export_name = \"...\")]`**, and **`#[unsafe(link_section = \"...\")]`** are now **mandatory** (plain `#[no_mangle]` is a compile error!). Foreign blocks must also be written `unsafe extern \"C\" { ... }`. Unwinding a Rust panic across `extern \"C\"` is instant **UB**—wrap exported entry points in `catch_unwind`, validate pointers and `CStr`/`CString`, and automate bindings with **`bindgen`** (C → Rust) and **`cbindgen`** (Rust → C).",
        },
        {
          bn: "এমবেডেড, কার্নেল ও WebAssembly পরিবেশে অপারেটিং সিস্টেম থাকে না — তাই ক্রেটের মাথায় **`#![no_std]`** লেখা হয়। এতে `std` বাদ পড়ে, থাকে শুধু **`core`** (জিরো অ্যালোকেশন প্রিমিটিভ, `Option`, `Result`, ইটারেটর); হিপ অ্যালোকেটর থাকলে ঐচ্ছিকভাবে **`extern crate alloc;`** (`Vec`, `Box`, `String`) যোগ করা যায়। OS না থাকায় তোমাকে নিজের একটি **`#[panic_handler] fn panic(_info: &PanicInfo) -> ! { loop {} }`** লিখতে হয়।",
          en: "In microcontrollers, OS kernels, bootloaders, and minimal WASM, there is no operating system. Adding **`#![no_std]`** removes `std` and leaves **`core`** (zero-allocation primitives and iterators); if a heap allocator is registered, **`extern crate alloc;`** brings back `Vec`, `Box`, and `String`. Every `#![no_std]` binary provides its own **`#[panic_handler] fn panic(_info: &PanicInfo) -> !`**.",
        },
        {
          bn: "**The Rust Performance Book** ওয়ার্কফ্লো: অন্ধভাবে কোড জটিল কোরো না! (১) **Benchmark** করো **`criterion`**, **`divan`** (মাইক্রোবেঞ্চ), অথবা **`hyperfine`** (CLI এন্ড-টু-এন্ড) দিয়ে; (২) **CPU প্রোফাইল** করো **`cargo flamegraph`**, **`perf`**, বা **`samply`** দিয়ে; (৩) **Heap allocation প্রোফাইল** করো **`DHAT` (`dhat-rs`)** বা **`heaptrack`** দিয়ে; এবং শেষে `Cargo.toml`-এর `[profile.release]`-এ **`lto = \"fat\"`**, **`codegen-units = 1`** এবং CPU-নির্দিষ্ট **`RUSTFLAGS=\"-C target-cpu=native\"`** টিউন করো!",
          en: "Follow **The Rust Performance Book** workflow: (1) **benchmark** with **`criterion`**, **`divan`**, or **`hyperfine`** (CLI); (2) **profile CPU** with **`cargo flamegraph`**, **`perf`**, or **`samply`**; (3) **profile heap allocations** with **`DHAT` (`dhat-rs`)** or **`heaptrack`**; and (4) tune `[profile.release]` with **`lto = \"fat\"`**, **`codegen-units = 1`**, and **`RUSTFLAGS=\"-C target-cpu=native\"`**—measuring after every single change!",
        },
      ],
      analogy: {
        bn: "FFI সীমানা হলো আন্তর্জাতিক বিমানবন্দরের ইমিগ্রেশন চেক: পাসপোর্ট (`null` চেক), ভিসা (`#[repr(C)]`), এবং কাস্টমস (`catch_unwind` + `CStr`) — একটা বাদ দিলেই বড় বিপর্যয়! আর Performance Book হলো ডাক্তারি চেকআপ: এক্স-রে (`flamegraph`/`dhat-rs`) ছাড়া কখনোই অপারেশন কোরো না!",
        en: "An FFI boundary is an international customs gate: validate every pointer, freeze layouts with `#[repr(C)]`, catch panics before unwinding out, and sanitize NUL-terminated strings. And performance tuning is medicine: never operate without imaging (`flamegraph`, `dhat-rs`, `criterion`).",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে অনুমান করো: `rustc --edition 2024` দিয়ে `#[no_mangle] pub extern \"C\" fn add_one(x: i32) -> i32 { x + 1 }` কম্পাইল করলে কী ঘটবে?",
        en: "Predict first: what happens when you compile `#[no_mangle] pub extern \"C\" fn add_one(x: i32) -> i32 { x + 1 }` under `rustc --edition 2024`?",
      },
      answer: {
        bn: "কম্পাইল এরর! **`error: unsafe attribute used without unsafe`** — Rust 2024 এডিশন সাহায্য করে লিখতে বলে **`#[unsafe(no_mangle)]`** (একই নিয়ম `export_name` ও `link_section`-এও)।",
        en: "Compile error! **`error: unsafe attribute used without unsafe`** — Rust 2024 requires **`#[unsafe(no_mangle)]`** (and likewise `#[unsafe(export_name = ...)]` and `#[unsafe(link_section = ...)]`).",
      },
    },
    visualizerId: "system-thinking",
    visualizerIntro: {
      bn: "নিচের সিস্টেম-থিঙ্কিং ডায়াগ্রামে পুরো স্ট্যাকটাকে একসাথে দেখো: বেয়ার-মেটাল `#![no_std]`, C ABI FFI বাউন্ডারি, আর পরিমাপ-ভিত্তিক পারফরম্যান্স ফিডব্যাক লুপ কীভাবে প্রোডাকশন আর্কিটেকচারে যুক্ত হয়।",
      en: "Zoom out to the full systems stack below: `#![no_std]` bare-metal targets, strict C ABI boundaries, and the continuous benchmark-profile-tune feedback loop.",
    },
    codeExample: {
      title: {
        bn: "Rust 2024 Safe C ABI এক্সপোর্ট (`#[unsafe(no_mangle)]`, `CStr`/`CString`, `catch_unwind`)",
        en: "Rust 2024 C ABI Export (`#[unsafe(no_mangle)]`, `CStr`/`CString`, `catch_unwind`)",
      },
      description: {
        bn: "`#[repr(C)]` স্ট্রাক্ট, Rust 2024 `#[unsafe(no_mangle)] pub extern \"C\"`, নাল-পয়েন্টার গার্ড, `catch_unwind` প্যানিক-প্রতিরোধ, এবং `CStr`/`CString` ব্যবহার করে সম্পূর্ণ নিরাপদ FFI সীমানা।",
        en: "A runnable Rust 2024 program demonstrating `#[repr(C)]` ABI structs, mandatory `#[unsafe(no_mangle)] pub extern \"C\"`, null guards, `catch_unwind` panic fences, and safe `CStr`/`CString` conversion.",
      },
      c: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
#include <stdio.h>
int main(void) {
    printf("Open the Rust tab for the full runnable Rust 2024 example.\\n");
    return 0;
}`,
        note: { bn: "এই লেসনটি Rust-কেন্দ্রিক (`rust-only` মোডে C ট্যাব লুকানো থাকে)।", en: "This lesson is Rust-focused (hidden under `rust-only` mode)." },
        runCmd: "gcc note.c -o note && ./note",
      },
      rust: {
        code: `use std::ffi::{CStr, CString};
use std::os::raw::c_char;
use std::panic::{AssertUnwindSafe, catch_unwind};

#[repr(C)]
#[derive(Debug, Clone, Copy)]
pub struct Pair {
    pub a: i32,
    pub b: i32,
}

// Rust 2024 REQUIRES #[unsafe(no_mangle)]!
#[unsafe(no_mangle)]
pub extern "C" fn rust_sum_pair(p: Pair) -> i32 {
    catch_unwind(AssertUnwindSafe(|| p.a.wrapping_add(p.b))).unwrap_or(-1)
}

#[unsafe(no_mangle)]
pub extern "C" fn rust_greeting_len(ptr: *const c_char) -> isize {
    if ptr.is_null() {
        return -1;
    }
    catch_unwind(AssertUnwindSafe(|| {
        // SAFETY: caller guarantees \`ptr\` is a valid NUL-terminated C string.
        let cstr = unsafe { CStr::from_ptr(ptr) };
        cstr.to_bytes().len() as isize
    }))
    .unwrap_or(-1)
}

fn main() {
    let p = Pair { a: 19, b: 23 };
    println!("rust_sum_pair = {}", rust_sum_pair(p));

    let owned = CString::new("Rust-2024-FFI").expect("no interior NUL");
    println!("rust_greeting_len = {}", rust_greeting_len(owned.as_ptr()));
    println!("null_guard = {}", rust_greeting_len(std::ptr::null()));
}`,
        note: {
          bn: "`rustc --edition 2024` আউটপুট: `rust_sum_pair = 42`, `rust_greeting_len = 13`, `null_guard = -1`। `cbindgen` দিয়ে এর জন্য অটোমেটিক `.h` হেডার জেনারেট করা যায়!",
          en: "Outputs `rust_sum_pair = 42`, `rust_greeting_len = 13`, `null_guard = -1`. Generate matching C headers automatically with `cbindgen`.",
        },
        runCmd: "rustc --edition 2024 main.rs -o app && ./app",
      },
      csharp: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
Console.WriteLine("Open the Rust tab for the full runnable Rust 2024 example.");`,
        note: { bn: "এই লেসনটি Rust-কেন্দ্রিক (`rust-only` মোডে C# ট্যাব লুকানো থাকে)।", en: "This lesson is Rust-focused (hidden under `rust-only` mode)." },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "Rust 2024-এ `#[unsafe(no_mangle)]` / `#[unsafe(export_name)]` / `#[unsafe(link_section)]` বাধ্যতামূলক", en: "Rust 2024 mandates `#[unsafe(...)]` linker attributes" },
        detail: {
          bn: "লিংকার সিম্বল কলিশন UB ঘটাতে পারে বলে Rust 2024 এডিশনে এই অ্যাট্রিবিউটগুলো এবং `unsafe extern \"C\"` ব্লককে সুস্পষ্টভাবে `unsafe` চিহ্নিত করতে হয়।",
          en: "Explicit `unsafe(...)` marks symbol-exporting and section attributes auditable alongside `unsafe extern \"C\"` blocks.",
        },
      },
      {
        title: { bn: "FFI সীমানায় `catch_unwind` + নাল চেক + `CStr`/`CString`", en: "Fence FFI boundaries with `catch_unwind`, null checks & `CStr`" },
        detail: {
          bn: "C ABI পার করে Rust প্যানিক unwind হওয়া সরাসরি UB; হেডার জেনারেট করতে `bindgen` ও `cbindgen` ব্যবহার করো।",
          en: "Panics crossing `extern \"C\"` are UB; automate bindings with `bindgen` (C → Rust) and `cbindgen` (Rust → C).",
        },
      },
      {
        title: { bn: "`#![no_std]` = শুধু `core` (+ ঐচ্ছিক `alloc`) ও নিজস্ব `#[panic_handler]`", en: "`#![no_std]` ships with `core`, optional `alloc`, and `#[panic_handler]`" },
        detail: {
          bn: "মাইক্রোকন্ট্রোলার, বুটলোডার ও OS কার্নেলের মতো OS-বিহীন জায়গায় Rust পূর্ণ শক্তি নিয়ে চলে।",
          en: "Full Rust type safety and zero-cost abstractions on MCUs, kernels, and WASM without an operating system.",
        },
      },
      {
        title: { bn: "Performance Book: মাপো → প্রোফাইল → রিলিজ টিউনিং", en: "Perf Book loop: benchmark → profile → release tune" },
        detail: {
          bn: "`criterion`/`divan`/`hyperfine` + `cargo flamegraph`/`perf`/`samply` + `dhat-rs`/`heaptrack`, তারপর `lto = \"fat\"`, `codegen-units = 1`, `target-cpu=native`।",
          en: "Combine statistical benchmarks, CPU flamegraphs, and heap profilers before dialing in fat LTO, single CGU, and native CPU flags.",
        },
      },
    ],
    // Clean 4-row C / Rust / C# Top-1% Systems comparison table
    tradeoffs: [
      {
        label: { bn: "মেমোরি সেফটি ও UB নিয়ন্ত্রণ", en: "Memory Safety & UB Control" },
        c: { bn: "সম্পূর্ণ ম্যানুয়াল; CI-তে ASan/UBSan/TSan/Valgrind অপরিহার্য", en: "Manual; relies on CI ASan/UBSan/TSan/Valgrind" },
        rust: { bn: "কম্পাইল-টাইম borrow check; `unsafe` সীমিত ও Miri-যাচাইকৃত", en: "Compile-time borrow check; tiny `unsafe` + Miri" },
        csharp: { bn: "GC + বাউন্ডস চেক; শুধু অপশনাল `unsafe`/`Span` অংশে ম্যানুয়াল", en: "GC + bounds checks; opt-in `unsafe`/`Span<T>`" },
      },
      {
        label: { bn: "C ABI ও FFI ইন্টিগ্রেশন", en: "C ABI & FFI Integration" },
        c: { bn: "নেটিভ C ABI — কোনো মার্শালিং ওভারহেড নেই", en: "Native C ABI baseline — zero marshaling cost" },
        rust: { bn: "`#[unsafe(no_mangle)] pub extern \"C\"`, `#[repr(C)]`, `bindgen`/`cbindgen` (জিরো ওভারহেড)", en: "`#[unsafe(no_mangle)] extern \"C\"`, `#[repr(C)]`, `bindgen`/`cbindgen`" },
        csharp: { bn: "`[LibraryImport]` / P/Invoke (ম্যানেজড-টু-নেটিভ ট্রানজিশন কস্ট ও পিনিং)", en: "`[LibraryImport]` / P/Invoke (transition & pinning overhead)" },
      },
      {
        label: { bn: "বেয়ার-মেটাল ও এমবেডেড (`no_std`)", en: "Bare-Metal & Kernel Targets" },
        c: { bn: "ঐতিহাসিক মানদণ্ড; ফ্রি-স্ট্যান্ডিং (`-ffreestanding`)", en: "Historical standard via `-ffreestanding`" },
        rust: { bn: "`#![no_std]` (`core` + ঐচ্ছিক `alloc` + `#[panic_handler]`)", en: "`#![no_std]` (`core` + optional `alloc` + `#[panic_handler]`)" },
        csharp: { bn: "Native AOT দিয়ে সীমিত; OS/রানটাইম ছাড়া কার্নেলে অনুপযুক্ত", en: "Native AOT shrinks footprint; unsuitable for OS kernels" },
      },
      {
        label: { bn: "পারফরম্যান্স ও প্রোফাইলিং টুলিং", en: "Performance & Profiling Stack" },
        c: { bn: "`-O3 -flto -march=native`, `perf`, `hyperfine`, Cachegrind", en: "`-O3 -flto -march=native`, `perf`, `hyperfine`, Cachegrind" },
        rust: { bn: "`criterion`/`divan`, `cargo flamegraph`/`samply`, `dhat-rs`, `lto = \"fat\"`, `codegen-units = 1`, `target-cpu=native`", en: "`criterion`/`divan`, `cargo flamegraph`/`samply`, `dhat-rs`, `lto = \"fat\"`, `codegen-units = 1`, `target-cpu=native`" },
        csharp: { bn: "`BenchmarkDotNet`, `dotnet-trace`/`PerfView`, ReadyToRun/PGO", en: "`BenchmarkDotNet`, `dotnet-trace`/`PerfView`, Dynamic PGO" },
      },
    ],
    quiz: [
      {
        id: "rs-t4-l6-q1",
        question: {
          bn: "Rust 2024 এডিশনে C থেকে কল করার জন্য একটি Rust ফাংশন এক্সপোর্ট করতে কোন অ্যাট্রিবিউট সিনট্যাক্সটি বাধ্যতামূলক?",
          en: "Which attribute syntax is **mandatory** in Rust 2024 edition when exporting an unmangled symbol for C callers?",
        },
        options: [
          { bn: "`#[no_mangle]`", en: "`#[no_mangle]`" },
          { bn: "`#[unsafe(no_mangle)]`", en: "`#[unsafe(no_mangle)]`" },
          { bn: "`#[extern_c]`", en: "`#[extern_c]`" },
          { bn: "`#[repr(C)]`", en: "`#[repr(C)]`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Rust 2024 থেকে `#[unsafe(no_mangle)]`, `#[unsafe(export_name = ...)]`, ও `#[unsafe(link_section = ...)]` বাধ্যতামূলক — কারণ লিংকার সিম্বল সংঘর্ষ UB তৈরি করতে পারে।",
          en: "Rust 2024 requires wrapping linker-facing attributes in `unsafe(...)` to flag potential symbol collisions explicitly.",
        },
      },
      {
        id: "rs-t4-l6-q2",
        question: {
          bn: "একটি `pub extern \"C\"` ফাংশনের ভেতর থেকে Rust `panic!` যদি C কড পর্যন্ত unwind হয়ে যায়, তবে কী ঘটবে?",
          en: "What happens if a Rust `panic!` unwinds directly across an `extern \"C\"` FFI boundary into C code?",
        },
        options: [
          { bn: "C সেটি `try/catch` দিয়ে ধরে ফেলবে", en: "C catches it with `try/catch`" },
          { bn: "এটি সরাসরি **Undefined Behavior**! তাই FFI এন্ট্রি পয়েন্টে `catch_unwind` দিয়ে প্যানিক আটকে এরর কোড ফেরত পাঠাতে হয়", en: "It is immediate **Undefined Behavior**; wrap FFI boundaries in `catch_unwind` and return an error code" },
          { bn: "Rust স্বয়ংক্রিয়ভাবে `NULL` রিটার্ন করে", en: "Rust automatically converts it into `NULL`" },
          { bn: "এটি নিরাপদে একটি ওয়ার্নিং লগ করে চলতে থাকে", en: "It logs a warning and continues safely" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "অন্য ভাষার ABI ফ্রেমে unwinding UB; তাই `std::panic::catch_unwind` ব্যবহার করে এরর কোড রিটার্ন করো (অথবা `panic = \"abort\"` সেট করো)।",
          en: "Unwinding across `extern \"C\"` is UB unless caught via `catch_unwind` (or aborted with `panic = \"abort\"`).",
        },
      },
      {
        id: "rs-t4-l6-q3",
        question: {
          bn: "একটি বেয়ার-মেটাল **`#![no_std]`** Rust বাইনারি কম্পাইল করতে নিচের কোনটি থাকা আবশ্যক?",
          en: "Which item must every standalone **`#![no_std]`** Rust binary provide?",
        },
        options: [
          { bn: "`#[tokio::main]`", en: "`#[tokio::main]`" },
          { bn: "একটি `#[panic_handler]` ফাংশন (যা `-> !` রিটার্ন করে)", en: "A `#[panic_handler]` function returning `!`" },
          { bn: "`std::net::TcpListener`", en: "`std::net::TcpListener`" },
          { bn: "`println!` ম্যাক্রো", en: "The `println!` macro" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "OS ও `std` না থাকায় প্যানিক হলে কী করতে হবে (যেমন লুপে থেমে যাওয়া বা রিসেট করা) তা `#[panic_handler]` দিয়ে নির্ধারণ করতে হয়।",
          en: "Without `std`, Rust needs an explicit `#[panic_handler]` defining how fatal panics halt or reset the hardware.",
        },
      },
      {
        id: "rs-t4-l6-q4",
        question: {
          bn: "The Rust Performance Book অনুযায়ী হিপ অ্যালোকেশনের সংখ্যা ও হট-স্পট বের করতে কোন টুলটি সবচেয়ে কার্যকর?",
          en: "Which profiler recommended by The Rust Performance Book pinpoints exact heap allocation counts and call stacks?",
        },
        options: [
          { bn: "`cargo fmt`", en: "`cargo fmt`" },
          { bn: "`DHAT` (`dhat-rs`) অথবা `heaptrack`", en: "`DHAT` (`dhat-rs`) or `heaptrack`" },
          { bn: "`bindgen`", en: "`bindgen`" },
          { bn: "`rustdoc`", en: "`rustdoc`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "CPU হটস্পটের জন্য `cargo flamegraph`/`perf`/`samply`, বেঞ্চমার্কের জন্য `criterion`/`divan`/`hyperfine`, আর হিপ অ্যালোকেশন প্রোফাইলিংয়ে `dhat-rs` ও `heaptrack` ব্যবহৃত হয়।",
          en: "`dhat-rs` and `heaptrack` track allocation counts, peak heap usage, and allocating backtraces, complementing CPU flamegraphs.",
        },
      },
      {
        id: "rs-t4-l6-q5",
        question: {
          bn: "সর্বোচ্চ রিলিজ বাইনারি পারফরম্যান্সের জন্য `Cargo.toml`-এর `[profile.release]`-এ কোন কম্বিনেশনটি সবচেয়ে জনপ্রিয় (Rust Performance Book)?",
          en: "Which `[profile.release]` combination from The Rust Performance Book maximizes cross-crate inlining and runtime speed?",
        },
        options: [
          { bn: "`opt-level = 0`, `debug = true`", en: "`opt-level = 0`, `debug = true`" },
          { bn: "`lto = \"fat\"`, `codegen-units = 1` (+ `RUSTFLAGS=\"-C target-cpu=native\"`)", en: "`lto = \"fat\"`, `codegen-units = 1` (plus `RUSTFLAGS=\"-C target-cpu=native\"`)" },
          { bn: "`incremental = true`, `codegen-units = 256`", en: "`incremental = true`, `codegen-units = 256`" },
          { bn: "`lto = false`, `overflow-checks = true`", en: "`lto = false`, `overflow-checks = true`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`lto = \"fat\"` সব ক্রেটের মধ্যে ইনলাইনিং চালু করে, `codegen-units = 1` LLVM-কে পুরো ক্রেট একসাথে অপটিমাইজ করতে দেয়, আর `target-cpu=native` বর্তমান CPU-র SIMD নির্দেশ (যেমন AVX2) কাজে লাগায়।",
          en: "Fat LTO unlocks cross-crate optimizations, a single codegen unit eliminates partition boundaries, and `target-cpu=native` unlocks host SIMD instructions.",
        },
      },
    ],
    furtherReading: [
      {
        title: "The Rust 2024 Edition Guide — Unsafe Attributes",
        author: "The Rust Project Developers",
        section: { bn: "#[unsafe(no_mangle)], export_name & link_section", en: "#[unsafe(no_mangle)], export_name & link_section" },
        isFree: true,
        url: "https://doc.rust-lang.org/edition-guide/rust-2024/unsafe-attributes.html",
      },
      {
        title: "The Rustonomicon — Foreign Function Interface (FFI)",
        author: "The Rust Project Developers",
        section: { bn: "Calling C, C ABI callbacks & panic safety", en: "Calling C, C ABI callbacks & panic safety" },
        isFree: true,
        url: "https://doc.rust-lang.org/nomicon/ffi.html",
      },
      {
        title: "The Rust Performance Book",
        author: "Nicholas Nethercote",
        section: { bn: "Benchmarking, profiling, DHAT & release build tuning", en: "Benchmarking, profiling, DHAT & release build tuning" },
        isFree: true,
        url: "https://nnethercote.github.io/perf-book/",
      },
      {
        title: "The Embedded Rust Book — #![no_std]",
        author: "Embedded Rust Working Group",
        section: { bn: "core, alloc & #[panic_handler] on bare-metal targets", en: "core, alloc & #[panic_handler] on bare-metal targets" },
        isFree: true,
        url: "https://docs.rust-embedded.org/book/intro/no-std.html",
      },
    ],
    deepChapter: {
      primer: {
        title: { bn: "FFI, `#![no_std]` ও Performance Book-এর ৫টি মূল পরিভাষা", en: "5 Core Terms Behind FFI, `no_std` & Perf Tuning" },
        intro: { bn: "টপ-১% Rust সিস্টেম ইঞ্জিনিয়ারের প্রতিদিনের টুলকিটের ৫টি স্তম্ভ।", en: "Five pillars uniting interop, bare-metal Rust, and peak performance." },
        terms: [
          { term: "#[unsafe(no_mangle)]", meaning: { bn: "Rust 2024-এ বাধ্যতামূলক অ্যাট্রিবিউট যাতে C লিংকার ফাংশনের আসল নাম খুঁজে পায়।", en: "Mandatory Rust 2024 attribute preserving exact symbol names for linkers." } },
          { term: "CStr / CString", meaning: { bn: "NUL-terminated C স্ট্রিংয়ের borrowed (`&CStr`) ও owned (`CString`) নিরাপদ র‍্যাপার।", en: "Borrowed and owned safe wrappers for NUL-terminated C strings." } },
          { term: "#![no_std]", meaning: { bn: "OS-নির্ভর `std` বাদ দিয়ে শুধু `core` (+ ঐচ্ছিক `alloc`) ব্যবহার করা।", en: "Crate attribute dropping OS `std` in favor of `core` and optional `alloc`." } },
          { term: "bindgen / cbindgen", meaning: { bn: "C হেডার → Rust (`bindgen`) এবং Rust → C হেডার (`cbindgen`) অটো-জেনারেটর।", en: "Automated bidirectional header/binding generators between C and Rust." } },
          { term: "DHAT / Flamegraph", meaning: { bn: "হিপ অ্যালোকেশন (`dhat-rs`, `heaptrack`) ও CPU হটস্পট (`cargo flamegraph`, `perf`, `samply`) প্রোফাইলার।", en: "Heap (`dhat-rs`, `heaptrack`) and CPU (`cargo flamegraph`, `perf`, `samply`) profilers." } },
        ],
      },
      naiveExample: {
        heading: { bn: "ভুল পদ্ধতি: Rust 2024-এ পুরোনো `#[no_mangle]` লেখা", en: "Anti-Pattern: Using Outdated Unwrapped `#[no_mangle]` in Rust 2024" },
        intro: { bn: "পুরোনো টিউটোরিয়াল থেকে `#[no_mangle]` কপি করলে Rust 2024 এডিশনে সাথে সাথেই কম্পাইলেশন আটকে যায়!", en: "Copying legacy `#[no_mangle]` from older blog posts fails immediately under Rust 2024." },
        lang: "rust",
        code: `#[no_mangle]
pub extern "C" fn add_one(x: i32) -> i32 { x + 1 }
fn main() {}`,
        output: `error: unsafe attribute used without unsafe
 --> main.rs:1:3
  |
1 | #[no_mangle]
  |   ^^^^^^^^^ usage of unsafe attribute
  |
help: wrap the attribute in \`unsafe(...)\`
  |
1 | #[unsafe(no_mangle)]
  |   +++++++         +`,
        whyItFailed: [
          { bn: "ম্যাংলিং বন্ধ করলে অন্য ক্রেটের একই নামের ফাংশনের সাথে লিংকার কলিশন হয়ে নীরব UB হতে পারে।", en: "Unmangled names can silently collide across crates or override libc symbols." },
          { bn: "Rust 2024 তাই `no_mangle`, `export_name`, ও `link_section`-এ `unsafe(...)` বাধ্যতামূলক করেছে।", en: "Rust 2024 requires `#[unsafe(no_mangle)]`, `#[unsafe(export_name = ...)]`, and `#[unsafe(link_section = ...)]`." },
          { bn: "পাশাপাশি `extern \"C\" { ... }` ইমপোর্ট ব্লকেও এখন `unsafe extern \"C\" { ... }` লিখতে হয়।", en: "External C declarations also require `unsafe extern \"C\" { ... }` in Rust 2024." },
        ],
      },
      microSteps: [
        {
          stepTitle: { bn: "ধাপ ১: `CStr` ও `CString` দিয়ে নিরাপদ স্ট্রিং কনভার্সন", en: "Step 1: Safe NUL-Terminated Strings via `CStr` & `CString`" },
          explain: { bn: "ভেতরে NUL বাইট (`'\\0'`) থাকলে `CString::new` নিরাপদে `Err` দেয়; C থেকে পাওয়া পয়েন্টারে আগে `is_null()` চেক করো।", en: "`CString::new` rejects interior NUL bytes (`'\\0'`); always null-check incoming pointers before `CStr::from_ptr`." },
          lang: "rust",
          code: `use std::ffi::{CStr, CString};
fn main() {
    let bad = CString::new("a\\0b");
    println!("interior NUL rejected? {}", bad.is_err());

    let ok = CString::new("hello-ffi").unwrap();
    let borrowed = unsafe { CStr::from_ptr(ok.as_ptr()) };
    println!("utf8={:?}", borrowed.to_str());
}`,
          output: `interior NUL rejected? true
utf8=Ok("hello-ffi")`,
          breakdown: [{ bn: "`borrowed.to_str()` কোনো কপি না করেই UTF-8 ভ্যালিডেশন করে `&str` দেয়।", en: "`CStr::to_str()` validates UTF-8 in place with zero allocation." }],
        },
        {
          stepTitle: { bn: "ধাপ ২: `unsafe extern \"C\"` দিয়ে C ফাংশন কল (Rust 2024)", en: "Step 2: Declaring Foreign C Functions in Rust 2024" },
          explain: { bn: "Rust 2024-এ ফরেন ব্লকে `unsafe extern \"C\"` লিখে `safe fn` বনাম `unsafe fn` চিহ্নিত করা যায়।", en: "Rust 2024 marks foreign blocks `unsafe extern \"C\"` and lets you run `bindgen` to emit them safely." },
          lang: "rust",
          code: `// Rust 2024 syntax for calling C libc/library functions:
unsafe extern "C" {
    // fn abs(input: i32) -> i32;
}
// Automated generation:
//   C -> Rust: bindgen wrapper.h -o src/bindings.rs
//   Rust -> C: cbindgen --crate mylib --output mylib.h
fn main() { println!("FFI declarations generated via bindgen/cbindgen"); }`,
          output: `FFI declarations generated via bindgen/cbindgen`,
          breakdown: [{ bn: "ম্যানুয়ালি স্ট্রাক্ট/সিগনেচার টাইপ না করে `bindgen`/`cbindgen` চালালে ABI মিসম্যাচ বাগ শূন্যে নেমে আসে।", en: "Automated header generation eliminates subtle struct-padding and signature mismatches." }],
        },
        {
          stepTitle: { bn: "ধাপ ৩: বেয়ার-মেটাল `#![no_std]` কঙ্কাল", en: "Step 3: Bare-Metal `#![no_std]` Crate Blueprint" },
          explain: { bn: "OS ছাড়া `core` (+ হিপ থাকলে `extern crate alloc;`) এবং নিজস্ব `#[panic_handler]` দিয়ে মিনিমাল ক্রেট।", en: "Standalone embedded/kernel entry structure using `core`, optional `alloc`, and a diverging `#[panic_handler]`." },
          lang: "rust",
          code: `// #![no_std]
// #![no_main]
// extern crate alloc; // optional when a #[global_allocator] is provided
// use core::panic::PanicInfo;
//
// #[panic_handler]
// fn panic(_info: &PanicInfo) -> ! {
//     loop {}
// }
fn main() { println!("no_std uses core + optional alloc + panic_handler"); }`,
          output: `no_std uses core + optional alloc + panic_handler`,
          breakdown: [{ bn: "লাইব্রেরি ক্রেটে `#![cfg_attr(not(feature = \"std\"), no_std)]` দিলে সেটি সার্ভার ও MCU দুই জায়গাতেই চলে!", en: "Feature-gating `no_std` lets one crate power both cloud backends and microcontrollers." }],
        },
        {
          stepTitle: { bn: "ধাপ ৪: Performance Book রিলিজ প্রোফাইল ও প্রোফাইলিং কমান্ড", en: "Step 4: Performance Book Release Profile & Profiling Workflow" },
          explain: { bn: "আগে `criterion`/`divan`/`hyperfine` দিয়ে মাপো, তারপর `flamegraph`/`dhat-rs` দেখে হটস্পট ঠিক করো, শেষে রিলিজ প্রোফাইল টিউন করো।", en: "Measure baseline timings, profile CPU/heap bottlenecks, then apply release-profile flags." },
          lang: "rust",
          code: `// Cargo.toml
// [profile.release]
// lto = "fat"
// codegen-units = 1
//
// CLI workflow:
// RUSTFLAGS="-C target-cpu=native" cargo build --release
// cargo bench                       # criterion / divan
// hyperfine ./target/release/app    # end-to-end CLI
// cargo flamegraph                  # CPU flamegraph (or perf / samply)
// heaptrack ./target/release/app    # heap profiler (or dhat-rs)
fn main() { println!("Measure -> Profile -> Tune -> Re-measure!"); }`,
          output: `Measure -> Profile -> Tune -> Re-measure!`,
          breakdown: [{ bn: "প্রোফাইলিংয়ের সময় `debug = true` রাখতে `[profile.profiling] inherits = \"release\"` ব্যবহার করলে সিম্বলসহ রিলিজ স্পিডে মাপা যায়।", en: "Use a custom `profiling` profile inheriting `release` with `debug = true` for crisp flamegraph symbols." }],
        },
      ],
      symbolWarning: {
        title: { bn: "FFI ও Performance-এর ৪টি গুরুত্বপূর্ণ সতর্কতা", en: "4 High-Stakes FFI & Performance Warnings" },
        items: [
          { symbol: "#[unsafe(no_mangle)]", context: { bn: "Rust 2024", en: "Rust 2024 attribute" }, meaning: { bn: "ম্যাংলিং ছাড়া প্রতীক এক্সপোর্ট করে; Rust 2024-এ `unsafe(...)` ছাড়া এরর দেয়।", en: "Exports raw linker symbol; mandatory `unsafe(...)` wrapper in Rust 2024." } },
          { symbol: "catch_unwind", context: { bn: "FFI প্যানিক ফেন্স", en: "Panic fence" }, meaning: { bn: "C ABI-তে unwind হওয়া UB আটকে এরর কোডে রূপান্তর করে।", en: "Prevents Rust panics from unwinding across `extern \"C\"`." } },
          { symbol: "#![no_std]", context: { bn: "বেয়ার-মেটাল", en: "No-OS crate" }, meaning: { bn: "`std` বন্ধ করে শুধু `core` রাখে; নিজস্ব `#[panic_handler]` লাগে।", en: "Drops `std`, exposing `core` and requiring a panic handler on bins." } },
          { symbol: "lto = \"fat\"", context: { bn: "Cargo.toml", en: "Release tuning" }, meaning: { bn: "ক্রস-ক্রেট অপটিমাইজেশন চালু করে (`codegen-units = 1` এর সাথে সেরা, তবে বিল্ড ধীর)।", en: "Full link-time optimization across crates (pair with `codegen-units = 1`)." } },
        ],
      },
      expressionInspector: [
        { expr: "CStr::from_ptr(ptr)", type: "&'a CStr", value: "borrowed C string", explanation: { bn: "পয়েন্টারটি non-null ও NUL-terminated হতে হবে।", en: "Requires valid, NUL-terminated pointer for lifetime `'a`." } },
        { expr: "CString::new(s)", type: "Result<CString, NulError>", value: "owned C string", explanation: { bn: "ভেতরে `'\\0'` থাকলে নিরাপদে `Err` রিটার্ন করে।", en: "Allocates NUL-terminated buffer; rejects interior `'\\0'`." } },
        { expr: "lto = \"fat\" + codegen-units = 1", type: "Cargo profile", value: "max optimization", explanation: { bn: "সর্বোচ্চ ইনলাইনিং ও রিলিজ পারফরম্যান্স।", en: "Maximizes whole-program LLVM optimization." } },
        { expr: "RUSTFLAGS=\"-C target-cpu=native\"", type: "rustc flag", value: "host SIMD enabled", explanation: { bn: "বর্তমান CPU-এর বিশেষ ইনস্ট্রাকশন ব্যবহার করে (পোর্টেবিলিটি কমে)।", en: "Enables host-specific SIMD instructions (do not ship blindly to older CPUs)." } },
      ],
      traps: [
        {
          title: { bn: "C-তে পাঠানো `CString` খুব তাড়াতাড়ি ড্রপ হয়ে dangling pointer তৈরি", en: "Using `CString::new(...).unwrap().as_ptr()` (Instant UAF)" },
          severity: "crash",
          lang: "rust",
          incorrectCode: `let ptr = CString::new("hi").unwrap().as_ptr(); // CString drops at ';'!
// ptr is now DANGLING!`,
          errorOutput: `Miri / ASan: heap-use-after-free reading dangling C string pointer`,
          correctCode: `let owned = CString::new("hi").unwrap();
let ptr = owned.as_ptr(); // valid while \`owned\` stays alive!
println!("{}", unsafe { CStr::from_ptr(ptr).to_str().unwrap() });`,
          explanation: {
            bn: "`CString` লাইন শেষেই (`;`) ড্রপ হয়ে যায়, তাই চেইন করে `.as_ptr()` নিলে পয়েন্টারটি পরক্ষণেই ড্যাংলিং হয়ে পড়ে!",
            en: "Bind the `CString` to a local variable first so its heap buffer outlives every use of `.as_ptr()`.",
          },
        },
        {
          title: { bn: "বেঞ্চমার্ক ছাড়াই অনুমান করে অপটিমাইজেশন ও ভুল প্রোফাইল (`debug` বিল্ড!)", en: "Benchmarking Debug Builds Instead of `--release`" },
          severity: "perf",
          lang: "rust",
          incorrectCode: `// Measuring performance with \`cargo run\` (unoptimized debug build!)`,
          errorOutput: `Misleading 10x-50x slower numbers due to opt-level=0`,
          correctCode: `// Always measure with:
// cargo bench  (criterion / divan)
// hyperfine ./target/release/my_app`,
          explanation: {
            bn: "Rust-এর `debug` বিল্ডে ইনলাইনিং ও অপটিমাইজেশন বন্ধ থাকে; কখনোই `--release` ছাড়া পারফরম্যান্স বিচার কোরো না!",
            en: "Debug builds disable optimization and inlining; always benchmark release builds via `criterion`, `divan`, or `hyperfine`.",
          },
        },
        {
          title: { bn: "`target-cpu=native` বাইনারি পুরোনো CPU সার্ভারে ডিপ্লয় করে `SIGILL` ক্র্যাশ", en: "Deploying `target-cpu=native` Binaries to Older CPUs (`SIGILL`)" },
          severity: "crash",
          lang: "rust",
          incorrectCode: `// Built on AVX-512 build runner with RUSTFLAGS="-C target-cpu=native"
// Deployed to older x86-64 container -> Illegal instruction (SIGILL)!`,
          errorOutput: `SIGILL: illegal instruction (core dumped)`,
          correctCode: `// Pin lowest common target ISA in CI, e.g. x86-64-v3,
// or build on the exact target machine architecture.`,
          explanation: {
            bn: "`target-cpu=native` বিল্ড মেশিনের সব নতুন SIMD ইনস্ট্রাকশন বসায় — পুরোনো প্রোডাকশন সার্ভারে তা চললে ক্র্যাশ করে!",
            en: "`target-cpu=native` targets the build host CPU; use an explicit baseline ISA (like `x86-64-v3`) when distributing binaries.",
          },
        },
      ],
      advancedDive: {
        heading: { bn: "সিস্টেম আর্কিটেক্ট চেকপয়েন্ট: Rust + C + C# একসাথে প্রোডাকশনে", en: "Top-1% Systems Architecture: Combining C, Rust & C# in Production" },
        intro: { bn: "তিনটি ভাষারই নিজস্ব সুপারপাওয়ার আছে — সেরা ইঞ্জিনিয়াররা প্রতিটিকে তার সেরা স্তরে ব্যবহার করে।", en: "Elite systems teams deploy C, Rust, and C# where each excels and connect them cleanly." },
        blocks: [
          {
            title: { bn: "FFI ওনারশিপ নিয়ম: 'যে অ্যালোকেট করেছে, সে-ই ফ্রি করবে'", en: "Golden FFI Ownership Rule: Allocator Always Frees" },
            body: { bn: "Rust থেকে `Box::into_raw` বা `CString::into_raw` দিয়ে C-তে পয়েন্টার দিলে, C যেন কখনো `free()` কল না করে — বরং Rust-এর এক্সপোর্ট করা `rust_free_string(ptr)` ফাংশনে ফেরত পাঠায়!", en: "Never call C `free()` on memory allocated by Rust (or vice versa). Export matching destructor functions (`Box::from_raw`, `CString::from_raw`)." },
          },
          {
            title: { bn: "PGO (Profile-Guided Optimization) ও Allocator Swap", en: "Next-Level Tuning: PGO, `mimalloc`/`jemalloc` & `dhat-rs`" },
            body: { bn: "`lto = \"fat\"` ও `codegen-units = 1` এর পরও ল্যাটেন্সি দরকার হলে `dhat-rs` দিয়ে অপ্রয়োজনীয় ক্লোন/অ্যালোকেশন কমাও, এবং হাই-কনকারেন্সি সার্ভারে `mimalloc` বা `jemalloc` বেঞ্চমার্ক করো।", en: "Before touching micro-ops, cut heap allocations using `dhat-rs`; for allocation-heavy servers, benchmark `mimalloc`/`tikv-jemallocator` and LLVM PGO." },
          },
        ],
        checklist: [
          { bn: "সব Rust 2024 এক্সপোর্টে `#[unsafe(no_mangle)]` ও `catch_unwind` দেওয়া আছে?", en: "Do Rust 2024 exports use `#[unsafe(no_mangle)]` and `catch_unwind`?" },
          { bn: "C-তে পাঠানো প্রতিটি পয়েন্টারের ফ্রি ফাংশন একই ভাষার অ্যালোকেটরে ফেরত আসে?", en: "Is every cross-FFI allocation freed by the allocator that created it?" },
          { bn: "`#![no_std]` ক্রেটে `#[panic_handler]` ও ফিচার-গেটেড `alloc` আছে?", en: "Does `#![no_std]` separate `core`, optional `alloc`, and `#[panic_handler]`?" },
          { bn: "অপটিমাইজেশনের আগে `criterion`/`flamegraph`/`dhat-rs` দিয়ে বেসলাইন মেপেছো?", en: "Did you establish baselines with `criterion`, `flamegraph`, and `dhat-rs` before tuning?" },
        ],
      },
      practicePrompt: {
        title: { bn: "চ্যালেঞ্জ: Safe Rust 2024 FFI স্ট্রিং ওনারশিপ পেয়ার লেখো", en: "Challenge: Write a Rust 2024 FFI Create/Free String Pair" },
        prompt: {
          bn: "`#[unsafe(no_mangle)] pub extern \"C\" fn make_tag() -> *mut c_char` (`CString::into_raw`) এবং `#[unsafe(no_mangle)] pub extern \"C\" fn free_tag(ptr: *mut c_char)` (null গার্ড + `CString::from_raw`) লেখো, এবং `main()`-এ রাউন্ড-ট্রিপ পরীক্ষা করো।",
          en: "Implement matching `#[unsafe(no_mangle)] pub extern \"C\"` functions `make_tag() -> *mut c_char` and `free_tag(ptr: *mut c_char)` (with null check and `catch_unwind`), verifying a full round-trip in `main()`.",
        },
        hint: {
          bn: "`free_tag`-এ `if ptr.is_null() { return; }` চেক করে `unsafe { drop(CString::from_raw(ptr)); }` কল করো।",
          en: "Guard `if ptr.is_null() { return; }`, then `unsafe { drop(CString::from_raw(ptr)); }`.",
        },
        lang: "rust",
        sampleSolution: `use std::ffi::{CStr, CString};
use std::os::raw::c_char;
use std::panic::{AssertUnwindSafe, catch_unwind};

#[unsafe(no_mangle)]
pub extern "C" fn make_tag() -> *mut c_char {
    catch_unwind(AssertUnwindSafe(|| {
        CString::new("rust-2024-ok")
            .map(CString::into_raw)
            .unwrap_or(std::ptr::null_mut())
    }))
    .unwrap_or(std::ptr::null_mut())
}

#[unsafe(no_mangle)]
pub extern "C" fn free_tag(ptr: *mut c_char) {
    if ptr.is_null() {
        return;
    }
    let _ = catch_unwind(AssertUnwindSafe(|| {
        // SAFETY: ptr came from make_tag / CString::into_raw and is freed once.
        unsafe { drop(CString::from_raw(ptr)); }
    }));
}

fn main() {
    let p = make_tag();
    assert!(!p.is_null());
    println!("tag={}", unsafe { CStr::from_ptr(p).to_str().unwrap() });
    free_tag(p);
    free_tag(std::ptr::null_mut());
}`,
      },
      nextBridge: {
        text: {
          bn: "অভিনন্দন! তুমি **C, Rust ও C#** — তিনটি ভাষারই Zero → Top 1% ইঞ্জিনিয়ারিং যাত্রা শেষ করলে! এবার আর্কিটেকচার লেয়ারে এগিয়ে যাও: SOLID, DDD ও ক্লিন সিস্টেম ডিজাইন।",
          en: "Congratulations—you completed the Zero → Top 1% Rust Systems curriculum! Now elevate from language internals to **System Architecture, SOLID & DDD**.",
        },
        nextSlug: "system-architecture-solid-ddd",
        nextTitle: {
          bn: "System Architecture, SOLID ও DDD",
          en: "System Architecture, SOLID & DDD",
        },
      },
    },
  },
];
