import type { BiText, LessonData, ReadingRef } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

const REF_INPLACE: ReadingRef = {
  title: "cppreference — std::inplace_vector (C++26) & Freestanding",
  author: "cppreference.com",
  section: t("Fixed-capacity stack storage with zero heap allocation", "Fixed-capacity stack storage with zero heap allocation"),
  isFree: true,
  url: "https://en.cppreference.com/w/cpp/container/inplace_vector",
};

const REF_PYBIND11: ReadingRef = {
  title: "pybind11 Official Documentation",
  author: "Wenzel Jakob et al.",
  section: t("Bindings, NumPy buffer protocol & GIL release", "Bindings, NumPy buffer protocol & GIL release"),
  isFree: true,
  url: "https://pybind11.readthedocs.io/",
};

const REF_EMSCRIPTEN: ReadingRef = {
  title: "Emscripten Official Documentation",
  author: "Emscripten Project",
  section: t("LLVM→Wasm, embind, Asyncify & pthreads COOP/COEP", "LLVM→Wasm, embind, Asyncify & pthreads COOP/COEP"),
  isFree: true,
  url: "https://emscripten.org/",
};

export const CPP_GAP_WAVE_B_LESSONS: LessonData[] = [
  // 1. Embedded / Freestanding C++ & std::inplace_vector
  {
    slug: "cpp-embedded-freestanding-inplace-vector",
    stageId: 1,
    order: 196,
    codeMode: "tri-lang",
    title: t(
      "Embedded ও Freestanding C++23/26: `-fno-exceptions`, `-fno-rtti` ও `std::inplace_vector`",
      "Embedded & Freestanding C++23/26: `std::inplace_vector` & Zero-Heap",
    ),
    shortTitle: t("Embedded / Freestanding C++", "Embedded / Freestanding C++"),
    summary: t(
      "মাইক্রোকন্ট্রোলার, অটোমোটিভ ও HFT হট-পাথে C++! **Freestanding C++ (`-ffreestanding`)**, **`-fno-exceptions -fno-rtti`**, ও **C++26 `std::inplace_vector<T, N>`** (`try_push_back`, **০ heap allocation**, `std::vector`-এর মতোই API!)।",
      "Run modern C++ without an OS or heap: freestanding subsets, disabling exceptions/RTTI cleanly, and using C++26 `std::inplace_vector<T, N>` for deterministic stack/static capacity.",
    ),
    readMinutes: 20,
    difficulty: "Advanced",
    prerequisites: ["cpp-26-reflection-contracts-execution"],
    whyItMatters: t(
      "`std::vector` প্রতি রিসাইজে হিপে `new`/`delete` করে — এমবেডেড, রিয়েল-টাইম অডিও ও HFT ইঞ্জিনে এটা **অ-নির্ধারিত ল্যাটেন্সি ও ফ্র্যাগমেন্টেশন** ঘটায়! **`std::inplace_vector<T, N>`** হুবহু `vector` এরগোনমিক্স দেয়, কিন্তু **১ বাইটও হিপ নেয় না**!",
      "`std::vector` breaks deterministic latency and fragments tiny RAM pools. `std::inplace_vector<T, N>` provides resizable vector semantics strictly inside fixed inline storage.",
    ),
    mentalModel: {
      heading: t("স্ট্যাকেই রাখা ফিক্সড-ক্যাপাসিটি `vector` (`sizeof == N*T + len`)", "Fixed Capacity Storage With Dynamic Length"),
      paragraphs: [
        t(
          "**`std::array` বনাম `std::inplace_vector`:** `std::array<T, 16>` শুরুতেই ১৬টা `T` কনস্ট্রাক্ট করে ও দৈর্ঘ্য বদলায় না। `std::inplace_vector<T, 16>` ০ এলিমেন্ট দিয়ে শুরু করে এবং `push_back` / `try_push_back` দিয়ে ১৬ পর্যন্ত বাড়ে — **হিপ ছাড়াই!**",
          "**`inplace_vector` vs `array`:** Only constructs elements currently inserted, tracks `size() <= N`, and never touches the heap.",
        ),
        t(
          "**`-fno-exceptions -fno-rtti`:** Exceptions বন্ধ থাকলে `push_back()` ফুল হলে `std::bad_alloc` ছুড়তে পারে না — তাই **`try_push_back()`** (যা নাল রিটার্ন করে) ব্যবহার করো ও এররের জন্য `std::expected`!",
          "**No-Exception Error Path:** Under `-fno-exceptions`, prefer `try_push_back()` (returns `nullptr` when full) and `std::expected<T, E>`.",
        ),
      ],
      analogy: t("`std::vector` মানে রাবার ব্যাগ (ভর্তি হলে দোকান থেকে বড় ব্যাগ কিনে আনে — সময় লাগে); `std::inplace_vector` মানে পকেটে থাকা নির্দিষ্ট ১৬ খোপের টিফিন-বক্স!", "A fixed 16-slot tray that fills gradually—never running out to buy a bigger bag."),
    },
    predictPuzzle: {
      prompt: t("`-fno-exceptions` বিল্ডে `std::inplace_vector<int, 4>`-এ ৫ম আইটেম `push_back(5)` দিলে কী ঘটে?", "Calling `push_back(5)` on a full `std::inplace_vector<int, 4>` compiled with `-fno-exceptions` does what?"),
      answer: t("**`std::terminate()` / crash!** ফুল অবস্থায় নিরাপদ হ্যান্ডলিংয়ের জন্য সবসময় **`if (!v.try_push_back(5))`** ব্যবহার করো!", "**Terminates!** Always call `try_push_back()` or check `size() < capacity()` when exceptions are off."),
    },
    visualizerId: "stack-heap",
    visualizerIntro: t("স্ট্যাক ইনলাইন স্টোরেজ বনাম হিপ ডাইনামিক অ্যালোকেশনের পার্থক্য দেখো।", "Contrast inline stack buffers against heap reallocations."),
    codeExample: {
      title: t("C++26 `inplace_vector` Concept — C / Rust / C#", "Fixed-Capacity Vector — C / Rust / C#"),
      description: t("হিপ-ফ্রি ইনলাইন বাফার প্যাটার্ন (C++26 / Rust `heapless::Vec` / C# `InlineArray`)।", "Cross-language deterministic fixed-capacity containers."),
      c: {
        code: `#include <stdio.h>
#include <stdint.h>
typedef struct { int data[4]; size_t len; } Inplace4;
int try_push(Inplace4 *v, int x) {
    if (v->len >= 4) return 0;
    v->data[v->len++] = x; return 1;
}
int main(void) {
    Inplace4 v = {0};
    for (int i = 1; i <= 5; i++) printf("push %d -> %d\\n", i, try_push(&v, i));
    return 0;
}`,
        note: t("C++26: `std::inplace_vector<int, 4> v; v.try_push_back(x);` — `heapless::Vec<i32, 4>`-এর হুবহু সমতুল্য!", "Use `try_push_back()` under `-fno-exceptions`."),
        runCmd: "gcc -Wall -Wextra ip.c -o ip && ./ip",
      },
      rust: {
        code: `// Rust equivalent: heapless::Vec<i32, 4> (zero heap, no_std!)
struct Inplace4 { data: [i32; 4], len: usize }
impl Inplace4 {
    fn try_push(&mut self, x: i32) -> Result<(), i32> {
        if self.len == 4 { return Err(x); }
        self.data[self.len] = x; self.len += 1; Ok(())
    }
}
fn main() { let mut v = Inplace4 { data: [0; 4], len: 0 }; println!("{:?}", v.try_push(1)); }`,
        note: t("Rust `heapless::Vec` একই জিরো-অ্যালোকেশন আইডিয়ায় চলে।", "Rust's `heapless` crate provides the exact same guarantee."),
        runCmd: "rustc ip.rs && ./ip",
      },
      csharp: {
        code: `// .NET 8+ equivalent: [InlineArray(4)] struct Buffer4 { int _e0; }
Span<int> s = stackalloc int[4];
s[0] = 42;
Console.WriteLine($"stackalloc[0]={s[0]}");`,
        note: t(".NET-এ `stackalloc` + `Span<T>` দিয়ে হট-পাথে জিরো-GC স্ট্যাক বাফার বানানো যায়।", "Zero-GC stack buffers via `InlineArray` / `stackalloc`."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("Zero-Heap Determinism", "`std::inplace_vector`"), detail: t("HFT, অডিও, ও MCU-তে O(1) প্রেডিক্টেবল স্ট্যাক স্টোরেজ।", "Never fragments RAM or triggers allocator locks.") },
      { title: t("Check `try_push_back`", "No Hidden Terminates"), detail: t("`-fno-exceptions` মোডে ফুল বাফারে `push_back` প্রোগ্রাম ক্র্যাশ করে।", "Handle full capacity explicitly.") },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("`std::inplace_vector<T, N>`", "inplace_vector"), c: t("০ হিপ, দারুণ ক্যাশ লোকালিটি", "Zero heap, cache local"), rust: t("বড় `N` স্ট্যাক ওভারফ্লো করতে পারে", "Stack size risk for huge N"), csharp: t("ছোট/মধ্যম বাউন্ডেড বাফার (≤4KB)", "Embedded, audio, HFT") },
      { label: t("`std::vector<T>`", "std::vector"), c: t("সীমাহীন গ্রোথ, ছোট স্ট্যাক অবজেক্ট", "Unbounded dynamic size"), rust: t("হিপ অ্যালোকেশন ও রিসাইজ কপি", "Heap churn & fragmentation"), csharp: t("সাধারণ ডেস্কটপ/সার্ভার অ্যাপ", "General-purpose C++") },
    ],
    quiz: [
      { id: "cpp-em-1", question: t("`std::inplace_vector<BigStruct, 10000>` একটি ফাংশনের লোকাল ভ্যারিয়েবল হিসেবে রাখলে কী বিপদ?", "Danger of declaring `std::inplace_vector<BigStruct, 10000>` as a local stack variable?"), options: [t("হিপ লিক", "Heap leak"), t("তাৎক্ষণিক **Stack Overflow** (কারণ পুরো `10000 * sizeof(BigStruct)` স্ট্যাকে বসে!)", "Instant stack overflow from huge inline stack footprint"), t("Compile error", "Compile error"), t("Slow GC", "GC")], correctIndex: 1, explanation: t("বড় `N` হলে `static` বা `std::vector` ব্যবহার করো।", "Keep stack-allocated `inplace_vector` modest in byte size."), },
      { id: "cpp-em-2", question: t("`-fno-exceptions` চালু থাকলে `std::inplace_vector` পূর্ণ অবস্থায় কোন মেথড নিরাপদ?", "Safe insertion method on `std::inplace_vector` under `-fno-exceptions`?"), options: [t("`push_back()`", "`push_back()`"), t("`try_push_back()`", "`try_push_back()`"), t("`emplace_back()`", "`emplace_back()`"), t("`at()`", "`at()`")], correctIndex: 1, explanation: t("`try_push_back()` ফুল হলে `nullptr` রিটার্ন করে।", "Always check the pointer returned by `try_push_back()`."), },
      { id: "cpp-em-3", question: t("এমবেডেড C++ এ `std::string` বা `std::vector`-এর বদলে `std::expected` ও `std::span` কেন পছন্দ করা হয়?", "Why pair `std::expected` and `std::span` in freestanding C++?"), options: [t("রঙিন লগ", "Logs"), t("জিরো হিপ অ্যালোকেশন, জিরো RTTI ও ডিটারমিনিস্টিক এরর হ্যান্ডলিং", "Zero heap, zero exceptions, predictable memory/timing"), t("JSON সাপোর্ট", "JSON"), t("Async", "Async")], correctIndex: 1, explanation: t("`std::span` নন-ওনিং ভিউ, আর `std::expected` ভ্যালু-বেসড এরর দেয়।", "Modern zero-overhead vocabulary types."), },
      { id: "cpp-em-4", question: t("`std::inplace_vector` কি `constexpr` কনটেক্সটে (কম্পাইল টাইমে) চলে?", "Can `std::inplace_vector` be used inside `constexpr` compile-time evaluation?"), options: [t("হ্যাঁ (C++26)", "Yes (C++26)"), t("কখনোই না", "Never"), t("শুধু Windows", "Windows only"), t("শুধু `int`", "Ints only")], correctIndex: 0, explanation: t("কম্পাইল-টাইম লুকআপ টেবিল ও কনস্ট্যান্ট বিল্ড করতে দারুণ কার্যকর।", "Works seamlessly at compile time."), },
    ],
    furtherReading: [REF_INPLACE],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("টার্ম:", "Terms:"), terms: [{ term: "Freestanding", meaning: t("OS/heap ছাড়া সীমিত স্ট্যান্ডার্ড লাইব্রেরি C++ সাবসেট।", "Minimal C++ library for bare-metal targets.") }, { term: "RTTI", meaning: t("Run-Time Type Information (`dynamic_cast`, `typeid`) — ফ্ল্যাশ/RAM বাঁচাতে প্রায়ই বন্ধ রাখা হয়।", "Runtime type metadata often disabled on MCUs.") }] },
      naiveExample: { heading: t("Naive: `std::vector` + `try/catch` 32KB MCU-তে", "Naive: Heavy Exceptions + Heap in MCU"), intro: t("বাইনারি ফ্ল্যাশ ফুল ও আনওয়াইন্ড টেবিল ওভারহেড।", "Exceeds tiny microcontroller budgets."), lang: "c", code: `/* throw std::runtime_error("full"); // bloated unwind tables + heap! */`, output: `FLASH overflowed by 38KB; unpredictable ISR jitter`, whyItFailed: [t("`-fno-exceptions -fno-rtti` + `std::expected` + `inplace_vector` ব্যবহার করো।", "Design for deterministic size and timing.")] },
      microSteps: [{ stepTitle: t("১. Compiler Flags", "1. Freestanding Flags"), explain: t("`-ffreestanding -fno-exceptions -fno-rtti -fno-threadsafe-statics`।", "Lean predictable firmware."), lang: "c", code: "g++ -std=c++26 -fno-exceptions -fno-rtti -Os app.cpp", output: "Tiny deterministic ELF", breakdown: [t("`static` লোকাল ইনিটের লক ওভারহেডও বাদ।", "Zero hidden mutexes.")] }],
      traps: [
        { title: t("Trap 1: Huge Local `inplace_vector`", "Stack Overflow"), severity: "crash", lang: "c", incorrectCode: `/* void f() { std::inplace_vector<char, 1024*1024> buf; } */`, errorOutput: `HardFault / SIGSEGV smashing tiny 4KB MCU stack!`, correctCode: `/* Keep static/global or size strictly <= stack budget */`, explanation: t("MCU স্ট্যাক মাত্র ২–১৬KB হতে পারে!", "Measure worst-case stack depth with `-fstack-usage`."), },
        { title: t("Trap 2: Silent Truncation on `try_push_back`", "Dropped Telemetry"), severity: "crash", lang: "c", incorrectCode: `/* (void)v.try_push_back(pkt); // ignoring return value! */`, errorOutput: `Packets silently vanish during bursts`, correctCode: `/* if (!v.try_push_back(pkt)) { ++dropped_count; } */`, explanation: t("বাফার ফুল হলে কাউন্টার বা এরর রিটার্ন করো।", "Never ignore `try_push_back`'s return value."), },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** `std::array` বনাম `std::inplace_vector`? **Senior:** `-fstack-usage` দিয়ে CI-তে রিয়েল-টাইম স্ট্যাক প্রুফ কীভাবে করবে? **Staff+:** MISRA C++:2023 নিয়মগুলো কেন `dynamic allocation` ও আনবাউন্ডেড রিকার্সন নিষিদ্ধ করে?", "**Staff+:** Enforce zero-heap, `-fstack-usage`, and `[[nodiscard]]` checks in embedded CI.") }], checklist: [t("`-fno-exceptions -fno-rtti` ক্লিন।", "Lean binary."), t("`try_push_back` checked।", "No silent drops.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: `FixedVec<T, N>`", "Mini Challenge: Pre-C++26 Fallback"), prompt: t("C++20-তে `std::aligned_storage` বা `std::byte` বাফার দিয়ে একটি ছোট `try_push`/`pop` স্ট্যাক ভেক্টর লেখো।", "Implement a tiny fixed-capacity vector tracking active count without default-constructing unused slots."), hint: t("ডেস্ট্রাক্টরে শুধু `0..len` অবজেক্টগুলো ডেস্ট্রয় করো (`std::destroy_at`)।", "Track `len` strictly <= `N`."), lang: "c", sampleSolution: `// placement new in storage[len++]; destroy_at in pop()/dtor()`, variationTwists: [{ title: t("Stack Budget", "Check `sizeof`"), prompt: t("`static_assert(sizeof(v) <= 256)` যোগ করো।", "Fail compile if buffer balloons.") }] },
      nextBridge: { text: t("এবার Python AI/ML-কে C++-এর ১০০× গতি দাও: **`pybind11` (NumPy Zero-Copy & GIL Release)**!", "Next: bind C++ libraries cleanly to Python with `pybind11`, NumPy zero-copy views, and GIL release!"), nextSlug: "cpp-pybind11-python-interop", nextTitle: t("pybind11 (C++ ↔ Python)", "pybind11 (C++ ↔ Python)") },
    },
  },

  // 2. pybind11 (C++ ↔ Python Interop)
  {
    slug: "cpp-pybind11-python-interop",
    stageId: 1,
    order: 197,
    codeMode: "tri-lang",
    title: t(
      "`pybind11` (C++ ↔ Python): NumPy Zero-Copy, GIL Release ও লাইফটাইম সেফটি",
      "`pybind11` (C++ ↔ Python): Zero-Copy NumPy, GIL Release & Lifetimes",
    ),
    shortTitle: t("pybind11 (C++ ↔ Python)", "pybind11 (C++ ↔ Python)"),
    summary: t(
      "PyTorch, OpenCV, ও AI ইনফারেন্স কীভাবে Python থেকে C++ স্পিডে চলে? **`pybind11`**, **NumPy `py::array_t<double>` জিরো-কপি**, **`py::gil_scoped_release`** দিয়ে সত্যিকারের মাল্টি-কোর থ্রেডিং, ও ড্যাংলিং রেফারেন্স প্রতিরোধ!",
      "Bridge Python ergonomics with C++ speed: expose classes/functions with `pybind11`, pass NumPy arrays zero-copy via the buffer protocol, release the GIL safely, and nail return-value ownership policies.",
    ),
    readMinutes: 20,
    difficulty: "Advanced",
    prerequisites: ["cpp-smart-pointers-move-semantics"],
    whyItMatters: t(
      "Python লুপে ১ কোটি ফ্লোট প্রসেস করতে লাগে ৩ সেকেন্ড — কিন্তু `pybind11` + জিরো-কপি NumPy-তে ** মাত্র ১৫ms**! আর ভুল `return_value_policy` বা GIL না ছাড়লে সরাসরি **segfault** বা সিঙ্গেল-কোর স্টল!",
      "A single missing `gil_scoped_release` traps all Python threads on one core, and a wrong `return_value_policy` causes instant use-after-free segfaults in Python.",
    ),
    mentalModel: {
      heading: t("Python = স্টিয়ারিং হুইল · C++ = টার্বো ইঞ্জিন (Zero-Copy Buffer)", "Python Orchestrates · C++ Crunches Contiguous Memory"),
      paragraphs: [
        t(
          "**Zero-Copy NumPy (`py::array_t<double>`):** `std::vector<double>` পাস করলে `pybind11` পুরো অ্যারে **কপি** করে! কিন্তু `py::array_t<double>` সরাসরি NumPy-এর **মূল C পয়েন্টার** শেয়ার করে!",
          "**Buffer Protocol:** Passing `py::array_t<T>` reads/mutates NumPy memory in place with zero copy—check `.unchecked<1>()` and contiguous layout!",
        ),
        t(
          "**GIL Release (`py::gil_scoped_release`):** C++ লুপ যখন আর কোনো Python অবজেক্ট ছুঁবে না, তখন GIL ছেড়ে দিলে অন্য Python থ্রেডগুলো সমান্তরালে চলতে পারে! কিন্তু **GIL ছাড়া অবস্থায় Python অবজেক্ট ছুঁলেই CRASH!**",
          "**Releasing the GIL:** Drop the GIL during pure C++ compute so multi-threaded Python scales across cores—never touch `py::object` while released!",
        ),
      ],
      analogy: t("দশ হাজার বাক্স ট্রাক থেকে নামিয়ে (`std::vector` কপি) গোনার বদলে ট্রাকের ভেতরেই (`NumPy` pointer) গুনে নেওয়া!", "Operate directly on the NumPy buffer instead of copying millions of floats across the language border."),
    },
    predictPuzzle: {
      prompt: t("C++ ফাংশনের ভেতর `py::gil_scoped_release release;` দিয়ে GIL ছাড়ার পর ভুল করে `py::print(\"done\")` কল করলে কী হবে?", "Calling `py::print(\"done\")` while holding `py::gil_scoped_release` causes what?"),
      answer: t("**Fatal Python crash / Segfault!** GIL ছাড়া অবস্থায় কোনো Python C-API (`py::object`, `py::print`, Python exception) ছোঁয়া সম্পূর্ণ নিষিদ্ধ!", "**Fatal crash / heap corruption!** Re-acquire the GIL (`gil_scoped_acquire`) before touching any Python object."),
    },
    visualizerId: "pointer-swap",
    visualizerIntro: t("জিরো-কপি শেয়ার্ড পয়েন্টার ও ওনারশিপ বাউন্ডারি ধারণা মিলিয়ে দেখে নাও।", "Keep Python vs C++ ownership strictly clear across bindings."),
    codeExample: {
      title: t("`pybind11` Zero-Copy Pattern — C++ / Rust / C#", "Python Native Binding Pattern — C++ / Rust / C#"),
      description: t("হেভি কম্পিউটে GIL ছাড়া ও জিরো-কপি অ্যারে পয়েন্টার।", "Conceptual C++ `pybind11` binding alongside Rust PyO3 note."),
      c: {
        code: `/* pybind11 C++ binding:
#include <pybind11/pybind11.h>
#include <pybind11/numpy.h>
namespace py = pybind11;
void scale_inplace(py::array_t<double, py::array::c_style> arr, double k) {
    auto buf = arr.mutable_unchecked<1>();
    py::gil_scoped_release nogil; // pure C++ math, no py::object!
    for (py::ssize_t i = 0; i < buf.shape(0); ++i) buf(i) *= k;
}
PYBIND11_MODULE(fastmath, m) { m.def("scale_inplace", &scale_inplace); } */
#include <stdio.h>
int main(void) { puts("Build with CMake + pybind11_add_module()"); return 0; }`,
        note: t("`py::array::c_style` দিলে স্ট্রাইড/নন-কনটিগুয়াস স্লাইস থেকে নিরাপদ থাকা যায়!", "Ensure contiguous layout or handle strides explicitly."),
        runCmd: "gcc pb.c -o pb && ./pb",
      },
      rust: {
        code: `// Rust equivalent: PyO3 + numpy crate (same zero-copy & py.allow_threads!)
fn main() { println!("PyO3 gives memory-safe Python extensions in Rust!"); }`,
        note: t("আধুনিক অনেক Python টুল (Ruff, Pydantic v2, Polars) Rust PyO3 ব্যবহার করে!", "PyO3 mirrors `pybind11` with compile-time borrow checks."),
        runCmd: "rustc pb.rs && ./pb",
      },
      csharp: {
        code: `// .NET analog: Python.NET or gRPC/NativeAOT C ABI exports
Console.WriteLine("Expose flat C ABI when sharing engines across languages.");`,
        note: t("C++ ও Python-এর মধ্যে `pybind11` ও `nanobind` (নতুন হালকা বিকল্প) সবচেয়ে জনপ্রিয়।", "Also evaluate `nanobind` for faster compiles & smaller binaries."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("`py::array_t` Zero-Copy", "Avoid `std::vector` Copies"), detail: t("মিলিয়ন ফ্লোটে `vector` কপি করলে স্পিড অর্ধেক হয়ে যায়।", "Use NumPy buffer protocol for bulk arrays.") },
      { title: t("Release GIL Safely", "Pure C++ Only"), detail: t("`gil_scoped_release` ব্লকে কোনো `py::object` বা Python exception নয়।", "Pair with `return_value_policy` care.") },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("`pybind11` / `nanobind`", "pybind11"), c: t("C++-এর ক্লাস/ওভারলোড/NumPy সহজ", "Rich C++ ergonomic bindings"), rust: t("কম্পাইল টাইম বেশি (header-heavy)", "Slower compile times"), csharp: t("AI/ML, ভিশন, সিমুলেশন", "PyTorch/OpenCV-style libs") },
      { label: t("Raw `ctypes` / C ABI", "ctypes"), c: t("জিরো বিল্ড ডিপেন্ডেন্সি", "No C++ glue header"), rust: t("কনট্রাক্ট ম্যানুয়াল, টাইপ ভুলের ঝুঁকি", "Easy ABI mismatch crashes"), csharp: t("খুবই ছোট ৩-ফাংশন C DLL", "Tiny C DLL calls") },
    ],
    quiz: [
      { id: "cpp-pb-1", question: t("`std::vector<double>` পাস করার বদলে `py::array_t<double>` নিলে মূল লাভ কী?", "Main win of `py::array_t<double>` over `std::vector<double>` in `pybind11`?"), options: [t("কম কোড", "Shorter"), t("**জিরো-কপি** — NumPy-এর মূল মেমোরি সরাসরি শেয়ার হয়", "Zero-copy sharing of NumPy's contiguous memory"), t("অটো GPU", "Auto GPU"), t("GC বন্ধ", "No GC")], correctIndex: 1, explanation: t("বড় অ্যারেতে কপি খরচ বাদ পড়ে।", "Avoids expensive per-call heap copies."), },
      { id: "cpp-pb-2", question: t("GIL ছাড়া অবস্থায় (`gil_scoped_release`) নিচের কোন কাজটি **নিষিদ্ধ**?", "Which action is strictly forbidden while the GIL is released?"), options: [t("`double` লুপ", "Float loop"), t("`py::list.append()` বা `py::print()` কল করা", "Touching any `py::object` or calling Python C-API"), t("`std::sqrt`", "std::sqrt"), t("`std::vector` ম্যাথ", "Vector math")], correctIndex: 1, explanation: t("Python রানটাইম স্টেট কেবল GIL ধারকের জন্যই থ্রেড-সেফ।", "Never touch Python objects without holding the GIL."), },
      { id: "cpp-pb-3", question: t("C++ লোকাল অবজেক্টের রেফারেন্স `return_value_policy::reference` দিয়ে Python-এ ফেরত দিলে কী হয়?", "Returning a reference to a dead C++ local using `return_value_policy::reference` causes:"), options: [t("সঠিক মান", "Works"), t("Dangling pointer → Python-এ **Use-After-Free / Segfault**!", "Use-after-free segfault in Python"), t("Compile error", "Compile error"), t("Auto copy", "Auto copy")], correctIndex: 1, explanation: t("পয়েন্টার/রেফারেন্স পলিসি কেবল স্থির লাইফটাইমের জন্য দাও (`take_ownership` বা `reference_internal`!)।", "Match lifetime policy strictly to ownership."), },
      { id: "cpp-pb-4", question: t("`pybind11`-এ C++ ফাংশন `std::invalid_argument` থ্রো করলে Python কী পায়?", "What happens in Python when a `pybind11`-bound C++ function throws `std::invalid_argument`?"), options: [t("প্রসেস ক্র্যাশ", "Hard crash"), t("স্বয়ংক্রিয়ভাবে Python **`ValueError`** এক্সেপশনে রূপান্তরিত হয়!", "Automatically translated to Python `ValueError`"), t("নীরব `None`", "Returns None"), t("Integer `-1`", "`-1`")], correctIndex: 1, explanation: t("এটি `pybind11`-এর চমৎকার এক্সেপশন ট্রান্সলেশন ফিচার।", "Safe exception mapping prevents C++ unwind across Python."), },
    ],
    furtherReading: [REF_PYBIND11],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("টার্ম:", "Terms:"), terms: [{ term: "Buffer Protocol", meaning: t("NumPy, PyTorch, memoryview-এর শেয়ার্ড C অ্যারে ইন্টারফেস।", "Zero-copy contiguous array protocol.") }, { term: "Return Value Policy", meaning: t("ফেরত আসা C++ অবজেক্ট কে ডিলিট করবে (`copy`, `move`, `reference_internal`)।", "Governs C++↔Python object ownership.") }] },
      naiveExample: { heading: t("Naive: Python `list[float]` → `std::vector<double>` লুপে কল", "Naive: Copying Lists Every Call"), intro: t("কপি করতেই C++-এর সব লাভ হারিয়ে যায়।", "Slower than pure NumPy."), lang: "c", code: `/* def fn(std::vector<double> xs) called 1000x with 1M Python list items */`, output: `85% of runtime spent converting Python PyFloat objects!`, whyItFailed: [t("NumPy `ndarray` + `py::array_t` দিয়ে জিরো-কপি কনটিগুয়াস মেমোরি ব্যবহার করো।", "Stay in NumPy buffers across calls.")] },
      microSteps: [{ stepTitle: t("১. Contiguous Guard", "1. Verify Strides"), explain: t("স্লাইসড NumPy (`a[::2]`) কনটিগুয়াস নয় — `c_style` বা স্ট্রাইড হ্যান্ডেল করো।", "Never assume stride == 1 blindly."), lang: "c", code: "py::array_t<double, py::array::c_style | py::array::forcecast>", output: "Safe contiguous buffer", breakdown: [t("সাইলেন্ট ভুল ইন্ডেক্সিং ঠেকায়।", "Prevents wrong stride bugs.")] }],
      traps: [
        { title: t("Trap 1: Mutating Python Container Without GIL", "Segfault Under Threads"), severity: "crash", lang: "c", incorrectCode: `/* py::gil_scoped_release nogil; my_list.append(1); */`, errorOutput: `Fatal Python error: Segmentation fault`, correctCode: `/* Compute into C++ vector with nogil, append after scope ends! */`, explanation: t("`nogil` স্কোপের ভেতর কোনো `py::` কল নয়।", "Isolate pure C++ compute inside the GIL-free block."), },
        { title: t("Trap 2: Returning `std::vector&` of Destroyed Object", "Dangling Python View"), severity: "crash", lang: "c", incorrectCode: `/* return_value_policy::reference on parent->child without keep-alive */`, errorOutput: `Random memory corruption after Python GC frees parent!`, correctCode: `/* Use py::return_value_policy::reference_internal */`, explanation: t("`reference_internal` প্যারেন্ট Python অবজেক্টকে বেঁচে রাখে।", "Tie child lifetime to parent via `reference_internal`."), },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** `pybind11` vs `ctypes`? **Senior:** Non-contiguous NumPy array (`a[:, 0]`) হ্যান্ডেল না করলে কী বাগ? **Staff+:** `nanobind` কীভাবে `pybind11`-এর চেয়ে কম কম্পাইল টাইম, ছোট বাইনারি ও Python 3.13/3.14 **free-threaded (`nogil`)** সাপোর্ট দেয়?", "**Staff+:** Evaluate `nanobind` for modern wheel sizes and free-threaded Python compatibility.") }], checklist: [t("`c_style` / stride safe।", "Safe buffer reads."), t("`gil_scoped_release` clean।", "Zero Python calls while nogil.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Zero-Copy Dot Product", "Mini Challenge: Fast NumPy Dot Product"), prompt: t("দুটি 1D `py::array_t<double>` নিয়ে `nogil` ব্লকে dot product রিটার্ন করার `pybind11` মডিউল স্কেচ লেখো।", "Sketch a bounds-checked zero-copy dot product releasing the GIL during the loop."), hint: t("শুরুতে `a.shape(0) != b.shape(0)` হলে `throw std::invalid_argument(...)`।", "Validate lengths BEFORE releasing GIL."), lang: "c", sampleSolution: `// check shapes -> extract raw pointers -> gil_scoped_release -> dot loop`, variationTwists: [{ title: t("Keep-Alive", "View Lifetime"), prompt: t("C++ মেম্বার ভেক্টরের রিটার্ন `reference_internal` দিয়ে সুরক্ষিত করো।", "Prevent premature GC.") }] },
      nextBridge: { text: t("এবার C++ কোড সরাসরি ব্রাউজারে চালাও: **Emscripten & WebAssembly**!", "Next: compile C++ to WebAssembly via Emscripten — `embind`, Asyncify cost, and pthreads headers!"), nextSlug: "cpp-webassembly-emscripten", nextTitle: t("C++ WebAssembly (Emscripten)", "C++ WebAssembly (Emscripten)") },
    },
  },

  // 3. C++ & WebAssembly (Emscripten)
  {
    slug: "cpp-webassembly-emscripten",
    stageId: 1,
    order: 198,
    codeMode: "tri-lang",
    title: t(
      "C++ ও WebAssembly (Emscripten): `embind`, Asyncify ফাঁদ ও COOP/COEP pthreads",
      "C++ & WebAssembly (Emscripten): `embind`, Asyncify & pthreads Headers",
    ),
    shortTitle: t("C++ WebAssembly (Emscripten)", "C++ WebAssembly (Emscripten)"),
    summary: t(
      "AutoCAD, Figma ও SQLite কীভাবে ব্রাউজারে চলে? **Emscripten (`em++`)**, **`embind` বনাম `EMSCRIPTEN_KEEPALIVE` C exports**, **Asyncify** সাইজ ও স্পিড ফাঁদ, এবং **`SharedArrayBuffer` (COOP/COEP)**!",
      "Port real C++ engines to browsers via Emscripten: `embind` vs lean C exports, why Asyncify inflates binaries, and enabling Wasm pthreads safely with COOP/COEP headers.",
    ),
    readMinutes: 18,
    difficulty: "Intermediate",
    prerequisites: ["cpp-setup-cmake-types-references"],
    whyItMatters: t(
      "ডেস্কটপ C++ অ্যাপকে ওয়েবে পোর্ট করার সময় ২টি বড় ফাঁদ সবাই খায়: **১)** `std::thread` ব্রাউজারে চলে না যদি `COOP`/`COEP` হেডার না থাকে; **২)** ব্লকিং `sleep` সামলাতে অন্ধভাবে Asyncify দিলে `.wasm` সাইজ **২–৩× ফুলে যায়**!",
      "Missing COOP/COEP headers silently breaks Wasm pthreads in production, and blind Asyncify bloats downloads while slowing hot loops.",
    ),
    mentalModel: {
      heading: t("LLVM → `.wasm` + JS গ্লু (`Module.HEAPU8`)", "Clang/LLVM Targets Browser Linear Memory"),
      paragraphs: [
        t(
          "**`em++` + `EMSCRIPTEN_KEEPALIVE`:** `-O3` লিন্কার অ-ব্যবহৃত ফাংশন মুছে ফেলে; এক্সপোর্ট করতে `extern \"C\"` + `EMSCRIPTEN_KEEPALIVE` (ছোট বাইনারি) অথবা `embind` (ক্লাস ও স্ট্রিং সহজ) ব্যবহার করো।",
          "**Exports:** Use `EMSCRIPTEN_KEEPALIVE` C ABI exports for minimal bundle size, or `embind` when exposing rich C++ classes ergonomically.",
        ),
        t(
          "**pthreads = COOP + COEP Headers:** Spectre সুরক্ষার কারণে ব্রাউজার `SharedArrayBuffer` বন্ধ রাখে — যতক্ষণ না সার্ভার **`Cross-Origin-Opener-Policy: same-origin`** এবং **`Cross-Origin-Embedder-Policy: require-corp`** পাঠায়!",
          "**Threading Headers:** Wasm pthreads require `SharedArrayBuffer`, unlocked strictly by COOP/COEP HTTP response headers.",
        ),
      ],
      analogy: t("Emscripten হলো এমন অনুবাদক যা পুরো C++ গেম ইঞ্জিনকে ব্রাউজারের লিনিয়ার-মেমোরি খাঁচায় (`HEAPU8`) বসিয়ে দেয়!", "Emscripten maps C++ pointers onto a flat JS `ArrayBuffer`."),
    },
    predictPuzzle: {
      prompt: t("Emscripten দিয়ে `-pthread` সহ C++ অ্যাপ লোকালহোস্টে চলছিল, কিন্তু প্রোডাকশনে ডিপ্লয় করতেই `ReferenceError: SharedArrayBuffer is not defined`! কেন?", "Your Emscripten `-pthread` app throws `SharedArrayBuffer is not defined` in production. Root cause?"),
      answer: t("**COOP / COEP HTTP হেডার নেই!** প্রোডাকশন CDN/Nginx রেসপন্সে `Cross-Origin-Opener-Policy: same-origin` ও `Cross-Origin-Embedder-Policy: require-corp` যোগ করো।", "**Missing COOP/COEP headers!** Browsers gate `SharedArrayBuffer` behind cross-origin isolation headers."),
    },
    visualizerId: "byte-memory",
    visualizerIntro: t("Wasm লিনিয়ার মেমোরি ও অ্যাড্রেস বাউন্ডারি দেখে নাও।", "Picture C++ pointers indexing straight into Wasm's linear memory."),
    codeExample: {
      title: t("Emscripten Export Pattern — C/C++ / Rust / C#", "Wasm Export & Build Flags — C++ / Rust / C#"),
      description: t("ছোট ফ্ল্যাট C এক্সপোর্ট + `-O3` রিলিজ ফ্ল্যাগ।", "Keep exported ABI tiny to minimize glue code and bundle size."),
      c: {
        code: `/* Build: em++ -O3 engine.cpp -sEXPORTED_FUNCTIONS='["_compute"]' -o engine.js */
#include <stdio.h>
int compute(int a, int b) { return a * b + 7; }
int main(void) { printf("%d\\n", compute(6, 7)); return 0; }`,
        note: t("ক্লোজড-লুপ `-sASYNCIFY` কেবল সত্যিই দরকার হলে দাও — সবসময় allowlist সহ!", "Avoid blanket Asyncify; pass `ASYNCIFY_IMPORTS` allowlist if needed."),
        runCmd: "gcc -O2 ew.c -o ew && ./ew",
      },
      rust: {
        code: `fn main() { println!("Rust uses wasm-bindgen instead of Emscripten for pure web libs."); }`,
        note: t("বিদ্যমান বড় C/C++ কোড (FFmpeg/SQLite) পোর্ট করতে Emscripten অতুলনীয়!", "Emscripten shines when porting existing C/C++ codebases."),
        runCmd: "rustc ew.rs && ./ew",
      },
      csharp: {
        code: `// .NET ships Blazor WebAssembly for C#-to-Wasm UI apps
Console.WriteLine("Set COOP/COEP headers for multi-threaded Wasm in all stacks.");`,
        note: t("সকল Wasm থ্রেডিং স্ট্যাকেই COOP/COEP হেডার বাধ্যতামূলক।", "Cross-origin isolation applies identically to Rust, C++, and .NET Wasm."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("COOP + COEP For Threads", "Spectre Browser Rule"), detail: t("`SharedArrayBuffer` ছাড়া Wasm `std::thread` চলে না।", "Add both headers on your web server/CDN.") },
      { title: t("Watch Heap Growth & Asyncify", "Memory Discipline"), detail: t("বড় মেমোরি বাফারে `free()` মিস হলে ব্রাউজার ট্যাব ক্র্যাশ (`OOM`)।", "Always pair `_malloc` with `_free` in JS glue."), },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("`EMSCRIPTEN_KEEPALIVE` C ABI", "C ABI Exports"), c: t("সবচেয়ে ছোট `.wasm` ও দ্রুত", "Minimal size & overhead"), rust: t("ম্যানুয়াল JS মার্শালিং", "Manual typed-array glue"), csharp: t("হাই-পারফ অডিও/ভিডিও/ম্যাথ", "Hot compute kernels") },
      { label: t("`embind`", "`embind`"), c: t("ক্লাস, `std::string`, এক্সেপশন সহজ", "Ergonomic C++ class APIs"), rust: t("বড় JS গ্লু ও বাইনারি", "Larger glue bundle"), csharp: t("বড় SDK/অ্যাপ পোর্টিং", "Complex C++ SDKs") },
    ],
    quiz: [
      { id: "cpp-wa-1", question: t("Wasm `-pthread` চালাতে কোন ২টি HTTP হেডার বাধ্যতামূলক?", "Which two HTTP response headers unlock `SharedArrayBuffer` for Wasm pthreads?"), options: [t("`CORS` + `CSP`", "CORS + CSP"), t("**COOP (`same-origin`) + COEP (`require-corp`)**", "Cross-Origin-Opener-Policy & Cross-Origin-Embedder-Policy"), t("`HSTS` + `ETag`", "HSTS + ETag"), t("`Cache-Control`", "Cache-Control")], correctIndex: 1, explanation: t("Cross-origin isolation ছাড়া ব্রাউজার `SharedArrayBuffer` ব্লক রাখে।", "Configure both headers at edge/server."), },
      { id: "cpp-wa-2", question: t("`Module._malloc(1024)` দিয়ে JS থেকে Wasm হিপ নিয়ে পরে `_free()` না করলে কী হবে?", "Calling `Module._malloc()` from JS without a matching `_free()` causes:"), options: [t("JS GC ক্লিন করে", "JS GC frees it"), t("স্থায়ী Wasm linear-memory leak → ট্যাব OOM ক্র্যাশ!", "Permanent linear memory leak until tab crashes"), t("Compile error", "Compile error"), t("No effect", "No effect")], correctIndex: 1, explanation: t("JS GC কখনোই Wasm হিপের ভেতরের ম্যালোক মুছে না!", "Always wrap `_malloc`/`_free` in `try/finally`."), },
      { id: "cpp-wa-3", question: t("অন্ধভাবে `-sASYNCIFY` চালু করলে বড় অসুবিধা কী?", "Major downside of blindly enabling `-sASYNCIFY` across an entire C++ Wasm build?"), options: [t("HTTPS বন্ধ", "No TLS"), t("কোড ইনস্ট্রুমেন্টেশনের কারণে `.wasm` সাইজ ও CPU ওভারহেড অনেক বেড়ে যায়!", "Substantially bloats binary size and slows execution"), t("No floats", "No floats"), t("No arrays", "No arrays")], correctIndex: 1, explanation: t("সম্ভব হলে async JS Worker ডিজাইন করো, বা `ASYNCIFY_ONLY` দাও।", "Restrict Asyncify scope or move blocking code to a Worker."), },
      { id: "cpp-wa-4", question: t("ডেস্কটপ C++ অ্যাপের `while(true)` গেম লুপ ব্রাউজারে সরাসরি দিলে কী হবে?", "Running a blocking `while (true)` game loop directly in the browser main thread causes:"), options: [t("৬০ FPS", "60 FPS"), t("ব্রাউজার ট্যাব চিরতরে ফ্রিজ হয়ে যায় (`emscripten_set_main_loop` লাগে!)", "Completely frozen browser tab—yield via `emscripten_set_main_loop`"), t("GPU অটো চলে", "Auto GPU"), t("Fast exit", "Fast exit")], correctIndex: 1, explanation: t("ব্রাউজারে `requestAnimationFrame` ইভেন্ট লুপে ইল্ড করতে হয়।", "Use `emscripten_set_main_loop` to cooperate with rendering."), },
    ],
    furtherReading: [REF_EMSCRIPTEN],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("টার্ম:", "Terms:"), terms: [{ term: "Cross-Origin Isolation", meaning: t("COOP+COEP হেডার সক্রিয় নিরাপদ ব্রাউজার কনটেক্সট।", "Required browser sandbox for `SharedArrayBuffer`.") }, { term: "Asyncify", meaning: t("সিঙ্ক C++ কলকে JS Promise-এ থামিয়ে আবার চালু করার Emscripten ট্রান্সফর্ম।", "Wasm unwind/rewind transform for sync blocking calls.") }] },
      naiveExample: { heading: t("Naive: Blocking `while(1)` + Unfreed `_malloc`", "Naive: Desktop Loop & Leaked Heap"), intro: t("ট্যাব ফ্রিজ ও RAM বেড়ে ক্র্যাশ।", "Unusable web UX."), lang: "c", code: `/* while (running) { tick(); render(); } // blocks browser forever! */`, output: `Page Unresponsive + OOM after 2 minutes`, whyItFailed: [t("ব্রাউজার ইভেন্ট লুপে কন্ট্রোল ফেরত দিতে `emscripten_set_main_loop` ও `try/finally _free` দরকার।", "Cooperate with browser event loops and manage linear heap strictly.")] },
      microSteps: [{ stepTitle: t("১. `-O3` + Modularize", "1. Clean Build"), explain: t("`-sMODULARIZE=1 -sEXPORT_ES6=1` দিয়ে React/Next.js-এ সহজে লোড করো।", "Clean ESM import."), lang: "c", code: "em++ -O3 lib.cpp -sMODULARIZE=1 -sEXPORT_ES6=1 -o lib.mjs", output: "ES module + .wasm", breakdown: [t("`ALLOW_MEMORY_GROWTH=1` দিয়ে OOM এড়াও (ক্যাপ সহ)।", "Cap max memory to guard abuse.")] }],
      traps: [
        { title: t("Trap 1: Third-Party Images Blocked by COEP", "Broken CDN Assets"), severity: "crash", lang: "c", incorrectCode: `/* COEP: require-corp without CORP header on external CDN images */`, errorOutput: `ERR_BLOCKED_BY_RESPONSE.NotSameOriginAfterDefaultedToSameOriginByCoep`, correctCode: `/* Use credentialless COEP or serve assets with Cross-Origin-Resource-Policy */`, explanation: t("COEP অন করলে বাইরের ইমেজ/অ্যাড/ফন্টে `CORP` বা `credentialless` যাচাই করো।", "Audit third-party subresources when enabling COOP/COEP."), },
        { title: t("Trap 2: Stale JS `HEAPU8` View After Growth", "Detached ArrayBuffer Crash"), severity: "crash", lang: "c", incorrectCode: `/* const view = Module.HEAPU8; Module._malloc(huge); view[0] = 1; */`, errorOutput: `TypeError: Cannot perform operation on detached ArrayBuffer`, correctCode: `/* Re-read Module.HEAPU8 after any call that might grow Wasm memory! */`, explanation: t("মেমোরি বাড়লে আগের `ArrayBuffer` ডিটাচ হয়ে যায়!", "Never cache typed-array views across calls that may grow memory."), },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** `embind` vs C exports? **Senior:** মেমোরি গ্রোথে `HEAPU8` ডিটাচ হয় কেন? **Staff+:** ব্রাউজার ওয়েব অ্যাপে C++ OpenGL/Vulkan কীভাবে WebGPU/WebGL-এ পোর্ট করবে ও ডাউনলোড কমাতে lazy streaming compile (`instantiateStreaming`) কীভাবে করবে?", "**Staff+:** Serve `.wasm` with `application/wasm` MIME type so browsers stream-compile while downloading.") }], checklist: [t("COOP/COEP verified।", "Pthreads safe."), t("Re-read `HEAPU8` after malloc।", "No detached buffer crash.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Safe `_malloc` Wrapper", "Mini Challenge: Leak-Free JS Glue"), prompt: t("একটি JS হেল্পার লেখো যা `try/finally` দিয়ে `_malloc`, `HEAPU8.set`, `_process`, এবং `_free` করে এবং ডিটাচ হওয়া থেকে বাঁচে।", "Write a JS wrapper passing a `Uint8Array` into Emscripten linear memory and always freeing it."), hint: t("কলের পর `Module.HEAPU8.subarray(...)` নতুন করে নাও।", "Never reuse old views after realloc."), lang: "c", sampleSolution: `// const p=M._malloc(n); try { M.HEAPU8.set(u8,p); M._fn(p,n); return M.HEAPU8.slice(p,p+n); } finally { M._free(p); }`, variationTwists: [{ title: t("MIME Type", "Streaming Compile"), prompt: t("Nginx/Vercel হেডারে `application/wasm` নিশ্চিত করার কনফিগ লেখো।", "Enable fast streaming compilation.") }] },
      nextBridge: { text: t("এবার শেষ ৩টি DSA অ্যালগরিদম লেসন + প্রতিটি লেসনে **Topic-Wise Practice Problem List**: **Heap Sort, Reservoir Sampling ও Geometry**!", "Next: Floyd's O(n) Heapify & Heap Sort, Reservoir Sampling, and Computational Geometry!"), nextSlug: "dsa-heap-sort-priority-internals", nextTitle: t("Heap Sort & Priority Internals", "Heap Sort & Priority Internals") },
    },
  },
];
