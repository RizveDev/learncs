import type { ExerciseItem } from "@/types/content";

/**
 * 18 tricky Rust interview and real-world soundness/async debugging
 * triage exercises (6 Apprentice, 6 Practitioner, 6 Expert).
 */
export const RUST_EXERCISES: ExerciseItem[] = [
  // ===== APPRENTICE (6) =====
  {
    id: "ex-rs-utf8-1",
    trackId: 1,
    lessonSlug: "rust-collections-utf8-strings",
    tier: "Apprentice",
    category: "Rust",
    title: { bn: "বাংলা স্ট্রিং স্লাইস করতেই Panic!", en: "Why Does `&\"বাংলা\"[0..1]` Panic?" },
    scenario: {
      bn: "ইংরেজি `\"hello\"`-তে `&s[0..1]` কাজ করলেও বাংলা `\"বাংলা\"`-তে রানটাইমে প্যানিক করে কেন?",
      en: "`&\"hello\"[0..1]` returns `\"h\"`, yet `&\"বাংলা\"[0..1]` panics at runtime. Why?",
    },
    codeLang: "rust",
    codeSnippet: `let s = "বাংলা";
let ch = &s[0..1]; // PANIC: byte index 1 is not a char boundary!`,
    options: [
      { bn: "UTF-8-এ বাংলা অক্ষর ৩ বাইট লম্বা — `0..1` একটি অক্ষরের মাঝখানে কেটে ফেলে! `.chars().next()` বা `.chars().take(1)` ব্যবহার করো", en: "UTF-8 Bangla characters occupy 3 bytes — slicing byte `0..1` cuts mid-character; use `.chars().next()`!" },
      { bn: "Rust বাংলা সাপোর্ট করে না", en: "Rust lacks Unicode support" },
      { bn: "`&str` স্লাইস করা যায় না", en: "`&str` cannot be sliced" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`String`/`&str` হলো UTF-8 বাইট সিকোয়েন্স। ক্যারেক্টার লেভেলে কাজ করতে সবসময় `.chars()` (বা grapheme clusters) ব্যবহার করো।",
      en: "String indices in Rust are byte offsets and must fall on UTF-8 character boundaries.",
    },
    xp: 25,
  },
  {
    id: "ex-rs-overflow-2",
    trackId: 1,
    lessonSlug: "rust-variables-types-control",
    tier: "Apprentice",
    category: "Rust",
    title: { bn: "Debug-এ প্যানিক, Release-এ `0`!", en: "Debug Panics, Release Silently Wraps to `0`" },
    scenario: {
      bn: "`let x: u8 = 255; let y = x + 1;` ডেভেলপমেন্টে ক্র্যাশ করে, কিন্তু `--release`-এ `0` রিটার্ন করে কেন?",
      en: "Why does `let x: u8 = 255; x + 1` panic in `cargo run` but silently become `0` in `cargo run --release`?",
    },
    options: [
      { bn: "Debug-এ overflow check চালু থাকে (panic); Release-এ স্পিডের জন্য two's-complement wrap করে — স্পষ্ট হতে `checked_add`/`saturating_add`/`wrapping_add` ব্যবহার করো", en: "Debug enables overflow checks (panic) while release wraps two's complement — use explicit `checked_*`/`saturating_*`/`wrapping_*`" },
      { bn: "এটি Rust-এর UB", en: "Integer overflow is undefined behavior in Rust" },
      { bn: "`u8` release-এ `u16` হয়ে যায়", en: "`u8` promotes to `u16` in release" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "Rust-এ overflow কখনোই UB নয়, তবে পরিবেশভেদে আচরণ ভিন্ন — আর্থিক/বাইট লজিকে `checked_add` দাও।",
      en: "Overflow is defined (never UB), yet explicit methods prevent surprise debug/release drift.",
    },
    xp: 25,
  },
  {
    id: "ex-rs-move-3",
    trackId: 1,
    lessonSlug: "rust-functions-ownership-move",
    tier: "Apprentice",
    category: "Rust",
    title: { bn: "`E0382`: Move করার পর `String` পড়া", en: "Fix `E0382` Use of Moved `String`" },
    scenario: {
      bn: "`fn log_it(s: String)` কল করার পর `println!(\"{name}\")` লিখলে কম্পাইলার আটকায় কেন?",
      en: "After calling `log_it(name)` where `log_it` takes `String`, why can't you print `name` afterward?",
    },
    options: [
      { bn: "`String` `Copy` নয় — Ownership `log_it`-এ মুভ হয়ে গেছে! ফাংশনটি `s: &str` নিলে বোরো করে কাজ হবে (০ ক্লোন!)", en: "Ownership moved into `log_it` — change its parameter to `&str` (zero cloning!)" },
      { bn: "`println!` ownership মুছে ফেলে", en: "`println!` drops `name`" },
      { bn: "`String` কখনো ফাংশনে পাঠানো যায় না", en: "`String` cannot be passed to functions" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "অপ্রয়োজনীয় `.clone()` নয় — কেবল পড়ার দরকার হলে API সিগনেচারে `&str` (বা `&[T]`) নাও।",
      en: "Borrow `&str` whenever a function only needs to read string contents.",
    },
    xp: 25,
  },
  {
    id: "ex-rs-borrow-push-4",
    trackId: 1,
    lessonSlug: "stack-vs-heap",
    tier: "Apprentice",
    category: "Rust",
    title: { bn: "`&v[0]` ধরে রেখে `v.push(4)` কেন অবৈধ?", en: "Why Borrow Checker Blocks `v.push()` During `&v[0]`" },
    scenario: {
      bn: "`let first = &v[0]; v.push(4); println!(\"{first}\");` — Rust কেন এটি কম্পাইল করতে দেয় না?",
      en: "What real memory bug does Rust prevent by rejecting `v.push(4)` while `let first = &v[0]` is still used?",
    },
    options: [
      { bn: "`push()` ভেক্টর রিলোকেট করলে পুরোনো হিপ বাফার `free` হয়ে `first` **dangling pointer (UAF)** হয়ে যেত!", en: "`push()` may reallocate and free the backing buffer, turning `first` into a dangling Use-After-Free pointer!" },
      { bn: "ভেক্টরে ৪টি আইটেম রাখা যায় না", en: "Vectors stop at 3 elements" },
      { bn: "`first` কপি হয়ে যাবে", en: "`first` would accidentally copy" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "এটিই C++ `std::vector` iterator invalidation বাগ — Rust কম্পাইল-টাইমেই নির্মূল করে।",
      en: "This prevents classic vector reallocation dangling references at compile time.",
    },
    xp: 25,
  },
  {
    id: "ex-rs-lazy-future-5",
    trackId: 2,
    lessonSlug: "rust-async-tokio",
    tier: "Apprentice",
    category: "Rust",
    title: { bn: "অ্যাসিঙ্ক ফাংশন কল করলাম, কিন্তু কিছুই চলল না!", en: "Why Did Calling My `async fn` Do Nothing?" },
    scenario: {
      bn: "`send_email();` লেখার পর কোনো ইমেইল যায়নি ও কোনো নেটওয়ার্ক কলই হয়নি! কেন?",
      en: "You called `send_email();` inside an async function, and zero network traffic occurred. Why?",
    },
    options: [
      { bn: "Rust futures **lazy** — `.await` বা `tokio::spawn()` না করা পর্যন্ত ১ লাইনও এক্সিকিউট হয় না!", en: "Rust futures are **lazy** — nothing runs until `.await`ed or spawned on an executor!" },
      { bn: "Tokio ইমেইল ব্লক করে", en: "Tokio blocks email calls" },
      { bn: "`async fn` কেবল রিলিজ মোডে চলে", en: "`async fn` only executes in release mode" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "JS Promise বা C# Task eager; Rust Future পোল না হওয়া পর্যন্ত শুধু একটি স্টেট মেশিন ভ্যালু।",
      en: "Always inspect `#[must_use]` warnings about unused futures.",
    },
    xp: 30,
  },
  {
    id: "ex-rs-static-myth-6",
    trackId: 1,
    lessonSlug: "rust-lifetimes-mastery",
    tier: "Apprentice",
    category: "Rust",
    title: { bn: "`T: 'static` মানে কি শুধু স্ট্রিং লিটারাল?", en: "Debunking the `T: 'static` Lifetime Myth" },
    scenario: {
      bn: "একটি রানটাইম `String` (`String::from(\"hi\")`) কি `fn spawn_job<T: 'static>(job: T)`-এ পাস করা যায়?",
      en: "Can a dynamically allocated `String` satisfy `T: 'static`?",
    },
    options: [
      { bn: "হ্যাঁ! `T: 'static` মানে `T`-এর ভেতর কোনো অ-`'static` বোরোড রেফারেন্স নেই — owned `String`, `Vec`, `Arc` সবই `'static`!", en: "Yes! `T: 'static` means `T` contains no non-`'static` borrows — owned `String`/`Vec`/`Arc` satisfy it!" },
      { bn: "না, কেবল `const` বা `&'static str` পাস করা যায়", en: "No, only literals and `const` values work" },
      { bn: "কেবল `Copy` টাইপ পাস করা যায়", en: "Only `Copy` types satisfy `'static`" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`T: 'static` কখনো 'আজীবন বাঁচবে' বোঝায় না — বরং 'যদি আমি চাই, আমি একে যতক্ষণ খুশি ধরে রাখতে পারি' বোঝায়।",
      en: "Owned types satisfy `'static` because they hold no borrowed references tied to a shorter stack frame.",
    },
    xp: 30,
  },

  // ===== PRACTITIONER (6) =====
  {
    id: "ex-rs-mutex-await-7",
    trackId: 2,
    lessonSlug: "rust-pin-cancel-safety-tokio",
    tier: "Practitioner",
    category: "Rust",
    mysteryHint: {
      bn: "`tokio::spawn`-এর ভেতর `let g = mu.lock().unwrap(); sleep(...).await;` লিখতেই `!Send` এরর!",
      en: "Adding `.await` while holding a `std::sync::MutexGuard` fails `tokio::spawn` with `!Send`!",
    },
    title: { bn: "`MutexGuard` Held Across `.await`", en: "Fix `MutexGuard` Held Across `.await`" },
    scenario: {
      bn: "সবচেয়ে পরিষ্কার ও দ্রুত ফিক্স কোনটি?",
      en: "What is the cleanest, fastest fix when updating an in-memory map before an async call?",
    },
    options: [
      { bn: "একটি ছোট `{ let mut g = mu.lock().unwrap(); ... }` ব্লকে ডেটা পড়ে/লিখে `.await`-এর আগেই গার্ডটি ড্রপ করো!", en: "Scope the `std::sync::MutexGuard` tightly inside `{ ... }` so it drops strictly *before* `.await`!" },
      { bn: "সব কিছু `unsafe impl Send` করে দাও", en: "Write `unsafe impl Send` on the wrapper" },
      { bn: "ব্লকিং `std::thread::sleep` ব্যবহার করো", en: "Replace `tokio::time::sleep` with `std::thread::sleep`" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`std::sync::MutexGuard` `!Send` হওয়ায় কম্পাইলার তোমাকে পটেনশিয়াল ডেডলক থেকে আগেই বাঁচিয়ে দেয়!",
      en: "Release sync locks before yielding to `.await` — fast and deadlock-free.",
    },
    xp: 40,
  },
  {
    id: "ex-rs-blocking-tokio-8",
    trackId: 2,
    lessonSlug: "rust-async-tokio",
    tier: "Practitioner",
    category: "Rust",
    mysteryHint: {
      bn: "১টি এন্ডপয়েন্ট ৫ GB ফাইল পড়ছে (`std::fs::read`), আর বাকি সব `/health` রিকোয়েস্ট ৫ সেকেন্ড আটকে থাকছে!",
      en: "One endpoint calling `std::fs::read` stalls unrelated `/health` checks across the server!",
    },
    title: { bn: "Tokio Executor Starvation ধরো", en: "Unblock a Starved Tokio Runtime" },
    scenario: {
      bn: "কেন একটি সিঙ্ক কল পুরো async সার্ভারকে থামিয়ে দিয়েছে ও ফিক্স কী?",
      en: "Why did one blocking call stall unrelated routes, and how do you fix it?",
    },
    options: [
      { bn: "Tokio-র অল্প কয়েকটি ওয়ার্কার থ্রেড থাকে — সিঙ্ক I/O/CPU কাজ `tokio::task::spawn_blocking` (বা `tokio::fs`)-এ পাঠাও!", en: "Blocking calls pin Tokio worker threads — offload sync I/O/CPU work to `tokio::task::spawn_blocking` (or Rayon for heavy CPU)!" },
      { bn: "`Arc::clone` বেশি হয়েছে", en: "Too many `Arc::clone` calls" },
      { bn: "`unwrap()` সরিয়ে `expect()` দিলেই ঠিক হবে", en: "Swap `unwrap()` for `expect()`" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "Async এক্সিকিউটরে cooperative scheduling চলে — কোনো থ্রেড ব্লক করলে ওই থ্রেডের সব টাস্ক আটকে যায়।",
      en: "Never execute long blocking calls directly on Tokio worker threads.",
    },
    xp: 40,
  },
  {
    id: "ex-rs-arc-cycle-9",
    trackId: 2,
    lessonSlug: "rust-production-soundness-warroom",
    tier: "Practitioner",
    category: "Rust",
    mysteryHint: {
      bn: "শূন্য `unsafe` কোডেও প্রতিটি রিকোয়েস্টে তৈরি হওয়া ট্রি-নোডগুলো কখনোই ফ্রি হচ্ছে না — RSS বাড়তেই থাকে!",
      en: "Zero `unsafe` code, yet every tree node leaks RAM forever until OOM!",
    },
    title: { bn: "Safe Rust-এ `Arc` Reference-Cycle লিক", en: "Break an `Arc<Mutex<Node>>` Memory Leak" },
    scenario: {
      bn: "`Parent` ধরে `Arc<Child>` এবং `Child` ধরে `Arc<Parent>` — এই মেমোরি লিক কীভাবে ভাঙবে?",
      en: "Mutual `Arc` pointers keep strong counts >= 1 forever. How do you break the cycle?",
    },
    options: [
      { bn: "Back-edge (`parent` ফিল্ড) **`Weak<Node>`** দিয়ে রাখো (অথবা arena index `usize`/`slotmap` ব্যবহার করো)", en: "Change the back-edge (`parent`) to **`Weak<Node>`** (or use an arena / `slotmap` index!)" },
      { bn: "`Clone` সরিয়ে `Copy` বসাও", en: "Derive `Copy` on `Node`" },
      { bn: "Rust-এ মেমোরি লিক অসম্ভব", en: "Memory leaks are impossible in safe Rust" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`Weak<T>` strong count বাড়ায় না, তাই মালিক ড্রপ হলেই পুরো গ্রাফ ক্লিনভাবে ফ্রি হয়।",
      en: "Reference cycles leak even in 100% safe Rust; break them with `Weak` or indices.",
    },
    xp: 40,
  },
  {
    id: "ex-rs-env-2024-10",
    trackId: 1,
    lessonSlug: "rust-2024-edition-deep-dive",
    tier: "Practitioner",
    category: "Rust",
    title: { bn: "Rust 2024 প্যারালাল টেস্টে `env::set_var` ট্র্যাপ", en: "Rust 2024 `env::set_var` Soundness Trap" },
    scenario: {
      bn: "Rust 2024-এ `std::env::set_var` `unsafe` হওয়ার পর কেউ `unsafe { env::set_var(...) }` লিখে প্যারালাল `cargo test` চালাচ্ছে — সমস্যা কী?",
      en: "Someone silenced the Rust 2024 compiler by wrapping `env::set_var` in `unsafe {}` inside parallel unit tests. What's wrong?",
    },
    options: [
      { bn: "অন্য টেস্ট থ্রেড একই সময়ে `env::var()` পড়লে Linux/POSIX-এ **আসল UB ও random crash**! কনফিগ ইনজেক্ট করে টেস্ট করো", en: "It is still real UB on POSIX under parallel `cargo test` threads! Pass config values via parameters/DI instead" },
      { bn: "`unsafe {}` এটিকে thread-safe করে দেয়", en: "`unsafe {}` adds a global mutex" },
      { bn: "কেবল Windows-এ সমস্যা", en: "Only unsafe on Windows" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`unsafe` কেবল কম্পাইলারকে তোমার প্রমাণের ওপর ভরসা করতে বলে — এটি কোনো রানটাইম লক বসায় না।",
      en: "`unsafe` asserts safety; it never synchronizes concurrent calls.",
    },
    xp: 40,
  },
  {
    id: "ex-rs-refcell-panic-11",
    trackId: 1,
    lessonSlug: "rust-smart-pointers",
    tier: "Practitioner",
    category: "Rust",
    title: { bn: "`RefCell` রানটাইম `BorrowMutError` প্যানিক", en: "Fix `RefCell` Runtime Borrow Panic" },
    scenario: {
      bn: "`let r = cell.borrow();` চালু থাকা অবস্থায় `cell.borrow_mut().push(1);` দিলে কী হবে?",
      en: "What happens when calling `cell.borrow_mut()` while an immutable `cell.borrow()` guard is still alive?",
    },
    options: [
      { bn: "কম্পাইল হবে — **কিন্তু রানটাইমে `already borrowed: BorrowMutError` প্যানিক করবে!** (গার্ডটি আগে ড্রপ করো বা `try_borrow_mut` দাও)", en: "It compiles cleanly, **then panics at runtime with `BorrowMutError`!** Drop `r` first or use `try_borrow_mut`" },
      { bn: "স্বয়ংক্রিয়ভাবে `r` আপডেট হয়ে যাবে", en: "`r` updates automatically" },
      { bn: "কম্পাইল-টাইমে এরর দেবে", en: "Borrow checker rejects it at compile time" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`RefCell` aliasing-XOR-mutability নিয়ম রানটাইমে এনফোর্স করে — তাই গার্ড স্কোপ সর্বদা ছোট রাখো।",
      en: "`RefCell` moves borrow checks to runtime; never hold guards across calls that re-enter the cell.",
    },
    xp: 40,
  },
  {
    id: "ex-rs-dyn-compat-12",
    trackId: 1,
    lessonSlug: "rust-traits-dyn-dispatch",
    tier: "Practitioner",
    category: "Rust",
    title: { bn: "`Box<dyn Storage>` কম্পাইল হচ্ছে না!", en: "Why Isn't This Trait `dyn`-Compatible?" },
    scenario: {
      bn: "একটি `trait Storage` এর ভেতর `fn save<T: Serialize>(&self, item: &T);` রাখলে `Box<dyn Storage>` ফেইল করে কেন?",
      en: "Adding a generic method `fn save<T>(&self, item: &T)` prevents constructing `Box<dyn Storage>`. Why?",
    },
    options: [
      { bn: "জেনেরিক মেথডের অসীম মনমরফাইজড কপি একটি ফিক্সড vtable-এ রাখা অসম্ভব — `where Self: Sized` দাও বা `&dyn Serialize` টাইপ ব্যবহার করো", en: "A fixed vtable cannot store infinitely many monomorphized generic instantiations — bound with `where Self: Sized` or accept non-generic inputs" },
      { bn: "`Box` শুধু `struct` রাখতে পারে", en: "`Box` cannot hold trait objects" },
      { bn: "`&self` অবৈধ", en: "`&self` breaks `dyn`" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`dyn Trait` ডাইনামিক ডিসপ্যাচ চালায় ফিক্সড vtable দিয়ে; তাই জেনেরিক বা `-> Self` মেথড বাদ দিতে বা `where Self: Sized` দিতে হয়।",
      en: "Vtables need a finite, fixed list of concrete function pointers.",
    },
    xp: 40,
  },

  // ===== EXPERT (6) =====
  {
    id: "ex-rs-select-cancel-13",
    trackId: 2,
    lessonSlug: "rust-pin-cancel-safety-tokio",
    tier: "Expert",
    category: "Rust",
    mysteryHint: {
      bn: "TCP প্রোটোকলে পিক লোডে মাঝে মাঝে আধা-লেখা করাপ্ট ফ্রেম যাচ্ছে — কিন্তু কোনো এরর/প্যানিক লগ নেই!",
      en: "Peak load intermittently transmits truncated half-written TCP frames with zero errors logged!",
    },
    title: { bn: "`tokio::select!` Cancel-Unsafe `write_all` বাগ", en: "Diagnose `tokio::select!` `write_all` Corruption" },
    scenario: {
      bn: "কোন কারণটি আধা-লেখা ফ্রেম তৈরি করছে এবং সঠিক স্থাপত্য ফিক্স কী?",
      en: "Why does racing `stream.write_all(&frame)` inside `tokio::select!` corrupt framing, and how do you fix it?",
    },
    options: [
      { bn: "অন্য ব্রাঞ্চ জিততেই `write_all` ফিউচারটি `drop()` হয়ে যায় (আংশিক বাইট চলে যাওয়ার পর!) — লেখাটি আলাদা ডেডিকেটেড writer টাস্কে রেখে `mpsc` চ্যানেলে মেসেজ পাঠাও", en: "When another branch wins, Tokio drops `write_all` mid-frame — isolate writes in a dedicated task fed by a cancel-safe `mpsc` channel!" },
      { bn: "TCP চেকসাম বন্ধ আছে", en: "TCP checksums broke" },
      { bn: "`write_all` সিঙ্ক ফাংশন", en: "`write_all` blocks the thread" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "প্রতিটি `tokio::select!` ব্রাঞ্চ অবশ্যই cancel-safe হতে হবে — `mpsc::Receiver::recv()` cancel-safe, `write_all` নয়!",
      en: "Keep cancel-unsafe multi-step I/O out of `select!` branches.",
    },
    xp: 55,
  },
  {
    id: "ex-rs-mutex-fairness-14",
    trackId: 2,
    lessonSlug: "rust-pin-cancel-safety-tokio",
    tier: "Expert",
    category: "Rust",
    title: { bn: "`select!` + `tokio::sync::Mutex::lock()` Tail Starvation", en: "Why `Mutex::lock()` Is Not Cancel-Safe in `select!`" },
    scenario: {
      bn: "Tokio ডক অনুযায়ী `tokio::sync::Mutex::lock()`-কে `tokio::select!`-এ বারবার রিট্রাই করলে কী সূক্ষ্ম প্রোডাকশন সমস্যা হয়?",
      en: "Per Tokio docs, what subtle issue happens when cancelling and retrying `tokio::sync::Mutex::lock()` inside `select!`?",
    },
    options: [
      { bn: "প্রতিবার বাতিল হলেই টাস্কটি **FIFO fairness queue-তে নিজের জায়গা হারিয়ে** একদম পেছনে চলে যায় — ফলে তীব্র স্টার্ভেশন হতে পারে!", en: "Every cancellation forfeits the task's spot in the FIFO fairness queue, causing severe tail starvation under contention!" },
      { bn: "ডেটা মেমোরি করাপ্ট হয়", en: "Corrupts memory bytes inside the mutex" },
      { bn: "প্রসেস প্যানিক করে", en: "Immediately panics Tokio" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "একই কারণে `RwLock::read/write`, `Semaphore::acquire` এবং `Notify::notified` কিউ-পজিশন হারায়।",
      en: "Tokio explicitly flags queue-based waiters as non-cancel-safe for fairness.",
    },
    xp: 55,
  },
  {
    id: "ex-rs-miri-aliasing-15",
    trackId: 1,
    lessonSlug: "rust-production-soundness-warroom",
    tier: "Expert",
    category: "Rust",
    mysteryHint: {
      bn: "রিলিজ বিল্ডে হঠাৎ ভুল মান, কিন্তু কোনো crash নেই — Miri বলল `retag/read using invalidated pointer`!",
      en: "Release builds silently miscompute values; Miri reports `invalidated pointer <tag>`!",
    },
    title: { bn: "Miri Aliasing UB: Raw Ptr + `&mut` ইন্টারলিভিং", en: "Catch Stacked/Tree Borrows Aliasing UB" },
    scenario: {
      bn: "`let p = &mut x as *mut i32; let r = &mut x; *r = 2; unsafe { *p }` কেন UB?",
      en: "Why is reading `*p` UB after creating and writing through a new `&mut x`?",
    },
    options: [
      { bn: "`let r = &mut x;` এক্সক্লুসিভ বোরো তৈরি করেই পুরোনো raw pointer `p`-এর provenance/tag invalidate করে দেয়! (সমাধান: একটাই `&raw mut` lineage রাখো)", en: "Re-borrowing `&mut x` invalidates the prior raw pointer's provenance tag under Stacked/Tree Borrows!" },
      { bn: "`i32` `Copy` নয়", en: "`i32` isn't `Copy`" },
      { bn: "শুধু `debug` মোডে UB", en: "Only UB in debug mode" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "LLVM-কে `noalias` প্রমাণ দিতে Rust Stacked/Tree Borrows অনুসরণ করে — CI-তে `cargo +nightly miri test` বাধ্যতামূলক করো।",
      en: "Never interleave live `&mut` re-borrows with stale raw pointers; verify with Miri.",
    },
    xp: 60,
  },
  {
    id: "ex-rs-maybeuninit-16",
    trackId: 1,
    lessonSlug: "rust-data-layout-uninit",
    tier: "Expert",
    category: "Rust",
    title: { bn: "`MaybeUninit::zeroed().assume_init()` অন `&T`", en: "Instant UB: `zeroed()` on Types With Niches" },
    scenario: {
      bn: "কোন টাইপটিতে `unsafe { MaybeUninit::zeroed().assume_init() }` চালানো **সরাসরি Undefined Behavior**?",
      en: "For which type is `unsafe { MaybeUninit::zeroed().assume_init() }` immediate UB?",
    },
    options: [
      { bn: "`&i32` / `NonNull<u8>` / `Box<u8>` (কারণ এগুলোর null pointer bit-pattern অবৈধ!)", en: "`&i32`, `NonNull<u8>`, or `Box<u8>` (all-zero is an invalid bit pattern for non-null niches!)" },
      { bn: "`u64`", en: "`u64`" },
      { bn: "`[u8; 16]`", en: "`[u8; 16]`" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "NULL রেফারেন্স তৈরি করাটা read না করলেও সরাসরি UB — nullable পয়েন্টারে সর্বদা `Option<&T>` ব্যবহার করো।",
      en: "Even creating an all-zero `&T` or `NonNull<T>` violates validity invariants immediately.",
    },
    xp: 55,
  },
  {
    id: "ex-rs-mem-forget-17",
    trackId: 1,
    lessonSlug: "rust-production-soundness-warroom",
    tier: "Expert",
    category: "Rust",
    title: { bn: "`Drop`-এর ওপর ভরসা করে `unsafe` API লেখা!", en: "Leakpocalypse: Relying on `Drop` for Soundness" },
    scenario: {
      bn: "একটি কাস্টম `ScopedGuard<'a>` কেবল `Drop::drop`-এ ব্যাকগ্রাউন্ড থ্রেড `join()` করে। `std::mem::forget(guard)` কল করলে কী হবে?",
      en: "Your custom `ScopedGuard` borrows local stack data and only joins its thread in `Drop`. What breaks when a safe caller calls `std::mem::forget(guard)`?",
    },
    options: [
      { bn: "`mem::forget` সম্পূর্ণ safe! `Drop` না চলায় ব্যাকগ্রাউন্ড থ্রেড মুক্ত হওয়া স্ট্যাক মেমোরি পড়ে **Use-After-Free UB** ঘটাবে!", en: "`mem::forget` is safe! Skipping `Drop` lets the thread outlive the stack frame, causing **Use-After-Free UB**!" },
      { bn: "কম্পাইলার `mem::forget` আটকে দেবে", en: "Compiler forbids `mem::forget` on guards" },
      { bn: "থ্রেড স্বয়ংক্রিয়ভাবে নিরাপদে থেমে যাবে", en: "Thread exits safely automatically" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "তাই `std::thread::scope` ক্লোজার API ব্যবহার করে — যা স্কোপ শেষ না হওয়া পর্যন্ত সব থ্রেডকে জোর করে join করে।",
      en: "Sound scoped APIs enforce join guarantees structurally, never solely through `Drop`.",
    },
    xp: 60,
  },
  {
    id: "ex-rs-rpit-2024-18",
    trackId: 1,
    lessonSlug: "rust-2024-edition-deep-dive",
    tier: "Expert",
    category: "Rust",
    title: { bn: "Rust 2024 RPIT ওভার-ক্যাপচার লাইফটাইম এরর", en: "Fix Rust 2024 RPIT Over-Capture With `use<..>`" },
    scenario: {
      bn: "`fn pick<'a, 'b>(a: &'a str, _b: &'b str) -> impl Display { a }` Rust 2024-এ কলারকে `_b` ড্রপ করতে দেয় না কেন?",
      en: "In Rust 2024, why can't a caller drop the second argument while holding the `impl Display` returned by `pick`?",
    },
    options: [
      { bn: "Rust 2024-এ `impl Trait` ডিফল্টে সব ইন-স্কোপ লাইফটাইম (`'a`, `'b`) ক্যাপচার করে — `-> impl Display + use<'a>` লিখলেই `'b` মুক্ত হয়!", en: "Rust 2024 RPIT captures all in-scope lifetimes by default — narrow it explicitly to `-> impl Display + use<'a>`!" },
      { bn: "`Display` দুটি স্ট্রিং-ই ধরে রাখে", en: "`Display` retains both arguments internally" },
      { bn: "`_b` এর নাম বদলাতে হবে", en: "Rename `_b` to `b`" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "Precise capturing syntax `use<'a>` দিয়ে API-র আসল বোরো সীমানা কম্পাইলারকে স্পষ্টভাবে জানাও।",
      en: "Use `use<'a>` whenever an `impl Trait` return only borrows a subset of input lifetimes.",
    },
    xp: 55,
  },
];
