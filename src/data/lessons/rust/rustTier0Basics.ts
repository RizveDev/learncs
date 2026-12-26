import type { LessonData } from "@/types/content";

export const RUST_TIER0_LESSONS: LessonData[] = [
  // =========================================================================
  // LESSON 40: rust-setup-cargo-hello
  // =========================================================================
  {
    slug: "rust-setup-cargo-hello",
    stageId: 1,
    order: 40,
    codeMode: "rust-only",
    rustCurriculumTier: 0,
    title: {
      bn: "Rust, `rustup` ও Cargo সেটআপ এবং প্রথম প্রোগ্রাম",
      en: "Rust, `rustup` & Cargo Setup and Your First Program",
    },
    shortTitle: {
      bn: "Cargo সেটআপ ও Hello Rust",
      en: "Cargo Setup & Hello Rust",
    },
    summary: {
      bn: "`rustup` টুলচেইন, `cargo new`/`check`/`build`/`run`/`clippy`/`fmt`, `Cargo.toml` বনাম `Cargo.lock` (বাইনারি বনাম লাইব্রেরি নিয়ম), Rust Editions (`2021`/`2024`), `fn main()`, এবং `println!` ম্যাক্রো ও `{:?}` ডিবাগ ফরম্যাটিং।",
      en: "Master `rustup`, the Cargo workflow (`new`, `check`, `build`, `run`, `clippy`, `fmt`), `Cargo.toml` vs `Cargo.lock` (binary vs library rule), Rust editions (`2021`/`2024`), `fn main()`, and `println!` with `{:?}` debug formatting.",
    },
    readMinutes: 11,
    difficulty: "Beginner",
    prerequisites: [],
    whyItMatters: {
      bn: "C বা C++-এ প্রজেক্ট সেটআপ, বিল্ড সিস্টেম, প্যাকেজ ম্যানেজার, লিন্টার আর ফরম্যাটার—প্রতিটির জন্য আলাদা টুল জোড়া লাগাতে হয়। Rust-এ `rustup` ও `cargo` শুরু থেকেই সবকিছু একসাথে দেয়। প্রথম দিনেই `cargo check`, `clippy`, `fmt` এবং `Cargo.lock`-এর সঠিক নিয়ম জানলে তুমি ব্যক্তিগত প্রজেক্ট থেকে প্রোডাকশন ব্যাকএন্ড সার্ভিস—সব জায়গায় নিখুঁতভাবে কাজ করতে পারবে।",
      en: "Unlike ecosystems where build systems, package managers, linters, and formatters are fragmented across third-party tools, Rust ships `rustup` and `cargo` as a unified toolchain. Learning `cargo check`, `clippy`, `fmt`, and the `Cargo.lock` rule on day one gives you the same workflow used in production Rust services.",
    },
    mentalModel: {
      heading: {
        bn: "কারখানা মডেল: `rustup` হলো টুলচেইন ম্যানেজার, `cargo` হলো সম্পূর্ণ ফ্যাক্টরি অর্কেস্ট্রেটর",
        en: "The Factory Model: `rustup` Manages Toolchains, `cargo` Orchestrates Every Build",
      },
      paragraphs: [
        {
          bn: "**`rustup`** তোমার কম্পিউটারে Rust কম্পাইলার (`rustc`), `cargo`, স্ট্যান্ডার্ড লাইব্রেরি, এবং ক্রস-কম্পাইলেশন টার্গেট ইনস্টল ও আপডেট করে। এক কমান্ডেই (`rustup update`) তুমি নতুন ভার্সনে যেতে বা `stable`/`nightly` চ্যানেল বদলাতে পারো।",
          en: "**`rustup`** installs and updates the Rust compiler (`rustc`), `cargo`, standard library docs, and cross-compilation targets. Switching between `stable` and `nightly` or staying current takes a single `rustup update`.",
        },
        {
          bn: "বাস্তব প্রজেক্টে তুমি সরাসরি `rustc main.rs` খুব কমই চালাবে—তার বদলে **`cargo`** ব্যবহার করবে। `Cargo.toml` ফাইলে প্রজেক্টের নাম, ভার্সন, Rust **Edition** (`2021` বা `2024`), এবং ডিপেন্ডেন্সি (crate) তালিকা লেখা থাকে; আর `Cargo.lock` প্রতিটি ডিপেন্ডেন্সির হুবহু ভার্সন পিন করে রাখে।",
          en: "In real projects you rarely invoke `rustc` directly—you drive everything through **`cargo`**. `Cargo.toml` is your human-edited manifest (package metadata, Rust **Edition** such as `2021` or `2024`, and dependencies), while `Cargo.lock` records the exact resolved dependency graph.",
        },
        {
          bn: "Rust-এ স্ক্রিনে প্রিন্ট করার `println!` কোনো সাধারণ ফাংশন নয়—এর নামের শেষে থাকা **`!`** বলে দেয় এটি একটি **ম্যাক্রো (Macro)**। কম্পাইল হওয়ার আগেই ম্যাক্রো ফরম্যাট স্ট্রিংটি পরীক্ষা করে, তাই `{}` প্লেসহোল্ডার আর আর্গুমেন্টের সংখ্যা না মিললে রানটাইমে ক্র্যাশ না হয়ে কম্পাইল টাইমেই এরর ধরা পড়ে!",
          en: "In Rust, `println!` is not a regular function—the trailing **`!`** marks a **macro**. It parses your format string at compile time, catching mismatched `{}` placeholders or non-printable types before your binary ever runs.",
        },
      ],
      analogy: {
        bn: "`Cargo.toml` হলো রেস্তোরাঁর মেনু ও উপকরণের তালিকা (কী কী লাগবে), `Cargo.lock` হলো আজকের রান্নার প্রতিটি প্যাকেটের ব্যাচ নম্বর লেখা রসিদ (যাতে অন্য শেফও হুবহু একই স্বাদ পায়), `cargo check` হলো রান্না না করেই উপকরণ ঠিক আছে কি না যাচাই করা, আর `cargo run` হলো রান্না করে পরিবেশন করা!",
        en: "`Cargo.toml` is the ingredient list (what you want), `Cargo.lock` is the exact batch receipt (so every teammate gets an identical build), `cargo check` inspects every recipe step without turning on the oven, and `cargo run` cooks and serves the binary.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: তুমি একটি নতুন Rust বাইনারি অ্যাপ বানালে এবং `println!(\"{}\", (10, 20));` লিখলে। `cargo run` চালালে কী ঘটবে?",
        en: "Predict first: inside `fn main()`, you write `println!(\"{}\", (10, 20));` and run `cargo run`. What happens?",
      },
      answer: {
        bn: "**কম্পাইল এরর (`E0277`)!** কারণ টিউপল `(10, 20)` সাধারণ ইউজার-ফেসিং `Display` (`{}`) ইমপ্লিমেন্ট করে না। ডেভেলপার ডিবাগ আউটপুটের জন্য `{:?}` ব্যবহার করতে হবে: `println!(\"{:?}\", (10, 20));` → `(10, 20)`।",
        en: "**Compile error (`E0277`)!** Tuples do not implement user-facing `Display` (`{}`). Use Debug formatting `{:?}` instead: `println!(\"{:?}\", (10, 20));` prints `(10, 20)`.",
      },
    },
    visualizerId: "byte-memory",
    visualizerIntro: {
      bn: "Rust কম্পাইল হয়ে সরাসরি নেটিভ মেশিন কোড তৈরি করে—কোনো ভার্চুয়াল মেশিন বা গার্বেজ কালেক্টর নেই। নিচের মেমোরি এক্সপ্লোরারে দেখে নাও কীভাবে কম্পিউটারের RAM-এ বাইট ও ঠিকানা সাজানো থাকে—এরপরের লেসনগুলোতে Rust কীভাবে এই বাইটগুলোর ওপর শূন্য খরচে নিরাপত্তা নিশ্চিত করে তা দেখব।",
      en: "Rust compiles straight to native machine code with no virtual machine or garbage collector. Explore how raw bytes occupy addresses below before seeing how Rust guarantees safety over those bytes at zero runtime cost.",
    },
    codeExample: {
      title: {
        bn: "একটি সম্পূর্ণ প্রথম Cargo বাইনারি (`println!`, Inline Capture ও `{:?}` Debug)",
        en: "Complete First Cargo Binary (`println!`, Inline Capture & `{:?}` Debug)",
      },
      description: {
        bn: "`cargo new hello_rust` দিয়ে প্রজেক্ট বানিয়ে `src/main.rs`-এ নিচের কোডটি রাখো এবং `cargo run` চালাও।",
        en: "Scaffold with `cargo new hello_rust`, place this code in `src/main.rs`, and run it with `cargo run`.",
      },
      c: {
        code: `// Rust-only Tier 0 lesson.
// See the Rust tab for the complete Cargo project example.`,
        note: {
          bn: "এই লেসনটি সম্পূর্ণ Rust ও Cargo-কেন্দ্রিক। Rust ট্যাবটি দেখো।",
          en: "This lesson focuses exclusively on Rust and Cargo.",
        },
        runCmd: "cargo run",
      },
      rust: {
        code: `fn main() {
    let language = "Rust";
    let edition = 2021;
    let toolchain = ("rustup", "cargo", "rustc");

    println!("=== Hello from {language} ===");
    println!("Target Edition: {}", edition);
    println!("Core Tools (Debug): {:?}", toolchain);
    println!("Pretty Debug:\\n{:#?}", toolchain);
}`,
        note: {
          bn: "আধুনিক Rust-এ `{language}` সরাসরি স্ট্রিংয়ের ভেতর থেকেই ভ্যারিয়েবল ধরতে পারে, `{:?}` ডেভেলপার ডিবাগ ফরম্যাট দেয়, আর `{:#?}` সুন্দর ইন্ডেন্টেড প্রিটি-প্রিন্ট করে।",
          en: "Modern Rust supports inline variable capture `{language}`, compact Debug formatting `{:?}`, and indented pretty-debug `{:#?}` directly inside `println!`.",
        },
        runCmd: "cargo new hello_rust && cd hello_rust && cargo run",
      },
      csharp: {
        code: `// Rust-only Tier 0 lesson.
// See the Rust tab for the complete Cargo project example.`,
        note: {
          bn: "এই লেসনটি সম্পূর্ণ Rust ও Cargo-কেন্দ্রিক। Rust-এ `cargo run` হলো `dotnet run`-এর সমতুল্য।",
          en: "This lesson focuses exclusively on Rust and Cargo (`cargo run` mirrors `dotnet run`).",
        },
        runCmd: "cargo run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "`cargo check` হলো দ্রুততম ফিডব্যাক লুপ", en: "`cargo check` Is Your Fastest Feedback Loop" },
        detail: {
          bn: "`cargo check` বাইনারি জেনারেট না করেই টাইপ ও বরো-চেকার চালিয়ে সেকেন্ডের ভগ্নাংশে কম্পাইল এরর জানিয়ে দেয়।",
          en: "`cargo check` runs type checking and borrow checking without emitting machine code, giving instant feedback while editing.",
        },
      },
      {
        title: { bn: "`Cargo.lock`: বাইনারিতে কমিট করো, লাইব্রেরিতে নয়", en: "`Cargo.lock`: Commit for Binaries, Omit for Libraries" },
        detail: {
          bn: "অ্যাপ্লিকেশন/বাইনারি প্রজেক্টে reproducible build-এর জন্য `Cargo.lock` Git-এ রাখো; কিন্তু পুনর্ব্যবহারযোগ্য লাইব্রেরি ক্রেটে এটি `.gitignore`-এ রাখাই Cargo-র স্ট্যান্ডার্ড নিয়ম।",
          en: "Check `Cargo.lock` into Git for executable applications to lock exact builds, but leave it uncommitted in library crates so downstream consumers resolve compatible versions.",
        },
      },
      {
        title: { bn: "`!` মানে ম্যাক্রো, `{:?}` মানে Debug", en: "`!` Marks a Macro, `{:?}` Formats Debug" },
        detail: {
          bn: "`println!` কম্পাইল টাইমে ফরম্যাট স্ট্রিং যাচাই করে; সাধারণ ইউজার টেক্সটের জন্য `{}` (`Display`) এবং টিউপল/অ্যারে/স্ট্রাক্ট ইন্সপেক্ট করতে `{:?}` (`Debug`) ব্যবহার করো।",
          en: "`println!` validates format arguments at compile time; use `{}` for `Display` and `{:?}` / `{:#?}` for `Debug` inspection.",
        },
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "rs-t0-l1-q1",
        question: {
          bn: "কোড ঠিকমতো কম্পাইল হচ্ছে কি না দ্রুত যাচাই করতে (কিন্তু এক্সিকিউটেবল বাইনারি না বানিয়ে) কোন Cargo কমান্ড সবচেয়ে দ্রুত?",
          en: "Which Cargo command verifies that your Rust project compiles without spending time generating an executable binary?",
        },
        options: [
          { bn: "`cargo build --release`", en: "`cargo build --release`" },
          { bn: "`cargo check`", en: "`cargo check`" },
          { bn: "`cargo run --quiet`", en: "`cargo run --quiet`" },
          { bn: "`rustup update`", en: "`rustup update`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`cargo check` কোডজেনারেশন ও লিংকিং বাদ দিয়ে শুধু ফ্রন্টএন্ড টাইপ-চেক ও বরো-চেক চালায়, তাই `cargo build`-এর চেয়ে অনেক দ্রুত।",
          en: "`cargo check` skips code generation and linking while still running full type checking and borrow checking, making it much faster than `cargo build`.",
        },
      },
      {
        id: "rs-t0-l1-q2",
        question: {
          bn: "অফিশিয়াল Cargo গাইড ও *Zero To Production In Rust* অনুযায়ী `Cargo.lock` ফাইলটি Git-এ কমিট করার সঠিক নিয়ম কী?",
          en: "According to the Cargo Book and *Zero To Production In Rust*, what is the rule for committing `Cargo.lock` to Git?",
        },
        options: [
          { bn: "কখনোই `Cargo.lock` Git-এ কমিট করা যাবে না", en: "Never commit `Cargo.lock` to Git under any circumstance" },
          { bn: "শুধু `Cargo.lock` কমিট করতে হবে, `Cargo.toml` বাদ দিতে হবে", en: "Commit only `Cargo.lock` and ignore `Cargo.toml`" },
          { bn: "বাইনারি/অ্যাপ্লিকেশন প্রজেক্টে কমিট করতে হবে, আর লাইব্রেরি ক্রেটে সাধারণত কমিট করা হয় না", en: "Commit `Cargo.lock` for binary applications, and omit it for pure library crates" },
          { bn: "`Cargo.lock` শুধু Windows-এ লাগে, Linux-এ লাগে না", en: "`Cargo.lock` is only needed on Windows, not Linux" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "বাইনারি অ্যাপে `Cargo.lock` কমিট করলে টিম ও CI সার্ভার হুবহু একই ডিপেন্ডেন্সি ভার্সন বিল্ড করে; লাইব্রেরিতে না রাখলে ব্যবহারকারীর অ্যাপ নিজস্ব `Cargo.lock` তৈরি করতে পারে।",
          en: "Binaries commit `Cargo.lock` for deterministic, reproducible builds across teammates and CI, while libraries omit it so downstream binaries resolve compatible versions.",
        },
      },
      {
        id: "rs-t0-l1-q3",
        question: {
          bn: "Rust-এ `println!`-এর নামের শেষে বিস্ময়বোধক চিহ্ন (`!`) কী নির্দেশ করে?",
          en: "What does the trailing exclamation mark (`!`) in `println!` signify in Rust?",
        },
        options: [
          { bn: "এটি একটি ফাংশন যা এরর হলে প্রোগ্রাম ক্র্যাশ করায়", en: "It is a function that panics on every warning" },
          { bn: "এটি সাধারণ ফাংশন নয়, বরং একটি কম্পাইল-টাইম ম্যাক্রো (Macro)", en: "It is a compile-time macro rather than a regular function" },
          { bn: "এটি `unsafe` মেমোরি অ্যাক্সেস করে", en: "It performs `unsafe` memory access" },
          { bn: "এটি একটি অ্যাসিঙ্ক্রোনাস ফাংশন", en: "It is an asynchronous function" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`!` Rust-এ ম্যাক্রো ইনভোকেশন বোঝায়। ম্যাক্রো কম্পাইল টাইমে এক্সপ্যান্ড হয়ে কোড তৈরি করে, তাই ভ্যারিয়েবল সংখ্যক আর্গুমেন্ট ও ফরম্যাট স্ট্রিং আগেই চেক করতে পারে।",
          en: "A trailing `!` denotes a macro invocation. Macros expand during compilation, enabling variadic arguments and compile-time format string checking.",
        },
      },
      {
        id: "rs-t0-l1-q4",
        question: {
          bn: "`Cargo.toml`-এ `edition = \"2021\"` বা `edition = \"2024\"` ব্যবহার করলে কি পুরোনো `2018` এডিশনের ক্রেট ব্যবহার করা বন্ধ হয়ে যায়?",
          en: "If your `Cargo.toml` sets `edition = \"2021\"` or `\"2024\"`, does that prevent you from depending on crates written in the `2018` edition?",
        },
        options: [
          { bn: "হ্যাঁ, সব ডিপেন্ডেন্সি অবশ্যই একই এডিশনের হতে হবে", en: "Yes, every crate in the dependency tree must share the same edition" },
          { bn: "না, Rust Editions সম্পূর্ণ ইন্টারঅপারেবল—এক প্রজেক্টে ভিন্ন এডিশনের ক্রেট নির্বিঘ্নে একসাথে কম্পাইল হয়", en: "No, Rust editions are fully interoperable—crates from different editions compile and link together seamlessly" },
          { bn: "শুধু `cargo fmt` চালালে কাজ করে", en: "Only if you run `cargo fmt` first" },
          { bn: "এডিশন শুধু কমেন্টের রঙ বদলায়", en: "Editions only affect syntax highlighting" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Rust-এর এডিশনগুলো opt-in; কম্পাইলার প্রতিটি ক্রেটকে তার নিজের এডিশনের নিয়মে পার্স করে একই অভ্যন্তরীণ রিপ্রেজেন্টেশনে নিয়ে আসে, ফলে ইকোসিস্টেম কখনো ভাঙে না।",
          en: "Rust editions are strictly opt-in per crate. `rustc` compiles each crate according to its declared edition and links them seamlessly without splitting the ecosystem.",
        },
      },
      {
        id: "rs-t0-l1-q5",
        question: {
          bn: "Rust কোডে সাধারণ ভুল ধরতে এবং আরও ইডিওম্যাটিক (idiomatic) Rust লেখার পরামর্শ পেতে কোন অফিশিয়াল কমান্ড চালাবে?",
          en: "Which official Cargo subcommand acts as a linter that catches common mistakes and suggests more idiomatic Rust?",
        },
        options: [
          { bn: "`cargo fmt`", en: "`cargo fmt`" },
          { bn: "`cargo clippy`", en: "`cargo clippy`" },
          { bn: "`cargo new --lib`", en: "`cargo new --lib`" },
          { bn: "`cargo doc`", en: "`cargo doc`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`cargo clippy` হলো Rust-এর অফিশিয়াল লিন্টার যা শতাধিক পারফরম্যান্স, স্টাইল ও বাগ-প্রতিরোধী লিন্ট চালায়; আর `cargo fmt` কোডের ইন্ডেন্টেশন ও ফরম্যাটিং ঠিক করে।",
          en: "`cargo clippy` runs hundreds of lints for correctness, performance, and idiomatic style, whereas `cargo fmt` enforces canonical code formatting.",
        },
      },
    ],
    furtherReading: [
      {
        title: "The Rust Programming Language — Ch. 1: Getting Started",
        author: "Steve Klabnik & Carol Nichols",
        section: { bn: "অধ্যায় ১: `rustup`, Hello World এবং Hello Cargo", en: "Ch. 1: Installation, Hello World, and Hello Cargo" },
        isFree: true,
        url: "https://doc.rust-lang.org/book/ch01-00-getting-started.html",
      },
      {
        title: "The Cargo Book — Cargo.toml vs Cargo.lock",
        author: "The Rust Project",
        section: { bn: "বাইনারি বনাম লাইব্রেরি ক্রেটে `Cargo.lock` রাখার অফিশিয়াল নিয়ম", en: "Official rule for committing `Cargo.lock` in binaries vs libraries" },
        isFree: true,
        url: "https://doc.rust-lang.org/cargo/guide/cargo-toml-vs-cargo-lock.html",
      },
      {
        title: "The Rust Edition Guide",
        author: "The Rust Project",
        section: { bn: "Rust Editions (`2018`, `2021`, `2024`) কীভাবে কাজ করে", en: "How opt-in Rust editions evolve the language without ecosystem splits" },
        isFree: true,
        url: "https://doc.rust-lang.org/edition-guide/",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "প্রথম Rust কোডের আগে ৫টি মূল শব্দ",
          en: "Five Core Terms Before Your First Line of Rust",
        },
        intro: {
          bn: "Rust-এর টার্মিনাল আউটপুট ও ডকুমেন্টেশনে এই ৫টি শব্দ প্রতিদিন সামনে আসবে—শুরুতেই এদের কাজ পরিষ্কার করে নাও।",
          en: "You will encounter these five terms every day in Rust docs and compiler output—lock them in up front.",
        },
        terms: [
          {
            term: "rustup",
            meaning: {
              bn: "অফিশিয়াল Rust টুলচেইন ম্যানেজার—এটি `rustc`, `cargo`, `clippy`, ও `rustfmt` ইনস্টল এবং আপডেট করে।",
              en: "The official Rust toolchain installer and version manager for `rustc`, `cargo`, `clippy`, and `rustfmt`.",
            },
          },
          {
            term: "Cargo",
            meaning: {
              bn: "Rust-এর বিল্ড সিস্টেম ও প্যাকেজ ম্যানেজার। প্রজেক্ট তৈরি, ডিপেন্ডেন্সি ডাউনলোড, টেস্ট এবং বিল্ড—সবই `cargo` দিয়ে হয়।",
              en: "Rust's unified build system and package manager handling scaffolding, dependency resolution, building, and testing.",
            },
          },
          {
            term: "Crate",
            meaning: {
              bn: "Rust-এ কম্পাইলেশনের একক বা প্যাকেজ (বাইনারি অ্যাপ বা পুনর্ব্যবহারযোগ্য লাইব্রেরি)। `crates.io` হলো এর কেন্দ্রীয় রেজিস্ট্রি।",
              en: "Rust's compilation unit and package format—either an executable binary crate or a reusable library crate published on `crates.io`.",
            },
          },
          {
            term: "Rust Edition",
            meaning: {
              bn: "প্রতি ৩ বছর পর আসা opt-in ল্যাঙ্গুয়েজ এডিশন (`2018`, `2021`, `2024`), যা পুরোনো কোড না ভেঙে নতুন কিওয়ার্ড ও এরগোনমিক্স যোগ করে।",
              en: "An opt-in language epoch (`2018`, `2021`, `2024`) introducing ergonomic improvements while remaining 100% link-compatible across editions.",
            },
          },
          {
            term: "Macro (!)",
            meaning: {
              bn: "কম্পাইল টাইমে কোড জেনারেট করে এমন মেটাপ্রোগ্রামিং টুল। যেমন `println!` ফরম্যাট স্ট্রিং আগেই যাচাই করে নেয়।",
              en: "A compile-time code generator invoked with `!` (such as `println!`) that validates arguments before compilation finishes.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "প্রথম চেষ্টা: `println`-এ `!` ভুলে যাওয়া এবং টিউপল প্রিন্টে `{}` ব্যবহার",
          en: "First Attempt: Forgetting `!` on `println` and Using `{}` on a Tuple",
        },
        intro: {
          bn: "অন্য ভাষা (C/Python/JS) থেকে এসে নতুনরা প্রায়ই `println` কে সাধারণ ফাংশন ভেবে `!` বাদ দেয়। দেখো `rustc` কতটা স্পষ্টভাবে গাইড করে!",
          en: "Developers coming from C, Python, or JavaScript often omit `!` on `println`. Notice how helpfully `rustc` diagnoses the exact fix.",
        },
        lang: "rust",
        code: `fn main() {
    println("Hello, Rust!");
}`,
        output: `error[E0423]: expected function, found macro \`println\`
 --> src/main.rs:2:5
  |
2 |     println("Hello, Rust!");
  |     ^^^^^^^ not a function
  |
help: use \`!\` to invoke the macro
  |
2 |     println!("Hello, Rust!");
  |            +`,
        whyItFailed: [
          {
            bn: "`println` কোনো সাধারণ ফাংশন নয়—এটি একটি ম্যাক্রো, তাই ইনভোক করতে নামের শেষে `!` দিতেই হবে।",
            en: "`println` is a macro, not a function, so calling it requires the `!` suffix.",
          },
          {
            bn: "লক্ষ্য করো `rustc` শুধু `E0423` এরর কোডই দেয়নি, বরং হুবহু `help: use '!' to invoke the macro` বলে সমাধানও দেখিয়ে দিয়েছে!",
            en: "Notice that `rustc` emits both the error code `E0423` and an actionable `help:` suggestion showing the exact `+` character to add.",
          },
          {
            bn: "Rust-এ কম্পাইলার এররকে শত্রু নয়, বরং তোমার সেরা পেয়ার-প্রোগ্রামার হিসেবে পড়ার অভ্যাস গড়ে তোলো।",
            en: "Treat `rustc` diagnostics as your pair programmer—reading the `help:` and `note:` lines solves most beginner errors in seconds.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: `rustup` যাচাই ও `cargo new` দিয়ে প্রথম প্রজেক্ট",
            en: "Step 1: Verify `rustup` and Scaffold Your First Project with `cargo new`",
          },
          explain: {
            bn: "টার্মিনালে `rustc --version` ও `cargo --version` চেক করে `cargo new hello_cargo` চালাও। Cargo স্বয়ংক্রিয়ভাবে `Cargo.toml`, `src/main.rs`, এবং `.gitignore` তৈরি করে দেয়।",
            en: "Verify your installation, scaffold a new binary crate with `cargo new hello_cargo`, and execute it via `cargo run`.",
          },
          lang: "rust",
          code: `// Run in terminal:
// rustup --version
// cargo new hello_cargo
// cd hello_cargo
// cargo run

fn main() {
    println!("Hello, Cargo!");
}`,
          output: `Hello, Cargo!`,
          breakdown: [
            {
              bn: "`fn main()` হলো প্রতিটি Rust বাইনারির বাধ্যতামূলক এন্ট্রি পয়েন্ট—কোনো প্যারামিটার নেয় না এবং সবার আগে চলে।",
              en: "`fn main()` is the mandatory entry point of every Rust binary executable; it takes no parameters and runs first.",
            },
            {
              bn: "`cargo run` প্রথমে প্রয়োজন হলে `target/debug/hello_cargo` বাইনারি কম্পাইল করে এবং সাথে সাথেই চালিয়ে দেয়।",
              en: "`cargo run` compiles `target/debug/hello_cargo` if source files changed and immediately executes the binary.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: `Cargo.toml` বনাম `Cargo.lock` এবং Rust Editions",
            en: "Step 2: Understand `Cargo.toml` vs `Cargo.lock` and Rust Editions",
          },
          explain: {
            bn: "প্রজেক্টের রুটে থাকা `Cargo.toml` হলো তোমার কনফিগারেশন ম্যানিফেস্ট। প্রথম বিল্ডের পর Cargo নিজেই `Cargo.lock` তৈরি করে সব ডিপেন্ডেন্সির সঠিক ভার্সন লক করে।",
            en: "`Cargo.toml` lives at the project root as your declarative manifest. On first build, Cargo generates `Cargo.lock` to pin exact dependency versions.",
          },
          lang: "rust",
          code: `/* Example Cargo.toml:
[package]
name = "hello_cargo"
version = "0.1.0"
edition = "2021" # or "2024" on Rust 1.85+

[dependencies]
*/

fn main() {
    println!("Manifest: Cargo.toml | Lockfile: Cargo.lock");
}`,
          output: `Manifest: Cargo.toml | Lockfile: Cargo.lock`,
          breakdown: [
            {
              bn: "`edition = \"2021\"` বা `\"2024\"` কম্পাইলারকে বলে কোন Rust এডিশনের সিনট্যাক্স ব্যবহার করবে, তবে ভিন্ন এডিশনের ক্রেটের সাথে নির্বিঘ্নে লিংক হয়।",
              en: "`edition = \"2021\"` (or `\"2024\"`) selects the language edition for this crate while staying 100% compatible with crates on other editions.",
            },
            {
              bn: "গোল্ডেন রুল: বাইনারি/সার্ভিস অ্যাপে `Cargo.lock` Git-এ কমিট করো; কিন্তু পুনর্ব্যবহারযোগ্য লাইব্রেরি (`cargo new --lib`) বানালে `Cargo.lock` কমিট কোরো না।",
              en: "Golden rule: commit `Cargo.lock` for binary apps/services for reproducible builds; do not commit it for pure library crates.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: `println!` ফরম্যাটিং—Display `{}`, Debug `{:?}` ও Pretty `{:#?}`",
            en: "Step 3: Master `println!` Formatting—Display `{}`, Debug `{:?}`, and Pretty `{:#?}`",
          },
          explain: {
            bn: "`println!` একইসাথে পজিশনাল আর্গুমেন্ট (`{0}`), ইনলাইন ভ্যারিয়েবল ক্যাপচার (`{port}`), এবং স্ট্রাকচার্ড ডেটা দেখার জন্য `{:?}` / `{:#?}` সাপোর্ট করে।",
            en: "`println!` supports inline captured variables (`{port}`), positional slots (`{0}`), and developer-friendly Debug output (`{:?}` / `{:#?}`).",
          },
          lang: "rust",
          code: `fn main() {
    let service = "billing-api";
    let port = 8080;
    let endpoints = ["/health", "/metrics"];

    println!("Service {service} listening on port {port}");
    println!("Compact debug: {:?}", endpoints);
    println!("Pretty debug:\\n{:#?}", endpoints);
}`,
          output: `Service billing-api listening on port 8080
Compact debug: ["/health", "/metrics"]
Pretty debug:
[
    "/health",
    "/metrics",
]`,
          breakdown: [
            {
              bn: "`{}` `std::fmt::Display` ট্রেইট ব্যবহার করে—সংখ্যা ও স্ট্রিংয়ের মতো মানুষের পড়ার উপযোগী টাইপের জন্য।",
              en: "`{}` invokes `std::fmt::Display`, intended for clean end-user output on types like numbers and strings.",
            },
            {
              bn: "`{:?}` `std::fmt::Debug` ট্রেইট ব্যবহার করে—অ্যারে, টিউপল ও কাস্টম স্ট্রাক্ট ডিবাগ করার সময় এটিই সবচেয়ে কাজের।",
              en: "`{:?}` invokes `std::fmt::Debug`, letting you inspect arrays, tuples, and structs (`{:#?}` adds multi-line indentation).",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: প্রো ডেভেলপার লুপ—`check`, `clippy`, `fmt` ও `--release`",
            en: "Step 4: The Pro Dev Loop—`check`, `clippy`, `fmt`, and `--release`",
          },
          explain: {
            bn: "*Zero To Production In Rust* বইয়ে শুরুতেই শেখানো হয়: প্রতিবার কোড লেখার পর `cargo check`, `cargo clippy`, ও `cargo fmt` চালানো—আর প্রোডাকশন বেঞ্চমার্ক বা ডিপ্লয়ের আগে `cargo build --release`।",
            en: "*Zero To Production In Rust* establishes a disciplined inner dev loop right in Ch. 1: iterate with `cargo check`, lint with `cargo clippy`, format with `cargo fmt`, and ship with `--release`.",
          },
          lang: "rust",
          code: `// Everyday Cargo workflow:
// cargo check           -> fast type & borrow check (no binary)
// cargo clippy          -> idiomatic Rust linter
// cargo fmt             -> canonical rustfmt formatting
// cargo build --release -> optimized native binary in target/release/

fn main() {
    let mode = if cfg!(debug_assertions) { "debug" } else { "release" };
    println!("Running in {mode} profile");
}`,
          output: `Running in debug profile`,
          breakdown: [
            {
              bn: "`cargo build` ডিফল্টভাবে `target/debug/`-এ দ্রুত কম্পাইল হওয়া আন-অপ্টিমাইজড বাইনারি বানায়, আর `--release` পূর্ণ LLVM অপ্টিমাইজেশনসহ `target/release/`-এ দ্রুততম বাইনারি বানায়।",
              en: "`cargo build` creates a fast-to-compile unoptimized binary in `target/debug/`, while `--release` runs full LLVM optimizations into `target/release/`.",
            },
            {
              bn: "কখনোই `debug` বিল্ড দিয়ে Rust-এর স্পিড বেঞ্চমার্ক কোরো না—`--release` বাইনারি ১০x থেকে ১০০x পর্যন্ত দ্রুত হতে পারে!",
              en: "Never benchmark a `debug` build—`--release` binaries are routinely 10x to 100x faster.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "সতর্কতা: Rust-এর `!`, `{}`, `{:?}` ও `::` প্রতীকগুলো চিনে নাও!",
          en: "Watch Out: Key Rust Punctuation (`!`, `{}`, `{:?}`, `::`)",
        },
        items: [
          {
            symbol: "println!(...)",
            context: { bn: "ম্যাক্রো ইনভোকেশন (`!`)", en: "Macro invocation (`!`)" },
            meaning: {
              bn: "`!` মানে এটি কম্পাইল-টাইম ম্যাক্রো, সাধারণ ফাংশন নয়। বাদ দিলে `E0423` এরর হবে।",
              en: "Marks a compile-time macro rather than a regular function; omitting `!` causes `E0423`.",
            },
          },
          {
            symbol: "{}",
            context: { bn: "Display প্লেসহোল্ডার", en: "Display placeholder" },
            meaning: {
              bn: "ইউজারের পড়ার উপযোগী ফরম্যাটে মান প্রিন্ট করে (`Display` ট্রেইট প্রয়োজন)।",
              en: "Formats a value using the `Display` trait for human-readable output.",
            },
          },
          {
            symbol: "{:?} / {:#?}",
            context: { bn: "Debug / Pretty Debug", en: "Debug / Pretty Debug" },
            meaning: {
              bn: "ডেভেলপার ডিবাগ আউটপুট (`Debug` ট্রেইট)। টিউপল, অ্যারে, ভেক্টর ও স্ট্রাক্ট প্রিন্ট করতে লাগে।",
              en: "Formats values using `Debug` (compact or multi-line pretty-printed) for tuples, arrays, and structs.",
            },
          },
          {
            symbol: "::",
            context: { bn: "পাথ সেপারেটর (`std::env`)", en: "Path separator (`std::env`)" },
            meaning: {
              bn: "মডিউল বা টাইপের ভেতরের আইটেম অ্যাক্সেস করতে ডট (`.`) নয়, ডাবল কোলন (`::`) ব্যবহৃত হয়।",
              en: "Navigates modules and associated items (like `String::from`), distinct from `.` for instance methods.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "fn main()",
          type: "entry point -> ()",
          value: "program root",
          explanation: {
            bn: "বাইনারি ক্রেটের সূচনা ফাংশন। রিটার্ন টাইপ না লিখলে এটি স্বয়ংক্রিয়ভাবে ইউনিট টাইপ `()` রিটার্ন করে।",
            en: "The binary crate entry point; omitting a return type implicitly returns the unit type `()`.",
          },
        },
        {
          expr: "println!(\"x = {x}\")",
          type: "macro -> ()",
          value: "prints line to stdout",
          explanation: {
            bn: "লোকাল ভ্যারিয়েবল `x` সরাসরি ফরম্যাট স্ট্রিংয়ের ভেতরে ক্যাপচার করে এবং শেষে newline যোগ করে।",
            en: "Captures local variable `x` inline and writes a newline-terminated line to standard output.",
          },
        },
        {
          expr: "dbg!(2 + 3)",
          type: "macro -> i32",
          value: "5 (logs to stderr)",
          explanation: {
            bn: "ফাইল, লাইন নম্বর, এক্সপ্রেশন ও মান `stderr`-এ প্রিন্ট করে এবং মানটিও ফেরত দেয়—দ্রুত ডিবাগিংয়ের সেরা টুল!",
            en: "Prints file, line number, expression, and value to `stderr` while returning ownership of the value.",
          },
        },
        {
          expr: "cargo check",
          type: "CLI command",
          value: "type + borrow check only",
          explanation: {
            bn: "মেশিন কোড জেনারেট না করেই পুরো প্রজেক্টের সিনট্যাক্স, টাইপ এবং বরো রুল যাচাই করে।",
            en: "Runs the compiler front-end and borrow checker without emitting a binary for fast iteration.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "একটি Cargo প্রজেক্ট সোর্স কোড থেকে নেটিভ বাইনারি হওয়ার যাত্রা",
        en: "How a Cargo Project Travels From Source to Native Binary",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: `println`-এর শেষে `!` ভুলে যাওয়া → `E0423`",
            en: "Trap 1: Omitting `!` on `println` → `E0423`",
          },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `fn main() {
    println("Hello Rust");
}`,
          errorOutput: `error[E0423]: expected function, found macro \`println\`
 --> src/main.rs:2:5
  |
2 |     println("Hello Rust");
  |     ^^^^^^^ not a function`,
          correctCode: `fn main() {
    println!("Hello Rust");
}`,
          explanation: {
            bn: "Rust-এ সব ফরম্যাটিং ম্যাক্রো (`print!`, `println!`, `eprintln!`, `format!`) অবশ্যই `!` দিয়ে ডাকতে হয়।",
            en: "All formatting macros (`print!`, `println!`, `eprintln!`, `format!`) require a trailing `!`.",
          },
        },
        {
          title: {
            bn: "Trap 2: টিউপল বা অ্যারে `{}` দিয়ে প্রিন্ট করার চেষ্টা → `E0277`",
            en: "Trap 2: Printing a Tuple or Array With `{}` → `E0277`",
          },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `fn main() {
    let nums = [1, 2, 3];
    println!("{}", nums);
}`,
          errorOutput: `error[E0277]: \`[{integer}; 3]\` doesn't implement \`std::fmt::Display\`
 --> src/main.rs:3:20
  |
3 |     println!("{}", nums);
  |                    ^^^^ \`[{integer}; 3]\` cannot be formatted with the default formatter`,
          correctCode: `fn main() {
    let nums = [1, 2, 3];
    println!("{:?}", nums);
}`,
          explanation: {
            bn: "কম্পাউন্ড টাইপের (`[i32; 3]`, `(i32, &str)`) কোনো একক ইউজার ফরম্যাট নেই, তাই কম্পাইলার তোমাকে `{:?}` (`Debug`) ব্যবহার করতে বলে।",
            en: "Compound types like arrays and tuples do not implement `Display`; switch to `{:?}` or `{:#?}` to format them with `Debug`.",
          },
        },
        {
          title: {
            bn: "Trap 3: `fn Main()` বড় হাতের অক্ষরে লেখা → `E0601`",
            en: "Trap 3: Capitalizing `fn Main()` → `E0601`",
          },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `fn Main() {
    println!("Will not compile!");
}`,
          errorOutput: `error[E0601]: \`main\` function not found in crate \`hello_rust\`
 --> src/main.rs:3:2
  |
3 | }
  |  ^ consider adding a \`main\` function to \`src/main.rs\``,
          correctCode: `fn main() {
    println!("Entry point found!");
}`,
          explanation: {
            bn: "C#-এর `Main`-এর মতো নয়—Rust-এ এন্ট্রি পয়েন্ট অবশ্যই ছোট হাতের `fn main()` হতে হবে এবং ফাংশনের নাম সবসময় `snake_case`-এ লেখা হয়।",
            en: "Unlike C#'s PascalCase `Main`, Rust requires lowercase `fn main()` and uses `snake_case` for function names.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "প্রোডাকশন ইনসাইট (*Zero To Production In Rust*): CI, `target/`, এবং `clippy` ক্যাটেগরি",
          en: "Production Insight (*Zero To Production In Rust*): CI Hygiene, `target/`, and Strict Clippy",
        },
        intro: {
          bn: "প্রথম প্রজেক্ট থেকেই ইন্ডাস্ট্রি-স্ট্যান্ডার্ড Cargo হাইজিন মেনে চললে বড় সার্ভিস বানানোর সময় কোনো টেকনিক্যাল ডেট জমে না।",
          en: "Adopting production Cargo hygiene from day one keeps compile times fast and CI pipelines rock-solid as your codebase grows.",
        },
        blocks: [
          {
            title: {
              bn: "১. `target/` ফোল্ডার কখনোই Git-এ তুলবে না",
              en: "1. Keep `target/` Out of Git Always",
            },
            body: {
              bn: "Cargo সব কম্পাইল করা আর্টিফ্যাক্ট, ইনক্রিমেন্টাল ক্যাশ এবং ডিপেন্ডেন্সি `target/` ফোল্ডারে রাখে, যা সহজেই শত শত মেগাবাইট হতে পারে। `cargo new` নিজেই `.gitignore`-এ `/target` যোগ করে দেয়।",
              en: "Cargo writes compiled crates, incremental caches, and executables into `target/`, which easily grows to hundreds of megabytes. `cargo new` automatically adds `/target` to `.gitignore`.",
            },
          },
          {
            title: {
              bn: "২. CI পাইপলাইনে ৪টি গোল্ডেন গেট",
              en: "2. Four Golden CI Gates From Zero To Production",
            },
            body: {
              bn: "প্রোডাকশন Rust রিপোজিটরিতে প্রতিটি Pull Request-এ ফরম্যাটিং (`--check`), জিরো-ওয়ার্নিং Clippy (`-D warnings`), টেস্ট এবং অডিট চালানো হয় যাতে বাগ ও স্টাইল অমিল মার্জ হওয়ার আগেই ধরা পড়ে।",
              en: "Production Rust teams gate every PR on formatting, zero-warning Clippy, tests, and compilation checks so bugs never reach `main`.",
            },
            lang: "rust",
            code: `// Recommended CI commands (Zero To Production In Rust Ch. 1):
// cargo fmt -- --check
// cargo clippy -- -D warnings
// cargo test
// cargo build --release`,
          },
        ],
        checklist: [
          {
            bn: "নতুন প্রজেক্টে `cargo new` ব্যবহার করো এবং বাইনারি অ্যাপ হলে `Cargo.lock` Git-এ কমিট করো।",
            en: "Scaffold with `cargo new` and commit `Cargo.lock` for binary apps (omit it for pure library crates).",
          },
          {
            bn: "কোড এডিট করার সময় দ্রুত এরর ধরতে বারবার `cargo check` চালাও।",
            en: "Iterate rapidly with `cargo check` before running full builds.",
          },
          {
            bn: "প্রতিটি কমিটের আগে `cargo fmt` এবং `cargo clippy` চালিয়ে কোড পরিষ্কার রাখো।",
            en: "Run `cargo fmt` and `cargo clippy` before every commit.",
          },
          {
            bn: "পারফরম্যান্স মাপতে বা ডিপ্লয় করতে সবসময় `cargo build --release` ব্যবহার করো।",
            en: "Always use `cargo build --release` for benchmarks and production deployments.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: Cargo CLI সার্ভিস ব্যানার ও ডিবাগ রিপোর্ট",
          en: "Mini Challenge: Cargo CLI Service Banner & Debug Report",
        },
        prompt: {
          bn: "`cargo new sys_banner` দিয়ে একটি প্রজেক্ট বানাও। ভেতরে তোমার নাম, Rust এডিশন (`2021`), এবং ৩টি টুলের একটি টিউপল (`(\"rustup\", \"cargo\", \"clippy\")`) তৈরি করে `println!` দিয়ে ইনলাইন ক্যাপচার `{var}` এবং `{:#?}` প্রিটি-ডিবাগ আউটপুট দেখাও। শেষে `cargo fmt` ও `cargo clippy` চালিয়ে জিরো ওয়ার্নিং নিশ্চিত করো।",
          en: "Create `sys_banner` with `cargo new`, define variables for your handle, Rust edition (`2021`), and a 3-element tuple of tools, then print them using inline `{var}` capture and `{:#?}` pretty-debug formatting. Finish by running `cargo fmt` and `cargo clippy`.",
        },
        hint: {
          bn: "টিউপল প্রিন্ট করতে `{}` এর বদলে `{:?}` অথবা `{:#?}` ব্যবহার করো; আর সাধারণ স্ট্রিং ও সংখ্যার জন্য সরাসরি `{name}` লেখা যায়।",
          en: "Use `{:?}` or `{:#?}` for the tuple, and `{name}` directly inside the format string for strings and integers.",
        },
        lang: "rust",
        sampleSolution: `fn main() {
    let developer = "Rafi";
    let edition = 2021;
    let tools = ("rustup", "cargo", "clippy");

    println!("+--------------------------------+");
    println!("| Rust Developer: {developer:<14} |");
    println!("| Cargo Edition:  {edition:<14} |");
    println!("+--------------------------------+");
    println!("Toolchain components:\\n{:#?}", tools);
}`,
      },
      nextBridge: {
        text: {
          bn: "তোমার Rust টুলচেইন, `cargo` ওয়ার্কফ্লো এবং `println!` এখন সম্পূর্ণ আয়ত্তে! এবার চলো দেখি কেন Rust-এ ভ্যারিয়েবল ডিফল্টভাবে **অপরিবর্তনীয় (immutable)**, কীভাবে **Shadowing** নিরাপদে টাইপ বদলায়, এবং কেন একটি বাড়তি সেমিকোলন (`;`) পুরো এক্সপ্রেশনের অর্থ পাল্টে দেয়।",
          en: "Your toolchain, Cargo workflow, and `println!` are ready. Next, discover why Rust makes variables immutable by default, how shadowing cleanly transforms types, and how expressions differ from statements.",
        },
        nextSlug: "rust-variables-types-control",
        nextTitle: {
          bn: "ভ্যারিয়েবল, ডেটা টাইপ, Shadowing ও কন্ট্রোল ফ্লো",
          en: "Variables, Types, Shadowing & Control Flow",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 41: rust-variables-types-control
  // =========================================================================
  {
    slug: "rust-variables-types-control",
    stageId: 1,
    order: 41,
    codeMode: "rust-only",
    rustCurriculumTier: 0,
    title: {
      bn: "Rust ভ্যারিয়েবল, ডেটা টাইপ, Shadowing ও এক্সপ্রেশন-ভিত্তিক কন্ট্রোল ফ্লো",
      en: "Rust Variables, Data Types, Shadowing & Expression-Based Control Flow",
    },
    shortTitle: {
      bn: "ভ্যারিয়েবল, টাইপ ও কন্ট্রোল ফ্লো",
      en: "Variables, Types & Control Flow",
    },
    summary: {
      bn: "ডিফল্ট Immutability (`let` বনাম `let mut`), `const`, টাইপ-পরিবর্তনকারী **Shadowing**, স্কেলার টাইপ (`i32`, `u64`, `usize`, `f64`, `bool`, ৪-বাইট `char`), debug বনাম release ইন্টিজার ওভারফ্লো (`checked_add`), টিউপল ও অ্যারে, **Expression বনাম Statement** সেমিকোলন ফাঁদ, এবং `if`, ভ্যালু-রিটার্নিং `loop`, `while` ও `for`।",
      en: "Master immutability by default (`let` vs `let mut`), `const`, type-changing **shadowing**, scalar types (`i32`, `u64`, `usize`, `f64`, `bool`, 4-byte `char`), debug vs release integer overflow (`checked_add`), tuples & arrays, the **expression vs statement** semicolon trap, and `if`, value-returning `loop`, `while`, and `for`.",
    },
    readMinutes: 14,
    difficulty: "Beginner",
    prerequisites: ["rust-setup-cargo-hello"],
    whyItMatters: {
      bn: "বেশিরভাগ বাগের মূল কারণ হলো অজান্তে স্টেট বদলে যাওয়া, সাইলেন্ট ইন্টিজার ওভারফ্লো, কিংবা বাউন্ডের বাইরে অ্যারে অ্যাক্সেস করা। Rust-এর প্রতিটি ডিজাইন সিদ্ধান্ত—ডিফল্ট `let` immutability, স্পষ্ট `mut`, ডিবাগে ওভারফ্লো প্যানিক, এবং এক্সপ্রেশন-ভিত্তিক `if`/`loop`—এই বাগগুলোকে শুরুতেই সমূলে আটকে দেয়।",
      en: "Unexpected state mutation, silent integer overflow, and out-of-bounds array reads are classic sources of security bugs. Rust tackles all of them at the language fundamentals level through default immutability, explicit `mut`, overflow checks, and expression-oriented control flow.",
    },
    mentalModel: {
      heading: {
        bn: "সিল করা বাক্স বনাম নতুন বাক্স: `let mut` বাক্সের ভেতর বদলায়, Shadowing নতুন বাক্স বানায়",
        en: "Sealed Box vs New Box: `let mut` Mutates In Place, Shadowing Binds a Brand-New Box",
      },
      paragraphs: [
        {
          bn: "Rust-এ `let x = 5;` মানে `x` একটি **সিল করা বাক্স**—ভুল করে এর মান বদলানোর চেষ্টা করলে কম্পাইলার (`E0384`) সাথে সাথে থামিয়ে দেবে। শুধু যখন সত্যিই মান বদলাতে হবে, তখন `let mut count = 0;` লিখে রিডার ও কম্পাইলার উভয়কেই স্পষ্ট সংকেত দাও।",
          en: "In Rust, `let x = 5;` creates a **sealed binding**—trying to reassign it triggers compile error `E0384`. Marking a variable `let mut count = 0;` explicitly signals to both teammates and the compiler that its value will change.",
        },
        {
          bn: "**Shadowing** (`let spaces = \"   \"; let spaces = spaces.len();`) পুরোনো বাক্সটি বদলায় না—বরং একই নামে একটি সম্পূর্ণ **নতুন** অপরিবর্তনীয় ভ্যারিয়েবল তৈরি করে। ফলে মান রূপান্তরের সময় নির্দ্বিধায় টাইপও বদলানো যায় (`&str` → `usize`), যা `mut` দিয়ে করা অসম্ভব!",
          en: "**Shadowing** (`let spaces = \"   \"; let spaces = spaces.len();`) does not mutate the old box—it declares a brand-new immutable binding with the same name. That lets you cleanly change types (`&str` to `usize`) during a transformation pipeline, which `mut` forbids.",
        },
        {
          bn: "Rust একটি **Expression-oriented** ভাষা। যেকোনো ব্লক `{ ... }`, `if ... else ...`, এমনকি `loop` নিজেই একটি মান (value) তৈরি করে ফেরত দিতে পারে। তবে মনে রেখো: শেষ লাইনে **সেমিকোলন (`;`) না থাকলে** সেটি এক্সপ্রেশন হয়ে মান ফেরত দেয়, আর `;` বসালে সেটি স্টেটমেন্ট হয়ে শূন্য ইউনিট `()` ফেরত দেয়!",
          en: "Rust is an **expression-oriented** language: blocks `{ ... }`, `if`/`else`, and even `loop` evaluate to values. The golden syntax rule: omitting the semicolon on the last line returns its value as a tail expression; adding `;` turns it into a statement yielding unit `()`.",
        },
      ],
      analogy: {
        bn: "`const` হলো পাথরে খোদাই করা নিয়ম (কম্পাইল টাইমেই ঠিক করা), `let` হলো সিলগালা খাম, `let mut` হলো হোয়াইটবোর্ড (একই টাইপের লেখা মুছে বদলানো যায়), আর **Shadowing** হলো পুরোনো ফর্ম জমা দিয়ে একই লেবেলে নতুন ফর্ম নেওয়া!",
        en: "`const` is carved in stone at compile time, `let` is a sealed envelope, `let mut` is a whiteboard (same type, editable), and **shadowing** replaces the old envelope with a new one carrying the same label—even with a different type inside!",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: নিচের ব্লকটি থেকে `y`-এর মান কত হবে?\n`let y = { let x = 3; x + 1 };` — আর যদি `x + 1;` (শেষে সেমিকোলনসহ) লেখা হতো তবে `y`-এর টাইপ ও মান কী হতো?",
        en: "Predict first: what is `y` in `let y = { let x = 3; x + 1 };` — and what does `y` become if you write `x + 1;` with a trailing semicolon?",
      },
      answer: {
        bn: "সেমিকোলন ছাড়া `x + 1` একটি **এক্সপ্রেশন**, তাই `y` হবে `4` (`i32`)। কিন্তু `x + 1;` লিখলে সেটি **স্টেটমেন্ট** হয়ে যায় এবং ব্লকটি ইউনিট টাইপ **`()`** (কোনো মান নয়) ফেরত দেয়!",
        en: "Without the semicolon, `x + 1` is a tail **expression**, so `y` is `4` (`i32`). Adding `;` turns it into a **statement**, so the block evaluates to the unit value **`()`**!",
      },
    },
    visualizerId: "byte-memory",
    visualizerIntro: {
      bn: "Rust-এ প্রতিটি স্কেলার টাইপের বাইট সাইজ সুনির্দিষ্ট: `u8` হলো ১ বাইট, `i32` হলো ৪ বাইট, `f64` হলো ৮ বাইট, আর ইউনিকোড `char` সবসময় **৪ বাইট** (C-এর ১-বাইট `char`-এর মতো নয়!)। নিচে বাইট লেআউট দেখে নাও।",
      en: "Every Rust scalar has an exact byte width: `u8` is 1 byte, `i32` is 4 bytes, `f64` is 8 bytes, and Rust's Unicode `char` is always **4 bytes** (unlike C's 1-byte `char`). Inspect how bytes sit in memory below.",
    },
    codeExample: {
      title: {
        bn: "Shadowing, Safe Overflow (`checked_add`), Expression `if` এবং Value-Returning `loop`",
        en: "Shadowing, Safe Overflow (`checked_add`), Expression `if`, and Value-Returning `loop`",
      },
      description: {
        bn: "Rust-এর মূল ডেটা টাইপ, নিরাপদ ওভারফ্লো, এবং এক্সপ্রেশন-ভিত্তিক কন্ট্রোল ফ্লো এক প্রোগ্রামে চালিয়ে দেখো।",
        en: "Run a complete program showcasing shadowing, safe integer overflow handling, arrays, expression `if`, and value-returning `loop`.",
      },
      c: {
        code: `// Rust-only Tier 0 lesson.
// See the Rust tab for variables, shadowing, overflow, and control flow.`,
        note: {
          bn: "এই লেসনটি সম্পূর্ণ Rust-কেন্দ্রিক। উপরের Rust ট্যাবটি দেখো।",
          en: "This lesson focuses exclusively on Rust.",
        },
        runCmd: "cargo run",
      },
      rust: {
        code: `const MAX_RETRIES: u32 = 3;

fn main() {
    // 1. Shadowing changes type cleanly while staying immutable
    let raw_input = "   42   ";
    let parsed_len: usize = raw_input.trim().len();
    println!("Trimmed length: {parsed_len}");

    // 2. Scalar types & safe integer overflow handling
    let byte_max: u8 = 255;
    let safe_sum = byte_max.checked_add(1);
    let badge: char = 'R'; // 4-byte Unicode Scalar Value
    println!("checked_add(255, 1) = {:?}, badge = {badge}", safe_sum);

    // 3. Expression-based if (both arms must return the same type)
    let status = if parsed_len >= 2 { "valid" } else { "short" };
    println!("Status: {status}");

    // 4. loop returning a value via break
    let mut attempt = 0;
    let outcome = loop {
        attempt += 1;
        if attempt == MAX_RETRIES {
            break attempt * 10;
        }
    };
    println!("Loop returned: {outcome}");

    // 5. Safe for-loop over array & inclusive range
    let scores = [88, 92, 95];
    for (idx, score) in scores.iter().enumerate() {
        println!("Test #{}: {}", idx + 1, score);
    }
}`,
        note: {
          bn: "লক্ষ্য করো `checked_add` ওভারফ্লো হলে ক্র্যাশ বা র‍্যাপ না করে `None` রিটার্ন করে, আর `loop` সরাসরি `break attempt * 10;` দিয়ে মান `outcome`-এ পাঠায়।",
          en: "Notice how `checked_add` returns `None` on overflow instead of panicking or silently wrapping, and `loop` yields a value straight into `outcome` via `break`.",
        },
        runCmd: "cargo run",
      },
      csharp: {
        code: `// Rust-only Tier 0 lesson.
// See the Rust tab for variables, shadowing, overflow, and control flow.`,
        note: {
          bn: "এই লেসনটি সম্পূর্ণ Rust-কেন্দ্রিক। উপরের Rust ট্যাবটি দেখো।",
          en: "This lesson focuses exclusively on Rust.",
        },
        runCmd: "cargo run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "ডিফল্ট `let`, প্রয়োজন হলে `let mut`, রূপান্তরে Shadowing", en: "Immutable `let` by Default, `let mut` Only When Needed, Shadowing for Transforms" },
        detail: {
          bn: "অপ্রয়োজনে `mut` বসালে কোডের নিরাপত্তা কমে; টাইপ বদলাতে (`&str` → `usize`) সবসময় Shadowing ব্যবহার করো।",
          en: "Reach for `let` first, add `mut` only for genuine in-place updates, and use shadowing when transforming a value into a new type.",
        },
      },
      {
        title: { bn: "Debug-এ ওভারফ্লো Panic, Release-এ Two's Complement Wrap!", en: "Overflow Panics in Debug, Wraps in Release!" },
        detail: {
          bn: "`u8` বা `i32` ওভারফ্লো হলে `cargo run` প্যানিক করে কিন্তু `--release` সাইলেন্টলি র‍্যাপ করে। প্রোডাকশনে স্পষ্ট আচরণের জন্য `checked_add`, `saturating_add`, বা `wrapping_add` ব্যবহার করো।",
          en: "Arithmetic overflow panics in debug builds and wraps in `--release`. Never rely on implicit wrapping—use `checked_*`, `saturating_*`, or `wrapping_*` explicitly.",
        },
      },
      {
        title: { bn: "সেমিকোলন নেই = Expression, সেমিকোলন আছে = Statement `()`", en: "No Semicolon = Expression, Semicolon = Statement `()`" },
        detail: {
          bn: "ব্লক, `if`/`else`, এবং ফাংশনের শেষ লাইন থেকে মান ফেরত পেতে শেষে `;` দিও না। আর `if`-এর শর্ত সবসময় কঠোরভাবে `bool` হতে হবে।",
          en: "Omit `;` on a block's tail expression to return its value, and remember `if` conditions must strictly evaluate to `bool` (no truthy integers).",
        },
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "rs-t0-l2-q1",
        question: {
          bn: "নিচের কোন কাজটি **Shadowing** (`let x = ...`) দিয়ে বৈধ কিন্তু `let mut x` দিয়ে সরাসরি রি-অ্যাসাইন করলে কম্পাইল এরর (`E0308`) দেবে?",
          en: "Which operation succeeds with **shadowing** (`let x = ...`) but fails with a compile error (`E0308`) when reassigning a `let mut x` variable?",
        },
        options: [
          { bn: "একটি `i32` ভ্যারিয়েবলের মান `5` থেকে `10` করা", en: "Changing an `i32` value from `5` to `10`" },
          { bn: "একই নামে ভ্যারিয়েবলের টাইপ `&str` থেকে `usize`-এ পরিবর্তন করা", en: "Changing the variable's type from `&str` to `usize` under the same name" },
          { bn: "ভ্যারিয়েবলটি `println!` দিয়ে প্রিন্ট করা", en: "Printing the variable with `println!`" },
          { bn: "লুপের ভেতরে কাউন্টার ১ করে বাড়ানো", en: "Incrementing a counter inside a `while` loop" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`let mut` কেবল একই টাইপের নতুন মান রাখতে পারে; কিন্তু Shadowing একই নামে একটি নতুন ভ্যারিয়েবল তৈরি করায় টাইপও (`&str` → `usize`) পরিবর্তন করা যায়।",
          en: "`let mut` cannot change a variable's type; shadowing creates a brand-new binding with the same name, allowing the type to change cleanly.",
        },
      },
      {
        id: "rs-t0-l2-q2",
        question: {
          bn: "Rust-এ একটি `char` টাইপ মেমোরিতে ঠিক কত বাইট জায়গা নেয়?",
          en: "How many bytes does a single Rust `char` occupy in memory?",
        },
        options: [
          { bn: "১ বাইট (ASCII-র মতো)", en: "1 byte (like C's `char`)" },
          { bn: "২ বাইট (UTF-16-এর মতো)", en: "2 bytes (like UTF-16)" },
          { bn: "৪ বাইট (একটি পূর্ণ Unicode Scalar Value)", en: "4 bytes (a full Unicode Scalar Value)" },
          { bn: "স্ট্রিংয়ের দৈর্ঘ্যের ওপর নির্ভর করে", en: "Variable size depending on the character" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "Rust-এর `char` হলো ৪-বাইটের Unicode Scalar Value (`U+0000` থেকে `U+D7FF` এবং `U+E000` থেকে `U+10FFFF`), তাই যেকোনো ভাষা বা ইমোজি একটি `char`-এই ধরে।",
          en: "Rust's `char` is always 4 bytes and represents a Unicode Scalar Value, capable of holding ASCII, accented letters, CJK characters, and emoji.",
        },
      },
      {
        id: "rs-t0-l2-q3",
        question: {
          bn: "`let x: u8 = 255; let y = x + 1;` কোডটি `cargo run` (debug) বনাম `cargo run --release` মোডে চালালে কী ঘটে?",
          en: "What happens when `let x: u8 = 255; let y = x + 1;` runs in debug mode vs `--release` mode (assuming the value isn't caught statically)?",
        },
        options: [
          { bn: "দুটি মোডেই `y` স্বয়ংক্রিয়ভাবে `u16` হয়ে `256` হবে", en: "In both modes `y` automatically promotes to `u16` (`256`)" },
          { bn: "Debug মোডে রানটাইম প্যানিক হবে, আর `--release` মোডে two's complement র‍্যাপিং হয়ে `0` হবে", en: "Debug mode panics on overflow, while `--release` wraps around to `0` using two's complement" },
          { bn: "Debug মোডে `0` হবে, আর Release মোডে প্যানিক হবে", en: "Debug wraps to `0`, while release panics" },
          { bn: "দুটি মোডেই `255`-এ আটকে (saturate) থাকবে", en: "Both modes saturate at `255`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Rust ডিবাগ বিল্ডে ওভারফ্লো চেক যোগ করে প্যানিক করায়, কিন্তু `--release` বিল্ডে পারফরম্যান্সের জন্য ওভারফ্লো চেক বাদ দিয়ে র‍্যাপ করে। তাই স্পষ্টভাবে `checked_add` বা `saturating_add` ব্যবহার করা উচিত।",
          en: "Debug builds include overflow checks that panic; release builds omit them and perform two's complement wrapping. Use `checked_add`, `saturating_add`, or `wrapping_add` to be explicit.",
        },
      },
      {
        id: "rs-t0-l2-q4",
        question: {
          bn: "`let num = if ok { 10 } else { \"ten\" };` লিখলে কম্পাইলার কী করবে?",
          en: "What happens when you compile `let num = if ok { 10 } else { \"ten\" };`?",
        },
        options: [
          { bn: "`num` ডাইনামিক টাইপ হয়ে যাবে", en: "`num` becomes a dynamically typed variable" },
          { bn: "কম্পাইল এরর `E0308`: `if` ও `else` শাখার রিটার্ন টাইপ অবশ্যই একই হতে হবে", en: "Compile error `E0308`: both arms of an `if` expression must evaluate to the same type" },
          { bn: "`\"ten\"` অটোমেটিক `10`-এ কনভার্ট হবে", en: "`\"ten\"` is automatically parsed to `10`" },
          { bn: "শুধু `else` শাখায় গেলে রানটাইম এরর হবে", en: "It only fails at runtime if `ok` is false" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Rust স্ট্যাটিক্যালি টাইপড ভাষা; কম্পাইল টাইমেই `num`-এর একক টাইপ নিশ্চিত করতে হয়, তাই `if` এবং `else` শাখায় ভিন্ন টাইপ (`{integer}` বনাম `&str`) দিলে `E0308` এরর আসে।",
          en: "Variables in Rust must have a single static type known at compile time, so mismatched `if`/`else` arm types fail immediately with `E0308`.",
        },
      },
      {
        id: "rs-t0-l2-q5",
        question: {
          bn: "একটি `loop` থেকে হিসাব করা ফলাফল বের করে কোনো ভ্যারিয়েবলে অ্যাসাইন করতে হলে কীভাবে লিখতে হয়?",
          en: "How do you return a computed value from a `loop` expression into a variable in Rust?",
        },
        options: [
          { bn: "`return value;` লিখে (যা পুরো ফাংশন থেকে বের করে দেবে না)", en: "Write `return value;` inside the loop" },
          { bn: "`break value;` লিখে—`break`-এর পরের এক্সপ্রেশনটিই `loop`-এর মান হিসেবে ফেরত আসে", en: "Write `break value;`—the expression after `break` becomes the value of the `loop`" },
          { bn: "`yield value;` লিখে", en: "Write `yield value;`" },
          { bn: "`loop` কখনো মান ফেরত দিতে পারে না", en: "`loop` cannot return a value in Rust" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`let result = loop { ... break counter * 2; };`—`break`-এর পরে যে এক্সপ্রেশন দেওয়া হয়, পুরো `loop` এক্সপ্রেশনটি সেই মানটিই রিটার্ন করে।",
          en: "`break expr;` exits the loop and evaluates the entire `loop { ... }` expression to `expr`.",
        },
      },
    ],
    furtherReading: [
      {
        title: "The Rust Programming Language — Ch. 3.1: Variables and Mutability",
        author: "Steve Klabnik & Carol Nichols",
        section: { bn: "`let`, `mut`, `const` এবং Shadowing", en: "Immutability, `mut`, constants, and shadowing" },
        isFree: true,
        url: "https://doc.rust-lang.org/book/ch03-01-variables-and-mutability.html",
      },
      {
        title: "The Rust Programming Language — Ch. 3.2: Data Types",
        author: "Steve Klabnik & Carol Nichols",
        section: { bn: "স্কেলার, ইন্টিজার ওভারফ্লো, টিউপল ও অ্যারে", en: "Scalar types, integer overflow, tuples, and arrays" },
        isFree: true,
        url: "https://doc.rust-lang.org/book/ch03-02-data-types.html",
      },
      {
        title: "The Rust Programming Language — Ch. 3.5: Control Flow",
        author: "Steve Klabnik & Carol Nichols",
        section: { bn: "`if` এক্সপ্রেশন, `loop` ভ্যালু রিটার্ন, `while` ও `for`", en: "`if` expressions, returning values from `loop`, `while`, and `for`" },
        isFree: true,
        url: "https://doc.rust-lang.org/book/ch03-05-control-flow.html",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "Rust টাইপ ও কন্ট্রোল ফ্লো-র ৫টি মূল ধারণা",
          en: "Five Core Concepts for Rust Variables, Types & Control Flow",
        },
        intro: {
          bn: "এই ৫টি ধারণা পরিষ্কার থাকলেই `rustc`-এর ৯০% বিগিনার টাইপ এরর তুমি এক নজরে সমাধান করতে পারবে।",
          en: "Master these five ideas and you will instantly recognize 90% of beginner Rust type and control-flow diagnostics.",
        },
        terms: [
          {
            term: "Immutable by Default",
            meaning: {
              bn: "`let x = 10;` দিয়ে তৈরি ভ্যারিয়েবল বদলানো যায় না যতক্ষণ না তুমি স্পষ্টভাবে `let mut x = 10;` লেখো।",
              en: "Bindings created with `let` cannot be reassigned unless explicitly opted into mutability with `let mut`.",
            },
          },
          {
            term: "Shadowing",
            meaning: {
              bn: "আবার `let` লিখে একই নামে নতুন ভ্যারিয়েবল তৈরি করা—এতে আগের নাম ঢেকে যায় এবং নতুন টাইপও দেওয়া যায়।",
              en: "Declaring a new variable with the same name using `let`, allowing type transformations while keeping bindings immutable.",
            },
          },
          {
            term: "usize / isize",
            meaning: {
              bn: "CPU আর্কিটেকচারের সাইজ অনুযায়ী ইন্টিজার (৬৪-বিট মেশিনে ৬৪ বিট)। অ্যারে ও কালেকশন ইন্ডেক্সিংয়ের জন্য Rust `usize` চায়।",
              en: "Pointer-sized unsigned/signed integers (64-bit on 64-bit CPUs); Rust requires `usize` for indexing arrays and slices.",
            },
          },
          {
            term: "Expression vs Statement",
            meaning: {
              bn: "Expression একটি মান তৈরি করে (`x + 1`), Statement শুধু কাজ করে এবং মান দেয় না (`let y = 5;`)।",
              en: "Expressions evaluate to a value (`x + 1`); statements perform an action and do not evaluate to a value (`let y = 5;`).",
            },
          },
          {
            term: "Unit Type ()",
            meaning: {
              bn: "খালি টিউপল `()`—কোনো অর্থবহ মান না থাকলে Rust ফাংশন বা স্টেটমেন্ট-সমাপ্ত ব্লক এই `()` রিটার্ন করে।",
              en: "The empty tuple `()`, representing the absence of a meaningful value—returned by statements and void-like functions.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "প্রথম চেষ্টা: অপরিবর্তনীয় `let`-এ অ্যাসাইনমেন্ট ও ব্লকের শেষে বাড়তি সেমিকোলন",
          en: "First Attempt: Reassigning an Immutable `let` Binding",
        },
        intro: {
          bn: "C, Python বা JavaScript-এর অভ্যাস থেকে অনেকেই `let count = 1;` লিখেই পরের লাইনে `count = 2;` লিখে ফেলে। দেখো `rustc` কীভাবে আটকে দেয়:",
          en: "Coming from JS, Python, or C, it is natural to reassign a variable directly. Here is how `rustc` enforces immutability by default:",
        },
        lang: "rust",
        code: `fn main() {
    let count = 1;
    count = 2;
    println!("Count: {count}");
}`,
        output: `error[E0384]: cannot assign twice to immutable variable \`count\`
 --> src/main.rs:3:5
  |
2 |     let count = 1;
  |         ----- first assignment to \`count\`
3 |     count = 2;
  |     ^^^^^^^^^ cannot assign twice to immutable variable
  |
help: consider making this binding mutable
  |
2 |     let mut count = 1;
  |         +++`,
        whyItFailed: [
          {
            bn: "`let count = 1;` কোনো `mut` কিওয়ার্ড ছাড়া তৈরি হয়েছে, তাই `count` সম্পূর্ণ অপরিবর্তনীয়।",
            en: "`count` was bound without `mut`, so the compiler guarantees it never changes after initialization.",
          },
          {
            bn: "অজান্তে কোনো কনফিগারেশন বা কাউন্টার বদলে যাওয়ার বাগ ঠেকাতেই Rust-এর এই কঠোর নিয়ম।",
            en: "Requiring explicit `mut` makes state changes immediately visible during code review.",
          },
          {
            bn: "যদি সত্যিই মান আপডেট করতে হয় তবে `let mut count = 1;` লেখো; আর নতুন ধাপে রূপান্তর হলে `let count = count + 1;` (Shadowing) করো।",
            en: "Fix by writing `let mut count = 1;` for in-place updates, or `let count = count + 1;` to shadow immutably.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: `let`, `let mut`, `const` এবং টাইপ-পরিবর্তনকারী Shadowing",
            en: "Step 1: `let`, `let mut`, `const`, and Type-Changing Shadowing",
          },
          explain: {
            bn: "`const`-এ সবসময় টাইপ অ্যানোটেশন দিতে হয় এবং এটি কখনো `mut` হতে পারে না। আর Shadowing ইনার স্কোপেও কাজ করে এবং স্কোপ শেষে পুরোনো মান ফিরিয়ে দেয়!",
            en: "`const` always requires a type annotation and is evaluated at compile time. Shadowing respects inner block scopes and lets you transform types cleanly.",
          },
          lang: "rust",
          code: `const SECONDS_PER_HOUR: u32 = 60 * 60;

fn main() {
    let mut retries = 0;
    retries += 1;

    let spaces = "    ";          // &str
    let spaces = spaces.len();    // shadowed as usize!

    {
        let spaces = spaces * 2;  // inner scope shadow = 8
        println!("Inner spaces: {spaces}");
    }
    println!("Outer spaces: {spaces}, retries: {retries}, hour: {SECONDS_PER_HOUR}s");
}`,
          output: `Inner spaces: 8
Outer spaces: 4, retries: 1, hour: 3600s`,
          breakdown: [
            {
              bn: "ইনার `{ ... }` ব্লকের `spaces` কেবল ওই ব্লকেই সীমাবদ্ধ; ব্লক শেষ হলে বাইরের `spaces = 4` অক্ষত থাকে।",
              en: "The inner shadow of `spaces` ends at `}`, restoring the outer immutable `spaces = 4`.",
            },
            {
              bn: "`const SECONDS_PER_HOUR: u32 = 60 * 60;` কম্পাইল টাইমেই `3600` হিসাব করে বাইনারিতে বসিয়ে দেয়।",
              en: "`const` expressions like `60 * 60` are constant-folded by the compiler with zero runtime overhead.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: স্কেলার টাইপ (`i32`, `u64`, `usize`, `f64`, `bool`, `char`) ও নিরাপদ ওভারফ্লো",
            en: "Step 2: Scalar Types and Explicit Overflow Methods (`checked_add`, `saturating_add`)",
          },
          explain: {
            bn: "ইন্টিজার ডিফল্ট `i32`, ফ্লোট ডিফল্ট `f64`, আর `char` হলো ৪-বাইট Unicode Scalar Value। অঙ্ক করার সময় ওভারফ্লো-প্রুফ থাকতে `checked_*` বা `saturating_*` মেথড ব্যবহার করো।",
            en: "Integers default to `i32`, floats default to `f64`, and `char` is a 4-byte Unicode Scalar Value. Use explicit overflow methods whenever arithmetic can hit type limits.",
          },
          lang: "rust",
          code: `fn main() {
    let temp_c: i32 = -12;
    let total_bytes: u64 = 1_048_576;
    let idx: usize = 3;
    let ratio: f64 = 0.995;
    let ready: bool = true;
    let omega: char = '\u{03A9}';

    let limit: u8 = 250;
    println!("checked:    {:?}", limit.checked_add(10));
    println!("saturating: {}", limit.saturating_add(10));
    println!("wrapping:   {}", limit.wrapping_add(10));
    println!("scalars: {temp_c}, {total_bytes}, {idx}, {ratio}, {ready}, {omega}");
}`,
          output: `checked:    None
saturating: 255
wrapping:   4
scalars: -12, 1048576, 3, 0.995, true, Ω`,
          breakdown: [
            {
              bn: "`1_048_576`-এ আন্ডারস্কোর (`_`) শুধু মানুষের পড়ার সুবিধার জন্য ভিজ্যুয়াল সেপারেটর—মানের কোনো পরিবর্তন করে না।",
              en: "Underscores (`1_048_576`) are visual separators ignored by the compiler to keep large numbers readable.",
            },
            {
              bn: "`checked_add` ওভারফ্লো হলে `None` দেয়, `saturating_add` সর্বোচ্চ সীমা `255`-এ আটকে রাখে, আর `wrapping_add` মডুলো-২৫৬ র‍্যাপ করে `4` দেয়।",
              en: "`checked_add` yields `None`, `saturating_add` clamps at `255`, and `wrapping_add` wraps modulo 256 to `4`—all identical in debug and release!",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: কম্পাউন্ড টাইপ—টিউপল (Destructuring) এবং বাউন্ড-চেকড অ্যারে",
            en: "Step 3: Compound Types—Tuples (Destructuring) and Bounds-Checked Arrays",
          },
          explain: {
            bn: "টিউপল ভিন্ন ভিন্ন টাইপের মান একসাথে রাখে (`(i32, f64, bool)`), আর অ্যারে একই টাইপের নির্দিষ্ট সংখ্যক মান স্ট্যাকে পাশাপাশি রাখে (`[i32; 4]`)।",
            en: "Tuples group heterogeneous values of fixed arity, while arrays store fixed-length homogeneous elements contiguously on the stack.",
          },
          lang: "rust",
          code: `fn main() {
    let record: (&str, u16, bool) = ("api-node-1", 8080, true);
    let (host, port, active) = record;
    println!("{host}:{port} active={active} (dot access: {})", record.1);

    let zeros = [0; 4]; // [0, 0, 0, 0]
    let primes: [i32; 4] = [2, 3, 5, 7];
    println!("zeros={:?}, third prime={}", zeros, primes[2]);
}`,
          output: `api-node-1:8080 active=true (dot access: 8080)
zeros=[0, 0, 0, 0], third prime=5`,
          breakdown: [
            {
              bn: "টিউপল থেকে মান বের করার দুটি উপায়: প্যাটার্ন ডেস্ট্রাকচারিং `let (host, port, active) = record;` অথবা ডট ইন্ডেক্স `record.1`।",
              en: "Extract tuple elements via destructuring (`let (a, b, c) = tup;`) or zero-based dot indexing (`tup.1`).",
            },
            {
              bn: "`primes[99]`-এর মতো অবৈধ ইন্ডেক্স অ্যাক্সেস করলে C-এর মতো অজানা মেমোরি পড়া (UB) হয় না—Rust রানটাইমেই নিরাপদে প্যানিক করে মেমোরি রক্ষা করে!",
              en: "Indexing out of bounds panics cleanly at runtime instead of reading arbitrary memory (C's undefined behavior).",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: Expression বনাম Statement, `if` Expression, `loop`, `while` ও `for`",
            en: "Step 4: Expressions vs Statements, `if` Expressions, Value-Returning `loop`, `while`, and `for`",
          },
          explain: {
            bn: "Rust-এ ব্লক এবং `if` নিজেই মান দেয়। আর কালেকশন বা রেঞ্জে ঘোরার জন্য `while`-এর চেয়ে `for` নিরাপদ ও দ্রুত, কারণ এতে বাউন্ড-চেক ও অফ-বাই-ওয়ান ভুলের ঝুঁকি নেই।",
            en: "Blocks and `if` expressions produce values directly. Prefer `for` over `while` for iterating collections and ranges—it eliminates off-by-one bugs and lets LLVM elide bounds checks.",
          },
          lang: "rust",
          code: `fn main() {
    let computed = {
        let base = 7;
        base * 3 // no semicolon -> returns 21
    };

    let tier = if computed > 20 { "high" } else { "low" };

    // Labeled loop returning a value
    let mut n = 0;
    let found = 'search: loop {
        n += 1;
        if n * n > 20 {
            break 'search n;
        }
    };

    print!("Countdown: ");
    for tick in (1..=3).rev() {
        print!("{tick} ");
    }
    println!("| computed={computed}, tier={tier}, found={found}");
}`,
          output: `Countdown: 3 2 1 | computed=21, tier=high, found=5`,
          breakdown: [
            {
              bn: "`'search: loop` লুপ লেবেল দিয়ে নেস্টেড লুপের ভেতর থেকে সরাসরি বাইরের লুপে `break 'search n;` করা যায়।",
              en: "Loop labels (`'search:`) let you `break` or `continue` a specific outer loop—and even return a value from it.",
            },
            {
              bn: "`1..4` হলো `1, 2, 3` (শেষ মান বাদ), আর `1..=3` হলো `1, 2, 3` (শেষ মানসহ); `.rev()` রেঞ্জটি উল্টে দেয়।",
              en: "`1..4` is half-open (`1, 2, 3`), while `1..=3` is inclusive (`1, 2, 3`); `.rev()` iterates backward.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "সতর্কতা: `;`, `..` বনাম `..=`, `let mut` এবং `'label:` চিনে রাখো!",
          en: "Watch Out: `;`, `..` vs `..=`, `let mut`, and `'label:`",
        },
        items: [
          {
            symbol: "x + 1  vs  x + 1;",
            context: { bn: "টেল এক্সপ্রেশন বনাম স্টেটমেন্ট", en: "Tail expression vs statement" },
            meaning: {
              bn: "`;` না থাকলে ব্লক `x + 1`-এর মান ফেরত দেয়; `;` বসালে ব্লক ইউনিট `()` ফেরত দেয়।",
              en: "Without `;` the block returns `x + 1`; adding `;` discards the value and evaluates to `()`.",
            },
          },
          {
            symbol: "1..5  vs  1..=5",
            context: { bn: "রেঞ্জ অপারেটর", en: "Range operators" },
            meaning: {
              bn: "`1..5` চলে `1, 2, 3, 4` পর্যন্ত; `1..=5` শেষ সংখ্যা `5`-কেও অন্তর্ভুক্ত করে।",
              en: "`1..5` excludes `5` (`1..4`); `1..=5` includes `5` (`1..5`).",
            },
          },
          {
            symbol: "let mut x",
            context: { bn: "অপ্ট-ইন মিউটেবিলিটি", en: "Opt-in mutability" },
            meaning: {
              bn: "`x`-এর মান একই টাইপের মধ্যে বদলানো যাবে, কিন্তু টাইপ বদলানো যাবে না।",
              en: "Permits reassigning `x` with a new value of the same type, never a different type.",
            },
          },
          {
            symbol: "'outer: loop",
            context: { bn: "লুপ লেবেল (`'` প্রিফিক্স)", en: "Loop label (leading `'`)" },
            meaning: {
              bn: "নেস্টেড লুপে নির্দিষ্ট লুপকে টার্গেট করে `break 'outer` বা `continue 'outer` করতে ব্যবহৃত হয়।",
              en: "Names a loop so `break 'outer` or `continue 'outer` can target it from inside nested loops.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "'Z'",
          type: "char (4 bytes)",
          value: "U+005A",
          explanation: {
            bn: "সিঙ্গেল কোটের ভেতরে একটি মাত্র Unicode Scalar Value—মেমোরিতে সবসময় ৪ বাইট নেয়।",
            en: "Single quotes denote a 4-byte Unicode Scalar Value (`char`), distinct from double-quoted `&str`.",
          },
        },
        {
          expr: "{ let a = 2; a + 3 }",
          type: "i32",
          value: "5",
          explanation: {
            bn: "শেষ লাইনে সেমিকোলন না থাকায় পুরো `{ ... }` ব্লকটি নিজেই একটি এক্সপ্রেশন হয়ে `5` ফেরত দেয়।",
            en: "Because `a + 3` has no trailing semicolon, the entire block evaluates to `5`.",
          },
        },
        {
          expr: "255u8.checked_add(1)",
          type: "Option<u8>",
          value: "None",
          explanation: {
            bn: "অ্যাটাচড টাইপ সাফিক্স `255u8`-এ ১ যোগ করলে ওভারফ্লো হতো, তাই প্যানিক না করে নিরাপদে `None` দেয়।",
            en: "Detects the `u8` overflow safely and returns `None` in both debug and release builds.",
          },
        },
        {
          expr: "if ok { 1 } else { 0 }",
          type: "i32",
          value: "1 or 0",
          explanation: {
            bn: "Rust-এ টার্নারি অপারেটর (`? :`) নেই, কারণ `if`/`else` নিজেই একটি পরিষ্কার এক্সপ্রেশন!",
            en: "Rust omits the C ternary operator (`? :`) because `if`/`else` itself is an expression.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "Expression, Shadowing ও Overflow কীভাবে কম্পাইল ও রান হয়?",
        en: "How Expressions, Shadowing, and Overflow Behave at Compile & Run Time",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: `let`-এ অ্যাসাইনমেন্ট (অপরিবর্তনীয় ভ্যারিয়েবল) → `E0384`",
            en: "Trap 1: Mutating an Immutable Variable → `E0384`",
          },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `fn main() {
    let score = 10;
    score += 5;
    println!("{score}");
}`,
          errorOutput: `error[E0384]: cannot assign twice to immutable variable \`score\`
 --> src/main.rs:3:5
  |
2 |     let score = 10;
  |         ----- first assignment to \`score\`
3 |     score += 5;
  |     ^^^^^^^^^^ cannot assign twice to immutable variable`,
          correctCode: `fn main() {
    let mut score = 10;
    score += 5;
    println!("{score}");
}`,
          explanation: {
            bn: "ভ্যারিয়েবল ইন-প্লেস আপডেট করতে হলে ডিক্লারেশনে `mut` যুক্ত করতেই হবে।",
            en: "Add `mut` to the binding declaration whenever you intentionally mutate it in place.",
          },
        },
        {
          title: {
            bn: "Trap 2: রিটার্ন এক্সপ্রেশনের শেষে বাড়তি সেমিকোলন → `E0308`",
            en: "Trap 2: Extra Semicolon Turns Tail Expression Into `()` → `E0308`",
          },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `fn add_one(x: i32) -> i32 {
    x + 1;
}`,
          errorOutput: `error[E0308]: mismatched types
 --> src/main.rs:1:23
  |
1 | fn add_one(x: i32) -> i32 {
  |    -------            ^^^ expected \`i32\`, found \`()\`
2 |     x + 1;
  |          - help: remove this semicolon to return this value`,
          correctCode: `fn add_one(x: i32) -> i32 {
    x + 1
}`,
          explanation: {
            bn: "`x + 1;`-এর শেষে সেমিকোলন বসানোয় সেটি স্টেটমেন্ট হয়ে `()` রিটার্ন করেছে, অথচ ফাংশনের সিগনেচার চেয়েছে `i32`। সেমিকোলন সরালেই ঠিক হয়ে যায়!",
            en: "The semicolon turns `x + 1` into a statement returning `()`, conflicting with the `-> i32` signature. Remove `;` to return the value.",
          },
        },
        {
          title: {
            bn: "Trap 3: `let mut` দিয়ে টাইপ বদলানোর চেষ্টা বা `if number` লেখা → `E0308`",
            en: "Trap 3: Changing Type on a `let mut` Binding → `E0308`",
          },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `fn main() {
    let mut spaces = "   ";
    spaces = spaces.len();
}`,
          errorOutput: `error[E0308]: mismatched types
 --> src/main.rs:3:14
  |
2 |     let mut spaces = "   ";
  |                      ----- expected due to this value
3 |     spaces = spaces.len();
  |              ^^^^^^^^^^^^ expected \`&str\`, found \`usize\``,
          correctCode: `fn main() {
    let spaces = "   ";
    let spaces = spaces.len();
    println!("Spaces: {spaces}");
}`,
          explanation: {
            bn: "`mut` কেবল মান বদলাতে দেয়, টাইপ নয়! টাইপ বদলাতে `let spaces = spaces.len();` দিয়ে Shadowing করো—এতে `spaces` নতুন টাইপ `usize` পায় এবং অপরিবর্তনীয়ও থাকে।",
            en: "`mut` never permits changing a variable's type. Use shadowing (`let spaces = spaces.len();`) to rebind the name to a new type cleanly.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "ইঞ্জিনিয়ারিং ডিপ-ডাইভ: Overflow কৌশল, `for` বনাম `while`, এবং Zero-Cost Bounds Elision",
          en: "Engineering Deep Dive: Overflow Strategies, `for` vs `while`, and Bounds-Check Elision",
        },
        intro: {
          bn: "প্রোডাকশন সিস্টেম কোডে এই তিনটি খুঁটিনাটি পারফরম্যান্স ও নিরাপত্তায় বিশাল পার্থক্য তৈরি করে।",
          en: "Three systems-level nuances that separate beginner Rust from fast, bulletproof production code.",
        },
        blocks: [
          {
            title: {
              bn: "১. ওভারফ্লো-র চারটি Explicit মেথড পরিবার",
              en: "1. The Four Explicit Overflow Families",
            },
            body: {
              bn: "কখনোই আশা কোরো না `--release`-এ যোগফল প্যানিক করবে। আর্থিক বা লিমিট ক্যালকুলেশনে `checked_add` (`Option<T>`), প্রগ্রেস বার বা গেজ ক্ল্যাম্পিংয়ে `saturating_add`, আর হ্যাশ/ক্রিপ্টোগ্রাফিতে `wrapping_add` বা `overflowing_add` ব্যবহার করো।",
              en: "Never rely on implicit debug-vs-release overflow behavior. Use `checked_*` for fallible math, `saturating_*` for clamped counters, and `wrapping_*` / `overflowing_*` for hashes or bitwise algorithms.",
            },
          },
          {
            title: {
              bn: "২. অ্যারেতে `while i < arr.len()`-এর বদলে `for item in arr` কেন দ্রুত?",
              en: "2. Why `for item in arr` Beats Manual `while i < arr.len()` Indexing",
            },
            body: {
              bn: "ম্যানুয়াল `arr[i]` অ্যাক্সেসে প্রতিবার ইন্ডেক্স বাউন্ডের ভেতরে আছে কি না চেক হয়, এবং ভুল করে `<=` লিখলে রানটাইম প্যানিক ঘটে। কিন্তু `for item in arr` ইটারেটর ব্যবহার করায় অফ-বাই-ওয়ান অসম্ভব এবং কম্পাইলার নিরাপদে বাউন্ড-চেক বাদ দিয়ে C-এর সমান স্পিড দেয়!",
              en: "Manual `arr[i]` indexing risks off-by-one panics and forces bounds checks unless the optimizer proves safety. Iterating with `for item in arr` is both safer and compiles down to tight pointer iteration.",
            },
            lang: "rust",
            code: `fn sum_fast(values: [i32; 4]) -> i32 {
    let mut total = 0;
    for v in values {
        total += v;
    }
    total
}`,
          },
        ],
        checklist: [
          {
            bn: "সব ভ্যারিয়েবল `let` দিয়ে শুরু করো—কম্পাইলার বা ডিজাইন চাইলে তবেই `mut` দাও।",
            en: "Start every binding immutable with `let`; add `mut` only when mutation is genuinely needed.",
          },
          {
            bn: "ইনপুট পার্সিং বা টাইপ রূপান্তরে (`&str` → `i32`/`usize`) `mut`-এর বদলে Shadowing ব্যবহার করো।",
            en: "Use shadowing for parse/transform pipelines instead of inventing `input_str`, `input_num2` names.",
          },
          {
            bn: "অ্যারে বা রেঞ্জে ঘোরার জন্য সবসময় `for` লুপকে `while` + ম্যানুয়াল ইন্ডেক্সের ওপরে প্রাধান্য দাও।",
            en: "Prefer `for` loops over manual `while` index counters to avoid off-by-one panics.",
          },
          {
            bn: "যেসব অঙ্কে ওভারফ্লো সম্ভব (নেটওয়ার্ক ইনপুট, `u8`/`u16` কাউন্টার), সেখানে `checked_*` বা `saturating_*` ব্যবহার করো।",
            en: "Use `checked_*` or `saturating_*` whenever arithmetic operates on untrusted input or narrow integer widths.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: Safe Retry Budget & Temperature Classifier",
          en: "Mini Challenge: Safe Retry Budget & Temperature Classifier",
        },
        prompt: {
          bn: "এমন একটি Rust প্রোগ্রাম লেখো যেখানে: (১) `const MAX_ATTEMPTS: u8 = 4;` থাকবে, (২) একটি স্ট্রিং `let raw = \"38\";` কে Shadowing করে `i32`-এ রূপান্তর করো (`raw.parse().unwrap()`), (৩) `if` এক্সপ্রেশন দিয়ে `\"normal\"` বা `\"fever\"` নির্ধারণ করো, এবং (৪) একটি `loop` লিখে `checked_add(1)` ব্যবহার করে `MAX_ATTEMPTS`-এ পৌঁছালে `break` দিয়ে মোট রি-ট্রাই সংখ্যা ফেরত আনো।",
          en: "Write a Rust program with: (1) `const MAX_ATTEMPTS: u8 = 4;`, (2) shadowing `let raw = \"38\";` into an `i32` via `.parse().unwrap()`, (3) an `if` expression classifying `\"normal\"` vs `\"fever\"`, and (4) a `loop` using `checked_add(1)` that returns the final retry count via `break`.",
        },
        hint: {
          bn: "`let label = if raw >= 38 { \"fever\" } else { \"normal\" };` — মনে রেখো `if` শাখার ভেতরে সেমিকোলন দেওয়া যাবে না!",
          en: "Write `let label = if raw >= 38 { \"fever\" } else { \"normal\" };` with no semicolons inside the arms.",
        },
        lang: "rust",
        sampleSolution: `const MAX_ATTEMPTS: u8 = 4;

fn main() {
    let raw = "38";
    let raw: i32 = raw.parse().unwrap();

    let status = if raw >= 38 { "fever" } else { "normal" };
    println!("Temp: {raw}C -> {status}");

    let mut attempt: u8 = 0;
    let total_used = loop {
        attempt = attempt.checked_add(1).unwrap();
        if attempt == MAX_ATTEMPTS {
            break attempt;
        }
    };
    println!("Completed retries: {total_used}");
}`,
      },
      nextBridge: {
        text: {
          bn: "ভ্যারিয়েবল, স্কেলার টাইপ আর এক্সপ্রেশন তো দারুণভাবে বুঝলে! কিন্তু হিপে থাকা `String`-কে এক ভ্যারিয়েবল থেকে আরেক ভ্যারিয়েবলে অ্যাসাইন করলে বা ফাংশনে পাঠালে কী হয়? **এবার আসছে Rust-এর হৃদপিণ্ড: Ownership, Move, Borrowing এবং Slices!**",
          en: "Now that variables, types, and expressions are solid, what happens when heap data like `String` is assigned or passed to a function? Next up is the heart of Rust: Ownership, Move semantics, Borrowing, and Slices!",
        },
        nextSlug: "rust-functions-ownership-move",
        nextTitle: {
          bn: "ফাংশন, Ownership, Move, Borrowing ও Slices",
          en: "Functions, Ownership, Move, Borrowing & Slices",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 42: rust-functions-ownership-move
  // =========================================================================
  {
    slug: "rust-functions-ownership-move",
    stageId: 1,
    order: 42,
    codeMode: "rust-only",
    rustCurriculumTier: 0,
    title: {
      bn: "Rust ফাংশন, Ownership, Move, Borrowing ও Slices (`&str`, `&[T]`)",
      en: "Rust Functions, Ownership, Move, Borrowing & Slices (`&str`, `&[T]`)",
    },
    shortTitle: {
      bn: "Ownership, Move, Borrow ও Slice",
      en: "Ownership, Move, Borrow & Slices",
    },
    summary: {
      bn: "Rust-এর ৩টি Ownership নিয়ম, স্ট্যাক `Copy` বনাম হিপ **Move** (`E0382`), স্পষ্ট `.clone()`, রেফারেন্স ও **Borrowing** (`&T` বনাম `&mut T`, Aliasing XOR Mutability `E0499`/`E0502`), এবং স্টেল-ইন্ডেক্স বাগ প্রতিরোধী **Slices (`&str`, `&[T]`)**।",
      en: "Master Rust's 3 ownership rules, stack `Copy` vs heap **Move** (`E0382`), explicit `.clone()`, references & **borrowing** (`&T` vs `&mut T`, Aliasing XOR Mutability `E0499`/`E0502`), and **slices (`&str`, `&[T]`)** that eliminate stale-index bugs at compile time.",
    },
    readMinutes: 16,
    difficulty: "Beginner",
    prerequisites: ["rust-variables-types-control"],
    whyItMatters: {
      bn: "C-তে তোমাকে ম্যানুয়ালি `malloc`/`free` করতে হয়—একটু ভুলেই Double Free, Use-After-Free বা মেমোরি লিক হয়। C#/Java-তে Garbage Collector এই কাজ করে, কিন্তু রানটাইম পজ ও বাড়তি RAM খরচ হয়। Rust-এর **Ownership ও Borrow Checker** সম্পূর্ণ কম্পাইল টাইমেই মেমোরি নিরাপত্তা নিশ্চিত করে—কোনো GC ছাড়াই এবং শূন্য রানটাইম খরচে!",
      en: "C forces manual `malloc`/`free` where a single slip causes double-free or use-after-free vulnerabilities. C# and Java eliminate those with a Garbage Collector at the cost of extra memory and pause times. Rust's **Ownership and Borrow Checker** guarantee memory safety completely at compile time with zero GC overhead.",
    },
    mentalModel: {
      heading: {
        bn: "লাইব্রেরি বই মডেল: Ownership মানে মালিকানা, `&T` মানে একসাথে পড়া, `&mut T` মানে একক এডিট লক",
        en: "The Library Book Model: Ownership Is Title, `&T` Is Shared Reading, `&mut T` Is an Exclusive Edit Lock",
      },
      paragraphs: [
        {
          bn: "Rust-এর পুরো মেমোরি মডেল মাত্র **৩টি নিয়মের** ওপর দাঁড়িয়ে: (১) প্রতিটি ভ্যালুর একজন **মালিক (owner)** থাকে; (২) এক সময়ে কেবল **একজনই মালিক** থাকতে পারে; (৩) মালিক স্কোপের বাইরে (`}`) গেলে ভ্যালুটি স্বয়ংক্রিয়ভাবে **ড্রপ (freed)** হয়ে যায়।",
          en: "Rust's entire memory model rests on **3 rules**: (1) every value has an **owner**; (2) there can only be **one owner at a time**; (3) when the owner goes out of scope (`}`), the value is deterministically **dropped**.",
        },
        {
          bn: "`i32`-এর মতো ছোট স্ট্যাক ভ্যালু `Copy` হয়—দুটি কপি স্বাধীনভাবে থাকে। কিন্তু `String`-এর স্ট্যাক হেডারে থাকে `(ptr, len, capacity)` যা হিপের টেক্সট বাফারকে নির্দেশ করে। `let s2 = s1;` লিখলে Rust হিপ ডেটা কপি না করে হেডারটি `s2`-এ **Move** করে দেয় এবং `s1`-কে অকার্যকর করে—যাতে স্কোপ শেষে দুজনে মিলে একই হিপ মেমোরি দুবার `free` (Double Free) করতে না পারে!",
          en: "Small stack types like `i32` implement `Copy` and duplicate trivially. A `String` owns a heap buffer via a 3-word stack header `(ptr, len, capacity)`. Writing `let s2 = s1;` **moves** that header to `s2` and invalidates `s1` at compile time—preventing double-free without paying for a deep heap copy!",
        },
        {
          bn: "মালিকানা না দিয়ে শুধু ডেটা পড়তে বা বদলাতে আমরা **Borrowing** (`&T` ও `&mut T`) এবং **Slices** (`&str`, `&[T]`) ব্যবহার করি। এর মূল সূত্র **Aliasing XOR Mutability**: এক সময়ে হয় অসংখ্য পাঠক (`&T`) থাকতে পারবে, অথবা মাত্র **একজন** লেখক (`&mut T`)—দুজনে একসাথে কখনোই নয়!",
          en: "To read or edit data without taking ownership, we use **borrowing** (`&T` and `&mut T`) and **slices** (`&str`, `&[T]`). The golden rule is **Aliasing XOR Mutability**: at any point in time, you may have either any number of shared readers (`&T`) OR exactly one exclusive writer (`&mut T`)—never both.",
        },
      ],
      analogy: {
        bn: "একটি নোটবুকের মালিক একজনই (**Owner**)। নোটবুকটা বন্ধুকে দিয়ে দিলে (**Move**) তোমার হাতে আর তা নেই—ফটোকপি করতে চাইলে স্পষ্টভাবে `.clone()` বলতে হবে। তবে তুমি নিজেই মালিক থেকে ১০ জন বন্ধুকে পাতা পড়তে দিতে পারো (`&T`), অথবা একজনকে কলম দিয়ে সম্পাদনা করতে দিতে পারো (`&mut T`)—যতক্ষণ সে লিখছে, বাকিরা পড়তে পারবে না!",
        en: "A notebook has one **Owner**. Handing it away (**Move**) leaves your hands empty—if you want a duplicate, you explicitly photocopy it (`.clone()`). Or keep ownership and let ten friends read over your shoulder (`&T`), OR hand one friend a pen (`&mut T`) while nobody else reads!",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: নিচের কোডটি কম্পাইল হবে কি না?\n`let mut s = String::from(\"hello\");`\n`let r1 = &s;`\n`println!(\"{r1}\");`\n`let r2 = &mut s;`\n`r2.push_str(\" world\");`",
        en: "Predict first: does this code compile?\n`let mut s = String::from(\"hello\");`\n`let r1 = &s;`\n`println!(\"{r1}\");`\n`let r2 = &mut s;`\n`r2.push_str(\" world\");`",
      },
      answer: {
        bn: "**হ্যাঁ, নির্বিঘ্নে কম্পাইল হবে!** আধুনিক Rust-এর **Non-Lexical Lifetimes (NLL)** অনুযায়ী `r1`-এর বরো `println!(\"{r1}\");` লাইনেই শেষ হয়ে গেছে (তার শেষ ব্যবহারের পর)। তাই `r2 = &mut s` তৈরি হওয়ার সময় কোনো অ্যাক্টিভ `&s` নেই!",
        en: "**Yes, it compiles cleanly!** Thanks to **Non-Lexical Lifetimes (NLL)**, `r1`'s borrow ends at its last use (`println!(\"{r1}\")`), before `r2 = &mut s` begins—so the borrows never overlap.",
      },
    },
    visualizerId: "rust-ownership-move",
    visualizerIntro: {
      bn: "নিচের ইন্টারঅ্যাকটিভ ভিজ্যুয়ালাইজারে সরাসরি দেখো কীভাবে `String`-এর স্ট্যাক হেডার (`ptr`, `len`, `cap`) হিপ বাফারকে পয়েন্ট করে, কীভাবে **Move** পুরোনো ভ্যারিয়েবলকে ইনভ্যালিড করে (`E0382`), এবং কীভাবে `&T` ও `&mut T` বরো-চেকার কাজ করে!",
      en: "Step through the interactive visualizer below to watch a `String`'s stack header (`ptr`, `len`, `cap`) move ownership, invalidate the previous binding (`E0382`), and enforce `&T` vs `&mut T` borrowing rules.",
    },
    codeExample: {
      title: {
        bn: "Copy, Move, `.clone()`, Borrowing (`&T`/`&mut T`) এবং Stale-Free `&str` Slice",
        en: "Copy, Move, `.clone()`, Borrowing (`&T`/`&mut T`), and Stale-Free `&str` Slice",
      },
      description: {
        bn: "একটি সম্পূর্ণ Rust প্রোগ্রামে Ownership-এর সব মূল ধাপ—Move, Clone, Immutable/Mutable Borrow, এবং `first_word` স্লাইস চালিয়ে দেখো।",
        en: "Run a complete Rust program demonstrating stack `Copy`, heap Move, explicit `.clone()`, `&T`/`&mut T` borrows, and the `first_word` `&str` slice pattern.",
      },
      c: {
        code: `// Rust-only Tier 0 lesson.
// See the Rust tab for ownership, borrowing, and slices.`,
        note: {
          bn: "এই লেসনটি সম্পূর্ণ Rust-কেন্দ্রিক। নিচে C/Rust/C# স্ট্রিং ওনারশিপ তুলনা টেবিল দেখো।",
          en: "This lesson focuses exclusively on Rust. See the C/Rust/C# string ownership comparison table below.",
        },
        runCmd: "cargo run",
      },
      rust: {
        code: `fn first_word(text: &str) -> &str {
    let bytes = text.as_bytes();
    for (i, &byte) in bytes.iter().enumerate() {
        if byte == b' ' {
            return &text[..i];
        }
    }
    text
}

fn append_tag(buf: &mut String, tag: &str) {
    buf.push_str(" [");
    buf.push_str(tag);
    buf.push(']');
}

fn main() {
    // 1. Stack Copy: both a and b remain valid
    let a: i32 = 42;
    let b = a;
    println!("Copy types: a={a}, b={b}");

    // 2. Heap Move & explicit deep .clone()
    let s1 = String::from("rustacean");
    let s2 = s1; // ownership moved from s1 -> s2 (s1 is now invalid)
    let mut s3 = s2.clone(); // explicit heap allocation copy
    println!("Moved s2={s2}, cloned s3={s3}");

    // 3. Mutable borrow (&mut String) mutates in place
    append_tag(&mut s3, "tier-0");

    // 4. Slice (&str) borrows a zero-copy view tied to s3
    let head: &str = first_word(&s3);
    println!("Full: '{s3}' | First word slice: '{head}'");
}`,
        note: {
          bn: "`first_word` `&String`-এর বদলে `&str` নেয়—ফলে এটি `String` (`&s3`), স্ট্রিং লিটারাল (`\"hello world\"`), এবং সাব-স্লাইস সবকিছুর ওপর শূন্য কপি খরচে কাজ করে!",
          en: "Because `first_word` accepts `&str` instead of `&String`, it works zero-copy on owned `String` values (via deref coercion), string literals, and sub-slices alike.",
        },
        runCmd: "cargo run",
      },
      csharp: {
        code: `// Rust-only Tier 0 lesson.
// See the Rust tab for ownership, borrowing, and slices.`,
        note: {
          bn: "এই লেসনটি সম্পূর্ণ Rust-কেন্দ্রিক। নিচে C/Rust/C# স্ট্রিং ওনারশিপ তুলনা টেবিল দেখো।",
          en: "This lesson focuses exclusively on Rust. See the C/Rust/C# string ownership comparison table below.",
        },
        runCmd: "cargo run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "হিপ ডেটা অ্যাসাইন করলে Move হয়, Copy নয় (`E0382`)", en: "Heap Values Move by Default, Not Copy (`E0382`)" },
        detail: {
          bn: "`String` বা `Vec<T>` অন্য ভ্যারিয়েবলে অ্যাসাইন বা ফাংশনে ভ্যালু হিসেবে পাঠালে মালিকানা স্থানান্তর (Move) হয়; আসল কপি চাইলে স্পষ্ট `.clone()` ডাকতে হয়।",
          en: "Assigning or passing a `String` by value transfers ownership and invalidates the source; call `.clone()` only when an explicit deep heap copy is intended.",
        },
      },
      {
        title: { bn: "Aliasing XOR Mutability: অসংখ্য `&T` অথবা মাত্র একটি `&mut T`", en: "Aliasing XOR Mutability: Many `&T` OR One `&mut T`" },
        detail: {
          bn: "একই ডেটায় একসাথে দুটি `&mut T` (`E0499`) বা একটি `&T` ও একটি `&mut T` (`E0502`) রাখা নিষিদ্ধ—এভাবেই ডেটা রেস ও ইটারেটর ইনভ্যালিডেশন কম্পাইল টাইমেই শেষ হয়ে যায়।",
          en: "Disallowing simultaneous `&T` + `&mut T` (`E0502`) or two `&mut T` (`E0499`) prevents data races and iterator invalidation at compile time.",
        },
      },
      {
        title: { bn: "ফাংশন প্যারামিটারে `&String`-এর বদলে `&str` নাও", en: "Accept `&str` (and `&[T]`) Instead of `&String` (and `&Vec<T>`)" },
        detail: {
          bn: "স্লাইস (`&str`, `&[T]`) হলো `(ptr, len)` ফ্যাট পয়েন্টার যা স্টেল ইন্ডেক্স বাগ আটকায় এবং শূন্য অ্যালোকেশনে যেকোনো স্ট্রিং বা লিটারাল গ্রহণ করতে পারে।",
          en: "Slices (`&str`, `&[T]`) are borrow-checked `(ptr, len)` fat pointers that eliminate stale-index bugs and accept both owned collections and literals with zero allocation.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "স্ট্রিং মেমোরি মালিকানা ও ফ্রি করা", en: "String Ownership & Deallocation" },
        c: {
          bn: "`char *` ম্যানুয়াল `malloc`/`free`—ভুলে গেলে মেমোরি লিক, দুবার ফ্রি করলে Double Free UB।",
          en: "`char *` with manual `malloc`/`free`—forgetting leaks memory; freeing twice causes Double Free UB.",
        },
        rust: {
          bn: "`String`-এর একক মালিক; স্কোপ শেষে (`}`) কম্পাইলার-জেনারেটেড `Drop` শূন্য GC খরচে মেমোরি ফ্রি করে।",
          en: "`String` has a single owner; compiler-inserted `Drop` frees heap memory deterministically at `}` with zero GC.",
        },
        csharp: {
          bn: "`string` হলো GC-ম্যানেজড হিপ অবজেক্ট; Garbage Collector স্বয়ংক্রিয়ভাবে রিক্লেইম করে, তবে রানটাইম ওভারহেড থাকে।",
          en: "`string` is a GC-managed heap object reclaimed automatically by the .NET GC with runtime pause/memory overhead.",
        },
      },
      {
        label: { bn: "শেয়ারিং ও মিউটেশন নিরাপত্তা", en: "Sharing & Mutation Safety" },
        c: {
          bn: "একাধিক `char *` পয়েন্টার একই বাফার মিউটেট করতে পারে—কোনো কম্পাইল-টাইম অ্যালিয়াসিং গার্ড নেই।",
          en: "Multiple `char *` pointers can alias and mutate the same buffer freely with no compile-time guard.",
        },
        rust: {
          bn: "বরো-চেকার কম্পাইল টাইমেই `&str` (বহু পাঠক) বনাম `&mut String` (একক লেখক) নিয়ম (`E0499`/`E0502`) নিশ্চিত করে।",
          en: "Borrow checker enforces `&str` (many readers) XOR `&mut String` (one writer) at compile time (`E0499`/`E0502`).",
        },
        csharp: {
          bn: "`string` অপরিবর্তনীয় (immutable) হওয়ায় শেয়ার করা নিরাপদ; মিউটেবল `StringBuilder` শেয়ার করলে কম্পাইল-টাইম রেস চেক নেই।",
          en: "`string` is immutable and safe to share; mutable `StringBuilder` lacks compile-time aliasing protection.",
        },
      },
      {
        label: { bn: "সাবস্ট্রিং স্লাইসিং খরচ ও নিরাপত্তা", en: "Substring Slicing Cost & Safety" },
        c: {
          bn: "পয়েন্টার যোগ (`ptr + offset`) শূন্য অ্যালোকেশন, কিন্তু মূল বাফার ফ্রি হলে সাইলেন্ট Dangling Pointer হয়।",
          en: "Pointer arithmetic (`ptr + offset`) allocates nothing but silently dangles if the underlying buffer is freed.",
        },
        rust: {
          bn: "`&s[0..4]` (`&str`) শূন্য অ্যালোকেশন এবং লাইফটাইম-চেকড—মূল `String` ড্রপ বা `clear()` করলে কম্পাইল এরর হয়।",
          en: "`&s[0..4]` (`&str`) is zero-allocation and borrow-checked—clearing or dropping the owner while sliced fails to compile.",
        },
        csharp: {
          bn: "`s.Substring()` নতুন হিপ স্ট্রিং অ্যালোকেট করে; জিরো-কপি চাইলে স্ট্যাক-অনলি `ReadOnlySpan<char>` ব্যবহার করতে হয়।",
          en: "`s.Substring()` allocates a new heap string; zero-copy views require stack-only `ReadOnlySpan<char>`.",
        },
      },
    ],
    quiz: [
      {
        id: "rs-t0-l3-q1",
        question: {
          bn: "`let s1 = String::from(\"dhaka\"); let s2 = s1; println!(\"{s1}\");` কম্পাইল করতে গেলে কী ঘটে এবং কেন?",
          en: "What happens when you compile `let s1 = String::from(\"dhaka\"); let s2 = s1; println!(\"{s1}\");`, and why?",
        },
        options: [
          { bn: "স্বয়ংক্রিয়ভাবে হিপ ডেটা ডিপ-কপি হয়ে `dhaka` প্রিন্ট হয়", en: "It deep-copies the heap buffer automatically and prints `dhaka`" },
          { bn: "কম্পাইল এরর `E0382`: `s1`-এর মালিকানা `s2`-এ Move হয়ে যাওয়ায় `s1` আর ব্যবহার করা যায় না (Double Free ঠেকাতে)", en: "Compile error `E0382`: ownership moved from `s1` to `s2`, invalidating `s1` to prevent a double free" },
          { bn: "রানটাইমে নাল পয়েন্টার এক্সেপশন হয়", en: "A runtime null pointer exception occurs" },
          { bn: "শুধু `s2` ফাঁকা স্ট্রিং হয়ে যায়", en: "`s2` becomes an empty string while `s1` stays valid" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`String` `Copy` নয়; `s2 = s1` স্ট্যাক হেডার Move করে `s1`-কে ইনভ্যালিড করে দেয় যাতে স্কোপ শেষে একই হিপ বাফার দুবার ফ্রি না হয়।",
          en: "`String` does not implement `Copy`; moving `s1` into `s2` invalidates `s1` so the heap allocation is freed exactly once when `s2` drops.",
        },
      },
      {
        id: "rs-t0-l3-q2",
        question: {
          bn: "নিচের কোন টাইপটি `Copy` ইমপ্লিমেন্ট করে, তাই অ্যাসাইন করলেও মূল ভ্যারিয়েবল বৈধ থাকে?",
          en: "Which of the following types implements `Copy`, so assigning it to another variable leaves the original valid?",
        },
        options: [
          { bn: "`String`", en: "`String`" },
          { bn: "`Vec<i32>`", en: "`Vec<i32>`" },
          { bn: "`(i32, bool)`", en: "`(i32, bool)`" },
          { bn: "`(i32, String)`", en: "`(i32, String)`" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "একটি টিউপলের সব উপাদান `Copy` হলে (`i32` ও `bool`) টিউপলটিও `Copy` হয়। কিন্তু `(i32, String)`-এ হিপ-মালিক `String` থাকায় তা `Copy` নয়—Move হয়।",
          en: "A tuple implements `Copy` only if all of its elements implement `Copy`. `(i32, bool)` is `Copy`, whereas `(i32, String)` moves because `String` owns heap memory.",
        },
      },
      {
        id: "rs-t0-l3-q3",
        question: {
          bn: "একই স্কোপে `let mut s = String::from(\"hi\"); let r1 = &s; let r2 = &mut s; println!(\"{r1} {r2}\");` লিখলে কোন নিয়ম ভঙ্গ হয়?",
          en: "Which borrowing rule does `let mut s = String::from(\"hi\"); let r1 = &s; let r2 = &mut s; println!(\"{r1} {r2}\");` violate?",
        },
        options: [
          { bn: "কোনো নিয়ম ভঙ্গ হয় না, এটি বৈধ Rust", en: "No rule is violated; it compiles cleanly" },
          { bn: "Aliasing XOR Mutability (`E0502`): অ্যাক্টিভ ইমিউটেবল রেফারেন্স (`&s`) থাকা অবস্থায় মিউটেবল রেফারেন্স (`&mut s`) নেওয়া যায় না", en: "Aliasing XOR Mutability (`E0502`): you cannot borrow `s` as mutable while an immutable borrow is still active" },
          { bn: "`String`-এর কোনো রেফারেন্স নেওয়া যায় না", en: "`String` cannot be borrowed" },
          { bn: "`println!` দুটি ভ্যারিয়েবল প্রিন্ট করতে পারে না", en: "`println!` cannot format two references" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`r1` যদি পরেও ব্যবহৃত হয়, তবে `r2` দিয়ে `s` বদলে দিলে (যেমন রিঅ্যালোকেট হলে) `r1` ভুল মেমোরি দেখতে পারত—তাই কম্পাইলার `E0502` দিয়ে এটি আটকে দেয়।",
          en: "Mutating `s` through `r2` could reallocate its heap buffer while `r1` still points to the old memory, so the borrow checker rejects it with `E0502`.",
        },
      },
      {
        id: "rs-t0-l3-q4",
        question: {
          bn: "`first_word` ফাংশনটি `usize` ইন্ডেক্স ফেরত দেওয়ার বদলে `&str` স্লাইস ফেরত দিলে কোন বাগটি কম্পাইল টাইমেই ধরা পড়ে?",
          en: "When `first_word` returns a `&str` slice instead of a `usize` index, which classic bug becomes a compile-time error?",
        },
        options: [
          { bn: "স্লাইসটি ব্যবহার করার আগেই মূল স্ট্রিং `s.clear()` করে ফেললে `E0502` এরর ধরে স্টেল ইন্ডেক্স বাগ আটকায়", en: "Calling `s.clear()` before using the returned slice triggers `E0502`, preventing stale-index bugs" },
          { bn: "স্ট্রিংয়ের বানান ভুল অটোমেটিক ঠিক হয়ে যায়", en: "Spelling mistakes in the string are fixed automatically" },
          { bn: "এটি স্ট্রিংটিকে হিপে নতুন করে কপি করে ফেলে", en: "It deep-copies the string onto the heap" },
          { bn: "এটি ফাংশনকে `unsafe` বানিয়ে দেয়", en: "It marks the function as `unsafe`" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "`&str` স্লাইসটি মূল `String`-এর ওপর একটি ইমিউটেবল বরো ধরে রাখে। ফলে স্লাইস ব্যবহারের আগে `s.clear()` (যার `&mut self` লাগে) ডাকলেই কম্পাইলার `E0502` এরর দেয়!",
          en: "The returned `&str` keeps an immutable borrow of `s` active, so calling `s.clear()` (which requires `&mut s`) before using the slice is rejected at compile time with `E0502`.",
        },
      },
      {
        id: "rs-t0-l3-q5",
        question: {
          bn: "একটি ফাংশন থেকে লোকাল ভ্যারিয়েবলের রেফারেন্স ফেরত দেওয়া (`fn dangle() -> &String { let s = String::from(\"hi\"); &s }`) কেন কম্পাইল হয় না?",
          en: "Why does returning a reference to a local variable (`fn dangle() -> &String { let s = String::from(\"hi\"); &s }`) fail to compile?",
        },
        options: [
          { bn: "ফাংশন কখনো রেফারেন্স ফেরত দিতে পারে না", en: "Rust functions can never return references" },
          { bn: "ফাংশন শেষেই `s` ড্রপ হয়ে যাবে, তাই `&s` একটি Dangling Reference হয়ে যেত—বরো-চেকার এটি নিষিদ্ধ করে", en: "`s` is dropped at the end of the function, so `&s` would be a dangling reference—which Rust rejects at compile time" },
          { bn: "`String::from` ফাংশনের ভেতর কাজ করে না", en: "`String::from` cannot be called inside helper functions" },
          { bn: "রিটার্ন করার আগে `.clone()` কল করা বাধ্যতামূলক", en: "Calling `.clone()` is mandatory on every return" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "লোকাল `s` ফাংশনের শেষে ডিলকেট হয়ে যায়। সমাধান হলো রেফারেন্স না পাঠিয়ে সরাসরি মালিকানা (`-> String`) রিটার্ন করা, যাতে ভ্যালুটি কলারের কাছে Move হয়।",
          en: "Local `s` is deallocated when `dangle` exits. Returning the owned `String` directly (`-> String`) moves ownership cleanly to the caller.",
        },
      },
    ],
    furtherReading: [
      {
        title: "The Rust Programming Language — Ch. 4.1: What Is Ownership?",
        author: "Steve Klabnik & Carol Nichols",
        section: { bn: "৩টি Ownership নিয়ম, Stack বনাম Heap, Move ও Clone", en: "The 3 ownership rules, stack vs heap, Move, and Clone" },
        isFree: true,
        url: "https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html",
      },
      {
        title: "The Rust Programming Language — Ch. 4.2: References and Borrowing",
        author: "Steve Klabnik & Carol Nichols",
        section: { bn: "`&T`, `&mut T`, Aliasing XOR Mutability এবং Dangling References", en: "Immutable & mutable references, borrowing rules, and preventing dangling pointers" },
        isFree: true,
        url: "https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html",
      },
      {
        title: "The Rust Programming Language — Ch. 4.3: The Slice Type",
        author: "Steve Klabnik & Carol Nichols",
        section: { bn: "`&str` স্ট্রিং স্লাইস, `first_word` এবং `&[T]` স্লাইস", en: "String slices `&str`, the `first_word` problem, and array slices `&[T]`" },
        isFree: true,
        url: "https://doc.rust-lang.org/book/ch04-03-slices.html",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "Ownership ও Borrowing বোঝার ৫টি স্তম্ভ",
          en: "Five Pillars of Rust Ownership & Borrowing",
        },
        intro: {
          bn: "এই ৫টি শব্দ একবার সঠিকভাবে মনের মধ্যে গেঁথে নিলে Rust-এর বরো-চেকার আর কখনো রহস্যময় মনে হবে না।",
          en: "Once these five terms click, Rust's borrow checker stops feeling mysterious and starts feeling like a superpower.",
        },
        terms: [
          {
            term: "Ownership",
            meaning: {
              bn: "প্রতিটি ভ্যালুর একক মালিকানা ব্যবস্থা—মালিক স্কোপ ছাড়লেই মেমোরি স্বয়ংক্রিয়ভাবে ফ্রি (`Drop`) হয়।",
              en: "Rust's single-owner memory discipline where values are deterministically dropped the moment their owner leaves scope.",
            },
          },
          {
            term: "Move",
            meaning: {
              bn: "`String`-এর মতো হিপ-মালিক ডেটার মালিকানা এক ভ্যারিয়েবল থেকে আরেকটিতে স্থানান্তর; পুরোনো ভ্যারিয়েবল অকার্যকর হয়ে যায়।",
              en: "Transferring ownership of a non-`Copy` value (such as `String`) to a new binding or function, invalidating the source.",
            },
          },
          {
            term: "Copy vs Clone",
            meaning: {
              bn: "`Copy` হলো স্বয়ংক্রিয় সস্তা স্ট্যাক বিট-কপি (`i32`, `bool`), আর `.clone()` হলো স্পষ্ট ও সম্ভবত ব্যয়বহুল ডিপ হিপ কপি।",
              en: "`Copy` performs implicit cheap bitwise stack duplication (`i32`, `bool`); `.clone()` signals an explicit, potentially heap-allocating deep copy.",
            },
          },
          {
            term: "Borrowing (&T / &mut T)",
            meaning: {
              bn: "মালিকানা না নিয়েই ভ্যালুর রেফারেন্স ধার নেওয়া—`&T` দিয়ে পড়া যায়, `&mut T` দিয়ে এককভাবে পরিবর্তন করা যায়।",
              en: "Creating references without taking ownership: `&T` allows shared reading and `&mut T` grants exclusive mutation.",
            },
          },
          {
            term: "Slice (&str / &[T])",
            meaning: {
              bn: "একটি `(ptr, len)` ফ্যাট পয়েন্টার যা কোনো স্ট্রিং বা অ্যারের নির্দিষ্ট অংশকে মালিকানা ছাড়াই নিরাপদে ধার নেয়।",
              en: "A `(ptr, len)` fat pointer borrowing a contiguous subsequence of a `String` or array/vector without copying.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "প্রথম চেষ্টা: Move হয়ে যাওয়া `String` আবার ব্যবহার করা → `E0382`",
          en: "First Attempt: Using a `String` After Moving It → `E0382`",
        },
        intro: {
          bn: "একটি `String` ফাংশনে পাস করে আবার `main()`-এ প্রিন্ট করতে গেলেই নতুন Rust ডেভেলপাররা তাদের প্রথম বিখ্যাত `E0382` এরর দেখে!",
          en: "Passing a `String` by value to a helper function and then printing it in `main()` produces every Rustacean's first famous `E0382` error.",
        },
        lang: "rust",
        code: `fn print_len(s: String) {
    println!("Length is {}", s.len());
}

fn main() {
    let title = String::from("Rust Ownership");
    print_len(title);
    println!("Title again: {title}");
}`,
        output: `error[E0382]: borrow of moved value: \`title\`
 --> src/main.rs:8:29
  |
6 |     let title = String::from("Rust Ownership");
  |         ----- move occurs because \`title\` has type \`String\`, which does not implement the \`Copy\` trait
7 |     print_len(title);
  |               ----- value moved here
8 |     println!("Title again: {title}");
  |                             ^^^^^ value borrowed here after move`,
        whyItFailed: [
          {
            bn: "`print_len(title)` কল করার সময় `title`-এর মালিকানা ফাংশনের প্যারামিটার `s`-এ Move হয়ে গেছে।",
            en: "Passing `title` by value moved ownership into `print_len`'s parameter `s`.",
          },
          {
            bn: "`print_len` শেষ হওয়ার সাথে সাথেই `s` ড্রপ হয়ে হিপ মেমোরি ফ্রি করে দিয়েছে—তাই ৮ নম্বর লাইনে `title` পড়া হলে সেটি Use-After-Free হতো!",
            en: "When `print_len` returned, `s` was dropped and freed the heap buffer—reading `title` on line 8 would be a use-after-free bug!",
          },
          {
            bn: "সমাধান খুব সহজ: `print_len(s: &str)` লিখে শুধু রেফারেন্স ধার দাও (`print_len(&title)`), মালিকানা `main()`-এর কাছেই থাকুক!",
            en: "Fix it by borrowing instead of moving: change the signature to `fn print_len(s: &str)` and call `print_len(&title)`.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: ফাংশন সিগনেচার এবং ৩টি Ownership নিয়ম (Deterministic `Drop`)",
            en: "Step 1: Function Signatures and the 3 Ownership Rules (Deterministic `Drop`)",
          },
          explain: {
            bn: "Rust ফাংশনে প্রতিটি প্যারামিটারের টাইপ লেখা বাধ্যতামূলক, আর রিটার্ন টাইপ `->` দিয়ে লিখতে হয়। মালিক ভ্যারিয়েবল স্কোপের `}` ছুঁলেই তার মেমোরি সাথে সাথে ফ্রি হয়।",
            en: "Rust requires explicit parameter types and `-> ReturnType` on functions. The moment an owning variable reaches the closing `}` of its scope, Rust runs `Drop` immediately.",
          },
          lang: "rust",
          code: `fn build_greeting(name: &str) -> String {
    let mut msg = String::from("Welcome, ");
    msg.push_str(name);
    msg // ownership moves OUT to the caller
}

fn main() {
    {
        let greeting = build_greeting("Nadia");
        println!("{greeting}");
    } // greeting is deterministically dropped & freed right here!
    println!("Scope exited cleanly.");
}`,
          output: `Welcome, Nadia
Scope exited cleanly.`,
          breakdown: [
            {
              bn: "`build_greeting` নতুন `String` তৈরি করে সরাসরি রিটার্ন করছে—কোনো কপি ছাড়াই মালিকানা `greeting`-এ Move হয়।",
              en: "Returning `msg` transfers ownership out to the caller with zero heap copies.",
            },
            {
              bn: "ভেতরের ব্লকের `}`-এ `greeting` স্বয়ংক্রিয়ভাবে `drop` হয়—C-এর মতো `free()` ভুলে যাওয়ার সুযোগ নেই, আবার GC-র জন্য অপেক্ষাও করতে হয় না।",
              en: "At the inner `}`, `greeting` is freed deterministically—no manual `free()` to forget and no GC pause.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: স্ট্যাক `Copy` বনাম হিপ `Move` এবং স্পষ্ট `.clone()`",
            en: "Step 2: Stack `Copy` vs Heap `Move` and Explicit `.clone()`",
          },
          explain: {
            bn: "স্ট্যাকে থাকা `i32` বা `(i32, bool)` অ্যাসাইনে `Copy` হয়, কিন্তু হিপ বাফারের মালিক `String` অ্যাসাইনে **Move** হয়। সত্যিই দ্বিতীয় হিপ কপি লাগলে `.clone()` ডাকো।",
            en: "Fixed-size stack types like `i32` copy implicitly, whereas heap-owning `String` moves ownership. Call `.clone()` when you genuinely want a second heap buffer.",
          },
          lang: "rust",
          code: `fn main() {
    // Stack Copy: both x and y stay valid
    let x = 100;
    let y = x;
    println!("Stack Copy -> x={x}, y={y}");

    // Heap Move: s1 moves header (ptr, len, cap) to s2
    let s1 = String::from("heap-data");
    let s2 = s1;
    // s1 cannot be used here!

    // Explicit deep heap copy:
    let s3 = s2.clone();
    println!("Heap -> s2={s2}, s3={s3}");
}`,
          output: `Stack Copy -> x=100, y=100
Heap -> s2=heap-data, s3=heap-data`,
          breakdown: [
            {
              bn: "`String` স্ট্যাকে মাত্র ২৪ বাইট (৬৪-বিট CPU-তে `ptr`, `len`, `capacity`) এবং আসল টেক্সট হিপে রাখে।",
              en: "On 64-bit CPUs, a `String` is a 24-byte stack header (`ptr`, `len`, `capacity`) pointing to a heap byte buffer.",
            },
            {
              bn: "Rust কখনোই তোমার অজান্তে দামি ডিপ-কপি করে না—কোডে `.clone()` দেখলেই বোঝা যায় এখানে হিপ অ্যালোকেশন হচ্ছে।",
              en: "Rust never performs silent deep heap copies—seeing `.clone()` makes allocation cost explicit in code review.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: References ও Borrowing (`&T` বনাম `&mut T` এবং NLL)",
            en: "Step 3: References & Borrowing (`&T` vs `&mut T` and Non-Lexical Lifetimes)",
          },
          explain: {
            bn: "একই সময়ে যত খুশি `&T` (শেয়ার্ড রিড) রাখা যায়, কিন্তু `&mut T` (এক্সক্লুসিভ রাইট) কেবল একটিই থাকতে পারে। আর রেফারেন্সের শেষ ব্যবহারের পরপরই তার বরো শেষ হয়ে যায় (NLL)।",
            en: "Hold as many `&T` readers as you want simultaneously, OR one exclusive `&mut T` writer. Non-Lexical Lifetimes end each borrow right after its final use.",
          },
          lang: "rust",
          code: `fn main() {
    let mut note = String::from("Rust");

    // Multiple simultaneous immutable borrows are allowed:
    let r1 = &note;
    let r2 = &note;
    println!("Readers: {r1} & {r2}");
    // r1 and r2 are never used again -> immutable borrows END here!

    // Now an exclusive mutable borrow is completely legal:
    let w = &mut note;
    w.push_str(" Borrow Checker");
    println!("After edit: {w}");
}`,
          output: `Readers: Rust & Rust
After edit: Rust Borrow Checker`,
          breakdown: [
            {
              bn: "`r1` ও `r2` শেষবার `println!`-এ ব্যবহৃত হয়েছে, তাই পরের লাইনে `&mut note` নেওয়ার সময় কোনো অ্যালিয়াসিং সংঘাত নেই।",
              en: "Because `r1` and `r2` are last used in `println!`, their borrows finish before `w = &mut note` starts.",
            },
            {
              bn: "যদি `w` বানানোর পর আবার `r1` ব্যবহার করার চেষ্টা করতে, তবে সাথে সাথে `E0502` কম্পাইল এরর আসত।",
              en: "If you tried reading `r1` after creating `w`, the compiler would immediately raise `E0502`.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: Slices (`&str` ও `&[T]`)—Stale-Index বাগকে চিরতরে বিদায়",
            en: "Step 4: Slices (`&str` & `&[T]`)—Eliminating Stale-Index Bugs Forever",
          },
          explain: {
            bn: "একটি স্ট্রিং বা অ্যারের আংশিক ভিউ নিতে স্লাইস (`&s[0..4]`, `&nums[1..3]`) ব্যবহার করো। স্লাইস মূল ডেটার ওপর বরো ধরে রাখে, ফলে মূল ডেটা মুছে ফেললে কম্পাইলার সাথে সাথেই বাগ ধরে ফেলে!",
            en: "Slices (`&s[0..4]`, `&nums[1..3]`) borrow a window directly from the owner. Because the borrow ties the slice to the underlying data, clearing or mutating the owner while a slice is live is rejected at compile time.",
          },
          lang: "rust",
          code: `fn first_word(s: &str) -> &str {
    for (i, b) in s.bytes().enumerate() {
        if b == b' ' {
            return &s[..i];
        }
    }
    s
}

fn main() {
    let sentence = String::from("zero cost abstractions");
    let word = first_word(&sentence);
    println!("First word: {word}");

    let nums = [10, 20, 30, 40, 50];
    let middle: &[i32] = &nums[1..4];
    println!("Array slice: {:?}", middle);
}`,
          output: `First word: zero
Array slice: [20, 30, 40]`,
          breakdown: [
            {
              bn: "`&s[..i]` মানে ইনডেক্স `0` থেকে `i`-এর আগ পর্যন্ত একটি জিরো-কপি `&str` স্লাইস (বাইট ইন্ডেক্স অবশ্যই বৈধ UTF-8 বাউন্ডারিতে হতে হবে)।",
              en: "`&s[..i]` creates a zero-copy `&str` slice from byte `0` up to `i` (byte indices must fall on valid UTF-8 character boundaries).",
            },
            {
              bn: "`&nums[1..4]`-এর টাইপ `&[i32]`—এটি ফিক্সড অ্যারে `[i32; 5]` এবং ডাইনামিক `Vec<i32>` দুটোর সাথেই একই ফাংশনে কাজ করে!",
              en: "`&nums[1..4]` has type `&[i32]`, letting one function work seamlessly on both fixed arrays and `Vec<i32>`.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "সতর্কতা: `&T`, `&mut T`, `*r` এবং `&s[a..b]` চিহ্নগুলো গুলিয়ে ফেলো না!",
          en: "Watch Out: `&T`, `&mut T`, `*r`, and `&s[a..b]`",
        },
        items: [
          {
            symbol: "&x",
            context: { bn: "ইমিউটেবল বরো (Shared Reference)", en: "Immutable borrow (shared reference)" },
            meaning: {
              bn: "মালিকানা না নিয়েই `x` পড়ার রেফারেন্স তৈরি করে; একসাথে অনেকগুলো `&x` থাকতে পারে।",
              en: "Creates a read-only reference without moving `x`; many `&x` references can coexist.",
            },
          },
          {
            symbol: "&mut x",
            context: { bn: "মিউটেবল বরো (Exclusive Reference)", en: "Mutable borrow (exclusive reference)" },
            meaning: {
              bn: "`x` পরিবর্তনের একক অধিকার নেয় (`x` নিজেও `mut` হতে হবে); এক সময়ে কেবল একটিই অনুমোদিত।",
              en: "Grants exclusive read/write access to a `mut` binding; only one active `&mut x` is allowed at a time.",
            },
          },
          {
            symbol: "*r",
            context: { bn: "ডিরেফারেন্স (Dereference)", en: "Dereference operator" },
            meaning: {
              bn: "রেফারেন্সের পেছনে থাকা আসল মানটি অ্যাক্সেস বা আপডেট করতে (`*r += 1;`) ব্যবহৃত হয়।",
              en: "Follows a reference to read or update the pointed-to value (e.g., `*r += 1;`).",
            },
          },
          {
            symbol: "&s[start..end]",
            context: { bn: "স্লাইস সিনট্যাক্স", en: "Slice range syntax" },
            meaning: {
              bn: "স্ট্রিং বা অ্যারের `[start, end)` অংশের ওপর জিরো-কপি ফ্যাট-পয়েন্টার ভিউ (`&str` বা `&[T]`)।",
              en: "Creates a zero-copy fat-pointer view (`&str` or `&[T]`) covering `[start, end)`.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "String::from(\"hi\")",
          type: "String",
          value: "owned heap buffer",
          explanation: {
            bn: "হিপে পরিবর্তনযোগ্য UTF-8 বাফার অ্যালোকেট করে; স্ট্যাকে `(ptr, len, cap)` হেডার থাকে।",
            en: "Allocates a growable, owned UTF-8 buffer on the heap with a 3-word stack header.",
          },
        },
        {
          expr: "\"hi\"",
          type: "&'static str",
          value: "string literal slice",
          explanation: {
            bn: "বাইনারির রিড-অনলি মেমোরিতে থাকা অপরিবর্তনীয় স্ট্রিং স্লাইস—পুরো প্রোগ্রামজুড়ে বৈধ থাকে।",
            en: "An immutable string slice baked directly into the binary's read-only data segment.",
          },
        },
        {
          expr: "&mut score",
          type: "&mut i32",
          value: "exclusive mutable ref",
          explanation: {
            bn: "কোনো ফাংশনকে `score`-এর মান সরাসরি বদলানোর একক অনুমতি দেয়, মালিকানা না নিয়েই।",
            en: "Gives a callee exclusive permission to mutate `score` in place without transferring ownership.",
          },
        },
        {
          expr: "&nums[1..3]",
          type: "&[i32]",
          value: "(ptr + 4B, len = 2)",
          explanation: {
            bn: "অ্যারের ২য় ও ৩য় উপাদান নির্দেশকারী জিরো-কপি স্লাইস—কোনো হিপ অ্যালোকেশন নেই।",
            en: "Zero-copy slice pointing to the 2nd and 3rd elements with length 2—zero heap allocation.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "স্ট্যাক, হিপ ও বরো-চেকারের যৌথ নৃত্য: Move → Borrow → Drop",
        en: "Stack, Heap & Borrow Checker in Action: Move → Borrow → Drop",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: Move হওয়ার পর পুরোনো ভ্যারিয়েবল ব্যবহার → `E0382`",
            en: "Trap 1: Use After Move → `E0382`",
          },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `fn main() {
    let s1 = String::from("hello");
    let s2 = s1;
    println!("s1 = {s1}, s2 = {s2}");
}`,
          errorOutput: `error[E0382]: borrow of moved value: \`s1\`
 --> src/main.rs:4:20
  |
2 |     let s1 = String::from("hello");
  |         -- move occurs because \`s1\` has type \`String\`, which does not implement the \`Copy\` trait
3 |     let s2 = s1;
  |              -- value moved here
4 |     println!("s1 = {s1}, s2 = {s2}");
  |                    ^^^^ value borrowed here after move`,
          correctCode: `fn main() {
    let s1 = String::from("hello");
    let s2 = &s1; // borrow instead of moving (or use s1.clone() if a copy is needed)
    println!("s1 = {s1}, s2 = {s2}");
}`,
          explanation: {
            bn: "যদি শুধু পড়তে হয় তবে `&s1` ধার নাও; আর সত্যিই দুটি স্বাধীন `String` লাগলে `s1.clone()` ব্যবহার করো।",
            en: "Borrow with `&s1` if you only need read access, or call `s1.clone()` if you truly need two independent owned strings.",
          },
        },
        {
          title: {
            bn: "Trap 2: ইমিউটেবল স্লাইস জীবিত থাকতে `s.clear()` (`&mut`) কল → `E0502`",
            en: "Trap 2: Mutating While an Immutable Slice Is Active → `E0502`",
          },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `fn main() {
    let mut s = String::from("hello world");
    let word = &s[0..5];
    s.clear();
    println!("word: {word}");
}`,
          errorOutput: `error[E0502]: cannot borrow \`s\` as mutable because it is also borrowed as immutable
 --> src/main.rs:4:5
  |
3 |     let word = &s[0..5];
  |                 - immutable borrow occurs here
4 |     s.clear();
  |     ^^^^^^^^^ mutable borrow occurs here
5 |     println!("word: {word}");
  |                     ------ immutable borrow later used here`,
          correctCode: `fn main() {
    let mut s = String::from("hello world");
    let word = &s[0..5];
    println!("word: {word}");
    s.clear(); // safe now: word's borrow already ended!
}`,
          explanation: {
            bn: "`word` প্রিন্ট করার আগেই `s.clear()` ডাকলে `word` ফ্রি/খালি বাফারের দিকে পয়েন্ট করত। আগে `word` ব্যবহার শেষ করে তবেই `s.clear()` ডাকো।",
            en: "Finish using the immutable slice `word` before calling `s.clear()`, so the immutable and mutable borrows never overlap.",
          },
        },
        {
          title: {
            bn: "Trap 3: একই সময়ে দুটি মিউটেবল রেফারেন্স (`&mut`) নেওয়া → `E0499`",
            en: "Trap 3: Two Simultaneous Mutable Borrows → `E0499`",
          },
          severity: "compile-error",
          lang: "rust",
          incorrectCode: `fn main() {
    let mut text = String::from("data");
    let r1 = &mut text;
    let r2 = &mut text;
    println!("{r1}, {r2}");
}`,
          errorOutput: `error[E0499]: cannot borrow \`text\` as mutable more than once at a time
 --> src/main.rs:4:14
  |
3 |     let r1 = &mut text;
  |              --------- first mutable borrow occurs here
4 |     let r2 = &mut text;
  |              ^^^^^^^^^ second mutable borrow occurs here
5 |     println!("{r1}, {r2}");
  |               ---- first borrow later used here`,
          correctCode: `fn main() {
    let mut text = String::from("data");
    {
        let r1 = &mut text;
        r1.push_str("-v1");
    } // r1 ends here
    let r2 = &mut text;
    r2.push_str("-v2");
    println!("{r2}");
}`,
          explanation: {
            bn: "একই ডেটায় একসাথে দুটি মিউটেবল পয়েন্টার থাকলে ডেটা রেস ও ইনভ্যালিড মেমোরি অ্যাক্সেস হতে পারে। প্রথম `&mut` ব্যবহারের পর দ্বিতীয়টি নাও।",
            en: "Rust forbids two live `&mut` references to the same value simultaneously to prevent data races. End the first mutable borrow before creating the next.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "ইঞ্জিনিয়ারিং ডিপ-ডাইভ: Deref Coercion (`&String` → `&str`) ও Zero-Cost Safety",
          en: "Engineering Deep Dive: Deref Coercion (`&String` → `&str`) & Zero-Cost Safety",
        },
        intro: {
          bn: "অভিজ্ঞ Rust ডেভেলপাররা কীভাবে অযথা `.clone()` এড়িয়ে পরিষ্কার ও দ্রুত API ডিজাইন করেন, তার দুটি মূল কৌশল দেখে নাও।",
          en: "Two essential habits that keep idiomatic Rust APIs ergonomic, flexible, and free of unnecessary `.clone()` calls.",
        },
        blocks: [
          {
            title: {
              bn: "১. ফাংশন প্যারামিটারে কখনোই `&String` বা `&Vec<T>` নিও না",
              en: "1. Prefer `&str` and `&[T]` Over `&String` and `&Vec<T>` in Function Parameters",
            },
            body: {
              bn: "যদি তোমার ফাংশন `fn analyze(s: &String)` চায়, তবে কেউ স্ট্রিং লিটারাল `analyze(\"hello\")` বা স্লাইস `analyze(&text[0..5])` পাঠাতে পারবে না। কিন্তু `fn analyze(s: &str)` লিখলে Rust-এর **Deref Coercion** স্বয়ংক্রিয়ভাবে `&String`-কেও `&str`-এ রূপান্তর করে দেয়—একই নিয়ম `&Vec<T>` বনাম `&[T]`-এর ক্ষেত্রেও প্রযোজ্য!",
              en: "Taking `&String` forces callers to allocate an owned `String` even for literals. Taking `&str` accepts literals, slices, and `&String` automatically via Deref Coercion—and the exact same rule applies to `&[T]` vs `&Vec<T>`.",
            },
          },
          {
            title: {
              bn: "২. বরো-চেকিংয়ের রানটাইম খরচ ঠিক `0` বাইট ও `0` CPU সাইকেল",
              en: "2. Zero Bytes and Zero CPU Cycles at Runtime",
            },
            body: {
              bn: "কম্পাইল হয়ে যাওয়ার পর মেশিন কোডে `&T` আর `&mut T` দুটোই সাধারণ CPU পয়েন্টার! মালিকানা, Move, আর অ্যালিয়াসিং চেক—সবকিছু কম্পাইল টাইমেই শেষ হয়ে যায়, এমনকি LLVM `noalias` অপ্টিমাইজেশনের মাধ্যমে `&mut T` আরও দ্রুত কোড তৈরি করতে সাহায্য করে।",
              en: "In the compiled machine code, `&T` and `&mut T` are plain pointers. All ownership and aliasing proofs vanish after compilation—and `&mut T` even unlocks LLVM `noalias` optimizations that C pointers rarely guarantee!",
            },
            lang: "rust",
            code: `// Idiomatic API: accepts &String, &str literals, and sub-slices!
fn is_health_path(path: &str) -> bool {
    path == "/health" || path.starts_with("/health/")
}`,
          },
        ],
        checklist: [
          {
            bn: "ডেটা শুধু পড়ার জন্য ফাংশনে পাঠাতে ভ্যালু Move না করে `&T`, `&str`, বা `&[T]` ধার দাও।",
            en: "Borrow with `&T`, `&str`, or `&[T]` for read-only parameters instead of moving ownership.",
          },
          {
            bn: "কম্পাইলার `E0382` দিলে সাথে সাথে `.clone()` না বসিয়ে আগে ভাবো—রেফারেন্স (`&`) দিলেই কি কাজ চলে?",
            en: "Before reaching for `.clone()` to silence `E0382`, check whether borrowing (`&`) solves it cleanly.",
          },
          {
            bn: "`E0502` বা `E0499` এলে প্রতিটি রেফারেন্সের *শেষ ব্যবহার* খুঁজে বের করে ইমিউটেবল ও মিউটেবল ধাপ আলাদা করো।",
            en: "Resolve `E0502`/`E0499` by ordering reads before writes so immutable and mutable borrow lifetimes do not overlap.",
          },
          {
            bn: "স্ট্রিং বা অ্যারের অংশ ফেরত দিতে `usize` ইন্ডেক্সের বদলে সবসময় `&str` বা `&[T]` স্লাইস ব্যবহার করো।",
            en: "Return `&str` or `&[T]` slices instead of raw `usize` indices so the compiler prevents stale-index bugs.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: Zero-Copy Log Line Parser ও In-Place Tag Appender",
          en: "Mini Challenge: Zero-Copy Log Line Parser & In-Place Tag Appender",
        },
        prompt: {
          bn: "দুটি ফাংশন লেখো: (১) `fn log_level(line: &str) -> &str` যা লগ লাইনের প্রথম স্পেসের আগের অংশ (যেমন `\"ERROR\"` বা `\"INFO\"`) জিরো-কপি `&str` স্লাইস হিসেবে ফেরত দেয়, এবং (২) `fn mark_checked(entry: &mut String)` যা মূল স্ট্রিংয়ের শেষে `\" [ok]\"` যোগ করে। `main()`-এ আগে `log_level` প্রিন্ট করে তারপর `mark_checked` চালিয়ে দেখাও কীভাবে বরো সংঘাত এড়ানো যায়!",
          en: "Write two functions: (1) `fn log_level(line: &str) -> &str` returning the zero-copy slice before the first space (e.g. `\"ERROR\"`), and (2) `fn mark_checked(entry: &mut String)` appending `\" [ok]\"` in place. In `main()`, print the level slice before mutating the `String` to avoid `E0502`.",
        },
        hint: {
          bn: "`log_level`-এর ফেরত দেওয়া `&str` প্রিন্ট শেষ হওয়ার পরেই `mark_checked(&mut entry)` কল করো, যাতে `&entry` ও `&mut entry` ওভারল্যাপ না করে।",
          en: "Finish printing the `&str` returned by `log_level(&entry)` before calling `mark_checked(&mut entry)` so the borrows stay disjoint.",
        },
        lang: "rust",
        sampleSolution: `fn log_level(line: &str) -> &str {
    for (i, b) in line.bytes().enumerate() {
        if b == b' ' {
            return &line[..i];
        }
    }
    line
}

fn mark_checked(entry: &mut String) {
    entry.push_str(" [ok]");
}

fn main() {
    let mut entry = String::from("ERROR disk space low");
    let level = log_level(&entry);
    println!("Detected level: {level}");
    // Immutable borrow 'level' ends here!

    mark_checked(&mut entry);
    println!("Updated entry:  {entry}");
}`,
      },
      nextBridge: {
        text: {
          bn: "তুমি Rust-এর সবচেয়ে বড় ধাপ—Ownership, Borrowing এবং Slices—জয় করে ফেলেছ! এবার এই নিরাপত্তার ওপর দাঁড়িয়ে চলো নিজের কাস্টম ডেটা টাইপ বানাই: **`struct`, `impl` মেথড, Algebraic `enum`, এবং `Option<T>` দিয়ে `null` বাগকে চিরতরে বিদায়!**",
          en: "You have conquered Rust's core pillar—Ownership, Borrowing, and Slices! Next, build expressive custom domain types with `struct`, `impl` methods, algebraic `enum`, and `Option<T>` that eliminates `null` bugs forever.",
        },
        nextSlug: "rust-structs-methods-enums",
        nextTitle: {
          bn: "Structs, `impl` মেথড, Algebraic Enums ও `Option<T>`",
          en: "Structs, `impl` Methods, Algebraic Enums & `Option<T>`",
        },
      },
    },
  },
];
