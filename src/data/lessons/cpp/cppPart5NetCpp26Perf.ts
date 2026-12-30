import type { BiText, LessonData, ReadingRef } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

const REF_CPPREF_23: ReadingRef = {
  title: "C++23 Language & Library Features — cppreference",
  author: "cppreference.com",
  section: t("std::generator, std::expected & Ranges", "std::generator, std::expected & Ranges"),
  isFree: true,
  url: "https://en.cppreference.com/w/cpp/23",
};

const REF_CPPREF_CORO: ReadingRef = {
  title: "Coroutines Library — cppreference",
  author: "cppreference.com",
  section: t("Synchronous Generators & Stackless Frames", "Synchronous Generators & Stackless Frames"),
  isFree: true,
  url: "https://en.cppreference.com/w/cpp/language/coroutines",
};

const REF_ISOCPP: ReadingRef = {
  title: "Standard C++ Foundation (WG21 News & C++26/C++29)",
  author: "isocpp.org",
  section: t("C++26 Finalization (London March 2026) & C++29 Direction", "C++26 Finalization (London March 2026) & C++29 Direction"),
  isFree: true,
  url: "https://isocpp.org/",
};

const REF_CORE_GUIDE: ReadingRef = {
  title: "C++ Core Guidelines",
  author: "Bjarne Stroustrup & Herb Sutter",
  section: t("Concurrency, Performance & Error Handling", "Concurrency, Performance & Error Handling"),
  isFree: true,
  url: "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines",
};

