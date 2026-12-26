import type { LessonData } from "@/types/content";

export const RUST_TIER2_LESSONS: LessonData[] = [
  // =========================================================================
  // LESSON 62: Generics, Monomorphization, Turbofish & Const Generics
  // =========================================================================
  {
    slug: "rust-generics-monomorphization",
    stageId: 1,
    order: 62,
    rustCurriculumTier: 2,
    codeMode: "rust-only",
    title: {
      bn: "Generics, Monomorphization, Turbofish `::<T>` ও Const Generics — Zero-Cost Abstraction",
      en: "Generics, Monomorphization, Turbofish `::<T>` & Const Generics — Zero-Cost Abstractions",
    },
    shortTitle: {
      bn: "Generics & Monomorphization",
      en: "Generics & Monomorphization",
    },
    summary: {
      bn: "জেনেরিক ফাংশন, স্ট্রাক্ট ও এনাম দিয়ে ডুপ্লিকেট কোড বাদ দাও; বুঝে নাও কীভাবে Monomorphization রানটাইম খরচ শূন্য রাখে কিন্তু বাইনারি সাইজ বাড়াতে পারে; শেখো Turbofish `::<T>` আর কম্পাইল-টাইম `Matrix<T, const R: usize, const C: usize>`।",
      en: "Eliminate duplicated code with generic functions, structs, and enums; learn how monomorphization achieves zero runtime overhead at the cost of binary size; master turbofish `::<T>` and compile-time `Matrix<T, const R: usize, const C: usize>`.",
    },
    readMinutes: 18,
    difficulty: "Intermediate",
    prerequisites: ["rust-testing-tdd-cli", "memory-safety-models"],
    whyItMatters: {
      bn: "একই লজিক `i32`, `f64`, ও `&str`-এর জন্য আলাদা আলাদা লিখতে গেলে বাগও তিনবার লিখতে হয়। আবার অনেক ভাষায় জেনেরিক্স মানে বক্সিং বা রানটাইম টাইপ-ইরেজার। Rust এখানে আলাদা পথ নেয়: **Monomorphization** দিয়ে কম্পাইল-টাইমে প্রতিটি ব্যবহৃত টাইপের জন্য নিখুঁত মেশিন কোড বানায় — অর্থাৎ লেখার সময় DRY, চালানোর সময় হাতে-লেখা কোডের সমান স্পিড!",
      en: "Copy-pasting the same algorithm for `i32`, `f64`, and `&str` triples maintenance bugs. Yet in many languages, generics imply boxing or runtime overhead. Rust takes a different path: **monomorphization** stamps out specialized machine code for every concrete type at compile time—giving you reusable code that runs as fast as hand-specialized versions.",
    },
    mentalModel: {
      heading: {
        bn: "Generics হলো কম্পাইল-টাইম কুকি-কাটার: ব্যবহার অনুযায়ী আলাদা নিখুঁত কপি তৈরি হয়",
        en: "Generics Are a Compile-Time Cookie Cutter: One Specialized Copy per Concrete Type",
      },
      paragraphs: [
        {
          bn: "একটি জেনেরিক ফাংশন `fn max_item<T: PartialOrd>(items: &[T]) -> Option<&T>` লিখলে রানটাইমে কোনো 'T' থাকে না। তুমি যদি কোডে `i32` আর `&str` দিয়ে কল করো, `rustc` গোপনে দুটি আলাদা ফাংশন তৈরি করে (`max_item::<i32>` এবং `max_item::<&str>`) — এই প্রক্রিয়াটির নামই **Monomorphization**। এর ফলে কোনো ভার্চুয়াল লুকআপ বা বক্সিং খরচ নেই।",
          en: "When you write `fn max_item<T: PartialOrd>(items: &[T]) -> Option<&T>`, no abstract `T` exists at runtime. Calling it with `i32` and `&str` makes `rustc` emit two concrete functions (`max_item::<i32>` and `max_item::<&str>`). This process—**monomorphization**—removes virtual dispatch and boxing overhead completely.",
        },
        {
          bn: "তবে বিনামূল্যে কিছুই আসে না: অনেকগুলো ভিন্ন টাইপ দিয়ে বড় জেনেরিক ফাংশন কল করলে বাইনারি ফাইল বড় হয় (**binary bloat**), I-cache প্রেশার বাড়ে, এবং কম্পাইল টাইম লম্বা হয়। তাই বড় ফাংশনের জেনেরিক অংশটুকু ছোট রেখে আসল কাজটা ভেতরের নন-জেনেরিক হেল্পারে পাঠানো Rust লাইব্রেরির একটি ক্লাসিক ট্রিক।",
          en: "There is still a tradeoff: instantiating large generic functions across dozens of concrete types inflates binary size (**binary bloat**), pressures the CPU instruction cache, and slows compilation. Idiomatic Rust libraries keep generic outer wrappers thin and delegate heavy work to a non-generic inner function.",
        },
        {
          bn: "Rust-এ টাইপ ছাড়াও **কনস্ট্যান্ট ভ্যালু** (যেমন অ্যারের দৈর্ঘ্য বা ম্যাট্রিক্সের সারি-কলাম) জেনেরিক প্যারামিটার হতে পারে — একে বলে **Const Generics**: `struct Matrix<T, const R: usize, const C: usize>`। ফলে `2x3` ম্যাট্রিক্সের সাথে ভুল করে `4x2` ম্যাট্রিক্স গুণ করতে গেলে প্রোগ্রাম রান করার আগেই কম্পাইলার আটকে দেয়!",
          en: "Beyond types, Rust lets you parameterize structs and functions over **compile-time constant values** with **const generics**: `struct Matrix<T, const R: usize, const C: usize>`. Multiplying a `2x3` matrix by a `4x2` matrix stops being a runtime assertion failure and becomes an immediate compile-time type error.",
        },
      ],
      analogy: {
        bn: "একটি রেসিপি কার্ডে যদি লেখা থাকে 'ফল দিয়ে জুস বানাও' (`juice<F>`), তাহলে রান্নাঘরের কম্পাইলার আগে থেকেই আমের জন্য 'আমের জুস' আর কমলার জন্য 'কমলার জুস'-এর আলাদা লাইন বানিয়ে রাখে। পরিবেশনের সময় কোনো অনুমান করতে হয় না — তবে ৫০ রকমের ফলের জন্য মেনু বই (বাইনারি সাইজ) একটু মোটা হবে!",
        en: "Think of a template blueprint for a custom gear: instead of shipping one adjustable universal gear that slips at runtime, the factory prints an exact solid steel gear for each tooth count you order. Performance is unbeatable—you only pay in warehouse space (binary size) if you order fifty sizes.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: `let n = \"42\".parse();` লিখলে Rust কম্পাইলার কি বুঝে নেবে তুমি `i32` চাও, নাকি `rustc` থেমে যাবে?",
        en: "Predict first: if you write `let n = \"42\".parse();` without any type annotation nearby, does Rust default to `i32`, or does `rustc` reject it?",
      },
      answer: {
        bn: "`rustc` থেমে যাবে (**`E0282`: type annotations needed**)! কারণ `str::parse<F: FromStr>(&self)` জেনেরিক — `\"42\"` থেকে `u8`, `i32`, `f64`, এমনকি কাস্টম টাইপও তৈরি হতে পারে। তাই `\"42\".parse::<i32>()` (turbofish) বা `let n: i32 = \"42\".parse();` লিখতে হবে।",
        en: "`rustc` rejects it (**`E0282`: type annotations needed**)! Because `str::parse<F: FromStr>(&self)` is generic over any target implementing `FromStr`, Rust refuses to guess—fix it with turbofish `\"42\".parse::<i32>()` or `let n: i32 = ...`.",
      },
    },
    visualizerId: "byte-memory",
    visualizerIntro: {
      bn: "নিচের মেমোরি লেআউট ভিজ্যুয়ালাইজারে লক্ষ্য করো কীভাবে ভিন্ন টাইপ (`i32` = ৪ বাইট, `f64` = ৮ বাইট, বা `Matrix<f32, 2, 3>`) স্ট্যাক মেমোরিতে কোনো হিপ-বক্সিং ছাড়াই পাশাপাশি বসে থাকে।",
      en: "Use the byte-memory visualizer below to picture how monomorphized types (`i32` = 4 bytes, `f64` = 8 bytes, or `Matrix<f32, 2, 3>`) live flat and unboxed directly in contiguous memory.",
    },
    codeExample: {
      title: {
        bn: "জেনেরিক `largest`, Specialized `impl`, Turbofish ও `Matrix<T, const R, const C>`",
        en: "Generic `largest`, Specialized `impl`, Turbofish & `Matrix<T, const R, const C>`",
      },
      description: {
        bn: "একটি জেনেরিক ফাংশন, স্ট্রাক্ট, কনস্ট-জেনেরিক ম্যাট্রিক্স গুণফল (কম্পাইল-টাইম ডাইমেনশন চেকসহ) ও Turbofish ব্যবহারের পূর্ণাঙ্গ রানএবল Rust উদাহরণ।",
        en: "A runnable Rust program combining a generic slice helper, a generic struct with specialized `impl`, turbofish parsing, and const-generic matrix multiplication checked at compile time.",
      },
      c: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
// C approximates generics using preprocessor macros or void* pointers.
#include <stdio.h>
int main(void) {
    printf("Open the Rust tab for the full runnable Cargo example.\\n");
    return 0;
}`,
        note: {
          bn: "এই লেসনটি Rust-কেন্দ্রিক (`rust-only` মোডে C ট্যাব লুকানো থাকে)।",
          en: "This lesson is Rust-focused (hidden under `rust-only` mode).",
        },
        runCmd: "gcc note.c -o note && ./note",
      },
      rust: {
        code: `use std::ops::{Add, Mul};

// Generic function: monomorphized separately for each concrete T
fn largest<T: PartialOrd>(items: &[T]) -> Option<&T> {
    let (first, rest) = items.split_first()?;
    let mut best = first;
    for item in rest {
        if item > best {
            best = item;
        }
    }
    Some(best)
}

// Generic struct with two independent type parameters
#[derive(Debug)]
struct Pair<A, B> {
    first: A,
    second: B,
}

impl<A, B> Pair<A, B> {
    fn swap(self) -> Pair<B, A> {
        Pair { first: self.second, second: self.first }
    }
}

// Specialized impl: exists ONLY for Pair<f64, f64>
impl Pair<f64, f64> {
    fn distance_from_origin(&self) -> f64 {
        (self.first * self.first + self.second * self.second).sqrt()
    }
}

// Const generics: dimensions R and C are part of the type itself!
#[derive(Debug)]
struct Matrix<T, const R: usize, const C: usize> {
    data: [[T; C]; R],
}

impl<T, const R: usize, const C: usize> Matrix<T, R, C>
where
    T: Copy + Default + Add<Output = T> + Mul<Output = T>,
{
    fn multiply<const P: usize>(&self, rhs: &Matrix<T, C, P>) -> Matrix<T, R, P> {
        let mut out = [[T::default(); P]; R];
        for r in 0..R {
            for p in 0..P {
                let mut acc = T::default();
                for c in 0..C {
                    acc = acc + self.data[r][c] * rhs.data[c][p];
                }
                out[r][p] = acc;
            }
        }
        Matrix { data: out }
    }
}

fn main() {
    let nums = [14, 92, 37, 51];
    let tags = ["beta", "zeta", "alpha"];
    println!("Largest num: {:?}", largest(&nums));
    println!("Largest tag: {:?}", largest(&tags));

    // Turbofish ::<T> disambiguates generic return type
    let port = "8080".parse::<u16>().expect("valid port");
    println!("Parsed port via turbofish: {port}");

    let pt = Pair { first: 3.0_f64, second: 4.0_f64 };
    println!("Distance: {}", pt.distance_from_origin());
    println!("Swapped: {:?}", Pair { first: "id", second: 42 }.swap());

    let a = Matrix { data: [[1, 2, 3], [4, 5, 6]] }; // 2x3
    let b = Matrix { data: [[7, 8], [9, 10], [11, 12]] }; // 3x2
    let c = a.multiply(&b); // Matrix<i32, 2, 2>
    println!("2x3 * 3x2 = {:?}", c.data);
}`,
        note: {
          bn: "খেয়াল করো: `a.multiply(&b)` সিগনেচারে `a` এর কলাম `C` আর `b` এর সারি `C` একই হতে বাধ্য — ফলে ভুল ডাইমেনশনের ম্যাট্রিক্স গুণ করা কম্পাইল-টাইমেই অসম্ভব!",
          en: "Notice that `a.multiply(&b)` forces the inner dimension `C` to match at compile time—invalid matrix shapes cannot even compile.",
        },
        runCmd: "cargo run",
      },
      csharp: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
// C# JIT reifies value-type generics and shares reference-type generic code.
Console.WriteLine("Open the Rust tab for the full runnable Cargo example.");`,
        note: {
          bn: "এই লেসনটি Rust-কেন্দ্রিক (`rust-only` মোডে C# ট্যাব লুকানো থাকে)।",
          en: "This lesson is Rust-focused (hidden under `rust-only` mode).",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "Monomorphization = শূন্য রানটাইম খরচ বনাম বড় বাইনারি", en: "Monomorphization trades binary size for zero runtime cost" },
        detail: {
          bn: "প্রতিটি ব্যবহৃত কংক্রিট টাইপের জন্য আলাদা মেশিন কোড তৈরি হয়, তাই ভার্চুয়াল কল বা বক্সিং থাকে না — তবে বিশাল জেনেরিক ফাংশনে বাইনারি ব্লোট হতে পারে।",
          en: "Each concrete instantiation compiles to specialized machine code with zero indirection, though excessive instantiations grow binary size and compile time.",
        },
      },
      {
        title: { bn: "Specialized `impl` ব্লক দিয়ে টাইপ-নির্দিষ্ট ক্ষমতা যোগ করো", en: "Attach focused methods via specialized `impl` blocks" },
        detail: {
          bn: "`impl Pair<f64, f64>` কেবল `f64` পেয়ারের জন্যই `distance_from_origin` দেয়, অন্য টাইপে সেটি দেখাও যায় না।",
          en: "Methods inside `impl Pair<f64, f64>` apply strictly to that concrete combination without polluting other instantiations.",
        },
      },
      {
        title: { bn: "Turbofish `::<T>` দিয়ে `E0282` অস্পষ্টতা কাটাও", en: "Resolve `E0282` type ambiguity cleanly with turbofish `::<T>`" },
        detail: {
          bn: "কম্পাইলার নিজে অনুমান করতে না পারলে `\"42\".parse::<i32>()` বা `iter.collect::<Vec<_>>()` লিখে ঠিক টাইপটি বলে দাও।",
          en: "Whenever inference lacks context, supply the exact parameter inline with `::<T>` (and use `_` for parts Rust can still infer).",
        },
      },
      {
        title: { bn: "Const Generics দিয়ে সংখ্যাসূচক শর্ত কম্পাইল-টাইমে ধরো", en: "Encode numeric shapes in types using const generics" },
        detail: {
          bn: "`struct Matrix<T, const R: usize, const C: usize>` রানটাইম বাউন্ডস-বাগকে কম্পাইল-টাইম এররে বদলে দেয়।",
          en: "Putting array lengths or matrix dimensions into `const N: usize` catches mismatched shapes before a single instruction runs.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "জেনেরিক ইমপ্লিমেন্টেশন কৌশল", en: "Generic Compilation Strategy" },
        c: { bn: "ম্যাক্রো (`#define`) বা `_Generic` / `void*` (টাইপ সেফটি দুর্বল বা ডিবাগ কঠিন)", en: "Preprocessor macros, `_Generic`, or type-erased `void*`" },
        rust: { bn: "কম্পাইল-টাইমে Monomorphization (টাইপ-সেফ, জিরো ওভারহেড, তবে বাইনারি ব্লোটের সম্ভাবনা)", en: "Compile-time monomorphization (type-safe, zero runtime cost, potential binary bloat)" },
        csharp: { bn: "JIT-এ রিফিকেশন: ভ্যালু টাইপে আলাদা কোড, রেফারেন্স টাইপে শেয়ার্ড কোড", en: "JIT reification: specialized per value type, shared code for reference types" },
      },
      {
        label: { bn: "ডাইমেনশন / সাইজ প্যারামিটার", en: "Compile-Time Value Parameters" },
        c: { bn: "অ্যারে সাইজ ফাংশনে পাঠাতে হলে আলাদা `size_t n` রানটাইম প্যারামিটার লাগে", en: "Arrays decay to pointers; lengths pass at runtime as `size_t`" },
        rust: { bn: "নেটিভ Const Generics (`const R: usize, const C: usize`) — জিরো রানটাইম খরচ", en: "Native const generics (`const R: usize, const C: usize`) verified at compile time" },
        csharp: { bn: "সরাসরি const generic নেই (রানটাইমে `Length` / `Span<T>` চেক হয়)", en: "No native const generic type parameters (dimensions validated at runtime)" },
      },
      {
        label: { bn: "কম্পাইল টাইম ও বাইনারি সাইজ", en: "Compile Time & Binary Footprint" },
        c: { bn: "খুব দ্রুত কম্পাইল ও ছোট বাইনারি", en: "Very fast compilation and compact binaries" },
        rust: { bn: "বেশি জেনেরিক ইনস্ট্যান্সিয়েশনে কম্পাইল ধীর ও বাইনারি বড় হতে পারে", en: "Heavy generic graphs increase LLVM codegen time and binary size" },
        csharp: { bn: "কম্পাইল দ্রুত (CIL শেয়ার্ড), মেমোরি/টাইম খরচ JIT স্টেজে যায়", en: "Fast IL compile; specialization cost shifts to JIT warmup" },
      },
    ],
    quiz: [
      {
        id: "rs-t2-l1-q1",
        question: {
          bn: "Rust-এ Monomorphization বলতে ঠিক কী বোঝায়?",
          en: "What exactly does monomorphization do during Rust compilation?",
        },
        options: [
          { bn: "সব জেনেরিক টাইপকে রানটাইমে `Box<dyn Any>`-এ রূপান্তর করে", en: "Erases every generic parameter into `Box<dyn Any>` at runtime" },
          { bn: "কোডে ব্যবহৃত প্রতিটি কংক্রিট টাইপের জন্য কম্পাইল-টাইমে জেনেরিক ফাংশন বা স্ট্রাক্টের আলাদা বিশেষায়িত কোড তৈরি করে", en: "Generates specialized machine code at compile time for each concrete type actually used" },
          { bn: "একই প্রোগ্রামে সর্বোচ্চ একটি টাইপই ব্যবহার করতে দেয়", en: "Restricts each crate to instantiating a generic with only one concrete type" },
          { bn: "বাইনারি সাইজ কমাতে সব জেনেরিক ফাংশনকে ডাইনামিক লাইব্রেরিতে পাঠায়", en: "Moves all generic functions into a shared dynamic library to shrink binaries" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Monomorphization-এ কম্পাইলার প্রতিটি কংক্রিট টাইপের (`i32`, `f64`, ইত্যাদি) জন্য আলাদা কোড জেনারেট করে; ফলে রানটাইম খরচ শূন্য, কিন্তু অনেক টাইপ হলে বাইনারি বড় হয়।",
          en: "The compiler emits a concrete copy for each type instantiated, eliminating runtime dispatch at the tradeoff of potentially larger binaries.",
        },
      },
      {
        id: "rs-t2-l1-q2",
        question: {
          bn: "নিচের কোন কোডটি Turbofish (`::<T>`) সিনট্যাক্স সঠিকভাবে ব্যবহার করেছে?",
          en: "Which snippet uses valid Rust turbofish (`::<T>`) syntax?",
        },
        options: [
          { bn: "`let x = \"42\".parse<i32>();`", en: "`let x = \"42\".parse<i32>();`" },
          { bn: "`let x = \"42\".parse::<i32>();`", en: "`let x = \"42\".parse::<i32>();`" },
          { bn: "`let x = \"42\".parse::(i32)();`", en: "`let x = \"42\".parse::(i32)();`" },
          { bn: "`let x: i32 = \"42\".parse<T>();`", en: "`let x: i32 = \"42\".parse<T>();`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "এক্সপ্রেশনের ভেতরে `<` ও `>` লেস-দ্যান/গ্রেটার-দ্যান অপারেটরের সাথে সংঘর্ষ এড়াতে Rust-এ কলনের জোড়া `::` ব্যবহার করে `::<i32>` লিখতে হয় — একে বলে turbofish।",
          en: "Because `<` could otherwise parse as a comparison operator inside expressions, Rust requires `::` before `<...>` (`parse::<i32>()`).",
        },
      },
      {
        id: "rs-t2-l1-q3",
        question: {
          bn: "`fn load<P: AsRef<Path>>(path: P)` ফাংশনের ভেতরে বিশাল ফাইল-পার্সিং লজিক থাকলে বাইনারি ব্লোট কমানোর সেরা Rust প্যাটার্ন কোনটি?",
          en: "If `fn load<P: AsRef<Path>>(path: P)` contains heavy logic, what is the idiomatic Rust way to prevent binary bloat across callers passing `String`, `&str`, and `PathBuf`?",
        },
        options: [
          { bn: "ফাংশনটিকে `#[inline(always)]` মার্ক করা", en: "Mark the function `#[inline(always)]`" },
          { bn: "পাবলিক জেনেরিক ফাংশনে কেবল `path.as_ref()` করে আসল কাজটি একটি নন-জেনেরিক `fn load_inner(path: &Path)` হেল্পারে পাঠানো", en: "Keep the generic wrapper thin by calling `path.as_ref()` and delegating to a non-generic `fn load_inner(path: &Path)`" },
          { bn: "`P` কে `Box<dyn Any>`-এ ঢুকিয়ে দেওয়া", en: "Box `P` inside `Box<dyn Any>`" },
          { bn: "জেনেরিক বাদ দিয়ে শুধু `PathBuf` নেওয়া", en: "Copy every argument into a macro" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "একে বলে monomorphization de-bloating: শুধু `path.as_ref()` লাইনটি প্রতিটি টাইপের জন্য ডুপ্লিকেট হয়, আর বড় `load_inner` ফাংশনটি বাইনারিতে মাত্র একবার থাকে!",
          en: "Only the tiny `as_ref()` shim gets monomorphized per caller type, while `load_inner(&Path)` is emitted once—just like `std::fs::read`.",
        },
      },
      {
        id: "rs-t2-l1-q4",
        question: {
          bn: "`struct Matrix<T, const R: usize, const C: usize>` টাইপে `a: Matrix<i32, 2, 3>` ও `b: Matrix<i32, 4, 2>` দিয়ে `a.multiply(&b)` কল করলে কী ঘটবে?",
          en: "Given `fn multiply<const P: usize>(&self, rhs: &Matrix<T, C, P>) -> Matrix<T, R, P>`, what happens when you call `a.multiply(&b)` with `a: Matrix<i32, 2, 3>` and `b: Matrix<i32, 4, 2>`?",
        },
        options: [
          { bn: "রানটাইমে প্যানিক করবে", en: "It panics at runtime with an index-out-of-bounds error" },
          { bn: "অতিরিক্ত সারিগুলো শূন্য দিয়ে পূরণ হবে", en: "It pads missing rows with zeroes silently" },
          { bn: "কম্পাইল এরর (`E0308`): প্রত্যাশিত ছিল `Matrix<i32, 3, _>`, পাওয়া গেছে `Matrix<i32, 4, 2>`", en: "Compile error (`E0308`): expected `Matrix<i32, 3, _>`, found `Matrix<i32, 4, 2>`" },
          { bn: "`Matrix<i32, 2, 2>` তৈরি হবে", en: "It compiles and returns `Matrix<i32, 2, 2>`" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "Const generic প্যারামিটার `R` ও `C` সরাসরি টাইপের অংশ, তাই `3` এবং `4` না মিললে `rustc` রান করার আগেই `E0308` দিয়ে আটকে দেয়।",
          en: "Because `3` and `4` are part of the static types, `rustc` refuses to compile the mismatch immediately.",
        },
      },
      {
        id: "rs-t2-l1-q5",
        question: {
          bn: "`struct Pair<A, B>` এর ওপর `impl Pair<f64, f64> { fn norm(&self) -> f64 { ... } }` লেখা হলে `Pair { first: 1_i32, second: 2_i32 }.norm()` কল করলে কী হবে?",
          en: "If `impl Pair<f64, f64>` defines `norm(&self)`, what happens when you call `norm()` on `Pair { first: 1_i32, second: 2_i32 }`?",
        },
        options: [
          { bn: "`i32` স্বয়ংক্রিয়ভাবে `f64`-এ রূপান্তর হয়ে যাবে", en: "`i32` coerces automatically to `f64`" },
          { bn: "কম্পাইল এরর: `Pair<i32, i32>` টাইপে `norm` মেথডটি খুঁজে পাওয়া যায়নি", en: "Compile error: no method named `norm` found for `Pair<i32, i32>`" },
          { bn: "রানটাইমে `None` রিটার্ন করবে", en: "Returns `None` at runtime" },
          { bn: "একই `impl` ব্লকে সব টাইপ থাকলে তবেই এরর দিত", en: "Only errors inside release builds" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Specialized `impl` ব্লকের মেথড কেবল নির্দিষ্ট টাইপ কম্বিনেশনের (`Pair<f64, f64>`) ওপরই অস্তিত্ব রাখে; Rust কখনো নীরবে `i32` থেকে `f64` কনভার্ট করে না।",
          en: "Specialized `impl` blocks only attach methods to that exact type specialization, and Rust performs no implicit integer-to-float coercions.",
        },
      },
    ],
    furtherReading: [
      {
        title: "The Rust Programming Language — Chapter 10.1: Generic Data Types",
        author: "Steve Klabnik & Carol Nichols",
        section: { bn: "Generic functions, structs, enums, methods & monomorphization performance", en: "Generic functions, structs, enums, methods & monomorphization performance" },
        isFree: true,
        url: "https://doc.rust-lang.org/book/ch10-01-syntax.html",
      },
      {
        title: "The Rust Performance Book — Compile Times & Binary Size",
        author: "Nicholas Nethercote",
        section: { bn: "Managing monomorphization bloat with non-generic inner helpers", en: "Managing monomorphization bloat with non-generic inner helpers" },
        isFree: true,
        url: "https://nnethercote.github.io/perf-book/type-sizes.html",
      },
      {
        title: "Rust Compiler Error Index — E0282",
        author: "The Rust Project Developers",
        section: { bn: "Type annotations needed & turbofish disambiguation", en: "Type annotations needed & turbofish disambiguation" },
        isFree: true,
        url: "https://doc.rust-lang.org/error_codes/E0282.html",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "Generics ও Monomorphization-এর ৫টি মূল পরিভাষা",
          en: "5 Core Terms Behind Rust Generics",
        },
        intro: {
          bn: "জেনেরিক কোড পড়তে, লিখতে এবং পারফরম্যান্স টিউন করতে এই ৫টি পরিভাষা একেবারে পরিষ্কার থাকা চাই।",
          en: "Master these five terms to write reusable Rust APIs with predictable machine code output.",
        },
        terms: [
          {
            term: "Type Parameter (<T>)",
            meaning: {
              bn: "একটি প্লেসহোল্ডার নাম যা ফাংশন, স্ট্রাক্ট বা এনামকে একাধিক টাইপের সাথে কাজ করতে দেয়।",
              en: "A placeholder name allowing a function, struct, or enum to be parameterized over concrete types.",
            },
          },
          {
            term: "Monomorphization",
            meaning: {
              bn: "কম্পাইল-টাইমে জেনেরিক কোডকে ব্যবহৃত প্রতিটি কংক্রিট টাইপের জন্য আলাদা বিশেষায়িত কোডে রূপান্তর করার প্রক্রিয়া।",
              en: "Compile-time specialization turning generic code into concrete machine code for each used type.",
            },
          },
          {
            term: "Binary Bloat",
            meaning: {
              bn: "একই বড় জেনেরিক ফাংশন বহু টাইপের জন্য ডুপ্লিকেট হওয়ার ফলে এক্সিকিউটেবল ফাইল বড় হয়ে যাওয়া ও I-cache চাপ বাড়া।",
              en: "Growth in executable size (and I-cache pressure) caused by instantiating large generics across many types.",
            },
          },
          {
            term: "Turbofish (::<T>)",
            meaning: {
              bn: "ফাংশন বা মেথড কলে এক্সপ্রেশনের ভেতর জেনেরিক টাইপ আর্গুমেন্ট স্পষ্ট করে দেওয়ার সিনট্যাক্স।",
              en: "Inline syntax (`::<T>`) specifying generic type arguments inside an expression when inference needs help.",
            },
          },
          {
            term: "Const Generic (const N: usize)",
            meaning: {
              bn: "টাইপের বদলে একটি কম্পাইল-টাইম ধ্রুবক মানকে জেনেরিক প্যারামিটার হিসেবে গ্রহণ করার Rust সুবিধা।",
              en: "A generic parameter ranging over compile-time constant values rather than types.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "ভুল পদ্ধতি: প্রতিটি টাইপের জন্য ফাংশন কপি-পেস্ট করা",
          en: "Anti-Pattern: Copy-Pasting Identical Functions per Type",
        },
        intro: {
          bn: "জেনেরিক্স ছাড়া `i32` ও `f64`-এর জন্য আলাদা ফাংশন লিখলে প্রতিটি নতুন টাইপে একই বাগ আবার কপি হয়ে যায়।",
          en: "Without generics, every numeric or string type duplicates the same loop—and every off-by-one bug along with it.",
        },
        lang: "rust",
        code: `fn largest_i32(list: &[i32]) -> i32 {
    let mut max = list[0]; // Panics on empty slice!
    for &item in list {
        if item > max { max = item; }
    }
    max
}

fn largest_char(list: &[char]) -> char {
    let mut max = list[0]; // Same bug duplicated!
    for &item in list {
        if item > max { max = item; }
    }
    max
}

fn main() {
    println!("{} {}", largest_i32(&[3, 9, 2]), largest_char(&['a', 'z', 'm']));
}`,
        output: `9 z`,
        whyItFailed: [
          {
            bn: "খালি স্লাইসে প্যানিক করার বাগটি সমাধান করতে গেলে প্রতিটি কপি আলাদা করে এডিট করতে হবে।",
            en: "Fixing the empty-slice panic requires updating every single duplicated function separately.",
          },
          {
            bn: "নতুন টাইপ (যেমন `u64` বা `&str`) এলেই কোডবেস অযথা ফুলে-ফেঁপে উঠবে।",
            en: "Adding `u64`, `f64`, or `&str` endlessly multiplies boilerplate without adding new logic.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: একটি জেনেরিক ফাংশন ও `Option<&T>` দিয়ে নিরাপদ করা",
            en: "Step 1: Unify With a Generic Function Returning `Option<&T>`",
          },
          explain: {
            bn: "`T: PartialOrd` বাউন্ড দিয়ে একবারেই সব তুলনাযোগ্য টাইপের জন্য কাজ সেরে ফেলো — আর কপি না করে `&T` রিটার্ন করো।",
            en: "Use `T: PartialOrd` so any comparable type works without copying values, returning `None` safely for empty slices.",
          },
          lang: "rust",
          code: `fn largest<T: PartialOrd>(items: &[T]) -> Option<&T> {
    let (first, rest) = items.split_first()?;
    let mut max = first;
    for item in rest {
        if item > max {
            max = item;
        }
    }
    Some(max)
}

fn main() {
    let empty: [i32; 0] = [];
    println!("{:?} {:?}", largest(&[3, 9, 2]), largest(&empty));
    println!("{:?}", largest(&['a', 'z', 'm']));
}`,
          output: `Some(9) None
Some('z')`,
          breakdown: [
            {
              bn: "`split_first()?` খালি স্লাইস হলেই `None` রিটার্ন করে — প্যানিকের কোনো সুযোগ নেই।",
              en: "`split_first()?` cleanly returns `None` on empty slices with zero panicking index math.",
            },
            {
              bn: "কম্পাইলার এখানে `largest::<i32>` এবং `largest::<char>` নামে দুটি আলাদা মেশিন-কোড ফাংশন তৈরি করবে।",
              en: "Monomorphization generates `largest::<i32>` and `largest::<char>` separately, matching hand-written speed.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: জেনেরিক `struct`, `enum` ও Specialized `impl`",
            en: "Step 2: Generic `struct`, `enum` & Specialized `impl`",
          },
          explain: {
            bn: "ডোমেইন র‍্যাপার বানাতে জেনেরিক `struct`/`enum` ব্যবহার করো এবং চাইলে কেবল একটি নির্দিষ্ট টাইপের জন্য মেথড যোগ করো।",
            en: "Combine generic container types with an `impl` targeting a single concrete type when specialized math makes sense.",
          },
          lang: "rust",
          code: `#[derive(Debug)]
struct Sample<T> {
    label: &'static str,
    value: T,
}

impl<T> Sample<T> {
    fn map<U>(self, f: impl FnOnce(T) -> U) -> Sample<U> {
        Sample { label: self.label, value: f(self.value) }
    }
}

impl Sample<f64> {
    fn rounded(&self) -> i64 {
        self.value.round() as i64
    }
}

fn main() {
    let temp = Sample { label: "cpu_c", value: 64.7_f64 };
    println!("Rounded: {}", temp.rounded());
    let text = temp.map(|v| format!("{v:.1}C"));
    println!("Mapped: {:?}", text);
}`,
          output: `Rounded: 65
Mapped: Sample { label: "cpu_c", value: "64.7C" }`,
          breakdown: [
            {
              bn: "`map` মেথডটি নিজেই আরেকটি জেনেরিক প্যারামিটার `U` নেয়, তাই `Sample<f64>` সরাসরি `Sample<String>` হয়ে যায়।",
              en: "The method-level generic `U` transforms `Sample<f64>` into `Sample<String>` with full type safety.",
            },
            {
              bn: "`rounded()` শুধু `Sample<f64>`-এর জন্য আছে, `Sample<String>`-এ এটি কল করা যাবে না।",
              en: "`rounded()` exists strictly on `Sample<f64>` and cannot accidentally be called on `Sample<String>`.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: Turbofish `::<T>` দিয়ে ইনফারেন্স গাইড করা",
            en: "Step 3: Disambiguate Type Inference With Turbofish `::<T>`",
          },
          explain: {
            bn: "যেসব API-তে আউটপুট টাইপ ইনপুট থেকে বোঝা যায় না (`parse`, `collect`, `size_of`), সেখানে `::<T>` স্পষ্টতা দেয়।",
            en: "Use `::<T>` whenever a generic function cannot infer its type parameters from arguments alone.",
          },
          lang: "rust",
          code: `fn main() {
    let raw = ["10", "25", "40"];
    let parsed = raw
        .iter()
        .map(|s| s.parse::<i32>().expect("number"))
        .collect::<Vec<_>>(); // _ lets Rust infer i32 from map!

    let bytes = std::mem::size_of::<i32>();
    println!("Parsed {:?}, size_of i32 = {} bytes", parsed, bytes);
}`,
          output: `Parsed [10, 25, 40], size_of i32 = 4 bytes`,
          breakdown: [
            {
              bn: "`collect::<Vec<_>>()` খুবই ইডিওম্যাটিক: কন্টেইনার যে `Vec` তা বলে দিলে ভেতরের `i32` কম্পাইলার নিজেই বের করে নেয়।",
              en: "Partial turbofish `Vec<_>` specifies the container while letting inference fill in the element type `i32`.",
            },
            {
              bn: "`size_of::<i32>()`-এ কোনো আর্গুমেন্ট নেই, তাই সেখানে turbofish বাধ্যতামূলক।",
              en: "`size_of::<i32>()` takes zero arguments, making turbofish mandatory.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: Const Generics — `Matrix<T, const R: usize, const C: usize>`",
            en: "Step 4: Const Generics — Compile-Time Shapes in `Matrix<T, R, C>`",
          },
          explain: {
            bn: "হিপ অ্যালোকেশন (`Vec<Vec<T>>`) বাদ দিয়ে স্ট্যাকেই ফিক্সড-সাইজ `Matrix` রাখো এবং কম্পাইল-টাইমে সারি-কলাম মিলিয়ে নাও।",
            en: "Replace jagged heap `Vec<Vec<T>>` with a contiguous stack array parameterized by compile-time `R` and `C`.",
          },
          lang: "rust",
          code: `#[derive(Debug)]
struct Matrix<T, const R: usize, const C: usize> {
    data: [[T; C]; R],
}

impl<T: Copy + Default, const R: usize, const C: usize> Matrix<T, R, C> {
    fn transpose(&self) -> Matrix<T, C, R> {
        let mut out = [[T::default(); R]; C];
        for r in 0..R {
            for c in 0..C {
                out[c][r] = self.data[r][c];
            }
        }
        Matrix { data: out }
    }
}

fn main() {
    let m: Matrix<i32, 2, 3> = Matrix { data: [[1, 2, 3], [4, 5, 6]] };
    let t: Matrix<i32, 3, 2> = m.transpose();
    println!("Transposed 3x2: {:?}", t.data);
}`,
          output: `Transposed 3x2: [[1, 4], [2, 5], [3, 6]]`,
          breakdown: [
            {
              bn: "`transpose` সিগনেচারেই বলে দেয় `Matrix<T, R, C>` বদলে `Matrix<T, C, R>` হবে — উল্টো লিখলে কম্পাইল হবে না।",
              en: "The signature guarantees `2x3` transposes strictly into `3x2`, backed by contiguous stack memory.",
            },
            {
              bn: "কোনো `malloc`/হিপ অ্যালোকেশন নেই; `[[i32; 3]; 2]` সরাসরি ২৪ বাইট একটানা মেমোরিতে থাকে।",
              en: "Zero heap allocations: `[[i32; 3]; 2]` packs into 24 contiguous bytes with great cache locality.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "৪টি Generics সিম্বল যেগুলো প্রায়ই বিভ্রান্তি তৈরি করে",
          en: "4 Generics Symbols That Often Trip Beginners",
        },
        items: [
          {
            symbol: "::<T>",
            context: { bn: "মেথড বা ফাংশন কলে (turbofish)", en: "In expression/call position" },
            meaning: {
              bn: "`<` অপারেটরের সাথে সংঘর্ষ এড়াতে এক্সপ্রেশনে জেনেরিক টাইপ দিতে `::` সামনে বসানো হয়।",
              en: "Disambiguates generic arguments from the less-than operator inside expressions.",
            },
          },
          {
            symbol: "impl<T> Type<T>",
            context: { bn: "`impl`-এর পরে `<T>` বনাম `Type<T>`", en: "Declaring vs using a type parameter" },
            meaning: {
              bn: "প্রথম `<T>` নতুন জেনেরিক প্যারামিটার ঘোষণা করে; দ্বিতীয় `<T>` সেটিকে টাইপে ব্যবহার করে।",
              en: "The `<T>` right after `impl` introduces the parameter; the one on `Type<T>` applies it.",
            },
          },
          {
            symbol: "const R: usize",
            context: { bn: "Const generic প্যারামিটার লিস্টে", en: "In generic parameter list" },
            meaning: {
              bn: "এটি কোনো টাইপ নয়, বরং কম্পাইল-টাইমে জানা একটি ধ্রুবক মান (`usize`, `bool`, `char`, বা ইন্টিজার)।",
              en: "Declares a compile-time constant parameter rather than a type placeholder.",
            },
          },
          {
            symbol: "Vec<_>",
            context: { bn: "আংশিক turbofish-এ", en: "Partial type placeholder" },
            meaning: {
              bn: "আন্ডারস্কোর `_` কম্পাইলারকে বলে: 'বাইরের কন্টেইনার `Vec` নিশ্চিত, ভেতরের এলিমেন্ট টাইপ তুমি নিজে অনুমান করো'।",
              en: "Asks `rustc` to infer that specific type slot while locking in the surrounding wrapper.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "\"42\".parse::<i32>()",
          type: "Result<i32, ParseIntError>",
          value: "Ok(42)",
          explanation: {
            bn: "Turbofish সরাসরি `FromStr` ট্রেইটের টার্গেট টাইপ `i32` নির্ধারণ করে দেয়।",
            en: "Selects `i32`'s `FromStr` implementation unambiguously inside an expression.",
          },
        },
        {
          expr: "std::mem::size_of::<Matrix<i32, 2, 3>>()",
          type: "usize",
          value: "24",
          explanation: {
            bn: "২ × ৩ = ৬টি `i32` (প্রতিটি ৪ বাইট) — কোনো পয়েন্টার বা হেডার ওভারহেড ছাড়াই ২৪ বাইট।",
            en: "6 elements times 4 bytes = 24 bytes flat, zero heap pointer or length header overhead.",
          },
        },
        {
          expr: "Vec::<u8>::with_capacity(64)",
          type: "Vec<u8>",
          value: "len=0, cap=64",
          explanation: {
            bn: "এখনো কোনো এলিমেন্ট push না করলেও turbofish দিয়ে আগেই `u8` ভেক্টরের টাইপ ও ক্যাপাসিটি বলে দেওয়া যায়।",
            en: "Declares the element type up front on an associated function call before pushing items.",
          },
        },
        {
          expr: "items.iter().collect::<Vec<_>>()",
          type: "Vec<&T>",
          value: "collected slice refs",
          explanation: {
            bn: "বাইরের কালেকশন `Vec` ঠিক করে দিয়ে ভেতরের আইটেম টাইপ ইনফারেন্সের ওপর ছেড়ে দেয়।",
            en: "Fixes the collection target to `Vec` while letting Rust infer the item type.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "Generics-এ যে ৩টি কম্পাইল এরর সবচেয়ে বেশি আসে",
        en: "3 Real `rustc` Errors When Writing Generics",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: Trait Bound ছাড়াই `>` বা `+` ব্যবহার (`E0369`)",
            en: "Trap 1: Comparing Unbounded `T` Without `PartialOrd` (`E0369`)",
          },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `fn larger<T>(a: T, b: T) -> T {
    if a > b { a } else { b }
}`,
          errorOutput: `error[E0369]: binary operation \`>\` cannot be applied to type \`T\`
 --> src/main.rs:2:10
  |
2 |     if a > b { a } else { b }
  |        - ^ - T
  |        |
  |        T
  |
help: consider restricting type parameter \`T\` with trait \`PartialOrd\`
  |
1 | fn larger<T: PartialOrd>(a: T, b: T) -> T {
  |            ++++++++++++`,
          correctCode: `fn larger<T: PartialOrd>(a: T, b: T) -> T {
    if a > b { a } else { b }
}`,
          explanation: {
            bn: "C++ টেমপ্লেটের মতো Rust জেনেরিক বডি ইনস্ট্যান্সিয়েশনের সময় চেক করে না; বরং ঘোষণার সময়ই চুক্তি (`T: PartialOrd`) যাচাই করে নেয়।",
            en: "Unlike C++ templates, Rust type-checks generic bodies against their declared bounds immediately, catching missing capabilities up front.",
          },
        },
        {
          title: {
            bn: "Trap 2: Turbofish ছাড়া অস্পষ্ট `.parse()` বা `.collect()` (`E0282`)",
            en: "Trap 2: Calling `.parse()` Without Enough Type Context (`E0282`)",
          },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `fn main() {
    let val = "123".parse().unwrap();
    println!("{val}");
}`,
          errorOutput: `error[E0282]: type annotations needed
 --> src/main.rs:2:9
  |
2 |     let val = "123".parse().unwrap();
  |         ^^^
  |
help: consider giving \`val\` an explicit type
  |
2 |     let val: /* Type */ = "123".parse().unwrap();
  |            ++++++++++++`,
          correctCode: `fn main() {
    let val = "123".parse::<i32>().unwrap();
    println!("{val}");
}`,
          explanation: {
            bn: "`Display` অনেক টাইপই ইমপ্লিমেন্ট করে, তাই `println!(\"{val}\")` দেখে কম্পাইলার বুঝতে পারে না `val` কি `i32` নাকি `f64`। Turbofish এই অস্পষ্টতা দূর করে।",
            en: "Because many parsed types implement `Display`, `rustc` needs either a variable annotation or `::<i32>` turbofish.",
          },
        },
        {
          title: {
            bn: "Trap 3: Const Generic ম্যাট্রিক্সে ভুল ডাইমেনশন (`E0308`)",
            en: "Trap 3: Mismatched Const Generic Dimensions (`E0308`)",
          },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `struct Matrix<const R: usize, const C: usize>([[i32; C]; R]);

fn dot_shape<const R: usize, const C: usize, const P: usize>(
    _a: &Matrix<R, C>,
    _b: &Matrix<C, P>,
) {}

fn main() {
    let a = Matrix([[1, 2, 3]; 2]); // 2x3
    let b = Matrix([[1, 2]; 4]);    // 4x2 (mismatch!)
    dot_shape(&a, &b);
}`,
          errorOutput: `error[E0308]: mismatched types
  --> src/main.rs:11:19
   |
11 |     dot_shape(&a, &b);
   |     ---------     ^^ expected \`3\`, found \`4\`
   |     |
   |     arguments to this function are incorrect`,
          correctCode: `struct Matrix<const R: usize, const C: usize>([[i32; C]; R]);

fn dot_shape<const R: usize, const C: usize, const P: usize>(
    _a: &Matrix<R, C>,
    _b: &Matrix<C, P>,
) {}

fn main() {
    let a = Matrix([[1, 2, 3]; 2]); // 2x3
    let b = Matrix([[1, 2]; 3]);    // 3x2 (valid!)
    dot_shape(&a, &b);
}`,
          explanation: {
            bn: "`3` আর `4` সরাসরি টাইপ সিস্টেমে যাচাই হওয়ায় রানটাইম অ্যারের ইনডেক্স বাগ হওয়ার কোনো সুযোগই নেই।",
            en: "Because `3` and `4` are part of the static types, mismatched shapes fail instantly at compile time.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "প্রোডাকশন ইনসাইট: Monomorphization De-bloating ও I-Cache",
          en: "Production Insight: Controlling Monomorphization Bloat",
        },
        intro: {
          bn: "`std::fs::read` বা বড় Rust লাইব্রেরিগুলো কীভাবে জেনেরিক API-এর আরাম রেখেও বাইনারি ছোট ও দ্রুত রাখে তা দেখো।",
          en: "See the exact inner-function pattern used across `std` and high-performance Rust crates to keep generic APIs ergonomic *and* compact.",
        },
        blocks: [
          {
            title: {
              bn: "১. Thin Generic Wrapper + Non-Generic Inner Function",
              en: "1. Thin Generic Wrapper + Non-Generic Inner Function",
            },
            body: {
              bn: "বাইরের `pub fn read_trimmed<P: AsRef<Path>>(path: P)` কেবল `path.as_ref()` করে আসল কাজটি নন-জেনেরিক `read_trimmed_inner(path: &Path)`-এ পাঠায়। ১০০টি ভিন্ন টাইপ দিয়ে কল করলেও মূল লজিক বাইনারিতে মাত্র একবারই কম্পাইল হয়!",
              en: "Callers may pass `&str`, `String`, `PathBuf`, or `&Path`, yet only the one-line `as_ref()` shim gets monomorphized; the heavy logic lives once in `read_trimmed_inner`.",
            },
            lang: "rust",
            code: `use std::{fs, io, path::Path};

pub fn read_trimmed<P: AsRef<Path>>(path: P) -> io::Result<String> {
    read_trimmed_inner(path.as_ref())
}

fn read_trimmed_inner(path: &Path) -> io::Result<String> {
    Ok(fs::read_to_string(path)?.trim().to_owned())
}`,
          },
          {
            title: {
              bn: "২. কখন Monomorphization বনাম `dyn Trait`?",
              en: "2. Measuring Binary Size vs Runtime Hot Paths",
            },
            body: {
              bn: "টাইট লুপ ও ছোট ফাংশনের (যেমন ইটারেটর অ্যাডাপ্টার) জন্য Monomorphization অবিশ্বাস্য দ্রুত (LLVM ইনলাইন করতে পারে)। কিন্তু বড় I/O ফাংশন বা প্লাগইন সিস্টেমে `cargo bloat` দিয়ে সাইজ মেপে নন-জেনেরিক হেল্পার বা পরের লেসনের `dyn Trait` বেছে নেওয়া উচিত।",
              en: "Keep generics in hot loops where LLVM inlining unlocks SIMD and vectorization. For cold setup code or huge parsing routines, inspect bloat with `cargo bloat` and factor out non-generic helpers or `dyn Trait`.",
            },
          },
        ],
        checklist: [
          {
            bn: "অ্যালগরিদম একাধিক টাইপে একই হলে কপি-পেস্ট না করে জেনেরিক `<T>` ও যথাযথ trait bound ব্যবহার করো।",
            en: "Deduplicate identical logic across types with `<T>` and minimal trait bounds.",
          },
          {
            bn: "বড় জেনেরিক ফাংশনের (`P: AsRef<Path>` ইত্যাদি) ভেতরে নন-জেনেরিক `inner` হেল্পার রেখে বাইনারি ব্লোট কমাও।",
            en: "Delegate heavy work in generic wrappers to a non-generic inner function to curb binary bloat.",
          },
          {
            bn: "টাইপ ইনফারেন্স আটকে গেলে (`E0282`) পুরো লাইন জটিল না করে `::<T>` বা `Vec<_>` turbofish দাও।",
            en: "Prefer concise turbofish (`parse::<i32>()`, `collect::<Vec<_>>()`) when inference is ambiguous.",
          },
          {
            bn: "ফিক্সড-সাইজ বাফার বা ম্যাট্রিক্সে রানটাইম চেকের বদলে Const Generics (`const N: usize`) বিবেচনা করো।",
            en: "Reach for const generics (`const N: usize`) when dimensions are known at compile time.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: জেনেরিক `RingBuffer<T, const N: usize>` লেখো",
          en: "Mini Challenge: Build a Fixed-Size `Stack<T, const N: usize>`",
        },
        prompt: {
          bn: "Const generics ব্যবহার করে একটি `struct FixedStack<T, const N: usize>` বানাও যেখানে `items: [Option<T>; N]` এবং `len: usize` থাকবে। `push(&mut self, item: T) -> Result<(), T>` এবং `pop(&mut self) -> Option<T>` মেথড দুটি ইমপ্লিমেন্ট করো।",
          en: "Implement `struct FixedStack<T, const N: usize>` backed by `items: [Option<T>; N]` and `len: usize`, exposing `new()`, `push(&mut self, item: T) -> Result<(), T>`, and `pop(&mut self) -> Option<T>`.",
        },
        hint: {
          bn: "`push`-এ `self.len == N` হলে `Err(item)` রিটার্ন করো। `pop`-এ `self.items[self.len].take()` ব্যবহার করলে `Option<T>` থেকে ভ্যালু মুভ হয়ে `None` বসে যায় (`T: Copy` লাগবে না!)।",
          en: "Use `std::array::from_fn(|_| None)` inside `new()` and `self.items[self.len].take()` inside `pop()` so `T` does not need to be `Copy`.",
        },
        lang: "rust",
        sampleSolution: `#[derive(Debug)]
struct FixedStack<T, const N: usize> {
    items: [Option<T>; N],
    len: usize,
}

impl<T, const N: usize> FixedStack<T, N> {
    fn new() -> Self {
        Self {
            items: std::array::from_fn(|_| None),
            len: 0,
        }
    }

    fn push(&mut self, item: T) -> Result<(), T> {
        if self.len == N {
            return Err(item);
        }
        self.items[self.len] = Some(item);
        self.len += 1;
        Ok(())
    }

    fn pop(&mut self) -> Option<T> {
        if self.len == 0 {
            return None;
        }
        self.len -= 1;
        self.items[self.len].take()
    }
}

fn main() {
    let mut s = FixedStack::<&str, 2>::new();
    assert_eq!(s.push("first"), Ok(()));
    assert_eq!(s.push("second"), Ok(()));
    assert_eq!(s.push("overflow"), Err("overflow"));
    println!("Popped: {:?}, {:?}", s.pop(), s.pop());
}`,
      },
      nextBridge: {
        text: {
          bn: "তুমি শিখে ফেলেছো কীভাবে Generics ও Monomorphization দিয়ে কম্পাইল-টাইমে বিশেষায়িত কোড তৈরি হয়। এবার পরের ধাপ: **Traits** দিয়ে আচরণের চুক্তি তৈরি করা এবং **Static Dispatch (`impl Trait`) বনাম Dynamic Dispatch (`dyn Trait` ফ্যাট পয়েন্টার ও `E0038`)** বোঝা!",
          en: "You now know how generics specialize code at compile time. Next up: defining shared contracts with **traits**, comparing static dispatch (`impl Trait`) vs **dynamic dispatch (`dyn Trait` fat pointers)**, and understanding **`E0038` dyn-compatibility**!",
        },
        nextSlug: "rust-traits-dyn-dispatch",
        nextTitle: {
          bn: "Traits, `dyn Trait` ফ্যাট পয়েন্টার ও `E0038`",
          en: "Traits, `dyn Trait` & Dyn-Compatibility",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 63: Traits, Trait Bounds, Blanket Impls, impl Trait vs dyn Trait
  // =========================================================================
  {
    slug: "rust-traits-dyn-dispatch",
    stageId: 1,
    order: 63,
    rustCurriculumTier: 2,
    codeMode: "rust-only",
    title: {
      bn: "Traits, `impl Trait` বনাম `dyn Trait` ফ্যাট পয়েন্টার এবং `E0038` Dyn-Compatibility",
      en: "Traits, `impl Trait` vs `dyn Trait` Fat Pointers & `E0038` Dyn-Compatibility",
    },
    shortTitle: {
      bn: "Traits & dyn Dispatch",
      en: "Traits & dyn Dispatch",
    },
    summary: {
      bn: "Trait, `where` bound, blanket impl, ও associated types বনাম generic params আয়ত্ত করো; হাতে-কলমে বুঝে নাও স্ট্যাটিক ডিসপ্যাচ (`impl Trait`) বনাম ডাইনামিক ডিসপ্যাচ (`dyn Trait` = data ptr + vtable ptr) এবং `E0038` dyn-compatibility (আগের 'object safety') নিয়ম।",
      en: "Master traits, `where` bounds, blanket impls, and associated types vs generic parameters; contrast static dispatch (`impl Trait`) with dynamic dispatch (`dyn Trait` fat pointers: data ptr + vtable ptr) and understand `E0038` dyn-compatibility (formerly object safety).",
    },
    readMinutes: 19,
    difficulty: "Intermediate",
    prerequisites: ["rust-generics-monomorphization"],
    whyItMatters: {
      bn: "Rust-এ ক্লাস ইনহেরিট্যান্স নেই — এখানে সমস্ত পলিমরফিজম ও প্লাগইন আর্কিটেকচার গড়ে ওঠে **Traits** এর ওপর। কখন `impl Trait` (ফাস্ট, ইনলাইনড, একই টাইপ) ব্যবহার করবে আর কখন `Box<dyn Trait>` (ভিন্ন ভিন্ন টাইপ একই `Vec`-এ, রানটাইম vtable) — এই সিদ্ধান্তটাই ভালো Rust সিস্টেম ডিজাইনের মূল চাবিকাঠি।",
      en: "Rust replaces class inheritance with **traits**. Knowing when to choose static dispatch (`impl Trait`—fast, inlined, single concrete type) versus dynamic dispatch (`Box<dyn Trait>`—heterogeneous collections via runtime vtable) is essential for real-world Rust architecture.",
    },
    mentalModel: {
      heading: {
        bn: "`impl Trait` মানে কম্পাইল-টাইমে জানা একক টাইপ; `dyn Trait` মানে ১৬-বাইটের ফ্যাট পয়েন্টার (ডেটা + vtable)",
        en: "`impl Trait` Is One Static Concrete Type; `dyn Trait` Is a Fat Pointer (Data Ptr + Vtable Ptr)",
      },
      paragraphs: [
        {
          bn: "একটি **Trait** হলো আচরণের চুক্তি — অনেকটা C# interface-এর মতো, তবে এতে **default method** থাকতে পারে এবং অন্য ক্র্যাটের/বিদ্যমান টাইপের ওপরও (coherence রুল মেনে) ইমপ্লিমেন্ট করা যায়। এমনকি **Blanket Implementation** দিয়ে একটি শর্ত পূরণকারী *সব* টাইপকে একসাথে নতুন ক্ষমতা দেওয়া যায় (যেমন `impl<T: Display> ToString for T`)।",
          en: "A **trait** defines shared behavior with optional default methods, and—unlike interfaces—can be implemented retroactively for existing types (subject to coherence rules). **Blanket implementations** such as `impl<T: Display> ToString for T` grant capabilities to every matching type in one stroke.",
        },
        {
          bn: "ট্রেইটের আউটপুট টাইপ ঠিক করতে দুটি পথ আছে: **Associated Type** (`type Item;` — প্রতিটি টাইপের জন্য *ঠিক একটি* স্বাভাবিক ইমপ্লিমেন্টেশন, যেমন `Iterator`) বনাম **Generic Trait Parameter** (`trait Convert<T>` — একই টাইপ একাধিক `T`-এর জন্য ইমপ্লিমেন্ট করতে পারে, যেমন `From<i32>` এবং `From<&str>`)।",
          en: "Use an **associated type** (`type Item;`) when each concrete type has one natural implementation (like `Iterator`). Use a **generic trait parameter** (`trait From<T>`) when the same type should implement the trait multiple times for different target/source types.",
        },
        {
          bn: "ভিন্ন ভিন্ন টাইপকে (যেমন `EmailNotifier` এবং `SmsNotifier`) একই `Vec<Box<dyn Notifier>>`-এ রাখতে গেলে **Dynamic Dispatch** লাগে। `&dyn Trait` বা `Box<dyn Trait>` ৬৪-বিটে একটি **ফ্যাট পয়েন্টার (১৬ বাইট)**: প্রথম ৮ বাইট আসল ডেটার পয়েন্টার, পরের ৮ বাইট **vtable** (মেথডগুলোর ফাংশন পয়েন্টার টেবিল)-এর পয়েন্টার। আর যেসব ট্রেইট দিয়ে vtable বানানো যায় না (যেমন জেনেরিক মেথড বা `-> Self`), তাদের ক্ষেত্রেই `rustc` **`E0038` (not dyn-compatible, আগে 'object-safe' বলা হতো)** এরর দেয়!",
          en: "To store heterogeneous types (`EmailNotifier`, `SmsNotifier`) inside one `Vec<Box<dyn Notifier>>`, Rust uses **dynamic dispatch**. On 64-bit platforms, `&dyn Trait` and `Box<dyn Trait>` are **16-byte fat pointers**: one 8-byte data pointer plus one 8-byte **vtable** pointer listing function pointers for the trait's methods. Traits that cannot form a vtable (e.g., generic methods or returning bare `Self`) fail with **`E0038` — not dyn-compatible** (formerly termed *object-safe*).",
        },
      ],
      analogy: {
        bn: "`impl Trait` হলো সরাসরি কোনো স্পেশালিস্টের মোবাইল নাম্বার সেভ করে রাখা — সাথে সাথে কল লেগে যায় (কোনো রিসেপশনিস্ট নেই)। আর `dyn Trait` হলো একজন ক্লার্কের হাতে দুটি কার্ড দেওয়া: একটি ডেটা-রুমের চাবি (data ptr), আরেকটি সার্ভিস মেনু (vtable ptr) — রানটাইমে মেনু দেখে ঠিক মেথডটি কল হয়।",
        en: "Static dispatch (`impl Trait`) is calling a specialist directly on speed dial. Dynamic dispatch (`dyn Trait`) is handing a receptionist a badge pointing to the object (`data ptr`) and a directory card listing its operations (`vtable ptr`).",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: `trait Clone` স্ট্যান্ডার্ড লাইব্রেরিতে আছে (`fn clone(&self) -> Self`)। তুমি কি `let items: Vec<Box<dyn Clone>> = vec![];` লিখতে পারবে?",
        en: "Predict first: `Clone` is in Rust's standard library (`fn clone(&self) -> Self`). Can you compile `let items: Vec<Box<dyn Clone>> = vec![];`?",
      },
      answer: {
        bn: "না! কম্পাইল এরর (**`E0038`: the trait `Clone` is not dyn compatible** — আগে বলা হতো not object safe)। কারণ `clone(&self) -> Self` রিটার্ন টাইপ `Self` স্ট্যাকে রিটার্ন করতে সাইজ জানতে হয়, আর `dyn Clone` এর কংক্রিট সাইজ রানটাইম vtable-এ অজানা!",
        en: "No! Compile error (**`E0038`: the trait `Clone` is not dyn compatible**, formerly *not object-safe*). Returning `Self` by value requires knowing its concrete compile-time size, which `dyn Clone` erases.",
      },
    },
    visualizerId: "architecture-layers",
    visualizerIntro: {
      bn: "নিচের আর্কিটেকচার লেয়ার ভিজ্যুয়ালাইজারে লক্ষ্য করো কীভাবে ডোমেইন লজিক কংক্রিট ইমেইল বা SMS প্রোভাইডারের বদলে একটি `Notifier` ট্রেইট (পোর্ট/ইন্টারফেস)-এর ওপর নির্ভর করে।",
      en: "Use the architecture-layers visualizer below to see how decoupling business logic behind a `Notifier` trait boundary keeps concrete adapters swappable.",
    },
    codeExample: {
      title: {
        bn: "ট্রেইট, Blanket `impl`, Associated Type, `impl Trait` ও `Vec<Box<dyn Notifier>>`",
        en: "Traits, Blanket `impl`, Associated Types, `impl Trait` & `Vec<Box<dyn Notifier>>`",
      },
      description: {
        bn: "স্ট্যাটিক ডিসপ্যাচ (`impl Notifier`), ডাইনামিক ডিসপ্যাচ (`Box<dyn Notifier>` ফ্যাট পয়েন্টার সাইজ প্রিন্টসহ), associated type ও blanket implementation একসাথে।",
        en: "A complete runnable Rust program demonstrating traits with default methods, blanket implementations, associated types, static vs dynamic dispatch, and the exact 16-byte size of `&dyn Notifier`.",
      },
      c: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
// C builds dynamic dispatch manually using structs of function pointers (vtables).
#include <stdio.h>
int main(void) {
    printf("Open the Rust tab for the full runnable Cargo example.\\n");
    return 0;
}`,
        note: {
          bn: "এই লেসনটি Rust-কেন্দ্রিক (`rust-only` মোডে C ট্যাব লুকানো থাকে)।",
          en: "This lesson is Rust-focused (hidden under `rust-only` mode).",
        },
        runCmd: "gcc note.c -o note && ./note",
      },
      rust: {
        code: `use std::fmt::Display;
use std::mem::size_of;

trait Notifier {
    fn channel(&self) -> &str;
    fn send(&self, msg: &str);

    // Default method reusing required methods
    fn send_alert(&self, code: u16, msg: &str) {
        self.send(&format!("[ALERT {code}] {msg}"));
    }
}

struct Email { address: String }
struct Sms { phone: String }

impl Notifier for Email {
    fn channel(&self) -> &str { "email" }
    fn send(&self, msg: &str) {
        println!("Email -> {}: {msg}", self.address);
    }
}

impl Notifier for Sms {
    fn channel(&self) -> &str { "sms" }
    fn send(&self, msg: &str) {
        println!("SMS   -> {}: {msg}", self.phone);
    }
}

// Blanket impl: gives audit_line() to EVERY type implementing Display
trait Auditable {
    fn audit_line(&self) -> String;
}

impl<T: Display> Auditable for T {
    fn audit_line(&self) -> String {
        format!("audit={self}")
    }
}

// Associated type: one canonical Output per parser
trait PacketParser {
    type Output;
    fn parse(&self, raw: &str) -> Option<Self::Output>;
}

struct PortParser;
impl PacketParser for PortParser {
    type Output = u16;
    fn parse(&self, raw: &str) -> Option<u16> {
        raw.parse::<u16>().ok()
    }
}

// Static dispatch: monomorphized per concrete Notifier (zero runtime cost)
fn notify_static(target: &impl Notifier, msg: &str) {
    println!("(static via {})", target.channel());
    target.send(msg);
}

// Dynamic dispatch: single compiled function taking a fat pointer (&dyn Notifier)
fn broadcast(targets: &[Box<dyn Notifier>], msg: &str) {
    for t in targets {
        t.send_alert(503, msg);
    }
}

fn main() {
    let email = Email { address: "ops@example.com".into() };
    notify_static(&email, "deploy complete");

    let channels: Vec<Box<dyn Notifier>> = vec![
        Box::new(Email { address: "oncall@example.com".into() }),
        Box::new(Sms { phone: "+8801700000000".into() }),
    ];
    broadcast(&channels, "database failover");

    println!("size_of::<&Email>()        = {} bytes", size_of::<&Email>());
    println!("size_of::<&dyn Notifier>() = {} bytes (data ptr + vtable ptr)", size_of::<&dyn Notifier>());
    println!("Blanket impl: {}", 42_u32.audit_line());
    println!("Parsed port: {:?}", PortParser.parse("443"));
}`,
        note: {
          bn: "৬৪-বিট সিস্টেমে আউটপুট দেখো: `&Email` মাত্র ৮ বাইট, কিন্তু `&dyn Notifier` হলো ১৬ বাইট — কারণ এতে ডেটা পয়েন্টারের পাশাপাশি vtable পয়েন্টারও থাকে!",
          en: "On 64-bit targets, `&Email` is 8 bytes while `&dyn Notifier` is 16 bytes (8-byte data pointer + 8-byte vtable pointer).",
        },
        runCmd: "cargo run",
      },
      csharp: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
// C# interfaces use virtual method tables (vtable/stub dispatch) on reference objects.
Console.WriteLine("Open the Rust tab for the full runnable Cargo example.");`,
        note: {
          bn: "এই লেসনটি Rust-কেন্দ্রিক (`rust-only` মোডে C# ট্যাব লুকানো থাকে)।",
          en: "This lesson is Rust-focused (hidden under `rust-only` mode).",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "Default method ও `where` ক্লজ কোডকে পরিষ্কার রাখে", en: "Keep trait APIs clean with default methods and `where` clauses" },
        detail: {
          bn: "জটিল একাধিক trait bound ফাংশনের সিগনেচারের মাঝখানে গাদাগাদি না করে `where` ব্লকে সাজিয়ে লেখো।",
          en: "Move multi-bound signatures into a readable `where` clause instead of crowding `<T: A + B + C>`.",
        },
      },
      {
        title: { bn: "Associated Type (একটি উত্তর) বনাম Generic Trait Param (একাধিক রূপ)", en: "Associated types vs generic trait parameters" },
        detail: {
          bn: "`Iterator`-এর মতো প্রতিটি টাইপের একটাই স্বাভাবিক আউটপুট থাকলে `type Item;` নাও; `From<T>`-এর মতো একাধিক কনভার্সন চাইলে `Trait<T>` নাও।",
          en: "Choose associated types when a type has one natural output (`Iterator`), and generic parameters when multiple impls per type make sense (`From<T>`).",
        },
      },
      {
        title: { bn: "Static (`impl Trait`) দ্রুত; Dynamic (`dyn Trait`) ফ্লেক্সিবল", en: "Static dispatch for speed; `dyn Trait` for open-ended collections" },
        detail: {
          bn: "`&dyn Trait` ১৬-বাইটের ফ্যাট পয়েন্টার (data ptr + vtable ptr) ব্যবহার করে ভিন্ন ভিন্ন টাইপ এক `Vec`-এ রাখতে দেয়।",
          en: "`&dyn Trait` trades a tiny indirect vtable call (16-byte fat pointer) for heterogeneous collections and smaller binaries.",
        },
      },
      {
        title: { bn: "`E0038` মানে ট্রেইটটি Dyn-Compatible নয় (আগে 'object-safe')", en: "`E0038` means the trait is not dyn-compatible (formerly object-safe)" },
        detail: {
          bn: "জেনেরিক মেথড, রিটার্ন-বাই-ভ্যালু `Self`, বা `self` ছাড়া ফাংশন vtable-এ বসে না — প্রয়োজনে `where Self: Sized` দিয়ে আলাদা করো।",
          en: "Generic methods, by-value `Self` returns, and associated functions without `where Self: Sized` prevent building a vtable.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "ডিসপ্যাচ ও মেমোরি খরচ", en: "Dispatch & Pointer Size" },
        c: { bn: "ফাংশন পয়েন্টার স্ট্রাক্ট (ম্যানুয়াল vtable)", en: "Manual struct of function pointers + `void*`" },
        rust: { bn: "`impl Trait`: 8B পয়েন্টার, জিরো ওভারহেড | `dyn Trait`: 16B ফ্যাট পয়েন্টার + vtable কল", en: "`impl Trait`: 8B ptr, inlinable | `dyn Trait`: 16B fat ptr + indirect vtable call" },
        csharp: { bn: "ইন্টারফেস ডিসপ্যাচ সাধারণত রানটাইমে ভার্চুয়াল/স্টাব লুকআপ (JIT devirtualize করতে পারে)", en: "Interface dispatch via CLR stub/vtable (sometimes devirtualized by JIT)" },
      },
      {
        label: { bn: "ভিন্ন টাইপের কালেকশন", en: "Heterogeneous Collections" },
        c: { bn: "`void*` + ম্যানুয়াল ট্যাগ", en: "`void*` arrays + manual type tags" },
        rust: { bn: "`Vec<Box<dyn Trait>>` (ওপেন সেট) অথবা `Vec<MyEnum>` (ক্লোজড, দ্রুততর সেট!)", en: "`Vec<Box<dyn Trait>>` (open plugin set) or `Vec<MyEnum>` (closed, cache-friendly)" },
        csharp: { bn: "`List<INotifier>` সরাসরি কাজ করে (সব ক্লাস হিপে)", en: "`List<INotifier>` works natively (reference types share object header)" },
      },
      {
        label: { bn: "বিদ্যমান টাইপে আচরণ যোগ", en: "Extending Existing Types" },
        c: { bn: "ফ্রি ফাংশন", en: "Free helper functions" },
        rust: { bn: "ট্রেইট `impl` (orphan রুল মেনে) + blanket `impl<T: Bound>`", en: "Retroactive trait impls (within orphan rules) + blanket impls" },
        csharp: { bn: "Extension methods (তবে ইন্টারফেস কনট্র্যাক্ট নতুন করে পূরণ করা যায় না)", en: "Extension methods (cannot retroactively satisfy an interface)" },
      },
    ],
    quiz: [
      {
        id: "rs-t2-l2-q1",
        question: {
          bn: "৬৪-বিট আর্কিটেকচারে একটি `&dyn Notifier` রেফারেন্সের সাইজ কত বাইট এবং এতে কী কী থাকে?",
          en: "On a 64-bit platform, how large is `&dyn Notifier` and what two pointers does it contain?",
        },
        options: [
          { bn: "৮ বাইট: কেবল অবজেক্টের ডেটা পয়েন্টার", en: "8 bytes: just the data pointer" },
          { bn: "১৬ বাইট: একটি ডেটা পয়েন্টার ও একটি vtable পয়েন্টার (ফ্যাট পয়েন্টার)", en: "16 bytes: a data pointer and a vtable pointer (fat pointer)" },
          { bn: "২৪ বাইট: ডেটা পয়েন্টার, len, এবং capacity", en: "24 bytes: data pointer, length, and capacity" },
          { bn: "কম্পাইল-টাইমে কংক্রিট স্ট্রাক্টের সমান", en: "Whatever the concrete struct's byte size is" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "ডাইনামিক ডিসপ্যাচের জন্য কোন মেথড ইমপ্লিমেন্টেশন কল করতে হবে তা জানতে `&dyn Trait` দুটি পয়েন্টার রাখে — ডেটার ঠিকানা (8B) এবং vtable-এর ঠিকানা (8B)।",
          en: "A trait object reference pairs the address of the concrete value (8 bytes) with the address of its trait vtable (8 bytes).",
        },
      },
      {
        id: "rs-t2-l2-q2",
        question: {
          bn: "আধুনিক Rust-এ `rustc` এরর **`E0038`** বলতে কী বোঝায়?",
          en: "What does `rustc` error **`E0038`** report in modern Rust?",
        },
        options: [
          { bn: "ধার করা ভ্যালুটি যথেষ্ট সময় বেঁচে নেই", en: "Borrowed value does not live long enough" },
          { bn: "ট্রেইটটি **dyn-compatible** নয় (আগে 'object-safe' বলা হতো), তাই এটি দিয়ে `dyn Trait` তৈরি করা যাবে না", en: "The trait is not **dyn-compatible** (formerly *object-safe*), so `dyn Trait` cannot be constructed" },
          { bn: "ট্রেইট বাউন্ড পূরণ হয়নি", en: "Trait bound is not satisfied" },
          { bn: "ভ্যারিয়েবলটি move হয়ে গেছে", en: "Value used after move" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Rust ডকুমেন্টেশনে এখন 'object safety'-এর বদলে **dyn compatibility** পরিভাষা ব্যবহৃত হয় — জেনেরিক মেথড বা `-> Self` রিটার্ন করলে vtable বানানো অসম্ভব বলে `E0038` আসে।",
          en: "Rust updated the terminology from *object-safe* to *dyn-compatible*. Traits that cannot produce a vtable trigger `E0038`.",
        },
      },
      {
        id: "rs-t2-l2-q3",
        question: {
          bn: "নিচের কোন মেথডটি কোনো ট্রেইটে যোগ করলে সেটি সরাসরি `dyn Trait` হিসেবে ব্যবহার করা যাবে না (`E0038`)?",
          en: "Adding which method signature (without `where Self: Sized`) breaks dyn-compatibility for `dyn MyTrait`?",
        },
        options: [
          { bn: "`fn name(&self) -> &str;`" , en: "`fn name(&self) -> &str;`" },
          { bn: "`fn run(&mut self, steps: usize);`", en: "`fn run(&mut self, steps: usize);`" },
          { bn: "`fn convert<T>(&self, input: T);`", en: "`fn convert<T>(&self, input: T);`" },
          { bn: "`fn is_ready(&self) -> bool;`", en: "`fn is_ready(&self) -> bool;`" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "জেনেরিক মেথড `convert<T>`-এর জন্য অসীম সংখ্যক `T` থাকতে পারে, তাই একটি ফিক্সড vtable-এ তার সব ফাংশন পয়েন্টার রাখা অসম্ভব!",
          en: "A generic method could be instantiated for an unbounded set of types `T`, so it cannot fit inside a fixed-size vtable.",
        },
      },
      {
        id: "rs-t2-l2-q4",
        question: {
          bn: "`Iterator` ট্রেইটে `trait Iterator<Item>` (generic param)-এর বদলে **associated type** (`type Item;`) ব্যবহার করা হয়েছে কেন?",
          en: "Why does `std::iter::Iterator` use an associated type (`type Item;`) instead of a generic parameter (`trait Iterator<Item>`)?",
        },
        options: [
          { bn: "কারণ generic trait parameter Rust-এ সাপোর্টেড নয়", en: "Because Rust does not support generic trait parameters" },
          { bn: "কারণ একটি ইটারেটর টাইপের জন্য একটাই স্বাভাবিক এলিমেন্ট টাইপ থাকে — ফলে কলকারীকে বারবার `<Item>` অ্যানোটেট করতে হয় না", en: "Because each iterator type has one natural element type, avoiding redundant `<Item>` annotations at every call site" },
          { bn: "কারণ associated type কেবল হিপে বরাদ্দ হয়", en: "Because associated types force heap allocation" },
          { bn: "কারণ associated type সবসময় `Copy` হয়", en: "Because associated types are always `Copy`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "একই কংক্রিট টাইপের ওপর যদি একটাই যৌক্তিক ইমপ্লিমেন্টেশন থাকা উচিত, তবে associated type API-কে অনেক পরিষ্কার রাখে। একাধিক ইমপ্লিমেন্টেশন চাইলে (যেমন `From<T>`) generic param লাগে।",
          en: "Associated types express a 1-to-1 relationship between the implementing type and its output type, keeping ergonomic bounds short.",
        },
      },
      {
        id: "rs-t2-l2-q5",
        question: {
          bn: "`fn pick(flag: bool) -> impl Notifier` ফাংশনে `if flag { Email } else { Sms }` রিটার্ন করলে কী হবে?",
          en: "What happens if `fn pick(flag: bool) -> impl Notifier` tries to return `Email` in the `if` branch and `Sms` in the `else` branch?",
        },
        options: [
          { bn: "স্বয়ংক্রিয়ভাবে `dyn Notifier` হয়ে যাবে", en: "It silently upgrades to `Box<dyn Notifier>`" },
          { bn: "কম্পাইল এরর (`E0308`): `impl Trait` রিটার্ন পজিশনে ঠিক *একটি* কংক্রিট টাইপকেই বোঝায়", en: "Compile error (`E0308`): return-position `impl Trait` must resolve to a single concrete type" },
          { bn: "শুধু `Email` ব্রাঞ্চ চলবে", en: "Only the first branch executes" },
          { bn: "বাইনারি ব্লোট ওয়ার্নিং দিয়ে কম্পাইল হবে", en: "Compiles with a binary-bloat warning" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`-> impl Trait` ডাইনামিক পলি-মরফিজম নয় — এটি একটি নাম-গোপন করা *একক* কংক্রিট টাইপ। একাধিক ব্রাঞ্চে ভিন্ন টাইপ রিটার্ন করতে `Box<dyn Notifier>` বা একটি `enum` ব্যবহার করো।",
          en: "Return-position `impl Trait` hides one fixed concrete type. Return `Box<dyn Notifier>` (or an `enum`) when branches yield different types.",
        },
      },
    ],
    furtherReading: [
      {
        title: "The Rust Programming Language — Chapter 10.2: Traits",
        author: "Steve Klabnik & Carol Nichols",
        section: { bn: "Defining traits, default impls, trait bounds, where & blanket impls", en: "Defining traits, default impls, trait bounds, where & blanket impls" },
        isFree: true,
        url: "https://doc.rust-lang.org/book/ch10-02-traits.html",
      },
      {
        title: "The Rust Programming Language — Chapter 18.2: Trait Objects",
        author: "Steve Klabnik & Carol Nichols",
        section: { bn: "Using dyn Trait objects for values of different types", en: "Using dyn Trait objects for values of different types" },
        isFree: true,
        url: "https://doc.rust-lang.org/book/ch18-02-trait-objects.html",
      },
      {
        title: "Rust Compiler Error Index — E0038 & E0277",
        author: "The Rust Project Developers",
        section: { bn: "Dyn-compatibility rules (formerly object safety) and unsatisfied bounds", en: "Dyn-compatibility rules (formerly object safety) and unsatisfied bounds" },
        isFree: true,
        url: "https://doc.rust-lang.org/error_codes/E0038.html",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "Traits ও Dispatch-এর ৫টি মূল পরিভাষা",
          en: "5 Core Terms Behind Rust Traits & Dispatch",
        },
        intro: {
          bn: "এই ৫টি ধারণা আয়ত্ত থাকলে `impl Trait`, `dyn Trait`, ও `E0038` আর কখনো রহস্য মনে হবে না।",
          en: "Understand these five concepts and trait bounds, vtables, and `E0038` become completely transparent.",
        },
        terms: [
          {
            term: "Blanket Implementation",
            meaning: {
              bn: "`impl<T: Bound> MyTrait for T` — যেকোনো টাইপ যে শর্ত পূরণ করে, তার ওপর স্বয়ংক্রিয়ভাবে ট্রেইট ইমপ্লিমেন্ট করে।",
              en: "Implementing a trait generically for every type `T` satisfying a specified trait bound.",
            },
          },
          {
            term: "Associated Type",
            meaning: {
              bn: "ট্রেইটের ভেতর ঘোষিত টাইপ প্লেসহোল্ডার (`type Output;`), যা প্রতিটি ইমপ্লিমেন্টেশনে ঠিক একবার নির্দিষ্ট হয়।",
              en: "A type placeholder declared inside a trait (`type Output;`) fixed uniquely per implementation.",
            },
          },
          {
            term: "Static Dispatch",
            meaning: {
              bn: "`<T: Trait>` বা `impl Trait` — কম্পাইল-টাইমে ঠিক কোন মেথড কল হবে তা নির্ধারিত থাকে (ইনলাইন করা সম্ভব)।",
              en: "Resolving trait method calls at compile time via monomorphization, enabling inlining.",
            },
          },
          {
            term: "Fat Pointer (dyn Trait)",
            meaning: {
              bn: "ডাইনামিক ট্রেইট অবজেক্টের ১৬-বাইট পয়েন্টার: আসল ডেটার ঠিকানা + মেথড vtable-এর ঠিকানা।",
              en: "A 2-word pointer pairing a concrete object address with its trait vtable address.",
            },
          },
          {
            term: "Dyn-Compatible (E0038)",
            meaning: {
              bn: "যে ট্রেইট দিয়ে নিরাপদে vtable তৈরি করে `dyn Trait` বানানো যায় (আগে একে 'object-safe' বলা হতো)।",
              en: "Property of a trait that can form a vtable for `dyn Trait` (formerly called *object-safe*).",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "ভুল পদ্ধতি: `Clone` বা জেনেরিক মেথডওয়ালা ট্রেইটকে `dyn Trait` বানানো",
          en: "Anti-Pattern: Trying to Box a Non-Dyn-Compatible Trait",
        },
        intro: {
          bn: "যে ট্রেইটে `-> Self` মেথড আছে সেটিকে সরাসরি `Box<dyn ...>`-এ রাখতে চাইলে `rustc` vtable বানাতে না পেরে `E0038` ছুঁড়ে দেয়।",
          en: "Putting a trait with a `-> Self` method behind `Box<dyn ...>` breaks vtable generation and triggers `E0038`.",
        },
        lang: "rust",
        code: `trait Widget {
    fn render(&self);
    fn duplicate(&self) -> Self; // Breaks dyn-compatibility!
}

fn draw_all(widgets: &[Box<dyn Widget>]) {
    for w in widgets {
        w.render();
    }
}

fn main() {}`,
        output: `error[E0038]: the trait \`Widget\` is not dyn compatible
 --> src/main.rs:6:29
  |
6 | fn draw_all(widgets: &[Box<dyn Widget>]) {
  |                            ^^^^^^^^^^ \`Widget\` is not dyn compatible
  |
note: for a trait to be dyn compatible it needs to allow building a vtable
      for more information, visit <https://doc.rust-lang.org/reference/items/traits.html#dyn-compatibility>
 --> src/main.rs:3:28
  |
1 | trait Widget {
  |       ------ this trait is not dyn compatible...
2 |     fn render(&self);
3 |     fn duplicate(&self) -> Self;
  |                            ^^^^ ...because method \`duplicate\` references the \`Self\` type in its return type`,
        whyItFailed: [
          {
            bn: "`duplicate(&self) -> Self` কল করলে রিটার্ন করা কংক্রিট ভ্যালুটি কত বাইট জায়গা নেবে তা `dyn Widget` জানে না।",
            en: "Returning bare `Self` by value requires knowing its size statically, which `dyn Widget` erases.",
          },
          {
            bn: "Rust এখানে নীরবে হিপে ক্লোন না করে স্পষ্টভাবে `E0038` দিয়ে সমস্যার লাইনটি দেখিয়ে দেয়।",
            en: "Instead of secretly boxing values behind your back, Rust flags the exact offending method with `E0038`.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: `where` ক্লজ ও Default Method দিয়ে পরিষ্কার ট্রেইট ডিজাইন",
            en: "Step 1: Clean Trait Definitions, Default Methods & `where` Clauses",
          },
          explain: {
            bn: "একাধিক বাউন্ড পড়তে সহজ করতে `where` ক্লজ ব্যবহার করো, আর কমন লজিক default মেথডে রাখো।",
            en: "Keep bounds legible with `where` clauses and reuse required methods inside default implementations.",
          },
          lang: "rust",
          code: `use std::fmt::{Debug, Display};

trait Summary {
    fn title(&self) -> &str;
    fn preview(&self) -> String {
        format!("[Summary] {}", self.title())
    }
}

struct Article { headline: String }

impl Summary for Article {
    fn title(&self) -> &str { &self.headline }
}

fn log_item<T>(item: &T)
where
    T: Summary + Debug,
{
    println!("{} | raw={:?}", item.preview(), item);
}

#[derive(Debug)]
struct Ticket { id: u32 }
impl Display for Ticket {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        write!(f, "TKT-{}", self.id)
    }
}

fn main() {
    let a = Article { headline: "Zero-Cost Abstractions".into() };
    println!("{}", a.preview());
    let _ = Ticket { id: 7 };
}`,
          output: `[Summary] Zero-Cost Abstractions`,
          breakdown: [
            {
              bn: "`Article` কেবল `title()` ইমপ্লিমেন্ট করেছে, আর `preview()` স্বয়ংক্রিয়ভাবে default ইমপ্লিমেন্টেশন থেকে পেয়ে গেছে।",
              en: "`Article` implements only `title()`, inheriting `preview()` for free.",
            },
            {
              bn: "`where T: Summary + Debug` বড় সিগনেচারকেও পড়তে সহজ রাখে।",
              en: "The `where` clause separates type constraints cleanly from parameter names.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: Associated Type বনাম Generic Trait Parameter",
            en: "Step 2: Associated Type (`type Output`) vs Generic Param (`Trait<T>`)",
          },
          explain: {
            bn: "এক-থেকে-এক সম্পর্কের জন্য associated type, আর একই টাইপে একাধিক কনভার্সন চাইলে generic param নাও।",
            en: "Contrast a 1-to-1 trait (`Parser` with `type Output`) against a 1-to-many trait (`Scale<T>`).",
          },
          lang: "rust",
          code: `trait Parser {
    type Output;
    fn parse(&self, text: &str) -> Option<Self::Output>;
}

struct BoolParser;
impl Parser for BoolParser {
    type Output = bool;
    fn parse(&self, text: &str) -> Option<bool> {
        text.parse().ok()
    }
}

trait Scale<Factor> {
    fn scale(&self, factor: Factor) -> f64;
}

struct Vec1(f64);
impl Scale<i32> for Vec1 {
    fn scale(&self, f: i32) -> f64 { self.0 * f64::from(f) }
}
impl Scale<f64> for Vec1 {
    fn scale(&self, f: f64) -> f64 { self.0 * f }
}

fn main() {
    let v = Vec1(2.5);
    println!("parse={:?}, x2={}, x1.5={}", BoolParser.parse("true"), v.scale(2_i32), v.scale(1.5_f64));
}`,
          output: `parse=Some(true), x2=5, x1.5=3.75`,
          breakdown: [
            {
              bn: "`BoolParser` এর আউটপুট সবসময় `bool` — তাই `type Output = bool;` সবচেয়ে পরিষ্কার।",
              en: "Every `BoolParser` yields a single output type (`bool`), so an associated type prevents ambiguity.",
            },
            {
              bn: "`Vec1` একই সাথে `Scale<i32>` এবং `Scale<f64>` উভয়ই ইমপ্লিমেন্ট করতে পেরেছে কারণ `Factor` একটি generic param।",
              en: "Making `Factor` generic allows `Vec1` to implement `Scale` for multiple numeric types cleanly.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: Static Dispatch (`impl Trait`) বনাম Dynamic Dispatch (`&dyn Trait`)",
            en: "Step 3: Comparing Static (`&impl Trait`) vs Dynamic (`&dyn Trait`)",
          },
          explain: {
            bn: "একই ট্রেইট দিয়ে দুই রকম ফাংশন কল করে `size_of` দিয়ে ফ্যাট পয়েন্টারের প্রমাণ দেখো।",
            en: "Verify the exact pointer sizes side by side: 8 bytes for a concrete borrow vs 16 bytes for a trait object.",
          },
          lang: "rust",
          code: `use std::mem::size_of;

trait Greeter {
    fn greet(&self) -> &'static str;
}

struct Formal;
struct Casual;
impl Greeter for Formal { fn greet(&self) -> &'static str { "Good day" } }
impl Greeter for Casual { fn greet(&self) -> &'static str { "Hey!" } }

fn say_static(g: &impl Greeter) { println!("static: {}", g.greet()); }
fn say_dyn(g: &dyn Greeter) { println!("dyn: {}", g.greet()); }

fn main() {
    say_static(&Formal);
    let list: [&dyn Greeter; 2] = [&Formal, &Casual];
    for g in list { say_dyn(g); }
    println!("&Formal={}B, &dyn Greeter={}B", size_of::<&Formal>(), size_of::<&dyn Greeter>());
}`,
          output: `static: Good day
dyn: Good day
dyn: Hey!
&Formal=8B, &dyn Greeter=16B`,
          breakdown: [
            {
              bn: "`[&dyn Greeter; 2]` একই অ্যারেতে `Formal` এবং `Casual` দুটি ভিন্ন টাইপ রাখতে পেরেছে!",
              en: "The trait-object array stores two distinct concrete types (`Formal` and `Casual`) behind uniform 16-byte fat pointers.",
            },
            {
              bn: "যদি `Formal` এর বদলে কেবল ফিক্সড ১টি টাইপ পাঠাও, `&impl Greeter` কম্পাইল-টাইমেই কলটি ইনলাইন করতে পারে।",
              en: "For hot loops with a known type, `&impl Greeter` keeps pointer width at 8 bytes and enables inlining.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: `where Self: Sized` দিয়ে `E0038` সমাধান করা",
            en: "Step 4: Fixing `E0038` Using `where Self: Sized` (or Returning `Box<dyn Trait>`)",
          },
          explain: {
            bn: "একটি ট্রেইটে `-> Self` বা জেনেরিক মেথড থাকতেই পারে — শুধু সেটিকে `where Self: Sized` দিয়ে vtable থেকে বাদ দিলেই বাকি মেথডগুলো `dyn Trait`-এ কাজ করবে!",
            en: "Opt out specific methods from the vtable with `where Self: Sized` so the rest of the trait stays dyn-compatible.",
          },
          lang: "rust",
          code: `trait Widget {
    fn render(&self);
    fn duplicate(&self) -> Self where Self: Sized;
}

struct Button(&'static str);
impl Widget for Button {
    fn render(&self) { println!("Button({})", self.0); }
    fn duplicate(&self) -> Self { Button(self.0) }
}

fn draw_all(widgets: &[&dyn Widget]) {
    for w in widgets { w.render(); }
}

fn main() {
    let ok = Button("Save");
    let copy = ok.duplicate(); // Works on concrete Button!
    draw_all(&[&ok, &copy]);   // Works via dyn Widget!
}`,
          output: `Button(Save)
Button(Save)`,
          breakdown: [
            {
              bn: "`where Self: Sized` কম্পাইলারকে বলে: `dyn Widget` unsized, তাই `duplicate` কেবল কংক্রিট টাইপে কল করা যাবে, vtable-এ ঢোকানোর দরকার নেই।",
              en: "Excluding `duplicate` via `where Self: Sized` lets concrete `Button` keep it while allowing `&dyn Widget` for `render`.",
            },
            {
              bn: "যদি `dyn Widget` থেকেই ক্লোন করতে হয়, তবে `fn clone_box(&self) -> Box<dyn Widget>` প্যাটার্ন ব্যবহার করতে হয়।",
              en: "When trait objects themselves must duplicate, expose a separate `fn clone_box(&self) -> Box<dyn Widget>` method.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "৪টি Trait সিম্বল যেগুলো প্রায়ই গুলিয়ে যায়",
          en: "4 Trait Symbols That Frequently Get Confused",
        },
        items: [
          {
            symbol: "impl Trait",
            context: { bn: "প্যারামিটার বা রিটার্ন টাইপে", en: "APIT / RPIT static dispatch" },
            meaning: {
              bn: "কম্পাইল-টাইমে স্থির একটি কংক্রিট টাইপ (জিরো ওভারহেড); এটি ডাইনামিক `dyn Trait` নয়।",
              en: "Static dispatch hiding or constraining a single concrete type—never a vtable.",
            },
          },
          {
            symbol: "dyn Trait",
            context: { bn: "`&dyn Trait` বা `Box<dyn Trait>`-এ", en: "Trait object dynamic dispatch" },
            meaning: {
              bn: "রানটাইমে vtable পয়েন্টারসহ ডাইনামিক ডিসপ্যাচ; unsized বলে সবসময় পয়েন্টারের পেছনে রাখতে হয়।",
              en: "Runtime-dispatched trait object; unsized (`!Sized`), so always behind `&`, `&mut`, `Box`, `Arc`, etc.",
            },
          },
          {
            symbol: "type Item;",
            context: { bn: "ট্রেইট ডেফিনেশনের ভেতর", en: "Associated type declaration" },
            meaning: {
              bn: "একটি ইমপ্লিমেন্টেশনের সাথে ঠিক একটি টাইপ যুক্ত করে — `Iterator::Item` এর মতো।",
              en: "Declares a single output type determined uniquely by each `impl` block.",
            },
          },
          {
            symbol: "where Self: Sized",
            context: { bn: "ট্রেইট মেথডের শেষে", en: "Opting a method out of vtable" },
            meaning: {
              bn: "মেথডটি কেবল কংক্রিট (sized) টাইপেই থাকবে, ফলে পুরো ট্রেইটটি `dyn`-compatible থেকে যাবে।",
              en: "Excludes the method from `dyn Trait` vtables so the trait stays dyn-compatible.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "size_of::<&dyn Notifier>()",
          type: "usize",
          value: "16 (on 64-bit)",
          explanation: {
            bn: "৮ বাইট data pointer + ৮ বাইট vtable pointer।",
            en: "8-byte concrete data pointer paired with an 8-byte vtable pointer.",
          },
        },
        {
          expr: "size_of::<Box<dyn Notifier>>()",
          type: "usize",
          value: "16 (on 64-bit)",
          explanation: {
            bn: "হিপে রাখা অবজেক্টের ক্ষেত্রেও `Box<dyn Trait>` নিজে স্ট্যাকে ঠিক ১৬ বাইটের ফ্যাট পয়েন্টার।",
            en: "Owning trait object box still occupies 16 bytes on the stack (heap ptr + vtable ptr).",
          },
        },
        {
          expr: "impl<T: Display> Auditable for T",
          type: "Blanket impl",
          value: "Applies to i32, &str, String, ...",
          explanation: {
            bn: "`Display` আছে এমন যেকোনো বিদ্যমান বা ভবিষ্যতের টাইপ বিনামূল্যে `Auditable` পেয়ে যায়।",
            en: "Automatically equips every type implementing `Display` with `Auditable`.",
          },
        },
        {
          expr: "fn f(a: &(impl Read + Write))",
          type: "Multi-bound APIT",
          value: "Static dispatch",
          explanation: {
            bn: "`+` দিয়ে একটি প্যারামিটারে একাধিক ট্রেইটের শর্ত একসাথে জুড়ে দেওয়া যায়।",
            en: "Combines multiple required traits cleanly using `+` syntax.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "Traits ও `dyn Trait`-এ ৩টি ক্লাসিক `rustc` ট্র্যাপ",
        en: "3 Classic `rustc` Traps With Traits & `dyn Trait`",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: প্রয়োজনীয় Trait ইমপ্লিমেন্ট না করেই পাঠানো (`E0277`)",
            en: "Trap 1: Trait Bound Not Satisfied (`E0277`)",
          },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `struct Secret { key: u64 }

fn show<T: std::fmt::Display>(val: &T) {
    println!("{val}");
}

fn main() {
    let s = Secret { key: 99 };
    show(&s);
}`,
          errorOutput: `error[E0277]: \`Secret\` doesn't implement \`std::fmt::Display\`
 --> src/main.rs:9:10
  |
9 |     show(&s);
  |     ---- ^^ the trait \`std::fmt::Display\` is not implemented for \`Secret\`
  |     |
  |     required by a bound introduced by this call`,
          correctCode: `use std::fmt;

struct Secret { key: u64 }

impl fmt::Display for Secret {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        write!(f, "[REDACTED]")
    }
}

fn show<T: fmt::Display>(val: &T) {
    println!("{val}");
}

fn main() {
    let s = Secret { key: 99 };
    show(&s);
}`,
          explanation: {
            bn: "Rust-এ ট্রেইট ইমপ্লিমেন্টেশন ইচ্ছাকৃতভাবে স্পষ্ট; `Secret`-এর জন্য `Display` ইমপ্লিমেন্ট করে সংবেদনশীল মান লুকিয়ে রাখা হয়েছে।",
            en: "Implementing `Display` explicitly lets types like `Secret` control exactly what formatting exposes.",
          },
        },
        {
          title: {
            bn: "Trap 2: জেনেরিক মেথড থাকায় `dyn Trait` না হওয়া (`E0038`)",
            en: "Trap 2: Generic Method Makes Trait Not Dyn-Compatible (`E0038`)",
          },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `trait Logger {
    fn log<T: std::fmt::Display>(&self, msg: T);
}

fn emit(l: &dyn Logger) {
    l.log("hello");
}`,
          errorOutput: `error[E0038]: the trait \`Logger\` is not dyn compatible
 --> src/main.rs:5:13
  |
5 | fn emit(l: &dyn Logger) {
  |             ^^^^^^^^^^ \`Logger\` is not dyn compatible
  |
note: method \`log\` has generic type parameters`,
          correctCode: `trait Logger {
    fn log(&self, msg: &dyn std::fmt::Display);
}

fn emit(l: &dyn Logger) {
    l.log(&"hello");
}`,
          explanation: {
            bn: "জেনেরিক `msg: T` না নিয়ে `msg: &dyn Display` নিলে একটি ফিক্সড ফাংশন সিগনেচার তৈরি হয় — ফলে `Logger` পুরোপুরি dyn-compatible হয়ে যায়!",
            en: "Replacing generic `T` with `&dyn Display` produces a single concrete signature that fits cleanly inside a vtable.",
          },
        },
        {
          title: {
            bn: "Trap 3: `-> impl Trait` দিয়ে দুই ব্রাঞ্চে ভিন্ন টাইপ রিটার্ন (`E0308`)",
            en: "Trap 3: Returning Different Concrete Types as `impl Trait` (`E0308`)",
          },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `use std::fmt::Display;

fn pick(num: bool) -> impl Display {
    if num { 42_i32 } else { "text" }
}`,
          errorOutput: `error[E0308]: \`if\` and \`else\` have incompatible types
 --> src/main.rs:4:30
  |
4 |     if num { 42_i32 } else { "text" }
  |              ------          ^^^^^^ expected integer, found \`&str\``,
          correctCode: `use std::fmt::Display;

fn pick(num: bool) -> Box<dyn Display> {
    if num { Box::new(42_i32) } else { Box::new("text") }
}`,
          explanation: {
            bn: "`impl Display` সবসময় একটাই নির্দিষ্ট টাইপ লুকায়; রানটাইম শর্তে ভিন্ন টাইপ ফেরত দিতে `Box<dyn Display>` (বা `enum`) ব্যবহার করো।",
            en: "Return-position `impl Trait` represents one static type; use `Box<dyn Display>` or an `enum` when branches return distinct types.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "আর্কিটেকচার ডিসিশন: `impl Trait` vs `enum` vs `dyn Trait`",
          en: "Architecture Guide: `impl Trait` vs `enum` vs `dyn Trait`",
        },
        intro: {
          bn: "প্রতিটি সিস্টেমে সব জায়গায় `Box<dyn Trait>` দিও না! ভেতরের মেমোরি ও vtable দেখে সঠিক অপশন বেছে নাও।",
          en: "Don't blindly default to `Box<dyn Trait>` everywhere—pick the dispatch model matching your extensibility and latency needs.",
        },
        blocks: [
          {
            title: {
              bn: "১. Vtable-এর ভেতরে কী কী থাকে?",
              en: "1. Inside a Rust Vtable",
            },
            body: {
              bn: "প্রতিটি `(ConcreteType, Trait)` জোড়ার জন্য কম্পাইলার রো-অনলি `.rodata` সেকশনে একটি ছোট টেবিল রাখে: `drop_in_place` পয়েন্টার, `size`, `align`, এবং ট্রেইটের প্রতিটি মেথডের ফাংশন পয়েন্টার। তাই `dyn Trait` অবজেক্ট ড্রপ করলেও সঠিক ডেস্ট্রাক্টর কল হয়!",
              en: "For every `(ConcreteType, Trait)` pair, `rustc` emits one static vtable containing `drop_in_place`, `size`, `align`, and one function pointer per trait method. Dropping a `Box<dyn Trait>` always runs the concrete type's destructor.",
            },
          },
          {
            title: {
              bn: "২. ক্লোজড সেট হলে `enum` প্রায়ই `dyn Trait`-কে হারিয়ে দেয়",
              en: "2. Closed Set? Prefer `enum` Over `Box<dyn Trait>`",
            },
            body: {
              bn: "তোমার অ্যাপে যদি ঠিক ৩টি ফিক্সড ভ্যারিয়েন্ট থাকে (যেমন `Email`, `Sms`, `Webhook`), তবে `enum Channel` ব্যবহার করলে হিপ অ্যালোকেশন লাগে না, vtable ইনডিরেকশন নেই, আর `match` সব কেস চেক করে। কেবল বাইরে থেকে প্লাগইন/ইউজার টাইপ ঢোকানোর প্রয়োজন হলেই `dyn Trait` সেরা।",
              en: "When the set of variants is closed and known inside your crate, an `enum` avoids heap allocations and indirect calls while giving exhaustive `match`. Reach for `dyn Trait` when external callers need an open extension point.",
            },
          },
        ],
        checklist: [
          {
            bn: "হট লুপ ও ফাংশন প্যারামিটারে প্রথমে `&impl Trait` বা `<T: Trait>` দিয়ে শুরু করো।",
            en: "Default to static dispatch (`impl Trait` / `<T: Trait>`) on performance-sensitive paths.",
          },
          {
            bn: "ক্লোজড সেটের ভিন্ন টাইপ রাখতে `Box<dyn Trait>`-এর আগে একটি `enum` বিবেচনা করো।",
            en: "Prefer an `enum` over `Vec<Box<dyn Trait>>` when all variants are known inside your crate.",
          },
          {
            bn: "একটি টাইপের একটাই স্বাভাবিক আউটপুট টাইপ হলে Associated Type (`type Item;`) নাও।",
            en: "Use associated types for 1-to-1 trait outputs and generic params for 1-to-many implementations.",
          },
          {
            bn: "`E0038` এলে মেথডটি `where Self: Sized` দিয়ে আলাদা করো অথবা জেনেরিক `T` বদলে `&dyn ...` নাও।",
            en: "Fix `E0038` by gating helper methods with `where Self: Sized` or replacing generic params with trait objects.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: `dyn`-Compatible প্লাগইন `Formatter` বানাও",
          en: "Mini Challenge: Build a Dyn-Compatible `Formatter` Pipeline",
        },
        prompt: {
          bn: "একটি dyn-compatible ট্রেইট `Formatter` বানাও (`fn format(&self, input: &str) -> String`)। দুটি স্ট্রাক্ট `Uppercase` ও `Prefix(&'static str)` ইমপ্লিমেন্ট করে `Vec<Box<dyn Formatter>>`-এর ভেতর দিয়ে `\"rust\"` স্ট্রিংটিকে পাইপলাইনে চালাও।",
          en: "Define a dyn-compatible trait `Formatter` with `fn format(&self, input: &str) -> String`. Implement `Uppercase` and `Prefix(&'static str)`, store both in `Vec<Box<dyn Formatter>>`, and run `\"rust\"` through them sequentially.",
        },
        hint: {
          bn: "`steps.iter().fold(input.to_string(), |acc, fmt| fmt.format(&acc))` দিয়ে পাইপলাইনটি এক লাইনেই চালাতে পারবে!",
          en: "Fold over `Vec<Box<dyn Formatter>>`, feeding each step's output string into the next formatter.",
        },
        lang: "rust",
        sampleSolution: `trait Formatter {
    fn format(&self, input: &str) -> String;
}

struct Uppercase;
struct Prefix(&'static str);

impl Formatter for Uppercase {
    fn format(&self, input: &str) -> String {
        input.to_uppercase()
    }
}

impl Formatter for Prefix {
    fn format(&self, input: &str) -> String {
        format!("{}{input}", self.0)
    }
}

fn apply_all(input: &str, steps: &[Box<dyn Formatter>]) -> String {
    steps.iter().fold(input.to_string(), |acc, f| f.format(&acc))
}

fn main() {
    let pipeline: Vec<Box<dyn Formatter>> = vec![
        Box::new(Uppercase),
        Box::new(Prefix("LANG: ")),
    ];
    println!("{}", apply_all("rust", &pipeline));
}`,
      },
      nextBridge: {
        text: {
          bn: "Traits আর ডিসপ্যাচ তো পরিষ্কার! কিন্তু রেফারেন্স (`&str`, `&T`) ফাংশন থেকে রিটার্ন করতে বা `struct`-এর ভেতর রাখতে গেলেই সামনে আসে Rust-এর সবচেয়ে বিখ্যাত ধারণা: **Lifetimes (`'a`), ৩টি Elision Rule, আর `T: 'static` vs `&'static T`!**",
          en: "Traits and dispatch are now solid. Next, tackle the feature Rust is most famous for: **Lifetimes (`'a`), the 3 lifetime elision rules, structs holding borrows, and busting the `T: 'static` vs `&'static T` myth!**",
        },
        nextSlug: "rust-lifetimes-mastery",
        nextTitle: {
          bn: "Lifetimes (`'a`), Elision Rules ও `T: 'static`",
          en: "Lifetimes (`'a`), Elision & `T: 'static`",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 64: Lifetimes ('a), Elision Rules, Struct Borrows & T: 'static
  // =========================================================================
  {
    slug: "rust-lifetimes-mastery",
    stageId: 1,
    order: 64,
    rustCurriculumTier: 2,
    codeMode: "rust-only",
    title: {
      bn: "Lifetimes (`'a`), ৩টি Elision Rule, Borrowed Struct ও `T: 'static` বনাম `&'static T`",
      en: "Lifetimes (`'a`), 3 Elision Rules, Borrowed Structs & `T: 'static` vs `&'static T`",
    },
    shortTitle: {
      bn: "Lifetimes Mastery",
      en: "Lifetimes Mastery",
    },
    summary: {
      bn: "লাইফটাইম অ্যানোটেশন `'a` ভ্যালুর আয়ু বাড়ায় না — এটি ধারগুলোর সম্পর্ক প্রমাণ করে! শেখো `E0597` সমাধান, কম্পাইলারের ৩টি Elision Rule, রেফারেন্সধারী `struct<'a>`, এবং `T: 'static` বনাম `&'static T`-এর সবচেয়ে বড় মিথ ভাঙা।",
      en: "Lifetime annotations never extend how long data lives—they prove relationships between borrows. Master fixing `E0597`, the 3 lifetime elision rules, structs holding references, and busting the `T: 'static` vs `&'static T` myth.",
    },
    readMinutes: 19,
    difficulty: "Intermediate",
    prerequisites: ["rust-traits-dyn-dispatch"],
    whyItMatters: {
      bn: "C বা C++-এ ড্যাংলিং পয়েন্টার (use-after-free) খুঁজে পাওয়া প্রোডাকশনের সবচেয়ে ভয়ংকর বাগগুলোর একটি। Rust-এর borrow checker লাইফটাইম বিশ্লেষণ করে কম্পাইল-টাইমেই নিশ্চিত করে কোনো রেফারেন্স কখনোই তার মূল ডেটার চেয়ে বেশি সময় বেঁচে থাকবে না — তাও শূন্য রানটাইম খরচে ও গার্বেজ কালেক্টর ছাড়া!",
      en: "Dangling pointers cause devastating use-after-free bugs in C/C++. Rust's borrow checker analyzes lifetimes purely at compile time so no reference can ever outlive the data it points to—with zero garbage collector and zero runtime overhead.",
    },
    mentalModel: {
      heading: {
        bn: "`'a` ভ্যালুকে বেশি দিন বাঁচিয়ে রাখে না — এটি ইনপুট ও আউটপুট রেফারেন্সের মধ্যে একটি চুক্তি",
        en: "`'a` Never Extends a Value's Life — It Names a Contract Relating Borrows",
      },
      paragraphs: [
        {
          bn: "সবচেয়ে বড় ভুল ধারণা হলো `'a` লিখলে ভ্যালুটি বেশি সময় বেঁচে থাকবে। আসলে লাইফটাইম হলো একটি **জেনেরিক লেবেল**: `fn longest<'a>(x: &'a str, y: &'a str) -> &'a str` মানে — *'আমি যে `&str` রিটার্ন করছি, সেটি কমপক্ষে `x` এবং `y`-এর মধ্যে যেটি **আগে** মরে যায়, তার চেয়ে বেশি সময় বৈধ থাকবে না'*। ফলে কলকারী সাইটেই `rustc` `E0597` ধরতে পারে।",
          en: "The #1 myth is thinking `'a` keeps a value alive longer. It doesn't—it is a **generic constraint**. Writing `fn longest<'a>(x: &'a str, y: &'a str) -> &'a str` tells `rustc`: *the returned borrow is valid only while BOTH `x` and `y` remain alive* (the overlap/shorter lifetime). If either source drops too early, the caller hits `E0597`.",
        },
        {
          bn: "প্রতিটি রেফারেন্সে `'a` লিখতে হয় না কারণ কম্পাইলারের **৩টি Lifetime Elision Rule** আছে: (১) প্রতিটি ইনপুট রেফারেন্স আলাদা লাইফটাইম পায়; (২) ঠিক *একটি* ইনপুট লাইফটাইম থাকলে সেটিই সব আউটপুট রেফারেন্সে বসে; (৩) একাধিক ইনপুট লাইফটাইম থাকলেও তাদের একটি `&self` বা `&mut self` হলে `self`-এর লাইফটাইমই সব আউটপুটে বসে। কেবল এই ৩ নিয়মে সমাধান না হলেই তোমাকে নিজে `'a` লিখতে হয়!",
          en: "You rarely write `'a` thanks to the **3 lifetime elision rules**: (1) each elided input reference receives its own lifetime parameter; (2) if there is exactly one input lifetime parameter, it is assigned to all output lifetimes; (3) if multiple inputs exist and one is `&self` or `&mut self`, `self`'s lifetime is assigned to all outputs. You annotate explicitly only when those three rules leave ambiguity.",
        },
        {
          bn: "আরেকটি বিখ্যাত মিথ হলো **`T: 'static` মানে প্রোগ্রাম শেষ না হওয়া পর্যন্ত ডেটা বেঁচে থাকবে** — ভুল! **`&'static T`** মানে ডেটাটির ঠিকানা চিরস্থায়ী (যেমন বাইনারির রো-অনলি স্ট্রিং লিটারাল `\"hello\"`), কিন্তু **`T: 'static`** (ট্রেইট বাউন্ড) মানে *'`T` টাইপের ভেতর কোনো স্বল্পস্থায়ী নন-`'static` রেফারেন্স নেই'*! তাই একটি সাধারণ `String` (যা রানটাইমে হিপে তৈরি ও ড্রপ হয়) পুরোপুরি `String: 'static` শর্ত পূরণ করে — এজন্যই `std::thread::spawn`-এ ওন্ড `String` পাঠানো যায়!",
          en: "Bust the biggest lifetime myth: **`T: 'static` does NOT mean a value lives forever!** **`&'static T`** is a reference valid for the entire program (like a string literal baked into `.rodata`). By contrast, the bound **`T: 'static`** simply means *`T` owns all its data and holds NO non-`'static` borrows*. A runtime-allocated `String` you drop two lines later satisfies `T: 'static` completely—which is why `std::thread::spawn` accepts owned `String`!",
        },
      ],
      analogy: {
        bn: "একটি লাইব্রেরি কার্ড (রেফারেন্স `&str`) ততক্ষণই বৈধ যতক্ষণ বইটি (মূল `String`) শেলফে আছে। `'a` হলো কার্ডের গায়ে লেখা রসিদের নম্বর — এটি বলে না বইটি আজীবন থাকবে, বরং বলে কার্ডটি *কোন* বইয়ের সাথে বাঁধা; বইটি পুড়িয়ে ফেললে কম্পাইলার সাথে সাথে কার্ডটি ব্যবহার করা আটকে দেয় (`E0597`)!",
        en: "A borrowed reference is a coat-check ticket. Annotating `'a` doesn't stop the coat from leaving the building; it just ties your ticket to the coat's stay so the compiler rejects any attempt to claim the coat after it was checked out (`E0597`).",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: `fn spawn_task<T: Send + 'static>(data: T) { ... }` ফাংশনে তুমি কি একটি লোকাল ভ্যারিয়েবল `let msg = String::from(\"hi\");` পাস করতে পারবে যেটি `main`-এ তৈরি হয়েছে?",
        en: "Predict first: can you pass a heap-allocated `let msg = String::from(\"hi\");` created inside `main()` into `fn spawn_task<T: Send + 'static>(data: T)`?",
      },
      answer: {
        bn: "হ্যাঁ! `String` নিজেই নিজের ডেটার মালিক (এর ভেতরে কোনো শর্ট-লিভড `&'a` রেফারেন্স নেই), তাই **`String: 'static`** সম্পূর্ণ সত্য! তুমি `msg.as_str()` (`&'a str`) পাস করতে পারবে না, কিন্তু ওন্ড `msg` (`String`) move করে পাস করা যাবে।",
        en: "Yes! `String` owns its heap buffer and contains zero non-`'static` references, so **`String: 'static`** holds true! Passing `&msg` (`&'a str`) fails, whereas moving owned `msg` succeeds.",
      },
    },
    visualizerId: "rust-ownership-move",
    visualizerIntro: {
      bn: "নিচের ওনারশিপ ভিজ্যুয়ালাইজারে খেয়াল করো কীভাবে মূল ভ্যালুটি ড্রপ হওয়ার আগেই তার সব `&T` রেফারেন্সের লাইফটাইম শেষ হতে হয় — এটাই `E0597`-এর আসল মেমোরি যুক্তি।",
      en: "Use the Rust ownership visualizer below to trace borrow lifetimes relative to the owner's drop point—the exact invariant enforced by `E0597`.",
    },
    codeExample: {
      title: {
        bn: "`longest<'a>`, রেফারেন্সধারী `Excerpt<'a>`, Elision ও `T: 'static` প্রমাণ",
        en: "`longest<'a>`, Borrowed `Excerpt<'a>`, Elision & Proving `T: 'static`",
      },
      description: {
        bn: "ইনপুট-আউটপুট লাইফটাইম অ্যানোটেশন, elision মেথড, রেফারেন্সধারী `struct<'a>`, এবং `String` যে `T: 'static` পূরণ করে তার রানএবল প্রমাণ।",
        en: "A runnable Rust program covering `longest<'a>`, structs holding borrowed slices, elided methods following Rule 3, and proving an owned `String` satisfies `T: 'static`.",
      },
      c: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
// C leaves dangling-pointer prevention entirely to manual discipline.
#include <stdio.h>
int main(void) {
    printf("Open the Rust tab for the full runnable Cargo example.\\n");
    return 0;
}`,
        note: {
          bn: "এই লেসনটি Rust-কেন্দ্রিক (`rust-only` মোডে C ট্যাব লুকানো থাকে)।",
          en: "This lesson is Rust-focused (hidden under `rust-only` mode).",
        },
        runCmd: "gcc note.c -o note && ./note",
      },
      rust: {
        code: `use std::thread;

// Explicit lifetime 'a links both input borrows to the returned borrow
fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {
    if x.len() >= y.len() { x } else { y }
}

// Struct holding a borrowed reference must declare its lifetime parameter
#[derive(Debug)]
struct Excerpt<'a> {
    headline: &'a str,
}

impl<'a> Excerpt<'a> {
    // Rule 3 applies: output &str automatically inherits the lifetime of &self
    fn first_word(&self) -> &str {
        self.headline.split_whitespace().next().unwrap_or("")
    }

    // Output borrow comes from &self, not from announcement
    fn announce_and_return(&self, announcement: &str) -> &str {
        println!("Notice: {announcement}");
        self.headline
    }
}

// T: 'static means "T contains no non-'static borrows" (NOT "lives forever"!)
fn require_static<T: 'static>(val: T) -> T {
    val
}

fn main() {
    let a = String::from("ownership");
    let b = String::from("rust");
    println!("Longest: {}", longest(a.as_str(), b.as_str()));

    let article = String::from("Fearless concurrency without GC");
    let view = Excerpt { headline: &article };
    println!("First word: {}", view.first_word());
    println!("Kept ref: {}", view.announce_and_return("update ready"));

    // &'static str lives in read-only binary memory
    let literal: &'static str = "baked into binary";
    println!("Literal: {}", require_static(literal));

    // Owned String created at runtime ALSO satisfies T: 'static!
    let runtime_msg = String::from("created on heap, moved to thread");
    let handle = thread::spawn(move || {
        let checked = require_static(runtime_msg);
        format!("Worker got: {checked}")
    });
    println!("{}", handle.join().unwrap());
}`,
        note: {
          bn: "`thread::spawn`-এর ভেতর `runtime_msg` (হিপে তৈরি `String`) পাস করা গেছে কারণ **`String: 'static`**! অপরদিকে `&article` (`&'a str`) পাঠালে কম্পাইলার `E0597` দিত।",
          en: "`runtime_msg` (a heap-allocated `String`) passes both `require_static` and `thread::spawn` because `String: 'static`—it owns its buffer and borrows nothing temporary.",
        },
        runCmd: "cargo run",
      },
      csharp: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
// C# GC keeps referenced objects alive at runtime; ref structs enforce stack scoping.
Console.WriteLine("Open the Rust tab for the full runnable Cargo example.");`,
        note: {
          bn: "এই লেসনটি Rust-কেন্দ্রিক (`rust-only` মোডে C# ট্যাব লুকানো থাকে)।",
          en: "This lesson is Rust-focused (hidden under `rust-only` mode).",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "লাইফটাইম `'a` কখনো ভ্যালুর আয়ু বাড়ায় না", en: "Lifetime annotations describe relationships, never extend lifetimes" },
        detail: {
          bn: "এটি কেবল কম্পাইলারকে বলে কোন আউটপুট রেফারেন্সটি কোন ইনপুট রেফারেন্সের মেয়াদের ভেতরে সীমাবদ্ধ থাকবে।",
          en: "Annotations tie returned or stored borrows to source borrows so callers cannot hold dangling references.",
        },
      },
      {
        title: { bn: "৩টি Elision Rule মুখস্থ থাকলে `rustc` মেসেজ বোঝা সহজ", en: "Internalize the 3 lifetime elision rules" },
        detail: {
          bn: "(১) প্রতিটি ইনপুট রেফ আলাদা লাইফটাইম; (২) একটাই ইনপুট লাইফটাইম -> সব আউটপুটে বসে; (৩) `&self`/`&mut self` থাকলে -> `self`-এর লাইফটাইম সব আউটপুটে বসে।",
          en: "Rule 1: distinct input lifetimes. Rule 2: single input -> all outputs. Rule 3: `&self`/`&mut self` -> all outputs.",
        },
      },
      {
        title: { bn: "`struct` রেফারেন্স রাখলে `struct Foo<'a>` বাধ্যতামূলক", en: "Structs holding references must carry `'a`" },
        detail: {
          bn: "`Excerpt<'a>` কখনোই মূল `String`-এর চেয়ে বেশি সময় বাঁচতে পারবে না — এই শর্তটি টাইপ সিস্টেম নিজেই পাহারা দেয়।",
          en: "Declaring `'a` on the struct proves no instance can outlive the borrowed data inside its fields.",
        },
      },
      {
        title: { bn: "`T: 'static` != `&'static T` — মিথটি ভেঙে ফেলো!", en: "Bust the myth: `T: 'static` != `&'static T`" },
        detail: {
          bn: "`&'static T` হলো পুরো প্রোগ্রাম জুড়ে বৈধ রেফারেন্স; আর `T: 'static` মানে `T`-এর ভেতর কোনো অস্থায়ী নন-`'static` রেফারেন্স নেই (যেমন `String`, `Vec<u8>`, `i32`)।",
          en: "`&'static T` is a permanently valid reference, whereas `T: 'static` means owned data (or `'static` refs) with zero temporary borrows.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "ড্যাংলিং রেফারেন্স প্রতিরোধ", en: "Dangling Reference Prevention" },
        c: { bn: "প্রতিরোধ নেই (কম্পাইল হবে, রানটাইমে UB/ক্র্যাশ)", en: "None (compiles cleanly; runtime UB / use-after-free)" },
        rust: { bn: "কম্পাইল-টাইমে `E0597` / `E0515` (জিরো রানটাইম খরচ)", en: "Compile-time borrow checker (`E0597` / `E0515`), zero runtime cost" },
        csharp: { bn: "GC রেফারেন্স থাকা পর্যন্ত অবজেক্ট জীবিত রাখে (রানটাইম ওভারহেড)", en: "GC keeps referenced heap objects alive (runtime tracing cost)" },
      },
      {
        label: { bn: "স্ট্রাক্টে ডেটা ধার রাখা (`&'a str` vs `String`)", en: "Borrowed View vs Owned Field" },
        c: { bn: "`const char*` রাখা সহজ, মালিক কে তা অস্পষ্ট", en: "`const char*` view with implicit, error-prone ownership" },
        rust: { bn: "`&'a str` জিরো-কপি ফাস্ট, কিন্তু `'a` পুরো API-তে ছড়িয়ে পড়ে; `String` সহজ ও `'static`", en: "`&'a str` is zero-copy but viral; `String` is owned, `'static`, and simpler" },
        csharp: { bn: "`ReadOnlySpan<char>` শুধু `ref struct` স্ট্যাকে সীমাবদ্ধ", en: "`ReadOnlySpan<char>` restricted to stack via `ref struct`" },
      },
      {
        label: { bn: "থ্রেডের মধ্যে ডেটা পাঠানো", en: "Sending Data Across Threads" },
        c: { bn: "যেকোনো পয়েন্টার পাঠানো যায় (ডেটা রেস / UAF ঝুঁকি)", en: "Any pointer can cross threads (race / UAF risk)" },
        rust: { bn: "`thread::spawn` চায় `Send + 'static` (অথবা `thread::scope` দিয়ে শর্ট-লিভড ধার!)", en: "`thread::spawn` requires `Send + 'static` (use `thread::scope` for short borrows)" },
        csharp: { bn: "GC অবজেক্ট থ্রেডে পাঠানো নিরাপদ মেমোরি অর্থে (তবে লকিং লাগে)", en: "GC prevents UAF across threads (synchronization still required)" },
      },
    ],
    quiz: [
      {
        id: "rs-t2-l3-q1",
        question: {
          bn: "একটি ফাংশনে `fn first<'a>(x: &'a str, y: &'a str) -> &'a str` লিখলে `'a` অ্যানোটেশনটি ঠিক কী নির্দেশ করে?",
          en: "What does `'a` mean in `fn first<'a>(x: &'a str, y: &'a str) -> &'a str`?",
        },
        options: [
          { bn: "`x` এবং `y` কে প্রোগ্রাম শেষ না হওয়া পর্যন্ত মেমোরিতে আটকে রাখবে", en: "Forces both `x` and `y` to remain alive until `main` exits" },
          { bn: "রিটার্ন করা `&str` ততক্ষণই বৈধ যতক্ষণ `x` এবং `y` দুটিই জীবিত আছে (অর্থাৎ অপেক্ষাকৃত ছোট লাইফটাইম)", en: "The returned `&str` is guaranteed valid only for the overlap where BOTH `x` and `y` remain alive" },
          { bn: "ভেতরের স্ট্রিংটিকে হিপে ক্লোন করে", en: "Clones the shorter string onto the heap" },
          { bn: "রানটাইমে রেফারেন্স কাউন্টার যোগ করে", en: "Adds a hidden runtime reference counter" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "লাইফটাইম অ্যানোটেশন ভ্যালুর মেয়াদ পরিবর্তন করে না; বরং রিটার্ন করা রেফারেন্সের মেয়াদ `x` ও `y`-এর ছেদ (শর্টার লাইফটাইম)-এ সীমাবদ্ধ রাখে।",
          en: "`'a` constrains the return borrow to the intersection (shorter lifetime) of `x` and `y`, enforced purely at compile time.",
        },
      },
      {
        id: "rs-t2-l3-q2",
        question: {
          bn: "`impl<'a> Reader<'a> { fn peek(&self, prefix: &str) -> &str }` মেথডে কোন Lifetime Elision Rule-এর কারণে রিটার্ন টাইপে `'a` লিখতে হয় না?",
          en: "Which lifetime elision rule allows omitting explicit lifetimes on `fn peek(&self, prefix: &str) -> &str`?",
        },
        options: [
          { bn: "Rule 1: প্রতিটি ইনপুট রেফারেন্স আলাদা লাইফটাইম পায়", en: "Rule 1 alone assigns a unique lifetime to every input" },
          { bn: "Rule 2: ঠিক একটি ইনপুট লাইফটাইম আছে", en: "Rule 2: there is exactly one input lifetime" },
          { bn: "Rule 3: একাধিক ইনপুট লাইফটাইম থাকা সত্ত্বেও একটি `&self` বা `&mut self`, তাই `self`-এর লাইফটাইমই আউটপুটে বসে", en: "Rule 3: when multiple input lifetimes exist and one is `&self`/`&mut self`, `self`'s lifetime is assigned to outputs" },
          { bn: "Elision এখানে কাজ করে না — এটি `E0106` দেবে", en: "Elision does not apply—this fails with `E0106`" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "Rule 3 অনুযায়ী মেথডে `&self` বা `&mut self` থাকলে কম্পাইলার ধরে নেয় রিটার্ন করা রেফারেন্সটি `self` থেকে ধার করা।",
          en: "Rule 3 covers methods taking `&self` or `&mut self`, assigning `self`'s lifetime to all elided output references.",
        },
      },
      {
        id: "rs-t2-l3-q3",
        question: {
          bn: "`T: 'static` ট্রেইট বাউন্ড সম্পর্কে কোন বক্তব্যটি শতভাগ সত্য?",
          en: "Which statement accurately describes the trait bound `T: 'static`?",
        },
        options: [
          { bn: "কেবল `const` ও স্ট্রিং লিটারাল (`&'static str`) এটি পূরণ করে", en: "Only `const` values and `&'static str` literals satisfy it" },
          { bn: "`T`-কে পুরো প্রোগ্রামের রানটাইমে কখনো ড্রপ করা যাবে না", en: "Values of type `T` can never be dropped before program exit" },
          { bn: "`T` কোনো অস্থায়ী নন-`'static` রেফারেন্স ধারণ করে না — তাই হিপে তৈরি ওন্ড `String` বা `Vec<i32>`-ও `T: 'static`!", en: "`T` contains no non-`'static` borrowed references—so owned runtime types like `String` and `Vec<i32>` satisfy `T: 'static`!" },
          { bn: "`T: 'static` এবং `&'static T` সম্পূর্ণ একই অর্থ", en: "`T: 'static` and `&'static T` mean the exact same thing" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "`T: 'static` মানে 'ইচ্ছা করলে আজীবন রাখা নিরাপদ কারণ ভেতরে কোনো শর্ট-লিভড বরো নেই'; ড্রপ কখন হবে সেটা আলাদা ব্যাপার!",
          en: "`T: 'static` guarantees freedom from temporary borrows—an owned `String` may be created and dropped inside a loop while still being `'static`.",
        },
      },
      {
        id: "rs-t2-l3-q4",
        question: {
          bn: "একটি লোকাল `String` বানিয়ে ফাংশন থেকে `&str` হিসেবে রিটার্ন করতে চাইলে (`fn bad() -> &str { let s = String::from(\"x\"); s.as_str() }`) মূল সমস্যা কী?",
          en: "Why does `fn bad() -> &str { let s = String::from(\"x\"); s.as_str() }` fail to compile?",
        },
        options: [
          { bn: "`s` ফাংশন শেষে ড্রপ হয়ে যাবে, তাই রিটার্ন করা `&str` ড্যাংলিং হয়ে যাবে — এর বদলে ওন্ড `String` রিটার্ন করা উচিত", en: "`s` is dropped when the function returns, making `&str` dangle—return owned `String` instead" },
          { bn: "`as_str()` কেবল `unsafe` ব্লকে কাজ করে", en: "`as_str()` requires an `unsafe` block" },
          { bn: "এখানে শুধু `fn bad<'a>() -> &'a str` লিখে দিলেই চলবে", en: "Adding `fn bad<'a>() -> &'a str` fixes it immediately" },
          { bn: "স্ট্রিং লিটারাল ও `String` একসাথে ব্যবহার করা যায় না", en: "String literals cannot convert into `String`" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "লোকাল ভ্যারিয়েবলের রেফারেন্স কখনোই বাইরে পাঠানো যায় না (`E0515`/`E0597`) — এর একমাত্র পরিষ্কার সমাধান ওনারশিপ ট্রান্সফার করে `String` রিটার্ন করা।",
          en: "No lifetime annotation can rescue a reference to a dropped local variable; transfer ownership by returning `String`.",
        },
      },
      {
        id: "rs-t2-l3-q5",
        question: {
          bn: "`let r; { let x = 5; r = &x; } println!(\"{r}\");` কোডটিতে `rustc` কোন এরর কোডটি দেখাবে?",
          en: "Which `rustc` error code is triggered by `let r; { let x = 5; r = &x; } println!(\"{r}\");`?",
        },
        options: [
          { bn: "`E0038` (not dyn compatible)", en: "`E0038` (not dyn compatible)" },
          { bn: "`E0597` (`x` does not live long enough)", en: "`E0597` (`x` does not live long enough)" },
          { bn: "`E0277` (trait bound not satisfied)", en: "`E0277` (trait bound not satisfied)" },
          { bn: "`E0282` (type annotations needed)", en: "`E0282` (type annotations needed)" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "ভেতরের ব্লক শেষ হতেই `x` ড্রপ হয়ে যায়, অথচ `r` তখনও বাইরে ব্যবহৃত হচ্ছে — তাই `rustc` বিখ্যাত `E0597: x does not live long enough` ছুঁড়ে দেয়।",
          en: "`x` drops at the inner closing brace while `r` is read afterward, producing `E0597: x does not live long enough`.",
        },
      },
    ],
    furtherReading: [
      {
        title: "The Rust Programming Language — Chapter 10.3: Validating References with Lifetimes",
        author: "Steve Klabnik & Carol Nichols",
        section: { bn: "Lifetime annotations, 3 elision rules, struct lifetimes & 'static", en: "Lifetime annotations, 3 elision rules, struct lifetimes & 'static" },
        isFree: true,
        url: "https://doc.rust-lang.org/book/ch10-03-lifetime-syntax.html",
      },
      {
        title: "Rust Compiler Error Index — E0597",
        author: "The Rust Project Developers",
        section: { bn: "Borrowed value does not live long enough", en: "Borrowed value does not live long enough" },
        isFree: true,
        url: "https://doc.rust-lang.org/error_codes/E0597.html",
      },
      {
        title: "Common Rust Lifetime Misconceptions",
        author: "PretzelHammer (Rust Community Classic)",
        section: { bn: "Why T: 'static does not mean a value lives forever", en: "Why T: 'static does not mean a value lives forever" },
        isFree: true,
        url: "https://github.com/pretzelhammer/rust-blog/blob/master/posts/common-rust-lifetime-misconceptions.md",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "Lifetimes-এর ৫টি মূল পরিভাষা",
          en: "5 Core Terms Behind Rust Lifetimes",
        },
        intro: {
          bn: "এই ৫টি পরিভাষা বুঝলে borrow checker আর বাধা মনে হবে না — বরং সবচেয়ে বিশ্বস্ত কোড-রিভিউয়ার মনে হবে।",
          en: "Internalize these five terms so the borrow checker feels like a strict teammate, not an adversary.",
        },
        terms: [
          {
            term: "Lifetime ('a)",
            meaning: {
              bn: "কোনো রেফারেন্স কোডের যে অংশটুকু জুড়ে বৈধ থাকে তার কম্পাইল-টাইম অঞ্চল (scope/region)।",
              en: "The compile-time code region for which a given reference is guaranteed valid.",
            },
          },
          {
            term: "Lifetime Elision",
            meaning: {
              bn: "কম্পাইলারের ৩টি সুনির্দিষ্ট নিয়ম যার মাধ্যমে বেশিরভাগ ফাংশনে `'a` না লিখলেও স্বয়ংক্রিয়ভাবে অনুমান হয়।",
              en: "Three deterministic compiler rules that infer reference lifetimes in the most common signatures.",
            },
          },
          {
            term: "Dangling Reference",
            meaning: {
              bn: "এমন রেফারেন্স যা ইতিমধ্যে ড্রপ বা ফ্রি হয়ে যাওয়া মেমোরিকে নির্দেশ করছে — Rust `E0597` দিয়ে এটি অসম্ভব করে।",
              en: "A reference pointing to freed/dropped memory; prevented statically by `E0597`.",
            },
          },
          {
            term: "&'static T",
            meaning: {
              bn: "এমন একটি রেফারেন্স যার ডেটা পুরো প্রোগ্রাম চলাকালেই বৈধ (যেমন স্ট্রিং লিটারাল)।",
              en: "A reference whose referent lives for the entire duration of the running program.",
            },
          },
          {
            term: "T: 'static",
            meaning: {
              bn: "এমন টাইপ যার ভেতরে কোনো নন-`'static` অস্থায়ী রেফারেন্স নেই — ওন্ড `String`, `Vec<T>`, `i32` সবই `T: 'static`!",
              en: "A trait bound meaning `T` owns its data (or holds only `'static` borrows)—it may still be dropped anytime.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "ভুল পদ্ধতি: দুই ইনপুট রেফারেন্স থেকে লাইফটাইম ছাড়া `&str` রিটার্ন",
          en: "Anti-Pattern: Ambiguous Multi-Borrow Return (`E0106`)",
        },
        intro: {
          bn: "যখন দুটি `&str` ইনপুট থাকে এবং ফাংশনটি `&self` মেথড নয়, ৩টি elision rule-এর কোনোটিই বলতে পারে না রিটার্ন করা `&str` কোনটির ওপর নির্ভরশীল।",
          en: "With two non-`self` input references, none of the 3 elision rules can tell which input bounds the returned `&str`.",
        },
        lang: "rust",
        code: `fn pick_longer(a: &str, b: &str) -> &str {
    if a.len() >= b.len() { a } else { b }
}

fn main() {
    println!("{}", pick_longer("alpha", "beta"));
}`,
        output: `error[E0106]: missing lifetime specifier
 --> src/main.rs:1:37
  |
1 | fn pick_longer(a: &str, b: &str) -> &str {
  |                   ----     ----     ^ expected named lifetime parameter
  |
  = help: this function's return type contains a borrowed value, but the signature does not say whether it is borrowed from \`a\` or \`b\`
help: consider introducing a named lifetime parameter
  |
1 | fn pick_longer<'a>(a: &'a str, b: &'a str) -> &'a str {
  |               ++++     ++          ++          ++`,
        whyItFailed: [
          {
            bn: "Rule 1 অনুসারে `a` পায় `'1` এবং `b` পায় `'2` — দুটি ভিন্ন লাইফটাইম, তাই Rule 2 বা Rule 3 প্রযোজ্য নয়।",
            en: "Rule 1 gives `a` and `b` distinct lifetimes; with neither a single input nor `&self`, Rules 2 and 3 cannot fire.",
          },
          {
            bn: "Rust ফাংশনের বডি দেখে গোপনে অনুমান করে না — সিগনেচারেই চুক্তি স্পষ্ট করতে বলে!",
            en: "Rust deliberately checks signatures in isolation rather than inferring contracts from function bodies.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: `'a` দিয়ে চুক্তিটি স্পষ্ট করা — আর শর্টার স্কোপে এর প্রভাব",
            en: "Step 1: Annotate `'a` & Observe Caller-Side Enforcement",
          },
          explain: {
            bn: "সিগনেচারে `'a` যোগ করলে দুই ভ্যালুর মধ্যে ছোটটির লাইফটাইমই রিটার্ন ভ্যালুর সীমা হয়ে দাঁড়ায়।",
            en: "Adding `'a` links the output borrow to the shorter-lived input at every call site.",
          },
          lang: "rust",
          code: `fn pick_longer<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.len() >= b.len() { a } else { b }
}

fn main() {
    let outer = String::from("systems programming");
    {
        let inner = String::from("rust");
        let best = pick_longer(&outer, &inner);
        println!("Valid inside inner scope: {best}");
    }
    // Using best out here would trigger E0597 because inner dropped!
}`,
          output: `Valid inside inner scope: systems programming`,
          breakdown: [
            {
              bn: "যদিও আসলে `outer` বড় ছিল, কম্পাইলার কেবল সিগনেচার দেখে `best`-কে `inner`-এর মেয়াদের ভেতরেই সীমাবদ্ধ রাখে।",
              en: "Even though `outer` happens to be longer, the signature ties `best` to the shorter lifetime (`inner`).",
            },
            {
              bn: "যদি `pick_longer` কেবল `a`-ই রিটার্ন করত, তবে `b: &str`-এ `'a` না দিলে `inner` মরে যাওয়ার পরও `best` বৈধ থাকত!",
              en: "When an output derives solely from `a`, omit `'a` from `b` so callers aren't over-constrained.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: ৩টি Lifetime Elision Rule হাতে-কলমে পড়ো",
            en: "Step 2: Trace All 3 Lifetime Elision Rules",
          },
          explain: {
            bn: "নিচের তিনটি সিগনেচারে `'a` না লিখেও কম্পাইল হয় — প্রতিটির পেছনে কোন রুল কাজ করছে দেখে নাও।",
            en: "Read how `rustc` expands elided lifetimes across three real-world signatures.",
          },
          lang: "rust",
          code: `// Rule 1 + Rule 2: single input lifetime flows to output
fn trim_prefix(line: &str) -> &str {
    line.strip_prefix("> ").unwrap_or(line)
}

struct Doc<'a> {
    body: &'a str,
}

impl<'a> Doc<'a> {
    // Rule 1 + Rule 3: &self lifetime flows to output despite fallback: &str
    fn snippet_or(&self, fallback: &str) -> &str {
        if self.body.is_empty() {
            // Note: returning fallback here would FAIL because output is tied to &self!
            ""
        } else {
            let _ = fallback;
            self.body
        }
    }
}

fn main() {
    let d = Doc { body: "hello lifetimes" };
    println!("{} | {}", trim_prefix("> ok"), d.snippet_or("none"));
}`,
          output: `ok | hello lifetimes`,
          breakdown: [
            {
              bn: "`trim_prefix` Rule 2 দিয়ে `fn trim_prefix<'a>(line: &'a str) -> &'a str` হিসেবে এক্সপ্যান্ড হয়।",
              en: "`trim_prefix` expands cleanly under Rules 1 + 2 without manual annotations.",
            },
            {
              bn: "`snippet_or` Rule 3 অনুযায়ী আউটপুটকে `&self`-এর সাথে বাঁধে — তাই ওখান থেকে `fallback` রিটার্ন করতে চাইলে আলাদা স্পষ্ট `'a` দরকার হবে।",
              en: "Rule 3 ties `snippet_or`'s return to `&self`; returning `fallback` requires explicitly unifying lifetimes.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: Borrowed Reference রাখা `struct ConfigView<'a>`",
            en: "Step 3: Zero-Copy Struct Holding Borrowed Slices (`ConfigView<'a>`)",
          },
          explain: {
            bn: "কপি না করে বড় কনফিগ বাফার থেকে স্লাইস ভিউ বানাতে `struct ConfigView<'a>` অসাধারণ দ্রুত।",
            en: "Borrow slices directly out of a raw text buffer with zero string allocations.",
          },
          lang: "rust",
          code: `#[derive(Debug)]
struct ConfigView<'a> {
    host: &'a str,
    port: &'a str,
}

fn parse_view(raw: &str) -> Option<ConfigView<'_>> {
    let (host, port) = raw.split_once(':')?;
    Some(ConfigView { host, port })
}

fn main() {
    let buffer = String::from("127.0.0.1:8080");
    let view = parse_view(&buffer).expect("host:port");
    println!("{:?}", view);
}`,
          output: `ConfigView { host: "127.0.0.1", port: "8080" }`,
          breakdown: [
            {
              bn: "`ConfigView<'_>` (anonymous lifetime) রিটার্ন পজিশনে ইঙ্গিত করে: এই ভিউটির ভেতরে `raw` থেকে ধার করা স্লাইস আছে।",
              en: "`ConfigView<'_>` makes it visible in the signature that the returned struct borrows from `raw`.",
            },
            {
              bn: "কোনো `String::from` বা হিপ অ্যালোকেশন ছাড়াই `host` ও `port` তৈরি হলো।",
              en: "Zero extra allocations: both fields point straight into `buffer`.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: `T: 'static` vs `&'static T` এবং `std::thread::scope`",
            en: "Step 4: `T: 'static` vs `&'static T` + `thread::scope`",
          },
          explain: {
            bn: "কখন `String` দিয়ে `'static` বাউন্ড পূরণ করবে আর কখন `std::thread::scope` দিয়ে শর্ট-লিভড বরো থ্রেডে পাঠাবে তা দেখো।",
            en: "Contrast moving an owned `String` into `thread::spawn` with borrowing a local slice via `thread::scope`.",
          },
          lang: "rust",
          code: `use std::thread;

fn must_be_static<T: 'static>(v: T) -> T { v }

fn main() {
    let owned = String::from("heap string, yet T: 'static!");
    let moved = must_be_static(owned); // Works! Drops at end of main.
    println!("{moved}");

    let local_nums = vec![10, 20, 30];
    // thread::scope guarantees threads finish before local_nums drops!
    let total = thread::scope(|s| {
        s.spawn(|| local_nums.iter().sum::<i32>()).join().unwrap()
    });
    println!("Scoped sum = {total} (still own {:?})", local_nums);
}`,
          output: `heap string, yet T: 'static!
Scoped sum = 60 (still own [10, 20, 30])`,
          breakdown: [
            {
              bn: "`owned` হিপে তৈরি হয়েছে এবং `main` শেষে ড্রপও হবে, তবুও এটি `T: 'static` কারণ এতে কোনো নন-`'static` বরো নেই!",
              en: "`owned` proves `T: 'static` does not require immortal data—only zero non-`'static` borrows.",
            },
            {
              bn: "যদি সত্যিই ক্লোন না করে লোকাল `&[i32]` থ্রেডে ধার দিতে চাও, তবে `thread::spawn`-এর বদলে `thread::scope` ব্যবহার করো।",
              en: "`thread::scope` joins worker threads before leaving the scope, safely allowing short-lived borrows.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "৪টি Lifetime সিম্বল যেগুলো প্রায়ই বিভ্রান্তি ছড়ায়",
          en: "4 Lifetime Symbols That Trip Up Learners",
        },
        items: [
          {
            symbol: "'a",
            context: { bn: "জেনেরিক লাইফটাইম প্যারামিটার", en: "Named lifetime parameter" },
            meaning: {
              bn: "অ্যাপোস্ট্রফি দিয়ে শুরু হওয়া নাম; এটি ভ্যালুর আয়ু বাড়ায় না, কেবল বরোগুলোর সম্পর্ক লেবেল করে।",
              en: "Generic label relating borrow scopes; never extends how long data lives.",
            },
          },
          {
            symbol: "'_",
            context: { bn: "`ConfigView<'_>` বা `fmt::Formatter<'_>`", en: "Elided/anonymous lifetime" },
            meaning: {
              bn: "কম্পাইলারকে বলে এখানে একটি লাইফটাইম আছে এবং সেটি elision রুল দিয়ে অনুমান করো — স্পষ্টতা বাড়ায়।",
              en: "Marks a hidden lifetime inside a struct return/parameter so readers know a borrow exists.",
            },
          },
          {
            symbol: "&'static T",
            context: { bn: "রেফারেন্সের ওপর `'static`", en: "Static reference type" },
            meaning: {
              bn: "এমন রেফারেন্স যা প্রোগ্রাম চলাকালে কখনোই অবৈধ হয় না (যেমন স্ট্রিং লিটারাল `\"hi\"`)।",
              en: "Reference guaranteed valid for the entire lifetime of the process.",
            },
          },
          {
            symbol: "T: 'static",
            context: { bn: "জেনেরিক বাউন্ডের ওপর `'static`", en: "Static lifetime trait bound" },
            meaning: {
              bn: "`T` কোনো অস্থায়ী রেফারেন্স ধরে না — ওন্ড ডেটা (`String`, `i32`, `Vec<u8>`) এটি সহজেই পূরণ করে।",
              en: "Bound asserting `T` owns its data (no short-lived borrows inside `T`).",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "let s: &'static str = \"hello\";",
          type: "&'static str",
          value: "points to .rodata",
          explanation: {
            bn: "স্ট্রিং লিটারালটি সরাসরি কম্পাইল্ড বাইনারিতে থাকে, তাই এর ঠিকানা চিরস্থায়ী।",
            en: "String literals are embedded in read-only binary memory and stay valid forever.",
          },
        },
        {
          expr: "fn f<T: 'static>(x: T)",
          type: "Generic bound",
          value: "accepts String, i32, &'static str",
          explanation: {
            bn: "`String` এবং `i32` উভয়ই গ্রহণ করে কারণ তারা কোনো শর্ট-লিভড `&'a` ধরে রাখে না।",
            en: "Accepts owned values created at runtime as well as `'static` references.",
          },
        },
        {
          expr: "impl<'a> Excerpt<'a>",
          type: "Lifetime-parameterized impl",
          value: "ties methods to struct's 'a",
          explanation: {
            bn: "`impl`-এর পরে `<'a>` ঘোষণা করে `Excerpt<'a>`-এ ব্যবহার করতে হয়।",
            en: "Declares `'a` in scope for implementing methods on a borrowing struct.",
          },
        },
        {
          expr: "struct View<'a> { s: &'a str }",
          type: "Borrowing struct",
          value: "cannot outlive source",
          explanation: {
            bn: "মূল স্ট্রিং ড্রপ হলে `View<'a>` আর ব্যবহার করা যাবে না — `rustc` `E0597` দেবে।",
            en: "Ensures every instance of `View` stays strictly inside the lifetime of its source string.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "Lifetimes-এ ৩টি সবচেয়ে পরিচিত `rustc` এরর",
        en: "3 Real `rustc` Errors When Working With Lifetimes",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: ভেতরের স্কোপের ভ্যালু বাইরে ধার রাখা (`E0597`)",
            en: "Trap 1: Borrowed Value Does Not Live Long Enough (`E0597`)",
          },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `fn main() {
    let reference;
    {
        let temp = String::from("short");
        reference = temp.as_str();
    }
    println!("{reference}");
}`,
          errorOutput: `error[E0597]: \`temp\` does not live long enough
 --> src/main.rs:5:21
  |
4 |         let temp = String::from("short");
  |             ---- binding \`temp\` declared here
5 |         reference = temp.as_str();
  |                     ^^^^ borrowed value does not live long enough
6 |     }
  |     - \`temp\` dropped here while still borrowed
7 |     println!("{reference}");
  |               --------- borrow later used here`,
          correctCode: `fn main() {
    let temp = String::from("long enough");
    let reference = temp.as_str();
    println!("{reference}");
}`,
          explanation: {
            bn: "হয় মূল ভ্যালুটির স্কোপ বড় করো, নতুবা `reference` ব্যবহারের আগেই ভেতরের ব্লকে কাজ সেরে নাও — অথবা ওন্ড `String` রাখো।",
            en: "Lift the owner into an outer scope, finish using the borrow inside the inner block, or store an owned `String`.",
          },
        },
        {
          title: {
            bn: "Trap 2: ফাংশন থেকে লোকাল ভ্যালুর রেফারেন্স রিটার্ন (`E0515`)",
            en: "Trap 2: Returning a Reference to a Local Variable (`E0515`)",
          },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `fn make_greeting(name: &str) -> &str {
    let msg = format!("Hello, {name}");
    msg.as_str()
}`,
          errorOutput: `error[E0515]: cannot return value referencing local variable \`msg\`
 --> src/main.rs:3:5
  |
3 |     msg.as_str()
  |     ---^^^^^^^^^
  |     |
  |     returns a value referencing data owned by the current function`,
          correctCode: `fn make_greeting(name: &str) -> String {
    format!("Hello, {name}")
}`,
          explanation: {
            bn: "`format!` নতুন `String` বানায় যা ফাংশন শেষে ধ্বংস হয়ে যাবে; তাই `&str` নয় বরং সরাসরি `String` রিটার্ন করে ওনারশিপ পাঠিয়ে দাও।",
            en: "Because `msg` is created inside `make_greeting`, return the owned `String` instead of a dangling `&str`.",
          },
        },
        {
          title: {
            bn: "Trap 3: `thread::spawn`-এ লোকাল `&str` পাঠানো (`E0597`)",
            en: "Trap 3: Borrowing Local Data Inside `thread::spawn` (`E0597`)",
          },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `use std::thread;

fn main() {
    let name = String::from("worker");
    let slice = name.as_str();
    let h = thread::spawn(move || {
        println!("{slice}");
    });
    h.join().unwrap();
}`,
          errorOutput: `error[E0597]: \`name\` does not live long enough
 --> src/main.rs:5:17
  |
5 |     let slice = name.as_str();
  |                 ^^^^ borrowed value does not live long enough
6 |     let h = thread::spawn(move || {
  |             ---------------------- argument requires that \`name\` is borrowed for \`'static\``,
          correctCode: `use std::thread;

fn main() {
    let name = String::from("worker");
    let h = thread::spawn(move || {
        println!("{name}"); // Moves owned String (which IS 'static!)
    });
    h.join().unwrap();
}`,
          explanation: {
            bn: "`move` কেবল `slice` (`&'a str`) রেফারেন্সটিকে move করেছে, আসল `String`-কে নয়! সরাসরি ওন্ড `name` move করলেই এটি `T: 'static` হয়ে যায়।",
            en: "Moving `slice` only moves a non-`'static` borrow. Move owned `name: String` directly (or use `thread::scope`).",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "প্রোডাকশন পরামর্শ: কখন `'a` নেবে আর কখন ওন্ড `String` / `Arc<str>`?",
          en: "Production Guidance: Choosing `'a` vs Owned `String` / `Arc<str>`",
        },
        intro: {
          bn: "প্রতিটি `struct`-এ `'a` ঢোকাতে যেও না! সিস্টেম বাউন্ডারি অনুযায়ী পারফরম্যান্স ও সহজতার ভারসাম্য রাখো।",
          en: "Avoid over-annotating every domain struct with `'a`—know when zero-copy borrowing pays off and when ownership wins.",
        },
        blocks: [
          {
            title: {
              bn: "১. একাধিক আলাদা লাইফটাইম (`'a`, `'b`)",
              en: "1. Independent Lifetimes (`'a`, `'b`)",
            },
            body: {
              bn: "যদি একটি পার্সার স্ট্রাক্টের ফিল্ড দুটি ভিন্ন উৎস থেকে ধার নেয় (যেমন কনফিগ স্ট্রিং আর ইনপুট প্যাকেট), তবে একই `'a` না দিয়ে `'cfg` ও `'pkt` আলাদা রাখো — তাহলে প্যাকেট ড্রপ হওয়ার পরও কনফিগ রেফারেন্স ব্যবহার করা যাবে।",
              en: "When a struct borrows from two unrelated buffers with different lifetimes, separate `'cfg` and `'pkt` so dropping the short-lived packet doesn't invalidate the config reference.",
            },
          },
          {
            title: {
              bn: "২. 'Viral Lifetimes' এড়াতে ওন্ড টাইপ বা `Cow<'a, str>`",
              en: "2. Taming Viral Lifetimes With Owned Types or `Cow<'a, str>`",
            },
            body: {
              bn: "টোকেনাইজার, HTTP পার্সার বা হট-পাথ ভিউতে `'a` অবিশ্বাস্য দ্রুত। কিন্তু অ্যাপ্লিকেশন মডেল, ইভেন্ট কিউ বা async `tokio::spawn` টাস্কে `String` বা `Arc<str>` রাখলে `'static` পাওয়া যায় ও লাইফটাইমের জটিলতা গায়েব হয়ে যায়!",
              en: "Keep `'a` for short-lived zero-copy parsers and views. At async task boundaries (`tokio::spawn`) or domain entities, prefer `String`, `Arc<str>`, or `Cow<'a, str>` to avoid viral lifetime plumbing.",
            },
          },
        ],
        checklist: [
          {
            bn: "`E0597` এলে আগে দেখো ডেটাটি কি ফাংশনের ভেতরেই তৈরি হয়েছে — হলে `String`/`Vec` রিটার্ন করো।",
            en: "When `E0597` appears, check whether you should simply return an owned `String`/`Vec`.",
          },
          {
            bn: "`&'a str` সব আউটপুটে না লাগিয়ে শুধু যে ইনপুট থেকে রিটার্ন আসছে তাতেই `'a` লাগাও।",
            en: "Tie output lifetimes only to the specific input parameter(s) they actually borrow from.",
          },
          {
            bn: "`T: 'static` মানে অমর ডেটা নয় — বরং অস্থায়ী বরোমুক্ত ডেটা (`String`, `Vec`, ইত্যাদি)।",
            en: "Remember `T: 'static` allows owned heap values created and dropped at runtime.",
          },
          {
            bn: "মাল্টি-থ্রেডেড শর্ট-লিভড ধার লাগলে `Arc` বানানোর আগে `std::thread::scope` বিবেচনা করো।",
            en: "Use `std::thread::scope` for parallel borrowing before reaching for `Arc` clones.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: `first_before<'a>` ফাংশনে আলাদা লাইফটাইম",
          en: "Mini Challenge: Write `prefix_before<'a>` With Independent Borrows",
        },
        prompt: {
          bn: "একটি ফাংশন `fn prefix_before<'a>(text: &'a str, sep: &str) -> &'a str` লেখো যা `sep` প্রথমবার যেখানে পাওয়া যায় তার আগের অংশটি রিটার্ন করে (না পেলে পুরো `text`)। খেয়াল করো `sep` অবশ্যই আলাদা স্কোপে ড্রপ হলেও রিটার্ন ভ্যালুটি যেন বৈধ থাকে!",
          en: "Write `fn prefix_before<'a>(text: &'a str, sep: &str) -> &'a str` returning the slice before the first occurrence of `sep` (or all of `text` if absent). Verify in `main()` that dropping `sep` early still keeps the returned slice valid!",
        },
        hint: {
          bn: "`text.split_once(sep).map_or(text, |(head, _)| head)` — এবং `sep`-এ `'a` দিও না!",
          en: "Do NOT attach `'a` to `sep`; use `text.split_once(sep).map_or(text, |(head, _)| head)`.",
        },
        lang: "rust",
        sampleSolution: `fn prefix_before<'a>(text: &'a str, sep: &str) -> &'a str {
    text.split_once(sep).map_or(text, |(head, _)| head)
}

fn main() {
    let line = String::from("Content-Type: application/json");
    let header_name = {
        let delimiter = String::from(":");
        prefix_before(&line, &delimiter)
    }; // delimiter dropped here, yet header_name stays completely valid!
    println!("Header: {header_name}");
}`,
      },
      nextBridge: {
        text: {
          bn: "এখন তোমার হাতে আছে Generics, Traits ও Lifetimes — Rust-এর মূল তিন স্তম্ভ! এবার এদের একসাথে কাজে লাগিয়ে লিখবো আধুনিক, দ্রুত ও পরিচ্ছন্ন **Closures (`Fn`/`FnMut`/`FnOnce`, `move`) ও Zero-Allocation Lazy Iterators!**",
          en: "You have conquered Rust's core triad: Generics, Traits, and Lifetimes! Next, put them to work writing expressive, zero-allocation **Closures (`Fn`/`FnMut`/`FnOnce`, `move`) & Lazy Iterators**!",
        },
        nextSlug: "rust-closures-iterators",
        nextTitle: {
          bn: "Closures ও Lazy Iterators",
          en: "Closures & Lazy Iterators",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 65: Closures (Fn/FnMut/FnOnce, move) & Lazy Iterators
  // =========================================================================
  {
    slug: "rust-closures-iterators",
    stageId: 1,
    order: 65,
    rustCurriculumTier: 2,
    codeMode: "rust-only",
    title: {
      bn: "Closures (`Fn`, `FnMut`, `FnOnce`, `move`) ও Zero-Allocation Lazy Iterators",
      en: "Closures (`Fn`, `FnMut`, `FnOnce`, `move`) & Zero-Allocation Lazy Iterators",
    },
    shortTitle: {
      bn: "Closures & Iterators",
      en: "Closures & Iterators",
    },
    summary: {
      bn: "Rust-এর ৩টি closure trait (`Fn`, `FnMut`, `FnOnce`) ও `move` ক্যাপচার বোঝো; `.filter().map().take()` দিয়ে কোনো মধ্যবর্তী হিপ-অ্যালোকেশন ছাড়াই lazy পাইপলাইন বানাও; কাস্টম `Iterator` লেখো ও `collect::<Result<Vec<_>, _>>()` ম্যাজিক শেখো।",
      en: "Master Rust's closure traits (`Fn`, `FnMut`, `FnOnce`) and `move` capture; build zero-allocation lazy `.filter().map().take()` pipelines; implement a custom `Iterator`, and unlock the `collect::<Result<Vec<_>, _>>()` idiom.",
    },
    readMinutes: 18,
    difficulty: "Intermediate",
    prerequisites: ["rust-lifetimes-mastery"],
    whyItMatters: {
      bn: "অনেক ভাষায় উচ্চ-স্তরের ফাংশনাল পাইপলাইন (`.filter().map()`) মানে প্রতিটি ধাপে নতুন তালিকা তৈরি ও GC চাপ। কিন্তু Rust-এর ইটারেটরগুলো **lazy** এবং monomorphized — কম্পাইলার পুরো পাইপলাইনটিকে একটি একক টাইট মেশিন-কোড লুপে ফিউজ করে দেয়! ফলে কোড হয় SQL/LINQ-এর মতো পঠনযোগ্য, অথচ স্পিড থাকে হাতে-লেখা C লুপের সমান।",
      en: "In many languages, chaining `.filter().map()` allocates intermediate lists at every step. In Rust, iterators are **lazy** and monomorphized—LLVM fuses the entire pipeline into a single tight machine loop. You get declarative readability with hand-written C loop speed.",
    },
    mentalModel: {
      heading: {
        bn: "ক্লোজার হলো ক্যাপচারসহ ফাংশন (`Fn ⊂ FnMut ⊂ FnOnce`); ইটারেটর হলো টান না দেওয়া পর্যন্ত নিষ্ক্রিয় পাইপলাইন",
        en: "Closures Capture Minimum Access (`Fn -> FnMut -> FnOnce`); Iterators Pull Lazily With Zero Extra Buffers",
      },
      paragraphs: [
        {
          bn: "একটি Rust closure (`|x| x + offset`) আশপাশের ভ্যারিয়েবল ক্যাপচার করতে ঠিক ততটুকু অধিকার নেয় যতটুকু তার দরকার: শুধু পড়লে **`Fn`** (`&T`), বদলালে **`FnMut`** (`&mut T`), আর কনজিউম/move করলে **`FnOnce`** (`T`)। এদের মধ্যে একটি সুন্দর অনুক্রম আছে: প্রতিটি `Fn` নিজেই `FnMut` এবং `FnOnce`; আর প্রতিটি `FnMut` নিজেই `FnOnce`। ফাংশন থেকে ক্লোজার রিটার্ন করতে বা থ্রেডে পাঠাতে **`move`** কীওয়ার্ড দিয়ে ওনারশিপ ভেতরে নিয়ে নিতে হয়।",
          en: "A Rust closure captures its environment with the *least* privilege required: **`Fn`** borrows immutably (`&T`), **`FnMut`** borrows mutably (`&mut T`), and **`FnOnce`** consumes by value (`T`)—callable at most once. The hierarchy nests cleanly: every `Fn` implements `FnMut`, and every `FnMut` implements `FnOnce`. Add **`move`** whenever the closure must outlive the scope that created it (such as returning a closure or spawning a thread).",
        },
        {
          bn: "Rust-এর `Iterator` কেবল একটি ট্রেইট (`type Item; fn next(&mut self) -> Option<Self::Item>;`)। `.filter()`, `.map()`, `.take()` হলো **lazy adapters** — এরা কোনো মধ্যবর্তী `Vec` তৈরি করে না এবং **একটি এলিমেন্টও প্রসেস করে না** যতক্ষণ না কোনো **consumer** (`.collect()`, `.sum()`, `.fold()`, `.for_each()`) `next()` কল করে।",
          en: "`Iterator` is remarkably minimal: just `type Item;` and `fn next(&mut self) -> Option<Self::Item>`. Adapters like `.filter()`, `.map()`, and `.take()` are **lazy**—they allocate zero intermediate `Vec`s and execute *nothing* until a **consumer** (`.collect()`, `.sum()`, `.fold()`, `.count()`) starts calling `next()`.",
        },
        {
          bn: "একটি দারুণ Rust সুপারপাওয়ার হলো **`collect::<Result<Vec<_>, _>>()`**! তোমার ইটারেটর যদি `Result<T, E>` উৎপন্ন করে, তবে `Result`-এর `FromIterator` ইমপ্লিমেন্টেশন প্রথম **`Err(e)`** দেখামাত্রই ইটারেশন থামিয়ে সেই `Err(e)` রিটার্ন করে — আর সবগুলো `Ok(v)` হলে একসাথে `Ok(Vec<T>)` বানিয়ে দেয়!",
          en: "One of Rust's cleanest idioms is **`collect::<Result<Vec<_>, _>>()`**. When an iterator yields `Result<T, E>`, `Result`'s `FromIterator` implementation collects successes into `Ok(Vec<T>)` and **short-circuits immediately** on the first `Err(e)`.",
        },
      ],
      analogy: {
        bn: "একটি ফ্যাক্টরিতে `.filter().map().take(3)` হলো কেবল কনভেয়র বেল্ট সাজিয়ে রাখা — এখনো বিদ্যুৎ দেওয়া হয়নি। `.collect()` চাপ দিলেই কেবল প্রথম ৩টি বৈধ পণ্য এক-এক করে পুরো লাইন পেরিয়ে বেরিয়ে আসে; বাকি ১০ লাখ আইটেম ছুঁয়েও দেখা হয় না!",
        en: "Chaining `.filter().map().take(3)` is assembling a factory conveyor—nothing moves yet. Calling `.collect()` turns on the motor and pulls just enough items until 3 pass through, skipping the remaining million entirely.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: `let it = (1..=5).map(|x| { println!(\"hit {x}\"); x * 2 }); println!(\"done\");` — এই কোডটি চালালে স্ক্রিনে কী প্রিন্ট হবে?",
        en: "Predict first: what does `let _it = (1..=5).map(|x| { println!(\"hit {x}\"); x * 2 }); println!(\"done\");` print?",
      },
      answer: {
        bn: "শুধু **`done`**! একটিও `hit ...` প্রিন্ট হবে না (এবং `rustc` `unused Map that must be used` ওয়ার্নিং দেবে)! কারণ `.map()` সম্পূর্ণ **lazy** — কোনো consumer (`.collect()`, `.for_each()`, `.count()`) কল না করলে ইটারেটর কখনোই চলে না।",
        en: "Only **`done`**! Zero `hit` lines execute (and `rustc` warns that iterators are lazy and do nothing unless consumed). Call `.collect()`, `.for_each()`, or `.sum()` to drive it.",
      },
    },
    visualizerId: "csharp-linq-pipeline",
    visualizerIntro: {
      bn: "নিচের পাইপলাইন ভিজ্যুয়ালাইজারে লক্ষ্য করো কীভাবে প্রতিটি এলিমেন্ট মধ্যবর্তী অ্যারে ছাড়াই `filter -> map -> take` ধাপগুলো দিয়ে একটির পর একটি প্রবাহিত হয়।",
      en: "Watch the pipeline visualizer below to see how lazy evaluation streams one item at a time through `filter -> map -> take` instead of materializing intermediate arrays.",
    },
    codeExample: {
      title: {
        bn: "`Fn`/`FnMut`/`FnOnce`, `move`, Lazy Chain, Custom `Iterator` ও `collect::<Result<Vec<_>, _>>()`",
        en: "`Fn`/`FnMut`/`FnOnce`, `move`, Lazy Chains, Custom `Iterator` & `collect::<Result<Vec<_>, _>>()`",
      },
      description: {
        bn: "তিনটি ক্লোজার ট্রেইট, `move` দিয়ে ক্লোজার রিটার্ন, জিরো-অ্যালোকেশন পাইপলাইন, কাস্টম `Fibonacci` ইটারেটর এবং শর্ট-সার্কিটিং `Result` কালেকশন।",
        en: "A runnable Rust program showcasing closure capture tiers, returning a `move` closure, lazy iterator chaining, a custom `Iterator` impl, and short-circuiting `collect::<Result<Vec<_>, _>>()`.",
      },
      c: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
// C uses function pointers + explicit context structs without capturing closures.
#include <stdio.h>
int main(void) {
    printf("Open the Rust tab for the full runnable Cargo example.\\n");
    return 0;
}`,
        note: {
          bn: "এই লেসনটি Rust-কেন্দ্রিক (`rust-only` মোডে C ট্যাব লুকানো থাকে)।",
          en: "This lesson is Rust-focused (hidden under `rust-only` mode).",
        },
        runCmd: "gcc note.c -o note && ./note",
      },
      rust: {
        code: `// Custom Iterator yielding Fibonacci numbers lazily
struct Fib {
    curr: u64,
    next: u64,
}

impl Fib {
    fn new() -> Self { Self { curr: 0, next: 1 } }
}

impl Iterator for Fib {
    type Item = u64;

    fn next(&mut self) -> Option<Self::Item> {
        let out = self.curr;
        self.curr = self.next;
        self.next = out + self.next;
        Some(out) // Infinite stream — safe because callers use .take()!
    }
}

// Returning a closure requires move so it owns factor
fn make_multiplier(factor: i32) -> impl Fn(i32) -> i32 {
    move |x| x * factor
}

fn call_once<F: FnOnce() -> String>(f: F) -> String { f() }
fn call_mut<F: FnMut(i32)>(mut f: F) { f(2); f(3); }

fn main() {
    // 1. Fn (borrows immutably / returned with move)
    let triple = make_multiplier(3);
    println!("Fn: {}", triple(7));

    // 2. FnMut (mutates captured state)
    let mut sum = 0;
    call_mut(|delta| sum += delta);
    println!("FnMut sum: {sum}");

    // 3. FnOnce (consumes captured String)
    let greeting = String::from("Consumed once!");
    println!("FnOnce: {}", call_once(move || greeting));

    // 4. Lazy iterator chain over an INFINITE custom Iterator (0 extra Vecs!)
    let even_fibs: Vec<u64> = Fib::new()
        .filter(|n| n % 2 == 0)
        .map(|n| n * 10)
        .take(5)
        .collect();
    println!("Even fibs x10: {:?}", even_fibs);

    // 5. collect::<Result<Vec<_>, _>>() short-circuits on the first Err!
    let good = ["10", "20", "30"]
        .into_iter()
        .map(str::parse::<i32>)
        .collect::<Result<Vec<_>, _>>();
    let bad = ["10", "oops", "30"]
        .into_iter()
        .map(str::parse::<i32>)
        .collect::<Result<Vec<_>, _>>();
    println!("good={:?}, bad={:?}", good, bad);
}`,
        note: {
          bn: "লক্ষ্য করো `Fib::new()` একটি **অসীম** ইটারেটর! তবুও `.filter().map().take(5).collect()` এক মুহূর্তেই শেষ হয় কারণ `.take(5)` মাত্র ৫টি মান পেলেই থেমে যায়।",
          en: "`Fib::new()` is an infinite iterator, yet `.filter().map().take(5).collect()` finishes instantaneously with zero wasted work or intermediate buffers.",
        },
        runCmd: "cargo run",
      },
      csharp: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
// C# LINQ uses lazy IEnumerable<T> with heap-allocated iterator/delegate objects.
Console.WriteLine("Open the Rust tab for the full runnable Cargo example.");`,
        note: {
          bn: "এই লেসনটি Rust-কেন্দ্রিক (`rust-only` মোডে C# ট্যাব লুকানো থাকে)।",
          en: "This lesson is Rust-focused (hidden under `rust-only` mode).",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "`Fn`, `FnMut`, `FnOnce` — সবচেয়ে কম প্রয়োজনীয় অধিকারই নেয়", en: "Closure traits encode capture mode (`Fn` -> `FnMut` -> `FnOnce`)" },
        detail: {
          bn: "শুধু পড়লে `Fn`, বদলালে `FnMut`, move/consume করলে `FnOnce`। API ডিজাইনে যতটা সম্ভব সাধারণ বাউন্ড (`FnOnce` / `FnMut`) নাও।",
          en: "Rust automatically implements the most permissive trait possible. Accept `FnOnce` when calling once, `FnMut` when mutating, and `Fn` only when shared calls are needed.",
        },
      },
      {
        title: { bn: "`move` দিয়ে ওনারশিপ ক্লোজারের ভেতরে নিয়ে যাও", en: "Use `move` when closures outlive their defining scope" },
        detail: {
          bn: "ফাংশন থেকে ক্লোজার রিটার্ন করতে বা `thread::spawn`-এ পাঠাতে `move` দিয়ে লোকাল ভ্যালু ক্যাপচার করো।",
          en: "Returning a closure or passing it to a thread almost always requires `move` so it does not hold dangling stack borrows.",
        },
      },
      {
        title: { bn: "ইটারেটর সম্পূর্ণ lazy — consumer ছাড়া কিছুই চলে না", en: "Iterators are lazy and fuse into tight loops" },
        detail: {
          bn: "`.filter().map().take()` কোনো মধ্যবর্তী `Vec` তৈরি করে না; `.collect()`, `.sum()`, বা `.for_each()` কল করলেই কেবল চলে।",
          en: "Adapters build zero-cost state machines on the stack and run only when pulled by a consuming method.",
        },
      },
      {
        title: { bn: "`collect::<Result<Vec<_>, _>>()` প্রথম এররেই থেমে যায়", en: "Short-circuit parsing cleanly with `collect::<Result<Vec<_>, _>>()`" },
        detail: {
          bn: "ম্যানুয়াল লুপ + `push` + `match` ছাড়াই সব বৈধ হলে `Ok(Vec<T>)` আর কোনোটি ভুল হলে প্রথম `Err(e)` রিটার্ন করে।",
          en: "Collects all `Ok` elements into a `Vec` or bails out on the very first `Err` automatically via `FromIterator`.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "পাইপলাইন পারফরম্যান্স (`.filter().map()`)", en: "Pipeline Overhead (`.filter().map()`)" },
        c: { bn: "হাতে লেখা `for` লুপ (কোনো ক্লোজার বা অ্যাডাপ্টার নেই)", en: "Hand-written `for` loop (no built-in lazy combinators)" },
        rust: { bn: "Monomorphized + lazy; LLVM একটি টাইট লুপে ফিউজ করে দেয় (জিরো ইন্টারমিডিয়েট অ্যালোকেশন)", en: "Lazy & monomorphized; LLVM fuses into a single loop with zero extra allocations" },
        csharp: { bn: "LINQ lazy, তবে সাধারণত ডেলিগেট ও `IEnumerator` অবজেক্ট হিপ অ্যালোকেশন ঘটায়", en: "LINQ is lazy but typically allocates enumerators/closures on the GC heap" },
      },
      {
        label: { bn: "ক্যাপচার সেফটি", en: "Closure Capture Safety" },
        c: { bn: "ম্যানুয়াল `void* ctx` — লাইফটাইম ভুললে UAF", en: "Manual `void* ctx` pointers with no lifetime checks" },
        rust: { bn: "কম্পাইলার `Fn`/`FnMut`/`FnOnce` ও লাইফটাইম যাচাই করে", en: "Borrow checker enforces `Fn`/`FnMut`/`FnOnce` and lifetimes statically" },
        csharp: { bn: "ক্যাপচার্ড ভ্যারিয়েবল GC-ম্যানেজড ক্লাসে উঠে যায় (ড্যাংলিং হয় না, অ্যালোকেশন হয়)", en: "Captured variables lift into heap display classes (safe, minor allocation)" },
      },
      {
        label: { bn: "ত্রুটিপূর্ণ স্ট্রিম হ্যান্ডলিং", en: "Collecting Fallible Items" },
        c: { bn: "ম্যানুয়াল এরর-কোড লুপ ও বাফার ফ্রি করা", en: "Manual loop with `goto cleanup` on error" },
        rust: { bn: "`.collect::<Result<Vec<_>, _>>()` — প্রথম `Err`-এ স্বয়ংক্রিয়ভাবে শর্ট-সার্কিট", en: "`.collect::<Result<Vec<_>, _>>()` short-circuits cleanly on first `Err`" },
        csharp: { bn: "এক্সেপশন থ্রো অথবা ম্যানুয়াল `foreach` চেক", en: "Exceptions or manual `foreach` early returns" },
      },
    ],
    quiz: [
      {
        id: "rs-t2-l4-q1",
        question: {
          bn: "একটি ক্লোজার তার ক্যাপচার করা `String` ভ্যারিয়েবলটিকে `drop(s)` দিয়ে consume করে ফেলে। এটি কোন closure trait ইমপ্লিমেন্ট করে?",
          en: "If a closure moves/consumes a captured `String` (e.g., calling `drop(s)`), which closure trait(s) does it implement?",
        },
        options: [
          { bn: "`Fn`, `FnMut`, এবং `FnOnce` — তিনটিই", en: "`Fn`, `FnMut`, and `FnOnce`" },
          { bn: "শুধু `FnMut` এবং `FnOnce`", en: "Only `FnMut` and `FnOnce`" },
          { bn: "শুধু **`FnOnce`**", en: "Only **`FnOnce`**" },
          { bn: "একটিও না; ক্লোজার ভ্যালু move করতে পারে না", en: "None; closures cannot consume captured values" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "ভ্যালুটি একবার consume হয়ে গেলে দ্বিতীয়বার কল করা অসম্ভব, তাই Rust এটিকে কেবল `FnOnce` ইমপ্লিমেন্ট করতে দেয়।",
          en: "Once the captured `String` is dropped, the closure cannot be called again—so it implements strictly `FnOnce`.",
        },
      },
      {
        id: "rs-t2-l4-q2",
        question: {
          bn: "`.iter()`, `.iter_mut()`, এবং `.into_iter()`-এর মধ্যে `Vec<String>`-এর ওপর ঠিক কী পার্থক্য?",
          en: "For a `Vec<String>`, what do `.iter()`, `.iter_mut()`, and `.into_iter()` yield?",
        },
        options: [
          { bn: "তিনটিই `String` move করে নেয়", en: "All three move `String` values out" },
          { bn: "`.iter()` দেয় `&String`, `.iter_mut()` দেয় `&mut String`, এবং `.into_iter()` দেয় ওন্ড `String` (ভেক্টর consume করে)", en: "`.iter()` yields `&String`, `.iter_mut()` yields `&mut String`, and `.into_iter()` moves owned `String`" },
          { bn: "`.iter()` দেয় `String` ক্লোন করে", en: "`.iter()` clones every `String`" },
          { bn: "`.into_iter()` কেবল `Copy` টাইপে কাজ করে", en: "`.into_iter()` works only on `Copy` elements" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Rust-এর ইটারেটর সরাসরি ওনারশিপ মডেলের সাথে মেলে: ধার (`&T`), মিউটেবল ধার (`&mut T`), অথবা ওনারশিপ ট্রান্সফার (`T`)।",
          en: "The three iterator methods mirror Rust's ownership modes: shared borrow, mutable borrow, and consuming move.",
        },
      },
      {
        id: "rs-t2-l4-q3",
        question: {
          bn: "`[\"1\", \"bad\", \"3\"].into_iter().map(str::parse::<i32>).collect::<Result<Vec<_>, _>>()` চালালে কী রিটার্ন হবে?",
          en: "What does `[\"1\", \"bad\", \"3\"].into_iter().map(str::parse::<i32>).collect::<Result<Vec<_>, _>>()` evaluate to?",
        },
        options: [
          { bn: "`Ok(vec![1, 3])` (ভুল আইটেম বাদ দিয়ে)", en: "`Ok(vec![1, 3])` (silently skipping `\"bad\"`)" },
          { bn: "রানটাইমে প্যানিক করে", en: "Panics at runtime on `\"bad\"`" },
          { bn: "`Err(ParseIntError)` — এবং `\"3\"` পার্সও করা হয় না (শর্ট-সার্কিট!)", en: "`Err(ParseIntError)` — short-circuiting immediately without parsing `\"3\"`" },
          { bn: "`Vec<Result<i32, ParseIntError>>`", en: "`Vec<Result<i32, ParseIntError>>`" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "`Result`'s `FromIterator` প্রথম `Err` পেলেই ইটারেশন থামিয়ে সেই `Err` রিটার্ন করে — তাই অপ্রয়োজনীয় পরের আইটেমগুলো আর প্রসেসই হয় না।",
          en: "Thanks to `Result`'s `FromIterator` implementation, collecting stops on the first `Err` and propagates it directly.",
        },
      },
      {
        id: "rs-t2-l4-q4",
        question: {
          bn: "কেন একটি ফাংশন থেকে লোকাল ভ্যারিয়েবল ব্যবহারকারী ক্লোজার রিটার্ন করতে হলে `move` কীওয়ার্ড লাগানো বাধ্যতামূলক?",
          en: "Why is `move` usually required when returning a closure that references a local variable?",
        },
        options: [
          { bn: "কারণ `move` ছাড়া ক্লোজার ইনলাইন হয় না", en: "Because non-`move` closures cannot be inlined" },
          { bn: "ফাংশন শেষ হলে লোকাল ভ্যারিয়েবল ড্রপ হয়ে যায়; `move` ছাড়া ক্লোজারটি একটি ড্যাংলিং রেফারেন্স ধারণ করত (`E0373`)", en: "Local variables drop when the function exits; `move` transfers ownership into the closure to prevent a dangling reference (`E0373`)" },
          { bn: "কারণ Rust-এ কেবল `FnOnce` রিটার্ন করা যায়", en: "Because Rust can only return `FnOnce` closures" },
          { bn: "কারণ `move` ক্লোজারকে হিপে পিন করে", en: "Because `move` pins the closure to the heap" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "লোকাল স্ট্যাক ভ্যারিয়েবল ধার করে বাইরে পাঠানো যায় না (`E0373`); `move` লাগালে ক্লোজারটি ডেটার নিজস্ব মালিক হয়ে নিরাপদে বাইরে বেরোতে পারে।",
          en: "`move` transfers captured values into the closure struct itself so it remains valid after the factory function returns.",
        },
      },
      {
        id: "rs-t2-l4-q5",
        question: {
          bn: "`let x = vec![1, 2, 3, 4].into_iter().filter(|n| n % 2 == 0).map(|n| n * 10);` — এই স্টেটমেন্ট চলাকালে কয়টি মধ্যবর্তী `Vec` অ্যালোকেট হয়?",
          en: "How many intermediate `Vec` heap allocations are created by `.into_iter().filter(...).map(...)` (before any `.collect()`)?",
        },
        options: [
          { bn: "২টি (একটি `filter`-এর জন্য, একটি `map`-এর জন্য)", en: "2 (one for `filter`, one for `map`)" },
          { bn: "১টি", en: "1" },
          { bn: "**০টি** — অ্যাডাপ্টারগুলো lazy এবং কেবল স্ট্যাকের ওপর একটি ছোট ইটারেটর স্ট্রাক্ট তৈরি করে", en: "**0** — adapters are lazy and compose into a small stack-allocated struct" },
          { bn: "প্রতিটি এলিমেন্টের জন্য ১টি করে", en: "1 per element processed" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "ইটারেটর অ্যাডাপ্টার কোনো নতুন হিপ বাফার বরাদ্দ করে না; `.collect()` কল করলেও কেবল চূড়ান্ত আউটপুটের জন্যই একটি `Vec` বরাদ্দ হয়!",
          en: "Adapters wrap each other as zero-allocation nested structs; only calling `.collect::<Vec<_>>()` allocates the final output buffer.",
        },
      },
    ],
    furtherReading: [
      {
        title: "The Rust Programming Language — Chapter 13: Closures and Iterators",
        author: "Steve Klabnik & Carol Nichols",
        section: { bn: "Fn/FnMut/FnOnce, move, Iterator trait & zero-cost adapters", en: "Fn/FnMut/FnOnce, move, Iterator trait & zero-cost adapters" },
        isFree: true,
        url: "https://doc.rust-lang.org/book/ch13-00-functional-features.html",
      },
      {
        title: "std::iter::Iterator Official Documentation",
        author: "The Rust Project Developers",
        section: { bn: "Laziness, adapters, consumers & FromIterator for Result", en: "Laziness, adapters, consumers & FromIterator for Result" },
        isFree: true,
        url: "https://doc.rust-lang.org/std/iter/trait.Iterator.html",
      },
      {
        title: "The Rust Performance Book — Iterators",
        author: "Nicholas Nethercote",
        section: { bn: "Avoiding intermediate collections and leveraging iterator fusion", en: "Avoiding intermediate collections and leveraging iterator fusion" },
        isFree: true,
        url: "https://nnethercote.github.io/perf-book/iterators.html",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "Closures ও Iterators-এর ৫টি মূল পরিভাষা",
          en: "5 Core Terms Behind Closures & Iterators",
        },
        intro: {
          bn: "ফাংশনাল সুন্দর কোডের সাথে সিস্টেমস-লেভেল স্পিড মেলাতে এই ৫টি ধারণা পরিষ্কার রাখা জরুরি।",
          en: "These five terms explain how Rust blends declarative pipelines with bare-metal speed.",
        },
        terms: [
          {
            term: "Fn / FnMut / FnOnce",
            meaning: {
              bn: "তিনটি ক্লোজার ট্রেইট — যথাক্রমে `&self` (পড়া), `&mut self` (বদলানো), এবং `self` (একবারই consume করা)।",
              en: "Closure call traits mirroring `&self` (read), `&mut self` (mutate), and `self` (consume once).",
            },
          },
          {
            term: "move Closure",
            meaning: {
              bn: "যে ক্লোজার ক্যাপচার করা ভ্যালু ধার না করে সরাসরি নিজের ভেতর move করে মালিক হয়ে যায়।",
              en: "A closure forced to take ownership of captured variables rather than borrowing them.",
            },
          },
          {
            term: "Iterator Adapter",
            meaning: {
              bn: "`.filter()`, `.map()`, `.take()`-এর মতো lazy মেথড যা একটি ইটারেটর নিয়ে নতুন ইটারেটর রিটার্ন করে।",
              en: "Lazy combinators like `.filter()` and `.map()` that transform an iterator without consuming it.",
            },
          },
          {
            term: "Consumer",
            meaning: {
              bn: "`.collect()`, `.sum()`, `.fold()`, `.for_each()`-এর মতো মেথড যা `next()` কল করে পাইপলাইনটি চালায়।",
              en: "Terminal methods like `.collect()` or `.sum()` that pull values through the pipeline.",
            },
          },
          {
            term: "FromIterator",
            meaning: {
              bn: "যে ট্রেইট `.collect()`-কে `Vec<T>`, `HashMap`, এমনকি শর্ট-সার্কিটিং `Result<Vec<T>, E>` বানাতে শেখায়।",
              en: "Trait powering `.collect()` for `Vec`, `HashSet`, `String`, and short-circuiting `Result`.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "ভুল পদ্ধতি: প্রতিটি ধাপে মধ্যবর্তী `Vec` অ্যালোকেট করা",
          en: "Anti-Pattern: Eager Loops With Multiple Intermediate `Vec` Allocations",
        },
        intro: {
          bn: "বড় ডেটাসেটে প্রতি ফিল্টার বা ম্যাপের পর নতুন `Vec` তৈরি করলে অপ্রয়োজনীয় হিপ অ্যালোকেশন ও মেমোরি কপি জমে যায়।",
          en: "Materializing a brand-new `Vec` after every transformation wastes allocations and destroys cache locality.",
        },
        lang: "rust",
        code: `fn top_even_squares(nums: &[i32]) -> Vec<i32> {
    let mut evens = Vec::new();      // Alloc #1
    for &n in nums {
        if n % 2 == 0 { evens.push(n); }
    }
    let mut squares = Vec::new();    // Alloc #2
    for n in evens {
        squares.push(n * n);
    }
    let mut out = Vec::new();        // Alloc #3
    for sq in squares.into_iter().take(3) {
        out.push(sq);
    }
    out
}

fn main() {
    println!("{:?}", top_even_squares(&[1, 2, 3, 4, 5, 6, 7, 8]));
}`,
        output: `[4, 16, 36]`,
        whyItFailed: [
          {
            bn: "কেবল প্রথম ৩টি মান দরকার ছিল, অথচ পুরো ইনপুটের সব জোড় সংখ্যার জন্য ২টি অতিরিক্ত `Vec` তৈরি হয়ে প্রসেস করা হয়েছে!",
            en: "Even though only 3 outputs were needed, all input items were processed and copied across three heap buffers.",
          },
          {
            bn: "লুপটি লম্বা ও নয়েজি — আসল উদ্দেশ্য ('প্রথম ৩টি জোড় সংখ্যার বর্গ') চট করে চোখে পড়ে না।",
            en: "Boilerplate loops obscure the simple intent: take the squares of the first 3 even numbers.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: একই কাজ ১টি জিরো-অ্যালোকেশন Lazy পাইপলাইনে",
            en: "Step 1: Collapse All 3 Loops Into One Lazy Pipeline",
          },
          explain: {
            bn: "`.take(3)` ব্যবহার করায় ইটারেটর `6` পর্যন্ত গিয়েই থেমে যায় — `7` আর `8` ছুঁয়েও দেখে না!",
            en: "Because iteration is pull-based, `.take(3)` halts the loop immediately after finding `6`.",
          },
          lang: "rust",
          code: `fn top_even_squares(nums: &[i32]) -> Vec<i32> {
    nums.iter()
        .copied()
        .filter(|n| n % 2 == 0)
        .map(|n| n * n)
        .take(3)
        .collect()
}

fn main() {
    println!("{:?}", top_even_squares(&[1, 2, 3, 4, 5, 6, 7, 8]));
}`,
          output: `[4, 16, 36]`,
          breakdown: [
            {
              bn: "কোনো মধ্যবর্তী `evens` বা `squares` ভেক্টর নেই — শুধু চূড়ান্ত `[4, 16, 36]` ভেক্টরটি তৈরি হয়।",
              en: "Zero intermediate buffers: only the final 3-element `Vec` is allocated.",
            },
            {
              bn: "`.copied()` `&i32` স্লাইস রেফারেন্সকে পরিষ্কারভাবে `i32` করে নেয়।",
              en: "`.copied()` turns `&i32` borrows cleanly into `i32` values without cluttering closures with `*n`.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: `Fn`, `FnMut`, `FnOnce` এক নজরে",
            en: "Step 2: Contrasting `Fn`, `FnMut`, and `FnOnce` Capture Modes",
          },
          explain: {
            bn: "একই সিনট্যাক্স `|...|` হলেও ভেতরে ক্যাপচার করা ভ্যারিয়েবল কীভাবে ব্যবহৃত হচ্ছে তা-ই ঠিক করে কোন ট্রেইট মিলবে।",
            en: "See how Rust inspects the closure body to pick the least restrictive capture mode automatically.",
          },
          lang: "rust",
          code: `fn run_fn(f: impl Fn(i32) -> i32) -> i32 { f(5) + f(5) }
fn run_mut(mut f: impl FnMut()) { f(); f(); }
fn run_once(f: impl FnOnce() -> usize) -> usize { f() }

fn main() {
    let base = 10;
    println!("Fn: {}", run_fn(|x| x + base)); // Borrows base immutably

    let mut hits = 0;
    run_mut(|| hits += 1);                    // Borrows hits mutably
    println!("FnMut hits: {hits}");

    let payload = String::from("rust");
    let len = run_once(|| {
        let owned = payload; // Moves payload out!
        owned.len()
    });
    println!("FnOnce len: {len}");
}`,
          output: `Fn: 30
FnMut hits: 2
FnOnce len: 4`,
          breakdown: [
            {
              bn: "`run_fn` ক্লোজারকে দুবার কল করেছে; `base` শুধু পড়া হয়েছে বলে এটি `Fn`।",
              en: "Reading `base` immutably lets `run_fn` call the closure multiple times even concurrently.",
            },
            {
              bn: "`payload` ভেতরে move হয়ে গেছে বলে তৃতীয় ক্লোজারটি কেবল `FnOnce` — এটিকে `run_mut`-এ দিলে `E0525` দেবে।",
              en: "Moving `payload` restricts the third closure to `FnOnce`; passing it to `run_mut` triggers `E0525`.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: নিজের কাস্টম `Iterator` ইমপ্লিমেন্ট করা",
            en: "Step 3: Implement a Custom `Iterator` (`Counter`)",
          },
          explain: {
            bn: "মাত্র `type Item` ও `fn next(&mut self)` লিখলেই `filter`, `map`, `zip`, `sum`, `collect` — ৭০+ স্ট্যান্ডার্ড মেথড বিনামূল্যে পাওয়া যায়!",
            en: "Implementing just one method (`next`) unlocks 70+ standard library combinators automatically.",
          },
          lang: "rust",
          code: `struct Countdown {
    current: u32,
}

impl Iterator for Countdown {
    type Item = u32;

    fn next(&mut self) -> Option<Self::Item> {
        if self.current == 0 {
            return None;
        }
        let val = self.current;
        self.current -= 1;
        Some(val)
    }
}

fn main() {
    let doubled: Vec<u32> = Countdown { current: 4 }.map(|n| n * 2).collect();
    let total: u32 = Countdown { current: 4 }.sum();
    println!("doubled={:?}, sum={total}", doubled);
}`,
          output: `doubled=[8, 6, 4, 2], sum=10`,
          breakdown: [
            {
              bn: "`None` রিটার্ন করলেই ইটারেটর শেষ হয়; `Some(val)` দিলে consumer পরের ধাপে এগোয়।",
              en: "Returning `None` signals end-of-stream; returning `Some(val)` yields the next element.",
            },
            {
              bn: "কোনো বাড়তি কোড না লিখেই `.map()`, `.collect()`, `.sum()` কাজ করছে কারণ `Iterator` ট্রেইটে সেগুলো default method!",
              en: "Default trait methods on `Iterator` provide the entire combinator ecosystem for free.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: `collect::<Result<Vec<_>, _>>()` ম্যাজিক",
            en: "Step 4: Fail-Fast Parsing With `collect::<Result<Vec<_>, _>>()`",
          },
          explain: {
            bn: "একটি স্ট্রিং তালিকা পার্স করার সময় কোনো একটি খারাপ ইনপুট পেলেই বাকিগুলো বাদ দিয়ে সঙ্গে সঙ্গে `Err` ফেরত নাও।",
            en: "Watch `collect` stop early on invalid input without writing a single explicit `if`/`match`.",
          },
          lang: "rust",
          code: `fn parse_ports(inputs: &[&str]) -> Result<Vec<u16>, std::num::ParseIntError> {
    inputs
        .iter()
        .inspect(|s| println!("parsing {s}"))
        .map(|s| s.parse::<u16>())
        .collect() // Return type tells turbofish to build Result<Vec<u16>, _>!
}

fn main() {
    println!("result = {:?}", parse_ports(&["80", "invalid", "443"]));
}`,
          output: `parsing 80
parsing invalid
result = Err(ParseIntError { kind: InvalidDigit })`,
          breakdown: [
            {
              bn: "আউটপুট দেখেছো? `parsing 443` প্রিন্টই হয়নি — `invalid` দেখেই পাইপলাইন শর্ট-সার্কিট হয়ে থেমে গেছে!",
              en: "`parsing 443` never ran—`collect()` short-circuited the instant `\"invalid\"` yielded `Err`.",
            },
            {
              bn: "রিটার্ন টাইপ `Result<Vec<u16>, _>` থাকায় এখানে turbofish না লিখলেও হয়েছে; ইনলাইন ভ্যারিয়েবলে হলে `.collect::<Result<Vec<_>, _>>()` লিখবে।",
              en: "The return signature drives type inference automatically; inline expressions use `.collect::<Result<Vec<_>, _>>()`.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "৪টি Closure ও Iterator সিম্বল যেগুলো মনে রাখা দরকার",
          en: "4 Closure & Iterator Symbols Worth Remembering",
        },
        items: [
          {
            symbol: "|x| x + 1",
            context: { bn: "ক্লোজার সিনট্যাক্স", en: "Closure parameter list" },
            meaning: {
              bn: "দুই পাইপের ভেতর প্যারামিটার থাকে; টাইপ প্রথম ব্যবহারের ওপর ভিত্তি করে স্বয়ংক্রিয়ভাবে নির্ধারিত হয়।",
              en: "Bars enclose parameters; types are inferred from the first call site and locked afterward.",
            },
          },
          {
            symbol: "move || ...",
            context: { bn: "ক্লোজারের শুরুতে `move`", en: "Ownership-taking closure" },
            meaning: {
              bn: "ক্লোজারের ভেতরে ব্যবহৃত বাইরের ভ্যালু ধার না করে move/কপি করে ক্লোজারের নিজের মালিকানায় নেয়।",
              en: "Forces captured variables to be moved (or copied if `Copy`) into the closure.",
            },
          },
          {
            symbol: ".iter() / .into_iter()",
            context: { bn: "কালেকশন ট্রাভার্স", en: "Borrow vs move iteration" },
            meaning: {
              bn: "`.iter()` কালেকশন অক্ষত রেখে `&T` দেয়; `.into_iter()` কালেকশন consume করে ওন্ড `T` দেয়।",
              en: "`.iter()` borrows elements (`&T`); `.into_iter()` consumes the collection and yields `T`.",
            },
          },
          {
            symbol: "collect::<Result<Vec<_>, _>>()",
            context: { bn: "Fallible iterator কালেকশন", en: "Short-circuiting Result collect" },
            meaning: {
              bn: "সব `Ok` হলে `Ok(Vec<T>)` বানায়; প্রথম `Err` পেলেই সাথে সাথে থেমে গিয়ে `Err(e)` রিটার্ন করে।",
              en: "Builds `Ok(Vec<T>)` if all succeed, or halts immediately on the first `Err`.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "iter.filter(|x| x > &0).map(|x| x * 2)",
          type: "Map<Filter<...>, _>",
          value: "lazy (0 work yet)",
          explanation: {
            bn: "এটি কেবল একটি নেস্টেড স্ট্রাক্ট; consumer কল না করা পর্যন্ত একটি এলিমেন্টও প্রসেস হয় না।",
            en: "Constructs a nested lazy state machine performing zero iterations until consumed.",
          },
        },
        {
          expr: "nums.iter().copied()",
          type: "Copied<Iter<'_, i32>>",
          value: "yields i32 instead of &i32",
          explanation: {
            bn: "`Copy` টাইপের স্লাইস ইটারেটর থেকে রেফারেন্স স্তরটি পরিষ্কারভাবে খুলে নেয়।",
            en: "Unwraps `&T` references cleanly into `T` values for `Copy` element types.",
          },
        },
        {
          expr: "Iterator::next(&mut self)",
          type: "Option<Self::Item>",
          value: "Some(item) or None",
          explanation: {
            bn: "পুরো Rust `Iterator` ইকোসিস্টেমের একমাত্র বাধ্যতামূলক মেথড।",
            en: "The single required method powering all 70+ default iterator adapters.",
          },
        },
        {
          expr: "items.iter().fold(0, |acc, x| acc + x)",
          type: "i32",
          value: "accumulated total",
          explanation: {
            bn: "Consumer মেথড যা একটি প্রাথমিক মান (`0`) নিয়ে পুরো স্ট্রিমকে এক মানের মধ্যে গুটিয়ে আনে।",
            en: "General-purpose consumer reducing an iterator stream into one accumulated result.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "Closures ও Iterators-এ ৩টি সাধারণ `rustc` ট্র্যাপ",
        en: "3 Common `rustc` Traps With Closures & Iterators",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: `Fn` প্রত্যাশিত জায়গায় `FnMut` ক্লোজার পাঠানো (`E0525`)",
            en: "Trap 1: Passing an `FnMut` Closure Where `Fn` Is Required (`E0525`)",
          },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `fn apply_twice<F: Fn()>(f: F) { f(); f(); }

fn main() {
    let mut count = 0;
    apply_twice(|| count += 1);
}`,
          errorOutput: `error[E0525]: expected a closure that implements the \`Fn\` trait, but this closure only implements \`FnMut\`
 --> src/main.rs:5:17
  |
5 |     apply_twice(|| count += 1);
  |     ----------- ^^-----^^^^^^
  |     |           |  |
  |     |           |  closure is \`FnMut\` because it mutates the variable \`count\` here`,
          correctCode: `fn apply_twice<F: FnMut()>(mut f: F) { f(); f(); }

fn main() {
    let mut count = 0;
    apply_twice(|| count += 1);
    println!("count = {count}");
}`,
          explanation: {
            bn: "তুমি যদি লাইব্রেরি ফাংশন লেখো, `Fn`-এর বদলে যতটা সম্ভব শিথিল বাউন্ড (`FnMut` বা `FnOnce`) নাও — তাহলে সব ধরনের ক্লোজারই পাস করা যাবে!",
            en: "Accept the weakest closure bound your function needs (`FnOnce` > `FnMut` > `Fn`) so callers get maximum flexibility.",
          },
        },
        {
          title: {
            bn: "Trap 2: Consumer ছাড়া ইটারেটর চেইন (কিছুই চলে না!)",
            en: "Trap 2: Unused Lazy Iterator Chain (Nothing Executes!)",
          },
          severity: "perf",
          lang: "rust",
          incorrectCode: `fn main() {
    let nums = [1, 2, 3];
    nums.iter().map(|n| println!("value = {n}"));
    println!("finished");
}`,
          errorOutput: `warning: unused \`Map\` that must be used
 --> src/main.rs:3:5
  |
3 |     nums.iter().map(|n| println!("value = {n}"));
  |     ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  |
  = note: iterators are lazy and do nothing unless consumed`,
          correctCode: `fn main() {
    let nums = [1, 2, 3];
    nums.iter().for_each(|n| println!("value = {n}"));
    println!("finished");
}`,
          explanation: {
            bn: "সাইড ইফেক্টের (যেমন প্রিন্ট/লগ) জন্য `.map()` নয় বরং `.for_each()` বা সাধারণ `for` লুপ ব্যবহার করো।",
            en: "Use `.for_each()` or a plain `for` loop for side effects—never leave an unconsumed `.map()`.",
          },
        },
        {
          title: {
            bn: "Trap 3: `move` ছাড়া ক্লোজার রিটার্ন করা (`E0373`)",
            en: "Trap 3: Returning a Borrowing Closure Without `move` (`E0373`)",
          },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `fn make_adder(k: i32) -> impl Fn(i32) -> i32 {
    |x| x + k
}`,
          errorOutput: `error[E0373]: closure may outlive the current function, but it borrows \`k\`, which is owned by the current function
 --> src/main.rs:2:5
  |
2 |     |x| x + k
  |     ^^^     - \`k\` is borrowed here
  |     |
  |     may outlive borrowed value \`k\``,
          correctCode: `fn make_adder(k: i32) -> impl Fn(i32) -> i32 {
    move |x| x + k
}`,
          explanation: {
            bn: "`k` কপি করে ক্লোজারের ভেতরে ঢুকিয়ে দিতে `move` লিখলেই ক্লোজারটি সম্পূর্ণ স্বয়ংসম্পূর্ণ হয়ে যায়।",
            en: "Adding `move` copies `k` into the returned closure so it no longer borrows from `make_adder`'s stack frame.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "পারফরম্যান্স ইনসাইট: ইটারেটর কেন প্রায়ই ম্যানুয়াল লুপের চেয়ে দ্রুত হয়?",
          en: "Performance Insight: Why Iterators Often Beat Manual Index Loops",
        },
        intro: {
          bn: "*The Rust Book* Ch. 13.4-এর বিখ্যাত দাবি: ইটারেটর কেবল সুন্দর নয়, অনেক সময় হাতে-লেখা `for i in 0..len` লুপের চেয়েও দ্রুত!",
          en: "Rust's iterators are famous for matching—and sometimes beating—manual index loops under LLVM optimization.",
        },
        blocks: [
          {
            title: {
              bn: "১. Bounds-Check Elimination",
              en: "1. Bounds-Check Elimination",
            },
            body: {
              bn: "তুমি যদি `for i in 0..data.len() { sum += data[i]; }` লেখো, Rust-কে প্রতিবার ইনডেক্স বাউন্ড চেক করার কথা ভাবতে হয়। কিন্তু `data.iter()` সরাসরি নিরাপদ পয়েন্টার-ইটারেটর দিয়ে স্লাইস ঘুরে আসে — LLVM প্রতি ধাপের বাউন্ড চেক বাদ দিয়ে স্বয়ংক্রিয়ভাবে SIMD ভেক্টরাইজ করতে পারে!",
              en: "Slice iterators advance an internal pointer bounded by `end`, making it trivial for LLVM to drop per-element bounds checks and auto-vectorize tight loops.",
            },
          },
          {
            title: {
              bn: "২. কখন সাধারণ `for` লুপ ভালো?",
              en: "2. When a Plain `for` Loop Reads Better",
            },
            body: {
              bn: "জটিল আর্লি রিটার্ন, একাধিক `break`/কন্ট্রোল-ফ্লো বা গভীর মিউটেবল স্টেট মেশিনের ক্ষেত্রে জোর করে `.fold()` লিখো না — সাধারণ `for` লুপ একই স্পিডে অনেক বেশি পরিষ্কার।",
              en: "Don't force complex early exits or multi-variable state machines into nested `.fold()` calls—a straightforward `for` loop compiles just as fast and reads far better.",
            },
          },
        ],
        checklist: [
          {
            bn: "ক্লোজার গ্রহণকারী API-তে সবচেয়ে নমনীয় বাউন্ড (`FnOnce` -> `FnMut` -> `Fn`) বেছে নাও।",
            en: "Accept the weakest closure trait required (`FnOnce`, then `FnMut`, then `Fn`).",
          },
          {
            bn: "মধ্যবর্তী `Vec` বাদ দিয়ে `.filter().map().take()` চেইন করে কেবল শেষে `.collect()` বা `.sum()` কল করো।",
            en: "Chain lazy adapters and allocate only once at the terminal `.collect()`.",
          },
          {
            bn: "fallible পার্সিং লুপকে `collect::<Result<Vec<_>, _>>()` দিয়ে পরিষ্কার ও fail-fast করো।",
            en: "Replace manual error-accumulating loops with short-circuiting `collect::<Result<Vec<_>, _>>()`.",
          },
          {
            bn: "সাইড ইফেক্ট চালাতে `.map()` নয়, `.for_each()` বা `for` লুপ ব্যবহার করো।",
            en: "Reserve `.map()` for pure transforms; use `.for_each()` or `for` loops for side effects.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: ইভেন্ট লাইন থেকে বৈধ ইউজার আইডি এক্সট্রাক্ট",
          en: "Mini Challenge: Parse Valid Positive IDs With Zero Extra Buffers",
        },
        prompt: {
          bn: "একটি ফাংশন `fn parse_ids(lines: &[&str]) -> Result<Vec<u64>, std::num::ParseIntError>` লেখো যা ফাঁকা লাইন ও `#` দিয়ে শুরু হওয়া কমেন্ট লাইন বাদ দেয়, স্পেস `trim()` করে, এবং প্রতিটি লাইনকে `u64`-এ পার্স করে প্রথম ত্রুটিতে শর্ট-সার্কিট করে।",
          en: "Write `fn parse_ids(lines: &[&str]) -> Result<Vec<u64>, std::num::ParseIntError>` that skips blank lines and `#` comments, trims whitespace, parses `u64`, and short-circuits on the first invalid ID.",
        },
        hint: {
          bn: "`.iter().map(|s| s.trim()).filter(|s| !s.is_empty() && !s.starts_with('#')).map(str::parse::<u64>).collect()`!",
          en: "Chain `.iter().map(|s| s.trim()).filter(...)` into `.map(str::parse::<u64>).collect()`.",
        },
        lang: "rust",
        sampleSolution: `use std::num::ParseIntError;

fn parse_ids(lines: &[&str]) -> Result<Vec<u64>, ParseIntError> {
    lines
        .iter()
        .map(|line| line.trim())
        .filter(|line| !line.is_empty() && !line.starts_with('#'))
        .map(str::parse::<u64>)
        .collect()
}

fn main() {
    let raw = ["  # header", "", " 101 ", "202", "  303"];
    println!("Valid: {:?}", parse_ids(&raw));
    let bad = ["101", "oops", "303"];
    println!("Invalid: {:?}", parse_ids(&bad));
}`,
      },
      nextBridge: {
        text: {
          bn: "তুমি এখন Rust-এর সব অ্যাবস্ট্রাকশন টুল হাতে পেয়ে গেছো! Tier 2-এর শেষ ও সবচেয়ে 'সিনিয়র-লেভেল' লেসনে আমরা দেখবো এগুলো মিলিয়ে কীভাবে প্রোডাকশন-গ্রেড **Idiomatic Rust API ডিজাইন** করা হয়: **Newtype, Typestate, `From`/`Into`/`AsRef`, `#[non_exhaustive]` এবং Orphan Rule (`E0117`)!**",
          en: "You now master all of Rust's core abstractions. In the Tier 2 finale, combine them into production-grade **Idiomatic Rust API Design**: **Newtypes, Typestate, `From`/`Into`/`AsRef`, `#[non_exhaustive]`, and the Orphan Rule (`E0117`)!**",
        },
        nextSlug: "rust-idiomatic-api-design",
        nextTitle: {
          bn: "Idiomatic Rust API Design",
          en: "Idiomatic Rust API Design",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 66: Idiomatic Rust API Design — Newtype, Typestate, From/AsRef, Orphan
  // =========================================================================
  {
    slug: "rust-idiomatic-api-design",
    stageId: 1,
    order: 66,
    rustCurriculumTier: 2,
    codeMode: "rust-only",
    title: {
      bn: "Idiomatic Rust API Design — Newtype, Typestate, `From`/`AsRef`, `#[non_exhaustive]` ও Orphan Rule",
      en: "Idiomatic Rust API Design — Newtype, Typestate, `From`/`AsRef`, `#[non_exhaustive]` & Orphan Rules",
    },
    shortTitle: {
      bn: "Idiomatic API Design",
      en: "Idiomatic API Design",
    },
    summary: {
      bn: "সিনিয়র Rust ইঞ্জিনিয়ারদের প্রিয় ৫টি প্যাটার্ন শেখো: জিরো-কস্ট Newtype (ইনভ্যারিয়েন্ট + orphan rule বাইপাস), `PhantomData` ভিত্তিক Typestate, এরগনমিক `From`/`Into`/`AsRef`, SemVer-সেফ `#[non_exhaustive]`, এবং coherence/`E0117` নিয়ম।",
      en: "Master five patterns of senior Rust API design: zero-cost newtypes (domain invariants + bypassing the orphan rule), `PhantomData` typestate machines, ergonomic `From`/`Into`/`AsRef`, SemVer-safe `#[non_exhaustive]`, and coherence/`E0117`.",
    },
    readMinutes: 20,
    difficulty: "Intermediate",
    prerequisites: ["rust-closures-iterators"],
    whyItMatters: {
      bn: "একটি API শুধু কাজ করলেই যথেষ্ট নয় — সেটি যেন **ভুলভাবে ব্যবহার করা কঠিন বা অসম্ভব** হয়! *Rust for Rustaceans* বইয়ের মূল শিক্ষা এটাই: প্রিমিটিভ `u64`/`String` পাস করার বদলে Newtype ও Typestate ব্যবহার করলে ভুল আর্গুমেন্ট অর্ডার, অবৈধ স্টেট ট্রানজিশন, ও ভঙ্গুর SemVer আপডেট — সবই কম্পাইল-টাইমেই আটকে দেওয়া যায়।",
      en: "A great API is not just correct—it is *hard to misuse*. Drawing from *Rust for Rustaceans*, replacing raw primitives and runtime flags with newtypes, typestates, and ergonomic trait conversions turns entire classes of production bugs into compile errors.",
    },
    mentalModel: {
      heading: {
        bn: "টাইপ সিস্টেমকে ব্যবহার করো 'বিনা খরচের গার্ডরেইল' হিসেবে: অবৈধ কল যেন কম্পাইলই না হয়",
        en: "Use the Type System as Zero-Cost Guardrails: Illegal Calls Should Not Compile",
      },
      paragraphs: [
        {
          bn: "**Newtype Pattern** (`pub struct Email(String);`) দুটি বড় কাজ করে: (১) প্রাইভেট ফিল্ড ও স্মার্ট কনস্ট্রাক্টর (`Email::parse`) দিয়ে একবার ভ্যালিডেট করলেই পুরো কোডবেসে এটি **নিশ্চিত বৈধ** (parse, don't validate!) — তাও রানটাইমে শূন্য অতিরিক্ত মেমোরি খরচে; (২) বাইরের ট্রেইট বাইরের টাইপে ইমপ্লিমেন্ট করতে বাধা দেওয়া **Orphan Rule (`E0117`)** বাইপাস করে!",
          en: "The **newtype pattern** (`pub struct Email(String);`) solves two huge problems with zero runtime cost: (1) keeping the inner field private behind `Email::parse` guarantees domain invariants everywhere (**parse, don't validate**), and (2) wrapping a foreign type lets you implement foreign traits without breaking the **orphan rule (`E0117`)**.",
        },
        {
          bn: "**Typestate Pattern** জিরো-বাইট `PhantomData<State>` দিয়ে অবজেক্টের বর্তমান ধাপকে সরাসরি তার টাইপে এনকোড করে। যেমন `RequestBuilder<NoUrl>` টাইপে `.send()` মেথডই থাকে না — `.url(...)` কল করলেই কেবল `RequestBuilder<HasUrl>` তৈরি হয় এবং `.send()` দৃশ্যমান হয়! অবৈধ স্টেট ট্রানজিশন কম্পাইল-টাইমেই অসম্ভব।",
          en: "The **typestate pattern** encodes lifecycle state directly into a zero-sized type parameter (`PhantomData<State>`). A `RequestBuilder<NoUrl>` literally has no `.send()` method—calling `.url(...)` transitions it to `RequestBuilder<HasUrl>`, making missing-URL bugs impossible to compile.",
        },
        {
          bn: "এরগনমিক লাইব্রেরির জন্য **`From<A> for B`** ইমপ্লিমেন্ট করো (ব্ল্যাংকেট ইমপ্লিমেন্টেশন বিনামূল্যে `Into<B>` দেয়!), ইনপুটে `&String`/`&Vec<T>`-এর বদলে `&str`/`&[T]` বা `impl AsRef<Path>` নাও, এবং পাবলিক `enum`/`struct`-এ **`#[non_exhaustive]`** বসাও যাতে ভবিষ্যতে নতুন ভ্যারিয়েন্ট যোগ করলে ইউজারদের কোড না ভাঙে (SemVer-safe)।",
          en: "For ergonomic public APIs, implement **`From<A> for B`** (which gives `Into<B>` automatically via std's blanket impl), accept `&str`/`&[T]` or `impl AsRef<Path>` instead of `&String`/`&Vec<T>`, and mark evolving public enums/structs **`#[non_exhaustive]`** so future additions stay SemVer-compatible.",
        },
      ],
      analogy: {
        bn: "একটি বিমানের বোর্ডিং গেটের কথা ভাবো: **`Email` Newtype** হলো সিলমোহর মারা ভেরিফায়েড পাসপোর্ট (গেটে আবার বানান চেক করতে হয় না); **`Typestate`** হলো একমুখী টার্নস্টাইল (চেক-ইন না করে প্লেনে ওঠার দরজাই খোলে না); আর **`#[non_exhaustive]`** হলো চুক্তিতে লেখা ছোট্ট নোট — 'ভবিষ্যতে নতুন ক্লাস যুক্ত হতে পারে'।",
        en: "Think of airport security: a **newtype** is a stamped boarding pass (validated once at the gate, trusted everywhere after); **typestate** is a one-way turnstile (you literally cannot reach the plane before clearing security); **`#[non_exhaustive]`** is a clause warning callers that new ticket classes may be added later.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: তুমি যদি সরাসরি `impl std::fmt::Display for Vec<String> { ... }` লেখো, Rust কি তা কম্পাইল করতে দেবে?",
        en: "Predict first: does Rust allow you to write `impl std::fmt::Display for Vec<String> { ... }` directly in your binary crate?",
      },
      answer: {
        bn: "না! **`E0117` (Orphan Rule violation)**! কারণ `Display` ট্রেইট এবং `Vec<T>` টাইপ — দুটিই `std`-এর (অর্থাৎ তোমার ক্র্যাটের বাইরের)। সমাধান: `struct DisplayVec(Vec<String>);` নিউটাইপ বানিয়ে তার ওপর `Display` ইমপ্লিমেন্ট করো!",
        en: "No! **`E0117` (orphan rule violation)**! Both `Display` and `Vec` belong to `std` (foreign to your crate). Fix it by wrapping with a local newtype: `struct DisplayVec(Vec<String>);`.",
      },
    },
    visualizerId: "architecture-layers",
    visualizerIntro: {
      bn: "নিচের আর্কিটেকচার ভিজ্যুয়ালাইজারে লক্ষ্য করো কীভাবে Newtype ও Typestate ডোমেইন বাউন্ডারিতে ইনভ্যারিয়েন্ট লক করে রাখে এবং `From`/`AsRef` বাইরের লেয়ারের সাথে পরিষ্কার অ্যাডাপ্টার হিসেবে কাজ করে।",
      en: "Use the architecture-layers visualizer below to see how newtypes, typestates, and `From`/`AsRef` conversions protect domain boundaries cleanly.",
    },
    codeExample: {
      title: {
        bn: "Newtype, Orphan Rule Wrapper, Typestate (`PhantomData`), `From`/`AsRef` ও `#[non_exhaustive]`",
        en: "Newtype, Orphan Wrapper, Typestate (`PhantomData`), `From`/`AsRef` & `#[non_exhaustive]`",
      },
      description: {
        bn: "প্রোডাকশন-মানের Idiomatic Rust API: প্রাইভেট-ফিল্ড নিউটাইপ, `Display` নিউটাইপ র‍্যাপার, কম্পাইল-টাইম `RequestBuilder<State>`, `From` কনভার্সন, `AsRef<str>`, ও `#[non_exhaustive]`।",
        en: "A complete runnable Rust program uniting invariant-enforcing newtypes, an orphan-rule wrapper, a `PhantomData` typestate builder, `From`/`Into`, `AsRef<str>`, and `#[non_exhaustive]`.",
      },
      c: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
// C lacks generics, PhantomData, and coherence rules for API-level typestates.
#include <stdio.h>
int main(void) {
    printf("Open the Rust tab for the full runnable Cargo example.\\n");
    return 0;
}`,
        note: {
          bn: "এই লেসনটি Rust-কেন্দ্রিক (`rust-only` মোডে C ট্যাব লুকানো থাকে)।",
          en: "This lesson is Rust-focused (hidden under `rust-only` mode).",
        },
        runCmd: "gcc note.c -o note && ./note",
      },
      rust: {
        code: `use std::fmt;
use std::marker::PhantomData;

// 1. Newtype enforcing a domain invariant (inner String is private!)
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct UserId(u64);

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Email(String);

impl Email {
    pub fn parse(raw: impl AsRef<str>) -> Result<Self, &'static str> {
        let s = raw.as_ref().trim();
        if s.contains('@') && !s.starts_with('@') && !s.ends_with('@') {
            Ok(Self(s.to_owned()))
        } else {
            Err("invalid email format")
        }
    }
}

// Implementing From<u64> for UserId gives Into<UserId> for free!
impl From<u64> for UserId {
    fn from(id: u64) -> Self {
        Self(id)
    }
}

// 2. Newtype bypassing the Orphan Rule (E0117) to implement Display on Vec<String>
struct TagList(Vec<String>);

impl fmt::Display for TagList {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        write!(f, "[{}]", self.0.join(", "))
    }
}

// 3. Typestate pattern using zero-byte PhantomData markers
struct NoUrl;
struct HasUrl;

struct RequestBuilder<State> {
    url: Option<String>,
    timeout_ms: u64,
    _state: PhantomData<State>,
}

impl RequestBuilder<NoUrl> {
    fn new() -> Self {
        Self { url: None, timeout_ms: 3000, _state: PhantomData }
    }

    // Consumes NoUrl builder and returns HasUrl builder!
    fn url(self, target: impl Into<String>) -> RequestBuilder<HasUrl> {
        RequestBuilder {
            url: Some(target.into()),
            timeout_ms: self.timeout_ms,
            _state: PhantomData,
        }
    }
}

impl<S> RequestBuilder<S> {
    fn timeout_ms(mut self, ms: u64) -> Self {
        self.timeout_ms = ms;
        self
    }
}

impl RequestBuilder<HasUrl> {
    // .send() literally DOES NOT EXIST on RequestBuilder<NoUrl>!
    fn send(self) -> String {
        format!("GET {} (timeout={}ms)", self.url.unwrap(), self.timeout_ms)
    }
}

// 4. #[non_exhaustive] lets libraries add variants later without breaking SemVer
#[non_exhaustive]
#[derive(Debug)]
pub enum ApiError {
    RateLimited,
    Unauthorized,
}

fn describe_error(err: &ApiError) -> &'static str {
    match err {
        ApiError::RateLimited => "retry later",
        ApiError::Unauthorized => "check token",
        // Downstream crates MUST include _ => ...
    }
}

fn main() {
    let uid: UserId = 42_u64.into(); // Free Into<UserId> from impl From<u64>!
    let email = Email::parse("  dev@rust.org  ").expect("valid email");
    println!("{:?} -> {:?}", uid, email);

    let tags = TagList(vec!["rust".into(), "api".into(), "typestate".into()]);
    println!("Tags: {tags}");

    // RequestBuilder::new().send(); // Compile error: method not found!
    let result = RequestBuilder::new()
        .timeout_ms(1500)
        .url("https://api.example.com/health")
        .send();
    println!("{result}");

    println!("Error hint: {}", describe_error(&ApiError::RateLimited));
}`,
        note: {
          bn: "খেয়াল করো: `RequestBuilder::new().send()` কম্পাইলই হবে না কারণ `.send()` কেবল `RequestBuilder<HasUrl>`-এ আছে — আর `PhantomData<State>` রানটাইমে **০ বাইট** জায়গা নেয়!",
          en: "`RequestBuilder::new().send()` is rejected at compile time because `.send()` exists strictly on `RequestBuilder<HasUrl>`, and `PhantomData` occupies **0 bytes** at runtime!",
        },
        runCmd: "cargo run",
      },
      csharp: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
// C# enforces similar invariants via readonly record structs and fluent builder interfaces.
Console.WriteLine("Open the Rust tab for the full runnable Cargo example.");`,
        note: {
          bn: "এই লেসনটি Rust-কেন্দ্রিক (`rust-only` মোডে C# ট্যাব লুকানো থাকে)।",
          en: "This lesson is Rust-focused (hidden under `rust-only` mode).",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "Newtype = শূন্য খরচে ডোমেইন নিরাপত্তা + Orphan Rule বাইপাস", en: "Newtypes give zero-cost safety and bypass `E0117`" },
        detail: {
          bn: "`UserId(u64)` আর `OrderId(u64)` কখনো ভুল করে অদলবদল হবে না, এবং লোকাল র‍্যাপারে যেকোনো বাইরের ট্রেইট ইমপ্লিমেন্ট করা যাবে।",
          en: "Private-field tuple structs enforce validation once at construction and act as local types for foreign trait impls.",
        },
      },
      {
        title: { bn: "Typestate দিয়ে অবৈধ স্টেট ট্রানজিশন কম্পাইল-টাইমেই বন্ধ করো", en: "Encode state machines in types with `PhantomData<State>`" },
        detail: {
          bn: "`RequestBuilder<NoUrl>` -> `RequestBuilder<HasUrl>` transitions রানটাইম `if self.url.is_none()` চেকের প্রয়োজন মুছে দেয়।",
          en: "Zero-sized markers restrict methods to the exact lifecycle states where calling them is valid.",
        },
      },
      {
        title: { bn: "`From` ইমপ্লিমেন্ট করো (বিনামূল্যে `Into` পাও!), `&str`/`AsRef` গ্রহণ করো", en: "Implement `From`, accept `&str`/`&[T]`/`impl AsRef`" },
        detail: {
          bn: "ইনপুটে `&String` বা `&Vec<T>` না নিয়ে `&str` বা `&[T]` নিলে স্ট্রিং লিটারাল, `String`, স্লাইস, ও অ্যারে সবই সরাসরি পাস করা যায়।",
          en: "Borrow slices rather than owning container refs so callers avoid unnecessary allocations.",
        },
      },
      {
        title: { bn: "`#[non_exhaustive]` দিয়ে SemVer-সেফ API তৈরি করো", en: "Evolve public enums and structs safely with `#[non_exhaustive]`" },
        detail: {
          bn: "ডাউনস্ট্রিম ইউজারদের `_ =>` বাধ্যতামূলক করে রাখে, ফলে নতুন ভ্যারিয়েন্ট বা ফিল্ড যোগ করা মেজর-ভার্সন ব্রেকিং চেঞ্জ হয় না।",
          en: "Forcing wildcard arms downstream lets library authors add variants or fields in minor releases.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "ভুল আর্গুমেন্ট / ইনভ্যারিয়েন্ট চেক", en: "Domain Invariants & Type Safety" },
        c: { bn: "`typedef uint64_t UserId;` (আসলে একই টাইপ, মিক্স হলেও কম্পাইল হয়!)", en: "`typedef uint64_t UserId;` is a transparent alias—no type error on mixup" },
        rust: { bn: "`struct UserId(u64);` — আলাদা টাইপ, শূন্য রানটাইম খরচ", en: "`struct UserId(u64);` is nominal and zero-cost at runtime" },
        csharp: { bn: "`readonly record struct UserId(ulong Value);` — ভালো, হালকা বক্সিং ঝুঁকি যদি ইন্টারফেস হয়", en: "`readonly record struct UserId(ulong Value);` provides strong nominal safety" },
      },
      {
        label: { bn: "কম্পাইল-টাইম স্টেট মেশিন (Typestate)", en: "Compile-Time Typestate" },
        c: { bn: "সম্ভব নয় (রানটাইম `enum` ফ্ল্যাগ + `assert`)", en: "Not possible (runtime state enum + assertions)" },
        rust: { bn: "নেটিভ `PhantomData<S>` + বাই-ভ্যালু `self` move (জিরো ওভারহেড!)", en: "First-class via `PhantomData<S>` and move semantics (zero runtime bytes)" },
        csharp: { bn: "ইমপারফেক্ট (ইন্টারফেস চেইনিং সম্ভব, কিন্তু পুরোনো অবজেক্ট রেফারেন্স consume করা যায় না)", en: "Partial via fluent interfaces (cannot statically prevent reusing old state reference)" },
      },
      {
        label: { bn: "কনফ্লিক্টিং ট্রেইট প্রতিরোধ (Coherence)", en: "Coherence / Orphan Rule" },
        c: { bn: "নেই (লিঙ্কার সিম্বল সংঘর্ষ হতে পারে)", en: "None (global C symbol collisions at link time)" },
        rust: { bn: "কঠোর Orphan Rule (`E0117`) — পুরো ইকোসিস্টেমে সংঘর্ষ অসম্ভব", en: "Strict orphan rule (`E0117`) prevents conflicting ecosystem impls" },
        csharp: { bn: "ইন্টারফেস ইমপ্লিমেন্টেশন কেবল টাইপের নিজস্ব ক্লাসেই সম্ভব", en: "Interfaces can only be implemented on the type declaration itself" },
      },
    ],
    quiz: [
      {
        id: "rs-t2-l5-q1",
        question: {
          bn: "একটি পাবলিক `struct Email(String);` নিউটাইপের ভেতরের ফিল্ডটি **private** রাখা (`pub` না করা) গুরুত্বপূর্ণ কেন?",
          en: "Why should the inner field of a validating newtype `pub struct Email(String);` remain private?",
        },
        options: [
          { bn: "কারণ `pub` দিলে রানটাইম সাইজ দ্বিগুণ হয়ে যায়", en: "Because making it `pub` doubles the struct's memory size" },
          { bn: "যাতে বাইরের কোড `Email::parse(...)` ভ্যালিডেশন এড়িয়ে সরাসরি `Email(\"bad\".into())` বানাতে বা ভেতরের মান বদলাতে না পারে", en: "To prevent external callers from bypassing `Email::parse(...)` or mutating the validated string into an invalid one" },
          { bn: "কারণ tuple struct-এ ফিল্ড `pub` করা Rust-এ নিষিদ্ধ", en: "Because tuple struct fields cannot be `pub` in Rust" },
          { bn: "কারণ প্রাইভেট ফিল্ড `From` ইমপ্লিমেন্ট করতে সাহায্য করে", en: "Because private fields auto-derive `From`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "নিউটাইপের আসল শক্তি হলো **parse, don't validate**: ফিল্ড প্রাইভেট রাখলে একটি `Email` ইনস্ট্যান্স হাতে থাকা মানেই নিশ্চিত যে সেটি বৈধ!",
          en: "Encapsulating the inner field guarantees the invariant holds everywhere an `Email` value exists.",
        },
      },
      {
        id: "rs-t2-l5-q2",
        question: {
          bn: "নিচের কোন ক্ষেত্রে Rust-এ Orphan Rule (**`E0117`**) ভঙ্গ হবে?",
          en: "Which `impl` block placed inside your own crate violates Rust's orphan rule (`E0117`)?",
        },
        options: [
          { bn: "`impl std::fmt::Display for MyLocalUser { ... }`", en: "`impl std::fmt::Display for MyLocalUser { ... }`" },
          { bn: "`impl MyLocalTrait for Vec<i32> { ... }`", en: "`impl MyLocalTrait for Vec<i32> { ... }`" },
          { bn: "`impl std::fmt::Display for Vec<i32> { ... }`", en: "`impl std::fmt::Display for Vec<i32> { ... }`" },
          { bn: "`impl MyLocalTrait for MyLocalUser { ... }`", en: "`impl MyLocalTrait for MyLocalUser { ... }`" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "`Display` ও `Vec<i32>` — দুটিই বাইরের (`std`)। Coherence নিশ্চিত করতে অন্তত ট্রেইট অথবা টাইপ — যেকোনো একটি অবশ্যই তোমার নিজের ক্র্যাটে সংজ্ঞায়িত হতে হবে।",
          en: "To guarantee coherence, either the trait or the implementing type must be local to your crate; wrap `Vec<i32>` in a newtype to implement `Display`.",
        },
      },
      {
        id: "rs-t2-l5-q3",
        question: {
          bn: "Typestate প্যাটার্নে `struct Builder<State> { ..., _state: PhantomData<State> }` লিখলে `PhantomData<State>` রানটাইমে কত বাইট জায়গা নেয়?",
          en: "How many bytes does `PhantomData<State>` occupy at runtime inside a typestate struct?",
        },
        options: [
          { bn: "৮ বাইট (একটি পয়েন্টার)", en: "8 bytes (one pointer)" },
          { bn: "১ বাইট (ট্যাগ)", en: "1 byte (tag)" },
          { bn: "**০ বাইট** — এটি সম্পূর্ণ কম্পাইল-টাইম মার্কার", en: "**0 bytes** — it is a zero-sized compile-time marker" },
          { bn: "`State` টাইপের সমান", en: "The exact size of `State`" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "`PhantomData<T>` একটি Zero-Sized Type (ZST) যা কেবল কম্পাইলারকে বলে `Builder` টাইপটি `State` ব্যবহার করে — মেশিন কোডে এর কোনো অস্তিত্ব নেই!",
          en: "`PhantomData<T>` is a ZST used purely for static type-checking and variance; LLVM erases it completely.",
        },
      },
      {
        id: "rs-t2-l5-q4",
        question: {
          bn: "একটি লাইব্রেরিতে `impl From<u64> for UserId` ইমপ্লিমেন্ট করলে সাধারণত আলাদা করে `Into<UserId>` ইমপ্লিমেন্ট করার দরকার হয় না কেন?",
          en: "Why should you implement `From<A> for B` rather than `Into<B> for A` directly in Rust?",
        },
        options: [
          { bn: "`Into` ট্রেইটটি Rust থেকে বাদ দেওয়া হয়েছে", en: "`Into` is deprecated in Rust" },
          { bn: "স্ট্যান্ডার্ড লাইব্রেরির একটি blanket impl (`impl<T, U> Into<U> for T where U: From<T>`) স্বয়ংক্রিয়ভাবে **`Into`** দিয়ে দেয়!", en: "The standard library provides a blanket impl (`impl<T, U> Into<U> for T where U: From<T>`) giving you **`Into`** for free!" },
          { bn: "`Into` কেবল `unsafe` কোডে কাজ করে", en: "`Into` works only inside `unsafe` blocks" },
          { bn: "`From` রানটাইমে `Into`-এর চেয়ে দ্রুত", en: "`From` generates faster assembly than `Into`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`From` ইমপ্লিমেন্ট করলে `From::from` এবং `.into()` — উভয়ই বিনামূল্যে পাওয়া যায়; কিন্তু শুধু `Into` ইমপ্লিমেন্ট করলে `From` পাওয়া যায় না।",
          en: "Implementing `From` unlocks both `UserId::from(id)` and `id.into()` via std's reflexive blanket implementation.",
        },
      },
      {
        id: "rs-t2-l5-q5",
        question: {
          bn: "একটি পাবলিক `enum Error` তে `#[non_exhaustive]` অ্যাট্রিবিউট যোগ করলে ডাউনস্ট্রিম ইউজারদের `match` ব্লকে কী প্রভাব পড়ে?",
          en: "What effect does `#[non_exhaustive]` on a public `enum` have on downstream crates matching against it?",
        },
        options: [
          { bn: "তারা আর `match` ব্যবহার করতেই পারে না", en: "They can no longer `match` on the enum at all" },
          { bn: "তাদের বাধ্যতামূলকভাবে একটি ওয়াইল্ডকার্ড আর্ম (`_ => ...`) লিখতে হয়, যাতে ভবিষ্যতে নতুন ভ্যারিয়েন্ট যোগ হলেও তাদের কোড না ভাঙে", en: "They must include a wildcard arm (`_ => ...`), letting the library add future variants without a SemVer break" },
          { bn: "এটি এনামটিকে হিপে অ্যালোকেট করে", en: "It heap-allocates the enum variants" },
          { bn: "এটি `Debug` ট্রেইট নিষ্ক্রিয় করে দেয়", en: "It disables `#[derive(Debug)]`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`#[non_exhaustive]` কেবল *বাইরের ক্র্যাটগুলোকে* `_ =>` দিতে বাধ্য করে; লাইব্রেরির নিজের ক্র্যাটের ভেতর তখনও সম্পূর্ণ exhaustive match চেক বজায় থাকে!",
          en: "Downstream callers must cover `_`, preserving minor-version compatibility while keeping exhaustive checking intact inside the defining crate.",
        },
      },
    ],
    furtherReading: [
      {
        title: "The Rust Programming Language — Chapter 20.2 & 20.3: Advanced Traits & Types",
        author: "Steve Klabnik & Carol Nichols",
        section: { bn: "Newtype pattern, orphan rule workaround & type aliases", en: "Newtype pattern, orphan rule workaround & type aliases" },
        isFree: true,
        url: "https://doc.rust-lang.org/book/ch20-02-advanced-traits.html",
      },
      {
        title: "Rust API Guidelines (Official)",
        author: "The Rust Project Developers",
        section: { bn: "Conversions (From/Into/AsRef), type safety & future proofing", en: "Conversions (From/Into/AsRef), type safety & future proofing" },
        isFree: true,
        url: "https://rust-lang.github.io/api-guidelines/",
      },
      {
        title: "Rust Compiler Error Index — E0117",
        author: "The Rust Project Developers",
        section: { bn: "Orphan rule & crate coherence guarantees", en: "Orphan rule & crate coherence guarantees" },
        isFree: true,
        url: "https://doc.rust-lang.org/error_codes/E0117.html",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "Idiomatic Rust API Design-এর ৫টি মূল পরিভাষা",
          en: "5 Core Terms Behind Idiomatic Rust APIs",
        },
        intro: {
          bn: "লাইব্রেরি লেখক ও সিনিয়র Rust ডেভেলপারদের দৈনন্দিন শব্দভান্ডার এই ৫টি ধারণাকে ঘিরেই ঘোরে।",
          en: "Every idiomatic Rust crate relies on these five design concepts to stay safe, ergonomic, and SemVer-clean.",
        },
        terms: [
          {
            term: "Newtype Pattern",
            meaning: {
              bn: "একক-ফিল্ড tuple struct যা জিরো রানটাইম খরচে ইনভ্যারিয়েন্ট রক্ষা করে ও orphan rule বাইপাস করে।",
              en: "A single-field tuple struct providing zero-cost nominal typing, validation guarantees, and foreign trait wrapping.",
            },
          },
          {
            term: "Typestate Pattern",
            meaning: {
              bn: "`PhantomData<State>` দিয়ে অবজেক্টের লাইফসাইকেল ধাপকে টাইপে এনকোড করা যাতে ভুল ক্রমে মেথড কল কম্পাইল না হয়।",
              en: "Encoding object state transitions inside type parameters so invalid calls fail at compile time.",
            },
          },
          {
            term: "Orphan Rule (E0117)",
            meaning: {
              bn: "কোনো ক্র্যাটে বাইরের ট্রেইট বাইরের টাইপের ওপর সরাসরি ইমপ্লিমেন্ট করতে না দেওয়ার coherence নিয়ম।",
              en: "Coherence rule requiring either the trait or the target type to be defined in the current crate.",
            },
          },
          {
            term: "AsRef<T> / From<T>",
            meaning: {
              bn: "স্ট্যান্ডার্ড কনভার্সন ট্রেইট যেগুলো অপ্রয়োজনীয় `.clone()` বা `.to_string()` ছাড়াই কলকারীকে আরাম দেয়।",
              en: "Standard conversion traits making function signatures accept diverse owned and borrowed types cleanly.",
            },
          },
          {
            term: "#[non_exhaustive]",
            meaning: {
              bn: "ভবিষ্যতে পাবলিক `enum` বা `struct`-এ নতুন ভ্যারিয়েন্ট/ফিল্ড যোগ করাকে SemVer-safe রাখার অ্যাট্রিবিউট।",
              en: "Attribute telling downstream crates that new variants or fields may be added in future minor versions.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "ভুল পদ্ধতি: Primitive Obsession ও রানটাইম-চেকড বিল্ডার",
          en: "Anti-Pattern: Primitive Obsession & Runtime-Checked State",
        },
        intro: {
          bn: "`u64` ও `String` সরাসরি পাস করলে দুটি আইডি উল্টে গেলেও কম্পাইলার চুপ থাকে — আর ভুল স্টেটে মেথড কল করলে প্রোডাকশনে প্যানিক!",
          en: "Passing raw primitives lets callers swap arguments silently, while optional builder fields fail only at runtime.",
        },
        lang: "rust",
        code: `fn transfer(from_account: u64, to_account: u64, cents: i64) {
    println!("Sending {cents} cents: {from_account} -> {to_account}");
}

fn send_http(url: Option<&str>) {
    let target = url.expect("url must be set before send!"); // Runtime panic!
    println!("GET {target}");
}

fn main() {
    let alice_id = 1001_u64;
    let bob_id = 2002_u64;
    // Accidentally swapped sender and receiver — compiles without a warning!
    transfer(bob_id, alice_id, -500);
    send_http(None);
}`,
        output: `Sending -500 cents: 2002 -> 1001
thread 'main' panicked at src/main.rs:6:22:
url must be set before send!`,
        whyItFailed: [
          {
            bn: "`bob_id`, `alice_id` উল্টে গেছে এবং অ্যামাউন্ট `-500` ঋণাত্মক — অথচ সবগুলোই সাধারণ সংখ্যা বলে কম্পাইলার ধরেনি।",
            en: "Swapping sender/receiver and passing negative money both compiled silently because raw integers carry zero domain meaning.",
          },
          {
            bn: "`send_http(None)` কম্পাইল হওয়ার পর রানটাইমে প্যানিক করে সার্ভিস ক্র্যাশ করেছে।",
            en: "Checking missing required fields at runtime crashes production instead of failing in the editor.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: Newtype দিয়ে আর্গুমেন্ট অদলবদল ও ঋণাত্মক মান বন্ধ করা",
            en: "Step 1: Lock Down Invariants With Private-Field Newtypes",
          },
          explain: {
            bn: "`AccountId`, `RecipientId` নয় — এমনকি `PositiveCents::new` দিয়ে ভ্যালিডেশন একবারেই নিশ্চিত করো।",
            en: "Wrap primitives in nominal newtypes and reject invalid values at the constructor boundary.",
          },
          lang: "rust",
          code: `#[derive(Debug, Clone, Copy)]
pub struct AccountId(u64);

#[derive(Debug, Clone, Copy)]
pub struct PositiveCents(u64);

impl PositiveCents {
    pub fn new(raw: i64) -> Result<Self, &'static str> {
        if raw > 0 { Ok(Self(raw as u64)) } else { Err("amount must be positive") }
    }
    pub fn get(self) -> u64 { self.0 }
}

fn transfer(from: AccountId, to: AccountId, amount: PositiveCents) {
    println!("Sending {} cents: {} -> {}", amount.get(), from.0, to.0);
}

fn main() {
    let amount = PositiveCents::new(500).expect("valid amount");
    transfer(AccountId(1001), AccountId(2002), amount);
    println!("Reject negative: {:?}", PositiveCents::new(-50));
}`,
          output: `Sending 500 cents: 1001 -> 2002
Reject negative: Err("amount must be positive")`,
          breakdown: [
            {
              bn: "`PositiveCents` ভ্যালু হাতে থাকা মানেই `amount.get() > 0` — ভেতরের ফাংশনগুলোতে আর কখনো ঋণাত্মক চেক লাগবে না!",
              en: "Holding a `PositiveCents` proves the amount is strictly positive without re-checking downstream.",
            },
            {
              bn: "রানটাইমে `AccountId` ঠিক ৮ বাইটের `u64` — শূন্য মেমোরি ও শূন্য CPU ওভারহেড।",
              en: "Zero-cost at runtime: identical memory layout and assembly instructions to raw `u64`.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: Orphan Rule (`E0117`) বাইপাস করতে Newtype র‍্যাপার",
            en: "Step 2: Bypass the Orphan Rule (`E0117`) With a Local Wrapper",
          },
          explain: {
            bn: "সরাসরি `Vec<String>`-এ `Display` ইমপ্লিমেন্ট করা নিষিদ্ধ, তাই একটি পাতলা লোকাল `struct Csv(Vec<String>)` তৈরি করো।",
            en: "Wrap the foreign `Vec<String>` in a crate-local tuple struct so `impl Display for Csv` satisfies coherence.",
          },
          lang: "rust",
          code: `use std::fmt;

struct Csv(Vec<String>);

impl fmt::Display for Csv {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        write!(f, "{}", self.0.join(", "))
    }
}

fn main() {
    let row = Csv(vec!["alice".into(), "admin".into(), "active".into()]);
    println!("CSV row: {row}");
}`,
          output: `CSV row: alice, admin, active`,
          breakdown: [
            {
              bn: "`Csv` তোমার নিজের ক্র্যাটের টাইপ, তাই এর ওপর `std::fmt::Display` ইমপ্লিমেন্ট করা ১০০% বৈধ!",
              en: "Because `Csv` is local to this crate, implementing foreign `Display` is completely legal.",
            },
            {
              bn: "এটিই *The Rust Book*-এর বিখ্যাত Newtype Wrapper প্যাটার্ন।",
              en: "Zero allocation overhead—the wrapper vanishes after type checking.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: Typestate দিয়ে একমুখী অর্ডার লাইফসাইকেল",
            en: "Step 3: One-Way Order Lifecycle With Typestate",
          },
          explain: {
            bn: "`Draft` -> `Paid` -> `Shipped`: পেমেন্ট না করে `ship()` কল করা অসম্ভব!",
            en: "Use by-value `self` transitions and `PhantomData` markers so unpaid orders literally cannot ship.",
          },
          lang: "rust",
          code: `use std::marker::PhantomData;

struct Draft;
struct Paid;
struct Shipped;

struct Order<State> {
    id: u64,
    _state: PhantomData<State>,
}

impl Order<Draft> {
    fn new(id: u64) -> Self { Self { id, _state: PhantomData } }
    fn pay(self) -> Order<Paid> { Order { id: self.id, _state: PhantomData } }
}

impl Order<Paid> {
    fn ship(self, carrier: &str) -> Order<Shipped> {
        println!("Order #{} shipped via {carrier}", self.id);
        Order { id: self.id, _state: PhantomData }
    }
}

fn main() {
    let draft = Order::new(77);
    let paid = draft.pay();
    // draft.pay(); // Compile error E0382: moved! Cannot pay twice!
    let _shipped = paid.ship("FastShip");
    println!("sizeof Order<Draft> = {} bytes", std::mem::size_of::<Order<Draft>>());
}`,
          output: `Order #77 shipped via FastShip
sizeof Order<Draft> = 8 bytes`,
          breakdown: [
            {
              bn: "একই অর্ডার দুবার পে করা (`draft.pay(); draft.pay();`) এবং পেমেন্ট ছাড়া শিপ করা — দুটি বাগই কম্পাইল-টাইমে নির্মূল!",
              en: "Both double-payment (`E0382`) and shipping-before-payment (`E0599`) vanish at compile time.",
            },
            {
              bn: "`Order<Draft>`-এর সাইজ মাত্র ৮ বাইট — `PhantomData` এক বিটও বাড়ায়নি!",
              en: "`size_of::<Order<Draft>>()` equals `size_of::<u64>()` (8 bytes)—zero runtime footprint.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: `From`/`Into`, `AsRef<str>` ও `#[non_exhaustive]`",
            en: "Step 4: Ergonomic `From`/`Into`, `AsRef<str>` & `#[non_exhaustive]`",
          },
          explain: {
            bn: "একই ফাংশনে `&str` ও `String` দুটোই নিতে `AsRef<str>` বা `&str` ব্যবহার করো এবং পাবলিক এনামকে `#[non_exhaustive]` দিয়ে ভবিষ্যতের জন্য সুরক্ষিত রাখো।",
            en: "Combine ergonomic borrowed parameters with future-proof `#[non_exhaustive]` enums.",
          },
          lang: "rust",
          code: `#[derive(Debug)]
struct Tag(String);

impl From<&str> for Tag {
    fn from(s: &str) -> Self { Self(s.to_lowercase()) }
}

fn print_label(label: impl AsRef<str>) {
    println!("label={}", label.as_ref());
}

#[non_exhaustive]
#[derive(Debug)]
pub enum AuthMode {
    ApiKey,
    OAuth2,
}

fn main() {
    let t: Tag = "Backend".into(); // Free Into<Tag> from From<&str>!
    println!("{:?}", t);

    print_label("static str");
    print_label(String::from("owned String"));
    println!("mode={:?}", AuthMode::OAuth2);
}`,
          output: `Tag("backend")
label=static str
label=owned String
mode=OAuth2`,
          breakdown: [
            {
              bn: "`From<&str>` ইমপ্লিমেন্ট করার ফলে `Tag::from(\"Backend\")` এবং `\"Backend\".into()` দুটোই কাজ করে।",
              en: "One `From` impl unlocks both explicit `Tag::from(...)` and ergonomic `.into()` calls.",
            },
            {
              bn: "`print_label` কোনো বাড়তি ক্লোন ছাড়াই `&str` এবং `String` — দুটোকেই গ্রহণ করে।",
              en: "`impl AsRef<str>` accepts `&str`, `String`, and smart string wrappers uniformly.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "৪টি API ডিজাইন সিম্বল ও অ্যাট্রিবিউট",
          en: "4 API Design Symbols & Attributes to Know Cold",
        },
        items: [
          {
            symbol: "PhantomData<S>",
            context: { bn: "`std::marker::PhantomData`", en: "Zero-sized typestate marker" },
            meaning: {
              bn: "কম্পাইলারকে বলে স্ট্রাক্টটি `S` টাইপ প্যারামিটারটি ব্যবহার করছে, অথচ রানটাইমে ০ বাইট জায়গা নেয়।",
              en: "Satisfies unused type-parameter rules at compile time with 0 bytes of runtime storage.",
            },
          },
          {
            symbol: "#[non_exhaustive]",
            context: { bn: "পাবলিক `enum`/`struct`-এর ওপরে", en: "SemVer future-proofing" },
            meaning: {
              bn: "বাইরের ক্র্যাটগুলোকে exhaustive `match` বা সরাসরি struct লিটারাল কনস্ট্রাকশন থেকে বিরত রাখে।",
              en: "Allows adding variants/fields later without breaking downstream callers.",
            },
          },
          {
            symbol: "impl AsRef<Path>",
            context: { bn: "ফাংশন প্যারামিটারে", en: "Ergonomic path/str borrowing" },
            meaning: {
              bn: "একই ফাংশনে `&str`, `String`, `&Path`, এবং `PathBuf` সবই সরাসরি গ্রহণ করে।",
              en: "Lets callers pass `&str`, `String`, `&Path`, or `PathBuf` without manual conversion.",
            },
          },
          {
            symbol: "impl From<A> for B",
            context: { bn: "ভ্যালু-টু-ভ্যালু কনভার্সন", en: "Canonical infallible conversion" },
            meaning: {
              bn: "সবসময় `Into`-এর বদলে `From` ইমপ্লিমেন্ট করো — `Into<B>` std থেকেই স্বয়ংক্রিয়ভাবে পাওয়া যায়।",
              en: "Implementing `From` automatically provides `Into` via the standard library blanket impl.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "std::mem::size_of::<PhantomData<Paid>>()",
          type: "usize",
          value: "0",
          explanation: {
            bn: "জিরো-সাইজড মার্কার: কম্পাইল শেষে এর কোনো বাইট থাকে না।",
            en: "Zero-sized type completely erased during compilation.",
          },
        },
        {
          expr: "let id: UserId = 42_u64.into();",
          type: "UserId",
          value: "UserId(42)",
          explanation: {
            bn: "`impl From<u64> for UserId` থাকায় `.into()` বিনামূল্যে কাজ করে।",
            en: "Enabled automatically by implementing `From<u64> for UserId`.",
          },
        },
        {
          expr: "fn open(p: impl AsRef<Path>)",
          type: "Generic wrapper",
          value: "accepts &str, String, PathBuf",
          explanation: {
            bn: "ভেতরে `p.as_ref()` করে নন-জেনেরিক হেল্পারে পাঠালে বাইনারি ব্লোটও হবে না!",
            en: "Combine with a non-generic inner function for ergonomic *and* compact code.",
          },
        },
        {
          expr: "pub struct Email(String);",
          type: "Opaque newtype",
          value: "private inner field",
          explanation: {
            bn: "প্রাইভেট ফিল্ড থাকায় কেবল `Email::parse` দিয়েই বৈধ ইনস্ট্যান্স তৈরি করা যায়।",
            en: "Enforces domain validation strictly at construction boundaries.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "Idiomatic API Design-এ ৩টি বাস্তব `rustc` ট্র্যাপ",
        en: "3 Real `rustc` Traps in Idiomatic API Design",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: Orphan Rule লঙ্ঘন (`E0117`)",
            en: "Trap 1: Violating the Orphan Rule (`E0117`)",
          },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `use std::fmt;

impl fmt::Display for Vec<i32> {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        write!(f, "{:?}", self)
    }
}`,
          errorOutput: `error[E0117]: only traits defined in the current crate can be implemented for types defined outside of the crate
 --> src/main.rs:3:1
  |
3 | impl fmt::Display for Vec<i32> {
  | ^^^^^^^^^^^^^^^^^^^^^^--------
  | |                     |
  | |                     \`Vec\` is not defined in the current crate
  | impl doesn't use only types from inside the current crate`,
          correctCode: `use std::fmt;

struct IntList(Vec<i32>);

impl fmt::Display for IntList {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        write!(f, "{:?}", self.0)
    }
}`,
          explanation: {
            bn: "এটি ইকোসিস্টেমকে সংঘর্ষ থেকে বাঁচায়; সমাধান সহজ — পাতলা একটি লোকাল নিউটাইপ `struct IntList(Vec<i32>)` তৈরি করো।",
            en: "Wrapping the foreign type in a crate-local newtype satisfies coherence without runtime cost.",
          },
        },
        {
          title: {
            bn: "Trap 2: পাবলিক API-তে `&String` বা `&Vec<T>` নেওয়া",
            en: "Trap 2: Accepting `&String` or `&Vec<T>` Instead of `&str` / `&[T]`",
          },
          severity: "perf",
          lang: "rust",
          incorrectCode: `fn slugify(title: &String) -> String {
    title.to_lowercase().replace(' ', "-")
}

fn main() {
    println!("{}", slugify("Hello Rust")); // Fails: expected &String, found &str!
}`,
          errorOutput: `error[E0308]: mismatched types
 --> src/main.rs:6:28
  |
6 |     println!("{}", slugify("Hello Rust"));
  |                    ------- ^^^^^^^^^^^^ expected \`&String\`, found \`&str\``,
          correctCode: `fn slugify(title: &str) -> String {
    title.to_lowercase().replace(' ', "-")
}

fn main() {
    let owned = String::from("Hello Rust");
    println!("{} | {}", slugify("Hello Rust"), slugify(&owned));
}`,
          explanation: {
            bn: "Deref coercion-এর কারণে `&str` নিলে `String`-এর রেফারেন্স `&owned` ও লিটারাল `\"Hello Rust\"` — দুটিই নির্ঝঞ্ঝাটে কাজ করে!",
            en: "Always accept `&str` (not `&String`) and `&[T]` (not `&Vec<T>`); deref coercion handles owned values automatically.",
          },
        },
        {
          title: {
            bn: "Trap 3: ভুল স্টেটে Typestate মেথড কল (`E0599`)",
            en: "Trap 3: Calling a Typestate Method in the Wrong State (`E0599`)",
          },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `use std::marker::PhantomData;
struct Locked;
struct Unlocked;
struct Door<S>(PhantomData<S>);
impl Door<Unlocked> { fn walk_through(&self) {} }

fn main() {
    let door: Door<Locked> = Door(PhantomData);
    door.walk_through();
}`,
          errorOutput: `error[E0599]: no method named \`walk_through\` found for struct \`Door<Locked>\` in the current scope
 --> src/main.rs:9:10
  |
9 |     door.walk_through();
  |          ^^^^^^^^^^^^ method not found in \`Door<Locked>\``,
          correctCode: `use std::marker::PhantomData;
struct Locked;
struct Unlocked;
struct Door<S>(PhantomData<S>);
impl Door<Locked> {
    fn unlock(self) -> Door<Unlocked> { Door(PhantomData) }
}
impl Door<Unlocked> { fn walk_through(&self) {} }

fn main() {
    let door: Door<Locked> = Door(PhantomData);
    let open = door.unlock();
    open.walk_through();
}`,
          explanation: {
            bn: "এটি বাগ নয় — এটিই Typestate-এর জয়! বন্ধ দরজা দিয়ে হেঁটে যাওয়ার চেষ্টা রান করার আগেই কম্পাইলার আটকে দিয়েছে।",
            en: "This compile error is the feature working as designed: invalid transitions cannot pass `cargo check`.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "সিনিয়র ট্রেড-অফ: কখন Typestate আর কখন Runtime `enum`?",
          en: "Senior Tradeoff: Compile-Time Typestate vs Runtime `enum`",
        },
        intro: {
          bn: "প্রতিটি স্টেট মেশিনেই Typestate লাগিও না! কখন কোনটি ভালো তা পরিষ্কার জানো।",
          en: "Typestate shines in builders and protocols, but runtime enums win when state comes from external input.",
        },
        blocks: [
          {
            title: {
              bn: "১. ডেটা যদি ডাটাবেস বা নেটওয়ার্ক থেকে আসে",
              en: "1. When State Is Only Known at Runtime",
            },
            body: {
              bn: "যদি একটি অর্ডারের স্ট্যাটাস Postgres থেকে JSON হয়ে আসে, তবে কম্পাইল-টাইমে জানা অসম্ভব এটি `Draft` নাকি `Paid`। তখন `enum OrderStatus` (Tier 1) সেরা; আর বিল্ডার API, HTTP হ্যান্ডশেক বা SQL ট্রানজাকশন লাইব্রেরিতে **Typestate** অদ্বিতীয়!",
              en: "For database rows or network packets whose state varies dynamically at runtime, stick with an algebraic `enum`. Reserve typestate for compile-time fluent builders, handshake steps, and resource locks.",
            },
          },
          {
            title: {
              bn: "২. `#[must_use]` ও Sealed Traits",
              en: "2. Finishing Touches: `#[must_use]` & Sealed Traits",
            },
            body: {
              bn: "ভ্যালিডেশন রিটার্ন বা `Result` যেন ভুল করে ফেলে দেওয়া না হয় সেজন্য `#[must_use]` লাগাও। আর পাবলিক ট্রেইটে ভবিষ্যতে নতুন মেথড যোগ করার স্বাধীনতা রাখতে হলে একটি প্রাইভেট সুপারট্রেইট (`pub trait MyTrait: private::Sealed`) ব্যবহার করো।",
              en: "Annotate pure builders and handles with `#[must_use]`, and use sealed supertraits when a public trait must not be implemented outside your crate.",
            },
          },
        ],
        checklist: [
          {
            bn: "প্রাইভেট ফিল্ডওয়ালা Newtype দিয়ে ডোমেইন ইনভ্যারিয়েন্ট একবারেই বাউন্ডারিতে ভ্যালিডেট করো।",
            en: "Parse, don't validate: enforce domain invariants once inside private-field newtype constructors.",
          },
          {
            bn: "`Into` না লিখে সবসময় `From` ইমপ্লিমেন্ট করো; প্যারামিটারে `&str`/`&[T]`/`impl AsRef` ব্যবহার করো।",
            en: "Implement `From` (never bare `Into`) and prefer `&str`/`&[T]`/`impl AsRef` in inputs.",
          },
          {
            bn: "বিল্ডার বা প্রোটোকলে অবৈধ কল আটকাতে জিরো-বাইট `PhantomData` Typestate ব্যবহার করো।",
            en: "Use `PhantomData` typestate markers where valid call sequences are known statically.",
          },
          {
            bn: "লাইব্রেরির পাবলিক `enum`/`struct`-এ SemVer সুরক্ষার জন্য `#[non_exhaustive]` যুক্ত করো।",
            en: "Mark evolving public enums and structs `#[non_exhaustive]` to keep minor releases compatible.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: `ConfigBuilder<MissingHost>` -> `ConfigBuilder<Ready>`",
          en: "Mini Challenge: Build a Typestate `ConfigBuilder`",
        },
        prompt: {
          bn: "একটি `ConfigBuilder<State>` বানাও যেখানে `.host(impl Into<String>)` কল করলে তবেই `ConfigBuilder<HasHost>` তৈরি হয় এবং কেবল তখনই `.build() -> ServerConfig` কল করা যায়। সাথে `.port(u16)` মেথডটি যেকোনো স্টেটে কাজ করতে দাও।",
          en: "Create `ConfigBuilder<State>` where `.host(impl Into<String>)` transitions `MissingHost -> HasHost`, `.port(u16)` works in either state, and `.build() -> ServerConfig` exists strictly on `ConfigBuilder<HasHost>`.",
        },
        hint: {
          bn: "`.port(mut self, p: u16) -> Self` লেখো একটি জেনেরিক `impl<S> ConfigBuilder<S>` ব্লকের ভেতর!",
          en: "Put `.port(mut self, port: u16) -> Self` inside a generic `impl<S> ConfigBuilder<S>` block so it stays callable in both states.",
        },
        lang: "rust",
        sampleSolution: `use std::marker::PhantomData;

struct MissingHost;
struct HasHost;

#[derive(Debug)]
struct ServerConfig {
    host: String,
    port: u16,
}

struct ConfigBuilder<S> {
    host: Option<String>,
    port: u16,
    _state: PhantomData<S>,
}

impl ConfigBuilder<MissingHost> {
    fn new() -> Self {
        Self { host: None, port: 8080, _state: PhantomData }
    }

    fn host(self, host: impl Into<String>) -> ConfigBuilder<HasHost> {
        ConfigBuilder {
            host: Some(host.into()),
            port: self.port,
            _state: PhantomData,
        }
    }
}

impl<S> ConfigBuilder<S> {
    fn port(mut self, port: u16) -> Self {
        self.port = port;
        self
    }
}

impl ConfigBuilder<HasHost> {
    fn build(self) -> ServerConfig {
        ServerConfig {
            host: self.host.unwrap(),
            port: self.port,
        }
    }
}

fn main() {
    let cfg = ConfigBuilder::new().port(9090).host("0.0.0.0").build();
    println!("{:?}", cfg);
}`,
      },
      nextBridge: {
        text: {
          bn: "অভিনন্দন! তুমি Rust Tier 2 (Generics, Traits & `dyn Trait`, Lifetimes, Closures/Iterators, Idiomatic API Design) সম্পূর্ণ করে ফেলেছো! এবার Tier 3-এ আমরা গভীরে ঢুকবো হিপ ও কনকারেন্সির দুনিয়ায়: **Smart Pointers (`Box`, `Rc`, `Arc`, `RefCell` ও Interior Mutability)!**",
          en: "Congratulations—you have completed Rust Tier 2! Next in Tier 3, step into heap structures and shared ownership with **Smart Pointers (`Box`, `Rc`, `Arc`, `RefCell`, and Interior Mutability)!**",
        },
        nextSlug: "rust-smart-pointers",
        nextTitle: {
          bn: "Smart Pointers (`Box`, `Rc`, `Arc`, `RefCell`)",
          en: "Smart Pointers (`Box`, `Rc`, `Arc`, `RefCell`)",
        },
      },
    },
  },
];
