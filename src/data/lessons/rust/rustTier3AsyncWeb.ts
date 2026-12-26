import type { LessonData } from "@/types/content";

export const RUST_TIER3_LESSONS: LessonData[] = [
  // =========================================================================
  // LESSON 67: Smart Pointers — Box, Deref, Drop, Rc, RefCell & Weak
  // =========================================================================
  {
    slug: "rust-smart-pointers",
    stageId: 1,
    order: 67,
    rustCurriculumTier: 3,
    codeMode: "rust-only",
    title: {
      bn: "Smart Pointers: `Box<T>`, `Deref`, `Drop`, `Rc<T>`, `RefCell<T>` ও `Weak<T>`",
      en: "Smart Pointers: `Box<T>`, `Deref`, `Drop`, `Rc<T>`, `RefCell<T>` & `Weak<T>`",
    },
    shortTitle: {
      bn: "Smart Pointers & Weak<T>",
      en: "Smart Pointers & Weak<T>",
    },
    summary: {
      bn: "রিকার্সিভ ডেটা স্ট্রাকচারের জন্য `Box<T>`, কাস্টম পয়েন্টার আচরণের জন্য `Deref` ও `Drop` ট্রেইট, সিঙ্গেল-থ্রেড শেয়ার্ড ওনারশিপে `Rc<T>`, রানটাইম বরো-চেকের `RefCell<T>`, এবং রেফারেন্স-সাইকেল মেমোরি লিক ভাঙতে `Weak<T>` শেখো।",
      en: "Master `Box<T>` for recursive types, `Deref` and `Drop` traits for smart pointer ergonomics and RAII cleanup, `Rc<T>` for shared single-threaded ownership, `RefCell<T>` for interior mutability, and `Weak<T>` to break reference-cycle leaks.",
    },
    readMinutes: 20,
    difficulty: "Advanced",
    prerequisites: ["rust-idiomatic-api-design", "stack-vs-heap"],
    whyItMatters: {
      bn: "Rust-এর সাধারণ রেফারেন্স (`&T`) শুধু ডেটা ধার নেয় — কিন্তু গ্রাফ, ট্রি, ডাবলি-লিঙ্কড লিস্ট বা বড় রিকার্সিভ AST বানাতে গেলে কখনো একাধিক মালিক (multiple owners) লাগে, কখনো আবার অপরিবর্তনীয় রেফারেন্সের ভেতরেও ডেটা বদলাতে হয় (interior mutability)। স্মার্ট পয়েন্টারগুলো তোমাকে Rust-এর মেমোরি নিরাপত্তা অক্ষুণ্ণ রেখেই এই জটিল ডেটা স্ট্রাকচারগুলো তৈরি করার শক্তি দেয়।",
      en: "Plain references (`&T`) only borrow data, yet real-world trees, graphs, caches, and ASTs often require heap indirection, shared ownership, or interior mutability. Smart pointers unlock these structures while keeping memory safety enforceable by the compiler and minimal runtime checks.",
    },
    mentalModel: {
      heading: {
        bn: "সাধারণ রেফারেন্স শুধু ধার করে; স্মার্ট পয়েন্টার ডেটার মালিক হয়ে অতিরিক্ত নিয়ম প্রয়োগ করে",
        en: "References Only Borrow; Smart Pointers Own Data and Enforce Extra Invariants",
      },
      paragraphs: [
        {
          bn: "একটি **`Box<T>`** ডেটাকে হিপে (heap) রাখে এবং স্ট্যাকে শুধু একটি ফিক্সড-সাইজ পয়েন্টার (৬৪-বিটে ৮ বাইট) রাখে। তাই কম্পাইল-টাইমে অজানা সাইজের রিকার্সিভ টাইপ (যেমন `enum List { Cons(i32, Box<List>), Nil }`), বড় স্ট্রাক্ট move করার খরচ কমানো, কিংবা `Box<dyn Trait>` ট্রেইট অবজেক্টের জন্য `Box<T>` অপরিহার্য।",
          en: "**`Box<T>`** allocates `T` on the heap while leaving a fixed-size pointer (8 bytes on 64-bit) on the stack. That makes it essential for recursive types (`enum List { Cons(i32, Box<List>), Nil }`), avoiding large stack moves, and owning trait objects (`Box<dyn Trait>`).",
        },
        {
          bn: "প্রতিটি স্মার্ট পয়েন্টার সাধারণত দুটি মূল ট্রেইট বাস্তবায়ন করে: **`Deref`** (যাতে `*ptr` এবং স্বয়ংক্রিয় Deref coercion-এর মাধ্যমে `&MyBox<String>` সরাসরি `&str`-এ রূপান্তরিত হয়) এবং **`Drop`** (যাতে ভ্যালুটি স্কোপ থেকে বের হলেই স্বয়ংক্রিয়ভাবে মেমোরি, ফাইল বা লক রিলিজ হয় — অর্থাৎ RAII)।",
          en: "Smart pointers are ordinary structs implementing two key traits: **`Deref`** (enabling `*ptr` and automatic deref coercion from `&MyBox<String>` to `&str`) and **`Drop`** (guaranteeing deterministic RAII cleanup of memory, sockets, or locks when scope exits).",
        },
        {
          bn: "একই থ্রেডে একটি ডেটার একাধিক মালিক লাগলে **`Rc<T>`** ব্যবহার করো — এটি স্ট্রং রেফারেন্স কাউন্ট রাখে (`Rc::clone` শুধু কাউন্টার বাড়ায়, ডেটা কপি করে না)। আর অপরিবর্তনীয় `&Rc<T>`-এর ভেতরের ডেটা বদলাতে হলে **`Rc<RefCell<T>>`** কম্বিনেশন নাও; তবে মনে রাখো, `RefCell<T>` বরো রুল কম্পাইল-টাইমে নয় বরং **রানটাইমে** চেক করে, এবং ভুল করলে প্যানিক করে! সবশেষে, প্যারেন্ট-চাইল্ড সাইকেল তৈরি হলে চাইল্ড থেকে প্যারেন্টের দিকে **`Weak<T>`** রাখো যাতে স্ট্রং কাউন্ট শূন্যে নেমে মেমোরি মুক্ত হতে পারে।",
          en: "When one thread needs multiple owners of the same value, reach for **`Rc<T>`** (cheap `Rc::clone` increments a strong counter without deep copying). To mutate through shared ownership, compose **`Rc<RefCell<T>>`**—trading compile-time borrow checks for runtime checks that panic on conflicts. Whenever nodes point back at ancestors, store **`Weak<T>`** instead of `Rc<T>` so strong counts reach zero and no memory leaks.",
        },
      ],
      analogy: {
        bn: "একটি পড়ার ঘরের (heap data) লাইটের সুইচ ভাবো: **`Rc<T>`** হলো ঘরের ভেতর থাকা প্রতিটি মানুষের হিসাব — শেষ মানুষটি বেরিয়ে গেলে (`strong_count == 0`) তবেই লাইট নিভিয়ে দেওয়া হয়। **`Weak<T>`** হলো বাইরে থেকে জানালা দিয়ে উঁকি দেওয়া দর্শক — সে লাইট জ্বালাতে বা নেভাতে বাধা দেয় না, আর ভেতরে কেউ আছে কি না তা দেখতে `upgrade()` করে `Option<Rc<T>>` চায়। যদি দুজন মানুষ পরস্পরকে আঁকড়ে ধরে বের হতে না পারে (reference cycle), তবে লাইট সারা জীবন জ্বলে থাকবে — এটাই মেমোরি লিক!",
        en: "Imagine a study room light: **`Rc<T>`** counts people *inside* the room, turning off the light only when the last person leaves (`strong_count == 0`). **`Weak<T>`** is an observer outside the window—it never keeps the light on, and calls `upgrade()` to get `Option<Rc<T>>` before entering. If two people refuse to leave until the other does (a reference cycle), the light stays on forever: a memory leak.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: `let cell = RefCell::new(10); let a = cell.borrow_mut(); let b = cell.borrow();` — এই কোডটি কি কম্পাইল হবে? আর রান করলে কী ঘটবে?",
        en: "Predict first: given `let cell = RefCell::new(10); let a = cell.borrow_mut(); let b = cell.borrow();`, does this compile? What happens at runtime?",
      },
      answer: {
        bn: "এটি **সম্পূর্ণ নির্ভুলভাবে কম্পাইল হবে**, কারণ `RefCell<T>` বরো নিয়ম কম্পাইল-টাইমে চেক করে না! কিন্তু রান করার সাথে সাথে `b = cell.borrow()` লাইনে প্রোগ্রামটি **`already mutably borrowed: BorrowError`** মেসেজ দিয়ে **প্যানিক** করবে, কারণ `a` এখনো স্কোপে সক্রিয়।",
        en: "It **compiles cleanly** because `RefCell<T>` defers borrow checking to runtime—then **panics** immediately on `cell.borrow()` with `already mutably borrowed: BorrowError` while `a` is still alive.",
      },
    },
    visualizerId: "rust-ownership-move",
    visualizerIntro: {
      bn: "Rust Ownership ভিজ্যুয়ালাইজারে খেয়াল করো কীভাবে স্ট্যাকের মালিকানা পয়েন্টার হিপের ডেটা নির্দেশ করে; `Box<T>`-এ মালিক ঠিক একজন, আর `Rc<T>`-এ একই হিপ অ্যালোকেশনের স্ট্রং কাউন্টার একাধিক মালিককে ট্র্যাক করে।",
      en: "Use the Rust Ownership visualizer below to picture stack handles pointing at heap allocations: `Box<T>` preserves a single owner, while `Rc<T>` tracks multiple owners via a shared reference count.",
    },
    codeExample: {
      title: {
        bn: "ট্রি নোড: `Box<T>`, কাস্টম `Deref`/`Drop`, `Rc<RefCell<T>>` এবং লিক-মুক্ত `Weak<T>`",
        en: "Leak-Free Tree: `Box<T>`, Custom `Deref`/`Drop`, `Rc<RefCell<T>>` & `Weak<T>`",
      },
      description: {
        bn: "একটি রানএবল Rust প্রোগ্রামে রিকার্সিভ `Box<T>`, নিজস্ব `Deref`/`Drop` গার্ড, এবং `Rc<RefCell<Node>>` + `Weak<Node>` প্যারেন্ট রেফারেন্স ব্যবহার করে প্রমাণ করা হয়েছে কীভাবে ড্রপ হলেই মেমোরি ঠিকমতো মুক্ত হয়।",
        en: "A runnable std-only Rust program showing recursive `Box<T>`, custom `Deref` and `Drop`, and a parent-child tree combining `Rc<RefCell<Node>>` children with `Weak<Node>` parent links so every node drops cleanly.",
      },
      c: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
// C requires manual malloc/free and hand-rolled refcounts without compiler drop checks.
#include <stdio.h>
int main(void) {
    printf("Open the Rust tab for the full smart pointer example.\\n");
    return 0;
}`,
        note: {
          bn: "এই লেসনটি Rust-কেন্দ্রিক (`rust-only` মোডে C ট্যাব লুকানো থাকে)।",
          en: "This lesson is Rust-focused (hidden under `rust-only` mode).",
        },
        runCmd: "gcc note.c -o note && ./note",
      },
      rust: {
        code: `use std::cell::RefCell;
use std::ops::Deref;
use std::rc::{Rc, Weak};

// 1. Recursive type requires Box<T> for known compile-time size
#[derive(Debug)]
enum ConsList {
    Cons(i32, Box<ConsList>),
    Nil,
}

// 2. Custom smart pointer implementing Deref and Drop
struct TracedBox<T> {
    label: &'static str,
    inner: T,
}

impl<T> Deref for TracedBox<T> {
    type Target = T;
    fn deref(&self) -> &Self::Target {
        &self.inner
    }
}

impl<T> Drop for TracedBox<T> {
    fn drop(&mut self) {
        println!("Drop: releasing {}", self.label);
    }
}

// 3. Tree node using Rc for children and Weak for parent to prevent cycles
struct Node {
    name: &'static str,
    parent: RefCell<Weak<Node>>,
    children: RefCell<Vec<Rc<Node>>>,
}

impl Drop for Node {
    fn drop(&mut self) {
        println!("Node dropped: {}", self.name);
    }
}

fn greet(name: &str) {
    println!("Deref coercion read: {name}");
}

fn main() {
    let list = ConsList::Cons(1, Box::new(ConsList::Cons(2, Box::new(ConsList::Nil))));
    println!("List: {list:?}");

    {
        let boxed = TracedBox {
            label: "greeting",
            inner: String::from("Smart Rust"),
        };
        // &TracedBox<String> -> &String -> &str via Deref coercion!
        greet(&boxed);
    } // Drop runs deterministically here

    let leaf = Rc::new(Node {
        name: "leaf",
        parent: RefCell::new(Weak::new()),
        children: RefCell::new(vec![]),
    });

    {
        let root = Rc::new(Node {
            name: "root",
            parent: RefCell::new(Weak::new()),
            children: RefCell::new(vec![Rc::clone(&leaf)]),
        });
        *leaf.parent.borrow_mut() = Rc::downgrade(&root);
        println!(
            "Inside scope -> root strong={}, weak={}, leaf parent={:?}",
            Rc::strong_count(&root),
            Rc::weak_count(&root),
            leaf.parent.borrow().upgrade().map(|p| p.name)
        );
    } // root drops cleanly because leaf only holds Weak<Node>!

    println!(
        "After scope -> leaf strong={}, leaf parent={:?}",
        Rc::strong_count(&leaf),
        leaf.parent.borrow().upgrade().map(|p| p.name)
    );
}`,
        note: {
          bn: "খেয়াল করো: `root` স্কোপ ছাড়তেই `Node dropped: root` প্রিন্ট হয় — কারণ `leaf.parent` একটি `Weak<Node>`, স্ট্রং `Rc<Node>` নয়! ফলে `upgrade()` পরে নিরাপদে `None` দেয়।",
          en: "Notice that `root` drops immediately when its inner scope ends because `leaf.parent` holds a `Weak<Node>` rather than an owning `Rc<Node>`, so `upgrade()` later safely returns `None`.",
        },
        runCmd: "cargo run",
      },
      csharp: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
// C# relies on a tracing GC and WeakReference<T> for non-owning caches.
Console.WriteLine("Open the Rust tab for the full smart pointer example.");`,
        note: {
          bn: "এই লেসনটি Rust-কেন্দ্রিক (`rust-only` মোডে C# ট্যাব লুকানো থাকে)।",
          en: "This lesson is Rust-focused (hidden under `rust-only` mode).",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "`Box<T>` দিয়ে অজানা সাইজের রিকার্সিভ টাইপ ও হিপ ওনারশিপ", en: "`Box<T>` gives recursive types a known stack size" },
        detail: {
          bn: "হিপ অ্যালোকেশনের মাধ্যমে রিকার্সিভ `enum`/`struct`-এর সাইজ কম্পাইল-টাইমে স্থির হয়, কোনো রেফারেন্স কাউন্টিং খরচ ছাড়াই।",
          en: "Heap indirection breaks infinite type sizing with zero reference-counting overhead.",
        },
      },
      {
        title: { bn: "`Deref` এরগনোমিক্স দেয়, `Drop` দেয় নির্ভুল RAII ক্লিনআপ", en: "`Deref` unlocks coercion; `Drop` guarantees RAII" },
        detail: {
          bn: "কাস্টম `Drop` সরাসরি কল করা যায় না — অকালে মুক্ত করতে চাইলে `std::mem::drop(val)` ব্যবহার করো।",
          en: "Rust forbids calling `.drop()` directly to prevent double-frees; use `std::mem::drop(val)` for early release.",
        },
      },
      {
        title: { bn: "`Rc<RefCell<T>>` কেবল সিঙ্গেল-থ্রেডের জন্য", en: "`Rc<RefCell<T>>` is strictly single-threaded" },
        detail: {
          bn: "`Rc` অ্যাটমিক নয় এবং `RefCell` থ্রেড-সেফ লক নয় — তাই মাল্টি-থ্রেডিংয়ে `Arc<Mutex<T>>` লাগবে (পরের লেসন)।",
          en: "Neither `Rc` nor `RefCell` is thread-safe; cross-thread sharing requires `Arc<Mutex<T>>` (covered next).",
        },
      },
      {
        title: { bn: "`Weak<T>` রেফারেন্স সাইকেল ও মেমোরি লিক ভাঙে", en: "`Weak<T>` breaks reference cycles without leaks" },
        detail: {
          bn: "প্যারেন্ট -> চাইল্ড `Rc<T>` এবং চাইল্ড -> প্যারেন্ট `Weak<T>` রাখলে ডেটা ড্রপ হতে কোনো বাধা থাকে না।",
          en: "Model owning edges with `Rc<T>` and back-edges with `Weak<T>`, resolving them via `upgrade() -> Option<Rc<T>>`.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "শেয়ার্ড ওনারশিপ", en: "Shared Ownership" },
        c: { bn: "ম্যানুয়াল রেফকাউন্ট — ভুল হলে UAF বা লিক", en: "Manual refcounting; easy to trigger UAF or leaks" },
        rust: { bn: "`Rc<T>` (সিঙ্গেল-থ্রেড) / `Arc<T>` (থ্রেড-সেফ), `Weak<T>` দিয়ে সাইকেল ভাঙা", en: "`Rc<T>` (single-thread) / `Arc<T>` (atomic), `Weak<T>` for back-edges" },
        csharp: { bn: "ট্রেসিং GC সাইকেল অটো কালেক্ট করে, তবে GC পজ ও নন-ডিটারমিনিস্টিক ডিস্ট্রাকশন থাকে", en: "Tracing GC collects cycles automatically at the cost of pauses and non-deterministic cleanup" },
      },
      {
        label: { bn: "ডিটারমিনিস্টিক ক্লিনআপ", en: "Deterministic Cleanup" },
        c: { bn: "`free()` / `goto cleanup` ম্যানুয়ালি লিখতে হয়", en: "Manual `free()` / `goto cleanup` discipline" },
        rust: { bn: "`Drop` ট্রেইট — স্কোপ ছাড়তেই রিভার্স অর্ডারে স্বয়ংক্রিয় কল", en: "`Drop` trait runs automatically in reverse declaration order on scope exit" },
        csharp: { bn: "`IDisposable` + `using` ব্লক (ভুলে গেলে লিক হতে পারে)", en: "`IDisposable` + `using` blocks (easy to forget on nested returns)" },
      },
      {
        label: { bn: "অন্তর্নিহিত মিউটেবিলিটি", en: "Interior Mutability" },
        c: { bn: "`const` কাস্ট করে UB করার ঝুঁকি", en: "Casting away `const` risks instant UB" },
        rust: { bn: "`Cell<T>` / `RefCell<T>` — নিরাপদ API, তবে `RefCell` ভুল হলে রানটাইমে প্যানিক", en: "`Cell<T>` / `RefCell<T>` preserve safety; conflicting `RefCell` borrows panic cleanly" },
        csharp: { bn: "রেফারেন্স অবজেক্ট ডিফল্টভাবে মিউটেবল — কোনো বরো গার্ড নেই", en: "Reference types are mutable by default with no alias tracking" },
      },
    ],
    quiz: [
      {
        id: "rs-t3-l1-q1",
        question: {
          bn: "`enum List { Cons(i32, List), Nil }` সরাসরি লিখলে `rustc` কেন `E0072: recursive type has infinite size` এরর দেয়, এবং `Box<List>` কীভাবে সেটি সমাধান করে?",
          en: "Why does `enum List { Cons(i32, List), Nil }` trigger `E0072: recursive type has infinite size`, and how does `Box<List>` fix it?",
        },
        options: [
          { bn: "`Box<List>` স্ট্যাকের বদলে ফিক্সড-সাইজ রেফারেন্স কাউন্টার রাখে", en: "`Box<List>` adds a fixed-size atomic reference count" },
          { bn: "সরাসরি `List` ভেতরে রাখলে স্ট্যাক সাইজ অসীম হয়; `Box<List>` হিপে রেখে স্ট্যাকে শুধু এক পয়েন্টার-সাইজ (৬৪-বিটে ৮ বাইট) রাখে", en: "Embedding `List` directly causes infinite size; `Box<List>` moves the child to the heap, leaving a fixed pointer size on the stack" },
          { bn: "`Box<List>` রিকার্সিভ টাইপকে লুপে রূপান্তর করে", en: "`Box<List>` rewrites recursion into a loop at compile time" },
          { bn: "`enum`-এ কখনো `i32` রাখা যায় না", en: "Enums cannot contain `i32` alongside another variant" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Rust-এ প্রতিটি টাইপের স্ট্যাক সাইজ কম্পাইল-টাইমে জানা জরুরি। `Box<List>` ইনডাইরেকশন তৈরি করে বলেই সাইজটি সসীম ও নির্দিষ্ট হয়ে যায়।",
          en: "Every Rust type needs a statically known size. `Box<List>` breaks the cycle by placing the recursive value behind a fixed-size owning pointer.",
        },
      },
      {
        id: "rs-t3-l1-q2",
        question: {
          bn: "কাস্টম `Drop` ইমপ্লিমেন্ট করা কোনো ভ্যালু স্কোপ শেষ হওয়ার আগেই রিলিজ করতে চাইলে কোনটি সঠিক?",
          en: "If a type implements `Drop` and you want to release it early before the block ends, which approach compiles and works correctly?",
        },
        options: [
          { bn: "`resource.drop();`", en: "`resource.drop();`" },
          { bn: "`Drop::drop(&mut resource);`", en: "`Drop::drop(&mut resource);`" },
          { bn: "`std::mem::drop(resource);`", en: "`std::mem::drop(resource);`" },
          { bn: "`resource = Default::default();` সবসময়ই বাধ্যতামূলক", en: "You must always overwrite with `Default::default()`" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "Rust সরাসরি `.drop()` কল করতে দেয় না (`E0040`), কারণ স্কোপ শেষে আবার অটো-ড্রপ হলে double-free ঘটত। `std::mem::drop(resource)` ভ্যালুটিকে বাই-ভ্যালু move করে নেয় এবং ফাংশনের শেষে একবারই ড্রপ করে।",
          en: "Direct `.drop()` calls are rejected (`E0040`) to prevent double-free. `std::mem::drop` takes ownership by value and drops it once immediately.",
        },
      },
      {
        id: "rs-t3-l1-q3",
        question: {
          bn: "`Rc<String>` সম্পর্কে কোন তথ্যটি সঠিক?",
          en: "Which statement accurately describes `Rc::clone(&rc_str)`?",
        },
        options: [
          { bn: "এটি হিপে থাকা সম্পূর্ণ `String` ডেটা ডিপ-কপি করে", en: "It deep-copies the heap-allocated `String` bytes" },
          { bn: "এটি O(1) সময়ে শুধু স্ট্রং রেফারেন্স কাউন্ট ১ বাড়ায় এবং মাল্টি-থ্রেডেড শেয়ারিংয়ের জন্য নিরাপদ নয়", en: "It increments the non-atomic strong reference count in O(1) time and is NOT thread-safe" },
          { bn: "এটি স্বয়ংক্রিয়ভাবে `Mutex` লক নেয়", en: "It acquires a hidden `Mutex` lock on every clone" },
          { bn: "এটি `Weak<String>` তৈরি করে", en: "It creates a `Weak<String>` instead of an owning handle" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`Rc::clone` খুব সস্তা (শুধু পয়েন্টার কপি ও নন-অ্যাটমিক কাউন্টার বৃদ্ধি), তবে `Send`/`Sync` নয় বলে অন্য থ্রেডে পাঠানো যায় না।",
          en: "`Rc::clone` only bumps a plain integer counter in O(1) time. Because that counter is non-atomic, `Rc<T>` is neither `Send` nor `Sync`.",
        },
      },
      {
        id: "rs-t3-l1-q4",
        question: {
          bn: "`RefCell<Vec<i32>>`-এ `let mut g = v.borrow_mut();` ধরে রাখা অবস্থায় একই স্কোপে `v.borrow()` কল করলে কী হয়?",
          en: "What happens if you call `v.borrow()` on a `RefCell<Vec<i32>>` while `let mut g = v.borrow_mut();` is still alive in the same scope?",
        },
        options: [
          { bn: "কম্পাইল এরর `E0502`", en: "Compile error `E0502`" },
          { bn: "দ্বিতীয় কলটি লক ছাড়া পর্যন্ত ব্লক (wait) করে থাকে", en: "The second call blocks until `g` drops" },
          { bn: "কম্পাইল হয়, কিন্তু রানটাইমে `BorrowError` নিয়ে প্যানিক করে", en: "It compiles, then panics at runtime with a borrow error" },
          { bn: "এটি নিরাপদে একটি স্ন্যাপশট কপি রিটার্ন করে", en: "It silently returns a snapshot copy" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "`RefCell` Rust-এর বরো নিয়ম (একটি `&mut` অথবা একাধিক `&`) রানটাইমে চেক করে; সংঘর্ষ হলে প্যানিক করে — প্যানিক এড়াতে `try_borrow()` ব্যবহার করা যায়।",
          en: "`RefCell` enforces Rust's aliasing rule at runtime and panics on violation. Use `try_borrow()` / `try_borrow_mut()` when you want a `Result` instead of a panic.",
        },
      },
      {
        id: "rs-t3-l1-q5",
        question: {
          bn: "একটি ট্রি নোডে প্যারেন্ট থেকে চাইল্ড `Rc<RefCell<Node>>` রাখা হলো। চাইল্ড থেকে প্যারেন্ট রেফারেন্স কীভাবে রাখলে মেমোরি লিক (reference cycle) হবে না?",
          en: "If a tree node stores its children as `Vec<Rc<Node>>`, what type should each child store for its back-pointer to its parent to avoid a reference cycle leak?",
        },
        options: [
          { bn: "`Rc<Node>`", en: "`Rc<Node>`" },
          { bn: "`Box<Node>`", en: "`Box<Node>`" },
          { bn: "`Weak<Node>` (তৈরি হয় `Rc::downgrade(&parent)` দিয়ে এবং ব্যবহার হয় `.upgrade()` দিয়ে)", en: "`Weak<Node>` (created with `Rc::downgrade(&parent)` and accessed via `.upgrade()`)" },
          { bn: "`Cell<Node>`", en: "`Cell<Node>`" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "`Weak<Node>` স্ট্রং কাউন্ট বাড়ায় না, তাই প্যারেন্টের বাইরের মালিকরা চলে গেলেই প্যারেন্ট ড্রপ হতে পারে এবং সাইকেল তৈরি হয় না।",
          en: "`Weak<Node>` increments only the weak count, never preventing drop when all strong `Rc` handles go out of scope.",
        },
      },
    ],
    furtherReading: [
      {
        title: "The Rust Programming Language — Chapter 15: Smart Pointers",
        author: "Steve Klabnik & Carol Nichols",
        section: { bn: "Box<T>, Deref, Drop, Rc<T>, RefCell<T> & Reference Cycles", en: "Box<T>, Deref, Drop, Rc<T>, RefCell<T> & Reference Cycles" },
        isFree: true,
        url: "https://doc.rust-lang.org/book/ch15-00-smart-pointers.html",
      },
      {
        title: "The Rust Standard Library — std::rc::Weak",
        author: "The Rust Project Developers",
        section: { bn: "downgrade, upgrade & strong/weak count guarantees", en: "downgrade, upgrade & strong/weak count guarantees" },
        isFree: true,
        url: "https://doc.rust-lang.org/std/rc/struct.Weak.html",
      },
      {
        title: "The Rust Standard Library — std::cell::RefCell",
        author: "The Rust Project Developers",
        section: { bn: "Interior mutability, borrow/try_borrow & runtime panics", en: "Interior mutability, borrow/try_borrow & runtime panics" },
        isFree: true,
        url: "https://doc.rust-lang.org/std/cell/struct.RefCell.html",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "স্মার্ট পয়েন্টারের ৫টি মূল পরিভাষা",
          en: "5 Core Smart Pointer Terms",
        },
        intro: {
          bn: "কম্পাইল-টাইম ওনারশিপের সীমানা পেরিয়ে নিরাপদ গ্রাফ, ট্রি ও ক্যাশ গড়তে এই ৫টি ধারণা পরিষ্কার থাকা চাই।",
          en: "Master these five ideas before reaching for `Rc<RefCell<T>>` or writing custom smart pointers.",
        },
        terms: [
          {
            term: "Box<T>",
            meaning: {
              bn: "সিঙ্গেল-ওনার হিপ পয়েন্টার — রিকার্সিভ টাইপ ও বড় ডেটা হিপে সরানোর সবচেয়ে হালকা স্মার্ট পয়েন্টার।",
              en: "Single-owner heap pointer—the lightest tool for recursive types, large values, and `Box<dyn Trait>`.",
            },
          },
          {
            term: "Deref Coercion",
            meaning: {
              bn: "কম্পাইলারের স্বয়ংক্রিয় রূপান্তর: `Deref` ইমপ্লিমেন্ট করা টাইপের রেফারেন্স (`&Box<String>`) ফাংশন কলে স্বয়ংক্রিয়ভাবে `&str`-এ পরিণত হয়।",
              en: "Automatic compile-time chaining of `Deref::deref` so `&Box<String>` seamlessly satisfies `&str` parameters.",
            },
          },
          {
            term: "Interior Mutability",
            meaning: {
              bn: "একটি অপরিবর্তনীয় রেফারেন্স (`&T`) থাকার পরও ভেতরের ডেটা বদলানোর নিয়ন্ত্রিত প্যাটার্ন (`Cell`/`RefCell`/`Mutex`)।",
              en: "Design pattern permitting mutation behind a shared `&T` reference using runtime or synchronized checks.",
            },
          },
          {
            term: "Strong Count",
            meaning: {
              bn: "`Rc<T>`-এর মালিকদের সংখ্যা — এটি শূন্যে নামলেই ভেতরের `T` ভ্যালুটি ড্রপ হয়।",
              en: "Number of owning `Rc<T>` handles; when it hits `0`, the inner `T` value is immediately dropped.",
            },
          },
          {
            term: "Weak<T>",
            meaning: {
              bn: "নন-ওনিং পয়েন্টার যা স্ট্রং কাউন্ট বাড়ায় না; ডেটা অ্যাক্সেস করতে `.upgrade()` করে `Option<Rc<T>>` নিতে হয়।",
              en: "Non-owning handle that never keeps `T` alive; callers must call `.upgrade()` to safely obtain `Option<Rc<T>>`.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "ভুল পদ্ধতি: রেফারেন্স সাইকেল তৈরি করে চুপচাপ মেমোরি লিক!",
          en: "Anti-Pattern: Reference Cycle Leak With Mutual `Rc<RefCell<...>>`",
        },
        intro: {
          bn: "মনে রেখো, Rust মেমোরি-সেফ হলেও **মেমোরি লিক সম্পূর্ণ অসম্ভব নয়**! দুটি `Rc` একে অপরকে স্ট্রং রেফারেন্স দিলে স্কোপ শেষেও কেউ ড্রপ হয় না।",
          en: "Safe Rust prevents use-after-free, *not* reference cycles. Two `Rc` handles pointing at each other never hit `strong_count == 0`.",
        },
        lang: "rust",
        code: `use std::cell::RefCell;
use std::rc::Rc;

struct Cyclic {
    name: &'static str,
    peer: RefCell<Option<Rc<Cyclic>>>,
}

impl Drop for Cyclic {
    fn drop(&mut self) {
        println!("Dropped {}", self.name); // Never runs!
    }
}

fn main() {
    {
        let a = Rc::new(Cyclic { name: "A", peer: RefCell::new(None) });
        let b = Rc::new(Cyclic { name: "B", peer: RefCell::new(None) });
        *a.peer.borrow_mut() = Some(Rc::clone(&b));
        *b.peer.borrow_mut() = Some(Rc::clone(&a));
        println!("strong(a)={}, strong(b)={}", Rc::strong_count(&a), Rc::strong_count(&b));
    }
    println!("Scope ended — notice neither Drop ran!");
}`,
        output: `strong(a)=2, strong(b)=2
Scope ended — notice neither Drop ran!`,
        whyItFailed: [
          {
            bn: "স্কোপ ছাড়ার সময় লোকাল `a` ও `b` মুছে গেলেও প্রতিটির স্ট্রং কাউন্ট `2` থেকে নেমে `1` হয় — `0` কখনো হয় না!",
            en: "When local variables `a` and `b` leave scope, each strong count drops from `2` to `1`, never reaching `0`.",
          },
          {
            bn: "কোনো প্যানিক বা কম্পাইলার এরর ছাড়াই হিপ মেমোরি প্রোগ্রাম শেষ না হওয়া পর্যন্ত আটকে থাকে।",
            en: "No compiler error and no panic—both heap allocations silently stay leaked until the process exits.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: `Box<T>` দিয়ে রিকার্সিভ Expression Tree তৈরি",
            en: "Step 1: Recursive Expression AST With `Box<T>`",
          },
          explain: {
            bn: "কম্পাইলার বা ক্যালকুলেটরের AST নোডে `Box<Expr>` রেখে রিকার্সিভ ডেটা টাইপ সসীম সাইজে রূপান্তর করো।",
            en: "Represent nested arithmetic expressions cleanly with `Box<Expr>` so every variant has a fixed stack size.",
          },
          lang: "rust",
          code: `enum Expr {
    Val(i32),
    Add(Box<Expr>, Box<Expr>),
}

fn eval(e: &Expr) -> i32 {
    match e {
        Expr::Val(n) => *n,
        Expr::Add(l, r) => eval(l) + eval(r),
    }
}

fn main() {
    let ast = Expr::Add(Box::new(Expr::Val(7)), Box::new(Expr::Val(35)));
    println!("AST result = {}", eval(&ast));
}`,
          output: `AST result = 42`,
          breakdown: [
            {
              bn: "প্রতিটি `Box<Expr>` স্ট্যাকে শুধু ৮ বাইটের পয়েন্টার নেয়, ফলে `Expr`-এর সাইজ কম্পাইল-টাইমে স্থির থাকে।",
              en: "Each `Box<Expr>` contributes only a pointer width on the stack, breaking the infinite-size recursion.",
            },
            {
              bn: "`eval(l)`-এ `&Box<Expr>` স্বয়ংক্রিয়ভাবে `Deref` coercion-এর মাধ্যমে `&Expr`-এ পরিণত হয়েছে।",
              en: "Passing `l: &Box<Expr>` into `eval(&Expr)` works seamlessly via deref coercion.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: `Deref` ও `Drop`-এর মাধ্যমে কাস্টম RAII র‍্যাপার",
            en: "Step 2: Custom RAII Wrapper Implementing `Deref` & `Drop`",
          },
          explain: {
            bn: "`Deref` দিয়ে `*wrapper` ব্যবহারযোগ্য করো এবং `Drop`-এর রিভার্স অর্ডার ক্লিনআপ পর্যবেক্ষণ করো।",
            en: "Observe how `*wrapper` invokes `Deref::deref` and how `Drop` fires in strict LIFO order.",
          },
          lang: "rust",
          code: `use std::ops::Deref;

struct Guard<T> {
    id: &'static str,
    val: T,
}

impl<T> Deref for Guard<T> {
    type Target = T;
    fn deref(&self) -> &T {
        &self.val
    }
}

impl<T> Drop for Guard<T> {
    fn drop(&mut self) {
        println!("dropped {}", self.id);
    }
}

fn main() {
    let first = Guard { id: "first", val: 100 };
    let second = Guard { id: "second", val: 200 };
    println!("sum = {}", *first + *second);
    std::mem::drop(first);
    println!("after early drop of first");
}`,
          output: `sum = 300
dropped first
after early drop of first
dropped second`,
          breakdown: [
            {
              bn: "`*first` আসলে `*(first.deref())` — এতে সাধারণ রেফারেন্সের মতোই ইনার ভ্যালু পড়া যায়।",
              en: "`*first` desugars to `*(first.deref())`, returning the inner `T` behind a shared borrow.",
            },
            {
              bn: "`std::mem::drop(first)` কল করায় `first` মাঝপথেই মুক্ত হয়েছে; বাকি `second` স্কোপের শেষে ড্রপ হয়েছে।",
              en: "`std::mem::drop(first)` moves and releases `first` early, while `second` cleans up automatically at block exit.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: `Rc<RefCell<T>>` দিয়ে শেয়ার্ড মিউটেবল লিস্ট",
            en: "Step 3: Shared Mutable State on One Thread With `Rc<RefCell<T>>`",
          },
          explain: {
            bn: "দুটি হ্যান্ডেল একই `Vec<i32>`-এর মালিক হবে, আর একটি হ্যান্ডেল দিয়ে পুশ করলে অন্যটিতেও সাথে সাথে দেখা যাবে!",
            en: "Share one mutable `Vec<i32>` across two owners and guard `borrow_mut()` inside a tight block.",
          },
          lang: "rust",
          code: `use std::cell::RefCell;
use std::rc::Rc;

fn main() {
    let shared = Rc::new(RefCell::new(vec![1, 2]));
    let handle_a = Rc::clone(&shared);
    let handle_b = Rc::clone(&shared);

    {
        let mut w = handle_a.borrow_mut();
        w.push(3);
    } // RefMut dropped here before reading!

    println!("via handle_b: {:?}, strong={}", handle_b.borrow(), Rc::strong_count(&shared));
}`,
          output: `via handle_b: [1, 2, 3], strong=3`,
          breakdown: [
            {
              bn: "ছোট `{ ... }` ব্লকে `borrow_mut()` গার্ডটিকে দ্রুত ড্রপ না করলে পরের লাইনের `borrow()` প্যানিক করত!",
              en: "Scoping `w` tightly drops the `RefMut` guard before `handle_b.borrow()` executes, preventing a panic.",
            },
            {
              bn: "`shared`, `handle_a`, এবং `handle_b` — তিনটি ওনিং হ্যান্ডেল থাকায় `strong=3`।",
              en: "Three live handles (`shared`, `handle_a`, `handle_b`) produce `strong_count == 3`.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: `Weak<T>` দিয়ে সাইকেল-মুক্ত লিংক ও নিরাপদ `upgrade()`",
            en: "Step 4: Safe Non-Owning Back-Links With `Weak<T>`",
          },
          explain: {
            bn: "আগের সেই লিক হওয়া `Cyclic` উদাহরণে `peer` ফিল্ডটিকে `Weak<Node>` করে দিলে কী ঘটে দেখো।",
            en: "Swap the back-edge to `Weak<Node>` so drops run deterministically and `upgrade()` reports `None` once the owner vanishes.",
          },
          lang: "rust",
          code: `use std::cell::RefCell;
use std::rc::{Rc, Weak};

struct Item {
    name: &'static str,
    peer: RefCell<Weak<Item>>,
}

impl Drop for Item {
    fn drop(&mut self) {
        println!("Dropped {}", self.name);
    }
}

fn main() {
    let a = Rc::new(Item { name: "A", peer: RefCell::new(Weak::new()) });
    {
        let b = Rc::new(Item { name: "B", peer: RefCell::new(Weak::new()) });
        *a.peer.borrow_mut() = Rc::downgrade(&b);
        println!("while alive: {:?}", a.peer.borrow().upgrade().map(|x| x.name));
    }
    println!("after b dropped: {:?}", a.peer.borrow().upgrade().map(|x| x.name));
}`,
          output: `while alive: Some("B")
Dropped B
after b dropped: None
Dropped A`,
          breakdown: [
            {
              bn: "`b` স্কোপ থেকে বেরোতেই তার স্ট্রং কাউন্ট `1 -> 0` হয় এবং সাথে সাথে `Dropped B` প্রিন্ট হয়।",
              en: "`b` drops immediately at the inner brace because `a.peer` only keeps a weak count.",
            },
            {
              bn: "পরে `upgrade()` ডাকলে dangling pointer নয়, বরং পরিষ্কার `None` পাওয়া যায়!",
              en: "Calling `upgrade()` after `b` drops returns `None` instead of risking a use-after-free.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "স্মার্ট পয়েন্টারের ৪টি বিভ্রান্তিকর API ও সিম্বল",
          en: "4 Smart Pointer Symbols & APIs to Keep Straight",
        },
        items: [
          {
            symbol: "Rc::clone(&x) vs x.clone()",
            context: { bn: "রেফারেন্স কাউন্ট বাড়ানোর কোড রিভিউ", en: "Code reviews on shared handles" },
            meaning: {
              bn: "দুটোই কাউন্টার বাড়ায়, তবে ইডিওম্যাটিক Rust-এ `Rc::clone(&x)` লেখা হয় যাতে পাঠক বোঝে এখানে কোনো ব্যয়বহুল ডিপ-কপি হচ্ছে না।",
              en: "Both bump the count identically, yet `Rc::clone(&x)` signals clearly that no deep copy occurs.",
            },
          },
          {
            symbol: "Ref<T> / RefMut<T>",
            context: { bn: "`RefCell::borrow()` ও `borrow_mut()` রিটার্ন টাইপ", en: "Guards returned by `RefCell`" },
            meaning: {
              bn: "এগুলো RAII গার্ড — যতক্ষণ ভ্যারিয়েবলটি স্কোপে থাকবে ততক্ষণ রানটাইম বরো লক চালু থাকবে।",
              en: "RAII guard wrappers that keep the runtime borrow active until dropped.",
            },
          },
          {
            symbol: "Weak::upgrade(&self)",
            context: { bn: "নন-ওনিং লিংক পড়ার সময়", en: "Reading a `Weak<T>` target" },
            meaning: {
              bn: "ডেটা বেঁচে থাকলে `Some(Rc<T>)`, আর ড্রপ হয়ে গেলে `None` রিটার্ন করে — কখনো dangling pointer দেয় না।",
              en: "Safely promotes to `Some(Rc<T>)` if still alive or `None` if already freed.",
            },
          },
          {
            symbol: "Cell<T> vs RefCell<T>",
            context: { bn: "ইন্টেরিয়র মিউটেবিলিটি বাছাই", en: "Choosing interior mutability" },
            meaning: {
              bn: "`Copy` টাইপের (`usize`, `bool`) কাউন্টারে `Cell<T>` নাও — এটি কখনো প্যানিক করে না; বড় বা নন-`Copy` টাইপে `RefCell<T>`।",
              en: "Prefer panic-free `Cell<T>` for `Copy` scalars (`.get()`/`.set()`); use `RefCell<T>` when you need borrowed references inside.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "std::mem::size_of::<Box<u128>>()",
          type: "usize",
          value: "8 (on 64-bit)",
          explanation: {
            bn: "ভেতরের `u128` ১৬ বাইট হলেও হিপে থাকে; স্ট্যাকে শুধু একটি ৮ বাইট পয়েন্টার থাকে।",
            en: "The 16-byte `u128` lives on the heap while the stack holds only an 8-byte pointer.",
          },
        },
        {
          expr: "Rc::strong_count(&node)",
          type: "usize",
          value: "Number of owning Rc handles",
          explanation: {
            bn: "`0` হলেই `node`-এর `Drop` রান করে এবং ভেতরের ডেটা মুক্ত হয়।",
            en: "Counts owning handles; reaching `0` immediately drops the inner `T`.",
          },
        },
        {
          expr: "Rc::downgrade(&root)",
          type: "Weak<Node>",
          value: "weak_count += 1",
          explanation: {
            bn: "স্ট্রং কাউন্ট না বাড়িয়েই প্যারেন্টের দিকে একটি নিরাপদ দুর্বল লিংক তৈরি করে।",
            en: "Creates a non-owning `Weak<Node>` without incrementing `strong_count`.",
          },
        },
        {
          expr: "cell.try_borrow_mut()",
          type: "Result<RefMut<'_, T>, BorrowMutError>",
          value: "Ok(guard) or Err(...)",
          explanation: {
            bn: "প্যানিক না করে সংঘর্ষ হ্যান্ডেল করতে চাইলে `borrow_mut()`-এর বদলে `try_borrow_mut()` ব্যবহার করো।",
            en: "Non-panicking alternative to `borrow_mut()` when conflicting borrows are recoverable.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "স্মার্ট পয়েন্টারের ৩টি সাধারণ ও মারাত্মক ট্র্যাপ",
        en: "3 Smart Pointer Traps That Bite Even Experienced Rust Devs",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: একই স্কোপে `RefCell::borrow_mut()` ও `borrow()` ধরে রাখা",
            en: "Trap 1: Overlapping `borrow_mut()` and `borrow()` on `RefCell<T>`",
          },
          severity: "crash",
          lang: "rust",
          incorrectCode: `use std::cell::RefCell;

fn main() {
    let data = RefCell::new(vec![10, 20]);
    let mut writer = data.borrow_mut();
    writer.push(30);
    println!("len = {}", data.borrow().len()); // Panics while writer is still alive!
}`,
          errorOutput: `thread 'main' panicked at src/main.rs:7:31:
RefCell already mutably borrowed`,
          correctCode: `use std::cell::RefCell;

fn main() {
    let data = RefCell::new(vec![10, 20]);
    {
        let mut writer = data.borrow_mut();
        writer.push(30);
    }
    println!("len = {}", data.borrow().len());
}`,
          explanation: {
            bn: "`writer` গার্ডটি `main`-এর শেষ পর্যন্ত জীবিত ছিল। তাই `{ ... }` ব্লক অথবা `drop(writer);` দিয়ে আগেই রিলিজ করে নিতে হয়।",
            en: "Because `writer` stayed alive through the `println!`, `data.borrow()` hit a runtime panic. Drop the `RefMut` guard before borrowing again.",
          },
        },
        {
          title: {
            bn: "Trap 2: সরাসরি `.drop()` কল করার চেষ্টা (`E0040`)",
            en: "Trap 2: Calling `.drop()` Explicitly (`E0040`)",
          },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `struct Token(&'static str);
impl Drop for Token {
    fn drop(&mut self) { println!("freed {}", self.0); }
}

fn main() {
    let t = Token("abc");
    t.drop(); // Forbidden! Would cause double-free at end of scope
}`,
          errorOutput: `error[E0040]: explicit use of destructor method
 --> src/main.rs:8:7
  |
8 |     t.drop();
  |     --^^^^--
  |     | |
  |     | explicit destructor calls not allowed`,
          correctCode: `struct Token(&'static str);
impl Drop for Token {
    fn drop(&mut self) { println!("freed {}", self.0); }
}

fn main() {
    let t = Token("abc");
    std::mem::drop(t);
}`,
          explanation: {
            bn: "`std::mem::drop(t)` ভ্যালুটিকে move করে নেয় বলে `t` আর দুবার ড্রপ হতে পারে না।",
            en: "Use `std::mem::drop(t)` so Rust moves `t` out of scope and invokes the destructor exactly once.",
          },
        },
        {
          title: {
            bn: "Trap 3: `Rc<T>`-এর ভেতর `RefCell` ছাড়াই মিউটেট করার চেষ্টা (`E0596`)",
            en: "Trap 3: Trying to Mutate Inside Plain `Rc<T>` (`E0596`)",
          },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `use std::rc::Rc;

fn main() {
    let nums = Rc::new(vec![1, 2]);
    let _copy = Rc::clone(&nums);
    nums.push(3); // Rc only gives immutable &Vec<i32>!
}`,
          errorOutput: `error[E0596]: cannot borrow data in an \`Rc\` as mutable
 --> src/main.rs:6:5
  |
6 |     nums.push(3);
  |     ^^^^ cannot borrow as mutable`,
          correctCode: `use std::cell::RefCell;
use std::rc::Rc;

fn main() {
    let nums = Rc::new(RefCell::new(vec![1, 2]));
    let _copy = Rc::clone(&nums);
    nums.borrow_mut().push(3);
}`,
          explanation: {
            bn: "একাধিক মালিক থাকলে একই সাথে মিউটেট করা বিপজ্জনক; তাই `Rc<T>` শুধু `&T` দেয়। শেয়ার্ড মিউটেশনের জন্য `Rc<RefCell<T>>` ব্যবহার করো।",
            en: "`Rc<T>` forbids `&mut T` while multiple owners exist. Wrap the payload in `RefCell<T>` when interior mutability is genuinely required.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "প্রোডাকশন ইনসাইট: `Cow<'a, T>` ও `Rc` বনাম Arena/Index গ্রাফ",
          en: "Production Insight: `Cow<'a, T>` & Index-Based Graphs Over `Rc<RefCell<T>>`",
        },
        intro: {
          bn: "অভিজ্ঞ Rust ইঞ্জিনিয়াররা অকারণে সব জায়গায় `Rc<RefCell<T>>` বসান না — পারফরম্যান্স ও প্যানিক-মুক্ত কোডের জন্য তারা দুটি বিকল্প জানেন।",
          en: "Senior Rust engineers avoid scattering `Rc<RefCell<T>>` across hot graphs, leaning on two cleaner alternatives.",
        },
        blocks: [
          {
            title: { bn: "১. `Vec` Arena + Integer Index", en: "1. `Vec` Arena + Integer Indices" },
            body: {
              bn: "গ্রাফের সব নোড একটি `Vec<Node>`-এ রেখে পয়েন্টারের বদলে `usize` আইডি ব্যবহার করো। এতে রেফারেন্স সাইকেল, `RefCell` প্যানিক বা হিপ ফ্র্যাগমেন্টেশন কোনোটিই থাকে না এবং CPU ক্যাশ লোকালিটি দারুণ হয়!",
              en: "Store graph nodes in a flat `Vec<Node>` and link them by `usize` indices. You eliminate cycles, runtime borrow panics, and pointer-chasing cache misses in one move.",
            },
          },
          {
            title: { bn: "২. `Cow<'a, str>` — কেবল বদলালেই অ্যালোকেট", en: "2. `Cow<'a, str>` — Clone on Write" },
            body: {
              bn: "স্ট্রিংয়ের বেশিরভাগ ইনপুট যদি অপরিবর্তিত থাকে আর মাঝে মাঝে এস্কেপ করতে হয়, তবে `Cow<'a, str>` স্ট্যান্ডার্ড হিপ কপি বাঁচায়।",
              en: "`Cow<'a, str>` borrows input zero-copy on the fast path and allocates an owned `String` only when mutation is actually needed.",
            },
            lang: "rust",
            code: `use std::borrow::Cow;

fn normalize(input: &str) -> Cow<'_, str> {
    if input.contains(' ') {
        Cow::Owned(input.replace(' ', "_"))
    } else {
        Cow::Borrowed(input) // Zero heap allocation!
    }
}`,
          },
        ],
        checklist: [
          { bn: "সিঙ্গেল ওনার হলে সবসময় `Box<T>` বা সাধারণ ওনারশিপ বেছে নাও — `Rc` নয়।", en: "Default to single ownership or `Box<T>` before reaching for `Rc<T>`." },
          { bn: "কোনো `RefCell::borrow_mut()` গার্ড কখনো ফাংশন কল বা বড় ব্লকের ওপারে ধরে রেখো না।", en: "Keep `RefMut` guards scoped as tightly as possible; never hold them across arbitrary callbacks." },
          { bn: "ডাবল-লিংকড বা প্যারেন্ট-চাইল্ড স্ট্রাকচারে সবসময় একটি দিক `Weak<T>` রাখো।", en: "Break every ownership cycle with `Weak<T>` (or replace the graph with a `Vec` arena)." },
          { bn: "মাল্টি-থ্রেডে শেয়ার করতে হলে `Rc<RefCell<T>>` বাদ দিয়ে `Arc<Mutex<T>>`-এ যাও।", en: "Switch from `Rc<RefCell<T>>` to `Arc<Mutex<T>>` whenever data crosses thread boundaries." },
        ],
      },
      practicePrompt: {
        title: {
          bn: "প্র্যাকটিস: `Weak<T>` ব্যবহার করে সাবস্ক্রাইবার রেজিস্ট্রি বানাও",
          en: "Practice: Build a Leak-Free Observer List With `Weak<T>`",
        },
        prompt: {
          bn: "একটি `Subject` স্ট্রাক্ট লেখো যা `Vec<Weak<RefCell<String>>>` ধরে রাখে। `notify(&self, msg: &str)` মেথডটি জীবিত সাবস্ক্রাইবারদের মেসেজ অ্যাপেন্ড করবে এবং ড্রপ হয়ে যাওয়া `Weak` এন্ট্রিগুলো `retain` দিয়ে মুছে ফেলবে!",
          en: "Write a `Subject` struct storing `Vec<Weak<RefCell<String>>>`. Implement `notify(&self, msg: &str)` so it appends `msg` to live subscribers and prunes dropped `Weak` handles automatically with `retain`.",
        },
        hint: {
          bn: "`self.subs.borrow_mut().retain(|w| if let Some(s) = w.upgrade() { ...; true } else { false })` ব্যবহার করো।",
          en: "Use `self.subs.borrow_mut().retain(|w| match w.upgrade() { Some(s) => { ... true }, None => false })`.",
        },
        lang: "rust",
        sampleSolution: `use std::cell::RefCell;
use std::rc::{Rc, Weak};

struct Subject {
    subs: RefCell<Vec<Weak<RefCell<String>>>>,
}

impl Subject {
    fn new() -> Self {
        Self { subs: RefCell::new(Vec::new()) }
    }

    fn subscribe(&self, listener: &Rc<RefCell<String>>) {
        self.subs.borrow_mut().push(Rc::downgrade(listener));
    }

    fn notify(&self, msg: &str) {
        self.subs.borrow_mut().retain(|w| {
            if let Some(target) = w.upgrade() {
                target.borrow_mut().push_str(msg);
                true
            } else {
                false
            }
        });
    }
}

fn main() {
    let hub = Subject::new();
    let alice = Rc::new(RefCell::new(String::from("Alice:")));
    hub.subscribe(&alice);
    {
        let bob = Rc::new(RefCell::new(String::from("Bob:")));
        hub.subscribe(&bob);
        hub.notify(" hi");
        println!("{}", bob.borrow());
    }
    hub.notify(" again");
    println!("{} | active={}", alice.borrow(), hub.subs.borrow().len());
}`,
      },
      nextBridge: {
        text: {
          bn: "`Rc<RefCell<T>>` সিঙ্গেল-থ্রেডে দারুণ — কিন্তু আরেকটি OS থ্রেডে পাঠাতে গেলেই `rustc` তোমাকে `E0277` দিয়ে থামিয়ে দেবে! পরের লেসনে শেখো `Arc<Mutex<T>>`, `mpsc`, ও `Send`/`Sync` দিয়ে কীভাবে ডেটা-রেস-মুক্ত কনকারেন্সি লিখতে হয়।",
          en: "`Rc<RefCell<T>>` shines on one thread, yet passing it across OS threads triggers `E0277`. Next, conquer fearless concurrency with `Arc<Mutex<T>>`, `mpsc` channels, and the `Send`/`Sync` marker traits.",
        },
        nextSlug: "rust-fearless-concurrency",
        nextTitle: {
          bn: "Fearless Concurrency: `Arc<Mutex<T>>`, `mpsc`, `Send` ও `Sync`",
          en: "Fearless Concurrency: `Arc<Mutex<T>>`, `mpsc`, `Send` & `Sync`",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 68: Fearless Concurrency — Threads, Arc<Mutex<T>>, mpsc, Send & Sync
  // =========================================================================
  {
    slug: "rust-fearless-concurrency",
    stageId: 1,
    order: 68,
    rustCurriculumTier: 3,
    codeMode: "rust-only",
    title: {
      bn: "Fearless Concurrency: `thread::scope`, `Arc<Mutex<T>>`, `mpsc`, `Send` ও `Sync`",
      en: "Fearless Concurrency: `thread::scope`, `Arc<Mutex<T>>`, `mpsc`, `Send` & `Sync`",
    },
    shortTitle: {
      bn: "Threads, Arc<Mutex> & Send/Sync",
      en: "Threads, Arc<Mutex> & Send/Sync",
    },
    summary: {
      bn: "`std::thread::spawn` + `move` ও `thread::scope` দিয়ে নিরাপদ থ্রেড, `Arc<Mutex<T>>` ও `RwLock<T>` শেয়ার্ড স্টেট, `mpsc` মেসেজ-পাসিং চ্যানেল, এবং কম্পাইল-টাইমে ডেটা-রেস আটকানো `Send` ও `Sync` মার্কার ট্রেইট গভীরভাবে শেখো।",
      en: "Master `std::thread::spawn` with `move`, scoped borrowing threads via `std::thread::scope`, shared mutable state with `Arc<Mutex<T>>` and `RwLock<T>`, `mpsc` channels, and the `Send`/`Sync` marker traits that ban data races at compile time.",
    },
    readMinutes: 21,
    difficulty: "Advanced",
    prerequisites: ["rust-smart-pointers", "threads-and-race-conditions"],
    whyItMatters: {
      bn: "C/C++ বা অন্যান্য ভাষায় একটি ভুলে যাওয়া মিউটেক্স বা ভুল থ্রেড-শেয়ারিং প্রোডাকশনে অদৃশ্য ডেটা-রেস (data race) তৈরি করে — যা সপ্তাহের পর সপ্তাহ ডিবাগ করেও ধরা যায় না। Rust-এর ওনারশিপ ও **`Send`/`Sync`** ট্রেইট সেই ডেটা-রেসকে রানটাইমের আগেই **কম্পাইল এররে** পরিণত করে — একেই Rust বলে **Fearless Concurrency**!",
      en: "In C and C++, one missing lock turns into a Heisenbug data race that survives QA and corrupts production state. Rust turns data races into compile-time errors via ownership plus the `Send` and `Sync` marker traits—giving you fearless concurrency.",
    },
    mentalModel: {
      heading: {
        bn: "`Send` মানে মালিকানা অন্য থ্রেডে যেতে পারবে; `Sync` মানে `&T` একাধিক থ্রেড একসাথে পড়তে পারবে",
        en: "`Send` Allows Moving Ownership Across Threads; `Sync` Allows Sharing `&T` Across Threads",
      },
      paragraphs: [
        {
          bn: "OS থ্রেড তৈরি করতে **`std::thread::spawn(move || ...)`** ব্যবহার করা হয়; `move` ক্লোজারকে প্রয়োজনীয় ভ্যারিয়েবলের মালিকানা দিয়ে দেয় যাতে মূল স্কোপ শেষ হলেও ড্যাংলিং রেফারেন্স না হয়। তবে সব থ্রেড যদি একটি নির্দিষ্ট ব্লকের ভেতরেই শেষ হয়, তবে **`std::thread::scope`** ব্যবহার করে কোনো `Arc` ছাড়াই সরাসরি লোকাল স্লাইস ধার (`&[i32]`) দেওয়া যায়!",
          en: "**`std::thread::spawn(move || ...)`** requires `'static` ownership because the spawned thread may outlive its parent frame. When worker threads are guaranteed to join before a function returns, **`std::thread::scope`** lets them borrow local stack variables directly without `Arc` or cloning.",
        },
        {
          bn: "কনকারেন্ট প্রোগ্রামিংয়ে দুটি মূল মডেল আছে: (১) **Message Passing** (`std::sync::mpsc::channel()` — একাধিক প্রোডিউসার `tx.clone()`, একটি কনজিউমার `rx`), এবং (২) **Shared State** (**`Arc<Mutex<T>>`** বা বেশি পড়া-কম লেখার জন্য **`Arc<RwLock<T>>`**)। `Arc<T>` হলো `Rc<T>`-এর অ্যাটমিক থ্রেড-সেফ সংস্করণ, আর `Mutex<T>`-এর `lock()` একটি `MutexGuard` দেয় যা স্কোপ ছাড়লেই স্বয়ংক্রিয়ভাবে আনলক হয়!",
          en: "Rust supports both classic concurrency styles: **message passing** (`std::sync::mpsc::channel()`, cloning `tx` across producers into one consumer `rx`) and **shared-state locking** (**`Arc<Mutex<T>>`**, or **`Arc<RwLock<T>>`** for read-heavy workloads). `Arc<T>` uses atomic refcounts, and `Mutex::lock()` returns an RAII guard that unlocks automatically on drop.",
        },
        {
          bn: "`Send` ও `Sync` হলো কম্পাইলারের অটো-মার্কার ট্রেইট (কোনো মেথড নেই): যদি `T: Send`, তবে `T` এক থ্রেড থেকে অন্য থ্রেডে move করা যায়; যদি `T: Sync`, তবে `&T` একাধিক থ্রেডে শেয়ার করা নিরাপদ (অর্থাৎ `&T: Send`)। তাই **`Rc<T>`** নন-অ্যাটমিক কাউন্টারের কারণে **`!Send` এবং `!Sync`** — ভুল করে `thread::spawn`-এ পাঠালেই **`E0277`** এরর!",
          en: "`Send` and `Sync` are auto-implemented marker traits: `T: Send` means ownership can transfer between threads; `T: Sync` means `&T` is safe to share concurrently across threads (literally `&T: Send`). **`Rc<T>`** is both **`!Send` and `!Sync`**, so passing it into `thread::spawn` fails immediately with **`E0277`**.",
        },
      ],
      analogy: {
        bn: "`Mutex<T>`-এর ডেটা যেন একটি তালার ভেতর রাখা ডায়েরি: Rust-এ ডায়েরি আর তালা আলাদা থাকে না — **`Mutex<T>`** ডেটাটিকে নিজের ভেতরে গিলে রাখে! চাবি (`.lock()`) না নেওয়া পর্যন্ত ডায়েরির পাতা খোলার কোনো বৈধ উপায়ই নেই, আর পড়া শেষ হলে চাবি নিজে থেকেই তালায় ফিরে যায় (`Drop`)।",
        en: "Think of `Mutex<T>` as a locked safe *containing* the data: unlike C where the lock and variable sit side by side and you can forget to lock, Rust owns `T` *inside* `Mutex<T>`, making unlocked access syntactically impossible.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: `let rc = Rc::new(42); thread::spawn(move || println!(\"{rc}\"));` — এখানে কী ঘটবে?",
        en: "Predict first: what happens when you compile `let rc = Rc::new(42); thread::spawn(move || println!(\"{rc}\"));`?",
      },
      answer: {
        bn: "কম্পাইল এরর (**`E0277`: `Rc<{integer}>` cannot be sent between threads safely**)! কারণ `Rc<T>`-এর রেফারেন্স কাউন্টার অ্যাটমিক নয় (`!Send`), তাই দুটি থ্রেড একই সাথে `clone`/`drop` করলে ডেটা-রেস ঘটত। সমাধান: **`Arc::new(42)`** ব্যবহার করো।",
        en: "A compile error (**`E0277`: `Rc<{integer}>` cannot be sent between threads safely**)! `Rc<T>` uses a non-atomic counter (`!Send`), so Rust refuses to let it cross threads. Replace `Rc` with **`Arc`**.",
      },
    },
    visualizerId: "deadlock",
    visualizerIntro: {
      bn: "ডেডলক ভিজ্যুয়ালাইজারে লক্ষ্য করো: Rust **ডেটা-রেস** কম্পাইল-টাইমেই ১০০% বন্ধ করে দেয়, কিন্তু দুটি থ্রেড যদি বিপরীত ক্রমে দুটি `Mutex` লক করে (`lock A -> lock B` বনাম `lock B -> lock A`), তবে **লজিক্যাল ডেডলক** এখনো সম্ভব — তাই সবসময় নির্দিষ্ট লক অর্ডারিং মেনে চলো।",
      en: "Watch the deadlock visualizer below: Rust statically eliminates data races, *not* logical deadlocks. If thread 1 locks A then B while thread 2 locks B then A, both wait forever—always enforce a consistent lock order.",
    },
    codeExample: {
      title: {
        bn: "সমান্তরাল ওয়ার্কার: `thread::scope`, `Arc<Mutex<T>>`, `RwLock` এবং `mpsc` চ্যানেল",
        en: "Parallel Workers: `thread::scope`, `Arc<Mutex<T>>`, `RwLock` & `mpsc`",
      },
      description: {
        bn: "`std::thread::scope` দিয়ে জিরো-কপি প্যারালাল স্লাইস যোগফল, `Arc<Mutex<u64>>` শেয়ার্ড কাউন্টার, `RwLock` কনফিগ রিডার, এবং `mpsc` চ্যানেল রেজাল্ট অ্যাগ্রিগেটর।",
        en: "A runnable std-only Rust program showcasing scoped borrowing threads, atomic shared state via `Arc<Mutex<T>>`, `RwLock` readers, and multi-producer `mpsc` message passing.",
      },
      c: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
// C pthreads require manual lock discipline with no Send/Sync compiler checks.
#include <stdio.h>
int main(void) {
    printf("Open the Rust tab for the full fearless concurrency example.\\n");
    return 0;
}`,
        note: {
          bn: "এই লেসনটি Rust-কেন্দ্রিক (`rust-only` মোডে C ট্যাব লুকানো থাকে)।",
          en: "This lesson is Rust-focused (hidden under `rust-only` mode).",
        },
        runCmd: "gcc note.c -o note && ./note",
      },
      rust: {
        code: `use std::sync::{mpsc, Arc, Mutex, RwLock};
use std::thread;

fn main() {
    // 1. Scoped threads can borrow stack data directly without Arc!
    let data = vec![10, 20, 30, 40, 50, 60];
    let (left, right) = data.split_at(data.len() / 2);
    let partial_sum = thread::scope(|s| {
        let h1 = s.spawn(|| left.iter().sum::<i32>());
        let h2 = s.spawn(|| right.iter().sum::<i32>());
        h1.join().unwrap() + h2.join().unwrap()
    });
    println!("Scoped sum = {partial_sum} (data still usable: len={})", data.len());

    // 2. Arc<Mutex<T>> + mpsc channel across spawned 'static threads
    let counter = Arc::new(Mutex::new(0u64));
    let config = Arc::new(RwLock::new(10u64)); // Read-heavy multiplier
    let (tx, rx) = mpsc::channel();
    let mut handles = Vec::new();

    for worker_id in 1..=3u64 {
        let c = Arc::clone(&counter);
        let cfg = Arc::clone(&config);
        let sender = tx.clone();

        handles.push(thread::spawn(move || {
            let mult = *cfg.read().unwrap();
            let val = worker_id * mult;
            {
                let mut total = c.lock().unwrap();
                *total += val;
            } // MutexGuard unlocked immediately!
            sender.send((worker_id, val)).unwrap();
        }));
    }
    drop(tx); // Drop original sender so rx loop terminates!

    let mut events = Vec::new();
    for msg in rx {
        events.push(msg);
    }
    events.sort_by_key(|(id, _)| *id);

    for h in handles {
        h.join().unwrap();
    }

    println!("Messages: {events:?}");
    println!("Mutex total = {}", *counter.lock().unwrap());
}`,
        note: {
          bn: "খেয়াল করো: `drop(tx);` না করলে মেইন থ্রেডের হাতে একটি সক্রিয় প্রোডিউসার থেকে যাওয়ায় `for msg in rx` লুপ অনন্তকাল অপেক্ষা করে হ্যাং করত!",
          en: "Notice `drop(tx);`: without dropping the original sender clone, `for msg in rx` blocks forever because the channel never sees all producers disconnect.",
        },
        runCmd: "cargo run",
      },
      csharp: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
// C# uses lock/ReaderWriterLockSlim and Channel<T>, relying on developer discipline.
Console.WriteLine("Open the Rust tab for the full fearless concurrency example.");`,
        note: {
          bn: "এই লেসনটি Rust-কেন্দ্রিক (`rust-only` মোডে C# ট্যাব লুকানো থাকে)।",
          en: "This lesson is Rust-focused (hidden under `rust-only` mode).",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "`thread::scope` স্ট্যাক ডেটা নিরাপদে ধার দেয়", en: "`thread::scope` borrows local stack data safely" },
        detail: {
          bn: "সব স্পন করা থ্রেড স্কোপ ছাড়ার আগেই জয়েন হয় বলে `Arc` ছাড়াই `&[T]` বা `&mut T` শেয়ার করা যায়।",
          en: "All spawned scoped threads join before returning, allowing direct borrows without `'static` bounds or `Arc`.",
        },
      },
      {
        title: { bn: "`Mutex<T>` ডেটাকে লকের ভেতরে আবদ্ধ রাখে", en: "`Mutex<T>` protects data inside its type" },
        detail: {
          bn: "লক না নিয়ে `T` স্পর্শ করার কোনো উপায় নেই; `MutexGuard` ড্রপ হলেই স্বয়ংক্রিয়ভাবে আনলক হয়।",
          en: "The type system forbids reading `T` without holding the `MutexGuard`, which unlocks automatically on drop.",
        },
      },
      {
        title: { bn: "`mpsc` চ্যানেল দিয়ে ওনারশিপ ট্রান্সফার", en: "`mpsc` channels move ownership cleanly" },
        detail: {
          bn: "শেয়ার্ড লকের বদলে মেসেজ পাঠালে ডেটা মুভ হয়ে যায় — ফলে ডেডলক ও কনটেনশন কমে।",
          en: "Sending values through `mpsc` transfers ownership to the consumer, avoiding shared locks.",
        },
      },
      {
        title: { bn: "`Send`/`Sync` ডেটা-রেস আটকায়, ডেডলক নয়", en: "`Send`/`Sync` ban data races, not deadlocks" },
        detail: {
          bn: "একাধিক লক নিলে সব থ্রেডে একই অর্ডার বজায় রাখো এবং লক গার্ড যত দ্রুত সম্ভব ড্রপ করো।",
          en: "Always acquire multiple locks in a fixed global order and release guards promptly.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "ডেটা-রেস প্রতিরোধ", en: "Data Race Prevention" },
        c: { bn: "নেই — কেবল রানটাইমে ThreadSanitizer দিয়ে ধরা যায়", en: "None statically; rely on ThreadSanitizer and code review" },
        rust: { bn: "`Send` + `Sync` + `Mutex<T>` কম্পাইল-টাইমেই ডেটা-রেস অসম্ভব করে", en: "Statistically prevented at compile time via `Send`, `Sync`, and `Mutex<T>`" },
        csharp: { bn: "GC মেমোরি নিরাপদ রাখে, তবে আনলকড `List`/`Dictionary` এখনো রেস কন্ডিশনে ক্র্যাশ করে", en: "Memory-safe GC, yet unsynchronized shared collections still race at runtime" },
      },
      {
        label: { bn: "শেয়ার্ড বনাম মেসেজ পাসিং", en: "Shared State vs Channels" },
        c: { bn: "পাইপ/রিং-বাফার ম্যানুয়ালি বানাতে হয়", en: "Hand-rolled ring buffers or pipes with mutex+condvar" },
        rust: { bn: "`std::sync::mpsc` এবং `Arc<Mutex<T>>` / `RwLock<T>` স্ট্যান্ডার্ড লাইব্রেরিতেই", en: "`std::sync::mpsc` and `Arc<Mutex<T>>` / `RwLock<T>` built into `std`" },
        csharp: { bn: "`System.Threading.Channels` ও `lock` / `SemaphoreSlim`", en: "`System.Threading.Channels` alongside `lock` / `SemaphoreSlim`" },
      },
      {
        label: { bn: "পয়জনড লক (Poisoning)", en: "Lock Poisoning on Panic" },
        c: { bn: "থ্রেড ক্র্যাশ করলে লক চিরতরে আটকে যায় বা ডেটা ভাঙে", en: "Crash mid-update leaves locks stuck or state torn" },
        rust: { bn: "`Mutex::lock()` `Result` দেয় — অন্য থ্রেড লক ধরে প্যানিক করলে তা স্পষ্টভাবে জানা যায়", en: "`Mutex::lock()` returns `LockResult`, signaling if another thread panicked while mutating" },
        csharp: { bn: "`Monitor` প্যানিক/এক্সেপশনে রিলিজ হয়, তবে আংশিক বদলানো স্টেট ধরা কঠিন", en: "`Monitor` releases on throw without marking the protected state poisoned" },
      },
    ],
    quiz: [
      {
        id: "rs-t3-l2-q1",
        question: {
          bn: "Rust-এ `Send` ও `Sync` মার্কার ট্রেইটের সঠিক পার্থক্য কোনটি?",
          en: "What is the exact distinction between Rust's `Send` and `Sync` marker traits?",
        },
        options: [
          { bn: "`Send` মানে টাইপটি `async`, আর `Sync` মানে ব্লকিং", en: "`Send` means async-compatible; `Sync` means blocking" },
          { bn: "`T: Send` মানে `T`-এর মালিকানা অন্য থ্রেডে move করা যাবে; `T: Sync` মানে `&T` একাধিক থ্রেডে একসাথে শেয়ার করা নিরাপদ (`&T: Send`)", en: "`T: Send` permits moving ownership across threads; `T: Sync` permits sharing `&T` across threads (`&T: Send`)" },
          { bn: "`Sync` শুধু `Mutex`-এর জন্য, `Send` শুধু চ্যানেলের জন্য", en: "`Sync` applies only to `Mutex`; `Send` applies only to channels" },
          { bn: "সব Rust টাইপই স্বয়ংক্রিয়ভাবে `Send` ও `Sync`", en: "Every Rust type implements both `Send` and `Sync` unconditionally" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`T: Sync` এর গাণিতিক সংজ্ঞাই হলো `&T: Send`। আর `Rc<T>` দুটোই নয়, `RefCell<T>` শুধু `Send` (যদি `T: Send`) কিন্তু `!Sync`, আর `Mutex<T>` `T: Send` হলে `Send + Sync` দুটোই!",
          en: "`T: Sync` is literally equivalent to `&T: Send`. `Rc<T>` is neither, `RefCell<T>` is `!Sync`, and `Mutex<T>` upgrades a `Send` payload into both `Send` and `Sync`.",
        },
      },
      {
        id: "rs-t3-l2-q2",
        question: {
          bn: "`let (tx, rx) = mpsc::channel();` ব্যবহার করে ৩টি ওয়ার্কার থ্রেডে `tx.clone()` পাঠানোর পর মেইন থ্রেডে `for msg in rx` লুপটি হ্যাং করছে কেন?",
          en: "After cloning `tx` into 3 worker threads, why might `for msg in rx` hang forever on the main thread even after all workers exit?",
        },
        options: [
          { bn: "`mpsc` চ্যানেলে সর্বোচ্চ ২টি প্রোডিউসার অনুমোদিত", en: "`mpsc` allows at most 2 producers" },
          { bn: "মেইন থ্রেডের মূল `tx` হ্যান্ডেলটি এখনো ড্রপ হয়নি — তাই চ্যানেল মনে করছে আরও মেসেজ আসতে পারে", en: "The original `tx` in the main thread has not been dropped, so the channel stays open" },
          { bn: "`rx`-কে আগে `clone()` করতে হয়", en: "`rx` must be cloned once per worker" },
          { bn: "`mpsc::channel()` শুধু `i32` টাইপ সমর্থন করে", en: "`mpsc::channel()` only accepts `i32` payloads" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "সবগুলো `Sender` ড্রপ না হওয়া পর্যন্ত `Receiver` ইটারেটর বন্ধ হয় না। ওয়ার্কার স্পন করা শেষ হলেই মূল `tx` `drop(tx)` করে দাও।",
          en: "`rx` yields `None` only when *every* `Sender` handle drops. Calling `drop(tx)` after spawning workers lets the loop finish cleanly.",
        },
      },
      {
        id: "rs-t3-l2-q3",
        question: {
          bn: "একটি ফাংশনের লোকাল ভেক্টর `let nums = vec![1..1000];` দুটি থ্রেডে ভাগ করে পড়তে চাই, কিন্তু `Arc` বা ক্লোন ছাড়াই। কোন API ব্যবহার করবে?",
          en: "You want two threads to borrow disjoint slices of a local `Vec` inside one function without wrapping it in `Arc` or cloning it. Which API fits?",
        },
        options: [
          { bn: "`std::thread::spawn` সাধারণ রেফারেন্সসহ", en: "Plain `std::thread::spawn` borrowing `&nums`" },
          { bn: "`std::thread::scope(|s| { ... })`", en: "`std::thread::scope(|s| { ... })`" },
          { bn: "`Rc::new(nums)`", en: "`Rc::new(nums)`" },
          { bn: "`Box::leak` প্রতি রিকোয়েস্টে", en: "`Box::leak` on every request" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`std::thread::scope` নিশ্চিত করে যে সব স্পন করা থ্রেড স্কোপ থেকে বের হওয়ার আগেই শেষ হবে, তাই কম্পাইলার নিরাপদে লোকাল স্ট্যাক রেফারেন্স ধার দেয়।",
          en: "`std::thread::scope` joins all child threads before returning, proving borrowed stack data outlives every thread.",
        },
      },
      {
        id: "rs-t3-l2-q4",
        question: {
          bn: "একটি থ্রেড `Mutex<T>`-এর লক ধরে থাকা অবস্থায় প্যানিক করলে অন্য থ্রেড পরবর্তীতে `mutex.lock()` কল করলে কী ঘটে?",
          en: "If Thread A panics while holding a `MutexGuard<T>`, what happens when Thread B later calls `mutex.lock()`?",
        },
        options: [
          { bn: "Thread B চিরকাল ডেডলকে আটকে থাকে", en: "Thread B deadlocks forever" },
          { bn: "`lock()` একটি `Err(PoisonError<MutexGuard<T>>)` রিটার্ন করে যাতে সম্ভাব্য অসম্পূর্ণ স্টেট সম্পর্কে সতর্ক হওয়া যায়", en: "`lock()` returns `Err(PoisonError<MutexGuard<T>>)` warning that the protected state may be inconsistent" },
          { bn: "অপারেটিং সিস্টেম পুরো প্রসেস কিল করে", en: "The OS kills the entire process automatically" },
          { bn: "ডেটা স্বয়ংক্রিয়ভাবে `Default::default()`-এ রিসেট হয়", en: "The data silently resets to `Default::default()`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Rust-এর `Mutex` প্যানিক হলে পয়জনড (poisoned) হয়। প্রয়োজন হলে `unwrap_or_else(|e| e.into_inner())` দিয়ে গার্ড উদ্ধার করা যায়, তবে সতর্কতার সাথে।",
          en: "Poisoning prevents threads from blindly trusting half-mutated data while still allowing explicit recovery via `e.into_inner()`.",
        },
      },
      {
        id: "rs-t3-l2-q5",
        question: {
          bn: "কোন ক্ষেত্রে `Mutex<T>`-এর বদলে `RwLock<T>` সাধারণত ভালো পছন্দ?",
          en: "When is `RwLock<T>` generally preferred over `Mutex<T>`?",
        },
        options: [
          { bn: "যখন প্রতিবার রাইট করতে হয় এবং রিডার খুব কম", en: "When workloads are almost exclusively writes" },
          { bn: "যখন অনেক থ্রেড একসাথে একই কনফিগ/ক্যাশ ডেটা পড়ে (read-heavy) এবং আপডেট খুব কম হয়", en: "When many threads read shared data concurrently and writes are rare" },
          { bn: "যখন `T` নন-`Sync` ও নন-`Send`", en: "When `T` is neither `Send` nor `Sync`" },
          { bn: "যখন সিঙ্গেল-থ্রেড প্রোগ্রাম লিখছো", en: "In single-threaded code" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`RwLock<T>` একাধিক রিডারকে সমান্তরালে পড়তে দেয়, তবে রাইটারকে এক্সক্লুসিভ অ্যাক্সেস দেয়। রাইট বেশি হলে `RwLock`-এর বাড়তি ওভারহেডের চেয়ে `Mutex` দ্রুত হতে পারে।",
          en: "`RwLock<T>` scales concurrent reads when writes are infrequent; under write-heavy contention, a simple `Mutex<T>` often outperforms it.",
        },
      },
    ],
    furtherReading: [
      {
        title: "The Rust Programming Language — Chapter 16: Fearless Concurrency",
        author: "Steve Klabnik & Carol Nichols",
        section: { bn: "Threads, message passing, Arc<Mutex<T>> & Send/Sync", en: "Threads, message passing, Arc<Mutex<T>> & Send/Sync" },
        isFree: true,
        url: "https://doc.rust-lang.org/book/ch16-00-concurrency.html",
      },
      {
        title: "The Rust Standard Library — std::thread::scope",
        author: "The Rust Project Developers",
        section: { bn: "Borrowing non-'static data safely across OS threads", en: "Borrowing non-'static data safely across OS threads" },
        isFree: true,
        url: "https://doc.rust-lang.org/std/thread/fn.scope.html",
      },
      {
        title: "The Rustonomicon — Send and Sync",
        author: "The Rust Project Developers",
        section: { bn: "Exact soundness semantics of Send and Sync auto traits", en: "Exact soundness semantics of Send and Sync auto traits" },
        isFree: true,
        url: "https://doc.rust-lang.org/nomicon/send-and-sync.html",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "Fearless Concurrency-এর ৫টি মূল পরিভাষা",
          en: "5 Core Fearless Concurrency Terms",
        },
        intro: {
          bn: "একাধিক CPU কোর নিরাপদে কাজে লাগাতে Rust-এর এই ৫টি মৌলিক ধারণা অপরিহার্য।",
          en: "These five primitives form the backbone of data-race-free parallel Rust.",
        },
        terms: [
          {
            term: "Arc<T>",
            meaning: {
              bn: "Atomically Reference Counted স্মার্ট পয়েন্টার — `Rc<T>`-এর থ্রেড-সেফ সংস্করণ, যাতে কাউন্টার আপডেট অ্যাটমিক CPU ইনস্ট্রাকশন দিয়ে হয়।",
              en: "Atomically Reference Counted smart pointer—the thread-safe sibling of `Rc<T>` using atomic refcount ops.",
            },
          },
          {
            term: "Mutex<T>",
            meaning: {
              bn: "Mutual Exclusion লক যা ভেতরের ডেটাকে রক্ষা করে; `.lock()` শুধু একটি থ্রেডকে এক সময়ে `MutexGuard` দেয়।",
              en: "Mutual exclusion container wrapping `T`; `.lock()` grants exclusive access through an RAII `MutexGuard`.",
            },
          },
          {
            term: "mpsc",
            meaning: {
              bn: "Multiple Producer, Single Consumer চ্যানেল — ক্লোনযোগ্য `Sender` ও একটিমাত্র `Receiver`।",
              en: "Multiple Producer, Single Consumer channel with cloneable `Sender`s and one `Receiver`.",
            },
          },
          {
            term: "Send",
            meaning: {
              bn: "মার্কার ট্রেইট: `T`-এর মালিকানা নিরাপদে এক থ্রেড থেকে অন্য থ্রেডে ট্রান্সফার (move) করা যাবে।",
              en: "Marker trait asserting that ownership of `T` can safely move between threads.",
            },
          },
          {
            term: "Sync",
            meaning: {
              bn: "মার্কার ট্রেইট: `&T` একসাথে একাধিক থ্রেডে শেয়ার করা নিরাপদ (অর্থাৎ `&T: Send`)।",
              en: "Marker trait asserting that `&T` can safely be shared concurrently across threads (`&T: Send`).",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "ভুল পদ্ধতি: `Rc<RefCell<u64>>` থ্রেডে পাঠানোর চেষ্টা (`E0277`)",
          en: "Anti-Pattern: Moving `Rc<RefCell<u64>>` Into `thread::spawn` (`E0277`)",
        },
        intro: {
          bn: "সিঙ্গেল-থ্রেডের অভ্যাস থেকে `Rc<RefCell<T>>` থ্রেডের ভেতরে ঢোকালেই Rust কম্পাইলার সাথে সাথে ডেটা-রেস আটকে দেয়!",
          en: "Watch `rustc` refuse to compile an unsafe single-threaded smart pointer crossing a thread boundary.",
        },
        lang: "rust",
        code: `use std::cell::RefCell;
use std::rc::Rc;
use std::thread;

fn main() {
    let counter = Rc::new(RefCell::new(0u64));
    let c = Rc::clone(&counter);
    let handle = thread::spawn(move || {
        *c.borrow_mut() += 1;
    });
    handle.join().unwrap();
}`,
        output: `error[E0277]: \`Rc<RefCell<u64>>\` cannot be sent between threads safely
 --> src/main.rs:8:32
  |
8 |     let handle = thread::spawn(move || {
  |                  ------------- ^------
  |                  |             |
  |                  |             \`Rc<RefCell<u64>>\` cannot be sent between threads safely
  |                  required by a bound introduced by this call`,
        whyItFailed: [
          {
            bn: "`Rc`-এর রেফারেন্স কাউন্টার অ্যাটমিক নয়; দুটি থ্রেড একই সাথে কাউন্টার আপডেট করলে মেমোরি করাপশন ও ডাবল-ফ্রি ঘটত।",
            en: "`Rc` updates its counter with plain non-atomic arithmetic, which races under parallel clones/drops.",
          },
          {
            bn: "`RefCell` বরো-চেক সিঙ্ক করে না; তাই দুটি থ্রেড একসাথে `&mut` বানিয়ে ফেলতে পারত।",
            en: "`RefCell` performs unsynchronized borrow tracking, so two threads could simultaneously obtain `&mut`.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: `thread::spawn` + `move` ও `JoinHandle`",
            en: "Step 1: `thread::spawn`, `move` Captures & `JoinHandle`",
          },
          explain: {
            bn: "`move` ব্যবহার করে ভ্যালুর মালিকানা নতুন থ্রেডে পাঠাও এবং `.join()` দিয়ে কাজ শেষ হওয়া নিশ্চিত করো।",
            en: "Transfer ownership into a worker thread with `move` and wait for its return value via `join()`.",
          },
          lang: "rust",
          code: `use std::thread;

fn main() {
    let label = String::from("batch-7");
    let handle = thread::spawn(move || {
        format!("{label}: processed 128 rows")
    });
    let summary = handle.join().unwrap();
    println!("{summary}");
}`,
          output: `batch-7: processed 128 rows`,
          breakdown: [
            {
              bn: "`move` ছাড়া লিখলে `label` ধার নিত, যা `thread::spawn`-এর `'static` শর্ত ভাঙত (`E0373`)।",
              en: "Without `move`, borrowing local `label` violates the `'static` bound required by `thread::spawn`.",
            },
            {
              bn: "`handle.join()` থ্রেডের রিটার্ন ভ্যালু `Result<String, Box<dyn Any + Send>>` হিসেবে ফেরত দেয়।",
              en: "`join()` blocks until completion and surfaces either the return value or a thread panic payload.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: `std::thread::scope` দিয়ে জিরো-কপি প্যারালাল কাজ",
            en: "Step 2: Zero-Copy Parallelism With `std::thread::scope`",
          },
          explain: {
            bn: "যখন সব থ্রেড ফাংশন রিটার্নের আগেই শেষ হবে, তখন `split_at` করা স্লাইস কোনো ক্লোন ছাড়াই প্রসেস করো।",
            en: "Borrow non-`'static` slices directly across workers inside `thread::scope`.",
          },
          lang: "rust",
          code: `use std::thread;

fn main() {
    let mut scores = [1, 2, 3, 4];
    let (a, b) = scores.split_at_mut(2);
    thread::scope(|s| {
        s.spawn(|| a.iter_mut().for_each(|x| *x *= 10));
        s.spawn(|| b.iter_mut().for_each(|x| *x *= 10));
    });
    println!("{scores:?}");
}`,
          output: `[10, 20, 30, 40]`,
          breakdown: [
            {
              bn: "`split_at_mut(2)` দুটি অ-ওভারল্যাপিং মিউটেবল স্লাইস দেয় বলে দুটি থ্রেড কোনো লক ছাড়াই নিরাপদে লিখতে পারে!",
              en: "`split_at_mut` guarantees disjoint `&mut` slices, enabling lock-free parallel mutation safely.",
            },
            {
              bn: "স্কোপের শেষে দুটি থ্রেড স্বয়ংক্রিয়ভাবে জয়েন হয়ে যায়।",
              en: "`thread::scope` automatically joins every spawned thread before exiting its closure.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: `Arc<Mutex<T>>` দিয়ে নিরাপদ শেয়ার্ড কাউন্টার",
            en: "Step 3: Shared Mutable State With `Arc<Mutex<T>>`",
          },
          explain: {
            bn: "একাধিক থ্রেড একসাথে একই কাউন্টার বাড়াতে `Rc<RefCell<T>>`-এর জায়গায় `Arc<Mutex<T>>` বসাও।",
            en: "Upgrade `Rc<RefCell<T>>` to `Arc<Mutex<T>>` so 4 threads increment safely without losing a single update.",
          },
          lang: "rust",
          code: `use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let total = Arc::new(Mutex::new(0u32));
    let mut hs = vec![];
    for _ in 0..4 {
        let t = Arc::clone(&total);
        hs.push(thread::spawn(move || {
            for _ in 0..1000 {
                *t.lock().unwrap() += 1;
            }
        }));
    }
    for h in hs { h.join().unwrap(); }
    println!("total = {}", *total.lock().unwrap());
}`,
          output: `total = 4000`,
          breakdown: [
            {
              bn: "প্রতিটি `Arc::clone` অ্যাটমিক কাউন্টার বাড়ায়, আর `t.lock()` প্রতিবার এক্সক্লুসিভ গার্ড দেয়।",
              en: "`Arc::clone` bumps an atomic count while `lock()` serializes access so no increments are lost.",
            },
            {
              bn: "সব থ্রেড জয়েন করার পর নিশ্চিতভাবেই `total = 4000` পাওয়া যায়।",
              en: "Deterministic result: `4000` on every run with zero race conditions.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: `mpsc` চ্যানেল দিয়ে ফ্যান-ইন রেজাল্ট সংগ্রহ",
            en: "Step 4: Fan-In Worker Results via `mpsc::channel`",
          },
          explain: {
            bn: "ওয়ার্কার থ্রেডগুলো লক শেয়ার না করে শুধু রেজাল্ট চ্যানেলে পাঠাবে, আর মেইন থ্রেড সংগ্রহ করবে।",
            en: "Avoid lock contention entirely by having workers send computed results over an `mpsc` channel.",
          },
          lang: "rust",
          code: `use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();
    for i in 1..=3 {
        let tx_i = tx.clone();
        thread::spawn(move || tx_i.send(i * i).unwrap());
    }
    drop(tx);
    let mut out: Vec<_> = rx.iter().collect();
    out.sort();
    println!("{out:?}");
}`,
          output: `[1, 4, 9]`,
          breakdown: [
            {
              bn: "মেসেজগুলো আগে-পরে আসতে পারে (নন-ডিটারমিনিস্টিক অর্ডার), তাই প্রিন্টের আগে `out.sort()` করা হয়েছে।",
              en: "Worker completion order is non-deterministic; sorting ensures stable output.",
            },
            {
              bn: "`drop(tx)` না করলে `rx.iter()` কখনো শেষ হতো না!",
              en: "`drop(tx)` closes the final sender handle in main so `rx.iter()` terminates once workers finish.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "কনকারেন্সির ৪টি সূক্ষ্ম বিষয়",
          en: "4 Concurrency Nuances to Watch Carefully",
        },
        items: [
          {
            symbol: "E0277 (not Send)",
            context: { bn: "থ্রেডে `Rc` বা raw pointer পাঠানোর সময়", en: "Crossing `thread::spawn` bounds" },
            meaning: {
              bn: "ক্যাপচার করা কোনো ফিল্ড থ্রেড-সেফ নয় (`!Send`) — সাধারণত `Rc`-এর বদলে `Arc` ব্যবহার করলে ঠিক হয়।",
              en: "One captured value lacks `Send` (often an `Rc`, `RefCell`, or raw pointer); switch to `Arc`/`Mutex`.",
            },
          },
          {
            symbol: "move ||",
            context: { bn: "`thread::spawn` ক্লোজার", en: "Spawning `'static` threads" },
            meaning: {
              bn: "ক্লোজারে ব্যবহৃত সব ভ্যারিয়েবলের মালিকানা ভেতরে move করে নেয় যাতে প্যারেন্ট স্কোপ শেষ হলেও সমস্যা না হয়।",
              en: "Forces ownership transfer of captured bindings into the closure instead of borrowing stack references.",
            },
          },
          {
            symbol: "MutexGuard",
            context: { bn: "`mutex.lock().unwrap()`", en: "Return guard of `Mutex::lock`" },
            meaning: {
              bn: "গার্ডটি বেঁচে থাকা পর্যন্ত লক ধরে রাখে; দীর্ঘ I/O বা অন্য লকের আগে অবশ্যই ড্রপ করো।",
              en: "Holds the lock until dropped—keep the critical section tiny and drop before slow work or nested locks.",
            },
          },
          {
            symbol: "std::sync::atomic",
            context: { bn: "সাধারণ কাউন্টার বা ফ্ল্যাগ", en: "Lock-free counters & flags" },
            meaning: {
              bn: "শুধু `bool` বা `usize` কাউন্টার হলে পুরো `Mutex`-এর বদলে `AtomicBool` / `AtomicUsize` অনেক দ্রুত।",
              en: "For simple flags or counters, `AtomicBool`/`AtomicUsize` avoid mutex overhead entirely.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "Arc::clone(&shared)",
          type: "Arc<Mutex<T>>",
          value: "Atomic strong_count += 1",
          explanation: {
            bn: "হিপ ডেটা কপি না করেই আরেকটি থ্রেডের জন্য ওনিং হ্যান্ডেল তৈরি করে।",
            en: "Cheaply creates a new thread-safe owning handle via an atomic reference-count increment.",
          },
        },
        {
          expr: "mutex.lock().unwrap()",
          type: "MutexGuard<'_, T>",
          value: "Exclusive access until drop",
          explanation: {
            bn: "লক পাওয়ার পর `DerefMut`-এর মাধ্যমে ভেতরের `T` পড়ার/বদলানোর সুযোগ দেয়।",
            en: "Acquires the lock and exposes `&mut T` through `DerefMut` until the guard leaves scope.",
          },
        },
        {
          expr: "tx.send(value)",
          type: "Result<(), SendError<T>>",
          value: "Moves value into channel",
          explanation: {
            bn: "`Receiver` ড্রপ হয়ে গেলে `Err(SendError)` দেয়, নতুবা ভ্যালুটি চ্যানেলে move করে।",
            en: "Transfers ownership into the unbounded channel, returning `Err` if the receiver already dropped.",
          },
        },
        {
          expr: "fn assert_send<T: Send + Sync>() {}",
          type: "Compile-time check",
          value: "Zero runtime cost",
          explanation: {
            bn: "নিজের পাবলিক স্ট্রাক্ট সবসময় থ্রেড-সেফ থাকবে কি না তা ইউনিট টেস্টে যাচাই করার জনপ্রিয় কৌশল!",
            en: "A handy zero-cost compile-time test ensuring your public types remain `Send + Sync`.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "কনকারেন্ট Rust-এ ৩টি বাস্তব ট্র্যাপ",
        en: "3 Real Traps in Concurrent Rust",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: `move` ছাড়া লোকাল ভ্যারিয়েবল `thread::spawn`-এ ধার দেওয়া (`E0373`)",
            en: "Trap 1: Borrowing a Local Variable in `thread::spawn` (`E0373`)",
          },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `use std::thread;

fn main() {
    let v = vec![1, 2, 3];
    let h = thread::spawn(|| {
        println!("{v:?}");
    });
    h.join().unwrap();
}`,
          errorOutput: `error[E0373]: closure may outlive the current function, but it borrows \`v\`, which is owned by the current function
 --> src/main.rs:5:27
  |
5 |     let h = thread::spawn(|| {
  |                           ^^ may outlive borrowed value \`v\``,
          correctCode: `use std::thread;

fn main() {
    let v = vec![1, 2, 3];
    let h = thread::spawn(move || {
        println!("{v:?}");
    });
    h.join().unwrap();
}`,
          explanation: {
            bn: "কম্পাইলার জানে না নতুন থ্রেড কতক্ষণ বাঁচবে, তাই হয় `move ||` দিয়ে ওনারশিপ দাও অথবা `std::thread::scope` ব্যবহার করো।",
            en: "`thread::spawn` demands `'static`. Either move `v` into the thread or borrow it safely inside `std::thread::scope`.",
          },
        },
        {
          title: {
            bn: "Trap 2: বিপরীত ক্রমে দুটি লক নিয়ে ডেডলক তৈরি করা",
            en: "Trap 2: Logical Deadlock via Inconsistent Lock Ordering",
          },
          severity: "crash",
          lang: "rust",
          incorrectCode: `// Thread 1 locks a then b; Thread 2 locks b then a!
// Rust prevents data races, NOT AB-BA deadlocks:
let _g1 = a.lock().unwrap();
std::thread::sleep(std::time::Duration::from_millis(10));
let _g2 = b.lock().unwrap();`,
          errorOutput: `// Both threads wait forever (hang / deadlock) — no panic, 0% CPU`,
          correctCode: `// Always acquire locks in a consistent global order (e.g., a then b):
let _g1 = a.lock().unwrap();
let _g2 = b.lock().unwrap();`,
          explanation: {
            bn: "Rust-এও লক অর্ডার ভাঙলে AB-BA ডেডলক ঘটে। সমাধান: সব ফাংশনে একই অর্ডারে লক নাও অথবা লক দুটিকে একটি `Mutex<(A, B)>`-এ একত্র করো।",
            en: "Eliminate AB-BA deadlocks by enforcing a strict global lock order or merging tightly coupled state into one `Mutex<(A, B)>`.",
          },
        },
        {
          title: {
            bn: "Trap 3: `mpsc::channel()`-এ অপ্রত্যাশিত মেমোরি বৃদ্ধি",
            en: "Trap 3: Unbounded `mpsc::channel()` Backpressure Leak",
          },
          severity: "perf",
          lang: "rust",
          incorrectCode: `// Producer is 100x faster than consumer; unbounded queue grows until OOM!
let (tx, rx) = std::sync::mpsc::channel();
tx.send(vec![0u8; 1024]).unwrap();`,
          errorOutput: `// Memory usage climbs steadily under load until OOM killer terminates process`,
          correctCode: `// Use bounded sync_channel(cap) to apply backpressure to fast producers:
let (tx, rx) = std::sync::mpsc::sync_channel(64);
tx.send(vec![0u8; 1024]).unwrap(); // Blocks when 64 items are already queued`,
          explanation: {
            bn: "`mpsc::channel()` আনবাউন্ডেড — প্রোডিউসার দ্রুত হলে RAM ভরে যাবে। প্রোডাকশনে সবসময় বাউন্ডেড `sync_channel(cap)` দিয়ে ব্যাকপ্রেশার প্রয়োগ করো।",
            en: "`mpsc::channel()` has no capacity limit. Prefer bounded `sync_channel(cap)` (or Tokio's bounded `mpsc::channel(cap)`) for real backpressure.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "প্রোডাকশন ইনসাইট: `parking_lot` ও `Mutex` কনটেনশন কমানো",
          en: "Production Insight: Shrinking Critical Sections & `parking_lot`",
        },
        intro: {
          bn: "লকের ভেতরে নেটওয়ার্ক কল, ফাইল I/O বা ভারী সিরিয়ালাইজেশন রাখলে পুরো থ্রেড-পুল ধীর হয়ে যায়।",
          en: "The fastest lock is one you hold for nanoseconds—never across I/O, formatting, or blocking syscalls.",
        },
        blocks: [
          {
            title: { bn: "সোনালি নিয়ম: ডেটা ক্লোন/সাপ করে দ্রুত আনলক করো", en: "Rule of Thumb: Copy Out, Drop Guard, Then Do Heavy Work" },
            body: {
              bn: "লক নিয়ে শুধু ভেতরের ভ্যালুটি পড়ো বা বদলাও, তারপর `drop(guard)` করে ভারী কাজ লকের বাইরে করো। আর স্ট্যান্ডার্ড লাইব্রেরির চেয়ে ছোট ও নন-পয়জনিং লকের জন্য প্রোডাকশনে অনেকেই `parking_lot::Mutex` ব্যবহার করে।",
              en: "Extract the data you need, release the guard immediately, then log, serialize, or perform I/O outside the critical section. Many production services also swap in `parking_lot::Mutex` for smaller lock footprints.",
            },
          },
        ],
        checklist: [
          { bn: "লোকাল স্লাইস প্রসেসিংয়ে `Arc` না বানিয়ে `std::thread::scope` ব্যবহার করো।", en: "Prefer `std::thread::scope` over `Arc` when threads finish before the enclosing function." },
          { bn: "সব `Mutex` লক একই গ্লোবাল অর্ডারে নাও যাতে AB-BA ডেডলক না ঘটে।", en: "Document and enforce a single lock ordering across every multi-lock code path." },
          { bn: "আনবাউন্ডেড চ্যানেলের বদলে ব্যাকপ্রেশারসহ বাউন্ডেড চ্যানেল ব্যবহার করো।", en: "Choose bounded channels (`sync_channel`) to prevent runaway memory under burst traffic." },
          { bn: "লক গার্ড ধরে রেখে কখনো ধীর I/O বা অজানা কলব্যাক কল করো না।", en: "Never call slow I/O or unknown callbacks while holding a `MutexGuard`." },
        ],
      },
      practicePrompt: {
        title: {
          bn: "প্র্যাকটিস: `thread::scope` দিয়ে প্যারালাল ওয়ার্ড কাউন্টার বানাও",
          en: "Practice: Build a Parallel Word Counter With `thread::scope`",
        },
        prompt: {
          bn: "একটি `&[&str]` লাইন-স্লাইসকে ২ ভাগে ভাগ করে `std::thread::scope` দিয়ে সমান্তরালে মোট শব্দের সংখ্যা গণনা করো — কোনো `Arc` বা `Mutex` ব্যবহার না করে!",
          en: "Split a `&[&str]` slice of lines in half and count the total whitespace-separated words in parallel using `std::thread::scope`—with zero `Arc` and zero `Mutex`.",
        },
        hint: {
          bn: "`lines.split_at(lines.len() / 2)` দিয়ে দুই ভাগ করো এবং প্রতিটি থ্রেডের রিটার্ন ভ্যালু `.join().unwrap()` দিয়ে যোগ করো।",
          en: "Use `split_at(lines.len() / 2)`, return `usize` from each scoped thread, and add the two joined counts.",
        },
        lang: "rust",
        sampleSolution: `use std::thread;

fn count_words(lines: &[&str]) -> usize {
    let mid = lines.len() / 2;
    let (left, right) = lines.split_at(mid);
    thread::scope(|s| {
        let a = s.spawn(|| left.iter().map(|l| l.split_whitespace().count()).sum::<usize>());
        let b = s.spawn(|| right.iter().map(|l| l.split_whitespace().count()).sum::<usize>());
        a.join().unwrap() + b.join().unwrap()
    })
}

fn main() {
    let lines = [
        "Rust prevents data races",
        "at compile time via",
        "Send and Sync marker",
        "traits across OS threads",
    ];
    println!("Total words = {}", count_words(&lines));
}`,
      },
      nextBridge: {
        text: {
          bn: "OS থ্রেড CPU-বাউন্ড কাজের জন্য দারুণ — কিন্তু ১০০,০০০ কনকারেন্ট নেটওয়ার্ক কানেকশনের জন্য OS থ্রেড অনেক ভারী! পরের লেসনে শেখো Rust-এর Poll-based `Future` ও **Tokio** দিয়ে সুপার-ফাস্ট Async সিস্টেম গড়া।",
          en: "OS threads excel at CPU-bound work, yet spawning 100,000 OS threads for idle network sockets wastes RAM and context-switch overhead. Next, dive into poll-based `Future`s and **Tokio** async architecture.",
        },
        nextSlug: "rust-async-tokio",
        nextTitle: {
          bn: "Async Rust ও Tokio: `Future`, `Pin`, `select!` ও Graceful Shutdown",
          en: "Async Rust & Tokio: `Future`, `Pin`, `select!` & Graceful Shutdown",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 69: Async Rust & Tokio — Futures, Pin, Select & Graceful Shutdown
  // =========================================================================
  {
    slug: "rust-async-tokio",
    stageId: 1,
    order: 69,
    rustCurriculumTier: 3,
    codeMode: "rust-only",
    title: {
      bn: "Async Rust ও Tokio: Poll-based `Future`, `Pin`, Actor ও Graceful Shutdown",
      en: "Async Rust & Tokio: Poll-Based `Future`, `Pin`, Actors & Graceful Shutdown",
    },
    shortTitle: {
      bn: "Async Rust & Tokio",
      en: "Async Rust & Tokio",
    },
    summary: {
      bn: "লেজি Poll-based `Future` (`Poll::Ready`/`Pending` ও `Waker`), `Pin` ইনটুইশন, `tokio::spawn`-এর `Future + Send + 'static` শর্ত, `.await`-এর ওপারে `Mutex` ট্র্যাপ, `mpsc`/`oneshot` অ্যাক্টর, `tokio::select!` ক্যানসেলেশন সেফটি এবং `CancellationToken`/`TaskTracker` দিয়ে Graceful Shutdown শেখো।",
      en: "Master lazy poll-based `Future`s (`Poll::Ready`/`Pending` and `Waker`), `Pin` intuition, `tokio::spawn`'s `Future + Send + 'static` bound, `std::sync::Mutex` vs `tokio::sync::Mutex`, `mpsc`/`oneshot` actors, `tokio::select!` cancellation safety, and graceful shutdown with `CancellationToken` & `TaskTracker`.",
    },
    readMinutes: 23,
    difficulty: "Advanced",
    prerequisites: ["rust-fearless-concurrency", "locks-deadlock-event-loop"],
    whyItMatters: {
      bn: "আধুনিক API সার্ভার, প্রক্সি ও মাইক্রোসার্ভিসে হাজার হাজার কানেকশন একই সাথে নেটওয়ার্ক বা ডাটাবেসের অপেক্ষায় থাকে। Rust-এর `async/await` কোনো বিল্ট-ইন গারবেজ-কালেক্টেড রানটাইম ছাড়াই কম্পাইল-টাইমে স্টেট মেশিন তৈরি করে, আর **Tokio** সেই লক্ষ লক্ষ হালকা টাস্ককে অল্প কয়েকটি OS থ্রেডে চালিয়ে দেয় — কম RAM, অবিশ্বাস্য থ্রুপুট!",
      en: "Network services spend most of their time waiting on sockets and databases. Rust compiles `async fn` into zero-allocation state machines without a garbage collector, and **Tokio** multiplexes millions of lightweight tasks across a handful of OS worker threads with predictable latency.",
    },
    mentalModel: {
      heading: {
        bn: "Rust-এর `Future` লেজি: `.await` বা `poll()` না করা পর্যন্ত এক লাইন কোডও চলে না!",
        en: "Rust Futures Are Lazy: Nothing Runs Until Polled by an Executor",
      },
      paragraphs: [
        {
          bn: "JavaScript-এর `Promise` বা C#-এর হট `Task` তৈরি হওয়ামাত্রই চলতে শুরু করে — কিন্তু Rust-এর **`Future`** হলো একটি **poll-based state machine**! রানটাইম (যেমন **`#[tokio::main]`**) `poll(Pin<&mut Self>, &mut Context)` কল করলে এটি হয় `Poll::Ready(val)` দেয়, নয়তো `Poll::Pending` ফিরিয়ে দিয়ে **`Waker`** নিবন্ধন করে যাতে I/O প্রস্তুত হলে রানটাইম আবার জাগিয়ে দেয়। আর সেলফ-রেফারেনশিয়াল স্টেট মেশিন মেমোরিতে সরে গিয়ে পয়েন্টার ভেঙে না ফেলে, তাই **`Pin`** তার ঠিকানা স্থির রাখে!",
          en: "Unlike eager JS Promises or C# Tasks, a Rust **`Future`** does nothing until an executor (like **`#[tokio::main]`**) calls `poll(Pin<&mut Self>, &mut Context)`. Each poll returns `Poll::Ready(val)` or `Poll::Pending` after registering a **`Waker`** to resume when I/O completes. **`Pin`** prevents self-referential async state machines from moving in memory across `.await` points.",
        },
        {
          bn: "মাল্টি-থ্রেডেড Tokio এক্সিকিউটর যেকোনো টাস্ককে যেকোনো ওয়ার্কার থ্রেডে সরাতে পারে (work-stealing), তাই **`tokio::spawn`**-এর শর্ত হলো **`Future + Send + 'static`**! এর ফলে **`.await`-এর ওপারে `std::sync::MutexGuard` ধরে রাখলে** পুরো ফিউচারটি `!Send` হয়ে কম্পাইল এরর দেয়। ছোট নন-অ্যাসিঙ্ক ক্রিটিক্যাল সেকশনে `std::sync::Mutex` (`.await`-এর আগেই ড্রপ!), আর লকের ভেতরে সত্যিই `.await` লাগলে **`tokio::sync::Mutex`** অথবা **`mpsc::channel(32)` + `oneshot::channel()`** অ্যাক্টর প্যাটার্ন ব্যবহার করো!",
          en: "Because Tokio's work-stealing scheduler can migrate a task between worker threads at any `.await`, **`tokio::spawn`** requires **`Future + Send + 'static`**. Holding a `std::sync::MutexGuard` across `.await` makes the future `!Send` and fails to compile! Drop `std::sync::MutexGuard` before `.await` for fast CPU-only updates, or use **`tokio::sync::Mutex`** / an **`mpsc::channel(32)` + `oneshot::channel()`** actor when awaiting inside state logic.",
        },
        {
          bn: "একাধিক ফিউচার একসাথে রেস করতে **`tokio::select!`** ব্যবহার হয় — তবে সাবধান: একটি ব্রাঞ্চ জিতলে বাকি **হেরে যাওয়া ব্রাঞ্চগুলো মাঝপথেই cancel (drop)** হয়ে যায়! আর প্রোডাকশনে সার্ভার বন্ধের সময় হঠাৎ কানেকশন কেটে না দিয়ে **`tokio::signal::ctrl_c().await`**, **`CancellationToken`** (সব টাস্ককে থামার সিগন্যাল) এবং **`TaskTracker`** (চলমান কাজ শেষ হওয়া পর্যন্ত অপেক্ষা) দিয়ে **Graceful Shutdown** নিশ্চিত করো।",
          en: "**`tokio::select!`** races multiple async branches and immediately **drops (cancels) the losing branches** when one completes—so watch for cancellation safety! For production shutdowns, combine **`tokio::signal::ctrl_c().await`**, **`CancellationToken`** (cooperative stop signal), and **`TaskTracker`** (draining in-flight tasks before exit).",
        },
      ],
      analogy: {
        bn: "রেস্টুরেন্টের ওয়েটার (`Tokio` ওয়ার্কার থ্রেড) টেবিল-১ এ অর্ডার দিয়ে চুলায় রান্না হতে থাকলে (`Poll::Pending`) সেখানে ঠায় দাঁড়িয়ে থাকে না — বেল (`Waker`) বাজলেই আবার ফিরে আসে! আর `std::thread::sleep` বা ব্লকিং I/O হলো ওয়েটারকে নিজে রান্নাঘরে তালাবদ্ধ করে রাখার মতো — তখন বাকি সব টেবিল আটকে যাবে!",
        en: "A Tokio worker thread is a waiter who drops off an order and serves other tables while the kitchen cooks (`Poll::Pending`), returning only when the bell (`Waker`) rings. Blocking calls like `std::thread::sleep` lock the waiter inside the kitchen, stalling every other table.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: `async fn fetch() { println!(\"hello\"); } #[tokio::main] async fn main() { let _ = fetch(); }` — রান করলে কি `hello` প্রিন্ট হবে?",
        en: "Predict first: in `async fn fetch() { println!(\"hello\"); } #[tokio::main] async fn main() { let _ = fetch(); }`, does `hello` get printed?",
      },
      answer: {
        bn: "**না, কিছুই প্রিন্ট হবে না!** Rust-এর `Future` লেজি: `fetch()` শুধু একটি আনপোলড ফিউচার রিটার্ন করেছে — `.await` অথবা `tokio::spawn(fetch())` না করলে এর বডি কখনো এক্সিকিউট হয় না!",
        en: "**No—nothing prints!** Rust futures are lazy: calling `fetch()` only constructs a future. Without `.await` or `tokio::spawn(fetch())`, the body never runs (and `rustc` emits an `unused_must_use` warning).",
      },
    },
    visualizerId: "csharp-async-flow",
    visualizerIntro: {
      bn: "Async Flow ভিজ্যুয়ালাইজারে লক্ষ্য করো কীভাবে একটি টাস্ক `.await` পয়েন্টে ওয়ার্কার থ্রেডটি ছেড়ে দেয় যাতে অন্য কনকারেন্ট টাস্ক চলতে পারে — ঠিক এভাবেই Tokio অল্প থ্রেডে বিপুল পরিমাণ I/O সামলায়।",
      en: "Watch how tasks yield at `.await` points so the underlying thread stays free for other work—the exact cooperative scheduling model Tokio drives across a compact thread pool.",
    },
    codeExample: {
      title: {
        bn: "Tokio সার্ভিস: `mpsc` + `oneshot` অ্যাক্টর, `select!` এবং Graceful Shutdown",
        en: "Tokio Service: `mpsc` + `oneshot` Actor, `select!` & Graceful Shutdown",
      },
      description: {
        bn: "একটি বাস্তবসম্মত Tokio উদাহরণ: বাউন্ডেড `mpsc::channel(32)` অ্যাক্টর টাস্ক, সিঙ্ক্রোনাস `oneshot::send` রিপ্লাই, `tokio::select!`, `CancellationToken`, ও `TaskTracker` দিয়ে ক্লিন শাটডাউন।",
        en: "A realistic Tokio example combining a bounded `mpsc::channel(32)` actor, synchronous `oneshot::Sender::send` replies, `tokio::select!`, `CancellationToken`, and `TaskTracker` graceful shutdown.",
      },
      c: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
// C requires manual epoll/kqueue loops and hand-written state machines.
#include <stdio.h>
int main(void) {
    printf("Open the Rust tab for the full Tokio async example.\\n");
    return 0;
}`,
        note: {
          bn: "এই লেসনটি Rust-কেন্দ্রিক (`rust-only` মোডে C ট্যাব লুকানো থাকে)।",
          en: "This lesson is Rust-focused (hidden under `rust-only` mode).",
        },
        runCmd: "gcc note.c -o note && ./note",
      },
      rust: {
        code: `// Cargo.toml:
// tokio = { version = "1", features = ["full"] }
// tokio-util = "0.7"
use tokio::sync::{mpsc, oneshot};
use tokio::time::{sleep, Duration};
use tokio_util::sync::CancellationToken;
use tokio_util::task::TaskTracker;

enum CounterCmd {
    Increment { by: u64 },
    Get { reply: oneshot::Sender<u64> },
}

async fn counter_actor(mut rx: mpsc::Receiver<CounterCmd>, token: CancellationToken) {
    let mut value: u64 = 0;
    loop {
        tokio::select! {
            _ = token.cancelled() => {
                println!("Actor shutting down cleanly with final value = {value}");
                break;
            }
            maybe_cmd = rx.recv() => match maybe_cmd {
                Some(CounterCmd::Increment { by }) => value += by,
                Some(CounterCmd::Get { reply }) => {
                    // oneshot::send is synchronous — NO .await!
                    let _ = reply.send(value);
                }
                None => break,
            }
        }
    }
}

#[tokio::main]
async fn main() {
    let (tx, rx) = mpsc::channel(32);
    let token = CancellationToken::new();
    let tracker = TaskTracker::new();

    // Spawn dedicated state actor (Future + Send + 'static)
    let actor_token = token.clone();
    tracker.spawn(async move {
        counter_actor(rx, actor_token).await;
    });

    // Simulate concurrent clients sending updates
    let mut clients = vec![];
    for delta in [5, 10, 27] {
        let client_tx = tx.clone();
        clients.push(tokio::spawn(async move {
            sleep(Duration::from_millis(10)).await;
            client_tx.send(CounterCmd::Increment { by: delta }).await.unwrap();
        }));
    }
    for c in clients {
        c.await.unwrap();
    }

    // Request current value via oneshot channel
    let (reply_tx, reply_rx) = oneshot::channel();
    tx.send(CounterCmd::Get { reply: reply_tx }).await.unwrap();
    println!("Current actor value = {}", reply_rx.await.unwrap());

    // Graceful shutdown (in servers trigger token.cancel() on ctrl_c().await)
    token.cancel();
    drop(tx);
    tracker.close();
    tracker.wait().await;
    println!("All tracked tasks exited cleanly.");
}`,
        note: {
          bn: "খেয়াল করো: অ্যাক্টরের হাতে কোনো লকই নেই! `reply.send(value)` সিঙ্ক্রোনাস (কোনো `.await` লাগে না), আর `tracker.close(); tracker.wait().await;` নিশ্চিত করে সব টাস্ক শেষ না হওয়া পর্যন্ত `main` বন্ধ হবে না।",
          en: "Notice the actor owns `value` without any mutex! `oneshot::Sender::send` is synchronous (no `.await`), and `tracker.close(); tracker.wait().await;` drains every tracked task cleanly before exit.",
        },
        runCmd: "cargo run",
      },
      csharp: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
// C# uses eager Task/async-await and CancellationToken on the .NET ThreadPool.
Console.WriteLine("Open the Rust tab for the full Tokio async example.");`,
        note: {
          bn: "এই লেসনটি Rust-কেন্দ্রিক (`rust-only` মোডে C# ট্যাব লুকানো থাকে)।",
          en: "This lesson is Rust-focused (hidden under `rust-only` mode).",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "`Future` লেজি — পোল করলেই চলে", en: "Futures are lazy state machines" },
        detail: {
          bn: "`async fn` শুধু একটি ফিউচার রিটার্ন করে; `.await` বা `tokio::spawn` না করা পর্যন্ত কোনো কাজ হয় না।",
          en: "Calling an `async fn` does zero work until driven by `.await`, `tokio::spawn`, or `select!`.",
        },
      },
      {
        title: { bn: "`tokio::spawn` চায় `Future + Send + 'static`", en: "`tokio::spawn` demands `Future + Send + 'static`" },
        detail: {
          bn: "`.await`-এর ওপারে `std::sync::MutexGuard` রেখো না — দ্রুত ড্রপ করো অথবা `tokio::sync::Mutex`/অ্যাক্টর নাও।",
          en: "Drop `std::sync::MutexGuard` before `.await`, or switch to `tokio::sync::Mutex` or an `mpsc` actor.",
        },
      },
      {
        title: { bn: "`tokio::select!` হেরে যাওয়া ব্রাঞ্চ ক্যানসেল করে", en: "`tokio::select!` cancels losing branches" },
        detail: {
          bn: "ব্রাঞ্চের ভেতরের ফিউচার ড্রপ হলে অর্ধেক কাজ হারিয়ে যেতে পারে — কেবল cancellation-safe ফিউচার ব্যবহার করো।",
          en: "Dropping a losing branch mid-flight can lose buffered work; verify cancellation safety for stateful reads.",
        },
      },
      {
        title: { bn: "Graceful Shutdown = `ctrl_c` + `CancellationToken` + `TaskTracker`", en: "Graceful shutdown coordinates signal, token & tracker" },
        detail: {
          bn: "ইন-ফ্লাইট রিকোয়েস্ট হঠাৎ না কেটে আগে সিগন্যাল দাও, তারপর `tracker.wait().await` করে প্রসেস বন্ধ করো।",
          en: "Trigger `CancellationToken` on `ctrl_c().await`, close the `TaskTracker`, and await all in-flight tasks before exiting.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "এক্সিকিউশন মডেল", en: "Execution Model" },
        c: { bn: "ইভেন্ট লুপ + কলব্যাক — স্টেট মেশিন হাতে লিখতে হয়", en: "Manual event loop + callbacks / hand-written state machines" },
        rust: { bn: "লেজি Poll-based `Future` + ক্যানসেল-বাই-ড্রপ, রানটাইম বেছে নেওয়া যায় (Tokio)", en: "Lazy poll-based `Future` with drop-cancellation; pluggable runtime (Tokio)" },
        csharp: { bn: "হট `Task` — তৈরি হলেই চলে, `CancellationToken` ম্যানুয়ালি পাস করতে হয়", en: "Eager `Task` on built-in ThreadPool; cooperative cancellation via `CancellationToken`" },
      },
      {
        label: { bn: "মেমোরি ওভারহেড", en: "Per-Task Overhead" },
        c: { bn: "ন্যূনতম, কিন্তু জটিল ও বাগপ্রবণ", en: "Minimal, yet fragile and error-prone to maintain" },
        rust: { bn: "কম্পাইল্ড স্টেট মেশিন (কয়েক শত বাইট); কোনো GC পজ নেই", en: "Compact compiled state machine (hundreds of bytes); zero GC pauses" },
        csharp: { bn: "হিপে `Task`/অবজেক্ট অ্যালোকেশন (`ValueTask` ছাড়া) ও GC চাপ", en: "Heap `Task` allocations (unless using `ValueTask`) plus GC pressure" },
      },
      {
        label: { bn: "ব্লকিং কোড বিপদ", en: "Blocking Call Hazard" },
        c: { bn: "একটি ব্লকিং কল পুরো ইভেন্ট লুপ থামিয়ে দেয়", en: "Any blocking call stalls the entire event loop" },
        rust: { bn: "ভারী CPU/ব্লকিং I/O `tokio::task::spawn_blocking`-এ পাঠাতে হয়", en: "CPU-heavy or blocking work must move to `tokio::task::spawn_blocking`" },
        csharp: { bn: "থ্রেডপুল ডাইনামিক্যালি থ্রেড বাড়ায় (তবু thread-pool starvation সম্ভব)", en: "ThreadPool injects threads slowly, still risking starvation under load" },
      },
    ],
    quiz: [
      {
        id: "rs-t3-l3-q1",
        question: {
          bn: "`tokio::spawn(async move { let guard = std_mutex.lock().unwrap(); sleep(dur).await; ... })` কম্পাইল করতে গেলে কী ঘটে?",
          en: "What happens when you compile `tokio::spawn(async move { let guard = std_mutex.lock().unwrap(); sleep(dur).await; })`?",
        },
        options: [
          { bn: "এটি নির্ভুলভাবে কম্পাইল হয়ে দ্রুত রান করে", en: "It compiles cleanly and runs faster than `tokio::sync::Mutex`" },
          { bn: "কম্পাইল এরর! কারণ `std::sync::MutexGuard` হলো `!Send`, আর `.await`-এর ওপারে ধরে রাখায় ফিউচারটি `tokio::spawn`-এর `Send` শর্ত ভাঙে", en: "Compile error! `std::sync::MutexGuard` is `!Send`, so holding it across `.await` makes the spawned future `!Send`" },
          { bn: "Tokio স্বয়ংক্রিয়ভাবে গার্ডটি আনলক করে দেয়", en: "Tokio automatically unlocks the guard before awaiting" },
          { bn: "শুধু `#[tokio::main]` না থাকলে এরর হয়", en: "It only fails outside `#[tokio::main]`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`tokio::spawn` টাস্কটিকে অন্য ওয়ার্কার থ্রেডে সরাতে পারে। তাই `.await`-এর আগেই `std::sync::MutexGuard` ড্রপ করতে হবে, নতুবা `tokio::sync::Mutex` বা অ্যাক্টর প্যাটার্ন নিতে হবে।",
          en: "Work-stealing executors require spawned futures to be `Send`. Drop `std::sync::MutexGuard` before `.await` or switch to `tokio::sync::Mutex` / an actor.",
        },
      },
      {
        id: "rs-t3-l3-q2",
        question: {
          bn: "Tokio-এর `oneshot::channel()`-এ `tx.send(value)` কল করার সময় কোনটি সঠিক?",
          en: "Which statement is true about calling `tx.send(value)` on a `tokio::sync::oneshot::channel()`?",
        },
        options: [
          { bn: "এতে অবশ্যই `.await` লিখতে হবে কারণ এটি অ্যাসিঙ্ক ফাংশন", en: "It must be `.await`ed because it blocks on buffer capacity" },
          { bn: "`send()` সম্পূর্ণ সিঙ্ক্রোনাস (কোনো `.await` লাগে না), কারণ চ্যানেলটি ঠিক একটিই ভ্যালু বহন করে", en: "`send()` is synchronous (no `.await`) because the channel holds exactly one value" },
          { bn: "একই `oneshot::Sender` দিয়ে ১০টি মেসেজ পাঠানো যায়", en: "You can clone `oneshot::Sender` to send up to 10 replies" },
          { bn: "রিসিভারও `.await` ছাড়া সিঙ্ক্রোনাসলি পড়ে", en: "The receiver never requires `.await`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`oneshot` চ্যানেল ঠিক একটিই রিপ্লাই পাঠায়, তাই `tx.send(val)` কখনো ব্লক করে না এবং `.await` লাগে না! কেবল `rx.await` অ্যাসিঙ্ক।",
          en: "`oneshot::Sender::send` consumes the sender and delivers immediately without `.await`; only the receiver awaits completion.",
        },
      },
      {
        id: "rs-t3-l3-q3",
        question: {
          bn: "`tokio::select! { a = fut1 => ..., b = fut2 => ... }` ম্যাক্রোতে যদি `fut1` আগে শেষ হয়, তবে `fut2`-এর কী হয়?",
          en: "Inside `tokio::select!`, if branch `fut1` completes first, what happens to the unfinished branch `fut2`?",
        },
        options: [
          { bn: "`fut2` ব্যাকগ্রাউন্ড টাস্কে চলতে থাকে", en: "`fut2` automatically keeps running in the background" },
          { bn: "`fut2` সাথে সাথে ড্রপ (cancel) হয়ে যায় — তাই অসম্পূর্ণ স্টেট বা লস্ট বাফারের ব্যাপারে সতর্ক থাকতে হয়", en: "`fut2` is immediately dropped (cancelled), so you must watch out for cancellation safety" },
          { bn: "`select!` উভয়টি শেষ না হওয়া পর্যন্ত অপেক্ষা করে", en: "`select!` waits until both branches finish" },
          { bn: "`fut2` প্যানিক করে", en: "`fut2` panics immediately" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`tokio::select!` প্রথম জয়ী ব্রাঞ্চটি বেছে নেয় এবং বাকি ফিউচারগুলো ড্রপ করে ক্যানসেল করে দেয়। উভয় ফিউচার চালাতে চাইলে `tokio::join!` ব্যবহার করো।",
          en: "`tokio::select!` drops all losing branches immediately. Use `tokio::join!` when you want all futures to run to completion.",
        },
      },
      {
        id: "rs-t3-l3-q4",
        question: {
          bn: "একটি `async fn`-এ ৩ সেকেন্ডের ভারী CPU ইমেজ-কম্প্রেশন বা ব্লকিং `std::fs` কল সরাসরি চালালে কী সমস্যা হবে?",
          en: "What goes wrong if you run heavy CPU image compression or blocking `std::thread::sleep` directly inside a Tokio `async fn`?",
        },
        options: [
          { bn: "কিছুই না, Tokio এটিকে অটোমেটিক অ্যাসিঙ্ক বানিয়ে দেয়", en: "Nothing—Tokio rewrites blocking code to async automatically" },
          { bn: "এটি Tokio ওয়ার্কার থ্রেডটিকে ব্লক করে রাখে, ফলে একই থ্রেডে থাকা অন্য সব কনকারেন্ট টাস্ক স্টার্ভ (starve) হয়", en: "It monopolizes the Tokio worker thread, starving every other async task scheduled on that thread" },
          { bn: "কম্পাইলার `E0507` এরর দেয়", en: "The compiler rejects it with `E0507`" },
          { bn: "শুধু `debug` মোডে ধীর হয়, `release` মোডে নয়", en: "It only blocks in debug mode" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "অ্যাসিঙ্ক ওয়ার্কার থ্রেড কখনো ব্লক করা উচিত নয়! ভারী CPU বা ব্লকিং ফাইল কাজের জন্য `tokio::task::spawn_blocking` (বা আলাদা `rayon` পুল) ব্যবহার করো।",
          en: "Offload blocking syscalls and CPU-bound loops onto `tokio::task::spawn_blocking` so async workers stay responsive.",
        },
      },
      {
        id: "rs-t3-l3-q5",
        question: {
          bn: "Tokio প্রোডাকশন সার্ভারে Graceful Shutdown বাস্তবায়নে `CancellationToken` ও `TaskTracker`-এর ভূমিকা কী?",
          en: "In a Tokio server's graceful shutdown, how do `CancellationToken` and `TaskTracker` work together?",
        },
        options: [
          { bn: "`CancellationToken` টাস্কগুলোকে শান্তিপূর্ণভাবে থামার সিগন্যাল দেয়, আর `TaskTracker` সব ইন-ফ্লাইট টাস্ক শেষ হওয়া পর্যন্ত `wait().await` করে", en: "`CancellationToken` signals tasks to stop cooperatively, and `TaskTracker` waits until all tracked in-flight tasks finish" },
          { bn: "দুটোই OS SIGKILL পাঠিয়ে প্রসেস সাথে সাথে বন্ধ করে", en: "Both send an instant SIGKILL to abort tasks immediately" },
          { bn: "`TaskTracker` শুধু HTTP JSON পার্স করে", en: "`TaskTracker` only parses incoming HTTP headers" },
          { bn: "এগুলো শুধু সিঙ্গেল-থ্রেডে কাজ করে", en: "They only function on the current_thread runtime" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "`ctrl_c().await` এলে `token.cancel()` করে নতুন কাজ থামাও, তারপর `tracker.close(); tracker.wait().await;` দিয়ে চলমান টাস্কগুলো নিরাপদে শেষ হতে দাও।",
          en: "Combining `CancellationToken` (request stop) with `TaskTracker` (await completion) ensures zero dropped in-flight writes on deploy/restart.",
        },
      },
    ],
    furtherReading: [
      {
        title: "The Rust Programming Language — Chapter 17: Fundamentals of Asynchronous Programming",
        author: "Steve Klabnik & Carol Nichols",
        section: { bn: "Futures, async/await, streams & Pin", en: "Futures, async/await, streams & Pin" },
        isFree: true,
        url: "https://doc.rust-lang.org/book/ch17-00-async-await.html",
      },
      {
        title: "Tokio Official Tutorial",
        author: "Tokio Contributors",
        section: { bn: "Spawning, shared state, mpsc/oneshot channels & select!", en: "Spawning, shared state, mpsc/oneshot channels & select!" },
        isFree: true,
        url: "https://tokio.rs/tokio/tutorial",
      },
      {
        title: "Tokio Topics — Graceful Shutdown",
        author: "Tokio Contributors",
        section: { bn: "ctrl_c, CancellationToken & TaskTracker patterns", en: "ctrl_c, CancellationToken & TaskTracker patterns" },
        isFree: true,
        url: "https://tokio.rs/tokio/topics/shutdown",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "Async Rust ও Tokio-এর ৫টি মূল পরিভাষা",
          en: "5 Core Async Rust & Tokio Terms",
        },
        intro: {
          bn: "হাই-কনকারেন্সি Rust লিখতে হলে `.await`-এর পেছনের মেকানিজম জানা অপরিহার্য।",
          en: "Knowing these five primitives demystifies every Tokio compiler error and runtime hiccup.",
        },
        terms: [
          {
            term: "Future",
            meaning: {
              bn: "ট্রেইট যার `poll()` মেথড `Poll::Ready(Output)` অথবা `Poll::Pending` রিটার্ন করে।",
              en: "Core trait whose `poll` method yields either `Poll::Ready(Output)` or `Poll::Pending`.",
            },
          },
          {
            term: "Waker",
            meaning: {
              bn: "কলব্যাক হ্যান্ডেল যা I/O প্রস্তুত হলে এক্সিকিউটরকে জানায় যে টাস্কটিকে আবার পোল করতে হবে।",
              en: "Handle passed via `Context` notifying the executor to re-poll a parked task once I/O is ready.",
            },
          },
          {
            term: "Pin<P>",
            meaning: {
              bn: "গ্যারান্টি দেয় যে পোল করা সেলফ-রেফারেনশিয়াল `Future`-এর মেমোরি অ্যাড্রেস আর সরানো (move) হবে না।",
              en: "Type-level guarantee preventing self-referential futures from moving in memory once polled.",
            },
          },
          {
            term: "Cancellation Safety",
            meaning: {
              bn: "একটি ফিউচার মাঝপথে ড্রপ হলে (যেমন `tokio::select!`-এ) কোনো ডেটা বা মেসেজ হারিয়ে না যাওয়ার বৈশিষ্ট্য।",
              en: "Property ensuring dropping an awaited future mid-flight loses no buffered bytes or messages.",
            },
          },
          {
            term: "TaskTracker",
            meaning: {
              bn: "`tokio-util`-এর টুল যা স্পন করা সব ব্যাকগ্রাউন্ড টাস্ক শেষ হওয়া পর্যন্ত `wait().await` করে।",
              en: "`tokio-util` primitive that tracks spawned tasks and awaits complete drain during shutdown.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "ভুল পদ্ধতি: `.await`-এর ওপারে `std::sync::MutexGuard` ধরে রাখা!",
          en: "Anti-Pattern: Holding `std::sync::MutexGuard` Across `.await`",
        },
        intro: {
          bn: "এটি Tokio শেখার সময় সবচেয়ে বেশি দেখা এরর — কারণ `std::sync::MutexGuard` একটি `!Send` টাইপ!",
          en: "Holding a standard mutex guard across `.await` fails `tokio::spawn`'s `Send` bound immediately.",
        },
        lang: "rust",
        code: `use std::sync::{Arc, Mutex};
use tokio::time::{sleep, Duration};

async fn bad(state: Arc<Mutex<u64>>) {
    let mut g = state.lock().unwrap();
    *g += 1;
    sleep(Duration::from_millis(20)).await; // Guard held across .await!
    println!("{}", *g);
}

#[tokio::main]
async fn main() {
    let s = Arc::new(Mutex::new(0));
    tokio::spawn(bad(s)).await.unwrap();
}`,
        output: `error: future cannot be sent between threads safely
  --> src/main.rs:14:18
   |
14 |     tokio::spawn(bad(s)).await.unwrap();
   |                  ^^^^^^ future returned by \`bad\` is not \`Send\`
   |
note: future is not \`Send\` as this value is used across an await
  --> src/main.rs:7:41
   |
5  |     let mut g = state.lock().unwrap();
   |         ----- has type \`MutexGuard<'_, u64>\` which is not \`Send\``,
        whyItFailed: [
          {
            bn: "`g` গার্ডটি `sleep(...).await` চলাকালীন জীবিত আছে, তাই Tokio টাস্কটিকে অন্য থ্রেডে মাইগ্রেট করতে পারে না।",
            en: "Because `g` lives past `.await`, the state machine captures a `!Send` guard across a suspension point.",
          },
          {
            bn: "অন্যদিকে, এটি কম্পাইল হলেও ব্লকিং লক ধরে স্লিপ করা পুরো থ্রেডে কনটেনশন তৈরি করত।",
            en: "Even on a single thread, holding a synchronous mutex across an await risks deadlocking other tasks on the same worker.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: `.await`-এর আগেই `std::sync::MutexGuard` ড্রপ করা",
            en: "Step 1: Scope `std::sync::MutexGuard` Tightly Before `.await`",
          },
          explain: {
            bn: "কুইক মেমোরি আপডেটের জন্য `tokio::sync::Mutex` দরকার নেই — শুধু `{ ... }` ব্লকে গার্ডটি `.await`-এর আগেই ছেড়ে দাও!",
            en: "Keep fast CPU-only locks on `std::sync::Mutex`, releasing the guard before any `.await`.",
          },
          lang: "rust",
          code: `use std::sync::{Arc, Mutex};
use tokio::time::{sleep, Duration};

async fn good(state: Arc<Mutex<u64>>) {
    let snapshot = {
        let mut g = state.lock().unwrap();
        *g += 1;
        *g
    }; // Guard dropped cleanly before .await!
    sleep(Duration::from_millis(20)).await;
    println!("snapshot = {snapshot}");
}`,
          output: `snapshot = 1`,
          breakdown: [
            {
              bn: "গার্ডটি `.await` পয়েন্টে অস্তিত্বেই নেই, তাই জেনারেটেড ফিউচারটি আবার সম্পূর্ণ `Send`!",
              en: "Dropping `g` before `.await` keeps the generated future `Send` and lock-free while sleeping.",
            },
            {
              bn: "`std::sync::Mutex` দ্রুত CPU-ওনলি কাজের জন্য `tokio::sync::Mutex`-এর চেয়ে কম ওভারহেডের।",
              en: "Tokio's own docs recommend `std::sync::Mutex` whenever the lock is never held across `.await`.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: `tokio::spawn` ও `tokio::join!` দিয়ে কনকারেন্ট টাস্ক",
            en: "Step 2: Concurrent Execution With `tokio::spawn` & `tokio::join!`",
          },
          explain: {
            bn: "দুটি ৫০ms-এর I/O কাজ পরপর `.await` করলে ১০০ms লাগে; কিন্তু `tokio::join!` দিয়ে চালালে মাত্র ৫০ms-এ শেষ হয়!",
            en: "Sequential awaits sum latencies; `tokio::join!` drives multiple futures concurrently in one pass.",
          },
          lang: "rust",
          code: `use tokio::time::{sleep, Duration, Instant};

async fn fetch(name: &str) -> &str {
    sleep(Duration::from_millis(50)).await;
    name
}

#[tokio::main]
async fn main() {
    let t0 = Instant::now();
    let (a, b) = tokio::join!(fetch("users"), fetch("orders"));
    println!("{a}, {b} in ~{}ms", t0.elapsed().as_millis());
}`,
          output: `users, orders in ~50ms`,
          breakdown: [
            {
              bn: "উভয় ফিউচার একই সময়ে স্লিপ টাইমার রেজিস্টার করে, তাই মোট সময় ~৫০ms (১০০ms নয়)।",
              en: "Both timers tick concurrently, cutting total latency roughly in half.",
            },
            {
              bn: "`join!` কখনোই কোনো ব্রাঞ্চকে ক্যানসেল করে না — দুটোই শেষ করে তবেই রিটার্ন করে।",
              en: "Unlike `select!`, `join!` waits for every branch to complete.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: `tokio::select!` ও টাইমআউট/ক্যানসেলেশন",
            en: "Step 3: Racing Work Against a Timeout With `tokio::select!`",
          },
          explain: {
            bn: "ধীর নেটওয়ার্ক রিকোয়েস্টকে অনির্দিষ্টকাল চলতে না দিয়ে `select!` দিয়ে টাইমআউট রেস করো।",
            en: "Use `select!` to bound slow operations cleanly—the losing future is cancelled automatically on drop.",
          },
          lang: "rust",
          code: `use tokio::time::{sleep, Duration};

async fn slow_io() -> &'static str {
    sleep(Duration::from_millis(200)).await;
    "ok"
}

#[tokio::main]
async fn main() {
    tokio::select! {
        res = slow_io() => println!("finished: {res}"),
        _ = sleep(Duration::from_millis(30)) => println!("timed out — slow_io dropped!"),
    }
}`,
          output: `timed out — slow_io dropped!`,
          breakdown: [
            {
              bn: "৩০ms হয়ে যেতেই `sleep` ব্রাঞ্চ জিতেছে এবং `slow_io()` মাঝপথেই ড্রপ হয়ে রিসোর্স মুক্ত করেছে।",
              en: "Once the 30ms branch completes, `slow_io()` is dropped immediately without needing manual abort flags.",
            },
            {
              bn: "বাস্তব কোডে টাইমআউটের জন্য রেডিমেড `tokio::time::timeout(dur, fut).await` ব্যবহার করা আরও পরিষ্কার।",
              en: "For pure deadlines, `tokio::time::timeout(dur, fut)` expresses the same pattern concisely.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: `ctrl_c` + `CancellationToken` + `TaskTracker`",
            en: "Step 4: Production Graceful Shutdown Wiring",
          },
          explain: {
            bn: "সার্ভার বন্ধের সিগন্যাল পেলেই সব ব্যাকগ্রাউন্ড ওয়ার্কারকে থামতে বলে তাদের শেষ হওয়া পর্যন্ত অপেক্ষা করো।",
            en: "Wire OS interrupt signals into `CancellationToken` and drain active tasks with `TaskTracker`.",
          },
          lang: "rust",
          code: `use tokio_util::sync::CancellationToken;
use tokio_util::task::TaskTracker;

async fn shutdown_signal(token: CancellationToken) {
    tokio::signal::ctrl_c().await.expect("ctrl_c handler");
    println!("SIGINT received — starting graceful drain");
    token.cancel();
}

async fn run_all(tracker: TaskTracker, token: CancellationToken) {
    let bg_token = token.clone();
    tracker.spawn(async move {
        bg_token.cancelled().await;
        println!("worker flushed pending state");
    });
    shutdown_signal(token).await;
    tracker.close();
    tracker.wait().await;
}`,
          output: `SIGINT received — starting graceful drain
worker flushed pending state`,
          breakdown: [
            {
              bn: "`tracker.close()` না কল করলে `tracker.wait().await` অনন্তকাল অপেক্ষা করবে!",
              en: "Always call `tracker.close()` before `tracker.wait().await` or waiting hangs indefinitely.",
            },
            {
              bn: "এতে অর্ধেক লেখা ডাটাবেস ট্রানজেকশন বা ড্রপড HTTP রিকোয়েস্টের ঝুঁকি কমে যায়।",
              en: "Every in-flight task gets a deterministic chance to commit or flush before the process exits.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "Async Rust ও Tokio-এর ৪টি বিভ্রান্তিকর বিষয়",
          en: "4 Async Rust & Tokio Gotchas",
        },
        items: [
          {
            symbol: "async fn -> impl Future",
            context: { bn: "রিটার্ন টাইপ ইনটুইশন", en: "Return type desugaring" },
            meaning: {
              bn: "`async fn foo() -> u32` আসলে একটি আনপোলড `impl Future<Output = u32>` রিটার্ন করে।",
              en: "Every `async fn` returns an unpolled `impl Future<Output = T>`, never executing eagerly.",
            },
          },
          {
            symbol: "Pin<&mut Self>",
            context: { bn: "`Future::poll` সিগনেচার", en: "Custom `Future` implementations" },
            meaning: {
              bn: "স্টেট মেশিনের ভেতরে লোকাল ভ্যারিয়েবলের রেফারেন্স থাকলে পোল শুরুর পর তা সরানো UB হতো — `Pin` সেটি আটকায়।",
              en: "Prevents moving self-referential futures in memory after the first poll.",
            },
          },
          {
            symbol: "oneshot::send (no .await)",
            context: { bn: "অ্যাক্টর রিপ্লাই প্যাটার্ন", en: "Replying over `oneshot`" },
            meaning: {
              bn: "`oneshot::Sender::send` সিঙ্ক্রোনাস — `.await` লিখলে কম্পাইল এরর হবে।",
              en: "`send()` completes synchronously without `.await`; only the `Receiver` is awaited.",
            },
          },
          {
            symbol: "spawn_blocking",
            context: { bn: "CPU-বাউন্ড বা `std::fs` কাজ", en: "Blocking calls inside Tokio" },
            meaning: {
              bn: "আলাদা ব্লকিং থ্রেড-পুলে কাজটি পাঠিয়ে Tokio-এর async ইভেন্ট লুপ মুক্ত রাখে।",
              en: "Moves heavy CPU or sync I/O off the async workers onto Tokio's dedicated blocking pool.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "mpsc::channel::<Cmd>(32)",
          type: "(Sender<Cmd>, Receiver<Cmd>)",
          value: "Bounded capacity = 32",
          explanation: {
            bn: "বাউন্ডেড চ্যানেল: বাফার পূর্ণ হলে `tx.send().await` ব্যাকপ্রেশার প্রয়োগ করে অপেক্ষা করে।",
            en: "Applies async backpressure when 32 messages are already waiting in the queue.",
          },
        },
        {
          expr: "oneshot::channel::<u64>()",
          type: "(Sender<u64>, Receiver<u64>)",
          value: "Single request/reply pair",
          explanation: {
            bn: "অ্যাক্টরকে কমান্ড পাঠিয়ে উত্তর নেওয়ার আদর্শ হালকা প্যাটার্ন।",
            en: "Lightweight single-value reply channel ideal for async request/response actors.",
          },
        },
        {
          expr: "tokio::spawn(fut)",
          type: "JoinHandle<T>",
          value: "Requires Future + Send + 'static",
          explanation: {
            bn: "নতুন কনকারেন্ট টাস্ক রানটাইমে সাবমিট করে যাতে অন্য কাজ চলার সময়ই এটি এগোয়।",
            en: "Schedules a top-level concurrent task on Tokio's multi-threaded work-stealing runtime.",
          },
        },
        {
          expr: "token.cancelled().await",
          type: "()",
          value: "Resolves once token.cancel() runs",
          explanation: {
            bn: "সকল ওয়ার্কার টাস্কের `select!` লুপে শাটডাউন ট্রিগার হিসেবে ব্যবহৃত হয়।",
            en: "Cancellation-safe wakeup signal fired simultaneously across every cloned token.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "Tokio প্রোডাকশন কোডে ৩টি ক্লাসিক ট্র্যাপ",
        en: "3 Classic Tokio Production Traps",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: Async ফাংশনের ভেতরে `std::thread::sleep` ডেকে ওয়ার্কার থ্রেড ব্লক করা",
            en: "Trap 1: Blocking the Executor With `std::thread::sleep`",
          },
          severity: "perf",
          lang: "rust",
          incorrectCode: `async fn handler() {
    std::thread::sleep(std::time::Duration::from_secs(2)); // Stalls whole worker thread!
}`,
          errorOutput: `// Compiles silently, but throughput collapses and sibling requests spike to 2s+ tail latency`,
          correctCode: `async fn handler() {
    tokio::time::sleep(std::time::Duration::from_secs(2)).await; // Yields cooperatively
}`,
          explanation: {
            bn: "কখনোই async ফাংশনে `std::thread::sleep` বা দীর্ঘ CPU লুপ চালাবে না — `tokio::time::sleep().await` বা `spawn_blocking` ব্যবহার করো।",
            en: "Always use `tokio::time::sleep` for async delays, or offload sync blocking work to `tokio::task::spawn_blocking`.",
          },
        },
        {
          title: {
            bn: "Trap 2: `tokio::select!`-এ ক্যানসেলেশন-আনসেফ বাফারড রিড হারানো",
            en: "Trap 2: Dropping Partial State Inside `tokio::select!`",
          },
          severity: "crash",
          lang: "rust",
          incorrectCode: `// If tick fires mid-read_exact, partially read bytes in buf may be lost!
tokio::select! {
    _ = stream.read_exact(&mut buf) => handle(&buf),
    _ = interval.tick() => send_heartbeat(),
}`,
          errorOutput: `// Silent protocol corruption when heartbeat tick cancels a half-finished frame read`,
          correctCode: `// Use a framed codec or store the reader outside / pin the in-flight future cleanly:
// tokio::pin! the read future, or check Tokio's cancellation-safety docs per method.`,
          explanation: {
            bn: "`read_exact` ড্রপ হলে প্রোটোকল ফ্রেম ভেঙে যেতে পারে। `mpsc::Receiver::recv` ক্যানসেলেশন-সেফ, কিন্তু সব মেথড নয় — সবসময় Tokio ডক্স চেক করো!",
            en: "`mpsc::Receiver::recv` is cancellation-safe; `AsyncReadExt::read_exact` is not. Read Tokio's cancellation-safety notes before putting I/O inside `select!` loops.",
          },
        },
        {
          title: {
            bn: "Trap 3: `TaskTracker::close()` ভুলে গিয়ে শাটডাউনে হ্যাং হওয়া",
            en: "Trap 3: Forgetting `tracker.close()` Before `tracker.wait().await`",
          },
          severity: "crash",
          lang: "rust",
          incorrectCode: `tracker.wait().await; // Hangs forever because tracker is still open!`,
          errorOutput: `// Process hangs indefinitely on SIGINT until Kubernetes forces SIGKILL after 30s`,
          correctCode: `tracker.close();
tracker.wait().await;`,
          explanation: {
            bn: "`close()` ছাড়া `TaskTracker` মনে করে ভবিষ্যতে আরও নতুন টাস্ক স্পন হতে পারে, তাই `wait()` কখনো শেষ হয় না।",
            en: "`TaskTracker::wait` only resolves when the tracker is both closed and empty.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "প্রোডাকশন ইনসাইট: `#[tokio::main]` vs `current_thread` এবং `tokio-console`",
          en: "Production Insight: Runtime Flavors & Diagnosing Stalls With `tokio-console`",
        },
        intro: {
          bn: "সব সার্ভিসের জন্য একই থ্রেড-পুল সেটিংস সেরা নয়, আর অ্যাসিঙ্ক ল্যাটেন্সি স্পাইক ধরতে সাধারণ ডিগার কাজ করে না।",
          en: "Pick the right runtime flavor and instrument async tasks directly when chasing tail-latency spikes.",
        },
        blocks: [
          {
            title: { bn: "অ্যাক্টর আর্কিটেকচার কেন প্রোডাকশনে জনপ্রিয়?", en: "Why `mpsc` + `oneshot` Actors Scale Cleanly" },
            body: {
              bn: "একটি স্ট্যাটাস বা কানেকশন ম্যানেজারকে নিজস্ব টাস্কে বন্দি করে `mpsc` কমান্ড চ্যানেল দিলে লক কনটেনশন, `Mutex` পয়জনিং এবং `.await`-এর ওপারে `!Send` গার্ডের ঝামেলা — সব একসাথে দূর হয়!",
              en: "Encapsulating stateful resources inside a dedicated actor task eliminates lock contention, deadlock risks, and `!Send` guard errors across `.await` points.",
            },
          },
        ],
        checklist: [
          { bn: "কখনোই `std::sync::MutexGuard` `.await`-এর ওপারে ধরে রেখো না।", en: "Never hold a `std::sync::MutexGuard` across an `.await` boundary." },
          { bn: "ব্লকিং ফাইল/CPU কাজ `tokio::task::spawn_blocking`-এ পাঠাও।", en: "Move blocking syscalls and heavy CPU loops to `spawn_blocking`." },
          { bn: "`tokio::select!` লুপের প্রতিটি ব্রাঞ্চের cancellation safety যাচাই করো।", en: "Audit cancellation safety for every branch inside a `tokio::select!` loop." },
          { bn: "প্রোডাকশন সার্ভারে `ctrl_c` + `CancellationToken` + `TaskTracker` (`close()` সহ) রাখো।", en: "Wire `ctrl_c`, `CancellationToken`, and closed `TaskTracker` for zero-drop restarts." },
        ],
      },
      practicePrompt: {
        title: {
          bn: "প্র্যাকটিস: `mpsc` + `oneshot` Key-Value অ্যাক্টর বানাও",
          en: "Practice: Build an Async In-Memory KV Actor",
        },
        prompt: {
          bn: "`HashMap<String, String>` মালিকানা ধরে রাখা একটি Tokio অ্যাক্টর লেখো যা `Set { key, val }` ও `Get { key, reply: oneshot::Sender<Option<String>> }` কমান্ড সামলায়!",
          en: "Implement a Tokio actor owning a `HashMap<String, String>` that processes `Set { key, val }` and `Get { key, reply: oneshot::Sender<Option<String>> }` commands over a bounded `mpsc::channel(32)`.",
        },
        hint: {
          bn: "`let _ = reply.send(map.get(&key).cloned());` — মনে রেখো `oneshot::send`-এ কোনো `.await` নেই!",
          en: "Use `let _ = reply.send(map.get(&key).cloned());` with no `.await` on `reply.send`.",
        },
        lang: "rust",
        sampleSolution: `use std::collections::HashMap;
use tokio::sync::{mpsc, oneshot};

enum KvCmd {
    Set { key: String, val: String },
    Get { key: String, reply: oneshot::Sender<Option<String>> },
}

async fn kv_actor(mut rx: mpsc::Receiver<KvCmd>) {
    let mut store = HashMap::new();
    while let Some(cmd) = rx.recv().await {
        match cmd {
            KvCmd::Set { key, val } => {
                store.insert(key, val);
            }
            KvCmd::Get { key, reply } => {
                let _ = reply.send(store.get(&key).cloned());
            }
        }
    }
}

#[tokio::main]
async fn main() {
    let (tx, rx) = mpsc::channel(32);
    let actor = tokio::spawn(kv_actor(rx));

    tx.send(KvCmd::Set { key: "lang".into(), val: "rust".into() }).await.unwrap();
    let (r_tx, r_rx) = oneshot::channel();
    tx.send(KvCmd::Get { key: "lang".into(), reply: r_tx }).await.unwrap();
    println!("lang = {:?}", r_rx.await.unwrap());

    drop(tx);
    actor.await.unwrap();
}`,
      },
      nextBridge: {
        text: {
          bn: "Tokio রানটাইম এখন তোমার হাতে! পরের লেসনে এই অ্যাসিঙ্ক ফাউন্ডেশনের ওপর দাঁড়িয়ে **Axum `0.8`**, **SQLx (`query!`)**, এবং **`tracing::instrument`** দিয়ে তৈরি করো প্রোডাকশন-গ্রেড হাই-স্পিড ওয়েব API!",
          en: "Now that you command Tokio, stack **Axum `0.8`**, compile-time-checked **`sqlx::query!`**, and **`tracing::instrument`** on top to build production Rust web APIs.",
        },
        nextSlug: "rust-web-axum-sqlx",
        nextTitle: {
          bn: "Axum `0.8`, SQLx ও Tracing: টাইপ-সেফ হাই-স্পিড ওয়েব API",
          en: "Axum `0.8`, SQLx & Tracing: Type-Safe Web APIs",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 70: Axum 0.8, SQLx & Tracing — Type-Safe Web APIs
  // =========================================================================
  {
    slug: "rust-web-axum-sqlx",
    stageId: 1,
    order: 70,
    rustCurriculumTier: 3,
    codeMode: "rust-only",
    title: {
      bn: "Axum `0.8`, SQLx ও Tracing: টাইপ-সেফ REST API ও কম্পাইল-টাইম SQL যাচাই",
      en: "Axum `0.8`, SQLx & Tracing: Type-Safe REST APIs & Compile-Time SQL",
    },
    shortTitle: {
      bn: "Axum 0.8, SQLx & Tracing",
      en: "Axum 0.8, SQLx & Tracing",
    },
    summary: {
      bn: "আধুনিক Axum `0.8`-এর **`/{id}`** ও **`/{*path}`** রাউটিং সিনট্যাক্স, `Router`/`State`/`Path`/`Json`/`FromRef`/`IntoResponse` এক্সট্রাক্টর, `axum::serve`, `serde` ভ্যালিডেশন, কম্পাইল-টাইমে SQL যাচাইকারী **`sqlx::query!`** এবং **`#[tracing::instrument]`** অবজারভেবিলিটি শেখো।",
      en: "Build type-safe async HTTP services with Axum `0.8` **`/{id}`** / **`/{*path}`** routes, `Router`/`State`/`Path`/`Json`/`FromRef`/`IntoResponse`, `axum::serve`, `serde` validation, compile-time-checked **`sqlx::query!`**, and structured observability via **`#[tracing::instrument]`**.",
    },
    readMinutes: 22,
    difficulty: "Advanced",
    prerequisites: ["rust-async-tokio", "btree-vs-lsm-wal"],
    whyItMatters: {
      bn: "প্রোডাকশন ব্যাকএন্ডে সবচেয়ে বড় দুটি বাগ হলো: (১) ভুল URL প্যারাম বা JSON শেপ যা রানটাইমে `500` দেয়, আর (২) ভুল SQL কলামের নাম যা ডিপ্লয় করার পর ক্র্যাশ করে! Axum **`0.8`** + `serde` তোমার HTTP এক্সট্রাক্টর টাইপ-সেফ করে, **`sqlx::query!`** কম্পাইল-টাইমেই লাইভ Postgres স্কিমার সাথে SQL যাচাই করে, আর **`tracing`** প্রতিটি অ্যাসিঙ্ক রিকোয়েস্টের স্ট্রাকচার্ড স্প্যান রেকর্ড করে!",
      en: "Two silent backend killers are malformed request parsing and broken SQL column names discovered only in production. Axum `0.8` + `serde` type-check HTTP extraction, `sqlx::query!` validates SQL against your real database schema at compile time, and `tracing` tracks structured async spans across `.await` points.",
    },
    mentalModel: {
      heading: {
        bn: "Handler = সাধারণ `async fn` যার প্রতিটি প্যারামিটার একটি টাইপ-সেফ Extractor এবং রিটার্ন টাইপ `IntoResponse`",
        en: "Handlers Are Plain `async fn`s Whose Parameters Are Extractors and Whose Return Implements `IntoResponse`",
      },
      paragraphs: [
        {
          bn: "**Axum `0.8`**-এ রাউট প্যারামিটারে অবশ্যই **`/{id}`** এবং ওয়াইল্ডকার্ডে **`/{*path}`** ব্যবহার করতে হবে (পুরোনো `0.7`-এর `/:id` বা `/*rest` আর কাজ করে না — রানটাইমে প্যানিক করবে!)। রাউটারে **`.with_state(state)`** দিয়ে `Arc`-ভিত্তিক শেয়ার্ড `AppState` (যেমন `PgPool`) জুড়ে দেওয়া হয়, আর সাব-স্টেট ভাগ করতে **`#[derive(FromRef)]`** ব্যবহার করলে হ্যান্ডলার শুধু তার প্রয়োজনীয় ফিল্ডটিই `State<PgPool>` হিসেবে নিতে পারে!",
          en: "In **Axum `0.8`**, route parameters MUST use **`/{id}`** and wildcards **`/{*path}`** (legacy `/:id` and `/*rest` syntax from 0.7 is rejected!). Attach shared `AppState` via **`.with_state(state)`**, and derive **`FromRef`** so handlers can extract focused sub-states like `State<PgPool>` cleanly.",
        },
        {
          bn: "এক্সট্রাক্টরের ক্রম (order) খুব গুরুত্বপূর্ণ: `Path<Uuid>`, `State<AppState>` এবং হেডার-ভিত্তিক এক্সট্রাক্টর **বডি কনজিউম করে না**, কিন্তু **`Json<T>`** রিকোয়েস্ট বডি কনজিউম করে — তাই `Json<T>` সবসময় হ্যান্ডলারের **শেষ প্যারামিটার** হিসেবে রাখতে হবে! আর কাস্টম `AppError` টাইপে **`IntoResponse`** ইমপ্লিমেন্ট করলে প্রতিটি হ্যান্ডলারে পরিষ্কার `?` অপারেটর দিয়ে `Result<Json<Res>, AppError>` রিটার্ন করা যায়।",
          en: "Extractor ordering matters: `State<T>` and `Path<T>` inspect request parts without consuming the body, whereas **`Json<T>`** consumes the body stream and MUST appear **last** in the handler signature! Implementing **`IntoResponse`** on a unified `AppError` enum lets handlers return `Result<Json<T>, AppError>` with ergonomic `?` propagation.",
        },
        {
          bn: "ডাটাবেস লেয়ারে **`sqlx::query!`** ম্যাক্রো কম্পাইল-টাইমে `DATABASE_URL` (বা অফলাইন `.sqlx/` ক্যাশ) দেখে তোমার SQL সিনট্যাক্স, প্যারামিটার টাইপ ও রিটার্ন কলামের nullability যাচাই করে! আর **`#[tracing::instrument(skip(pool))]`** প্রতিটি হ্যান্ডলার কলের জন্য একটি স্ট্রাকচার্ড স্প্যান খোলে যা অ্যাসিঙ্ক `.await`-এর ওপারেও `request_id` ও `user_id` বজায় রাখে — সাধারণ `println!` বা `log`-এর চেয়ে অনেক শক্তিশালী।",
          en: "**`sqlx::query!`** verifies SQL syntax, bind parameter types, and column nullability at compile time (against live `DATABASE_URL` or checked-in `.sqlx/` metadata), preventing runtime column mismatches. Wrapping handlers in **`#[tracing::instrument(skip(pool))]`** produces structured spans that survive task suspension across `.await` points.",
        },
      ],
      analogy: {
        bn: "একটি এয়ারপোর্ট সিকিউরিটি চেকপয়েন্ট ভাবো: `Router` হলো সঠিক গেট (`/{id}`), **`Path`/`State`/`Json` এক্সট্রাক্টর** হলো স্ক্যানার যা হ্যান্ডলারে ঢোকার আগেই ভুল JSON বা অবৈধ UUID হলেই `400`/`422` দিয়ে আটকে দেয়, **`sqlx::query!`** হলো প্রি-ফ্লাইট চেকলিস্ট যা টেক-অফের (বিল্ডের) আগেই ভুল SQL ধরে ফেলে, আর **`tracing`** হলো ব্ল্যাক-বক্স ফ্লাইট রেকর্ডার!",
        en: "Picture an airport checkpoint: `Router` steers traffic to `/{id}`, extractors (`Path`/`State`/`Json`) reject malformed inputs before your handler runs, `sqlx::query!` verifies every query before takeoff (at compile time), and `tracing` acts as the structured flight recorder.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: Axum `0.8`-এ `Router::new().route(\"/users/:id\", get(get_user))` লিখলে কী ঘটবে?",
        en: "Predict first: in Axum `0.8`, what happens if you register `Router::new().route(\"/users/:id\", get(get_user))`?",
      },
      answer: {
        bn: "এটি রানটাইমে **প্যানিক** করবে (`Path segments must not start with ':'`)! Axum **`0.8`**-এ `matchit` আপডেটের ফলে পাথ প্যারামিটার অবশ্যই **`/users/{id}`** এবং ওয়াইল্ডকার্ড **`/{*path}`** সিনট্যাক্সে লিখতে হয়!",
        en: "It **panics at runtime**! Axum **`0.8`** switched route parameter syntax to **`/users/{id}`** and wildcards to **`/{*path}`** (replacing legacy `/:id` and `/*rest`).",
      },
    },
    visualizerId: "dotnet-pipeline",
    visualizerIntro: {
      bn: "রিকোয়েস্ট পাইপলাইন ভিজ্যুয়ালাইজারে দেখো কীভাবে একটি HTTP রিকোয়েস্ট মিডলওয়্যার/ট্রেসিং লেয়ার (`tower`/`tracing`) পার হয়ে এক্সট্রাক্টর -> হ্যান্ডলার -> `IntoResponse` দিয়ে JSON রেসপন্সে রূপান্তরিত হয় — Axum ঠিক এই Tower সার্ভিস পাইপলাইনের ওপরেই নির্মিত।",
      en: "Picture an incoming HTTP request flowing through tracing/middleware layers, type-safe extractors, your async handler, and `IntoResponse`—Axum builds directly on this composable `tower::Service` pipeline.",
    },
    codeExample: {
      title: {
        bn: "Axum `0.8` + `FromRef` + `sqlx::query!` + `tracing::instrument`",
        en: "Axum `0.8` + `FromRef` + `sqlx::query!` + `tracing::instrument`",
      },
      description: {
        bn: "আধুনিক Axum `0.8` সার্ভার: `/{id}` রাউটিং, `FromRef` সাব-স্টেট, `Path`/`State`/`Json` এক্সট্রাক্টর অর্ডার, `IntoResponse` এরর টাইপ, `sqlx::query!`, `#[tracing::instrument]`, এবং `axum::serve`।",
        en: "A clean production-style Axum `0.8` service showing `/{id}` and `/{*path}` routing, `FromRef`, proper extractor order, `IntoResponse` error mapping, `sqlx::query!`, `#[tracing::instrument]`, and `axum::serve`.",
      },
      c: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
// C requires manual HTTP parsing and raw libpq binding without compile-time SQL checks.
#include <stdio.h>
int main(void) {
    printf("Open the Rust tab for the full Axum 0.8 + SQLx example.\\n");
    return 0;
}`,
        note: {
          bn: "এই লেসনটি Rust-কেন্দ্রিক (`rust-only` মোডে C ট্যাব লুকানো থাকে)।",
          en: "This lesson is Rust-focused (hidden under `rust-only` mode).",
        },
        runCmd: "gcc note.c -o note && ./note",
      },
      rust: {
        code: `// Cargo.toml:
// axum = { version = "0.8.9", features = ["macros"] }
// serde = { version = "1", features = ["derive"] }
// sqlx = { version = "0.9", features = ["runtime-tokio", "postgres", "uuid"] }
// tokio = { version = "1", features = ["full"] }
// tracing = "0.1"
// tracing-subscriber = "0.3"
// uuid = { version = "1", features = ["serde", "v4"] }

use axum::{
    extract::{FromRef, Path, State},
    http::StatusCode,
    response::{IntoResponse, Response},
    routing::{get, post},
    Json, Router,
};
use serde::{Deserialize, Serialize};
use sqlx::PgPool;
use uuid::Uuid;

#[derive(Clone, FromRef)]
struct AppState {
    pool: PgPool,
    service_name: &'static str,
}

#[derive(Deserialize)]
struct CreateUserReq {
    email: String,
}

#[derive(Serialize)]
struct UserResp {
    id: Uuid,
    email: String,
}

enum AppError {
    NotFound,
    InvalidInput(&'static str),
    Db(sqlx::Error),
}

impl From<sqlx::Error> for AppError {
    fn from(err: sqlx::Error) -> Self {
        Self::Db(err)
    }
}

impl IntoResponse for AppError {
    fn into_response(self) -> Response {
        match self {
            Self::NotFound => (StatusCode::NOT_FOUND, "user not found").into_response(),
            Self::InvalidInput(msg) => (StatusCode::BAD_REQUEST, msg).into_response(),
            Self::Db(err) => {
                tracing::error!(error = ?err, "database query failed");
                (StatusCode::INTERNAL_SERVER_ERROR, "internal error").into_response()
            }
        }
    }
}

#[tracing::instrument(name = "users.get", skip(pool))]
async fn get_user(
    State(pool): State<PgPool>,
    Path(id): Path<Uuid>,
) -> Result<Json<UserResp>, AppError> {
    let row = sqlx::query!("SELECT id, email FROM users WHERE id = $1", id)
        .fetch_optional(&pool)
        .await?
        .ok_or(AppError::NotFound)?;

    Ok(Json(UserResp { id: row.id, email: row.email }))
}

#[tracing::instrument(name = "users.create", skip(pool, payload), fields(email = %payload.email))]
async fn create_user(
    State(pool): State<PgPool>,
    Json(payload): Json<CreateUserReq>, // Body-consuming extractor MUST be last!
) -> Result<(StatusCode, Json<UserResp>), AppError> {
    if !payload.email.contains('@') {
        return Err(AppError::InvalidInput("email must contain @"));
    }
    let id = Uuid::new_v4();
    sqlx::query!("INSERT INTO users (id, email) VALUES ($1, $2)", id, payload.email)
        .execute(&pool)
        .await?;

    Ok((StatusCode::CREATED, Json(UserResp { id, email: payload.email })))
}

async fn catch_asset(Path(path): Path<String>) -> String {
    format!("asset path: {path}")
}

#[tokio::main]
async fn main() {
    tracing_subscriber::fmt::init();
    let database_url = std::env::var("DATABASE_URL").expect("DATABASE_URL missing");
    let pool = PgPool::connect(&database_url).await.expect("db connect failed");
    let state = AppState { pool, service_name: "users-api" };

    // Axum 0.8 route params MUST use /{id} and /{*path}!
    let app = Router::new()
        .route("/users", post(create_user))
        .route("/users/{id}", get(get_user))
        .route("/assets/{*path}", get(catch_asset))
        .with_state(state);

    let listener = tokio::net::TcpListener::bind("0.0.0.0:3000").await.unwrap();
    tracing::info!("listening on 0.0.0.0:3000");
    axum::serve(listener, app).await.unwrap();
}`,
        note: {
          bn: "লক্ষ্য করো: `FromRef` থাকায় `AppState` দিয়ে রাউটার তৈরি করেও হ্যান্ডলারে সরাসরি `State<PgPool>` নেওয়া যাচ্ছে, `/{id}` ও `/{*path}` Axum `0.8` সিনট্যাক্সে লেখা, এবং `sqlx::query!` কম্পাইল-টাইমে SQL যাচাই করে!",
          en: "Notice `FromRef` lets handlers extract just `State<PgPool>` from `AppState`, routes follow Axum `0.8` `/{id}` and `/{*path}` syntax, and `sqlx::query!` validates every SQL column at compile time.",
        },
        runCmd: "cargo run",
      },
      csharp: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
// C# uses ASP.NET Core Minimal APIs + EF Core/Dapper + OpenTelemetry.
Console.WriteLine("Open the Rust tab for the full Axum 0.8 + SQLx example.");`,
        note: {
          bn: "এই লেসনটি Rust-কেন্দ্রিক (`rust-only` মোডে C# ট্যাব লুকানো থাকে)।",
          en: "This lesson is Rust-focused (hidden under `rust-only` mode).",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "Axum `0.8` রাউট: `/{id}` ও `/{*path}`", en: "Axum `0.8` routes use `/{id}` and `/{*path}`" },
        detail: {
          bn: "পুরোনো `/:id` বা `/*rest` দিলে Axum `0.8` রানটাইমে প্যানিক করে — সবসময় `{}` ব্র্রেস সিনট্যাক্স ব্যবহার করো।",
          en: "Legacy `/:id` and `/*rest` panic in Axum `0.8`; always write `{id}` and `{*path}`.",
        },
      },
      {
        title: { bn: "এক্সট্রাক্টর অর্ডার ও `FromRef`", en: "Extractor ordering and `FromRef`" },
        detail: {
          bn: "`Json<T>` রিকোয়েস্ট বডি কনজিউম করে, তাই এটি সবসময় হ্যান্ডলারের শেষ প্যারামিটার হবে; সাব-স্টেটের জন্য `#[derive(FromRef)]` নাও।",
          en: "Place body-consuming extractors like `Json<T>` last, and use `FromRef` to keep handler signatures minimal.",
        },
      },
      {
        title: { bn: "`sqlx::query!` দিয়ে কম্পাইল-টাইম SQL নিরাপত্তা", en: "`sqlx::query!` catches SQL bugs at compile time" },
        detail: {
          bn: "ভুল কলাম, ভুল বাইন্ড টাইপ বা সম্ভাব্য `NULL` কলাম প্রোডাকশনে যাওয়ার আগেই কম্পাইল এররে ধরা পড়ে (CI-এর জন্য `.sqlx/` অফলাইন মোড)।",
          en: "Column typos, type mismatches, and nullable columns fail `cargo check` instead of crashing at runtime.",
        },
      },
      {
        title: { bn: "`#[tracing::instrument]` দিয়ে Async অবজারভেবিলিটি", en: "Structured async tracing via `#[tracing::instrument]`" },
        detail: {
          bn: "অবশ্যই `skip(pool, secret)` দাও যাতে বড় অবজেক্ট বা পাসওয়ার্ড কখনো স্প্যান লগে প্রিন্ট না হয়!",
          en: "Always `skip(...)` pools, large payloads, and secrets so they are never serialized into trace logs.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "ডাটাবেস কুয়েরি যাচাই", en: "SQL Query Verification" },
        c: { bn: "র-স্ট্রিং `libpq` — শুধু রানটাইমেই ভুল ধরা পড়ে", en: "Raw strings via `libpq`; typos surface only at runtime" },
        rust: { bn: "`sqlx::query!` কম্পাইল-টাইমেই লাইভ Postgres বা `.sqlx/` মেটাডেটা দেখে যাচাই করে", en: "`sqlx::query!` validates SQL types & columns at compile time without ORM magic" },
        csharp: { bn: "EF Core LINQ টাইপ-সেফ, কিন্তু Dapper কাঁচা SQL রানটাইমেই যাচাই হয়", en: "EF Core LINQ is type-safe; raw Dapper SQL is validated at runtime" },
      },
      {
        label: { bn: "HTTP এরর ম্যাপিং", en: "HTTP Error Handling" },
        c: { bn: "ম্যানুয়াল রিটার্ন কোড চেক প্রতি ফাংশনে", en: "Manual status-code plumbing in every function" },
        rust: { bn: "`Result<T, AppError>` + `IntoResponse` + `?` অপারেটর", en: "Unified `AppError: IntoResponse` with clean `?` propagation" },
        csharp: { bn: "মিডলওয়্যার এক্সেপশন হ্যান্ডলার বা `Results.Problem(...)`", en: "Exception-handling middleware or `Results.Problem(...)`" },
      },
      {
        label: { bn: "সার্ভার ও মিডলওয়্যার", en: "Middleware Ecosystem" },
        c: { bn: "নিজস্ব কোডে হেডার/কম্প্রেশন বানাতে হয়", en: "Custom boilerplate for logging, timeouts, and CORS" },
        rust: { bn: "স্ট্যান্ডার্ড `tower::Service` ইকোসিস্টেম (`tower-http` ট্রেসিং/CORS/কম্প্রেশন)", en: "Native `tower::Service` composition with `tower-http`" },
        csharp: { bn: "ASP.NET Core বিল্ট-ইন মিডলওয়্যার পাইপলাইন", en: "Mature built-in ASP.NET Core middleware pipeline" },
      },
    ],
    quiz: [
      {
        id: "rs-t3-l4-q1",
        question: {
          bn: "Axum **`0.8`**-এ একটি ক্যাচ-অল ওয়াইল্ডকার্ড ও একটি আইডি প্যারামিটার রাউট লেখার সঠিক সিনট্যাক্স কোনটি?",
          en: "Which route syntax is valid in **Axum `0.8`** for a dynamic ID parameter and a catch-all wildcard?",
        },
        options: [
          { bn: "`/users/:id` এবং `/assets/*path`", en: "`/users/:id` and `/assets/*path`" },
          { bn: "`/users/{id}` এবং `/assets/{*path}`", en: "`/users/{id}` and `/assets/{*path}`" },
          { bn: "`/users/<id>` এবং `/assets/<path...>`", en: "`/users/<id>` and `/assets/<path...>`" },
          { bn: "`/users/$id` এবং `/assets/**`", en: "`/users/$id` and `/assets/**`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Axum `0.8`-এ অবশ্যই কার্লি ব্রেস `{id}` ও `{*path}` ব্যবহার করতে হয় — পুরোনো `/:id` এবং `/*rest` দিলে রাউটার প্যানিক করে!",
          en: "Axum `0.8` requires `{id}` and `{*path}` brace syntax; legacy `0.7` `:id`/`*rest` paths panic during registration.",
        },
      },
      {
        id: "rs-t3-l4-q2",
        question: {
          bn: "একটি Axum হ্যান্ডলারে `async fn create(Json(body): Json<Req>, State(pool): State<PgPool>)` লিখলে কম্পাইল এরর আসে কেন?",
          en: "Why does `async fn create(Json(body): Json<Req>, State(pool): State<PgPool>)` fail to compile in Axum?",
        },
        options: [
          { bn: "কারণ `PgPool` `Clone` নয়", en: "Because `PgPool` does not implement `Clone`" },
          { bn: "কারণ `Json<Req>` রিকোয়েস্ট বডি কনজিউম করে (`FromRequest`), তাই এটি অবশ্যই **শেষ প্যারামিটার** হতে হবে — `State` (`FromRequestParts`) আগে বসবে", en: "Because `Json<Req>` consumes the request body (`FromRequest`) and MUST be the last parameter, after `FromRequestParts` extractors like `State`" },
          { bn: "Axum-এ একই হ্যান্ডলারে `State` ও `Json` একসাথে ব্যবহার করা যায় না", en: "Axum forbids combining `State` and `Json` in one handler" },
          { bn: "`create` ফাংশনটি `pub` হওয়া বাধ্যতামূলক", en: "Handlers must always be `pub`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "বডি-রিডিং এক্সট্রাক্টর (`Json`, `String`, `Bytes`) কেবল একবার এবং একদম শেষে থাকতে পারে; `State`, `Path`, `Query` ও হেডার আগে বসবে।",
          en: "Only the final extractor may consume the body (`FromRequest`). Place `State`, `Path`, `Query`, and header extractors first.",
        },
      },
      {
        id: "rs-t3-l4-q3",
        question: {
          bn: "`#[derive(Clone, FromRef)] struct AppState { pool: PgPool, key: SecretKey }` ব্যবহারের মূল সুবিধা কী?",
          en: "What architectural benefit does `#[derive(Clone, FromRef)]` provide on Axum's `AppState`?",
        },
        options: [
          { bn: "এটি অটোমেটিক ডাটাবেস মাইগ্রেশন চালায়", en: "It runs SQL migrations automatically on startup" },
          { bn: "হ্যান্ডলারগুলো পুরো `AppState` না নিয়ে কেবল তাদের প্রয়োজনীয় সাব-স্টেট (যেমন `State<PgPool>`) সরাসরি এক্সট্রাক্ট করতে পারে", en: "Handlers can extract narrow sub-states like `State<PgPool>` directly without coupling to the whole `AppState`" },
          { bn: "এটি `Send + Sync` শর্ত বাতিল করে", en: "It removes the `Send + Sync` bound on handlers" },
          { bn: "এটি প্রতিটি রিকোয়েস্টে নতুন DB কানেকশন পুল বানায়", en: "It clones a brand-new TCP connection pool per request" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`FromRef` দিয়ে ডি-কাপলড সাব-স্টেট পাওয়া যায়, ফলে টেস্টিং ও মডিউল রিইউজ অনেক সহজ হয়। (`PgPool::clone` সস্তা — ভেতরে `Arc` থাকে।)",
          en: "`FromRef` keeps handlers decoupled from unrelated app config; cloning `PgPool` only bumps an internal `Arc` count.",
        },
      },
      {
        id: "rs-t3-l4-q4",
        question: {
          bn: "`sqlx::query!` ম্যাক্রোর সবচেয়ে বড় শক্তি কোনটি?",
          en: "What is the headline safety guarantee of `sqlx::query!`?",
        },
        options: [
          { bn: "এটি সব SQL কোডকে NoSQL-এ রূপান্তর করে", en: "It automatically converts SQL into NoSQL queries" },
          { bn: "এটি কম্পাইল-টাইমেই আসল ডাটাবেস স্কিমা (বা `.sqlx/` অফলাইন ক্যাশ) দেখে SQL সিনট্যাক্স, প্যারামিটার ও রিটার্ন কলামের টাইপ যাচাই করে", en: "It verifies SQL syntax, bind types, and returned column types/nullability at compile time against the database or `.sqlx/` cache" },
          { bn: "এটি কোনো প্যারামিটার বাইন্ডিং ছাড়াই SQL ইনজেকশন বন্ধ করে", en: "It allows string interpolation without SQL injection risk" },
          { bn: "এটি শুধু SQLite-এ কাজ করে, Postgres-এ নয়", en: "It only supports SQLite, not PostgreSQL" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "প্যারামিটারাইজড `$1` বাইন্ডিং SQL ইনজেকশন আটকায়, আর কম্পাইল-টাইম স্কিমা চেক কলামের নাম ভুল বা নাল-টাইপ বাগ প্রোডাকশনে যাওয়ার আগেই ধরে ফেলে!",
          en: "Parameterized `$1` bindings stop SQL injection while compile-time checks eliminate schema drift and null-handling bugs.",
        },
      },
      {
        id: "rs-t3-l4-q5",
        question: {
          bn: "`#[tracing::instrument(skip(pool, password))]` অ্যাট্রিবিউটে `skip(...)` লেখা এত জরুরি কেন?",
          en: "Why is `skip(pool, password)` critical on `#[tracing::instrument(...)]`?",
        },
        options: [
          { bn: "`skip` না লিখলে ফাংশনটি অ্যাসিঙ্ক থাকে না", en: "Functions cease to be async without `skip`" },
          { bn: "`skip` দিলে পাসওয়ার্ড/সিক্রেট লগে ফাঁস হয় না এবং `Debug` ইমপ্লিমেন্ট না থাকা বা বড় অবজেক্ট (`pool`) লগিংয়ের ঝামেলা এড়ানো যায়", en: "`skip` prevents secrets like passwords from leaking into logs and avoids formatting large/noisy args like `pool`" },
          { bn: "`skip` দিলে SQLx কুয়েরি ২x দ্রুত চলে", en: "`skip` makes SQLx queries twice as fast" },
          { bn: "`skip` দিয়ে শুধু এরর কোড `500` লুকানো হয়", en: "`skip` suppresses HTTP 500 responses" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "ডিফল্টভাবে `#[tracing::instrument]` সব ফাংশন আর্গুমেন্ট `{:?}` দিয়ে স্প্যানে রেকর্ড করে — তাই সিক্রেট ও DB পুল অবশ্যই `skip(...)` করো!",
          en: "By default, `#[tracing::instrument]` records every argument via `Debug`; always `skip` credentials, PII, and heavy handles.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Axum 0.8 Documentation",
        author: "Tokio Contributors",
        section: { bn: "Router, /{id} path syntax, extractors, FromRef & axum::serve", en: "Router, /{id} path syntax, extractors, FromRef & axum::serve" },
        isFree: true,
        url: "https://docs.rs/axum/latest/axum/",
      },
      {
        title: "SQLx Documentation — Compile-Time Checked Queries",
        author: "Launchbadge & Contributors",
        section: { bn: "sqlx::query!, query_as! & offline mode (.sqlx/)", en: "sqlx::query!, query_as! & offline mode (.sqlx/)" },
        isFree: true,
        url: "https://docs.rs/sqlx/latest/sqlx/macro.query.html",
      },
      {
        title: "Zero To Production In Rust",
        author: "Luca Palmieri",
        section: { bn: "Structured telemetry with tracing & typed HTTP APIs", en: "Structured telemetry with tracing & typed HTTP APIs" },
        isFree: false,
        url: "https://www.zero2prod.com/",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "Axum `0.8`, SQLx ও Tracing-এর ৫টি মূল পরিভাষা",
          en: "5 Core Terms for Production Rust Web APIs",
        },
        intro: {
          bn: "এই ৫টি ধারণা বুঝে নিলেই যেকোনো আধুনিক Rust REST সার্ভিসের আর্কিটেকচার তোমার কাছে পরিষ্কার হবে।",
          en: "Once these five concepts click, every modern Axum + SQLx codebase reads cleanly.",
        },
        terms: [
          {
            term: "Extractor",
            meaning: {
              bn: "টাইপ (`Path<T>`, `State<T>`, `Json<T>`) যা HTTP রিকোয়েস্ট থেকে স্বয়ংক্রিয়ভাবে ভ্যালু পার্স করে হ্যান্ডলারে দেয় বা এরর হলে `400`/`422` ফেরত দেয়।",
              en: "Type implementing `FromRequestParts` or `FromRequest` to parse typed data out of an HTTP request automatically.",
            },
          },
          {
            term: "FromRef",
            meaning: {
              bn: "ট্রেইট যা বড় `AppState` থেকে ছোট সাব-স্টেট (যেমন `PgPool`) হ্যান্ডলারে সরাসরি এক্সট্রাক্ট করতে দেয়।",
              en: "Trait enabling narrow `State<SubState>` extraction from a broader shared `AppState`.",
            },
          },
          {
            term: "IntoResponse",
            meaning: {
              bn: "ট্রেইট যা যেকোনো কাস্টম রিটার্ন টাইপ বা `AppError`-কে HTTP স্ট্যাটাস কোড + হেডার + বডিতে রূপান্তর করে।",
              en: "Trait converting any domain value or `AppError` enum into a valid HTTP `Response`.",
            },
          },
          {
            term: "sqlx::query!",
            meaning: {
              bn: "কম্পাইল-টাইম ম্যাক্রো যা SQL সিনট্যাক্স, `$1` প্যারামিটার ও কলাম টাইপ ডাটাবেস স্কিমার বিপরীতে যাচাই করে।",
              en: "Compile-time macro checking SQL syntax, bind params, and result columns against your real schema.",
            },
          },
          {
            term: "tracing Span",
            meaning: {
              bn: "একটি কাজের শুরু থেকে শেষ পর্যন্ত স্ট্রাকচার্ড কনটেক্সট (যেমন `request_id`, `user_id`) যা `.await`-এর ওপারেও অক্ষত থাকে।",
              en: "Structured time-bounded context carrying fields like `request_id` cleanly across async `.await` points.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "ভুল পদ্ধতি: Axum `0.7`-এর `/:id` রাউট ও ভুল `Json` এক্সট্রাক্টর অর্ডার",
          en: "Anti-Pattern: Legacy `/:id` Syntax & Misordered `Json<T>` Extractor",
        },
        intro: {
          bn: "ইন্টারনেটের পুরোনো টিউটোরিয়াল কপি করলে Axum `0.8`-এ এই দুটি বাগ প্রায়ই দেখা যায়!",
          en: "Copying outdated Axum 0.6/0.7 snippets causes immediate compile or startup failures on Axum `0.8`.",
        },
        lang: "rust",
        code: `use axum::{extract::{Path, State}, routing::post, Json, Router};
use serde::Deserialize;

#[derive(Deserialize)]
struct Req { name: String }

// Wrong: Json consumes body, so it CANNOT precede Path!
async fn bad_handler(Json(req): Json<Req>, Path(id): Path<u64>) -> String {
    format!("{id}: {}", req.name)
}

fn bad_router() -> Router {
    // Wrong in Axum 0.8: must be "/items/{id}", NOT "/items/:id"!
    Router::new().route("/items/:id", post(bad_handler))
}`,
        output: `error[E0277]: the trait bound \`fn(Json<Req>, Path<u64>) -> ...: Handler<_, _>\` is not satisfied
  note: Json<Req> consumes the request body and must be the last argument
// AND at runtime on Axum 0.8:
// panicked: Path segments must not start with ':'. Use '{id}' instead.`,
        whyItFailed: [
          {
            bn: "`Json<Req>` বডি স্ট্রিম কনজিউম করে বলে এর পরে `Path<u64>` রাখা যায় না।",
            en: "Only the final handler argument may implement body-consuming `FromRequest`.",
          },
          {
            bn: "Axum `0.8`-এ `matchit` রাউটার নতুন `{id}` ও `{*path}` সিনট্যাক্স বাধ্যতামূলক করেছে।",
            en: "Axum `0.8` strictly requires `{id}` and `{*path}` instead of `:id` and `*rest`.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: Axum `0.8` মিনিমাল রাউটার ও `axum::serve`",
            en: "Step 1: Minimal Axum `0.8` Server With `axum::serve`",
          },
          explain: {
            bn: "সঠিক `/{id}` ও `/{*path}` পাথ দিয়ে রাউটার তৈরি করে `TcpListener` সহ `axum::serve` চালাও।",
            en: "Bind a Tokio `TcpListener` and pass it into `axum::serve` with Axum `0.8` brace route syntax.",
          },
          lang: "rust",
          code: `use axum::{extract::Path, routing::get, Router};

async fn user_by_id(Path(id): Path<u64>) -> String {
    format!("user #{id}")
}

async fn wildcard_file(Path(path): Path<String>) -> String {
    format!("file: {path}")
}

#[tokio::main]
async fn main() {
    let app = Router::new()
        .route("/users/{id}", get(user_by_id))
        .route("/files/{*path}", get(wildcard_file));
    let listener = tokio::net::TcpListener::bind("0.0.0.0:3000").await.unwrap();
    axum::serve(listener, app).await.unwrap();
}`,
          output: `GET /users/42         -> 200 OK "user #42"
GET /files/a/b/c.png  -> 200 OK "file: a/b/c.png"`,
          breakdown: [
            {
              bn: "`/users/{id}` একটি সিঙ্গেল সেগমেন্ট ধরে, আর `/files/{*path}` একাধিক নেস্টেড সেগমেন্ট (`a/b/c.png`) ধরে।",
              en: "`{id}` matches one segment; `{*path}` matches the remainder of the path.",
            },
            {
              bn: "পুরোনো `Server::bind` নয়, আধুনিক Axum `0.8`-এ `tokio::net::TcpListener` + `axum::serve` ব্যবহার হয়।",
              en: "Modern Axum serves directly over a Tokio `TcpListener` via `axum::serve(listener, app)`.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: `serde` JSON ভ্যালিডেশন ও সঠিক এক্সট্রাক্টর অর্ডার",
            en: "Step 2: `serde` JSON Parsing & Proper Extractor Order",
          },
          explain: {
            bn: "`Path` আগে ও `Json` শেষে রেখে টাইপড JSON রিকোয়েস্ট গ্রহণ ও রেসপন্স রিটার্ন করো।",
            en: "Always keep `Path`/`State` ahead of `Json<T>` and return explicit `(StatusCode, Json<Resp>)` tuples.",
          },
          lang: "rust",
          code: `use axum::{extract::Path, http::StatusCode, Json};
use serde::{Deserialize, Serialize};

#[derive(Deserialize)]
struct UpdateNote { text: String }

#[derive(Serialize)]
struct NoteOut { id: u64, chars: usize }

async fn update(
    Path(id): Path<u64>,
    Json(body): Json<UpdateNote>,
) -> (StatusCode, Json<NoteOut>) {
    (StatusCode::OK, Json(NoteOut { id, chars: body.text.chars().count() }))
}`,
          output: `PUT /notes/7 {"text":"hello"} -> 200 OK {"id":7,"chars":5}`,
          breakdown: [
            {
              bn: "ক্লায়েন্ট ভুল JSON টাইপ পাঠালে Axum নিজেই `422 Unprocessable Entity` ফেরত দেয়।",
              en: "Malformed JSON payloads are rejected automatically with `400`/`422` before entering `update`.",
            },
            {
              bn: "টুপল `(StatusCode, Json<T>)` সরাসরি `IntoResponse` ইমপ্লিমেন্ট করে।",
              en: "`(StatusCode, Json<T>)` implements `IntoResponse` out of the box.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: `sqlx::query!` দিয়ে কম্পাইল-টাইম যাচাইকৃত Postgres কুয়েরি",
            en: "Step 3: Compile-Time-Checked Postgres Reads With `sqlx::query!`",
          },
          explain: {
            bn: "প্যারামিটারাইজড `$1` দিয়ে SQL ইনজেকশন বন্ধ রাখো এবং অফলাইন CI বিল্ডে `cargo sqlx prepare` ব্যবহার করো।",
            en: "Bind parameters with `$1` for injection safety and capture offline schema metadata with `cargo sqlx prepare`.",
          },
          lang: "rust",
          code: `async fn fetch_email(pool: &sqlx::PgPool, id: uuid::Uuid) -> Result<Option<String>, sqlx::Error> {
    let row = sqlx::query!("SELECT email FROM users WHERE id = $1", id)
        .fetch_optional(pool)
        .await?;
    Ok(row.map(|r| r.email))
}`,
          output: `// Compiled against Postgres schema:
// r.email has verified static type String (NOT Option<String>)`,
          breakdown: [
            {
              bn: "যদি ডাটাবেসে `email` কলামটি `NULLABLE` হতো, তবে `r.email`-এর টাইপ স্বয়ংক্রিয়ভাবে `Option<String>` হতো!",
              en: "SQLx infers exact nullability from the real column definition, turning nullable columns into `Option<T>`.",
            },
            {
              bn: "Docker/CI-তে লাইভ DB ছাড়াই বিল্ড করতে `.sqlx/` ফোল্ডারটি রিপোতে কমিট রাখো (`SQLX_OFFLINE=true`)।",
              en: "Run `cargo sqlx prepare` and commit `.sqlx/` so Docker builds pass offline without touching a live database.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: `#[tracing::instrument]` দিয়ে স্ট্রাকচার্ড স্প্যান",
            en: "Step 4: Structured Observability via `#[tracing::instrument]`",
          },
          explain: {
            bn: "অ্যাসিঙ্ক রিকোয়েস্টের পুরো লাইফসাইকেলে `request_id` ও ডোমেইন ফিল্ড যুক্ত করো — সংবেদনশীল ফিল্ড বাদ দিয়ে।",
            en: "Attach structured fields to async spans while explicitly skipping DB pools and secrets.",
          },
          lang: "rust",
          code: `#[tracing::instrument(name = "orders.fetch", skip(pool), fields(order_id = %id))]
async fn get_order(pool: &sqlx::PgPool, id: uuid::Uuid) -> Result<(), sqlx::Error> {
    tracing::info!("loading order from postgres");
    let _ = sqlx::query!("SELECT id FROM orders WHERE id = $1", id)
        .fetch_optional(pool)
        .await?;
    Ok(())
}`,
          output: `INFO orders.fetch{order_id=550e8400-...}: loading order from postgres`,
          breakdown: [
            {
              bn: "JSON সাবস্ক্রাইবার চালু করলে প্রোডাকশনে Datadog/Grafana/Loki-তে সহজেই সার্চযোগ্য স্ট্রাকচার্ড লগ পাওয়া যায়।",
              en: "Switch to `tracing_subscriber::fmt().json()` in production for queryable structured telemetry.",
            },
            {
              bn: "সবসময় `skip(pool)` দাও যাতে ইন্টারনাল পুল ডিবাগ টেক্সট লগে না জমে।",
              en: "Always skip heavy state handles and credentials from span formatting.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "Axum `0.8` ও SQLx-এর ৪টি গুরুত্বপূর্ণ সিম্বল",
          en: "4 Axum `0.8` & SQLx Details to Remember",
        },
        items: [
          {
            symbol: "/{id} & /{*path}",
            context: { bn: "Axum `0.8` রাউট পাথ", en: "Route path templates" },
            meaning: {
              bn: "নতুন ব্র্রেস সিনট্যাক্স বাধ্যতামূলক — পুরোনো `/:id` বা `/*rest` দিলে প্যানিক করে।",
              en: "Required Axum `0.8` syntax replacing legacy `:id` and `*rest` parameters.",
            },
          },
          {
            symbol: "FromRef",
            context: { bn: "`AppState` ডিরাইভ", en: "Shared router state" },
            meaning: {
              bn: "একটি কেন্দ্রীয় `AppState` থেকে ছোট `State<PgPool>` সরাসরি হ্যান্ডলারে এক্সট্রাক্ট করার ব্রিজ।",
              en: "Allows extracting focused sub-state structs or pools directly from `AppState`.",
            },
          },
          {
            symbol: "sqlx::query! / $1",
            context: { bn: "Postgres প্যারামিটার", en: "Prepared SQL queries" },
            meaning: {
              bn: "কম্পাইল-টাইমে চেককৃত কুয়েরি এবং প্যারামিটারাইজড প্লেসহোল্ডার (`$1`, `$2`)।",
              en: "Compile-time-checked query macro using Postgres positional `$1`, `$2` binds.",
            },
          },
          {
            symbol: "SQLX_OFFLINE=true",
            context: { bn: "CI/Docker বিল্ড", en: "Offline compilation" },
            meaning: {
              bn: "লাইভ ডাটাবেস ছাড়াই `.sqlx/` ক্যাশ দেখে `sqlx::query!` কম্পাইল সম্পন্ন করে।",
              en: "Builds `sqlx::query!` macros offline using checked-in metadata from `cargo sqlx prepare`.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "Router::new().route(\"/users/{id}\", get(h)).with_state(s)",
          type: "Router<()>",
          value: "Ready for axum::serve",
          explanation: {
            bn: "`.with_state(s)` স্টেট সরবরাহ করার পর রাউটার `Router<()>` হয় যা সরাসরি `axum::serve`-এ পাঠানো যায়।",
            en: "Supplying state turns `Router<AppState>` into a stateless `Router<()>` ready for `axum::serve`.",
          },
        },
        {
          expr: "State(pool): State<PgPool>",
          type: "PgPool",
          value: "Cheap Arc-backed clone",
          explanation: {
            bn: "প্রতিটি রিকোয়েস্টে নতুন DB কানেকশন বানায় না — শুধু অভ্যন্তরীণ পুল হ্যান্ডেলের `Arc` ক্লোন করে।",
            en: "Clones an internal `Arc` handle to the existing connection pool in O(1) time.",
          },
        },
        {
          expr: "sqlx::query!(\"SELECT id FROM users WHERE id = $1\", id)",
          type: "Map<...>",
          value: "Verified at compile time",
          explanation: {
            bn: "ডাটাবেস স্কিমা না মিললে `cargo build`-এই এরর দেয়, প্রোডাকশনে নয়।",
            en: "Surfaces schema mismatches immediately during compilation instead of in production.",
          },
        },
        {
          expr: "axum::serve(listener, app).with_graceful_shutdown(sig)",
          type: "WithGracefulShutdown<...>",
          value: "Drains active HTTP requests",
          explanation: {
            bn: "আগের লেসনের `ctrl_c` / `CancellationToken` ফিউচারটি এখানে জুড়ে দিলে ক্লিন HTTP শাটডাউন পাওয়া যায়!",
            en: "Connects directly to `ctrl_c()` or `CancellationToken::cancelled()` for clean request draining.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "Axum ও SQLx-এ ৩টি সাধারণ প্রোডাকশন ট্র্যাপ",
        en: "3 Common Axum & SQLx Traps",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: পুরোনো Axum `0.7`-এর `/:id` রাউট লিখে রানটাইম প্যানিক খাওয়া",
            en: "Trap 1: Using Legacy `/:id` Route Syntax on Axum `0.8`",
          },
          severity: "crash",
          lang: "rust",
          incorrectCode: `let app = Router::new().route("/orders/:id", get(get_order));`,
          errorOutput: `thread 'main' panicked: Path segments must not start with ':'. For capture groups, use '{id}'.`,
          correctCode: `let app = Router::new().route("/orders/{id}", get(get_order));`,
          explanation: {
            bn: "Axum `0.8`-এ সব রাউট প্যারামিটার `{id}` ও ওয়াইল্ডকার্ড `{*path}` হতে হবে।",
            en: "Upgrade all path templates to `{id}` and `{*path}` when targeting Axum `0.8`.",
          },
        },
        {
          title: {
            bn: "Trap 2: লগে `AppError::Db` ডিটেইল ক্লায়েন্টের কাছে ফাঁস করা",
            en: "Trap 2: Leaking Raw Database Errors to HTTP Clients",
          },
          severity: "security",
          lang: "rust",
          incorrectCode: `Self::Db(err) => (StatusCode::INTERNAL_SERVER_ERROR, err.to_string()).into_response()`,
          errorOutput: `// Leaks internal table names, constraint names & SQL details to attackers!`,
          correctCode: `Self::Db(err) => {
    tracing::error!(error = ?err, "db failure");
    (StatusCode::INTERNAL_SERVER_ERROR, "internal error").into_response()
}`,
          explanation: {
            bn: "বিস্তারিত এরর কেবল স্ট্রাকচার্ড লগে রাখো (`tracing::error!`), আর HTTP ক্লায়েন্টকে সবসময় জেনেরিক মেসেজ পাঠাও।",
            en: "Log rich diagnostics server-side with `tracing::error!` and send generic messages to untrusted callers.",
          },
        },
        {
          title: {
            bn: "Trap 3: Docker বিল্ডে `.sqlx/` ক্যাশ ছাড়া `sqlx::query!` ফেইল করা",
            en: "Trap 3: Failing Docker Builds Missing `.sqlx/` Offline Metadata",
          },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `// Inside isolated Docker builder with no Postgres running:
cargo build --release`,
          errorOutput: `error: set \`DATABASE_URL\` to use query macros online, or run \`cargo sqlx prepare\` to update the query cache`,
          correctCode: `// Locally: cargo sqlx prepare (commit .sqlx/ directory)
// In Dockerfile: ENV SQLX_OFFLINE=true`,
          explanation: {
            bn: "Docker বিল্ডার স্টেজে ডাটাবেস কানেকশন থাকে না — `cargo sqlx prepare` চালিয়ে `.sqlx/` কমিট করো এবং `SQLX_OFFLINE=true` সেট করো।",
            en: "Check in `.sqlx/` generated by `cargo sqlx prepare` and build Docker images with `SQLX_OFFLINE=true`.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "প্রোডাকশন ইনসাইট: `tower-http` মিডলওয়্যার ও কানেকশন পুল টিউনিং",
          en: "Production Insight: `tower-http` Layers & `PgPoolOptions`",
        },
        intro: {
          bn: "একটি রাউটারকে সত্যিকারের প্রোডাকশন-রেডি করতে টাইমআউট, বডি-লিমিট ও `PgPoolOptions` জরুরি।",
          en: "Protect your endpoints against slowloris and unbounded memory before exposing port 3000.",
        },
        blocks: [
          {
            title: { bn: "সুরক্ষা লেয়ার: `DefaultBodyLimit` ও `acquire_timeout`", en: "Guardrails: Request Body Limits & Pool Timeouts" },
            body: {
              bn: "বড় JSON আপলোডে OOM ঠেকাতে `DefaultBodyLimit::max(1024 * 1024)` এবং DB ডাউন থাকলে দ্রুত ফেইল করতে `PgPoolOptions::new().max_connections(20).acquire_timeout(Duration::from_secs(3))` সেট করো।",
              en: "Cap request sizes with `DefaultBodyLimit` and bound database wait times via `PgPoolOptions::acquire_timeout` so degraded dependencies fail fast instead of piling up memory.",
            },
          },
        ],
        checklist: [
          { bn: "সব Axum `0.8` রাউট `{id}` ও `{*path}` সিনট্যাক্সে লেখা হয়েছে।", en: "All Axum `0.8` routes use `{id}` and `{*path}` syntax." },
          { bn: "`Json<T>` সহ সব বডি-কনজিউমিং এক্সট্রাক্টর হ্যান্ডলারের শেষ প্যারামিটারে আছে।", en: "Body-consuming extractors (`Json<T>`) are placed last in every handler." },
          { bn: "`.sqlx/` মেটাডেটা আপডেটেড এবং `SQLX_OFFLINE=true` দিয়ে বিল্ড পাস করে।", en: "`.sqlx/` metadata is committed and offline compilation passes cleanly." },
          { bn: "`tracing::instrument`-এ সিক্রেট ও পুল `skip(...)` করা এবং DB এরর ক্লায়েন্ট থেকে লুকানো হয়েছে।", en: "`tracing::instrument` skips secrets/pools and raw DB errors never leak to clients." },
        ],
      },
      practicePrompt: {
        title: {
          bn: "প্র্যাকটিস: Axum `0.8` Health + User Lookup রাউটার লেখো",
          en: "Practice: Build an Axum `0.8` Health & User Endpoint",
        },
        prompt: {
          bn: "`GET /health` (200 OK) এবং `GET /users/{id}` (`Path<u64>`, যেখানে `id == 0` হলে `AppError::BadRequest`, নতুবা JSON) সহ একটি `Router` লেখো এবং `axum::serve`-এর সাথে graceful shutdown যুক্ত করো!",
          en: "Create an Axum `0.8` `Router` with `GET /health` returning `StatusCode::OK` and `GET /users/{id}` returning `AppError::BadRequest` when `id == 0` or JSON otherwise, wired to `axum::serve` with `with_graceful_shutdown`.",
        },
        hint: {
          bn: "`enum AppError { BadRequest }` টাইপে `IntoResponse` ইমপ্লিমেন্ট করো এবং `tokio::signal::ctrl_c()`-এ শাটডাউন করো।",
          en: "Implement `IntoResponse` on `AppError` and pass an async `ctrl_c` future to `.with_graceful_shutdown(...)`.",
        },
        lang: "rust",
        sampleSolution: `use axum::{
    extract::Path,
    http::StatusCode,
    response::{IntoResponse, Response},
    routing::get,
    Json, Router,
};
use serde::Serialize;

#[derive(Serialize)]
struct UserDto { id: u64, active: bool }

enum AppError { BadRequest }

impl IntoResponse for AppError {
    fn into_response(self) -> Response {
        (StatusCode::BAD_REQUEST, "invalid user id").into_response()
    }
}

async fn health() -> StatusCode {
    StatusCode::OK
}

async fn get_user(Path(id): Path<u64>) -> Result<Json<UserDto>, AppError> {
    if id == 0 { return Err(AppError::BadRequest); }
    Ok(Json(UserDto { id, active: true }))
}

#[tokio::main]
async fn main() {
    let app = Router::new()
        .route("/health", get(health))
        .route("/users/{id}", get(get_user));
    let listener = tokio::net::TcpListener::bind("0.0.0.0:3000").await.unwrap();
    axum::serve(listener, app)
        .with_graceful_shutdown(async {
            let _ = tokio::signal::ctrl_c().await;
        })
        .await
        .unwrap();
}`,
      },
      nextBridge: {
        text: {
          bn: "তোমার ওয়েব API তৈরি — এবার এটিকে আসল প্রোডাকশন ট্রাফিক ও আক্রমণকারীর হাত থেকে রক্ষা করার পালা! পরের লেসনে শেখো **`argon2 0.6`**, **`secrecy 0.10`**, **Idempotency Keys**, **`wiremock 0.6`**, এবং **`cargo-chef`** ৩-স্টেজ Docker বিল্ড!",
          en: "Your API serves JSON—now harden it for real users and adversaries! Next, master **`argon2 0.6`**, **`secrecy 0.10`**, **idempotency keys**, **`wiremock 0.6`**, and cached 3-stage **`cargo-chef`** Docker builds.",
        },
        nextSlug: "rust-production-hardening",
        nextTitle: {
          bn: "Production Hardening: `argon2`, `secrecy`, Idempotency, `wiremock` ও `cargo-chef`",
          en: "Production Hardening: `argon2`, `secrecy`, Idempotency, `wiremock` & `cargo-chef`",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 71: Production Hardening — argon2, secrecy, Idempotency, wiremock & cargo-chef
  // =========================================================================
  {
    slug: "rust-production-hardening",
    stageId: 1,
    order: 71,
    rustCurriculumTier: 3,
    codeMode: "rust-only",
    title: {
      bn: "Production Hardening: `argon2 0.6`, `secrecy 0.10`, Idempotency, `wiremock` ও `cargo-chef`",
      en: "Production Hardening: `argon2 0.6`, `secrecy 0.10`, Idempotency, `wiremock` & `cargo-chef`",
    },
    shortTitle: {
      bn: "Production Hardening & Docker",
      en: "Production Hardening & Docker",
    },
    summary: {
      bn: "প্রোডাকশন-গ্রেড Rust সার্ভিস সুরক্ষিত করতে **`argon2 0.6`** (Argon2id v19), **`secrecy 0.10`** (`SecretBox<T>` / `SecretString` / `ExposeSecret`), **Idempotency Keys**, **`wiremock 0.6`** HTTP মকিং এবং ৩-স্টেজ **`cargo-chef v0.1.79` Docker** (`debian:trixie-slim`) শেখো।",
      en: "Harden real Rust services with **`argon2 0.6`** (Argon2id v19), zeroizing **`secrecy 0.10`** (`SecretBox<T>`, `SecretString`, `ExposeSecret`), **idempotency keys**, deterministic **`wiremock 0.6`** HTTP testing, and cached 3-stage **`cargo-chef v0.1.79` Docker** images on `debian:trixie-slim`.",
    },
    readMinutes: 22,
    difficulty: "Advanced",
    prerequisites: ["rust-web-axum-sqlx"],
    whyItMatters: {
      bn: "একটি API লোকালহোস্টে `200 OK` দিলেই প্রোডাকশন-রেডি হয় না! আসল দুনিয়ায় পাসওয়ার্ড ডেটাবেস লিক হতে পারে, লগে API-কি চলে যেতে পারে, নেটওয়ার্ক রিট্রাইয়ে পেমেন্ট দুবার কেটে নিতে পারে, থার্ড-পার্টি API টেস্টে ডাউন থাকতে পারে, আর ১৫ মিনিটের Docker বিল্ড CI/CD ধীর করে দিতে পারে। এই ৫টি প্রোডাকশন প্যাটার্ন তোমাকে একজন সিরিয়াস সিস্টেমস/ব্যাকএন্ড ইঞ্জিনিয়ার বানায়।",
      en: "Returning `200 OK` locally is not production readiness. Real services must survive database leaks (Argon2id), accidental log leaks (`secrecy 0.10`), duplicate network retries (idempotency keys), flaky external HTTP APIs (`wiremock`), and bloated slow Docker builds (`cargo-chef` + `debian:trixie-slim`).",
    },
    mentalModel: {
      heading: {
        bn: "নিরাপত্তা ও নির্ভরযোগ্যতা কেবল কোড রিভিউয়ে নয় — টাইপ সিস্টেম, টেস্ট ও বিল্ড পাইপলাইনেও এনফোর্স করো",
        en: "Encode Security & Reliability Into Types, Integration Tests, and Container Layers",
      },
      paragraphs: [
        {
          bn: "পাসওয়ার্ড সংরক্ষণে কখনোই SHA-256 বা MD5 ব্যবহার করবে না — GPU দিয়ে সেকেন্ডে বিলিয়ন বার ক্র্যাক করা যায়! ব্যবহার করো **`argon2 0.6.0`** (ডিফল্ট **Argon2id v19**, মেমোরি-হার্ড হ্যাশ)। `Argon2::default().hash_password(bytes)` PHC ফরম্যাট স্ট্রিং (`$argon2id$v=19$...`) দেয়, আর লগইনে `phc::PasswordHash::new(&stored)` দিয়ে পার্স করে ভেরিফাই করা হয় — এবং যেহেতু এটি CPU-ভারী, Tokio সার্ভারে অবশ্যই **`tokio::task::spawn_blocking`**-এ চালাবে!",
          en: "Never store passwords with fast hashes like SHA-256. Use **`argon2 0.6.0`** (default **Argon2id v19**, memory-hard KDF): `Argon2::default().hash_password(pw)` produces a PHC string (`$argon2id$v=19$...`), and login parses it via `phc::PasswordHash::new(&stored)` before verifying. Because hashing is CPU-intensive, always offload it with **`tokio::task::spawn_blocking`**.",
        },
        {
          bn: "পাসওয়ার্ড বা API টোকেনকে সাধারণ `String`-এ রাখলে ভুল করে `tracing::info!(?req)` বা `serde_json` লগে ফাঁস হয়ে যায়। **`secrecy 0.10.3`**-এ পুরোনো `Secret<T>`-এর বদলে এসেছে **`SecretBox<T>`** এবং **`type SecretString = SecretBox<str>`**! এটি ড্রপ হলেই মেমোরি `zeroize` করে, `Display`/`Serialize` বন্ধ রাখে, আর ভেতরের মান পড়তে স্পষ্টভাবে **`ExposeSecret::expose_secret()`** কল করতে বাধ্য করে যাতে সিকিউরিটি অডিটে `grep expose_secret` করলেই সব জায়গা পাওয়া যায়।",
          en: "Keeping tokens in plain `String` risks leaking them via `Debug` logs or JSON serialization. **`secrecy 0.10.3`** replaces the old `Secret<T>` with **`SecretBox<T>`** and **`type SecretString = SecretBox<str>`**—wiping heap bytes via `zeroize` on drop, omitting `Display`/`Serialize` by default, and forcing every read through an auditable **`ExposeSecret::expose_secret()`** call.",
        },
        {
          bn: "নেটওয়ার্ক টাইমআউটে ক্লায়েন্ট পেমেন্ট রিকোয়েস্ট রিট্রাই করলে দুবার চার্জ না করতে **Idempotency Key** (ইউনিক কী + Postgres ট্রানজেকশন/ইউনিক কনস্ট্রেইন্টে সেভড রেসপন্স) ব্যবহার করো। এক্সটার্নাল HTTP ক্লায়েন্ট টেস্ট করতে **`wiremock 0.6.5`**-এর **`MockServer::start().await`** দিয়ে লোকালহোস্টে ডিটারমিনিস্টিক ফেক সার্ভার বানাও। আর প্রোডাকশন ডিপ্লয়মেন্টে **`cargo-chef v0.1.79`**-এর ৩-স্টেজ Docker বিল্ড (`planner` -> `builder` `cargo chef cook --release` -> **`FROM debian:trixie-slim`**) দিয়ে ডিপেন্ডেন্সি ক্যাশ ও ক্ষুদ্র রানটাইম ইমেজ নিশ্চিত করো!",
          en: "Prevent double charges on client retries with **idempotency keys** stored transactionally with unique DB constraints. Test outbound HTTP clients deterministically offline via **`wiremock 0.6.5`** (`MockServer::start().await`). Ship lean containers fast with **`cargo-chef v0.1.79`**'s 3-stage Docker pattern: `planner` (`recipe.json`) → `builder` (`cargo chef cook --release`) → **`FROM debian:trixie-slim`**.",
        },
      ],
      analogy: {
        bn: "`SecretString` যেন একটি স্বচ্ছতা-বিহীন সিল করা খাম: খামের বাইরে কিছু লেখা নেই (লগে `[REDACTED]` থাকে), খুলতে হলে স্পষ্টভাবে সিল ভাঙতে হয় (`.expose_secret()`), আর কাজ শেষ হলেই খামটি শ্রেডারে কেটে ফেলা হয় (`zeroize` on `Drop`)!",
        en: "Think of `SecretString` as a tamper-evident envelope: logs never reveal what is inside (`[REDACTED]`), reading requires explicitly breaking the seal (`.expose_secret()`), and tossing it out shreds the paper automatically (`zeroize` on `Drop`).",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: একজন ডেভেলপার `secrecy 0.10.3` ইনস্টল করে `use secrecy::Secret;` লিখল — কম্পাইল হবে কি?",
        en: "Predict first: if a developer adds `secrecy = \"0.10.3\"` and writes `use secrecy::Secret;`, will it compile?",
      },
      answer: {
        bn: "**না, কম্পাইল এরর (`E0432`: unresolved import `secrecy::Secret`)!** `secrecy 0.10` থেকে পুরোনো `Secret<T>` সরিয়ে **`SecretBox<T>`** এবং **`type SecretString = SecretBox<str>`** চালু করা হয়েছে। অ্যাক্সেসের জন্য `use secrecy::{ExposeSecret, SecretBox, SecretString};` ইমপোর্ট করো।",
        en: "**No—`E0432` unresolved import!** `secrecy 0.10` replaced legacy `Secret<T>` with **`SecretBox<T>`** (and `type SecretString = SecretBox<str>`). Import `use secrecy::{ExposeSecret, SecretBox, SecretString};` instead.",
      },
    },
    visualizerId: "zero-trust",
    visualizerIntro: {
      bn: "Zero-Trust ভিজ্যুয়ালাইজারে খেয়াল করো: প্রতিটি বাউন্ডারিতে (পাসওয়ার্ড স্টোর, লগ, পেমেন্ট রিট্রাই, থার্ড-পার্টি API, কন্টেইনার রানটাইম) ধরে নাও অন্য লেয়ার ব্যর্থ হতে পারে — তাই প্রতিরক্ষার একাধিক স্তর (defense in depth) গড়ে তোলো।",
      en: "Picture every production boundary under zero-trust assumptions: hash passwords defensively, redact secrets by type, deduplicate retries atomically, mock external failures in CI, and ship minimal runtime images.",
    },
    codeExample: {
      title: {
        bn: "`argon2 0.6` + `secrecy 0.10` + `wiremock 0.6` + ৩-স্টেজ `cargo-chef` Dockerfile",
        en: "`argon2 0.6` + `secrecy 0.10` + `wiremock 0.6` + 3-Stage `cargo-chef`",
      },
      description: {
        bn: "`SecretString` ও `Argon2::default()` দিয়ে নিরাপদ পাসওয়ার্ড হ্যাশিং/ভেরিফিকেশন (অবশ্যই `spawn_blocking`-এ), `phc::PasswordHash::new`, এবং `wiremock::MockServer` দিয়ে অফলাইন HTTP টেস্ট!",
        en: "Production Rust patterns combining `secrecy 0.10.3` `SecretString`/`ExposeSecret`, `argon2 0.6.0` Argon2id v19 inside `spawn_blocking`, `phc::PasswordHash::new`, and `wiremock 0.6.5` `MockServer::start().await`.",
      },
      c: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
// C requires external libsodium/libargon2 + manual explicit_bzero discipline.
#include <stdio.h>
int main(void) {
    printf("Open the Rust tab for the full production hardening example.\\n");
    return 0;
}`,
        note: {
          bn: "এই লেসনটি Rust-কেন্দ্রিক (`rust-only` মোডে C ট্যাব লুকানো থাকে)।",
          en: "This lesson is Rust-focused (hidden under `rust-only` mode).",
        },
        runCmd: "gcc note.c -o note && ./note",
      },
      rust: {
        code: `// Cargo.toml:
// argon2 = "0.6.0"
// secrecy = "0.10.3"
// tokio = { version = "1", features = ["full"] }
// [dev-dependencies]
// reqwest = "0.12"
// wiremock = "0.6.5"

use argon2::{
    password_hash::{phc::PasswordHash, PasswordHasher, PasswordVerifier},
    Argon2,
};
use secrecy::{ExposeSecret, SecretBox, SecretString};

// secrecy 0.10: SecretString is a type alias for SecretBox<str>
async fn hash_password(password: SecretString) -> Result<String, String> {
    tokio::task::spawn_blocking(move || {
        // Explicit, auditable secret access — wiped on drop via zeroize!
        let phc = Argon2::default()
            .hash_password(password.expose_secret().as_bytes())
            .map_err(|e| e.to_string())?;
        Ok(phc.to_string())
    })
    .await
    .map_err(|e| e.to_string())?
}

async fn verify_password(candidate: SecretString, stored_phc: String) -> Result<bool, String> {
    tokio::task::spawn_blocking(move || {
        let parsed = PasswordHash::new(&stored_phc).map_err(|e| e.to_string())?;
        Ok(Argon2::default()
            .verify_password(candidate.expose_secret().as_bytes(), &parsed)
            .is_ok())
    })
    .await
    .map_err(|e| e.to_string())?
}

#[tokio::main]
async fn main() {
    let raw: SecretString = String::from("correct-horse-battery-staple").into();
    let api_key: SecretBox<[u8; 4]> = SecretBox::new(Box::new([0xDE, 0xAD, 0xBE, 0xEF]));
    println!("api_key debug is redacted: {api_key:?}");

    let stored_phc = hash_password(raw).await.unwrap();
    println!("PHC format prefix: {}", &stored_phc[..16]);

    let ok = verify_password("correct-horse-battery-staple".into(), stored_phc.clone())
        .await
        .unwrap();
    let wrong = verify_password("hunter2".into(), stored_phc).await.unwrap();
    println!("verify ok={ok}, wrong={wrong}");
}

// Offline integration test using wiremock 0.6.5:
#[cfg(test)]
mod tests {
    use wiremock::matchers::{header, method, path};
    use wiremock::{Mock, MockServer, ResponseTemplate};

    #[tokio::test]
    async fn payment_client_sends_idempotency_key() {
        let server = MockServer::start().await;
        Mock::given(method("POST"))
            .and(path("/charges"))
            .and(header("Idempotency-Key", "req-991"))
            .respond_with(ResponseTemplate::new(200))
            .expect(1)
            .mount(&server)
            .await;

        let res = reqwest::Client::new()
            .post(format!("{}/charges", server.uri()))
            .header("Idempotency-Key", "req-991")
            .send()
            .await
            .unwrap();
        assert_eq!(res.status(), 200);
    }
}`,
        note: {
          bn: "খেয়াল করো: `argon2 0.6.0` এর `Argon2::default()` ও `phc::PasswordHash::new` ব্যবহৃত হয়েছে, `secrecy 0.10.3`-এর `SecretBox`/`SecretString` `Drop` হলেই মেমোরি মুছে ফেলে, আর `wiremock 0.6.5` আসল HTTP ওয়্যার-প্রোটোকলে ইন্টারনেট ছাড়াই ইন্টিগ্রেশন টেস্ট চালায়!",
          en: "Notice `argon2 0.6.0` (`Argon2::default()`, `phc::PasswordHash::new`), `secrecy 0.10.3` (`SecretBox`/`SecretString` zeroizing on drop), `spawn_blocking` protection, and `wiremock 0.6.5` verifying outbound HTTP headers offline.",
        },
        runCmd: "cargo test",
      },
      csharp: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
// C# pairs Argon2/PBKDF2 libraries, CryptographicOperations.ZeroMemory & WireMock.Net.
Console.WriteLine("Open the Rust tab for the full production hardening example.");`,
        note: {
          bn: "এই লেসনটি Rust-কেন্দ্রিক (`rust-only` মোডে C# ট্যাব লুকানো থাকে)।",
          en: "This lesson is Rust-focused (hidden under `rust-only` mode).",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "পাসওয়ার্ডের জন্য Argon2id (`argon2 0.6.0`) + `spawn_blocking`", en: "Hash passwords with Argon2id (`argon2 0.6.0`) in `spawn_blocking`" },
        detail: {
          bn: "PHC স্ট্রিং সংরক্ষণ করো ও লগইনে `phc::PasswordHash::new` দিয়ে ভেরিফাই করো — কখনোই Tokio ওয়ার্কারে সরাসরি হ্যাশ করো না।",
          en: "Store self-describing PHC strings and offload CPU-heavy hashing off async workers via `spawn_blocking`.",
        },
      },
      {
        title: { bn: "`secrecy 0.10.3` ব্যবহার করে `SecretBox<T>` ও `SecretString`", en: "Use `secrecy 0.10.3` `SecretBox<T>` & `SecretString`" },
        detail: {
          bn: "পুরোনো `Secret<T>` নয়! `ExposeSecret::expose_secret()` দিয়ে সিক্রেট পড়া অডিটেবল করো এবং `zeroize` অন ড্রপ নিশ্চিত করো।",
          en: "Avoid legacy `Secret<T>`; `SecretBox<T>` redacts `Debug`, omits `Serialize`, and zeroizes heap memory on drop.",
        },
      },
      {
        title: { bn: "Idempotency Keys দিয়ে রিট্রাই-সেফ মিউটেশন", en: "Protect financial/stateful mutations with idempotency keys" },
        detail: {
          bn: "ডাটাবেস ট্রানজেকশনে ইউনিক কনস্ট্রেইন্ট + সংরক্ষিত রেসপন্স রাখলে নেটওয়ার্ক রিট্রাইয়েও কাজ ঠিক একবারই ঘটে।",
          en: "Persist `Idempotency-Key` + serialized response inside a DB transaction so retries replay instead of double-charging.",
        },
      },
      {
        title: { bn: "`wiremock 0.6.5` টেস্ট ও `cargo-chef` ৩-স্টেজ Docker", en: "`wiremock 0.6.5` tests & 3-stage `cargo-chef` Docker" },
        detail: {
          bn: "অফলাইন HTTP মকিং + `planner -> builder (cargo chef cook --release) -> debian:trixie-slim` দিয়ে দ্রুত ও হালকা রিলিজ!",
          en: "Verify outbound clients deterministically offline and cache Cargo dependencies cleanly into a slim `debian:trixie-slim` image.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "সিক্রেট মেমোরি হ্যান্ডলিং", en: "Secret Handling" },
        c: { bn: "ম্যানুয়াল `explicit_bzero` — ভুলে গেলে লিক", en: "Manual `explicit_bzero`; easy to forget on error paths" },
        rust: { bn: "`secrecy 0.10` (`SecretBox<T>`) ড্রপ হলেই স্বয়ংক্রিয়ভাবে `zeroize` করে এবং লগে `[REDACTED]`", en: "`secrecy 0.10` (`SecretBox<T>`) auto-zeroizes on drop and enforces explicit `expose_secret()`" },
        csharp: { bn: "`string` অপরিবর্তনীয় ও GC-তে থাকে; সংবেদনশীল কী-এর জন্য `byte[]` + `ZeroMemory`", en: "Managed `string` stays in GC memory; sensitive keys require `byte[]` + `ZeroMemory`" },
      },
      {
        label: { bn: "ইন্টিগ্রেশন টেস্ট ও মকিং", en: "Outbound HTTP Testing" },
        c: { bn: "ইন-প্রসেস মক সার্ভার বানানো জটিল", en: "Writing embedded HTTP stubs in C is tedious" },
        rust: { bn: "`wiremock 0.6.5` `MockServer::start().await` — সমান্তরাল পোর্টে ফ্ল্যাক-মুক্ত টেস্ট", en: "`wiremock 0.6.5` binds ephemeral localhost ports for parallel flake-free tests" },
        csharp: { bn: "`WireMock.Net` বা কাস্টম `HttpMessageHandler`", en: "`WireMock.Net` or custom `HttpMessageHandler` fakes" },
      },
      {
        label: { bn: "কন্টেইনার ইমেজ ও বিল্ড ক্যাশ", en: "Container Size & Build Caching" },
        c: { bn: "দ্রুত কম্পাইল, ক্ষুদ্র বাইনারি (তবে ডিপেন্ডেন্সি ম্যানেজার দুর্বল)", en: "Fast compile & tiny binary, manual library packaging" },
        rust: { bn: "`cargo-chef` ডিপেন্ডেন্সি ক্যাশ করে + `debian:trixie-slim`-এ সিঙ্গেল নেটিভ বাইনারি", en: "`cargo-chef` caches deps across builds; runtime needs only binary on `debian:trixie-slim`" },
        csharp: { bn: "ছোট রানটাইম কিন্তু AOT ছাড়া .NET runtime ইমেজ তুলনামূলক বড়", en: "Fast builds, though non-AOT images carry the full .NET runtime" },
      },
    ],
    quiz: [
      {
        id: "rs-t3-l5-q1",
        question: {
          bn: "`secrecy 0.10.3`-এ একটি API-কি নিরাপদে রাখতে কোন টাইপ ও অ্যাক্সেস মেথড সঠিক?",
          en: "In **`secrecy 0.10.3`**, which type and access method correctly wrap and read a secret API key?",
        },
        options: [
          { bn: "`Secret<String>` এবং `.inner`", en: "`Secret<String>` and `.inner`" },
          { bn: "`SecretString` (`SecretBox<str>`) এবং `ExposeSecret::expose_secret()`", en: "`SecretString` (`SecretBox<str>`) and `ExposeSecret::expose_secret()`" },
          { bn: "`Arc<String>` এবং `.to_string()`", en: "`Arc<String>` and `.to_string()`" },
          { bn: "`Box<str>` এবং `Deref::deref()`", en: "`Box<str>` and `Deref::deref()`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`secrecy 0.10` থেকে `Secret<T>`-এর বদলে `SecretBox<T>` ও `type SecretString = SecretBox<str>` ব্যবহৃত হয়, এবং ভেতরের মান কেবল `.expose_secret()` দিয়েই পড়া যায়।",
          en: "`secrecy 0.10.3` replaced `Secret<T>` with `SecretBox<T>` / `SecretString` and requires `ExposeSecret::expose_secret()` for audited reads.",
        },
      },
      {
        id: "rs-t3-l5-q2",
        question: {
          bn: "একটি Axum হ্যান্ডলারে `Argon2::default().hash_password(...)` সরাসরি `async fn`-এ কল করলে কী সমস্যা হতে পারে?",
          en: "Why should `Argon2::default().hash_password(...)` be wrapped inside `tokio::task::spawn_blocking` in an Axum API?",
        },
        options: [
          { bn: "Argon2id `async fn`-এ কম্পাইলই হয় না", en: "Argon2id does not compile inside async functions" },
          { bn: "Argon2id ইচ্ছাকৃতভাবে CPU ও মেমোরি-হার্ড; সরাসরি চালালে Tokio ওয়ার্কার থ্রেড ব্লক হয়ে অন্য সব `/health` ও API রিকোয়েস্ট আটকে যাবে", en: "Argon2id is intentionally CPU/memory-hard; running it directly stalls the Tokio worker thread and spikes latency for unrelated requests" },
          { bn: "`spawn_blocking` ছাড়া হ্যাশ স্ট্রিং দুর্বল হয়ে যায়", en: "Password hashes become weaker outside `spawn_blocking`" },
          { bn: "`spawn_blocking` স্বয়ংক্রিয়ভাবে ডাটাবেসে পাসওয়ার্ড সেভ করে", en: "`spawn_blocking` automatically persists the hash to Postgres" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "একটি Argon2id হ্যাশ নিতে কয়েক দশ বা শত মিলিসেকেন্ড CPU সময় লাগে — তাই এটিকে `tokio::task::spawn_blocking`-এ পাঠিয়ে async ওয়ার্কার মুক্ত রাখো!",
          en: "Argon2id deliberately burns tens to hundreds of milliseconds of CPU; offloading it preserves tail latency across all concurrent routes.",
        },
      },
      {
        id: "rs-t3-l5-q3",
        question: {
          bn: "পেমেন্ট API-তে `Idempotency-Key` হেডার রাখার মূল উদ্দেশ্য কী?",
          en: "What exact failure mode does an `Idempotency-Key` protect against in a payment or order-creation API?",
        },
        options: [
          { bn: "SQL ইনজেকশন আক্রমণ ঠেকানো", en: "Preventing SQL injection queries" },
          { bn: "নেটওয়ার্ক টাইমআউট বা ক্লায়েন্ট রিট্রাইয়ের ফলে একই চার্জ/অর্ডার দুবার তৈরি হওয়া ঠেকিয়ে সংরক্ষিত পূর্বের রেসপন্স ফিরিয়ে দেওয়া", en: "Preventing duplicate charges on client/network retries by replaying the stored outcome tied to that unique key" },
          { bn: "TLS এনক্রিপশন গতি বাড়ানো", en: "Accelerating TLS handshakes" },
          { bn: "Docker ইমেজের সাইজ কমানো", en: "Shrinking Docker image layers" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "ক্লায়েন্ট জানে না তার প্রথম রিকোয়েস্ট সার্ভার প্রসেস করে ফেলেছে কি না। ইউনিক `Idempotency-Key` ও DB কনস্ট্রেইন্ট নিশ্চিত করে একটি লজিক্যাল রিকোয়েস্ট ঠিক একবারই এক্সিকিউট হবে।",
          en: "When a response drops in transit, retries carry the same key; a DB unique constraint ensures the mutation runs once and replays identically.",
        },
      },
      {
        id: "rs-t3-l5-q4",
        question: {
          bn: "`wiremock 0.6.5`-এ `MockServer::start().await` সমান্তরাল (`cargo test`) ইন্টিগ্রেশন টেস্টে নিরাপদ কেন?",
          en: "Why is `wiremock 0.6.5`'s `MockServer::start().await` safe to run across many parallel `cargo test` cases?",
        },
        options: [
          { bn: "এটি সবসময় ফিক্সড পোর্ট `8080` ব্যবহার করে", en: "It shares one global listener on port `8080`" },
          { bn: "প্রতিটি `MockServer` একটি আলাদা ফ্রি লোকালহোস্ট পোর্টে বাইন্ড হয় (`server.uri()`), তাই টেস্টগুলো একে অপরের সাথে সংঘর্ষে জড়ায় না", en: "Each `MockServer` binds its own ephemeral localhost port exposed via `server.uri()`, isolating parallel tests completely" },
          { bn: "এটি সব টেস্ট সিরিয়ালি (১টি করে) চালায়", en: "It forces Cargo to run tests single-threaded" },
          { bn: "এটি ইন্টারনেট থেকে লাইভ HTTP রেসপন্স ফেচ করে", en: "It proxies requests to the live external service" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "পোর্ট সংঘর্ষ ছাড়াই একসাথে ডজনখানেক HTTP মক টেস্ট চালানো যায়, আর `expect(1)` দিয়ে ঠিক কতবার কল হলো তাও যাচাই করা যায়!",
          en: "Ephemeral ports plus `.expect(n)` assertions give fast, hermetic, zero-flake HTTP integration tests.",
        },
      },
      {
        id: "rs-t3-l5-q5",
        question: {
          bn: "`cargo-chef v0.1.79` ৩-স্টেজ Docker বিল্ডে `builder` স্টেজে `cargo build --release`-এর আগে `cargo chef cook --release --recipe-path recipe.json` চালানোর সুবিধা কী?",
          en: "In a 3-stage `cargo-chef v0.1.79` Dockerfile, why run `cargo chef cook --release --recipe-path recipe.json` before copying your full `src/`?",
        },
        options: [
          { bn: "এটি সব Rust কোডকে Python-এ ট্রান্সপাইল করে", en: "It transpiles crates into C for smaller binaries" },
          { bn: "এটি শুধু থার্ড-পার্টি ডিপেন্ডেন্সিগুলো আলাদা Docker লেয়ারে কম্পাইল ও ক্যাশ করে — ফলে শুধু `src/` বদলালে পুরো ডিপেন্ডেন্সি আবার বিল্ড হয় না!", en: "It compiles and caches third-party dependencies in its own Docker layer so editing `src/` skips recompiling dependencies" },
          { bn: "এটি ডাটাবেস পাসওয়ার্ড অটো-হ্যাশ করে", en: "It hashes database passwords automatically" },
          { bn: "এটি `debian:trixie-slim`-কে সরিয়ে দেয়", en: "It eliminates the final runtime base image" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`planner` -> `builder` (`cook` তারপর `build`) -> `debian:trixie-slim` আর্কিটেকচার Rust-এর CI বিল্ড সময় কয়েক মিনিট থেকে নামিয়ে কয়েক সেকেন্ডে আনে এবং ফাইনাল ইমেজ অত্যন্ত ছোট রাখে!",
          en: "Separating dependency compilation (`recipe.json`) from application source dramatically accelerates Docker rebuilds while shipping a tiny `debian:trixie-slim` image.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Zero To Production In Rust",
        author: "Luca Palmieri",
        section: { bn: "Authentication, secrecy, idempotency, wiremock & cargo-chef Docker", en: "Authentication, secrecy, idempotency, wiremock & cargo-chef Docker" },
        isFree: false,
        url: "https://www.zero2prod.com/",
      },
      {
        title: "argon2 0.6.0 & secrecy 0.10.3 on docs.rs",
        author: "RustCrypto Contributors",
        section: { bn: "Argon2id PHC hashing & SecretBox/ExposeSecret", en: "Argon2id PHC hashing & SecretBox/ExposeSecret" },
        isFree: true,
        url: "https://docs.rs/secrecy/0.10.3/secrecy/",
      },
      {
        title: "wiremock 0.6.5 & cargo-chef",
        author: "Luca Palmieri",
        section: { bn: "Deterministic HTTP mocking & 3-stage Docker caching", en: "Deterministic HTTP mocking & 3-stage Docker caching" },
        isFree: true,
        url: "https://docs.rs/wiremock/0.6.5/wiremock/",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "Production Hardening-এর ৫টি মূল পরিভাষা",
          en: "5 Core Production Hardening Terms",
        },
        intro: {
          bn: "নিরাপদ অথেনটিকেশন, সিক্রেট হাইজিন, রিট্রাই সেফটি ও দ্রুত ডিপ্লয়মেন্টের মূল শব্দগুলো জেনে নাও।",
          en: "Five vocabulary anchors separating demo apps from production-hardened Rust services.",
        },
        terms: [
          {
            term: "Argon2id (v19)",
            meaning: {
              bn: "OWASP-অনুমোদিত মেমোরি-হার্ড পাসওয়ার্ড হ্যাশিং অ্যালগরিদম — GPU ও সাইড-চ্যানেল উভয় আক্রমণেই প্রতিরোধী।",
              en: "OWASP-recommended memory-hard password KDF resisting both GPU brute-force and side-channel attacks.",
            },
          },
          {
            term: "PHC String",
            meaning: {
              bn: "সেলফ-ডেসক্রাইবিং হ্যাশ ফরম্যাট (`$argon2id$v=19$m=...,t=...,p=...$salt$hash`) — প্যারামিটার বদলালেও পুরোনো পাসওয়ার্ড ভেরিফাই করা যায়।",
              en: "Self-describing hash encoding algorithm, version, cost params, salt, and digest in one string.",
            },
          },
          {
            term: "SecretBox<T> / SecretString",
            meaning: {
              bn: "`secrecy 0.10`-এর জিরোইজিং র‍্যাপার (`SecretString = SecretBox<str>`) — লগে লালিত হয় না, ড্রপে মেমোরি মুছে দেয়।",
              en: "`secrecy 0.10` zeroizing wrapper (`SecretString = SecretBox<str>`) that redacts `Debug` and wipes memory on drop.",
            },
          },
          {
            term: "Idempotency Key",
            meaning: {
              bn: "ক্লায়েন্ট-প্রদত্ত ইউনিক আইডি যা রিট্রাই করা রিকোয়েস্টকে শনাক্ত করে ডাবল-এক্সিকিউশন আটকায়।",
              en: "Caller-supplied unique key allowing servers to safely deduplicate retried state-changing requests.",
            },
          },
          {
            term: "cargo-chef Recipe",
            meaning: {
              bn: "`recipe.json` — কেবল `Cargo.toml`/`Cargo.lock` থেকে তৈরি ডিপেন্ডেন্সি স্ক্যাফোল্ড যাতে Docker ক্যাশ অক্ষত থাকে।",
              en: "`recipe.json` skeleton capturing dependency metadata so Docker rebuilds stay fast on source-only edits.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "ভুল পদ্ধতি: প্লেইন `String` পাসওয়ার্ড লগ করা ও দ্রুত `SHA-256` হ্যাশিং!",
          en: "Anti-Pattern: Plain `String` Credentials & Weak Fast Hashing",
        },
        intro: {
          bn: "`#[derive(Debug)]` থাকা একটি লগইন স্ট্রাক্টে প্লেইন `password: String` রাখলেই একটি ইনফো-লগে পুরো পাসওয়ার্ড চলে যায়!",
          en: "Deriving `Debug` on a struct containing plain `password: String` leaks user secrets straight into log aggregators.",
        },
        lang: "rust",
        code: `#[derive(Debug)]
struct LoginReq {
    email: String,
    password: String, // Leaks in every {:?} log & panic trace!
}

fn main() {
    let req = LoginReq {
        email: "alice@example.com".into(),
        password: "SuperSecretPassword!".into(),
    };
    println!("audit log: {req:?}"); // Disaster!
}`,
        output: `audit log: LoginReq { email: "alice@example.com", password: "SuperSecretPassword!" }`,
        whyItFailed: [
          {
            bn: "`Debug` ও `tracing::instrument` সরাসরি প্লেইন পাসওয়ার্ডটি লগ স্টোরেজে পাঠিয়ে দিয়েছে।",
            en: "Plain `String` happily prints cleartext credentials anywhere `Debug` or `Serialize` runs.",
          },
          {
            bn: "মেমোরি থেকে ভ্যারিয়েবল ড্রপ হলেও বাইটগুলো OS হিপে পড়ে থাকে (`zeroize` হয়নি)।",
            en: "Dropping a normal `String` frees the allocation without overwriting sensitive bytes in RAM.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: `secrecy 0.10.3` দিয়ে টাইপ-সেফ সিক্রেট রিড্যাকশন",
            en: "Step 1: Type-Level Secret Redaction With `secrecy 0.10.3`",
          },
          explain: {
            bn: "পাসওয়ার্ড ফিল্ডটিকে `SecretString` (`SecretBox<str>`) বানাও — এবার `Debug` করলে স্বয়ংক্রিয়ভাবে `[REDACTED]` দেখাবে!",
            en: "Swap `String` for `SecretString` (`SecretBox<str>`) so logs redact automatically and reads require `.expose_secret()`.",
          },
          lang: "rust",
          code: `use secrecy::{ExposeSecret, SecretString};

#[derive(Debug)]
struct LoginReq {
    email: String,
    password: SecretString,
}

fn main() {
    let req = LoginReq {
        email: "alice@example.com".into(),
        password: String::from("SuperSecretPassword!").into(),
    };
    println!("audit log: {req:?}");
    println!("len = {}", req.password.expose_secret().len());
}`,
          output: `audit log: LoginReq { email: "alice@example.com", password: SecretBox<str>([REDACTED]) }
len = 20`,
          breakdown: [
            {
              bn: "কোথাও ভুল করে `{req:?}` লগ হলেও আসল পাসওয়ার্ড লুকানো থাকে (`[REDACTED]`)।",
              en: "Even accidental debug logging cannot expose the secret text.",
            },
            {
              bn: "অ্যাক্সেস করতে অবশ্যই `ExposeSecret::expose_secret()` লিখতে হয় — সিকিউরিটি রিভিউয়ের জন্য সোনার খনি!",
              en: "Security reviewers can grep `.expose_secret()` to audit every single point where secrets leave their wrapper.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: `argon2 0.6.0` দিয়ে PHC হ্যাশিং ও ভেরিফিকেশন",
            en: "Step 2: Argon2id PHC Hashing & Verification (`argon2 0.6.0`)",
          },
          explain: {
            bn: "ডিফল্ট Argon2id v19 প্যারামিটারে হ্যাশ করে PHC স্ট্রিং DB-তে রাখো, এবং লগইনে `phc::PasswordHash::new` দিয়ে ভেরিফাই করো।",
            en: "Produce a salted PHC string using `Argon2::default()` and verify logins against `phc::PasswordHash::new`.",
          },
          lang: "rust",
          code: `use argon2::{
    password_hash::{phc::PasswordHash, PasswordHasher, PasswordVerifier},
    Argon2,
};

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let pw = b"correct-horse-battery-staple";
    let phc_str = Argon2::default().hash_password(pw)?.to_string();
    let parsed = PasswordHash::new(&phc_str)?;
    assert!(Argon2::default().verify_password(pw, &parsed).is_ok());
    println!("verified with PHC prefix: {}", &phc_str[..16]);
    Ok(())
}`,
          output: `verified with PHC prefix: $argon2id$v=19$m`,
          breakdown: [
            {
              bn: "র‍্যান্ডম সল্ট ও খরচ প্যারামিটার (`m`, `t`, `p`) PHC স্ট্রিংয়ের ভেতরেই সংরক্ষিত থাকে।",
              en: "The random salt and cost parameters travel inside the PHC string itself for painless future upgrades.",
            },
            {
              bn: "প্রোডাকশন সার্ভারে এটি অবশ্যই `tokio::task::spawn_blocking`-এ চালাবে!",
              en: "Remember to wrap both hashing and verification inside `tokio::task::spawn_blocking` under Tokio.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: `wiremock 0.6.5` দিয়ে ডিটারমিনিস্টিক HTTP টেস্ট",
            en: "Step 3: Offline HTTP Mocking With `wiremock 0.6.5`",
          },
          explain: {
            bn: "থার্ড-পার্টি ইমেইল বা পেমেন্ট গেটওয়ে `500` দিলে তোমার অ্যাপ কেমন আচরণ করে তা লোকালহোস্ট মক সার্ভারে টেস্ট করো!",
            en: "Simulate upstream 200/500 responses and verify exact request headers locally with `MockServer::start().await`.",
          },
          lang: "rust",
          code: `use wiremock::matchers::{method, path};
use wiremock::{Mock, MockServer, ResponseTemplate};

async fn test_upstream_failure() {
    let server = MockServer::start().await;
    Mock::given(method("POST"))
        .and(path("/notify"))
        .respond_with(ResponseTemplate::new(503))
        .expect(1)
        .mount(&server)
        .await;

    let status = reqwest::Client::new()
        .post(format!("{}/notify", server.uri()))
        .send().await.unwrap().status();
    println!("upstream status = {}", status.as_u16());
}`,
          output: `upstream status = 503`,
          breakdown: [
            {
              bn: "কোনো ইন্টারনেট বা আসল API-কি ছাড়াই CI-তে ৫০০/৫০৩/টাইমআউট কেসগুলো শতভাগ নির্ভরযোগ্যভাবে টেস্ট করা যায়।",
              en: "Tests run offline in milliseconds and cleanly exercise failure paths like HTTP 503 or timeouts.",
            },
            {
              bn: "`.expect(1)` নিশ্চিত করে মক সার্ভারে ঠিক একবারই কল গিয়েছে।",
              en: "`.expect(1)` fails the test automatically if the client forgot to send or duplicated the request.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: ৩-স্টেজ `cargo-chef v0.1.79` Dockerfile (`debian:trixie-slim`)",
            en: "Step 4: Cached 3-Stage `cargo-chef` Dockerfile",
          },
          explain: {
            bn: "`chef` -> `planner` -> `builder` (`cargo chef cook --release`) -> `debian:trixie-slim` দিয়ে সুপার-ফাস্ট ক্যাশড বিল্ড ও ক্ষুদ্র ইমেজ!",
            en: "Keep dependency layers cached separately from `src/` edits and copy only the compiled binary into `debian:trixie-slim`.",
          },
          lang: "rust",
          code: `// Save as Dockerfile (three-stage cargo-chef v0.1.79):
// FROM lukemathwalker/cargo-chef:0.1.79-rust-1-trixie AS chef
// WORKDIR /app
//
// FROM chef AS planner
// COPY . .
// RUN cargo chef prepare --recipe-path recipe.json
//
// FROM chef AS builder
// COPY --from=planner /app/recipe.json recipe.json
// RUN cargo chef cook --release --recipe-path recipe.json
// COPY . .
// ENV SQLX_OFFLINE=true
// RUN cargo build --release --bin app
//
// FROM debian:trixie-slim AS runtime
// WORKDIR /app
// COPY --from=builder /app/target/release/app /usr/local/bin/app
// ENTRYPOINT ["/usr/local/bin/app"]`,
          output: `// Source-only edit skips cargo chef cook layer -> fast incremental Docker build!
// Final runtime image contains only /usr/local/bin/app on debian:trixie-slim`,
          breakdown: [
            {
              bn: "`Cargo.toml`/`Cargo.lock` না বদলালে Docker `cargo chef cook --release` লেয়ারটি পুরোপুরি ক্যাশ থেকে নেয়।",
              en: "Editing application source keeps the expensive dependency compilation layer 100% cached.",
            },
            {
              bn: "`debian:trixie-slim`-এ কোনো কম্পাইলার বা সোর্স কোড থাকে না — আক্রমণ-তল (attack surface) ও ইমেজ সাইজ দুটোই ছোট!",
              en: "The runtime stage ships zero compiler toolchain or source files, slashing both image size and attack surface.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "প্রোডাকশন হার্ডেনিংয়ের ৪টি গুরুত্বপূর্ণ API ও সতর্কতা",
          en: "4 Production Hardening APIs & Breaking Changes",
        },
        items: [
          {
            symbol: "SecretBox<T> (not Secret<T>)",
            context: { bn: "`secrecy 0.10.3`", en: "Secret wrapper migration" },
            meaning: {
              bn: "পুরোনো `Secret<T>` আর নেই — এখন `SecretBox<T>` ও `type SecretString = SecretBox<str>` ব্যবহার করতে হবে।",
              en: "Legacy `Secret<T>` was removed; always use `SecretBox<T>` or the `SecretString` alias.",
            },
          },
          {
            symbol: "ExposeSecret::expose_secret()",
            context: { bn: "সিক্রেট পড়ার নিয়ম", en: "Reading wrapped secrets" },
            meaning: {
              bn: "ভেতরের `&str` বা `&T` পড়ার একমাত্র স্পষ্ট পথ — অডিট ও কোড রিভিউয়ে সহজেই শনাক্ত করা যায়।",
              en: "The only sanctioned read path for `SecretBox<T>`, making secret usage trivially auditable.",
            },
          },
          {
            symbol: "phc::PasswordHash::new",
            context: { bn: "`argon2 0.6.0` ভেরিফিকেশন", en: "Parsing stored hashes" },
            meaning: {
              bn: "ডাটাবেস থেকে পাওয়া `$argon2id$...` স্ট্রিং পার্স করে ভেরিফাই করার জন্য সঠিক আধুনিক পাথ।",
              en: "Parses the stored PHC string with embedded salt and parameters prior to verification.",
            },
          },
          {
            symbol: "cargo chef cook --release",
            context: { bn: "`cargo-chef` builder স্টেজ", en: "Docker layer caching" },
            meaning: {
              bn: "`src/` কপি করার আগেই ডিপেন্ডেন্সিগুলো ক্যাশড লেয়ারে কম্পাইল করে রাখে।",
              en: "Pre-builds dependencies from `recipe.json` into a reusable Docker layer before compiling your crate.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "type SecretString = SecretBox<str>;",
          type: "Type alias (secrecy 0.10.3)",
          value: "Zeroizes UTF-8 bytes on Drop",
          explanation: {
            bn: "`From<String>` থাকায় `password_string.into()` লিখলেই সরাসরি `SecretString` হয়ে যায়।",
            en: "Converts seamlessly via `.into()` from `String` while guaranteeing redaction and zeroization.",
          },
        },
        {
          expr: "Argon2::default().hash_password(bytes)",
          type: "Result<PasswordHash, Error>",
          value: "$argon2id$v=19$...",
          explanation: {
            bn: "Argon2id v19 স্ট্যান্ডার্ড ও অটো-জেনারেটেড র‍্যান্ডম সল্ট দিয়ে PHC হ্যাশ তৈরি করে।",
            en: "Generates a salted Argon2id v19 PHC password hash with secure defaults.",
          },
        },
        {
          expr: "MockServer::start().await",
          type: "MockServer (wiremock 0.6.5)",
          value: "Ephemeral http://127.0.0.1:<port>",
          explanation: {
            bn: "প্রতিটি টেস্টের জন্য আলাদা লোকালহোস্ট সার্ভার খোলে এবং ড্রপ হলেই পরিষ্কারভাবে বন্ধ হয়।",
            en: "Starts a dedicated local mock HTTP server per test and shuts it down cleanly on drop.",
          },
        },
        {
          expr: "FROM debian:trixie-slim",
          type: "Dockerfile runtime stage",
          value: "Minimal glibc runtime (~75 MB)",
          explanation: {
            bn: "Rust-এর বিশাল বিল্ডার ইমেজ বাদ দিয়ে কেবল ফাইনাল বাইনারি ও অপরিহার্য CA সার্টিফিকেট রেখে ডিপ্লয় করো।",
            en: "Ships only your compiled binary plus CA certs instead of a multi-gigabyte Rust SDK image.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "প্রোডাকশন Rust-এ ৩টি মারাত্মক নিরাপত্তা ও বিল্ড ট্র্যাপ",
        en: "3 Critical Security & Build Traps in Production Rust",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: `secrecy 0.10.3`-এ পুরোনো `Secret<String>` ইমপোর্ট করা (`E0432`)",
            en: "Trap 1: Importing Legacy `Secret<T>` on `secrecy 0.10.3` (`E0432`)",
          },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `use secrecy::Secret; // Removed in secrecy 0.10!
struct Config { db_pass: Secret<String> }`,
          errorOutput: `error[E0432]: unresolved import \`secrecy::Secret\``,
          correctCode: `use secrecy::SecretString; // Alias for SecretBox<str>
struct Config { db_pass: SecretString }`,
          explanation: {
            bn: "`secrecy 0.10`-এ `Secret<T>`-এর বদলে `SecretBox<T>` ও `SecretString` ব্যবহার করো।",
            en: "Always migrate legacy `Secret<String>` annotations to `SecretString` (`SecretBox<str>`).",
          },
        },
        {
          title: {
            bn: "Trap 2: পাসওয়ার্ড যাচাইয়ে ইউজার আছে কি না তা ভিন্ন এরর মেসেজে জানিয়ে দেওয়া (Timing/Enumeration)",
            en: "Trap 2: Returning Distinct Errors for Unknown User vs Wrong Password",
          },
          severity: "security",
          lang: "rust",
          incorrectCode: `let Some(user) = find_user(&email).await else {
    return Err("no such email"); // Lets attackers enumerate valid accounts!
};`,
          errorOutput: `// Attacker maps every registered email + fast early return leaks timing signal`,
          correctCode: `// Always run a dummy Argon2 verify even if user is missing,
// and return the exact same "invalid credentials" error for both cases.`,
          explanation: {
            bn: "ইউজার না থাকলেও ডামি Argon2id হ্যাশ ভেরিফাই করে একই `401 invalid credentials` দাও — এতে অ্যাকাউন্ট এনুমারেশন ও টাইমিং অ্যাটাক উভয়ই কঠিন হয়!",
            en: "Equalize both error text and CPU work via a dummy PHC verification when the email does not exist.",
          },
        },
        {
          title: {
            bn: "Trap 3: `cargo-chef` ছাড়া `COPY . .` করে প্রতিবার সব ক্রেট রি-কম্পাইল করা",
            en: "Trap 3: Invalidating Docker Dependency Cache With Early `COPY . .`",
          },
          severity: "perf",
          lang: "rust",
          incorrectCode: `FROM rust:1-trixie
COPY . .
RUN cargo build --release # Recompiles 300+ crates on every 1-line edit!`,
          errorOutput: `// CI builds stall at 10-15 minutes per PR instead of ~20 seconds`,
          correctCode: `// Stage 1 (planner): cargo chef prepare --recipe-path recipe.json
// Stage 2 (builder): cargo chef cook --release --recipe-path recipe.json, THEN COPY . .
// Stage 3 (runtime): FROM debian:trixie-slim`,
          explanation: {
            bn: "সোর্স কোড কপি করার আগেই `cargo chef cook --release` চালালে ডিপেন্ডেন্সি ক্যাশ অক্ষত থাকে।",
            en: "Copy `recipe.json` and cook dependencies before copying application code to keep Docker layer caching effective.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "প্রোডাকশন ইনসাইট: `ca-certificates`, Non-Root User ও Idempotency Replay",
          en: "Production Insight: TLS Root Certs, Non-Root Containers & Idempotency Tables",
        },
        intro: {
          bn: "`debian:trixie-slim` ব্যবহারের সময় একটি ছোট ভুল করলে HTTPS রিকোয়েস্ট ফেল করে — ডিপ্লয়ের আগেই জেনে রাখো!",
          en: "Two final details keep hardened `debian:trixie-slim` services running smoothly on day one.",
        },
        blocks: [
          {
            title: { bn: "১. `ca-certificates` ও নন-রুট ইউজার", en: "1. Install `ca-certificates` & Run Non-Root" },
            body: {
              bn: "স্লিম ইমেজে ডিফল্টভাবে TLS CA সার্টিফিকেট থাকে না — তাই আউটবাউন্ড HTTPS-এর জন্য `apt-get install -y ca-certificates` দাও এবং `USER nobody` (বা কাস্টম নন-রুট ইউজার) দিয়ে বাইনারি চালাও।",
              en: "Install `ca-certificates` in the runtime image if your service makes outbound TLS calls, and drop root privileges via a dedicated non-root `USER`.",
            },
          },
          {
            title: { bn: "২. ট্রানজেকশনাল Idempotency টেবিল", en: "2. Transactional Idempotency Persistence" },
            body: {
              bn: "Postgres-এ `(user_id, idempotency_key)`-এর ওপর `PRIMARY KEY` বসিয়ে একই ট্রানজেকশনে অর্ডার ও HTTP স্ট্যাটাস/বডি সেভ করো। `INSERT ... ON CONFLICT DO NOTHING` করলে সমান্তরাল দুটি রিট্রাইয়েও ঠিক একটিই অর্ডার তৈরি হবে!",
              en: "Use a composite `PRIMARY KEY (user_id, idempotency_key)` with `ON CONFLICT DO NOTHING` inside the same Postgres transaction to guarantee atomic exactly-once effects across concurrent retries.",
            },
          },
        ],
        checklist: [
          { bn: "সব পাসওয়ার্ড Argon2id (`argon2 0.6.0`) দিয়ে `spawn_blocking`-এ হ্যাশ ও ভেরিফাই করা হয়েছে।", en: "Passwords use Argon2id (`argon2 0.6.0`) inside `tokio::task::spawn_blocking`." },
          { bn: "পাসওয়ার্ড ও টোকেন `secrecy 0.10.3` `SecretString`/`SecretBox<T>`-এ রাখা ও লগ থেকে লালিত।", en: "Secrets are wrapped in `secrecy 0.10.3` `SecretString`/`SecretBox<T>` and audited via `.expose_secret()`." },
          { bn: "স্টেট-চেঞ্জিং API রিট্রাই-সেফ (`Idempotency-Key` + DB unique constraint) ও `wiremock` টেস্টকৃত।", en: "Retry-sensitive mutations enforce idempotency keys and outbound clients are tested via `wiremock 0.6.5`." },
          { bn: "Docker ইমেজ ৩-স্টেজ `cargo-chef v0.1.79` + `debian:trixie-slim` (নন-রুট ইউজার ও `ca-certificates` সহ)।", en: "Container builds use 3-stage `cargo-chef v0.1.79` targeting non-root `debian:trixie-slim` with `ca-certificates`." },
        ],
      },
      practicePrompt: {
        title: {
          bn: "প্র্যাকটিস: `SecretString` ও `Idempotency-Key` যাচাইকৃত মক টেস্ট লেখো",
          en: "Practice: Test Bearer Secret Redaction + Retry Idempotency With `wiremock`",
        },
        prompt: {
          bn: "একটি `async fn send_payment(url: &str, token: SecretString, idem_key: &str)` লেখো এবং `wiremock 0.6.5` টেস্টে যাচাই করো যে `Authorization: Bearer ...` ও `Idempotency-Key` হেডার ঠিকভাবে পাঠানো হয়েছে এবং কল ঠিক একবার (`expect(1)`) হয়েছে!",
          en: "Write `async fn send_payment(url: &str, token: SecretString, idem_key: &str)` and write a `wiremock 0.6.5` test verifying both `Authorization: Bearer ...` and `Idempotency-Key` headers arrive with `.expect(1)`.",
        },
        hint: {
          bn: "`header(\"Authorization\", format!(\"Bearer {}\", token.expose_secret()))` ব্যবহার করে শুধু রিকোয়েস্ট বিল্ডারের সময় সিক্রেটটি এক্সপোজ করো।",
          en: "Call `.expose_secret()` strictly at the HTTP header call site and match it via `wiremock::matchers::header`.",
        },
        lang: "rust",
        sampleSolution: `use secrecy::{ExposeSecret, SecretString};

async fn send_payment(url: &str, token: SecretString, idem_key: &str) -> reqwest::Result<u16> {
    let resp = reqwest::Client::new()
        .post(url)
        .header("Authorization", format!("Bearer {}", token.expose_secret()))
        .header("Idempotency-Key", idem_key)
        .send()
        .await?;
    Ok(resp.status().as_u16())
}

#[cfg(test)]
mod tests {
    use super::*;
    use wiremock::matchers::{header, method, path};
    use wiremock::{Mock, MockServer, ResponseTemplate};

    #[tokio::test]
    async fn verifies_bearer_and_idempotency_headers() {
        let server = MockServer::start().await;
        Mock::given(method("POST"))
            .and(path("/pay"))
            .and(header("Authorization", "Bearer tok_test_123"))
            .and(header("Idempotency-Key", "order-42"))
            .respond_with(ResponseTemplate::new(201))
            .expect(1)
            .mount(&server)
            .await;

        let token: SecretString = String::from("tok_test_123").into();
        let status = send_payment(&format!("{}/pay", server.uri()), token, "order-42")
            .await
            .unwrap();
        assert_eq!(status, 201);
    }
}`,
      },
      nextBridge: {
        text: {
          bn: "Tier 3 সম্পন্ন! তুমি এখন নিরাপদ Rust সার্ভিস, Tokio, Axum `0.8`, SQLx ও প্রোডাকশন হার্ডেনিংয়ে দক্ষ। এবার Tier 4-এ (`Top 1% Internals`) প্রবেশ করো — প্রথম অধ্যায়ে **`unsafe` Rust, Soundness ও Miri**!",
          en: "Tier 3 complete! You can now build and harden production async Rust web services. Enter **Tier 4 (Top 1% Internals)** next, starting with **`unsafe` Rust, Soundness & Miri**.",
        },
        nextSlug: "rust-unsafe-soundness-miri",
        nextTitle: {
          bn: "Unsafe Rust, Soundness & Miri (`cargo +nightly miri test`)",
          en: "Unsafe Rust, Soundness & Miri (`cargo +nightly miri test`)",
        },
      },
    },
  },
];

