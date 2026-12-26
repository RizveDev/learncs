import type { LessonData } from "@/types/content";

export const CSHARP_TIER0_LESSONS: LessonData[] = [
  // =========================================================================
  // LESSON 1: csharp-setup-hello-world
  // =========================================================================
  {
    slug: "csharp-setup-hello-world",
    stageId: 1,
    order: 1,
    codeMode: "csharp-only",
    csharpCurriculumTier: 0,
    title: {
      bn: "C# ও .NET CLI সেটআপ এবং প্রথম প্রোগ্রাম",
      en: "C# & .NET CLI Setup and Your First Program",
    },
    shortTitle: {
      bn: ".NET সেটআপ ও Hello World",
      en: ".NET Setup & Hello World",
    },
    summary: {
      bn: ".NET SDK ইনস্টলেশন, `dotnet` CLI কমান্ড (`new`, `build`, `run`), `.csproj` ফাইলের ভূমিকা, আধুনিক Top-Level Statements বনাম ক্লাসিক `Main`, এবং `Console.WriteLine` ও কমেন্ট লেখার সঠিক নিয়ম।",
      en: "Install the .NET SDK, drive projects from the `dotnet` CLI (`new`, `build`, `run`), understand `.csproj`, compare top-level statements with classic `Main`, and master `Console.WriteLine` and comments.",
    },
    readMinutes: 10,
    difficulty: "Apprentice",
    prerequisites: [],
    whyItMatters: {
      bn: "অনেক নতুন শিক্ষার্থী শুধু IDE-এর 'Run' বাটনে ক্লিক করে শেখে—ফলে `.csproj` কী, `build` আর `run`-এর তফাত কী, বা টার্মিনালে প্রজেক্ট ভাঙলে কীভাবে ঠিক করতে হবে তা বোঝে না। শুরু থেকেই `dotnet` CLI ও প্রজেক্ট কাঠামো বুঝলে যেকোনো মেশিন, Linux সার্ভার, কিংবা CI/CD পাইপলাইনে তুমি আত্মবিশ্বাসের সাথে C# চালাতে পারবে।",
      en: "Beginners who only click an IDE's Run button often get stuck the moment a `.csproj` breaks, a Docker container builds, or a CI pipeline fails. Learning the `dotnet` CLI and project structure on day one lets you build, debug, and ship C# confidently on any OS or server.",
    },
    mentalModel: {
      heading: {
        bn: "রন্ধনশালা মডেল: `.csproj` হলো রেসিপি কার্ড, SDK হলো সম্পূর্ণ কিচেন",
        en: "The Kitchen Model: `.csproj` Is the Recipe Card, the SDK Is the Kitchen",
      },
      paragraphs: [
        {
          bn: "একটি .NET প্রজেক্ট চালানোর জন্য দুটি মূল অংশ কাজ করে: **.NET SDK** (যার ভেতরে কম্পাইলার, লাইব্রেরি, আর `dotnet` CLI টুল থাকে) এবং **.NET Runtime** (যা কম্পাইল হওয়া প্রোগ্রামটি আসলে চালায়)। তুমি কোড লিখবে এবং বিল্ড করবে SDK দিয়ে; প্রোডাকশন সার্ভারে শুধু Runtime থাকলেই চলে।",
          en: "Two distinct pieces power every .NET project: the **.NET SDK** (compiler, libraries, and the `dotnet` CLI used to build code) and the **.NET Runtime** (the engine that executes the compiled program). Developers install the SDK; servers often need only the Runtime.",
        },
        {
          bn: "প্রজেক্ট ফোল্ডারের **`.csproj`** ফাইলটি হলো একটি ছোট XML ম্যাপ। এটি কম্পাইলারকে বলে দেয়: প্রোগ্রামটি কোন .NET ভার্সনে চলবে (`net8.0`), এটি কনসোল অ্যাপ না ওয়েব API (`Exe`), এবং অটোমেটিক `using` বা `Nullable` চেক চালু থাকবে কি না।",
          en: "The **`.csproj`** file is a compact XML blueprint. It tells the compiler which .NET version to target (`net8.0`), what output to build (`Exe` for a console app), and whether convenience features like `ImplicitUsings` and `Nullable` checks are enabled.",
        },
        {
          bn: "আধুনিক C#-এ (C# 9+) **Top-Level Statements** থাকার কারণে তোমাকে প্রথম দিনেই `class Program` বা `static void Main` লিখতে হয় না—সরাসরি `Console.WriteLine(...)` লিখলেই কম্পাইলার আড়ালে একটি `Main` মেথড তৈরি করে দেয়। তবে বড় প্রজেক্ট ও পুরোনো কোড পড়ার জন্য দুটি রূপই চেনা জরুরি।",
          en: "Modern C# (C# 9+) supports **top-level statements**, letting you write executable code directly without boilerplate `class Program` or `static void Main`. Under the hood the compiler still generates an entry point, so recognizing both styles makes reading older codebases effortless.",
        },
      ],
      analogy: {
        bn: "`Program.cs` হলো তোমার লেখা পাণ্ডুলিপি, `.csproj` হলো প্রকাশকের প্রিন্টিং নির্দেশনা (কোন সাইজের বই, কী ফন্ট), `dotnet build` হলো বইটি ছাপিয়ে বাঁধাই করা (`.dll` তৈরি), আর `dotnet run` হলো বইটি খুলে প্রথম পাতা থেকে পড়া শুরু করা!",
        en: "`Program.cs` is your manuscript, `.csproj` is the printer's specification sheet, `dotnet build` prints and binds the book into a `.dll`, and `dotnet run` builds (if needed) and immediately opens it to execute.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: নিচের দুটি লাইন চালালে কনসোলে ঠিক কয়টি লাইন প্রিন্ট হবে?\n`Console.Write(\"Dhaka\");`\n`Console.WriteLine(\"BD\");`",
        en: "Predict first: how many lines appear in the terminal after these two statements?\n`Console.Write(\"Dhaka\");`\n`Console.WriteLine(\"BD\");`",
      },
      answer: {
        bn: "মাত্র **১টি লাইন**: `DhakaBD`! কারণ `Console.Write` লেখার পর নতুন লাইনে যায় না (newline যোগ করে না); `Console.WriteLine` লেখা শেষ করে কার্সর পরের লাইনে নামায়।",
        en: "Only **1 line**: `DhakaBD`! `Console.Write` keeps the cursor on the same line, while `Console.WriteLine` appends a newline after printing.",
      },
    },
    visualizerId: "byte-memory",
    visualizerIntro: {
      bn: "প্রতিটি C# স্টেটমেন্ট কম্পাইল হয়ে শেষমেশ RAM-এ বাইট হিসেবেই জায়গা নেয়। নিচের মেমোরি এক্সপ্লোরারে দেখে নাও কীভাবে কম্পিউটারের বাইট ও ঠিকানা কাজ করে—এরপরের লেসনে আমরা সরাসরি C# ভ্যারিয়েবল ও টাইপ বক্স দেখব।",
      en: "Every C# program ultimately compiles down to bytes living at memory addresses. Skim how raw bytes are laid out below before we step into C# typed variable boxes in the next lesson.",
    },
    codeExample: {
      title: {
        bn: "একটি সম্পূর্ণ আধুনিক .NET 8 কনসোল অ্যাপ (Top-Level + Comments)",
        en: "Complete Modern .NET 8 Console App (Top-Level + Comments)",
      },
      description: {
        bn: "`dotnet new console -n GreetingApp` দিয়ে প্রজেক্ট বানিয়ে নিচের কোডটি `Program.cs`-এ রাখো এবং `dotnet run` চালাও।",
        en: "Scaffold with `dotnet new console -n GreetingApp`, place this code in `Program.cs`, and execute with `dotnet run`.",
      },
      c: {
        code: `// C#-only foundation lesson.
// Equivalent C uses #include <stdio.h> and printf() inside int main(void).`,
        note: {
          bn: "এই লেসনটি সম্পূর্ণ C#/.NET-কেন্দ্রিক। উপরের C# ট্যাবটি দেখো।",
          en: "This lesson focuses exclusively on C# and the .NET CLI.",
        },
        runCmd: "dotnet run",
      },
      rust: {
        code: `// C#-only foundation lesson.
// Equivalent Rust uses cargo new / cargo run and println!() inside fn main().`,
        note: {
          bn: "এই লেসনটি সম্পূর্ণ C#/.NET-কেন্দ্রিক। Rust-এ `cargo run` হলো `dotnet run`-এর সমতুল্য।",
          en: "This lesson focuses exclusively on C# and the .NET CLI. In Rust, `cargo run` plays a similar role.",
        },
        runCmd: "dotnet run",
      },
      csharp: {
        code: `// Single-line comment: describes the program purpose
/* Multi-line comment:
   Created using: dotnet new console -n GreetingApp
   Executed using: dotnet run
*/

Console.WriteLine("=== Welcome to .NET ===");
Console.Write("Language: ");
Console.WriteLine("C# 12");
Console.WriteLine("Runtime:  .NET 8 LTS");
Console.WriteLine("Status:   Ready to build!");`,
        note: {
          bn: "`ImplicitUsings` চালু থাকায় `.csproj` স্বয়ংক্রিয়ভাবে `System` নেমস্পেস যুক্ত করে, তাই `System.Console.WriteLine`-এর বদলে সরাসরি `Console.WriteLine` লেখা যায়।",
          en: "Because `.csproj` enables `ImplicitUsings`, the `System` namespace is imported automatically, allowing `Console.WriteLine` without a manual `using System;` line.",
        },
        runCmd: "dotnet new console -n GreetingApp && cd GreetingApp && dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "৩টি কোর CLI কমান্ড", en: "Three Core CLI Commands" },
        detail: {
          bn: "`dotnet new console -n MyApp` প্রজেক্ট বানায়, `dotnet build` শুধু কম্পাইল ও এরর চেক করে, আর `dotnet run` প্রয়োজনে বিল্ড করে প্রোগ্রামটি চালায়।",
          en: "`dotnet new console -n MyApp` scaffolds a project, `dotnet build` compiles and reports errors, and `dotnet run` builds (if stale) and executes it.",
        },
      },
      {
        title: { bn: "C# কেস-সেন্সিটিভ (Case-Sensitive)", en: "C# Is Case-Sensitive" },
        detail: {
          bn: "`Console`, `WriteLine`, `Main` — প্রতিটি বড়/ছোট হাতের অক্ষর হুবহু মিলতে হবে। `console.writeline` দিলে কম্পাইলার এরর দেবে।",
          en: "`Console`, `WriteLine`, and `Main` must match exact casing. `console.writeline` fails to compile.",
        },
      },
      {
        title: { bn: "প্রতিটি স্টেটমেন্টের শেষে `;`", en: "Semicolons End Statements" },
        detail: {
          bn: "এক লাইনে একাধিক স্টেটমেন্ট বা এক স্টেটমেন্ট একাধিক লাইনে লেখা গেলেও সেমিকোলন (`;`) দিয়ে নির্দেশ শেষ করতেই হয়।",
          en: "Whitespace is mostly flexible in C#, so the semicolon (`;`) tells the compiler exactly where each statement ends.",
        },
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "cs-t0-l1-q1",
        question: {
          bn: "একটি নতুন .NET কনসোল প্রজেক্টের ফোল্ডার তৈরি না করে শুধু বর্তমান প্রজেক্টটি কম্পাইল করে এরর আছে কি না দেখতে কোন কমান্ড সবচেয়ে উপযুক্ত?",
          en: "Which CLI command compiles your current project to check for errors without running it?",
        },
        options: [
          { bn: "`dotnet build`", en: "`dotnet build`" },
          { bn: "`dotnet new console`", en: "`dotnet new console`" },
          { bn: "`dotnet --version`", en: "`dotnet --version`" },
          { bn: "`dotnet run --no-build`", en: "`dotnet run --no-build`" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "`dotnet build` কোড কম্পাইল করে `bin/` ও `obj/`-এ আউটপুট তৈরি করে এবং সব কম্পাইলার এরর/ওয়ার্নিং দেখায়, কিন্তু প্রোগ্রাম চালু করে না।",
          en: "`dotnet build` compiles the project and reports compiler errors and warnings without launching the executable.",
        },
      },
      {
        id: "cs-t0-l1-q2",
        question: {
          bn: "`.csproj` ফাইলে `<ImplicitUsings>enable</ImplicitUsings>` থাকলে কী সুবিধা হয়?",
          en: "What does `<ImplicitUsings>enable</ImplicitUsings>` do inside a `.csproj` file?",
        },
        options: [
          { bn: "সব সেমিকোলন ঐচ্ছিক হয়ে যায়", en: "Makes semicolons optional" },
          { bn: "`System`-এর মতো সাধারণ নেমস্পেসগুলো স্বয়ংক্রিয়ভাবে যুক্ত হয়", en: "Automatically imports common namespaces such as `System`" },
          { bn: "কোডকে স্বয়ংক্রিয়ভাবে Python-এ রূপান্তর করে", en: "Converts C# code to Python automatically" },
          { bn: "সব কম্পাইলার ওয়ার্নিং লুকিয়ে ফেলে", en: "Hides all compiler warnings" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`ImplicitUsings` চালু থাকলে `Program.cs`-এ বারবার `using System;` বা `using System.Collections.Generic;` লিখতে হয় না।",
          en: "With `ImplicitUsings` enabled, the SDK generates global `using` directives for standard namespaces like `System`.",
        },
      },
      {
        id: "cs-t0-l1-q3",
        question: {
          bn: "`Console.Write(\"Hi \"); Console.Write(\"C#\"); Console.WriteLine(\"!\");` চালালে কী প্রিন্ট হবে?",
          en: "What does `Console.Write(\"Hi \"); Console.Write(\"C#\"); Console.WriteLine(\"!\");` print?",
        },
        options: [
          { bn: "৩টি আলাদা লাইনে: `Hi `, `C#`, `!`", en: "3 separate lines: `Hi `, `C#`, `!`" },
          { bn: "১টি লাইনে: `Hi C#!`", en: "1 single line: `Hi C#!`" },
          { bn: "কম্পাইল এরর হবে", en: "A compile-time error" },
          { bn: "২টি লাইনে: `Hi C#` এবং `!`", en: "2 lines: `Hi C#` and `!`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`Write` নতুন লাইনে যায় না; তাই তিনটি অংশ পাশাপাশি `Hi C#!` হিসেবে প্রিন্ট হয়ে শেষে একটি নতুন লাইন যোগ হয়।",
          en: "Only `WriteLine` appends a newline, so all three calls stay on one line producing `Hi C#!`.",
        },
      },
      {
        id: "cs-t0-l1-q4",
        question: {
          bn: "একই `Program.cs` ফাইলে Top-Level Statements এবং আলাদা `static void Main(string[] args)` মেথড দুটিই লিখলে কম্পাইলার কী করে?",
          en: "What happens when a project has both top-level statements and an explicit `static void Main(string[] args)`?",
        },
        options: [
          { bn: "দুটি মেথডই পরপর চালায়", en: "It runs both entry points sequentially" },
          { bn: "ওয়ার্নিং `CS7022` দেয় এবং `Main` মেথডটিকে উপেক্ষা করে Top-Level কোড চালায়", en: "It emits warning `CS7022`, ignores `Main`, and uses the top-level statements as the entry point" },
          { bn: "অপারেটিং সিস্টেম রিবুট হয়ে যায়", en: "The OS crashes immediately" },
          { bn: "স্বয়ংক্রিয়ভাবে `Main` ফাইলটি ডিলিট করে দেয়", en: "It deletes the `Main` method from disk" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "C# কম্পাইলার Top-Level Statements-কেই আসল entry point ধরে এবং `Main` উপেক্ষা করার কথা `CS7022` ওয়ার্নিং দিয়ে জানায়।",
          en: "Top-level statements take precedence as the entry point, triggering compiler warning `CS7022` because the explicit `Main` is ignored.",
        },
      },
      {
        id: "cs-t0-l1-q5",
        question: {
          bn: "একটি Linux প্রোডাকশন সার্ভারে আগে থেকেই কম্পাইল করা `.NET 8` অ্যাপ চালাতে (কোড বিল্ড না করে) কোনটি ইনস্টল থাকাই যথেষ্ট?",
          en: "To execute an already compiled .NET 8 application on a Linux production server (without building code there), which package is sufficient?",
        },
        options: [
          { bn: "সম্পূর্ণ `Visual Studio IDE`", en: "The full `Visual Studio IDE`" },
          { bn: "শুধু `.NET Runtime`", en: "Only the `.NET Runtime`" },
          { bn: "শুধু `.csproj` ফাইল", en: "Only the `.csproj` file" },
          { bn: "শুধু `dotnet new` টেমপ্লেট প্যাক", en: "Only the `dotnet new` template pack" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "ডেভেলপমেন্ট ও কম্পাইল করার জন্য `.NET SDK` (কম্পাইলার ও CLI টুলসহ) লাগে, কিন্তু কম্পাইল করা অ্যাপটি প্রোডাকশনে চালানোর জন্য শুধু হালকা `.NET Runtime`-ই যথেষ্ট।",
          en: "The `.NET SDK` includes the compiler and CLI needed to build code, whereas a production server only needs the smaller `.NET Runtime` to execute the compiled app.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Microsoft Learn — .NET SDK overview & CLI",
        author: "Microsoft",
        section: { bn: "অফিশিয়াল CLI (`dotnet new`, `build`, `run`) গাইড", en: "Official CLI guide for `dotnet new`, `build`, and `run`" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/core/tools/",
      },
      {
        title: "Microsoft Learn — Top-level statements in C#",
        author: "Microsoft",
        section: { bn: "আধুনিক Entry Point বনাম classic `Main`", en: "Programs without explicit `Main` boilerplate" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/program-structure/top-level-statements",
      },
      {
        title: "W3Schools — C# Syntax & Output",
        author: "W3Schools",
        section: { bn: "শুরু করার জন্য সহজ উদাহরণ ও কুইজ", en: "Quick starter examples for syntax and comments" },
        isFree: true,
        url: "https://www.w3schools.com/cs/cs_syntax.php",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "প্রথম কোডের আগে ৪টি জরুরি শব্দ",
          en: "Four Words Before Writing Your First Line of C#",
        },
        intro: {
          bn: "কোনো C# টিউটোরিয়াল পড়ার সময় বারবার নিচের ৪টি শব্দ সামনে আসবে—একবার পরিষ্কার করে নিলেই সব কমান্ড ও এরর মেসেজ সহজ লাগবে।",
          en: "These four words show up in almost every .NET tutorial and error message—lock them in right now.",
        },
        terms: [
          {
            term: ".NET SDK",
            meaning: {
              bn: "ডেভেলপারের টুলবক্স—এতে C# কম্পাইলার (`csc`), `dotnet` CLI কমান্ড, এবং বেস লাইব্রেরি থাকে।",
              en: "The developer toolkit containing the C# compiler (`csc`), the `dotnet` CLI, and standard libraries.",
            },
          },
          {
            term: ".csproj",
            meaning: {
              bn: "প্রজেক্টের XML কনফিগারেশন ফাইল—টার্গেট .NET ভার্সন, NuGet প্যাকেজ ও কম্পাইলার সেটিংস এখানে লেখা থাকে।",
              en: "An XML project file specifying the target framework, NuGet packages, and compiler flags.",
            },
          },
          {
            term: "Statement",
            meaning: {
              bn: "প্রোগ্রামের একটি সম্পূর্ণ নির্দেশ—যেমন কনসোলে কিছু প্রিন্ট করা। C#-এ প্রতিটি সাধারণ স্টেটমেন্ট `;` দিয়ে শেষ হয়।",
              en: "A single executable instruction in C#, normally terminated by a semicolon (`;`).",
            },
          },
          {
            term: "Top-Level Statements",
            meaning: {
              bn: "আধুনিক C# সুবিধা, যেখানে আলাদা `class Program { static void Main() }` না লিখেই সরাসরি কোড শুরু করা যায়।",
              en: "A modern C# feature letting you write executable statements directly without wrapping them in `class Program` / `Main`.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "প্রথম চেষ্টা: সব আউটপুট এক লাইনে জমে যাওয়া ও ভুলে কমেন্টের ভেতর কোড!",
          en: "First Attempt: Jammed Output & Accidentally Commented Code",
        },
        intro: {
          bn: "কোড কম্পাইল হবে কোনো এরর ছাড়াই—কিন্তু আউটপুট দেখে তুমি অবাক হবে কেন সব এক লাইনে লেগে গেছে আর শেষ লাইনটি গায়েব!",
          en: "This code compiles with zero errors—yet the terminal prints a cramped single line and mysteriously drops the last message.",
        },
        lang: "csharp",
        code: `Console.Write("Step 1: Open terminal");
Console.Write("Step 2: Run dotnet build");
// Console.WriteLine("Step 3: Done!");
Console.Write("Finished");`,
        output: `Step 1: Open terminalStep 2: Run dotnet buildFinished`,
        whyItFailed: [
          {
            bn: "`Console.Write` কোনো newline বা স্পেস নিজে থেকে যোগ করে না—তাই তিনটি লেখা একে অপরের গায়ে লেগে গেছে।",
            en: "`Console.Write` never adds a newline or trailing space, so all three strings collide on one line.",
          },
          {
            bn: "৩ নম্বর লাইনের শুরুতে `//` থাকার কারণে কম্পাইলার পুরো লাইনটিকে নোট ভেবে বাদ দিয়েছে।",
            en: "The `//` prefix turns line 3 into a comment, so the compiler completely ignores it.",
          },
          {
            bn: "প্রতিটি আলাদা ধাপ নতুন লাইনে দেখাতে হলে `Console.WriteLine` ব্যবহার করতে হয়।",
            en: "Use `Console.WriteLine` whenever a message should finish on its own line.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: SDK চেক করো ও নতুন প্রজেক্ট বানাও",
            en: "Step 1: Verify the SDK and Scaffold a Console App",
          },
          explain: {
            bn: "টার্মিনালে নিচের তিনটি কমান্ড পরপর চালালে একটি সম্পূর্ণ চলমান প্রজেক্ট ফোল্ডার তৈরি হবে (`Program.cs` ও `FirstApp.csproj` সহ)।",
            en: "Run these commands in PowerShell, bash, or macOS Terminal to verify your SDK and generate a runnable starter project.",
          },
          lang: "csharp",
          code: `// Run in terminal (not inside Program.cs):
// dotnet --version
// dotnet new console -n FirstApp
// cd FirstApp
// dotnet run

Console.WriteLine("Hello, World!");`,
          output: `Hello, World!`,
          breakdown: [
            {
              bn: "`dotnet --version` দেখায় কোন SDK ইনস্টল আছে (যেমন `8.0.401`)।",
              en: "`dotnet --version` confirms the installed SDK (for example, `8.0.401`).",
            },
            {
              bn: "`-n FirstApp` ফোল্ডার এবং `.csproj` ফাইলের নাম `FirstApp` হিসেবে সেট করে।",
              en: "`-n FirstApp` names both the folder and the generated `FirstApp.csproj` file.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: `.csproj` ফাইলটি চিনে নাও",
            en: "Step 2: Read Your `.csproj` Blueprint",
          },
          explain: {
            bn: "ভয়ের কিছু নেই—একটি নতুন কনসোল অ্যাপের `.csproj` মাত্র কয়েক লাইনের পরিষ্কার XML। নিচের তিনটি ট্যাগই পুরো প্রজেক্টকে চালায়।",
            en: "Nothing scary here—a fresh console `.csproj` is just a few clean lines of XML controlling how your code compiles.",
          },
          lang: "csharp",
          code: `/* Contents of FirstApp.csproj:
<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <OutputType>Exe</OutputType>
    <TargetFramework>net8.0</TargetFramework>
    <ImplicitUsings>enable</ImplicitUsings>
    <Nullable>enable</Nullable>
  </PropertyGroup>
</Project>
*/

Console.WriteLine("Targeting .NET 8 with ImplicitUsings and Nullable enabled!");`,
          output: `Targeting .NET 8 with ImplicitUsings and Nullable enabled!`,
          breakdown: [
            {
              bn: "`<OutputType>Exe</OutputType>` মানে এটি সরাসরি চালানো যাবে এমন একটি কনসোল অ্যাপ।",
              en: "`<OutputType>Exe</OutputType>` builds an executable application rather than a reusable class library.",
            },
            {
              bn: "`<Nullable>enable</Nullable>` চালু থাকলে সম্ভাব্য `null` বাগের ব্যাপারে কম্পাইলার আগেই সতর্ক করে।",
              en: "`<Nullable>enable</Nullable>` turns on nullable reference analysis so the compiler warns about potential null bugs early.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: `Console.Write` বনাম `Console.WriteLine` এবং কমেন্ট",
            en: "Step 3: Combine `Write`, `WriteLine`, and Comments",
          },
          explain: {
            bn: "লেবেল ও মান একই লাইনে দেখাতে `Write`, আর লাইন শেষ করতে `WriteLine` ব্যবহার করো। `///` XML কমেন্ট IDE-তে হোভার হেল্প তৈরি করে।",
            en: "Pair `Write` with `WriteLine` for aligned single-line labels, and document intent with `//`, `/* ... */`, or `///` comments.",
          },
          lang: "csharp",
          code: `// Short single-line note
/* Multi-line explanation
   ignored completely by the compiler */

Console.Write("Course: ");
Console.WriteLine("C# Zero to Pro");
Console.Write("Tier:   ");
Console.WriteLine(0);`,
          output: `Course: C# Zero to Pro
Tier:   0`,
          breakdown: [
            {
              bn: "`Console.WriteLine` সংখ্যাও (`0`) সরাসরি টেক্সটে রূপান্তর করে প্রিন্ট করতে পারে।",
              en: "`Console.WriteLine` has overloads that directly accept numbers like `0`, booleans, and strings.",
            },
            {
              bn: "কমেন্ট শুধু মানুষের জন্য—কম্পাইল হওয়ার পর `.dll` ফাইলে কমেন্টের কোনো জায়গা বা স্পিড খরচ থাকে না।",
              en: "Comments are stripped during compilation—they add zero runtime cost or file size.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: Top-Level Statements বনাম ক্লাসিক `Main`",
            en: "Step 4: Compare Top-Level Statements vs Classic `Main`",
          },
          explain: {
            bn: "পুরোনো টিউটোরিয়াল বা এন্টারপ্রাইজ কোডবেসে তুমি প্রায়ই নিচের ক্লাসিক কাঠামো দেখবে। উভয়ই কম্পাইল হয়ে ঠিক একই কাজ করে।",
            en: "Older tutorials and many enterprise repos wrap startup code inside `class Program` and `Main`. Both compile to the exact same entry point.",
          },
          lang: "csharp",
          code: `using System;

namespace FirstApp;

internal class Program
{
    private static void Main(string[] args)
    {
        Console.WriteLine("Hello from classic Main!");
        Console.WriteLine(args.Length);
    }
}`,
          output: `Hello from classic Main!
0`,
          breakdown: [
            {
              bn: "`string[] args` হলো টার্মিনাল থেকে পাঠানো কমান্ড-লাইন আর্গুমেন্ট (Top-Level ফাইলেও `args` অটোমেটিক পাওয়া যায়!)।",
              en: "`string[] args` holds command-line arguments passed after `dotnet run -- ...` (also available implicitly in top-level statements).",
            },
            {
              bn: "একটি প্রজেক্টে **একটিই** Top-Level ফাইল থাকতে পারে—তবে নতুনদের প্রথম প্রজেক্টের জন্য এটিই সবচেয়ে পরিষ্কার।",
              en: "A project may have only **one** file using top-level statements; for learning and small CLI tools, it keeps noise minimal.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "সতর্কতা: স্ল্যাশ (`/`), ডট (`.`), আর সেমিকোলন (`;`) গুলিয়ে ফেলো না!",
          en: "Watch Out: Slashes, Dots, and Semicolons in C#",
        },
        items: [
          {
            symbol: "// comment",
            context: { bn: "দুটি ফরওয়ার্ড স্ল্যাশ", en: "Double forward slash" },
            meaning: {
              bn: "লাইনের বাকি অংশ কমেন্ট—কম্পাইলার পড়বে না।",
              en: "Starts a single-line comment ignored by the compiler.",
            },
          },
          {
            symbol: "/* ... */",
            context: { bn: "ব্লক কমেন্ট", en: "Block comment" },
            meaning: {
              bn: "একাধিক লাইনকে কমেন্ট করতে ব্যবহৃত হয়। নেস্ট করা (`/* /* */ */`) যায় না!",
              en: "Wraps a multi-line comment. Cannot be nested inside another `/* ... */` block.",
            },
          },
          {
            symbol: "Console.WriteLine",
            context: { bn: "ডট অপারেটর (`.`)", en: "Dot operator (`.`)" },
            meaning: {
              bn: "`Console` ক্লাসের *ভেতরের* `WriteLine` মেথডটিকে ডাকছে।",
              en: "Member access—reaches inside the `Console` class to call its `WriteLine` method.",
            },
          },
          {
            symbol: "\"text\"",
            context: { bn: "ডাবল কোট (`\"\"`)", en: "Double quotes (`\"\"`)" },
            meaning: {
              bn: "একটি স্ট্রিং লিটারাল। C#-এ স্ট্রিং লিখতে সবসময় ডাবল কোট লাগে (সিঙ্গেল কোট শুধু ১টি `char`-এর জন্য)।",
              en: "Delimit a `string` literal. Never use single quotes for multi-character text in C#.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "Console",
          type: "class (System.Console)",
          value: "static helper type",
          explanation: {
            bn: "টার্মিনালের সাথে কথা বলার (ইনপুট নেওয়া, আউটপুট দেখানো, রঙ বদলানো) জন্য বিল্ট-ইন ক্লাস।",
            en: "Built-in static class representing standard input, output, and error streams.",
          },
        },
        {
          expr: "\"Hello, World!\"",
          type: "string",
          value: "Hello, World!",
          explanation: {
            bn: "ডাবল কোটের ভেতরে থাকা টেক্সট ডেটা। এটি `WriteLine` মেথডে আর্গুমেন্ট হিসেবে যাচ্ছে।",
            en: "A string literal passed as the argument to `WriteLine`.",
          },
        },
        {
          expr: "Console.WriteLine(...)",
          type: "void",
          value: "prints + newline",
          explanation: {
            bn: "কোনো মান ফেরত দেয় না (`void`), শুধু স্ক্রিনে টেক্সট দেখিয়ে নতুন লাইনে যায়।",
            en: "Returns nothing (`void`); its side effect is writing the line to stdout.",
          },
        },
        {
          expr: "dotnet run -- arg1",
          type: "CLI command",
          value: "args = [\"arg1\"]",
          explanation: {
            bn: "`--`-এর পরের শব্দগুলো `dotnet`-এর বদলে তোমার প্রোগ্রামের `args` অ্যারেতে পাঠানো হয়।",
            en: "Tokens after `--` are forwarded straight into your C# program's `args` array.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "একটি `Hello World` কীভাবে সোর্স কোড থেকে চলে?",
        en: "How a `Hello World` Travels From Source to Terminal",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: স্টেটমেন্টের শেষে `;` ভুলে যাওয়া → `CS1002`",
            en: "Trap 1: Missing Semicolon → `CS1002`",
          },
          severity: "compile-error",
          lang: "csharp",
          incorrectCode: `Console.WriteLine("First line")
Console.WriteLine("Second line");`,
          errorOutput: `error CS1002: ; expected`,
          correctCode: `Console.WriteLine("First line");
Console.WriteLine("Second line");`,
          explanation: {
            bn: "C# Python বা JavaScript-এর মতো স্বয়ংক্রিয়ভাবে সেমিকোলন বসায় না। প্রতিটি নির্দেশ শেষে `;` দিতেই হবে।",
            en: "Unlike Python or JS, C# does not infer missing semicolons. Always terminate statements with `;`.",
          },
        },
        {
          title: {
            bn: "Trap 2: ছোট হাতের অক্ষরে `console.writeline` → `CS0103`",
            en: "Trap 2: Wrong Letter Casing (`console.writeline`) → `CS0103`",
          },
          severity: "compile-error",
          lang: "csharp",
          incorrectCode: `console.writeline("Hello C#");`,
          errorOutput: `error CS0103: The name 'console' does not exist in the current context`,
          correctCode: `Console.WriteLine("Hello C#");`,
          explanation: {
            bn: "C# সম্পূর্ণ case-sensitive। ক্লাস ও মেথডের নাম PascalCase-এ হয় (`Console`, `WriteLine`)।",
            en: "C# identifiers are strictly case-sensitive. Standard types and methods use PascalCase (`Console.WriteLine`).",
          },
        },
        {
          title: {
            bn: "Trap 3: একই ফাইলে Top-Level কোড ও `Main` একসাথে লেখা → `CS7022`",
            en: "Trap 3: Mixing Top-Level Statements with `Main` → `CS7022`",
          },
          severity: "compile-error",
          lang: "csharp",
          incorrectCode: `Console.WriteLine("Top-level runs!");

class Program
{
    static void Main(string[] args)
    {
        Console.WriteLine("Main is ignored!");
    }
}`,
          errorOutput: `warning CS7022: The entry point of the program is global code; ignoring 'Program.Main(string[])' entry point.`,
          correctCode: `// Choose ONE style per project:
Console.WriteLine("Clean top-level entry point!");`,
          explanation: {
            bn: "পুরোনো `Main` কপি-পেস্ট করে Top-Level ফাইলে বসালে `Main` কখনো চলেই না! একটি প্রজেক্টে যেকোনো একটিই স্টাইল রাখো।",
            en: "Pasting a classic `Main` below top-level statements silently skips `Main`. Stick to one entry-point style per project.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "`dotnet build`-এর আড়ালে কী হয়? (`obj/`, `bin/`, IL ও `.dll`)",
          en: "Behind the Scenes of `dotnet build` (`obj/`, `bin/`, IL & `.dll`)",
        },
        intro: {
          bn: "প্রথম দিনেই এই ফোল্ডারগুলোর কাজ জেনে রাখলে Git ও Docker ব্যবহারের সময় কখনো বিভ্রান্ত হবে না।",
          en: "Knowing what `.NET` writes into `obj/` and `bin/` prevents Git mistakes and helps you diagnose build issues fast.",
        },
        blocks: [
          {
            title: {
              bn: "১. সোর্স কোড → IL (Intermediate Language) → CPU কোড",
              en: "1. Source Code → IL (Intermediate Language) → Native Code",
            },
            body: {
              bn: "`dotnet build` তোমার C# কোডকে সরাসরি CPU মেশিন কোডে নয়, বরং প্ল্যাটফর্ম-নিরপেক্ষ **IL** কোডে রূপান্তর করে `bin/Debug/net8.0/YourApp.dll`-এ রাখে। এরপর প্রোগ্রাম চালানোর সময় .NET Runtime-এর **RyuJIT** কম্পাইলার IL-কে ওই মেশিনের দ্রুততম নেটিভ কোডে অনুবাদ করে।",
              en: "`dotnet build` compiles C# into platform-neutral **Intermediate Language (IL)** stored in `bin/Debug/net8.0/YourApp.dll`. At launch, the CLR's **RyuJIT** compiler translates IL into fast native CPU instructions for your OS.",
            },
          },
          {
            title: {
              bn: "২. Git-এ কখনো `bin/` ও `obj/` কমিট করবে না",
              en: "2. Never Commit `bin/` or `obj/` to Git",
            },
            body: {
              bn: "`obj/` ফোল্ডারে বিল্ডের মধ্যবর্তী ক্যাশ ও প্যাকেজ রিস্টোর মেটাডেটা থাকে, আর `bin/`-এ চূড়ান্ত কম্পাইল হওয়া ফাইল থাকে। এগুলো যেকোনো সময় `dotnet build` দিয়ে আবার বানানো যায়, তাই `.gitignore` দিয়ে বাদ রাখো।",
              en: "`obj/` stores intermediate artifacts and NuGet restore state; `bin/` stores the final output. Generate a standard ignore file using `dotnet new gitignore`.",
            },
            lang: "csharp",
            code: `// Handy everyday CLI flags:
// dotnet new gitignore        -> ignores bin/ and obj/ cleanly
// dotnet run --no-restore     -> faster startup when packages did not change
// dotnet clean                -> removes old build artifacts`,
          },
        ],
        checklist: [
          {
            bn: "টার্মিনালে `dotnet --info` চালিয়ে SDK ভার্সন নিশ্চিত করো।",
            en: "Run `dotnet --info` once to confirm your installed SDK and runtime versions.",
          },
          {
            bn: "নতুন প্রজেক্টে সবসময় `dotnet new gitignore` চালাও যাতে `bin/` ও `obj/` Git-এ না ওঠে।",
            en: "Add `dotnet new gitignore` to every repo so `bin/` and `obj/` stay out of version control.",
          },
          {
            bn: "বিল্ড এরর পেলে IDE-এর লাল দাগের আগে টার্মিনালের `CSxxxx` এরর কোডটি পড়ো।",
            en: "Read the exact `CSxxxx` error code and line number from the compiler output first.",
          },
          {
            bn: "একটি প্রজেক্টে Top-Level Statements অথবা `Main`—যেকোনো একটি পরিষ্কারভাবে বেছে নাও।",
            en: "Pick one entry-point style (top-level statements or `Main`) consistently per project.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: তোমার নিজের CLI প্রোফাইল ব্যানার বানাও",
          en: "Mini Challenge: Build Your CLI Profile Banner",
        },
        prompt: {
          bn: "`dotnet new console -n ProfileCard` তৈরি করে এমন একটি প্রোগ্রাম লেখো যা একটি সুন্দর বর্ডার, তোমার নাম (একই লাইনে `Name: ` লেবেল `Write` দিয়ে ও মান `WriteLine` দিয়ে), শেখার লক্ষ্য, এবং শুরুতে একটি `/* ... */` ব্লক কমেন্ট রাখে।",
          en: "Create `ProfileCard` using `dotnet new console` and print a bordered profile card using both `Console.Write` (for labels) and `Console.WriteLine` (for values), topped with a `/* ... */` header comment.",
        },
        hint: {
          bn: "`Console.Write(\"Role: \");` লেখার ঠিক পরের লাইনে `Console.WriteLine(\".NET Developer\");` লেখো।",
          en: "Pair `Console.Write(\"Label: \");` immediately with `Console.WriteLine(\"Value\");` on the next line.",
        },
        lang: "csharp",
        sampleSolution: `/*
  Project: ProfileCard
  Purpose: Practice Console.Write, Console.WriteLine, and comments
*/

Console.WriteLine("+------------------------------+");
Console.WriteLine("|      .NET Learner Card       |");
Console.WriteLine("+------------------------------+");

Console.Write("Name:   ");
Console.WriteLine("Amina Rahman");

Console.Write("Goal:   ");
Console.WriteLine("Backend Engineer (.NET 8)");

Console.Write("Stage:  ");
Console.WriteLine("Tier 0 - Foundations");

Console.WriteLine("+------------------------------+");`,
      },
      nextBridge: {
        text: {
          bn: "এখন তোমার হাতে একটি চলমান .NET কনসোল অ্যাপ এবং টার্মিনালের পূর্ণ নিয়ন্ত্রণ! কিন্তু শুধু একই টেক্সট প্রিন্ট করে তো অ্যাপ বানানো যায় না—**এবার প্রোগ্রামে সংখ্যা, নাম, দাম ও ইউজারের ইনপুট জমা রাখতে হবে।** চলো C#-এর ভ্যারিয়েবল ও ডেটা টাইপের বক্সগুলো দেখি।",
          en: "You now have a working .NET console app and control of the CLI. Next, let's store numbers, prices, flags, and user input safely using C#'s typed variable boxes.",
        },
        nextSlug: "csharp-variables-data-types",
        nextTitle: {
          bn: "ভ্যারিয়েবল, ডেটা টাইপ ও Safe TryParse",
          en: "Variables, Data Types & Safe TryParse",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 2: csharp-variables-data-types
  // =========================================================================
  {
    slug: "csharp-variables-data-types",
    stageId: 1,
    order: 2,
    codeMode: "csharp-only",
    csharpCurriculumTier: 0,
    title: {
      bn: "ভ্যারিয়েবল, ডেটা টাইপ, কাস্টিং ও নিরাপদ ইনপুট (`TryParse`)",
      en: "Variables, Data Types, Casting & Safe Input (`TryParse`)",
    },
    shortTitle: {
      bn: "ভ্যারিয়েবল ও ডেটা টাইপ",
      en: "Variables & Data Types",
    },
    summary: {
      bn: "`int`, `long`, `double`, `decimal`, `bool`, `char`, `string`, এবং `var`-এর সঠিক ব্যবহার; implicit/explicit casting; এবং `Console.ReadLine()` থেকে `TryParse` দিয়ে ক্র্যাশমুক্ত ইনপুট নেওয়া।",
      en: "Master `int`, `long`, `double`, `decimal`, `bool`, `char`, `string`, and `var`, handle implicit vs explicit casts, and read user input without crashes via `TryParse`.",
    },
    readMinutes: 12,
    difficulty: "Apprentice",
    prerequisites: ["csharp-setup-hello-world"],
    whyItMatters: {
      bn: "টাকার হিসাবে `double` ব্যবহার করে পয়সা হারানো কিংবা `int.Parse(\"abc\")` দিয়ে পুরো API ক্র্যাশ করানো—এই দুটি বাগ বাস্তব সফটওয়্যারে প্রতি সপ্তাহেই ঘটে। সঠিক টাইপ বেছে নেওয়া ও নিরাপদ কনভার্শন জানা প্রতিটি প্রফেশনাল C# ডেভেলপারের প্রথম দক্ষতা।",
      en: "Using `double` for money or calling `int.Parse` on raw user input causes silent rounding bugs and production crashes. Choosing exact data types and converting input defensively is foundational to writing reliable C#.",
    },
    mentalModel: {
      heading: {
        bn: "লেবেল লাগানো স্টোরেজ বক্স (Stack বনাম Heap)",
        en: "Strictly Labeled Storage Boxes (Stack vs Heap)",
      },
      paragraphs: [
        {
          bn: "C# একটি **strongly typed** ভাষা। মানে প্রতিটি ভ্যারিয়েবলের একটি নির্দিষ্ট টাইপ থাকে, আর কম্পাইলার রান করার আগেই পরীক্ষা করে তুমি ভুল টাইপের জিনিস ভুল বাক্সে রাখছো কি না। `int` বাক্সে সংখ্যা ঢুকবে, কিন্তু কখনো `" + "\"hello\"" + "` ঢুকবে না।",
          en: "C# is **strongly and statically typed**. Every variable box carries a permanent type label checked before your program ever runs—an `int` box refuses to accept text like `" + "\"hello\"" + "`.",
        },
        {
          bn: "`int` (4 bytes), `long` (8 bytes), `double` (8 bytes), `decimal` (16 bytes), `bool` (1 byte), ও `char` (2 bytes UTF-16) হলো **value types**—এদের আসল মান সরাসরি Stack-এর বাক্সে বসে থাকে। অন্যদিকে `string` হলো **reference type**—বাক্সে থাকে একটি ঠিকানা যা Managed Heap-এর টেক্সটকে দেখায়।",
          en: "Core primitives (`int`, `long`, `double`, `decimal`, `bool`, `char`) are **value types** storing data straight inside their Stack slot. `string` is a **reference type**: its variable holds an address pointing to character data on the Managed Heap.",
        },
        {
          bn: "অনেকে `var` দেখলে ভাবে এটি JavaScript-এর মতো টাইপহীন! মোটেও না—`var count = 10;` লিখলে কম্পাইলার ডানপাশের `10` দেখে **`count`-কে চিরকালের জন্য `int` বানিয়ে দেয়**। পরে `count = \"hi\";` লিখলে সাথে সাথেই কম্পাইল এরর হবে।",
          en: "`var` is **NOT** dynamic typing! Writing `var count = 10;` tells the compiler to infer `int` from the right-hand side and lock that type permanently at compile time.",
        },
      ],
      analogy: {
        bn: "`double` হলো ডিজিটাল মাপজোখের স্কেল (বিজ্ঞান ও দূরত্বের জন্য দ্রুত, কিন্তু সামান্য বাইনারি ভগ্নাংশের ত্রুটি থাকতে পারে); আর `decimal` হলো ব্যাংকের খাতা (বেস-১০-এ একদম নিখুঁত, টাকার হিসাবের জন্য বাধ্যতামূলক)।",
        en: "Think of `double` as a scientific slide rule (fast, wide range, tiny binary rounding drift) and `decimal` as a banker's ledger (base-10 exactness required for currency and tax).",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: নিচের দুটি এক্সপ্রেশনের ফলাফল কী হবে?\n1. `double a = 5 / 2;`\n2. `double b = 0.1 + 0.2;`",
        en: "Predict first: what exact values end up in `a` and `b`?\n1. `double a = 5 / 2;`\n2. `double b = 0.1 + 0.2;`",
      },
      answer: {
        bn: "1. `a` হবে **`2`** (`2.5` নয়!) — কারণ `5` ও `2` দুটিই `int`, তাই ভাগফল আগে পূর্ণসংখ্যা `2` হয়, তারপর `double`-এ রাখা হয়!\n2. `b` হবে **`0.30000000000000004`** — বাইনারি IEEE-754 ফ্লোটিং পয়েন্টের কারণে!",
        en: "1. `a` is **`2`** (not `2.5`!) because `5` and `2` are both `int`, so integer division runs *before* converting to `double`.\n2. `b` is **`0.30000000000000004`** due to IEEE-754 binary floating-point representation.",
      },
    },
    visualizerId: "csharp-vars-boxes",
    visualizerIntro: {
      bn: "নিচের ভ্যারিয়েবল বাটনগুলোতে ক্লিক করে দেখো `int`, `double`, `decimal`, `bool`, আর `string` মেমোরিতে কত বাইট জায়গা নেয় (Stack বক্স বনাম Heap রেফারেন্স), আর `int.TryParse` বনাম `int.Parse`-এর পার্থক্য পরীক্ষা করো!",
      en: "Click each variable button below to inspect Stack value boxes, byte sizes, and the Heap arrow for `string`, then toggle `int.TryParse` vs crashing `int.Parse`.",
    },
    codeExample: {
      title: {
        bn: "টাইপ, `var`, কাস্টিং এবং নিরাপদ `TryParse` ইনপুট",
        en: "Core Types, `var`, Casting & Safe `TryParse` Input",
      },
      description: {
        bn: "টাকার হিসাবে `decimal`, সাধারণ গণনায় `int`/`double`, এবং ইউজারের কাছ থেকে সংখ্যা পড়তে `int.TryParse` ব্যবহারের বাস্তব উদাহরণ।",
        en: "A practical checkout-style snippet combining `decimal` for prices, `var`, explicit casting, and crash-proof `TryParse`.",
      },
      c: {
        code: `// C#-only foundation lesson.
// Equivalent C uses int/long/double/bool/char and scanf/strtol for parsing.`,
        note: {
          bn: "এই লেসনটি সম্পূর্ণ C#/.NET-কেন্দ্রিক। C# ট্যাবটি দেখো।",
          en: "This lesson focuses exclusively on C# and the .NET type system.",
        },
        runCmd: "dotnet run",
      },
      rust: {
        code: `// C#-only foundation lesson.
// Equivalent Rust uses i32/i64/f64/bool/char/String and .parse::<i32>() returning Result.`,
        note: {
          bn: "এই লেসনটি সম্পূর্ণ C#/.NET-কেন্দ্রিক। Rust-এ `parse()` যেমন `Result` দেয়, C#-এ `TryParse` তেমনই `bool` + `out` দেয়।",
          en: "This lesson focuses exclusively on C#. C#'s `TryParse` plays a similar safe role to Rust's `str::parse` returning `Result`.",
        },
        runCmd: "dotnet run",
      },
      csharp: {
        code: `int itemCount = 3;
long nationalPop = 171_000_000L;     // underscores make large numbers readable
double sensorTemp = 27.6;            // scientific / physical measurement
decimal unitPrice = 199.50m;         // 'm' suffix = exact decimal for money
bool isPaid = false;
char currency = '$';
string product = "Mechanical Key";
var vatRate = 0.05m;                 // inferred as decimal

// Implicit widening: int -> long -> double works automatically
long widenedCount = itemCount;

// Explicit narrowing cast: acknowledges potential fraction loss
int wholeTemp = (int)sensorTemp;     // 27 (truncates .6, does NOT round)

// Exact currency math
decimal subtotal = unitPrice * itemCount;
decimal total = subtotal + (subtotal * vatRate);

Console.WriteLine("Product: " + product);
Console.WriteLine("Whole Temp: " + wholeTemp);
Console.WriteLine("Population: " + nationalPop);
Console.WriteLine("Total: " + currency + total);
Console.WriteLine("Widened: " + widenedCount + ", Paid: " + isPaid);

// Safe parsing of text input (never crashes on bad text)
string rawQty = "42";
if (int.TryParse(rawQty, out int parsedQty))
{
    Console.WriteLine("Parsed quantity: " + parsedQty);
}
else
{
    Console.WriteLine("Invalid number entered.");
}`,
        note: {
          bn: "বড় সংখ্যার মাঝে আন্ডারস্কোর (`171_000_000L`) দিলে মান বদলায় না, কিন্তু মানুষের জন্য পড়া অনেক সহজ হয়।",
          en: "Digit separators (`_`) like `171_000_000L` are ignored by the compiler and make big literals easy to scan.",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "টাকার হিসাবে সবসময় `decimal`", en: "Always Use `decimal` for Money" },
        detail: {
          bn: "`decimal price = 10.50m;` ব্যবহার করো—`m` সাফিক্স ছাড়া কম্পাইলার সংখ্যাটিকে `double` মনে করবে।",
          en: "Attach the `m` suffix (`10.50m`) so currency calculations stay exact in base 10 without binary rounding drift.",
        },
      },
      {
        title: { bn: "`var` মানে স্ট্যাটিক ইনফারেন্স, `dynamic` নয়", en: "`var` Is Static Inference, Not Dynamic" },
        detail: {
          bn: "ডানপাশে টাইপ পরিষ্কার থাকলে `var` ব্যবহার করো—কম্পাইলার নিজেই আসল টাইপ বসিয়ে নেবে এবং পরে বদলাতে দেবে না।",
          en: "Use `var` when the initializer makes the type obvious. The variable keeps that single compile-time type forever.",
        },
      },
      {
        title: { bn: "ইউজার ইনপুটে `TryParse` ব্যবহার করো", en: "Prefer `TryParse` Over `Parse`" },
        detail: {
          bn: "`Console.ReadLine()` সবসময় `string?` দেয়; সরাসরি `int.Parse` না করে `int.TryParse(input, out int n)` ব্যবহার করলে ভুল ইনপুটে ক্র্যাশ হয় না।",
          en: "`Console.ReadLine()` returns `string?`. `int.TryParse(input, out int n)` returns `false` on bad input instead of throwing `FormatException`.",
        },
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "cs-t0-l2-q1",
        question: {
          bn: "একটি ই-কমার্স অ্যাপে পণ্যের দাম ও ট্যাক্স হিসাব করার জন্য নিচের কোন ডেটা টাইপটি সবচেয়ে নিরাপদ?",
          en: "Which C# type is the safest choice for product prices and tax calculations in an e-commerce app?",
        },
        options: [
          { bn: "`double`", en: "`double`" },
          { bn: "`float`", en: "`float`" },
          { bn: "`decimal`", en: "`decimal`" },
          { bn: "`char`", en: "`char`" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "`decimal` ১৬-বাইটের base-10 নম্বর, তাই `0.1m + 0.2m` ঠিক `0.3m` হয়। `double`/`float` বাইনারিতে হওয়ায় পয়সার হিসাব গড়বড় করে।",
          en: "`decimal` uses base-10 representation (16 bytes), avoiding IEEE-754 binary rounding drift on currency values.",
        },
      },
      {
        id: "cs-t0-l2-q2",
        question: {
          bn: "`var score = 100;` লেখার পর পরের লাইনে `score = \"A+\";` লিখলে কী হবে?",
          en: "What happens if you write `var score = 100;` and then `score = \"A+\";` on the next line?",
        },
        options: [
          { bn: "`score` নিজে নিজেই `string` হয়ে যাবে", en: "`score` automatically changes its type to `string`" },
          { bn: "কম্পাইল এরর হবে, কারণ `var` ইতিমধ্যেই `score`-কে `int` হিসেবে লক করেছে", en: "Compile-time error because `var` locked `score` as `int`" },
          { bn: "মানটি হয়ে যাবে `0`", en: "`score` becomes `0`" },
          { bn: "শুধু রানটাইমে ওয়ার্নিং দেবে", en: "Only a runtime warning appears" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "C#-এ `var` কম্পাইল টাইমে টাইপ অনুমান করে স্থায়ী করে দেয়। তাই `int` ভ্যারিয়েবলে পরে `string` রাখা যায় না।",
          en: "`var` is strictly statically typed—once inferred as `int`, assigning a `string` fails compilation.",
        },
      },
      {
        id: "cs-t0-l2-q3",
        question: {
          bn: "একটি স্ট্রিং ভ্যারিয়েবল `string input = \"abc\";` থেকে সংখ্যা বের করার সময় `int.Parse(input)` বনাম `int.TryParse(input, out int n)`-এর তফাত কী?",
          en: "For `string input = \"abc\";`, how does `int.TryParse` differ from `int.Parse`?",
        },
        options: [
          { bn: "`Parse` `0` দেয়, `TryParse` ক্র্যাশ করে", en: "`Parse` returns `0` while `TryParse` crashes" },
          { bn: "`Parse` `FormatException` ছুড়ে প্রোগ্রাম ভাঙতে পারে; `TryParse` ক্র্যাশ না করে `false` দেয়", en: "`Parse` throws `FormatException`, while `TryParse` safely returns `false`" },
          { bn: "দুটিই হুবহু একইভাবে কাজ করে", en: "Both behave identically" },
          { bn: "`TryParse` শুধু নেগেটিভ সংখ্যা নেয়", en: "`TryParse` accepts only negative numbers" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "অনিশ্চিত বা ইউজার ইনপুটের জন্য `TryParse` নিরাপদ কারণ এটি exception না তুলে শুধু `bool` ফলাফল দেয়।",
          en: "`TryParse` is ideal for untrusted or user input because it signals failure via a `bool` return value instead of throwing exceptions.",
        },
      },
      {
        id: "cs-t0-l2-q4",
        question: {
          bn: "`int truncated = (int)9.99;` চালানোর পর `truncated`-এর মান কত হবে?",
          en: "After `int truncated = (int)9.99;`, what is the value of `truncated`?",
        },
        options: [
          { bn: "`10` (রাউন্ড করে)", en: "`10` (rounded up)" },
          { bn: "`9` (দশমিক অংশ কেটে ফেলে)", en: "`9` (truncated toward zero)" },
          { bn: "কম্পাইল এরর", en: "Compile-time error" },
          { bn: "`9.99`", en: "`9.99`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Explicit `(int)` কাস্ট কখনো রাউন্ড করে না—এটি সরাসরি দশমিকের পরের অংশ ফেলে দিয়ে `9` রাখে। রাউন্ড করতে `Math.Round` লাগে।",
          en: "Explicit casting `(int)` truncates the fractional part rather than rounding. Use `Math.Round` when rounding is desired.",
        },
      },
      {
        id: "cs-t0-l2-q5",
        question: {
          bn: "নিচের কোন কোডটি `double`-এর বদলে `decimal` বানাতে সঠিক লিটারাল সাফিক্স ব্যবহার করেছে?",
          en: "Which declaration correctly uses the `decimal` literal suffix in C#?",
        },
        options: [
          { bn: "`decimal tax = 2.50;`", en: "`decimal tax = 2.50;`" },
          { bn: "`decimal tax = 2.50f;`", en: "`decimal tax = 2.50f;`" },
          { bn: "`decimal tax = 2.50m;`", en: "`decimal tax = 2.50m;`" },
          { bn: "`decimal tax = 2.50L;`", en: "`decimal tax = 2.50L;`" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "`m` (বা `M`) সাফিক্স `decimal`, `f` হলো `float`, আর `L` হলো `long`।",
          en: "Suffix `m` (or `M`) denotes `decimal`, `f` denotes `float`, and `L` denotes `long`.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Microsoft Learn — Built-in types (C# reference)",
        author: "Microsoft",
        section: { bn: "সব প্রিমিটিভ টাইপের রেঞ্জ ও মেমোরি সাইজ টেবিল", en: "Exact ranges and sizes for all C# built-in types" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/built-in-types",
      },
      {
        title: "Microsoft Learn — Casting and type conversions",
        author: "Microsoft",
        section: { bn: "Implicit বনাম Explicit কাস্ট ও `TryParse`", en: "Implicit/explicit conversions and parsing strings" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/types/casting-and-type-conversions",
      },
      {
        title: "W3Schools — C# Data Types & Type Casting",
        author: "W3Schools",
        section: { bn: "সহজ প্র্যাকটিস উদাহরণ", en: "Concise beginner reference with quick examples" },
        isFree: true,
        url: "https://www.w3schools.com/cs/cs_data_types.php",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "টাইপ সিস্টেম বোঝার ৪টি মূল শব্দ",
          en: "Four Essential Words for C# Types",
        },
        intro: {
          bn: "C#-এর ভ্যারিয়েবল ডিক্লারেশন পড়তে এই ৪টি ধারণা আগে পরিষ্কার করে নাও।",
          en: "Keep these four concepts clear—they explain 90% of C# compiler type messages.",
        },
        terms: [
          {
            term: "Value Type",
            meaning: {
              bn: "যে টাইপ (`int`, `double`, `decimal`, `bool`, `char`) তার আসল মান সরাসরি ভ্যারিয়েবলের বাক্সেই (সাধারণত Stack-এ) জমা রাখে।",
              en: "A type that stores its data directly inside the variable's own memory slot (typically on the Stack).",
            },
          },
          {
            term: "Reference Type",
            meaning: {
              bn: "`string` বা ক্লাস—যেখানে ভ্যারিয়েবলটি আসল ডেটা নয়, বরং Managed Heap-এ থাকা ডেটার ঠিকানা ধরে রাখে।",
              en: "A type like `string` or `class` where the variable stores a reference pointing to an object on the Managed Heap.",
            },
          },
          {
            term: "Implicit vs Explicit Cast",
            meaning: {
              bn: "ছোট থেকে বড় বাক্সে ডেটা না হারিয়ে রূপান্তর (implicit, যেমন `int` → `long`), বনাম ডেটা হারানোর ঝুঁকি জেনে জোরপূর্বক রূপান্তর (explicit, `(int)9.9`).",
              en: "Lossless widening (`int` → `long`) happens implicitly; potentially lossy narrowing (`(int)9.9`) requires an explicit cast.",
            },
          },
          {
            term: "TryParse Pattern",
            meaning: {
              bn: "স্ট্রিং থেকে নিরাপদে সংখ্যা বের করার .NET প্যাটার্ন—সফল হলে `true` ও `out` ভ্যারিয়েবলে মান, ব্যর্থ হলে ক্র্যাশ ছাড়া `false`।",
              en: "The idiomatic .NET pattern returning `true` with an `out` value on success, or `false` with zero exceptions on failure.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "প্রথম চেষ্টা: `double` দিয়ে টাকা আর `5 / 2` দিয়ে গড়!",
          en: "First Attempt: `double` for Money & Integer Division `5 / 2`",
        },
        intro: {
          bn: "এই কোড কোনো এরর বা ওয়ার্নিং দেয় না—তবুও প্রতিটি হিসাব নীরবে ভুল উত্তর দেয়!",
          en: "Zero compiler errors, zero warnings—yet both calculations produce silently wrong numbers!",
        },
        lang: "csharp",
        code: `double a = 0.1;
double b = 0.2;
double avg = 5 / 2;

Console.WriteLine(a + b);
Console.WriteLine(avg);`,
        output: `0.30000000000000004
2`,
        whyItFailed: [
          {
            bn: "`0.1` এবং `0.2` বাইনারিতে অসীম পৌনঃপুনিক ভগ্নাংশ, তাই `double`-এ যোগ করলে শেষে `4` উঁকি দেয়—`a + b == 0.3` করলে **`false`** আসবে!",
            en: "`0.1` and `0.2` repeat infinitely in binary, so `a + b == 0.3` evaluates to **`false`**!",
          },
          {
            bn: "`5 / 2`-এ দুটি অপারেন্ডই `int`—তাই C# আগে পূর্ণসংখ্যায় ভাগ করে `2` বের করে, পরে সেটিকে `double` (`2.0`) বানায়।",
            en: "Both `5` and `2` are `int` literals, so integer division truncates to `2` *before* assigning into `double avg`.",
          },
          {
            bn: "সমাধান: টাকার হিসাবে `decimal` (`0.1m + 0.2m`), আর সঠিক দশমিক ভাগফলে `5.0 / 2` ব্যবহার করো।",
            en: "Fix: use `decimal` (`0.1m + 0.2m`) for currency, and write `5.0 / 2` (or `(double)5 / 2`) for fractional division.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: সংখ্যা ও লজিক্যাল টাইপ ডিক্লেয়ার করো",
            en: "Step 1: Declare Numeric and Boolean Value Types",
          },
          explain: {
            bn: "প্রতিটি প্রিমিটিভ টাইপের নিজস্ব মেমোরি আকার আছে—প্রয়োজন অনুযায়ী সবচেয়ে পরিষ্কার টাইপটি বেছে নাও।",
            en: "Pick the exact type matching your data's domain and precision needs.",
          },
          lang: "csharp",
          code: `int age = 24;
long views = 9_500_000_000L;
double distanceKm = 12.75;
decimal balance = 1500.75m;
bool isActive = true;

Console.WriteLine(age);
Console.WriteLine(views);
Console.WriteLine(distanceKm);
Console.WriteLine(balance);
Console.WriteLine(isActive);`,
          output: `24
9500000000
12.75
1500.75
True`,
          breakdown: [
            {
              bn: "`int` সর্বোচ্চ প্রায় `2.1 billion` পর্যন্ত ধরে; তার বেশি হলে `long` (সাফিক্স `L`) দরকার।",
              en: "`int` tops out around `2.14 billion`; anything larger requires `long` (suffix `L`).",
            },
            {
              bn: "`Console.WriteLine(isActive)` C#-এ প্রথম অক্ষর বড় করে `True` বা `False` প্রিন্ট করে।",
              en: "`Console.WriteLine` prints booleans capitalized as `True` or `False`.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: `char`, `string`, ও `var` ইনফারেন্স",
            en: "Step 2: Work with `char`, `string`, and `var`",
          },
          explain: {
            bn: "একটি অক্ষরের জন্য সিঙ্গেল কোট (`'A'`), টেক্সটের জন্য ডাবল কোট (`\"Dhaka\"`)। আর টাইপ স্পষ্ট হলে `var` লিখলে কোড সংক্ষিপ্ত থাকে।",
            en: "Single quotes hold exactly one UTF-16 `char`; double quotes create a `string`. Use `var` when the right-hand side is obvious.",
          },
          lang: "csharp",
          code: `char grade = 'A';
string city = "Dhaka";
var year = 2026;          // inferred as int
var price = 49.99m;       // inferred as decimal

Console.WriteLine(grade);
Console.WriteLine(city);
Console.WriteLine(year.GetType().Name);
Console.WriteLine(price.GetType().Name);`,
          output: `A
Dhaka
Int32
Decimal`,
          breakdown: [
            {
              bn: "`GetType().Name` প্রমাণ করে `var` রানটাইমে সত্যিই `Int32` (`int`) এবং `Decimal` (`decimal`) তৈরি করেছে।",
              en: "`GetType().Name` proves `var` resolved cleanly to `Int32` (`int`) and `Decimal` (`decimal`).",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: Implicit বনাম Explicit কাস্টিং",
            en: "Step 3: Perform Safe Implicit and Explicit Casts",
          },
          explain: {
            bn: "বড় বাক্সে রাখা স্বয়ংক্রিয়; ছোট বাক্সে রাখতে হলে তোমাকে `(int)` লিখে কম্পাইলারকে নিশ্চিত করতে হয় যে ভগ্নাংশ কাটা গেলে সমস্যা নেই।",
            en: "Widening happens automatically; narrowing requires an explicit cast operator so truncation is intentional.",
          },
          lang: "csharp",
          code: `int count = 7;
double exactAvg = 5.0 / 2;   // 2.5 (floating division!)
double widened = count;      // implicit: int -> double
int truncated = (int)9.99;   // explicit: drops .99 -> 9

Console.WriteLine(exactAvg);
Console.WriteLine(widened);
Console.WriteLine(truncated);`,
          output: `2.5
7
9`,
          breakdown: [
            {
              bn: "দশমিক ভাগফল পেতে অন্তত একটি অপারেন্ডকে `double` (`5.0`) অথবা `(double)5` হতে হবে।",
              en: "Making at least one operand `double` (`5.0` or `(double)5`) promotes the division to floating point.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: `Console.ReadLine()` + `int.TryParse` প্যাটার্ন",
            en: "Step 4: Read User Input Safely with `TryParse`",
          },
          explain: {
            bn: "টার্মিনাল থেকে ইউজার যা টাইপ করে তার সবই `string?` (কারণ Ctrl+Z/EOF হলে `null` আসতে পারে)। তাই `TryParse` দিয়ে যাচাই করে নাও।",
            en: "`Console.ReadLine()` returns `string?` because stdin can close with `null`. Always validate it with `TryParse` before doing math.",
          },
          lang: "csharp",
          code: `string? goodInput = "28";
string? badInput = "twenty-eight";

bool ok1 = int.TryParse(goodInput, out int age1);
bool ok2 = int.TryParse(badInput, out int age2);

Console.WriteLine(ok1 + " -> " + age1);
Console.WriteLine(ok2 + " -> " + age2);`,
          output: `True -> 28
False -> 0`,
          breakdown: [
            {
              bn: "ভুল টেক্সট (`\"twenty-eight\"`) দিলেও প্রোগ্রাম ক্র্যাশ করেনি—`ok2` হয়েছে `False` এবং `age2` ডিফল্ট `0`।",
              en: "On invalid text, `TryParse` never throws—it sets `ok2` to `False` and assigns the default value `0` to `age2`.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "সতর্কতা: লিটারাল সাফিক্স ও কোট চিহ্নের ভুল",
          en: "Watch Out: Literal Suffixes and Quote Marks",
        },
        items: [
          {
            symbol: "2.50 vs 2.50m vs 2.50f",
            context: { bn: "দশমিক সংখ্যার সাফিক্স", en: "Floating/decimal suffixes" },
            meaning: {
              bn: "কোনো সাফিক্স না দিলে C# ধরে `double`; `m` মানে `decimal` (টাকা); `f` মানে `float` (গেম গ্রাফিক্স)।",
              en: "Unsuffixed decimals are `double`; `m` makes a `decimal`; `f` makes a 32-bit `float`.",
            },
          },
          {
            symbol: "'A' vs \"A\"",
            context: { bn: "সিঙ্গেল বনাম ডাবল কোট", en: "Single vs double quotes" },
            meaning: {
              bn: "`'A'` একটি `char` (২ বাইট); `\"A\"` একটি `string` অবজেক্ট (Heap-এ)। দুটির টাইপ আলাদা!",
              en: "`'A'` is a `char` value type; `\"A\"` is a `string` reference type—they are not interchangeable.",
            },
          },
          {
            symbol: "string? vs string",
            context: { bn: "প্রশ্নবোধক চিহ্ন (`?`)", en: "Trailing `?` on a reference type" },
            meaning: {
              bn: "`string?` মানে এই ভ্যারিয়েবলে `null` থাকতে পারে—যেমন `Console.ReadLine()`-এর ফলাফল।",
              en: "`string?` warns you that `null` is a possible value (Nullable Reference Types enabled).",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "199.50m",
          type: "decimal",
          value: "199.50 (16 bytes)",
          explanation: {
            bn: "বেস-১০ নিখুঁত দশমিক মান—টাকা, বেতন, ভ্যাট ও ইনভয়েসের জন্য।",
            en: "Base-10 exact decimal value stored in 16 bytes, ideal for financial totals.",
          },
        },
        {
          expr: "5 / 2",
          type: "int",
          value: "2",
          explanation: {
            bn: "দুটি `int` ভাগ করলে দশমিক অংশ বাদ পড়ে যায়।",
            en: "Integer division discards the remainder completely.",
          },
        },
        {
          expr: "(int)9.99",
          type: "int",
          value: "9",
          explanation: {
            bn: "Explicit cast দশমিক অংশ কেটে দেয় (রাউন্ড করে না)।",
            en: "Explicit narrowing cast truncates toward zero without rounding.",
          },
        },
        {
          expr: "int.TryParse(\"42\", out int n)",
          type: "bool",
          value: "true (n = 42)",
          explanation: {
            bn: "পার্সিং সফল হলে `true` রিটার্ন করে এবং `n`-এ `42` বসিয়ে দেয়।",
            en: "Returns `true` and populates `n` with `42` without throwing exceptions.",
          },
        },
      ],
      traps: [
        {
          title: {
            bn: "Trap 1: `double` থেকে `int`-এ কাস্ট ছাড়া অ্যাসাইন → `CS0266`",
            en: "Trap 1: Assigning `double` to `int` Without a Cast → `CS0266`",
          },
          severity: "compile-error",
          lang: "csharp",
          incorrectCode: `double exact = 42.8;
int count = exact;`,
          errorOutput: `error CS0266: Cannot implicitly convert type 'double' to 'int'. An explicit conversion exists (are you missing a cast?)`,
          correctCode: `double exact = 42.8;
int count = (int)exact;          // truncates to 42
int rounded = (int)Math.Round(exact); // 43`,
          explanation: {
            bn: "ভগ্নাংশ হারিয়ে যাওয়ার ঝুঁকি থাকায় C# নিজে থেকে `double` → `int` করে না; `(int)` অথবা `Math.Round` দিয়ে অভিপ্রায় স্পষ্ট করো।",
            en: "Because data could be lost, C# requires an explicit cast `(int)` or `Math.Round` to acknowledge narrowing.",
          },
        },
        {
          title: {
            bn: "Trap 2: `decimal`-এ `m` সাফিক্স ভুলে যাওয়া → `CS0664`",
            en: "Trap 2: Forgetting the `m` Suffix on `decimal` → `CS0664`",
          },
          severity: "compile-error",
          lang: "csharp",
          incorrectCode: `decimal price = 19.99;`,
          errorOutput: `error CS0664: Literal of type double cannot be implicitly converted to type 'decimal'; use an 'M' suffix to create a literal of this type`,
          correctCode: `decimal price = 19.99m;`,
          explanation: {
            bn: "যেকোনো দশমিক লিটারাল ডিফল্টভাবে `double`। `decimal`-এ রাখতে `m` (বা `M`) সাফিক্স বাধ্যতামূলক।",
            en: "Bare floating-point literals default to `double`. Append `m` (or `M`) to make it a true `decimal` literal.",
          },
        },
        {
          title: {
            bn: "Trap 3: অজানা ইনপুটে `int.Parse` → `FormatException` ক্র্যাশ",
            en: "Trap 3: Unchecked `int.Parse` on Bad Input → `FormatException`",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `string userInput = "abc";
int age = int.Parse(userInput);
Console.WriteLine(age);`,
          errorOutput: `Unhandled exception. System.FormatException: The input string 'abc' was not in a correct format.`,
          correctCode: `string userInput = "abc";
if (int.TryParse(userInput, out int age))
{
    Console.WriteLine(age);
}
else
{
    Console.WriteLine("Please enter a valid whole number.");
}`,
          explanation: {
            bn: "ইউজারের টাইপ করা টেক্সট কখনোই বিশ্বস্ত নয়! `int.TryParse` ব্যবহার করলে ভুল ইনপুটে অ্যাপ ক্র্যাশ না করে সুন্দর মেসেজ দেখায়।",
            en: "Never trust raw user text. `int.TryParse` converts invalid input into a safe `false` branch instead of crashing.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "ইন্টজার ওভারফ্লো (`checked`) এবং `double` বনাম `decimal`-এর আসল পার্থক্য",
          en: "Integer Overflow (`checked`) and Why `decimal` Exists",
        },
        intro: {
          bn: "সিনিয়র ডেভেলপাররা শুধু ডেটা টাইপ মনে রাখে না—তারা জানে সীমা ছাড়ালে (overflow) C# কী করে।",
          en: "Beyond memorizing ranges, strong C# engineers understand what happens when arithmetic crosses a type's limit.",
        },
        blocks: [
          {
            title: {
              bn: "১. `int.MaxValue + 1` ডিফল্টভাবে নীরবে নেগেটিভ হয়ে যায়!",
              en: "1. Silent Wrap-Around vs `checked` Overflow",
            },
            body: {
              bn: "পারফরম্যান্সের জন্য C# ডিফল্টভাবে `unchecked` মোডে চলে—তাই `int.MaxValue + 1` ক্র্যাশ না করে `-2147483648` হয়ে যায়! আর্থিক বা নিরাপত্তা-সংবেদনশীল গণনায় `checked { ... }` দিলে `OverflowException` ধরে নিরাপদে থামা যায়।",
              en: "By default, integer overflow silently wraps around (`int.MaxValue + 1` becomes `int.MinValue`). Wrap sensitive arithmetic in `checked { ... }` to throw `OverflowException` instead.",
            },
            lang: "csharp",
            code: `int max = int.MaxValue;
int wrapped = unchecked(max + 1); // -2147483648 (silent wrap!)
Console.WriteLine(wrapped);`,
          },
          {
            title: {
              bn: "২. `string` কেন immutable?",
              en: "2. `string` Lives on the Heap and Cannot Change in Place",
            },
            body: {
              bn: "C#-এ `string` একবার তৈরি হলে তার অক্ষরগুলো বদলানো যায় না (immutable)। টেক্সট জোড়া লাগালে প্রতিবার নতুন `string` তৈরি হয়—এটি থ্রেড-সেফ ও নিরাপদ, তবে বিশাল লুপের ভেতরে অনেক টেক্সট জোড়া দিতে `StringBuilder` ব্যবহার করা উচিত।",
              en: "Strings in C# are immutable Heap objects. Modifying a string always allocates a new copy, making it safe to share across threads (and explaining why `StringBuilder` is used for heavy loops).",
            },
          },
        ],
        checklist: [
          {
            bn: "টাকা, দাম, ও ট্যাক্সের জন্য সবসময় `decimal` (`m` সাফিক্সসহ) ব্যবহার করো।",
            en: "Use `decimal` with the `m` suffix for all currency and tax math.",
          },
          {
            bn: "ইউজার ইনপুট কনভার্ট করতে `Parse`-এর বদলে `TryParse` ব্যবহার করো।",
            en: "Validate external strings using `TryParse` before operating on them.",
          },
          {
            bn: "পূর্ণসংখ্যা ভাগে দশমিক চাইলে অন্তত একটি সংখ্যাকে `double`/`decimal` হিসেবে লেখো (`5.0 / 2`)।",
            en: "Prevent silent integer division truncation by using a floating/decimal operand (`5.0 / 2`).",
          },
          {
            bn: "`Console.ReadLine()`-এর রিটার্ন টাইপ `string?` হিসেবে গ্রহণ করো।",
            en: "Type `Console.ReadLine()` results as `string?` to stay honest with nullable analysis.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: নিরাপদ অর্ডার ক্যালকুলেটর",
          en: "Mini Challenge: Safe Checkout Total Calculator",
        },
        prompt: {
          bn: "একটি `decimal unitPrice = 249.75m;` এবং `decimal vatRate = 0.075m;` নাও। একটি স্ট্রিং ইনপুট `Console.ReadLine()` থেকে (বা টেস্ট স্ট্রিং থেকে) `int.TryParse` দিয়ে পরিমাণ (`quantity`) পড়ো। পরিমাণ ১ বা তার বেশি হলে মোট দাম হিসাব করে দেখাও, নাহলে এরর মেসেজ প্রিন্ট করো।",
          en: "Start with `decimal unitPrice = 249.75m;` and `decimal vatRate = 0.075m;`. Safely parse quantity via `int.TryParse`. If valid and positive, compute and print subtotal, VAT, and grand total; otherwise print a friendly error message.",
        },
        hint: {
          bn: "`if (int.TryParse(raw, out int qty) && qty > 0)` চেকটি ব্যবহার করে ভেতরে `decimal` হিসাব করো।",
          en: "Combine `int.TryParse(raw, out int qty) && qty > 0` before multiplying `unitPrice * qty`.",
        },
        lang: "csharp",
        sampleSolution: `decimal unitPrice = 249.75m;
decimal vatRate = 0.075m;

Console.Write("Enter quantity: ");
string? rawQty = Console.ReadLine();

if (int.TryParse(rawQty, out int qty) && qty > 0)
{
    decimal subtotal = unitPrice * qty;
    decimal vat = Math.Round(subtotal * vatRate, 2);
    decimal grandTotal = subtotal + vat;

    Console.WriteLine("Subtotal:    " + subtotal);
    Console.WriteLine("VAT (7.5%):  " + vat);
    Console.WriteLine("Grand Total: " + grandTotal);
}
else
{
    Console.WriteLine("Invalid quantity. Please enter a positive integer.");
}`,
      },
      nextBridge: {
        text: {
          bn: "এখন তুমি ডেটাকে সঠিক টাইপের বাক্সে নিরাপদে জমা রাখতে ও রূপান্তর করতে পারো! পরের ধাপে শিখব কীভাবে **String Interpolation (`$\"\"`)**, অপারেটর, এবং **`if/else` ও আধুনিক `switch` expression** দিয়ে প্রোগ্রামে বুদ্ধিমান সিদ্ধান্ত নিতে হয়।",
          en: "You can now store and validate typed data cleanly. Next, let's give your program decision-making power with operators, string interpolation (`$\"\"`), `if/else`, and modern `switch` expressions.",
        },
        nextSlug: "csharp-operators-strings-control",
        nextTitle: {
          bn: "অপারেটর, স্ট্রিং ও কন্ট্রোল ফ্লো",
          en: "Operators, Strings & Control Flow",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 3: csharp-operators-strings-control
  // =========================================================================
  {
    slug: "csharp-operators-strings-control",
    stageId: 1,
    order: 3,
    codeMode: "csharp-only",
    csharpCurriculumTier: 0,
    title: {
      bn: "অপারেটর, String Interpolation ও কন্ট্রোল ফ্লো (`if`, `switch`)",
      en: "Operators, String Interpolation & Control Flow (`if`, `switch`)",
    },
    shortTitle: {
      bn: "অপারেটর, স্ট্রিং ও `switch`",
      en: "Operators, Strings & `switch`",
    },
    summary: {
      bn: "গাণিতিক ও লজিক্যাল অপারেটর (`&&`, `||`, `!`), পরিষ্কার String Interpolation (`$\"\"`), `if / else if / else`, টার্নারি (`?:`), `switch` স্টেটমেন্ট, এবং আধুনিক `switch` expression-এর প্রথম পরিচয়।",
      en: "Master arithmetic and short-circuit logical operators (`&&`, `||`, `!`), string interpolation (`$\"\"`), `if/else`, ternary `?:`, `switch` statements, and modern `switch` expressions.",
    },
    readMinutes: 12,
    difficulty: "Apprentice",
    prerequisites: ["csharp-variables-data-types"],
    whyItMatters: {
      bn: "প্রতিটি সফটওয়্যারের আসল বুদ্ধি হলো সিদ্ধান্ত নেওয়া: লগইন ঠিক আছে কি না, ডিসকাউন্ট পাবে কি না, কোন HTTP স্ট্যাটাস কোড ফেরত যাবে। অপরিচ্ছন্ন `+` কনক্যাটেনেশন ও ভুল `if/else` ক্রম থেকে জন্ম নেয় সবচেয়ে বেশি লজিক বাগ—যেখানে কোড ক্র্যাশ করে না কিন্তু ভুল উত্তর দেয়!",
      en: "Real software earns its keep by making decisions: validating credentials, applying discounts, or routing API responses. Messy string concatenation and misordered `if/else` branches are the leading source of silent logic bugs.",
    },
    mentalModel: {
      heading: {
        bn: "রেলওয়ে সুইচ ও শর্ট-সার্কিট গার্ড",
        en: "Railway Track Switches & Short-Circuit Guards",
      },
      paragraphs: [
        {
          bn: "একটি `if / else if / else` চেইন হলো রেললাইনের ক্রমিক সুইচ: **উপর থেকে নিচে** প্রথম যে শর্তটি `true` হবে, প্রোগ্রাম শুধু সেই ট্র্যাকেই ঢুকবে এবং নিচের বাকি শর্তগুলো আর ছুঁয়েও দেখবে না! তাই সবচেয়ে নির্দিষ্ট/বড় সীমাগুলো (`score >= 90`) সবসময় আগে রাখতে হয়।",
          en: "An `if / else if / else` chain acts like sequential track switches checked **top to bottom**. The very first branch evaluating to `true` wins, and every branch below it is skipped—so put the narrowest or highest conditions first.",
        },
        {
          bn: "লজিক্যাল `&&` (AND) এবং `||` (OR) হলো **short-circuit** অপারেটর। মানে `a && b`-এ যদি `a` শুরুতেই `false` হয়, তবে C# কখনোই `b` চালায় না! এটি দিয়ে আমরা ক্র্যাশ এড়াই: `text != null && text.Length > 0`।",
          en: "Logical `&&` and `||` **short-circuit**. In `a && b`, if `a` is `false`, `b` is never evaluated—letting you write safe guards like `text != null && text.Length > 0` without risking a `NullReferenceException`.",
        },
        {
          bn: "আধুনিক C#-এ **String Interpolation** (`$\"Total: {total:F2}\"`) এবং **`switch` expression** কোডকে অনেক ছোট, পরিষ্কার ও নিরাপদ করে। `switch` expression সরাসরি একটি **মান রিটার্ন** করে এবং কোনো কেস বাদ পড়লে কম্পাইলার নিজেই সতর্ক করে!",
          en: "Modern C# pairs **string interpolation** (`$\"Total: {total:F2}\"`) with **switch expressions** that directly return values and receive exhaustiveness checking from the compiler.",
        },
      ],
      analogy: {
        bn: "ক্লাসিক `switch` স্টেটমেন্ট হলো নির্দেশনার বোর্ড ('যদি ১ হয় তবে এটি করো, তারপর `break`'); আর আধুনিক `switch` expression হলো একটি পরিষ্কার lookup টেবিল ('১ দিলে এটি ফেরত পাও, বাকি সবের জন্য `_`')।",
        en: "A classic `switch` statement is a branching script of actions ending in `break`; a `switch` expression is a crisp lookup table that maps each pattern directly to a result value.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: `int x = 10; bool ok = (x > 20) && (++x > 10);` — এই লাইন শেষে `x`-এর মান কত হবে? `10` নাকি `11`?",
        en: "Predict first: after `int x = 10; bool ok = (x > 20) && (++x > 10);`, what is `x` — `10` or `11`?",
      },
      answer: {
        bn: "**`10`**! কারণ বামপাশের `(x > 20)` শুরুতেই `false` হয়ে গেছে। Short-circuit `&&` আর ডানপাশের `++x` কখনো চালায়নি!",
        en: "**`10`**! Because `(x > 20)` is already `false`, short-circuit `&&` skips evaluating `(++x > 10)` completely.",
      },
    },
    visualizerId: "csharp-vars-boxes",
    visualizerIntro: {
      bn: "নিচের ভ্যারিয়েবল ও কন্ডিশন বক্সে দেখে নাও কীভাবে `bool`, সংখ্যা, আর `string` মানগুলো `if (int.TryParse(...))` শাখায় প্রবাহিত হয়ে নিরাপদ সিদ্ধান্ত তৈরি করে।",
      en: "Inspect how typed `bool`, numeric, and `string` values drive safe conditional branching inside the `TryParse` guard below.",
    },
    codeExample: {
      title: {
        bn: "String Interpolation, `if/else`, টার্নারি ও আধুনিক `switch` Expression",
        en: "String Interpolation, `if/else`, Ternary & Modern `switch` Expression",
      },
      description: {
        bn: "একটি স্টুডেন্ট গ্রেডিং ও স্ট্যাটাস ইভ্যালুয়েটর—যেখানে একই কোডে interpolation, short-circuit `&&`, এবং `switch` expression ব্যবহার করা হয়েছে।",
        en: "A crisp student grading helper combining interpolated formatting, logical guards, ternary output, and a relational `switch` expression.",
      },
      c: {
        code: `// C#-only foundation lesson.
// Equivalent C uses printf(), && / ||, if/else, and switch statements.`,
        note: {
          bn: "এই লেসনটি সম্পূর্ণ C#/.NET-কেন্দ্রিক। C# ট্যাবটি দেখো।",
          en: "This lesson focuses exclusively on C#.",
        },
        runCmd: "dotnet run",
      },
      rust: {
        code: `// C#-only foundation lesson.
// Equivalent Rust uses format!(), if/else expressions, and exhaustive match arms.`,
        note: {
          bn: "এই লেসনটি সম্পূর্ণ C#/.NET-কেন্দ্রিক। C#-এর `switch` expression অনেকটা Rust-এর `match`-এর মতোই শক্তিশালী!",
          en: "This lesson focuses exclusively on C#. C#'s `switch` expression feels very similar to Rust's `match`.",
        },
        runCmd: "dotnet run",
      },
      csharp: {
        code: `string student = "Tariq";
int score = 86;
bool hasSubmittedLab = true;
decimal scholarship = 0m;

// Short-circuit AND guard
bool eligible = score >= 80 && hasSubmittedLab;

// Modern switch expression with relational patterns
string grade = score switch
{
    >= 90 => "A+",
    >= 80 => "A",
    >= 70 => "B",
    >= 60 => "C",
    _     => "F" // discard arm handles every remaining case
};

// Classic if/else when executing side effects
if (eligible)
{
    scholarship = 500.00m;
}
else if (score >= 60)
{
    scholarship = 100.00m;
}

// Ternary operator for concise binary choice
string status = score >= 60 ? "PASSED" : "NEEDS RETRY";

// String interpolation with format specifiers
Console.WriteLine($"Student:     {student}");
Console.WriteLine($"Score/Grade: {score} ({grade}) - {status}");
Console.WriteLine($"Scholarship: {scholarship:F2} USD");`,
        note: {
          bn: "`{scholarship:F2}` ফরম্যাট স্পেসিফায়ার সংখ্যাটিকে সবসময় দশমিকের পর ঠিক ২ ঘর (`500.00`) দেখায়।",
          en: "The `:F2` format specifier inside `$\"...\"` always formats numbers with two decimal places (`500.00`).",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "`$\"...\"` Interpolation সবচেয়ে পরিষ্কার", en: "Prefer `$\"...\"` Interpolation" },
        detail: {
          bn: "`\"Hi \" + name + \", score: \" + score` লেখার বদলে `$\"Hi {name}, score: {score}\"` লেখো—পড়া ও ফরম্যাট করা অনেক সহজ।",
          en: "String interpolation beats chained `+` concatenation for readability and supports format specifiers like `:F2` and `:N0`.",
        },
      },
      {
        title: { bn: "`if / else if` সবসময় বড় বা নির্দিষ্ট শর্ত থেকে শুরু করো", en: "Order `if / else if` From Most Specific" },
        detail: {
          bn: "প্রথম সত্য শর্তই চলে; তাই `>= 60`-কে `>= 90`-এর আগে বসালে সব নম্বরই ভুল গ্রেড পাবে।",
          en: "Because execution stops at the first match, placing broad thresholds first shadows every narrower check below.",
        },
      },
      {
        title: { bn: "মান রিটার্নে `switch` Expression, অ্যাকশনে `switch` Statement", en: "`switch` Expression for Values" },
        detail: {
          bn: "কোনো ভ্যারিয়েবলে মান বসাতে হলে `switch` expression ব্যবহার করো এবং সবসময় `_` ডিফল্ট আর্ম রাখো।",
          en: "Use `switch` expressions whenever mapping an input to a value, and include the `_` discard arm for exhaustiveness.",
        },
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "cs-t0-l3-q1",
        question: {
          bn: "`string? msg = null; bool hasText = msg != null && msg.Length > 0;` — এই কোডটি কেন ক্র্যাশ করে না?",
          en: "Why does `string? msg = null; bool hasText = msg != null && msg.Length > 0;` NOT throw `NullReferenceException`?",
        },
        options: [
          { bn: "`null` স্ট্রিংয়ের দৈর্ঘ্য সবসময় `0` হয়", en: "`null` strings have length `0`" },
          { bn: "`&&` শর্ট-সার্কিট হওয়ায় `msg != null` মিথ্যা হলে `msg.Length` কখনোই চালানো হয় না", en: "Short-circuit `&&` stops immediately when `msg != null` is `false`, never reading `msg.Length`" },
          { bn: "C#-এ `null` কখনো ক্র্যাশ করে না", en: "C# ignores null dereferences" },
          { bn: "কম্পাইলার লাইনটি মুছে দেয়", en: "The compiler deletes the expression" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "বামপাশের শর্ত `false` হওয়ায় `&&` সাথে সাথে `false` রিটার্ন করে; তাই `msg.Length` এক্সিকিউটই হয় না।",
          en: "When the left operand of `&&` is `false`, the right operand is skipped entirely.",
        },
      },
      {
        id: "cs-t0-l3-q2",
        question: {
          bn: "`decimal fee = 12.5m; Console.WriteLine($\"Fee: {fee:F2}\");` কী প্রিন্ট করবে?",
          en: "What does `decimal fee = 12.5m; Console.WriteLine($\"Fee: {fee:F2}\");` print?",
        },
        options: [
          { bn: "`Fee: {fee:F2}`", en: "`Fee: {fee:F2}`" },
          { bn: "`Fee: 12.5`", en: "`Fee: 12.5`" },
          { bn: "`Fee: 12.50`", en: "`Fee: 12.50`" },
          { bn: "`Fee: 13`", en: "`Fee: 13`" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "`:F2` মানে fixed-point format with 2 decimal digits, তাই `12.5m` দেখাবে `12.50`।",
          en: "The `:F2` specifier formats numeric values with exactly two digits after the decimal point.",
        },
      },
      {
        id: "cs-t0-l3-q3",
        question: {
          bn: "ক্লাসিক `switch` স্টেটমেন্টে একটি নন-এম্পটি `case` ব্লকের শেষে `break;` ভুলে গেলে C# কী করে?",
          en: "What happens in C# when you forget `break;` at the end of a non-empty `case` block in a `switch` statement?",
        },
        options: [
          { bn: "পরের `case`-এ নীরবে পড়ে যায় (C-এর মতো fall-through)", en: "It silently falls through into the next `case` like C" },
          { bn: "কম্পাইল এরর `CS0163` দেয়", en: "It produces compile error `CS0163`" },
          { bn: "প্রোগ্রাম থেমে যায়", en: "It pauses waiting for user input" },
          { bn: "স্বয়ংক্রিয়ভাবে `return` হয়ে যায়", en: "It automatically returns from the program" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "C/C++-এর দুর্ঘটনাজনিত fall-through বাগ বন্ধ করতে C# নন-এম্পটি `case`-এর শেষে `break;` বা `return;` বাধ্যতামূলক করে।",
          en: "C# forbids implicit fall-through between non-empty cases (`CS0163`) to eliminate a notorious class of C bugs.",
        },
      },
      {
        id: "cs-t0-l3-q4",
        question: {
          bn: "আধুনিক `switch` expression-এ `_` (underscore) আর্মটির কাজ কী?",
          en: "What is the role of the `_` arm inside a C# `switch` expression?",
        },
        options: [
          { bn: "একটি ভ্যারিয়েবলের মান শূন্য করে দেওয়া", en: "Resets a variable to zero" },
          { bn: "অন্য কোনো প্যাটার্নের সাথে না মিললে বাকি সব মান ধরে ফেলা (discard / default)", en: "Acts as the catch-all discard pattern (equivalent to `default`)" },
          { bn: "লুপ থেকে বেরিয়ে যাওয়া", en: "Breaks out of a loop" },
          { bn: "কমেন্ট শুরু করা", en: "Starts an inline comment" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`_` হলো discard pattern—আগের কোনো আর্ম না মিললে এটি ডিফল্ট মান রিটার্ন করে এবং `switch`-কে exhaustive করে।",
          en: "The discard pattern `_` matches every remaining value so the `switch` expression handles all possible inputs cleanly.",
        },
      },
      {
        id: "cs-t0-l3-q5",
        question: {
          bn: "`int score = 95;` এর জন্য `if (score >= 60) grade = \"C\"; else if (score >= 90) grade = \"A+\";` চালালে `grade` কী হবে?",
          en: "For `int score = 95;`, what is `grade` after running `if (score >= 60) grade = \"C\"; else if (score >= 90) grade = \"A+\";`?",
        },
        options: [
          { bn: "`\"A+\"`", en: "`\"A+\"`" },
          { bn: "`\"C\"` — কারণ প্রথম `true` শর্তেই চেইন থেমে যায় এবং `>= 90` কখনো পরীক্ষা হয় না", en: "`\"C\"` — because the chain stops at the first `true` branch and never checks `>= 90`" },
          { bn: "কম্পাইল এরর হবে", en: "It causes a compile-time error" },
          { bn: "`\"C\"` ও `\"A+\"` দুটিই পরপর চলবে", en: "Both `\"C\"` and `\"A+\"` execute" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`if / else if` উপর থেকে নিচে পরীক্ষা হয় এবং প্রথম সত্য শর্তেই থেমে যায়। `95 >= 60` সত্য হওয়ায় `\"C\"` সেট হয়ে যায়—তাই সবচেয়ে নির্দিষ্ট/উচ্চ শর্ত (`>= 90`) সবসময় আগে রাখতে হয়।",
          en: "`if / else if` chains evaluate top-to-bottom and exit on the first `true` match. Since `95 >= 60` succeeds first, `>= 90` is shadowed—always place stricter or higher thresholds first.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Microsoft Learn — String interpolation in C#",
        author: "Microsoft",
        section: { bn: "`$\"...\"`, অ্যালাইনমেন্ট ও ফরম্যাট স্পেসিফায়ার", en: "Formatting expressions inside interpolated strings" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/tokens/interpolated",
      },
      {
        title: "Microsoft Learn — `switch` expression",
        author: "Microsoft",
        section: { bn: "আধুনিক প্যাটার্ন-ম্যাচিং `switch` এক্সপ্রেশন", en: "Pattern matching with concise `switch` expressions" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/switch-expression",
      },
      {
        title: "W3Schools — C# Conditions & Operators",
        author: "W3Schools",
        section: { bn: "`if/else`, টার্নারি ও `switch` উদাহরণ", en: "Quick examples of operators and branching" },
        isFree: true,
        url: "https://www.w3schools.com/cs/cs_conditions.php",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "সিদ্ধান্ত নেওয়ার আগে ৪টি জরুরি শব্দ",
          en: "Four Words for Operators and Branching",
        },
        intro: {
          bn: "কন্ট্রোল ফ্লোর কোড পড়া ও ডিবাগ করার আগে এই ৪টি শব্দ পরিষ্কার রাখো।",
          en: "Keep these four ideas in mind whenever you read branching logic.",
        },
        terms: [
          {
            term: "Short-Circuit Evaluation",
            meaning: {
              bn: "`&&` অথবা `||` যখন বামপাশের মান দেখেই চূড়ান্ত ফলাফল নিশ্চিত করে ডানপাশের অংশ না চালিয়ে থেমে যায়।",
              en: "Skipping the right side of `&&` or `||` once the left side already determines the boolean result.",
            },
          },
          {
            term: "String Interpolation ($\"\")",
            meaning: {
              bn: "স্ট্রিংয়ের আগে `$` বসিয়ে `{}`-এর ভেতর সরাসরি ভ্যারিয়েবল বা এক্সপ্রেশন লেখার আধুনিক C# উপায়।",
              en: "Prefixing a string with `$` so `{expression}` placeholders evaluate cleanly inside the text.",
            },
          },
          {
            term: "Ternary Operator (?:)",
            meaning: {
              bn: "এক লাইনে ছোট দুই-শাখার সিদ্ধান্ত: `condition ? valueIfTrue : valueIfFalse`।",
              en: "A compact inline conditional expression choosing between two values based on a boolean condition.",
            },
          },
          {
            term: "Switch Expression",
            meaning: {
              bn: "`value switch { pattern => result, _ => fallback }`—যা সরাসরি একটি মান তৈরি করে ফেরত দেয়।",
              en: "An expression form of `switch` that maps patterns directly to returned values using `=>`.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "প্রথম চেষ্টা: `92` নম্বর পেয়েও আউটপুট `Grade: C`!",
          en: "First Attempt: Scoring `92` Prints `Grade: C`!",
        },
        intro: {
          bn: "কম্পাইলার কোনো এরর দেয়নি—তবুও ক্লাসের ফার্স্ট বয় পেয়েছে `C` গ্রেড! দেখো কেন `if / else if` শর্তের ক্রম এত মারাত্মক।",
          en: "Zero compiler warnings, yet a score of `92` prints `Grade: C`! Watch how branch order silently breaks logic.",
        },
        lang: "csharp",
        code: `int score = 92;
string grade;

if (score >= 60)
{
    grade = "C";
}
else if (score >= 80)
{
    grade = "A";
}
else if (score >= 90)
{
    grade = "A+";
}
else
{
    grade = "F";
}

Console.WriteLine($"Score {score} -> Grade: {grade}");`,
        output: `Score 92 -> Grade: C`,
        whyItFailed: [
          {
            bn: "`if / else if` উপর থেকে নিচে প্রথম যে শর্ত সত্য হয় সেখানেই থেমে যায়।",
            en: "Evaluation stops at the very first `true` branch in an `if / else if` chain.",
          },
          {
            bn: "`92 >= 60` শুরুতেই `true` হওয়ায় প্রোগ্রাম `C` বসিয়ে বেরিয়ে গেছে—`>= 80` এবং `>= 90` কখনোই পরীক্ষা করা হয়নি!",
            en: "Because `92 >= 60` is `true`, the program assigns `C` and completely skips `>= 80` and `>= 90`.",
          },
          {
            bn: "সমাধান: সবসময় সবচেয়ে বড়/নির্দিষ্ট সীমা (`>= 90`, তারপর `>= 80`, তারপর `>= 60`) আগে রাখো।",
            en: "Fix: order descending thresholds from most specific (`>= 90`) down to broadest (`>= 60`).",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: অপারেটর (`%`, `+=`, `&&`, `||`, `!`)",
            en: "Step 1: Arithmetic, Compound & Short-Circuit Logical Ops",
          },
          explain: {
            bn: "`%` ভাগশেষ (modulo) দেয়—জোড়/বিজোড় চিনতে দারুণ কাজের। `+=` সংক্ষেপে মান বাড়ায়।",
            en: "Use `%` for remainders (even/odd checks), `+=` for updates, and `&&`/`||`/`!` for boolean combinations.",
          },
          lang: "csharp",
          code: `int points = 15;
points += 5; // 20

bool isEven = points % 2 == 0;
bool canUnlockBonus = isEven && points >= 20;
bool isBlocked = !canUnlockBonus;

Console.WriteLine(points);
Console.WriteLine(isEven);
Console.WriteLine(canUnlockBonus);
Console.WriteLine(isBlocked);`,
          output: `20
True
True
False`,
          breakdown: [
            {
              bn: "`points % 2 == 0` মানে ২ দিয়ে ভাগ করলে ভাগশেষ শূন্য—অর্থাৎ সংখ্যাটি জোড়।",
              en: "`points % 2 == 0` checks divisibility by 2 with zero remainder.",
            },
            {
              bn: "তুলনায় সবসময় **দুটি** সমান চিহ্ন (`==`) লাগে; একটি `=` হলো অ্যাসাইনমেন্ট।",
              en: "Always compare equality with `==`; single `=` performs assignment.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: String Interpolation (`$\"...\"`) ও ফরম্যাটিং",
            en: "Step 2: Clean Formatting With String Interpolation",
          },
          explain: {
            bn: "`$\"...\"`-এর ভেতর সরাসরি ভ্যারিয়েবল, এক্সপ্রেশন, এবং ফরম্যাট কোড (`:F2`, `:N0`) বসানো যায়।",
            en: "Embed expressions and formatting specifiers directly inside `$\"...\"` without messy `+` chains.",
          },
          lang: "csharp",
          code: `string item = "Monitor";
int qty = 2;
decimal price = 14500.5m;

Console.WriteLine($"Order: {qty}x {item}");
Console.WriteLine($"Total: {qty * price:N2} BDT");`,
          output: `Order: 2x Monitor
Total: 29,001.00 BDT`,
          breakdown: [
            {
              bn: "`:N2` হাজারে কমা (`29,001`) এবং দশমিকের পর ঠিক ২ ঘর (`.00`) যোগ করে।",
              en: "`:N2` adds thousands separators and exactly two decimal places.",
            },
            {
              bn: "ভুলে `$` চিহ্ন না দিলে `{item}` আক্ষরিকভাবেই টেক্সট হিসেবে প্রিন্ট হয়ে যাবে!",
              en: "Forgetting the leading `$` prints literal `{item}` text instead of interpolating.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: ক্লাসিক `switch` স্টেটমেন্ট",
            en: "Step 3: Classic `switch` Statement With `break`",
          },
          explain: {
            bn: "একই ভ্যারিয়েবলের অনেকগুলো নির্দিষ্ট মান যাচাই করে আলাদা কাজ করতে `switch` স্টেটমেন্ট দারুণ পরিষ্কার।",
            en: "A `switch` statement cleanly replaces repetitive `else if (role == ...)` chains when running multi-line actions.",
          },
          lang: "csharp",
          code: `string role = "editor";

switch (role)
{
    case "admin":
        Console.WriteLine("Full access granted.");
        break;
    case "editor":
    case "author":
        Console.WriteLine("Publish access granted.");
        break;
    default:
        Console.WriteLine("Read-only access.");
        break;
}`,
          output: `Publish access granted.`,
          breakdown: [
            {
              bn: "খালি `case \"editor\":` এর ঠিক নিচে `case \"author\":` রেখে দুটি মানকে একই ব্লকে পাঠানো যায়।",
              en: "Stacking empty case labels lets `\"editor\"` and `\"author\"` share the same code block safely.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: আধুনিক `switch` Expression (প্রিভিউ)",
            en: "Step 4: Concise Modern `switch` Expression",
          },
          explain: {
            bn: "একই লজিক যদি শুধু একটি মান তৈরি করতে হয়, তবে `switch` expression কোডকে অর্ধেকে নামিয়ে আনে—`break` ঝামেলা নেই!",
            en: "When every branch simply computes a value, a `switch` expression cuts boilerplate in half and enforces `_` coverage.",
          },
          lang: "csharp",
          code: `int httpStatus = 404;

string message = httpStatus switch
{
    200 => "OK",
    401 => "Unauthorized",
    404 => "Not Found",
    >= 500 and < 600 => "Server Error",
    _ => "Other Status"
};

Console.WriteLine($"{httpStatus}: {message}");`,
          output: `404: Not Found`,
          breakdown: [
            {
              bn: "`>= 500 and < 600` হলো আধুনিক C# relational + combinator pattern—অত্যন্ত পাঠযোগ্য!",
              en: "Combinator patterns (`>= 500 and < 600`) read almost like plain English.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "সতর্কতা: `=` বনাম `==` বনাম `=>`",
          en: "Watch Out: `=`, `==`, and `=>` Are Three Totally Different Symbols",
        },
        items: [
          {
            symbol: "x = 5",
            context: { bn: "সিঙ্গেল সমান (`=`)", en: "Single equals (`=`)" },
            meaning: {
              bn: "Assignment—`x`-এর বাক্সে `5` মানটি রাখে।",
              en: "Assignment—stores `5` into variable `x`.",
            },
          },
          {
            symbol: "x == 5",
            context: { bn: "ডাবল সমান (`==`)", en: "Double equals (`==`)" },
            meaning: {
              bn: "Equality check—প্রশ্ন করে `x` কি `5`-এর সমান? (`true`/`false` দেয়)।",
              en: "Equality comparison—returns `bool`.",
            },
          },
          {
            symbol: "404 => \"Not Found\"",
            context: { bn: "ফ্যাট অ্যারো (`=>`)", en: "Fat arrow (`=>`)" },
            meaning: {
              bn: "`switch` expression বা lambda-তে 'ম্যাপ করে দেয়' / 'ফেরত দেয়' বোঝাতে ব্যবহৃত হয়।",
              en: "Maps a pattern (or parameter list) to its resulting expression.",
            },
          },
          {
            symbol: "& vs &&",
            context: { bn: "একটি বনাম দুটি `&`", en: "Single `&` vs double `&&`" },
            meaning: {
              bn: "`&&` short-circuit করে (বাম মিথ্যা হলে ডান থামায়); `&` দুটি পাশই সবসময় চালায় (বা bitwise AND করে)।",
              en: "`&&` short-circuits; `&` always evaluates both sides (or performs bitwise AND on integers).",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "score >= 80 && hasLab",
          type: "bool",
          value: "true / false",
          explanation: {
            bn: "দুটি শর্তই `true` হলেই শুধু `true` হবে; প্রথমটি মিথ্যা হলে দ্বিতীয়টি আর চলে না।",
            en: "True only when both operands hold; short-circuits when the first is false.",
          },
        },
        {
          expr: "$\"{price:F2}\"",
          type: "string",
          value: "\"49.50\"",
          explanation: {
            bn: "সংখ্যাটিকে দশমিকের পর ঠিক ২ ঘর ফরম্যাট করে স্ট্রিং বানায়।",
            en: "Formats a numeric expression to two fixed decimal places.",
          },
        },
        {
          expr: "n % 2 == 0 ? \"Even\" : \"Odd\"",
          type: "string",
          value: "\"Even\" or \"Odd\"",
          explanation: {
            bn: "টার্নারি অপারেটর এক লাইনে দুই বিকল্পের একটি বেছে নেয়।",
            en: "Selects between two strings inline without a multi-line `if/else`.",
          },
        },
        {
          expr: "x switch { 1 => \"One\", _ => \"Other\" }",
          type: "string",
          value: "\"One\" or \"Other\"",
          explanation: {
            bn: "ইনপুট `x` অনুযায়ী সরাসরি একটি স্ট্রিং মান রিটার্ন করে।",
            en: "Evaluates directly to a `string` covering all possible `int` values via `_`.",
          },
        },
      ],
      traps: [
        {
          title: {
            bn: "Trap 1: `if (count = 5)` লিখে ফেলা → `CS0029`",
            en: "Trap 1: Writing `=` Instead of `==` in `if` → `CS0029`",
          },
          severity: "compile-error",
          lang: "csharp",
          incorrectCode: `int count = 3;
if (count = 5)
{
    Console.WriteLine("Five!");
}`,
          errorOutput: `error CS0029: Cannot implicitly convert type 'int' to 'bool'`,
          correctCode: `int count = 3;
if (count == 5)
{
    Console.WriteLine("Five!");
}`,
          explanation: {
            bn: "C#-এ `if`-এর ভেতরে অবশ্যই `bool` লাগবে—তাই `count = 5` কম্পাইলারে ধরা পড়ে। কিন্তু সাবধান: `if (isAdmin = true)` কিন্তু `bool` হওয়ায় কম্পাইল হয়ে বড় নিরাপত্তা বাগ তৈরি করতে পারে!",
            en: "C# catches `if (count = 5)` at compile time. Still be cautious with booleans: `if (isAdmin = true)` IS valid C# and silently grants admin access!",
          },
        },
        {
          title: {
            bn: "Trap 2: `switch` কেসে `break;` ভুলে যাওয়া → `CS0163`",
            en: "Trap 2: Missing `break;` in a `switch` Statement → `CS0163`",
          },
          severity: "compile-error",
          lang: "csharp",
          incorrectCode: `int tier = 1;
switch (tier)
{
    case 1:
        Console.WriteLine("Basic");
    case 2:
        Console.WriteLine("Pro");
        break;
}`,
          errorOutput: `error CS0163: Control cannot fall through from one case label ('case 1:') to another`,
          correctCode: `int tier = 1;
switch (tier)
{
    case 1:
        Console.WriteLine("Basic");
        break;
    case 2:
        Console.WriteLine("Pro");
        break;
}`,
          explanation: {
            bn: "প্রতিটি নন-এম্পটি `case` ব্লকের শেষে `break;` (বা `return;`) দিতেই হবে।",
            en: "Every non-empty `case` block in C# must end with `break`, `return`, or `throw`.",
          },
        },
        {
          title: {
            bn: "Trap 3: `switch` Expression-এ `_` বাদ দেওয়া → `CS8509` ও ক্র্যাশ",
            en: "Trap 3: Non-Exhaustive `switch` Expression → `CS8509` / Crash",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `string tier = "vip";
decimal discount = tier switch
{
    "silver" => 0.05m,
    "gold"   => 0.10m
};
Console.WriteLine(discount);`,
          errorOutput: `warning CS8509: The switch expression does not handle all possible values of its input type.
Unhandled exception. System.Runtime.CompilerServices.SwitchExpressionException`,
          correctCode: `string tier = "vip";
decimal discount = tier switch
{
    "silver" => 0.05m,
    "gold"   => 0.10m,
    _        => 0.00m
};
Console.WriteLine(discount);`,
          explanation: {
            bn: "`CS8509` ওয়ার্নিংকে অবহেলা করলে অজানা ইনপুট (`\"vip\"`) এলেই রানটাইমে `SwitchExpressionException` ক্র্যাশ হবে।",
            en: "Ignoring `CS8509` turns any unexpected input (`\"vip\"`) into a runtime `SwitchExpressionException`.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "Raw String Literals (`\"\"\"`) ও Guard Patterns",
          en: "Raw String Literals (`\"\"\"`) and Pattern Guards",
        },
        intro: {
          bn: "C# 11+ থেকে JSON, SQL, বা HTML টেক্সট লিখতে ব্যাকস্ল্যাশ এস্কেপ (`\\\"`) ঝামেলা আর লাগে না!",
          en: "Modern C# removes backslash-escaping pain for JSON, SQL, and multi-line CLI banners.",
        },
        blocks: [
          {
            title: {
              bn: "১. Raw String Literals (`\"\"\"`)",
              en: "1. Raw String Literals (`\"\"\"`)",
            },
            body: {
              bn: "তিনটি ডাবল কোট (`\"\"\"`) দিয়ে শুরু ও শেষ করলে ভেতরে যেকোনো `\"` কোট ও নতুন লাইন যেমন আছে তেমনই থাকে। সামনে `$` দিলে interpolation-ও কাজ করে!",
              en: "Triple quotes let you write multi-line templates containing literal quotes with zero escaping. Prefix with `$` to interpolate.",
            },
            lang: "csharp",
            code: `string name = "Nadia";
string json = $$"""
{
  "user": "{{name}}",
  "active": true
}
""";
Console.WriteLine(json);`,
          },
          {
            title: {
              bn: "২. Guard Clauses দিয়ে নেস্টেড `if` কমাও",
              en: "2. Flatten Deep `if` Nesting With Guard Clauses",
            },
            body: {
              bn: "একটার ভেতর ৪টা `if` না ঢুকিয়ে শুরুতেই অবৈধ ইনপুটগুলো চেক করে থামিয়ে দাও। এতে কোড বইয়ের পাতার মতো সোজা পড়া যায়।",
              en: "Check invalid cases first and exit early so your core logic sits cleanly at the outer indentation level.",
            },
          },
        ],
        checklist: [
          {
            bn: "`if / else if` শর্তগুলো সবসময় সবচেয়ে নির্দিষ্ট/বড় সীমা থেকে সাজাও।",
            en: "Order `if / else if` conditions from narrowest/highest to broadest.",
          },
          {
            bn: "নাল-সেফ চেকের জন্য short-circuit `&&` ব্যবহার করো (`s != null && s.Length > 0`)।",
            en: "Guard property access with short-circuit `&&` before dereferencing nullable values.",
          },
          {
            bn: "প্রতিটি `switch` expression-এ `_` আর্ম রেখে `CS8509` ওয়ার্নিং শূন্য রাখো।",
            en: "Resolve `CS8509` warnings by handling every case or adding a `_` arm.",
          },
          {
            bn: "অনেক `+` জোড়া দেওয়ার বদলে `$\"...\"` string interpolation ব্যবহার করো।",
            en: "Replace noisy string concatenation with clean `$\"...\"` interpolation.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: শিপিং ফি ও ডিসকাউন্ট ক্যালকুলেটর",
          en: "Mini Challenge: Shipping Fee & Member Discount Calculator",
        },
        prompt: {
          bn: "একটি `string memberTier = \"gold\";` ও `decimal orderTotal = 1200m;` নাও। `switch` expression দিয়ে ডিসকাউন্ট হার বের করো (`platinum` → 15%, `gold` → 10%, `silver` → 5%, অন্য কিছু → 0%)। অর্ডার ১০০০ বা তার বেশি হলে ফ্রি শিপিং (`0m`), নাহলে `60m`। `$\"...\"` ও `:F2` দিয়ে সুন্দর সামারি দেখাও।",
          en: "Given `string memberTier = \"gold\";` and `decimal orderTotal = 1200m;`, compute discount rate with a `switch` expression (`platinum`: 15%, `gold`: 10%, `silver`: 5%, default: 0%) and shipping (`0m` if `>= 1000m`, else `60m`). Print a formatted receipt using `$\"...\"` and `:F2`.",
        },
        hint: {
          bn: "ডিসকাউন্টের পর শিপিং যোগ করো এবং `shipping == 0m ? \"FREE\" : $\"{shipping:F2}\"` টার্নারি ব্যবহার করো।",
          en: "Combine a `switch` expression for `discountRate` with a ternary operator for `shippingLabel`.",
        },
        lang: "csharp",
        sampleSolution: `string memberTier = "gold";
decimal orderTotal = 1200m;

decimal discountRate = memberTier switch
{
    "platinum" => 0.15m,
    "gold"     => 0.10m,
    "silver"   => 0.05m,
    _          => 0.00m
};

decimal discount = orderTotal * discountRate;
decimal afterDiscount = orderTotal - discount;
decimal shipping = afterDiscount >= 1000m ? 0m : 60m;
decimal finalTotal = afterDiscount + shipping;

string shippingLabel = shipping == 0m ? "FREE" : $"{shipping:F2} BDT";

Console.WriteLine($"Tier:     {memberTier}");
Console.WriteLine($"Subtotal: {orderTotal:F2} BDT");
Console.WriteLine($"Discount: -{discount:F2} BDT ({discountRate * 100:F0}%)");
Console.WriteLine($"Shipping: {shippingLabel}");
Console.WriteLine($"Total:    {finalTotal:F2} BDT");`,
      },
      nextBridge: {
        text: {
          bn: "সিদ্ধান্ত নেওয়া শেষ! কিন্তু ৫,০০০ শিক্ষার্থীর স্কোর বা ১০,০০০ অর্ডারের হিসাব তো আলাদা ভ্যারিয়েবল লিখে করা যায় না। **এবার আমাদের দরকার লুপ ও অ্যারে**—একসাথে অনেক ডেটা রাখার ও প্রক্রিয়া করার হাতিয়ার।",
          en: "Your programs can now branch intelligently. Next, let's handle lists of data at scale with `while`, `for`, `foreach`, arrays, and modern C# index/range slicing (`^1`, `1..3`).",
        },
        nextSlug: "csharp-loops-arrays",
        nextTitle: {
          bn: "লুপ, অ্যারে ও Index/Range স্লাইসিং",
          en: "Loops, Arrays & Index/Range Slicing",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 4: csharp-loops-arrays
  // =========================================================================
  {
    slug: "csharp-loops-arrays",
    stageId: 1,
    order: 4,
    codeMode: "csharp-only",
    csharpCurriculumTier: 0,
    title: {
      bn: "লুপ (`while`, `for`, `foreach`), অ্যারে ও `^1` / `1..3` স্লাইসিং",
      en: "Loops (`while`, `for`, `foreach`), Arrays & `^1` / `1..3` Slicing",
    },
    shortTitle: {
      bn: "লুপ ও অ্যারে",
      en: "Loops & Arrays",
    },
    summary: {
      bn: "`while`, `do-while`, `for`, `foreach`, `break`/`continue`, 1D ও 2D অ্যারে (`int[,]`), বাউন্ডস-সেফটি (`IndexOutOfRangeException` প্রতিরোধ), এবং আধুনিক C#-এর `^1` ও `1..3` রেঞ্জ সিনট্যাক্স।",
      en: "Master `while`, `do-while`, `for`, `foreach`, `break`/`continue`, 1D and 2D arrays (`int[,]`), bounds safety, and modern C# `^1` end-indexing and `1..3` ranges.",
    },
    readMinutes: 13,
    difficulty: "Apprentice",
    prerequisites: ["csharp-operators-strings-control"],
    whyItMatters: {
      bn: "একটি সিঙ্গেল `i <= arr.Length` ভুল—যেটাকে **off-by-one bug** বলে—প্রোগ্রামকে `IndexOutOfRangeException` দিয়ে সাথে সাথে ক্র্যাশ করায়! আবার `foreach` আর `for` কোথায় ব্যবহার করবে তা পরিষ্কার থাকলে কোড যেমন দ্রুত হয়, তেমনি বাগও কমে যায়।",
      en: "A single `<=` instead of `<` against `arr.Length` triggers an instant `IndexOutOfRangeException`. Knowing which loop to choose, how arrays live contiguously in memory, and how `^1` / `1..3` work prevents the most common collection bugs.",
    },
    mentalModel: {
      heading: {
        bn: "পাশাপাশি সাজানো লকারের সারি (০ থেকে `Length - 1`)",
        en: "A Contiguous Row of Numbered Lockers (`0` to `Length - 1`)",
      },
      paragraphs: [
        {
          bn: "একটি **Array** (`int[] scores = [72, 85, 91, 64, 88];`) হলো Managed Heap-এ পাশাপাশি বসে থাকা একই টাইপের ফিক্সড সংখ্যক ঘর। প্রথম ঘরটির ইনডেক্স **`0`**, আর শেষ ঘরটির ইনডেক্স **`Length - 1`** (এখানে `4`)।",
          en: "An **array** (`int[] scores = [72, 85, 91, 64, 88];`) reserves a fixed, contiguous strip of same-typed slots on the Managed Heap. Numbering starts at **`0`**, so the final valid slot is always **`Length - 1`**.",
        },
        {
          bn: "C# প্রতিটি অ্যারে অ্যাক্সেসে স্বয়ংক্রিয়ভাবে **bounds check** করে। C ভাষার মতো ভুল ইনডেক্সে অন্যের মেমোরি নীরবে পড়ে ফেলে না—বরং সাথে সাথে `IndexOutOfRangeException` ছুড়ে নিরাপদে থেমে যায়!",
          en: "Unlike raw C arrays, C# checks bounds on every access. Stepping past `Length - 1` throws `IndexOutOfRangeException` immediately instead of silently corrupting adjacent memory.",
        },
        {
          bn: "কোন লুপ কখন ব্যবহার করবে? **কতবার ঘুরবে জানা না থাকলে `while`**, **ইনডেক্স দরকার বা মান বদলাতে হলে `for`**, আর **শুধু প্রতিটি উপাদান ক্রমান্বয়ে পড়তে হলে `foreach`**!",
          en: "Pick your loop by intent: **`while`** when repetition depends on a condition, **`for`** when you need the index `i` or want to modify array slots, and **`foreach`** for clean read-only traversal.",
        },
      ],
      analogy: {
        bn: "একটি ৫-তলা বিল্ডিংয়ে গ্রাউন্ড ফ্লোর `0` হলে সবচেয়ে উপরের তলাটি `4`—`5` নম্বর তলায় লিফট নিতে চাইলে যেমন ছাদ ফুঁড়ে বেরিয়ে যাওয়া হবে, `scores[5]` অ্যাক্সেস করাও ঠিক তাই (`IndexOutOfRangeException`)!",
        en: "In a 5-floor building starting at floor `0`, the top floor is `4`. Pressing button `5` walks off the roof—just like reading `scores[scores.Length]` triggers `IndexOutOfRangeException`.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: `int[] nums = [10, 20, 30, 40, 50];` — তাহলে `nums[^1]` এবং `nums[1..3]` কী ফেরত দেবে?",
        en: "Predict first: given `int[] nums = [10, 20, 30, 40, 50];`, what do `nums[^1]` and `nums[1..3]` evaluate to?",
      },
      answer: {
        bn: "`nums[^1]` হলো শেষ উপাদান **`50`**, আর `nums[1..3]` হলো ইনডেক্স `1` থেকে `3`-এর **আগ পর্যন্ত** অর্থাৎ **`[20, 30]`** (end index exclusive!)।",
        en: "`nums[^1]` is the last element **`50`**, and `nums[1..3]` returns **`[20, 30]`** (start inclusive, end exclusive!).",
      },
    },
    visualizerId: "csharp-loop-array",
    visualizerIntro: {
      bn: "ধাপে ধাপে `i = 0..4` এগিয়ে দেখো `sum` ও `max` কীভাবে আপডেট হয়! এরপর **\"Test <= scores.Length bug\"** টগল অন করে `i = 5`-এ গিয়ে নিজ চোখে `IndexOutOfRangeException` দেখে নাও।",
      en: "Step through `i = 0..4` to watch `sum` and `max` evolve, then toggle the **`<= scores.Length` bug** to trigger `IndexOutOfRangeException` at `i = 5`!",
    },
    codeExample: {
      title: {
        bn: "`for`, `foreach`, `while`, 2D অ্যারে ও আধুনিক `^1` / `1..3`",
        en: "`for`, `foreach`, `while`, 2D Arrays & Modern `^1` / `1..3`",
      },
      description: {
        bn: "একটি স্কোর অ্যানালাইসিস ও ছোট ২D সিট ম্যাপ প্রোগ্রাম—যেখানে সব লুপ ও আধুনিক C# রেঞ্জ অপারেটর একসাথে দেখানো হয়েছে।",
        en: "A practical score analyzer plus 2D grid traversal using C# 12 collection expressions, `^1`, and `1..3` slicing.",
      },
      c: {
        code: `// C#-only foundation lesson.
// Equivalent C uses while/for and raw pointers without bounds checking.`,
        note: {
          bn: "এই লেসনটি সম্পূর্ণ C#/.NET-কেন্দ্রিক। C# ট্যাবটি দেখো।",
          en: "This lesson focuses exclusively on C#.",
        },
        runCmd: "dotnet run",
      },
      rust: {
        code: `// C#-only foundation lesson.
// Equivalent Rust uses loop/while/for-in, slices (&nums[1..3]), and bounds checks.`,
        note: {
          bn: "এই লেসনটি সম্পূর্ণ C#/.NET-কেন্দ্রিক। Rust-এর `&nums[1..3]` এবং C#-এর `nums[1..3]` দুটিই end-exclusive!",
          en: "This lesson focuses exclusively on C#. Both Rust slices and C# ranges are end-exclusive.",
        },
        runCmd: "dotnet run",
      },
      csharp: {
        code: `int[] scores = [72, 85, 91, 64, 88]; // C# 12 collection expression

int sum = 0;
int max = scores[0];

// for loop: index available
for (int i = 0; i < scores.Length; i++)
{
    sum += scores[i];
    if (scores[i] > max) max = scores[i];
}

// foreach loop: clean read-only iteration
int passed = 0;
foreach (int s in scores)
{
    if (s < 65) continue; // skip low score
    passed++;
}

// Modern index from end & range slice (creates a new array copy)
int lastScore = scores[^1];
int[] middle = scores[1..3]; // indices 1 and 2 -> [85, 91]

Console.WriteLine($"Avg: {(double)sum / scores.Length:F1}, Max: {max}");
Console.WriteLine($"Passed (>=65): {passed}, Last: {lastScore}");
Console.WriteLine($"Middle slice: {string.Join(", ", middle)}");

// 2D rectangular array: rows x cols
int[,] grid =
{
    { 10, 20, 30 },
    { 40, 50, 60 }
};

for (int r = 0; r < grid.GetLength(0); r++)
{
    for (int c = 0; c < grid.GetLength(1); c++)
    {
        Console.Write($"{grid[r, c]} ");
    }
    Console.WriteLine();
}`,
        note: {
          bn: "2D অ্যারেতে `grid.Length` দিলে মোট ঘরের সংখ্যা (`6`) আসে—রো ও কলাম আলাদাভাবে পেতে সবসময় `GetLength(0)` এবং `GetLength(1)` ব্যবহার করো!",
          en: "On a 2D array, `grid.Length` returns total elements (`6`). Always use `GetLength(0)` for rows and `GetLength(1)` for columns.",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "সঠিক লুপ বেছে নাও", en: "Match the Loop to the Task" },
        detail: {
          bn: "শুধু পড়তে `foreach`, ইনডেক্স বা আপডেটের জন্য `for`, আর অজানা পুনরাবৃত্তির জন্য `while`।",
          en: "Use `foreach` for read-only scans, `for` when you need `i` or in-place updates, and `while` for condition-driven loops.",
        },
      },
      {
        title: { bn: "বৈধ ইনডেক্স সবসময় `0` থেকে `Length - 1`", en: "Valid Indices Are `0 .. Length - 1`" },
        detail: {
          bn: "`for` লুপের শর্ত সবসময় `i < arr.Length` রাখো—কখনো `<=` নয়।",
          en: "Always write `i < arr.Length`, never `i <= arr.Length`, to avoid `IndexOutOfRangeException`.",
        },
      },
      {
        title: { bn: "`^1` মানে শেষ উপাদান, `1..3` মানে `[1, 2]`", en: "`^1` Is Last; `1..3` Is End-Exclusive" },
        detail: {
          bn: "`arr[1..3]` নতুন একটি কপি অ্যারে তৈরি করে। পারফরম্যান্স-ক্রিটিক্যাল কোডে কপি এড়াতে পরে `Span<T>` শিখব।",
          en: "`arr[1..3]` allocates a new sliced array copy containing indices 1 and 2 (`3` is excluded).",
        },
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "cs-t0-l4-q1",
        question: {
          bn: "`int[] scores = [72, 85, 91, 64, 88];` অ্যারেতে `for (int i = 0; i <= scores.Length; i++)` চালালে কী হবে?",
          en: "What happens when running `for (int i = 0; i <= scores.Length; i++)` on a 5-element array?",
        },
        options: [
          { bn: "শেষ ঘরে স্বয়ংক্রিয়ভাবে `0` প্রিন্ট হবে", en: "It prints `0` for the extra element" },
          { bn: "`i = 5`-এ গিয়ে `IndexOutOfRangeException` দিয়ে ক্র্যাশ করবে", en: "It crashes with `IndexOutOfRangeException` at `i = 5`" },
          { bn: "কম্পাইল এরর হবে", en: "It fails to compile" },
          { bn: "লুপটি মাত্র ৪ বার চলবে", en: "The loop stops after 4 iterations" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "৫টি উপাদানের ইনডেক্স `0..4`। `<=` দেওয়ার ফলে `i = 5` অ্যাক্সেস করার চেষ্টা করে `IndexOutOfRangeException` ছোড়ে।",
          en: "Valid indices are `0` through `4`. Accessing index `5` crosses the array boundary and throws `IndexOutOfRangeException`.",
        },
      },
      {
        id: "cs-t0-l4-q2",
        question: {
          bn: "`int[] vals = [10, 20, 30, 40, 50];` হলে `vals[1..4]`-এর উপাদানগুলো কী কী?",
          en: "Given `int[] vals = [10, 20, 30, 40, 50];`, what elements are inside `vals[1..4]`?",
        },
        options: [
          { bn: "`[10, 20, 30, 40]`", en: "`[10, 20, 30, 40]`" },
          { bn: "`[20, 30, 40]`", en: "`[20, 30, 40]`" },
          { bn: "`[20, 30, 40, 50]`", en: "`[20, 30, 40, 50]`" },
          { bn: "`[10, 50]`", en: "`[10, 50]`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "রেঞ্জ অপারেটরে শুরু (`1`) inclusive এবং শেষ (`4`) exclusive, তাই ইনডেক্স `1, 2, 3` (`20, 30, 40`) আসে।",
          en: "C# ranges include the start index (`1`) and exclude the end index (`4`), yielding indices `1, 2, 3`.",
        },
      },
      {
        id: "cs-t0-l4-q3",
        question: {
          bn: "একটি `foreach (int n in nums)` লুপের ভেতরে `n = n * 2;` লিখলে কী হয়?",
          en: "What happens if you write `n = n * 2;` inside `foreach (int n in nums)`?",
        },
        options: [
          { bn: "অ্যারের প্রতিটি উপাদান দ্বিগুণ হয়ে যায়", en: "Every element in `nums` is doubled" },
          { bn: "কম্পাইল এরর `CS1656` দেয়, কারণ `foreach` ভ্যারিয়েবলটি read-only", en: "Compile error `CS1656` because the `foreach` iteration variable is read-only" },
          { bn: "শুধু শেষ উপাদান দ্বিগুণ হয়", en: "Only the last element changes" },
          { bn: "অ্যারেটি মুছে যায়", en: "The array is cleared" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "অ্যারের উপাদান পরিবর্তন করতে হলে `for (int i = 0; i < nums.Length; i++) nums[i] *= 2;` ব্যবহার করতে হয়।",
          en: "`foreach` is designed for safe read-only iteration. Use a `for` loop with `nums[i]` to mutate slots.",
        },
      },
      {
        id: "cs-t0-l4-q4",
        question: {
          bn: "একটি 2D অ্যারে `int[,] matrix = new int[3, 4];`-এর রো (row) সংখ্যা বের করতে কোনটি সঠিক?",
          en: "Which expression returns the number of rows in `int[,] matrix = new int[3, 4];`?",
        },
        options: [
          { bn: "`matrix.Length`", en: "`matrix.Length`" },
          { bn: "`matrix.GetLength(0)`", en: "`matrix.GetLength(0)`" },
          { bn: "`matrix.GetLength(1)`", en: "`matrix.GetLength(1)`" },
          { bn: "`matrix.Rows`", en: "`matrix.Rows`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`matrix.Length` মোট ঘর (`12`) দেয়; `GetLength(0)` দেয় রো সংখ্যা (`3`), এবং `GetLength(1)` দেয় কলাম সংখ্যা (`4`)।",
          en: "`matrix.Length` returns total cells (`12`). `GetLength(0)` gives rows (`3`) and `GetLength(1)` gives columns (`4`).",
        },
      },
      {
        id: "cs-t0-l4-q5",
        question: {
          bn: "`int[] nums = [10, 20, 30, 40];` অ্যারেতে `nums[^1]` কোন মান দেয় এবং `nums[^0]` অ্যাক্সেস করলে কী হয়?",
          en: "On `int[] nums = [10, 20, 30, 40];`, what does `nums[^1]` return, and what happens if you access `nums[^0]`?",
        },
        options: [
          { bn: "`nums[^1]` দেয় `30`, আর `nums[^0]` দেয় `40`", en: "`nums[^1]` returns `30`, and `nums[^0]` returns `40`" },
          { bn: "`nums[^1]` দেয় শেষ উপাদান `40`, আর `nums[^0]` (`Length` ইনডেক্স) `IndexOutOfRangeException` ছোড়ে", en: "`nums[^1]` returns the last element `40`, while `nums[^0]` (index `Length`) throws `IndexOutOfRangeException`" },
          { bn: "দুটিই `10` দেয়", en: "Both return `10`" },
          { bn: "`^` অপারেটর শুধু `string`-এ কাজ করে, অ্যারেতে নয়", en: "The `^` operator works only on `string`, not arrays" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`^n` মানে `Length - n`। তাই `^1` হলো শেষ বৈধ উপাদান (`40`), আর `^0` মানে `Length` (`4`), যা বৈধ সীমার বাইরে হওয়ায় `IndexOutOfRangeException` ছোড়ে।",
          en: "`^n` translates to `Length - n`. Thus `^1` is the final valid slot (`40`), while `^0` equals `Length` (one past the end) and throws `IndexOutOfRangeException`.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Microsoft Learn — Single & Multidimensional Arrays",
        author: "Microsoft",
        section: { bn: "অ্যারে তৈরি, `GetLength` ও মেমোরি আচরণ", en: "1D, rectangular `[,]`, and jagged `[][]` arrays" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/arrays",
      },
      {
        title: "Microsoft Learn — Indices and ranges (`^` and `..`)",
        author: "Microsoft",
        section: { bn: "`^1` এবং `1..3` রেঞ্জ সিনট্যাক্সের পূর্ণ গাইড", en: "End-relative indexing and slicing syntax" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/index-and-range-operators",
      },
      {
        title: "W3Schools — C# Loops & Arrays",
        author: "W3Schools",
        section: { bn: "`while`, `for`, `foreach` ও অ্যারে অনুশীলন", en: "Beginner loop and array exercises" },
        isFree: true,
        url: "https://www.w3schools.com/cs/cs_for_loop.php",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "লুপ ও অ্যারের ৪টি মূল শব্দ",
          en: "Four Words Before Looping Over Arrays",
        },
        intro: {
          bn: "অ্যারে ও লুপের যেকোনো এরর দ্রুত বুঝতে নিচের ৪টি ধারণা মনে রাখো।",
          en: "Master these four terms to read array diagrams and compiler errors effortlessly.",
        },
        terms: [
          {
            term: "Zero-Based Index",
            meaning: {
              bn: "অ্যারের প্রথম ঘরের নম্বর `0`, দ্বিতীয়টি `1`, এভাবে শেষ ঘরটি সবসময় `Length - 1`।",
              en: "Indexing starts at `0`, making the final valid position `Length - 1`.",
            },
          },
          {
            term: "Bounds Check",
            meaning: {
              bn: "প্রতিবার `arr[i]` অ্যাক্সেসে .NET রানটাইমের নিরাপত্তা চেক—সীমার বাইরে গেলেই `IndexOutOfRangeException` ছোড়ে।",
              en: "Runtime check ensuring `0 <= i < arr.Length` on every array access.",
            },
          },
          {
            term: "break vs continue",
            meaning: {
              bn: "`break` পুরো লুপ সাথে সাথে থামিয়ে দেয়; `continue` শুধু বর্তমান রাউন্ড বাদ দিয়ে পরের রাউন্ডে চলে যায়।",
              en: "`break` exits the loop entirely; `continue` skips the rest of the current iteration and jumps to the next.",
            },
          },
          {
            term: "Range (start..end)",
            meaning: {
              bn: "একটি সাব-স্লাইস নির্দেশ করে যেখানে `start` অন্তর্ভুক্ত এবং `end` বাদ থাকে (`^1` মানে শেষ উপাদান)।",
              en: "Defines a slice with inclusive start and exclusive end; `^1` counts backward from the end.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "প্রথম চেষ্টা: `i <= scores.Length` অফ-বাই-ওয়ান ক্র্যাশ!",
          en: "First Attempt: The Classic `i <= scores.Length` Off-by-One Crash",
        },
        intro: {
          bn: "লুপটি প্রথম ৫টি নম্বর ঠিকই প্রিন্ট করে—তারপর শেষ মুহূর্তে আচমকা ক্র্যাশ হয়ে যায়!",
          en: "It happily prints every valid score—and then explodes right at the finish line!",
        },
        lang: "csharp",
        code: `int[] scores = [72, 85, 91, 64, 88];

for (int i = 0; i <= scores.Length; i++)
{
    Console.WriteLine($"scores[{i}] = {scores[i]}");
}`,
        output: `scores[0] = 72
scores[1] = 85
scores[2] = 91
scores[3] = 64
scores[4] = 88
Unhandled exception. System.IndexOutOfRangeException: Index was outside the bounds of the array.`,
        whyItFailed: [
          {
            bn: "`scores.Length` এর মান `5`, কিন্তু বৈধ ইনডেক্সগুলো হলো `0, 1, 2, 3, 4`।",
            en: "`scores.Length` is `5`, while valid indices stop at `4`.",
          },
          {
            bn: "`<=` লেখার কারণে লুপটি `i = 5`-এ ঢুকে `scores[5]` পড়ার চেষ্টা করে।",
            en: "Because of `<=`, the loop executes one extra time and attempts to read `scores[5]`.",
          },
          {
            bn: "সমাধান: `i < scores.Length` লেখো অথবা শুধু পড়তে হলে `foreach` ব্যবহার করো।",
            en: "Fix: use `i < scores.Length`, or switch to `foreach` when you do not need the index.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: `while` লুপে `continue` ও `break`",
            en: "Step 1: Control a `while` Loop With `continue` and `break`",
          },
          explain: {
            bn: "যখন ঠিক কতবার ঘুরবে তা শুরুর আগে জানা নেই, `while` ব্যবহার করো—এবং লুপ কাউন্টার বাড়াতে ভুলো না (নাহলে infinite loop!)।",
            en: "Use `while` when termination depends on a dynamic condition, and always advance the state so the loop terminates.",
          },
          lang: "csharp",
          code: `int n = 0;
while (n < 10)
{
    n++;
    if (n % 2 == 0) continue; // skip even numbers
    if (n > 6) break;         // stop early
    Console.Write($"{n} ");
}
Console.WriteLine();`,
          output: `1 3 5 `,
          breakdown: [
            {
              bn: "লক্ষ্য করো `n++` `continue`-এর *আগে* রাখা হয়েছে—পরে রাখলে `n` কখনো বাড়ত না!",
              en: "Placing `n++` *before* `continue` prevents an infinite loop when skipping even numbers.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: 1D অ্যারে আপডেট (`for`) বনাম পড়া (`foreach`)",
            en: "Step 2: Mutate With `for`, Read With `foreach`",
          },
          explain: {
            bn: "সব শিক্ষার্থীর নম্বরে বোনাস `+5` যোগ করতে `for` লাগে; আর শেষে প্রিন্ট করতে `foreach` সবচেয়ে পরিষ্কার।",
            en: "Mutating slots in place requires an indexed `for` loop; printing the updated values reads cleanly with `foreach`.",
          },
          lang: "csharp",
          code: `int[] marks = [55, 70, 82];

for (int i = 0; i < marks.Length; i++)
{
    marks[i] += 5;
}

foreach (int m in marks)
{
    Console.Write($"{m} ");
}
Console.WriteLine();`,
          output: `60 75 87 `,
          breakdown: [
            {
              bn: "`marks[i] += 5` সরাসরি Heap-এর মূল অ্যারের ভেতরের মান পরিবর্তন করে।",
              en: "`marks[i] += 5` writes directly back into each contiguous array element.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: 2D অ্যারে (`int[,]`) ও `GetLength`",
            en: "Step 3: Traverse a 2D Rectangular Array (`int[,]`) Safely",
          },
          explain: {
            bn: "ম্যাট্রিক্স, সিট ম্যাপ, বা গেম বোর্ডের জন্য `int[,]` একটি সিঙ্গেল আয়তাকার ব্লক হিসেবে মেমোরিতে থাকে।",
            en: "Rectangular 2D arrays store rows and columns in one contiguous grid queried via `GetLength(0)` and `GetLength(1)`.",
          },
          lang: "csharp",
          code: `int[,] seats =
{
    { 1, 0, 1 },
    { 1, 1, 0 }
};

int taken = 0;
for (int row = 0; row < seats.GetLength(0); row++)
{
    for (int col = 0; col < seats.GetLength(1); col++)
    {
        if (seats[row, col] == 1) taken++;
    }
}
Console.WriteLine($"Seats taken: {taken}/{seats.Length}");`,
          output: `Seats taken: 4/6`,
          breakdown: [
            {
              bn: "`seats.Length` এখানে মোট সিট সংখ্যা (`6`) দেখানোর জন্য একদম নিখুঁত, কিন্তু লুপের সীমার জন্য `GetLength(0)`/`GetLength(1)` বাধ্যতামূলক।",
              en: "`seats.Length` is handy for total seat count (`6`), while `GetLength(0)` and `GetLength(1)` bound the nested loops.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: আধুনিক `^1` Index ও `1..3` Range স্লাইসিং",
            en: "Step 4: Modern End-Indexing (`^1`) and Slicing (`1..3`)",
          },
          explain: {
            bn: "আর `scores[scores.Length - 1]` লেখার দরকার নেই—আধুনিক C#-এ সরাসরি `scores[^1]` লেখো!",
            en: "Skip verbose `scores[scores.Length - 1]` arithmetic using concise `^` indices and `..` ranges.",
          },
          lang: "csharp",
          code: `string[] days = ["Mon", "Tue", "Wed", "Thu", "Fri"];

Console.WriteLine($"First:   {days[0]}");
Console.WriteLine($"Last:    {days[^1]}");
Console.WriteLine($"Midweek: {string.Join(", ", days[1..4])}");
Console.WriteLine($"Last 2:  {string.Join(", ", days[^2..])}");`,
          output: `First:   Mon
Last:    Fri
Midweek: Tue, Wed, Thu
Last 2:  Thu, Fri`,
          breakdown: [
            {
              bn: "`days[^2..]` মানে শেষ থেকে ২ নম্বর উপাদান থেকে একদম শেষ পর্যন্ত।",
              en: "`days[^2..]` slices from the second-to-last element through the end of the array.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "সতর্কতা: `^0` এবং `int[,]` বনাম `int[][]`",
          en: "Watch Out: `^0` Bounds and Rectangular vs Jagged Arrays",
        },
        items: [
          {
            symbol: "arr[^1] vs arr[^0]",
            context: { bn: "শেষ থেকে গণনা (`^`)", en: "Index from end (`^`)" },
            meaning: {
              bn: "`arr[^1]` হলো শেষ বৈধ উপাদান; `arr[^0]` মানে `arr[arr.Length]`—এটি ক্র্যাশ করবে!",
              en: "`arr[^1]` is the last element; `arr[^0]` equals `arr.Length` and throws `IndexOutOfRangeException`.",
            },
          },
          {
            symbol: "int[,] vs int[][]",
            context: { bn: "2D অ্যারের দুই ধরন", en: "Rectangular vs jagged arrays" },
            meaning: {
              bn: "`int[,]` একটাই সমান গ্রিড (`seats[r, c]`); `int[][]` হলো অ্যারের ভেতরে আলাদা আলাদা দৈর্ঘ্যের অ্যারে (`jagged[r][c]`)।",
              en: "`int[,]` is one rectangular block; `int[][]` is an array of independent arrays whose rows can differ in length.",
            },
          },
          {
            symbol: "a[1..3]",
            context: { bn: "রেঞ্জ এক্সপ্রেশন (`..`)", en: "Range operator (`..`)" },
            meaning: {
              bn: "ইনডেক্স `1` ও `2` নেয়—শেষের `3` **বাদ** থাকে! (Python slicing-এর মতোই)।",
              en: "Includes index `1`, excludes index `3`—yielding 2 elements (`3 - 1 = 2`).",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "scores.Length",
          type: "int",
          value: "5",
          explanation: {
            bn: "অ্যারেতে মোট কতটি ঘর আছে তার সংখ্যা।",
            en: "Total number of elements across all dimensions.",
          },
        },
        {
          expr: "scores[^1]",
          type: "int",
          value: "88",
          explanation: {
            bn: "`scores[scores.Length - 1]`-এর আধুনিক সংক্ষিপ্ত রূপ।",
            en: "Shorthand for `scores[scores.Length - 1]`.",
          },
        },
        {
          expr: "scores[1..3]",
          type: "int[]",
          value: "[85, 91] (new copy!)",
          explanation: {
            bn: "ইনডেক্স `1` ও `2` কপি করে একটি নতুন ছোট অ্যারে তৈরি করে।",
            en: "Allocates a new 2-element array copied from indices 1 and 2.",
          },
        },
        {
          expr: "grid.GetLength(0)",
          type: "int",
          value: "2 (row count)",
          explanation: {
            bn: "2D অ্যারের প্রথম ডাইমেনশন (সারি/রো)-এর আকার দেয়।",
            en: "Returns the size of dimension 0 (rows) in a rectangular array.",
          },
        },
      ],
      traps: [
        {
          title: {
            bn: "Trap 1: `arr[arr.Length]` অ্যাক্সেস করা → `IndexOutOfRangeException`",
            en: "Trap 1: Reading `arr[arr.Length]` or `arr[^0]` → `IndexOutOfRangeException`",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `int[] nums = [10, 20, 30];
Console.WriteLine(nums[nums.Length]);`,
          errorOutput: `Unhandled exception. System.IndexOutOfRangeException: Index was outside the bounds of the array.`,
          correctCode: `int[] nums = [10, 20, 30];
Console.WriteLine(nums[^1]); // 30`,
          explanation: {
            bn: "শেষ উপাদানের ইনডেক্স সবসময় `Length - 1` (বা `^1`)। `Length` ইনডেক্সে কোনো ঘর নেই।",
            en: "Because indexing starts at `0`, index `Length` is always one slot past the end.",
          },
        },
        {
          title: {
            bn: "Trap 2: `foreach` ভ্যারিয়েবল বদলানোর চেষ্টা → `CS1656`",
            en: "Trap 2: Assigning to a `foreach` Iteration Variable → `CS1656`",
          },
          severity: "compile-error",
          lang: "csharp",
          incorrectCode: `int[] nums = [1, 2, 3];
foreach (int n in nums)
{
    n = 0;
}`,
          errorOutput: `error CS1656: Cannot assign to 'n' because it is a 'foreach iteration variable'`,
          correctCode: `int[] nums = [1, 2, 3];
for (int i = 0; i < nums.Length; i++)
{
    nums[i] = 0;
}`,
          explanation: {
            bn: "`foreach` ভ্যারিয়েবল read-only। ইন-প্লেস পরিবর্তনের জন্য সবসময় ইনডেক্সড `for` লুপ ব্যবহার করো।",
            en: "The iteration variable in `foreach` cannot be reassigned. Use `for` when modifying elements.",
          },
        },
        {
          title: {
            bn: "Trap 3: 2D অ্যারের লুপে `grid.Length` ব্যবহার → `IndexOutOfRangeException`",
            en: "Trap 3: Using `grid.Length` Instead of `GetLength(0)` on 2D Arrays",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `int[,] grid = { { 1, 2 }, { 3, 4 } };
for (int r = 0; r < grid.Length; r++) // 4 instead of 2!
{
    Console.WriteLine(grid[r, 0]);
}`,
          errorOutput: `Unhandled exception. System.IndexOutOfRangeException: Index was outside the bounds of the array.`,
          correctCode: `int[,] grid = { { 1, 2 }, { 3, 4 } };
for (int r = 0; r < grid.GetLength(0); r++) // 2 rows
{
    Console.WriteLine(grid[r, 0]);
}`,
          explanation: {
            bn: "`grid.Length` হলো `rows * cols` (`4`)! রো সংখ্যা পেতে `GetLength(0)` আর কলাম সংখ্যা পেতে `GetLength(1)` ব্যবহার করতেই হবে।",
            en: "`grid.Length` multiplies all dimensions (`2 * 2 = 4`), so using it as a row bound immediately overflows row `2`.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "রেঞ্জ কপি (`arr[1..3]`) বনাম Zero-Allocation `AsSpan()`",
          en: "Range Copy (`arr[1..3]`) vs Zero-Allocation `AsSpan()`",
        },
        intro: {
          bn: "সিনিয়র .NET ইঞ্জিনিয়াররা জানে যে সহজ সিনট্যাক্সের পেছনেও মেমোরি অ্যালোকেশনের খরচ থাকতে পারে।",
          en: "Senior .NET engineers always ask whether convenient syntax allocates on the Managed Heap.",
        },
        blocks: [
          {
            title: {
              bn: "১. `scores[1..3]` একটি নতুন অ্যারে অ্যালোকেট করে",
              en: "1. `scores[1..3]` Allocates a Brand-New Array",
            },
            body: {
              bn: "সাধারণ অ্যাপে এটি সম্পূর্ণ ঠিক আছে। কিন্তু প্রতি সেকেন্ডে লাখ লাখ রিকোয়েস্টের হট পাথে `scores.AsSpan(1, 2)` ব্যবহার করলে কোনো Heap কপি ছাড়াই একই মেমোরির নিরাপদ ভিউ পাওয়া যায় (Tier 4-এ আমরা `Span<T>` গভীরভাবে শিখব)।",
              en: "Slicing an array with `scores[1..3]` copies the slice into a fresh Heap array. In high-throughput paths, `scores.AsSpan(1, 2)` creates a zero-copy window over the existing bytes.",
            },
            lang: "csharp",
            code: `int[] scores = [72, 85, 91, 64, 88];
int[] copySlice = scores[1..3];     // allocates a new int[2]
Span<int> zeroCopy = scores.AsSpan(1, 2); // zero GC allocation!
Console.WriteLine($"copy[0]={copySlice[0]}, span[0]={zeroCopy[0]}");`,
          },
          {
            title: {
              bn: "২. অ্যারে ফিক্সড সাইজ — ডাইনামিক সাইজের জন্য `List<T>`",
              en: "2. Arrays Have Fixed Length; Use `List<T>` to Grow",
            },
            body: {
              bn: "তৈরি হওয়ার পর অ্যারের `Length` আর বাড়ানো বা কমানো যায় না। রানটাইমে নতুন আইটেম যোগ/বাদ দিতে Tier 1-এর `List<T>` ব্যবহার করব।",
              en: "Once created, an array cannot grow or shrink. In Tier 1 you will switch to `List<T>` whenever size changes dynamically.",
            },
          },
        ],
        checklist: [
          {
            bn: "লুপের শর্ত `i < arr.Length` রেখে অফ-বাই-ওয়ান বাগ শূন্যে নামাও।",
            en: "Use strict `<` (`i < arr.Length`) on every zero-based `for` loop.",
          },
          {
            bn: "2D অ্যারেতে `GetLength(0)` (রো) ও `GetLength(1)` (কলাম) ব্যবহার করো।",
            en: "Bound nested 2D loops with `GetLength(0)` and `GetLength(1)`, never `.Length`.",
          },
          {
            bn: "কেবল পড়ার জন্য `foreach` বেছে নাও যাতে ভুলবশত ইনডেক্স বাগ না আসে।",
            en: "Prefer `foreach` when you do not need the index or mutation.",
          },
          {
            bn: "খালি অ্যারে (`Length == 0`) হওয়ার সম্ভাবনা থাকলে `scores[0]` বা `scores[^1]` পড়ার আগে চেক করো।",
            en: "Check `arr.Length > 0` before reading `arr[0]` or `arr[^1]` on unknown input.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: সিঙ্গেল-পাস স্কোর অ্যানালাইজার",
          en: "Mini Challenge: Single-Pass Score Analyzer",
        },
        prompt: {
          bn: "`int[] scores = [58, 74, 91, 63, 85, 49, 77];` অ্যারের ওপর **একটি মাত্র লুপ** চালিয়ে `min`, `max`, `average`, এবং কতজন পাস করেছে (`>= 60`) তা বের করো। শেষে `scores[2..5]` স্লাইসটি প্রিন্ট করো।",
          en: "Loop over `int[] scores = [58, 74, 91, 63, 85, 49, 77];` in a **single pass** to compute `min`, `max`, `average`, and `passCount` (`>= 60`). Also print the middle slice `scores[2..5]`.",
        },
        hint: {
          bn: "`min = scores[0]` ও `max = scores[0]` দিয়ে শুরু করো (`0` দিয়ে নয়, নাহলে সব সংখ্যা নেগেটিভ হলে ভুল উত্তর আসবে!)।",
          en: "Initialize `min` and `max` to `scores[0]` (after verifying `scores.Length > 0`), never to `0`.",
        },
        lang: "csharp",
        sampleSolution: `int[] scores = [58, 74, 91, 63, 85, 49, 77];

if (scores.Length == 0)
{
    Console.WriteLine("No scores available.");
    return;
}

int min = scores[0];
int max = scores[0];
int sum = 0;
int passCount = 0;

foreach (int s in scores)
{
    if (s < min) min = s;
    if (s > max) max = s;
    sum += s;
    if (s >= 60) passCount++;
}

double avg = (double)sum / scores.Length;
int[] middle = scores[2..5];

Console.WriteLine($"Min: {min}, Max: {max}, Avg: {avg:F1}");
Console.WriteLine($"Passed: {passCount}/{scores.Length}");
Console.WriteLine($"Slice [2..5]: {string.Join(", ", middle)}");`,
      },
      nextBridge: {
        text: {
          bn: "এখন তুমি একই কোড বারবার না লিখে লুপে চালাতে ও অ্যারে সামলাতে পারো! কিন্তু বড় প্রোগ্রামকে ছোট, পরিষ্কার ও পুনর্ব্যবহারযোগ্য ব্লকে ভাঙতে **দরকার Methods**—আর `ref`/`out`/`in` জানলে C#-এর প্যারামিটার পাসিংয়ের রহস্য পুরোপুরি খুলে যাবে!",
          en: "You can now loop safely over collections. Next, let's organize logic into reusable methods and uncover how `ref`, `out`, `in`, overloading, and recursion really work on the Stack.",
        },
        nextSlug: "csharp-methods-parameters",
        nextTitle: {
          bn: "মেথড, `ref`/`out`/`in`, ওভারলোডিং ও রিকারশন",
          en: "Methods, `ref`/`out`/`in`, Overloading & Recursion",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 5: csharp-methods-parameters
  // =========================================================================
  {
    slug: "csharp-methods-parameters",
    stageId: 1,
    order: 5,
    codeMode: "csharp-only",
    csharpCurriculumTier: 0,
    title: {
      bn: "মেথড, প্যারামিটার (`ref`, `out`, `in`), ওভারলোডিং ও রিকারশন",
      en: "Methods, Parameters (`ref`, `out`, `in`), Overloading & Recursion",
    },
    shortTitle: {
      bn: "মেথড ও `ref`/`out`/`in`",
      en: "Methods & `ref`/`out`/`in`",
    },
    summary: {
      bn: "পরিষ্কার মেথড ডিজাইন, রিটার্ন ভ্যালু, ডিফল্ট pass-by-value বনাম `ref`/`out`/`in`, optional ও named arguments, method overloading, স্কোপ, এবং নিরাপদ রিকারশন (সাথে C/Rust তুলনা নোট)।",
      en: "Design clean reusable methods with return values, compare default pass-by-value against `ref`/`out`/`in`, use optional and named arguments, overload methods, master scope, and write safe recursion.",
    },
    readMinutes: 14,
    difficulty: "Apprentice",
    prerequisites: ["csharp-loops-arrays"],
    whyItMatters: {
      bn: "একটি `Program.cs` ফাইলে ৫০০ লাইনের লজিক গাদাগাদি করে রাখলে বাগ ধরা অসম্ভব হয়ে পড়ে। মেথড দিয়ে কাজ ভাগ করা, `TryParse`-এর মতো `out` প্যাটার্ন বোঝা, এবং কখন মানের **কপি** আর কখন **রেফারেন্স (`ref`)** যাচ্ছে তা জানা তোমাকে জুনিয়র কোডার থেকে প্রফেশনাল ইঞ্জিনিয়ারে উত্তীর্ণ করবে।",
      en: "Dumping 500 lines into `Program.cs` quickly becomes unmaintainable. Decomposing logic into methods, mastering `ref`/`out`/`in`, and understanding stack-frame lifetime bridges directly into OOP and systems programming.",
    },
    mentalModel: {
      heading: {
        bn: "প্রতিটি মেথড কল একটি আলাদা স্ট্যাক ফ্রেম (কপি বনাম ঠিকানা)",
        en: "Every Method Call Opens Its Own Stack Frame (Copy vs Address)",
      },
      paragraphs: [
        {
          bn: "একটি মেথড কল হওয়ার সাথে সাথেই RAM-এর Stack-এ তার জন্য একটি নিজস্ব অস্থায়ী বাক্স (**Stack Frame**) তৈরি হয়। মেথড শেষ হলেই ওই বাক্স এবং তার ভেতরের সব লোকাল ভ্যারিয়েবল মুহূর্তেই মুছে যায়!",
          en: "Calling a method pushes a private temporary workspace (**Stack Frame**) onto the thread stack. The moment the method returns, all its local variables vanish.",
        },
        {
          bn: "C#-এ ডিফল্টভাবে প্যারামিটার **pass-by-value** হয়—মানে value type (`int`, `double`) পাঠালে আসল ঘরের একটি *কপি* যায়। আসল ভ্যারিয়েবল বদলাতে চাইলে **`ref`** (আগে থেকে মান থাকতে হবে), মেথডের ভেতর থেকে নিশ্চিত নতুন মান বের করতে **`out`**, আর কপি না করে শুধু নিরাপদে পড়তে **`in`** (read-only alias) ব্যবহার করতে হয়!",
          en: "By default, C# passes parameters **by value** (copying value types). Use **`ref`** to read and mutate caller storage, **`out`** to guarantee the callee assigns a fresh output, and **`in`** to pass a read-only reference without copying.",
        },
        {
          bn: "**C ও Rust-এর সাথে সংক্ষিপ্ত তুলনা**: C-তে আসল ভ্যারিয়েবল বদলাতে পয়েন্টার ও `&x` লাগে (`swap(&x, &y)`) যেখানে `NULL` ঝুঁকি থাকে। Rust-এ `&mut x` কম্পাইল টাইমে এক্সক্লুসিভ ধার নিশ্চিত করে (`E0499`)। C#-এ `ref x` **কল-সাইট ও ডেফিনিশন উভয় জায়গায়** লিখতে হয়, আর `ref` কখনোই `null` হতে পারে না!",
          en: "**Brief C / Rust note**: C uses raw pointers (`swap(&x, &y)`) which can be `NULL`; Rust uses `&mut x` with compile-time XOR aliasing checks (`E0499`). C# requires `ref` at **both** declaration and call site and forbids `null` `ref` aliases.",
        },
      ],
      analogy: {
        bn: "`pass-by-value` মানে বন্ধুকে নোটবুকের **ফটোকপি** দেওয়া (সে দাগ দিলেও তোমার মূল খাতা নিরাপদ)। `ref` মানে তোমার **আসল খাতাটা** হাতে তুলে দেওয়া। `out` মানে বন্ধুকে একটি **খালি ফর্ম** দেওয়া যা ফেরত দেওয়ার আগে সে পূরণ করতে বাধ্য। আর `in` মানে কাঁচের বাক্সে রাখা খাতা—দেখতে পারবে, লিখতে পারবে না!",
        en: "Pass-by-value hands someone a photocopy; `ref` hands them the original document to edit; `out` hands them a blank form they must fill out before returning; `in` lets them read through glass without touching a pen.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: `void DoubleIt(int n) { n *= 2; }` লিখে `int x = 7; DoubleIt(x);` চালালে `x`-এর মান কত হবে? আর `ref` দিলে কত হবে?",
        en: "Predict first: given `void DoubleIt(int n) { n *= 2; }`, after `int x = 7; DoubleIt(x);`, what is `x`? What if both use `ref`?",
      },
      answer: {
        bn: "সাধারণ `DoubleIt(x)`-এ `x` থাকবে **`7`** (শুধু কপি `n` দ্বিগুণ হয়ে হারিয়ে যায়)। আর `DoubleIt(ref int n)` ও `DoubleIt(ref x)` লিখলে `x` হয়ে যাবে **`14`**!",
        en: "Without `ref`, `x` stays **`7`** because `n` is a separate copy. With `ref` on both sides, `x` becomes **`14`**!",
      },
    },
    visualizerId: "pointer-swap",
    visualizerIntro: {
      bn: "নিচের ভিজ্যুয়ালাইজারে `swap` কলের সময় Stack Frame-এ কপি বনাম আসল ঠিকানা দিয়ে অদল-বদল কীভাবে কাজ করে তা দেখে নাও—C-এর `int*`, Rust-এর `&mut`, আর C#-এর `ref` মেমোরিতে ঠিক একই মূলনীতিতে কাজ করে!",
      en: "Step through the `swap` Stack Frame visualizer below to watch pass-by-value fail while passing a reference (`ref` in C#, `&mut` in Rust, `*` in C) swaps the caller's originals.",
    },
    codeExample: {
      title: {
        bn: "মেথড, `ref`, `out`, `in`, Optional/Named প্যারামিটার, ওভারলোডিং ও রিকারশন",
        en: "Methods, `ref`, `out`, `in`, Optional/Named Params, Overloading & Recursion",
      },
      description: {
        bn: "একটি সম্পূর্ণ চলমান C# ফাইল—যেখানে একই সাথে সব প্যারামিটার মোড, মেথড ওভারলোডিং ও নিরাপদ রিকারসিভ `Factorial` দেখানো হয়েছে।",
        en: "A runnable single-file C# showcase covering `ref`, `out`, `in`, optional/named parameters, overloading, and recursive factorial.",
      },
      c: {
        code: `// C#-only foundation lesson.
// Equivalent C uses explicit pointers (int *a) for ref/out and const int* for in.`,
        note: {
          bn: "এই লেসনটি সম্পূর্ণ C#/.NET-কেন্দ্রিক। নিচের তুলনা টেবিলে C ও Rust-এর সংক্ষিপ্ত নোট দেওয়া আছে।",
          en: "This lesson focuses on C#, with a concise C/Rust comparison in the table below.",
        },
        runCmd: "dotnet run",
      },
      rust: {
        code: `// C#-only foundation lesson.
// Equivalent Rust uses &mut T (ref), Result/Option (out), and &T (in).`,
        note: {
          bn: "এই লেসনটি সম্পূর্ণ C#/.NET-কেন্দ্রিক। Rust-এ `out`-এর বদলে সাধারণত `Option<T>` বা `Result<T, E>` রিটার্ন করা হয়।",
          en: "This lesson focuses on C#. Idiomatic Rust prefers returning `Option<T>` / `Result<T, E>` over `out` parameters.",
        },
        runCmd: "dotnet run",
      },
      csharp: {
        code: `int a = 10, b = 25;
Swap(ref a, ref b);
Console.WriteLine($"After Swap: a={a}, b={b}");

if (TryDivide(15, 4, out double quotient))
{
    Console.WriteLine($"Quotient: {quotient:F2}");
}

int bigVal = 120;
Console.WriteLine($"Clamped: {ClampReadOnly(in bigVal, 0, 100)}");

// Optional & named parameters
Console.WriteLine(FormatBadge("Amina"));
Console.WriteLine(FormatBadge(name: "Tariq", role: "Lead"));

// Method overloading: same name, different parameter lists
Console.WriteLine(Add(4, 6));
Console.WriteLine(Add(2.5, 3.25));

// Recursion with explicit base case
Console.WriteLine($"5! = {Factorial(5)}");

// Local / helper methods
static void Swap(ref int x, ref int y)
{
    int temp = x;
    x = y;
    y = temp;
}

static bool TryDivide(double num, double den, out double result)
{
    if (den == 0)
    {
        result = 0; // out parameter MUST be assigned before returning
        return false;
    }
    result = num / den;
    return true;
}

static int ClampReadOnly(in int value, int min, int max)
{
    if (value < min) return min;
    if (value > max) return max;
    return value;
}

static string FormatBadge(string name, string role = "Member")
    => $"[{role}] {name}";

static int Add(int x, int y) => x + y;
static double Add(double x, double y) => x + y;

static int Factorial(int n)
{
    if (n <= 1) return 1; // base case stops recursion
    return n * Factorial(n - 1);
}`,
        note: {
          bn: "Expression-bodied সিনট্যাক্স (`=>`) এক-লাইনের মেথডকে দারুণ সংক্ষিপ্ত ও পাঠযোগ্য করে—যেমন `static int Add(int x, int y) => x + y;`।",
          en: "Expression-bodied methods (`=>`) keep simple one-expression helpers concise and easy to scan.",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "`ref`, `out`, `in` — তিনটি স্পষ্ট চুক্তি", en: "`ref`, `out`, and `in` Express Exact Intent" },
        detail: {
          bn: "`ref` (পড়ে ও বদলায়, আগে ইনিশিয়ালাইজড হতে হবে), `out` (মেথডের ভেতরে মান বসানো বাধ্যতামূলক), `in` (কপি ছাড়া read-only রেফারেন্স)।",
          en: "`ref` mutates an initialized variable, `out` guarantees an assigned return channel, and `in` prevents copying while blocking mutation.",
        },
      },
      {
        title: { bn: "ওভারলোডিং নির্ভর করে প্যারামিটার সিগনেচারে", en: "Overloading Uses Parameter Signatures" },
        detail: {
          bn: "একই নামের মেথডের প্যারামিটার সংখ্যা বা টাইপ আলাদা হতে হবে—শুধু রিটার্ন টাইপ আলাদা করে ওভারলোড করা যায় না!",
          en: "Overloads must differ in parameter count, types, or modifiers—changing only the return type will not compile.",
        },
      },
      {
        title: { bn: "রিকারশনে Base Case অপরিহার্য", en: "Every Recursion Needs a Reachable Base Case" },
        detail: {
          bn: "থামার শর্ত না থাকলে প্রতিটি কল নতুন Stack Frame খুলতে খুলতে `StackOverflowException` ঘটাবে।",
          en: "Missing or unreachable base cases exhaust the call stack and terminate the process with `StackOverflowException`.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "ডিফল্ট পাসিং", en: "Default Passing" },
        c: { bn: "Pass-by-value (সব কপি হয়)", en: "Pass-by-value (copies bytes)" },
        rust: { bn: "Move (ownership যায়) বা Copy (ছোট টাইপে)", en: "Move ownership or Copy (`Copy` trait)" },
        csharp: { bn: "Pass-by-value (value type-এর কপি, ref type-এর রেফারেন্স কপি)", en: "Pass-by-value (copies value; copies reference for objects)" },
      },
      {
        label: { bn: "মূল মান বদলানো", en: "Mutate Caller Variable" },
        c: { bn: "`int *p` + `&x` (`NULL` ঝুঁকি আছে)", en: "`int *p` with `&x` (can be `NULL`)" },
        rust: { bn: "`&mut i32` + `&mut x` (এক্সক্লুসিভ borrow চেকড)", en: "`&mut i32` with `&mut x` (XOR aliasing enforced)" },
        csharp: { bn: "`ref int p` + `ref x` (কখনো `null` নয়)", en: "`ref int p` with `ref x` (non-null, explicit at call site)" },
      },
      {
        label: { bn: "নিশ্চিত আউটপুট", en: "Guaranteed Output" },
        c: { bn: "পয়েন্টার + রিটার্ন কোড (ম্যানুয়াল শৃঙ্খলা)", en: "Out-pointer + status code (unchecked)" },
        rust: { bn: "`Option<T>` বা `Result<T, E>` রিটার্ন (idiomatic)", en: "Return `Option<T>` or `Result<T, E>`" },
        csharp: { bn: "`out T result` (কম্পাইলার অ্যাসাইনমেন্ট বাধ্য করে)", en: "`out T result` (compiler enforces assignment)" },
      },
      {
        label: { bn: "Read-Only রেফারেন্স", en: "Read-Only Borrow" },
        c: { bn: "`const T *p`", en: "`const T *p`" },
        rust: { bn: "`&T` (একাধিক শেয়ার্ড রিডার বৈধ)", en: "`&T` (unlimited shared readers)" },
        csharp: { bn: "`in T p` (বড় `struct` কপি এড়ায়)", en: "`in T p` (avoids copying large structs)" },
      },
    ],
    quiz: [
      {
        id: "cs-t0-l5-q1",
        question: {
          bn: "একটি মেথড ডিক্লারেশনে `out int result` ব্যবহার করলে কম্পাইলার কোন শর্তটি কঠোরভাবে নিশ্চিত করে?",
          en: "What rule does the C# compiler enforce for an `out int result` parameter?",
        },
        options: [
          { bn: "কল করার আগে ভ্যারিয়েবলটির মান `0` থাকতে হবে", en: "The caller must initialize the variable to `0` beforehand" },
          { bn: "মেথডটি রিটার্ন করার আগে অবশ্যই `result`-এ একটি মান অ্যাসাইন করতে হবে", en: "The method must assign a value to `result` before returning on every path" },
          { bn: "`result` মেথডের ভেতরে পড়া যাবে কিন্তু লেখা যাবে না", en: "`result` is read-only inside the method" },
          { bn: "মেথডটিকে অবশ্যই `void` হতে হবে", en: "The method must return `void`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "সব এক্সিট পাথে `out` প্যারামিটারে মান না বসালে কম্পাইল এরর `CS0177` দেয়—এটিই `TryParse` প্যাটার্নকে নিরাপদ রাখে।",
          en: "Failing to assign an `out` parameter before returning causes compile error `CS0177`.",
        },
      },
      {
        id: "cs-t0-l5-q2",
        question: {
          bn: "`static void Reset(ref int n) { n = 0; }` মেথডটি নিচের কোনভাবে কল করলে কম্পাইল হবে?",
          en: "Which call site correctly invokes `static void Reset(ref int n) { n = 0; }`?",
        },
        options: [
          { bn: "`int x = 5; Reset(x);`", en: "`int x = 5; Reset(x);`" },
          { bn: "`int x; Reset(ref x);`", en: "`int x; Reset(ref x);`" },
          { bn: "`int x = 5; Reset(ref x);`", en: "`int x = 5; Reset(ref x);`" },
          { bn: "`Reset(ref 5);`", en: "`Reset(ref 5);`" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "`ref` পাস করার সময় ভ্যারিয়েবলটি আগে থেকে ইনিশিয়ালাইজড হতে হবে, এবং কল-সাইটেও `ref` কীওয়ার্ড লিখতে হবে (`CS1620`)।",
          en: "Arguments passed by `ref` must be initialized variables and must repeat the `ref` keyword at the call site.",
        },
      },
      {
        id: "cs-t0-l5-q3",
        question: {
          bn: "নিচের কোন মেথড জোড়াটি C#-এ **বৈধ** method overloading?",
          en: "Which pair of declarations forms a valid method overload in C#?",
        },
        options: [
          { bn: "`int Calc(int x)` এবং `double Calc(int x)`", en: "`int Calc(int x)` and `double Calc(int x)`" },
          { bn: "`int Calc(int x)` এবং `int Calc(int x, int y)`", en: "`int Calc(int x)` and `int Calc(int x, int y)`" },
          { bn: "`void Show(string a)` এবং `void Show(string b)`", en: "`void Show(string a)` and `void Show(string b)`" },
          { bn: "`void Run()` এবং `int Run()`", en: "`void Run()` and `int Run()`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "ওভারলোডিংয়ের জন্য প্যারামিটার সংখ্যা বা টাইপ আলাদা হতে হয়। শুধু রিটার্ন টাইপ বা প্যারামিটারের নাম বদলালে কম্পাইল হবে না।",
          en: "Overload resolution depends on parameter count and types—never return type or parameter names alone.",
        },
      },
      {
        id: "cs-t0-l5-q4",
        question: {
          bn: "একটি রিকারসিভ মেথডে base case না থাকলে অথবা সেখানে পৌঁছানো না গেলে রানটাইমে কী ঘটে?",
          en: "What happens at runtime if a recursive method has no reachable base case?",
        },
        options: [
          { bn: "স্বয়ংক্রিয়ভাবে `0` রিটার্ন করে", en: "It automatically returns `0`" },
          { bn: "কম্পাইলার নিজেই লুপে রূপান্তর করে দেয়", en: "The compiler silently turns it into a loop" },
          { bn: "`StackOverflowException` ঘটে প্রোগ্রাম বন্ধ হয়ে যায়", en: "It terminates with `StackOverflowException`" },
          { bn: "শুধু `CS0162` ওয়ার্নিং দিয়ে চলতে থাকে", en: "It logs `CS0162` and continues" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "প্রতিটি রিকারসিভ কল Stack-এ নতুন ফ্রেম বসায়; থামার শর্ত না থাকলে Stack মেমোরি শেষ হয়ে `StackOverflowException` ঘটে।",
          en: "Unbounded recursive calls fill up the thread's call stack and crash the process with `StackOverflowException`.",
        },
      },
      {
        id: "cs-t0-l5-q5",
        question: {
          bn: "বড় একটি read-only `struct` কপি না করে মেথডে পাঠানোর জন্য সবচেয়ে উপযুক্ত মডিফায়ার কোনটি?",
          en: "Which modifier passes a large `struct` by read-only reference without copying it?",
        },
        options: [
          { bn: "`out`", en: "`out`" },
          { bn: "`in`", en: "`in`" },
          { bn: "`var`", en: "`var`" },
          { bn: "`void`", en: "`void`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`in` প্যারামিটারটি বাই-রেফারেন্সে পাঠায় কিন্তু মেথডের ভেতর থেকে মান বদলানো নিষিদ্ধ করে—ঠিক Rust-এর `&T` বা C-এর `const T*`-এর মতো।",
          en: "`in` passes by reference while prohibiting reassignment inside the method body.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Microsoft Learn — Method parameters (`ref`, `in`, `out`)",
        author: "Microsoft",
        section: { bn: "প্যারামিটার মডিফায়ার ও pass-by-reference নিয়ম", en: "Official rules for `ref`, `in`, `out`, and `params`" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/method-parameters",
      },
      {
        title: "Microsoft Learn — Methods (C# Programming Guide)",
        author: "Microsoft",
        section: { bn: "সিগনেচার, রিটার্ন ভ্যালু, ওভারলোডিং ও local functions", en: "Signatures, overloading, optional/named args, and scope" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/methods",
      },
      {
        title: "W3Schools — C# Methods & Overloading",
        author: "W3Schools",
        section: { bn: "সহজ উদাহরণসহ মেথড অনুশীলন", en: "Quick examples of methods, parameters, and overloading" },
        isFree: true,
        url: "https://www.w3schools.com/cs/cs_methods.php",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "মেথড ডিজাইনের ৪টি মূল শব্দ",
          en: "Four Words Before Mastering C# Methods",
        },
        intro: {
          bn: "প্যারামিটার পাসিং ও রিকারশন পরিষ্কার বুঝতে নিচের ৪টি ধারণা দেখে নাও।",
          en: "These four ideas explain how method calls behave inside memory.",
        },
        terms: [
          {
            term: "Method Signature",
            meaning: {
              bn: "মেথডের নাম এবং তার প্যারামিটার লিস্টের টাইপ/সংখ্যা—কম্পাইলার এটি দিয়েই সঠিক ওভারলোড খুঁজে বের করে।",
              en: "The method's name plus its parameter types, count, and modifiers (excluding return type).",
            },
          },
          {
            term: "Pass-by-Value vs ref",
            meaning: {
              bn: "Pass-by-value মানের একটি কপি পাঠায়; `ref` সরাসরি কলারের ভ্যারিয়েবলের ঠিকানায় alias তৈরি করে।",
              en: "Pass-by-value copies data into the callee; `ref` aliases the caller's exact storage slot.",
            },
          },
          {
            term: "Variable Scope",
            meaning: {
              bn: "একটি ভ্যারিয়েবল কোডের কোন `{ ... }` ব্লকের ভেতরে জীবিত থাকে ও ব্যবহার করা যায়—বাইরে থেকে সেটি দেখা যায় না।",
              en: "The `{ ... }` region where a variable exists and is accessible.",
            },
          },
          {
            term: "Base Case",
            meaning: {
              bn: "রিকারসিভ মেথডের সেই শর্ত যেখানে পৌঁছে মেথডটি আর নিজেকে কল না করে সরাসরি উত্তর ফেরত দেয়।",
              en: "The terminating condition in recursion that stops further self-calls and unwinds the stack.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "প্রথম চেষ্টা: কেন `Swap(a, b)` আসল সংখ্যা দুটি বদলাতে পারে না?",
          en: "First Attempt: Why `Swap(a, b)` Leaves Caller Variables Unchanged",
        },
        intro: {
          bn: "C-এর প্রথম উদাহরণের মতোই C#-এও `ref` না দিলে `Swap` শুধু নিজের কপিগুলো অদল-বদল করে!",
          en: "Just like C, forgetting `ref` makes `Swap` exchange only its own temporary Stack copies!",
        },
        lang: "csharp",
        code: `int first = 10;
int second = 20;

SwapCopy(first, second);
Console.WriteLine($"After SwapCopy: first={first}, second={second}");

static void SwapCopy(int x, int y)
{
    int temp = x;
    x = y;
    y = temp;
    Console.WriteLine($"Inside SwapCopy: x={x}, y={y}");
}`,
        output: `Inside SwapCopy: x=20, y=10
After SwapCopy: first=10, second=20`,
        whyItFailed: [
          {
            bn: "`int` হলো value type, আর C# ডিফল্টভাবে pass-by-value ব্যবহার করে—তাই `x` ও `y` হলো `first` ও `second`-এর আলাদা কপি।",
            en: "`int` is a value type passed by value, so `x` and `y` hold separate copies in `SwapCopy`'s Stack Frame.",
          },
          {
            bn: "`SwapCopy` শেষ হওয়ার সাথে সাথেই তার Stack Frame মুছে যায়; `first` ও `second` থাকে অপরিবর্তিত।",
            en: "When `SwapCopy` returns, its Stack Frame pops and the swapped copies vanish.",
          },
          {
            bn: "সমাধান: মেথড ও কল-সাইট দুটিতেই `ref` ব্যবহার করো (`Swap(ref first, ref second)`)।",
            en: "Fix: mark parameters `ref` in both declaration and call site so both frames share the caller's slots.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: পরিষ্কার রিটার্ন ভ্যালু ও স্কোপ",
            en: "Step 1: Pure Methods, Return Values & Local Scope",
          },
          explain: {
            bn: "একটি ভালো মেথড ইনপুট নেয়, একটি নির্দিষ্ট কাজ করে, এবং ফলাফল `return` করে—বাইরের ভ্যারিয়েবলে হাত দেয় না।",
            en: "Well-factored methods take clear inputs, keep helpers scoped inside their `{ ... }` block, and return computed values.",
          },
          lang: "csharp",
          code: `decimal bill = CalculateTotal(price: 250m, qty: 3);
Console.WriteLine($"Final bill: {bill:F2}");

static decimal CalculateTotal(decimal price, int qty)
{
    decimal taxRate = 0.05m; // local scope: invisible outside this method
    decimal sub = price * qty;
    return sub + (sub * taxRate);
}`,
          output: `Final bill: 787.50`,
          breakdown: [
            {
              bn: "`taxRate` শুধু `CalculateTotal`-এর ভেতরেই জীবিত; বাইরে লিখলে কম্পাইল এরর হবে।",
              en: "`taxRate` exists strictly within `CalculateTotal`'s braces and cannot leak outside.",
            },
            {
              bn: "Named arguments (`price: 250m, qty: 3`) দিয়ে প্যারামিটারের অর্থ সাথে সাথেই বোঝা যায়।",
              en: "Named arguments make call sites self-documenting—especially when passing multiple numbers or booleans.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: `ref`, `out`, এবং `in` একসাথে",
            en: "Step 2: Use `ref`, `out`, and `in` Correctly",
          },
          explain: {
            bn: "প্রতিটি মডিফায়ার কল-সাইটেই স্পষ্ট করে দেয় ডেটা কীভাবে প্রবাহিত হবে।",
            en: "Each modifier communicates an exact read/write contract right at the call site.",
          },
          lang: "csharp",
          code: `int health = 80;
ApplyDamage(ref health, 25);
Console.WriteLine($"Health: {health}");

bool ok = TrySqrt(16, out double root);
Console.WriteLine($"Sqrt ok={ok}, root={root}");

int limit = 100;
Console.WriteLine($"Double limit: {DoubleReadOnly(in limit)}");

static void ApplyDamage(ref int hp, int dmg) => hp = Math.Max(0, hp - dmg);

static bool TrySqrt(double value, out double result)
{
    if (value < 0)
    {
        result = 0;
        return false;
    }
    result = Math.Sqrt(value);
    return true;
}

static int DoubleReadOnly(in int val) => val * 2;`,
          output: `Health: 55
Sqrt ok=True, root=4
Double limit: 200`,
          breakdown: [
            {
              bn: "লক্ষ্য করো `out double root` ইনলাইনেই ডিক্লেয়ার করা গেছে—আগে আলাদা লাইন লিখতে হয়নি!",
              en: "Inline `out` declarations (`out double root`) keep the call site compact and readable.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: Optional প্যারামিটার ও Method Overloading",
            en: "Step 3: Optional Parameters & Method Overloading",
          },
          explain: {
            bn: "ডিফল্ট মান দিলে কল করার সময় ঐচ্ছিক আর্গুমেন্ট বাদ দেওয়া যায়; আর ভিন্ন টাইপের জন্য একই নামের ওভারলোড লেখা যায়।",
            en: "Optional defaults eliminate repetitive calls; overloads let one clear name handle multiple parameter shapes.",
          },
          lang: "csharp",
          code: `Log("App started");
Log("Slow query", "WARN");
Log(404);

static void Log(string msg, string level = "INFO")
    => Console.WriteLine($"[{level}] {msg}");

static void Log(int code)
    => Console.WriteLine($"[CODE] HTTP {code}");`,
          output: `[INFO] App started
[WARN] Slow query
[CODE] HTTP 404`,
          breakdown: [
            {
              bn: "Optional প্যারামিটারগুলো সবসময় প্যারামিটার লিস্টের **শেষে** রাখতে হয়।",
              en: "Optional parameters with defaults must appear *after* all required parameters.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: নিরাপদ রিকারশন (Factorial)",
            en: "Step 4: Trace a Safe Recursive Call Stack",
          },
          explain: {
            bn: "রিকারশন মানে একটি মেথডের নিজেকে কল করা। `n == 4` এর জন্য `4 * 3 * 2 * 1` ধাপে ধাপে স্ট্যাকে জমে ও শেষে গুণ হয়ে ফেরে।",
            en: "Recursion splits a problem into a smaller instance of itself until hitting the base case, then unwinds back up the stack.",
          },
          lang: "csharp",
          code: `Console.WriteLine($"4! = {Factorial(4)}");

static int Factorial(int n)
{
    if (n <= 1) return 1; // base case
    return n * Factorial(n - 1);
}`,
          output: `4! = 24`,
          breakdown: [
            {
              bn: "কল ট্রেস: `Factorial(4)` → `Factorial(3)` → `Factorial(2)` → `Factorial(1)` (returns `1`) → `2` → `6` → `24`।",
              en: "Unwind trace: `Factorial(1)=1` → `2*1=2` → `3*2=6` → `4*6=24`.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "সতর্কতা: `ref` বনাম `out` বনাম `in` — গুলিয়ে ফেলো না!",
          en: "Watch Out: Choosing Between `ref`, `out`, and `in`",
        },
        items: [
          {
            symbol: "ref x",
            context: { bn: "আগে মান সেট থাকতে হবে", en: "Read + Write" },
            meaning: {
              bn: "মেথডে পাঠানোর *আগে* ভ্যারিয়েবল ইনিশিয়ালাইজড থাকতে হবে; মেথড পড়তে ও বদলাতে দুটিই পারে।",
              en: "Must be initialized before the call; callee may read and mutate it.",
            },
          },
          {
            symbol: "out x",
            context: { bn: "মেথডের ভেতরে সেট বাধ্যতামূলক", en: "Write-First Output" },
            meaning: {
              bn: "আগে ইনিশিয়ালাইজড না হলেও চলে; কিন্তু মেথড ফেরার *আগে* অবশ্যই মান বসাতে হবে।",
              en: "Caller need not initialize; callee must definitely assign before returning.",
            },
          },
          {
            symbol: "in x",
            context: { bn: "কপি ছাড়া শুধু পড়া", en: "Read-Only Reference" },
            meaning: {
              bn: "আগে ইনিশিয়ালাইজড হতে হবে; মেথড ভেতর থেকে বদলাতে পারবে না (`CS8331`)।",
              en: "Callee receives an immutable alias—attempts to reassign fail compilation (`CS8331`).",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "Swap(ref a, ref b)",
          type: "void",
          value: "swaps caller slots",
          explanation: {
            bn: "`a` ও `b`-এর মূল Stack স্লট দুটিতে সরাসরি মান অদল-বদল করে।",
            en: "Directly exchanges values inside the caller's original stack variables.",
          },
        },
        {
          expr: "TryDivide(10, 2, out double r)",
          type: "bool",
          value: "true (r = 5.0)",
          explanation: {
            bn: "সফলতা জানায় `bool`-এ, আর ভাগফল বসায় ইনলাইন `out` ভ্যারিয়েবল `r`-এ।",
            en: "Signals success via `bool` while emitting the quotient through `out`.",
          },
        },
        {
          expr: "Format(role: \"Admin\", name: \"Rina\")",
          type: "string",
          value: "\"[Admin] Rina\"",
          explanation: {
            bn: "Named arguments ব্যবহার করলে ক্রম বদলে পাঠালেও কম্পাইলার ঠিকমতো মিলিয়ে নেয়।",
            en: "Named arguments bind by parameter name, independent of position.",
          },
        },
        {
          expr: "Factorial(0)",
          type: "int",
          value: "1",
          explanation: {
            bn: "`n <= 1` base case থাকায় `0` দিলেও অসীম লুপ না হয়ে নিরাপদে `1` দেয়।",
            en: "Guarded by `n <= 1`, safely returning `1` instead of recursing into negatives.",
          },
        },
      ],
      traps: [
        {
          title: {
            bn: "Trap 1: `out` প্যারামিটারে মান না দিয়ে রিটার্ন → `CS0177`",
            en: "Trap 1: Leaving an `out` Parameter Unassigned → `CS0177`",
          },
          severity: "compile-error",
          lang: "csharp",
          incorrectCode: `static bool TryGetPositive(int n, out int result)
{
    if (n <= 0) return false; // forgot to assign result!
    result = n;
    return true;
}`,
          errorOutput: `error CS0177: The out parameter 'result' must be assigned to before control leaves the current method`,
          correctCode: `static bool TryGetPositive(int n, out int result)
{
    if (n <= 0)
    {
        result = 0;
        return false;
    }
    result = n;
    return true;
}`,
          explanation: {
            bn: "মেথডের প্রতিটি `return` রাস্তায় `out` প্যারামিটারে অন্তত একটি ডিফল্ট মান (`0`, `\"\"`, `default`) বসাতেই হবে।",
            en: "Every return path—including early guard exits—must assign the `out` parameter.",
          },
        },
        {
          title: {
            bn: "Trap 2: কল-সাইটে `ref` লিখতে ভুলে যাওয়া → `CS1620`",
            en: "Trap 2: Missing `ref` Keyword at Call Site → `CS1620`",
          },
          severity: "compile-error",
          lang: "csharp",
          incorrectCode: `int count = 5;
Increment(count); // missing 'ref'

static void Increment(ref int n) => n++;`,
          errorOutput: `error CS1620: Argument 1 must be passed with the 'ref' keyword`,
          correctCode: `int count = 5;
Increment(ref count);
Console.WriteLine(count);

static void Increment(ref int n) => n++;`,
          explanation: {
            bn: "C# ইচ্ছাকৃতভাবে কল-সাইটে `ref` বাধ্যতামূলক করে, যাতে কোড পড়ার সময়ই বোঝা যায় এই কলটি তোমার ভ্যারিয়েবল বদলে দিতে পারে!",
            en: "Requiring `ref` at the call site makes potential mutation immediately visible to every reader.",
          },
        },
        {
          title: {
            bn: "Trap 3: Base Case ছাড়া রিকারশন → `StackOverflowException`",
            en: "Trap 3: Recursion Without a Base Case → `StackOverflowException`",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `CountDown(5);

static void CountDown(int n)
{
    Console.WriteLine(n);
    CountDown(n - 1); // never stops!
}`,
          errorOutput: `Stack overflow.
Repeat 14000+ times: CountDown(Int32)`,
          correctCode: `CountDown(5);

static void CountDown(int n)
{
    if (n <= 0) return; // base case
    Console.WriteLine(n);
    CountDown(n - 1);
}`,
          explanation: {
            bn: "প্রতিটি রিকারসিভ কলের আগে ভাবো: কোন শর্তে থামবে, আর প্রতি কলে আমরা কি সেই শর্তের দিকে এগোচ্ছি? `StackOverflowException` সাধারণ `try/catch` দিয়ে ধরাও যায় না!",
            en: "Always verify both the stopping condition and progress toward it—`StackOverflowException` cannot normally be caught.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "Reference Type-এ Pass-by-Value বনাম `ref`, `params` ও Tail-Call নোট",
          en: "Passing Reference Types by Value vs `ref`, `params`, & Tail Recursion",
        },
        intro: {
          bn: "ইন্টারভিউতে সবচেয়ে বেশি জিজ্ঞাসা করা C# প্রশ্নগুলোর একটি: একটি অ্যারে বা অবজেক্ট পাস করলে কী কপি হয়?",
          en: "One of the top C# interview questions: what actually gets copied when you pass an array or class instance?",
        },
        blocks: [
          {
            title: {
              bn: "১. অবজেক্টের *রেফারেন্স* কপি হয় — ভেতরের ফিল্ড বদলানো যায়, ভ্যারিয়েবল রি-অ্যাসাইন নয়!",
              en: "1. Passing an Array by Value Copies Its Reference (Not Its Elements)",
            },
            body: {
              bn: "`void Mutate(int[] arr)` লিখলে `arr[0] = 99;` আসল অ্যারেতেই পরিবর্তন করে! কিন্তু `arr = new int[5];` লিখলে কলারের ভ্যারিয়েবল বদলায় না—কারণ কলারের রেফারেন্সের *কপি* বদলেছে। কলারের ভ্যারিয়েবলকেই নতুন অ্যারেতে ঘোরাতে হলে `ref int[] arr` লাগে।",
              en: "A method receiving `int[] arr` can mutate `arr[0] = 99` on the shared Heap array, but reassigning `arr = new int[5]` only repoints its local copy. Use `ref int[] arr` if you want to swap the caller's reference itself.",
            },
            lang: "csharp",
            code: `int[] data = [1, 2, 3];
UpdateFirst(data);     // data[0] becomes 99
ReplaceRef(ref data);  // data now points to [7, 8]
Console.WriteLine(string.Join(", ", data));

static void UpdateFirst(int[] arr) => arr[0] = 99;
static void ReplaceRef(ref int[] arr) => arr = [7, 8];`,
          },
          {
            title: {
              bn: "২. `params` ও CLR Tail-Recursion নোট",
              en: "2. `params` Convenience & Iterative Preference",
            },
            body: {
              bn: "`params int[] nums` দিয়ে কমা-আলাদা যত ইচ্ছা আর্গুমেন্ট (`Sum(1, 2, 3, 4)`) পাঠানো যায়। আর মনে রেখো, সাধারণ C# কম্পাইলার সব রিকারশনকে স্বয়ংক্রিয়ভাবে tail-call অপ্টিমাইজ করে না—তাই ১,০০,০০০ গভীরতার লুপে রিকারশনের বদলে `for`/`while` নিরাপদ!",
              en: "Use `params int[]` for variadic calls like `Sum(1, 2, 3)`. Also note that C# does not guarantee tail-call elimination in general code, so prefer iteration (`for`/`while`) for very deep repetitions.",
            },
          },
        ],
        checklist: [
          {
            bn: "প্রতিটি মেথডের একটি পরিষ্কার দায়িত্ব (Single Responsibility) রাখো।",
            en: "Keep each method focused on one clear job with a descriptive verb name.",
          },
          {
            bn: "`out` ব্যবহার করলে প্রতিটি এক্সিট পাথে অবশ্যই মান অ্যাসাইন করো।",
            en: "Assign `out` parameters on every return path, including error branches.",
          },
          {
            bn: "খুব বড় ডেপ্থের সমস্যার জন্য রিকারশনের বদলে ইটারেটিভ লুপ ব্যবহার করো।",
            en: "Prefer loops over deep recursion to avoid exhausting the call stack.",
          },
          {
            bn: "বড় read-only `struct` পাস করতে `in` ব্যবহার করো (কপি বাঁচাতে)।",
            en: "Use `in` when passing large read-only value types to avoid redundant copying.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: `TryDivide` + ওভারলোডেড `FormatScore`",
          en: "Mini Challenge: `TryDivide` + Overloaded `FormatScore`",
        },
        prompt: {
          bn: "একটি `TryDivide(double a, double b, out double result)` মেথড লেখো যা `b == 0` হলে নিরাপদে `false` ফেরত দেয়। সাথে দুটি ওভারলোডেড মেথড লেখো: `FormatScore(int score)` (যেমন `\"85 pts\"`) এবং `FormatScore(int score, int max)` (যেমন `\"85/100 (85.0%)\"`)।",
          en: "Implement `TryDivide(double a, double b, out double result)` returning `false` when `b == 0`, plus two overloaded `FormatScore` methods: one taking `(int score)` and another taking `(int score, int max)` printing percentage.",
        },
        hint: {
          bn: "ভুলে যেও না: `FormatScore(int score, int max)`-এ শতাংশ হিসাব করতে `score * 100.0 / max` ব্যবহার করো যাতে integer division না হয়।",
          en: "Compute percentage as `score * 100.0 / max` (guarding against `max == 0`) to keep fractional precision.",
        },
        lang: "csharp",
        sampleSolution: `if (TryDivide(25, 4, out double q))
    Console.WriteLine($"25 / 4 = {q:F2}");

if (!TryDivide(10, 0, out _))
    Console.WriteLine("Cannot divide by zero.");

Console.WriteLine(FormatScore(85));
Console.WriteLine(FormatScore(85, 100));

static bool TryDivide(double a, double b, out double result)
{
    if (b == 0)
    {
        result = 0;
        return false;
    }
    result = a / b;
    return true;
}

static string FormatScore(int score) => $"{score} pts";

static string FormatScore(int score, int max)
{
    if (max <= 0) return FormatScore(score);
    double pct = score * 100.0 / max;
    return $"{score}/{max} ({pct:F1}%)";
}`,
      },
      nextBridge: {
        text: {
          bn: "অভিনন্দন—তুমি **Tier 0: C# Foundations** পুরোপুরি শেষ করে ফেলেছো! এখন তুমি CLI, টাইপ, কন্ট্রোল ফ্লো, অ্যারে, এবং মেথড সবই জানো। এবার **Tier 1 (OOP & Core .NET)**-এ পা রাখি—যেখানে নিজস্ব `class`, কনস্ট্রাক্টর ও প্রপার্টি দিয়ে বাস্তব সফটওয়্যার মডেল বানানো শিখব!",
          en: "Congratulations—you just completed **Tier 0: C# Foundations**! Next up is **Tier 1 (OOP & Core .NET)**, where you will model real-world domains with classes, constructors, properties, and access modifiers.",
        },
        nextSlug: "csharp-classes-constructors-properties",
        nextTitle: {
          bn: "ক্লাস, কনস্ট্রাক্টর ও প্রপার্টি (Tier 1 শুরু)",
          en: "Classes, Constructors & Properties (Tier 1)",
        },
      },
    },
  },
];