export const CPP_PART5_LESSONS: LessonData[] = [
  // 4. Tier 3 (L4): Networking, DB, Hexagonal Architecture & Retry/Backoff/Idempotency
  {
    slug: "cpp-networking-db-resilience-hexagonal",
    stageId: 1,
    order: 204,
    codeMode: "tri-lang",
    title: t(
      "Networking ও DB (`Boost.Asio`, `cpp-httplib`, `SQLite`), Hexagonal Architecture ও Retry/Backoff/Idempotency",
      "Networking & DB (Boost.Asio, SQLite, cpp-httplib), Hexagonal & Resilience",
    ),
    shortTitle: t("Asio, SQLite, Hexagonal & Retry", "Asio, SQLite, Hexagonal & Retry"),
    summary: t(
      "`cpp-httplib` REST, `Boost.Asio` async TCP, **`SQLite` prepared statements** (SQLi-মুক্ত!), **Hexagonal (Ports & Adapters)** ও প্রোডাকশন **Retry + Exponential Backoff + Jitter + Idempotency**!",
      "Build real C++ services using `cpp-httplib`, async `Boost.Asio`, parameterized `SQLite`, Hexagonal (Ports & Adapters) boundaries, and retry/backoff/jitter/idempotency resilience.",
    ),
    readMinutes: 25,
    difficulty: "Advanced",
    prerequisites: ["cpp-oop-vtables-slicing-pimpl", "cpp-errors-optional-expected-exceptions"],
    whyItMatters: t(
      "ইন্টারনেট বা DB-তে সংযোগ করার সাথে সাথে নেটওয়ার্ক ব্লিপ, SQL Injection এবং **Retry Storm** আসে! Hexagonal বাউন্ডারি দিয়ে ডোমেইন লজিককে `SQLite`/`Asio` থেকে আলাদা রাখলে টেস্ট সহজ হয়, আর ইডেমপোটেন্সি ডাবল-চার্জ আটকায়।",
      "Production C++ services need safe SQL bindings, decoupled Ports & Adapters so core logic stays testable without sockets, and bounded jittered retries with idempotency keys.",
    ),
    mentalModel: {
      heading: t("কোর ডোমেইন ↔ পোর্ট (Interface) ↔ অ্যাডাপ্টার (`SQLite` / `Asio` / `HTTP`)", "Isolate Core Logic Behind Ports & Adapters"),
      paragraphs: [
        t(
          "**`cpp-httplib` বনাম `Boost.Asio`:** হালকা HTTP API-র জন্য **`cpp-httplib`** (সিম্পল ও দ্রুত); হাই-কনকারেন্সি ইভেন্ট-লুপ (`io_context` / epoll) নেটওয়ার্ক সার্ভারের জন্য **`Boost.Asio`**!",
          "**HTTP vs Event-Loop:** Use `cpp-httplib` for compact REST APIs; adopt `Boost.Asio` (`io_context`) when you need high-concurrency non-blocking TCP/TLS servers.",
        ),
        t(
          "**`SQLite` (RAII + Prepared Statements):** `sqlite3_prepare_v2` → `sqlite3_bind_text` দিয়ে প্যারামিটার বাইন্ড করো (কখনোই `std::string` কনক্যাট নয় — **SQL Injection**!) ও **`WAL` mode (`PRAGMA journal_mode=WAL;`)** চালু করো যাতে রিড/রাইট কনকারেন্সি বাড়ে!",
          "**Safe SQLite:** Always wrap `sqlite3*` and `sqlite3_stmt*` in RAII deleters, bind strictly via `sqlite3_bind_*`, and enable `WAL` mode for concurrent readers.",
        ),
        t(
          "**Retry + Exponential Backoff + Jitter + Idempotency:** ফিক্সড ১ সেকেন্ড রিট্রাই দিলে ১০,০০০ ক্লায়েন্ট একসাথে DB-কে **Thundering Herd**-এ মেরে ফেলে! সবসময় **Full Jitter (`rand(0, cap)`)** ও পেমেন্ট রাইটে **Idempotency Key** রাখো।",
          "**Resilience Rule:** Cap retry count, double delay exponentially, add random **jitter** to break synchronized retry storms, and guard non-read writes with **idempotency keys**.",
        ),
      ],
      analogy: t(
        "Hexagonal Architecture হলো **পাওয়ার সকেট (Port)** — দেয়ালের ভেতরের তার না বদলেই তুমি ফ্যান, চার্জার বা টিভি (Adapter) লাগাতে পারো! আর **Jitter** হলো ক্লাস শেষে সব ছাত্র একসাথে দরজায় ধাক্কা না দিয়ে আলাদা আলাদা সময়ে বের হওয়া।",
        "Ports & Adapters let you swap SQLite for an in-memory test fake without rewriting business rules; jitter breaks synchronized client stampedes.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি পেমেন্ট সার্ভিসে DB ৫ সেকেন্ডের জন্য ডাউন হলো। ১,০০০টি C++ ক্লায়েন্ট **Jitter ছাড়াই** `delay = 1s, 2s, 4s` রিট্রাই চালু করল। ঠিক `t = 1s, 3s, 7s`-এ কী ঘটবে?",
        "1,000 C++ clients retry a recovering DB using exact exponential backoff (`1s, 2s, 4s`) with **zero jitter**. What happens on recovery?",
      ),
      answer: t(
        "**Thundering Herd / Retry Storm!** ঠিক একই সেকেন্ডে সব ১,০০০ ক্লায়েন্ট একসাথে হিট করবে → সদ্য ওঠা DB আবার ক্র্যাশ করবে! সমাধান: **`delay = random(0, min(cap, base * 2^attempt))`** (Full Jitter!)।",
        "**Synchronized retry storm!** All 1,000 clients slam the DB in lockstep at `t = 1s, 3s, 7s`, knocking it straight back down. Always apply **random jitter**!",
      ),
    },
    visualizerId: "rate-limiter",
    visualizerIntro: t(
      "রিট্রাই স্টর্ম ও ট্রাফিক বার্স্ট কীভাবে বাউন্ডেড ব্যাকঅফ ও রেট-লিমিটিং দিয়ে নিয়ন্ত্রণে রাখা হয় দেখে নাও।",
      "Visualize rate bounding and burst absorption protecting downstream databases.",
    ),
    codeExample: {
      title: t("Hexagonal Port + Exponential Backoff With Full Jitter — C++ / Rust / C#", "Hexagonal Port & Jittered Backoff — C++ / Rust / C#"),
      description: t("ডোমেইন-আলাদা পোর্ট ইন্টারফেস ও Thundering-Herd-মুক্ত রিট্রাই হেল্পার।", "Clean repository port paired with bounded exponential backoff + full jitter."),
      c: {
        code: `#include <iostream>
#include <random>
#include <algorithm>
#include <string>

struct IOrderRepo { // Hexagonal Port (mockable in GoogleTest!)
    virtual bool save_idempotent(const std::string& idem_key, long cents) = 0;
    virtual ~IOrderRepo() = default;
};

int next_backoff_ms(int attempt, int base_ms, int cap_ms) {
    static thread_local std::mt19937 rng{std::random_device{}()};
    int ceiling = std::min(cap_ms, base_ms * (1 << attempt));
    std::uniform_int_distribution<int> dist(0, ceiling);
    return dist(rng); // Full Jitter!
}

int main() {
    for (int i = 0; i < 4; ++i)
        std::cout << "attempt " << i << " sleep=" << next_backoff_ms(i, 100, 2000) << "ms\\n";
    return 0;
}`,
        note: t("মনে রাখো: `sqlite3*` ক্লোজ করতে `std::unique_ptr<sqlite3, decltype(&sqlite3_close)>` RAII র‍্যাপার ব্যবহার করো!", "Wrap `sqlite3*` and `sqlite3_stmt*` in `unique_ptr` custom deleters for leak-proof RAII."),
        runCmd: "g++ -std=c++23 -Wall -Wextra -Werror retry.cpp -o retry && ./retry",
      },
      rust: {
        code: `fn backoff_cap(attempt: u32, base_ms: u64, cap_ms: u64) -> u64 {
    (base_ms.saturating_mul(1u64 << attempt.min(10))).min(cap_ms)
}
fn main() { println!("cap(3)={}ms", backoff_cap(3, 100, 2000)); }`,
        note: t("`saturating_mul` বড় `attempt`-এ ওভারফ্লো সম্পূর্ণ বন্ধ করে।", "Use saturating arithmetic when computing exponential delays."),
        runCmd: "rustc retry.rs && ./retry",
      },
      csharp: {
        code: `int CeilingMs(int attempt, int baseMs, int capMs) =>
    Math.Min(capMs, baseMs * (1 << Math.Min(attempt, 10)));
Console.WriteLine($"cap(3)={CeilingMs(3, 100, 2000)}ms (multiply by Random.Shared.NextDouble())");`,
        note: t(".NET-এ Polly v8 `UseJitter = true` ডিফল্টে এই অ্যালগরিদমই চালায়।", "Polly v8 implements full jitter natively."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("Full Jitter ছাড়া রিট্রাই নয়", "Always Add Jitter"), detail: t("সকল ক্লায়েন্ট একই সময়ে হিট করলে রিকভারিং DB আবার ডাউন হয়।", "Randomize delays to desynchronize client retries.") },
      { title: t("SQLite `bind` + `WAL`", "Prepared Statements Only"), detail: t("কখনোই SQL স্ট্রিং জোড়া লাগাবে না; `PRAGMA journal_mode=WAL` কনকারেন্ট রিড বাড়ায়।", "Prevent SQLi via bound parameters and enable WAL.") },
      { title: t("Hexagonal = দ্রুত ইউনিট টেস্ট", "Test Core Without Sockets"), detail: t("ডোমেইন লজিকে `Asio`/`SQLite` নয়, শুধু অ্যাবস্ট্রাক্ট পোর্ট ইনজেক্ট করো।", "Swap real adapters for fakes cleanly inside GTest.") },
    ],
    tradeoffColumns: ["Concern", "Naive Approach", "Production Standard"],
    tradeoffs: [
      { label: t("SQLite Query", "SQLite"), c: t("String concat SQL", "SQLi risk"), rust: t("sqlite3_prepare_v2 + bind", "Safe"), csharp: t("WAL mode + RAII wrapper", "Fast & safe") },
      { label: t("Retries", "Retries"), c: t("Fixed 1s infinite retry", "Retry storm"), rust: t("Bounded + Exp + Full Jitter", "Stable"), csharp: t("Idempotency key on writes", "Zero dup charges") },
    ],
    quiz: [
      { id: "cpp-net-q1", question: t("১,০০০ ক্লায়েন্টে **Jitter ছাড়া** Exponential Backoff চালালে আউটেজের সময় কী হয়?", "Exponential backoff without jitter across 1,000 clients causes:"), options: [t("Thundering Herd — সব ক্লায়েন্ট একই মুহূর্তে হিট করে DB-কে আবার ডাউন করে!", "Synchronized waves slam the recovering DB repeatedly!"), t("ট্রাফিক একদম সমানভাবে ভাগ হয়", "Perfectly smooth traffic"), t("শূন্য নেটওয়ার্ক কল", "Zero calls")], correctIndex: 0, explanation: t("Full Jitter (`rand(0, cap)`) ওয়েভ ভেঙে ট্রাফিক ছড়িয়ে দেয়।", "Random jitter breaks lockstep retry waves.") },
      { id: "cpp-net-q2", question: t("`SQLite`-এ `\"SELECT * FROM users WHERE name='\" + input + \"'\"` লিখলে কোন নিরাপত্তা বাগ হয়?", "Concatenating raw user input into SQLite SQL introduces:"), options: [t("**SQL Injection** — `sqlite3_prepare_v2` + `sqlite3_bind_text` ব্যবহার করো!", "**SQL Injection** — use prepared statements & `sqlite3_bind_*`!"), t("Buffer overflow only", "Buffer overflow"), t("কোনো সমস্যা নেই", "Safe in SQLite")], correctIndex: 0, explanation: t("SQLite-এও স্ট্রিং কনক্যাটেনেশন ১০০% ইনজেকশন-প্রবণ!", "Always bind parameters even in embedded SQLite.") },
      { id: "cpp-net-q3", question: t("একটি `POST /charge` রিকোয়েস্টে নেটওয়ার্ক টাইমআউট হওয়ায় ক্লায়েন্ট রিট্রাই করল। ডাবল চার্জ ঠেকাতে কী বাধ্যতামূলক?", "Preventing duplicate charges when retrying a timed-out `POST /charge` requires:"), options: [t("একটি **`Idempotency-Key`** যা সার্ভারে ইউনিক কনস্ট্রেইন্টে সেভ থাকে!", "A client-supplied **`Idempotency-Key`** enforced via DB UNIQUE constraint!"), t("রিট্রাই সম্পূর্ণ বন্ধ করে দেওয়া", "Ban all retries"), t("HTTP GET ব্যবহার করা", "Use GET")], correctIndex: 0, explanation: t("ইডেমপোটেন্ট কী ছাড়া নেটওয়ার্ক রিট্রাই কখনোই নিরাপদ নয়।", "Non-idempotent writes must deduplicate retries by key.") },
      { id: "cpp-net-q4", question: t("`Boost.Asio`-তে `io_context` থ্রেডের ভেতরে `std::this_thread::sleep_for(5s)` বা ব্লকিং SQL চালালে কী হয়?", "Blocking inside a `Boost.Asio` `io_context` completion handler causes:"), options: [t("ওই ইভেন্ট-লুপ থ্রেডের **বাকি সব হাজারো সকেট ফ্রিজ** হয়ে যায়!", "Stalls every other socket multiplexed on that event-loop thread!"), t("শুধু বর্তমান সকেট ধীর হয়", "Isolated socket delay"), t("Asio নিজেই নতুন থ্রেড বানায়", "Auto-spawns thread")], correctIndex: 0, explanation: t("ব্লকিং DB/CPU কাজ আলাদা ওয়ার্কার পুলে পাঠাও।", "Never block async reactor threads.") },
      { id: "cpp-net-q5", question: t("Hexagonal Architecture (Ports & Adapters)-এর প্রধান সুবিধা?", "Core benefit of Hexagonal Architecture in C++ services?"), options: [t("কোর বিজনেস লজিক `SQLite`/`Boost.Asio` ছাড়াই মিলিসেকেন্ডে ইউনিট-টেস্ট করা যায়!", "Unit-test core business rules without live sockets or databases!"), t("কম্পাইল ছাড়াই রান হয়", "Skips compilation"), t("কোনো ইন্টারফেস লাগে না", "No interfaces")], correctIndex: 0, explanation: t("অ্যাডাপ্টার বদলানো ও টেস্ট করা দুটোই সহজ হয়।", "Decouples domain invariants from volatile infrastructure.") },
    ],
    furtherReading: [REF_CORE_GUIDE, REF_CPPREF_23],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি কী-কনসেপ্ট:", "Core concepts:"), terms: [{ term: "Idempotency", meaning: t("একই রিকোয়েস্ট ২–৩ বার চললেও ফলাফল ঠিক ১ বারের সমান থাকা।", "Repeating the same call produces the same state change as once.") }, { term: "WAL Mode (SQLite)", meaning: t("Write-Ahead Logging — রিডার ও রাইটার পরস্পরকে কম ব্লক করে।", "Allows concurrent reads alongside writes in SQLite.") }, { term: "Full Jitter", meaning: t("ব্যাকঅফ ডিলে `0..ceiling` রেঞ্জে র‍্যান্ডমাইজ করে স্পাইক ভাঙা।", "Uniform random delay breaking synchronized retry bursts.") }] },
      naiveExample: { heading: t("ভুল: Jitterহীন রিট্রাই ও `sqlite3_exec` কনক্যাট", "Naive: Zero-Jitter Retry & String-Concat SQL"), intro: t("সিকিউরিটি ও অ্যাভেইলেবিলিটি — দুটোই এক লাইনে ভেঙে পড়ে।", "Common production hazards in C++ backends."), lang: "c", code: `std::string sql = "SELECT * FROM users WHERE email = '" + email + "';";`, output: `Critical SQL Injection vulnerability!`, whyItFailed: [t("সর্বদা `sqlite3_prepare_v2` + `sqlite3_bind_text` ব্যবহার করো।", "Always parameterize SQLite queries.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: RAII SQLite Deleter", "Step 1: Zero-Leak `sqlite3_stmt`"), explain: t("`unique_ptr` কাস্টম ডিলিটার দিলে আর্লি রিটার্ন বা এক্সেপশনেও স্টেটমেন্ট লিক হয় না।", "Guarantee cleanup on every exit path."), lang: "c", code: `using StmtPtr = std::unique_ptr<sqlite3_stmt, decltype(&sqlite3_finalize)>;`, output: `Zero handle leaks under ASan/LSan`, breakdown: [t("রিসোর্স হ্যান্ডল = সর্বদা RAII র‍্যাপার।", "Wrap every C handle immediately upon acquisition.")] }],
      traps: [
        { title: t("Trap 1: Blocking Inside `Boost.Asio` Handler", "Reactor Freeze"), severity: "perf", lang: "c", incorrectCode: `// Inside asio async_read callback: sqlite3_step(heavyQuery);`, errorOutput: `P99 jumps to 10s across unrelated clients!`, correctCode: `// Offload blocking DB/CPU work to a dedicated thread pool`, explanation: t("অ্যাসিঙ্ক রিঅ্যাক্টর থ্রেড কখনো ব্লক করবে না।", "Keep completion handlers short and non-blocking.") },
        { title: t("Trap 2: Retry Without `Idempotency-Key`", "Duplicate Writes"), severity: "crash", lang: "c", incorrectCode: `for (int i = 0; i < 3; ++i) http.Post("/payments", body);`, errorOutput: `Timeout on response charges user 3 times!`, correctCode: `// Attach stable Idempotency-Key header across all retry attempts`, explanation: t("কী ছাড়া রিট্রাই ডুপ্লিকেট সাইড-ইফেক্ট ঘটায়।", "Reuse one idempotency key per logical operation.") },
        { title: t("Trap 3: `1 << attempt` Shift Overflow", "Retry Shift UB"), severity: "crash", lang: "c", incorrectCode: `int delay = base_ms * (1 << attempt); // UB when attempt >= 31!`, errorOutput: `UBSan crash / negative sleep duration!`, correctCode: `int delay = std::min(cap_ms, base_ms * (1 << std::min(attempt, 10)));`, explanation: t("শিফট কাউন্ট সবসময় ক্ল্যাম্প করো।", "Clamp exponent before shifting.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("আরও গভীরে:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** `cpp-httplib` বনাম `Boost.Asio`? **Senior:** রিট্রাইয়ের পরও ডাউনস্ট্রিম সার্ভিস ডাউন থাকলে **Circuit Breaker** কেন প্রয়োজন? **Staff+:** ডাবল-হপ নেটওয়ার্কে Retry Budget (`<= 10%` extra load) কীভাবে **Metastable Failure** ঠেকায়?", "**Staff+:** Cap total retry amplification with client-side retry budgets to prevent metastable collapse.") }], checklist: [t("Full Jitter + Clamped Shift + Idempotency।", "Safe bounded retries."), t("RAII SQLite + Prepared statements + WAL।", "Safe DB handles & SQL.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: SQLite Retry Adapter", "Mini Challenge: Safe SQLite Insert With Backoff"), prompt: t("`IOrderRepo` পোর্টের একটি SQLite অ্যাডাপ্টার লেখো যেখানে `INSERT OR IGNORE` ইডেমপোটেন্সি ও Full Jitter রিট্রাই আছে।", "Implement a mockable repository port backed by parameterized SQLite and jittered backoff."), hint: t("`idempotency_key TEXT PRIMARY KEY` সেট করো।", "Enforce uniqueness at the DB schema level."), lang: "c", sampleSolution: `// See full Micro-Build: mb-cpp-sqlite-retry-bench`, variationTwists: [{ title: t("Add WAL", "Enable Concurrent Reads"), prompt: t("ওপেন করেই `PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000;` চালাও।", "Handle SQLITE_BUSY cleanly.") }, { title: t("Fake Adapter", "Unit Test Without DB"), prompt: t("একটি `InMemoryOrderRepo` বানিয়ে GTest-এ ডোমেইন লজিক টেস্ট করো।", "Swap adapters cleanly in unit tests.") }] },
      nextBridge: { text: t("এবার যাও C++23 `std::generator`, gRPC C++, OpenTelemetry ও Safe Canary Rollouts-এ!", "Next: C++23 `std::generator`, gRPC C++, message queues, OpenTelemetry C++, feature flags & canary rollouts."), nextSlug: "cpp-distributed-generator-rollouts", nextTitle: t("std::generator, gRPC & Rollouts", "std::generator, gRPC & Rollouts") },
    },
  },

  // 5. Tier 4 (L5): C++23 std::generator, gRPC C++, MQ, OpenTelemetry & Feature Flags / Canary
  {
    slug: "cpp-distributed-generator-rollouts",
    stageId: 1,
    order: 205,
    codeMode: "tri-lang",
    title: t(
      "C++23 `std::generator`, ডিস্ট্রিবিউটেড C++ (gRPC, MQ, OTel) ও Feature Flags / Canary Rollout",
      "C++23 std::generator, Distributed C++ (gRPC, MQ, OTel) & Safe Rollouts",
    ),
    shortTitle: t("std::generator, gRPC & Rollouts", "std::generator, gRPC & Rollouts"),
    summary: t(
      "C++23 **`std::generator<T>`** দিয়ে লেজি স্ট্রিমিং, **gRPC C++ / Message Queue / OpenTelemetry C++** ইন্টারনালস এবং প্রোডাকশনে **Feature Flags ও Canary Rollout**!",
      "Write zero-buffer lazy streams with C++23 `std::generator<T>`, wire gRPC/MQ/OpenTelemetry into C++ services, and ship safely with Feature Flags & Canary Rollouts.",
    ),
    readMinutes: 23,
    difficulty: "Advanced",
    prerequisites: ["cpp-networking-db-resilience-hexagonal", "cpp-modules-coroutines-sanitizers"],
    whyItMatters: t(
      "C++23-এ হাতে Coroutine Promise লেখা শেষ — **`std::generator<T>`** স্ট্যান্ডার্ড লাইব্রেরিতেই চলে এসেছে! আর ডিস্ট্রিবিউটেড C++ সার্ভিসকে **OpenTelemetry** ছাড়া দেখা ও **Feature Flag / Canary** ছাড়া রোলআউট করা মানে চোখ বেঁধে হাইওয়েতে গাড়ি চালানো!",
      "C++23 `std::generator` makes synchronous lazy streaming ergonomic, while gRPC, OTel tracing, and canary/feature-flag rollouts keep distributed C++ fleets observable and safe.",
    ),
    mentalModel: {
      heading: t("লেজি `co_yield` স্ট্রিম + ট্রেস কনটেক্সট + ধাপে ধাপে রোলআউট", "Lazy Yielding, Distributed Traces & Progressive Delivery"),
      paragraphs: [
        t(
          "**C++23 `std::generator<T>`:** আগে পুরো `std::vector` মেমোরিতে না বানিয়ে একটি-একটি করে ভ্যালু **`co_yield`** করো (`O(1)` মেমরি!) — আর সরাসরি C++20 `std::views` / range-for লুপে জুড়ে দাও!",
          "**`std::generator<T>`:** Synchronous coroutine range that yields values lazily on demand in `O(1)` memory and composes directly with `std::views`.",
        ),
        t(
          "**gRPC C++, Message Queue ও OpenTelemetry C++:** gRPC দেয় টাইপড **Protobuf + HTTP/2** ও **Deadlines (`set_deadline`)**; MQ (Kafka/RabbitMQ) দেয় ডিকাপলিং; আর **OpenTelemetry C++ (`traceparent`)** এক রিকোয়েস্টের ল্যাটেন্সি সব সার্ভিস জুড়ে মেপে দেখায়।",
          "**Distributed C++ Stack:** gRPC enforces typed contracts and deadlines; message queues decouple spikes; OpenTelemetry propagates W3C `traceparent` spans end-to-end.",
        ),
        t(
          "**Feature Flags ও Canary Rollout:** ডিপ্লয় ≠ রিলিজ! নতুন কোডকে ফ্ল্যাগের পেছনে রেখে আগে **১% → ১০% → ১০০% ট্রাফিকে** ছাড়ো — P99 বা 5xx বাড়লেই রি-ডিপ্লয় ছাড়াই **১ সেকেন্ডে Kill Switch!**",
          "**Progressive Delivery:** Decouple deploy from release. Canary-roll new paths (`1% → 10% → 100%`) gated by runtime feature flags and instant kill switches.",
        ),
      ],
      analogy: t(
        "`std::generator` হলো **পানির কল** (যতটুকু লাগবে ততটুকু ছাড়ো — পুরো ট্যাংক টেবিলে ঢালবে না!), আর **Canary Rollout** হলো **নতুন রেসিপি আগে ১ টেবিলে সার্ভ করে দেখা!**",
        "`std::generator` streams from a tap instead of filling a bathtub first; canary rollouts test a new dish on 1% of tables before serving the whole hall.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি C++23 **`std::generator<const int&>`** ফাংশনকে প্যারামিটার হিসেবে একটি **টেম্পোরারি `std::string` বা র‍্যাফারেন্স** পাস করা হলো: `auto g = parse_lines(std::string(\"a\\nb\"));` — লুপে `g` পড়লে কী ঘটবে?",
        "Passing a temporary `std::string` by `const std::string&` into a lazy `std::generator` coroutine and iterating `g` later causes what?",
      ),
      answer: t(
        "**Dangling Reference / Use-After-Free!** কো-রুটিন ফ্রেম **প্রথম `begin()`-এর আগেই সাসপেন্ড** হয়ে থাকে, অথচ টেম্পোরারি `std::string` ওই লাইনের সেমিকোলনেই ধ্বংস হয়ে গেছে! সমাধান: **কো-রুটিনে প্যারামিটার বাই-ভ্যালু (`std::string s`)** নাও!",
        "**Use-after-free!** The temporary dies at the semicolon before the lazy generator resumes. **Always take coroutine parameters by value (`std::string s`)!**",
      ),
    },
    visualizerId: "architecture-layers",
    visualizerIntro: t(
      "gRPC বাউন্ডারি, OTel কনটেক্সট ও ফিচার-ফ্ল্যাগ গেট কীভাবে ক্লিন লেয়ারে যুক্ত থাকে দেখে নাও।",
      "See how gRPC adapters, OTel tracing, and feature-flag checks stay decoupled from domain logic.",
    ),
    codeExample: {
      title: t("C++23 `std::generator` (By-Value Safe!) — C++ / Rust / C#", "Lazy Generators — C++23 / Rust / C#"),
      description: t("ইনফিনিট বা বড় ডেটা `O(1)` মেমোরিতে ইয়িল্ড করা — টেম্পোরারি ড্যাংলিংমুক্ত!", "Safe lazy value streaming without buffering millions of items."),
      c: {
        code: `#include <iostream>
#include <string>
#include <ranges>
#if __has_include(<generator>)
#include <generator>
std::generator<int> fibonacci(int limit) { // by-value parameter!
    int a = 0, b = 1;
    for (int i = 0; i < limit; ++i) {
        co_yield a;
        int next = a + b; a = b; b = next;
    }
}
#endif
int main() {
#if __has_include(<generator>)
    for (int x : fibonacci(6)) std::cout << x << ' ';
    std::cout << '\\n';
#else
    std::cout << "std::generator requires GCC 14+/Clang 19+ -std=c++23\\n";
#endif
    return 0;
}`,
        note: t("`__has_include(<generator>)` দিয়ে কম্পাইলার সাপোর্ট নিরাপদে চেক করা যায়!", "Guard experimental/new std headers with `__has_include` for portable builds."),
        runCmd: "g++ -std=c++23 -Wall -Wextra gen.cpp -o gen && ./gen",
      },
      rust: {
        code: `fn main() {
    let fib = std::iter::successors(Some((0, 1)), |&(a, b)| Some((b, a + b))).map(|(a, _)| a);
    println!("{:?}", fib.take(6).collect::<Vec<_>>());
}`,
        note: t("Rust ইটারেটর ডিফল্টেই C++23 `std::generator`-এর মতো লেজি।", "Rust iterators offer zero-allocation laziness natively."),
        runCmd: "rustc gen.rs && ./gen",
      },
      csharp: {
        code: `IEnumerable<int> Fib(int n) {
    int a = 0, b = 1;
    for (int i = 0; i < n; i++) { yield return a; (a, b) = (b, a + b); }
}
Console.WriteLine(string.Join(", ", Fib(6)));`,
        note: t("C# `yield return` ঠিক `co_yield` + `std::generator`-এর সমতুল্য!", "C# iterator blocks mirror `std::generator` directly."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("Coroutine প্যারামিটার বাই-ভ্যালু", "Pass By Value to Generators"), detail: t("টেম্পোরারি রেফারেন্স প্রথম `co_yield`-এর আগেই ধ্বংস হয়ে UAF ঘটায়।", "Reference parameters dangle easily in suspended frames.") },
      { title: t("gRPC = সর্বদা Deadline দাও", "Never Infinite RPC Waits"), detail: t("`context.set_deadline(...)` ছাড়া ১টি ধীর সার্ভিস পুরো ফ্লিট আটকে দেয়।", "Propagate deadlines & cancellation tokens across every hop.") },
      { title: t("Deploy ≠ Release", "Kill-Switch Feature Flags"), detail: t("ক্যানারি (1%→10%→100%) + OTel প্যানেল দেখে নিরাপদে রোলআউট করো।", "Decouple code deploys from risky feature exposure.") },
    ],
    tradeoffColumns: ["Pattern", "Risk Without It", "Standard Fix"],
    tradeoffs: [
      { label: t("gRPC Calls", "gRPC"), c: t("Hung threads forever", "No deadline"), rust: t("ctx.set_deadline(500ms)", "Deadline"), csharp: t("Propagate remaining budget", "Timeouts") },
      { label: t("Rollout", "Delivery"), c: t("Big-bang 100% outage", "No flag"), rust: t("Feature Flag + Canary", "1%→10%→100%"), csharp: t("Instant rollback toggle", "Kill switch") },
    ],
    quiz: [
      { id: "cpp-dist-q1", question: t("`std::generator` বা Coroutine ফাংশনে `const std::string&` রেফারেন্স নিলে কোন বিপজ্জনক বাগ হতে পারে?", "Why is passing `const std::string&` to a `std::generator` dangerous?"), options: [t("টেম্পোরারি স্ট্রিং কো-রুটিন সাসপেন্ড থাকা অবস্থায় ধ্বংস হয়ে **Use-After-Free (Dangling Ref)** হয়!", "Temporaries die before the lazy generator resumes → **Use-After-Free**!"), t("কম্পাইল ধীর হয়", "Slower compile"), t("কোনো ঝুঁকি নেই", "Always safe")], correctIndex: 0, explanation: t("কো-রুটিন প্যারামিটার সাধারণত বাই-ভ্যালু (`std::string`) নেওয়াই নিরাপদ।", "Pass owning values into coroutine signatures.") },
      { id: "cpp-dist-q2", question: t("একটি gRPC ক্লায়েন্টে `ClientContext::set_deadline` না দিলে ডাউনস্ট্রিম সার্ভিস হ্যাং করলে কী হবে?", "Omitting `set_deadline` on a C++ gRPC client causes what during downstream stalls?"), options: [t("কল অনির্দিষ্টকাল ঝুলে থেকে ওয়ার্কার থ্রেড/কানেকশন পুল শেষ করে **Cascading Outage** ঘটায়!", "Exhausts threads & connections indefinitely, cascading the outage!"), t("gRPC নিজেই ১০০ ms-এ কেটে দেয়", "Auto-cancels in 100 ms"), t("কোনো প্রভাব নেই", "No impact")], correctIndex: 0, explanation: t("সর্বদা সীমিত ডেডলাইন ও ব্যাকঅফ দাও।", "Always enforce explicit per-RPC deadlines.") },
      { id: "cpp-dist-q3", question: t("OpenTelemetry C++-এ সার্ভিস A থেকে সার্ভিস B-তে একই রিকোয়েস্টের স্প্যান জোড়া লাগাতে কোন HTTP/gRPC হেডার পাস হয়?", "Which W3C header links distributed trace spans across Service A → Service B?"), options: [t("`traceparent`", "`traceparent`"), t("`Cache-Control`", "`Cache-Control`"), t("`User-Agent`", "`User-Agent`")], correctIndex: 0, explanation: t("`traceparent` ট্রেস আইডি ও প্যারেন্ট স্প্যান আইডি বহন করে।", "W3C Trace Context standardizes propagation via `traceparent`.") },
      { id: "cpp-dist-q4", question: t("নতুন অ্যালগরিদম ১০০% ট্রাফিকে না দিয়ে **১% Canary Rollout + Feature Flag** করার মূল লাভ কী?", "Primary safety benefit of combining Canary Rollout (1%) with a Feature Flag?"), options: [t("সমস্যা হলে ৯৯% ইউজার নিরাপদ থাকে এবং রি-ডিপ্লয় ছাড়াই **১ সেকেন্ডে অফ** করা যায়!", "Limits blast radius to 1% and enables instant kill-switch rollback!"), t("ডিস্ক স্পেস বাঁচে", "Saves disk"), t("কোড টেস্ট না করলেও চলে", "Replaces tests")], correctIndex: 0, explanation: t("এতে MTTD/MTTR নাটকীয়ভাবে কমে আসে।", "Progressive delivery isolates regressions cleanly.") },
      { id: "cpp-dist-q5", question: t("`std::vector<int>` রিটার্ন করার বদলে C++23 `std::generator<int>` কখন স্পষ্টভাবে সেরা?", "When does C++23 `std::generator<int>` beat returning `std::vector<int>`?"), options: [t("বিশাল বা অসীম স্ট্রিম যেখানে কলার শুধু প্রথম কয়েকটি (`take(10)`) চায় — `O(1)` মেমরি!", "Huge or infinite streams when callers stop early (`O(1)` memory)!"), t("যখন র‍্যান্ডম অ্যাক্সেস `v[500]` লাগে", "Needs random access"), t("যখন ২× দ্রুত অ্যারে রিড লাগে", "Needs contiguous RAM")], correctIndex: 0, explanation: t("আর্লি এক্সিট ও লো মেমরি ফুটপ্রিন্টে লেজি জেনারেটর অদ্বিতীয়।", "Lazy yielding avoids materializing unused elements.") },
    ],
    furtherReading: [REF_CPPREF_23, REF_CPPREF_CORO, REF_CORE_GUIDE],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি কী-কনসেপ্ট:", "Core concepts:"), terms: [{ term: "`co_yield`", meaning: t("একটি ভ্যালু রিটার্ন করে ফাংশনটি ঠিক ওই লাইনেই পজ করে রাখা।", "Suspends generator frame and hands back one value.") }, { term: "`traceparent`", meaning: t("W3C ডিস্ট্রিবিউটেড ট্রেস প্রোপাগেশন হেডার।", "Standard header linking child spans to parent trace.") }, { term: "Kill Switch", meaning: t("কোড রি-ডিপ্লয় ছাড়াই রানটাইমে ফিচার বন্ধ করার ফ্ল্যাগ।", "Runtime feature flag disabling broken paths immediately.") }] },
      naiveExample: { heading: t("ভুল: টেম্পোরারি রেফারেন্স ও ডেডলাইনহীন gRPC", "Naive: Dangling Generator Arg & Infinite RPC"), intro: t("দুটোই প্রোডাকশনে ভয়ঙ্কর ক্র্যাশ/হ্যাং তৈরি করে।", "Classic coroutine and microservice failure modes."), lang: "c", code: `std::generator<char> chars(const std::string& s) { for (char c : s) co_yield c; }`, output: `UB when called as chars(std::string("hi"))!`, whyItFailed: [t("প্যারামিটারটি বাই-ভ্যালু (`std::string s`) নাও।", "Accept owning values in generator signatures.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: Safe Kill-Switch Check", "Step 1: Guard Risky Path"), explain: t("ফিচার ফ্ল্যাগ দিয়ে নতুন ও পুরোনো পাথ নিরাপদে সুইচ করো — পুরোনো কোড পরিষ্কার করো রোলআউট সফল হলে!", "Keep rollout toggles temporary and remove stale branches once stable."), lang: "c", code: `// if (flags.is_enabled("new_pricing", tenant_id)) ...`, output: `Zero-downtime rollback in < 1 second`, breakdown: [t("সবসময় ফ্ল্যাগ এক্সপায়ারি ডেট ট্র্যাক করো।", "Prune stale flags to prevent technical debt.")] }],
      traps: [
        { title: t("Trap 1: Reference Param in `std::generator`", "Dangling Coroutine Frame"), severity: "crash", lang: "c", incorrectCode: `std::generator<char> gen(const std::string& s);`, errorOutput: `ASan: heap-use-after-free on temporary string!`, correctCode: `std::generator<char> gen(std::string s);`, explanation: t("কো-রুটিন প্যারামিটার বাই-ভ্যালু নিরাপদ।", "Own arguments inside coroutine frames.") },
        { title: t("Trap 2: No Deadline on gRPC Call", "Fleet-Wide Thread Hang"), severity: "perf", lang: "c", incorrectCode: `grpc::ClientContext ctx; stub->GetOrder(&ctx, req, &res);`, errorOutput: `All worker threads stuck forever during downstream freeze!`, correctCode: `ctx.set_deadline(std::chrono::system_clock::now() + std::chrono::milliseconds(500));`, explanation: t("সর্বদা সীমিত ডেডলাইন সেট করো।", "Enforce deadlines on every RPC.") },
        { title: t("Trap 3: Permanent Flag Sprawl", "Un-testable Branch Matrix"), severity: "perf", lang: "c", incorrectCode: `// 40 nested active feature flags -> 2^40 untested combinations!`, errorOutput: `Production hits impossible code branch never seen in CI`, correctCode: `// Remove flags within 2 sprints after 100% rollout`, explanation: t("রোলআউট শেষেই ফ্ল্যাগ পরিষ্কার করো।", "Treat feature flags as short-lived controls.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("আরও গভীরে:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** `std::generator` বনাম `std::vector`? **Senior:** OpenTelemetry-তে হাই-কার্ডিনালিটি `user_id` মেট্রিক লেবেলে না দিয়ে **Trace Span attribute**-এ রাখতে হয় কেন? **Staff+:** ক্যানারি রোলআউটে অটোমেটিক রোলব্যাক ট্রিগার করতে কোন ৩টি গোল্ডেন সিগন্যাল (SLO error budget, P99, saturation) মাপবে?", "**Staff+:** Gate automated canary rollbacks on error rate, P99 latency, and resource saturation SLOs.") }], checklist: [t("Generator প্যারামিটার বাই-ভ্যালু।", "By-value coroutine params."), t("gRPC ডেডলাইন + `traceparent` + Canary flag।", "Deadlines, tracing & kill switches.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Lazy `std::generator` Pipeline", "Mini Challenge: Filtered Generator Stream"), prompt: t("একটি `range_gen(int n)` বানিয়ে `std::views::filter` দিয়ে শুধু জোড় সংখ্যার প্রথম ৫টি প্রিন্ট করো।", "Compose `std::generator<int>` with `std::views::filter` and `take(5)`."), hint: t("`__has_include(<generator>)` গার্ড দাও যাতে পুরোনো GCC-তেও কম্পাইল হয়।", "Use `__has_include` for portability."), lang: "c", sampleSolution: `// for (int x : range_gen(100) | std::views::filter(...) | std::views::take(5))`, variationTwists: [{ title: t("File Stream Gen", "Lazy Line Reader"), prompt: t("ফাইল খুলে প্রতি `co_yield`-এ ১টি লাইন ফেরত দাও (`std::string`, বাই-ভ্যালু পাথ!)।", "Yield file lines lazily without loading the file.") }, { title: t("gRPC Retry", "Combine With Backoff"), prompt: t("কেবল `UNAVAILABLE` স্ট্যাটাসে Full Jitter রিট্রাই করো (`INVALID_ARGUMENT`-এ নয়!)।", "Retry strictly transient gRPC status codes.") }] },
      nextBridge: { text: t("এবার যাও ২০২৬-এর সবচেয়ে বড় C++ মাইলস্টোনে: **C++26** (Static Reflection `P2996`, Contracts `P2900`, `std::execution` `P2300` ও C++29 direction)!", "Next: **C++26** (finalized London March 2026) — Static Reflection (`P2996`), Contracts (`P2900`), `std::execution` Senders/Receivers (`P2300`), and C++29 direction!"), nextSlug: "cpp-26-reflection-contracts-execution", nextTitle: t("C++26 Reflection, Contracts & Exec", "C++26 Reflection, Contracts & Exec") },
    },
  },

  // 6. Tier 5 (L6-L7): C++26 Reflection, Contracts, std::execution & C++29 Direction
  {
    slug: "cpp-26-reflection-contracts-execution",
    stageId: 1,
    order: 206,
    codeMode: "tri-lang",
    title: t(
      "C++26 (London March 2026): Static Reflection (`P2996`), Contracts (`P2900`), `std::execution` (`P2300`) ও C++29",
      "C++26: Static Reflection (P2996), Contracts (P2900), std::execution (P2300) & C++29",
    ),
    shortTitle: t("C++26 Reflection, Contracts & Exec", "C++26 Reflection, Contracts & Exec"),
    summary: t(
      "C++11-এর পর সবচেয়ে বড় আপডেট (**C++26** — মার্চ ২০২৬, লন্ডন WG21): **`^^T` ও `[: r :]` Static Reflection**, **`pre`/`post`/`contract_assert`**, **`std::execution` (Senders/Receivers)**, GCC/Clang ফিচার-টেস্ট ল্যাব ও **C++29** দিকনির্দেশনা!",
      "Explore C++26's landmark trio from London March 2026: Static Reflection (`P2996`: `^^T`, `std::meta::info`, `[: r :]`), Contracts (`P2900` + DIS nuances), `std::execution` Senders/Receivers (`P2300`), compiler lab & C++29 direction.",
    ),
    readMinutes: 27,
    difficulty: "Advanced",
    prerequisites: ["cpp-templates-concepts-ranges-constexpr", "cpp-concurrency-jthread-atomics-memory-order"],
    whyItMatters: t(
      "মার্চ ২০২৬-এর লন্ডন (Croydon) WG21 মিটিংয়ে **C++26**-এর মূল ফিচার সেট চূড়ান্ত হয়েছে! ম্যাক্রো/এক্সটার্নাল কোডজেন ছাড়াই **JSON/Enum Reflection**, নেটিভ **Contracts**, এবং স্ট্যান্ডার্ড **Async Senders/Receivers (`std::execution`)** — এগুলোই আগামী দশকের C++ আর্কিটেকচার নির্ধারণ করবে।",
      "Finalized at WG21 London (March 2026), C++26 reshapes C++ architecture with native compile-time reflection, language-level contracts, and a unified composable async execution model.",
    ),
    mentalModel: {
      heading: t("নিজেকে দেখা (Reflection) + চুক্তি (Contracts) + লেজি Async (Senders/Receivers)", "Reflect Types, Assert Contracts, Compose Async"),
      paragraphs: [
        t(
          "**Static Reflection (`P2996`, `<meta>`):** **`^^T`** অপারেটর কোনো টাইপ/মেম্বারকে কম্পাইল-টাইম `std::meta::info` ভ্যালুতে তোলে; আর **`[: r :]` (splice)** সেটিকে আবার আসল C++ কোডে ফিরিয়ে আনে! জিরো ম্যাক্রোতে অটো JSON সিরিয়ালাইজেশন ও `enum_to_string`!",
          "**Static Reflection (`P2996`):** Lift any type or member into a compile-time `std::meta::info` handle via `^^T` and splice it back into code with `[: r :]` — eliminating macro-heavy codegen!",
        ),
        t(
          "**Contracts (`P2900` — বাস্তব সত্য!):** ফাংশনেই নেটিভ **`pre (n > 0)`**, **`post (r: r >= 0)`** ও **`contract_assert(...)`**। *(সততা নোট: DIS ব্যালট প্রক্রিয়ায় Contracts-এর runtime enforcement লেভেল নিয়ে WG21-এ তীব্র আলোচনা হয়েছে — তাই সর্বদা কম্পাইলার ফ্ল্যাগ ও সেম্যান্টিক মোড (`ignore`/`observe`/`enforce`/`quick_enforce`) চেক করো!)*",
          "**Contracts (`P2900`):** Express preconditions, postconditions, and `contract_assert` natively. *(Honest 2026 note: Contracts sparked intense national-body ballot debate over enforcement semantics — verify your compiler's contract mode explicitly!)*",
        ),
        t(
          "**`std::execution` (`P2300` — Senders/Receivers):** তিনটি মূল অংশ: **Scheduler** (কোথায় চলবে), **Sender** (কী লেজি কাজ), **Receiver** (ফলাফল/এরর/স্টপ কীভাবে নেবে)। পাইপলাইন: **`schedule(s) | then(fn) | when_all(...) | sync_wait(...)`** — **C++29** (প্রথম মিটিং জুন ২০২৬) এটিকে নেটওয়ার্কিং ও আরও সেফটি/প্যাটার্ন ম্যাচিংয়ে নিয়ে যাচ্ছে!",
          "**`std::execution` (`P2300`):** Standardizes structured concurrency around three pillars — **Schedulers, Senders, and Receivers** — composed lazily via `then`, `when_all`, and `sync_wait`.",
        ),
      ],
      analogy: t(
        "Reflection হলো **কম্পাইলারকে আয়না দেওয়া**; Contract হলো **ফাংশনের দরজায় নিরাপত্তা চেকলিস্ট**; আর `std::execution` হলো **অ্যাসিঙ্ক কাজের লেগো ব্লক** — `sync_wait` না ডাকা পর্যন্ত একটি কাজও শুরু হয় না!",
        "Reflection hands the compiler a mirror; Contracts post entry/exit checklists on functions; Senders are lazy Lego blueprints that execute only when connected to a Receiver.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "C++26 **`std::execution`**-এ কেউ লিখল: `auto s = std::execution::just(42) | std::execution::then([](int x){ std::cout << x; });` — কিন্তু **`sync_wait(s)`** কল করতে ভুলে গেল! কী প্রিন্ট হবে?",
        "In C++26 `std::execution`, you write `auto s = ex::just(42) | ex::then([](int x){ std::cout << x; });` and forget `sync_wait(s)`. What prints?",
      ),
      answer: t(
        "**কিছুই প্রিন্ট হবে না!** Rust `Future`-এর মতোই **`std::execution` Sender সম্পূর্ণ লেজি (lazy)** — কোনো `receiver`-এর সাথে `connect` + `start` (বা `sync_wait`) না করা পর্যন্ত কোনো কাজই শুরু হয় না!",
        "**Nothing prints!** Just like Rust `Future`s, C++26 Senders are completely **lazy** until connected and started (e.g. via `sync_wait`).",
      ),
    },
    visualizerId: "dotnet-pipeline",
    visualizerIntro: t(
      "একটি কম্পোজেবল পাইপলাইনে কাজ কীভাবে ধাপে ধাপে (`Scheduler → Sender → then → Receiver`) প্রবাহিত হয় তার ধারণা নাও।",
      "Trace staged pipeline composition mirroring `schedule | then | when_all | sync_wait`.",
    ),
    codeExample: {
      title: t("C++26 Feature-Test Lab (`__cpp_lib_execution` / `P2996` / `P2900`) — C++ / Rust / C#", "C++26 Trio & Feature-Test Lab — C++ / Rust / C#"),
      description: t("GCC/Clang-এ কোন C++26 ফিচার চালু আছে তা `__has_include` ও ম্যাক্রো দিয়ে নিরাপদে টেস্ট করার ল্যাব।", "Portable feature-test probe + conceptual C++26 Reflection, Contract, and Sender examples."),
      c: {
        code: `#include <iostream>
#include <version>

// C++26 Contracts (P2900) syntax (enable when compiler supports -fcontracts):
// int safe_div(int a, int b) pre (b != 0) { return a / b; }

// C++26 Reflection (P2996) syntax (experimental Clang/GCC forks):
// constexpr auto info = ^^int; // std::meta::info
// [: info :] x = 42;           // splice back to int x = 42;

// C++26 std::execution (P2300) pipeline:
// auto work = ex::just(21) | ex::then([](int x) { return x * 2; });
// auto [ans] = ex::sync_wait(std::move(work)).value(); // 42

int main() {
    std::cout << "C++ standard macro = " << __cplusplus << '\\n';
#ifdef __cpp_lib_execution
    std::cout << "__cpp_lib_execution = " << __cpp_lib_execution << '\\n';
#endif
#ifdef __cpp_impl_reflection
    std::cout << "Reflection supported!\\n";
#else
    std::cout << "Reflection: use experimental Clang/GCC C++26 branch\\n";
#endif
    return 0;
}`,
        note: t("হ্যান্ডস-অন ল্যাব: `g++ -std=c++26 -E -dM -x c++ /dev/null | grep __cpp_` চালিয়ে তোমার কম্পাইলারের আসল C++26 সাপোর্ট দেখো!", "Run feature-test macro dumps in GCC/Clang to verify real compiler support before using experimental flags."),
        runCmd: "g++ -std=c++23 -Wall -Wextra cpp26_lab.cpp -o cpp26_lab && ./cpp26_lab",
      },
      rust: {
        code: `// Rust Futures are also lazy (nothing runs until .await!) & derive handles reflection-like codegen
#[derive(Debug)] struct User { id: u32 }
fn main() { println!("{:?}", User { id: 7 }); }`,
        note: t("Rust `#[derive]` ও lazy `Future` যথাক্রমে C++26 `P2996` ও `P2300`-এর কাছাকাছি!", "Compare Rust derive macros & lazy futures directly to C++26."),
        runCmd: "rustc cpp26_cmp.rs && ./cpp26_cmp",
      },
      csharp: {
        code: `// C# combines runtime Reflection + Source Generators + eager Task/ValueTask async
Console.WriteLine($"C# equivalent: Source Generators + IAsyncEnumerable + Debug.Assert/Guard");`,
        note: t(".NET Source Generator = কম্পাইল-টাইম রিফ্লেকশন (`P2996`-এর সমতুল্য ধারণা!)।", "C# Source Generators fill the same zero-runtime-overhead role as P2996."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("`^^T` ও `[: r :]` (P2996)", "Native Static Reflection"), detail: t("জিরো-ম্যাক্রো সিরিয়ালাইজেশন, `enum_to_string` ও DI কোডজেন।", "First-class compile-time introspection without external tools.") },
      { title: t("Senders সম্পূর্ণ Lazy (`P2300`)", "No Receiver = No Work"), detail: t("`when_all` ও `then` কেবল ব্লুপ্রিন্ট; `sync_wait` বা `start` ছাড়া চলে না।", "Eliminates detached runaway threads by enforcing structured lifetimes.") },
      { title: t("Contracts মোড চেক করো", "Know Contract Semantics"), detail: t("`ignore` / `observe` / `enforce` / `quick_enforce` আলাদা আচরণ দেয় — সিকিউরিটি চেককে কেবল `pre()`-এ ছাড়বে না!", "Never replace untrusted external input validation with contracts that might be disabled.") },
    ],
    tradeoffColumns: ["C++26 Pillar", "Proposal", "Practical 2026 Reality"],
    tradeoffs: [
      { label: t("Static Reflection", "Reflection"), c: t("P2996 (^^T, [:r:])", "Compile-time"), rust: t("Experimental GCC/Clang forks", "2026"), csharp: t("Replaces macros & external codegen", "Game changer") },
      { label: t("Contracts", "Contracts"), c: t("P2900 (pre/post)", "Correctness"), rust: t("DIS ballot debates on modes", "Verify flags"), csharp: t("Never rely on contracts for untrusted auth", "Guard inputs!") },
      { label: t("std::execution", "Senders/Receivers"), c: t("P2300 (lazy async)", "Structured"), rust: t("stdexec reference lib usable today!", "Adoptable now"), csharp: t("Unified CPU/GPU/IO async", "Zero-alloc graph") },
    ],
    quiz: [
      { id: "cpp-26-q1", question: t("C++26 `P2996` Static Reflection-এ **`^^T`** এবং **`[: r :]`** কী কাজ করে?", "In C++26 Static Reflection (`P2996`), what do `^^T` and `[: r :]` do?"), options: [t("`^^T` টাইপকে `std::meta::info`-তে তোলে এবং `[: r :]` সেটিকে কোডে **splice** করে!", "`^^T` reflects `T` into `std::meta::info`; `[: r :]` splices it back into code!"), t("রানটাইমে JSON ডাউনলোড করে", "Downloads JSON at runtime"), t("ডাইনামিক `void*` কাস্ট", "Dynamic cast")], correctIndex: 0, explanation: t("এতে সম্পূর্ণ কম্পাইল-টাইমেই অটো-সিরিয়ালাইজেশন তৈরি হয়।", "Zero runtime overhead introspection.") },
      { id: "cpp-26-q2", question: t("`std::execution` পাইপলাইনে `auto s = just(1) | then(fn);` লিখার পর `sync_wait` বা `start` না দিলে কী ঘটে?", "In `std::execution`, building `just(1) | then(fn)` without connecting a receiver results in:"), options: [t("কোনো কাজই শুরু হয় না (Senders সম্পূর্ণ **lazy**!)", "Nothing executes — Senders are strictly lazy!"), t("সাথে সাথে ব্যাকগ্রাউন্ড থ্রেডে চলে", "Runs eagerly"), t("কম্পাইল এরর দেয়", "Compile error")], correctIndex: 0, explanation: t("স্যান্ডার কেবল অ্যাসিঙ্ক কাজের গ্রাফ বর্ণনা করে।", "Execution starts strictly upon `connect` + `start` / `sync_wait`.") },
      { id: "cpp-26-q3", question: t("C++26 Contracts (`pre (amount > 0)`) কি **পাবলিক API-র আনট্রাস্টেড ইউজার ইনপুট** ভ্যালিডেশনের একমাত্র বিকল্প?", "Should C++26 `pre (...)` contracts be the *only* check validating untrusted public API input?"), options: [t("**না!** `ignore` মোডে বিল্ড হলে কন্ট্রাক্ট স্কিপ হয় — আনট্রাস্টেড ইনপুটে সবসময় স্পষ্ট **`std::expected`/if-check** রাখো!", "**No!** If compiled in `ignore` mode, checks vanish — always validate untrusted input explicitly!"), t("হ্যাঁ, সব `if` মুছে দাও", "Yes, delete all `if` checks"), t("কন্ট্রাক্ট শুধু কমেন্ট", "Just a comment")], correctIndex: 0, explanation: t("কন্ট্রাক্ট হলো প্রোগ্রামার-এরর ডিটেকশন, সিকিউরিটি ফায়ারওয়াল নয়।", "Never hinge security boundaries on configurable contract modes.") },
      { id: "cpp-26-q4", question: t("কোন কম্পাইলার কমান্ডটি সাথে সাথে দেখিয়ে দেবে তোমার লোকাল GCC/Clang কোন `__cpp_*` ফিচার টেস্ট ম্যাক্রো সাপোর্ট করে?", "Quick command listing all `__cpp_*` feature-test macros enabled by your compiler?"), options: [t("`g++ -std=c++26 -E -dM -x c++ /dev/null | grep __cpp_`", "`g++ -std=c++26 -E -dM -x c++ /dev/null | grep __cpp_`"), t("`ls /usr/bin`", "`ls /usr/bin`"), t("`git status`", "`git status`")], correctIndex: 0, explanation: t("ম্যাক্রো ডাম্প অনুমানের বদলে বাস্তব কম্পাইলার সাপোর্ট দেখায়।", "Always verify compiler support via feature-test macros.") },
      { id: "cpp-26-q5", question: t("C++26 `std::execution`-এর ৩টি প্রধান অ্যাবস্ট্রাকশন কোনগুলো?", "What are the three core abstractions of C++26 `std::execution`?"), options: [t("**Schedulers, Senders, Receivers**", "**Schedulers, Senders, Receivers**"), t("Threads, Mutexes, Signals", "Threads, Mutexes, Signals"), t("Classes, Macros, Pointers", "Classes, Macros, Pointers")], correctIndex: 0, explanation: t("এগুলো একত্রে কম্পোজেবল ও স্ট্রাকচার্ড কনকারেন্সি দেয়।", "Clean separation of execution context, work graph, and completion channel.") },
    ],
    furtherReading: [REF_ISOCPP, REF_CPPREF_23, REF_CORE_GUIDE],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি কী-কনসেপ্ট:", "Core concepts:"), terms: [{ term: "`std::meta::info`", meaning: t("C++26 `<meta>` হেডারের কম্পাইল-টাইম রিফ্লেকশন হ্যান্ডল।", "Opaque compile-time value representing a reflected C++ entity.") }, { term: "Splice `[: r :]`", meaning: t("রিফ্লেকশন ভ্যালুকে আবার আসল C++ টাইপ/মেম্বারে রূপান্তর করা।", "Turns `std::meta::info` back into usable syntax.") }, { term: "Structured Concurrency", meaning: t("প্যারেন্ট স্কোপ শেষ হওয়ার আগেই সব চাইল্ড Async কাজ শেষ হওয়া নিশ্চিত করা।", "Guarantees async child lifetimes never outlive their scope.") }] },
      naiveExample: { heading: t("ভুল: C++26 ফ্ল্যাগ না জেনে অনুমানে কোড লেখা ও Contracts দিয়ে Auth", "Naive: Assuming Full Compiler Support & Using Contracts for Security"), intro: t("২০২৬-এ সব প্রোডাকশন কম্পাইলারে সব C++26 ফিচার সমানভাবে আসেনি — ফিচার-টেস্ট ম্যাক্রো ছাড়া CI ভেঙে যাবে!", "Always probe compiler capabilities and keep real input guards explicit."), lang: "c", code: `// BAD: relying on pre(user.is_admin) for auth when build uses -fcontract-semantic=ignore!`, output: `Privilege escalation bypass in production Release build!`, whyItFailed: [t("অথেনটিকেশন/ইনপুট চেক সবসময় আনকন্ডিশনাল `if` বা `std::expected` দিয়ে করো।", "Keep security enforcement unconditional.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: Adopt `stdexec` Today", "Step 1: Try Senders/Receivers on C++20/23"), explain: t("তোমার কম্পাইলারে C++26 না থাকলেও NVIDIA-র রেফারেন্স লাইব্রেরি `stdexec` দিয়ে আজই `P2300` প্র্যাকটিস করা যায়।", "Run real Sender/Receiver pipelines today via `NVIDIA/stdexec`."), lang: "c", code: `// ex::when_all(fetch_user(), fetch_orders()) -> structured fan-out!`, output: `Automatic cancellation propagation on error`, breakdown: [t("একটি ব্রাঞ্চ ফেইল হলেই বাকি ব্রাঞ্চে stop token যায়!", "Sibling cancellation works automatically.")] }],
      traps: [
        { title: t("Trap 1: Unconnected Lazy Sender", "Work Never Executes"), severity: "crash", lang: "c", incorrectCode: `auto pipeline = ex::just(42) | ex::then(SaveToDb); // dropped without start!`, errorOutput: `Database never updated — zero errors logged!`, correctCode: `ex::sync_wait(std::move(pipeline));`, explanation: t("স্যান্ডার শুরু করতে রিসিভার/সিঙ্ক-ওয়েট লাগবেই।", "Never discard an unstarted sender.") },
        { title: t("Trap 2: Contracts as Security Firewall", "Disabled Auth Check"), severity: "security", lang: "c", incorrectCode: `// pre(role == Role::Admin) — vanished under ignore semantics!`, errorOutput: `Unauthorized access in production!`, correctCode: `if (role != Role::Admin) return std::unexpected(Err::Forbidden);`, explanation: t("আনট্রাস্টেড ইনপুট সবসময় স্পষ্ট কোডে যাচাই করো।", "Keep security checks unconditional.") },
        { title: t("Trap 3: Ignoring Compiler Macro Versions", "Broken Cross-Platform CI"), severity: "compile-error", lang: "c", incorrectCode: `// Unconditionally #include <meta> on stock GCC 13 / MSVC 19.38`, errorOutput: `fatal error: meta: No such file or directory`, correctCode: `#if __has_include(<meta>) ... #endif`, explanation: t("নতুন স্ট্যান্ডার্ডে সবসময় `__has_include` ও `__cpp_*` গার্ড রাখো।", "Feature-test headers keep multi-compiler CI green.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes & C++29 Direction", "Mid → Staff+ Probes & C++29"), intro: t("C++29 (প্রথম WG21 মিটিং: জুন ২০২৬):", "Looking ahead to C++29:"), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** `P2996` কীভাবে ম্যাক্রো হ্যাক দূর করে? **Senior:** `std::execution` কেন পুরোনো `std::async`/`std::future` থেকে বহুগুণ ভালো (zero-alloc lazy graph + cancellation + no hidden detach!)? **Staff+ / C++29:** Reflection-এর ওপর ভিত্তি করে C++29-এ **Token Sequences / Code Generation**, নিরাপদ **Profiles**, ও **Async Networking** কী পরিবর্তন আনছে — এবং টিম কখন C++20/23 থেকে C++26-এ মাইগ্রেট করবে?", "**Staff+:** Evaluate C++26 adoption incrementally: adopt `stdexec` and feature-test guards first while tracking GCC/Clang/MSVC release matrices for `P2996`/`P2900`.") }], checklist: [t("নিজের মেশিনে `__cpp_*` ম্যাক্রো ডাম্প চেক করা।", "Verified local compiler C++26 macro support."), t("Security চেক Contracts-এর বাইরে রাখা।", "Kept auth checks outside contracts.")] },
      practicePrompt: { title: t("হ্যান্ডস-অন ল্যাব: Local GCC/Clang C++26 Probe", "Hands-On Lab: Compiler Feature Matrix"), prompt: t("তোমার GCC/Clang-এ `-std=c++23` বনাম `-std=c++26` দিয়ে `__cpp_*` ম্যাক্রো ডাম্প করে কোন ৩টি ফিচার রেডি আর কোনটি নেই তার একটি ছোট নোট লেখো।", "Diff `__cpp_*` feature macros between `-std=c++23` and `-std=c++26` on your local toolchain."), hint: t("`g++ -std=c++26 -E -dM -x c++ /dev/null | grep __cpp_`", "Run preprocessor macro dump."), lang: "c", sampleSolution: `// Record compiler version + active __cpp_lib_* values in your repo README`, variationTwists: [{ title: t("Try stdexec", "P2300 Fan-Out"), prompt: t("দুটি `just()` স্যান্ডারকে `when_all` ও `then` দিয়ে যোগ করো।", "Compose two senders with `when_all`.") }, { title: t("Migration ADR", "1-Page Plan"), prompt: t("একটি C++20 কোডবেসে C++26 চালুর ঝুঁকি ও উপকারিতা ১ পেজে লেখো।", "Draft a concise adoption ADR.") }] },
      nextBridge: { text: t("সর্বশেষ প্রিন্সিপাল লেসনে যাও: **UB Internals / Allocators / ABI** এবং **Lock-Free Data Structures, `perf`, `Valgrind`, `Google Benchmark` ও War-Room ADR**!", "Next: deep UB/Allocators/ABI internals, followed by Lock-Free DS, Profiling (`perf`, Valgrind, Google Benchmark) & War-Room ADRs."), nextSlug: "cpp-ub-allocators-cache-abi-internals", nextTitle: t("UB Internals, Arenas & ABI", "UB Internals, Arenas & ABI") },
    },
  },

  // 7. Tier 6 (L8-L9+): Lock-Free Data Structures, Profiling (perf, Valgrind, Google Benchmark) & ADR/War-Room
  {
    slug: "cpp-lockfree-profiling-warroom",
    stageId: 1,
    order: 207,
    codeMode: "tri-lang",
    title: t(
      "Lock-Free Data Structures (ABA), Profiling (`perf`, `Valgrind`, `Google Benchmark`) ও ADR / War-Room",
      "Lock-Free DS (ABA), Profiling (perf, Valgrind, Google Benchmark) & ADR/War-Room",
    ),
    shortTitle: t("Lock-Free, Profiling & War-Room", "Lock-Free, Profiling & War-Room"),
    summary: t(
      "লক-ফ্রি স্ট্যাক/কিউয়ের ভয়ঙ্কর **ABA Problem**, `std::atomic` + `memory_order`, **`perf` / `Valgrind` / `Google Benchmark`** দিয়ে পরিমাপ (অনুমান নয়!), এবং **ADR / War-Room** কস্ট বনাম রিলায়াবিলিটি সিদ্ধান্ত।",
      "Tackle lock-free ABA hazards and memory reclamation, measure real bottlenecks with `perf`, `Valgrind`, and `Google Benchmark` (defeating dead-code elimination!), and write crisp ADRs / War-Room postmortems.",
    ),
    readMinutes: 26,
    difficulty: "Advanced",
    prerequisites: ["cpp-ub-allocators-cache-abi-internals", "cpp-concurrency-jthread-atomics-memory-order"],
    whyItMatters: t(
      "‘আমার মনে হয় এটা দ্রুত হবে’ — স্টাফ/প্রিন্সিপাল ইঞ্জিনিয়াররা অনুমান করে না! **`Google Benchmark`** (`DoNotOptimize`), **`perf` Flame Graphs** ও **`Valgrind` Cachegrind** দিয়ে মাপো — আর **Lock-Free** কেবল তখনই লেখো যখন প্রোফাইলে প্রমাণিত হয় `std::mutex` আসল বটলনেক!",
      "Never write lock-free code by gut feel. Profile with `perf`/`Valgrind`, benchmark cleanly without compiler dead-code elimination, and justify complexity against reliability & cost in an ADR.",
    ),
    mentalModel: {
      heading: t("মাপো (`perf` / Benchmark) → নিরাপদ রিক্লেমেশন (ABA) → সিদ্ধান্ত লেখো (ADR)", "Measure First, Fear ABA, Document Trade-Offs"),
      paragraphs: [
        t(
          "**Lock-Free ও ABA Problem:** থ্রেড ১ `head = A` (next `B`) পড়ল। থ্রেড ২ `A` ও `B` পপ করে, **`A` ফ্রি/রিইউজ** করে নতুন `A` পুশ করল! থ্রেড ১-এর **`CAS(A → B)`** সফল হবে কিন্তু **`B` ইতিমধ্যেই ডিলিটেড** → **Use-After-Free!** সমাধান: **Tagged Pointer (version counter)** / **Hazard Pointers** / **RCU** (C++26-এ স্ট্যান্ডার্ড!)।",
          "**The ABA Trap:** Recycling node address `A` fools `compare_exchange_weak(A → B)` into wiring a freed pointer `B`! Defend via tagged version counters, Hazard Pointers, or RCU.",
        ),
        t(
          "**`Google Benchmark` ট্র্যাপ (`DoNotOptimize`):** রেজাল্ট ব্যবহার না করলে **`-O3` পুরো লুপটাই মুছে দিয়ে `0.3 ns`** দেখায়! সর্বদা `benchmark::DoNotOptimize(result);` ও `benchmark::ClobberMemory();` ব্যবহার করো।",
          "**Benchmarking Reality:** Without `benchmark::DoNotOptimize`, `-O3` constant-folds or deletes your benchmark loop entirely, reporting fake sub-nanosecond speeds!",
        ),
        t(
          "**`perf`, `Valgrind` ও ADR/War-Room:** `perf record -g` → CPU হটস্পট/ক্যাশ-মিস; `Valgrind` → মেমোরি লিক/আনইনিশিয়ালাইজড রিড; আর প্রতিটি বড় আর্কিটেকচার সিদ্ধান্ত **১ পেজের ADR** (Context, Options, Cost vs Reliability, Rollback Plan) হিসেবে নথিভুক্ত করো।",
          "**Profiling & ADR:** Use `perf` for hardware counters and flame graphs, `Valgrind`/`ASan` for leaks, and concise ADRs capturing cost vs reliability trade-offs and rollback criteria.",
        ),
      ],
      analogy: t(
        "ABA হলো **একই নম্বরপ্লেটের গাড়ি (`A`) চুরি হয়ে ফেরত এলেও ভেতরে অন্য ইঞ্জিন থাকা** — শুধু নম্বর দেখে বিশ্বাস করলে দুর্ঘটনা! তাই প্রতিবার **জেনারেশন ট্যাগ** (`A#1` বনাম `A#2`) মেলাও।",
        "ABA is seeing license plate `A` return and assuming nothing changed inside — pair pointers with monotonic generation tags to detect recycling.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি মাইক্রো-বেঞ্চমার্কে `for (auto _ : state) { int x = fib(20); }` চালিয়ে **`0.4 ns`** রেজাল্ট এল! এটা কি সত্যিই দুনিয়ার সবচেয়ে দ্রুত `fib(20)`?",
        "Your `-O3` micro-benchmark loops `int x = fib(20);` and prints **`0.4 ns`**. Did you just break physics?",
      ),
      answer: t(
        "**না! Dead-Code Elimination!** `x` কোথাও ব্যবহৃত না হওয়ায় `-O3` কম্পাইলার **পুরো `fib(20)` কলটাই মুছে ফেলেছে!** ফিক্স: **`benchmark::DoNotOptimize(x);`**!",
        "**No — `-O3` deleted the entire call!** Because `x` is unobserved, dead-code elimination benchmarked an empty loop. Wrap outputs in `benchmark::DoNotOptimize(x);`!",
      ),
    },
    visualizerId: "race-condition",
    visualizerIntro: t(
      "কনটেনশনে লক বনাম কনকারেন্ট ইন্টারলিভিং কেন অপ্রত্যাশিত ফেইলিউর ও ABA রেস ঘটায় দেখে নাও।",
      "Visualize thread interleavings that trigger lock contention and lock-free ABA hazards.",
    ),
    codeExample: {
      title: t("Tagged Atomic (ABA-Safe Idea) + Dead-Code-Proof Benchmark — C++ / Rust / C#", "ABA Guard & Honest Benchmarking — C++ / Rust / C#"),
      description: t("জেনারেশন ট্যাগযুক্ত পয়েন্টার আইডিয়া ও `DoNotOptimize` বেঞ্চমার্ক গার্ড।", "Pack a version counter with indices/pointers to defeat ABA, and guard benchmarks against DCE."),
      c: {
        code: `#include <atomic>
#include <cstdint>
#include <iostream>

struct TaggedIndex { uint32_t idx; uint32_t gen; }; // 64-bit lock-free!
static_assert(sizeof(TaggedIndex) == 8);

int main() {
    std::atomic<TaggedIndex> head{TaggedIndex{0, 0}};
    TaggedIndex cur = head.load(std::memory_order_acquire);
    TaggedIndex next{1, cur.gen + 1}; // bump generation tag on every update!
    bool ok = head.compare_exchange_strong(cur, next, std::memory_order_acq_rel);
    std::cout << "cas=" << ok << " lock_free=" << head.is_lock_free() << '\\n';
    // Google Benchmark: benchmark::DoNotOptimize(result);
    return 0;
}`,
        note: t("`head.is_lock_free()` চেক করো — কিছু প্ল্যাটফর্মে বড় struct `std::atomic` গোপনে ইন্টারনাল মিউটেক্স ব্যবহার করে!", "Always `static_assert(std::atomic<T>::is_always_lock_free)` when designing lock-free code."),
        runCmd: "g++ -std=c++23 -Wall -Wextra -Werror -pthread aba.cpp -o aba && ./aba",
      },
      rust: {
        code: `use std::sync::atomic::{AtomicU64, Ordering};
fn main() {
    let head = AtomicU64::new(0); // pack (gen << 32) | idx
    let cur = head.load(Ordering::Acquire);
    let next = ((cur >> 32) + 1) << 32 | 1;
    println!("cas={}", head.compare_exchange(cur, next, Ordering::AcqRel, Ordering::Acquire).is_ok());
}`,
        note: t("Rust `std::hint::black_box` ঠিক `benchmark::DoNotOptimize`-এর সমতুল্য!", "Use `std::hint::black_box` in Rust benchmarks."),
        runCmd: "rustc aba.rs && ./aba",
      },
      csharp: {
        code: `long head = 0; // pack (gen << 32) | idx
long cur = Volatile.Read(ref head);
long next = (((cur >> 32) + 1) << 32) | 1;
bool ok = Interlocked.CompareExchange(ref head, next, cur) == cur;
Console.WriteLine($"cas={ok}");`,
        note: t(".NET `BenchmarkDotNet` নিজেই DCE ঠেকাতে রিটার্ন ভ্যালু কনজিউম করে।", "BenchmarkDotNet consumes return values automatically."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("`DoNotOptimize` ছাড়া বেঞ্চমার্ক নয়", "Defeat Dead-Code Elimination"), detail: t("`-O3` অব্যবহৃত লুপ মুছে দিয়ে ভুয়া `0.4 ns` দেখায়।", "Always consume benchmark outputs via `DoNotOptimize`.") },
      { title: t("Lock-Free = প্রোফাইলের পর!", "Mutex First, Lock-Free Last"), detail: t("ABA, মেমোরি অর্ডার ও রিক্লেমেশন বাগ ডিবাগ করা ১০× কঠিন — `perf`-এ কনটেনশন প্রমাণ হলেই যাও।", "Reach for lock-free only when profiling proves mutex contention dominates.") },
      { title: t("ADR + Cost vs Reliability", "Document Principal Decisions"), detail: t("প্রতিটি বড় অপ্টিমাইজেশনে ‘কেন + খরচ + রোলব্যাক প্ল্যান’ ১ পেজে লেখো।", "Tie every technical optimization directly to business/reliability impact.") },
    ],
    tradeoffColumns: ["Tool", "Answers", "Watchout"],
    tradeoffs: [
      { label: t("perf stat / record", "perf"), c: t("CPU cycles & cache misses", "Linux HW"), rust: t("Compile w/ -g -fno-omit-frame-pointer", "Symbols"), csharp: t("Find true 80/20 hotspot", "Low overhead") },
      { label: t("Valgrind (Memcheck)", "Valgrind"), c: t("Leaks & uninit reads", "Exact"), rust: t("10x–30x slower runtime", "Dev/CI"), csharp: t("ASan is faster for CI", "Use both") },
      { label: t("Google Benchmark", "GBench"), c: t("Micro-benchmark timings", "Stable"), rust: t("Use DoNotOptimize!", "No DCE"), csharp: t("Prevent false conclusions", "Stats + CI") },
    ],
    quiz: [
      { id: "cpp-lf-q1", question: t("`std::atomic<My128BitStruct>` সব CPU-তে সত্যিই lock-free কি না তা কম্পাইল-টাইমে কীভাবে নিশ্চিত করবে?", "How do you guarantee at compile time that `std::atomic<T>` doesn't secretly fall back to a hidden mutex?"), options: [t("`static_assert(std::atomic<T>::is_always_lock_free);`", "`static_assert(std::atomic<T>::is_always_lock_free);`"), t("কোডের আগে কমেন্ট লিখে", "Add a comment"), t("`-O3` দিলেই সব lock-free হয়", "`-O3` forces lock-free")], correctIndex: 0, explanation: t("বড় struct-এ `std::atomic` গোপনে একটি ইন্টারনাল মিউটেক্স টেবিল ব্যবহার করে!", "Oversized atomics quietly emulate atomicity using locks.") },
      { id: "cpp-lf-q2", question: t("লক-ফ্রি স্ট্যাকে **ABA Problem** প্রতিরোধে কোনটি স্ট্যান্ডার্ড সমাধান?", "Which technique prevents the **ABA problem** in lock-free linked structures?"), options: [t("**Tagged Pointer (generation counter)** অথবা **Hazard Pointers / RCU**", "**Tagged pointers (version counter)** or **Hazard Pointers / RCU**"), t("`volatile` কিওয়ার্ড দেওয়া", "Add `volatile`"), t("`std::cout` দিয়ে লগ করা", "Print in loop")], correctIndex: 0, explanation: t("জেনারেশন ট্যাগ বা সেফ রিক্লেমেশন ছাড়া রিসাইকেলড অ্যাড্রেস CAS-কে বোকা বানায়।", "Reused addresses require versioning or deferred reclamation.") },
      { id: "cpp-lf-q3", question: t("`-O3` Google Benchmark-এ `int x = work();` ব্যবহার না করায় `0.3 ns` আসছে! কোন লাইনটি আসল সময় মাপতে সাহায্য করবে?", "Your `-O3` Google Benchmark prints `0.3 ns` due to dead-code elimination. Fix?"), options: [t("`benchmark::DoNotOptimize(x);`", "`benchmark::DoNotOptimize(x);`"), t("`sleep(1);`", "`sleep(1);`"), t("`-O0` দিয়ে বেঞ্চমার্ক চালানো", "Benchmark in `-O0`")], correctIndex: 0, explanation: t("`DoNotOptimize` কম্পাইলারকে মানটি ধরে রাখতে বাধ্য করে — কখনো `-O0`-এ পারফরম্যান্স মাপবে না!", "Keep `-O3` enabled and guard results with `DoNotOptimize`.") },
      { id: "cpp-lf-q4", question: t("Linux `perf record -g` ফ্লেম গ্রাফ অস্পষ্ট বা ভাঙা কল-স্ট্যাক দেখালে কোন কম্পাইলার ফ্ল্যাগ মিস হয়েছে?", "Which compiler flag fixes broken/truncated call stacks in `perf record -g` Flame Graphs?"), options: [t("`-g -fno-omit-frame-pointer`", "`-g -fno-omit-frame-pointer`"), t("`-Werror`", "`-Werror`"), t("`-s` (strip)", "`-s`")], correctIndex: 0, explanation: t("ফ্রেম পয়েন্টার রাখলে `perf` নির্ভুলভাবে পূর্ণ স্ট্যাক আনওয়াইন্ড করে।", "Frame pointers give fast, reliable stack sampling in production.") },
      { id: "cpp-lf-q5", question: t("একটি প্রিন্সিপাল **War-Room / Postmortem** ডকুমেন্টের সবচেয়ে গুরুত্বপূর্ণ বৈশিষ্ট্য কোনটি?", "Most important trait of a healthy Principal-level War-Room Postmortem?"), options: [t("**Blameless root-cause**, টাইমলাইন, পরিমাপকৃত ইমপ্যাক্ট ও **প্রতিরোধমূলক অ্যাকশন আইটেম**!", "**Blameless root cause**, timeline, SLO impact & **concrete prevention items**!"), t("কোন ইঞ্জিনিয়ার ভুল করেছে তার নাম বড় করে লেখা", "Blame the engineer publicly"), t("রুট-কজ লুকিয়ে রাখা", "Hide failure details")], correctIndex: 0, explanation: t("ব্যক্তিকে নয়, সিস্টেমের গার্ডরেইল ও টেস্ট গ্যাপকে ফিক্স করাই আসল লক্ষ্য।", "Fix systemic guardrails rather than blaming individuals.") },
    ],
    furtherReading: [REF_CORE_GUIDE, REF_ISOCPP],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি কী-কনসেপ্ট:", "Core concepts:"), terms: [{ term: "ABA Problem", meaning: t("অ্যাড্রেস `A` ফ্রি ও পুনর্ব্যবহৃত হওয়ায় CAS ভুল করে মনে করে কিছু বদলায়নি।", "Recycled pointer fools CAS into accepting stale links.") }, { term: "Dead-Code Elimination", meaning: t("`-O3` কম্পাইলার অব্যবহৃত হিসাব পুরোপুরি মুছে ফেলা।", "Optimizer dropping pure unused computations.") }, { term: "ADR", meaning: t("Architecture Decision Record — ১ পেজে কেন এই সিদ্ধান্ত নেওয়া হলো তার নথি।", "Concise record capturing context, trade-offs, and consequences.") }] },
      naiveExample: { heading: t("ভুল: `-O0`-এ বেঞ্চমার্ক ও `DoNotOptimize`-হীন লুপ", "Naive: Benchmarking Debug Builds or Empty Loops"), intro: t("ভুল বেঞ্চমার্ক = ভুল অপ্টিমাইজেশন = নষ্ট করা ৬ সপ্তাহ!", "Bad measurements drive disastrous engineering priorities."), lang: "c", code: `// Bad: benchmarking with g++ -O0 (debug!) or discarding result in -O3!`, output: `100x misleading latency numbers!`, whyItFailed: [t("সর্বদা `-O3 -g -fno-omit-frame-pointer` + `DoNotOptimize` ব্যবহার করো।", "Measure real Release builds with DCE guards.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: 1-Page C++ ADR Template", "Step 1: Cost vs Reliability Check"), explain: t("লক-ফ্রি কিউ লেখার আগে লেখো: *(১) `perf`-এ মিউটেক্স কত % CPU খাচ্ছে? (২) বিকল্প: শার্ডেড মিউটেক্স? (৩) রিস্ক: ABA বাগ ও অন-কল জটিলতা!*", "Justify lock-free complexity with real profiler numbers before writing a single CAS loop."), lang: "c", code: `// ADR-012: Sharded mutex cuts contention 8x at 1/10th the maintenance risk`, output: `Clear Principal-level trade-off documented`, breakdown: [t("কম জটিল সমাধান দিয়ে ৯০% স্পিড পেলে সেটাই সেরা!", "Simpler wins when latency targets are met.")] }],
      traps: [
        { title: t("Trap 1: Naive Lock-Free Stack Free", "Immediate ABA Use-After-Free"), severity: "crash", lang: "c", incorrectCode: `Node* old = head.load(); if (head.compare_exchange_weak(old, old->next)) delete old;`, errorOutput: `TSan / ASan crash: concurrent reader dereferences freed old->next!`, correctCode: `// Use Hazard Pointers, RCU, or tagged index + deferred epoch reclamation`, explanation: t("পপ করার সাথে সাথেই `delete` করলে অন্য থ্রেড ক্র্যাশ করবে।", "Never free nodes while concurrent readers may hold references.") },
        { title: t("Trap 2: Missing `DoNotOptimize`", "Fake 0.3ns Timing"), severity: "perf", lang: "c", incorrectCode: `for (auto _ : state) { auto v = SortBench(); }`, errorOutput: `Reports 0.3 ns regardless of O(n^2) algorithm!`, correctCode: `for (auto _ : state) { auto v = SortBench(); benchmark::DoNotOptimize(v); }`, explanation: t("কম্পাইলারকে ফলাফল ধরে রাখতে বাধ্য করো।", "Always guard benchmark outputs.") },
        { title: t("Trap 3: Oversized `std::atomic`", "Silent Hidden Mutex"), severity: "perf", lang: "c", incorrectCode: `std::atomic<Big256BitStruct> state; // secretly uses lock table!`, errorOutput: `Lock-free SLA silently broken on x86-64 without warning!`, correctCode: `static_assert(std::atomic<TaggedIndex>::is_always_lock_free);`, explanation: t("সবসময় `is_always_lock_free` অ্যাসার্ট করো।", "Verify lock-freedom at compile time.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("আরও গভীরে:", "Follow-ups:"), blocks: [{ title: t("Principal C++ Probe", "Principal C++ Probe"), body: t("**Mid:** `Valgrind` বনাম `ASan` কবে? **Senior:** `perf stat`-এ `IPC` ও `L1/LLC cache-miss` দেখে কীভাবে **AoS → SoA** সিদ্ধান্ত নেবে? **Staff+:** ৯৯.৯৯% রিলায়াবিলিটি থেকে ৯৯.৯৯৯% (5 nines)-এ যেতে খরচ ১০× বাড়ে — প্রিন্সিপাল হিসেবে ADR-এ তুমি কীভাবে ‘যথেষ্ট ভালো’ আর্কিটেকচার ডিফেন্ড করবে?", "**Principal:** Balance tail-latency budgets, memory safety, and operational cost explicitly inside ADRs.") }], checklist: [t("`static_assert(is_always_lock_free)`।", "Compile-time lock-free check."), t("`-O3 -g -fno-omit-frame-pointer` + `DoNotOptimize`।", "Honest profiling & benchmarking.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Profile `AoS` vs `SoA` + Write 1 ADR", "Mini Challenge: Honest Benchmark & ADR"), prompt: t("`perf stat` / `Google Benchmark` দিয়ে ১ মিলিয়ন পার্টিকলের `AoS` বনাম `SoA` যোগফল মাপো এবং ৫ লাইনে সিদ্ধান্তের ADR লেখো।", "Benchmark AoS vs SoA honestly with `DoNotOptimize` and record the trade-off in a 5-line ADR."), hint: t("রেজাল্ট অবশ্যই প্রিন্ট বা `DoNotOptimize` করো!", "Consume the computed sum."), lang: "c", sampleSolution: `// Record IPC, L1d misses, throughput, and maintainability cost`, variationTwists: [{ title: t("TSan Verification", "Verify Atomic Ordering"), prompt: t("`-fsanitize=thread` দিয়ে তোমার Tagged CAS কাউন্টার ৪ থ্রেডে টেস্ট করো।", "Confirm zero data races under ThreadSanitizer.") }, { title: t("Blameless Postmortem", "Write 10-Line Drill"), prompt: t("একটি কাল্পনিক `SQLite` লক-আউটেজের টাইমলাইন ও ফিক্স আইটেম লেখো।", "Practice concise blameless incident reporting.") }] },
      nextBridge: { text: t("অভিনন্দন! তুমি শূন্য (`L0–L1` `cout`/`cin`) থেকে `C++20/23/26`, `std::execution`, Lock-Free ও Profiling (`L8–L9+`) পর্যন্ত পুরো Modern C++ ট্র্যাক শেষ করেছ!", "Congratulations! You have completed the full Modern C++20 / C++23 / C++26 track from Absolute Zero to Principal Internals."), nextSlug: "complete", nextTitle: t("কোর্স সম্পন্ন!", "Track Complete!") },
    },
  },
];
