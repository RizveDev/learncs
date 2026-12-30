import type { BiText, LessonData, ReadingRef } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

const REF_CPP20: ReadingRef = { title: "C++20 Standard Features — cppreference", author: "cppreference.com", section: t("Concepts, Ranges, Span, Coroutines & jthread", "Concepts, Ranges, Span, Coroutines & jthread"), isFree: true, url: "https://en.cppreference.com/w/cpp/20" };
const REF_CPP23: ReadingRef = { title: "C++23 Standard Features — cppreference", author: "cppreference.com", section: t("std::expected, std::print & Monadic Optional", "std::expected, std::print & Monadic Optional"), isFree: true, url: "https://en.cppreference.com/w/cpp/23" };
const REF_CORE_GUIDE: ReadingRef = { title: "C++ Core Guidelines", author: "Bjarne Stroustrup & Herb Sutter", section: t("RAII, Resource Safety & Modern Idioms", "RAII, Resource Safety & Modern Idioms"), isFree: true, url: "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines" };
const REF_LEARNCPP: ReadingRef = { title: "LearnCpp — Modern C++ Tutorial", author: "learncpp.com", section: t("Types, References, Smart Pointers & STL", "Types, References, Smart Pointers & STL"), isFree: true, url: "https://www.learncpp.com/" };
const REF_ROADMAP_CPP: ReadingRef = { title: "C++ Developer Roadmap", author: "roadmap.sh", section: t("Toolchain, Build Systems & Modern C++", "Toolchain, Build Systems & Modern C++"), isFree: true, url: "https://roadmap.sh/cpp" };

