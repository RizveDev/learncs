import type { BiText, LessonData, ReadingRef } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

const REF_LEARNCPP: ReadingRef = {
  title: "LearnCpp — Modern C++ Tutorial",
  author: "Alex (LearnCpp)",
  section: t("I/O, Control Flow, Functions & Classes", "I/O, Control Flow, Functions & Classes"),
  isFree: true,
  url: "https://www.learncpp.com/",
};

const REF_CPPREF_FSTREAM: ReadingRef = {
  title: "<fstream> Header — cppreference",
  author: "cppreference.com",
  section: t("ifstream, ofstream & fstream File I/O", "ifstream, ofstream & fstream File I/O"),
  isFree: true,
  url: "https://en.cppreference.com/w/cpp/header/fstream",
};

const REF_CPPREF_UMAP: ReadingRef = {
  title: "std::unordered_map — cppreference",
  author: "cppreference.com",
  section: t("Hash Buckets, Load Factor & Iterator Invalidation", "Hash Buckets, Load Factor & Iterator Invalidation"),
  isFree: true,
  url: "https://en.cppreference.com/w/cpp/container/unordered_map",
};

const REF_CPPREF_ALGO: ReadingRef = {
  title: "Algorithms Library — cppreference",
  author: "cppreference.com",
  section: t("std::sort, std::find, std::transform & Ranges", "std::sort, std::find, std::transform & Ranges"),
  isFree: true,
  url: "https://en.cppreference.com/w/cpp/algorithm",
};

const REF_CORE_GUIDE: ReadingRef = {
  title: "C++ Core Guidelines",
  author: "Bjarne Stroustrup & Herb Sutter",
  section: t("Classes, Resource Safety & Operator Overloading", "Classes, Resource Safety & Operator Overloading"),
  isFree: true,
  url: "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines",
};

