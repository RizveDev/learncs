import type { BiText, LessonData, ReadingRef } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

const REF_EMB_RUST: ReadingRef = {
  title: "The Embedded Rust Book",
  author: "Rust Embedded Working Group",
  section: t("#![no_std], HAL traits & hardware ownership", "#![no_std], HAL traits & hardware ownership"),
  isFree: true,
  url: "https://docs.rust-embedded.org/book/",
};

const REF_WASM_RUST: ReadingRef = {
  title: "Rust and WebAssembly Book",
  author: "rustwasm Working Group",
  section: t("wasm-bindgen, linear memory & size optimization", "wasm-bindgen, linear memory & size optimization"),
  isFree: true,
  url: "https://rustwasm.github.io/docs/book/",
};

const REF_SERDE: ReadingRef = {
  title: "Serde Official Documentation",
  author: "David Tolnay",
  section: t("Zero-copy deserialization, enums & attributes", "Zero-copy deserialization, enums & attributes"),
  isFree: true,
  url: "https://serde.rs/",
};

const REF_CRITERION: ReadingRef = {
  title: "Criterion.rs User Guide",
  author: "Brook Heisler",
  section: t("Statistical benchmarking & black_box", "Statistical benchmarking & black_box"),
  isFree: true,
  url: "https://bheisler.github.io/criterion.rs/book/index.html",
};

