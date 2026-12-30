import type { BiText, LessonData, ReadingRef } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

const REF_CPP20: ReadingRef = { title: "C++20 Standard Features — cppreference", author: "cppreference.com", section: t("Modules, Coroutines, jthread & Atomics", "Modules, Coroutines, jthread & Atomics"), isFree: true, url: "https://en.cppreference.com/w/cpp/20" };
const REF_CPP23: ReadingRef = { title: "C++23 Standard Features — cppreference", author: "cppreference.com", section: t("import std; & Library Enhancements", "import std; & Library Enhancements"), isFree: true, url: "https://en.cppreference.com/w/cpp/23" };
const REF_CORE_GUIDE: ReadingRef = { title: "C++ Core Guidelines", author: "Bjarne Stroustrup & Herb Sutter", section: t("Concurrency, Performance & UB Safety", "Concurrency, Performance & UB Safety"), isFree: true, url: "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines" };
const REF_ROADMAP_CPP: ReadingRef = { title: "C++ Developer Roadmap", author: "roadmap.sh", section: t("Sanitizers, Profiling & Debugging", "Sanitizers, Profiling & Debugging"), isFree: true, url: "https://roadmap.sh/cpp" };

export const CPP_PART3_LESSONS: LessonData[] = [
  // 8. L5: Concurrency — std::jthread, Mutex, Atomics, Memory Order & False Sharing
  {
    slug: "cpp-concurrency-jthread-atomics-memory-order",
    stageId: 1,
    order: 707,
    codeMode: "tri-lang",
    title: t("কনকারেন্সি: `std::jthread`, Mutex, `std::atomic`, Memory Order ও False Sharing", "Concurrency: `std::jthread`, Mutex, Atomics, Memory Order & False Sharing"),
    shortTitle: t("jthread, Atomics & Memory", "jthread, Atomics & Memory"),
    summary: t("`std::thread` ডেসট্রাক্টরে `std::terminate` ক্র্যাশ দূর করা **`std::jthread` + `stop_token`**, `std::scoped_lock` ডেডলক-ফ্রি লকিং, **Acquire/Release বনাম Relaxed Memory Order** এবং **64B False Sharing** শেখো।", "Replace fragile `std::thread` with RAII `std::jthread` + cooperative cancellation, prevent deadlocks with `std::scoped_lock`, reason about C++ memory ordering, and eliminate 64-byte false sharing."),
    readMinutes: 26,
    difficulty: "Advanced",
    prerequisites: ["cpp-templates-concepts-ranges-constexpr"],
    whyItMatters: t("C++-এ একটি মাত্র Data Race মানেই **পুরো প্রোগ্রাম Undefined Behavior!** আর দুটি আলাদা `std::atomic<int>` পাশাপাশি থাকলে **False Sharing** মাল্টি-কোর স্কেলিংকে ১০× ধীর করে দেয়!", "One data race makes an entire C++ program UB. And silent 64-byte cache-line ping-ponging makes lock-free code *slower* than single-threaded code."),
    mentalModel: {
      heading: t("RAII Thread (`jthread`) + Lock Order + Cache-Line Isolation (`alignas(64)`)", "Safe Lifetimes, Ordered Locks & Isolated Cache Lines"),
      paragraphs: [
        t("**`std::jthread` (C++20):** ডেস্ট্রাক্টরে নিজেই `request_stop()` ও `join()` কল করে! পুরোনো `std::thread`-এ `join()`/`detach()` ভুলে গেলেই সাথে সাথে **`std::terminate()`** ক্র্যাশ!", "**`std::jthread`:** Fixes `std::thread`'s worst footgun by automatically requesting stop and joining on destruction."),
        t("**`std::scoped_lock lock(m1, m2);` (C++17):** একাধিক মিউটেক্স ডেডলক-ফ্রি অ্যালগরিদমে একসাথে লক করে — লক অর্ডার ইনভার্সন ডেডলক চিরতরে দূর!", "**`std::scoped_lock`:** Locks multiple mutexes simultaneously using deadlock-avoidance ordering."),
        t("**Memory Ordering (`relaxed`, `acquire/release`, `seq_cst`):** শুধু কাউন্টার = `relaxed`; প্রোডিউসার-কনজিউমার ফ্ল্যাগ/ডেটা হ্যান্ডঅফ = **`release` (write) + `acquire` (read)**; পুরো গ্লোবাল অর্ডার = `seq_cst` (ডিফল্ট ও নিরাপদতম!)।", "**Memory Ordering:** Use `seq_cst` by default; `release`/`acquire` pairs synchronize published non-atomic data cleanly; `relaxed` only guarantees atomicity with zero ordering!"),
        t("**False Sharing (`alignas(64)`):** থ্রেড A `counterA` আর থ্রেড B `counterB` আপডেট করলেও দুটো একই **64-বাইট ক্যাশ লাইনে** থাকলে প্রতি রাইটে পুরো লাইন বাউন্স করে → **`alignas(64)`** দাও!", "**False Sharing:** Adjacent atomics modified by different cores bounce the entire 64-byte cache line back and forth — pad hot per-core counters with `alignas(64)`."),
      ],
      analogy: t("দুজনেই একই নোটবুকের আলাদা পাতায় নয়, বরং **একই পাতার** বাঁ ও ডান পাশে লিখতে গেলে প্রতিবার কলম কাড়াকাড়ি হয় = **False Sharing**! আলাদা পাতা (৬৪-বাইট ক্যাশ লাইন) নিলেই দুজনে সমান্তরালে লিখতে পারে!", "Two writers scribbling on opposite halves of one shared sheet fight constantly — give each core its own 64-byte page."),
    },
    predictPuzzle: {
      prompt: t("একটি ফাংশনে `std::thread t(work);` তৈরি হলো, তারপর ফাংশনের শেষে `if (err) return;` হওয়ায় `t.join()` কল হলো না! কী ঘটবে?", "A function spawns `std::thread t(work);` and hits an early return before calling `t.join()`. What happens immediately?"),
      answer: t("**`std::terminate()` দিয়ে পুরো প্রসেস ক্র্যাশ!** `t` তখনো `joinable()` অবস্থায় ধ্বংস হচ্ছে — তাই C++20-এ সর্বদা **`std::jthread`** ব্যবহার করো!", "**Immediate `std::terminate()` process crash!** Destroying a joinable `std::thread` always aborts. Use **`std::jthread`**!"),
    },
    visualizerId: "race-condition",
    visualizerIntro: t("দুটি থ্রেডের নন-অ্যাটমিক Read-Modify-Write ইন্টারলিভিং কীভাবে লস্ট আপডেট ও ডেটা রেস ঘটায় দেখে নাও।", "Watch unsynchronized thread interleavings silently drop updates."),
    codeExample: {
      title: t("C++20 `std::jthread` + `stop_token` + `alignas(64)` (vs Rust / C#)", "Cooperative `std::jthread` & Padded Atomics — C++23 vs Rust / C#"),
      description: t("ডেডলক- ও ক্র্যাশমুক্ত থ্রেড লাইফটাইম এবং ক্যাশ-লাইন আইসোলেশন।", "Safe RAII thread shutdown with padded counters."),
      c: {
        code: `#include <atomic>
#include <chrono>
#include <iostream>
#include <thread>

struct alignas(64) PaddedCounter { std::atomic<long> value{0}; };

int main() {
    PaddedCounter a, b;
    {
        std::jthread t1([&](std::stop_token st) {
            while (!st.stop_requested()) a.value.fetch_add(1, std::memory_order_relaxed);
        });
        std::jthread t2([&](std::stop_token st) {
            while (!st.stop_requested()) b.value.fetch_add(1, std::memory_order_relaxed);
        });
        std::this_thread::sleep_for(std::chrono::milliseconds(20));
    } // automatically calls request_stop() + join() on both!
    std::cout << "a=" << a.value.load() << " b=" << b.value.load() << "\\n";
}`,
        note: t("কোনো ম্যানুয়াল `join()` নেই; `alignas(64)` দুই কাউন্টারকে আলাদা ক্যাশ লাইনে রেখেছে!", "Zero false sharing and automatic cooperative shutdown at scope exit."),
        runCmd: "g++ -std=c++23 -O2 -pthread -fsanitize=thread jt.cpp -o jt && ./jt",
      },
      rust: {
        code: `use std::sync::atomic::{AtomicBool, AtomicI64, Ordering};
use std::thread;
#[repr(align(64))] struct Padded(AtomicI64);
fn main() {
    let stop = AtomicBool::new(false); let a = Padded(AtomicI64::new(0));
    thread::scope(|s| {
        s.spawn(|| while !stop.load(Ordering::Acquire) { a.0.fetch_add(1, Ordering::Relaxed); });
        stop.store(true, Ordering::Release);
    }); // guaranteed join before scope returns!
    println!("a={}", a.0.load(Ordering::Relaxed));
}`,
        note: t("Rust-এর `thread::scope` এবং `Send`/`Sync` ট্রেইট কম্পাইল-টাইমেই ডেটা রেস আটকায়!", "Rust prevents data races statically; C++ requires TSan + discipline."),
        runCmd: "rustc jt.rs && ./jt",
      },
      csharp: {
        code: `using var cts = new CancellationTokenSource(20);
long count = 0;
var task = Task.Run(() => { while (!cts.Token.IsCancellationRequested) Interlocked.Increment(ref count); });
task.Wait();
Console.WriteLine($"count={count}");`,
        note: t("C#-এর `CancellationToken` ও `std::stop_token` একই কো-অপারেটিভ ক্যানসেলেশন মডেল।", "Exact match to C++20 `std::stop_token`."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("`std::thread` নয় → `jthread`", "Adopt `std::jthread`"), detail: t("আর্লি রিটার্ন/এক্সেপশনে `std::terminate()` চিরতরে দূর।", "RAII join + built-in cooperative `stop_token`.") },
      { title: t("একাধিক লক → `scoped_lock`", "Use `std::scoped_lock`"), detail: t("একই সাথে ২+ মিউটেক্স ডেডলক-ফ্রি লক করে।", "Eliminates lock-order inversion deadlocks.") },
      { title: t("`volatile` ≠ থ্রেড-সেফ!", "`volatile` Is NOT Atomic"), detail: t("`volatile` কেবল MMIO/হ্যান্ডলিংয়ের জন্য — কনকারেন্সিতে সর্বদা `std::atomic`!", "Never use `volatile` for inter-thread synchronization.") },
    ],
    tradeoffColumns: ["Memory Order", "Guarantee", "Cost"],
    tradeoffs: [
      { label: t("`relaxed`", "`relaxed`"), c: t("Atomicity only, no ordering", "Atomicity only"), rust: t("Fastest (stats counters)", "Cheapest"), csharp: t("Unsafe for publishing data!", "Never for flags") },
      { label: t("`acquire / release`", "`acquire/release`"), c: t("Synchronizes data handoff", "Happens-before edge"), rust: t("Cheap on x86, safe on ARM!", "Fast lock-free"), csharp: t("Ideal for queues/flags", "Standard choice") },
      { label: t("`seq_cst`", "`seq_cst`"), c: t("Total global order", "Full order"), rust: t("Fence cost on ARM/weak CPUs", "Fence cost"), csharp: t("Safest default", "Safest default") },
    ],
    quiz: [
      { id: "cpp-cc-q1", question: t("`std::thread` তৈরি করে `join()` বা `detach()` কল করার আগেই অবজেক্ট ধ্বংস হলে কী ঘটে?", "Destroying a joinable `std::thread` without `join()`/`detach()` causes:"), options: [t("সাথে সাথে **`std::terminate()`** (পুরো প্রসেস ক্র্যাশ!)", "Immediate `std::terminate()` abort!"), t("অটো `join()` হয়", "Auto joins"), t("অটো `detach()` হয়", "Auto detaches")], correctIndex: 0, explanation: t("এ জন্যই C++20-এ `std::jthread` আনা হয়েছে।", "Prefer `std::jthread` everywhere.") },
      { id: "cpp-cc-q2", question: t("মাল্টিথ্রেডেড C++-এ **`volatile bool ready = false;`** দিয়ে থ্রেড সিগন্যাল করলে কেন বাগ হয়?", "Why does `volatile bool ready` fail for inter-thread synchronization in C++?"), options: [t("`volatile` কোনো অ্যাটমিসিটি বা happens-before মেমরি ব্যারিয়ার দেয় না — সরাসরি Data Race (UB)!", "`volatile` provides zero atomicity or ordering — it is a data race (UB)!"), t("`volatile` সবসময় লক নেয়", "Takes slow lock"), t("এটি ১০০% নিরাপদ", "100% safe")], correctIndex: 0, explanation: t("Java/C# `volatile`-এর সাথে C++ `volatile` গুলিয়ে ফেলা সবচেয়ে মারাত্মক ভুল — সর্বদা `std::atomic` ব্যবহার করো!", "Never confuse C# `volatile` with C++ `volatile`!") },
      { id: "cpp-cc-q3", question: t("দুটি ভিন্ন থ্রেড দুটি **আলাদা** `std::atomic<int>` আপডেট করছে, তবুও ১-থ্রেডের চেয়ে ৪× ধীর কেন?", "Two threads increment separate `std::atomic<int>` variables side by side and run 4× slower. Cause?"), options: [t("False Sharing — দুটোই একই 64-byte ক্যাশ লাইনে বসে বাউন্স করছে! (`alignas(64)` দাও)", "False sharing across the same 64-byte cache line! Pad with `alignas(64)`."), t("RAM শেষ", "Out of RAM"), t("অ্যাটমিক Broken", "Broken atomics")], correctIndex: 0, explanation: t("ক্যাশ-কোহেরেন্স প্রোটোকল (MESI) পুরো ৬৪-বাইট লাইনটি কোরগুলোর মাঝে টেনে আনে।", "Pad per-thread hot counters onto separate cache lines.") },
      { id: "cpp-cc-q4", question: t("প্রোডিউসার `data = 42; ready.store(true, relaxed);` আর কনজিউমার `while (!ready.load(relaxed)); print(data);` করলে ARM CPU-তে কী বিপদ?", "Producer writes `data = 42` then `ready.store(true, relaxed)` on ARM. What can happen?"), options: [t("CPU রিঅর্ডারিংয়ের কারণে কনজিউমার `ready == true` দেখেও পুরোনো `data` (`0`!) পড়তে পারে (`release/acquire` লাগে!)", "CPU/compiler reordering lets consumer observe `ready == true` with stale `data == 0`!"), t("সবসময় `42` প্রিন্ট হবে", "Always 42"), t("কম্পাইল হয় না", "Compile error")], correctIndex: 0, explanation: t("ডেটা পাবলিশিংয়ে অবশ্যই `release` (store) ও `acquire` (load) জোড়া ব্যবহার করো।", "`release`/`acquire` establishes a happens-before edge.") },
      { id: "cpp-cc-q5", question: t("`condition_variable::wait(lk)` ব্যবহার করার সময় `if (!ready)`-এর বদলে **`while (!ready)`** (predicate) লেখা বাধ্যতামূলক কেন?", "Why must `condition_variable::wait` ALWAYS check the condition in a loop (`while`/predicate)?"), options: [t("Spurious Wakeup ও Lost Race — কোনো সিগন্যাল ছাড়াই OS থ্রেড জাগিয়ে দিতে পারে!", "OS threads can wake spuriously without the condition becoming true!"), t("বেশি CPU খাওয়ার জন্য", "More CPU"), t("শুধু স্টাইল", "Style only")], correctIndex: 0, explanation: t("`cv.wait(lk, [&]{ return ready; });` ফর্মটি সর্বদা নিরাপদ।", "Always pass a predicate lambda to `cv.wait()`.") },
    ],
    furtherReading: [REF_CPP20, REF_CORE_GUIDE],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি শব্দ:", "Terms:"), terms: [{ term: "Data Race", meaning: t("একই মেমরিতে ২ থ্রেডের অ-সমন্বিত অ্যাক্সেস (কমপক্ষে ১টি রাইট) → C++-এ UB!", "Unsynchronized concurrent access with >= 1 write → UB!") }, { term: "False Sharing", meaning: t("একই ৬৪-বাইট ক্যাশ লাইনে থাকা ভিন্ন ভ্যারিয়েবল দুই কোরে মডিফাই হয়ে থ্রুপুট ধস।", "Cache-line ping-pong between unrelated variables.") }, { term: "Spurious Wakeup", meaning: t("কোনো `notify` ছাড়াই `condition_variable` থেকে থ্রেড জেগে ওঠা।", "Unexpected thread wakeup requiring a loop predicate.") }] },
      naiveExample: { heading: t("ভুল: `if (m1)` লক ইনভার্সন ও `volatile` ফ্ল্যাগ", "Naive: Lock-Order Deadlock"), intro: t("থ্রেড ১ `A → B` ও থ্রেড ২ `B → A` লক করলেই স্থায়ী হ্যাং!", "Opposite lock acquisition orders deadlock immediately."), lang: "c", code: `// T1: lock(a); lock(b);  |  T2: lock(b); lock(a); // DEADLOCK!`, output: `TSan: lock-order-inversion (potential deadlock)!`, whyItFailed: [t("`std::scoped_lock lk(a, b);` ব্যবহার করো।", "Always lock multiple mutexes with `std::scoped_lock`.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: Safe Predicate CV Wait", "Step 1: Predicate Condition Variable"), explain: t("স্পিউরিয়াস ওয়েকআপ আটকাতে ল্যাম্বডা প্রেডিকেট দাও।", "Use predicate overload cleanly."), lang: "c", code: `cv.wait(lk, [&] { return !queue.empty() || stop.stop_requested(); });`, output: `Zero spurious wake bugs, clean shutdown`, breakdown: [t("স্টপ টোকেনকেও প্রেডিকেটে রাখলে শাটডাউনে থ্রেড হ্যাং করে না!", "Including stop condition guarantees responsive exit.")] }],
      traps: [
        { title: t("Trap 1: `volatile` as Mutex Replacement", "Data Race With `volatile`"), severity: "crash", lang: "c", incorrectCode: `volatile bool done = false; // thread 1 sets true, thread 2 spins`, errorOutput: `TSan: WARNING: data race!`, correctCode: `std::atomic<bool> done{false};`, explanation: t("থ্রেড সিঙ্ক্রোনাইজেশনে শুধু `std::atomic`।", "Replace `volatile` with `std::atomic`.") },
        { title: t("Trap 2: Unprotected `std::unordered_map`", "Concurrent Read+Write UB"), severity: "crash", lang: "c", incorrectCode: `// T1 reads map[k] while T2 inserts map[other] (may rehash!)`, errorOutput: `TSan race / random segfault!`, correctCode: `// Guard with std::shared_mutex (shared_lock read, unique_lock write)`, explanation: t("একই সময়ে রাইট চললে শুধু রিডও নিরাপদ নয়।", "Guard mutating maps with a mutex or shard locks.") },
        { title: t("Trap 3: `std::jthread` Lambda Capturing Dead Stack", "Dangling Capture in Thread"), severity: "crash", lang: "c", incorrectCode: `void spawn() { int local = 5; t_member = std::jthread([&]{ use(local); }); }`, errorOutput: `ASan: stack-use-after-return!`, correctCode: `// Capture by value [=] or ensure thread finishes before stack pops!`, explanation: t("`[&]` দিয়ে থ্রেডে লোকাল পাঠানোর আগে লাইফটাইম নিশ্চিত করো।", "Prefer explicit value captures across threads.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("হাই-স্কেল C++ ইন্টারভিউয়ের সবচেয়ে কঠিন প্রশ্ন:", "Principal concurrency probes:"), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** `std::jthread` বনাম `std::thread`। **Senior:** `acquire/release` x86-তে ফ্রি মনে হলেও ARM/Apple Silicon-এ বাগ ধরে কেন? **Staff+:** ABA Problem (lock-free stack)-এ Tagged Pointer বা Hazard Pointer কীভাবে সমাধান দেয়?", "**Senior:** x86's strong TSO hides missing `acquire/release` bugs that blow up on ARM64! **Staff+:** Solving lock-free ABA with tagged pointers/hazard pointers.") }], checklist: [t("ThreadSanitizer (`-fsanitize=thread`) ক্লিন।", "TSan clean under stress test."), t("হট কাউন্টারে `alignas(64)`।", "Hot per-core atomics cache-padded.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Cooperative `jthread` Pool", "Mini Challenge: Clean-Shutdown Worker Pool"), prompt: t("`mb-cpp-jthread-pool` তৈরি করো — `std::queue` + `mutex` + `condition_variable` + `std::jthread` দিয়ে শূন্য হ্যাংয়ে শাটডাউন নিশ্চিত করো।", "Build a bounded thread pool shutting down cleanly via `stop_token`."), hint: t("ডেস্ট্রাক্টরে `request_stop()` এর পর `cv.notify_all()` কল করতে ভুলবে না!", "Notify all waiting workers after requesting stop!"), lang: "c", sampleSolution: `// See Micro-Build: mb-cpp-jthread-pool`, variationTwists: [{ title: t("Run Under TSan", "Verify Zero Races"), prompt: t("`-fsanitize=thread` দিয়ে ১০০,০০০ জব সাবমিট করে ০ ডেটা রেস প্রমাণ করো।", "Stress-test 100k tasks under ThreadSanitizer.") }, { title: t("Bounded Backpressure", "Cap Queue Length"), prompt: t("কিউ পূর্ণ হলে প্রোডিউসারকে `cv.wait` দিয়ে ব্লক করে OOM আটকাও।", "Add producer backpressure on full queue.") }] },
      nextBridge: { text: t("এবার যাও আধুনিক C++20/23 ইকোসিস্টেমে: Modules, Coroutines ও Sanitizers (`ASan`/`UBSan`/`TSan`)!", "Next: C++20 Modules, Coroutines, and catching every hidden bug with ASan/UBSan/TSan."), nextSlug: "cpp-modules-coroutines-sanitizers", nextTitle: t("Modules, Coroutines & Sanitizers", "Modules, Coroutines & Sanitizers") },
    },
  },

  // 9. L6-L7: Modules, Coroutines & Sanitizers
  {
    slug: "cpp-modules-coroutines-sanitizers",
    stageId: 1,
    order: 708,
    codeMode: "tri-lang",
    title: t("C++20/23 Modules, Coroutines ও Sanitizers (`ASan`/`UBSan`/`TSan`)", "C++20/23 Modules, Coroutines & Sanitizers"),
    shortTitle: t("Modules, Coros & Sanitizers", "Modules, Coros & Sanitizers"),
    summary: t("`#include` ম্যাক্রো জট ভাঙতে **C++20 Modules (`export module` / `import std;`)**, ল্যাজি জেনারেটর ও async **Coroutines (`co_yield`, `co_await`)**, এবং **`ASan`/`UBSan`/`TSan`** দিয়ে প্রোডাকশন বাগ ধরা শেখো।", "Speed builds and stop macro leaks with C++20 Modules (`import std;`), master stackless Coroutines without dangling lambda captures, and weaponize ASan/UBSan/TSan in CI."),
    readMinutes: 23,
    difficulty: "Advanced",
    prerequisites: ["cpp-concurrency-jthread-atomics-memory-order"],
    whyItMatters: t("C++ কোডে যেকোনো পরিবর্তন করলে `CI`-তে Sanitizers না চালানো মানে চোখ বন্ধ করে হাইওয়েতে গাড়ি চালানো! আর বড় প্রজেক্টে Modules ও Coroutines হলো ২০২৬/২০২৭-এর আধুনিক মানদণ্ড।", "Sanitizers turn invisible UB, races, and leaks into instant stack traces in CI. Modules cut rebuild pain, and Coroutines enable lightweight generators and async I/O."),
    mentalModel: {
      heading: t("Modules (AST Snapshot) · Coroutines (Stackless State Machine) · Sanitizers (X-Ray)", "Fast Isolation, Suspended Frames & Runtime X-Rays"),
      paragraphs: [
        t("**Modules (`export module math;`, `import math;`):** `#include` প্রতি ফাইলে টেক্সট কপি-পেস্ট করে; Module **১ বার কম্পাইল হয়ে** বাইনারি ইন্টারফেস দেয় — কোনো ম্যাক্রো লিক নেই, ফাস্টার বিল্ড! (C++23: **`import std;`**!)।", "**Modules:** Compiled once, imported cleanly without header order bugs or macro pollution."),
        t("**Stackless Coroutines (`co_yield`, `co_await`, `co_return`):** ফাংশন মাঝপথে থেমে ফ্রেমটিকে হিপে সেভ রাখে (HALO অপ্টিমাইজেশন হলে স্ট্যাকেই!)। **সাবধান:** Coroutine ল্যাম্বডায় `[&]` ক্যাপচার করলে সাসপেন্ড হওয়ার পর ল্যাম্বডা ধ্বংস হয়ে **dangling `this`!**", "**Coroutines:** Suspendable state machines — never capture local refs into coroutine lambdas (`co_await` outlives the lambda object!)."),
        t("**৩টি অপরিহার্য Sanitizer (CI-তে বাধ্যতামূলক!):** **ASan** (UAF, buffer overflow, double-free, leak), **UBSan** (signed overflow, misaligned/null deref, shift UB), **TSan** (data race, deadlock)। *(মনে রাখো: ASan ও TSan একসাথে চালু করা যায় না — আলাদা CI জব!)*", "**Sanitizer Trio:** Run ASan+UBSan in one CI build and TSan in a separate CI build (incompatible together!)."),
      ],
      analogy: t("`#include` মানে প্রতি চিঠিতে পুরো আইনগ্রন্থ ফটোকপি করে পাঠানো; **Module** মানে লাইব্রেরির কার্ড রেখে দেওয়া! আর **Sanitizer** হলো এক্স-রে মেশিন — যা বাইরে থেকে ‘চলছে’ মনে হলেও ভেতরের ভাঙা হাড় (UB) সাথে সাথে ধরে ফেলে!", "Modules replace copy-pasted textbooks with indexed references; Sanitizers X-ray binaries for silent memory fractures."),
    },
    predictPuzzle: {
      prompt: t("একটি C++20 Coroutine ল্যাম্বডা `auto make = [&]() -> Task { co_await sleep(10); use(x); };` তৈরি করে `return make();` কল করলে কী ভয়ঙ্কর বাগ ঘটে?", "What fatal bug hides in returning `auto f = [x]() -> Task { co_await wait(); use(x); }; return f();`?"),
      answer: t("**Dangling Lambda Capture (`use-after-free`)!** Coroutine ফ্রেমটি ল্যাম্বডার বাইরের ক্যাপচারড `x` কপি করে না — বরং ল্যাম্বডা অবজেক্টের `this` পয়েন্টার ধরে রাখে! `return f();`-এ ল্যাম্বডা ধ্বংস হতেই `use(x)` সরাসরি **heap/stack UAF**! ফিক্স: **ল্যাম্বডা নয়, প্যারামিটার হিসেবে ভ্যালু পাস করো!**", "**Dangling `this` UAF!** Coroutine bodies capture the lambda object by reference, which dies right at return! Pass arguments explicitly as function parameters instead."),
    },
    visualizerId: "csharp-async-flow",
    visualizerIntro: t("Stackless coroutine সাসপেন্ড ও রিজিউম স্টেট মেশিন কীভাবে চলে তা C# async/await-এর একই মডেলে দেখে নাও।", "Visualize stackless suspend/resume state machines (identical execution model to C++20 coroutines)."),
    codeExample: {
      title: t("Sanitizer-Verified Bounds/UB Check & C++20/23 Module Blueprint (vs Rust / C#)", "Modules, Coroutines & ASan/UBSan — C++23 vs Rust / C#"),
      description: t("আধুনিক মডিউল সিনট্যাক্স এবং CI-তে Sanitizers ব্যবহারের প্রোডাকশন প্যাটার্ন।", "Clean module declaration and sanitizer test harness."),
      c: {
        code: `// File: math_mod.cppm (C++20/23 Module Interface)
//   export module math_mod;
//   export int add_safe(int a, int b) { return a + b; }
//
// File: main.cpp (run with ASan + UBSan!)
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v{10, 20, 30};
    // Change v[2] to v[3] to watch ASan catch instant out-of-bounds!
    std::cout << "ok=" << v.at(2) << "\\n";
    return 0;
}
// CI Job 1: g++ -std=c++23 -g -O1 -fsanitize=address,undefined -fno-omit-frame-pointer main.cpp
// CI Job 2: g++ -std=c++23 -g -O1 -pthread -fsanitize=thread main.cpp`,
        note: t("`-O1 -g -fno-omit-frame-pointer` দিলে Sanitizer স্ট্যাক ট্রেস একদম নিখুঁত আসে।", "Always pass `-g -fno-omit-frame-pointer` for crystal-clear sanitizer traces."),
        runCmd: "g++ -std=c++23 -g -O1 -fsanitize=address,undefined -fno-omit-frame-pointer main.cpp -o app && ./app",
      },
      rust: {
        code: `// Rust uses native modules (mod/use), async/await, and Miri for unsafe checks!
mod math_mod { pub fn add_safe(a: i32, b: i32) -> i32 { a + b } }
fn main() { println!("ok={}", math_mod::add_safe(10, 20)); }`,
        note: t("Rust শুরু থেকেই `#include`-মুক্ত মডিউল ও সেফ `async`/Miri নিয়ে এসেছে।", "Rust embeds modules and borrow-checked coroutines natively."),
        runCmd: "rustc main.rs && ./main",
      },
      csharp: {
        code: `async Task<int> ComputeAsync(int x) { await Task.Yield(); return x * 2; }
Console.WriteLine($"ok={await ComputeAsync(15)}");`,
        note: t("C# `async`/`await` ও C++20 Coroutines উভয়ই কম্পাইলার-জেনারেটেড স্টেট মেশিন।", "Both compile suspend points into state machines."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("CI-তে ২টি Sanitizer জব", "Split ASan+UBSan vs TSan"), detail: t("ASan ও TSan এক বাইনারিতে একসাথে চলে না — আলাদা CI জবে চালাও।", "Never combine ASan and TSan flags in one binary.") },
      { title: t("Coroutine Lambda সাবধান", "Pass Coroutine Args by Value"), detail: t("ল্যাম্বডা ক্যাপচার `[x]`/`[&]` সাসপেন্ড পয়েন্টের পর dangling হয়।", "Use normal functions taking args by value.") },
      { title: t("Modules = Macro Firewall", "Stop Macro Pollution"), detail: t("C++23 `import std;` ও মডিউল বড় প্রজেক্টে হেডার ডিপেন্ডেন্সি জট কাটে।", "Macros never leak out of module interfaces.") },
    ],
    tradeoffColumns: ["Tool", "Catches", "Overhead"],
    tradeoffs: [
      { label: t("ASan + LSan", "ASan + LSan"), c: t("UAF, overflow, double-free, leaks", "Memory safety bugs"), rust: t("~2x slowdown (dev/CI)", "~2x"), csharp: t("Separate from TSan", "CI only") },
      { label: t("UBSan", "UBSan"), c: t("Signed overflow, shift, null, align", "UB traps"), rust: t("Tiny (~1.2x)", "~1.2x"), csharp: t("Combine with ASan!", "Pair with ASan") },
      { label: t("TSan", "TSan"), c: t("Data races, lock-order inversion", "Concurrency bugs"), rust: t("~5–15x slowdown", "~5–15x"), csharp: t("Dedicated CI job", "Own job") },
    ],
    quiz: [
      { id: "cpp-mc-q1", question: t("`g++ -fsanitize=address,thread` একসাথে দিলে কী ঘটে?", "Can you pass `-fsanitize=address,thread` together on the same binary?"), options: [t("ভুল/incompatible — ASan ও TSan আলাদা বিল্ড জবে চালাতে হয়!", "Incompatible — run ASan+UBSan and TSan in separate CI builds!"), t("সবচেয়ে দ্রুত কাজ করে", "Fastest"), t("দুটোই একই টুল", "Same tool")], correctIndex: 0, explanation: t("উভয়ই শ্যাডো-মেমরি ম্যাপার ব্যবহার করে বলে একসাথে চলে না।", "Shadow-memory runtimes conflict; keep separate CI matrix jobs.") },
      { id: "cpp-mc-q2", question: t("C++20 Coroutine ল্যাম্বডায় `[x]` বাই-ভ্যালু ক্যাপচার করলেও ল্যাম্বডা ধ্বংস হলে ক্র্যাশ হয় কেন?", "Why does `[x]() -> Task { co_await ...; use(x); }` still crash even when capturing `x` by value?"), options: [t("কারণ করুটিন ফ্রেম ল্যাম্বডার **`this` পয়েন্টার** ধরে রাখে — ল্যাম্বডা টেম্পোরারি মরলেই `this->x` dangling!", "Coroutine captures the lambda object's `this` pointer, which dangles when the temporary lambda dies!"), t("`co_await` ভ্যালু মুছে দেয়", "Clears value"), t("সবসময় নিরাপদ", "Always safe")], correctIndex: 0, explanation: t("C++ Core Guideline CP.51: করুটিনে ল্যাম্বডা ক্যাপচার না করে ফাংশন প্যারামিটার দাও।", "Never capture into coroutine lambdas that outlive the closure.") },
      { id: "cpp-mc-q3", question: t("পুরোনো `#include` হেডার বনাম C++20 Modules-এর মূল পার্থক্য?", "Core difference between `#include` and C++20 Modules?"), options: [t("Module একবার কম্পাইল হয়ে বাইনারি ইন্টারফেস দেয় ও কোনো `#define` ম্যাক্রো লিক করে না!", "Compiled once into a BMI with zero macro leakage or header-order fragility!"), t("Module রানটাইম VM-এ চলে", "Runs on VM"), t("Module শুধু Windows-এ", "Windows only")], correctIndex: 0, explanation: t("এতে `#pragma once` হ্যাক ও ইনক্লুড-অর্ডার বাগ কমে যায়।", "Clean encapsulation and faster parsing.") },
      { id: "cpp-mc-q4", question: t("কোন Sanitizer `x + 1` signed integer overflow ও ভুল বিট-শিফট (`1 << 32`) সঙ্গে সঙ্গে ধরে?", "Which sanitizer immediately flags signed integer overflow and invalid bit shifts?"), options: [t("UBSan (`-fsanitize=undefined`)", "UBSan (`-fsanitize=undefined`)"), t("TSan", "TSan"), t("Clang-Format", "Clang-Format")], correctIndex: 0, explanation: t("UBSan `-O1`-এর সাথে খুব কম খরচেই বিপজ্জনক UB ধরে ফেলে।", "Pair ASan and UBSan in every debug/CI run.") },
      { id: "cpp-mc-q5", question: t("রিলিজ `-O3`-এর আগে CI-তে `Sanitizer` ও `clang-tidy` চালানোর সেরা কারণ?", "Why run ASan/UBSan/TSan on EVERY pull request in CI?"), options: [t("চুপচাপ লুকিয়ে থাকা UB/Race/Leak রিলিজ বিল্ডে বিস্ফোরিত হওয়ার আগেই PR-এ exact লাইন-নম্বরসহ ধরা পড়ে!", "Catches silent UB, races, and leaks on the exact offending PR with clear stack traces!"), t("বাইনারি সাইজ কমায়", "Shrinks binary"), t("কোড অটো-লিখে", "Writes code")], correctIndex: 0, explanation: t("C++-এ ইউনিট টেস্ট ‘পাস’ করলেও Sanitizer ছাড়া UAF লুকিয়ে থাকতে পারে!", "Tests alone miss latent UB; sanitizers expose it immediately.") },
    ],
    furtherReading: [REF_CPP20, REF_CPP23, REF_ROADMAP_CPP],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি শব্দ:", "Terms:"), terms: [{ term: "BMI", meaning: t("Binary Module Interface — কম্পাইল্ড C++20 মডিউল স্ন্যাপশট।", "Pre-parsed module metadata.") }, { term: "Stackless Coroutine", meaning: t("নিজের পূর্ণ OS স্ট্যাক নয়, কেবল সাসপেন্ডেড ফ্রেম হিপে রাখে।", "Suspends via compiler-generated state frame.") }, { term: "Shadow Memory", meaning: t("Sanitizer-দের মেমরি বৈধতা ট্র্যাক করার গোপন বাইট-ম্যাপ।", "Metadata map tracking validity per byte.") }] },
      naiveExample: { heading: t("ভুল: শুধু ‘আমার মেশিনে চলছে’ ভেবে Sanitizer ছাড়া শিপ!", "Naive: Shipping Without Sanitizers"), intro: t("হিপের ১ বাইট ওভাররিড ডিবাগ বিল্ডে চুপ থাকে কিন্তু প্রোডাকশনে ২ সপ্তাহ পর ক্র্যাশ করে!", "1-byte heap overflows often stay silent until production layout shifts."), lang: "c", code: `int a[4] = {1,2,3,4}; return a[4]; // might "work" without UBSan/ASan!`, output: `ASan: stack-buffer-overflow on address 0x... READ of size 4`, whyItFailed: [t("প্রতি PR-এ `-fsanitize=address,undefined` বাধ্যতামূলক করো।", "Gate PRs with ASan/UBSan + TSan.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: Safe Generator (C++23 `std::generator`)", "Step 1: Lazy `co_yield` Sequence"), explain: t("অসীম বা বড় সিকোয়েন্স পুরো ভেক্টরে না জমিয়ে `co_yield` দিয়ে তৈরি করো।", "Yield elements lazily without pre-allocating buffers."), lang: "c", code: `// std::generator<int> range(int n) { for (int i = 0; i < n; ++i) co_yield i; }`, output: `Zero container allocation for huge streams`, breakdown: [t("পাইথনের `yield`-এর মতোই টাইপ-সেফ ও জিরো-অ্যাডহেড!", "Typed lazy generators in C++23.")] }],
      traps: [
        { title: t("Trap 1: Coroutine Lambda Capture", "Dangling Closure `this`"), severity: "crash", lang: "c", incorrectCode: `auto f = [x]() -> Task { co_await sleep(); use(x); }; return f();`, errorOutput: `ASan: heap/stack-use-after-free on lambda capture!`, correctCode: `Task run(int x) { co_await sleep(); use(x); }`, explanation: t("ল্যাম্বডা নয়, প্লেইন ফাংশনে বাই-ভ্যালু আর্গুমেন্ট দাও।", "Pass coroutine state explicitly as parameters.") },
        { title: t("Trap 2: Forgetting `fno-omit-frame-pointer`", "Unreadable Sanitizer Trace"), severity: "perf", lang: "c", incorrectCode: `g++ -O2 -fsanitize=address main.cpp // stripped frame pointers`, errorOutput: `Truncated confusing call stack!`, correctCode: `g++ -g -O1 -fno-omit-frame-pointer -fsanitize=address,undefined main.cpp`, explanation: t("ফ্রেম পয়েন্টার রাখলে নিখুঁত স্ট্যাক ট্রেস মেলে।", "Preserve frame pointers in sanitizer builds.") },
        { title: t("Trap 3: Mixing ASan + TSan", "Incompatible Runtime Flags"), severity: "compile-error", lang: "c", incorrectCode: `g++ -fsanitize=address,thread main.cpp`, errorOutput: `error: '-fsanitize=address' cannot be combined with '-fsanitize=thread'`, correctCode: `// Use 2 separate CMake presets / CI matrix jobs`, explanation: t("উভয়ই আলাদা শ্যাডো মেমরি চায়।", "Always run ASan+UBSan and TSan separately.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("সিনিয়র টুলিং ও আর্কিটেকচার:", "Key probes:"), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** `ASan` বনাম `UBSan` বনাম `TSan`। **Senior:** `Fuzzing` (`libFuzzer` + `ASan`) কীভাবে পার্সার বাগ ২৪ ঘণ্টায় হাজারো খুঁজে বের করে? **Staff+:** বড় C++ মনোরিপোতে হেডার থেকে `C++20 Modules`-এ ধাপে ধাপে মাইগ্রেট করার নিরাপদ কৌশল কী?", "**Senior:** Coverage-guided `libFuzzer` + ASan for parsers. **Staff+:** Incremental header-unit migration toward modules.") }], checklist: [t("ASan+UBSan ও TSan আলাদা CI জবে।", "Both sanitizer jobs green."), t("Coroutine-এ ল্যাম্বডা ক্যাপচার নেই।", "Zero dangling coroutine closures.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Catch 2 Bugs With Sanitizers", "Mini Challenge: Break & Catch With ASan/UBSan"), prompt: t("একটি ছোট C++ ফাইলে ইচ্ছাকৃতভাবে (1) ১-বাইট ওভারফ্লো এবং (2) signed overflow লিখে `ASan`/`UBSan` দিয়েexact লাইন-নম্বর বের করে ফিক্স করো।", "Trigger both a 1-byte out-of-bounds read and signed overflow, inspect ASan/UBSan diagnostics, and fix cleanly."), hint: t("`-O1 -g -fno-omit-frame-pointer` দাও।", "Keep debug symbols enabled."), lang: "c", sampleSolution: `// Expected: ASan catches OOB, UBSan catches signed wrap!`, variationTwists: [{ title: t("Add `TSan`", "Catch Deliberate Race"), prompt: t("২টি `jthread` দিয়ে অরক্ষিত `int c++` চালিয়ে `TSan` রিপোর্ট দেখো।", "Watch TSan catch unsynchronized increments.") }, { title: t("Add `clang-tidy`", "Static Analysis"), prompt: t("`bugprone-*` ও `cppcoreguidelines-*` চেক চালাও।", "Enable Core Guidelines static checks.") }] },
      nextBridge: { text: t("সর্বশেষ Top 1% Principal টিয়ারে দেখো UB, Strict Aliasing, Custom Allocators, Cache-Line Layout ও ABI Stability!", "Final Principal Tier: UB semantics, strict aliasing, arena allocators, data-oriented cache design & ABI stability."), nextSlug: "cpp-ub-allocators-cache-abi-internals", nextTitle: t("UB, Allocators & ABI", "UB, Allocators & ABI") },
    },
  },

  // 10. L8-L9+: UB, Strict Aliasing, Custom Allocators, Cache & ABI Internals
  {
    slug: "cpp-ub-allocators-cache-abi-internals",
    stageId: 1,
    order: 709,
    codeMode: "tri-lang",
    title: t("Top 1% C++ ইন্টারনালস: UB, Strict Aliasing, Arena Allocators, Cache ও ABI", "Top 1% C++ Internals: UB, Strict Aliasing, Allocators, Cache & ABI"),
    shortTitle: t("UB, Allocators & ABI", "UB, Allocators & ABI"),
    summary: t("রিলিজ `-O2`/`-O3`-এ কম্পাইলার কীভাবে UB ধরে কোড **মুছে ফেলে** (Signed Overflow, Null Check Removal), **Strict Aliasing → `std::bit_cast`**, **Arena/Pool Allocator (`std::pmr`)**, AoS বনাম SoA এবং **ABI Breakage** গভীরভাবে শেখো।", "Master how optimizers exploit UB (`-O3`), type-punning safely via C++20 `std::bit_cast`, blazing-fast Arena/PMR allocators, data-oriented SoA cache layout, and binary ABI stability."),
    readMinutes: 26,
    difficulty: "Advanced",
    prerequisites: ["cpp-modules-coroutines-sanitizers"],
    whyItMatters: t("গেম ইঞ্জিন (Unreal), ব্রাউজার (Chromium), ডেটাবেস (ClickHouse/RocksDB) ও HFT সিস্টেমে **শেষ ১০× স্পিড** আসে `new`/`malloc` কমিয়ে Arena Allocator, SoA ক্যাশ লেআউট এবং শূন্য-UB কোড থেকে!", "The final 10× speedup in databases, game engines, and trading systems comes from arenas/PMR, cache-friendly SoA arrays, and understanding optimizer/ABI rules."),
    mentalModel: {
      heading: t("Zero UB = Predictable Optimizer · Arena = O(1) Bump · SoA = Full Cache Lines", "Work With the Optimizer & Hardware Cache"),
      paragraphs: [
        t("**UB ও Optimizer Time-Travel:** `if (x + 1 < x)` — `x` সাইনড `int` হলে signed overflow হলো **UB**, তাই `-O2` কম্পাইলার ধরে নেয় এটি কখনোই সত্য হতে পারে না এবং পুরো `if` ব্লকটাই **মুছে ফেলে**!", "**Optimizer Exploits UB:** Compilers legally delete overflow checks (`x + 1 < x`) and null checks occurring *after* a dereference!"),
        t("**Strict Aliasing → `std::bit_cast` (C++20):** `float f = *(float*)&i;` সরাসরি UB! আধুনিক নিরাপদ জিরো-কস্ট উপায়: **`std::bit_cast<float>(i)`** (অথবা `std::memcpy`)।", "**Type Punning:** Replace `*(float*)&i` with C++20 `std::bit_cast<float>(i)` — identical assembly, zero UB!"),
        t("**Arena / PMR (`<memory_resource>`):** হাজারো ছোট `new` করার বদলে ১টি বড় স্ট্যাটিক/বাম্প বাফার থেকে পয়েন্টার **`ptr += size`** করে বরাদ্দ করো — `free` হয় একসাথে O(1)-এ!", "**Arena / PMR Allocators:** Bump-pointer allocation beats general-purpose `malloc` by 10–50× for frame/request-scoped allocations."),
        t("**ABI Stability (C++ Gotcha):** পাবলিক ক্লাসে ১টি নতুন মেম্বার ফিল্ড বা `virtual` মেথড যোগ করলেই `sizeof`/vtable অফসেট বদলে যায় → রিকম্পাইল না করা পুরনো ক্লায়েন্ট ক্র্যাশ করে!", "**ABI Fragility:** Reordering struct fields, adding virtual methods, or changing inline templates silently breaks precompiled binary callers!"),
      ],
      analogy: t("রেস্তোরাঁয় প্রতি চামচের জন্য আলাদা ট্রাক ডাকা (`malloc`) নয়, বরং পুরো এক দিনের কাঁচামাল এক ট্রাকে এনে (Arena!) শেষে সব একসাথে পরিষ্কার করা! আর **AoS vs SoA** মানে শুধু ‘দাম’ যোগ করতে গিয়ে সবার নাম, ছবি ও ঠিকানা টেনে না এনে কেবল দামের কলামটা পড়া!", "Arenas fetch one tray instead of calling delivery per spoon. SoA keeps hot columns packed side by side on cache lines."),
    },
    predictPuzzle: {
      prompt: t("`-O2` রিলিজ মোডে এই ফাংশনটি `bool check(int x) { return x + 1 > x; }` — যদি কেউ `x = INT_MAX` পাঠায় তবে এটি কি **`false`** রিটার্ন করবে নাকি **`true`**?", "Under `-O2`, what does `bool check(int x) { return x + 1 > x; }` return when passed `INT_MAX`?"),
      answer: t("**`true`!!** Signed integer overflow যেহেতু C++-এ UB, তাই `-O2` অপ্টিমাইজার পুরো তুলনাটাই মুছে দিয়ে সরাসরি `return true;` কম্পাইল করে!", "**`true`!!** Signed overflow is UB, so the optimizer folds `x + 1 > x` straight to `mov eax, 1; ret`! Always check `x < INT_MAX` without overflowing!"),
    },
    visualizerId: "byte-memory",
    visualizerIntro: t("বাইট লেআউট, প্যাডিং এবং অ্যালাইনমেন্ট কীভাবে `sizeof` ও ক্যাশ-লাইন দক্ষতা বদলায় দেখে নাও।", "Inspect raw byte layout, alignment, and padding directly."),
    codeExample: {
      title: t("Safe `std::bit_cast`, Overflow Check & Struct-Packing — C++23 vs Rust / C#", "Safe Internals (`bit_cast`, Bump Arena, Packing) — C++23 vs Rust / C#"),
      description: t("শূন্য-UB টাইপ প্যানিং ও বাম্প অ্যারেনা অ্যালোকেটর।", "UB-free bit casting and simple O(1) bump allocator."),
      c: {
        code: `#include <bit>
#include <cstddef>
#include <cstdint>
#include <iostream>
#include <limits>

struct Arena {
    std::byte buf[1024]{};
    std::size_t off{0};
    void* alloc(std::size_t n, std::size_t align = alignof(std::max_align_t)) {
        std::size_t aligned = (off + align - 1) & ~(align - 1);
        if (aligned + n > sizeof(buf)) return nullptr;
        off = aligned + n;
        return buf + aligned;
    }
    void reset() noexcept { off = 0; } // O(1) free-all!
};

int main() {
    uint32_t bits = 0x3F800000u;
    float f = std::bit_cast<float>(bits); // UB-free! == 1.0f
    int x = std::numeric_limits<int>::max();
    bool safe_lt = (x < std::numeric_limits<int>::max()); // never x + 1 > x!
    Arena a;
    int* p = static_cast<int*>(a.alloc(sizeof(int), alignof(int)));
    std::cout << "f=" << f << " safe_lt=" << safe_lt << " arena_ok=" << (p != nullptr) << "\\n";
}`,
        note: t("`std::bit_cast` ও `Arena` দুটোই জিরো-অ্যালোকেশন ও UBSan ক্লিন!", "Zero UB, zero heap churn, O(1) reset."),
        runCmd: "g++ -std=c++23 -O2 -Wall -Wextra -fsanitize=undefined internals.cpp -o internals && ./internals",
      },
      rust: {
        code: `fn main() {
    let bits: u32 = 0x3F80_0000;
    let f = f32::from_bits(bits); // built-in safe bit-cast!
    let x = i32::MAX;
    println!("f={f} checked={:?}", x.checked_add(1));
}`,
        note: t("Rust-এ `from_bits` ও `checked_add` ডিফল্টেই UB-মুক্ত!", "Safe explicit helpers remove optimizer traps."),
        runCmd: "rustc internals.rs && ./internals",
      },
      csharp: {
        code: `float f = BitConverter.UInt32BitsToSingle(0x3F800000u);
Console.WriteLine($"f={f}");`,
        note: t("C#-এও `BitConverter` / `Unsafe.BitCast` দিয়ে নিরাপদ টাইপ-প্যানিং।", "Explicit bit-cast APIs keep behavior portable."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("Strict Aliasing → `bit_cast`", "Never Cast `*(float*)&i`"), detail: t("`std::bit_cast<To>(from)` একই অ্যাসেম্বলি দেয়, শূন্য UB!", "Safe zero-overhead reinterpretation.") },
      { title: t("`Arena` = 10–50× দ্রুত Allocation", "Batch Short-Lived Allocs"), detail: t("এক রিকোয়েস্ট/ফ্রেম শেষে `reset()` = O(1)!", "Avoids malloc lock contention and fragmentation.") },
      { title: t("Static Init Order Fiasco", "Use Function-Local Statics"), detail: t("ভিন্ন `.cpp`-এর গ্লোবাল ভ্যারিয়েবলের ইনিট অর্ডার অনির্ধারিত — Meyers Singleton ব্যবহার করো!", "Wrap cross-TU globals inside inline functions.") },
    ],
    tradeoffColumns: ["Pattern", "Speed / Cache", "Trade-off"],
    tradeoffs: [
      { label: t("`new`/`malloc` per node", "Heap per object"), c: t("Slow + fragmentation", "Slow"), rust: t("Independent lifetimes", "Flexible"), csharp: t("Avoid in hot loops", "Avoid hot path") },
      { label: t("Arena / `std::pmr`", "Arena / PMR"), c: t("O(1) bump + hot cache", "Blazing fast"), rust: t("Bulk free only (no single free)", "Bulk lifetime"), csharp: t("Best for requests/frames", "Ideal for frames") },
      { label: t("SoA vs AoS", "SoA Layout"), c: t("Full cache line utilization (SIMD!)", "SIMD-friendly"), rust: t("Slightly harder ergonomics", "Extra indirection"), csharp: t("Huge win on bulk scans", "Data-oriented") },
    ],
    quiz: [
      { id: "cpp-in-q1", question: t("`*(float*)&uintVal` কেন আধুনিক C++-এ UB এবং নিরাপদ বিকল্প কী?", "Why is `*(float*)&uintVal` UB, and what replaces it cleanly in C++20?"), options: [t("Strict Aliasing লঙ্ঘন — বিকল্প: `std::bit_cast<float>(uintVal)` (বা `memcpy`)!", "Violates strict aliasing — use `std::bit_cast<float>(uintVal)`!"), t("শুধু ধীর", "Just slow"), t("সবসময় নিরাপদ", "Always safe")], correctIndex: 0, explanation: t("`std::bit_cast` কোনো রানটাইম খরচ ছাড়াই কম্পাইল-টাইমে বৈধ বিট-কপি করে।", "Zero overhead, zero strict-aliasing UB.") },
      { id: "cpp-in-q2", question: t("`-O2` মোডে `if (p->x > 0) ... if (p == nullptr) return;` — কম্পাইলার দ্বিতীয় `if` লাইনটির কী করতে পারে?", "Under `-O2`, if `p` is dereferenced before checking `if (p == nullptr)`, what can the optimizer do?"), options: [t("‘`p` আগেই ডিরিফারেন্সড হয়েছে মানে `p` কখনো null নয়’ ধরে নিয়ে null check **মুছে ফেলতে পারে**!", "Assume `p` cannot be null (else UB) and DELETE the null check!"), t("নিরাপদে ক্র্যাশ আটকায়", "Saves from crash"), t("দুইবার চেক করে", "Checks twice")], correctIndex: 0, explanation: t("সর্বদা ডিরিফারেন্স করার **আগেই** null check করো।", "Always validate pointers before dereferencing.") },
      { id: "cpp-in-q3", question: t("দুটি আলাদা `.cpp` ফাইলে গ্লোবাল অবজেক্ট `A` ও `B` একে অপরের ওপর নির্ভর করলে কোন কুখ্যাত বাগ ঘটে?", "Two globals in separate `.cpp` files depending on each other during startup trigger:"), options: [t("Static Initialization Order Fiasco (অনির্ধারিত অর্ডার → ক্র্যাশ)! (ফিক্স: function-local static)", "Static Initialization Order Fiasco — fix with function-local `static`!"), t("কম্পাইল হয় না", "Always compile error"), t("মেমরি ১০× দ্রুত", "Faster startup")], correctIndex: 0, explanation: t("ফাংশনের ভেতর `static T instance;` রাখলে প্রথম কলেই নিরাপদে তৈরি হয় (C++11 থেকে thread-safe!)।", "Construct-on-first-use idiom fixes cross-TU startup races.") },
      { id: "cpp-in-q4", question: t("১ মিলিয়ন পার্টিকলের কেবল `x` পজিশন আপডেট করতে **SoA** (Struct of Arrays) কেন **AoS**-এর চেয়ে অনেক দ্রুত?", "Why does SoA beat AoS when updating only `.x` across 1M particles?"), options: [t("ক্যাশ লাইনে শুধু `x` প্যাক থাকে (কোনো unused `color`/`name` বাইট লোড হয় না + SIMD ভেক্টরাইজেশন!)", "Cache lines hold purely hot `.x` values without cold-field waste, unlocking SIMD!"), t("বেশি মেমরি লাগে", "Uses more RAM"), t("অ্যালগরিদম O(1) হয়", "Changes Big-O")], correctIndex: 0, explanation: t("মেমরি ব্যান্ডউইথই আধুনিক CPU-র আসল বটলনেক।", "Compact hot columns maximize cache-line efficiency.") },
      { id: "cpp-in-q5", question: t("একটি শেয়ার্ড `.so`/`.dll` লাইব্রেরির পাবলিক ক্লাসে নতুন মেম্বার ভ্যারিয়েবল যোগ করলে পুরোনো কলার কেন ক্র্যাশ করে?", "Adding a private data member to an exported C++ class breaks precompiled callers because:"), options: [t("ABI ভঙ্গ — `sizeof(Class)` ও ফিল্ড অফসেট বদলে গেছে! (সমাধান: Pimpl বা C API)", "Breaks binary ABI (`sizeof` and offsets change) — fix with Pimpl or opaque handles!"), t("সিনট্যাক্স এরর", "Syntax error"), t("CPU ক্লক কমে", "Slower CPU")], correctIndex: 0, explanation: t("C++-এ স্ট্যাবল ABI রাখতে Pimpl অথবা C-স্টাইল ওপেক পয়েন্টার হ্যান্ডেল ব্যবহৃত হয়।", "Use Pimpl firewalls for binary-stable public libraries.") },
    ],
    furtherReading: [REF_CPP20, REF_CPP23, REF_CORE_GUIDE],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি শব্দ:", "Terms:"), terms: [{ term: "Strict Aliasing", meaning: t("একই মেমরি ঠিকানা অসংশ্লিষ্ট টাইপের পয়েন্টার দিয়ে পড়লে UB!", "Rule forbidding reading memory via incompatible pointer types.") }, { term: "ABI", meaning: t("Application Binary Interface — কম্পাইল্ড ফাংশন, `vtable` ও স্ট্রাক্টের বাইট-লেভেল চুক্তি।", "Binary-level layout & calling contract between compiled modules.") }, { term: "AoS vs SoA", meaning: t("Struct-এর অ্যারে বনাম প্রতিটি ফিল্ডের আলাদা অ্যারে (Data-Oriented Design)।", "Array of Structs vs Struct of Arrays for cache packing.") }] },
      naiveExample: { heading: t("ভুল: UB-ভিত্তিক Float Hack ও `x + 1 > x`", "Naive: Strict-Aliasing Cast"), intro: t("`Fast Inverse Square Root`-স্টাইল পুরোনো পয়েন্টার কাস্ট আধুনিক `-O3`-এ ভেঙে পড়ে।", "Classic C-style casts violate strict aliasing under modern optimizers."), lang: "c", code: `float f = 1.0f; uint32_t u = *(uint32_t*)&f; // UB!`, output: `Optimizer may return garbage or stale register value!`, whyItFailed: [t("`std::bit_cast<uint32_t>(f)` ব্যবহার করো।", "Use C++20 `std::bit_cast`.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: Safe Signed Overflow Guard", "Step 1: Check Before Adding"), explain: t("কখনো যোগ করার **পরে** ওভারফ্লো চেক করবে না — আগেই চেক করো!", "Rearrange inequality so no operation can wrap."), lang: "c", code: `bool will_overflow(int x, int y) { return y > 0 && x > INT_MAX - y; }`, output: `100% UB-free at -O3`, breakdown: [t("ওভারফ্লো ঘটার আগেই তুলনা নিরাপদে শেষ হয়।", "Zero optimizer surprise.")] }],
      traps: [
        { title: t("Trap 1: Deref Before Null Check", "Deleted Null Check"), severity: "crash", lang: "c", incorrectCode: `int v = p->val; if (!p) return 0; // optimizer deletes 'if (!p)'!`, errorOutput: `Segfault even though developer wrote a null check!`, correctCode: `if (!p) return 0; int v = p->val;`, explanation: t("চেক সবসময় ব্যবহারের **আগে** করো।", "Never dereference before guarding.") },
        { title: t("Trap 2: Static Init Order Fiasco", "Uninitialized Cross-TU Global"), severity: "crash", lang: "c", incorrectCode: `// file1.cpp: Config cfg = load();  |  file2.cpp: Logger log(cfg);`, errorOutput: `Segfault at startup before main() even runs!`, correctCode: `Config& get_config() { static Config c = load(); return c; }`, explanation: t("ফাংশন-লোকাল স্ট্যাটিক ইনিট-অর্ডার নিশ্চিত করে।", "Use Meyers singleton pattern.") },
        { title: t("Trap 3: Arena Alignment Miss", "Misaligned Placement New"), severity: "crash", lang: "c", incorrectCode: `void* p = buf + off; off += sizeof(uint64_t); // off may be odd!`, errorOutput: `UBSan: misaligned address for type uint64_t!`, correctCode: `off = (off + align - 1) & ~(align - 1);`, explanation: t("প্রতিটি অ্যারেনা বরাদ্দে অ্যালাইনমেন্ট রাউন্ড-আপ বাধ্যতামূলক।", "Always round offset up to requested alignment.") },
      ],
      advancedDive: { heading: t("Principal C++ Probes", "Principal C++ Probes"), intro: t("সিলেট-লেভেল ইন্টারভিউ প্রশ্ন:", "Staff/Principal probes:"), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Senior:** `std::pmr::monotonic_buffer_resource` কীভাবে কাজ করে? **Staff+:** `alignas(64)` ও Struct-field reordering (`double` আগে, `bool` শেষে) দিয়ে ১ কোটি অবজেক্টে কত শতাংশ RAM ও ক্যাশ মিস বাঁচে? **Principal:** কেন বড় C++ সার্ভারে `jemalloc` / `mimalloc` গ্লোবালি রিপ্লেস করা হয়?", "**Principal:** Why `mimalloc`/`jemalloc` outperform default `glibc malloc` under heavy multithreaded allocations.") }], checklist: [t("কোনো `*(T*)&u` টাইপ-প্যানিং নেই (`std::bit_cast`)।", "Strict aliasing clean."), t("অ্যারেনা ও গ্লোবাল ইনিট-অর্ডার নিরাপদ।", "Alignment & init order verified.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Struct Field Reorder", "Mini Challenge: Shrink Padding Waste"), prompt: t("`struct Bad { char a; double b; char c; int d; };` — শুধু ফিল্ড রিঅর্ডার করে `sizeof(Bad)` `24B` থেকে `16B`-এ নামিয়ে `static_assert` দিয়ে প্রমাণ করো!", "Reorder fields descending by alignment to shrink struct size from 24 to 16 bytes with `static_assert`."), hint: t("বড় অ্যালাইনমেন্ট (`double`, `int`, `char`, `char`) সবার আগে রাখো।", "Order largest alignment first."), lang: "c", sampleSolution: `struct Good { double b; int d; char a; char c; }; static_assert(sizeof(Good) == 16);`, variationTwists: [{ title: t("SoA Benchmark", "Measure AoS vs SoA"), prompt: t("১০ লাখ আইটেমে `.x` যোগ করতে AoS বনাম SoA টাইম মাপো।", "Benchmark cache impact of SoA on 1M elements.") }, { title: t("Use `std::pmr`", "Try Monotonic Arena"), prompt: t("`std::pmr::monotonic_buffer_resource` দিয়ে স্ট্যাক বাফারে `std::pmr::vector` চালাও।", "Run zero-malloc PMR vector on a stack array.") }] },
      nextBridge: { text: t("অভিনন্দন — Modern C++20/23 ল্যাডার শেষ! এবার `microBuilds` এবং `Systems Triage` এক্সারসাইজ দিয়ে দক্ষতা যাচাই করো।", "Modern C++20/23 track complete! Cement mastery with the 3 C++ micro-builds and 18 triage exercises."), nextSlug: "complete", nextTitle: t("C++ কোর্স সম্পন্ন!", "C++ Track Complete!") },
    },
  },
];
