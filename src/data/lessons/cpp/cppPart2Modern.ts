import type { BiText, LessonData, ReadingRef } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

const REF_CPP20: ReadingRef = { title: "C++20 Standard Features — cppreference", author: "cppreference.com", section: t("Concepts, Ranges & Coroutines", "Concepts, Ranges & Coroutines"), isFree: true, url: "https://en.cppreference.com/w/cpp/20" };
const REF_CPP23: ReadingRef = { title: "C++23 Standard Features — cppreference", author: "cppreference.com", section: t("std::expected & Monadic Optional", "std::expected & Monadic Optional"), isFree: true, url: "https://en.cppreference.com/w/cpp/23" };
const REF_CORE_GUIDE: ReadingRef = { title: "C++ Core Guidelines", author: "Bjarne Stroustrup & Herb Sutter", section: t("Interfaces, Error Handling & Templates", "Interfaces, Error Handling & Templates"), isFree: true, url: "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines" };
const REF_LEARNCPP: ReadingRef = { title: "LearnCpp — OOP, Virtuals & Templates", author: "learncpp.com", section: t("Modern C++ Idioms", "Modern C++ Idioms"), isFree: true, url: "https://www.learncpp.com/" };

export const CPP_PART2_LESSONS: LessonData[] = [
  // 5. L3: Error Handling — optional, C++23 expected & Exceptions
  {
    slug: "cpp-errors-optional-expected-exceptions",
    stageId: 1,
    order: 704,
    codeMode: "tri-lang",
    title: t("আধুনিক এরর হ্যান্ডলিং: `std::optional`, C++23 `std::expected` ও Exceptions", "Modern Error Handling: `std::optional`, C++23 `std::expected` & Exceptions"),
    shortTitle: t("Optional, Expected & Errors", "Optional, Expected & Errors"),
    summary: t("ম্যাজিক `-1`/`nullptr` রিটার্ন বন্ধ করো! Rust `Result`-এর মতো C++23 **`std::expected<T, E>`**, `and_then`/`transform` মোন্যাডিক চেইন এবং Exceptions বনাম Value Errors-এর ট্রেড-অফ শেখো।", "Replace magic `-1` codes with explicit C++23 `std::expected<T, E>`, monadic `std::optional` pipelines, and clear rules for exceptions vs value-based errors."),
    readMinutes: 21,
    difficulty: "Intermediate",
    prerequisites: ["cpp-stl-vector-span-string-view"],
    whyItMatters: t("প্রোডাকশনে `return -1;` চুপিসারে ইগনোর হয়, আর কন্ট্রোল-ফ্লোতে Exception থ্রো করলে আনওয়াইন্ডিং ল্যাটেন্সি **১০০–১,০০০×** বেড়ে যায়! C++23 `std::expected<T, E>` টাইপ-সিস্টেমেই এররকে স্পষ্ট করে।", "Exceptions are great for rare failures, terrible for frequent expected errors (like invalid user input). C++23 `std::expected` brings Rust-style explicit error pipelines directly to C++."),
    mentalModel: {
      heading: t("৩টি এরর টুল — সঠিক জায়গায় সঠিকটা!", "Match the Error Type to Frequency"),
      paragraphs: [
        t("**`std::optional<T>`:** ‘হয় মান আছে, নয় নেই’ (`findUser` মিস করলে কোনো এরর নয়, কেবল অনুপস্থিতি)।", "**`std::optional<T>`:** Presence or absence when no failure reason is needed."),
        t("**`std::expected<T, E>` (C++23):** Rust `Result<T, E>`-এর সমতুল্য! সফল হলে `T`, ব্যর্থ হলে `std::unexpected(err)` — `and_then`, `transform`, `or_else` দিয়ে ক্লিন চেইনিং!", "**`std::expected<T, E>`:** Carries either value `T` or typed error `E`, supporting zero-exception monadic chaining."),
        t("**Exceptions:** কেবল **সত্যিকারের ব্যতিক্রমী** অবস্থায় (যেমন কনস্ট্রাক্টর ফেইল বা গভীর কল-স্ট্যাক অ্যাবর্ট)। গেম/HFT/এমবেডেডে `-fno-exceptions` দিয়ে `std::expected` ব্যবহৃত হয়।", "**Exceptions:** Reserve for truly exceptional failures where unwinding multiple layers makes sense; zero-cost happy path, costly throw path."),
      ],
      analogy: t("‘কোনো রেজাল্ট পাওয়া যায়নি’ = ফাঁকা খাম (`optional`); ‘ভুল পাসওয়ার্ড’ = কারণ-লেখা রিজেকশন স্লিপ (`expected`); আর ‘বিল্ডিংয়ে আগুন লেগেছে!’ = ফায়ার অ্যালার্ম (`exception`)!", "Empty envelope (`optional`), stamped rejection slip (`expected`), fire alarm (`exception`)."),
    },
    predictPuzzle: {
      prompt: t("`std::optional<int> opt;` (খালি অবস্থায়) কেউ `*opt` কল করল — এটি কি `std::bad_optional_access` এক্সেপশন ছুড়বে নাকি সরাসরি **Undefined Behavior**?", "Calling `*opt` on an empty `std::optional<int>`: does it throw `bad_optional_access` or trigger UB?"),
      answer: t("**সরাসরি Undefined Behavior!** `opt.value()` চেক করে এক্সেপশন ছোড়ে; কিন্তু আনচেকড `*opt` / `opt->` কোনো চেক করে না! সর্বদা আগে `if (opt)` বা `opt.value_or(0)` ব্যবহার করো।", "**Undefined Behavior!** Only `.value()` checks and throws; unchecked `*opt` dereferences uninitialized state!"),
    },
    visualizerId: "safety-compare",
    visualizerIntro: t("C++23 `std::expected`, Rust `Result` এবং C# Exceptions এরর-হ্যান্ডলিং মডেলের তুলনা দেখো।", "Compare C++23 `std::expected` against Rust `Result` and C# exceptions."),
    codeExample: {
      title: t("C++23 `std::expected<int, Error>` Pipeline vs Rust `Result` & C#", "C++23 `std::expected` vs Rust `Result` & C#"),
      description: t("মোন্যাডিক চেইনিংয়ে এক্সেপশনহীন স্পষ্ট এরর হ্যান্ডলিং।", "Explicit, zero-exception error propagation."),
      c: {
        code: `// Compile with GCC 14+ / Clang 17+: g++ -std=c++23 -Wall -Wextra expected.cpp
#include <expected>
#include <iostream>
#include <string_view>

enum class ParseErr { Empty, NegDivZero };

std::expected<int, ParseErr> safe_div(int a, int b) {
    if (b == 0) return std::unexpected(ParseErr::NegDivZero);
    return a / b;
}

int main() {
    auto r = safe_div(20, 4).transform([](int v) { return v * 2; });
    if (r) std::cout << "ok=" << *r << "\\n";
    auto bad = safe_div(20, 0);
    if (!bad) std::cout << "err=" << static_cast<int>(bad.error()) << "\\n";
}`,
        note: t("`std::expected` হিপ অ্যালোকেশন ছাড়াই স্ট্যাকে `T` অথবা `E` (union + bool tag) রাখে।", "Zero heap allocation — stores `T` or `E` inline like Rust `Result`."),
        runCmd: "g++ -std=c++23 -O2 -Wall expected.cpp -o expected && ./expected",
      },
      rust: {
        code: `#[derive(Debug)] enum ParseErr { DivZero }
fn safe_div(a: i32, b: i32) -> Result<i32, ParseErr> {
    if b == 0 { Err(ParseErr::DivZero) } else { Ok(a / b) }
}
fn main() {
    println!("{:?}", safe_div(20, 4).map(|v| v * 2));
    println!("{:?}", safe_div(20, 0));
}`,
        note: t("Rust-এ `Result` ডিফল্ট এবং `#[must_use]` — এরর চুপিসারে ইগনোর করাই যায় না!", "Rust adds `?` propagation and `#[must_use]` compiler enforcement."),
        runCmd: "rustc expected.rs && ./expected",
      },
      csharp: {
        code: `bool TryDiv(int a, int b, out int res) {
    if (b == 0) { res = 0; return false; }
    res = a / b; return true;
}
Console.WriteLine(TryDiv(20, 4, out var v) ? $"ok={v * 2}" : "err");`,
        note: t(".NET-এ প্রত্যাশিত পার্স/ফেইল পাথে `TryParse` / `Result<T>` প্যাটার্ন এক্সেপশনের চেয়ে অনেক দ্রুত।", "Use `Try*` patterns on hot paths to dodge stack-unwinding overhead."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("`*opt` নয় → `if (opt)` / `value_or`", "Guard Optional Access"), detail: t("খালি `optional` আনচেকড ডিরিফারেন্স করা UB।", "Check before dereferencing or use `.value_or()`.") },
      { title: t("`[[nodiscard]]` দাও", "Add `[[nodiscard]]`"), detail: t("এরর রিটার্ন চুপিসারে ইগনোর ঠেকাতে ফাংশনে `[[nodiscard]]` ব্যবহার করো।", "Force callers to handle returned `std::expected` values.") },
      { title: t("Throw Path দামি", "Exceptions Aren't Control Flow"), detail: t("হট পার্সার/ভ্যালিডেশনে `std::expected` শতগুণ দ্রুত।", "Keep exceptions for truly rare failures.") },
    ],
    tradeoffColumns: ["Tool", "Failure Reason?", "Hot-Path Cost"],
    tradeoffs: [
      { label: t("`std::optional<T>`", "`optional`"), c: t("No (absent only)", "None"), rust: t("1 byte tag, zero alloc", "Minimal"), csharp: t("Clean lookups", "Lookups") },
      { label: t("`std::expected<T, E>`", "`expected`"), c: t("Yes (typed `E`)", "Typed `E`"), rust: t("Predictable inline cost", "Fast & flat"), csharp: t("Zero-exception systems", "Ideal for APIs") },
      { label: t("Exceptions", "Exceptions"), c: t("Yes (rich obj)", "Rich"), rust: t("Fast happy, 100-1000x throw!", "Huge throw cost"), csharp: t("Rare fatal/ctor errors", "Rare errors") },
    ],
    quiz: [
      { id: "cpp-er-q1", question: t("খালি `std::optional<int>`-এ `*opt` কল করলে কী ঘটে?", "Dereferencing an empty `std::optional` with `*opt` triggers:"), options: [t("Undefined Behavior (কোনো চেক হয় না!)", "Undefined Behavior!"), t("`std::bad_optional_access` থ্রো হয়", "Throws safely"), t("`0` রিটার্ন করে", "Returns 0")], correctIndex: 0, explanation: t("এক্সেপশন চাইলে `.value()` কল করো, নইলে আগে `if (opt)` চেক করো।", "Only `.value()` performs a bounds/engagement check.") },
      { id: "cpp-er-q2", question: t("`std::expected<T, E>` ব্যবহার করার সময় কলার যেন এরর ইগনোর করতে না পারে তার জন্য কী অ্যাট্রিবিউট দেবে?", "Which attribute forces callers not to silently discard a `std::expected` return value?"), options: [t("`[[nodiscard]]`", "`[[nodiscard]]`"), t("`[[deprecated]]`", "`[[deprecated]]`"), t("`mutable`", "`mutable`")], correctIndex: 0, explanation: t("`[[nodiscard]]` থাকলে ইগনোরড রিটার্ন ভ্যালু কম্পাইল ওয়ার্নিং/এরর দেয়।", "Similar to Rust's `#[must_use]`.") },
      { id: "cpp-er-q3", question: t("একটি API-তে সেকেন্ডে ৫০,০০০ ইনভ্যালিড JSON রিকোয়েস্ট আসলে Exceptions ব্যবহার করা ক্ষতিকর কেন?", "Why is throwing exceptions on 50k bad user inputs/sec harmful to P99?"), options: [t("Exception throw পাথে টেবিল-বেসড stack unwinding ও লক কনটেনশন ল্যাটেন্সি শতগুণ বাড়িয়ে দেয়!", "Stack unwinding & global runtime tables explode tail latency!"), t("Exceptions ফ্রি", "Free"), t("RAM ০ বাইট নেয়", "Zero cost")], correctIndex: 0, explanation: t("প্রত্যাশিত ইনপুট ফেইলিউরে সর্বদা `std::expected` বা এরর কোড ব্যবহার করো।", "Reserve exceptions strictly for exceptional paths.") },
      { id: "cpp-er-q4", question: t("`std::unexpected(err)` আসলে কী কাজে লাগে?", "Role of `std::unexpected(err)` with `std::expected<T, E>`?"), options: [t("ভ্যালু ও এরর একই টাইপ (`int`) হলেও স্পষ্টভাবে **এরর ব্রাঞ্চ** তৈরি করে!", "Unambiguously constructs the error branch even when `T` and `E` share the same type!"), t("প্রোগ্রাম ক্র্যাশ করে", "Calls abort"), t("লগ প্রিন্ট করে", "Prints log")], correctIndex: 0, explanation: t("যেমন `std::expected<int, int>`-এ `return 5;` হলো মান, আর `return std::unexpected(5);` হলো এরর।", "Disambiguates `E` from `T`.") },
      { id: "cpp-er-q5", question: t("C++23-এ `opt.and_then(fn)` এবং `opt.transform(fn)`-এর পার্থক্য?", "Difference between `optional::and_then` vs `optional::transform`?"), options: [t("`and_then`-এ `fn` নিজেই `optional` রিটার্ন করে (flatMap); `transform` সাধারণ `U` রিটার্ন করে (map)!", "`and_then` expects `fn` returning `optional` (flatMap); `transform` wraps plain `U` (map)!"), t("দুটোই হুবহু এক", "Identical"), t("`transform` কেবল `void` নেয়", "Only void")], correctIndex: 0, explanation: t("এতে nested `optional<optional<U>>` না হয়ে ক্লিন চেইন তৈরি হয়।", "Prevents accidental double-wrapping.") },
    ],
    furtherReading: [REF_CPP23, REF_CORE_GUIDE],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("২টি শব্দ:", "Terms:"), terms: [{ term: "Zero-Cost Exception", meaning: t("সফল পাথে প্রায় শূন্য খরচ, কিন্তু throw পাথে বিশাল আনওয়াইন্ডিং খরচ।", "Cheap when not thrown, very expensive when thrown.") }, { term: "Monadic Chaining", meaning: t("`if` নেস্টিং না করে `and_then`/`transform` দিয়ে এরর প্রোপাগেট করা।", "Composing fallible steps cleanly without nested branches.") }] },
      naiveExample: { heading: t("ভুল: ম্যাজিক `-1` ও আনচেকড `*opt`", "Naive: Magic Error Ints"), intro: t("কলার `-1` চেক করতে ভুলে গেলেই `-1` ডেটাবেসে সেভ হয়ে যায়!", "Magic sentinel ints silently propagate downstream."), lang: "c", code: `int parse_port(std::string_view s) { return -1; } // caller forgets check!`, output: `connect(host, -1) -> undefined port wrap!`, whyItFailed: [t("`std::expected<uint16_t, ParseErr>` রিটার্ন করো।", "Use strong typed error unions.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: Safe `value_or`", "Step 1: Default Fallback"), explain: t("খালি হলেই নিরাপদ ডিফল্ট।", "Provide fallback without risking UB."), lang: "c", code: `int port = maybe_port.value_or(8080);`, output: `100% safe whether engaged or empty`, breakdown: [t("কোনো ব্রাঞ্চিং মিস হয় না।", "Zero unchecked dereference.")] }],
      traps: [
        { title: t("Trap 1: Unchecked `*opt`", "UB on Empty Optional"), severity: "crash", lang: "c", incorrectCode: `std::optional<int> x; return *x;`, errorOutput: `Undefined Behavior / garbage!`, correctCode: `return x.value_or(0);`, explanation: t("`if (x)` বা `.value_or()` ছাড়া `*` নয়।", "Never blindly dereference optionals.") },
        { title: t("Trap 2: Catching Exception by Value", "Exception Object Slicing"), severity: "crash", lang: "c", incorrectCode: `catch (std::exception e) { /* SLICES derived error type! */ }`, errorOutput: `Loses subclass message and vtable!`, correctCode: `catch (const std::exception& e) { ... }`, explanation: t("সর্বদা `const&` দিয়ে catch করো।", "Catch exceptions strictly by `const&`.") },
        { title: t("Trap 3: Catch-All Swallowing", "Silent `catch (...) {}`"), severity: "security", lang: "c", incorrectCode: `try { verify_jwt(); } catch (...) {} // fails open!`, errorOutput: `Invalid tokens silently pass authentication!`, correctCode: `// Return std::unexpected(AuthErr::Invalid) and fail closed!`, explanation: t("সিকিউরিটি চেক কখনো catch-all দিয়ে গিলে ফেলবে না।", "Fail closed on auth/validation errors.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("আধুনিক C++ ডিজাইনের গুরুত্বপূর্ণ প্রশ্ন:", "Key probes:"), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** `catch (const E&)` কেন? **Senior:** কখন `-fno-exceptions` চালু করা হয় এবং তখন কনস্ট্রাক্টর ফেইলিউর কীভাবে রিপোর্ট করবে (**Factory function returning `std::expected`**)? **Staff+:** Zero-cost table unwinding কীভাবে কাজ করে?", "**Senior:** Use static factory functions returning `std::expected` under `-fno-exceptions`.") }], checklist: [t("`const&` দিয়ে catch।", "Caught exceptions by const ref."), t("Expected error path-এ `std::expected`।", "No exceptions for routine input validation.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Port Parser", "Mini Challenge: Safe `expected` Port Parser"), prompt: t("`std::string_view` পার্স করে `std::expected<uint16_t, ParseErr>` রিটার্ন করো (`1..65535`) — খালি, নন-ডিজিট ও আউট-অব-রেঞ্জ আলাদা এরর দাও!", "Parse TCP port returning distinct `ParseErr` variants with zero exceptions."), hint: t("`std::from_chars` জিরো-অ্যালোকেশন ও ফাস্ট!", "Use `<charconv>` `std::from_chars`."), lang: "c", sampleSolution: `// Combine std::from_chars + std::expected<uint16_t, ParseErr>`, variationTwists: [{ title: t("Chain Transform", "Add `and_then`"), prompt: t("পার্স হওয়ার পর প্রিভিলেজড পোর্ট (`< 1024`) রিজেক্ট করো `and_then` দিয়ে।", "Chain validation with `.and_then()`.") }, { title: t("Add `[[nodiscard]]`", "Force Handling"), prompt: t("ইগনোর করলে কম্পাইলার ওয়ার্নিং আসে কি না যাচাই করো।", "Confirm `-Werror=unused-result` fires.") }] },
      nextBridge: { text: t("এবার যাও OOP ও আর্কিটেকচারাল ইডিওমে: Virtual Tables, Destructor UB, Object Slicing ও Pimpl!", "Next: OOP internals, vtables, object slicing, CRTP, and the Pimpl firewall."), nextSlug: "cpp-oop-vtables-slicing-pimpl", nextTitle: t("Vtables, Slicing & Pimpl", "Vtables, Slicing & Pimpl") },
    },
  },

  // 6. L4: OOP, Vtables, Slicing, CRTP & Pimpl
  {
    slug: "cpp-oop-vtables-slicing-pimpl",
    stageId: 1,
    order: 705,
    codeMode: "tri-lang",
    title: t("OOP ইন্টারনালস: Vtable, Virtual Destructor, Object Slicing, CRTP ও Pimpl", "OOP Internals: Vtables, Virtual Destructors, Slicing, CRTP & Pimpl"),
    shortTitle: t("Vtables, Slicing & Pimpl", "Vtables, Slicing & Pimpl"),
    summary: t("C++-এ পলিমরফিজম মেমরিতে কীভাবে কাজ করে (`vptr`/`vtable`), বেস ক্লাসে **`virtual ~Base()`** না দিলে কী ভয়ঙ্কর UB হয়, **Object Slicing**, **CRTP (Static Polymorphism)** এবং ABI-নিরাপদ **Pimpl** শিখো।", "Understand how dynamic dispatch works (`vptr`/`vtable`), why non-virtual base destructors leak/UB, how object slicing destroys subclasses, and how CRTP and Pimpl solve perf and ABI stability."),
    readMinutes: 23,
    difficulty: "Intermediate",
    prerequisites: ["cpp-errors-optional-expected-exceptions"],
    whyItMatters: t("C++ ইন্টারভিউয়ের টপ-৫ প্রশ্নের ৩টিই আসে এখান থেকে! `Base* p = new Derived(); delete p;` — বেস ক্লাসে `virtual` ডেস্ট্রাক্টর না থাকলে সাবক্লাসের রিসোর্স ধ্বংসই হয় না!", "Polymorphism bugs in C++ are silent and catastrophic: non-virtual base destructors skip subclass cleanup, and pass-by-value silently slices derived state right off."),
    mentalModel: {
      heading: t("Runtime Dispatch (`vptr` → `vtable`) vs Compile-Time Dispatch (`CRTP`/Templates)", "Dynamic vs Static Polymorphism"),
      paragraphs: [
        t("**`vtable` খরচ:** প্রতিটি পলিমরফিক ক্লাস অবজেক্টে ১টি গোপন `vptr` (৮ বাইট) থাকে। প্রতিটি `virtual` কল মানে ১টি ইনডাইরেক্ট পয়েন্টার জাম্প (ইনলাইন কঠিন + ব্রাঞ্চ মিসপেরডিক্ট)।", "**Vtable Cost:** Polymorphic objects carry a hidden `vptr` pointing to a class `vtable` of function pointers; virtual calls inhibit inlining."),
        t("**`virtual ~Base() = default;`:** পলিমরফিক বেস ক্লাস হলে অবশ্যই `virtual` ডেস্ট্রাক্টর দাও — নইলে `delete basePtr;` **UB**!", "**Virtual Destructors:** Any class meant to be deleted via a base pointer MUST declare `virtual ~Base() = default;`."),
        t("**Object Slicing:** `void f(Base b)` (বাই-ভ্যালু!) কল করলে `Derived` অবজেক্টের বাড়তি ফিল্ড ও `vptr` চুপিসারে কেটে ফেলা হয়! সমাধান: **`const Base&`** বা `std::unique_ptr<Base>`।", "**Object Slicing:** Passing derived objects by value strips derived members and resets `vptr` to `Base`!"),
      ],
      analogy: t("একটি বড় বাক্সকে (`Derived`) ছোট খাঁচায় (`Base` by value) জোর করে ঢোকালে বাইরের অংশটুকু কেটে পড়ে যায় = **Object Slicing**! আর **Pimpl** মানে আসল ডেটা দরজার আড়ালে লুকিয়ে রাখা যাতে ভেতরের ফার্নিচার বদলালেও দরজার মাপ (ABI) না বদলায়!", "Shoving a larger box into a base-sized slot shears off the extra fields (slicing). Pimpl hides internals behind a stable doorway so layout changes don't force callers to recompile."),
    },
    predictPuzzle: {
      prompt: t("`class Base { public: ~Base() {} }; class Derived : public Base { std::vector<int> v; }; Base* p = new Derived(); delete p;` — এখানে `v`-এর মেমরি কি ফ্রি হবে?", "Deleting a `Derived` (holding a `std::vector`) through a `Base*` where `~Base()` is NOT virtual: is `v` freed?"),
      answer: t("**না — সরাসরি Undefined Behavior & Memory Leak!** স্ট্যাটিক টাইপ `Base*` দেখে কম্পাইলার কেবল `~Base()` কল করবে; `~Derived()` ও `v`-এর ডেস্ট্রাক্টর কখনোই চলবে না!", "**No — Undefined Behavior!** Only `~Base()` runs, leaking `Derived`'s `std::vector` and any held handles!"),
    },
    visualizerId: "architecture-layers",
    visualizerIntro: t("Pimpl ও Interface বাউন্ডারি কীভাবে মডিউলের অভ্যন্তরীণ পরিবর্তনকে বাইরের কলারদের থেকে আড়াল করে দেখে নাও।", "See how Pimpl and clean interfaces insulate callers from internal churn."),
    codeExample: {
      title: t("Virtual Destructor, `override` & Static Polymorphism (CRTP) — C++23 vs Rust / C#", "Polymorphism & Safe Dispatch — C++23 vs Rust / C#"),
      description: t("সঠিক `virtual ~Base()`, `override` ও জিরো-অ্যাডহেড CRTP তুলনা।", "Proper virtual base cleanup and zero-overhead static dispatch."),
      c: {
        code: `#include <iostream>
#include <memory>

struct Shape {
    virtual ~Shape() = default; // MANDATORY for polymorphic deletion!
    virtual double area() const = 0;
};

struct Rect final : Shape {
    double w, h;
    Rect(double w, double h) : w(w), h(h) {}
    double area() const override { return w * h; } // 'override' catches typo signatures!
};

int main() {
    std::unique_ptr<Shape> s = std::make_unique<Rect>(3.0, 4.0);
    std::cout << "area=" << s->area() << "\\n";
}`,
        note: t("সবসময় `override` লেখো — প্যারামিটারে `const` ভুল করলে কম্পাইল-টাইমেই ধরা পড়বে!", "Always mark overrides explicitly so mismatched signatures fail to compile."),
        runCmd: "g++ -std=c++23 -O2 -Wall -Wextra -Werror oop.cpp -o oop && ./oop",
      },
      rust: {
        code: `trait Shape { fn area(&self) -> f64; }
struct Rect { w: f64, h: f64 }
impl Shape for Rect { fn area(&self) -> f64 { self.w * self.h } }
fn print_static<T: Shape>(s: &T) { println!("static={}", s.area()); } // monomorphized (like CRTP)
fn print_dyn(s: &dyn Shape) { println!("dyn={}", s.area()); }       // vtable fat pointer!
fn main() { let r = Rect { w: 3.0, h: 4.0 }; print_static(&r); print_dyn(&r); }`,
        note: t("Rust-এ `dyn Trait` হলো C++ `vtable` আর `<T: Trait>` হলো C++ CRTP/Concepts!", "Rust explicitly separates static vs dynamic dispatch."),
        runCmd: "rustc oop.rs && ./oop",
      },
      csharp: {
        code: `interface IShape { double Area(); }
sealed record Rect(double W, double H) : IShape { public double Area() => W * H; }
IShape s = new Rect(3, 4);
Console.WriteLine($"area={s.Area()}");`,
        note: t("C#-এ GC সাবক্লাস সঠিকভাবে ট্র্যাক করে এবং `sealed` JIT-কে devirtualize করতে সাহায্য করে।", "`sealed` unlocks JIT devirtualization just like C++ `final`."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("`virtual ~Base() = default;`", "Virtual Base Destructor"), detail: t("যেকোনো পলিমরফিক বেস ক্লাসে বাধ্যতামূলক (অথবা `protected` non-virtual)।", "Mandatory for safe deletion through base pointers.") },
      { title: t("সবসময় `override` ও `final`", "Use `override` & `final`"), detail: t("টাইপো সিগনেচার ওভারলোড না করে সরাসরি কম্পাইল এরর দেয় ও devirtualization খোলে।", "Prevents accidental hiding and aids optimizer devirtualization.") },
      { title: t("ABI ও বিল্ড স্পিড → Pimpl", "Pimpl Hides Layout"), detail: t("লাইব্রেরি `.hpp` থেকে প্রাইভেট ফিল্ড ও হেডার সরিয়ে `.cpp`-তে রাখে।", "Stabilizes binary ABI and slashes incremental rebuilds.") },
    ],
    tradeoffColumns: ["Dispatch Style", "Runtime Cost", "Best Fit"],
    tradeoffs: [
      { label: t("Virtual Functions", "Virtual (`vtable`)"), c: t("1 pointer hop (no inline)", "Indirect call"), rust: t("Open plugin hierarchies", "Heterogeneous lists"), csharp: t("Clean runtime flex", "Plugin systems") },
      { label: t("CRTP / Templates", "Static (`CRTP`/Concepts)"), c: t("Zero cost (fully inlined!)", "Zero overhead"), rust: t("Compile time ↑, code bloat", "Compile time ↑"), csharp: t("Hot inner loops", "Performance-critical") },
    ],
    quiz: [
      { id: "cpp-op-q1", question: t("`Base* p = new Derived(); delete p;` — `~Base()` `virtual` না হলে কী হয়?", "Deleting `Derived` via `Base*` with a non-virtual base destructor causes:"), options: [t("Undefined Behavior ও সাবক্লাস রিসোর্স লিক!", "Undefined Behavior & skipped subclass destruction!"), t("সবসময় নিরাপদ", "Always safe"), t("কম্পাইল এরর", "Compile error")], correctIndex: 0, explanation: t("পলিমরফিক বেসে `virtual ~Base() = default;` বাধ্যতামূলক।", "Always declare base destructors virtual.") },
      { id: "cpp-op-q2", question: t("`void draw(Shape s)` ফাংশনে `Circle` পাস করলে কী ঘটে?", "Passing `Circle` by value into `void draw(Shape s)` triggers:"), options: [t("Object Slicing — `Circle`-এর বাড়তি ডেটা ও `vptr` কেটে যায়!", "Object Slicing — derived data and vptr are stripped!"), t("সঠিক `Circle::draw()` চলে", "Calls Circle::draw"), t("অটো হিপে চলে যায়", "Auto-boxes to heap")], correctIndex: 0, explanation: t("সর্বদা `const Shape&` বা স্মার্ট পয়েন্টার দিয়ে পলিমরফিক অবজেক্ট পাস করো।", "Pass polymorphic types strictly by reference or pointer.") },
      { id: "cpp-op-q3", question: t("সাবক্লাস কনস্ট্রাক্টরের আগে **বেস কনস্ট্রাক্টরের** ভেতর `virtual` ফাংশন কল করলে কার ভার্সন চলে?", "Calling a virtual function inside `Base`'s constructor calls which version?"), options: [t("`Base`-এর নিজের ভার্সন (কারণ `Derived` তখনো তৈরিই হয়নি!)", "`Base`'s own version — `Derived` is not constructed yet!"), t("`Derived`-এর ভার্সন", "`Derived`'s version"), t("কম্পাইলার নিজে বেছে নেয়", "Random")], correctIndex: 0, explanation: t("কনস্ট্রাক্টর ও ডেস্ট্রাক্টরে কখনো virtual কল করবে না (Pure virtual হলে ক্র্যাশ!)।", "Never invoke virtual methods inside constructors or destructors.") },
      { id: "cpp-op-q4", question: t("লাইব্রেরির পাবলিক API-তে **Pimpl Idiom** ব্যবহারের প্রধান ২টি সুবিধা কী?", "Two primary benefits of the Pimpl idiom in C++ libraries?"), options: [t("বাইনারি ABI স্থিতিশীল থাকে ও প্রাইভেট হেডার বদলালে কলারদের রিকম্পাইল করতে হয় না!", "Stable ABI & reduced header/compile coupling!"), t("রানটাইম ১০০× দ্রুত হয়", "100x faster runtime"), t("GC চালু হয়", "Enables GC")], correctIndex: 0, explanation: t("বিনিময়ে ১টি বাড়তি হিপ অ্যালোকেশন ও pointer indirection খরচ দিতে হয়।", "Trades one heap indirection for clean ABI & build insulation.") },
      { id: "cpp-op-q5", question: t("C++20 `final` কীওয়ার্ড ক্লাস বা মেথডে দিলে কম্পাইলার কী বাড়তি অপ্টিমাইজেশন করতে পারে?", "How can marking a C++ class/method `final` speed up calls?"), options: [t("Devirtualization — vtable লুকআপ বাদ দিয়ে সরাসরি ইনলাইন কল করতে পারে!", "Enables devirtualization & inlining by proving no override exists!"), t("মেমরি ১০× কমায়", "Shrinks memory 10x"), t("মাল্টিথ্রেডিং চালু করে", "Auto-parallelizes")], correctIndex: 0, explanation: t("কোনো সাবক্লাস ওভাররাইড নেই প্রমাণ হলে কম্পাইলার ডিরেক্ট কল জেনারেট করে।", "Eliminates indirect jump overhead cleanly.") },
    ],
    furtherReading: [REF_CORE_GUIDE, REF_LEARNCPP],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি শব্দ:", "Terms:"), terms: [{ term: "Object Slicing", meaning: t("সাবক্লাসকে বেস টাইপ বাই-ভ্যালু কপি করায় বাড়তি অংশ হারানো।", "Copying derived into base by value shears off derived fields.") }, { term: "CRTP", meaning: t("`class D : public Base<D>` — রানটাইম vtable ছাড়াই স্ট্যাটিক পলিমরফিজম।", "Curiously Recurring Template Pattern for compile-time dispatch.") }, { term: "Pimpl", meaning: t("Pointer to Implementation — `.hpp` থেকে প্রাইভেট সদস্য `.cpp`-তে লুকানো।", "ABI-stable compilation firewall.") }] },
      naiveExample: { heading: t("ভুল: কনস্ট্রাক্টরে `virtual` কল ও Slicing", "Naive: Pure Virtual Call in Constructor"), intro: t("কনস্ট্রাক্টর চলাকালীন `Derived` তখনো নির্মিত নয়।", "Calling virtual hooks during construction triggers base-only dispatch."), lang: "c", code: `struct Base { Base() { init(); } virtual void init() = 0; };`, output: `pure virtual method called — terminate called without an active exception!`, whyItFailed: [t("Factory function (`make()`) ব্যবহার করে অবজেক্ট তৈরি শেষে `init()` কল করো।", "Move polymorphic setup out of constructors into factories.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: Safe Pimpl Skeleton", "Step 1: `unique_ptr<Impl>` With Out-of-Line Dtor"), explain: t("Pimpl ব্যবহার করলে `~Widget();` ডিক্লেয়ার করে `.cpp`-তে `= default;` দাও — নইলে incomplete type এরর আসে!", "Define destructor in `.cpp` where `Impl` is complete."), lang: "c", code: `// Widget.hpp: struct Impl; std::unique_ptr<Impl> p_; ~Widget();\n// Widget.cpp: struct Widget::Impl { ... }; Widget::~Widget() = default;`, output: `Clean compile & rock-solid ABI`, breakdown: [t("এটি C++ ইন্টারভিউয়ের সবচেয়ে পরিচিত Pimpl ট্র্যাপ!", "Classic Pimpl incomplete-type gotcha.")] }],
      traps: [
        { title: t("Trap 1: Non-Virtual Base Destructor", "Deleting Derived Through Base"), severity: "crash", lang: "c", incorrectCode: `class Base { public: ~Base() {} }; // missing virtual!`, errorOutput: `UB & leaked subclass resources!`, correctCode: `class Base { public: virtual ~Base() = default; };`, explanation: t("পলিমরফিক বেসে `virtual` ডেস্ট্রাক্টর বাধ্যতামূলক।", "Always make polymorphic destructors virtual.") },
        { title: t("Trap 2: Forgetting `override`", "Silent New Overload Instead of Override"), severity: "crash", lang: "c", incorrectCode: `struct D : Base { void run(int x); }; // Base had run(long x)!`, errorOutput: `Base::run() keeps executing instead of D::run()!`, correctCode: `void run(long x) override;`, explanation: t("`override` সব সিগনেচার মিসম্যাচ সাথে সাথে ধরে।", "Never omit `override`.") },
        { title: t("Trap 3: `std::vector<Base>` Slicing", "Storing Derived Objects by Value"), severity: "crash", lang: "c", incorrectCode: `std::vector<Shape> list; list.push_back(Circle{});`, errorOutput: `Slices Circle down to bare Shape!`, correctCode: `std::vector<std::unique_ptr<Shape>> list;`, explanation: t("হেটেরোজেনিয়াস কন্টেইনারে স্মার্ট পয়েন্টার বা `std::variant` রাখো।", "Use `unique_ptr<Base>` or `std::variant` (value polymorphism!).") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("আধুনিক C++ ডিজাইনে `std::variant` প্রায়ই OOP-কে হারায়:", "Closed vs open sets:"), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** `vtable` কীভাবে কাজ করে? **Senior:** টাইপের সেট ফিক্সড (`AST`, `Events`) হলে OOP হায়ারার্কির বদলে **`std::variant` + `std::visit`** কেন দ্রুত ও হিপ-ফ্রি? **Staff+:** `Type Erasure` (যেমন `std::function`) কীভাবে ইনহেরিটেন্স ছাড়াই পলিমরফিজম দেয়?", "**Senior:** `std::variant` keeps closed sets contiguous on the stack. **Staff+:** Value-based type erasure idioms (`std::function`, `std::any`).") }], checklist: [t("`virtual ~Base()` ও `override` চেক।", "Base destructors virtual & overrides annotated."), t("কোনো বাই-ভ্যালু পলিমরফিক পাস নেই।", "Zero slicing bugs.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: `std::variant` Visitor", "Mini Challenge: Value-Based Shape Variant"), prompt: t("`Circle` ও `Rect` দিয়ে OOP ইনহেরিটেন্স ছাড়া `std::variant<Circle, Rect>` ও `std::visit` দিয়ে মোট এরিয়া বের করো।", "Compute total area over `std::vector<std::variant<Circle, Rect>>` with zero heap allocations."), hint: t("`std::visit([](const auto& s) { return s.area(); }, item)`।", "Use generic lambda visitor."), lang: "c", sampleSolution: `// Contiguous stack-allocated value polymorphism!`, variationTwists: [{ title: t("Add Triangle", "Exhaustive Check"), prompt: t("নতুন `Triangle` যোগ করে দেখো `std::visit` কম্পাইল-টাইমেই হ্যান্ডলিং নিশ্চিত করে!", "Confirm exhaustiveness checking on new variant types.") }, { title: t("Compare Sizeof", "Inspect `sizeof(variant)`"), prompt: t("`sizeof(std::variant<Circle, Rect>)` প্রিন্ট করে দেখো এটি বড় টাইপ + ট্যাগের সমান।", "Inspect memory layout of `variant` vs `unique_ptr`.") }] },
      nextBridge: { text: t("এবার যাও C++20-এর গেম-চেঞ্জার ফিচারে: Templates, Concepts (`requires`), `constexpr`/`consteval` ও Ranges!", "Next: C++20 Concepts, compile-time `constexpr`/`consteval`, and composable Ranges pipelines."), nextSlug: "cpp-templates-concepts-ranges-constexpr", nextTitle: t("Concepts, Ranges & constexpr", "Concepts, Ranges & constexpr") },
    },
  },

  // 7. L5: Templates, C++20 Concepts, constexpr & Ranges
  {
    slug: "cpp-templates-concepts-ranges-constexpr",
    stageId: 1,
    order: 706,
    codeMode: "tri-lang",
    title: t("Templates, C++20 Concepts, `constexpr`/`consteval` ও Ranges", "Templates, C++20 Concepts, `constexpr`/`consteval` & Ranges"),
    shortTitle: t("Concepts, Ranges & constexpr", "Concepts, Ranges & constexpr"),
    summary: t("পুরোনো `SFINAE` ও ৫০-লাইনের টেমপ্লেট এরর বিদায় করো! **C++20 Concepts (`requires`)**, **`consteval`**, ও জিরো-অ্যালোকেশন ল্যাজি **`std::ranges` / `std::views`** পাইপলাইন শিখো।", "Replace cryptic SFINAE template errors with C++20 Concepts, push computation to compile time with `constexpr`/`consteval`, and compose lazy `std::ranges` pipelines."),
    readMinutes: 23,
    difficulty: "Advanced",
    prerequisites: ["cpp-oop-vtables-slicing-pimpl"],
    whyItMatters: t("আধুনিক C++ লাইব্রেরিতে `template` জেনেরিক স্পিড দেয় (`zero-cost abstraction`), কিন্তু কনস্ট্রেইন্ট না থাকলে এরর মেসেজ পড়ে বোঝা অসম্ভব! C++20 Concepts Rust Traits-এর মতোই স্পষ্ট এরর দেয়।", "Concepts fix C++'s #1 usability nightmare (template error novels), while `constexpr`/`consteval` move lookup tables and parsing straight to compile time."),
    mentalModel: {
      heading: t("Concepts = Contract · `constexpr` = Compile-Time · `views` = Lazy Zero-Alloc", "Constrain Early, Compute Earlier, Stay Lazy"),
      paragraphs: [
        t("**Concepts (`template<std::integral T>`):** `requires` ক্লজ দিয়ে কল-সাইটেই টাইপের শর্ত যাচাই করো — ৫০০ লাইনের SFINAE এরর নেমে আসে ৩ লাইনে!", "**Concepts:** Declarative compile-time constraints (`std::integral`, custom `requires`) turn template novels into crisp 3-line diagnostics."),
        t("**`constexpr` vs `consteval`:** `constexpr` রানটাইম অথবা কম্পাইল-টাইমে চলে; C++20 **`consteval`** *বাধ্যতামূলকভাবে* কম্পাইল-টাইমেই হিসাব শেষ করে (`0` রানটাইম কস্ট!)।", "**`constexpr` vs `consteval`:** `consteval` guarantees immediate compile-time execution (great for validated format strings & CRC lookup tables)."),
        t("**`std::ranges` / `std::views` (Lazy Pipelines):** `v | views::filter(...) | views::transform(...)` কোনো ইন্টারমিডিয়েট `vector` বানায় না — চাহিদামতো একে একে এলিমেন্ট তৈরি করে!", "**Lazy Ranges:** Chained `|` view adaptors avoid allocating intermediate vectors completely!"),
      ],
      analogy: t("রান্নাঘরের শেফ (Lazy Range) সব ১,০০০টা আলু আগেই ভেজে রাখে না — কাস্টমার যতটা চায় (`take(3)`) ঠিক ততটাই ভেজে দেয়! আর **Concept** হলো প্রবেশদ্বারে লেখা ‘শুধু পূর্ণসংখ্যা অনুমোদিত’ সাইনবোর্ড।", "Lazy views only cook the exact `take(3)` items requested, and Concepts reject incompatible ingredients right at the door."),
    },
    predictPuzzle: {
      prompt: t("`auto view = getTempVec() | std::views::filter(isEven);` — ফাংশনটি শেষ হওয়ার পর `for (int x : view)` চালালে কী ঘটবে?", "Running `for (int x : view)` on a `std::ranges::views::filter` built over a temporary `getTempVec()` causes:"),
      answer: t("**Dangling View (Undefined Behavior)!** `std::views::filter` ডেটার মালিক নয় — `getTempVec()` সেমিকোলনেই ধ্বংস হয়ে গেছে! C++20-এ `std::ranges::dangling` থাকলেও অ-বোরোড ভিউয়ে সতর্ক থাকো (সর্বদা `auto vec = getTempVec();` আগে লোকাল ভেরিয়েবলে রাখো)।", "**Dangling View UB!** Views never own temporaries. Bind the owning container to a named variable first (or materialize via C++23 `std::ranges::to<std::vector>()`)."),
    },
    visualizerId: "csharp-linq-pipeline",
    visualizerIntro: t("C# LINQ-এর মতোই C++20 `std::views` কীভাবে ল্যাজি ও সিঙ্গেল-পাস পাইপলাইনে কাজ করে দেখে নাও।", "Trace lazy single-pass pipeline execution (identical mental model to C++20 `std::views`)."),
    codeExample: {
      title: t("C++20 Concepts, `consteval` & Lazy `views` (vs Rust / C#)", "Concepts, `consteval` & Lazy Ranges — C++23 vs Rust / C#"),
      description: t("টাইপ-সেফ কনস্ট্রেইন্ট ও জিরো-অ্যালোকেশন পাইপলাইন।", "Constrain templates cleanly and compose lazy pipelines."),
      c: {
        code: `#include <concepts>
#include <iostream>
#include <ranges>
#include <vector>

template <std::integral T>
constexpr T square(T x) noexcept { return x * x; }

consteval int compile_time_table() { return square(12); } // ALWAYS compile-time!

int main() {
    constexpr int val = compile_time_table();
    std::vector<int> nums{1, 2, 3, 4, 5, 6, 7, 8};
    auto pipeline = nums
        | std::views::filter([](int x) { return x % 2 == 0; })
        | std::views::transform([](int x) { return square(x); })
        | std::views::take(3);
    std::cout << "12^2=" << val << " | ";
    for (int x : pipeline) std::cout << x << " ";
    std::cout << "\\n";
}`,
        note: t("`square(3.5)` লিখলে Concept শুরুতেই পরিষ্কার `constraint not satisfied` এরর দেয়!", "Passing `double` fails cleanly at the Concept boundary."),
        runCmd: "g++ -std=c++23 -O2 -Wall -Wextra ranges.cpp -o ranges && ./ranges",
      },
      rust: {
        code: `fn square<T: Copy + std::ops::Mul<Output = T>>(x: T) -> T { x * x }
fn main() {
    let nums = [1, 2, 3, 4, 5, 6, 7, 8];
    let out: Vec<i32> = nums.iter().copied().filter(|x| x % 2 == 0).map(square).take(3).collect();
    println!("{out:?}");
}`,
        note: t("Rust iterators ও C++20 `std::views` দুটোই ল্যাজি ও জিরো-কস্ট!", "Both compose lazy pipelines with zero intermediate heap allocations."),
        runCmd: "rustc ranges.rs && ./ranges",
      },
      csharp: {
        code: `var nums = new[] { 1, 2, 3, 4, 5, 6, 7, 8 };
var top3 = nums.Where(x => x % 2 == 0).Select(x => x * x).Take(3);
Console.WriteLine(string.Join(" ", top3));`,
        note: t("C# LINQ-ও ল্যাজি, তবে delegate/enumerator হিপ কস্ট বেশি হতে পারে।", "Same lazy semantics; C++ views inline completely at compile time."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("SFINAE নয় → Concepts", "Concepts Beat SFINAE"), detail: t("`requires` ও `<concepts>` পরিষ্কার এরর দেয় ও কম্পাইল টাইম বাঁচায়।", "Readable declarative constraints at the signature level.") },
      { title: t("`consteval` = Zero Runtime", "Guaranteed Compile-Time"), detail: t("ফরম্যাট-স্ট্রিং চেক ও ফিক্সড লুকআপ টেবিল বাইনারিতে আগেই বসে যায়।", "Shifts verification and math straight into the compiler.") },
      { title: t("View কখনো Owner নয়", "Views Borrow, Never Own"), detail: t("`ranges::views` কে টেম্পোরারি কন্টেইনারে ঝুলিয়ে রাখবে না — দরকার হলে C++23 `ranges::to<std::vector>()`।", "Materialize results when outliving the source container.") },
    ],
    tradeoffColumns: ["Feature", "Benefit", "Caveat"],
    tradeoffs: [
      { label: t("Templates + Concepts", "Concepts"), c: t("Zero runtime cost, clean errors", "Inlined, crisp errors"), rust: t("Code bloat / compile time ↑", "Longer compile times"), csharp: t("Header definitions needed", "Header visibility") },
      { label: t("`std::views`", "Lazy Ranges"), c: t("Zero temp allocations", "Lazy single-pass"), rust: t("Watch cached `begin()` & dangling!", "Can dangle on temps"), csharp: t("Best for read pipelines", "Materialize when mutated") },
    ],
    quiz: [
      { id: "cpp-cr-q1", question: t("`std::ranges::views::filter` ও `views::transform` চেইন করলে কয়টি নতুন হিপ ভেক্টর তৈরি হয়?", "How many intermediate heap vectors does a `filter | transform | take(3)` view allocate?"), options: [t("০টি (সম্পূর্ণ ল্যাজি — শুধু প্রথম ৩টি ম্যাচ হিসাব করে!)", "Zero — completely lazy and stops after 3 matches!"), t("৩টি", "3 vectors"), t("১টি প্রতি এলিমেন্টে", "One per element")], correctIndex: 0, explanation: t("এটাই ল্যাজি পাইপলাইনের শক্তি।", "Views fuse loops without materializing intermediate arrays.") },
      { id: "cpp-cr-q2", question: t("`constexpr` ও C++20 `consteval`-এর মূল পার্থক্য কী?", "Difference between `constexpr` and C++20 `consteval`?"), options: [t("`constexpr` কম্পাইল বা রানটাইমে চলতে পারে; `consteval` **অবশ্যই** কম্পাইল-টাইমেই চলতে হবে!", "`consteval` strictly requires compile-time evaluation; `constexpr` allows runtime too!"), t("দুটোই এক", "Identical"), t("`consteval` কেবল রানটাইমে চলে", "Runtime only")], correctIndex: 0, explanation: t("রানটাইম ইনপুটে `consteval` কল করলে কম্পাইল এরর হয়।", "Use `consteval` for immediate compile-time guarantees.") },
      { id: "cpp-cr-q3", question: t("সোর্স টেম্পোরারি কন্টেইনার ধ্বংস হয়ে যাওয়ার পর তার `std::views::filter` পড়লে কী হয়?", "Iterating a `std::ranges::view` referencing a destroyed temporary causes:"), options: [t("Dangling view — Undefined Behavior!", "Dangling view / UB!"), t("নিরাপদে খালি লুপ চলে", "Safe empty loop"), t("GC ধরে রাখে", "Retained by GC")], correctIndex: 0, explanation: t("আগে সোর্স ভেক্টরকে নামযুক্ত লোকালে রাখো বা `ranges::to` (C++23) ব্যবহার করো।", "Never let a view outlive its owning range.") },
      { id: "cpp-cr-q4", question: t("পুরোনো `std::enable_if` (SFINAE)-এর তুলনায় C++20 Concepts-এর বড় সুবিধা?", "Biggest advantage of C++20 Concepts over `std::enable_if` (SFINAE)?"), options: [t("পড়তে সহজ, স্পষ্ট ও সংক্ষিপ্ত কম্পাইল এরর ও সাবসাম্পশন (`overloading`)", "Readable contracts, short compiler diagnostics & clean overload subsumption!"), t("কম্পাইলড কোড ১০০× ছোট", "100x smaller binary"), t("ডাইনামিক টাইপিং দেয়", "Dynamic typing")], correctIndex: 0, explanation: t("কনসেপ্ট কল-সাইটেই ঠিক কোন শর্ত ব্যর্থ হয়েছে তা দেখিয়ে দেয়।", "Concepts replace cryptic template error dumps.") },
      { id: "cpp-cr-q5", question: t("`template<typename T>` ফাংশনকে কেবল `.hpp`-এ না লিখে `.cpp`-তে রাখলে কী এরর হয়?", "Putting a normal unspecialized template function body inside `.cpp` causes:"), options: [t("Linker Error (`undefined reference`)!", "Linker error (`undefined reference`)!"), t("রানটাইম ক্র্যাশ", "Runtime crash"), t("কোনো সমস্যা নেই", "Works fine")], correctIndex: 0, explanation: t("টেমপ্লেট ইনস্ট্যানশিয়েট করতে কম্পাইলারের কল-সাইটেই সম্পূর্ণ ডেফিনিশন দেখা জরুরি।", "Keep template bodies visible in headers or module interfaces.") },
    ],
    furtherReading: [REF_CPP20, REF_CPP23, REF_CORE_GUIDE],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি শব্দ:", "Terms:"), terms: [{ term: "Subsumption", meaning: t("একাধিক Concept ওভারলোডের মধ্যে সবচেয়ে নির্দিষ্ট (`strict`) টি স্বয়ংক্রিয়ভাবে বাছাই।", "Picking the more constrained Concept overload cleanly.") }, { term: "Lazy Evaluation", meaning: t("প্রয়োজন (`for` / `take`) না পড়া পর্যন্ত কোনো কাজ না করা।", "Computing elements strictly on demand.") }, { term: "Template Bloat", meaning: t("অনেক ভিন্ন টাইপে ইনস্ট্যানশিয়েট করলে বাইনারি সাইজ ও কম্পাইল সময় বেড়ে যাওয়া।", "Binary growth from excessive monomorphization.") }] },
      naiveExample: { heading: t("ভুল: কনস্ট্রেইন্টহীন টেমপ্লেট ও টেম্পোরারি View", "Naive: Unconstrained Template Error Dump"), intro: t("`std::string` ভুল করে `add` টেমপ্লেটে দিলে ৫০ লাইনের এরর আসে।", "Missing Concept checks leak internal implementation errors."), lang: "c", code: `auto bad = std::string("a") | std::views::drop(1); // ok if owned; bad if func return temp!`, output: `Dangling iterator crash if backing string destroyed!`, whyItFailed: [t("টেম্পোরারি রিজাল্টকে নামযুক্ত ভেরিয়েবলে রাখো।", "Bind owners to named locals before forming views.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: Custom Concept", "Step 1: Define a Reusable Concept"), explain: t("যে কোনো কাস্টম ইন্টারফেস ৩ লাইনেই লেখা যায়।", "Check member existence and return type declaratively."), lang: "c", code: `template<typename T> concept Hashable = requires(T a) { { std::hash<T>{}(a) } -> std::convertible_to<std::size_t>; };`, output: `Clean compile-time interface contract`, breakdown: [t("ডাইনামিক vtable ছাড়াই টাইপ-সেফ কনট্রাক্ট!", "Zero-cost structural typing.")] }],
      traps: [
        { title: t("Trap 1: Dangling `std::views`", "View Over Temporary Vector"), severity: "crash", lang: "c", incorrectCode: `auto v = make_vec() | std::views::filter(even); for (int x : v) use(x);`, errorOutput: `ASan: heap-use-after-free!`, correctCode: `auto raw = make_vec(); auto v = raw | std::views::filter(even);`, explanation: t("`raw` বেঁচে থাকলে ভিউও নিরাপদ।", "Keep the owning container alive.") },
        { title: t("Trap 2: Mutating Behind Cached `filter` View", "Stale Cached `begin()` in `views::filter`"), severity: "crash", lang: "c", incorrectCode: `// Modifying source vector elements after calling filter.begin()!`, errorOutput: `Cached predicate start skips or reads invalid element!`, correctCode: `// Recreate view after mutating underlying container!`, explanation: t("`views::filter` প্রথম `begin()` ফলাফল ক্যাশ করে রাখে (`O(1)` amortized)।", "Never reuse `views::filter` across container mutations.") },
        { title: t("Trap 3: `if constexpr` Missing Else", "Both Branches Parsed Without `if constexpr`"), severity: "compile-error", lang: "c", incorrectCode: `if (std::is_integral_v<T>) return x % 2; // fails for double!`, errorOutput: `error: invalid operands to binary %`, correctCode: `if constexpr (std::is_integral_v<T>) return x % 2; else return 0;`, explanation: t("`if constexpr` অ-মিলিত ব্রাঞ্চটি ডিসকার্ড করে।", "Use `if constexpr` for type-dependent branching.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("আধুনিক C++20/23 ইন্টারভিউ প্রশ্ন:", "Deep probes:"), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** `constexpr` বনাম `consteval`। **Senior:** `views::filter` কেন `const`-iterate করা যায় না (cached `begin()` মিউটেশন!)। **Staff+:** টেমপ্লেট হেভি কোডবেসে বাইনারি সাইজ (`bloat`) ও কম্পাইল সময় কমাতে Type-Erased Core / Explicit Instantiation কীভাবে কাজ করে?", "**Senior:** Why `views::filter` isn't `const`-iterable. **Staff+:** Taming template bloat with explicit instantiation.") }], checklist: [t("টেমপ্লেট প্যারামিটারে Concept কনস্ট্রেইন্ট।", "Templates constrained with Concepts."), t("ভিউ সোর্স কন্টেইনারের লাইফটাইম চেক।", "View lifetimes verified.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Generic `clamp_sum`", "Mini Challenge: Concept-Constrained Reducer"), prompt: t("একটি `Numeric` কনসেপ্ট লিখে `std::ranges::input_range`-এর ওপর কাজ করা জেনেরিক অ্যাগ্রিগেটর বানাও।", "Write a Concept-constrained function summing any range of arithmetic values."), hint: t("`std::is_arithmetic_v<T>` দিয়ে `Numeric` কনসেপ্ট বানাও।", "Combine `std::ranges::range_value_t<R>` with `Numeric`."), lang: "c", sampleSolution: `template<typename T> concept Numeric = std::is_arithmetic_v<T>;`, variationTwists: [{ title: t("Reject `bool`", "Tighten Concept"), prompt: t("`!std::same_as<T, bool>` যোগ করে ভুল `bool` যোগফল আটকাও।", "Exclude `bool` from `Numeric`.") }, { title: t("Use `ranges::to`", "C++23 Materialize"), prompt: t("পাইপলাইন শেষে `std::ranges::to<std::vector>()` দিয়ে ফলাফল সংগ্রহ করো।", "Materialize lazily filtered results in C++23.") }] },
      nextBridge: { text: t("এবার যাও হাই-পারফরম্যান্স মাল্টিথ্রেডিংয়ে: `std::jthread`, Mutex, `std::atomic`, Memory Ordering ও False Sharing!", "Next: C++20 `std::jthread`, cooperative cancellation, atomics, memory ordering & false sharing."), nextSlug: "cpp-concurrency-jthread-atomics-memory-order", nextTitle: t("jthread, Atomics & Memory", "jthread, Atomics & Memory") },
    },
  },
];