export const RUST_GAP_WAVE_B_LESSONS: LessonData[] = [
  // 1. Embedded Rust (`no_std`, `embedded-hal` & Ownership of Hardware)
  {
    slug: "rust-embedded-no-std-hal",
    stageId: 1,
    order: 185,
    codeMode: "tri-lang",
    rustCurriculumTier: 4,
    title: t(
      "Embedded Rust: `#![no_std]`, Type-State Peripheral ও `embedded-hal`",
      "Embedded Rust: `#![no_std]`, Type-State Peripherals & `embedded-hal`",
    ),
    shortTitle: t("Embedded Rust (no_std)", "Embedded Rust (no_std)"),
    summary: t(
      "OS ছাড়াই Rust! **`#![no_std]` ও `#![no_main]`**, ভুল পিন কনফিগ কম্পাইল-টাইমেই আটকানো (**Type-State Pattern**), **`embedded-hal`** ক্রস-চিপ ড্রাইভার ও **`defmt`**।",
      "Bring Rust's ownership safety to microcontrollers: `#![no_std]` vs `core`, type-state pin APIs catching wiring bugs at compile time, `embedded-hal`, and lightweight `defmt` logging.",
    ),
    readMinutes: 20,
    difficulty: "Advanced",
    prerequisites: ["rust-2024-edition-deep-dive"],
    whyItMatters: t(
      "C-তে একই UART পিন দুবার কনফিগার করলে বা `INPUT` পিনে ভুলে লিখলে রানটাইমে হার্ডওয়্যার নীরবে ভেঙে যায়! Rust-এর Ownership পেরিফেরালগুলোকে **সিঙ্গল-ওনার** বানিয়ে কম্পাইল-টাইমেই বাগ আটকে দেয়!",
      "In C, two drivers silently fighting over one GPIO pin causes hours of oscilloscope debugging. Rust's move semantics make double-claiming peripherals a compile error.",
    ),
    mentalModel: {
      heading: t("পিন = সিঙ্গল-ওনার টোকেন (`into_output()`)", "Pins & Peripherals Move Through Valid States"),
      paragraphs: [
        t(
          "**`#![no_std]`:** `std` (ফাইল, থ্রেড, হিপ) বাদ দিয়ে শুধু **`core`** ব্যবহার করে — জিরো OS, জিরো অ্যালোকেটর!",
          "**`core` Only:** `#![no_std]` drops OS-dependent `std` while keeping `Option`, `Result`, iterators, slices, and zero-cost generics.",
        ),
        t(
          "**Type-State Pattern:** `pin.into_output()` পুরোনো `Pin<Input>` কে **consume (move)** করে নতুন `Pin<Output>` ফেরত দেয় — ইনপুট পিনে `set_high()` কল করা কম্পাইলই হয় না!",
          "**Type-State:** Consuming `Pin<Input>` to return `Pin<Output>` encodes hardware mode rules right into Rust's type system with zero runtime bytes.",
        ),
      ],
      analogy: t("একটি ফিজিক্যাল প্লাগ একবারে কেবল ১টা সকেটেই লাগানো যায় (Ownership) — দুই ড্রাইভার মিলে শর্ট-সার্কিট করা অসম্ভব!", "Ownership mirrors physical hardware: one owner, one valid pin mode at a time."),
    },
    predictPuzzle: {
      prompt: t("`let led = gpio.pa5.into_output();` করার পর অন্য একটি ড্রাইভার আবার `gpio.pa5` ব্যবহার করতে চায়। কী হবে?", "Two drivers try moving `gpio.pa5` to configure it differently. What happens in Embedded Rust?"),
      answer: t("**কম্পাইল এরর (`use of moved value`)!** রানটাইমে হার্ডওয়্যার কনফ্লিক্ট হওয়ার কোনো সুযোগই নেই।", "**Compile error!** Hardware pin collisions are prevented before flashing."),
    },
    visualizerId: "rust-ownership-move",
    visualizerIntro: t("পেরিফেরাল Ownership মুভ ও লাইফসাইকেল দেখে নাও।", "See how move semantics enforce exclusive peripheral ownership."),
    codeExample: {
      title: t("Type-State GPIO Pin — Rust / C / C#", "Compile-Time State Safety — Rust / C / C#"),
      description: t("ইনপুট ও আউটপুট পিন আলাদা টাইপে রাখা (জিরো রানটাইম কস্ট)।", "Zero-sized phantom markers guarantee legal hardware calls."),
      c: {
        code: `/* In C, pin mode is just a runtime integer flag — easy to misuse! */
#include <stdio.h>
int main(void) { puts("C relies on discipline/asserts for pin modes"); return 0; }`,
        note: t("C-তে কনফিগ মিসম্যাচ রানটাইমেই ধরা পড়ে।", "Runtime checks catch errors only after flashing."),
        runCmd: "gcc cpin.c -o cpin && ./cpin",
      },
      rust: {
        code: `use core::marker::PhantomData;
struct Input; struct Output;
struct Pin<Mode> { _m: PhantomData<Mode> }
impl Pin<Input> {
    fn into_output(self) -> Pin<Output> { Pin { _m: PhantomData } }
}
impl Pin<Output> { fn set_high(&mut self) { println!("LED ON"); } }
fn main() {
    let p: Pin<Input> = Pin { _m: PhantomData };
    let mut led = p.into_output(); // p is moved!
    led.set_high();
}`,
        note: t("`PhantomData` র‍্যাম ও ফ্ল্যাশে **০ বাইট** জায়গা নেয়!", "`PhantomData` adds zero bytes and zero CPU instructions."),
        runCmd: "rustc pin.rs && ./pin",
      },
      csharp: {
        code: `// Managed analog: strong wrapper types / NanoFramework for IoT
Console.WriteLine("Zero-sized type-state is unique to AOT systems types.");`,
        note: t("IoT প্রোডাকশনে Rust `Embassy` async + `defmt` দারুণ জনপ্রিয়।", "Check out Embassy for zero-heap async embedded Rust."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("`core` > `std`", "No OS Needed"), detail: t("`#![no_std]` প্রোগ্রাম `panic_handler` নিজে ডিফাইন করে।", "Choose `panic-halt` or `panic-probe` explicitly.") },
      { title: t("`defmt` Logging", "Tiny Flash Footprint"), detail: t("স্ট্রিং ডিভাইসে না রেখে হোস্টে ডিকোড করে — RAM/Flash ৮০% বাঁচে।", "Deferred formatting keeps microcontrollers tiny.") },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("Embedded Rust", "Embedded Rust"), c: t("কম্পাইল-টাইম পিন সেফটি, Cargo", "Memory & peripheral safety"), rust: t("কিছু vendor SDK এখনো C-only", "Smaller legacy vendor ecosystem"), csharp: t("নতুন IoT/সিকিউরিটি ফার্মওয়্যার", "New safety-critical devices") },
      { label: t("Embedded C", "Embedded C"), c: t("প্রতিটি চিপেই ডে-১ SDK", "Universal vendor SDKs"), rust: t("UB ও পিন কনফ্লিক্ট ম্যানুয়ালি ঠেকাতে হয়", "Easy memory/race bugs"), csharp: t("লিগ্যাসি MCU/RTOS", "Vendor-locked boards") },
    ],
    quiz: [
      { id: "rs-em-1", question: t("`#![no_std]` ক্রেটে `panic = \"abort\"` ও একটি `#[panic_handler]` বাধ্যতামূলক কেন?", "Why must a `#![no_std]` binary define a `#[panic_handler]`?"), options: [t("Cargo বাগ", "Cargo bug"), t("OS না থাকায় প্যানিক হলে কী করবে (রিসেট/হল্ট/লগ) তা প্রোগ্রামকে ঠিক করতে হয়", "Without `std`, nothing defines default panic behavior"), t("HTTP লাগে", "Needs HTTP"), t("Heap লাগে", "Needs heap")], correctIndex: 1, explanation: t("`panic-halt` বা `panic-reset` ক্রেট বেছে নেওয়া হয়।", "Explicit panic policies keep embedded systems predictable."), },
      { id: "rs-em-2", question: t("`Pin<Input>` থেকে `Pin<Output>` করতে `PhantomData<Mode>` কত বাইট RAM নেয়?", "How many bytes of RAM does `PhantomData<Mode>` occupy at runtime?"), options: [t("8 bytes", "8B"), t("4 bytes", "4B"), t("0 bytes (Zero-Sized Type)", "0 bytes"), t("16 bytes", "16B")], correctIndex: 2, explanation: t("সম্পূর্ণ কম্পাইল-টাইম চেক — রানটাইমে অদৃশ্য!", "Zero-cost abstraction."), },
      { id: "rs-em-3", question: t("`embedded-hal` ট্র্যাটের সবচেয়ে বড় সুবিধা কী?", "Main benefit of writing sensor drivers against `embedded-hal` traits?"), options: [t("দ্রুত Wi-Fi", "Faster Wi-Fi"), t("একই সেন্সর ড্রাইভার STM32, ESP32, RP2040 — সব চিপে চলে!", "One driver works across STM32, ESP32, and RP2040"), t("No Flash", "No flash"), t("GC চালু", "Adds GC")], correctIndex: 1, explanation: t("হার্ডওয়্যার-অ্যাগনস্টিক ড্রাইভার ইকোসিস্টেম।", "Decouples drivers from MCU vendor specifics."), },
      { id: "rs-em-4", question: t("মাইক্রোকন্ট্রোলারে `format!()`/`println!()`-এর বদলে `defmt` ভালো কেন?", "Why prefer `defmt` over standard formatting in firmware?"), options: [t("রঙিন", "Colors"), t("ফরম্যাট স্ট্রিং ডিভাইস ফ্ল্যাশে না রেখে কম্প্যাক্ট ID পাঠায় — কোড সাইজ ব্যাপক কমে", "Sends compact log IDs decoded on host, saving flash & CPU"), t("JSON", "JSON"), t("Async", "Async")], correctIndex: 1, explanation: t("ছোট MCU-তে `core::fmt` একাই ২০–৫০KB ফ্ল্যাশ খেতে পারে।", "Deferred formatting cuts binary bloat dramatically."), },
    ],
    furtherReading: [REF_EMB_RUST],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("টার্ম:", "Terms:"), terms: [{ term: "PAC / HAL", meaning: t("Peripheral Access Crate (লো-লেভেল) বনাম Hardware Abstraction Layer।", "Layered embedded crate stack.") }, { term: "ZST", meaning: t("Zero-Sized Type — রানটাইমে ০ বাইট।", "Compile-time-only marker type.") }] },
      naiveExample: { heading: t("Naive: `unwrap()` প্রতিটি SPI রিডে", "Naive: Panicking on Transient Bus Noise"), intro: t("১টি গ্লিচেই পুরো ডিভাইস স্থায়ীভাবে `halt`!", "Transient sensor error bricks product."), lang: "rust", code: `/* let data = spi.read(&mut buf).unwrap(); // halts forever on glitch! */`, output: `Device frozen until physical power cycle!`, whyItFailed: [t("হার্ডওয়্যার কমিউনিকেশনে নয়েজ স্বাভাবিক — `Result` হ্যান্ডেল করে retry + watchdog রাখো।", "Always handle recoverable bus errors cleanly.")] },
      microSteps: [{ stepTitle: t("১. `#[no_std]` + Target", "1. Cross Target"), explain: t("`rustup target add thumbv7em-none-eabihf`।", "Build ARM firmware on host."), lang: "rust", code: "#![no_std]\n#![no_main]", output: "Clean bare-metal ELF", breakdown: [t("`std` ডিপেন্ডেন্সি নিষিদ্ধ।", "Enforce `default-features = false`.")] }],
      traps: [
        { title: t("Trap 1: Transitive Dep Pulling `std`", "Compile Failure on MCU"), severity: "compile-error", lang: "rust", incorrectCode: `/* serde = "1.0"  # enables std by default! */`, errorOutput: `error[E0463]: can't find crate for 'std'`, correctCode: `/* serde = { version = "1.0", default-features = false, features = ["derive"] } */`, explanation: t("সব ক্রেটে `default-features = false` দাও।", "Disable default `std` features in `no_std` crates."), },
        { title: t("Trap 2: Linking Unchecked Formatting", "Flash Overflow"), severity: "perf", lang: "rust", incorrectCode: `/* Heavy core::fmt tables inside 64KB flash chip */`, errorOutput: `region 'FLASH' overflowed by 14200 bytes`, correctCode: `/* Switch to defmt + opt-level = "z" + lto = true */`, explanation: t("সাইজ-অপ্টিমাইজড রিলিজ প্রোফাইল ও `defmt` ব্যবহার করো।", "Always optimize release profiles for flash size."), },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** `no_std` বনাম `alloc`? **Senior:** `Embassy` async কীভাবে RTOS থ্রেড স্ট্যাক ছাড়াই কম RAM-এ মাল্টি-টাস্কিং দেয়? **Staff+:** লিগ্যাসি C SDK-র সাথে Rust `bindgen` দিয়ে ধাপে ধাপে মাইগ্রেশন কীভাবে করবে?", "**Staff+:** Embassy compiles async futures into tiny static state machines, cutting per-task RAM drastically.") }], checklist: [t("`default-features = false`।", "Clean `no_std` tree."), t("No blind `.unwrap()`।", "Recoverable bus errors.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Type-State LED Driver", "Mini Challenge: Zero-Cost State Machine"), prompt: t("`Off → On → Blinking` স্টেট ট্রানজিশন `PhantomData` দিয়ে লিখো যেখানে `Off` অবস্থায় `stop_blink()` কম্পাইল হবে না।", "Implement a type-state LED controller enforcing legal transitions at compile time."), hint: t("প্রতি মেথডে `self` move করো।", "Return the next `Led<NextState>`."), lang: "rust", sampleSolution: `// struct Led<S>(PhantomData<S>); impl Led<Off> { fn turn_on(self) -> Led<On> }`, variationTwists: [{ title: t("Hardware Mock", "Host Test"), prompt: t("`embedded-hal-mock` দিয়ে হোস্ট মেশিনে টেস্ট চালানোর ধারণা লেখো।", "Test drivers without hardware.") }] },
      nextBridge: { text: t("এবার Rust-কে ব্রাউজার ও এজ সার্ভারে নাও: **WebAssembly (`wasm-bindgen` ও Size Tuning)**!", "Next: compile Rust to WebAssembly, minimize JS↔Wasm boundary cost, and shrink binaries!"), nextSlug: "rust-webassembly-wasm-bindgen", nextTitle: t("Rust & WebAssembly", "Rust & WebAssembly") },
    },
  },

  // 2. Rust & WebAssembly (`wasm-bindgen`, Linear Memory & Optimization)
  {
    slug: "rust-webassembly-wasm-bindgen",
    stageId: 1,
    order: 186,
    codeMode: "tri-lang",
    rustCurriculumTier: 4,
    title: t(
      "Rust ও WebAssembly (Wasm): `wasm-bindgen`, Linear Memory ও সাইজ অপ্টিমাইজেশন",
      "Rust & WebAssembly: `wasm-bindgen`, Boundary Cost & Size Optimization",
    ),
    shortTitle: t("Rust & WebAssembly", "Rust & WebAssembly"),
    summary: t(
      "ব্রাউজার ও এজ কম্পিউটে নেটিভ স্পিড! **`wasm32-unknown-unknown`**, **`wasm-bindgen`**, **JS ↔ Wasm সিরিয়ালাইজেশন ওভারহেড ফাঁদ**, ও **`opt-level = \"z\"` + `wasm-opt`** দিয়ে বাইনারি ছোট করা।",
      "Ship fast Rust inside browsers & edge runtimes: `wasm-bindgen` bindings, avoiding chatty JS↔Wasm boundary copies, linear memory quirks, and binary shrinking with `wasm-opt`.",
    ),
    readMinutes: 18,
    difficulty: "Intermediate",
    prerequisites: ["rust-functions-ownership-move"],
    whyItMatters: t(
      "একটি ছোট ফাংশনকে JS লুপ থেকে ১০ লাখ বার Wasm-এ ডাকলে **JS ↔ Wasm ব্রিজ কস্টের কারণে এটি পিওর JS-এর চেয়েও স্লো হয়!** বর্ডার ক্রস কমাও — পুরো ব্যাচ একবারে পাঠাও!",
      "Chatty per-item calls across the JS↔Wasm boundary erase Wasm speedups. Batch work inside linear memory and trim binary bloat before shipping to browsers.",
    ),
    mentalModel: {
      heading: t("দ্বীপের সেতু (JS Heap ↔ Wasm Linear Memory)", "Two Heaps Connected by a Narrow Bridge"),
      paragraphs: [
        t(
          "**Linear Memory:** Wasm সরাসরি JS অবজেক্ট বা DOM ধরতে পারে না! স্ট্রিং/অ্যারে পাস করতে Wasm মেমোরিতে UTF-8 কপি করতে হয়। এজন্যই **coarse-grained batch API** দ্রুত।",
          "**Boundary Copy:** Crossing between JS GC heap and Wasm linear memory copies strings/objects—do big chunks of work per call.",
        ),
        t(
          "**Size Optimization:** Rust-এর ডিফল্ট প্যানিক ফরম্যাটিং ও ডিব্যাগার বাইনারি বড় করে। `lto = true`, `opt-level = \"z\"`, `codegen-units = 1`, এবং `wasm-opt -Oz` দিয়ে ৬০–৮০% ছোট হয়!",
          "**Shrinking:** Combine LTO, `opt-level = \"z\"`, strip symbols, and `wasm-opt -Oz` for snappy browser downloads.",
        ),
      ],
      analogy: t("১টি বড় ট্রাকে (Batch call) ১০০ বাক্স পাঠানো সস্তা; ১০০ বার খালি হাতে সেতু পার হওয়া (Chatty calls) ভীষণ স্লো!", "Carry the whole batch across the bridge once instead of one brick at a time."),
    },
    predictPuzzle: {
      prompt: t("ইমেজ পিক্সেল ফিল্টারের জন্য JS-এ `for (i = 0; i < 1000000; i++) wasm.blurPixel(p[i])` চালালে পিওর JS-এর চেয়ে স্লো হচ্ছে কেন?", "Calling `wasm.blurPixel(pixel)` 1M times in a JS loop runs slower than plain JS. Why?"),
      answer: t("**JS ↔ Wasm ব্রিজ ওভারহেড!** পুরো `Uint8Array` বাফার একবারে Wasm-এ দিয়ে Rust-এর ভেতরেই লুপ চালাও!", "**1M boundary crossings!** Move the loop *inside* Rust and pass the pixel slice once."),
    },
    visualizerId: "byte-memory",
    visualizerIntro: t("কন্টিনিউয়াস লিনিয়ার মেমোরি ও বাফার লেআউট দেখে নাও।", "Picture Wasm's contiguous linear memory array."),
    codeExample: {
      title: t("Batch Slice Processing — Rust / C / C#", "Coarse-Grained Wasm Export — Rust / C / C#"),
      description: t("প্রতি পিক্সেল নয় — পুরো স্লাইস একবারে প্রসেস করো।", "Batch mutations in linear memory for maximum speedup."),
      c: {
        code: `#include <stdint.h>
void invert_buf(uint8_t *buf, int n) { for (int i = 0; i < n; i++) buf[i] ^= 255; }
int main(void) { uint8_t b[] = {0, 100, 255}; invert_buf(b, 3); return 0; }`,
        note: t("Emscripten/Wasm-এও একই ব্যাচ নিয়ম প্রযোজ্য।", "Same batch rule applies to C/C++ Wasm."),
        runCmd: "gcc w.c -o w && ./w",
      },
      rust: {
        code: `// #[wasm_bindgen]
pub fn invert_buf(pixels: &mut [u8]) {
    for p in pixels.iter_mut() { *p = 255 - *p; }
}
fn main() { let mut b = [0u8, 100, 255]; invert_buf(&mut b); println!("{b:?}"); }`,
        note: t("`#[wasm_bindgen]` স্বয়ংক্রিয়ভাবে টাইপস্ক্রিপ্ট `.d.ts` জেনারেট করে!", "`wasm-bindgen` outputs clean TypeScript bindings automatically."),
        runCmd: "rustc w.rs && ./w",
      },
      csharp: {
        code: `// Blazor WebAssembly also compiles .NET IL to Wasm
byte[] b = [0, 100, 255];
for (int i = 0; i < b.Length; i++) b[i] ^= 255;
Console.WriteLine(string.Join(",", b));`,
        note: t("ক্লোজড-লুপ ইমেজ/অডিও/ক্রিপ্টো-তে Rust Wasm-এর ডাউনলোড সাইজ খুব ছোট।", "Rust Wasm produces tiny KB-sized bundles without a heavy GC runtime."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("Batch Calls Only", "Respect the Boundary"), detail: t("লুপ JS-এ নয়, Rust-এর ভেতরে রাখো।", "Minimize JS↔Wasm call frequency.") },
      { title: t("Trim Bundle Size", "`wasm-opt -Oz`"), detail: t("`Cargo.toml` এ `lto = true`, `opt-level = \"z\"`।", "Always inspect `.wasm.gz` size in CI.") },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("Rust → Wasm", "Rust Wasm"), c: t("ক্ষুদ্র বাইনারি (KB), নেটিভ স্পিড, GC নেই", "Tiny size, deterministic"), rust: t("DOM সরাসরি ছোঁয়া যায় না, কপি কস্ট", "JS bridge overhead"), csharp: t("Figma/CSV/ইমেজ/এজ কম্পিউট", "CPU-heavy client modules") },
      { label: t("Pure JS / TS", "Plain JS/TS"), c: t("জিরো লোড টাইম, সরাসরি DOM", "Instant DOM access"), rust: t("হাই-CPU কাজে GC পজ ও কম স্পিড", "GC spikes on raw bytes"), csharp: t("সাধারণ UI ও API কল", "Standard UI apps") },
    ],
    quiz: [
      { id: "rs-wa-1", question: t("Wasm ফাংশনে বড় ডেটা পাঠানোর সেরা উপায় কোনটি?", "Fastest way to transform a 4MB image in Rust Wasm from JS?"), options: [t("প্রতি পিক্সেল আলাদা কল", "Per-pixel calls"), t("পুরো বাফার একবারে পাঠিয়ে Rust-এ লুপ চালানো", "Send the buffer once and loop inside Rust"), t("JSON.stringify", "JSON strings"), t("Base64", "Base64")], correctIndex: 1, explanation: t("ব্রিজ কস্ট এড়াতে সবসময় coarse-grained API বানাও।", "Batch boundary crossings."), },
      { id: "rs-wa-2", question: t("Rust Wasm বাইনারির সাইজ কমাতে `Cargo.toml`-এ কোন অপশন সাহায্য করে?", "Which Cargo release setting aggressively shrinks `.wasm` size?"), options: [t("`opt-level = \"z\"` + `lto = true`", "`opt-level = \"z\"` + `lto = true`"), t("`debug = true`", "`debug = true`"), t("`panic = \"unwind\"`", "unwind"), t("`codegen-units = 256`", "256 units")], correctIndex: 0, explanation: t("সাথে `wasm-opt -Oz` চালালে আরও ছোট হয়।", "Combine with `wasm-opt -Oz`."), },
      { id: "rs-wa-3", question: t("Wasm মডিউল কি সরাসরি ব্রাউজার DOM (`document.getElementById`) ম্যানিপুলেট করতে পারে?", "Can WebAssembly directly mutate the browser DOM without JS imports?"), options: [t("হ্যাঁ", "Yes"), t("না — এখনো JS/host binding (`wasm-bindgen`) দিয়েই DOM ডাকতে হয়", "No—it must call imported JS host functions"), t("শুধু Chrome-এ", "Chrome only"), t("শুধু SVG", "SVG only")], correctIndex: 1, explanation: t("DOM কাজ JS-এ এবং ভারী কম্পিউট Wasm-এ রাখা সেরা আর্কিটেকচার।", "Keep DOM orchestration in JS and compute in Wasm."), },
      { id: "rs-wa-4", question: t("ব্রাউজার মেইন থ্রেড ব্লক না করে ভারী Wasm কীভাবে চালাবে?", "How do you run a 2-second Wasm task without freezing browser animations/clicks?"), options: [t("`async` লিখলেই", "Add `async`"), t("একটি **Web Worker**-এ Wasm লোড করো", "Run Wasm inside a Web Worker"), t("`setTimeout(0)`", "setTimeout"), t("CSS animation", "CSS")], correctIndex: 1, explanation: t("Web Worker মেইন UI থ্রেড ৬০FPS রাখে।", "Offload heavy Wasm compute to Web Workers."), },
    ],
    furtherReading: [REF_WASM_RUST],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("Wasm টার্ম:", "Terms:"), terms: [{ term: "Linear Memory", meaning: t("Wasm-এর নিজস্ব ফ্ল্যাট `ArrayBuffer` মেমোরি।", "Contiguous byte array shared with JS.") }, { term: "WASI", meaning: t("ব্রাউজারের বাইরে সার্ভার/এজে Wasm চালানোর স্ট্যান্ডার্ড।", "System interface for server-side Wasm.") }] },
      naiveExample: { heading: t("Naive: প্রতি পিক্সেল JS→Wasm কল + `serde_json`", "Naive: Chatty Boundary & Heavy JSON"), intro: t("কপি ও সিরিয়ালাইজেশনে ৯০% সময় নষ্ট।", "Slower than vanilla JS."), lang: "rust", code: `/* 1M calls: wasm.process_one(js_obj) */`, output: `320ms (plain JS did it in 45ms!)`, whyItFailed: [t("বাফার একবারে দিয়ে `&mut [u8]` বা `Float32Array` এ কাজ করো।", "Batch data and avoid per-call serialization.")] },
      microSteps: [{ stepTitle: t("১. `wasm-pack` Build", "1. Build Module"), explain: t("`wasm-pack build --target web --release`।", "Outputs `.wasm`, `.js`, `.d.ts`."), lang: "rust", code: "wasm-pack build --target web --release", output: "pkg/my_lib_bg.wasm", breakdown: [t("পরে `wasm-opt -Oz` চালাও।", "Measure gzipped KB.")] }],
      traps: [
        { title: t("Trap 1: Blocking Browser UI Thread", "Frozen Tab"), severity: "perf", lang: "rust", incorrectCode: `/* Run 500ms Wasm PDF parse directly on window main thread */`, errorOutput: `Browser shows 'Page Unresponsive' banner`, correctCode: `/* Spawn Web Worker and postMessage transferable ArrayBuffer */`, explanation: t("Transferable buffer জিরো-কপিতে Worker-এ যায়।", "Run heavy Wasm off the UI thread."), },
        { title: t("Trap 2: Returning Huge Strings Repeatedly", "UTF-16 ↔ UTF-8 Churn"), severity: "perf", lang: "rust", incorrectCode: `/* Return large JS strings on every frame tick */`, errorOutput: `Frequent encoding/GC pauses`, correctCode: `/* Keep state inside Wasm linear memory; export typed-array view */`, explanation: t("স্ট্রিং ট্রান্সকোডিং JS-এর UTF-16 ও Rust-এর UTF-8 এর মধ্যে খরচ বাড়ায়।", "Prefer numeric typed arrays across the boundary."), },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** `wasm-bindgen` বনাম raw `extern \"C\"`? **Senior:** `SharedArrayBuffer` ও COOP/COEP হেডার ছাড়া Wasm pthreads কেন চলে না? **Staff+:** Cloudflare Workers/Fermyon Spin-এ WASI sandboxed plugin architecture কীভাবে ডিজাইন করবে?", "**Staff+:** Wasm provides sub-millisecond cold starts and capability-based sandboxing for multi-tenant edge plugins.") }], checklist: [t("Batch boundary API।", "Minimal bridge calls."), t("`.wasm.gz` size checked।", "Trimmed release build.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Zero-Copy Wasm Filter", "Mini Challenge: Batch Byte Transform"), prompt: t("একটি `&mut [u8]` বাফারে গ্রেস্কেল/XOR ট্রান্সফর্ম লিখে `Cargo.toml` সাইজ প্রোফাইল কনফিগার করো।", "Expose a batch byte transform and configure `lto`/`opt-level = \"z\"`."), hint: t("লুপ Rust-এ রাখো।", "Keep API coarse-grained."), lang: "rust", sampleSolution: `// [profile.release] lto = true; opt-level = "z"; codegen-units = 1`, variationTwists: [{ title: t("Worker Wrapper", "Async API"), prompt: t("JS-এ Transferable `ArrayBuffer` দিয়ে Web Worker-এ পাঠাও।", "Keep UI thread 60FPS.") }] },
      nextBridge: { text: t("এবার Rust-এর সবচেয়ে জনপ্রিয় ইকোসিস্টেম ক্রেট: **Serde (Zero-Copy, Enum Traps ও DoS Defense)**!", "Next: Serde internals, zero-copy `&'de str` / `Cow`, enum tagging pitfalls, and schema evolution!"), nextSlug: "rust-serde-zero-copy-evolution", nextTitle: t("Serde & Zero-Copy", "Serde & Zero-Copy") },
    },
  },

  // 3. Serde (Zero-Copy Deserialization, Enum Tagging & DoS Traps)
  {
    slug: "rust-serde-zero-copy-evolution",
    stageId: 1,
    order: 187,
    codeMode: "tri-lang",
    rustCurriculumTier: 4,
    title: t(
      "Rust Serde মাস্টারি: Zero-Copy (`&'de str`/`Cow`), Enum Tagging ফাঁদ ও Schema Evolution",
      "Rust Serde: Zero-Copy (`&'de str`/`Cow`), Enum Traps & Evolution",
    ),
    shortTitle: t("Serde & Zero-Copy", "Serde & Zero-Copy"),
    summary: t(
      "সাধারণ `#[derive(Deserialize)]`-এর বাইরে: **`Cow<'de, str>`** দিয়ে এস্কেপ-সেফ zero-copy পার্সিং, **`#[serde(tag/flatten)]` পারফরম্যান্স ও বাগ ফাঁদ**, `deny_unknown_fields` বনাম ব্যাকওয়ার্ড কম্প্যাটিবিলিটি, এবং ডিপ JSON **DoS লিমিট**!",
      "Go beyond basic derives: borrow strings zero-copy with `Cow<'de, str>`, avoid `#[serde(flatten)]`/`untagged` traps, evolve API schemas safely, and stop deeply nested JSON DoS attacks.",
    ),
    readMinutes: 20,
    difficulty: "Intermediate",
    prerequisites: ["rust-lifetimes-mastery"],
    whyItMatters: t(
      "`&'de str` লিখলেই JSON স্ট্রিং-এ `\\n` বা `\\\"` এলে **ডিসিরিয়ালাইজেশন ফেইল করে!** আর `#[serde(flatten)]` দিলে পুরো অবজেক্ট অপ্রয়োজনীয় হিপ ম্যাপে বাফার হয়ে স্পিড ৫× কমে যায়!",
      "Borrowing `&'de str` breaks silently on escaped JSON characters, while naive `#[serde(flatten)]` kills zero-copy and adds hidden allocations.",
    ),
    mentalModel: {
      heading: t("ধার নেওয়া (`&str`) বনাম দরকার হলেই কপি (`Cow<'de, str>`)", "Borrow When Clean, Allocate Only When Escaped"),
      paragraphs: [
        t(
          "**`#[serde(borrow)] Cow<'de, str>`:** JSON স্ট্রিংয়ে কোনো এস্কেপ (`\\n`, `\\\"`) না থাকলে **জিরো-কপি ধার নেয়**, আর এস্কেপ থাকলে কেবল তখনই নতুন `String` বানায়!",
          "**`Cow<'de, str>`:** Gives zero-copy speed on 99% normal strings without crashing on escaped characters.",
        ),
        t(
          "**Schema Evolution:** প্রোডাকশন API-তে `#[serde(deny_unknown_fields)]` সাবধানে দাও — নতুন ক্লায়েন্ট বা ভবিষ্যৎ ভার্সন ১টি অতিরিক্ত ফিল্ড পাঠালেই পুরোনো সার্ভিস ভেঙে যায়!",
          "**Postel's Law vs Strict Edge:** Avoid blindly adding `deny_unknown_fields` on internal/evolving event schemas where new fields roll out gradually.",
        ),
      ],
      analogy: t("`Cow` হলো লাইব্রেরির বই: নোট লাগলে না হলে ফটোকপি করবে না (`Borrowed`), দাগ দিতে হলেই শুধু কপি (`Owned`)!", "Borrow straight from the input buffer; copy only if unescaping forces mutation."),
    },
    predictPuzzle: {
      prompt: t("`struct Msg<'a> { text: &'a str }` এর মধ্যে `{\"text\": \"hello\\nworld\"}` ডিসিরিয়ালাইজ করলে কী হবে?", "Deserializing `{\"text\": \"hello\\nworld\"}` into `struct Msg<'a> { text: &'a str }` does what?"),
      answer: t("**রানটাইম এরর (`invalid type: string, expected borrowed string`)!** `\\n` আন-এসকেপ করতে নতুন বাফার লাগে — **`#[serde(borrow)] text: Cow<'de, str>`** ব্যবহার করো!", "**Error!** Escaped characters can't be borrowed verbatim—use `#[serde(borrow)] Cow<'a, str>`."),
    },
    visualizerId: "rust-ownership-move",
    visualizerIntro: t("বোরোইং ও ইনপুট বাফার লাইফটাইম সম্পর্ক দেখে নাও।", "Connect Serde `'de` lifetimes to standard Rust borrowing."),
    codeExample: {
      title: t("Zero-Copy `Cow` & Tagged Enum — Rust / C / C#", "Safe Serde Patterns — Rust / C / C#"),
      description: t("এস্কেপ-সেফ `Cow<'a, str>` ও এক্সপ্লিসিট অ্যাডজ্যাসেন্ট/ইন্টারনাল ট্যাগড Enum।", "Borrow safely with `Cow` and avoid ambiguous `untagged` enums."),
      c: {
        code: `/* C requires manual JSON parsing (yyjson/cJSON) + careful free() */
#include <stdio.h>
int main(void) { puts("yyjson offers fast zero-copy DOM parsing in C"); return 0; }`,
        note: t("C-তেও ম্যালফর্মড JSON বা নেস্টেড বোমা চেক করা জরুরি।", "Enforce max depth & size limits in every parser."),
        runCmd: "gcc sj.c -o sj && ./sj",
      },
      rust: {
        code: `use std::borrow::Cow;
// #[derive(Deserialize)]
struct Msg<'a> {
    // #[serde(borrow)]
    text: Cow<'a, str>,
}
fn main() {
    let m = Msg { text: Cow::Borrowed("clean") };
    println!("borrowed={}", matches!(m.text, Cow::Borrowed(_)));
}`,
        note: t("`#[serde(tag = \"type\")]` দিলে `untagged`-এর চেয়ে অনেক দ্রুত ও পরিষ্কার এরর মেসেজ পাওয়া যায়!", "Prefer internally/adjacently tagged enums over `untagged` for clear errors and speed."),
        runCmd: "rustc sj.rs && ./sj",
      },
      csharp: {
        code: `// .NET System.Text.Json source generators mirror Serde's zero-reflection speed!
Console.WriteLine("Use [JsonSerializable] source gen for AOT & speed in .NET.");`,
        note: t("Serde-র মতোই System.Text.Json Source Gen রিফ্লেকশন ছাড়া কম্পাইল-টাইমে কোড বানায়।", "Both Rust Serde and .NET STJ SourceGen eliminate runtime reflection."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("`Cow<'de, str>` > `&'de str`", "Escape-Safe Zero-Copy"), detail: t("সাধারণ স্ট্রিংয়ে জিরো কপি, এস্কেপে অটো fallback।", "Prevents mysterious prod crashes on `\\n` or `\\\"`.") },
      { title: t("`#[serde(flatten)]` সাবধানে", "Avoid Hot-Path Overhead"), detail: t("অজানা ফিল্ড বাফার করতে হিপে ম্যাপ বানায় ও `deny_unknown_fields`-এর সাথে কাজ করে না।", "Flatten breaks streaming zero-copy parsing.") },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("`Cow<'de, str>`", "Cow<'de, str>"), c: t("জিরো-কপি + এস্কেপ সেফ", "Fast & escape-safe"), rust: t("ইনপুট বাফার লাইফটাইম বাঁধে", "Tied to input buffer"), csharp: t("হাই-RPS JSON/Kafka কনজিউমার", "Hot deserialization paths") },
      { label: t("`String` (Owned)", "Owned String"), c: t("সহজ `'static` লাইফটাইম", "Simple ownership"), rust: t("প্রতি ফিল্ডে হিপ অ্যালোকেশন", "Allocates every field"), csharp: t("লং-লিভড কনফিগ/ডোমেইন মডেল", "Config & stored entities") },
    ],
    quiz: [
      { id: "rs-sd-1", question: t("JSON `\"a\\nb\"` কে `&'de str`-এ ডিসিরিয়ালাইজ করতে গেলে কী হয়?", "What happens when deserializing `\"a\\nb\"` into `&'de str` with `serde_json`?"), options: [t("সফল হয়", "Works"), t("ফেইল করে — এস্কেপ সিকোয়েন্স আন-এসকেপ করতে `Cow<'de, str>` বা `String` লাগে", "Fails because unescaping requires allocating new bytes"), t("`\\n` মুছে দেয়", "Strips \\n"), t("UB", "UB")], correctIndex: 1, explanation: t("`#[serde(borrow)] Cow<'de, str>` দুটোই সামলায়।", "Use `Cow` when borrowing JSON strings."), },
      { id: "rs-sd-2", question: t("`#[serde(flatten)]` এর সবচেয়ে বড় ২টি সীমাবদ্ধতা কী?", "Two well-known drawbacks of `#[serde(flatten)]`?"), options: [t("শুধু int নেয়", "Ints only"), t("সব ফিল্ড মধ্যবর্তী ম্যাপে বাফার হয় (স্লো/নো zero-copy) ও `deny_unknown_fields`-এর সাথে ইনকম্প্যাটিবল", "Buffers into an internal map (slower, breaks zero-copy) & incompatible with `deny_unknown_fields`"), t("JSON ভাঙে", "Broken JSON"), t("No enums", "No enums")], correctIndex: 1, explanation: t("হট-পাথে নেস্টেড ফিল্ড ফ্ল্যাটেনের বদলে স্পষ্ট স্ট্রাক্ট রাখো।", "Reserve `flatten` for low-QPS config structs."), },
      { id: "rs-sd-3", question: t("Kafka/ইভেন্ট স্কিমায় `#[serde(deny_unknown_fields)]` দেওয়া কেন ঝুঁকিপূর্ণ?", "Why can `#[serde(deny_unknown_fields)]` break rolling deployments on event consumers?"), options: [t("ধীর", "Slower"), t("প্রডিউসার নতুন অপশনাল ফিল্ড যোগ করলেই পুরোনো কনজিউমার ক্র্যাশ করবে!", "Old consumers reject messages carrying newly added optional fields"), t("বাইনারি বড়", "Bigger binary"), t("TLS ফেইল", "TLS fails")], correctIndex: 1, explanation: t("ইভেন্ট ইভোলিউশনে অজানা ফিল্ড ইগনোর করাই স্ট্যান্ডার্ড।", "Allow additive unknown fields for backward compatibility."), },
      { id: "rs-sd-4", question: t("`#[serde(untagged)]` বনাম `#[serde(tag = \"kind\")]` — কোনটি ভালো এরর মেসেজ ও গতি দেয়?", "Which enum tagging gives faster parsing and much clearer errors?"), options: [t("`untagged`", "`untagged`"), t("`tag = \"kind\"` (explicit discriminator)", "`tag = \"kind\"`"), t("দুটো সমান", "Same"), t("`flatten`", "`flatten`")], correctIndex: 1, explanation: t("`untagged` প্রতিটি ভ্যারিয়েন্ট একে একে ট্রাই করে ও এরর মেসেজ অস্পষ্ট করে।", "Explicit tags dispatch immediately with clear errors."), },
    ],
    furtherReading: [REF_SERDE],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("Serde টার্ম:", "Terms:"), terms: [{ term: "Zero-Copy", meaning: t("নতুন হিপ কপি না করে মূল বাফার রেফারেন্স করা।", "Borrowing directly from input bytes.") }, { term: "Recursion Limit", meaning: t("`[[[[...]]]]` JSON বোমা ঠেকাতে নেস্টিং সীমা (ডিফল্ট 128)।", "Protects stack from deep JSON bombs.") }] },
      naiveExample: { heading: t("Naive: `u64` / `serde_json::Value` দিয়ে সব পার্স", "Naive: Blindly Parsing Into `serde_json::Value`"), intro: t("RAM ৩× বাড়ে ও টাইপ-সেফটি হারায়।", "Allocates BTreeMaps/Strings for every node."), lang: "rust", code: `/* let v: serde_json::Value = serde_json::from_slice(big_payload)?; */`, output: `Heavy GC-like heap churn & slow lookup`, whyItFailed: [t("টাইপড স্ট্রাক্ট (`#[derive(Deserialize)]`) অনেক দ্রুত ও কম RAM খায়।", "Always deserialize directly into typed structs.")] },
      microSteps: [{ stepTitle: t("১. `Cow` + Explicit Tag", "1. Fast Tagged Struct"), explain: t("বোরোইং `Cow` + `#[serde(default)]` নতুন ফিল্ডের জন্য।", "Safe additive schema changes."), lang: "rust", code: "#[serde(default)] retries: u32,", output: "Backward-compatible defaults", breakdown: [t("পুরোনো JSON-এ ফিল্ড না থাকলেও ক্র্যাশ নয়।", "Safe rolling deploys.")] }],
      traps: [
        { title: t("Trap 1: Deeply Nested JSON Bombs", "Stack Overflow DoS"), severity: "security", lang: "rust", incorrectCode: `/* deserializer.disable_recursion_limit(); // dangerous on public API! */`, errorOutput: `Stack overflow from 10KB crafted '[' payload`, correctCode: `/* Keep default recursion limit (128) + cap body bytes at HTTP edge */`, explanation: t("পাবলিক ইনপুটে কখনোই recursion limit বন্ধ করবে না।", "Cap both body size and nesting depth."), },
        { title: t("Trap 2: `#[serde(rename_all)]` Mismatch", "Silent Default Fallback"), severity: "crash", lang: "rust", incorrectCode: `/* Struct uses snake_case, client sends camelCase with #[serde(default)] */`, errorOutput: `Field silently falls back to 0/false/empty!`, correctCode: `/* Add #[serde(rename_all = \"camelCase\")] + contract tests */`, explanation: t("রিনেম ও ডিফল্ট একসাথে ভুল হলে নীরবে ০ পড়ে যায়।", "Always write round-trip snapshot tests."), },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** `DeserializeOwned` বনাম `Deserialize<'de>`? **Senior:** Protobuf/Postcard/Bincode বনাম JSON কোন ওয়ার্কলোডে কত CPU বাঁচায়? **Staff+:** `serde_ignored` দিয়ে প্রোডাকশনে অপ্রত্যাশিত/typo ফিল্ডগুলো লগ করে নীরব ডেটা-লস কীভাবে ধরবে?", "**Staff+:** Use `serde_ignored` in staging/telemetry to catch client field typos without breaking forward compatibility.") }], checklist: [t("No `disable_recursion_limit()`।", "DoS-safe."), t("`Cow` for escaped strings।", "Zero-copy safe.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Backward-Safe Event Enum", "Mini Challenge: Tagged Event Schema"), prompt: t("`#[serde(tag = \"type\")]` ও `#[serde(default)]` দিয়ে `OrderCreated` / `OrderCancelled` ইভেন্ট স্কিমা ডিজাইন করো।", "Define a version-friendly Serde enum with explicit tag and additive default fields."), hint: t("`deny_unknown_fields` দেবে না।", "Test deserializing both clean & escaped strings."), lang: "rust", sampleSolution: `// #[serde(tag = "type")] enum Event { OrderCreated { id: u64, #[serde(default)] note: String } }`, variationTwists: [{ title: t("Unknown Type", "Graceful Fallback"), prompt: t("`#[serde(other)] Unknown` দিয়ে ভবিষ্যৎ ইভেন্ট ক্র্যাশ ছাড়াই ধরো।", "Safe forward compatibility.") }] },
      nextBridge: { text: t("এবার Rust-এ পারফরম্যান্স **অনুমান নয় — পরিসংখ্যান দিয়ে মাপো**: **Criterion.rs Benchmarking**!", "Next: defeat benchmark lies with Criterion.rs, `black_box`, outlier stats, and flamegraphs!"), nextSlug: "rust-criterion-benchmarking-perf", nextTitle: t("Criterion Benchmarking", "Criterion Benchmarking") },
    },
  },

  // 4. Criterion.rs Benchmarking & Statistical Perf
  {
    slug: "rust-criterion-benchmarking-perf",
    stageId: 1,
    order: 188,
    codeMode: "tri-lang",
    rustCurriculumTier: 4,
    title: t(
      "Rust Criterion.rs Benchmarking: `black_box`, Outlier পরিসংখ্যান ও Compiler Lies",
      "Rust Benchmarking with Criterion.rs: `black_box`, Stats & Flamegraphs",
    ),
    shortTitle: t("Criterion Benchmarking", "Criterion Benchmarking"),
    summary: t(
      "`Instant::now()`-এর ভুল ফলাফল থেকে বাঁচো! **Dead-Code Elimination**, **`std::hint::black_box`**, **Criterion.rs** warmup/regression detection, এবং **cargo-flamegraph**!",
      "Stop trusting flawed microbenchmarks: prevent dead-code elimination with `std::hint::black_box`, interpret Criterion.rs statistical confidence intervals, and pinpoint hot loops with flamegraphs.",
    ),
    readMinutes: 18,
    difficulty: "Intermediate",
    prerequisites: ["rust-2024-edition-deep-dive"],
    whyItMatters: t(
      "কম্পাইলার (`LLVM -O3`) যদি দেখে তোমার বেঞ্চমার্কের আউটপুট কোথাও ব্যবহার হচ্ছে না, সে **পুরো ফাংশন মুছে ফেলে `0.3 ns` দেখায়!** Criterion ও `black_box` এই মিথ্যা দূর করে!",
      "Optimizing compilers happily delete unused benchmark code and constant-fold fixed inputs—reporting fake sub-nanosecond wins.",
    ),
    mentalModel: {
      heading: t("একবার দৌড় (`Instant::now()`) নয় — ১০০টি ওয়ার্ম-আপড ট্রায়াল (Criterion)", "Statistical Confidence Beats One Lucky Run"),
      paragraphs: [
        t(
          "**`black_box(x)`:** কম্পাইলারকে বলে *‘এই মানটা কোথা থেকে এল বা কোথায় যাবে তুমি জানো না — কোড মুছবে না বা আগেই ক্যালকুলেট করবে না!’*",
          "**`std::hint::black_box`:** An opaque optimization barrier stopping LLVM from constant-folding inputs or deleting unused outputs.",
        ),
        t(
          "**Regression Detection:** Criterion আগের বেসলাইনের সাথে **t-test / bootstrap confidence interval** মিলিয়ে বলে: *‘+4.2% slower (statistically significant)’* নাকি কেবল OS নয়েজ!",
          "**Criterion Stats:** Runs warmup iterations, measures sample distributions, flags outliers, and compares strictly against saved baselines.",
        ),
      ],
      analogy: t("দৌড়ের ১ বার স্টপওয়াচ চেপে রেকর্ড ঘোষণা করা ভুল (বাতাস/জুতার কারণে ভাগ্য ভালো হতে পারে); Criterion ১০০ বার দৌড়ে গড়, নয়েজ ও আসল উন্নতি আলাদা করে!", "One stopwatch click measures luck; Criterion measures statistical truth."),
    },
    predictPuzzle: {
      prompt: t("বেঞ্চমার্কে `let _ = fib(30);` লিখে `--release` এ চালালে `0.4 ns` দেখাল! আসল `fib(30)` করতে মিলিসেকেন্ড লাগে — কেন এমন হলো?", "Benchmarking `let _ = fib(30);` in release mode reports `0.4 ns`. Why?"),
      answer: t("**Dead-code elimination / Constant folding!** LLVM দেখেছে ফলাফল ব্যবহৃত হচ্ছে না — তাই পুরো কলটাই মুছে ফেলেছে! **`black_box(fib(black_box(30)))`** দাও।", "**Dead-code elimination!** Wrap both input and output in `std::hint::black_box`!"),
    },
    visualizerId: "big-o",
    visualizerIntro: t("সত্যিকারের অ্যালগরিদম গ্রোথ ও কনস্ট্যান্ট-ফ্যাক্টর তুলনা দেখে নাও।", "Compare asymptotic scaling alongside real measured timings."),
    codeExample: {
      title: t("Preventing Dead-Code Lies — Rust / C / C#", "Benchmark Barrier (`black_box`) — Rust / C / C#"),
      description: t("Criterion-এ ইনপুট ও আউটপুট দুটোই `black_box`-এ মোড়া বাধ্যতামূলক।", "Wrap inputs & outputs so optimizers cannot cheat."),
      c: {
        code: `/* Google Benchmark uses benchmark::DoNotOptimize(x) for the exact same barrier */
#include <stdio.h>
int main(void) { puts("Always benchmark with -O3 + warmups + DoNotOptimize!"); return 0; }`,
        note: t("C/C++-এ Google Benchmark ও Linux `perf` একই কাজ করে।", "Use Google Benchmark in C++ or `hyperfine` for CLIs."),
        runCmd: "gcc -O2 bench.c -o bench && ./bench",
      },
      rust: {
        code: `use std::hint::black_box;
fn sum(xs: &[u64]) -> u64 { xs.iter().sum() }
fn main() {
    let data = vec![1u64; 10_000];
    let out = black_box(sum(black_box(&data)));
    println!("sum={out}");
}`,
        note: t("কখনোই `--release` ছাড়া বেঞ্চমার্ক করবে না (ডিবাগ বিল্ডে ১০–১০০× স্লো!)।", "Debug builds lie massively—Criterion always uses release optimizations."),
        runCmd: "rustc -O bench.rs && ./bench",
      },
      csharp: {
        code: `// .NET standard: BenchmarkDotNet with [MemoryDiagnoser]
Console.WriteLine("BenchmarkDotNet runs JIT warmup + GC allocation reports.");`,
        note: t("`BenchmarkDotNet` ও `Criterion.rs` দুটোই একই পরিসংখ্যানগত নীতিতে চলে।", "Measure BOTH time AND heap allocations."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("`black_box` ইনপুট ও আউটপুটে", "Stop Compiler Cheating"), detail: t("ফলাফল না রাখলে LLVM পুরো কোড উড়িয়ে দেয়।", "Wrap both args and return values.") },
      { title: t("আগে মাপো, পরে অপ্টিমাইজ করো", "Profile Before Tuning"), detail: t("`cargo flamegraph` বা `perf` দিয়ে হট ফাংশন বের করো।", "Never guess where CPU cycles go.") },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("Criterion.rs", "Criterion.rs"), c: t("পরিসংখ্যানগত HTML রিপোর্ট ও বেসলাইন", "Stat rigor & HTML plots"), rust: t("CI-তে রান টাইম বেশি", "Slow on noisy shared VMs"), csharp: t("লাইব্রেরি/হট-লুপ মাইক্রোবেঞ্চ", "Algorithm & crate tuning") },
      { label: t("`hyperfine` (Macro CLI)", "`hyperfine`"), c: t("পুরো বাইনারির আসল সময় ও warmup", "Real end-to-end timings"), rust: t("ফাংশন-লেভেল নয়", "Coarse granularity"), csharp: t("CLI/End-to-End পারফ", "Macro comparisons") },
    ],
    quiz: [
      { id: "rs-cr-1", question: t("`std::hint::black_box` ব্যবহারের মূল উদ্দেশ্য কী?", "Main purpose of `std::hint::black_box` in benchmarks?"), options: [t("কোড দ্রুত করা", "Speeds up code"), t("কম্পাইলারকে dead-code elimination ও constant folding করা থেকে আটকানো", "Prevents optimizer from deleting or precomputing benchmarked code"), t("RAM মাপা", "Measures RAM"), t("লগ লুকানো", "Hides logs")], correctIndex: 1, explanation: t("`black_box` ছাড়া মাইক্রোবেঞ্চ সম্পূর্ণ ভুয়া হতে পারে।", "Essential for honest release microbenchmarks."), },
      { id: "rs-cr-2", question: t("Debug (`cargo run`) মোডে পারফরম্যান্স তুলনা করা ভুল কেন?", "Why are debug-mode timings completely misleading?"), options: [t("ভুল আউটপুট", "Wrong output"), t("Bounds check, inlining বন্ধ ও অপ্টিমাইজেশন না থাকায় রিলিজের চেয়ে ১০–১০০× ধীর", "Missing optimizations & extra checks distort relative costs"), t("TLS বন্ধ", "No TLS"), t("Heap নেই", "No heap")], correctIndex: 1, explanation: t("সবসময় `--release` বা Criterion দিয়ে মাপো।", "Always benchmark optimized builds."), },
      { id: "rs-cr-3", question: t("Criterion-এ `p < 0.05` রিগ্রেশন দেখালেও CPU ভারী CI runner-এ সেটি ভুল হতে পারে কেন?", "Why can Criterion flag false regressions on shared cloud CI runners?"), options: [t("Rust বাগ", "Rust bug"), t("Noisy neighbor, CPU frequency scaling ও background I/O জিটার!", "Noisy neighbors & CPU throttling distort wall-clock time"), t("Cargo ক্যাশ", "Cargo cache"), t("UTF-8", "UTF-8")], correctIndex: 1, explanation: t("CI-তে ইনস্ট্রাকশন-কাউন্ট (`iai-callgrind`/Valgrind) অনেক বেশি স্থিতিশীল!", "Use instruction-count benches (`iai-callgrind`) in noisy CI."), },
      { id: "rs-cr-4", question: t("কোডের কোন ফাংশনটি সত্যিই ৮০% CPU খাচ্ছে তা বের করার সেরা টুল?", "Best visual tool to pinpoint which Rust function burns 80% of CPU time?"), options: [t("`println!`", "`println!`"), t("`cargo flamegraph` / `perf`", "`cargo flamegraph` / `perf`"), t("`cargo fmt`", "`cargo fmt`"), t("`clippy`", "`clippy`")], correctIndex: 1, explanation: t("Flamegraph স্ট্যাক স্যাম্পল করে আসল বটলনেক দেখায়।", "Profile first, microbenchmark the hot spot second."), },
    ],
    furtherReading: [REF_CRITERION],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("পারফ টার্ম:", "Terms:"), terms: [{ term: "Warmup", meaning: t("ক্যাশ ও CPU বুস্ট স্থির করতে শুরুর কিছু রান বাদ দেওয়া।", "Stabilizes caches & branch predictors.") }, { term: "Flamegraph", meaning: t("চওড়া বার = বেশি CPU সময় খাওয়া ফাংশন।", "Visual sampling profile stack tree.") }] },
      naiveExample: { heading: t("Naive: `Instant::now()` লুপ-বিহীন সিঙ্গেল রান", "Naive: One-Shot Debug Timing"), intro: t("একটি OS scheduler পজেই ২০× ভুল ফলাফল।", "Completely noisy & unoptimized."), lang: "rust", code: `/* let t = Instant::now(); my_fn(); println!("{:?}", t.elapsed()); */`, output: `Run 1: 42µs, Run 2: 410µs, Run 3: 18µs`, whyItFailed: [t("কোনো warmup নেই, কোনো `black_box` নেই, কোনো পরিসংখ্যান নেই।", "Use Criterion.rs + `black_box` in release mode.")] },
      microSteps: [{ stepTitle: t("১. `benches/my_bench.rs`", "1. Wire Criterion"), explain: t("`harness = false` সেট করে `cargo bench` চালাও।", "Auto HTML report in `target/criterion`."), lang: "rust", code: "c.bench_function(\"sum\", |b| b.iter(|| sum(black_box(&data))));", output: "time: [2.14 µs 2.16 µs 2.18 µs]", breakdown: [t("আগে-পরে বেসলাইন তুলনা করো।", "Confidence interval proves real wins.")] }],
      traps: [
        { title: t("Trap 1: Allocating Inside Hot Benchmark Loop", "Measuring `Vec` Setup Instead of Algo"), severity: "perf", lang: "rust", incorrectCode: `/* b.iter(|| { let v = make_big_vec(); solve(&v) }) */`, errorOutput: `95% of time spent in setup allocator instead of solve()!`, correctCode: `/* b.iter_batched(|| make_big_vec(), |v| solve(&v), BatchSize::SmallInput) */`, explanation: t("`iter_batched` সেটআপ কস্টকে মেজারমেন্ট থেকে আলাদা করে।", "Separate setup from the measured closure."), },
        { title: t("Trap 2: Ignoring `Throughput::Bytes`", "Meaningless Microseconds"), severity: "perf", lang: "rust", incorrectCode: `/* Comparing timings across different input sizes blindly */`, errorOutput: `Can't see MB/s saturation vs memory bandwidth`, correctCode: `/* group.throughput(Throughput::Bytes(data.len() as u64)); */`, explanation: t("থ্রুপুট MB/s দেখলে হার্ডওয়্যার সীমা স্পষ্ট হয়।", "Track throughput alongside latency."), },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** `black_box` কেন? **Senior:** Wall-clock বনাম `iai-callgrind` (instruction count) CI-তে কখন বাছবে? **Staff+:** Production P99 tail latency শুধু মাইক্রোবেঞ্চমার্কে ধরা যায় না কেন (cache eviction, allocator fragmentation, GC/lock contention)?", "**Staff+:** Validate microbench wins with realistic end-to-end load tests and continuous prod profiling.") }], checklist: [t("Input + output `black_box`।", "Honest release bench."), t("Flamegraph verified।", "Bottleneck proven.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Compare `HashMap` vs Sorted `Vec`", "Mini Challenge: Measure Lookup Crossover"), prompt: t("১০, ১০০ ও ১০,০০০ আইটেমে `HashMap::get` বনাম `slice::binary_search` Criterion দিয়ে তুলনা করো।", "Benchmark `HashMap` vs sorted `Vec` across small and large sizes using Criterion."), hint: t("ছোট N-এ ক্যাশ লোকালিটির কারণে `Vec` জিততে পারে!", "Wrap lookup keys in `black_box`."), lang: "rust", sampleSolution: `// group.bench_with_input(BenchmarkId::new("vec", n), &n, ...)`, variationTwists: [{ title: t("Flamegraph", "Inspect Hot Code"), prompt: t("`cargo flamegraph` চালিয়ে হ্যাশিং ওভারহেড দেখো।", "Try `FxHashMap`/`ahash` as well.") }] },
      nextBridge: { text: t("Batch 2 শেষ! এবার **Batch 3: C# Mocking/Azure Functions, C++ Freestanding/pybind11/Wasm, DSA + Practice List ও Homepage Upgrade**!", "Batch 2 complete! Next: C#, C++, DSA + practice problem lists, Homepage counts & 308 redirect!"), nextSlug: "dotnet-mocking-moq-nsubstitute", nextTitle: t("Mocking: Moq & NSubstitute", "Mocking: Moq & NSubstitute") },
    },
  },
];