export const CPP_PART1_LESSONS: LessonData[] = [
  // 1. L0-L1: Setup, CMake, Types & References
  {
    slug: "cpp-setup-cmake-types-references",
    stageId: 1,
    order: 700,
    codeMode: "tri-lang",
    title: t("Modern C++ সেটআপ: GCC/Clang, CMake, টাইপস ও References", "Modern C++ Setup: GCC/Clang, CMake, Types & References"),
    shortTitle: t("C++ Setup, CMake & Refs", "C++ Setup, CMake & Refs"),
    summary: t("পুরোনো `C with Classes` ভুলে প্রথম দিন থেকেই `-std=c++23 -Wall -Wextra -Werror`, CMake/Ninja, `std::print`/`println`, `auto`, `const&` ও Reference বনাম Pointer শেখো।", "Start C++23 the modern way: CMake/Ninja builds, strict compiler warnings, `std::println`, `const` references vs pointers, and zero-raw-`new` discipline."),
    readMinutes: 20,
    difficulty: "Beginner",
    prerequisites: [],
    whyItMatters: t("বেশিরভাগ ইউনিভার্সিটিতে এখনো ১৯৯৮ সালের `C++98` শেখায় (`new`/`delete`, `cout`, `using namespace std;`)। আধুনিক `C++20/23`-এ **টাইপ সেফটি, `const&`, `std::println`, এবং CMake + vcpkg/Conan** দিয়ে প্রথম দিনেই প্রোডাকশন-মানের কোড লেখা যায়!", "Modern C++23 looks nothing like 1998 textbook C++. Strict warnings, CMake, `const` references, and value semantics eliminate entire bug classes from line one."),
    mentalModel: {
      heading: t("রেফারেন্স = Alias (কখনো Null নয়), Pointer = ঠিকানা (Null হতে পারে)", "Reference = Non-Null Alias, Pointer = Nullable Address"),
      paragraphs: [
        t("**`const T&` (Default parameter rule):** বড় অবজেক্ট (`std::string`, `std::vector`) ফাংশনে কপি না করে `const std::string&` দিয়ে পাঠাও — জিরো কপি, আর `const` হওয়ায় ভুল করে বদলানোও অসম্ভব!", "**Pass by `const&`:** Heavy objects pass by `const T&` for zero copies and immutability; small scalars (`int`, `double`) pass by value."),
        t("**Brace Initialization (`{}`):** `int x{3.5};` কম্পাইল-টাইমেই **narrowing conversion** ধরে আটকায় — যেখানে `int x = 3.5;` চুপিসারে `0.5` কেটে ফেলে!", "**Uniform `{}` Initialization:** Rejects silent narrowing conversions (`int x{3.5}` fails to compile)."),
        t("**CMake + Ninja + Sanitizers:** হাতে বড় `g++` কমান্ড না চালিয়ে `CMakeLists.txt` দিয়ে বিল্ড, টেস্ট (`CTest`) ও ওয়ার্নিং স্ট্রিক্টলি ম্যানেজ করো।", "**CMake + Warnings:** Build reproducibly with `CMAKE_CXX_STANDARD 23`, `-Wall -Wextra -Wpedantic -Werror`, and ASan/UBSan flags during dev."),
      ],
      analogy: t("রেফারেন্স হলো তোমার ডাকনাম (`রিফাত` = `রিজভী`) — মানুষটা একই, কখনো খালি হতে পারে না। পয়েন্টার হলো কাগজে লেখা বাসার ঠিকানা — বাসা খালি (`nullptr`) বা ভুল ঠিকানাও হতে পারে!", "A reference is a nickname bound forever to one real person; a pointer is an address card that might be blank or stale."),
    },
    predictPuzzle: {
      prompt: t("একটি ফাংশন `int& bad() { int x = 42; return x; }` লিখে কলার সেই রেফারেন্স প্রিন্ট করল। কম্পাইল ওয়ার্নিং ইগনোর করে চালালে কী ঘটবে?", "Ignoring warnings, what happens when calling `int& bad() { int x = 42; return x; }` and printing the result?"),
      answer: t("**Undefined Behavior (Dangling Reference)!** ফাংশন শেষ হতেই স্ট্যাক ফ্রেম `x` ধ্বংস হয়। রেফারেন্সটি মৃত মেমোরিকে নির্দেশ করে — রিলিজ মোডে `-O2` দিলে ক্র্যাশ বা এলোমেলো গারবেজ প্রিন্ট হবে!", "**Undefined Behavior (Dangling Reference)!** Stack variable `x` dies on return. Never return a reference to a local variable."),
    },
    visualizerId: "pointer-swap",
    visualizerIntro: t("রেফারেন্স ও পয়েন্টার কীভাবে একই মেমোরি স্লটে অ্যাক্সেস করে তা ভিজ্যুয়ালাইজ করো।", "Trace how references and pointers alias memory slots during swaps."),
    codeExample: {
      title: t("Modern C++23 Hello, const& & Brace Init (vs Rust / C#)", "Modern C++23 Basics (vs Rust / C#)"),
      description: t("C++23 কোড `g++ -std=c++23 -Wall -Wextra -Werror` দিয়ে রানযোগ্য, সাথে Rust ও C# তুলনামূলক মানসিক মডেল।", "Runnable C++23 code contrasted against Rust and C#."),
      c: {
        code: `// Modern C++23 — compile with: g++ -std=c++23 -Wall -Wextra -Werror main.cpp
#include <iostream>
#include <string>
#include <string_view>

void greet(std::string_view name) { // non-owning, zero-copy!
    std::cout << "Hello, " << name << "!\\n";
}

int main() {
    int count{42}; // brace init rejects narrowing like {3.5}
    const std::string user{"LearnCS"};
    greet(user);
    std::cout << "count=" << count << "\\n";
    return 0;
}`,
        note: t("GCC 14+/Clang 18+-এ `<print>` হেডার থাকলে `std::println(\"Hello, {}!\", name);` সরাসরি ব্যবহার করা যায়।", "On GCC 14+/Clang 18+ use `#include <print>` and `std::println`."),
        runCmd: "g++ -std=c++23 -O2 -Wall -Wextra -Werror main.cpp -o app && ./app",
      },
      rust: {
        code: `fn greet(name: &str) {
    println!("Hello, {name}!");
}
fn main() {
    let count: i32 = 42;
    let user = String::from("LearnCS");
    greet(&user); // borrowed slice (checked by compiler!)
    println!("count={count}");
}`,
        note: t("C++-এর `std::string_view` হলো Rust-এর `&str` — তবে Rust লাইফটাইম কম্পাইল-টাইমেই যাচাই করে!", "Rust's `&str` enforces the lifetime safety that `std::string_view` leaves to programmer discipline."),
        runCmd: "rustc main.rs && ./main",
      },
      csharp: {
        code: `void Greet(ReadOnlySpan<char> name) => Console.WriteLine($"Hello, {name}!");
int count = 42;
string user = "LearnCS";
Greet(user.AsSpan());
Console.WriteLine($"count={count}");`,
        note: t("C#-এর `ReadOnlySpan<char>`-ও C++ `std::string_view`-এর মতো জিরো-কপি ভিউ।", "C#'s `ReadOnlySpan<char>` mirrors `std::string_view` with ref-struct stack enforcement."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("`const&` ও `string_view` ডিফল্ট", "Zero-Copy Parameters"), detail: t("বড় স্ট্রিং/ভেক্টর বাই-ভ্যালু পাস করে অকারণ কপি এড়াও।", "Never copy strings/vectors just to read them.") },
      { title: t("Brace Init `{}` ব্যবহার করো", "Block Narrowing Bugs"), detail: t("`int x{3.14};` কম্পাইলার শুরুতেই ধরে ফেলে।", "Catch silent lossy conversions at compile time.") },
      { title: t("`using namespace std;` নয়", "Avoid Global Namespace Pollution"), detail: t("হেডার ফাইলে কখনো `using namespace std;` লিখবে না — নাম কলিশন ঘটে।", "Always qualify `std::` cleanly in headers and large codebases.") },
    ],
    tradeoffColumns: ["Parameter Style", "Copies?", "Can Be Null?"],
    tradeoffs: [
      { label: t("`T` (by value)", "By value `T`"), c: t("Yes (cheap for int/double)", "Cheap scalars"), rust: t("No (cannot be null)", "Non-null"), csharp: t("Owned copy", "Owned") },
      { label: t("`const T&`", "`const T&`"), c: t("Zero copy", "Zero copy"), rust: t("No (must refer to live obj)", "Non-null"), csharp: t("Watch dangling refs", "Risk if outlived") },
      { label: t("`const T*`", "`const T*`"), c: t("Zero copy", "Zero copy"), rust: t("Yes (`nullptr` allowed)", "Nullable"), csharp: t("Must check null", "Optional pointer") },
    ],
    quiz: [
      { id: "cpp-s1-q1", question: t("`int x{3.9};` এবং `int y = 3.9;` — GCC/Clang-এ দুটোর পার্থক্য কী?", "How does `int x{3.9};` differ from `int y = 3.9;`?"), options: [t("`{3.9}` narrowing conversion এররে কম্পাইল ব্যর্থ করে; `= 3.9` চুপিসারে `3` বানিয়ে দেয়!", "Brace-init rejects narrowing at compile time; `=` silently truncates to `3`!"), t("দুটোই `4` রাউন্ড করে", "Both round to 4"), t("দুটোই রানটাইম ক্র্যাশ", "Both crash at runtime")], correctIndex: 0, explanation: t("ইউনিফর্ম `{}` ইনিশিয়ালাইজেশন নীরব ডেটা লস আটকায়।", "Always prefer `{}` initialization to catch narrowing conversions.") },
      { id: "cpp-s1-q2", question: t("হেডার ফাইলে (`.hpp`) `using namespace std;` লেখা বিপজ্জনক কেন?", "Why is `using namespace std;` inside a `.hpp` header banned in C++ Core Guidelines?"), options: [t("যে ফাইলই হেডারটি `#include` করবে তার পুরো গ্লোবাল নেমস্পেসে `std::*` ঢুকে নাম কলিশন (`count`, `data`, `distance`) ঘটাবে!", "It pollutes every including translation unit, triggering subtle name collisions!"), t("কম্পাইল স্পিড বাড়ে", "Speeds up build"), t("লিঙ্কার কাজ করে না", "Breaks linker")], correctIndex: 0, explanation: t("সবসময় `std::` প্রিফিক্স রাখো — কেবল `.cpp` ফাংশন স্কোপে প্রয়োজনে ছোট using।", "Never pollute global namespaces inside headers.") },
      { id: "cpp-s1-q3", question: t("C++-এ `std::string_view` দিয়ে কোনো লোকাল স্ট্রিং রিটার্ন করলে কী হয়?", "Returning a `std::string_view` pointing to a local `std::string` causes:"), options: [t("Dangling view — Undefined Behavior!", "Dangling view / Undefined Behavior!"), t("নিরাপদে কপি রিটার্ন হয়", "Safely copies bytes"), t("গার্বেজ কালেক্টর ধরে রাখে", "GC retains it")], correctIndex: 0, explanation: t("`string_view` মালিক নয় — স্ট্রিং মরতেই ভিউটি অকার্যকর হয়ে পড়ে!", "Return owning `std::string` from functions, never views to locals.") },
      { id: "cpp-s1-q4", question: t("একটি ফাংশনে বড় `std::vector<int>` কেবল **পড়ার** জন্য কোন প্যারামিটার সবচেয়ে নিরাপদ ও দ্রুত?", "Best parameter type to read a large `std::vector<int>` without copying?"), options: [t("`std::span<const int>` অথবা `const std::vector<int>&`", "`std::span<const int>` or `const std::vector<int>&`"), t("`std::vector<int>` (by value)", "By value"), t("`void*` raw pointer", "Raw `void*`")], correctIndex: 0, explanation: t("`std::span<const int>` এমনকি C-অ্যারে ও `std::array`-ও একই সাথে গ্রহণ করে!", "`std::span<const T>` unifies contiguous read views cleanly.") },
      { id: "cpp-s1-q5", question: t("নতুন C++ প্রজেক্টে `auto` ও `nullptr` ব্যবহার করার আসল সুবিধা কী?", "Why prefer `nullptr` over legacy `NULL` or `0`?"), options: [t("`nullptr`-এর নিজস্ব টাইপ (`std::nullptr_t`) আছে — ফাংশন ওভারলোড অস্পষ্টতা দূর হয়!", "`nullptr` is strongly typed, preventing overload confusion with `int`!"), t("মেমরি ১০× কম লাগে", "10x less RAM"), t("শুধু সুন্দর দেখায়", "Cosmetic only")], correctIndex: 0, explanation: t("`foo(0)` ভুল করে `foo(int)` কল করতে পারে; `foo(nullptr)` সবসময় `foo(T*)` কল করে।", "`nullptr` resolves pointer overloads unambiguously.") },
    ],
    furtherReading: [REF_LEARNCPP, REF_CORE_GUIDE, REF_ROADMAP_CPP, REF_CPP23],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট: আধুনিক C++23 মূল শব্দ", "Pre-Flight Terms"), intro: t("৩টি ধারণা:", "Core ideas:"), terms: [{ term: "Reference (`T&`)", meaning: t("বিদ্যমান ভ্যারিয়েবলের অ-শূন্য বিকল্প নাম (alias)।", "Non-null alias bound at initialization.") }, { term: "Non-Owning View", meaning: t("`string_view` / `span` — ডেটার মালিক নয়, কেবল ঠিকানা+দৈর্ঘ্য ধরে।", "Lightweight `{ptr, size}` handle without ownership.") }, { term: "Narrowing Conversion", meaning: t("বড় টাইপ থেকে ছোট টাইপে তথ্য হারানো (যেমন `double → int`)।", "Silent loss of precision or range on conversion.") }] },
      naiveExample: { heading: t("ভুল: হেডারে `using namespace std;` ও `const char*` + `len`", "Naive: Raw Pointers & Narrowing Init"), intro: t("পুরোনো স্টাইলে ভুল লেন্থ পাস করলেই বাফার ওভাররিড হয়।", "Manual `{ptr, size}` pairs and silent narrowing hide real bugs."), lang: "c", code: `// Bad C++98 style:\nusing namespace std;\nint x = 3.9; // silently 3!\nvoid print_buf(const char* p, int n); // easy to pass wrong n!`, output: `Silent data truncation + out-of-bounds buffer reads!`, whyItFailed: [t("`std::span` / `std::string_view` এবং `{}` ব্যবহার করো।", "Adopt `std::span` and `{}` initialization.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: Minimal CMakeLists.txt", "Step 1: Clean CMake 23 Config"), explain: t("৩ লাইনেই আধুনিক ওয়ার্নিং ও C++23 সেটআপ করো।", "Lock C++23 and warnings explicitly inside `CMakeLists.txt`."), lang: "c", code: `// set(CMAKE_CXX_STANDARD 23)\n// set(CMAKE_CXX_STANDARD_REQUIRED ON)\n// add_compile_options(-Wall -Wextra -Wpedantic -Werror)`, output: `Reproducible strict builds with Ninja + CMake`, breakdown: [t("রোগের শুরুতেই ওয়ার্নিংকে এরর বানানো (`-Werror`) প্রোডাকশন স্ট্যান্ডার্ড।", "Treat warnings as errors from commit #1.")] }],
      traps: [
        { title: t("Trap 1: Dangling `std::string_view`", "View Outliving Temporary String"), severity: "crash", lang: "c", incorrectCode: `std::string_view sv = std::string("hello") + " world"; // temp dies at ';'!`, errorOutput: `ASan: heap-use-after-free reading sv!`, correctCode: `std::string s = "hello world"; std::string_view sv = s;`, explanation: t("`+` দিয়ে তৈরি টেম্পোরারি স্ট্রিং সেমিকোলনেই ধ্বংস হয়!", "Keep the backing `std::string` alive longer than any view.") },
        { title: t("Trap 2: Returning Reference to Local", "Dangling Local Reference"), severity: "crash", lang: "c", incorrectCode: `const int& get_max() { int m = 99; return m; }`, errorOutput: `Undefined Behavior / garbage stack value under -O2!`, correctCode: `int get_max() { return 99; }`, explanation: t("লোকাল ভ্যারিয়েবল রিটার্ন সবসময় **by value** করো।", "Return locals by value — RVO/move makes it free.") },
        { title: t("Trap 3: `NULL` Overload Ambiguity", "Legacy `0`/`NULL` Picking `int`"), severity: "compile-error", lang: "c", incorrectCode: `void log(int); void log(const char*); log(NULL);`, errorOutput: `error: call to 'log' is ambiguous`, correctCode: `log(nullptr);`, explanation: t("সর্বদা `nullptr` ব্যবহার করো।", "Always use strongly typed `nullptr`.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Follow-Up Probes", "Mid → Staff+ Follow-Up Probes"), intro: t("আধুনিক C++ ইন্টারভিউয়ে প্রথম রাউন্ডেই এই প্রশ্নগুলো আসে:", "Expect these probes immediately:"), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** Pointer বনাম Reference-এর ৩টি পার্থক্য? **Senior:** `std::string_view` ফাংশন প্যারামিটারে নিরাপদ হলেও ক্লাস মেম্বার বা রিটার্ন টাইপে বিপজ্জনক কেন? **Staff+:** বড় রিপোতে `#include` হেডার বিস্ফোরণ থেকে `Ninja` + `ccache` + `PCH` / `C++20 Modules` বিল্ড সময় কীভাবে ১০× কমায়?", "**Staff+:** Diagnosing include-graph bloat and accelerating massive C++ builds.") }], checklist: [t("CMake-এ `-Wall -Wextra -Werror` সক্রিয়।", "Strict warnings enabled."), t("কোনো টেম্পোরারি অবজেক্টে `string_view` ধরে রাখিনি।", "No dangling views to temporaries.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Zero-Copy Word Counter", "Mini Challenge: `string_view` Tokenizer"), prompt: t("একটি লাইনে `std::string_view` ব্যবহার করে কোনো নতুন হিপ স্ট্রিং না বানিয়ে স্পেস-সেপারেটেড শব্দের সংখ্যা গোনো।", "Count whitespace-separated tokens over `std::string_view` with zero heap allocations."), hint: t("`find(' ')` ও `remove_prefix()` ব্যবহার করো।", "Slice forward using `find` and `substr`."), lang: "c", sampleSolution: `// See Micro-Build: mb-cpp-span-parser`, variationTwists: [{ title: t("Return Views", "Emit Token Spans"), prompt: t("সোর্স স্ট্রিং জীবিত রেখে প্রতিটি শব্দের `std::vector<std::string_view>` রিটার্ন করো।", "Return views anchored to the caller's live buffer.") }, { title: t("Verify ASan", "Compile With ASan"), prompt: t("`-fsanitize=address,undefined` দিয়ে কম্পাইল করে টেম্পোরারি স্ট্রিং বাগ টেস্ট করো।", "Run under ASan/UBSan to catch dangling views live.") }] },
      nextBridge: { text: t("এবার যাও C++-এর সবচেয়ে বড় সুপারপাওয়ারে: RAII, Constructors/Destructors ও Rule of Zero/Five!", "Next: RAII deterministic lifetimes and the Rule of Zero / Five."), nextSlug: "cpp-raii-rule-of-zero-five", nextTitle: t("RAII & Rule of Zero/Five", "RAII & Rule of Zero/Five") },
    },
  },

  // 2. L2: RAII & Rule of Zero / Five
  {
    slug: "cpp-raii-rule-of-zero-five",
    stageId: 1,
    order: 701,
    codeMode: "tri-lang",
    title: t("RAII ও Rule of Zero / Three / Five (Resource Safety)", "RAII & The Rule of Zero / Three / Five"),
    shortTitle: t("RAII & Rule of Five", "RAII & Rule of Five"),
    summary: t("কেন আধুনিক C++-এ `delete` বা `close()` হাতে লিখতে হয় না? **RAII**, **Rule of Zero**, ও কাস্টম রিসোর্সের জন্য **Copy-and-Swap / Self-Assignment Safe Rule of Five** শেখো।", "Stop leaking memory, sockets, and locks. Master deterministic RAII destructors, the Rule of Zero, and exception-safe Rule of Five with copy-and-swap."),
    readMinutes: 23,
    difficulty: "Intermediate",
    prerequisites: ["cpp-setup-cmake-types-references", "stack-vs-heap"],
    whyItMatters: t("এক্সেপশন থ্রো বা আর্লি `return` হলে ম্যানুয়াল `delete`/`fclose`/`unlock` স্কিপ হয়ে যায় → **মেমরি লিক, fd লিক ও ডেডলক!** RAII-তে স্কোপ শেষ হলেই কম্পাইলার নিজেই ক্লিনআপ কল করে — ১০০% ডেটারমিনিস্টিক!", "Manual cleanup fails on every early return or thrown exception. RAII ties every heap block, file handle, and mutex lock directly to object scope."),
    mentalModel: {
      heading: t("রিসোর্স = অবজেক্ট লাইফটাইম (Scope Exit = Guaranteed Cleanup)", "Acquire in Constructor, Release in Destructor"),
      paragraphs: [
        t("**Rule of Zero (প্রথম পছন্দ!):** তোমার ক্লাসে কাঁচা রিসোর্স (`new`/`FILE*`) না রেখে `std::string`, `std::vector`, `std::unique_ptr` রাখো — তাহলে কোনো কাস্টম Destructor/Copy/Move লিখতেই হবে না!", "**Rule of Zero:** Compose classes from RAII members (`std::vector`, `std::unique_ptr`, `std::string`) and let the compiler generate all 5 special members cleanly."),
        t("**Rule of Five (লো-লেভেল র‍্যাপার হলে):** যদি নিজেই কাস্টম Destructor লেখো, তবে অবশ্যই (1) Destructor, (2) Copy Ctor, (3) Copy Assign, (4) Move Ctor (`noexcept`), (5) Move Assign (`noexcept`) — **পাঁচটিই** ডিফাইন বা `= delete` করো!", "**Rule of Five:** Managing a raw resource directly requires defining (or `= delete`-ing) all 5 special members — forgetting copy triggers silent **double-free**!"),
        t("**Copy-and-Swap + Self-Assignment:** Copy Assignment-এ `if (this == &other)` অথবা **Copy-and-Swap** ইডিওম দিলে এক্সেপশন থ্রো হলেও পুরনো অবজেক্ট নিরাপদ থাকে (Strong Exception Guarantee)।", "**Exception Safety:** Copy-and-swap makes self-assignment safe and guarantees strong exception safety automatically."),
      ],
      analogy: t("হোটেল রুমে চাবি কার্ড (Constructor) পাও — বের হয়ে দরজা টানলেই (Scope Exit) লাইট, AC ও দরজা নিজেই লক/বন্ধ হয়ে যায় (Destructor)! ভুলে যাওয়ার সুযোগ নেই।", "RAII works like a hotel key-slot: pulling the card out as you leave guarantees the lights turn off even if you rush out."),
    },
    predictPuzzle: {
      prompt: t("একটি ক্লাসে কাঁচা `int* data` আছে এবং ডেভেলপার শুধু **Destructor (`~Buf() { delete[] data; }`)** লিখেছে — কোনো Copy Constructor লেখেনি। `Buf b = a;` লিখলে স্কোপ শেষে কী ঘটবে?", "A class owns raw `int* data` and defines `~Buf() { delete[] data; }` with NO copy constructor. What happens after `Buf b = a;` exits scope?"),
      answer: t("**Double-Free Crash (Undefined Behavior)!** ডিফল্ট শ্যালো-কপির কারণে `a.data` ও `b.data` একই হিপ অ্যাড্রেস ধরে রাখে। স্কোপ শেষে `b` আগে `delete[]` করে, তারপর `a` একই অ্যাড্রেস দ্বিতীয়বার `delete[]` করে!", "**Instant Double-Free UB!** Implicit shallow copy shares `data` across `a` and `b`, freeing the exact same allocation twice at scope exit!"),
    },
    visualizerId: "stack-heap",
    visualizerIntro: t("স্ট্যাক অবজেক্টের ডেস্ট্রাকশন কীভাবে হিপ বাফারকে নির্ভুলভাবে মুক্ত করে দেখো।", "Visualize deterministic stack unwinding releasing owned heap buffers."),
    codeExample: {
      title: t("Rule of Five RAII Buffer (Self-Safe & noexcept Move) — C++23 vs Rust / C#", "Rule of Five Buffer (vs Rust Drop / C# IDisposable)"),
      description: t("ডাবল-ফ্রি ও মেমরি লিকমুক্ত RAII বাফার।", "Safe custom buffer adhering to the Rule of Five."),
      c: {
        code: `// Modern C++23 RAII Buffer (Rule of Five)
#include <algorithm>
#include <cstddef>
#include <iostream>
#include <utility>

class Buffer {
    std::size_t n_{0};
    int* data_{nullptr};
public:
    explicit Buffer(std::size_t n) : n_(n), data_(n ? new int[n]{} : nullptr) {}
    ~Buffer() { delete[] data_; }
    Buffer(const Buffer& o) : n_(o.n_), data_(o.n_ ? new int[o.n_] : nullptr) {
        std::copy_n(o.data_, o.n_, data_);
    }
    Buffer& operator=(Buffer o) noexcept { // copy-and-swap!
        std::swap(n_, o.n_); std::swap(data_, o.data_); return *this;
    }
    Buffer(Buffer&& o) noexcept : n_(std::exchange(o.n_, 0)), data_(std::exchange(o.data_, nullptr)) {}
    std::size_t size() const noexcept { return n_; }
};

int main() {
    Buffer a(4);
    Buffer b = a;              // deep copy (no double-free!)
    Buffer c = std::move(a);   // O(1) move (a is empty & safe to destroy!)
    std::cout << "b=" << b.size() << " c=" << c.size() << " a=" << a.size() << "\\n";
}`,
        note: t("ক্লাসে `operator=(Buffer o)` (pass by value + swap) লিখলে self-assignment ও exception safety দুটোই ফ্রি!", "Pass-by-value copy-and-swap handles both copy and move assignment cleanly."),
        runCmd: "g++ -std=c++23 -O2 -Wall -Wextra -Werror -fsanitize=address raii.cpp -o raii && ./raii",
      },
      rust: {
        code: `// Rust enforces move-only ownership & automatic Drop automatically!
struct Buffer { data: Vec<i32> }
fn main() {
    let a = Buffer { data: vec![0; 4] };
    let b = Buffer { data: a.data.clone() }; // explicit deep copy!
    let c = a; // move (compiler FORBIDS using 'a' again!)
    println!("b={} c={}", b.data.len(), c.data.len());
}`,
        note: t("Rust-এ Rule of Five মুখস্থ করতে হয় না — move ডিফল্ট ও `Clone` স্পষ্ট!", "Rust eliminates accidental shallow copies at compile time."),
        runCmd: "rustc raii.rs && ./raii",
      },
      csharp: {
        code: `// C# GC handles RAM; unmanaged resources use 'using' + IDisposable!
using var ms = new System.IO.MemoryStream(new byte[4]);
Console.WriteLine($"len={ms.Length}");`,
        note: t("C#-এ মেমরি GC সামলায়, ফাইল/সকেট হ্যান্ডেলের জন্য `using` (RAII-এর সমতুল্য)।", "C# uses `using` / `IDisposable` strictly for non-memory OS resources."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("Rule of Zero প্রথম", "Prefer Rule of Zero"), detail: t("`std::vector` / `unique_ptr` ব্যবহার করলে নিজের হাতে `delete[]` লিখতেই হয় না।", "Compose RAII primitives; avoid raw owning pointers.") },
      { title: t("Move Ctor-এ `noexcept`!", "Always Mark Move `noexcept`"), detail: t("`noexcept` না দিলে `std::vector` রিলোকেট করার সময় **মুভ না করে কপি** করবে!", "Missing `noexcept` forces `std::vector` to fall back to expensive copies!") },
      { title: t("`std::exchange` দিয়ে ক্লিন মুভ", "Leave Moved-From Valid"), detail: t("মুভড-ফ্রম সোর্স পয়েন্টারকে `nullptr` করে দাও যাতে ডেস্ট্রাক্টর নিরাপদে চলে।", "Null out moved-from raw handles cleanly.") },
    ],
    tradeoffColumns: ["Rule", "When to Use", "Biggest Risk"],
    tradeoffs: [
      { label: t("Rule of Zero", "Rule of Zero"), c: t("95% of application classes", "95% of classes"), rust: t("Zero boilerplate", "Cleanest"), csharp: t("None — default goal", "Preferred") },
      { label: t("Rule of Five", "Rule of Five"), c: t("Custom owning low-level wrappers", "Custom RAII handles"), rust: t("Full control over ABI/mem", "Exact control"), csharp: t("Double-free/leak if 1 omitted", "Easy to get subtle bugs") },
    ],
    quiz: [
      { id: "cpp-r5-q1", question: t("`~MyClass()` লিখলে কিন্তু Copy Constructor না লিখলে `MyClass b = a;` কী বাগ তৈরি করে?", "Defining a custom destructor for a raw pointer without defining/deleting copy causes:"), options: [t("Double-Free (একই মেমরি দুবার `delete`!)", "Double-free UB at scope exit"), t("অটোমেটিক ডিপ কপি", "Auto deep copy"), t("কম্পাইল হয় না", "Always fails to compile")], correctIndex: 0, explanation: t("এটাই Rule of Three/Five-এর মূল কারণ: কাস্টম ডেস্ট্রাক্টর মানেই ডিফল্ট কপি বিপজ্জনক।", "Always define or `= delete` copy operations when owning raw resources.") },
      { id: "cpp-r5-q2", question: t("কেন Move Constructor-কে **`noexcept`** মার্ক করা এত জরুরি?", "Why must custom move constructors be marked `noexcept`?"), options: [t("`std::vector` রিসাইজের সময় `noexcept` না থাকলে স্ট্রং-এক্সেপশন সেফটির জন্য **মুভ না করে দামি কপি** করে!", "`std::vector` falls back to copying on reallocation unless move is `noexcept`!"), t("শুধু সুন্দর স্টাইল", "Style only"), t("না লিখলে কম্পাইল হয় না", "Required syntax")], correctIndex: 0, explanation: t("`std::move_if_noexcept` চেকের কারণে `noexcept` ছাড়া বড় কন্টেইনার ১০× ধীর হয়ে পড়ে।", "Non-`noexcept` moves quietly destroy container growth performance.") },
      { id: "cpp-r5-q3", question: t("ক্লাসে `std::unique_ptr<int>` মেম্বার রাখলে কোনটি ডিফল্টে `= delete` হয়ে যায়?", "Adding a `std::unique_ptr` member automatically disables which operation?"), options: [t("Copy Constructor ও Copy Assignment (কিন্তু Move ঠিক থাকে!)", "Copying (while remaining cleanly movable!)"), t("Destructor", "Destructor"), t("Move Constructor", "Move Constructor")], correctIndex: 0, explanation: t("এটাই Rule of Zero-র সৌন্দর্য: `unique_ptr` নিজেই সঠিক মুভ-অনলি মালিকানা নিশ্চিত করে।", "RAII members compose ownership rules automatically.") },
      { id: "cpp-r5-q4", question: t("Rule of Five-এ Move-Only ক্লাস (যেমন `Socket` হ্যান্ডেল) বানাতে কপি অপারেশনগুলোতে কী লিখবে?", "How do you express a move-only resource wrapper cleanly?"), options: [t("Copy Ctor ও Copy Assign `= delete;` করে দাও", "Mark copy constructor and copy assignment `= delete`"), t("ফাঁকা বডি `{}` দাও", "Leave empty body"), t("স্ট্যাটিক ভ্যারিয়েবল দাও", "Make static")], correctIndex: 0, explanation: t("`= delete` কম্পাইল-টাইমেই অবৈধ কপি আটকে স্পষ্ট এরর দেয়।", "Explicitly deleting copies enforces unique ownership statically.") },
      { id: "cpp-r5-q5", question: t("কনস্ট্রাক্টরের মাঝখানে এক্সেপশন থ্রো হলে কার ডেস্ট্রাক্টর কল হয়?", "If a constructor throws halfway through initializing member B after member A succeeded:"), options: [t("ইতিমধ্যে নির্মিত মেম্বার `A`-এর ডেস্ট্রাক্টর কল হয়, কিন্তু ক্লাসটির নিজের `~Class()` কল হয় না!", "Member `A`'s destructor runs, while `~Class()` itself does NOT run!"), t("কারো ডেস্ট্রাক্টর চলে না", "No destructors run"), t("`~Class()` দুবার চলে", "Runs twice")], correctIndex: 0, explanation: t("তাই প্রতি রিসোর্স আলাদা RAII মেম্বারে রাখলে আংশিক কনস্ট্রাকশনেও কোনো লিক হয় না!", "Wrapping each handle in its own RAII member guarantees leak-free unwinding.") },
    ],
    furtherReading: [REF_CORE_GUIDE, REF_LEARNCPP],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি শব্দ:", "Terms:"), terms: [{ term: "RAII", meaning: t("Resource Acquisition Is Initialization — স্কোপেই ক্লিনআপ।", "Tie resource lifetime strictly to object scope.") }, { term: "Rule of Zero", meaning: t("নিজের কোনো কাস্টম স্পেশাল মেম্বার না লেখা (RAII মেম্বার কম্পোজ করো)।", "Rely solely on standard owning members.") }, { term: "Copy-and-Swap", meaning: t("ভ্যালু কপি নিয়ে `noexcept swap` করে শক্তিশালী এক্সেপশন সেফটি অর্জন।", "Exception-safe assignment idiom.") }] },
      naiveExample: { heading: t("ভুল: Exception-এর কারণে `delete` স্কিপ!", "Naive: Early Return / Throw Leaking Memory"), intro: t("ফাংশনের মাঝে `if (err) return;` বা throw হলেই নিচের `delete` আর চলে না!", "Any thrown exception skips manual cleanup lines."), lang: "c", code: `int* buf = new int[1024];\nif (failed) return; // LEAK!\ndelete[] buf;`, output: `LeakSanitizer: detected memory leaks of 4096 bytes!`, whyItFailed: [t("`std::vector<int>` বা `std::unique_ptr<int[]>` দিয়ে বদলাও।", "Never own raw heap arrays manually.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: Safe Self-Assignment", "Step 1: Handle `a = a;`"), explain: t("`if (this == &o) return *this;` বা pass-by-value Copy-and-Swap!", "Guard against destroying your own buffer before copying from it."), lang: "c", code: `// Buffer& operator=(Buffer copy) noexcept { swap(*this, copy); return *this; }`, output: `Self-assignment and throwing new[] both safe`, breakdown: [t("এক্সেপশন ঘটলে `*this` একদম অক্ষত থাকে।", "Provides strong exception guarantee.")] }],
      traps: [
        { title: t("Trap 1: Destructor Throwing Exception", "Throwing Inside `~Class()`"), severity: "crash", lang: "c", incorrectCode: `~Conn() { if (flush_failed()) throw std::runtime_error("boom"); }`, errorOutput: `std::terminate() crashes the entire process during stack unwinding!`, correctCode: `~Conn() noexcept { try { flush(); } catch (...) { /* log */ } }`, explanation: t("ডেস্ট্রাক্টর ডিফল্টে `noexcept` — এক্সেপশন বেরোলেই `std::terminate` হয়!", "Never let exceptions escape destructors.") },
        { title: t("Trap 2: Missing `noexcept` on Move", "Silent O(n) Copy Inside `std::vector`"), severity: "perf", lang: "c", incorrectCode: `Buffer(Buffer&& o) { /* forgot noexcept! */ }`, errorOutput: `vector resize copies 1M elements instead of O(1) pointer move!`, correctCode: `Buffer(Buffer&& o) noexcept : ... {}`, explanation: t("সর্বদা Move Ctor/Assign-এ `noexcept` লেখো।", "Always qualify move operations `noexcept`.") },
        { title: t("Trap 3: `delete` vs `delete[]` Mismatch", "Array Allocated With `new[]` Freed With `delete`"), severity: "crash", lang: "c", incorrectCode: `int* p = new int[10]; delete p; // WRONG!`, errorOutput: `ASan: alloc-dealloc-mismatch (new[] vs delete)!`, correctCode: `std::vector<int> p(10); // zero manual delete!`, explanation: t("`new[]` এর সাথে `delete[]` না মেলালে UB — তাই `std::vector` ব্যবহার করো।", "Prefer `std::vector` over raw `new[]`.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("ইন্টারভিউয়ে RAII ও Exception Safety অত্যন্ত জনপ্রিয়:", "Key interview checks:"), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** Rule of Zero বনাম Five। **Senior:** `std::vector` রিসাইজের সময় `noexcept` মুভ না থাকলে কী ঘটে? **Staff+:** Basic, Strong ও Nothrow Exception Guarantee-র পার্থক্য এবং নো-এক্সেপশন (`-fno-exceptions`) গেম/এমবেডেড কোডবেসে RAII কীভাবে চলে?", "**Staff+:** Exception-safety guarantees and why RAII stays vital even under `-fno-exceptions`.") }], checklist: [t("র-পয়েন্টার `new`/`delete` এড়িয়ে RAII মেম্বার।", "Raw owning pointers replaced."), t("সব Move অপারেশন `noexcept`।", "Move ops marked `noexcept`.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: RAII Unique Buffer", "Mini Challenge: Rule-of-Five Wrapper"), prompt: t("`mb-cpp-raii-buffer` তৈরি করো এবং `a = a`, `std::move(a)`, ও `ASan` টেস্টে ০ লিক প্রমাণ করো।", "Build an owning buffer passing self-assignment and ASan leak checks."), hint: t("`std::exchange` দিয়ে move ctor ৩ লাইনে ক্লিন রাখো।", "Use `std::exchange` in move constructor."), lang: "c", sampleSolution: `// See Micro-Build: mb-cpp-raii-buffer`, variationTwists: [{ title: t("Move-Only Mode", "Delete Copy Ops"), prompt: t("কপি `= delete` করে দেখো `std::vector<Buf>` তবুও `emplace_back` দিয়ে কাজ করে!", "Prove move-only types work cleanly inside `std::vector`.") }, { title: t("Benchmark `noexcept`", "Drop `noexcept` & Measure"), prompt: t("`noexcept` সরিয়ে দেখো `vector` রিসাইজে কপি কাউন্ট কীভাবে ১০× বাড়ে।", "Log copies vs moves with and without `noexcept`.") }] },
      nextBridge: { text: t("এবার দেখো আধুনিক C++-এ হিপ মালিকানার মূল অস্ত্র: Smart Pointers (`unique_ptr`, `shared_ptr`, `weak_ptr`) ও Move Semantics!", "Next: Smart Pointers, breaking reference cycles with `weak_ptr`, and perfect forwarding."), nextSlug: "cpp-smart-pointers-move-semantics", nextTitle: t("Smart Pointers & Move", "Smart Pointers & Move") },
    },
  },

  // 3. L2: Smart Pointers & Move Semantics
  {
    slug: "cpp-smart-pointers-move-semantics",
    stageId: 1,
    order: 702,
    codeMode: "tri-lang",
    title: t("স্মার্ট পয়েন্টার ও Move Semantics (`unique_ptr`, `shared_ptr`, `std::move`)", "Smart Pointers & Move Semantics"),
    shortTitle: t("Smart Pointers & Move", "Smart Pointers & Move"),
    summary: t("`make_unique` ডিফল্ট, `shared_ptr` কন্ট্রোল-ব্লক কস্ট ও `weak_ptr` দিয়ে সাইকেল ব্রেক, আর **`std::move(constObj)` কীভাবে চুপিসারে কপি করে** তা গভীরভাবে শেখো।", "Use `std::unique_ptr` by default, break `shared_ptr` cycles with `weak_ptr`, and understand rvalue references, `std::move` traps, and perfect forwarding."),
    readMinutes: 24,
    difficulty: "Intermediate",
    prerequisites: ["cpp-raii-rule-of-zero-five"],
    whyItMatters: t("`std::move` কোনো মেমরি মুভ করে না — এটি শুধু একটি `cast`! আর `shared_ptr` সাইকেল হলে প্রোডাকশনে চুপিসারে GB-র পর GB মেমরি লিক হতে থাকে!", "Confusing `std::move` with actual movement or leaking cyclic `shared_ptr` graphs are among the top real-world C++ memory bugs."),
    mentalModel: {
      heading: t("Single Owner (`unique_ptr`) → Shared (`shared_ptr`) → Observer (`weak_ptr`)", "Clear Ownership Hierarchy"),
      paragraphs: [
        t("**`std::unique_ptr` (৯০% কেস!):** জিরো রানটাইম ওভারহেড (র-পয়েন্টারের সমান ৮ বাইট!)। কপি অসম্ভব, শুধু `std::move` হয়। সর্বদা **`std::make_unique<T>(...)`** ব্যবহার করো।", "**`std::unique_ptr`:** Default choice — zero overhead, exclusive ownership, move-only."),
        t("**`std::shared_ptr` ও `weak_ptr`:** ১৬ বাইট + অ্যাটমিক রেফ-কাউন্ট কন্ট্রোল ব্লক (থ্রেড-সেফ কাউন্টার = CPU খরচ!)। A↔B দুজনেই `shared_ptr` ধরে রাখলে কাউন্ট কখনো `0` হয় না — এক পাশে **`std::weak_ptr`** দাও!", "**`shared_ptr` & Cycles:** Atomic refcount updates cost CPU. Mutual `shared_ptr` edges leak forever — break cycles with `std::weak_ptr`."),
        t("**`std::move` = `static_cast<T&&>`:** `const std::string s = \"hi\"; auto x = std::move(s);` — `s` **`const`** হওয়ায় এটি মুভ না হয়ে **চুপিসারে COPY** হয়ে যাবে!", "**Move Semantics Reality:** `std::move` only casts to rvalue; applying it to a `const` object silently falls back to copying!"),
      ],
      analogy: t("একটি বইয়ের ১ জন মালিক (`unique_ptr`), লাইব্রেরির কার্ড শেয়ার (`shared_ptr`), আর শুধু লাইব্রেরির ক্যাটালগে নাম লেখা (`weak_ptr`) — বই ফেরত দিলেই ক্যাটালগ জানে বইটা আর নেই!", "A `weak_ptr` checks whether the book is still on the shelf via `.lock()` without stopping it from being discarded."),
    },
    predictPuzzle: {
      prompt: t("`const std::vector<int> a(1000000, 7); auto b = std::move(a);` — এই লাইনে `1,000,000` সংখ্যা কি O(1)-এ **মুভ** হবে নাকি **পুরোপুরি কপি** হবে?", "Does `const std::vector<int> a(1_000_000, 7); auto b = std::move(a);` perform an O(1) move or an O(n) copy?"),
      answer: t("**O(n) পুরোপুরি কপি হবে!** `std::move(a)` দেয় `const std::vector<int>&&`, যা Move Constructor (`vector&&`) এর সাথে মেলে না — তাই কম্পাইলার চুপিসারে Copy Constructor (`const vector&`) কল করে!", "**Full O(n) copy!** `std::move` on a `const` object yields `const T&&`, binding silently to the copy constructor instead of move!"),
    },
    visualizerId: "safety-compare",
    visualizerIntro: t("Manual/C++, Ownership/Rust ও GC/C# মেমোরি মডেলের সরাসরি তুলনা দেখো।", "Compare C++ smart-pointer ownership against Rust moves and C# GC."),
    codeExample: {
      title: t("`unique_ptr`, `weak_ptr` Cycle Break & `std::move` — C++23 vs Rust / C#", "Smart Pointers & Cycle Breaking — C++23 vs Rust / C#"),
      description: t("`weak_ptr::lock()` দিয়ে নিরাপদ অবজারভেশন ও zero-leak Ownership।", "Break reference cycles safely and transfer unique ownership."),
      c: {
        code: `#include <iostream>
#include <memory>

struct Node {
    int id;
    std::shared_ptr<Node> next;
    std::weak_ptr<Node> parent; // breaks cycle!
    explicit Node(int i) : id(i) {}
    ~Node() { std::cout << "destroyed " << id << "\\n"; }
};

int main() {
    auto p = std::make_shared<Node>(1);
    auto c = std::make_shared<Node>(2);
    p->next = c;
    c->parent = p; // non-owning weak_ptr prevents leak!
    if (auto locked = c->parent.lock()) std::cout << "parent=" << locked->id << "\\n";
    auto u = std::make_unique<int>(99);
    auto u2 = std::move(u);
    std::cout << "moved=" << *u2 << " u_null=" << (u == nullptr) << "\\n";
}`,
        note: t("প্রোগ্রাম শেষে দুটো `Node`-ই পরিষ্কারভাবে `destroyed` হবে — `weak_ptr` না দিলে ০টি!", "Both nodes destroy cleanly; swapping `parent` to `shared_ptr` leaks both."),
        runCmd: "g++ -std=c++23 -O2 -Wall -fsanitize=address sp.cpp -o sp && ./sp",
      },
      rust: {
        code: `use std::rc::{Rc, Weak};
use std::cell::RefCell;
struct Node { id: i32, next: RefCell<Option<Rc<Node>>>, parent: RefCell<Option<Weak<Node>>> }
impl Drop for Node { fn drop(&mut self) { println!("destroyed {}", self.id); } }
fn main() {
    let p = Rc::new(Node { id: 1, next: None.into(), parent: None.into() });
    let c = Rc::new(Node { id: 2, next: None.into(), parent: Some(Rc::downgrade(&p)).into() });
    *p.next.borrow_mut() = Some(Rc::clone(&c));
}`,
        note: t("Rust-এর `Arc`/`Rc` + `Weak` হুবহু C++-এর `shared_ptr` + `weak_ptr` ধারণাই!", "Exact conceptual match between Rust `Weak` and C++ `std::weak_ptr`."),
        runCmd: "rustc sp.rs && ./sp",
      },
      csharp: {
        code: `// C# GC collects cyclic object graphs automatically; WeakReference<T> avoids pinning caches.
var obj = new object();
var weak = new WeakReference<object>(obj);
Console.WriteLine($"alive={weak.TryGetTarget(out _)}");`,
        note: t("ট্রেসিং GC সাইকেল সামলায়, কিন্তু রেফারেন্স-কাউন্টিং (`C++`/`Rust`/`Swift`) সাইকেলে লিক করে।", "Ref-counting needs weak back-edges; tracing GC handles cycles."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("৯০% সময় `unique_ptr`", "Default to `unique_ptr`"), detail: t("জিরো ওভারহেড; শেয়ার্ড মালিকানা শুধুই যখন সত্যিই একাধিক মালিক আছে।", "Only pay atomic `shared_ptr` refcount cost when ownership is truly shared.") },
      { title: t("`std::move(const)` = কপি!", "Never `std::move` a `const`"), detail: t("রিটার্ন ভ্যালু লোকালে `return std::move(x);` লিখলে উল্টো **NRVO বন্ধ** হয়ে যায়!", "Never wrap local return variables in `std::move` — it defeats NRVO!") },
      { title: t("Raw `.get()` দিয়ে নতুন Smart Ptr নয়", "Never Double-Wrap `.get()`"), detail: t("একই র-পয়েন্টারে দুটি `shared_ptr` বানালেই নিশ্চিত double-free!", "Use `enable_shared_from_this` if self-sharing is needed.") },
    ],
    tradeoffColumns: ["Pointer", "Size / Cost", "Ownership"],
    tradeoffs: [
      { label: t("`unique_ptr<T>`", "`unique_ptr`"), c: t("1 ptr (8B), zero overhead", "8B, zero cost"), rust: t("Exclusive, move-only", "Single owner"), csharp: t("Default choice", "Best default") },
      { label: t("`shared_ptr<T>`", "`shared_ptr`"), c: t("2 ptrs (16B) + atomic refcount", "16B + atomic"), rust: t("Shared, cycle risk!", "Needs `weak_ptr`"), csharp: t("Use sparingly", "Hot-path overhead") },
      { label: t("`weak_ptr<T>`", "`weak_ptr`"), c: t("2 ptrs, non-owning", "Non-owning"), rust: t("Must `.lock()` before use", "Safe observer"), csharp: t("Breaks cycles", "Kills leaks") },
    ],
    quiz: [
      { id: "cpp-sp-q1", question: t("`return std::move(localVec);` লিখলে আধুনিক C++-এ কী ক্ষতি হয়?", "What happens when you write `return std::move(localVec);` instead of `return localVec;`?"), options: [t("NRVO (Named Return Value Optimization) বন্ধ হয়ে গিয়ে অপ্রয়োজনীয় মুভ হয়!", "Defeats NRVO copy elision!"), t("সবচেয়ে দ্রুত হয়", "Always faster"), t("কম্পাইল হয় না", "Syntax error")], correctIndex: 0, explanation: t("সর্বদা সরাসরি `return localVec;` লেখো — কম্পাইলার নিজেই NRVO/move বেছে নেয়।", "Trust copy elision; never `std::move` a plain returned local.") },
      { id: "cpp-sp-q2", question: t("`const std::string s = \"abc\"; sink(std::move(s));` — এখানে কী ঘটে?", "Calling `std::move(s)` on a `const std::string` triggers:"), options: [t("চুপিসারে **Copy** হয় (কারণ `const T&&` মুভ কনস্ট্রাক্টরে বাইন্ড হয় না)!", "Silent copy — `const T&&` cannot bind to non-const rvalue move!"), t("O(1) মুভ হয়", "O(1) move"), t("UB হয়", "UB")], correctIndex: 0, explanation: t("`const` অবজেক্ট মিউটেট/রিসোর্স-চুরির জন্য অনুমোদিত নয়।", "Remove `const` if you genuinely intend to move from an object.") },
      { id: "cpp-sp-q3", question: t("দুটো `Node` পরস্পরকে `std::shared_ptr` দিয়ে ধরে রাখলে `main()` শেষ হলে কী হয়?", "Two nodes holding mutual `std::shared_ptr` references cause:"), options: [t("Memory Leak (উভয়ের refcount `1` হয়ে থাকে, ডেস্ট্রাক্টর কখনো চলে না!)", "Permanent memory leak (refcounts stay at 1 forever)"), t("অটো GC ক্লিন করে", "Auto GC clears it"), t("ডাবল ফ্রি", "Double free")], correctIndex: 0, explanation: t("একটি ব্যাক-রেফারেন্সকে `std::weak_ptr` করে সাইকেল ভাঙো।", "Break ownership cycles with `std::weak_ptr`.") },
      { id: "cpp-sp-q4", question: t("`std::shared_ptr<int> a(raw); std::shared_ptr<int> b(raw);` — এখানে কী বাগ?", "Constructing two independent `std::shared_ptr`s from the same raw pointer causes:"), options: [t("দুটি আলাদা কন্ট্রোল ব্লক → নিশ্চিত **Double-Free**!", "Two separate control blocks → guaranteed double-free!"), t("একই কন্ট্রোল ব্লক শেয়ার হয়", "Shares control block"), t("মেমরি সাশ্রয় হয়", "Saves RAM")], correctIndex: 0, explanation: t("সর্বদা `std::make_shared` দিয়ে বানিয়ে `shared_ptr` কপি করো, র-পয়েন্টার থেকে পুনরায় নয়।", "Never wrap the same raw pointer twice.") },
      { id: "cpp-sp-q5", question: t("`std::make_shared<T>(...)` কেন `std::shared_ptr<T>(new T(...))`-এর চেয়ে ভালো?", "Why prefer `std::make_shared<T>` over `std::shared_ptr<T>(new T)`?"), options: [t("১টি একক হিপ অ্যালোকেশনেই অবজেক্ট ও কন্ট্রোল ব্লক রাখে (দ্রুত, ভালো ক্যাশ, এক্সেপশন-সেফ!)", "Single heap allocation combining object & control block + exception safety!"), t("সাইকেল অটো-ভাঙে", "Breaks cycles"), t("`weak_ptr` নিষিদ্ধ করে", "Disables weak_ptr")], correctIndex: 0, explanation: t("একক অ্যালোকেশন মেমরি ফ্র্যাগমেন্টেশন ও `new` এক্সেপশন লিক কমায়।", "Single allocation boosts cache locality and safety.") },
    ],
    furtherReading: [REF_CORE_GUIDE, REF_LEARNCPP],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি শব্দ:", "Terms:"), terms: [{ term: "Rvalue (`T&&`)", meaning: t("অস্থায়ী/এক্সপায়ারিং ভ্যালু যা থেকে রিসোর্স নিরাপদে নেওয়া যায়।", "Expiring value whose resources can be safely pilfered.") }, { term: "Control Block", meaning: t("`shared_ptr`-এর strong/weak count ও deleter রাখা হিপ মেটাডেটা।", "Heap metadata holding atomic refcounts for `shared_ptr`.") }, { term: "NRVO", meaning: t("ফাংশন থেকে লোকাল অবজেক্ট কপি/মুভ ছাড়াই সরাসরি কলারের মেমরিতে বানানো।", "Compiler elides return copy/move directly into caller storage.") }] },
      naiveExample: { heading: t("ভুল: র-পয়েন্টার দুবার `shared_ptr`-এ র‍্যাপ!", "Naive: Double-Wrapping Raw Pointer"), intro: t("দুইটি কন্ট্রোল ব্লক একই মেমরি দুবার মুক্ত করে।", "Separate refcounts destroy the object twice."), lang: "c", code: `auto* raw = new int(5);\nstd::shared_ptr<int> p1(raw);\nstd::shared_ptr<int> p2(raw); // TWO control blocks -> DOUBLE FREE!`, output: `ASan: attempting double-free on address 0x...`, whyItFailed: [t("`auto p1 = std::make_shared<int>(5); auto p2 = p1;` ব্যবহার করো।", "Copy smart pointers, never re-wrap raw pointers.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: Safe `weak_ptr::lock()`", "Step 1: Never Dereference Without Locking"), explain: t("`expired()` চেক করে পরে ব্যবহার করলে **TOCTOU রেস** হয় — সরাসরি `if (auto s = wp.lock())` নাও!", "`lock()` atomically promotes weak → strong snapshot safely."), lang: "c", code: `if (auto s = wp.lock()) { use(*s); } // thread-safe atomic promote!`, output: `Zero dangling race even across threads`, breakdown: [t("মাল্টি-থ্রেড কোডে `expired()` চেক করা অ-পারমাণবিক বাগ।", "Always use `.lock()` rather than checking `.expired()`.")] }],
      traps: [
        { title: t("Trap 1: `std::move` on `const`", "Silent Copy From `const`"), severity: "perf", lang: "c", incorrectCode: `const std::string s = "huge...";\nvec.push_back(std::move(s)); // silently copies!`, errorOutput: `Hidden O(n) allocation in hot path!`, correctCode: `std::string s = "huge..."; vec.push_back(std::move(s));`, explanation: t("`const` থাকলে মুভ কনস্ট্রাক্টর ম্যাচ করে না।", "Drop `const` to enable true move transfer.") },
        { title: t("Trap 2: Mutual `shared_ptr` Cycle", "Parent-Child Leak"), severity: "crash", lang: "c", incorrectCode: `parent->child = child; child->parent = parent; // both shared_ptr!`, errorOutput: `LSan: permanent cyclic leak under ASan!`, correctCode: `std::weak_ptr<Node> parent;`, explanation: t("নন-ওনিং লিংকে `weak_ptr` বাধ্যতামূলক।", "Use `weak_ptr` for parent/observer links.") },
        { title: t("Trap 3: `return std::move(local)`", "Defeating NRVO"), severity: "perf", lang: "c", incorrectCode: `std::vector<int> make() { std::vector<int> v{1,2}; return std::move(v); }`, errorOutput: `Compiler warning -Wpessimizing-move!`, correctCode: `return v;`, explanation: t("লোকাল রিটার্নে `std::move` কখনো লিখবে না।", "Let compiler apply NRVO automatically.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("স্মার্ট পয়েন্টার ও Perfect Forwarding ইন্টারভিউয়ের মূল ভিত্তি:", "Classic C++ interview probes:"), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** `unique_ptr` vs `shared_ptr`। **Senior:** `make_shared`-এ বিশাল `T` থাকলে একটি `weak_ptr` বেঁচে থাকার কারণে `T`-এর মেমরি ফ্রি হয় না কেন? (Control block একসাথে allocated!) **Staff+:** Universal reference (`T&&` template) ও `std::forward<T>(x)` দিয়ে কীভাবে Perfect Forwarding কাজ করে?", "**Senior:** `make_shared` keeps the combined memory block allocated while any `weak_ptr` lives! **Staff+:** Reference collapsing rules in `std::forward<T>`.") }], checklist: [t("ডিফল্ট `unique_ptr`, সাইকেলে `weak_ptr`।", "Ownership hierarchy verified."), t("রিটার্নে `std::move` নেই।", "No pessimizing moves.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Doubly Linked List With `weak_ptr`", "Mini Challenge: Leak-Free Parent Links"), prompt: t("একটি `TreeNode` বানাও যেখানে `children` হলো `unique_ptr`/`shared_ptr` এবং `parent` হলো র-অবজারভার/`weak_ptr`। ASan দিয়ে ০ লিক প্রমাণ করো।", "Build a parent-child graph with zero cyclic leaks verified under ASan/LSan."), hint: t("ডেস্ট্রাক্টরে `id` প্রিন্ট করে নিশ্চিত করো সবগুলো ধ্বংস হয়েছে।", "Print node IDs in `~Node()` to verify complete cleanup."), lang: "c", sampleSolution: `// Run with g++ -std=c++23 -fsanitize=address,leak`, variationTwists: [{ title: t("Custom Deleter", "Wrap `FILE*` in `unique_ptr`"), prompt: t("`unique_ptr<FILE, decltype(&fclose)>` দিয়ে শূন্য লিকে ফাইল ওপেন/ক্লোজ করো।", "Attach custom C deleter to `std::unique_ptr`.") }, { title: t("`std::forward` Check", "Write `my_make_unique`"), prompt: t("ভ্যারিয়েডিক টেমপ্লেট `Args&&...` দিয়ে নিজের `my_make_unique<T>` লেখো।", "Forward constructor args perfectly.") }] },
      nextBridge: { text: t("এবার যাও STL কন্টেইনার, `std::vector` ইনভ্যালিডেশন ফাঁদ এবং C++20 `std::span`-এ!", "Next: STL containers, `std::vector` invalidation bugs, and C++20 `std::span` / `string_view`."), nextSlug: "cpp-stl-vector-span-string-view", nextTitle: t("STL, Span & StringView", "STL, Span & StringView") },
    },
  },

  // 4. L3: STL, Vector Invalidation, std::span & std::string_view
  {
    slug: "cpp-stl-vector-span-string-view",
    stageId: 1,
    order: 703,
    codeMode: "tri-lang",
    title: t("STL কন্টেইনার, `std::vector` Invalidation, `std::span` ও `string_view`", "STL Containers, Vector Invalidation, `std::span` & `string_view`"),
    shortTitle: t("STL, Span & StringView", "STL, Span & StringView"),
    summary: t("কেন `std::vector` ৯০% ক্ষেত্রে সেরা, `push_back` করলে রেফারেন্স/ইটারেটর কেন **dangling** হয়ে যায়, `emplace_back` বনাম `push_back`, এবং C++20 `std::span` শেখো।", "Master contiguous STL performance, `std::vector` iterator/reference invalidation traps, `unordered_map` rehashing, and safe C++20 `std::span` / `string_view` APIs."),
    readMinutes: 22,
    difficulty: "Intermediate",
    prerequisites: ["cpp-smart-pointers-move-semantics"],
    whyItMatters: t("প্রোডাকশনে C++-এর সবচেয়ে পরিচিত ইউজ-আফটার-ফ্রি বাগ হলো `auto& first = v[0]; v.push_back(x);`! আর `std::list` ব্যবহার করে ক্যাশ-মিস খাওয়া জুনিয়রদের ক্লাসিক ভুল।", "`std::vector` reallocation invalidates every pointer, reference, and iterator into it — the exact bug Rust's borrow checker was built to stop."),
    mentalModel: {
      heading: t("ডিফল্ট কন্টেইনার = `std::vector` (ক্যাশ-ফ্রেন্ডলি!)", "Contiguous Wins on Modern CPUs"),
      paragraphs: [
        t("**`vector` > `list`:** আধুনিক CPU ক্যাশ প্রিফেচিংয়ের কারণে মাঝখানে ইনসার্ট/ডিলিটেও ছোট-মাঝারি সাইজে `std::vector` প্রায়ই `std::list`-কে ১০× হারায়!", "**Cache Locality:** Even mid-array scans/shifts on contiguous `std::vector` routinely beat pointer-chased `std::list` by an order of magnitude."),
        t("**Invalidation Rule:** `push_back()` ক্যাপাসিটি পূর্ণ করলে নতুন হিপ বাফার নিয়ে পুরনোটি ফ্রি করে → **আগের সব `iterator`, `T*`, `T&` তাৎক্ষণিক dangling!** সমাধান: আগেই **`v.reserve(n)`** করো বা ইনডেক্স রাখো!", "**Invalidation Trap:** Never hold references/iterators across `push_back` unless `reserve()` guarantees no reallocation."),
        t("**`std::map` vs `std::unordered_map`:** `map` (Red-Black Tree) = অর্ডারড `O(log n)`; `unordered_map` = গড়ে `O(1)` কিন্তু `rehash`-এ ইটারেটর ইনভ্যালিডেট হয় (তবে রেফারেন্স ভ্যালিড থাকে!)। আর C++23-তে আসছে `std::flat_map`!", "**Maps:** `std::unordered_map` gives average `O(1)` lookup; `std::map` guarantees `O(log n)` ordered traversal. C++23 adds cache-friendly `std::flat_map`."),
      ],
      analogy: t("একটি ফ্ল্যাটের সব রুম ঠিকানা দিয়ে বন্ধুকে দিয়েছিলে (`&v[0]`), পরে পরিবার বড় হওয়ায় বাড়ি বদলে নতুন বাসায় চলে গেলে (`push_back` reallocate) — বন্ধুর কাগজের ঠিকানাটি এখন অচেনা লোকের বাসা!", "Holding `&v[0]` across a reallocation is mailing a friend your old apartment key after moving to a new building."),
    },
    predictPuzzle: {
      prompt: t("`std::vector<int> v{1, 2, 3}; int& first = v[0]; v.push_back(4); std::cout << first;` — যদি `v.capacity()` আগে `3` থাকে তবে কী ঘটবে?", "Given `v{1,2,3}` with `capacity() == 3`, what happens after `int& first = v[0]; v.push_back(4); cout << first;`?"),
      answer: t("**Heap-Use-After-Free (Undefined Behavior)!** ক্যাপাসিটি ৩ পূর্ণ থাকায় `push_back(4)` নতুন ৬-স্লট বাফার নিয়ে পুরনো ৩-স্লট বাফার `free` করে দিয়েছে — `first` এখন মৃত মেমোরিতে নির্দেশ করছে!", "**Heap-Use-After-Free UB!** Reallocation freed the old buffer right underneath `first`! Always call `v.reserve(n)` or store integer index `0` instead."),
    },
    visualizerId: "safety-compare",
    visualizerIntro: t("দেখো C++ `std::vector` যে ইউজ-আফটার-ফ্রি বাগটি রানটাইমে ঘটায়, Rust কীভাবে কম্পাইল-টাইমেই আটকায়।", "Contrast C++ runtime invalidation against Rust compile-time borrow checks."),
    codeExample: {
      title: t("Safe `reserve()` + C++20 `std::span` (vs Rust `&[T]` / C# `Span<T>`) — C++23 vs Rust / C#", "Safe `std::span` & Vector Growth — C++23 vs Rust / C#"),
      description: t("ইনভ্যালিডেশনমুক্ত ইনডেক্স অ্যাক্সেস ও জিরো-কপি ভিউ।", "Reserve capacity and pass contiguous slices safely via `std::span`."),
      c: {
        code: `#include <iostream>
#include <span>
#include <vector>

long sum_all(std::span<const int> view) { // works on vector, array, raw C array!
    long s = 0;
    for (int x : view) s += x;
    return s;
}

int main() {
    std::vector<int> v{1, 2, 3};
    v.reserve(16); // guarantees no realloc up to 16 elements!
    int& first = v[0];
    v.push_back(4);
    std::cout << "first=" << first << " sum=" << sum_all(v) << "\\n";
}`,
        note: t("কোনো অবস্থাতেই `reserve()` ছাড়া লুপের ভেতরে `v[0]`-এর রেফারেন্স ধরে `push_back` করবে না!", "Never retain references across growing `push_back` loops without reserving."),
        runCmd: "g++ -std=c++23 -O2 -Wall -fsanitize=address vec.cpp -o vec && ./vec",
      },
      rust: {
        code: `fn sum_all(view: &[i32]) -> i64 { view.iter().map(|&x| x as i64).sum() }
fn main() {
    let mut v = vec![1, 2, 3];
    // let first = &v[0]; v.push(4); println!("{first}"); // COMPILE ERROR in Rust!
    v.push(4);
    println!("first={} sum={}", v[0], sum_all(&v));
}`,
        note: t("Rust একই ইউজ-আফটার-ফ্রি বাগকে কম্পাইল-টাইমেই ব্লক করে।", "Rust turns runtime iterator invalidation into a compile error."),
        runCmd: "rustc vec.rs && ./vec",
      },
      csharp: {
        code: `long SumAll(ReadOnlySpan<int> view) { long s = 0; foreach (var x in view) s += x; return s; }
var list = new List<int> { 1, 2, 3 };
list.Add(4);
Console.WriteLine($"first={list[0]} sum={SumAll(System.Runtime.InteropServices.CollectionsMarshal.AsSpan(list))}");`,
        note: t("C# `List<T>`-ও `AsSpan` নেওয়ার পর `Add` করলে stale span হয়ে যায়!", "Never mutate a `List<T>` while holding a `CollectionsMarshal.AsSpan` view."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("`reserve()` বা Index রাখো", "Reserve or Store Indices"), detail: t("রিলোকেশন হলেই পুরনো `T*`/`T&`/iterator অকার্যকর হয়।", "Integer indices survive vector reallocations safely.") },
      { title: t("`std::span` = আধুনিক `{ptr, n}`", "Use `std::span`"), detail: t("C-অ্যারে, `std::array`, `std::vector` — সবার জন্য ১টি ক্লিন API।", "Replaces error-prone `(const T*, size_t)` parameters.") },
      { title: t("`erase-remove` / C++20 `std::erase_if`", "Use C++20 `std::erase_if`"), detail: t("লুপে `v.erase(it)` না করে **`std::erase_if(v, pred)`** ব্যবহার করো।", "Eliminates iterator-invalidation bugs in one readable line.") },
    ],
    tradeoffColumns: ["Container", "Random Access", "Invalidation on Insert"],
    tradeoffs: [
      { label: t("`std::vector`", "`vector`"), c: t("O(1) contiguous", "O(1)"), rust: t("ALL refs on realloc", "All on realloc"), csharp: t("Default choice", "Default") },
      { label: t("`std::deque`", "`deque`"), c: t("O(1) chunked", "O(1)"), rust: t("Iterators yes; refs NO on ends!", "Refs stable at ends"), csharp: t("Great queue buffer", "Fast ends") },
      { label: t("`std::unordered_map`", "`unordered_map`"), c: t("O(1) avg hash", "O(1) avg"), rust: t("Iterators on rehash; refs stable!", "Slow pointer-chased nodes"), csharp: t("Use SwissTable in perf code", "Consider flat maps") },
    ],
    quiz: [
      { id: "cpp-sv-q1", question: t("`std::vector<int>` রিলোকেট হলে নিচের কোনটি **নিরাপদ** থাকে?", "Which survives a `std::vector` reallocation safely?"), options: [t("ইন্টিজার ইনডেক্স (`size_t i = 0`)", "Integer index (`size_t i = 0`)"), t("র-পয়েন্টার `&v[0]`", "Raw pointer `&v[0]`"), t("ইটারেটর `v.begin()`", "Iterator `v.begin()`")], correctIndex: 0, explanation: t("ইনডেক্স অফসেট সবসময় নতুন বাফারের ওপর বৈধ থাকে।", "Store indices whenever a vector can grow.") },
      { id: "cpp-sv-q2", question: t("`for (auto it = v.begin(); it != v.end(); ++it) if (*it < 0) v.erase(it);` — কী বাগ?", "What happens when erasing inside a range loop without updating `it`?"), options: [t("`erase` এর পর `it` ইনভ্যালিডেট হয়ে যায় → UB / স্কিপড এলিমেন্ট! (ফিক্স: `std::erase_if` বা `it = v.erase(it)`)", "Erasing invalidates `it` → UB! Use `std::erase_if` or `it = v.erase(it)`!"), t("সবচেয়ে দ্রুত উপায়", "Fastest idiom"), t("কোনো বাগ নেই", "Safe")], correctIndex: 0, explanation: t("C++20 `std::erase_if` এক লাইনে নিরাপদে ও `O(n)` সময়ে কাজ করে।", "Always prefer `std::erase_if` in modern C++.") },
      { id: "cpp-sv-q3", question: t("`std::vector<bool>`-কে কেন STL-এর কুখ্যাত ডিজাইন ভুল বলা হয়?", "Why is `std::vector<bool>` notoriously tricky in generic C++ code?"), options: [t("বিট-প্যাকড স্পেশালাইজেশন — `auto& b = v[0];` কম্পাইলই হয় না (প্রক্সি অবজেক্ট রিটার্ন করে!)", "Bit-packed proxy specialization breaks `T&` and standard container guarantees!"), t("এটি `push_back` সাপোর্ট করে না", "No push_back"), t("১০ MB নেয় প্রতি বিটে", "Uses 10 MB per bit")], correctIndex: 0, explanation: t("জেনেরিক কোডে `std::vector<uint8_t>` বা `std::deque<bool>` ব্যবহার করো।", "Prefer `std::vector<uint8_t>` when real references matter.") },
      { id: "cpp-sv-q4", question: t("`v.push_back(std::string(\"abc\"))` বনাম `v.emplace_back(\"abc\")`?", "Advantage of `v.emplace_back(\"abc\")` over `v.push_back(std::string(\"abc\"))`?"), options: [t("সরাসরি ভেক্টরের ভেতরেই ইন-প্লেস কনস্ট্রাক্ট করে (টেম্পোরারি ও মুভ এড়ায়)", "Constructs directly in-place with zero temporary object"), t("সবসময় ২× ধীর", "2x slower"), t("রিলোকেশন বন্ধ করে", "Stops reallocation")], correctIndex: 0, explanation: t("তবে স্পষ্টতা চাইলে `explicit` কনস্ট্রাক্টরে সতর্ক থাকো — `emplace_back` ইন-প্লেস নির্মাণ করে।", "`emplace_back` skips creating an intermediate temporary.") },
      { id: "cpp-sv-q5", question: t("`std::span<const int>` পাস করার সময় একটি **কমন লিঙ্ক/লাইফটাইম ঝুঁকি** কী?", "What risk remains even when using C++20 `std::span<const int>`?"), options: [t("এটি non-owning — সোর্স `vector` ধ্বংস বা রিলোকেট হলেই `span` dangling হয়ে যায়!", "Non-owning: if the backing container dies or reallocates, `span` dangles!"), t("এটি সবসময় পুরো ভেক্টর কপি করে", "Copies entire vector"), t("এটি `size()` রাখে না", "Lacks size()")], correctIndex: 0, explanation: t("`span` ও `string_view` কখনো মালিকানা দেয় না।", "Views never extend lifetime.") },
    ],
    furtherReading: [REF_CPP20, REF_CORE_GUIDE, REF_LEARNCPP],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি শব্দ:", "Terms:"), terms: [{ term: "Iterator Invalidation", meaning: t("কন্টেইনার বদলালে পুরোনো ইটারেটর/রেফারেন্স অবৈধ হয়ে যাওয়া।", "Container mutation rendering handles dangling.") }, { term: "`std::span`", meaning: t("কনটিগুয়াস মেমরির ওপর non-owning `{ptr, len}` ভিউ।", "Type-safe non-owning contiguous slice.") }, { term: "SSO (Small String Opt)", meaning: t("ছোট স্ট্রিং (~১৫ বাইট) হিপে না গিয়ে সরাসরি অবজেক্টের ভেতরেই স্ট্যাক-ইনলাইন থাকা।", "Short strings stored inline with zero heap allocation.") }] },
      naiveExample: { heading: t("ভুল: লুপে `erase(it)` ও `push_back` করে `&v[0]` ধরা", "Naive: Dangling Ref on Vector Growth"), intro: t("`push_back` করলে হিপ রিলোকেট হয়।", "Reallocation silently invalidates saved refs."), lang: "c", code: `std::vector<int> v{1, 2};\nint& r = v[0];\nfor (int i = 0; i < 100; ++i) v.push_back(i);\nstd::cout << r; // USE AFTER FREE!`, output: `ASan: heap-use-after-free!`, whyItFailed: [t("ইনডেক্স রাখো বা আগেই `reserve()` দাও।", "Use indices or pre-reserve capacity.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: C++20 `std::erase_if`", "Step 1: One-Line Safe Filter"), explain: t("অযথা ম্যানুয়াল ইটারেটর লুপ বাদ দাও।", "Replace manual erase loops with `std::erase_if`."), lang: "c", code: `std::erase_if(v, [](int x) { return x < 0; });`, output: `Linear O(n), zero iterator bugs`, breakdown: [t("`vector`, `string`, `map`, `unordered_map` — সবগুলোতেই চলে!", "Works uniformly across standard containers.")] }],
      traps: [
        { title: t("Trap 1: Vector Ref Across `push_back`", "Use-After-Free Reference"), severity: "crash", lang: "c", incorrectCode: `auto& x = v.front(); v.push_back(99); use(x);`, errorOutput: `ASan: heap-use-after-free!`, correctCode: `size_t idx = 0; v.push_back(99); use(v[idx]);`, explanation: t("ইনডেক্স রিলোকেশন-নিরাপদ।", "Store index instead of reference.") },
        { title: t("Trap 2: `std::string_view` NOT Null-Terminated", "Passing `sv.data()` to C API"), severity: "crash", lang: "c", incorrectCode: `std::string_view sv = std::string_view("hello world").substr(0, 5);\nprintf("%s", sv.data()); // prints "hello world"! Or overreads!`, errorOutput: `Buffer overread past slice length!`, correctCode: `printf("%.*s", (int)sv.size(), sv.data());`, explanation: t("`string_view` সাবস্ট্রিংয়ে শেষে `'\\0'` থাকে না!", "Never assume `string_view::data()` is null-terminated.") },
        { title: t("Trap 3: `std::map::operator[]` Silent Insert", "Reading Missing Key Mutates Map"), severity: "perf", lang: "c", incorrectCode: `if (counts[missing_key] == 0) { /* silently inserted a new node! */ }`, errorOutput: `Unbounded memory growth on missing-key scans!`, correctCode: `if (auto it = counts.find(key); it != counts.end()) { ... }`, explanation: t("`find()` বা `contains()` (C++20) ব্যবহার করো।", "Use `contains()` or `find()` for read-only lookups.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("প্রোডাকশন পারফরম্যান্স ও STL গভীর প্রশ্ন:", "Deep STL probes:"), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** `push_back` vs `emplace_back`। **Senior:** `unordered_map` রাইটে `O(1)` হলেও গেম ইঞ্জিনে/HFT-তে `absl::flat_hash_map` (open addressing) কেন `5–10×` দ্রুত? **Staff+:** `SSO` থাকায় ছোট `std::string` মুভ করলেও তার `string_view` ইনভ্যালিড হয় কেন?", "**Staff+:** Moving an SSO string invalidates any `string_view` pointing into the inline stack buffer inside the old string object!") }], checklist: [t("`string_view::data()` কে null-terminated ধরিনি।", "Safe bounded formatting used."), t("Read-only ম্যাপ চেক-এ `contains()` / `find()`।", "No accidental `operator[]` inserts.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Zero-Alloc `std::span` Slice", "Mini Challenge: Subarray Sum via `std::span`"), prompt: t("একটি `std::span<const int>` নিয়ে কোনো নতুন ভেক্টর না বানিয়ে স্লাইডিং উইন্ডো ম্যাক্স সাম বের করো।", "Compute max-sum window of size `k` over `std::span<const int>` with zero allocations."), hint: t("`subspan(i, k)` দিয়ে `O(1)`-এ স্লাইস দেখো।", "Slide index across span bounds cleanly."), lang: "c", sampleSolution: `// See Micro-Build: mb-cpp-span-parser`, variationTwists: [{ title: t("Check `subspan` Bounds", "Avoid `out_of_range`"), prompt: t("`k > s.size()` হলে `0` বা `std::optional` রিটার্ন করো।", "Guard edge size `k > s.size()`.") }, { title: t("Check SSO Move", "Log `c_str()` Addr"), prompt: t("৫ ও ৫০ অক্ষরের `std::string` মুভ করে `.data()` অ্যাড্রেস বদলায় কি না প্রিন্ট করো!", "Observe SSO inline buffer move vs heap pointer steal.") }] },
      nextBridge: { text: t("এবার যাও আধুনিক C++23 Error Handling-এ: Exceptions বনাম `std::optional` বনাম `std::expected`!", "Next: modern error handling with `std::optional`, C++23 `std::expected`, and exception costs."), nextSlug: "cpp-errors-optional-expected-exceptions", nextTitle: t("Optional, Expected & Errors", "Optional, Expected & Errors") },
    },
  },
];