export const CPP_PART4_LESSONS: LessonData[] = [
  // 1. Tier 0 (L0-L1): Beginner Basics, File I/O & gdb/lldb Debugging
  {
    slug: "cpp-beginner-io-loops-functions-fstream",
    stageId: 1,
    order: 201,
    codeMode: "tri-lang",
    title: t(
      "C++ একদম শুরু (L0–L1): Hello World, `cout`/`cin`, Loops, Functions, `fstream` ও `gdb`/`lldb`",
      "C++ Absolute Zero (L0–L1): Hello World, I/O, Loops, Functions, fstream & gdb/lldb",
    ),
    shortTitle: t("Hello World, I/O, fstream & gdb", "Hello World, I/O, fstream & gdb"),
    summary: t(
      "প্রথম দিন থেকে শুরু: `cout`/`cin` (`std::println`), `if`/loops, functions, `fstream` ফাইল রিড/রাইট, Segfault/কম্পাইল এরর পড়া এবং `gdb`/`lldb` বেসিক ডিবাগিং।",
      "Start cleanly from zero: Hello World, `cin`/`cout` traps, control flow, functions, safe `fstream` file I/O, decoding compiler/segfault errors, and `gdb`/`lldb` basics.",
    ),
    readMinutes: 20,
    difficulty: "Beginner",
    prerequisites: [],
    whyItMatters: t(
      "CMake বা স্মার্ট পয়েন্টারে যাওয়ার আগেই প্রথম জয় দরকার — `cout`/`cin`, লুপ, ফাংশন ও ফাইল রিড! আর `std::getline` বনাম `cin >>` এবং `gdb` ব্যাকট্রেস জানলেই শুরুর ৮০% হতাশা দূর হয়।",
      "Master core I/O, loops, functions, and file handling before touching CMake or smart pointers — plus reading compiler diagnostics and stepping through crashes with `gdb`/`lldb`.",
    ),
    mentalModel: {
      heading: t("ইনপুট বাফার, RAII ফাইল ও প্রথম ডিবাগার সেশন", "Input Streams, RAII Files & First Debugger Run"),
      paragraphs: [
        t(
          "**`cin >>` বনাম `std::getline`:** `cin >> x` স্পেস ও `\\n` ইনপুট বাফারে রেখে যায়! এরপর `std::getline` দিলে সে খালি লাইন পড়ে ফেলে — সমাধান: **`std::cin >> std::ws`** ব্যবহার করো!",
          "**`cin >>` vs `std::getline`:** Formatted extraction leaves trailing newlines in the buffer, making the next `getline` return empty. Consume whitespace via `std::cin >> std::ws`!",
        ),
        t(
          "**`fstream` (RAII ফাইল):** `std::ifstream f(\"data.txt\");` স্কোপ শেষেই ফাইল নিজেই বন্ধ করে দেয় — তবে পড়ার আগে **`if (!f)` চেক** এবং `while (!f.eof())`-এর বদলে **`while (std::getline(f, line))`** ব্যবহার করো!",
          "**RAII `fstream`:** File streams close automatically on scope exit. Always check `if (!f)` after opening, and loop on the read itself (`while (std::getline(f, line))`), never `while (!f.eof())`!",
        ),
        t(
          "**Segfault ও `gdb`/`lldb`:** `-g -O0 -fsanitize=address,undefined` দিয়ে বিল্ড করে `gdb ./app` → `run` → `bt` দিলে ঠিক কোন লাইনে ক্র্যাশ হয়েছে সাথে সাথে দেখা যায়!",
          "**Reading Crashes:** Compile with `-g -O0` (plus ASan/UBSan). Inside `gdb`/`lldb`, `run` then `bt` (backtrace) pinpoints the exact crashing line and call stack in seconds.",
        ),
      ],
      analogy: t(
        "C++ `cin` হলো **চিঠির বাক্স**: `cin >> age` কেবল সংখ্যাটা তুলে নিয়ে খামটা (`\\n`) ভেতরে ফেলে রাখে! আর `while (!f.eof())` হলো **ফ্রিজ না খুলেই অনুমান করা খাবার শেষ কি না!**",
        "`cin >>` grabs the number and leaves the newline wrapper sitting in the inbox; `while (!f.eof())` checks emptiness *before* trying to pull the next item.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "`std::ifstream f(\"nums.txt\"); int x; while (!f.eof()) { f >> x; total += x; }` — ফাইলে `10 20 30` থাকলে `total` কি **`60`** হবে নাকি **`90`**?",
        "Given `nums.txt` containing `10 20 30`, does `while (!f.eof()) { f >> x; total += x; }` print **`60`** or **`90`**?",
      ),
      answer: t(
        "**`90` (ভুল!)** `30` পড়ার পর `eof()` এখনো `false` থাকে! পরের লুপে `f >> x` ব্যর্থ হয়, কিন্তু **`x`-এর মান `30` থেকে যায়** → `30` **দুবার** যোগ হয়! সঠিক লুপ: **`while (f >> x) total += x;`**!",
        "**`90` (double-counts `30`)!** `eof()` only sets *after* a failed read attempt. Always loop directly on the extraction: **`while (f >> x)`**!",
      ),
    },
    visualizerId: "stack-heap",
    visualizerIntro: t(
      "ফাংশন কল ফ্রেম, লোকাল ভ্যারিয়েবল ও রিটার্ন অ্যাড্রেস স্ট্যাকে কীভাবে তৈরি ও নষ্ট হয় দেখে নাও।",
      "Watch how function calls push stack frames and unwind automatically when returning.",
    ),
    codeExample: {
      title: t("Modern C++ Beginner I/O, Loops, Functions & Safe fstream", "Safe C++ I/O & fstream — C++ / Rust / C#"),
      description: t("পরিষ্কার ইনপুট পার্সিং, `while (f >> x)` ফাইল রিডিং ও ফাংশন ভিত্তিক সাম।", "Clean beginner C++23 code avoiding `eof()` and newline buffer bugs."),
      c: {
        code: `#include <iostream>
#include <fstream>
#include <string>

int sum_stream(std::istream& in) {
    int x = 0, total = 0;
    while (in >> x) total += x; // Stops cleanly on EOF or bad input!
    return total;
}

int main() {
    std::cout << "Enter your name: ";
    std::string name;
    if (std::getline(std::cin >> std::ws, name)) {
        std::cout << "Hello, " << name << "!\\n";
    }
    std::ifstream file("nums.txt");
    if (!file) { std::cerr << "Warning: nums.txt not found\\n"; return 0; }
    std::cout << "Sum = " << sum_stream(file) << '\\n';
    return 0;
}`,
        note: t("প্রথম দিন থেকেই `-Wall -Wextra -Werror -g` ফ্ল্যাগ অভ্যাস করো — কম্পাইলারই তোমার সেরা শিক্ষক!", "Always compile with `-Wall -Wextra -Werror -g` from day one."),
        runCmd: "g++ -std=c++23 -Wall -Wextra -Werror -g hello.cpp -o hello && ./hello",
      },
      rust: {
        code: `use std::fs;
fn main() {
    if let Ok(txt) = fs::read_to_string("nums.txt") {
        let sum: i32 = txt.split_whitespace().filter_map(|s| s.parse::<i32>().ok()).sum();
        println!("Sum = {sum}");
    }
}`,
        note: t("Rust `Result` তোমাকে ফাইল মিসিং কেস ভুলে যেতে দেয় না।", "Rust forces handling missing files explicitly via `Result`."),
        runCmd: "rustc hello.rs && ./hello",
      },
      csharp: {
        code: `if (File.Exists("nums.txt")) {
    var sum = File.ReadAllText("nums.txt").Split((char[]?)null, StringSplitOptions.RemoveEmptyEntries)
        .Select(int.Parse).Sum();
    Console.WriteLine($"Sum = {sum}");
}`,
        note: t("C# ফাইল হ্যান্ডলিংয়ের পর `using` ব্লক দিয়ে স্ট্রিম ক্লোজ করে।", "Use `using` in C# streams to mirror C++ RAII."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("`while (f >> x)` > `!f.eof()`", "Loop on the Read Result"), detail: t("`eof()` সবসময় এক ধাপ পরে সেট হয় — তাই শেষ আইটেম দুবার প্রসেস হয়।", "Checking `eof()` beforehand causes duplicate processing of the last item.") },
      { title: t("`std::cin >> std::ws`", "Clear Leftover Newlines"), detail: t("`cin >>` এর পর `std::getline` দিতে গেলে জমে থাকা `\\n` পরিষ্কার করো।", "Consume leading whitespace before calling `std::getline`.") },
      { title: t("`gdb` + `bt` অভ্যাস", "Debug With Backtraces"), detail: t("`cout` প্রিন্ট ছাড়াও `-g` + `gdb ./app` → `run` → `bt` দিয়ে ক্র্যাশ ধরো।", "A 10-second `gdb` backtrace beats an hour of guessing.") },
    ],
    tradeoffColumns: ["Pattern", "Trap", "Clean Modern Fix"],
    tradeoffs: [
      { label: t("File Loop", "File Loop"), c: t("while (!f.eof())", "Double-reads tail"), rust: t("while (std::getline(f, s))", "Stops accurately"), csharp: t("Exact & clean", "Idiomatic") },
      { label: t("Debug Print", "Debugging"), c: t("Endless cout prints", "Slow guesswork"), rust: t("-g + gdb/lldb bt", "Exact line + frame"), csharp: t("ASan/UBSan", "Catches root cause") },
    ],
    quiz: [
      { id: "cpp-beg-q1", question: t("`while (!file.eof()) { file >> n; sum += n; }` ফাইলের শেষ সংখ্যাটি দুবার যোগ করে কেন?", "Why does `while (!file.eof()) { file >> n; sum += n; }` double-count the last number?"), options: [t("শেষ সংখ্যা পড়ার পরও `eof()` `false` থাকে; পরের ফেইল্ড রিডে `n`-এর পুরোনো মান আবার যোগ হয়!", "`eof()` turns true only *after* a failed read, so the stale `n` gets added twice!"), t("`ifstream` সবসময় দুবার খোলে", "Opens twice"), t("C++ লুপ বাগ", "Loop bug")], correctIndex: 0, explanation: t("সর্বদা `while (file >> n)` দিয়ে লুপ চালাও।", "Always test the extraction operation directly.") },
      { id: "cpp-beg-q2", question: t("`cin >> age; std::getline(cin, fullName);` চালালে `fullName` খালি (`\"\"`) আসে কেন?", "After `cin >> age;`, why does `std::getline(cin, fullName);` return an empty string?"), options: [t("আগের এন্টার চাপার `\\n` ইনপুট বাফারে পড়ে ছিল — `std::getline(cin >> std::ws, fullName)` দাও!", "Trailing newline remained in buffer — use `cin >> std::ws`!"), t("`getline` সংখ্যা ছাড়া পড়ে না", "Digits only"), t("`std::string` খালি থাকে", "String bug")], correctIndex: 0, explanation: t("`>>` অপারেটর লাইনের শেষের `\\n` কনজিউম করে না।", "`>>` leaves trailing whitespace/newlines behind.") },
      { id: "cpp-beg-q3", question: t("C++ প্রোগ্রাম `Segmentation fault (core dumped)` দিলে কোন কমান্ড সিকোয়েন্স ঠিক কোন লাইনে ক্র্যাশ হলো তা দেখাবে?", "Which compiler flag + debugger commands pinpoint the exact line of a Segfault?"), options: [t("`-g` দিয়ে বিল্ড → `gdb ./app` → `run` → `bt`", "Compile with `-g` → `gdb ./app` → `run` → `bt`"), t("`-O3 -s` দিয়ে বিল্ড", "Strip symbols with `-s`"), t("ফাইল রিনেম করা", "Rename binary")], correctIndex: 0, explanation: t("`-g` ডিবাগ সিম্বল রাখে ও `bt` পূর্ণ কল-স্ট্যাক দেখায়।", "Debug symbols enable exact line-level backtraces.") },
      { id: "cpp-beg-q4", question: t("`std::endl` বনাম `'\\n'` — ১ লক্ষ লাইন প্রিন্ট করার সময় `'\\n'` অনেক দ্রুত কেন?", "Why is `'\\n'` drastically faster than `std::endl` inside hot loops?"), options: [t("`std::endl` প্রতি লাইনেই **`flush()`** করে OS সিসকল ডাকে!", "`std::endl` forces an expensive stream flush on every single line!"), t("`'\\n'` কম মেমরি নেয়", "Smaller char"), t("`endl` শুধু Windows-এ চলে", "Windows only")], correctIndex: 0, explanation: t("পারফরম্যান্স ও প্রতিযোগিতামূলক প্রোগ্রামিংয়ে সবসময় `'\\n'` ব্যবহার করো।", "Flush only when interactive prompts actually need it.") },
      { id: "cpp-beg-q5", question: t("একটি C++ `ifstream` ফাইল খোলার পর `f.close()` না লিখলে কি রিসোর্স লিক হবে?", "Does omitting explicit `f.close()` leak the OS file descriptor in a local `std::ifstream`?"), options: [t("না — স্কোপ শেষ হতেই RAII ডেস্ট্রাক্টর ফাইলটি স্বয়ংক্রিয়ভাবে বন্ধ করে দেয়!", "No — RAII destructor closes the file handle automatically on scope exit!"), t("হ্যাঁ, সবসময় লিক হয়", "Always leaks"), t("ফাইল ডিলিট হয়ে যায়", "Deletes the file")], correctIndex: 0, explanation: t("এটাই C++ RAII-এর প্রথম বাস্তব উপহার!", "RAII closes files even when exceptions unwind.") },
    ],
    furtherReading: [REF_LEARNCPP, REF_CPPREF_FSTREAM, REF_CORE_GUIDE],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি কী-কনসেপ্ট:", "Core ideas:"), terms: [{ term: "Stream Extraction", meaning: t("`>>` দিয়ে টাইপ অনুযায়ী ডেটা পড়া; ব্যর্থ হলে স্ট্রিম `false` হয়।", "Formatted read returning the stream so loops test success directly.") }, { term: "Segfault", meaning: t("অবৈধ মেমরি ঠিকানায় পড়া/লেখা করলে OS প্রসেসটি বন্ধ করে দেয় (`SIGSEGV`)।", "OS signal terminating invalid memory access.") }, { term: "Backtrace (`bt`)", meaning: t("ক্র্যাশের মুহূর্তে কোন ফাংশন কোন ফাংশনকে কল করেছিল তার তালিকা।", "Active call stack captured at crash time in `gdb`/`lldb`.") }] },
      naiveExample: { heading: t("ভুল: প্রথম `g++` এরর দেখেই ভয় পাওয়া ও `eof()` লুপ", "Naive: `eof()` Loop & Unread Compiler Errors"), intro: t("C++ কম্পাইলার এররে সবসময় **একদম প্রথম এররটি** আগে পড়ো — পরের ১০টি তারই পার্শ্বপ্রতিক্রিয়া!", "Always fix the very first compiler error; later ones often cascade."), lang: "c", code: `while (!file.eof()) { file >> x; sum += x; } // Double-adds last value!`, output: `sum = 90 instead of 60 for [10, 20, 30]!`, whyItFailed: [t("সর্বদা `while (file >> x)` ব্যবহার করো।", "Loop strictly on the read expression itself.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: Safe Interactive Input", "Step 1: Handle Non-Numeric Input"), explain: t("ইউজার সংখ্যার বদলে `\"abc\"` দিলে `cin` ফেইল স্টেটে আটকে যায় — `cin.clear()` + `cin.ignore(...)` দিয়ে রিসেট করো।", "Recover cleanly when a user types letters instead of an integer."), lang: "c", code: `if (!(std::cin >> x)) { std::cin.clear(); std::cin.ignore(1000, '\\n'); }`, output: `Recovers cleanly without infinite prompt loop`, breakdown: [t("নইলে পরের প্রতিটি লুপে ইনফিনিট স্প্যাম হবে!", "Prevents infinite prompt loops.")] }],
      traps: [
        { title: t("Trap 1: `while (!f.eof())` Double Read", "Stale Tail Value"), severity: "crash", lang: "c", incorrectCode: `while (!f.eof()) { f >> x; total += x; }`, errorOutput: `Adds last number twice (90 instead of 60)!`, correctCode: `while (f >> x) { total += x; }`, explanation: t("`eof()` রিড ফেইল হওয়ার আগে সেট হয় না।", "Loop on `f >> x` directly.") },
        { title: t("Trap 2: `cin >>` Followed by `getline`", "Skipped Input Line"), severity: "crash", lang: "c", incorrectCode: `std::cin >> age; std::getline(std::cin, name);`, errorOutput: `name silently reads "" without waiting for user!`, correctCode: `std::cin >> age; std::getline(std::cin >> std::ws, name);`, explanation: t("`std::ws` জমে থাকা নিউলাইন ফেলে দেয়।", "Strip leftover whitespace cleanly.") },
        { title: t("Trap 3: `std::endl` Inside Tight Loops", "Severe I/O Slowdown"), severity: "perf", lang: "c", incorrectCode: `for (int i = 0; i < 100000; ++i) std::cout << i << std::endl;`, errorOutput: `100,000 redundant flushes — 10x slower!`, correctCode: `for (int i = 0; i < 100000; ++i) std::cout << i << '\\n';`, explanation: t("লুপে সর্বদা `'\\n'` দাও।", "Use newline char instead of flushing every line.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("আরও গভীরে:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** `std::ios::sync_with_stdio(false)` ও `std::cin.tie(nullptr)` দিলে C++ I/O কত দ্রুত হয়? **Senior:** প্রোডাকশনে `std::ifstream` দিয়ে ৫ GB লগ ফাইল পড়তে `>>` নাকি `std::getline` + `std::string_view` পার্সিং? **Staff+:** ডেভেলপার `gdb` ছাড়াই প্রোডাকশন ক্র্যাশ বিশ্লেষণ করতে `core dump` + `-fdebug-info` + symbol server কীভাবে ব্যবহার করবে?", "**Staff+:** Capture stripped production core dumps and resolve frames against archived split debug symbols.") }], checklist: [t("কোনো `while (!f.eof())` নেই।", "Zero `!f.eof()` loops."), t("`-Wall -Wextra -Werror -g` দিয়ে ক্লিন বিল্ড।", "Clean strict compiler flags.")] },
      practicePrompt: { title: t("Boring Starter: CLI Word & Line Counter (`wc`)", "Boring Starter: Mini `wc` Tool"), prompt: t("একটি খালি `wc.cpp` থেকে ফাইল খুলে মোট লাইন, শব্দ ও বাইট গোনো — ফাইল না থাকলে স্পষ্ট এরর ও `return 1;` দাও।", "Build a tiny `wc` clone counting lines and words from `std::ifstream`."), hint: t("`while (std::getline(file, line))` দিয়ে লাইন গোনো!", "Loop directly on `std::getline`."), lang: "c", sampleSolution: `// See full Boring Micro-Build: mb-cpp-cli-wordcount-boring`, variationTwists: [{ title: t("Multiple Files", "CLI Args"), prompt: t("`argc`/`argv` থেকে একাধিক ফাইল নিয়ে প্রতিটির আলাদা ও মোট কাউন্ট দেখাও।", "Support multiple filenames via `argv`.") }, { title: t("Test Crash", "GDB Practice"), prompt: t("ইচ্ছাকৃতভাবে `nullptr` ডিরেফারেন্স করে `gdb` → `run` → `bt` দিয়ে লাইন বের করো।", "Intentionally trigger a segfault and locate it with `gdb bt`.") }] },
      nextBridge: { text: t("এবার যাও আধুনিক C++ সেটআপ, CMake, টাইপস ও রেফারেন্সের গভীরে!", "Next: CMake/Ninja toolchain, strict warnings, modern C++23 types, and references vs pointers."), nextSlug: "cpp-setup-cmake-types-references", nextTitle: t("C++ Setup, CMake & Refs", "C++ Setup, CMake & Refs") },
    },
  },

  // 2. Tier 1 (L2): STL Associative Containers, <algorithm>, Variadic Templates & Fold Expressions
  {
    slug: "cpp-stl-assoc-algorithms-variadics",
    stageId: 1,
    order: 202,
    codeMode: "tri-lang",
    title: t(
      "STL `map`/`set`/`unordered_map`, `<algorithm>`, Variadic Templates ও Fold Expressions",
      "STL Associative Containers, <algorithm>, Variadic Templates & Fold Expressions",
    ),
    shortTitle: t("map/unordered_map, Algo & Variadics", "map/unordered_map, Algo & Variadics"),
    summary: t(
      "`std::map` বনাম `std::unordered_map` (`operator[]` সাইড-ইফেক্ট ও রিহ্যাশ ট্র্যাপ!), `<algorithm>` (`sort`, `find`, `transform`), এবং C++17/20 **Variadic Templates ও Fold Expressions**।",
      "Master `std::map`/`set`/`unordered_map` pitfalls (`operator[]` default insertion!), `<algorithm>` pipelines, and clean C++17/20 variadic templates with fold expressions.",
    ),
    readMinutes: 23,
    difficulty: "Intermediate",
    prerequisites: ["cpp-smart-pointers-move-semantics"],
    whyItMatters: t(
      "বেশিরভাগ C++ ডেভেলপার `unordered_map` পড়তে গিয়ে `m[missingKey]` লেখে — যা **নীরবে নতুন জিরো-ইনিশিয়ালাইজড কী ইনসার্ট** করে মেমরি ফুলায় ও `const` ফাংশনে কম্পাইল এরর দেয়! আর `<algorithm>` ও Fold Expressions কোডকে সংক্ষিপ্ত ও জিরো-কস্ট রাখে।",
      "Using `m[key]` to read silently inserts default entries (and can mutate/rehash the map). Combining `<algorithm>` with fold expressions yields crisp, zero-overhead C++.",
    ),
    mentalModel: {
      heading: t("ট্রি (Ordered) বনাম হ্যাশ (Unordered) ও কম্পাইল-টাইম প্যাক", "Ordered Trees, Hash Tables & Parameter Packs"),
      paragraphs: [
        t(
          "**`std::map` / `std::set` বনাম `std::unordered_map`:** `map` হলো **Red-Black Tree (`O(log n)` worst-case, সর্টেড)**; `unordered_map` গড়ে `O(1)` কিন্তু ক্যাশ-ফ্রেন্ডলি নয় (node-based chaining) এবং `rehash`-এ সব ইটারেটর ইনভ্যালিডেট হয়!",
          "**`map` vs `unordered_map`:** `map` guarantees `O(log n)` ordered traversal; `unordered_map` averages `O(1)` lookup yet uses pointer-chased nodes and invalidates iterators on rehash.",
        ),
        t(
          "**`operator[]` বনাম `find()` / `contains()`:** `m[k]` না থাকলে **নতুন এন্ট্রি বানায়**! পড়ার জন্য সবসময় **`m.find(k)`** (বা C++20 **`m.contains(k)`**) ব্যবহার করো।",
          "**Never Read With `operator[]`:** `m[k]` default-inserts missing keys! Always read safely with `find(k)` or `contains(k)`.",
        ),
        t(
          "**`<algorithm>` ও Variadic Fold Expressions:** কাঁচা লুপের বদলে `std::sort`, `std::find_if`, `std::transform`। আর যেকোনো সংখ্যক আর্গুমেন্ট (`print(1, \"hi\", 3.14)`) হ্যান্ডেল করতে **C++17 Fold Expressions (`(expr , ...)` / `(args + ...)`)**!",
          "**Algorithms & Fold Expressions:** Express intent via `std::sort`, `std::find_if`, and `std::transform`. Collapse variadic template recursion into single-line C++17 fold expressions!",
        ),
      ],
      analogy: t(
        "`unordered_map[missing]` হলো **লাইব্রেরিতে বই খুঁজতে গিয়ে না পেলে খালি মলাটের একটি নতুন বই বানিয়ে তাকে তুলে রাখা!** আর Fold Expression হলো `(a + (b + (c + d)))` এক লাইনে ভাঁজ করে ফেলা।",
        "Reading `unordered_map[missing]` is like shelving a blank book every time a lookup misses; fold expressions collapse parameter packs in one expression.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি `std::unordered_map<std::string, int> counts;` দিয়ে কেবল চেক করা হলো **`if (counts[\"ghost\"] == 0)`**। লুপের পরে `counts.size()` কত বাড়বে?",
        "After checking `if (counts[\"ghost\"] == 0)` on an empty `std::unordered_map<std::string, int>`, what is `counts.size()`?",
      ),
      answer: t(
        "**`1`!!** `operator[]` `\"ghost\"` না পেয়ে তাকে **`0` ভ্যালুসহ ইনসার্ট** করে ফেলেছে — আর সেটাই ১ লক্ষ মিসিং লুকআপে **নীরব মেমরি লিক / OOM** ঘটায়! সবসময় `counts.find(\"ghost\")` ব্যবহার করো।",
        "**`1`!** `operator[]` silently inserts `{\"ghost\", 0}` — leaking memory across millions of missed lookups! Always use `find()` or `contains()`.",
      ),
    },
    visualizerId: "big-o",
    visualizerIntro: t(
      "Ordered `O(log n)` ট্রি বনাম Hash `O(1)` লুকআপ ও `O(n log n)` `std::sort` গ্রোথ দেখে নাও।",
      "Compare `O(1)` average hash lookups, `O(log n)` Red-Black trees, and `O(n log n)` sorts.",
    ),
    codeExample: {
      title: t("Safe `unordered_map`, `<algorithm>` & Fold Expressions — C++ / Rust / C#", "STL Assoc, Algorithms & Variadics — C++ / Rust / C#"),
      description: t("ইনসার্ট-মুক্ত লুকআপ, `std::transform` পাইপলাইন ও এক-লাইনের C++17 Fold Expression।", "Zero-side-effect map reads, algorithm transforms, and variadic fold printing."),
      c: {
        code: `#include <iostream>
#include <unordered_map>
#include <vector>
#include <algorithm>

template<typename... Args>
auto sum_all(Args... args) { return (args + ...); } // C++17 fold expression!

int main() {
    std::unordered_map<std::string, int> m{{"alice", 10}};
    if (auto it = m.find("ghost"); it != m.end()) std::cout << it->second << '\\n';
    std::cout << "size=" << m.size() << " sum=" << sum_all(1, 2, 3, 4) << '\\n';

    std::vector<int> v{5, 1, 4, 2};
    std::sort(v.begin(), v.end());
    std::transform(v.begin(), v.end(), v.begin(), [](int x){ return x * 2; });
    std::cout << "max*2=" << v.back() << '\\n';
    return 0;
}`,
        note: t("C++20 Ranges ভার্সনে `std::ranges::sort(v);` লিখলে `v.begin(), v.end()` বারবার লিখতে হয় না।", "C++20 `std::ranges::sort(v)` removes iterator boilerplate."),
        runCmd: "g++ -std=c++23 -Wall -Wextra -Werror assoc.cpp -o assoc && ./assoc",
      },
      rust: {
        code: `use std::collections::HashMap;
fn main() {
    let m = HashMap::from([("alice", 10)]);
    let mut v = vec![5, 1, 4, 2]; v.sort();
    println!("ghost={:?} max*2={}", m.get("ghost"), v.last().unwrap() * 2);
}`,
        note: t("Rust `HashMap::get` রিটার্ন করে `Option<&V>` — কখনোই নীরব ইনসার্ট করে না!", "Rust's `.get()` never mutates the map."),
        runCmd: "rustc assoc.rs && ./assoc",
      },
      csharp: {
        code: `var m = new Dictionary<string, int> { ["alice"] = 10 };
m.TryGetValue("ghost", out _);
var v = new[] { 5, 1, 4, 2 }.Order().Select(x => x * 2).ToArray();
Console.WriteLine($"size={m.Count} max*2={v[^1]}");`,
        note: t("C#-এ `TryGetValue` ব্যবহার করলে অপ্রয়োজনীয় কী ইনসার্ট হয় না।", "C# `TryGetValue` avoids accidental mutation."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("পড়তে `find()` / `contains()`", "Avoid `operator[]` Reads"), detail: t("`m[missing]` নীরবে কী তৈরি করে — RAM ব্লোট ও বাগ তৈরি করে।", "Use `find()`/`contains()` for read-only lookups.") },
      { title: t("`std::sort` Strict Weak Order", "Never Return `>=` in Sort"), detail: t("কম্পারেটরে `a <= b` দিলে UB ও সরাসরি ক্র্যাশ — সবসময় strict **`a < b`**!", "Comparators must return `false` when elements are equal.") },
      { title: t("Fold Expression = শূন্য বয়লারপ্লেট", "Clean Variadic Packs"), detail: t("রিকার্সিভ টেমপ্লেট ওভারলোডের বদলে `(args + ...)` এক লাইনে।", "Replaces legacy recursive template termination overloads.") },
    ],
    tradeoffColumns: ["Container", "Lookup / Order", "Trade-Off"],
    tradeoffs: [
      { label: t("std::map / std::set", "map / set"), c: t("O(log n), sorted", "Ordered"), rust: t("Guaranteed worst-case", "Red-Black"), csharp: t("Extra pointer chasing", "Node-based") },
      { label: t("std::unordered_map", "unordered_map"), c: t("O(1) avg, unsorted", "Hash"), rust: t("Rehash invalidates iterators", "Chaining"), csharp: t("Default dict (reserve!)", "Hash-DoS aware") },
    ],
    quiz: [
      { id: "cpp-stl2-q1", question: t("`std::sort(v.begin(), v.end(), [](int a, int b) { return a <= b; });` লিখলে কী ঘটবে?", "Passing `return a <= b;` as comparator to `std::sort` causes:"), options: [t("**Undefined Behavior / Segfault** (Strict Weak Ordering ভঙ্গ! — `a < b` বাধ্যতামূলক!)", "**Undefined Behavior / Crash** — violates strict weak ordering (`a < b` required)!"), t("স্ট্যাবল সর্ট হয়", "Becomes stable sort"), t("উল্টো সর্ট হয়", "Sorts descending")], correctIndex: 0, explanation: t("`comp(x, x)` অবশ্যই `false` হতে হবে, নইলে libstdc++ বাউন্ডারির বাইরে চলে যায়।", "Comparators must be irreflexive (`comp(x, x) == false`).") },
      { id: "cpp-stl2-q2", question: t("একটি রিড-অনলি `const std::unordered_map<std::string,int>& m`-এ `return m[\"key\"];` লিখলে কম্পাইল এরর আসে কেন?", "Why does `m[\"key\"]` fail to compile on a `const std::unordered_map`?"), options: [t("কারণ `operator[]` কী না থাকলে নতুন এন্ট্রি ইনসার্ট করে (non-const!) — `find()` বা `at()` ব্যবহার করো!", "`operator[]` may insert a missing key, so it has no `const` overload!"), t("`std::string` কী নিষিদ্ধ", "Strings forbidden"), t("C++23 বাগ", "Compiler bug")], correctIndex: 0, explanation: t("কনস্ট্যান্ট ম্যাপে নিরাপদ পড়ার উপায় `m.find(key)`।", "Use `find()` on `const` associative containers.") },
      { id: "cpp-stl2-q3", question: t("`std::unordered_map`-এ `insert()` করলে কখন বিদ্যমান **iterator**-গুলো ইনভ্যালিড হয়ে যায়?", "When does inserting into `std::unordered_map` invalidate existing iterators?"), options: [t("যখন `load_factor` সীমা ছাড়িয়ে **rehash** ঘটে (তাই আগেই `reserve()` দাও!)", "Whenever a **rehash** triggers (pre-size with `reserve()`!)"), t("কখনোই না", "Never"), t("প্রতিবার প্রথম এলিমেন্টে", "Always on insert")], correctIndex: 0, explanation: t("মজার তথ্য: রিহ্যাশে ইটারেটর ভাঙলেও রেফারেন্স/পয়েন্টার (নোড অ্যাড্রেস) বৈধ থাকে।", "Iterators invalidate on rehash, though node references remain valid.") },
      { id: "cpp-stl2-q4", question: t("একটি `std::vector<int>`-এ `std::transform` দিয়ে ফলাফল **খালি** `std::vector<int> out;` তে `out.begin()` পাস করলে কী হয়?", "Calling `std::transform(v.begin(), v.end(), out.begin(), fn)` on an empty `out` vector causes:"), options: [t("**Buffer Overflow / UB!** (`std::back_inserter(out)` অথবা `out.resize(v.size())` দাও!)", "**Out-of-bounds write UB!** Use `std::back_inserter(out)` or pre-resize `out`!"), t("স্বয়ংক্রিয়ভাবে বড় হয়", "Auto-grows"), t("কিছুই হয় না", "No-op")], correctIndex: 0, explanation: t("STL অ্যালগরিদম নিজে কন্টেইনার রিসাইজ করতে পারে না।", "Algorithms write through iterators and never resize containers directly.") },
      { id: "cpp-stl2-q5", question: t("C++17 **Fold Expression** `(args + ...)`-এ খালি প্যাক `sum_all()` কল করলে কী হবে?", "Calling unary fold `(args + ...)` with zero arguments (`sum_all()`) causes:"), options: [t("কম্পাইল এরর! খালি প্যাক সাপোর্ট করতে বাইনারি ফোল্ড **`(0 + ... + args)`** দাও!", "Compile error! Supply identity via binary fold **`(0 + ... + args)`**!"), t("`0` রিটার্ন করে", "Returns 0"), t("রানটাইম ক্র্যাশ", "Runtime crash")], correctIndex: 0, explanation: t("`+` এর জন্য ডিফল্ট খালি মান বাইনারি ফোল্ডেই স্পষ্ট করে দিতে হয়।", "Binary folds define the base identity for empty packs.") },
    ],
    furtherReading: [REF_CPPREF_UMAP, REF_CPPREF_ALGO, REF_LEARNCPP],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি কী-কনসেপ্ট:", "Core concepts:"), terms: [{ term: "Strict Weak Ordering", meaning: t("সর্ট কম্পারেটরের গাণিতিক নিয়ম (`a < b`, কখনো `a <= b` নয়)।", "Comparator must be asymmetric & irreflexive (`false` on equals).") }, { term: "Rehash", meaning: t("লোড ফ্যাক্টর পার হলে বড় বাকেট টেবিল বানিয়ে সব কী নতুন করে রাখা।", "Growing bucket array when load factor exceeds max.") }, { term: "Fold Expression", meaning: t("এক লাইনে টেমপ্লেট প্যারামিটার প্যাকের ওপর বাইনারি অপারেটর চালানো।", "Concise C++17 reduction over variadic parameter packs.") }] },
      naiveExample: { heading: t("ভুল: `std::sort`-এ `<=` এবং `std::transform` খালি আউটপুটে", "Naive: `a <= b` Comparator & Empty Transform Target"), intro: t("দুটোই C++ STL-এর সবচেয়ে মারাত্মক নীরব UB!", "Instant crashes hiding in innocent-looking STL lines."), lang: "c", code: `std::vector<int> out; // size == 0!\nstd::transform(v.begin(), v.end(), out.begin(), [](int x){ return x * 2; });`, output: `ASan: heap-buffer-overflow / Segfault!`, whyItFailed: [t("`std::back_inserter(out)` বা `out.reserve`+`resize` ব্যবহার করো।", "Never write past the end of an empty container.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: Heterogeneous Lookup (Zero-Alloc)", "Step 1: Look Up `string_view` in `unordered_map<string>`"), explain: t("ট্রান্সপারেন্ট হ্যাশার দিলে `m.find(\"lit\")` করার সময় কোনো অস্থায়ী `std::string` তৈরি হয় না!", "Transparent hash + `std::equal_to<>` eliminates temporary `std::string` allocations on lookup."), lang: "c", code: `// struct StringHash { using is_transparent = void; ... };`, output: `Zero heap alloc on string_view map lookups`, breakdown: [t("হট-পাথে বিশাল GC-মুক্ত স্পিড গেইন।", "Huge win on latency-sensitive lookup paths.")] }],
      traps: [
        { title: t("Trap 1: `m[key]` Silent Insert", "Memory Leak From Reading"), severity: "perf", lang: "c", incorrectCode: `if (counts[reqId] == 0) return false;`, errorOutput: `Inserts 1M zero entries for missing IDs -> OOM!`, correctCode: `if (auto it = counts.find(reqId); it == counts.end()) return false;`, explanation: t("`find()` / `contains()` কখনোই ম্যাপ বদলায় না।", "Use `find()` or `contains()`.") },
        { title: t("Trap 2: `a <= b` in `std::sort`", "Strict Weak Ordering UB"), severity: "crash", lang: "c", incorrectCode: `std::sort(v.begin(), v.end(), [](int a, int b) { return a <= b; });`, errorOutput: `Segfault on equal elements in libstdc++!`, correctCode: `std::sort(v.begin(), v.end(), [](int a, int b) { return a < b; });`, explanation: t("সর্বদা strict `<` বা `>` ব্যবহার করো।", "Never return `true` when `a == b`.") },
        { title: t("Trap 3: `std::transform` Into Empty Vector", "Out-of-Bounds Write"), severity: "crash", lang: "c", incorrectCode: `std::vector<int> out; std::transform(a.begin(), a.end(), out.begin(), fn);`, errorOutput: `ASan: SEGV writing to null/empty vector buffer!`, correctCode: `std::vector<int> out; out.reserve(a.size()); std::transform(a.begin(), a.end(), std::back_inserter(out), fn);`, explanation: t("`back_inserter` নিরাপদে `push_back` করে।", "Use `back_inserter` or pre-size `out`.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("আরও গভীরে:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** `map` বনাম `unordered_map`? **Senior:** প্রোডাকশনে `std::unordered_map` কেন অনেক সময় Abseil **`flat_hash_map`** বা `boost::unordered_flat_map`-এর চেয়ে ৫× ধীর (**open-addressing Swiss Table cache locality**)? **Staff+:** পাবলিক ইনপুটে `unordered_map` হ্যাশ-ফ্লাডিং DoS ঠেকাতে কাস্টম **SipHash / randomized seed** কীভাবে বসাবে?", "**Senior:** Swiss Tables eliminate node-chasing cache misses. **Staff+:** Seeded hashers defend against adversarial bucket collisions.") }], checklist: [t("রিড-লুকআপে `find()`/`contains()`।", "No accidental `operator[]` reads."), t("`std::sort` strict `<`।", "Strict weak ordering verified.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Word Frequency + Variadic Logger", "Mini Challenge: Frequency Counter + Fold Log"), prompt: t("একটি স্ট্রিং ভেক্টর থেকে `unordered_map` দিয়ে শব্দের ফ্রিকোয়েন্সি বের করো এবং `print_all(a, b, c)` Fold Expression লেখো।", "Count word frequencies safely and implement a variadic fold-expression printer."), hint: t("`((std::cout << args << ' '), ...);`", "Use comma fold expression."), lang: "c", sampleSolution: `template<typename... Ts> void log_all(Ts&&... xs) { ((std::cout << xs << ' '), ...); std::cout << '\\n'; }`, variationTwists: [{ title: t("Top-K Words", "Algorithm Sort"), prompt: t("`std::partial_sort` দিয়ে শুধু টপ-৩ শব্দ বের করো।", "Extract Top-3 without full sort.") }, { title: t("C++20 Ranges", "Filter + Transform"), prompt: t("লুপ ছাড়াই `std::views::filter | std::views::transform` দিয়ে ডাবল করো।", "Rewrite cleanly with lazy C++20 views.") }] },
      nextBridge: { text: t("এবার যাও Class Basics, Operator Overloading, Inheritance, GoogleTest/Catch2 ও vcpkg/Conan-এ!", "Next: Class fundamentals, operator overloading, inheritance, unit testing with GoogleTest/Catch2, and package managers (`vcpkg`/`Conan`)."), nextSlug: "cpp-classes-operators-testing-vcpkg", nextTitle: t("Classes, Testing & vcpkg/Conan", "Classes, Testing & vcpkg/Conan") },
    },
  },

  // 3. Tier 2 (L3): Class Basics, Operator Overloading, Inheritance, GoogleTest/Catch2 & vcpkg/Conan
  {
    slug: "cpp-classes-operators-testing-vcpkg",
    stageId: 1,
    order: 203,
    codeMode: "tri-lang",
    title: t(
      "Class Basics, Operator Overloading, Inheritance, GoogleTest/Catch2 ও vcpkg/Conan",
      "Class Basics, Operator Overloading, Inheritance, GoogleTest/Catch2 & vcpkg/Conan",
    ),
    shortTitle: t("Classes, Testing & vcpkg/Conan", "Classes, Testing & vcpkg/Conan"),
    summary: t(
      "Constructors/Member Initializer Lists, `explicit`, `operator==` / `<=>` spaceship, Inheritance ভিত্তি, **`GoogleTest` / `Catch2`** ইউনিট টেস্ট ও **`vcpkg` / `Conan`** ডিপেন্ডেন্সি ম্যানেজমেন্ট।",
      "Master class invariants, initializer lists, `explicit` constructors, operator overloading (`<=>`), inheritance basics, unit testing with GoogleTest/Catch2, and `vcpkg`/`Conan` packages.",
    ),
    readMinutes: 23,
    difficulty: "Intermediate",
    prerequisites: ["cpp-stl-vector-span-string-view", "cpp-errors-optional-expected-exceptions"],
    whyItMatters: t(
      "আসল C++ লাইব্রেরি কেবল একটি `.cpp` ফাইল নয়! পরিষ্কার **Class + `explicit` + `<=>`**, অটোমেটেড **`GoogleTest` / `Catch2`** রিগ্রেশন টেস্ট এবং **`vcpkg` / `Conan`** প্যাকেজ ম্যানেজার ছাড়া প্রোডাকশন টিমে কাজ করা অসম্ভব।",
      "Clean class invariants, reproducible `vcpkg`/`Conan` dependencies, and automated `GoogleTest`/`Catch2` suites turn toy snippets into shippable C++ libraries.",
    ),
    mentalModel: {
      heading: t("এনক্যাপসুলেশন → অপারেটর ইনটুইশন → রিপ্রোডিউসিবল টেস্ট ও প্যাকেজ", "Invariants, Ergonomic Operators & Reproducible Builds"),
      paragraphs: [
        t(
          "**`explicit` ও Member Initializer List:** সিঙ্গেল-আর্গুমেন্ট কনস্ট্রাক্টরে **`explicit`** না দিলে `foo(42)` নীরবে অনাকাঙ্ক্ষিত অস্থায়ী অবজেক্ট তৈরি করে! আর বডির ভেতরে অ্যাসাইন করার চেয়ে `: x_(x)` ইনিশিয়ালাইজার লিস্ট ব্যবহার করো (ডিক্লারেশন অর্ডারে ইনিশিয়ালাইজ হয়!)।",
          "**`explicit` & Initializer Lists:** Always mark single-arg constructors `explicit` to stop accidental implicit conversions, and initialize members in declaration order inside the initializer list.",
        ),
        t(
          "**Operator Overloading (`<=>`):** C++20-এ মাত্র এক লাইনে **`auto operator<=>(const Money&) const = default;`** লিখলেই `==, !=, <, <=, >, >=` সব ৬টি অপারেটর জেনারেট হয়ে যায়!",
          "**C++20 Spaceship Operator:** Defaulting `operator<=>` automatically synthesizes all six relational comparisons consistently.",
        ),
        t(
          "**`GoogleTest` / `Catch2` ও `vcpkg` / `Conan`:** CMake-এর সাথে **`vcpkg.json`** (manifest mode) বা **`conanfile.txt`** দিয়ে `gtest`, `catch2`, `sqlite3`, `boost-asio` ভার্সন পিন করো → যেকোনো মেশিনে এক কমান্ডেই বিল্ড ও `ctest` পাস!",
          "**Testing & Packages:** Pin third-party libs via `vcpkg.json` or `Conan` manifest mode and execute `GoogleTest`/`Catch2` suites cleanly through `ctest`.",
        ),
      ],
      analogy: t(
        "`vcpkg.json` হলো **C++-এর `package.json` / `Cargo.toml`** — সবার পিসিতে ঠিক একই ভার্সনের `GoogleTest` ও `SQLite` ইনস্টল নিশ্চিত করে!",
        "Manifest-mode `vcpkg.json` / `conanfile.txt` gives C++ the reproducible dependency discipline of `Cargo.toml` or `.csproj`.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "`class Box { int cap_; int used_; public: Box(int c) : used_(cap_ / 2), cap_(c) {} };` — এখানে `cap_` ও `used_` এর মান কী হবে?",
        "Given `class Box { int cap_; int used_; public: Box(int c) : used_(cap_ / 2), cap_(c) {} };`, what happens when `Box b(10);` runs?",
      ),
      answer: t(
        "**Undefined Behavior (Garbage `used_`)!** C++ **ইনিশিয়ালাইজার লিস্টের ক্রম নয়**, বরং ক্লাসে **ডিক্লেয়ার করার ক্রমে** (`cap_` আগে, নাকি `used_` আগে!) ইনিশিয়ালাইজ করে! যদি `used_` আগে ডিক্লেয়ার থাকে তবে **`cap_` তখনো আনইনিশিয়ালাইজড গার্বেজ!**",
        "**Undefined Behavior if `used_` is declared before `cap_`!** C++ always initializes members strictly in *declaration order*, ignoring initializer-list order (`-Wreorder` catches this!).",
      ),
    },
    visualizerId: "safety-compare",
    visualizerIntro: t(
      "C++ ক্লাস মেমোরি লেআউট ও ওনারশিপ মডেল Rust ও C#-এর সাথে পাশাপাশি তুলনা করে দেখে নাও।",
      "Contrast C++ value/class semantics directly alongside Rust and C#.",
    ),
    codeExample: {
      title: t("Explicit Class, C++20 Spaceship `<=>` & Operator+ — C++ / Rust / C#", "Classes, `<=>` & Testing — C++ / Rust / C#"),
      description: t("নিরাপদ `Money` ভ্যালু টাইপ ও `GoogleTest`/`Catch2` অ্যাসার্শন স্টাইল।", "Safe value class with `explicit`, defaulted `<=>`, and arithmetic overloading."),
      c: {
        code: `#include <compare>
#include <iostream>

class Money {
    long cents_{0};
public:
    explicit Money(long cents) : cents_(cents) {}
    long cents() const noexcept { return cents_; }
    auto operator<=>(const Money&) const = default;
    Money operator+(const Money& o) const noexcept { return Money{cents_ + o.cents_}; }
};

int main() {
    Money a{150}, b{250};
    auto sum = a + b;
    std::cout << "sum=" << sum.cents() << " (a<b)=" << (a < b) << '\\n';
    // GoogleTest: EXPECT_EQ((Money{150} + Money{250}).cents(), 400);
    return 0;
}`,
        note: t("`explicit Money(long)` থাকায় `Money m = 500;` ভুল ইম্প্লিসিট কনভার্শন কম্পাইলার আটকে দেয়!", "`explicit` blocks accidental silent integer-to-Money conversions."),
        runCmd: "g++ -std=c++23 -Wall -Wextra -Werror -Wreorder money.cpp -o money && ./money",
      },
      rust: {
        code: `#[derive(PartialEq, Eq, PartialOrd, Ord, Debug)]
struct Money(i64);
fn main() { println!("a<b={}", Money(150) < Money(250)); }`,
        note: t("Rust `#[derive(PartialOrd, Ord)]` C++ `operator<=> = default`-এর হুবহু সমতুল্য!", "Rust derive traits mirror defaulted spaceship comparisons."),
        runCmd: "rustc money.rs && ./money",
      },
      csharp: {
        code: `readonly record struct Money(long Cents) : IComparable<Money> {
    public int CompareTo(Money o) => Cents.CompareTo(o.Cents);
    public static Money operator +(Money a, Money b) => new(a.Cents + b.Cents);
}
Console.WriteLine($"sum={(new Money(150) + new Money(250)).Cents}");`,
        note: t("C# `readonly record struct` স্ট্যাক ভ্যালু-টাইপ ইকুয়ালিটি ও অপারেটর ওভারলোডিং দেয়।", "C# `readonly record struct` delivers value semantics naturally."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("`explicit` ডিফল্ট করো", "Prevent Silent Conversions"), detail: t("সিঙ্গেল-আর্গুমেন্ট কনস্ট্রাক্টর সবসময় `explicit` রাখো।", "Avoid accidental implicit construction bugs.") },
      { title: t("`operator<=> = default;`", "6 Comparisons in 1 Line"), detail: t("কম বয়লারপ্লেট ও ১০০% কনসিস্টেন্ট ইকুয়ালিটি/অর্ডারিং।", "Zero chance of contradicting `==` vs `<` logic.") },
      { title: t("`vcpkg.json` + `ctest`", "Reproducible C++ CI"), detail: t("GoogleTest/Catch2 ম্যানিফেস্টে পিন করে `ctest --output-on-failure` চালাও।", "Pin dependencies in manifest mode for deterministic CI builds.") },
    ],
    tradeoffColumns: ["Tool", "Strength", "Best Fit"],
    tradeoffs: [
      { label: t("GoogleTest (GTest)", "GoogleTest"), c: t("Industry standard + GMock", "Mature"), rust: t("Rich matchers & death tests", "Enterprise"), csharp: t("Large C++ teams", "CMake FetchContent/vcpkg") },
      { label: t("Catch2", "Catch2"), c: t("Readable BDD SECTION style", "Ergonomic"), rust: t("Clean header/v3 lib", "Fast start"), csharp: t("Libraries & solo devs", "Minimal boilerplate") },
      { label: t("vcpkg vs Conan", "Packages"), c: t("CMake toolchain vs Python-rich", "Manifests"), rust: t("Pin versions in git", "Reproducible"), csharp: t("vcpkg (MS/CMake) / Conan (cross-ABI)", "CI binary caching") },
    ],
    quiz: [
      { id: "cpp-cls-q1", question: t("C++ ক্লাসে মেম্বার ইনিশিয়ালাইজেশনের ক্রম কোনটি নির্ধারণ করে?", "What determines the actual initialization order of C++ class members?"), options: [t("ক্লাসের ভেতর **ডিক্লারেশনের ক্রম** (ইনিশিয়ালাইজার লিস্টের ক্রম নয়!)", "**Declaration order inside the class**, never initializer-list order!"), t("ইনিশিয়ালাইজার লিস্টের ক্রম", "Initializer-list order"), t("বর্ণানুক্রম", "Alphabetical order")], correctIndex: 0, explanation: t("`-Wreorder` / `-Werror` এই লুকানো UB সাথে সাথে ধরে ফেলে।", "Keep initializer lists aligned with declaration order.") },
      { id: "cpp-cls-q2", question: t("সিঙ্গেল-আর্গুমেন্ট কনস্ট্রাক্টরের সামনে **`explicit`** লিখলে কোন বাগটি বন্ধ হয়?", "Adding `explicit` to a single-argument constructor prevents:"), options: [t("অনাকাঙ্ক্ষিত **implicit conversion** (`printMoney(500)` নীরবে `Money(500)` বানানো!)", "Accidental implicit conversions into temporary objects!"), t("মেমরি লিক", "Memory leaks"), t("ডেস্ট্রাক্টর কল না হওয়া", "Skipped destructor")], correctIndex: 0, explanation: t("এটা C++ Core Guidelines `C.46`-এর অন্যতম মূল নিয়ম।", "Core Guidelines C.46 mandates `explicit` by default.") },
      { id: "cpp-cls-q3", question: t("`auto operator<=>(const T&) const = default;` দিলে C++20-এ কয়টি কম্প্যারিজন অপারেটর তৈরি হয়?", "Defaulting C++20 `operator<=>` automatically synthesizes:"), options: [t("`==, !=, <, <=, >, >=` — সবগুলোই!", "All six comparisons (`==, !=, <, <=, >, >=`)!"), t("কেবল `<=>`", "Only `<=>`"), t("কেবল `==`", "Only `==`")], correctIndex: 0, explanation: t("এতে অসম `==` ও `<` বাগ চিরতরে দূর হয়।", "Guarantees consistent relational semantics.") },
      { id: "cpp-cls-q4", question: t("বেস ক্লাসে **`virtual ~Base() = default;`** ছাড়া `Base* p = new Derived(); delete p;` করলে কী হবে?", "Deleting a `Derived` object through a `Base*` pointer when `~Base()` is non-virtual causes:"), options: [t("**Undefined Behavior!** (`Derived`-এর ডেস্ট্রাক্টর চলে না → মেমরি/রিসোর্স লিক!)", "**Undefined Behavior** — `Derived` destructor never runs!"), t("কম্পাইল এরর", "Compile error"), t("সবকিছু ঠিকঠাক কাজ করে", "Works cleanly")], correctIndex: 0, explanation: t("পলিমরফিক বেস ক্লাসে ভার্চুয়াল ডেস্ট্রাক্টর বাধ্যতামূলক।", "Always declare base destructors `virtual` for polymorphic hierarchies.") },
      { id: "cpp-cls-q5", question: t("টিমের সবার পিসিতে একই ভার্সনের `GoogleTest` ও `SQLite` পাওয়ার আধুনিক C++ উপায়?", "Modern reproducible way to lock `GoogleTest` and `SQLite` versions across a team?"), options: [t("**`vcpkg.json` (manifest mode)** অথবা **`Conan`** লকফাইল!", "**`vcpkg.json` manifest mode** or **`Conan`** lockfiles!"), t("জিপ ফাইল ইমেল করে পাঠানো", "Email zip archives"), t("গ্লোবাল `/usr/local`-এ ম্যানুয়ালি পেস্ট করা", "Manual copy into `/usr/local`")], correctIndex: 0, explanation: t("সবার মেশিনে ও CI-তে একই ভার্সন গ্যারান্টি করে।", "Eliminates 'works on my machine' dependency drift.") },
    ],
    furtherReading: [REF_CORE_GUIDE, REF_LEARNCPP],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি কী-কনসেপ্ট:", "Core concepts:"), terms: [{ term: "`explicit`", meaning: t("কনস্ট্রাক্টরকে নীরব স্বয়ংক্রিয় কনভার্শনে ব্যবহার হতে বাধা দেয়।", "Disables accidental implicit conversions.") }, { term: "Manifest Mode", meaning: t("`vcpkg.json` / `conanfile.py`-এ প্রজেক্টভিত্তিক ডিপেন্ডেন্সি পিন রাখা।", "Declarative per-repo dependency locking.") }, { term: "`ctest`", meaning: t("CMake-এর বিল্ট-ইন টেস্ট রানার যা GoogleTest/Catch2 এক্সিকিউট করে।", "CMake's integrated test runner.") }] },
      naiveExample: { heading: t("ভুল: Implicit Constructor ও Non-Virtual Destructor", "Naive: Implicit Conversion & Reorder UB"), intro: t("`-Wreorder` ছাড়া ক্লাসের ভেতরেই UB লুকিয়ে থাকে!", "Silent bugs in seemingly clean beginner classes."), lang: "c", code: `class Box { int used_, cap_; public: Box(int c) : cap_(c), used_(cap_ / 2) {} };`, output: `UB: cap_ is uninitialized when used_ evaluates cap_ / 2!`, whyItFailed: [t("ডিক্লারেশন ক্রম ও ইনিশিয়ালাইজার লিস্ট হুবহু মিলিয়ে রাখো।", "Match member order strictly.") ] },
      microSteps: [{ stepTitle: t("ধাপ ১: CMake + `ctest` Integration", "Step 1: Register Unit Tests"), explain: t("CMakeLists.txt-এ `enable_testing()` ও `gtest_discover_tests()` দিলেই `ctest` সব টেস্ট নিজেই খুঁজে নেয়।", "Auto-register every GTest/Catch2 test case in CMake."), lang: "c", code: `// enable_testing();\n// add_executable(unit_tests tests.cpp)\n// gtest_discover_tests(unit_tests)`, output: `100% tests passed, 0 tests failed`, breakdown: [t("CI-তে `ctest --output-on-failure` চালাও।", "Always print failing test details in CI.")] }],
      traps: [
        { title: t("Trap 1: Initializer List Order UB", "Uninitialized Member Read"), severity: "crash", lang: "c", incorrectCode: `class A { int x_, y_; public: A(int v) : y_(v), x_(y_ + 1) {} };`, errorOutput: `x_ initialized from garbage y_!`, correctCode: `class A { int y_, x_; public: A(int v) : y_(v), x_(y_ + 1) {} };`, explanation: t("ডিক্লারেশন ক্রমেই ইনিশিয়ালাইজ হয়।", "Enable `-Wreorder -Werror`.") },
        { title: t("Trap 2: Non-Virtual Base Destructor", "Derived Leak on Delete"), severity: "crash", lang: "c", incorrectCode: `struct Base { ~Base() {} }; // missing virtual!`, errorOutput: `Derived destructor skipped -> UB & resource leak!`, correctCode: `struct Base { virtual ~Base() = default; };`, explanation: t("বেস পয়েন্টার দিয়ে ডিলিট করতে হলে `virtual` বাধ্যতামূলক।", "Always declare virtual destructor on polymorphic base classes.") },
        { title: t("Trap 3: Missing `explicit`", "Accidental Implicit Bug"), severity: "crash", lang: "c", incorrectCode: `void Charge(Money m); // works if Money(long) isn't explicit -> Charge(42)!`, errorOutput: `Silently confuses dollars vs cents or raw IDs!`, correctCode: `explicit Money(long cents);`, explanation: t("স্ট্রং টাইপ সেফটি ধরে রাখতে `explicit` ব্যবহার করো।", "Default single-arg constructors to `explicit`.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("আরও গভীরে:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** `GoogleTest` বনাম `Catch2`? **Senior:** মনোরিপোতে `vcpkg` Binary Caching না থাকলে CI বিল্ড ৩০ মিনিট হয়ে যায় কেন? **Staff+:** ডাউনস্ট্রিম ABI ব্রেক না করে পাবলিক লাইব্রেরিতে অপারেটর ও মেম্বার যোগ করার নিয়ম (Pimpl + symbol versioning)?", "**Senior:** Binary caching turns 30-min C++ CI rebuilds into seconds.") }], checklist: [t("`explicit` + `-Wreorder -Werror`।", "Strict class hygiene."), t("`vcpkg.json` / `Conan` + `ctest`।", "Reproducible builds & automated tests.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: `Money` Class + 3 Unit Tests", "Mini Challenge: Tested Value Type"), prompt: t("`explicit`, `<=> = default`, ও `operator+` সহ `Money` বানিয়ে ৩টি GoogleTest/Catch2 টেস্ট লেখো (যোগ, তুলনা, ওভারফ্লো/নেগেটিভ চেক)।", "Write `Money` and verify arithmetic & comparisons with 3 unit tests."), hint: t("নেগেটিভ ইনপুটে `std::expected` বা ইনভ্যারিয়েন্ট গার্ড দাও।", "Guard invariants at construction."), lang: "c", sampleSolution: `// EXPECT_LT(Money{100}, Money{200}); EXPECT_EQ((Money{100}+Money{50}).cents(), 150);`, variationTwists: [{ title: t("Currency Safety", "Reject Mismatched Currency"), prompt: t("`USD + BDT` যোগ করলে কম্পাইল বা রানটাইমে কীভাবে আটকাবে ডিজাইন করো।", "Enforce currency matching.") }, { title: t("CI Integration", "Run With ASan"), prompt: t("`ctest` রানটাইমে `-fsanitize=address,undefined` চালু রেখে পাস করাও।", "Run tests under ASan+UBSan.") }] },
      nextBridge: { text: t("এবার যাও STL-এর `vector`, `std::span` ও `std::string_view` জিরো-কপি পারফরম্যান্সে!", "Next: `std::vector` invalidation safety, zero-copy `std::span`, and `std::string_view`."), nextSlug: "cpp-stl-vector-span-string-view", nextTitle: t("vector, std::span & string_view", "vector, std::span & string_view") },
    },
  },
];
