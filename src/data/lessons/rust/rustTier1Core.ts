import type { LessonData } from "@/types/content";

export const RUST_TIER1_LESSONS: LessonData[] = [
  // =========================================================================
  // LESSON 43: Structs, Methods, Algebraic Enums, Option<T> & Pattern Matching
  // =========================================================================
  {
    slug: "rust-structs-methods-enums",
    stageId: 1,
    order: 43,
    rustCurriculumTier: 1,
    codeMode: "rust-only",
    title: {
      bn: "Structs, `impl` Methods, Algebraic Enums ও `Option<T>` — `null`-বিহীন ডোমেইন মডেলিং",
      en: "Structs, `impl` Methods, Algebraic Enums & `Option<T>` — Null-Free Domain Modeling",
    },
    shortTitle: {
      bn: "Structs, Enums & Option",
      en: "Structs, Enums & Option",
    },
    summary: {
      bn: "Named, tuple ও unit `struct`, `impl` মেথডে `&self`/`&mut self`/`self` রিসিভার, ডেটা-বহনকারী Algebraic `enum`, `Option<T>` দিয়ে বিলিয়ন-ডলার `null` বাগ নির্মূল, এবং exhaustive `match`, `if let` ও `let...else` শেখো।",
      en: "Master named, tuple, and unit structs, `impl` receivers (`&self`, `&mut self`, `self`), data-carrying algebraic enums, killing the billion-dollar `null` mistake with `Option<T>`, plus exhaustive `match`, `if let`, and `let...else`.",
    },
    readMinutes: 17,
    difficulty: "Intermediate",
    prerequisites: ["rust-functions-ownership-move"],
    whyItMatters: {
      bn: "বড় সফটওয়্যারে বেশিরভাগ বাগ আসে 'অবৈধ স্টেট' তৈরি হওয়া থেকে — যেমন একজন ইউজার লগ-আউট অবস্থায় অথচ তার `session_token` নন-নাল, অথবা `null` রেফারেন্স চেক করতে ভুলে গিয়ে প্রোডাকশনে ক্র্যাশ। Rust-এর `struct` (AND টাইপ) আর ডেটা-বহনকারী `enum` (OR টাইপ) একসাথে ব্যবহার করে অবৈধ স্টেটকে কম্পাইল-টাইমেই অসম্ভব (unrepresentable) করে ফেলা যায়।",
      en: "Most production bugs come from representable illegal states—a logged-out user holding a token, or an unchecked `null` pointer crashing at 3 AM. Combining Rust `struct`s (product types) and data-carrying `enum`s (sum types) lets you make invalid states unrepresentable at compile time.",
    },
    mentalModel: {
      heading: {
        bn: "`struct` মানে AND (সবগুলো একসাথে), `enum` মানে XOR (ঠিক যেকোনো একটি + তার নিজস্ব ডেটা)",
        en: "`struct` Means AND (All Fields Together); `enum` Means XOR (Exactly One Variant + Its Payload)",
      },
      paragraphs: [
        {
          bn: "একটি **`struct`** হলো **Product Type** — প্রতিটি ফিল্ড একসাথে মেমোরিতে থাকে। Rust-এ তিন রকম `struct` আছে: **Named-field struct** (`struct User { id: u64, active: bool }`), **Tuple struct** (`struct UserId(u64);` — নিউটাইপ প্যাটার্নে দারুণ কাজে লাগে যাতে `UserId` আর `OrderId` ভুল করে অদলবদল না হয়), এবং **Unit-like struct** (`struct Verified;` — শূন্য বাইট সাইজ, মার্কার হিসেবে ব্যবহৃত)।",
          en: "A **`struct`** is a **product type**—every field lives together in memory. Rust gives you three flavors: **named-field structs** (`struct User { id: u64, active: bool }`), **tuple structs** (`struct UserId(u64);`—ideal for zero-cost newtypes so you never mix up a `UserId` with an `OrderId`), and **unit-like structs** (`struct Verified;`—zero bytes, useful as type-level markers).",
        },
        {
          bn: "Rust-এ ডেটা আর আচরণ আলাদা থাকে: ফিল্ড থাকে `struct`-এ, আর মেথড থাকে **`impl`** ব্লকে। মেথডের প্রথম প্যারামিটারই ঠিক করে ওনারশিপের নিয়ম: **`&self`** (শুধু পড়বে), **`&mut self`** (ভেতরের ফিল্ড বদলাবে), আর **`self`** (ভ্যালুটিকে পুরোপুরি consume/move করে নেবে — যেমন কানেকশন বন্ধ করা বা টাইপ কনভার্ট করা)। যে ফাংশনে `self` থাকে না (যেমন `Self::new(...)`), তাকে **associated function** বলে।",
          en: "Rust separates layout from behavior: fields live in `struct`, while methods live in **`impl`** blocks. The receiver parameter declares ownership intent explicitly: **`&self`** borrows read-only, **`&mut self`** borrows mutably, and **`self`** consumes the value by move (ideal for state transitions or closing handles). Functions without `self` (like `Self::new(...)`) are **associated functions**.",
        },
        {
          bn: "Rust-এর **`enum`** C বা C#-এর সাধারণ ইন্টিজার লিস্ট নয় — এটি একটি **Algebraic Data Type (Tagged Union / Sum Type)**। প্রতিটি ভ্যারিয়েন্ট আলাদা ধরনের ডেটা বহন করতে পারে! তাই Rust-এ `null` নেই; কোনো মান থাকতেও পারে নাও থাকতে পারে তা প্রকাশ করা হয় **`Option<T>`** (`Some(T)` অথবা `None`) দিয়ে। আর **`match`** এক্সপ্রেশন **exhaustive** — একটি ভ্যারিয়েন্ট বাদ দিলেই `rustc` কম্পাইল আটকে দেয়।",
          en: "A Rust **`enum`** is not a list of integers—it is an **algebraic data type (tagged union / sum type)** where every variant can carry its own typed payload. That is why Rust has no `null`: optionality is encoded in **`Option<T>`** (`Some(T)` or `None`). Because **`match`** is strictly **exhaustive**, forgetting a variant or failing to handle `None` is a compile-time error.",
        },
      ],
      analogy: {
        bn: "একটি পার্সেলের গায়ে লাগানো ঠিকানা কার্ড হলো `struct` (নাম, ফোন, ঠিকানা — সবই থাকতে হবে)। আর পার্সেলের স্ট্যাটাস হলো `enum`: `Pending` (কোনো অতিরিক্ত ডেটা নেই), `Shipped { tracking_id }` (শুধু শিপ হলেই ট্র্যাকিং আইডি থাকবে!), অথবা `Delivered(timestamp)`। শিপ না হওয়া পার্সেলে ট্র্যাকিং আইডি `null` রাখার কোনো সুযোগই নেই!",
        en: "A shipping label is a `struct` (recipient, phone, and address must all exist together). The shipment state is an `enum`: `Pending` (no payload), `Shipped { tracking_id }` (tracking ID exists *only* once shipped), or `Delivered(timestamp)`. You can never have a `Pending` parcel with a stray `null` tracking number.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: `struct Session { token: String }` এর ওপর `fn close(self) -> String { self.token }` মেথড কল করার পর তুমি যদি আবার `println!(\"{}\", session.token);` লেখো, তাহলে কী ঘটবে?",
        en: "Predict first: given `struct Session { token: String }` and `fn close(self) -> String { self.token }`, what happens if you call `session.close()` and then try `println!(\"{}\", session.token);`?",
      },
      answer: {
        bn: "কম্পাইল এরর (**`E0382`: borrow of moved value**)! কারণ `close(self)` মেথডটি `&self` নয়, বরং বাই-ভ্যালু **`self`** নিয়েছে — অর্থাৎ `session` পুরোপুরি move হয়ে consume হয়ে গেছে। ফলে বন্ধ হয়ে যাওয়া সেশন ভুলেও আর ব্যবহার করা যাবে না!",
        en: "A compile error (**`E0382`: borrow of moved value**)! Because `close(self)` takes **`self`** by value rather than `&self`, it consumes `session` on the spot—making use-after-close impossible at compile time.",
      },
    },
    visualizerId: "rust-ownership-move",
    visualizerIntro: {
      bn: "নিচের Rust Ownership ভিজ্যুয়ালাইজারে খেয়াল করো কীভাবে স্ট্রাক্ট ভ্যালু move হয় (`self`) বনাম ধার দেওয়া হয় (`&self` / `&mut self`), এবং কীভাবে ডিসক্রিমিন্যান্ট ট্যাগসহ `enum` মেমোরিতে সাজানো থাকে।",
      en: "Inspect the Rust Ownership visualizer below to see the difference between moving a struct (`self`), borrowing it (`&self` / `&mut self`), and how ownership rules apply to struct fields and enum payloads.",
    },
    codeExample: {
      title: {
        bn: "অর্ডার স্টেট মেশিন: `struct`, `impl`, Algebraic `enum`, `Option<T>` ও `let...else`",
        en: "Order State Machine: `struct`, `impl`, Algebraic `enum`, `Option<T>` & `let...else`",
      },
      description: {
        bn: "named struct, tuple newtype, `&self`/`&mut self`/`self` মেথড, ডেটা-বহনকারী `enum`, `Option<T>`, `match`, `if let`, ও `let...else` একসাথে একটি রানএবল Rust প্রোগ্রামে।",
        en: "A complete runnable Rust program demonstrating named structs, tuple newtypes, all three `self` receivers, data-carrying enums, `Option<T>`, exhaustive `match`, `if let`, and `let...else`.",
      },
      c: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
// C requires manual tagged unions (enum tag + union payload) without compiler checks.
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
        code: `#[derive(Debug, Clone, Copy, PartialEq, Eq)]
struct OrderId(u64); // Tuple struct (newtype pattern)

#[derive(Debug)]
enum OrderStatus {
    Pending,
    Shipped { carrier: String, tracking: String },
    Delivered { signed_by: String },
    Cancelled { reason: String },
}

#[derive(Debug)]
struct Order {
    id: OrderId,
    total_cents: u64,
    coupon: Option<String>,
    status: OrderStatus,
}

impl Order {
    // Associated function (constructor convention)
    fn new(id: u64, total_cents: u64, coupon: Option<String>) -> Self {
        Self {
            id: OrderId(id),
            total_cents,
            coupon,
            status: OrderStatus::Pending,
        }
    }

    // &self: read-only borrow
    fn summary(&self) -> String {
        let state = match &self.status {
            OrderStatus::Pending => String::from("awaiting dispatch"),
            OrderStatus::Shipped { carrier, tracking } => {
                format!("via {carrier} (#{tracking})")
            }
            OrderStatus::Delivered { signed_by } => {
                format!("signed by {signed_by}")
            }
            OrderStatus::Cancelled { reason } => {
                format!("cancelled: {reason}")
            }
        };
        format!("Order #{} ({} cents) -> {}", self.id.0, self.total_cents, state)
    }

    // &mut self: in-place mutation
    fn ship(&mut self, carrier: &str, tracking: &str) {
        self.status = OrderStatus::Shipped {
            carrier: carrier.to_string(),
            tracking: tracking.to_string(),
        };
    }

    // self: consumes the Order so it cannot be modified after archival
    fn archive(self) -> OrderId {
        println!("Archiving order #{} permanently.", self.id.0);
        self.id
    }
}

fn describe_coupon(order: &Order) -> String {
    // let...else handles the None early-exit cleanly without nesting
    let Some(code) = order.coupon.as_deref() else {
        return String::from("No coupon applied");
    };
    format!("Coupon applied: {code}")
}

fn main() {
    let mut order = Order::new(1042, 4990, Some(String::from("RUST10")));
    println!("{}", order.summary());
    println!("{}", describe_coupon(&order));

    order.ship("FastPost", "FP-8831");
    if let OrderStatus::Shipped { tracking, .. } = &order.status {
        println!("Tracking active: {tracking}");
    }
    println!("{}", order.summary());

    let archived_id = order.archive();
    // order.summary(); // Compile error E0382: value borrowed after move!
    println!("Archived ID: {:?}", archived_id);
}`,
        note: {
          bn: "খেয়াল করো: `order.archive()` বাই-ভ্যালু `self` নেওয়ার পর `order` আর ব্যবহার করা যায় না; `OrderStatus::Shipped` শুধু শিপ হলেই `tracking` রাখে; আর `let Some(code) = ... else` নেস্টিং ছাড়াই `None` সামলায়!",
          en: "Notice how `archive(self)` makes post-archive use a compile error, `OrderStatus::Shipped` binds `tracking` strictly to the shipped state, and `let...else` eliminates rightward drift for `Option`.",
        },
        runCmd: "cargo run",
      },
      csharp: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
// C# approximates Rust enums with sealed abstract records and switch expressions.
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
        title: { bn: "তিন রকম `struct` দিয়ে পরিষ্কার টাইপ ডিজাইন", en: "Model data precisely with three `struct` forms" },
        detail: {
          bn: "Named struct দিয়ে ডোমেইন ডেটা, Tuple struct (`struct Email(String)`) দিয়ে জিরো-কস্ট নিউটাইপ, এবং Unit struct দিয়ে মার্কার টাইপ বানাও।",
          en: "Use named structs for domain records, tuple structs for zero-cost newtype safety, and unit structs for zero-sized markers.",
        },
      },
      {
        title: { bn: "`&self`, `&mut self`, `self` — মেথড সিগনেচারেই ওনারশিপ চুক্তি", en: "`&self`, `&mut self`, and `self` encode ownership in the API" },
        detail: {
          bn: "পড়ার জন্য `&self`, বদলানোর জন্য `&mut self`, আর অবজেক্ট কনজিউম বা কনভার্ট করতে `self` নাও।",
          en: "Borrow immutably with `&self`, mutate with `&mut self`, and consume one-shot values or builders with `self`.",
        },
      },
      {
        title: { bn: "Algebraic `enum` + `Option<T>` বিলিয়ন-ডলার `null` বাগ বন্ধ করে", en: "Algebraic enums + `Option<T>` eliminate `null` bugs" },
        detail: {
          bn: "অনুপস্থিত মান বোঝাতে `Option<T>` ব্যবহার করলে কম্পাইলার `None` কেস হ্যান্ডেল না করা পর্যন্ত কোড রান করতে দেয় না।",
          en: "Encoding absence as `Option<T>` forces every caller to explicitly handle `None` before touching the inner `T`.",
        },
      },
      {
        title: { bn: "`match`, `if let`, এবং `let...else` — পরিস্থিতি অনুযায়ী টুল বেছে নাও", en: "Pick `match`, `if let`, or `let...else` for the right flow" },
        detail: {
          bn: "সব ভ্যারিয়েন্ট হ্যান্ডেল করতে `match`, মাত্র একটি ভ্যারিয়েন্ট দেখতে `if let`, আর `None`/ভুল কেসে দ্রুত রিটার্ন করতে `let...else` ব্যবহার করো।",
          en: "Use `match` for exhaustive branching, `if let` when only one variant matters, and `let...else` for flat early-exit guards.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "অনুপস্থিত মান (Nullability)", en: "Missing Values (Nullability)" },
        c: { bn: "`NULL` পয়েন্টার — চেক ভুললে সেগমেন্টেশন ফল্ট", en: "`NULL` pointer; missing checks cause segfaults / UB" },
        rust: { bn: "`Option<T>` — কম্পাইল-টাইমে বাধ্যতামূলক হ্যান্ডলিং, নাল-পয়েন্টার অপটিমাইজেশনসহ জিরো ওভারহেড", en: "`Option<T>` with mandatory compile-time handling and niche optimization (zero overhead for references)" },
        csharp: { bn: "Nullable reference types (`T?`) ওয়ার্নিং দেয়, তবু রানটাইমে `NullReferenceException` সম্ভব", en: "Nullable reference types (`T?`) emit warnings, yet `NullReferenceException` remains possible at runtime" },
      },
      {
        label: { bn: "Tagged Union / Sum Type", en: "Tagged Union / Sum Type" },
        c: { bn: "ম্যানুয়াল `enum` ট্যাগ + `union` — ভুল মেম্বার পড়লে UB", en: "Manual `enum` tag + `union`; reading the wrong field is UB" },
        rust: { bn: "নেটিভ `enum` + exhaustive `match` — ভুল পেলোড পড়া অসম্ভব", en: "First-class `enum` + exhaustive `match`; impossible to read wrong payload" },
        csharp: { bn: "নেটিভ sum type নেই; `abstract record` + `switch` দিয়ে অনুকরণ করতে হয়", en: "No native sum types yet; modeled via `abstract record` hierarchies + `switch`" },
      },
      {
        label: { bn: "ডেটা ও মেথডের সম্পর্ক", en: "Data & Method Organization" },
        c: { bn: "`struct` + ফ্রি ফাংশন (কোনো মেথড সিনট্যাক্স নেই)", en: "`struct` + free functions (no method syntax)" },
        rust: { bn: "`struct`/`enum` + একাধিক `impl` ব্লক (ইনহেরিট্যান্স নয়, কম্পোজিশন)", en: "`struct`/`enum` + multiple `impl` blocks (composition, no class inheritance)" },
        csharp: { bn: "`class`/`struct`/`record`-এর ভেতর ফিল্ড, প্রপার্টি ও মেথড একসাথে", en: "Fields, properties, and methods bundled inside `class`/`struct`/`record`" },
      },
    ],
    quiz: [
      {
        id: "rs-t1-l1-q1",
        question: {
          bn: "একটি `impl` ব্লকে কোন মেথড সিগনেচারটি কল করার পর মূল `struct` ভ্যালুটি consume (move) হয়ে যায় এবং পরে আর ব্যবহার করা যায় না?",
          en: "Which method receiver in an `impl` block consumes (moves) the `struct` instance so callers can no longer use it afterward?",
        },
        options: [
          { bn: "`fn finish(&self)`", en: "`fn finish(&self)`" },
          { bn: "`fn finish(&mut self)`", en: "`fn finish(&mut self)`" },
          { bn: "`fn finish(self)`", en: "`fn finish(self)`" },
          { bn: "`fn finish() -> Self`", en: "`fn finish() -> Self`" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "বাই-ভ্যালু `self` রিসিভারটি কলকারীর কাছ থেকে পুরো ওনারশিপ নিয়ে নেয়। ফলে মেথডটি শেষ হলে (রিটার্ন না করলে) ভ্যালুটি ড্রপ হয়ে যায় এবং পরে ব্যবহার করলে `E0382` দেয়।",
          en: "Taking `self` by value moves ownership into the method, preventing any subsequent use of the original variable (enforcing one-shot transitions at compile time).",
        },
      },
      {
        id: "rs-t1-l1-q2",
        question: {
          bn: "`let u2 = User { email: String::from(\"b@x.com\"), ..u1 };` (struct update syntax) লেখার পর যদি `u1`-এ `username: String` এবং `active: bool` থাকে, তাহলে কোনটি সত্য?",
          en: "After `let u2 = User { email: String::from(\"b@x.com\"), ..u1 };` where `User` has `username: String` and `active: bool`, which statement is true?",
        },
        options: [
          { bn: "`u1` সম্পূর্ণ অক্ষত থাকে কারণ `..u1` সব ফিল্ড ক্লোন করে", en: "`u1` stays completely usable because `..u1` clones every field" },
          { bn: "`u1.username` move হয়ে গেছে বলে পুরো `u1` আর ব্যবহার করা যাবে না, তবে `u1.email` ও `u1.active` এখনো বৈধ", en: "`u1.username` was moved so `u1` as a whole cannot be used, though `u1.email` and `u1.active` remain valid" },
          { bn: "এটি রানটাইমে প্যানিক করে", en: "It panics at runtime due to double free" },
          { bn: "struct update syntax শুধু `Copy` টাইপেই কাজ করে", en: "Struct update syntax only compiles when every field is `Copy`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Struct update syntax (`..u1`) `=` অ্যাসাইনমেন্টের মতোই কাজ করে: নন-`Copy` ফিল্ড (`username: String`) move হয়, আর `Copy` ফিল্ড (`active: bool`) কপি হয়।",
          en: "Struct update syntax moves any non-`Copy` fields pulled from `u1` (`username`), partially moving `u1`, while leaving untouched fields (`email`) and `Copy` fields (`active`) valid.",
        },
      },
      {
        id: "rs-t1-l1-q3",
        question: {
          bn: "Rust-এ `Option<&T>` এর মেমোরি সাইজ সাধারণত একটি সাধারণ `&T` রেফারেন্সের সমান (৮ বাইট, ৬৪-বিটে) হয় কেন?",
          en: "Why does `Option<&T>` have the exact same memory size as a plain `&T` (8 bytes on 64-bit) instead of needing an extra tag byte?",
        },
        options: [
          { bn: "কারণ `Option` হিপে বরাদ্দ হয়", en: "Because `Option` is heap-allocated" },
          { bn: "Null-pointer / niche optimization: `&T` কখনোই `0` হতে পারে না, তাই কম্পাইলার `0` বিট-প্যাটার্নটি `None` বোঝাতে ব্যবহার করে", en: "Null-pointer / niche optimization: since `&T` can never be `0`, the compiler reuses the `0` bit pattern to represent `None`" },
          { bn: "কারণ `Option<&T>` রানটাইমে ডাইনামিক ডিসপ্যাচ ব্যবহার করে", en: "Because `Option<&T>` uses dynamic dispatch at runtime" },
          { bn: "`Option<&T>` আসলে ১৬ বাইট জায়গা নেয়", en: "`Option<&T>` actually occupies 16 bytes" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "রেফারেন্স `&T` কখনো নাল হতে পারে না — এই অব্যবহৃত `0` ভ্যালুটিকেই (niche) `rustc` `None` হিসেবে কাজে লাগায়, তাই কোনো অতিরিক্ত ট্যাগ বাইট লাগে না।",
          en: "Because Rust guarantees `&T` is always non-null, the compiler exploits that unused `0` niche to encode `None` with zero space overhead.",
        },
      },
      {
        id: "rs-t1-l1-q4",
        question: {
          bn: "`let Some(port) = parse_port(arg) else { ... };` স্টেটমেন্টের `else` ব্লক সম্পর্কে Rust কম্পাইলারের বাধ্যতামূলক নিয়ম কী?",
          en: "What strict rule does the Rust compiler enforce on the `else` block of `let Some(port) = parse_port(arg) else { ... };`?",
        },
        options: [
          { bn: "`else` ব্লকে অবশ্যই একটি ডিফল্ট `port` ভ্যালু রিটার্ন করতে হবে", en: "The `else` block must evaluate to a fallback `port` value" },
          { bn: "`else` ব্লকটি অবশ্যই diverge (`!` টাইপ) করতে হবে — অর্থাৎ `return`, `break`, `continue`, বা `panic!` দিয়ে নিয়ন্ত্রণ বের করে দিতে হবে", en: "The `else` block must diverge (type `!`) via `return`, `break`, `continue`, or `panic!`" },
          { bn: "`else` ব্লক খালি রাখা যায়", en: "The `else` block may be empty `{}`" },
          { bn: "`let...else` শুধু `Result` এর সাথে কাজ করে, `Option` এর সাথে নয়", en: "`let...else` works only with `Result`, not `Option`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`let...else`-এর পরের লাইনে `port` ভ্যারিয়েবলটি নিশ্চিতভাবে বাইন্ড থাকতে হবে; তাই প্যাটার্ন না মিললে `else` ব্লককে অবশ্যই বর্তমান ব্লক থেকে বেরিয়ে (`return`/`break`/`continue`/`panic!`) যেতে হবে।",
          en: "For `port` to be guaranteed initialized in the outer scope, the `else` branch must never fall through—it must diverge (`!`).",
        },
      },
      {
        id: "rs-t1-l1-q5",
        question: {
          bn: "একটি `enum Payment { Cash, Card { last4: String } }` ভ্যালুতে শুধু `Card` হলে `last4` প্রিন্ট করতে চাই, কিন্তু `payment` এর ওনারশিপ হারাতে চাই না। কোনটি সঠিক?",
          en: "Given `payment: Payment` where `enum Payment { Cash, Card { last4: String } }`, how do you print `last4` without moving ownership out of `payment`?",
        },
        options: [
          { bn: "`if let Payment::Card { last4 } = payment { println!(\"{last4}\"); }`", en: "`if let Payment::Card { last4 } = payment { println!(\"{last4}\"); }`" },
          { bn: "`if let Payment::Card { last4 } = &payment { println!(\"{last4}\"); }`", en: "`if let Payment::Card { last4 } = &payment { println!(\"{last4}\"); }`" },
          { bn: "`match payment { Payment::Card { last4 } => println!(\"{last4}\") }`", en: "`match payment { Payment::Card { last4 } => println!(\"{last4}\") }`" },
          { bn: "`payment.Card.last4`", en: "`payment.Card.last4`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`&payment`-এর ওপর ম্যাচ করলে match ergonomics স্বয়ংক্রিয়ভাবে `last4`-কে `&String` হিসেবে ধার দেয়, ফলে `payment` move হয় না। প্রথম অপশনটি `last4: String` move করে নিত, আর তৃতীয়টি `Cash` বাদ দেওয়ায় non-exhaustive।",
          en: "Matching on `&payment` borrows `last4` as `&String` via match ergonomics, keeping `payment` intact. Matching on `payment` by value moves `last4`.",
        },
      },
    ],
    furtherReading: [
      {
        title: "The Rust Programming Language — Chapter 5: Using Structs",
        author: "Steve Klabnik & Carol Nichols",
        section: { bn: "Defining structs, tuple/unit structs & impl method syntax", en: "Defining structs, tuple/unit structs & impl method syntax" },
        isFree: true,
        url: "https://doc.rust-lang.org/book/ch05-00-structs.html",
      },
      {
        title: "The Rust Programming Language — Chapter 6: Enums and Pattern Matching",
        author: "Steve Klabnik & Carol Nichols",
        section: { bn: "Algebraic enums, Option<T>, match & if let", en: "Algebraic enums, Option<T>, match & if let" },
        isFree: true,
        url: "https://doc.rust-lang.org/book/ch06-00-enums.html",
      },
      {
        title: "The Rust Reference — let-else statements",
        author: "The Rust Project Developers",
        section: { bn: "Refutable patterns and diverging else blocks", en: "Refutable patterns and diverging else blocks" },
        isFree: true,
        url: "https://doc.rust-lang.org/reference/statements.html#let-statements",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "Struct, Enum ও Pattern Matching-এর ৫টি মূল পরিভাষা",
          en: "5 Core Terms Behind Rust Data Modeling",
        },
        intro: {
          bn: "Rust-এ OOP ক্লাস হায়ারার্কি নেই — তার বদলে এই ৫টি কনসেপ্ট দিয়েই নিরাপদ ও দ্রুতগতির ডোমেইন মডেল তৈরি হয়।",
          en: "Rust skips class inheritance altogether; real-world Rust domain models rely on these five building blocks.",
        },
        terms: [
          {
            term: "Product Type (struct)",
            meaning: {
              bn: "এমন টাইপ যেখানে প্রতিটি ফিল্ড একসাথে উপস্থিত থাকে (ফিল্ড A AND ফিল্ড B)।",
              en: "A composite type where every declared field exists simultaneously (Field A AND Field B).",
            },
          },
          {
            term: "Sum Type (enum)",
            meaning: {
              bn: "Tagged union যেখানে ঠিক একটি ভ্যারিয়েন্ট সক্রিয় থাকে (ভ্যারিয়েন্ট A XOR ভ্যারিয়েন্ট B), এবং প্রতিটির নিজস্ব পেলোড থাকতে পারে।",
              en: "A tagged union where exactly one variant is active at a time (Variant A XOR Variant B), each able to carry typed data.",
            },
          },
          {
            term: "Newtype Pattern",
            meaning: {
              bn: "একটি সিঙ্গেল-ফিল্ড tuple struct (`struct Meters(f64);`) যা রানটাইম খরচ ছাড়াই কম্পাইল-টাইমে ইউনিট বা আইডি আলাদা রাখে।",
              en: "A single-field tuple struct (`struct Meters(f64);`) giving compile-time type distinction with zero runtime overhead.",
            },
          },
          {
            term: "Option<T>",
            meaning: {
              bn: "স্ট্যান্ডার্ড লাইব্রেরির `enum Option<T> { None, Some(T) }` — যা Rust-এ `null`-এর নিরাপদ বিকল্প।",
              en: "Standard library `enum Option<T> { None, Some(T) }` representing optional presence without null pointers.",
            },
          },
          {
            term: "Exhaustiveness",
            meaning: {
              bn: "`match` এক্সপ্রেশনে সব সম্ভাব্য ভ্যারিয়েন্ট কাভার করার কম্পাইলার গ্যারান্টি — একটি বাদ দিলেই কম্পাইল এরর।",
              en: "The compiler guarantee that a `match` covers every possible variant, preventing unhandled-case bugs.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "ভুল পদ্ধতি: ফ্ল্যাট `struct` ও ম্যাজিক ফ্ল্যাগ দিয়ে স্টেট মডেলিং",
          en: "Anti-Pattern: Boolean Flags & Sentinel Fields in a Flat `struct`",
        },
        intro: {
          bn: "C বা পুরোনো কোডের অভ্যাসে অনেকে একটি ফ্ল্যাট `struct`-এ অনেকগুলো `Option` ও বুলিয়ান ফ্ল্যাগ রাখে — ফলে পরস্পরবিরোধী অবৈধ স্টেট তৈরি হয়ে যায়!",
          en: "Modeling distinct lifecycle states with boolean flags and optional fields lets impossible combinations slip straight into memory.",
        },
        lang: "rust",
        code: `#[derive(Debug)]
struct Connection {
    is_connected: bool,
    socket_fd: i32,          // -1 means "not connected" (sentinel!)
    error_message: String,   // empty means "no error"
}

fn main() {
    // Impossible state: claims connected, yet fd is -1 and has an error!
    let broken = Connection {
        is_connected: true,
        socket_fd: -1,
        error_message: String::from("DNS timeout"),
    };
    println!("Broken state compiled cleanly: {:?}", broken);
}`,
        output: `Broken state compiled cleanly: Connection { is_connected: true, socket_fd: -1, error_message: "DNS timeout" }`,
        whyItFailed: [
          {
            bn: "`is_connected: true` অথচ `socket_fd: -1` এবং `error_message` ভর্তি — কম্পাইলার এই অযৌক্তিক অবস্থা আটকাতে পারেনি।",
            en: "The compiler happily allowed `is_connected: true` alongside `socket_fd: -1` and a populated error string.",
          },
          {
            bn: "ম্যাজিক নাম্বার `-1` ও খালি স্ট্রিং চেক করতে প্রতিটি ফাংশনে বারবার `if` লিখতে হয়, আর একটা চেক ভুললেই বাগ ঘটে।",
            en: "Every caller must remember magic sentinels (`-1`, empty string), scattering fragile defensive checks across the codebase.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: Named, Tuple ও Unit Struct তৈরি ও Struct Update Syntax",
            en: "Step 1: Named, Tuple & Unit Structs + Update Syntax",
          },
          explain: {
            bn: "প্রথমে তিন ধরনের `struct` এবং ফিল্ড ইনিশিয়ালাইজেশন শর্টহ্যান্ড ও `..base` সিনট্যাক্স দেখো।",
            en: "Define domain types with named structs, enforce ID safety with a tuple struct, and copy shared fields concisely with `..base`.",
          },
          lang: "rust",
          code: `#[derive(Debug, Clone, Copy)]
struct Port(u16); // Tuple struct newtype

struct TlsEnabled; // Unit-like struct (0 bytes)

#[derive(Debug)]
struct ServerConfig {
    host: String,
    port: Port,
    max_conns: u32,
}

fn main() {
    let host = String::from("127.0.0.1");
    let primary = ServerConfig { host, port: Port(8080), max_conns: 512 };
    let secondary = ServerConfig {
        host: String::from("0.0.0.0"),
        port: Port(8443),
        ..primary // Copies max_conns (Copy), does not move primary.host
    };
    let _marker = TlsEnabled;
    println!("Primary: {:?} | Secondary: {:?}", primary.port, secondary);
}`,
          output: `Primary: Port(8080) | Secondary: ServerConfig { host: "0.0.0.0", port: Port(8443), max_conns: 512 }`,
          breakdown: [
            {
              bn: "ভ্যারিয়েবল ও ফিল্ডের নাম একই (`host`) হলে `host: host` না লিখে শুধু `host` লেখা যায় (field init shorthand)।",
              en: "When a local variable shares a field name (`host`), field init shorthand avoids repeating `host: host`.",
            },
            {
              bn: "`secondary` নিজের `host` দিয়েছে, তাই `..primary` কেবল `Copy` ফিল্ড `max_conns` কপি করেছে — ফলে `primary` অক্ষত আছে!",
              en: "Because `secondary` supplied its own `host`, `..primary` only copied `max_conns`, leaving `primary` usable.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: `impl` ব্লকে `&self`, `&mut self` ও `self` মেথড",
            en: "Step 2: `impl` Methods With `&self`, `&mut self`, and `self`",
          },
          explain: {
            bn: "একটি সিম্পল বিল্ডার বা কাউন্টার টাইপে তিন ধরনের রিসিভারের পার্থক্য হাতে-কলমে দেখো।",
            en: "Contrast reading (`&self`), mutating (`&mut self`), and consuming (`self`) in one `impl` block.",
          },
          lang: "rust",
          code: `struct Meter {
    label: String,
    count: u64,
}

impl Meter {
    fn new(label: &str) -> Self {
        Self { label: label.to_string(), count: 0 }
    }

    fn current(&self) -> u64 {
        self.count
    }

    fn record(&mut self, delta: u64) {
        self.count += delta;
    }

    fn finalize(self) -> (String, u64) {
        (self.label, self.count) // Moves fields out; Meter is consumed
    }
}

fn main() {
    let mut m = Meter::new("http_requests");
    m.record(3);
    m.record(7);
    println!("Live count: {}", m.current());
    let (name, total) = m.finalize();
    println!("Final report -> {name}: {total}");
}`,
          output: `Live count: 10
Final report -> http_requests: 10`,
          breakdown: [
            {
              bn: "`Meter::new` হলো associated function (`::` দিয়ে কল হয়), আর `m.record(3)` হলো মেথড (`.` দিয়ে কল হয় এবং অটো-রেফারেন্সিং পায়)।",
              en: "`Meter::new` is called with `::`, while `.record(3)` automatically borrows `&mut m` via Rust's automatic referencing.",
            },
            {
              bn: "`finalize(self)` ওনারশিপ নিয়ে নেয়, তাই রিপোর্ট জেনারেট হওয়ার পর `m.record(1)` আর কম্পাইলই হবে না।",
              en: "`finalize(self)` consumes `m`, guaranteeing no stale metric increments after reporting.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: Algebraic `enum` ও Exhaustive `match` দিয়ে অবৈধ স্টেট নির্মূল",
            en: "Step 3: Eliminate Illegal States With Algebraic `enum` + `match`",
          },
          explain: {
            bn: "আগের সেই ভাঙা `Connection` স্ট্রাক্টটিকে একটি Algebraic `enum`-এ বদলে দাও। এবার প্রতিটি স্টেট কেবল তার বৈধ ডেটাই রাখে!",
            en: "Rewrite the broken `Connection` struct as a sum type so `socket_fd` exists *only* in `Connected` and `reason` exists *only* in `Failed`.",
          },
          lang: "rust",
          code: `enum ConnectionState {
    Disconnected,
    Connected { socket_fd: u32, peer: String },
    Failed { code: u16, reason: String },
}

fn describe(state: &ConnectionState) -> String {
    match state {
        ConnectionState::Disconnected => String::from("Idle"),
        ConnectionState::Connected { socket_fd, peer } => {
            format!("Online fd={socket_fd} peer={peer}")
        }
        ConnectionState::Failed { code, reason } => {
            format!("Error {code}: {reason}")
        }
    }
}

fn main() {
    let states = [
        ConnectionState::Disconnected,
        ConnectionState::Connected { socket_fd: 7, peer: String::from("10.0.0.5:443") },
        ConnectionState::Failed { code: 504, reason: String::from("DNS timeout") },
    ];
    for s in &states {
        println!("{}", describe(s));
    }
}`,
          output: `Idle
Online fd=7 peer=10.0.0.5:443
Error 504: DNS timeout`,
          breakdown: [
            {
              bn: "`Connected` অবস্থায় `reason` রাখার কোনো উপায় নেই, আর `Disconnected` অবস্থায় `socket_fd` নেই — অবৈধ স্টেট এখন অসম্ভব।",
              en: "Illegal combinations vanish: `socket_fd` literally cannot exist unless the variant is `Connected`.",
            },
            {
              bn: "ভবিষ্যতে `Reconnecting { attempt: u8 }` ভ্যারিয়েন্ট যোগ করলে `describe`-এর `match`-এ কম্পাইলার সাথে সাথে এরর দেখাবে।",
              en: "Adding a new variant later causes `rustc` to flag every `match` site that needs updating.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: `Option<T>`, `if let` এবং `let...else` দিয়ে নাল-সেফ কোড",
            en: "Step 4: Null-Safe Logic With `Option<T>`, `if let`, and `let...else`",
          },
          explain: {
            bn: "`Option<T>`-এর মান নিরাপদে বের করতে কম্বিনেটর (`.map()`, `.unwrap_or()`), `if let`, এবং আধুনিক Rust-এর `let...else` ব্যবহার শেখো।",
            en: "Combine `Option<T>` combinators, `if let`, and modern `let...else` to write concise, panic-free optional logic.",
          },
          lang: "rust",
          code: `fn find_discount(tier: &str) -> Option<u8> {
    match tier {
        "gold" => Some(20),
        "silver" => Some(10),
        _ => None,
    }
}

fn final_price(base: u32, tier: &str) -> u32 {
    let Some(pct) = find_discount(tier) else {
        return base; // Early return when None
    };
    base - (base * u32::from(pct) / 100)
}

fn main() {
    println!("gold: {}", final_price(1000, "gold"));
    println!("guest: {}", final_price(1000, "guest"));

    if let Some(pct) = find_discount("silver") {
        println!("Silver perk unlocked: {pct}% off");
    }
}`,
          output: `gold: 800
guest: 1000
Silver perk unlocked: 10% off`,
          breakdown: [
            {
              bn: "`let Some(pct) = find_discount(tier) else { return base; };` কোডকে ডানদিকে ইনডেন্ট না করেই হ্যাপি পাথ ফ্ল্যাট রাখে।",
              en: "`let...else` keeps the happy path unindented while forcing the `None` path to exit early.",
            },
            {
              bn: "শুধু `Some` হলে একটি সাইড-ইফেক্ট (যেমন লগ প্রিন্ট) চালাতে হলে `if let` পূর্ণ `match`-এর চেয়ে পরিষ্কার।",
              en: "Use `if let` when you want to run a side effect for a single variant and ignore the rest.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "৪টি Rust সিম্বল যেগুলো প্রথম দেখায় বিভ্রান্ত করে",
          en: "4 Rust Struct & Enum Symbols That Trip Up Learners",
        },
        items: [
          {
            symbol: "Self vs self",
            context: { bn: "`impl` ব্লকের ভেতর", en: "Inside `impl` blocks" },
            meaning: {
              bn: "বড় হাতের `Self` হলো টাইপের নাম (যেমন `Order`), আর ছোট হাতের `self` হলো বর্তমান ইনস্ট্যান্স ভ্যারিয়েবল।",
              en: "Capital `Self` is an alias for the implementing type; lowercase `self` is the instance value passed to a method.",
            },
          },
          {
            symbol: "..base",
            context: { bn: "Struct update syntax", en: "Struct update syntax" },
            meaning: {
              bn: "অন্য ইনস্ট্যান্স থেকে বাকি ফিল্ডগুলো নেয় — নন-`Copy` ফিল্ড move হয়ে যায়, ক্লোন হয় না।",
              en: "Fills remaining fields from `base`, moving any non-`Copy` fields rather than cloning them.",
            },
          },
          {
            symbol: "..",
            context: { bn: "প্যাটার্ন ম্যাচিংয়ে (`Shipped { tracking, .. }`)", en: "Inside pattern matching" },
            meaning: {
              bn: "এই স্ট্রাক্ট/ভ্যারিয়েন্টের বাকি ফিল্ডগুলো ইচ্ছাকৃতভাবে উপেক্ষা করা হচ্ছে।",
              en: "Explicitly ignores the remaining fields of a struct or enum variant pattern.",
            },
          },
          {
            symbol: "_",
            context: { bn: "`match`-এর শেষ আর্ম", en: "Wildcard match arm" },
            meaning: {
              bn: "যেকোনো বাকি কেস ম্যাচ করে (ক্যাচ-অল); সতর্ক থেকো — এতে নতুন ভ্যারিয়েন্ট যোগ করলে কম্পাইলার ওয়ার্নিং মিস হতে পারে!",
              en: "Catch-all wildcard; use cautiously because it suppresses compiler errors when new enum variants are added later.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "std::mem::size_of::<Option<&u64>>()",
          type: "usize",
          value: "8 (on 64-bit)",
          explanation: {
            bn: "নাল-পয়েন্টার niche অপটিমাইজেশনের ফলে `Option<&u64>` একটি প্লেইন রেফারেন্সের সমান ৮ বাইট জায়গা নেয়।",
            en: "Null-pointer niche optimization encodes `None` as bit-pattern `0`, matching the 8-byte size of `&u64`.",
          },
        },
        {
          expr: "Some(10).map(|x| x * 2).unwrap_or(0)",
          type: "i32",
          value: "20",
          explanation: {
            bn: "`Option` কম্বিনেটর দিয়ে প্যানিক ছাড়াই নিরাপদে ভেতরের ভ্যালু রূপান্তর ও ডিফল্ট দেওয়া যায়।",
            en: "Transforms the inner value if present and supplies a safe fallback without panicking.",
          },
        },
        {
          expr: "opt.as_deref()",
          type: "Option<&str>",
          value: "Borrows Option<String> as Option<&str>",
          explanation: {
            bn: "`Option<String>`-কে move না করে তার ভেতরের স্ট্রিংকে `Option<&str>` হিসেবে ধার দেয়।",
            en: "Converts `&Option<String>` into `Option<&str>` cleanly without moving or cloning the `String`.",
          },
        },
        {
          expr: "struct UserId(u64);",
          type: "Tuple Struct (Newtype)",
          value: "size = 8 bytes (identical to u64)",
          explanation: {
            bn: "রানটাইমে `u64`-এর চেয়ে এক বাইটও বেশি খরচ নেই, কিন্তু কম্পাইল-টাইমে `OrderId` ও `UserId` মিশে যাওয়া আটকায়।",
            en: "Zero runtime overhead over `u64`, yet prevents passing a `UserId` where an `OrderId` is expected.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "Struct, Enum ও Match-এ যে ৩টি কম্পাইলার ট্র্যাপ সবচেয়ে বেশি আসে",
        en: "3 Real `rustc` Traps With Structs, Enums & Matching",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: `match`-এ ভ্যারিয়েন্ট বাদ দেওয়া (`E0004` Non-Exhaustive Patterns)",
            en: "Trap 1: Forgetting an Enum Variant in `match` (`E0004`)",
          },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `enum Role { Admin, Editor, Guest }

fn can_delete(role: Role) -> bool {
    match role {
        Role::Admin => true,
        Role::Guest => false,
    }
}`,
          errorOutput: `error[E0004]: non-exhaustive patterns: \`Role::Editor\` not covered
 --> src/main.rs:4:11
  |
4 |     match role {
  |           ^^^^ pattern \`Role::Editor\` not covered`,
          correctCode: `enum Role { Admin, Editor, Guest }

fn can_delete(role: Role) -> bool {
    match role {
        Role::Admin => true,
        Role::Editor | Role::Guest => false,
    }
}`,
          explanation: {
            bn: "Rust-এ প্রতিটি ভ্যারিয়েন্ট স্পষ্টভাবে ম্যাচ করতে হয়। অকারণে `_ => false` না লিখে `Role::Editor | Role::Guest => false` লিখলে ভবিষ্যতে নতুন রোল যোগ হলে কম্পাইলার তোমাকে মনে করিয়ে দেবে।",
            en: "Listing every variant explicitly (`Role::Editor | Role::Guest`) instead of `_` ensures future variants trigger a compile-time review.",
          },
        },
        {
          title: {
            bn: "Trap 2: `Option<String>` থেকে `match`-এ অজান্তে Move করে ফেলা (`E0382`)",
            en: "Trap 2: Accidentally Moving Out of `Option<String>` in `match` (`E0382`)",
          },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `fn main() {
    let nickname = Some(String::from("Ferris"));
    if let Some(name) = nickname {
        println!("Hi, {name}");
    }
    println!("Original: {:?}", nickname); // nickname was partially moved!
}`,
          errorOutput: `error[E0382]: borrow of partially moved value: \`nickname\`
 --> src/main.rs:6:32
  |
3 |     if let Some(name) = nickname {
  |                 ---- value partially moved here
6 |     println!("Original: {:?}", nickname);
  |                                ^^^^^^^^ value borrowed here after partial move`,
          correctCode: `fn main() {
    let nickname = Some(String::from("Ferris"));
    if let Some(name) = &nickname {
        println!("Hi, {name}");
    }
    println!("Original: {:?}", nickname);
}`,
          explanation: {
            bn: "`nickname` নিজেই ম্যাচ করলে ভেতরের `String` `name`-এ move হয়ে যায়। শুধু পড়তে চাইলে `&nickname` অথবা `nickname.as_deref()`-এর ওপর ম্যাচ করো।",
            en: "Matching `nickname` by value moves the inner `String` into `name`. Match on `&nickname` (or `nickname.as_deref()`) to borrow instead.",
          },
        },
        {
          title: {
            bn: "Trap 3: `let...else` ব্লকে Diverge না করে ভ্যালু রিটার্ন করার চেষ্টা (`E0308`)",
            en: "Trap 3: Returning a Fallback Value From `let...else` (`E0308`)",
          },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `fn parse_or_zero(input: Option<u32>) -> u32 {
    let Some(n) = input else {
        0 // Error! else block in let-else must diverge, not yield a value
    };
    n
}`,
          errorOutput: `error[E0308]: \`else\` clause of \`let...else\` does not diverge
 --> src/main.rs:2:30
  |
2 |       let Some(n) = input else {
  |  ______________________________^
3 | |         0
4 | |     };
  | |_____^ expected \`!\`, found integer`,
          correctCode: `fn parse_or_zero(input: Option<u32>) -> u32 {
    let Some(n) = input else {
        return 0; // Diverges from the function cleanly
    };
    n
}`,
          explanation: {
            bn: "`let...else`-এর `else` অংশটি ডিফল্ট ভ্যালু দেওয়ার জন্য নয় (সেটার জন্য `input.unwrap_or(0)` আছে); এটি `return`/`break`/`continue` করে বর্তমান ফ্লো থেকে বেরিয়ে যাওয়ার জন্য।",
            en: "`let...else` requires a diverging `else` (`return 0;`). If you just want a fallback value, use `input.unwrap_or(0)`.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "প্রোডাকশন প্যাটার্ন: Typestate + Exhaustive Refactoring",
          en: "Production Patterns: Typestate & Zero-Cost Newtypes",
        },
        intro: {
          bn: "অভিজ্ঞ Rust ইঞ্জিনিয়াররা বাই-ভ্যালু `self` আর `enum` ব্যবহার করে পুরো প্রোটোকল বা ওয়ার্কফ্লোকে কম্পাইল-টাইমে ভেরিফাই করে নেয়।",
          en: "Senior Rust engineers combine by-value `self` transitions and enums to turn protocol rules into compile-time proofs.",
        },
        blocks: [
          {
            title: {
              bn: "১. Typestate Pattern: ভ্যালিডেট না করে পাঠানো অসম্ভব",
              en: "1. Typestate Pattern: Unvalidated Requests Cannot Be Sent",
            },
            body: {
              bn: "`DraftEmail::validate(self)` বাই-ভ্যালু `self` নিয়ে `ValidatedEmail` রিটার্ন করে। `send` মেথডটি কেবল `ValidatedEmail`-এর ওপর থাকায় ড্রাফট ইমেইল সরাসরি পাঠানো কম্পাইল-টাইমেই অসম্ভব!",
              en: "By consuming `DraftEmail` (`self`) and returning `ValidatedEmail`, only validated emails expose `.send()`.",
            },
            lang: "rust",
            code: `struct DraftEmail { to: String, body: String }
struct ValidatedEmail { to: String, body: String }

impl DraftEmail {
    fn validate(self) -> Option<ValidatedEmail> {
        if self.to.contains('@') && !self.body.is_empty() {
            Some(ValidatedEmail { to: self.to, body: self.body })
        } else {
            None
        }
    }
}

impl ValidatedEmail {
    fn send(self) {
        println!("Sent to {}", self.to);
    }
}`,
          },
          {
            title: {
              bn: "২. একাধিক `impl` ব্লক ও `#[derive(...)]` ম্যাক্রো",
              en: "2. Multiple `impl` Blocks & Standard `#[derive(...)]`",
            },
            body: {
              bn: "একই `struct` বা `enum`-এর জন্য একাধিক `impl` ব্লক লেখা বৈধ — লজিক অনুযায়ী মেথড সাজাতে এবং জেনেরিক ট্রেইট ইমপ্লিমেন্টেশনে এটি খুব কাজে দেয়। ডিবাগ ও টেস্টিংয়ের জন্য প্রায় সব ডোমেইন টাইপে `#[derive(Debug, Clone, PartialEq, Eq)]` রাখা ভালো অভ্যাস।",
              en: "A type can have multiple `impl` blocks to organize concerns cleanly. Deriving `Debug`, `Clone`, and `PartialEq` early makes logging and unit assertions effortless.",
            },
            lang: "rust",
            code: `#[derive(Debug, Clone, PartialEq, Eq)]
struct Money {
    cents: i64,
    currency: &'static str,
}`,
          },
        ],
        checklist: [
          {
            bn: "অবৈধ কম্বিনেশন আটকাতে বুলিয়ান ফ্ল্যাগের বদলে ডেটা-বহনকারী `enum` ব্যবহার করো।",
            en: "Replace boolean-flag + sentinel combinations with data-carrying algebraic enums.",
          },
          {
            bn: "আইডি ও ইউনিট (যেমন `UserId`, `Millis`) আলাদা রাখতে Tuple Struct Newtype বানাও।",
            en: "Wrap primitive IDs and units in zero-cost tuple struct newtypes.",
          },
          {
            bn: "`match`-এ অপ্রয়োজনীয় `_ =>` ওয়াইল্ডকার্ড এড়িয়ে চলো যাতে নতুন ভ্যারিয়েন্ট যোগ হলে কম্পাইলার ধরে ফেলে।",
            en: "Avoid catch-all `_ =>` arms on domain enums so future variants force compile-time updates.",
          },
          {
            bn: "`Option<T>`-এ দ্রুত এক্সিট করতে গভীর নেস্টেড `match`-এর বদলে `let...else` বা `.map()` ব্যবহার করো।",
            en: "Prefer `let...else` and `Option` combinators over deeply nested `match` pyramids.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: `TaskState` Enum ও `Task` Struct বানাও",
          en: "Mini Challenge: Build a `Task` With Algebraic `TaskState`",
        },
        prompt: {
          bn: "একটি `enum TaskState { Todo, InProgress { assignee: String }, Done { hours: u32 } }` এবং `struct Task { title: String, state: TaskState }` তৈরি করো। `impl Task`-এ `start(&mut self, assignee: &str)`, `complete(&mut self, hours: u32)`, এবং `assignee(&self) -> Option<&str>` মেথড লেখো।",
          en: "Create `enum TaskState { Todo, InProgress { assignee: String }, Done { hours: u32 } }` and `struct Task { title: String, state: TaskState }`. Implement `start(&mut self, assignee: &str)`, `complete(&mut self, hours: u32)`, and `assignee(&self) -> Option<&str>`.",
        },
        hint: {
          bn: "`assignee(&self)` মেথডে `&self.state`-এর ওপর `match` করে `TaskState::InProgress { assignee } => Some(assignee.as_str())` এবং বাকি দুটিতে `None` রিটার্ন করো।",
          en: "Match on `&self.state` inside `assignee(&self)`, returning `Some(assignee.as_str())` for `InProgress` and `None` for the other variants.",
        },
        lang: "rust",
        sampleSolution: `#[derive(Debug)]
enum TaskState {
    Todo,
    InProgress { assignee: String },
    Done { hours: u32 },
}

#[derive(Debug)]
struct Task {
    title: String,
    state: TaskState,
}

impl Task {
    fn new(title: &str) -> Self {
        Self { title: title.to_string(), state: TaskState::Todo }
    }

    fn start(&mut self, assignee: &str) {
        self.state = TaskState::InProgress { assignee: assignee.to_string() };
    }

    fn complete(&mut self, hours: u32) {
        self.state = TaskState::Done { hours };
    }

    fn assignee(&self) -> Option<&str> {
        match &self.state {
            TaskState::InProgress { assignee } => Some(assignee.as_str()),
            TaskState::Todo | TaskState::Done { .. } => None,
        }
    }
}

fn main() {
    let mut t = Task::new("Write parser");
    t.start("Nadia");
    println!("{} -> {:?}", t.title, t.assignee());
    t.complete(4);
    println!("After done -> {:?}", t.assignee());
}`,
      },
      nextBridge: {
        text: {
          bn: "একক `struct` ও `enum` তৈরি শিখে গেছো! এবার এই ভ্যালুগুলোকে ডাইনামিকভাবে মেমোরিতে জমা রাখতে `Vec<T>`, UTF-8 `String` বনাম `&str`, `HashMap` এর `entry()` এপিআই ও `HashSet` শেখার পালা।",
          en: "Now that you can model single domain entities cleanly, let's store and index collections of them with `Vec<T>`, UTF-8 `String` vs `&str`, `HashMap::entry`, and `HashSet<T>`.",
        },
        nextSlug: "rust-collections-utf8-strings",
        nextTitle: {
          bn: "Collections & UTF-8 Strings: `Vec`, `String` vs `&str`, `HashMap`",
          en: "Collections & UTF-8 Strings: `Vec`, `String` vs `&str`, `HashMap`",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 44: Collections & UTF-8 Strings (Vec, String vs &str, HashMap, HashSet)
  // =========================================================================
  {
    slug: "rust-collections-utf8-strings",
    stageId: 1,
    order: 44,
    rustCurriculumTier: 1,
    codeMode: "rust-only",
    title: {
      bn: "Collections & UTF-8 Strings: `Vec<T>`, `String` বনাম `&str`, `HashMap` ও `HashSet`",
      en: "Collections & UTF-8 Strings: `Vec<T>`, `String` vs `&str`, `HashMap` & `HashSet`",
    },
    shortTitle: {
      bn: "Vec, UTF-8 & HashMap",
      en: "Vec, UTF-8 & HashMap",
    },
    summary: {
      bn: "Heap-ভিত্তিক `Vec<T>` (`push`, `.get()`, `with_capacity`), কেন Rust-এ `s[0]` কম্পাইল এরর (UTF-8 বাইট বনাম `.chars()` বনাম গ্রাফিম), `HashMap<K, V>`-এর `entry().or_insert()` প্যাটার্ন এবং `HashSet<T>` সেট অপারেশন শেখো।",
      en: "Master heap-allocated `Vec<T>` (`push`, `.get()`, `with_capacity`), why `s[0]` fails to compile in Rust (UTF-8 bytes vs Unicode scalars `.chars()` vs graphemes), `HashMap::entry().or_insert()`, and `HashSet<T>` operations.",
    },
    readMinutes: 17,
    difficulty: "Intermediate",
    prerequisites: ["rust-structs-methods-enums"],
    whyItMatters: {
      bn: "অ্যারে (`[T; N]`) কম্পাইল-টাইমে ফিক্সড সাইজ, কিন্তু বাস্তব অ্যাপে ইউজার, টোকেন বা লগ লাইন রানটাইমে বাড়ে-কমে। আর টেক্সট প্রসেসিংয়ে UTF-8 ঠিকমতো না বুঝলে বাংলা, ইমোজি বা যেকোনো নন-ASCII স্ট্রিং স্লাইস করতে গিয়ে প্রোডাকশন সার্ভার সাথে সাথে প্যানিক করে বসবে!",
      en: "Fixed arrays `[T; N]` cannot grow at runtime, so real Rust services live on `Vec`, `String`, `HashMap`, and `HashSet`. Meanwhile, misunderstanding UTF-8 causes instant runtime panics the moment non-ASCII text (Bangla, emoji, accented scripts) hits a string slice.",
    },
    mentalModel: {
      heading: {
        bn: "`Vec<T>` ও `String` স্ট্যাকে ৩-ওয়ার্ড হেডার (`ptr, len, cap`), ডেটা হিপে — আর `String` হলো গ্যারান্টিযুক্ত UTF-8 `Vec<u8>`",
        en: "`Vec<T>` & `String` Are 3-Word Stack Headers (`ptr, len, cap`) Pointing to the Heap—And `String` Is Validated UTF-8 `Vec<u8>`",
      },
      paragraphs: [
        {
          bn: "একটি **`Vec<T>`** স্ট্যাকে মাত্র ২৪ বাইট (৬৪-বিটে: `ptr`, `len`, `capacity`) রাখে আর আসল এলিমেন্টগুলো হিপে পাশাপাশি (contiguous) সাজিয়ে রাখে। যখন `len == capacity` অবস্থায় `push` করো, তখন ভেক্টর হিপে দ্বিগুণ বড় নতুন বাফার নিয়ে সব এলিমেন্ট সেখানে সরিয়ে নেয়। ঠিক এই কারণেই ভেক্টরের কোনো এলিমেন্টের ওপর `&v[0]` রেফারেন্স ধরে রেখে `v.push(...)` করলে Borrow Checker কম্পাইল-টাইমেই থামিয়ে দেয় (dangling pointer প্রতিরোধ!)। আনুমানিক সাইজ জানা থাকলে **`Vec::with_capacity(n)`** দিলে অকারণ রি-অ্যালোকেশন বাঁচে।",
          en: "A **`Vec<T>`** stores just three machine words on the stack (`ptr`, `len`, `capacity`) pointing to a contiguous heap buffer. When `push` hits `len == capacity`, `Vec` allocates a larger buffer, moves elements over, and frees the old memory—which is exactly why holding `&v[0]` across `v.push(...)` is rejected at compile time. Pre-allocating with **`Vec::with_capacity(n)`** avoids repeated reallocations.",
        },
        {
          bn: "**`String`** আসলে ভেতরে `Vec<u8>`-এর একটি র‍্যাপার, যার অতিরিক্ত গ্যারান্টি হলো এর প্রতিটি বাইট বৈধ **UTF-8**! UTF-8-এ একটি অক্ষর ১ থেকে ৪ বাইট হতে পারে (যেমন ইংরেজি `A` = ১ বাইট, `é` = ২ বাইট, বাংলা `ক` = ৩ বাইট, ইমোজি = ৪ বাইট)। তাই `s[0]` লিখলে Rust জানে না তুমি প্রথম বাইট, প্রথম ইউনিকোড স্কেলার (`.chars()`), নাকি প্রথম দৃশ্যমান অক্ষর (grapheme cluster) চাচ্ছো — তাছাড়া স্কেলার খুঁজতে `O(n)` সময় লাগবে, `O(1)` নয়! এই অস্পষ্টতা ও লুকানো `O(n)` খরচ এড়াতেই Rust **`s[0]` নিষিদ্ধ করেছে**।",
          en: "A **`String`** is literally a `Vec<u8>` guaranteed to hold valid **UTF-8**. Because UTF-8 is variable-width (1 byte for ASCII, 2 bytes for accented/Cyrillic, 3 bytes for CJK/Bangla, 4 bytes for emoji), indexing `s[0]` is ambiguous (byte? scalar? grapheme?) and cannot return the *i*-th character in `O(1)`. Rust forbids `s[0]` so you choose explicitly between **`.bytes()`**, **`.chars()`**, or an external crate (`unicode-segmentation`) for grapheme clusters.",
        },
        {
          bn: "**`&str`** (string slice) হলো স্ট্যাকে ২-ওয়ার্ড ফ্যাট পয়েন্টার (`ptr, len`) যা কোনো `String`, স্ট্রিং লিটারাল (`'static`), বা স্ট্রিংয়ের অংশ ধার করে। ফাংশন প্যারামিটারে প্রায় সবসময় `&String`-এর বদলে **`&str`** নাও (deref coercion-এর কারণে দুটোই পাস করা যায়)। আর কী-ভ্যালু ম্যাপে **`HashMap<K, V>`**-এর **`entry(key).or_insert(default)`** প্যাটার্ন মাত্র **একবার হ্যাশ লুকআপ** করে চেক+ইনসার্ট বা আপডেট করে ফেলে!",
          en: "**`&str`** is a 2-word borrowed slice (`ptr, len`) that views any `String`, substring, or `'static` literal—always prefer `&str` over `&String` in function parameters. For associative lookups, **`HashMap<K, V>`** provides the **`entry(key).or_insert(default)`** API to check and insert/update in a **single hash lookup**, while **`HashSet<T>`** models unique sets with fast `union`, `intersection`, and `difference` iterators.",
        },
      ],
      analogy: {
        bn: "একটি স্ট্রিংকে বইয়ের পাতার বদলে ভিন্ন দৈর্ঘ্যের বগিওয়ালা ট্রেন ভাবো: কোনো বগি ১ মিটার (`A`), কোনোটা ৩ মিটার (বাংলা `ক`), কোনোটা ৪ মিটার (ইমোজি)। ট্রেনের শুরু থেকে ঠিক ৩ মিটার মেপে কেটে ফেললে মাঝখানের একটা বগি দুই টুকরো হয়ে ভেঙে যাবে! তাই `s[0..1]` নয়, নিরাপদ সীমানা দেখে `.chars()` বা `.char_indices()` দিয়ে এগোতে হয়।",
        en: "Think of UTF-8 text as a train whose cars have different lengths (1 m, 2 m, 3 m, 4 m). Slicing blindly at byte 1 can saw a 3-byte car right down the middle—so Rust forces you to walk explicit car boundaries with `.chars()` or `.char_indices()`.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: `let s = String::from(\"é🦀\");` — এখানে `s.len()` এবং `s.chars().count()` এর মান কত হবে?",
        en: "Predict first: for `let s = String::from(\"é🦀\");`, what are `s.len()` and `s.chars().count()`?",
      },
      answer: {
        bn: "`s.len()` হলো **`6`** (বাইট সংখ্যা: `é` নেয় ২ বাইট + ক্র্যাব ইমোজি নেয় ৪ বাইট = ৬ বাইট), কিন্তু `s.chars().count()` হলো **`2`** (দুটি ইউনিকোড স্কেলার ভ্যালু)! Rust-এ `.len()` সবসময় **বাইট** দেয়, অক্ষরের সংখ্যা নয়।",
        en: "`s.len()` is **`6`** bytes (`é` = 2 bytes + crab emoji = 4 bytes), whereas `s.chars().count()` is **`2`** Unicode scalar values! `.len()` on Rust strings is always `O(1)` byte length.",
      },
    },
    visualizerId: "stack-heap",
    visualizerIntro: {
      bn: "নিচের Stack & Heap ভিজ্যুয়ালাইজারে দেখো কীভাবে `Vec<T>` ও `String`-এর ফিক্সড-সাইজ হেডার (`ptr, len, cap`) স্ট্যাকে বসে আর ডাইনামিক বাফারটি হিপে বাড়ে।",
      en: "Use the Stack & Heap visualizer below to inspect how `Vec<T>` and `String` keep a compact `(ptr, len, cap)` header on the stack while storing dynamic elements on the heap.",
    },
    codeExample: {
      title: {
        bn: "ওয়ার্ড ফ্রিকোয়েন্সি ও ট্যাগ অ্যানালাইজার: `Vec`, UTF-8 `&str`, `HashMap::entry`, `HashSet`",
        en: "Word Frequency & Tag Analyzer: `Vec`, UTF-8 `&str`, `HashMap::entry`, `HashSet`",
      },
      description: {
        bn: "`Vec::with_capacity`, নিরাপদ `.get()`, UTF-8 বাইট বনাম `.chars()`, `HashMap::entry().or_insert()`, এবং `HashSet` ইন্টারসেকশনসহ সম্পূর্ণ রানএবল Rust প্রোগ্রাম।",
        en: "A complete runnable Rust program combining `Vec::with_capacity`, safe `.get()`, UTF-8 byte vs `.chars()` inspection, `HashMap::entry().or_insert()`, and `HashSet` set operations.",
      },
      c: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
// C standard library has no built-in dynamic Vec, UTF-8 String, or HashMap.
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
        code: `use std::collections::{HashMap, HashSet};

fn inspect_utf8(label: &str, text: &str) {
    println!(
        "{label}: bytes={}, chars={}",
        text.len(),
        text.chars().count()
    );
}

fn main() {
    // 1. Vec<T> with pre-allocated capacity and safe .get()
    let mut scores: Vec<u32> = Vec::with_capacity(4);
    scores.push(88);
    scores.push(95);
    scores.push(91);
    println!("scores len={}, cap={}", scores.len(), scores.capacity());
    println!("index 1 = {:?}, index 99 = {:?}", scores.get(1), scores.get(99));

    // 2. UTF-8 String vs &str (1, 2, 3, and 4 byte UTF-8 scalars)
    let owned = String::from("Rust-é-東京-🦀");
    inspect_utf8("owned", &owned);
    if let Some(first_char) = owned.chars().next() {
        println!("First scalar char: {first_char}");
    }

    // 3. HashMap<K, V> with single-lookup entry().or_insert()
    let log = "rust cargo rust clippy cargo rust";
    let mut freq: HashMap<&str, u32> = HashMap::new();
    for word in log.split_whitespace() {
        *freq.entry(word).or_insert(0) += 1;
    }
    println!("rust count = {}", freq.get("rust").copied().unwrap_or(0));
    println!("clippy count = {}", freq.get("clippy").copied().unwrap_or(0));

    // 4. HashSet<T> for deduplication and intersection
    let backend: HashSet<&str> = ["rust", "sql", "http", "tls"].into_iter().collect();
    let systems: HashSet<&str> = ["rust", "c", "linux", "tls"].into_iter().collect();
    let mut shared: Vec<&str> = backend.intersection(&systems).copied().collect();
    shared.sort_unstable();
    println!("Shared skills: {:?}", shared);
}`,
        note: {
          bn: "খেয়াল করো: `inspect_utf8` ফাংশনটি `&str` নেওয়ায় `&owned` (`&String`) এবং স্ট্রিং লিটারাল দুটোই অনায়াসে পাস করা গেছে; আর `*freq.entry(word).or_insert(0) += 1` একবার হ্যাশ করেই কাউন্ট বাড়িয়েছে!",
          en: "Notice how `inspect_utf8(&str)` accepts `&String` via deref coercion, `.get(99)` returns `None` safely instead of panicking, and `entry().or_insert(0)` updates counts in a single lookup.",
        },
        runCmd: "cargo run",
      },
      csharp: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
// C# uses List<T>, UTF-16 string, Dictionary<K, V>, and HashSet<T>.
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
        title: { bn: "`Vec<T>`-এ `with_capacity` এবং নিরাপদ `.get()`", en: "Pre-allocate `Vec<T>` with `with_capacity` and index safely with `.get()`" },
        detail: {
          bn: "`v[i]` বাউন্ড ছাড়ালে প্যানিক করে, কিন্তু `v.get(i)` দেয় `Option<&T>`। আগে সাইজ জানলে `Vec::with_capacity(n)` রি-অ্যালোকেশন শূন্যে নামায়।",
          en: "`v[i]` panics on out-of-bounds access, whereas `v.get(i)` returns `Option<&T>`. Pre-sizing avoids heap churn.",
        },
      },
      {
        title: { bn: "UTF-8 স্ট্রিংয়ে `s[0]` নিষিদ্ধ — `.bytes()` বা `.chars()` বেছে নাও", en: "`s[0]` is forbidden on UTF-8 strings—choose `.bytes()` or `.chars()`" },
        detail: {
          bn: "`String::len()` সর্বদা বাইট দেয়। অক্ষরের ওপর লুপ করতে `.chars()` এবং বাইট ইনডেক্স পেতে `.char_indices()` ব্যবহার করো।",
          en: "`.len()` returns UTF-8 byte length. Walk Unicode scalars via `.chars()` and safe byte boundaries via `.char_indices()`.",
        },
      },
      {
        title: { bn: "ফাংশন আর্গুমেন্টে `&String` নয়, `&str` (এবং `&Vec<T>` নয়, `&[T]`)", en: "Accept `&str` over `&String` and `&[T]` over `&Vec<T>`" },
        detail: {
          bn: "Deref coercion-এর কারণে `&str` নিলে `String`, `&str`, ও সাব-স্লাইস সবই পাস করা যায়, কোনো ক্লোন লাগে না।",
          en: "Borrowed slice parameters accept both owned containers and slices seamlessly via deref coercion.",
        },
      },
      {
        title: { bn: "`HashMap::entry()` দিয়ে এক লুকআপে ইনসার্ট/আপডেট", en: "Use `HashMap::entry()` for single-lookup upserts" },
        detail: {
          bn: "`contains_key` + `insert` দুবার হ্যাশ করে; `map.entry(k).or_insert(0)` মাত্র একবার হ্যাশ করে `&mut V` ফিরিয়ে দেয়।",
          en: "`entry(k).or_insert(...)` avoids double hashing and yields a mutable reference directly to the stored value.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "স্ট্রিং এনকোডিং (Encoding)", en: "String Encoding" },
        c: { bn: "নাল-টার্মিনেটেড `char*` — কোনো UTF-8 ভ্যালিডেশন নেই, `strlen` হলো `O(n)`", en: "Null-terminated `char*`; unvalidated bytes and `O(n)` `strlen`" },
        rust: { bn: "বাধ্যতামূলক UTF-8 (`String`/`&str`), `O(1)` `.len()` বাইট দৈর্ঘ্য, কোনো নাল বাইট নয়", en: "Guaranteed valid UTF-8 (`String`/`&str`), `O(1)` byte `.len()`, no null terminator" },
        csharp: { bn: "ইমিউটেবল UTF-16 `string` — `s[i]` কোড ইউনিট (`char`) দেয়, সারোগেট পেয়ার ভাঙতে পারে", en: "Immutable UTF-16 `string`; `s[i]` returns a 16-bit code unit and can split surrogate pairs" },
      },
      {
        label: { bn: "হ্যাশ ম্যাপ নিরাপত্তা (DoS সুরক্ষা)", en: "HashMap Security (HashDoS)" },
        c: { bn: "স্ট্যান্ডার্ড লাইব্রেরিতে নেই; কাস্টম বা থার্ড-পার্টি লাইব্রেরি লাগে", en: "Not in standard library; requires custom or external implementation" },
        rust: { bn: "ডিফল্ট SipHash 1-3 — HashDoS আক্রমণ থেকে সুরক্ষিত (র‍্যান্ডমাইজড অর্ডার)", en: "SipHash 1-3 by default—HashDoS-resistant (non-deterministic iteration order)" },
        csharp: { bn: "`Dictionary<K, V>` স্ট্রিংয়ের জন্য র‍্যান্ডমাইজড Marvin32 হ্যাশ ব্যবহার করে", en: "`Dictionary<K, V>` uses randomized Marvin32 hashing for strings" },
      },
      {
        label: { bn: "ডাইনামিক অ্যারে ইটারেটর ইনভ্যালিডেশন", en: "Dynamic Array Iterator Invalidation" },
        c: { bn: "`realloc` পুরোনো পয়েন্টারকে নীরবে dangling করে (UB)", en: "`realloc` silently invalidates existing element pointers (UB)" },
        rust: { bn: "Borrow Checker কম্পাইল-টাইমেই এলিমেন্ট রেফারেন্স ধরে রেখে `push` আটকায়", en: "Borrow checker prevents `push` while element borrows are alive at compile time" },
        csharp: { bn: "`foreach` চলাকালীন `List.Add` করলে রানটাইমে `InvalidOperationException` ছোড়ে", en: "Mutating `List<T>` during `foreach` throws `InvalidOperationException` at runtime" },
      },
    ],
    quiz: [
      {
        id: "rs-t1-l2-q1",
        question: {
          bn: "নিচের কোন কোডটি কম্পাইল এরর দেবে কারণ `Vec::push` হিপে রি-অ্যালোকেশন করে পুরোনো রেফারেন্সকে dangling করে দিতে পারে?",
          en: "Which snippet fails to compile because `Vec::push` could reallocate the heap buffer and invalidate an active reference?",
        },
        options: [
          { bn: "`let mut v = vec![1, 2]; let first = v[0]; v.push(3); println!(\"{first}\");`", en: "`let mut v = vec![1, 2]; let first = v[0]; v.push(3); println!(\"{first}\");`" },
          { bn: "`let mut v = vec![1, 2]; let first = &v[0]; v.push(3); println!(\"{first}\");`", en: "`let mut v = vec![1, 2]; let first = &v[0]; v.push(3); println!(\"{first}\");`" },
          { bn: "`let mut v = vec![1, 2]; let first = &v[0]; println!(\"{first}\"); v.push(3);`", en: "`let mut v = vec![1, 2]; let first = &v[0]; println!(\"{first}\"); v.push(3);`" },
          { bn: "`let mut v = Vec::with_capacity(10); v.push(1); v.push(2);`", en: "`let mut v = Vec::with_capacity(10); v.push(1); v.push(2);`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "দ্বিতীয়টিতে `first: &i32` (immutable borrow) `v.push(3)` (mutable borrow)-এর পরেও ব্যবহৃত হচ্ছে — তাই Borrow Checker `E0502` দিয়ে থামিয়ে দেয়। প্রথমটিতে `i32` কপি হয়, আর তৃতীয়টিতে NLL-এর কারণে `println!` শেষে `first`-এর লাইফটাইম শেষ হয়ে যায়।",
          en: "Holding `&v[0]` alive across `v.push(3)` violates Rust's aliasing rules (`E0502`) to prevent dangling pointers on reallocation.",
        },
      },
      {
        id: "rs-t1-l2-q2",
        question: {
          bn: "Rust-এ `let s = String::from(\"hello\"); let c = s[0];` কেন কম্পাইল হয় না?",
          en: "Why does `let s = String::from(\"hello\"); let c = s[0];` fail to compile in Rust?",
        },
        options: [
          { bn: "`String` ইনডেক্স করা শুধু `unsafe` ব্লকে কাজ করে", en: "Indexing `String` only works inside an `unsafe` block" },
          { bn: "UTF-8 ভ্যারিয়েবল-উইডথ এনকোডিং হওয়ায় `s[0]` বাইট না স্কেলার না গ্রাফিম তা অস্পষ্ট এবং `O(1)` ক্যারেক্টার ইনডেক্স সম্ভব নয়", en: "Because UTF-8 is variable-width, `s[0]` is ambiguous (byte vs scalar vs grapheme) and cannot index characters in `O(1)`" },
          { bn: "`String` হিপে নয়, লিংকড লিস্ট হিসেবে সংরক্ষিত", en: "`String` is stored as a linked list rather than a contiguous buffer" },
          { bn: "ASCII স্ট্রিংয়ে `s[0]` কাজ করে, শুধু ইউনিকোডে এরর দেয়", en: "`s[0]` compiles for ASCII strings and only errors on Unicode" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Rust-এর `String` টাইপ ইচ্ছাকৃতভাবে `Index<usize>` ইমপ্লিমেন্ট করে না, যাতে ডেভেলপার `.bytes()`, `.chars()`, বা `.as_bytes()[0]` বেছে নিয়ে স্পষ্ট অভিপ্রায় জানায়।",
          en: "`String` intentionally omits `Index<usize>` for all strings (even ASCII) so byte vs character access is always explicit.",
        },
      },
      {
        id: "rs-t1-l2-q3",
        question: {
          bn: "`let s = \"Привет\";` (সিরিলিক, প্রতিটি অক্ষর ২ বাইট UTF-8)-এ `&s[0..1]` রান করলে কী ঘটবে?",
          en: "What happens at runtime if you slice `let s = \"Привет\";` (2-byte UTF-8 Cyrillic letters) with `&s[0..1]`?",
        },
        options: [
          { bn: "প্রথম অক্ষর `П` রিটার্ন করবে", en: "Returns the first letter `П`" },
          { bn: "কম্পাইল এরর দেবে", en: "Fails to compile" },
          { bn: "রানটাইমে প্যানিক করবে: byte index 1 is not a char boundary", en: "Panics at runtime: byte index 1 is not a char boundary" },
          { bn: "`None` রিটার্ন করবে", en: "Returns `None`" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "রেঞ্জ স্লাইস `&s[0..1]` কম্পাইল হয়, কিন্তু ১ নম্বর বাইটটি ২-বাইট অক্ষরের মাঝখানে পড়ায় UTF-8 ইনভ্যারিয়েন্ট রক্ষার্থে Rust প্যানিক করে। নিরাপদ স্লাইসিংয়ে `s.get(0..1)` (`Option<&str>`) ব্যবহার করো।",
          en: "Byte-range slicing panics if an index lands inside a multi-byte UTF-8 character; use `s.get(0..1)` to get `Option<&str>` safely.",
        },
      },
      {
        id: "rs-t1-l2-q4",
        question: {
          bn: "`*counts.entry(word).or_insert(0) += 1;` কোডটিতে `*` (dereference) কেন লিখতে হয়েছে?",
          en: "Why is the leading `*` dereference required in `*counts.entry(word).or_insert(0) += 1;`?",
        },
        options: [
          { bn: "কারণ `or_insert(0)` একটি `&mut i32` (মিউটেবল রেফারেন্স) রিটার্ন করে, যা ডিরেফারেন্স করে আসল ভ্যালুতে ১ যোগ করতে হয়", en: "Because `or_insert(0)` returns `&mut i32`, which must be dereferenced to mutate the stored counter" },
          { bn: "কারণ `HashMap` র পয়েন্টার `*mut` রিটার্ন করে", en: "Because `HashMap` returns a raw `*mut` pointer" },
          { bn: "কারণ `word` একটি রেফারেন্স", en: "Because `word` is a reference" },
          { bn: "গুণ করার জন্য `*` ব্যবহার হয়েছে", en: "`*` performs multiplication" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "`Entry::or_insert` ম্যাপের ভেতরে থাকা ভ্যালুর ওপর `&mut V` দেয়। `*` দিয়ে সেই রেফারেন্সের ভেতরের সংখ্যাটিকে সরাসরি `+= 1` করা হয়।",
          en: "`or_insert` returns a `&mut V` pointing directly inside the `HashMap` bucket; `*` dereferences it so `+= 1` updates the value in place.",
        },
      },
      {
        id: "rs-t1-l2-q5",
        question: {
          bn: "`let a = String::from(\"Hi\"); let b = String::from(\"!\"); let c = a + &b;` এর পর কোন ভ্যারিয়েবলটি আর ব্যবহার করা যাবে না?",
          en: "After `let a = String::from(\"Hi\"); let b = String::from(\"!\"); let c = a + &b;`, which variable is no longer valid?",
        },
        options: [
          { bn: "`b` move হয়ে গেছে, `a` বৈধ", en: "`b` was moved; `a` stays valid" },
          { bn: "`a` move হয়ে গেছে (বাফার পুনর্ব্যবহার করতে `add(self, &str)` নিয়েছে), কিন্তু `b` এখনো বৈধ", en: "`a` was moved (because `Add::add(self, &str)` reuses `a`'s buffer), while `b` remains valid" },
          { bn: "`a` এবং `b` দুটোই বৈধ থাকে", en: "Both `a` and `b` stay valid" },
          { bn: "`a` এবং `b` দুটোই move হয়ে যায়", en: "Both `a` and `b` are moved" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`String`-এর `+` অপারেটর `fn add(mut self, s: &str) -> String` ব্যবহার করে: `a`-এর ওনারশিপ নিয়ে তার হিপ বাফারের শেষে `b`-এর বাইটগুলো বসিয়ে দেয়, আর `&String` deref coercion হয়ে `&str` হয়ে যায়।",
          en: "`String`'s `+` operator takes `self` by value to reuse `a`'s heap allocation and borrows `&b` as `&str`, moving only `a`.",
        },
      },
    ],
    furtherReading: [
      {
        title: "The Rust Programming Language — Chapter 8: Common Collections",
        author: "Steve Klabnik & Carol Nichols",
        section: { bn: "Vectors, UTF-8 Strings & Hash Maps", en: "Vectors, UTF-8 Strings & Hash Maps" },
        isFree: true,
        url: "https://doc.rust-lang.org/book/ch08-00-common-collections.html",
      },
      {
        title: "std::collections Module Documentation",
        author: "The Rust Standard Library",
        section: { bn: "When to use Vec, VecDeque, HashMap, BTreeMap, HashSet", en: "When to use Vec, VecDeque, HashMap, BTreeMap, HashSet" },
        isFree: true,
        url: "https://doc.rust-lang.org/std/collections/index.html",
      },
      {
        title: "The Rust Programming Language — Chapter 8.2: Storing UTF-8 Text",
        author: "Steve Klabnik & Carol Nichols",
        section: { bn: "Bytes, Scalar Values & Grapheme Clusters", en: "Bytes, Scalar Values & Grapheme Clusters" },
        isFree: true,
        url: "https://doc.rust-lang.org/book/ch08-02-strings.html",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "Collections ও UTF-8-এর ৫টি জরুরি শব্দ",
          en: "5 Essential Terms for Rust Collections & UTF-8",
        },
        intro: {
          bn: "মেমোরি ও ইউনিকোডের এই ৫টি ধারণা পরিষ্কার থাকলেই `Vec`, `String`, আর `HashMap`-এর ৯৫% এরর এক সেকেন্ডে ধরতে পারবে।",
          en: "Understanding these five mechanics makes `Vec`, `String`, and `HashMap` behavior completely predictable.",
        },
        terms: [
          {
            term: "Capacity vs Length",
            meaning: {
              bn: "`len` হলো এখন কতগুলো এলিমেন্ট আছে; `capacity` হলো রি-অ্যালোকেশন ছাড়াই হিপ বাফারে মোট কতগুলো ধরবে।",
              en: "`len` is the number of initialized elements; `capacity` is how many fit before the heap buffer must reallocate.",
            },
          },
          {
            term: "UTF-8 Byte",
            meaning: {
              bn: "`u8` হিসেবে কাঁচা মেমোরি ইউনিট (`.bytes()`); ASCII-তে ১ বাইট, বাংলা/CJK-তে ৩ বাইট, ইমোজিতে ৪ বাইট।",
              en: "Raw `u8` storage unit (`.bytes()`); a single Unicode character spans 1 to 4 UTF-8 bytes.",
            },
          },
          {
            term: "Unicode Scalar Value (char)",
            meaning: {
              bn: "Rust-এর `char` টাইপ (৪ বাইট), যা `.chars()` দিয়ে পাওয়া যায়; তবে কিছু দৃশ্যমান অক্ষর (যেমন `e` + accent বা বাংলা যুক্তবর্ণ) একাধিক `char` নিয়ে গঠিত!",
              en: "Rust's 4-byte `char` (`.chars()`); note that some visual letters (like accented letters or conjuncts) combine multiple scalar values.",
            },
          },
          {
            term: "Grapheme Cluster",
            meaning: {
              bn: "মানুষের চোখে যা একটি একক অক্ষর (যেমন পতাকা ইমোজি বা বাংলা যুক্তাক্ষর); এর জন্য `unicode-segmentation` ক্রেট লাগে।",
              en: "What a human perceives as one visual character; requires the `unicode-segmentation` crate rather than `.chars()`.",
            },
          },
          {
            term: "Entry API",
            meaning: {
              bn: "`HashMap::entry(k)` যা কী-টি উপস্থিত (`Occupied`) নাকি অনুপস্থিত (`Vacant`) তা একটি `enum` হিসেবে দিয়ে এক লুকআপে আপডেট করতে দেয়।",
              en: "`HashMap::entry(k)` returning an `Occupied`/`Vacant` enum so insert-or-update happens in one hash lookup.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "ভুল পদ্ধতি: স্ট্রিং ইনডেক্স (`s[0]`) ও `Vec` বাউন্ড-চেকহীন ইনডেক্সিং",
          en: "Anti-Pattern: Indexing a `String` Like an Array (`s[0]`)",
        },
        intro: {
          bn: "Python বা C থেকে এসে অনেকেই প্রথমবার `text[0]` লিখে স্ট্রিংয়ের প্রথম অক্ষর তুলতে চায় — আর `rustc` সাথে সাথে আটকে দেয়!",
          en: "Developers coming from C, C#, or Python naturally try `text[0]`—and immediately hit one of Rust's most educational compile errors.",
        },
        lang: "rust",
        code: `fn main() {
    let greeting = String::from("Привет");
    let first = greeting[0]; // Compile error: String cannot be indexed by integer!
    println!("{first}");
}`,
        output: `error[E0277]: the type \`str\` cannot be indexed by \`{integer}\`
 --> src/main.rs:3:26
  |
3 |     let first = greeting[0];
  |                          ^ string indices are ranges of \`usize\`
  |
  = note: you can use \`.chars().nth()\` or \`.bytes().nth()\``,
        whyItFailed: [
          {
            bn: "`\"Привет\"`-এর প্রথম অক্ষর `П` UTF-8-এ ২ বাইট (`208, 159`)। `greeting[0]` দিলে `208` বাইট আসত, যা নিজে কোনো বৈধ অক্ষরই নয়!",
            en: "The first Cyrillic letter `П` takes two UTF-8 bytes (`208, 159`), so byte `0` alone is meaningless garbage, not a character.",
          },
          {
            bn: "তাই `rustc` নিজেই সাজেশন দেয়: স্পষ্টভাবে `.chars().nth(0)` (অথবা `.chars().next()`) অথবা `.bytes().nth(0)` ব্যবহার করো।",
            en: "`rustc` guides you toward explicit intent: `.chars().next()` for Unicode scalars or `.bytes().next()` for raw bytes.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: `Vec<T>` মেমোরি গ্রোথ, `with_capacity` ও নিরাপদ `.get()`",
            en: "Step 1: `Vec<T>` Growth, `with_capacity`, and Safe `.get()`",
          },
          explain: {
            bn: "ক্যাপাসিটি আগেই বরাদ্দ করলে হিপে বারবার মেমোরি কপি হয় না, আর `.get()` আউট-অব-বাউন্ড প্যানিক এড়ায়।",
            en: "Track `len` vs `capacity` during `push`, and handle out-of-bounds lookups gracefully with `.get()`.",
          },
          lang: "rust",
          code: `fn main() {
    let mut nums = Vec::with_capacity(4);
    for n in [10, 20, 30] {
        nums.push(n);
    }
    println!("len={}, cap={}", nums.len(), nums.capacity());

    match nums.get(5) {
        Some(v) => println!("Found {v}"),
        None => println!("Index 5 safely returned None"),
    }

    // Mutate elements in place using &mut nums
    for x in &mut nums {
        *x *= 2;
    }
    println!("Doubled: {:?}", nums);
}`,
          output: `len=3, cap=4
Index 5 safely returned None
Doubled: [20, 40, 60]`,
          breakdown: [
            {
              bn: "তিনটি এলিমেন্ট পুশ করার পরও `cap` ৪-ই আছে — একবারও রি-অ্যালোকেশন লাগেনি।",
              en: "All three pushes fit inside the initial 4-slot heap buffer without reallocating.",
            },
            {
              bn: "`for x in &mut nums` ভেক্টরের ওনারশিপ না নিয়ে প্রতিটি এলিমেন্টে `&mut i32` ধার দেয়।",
              en: "Iterating over `&mut nums` borrows elements mutably so `nums` remains usable after the loop.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: UTF-8 `String` বনাম `&str` — `.bytes()`, `.chars()` ও `.char_indices()`",
            en: "Step 2: UTF-8 `String` vs `&str` — `.bytes()`, `.chars()` & `.char_indices()`",
          },
          explain: {
            bn: "একই স্ট্রিংকে বাইট, স্কেলার চার, এবং নিরাপদ বাইট-অফসেট আকারে দেখে UTF-8-এর বাস্তব মেমোরি লেআউট বোঝো।",
            en: "Inspect the same multi-byte UTF-8 string across bytes, scalar values, and byte offsets.",
          },
          lang: "rust",
          code: `fn main() {
    let text = "Aé🦀";
    println!("byte len = {}", text.len());
    println!("bytes    = {:?}", text.as_bytes());

    for (byte_idx, ch) in text.char_indices() {
        println!("byte {byte_idx}: '{ch}' ({} UTF-8 bytes)", ch.len_utf8());
    }

    // Safe slicing using a valid char boundary
    let prefix = &text[0..3]; // 'A' (1) + 'é' (2) = 3 bytes
    println!("safe slice = {prefix}");
}`,
          output: `byte len = 7
bytes    = [65, 195, 169, 240, 159, 166, 128]
byte 0: 'A' (1 UTF-8 bytes)
byte 1: 'é' (2 UTF-8 bytes)
byte 3: '🦀' (4 UTF-8 bytes)
safe slice = Aé`,
          breakdown: [
            {
              bn: "`A` (০..১), `é` (১..৩), এবং ক্র্যাব ইমোজি (৩..৭) — মোট ৭ বাইট, ৩টি `char`।",
              en: "`A` spans 0..1, `é` spans 1..3, and the crab emoji spans 3..7—7 bytes total for 3 scalar values.",
            },
            {
              bn: "বাইট অফসেট ৩ একটি বৈধ অক্ষর সীমানা বলে `&text[0..3]` নিরাপদে `Aé` দিয়েছে; কিন্তু `&text[0..2]` প্যানিক করত!",
              en: "Byte index `3` is a valid char boundary, so `&text[0..3]` succeeds cleanly, whereas `&text[0..2]` would panic.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: `HashMap<K, V>` ও `entry().or_insert()` / `.and_modify()` প্যাটার্ন",
            en: "Step 3: `HashMap<K, V>` With `entry().or_insert()` and `.and_modify()`",
          },
          explain: {
            bn: "একটি স্কোরবোর্ড বা গ্রুপিং ম্যাপে `entry()` ব্যবহার করে ডাবল-হ্যাশিং ছাড়াই লিস্টে আইটেম যোগ করো।",
            en: "Group items by key in a single lookup using `entry().or_default()` and update counters with `.and_modify()`.",
          },
          lang: "rust",
          code: `use std::collections::HashMap;

fn main() {
    let events = [("api", 12), ("db", 40), ("api", 8), ("cache", 3)];
    let mut totals: HashMap<&str, u32> = HashMap::new();

    for (service, ms) in events {
        totals
            .entry(service)
            .and_modify(|sum| *sum += ms)
            .or_insert(ms);
    }

    let mut keys: Vec<&&str> = totals.keys().collect();
    keys.sort();
    for k in keys {
        println!("{k} => {}ms", totals[k]);
    }
}`,
          output: `api => 20ms
cache => 3ms
db => 40ms`,
          breakdown: [
            {
              bn: "কী আগে থাকলে `.and_modify` পুরোনো মান আপডেট করে, আর না থাকলে `.or_insert` প্রথম মান বসায় — সবই এক হ্যাশ লুকআপে।",
              en: "`.and_modify` runs only when the bucket is occupied, while `.or_insert` fills vacant buckets—one lookup total.",
            },
            {
              bn: "`HashMap`-এর ইটারেশন অর্ডার র‍্যান্ডমাইজড (SipHash), তাই নির্দিষ্ট ক্রমে প্রিন্ট করতে কীগুলো সর্ট করা হয়েছে (অথবা `BTreeMap` ব্যবহার করা যায়)।",
              en: "Because `HashMap` uses randomized SipHash order, sorting keys (or choosing `BTreeMap`) yields deterministic output.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: `HashSet<T>` দিয়ে ইউনিক কালেকশন ও সেট অপারেশন",
            en: "Step 4: Deduplication & Set Algebra With `HashSet<T>`",
          },
          explain: {
            bn: "ডুপ্লিকেট বাদ দিতে, দ্রুত `O(1)` মেম্বারশিপ চেক করতে এবং `difference`/`intersection`/`union` বের করতে `HashSet<T>` দারুণ।",
            en: "Use `HashSet<T>` for `O(1)` membership tests and expressive set algebra without manual nested loops.",
          },
          lang: "rust",
          code: `use std::collections::HashSet;

fn main() {
    let required: HashSet<&str> = ["auth", "tls", "metrics"].into_iter().collect();
    let enabled: HashSet<&str> = ["auth", "metrics", "gzip"].into_iter().collect();

    let missing: Vec<&str> = required.difference(&enabled).copied().collect();
    let extra: Vec<&str> = enabled.difference(&required).copied().collect();

    println!("Missing features: {:?}", missing);
    println!("Extra features:   {:?}", extra);
    println!("Has tls? {}", enabled.contains("tls"));
}`,
          output: `Missing features: ["tls"]
Extra features:   ["gzip"]
Has tls? false`,
          breakdown: [
            {
              bn: "`required.difference(&enabled)` একটি লেজি ইটারেটর দেয় — যেগুলো `required`-এ আছে কিন্তু `enabled`-এ নেই।",
              en: "`.difference()` returns a lazy iterator yielding items present in the first set but absent from the second.",
            },
            {
              bn: "`HashSet<T>` আসলে ভেতরে `HashMap<T, ()>` (জিরো-সাইজড ইউনিট ভ্যালু) হিসেবে ইমপ্লিমেন্টেড!",
              en: "Under the hood, `HashSet<T>` is implemented as a zero-overhead wrapper around `HashMap<T, ()>`.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "Collections ও Strings-এ ৪টি জরুরি মেথড/সিম্বল পার্থক্য",
          en: "4 Collection & String Distinctions to Remember",
        },
        items: [
          {
            symbol: "String vs &str",
            context: { bn: "ওনারশিপ ও মেমোরি", en: "Owned vs Borrowed text" },
            meaning: {
              bn: "`String` হিপে ডেটার মালিক ও গ্রোয়েবল; `&str` হলো শুধু একটি ইমিউটেবল UTF-8 ভিউ (স্লাইস)।",
              en: "`String` owns a growable UTF-8 heap buffer; `&str` is a borrowed read-only view into UTF-8 bytes.",
            },
          },
          {
            symbol: "v[i] vs v.get(i)",
            context: { bn: "`Vec` ইনডেক্সিং", en: "Indexing a `Vec`" },
            meaning: {
              bn: "`v[i]` বাউন্ড ছাড়ালে প্যানিক করে; `v.get(i)` দেয় `Option<&T>` (কোনো প্যানিক নেই)।",
              en: "`v[i]` panics out of bounds; `v.get(i)` safely returns `Option<&T>`.",
            },
          },
          {
            symbol: "format! vs +",
            context: { bn: "স্ট্রিং জোড়া দেওয়া", en: "String concatenation" },
            meaning: {
              bn: "`a + &b` প্রথম স্ট্রিং `a`-কে move করে নেয়; `format!(\"{a}{b}\")` কোনো স্ট্রিং move না করেই নতুন `String` বানায়।",
              en: "`+` moves the left-hand `String`, whereas `format!` borrows every argument and allocates cleanly.",
            },
          },
          {
            symbol: "vec![x; n]",
            context: { bn: "`vec!` ম্যাক্রো", en: "Repeating initializer" },
            meaning: {
              bn: "`x` ভ্যালুটি `n` বার ক্লোন করে ভেক্টর বানায় (`x` অবশ্যই `Clone` হতে হবে)।",
              en: "Creates a `Vec` of length `n` filled with clones of `x` (requires `T: Clone`).",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "\"é🦀\".len()",
          type: "usize",
          value: "6",
          explanation: {
            bn: "`.len()` সর্বদা `O(1)` সময়ে UTF-8 বাইটের সংখ্যা রিটার্ন করে, ক্যারেক্টারের সংখ্যা নয়।",
            en: "Returns the `O(1)` UTF-8 byte length (2 + 4 = 6), not the visual character count.",
          },
        },
        {
          expr: "Vec::<u8>::with_capacity(64).len()",
          type: "usize",
          value: "0",
          explanation: {
            bn: "`with_capacity(64)` মেমোরি রিজার্ভ করে (`capacity == 64`), কিন্তু কোনো এলিমেন্ট পুশ করে না (`len == 0`)!",
            en: "Reserves heap space for 64 elements while keeping `len` at `0` until you `push`.",
          },
        },
        {
          expr: "map.entry(key).or_insert_with(Vec::new)",
          type: "&mut Vec<T>",
          value: "Lazy heap allocation only if vacant",
          explanation: {
            bn: "`or_insert(Vec::new())`-এর চেয়ে `or_insert_with` ভালো যখন ডিফল্ট মান তৈরি করা ব্যয়বহুল — কী আগে থাকলে ক্লোজারটি চলেই না।",
            en: "Lazily constructs the default only when the key is missing, avoiding wasted work on occupied entries.",
          },
        },
        {
          expr: "s.get(0..4)",
          type: "Option<&str>",
          value: "Some(&str) or None if mid-char / out of bounds",
          explanation: {
            bn: "অবৈধ UTF-8 সীমানা বা বাউন্ড ছাড়ালে প্যানিক না করে নিরাপদে `None` রিটার্ন করে।",
            en: "Safe alternative to `&s[0..4]`: returns `None` instead of panicking on invalid UTF-8 boundaries.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "Collections ও UTF-8-এ যে ৩টি ট্র্যাপ সবচেয়ে বেশি ধরা পড়ে",
        en: "3 Classic Rust Collection & UTF-8 Traps",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: `Vec` এলিমেন্টের রেফারেন্স ধরে রেখে `push` করা (`E0502`)",
            en: "Trap 1: Pushing to a `Vec` While Borrowing an Element (`E0502`)",
          },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `fn main() {
    let mut v = vec![10, 20, 30];
    let first = &v[0];
    v.push(40); // May reallocate and move heap buffer!
    println!("first = {first}");
}`,
          errorOutput: `error[E0502]: cannot borrow \`v\` as mutable because it is also borrowed as immutable
 --> src/main.rs:4:5
  |
3 |     let first = &v[0];
  |                  - immutable borrow occurs here
4 |     v.push(40);
  |     ^^^^^^^^^^ mutable borrow occurs here
5 |     println!("first = {first}");
  |                       ------- immutable borrow later used here`,
          correctCode: `fn main() {
    let mut v = vec![10, 20, 30];
    let first = v[0]; // Copy the i32 value before mutating v
    v.push(40);
    println!("first = {first}, len = {}", v.len());
}`,
          explanation: {
            bn: "`v.push(40)` নতুন হিপ বাফারে ডেটা সরিয়ে নিতে পারে, ফলে পুরোনো `&v[0]` পয়েন্টারটি dangling হয়ে যেত। তাই আগেই ভ্যালু কপি করো অথবা `first` ব্যবহার শেষ করে তারপর `push` করো।",
            en: "If `push` triggers reallocation, `&v[0]` would point to freed memory. Copy the value or finish using the borrow before mutating `v`.",
          },
        },
        {
          title: {
            bn: "Trap 2: মাল্টি-বাইট UTF-8 স্ট্রিংয়ের মাঝখানে বাইট স্লাইস করে রানটাইম প্যানিক",
            en: "Trap 2: Slicing Inside a Multi-Byte UTF-8 Character (Runtime Panic)",
          },
          severity: "crash",
          lang: "rust",
          incorrectCode: `fn main() {
    let city = "東京"; // Each CJK char is 3 UTF-8 bytes
    let broken = &city[0..2]; // Splits first 3-byte char!
    println!("{broken}");
}`,
          errorOutput: `thread 'main' panicked at src/main.rs:3:23:
byte index 2 is not a char boundary; it is inside '東' (bytes 0..3) of \`東京\``,
          correctCode: `fn main() {
    let city = "東京";
    let first_char: String = city.chars().take(1).collect();
    println!("First char safely: {first_char}");
}`,
          explanation: {
            bn: "অজানা ইউজার ইনপুটে কখনোই সরাসরি `&s[0..n]` কোরো না। `.chars().take(n)` বা `s.get(0..n)` ব্যবহার করলে UTF-8 প্যানিক এড়ানো যায়।",
            en: "Never blindly byte-slice untrusted text with `&s[0..n]`; use `.chars().take(n)` or `.char_indices()` instead.",
          },
        },
        {
          title: {
            bn: "Trap 3: `HashMap::insert` করলে ওনারশিপ Move হয়ে যাওয়া (`E0382`)",
            en: "Trap 3: Using an Owned `String` After Inserting It Into a `HashMap` (`E0382`)",
          },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `use std::collections::HashMap;

fn main() {
    let key = String::from("region");
    let val = String::from("ap-south-1");
    let mut cfg = HashMap::new();
    cfg.insert(key, val);
    println!("Inserted {key} = {val}"); // Both moved into cfg!
}`,
          errorOutput: `error[E0382]: borrow of moved value: \`key\`
 --> src/main.rs:8:24
  |
4 |     let key = String::from("region");
  |         --- move occurs because \`key\` has type \`String\`
7 |     cfg.insert(key, val);
  |                --- value moved here`,
          correctCode: `use std::collections::HashMap;

fn main() {
    let key = String::from("region");
    let val = String::from("ap-south-1");
    let mut cfg = HashMap::new();
    println!("Inserting {key} = {val}");
    cfg.insert(key, val);
    println!("Stored: {:?}", cfg.get("region"));
}`,
          explanation: {
            bn: "`HashMap::insert(K, V)` নন-`Copy` কী ও ভ্যালুর ওনারশিপ নিয়ে নেয়। ইনসার্টের আগে লগ প্রিন্ট করো, অথবা পরে `cfg.get(\"region\")` দিয়ে ধার নিয়ে পড়ো।",
            en: "`HashMap::insert` takes ownership of non-`Copy` keys and values; log before inserting or read back via `.get()`.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "সিনিয়র Rust পারফরম্যান্স অভ্যাস: `BTreeMap`, `Cow<'a, str>` ও `HashMap` বোরোড লুকআপ",
          en: "Production Collection Habits: `Borrow` Lookups, `BTreeMap` & `Vec` Reuse",
        },
        intro: {
          bn: "হাই-থ্রুপুট সার্ভিসে শুধু সঠিক কালেকশন বেছে নিলেই মেমোরি অ্যালোকেশন অর্ধেক কমে যায়।",
          en: "Small standard-library choices eliminate thousands of unnecessary heap allocations per second in real Rust services.",
        },
        blocks: [
          {
            title: {
              bn: "১. `HashMap<String, V>`-এ `&str` দিয়ে জিরো-অ্যালোকেশন লুকআপ",
              en: "1. Zero-Allocation Lookups on `HashMap<String, V>` With `&str`",
            },
            body: {
              bn: "`String` `Borrow<str>` ইমপ্লিমেন্ট করে — তাই তোমার ম্যাপের কী `String` হলেও `.get(\"admin\")` কল করতে নতুন `String::from(\"admin\")` অ্যালোকেট করতে হয় না!",
              en: "Because `String` implements `Borrow<str>`, you can query a `HashMap<String, u32>` directly with a `&str` without allocating a temporary `String`.",
            },
            lang: "rust",
            code: `use std::collections::HashMap;

fn lookup(users: &HashMap<String, u32>, name: &str) -> Option<u32> {
    users.get(name).copied() // Zero heap allocation!
}`,
          },
          {
            title: {
              bn: "২. `HashMap` বনাম `BTreeMap` — কখন কোনটি?",
              en: "2. `HashMap` vs `BTreeMap` — Choosing the Right Map",
            },
            body: {
              bn: "গড় `O(1)` লুকআপ ও অর্ডার গুরুত্বপূর্ণ না হলে `HashMap` নাও। কিন্তু সর্টেড অর্ডার, রেঞ্জ কোয়েরি (`.range(10..50)`), বা ডিটারমিনিস্টিক সিরিয়ালাইজেশন দরকার হলে স্ট্যান্ডার্ড লাইব্রেরির **`BTreeMap`** ব্যবহার করো।",
              en: "Pick `HashMap` for average `O(1)` point lookups when order does not matter; pick `BTreeMap` when you need sorted keys, deterministic output, or range queries.",
            },
            lang: "rust",
            code: `use std::collections::BTreeMap;

fn sorted_ranges() {
    let mut prices = BTreeMap::new();
    prices.insert(500, "Mouse");
    prices.insert(1500, "Keyboard");
    prices.insert(8000, "Monitor");
    for (p, item) in prices.range(500..=2000) {
        println!("{item}: {p}");
    }
}`,
          },
        ],
        checklist: [
          {
            bn: "আগে সাইজ অনুমান করা গেলে `Vec::with_capacity` ও `HashMap::with_capacity` ব্যবহার করো।",
            en: "Use `Vec::with_capacity` and `HashMap::with_capacity` whenever size is known or estimable.",
          },
          {
            bn: "ফাংশনের ইনপুটে `&String` নয় `&str`, এবং `&Vec<T>` নয় `&[T]` নাও।",
            en: "Take `&str` instead of `&String`, and `&[T]` instead of `&Vec<T>` in function parameters.",
          },
          {
            bn: "ইউজার-প্রদত্ত টেক্সটে কখনো `&s[a..b]` নয় — `.chars()`, `.char_indices()`, বা `.get(a..b)` ব্যবহার করো।",
            en: "Never raw-slice untrusted UTF-8 text; use `.chars()`, `.char_indices()`, or `.get()`.",
          },
          {
            bn: "ম্যাপে চেক-অ্যান্ড-ইনসার্টে সবসময় `entry().or_insert()` / `or_insert_with()` ব্যবহার করো।",
            en: "Prefer `entry().or_insert()` / `or_insert_with()` over separate `contains_key` + `insert` calls.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: UTF-8 ক্যারেক্টার ফ্রিকোয়েন্সি কাউন্টার",
          en: "Mini Challenge: UTF-8 Character Frequency Counter",
        },
        prompt: {
          bn: "একটি ফাংশন `fn char_counts(text: &str) -> HashMap<char, usize>` লেখো যা হোয়াইটস্পেস বাদ দিয়ে প্রতিটি ইউনিকোড `char` কতবার এসেছে তা `entry().or_insert(0)` ব্যবহার করে গণনা করবে। এরপর সবচেয়ে বেশি আসা অক্ষরটি বের করো।",
          en: "Write `fn char_counts(text: &str) -> HashMap<char, usize>` that ignores whitespace and counts each Unicode scalar `char` using `entry().or_insert(0)`, then prints the most frequent character.",
        },
        hint: {
          bn: "`text.chars().filter(|c| !c.is_whitespace())`-এর ওপর লুপ চালাও এবং `*map.entry(c).or_insert(0) += 1;` করো।",
          en: "Iterate over `text.chars().filter(|c| !c.is_whitespace())` and update `*counts.entry(ch).or_insert(0) += 1;`.",
        },
        lang: "rust",
        sampleSolution: `use std::collections::HashMap;

fn char_counts(text: &str) -> HashMap<char, usize> {
    let mut counts = HashMap::new();
    for ch in text.chars().filter(|c| !c.is_whitespace()) {
        *counts.entry(ch).or_insert(0) += 1;
    }
    counts
}

fn main() {
    let counts = char_counts("rust 🦀 rust éé");
    let top = counts.iter().max_by_key(|&(_, count)| count);
    println!("Counts: {:?}", counts);
    println!("Most frequent: {:?}", top);
}`,
      },
      nextBridge: {
        text: {
          bn: "কালেকশন ও UTF-8-এ নিরাপদ `Option<T>` হ্যান্ডলিং শিখলে। কিন্তু যখন কোনো অপারেশন শুধু 'নেই' নয়, বরং নির্দিষ্ট কারণে **ব্যর্থ** হয় (যেমন ফাইল পাওয়া যায়নি বা নেটওয়ার্ক টাইমআউট), তখন আসে Rust-এর সবচেয়ে শক্তিশালী এরর সিস্টেম — `Result<T, E>`, `?` অপারেটর, `thiserror` ও `anyhow`!",
          en: "You now handle absence safely with `Option<T>`. Next, learn how Rust models rich recoverable failures without exceptions using `Result<T, E>`, the `?` operator, custom error enums, `thiserror`, and `anyhow`.",
        },
        nextSlug: "rust-error-handling-result",
        nextTitle: {
          bn: "Error Handling: `panic!` vs `Result<T, E>`, `?`, `thiserror` ও `anyhow`",
          en: "Error Handling: `panic!` vs `Result<T, E>`, `?`, `thiserror` & `anyhow`",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 45: Error Handling (panic! vs Result<T, E>, ?, thiserror & anyhow)
  // =========================================================================
  {
    slug: "rust-error-handling-result",
    stageId: 1,
    order: 45,
    rustCurriculumTier: 1,
    codeMode: "rust-only",
    title: {
      bn: "Error Handling: `panic!` বনাম `Result<T, E>`, `?` অপারেটর, `thiserror` ও `anyhow`",
      en: "Error Handling: `panic!` vs `Result<T, E>`, `?` Operator, `thiserror` & `anyhow`",
    },
    shortTitle: {
      bn: "Result, ? & Errors",
      en: "Result, ? & Errors",
    },
    summary: {
      bn: "অপুনরুদ্ধারযোগ্য `panic!` বনাম পুনরুদ্ধারযোগ্য `Result<T, E>`, প্রোডাকশনে `.unwrap()` কেন বিপজ্জনক (`.expect()` ও `?` অপারেটর), `Display`/`Error` ট্রেইটসহ কাস্টম এরর `enum`, এবং `thiserror` (লাইব্রেরি) বনাম `anyhow` (অ্যাপ্লিকেশন) ইডিয়ম শেখো।",
      en: "Master unrecoverable `panic!` vs recoverable `Result<T, E>`, why `.unwrap()` breaks production (`.expect()` and `?` propagation), custom error enums implementing `Display`/`Error`, and the production split between `thiserror` (libraries) and `anyhow` (applications).",
    },
    readMinutes: 18,
    difficulty: "Intermediate",
    prerequisites: ["rust-collections-utf8-strings"],
    whyItMatters: {
      bn: "Exceptions থাকা ভাষায় যেকোনো ফাংশন গোপনে ক্র্যাশ ছুড়ে দিয়ে কল স্ট্যাক উড়িয়ে দিতে পারে — ফাংশন সিগনেচার দেখে তা বোঝার উপায় নেই। Rust-এ ব্যর্থতা একটি সাধারণ রিটার্ন ভ্যালু (`Result<T, E>`), তাই প্রতিটি সম্ভাব্য এরর ফাংশনের টাইপ সিগনেচারেই দৃশ্যমান এবং কম্পাইলার নিশ্চিত করে যে কোনো এরর নীরবে হারিয়ে যাবে না।",
      en: "In exception-based languages, any call can invisibly throw and unwind half the stack without warning in its signature. Rust models recoverable failure as an ordinary value (`Result<T, E>`), making failure paths explicit in function types and impossible to ignore silently.",
    },
    mentalModel: {
      heading: {
        bn: "বাগ (Bug) হলে `panic!`, কিন্তু প্রত্যাশিত ব্যর্থতা (Expected Failure) হলে `Result<T, E>`",
        en: "`panic!` Is for Programmer Bugs; `Result<T, E>` Is for Expected Runtime Failures",
      },
      paragraphs: [
        {
          bn: "Rust এররকে দুই ভাগে স্পষ্টভাবে আলাদা করে (*The Book* Ch. 9): **Unrecoverable errors (`panic!`)** এবং **Recoverable errors (`Result<T, E>`)**। অ্যারে বাউন্ড ছাড়ানো, অসম্ভব ইনভ্যারিয়েন্ট ভেঙে যাওয়া, বা হার্ডকোডেড স্ট্যাটিক রেজেক্স ফেল করা — এগুলো প্রোগ্রামারের বাগ, যেখানে `panic!` যুক্তিযুক্ত (ডিফল্টভাবে স্ট্যাক unwind করে ডেস্ট্রাক্টর চালায়; ছোট বাইনারির জন্য `Cargo.toml`-এ `panic = \"abort\"` করা যায়)। কিন্তু ফাইল না পাওয়া, ইউজারের ভুল ইনপুট, বা নেটওয়ার্ক টাইমআউট — এগুলো স্বাভাবিক ঘটনা, তাই এগুলো অবশ্যই `Result<T, E>` রিটার্ন করবে।",
          en: "Rust draws a hard line between **unrecoverable bugs (`panic!`)** and **recoverable failures (`Result<T, E>`)**. Violated invariants and out-of-bounds indexing warrant `panic!` (which unwinds the stack cleanly by default, or terminates immediately under `panic = \"abort\"`). Missing files, bad user input, and network timeouts are expected runtime conditions and belong in `Result<T, E>`.",
        },
        {
          bn: "প্রোডাকশন কোডে অন্ধভাবে **`.unwrap()`** লেখা মানে টাইম-বোমা পুঁতে রাখা — একটি খারাপ HTTP রিকোয়েস্ট পুরো ওয়ার্কার থ্রেড ক্র্যাশ করে দিতে পারে! যদি কোনো কন্ডিশন গাণিতিকভাবে নিশ্চিত থাকে (যেমন স্ট্যাটিক কনস্ট্যান্ট পার্সিং), তবে `.unwrap()`-এর বদলে **`.expect(\"invariant reason\")`** লেখো যাতে ক্র্যাশ হলেও *কেন* অসম্ভব ছিল তা বোঝা যায়। আর বাকি সব জায়গায় **`?` অপারেটর** ব্যবহার করো: এটি `Ok(v)` খুলে দেয় এবং `Err(e)` হলে স্বয়ংক্রিয়ভাবে `From::from(e)` চালিয়ে কলারের কাছে এরর পাঠিয়ে দেয়!",
          en: "Sprinkling **`.unwrap()`** across production code plants crash bombs—one malformed request can bring down a worker thread. Reserve **`.expect(\"why this cannot fail\")`** strictly for mathematically guaranteed invariants. Everywhere else, propagate errors cleanly with **`?`**, which unwraps `Ok(v)` or converts and returns `Err(From::from(e))` automatically.",
        },
        {
          bn: "*Rust for Rustaceans* (Ch. 4) ও *Zero To Production In Rust* (Ch. 8)-এর সোনালি নিয়ম হলো **Enumeration বনাম Erased Error**: তুমি যখন **লাইব্রেরি ক্রেট** লিখছো, তখন কলারকে প্রতিটি এরর ভ্যারিয়েন্ট `match` করে সিদ্ধান্ত নিতে হতে পারে — তাই কাস্টম এরর `enum` বানাও (`Display` + `std::error::Error`, বাস্তবে **`thiserror`** ডিরাইভ ম্যাক্রো দিয়ে)। আর তুমি যখন **অ্যাপ্লিকেশন / CLI / সার্ভার হ্যান্ডলার** লিখছো যেখানে শুধু কনটেক্সটসহ লগ ও রিপোর্ট করাই লক্ষ্য, তখন **`anyhow::Result<T>`** + `.context(\"...\")` ব্যবহার করো!",
          en: "The production consensus (*Rust for Rustaceans* Ch. 4 & *Zero To Production In Rust* Ch. 8) splits errors by role: in **libraries**, expose structured, matchable error `enum`s implementing `Display` + `std::error::Error` (ergonomically derived with **`thiserror`**). In **applications** (CLIs, binaries, top-level handlers) where errors are reported rather than matched programmatically, use **`anyhow::Result<T>`** with `.context(...)` chains.",
        },
      ],
      analogy: {
        bn: "`panic!` হলো প্লেনের ইমারজেন্সি ইজেক্ট বাটন — ইঞ্জিন খুলে পড়লে তখনই চাপবে। আর `Result<T, E>` হলো এয়ার ট্রাফিক কন্ট্রোলের রেডিও মেসেজ: 'রানওয়ে ব্যস্ত, বিকল্প রানওয়েতে নামো' — যা পাইলট শান্তভাবে হ্যান্ডেল করে ফ্লাইট চালু রাখে!",
        en: "`panic!` is an aircraft ejection seat—reserved for catastrophic structural failure. `Result<T, E>` is an air-traffic radio advisory ('runway busy, divert to runway 2') that the pilot handles calmly without abandoning the plane.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: `fn read_port() -> Result<u16, std::io::Error>` ফাংশনের ভেতরে তুমি লিখলে `let text = std::fs::read_to_string(\"port.txt\")?; let port: u16 = text.trim().parse()?;` — এটি কি কম্পাইল হবে?",
        en: "Predict first: inside `fn read_port() -> Result<u16, std::io::Error>`, you write `let text = std::fs::read_to_string(\"port.txt\")?; let port: u16 = text.trim().parse()?;`. Does this compile?",
      },
      answer: {
        bn: "**না, কম্পাইল এরর (`E0277`)!** প্রথম `?` থেকে আসে `io::Error` (যা রিটার্ন টাইপের সাথে মেলে), কিন্তু দ্বিতীয় `?` (`.parse()`) থেকে আসে `ParseIntError`, এবং `io::Error` `From<ParseIntError>` ইমপ্লিমেন্ট করে না! সমাধান: নিজের কাস্টম `ConfigError` enum বানিয়ে দুটোর জন্য `From` ইমপ্লিমেন্ট করা (অথবা অ্যাপে `anyhow::Result<u16>`)।",
        en: "**No—compile error (`E0277`)!** The first `?` produces `io::Error`, but `.parse()?` produces `ParseIntError`, and `io::Error` does not implement `From<ParseIntError>`. Define a custom `ConfigError` enum implementing `From` for both (or return `anyhow::Result<u16>` in an app).",
      },
    },
    visualizerId: "safety-compare",
    visualizerIntro: {
      bn: "নিচের Safety Comparison ভিজ্যুয়ালাইজারে দেখো কীভাবে C-এর ইরর-কোড ইগনোর করা বা আনচেকড এক্সেপশনের বিপরীতে Rust-এর `#[must_use]` `Result<T, E>` কম্পাইল-টাইমে এরর হ্যান্ডলিং বাধ্যতামূলক করে।",
      en: "Compare error-safety models below to see how Rust's `#[must_use]` `Result<T, E>` eliminates ignored C return codes and invisible runtime exceptions.",
    },
    codeExample: {
      title: {
        bn: "কাস্টম `ConfigError` Enum (`Display` + `Error` + `From`) ও `?` অপারেটর চেইন",
        en: "Custom `ConfigError` Enum (`Display` + `Error` + `From`) With `?` Propagation",
      },
      description: {
        bn: "কোনো এক্সটার্নাল ক্রেট ছাড়াই স্ট্যান্ডার্ড লাইব্রেরিতে প্রোডাকশন-মানের এরর enum (`Display`, `std::error::Error::source`, `From`) এবং `Result` রিটার্নিং `main`।",
        en: "A zero-dependency runnable Rust program demonstrating custom error enums (`Display`, `std::error::Error::source`, `From` conversions) and `?` propagation.",
      },
      c: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
// C returns sentinel integers (-1) and sets thread-local errno, easy to ignore.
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
        code: `use std::error::Error;
use std::fmt;
use std::num::ParseIntError;

#[derive(Debug)]
enum ConfigError {
    MissingKey(&'static str),
    InvalidPort { raw: String, source: ParseIntError },
    PortOutOfRange(u16),
}

impl fmt::Display for ConfigError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            ConfigError::MissingKey(key) => write!(f, "missing required config key '{key}'"),
            ConfigError::InvalidPort { raw, .. } => write!(f, "invalid port '{raw}'"),
            ConfigError::PortOutOfRange(p) => write!(f, "port {p} must be between 1024 and 65535"),
        }
    }
}

impl Error for ConfigError {
    fn source(&self) -> Option<&(dyn Error + 'static)> {
        match self {
            ConfigError::InvalidPort { source, .. } => Some(source),
            ConfigError::MissingKey(_) | ConfigError::PortOutOfRange(_) => None,
        }
    }
}

fn parse_port(input: Option<&str>) -> Result<u16, ConfigError> {
    let raw = input.ok_or(ConfigError::MissingKey("APP_PORT"))?;
    let port: u16 = raw.trim().parse().map_err(|source| ConfigError::InvalidPort {
        raw: raw.to_string(),
        source,
    })?;
    if port < 1024 {
        return Err(ConfigError::PortOutOfRange(port));
    }
    Ok(port)
}

fn main() {
    for sample in [Some("8080"), Some("80"), Some("abc"), None] {
        match parse_port(sample) {
            Ok(port) => println!("OK -> listening on port {port}"),
            Err(err) => {
                eprintln!("ERR -> {err}");
                if let Some(cause) = err.source() {
                    eprintln!("       caused by: {cause}");
                }
            }
        }
    }
}`,
        note: {
          bn: "খেয়াল করো: প্রতিটি ব্যর্থতা স্পষ্টভাবে টাইপ করা হয়েছে, `err.source()` মূল `ParseIntError`-কে সংরক্ষণ করেছে, এবং `main`-এ একটিও `.unwrap()` নেই!",
          en: "Every failure mode is strongly typed, `Error::source()` preserves the underlying `ParseIntError` chain, and not a single `.unwrap()` appears anywhere.",
        },
        runCmd: "cargo run",
      },
      csharp: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
// C# signals failures primarily via exceptions (try/catch) or Try* patterns.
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
        title: { bn: "`panic!` বাগের জন্য; `Result<T, E>` প্রত্যাশিত ব্যর্থতার জন্য", en: "Reserve `panic!` for bugs; use `Result<T, E>` for expected failures" },
        detail: {
          bn: "ইউজার ইনপুট, ফাইল I/O, বা নেটওয়ার্ক কল কখনো প্যানিক করা উচিত নয় — সবসময় `Result` ফেরত দাও।",
          en: "Never panic on untrusted input, missing files, or network errors—return `Result<T, E>` so callers can recover.",
        },
      },
      {
        title: { bn: "প্রোডাকশনে `.unwrap()` নয় — `?` অথবা ডকুমেন্টেড `.expect()`", en: "Ban blind `.unwrap()` in production—use `?` or documented `.expect()`" },
        detail: {
          bn: "`?` এরর প্রোপাগেট করে এবং স্বয়ংক্রিয়ভাবে `From` কনভার্সন চালায়; `.expect(\"...\")` কেবল নিশ্চিত ইনভ্যারিয়েন্ট ব্যাখ্যা করতে ব্যবহার করো।",
          en: "`?` propagates errors cleanly with `From` conversion; `.expect(\"reason\")` documents invariants that must hold.",
        },
      },
      {
        title: { bn: "`std::error::Error` + `Display` + `source()` = পূর্ণ এরর চেইন", en: "Implement `Display` + `std::error::Error` with `source()`" },
        detail: {
          bn: "`Display` ইউজার-বান্ধব মেসেজ দেয়, `Debug` ডেভেলপার ডিটেইল দেয়, আর `source()` মূল রুট-কজ এরর চেইন ধরে রাখে।",
          en: "`Display` gives concise human messages, `Debug` aids diagnostics, and `source()` preserves the underlying cause chain.",
        },
      },
      {
        title: { bn: "লাইব্রেরিতে `thiserror`, অ্যাপ্লিকেশনে `anyhow`", en: "Use `thiserror` in libraries and `anyhow` in applications" },
        detail: {
          bn: "লাইব্রেরির এরর `match`-যোগ্য হতে হবে (`thiserror`), আর অ্যাপ্লিকেশনে সমৃদ্ধ `.context(...)` রিপোর্ট দরকার (`anyhow`)।",
          en: "`thiserror` eliminates boilerplate for structured library enums; `anyhow` gives ergonomic erased errors with `.context()` for binaries.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "এরর প্রোপাগেশন মেকানিজম", en: "Error Propagation Mechanism" },
        c: { bn: "রিটার্ন কোড (`-1`/`NULL`) + `errno` — চেক করা ঐচ্ছিক", en: "Return codes (`-1`/`NULL`) + `errno`; easy to forget checking" },
        rust: { bn: "`Result<T, E>` (`#[must_use]`) + `?` অপারেটর — হ্যাপি পাথে জিরো এক্সেপশন ওভারহেড", en: "`Result<T, E>` (`#[must_use]`) + `?` operator; explicit in signatures, zero exception table overhead" },
        csharp: { bn: "এক্সেপশন (`throw`/`try`/`catch`) — স্ট্যাক আনওয়াইন্ড ব্যয়বহুল এবং সিগনেচারে অদৃশ্য", en: "Exceptions (`throw`/`try`/`catch`); invisible in signatures and expensive on hot error paths" },
      },
      {
        label: { bn: "অপুনরুদ্ধারযোগ্য ক্র্যাশ", en: "Unrecoverable Failures" },
        c: { bn: "`abort()` বা অনির্ধারিত আচরণ (UB)", en: "`abort()` or silent Undefined Behavior" },
        rust: { bn: "`panic!` (ডিফল্ট unwind অথবা `panic = \"abort\"`, `RUST_BACKTRACE=1`)", en: "`panic!` (controlled stack unwind or `panic = \"abort\"`, inspectable with `RUST_BACKTRACE=1`)" },
        csharp: { bn: "আনহ্যান্ডেল্ড `Exception` বা `Environment.FailFast`", en: "Unhandled `Exception` or `Environment.FailFast`" },
      },
      {
        label: { bn: "কনটেক্সট চেইনিং", en: "Error Context Chaining" },
        c: { bn: "ম্যানুয়াল এরর স্ট্রিং বাফার পাস করতে হয়", en: "Requires manual error buffer passing" },
        rust: { bn: "`Error::source()` + `thiserror` (`#[from]`, `#[source]`) / `anyhow::Context`", en: "`Error::source()` + `thiserror` (`#[from]`, `#[source]`) / `anyhow::Context`" },
        csharp: { bn: "`Exception.InnerException` ও কাস্টম এক্সেপশন সাবক্লাস", en: "`Exception.InnerException` and exception subclasses" },
      },
    ],
    quiz: [
      {
        id: "rs-t1-l3-q1",
        question: {
          bn: "একটি ফাংশনে `let data = fs::read_to_string(path)?;` ব্যবহার করতে হলে ওই ফাংশনের রিটার্ন টাইপ কী হতে পারে?",
          en: "To use `let data = fs::read_to_string(path)?;` inside a function, what requirement must the function's return type satisfy?",
        },
        options: [
          { bn: "যেকোনো রিটার্ন টাইপ — `?` ব্যর্থ হলে অটো প্যানিক করে", en: "Any return type—`?` panics automatically on `Err`" },
          { bn: "`Result<T, E>` যেখানে `E: From<std::io::Error>` ইমপ্লিমেন্টেড (যেমন `Result<_, io::Error>`, কাস্টম এরর, বা `anyhow::Result<_>`)", en: "`Result<T, E>` where `E` implements `From<std::io::Error>` (e.g., `io::Error`, custom error, or `anyhow::Result`)" },
          { bn: "শুধুমাত্র `Option<T>`", en: "Only `Option<T>`" },
          { bn: "ফাংশনটি অবশ্যই `unsafe` হতে হবে", en: "The function must be marked `unsafe`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`?` অপারেটর কখনো প্যানিক করে না; এটি `Err(e)` পেলে `From::from(e)` কল করে ফাংশন থেকে তাড়াতাড়ি রিটার্ন করে। তাই ফাংশনের রিটার্ন এরর টাইপটি `From<std::io::Error>` সাপোর্ট করতে হবে।",
          en: "`?` early-returns `Err(From::from(e))`, requiring the enclosing function's return type to accept that error via `From`.",
        },
      },
      {
        id: "rs-t1-l3-q2",
        question: {
          bn: "Rust ইকোসিস্টেমে `thiserror` এবং `anyhow` ক্রেটের আদর্শ ব্যবহারের পার্থক্য কী?",
          en: "What is the idiomatic division of responsibility between `thiserror` and `anyhow` in production Rust?",
        },
        options: [
          { bn: "`thiserror` শুধুমাত্র `panic!` ধরে, আর `anyhow` শুধুমাত্র `Option` হ্যান্ডেল করে", en: "`thiserror` catches panics while `anyhow` handles `Option`" },
          { bn: "পাবলিক লাইব্রেরি ক্রেটে স্ট্রাকচার্ড/ম্যাচযোগ্য এরর `enum` বানাতে `thiserror`; অ্যাপ্লিকেশন/CLI/বাইনারিতে এরর কনটেক্সট ও রিপোর্টিংয়ের জন্য `anyhow`", en: "`thiserror` for structured, matchable error enums in libraries; `anyhow` for ergonomic context-rich error reporting in applications" },
          { bn: "`anyhow` লাইব্রেরির জন্য আর `thiserror` অ্যাপ্লিকেশনের জন্য", en: "`anyhow` for libraries and `thiserror` for applications" },
          { bn: "দুটোই একসাথে একই প্রজেক্টে ব্যবহার করা নিষিদ্ধ", en: "They cannot be used in the same workspace" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "লাইব্রেরির ব্যবহারকারীদের বিভিন্ন এরর কেস আলাদাভাবে `match` করে রিট্রাই বা ফলব্যাক করতে হয় (`thiserror`), আর অ্যাপ্লিকেশন লেয়ারে সব এরর একত্র করে `.context(...)` সহ লগ করা সহজ (`anyhow`)।",
          en: "Library consumers need typed variants they can match (`thiserror`), whereas applications mainly attach context and report/log failures (`anyhow`).",
        },
      },
      {
        id: "rs-t1-l3-q3",
        question: {
          bn: "`Cargo.toml`-এর `[profile.release]`-এ `panic = \"abort\"` সেট করলে কী পরিবর্তন ঘটে?",
          en: "What changes when you set `panic = \"abort\"` under `[profile.release]` in `Cargo.toml`?",
        },
        options: [
          { bn: "সব `Result::Err` প্যানিকে পরিণত হয়", en: "All `Result::Err` values automatically panic" },
          { bn: "প্যানিক হলে স্ট্যাক unwinding না করে OS সাথে সাথে প্রসেস বন্ধ করে দেয়, ফলে বাইনারি সাইজ ছোট হয় (তবে `Drop` চলে না)", en: "On panic, the process terminates immediately without stack unwinding, shrinking binary size (skipping `Drop` cleanup)" },
          { bn: "প্রোগ্রাম প্যানিক করলে অটোমেটিক রিস্টার্ট হয়", en: "The binary restarts automatically after a panic" },
          { bn: "`RUST_BACKTRACE=1` নিষ্ক্রিয় হয়ে যায় এবং কম্পাইল ব্যর্থ হয়", en: "Compilation fails unless `unsafe` is enabled" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "ডিফল্ট `panic = \"unwind\"` প্রতিটি স্ট্যাক ফ্রেম পরিষ্কার (`Drop`) করে বের হয়; `panic = \"abort\"` আনওয়াইন্ডিং টেবিল বাদ দেওয়ায় বাইনারি ছোট হয়, কিন্তু ফ্লাশ/ক্লিনআপ `Drop` চলে না।",
          en: "Aborting omits unwinding tables for smaller binaries and faster aborts, at the cost of skipping stack `Drop` destructors and `catch_unwind`.",
        },
      },
      {
        id: "rs-t1-l3-q4",
        question: {
          bn: "একটি `Option<u32>` ভ্যালু `maybe_id`-কে `Result<u32, AppError>`-এ রূপান্তর করে `?` দিয়ে প্রোপাগেট করার সবচেয়ে ক্লিন উপায় কোনটি?",
          en: "What is the cleanest way to convert `maybe_id: Option<u32>` into `Result<u32, AppError>` so you can apply `?`?",
        },
        options: [
          { bn: "`maybe_id.unwrap()?`", en: "`maybe_id.unwrap()?`" },
          { bn: "`maybe_id.ok_or(AppError::MissingId)?` (অথবা লেজিভাবে `ok_or_else(|| ...)`)", en: "`maybe_id.ok_or(AppError::MissingId)?` (or lazily `ok_or_else(|| ...)`)" },
          { bn: "`Result::from(maybe_id)?`", en: "`Result::from(maybe_id)?`" },
          { bn: "`maybe_id.expect(\"err\")?`", en: "`maybe_id.expect(\"err\")?`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`Option::ok_or` (কনস্ট্যান্ট এরর) বা `Option::ok_or_else` (অ্যালোকেশন লাগলে লেজি ক্লোজার) `Some(v)` -> `Ok(v)` এবং `None` -> `Err(err)` করে দেয়, তারপর `?` চালানো যায়।",
          en: "`ok_or` / `ok_or_else` bridges `Option<T>` to `Result<T, E>` without panicking, ready for `?`.",
        },
      },
      {
        id: "rs-t1-l3-q5",
        question: {
          bn: "যদি তুমি `let _ = file.write_all(b\"hi\");` না লিখে শুধু `file.write_all(b\"hi\");` লেখো, তাহলে `rustc` ওয়ার্নিং দেয় কেন?",
          en: "Why does `rustc` emit a compiler warning if you call `file.write_all(b\"hi\");` without handling its return value?",
        },
        options: [
          { bn: "`write_all` ডেপ্রিকেটেড হয়ে গেছে", en: "`write_all` is deprecated" },
          { bn: "`Result<T, E>` টাইপটি `#[must_use]` অ্যাট্রিবিউট দিয়ে চিহ্নিত, তাই সম্ভাব্য ব্যর্থতা নীরবে উপেক্ষা করা আটকানো হয়", en: "`Result<T, E>` is annotated with `#[must_use]`, warning whenever a fallible operation's result is silently discarded" },
          { bn: "`write_all` শুধু `unsafe` ব্লকে চলে", en: "`write_all` requires an `unsafe` block" },
          { bn: "সেমিকোলন দেওয়া নিষিদ্ধ", en: "Semicolons are forbidden on I/O calls" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`Result`-এ `#[must_use]` থাকায় রিটার্ন ভ্যালু না দেখলে কম্পাইলার `unused Result that must be used` ওয়ার্নিং দেয় — C-এর মতো নীরবে এরর হারিয়ে যাওয়ার সুযোগ থাকে না।",
          en: "Marking `Result` as `#[must_use]` catches forgotten error checks at compile time instead of letting I/O failures disappear silently.",
        },
      },
    ],
    furtherReading: [
      {
        title: "The Rust Programming Language — Chapter 9: Error Handling",
        author: "Steve Klabnik & Carol Nichols",
        section: { bn: "Unrecoverable panic!, Recoverable Result<T, E> & ? operator", en: "Unrecoverable panic!, Recoverable Result<T, E> & ? operator" },
        isFree: true,
        url: "https://doc.rust-lang.org/book/ch09-00-error-handling.html",
      },
      {
        title: "Rust for Rustaceans — Chapter 4: Error Handling",
        author: "Jon Gjengset",
        section: { bn: "Enumeration vs Erased Errors, Error::source & downcasting", en: "Enumeration vs Erased Errors, Error::source & downcasting" },
        isFree: false,
        url: "https://rust-for-rustaceans.com/",
      },
      {
        title: "std::error::Error Trait Documentation",
        author: "The Rust Standard Library",
        section: { bn: "Display, Debug & source() error chains", en: "Display, Debug & source() error chains" },
        isFree: true,
        url: "https://doc.rust-lang.org/std/error/trait.Error.html",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "Rust Error Handling-এর ৫টি মূল পরিভাষা",
          en: "5 Core Terms of Rust Error Handling",
        },
        intro: {
          bn: "প্রোডাকশন-মানের Rust এরর আর্কিটেকচার বুঝতে এই ৫টি কনসেপ্ট অপরিহার্য।",
          en: "These five building blocks govern every serious Rust library and backend service.",
        },
        terms: [
          {
            term: "Result<T, E>",
            meaning: {
              bn: "স্ট্যান্ডার্ড `enum Result<T, E> { Ok(T), Err(E) }` যা `#[must_use]` সহ সম্ভাব্য ব্যর্থতা প্রকাশ করে।",
              en: "The standard `#[must_use]` `enum Result<T, E> { Ok(T), Err(E) }` representing either success or typed failure.",
            },
          },
          {
            term: "? Operator",
            meaning: {
              bn: "`Ok(v)` হলে `v` বের করে দেয়; `Err(e)` হলে `From::from(e)` দিয়ে কনভার্ট করে ফাংশন থেকে তাড়াতাড়ি রিটার্ন করে।",
              en: "Unwraps `Ok(v)` or returns `Err(From::from(e))` early from the enclosing function.",
            },
          },
          {
            term: "Unwinding vs Abort",
            meaning: {
              bn: "প্যানিক হলে স্ট্যাক ফ্রেম ধরে প্রতিটি `Drop` চালানো (`unwind`), নাকি সরাসরি OS-কে দিয়ে প্রসেস থামানো (`abort`)।",
              en: "Whether `panic!` walks back up the stack running `Drop` destructors (`unwind`) or terminates immediately (`abort`).",
            },
          },
          {
            term: "thiserror",
            meaning: {
              bn: "লাইব্রেরি ক্রেটের জন্য প্রোসিডিউরাল ম্যাক্রো (`#[derive(Error)]`, `#[error(\"...\")]`, `#[from]`) যা কাস্টম এরর `enum`-এর বয়লারপ্লেট কমায়।",
              en: "Derive macro crate (`#[derive(Error)]`) that generates `Display`, `Error`, and `From` impls for structured library error enums.",
            },
          },
          {
            term: "anyhow",
            meaning: {
              bn: "অ্যাপ্লিকেশন/বাইনারির জন্য টাইপ-ইরেজড এরর ক্রেট (`anyhow::Result<T>`), যা যেকোনো `Error` গ্রহণ করে এবং `.context(...)` চেইন যোগ করে।",
              en: "Type-erased error crate (`anyhow::Result<T>`) for applications, accepting any `std::error::Error` with `.context(...)` annotations.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "ভুল পদ্ধতি: প্রোডাকশন কোডে `.unwrap()`-এর বন্যা",
          en: "Anti-Pattern: Chaining `.unwrap()` on Untrusted Input & I/O",
        },
        intro: {
          bn: "দ্রুত প্রোটোটাইপে `.unwrap()` লেখা লোভনীয় — কিন্তু ফাইল না থাকলেই পুরো অ্যাপ ক্র্যাশ করে কোনো কনটেক্সট ছাড়াই মরে যায়!",
          en: "Chaining `.unwrap()` compiles fast, but the first missing file or bad line crashes the entire process with a raw panic.",
        },
        lang: "rust",
        code: `use std::fs;

fn load_timeout_ms(path: &str) -> u64 {
    let content = fs::read_to_string(path).unwrap(); // Panics if file missing!
    content.trim().parse::<u64>().unwrap()           // Panics if non-numeric!
}

fn main() {
    let ms = load_timeout_ms("missing_config.txt");
    println!("Timeout: {ms}ms");
}`,
        output: `thread 'main' panicked at src/main.rs:4:44:
called \`Result::unwrap()\` on an \`Err\` value: Os { code: 2, kind: NotFound, message: "No such file or directory" }
note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace`,
        whyItFailed: [
          {
            bn: "`load_timeout_ms`-এর সিগনেচারে `-> u64` দেখে কলার বুঝতেই পারেনি যে এটি I/O ফেল করে ক্র্যাশ করতে পারে।",
            en: "The signature `-> u64` hides two fallible operations, giving callers zero chance to fall back to a default timeout.",
          },
          {
            bn: "প্যানিক মেসেজে ফাইলটির নাম `missing_config.txt` পর্যন্ত আসেনি — প্রোডাকশন লগে ডিবাগ করা দুঃস্বপ্ন হয়ে দাঁড়ায়।",
            en: "The raw `io::Error` doesn't even include the filename, making production incident triage painful.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: `Result<T, E>` রিটার্ন করা ও কম্বিনেটর দিয়ে সেফ ফলব্যাক",
            en: "Step 1: Return `Result<T, E>` and Provide Safe Fallbacks",
          },
          explain: {
            bn: "প্যানিক না করে `Result` ফেরত দাও যাতে কলার নিজে সিদ্ধান্ত নিতে পারে — ডিফল্ট মান নেবে, রিট্রাই করবে, নাকি ইউজারকে জানাবে।",
            en: "Return `Result` from fallible functions so callers can recover via `match`, `unwrap_or`, or `unwrap_or_else`.",
          },
          lang: "rust",
          code: `fn parse_timeout_ms(raw: &str) -> Result<u64, std::num::ParseIntError> {
    raw.trim().parse::<u64>()
}

fn main() {
    let ok_ms = parse_timeout_ms("2500").unwrap_or(1000);
    let fallback_ms = parse_timeout_ms("not_a_number").unwrap_or_else(|e| {
        eprintln!("Invalid timeout ({e}), using default 1000ms");
        1000
    });
    println!("ok={ok_ms}ms, fallback={fallback_ms}ms");
}`,
          output: `Invalid timeout (invalid digit found in string), using default 1000ms
ok=2500ms, fallback=1000ms`,
          breakdown: [
            {
              bn: "`unwrap_or_else` লেজি ক্লোজার নেয় — এরর হলে তবেই লগ প্রিন্ট করে ডিফল্ট `1000` ফেরত দেয়।",
              en: "`unwrap_or_else` runs its closure only on `Err`, allowing structured logging plus a graceful default.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: `?` অপারেটর দিয়ে পরিষ্কার এরর প্রোপাগেশন",
            en: "Step 2: Clean Error Propagation With the `?` Operator",
          },
          explain: {
            bn: "বারবার `match ... { Ok(v) => v, Err(e) => return Err(e) }` না লিখে `?` ব্যবহার করো — কোড ছোট হয় অথচ ১০০% এক্সপ্লিসিট থাকে।",
            en: "Replace repetitive `match` boilerplate with `?` while keeping every exit point visually obvious.",
          },
          lang: "rust",
          code: `fn parse_pair(line: &str) -> Result<(i32, i32), String> {
    let (left, right) = line
        .split_once(':')
        .ok_or_else(|| format!("missing ':' in '{line}'"))?;
    let a = left.trim().parse::<i32>().map_err(|e| format!("bad left: {e}"))?;
    let b = right.trim().parse::<i32>().map_err(|e| format!("bad right: {e}"))?;
    Ok((a, b))
}

fn main() {
    println!("{:?}", parse_pair("12:34"));
    println!("{:?}", parse_pair("12:xx"));
    println!("{:?}", parse_pair("invalid"));
}`,
          output: `Ok((12, 34))
Err("bad right: invalid digit found in string")
Err("missing ':' in 'invalid'")`,
          breakdown: [
            {
              bn: "`ok_or_else` একটি `Option`-কে `Result`-এ কনভার্ট করে, আর `map_err` নিম্ন-স্তরের `ParseIntError`-কে কনটেক্সটসহ নতুন এররে রূপান্তর করে।",
              en: "`ok_or_else` converts `Option` into `Result`, and `map_err` enriches low-level errors before `?` returns them.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: কাস্টম Error Enum + `From` কনভার্সন (বিনা বয়লারপ্লেট `thiserror` তুলনাসহ)",
            en: "Step 3: Custom Error Enum With `From` (What `thiserror` Generates)",
          },
          explain: {
            bn: "একটি ফাংশনে একাধিক ভিন্ন এরর (`io::Error` ও `ParseIntError`) একসাথে `?` করতে কাস্টম `enum` ও `From` ইমপ্লিমেন্টেশন দেখো।",
            en: "Unify heterogeneous error types (`io::Error` + `ParseIntError`) under one typed domain enum with `From` impls.",
          },
          lang: "rust",
          code: `use std::fmt;
use std::io;
use std::num::ParseIntError;

#[derive(Debug)]
enum AppError {
    Io(io::Error),
    Parse(ParseIntError),
}

impl fmt::Display for AppError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            AppError::Io(e) => write!(f, "I/O failure: {e}"),
            AppError::Parse(e) => write!(f, "number parse failure: {e}"),
        }
    }
}

impl std::error::Error for AppError {}
impl From<io::Error> for AppError {
    fn from(e: io::Error) -> Self { AppError::Io(e) }
}
impl From<ParseIntError> for AppError {
    fn from(e: ParseIntError) -> Self { AppError::Parse(e) }
}

fn parse_positive(s: &str) -> Result<u32, AppError> {
    let n: u32 = s.parse()?; // Uses From<ParseIntError> automatically!
    Ok(n)
}

fn main() {
    match parse_positive("-5") {
        Ok(n) => println!("Parsed {n}"),
        Err(e) => println!("Caught typed error: {e}"),
    }
}`,
          output: `Caught typed error: number parse failure: invalid digit found in string`,
          breakdown: [
            {
              bn: "`From<ParseIntError>` থাকায় `s.parse()?` কোনো `.map_err(...)` ছাড়াই স্বয়ংক্রিয়ভাবে `AppError::Parse`-এ রূপান্তর হয়েছে!",
              en: "Implementing `From<ParseIntError>` lets `?` convert automatically with zero manual `.map_err` calls.",
            },
            {
              bn: "বাস্তব প্রজেক্টে `thiserror` ক্রেটের `#[derive(thiserror::Error)]` ও `#[from]` ঠিক এই কোডটিই কম্পাইল-টাইমে জেনারেট করে দেয়।",
              en: "In production crates, `#[derive(thiserror::Error)]` with `#[from]` generates this exact code for you.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: `thiserror` (লাইব্রেরি) বনাম `anyhow` (অ্যাপ্লিকেশন) প্যাটার্ন",
            en: "Step 4: Production Idiom — `thiserror` (Libraries) vs `anyhow` (Apps)",
          },
          explain: {
            bn: "ক্রেটের ধরন অনুযায়ী কোন এরর স্ট্র্যাটেজি নেবে? নিচের স্নিপেটটি বাস্তব প্রোডাকশন কোডবেসের আদর্শ কাঠামো দেখাচ্ছে।",
            en: "See how a real Rust repository pairs `thiserror` in its library crate with `anyhow` + `.context()` in its binary.",
          },
          lang: "rust",
          code: `// --- In library crate (Cargo.toml: thiserror = "2") ---
// #[derive(Debug, thiserror::Error)]
// pub enum AuthError {
//     #[error("invalid credentials for user {username}")]
//     InvalidCredentials { username: String },
//     #[error("database unreachable")]
//     Db(#[from] sqlx::Error),
// }

// --- In application binary (Cargo.toml: anyhow = "1") ---
// use anyhow::{Context, Result};
// fn run_app(cfg_path: &str) -> Result<()> {
//     let raw = std::fs::read_to_string(cfg_path)
//         .with_context(|| format!("failed to read config at {cfg_path}"))?;
//     println!("Loaded {} bytes", raw.len());
//     Ok(())
// }

// Runnable standard-library equivalent using Box<dyn Error>:
use std::error::Error;

fn run_demo(raw_port: &str) -> Result<u16, Box<dyn Error>> {
    let port: u16 = raw_port.parse()?;
    Ok(port)
}

fn main() {
    println!("Parsed port: {:?}", run_demo("443"));
    println!("Bad port: {:?}", run_demo("nope"));
}`,
          output: `Parsed port: Ok(443)
Bad port: Err(ParseIntError { kind: InvalidDigit })`,
          breakdown: [
            {
              bn: "দ্রুত স্ক্রিপ্ট বা জিরো-ডিপেন্ডেন্সি ডেমোতে `Box<dyn std::error::Error>` একটি মিনি `anyhow`-এর মতো কাজ করে।",
              en: "`Box<dyn Error>` works out of the box in `std` for small binaries; upgrade to `anyhow::Error` for `.context()` chains and backtraces.",
            },
            {
              bn: "কিন্তু পাবলিক লাইব্রেরিতে কখনোই `anyhow::Error` এক্সপোজ কোরো না — কলার যেন `match err { AuthError::InvalidCredentials { .. } => ... }` লিখতে পারে।",
              en: "Keep `anyhow` out of public library APIs so downstream callers can match concrete `thiserror` variants.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "Error Handling-এর ৪টি গুরুত্বপূর্ণ টুল ও পার্থক্য",
          en: "4 Key Error-Handling Methods & Idioms",
        },
        items: [
          {
            symbol: ".unwrap()",
            context: { bn: "প্রোটোটাইপ / টেস্টে", en: "Prototypes & unit tests" },
            meaning: {
              bn: "`Err` বা `None` হলে কোনো কাস্টম মেসেজ ছাড়াই প্যানিক করে — প্রোডাকশন কোডে এড়িয়ে চলো।",
              en: "Panics with a generic message on `Err`/`None`—avoid in production paths.",
            },
          },
          {
            symbol: ".expect(\"msg\")",
            context: { bn: "প্রমাণিত ইনভ্যারিয়েন্টে", en: "Proven invariants only" },
            meaning: {
              bn: "প্যানিক হলেও মেসেজ বলে *কেন* এটি বৈধ হওয়া উচিত ছিল (যেমন `.expect(\"static regex is valid\")`)।",
              en: "Documents the invariant expected to hold (e.g., static config parsing), never used for untrusted input.",
            },
          },
          {
            symbol: "?",
            context: { bn: "`Result`/`Option` ফাংশনে", en: "Inside fallible functions" },
            meaning: {
              bn: "`Err` হলে `From::from` চালিয়ে রিটার্ন করে; কখনোই প্যানিক করে না।",
              en: "Early-returns converted errors via `From`; never panics.",
            },
          },
          {
            symbol: "Box<dyn Error>",
            context: { bn: "স্ট্যান্ডার্ড টাইপ-ইরেজড এরর", en: "Stdlib type-erased error" },
            meaning: {
              bn: "যেকোনো `std::error::Error` টাইপকে হিপে ট্রাইট অবজেক্ট হিসেবে ধরে (কোনো এক্সটার্নাল ক্রেট ছাড়া)।",
              en: "Holds any `std::error::Error` behind a trait object with zero external dependencies.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "fs::read_to_string(path)?",
          type: "String",
          value: "File contents or early Err(From::from(io::Error))",
          explanation: {
            bn: "সফল হলে পুরো ফাইল `String` হিসেবে দেয়; ব্যর্থ হলে স্বয়ংক্রিয়ভাবে কলারের এরর টাইপে কনভার্ট হয়ে ফাংশন থেকে বেরিয়ে যায়।",
            en: "Yields the file `String` on `Ok`, or converts and returns the `io::Error` early on `Err`.",
          },
        },
        {
          expr: "opt.ok_or_else(|| MyError::Missing(name.to_owned()))?",
          type: "T",
          value: "Bridges Option<T> into Result<T, MyError>",
          explanation: {
            bn: "`None` হলে তবেই ক্লোজারটি চলে এবং `String` অ্যালোকেট করে — হ্যাপি পাথে (`Some`) শূন্য ওভারহেড!",
            en: "Allocates the error payload lazily only on `None`, keeping the `Some` fast path allocation-free.",
          },
        },
        {
          expr: "fn main() -> Result<(), Box<dyn std::error::Error>>",
          type: "Fallible entry point",
          value: "Exit code 0 on Ok, non-zero + Debug err on Err",
          explanation: {
            bn: "`main` নিজেও `Result` রিটার্ন করতে পারে, ফলে `main`-এর ভেতরে সরাসরি `?` ব্যবহার করা যায়।",
            en: "Rust allows `main` to return `Result`, enabling `?` directly in `main` with proper OS exit codes.",
          },
        },
        {
          expr: "res.map_err(AppError::InvalidPort)",
          type: "Result<T, AppError>",
          value: "Transforms E1 -> E2 leaving Ok(T) untouched",
          explanation: {
            bn: "শুধু `Err` ভ্যারিয়েন্টকে নতুন এরর টাইপে রূপান্তর করে, `Ok` ভ্যালুকে বিনা খরচে পাস করে দেয়।",
            en: "Converts the error variant while leaving `Ok` values untouched.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "Error Handling-এ যে ৩টি ভুল প্রায় সব Rust লার্নার করে",
        en: "3 Real Rust Error-Handling Traps",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: `Result` রিটার্ন না করা `fn main()`-এ `?` ব্যবহার (`E0277`)",
            en: "Trap 1: Using `?` Inside a Plain `fn main()` Returning `()` (`E0277`)",
          },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `use std::fs;

fn main() {
    let text = fs::read_to_string("Cargo.toml")?;
    println!("{} bytes", text.len());
}`,
          errorOutput: `error[E0277]: the \`?\` operator can only be used in a function that returns \`Result\` or \`Option\` (or another type that implements \`FromResidual\`)
 --> src/main.rs:4:48
  |
3 | fn main() {
  | --------- this function should return \`Result\` or \`Option\` to accept \`?\`
4 |     let text = fs::read_to_string("Cargo.toml")?;
  |                                                ^ cannot use the \`?\` operator in a function that returns \`()\``,
          correctCode: `use std::error::Error;
use std::fs;

fn main() -> Result<(), Box<dyn Error>> {
    let text = fs::read_to_string("Cargo.toml")?;
    println!("{} bytes", text.len());
    Ok(())
}`,
          explanation: {
            bn: "`?` ব্যবহার করলে ফাংশনের রিটার্ন টাইপ `Result` বা `Option` হতেই হবে, এবং সফল হলে শেষে `Ok(())` ফেরত দিতে হবে।",
            en: "Change `main`'s signature to return `Result<(), Box<dyn Error>>` (or `anyhow::Result<()>`) and finish with `Ok(())`.",
          },
        },
        {
          title: {
            bn: "Trap 2: `unwrap_or(expensive())` দিয়ে অজান্তে ইগার (Eager) অ্যালোকেশন",
            en: "Trap 2: Eager Evaluation Inside `unwrap_or(expensive())` (Perf Trap)",
          },
          severity: "perf",
          lang: "rust",
          incorrectCode: `fn default_name() -> String {
    println!("Building expensive fallback...");
    String::from("anonymous")
}

fn main() {
    let user: Result<String, &str> = Ok(String::from("Tariq"));
    // default_name() STILL RUNS even though user is Ok!
    let name = user.unwrap_or(default_name());
    println!("User: {name}");
}`,
          errorOutput: `Building expensive fallback...
User: Tariq`,
          correctCode: `fn default_name() -> String {
    println!("Building expensive fallback...");
    String::from("anonymous")
}

fn main() {
    let user: Result<String, &str> = Ok(String::from("Tariq"));
    // Lazy: closure only runs when user is Err!
    let name = user.unwrap_or_else(|_| default_name());
    println!("User: {name}");
}`,
          explanation: {
            bn: "`unwrap_or(expr)` একটি সাধারণ ফাংশন আর্গুমেন্ট, তাই `Ok` থাকলেও `expr` আগে ইভ্যালুয়েট হয়! যেকোনো হিপ অ্যালোকেশন বা ফাংশন কলে সবসময় `unwrap_or_else` / `ok_or_else` ব্যবহার করো।",
            en: "Arguments to `unwrap_or` and `ok_or` are evaluated eagerly even on `Ok`/`Some`. Use `unwrap_or_else` / `ok_or_else` for anything non-trivial.",
          },
        },
        {
          title: {
            bn: "Trap 3: `Box<dyn Error>`-কে থ্রেডের মধ্যে পাঠাতে গিয়ে `Send + Sync` এরর (`E0277`)",
            en: "Trap 3: Missing `Send + Sync` Bounds on `Box<dyn Error>` Across Threads (`E0277`)",
          },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `use std::error::Error;
use std::thread;

fn work() -> Result<(), Box<dyn Error>> { Ok(()) }

fn main() {
    let handle = thread::spawn(|| work());
    let _ = handle.join();
}`,
          errorOutput: `error[E0277]: \`(dyn std::error::Error + 'static)\` cannot be sent between threads safely
 --> src/main.rs:7:18
  |
7 |     let handle = thread::spawn(|| work());
  |                  ^^^^^^^^^^^^^ \`(dyn std::error::Error + 'static)\` cannot be sent between threads safely`,
          correctCode: `use std::error::Error;
use std::thread;

fn work() -> Result<(), Box<dyn Error + Send + Sync>> { Ok(()) }

fn main() {
    let handle = thread::spawn(|| work());
    let _ = handle.join();
}`,
          explanation: {
            bn: "সাধারণ `Box<dyn Error>` থ্রেড-সেফ (`Send + Sync`) নয়। মাল্টি-থ্রেডেড বা async (`tokio`) কোডে `Box<dyn Error + Send + Sync>` অথবা `anyhow::Error` (যা ডিফল্টভাবে `Send + Sync`) ব্যবহার করো।",
            en: "Plain `Box<dyn Error>` lacks `Send + Sync`, which breaks `thread::spawn` and `tokio::spawn`. Add `+ Send + Sync` or use `anyhow::Error`.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "Zero To Production প্যাটার্ন: Operator বনাম End-User Error ও Type-Driven Validation",
          en: "Zero To Production Habit: Operator vs User Errors & Parse, Don't Validate",
        },
        intro: {
          bn: "*Zero To Production In Rust* (Ch. 6 & 8) শেখায় কীভাবে এররকে শুধু স্ট্রিং না রেখে ডোমেইন টাইপ ও HTTP স্ট্যাটাসের সাথে পরিষ্কারভাবে আলাদা করতে হয়।",
          en: "*Zero To Production In Rust* (Ch. 6 & 8) distinguishes internal diagnostic chains for operators from safe messages for end users.",
        },
        blocks: [
          {
            title: {
              bn: "১. Parse, Don't Validate: কনস্ট্রাক্টরেই `Result<Self, E>` রিটার্ন করো",
              en: "1. Parse, Don't Validate: Enforce Invariants in `TryFrom` / `parse`",
            },
            body: {
              bn: "প্রতিটি সার্ভিস ফাংশনে বারবার ইমেইল ভ্যালিডেট না করে একটি নিউটাইপ `SubscriberEmail::parse(String) -> Result<Self, String>` বানাও। একবার `SubscriberEmail` তৈরি হয়ে গেলে ভেতরের ডেটা যে বৈধ তা টাইপ সিস্টেমই গ্যারান্টি দেয়!",
              en: "Instead of validating raw strings everywhere, construct a validated newtype once via `parse() -> Result<Self, E>` and accept that newtype in downstream functions.",
            },
            lang: "rust",
            code: `#[derive(Debug)]
pub struct SubscriberEmail(String);

impl SubscriberEmail {
    pub fn parse(s: String) -> Result<Self, &'static str> {
        let trimmed = s.trim();
        if trimmed.contains('@') && !trimmed.starts_with('@') && !trimmed.ends_with('@') {
            Ok(Self(trimmed.to_string()))
        } else {
            Err("invalid subscriber email format")
        }
    }

    pub fn as_str(&self) -> &str {
        &self.0
    }
}`,
          },
          {
            title: {
              bn: "২. Error Chain ওয়াকিং: ইউজারকে নিরাপদ মেসেজ, অপারেটরকে সম্পূর্ণ `source()` চেইন",
              en: "2. Walking the Error Chain for Production Logs",
            },
            body: {
              bn: "ক্লায়েন্টকে কখনোই ডেটাবেস SQL বা ফাইল পাথ ফাঁস কোরো না; লগারে `err.source()` লুপ চালিয়ে পুরো রুট-কজ চেইন প্রিন্ট করো।",
              en: "Walk `Error::source()` into your internal logs so engineers see the full cause chain while clients receive only sanitized messages.",
            },
            lang: "rust",
            code: `use std::error::Error;

fn log_error_chain(err: &dyn Error) {
    eprintln!("Error: {err}");
    let mut current = err.source();
    while let Some(cause) = current {
        eprintln!("  Caused by: {cause}");
        current = cause.source();
    }
}`,
          },
        ],
        checklist: [
          {
            bn: "প্রোডাকশন কোডে `.unwrap()` নিষিদ্ধ করো (Clippy লিন্ট `#![deny(clippy::unwrap_used)]` চালু করতে পারো)।",
            en: "Avoid `.unwrap()` in production code (consider `#![deny(clippy::unwrap_used)]` with Clippy).",
          },
          {
            bn: "লাইব্রেরি ক্রেটে `thiserror` দিয়ে স্ট্রাকচার্ড এরর `enum` এবং অ্যাপ্লিকেশন ক্রেটে `anyhow` ব্যবহার করো।",
            en: "Use `thiserror` for structured library error enums and `anyhow` for application binaries.",
          },
          {
            bn: "ভ্যালিডেশন লজিক `parse() -> Result<Newtype, E>`-এ আবদ্ধ রাখো (Parse, Don't Validate)।",
            en: "Encode validated inputs as newtypes returned from `parse() -> Result<Self, E>`.",
          },
          {
            bn: "কাস্টম এররে `Error::source()` ইমপ্লিমেন্ট করো যাতে রুট কজ কখনো হারিয়ে না যায়।",
            en: "Implement `Error::source()` on wrapper errors so root-cause chains stay intact in logs.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: `AgeError` ও `UserAge::parse` তৈরি করো",
          en: "Mini Challenge: Build `AgeError` and `UserAge::parse`",
        },
        prompt: {
          bn: "একটি `enum AgeError { Parse(ParseIntError), OutOfRange(u8) }` তৈরি করো যা `Display`, `Error`, ও `From<ParseIntError>` ইমপ্লিমেন্ট করে। এরপর `struct UserAge(u8)`-এ `fn parse(raw: &str) -> Result<Self, AgeError>` লেখো যা শুধু `13..=120` গ্রহণ করবে এবং `?` ব্যবহার করবে।",
          en: "Define `enum AgeError { Parse(ParseIntError), OutOfRange(u8) }` implementing `Display`, `Error`, and `From<ParseIntError>`. Add `UserAge::parse(raw: &str) -> Result<Self, AgeError>` accepting only `13..=120` using `?`.",
        },
        hint: {
          bn: "`let age: u8 = raw.trim().parse()?;` লিখে তারপর `if !(13..=120).contains(&age) { return Err(AgeError::OutOfRange(age)); }` চেক করো।",
          en: "Parse with `let age: u8 = raw.trim().parse()?;`, then validate `(13..=120).contains(&age)` before returning `Ok(Self(age))`.",
        },
        lang: "rust",
        sampleSolution: `use std::error::Error;
use std::fmt;
use std::num::ParseIntError;

#[derive(Debug)]
enum AgeError {
    Parse(ParseIntError),
    OutOfRange(u8),
}

impl fmt::Display for AgeError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            AgeError::Parse(e) => write!(f, "invalid age number: {e}"),
            AgeError::OutOfRange(n) => write!(f, "age {n} is outside 13..=120"),
        }
    }
}

impl Error for AgeError {
    fn source(&self) -> Option<&(dyn Error + 'static)> {
        match self {
            AgeError::Parse(e) => Some(e),
            AgeError::OutOfRange(_) => None,
        }
    }
}

impl From<ParseIntError> for AgeError {
    fn from(e: ParseIntError) -> Self {
        AgeError::Parse(e)
    }
}

#[derive(Debug)]
struct UserAge(u8);

impl UserAge {
    fn parse(raw: &str) -> Result<Self, AgeError> {
        let age: u8 = raw.trim().parse()?;
        if !(13..=120).contains(&age) {
            return Err(AgeError::OutOfRange(age));
        }
        Ok(Self(age))
    }
}

fn main() {
    for sample in ["25", "9", "abc"] {
        println!("{sample} => {:?}", UserAge::parse(sample));
    }
}`,
      },
      nextBridge: {
        text: {
          bn: "এবার তোমার কোড হাজার লাইনে বড় হলে সবকিছু এক `main.rs`-এ রাখা অসম্ভব! পরের লেসনে শেখো Rust-এর মডিউল সিস্টেম (`mod`, `pub(crate)`, `pub use`), `main.rs` + `lib.rs` স্প্লিট, **Cargo Workspaces** এবং **Feature Flags**।",
          en: "Once your Rust code grows past a single file, clean architecture matters. Next, master Packages vs Crates (`main.rs` + `lib.rs` split), the module tree (`pub(crate)`, `pub use`), Cargo Workspaces, and feature flags.",
        },
        nextSlug: "rust-modules-crates-workspaces",
        nextTitle: {
          bn: "Modules, Crates, Workspaces ও Cargo Features",
          en: "Modules, Crates, Workspaces & Cargo Features",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 46: Modules, Crates, Workspaces & Feature Flags
  // =========================================================================
  {
    slug: "rust-modules-crates-workspaces",
    stageId: 1,
    order: 46,
    rustCurriculumTier: 1,
    codeMode: "rust-only",
    title: {
      bn: "Modules, Crates, Workspaces ও Feature Flags — বড় Rust প্রজেক্টের আর্কিটেকচার",
      en: "Modules, Crates, Workspaces & Feature Flags — Scaling Rust Architecture",
    },
    shortTitle: {
      bn: "Modules & Workspaces",
      en: "Modules & Workspaces",
    },
    summary: {
      bn: "Package বনাম Crate (`main.rs` + `lib.rs` স্প্লিট), মডিউল ট্রি (`mod`, `pub`, `pub(crate)`, `use`, `super::`, `crate::`), `pub use` দিয়ে ক্লিন ফ্যাসাড রি-এক্সপোর্ট, মাল্টি-ক্রেট মনোরিপোর জন্য Cargo Workspaces এবং Cargo feature flags শেখো।",
      en: "Master Package vs Crate (`main.rs` + `lib.rs` split), the module tree (`mod`, `pub`, `pub(crate)`, `use`, `super::`, `crate::`), re-exporting public facades via `pub use`, Cargo Workspaces for monorepos, and additive Cargo feature flags.",
    },
    readMinutes: 16,
    difficulty: "Intermediate",
    prerequisites: ["rust-error-handling-result"],
    whyItMatters: {
      bn: "একজন শিক্ষানবিশ সবকিছু `src/main.rs`-এ লেখে; কিন্তু প্রোডাকশন Rust প্রজেক্টে কোডকে `lib.rs` + `main.rs`-এ ভাগ করা, গোপন ইমপ্লিমেন্টেশন `pub(crate)` দিয়ে সীমাবদ্ধ করা, এবং বড় সিস্টেমকে Cargo Workspace-এ ভাঙা ছাড়া ইন্টিগ্রেশন টেস্টিং ও ফাস্ট ইনক্রিমেন্টাল কম্পাইলেশন সম্ভব নয়।",
      en: "Beginners dump everything into `src/main.rs`, but real Rust engineering depends on the `lib.rs` + `main.rs` split (required for integration tests and benchmarks), strict privacy boundaries (`pub(crate)`), clean `pub use` facades, and Cargo Workspaces for fast incremental builds.",
    },
    mentalModel: {
      heading: {
        bn: "Package (Cargo.toml) > Crate (কম্পাইলেশন ইউনিট) > Module ট্রি (`mod` দিয়ে ম্যানুয়াল সংযুক্ত)",
        en: "Package (`Cargo.toml`) > Crate (Compilation Unit) > Module Tree (Explicitly Wired via `mod`)",
      },
      paragraphs: [
        {
          bn: "Rust-এ তিনটি স্তর আছে (*The Book* Ch. 7): একটি **Package** হলো `Cargo.toml` সমেত প্রজেক্ট, যার ভেতর সর্বোচ্চ **১টি library crate (`src/lib.rs`)** এবং যত খুশি **binary crate (`src/main.rs`, `src/bin/*.rs`)** থাকতে পারে। *Zero To Production In Rust*-এর মূল আর্কিটেকচার নিয়ম হলো: সব বিজনেস লজিক রাখো `src/lib.rs`-এ, আর `src/main.rs`-কে রাখো মাত্র ১০-২০ লাইনের পাতলা শেল হিসেবে যা শুধু `lib.rs` কল করে! এতে তোমার বাইনারি কোডও লাইব্রেরির মতো টেস্ট ও পুনর্ব্যবহারযোগ্য হয়।",
          en: "Rust organizes code into three layers (*The Book* Ch. 7): a **Package** (`Cargo.toml`) contains at most **one library crate (`src/lib.rs`)** and any number of **binary crates (`src/main.rs`, `src/bin/*.rs`)**. The golden rule from *Zero To Production In Rust* is splitting every binary project into a rich `src/lib.rs` plus a thin `src/main.rs` wrapper—unlocking integration tests in `tests/` and doc-tests immediately.",
        },
        {
          bn: "Rust-এ শুধু ফোল্ডারে নতুন `.rs` ফাইল বানালেই কম্পাইলার তা পড়ে না! ক্রেট রুট (`lib.rs`/`main.rs`) বা প্যারেন্ট মডিউল থেকে **`mod foo;`** ডিক্লেয়ার করলেই ফাইলটি মডিউল ট্রিতে যুক্ত হয়। সবকিছু ডিফল্টভাবে **private**: প্যারেন্ট মডিউল চাইল্ডের প্রাইভেট আইটেম দেখতে পায় না, কিন্তু চাইল্ড প্যারেন্টের (এবং পূর্বপুরুষের) প্রাইভেট আইটেম দেখতে পায়! দৃশ্যমানতা নিয়ন্ত্রণে আছে **`pub`** (সবার জন্য), **`pub(crate)`** (শুধু এই ক্রেটের ভেতর — C#-এর `internal`-এর মতো), এবং **`pub(super)`** (শুধু প্যারেন্ট মডিউলে)।",
          en: "Creating a `.rs` file on disk does nothing until a parent declares **`mod foo;`** to attach it to the module tree. Everything is **private by default**: parents cannot peek inside a child's private items, whereas children *can* see their ancestors' private items (handy for unit tests!). Widen visibility deliberately with **`pub`**, **`pub(crate)`** (crate-internal, like C# `internal`), or **`pub(super)`**.",
        },
        {
          bn: "ভেতরের ফোল্ডার কাঠামো গভীর হলেও ক্রেট রুটে **`pub use domain::order::Order;`** লিখে বাইরের ব্যবহারকারীর জন্য একটি ফ্ল্যাট, ক্লিন API ফ্যাসাড দেওয়া যায়। আর প্রজেক্ট অনেক বড় হলে (যেমন `core`, `api`, `cli`, `worker`) সব ক্রেটকে একটি **Cargo Workspace** মনোরিপোতে রাখো — এতে সবার জন্য একটাই `Cargo.lock`, একটাই শেয়ার্ড `target/` ক্যাশ, এবং `[workspace.dependencies]` দিয়ে ভার্সন সিঙ্ক থাকে। ঐচ্ছিক ফিচার (যেমন `json` বা `metrics`) যোগ করতে **`[features]`** ও `#[cfg(feature = \"...\")]` ব্যবহার করা হয় — যা অবশ্যই **additive** (একটি ফিচার অন করলে অন্য কোড ভাঙবে না) হতে হবে।",
          en: "Decouple internal file layout from your public API by re-exporting key types at the crate root with **`pub use`**. As a project grows into multiple crates (`core`, `api`, `cli`), group them in a **Cargo Workspace** sharing one `Cargo.lock`, one `target/` build cache, and centralized `[workspace.dependencies]`. For optional capabilities, define **Cargo `[features]`** gated by `#[cfg(feature = \"...\")]`—always keeping features strictly **additive**.",
        },
      ],
      analogy: {
        bn: "একটি বড় রেস্টুরেন্ট ভাবো: `Cargo.toml` Workspace হলো পুরো ফুড-কোর্ট ম্যানেজমেন্ট, প্রতিটি Crate হলো আলাদা কিচেন (বেকারি, গ্রিল), `mod` হলো কিচেনের ভেতরের সেকশন (ফ্রন্ট অব হাউস `pub`, ব্যাক কিচেন `pub(crate)`), আর **`pub use`** হলো কাস্টমারের হাতে দেওয়া সহজ মেনু কার্ড যাতে তাদের কিচেনের ভেতর ঘুরে খাবার খুঁজতে না হয়!",
        en: "Think of a restaurant group: a Cargo Workspace is the shared campus and supply chain, each Crate is a specialized kitchen, `pub(crate)` is staff-only back-of-house access, and `pub use` is the clean front-of-house menu so guests never navigate kitchen hallways.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: `pub struct User { pub name: String, age: u8 }` একটি `accounts` মডিউলের ভেতর আছে। বাইরের `main()` থেকে `let u = accounts::User { name: String::from(\"Ali\"), age: 25 };` লিখলে কী ঘটবে?",
        en: "Predict first: inside `mod accounts`, you define `pub struct User { pub name: String, age: u8 }`. Outside `accounts`, what happens if `main()` writes `accounts::User { name: String::from(\"Ali\"), age: 25 }`?",
      },
      answer: {
        bn: "কম্পাইল এরর (**`E0451`: field `age` of struct `User` is private**)! `struct` পাবলিক হলেও তার প্রতিটি ফিল্ড ডিফল্টভাবে **private** থাকে — তাই বাইরে থেকে সরাসরি struct literal দিয়ে `User` তৈরি করা যায় না; ভেতরে একটি `pub fn new(...)` কনস্ট্রাক্টর দিতে হয়। (বিপরীতে `pub enum`-এর সব ভ্যারিয়েন্ট স্বয়ংক্রিয়ভাবে পাবলিক হয়!)",
        en: "Compile error (**`E0451`: field `age` is private**)! Marking a `struct` `pub` does *not* make its fields `pub`—forcing external callers through your `pub fn new(...)` constructor to protect invariants. (In contrast, all variants of a `pub enum` are automatically public.)",
      },
    },
    visualizerId: "architecture-layers",
    visualizerIntro: {
      bn: "নিচের Architecture Layers ভিজ্যুয়ালাইজারে দেখো কীভাবে `main.rs` (Thin Entry) -> `lib.rs` (Public Facade via `pub use`) -> `pub(crate)` ইন্টারনাল মডিউল ও Workspace ক্রেটগুলো পরিষ্কার ডিপেন্ডেন্সি লেয়ার তৈরি করে।",
      en: "Inspect the Architecture Layers view below to map how a Cargo Workspace splits thin binary shells (`main.rs`), public library facades (`lib.rs` + `pub use`), and crate-internal modules (`pub(crate)`).",
    },
    codeExample: {
      title: {
        bn: "মডিউল ট্রি, `pub(crate)`, `super::`, `crate::` ও `pub use` ফ্যাসাড",
        en: "Module Tree, `pub(crate)`, `super::`, `crate::` & `pub use` Facade",
      },
      description: {
        bn: "প্রাইভেসি বাউন্ডারি, `pub(crate)` ইন্টারনাল হেল্পার, `pub use` রি-এক্সপোর্ট, এবং কন্ডিশনাল `#[cfg(...)]` একসাথে একটি রানএবল Rust ফাইলে।",
        en: "A runnable Rust program showcasing private-by-default modules, `pub(crate)` internals, `super::`/`crate::` paths, `pub use` re-exports, and `#[cfg]` conditional compilation.",
      },
      c: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
// C splits code via .h headers + .c translation units and static linkage.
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
        code: `// Simulated library root (src/lib.rs) + binary consumer (main)
mod billing {
    pub mod pricing {
        pub(crate) const TAX_BPS: u64 = 500; // 5.00%, visible only inside this crate

        #[derive(Debug)]
        pub struct Invoice {
            pub id: u64,
            subtotal_cents: u64, // Private field: forces callers through Invoice::new
        }

        impl Invoice {
            pub fn new(id: u64, subtotal_cents: u64) -> Self {
                Self { id, subtotal_cents }
            }

            pub fn total_with_tax(&self) -> u64 {
                let tax = (self.subtotal_cents * TAX_BPS) / 10_000;
                self.subtotal_cents + tax
            }
        }
    }

    mod audit {
        // Child module can access parent/sibling pub(crate) items via super::
        pub(super) fn tax_percent() -> f64 {
            super::pricing::TAX_BPS as f64 / 100.0
        }
    }

    // Re-export deep type at a clean, flat public path (facade pattern)
    pub use pricing::Invoice;

    pub fn describe_tax_rate() -> String {
        format!("Current crate tax rate: {:.2}%", audit::tax_percent())
    }
}

// Re-export at crate root so callers can write \`use my_crate::Invoice;\`
pub use billing::Invoice;

fn main() {
    let inv = Invoice::new(9001, 20_000);
    println!("{}", billing::describe_tax_rate());
    println!("Invoice #{} total: {} cents", inv.id, inv.total_with_tax());

    // Conditional compilation hook (in Cargo.toml: [features] json = ["dep:serde_json"])
    if cfg!(debug_assertions) {
        println!("Mode: debug build");
    } else {
        println!("Mode: release build");
    }
}`,
        note: {
          bn: "খেয়াল করো: `subtotal_cents` প্রাইভেট হওয়ায় বাইরে থেকে ভুল ইনভয়েস বানানো যাবে না, `TAX_BPS` হলো `pub(crate)` (বাইরের ক্রেট থেকে লুকানো), আর `pub use billing::Invoice;` গভীর পথটাকে একদম ফ্ল্যাট করে দিয়েছে!",
          en: "Notice how `subtotal_cents` stays private to enforce invariants, `TAX_BPS` is crate-internal (`pub(crate)`), and `pub use` flattens `billing::pricing::Invoice` into a clean top-level API.",
        },
        runCmd: "cargo run",
      },
      csharp: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
// C# organizes code with namespaces, internal/public access, and .sln solutions.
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
        title: { bn: "`src/lib.rs` + পাতলা `src/main.rs` স্প্লিট", en: "Always split serious binaries into `src/lib.rs` + thin `src/main.rs`" },
        detail: {
          bn: "সব লজিক `lib.rs`-এ রাখলে ইন্টিগ্রেশন টেস্ট (`tests/`), ডক-টেস্ট এবং বেঞ্চমার্ক সরাসরি তোমার কোড ইমপোর্ট করতে পারে।",
          en: "Putting core logic in `lib.rs` makes your code importable by `tests/` integration tests, doc-tests, and other workspace crates.",
        },
      },
      {
        title: { bn: "ডিফল্ট Private + `pub(crate)` দিয়ে নিরাপদ এনক্যাপসুলেশন", en: "Private by default + `pub(crate)` keeps public APIs minimal" },
        detail: {
          bn: "বাইরের ক্রেটের কাছে কেবল স্থিতিশীল API `pub` রাখো; অভ্যন্তরীণ মডিউল শেয়ারিংয়ে `pub(crate)` ব্যবহার করো।",
          en: "Expose only stable contracts with `pub`, and use `pub(crate)` for internal cross-module collaboration.",
        },
      },
      {
        title: { bn: "`pub use` দিয়ে ফোল্ডার কাঠামো আর পাবলিক API আলাদা রাখো", en: "Decouple internal modules from public paths with `pub use`" },
        detail: {
          bn: "ভেতরের ফাইল রিফ্যাক্টর করলেও `lib.rs`-এ `pub use` অক্ষত রাখলে ব্যবহারকারীদের `use` পাথ ভাঙবে না।",
          en: "Re-exporting key items at the crate root lets you reorganize internal files without breaking downstream imports.",
        },
      },
      {
        title: { bn: "Cargo Workspaces ও Additive Feature Flags", en: "Scale monorepos with Cargo Workspaces and additive features" },
        detail: {
          bn: "Workspace এক `Cargo.lock` ও শেয়ার্ড `target/` ক্যাশ দিয়ে বিল্ড দ্রুত করে; আর ফিচার ফ্ল্যাগ সবসময় additive হতে হবে (ফিচার অন করলে কোড ভাঙা চলবে না)।",
          en: "Workspaces unify dependency resolution and build caches; Cargo features must always be additive because Cargo unifies features across the graph.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "ফাইল বনাম মডিউল ডিসকভারি", en: "File vs Module Discovery" },
        c: { bn: "`#include` টেক্সচুয়াল পেস্ট + ম্যানুয়াল লিংকার ফ্ল্যাগ", en: "Preprocessor `#include` text paste + manual linker wiring" },
        rust: { bn: "এক্সপ্লিসিট `mod name;` মডিউল ট্রি (কোনো হেডার ফাইল নেই, সার্কুলার `#include` নেই)", en: "Explicit `mod name;` module tree (no header files, no include-guard headaches)" },
        csharp: { bn: "`.csproj` স্বয়ংক্রিয়ভাবে সব `.cs` ফাইল ধরে এবং `namespace` দিয়ে গ্রুপিং করে", en: "SDK-style `.csproj` auto-globs all `.cs` files organized by `namespace`" },
      },
      {
        label: { bn: "মনোরিপো / মাল্টি-প্রজেক্ট টুলিং", en: "Monorepo / Multi-Project Tooling" },
        c: { bn: "CMake / Meson / Make — কোনো একক স্ট্যান্ডার্ড প্যাকেজ ম্যানেজার নেই", en: "CMake / Meson / Make with no single standard package manager" },
        rust: { bn: "বিল্ট-ইন Cargo Workspaces + `Cargo.lock` + `[workspace.dependencies]`", en: "Built-in Cargo Workspaces + single `Cargo.lock` + `[workspace.dependencies]`" },
        csharp: { bn: "`.sln` Solution + `Directory.Packages.props` (Central Package Management)", en: "`.sln` Solution + `Directory.Packages.props` (Central Package Management)" },
      },
      {
        label: { bn: "ইন্টারনাল ভিজিবিলিটি", en: "Internal Visibility Scope" },
        c: { bn: "ফাইল-লোকাল `static` অথবা গ্লোবাল `extern` (কোনো লাইব্রেরি-ইন্টারনাল নেই)", en: "File-local `static` or global `extern` (no library-internal level)" },
        rust: { bn: "সূক্ষ্ম নিয়ন্ত্রণ: private, `pub(super)`, `pub(in path)`, `pub(crate)`, `pub`", en: "Fine-grained: private, `pub(super)`, `pub(in path)`, `pub(crate)`, `pub`" },
        csharp: { bn: "`private`, `protected`, `internal`, `protected internal`, `file`, `public`", en: "`private`, `protected`, `internal`, `protected internal`, `file`, `public`" },
      },
    ],
    quiz: [
      {
        id: "rs-t1-l4-q1",
        question: {
          bn: "একটি Rust Package (`Cargo.toml`)-এ সর্বোচ্চ কতটি library crate (`src/lib.rs`) এবং কতটি binary crate থাকতে পারে?",
          en: "How many library crates and binary crates can a single Rust Package (`Cargo.toml`) contain?",
        },
        options: [
          { bn: "সর্বোচ্চ ১টি library crate এবং ১টি binary crate", en: "At most 1 library crate and 1 binary crate" },
          { bn: "সর্বোচ্চ ১টি library crate, এবং যেকোনো সংখ্যক binary crate (`src/main.rs` ও `src/bin/*.rs`)", en: "At most 1 library crate, and as many binary crates (`src/main.rs`, `src/bin/*.rs`) as needed" },
          { bn: "যেকোনো সংখ্যক library crate, কিন্তু মাত্র ১টি binary crate", en: "Unlimited library crates, but only 1 binary crate" },
          { bn: "library এবং binary এক প্যাকেজে একসাথে থাকতে পারে না", en: "A package cannot contain both a library and a binary crate" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "একটি প্যাকেজে সর্বোচ্চ একটি library crate (`src/lib.rs`) থাকতে পারে, কিন্তু `src/main.rs` ও `src/bin/` ফোল্ডারে একাধিক binary crate থাকতে পারে — এবং সব বাইনারি ওই লাইব্রেরি ক্রেটটি ব্যবহার করতে পারে।",
          en: "Cargo allows at most one library target per package alongside zero or more binary targets (`src/main.rs` and `src/bin/*.rs`).",
        },
      },
      {
        id: "rs-t1-l4-q2",
        question: {
          bn: "আধুনিক Rust (2018/2021/2024 edition)-এ `src/network.rs` ও `src/network/tls.rs` স্টাইলকে পুরোনো `src/network/mod.rs` স্টাইলের চেয়ে কেন বেশি পছন্দ করা হয়?",
          en: "In modern Rust (2018+ editions), why do many teams prefer `src/network.rs` + `src/network/tls.rs` over `src/network/mod.rs`?",
        },
        options: [
          { bn: "`mod.rs` আর কম্পাইল হয় না", en: "`mod.rs` is no longer supported by `rustc`" },
          { bn: "এডিটর ট্যাবে অসংখ্য একই নামের `mod.rs` খোলার বদলে প্রতিটি ফাইল তার নিজস্ব মডিউল নামে (`network.rs`) স্পষ্টভাবে চেনা যায়", en: "You avoid having a dozen tabs all named `mod.rs` in your editor—each module file carries its real name (`network.rs`)" },
          { bn: "`network.rs` অটোমেটিক `pub` হয়ে যায়", en: "`network.rs` is automatically `pub`" },
          { bn: "`network.rs`-এ `mod` ডিক্লেয়ার করতে হয় না", en: "`network.rs` does not require a `mod` declaration" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "দুটো স্টাইলই বৈধ, তবে `src/network.rs` + `src/network/tls.rs` ব্যবহার করলে এডিটরে `mod.rs` নামের জটলা হয় না (তবে একই মডিউলের জন্য দুটো একসাথে রাখা যাবে না — `E0761` এরর দেবে)।",
          en: "Both layouts work, but `network.rs` + `network/tls.rs` keeps editor tabs unambiguous (just never define both `network.rs` and `network/mod.rs` at once).",
        },
      },
      {
        id: "rs-t1-l4-q3",
        question: {
          bn: "একটি Cargo Workspace-এ ৩টি ক্রেট (`core`, `api`, `cli`) থাকলে কয়টি `Cargo.lock` ফাইল এবং কয়টি `target/` ডিরেক্টরি তৈরি হয়?",
          en: "In a Cargo Workspace containing 3 member crates (`core`, `api`, `cli`), how many `Cargo.lock` files and `target/` directories does Cargo maintain?",
        },
        options: [
          { bn: "প্রতিটি ক্রেটের জন্য আলাদা `Cargo.lock` ও আলাদা `target/`", en: "One `Cargo.lock` and one `target/` per member crate" },
          { bn: "ওয়ার্কস্পেস রুটে মাত্র ১টি শেয়ার্ড `Cargo.lock` এবং ১টি শেয়ার্ড `target/` ডিরেক্টরি", en: "One shared `Cargo.lock` and one shared `target/` directory at the workspace root" },
          { bn: "কোনো `Cargo.lock` তৈরি হয় না", en: "No `Cargo.lock` is generated" },
          { bn: "শুধু `api`-এর জন্য `target/` তৈরি হয়", en: "Only binary members get a `target/` directory" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Workspace রুটে একটিই `Cargo.lock` ও `target/` থাকে — ফলে `serde` বা `tokio`-এর মতো ডিপেন্ডেন্সি সব মেম্বার ক্রেটের মধ্যে একই ভার্সনে একবারই কম্পাইল হয়!",
          en: "A single root `Cargo.lock` and `target/` guarantees consistent dependency versions and avoids recompiling shared crates multiple times.",
        },
      },
      {
        id: "rs-t1-l4-q4",
        question: {
          bn: "Cargo feature flags কেন অবশ্যই **additive** (সংযোজনমূলক) হতে হবে, কখনো mutually exclusive নয়?",
          en: "Why must Cargo feature flags be strictly **additive** rather than mutually exclusive?",
        },
        options: [
          { bn: "কারণ `Cargo.toml`-এ সর্বোচ্চ ১টি ফিচার লেখা যায়", en: "Because `Cargo.toml` allows at most one feature per crate" },
          { bn: "কারণ ডিপেন্ডেন্সি গ্রাফের দুটি আলাদা ক্রেট একই লাইব্রেরির দুটি ভিন্ন ফিচার চালু করলে Cargo দুটো ফিচারই একসাথে union (ইউনিয়ন) করে কম্পাইল করে", en: "Because Cargo unifies (unions) all features requested for a crate across the entire dependency graph" },
          { bn: "কারণ ফিচার ফ্ল্যাগ শুধু রানটাইমে কাজ করে", en: "Because feature flags are evaluated at runtime" },
          { bn: "কারণ `#[cfg]` শুধু একটি ফিচার চেক করতে পারে", en: "Because `#[cfg]` can only check one feature" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "যদি ক্রেট A `my_lib`-এর `feat_x` চায় আর ক্রেট B চায় `feat_y`, তবে Cargo `my_lib`-কে `feat_x + feat_y` দুটোসহ কম্পাইল করবে। ফিচার দুটি পরস্পরবিরোধী হলে পুরো বিল্ড ভেঙে যাবে!",
          en: "Cargo compiles one unified copy of each crate version with the union of requested features, so enabling a feature must never disable or break existing functionality.",
        },
      },
      {
        id: "rs-t1-l4-q5",
        question: {
          bn: "কোন ভিজিবিলিটি মডিফায়ারটি একটি ফাংশনকে বর্তমান ক্রেটের *যেকোনো* মডিউল থেকে কল করার অনুমতি দেয়, কিন্তু বাইরের ক্রেট থেকে সম্পূর্ণ লুকিয়ে রাখে?",
          en: "Which visibility modifier lets any module inside the *current* crate call a function while keeping it completely hidden from external crates?",
        },
        options: [
          { bn: "`pub`", en: "`pub`" },
          { bn: "`pub(super)`", en: "`pub(super)`" },
          { bn: "`pub(crate)`", en: "`pub(crate)`" },
          { bn: "`private`", en: "`private`" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "`pub(crate)` পুরো বর্তমান ক্রেটের ভেতরে উন্মুক্ত (C#-এর `internal`-এর সমতুল্য), কিন্তু পাবলিক API-তে প্রকাশ পায় না।",
          en: "`pub(crate)` exposes an item across the entire current crate without committing to it as part of the public external API.",
        },
      },
    ],
    furtherReading: [
      {
        title: "The Rust Programming Language — Chapter 7: Packages, Crates, and Modules",
        author: "Steve Klabnik & Carol Nichols",
        section: { bn: "Module tree, privacy rules, paths & pub use re-exports", en: "Module tree, privacy rules, paths & pub use re-exports" },
        isFree: true,
        url: "https://doc.rust-lang.org/book/ch07-00-managing-growing-projects-with-packages-crates-and-modules.html",
      },
      {
        title: "The Rust Programming Language — Chapter 14.3: Cargo Workspaces",
        author: "Steve Klabnik & Carol Nichols",
        section: { bn: "Multi-crate monorepos & shared Cargo.lock", en: "Multi-crate monorepos & shared Cargo.lock" },
        isFree: true,
        url: "https://doc.rust-lang.org/book/ch14-03-cargo-workspaces.html",
      },
      {
        title: "The Cargo Book — Features & Workspaces",
        author: "The Rust Project Developers",
        section: { bn: "Additive features, optional dependencies & workspace inheritance", en: "Additive features, optional dependencies & workspace inheritance" },
        isFree: true,
        url: "https://doc.rust-lang.org/cargo/reference/features.html",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "Rust মডিউল ও Cargo আর্কিটেকচারের ৫টি মূল শব্দ",
          en: "5 Core Terms of Rust Modules & Cargo Workspaces",
        },
        intro: {
          bn: "অনেকে Package, Crate আর Module গুলিয়ে ফেলে — এই ৫টি সংজ্ঞা পরিষ্কার রাখলে প্রজেক্ট সাজানো একদম সহজ হবে।",
          en: "Clearing up Package vs Crate vs Module eliminates 90% of project-layout confusion in Rust.",
        },
        terms: [
          {
            term: "Crate",
            meaning: {
              bn: "`rustc`-এর একক কম্পাইলেশন ইউনিট — হয় binary crate (`src/main.rs`) অথবা library crate (`src/lib.rs`)।",
              en: "The smallest unit of compilation for `rustc`: either a binary crate (`src/main.rs`) or a library crate (`src/lib.rs`).",
            },
          },
          {
            term: "Package",
            meaning: {
              bn: "একটি `Cargo.toml` সমেত প্রজেক্ট যা এক বা একাধিক ক্রেট বিল্ড করার নিয়ম বলে দেয়।",
              en: "A bundle described by a `Cargo.toml` containing up to one library crate and any number of binary crates.",
            },
          },
          {
            term: "Module Tree",
            meaning: {
              bn: "একটি ক্রেটের ভেতরে `mod` দিয়ে গঠিত নেমস্পেস ও প্রাইভেসি গাছ, যার শিকড় হলো `crate`।",
              en: "The hierarchy of namespaces and privacy boundaries inside a crate rooted at `crate`.",
            },
          },
          {
            term: "Cargo Workspace",
            meaning: {
              bn: "একাধিক সম্পর্কিত প্যাকেজকে একটি শেয়ার্ড `Cargo.lock` ও `target/`-এর অধীনে পরিচালনাকারী মনোরিপো কনফিগারেশন।",
              en: "A multi-package repository sharing one `Cargo.lock`, one `target/` build directory, and optional inherited metadata.",
            },
          },
          {
            term: "Feature Flag",
            meaning: {
              bn: "`Cargo.toml`-এর `[features]` সেকশনে সংজ্ঞায়িত কম্পাইল-টাইম টগল যা `#[cfg(feature = \"...\")]` দিয়ে কোড ও অপশনাল ডিপেন্ডেন্সি চালু করে।",
              en: "A compile-time toggle declared under `[features]` enabling optional dependencies and `#[cfg(feature = \"...\")]` code paths.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "ভুল পদ্ধতি: ফাইল বানালেই অটো ইমপোর্ট হবে ভেবে `mod` না লেখা + প্রাইভেট আইটেমে অ্যাক্সেস",
          en: "Anti-Pattern: Forgetting `mod` Wiring and Leaving Module Items Private",
        },
        intro: {
          bn: "নতুন Rust ডেভেলপাররা প্রায়ই `src/auth.rs` বানিয়ে সরাসরি `use auth::login;` লেখে অথবা `mod auth;` লিখেও ফাংশন `pub` করতে ভুলে যায়!",
          en: "Two classic first-week snags: trying to `use` a file before declaring `mod`, and calling a private function across a module boundary.",
        },
        lang: "rust",
        code: `mod auth {
    fn verify_token(token: &str) -> bool { // Private by default!
        token.starts_with("tok_")
    }
}

fn main() {
    println!("{}", auth::verify_token("tok_123"));
}`,
        output: `error[E0603]: function \`verify_token\` is private
 --> src/main.rs:8:26
  |
8 |     println!("{}", auth::verify_token("tok_123"));
  |                          ^^^^^^^^^^^^ private function
  |
note: the function \`verify_token\` is defined here
 --> src/main.rs:2:5
  |
2 |     fn verify_token(token: &str) -> bool {
  |     ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^`,
        whyItFailed: [
          {
            bn: "Rust-এ প্রতিটি মডিউল একটি শক্ত প্রাইভেসি দেয়াল: ভেতরের `fn`, `struct`, ও স্ট্রাক্ট ফিল্ড সবই ডিফল্টভাবে `private`।",
            en: "Modules act as strict privacy walls: every item inside defaults to private unless explicitly marked `pub` or `pub(crate)`.",
          },
          {
            bn: "বাইরের কোডকে অ্যাক্সেস দিতে হলে ফাংশনটিকে `pub fn` (বা একই ক্রেটের জন্য `pub(crate) fn`) করতে হবে।",
            en: "Add `pub(crate)` for internal crate callers or `pub` for external library consumers.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: `src/lib.rs` + `src/main.rs` স্প্লিট ও ফাইল-ভিত্তিক মডিউল ট্রি",
            en: "Step 1: The `src/lib.rs` + `src/main.rs` Split and File Layout",
          },
          explain: {
            bn: "একটি বাস্তব Rust প্যাকেজে কীভাবে ফাইলগুলো মডিউল ট্রিতে যুক্ত হয় এবং `main.rs` কীভাবে লাইব্রেরি ক্রেটটিকে নামে ডাকে তা দেখো।",
            en: "See how a real package attaches `.rs` files via `mod` in `src/lib.rs` and calls them from a thin `src/main.rs`.",
          },
          lang: "rust",
          code: `// File tree of package "ledger":
// Cargo.toml            ([package] name = "ledger")
// src/
//   lib.rs              -> library crate root ("ledger")
//   main.rs             -> thin binary crate calling \`ledger::run()\`
//   domain.rs           -> declared via \`pub mod domain;\` in lib.rs
//   domain/
//     account.rs        -> declared via \`pub mod account;\` in domain.rs

// --- src/lib.rs ---
pub mod domain {
    pub mod account {
        pub struct Account {
            pub id: u64,
            balance: i64,
        }
        impl Account {
            pub fn new(id: u64, balance: i64) -> Self { Self { id, balance } }
            pub fn balance(&self) -> i64 { self.balance }
        }
    }
}

pub use domain::account::Account;

pub fn run() {
    let acc = Account::new(1, 500);
    println!("Account {} balance = {}", acc.id, acc.balance());
}

// --- src/main.rs calls: ledger::run(); ---
fn main() {
    run();
}`,
          output: `Account 1 balance = 500`,
          breakdown: [
            {
              bn: "`src/main.rs` নিজে একটি আলাদা বাইনারি ক্রেট — তাই এটি `crate::` দিয়ে নয়, বরং প্যাকেজের নাম `ledger::run()` দিয়ে `src/lib.rs` কল করে!",
              en: "Remember: `src/main.rs` is a separate crate from `src/lib.rs`, so `main.rs` imports library items via the package name (`ledger::...`), not `crate::`.",
            },
            {
              bn: "আধুনিক ফাইল কাঠামো `src/domain.rs` + `src/domain/account.rs` এডিটরে ক্লিন থাকে।",
              en: "Using `domain.rs` alongside a `domain/` directory keeps module filenames readable across editors.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: `crate::`, `super::`, `use` এবং Idiomatic Import নিয়ম",
            en: "Step 2: `crate::`, `super::`, `use`, and Idiomatic Import Rules",
          },
          explain: {
            bn: "Rust-এ ফাংশন আর টাইপ ইমপোর্ট করার ইডিয়ম আলাদা: ফাংশনের প্যারেন্ট মডিউল ইমপোর্ট করো, আর `struct`/`enum`-এর পুরো পথ ইমপোর্ট করো!",
            en: "Follow the official Rust Book convention: bring parent modules into scope for functions, and full paths for structs/enums.",
          },
          lang: "rust",
          code: `mod parser {
    pub fn parse_id(raw: &str) -> Option<u64> {
        raw.strip_prefix("ID-")?.parse().ok()
    }
}

mod service {
    use crate::parser; // Idiomatic for functions: call as parser::parse_id(...)
    use std::collections::HashMap; // Idiomatic for structs/enums

    pub fn index_ids(items: &[&str]) -> HashMap<u64, usize> {
        let mut map = HashMap::new();
        for (idx, raw) in items.iter().enumerate() {
            if let Some(id) = parser::parse_id(raw) {
                map.insert(id, idx);
            }
        }
        map
    }
}

fn main() {
    let map = service::index_ids(&["ID-42", "bad", "ID-7"]);
    println!("Found ID-42 at {:?}, ID-7 at {:?}", map.get(&42), map.get(&7));
}`,
          output: `Found ID-42 at Some(0), ID-7 at Some(2)`,
          breakdown: [
            {
              bn: "`parser::parse_id` লিখলে পাঠক সাথে সাথে বোঝে ফাংশনটি লোকাল নয়, `parser` মডিউল থেকে এসেছে।",
              en: "Calling `parser::parse_id` makes it obvious at the call site that the function is defined in another module.",
            },
            {
              bn: "দুটি টাইপের নাম এক হলে (`fmt::Result` বনাম `io::Result`) প্যারেন্ট মডিউল রাখো অথবা `as` অ্যালিয়াস (`use std::io::Result as IoResult;`) দাও।",
              en: "When two types share a name (`fmt::Result` vs `io::Result`), qualify via parent module or alias with `as`.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: Cargo Workspace দিয়ে মাল্টি-ক্রেট মনোরিপো সাজানো",
            en: "Step 3: Structuring a Multi-Crate Monorepo With Cargo Workspaces",
          },
          explain: {
            bn: "একটি বাস্তব Rust মনোরিপোতে রুট `Cargo.toml` কীভাবে মেম্বার ক্রেট, শেয়ার্ড ডিপেন্ডেন্সি ও ইন্টার-ক্রেট পাথ পরিচালনা করে তা দেখো।",
            en: "See how a virtual root `Cargo.toml` coordinates shared dependencies across `crates/core` and `crates/cli`.",
          },
          lang: "rust",
          code: `// --- Root Cargo.toml (virtual workspace manifest) ---
// [workspace]
// resolver = "2"
// members = ["crates/app-core", "crates/app-cli"]
//
// [workspace.dependencies]
// serde = { version = "1.0", features = ["derive"] }
// thiserror = "2.0"
// anyhow = "1.0"
//
// --- crates/app-cli/Cargo.toml ---
// [package]
// name = "app-cli"
// version = "0.1.0"
// edition = "2021"
//
// [dependencies]
// app-core = { path = "../app-core" }
// anyhow.workspace = true
//
// Commands:
//   cargo test --workspace
//   cargo run -p app-cli -- --help

fn main() {
    println!("Workspace commands: cargo build --workspace | cargo run -p app-cli");
}`,
          output: `Workspace commands: cargo build --workspace | cargo run -p app-cli`,
          breakdown: [
            {
              bn: "`anyhow.workspace = true` লিখলে পুরো মনোরিপোর ভার্সন রুট `Cargo.toml`-এ এক জায়গা থেকে আপডেট করা যায়।",
              en: "`workspace = true` inherits pinned versions from `[workspace.dependencies]`, eliminating version drift across crates.",
            },
            {
              bn: "বড় কোডবেসকে একাধিক ক্রেটে ভাগ করলে Cargo প্যারালালি কম্পাইল করতে পারে এবং শুধু পরিবর্তিত ক্রেটটিই রিকম্পাইল হয়।",
              en: "Splitting large apps into focused workspace crates improves incremental rebuild times and enforces clean architectural boundaries.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: Cargo Feature Flags ও `#[cfg(feature = \"...\")]`",
            en: "Step 4: Conditional Compilation With Cargo Feature Flags",
          },
          explain: {
            bn: "বাইনারি সাইজ ও কম্পাইল টাইম কম রাখতে ঐচ্ছিক ডিপেন্ডেন্সি (যেমন `json` বা `metrics`) কীভাবে ফিচার ফ্ল্যাগের পেছনে রাখবে দেখো।",
            en: "Gate optional capabilities behind `[features]` so minimal builds stay lean while power users opt in.",
          },
          lang: "rust",
          code: `// --- Cargo.toml ---
// [features]
// default = []
// metrics = []
// json = ["dep:serde", "dep:serde_json"]
//
// [dependencies]
// serde = { version = "1", features = ["derive"], optional = true }
// serde_json = { version = "1", optional = true }
//
// Run with feature: cargo run --features metrics

fn record_metric(name: &str, value: u64) {
    #[cfg(feature = "metrics")]
    println!("[metric] {name}={value}");

    #[cfg(not(feature = "metrics"))]
    let _ = (name, value); // Compiles to zero instructions when disabled!
}

fn main() {
    record_metric("requests_total", 1);
    println!("Feature check complete (metrics enabled: {})", cfg!(feature = "metrics"));
}`,
          output: `Feature check complete (metrics enabled: false)`,
          breakdown: [
            {
              bn: "`metrics` ফিচার অফ থাকলে ওই কোড বাইনারিতে কম্পাইলই হয় না — জিরো রানটাইম কস্ট!",
              en: "Disabled `#[cfg(feature = \"...\")]` blocks are stripped at compile time, costing zero bytes and zero CPU cycles.",
            },
            {
              bn: "`dep:serde` সিনট্যাক্স ব্যবহার করলে `serde` নামে অজান্তে অতিরিক্ত ইমপ্লিসিট ফিচার তৈরি হয় না।",
              en: "Using `dep:crate_name` prevents Cargo from implicitly creating an extra feature named after the optional dependency.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "মডিউল সিস্টেমের ৪টি মূল কীওয়ার্ড ও পাথ প্রিফিক্স",
          en: "4 Essential Rust Module & Path Keywords",
        },
        items: [
          {
            symbol: "mod name;",
            context: { bn: "মডিউল ডিক্লারেশন", en: "Module tree attachment" },
            meaning: {
              bn: "কম্পাইলারকে `name.rs` (বা `name/mod.rs`) খুঁজে মডিউল ট্রিতে যুক্ত করতে বলে — একবারই লিখতে হয়।",
              en: "Tells `rustc` to load `name.rs` (or `name/mod.rs`) into the module tree; declare it once in its parent.",
            },
          },
          {
            symbol: "use path::Item;",
            context: { bn: "শর্টকাট ইমপোর্ট", en: "Local name binding" },
            meaning: {
              bn: "ইতিমধ্যে ট্রিতে থাকা আইটেমের জন্য লোকাল শর্টকাট তৈরি করে (ফাইল লোড করে না)।",
              en: "Brings an item already in the module tree into scope; does *not* load files from disk.",
            },
          },
          {
            symbol: "pub use",
            context: { bn: "রি-এক্সপোর্ট ফ্যাসাড", en: "API re-export" },
            meaning: {
              bn: "আইটেমটিকে বর্তমান মডিউলের অংশ হিসেবে বাইরে প্রকাশ করে যাতে ব্যবহারকারীরা গভীর পাথ ছাড়াই ইমপোর্ট করতে পারে।",
              en: "Re-exports an internal item at a cleaner public path, decoupling file layout from public API.",
            },
          },
          {
            symbol: "crate:: vs super::",
            context: { bn: "অ্যাবসলিউট বনাম রিলেটিভ পাথ", en: "Absolute vs relative paths" },
            meaning: {
              bn: "`crate::` বর্তমান ক্রেটের শিকড় থেকে শুরু হয়; `super::` এক ধাপ ওপরের প্যারেন্ট মডিউলে যায় (`..`-এর মতো)।",
              en: "`crate::` anchors from the crate root; `super::` moves one level up to the parent module (like `..`).",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "pub(crate) fn decode_frame(buf: &[u8])",
          type: "Crate-private function",
          value: "Visible everywhere in this crate, hidden outside",
          explanation: {
            bn: "নিজের ক্রেটের সব মডিউল ব্যবহার করতে পারবে, কিন্তু ডকুমেন্টেশন ও বাইরের ক্রেট থেকে সম্পূর্ণ লুকানো।",
            en: "Accessible across all modules in the current crate while excluded from the external API surface.",
          },
        },
        {
          expr: "use std::io::{self, Read, Write};",
          type: "Nested use path",
          value: "Imports io, io::Read, and io::Write together",
          explanation: {
            bn: "`self` দিয়ে প্যারেন্ট `std::io` মডিউল এবং তার ভেতরের ট্রেইটগুলো এক লাইনে পরিষ্কারভাবে ইমপোর্ট করা হয়।",
            en: "Imports the module `io` itself alongside `Read` and `Write` in one concise statement.",
          },
        },
        {
          expr: "cargo test --workspace --all-features",
          type: "CI Verification Command",
          value: "Compiles & tests every member with unified features",
          explanation: {
            bn: "সব ওয়ার্কস্পেস মেম্বার এবং সব ফিচার একসাথে (additive নিয়ম যাচাইসহ) টেস্ট করার আদর্শ CI কমান্ড।",
            en: "Verifies that all workspace crates build cleanly and that every feature combination remains additive.",
          },
        },
        {
          expr: "pub use crate::domain::Order;",
          type: "Public Re-export",
          value: "Exposes Order directly at crate root",
          explanation: {
            bn: "ব্যবহারকারীকে `my_crate::domain::order::Order` না লিখে শুধু `my_crate::Order` লিখতে দেয়।",
            en: "Lets callers write `my_crate::Order` instead of coupling to internal submodule paths.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "মডিউল ও ক্রেট গঠনে যে ৩টি ট্র্যাপ সবচেয়ে বেশি দেখা যায়",
        en: "3 Common Rust Module & Crate Traps",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: একাধিক ফাইলে একই `mod utils;` ডিক্লেয়ার করা (Duplicate Module / Privacy Confusion)",
            en: "Trap 1: Declaring `mod utils;` in Both `main.rs` and `lib.rs`",
          },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `// In src/lib.rs:
// pub mod utils;
//
// In src/main.rs (WRONG — compiles utils.rs a SECOND time as a different type!):
// mod utils;
// fn main() {
//     let x = utils::Item(1);
//     my_pkg::accept(x); // Type mismatch! my_pkg::utils::Item != main::utils::Item
// }
mod a { pub struct Item(pub u32); }
mod b { pub struct Item(pub u32); }
fn accept(_: a::Item) {}
fn main() {
    accept(b::Item(1));
}`,
          errorOutput: `error[E0308]: mismatched types
  --> src/main.rs:14:12
   |
14 |     accept(b::Item(1));
   |     ------ ^^^^^^^^^^ expected \`a::Item\`, found \`b::Item\``,
          correctCode: `// Declare \`pub mod utils;\` ONCE in src/lib.rs!
// Then in src/main.rs, import from the library crate by package name:
//   use my_pkg::utils::Item;
mod a { pub struct Item(pub u32); }
fn accept(_: a::Item) {}
fn main() {
    accept(a::Item(1));
}`,
          explanation: {
            bn: "`mod utils;` মানেই ওই ফাইলটিকে নতুন করে বর্তমান ক্রেটে কম্পাইল করা। `lib.rs` ও `main.rs` দুটোতেই `mod utils;` লিখলে একই স্ট্রাক্টের দুটি আলাদা টাইপ তৈরি হয়ে টাইপ-মিসম্যাচ এরর দেয়! সবসময় `lib.rs`-এ একবার `pub mod` লেখো আর `main.rs` থেকে `use my_pkg::utils;` করো।",
            en: "Never put `mod foo;` in both `lib.rs` and `main.rs`—that compiles two distinct incompatible copies of the same types. Declare `pub mod` once in `lib.rs` and `use my_pkg::foo` in `main.rs`.",
          },
        },
        {
          title: {
            bn: "Trap 2: `pub struct`-এর প্রাইভেট ফিল্ড বাইরে থেকে কনস্ট্রাক্ট করা (`E0451`)",
            en: "Trap 2: Constructing a `pub struct` With Private Fields Externally (`E0451`)",
          },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `mod config {
    pub struct Server {
        pub host: String,
        port: u16, // Private field!
    }
}

fn main() {
    let s = config::Server { host: String::from("localhost"), port: 8080 };
    println!("{}", s.host);
}`,
          errorOutput: `error[E0451]: field \`port\` of struct \`Server\` is private
 --> src/main.rs:9:63
  |
9 |     let s = config::Server { host: String::from("localhost"), port: 8080 };
  |                                                               ^^^^^^^^^^ private field`,
          correctCode: `mod config {
    pub struct Server {
        pub host: String,
        port: u16,
    }
    impl Server {
        pub fn new(host: &str, port: u16) -> Self {
            Self { host: host.to_string(), port }
        }
        pub fn port(&self) -> u16 { self.port }
    }
}

fn main() {
    let s = config::Server::new("localhost", 8080);
    println!("{}:{}", s.host, s.port());
}`,
          explanation: {
            bn: "ফিল্ড প্রাইভেট রাখা কোনো বাগ নয় — এটাই Rust-এর এনক্যাপসুলেশন! একটি `pub fn new(...)` কনস্ট্রাক্টর ও গেটার মেথড দিয়ে ভ্যালিড ইনভ্যারিয়েন্ট নিশ্চিত করো।",
            en: "Keeping fields private intentionally prevents bypassing validation; expose a `pub fn new(...)` constructor and accessor methods instead.",
          },
        },
        {
          title: {
            bn: "Trap 3: `src/auth.rs` এবং `src/auth/mod.rs` একসাথে থাকা (`E0761`)",
            en: "Trap 3: Having Both `src/auth.rs` and `src/auth/mod.rs` (`E0761`)",
          },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `// On disk simultaneously:
//   src/auth.rs
//   src/auth/mod.rs
// Inside src/lib.rs:
mod auth;`,
          errorOutput: `error[E0761]: file for module \`auth\` found at both "src/auth.rs" and "src/auth/mod.rs"
 --> src/lib.rs:1:1
  |
1 | mod auth;
  | ^^^^^^^^^
  = help: delete or rename one of them to remove the ambiguity`,
          correctCode: `// Pick ONE consistent style across your repository (modern preference):
//   src/auth.rs          (declares \`pub mod jwt;\`)
//   src/auth/jwt.rs
// Inside src/lib.rs:
pub mod auth;`,
          explanation: {
            bn: "একই মডিউলের জন্য Rust দুটি ফাইল কনভেনশন চেনে; দুটো একসাথে থাকলেই `E0761` অ্যাম্বিগুইটি এরর দেয়। পুরো প্রজেক্টে একটি স্টাইল (`auth.rs` + `auth/jwt.rs`) মেনে চলো।",
            en: "Delete either `auth.rs` or `auth/mod.rs` and standardize on one convention across the whole repository.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "বড় মনোরিপো গাইড: Clean Dependency Graph ও Feature Matrix টেস্টিং",
          en: "Scaling Monorepos: Acyclic Crate Graphs & Feature Hygiene",
        },
        intro: {
          bn: "Rust-এ দুটি ক্রেট একে অপরের ওপর সার্কুলার ডিপেন্ডেন্সি রাখতে পারে না — এটি শুরুতে কড়াকড়ি মনে হলেও বড় সিস্টেমের আর্কিটেকচারকে সবসময় ক্লিন রাখে।",
          en: "Cargo forbids cyclic dependencies between workspace crates—a constraint that naturally nudges teams toward clean layered architectures.",
        },
        blocks: [
          {
            title: {
              bn: "১. ক্লাসিক ৩-ক্রেট Workspace লেআউট",
              en: "1. The Classic 3-Crate Workspace Layout",
            },
            body: {
              bn: "`domain` ক্রেটটি পিওর Rust (কোনো HTTP বা DB ডিপেন্ডেন্সি নেই), `storage` ও `http-api` ক্রেটগুলো `domain`-এর ওপর নির্ভর করে, আর `server` বাইনারি সবকিছু জুড়ে দেয়। এতে `domain`-এর ইউনিট টেস্ট মিলিসেকেন্ডে চলে!",
              en: "Keep `domain` pure (zero web/DB deps), let `storage` and `http-api` depend on `domain`, and wire everything together in a tiny `server` binary crate.",
            },
            lang: "rust",
            code: `// workspace/
// ├── Cargo.toml              ([workspace] members = ["crates/*"])
// ├── Cargo.lock              (single lockfile for all crates)
// └── crates/
//     ├── domain/             (pure types, Result errors, fast unit tests)
//     ├── storage/            (depends on domain + sqlx)
//     └── server/             (binary: depends on domain + storage + axum)`,
          },
          {
            title: {
              bn: "২. পাবলিক এপিআই প্রটেকশন: `#[non_exhaustive]`",
              en: "2. Future-Proofing Library Crates With `#[non_exhaustive]`",
            },
            body: {
              bn: "পাবলিক লাইব্রেরির এরর `enum` বা কনফিগ `struct`-এ `#[non_exhaustive]` লাগালে ভবিষ্যতে নতুন ভ্যারিয়েন্ট বা ফিল্ড যোগ করা কোনো SemVer ব্রেকিং চেঞ্জ হবে না!",
              en: "Annotating public library enums/structs with `#[non_exhaustive]` allows adding variants or fields in minor releases without breaking downstream `match` arms.",
            },
            lang: "rust",
            code: `#[non_exhaustive]
#[derive(Debug)]
pub enum ClientError {
    Timeout,
    Unauthorized,
}`,
          },
        ],
        checklist: [
          {
            bn: "প্রতিটি সিরিয়াস বাইনারি প্রজেক্টে `src/lib.rs` (কোর লজিক) + `src/main.rs` (পাতলা শেল) স্প্লিট রাখো।",
            en: "Split every non-trivial binary into `src/lib.rs` (core logic) and a thin `src/main.rs`.",
          },
          {
            bn: "অভ্যন্তরীণ শেয়ার্ড আইটেম `pub` নয় `pub(crate)` রাখো, আর পাবলিক এপিআই `pub use` দিয়ে ফ্ল্যাট করো।",
            en: "Use `pub(crate)` for internal helpers and `pub use` to expose a clean top-level facade.",
          },
          {
            bn: "একাধিক ক্রেট হলে Cargo Workspace ও `[workspace.dependencies]` দিয়ে ভার্সন একীভূত করো।",
            en: "Unify multi-crate repos with a Cargo Workspace and `[workspace.dependencies]`.",
          },
          {
            bn: "সব Cargo feature flags additive রাখো এবং CI-তে `--no-default-features` ও `--all-features` দুটোই বিল্ড চেক করো।",
            en: "Keep Cargo features strictly additive and verify both `--no-default-features` and `--all-features` in CI.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: `auth` ও `tokens` মডিউল ফ্যাসাড ডিজাইন করো",
          en: "Mini Challenge: Design an `auth` Module Facade With `pub(crate)` & `pub use`",
        },
        prompt: {
          bn: "একটি `mod auth` বানাও যার ভেতর `mod tokens` (`pub(crate) fn sign(user: &str) -> String`) এবং `pub mod session` (`pub struct Session` যার `token` প্রাইভেট, `pub fn create(user: &str) -> Self`, ও `pub fn token(&self) -> &str`) থাকবে। `auth`-এর বাইরে থেকে `auth::Session` সরাসরি `pub use` দিয়ে অ্যাক্সেসযোগ্য করো কিন্তু `tokens::sign` যেন বাইরের ক্রেটে `pub` না হয়।",
          en: "Build `mod auth` containing private `mod tokens` (`pub(crate) fn sign(user: &str) -> String`) and `pub mod session` (`pub struct Session` with private `token`, `pub fn create`, `pub fn token`). Re-export `Session` at `auth::Session` with `pub use`.",
        },
        hint: {
          bn: "`session::create`-এর ভেতর `super::tokens::sign(user)` কল করো, আর `mod auth`-এর ভেতর `pub use session::Session;` লেখো।",
          en: "Call `super::tokens::sign(user)` inside `session::Session::create`, and add `pub use session::Session;` inside `mod auth`.",
        },
        lang: "rust",
        sampleSolution: `mod auth {
    mod tokens {
        pub(crate) fn sign(user: &str) -> String {
            format!("sig_{user}_v1")
        }
    }

    pub mod session {
        #[derive(Debug)]
        pub struct Session {
            pub user: String,
            token: String,
        }

        impl Session {
            pub fn create(user: &str) -> Self {
                let token = super::tokens::sign(user);
                Self { user: user.to_string(), token }
            }

            pub fn token(&self) -> &str {
                &self.token
            }
        }
    }

    pub use session::Session;
}

fn main() {
    let s = auth::Session::create("amina");
    println!("User: {} | Token: {}", s.user, s.token());
}`,
      },
      nextBridge: {
        text: {
          bn: "তোমার `lib.rs` + `main.rs` আর্কিটেকচার এখন একদম প্রস্তুত! পরের এবং Tier 1-এর শেষ লেসনে শিখবো কীভাবে `#[cfg(test)]` ইউনিট টেস্ট, `tests/` ইন্টিগ্রেশন টেস্ট, ডক-টেস্ট (`///`), এবং একটি পরিষ্কার টেস্টযোগ্য Rust CLI অ্যাপ্লিকেশন (`ExitCode`, `eprintln!`) তৈরি করতে হয়।",
          en: "With your `lib.rs` + `main.rs` architecture in place, finish Tier 1 by mastering Rust's built-in testing pyramid (unit tests, `tests/` integration tests, `///` doc-tests) and building a clean, testable CLI tool.",
        },
        nextSlug: "rust-testing-tdd-cli",
        nextTitle: {
          bn: "Testing, Doc-Tests & Testable CLI Architecture",
          en: "Testing, Doc-Tests & Testable CLI Architecture",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 47: Testing, TDD, Doc-Tests & Clean Testable CLI Architecture
  // =========================================================================
  {
    slug: "rust-testing-tdd-cli",
    stageId: 1,
    order: 47,
    rustCurriculumTier: 1,
    codeMode: "rust-only",
    title: {
      bn: "Automated Testing, Doc-Tests & Testable CLI — `#[cfg(test)]`, `tests/`, `ExitCode`",
      en: "Automated Testing, Doc-Tests & Testable CLI — `#[cfg(test)]`, `tests/`, `ExitCode`",
    },
    shortTitle: {
      bn: "Testing & CLI Design",
      en: "Testing & CLI Design",
    },
    summary: {
      bn: "`#[cfg(test)]` ইউনিট টেস্ট, `tests/` ইন্টিগ্রেশন টেস্ট, `///` ডক-টেস্ট, `#[should_panic(expected = \"...\")]`, `cargo test` ফিল্টারিং, এবং `std::env::args`, `eprintln!`, `ExitCode` দিয়ে পরিষ্কার টেস্টযোগ্য CLI তৈরি শেখো।",
      en: "Master `#[cfg(test)]` unit tests, `tests/` integration tests, executable `///` doc-tests, `#[should_panic(expected = \"...\")]`, `cargo test` filtering, and clean testable CLI architecture using `std::env::args`, `eprintln!`, and `ExitCode`.",
    },
    readMinutes: 17,
    difficulty: "Intermediate",
    prerequisites: ["rust-modules-crates-workspaces"],
    whyItMatters: {
      bn: "Rust-এ এক্সটার্নাল কোনো টেস্ট ফ্রেমওয়ার্ক ছাড়াই `cargo test` বিল্ট-ইনভাবে ইউনিট টেস্ট, ইন্টিগ্রেশন টেস্ট এবং ডকুমেন্টেশনের কোড উদাহরণ (doc-tests) সব একসাথে রান করে! আর CLI টুলকে `main.rs` ও `lib.rs`-এ আলাদা করলে প্রতিবার শেল প্রসেস স্পন না করেই শত শত এজ-কেস মিলিসেকেন্ডে TDD স্টাইলে টেস্ট করা যায়।",
      en: "Rust ships a complete test runner right inside `cargo test` covering unit tests, black-box integration tests, and executable documentation examples. Pair that with a thin `main.rs` + pure `lib.rs` CLI design, and you can test every edge case in milliseconds without fragile shell scripts.",
    },
    mentalModel: {
      heading: {
        bn: "তিন স্তরের Rust টেস্ট পিরামিড (`#[cfg(test)]` + `tests/` + `///` Doc-Tests) এবং পাতলা CLI শেল",
        en: "Rust's 3-Layer Testing Pyramid (Unit + Integration + Doc-Tests) & Thin CLI Shell",
      },
      paragraphs: [
        {
          bn: "Rust-এর টেস্ট সিস্টেম তিনটি স্তরে সাজানো (*The Book* Ch. 11): ১) **Unit Tests** — প্রতিটি সোর্স ফাইলের নিচে `#[cfg(test)] mod tests` ব্লকে থাকে। `#[cfg(test)]` থাকায় `cargo build --release`-এ এই কোড কম্পাইলই হয় না (জিরো বাইনারি ব্লোট!), আর চাইল্ড মডিউল হওয়ায় `use super::*;` দিয়ে **প্রাইভেট ফাংশনও** সরাসরি টেস্ট করা যায়! ২) **Integration Tests** — প্রজেক্ট রুটের `tests/*.rs` ফোল্ডারে থাকে; প্রতিটি ফাইল একটি আলাদা এক্সটার্নাল ক্রেট হিসেবে কম্পাইল হয়ে শুধু তোমার `lib.rs`-এর **`pub` API** ব্ল্যাক-বক্স টেস্ট করে।",
          en: "Rust organizes automated tests into three first-class layers (*The Book* Ch. 11): 1) **Unit tests** live inside `#[cfg(test)] mod tests` alongside the code they verify—stripped completely from release builds, yet able to test **private helpers** via `use super::*;`. 2) **Integration tests** live in top-level `tests/*.rs` files, each compiled as a separate external crate exercising only your `lib.rs` **public API**.",
        },
        {
          bn: "৩) **Doc-Tests** — Rust-এর অন্যতম জাদুকরী ফিচার! তুমি পাবলিক ফাংশনের ওপর `///` ডক কমেন্টে Markdown কোড ব্লক লিখলে `cargo test` সেই উদাহরণগুলোকেও কম্পাইল ও রান করে! ফলে কোড বদলে গেলে ডকুমেন্টেশনের উদাহরণ কখনো পুরোনো বা ভাঙা হয়ে পড়ে থাকতে পারে না। টেস্ট অ্যাসারশনের জন্য `assert!`, `assert_eq!`, `assert_ne!`, নির্দিষ্ট প্যানিক যাচাইয়ের জন্য `#[should_panic(expected = \"...\")]`, এবং `?` ব্যবহার করতে `fn test() -> Result<(), E>` লেখা যায়।",
          en: "3) **Doc-tests** turn every Rust code fence inside `///` documentation comments into a live test compiled and executed by `cargo test`—making stale documentation examples impossible. Assert invariants with `assert!`, `assert_eq!`, `assert_ne!`, verify expected panics with `#[should_panic(expected = \"...\")]`, or return `Result<(), E>` from `#[test]` functions to use `?` cleanly.",
        },
        {
          bn: "একটি প্রোডাকশন-মানের CLI (*The Book* Ch. 12 `minigrep` আর্কিটেকচার) লিখতে হলে `main()`-এর ভেতর সব আর্গুমেন্ট পার্সিং ও লজিক ঢুকিও না। `Config::build(args)` ফাংশনটি সরাসরি `std::env::args()`-এর বদলে একটি জেনেরিক `Iterator<Item = String>` বা `&[String]` নিক — যাতে টেস্ট থেকে নকল আর্গুমেন্ট পাস করা যায়। আউটপুট ডেটা পাঠাও `stdout`-এ (`println!`), আর এরর/ডায়াগনস্টিক মেসেজ পাঠাও **`stderr`-এ (`eprintln!`)**, যাতে পাইপ (`my_cli | grep ...`) করলে এরর মেসেজ ডেটার সাথে মিশে না যায়! পরিশেষে **`std::process::ExitCode`** (`SUCCESS` / `FAILURE`) রিটার্ন করো যাতে OS ও CI স্ক্রিপ্ট ঠিকভাবে এক্সিট স্ট্যাটাস পায়।",
          en: "To build a clean, testable CLI (*The Book* Ch. 12 `minigrep` pattern), keep `main.rs` tiny: accept an argument slice/iterator in `Config::build`, run core search/transform logic as pure functions in `lib.rs`, write normal data to `stdout` (`println!`) and errors strictly to **`stderr` (`eprintln!`)** so shell pipes stay clean, and return **`std::process::ExitCode`** (`SUCCESS` / `FAILURE`) instead of calling `std::process::exit` abruptly (which skips `Drop` destructors!).",
        },
      ],
      analogy: {
        bn: "গাড়ির ফ্যাক্টরিতে ইঞ্জিন আলাদাভাবে বেঞ্চে টেস্ট করা হলো **Unit Test**, পুরো গাড়ি রাস্তায় চালিয়ে দেখা হলো **Integration Test**, আর ইউজার ম্যানুয়ালের প্রতিটি ছবি-উদাহরণ সত্যি কাজ করে কি না পরীক্ষা করা হলো **Doc-Test**! আর `stdout` বনাম `stderr` হলো পণ্যের কনভেয়ার বেল্ট বনাম অ্যালার্ম লাইট — দুটোকে কখনো একসাথে মেশানো হয় না।",
        en: "Testing an engine on a bench is a **unit test**, driving the assembled car is an **integration test**, and verifying every step in the owner's manual actually works is a **doc-test**. Separating `stdout` from `stderr` keeps factory output off the alarm channel.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: `cargo test` চালালে তোমার টেস্ট পাস হলে ভেতরের `println!(\"debug value = {x}\")` কি টার্মিনালে দেখা যাবে? আর দেখতে চাইলে কোন কমান্ড দিতে হবে?",
        en: "Predict first: when a `#[test]` passes under `cargo test`, does its internal `println!(\"debug value = {x}\")` appear in the terminal? How do you show it?",
      },
      answer: {
        bn: "**না!** `cargo test` পাস হওয়া টেস্টের `stdout` ক্যাপচার করে লুকিয়ে রাখে যাতে আউটপুট পরিষ্কার থাকে (শুধু ফেইল করা টেস্টের আউটপুট দেখায়)। পাস হওয়া টেস্টের প্রিন্টও দেখতে হলে **`cargo test -- --nocapture`** (অথবা `-- --show-output`) চালাতে হয়! মনে রাখবে `--`-এর আগের ফ্ল্যাগ `cargo test`-এর, আর পরের ফ্ল্যাগ টেস্ট বাইনারির।",
        en: "**No!** `cargo test` captures and hides `stdout` for passing tests so output stays clean (printing it only on failure). Pass **`cargo test -- --nocapture`** (or `-- --show-output`) to display passing test output—arguments after `--` go directly to the compiled test harness.",
      },
    },
    visualizerId: "big-o",
    visualizerIntro: {
      bn: "নিচের Complexity & Performance ভিজ্যুয়ালাইজারটি দেখার সময় ভাবো কীভাবে প্যারালাল `cargo test` এক্সিকিউশন এবং ফাস্ট পিওর-ফাংশন ইউনিট টেস্ট (`O(1)` সেটআপ) বনাম ধীর I/O ইন্টিগ্রেশন টেস্টের মধ্যে ভারসাম্য রাখতে হয়।",
      en: "Use the visual comparison below to reason about fast pure-logic unit tests versus heavier I/O integration tests, and how Rust runs tests in parallel by default.",
    },
    codeExample: {
      title: {
        bn: "টেস্টযোগ্য `minigrep`-স্টাইল CLI (`Config::build`, `search`, `ExitCode`, `#[cfg(test)]` ও Doc-Tests)",
        en: "Testable `minigrep`-Style CLI (`Config::build`, `search`, `ExitCode`, Unit Tests & Doc-Tests)",
      },
      description: {
        bn: "`eprintln!`, `ExitCode`, `///` ডক-টেস্ট, `#[cfg(test)]` ইউনিট টেস্ট, `Result`-রিটার্নিং টেস্ট এবং `#[should_panic(expected = ...)]` একসাথে একটি সম্পূর্ণ ফাইলে।",
        en: "A complete runnable/testable Rust file combining a testable CLI parser, `eprintln!` + `ExitCode`, executable `///` doc-test comments, `#[cfg(test)]` unit tests, and `#[should_panic(expected = ...)]`.",
      },
      c: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
// C has no built-in test runner, doc-tests, or standard assertion harness.
#include <stdio.h>
int main(void) {
    printf("Open the Rust tab for the full runnable Cargo test example.\\n");
    return 0;
}`,
        note: {
          bn: "এই লেসনটি Rust-কেন্দ্রিক (`rust-only` মোডে C ট্যাব লুকানো থাকে)।",
          en: "This lesson is Rust-focused (hidden under `rust-only` mode).",
        },
        runCmd: "gcc note.c -o note && ./note",
      },
      rust: {
        code: `use std::env;
use std::process::ExitCode;

#[derive(Debug, PartialEq, Eq)]
pub struct Config {
    pub query: String,
    pub ignore_case: bool,
}

impl Config {
    /// Parses CLI arguments into a validated [\`Config\`].
    ///
    /// # Examples
    /// \`\`\`
    /// let args = vec!["prog".into(), "rust".into(), "--ignore-case".into()];
    /// let cfg = my_cli::Config::build(&args).unwrap();
    /// assert_eq!(cfg.query, "rust");
    /// assert!(cfg.ignore_case);
    /// \`\`\`
    pub fn build(args: &[String]) -> Result<Self, &'static str> {
        let query = args
            .get(1)
            .filter(|q| !q.trim().is_empty())
            .ok_or("usage: my_cli <query> [--ignore-case]")?
            .clone();
        let ignore_case = args.iter().any(|a| a == "--ignore-case");
        Ok(Self { query, ignore_case })
    }
}

/// Returns every line in \`contents\` matching \`query\`.
pub fn search<'a>(query: &str, contents: &'a str, ignore_case: bool) -> Vec<&'a str> {
    if ignore_case {
        let needle = query.to_lowercase();
        contents
            .lines()
            .filter(|line| line.to_lowercase().contains(&needle))
            .collect()
    } else {
        contents.lines().filter(|line| line.contains(query)).collect()
    }
}

fn require_non_empty(query: &str) {
    assert!(!query.is_empty(), "query must not be empty");
}

fn main() -> ExitCode {
    let args: Vec<String> = env::args().collect();
    let config = match Config::build(&args) {
        Ok(cfg) => cfg,
        Err(msg) => {
            eprintln!("error: {msg}");
            return ExitCode::FAILURE;
        }
    };

    let sample_log = "INFO Rust server started\\nWARN high latency\\nINFO rust worker ready";
    for line in search(&config.query, sample_log, config.ignore_case) {
        println!("{line}");
    }
    ExitCode::SUCCESS
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn case_sensitive_search_finds_exact_match() {
        let text = "Rust is fast.\\nrust is safe.\\nPick three.";
        assert_eq!(search("Rust", text, false), vec!["Rust is fast."]);
    }

    #[test]
    fn case_insensitive_search_matches_both() {
        let text = "Rust is fast.\\nrust is safe.";
        assert_eq!(search("RUST", text, true).len(), 2);
    }

    #[test]
    fn config_build_rejects_missing_query() -> Result<(), String> {
        let args = vec![String::from("my_cli")];
        if Config::build(&args).is_ok() {
            return Err(String::from("expected Err when query is missing"));
        }
        Ok(())
    }

    #[test]
    #[should_panic(expected = "query must not be empty")]
    fn empty_query_panics_with_expected_message() {
        require_non_empty("");
    }
}`,
        note: {
          bn: "খেয়াল করো: `main()` থেকে `ExitCode` রিটার্ন করা হয়েছে (অবৈধ আর্গুমেন্টে `eprintln!` দিয়ে `stderr`-এ এরর লিখে `ExitCode::FAILURE`), আর `#[cfg(test)] mod tests`-এ প্রাইভেট `require_non_empty` ফাংশনটিও `#[should_panic(expected = ...)]` দিয়ে টেস্ট করা হয়েছে!",
          en: "Notice how `main()` writes errors to `stderr` (`eprintln!`) and returns `ExitCode::FAILURE`, while `#[cfg(test)]` verifies both public search behavior and private helpers with `#[should_panic(expected = ...)]`.",
        },
        runCmd: "cargo test",
      },
      csharp: {
        code: `// This lesson is Rust-focused (hidden under rust-only mode).
// C# uses separate xUnit/NUnit/MSTest projects rather than built-in #[cfg(test)] & doc-tests.
Console.WriteLine("Open the Rust tab for the full runnable Cargo test example.");`,
        note: {
          bn: "এই লেসনটি Rust-কেন্দ্রিক (`rust-only` মোডে C# ট্যাব লুকানো থাকে)।",
          en: "This lesson is Rust-focused (hidden under `rust-only` mode).",
        },
        runCmd: "dotnet test",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "৩ স্তরের টেস্ট: `#[cfg(test)]`, `tests/`, এবং `///` Doc-Tests", en: "Use all 3 built-in test layers: unit, integration, and doc-tests" },
        detail: {
          bn: "ইউনিট টেস্টে ইন্টারনাল লজিক, `tests/*.rs`-এ পাবলিক API চুক্তি, আর `///` ডক-টেস্টে ডকুমেন্টেশনের উদাহরণ যাচাই করো।",
          en: "Verify internals in `#[cfg(test)]`, public contracts in `tests/*.rs`, and documentation snippets in `///` doc-tests.",
        },
      },
      {
        title: { bn: "`#[should_panic(expected = \"...\")]` ছাড়া খালি `#[should_panic]` দুর্বল", en: "Always qualify `#[should_panic]` with `expected = \"...\"`" },
        detail: {
          bn: "শুধু `#[should_panic]` দিলে অন্য কোনো অপ্রত্যাশিত বাগের কারণে প্যানিক করলেও টেস্ট মিথ্যে পাস করে যাবে!",
          en: "A bare `#[should_panic]` passes even if the test panics for a completely unrelated bug; always assert the expected substring.",
        },
      },
      {
        title: { bn: "`cargo test` ফিল্টারিং ও হারনেস ফ্ল্যাগ (`--`) আয়ত্ত করো", en: "Master `cargo test` filtering and harness flags after `--`" },
        detail: {
          bn: "`cargo test parse` নাম দিয়ে ফিল্টার করে; `-- --nocapture` প্রিন্ট দেখায়; `-- --ignored` ধীর টেস্ট চালায়; `-- --test-threads=1` সিরিয়াল রান করে।",
          en: "Filter by name (`cargo test parse`), show stdout (`-- --nocapture`), run slow tests (`-- --ignored`), or serialize (`-- --test-threads=1`).",
        },
      },
      {
        title: { bn: "ক্লিন CLI: `eprintln!`, `ExitCode`, এবং `lib.rs`-এ পিওর লজিক", en: "Clean CLI: `eprintln!`, `ExitCode`, and pure logic in `lib.rs`" },
        detail: {
          bn: "এরর `stderr`-এ (`eprintln!`) পাঠাও, `std::process::exit()` নয় `ExitCode` রিটার্ন করো যাতে `Drop` চলে, এবং আর্গুমেন্ট পার্সিংকে `main` থেকে আলাদা রাখো।",
          en: "Send diagnostics to `stderr` (`eprintln!`), return `ExitCode` so destructors run cleanly, and keep parsing/business logic testable in `lib.rs`.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "বিল্ট-ইন টেস্ট হারনেস ও ডক-টেস্ট", en: "Built-in Test Runner & Doc-Tests" },
        c: { bn: "বিল্ট-ইন কিছু নেই (Unity, Check, CTest আলাদাভাবে সেটআপ করতে হয়)", en: "None built-in; requires third-party harnesses (Unity, CTest, Check)" },
        rust: { bn: "`cargo test` বিল্ট-ইনভাবে প্যারালাল ইউনিট, ইন্টিগ্রেশন ও `///` ডক-টেস্ট চালায়", en: "`cargo test` runs parallel unit, integration, and executable `///` doc-tests out of the box" },
        csharp: { bn: "`dotnet test` শক্তিশালী, তবে আলাদা টেস্ট প্রজেক্ট (xUnit/NUnit) লাগে; বিল্ট-ইন ডক-টেস্ট নেই", en: "`dotnet test` with xUnit/NUnit in separate test projects; no built-in XML doc-tests" },
      },
      {
        label: { bn: "প্রাইভেট মেম্বার টেস্টিং", en: "Testing Private Internals" },
        c: { bn: "`static` ফাংশন বাইরের `.c` টেস্ট ফাইল থেকে দেখা যায় না", en: "`static` helpers are invisible to separate `.c` test files" },
        rust: { bn: "একই ফাইলের `#[cfg(test)] mod tests` চাইল্ড মডিউল হওয়ায় প্রাইভেট ফাংশন সরাসরি টেস্ট করতে পারে", en: "Co-located `#[cfg(test)] mod tests` is a child module and can test private functions directly" },
        csharp: { bn: "`[InternalsVisibleTo]` লাগে `internal`-এর জন্য; `private` সরাসরি টেস্ট করা যায় না", en: "Requires `[InternalsVisibleTo]` for `internal`; `private` methods are not directly testable" },
      },
      {
        label: { bn: "ক্লিন CLI এক্সিট ও রিসোর্স ক্লিনআপ", en: "Clean CLI Exit & Cleanup" },
        c: { bn: "`return EXIT_FAILURE;` বা `exit()` — ম্যানুয়াল ফ্রি দরকার", en: "`return EXIT_FAILURE;` or `exit()` with manual cleanup" },
        rust: { bn: "`fn main() -> ExitCode` সব লোকাল ভ্যারিয়েবলের `Drop` চালিয়ে পরিষ্কার এক্সিট কোড দেয়", en: "`fn main() -> ExitCode` runs all `Drop` destructors before returning OS exit status" },
        csharp: { bn: "`static int Main(string[] args)` বা `Environment.ExitCode`", en: "`static int Main(string[] args)` or `Environment.ExitCode`" },
      },
    ],
    quiz: [
      {
        id: "rs-t1-l5-q1",
        question: {
          bn: "একই ফাইলের ভেতরে থাকা `#[cfg(test)] mod tests` ব্লক সম্পর্কে কোন তথ্যটি সঠিক?",
          en: "Which statement is true about a `#[cfg(test)] mod tests` block co-located inside `src/parser.rs`?",
        },
        options: [
          { bn: "এটি প্রোডাকশন `cargo build --release` বাইনারিতেও থেকে যায় এবং সাইজ বাড়ায়", en: "It is compiled into `cargo build --release` binaries, increasing binary size" },
          { bn: "এটি শুধু `cargo test`-এর সময় কম্পাইল হয় এবং চাইল্ড মডিউল হওয়ায় `use super::*;` দিয়ে প্যারেন্টের প্রাইভেট ফাংশনও টেস্ট করতে পারে", en: "It compiles only during `cargo test` and, as a child module, can test private functions via `use super::*;`" },
          { bn: "এটি শুধু `pub` ফাংশন টেস্ট করতে পারে", en: "It can only test `pub` functions" },
          { bn: "এটি `tests/` ফোল্ডারে না রাখলে চলে না", en: "It must be moved to `tests/` to execute" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`#[cfg(test)]` প্রোডাকশন বিল্ডে টেস্ট কোড সম্পূর্ণ বাদ দেয়, আর Rust-এর প্রাইভেসি নিয়মে চাইল্ড মডিউল প্যারেন্টের প্রাইভেট আইটেম অ্যাক্সেস করতে পারে।",
          en: "`#[cfg(test)]` strips test code from normal builds, while Rust's privacy rule lets child modules call private ancestor items.",
        },
      },
      {
        id: "rs-t1-l5-q2",
        question: {
          bn: "তোমার প্রজেক্টে শুধু `src/main.rs` আছে, কোনো `src/lib.rs` নেই। তাহলে `tests/integration_test.rs` ফাইল লিখলে কী ঘটবে?",
          en: "Your package has only `src/main.rs` and no `src/lib.rs`. What happens if you try to import your functions inside `tests/integration_test.rs`?",
        },
        options: [
          { bn: "`tests/` ফাইল সরাসরি `src/main.rs` ইমপোর্ট করে টেস্ট চালাবে", en: "`tests/` imports functions directly from `src/main.rs`" },
          { bn: "ইন্টিগ্রেশন টেস্ট কেবল একটি library crate (`src/lib.rs`) ইমপোর্ট করতে পারে; শুধু binary crate ইমপোর্ট করা যায় না", en: "Integration tests can only import from a library crate (`src/lib.rs`); binary-only crates cannot expose functions to `tests/`" },
          { bn: "Cargo স্বয়ংক্রিয়ভাবে `main.rs`-কে `lib.rs`-এ রূপান্তর করে", en: "Cargo automatically converts `main.rs` into `lib.rs`" },
          { bn: "এটি শুধু `--release` মোডে কাজ করে", en: "It works only under `--release`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "ঠিক এই কারণেই *The Book* Ch. 11 ও 12 শেখায়: লজিক `src/lib.rs`-এ রাখো আর `src/main.rs`-কে পাতলা র‍্যাপার বানাও যাতে `tests/` ইন্টিগ্রেশন টেস্ট ও ডক-টেস্ট কাজ করে!",
          en: "Rust only exposes `src/lib.rs` for external imports—that is the primary reason CLI apps split core logic into `src/lib.rs`.",
        },
      },
      {
        id: "rs-t1-l5-q3",
        question: {
          bn: "`tests/` ডিরেক্টরিতে একাধিক ইন্টিগ্রেশন টেস্টের জন্য শেয়ার্ড হেল্পার রাখতে চাইলে `tests/common.rs`-এর বদলে `tests/common/mod.rs` কেন ব্যবহার করতে হয়?",
          en: "When sharing helper functions across integration tests in `tests/`, why should you place them in `tests/common/mod.rs` rather than `tests/common.rs`?",
        },
        options: [
          { bn: "`tests/common.rs` কম্পাইল এরর দেয়", en: "`tests/common.rs` fails to compile" },
          { bn: "Cargo `tests/`-এর প্রতিটি টপ-লেভেল `.rs` ফাইলকে আলাদা টেস্ট ক্রেট হিসেবে চালায় (`running 0 tests`), কিন্তু সাবডিরেক্টরির `tests/common/mod.rs`-কে আলাদা টেস্ট হিসেবে গণনা করে না", en: "Cargo treats every top-level `tests/*.rs` file as a separate test crate (`running 0 tests`), whereas `tests/common/mod.rs` is ignored as a standalone test binary" },
          { bn: "`mod.rs` ফাইল স্বয়ংক্রিয়ভাবে সব টেস্টে ইমপোর্ট হয়ে যায়", en: "`mod.rs` is automatically imported into every test file" },
          { bn: "`tests/common/mod.rs` প্রাইভেট ফাংশন দেখতে পায়", en: "`tests/common/mod.rs` gains access to private items in `src/lib.rs`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "সাবডিরেক্টরির ভেতরের ফাইল (`tests/common/mod.rs`) Cargo নিজে টেস্ট ক্রেট হিসেবে রান করে না; অন্যান্য টেস্ট ফাইল `mod common;` লিখে হেল্পারটি শেয়ার করতে পারে।",
          en: "Subdirectory modules like `tests/common/mod.rs` are not compiled as separate integration test crates, keeping `cargo test` output clean.",
        },
      },
      {
        id: "rs-t1-l5-q4",
        question: {
          bn: "একটি CLI অ্যাপে `std::process::exit(1)` কল করার বদলে `fn main() -> ExitCode` থেকে `ExitCode::FAILURE` রিটার্ন করা ভালো কেন?",
          en: "Why is returning `ExitCode::FAILURE` from `fn main() -> ExitCode` preferred over calling `std::process::exit(1)`?",
        },
        options: [
          { bn: "`std::process::exit(1)` লিনাক্সে কাজ করে না", en: "`std::process::exit(1)` does not work on Linux" },
          { bn: "`process::exit(1)` সাথে সাথে প্রসেস বন্ধ করে বলে স্ট্যাকে থাকা ভ্যালুগুলোর `Drop` (যেমন ফাইল ফ্লাশ, লক রিলিজ) চলে না; `ExitCode` রিটার্ন করলে স্বাভাবিক আনওয়াইন্ড ও `Drop` চলে", en: "`process::exit(1)` terminates immediately without running `Drop` destructors (buffer flushes, lock cleanup), whereas returning `ExitCode` drops all locals cleanly" },
          { bn: "`ExitCode::FAILURE` প্যানিক ব্যাকট্রেস প্রিন্ট করে", en: "`ExitCode::FAILURE` prints a panic backtrace" },
          { bn: "`std::process::exit` শুধু `unsafe` ব্লকে কল করা যায়", en: "`std::process::exit` requires `unsafe`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`std::process::exit` বাফারড `BufWriter` ফ্লাশ না করেই প্রসেস মেরে দেয়! `ExitCode` রিটার্ন করলে `main` স্বাভাবিকভাবে শেষ হয়ে সব `Drop` চালিয়ে OS-এ নন-জিরো স্ট্যাটাস পাঠায়।",
          en: "Returning `ExitCode` lets `main` unwind normally so `BufWriter`s flush and resources drop cleanly before exiting with status code 1.",
        },
      },
      {
        id: "rs-t1-l5-q5",
        question: {
          bn: "কোন কমান্ডটি শুধুমাত্র `parse` শব্দযুক্ত টেস্টগুলো চালাবে এবং পাস হওয়া টেস্টগুলোর `println!` আউটপুটও দেখাবে?",
          en: "Which command runs only tests whose name contains `parse` AND displays `println!` output even for passing tests?",
        },
        options: [
          { bn: "`cargo test --nocapture parse`", en: "`cargo test --nocapture parse`" },
          { bn: "`cargo test parse -- --nocapture`", en: "`cargo test parse -- --nocapture`" },
          { bn: "`cargo run --test parse --nocapture`", en: "`cargo run --test parse --nocapture`" },
          { bn: "`cargo test --doc parse`", en: "`cargo test --doc parse`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`--`-এর আগে টেস্ট নামের ফিল্টার (`parse`) থাকে, আর `--`-এর পরে টেস্ট বাইনারির ফ্ল্যাগ (`--nocapture`) দিতে হয়।",
          en: "Test name filters go before `--` (or after), and test-binary flags like `--nocapture` must follow `--`.",
        },
      },
    ],
    furtherReading: [
      {
        title: "The Rust Programming Language — Chapter 11: Writing Automated Tests",
        author: "Steve Klabnik & Carol Nichols",
        section: { bn: "Unit tests, should_panic, cargo test flags & tests/ integration tests", en: "Unit tests, should_panic, cargo test flags & tests/ integration tests" },
        isFree: true,
        url: "https://doc.rust-lang.org/book/ch11-00-testing.html",
      },
      {
        title: "The Rust Programming Language — Chapter 12: An I/O Project (minigrep)",
        author: "Steve Klabnik & Carol Nichols",
        section: { bn: "TDD, splitting main.rs/lib.rs, env::args & stderr", en: "TDD, splitting main.rs/lib.rs, env::args & stderr" },
        isFree: true,
        url: "https://doc.rust-lang.org/book/ch12-00-an-io-project.html",
      },
      {
        title: "The rustdoc Book — Documentation Tests",
        author: "The Rust Project Developers",
        section: { bn: "Writing executable /// doc-tests, hidden lines (#) & compile_fail", en: "Writing executable /// doc-tests, hidden lines (#) & compile_fail" },
        isFree: true,
        url: "https://doc.rust-lang.org/rustdoc/write-documentation/documentation-tests.html",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "Rust Testing ও CLI ডিজাইনের ৫টি মূল পরিভাষা",
          en: "5 Core Terms of Rust Testing & CLI Architecture",
        },
        intro: {
          bn: "টেস্ট-ড্রিভেন Rust ডেভেলপমেন্ট ও নির্ভরযোগ্য CLI টুল বানাতে এই ৫টি ধারণা জানা জরুরি।",
          en: "These five primitives give you an entire TDD workflow straight out of `cargo` with zero external setup.",
        },
        terms: [
          {
            term: "#[cfg(test)]",
            meaning: {
              bn: "কম্পাইলার ফ্ল্যাগ যা বলে এই মডিউলটি কেবল `cargo test` চালালেই কম্পাইল হবে, নরমাল/রিলিজ বিল্ডে নয়।",
              en: "Conditional compilation attribute that compiles the test module only under `cargo test`, keeping release binaries clean.",
            },
          },
          {
            term: "Doc-Test (///)",
            meaning: {
              bn: "ডকুমেন্টেশন কমেন্টের ভেতরের কোড উদাহরণ যা `cargo test --doc` সত্যি সত্যি কম্পাইল ও রান করে যাচাই করে।",
              en: "A Rust code fence inside `///` docs that `cargo test` compiles and executes so examples never drift out of date.",
            },
          },
          {
            term: "Integration Test (tests/)",
            meaning: {
              bn: "`tests/*.rs`-এ রাখা ব্ল্যাক-বক্স টেস্ট যা বাইরের ব্যবহারকারীর মতো কেবল তোমার লাইব্রেরির `pub` API টেস্ট করে।",
              en: "Black-box tests in `tests/*.rs` compiled as external crates exercising only your library's `pub` surface.",
            },
          },
          {
            term: "stdout vs stderr",
            meaning: {
              bn: "`println!` যায় স্ট্যান্ডার্ড আউটপুটে (ডেটা/পাইপের জন্য); `eprintln!` যায় স্ট্যান্ডার্ড এররে (ডায়াগনস্টিক/এরর মেসেজের জন্য)।",
              en: "`println!` writes program output to `stdout` (pipeable); `eprintln!` writes errors/logs to `stderr`.",
            },
          },
          {
            term: "ExitCode",
            meaning: {
              bn: "`std::process::ExitCode` (`SUCCESS` = 0, `FAILURE` = 1) — যা `main()` থেকে রিটার্ন করলে সব `Drop` চলে এবং OS-এ সঠিক স্ট্যাটাস যায়।",
              en: "`std::process::ExitCode` returned from `main()` to report OS status cleanly without skipping `Drop` destructors.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "ভুল পদ্ধতি: সব লজিক `main()`-এর ভেতর, `println!` দিয়ে এরর, এবং `process::exit(1)`",
          en: "Anti-Pattern: Monolithic `main()`, Errors on `stdout`, and Abrupt `process::exit`",
        },
        intro: {
          bn: "একটি আনটেস্টেবল CLI দেখতে কেমন হয় দেখো — এর লজিক ইউনিট টেস্ট করা যায় না, আর এরর মেসেজও পাইপ করা ডেটা নষ্ট করে দেয়!",
          en: "Stuffing argument parsing, business logic, `println!` errors, and `process::exit(1)` inside `main()` makes your CLI impossible to unit-test cleanly.",
        },
        lang: "rust",
        code: `use std::env;
use std::process;

fn main() {
    let args: Vec<String> = env::args().collect();
    if args.len() < 2 {
        println!("Error: missing query!"); // Wrong stream: pollutes stdout pipes!
        process::exit(1);                  // Abrupt exit: skips Drop destructors!
    }
    let query = &args[1];
    // Business logic trapped inside main() — cannot be unit-tested!
    let data = "alpha\\nbeta\\ngamma";
    for line in data.lines() {
        if line.contains(query) {
            println!("{line}");
        }
    }
}`,
        output: `Error: missing query!`,
        whyItFailed: [
          {
            bn: "সমস্ত পার্সিং ও সার্চ লজিক `main()`-এ আটকা পড়ে আছে — ফলে আলাদা `#[test]` লিখে বিভিন্ন ইনপুট যাচাই করা অসম্ভব।",
            en: "Because parsing and search live inline in `main()`, you cannot call them from `#[test]` or `tests/`.",
          },
          {
            bn: "ইউজার `my_cli > out.txt` চালালে এরর মেসেজটি টার্মিনালে না দেখিয়ে `out.txt`-এর ভেতর ঢুকে ডেটা করাপ্ট করে ফেলবে!",
            en: "Printing errors to `stdout` corrupts redirected output files (`my_cli > out.txt`) instead of alerting the user on `stderr`.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: TDD সাইকেল — আগে ব্যর্থ `#[test]` লেখো, তারপর ফাংশন বানাও",
            en: "Step 1: TDD Loop — Write a Failing `#[test]`, Then Implement",
          },
          explain: {
            bn: "প্রথমে পিওর ফাংশন `count_matching_lines` এর জন্য ইউনিট টেস্ট লেখো, কাস্টম অ্যাসারশন মেসেজ যোগ করো, এবং সবুজ করো।",
            en: "Test a pure domain function with `assert_eq!` and custom failure diagnostics right inside `#[cfg(test)]`.",
          },
          lang: "rust",
          code: `pub fn count_matching_lines(query: &str, text: &str) -> usize {
    text.lines().filter(|line| line.contains(query)).count()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn counts_multiple_matches() {
        let log = "ERR timeout\\nOK health\\nERR retry";
        let got = count_matching_lines("ERR", log);
        assert_eq!(got, 2, "expected 2 ERR lines in sample log, got {got}");
    }

    #[test]
    fn zero_when_no_match() {
        assert_eq!(count_matching_lines("FATAL", "OK\\nWARN"), 0);
    }
}

fn main() {
    println!("Matches: {}", count_matching_lines("ERR", "ERR a\\nOK b\\nERR c"));
}`,
          output: `running 2 tests
test tests::counts_multiple_matches ... ok
test tests::zero_when_no_match ... ok

test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out`,
          breakdown: [
            {
              bn: "`assert_eq!(got, 2, \"custom context...\")` ফেইল হলে বাম-ডান মানের সাথে তোমার কাস্টম ডায়াগনস্টিক মেসেজও প্রিন্ট করে।",
              en: "Adding a format message to `assert!` / `assert_eq!` makes CI failures immediately actionable.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: `#[should_panic(expected = \"...\")]`, `Result` টেস্ট ও `#[ignore]`",
            en: "Step 2: `#[should_panic(expected = \"...\")]`, `Result` Tests & `#[ignore]`",
          },
          explain: {
            bn: "প্যানিক কন্ট্রাক্ট, `?` অপারেটর ব্যবহারকারী টেস্ট, এবং ধীর টেস্টগুলোকে `#[ignore]` দিয়ে আলাদা করার উপায় দেখো।",
            en: "Combine precise panic assertions, fallible `Result` test functions, and `#[ignore]` for expensive tests.",
          },
          lang: "rust",
          code: `pub struct Percentage(u8);

impl Percentage {
    pub fn new(value: u8) -> Self {
        assert!(value <= 100, "percentage {value} exceeds 100");
        Self(value)
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    #[should_panic(expected = "exceeds 100")]
    fn rejects_over_100() {
        let _ = Percentage::new(150);
    }

    #[test]
    fn result_returning_test_allows_question_mark() -> Result<(), std::num::ParseIntError> {
        let n: u8 = "42".parse()?;
        assert_eq!(Percentage::new(n).0, 42);
        Ok(())
    }

    #[test]
    #[ignore = "slow integration check; run with cargo test -- --ignored"]
    fn slow_benchmark_like_test() {
        assert_eq!(Percentage::new(100).0, 100);
    }
}

fn main() {
    println!("Valid percentage: {}", Percentage::new(75).0);
}`,
          output: `running 3 tests
test tests::slow_benchmark_like_test ... ignored, slow integration check; run with cargo test -- --ignored
test tests::rejects_over_100 - should panic ... ok
test tests::result_returning_test_allows_question_mark ... ok

test result: ok. 2 passed; 0 failed; 1 ignored; 0 measured; 0 filtered out`,
          breakdown: [
            {
              bn: "মনে রাখবে: `Result`-রিটার্নিং টেস্টে `#[should_panic]` ব্যবহার করা যায় না; `Err` যাচাই করতে `assert!(res.is_err())` বা `assert_eq!(res, Err(...))` লেখো।",
              en: "Note that `#[should_panic]` cannot be combined with `Result`-returning tests; assert `Err` values directly instead.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: `///` Doc-Tests এবং `tests/` Integration Test লেআউট",
            en: "Step 3: Executable `///` Doc-Tests & `tests/` Integration Layout",
          },
          explain: {
            bn: "একটি লাইব্রেরি ক্রেটে কীভাবে ডক-টেস্ট লেখা হয় (বয়লারপ্লেট লুকাতে `# ` প্রিফিক্সসহ) এবং `tests/` ফোল্ডার কীভাবে সাজানো হয় তা দেখো।",
            en: "Write runnable `///` doc-tests (using `# ` to hide setup lines in rendered docs) and structure `tests/` with `tests/common/mod.rs`.",
          },
          lang: "rust",
          code: `/// Clamps a retry delay (in milliseconds) to \`[min_ms, max_ms]\`.
///
/// # Examples
/// \`\`\`
/// # // Lines prefixed with '# ' compile & run in doc-tests, hidden in HTML docs!
/// # fn clamp_delay(ms: u64, min: u64, max: u64) -> u64 { ms.clamp(min, max) }
/// assert_eq!(clamp_delay(50, 100, 5000), 100);
/// assert_eq!(clamp_delay(9000, 100, 5000), 5000);
/// \`\`\`
pub fn clamp_delay(ms: u64, min_ms: u64, max_ms: u64) -> u64 {
    ms.clamp(min_ms, max_ms)
}

// Project layout for integration tests:
// tests/
//   common/
//     mod.rs        -> shared test fixtures (NOT run as a standalone test)
//   cli_search.rs   -> \`mod common; use my_pkg::clamp_delay;\`

fn main() {
    println!("Clamped: {}", clamp_delay(9000, 100, 5000));
}`,
          output: `Doc-tests my_pkg
running 1 test
test src/lib.rs - clamp_delay (line 4) ... ok

test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out`,
          breakdown: [
            {
              bn: "ডক-টেস্টে `# ` দিয়ে শুরু হওয়া লাইনগুলো `cargo test` চালায়, কিন্তু `cargo doc`-এ জেনারেটেড HTML পেজে ইউজারের চোখ থেকে লুকিয়ে রাখে!",
              en: "Leading `# ` lines execute inside doc-tests while staying hidden in rendered `cargo doc` HTML.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: `std::env::args`, `eprintln!` ও `ExitCode` দিয়ে ক্লিন CLI শেল",
            en: "Step 4: Clean Testable CLI With `env::args`, `eprintln!` & `ExitCode`",
          },
          explain: {
            bn: "আর্গুমেন্ট ইটারেটর (`impl Iterator<Item = String>`) গ্রহণ করলে শূন্য ক্লোনে CLI পার্সার তৈরি হয় এবং টেস্ট থেকেও সরাসরি চালানো যায়।",
            en: "Accept an iterator in `CliArgs::parse` so both `std::env::args()` and unit-test iterators feed the exact same parser.",
          },
          lang: "rust",
          code: `use std::env;
use std::process::ExitCode;

#[derive(Debug, PartialEq, Eq)]
struct CliArgs {
    pattern: String,
    limit: usize,
}

impl CliArgs {
    fn parse(mut args: impl Iterator<Item = String>) -> Result<Self, String> {
        let _bin = args.next(); // Skip executable path
        let pattern = args.next().ok_or_else(|| String::from("missing <pattern>"))?;
        let limit = match args.next() {
            Some(raw) => raw.parse::<usize>().map_err(|e| format!("bad <limit>: {e}"))?,
            None => 10,
        };
        Ok(Self { pattern, limit })
    }
}

fn run(cli: &CliArgs) -> Result<(), String> {
    if cli.limit == 0 {
        return Err(String::from("limit must be at least 1"));
    }
    println!("Searching '{}' (limit={})", cli.pattern, cli.limit);
    Ok(())
}

fn main() -> ExitCode {
    match CliArgs::parse(env::args()).and_then(|cli| run(&cli)) {
        Ok(()) => ExitCode::SUCCESS,
        Err(err) => {
            eprintln!("cli error: {err}");
            ExitCode::FAILURE
        }
    }
}`,
          output: `cli error: missing <pattern>`,
          breakdown: [
            {
              bn: "`CliArgs::parse([\"app\", \"rust\", \"5\"].into_iter().map(String::from))` লিখে কোনো ফাইল বা প্রসেস ছাড়াই CLI পার্সার ১০০% ইউনিট টেস্ট করা যায়!",
              en: "Passing a mock iterator into `CliArgs::parse(...)` tests every flag and error branch in microseconds.",
            },
            {
              bn: "`ExitCode::FAILURE` রিটার্ন করায় শেল স্ক্রিপ্টে `$?` (অথবা PowerShell-এ `$LASTEXITCODE`) সঠিকভাবে `1` পায়।",
              en: "Returning `ExitCode::FAILURE` sets exit status `1` for CI pipelines while still dropping all stack resources.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "Testing ও CLI-এর ৪টি জরুরি অ্যাট্রিবিউট ও ফ্ল্যাগ",
          en: "4 Essential Rust Testing Attributes & CLI Flags",
        },
        items: [
          {
            symbol: "#[test]",
            context: { bn: "টেস্ট ফাংশন অ্যাট্রিবিউট", en: "Marks a test function" },
            meaning: {
              bn: "ফাংশনটিকে `cargo test` হারনেসে রেজিস্টার করে; প্যানিক করলে বা `Err` রিটার্ন করলে টেস্ট ফেইল হয়।",
              en: "Registers a function with the test harness; passes on normal return or `Ok(())`, fails on panic or `Err`.",
            },
          },
          {
            symbol: "#[should_panic(expected = \"...\")]",
            context: { bn: "প্যানিক ভেরিফিকেশন", en: "Panic contract test" },
            meaning: {
              bn: "নিশ্চিত করে যে কোডটি প্যানিক করেছে এবং প্যানিক মেসেজে নির্দিষ্ট সাবস্ট্রিংটি রয়েছে।",
              en: "Asserts that the test panics AND that the panic payload contains the expected substring.",
            },
          },
          {
            symbol: "-- --nocapture",
            context: { bn: "`cargo test` হারনেস ফ্ল্যাগ", en: "Test binary flag" },
            meaning: {
              bn: "পাস হওয়া টেস্টের `println!` আউটপুটও সরাসরি টার্মিনালে দেখায়।",
              en: "Disables output capturing so `println!` from passing tests prints live.",
            },
          },
          {
            symbol: "-- --test-threads=1",
            context: { bn: "প্যারালালিজম নিয়ন্ত্রণ", en: "Serial test execution" },
            meaning: {
              bn: "শেয়ার্ড ফাইল বা এনভায়রনমেন্ট ভ্যারিয়েবল ব্যবহার করা টেস্টগুলোকে একটার পর একটা সিরিয়ালি চালায়।",
              en: "Runs tests sequentially on a single thread when tests share global state or files.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "cargo test --test cli_tests",
          type: "Cargo CLI command",
          value: "Runs only tests/cli_tests.rs",
          explanation: {
            bn: "পুরো টেস্ট সুইট না চালিয়ে নির্দিষ্ট একটি ইন্টিগ্রেশন টেস্ট ফাইল দ্রুত রান করে।",
            en: "Executes only the single integration test file `tests/cli_tests.rs`.",
          },
        },
        {
          expr: "cargo test --doc",
          type: "Cargo CLI command",
          value: "Runs only /// documentation tests",
          explanation: {
            bn: "ডকুমেন্টেশন আপডেট করার পর কেবল `///` কোড উদাহরণগুলো দ্রুত যাচাই করে।",
            en: "Compiles and runs only `///` doc-tests across your library crate.",
          },
        },
        {
          expr: "assert_eq!(actual, expected)",
          type: "Assertion Macro",
          value: "Requires PartialEq + Debug on operands",
          explanation: {
            bn: "দুটি মান সমান না হলে `left` ও `right` দুটোই সুন্দরভাবে প্রিন্ট করে প্যানিক করে।",
            en: "Panics with a structured diff of `left` and `right` (requires `PartialEq` and `Debug`).",
          },
        },
        {
          expr: "eprintln!(\"warning: {msg}\")",
          type: "Stderr Macro",
          value: "Writes line to standard error (fd 2)",
          explanation: {
            bn: "এরর বা ওয়ার্নিং `stderr`-এ লেখে যাতে `stdout` পাইপলাইন ও JSON আউটপুট দূষিত না হয়।",
            en: "Writes diagnostic text to `stderr` so `stdout` data pipelines stay clean.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "Rust Testing ও CLI লেখায় যে ৩টি ট্র্যাপ সবচেয়ে বেশি সময় নষ্ট করে",
        en: "3 Common Rust Testing & CLI Traps",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: `#[derive(Debug, PartialEq)]` ছাড়া কাস্টম স্ট্রাক্টে `assert_eq!` (`E0369` / `E0277`)",
            en: "Trap 1: Calling `assert_eq!` on a Struct Missing `PartialEq` or `Debug` (`E0369`)",
          },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `struct Point { x: i32, y: i32 }

#[test]
fn points_match() {
    assert_eq!(Point { x: 1, y: 2 }, Point { x: 1, y: 2 });
}`,
          errorOutput: `error[E0369]: binary operation \`==\` cannot be applied to type \`Point\`
 --> src/lib.rs:5:5
  |
5 |     assert_eq!(Point { x: 1, y: 2 }, Point { x: 1, y: 2 });
  |     ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  = note: an implementation of \`PartialEq\` might be missing for \`Point\``,
          correctCode: `#[derive(Debug, PartialEq, Eq)]
struct Point { x: i32, y: i32 }

#[test]
fn points_match() {
    assert_eq!(Point { x: 1, y: 2 }, Point { x: 1, y: 2 });
}`,
          explanation: {
            bn: "`assert_eq!` দুটি মান তুলনা করতে `PartialEq` এবং ফেইল হলে প্রিন্ট করতে `Debug` চায়। ডোমেইন স্ট্রাক্টে `#[derive(Debug, PartialEq)]` যোগ করে দাও।",
            en: "`assert_eq!` requires both `PartialEq` (to compare) and `Debug` (to format failure diffs). Derive both on data structs.",
          },
        },
        {
          title: {
            bn: "Trap 2: প্যারালাল টেস্টে `std::env::set_var` মিউটেট করে ফ্লেকি (Flaky) টেস্ট",
            en: "Trap 2: Mutating Global `env::set_var` Across Parallel Tests (Flaky Race)",
          },
          severity: "crash",
          lang: "rust",
          incorrectCode: `#[test]
fn test_case_insensitive_env() {
    // Runs in parallel with other tests in the SAME process!
    std::env::set_var("IGNORE_CASE", "1");
    assert!(std::env::var("IGNORE_CASE").is_ok());
    std::env::remove_var("IGNORE_CASE"); // Races with sibling tests!
}`,
          errorOutput: `thread 'test_case_sensitive_env' panicked: assertion failed: IGNORE_CASE leaked from parallel test!`,
          correctCode: `// Better: pass configuration explicitly as a parameter instead of reading global env!
fn should_ignore_case(env_val: Option<&str>) -> bool {
    matches!(env_val, Some("1" | "true"))
}

#[test]
fn test_case_flag_isolated() {
    assert!(should_ignore_case(Some("1")));
    assert!(!should_ignore_case(None));
}`,
          explanation: {
            bn: "`cargo test` একই প্রসেসে একাধিক থ্রেডে টেস্ট চালায় — তাই গ্লোবাল এনভায়রনমেন্ট ভ্যারিয়েবল বদলালে ডেটা রেস ও ফ্লেকি টেস্ট হয় (Rust 2024-এ `set_var` তো `unsafe`ও করা হয়েছে!)। সবসময় কনফিগ প্যারামিটার হিসেবে ইনজেক্ট করো।",
            en: "Tests run concurrently inside one process; mutating process-wide env vars causes flaky races (and `set_var` is `unsafe` in Rust 2024). Inject env values as parameters instead.",
          },
        },
        {
          title: {
            bn: "Trap 3: `#[should_panic]`-এ `expected` না দিয়ে ভুল বাগে মিথ্যে পাস (False Positive)",
            en: "Trap 3: Bare `#[should_panic]` Passing on the Wrong Bug",
          },
          severity: "security",
          lang: "rust",
          incorrectCode: `fn divide_percent(total: u32, parts: u32) -> u32 {
    if parts > 100 {
        panic!("parts cannot exceed 100");
    }
    total / parts // Panics with divide-by-zero when parts == 0!
}

#[test]
#[should_panic] // Passes even if it panicked for the WRONG reason!
fn should_reject_over_100() {
    let _ = divide_percent(100, 0); // Bug in test input, yet test PASSED!
}`,
          errorOutput: `test should_reject_over_100 - should panic ... ok  // FALSE POSITIVE!`,
          correctCode: `#[test]
#[should_panic(expected = "parts cannot exceed 100")]
fn should_reject_over_100() {
    let _ = divide_percent(100, 101);
}`,
          explanation: {
            bn: "`expected = \"...\"` না থাকলে যেকোনো অপ্রত্যাশিত প্যানিকেই (যেমন divide-by-zero বা index out of bounds) টেস্ট গ্রিন হয়ে তোমাকে ধোঁকা দেবে!",
            en: "Always attach `expected = \"...\"` to `#[should_panic]` so unrelated panics never disguise themselves as passing tests.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "প্রোডাকশন CLI ও টেস্টিং স্ট্যাক: `clap`, `assert_cmd` ও `cargo-nextest`",
          en: "Production Rust CLI & Testing Ecosystem: `clap`, `assert_cmd` & `cargo-nextest`",
        },
        intro: {
          bn: "`std::env::args` ও `cargo test` ভিত্তি তৈরি করে; বাস্তব প্রোডাকশন CLI ও ব্যাকএন্ড প্রজেক্টে ইকোসিস্টেমের এই টুলগুলো কাজ ১০ গুণ সহজ করে দেয়।",
          en: "Once you master `std::env::args` and `cargo test`, these battle-tested crates take your CLI and test suites to production grade.",
        },
        blocks: [
          {
            title: {
              bn: "১. বাস্তব CLI ফ্ল্যাগ পার্সিংয়ে `clap` (Derive API)",
              en: "1. Declarative CLI Parsing With `clap`",
            },
            body: {
              bn: "হাতে `--flag`, সাবকমান্ড ও `--help` পার্স করার বদলে প্রোডাকশন Rust CLI-তে **`clap`** ক্রেট (`#[derive(Parser)]`) স্ট্যান্ডার্ড — এটি অটোমেটিক `--help`, `--version`, শেল কমপ্লিশন ও টাইপ-সেফ পার্সিং দেয়।",
              en: "For multi-flag CLIs and subcommands, `clap`'s derive API generates typed argument parsing, `--help`, and validation automatically.",
            },
            lang: "rust",
            code: `// Cargo.toml: clap = { version = "4", features = ["derive"] }
// use clap::Parser;
//
// #[derive(Parser, Debug)]
// #[command(version, about = "Fast log searcher")]
// struct Cli {
//     query: String,
//     #[arg(short = 'i', long)]
//     ignore_case: bool,
// }`,
          },
          {
            title: {
              bn: "২. এন্ড-টু-এন্ড বাইনারি টেস্ট (`assert_cmd`) ও `cargo-nextest`",
              en: "2. End-to-End CLI Tests (`assert_cmd`) & Fast Runner (`cargo-nextest`)",
            },
            body: {
              bn: "`tests/` ফোল্ডারে কম্পাইল হওয়া আসল বাইনারির `stdout`, `stderr`, এবং এক্সিট কোড যাচাই করতে `assert_cmd` + `predicates` ব্যবহার করা হয়। আর বড় ওয়ার্কস্পেসে প্রতিটি টেস্ট আলাদা প্রসেসে সুপার-ফাস্ট চালাতে **`cargo nextest run`** দারুণ জনপ্রিয়।",
              en: "Use `assert_cmd` in `tests/` to spawn your compiled binary and assert exact exit codes, `stdout`, and `stderr`. For large workspaces, `cargo-nextest` runs every test in an isolated process up to 3x faster.",
            },
            lang: "rust",
            code: `// In tests/cli_e2e.rs (dev-dependencies: assert_cmd, predicates):
// use assert_cmd::Command;
//
// #[test]
// fn fails_without_arguments() {
//     Command::cargo_bin("my_cli").unwrap()
//         .assert()
//         .failure()
//         .stderr(predicates::str::contains("usage:"));
// }`,
          },
        ],
        checklist: [
          {
            bn: "কোর লজিক `src/lib.rs`-এ রাখো এবং `src/main.rs`-কে পাতলা CLI শেল হিসেবে রাখো।",
            en: "Keep testable core logic in `src/lib.rs` and a minimal CLI shell in `src/main.rs`.",
          },
          {
            bn: "পাবলিক ফাংশনে `///` ডক-টেস্ট লেখো যাতে ডকুমেন্টেশন সবসময় কম্পাইলার-ভেরিফায়েড থাকে।",
            en: "Add `///` doc-tests to public APIs so examples stay verified on every `cargo test`.",
          },
          {
            bn: "CLI এরর সবসময় `eprintln!` (`stderr`)-এ পাঠাও এবং `ExitCode` রিটার্ন করো।",
            en: "Write CLI errors to `stderr` via `eprintln!` and return `ExitCode` instead of `process::exit`.",
          },
          {
            bn: "টেস্টে গ্লোবাল স্টেট বা `env::set_var` মিউটেট না করে ডিপেন্ডেন্সি প্যারামিটার হিসেবে ইনজেক্ট করো।",
            en: "Inject config/dependencies into functions instead of mutating global env vars in parallel tests.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: `word_count` ফাংশন, `///` ডক-টেস্ট ও `#[cfg(test)]` লেখো",
          en: "Mini Challenge: Write `word_count` With a `///` Doc-Test & Unit Tests",
        },
        prompt: {
          bn: "একটি ফাংশন `pub fn word_count(text: &str) -> usize` লেখো যা ফাঁকা জায়গা বাদ দিয়ে শব্দের সংখ্যা রিটার্ন করে। এতে কমপক্ষে ১টি `///` ডক-টেস্ট এবং `#[cfg(test)] mod tests`-এ ৩টি ইউনিট টেস্ট (খালি স্ট্রিং, অতিরিক্ত স্পেস/নিউলাইন, এবং সাধারণ বাক্য) যোগ করো।",
          en: "Write `pub fn word_count(text: &str) -> usize` counting whitespace-delimited words, complete with a `///` doc-test and 3 unit tests inside `#[cfg(test)] mod tests` (empty string, extra whitespace/newlines, and normal sentence).",
        },
        hint: {
          bn: "`text.split_whitespace().count()` এক লাইনেই সব স্পেস, ট্যাব ও নিউলাইন সুন্দরভাবে সামলে নেয়!",
          en: "`text.split_whitespace().count()` handles spaces, tabs, and newlines cleanly in one expression.",
        },
        lang: "rust",
        sampleSolution: `/// Counts whitespace-separated words in \`text\`.
///
/// # Examples
/// \`\`\`
/// # fn word_count(text: &str) -> usize { text.split_whitespace().count() }
/// assert_eq!(word_count("hello rust world"), 3);
/// \`\`\`
pub fn word_count(text: &str) -> usize {
    text.split_whitespace().count()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn empty_string_has_zero_words() {
        assert_eq!(word_count(""), 0);
        assert_eq!(word_count("   \\n\\t  "), 0);
    }

    #[test]
    fn handles_extra_spaces_and_newlines() {
        assert_eq!(word_count("  cargo\\ttest\\n\\nrules  "), 3);
    }

    #[test]
    fn counts_normal_sentence() {
        assert_eq!(word_count("Fearless concurrency in Rust"), 4);
    }
}

fn main() {
    println!("Word count: {}", word_count("Rust testing is built in"));
}`,
      },
      nextBridge: {
        text: {
          bn: "অভিনন্দন! তুমি Rust Tier 1 (Structs, Algebraic Enums, Collections & UTF-8, `Result`/`?`, Workspaces, Testing & CLI) সম্পূর্ণ করে ফেলেছো! এবার Tier 2-এ প্রবেশ করো: Generics ও জিরো-কস্ট Monomorphization দিয়ে কীভাবে কম্পাইল-টাইমে কোড স্পেশালাইজেশন হয় এবং রানটাইম খরচ ছাড়াই রিইউজেবল API তৈরি হয়।",
          en: "Congratulations—you have completed Rust Tier 1! Next, step into Tier 2: learn how generics and zero-cost monomorphization specialize code at compile time to build reusable APIs with zero runtime overhead.",
        },
        nextSlug: "rust-generics-monomorphization",
        nextTitle: {
          bn: "Generics ও Zero-Cost Monomorphization",
          en: "Generics & Zero-Cost Monomorphization",
        },
      },
    },
  },
];
