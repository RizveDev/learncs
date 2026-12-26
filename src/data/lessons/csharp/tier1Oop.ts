import type { LessonData } from "@/types/content";

export const CSHARP_TIER1_LESSONS: LessonData[] = [
  // =========================================================================
  // LESSON 6: Classes, Objects, Constructors & Properties
  // =========================================================================
  {
    slug: "csharp-classes-constructors-properties",
    stageId: 1,
    order: 6,
    csharpCurriculumTier: 1,
    codeMode: "csharp-only",
    title: {
      bn: "Class, Object, Constructor ও Properties — Encapsulation-এর ভিত্তি",
      en: "Classes, Objects, Constructors & Properties — Foundations of Encapsulation",
    },
    shortTitle: {
      bn: "Classes & Properties",
      en: "Classes & Properties",
    },
    summary: {
      bn: "ডেটা ও আচরণকে একত্রে সাজাতে C# `class`, কনস্ট্রাক্টর, `this`, auto-property, `init`-only সেটার, access modifier (`public`/`private`/`protected`/`internal`), `static`, ও C# 12 primary constructor শেখো।",
      en: "Learn how C# `class` blueprints, constructors, `this`, auto-properties, `init`-only setters, access modifiers (`public`/`private`/`protected`/`internal`), `static` members, and C# 12 primary constructors enforce clean encapsulation.",
    },
    readMinutes: 14,
    difficulty: "Beginner",
    prerequisites: ["csharp-methods-parameters"],
    whyItMatters: {
      bn: "বাস্তব সফটওয়্যারে শুধু `int` ও `string` ভ্যারিয়েবল ছড়িয়ে রাখলে কয়েক দিনের মধ্যেই বাগ সামলানো অসম্ভব হয়ে পড়ে — যেমন ব্যাংক ব্যালেন্স মাইনাস হয়ে যাওয়া বা খালি ইমেইল সেভ হওয়া। Class ও Property দিয়ে ডেটাকে একটি নিরাপদ সীমানার (encapsulation) ভেতর রেখে নিজের নিয়ম (invariant) রক্ষা করা যায়।",
      en: "Scattering loose `int` and `string` variables works for ten-line scripts, not real software—soon balances go negative and emails save blank. Classes and properties wrap data and validation rules together so invalid states become hard to construct.",
    },
    mentalModel: {
      heading: {
        bn: "ব্লুপ্রিন্ট (`class`) বনাম তৈরি হওয়া বাড়ি (`object`), আর Property হলো গেটকিপার",
        en: "A Blueprint (`class`) vs. a Built House (`object`), With Properties as Gatekeepers",
      },
      paragraphs: [
        {
          bn: "একটি `class` নিজে কোনো ডেটা ধরে না — এটি শুধু **ব্লুপ্রিন্ট** যা বলে প্রতি অবজেক্টে কী ডেটা (fields/properties) ও কী কাজ (methods) থাকবে। যখন তুমি `new BankAccount(...)` লেখো, CLR Managed Heap-এ একটি আসল **object** (instance) তৈরি করে এবং ভ্যারিয়েবলে তার রেফারেন্স (ঠিকানা) ফিরিয়ে দেয়।",
          en: "A `class` holds no instance data of its own—it is a **blueprint** describing the data (fields/properties) and behavior (methods) each object will have. Calling `new BankAccount(...)` allocates an actual **object** (instance) on the Managed Heap and returns a reference to it.",
        },
        {
          bn: "Constructor হলো সেই বিশেষ মেথড যা `new` করার সাথে সাথেই চলে এবং অবজেক্টকে একটি **বৈধ প্রাথমিক অবস্থায়** (valid initial state) নিয়ে আসে। **`this`** কীওয়ার্ডটি বর্তমান অবজেক্টের নিজেকেই নির্দেশ করে—প্যারামিটার আর ফিল্ডের নাম একই হলে `this.balance = balance;` দিয়ে পার্থক্য বোঝানো হয়।",
          en: "A constructor runs automatically during `new` to guarantee the object starts in a **valid initial state**. Inside instance members, **`this`** refers to the current object instance, disambiguating parameters from fields (`this._owner = owner;`) or chaining constructors (`: this(...)`).",
        },
        {
          bn: "সবার সামনে `public decimal Balance;` ফিল্ড খুলে না রেখে **Property** (`public decimal Balance { get; private set; }`) ব্যবহার করো। বাইরে থেকে সবাই পড়তে পারবে, কিন্তু পরিবর্তন করতে পারবে শুধু ক্লাসের নিজস্ব নিরাপদ মেথড (`Deposit`/`Withdraw`)। আর **`static`** মেম্বার কোনো নির্দিষ্ট অবজেক্টের নয় — এটি পুরো ক্লাসের (টাইপের) নিজের সম্পত্তি।",
          en: "Instead of exposing raw `public` fields, prefer **properties** such as `public decimal Balance { get; private set; }`. Callers can read freely while mutations pass through validated methods (`Deposit`/`Withdraw`). **`static`** members belong to the type itself—shared across all instances rather than duplicated per object.",
        },
      ],
      analogy: {
        bn: "একটি ব্যাংক অ্যাকাউন্টের ফর্ম হলো `class`, তোমার তৈরি করা আসল অ্যাকাউন্ট হলো `object`, অ্যাকাউন্ট খোলার সময় KYC যাচাই হলো `constructor`, আর ক্যাশিয়ার কাউন্টার হলো `property` (সরাসরি ভল্টে হাত দিতে দেয় না, নিয়ম মেনে লেনদেন করায়)। আর ব্যাংকের সুদের হার হলো `static` — সবার জন্য একটাই!",
        en: "The blank account application is the `class`, your opened account is the `object`, the KYC check at opening is the `constructor`, and the teller window is a `property` (it guards the vault rather than letting anyone reach in). The bank's prime interest rate is `static`—shared by the whole institution.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: `class Wallet` রেফারেন্স টাইপ। যদি তুমি লেখো `var a = new Wallet(500); var b = a; b.Balance = 100;` — তাহলে `Console.WriteLine(a.Balance);` কী প্রিন্ট করবে?",
        en: "Predict first: `Wallet` is a `class` (reference type). After `var a = new Wallet(500); var b = a; b.Balance = 100;`, what does `Console.WriteLine(a.Balance);` print?",
      },
      answer: {
        bn: "প্রিন্ট করবে **`100`**! কারণ `var b = a;` নতুন অবজেক্ট কপি করেনি — শুধু Heap-এর একই অবজেক্টের ঠিকানা (reference) কপি করেছে। তাই `b` দিয়ে পরিবর্তন করলে `a`-এর ডেটাও বদলে দেখা যায়।",
        en: "It prints **`100`**! Copying `a` into `b` copies the *reference* (address) to the single Managed Heap object, not a fresh copy of the wallet.",
      },
    },
    visualizerId: "csharp-oop-heap",
    visualizerIntro: {
      bn: "পাশের ভিজ্যুয়ালাইজারে `Create a` -> `var b = a;` -> `Mutate b` চাপো। দেখো কীভাবে `class` ভ্যারিয়েবল দুটো একই Heap অবজেক্টকে নির্দেশ করে, তাই এক জায়গায় বদলালে দুটোতেই বদলে যায়!",
      en: "Click `Create a` -> `var b = a;` -> `Mutate b` below to see how two `class` variables point to the same Managed Heap object, causing mutations through `b` to show up through `a`.",
    },
    codeExample: {
      title: {
        bn: "এনক্যাপসুলেটেড `BankAccount` ক্লাস (C# 12 / .NET 8)",
        en: "An Encapsulated `BankAccount` Class (C# 12 / .NET 8)",
      },
      description: {
        bn: "প্রপার্টি, কনস্ট্রাক্টর, `private set`, `init`, `static` কাউন্টার ও ভ্যালিডেশনসহ একটি সম্পূর্ণ রানএবল উদাহরণ।",
        en: "A complete runnable example combining constructors, `this`, auto-properties, `init`, `private set`, `static` tracking, and validation.",
      },
      c: {
        code: `// This lesson focuses on C# OOP (classes, constructors, properties).
// In C, you approximate this with a struct + functions taking a pointer.
#include <stdio.h>
int main(void) {
    printf("Open the C# tab for the full runnable .NET example.\\n");
    return 0;
}`,
        note: {
          bn: "এই লেসনটি C#-কেন্দ্রিক (`csharp-only` মোডে C ট্যাব লুকানো থাকে)।",
          en: "This lesson is C#-focused (hidden under `csharp-only` mode).",
        },
        runCmd: "gcc note.c -o note && ./note",
      },
      rust: {
        code: `// This lesson focuses on C# OOP (classes, constructors, properties).
// Rust models encapsulation using structs, pub fields, and impl blocks.
fn main() {
    println!("Open the C# tab for the full runnable .NET example.");
}`,
        note: {
          bn: "এই লেসনটি C#-কেন্দ্রিক (`csharp-only` মোডে Rust ট্যাব লুকানো থাকে)।",
          en: "This lesson is C#-focused (hidden under `csharp-only` mode).",
        },
        runCmd: "rustc note.rs && ./note",
      },
      csharp: {
        code: `var acc1 = new BankAccount("Amina", 1500m) { BranchCode = "DHK-01" };
var acc2 = new BankAccount("Tariq"); // chains to main constructor with 0m

acc1.Deposit(500m);
bool withdrew = acc1.TryWithdraw(700m);

Console.WriteLine($"{acc1.Owner} ({acc1.BranchCode}): {acc1.Balance:N2} | Withdrew: {withdrew}");
Console.WriteLine($"{acc2.Owner} ({acc2.BranchCode}): {acc2.Balance:N2}");
Console.WriteLine($"Total accounts opened: {BankAccount.TotalAccounts}");

// Output:
// Amina (DHK-01): 1,300.00 | Withdrew: True
// Tariq (MAIN): 0.00
// Total accounts opened: 2

public sealed class BankAccount
{
    public static int TotalAccounts { get; private set; }

    public string Owner { get; }
    public string BranchCode { get; init; } = "MAIN";
    public decimal Balance { get; private set; }

    // Constructor chaining with : this(...)
    public BankAccount(string owner) : this(owner, 0m) { }

    public BankAccount(string owner, decimal openingBalance)
    {
        if (string.IsNullOrWhiteSpace(owner))
            throw new ArgumentException("Owner name is required.", nameof(owner));
        if (openingBalance < 0)
            throw new ArgumentOutOfRangeException(nameof(openingBalance));

        this.Owner = owner.Trim();
        this.Balance = openingBalance;
        TotalAccounts++;
    }

    public void Deposit(decimal amount)
    {
        if (amount <= 0)
            throw new ArgumentOutOfRangeException(nameof(amount));
        Balance += amount;
    }

    public bool TryWithdraw(decimal amount)
    {
        if (amount <= 0 || amount > Balance)
            return false;
        Balance -= amount;
        return true;
    }
}`,
        note: {
          bn: "খেয়াল করো: `Owner` শুধু কনস্ট্রাক্টরে সেট হয় (`{ get; }`), `BranchCode` শুধু অবজেক্ট তৈরির সময় (`{ get; init; }`), আর `Balance` কেবল `Deposit`/`TryWithdraw` দিয়ে নিরাপদে বদলায় (`{ get; private set; }`)!",
          en: "Notice how each property expresses intent: `Owner` is constructor-only (`{ get; }`), `BranchCode` is object-initializer-only (`{ get; init; }`), and `Balance` mutates exclusively via validated methods (`{ get; private set; }`).",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "`class` হলো ব্লুপ্রিন্ট, `object` হলো Heap ইনস্ট্যান্স", en: "`class` is the blueprint; `object` is the Heap instance" },
        detail: {
          bn: "দুটি ভ্যারিয়েবলে একটি `class` অ্যাসাইন করলে অবজেক্ট কপি হয় না — একই অবজেক্টের রেফারেন্স শেয়ার হয়।",
          en: "Assigning a `class` variable copies the reference, so both variables alias the exact same Managed Heap object.",
        },
      },
      {
        title: { bn: "পাবলিক ফিল্ড নয়, Property দিয়ে invariant রক্ষা করো", en: "Guard invariants with properties, not public fields" },
        detail: {
          bn: "বাইরে থেকে পড়া গেলেও পরিবর্তন সীমিত রাখতে `{ get; private set; }` বা `{ get; init; }` ব্যবহার করো।",
          en: "Use `{ get; }`, `{ get; init; }`, and `{ get; private set; }` so callers cannot bypass your validation logic.",
        },
      },
      {
        title: { bn: "Access Modifier-এ ন্যূনতম দৃশ্যমানতা", en: "Default to least privilege with access modifiers" },
        detail: {
          bn: "সর্বদা `private` দিয়ে শুরু করো; শুধুমাত্র দরকারি হলেই `protected`, `internal`, বা `public` খোলো।",
          en: "Start members as `private` and widen to `protected`, `internal`, or `public` only when an intentional contract requires it.",
        },
      },
      {
        title: { bn: "`static` মানে পুরো টাইপের একটাই কপি", en: "`static` belongs to the type, not an instance" },
        detail: {
          bn: "কনস্ট্যান্ট, ফ্যাক্টরি বা কাউন্টারের জন্য `static` ভালো; তবে `static` মেথডের ভেতরে `this` ব্যবহার করা যায় না।",
          en: "Ideal for shared metadata, counters, or helper methods; `static` members have no `this` reference.",
        },
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "cs-oop-q1",
        question: {
          bn: "`public string Code { get; init; }` প্রপার্টিটি কখন সেট করা যায়?",
          en: "When can a property declared as `public string Code { get; init; }` be assigned?",
        },
        options: [
          { bn: "অবজেক্ট তৈরির সময় (constructor বা object initializer-এ), তার পর আর নয়", en: "Only during object construction (constructor or object initializer)" },
          { bn: "যেকোনো সময় যেকোনো ক্লাস থেকে", en: "At any time from any class" },
          { bn: "শুধুমাত্র `static` মেথডের ভেতরে", en: "Only inside a `static` method" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "`init`-only সেটার অবজেক্ট ইনিশিয়ালাইজার (`new Item { Code = \"A1\" }`) সাপোর্ট করে কিন্তু অবজেক্ট তৈরি শেষ হলেই রিড-অনলি হয়ে যায়।",
          en: "`init` enables clean object initializers while preserving immutability once construction completes.",
        },
      },
      {
        id: "cs-oop-q2",
        question: {
          bn: "কোন access modifier-এর মানে 'শুধুমাত্র একই Assembly (`.csproj`/`.dll`)-এর ভেতরের কোড দেখতে পাবে'?",
          en: "Which access modifier restricts visibility to code inside the same assembly (`.csproj`/`.dll`)?",
        },
        options: [
          { bn: "`private`", en: "`private`" },
          { bn: "`protected`", en: "`protected`" },
          { bn: "`internal`", en: "`internal`" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "`internal` টাইপ বা মেম্বারকে একই প্রজেক্ট/অ্যাসেম্বলির ভেতরে খোলা রাখে, কিন্তু বাইরের প্রজেক্ট থেকে লুকিয়ে রাখে।",
          en: "`internal` exposes members throughout the compiling assembly while hiding them from external assemblies.",
        },
      },
      {
        id: "cs-oop-q3",
        question: {
          bn: "যদি একটি ক্লাসে তুমি নিজস্ব কনস্ট্রাক্টর `public Book(string title)` লেখো, তাহলে কি `new Book()` কাজ করবে?",
          en: "Once you define `public Book(string title)`, does `new Book()` still compile automatically?",
        },
        options: [
          { bn: "হ্যাঁ, C# সবসময় একটি খালি কনস্ট্রাক্টর রাখে", en: "Yes, C# always keeps a parameterless constructor" },
          { bn: "না — নিজস্ব কনস্ট্রাক্টর লিখলে কম্পাইলার ডিফল্ট খালি কনস্ট্রাক্টর আর তৈরি করে না", en: "No — defining any constructor suppresses the compiler-generated parameterless one" },
          { bn: "শুধু `static` ক্লাসের ক্ষেত্রে কাজ করে", en: "Only if the class is marked `static`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "যেকোনো কাস্টম কনস্ট্রাক্টর লিখলেই C# অটো-জেনারেটেড parameterless constructor বাদ দেয়, যাতে অবজেক্ট অসম্পূর্ণ অবস্থায় তৈরি না হয়।",
          en: "The compiler stops generating the implicit parameterless constructor once you declare an explicit one, protecting invariants.",
        },
      },
      {
        id: "cs-oop-q4",
        question: {
          bn: "`static` মেথডের ভেতরে `this.Name` লিখলে কী ঘটবে?",
          en: "What happens if you write `this.Name` inside a `static` method?",
        },
        options: [
          { bn: "সর্বশেষ তৈরি হওয়া অবজেক্টের নাম দেয়", en: "Returns the name of the most recently created object" },
          { bn: "কম্পাইল এরর (`CS0026`) — `static` মেথডের কোনো নির্দিষ্ট অবজেক্ট ইনস্ট্যান্স (`this`) নেই", en: "Compile error (`CS0026`) — `static` methods have no `this` instance" },
          { bn: "`null` প্রিন্ট করে", en: "Silently prints `null`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`static` মেথড ক্লাসের নামের ওপর কল হয় (যেমন `BankAccount.Reset()`), কোনো অবজেক্টের ওপর নয়, তাই `this` অস্তিত্বহীন।",
          en: "`static` methods belong to the type itself, not to any particular object on the heap.",
        },
      },
      {
        id: "cs-oop-q5",
        question: {
          bn: "C# 12 primary constructor `public class Greeter(string name)`-এ `name` প্যারামিটার সম্পর্কে কোনটি সত্য?",
          en: "In a C# 12 primary constructor `public class Greeter(string name)`, which statement is true about `name`?",
        },
        options: [
          { bn: "এটি স্বয়ংক্রিয়ভাবে `public` প্রপার্টি হয়ে যায়", en: "It automatically becomes a `public` property" },
          { bn: "এটি ক্লাস বডির ভেতরে স্কোপে থাকে; বাইরে প্রকাশ করতে চাইলে নিজেই প্রপার্টি ডিক্লেয়ার করতে হয়", en: "It is in scope throughout the class body, but you must declare a property explicitly to expose it publicly" },
          { bn: "এটি `static` ভ্যারিয়েবল হয়ে যায়", en: "It turns into a `static` variable" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`record`-এর সাথে পার্থক্য এখানেই: `class` primary constructor প্যারামিটার অটো-পাবলিক প্রপার্টি হয় না — বাইরে দেখাতে `public string Name { get; } = name;` লিখতে হয়।",
          en: "Unlike positional `record`s, class primary constructor parameters are not public properties by default; capture or expose them explicitly.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Classes and objects — C# Fundamentals",
        author: "Microsoft Learn",
        section: { bn: "Classes, constructors, properties & encapsulation", en: "Classes, constructors, properties & encapsulation" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/classes",
      },
      {
        title: "Properties in C#",
        author: "Microsoft Learn",
        section: { bn: "Auto-implemented properties & init-only setters", en: "Auto-implemented properties & init-only setters" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/properties",
      },
      {
        title: "C# OOP & Classes Tutorial",
        author: "W3Schools",
        section: { bn: "Classes, Constructors, Access Modifiers & Properties", en: "Classes, Constructors, Access Modifiers & Properties" },
        isFree: true,
        url: "https://www.w3schools.com/cs/cs_oop.php",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "OOP ও Encapsulation-এর ৫টি মূল শব্দ",
          en: "5 Terms That Unlock C# Classes & Encapsulation",
        },
        intro: {
          bn: "প্রতিটি .NET ডোমেইন মডেল, DTO, বা সার্ভিস ক্লাস এই ৫টি ভিত্তির ওপর দাঁড়িয়ে থাকে।",
          en: "Every real .NET domain model, DTO, and service class is built directly from these five ideas.",
        },
        terms: [
          {
            term: "Encapsulation",
            meaning: {
              bn: "ডেটা ও তার বৈধতার নিয়মকে এক ক্লাসের ভেতরে রাখা, যাতে বাইরের কোড সরাসরি ভুল স্টেট ঢোকাতে না পারে।",
              en: "Bundling state and validation inside a class while hiding internal fields from unrestricted mutation.",
            },
          },
          {
            term: "Field vs Property",
            meaning: {
              bn: "`field` হলো আসল প্রাইভেট স্টোরেজ (`_balance`); `property` হলো তার নিরাপদ `get`/`set` দরজা (`Balance`)।",
              en: "A `field` stores raw data (`_balance`); a `property` wraps access behind compiler-generated `get`/`set` methods.",
            },
          },
          {
            term: "Invariant",
            meaning: {
              bn: "এমন একটি নিয়ম যা অবজেক্টের সারাজীবন সত্য থাকতে হবে (যেমন: পণ্যের দাম কখনো নেগেটিভ হবে না)।",
              en: "A business rule that must remain true for an object's entire lifetime (e.g., price >= 0).",
            },
          },
          {
            term: "Access Modifier",
            meaning: {
              bn: "`public`, `private`, `protected`, `internal` — কে কোন মেম্বার দেখতে বা বদলাতে পারবে তার সীমানা।",
              en: "Keywords (`public`, `private`, `protected`, `internal`) defining who can see or call a type or member.",
            },
          },
          {
            term: "Constructor",
            meaning: {
              bn: "অবজেক্ট তৈরির সময় চলা বিশেষ মেথড; ক্লাসের নামেই নাম হয় এবং কোনো রিটার্ন টাইপ থাকে না।",
              en: "A special initialization method sharing the class name with no return type, invoked by `new`.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "ভুল পদ্ধতি: সব `public` ফিল্ড দিয়ে খোলা ডেটা ব্যাগ",
          en: "Anti-Pattern: A Wide-Open Bag of `public` Fields",
        },
        intro: {
          bn: "শুরুতে `public` ফিল্ড লেখা খুব সহজ মনে হয় — কিন্তু যে কেউ যেকোনো জায়গায় ভুল ডেটা বসিয়ে অ্যাপের লজিক ভেঙে দিতে পারে!",
          en: "Exposing raw `public` fields feels fast until any caller corrupts your object's invariants silently.",
        },
        lang: "csharp",
        code: `public class Product
{
    public string Name = "";
    public decimal Price;
    public int Stock;
}

var item = new Product();
item.Name = "   ";
item.Price = -250m; // Negative price allowed!
item.Stock = -99;   // Impossible negative inventory!

Console.WriteLine($"'{item.Name}' costs {item.Price}, stock: {item.Stock}");`,
        output: `'   ' costs -250, stock: -99`,
        whyItFailed: [
          {
            bn: "কোনো কনস্ট্রাক্টর না থাকায় খালি নাম বা অসম্পূর্ণ `Product` তৈরি করা সম্ভব হয়েছে।",
            en: "Without a constructor, callers can instantiate half-initialized objects with blank names.",
          },
          {
            bn: "`Price` ও `Stock` সরাসরি `public` ফিল্ড হওয়ায় নেগেটিভ ভ্যালু আটকানোর কোনো জায়গা নেই।",
            en: "Because `Price` and `Stock` are public fields, nothing prevents negative values from sneaking in.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: ফিল্ড লুকিয়ে প্রপার্টি ও কনস্ট্রাক্টর দাও",
            en: "Step 1: Hide Fields Behind a Constructor & Read-Only Properties",
          },
          explain: {
            bn: "অবজেক্ট তৈরি হওয়ার মুহূর্তেই নাম ও দাম যাচাই করো — ভুল ডেটা দিলে অবজেক্ট তৈরিই হতে দেবে না।",
            en: "Validate inputs in the constructor so an invalid `Product` can never exist in memory.",
          },
          lang: "csharp",
          code: `public class Product
{
    public string Name { get; }
    public decimal Price { get; private set; }

    public Product(string name, decimal price)
    {
        if (string.IsNullOrWhiteSpace(name))
            throw new ArgumentException("Name cannot be blank.", nameof(name));
        if (price < 0)
            throw new ArgumentOutOfRangeException(nameof(price));

        this.Name = name.Trim();
        this.Price = price;
    }
}

var p = new Product("  Keyboard  ", 45m);
Console.WriteLine($"{p.Name}: {p.Price}");`,
          output: `Keyboard: 45`,
          breakdown: [
            {
              bn: "`{ get; }` হওয়ায় `Name` কনস্ট্রাক্টরের বাইরে আর কখনো বদলাবে না।",
              en: "`{ get; }` makes `Name` immutable outside the constructor.",
            },
            {
              bn: "`this.Name = name.Trim();` অপ্রয়োজনীয় ফাঁকা জায়গাও পরিষ্কার রাখে।",
              en: "Normalizing inputs once in the constructor prevents whitespace bugs everywhere else.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: `private set` + ভ্যালিডেটেড মেথড যোগ করো",
            en: "Step 2: Mutate State Only Through Validated Methods",
          },
          explain: {
            bn: "স্টক কমানো বা বাড়ানোর নিয়ম `Product` ক্লাসের ভেতরেই রাখো — বাইরে সরাসরি `p.Stock = -5;` লিখতে দিও না।",
            en: "Encapsulate inventory updates inside `Restock` and `Sell` instead of exposing a public setter.",
          },
          lang: "csharp",
          code: `public class InventoryItem
{
    public string Sku { get; init; }
    public int Stock { get; private set; }

    public InventoryItem(string sku, int initialStock)
    {
        Sku = sku;
        Stock = initialStock >= 0 ? initialStock : 0;
    }

    public void Restock(int qty)
    {
        if (qty <= 0) throw new ArgumentOutOfRangeException(nameof(qty));
        Stock += qty;
    }

    public bool TrySell(int qty)
    {
        if (qty <= 0 || qty > Stock) return false;
        Stock -= qty;
        return true;
    }
}

var item = new InventoryItem("KB-01", 10);
item.Restock(5);
Console.WriteLine($"Sold 12: {item.TrySell(12)}, Remaining: {item.Stock}");`,
          output: `Sold 12: True, Remaining: 3`,
          breakdown: [
            {
              bn: "শুরুতে স্টক ছিল `10`, `Restock(5)` করার পর হলো `15`; তাই `TrySell(12)` সফল (`True`) হয়ে বাকি থাকে `3`।",
              en: "Starting stock `10` plus `Restock(5)` becomes `15`, so `TrySell(12)` succeeds (`True`) leaving `3`.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: Access Modifiers দিয়ে সীমানা আঁকো (`public`/`private`/`protected`/`internal`)",
            en: "Step 3: Draw Boundaries With Access Modifiers",
          },
          explain: {
            bn: "সব মেম্বার `public` কোরো না। নিচের উদাহরণে চারটি মূল modifier-এর পার্থক্য এক নজরে দেখো।",
            en: "Expose only the contract callers need; keep helpers, internal rules, and subclass hooks cleanly scoped.",
          },
          lang: "csharp",
          code: `public class OrderBase
{
    private decimal _internalTaxRate = 0.05m; // Only OrderBase
    protected string Currency { get; } = "BDT"; // OrderBase + subclasses
    internal string RegionTag { get; set; } = "AP-SOUTH"; // Same assembly only
    public string OrderId { get; } // Everywhere

    public OrderBase(string orderId) => OrderId = orderId;

    protected decimal ComputeTax(decimal subtotal) => subtotal * _internalTaxRate;
    public decimal TotalWithTax(decimal subtotal) => subtotal + ComputeTax(subtotal);
}

var order = new OrderBase("ORD-101");
Console.WriteLine($"{order.OrderId} ({order.RegionTag}): {order.TotalWithTax(200m):N2}");`,
          output: `ORD-101 (AP-SOUTH): 210.00`,
          breakdown: [
            {
              bn: "`_internalTaxRate` বাইরে এমনকি সাবক্লাসেও দেখা যাবে না (`private`)।",
              en: "`private` members stay invisible even to derived classes.",
            },
            {
              bn: "`ComputeTax` ও `Currency` সাবক্লাস ব্যবহার করতে পারবে (`protected`)।",
              en: "`protected` opens controlled extension points for derived classes only.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: `static` মেম্বার ও C# 12 Primary Constructor প্রিভিউ",
            en: "Step 4: `static` Members & C# 12 Primary Constructor Preview",
          },
          explain: {
            bn: "C# 12+ থেকে ক্লাসের নামের পাশেই কনস্ট্রাক্টর প্যারামিটার লেখা যায় — বয়লারপ্লেট অনেক কমে যায়!",
            en: "C# 12 primary constructors eliminate repetitive field-assignment boilerplate while keeping full encapsulation.",
          },
          lang: "csharp",
          code: `public class Invoice(string customer, decimal amount)
{
    private static int _nextNumber = 1000;

    // Explicit properties capture the primary constructor params
    public int Number { get; } = _nextNumber++;
    public string Customer { get; } = customer;
    public decimal Amount { get; } = amount >= 0
        ? amount
        : throw new ArgumentOutOfRangeException(nameof(amount));

    public string Format() => $"INV-{Number} | {Customer} | {Amount:N2}";
}

var a = new Invoice("Sadia", 850m);
var b = new Invoice("Nabil", 1200m);
Console.WriteLine(a.Format());
Console.WriteLine(b.Format());`,
          output: `INV-1000 | Sadia | 850.00
INV-1001 | Nabil | 1,200.00`,
          breakdown: [
            {
              bn: "`_nextNumber` `static` হওয়ায় দুটি ইনভয়েস একই কাউন্টার শেয়ার করেছে (`1000`, তারপর `1001`)।",
              en: "`_nextNumber` is `static`, so both `Invoice` instances share and increment one counter.",
            },
            {
              bn: "মনে রাখবে: বাস্তব মাল্টি-থ্রেডেড অ্যাপে `static` কাউন্টারের বদলে `Interlocked.Increment` ব্যবহার করা হয়।",
              en: "In multi-threaded servers, wrap shared static counters with `Interlocked.Increment` for thread safety.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "৪টি Access Modifier ও `{ get; init; }` কুইক চিটশিট",
          en: "Quick Cheat Sheet: Access Modifiers & Property Setters",
        },
        items: [
          {
            symbol: "private",
            context: { bn: "ক্লাসের ডিফল্ট মেম্বার লেভেল", en: "Default for class members" },
            meaning: {
              bn: "শুধুমাত্র ওই একই ক্লাসের ভেতর থেকে অ্যাক্সেসযোগ্য।",
              en: "Accessible only within the declaring class itself.",
            },
          },
          {
            symbol: "protected",
            context: { bn: "Inheritance-এ দরকারি", en: "Subclass extension hook" },
            meaning: {
              bn: "নিজের ক্লাস ও তার চাইল্ড (derived) ক্লাস থেকে অ্যাক্সেসযোগ্য।",
              en: "Accessible inside the declaring class and any class derived from it.",
            },
          },
          {
            symbol: "internal",
            context: { bn: "টাইপের ডিফল্ট লেভেল", en: "Default for top-level types" },
            meaning: {
              bn: "শুধুমাত্র একই `.csproj` / অ্যাসেম্বলির ভেতর থেকে অ্যাক্সেসযোগ্য।",
              en: "Accessible anywhere inside the same compiled assembly (`.dll`), hidden outside.",
            },
          },
          {
            symbol: "init",
            context: { bn: "C# 9+ প্রপার্টি অ্যাক্সেসর", en: "C# 9+ property accessor" },
            meaning: {
              bn: "শুধু কনস্ট্রাক্টর বা object initializer-এ একবার সেট করা যায়; পরে বদলালে কম্পাইল এরর।",
              en: "Assignable only during construction or in an object initializer; immutable afterward.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "public decimal Balance { get; private set; }",
          type: "Auto-Property",
          value: "Read: public, Write: class-only",
          explanation: {
            bn: "বাইরে থেকে সবাই `acc.Balance` পড়তে পারবে, কিন্তু `acc.Balance = 999` লিখতে পারবে না।",
            en: "Anyone can read `acc.Balance`, while only methods inside the class may assign to it.",
          },
        },
        {
          expr: "public required string Email { get; init; }",
          type: "Required Init Property",
          value: "Must be set at creation",
          explanation: {
            bn: "C# 11+ `required` নিশ্চিত করে যে অবজেক্ট তৈরির সময় `Email` দিতে ভুলে গেলে কম্পাইলারই থামিয়ে দেবে।",
            en: "C# 11+ `required` forces callers to supply `Email` in the object initializer at compile time.",
          },
        },
        {
          expr: "public Book(string title) : this(title, \"Unknown\")",
          type: "Constructor Chaining",
          value: "Delegates initialization",
          explanation: {
            bn: "কোড ডুপ্লিকেশন এড়াতে একটি কনস্ট্রাক্টর আরেকটি কনস্ট্রাক্টরকে `: this(...)` দিয়ে কল করে।",
            en: "Forwards initialization to another overload in the same class, keeping validation in one place.",
          },
        },
        {
          expr: "BankAccount.TotalAccounts",
          type: "static Property",
          value: "Type-level state",
          explanation: {
            bn: "অবজেক্ট নয়, সরাসরি ক্লাসের নাম ধরে অ্যাক্সেস করতে হয়।",
            en: "Accessed on the class name itself rather than an instance variable.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "ক্লাস ডিজাইনে যে ৩টি ভুল সবচেয়ে বেশি হয়",
        en: "3 Classic Class & Property Traps",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: `init`-only প্রপার্টি অবজেক্ট তৈরির পরে বদলানোর চেষ্টা (`CS8852`)",
            en: "Trap 1: Mutating an `init`-Only Property After Construction (`CS8852`)",
          },
          severity: "compile-error",
          lang: "csharp",
          incorrectCode: `var user = new User { Name = "Rafi" };
user.Name = "Tariq"; // Trying to mutate after initializer finished!

public class User
{
    public string Name { get; init; } = "";
}`,
          errorOutput: `error CS8852: Init-only property or indexer 'User.Name' can only be assigned in an object initializer, or on 'this' or 'base' in an instance constructor or an 'init' accessor.`,
          correctCode: `var user = new User { Name = "Rafi" };
// Either keep it immutable (create a new instance) or use 'set' if mutation is intended:
var renamed = new User { Name = "Tariq" };`,
          explanation: {
            bn: "`init` মানে 'শুধু জন্মের সময় এক বার লেখা যাবে'। যদি পরেও নাম বদলানোর দরকার হয়, তবে `{ get; set; }` অথবা একটি ডোমেইন মেথড (`Rename`) ব্যবহার করো।",
            en: "`init` locks the property after object construction finishes. Create a new instance for immutable updates, or switch to `{ get; private set; }` with a `Rename()` method.",
          },
        },
        {
          title: {
            bn: "Trap 2: Custom Constructor লেখার পর `new Class()` কল করা (`CS7036`)",
            en: "Trap 2: Calling `new Book()` After Adding a Custom Constructor (`CS7036`)",
          },
          severity: "compile-error",
          lang: "csharp",
          incorrectCode: `var book = new Book(); // Compiler no longer generates parameterless ctor!

public class Book
{
    public string Title { get; }
    public Book(string title) => Title = title;
}`,
          errorOutput: `error CS7036: There is no argument given that corresponds to the required parameter 'title' of 'Book.Book(string)'`,
          correctCode: `var book = new Book("CLR Fundamentals");
// Or explicitly add a safe chaining constructor if a default makes domain sense:
// public Book() : this("Untitled") { }`,
          explanation: {
            bn: "কোনো কাস্টম কনস্ট্রাক্টর না থাকলেই কেবল C# একটি খালি কনস্ট্রাক্টর বানিয়ে দেয়। নিজে একটি লিখলেই সেটাই নিয়ম হয়ে যায়।",
            en: "C# only synthesizes a default parameterless constructor when you declare zero constructors yourself.",
          },
        },
        {
          title: {
            bn: "Trap 3: Property-এর ভেতরে নিজের নাম লিখে Infinite Recursion (`StackOverflowException`)",
            en: "Trap 3: Self-Referencing Property Backing Bug (`StackOverflowException`)",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `public class Temperature
{
    public double Celsius
    {
        get => Celsius;           // Calls itself forever!
        set => Celsius = value;   // Calls itself forever!
    }
}`,
          errorOutput: `Stack overflow.
   at Temperature.set_Celsius(Double value)
   at Temperature.set_Celsius(Double value)`,
          correctCode: `public class Temperature
{
    private double _celsius;
    public double Celsius
    {
        get => _celsius;
        set
        {
            if (value < -273.15)
                throw new ArgumentOutOfRangeException(nameof(value));
            _celsius = value;
        }
    }
}`,
          explanation: {
            bn: "কাস্টম `get`/`set` লিখলে অবশ্যই আলাদা একটি প্রাইভেট backing field (`_celsius`) ব্যবহার করতে হবে, নইলে প্রপার্টি নিজেকেই কল করে Stack Overflow ঘটাবে!",
            en: "Custom property accessors must read/write a separate backing field (`_celsius`); referencing the property name itself recurses infinitely.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "Static Constructor, `required` ও C# 12/13 Design Habit",
          en: "Static Constructors, `required` & Modern C# Encapsulation Habits",
        },
        intro: {
          bn: "সিনিয়র .NET ডেভেলপাররা শুধু ক্লাস বানায় না — এমনভাবে ডিজাইন করে যাতে কম্পাইলারই ভুল ব্যবহার আটকে দেয়।",
          en: "Experienced .NET engineers push validation from runtime crashes into compile-time guarantees.",
        },
        blocks: [
          {
            title: {
              bn: "১. Static Constructor কখন চলে?",
              en: "1. When Does a Static Constructor Run?",
            },
            body: {
              bn: "`static ClassName()` কোনো access modifier বা প্যারামিটার নেয় না। ক্লাসটি প্রথমবার ব্যবহার হওয়ার ঠিক আগে CLR থ্রেড-সেফভাবে এটি মাত্র **একবার** চালায়।",
              en: "A static constructor takes no access modifier or parameters. The CLR runs it **at most once**, thread-safely, right before the type is first touched.",
            },
            lang: "csharp",
            code: `public static class AppMeta
{
    public static string StartedAtUtc { get; }

    static AppMeta()
    {
        StartedAtUtc = DateTime.UtcNow.ToString("O");
    }
}`,
          },
          {
            title: {
              bn: "২. C# 11+ `required` + Object Initializer",
              en: "2. DTO Safety With `required` + `init`",
            },
            body: {
              bn: "অনেকগুলো কনস্ট্রাক্টর প্যারামিটার রাখার বদলে `required` ও `init` ব্যবহার করলে কোড পড়া সহজ হয় এবং কোনো প্রপার্টি বাদ পড়লে কম্পাইলার এরর দেয়।",
              en: "Combining `required` and `init` gives you readable object initializers without risking uninitialized mandatory fields.",
            },
            lang: "csharp",
            code: `public sealed class CreateUserRequest
{
    public required string Email { get; init; }
    public required string FullName { get; init; }
    public string Role { get; init; } = "Member";
}`,
          },
        ],
        checklist: [
          {
            bn: "ক্লাসে কখনো `public` ফিল্ড রাখো না — সবসময় Property ব্যবহার করো।",
            en: "Never expose mutable `public` fields; use properties instead.",
          },
          {
            bn: "অবজেক্ট তৈরির পর না বদলালে `{ get; }` বা `{ get; init; }` ব্যবহার করো।",
            en: "Default to `{ get; }` or `{ get; init; }` for data that should not mutate after creation.",
          },
          {
            bn: "একই ভ্যালিডেশন একাধিক কনস্ট্রাক্টরে কপি না করে `: this(...)` দিয়ে চেইন করো।",
            en: "Chain overloaded constructors with `: this(...)` so validation lives in one place.",
          },
          {
            bn: "বড় সার্ভিস বা ডিপেন্ডেন্সি-ভিত্তিক ক্লাসে C# 12 primary constructor ব্যবহার করো।",
            en: "Use C# 12 primary constructors for concise service classes.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: `SmartThermostat` ক্লাস তৈরি করো",
          en: "Mini Challenge: Build a Safe `SmartThermostat` Class",
        },
        prompt: {
          bn: "একটি `SmartThermostat` ক্লাস লেখো যার `RoomName` (`{ get; }`), `TargetCelsius` (`{ get; private set; }`, রেঞ্জ 10..35 ডিগ্রি), এবং `SetTarget(double value)` মেথড থাকবে যা রেঞ্জের বাইরে হলে `ArgumentOutOfRangeException` ছুড়বে। একটি কনস্ট্রাক্টর রাখো যা `RoomName` ও প্রাথমিক তাপমাত্রা যাচাই করবে।",
          en: "Write a `SmartThermostat` class with read-only `RoomName`, `TargetCelsius` (`{ get; private set; }`, valid range 10..35), and `SetTarget(double value)` that throws `ArgumentOutOfRangeException` outside that range. Reuse `SetTarget` inside the constructor.",
        },
        hint: {
          bn: "কনস্ট্রাক্টর থেকে সরাসরি `SetTarget(initialCelsius);` কল করলে ভ্যালিডেশন লজিক দুবার লিখতে হবে না।",
          en: "Call `SetTarget(initialCelsius);` from the constructor to keep validation in one single method.",
        },
        lang: "csharp",
        sampleSolution: `public sealed class SmartThermostat
{
    public const double MinCelsius = 10.0;
    public const double MaxCelsius = 35.0;

    public string RoomName { get; }
    public double TargetCelsius { get; private set; }

    public SmartThermostat(string roomName, double initialCelsius)
    {
        if (string.IsNullOrWhiteSpace(roomName))
            throw new ArgumentException("Room name is required.", nameof(roomName));

        RoomName = roomName.Trim();
        SetTarget(initialCelsius);
    }

    public void SetTarget(double celsius)
    {
        if (celsius < MinCelsius || celsius > MaxCelsius)
            throw new ArgumentOutOfRangeException(
                nameof(celsius),
                $"Target must be between {MinCelsius} and {MaxCelsius} C.");

        TargetCelsius = celsius;
    }
}`,
      },
      nextBridge: {
        text: {
          bn: "তুমি এখন একটি নিরাপদ, এনক্যাপসুলেটেড ক্লাস তৈরি করতে জানো। **কিন্তু যখন একাধিক ক্লাসের মধ্যে একই আচরণ শেয়ার করতে হয় — আর একটাই ভ্যারিয়েবল দিয়ে বিভিন্ন অবজেক্ট চালাতে চাও?** চলো দেখি Inheritance ও Polymorphism!",
          en: "You can now build rock-solid encapsulated classes. **Next: how do related classes share behavior and swap seamlessly at runtime?** Let's step into Inheritance & Polymorphism.",
        },
        nextSlug: "csharp-inheritance-polymorphism",
        nextTitle: { bn: "Inheritance ও Polymorphism", en: "Inheritance & Polymorphism" },
      },
    },
  },

  // =========================================================================
  // LESSON 7: Inheritance, Polymorphism, System.Object & Casting
  // =========================================================================
  {
    slug: "csharp-inheritance-polymorphism",
    stageId: 1,
    order: 7,
    csharpCurriculumTier: 1,
    codeMode: "csharp-only",
    title: {
      bn: "Inheritance, Polymorphism, `System.Object` ও Boxing/Casting",
      en: "Inheritance, Polymorphism, `System.Object` & Boxing/Casting",
    },
    shortTitle: {
      bn: "Inheritance & Polymorphism",
      en: "Inheritance & Polymorphism",
    },
    summary: {
      bn: "C#-এ single inheritance, `base`, `virtual`/`override`/`sealed`, `System.Object` (`ToString`, `Equals`, `GetHashCode`), নিরাপদ `is`/`as` কাস্টিং ও Boxing পারফরম্যান্স ফাঁদ গভীরভাবে বোঝো।",
      en: "Master C# single inheritance, `base`, `virtual`/`override`/`sealed`, `System.Object` overrides (`ToString`, `Equals`, `GetHashCode`), safe `is`/`as` pattern casting, and boxing overhead.",
    },
    readMinutes: 15,
    difficulty: "Beginner",
    prerequisites: ["csharp-classes-constructors-properties"],
    whyItMatters: {
      bn: "বড় .NET অ্যাপে `Notification` -> `EmailNotification` / `SmsNotification`-এর মতো হায়ারার্কি এবং `override ToString()` / `Equals()` প্রতিদিন ব্যবহার হয়। আবার `object` ও ভ্যালু টাইপের মধ্যে অজান্তে Boxing হলে হাই-ট্রাফিক সার্ভারে GC প্রেশার বেড়ে যায়!",
      en: "Real .NET systems rely on polymorphism (`Notification` -> `EmailNotification`, `SmsNotification`), clean `ToString`/`Equals`/`GetHashCode` overrides, and safe casting. Misunderstanding `new` vs `override` or accidental boxing creates subtle bugs and GC pressure.",
    },
    mentalModel: {
      heading: {
        bn: "বেস ক্লাস রিমোট, রানটাইম অবজেক্ট ও Boxing বক্স",
        en: "Base-Class Remote Control, Runtime Dispatch & the Boxing Wrapper",
      },
      paragraphs: [
        {
          bn: "C#-এ একটি ক্লাস সর্বোচ্চ **একটি** base class থেকে inherit (`:`) করতে পারে (single inheritance)। চাইল্ড ক্লাস কনস্ট্রাক্টরকে **`: base(...)`** দিয়ে প্যারেন্টের কনস্ট্রাক্টরকে আগে চালাতে হয়, যাতে প্যারেন্টের অংশ সঠিকভাবে তৈরি থাকে।",
          en: "In C#, a class can inherit (`:`) from at most **one** base class (single class inheritance). Derived constructors chain up via **`: base(...)`** so base state is initialized before child logic runs.",
        },
        {
          bn: "প্যারেন্ট মেথডে **`virtual`** লিখলে চাইল্ড ক্লাস **`override`** করে নতুন আচরণ দিতে পারে — রানটাইমে ভ্যারিয়েবলের টাইপ নয়, বরং **আসল অবজেক্টের টাইপ** দেখে সঠিক মেথড চলে! একে runtime **polymorphism** বলে। আর কোনো ক্লাস বা মেথডের ইনহেরিট্যান্স বন্ধ করতে **`sealed`** ব্যবহার করা হয়।",
          en: "Marking a base method **`virtual`** lets derived classes **`override`** it. At runtime, dispatch follows the **actual object's type** (polymorphism), not the variable's declared base type. **`sealed`** stops further inheritance or overriding.",
        },
        {
          bn: "C#-এর প্রতিটি টাইপ (এমনকি `int`-ও!) শেষ পর্যন্ত **`System.Object`** থেকে আসে, তাই সবার `ToString()`, `Equals()`, `GetHashCode()` থাকে। কিন্তু একটি `struct`/`int` ভ্যালু টাইপকে `object`-এ রাখলে CLR তাকে Heap-এ একটি নতুন বাক্সে ভরে — একেই **Boxing** বলে, যা অপ্রয়োজনীয় অ্যালোকেশন তৈরি করে।",
          en: "Every C# type—even `int`—derives conceptually from **`System.Object`**, inheriting `ToString()`, `Equals()`, and `GetHashCode()`. Assigning a value type like `int` to `object` allocates a wrapper on the Managed Heap (**boxing**), adding GC cost.",
        },
      ],
      analogy: {
        bn: "`Payment` হলো একটি সার্বজনীন রিমোট কন্ট্রোল যার `Process()` বাটন আছে (`virtual`)। তোমার হাতে `CardPayment` বা `MobileWallet` — যে আসল ডিভাইসই থাকুক (`override`), `Process()` চাপলেই সঠিক ডিভাইস নিজের মতো কাজ করবে! আর `is` প্যাটার্ন ম্যাচিং হলো চাবি ঢোকানোর আগে দেখে নেওয়া তালাটি কোন মডেলের।",
        en: "`Notification` is a universal remote with a `Send()` button (`virtual`). Whether the actual object is `EmailNotification` or `SmsNotification` (`override`), pressing `Send()` triggers the right behavior. Pattern matching with `is` checks the actual device model before you touch device-specific buttons.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: `Animal a = new Dog();` — যদি `Animal.Speak()` হয় `virtual` এবং `Dog.Speak()`-এ ভুল করে `override`-এর বদলে **`new`** লেখা থাকে, তাহলে `a.Speak()` কী প্রিন্ট করবে?",
        en: "Predict first: `Animal a = new Dog();` — if `Animal.Speak()` is `virtual`, but `Dog` writes `public new void Speak()` instead of `override`, what does `a.Speak()` call?",
      },
      answer: {
        bn: "এটি **`Animal.Speak()`** কল করবে, `Dog.Speak()` নয়! কারণ `new` মেথডটিকে প্যারেন্টের ভার্চুয়াল টেবিলে (vtable) বসাবে না — শুধু লুকিয়ে (hide) রাখবে। তাই বেস-টাইপ রেফারেন্স `a` দিয়ে কল করলে প্যারেন্টের পুরোনো মেথডই চলে!",
        en: "It calls **`Animal.Speak()`**, NOT `Dog.Speak()`! The `new` keyword merely *hides* the member instead of overriding its virtual dispatch slot, so base-typed variables still invoke the base implementation.",
      },
    },
    visualizerId: "csharp-oop-heap",
    visualizerIntro: {
      bn: "নিচের ভিজ্যুয়ালাইজারে দেখে নাও কীভাবে `class` অবজেক্ট Managed Heap-এ থাকে এবং ভ্যারিয়েবলটি শুধু তার রেফারেন্স ধরে রাখে — পলিমরফিজমের সময় CLR এই Heap অবজেক্টের header দেখে সঠিক `override` মেথড খুঁজে বের করে।",
      en: "Use the visualizer to reinforce how `class` objects live on the Managed Heap behind stack references — the CLR inspects that Heap object's type metadata to dispatch `override` methods at runtime.",
    },
    codeExample: {
      title: {
        bn: "`virtual`/`override`, `base`, `is` প্যাটার্ন ম্যাচিং ও `System.Object`",
        en: "`virtual`/`override`, `base`, `is` Pattern Matching & `System.Object`",
      },
      description: {
        bn: "একটি নোটিফিকেশন সিস্টেমে পলিমরফিজম, `sealed`, নিরাপদ কাস্টিং ও `ToString`/`Equals`/`GetHashCode` ওভাররাইডের পূর্ণ উদাহরণ।",
        en: "A runnable notification hierarchy showcasing constructor chaining with `base`, polymorphic dispatch, `sealed`, `is` pattern matching, and `System.Object` overrides.",
      },
      c: {
        code: `// This lesson focuses on C# inheritance, polymorphism, and System.Object.
#include <stdio.h>
int main(void) {
    printf("Open the C# tab for the full runnable .NET example.\\n");
    return 0;
}`,
        note: {
          bn: "এই লেসনটি C#-কেন্দ্রিক (`csharp-only` মোডে C ট্যাব লুকানো থাকে)।",
          en: "This lesson is C#-focused (hidden under `csharp-only` mode).",
        },
        runCmd: "gcc note.c -o note && ./note",
      },
      rust: {
        code: `// This lesson focuses on C# inheritance, polymorphism, and System.Object.
// Rust uses composition + traits instead of class inheritance.
fn main() {
    println!("Open the C# tab for the full runnable .NET example.");
}`,
        note: {
          bn: "এই লেসনটি C#-কেন্দ্রিক (`csharp-only` মোডে Rust ট্যাব লুকানো থাকে)।",
          en: "This lesson is C#-focused (hidden under `csharp-only` mode).",
        },
        runCmd: "rustc note.rs && ./note",
      },
      csharp: {
        code: `Notification[] queue =
[
    new EmailNotification("dev@example.com", "Build passed"),
    new SmsNotification("+8801700000000", "OTP: 4912")
];

foreach (var note in queue)
{
    Console.WriteLine(note.Send());
    if (note is SmsNotification sms)
    {
        Console.WriteLine($"  -> SMS carrier segments: {sms.SegmentCount}");
    }
}

var tag1 = new TrackingId("PKG-77");
var tag2 = new TrackingId("PKG-77");
Console.WriteLine($"ToString: {tag1} | ValueEqual: {tag1.Equals(tag2)} | SameHash: {tag1.GetHashCode() == tag2.GetHashCode()}");

// Output:
// [Email -> dev@example.com] Build passed
// [SMS -> +8801700000000] OTP: 4912
//   -> SMS carrier segments: 1
// ToString: TrackingId(PKG-77) | ValueEqual: True | SameHash: True

public class Notification(string recipient, string body)
{
    public string Recipient { get; } = recipient;
    public string Body { get; } = body;

    public virtual string Send() => $"[Generic -> {Recipient}] {Body}";
}

public class EmailNotification(string recipient, string body) : Notification(recipient, body)
{
    public override string Send() => $"[Email -> {Recipient}] {Body}";
}

public sealed class SmsNotification : Notification
{
    public int SegmentCount { get; }

    public SmsNotification(string phone, string body) : base(phone, body)
    {
        SegmentCount = Math.Max(1, (body.Length + 159) / 160);
    }

    public override string Send() => $"[SMS -> {Recipient}] {Body}";
}

public sealed class TrackingId(string code)
{
    public string Code { get; } = code;

    public override string ToString() => $"TrackingId({Code})";

    public override bool Equals(object? obj) =>
        obj is TrackingId other && string.Equals(Code, other.Code, StringComparison.Ordinal);

    public override int GetHashCode() =>
        StringComparer.Ordinal.GetHashCode(Code);
}`,
        note: {
          bn: "লক্ষ্য করো: `Equals` ওভাররাইড করলে অবশ্যই একই লজিক দিয়ে `GetHashCode` ওভাররাইড করতে হয় — নইলে `Dictionary` বা `HashSet`-এ অবজেক্টটি হারিয়ে যাবে!",
          en: "Whenever you override `Equals`, always override `GetHashCode` consistently so `Dictionary` and `HashSet` lookups stay accurate.",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "Single Inheritance + `: base(...)` চেইনিং", en: "Single inheritance + `: base(...)` chaining" },
        detail: {
          bn: "C#-এ ক্লাস কেবল একটি বেস ক্লাস ইনহেরিট করতে পারে; প্যারেন্ট কনস্ট্রাক্টর সবসময় চাইল্ড বডির আগে চলে।",
          en: "Classes inherit from one base class at most; base constructors always initialize before derived constructor bodies.",
        },
      },
      {
        title: { bn: "`override` বনাম `new` (হাইডিং ফাঁদ)", en: "`override` vs. `new` (method hiding)" },
        detail: {
          bn: "সত্যিকারের পলিমরফিজমের জন্য `virtual` + `override` ব্যবহার করো; `new` কেবল বেস-টাইপ রেফারেন্সে পুরোনো আচরণ রেখে দেয়।",
          en: "Use `virtual` + `override` for true polymorphic dispatch; `new` breaks dispatch through base references.",
        },
      },
      {
        title: { bn: "নিরাপদ কাস্টিং: `is` ও `as`", en: "Safe casting with `is` and `as`" },
        detail: {
          bn: "সরাসরি `(Dog)animal` না লিখে `if (animal is Dog dog)` লেখো যাতে `InvalidCastException` না হয়।",
          en: "Prefer `if (item is SubType sub)` over blind `(SubType)item` casts that throw `InvalidCastException`.",
        },
      },
      {
        title: { bn: "Boxing মানে অপ্রয়োজনীয় Heap অ্যালোকেশন", en: "Boxing allocates silently on the Heap" },
        detail: {
          bn: "`int`/`struct` কে `object`-এ রাখলে Heap কপি হয়; সবসময় জেনেরিক (`List<int>`) ব্যবহার করে Boxing এড়াও।",
          en: "Putting value types into `object` or `ArrayList` boxes them on the Heap; use generics like `List<int>` to avoid it.",
        },
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "cs-inh-q1",
        question: {
          bn: "`public sealed class TokenService` লিখলে কী হয়?",
          en: "What does the `sealed` modifier do on `public sealed class TokenService`?",
        },
        options: [
          { bn: "ক্লাসটির কোনো অবজেক্ট তৈরি করা যায় না", en: "Prevents creating instances with `new`" },
          { bn: "অন্য কোনো ক্লাস এটিকে inherit করতে পারে না (ও JIT devirtualization-এ সাহায্য করে)", en: "Prevents any other class from inheriting from it (and can enable JIT devirtualization)" },
          { bn: "ক্লাসটিকে `static` বানিয়ে দেয়", en: "Converts the class into a `static` class" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`sealed` ক্লাসের ইনহেরিট্যান্স বন্ধ করে দেয়; ফলে ডিজাইন নিরাপদ থাকে এবং .NET JIT অনেক ভার্চুয়াল কল অপ্টিমাইজ করতে পারে।",
          en: "`sealed` blocks subclassing, clarifies intent, and unlocks JIT devirtualization optimizations.",
        },
      },
      {
        id: "cs-inh-q2",
        question: {
          bn: "`object x = 42; int y = (int)x;` — প্রথম লাইনে CLR মেমোরিতে কী করে?",
          en: "In `object x = 42; int y = (int)x;`, what happens on the first line?",
        },
        options: [
          { bn: "কিছুই না — `int` সরাসরি Stack-এ থাকে", en: "Nothing special — `int` stays unboxed on the Stack" },
          { bn: "Boxing — `42` মানটিকে Managed Heap-এ একটি নতুন `object` বক্সে কপি করে", en: "Boxing — `42` is copied inside a newly allocated wrapper on the Managed Heap" },
          { bn: "`42` স্ট্রিং `\"42\"`-এ রূপান্তরিত হয়", en: "`42` is converted to the string `\"42\"`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "ভ্যালু টাইপকে `object` বা ইন্টারফেসে রাখলে Heap-এ Boxing ঘটে; আর `(int)x` দিয়ে ফিরে পাওয়ার নাম Unboxing।",
          en: "Converting a value type to `object` allocates a boxed copy on the Heap; casting back unboxes it.",
        },
      },
      {
        id: "cs-inh-q3",
        question: {
          bn: "যদি একটি ক্লাসে `Equals(object? obj)` ওভাররাইড করো, তবে কোন মেথডটি অবশ্যই ওভাররাইড করতে হবে?",
          en: "Whenever you override `Equals(object? obj)`, which companion method must you override too?",
        },
        options: [
          { bn: "`ToString()`", en: "`ToString()`" },
          { bn: "`GetHashCode()`", en: "`GetHashCode()`" },
          { bn: "`MemberwiseClone()`", en: "`MemberwiseClone()`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "দুটি অবজেক্ট `Equals` হলে তাদের `GetHashCode()` অবশ্যই সমান হতে হবে; না হলে `HashSet` ও `Dictionary` কাজ করবে না।",
          en: "Equal objects MUST produce identical hash codes, otherwise hash-based collections break silently.",
        },
      },
      {
        id: "cs-inh-q4",
        question: {
          bn: "একটি `Notification` ভ্যারিয়েবলে যদি আসলে `EmailNotification` থাকে, তবে নিরাপদে কনভার্ট করার সেরা উপায় কোনটি?",
          en: "Given `Notification n`, which syntax safely casts to `SmsNotification` without throwing on mismatch?",
        },
        options: [
          { bn: "`var sms = (SmsNotification)n;`", en: "`var sms = (SmsNotification)n;`" },
          { bn: "`if (n is SmsNotification sms) { ... }`", en: "`if (n is SmsNotification sms) { ... }`" },
          { bn: "`Convert.ToSms(n)`", en: "`Convert.ToSms(n)`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`is` প্যাটার্ন ম্যাচিং টাইপ চেক করে এবং মিললেই নতুন `sms` ভ্যারিয়েবলে বাইন্ড করে — কখনো `InvalidCastException` দেয় না।",
          en: "Pattern matching with `is` tests the runtime type and binds a non-null local safely without throwing.",
        },
      },
      {
        id: "cs-inh-q5",
        question: {
          bn: "C#-এ `class D : A, B` (দুটি বেস ক্লাস) লিখলে কী হবে?",
          en: "What happens if you write `class D : A, B` where both `A` and `B` are classes?",
        },
        options: [
          { bn: "দুটি ক্লাসেরই মেথড পাবে", en: "It inherits members from both classes" },
          { bn: "কম্পাইল এরর (`CS1721`) — C# একাধিক ক্লাস ইনহেরিট্যান্স সমর্থন করে না", en: "Compile error (`CS1721`) — C# allows only single class inheritance" },
          { bn: "শুধু `B`-এর মেথড পাবে", en: "It inherits only from `B`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "ডায়মন্ড প্রবলেম এড়াতে C# শুধু একটি বেস ক্লাস সাপোর্ট করে; একাধিক কন্ট্রাক্টের জন্য `interface` ব্যবহার করতে হয়।",
          en: "C# forbids multiple class inheritance to avoid diamond ambiguity; use multiple interfaces instead.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Inheritance in C#",
        author: "Microsoft Learn",
        section: { bn: "Single inheritance, base, virtual/override & sealed", en: "Single inheritance, base, virtual/override & sealed" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/object-oriented/inheritance",
      },
      {
        title: "Polymorphism in C#",
        author: "Microsoft Learn",
        section: { bn: "Virtual dispatch & hiding with new", en: "Virtual dispatch & hiding with new" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/object-oriented/polymorphism",
      },
      {
        title: "Boxing and Unboxing",
        author: "Microsoft Learn",
        section: { bn: "Value types wrapped as System.Object", en: "Value types wrapped as System.Object" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/types/boxing-and-unboxing",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "Inheritance ও Polymorphism-এর ৫টি জরুরি শব্দ",
          en: "5 Terms That Unlock Inheritance & Polymorphism",
        },
        intro: {
          bn: "হায়ারার্কি বা `override` কোড পড়ার আগে নিচের ৫টি টার্ম পরিষ্কার রাখো।",
          en: "Keep these five terms sharp before designing any class hierarchy in .NET.",
        },
        terms: [
          {
            term: "virtual / override",
            meaning: {
              bn: "প্যারেন্ট `virtual` বলে অনুমতি দেয়, চাইল্ড `override` করে রানটাইমে নতুন আচরণ দেয়।",
              en: "`virtual` opts a method into polymorphic replacement; `override` supplies the derived behavior.",
            },
          },
          {
            term: "base",
            meaning: {
              bn: "চাইল্ড ক্লাসের ভেতর থেকে প্যারেন্টের কনস্ট্রাক্টর বা মেথড কল করার কীওয়ার্ড।",
              en: "References the immediate parent class to chain constructors (`: base(...)`) or reuse base logic.",
            },
          },
          {
            term: "sealed",
            meaning: {
              bn: "ক্লাসটিকে আর কেউ inherit করতে পারবে না, বা মেথডটি আর কেউ override করতে পারবে না।",
              en: "Locks a class against further inheritance or an overridden method against further overrides.",
            },
          },
          {
            term: "Upcast vs Downcast",
            meaning: {
              bn: "`Dog -> Animal` (upcast) সবসময় নিরাপদ; `Animal -> Dog` (downcast) রানটাইমে ফেল করতে পারে।",
              en: "Upcasting (`Dog -> Animal`) is always safe; downcasting (`Animal -> Dog`) can throw if the runtime type differs.",
            },
          },
          {
            term: "Boxing",
            meaning: {
              bn: "Stack-এর ভ্যালু টাইপকে (`int`, `struct`) Heap-এ `object` হিসেবে র‍্যাপ করে রাখা।",
              en: "Wrapping a value type inside a newly allocated Heap object when treated as `object` or an interface.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "ভুল পদ্ধতি: `if/else` দিয়ে টাইপ চেক ও অন্ধ কাস্টিং",
          en: "Anti-Pattern: Type-String Switching & Blind Downcasts",
        },
        intro: {
          bn: "পলিমরফিজম না জানলে অনেকেই একটি `Kind` স্ট্রিং রেখে প্রতিবার `if/else` লেখে — নতুন টাইপ এলেই সব জায়গায় কোড ভাঙতে হয়!",
          en: "Without virtual dispatch, code fills up with brittle `if/else` chains and unsafe casts that fail at runtime.",
        },
        lang: "csharp",
        code: `public class Shape { public string Kind = ""; public double Size; }

double Area(Shape s)
{
    if (s.Kind == "circle") return Math.PI * s.Size * s.Size;
    if (s.Kind == "square") return s.Size * s.Size;
    return 0; // Silently wrong for "triangle"!
}

object boxed = 10;
string wrong = (string)boxed; // Crashes at runtime!`,
        output: `Unhandled exception. System.InvalidCastException: Unable to cast object of type 'System.Int32' to type 'System.String'.`,
        whyItFailed: [
          {
            bn: "নতুন `\"triangle\"` যোগ করলে `Area()` কোনো কম্পাইল এরর দেয় না, চুপচাপ `0` ফেরত দেয়!",
            en: "Adding a new shape kind silently returns `0` with no compiler warning.",
          },
          {
            bn: "সরাসরি `(string)boxed` কাস্টটি কম্পাইল হলেও রানটাইমে ক্র্যাশ করে।",
            en: "The blind cast compiles cleanly but crashes immediately with `InvalidCastException`.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: বেস ক্লাস ও `: base(...)` কনস্ট্রাক্টর চেইনিং",
            en: "Step 1: Define a Base Class & Chain With `: base(...)`",
          },
          explain: {
            bn: "কমন প্রপার্টিগুলো প্যারেন্টে রাখো এবং চাইল্ড কনস্ট্রাক্টর থেকে `: base(...)` কল করো।",
            en: "Share common state in a base class and guarantee initialization via `: base(...)`.",
          },
          lang: "csharp",
          code: `public class Employee
{
    public string Name { get; }
    public Employee(string name) => Name = name;

    public virtual decimal MonthlyPay() => 0m;
}

public class SalariedEmployee : Employee
{
    public decimal AnnualSalary { get; }

    public SalariedEmployee(string name, decimal annualSalary) : base(name)
    {
        AnnualSalary = annualSalary;
    }

    public override decimal MonthlyPay() => AnnualSalary / 12m;
}

var emp = new SalariedEmployee("Farhan", 120_000m);
Console.WriteLine($"{emp.Name}: {emp.MonthlyPay():N2}");`,
          output: `Farhan: 10,000.00`,
          breakdown: [
            {
              bn: "আগে `Employee(name)` চলে, তারপর `SalariedEmployee`-এর বডি চলে।",
              en: "Base constructor executes first, then the derived constructor body completes initialization.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: বেস রেফারেন্সে পলিমরফিক কল + `base.Method()` পুনর্ব্যবহার",
            en: "Step 2: Polymorphic Dispatch & Reusing `base.Method()`",
          },
          explain: {
            bn: "চাইল্ড ক্লাস চাইলে `base.MonthlyPay()` কল করে প্যারেন্টের হিসাবের সাথে বোনাস যোগ করতে পারে।",
            en: "Derived overrides can extend parent logic using `base.Method()` instead of duplicating formulas.",
          },
          lang: "csharp",
          code: `public sealed class Manager : SalariedEmployee
{
    public decimal Bonus { get; }

    public Manager(string name, decimal annualSalary, decimal bonus)
        : base(name, annualSalary) => Bonus = bonus;

    public override decimal MonthlyPay() => base.MonthlyPay() + Bonus;
}

Employee[] staff =
[
    new SalariedEmployee("Farhan", 120_000m),
    new Manager("Nadia", 180_000m, 2_500m)
];

foreach (var person in staff)
    Console.WriteLine($"{person.Name} -> {person.MonthlyPay():N2}");`,
          output: `Farhan -> 10,000.00
Nadia -> 17,500.00`,
          breakdown: [
            {
              bn: "লুপে `person`-এর টাইপ `Employee`, কিন্তু CLR রানটাইমে `Farhan`-এর জন্য `SalariedEmployee` আর `Nadia`-র জন্য `Manager`-এর মেথড চালায়!",
              en: "Even though the loop variable is typed `Employee`, CLR dispatches each call to the concrete runtime type.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: নিরাপদ Downcasting (`is` ও `as`)",
            en: "Step 3: Safe Downcasting With `is` and `as`",
          },
          explain: {
            bn: "যখন নির্দিষ্ট সাবক্লাসের প্রপার্টি দরকার হয়, তখন `is` প্যাটার্ন ম্যাচিং বা `as` + null-check ব্যবহার করো।",
            en: "Prefer `is` pattern matching (or `as` with a null check) whenever inspecting a narrower subtype.",
          },
          lang: "csharp",
          code: `Employee who = new Manager("Nadia", 180_000m, 2_500m);

if (who is Manager mgr)
    Console.WriteLine($"Bonus via 'is': {mgr.Bonus:N2}");

Manager? maybeMgr = who as Manager;
Console.WriteLine($"Same via 'as': {maybeMgr?.Name ?? "none"}");

SalariedEmployee? nope = new Employee("Intern") as SalariedEmployee;
Console.WriteLine($"Failed 'as' is null: {nope is null}");`,
          output: `Bonus via 'is': 2,500.00
Same via 'as': Nadia
Failed 'as' is null: True`,
          breakdown: [
            {
              bn: "`as` ফেল করলে ক্র্যাশ না করে `null` দেয়; আর `is Type varName` আরও পরিষ্কার ও নিরাপদ।",
              en: "`as` yields `null` on mismatch instead of throwing; `is` combines type check and safe local binding in one expression.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: `System.Object` ও Boxing সতর্কতা",
            en: "Step 4: `System.Object` Equality & Spotting Hidden Boxing",
          },
          explain: {
            bn: "`class`-এর ডিফল্ট `Equals` রেফারেন্স অ্যাড্রেস চেক করে, ভ্যালু নয়! আর `object` লিস্টে `int` রাখলে প্রতিবার Boxing হয়।",
            en: "Classes default to reference equality (`Equals`), and putting value types into `object` triggers Heap boxing.",
          },
          lang: "csharp",
          code: `// Boxing example (avoid in hot paths!)
object boxedInt = 42;            // Allocates Heap box holding 42
int unboxedInt = (int)boxedInt;  // Copies 42 back to Stack

// Preferred zero-boxing generic version:
List<int> fastNumbers = [10, 20, 42];
Console.WriteLine($"Unboxed: {unboxedInt}, Generic count: {fastNumbers.Count}");`,
          output: `Unboxed: 42, Generic count: 3`,
          breakdown: [
            {
              bn: "`List<int>` সরাসরি `int[]` অ্যারে রাখে — কোনো Boxing হয় না, ফলে CPU ও GC দুটোই অনেক দ্রুত চলে।",
              en: "`List<int>` stores raw `int`s contiguously without allocating per-element wrapper objects.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "`override` বনাম `new` বনাম `sealed` এক নজরে",
          en: "At a Glance: `override` vs `new` vs `sealed`",
        },
        items: [
          {
            symbol: "virtual",
            context: { bn: "প্যারেন্ট ক্লাসের মেথডে", en: "On base class members" },
            meaning: {
              bn: "সাবক্লাসকে এই মেথড পরিবর্তন করার অনুমতি দেয়।",
              en: "Explicitly allows derived classes to replace the implementation.",
            },
          },
          {
            symbol: "override",
            context: { bn: "সাবক্লাসের মেথডে", en: "On derived class members" },
            meaning: {
              bn: "প্যারেন্টের `virtual` স্লট প্রতিস্থাপন করে — আসল পলিমরফিজম চালু থাকে।",
              en: "Replaces the virtual dispatch slot so base-typed references call the derived version.",
            },
          },
          {
            symbol: "new (modifier)",
            context: { bn: "সাবক্লাসে মেথড হাইডিং", en: "Member hiding (usually unintended)" },
            meaning: {
              bn: "বেস মেথডকে প্রতিস্থাপন করে না — শুধু একই নামের নতুন মেথড লুকিয়ে রাখে। সতর্ক থাকো!",
              en: "Hides rather than overrides; base-typed variables still execute the parent implementation.",
            },
          },
          {
            symbol: "sealed",
            context: { bn: "ক্লাস বা override মেথডে", en: "On classes or overrides" },
            meaning: {
              bn: "আর কোনো ইনহেরিট্যান্স বা ওভাররাইড হতে দেয় না।",
              en: "Ends the inheritance/override chain and helps the JIT optimize calls.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "public override string ToString()",
          type: "System.Object override",
          value: "Human-readable text",
          explanation: {
            bn: "`Console.WriteLine(obj)` ও ডিবাগার প্রদর্শনের জন্য পরিষ্কার টেক্সট ফিরিয়ে দেয়।",
            en: "Called automatically by `Console.WriteLine(obj)`, string interpolation, and debugger tooltips.",
          },
        },
        {
          expr: "if (item is Dog { Age: > 2 } d)",
          type: "Property Pattern Match",
          value: "bool (safe bind)",
          explanation: {
            bn: "একই লাইনে টাইপ চেক, প্রপার্টি কন্ডিশন ও নিরাপদ ভ্যারিয়েবল বাইন্ডিং!",
            en: "Checks runtime type, inspects `Age > 2`, and binds `d` in a single readable expression.",
          },
        },
        {
          expr: "object o = 99;",
          type: "Boxing Conversion",
          value: "Heap allocation",
          explanation: {
            bn: "`int` (4 bytes stack) কে একটি Heap অবজেক্টে মোড়ায় (object header + method table ptr + value = 24 bytes on 64-bit CLR)।",
            en: "Copies the 4-byte `int` into a Heap wrapper (24 bytes on 64-bit CLR including header & type pointer).",
          },
        },
        {
          expr: "ReferenceEquals(a, b)",
          type: "object static method",
          value: "bool",
          explanation: {
            bn: "ওভাররাইড করা `Equals` উপেক্ষা করে সরাসরি চেক করে দুটো ভ্যারিয়েবল একই Heap ঠিকানায় নির্দেশ করছে কি না।",
            en: "Bypasses overridden `Equals` to test whether two references point to the exact same Heap address.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "ইনহেরিট্যান্স ও কাস্টিংয়ের ৩টি মারাত্মক ফাঁদ",
        en: "3 Inheritance & Casting Traps to Watch Out For",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: নন-ভার্চুয়াল মেথডকে `override` করার চেষ্টা (`CS0506`)",
            en: "Trap 1: Trying to `override` a Non-Virtual Method (`CS0506`)",
          },
          severity: "compile-error",
          lang: "csharp",
          incorrectCode: `public class Logger
{
    public void Write(string msg) => Console.WriteLine(msg); // Missing 'virtual'!
}

public class FileLogger : Logger
{
    public override void Write(string msg) => Console.WriteLine($"FILE: {msg}");
}`,
          errorOutput: `error CS0506: 'FileLogger.Write(string)': cannot override inherited member 'Logger.Write(string)' because it is not marked virtual, abstract, or override`,
          correctCode: `public class Logger
{
    public virtual void Write(string msg) => Console.WriteLine(msg);
}

public class FileLogger : Logger
{
    public override void Write(string msg) => Console.WriteLine($"FILE: {msg}");
}`,
          explanation: {
            bn: "Java-র মতো C#-এ সব মেথড ডিফল্টে `virtual` নয়। ওভাররাইড অনুমতি দিতে বেস ক্লাসে স্পষ্ট করে `virtual` বা `abstract` লিখতে হবে।",
            en: "Unlike Java, C# methods are non-virtual by default. Opt in explicitly with `virtual` or `abstract` on the base member.",
          },
        },
        {
          title: {
            bn: "Trap 2: `sealed` ক্লাস inherit করার চেষ্টা (`CS0509`)",
            en: "Trap 2: Inheriting From a `sealed` Class (`CS0509`)",
          },
          severity: "compile-error",
          lang: "csharp",
          incorrectCode: `public class MyString : string // string is sealed in .NET!
{
}`,
          errorOutput: `error CS0509: 'MyString': cannot derive from sealed type 'string'`,
          correctCode: `// Use composition or extension methods instead of inheriting sealed types!
public static class StringExtensions
{
    public static string Shout(this string text) => text.ToUpperInvariant() + "!";
}`,
          explanation: {
            bn: "`string`-এর মতো অনেক বিল্ট-ইন ও সিকিউরিটি-সেন্সিটিভ ক্লাস `sealed` থাকে। সেগুলো ইনহেরিট না করে composition বা extension method ব্যবহার করো।",
            en: "Extend sealed types via composition or extension methods rather than inheritance.",
          },
        },
        {
          title: {
            bn: "Trap 3: Unboxing-এ ভুল ভ্যালু টাইপ (`InvalidCastException`)",
            en: "Trap 3: Unboxing to the Wrong Exact Value Type (`InvalidCastException`)",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `object boxed = 42;       // Boxed as System.Int32
double d = (double)boxed; // Fails! Even though int widens to double normally!`,
          errorOutput: `Unhandled exception. System.InvalidCastException: Unable to cast object of type 'System.Int32' to type 'System.Double'.`,
          correctCode: `object boxed = 42;
double d = (int)boxed; // Unbox to exact original type (int), then widen to double!`,
          explanation: {
            bn: "Unbox করার সময় ঠিক যে আসল টাইপে box করা হয়েছিল (`int`), ঠিক সেই টাইপেই আগে আনবক্স করতে হবে — তারপর `double`-এ রূপান্তর করো।",
            en: "Unboxing requires matching the *exact* boxed type first (`(int)boxed`), then applying numeric widening.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "Composition over Inheritance & `Equals`/`GetHashCode` Contract",
          en: "Composition Over Inheritance & the `Equals`/`GetHashCode` Contract",
        },
        intro: {
          bn: "বড় আর্কিটেকচারে গভীর ইনহেরিট্যান্স ট্রি (5+ লেভেল) দ্রুত ভঙ্গুর হয়ে পড়ে — কখন `is-a` আর কখন `has-a` বেছে নেবে জানো।",
          en: "Deep inheritance trees become brittle fast. Senior .NET engineers reserve inheritance for strict `is-a` relationships and default to composition.",
        },
        blocks: [
          {
            title: {
              bn: "১. `is-a` vs `has-a` টেস্ট",
              en: "1. The `is-a` vs. `has-a` Test",
            },
            body: {
              bn: "`OrderController` কি আসলেই একটি `EmailSender`? না! এর একটি `EmailSender` আছে (`has-a`)। তাই ইনহেরিট না করে প্রপার্টি বা কনস্ট্রাক্টরের মাধ্যমে ইনজেক্ট করো (Composition)।",
              en: "Never inherit just to reuse helper code. If `A` *uses* `B`, inject `B` as a field or parameter instead of writing `class A : B`.",
            },
          },
          {
            title: {
              bn: "২. `HashCode.Combine` (.NET Core+)",
              en: "2. Multi-Field Hashing With `HashCode.Combine`",
            },
            body: {
              bn: "একাধিক ফিল্ড নিয়ে `GetHashCode()` ওভাররাইড করার সময় হাতে XOR না লিখে বিল্ট-ইন `HashCode.Combine(A, B)` ব্যবহার করো।",
              en: "Use `HashCode.Combine` instead of ad-hoc XOR arithmetic for well-distributed, collision-resistant hashes.",
            },
            lang: "csharp",
            code: `public override int GetHashCode() => HashCode.Combine(CountryCode, PostalCode);`,
          },
        ],
        checklist: [
          {
            bn: "অধিকাংশ ক্লাসে `sealed` দাও যদি না সেটি বেস ক্লাস হিসেবে ডিজাইন করে থাকো।",
            en: "Mark concrete classes `sealed` unless they are intentionally designed for inheritance.",
          },
          {
            bn: "`Equals()` ওভাররাইড করলে সবসময় `GetHashCode()`-ও ওভাররাইড করো।",
            en: "Always pair `Equals` overrides with a matching `GetHashCode` implementation.",
          },
          {
            bn: "হট লুপে `object`-এর বদলে জেনেরিক টাইপ `<T>` ব্যবহার করে Boxing এড়াও।",
            en: "Avoid boxing in hot paths by preferring generic APIs (`List<T>`, `Func<T>`).",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: `ShippingRate` পলিমরফিক হিসাব",
          en: "Mini Challenge: Polymorphic `ShippingRate` Calculator",
        },
        prompt: {
          bn: "একটি `Parcel` বেস ক্লাস লেখো যাতে `WeightKg` ও `virtual decimal ShippingFee()` (প্রতি কেজি 50 টাকা) থাকে। এর থেকে `ExpressParcel` (`sealed`) তৈরি করো যা `base.ShippingFee()`-এর সাথে 120 টাকা এক্সপ্রেস চার্জ যোগ করবে। দুটিকে একটি `Parcel[]` অ্যারেতে রেখে মোট খরচ প্রিন্ট করো।",
          en: "Write a base `Parcel` class with `WeightKg` and `virtual decimal ShippingFee()` (`WeightKg * 50m`). Derive a `sealed class ExpressParcel` that adds `120m` to `base.ShippingFee()`. Put both in a `Parcel[]` and sum their total fee.",
        },
        hint: {
          bn: "চাইল্ড কনস্ট্রাক্টরে `: base(weightKg)` ও মেথডে `override` ব্যবহার করে `base.ShippingFee() + 120m` ফেরত দাও।",
          en: "Chain `: base(weightKg)` in the constructor and return `base.ShippingFee() + 120m` from the overridden method.",
        },
        lang: "csharp",
        sampleSolution: `Parcel[] batch = [new Parcel(2.0m), new ExpressParcel(2.0m)];
decimal total = 0m;
foreach (var p in batch)
{
    Console.WriteLine($"{p.GetType().Name}: {p.ShippingFee():N2}");
    total += p.ShippingFee();
}
Console.WriteLine($"Total: {total:N2}");

public class Parcel(decimal weightKg)
{
    public decimal WeightKg { get; } = weightKg > 0
        ? weightKg
        : throw new ArgumentOutOfRangeException(nameof(weightKg));

    public virtual decimal ShippingFee() => WeightKg * 50m;
}

public sealed class ExpressParcel(decimal weightKg) : Parcel(weightKg)
{
    public override decimal ShippingFee() => base.ShippingFee() + 120m;
}`,
      },
      nextBridge: {
        text: {
          bn: "পলিমরফিজম বুঝে গেছ! **কিন্তু কখন `abstract class` আর কখন `interface` বেছে নেবে, আর `class`-এর বদলে `struct` বা `[Flags] enum` কখন ব্যবহার করবে?** চলো দেখি পরের লেসনে!",
          en: "Polymorphism unlocked! **Next: when should you choose `abstract class` vs. `interface`, `[Flags] enum`, or value-type `struct`?** Let's compare them side by side.",
        },
        nextSlug: "csharp-abstraction-interfaces-enums-structs",
        nextTitle: { bn: "Abstract, Interface, Enum & Struct", en: "Abstract, Interface, Enum & Struct" },
      },
    },
  },

  // =========================================================================
  // LESSON 8: Abstraction, Interfaces, Enums & Structs
  // =========================================================================
  {
    slug: "csharp-abstraction-interfaces-enums-structs",
    stageId: 1,
    order: 8,
    csharpCurriculumTier: 1,
    codeMode: "csharp-only",
    title: {
      bn: "Abstract Class, Interface, `[Flags]` Enum ও `struct` বনাম `class`",
      en: "Abstract Classes, Interfaces, `[Flags]` Enums & `struct` vs `class`",
    },
    shortTitle: {
      bn: "Interfaces, Enums & Structs",
      en: "Interfaces, Enums & Structs",
    },
    summary: {
      bn: "`abstract class` ও `interface`-এর প্রকৃত পার্থক্য (implicit ও explicit implementation), `[Flags]` বিটওয়াইজ `enum`, এবং value-type `struct` বনাম reference-type `class` মেমোরি সেম্যান্টিক্স।",
      en: "Decide cleanly between `abstract class` and `interface` (including explicit implementation), model bitmasks with `[Flags]` enums, and master `struct` vs. `class` value/reference semantics.",
    },
    readMinutes: 15,
    difficulty: "Beginner",
    prerequisites: ["csharp-inheritance-polymorphism"],
    whyItMatters: {
      bn: "প্রতিটি ASP.NET Core অ্যাপ Dependency Injection-এ `interface` দিয়ে লুজ কাপলিং তৈরি করে, পারমিশন/অপশনের জন্য `[Flags] enum` ব্যবহার করে, এবং `DateTime`, `TimeSpan`, `Guid`, `Point`-এর মতো ছোট মানের জন্য `struct` বেছে নেয়। এই চারটি টুল ছাড়া প্রফেশনাল .NET আর্কিটেকচার ডিজাইন করা যায় না।",
      en: "Every clean .NET architecture separates contracts (`interface`) from shared templates (`abstract class`), models combinable options with `[Flags]` enums, and picks `struct` for tiny immutable values like `DateTime` or `Money` coordinates.",
    },
    mentalModel: {
      heading: {
        bn: "`abstract class` = অর্ধেক তৈরি গাড়ির চ্যাসিস, `interface` = ইউএসবি পোর্ট চুক্তি, `struct` = নগদ নোট (কপি হয়)",
        en: "`abstract class` = Half-Built Chassis, `interface` = Plug Standard, `struct` = Cash Copy",
      },
      paragraphs: [
        {
          bn: "**`abstract class`** সরাসরি `new` করা যায় না — এটি শেয়ার্ড স্টেট (ফিল্ড/কনস্ট্রাক্টর) ও কমন লজিক রাখে, কিন্তু কিছু `abstract` মেথড চাইল্ড ক্লাসকে লিখতে বাধ্য করে। অপরদিকে **`interface`** হলো একটি বিশুদ্ধ **ক্ষমতার চুক্তি (capability contract)**: একটি ক্লাস কেবল একটি বেস ক্লাস ইনহেরিট করতে পারলেও **একাধিক ইন্টারফেস** ইমপ্লিমেন্ট করতে পারে!",
          en: "An **`abstract class`** cannot be instantiated directly—it shares state, constructors, and helper logic while forcing subclasses to fill in `abstract` gaps. An **`interface`** defines a pure **capability contract** (`IPayable`, `IDisposable`): a type can inherit only one base class, yet implement **many** interfaces.",
        },
        {
          bn: "একই ক্লাসে দুটি ইন্টারফেসের মেথডের নাম যদি একই হয়ে যায় (যেমন `IPrinter.Start()` ও `IScanner.Start()`), তখন **explicit interface implementation** ব্যবহার করে আলাদাভাবে দুটি আচরণ লেখা যায় — তখন ওই মেথড কেবল সংশ্লিষ্ট ইন্টারফেস রেফারেন্স দিয়েই কল হয়।",
          en: "When two interfaces collide on a member name (or you want to hide a specialized member from the public class surface), **explicit interface implementation** (`void IPrinter.Start()`) disambiguates them and restricts access to the interface view.",
        },
        {
          bn: "**`enum`** হলো নামকৃত কনস্ট্যান্টের নিরাপদ সেট (ম্যাজিক নাম্বারের বদলে)। `[Flags]` ও powers-of-two (`1, 2, 4, 8`) দিয়ে একাধিক অনুমতি এক ভ্যারিয়েবলে কম্বাইন করা যায়। আর **`struct`** হলো **value type**: অ্যাসাইন করলে পুরো মান **কপি** হয় (Stack বা inline অ্যারের ভেতরে), যেখানে **`class`** হলো **reference type** (Heap-এ ঠিকানা শেয়ার হয়)।",
          en: "**`enum`** replaces magic numbers with named constants; adding `[Flags]` with bit powers (`1, 2, 4, 8`) lets one variable hold combined bit flags. **`struct`** is a **value type** copied inline by value, unlike Heap-allocated reference-type **`class`** instances.",
        },
      ],
      analogy: {
        bn: "ড্রাইভিং লাইসেন্সের মতো `interface` শুধু নিশ্চিত করে 'তুমি গাড়ি চালাতে জানো' (`Drive()`) — তুমি মানুষ না রোবট তা দেখে না! `[Flags] enum` হলো একটি চেকলিস্ট সুইচবোর্ড যেখানে একাধিক সুইচ একসাথে ON থাকতে পারে। আর `struct` হলো ফটোকপি করা কাগজ: বন্ধুকে দিলে তার কপিতে দাগ দিলে তোমার মূল কাগজ অক্ষত থাকে!",
        en: "An `interface` is like a power plug standard: any appliance that fits the socket works. A `[Flags]` enum is a row of light switches packed into one integer. A `struct` is a photocopy—scribbling on your friend's copy never alters your original page.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: `struct Point { public int X; public int Y; }` — যদি লেখো `var p1 = new Point { X = 10, Y = 5 }; var p2 = p1; p2.X = 99;` তাহলে `p1.X` কত হবে?",
        en: "Predict first: `struct Point { public int X; public int Y; }` — after `var p1 = new Point { X = 10, Y = 5 }; var p2 = p1; p2.X = 99;`, what is `p1.X`?",
      },
      answer: {
        bn: "`p1.X` থাকবে **`10`**! কারণ `Point` একটি `struct` (value type)। `var p2 = p1;` পুরো `{ X = 10, Y = 5 }` মানের একটি **স্বাধীন কপি** তৈরি করেছে — তাই `p2.X = 99` করার পরও `p1` বদলায়নি।",
        en: "`p1.X` stays **`10`**! Because `Point` is a `struct` (value type), `var p2 = p1;` makes an independent value copy—mutating `p2` leaves `p1` completely untouched.",
      },
    },
    visualizerId: "architecture-layers",
    visualizerIntro: {
      bn: "নিচের আর্কিটেকচার ডায়াগ্রামে দেখো কীভাবে **Clean / Layered Architecture**-এ বিজনেস লজিক কংক্রিট ডাটাবেসের বদলে `interface` (abstraction)-এর ওপর নির্ভর করে — টগল করে Coupled vs Clean আর্কিটেকচার তুলনা করো!",
      en: "Toggle between Coupled and Clean Architecture below to see why `interface` abstractions sit at the heart of maintainable .NET systems, keeping business rules independent of database details.",
    },
    codeExample: {
      title: {
        bn: "`abstract class`, `interface` (implicit + explicit), `[Flags] enum` ও `readonly struct`",
        en: "`abstract class`, `interface` (Implicit + Explicit), `[Flags] enum` & `readonly struct`",
      },
      description: {
        bn: "একটি কমপ্যাক্ট রানএবল C# প্রোগ্রামে চারটি কনসেপ্টের বাস্তব ব্যবহার।",
        en: "A runnable C# program combining an abstract base, implicit and explicit interface implementations, a `[Flags]` permission enum, and an immutable `readonly struct`.",
      },
      c: {
        code: `// This lesson focuses on C# interfaces, abstract classes, [Flags] enums, and structs.
#include <stdio.h>
int main(void) {
    printf("Open the C# tab for the full runnable .NET example.\\n");
    return 0;
}`,
        note: {
          bn: "এই লেসনটি C#-কেন্দ্রিক (`csharp-only` মোডে C ট্যাব লুকানো থাকে)।",
          en: "This lesson is C#-focused (hidden under `csharp-only` mode).",
        },
        runCmd: "gcc note.c -o note && ./note",
      },
      rust: {
        code: `// This lesson focuses on C# interfaces, abstract classes, [Flags] enums, and structs.
// Rust uses traits and tagged enums for similar abstractions.
fn main() {
    println!("Open the C# tab for the full runnable .NET example.");
}`,
        note: {
          bn: "এই লেসনটি C#-কেন্দ্রিক (`csharp-only` মোডে Rust ট্যাব লুকানো থাকে)।",
          en: "This lesson is C#-focused (hidden under `csharp-only` mode).",
        },
        runCmd: "rustc note.rs && ./note",
      },
      csharp: {
        code: `var job = new PdfReport("Q4-Sales");
job.Run();
Console.WriteLine($"Export: {((IExportable)job).Format()}");

Permissions role = Permissions.Read | Permissions.Export;
Console.WriteLine($"Role flags: {role} | CanExport: {role.HasFlag(Permissions.Export)}");

var start = new GridPoint(2, 3);
var moved = start.Translate(5, -1);
Console.WriteLine($"Start: {start} | Moved: {moved}");

// Output:
// Running report: Q4-Sales
// Export: PDF binary stream
// Role flags: Read, Export | CanExport: True
// Start: (2, 3) | Moved: (7, 2)

[Flags]
public enum Permissions
{
    None   = 0,
    Read   = 1 << 0, // 1
    Write  = 1 << 1, // 2
    Export = 1 << 2, // 4
    Admin  = 1 << 3  // 8
}

public interface IExportable
{
    string Format();
}

public abstract class ReportJob(string title)
{
    public string Title { get; } = title;
    public abstract string RenderBody();

    public void Run() => Console.WriteLine(RenderBody());
}

public sealed class PdfReport(string title) : ReportJob(title), IExportable
{
    public override string RenderBody() => $"Running report: {Title}";

    // Explicit interface implementation: only callable via IExportable reference
    string IExportable.Format() => "PDF binary stream";
}

public readonly struct GridPoint(int x, int y)
{
    public int X { get; } = x;
    public int Y { get; } = y;

    public GridPoint Translate(int dx, int dy) => new(X + dx, Y + dy);
    public override string ToString() => $"({X}, {Y})";
}`,
        note: {
          bn: "খেয়াল করো: `GridPoint` একটি `readonly struct` — ছোট, অপরিবর্তনীয় ও কপি-ভিত্তিক! তাই `Translate()` মূল `start` না বদলে নতুন `GridPoint` ফেরত দেয়।",
          en: "`GridPoint` is a `readonly struct`: tiny, immutable, and free of Heap allocation or defensive copying bugs.",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "`abstract class` = shared identity; `interface` = shared capability", en: "`abstract class` = shared identity; `interface` = shared capability" },
        detail: {
          bn: "কমন স্টেট/কনস্ট্রাক্টর লাগলে `abstract class`; লুজ কাপলিং ও একাধিক কন্ট্রাক্টের জন্য `interface` বেছে নাও।",
          en: "Pick `abstract class` for shared state and template logic; pick `interface` for pluggable contracts and multiple capabilities.",
        },
      },
      {
        title: { bn: "Explicit implementation নাম সংঘর্ষ মেটায়", en: "Explicit implementation resolves name clashes" },
        detail: {
          bn: "`string IExportable.Format()` লিখলে কেবল `IExportable` টাইপের ভ্যারিয়েবল দিয়েই মেথডটি দৃশ্যমান হয়।",
          en: "Implementing an interface member explicitly hides it from the class surface and disambiguates identical member names.",
        },
      },
      {
        title: { bn: "`[Flags] enum`-এ অবশ্যই powers of two (`1, 2, 4, 8`)", en: "`[Flags]` enums require powers of two (`1, 2, 4, 8`)" },
        detail: {
          bn: "ধারাবাহিক `1, 2, 3` দিলে বিট ওভারল্যাপ হয়ে `HasFlag` ভুল উত্তর দেবে!",
          en: "Sequential values like `1, 2, 3` overlap bits (`1 | 2 == 3`) and break flag checks.",
        },
      },
      {
        title: { bn: "`struct` রাখো ছোট ও `readonly` (<= 16 bytes rule of thumb)", en: "Keep `struct`s small and `readonly` (<= 16 bytes rule)" },
        detail: {
          bn: "বড় `struct` বারবার কপি করা ব্যয়বহুল; সাধারণ ডোমেইন অবজেক্টের জন্য সবসময় `class` দিয়ে শুরু করো।",
          en: "Mutable or oversized structs hurt readability and copy performance; default to `class` unless value semantics clearly fit.",
        },
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "cs-abs-q1",
        question: {
          bn: "একটি `class` কয়টি `abstract class` ও কয়টি `interface` একই সাথে ব্যবহার করতে পারে?",
          en: "How many `abstract class`es and `interface`s can a single C# class inherit/implement?",
        },
        options: [
          { bn: "একাধিক `abstract class`, কিন্তু মাত্র ১টি `interface`", en: "Multiple `abstract class`es, only 1 `interface`" },
          { bn: "সর্বোচ্চ ১টি `abstract class`, কিন্তু অসংখ্য `interface`", en: "At most 1 `abstract class`, and any number of `interface`s" },
          { bn: "সর্বোচ্চ ১টি `abstract class` ও ১টি `interface`", en: "At most 1 of each" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "C#-এ single class inheritance কিন্তু multiple interface implementation সমর্থিত।",
          en: "C# supports inheriting from one class (abstract or concrete) alongside implementing multiple interfaces.",
        },
      },
      {
        id: "cs-abs-q2",
        question: {
          bn: "`[Flags] enum Access { Read = 1, Write = 2, Delete = 3 }` — এখানে বাগ কী?",
          en: "What is the bug in `[Flags] enum Access { Read = 1, Write = 2, Delete = 3 }`?",
        },
        options: [
          { bn: "`enum`-এ কখনো `int` মান দেওয়া যায় না", en: "Enums cannot assign integer values" },
          { bn: "`Delete = 3` মানেই `Read | Write` (`1 | 2`), তাই বিট ওভারল্যাপ হয় — `Delete = 4` হতে হবে!", en: "`Delete = 3` collides with `Read | Write` (`1 | 2`) — it must be `4` (a power of two)" },
          { bn: "`Read` অবশ্যই `0` হতে হবে", en: "`Read` must always equal `0`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "প্রতিটি flag-এর নিজস্ব আলাদা বিট থাকতে হবে (`1, 2, 4, 8, ...` বা `1 << 0`, `1 << 1`, `1 << 2`)।",
          en: "Each flag needs a unique bit position (`1, 2, 4, 8, ...`), reserving `0` for `None`.",
        },
      },
      {
        id: "cs-abs-q3",
        question: {
          bn: "একটি `class` যখন `void IFoo.Ping()` (explicit interface implementation) লেখে, তখন নিচের কোন কলটি কম্পাইল হবে?",
          en: "When `class Service : IFoo` defines `void IFoo.Ping()` explicitly, which call compiles?",
        },
        options: [
          { bn: "`var s = new Service(); s.Ping();`", en: "`var s = new Service(); s.Ping();`" },
          { bn: "`IFoo f = new Service(); f.Ping();`", en: "`IFoo f = new Service(); f.Ping();`" },
          { bn: "`Service.Ping();`", en: "`Service.Ping();`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Explicit implementation কেবল ইন্টারফেস রেফারেন্সের মাধ্যমে কল করা যায় — সরাসরি `Service` ভ্যারিয়েবলে সেটি লুকানো থাকে।",
          en: "Explicitly implemented members are reachable only when the variable is typed as that interface.",
        },
      },
      {
        id: "cs-abs-q4",
        question: {
          bn: "কোন ক্ষেত্রে `readonly struct` বেছে নেওয়া সবচেয়ে যুক্তিযুক্ত?",
          en: "When is a `readonly struct` the best design choice?",
        },
        options: [
          { bn: "বড় ডোমেইন অবজেক্ট যেমন `CustomerOrder` যার ৫০টি ফিল্ড ও লিস্ট আছে", en: "Large domain entities like `CustomerOrder` with 50 fields and child lists" },
          { bn: "ছোট, অপরিবর্তনীয় গাণিতিক/ডোমেইন মান যেমন `Point2D(int X, int Y)` বা `Money`", en: "Small, immutable values with natural value equality like `Point2D` or `GeoCoord`" },
          { bn: "ডাটাবেস কানেকশন ম্যানেজ করতে", en: "Stateful objects managing open database connections" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "ছোট (সাধারণত <= ১৬ বাইট) এবং অপরিবর্তনীয় ভ্যালু টাইপের জন্য `readonly struct` দ্রুত ও নিরাপদ।",
          en: "Tiny immutable values fit `readonly struct` cleanly with zero heap allocation and no aliasing bugs.",
        },
      },
      {
        id: "cs-abs-q5",
        question: {
          bn: "`new ILogger()` বা `new ReportBase()` (যেখানে `ReportBase` হলো `abstract class`) লিখলে কী হবে?",
          en: "What happens if you try `new ILogger()` or `new ReportBase()` (where `ReportBase` is `abstract`)?",
        },
        options: [
          { bn: "একটি খালি ডিফল্ট অবজেক্ট তৈরি হয়", en: "Creates an empty default object" },
          { bn: "কম্পাইল এরর (`CS0144`) — `abstract class` বা `interface` সরাসরি `new` করা যায় না", en: "Compile error (`CS0144`) — neither can be instantiated directly" },
          { bn: "রানটাইমে `null` দেয়", en: "Returns `null` at runtime" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`abstract class` ও `interface` শুধু কন্ট্রাক্ট/টেমপ্লেট — অবজেক্ট তৈরি করতে কংক্রিট ইমপ্লিমেন্টেশন ক্লাস লাগবে।",
          en: "You must instantiate a concrete class that inherits the abstract class or implements the interface.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Interfaces — define behavior for multiple types",
        author: "Microsoft Learn",
        section: { bn: "Implicit & explicit interface implementation", en: "Implicit & explicit interface implementation" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/interfaces",
      },
      {
        title: "Enumeration types & [Flags]",
        author: "Microsoft Learn",
        section: { bn: "Bit flags & HasFlag usage", en: "Bit flags & HasFlag usage" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/enum",
      },
      {
        title: "Choosing Between Class and Struct",
        author: "Microsoft Learn",
        section: { bn: "Value vs reference semantics design guidelines", en: "Value vs reference semantics design guidelines" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/standard/design-guidelines/choosing-between-class-and-struct",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "Abstraction ও Value Semantics-এর ৫টি মূল শব্দ",
          en: "5 Terms That Unlock Abstraction, Flags & Structs",
        },
        intro: {
          bn: "যেকোনো বড় .NET লাইব্রেরির API ডিজাইন বুঝতে এই ৫টি ধারণা কাজে লাগবে।",
          en: "These five concepts appear in almost every .NET library and framework API.",
        },
        terms: [
          {
            term: "abstract class",
            meaning: {
              bn: "আংশিক ইমপ্লিমেন্টেশনসহ বেস ক্লাস যা নিজে `new` করা যায় না।",
              en: "A base class that can hold state/methods alongside unimplemented `abstract` members.",
            },
          },
          {
            term: "interface",
            meaning: {
              bn: "কেবল আচরণের চুক্তি (কোন মেথড/প্রপার্টি থাকতে হবে); একটি ক্লাস অনেকগুলো ইমপ্লিমেন্ট করতে পারে।",
              en: "A contract specifying members a type must implement; supports multiple implementation.",
            },
          },
          {
            term: "Explicit Implementation",
            meaning: {
              bn: "`void IName.Method()` — যা কেবল `IName` টাইপের রেফারেন্স দিয়েই কল করা যায়।",
              en: "Implementing an interface member qualified with the interface name to hide or disambiguate it.",
            },
          },
          {
            term: "[Flags] enum",
            meaning: {
              bn: "বিটওয়াইজ OR (`|`) ও AND (`&`) দিয়ে একাধিক অপশন একসাথে রাখার `enum`।",
              en: "An enum attribute enabling bitwise combinations of power-of-two options.",
            },
          },
          {
            term: "readonly struct",
            meaning: {
              bn: "অপরিবর্তনীয় value type — কপি হয়, Heap অ্যালোকেশন ছাড়াই চলে ও defensive copy এড়ায়।",
              en: "An immutable value type copied inline with zero accidental mutation or defensive copies.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "ভুল পদ্ধতি: জটিল `bool` প্যারামিটার আর মিউটেবল `struct`",
          en: "Anti-Pattern: Boolean Parameter Soup & Mutable `struct` Property Trap",
        },
        intro: {
          bn: "`[Flags] enum` না জানলে ফাংশনে ৪-৫টি `bool` ঢোকাতে হয়, আর মিউটেবল `struct` প্রপার্টিতে রাখলে কম্পাইলার `CS1612` দিয়ে আটকে দেয়!",
          en: "Without `[Flags]`, APIs degrade into unreadable `true, false, true` calls; mutable structs silently lose changes on copy.",
        },
        lang: "csharp",
        code: `// 1. Confusing magic booleans instead of [Flags] enum:
void Grant(string user, bool canRead, bool canWrite, bool canExport, bool canDelete) { }
Grant("Rafi", true, false, true, false); // Which flag is which?!

// 2. Mutable struct copied silently from a List<T> / property:
var box = new Box { Origin = new MutablePoint { X = 1, Y = 2 } };
// box.Origin.X = 10; // CS1612 compile error! Modifying a temporary copy!

public struct MutablePoint { public int X; public int Y; }
public class Box { public MutablePoint Origin { get; set; } }`,
        output: `error CS1612: Cannot modify the return value of 'Box.Origin' because it is not a variable`,
        whyItFailed: [
          {
            bn: "`Grant(\"Rafi\", true, false, true, false)` পড়লে বোঝা যায় না কোন `true` কী অনুমতি দিচ্ছে!",
            en: "Positional booleans obscure intent at every call site.",
          },
          {
            bn: "`box.Origin` একটি `struct` প্রপার্টি, তাই পড়া মানেই একটি **অস্থায়ী কপি** ফেরত পাওয়া — কপির `X` বদলালেও আসল `box.Origin` বদলাতো না বলে C# কম্পাইলার আগেই এরর দেয়!",
            en: "Accessing a struct property returns a temporary *copy*. C# blocks `box.Origin.X = 10` because the mutation would be thrown away silently.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: `[Flags] enum` দিয়ে স্পষ্ট বিটওয়াইজ অপশন তৈরি করো",
            en: "Step 1: Replace Boolean Soup With a `[Flags]` Enum",
          },
          explain: {
            bn: "`|` দিয়ে ফ্ল্যাগ যোগ করো, `&` বা `HasFlag` দিয়ে চেক করো, আর `& ~` দিয়ে একটি ফ্ল্যাগ সরিয়ে দাও।",
            en: "Combine flags with `|`, test with `HasFlag` (or `&`), and remove a flag with `& ~`.",
          },
          lang: "csharp",
          code: `[Flags]
public enum FileAccessMode
{
    None   = 0,
    Read   = 1 << 0,
    Write  = 1 << 1,
    Append = 1 << 2
}

var mode = FileAccessMode.Read | FileAccessMode.Write;
Console.WriteLine($"Initial: {mode}");

mode &= ~FileAccessMode.Write; // Clear Write bit
Console.WriteLine($"After removing Write: {mode} | CanRead: {mode.HasFlag(FileAccessMode.Read)}");`,
          output: `Initial: Read, Write
After removing Write: Read | CanRead: True`,
          breakdown: [
            {
              bn: "`[Flags]` অ্যাট্রিবিউটের কারণে `Console.WriteLine` সংখ্যার বদলে `Read, Write` সুন্দরভাবে প্রিন্ট করে!",
              en: "Adding `[Flags]` makes `ToString()` print comma-separated flag names instead of a raw integer like `3`.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: `abstract class` + `interface` একসাথে সাজাও",
            en: "Step 2: Combine `abstract class` and `interface` Cleanly",
          },
          explain: {
            bn: "যেখানে শেয়ার্ড আইডি ও টেমপ্লেট মেথড দরকার সেখানে `abstract class`, আর অপশনাল ক্ষমতা দিতে `interface` লাগাও।",
            en: "Keep shared template state in the abstract base while attaching orthogonal capabilities as interfaces.",
          },
          lang: "csharp",
          code: `public interface IAuditable
{
    string AuditSummary();
}

public abstract class PaymentMethod(string accountId)
{
    public string AccountId { get; } = accountId;
    public abstract bool Charge(decimal amount);
}

public sealed class CardPayment(string last4) : PaymentMethod(last4), IAuditable
{
    public override bool Charge(decimal amount) => amount > 0;
    public string AuditSummary() => $"Card ****{AccountId}";
}

PaymentMethod pm = new CardPayment("4242");
Console.WriteLine($"Charged: {pm.Charge(500m)}");
if (pm is IAuditable audit)
    Console.WriteLine($"Audit: {audit.AuditSummary()}");`,
          output: `Charged: True
Audit: Card ****4242`,
          breakdown: [
            {
              bn: "নতুন `WalletPayment` যোগ করলে সেটি `IAuditable` ইমপ্লিমেন্ট করতে বা না করতে সম্পূর্ণ স্বাধীন থাকবে।",
              en: "Other payment types can inherit `PaymentMethod` without being forced to implement unrelated interfaces.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: Explicit Interface Implementation দিয়ে নাম-সংঘর্ষ সমাধান",
            en: "Step 3: Resolve Name Collisions With Explicit Implementation",
          },
          explain: {
            bn: "যদি `IPrinter` ও `IScanner` দুটোতেই `Status()` থাকে, explicit implementation দিয়ে দুটোকে আলাদা রাখো।",
            en: "Explicit implementation lets one class fulfill conflicting interface signatures unambiguously.",
          },
          lang: "csharp",
          code: `public interface IPrinter { string Status(); }
public interface IScanner { string Status(); }

public sealed class AllInOneDevice : IPrinter, IScanner
{
    string IPrinter.Status() => "Printer: Ready (A4)";
    string IScanner.Status() => "Scanner: Idle";
}

var device = new AllInOneDevice();
Console.WriteLine(((IPrinter)device).Status());
Console.WriteLine(((IScanner)device).Status());`,
          output: `Printer: Ready (A4)
Scanner: Idle`,
          breakdown: [
            {
              bn: "সরাসরি `device.Status()` লিখলে কম্পাইল হবে না — কোন ইন্টারফেস ভিউ চাও তা স্পষ্ট করতে হয়।",
              en: "Callers pick the exact contract view (`IPrinter` vs `IScanner`), eliminating ambiguity.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: `struct` বনাম `class` কপি পরীক্ষা",
            en: "Step 4: Side-by-Side `struct` vs `class` Copy Experiment",
          },
          explain: {
            bn: "একই কোড `struct` ও `class`-এ চালালে স্পষ্ট পার্থক্য চোখে পড়ে।",
            en: "Watch identical assignment code behave completely differently for value vs reference types.",
          },
          lang: "csharp",
          code: `var c1 = new ClassCounter { Count = 1 };
var c2 = c1;       // Copies reference -> shared object!
c2.Count = 50;

var s1 = new StructCounter { Count = 1 };
var s2 = s1;       // Copies value -> independent copy!
s2.Count = 50;

Console.WriteLine($"Class:  c1={c1.Count}, c2={c2.Count}");
Console.WriteLine($"Struct: s1={s1.Count}, s2={s2.Count}");

public class ClassCounter { public int Count; }
public struct StructCounter { public int Count; }`,
          output: `Class:  c1=50, c2=50
Struct: s1=1, s2=50`,
          breakdown: [
            {
              bn: "এ কারণেই বাস্তব C# কোডে `struct` সাধারণত **`readonly struct`** করে বানানো হয় যাতে কপি-মিউটেশন কনফিউশন কখনোই না হয়।",
              en: "Making structs `readonly` eliminates surprising value-copy mutation bugs entirely.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "`abstract class` বনাম `interface` বনাম `struct` সিদ্ধান্ত টেবিল",
          en: "Decision Table: `abstract class` vs `interface` vs `struct`",
        },
        items: [
          {
            symbol: "abstract class",
            context: { bn: "Is-a + শেয়ার্ড স্টেট", en: "Is-a + shared state" },
            meaning: {
              bn: "বেস ফিল্ড, প্রটেক্টেড হেল্পার ও কনস্ট্রাক্টর শেয়ার করতে হলে বেছে নাও।",
              en: "Best when derived types share core identity, fields, or non-trivial base logic.",
            },
          },
          {
            symbol: "interface",
            context: { bn: "Can-do চুক্তি / DI", en: "Can-do contract / DI" },
            meaning: {
              bn: "লুজ কাপলিং, ইউনিট টেস্টিং মক ও একাধিক ক্ষমতা যুক্ত করতে বেছে নাও।",
              en: "Best for DI boundaries, test mocks, and cross-cutting capabilities.",
            },
          },
          {
            symbol: "[Flags] enum",
            context: { bn: "কম্বাইনেবল বিট সেট", en: "Combinable bit flags" },
            meaning: {
              bn: "পারমিশন বা মাল্টিপল অপশনের জন্য powers-of-two (`1 << n`) ব্যবহার করো।",
              en: "Replaces multiple boolean arguments with type-safe, combinable flags.",
            },
          },
          {
            symbol: "readonly struct",
            context: { bn: "ছোট ভ্যালু ডেটা", en: "Small immutable value" },
            meaning: {
              bn: "`Point`, `Color`, `GeoCoord`-এর মতো ছোট ও কপি-নিরাপদ মানের জন্য সেরা।",
              en: "Zero-allocation value semantics for small immutable coordinates or units.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "1 << 2",
          type: "int (bit shift)",
          value: "4 (binary 0100)",
          explanation: {
            bn: "`[Flags] enum`-এ স্পষ্টভাবে আলাদা বিট অবস্থান লেখার জনপ্রিয় নিয়ম।",
            en: "Shifts `1` left by 2 bits, guaranteeing a clean non-overlapping flag power of two.",
          },
        },
        {
          expr: "mode.HasFlag(Permissions.Write)",
          type: "bool",
          value: "(mode & Write) == Write",
          explanation: {
            bn: "মডার্ন .NET JIT এটিকে দ্রুত বিটওয়াইজ অপারেশনে ইনলাইন করে ফেলে।",
            en: "Checks if all bits in `Write` are set inside `mode`; modern JITs optimize it without boxing.",
          },
        },
        {
          expr: "public readonly struct Money",
          type: "Value Type",
          value: "Immutable inline copy",
          explanation: {
            bn: "কম্পাইলার নিশ্চিত করে এর কোনো মেথড বা প্রপার্টি ভেতরের ফিল্ড বদলাতে পারবে না।",
            en: "Compiler enforces total immutability, preventing defensive copies when passed by `in`.",
          },
        },
        {
          expr: "string IExportable.Format()",
          type: "Explicit impl",
          value: "No public modifier",
          explanation: {
            bn: "Explicit interface মেম্বারের আগে `public` লেখা যায় না — লিখলে কম্পাইল এরর (`CS0106`) হয়।",
            en: "Explicit interface members cannot carry access modifiers like `public`.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "Abstraction ও Struct-এর ৩টি সাধারণ এরর",
        en: "3 Common Interface, Abstract & Struct Errors",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: Interface-এর সব মেথড ইমপ্লিমেন্ট করতে ভুলে যাওয়া (`CS0535`)",
            en: "Trap 1: Missing an Interface Member Implementation (`CS0535`)",
          },
          severity: "compile-error",
          lang: "csharp",
          incorrectCode: `public interface IClock { DateTime UtcNow { get; } }

public class FakeClock : IClock
{
    // Forgot to implement UtcNow!
}`,
          errorOutput: `error CS0535: 'FakeClock' does not implement interface member 'IClock.UtcNow'`,
          correctCode: `public class FakeClock : IClock
{
    public DateTime UtcNow => new(2026, 1, 1, 0, 0, 0, DateTimeKind.Utc);
}`,
          explanation: {
            bn: "ইন্টারফেস একটি শক্ত চুক্তি — প্রতিটি মেম্বার (যদি না default interface implementation থাকে) অবশ্যই কংক্রিট ক্লাসে লিখতে হবে।",
            en: "Every non-default interface member must be implemented publicly (or explicitly) by implementing types.",
          },
        },
        {
          title: {
            bn: "Trap 2: `abstract` ক্লাসের `abstract` মেথড ওভাররাইড না করা (`CS0534`)",
            en: "Trap 2: Failing to Override an `abstract` Method (`CS0534`)",
          },
          severity: "compile-error",
          lang: "csharp",
          incorrectCode: `public abstract class Shape { public abstract double Area(); }

public class Circle(double r) : Shape
{
    public double Radius { get; } = r;
    // Forgot: public override double Area()
}`,
          errorOutput: `error CS0534: 'Circle' does not implement inherited abstract member 'Shape.Area()'`,
          correctCode: `public class Circle(double r) : Shape
{
    public double Radius { get; } = r;
    public override double Area() => Math.PI * Radius * Radius;
}`,
          explanation: {
            bn: "কংক্রিট সাবক্লাসকে প্যারেন্টের প্রতিটি `abstract` মেম্বার `override` কীওয়ার্ড দিয়ে ইমপ্লিমেন্ট করতেই হবে।",
            en: "Concrete subclasses must `override` every inherited `abstract` member, or be marked `abstract` themselves.",
          },
        },
        {
          title: {
            bn: "Trap 3: `struct`-কে `readonly` ছাড়া `List<T>`-এ পরিবর্তন করার চেষ্টা (`CS1612`)",
            en: "Trap 3: Mutating a Struct Inside a `List<T>` Indexer (`CS1612`)",
          },
          severity: "compile-error",
          lang: "csharp",
          incorrectCode: `var points = new List<MutablePoint> { new() { X = 1, Y = 2 } };
points[0].X = 99; // Indexer returns a copy!

public struct MutablePoint { public int X; public int Y; }`,
          errorOutput: `error CS1612: Cannot modify the return value of 'List<MutablePoint>.this[int]' because it is not a variable`,
          correctCode: `var points = new List<Point> { new(1, 2) };
points[0] = new Point(99, points[0].Y); // Replace with a new immutable struct value

public readonly struct Point(int x, int y)
{
    public int X { get; } = x;
    public int Y { get; } = y;
}`,
          explanation: {
            bn: "`List<T>` ইনডেক্সার একটি প্রপার্টির মতো কপি রিটার্ন করে। `readonly struct` বানিয়ে নতুন মান অ্যাসাইন করা (`points[0] = new Point(...)`) সবচেয়ে পরিষ্কার ও নিরাপদ।",
            en: "Unlike arrays, `List<T>[i]` returns a copy of a struct. Replace the whole element with a new immutable struct value.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "Default Interface Methods ও `readonly record struct` প্রিভিউ",
          en: "Default Interface Methods & `readonly record struct` Preview",
        },
        intro: {
          bn: "আধুনিক C#-এ ছোট ভ্যালু অবজেক্ট বানাতে আর হাতে `Equals`/`GetHashCode`/`ToString` লিখতে হয় না।",
          en: "Modern C# removes almost all boilerplate around immutable value types while preserving zero-allocation speed.",
        },
        blocks: [
          {
            title: {
              bn: "১. `readonly record struct` (C# 10+)",
              en: "1. One-Line Value Types With `readonly record struct`",
            },
            body: {
              bn: "মাত্র এক লাইনেই পাবে value-type স্পিড, immutability, সঠিক `Equals`/`GetHashCode`, সুন্দর `ToString`, এবং `with` এক্সপ্রেশন!",
              en: "Get immutability, value equality, `ToString()`, and `with`-expressions in one crisp declaration.",
            },
            lang: "csharp",
            code: `public readonly record struct GeoPoint(double Lat, double Lon);

var dhaka = new GeoPoint(23.81, 90.41);
var north = dhaka with { Lat = 24.00 };`,
          },
          {
            title: {
              bn: "২. Default Interface Members (C# 8+)",
              en: "2. Evolving Published Interfaces Safely",
            },
            body: {
              bn: "বিদ্যমান পাবলিক ইন্টারফেসে নতুন মেথড যোগ করলে পুরোনো ইমপ্লিমেন্টেশন ভেঙে যায় — তখন default body দিলে backward compatibility বজায় থাকে।",
              en: "Default interface implementations let library authors add a new optional method without breaking existing consumers.",
            },
            lang: "csharp",
            code: `public interface ILogWriter
{
    void Write(string message);
    void WriteWarning(string message) => Write($"[WARN] {message}");
}`,
          },
        ],
        checklist: [
          {
            bn: "DI বা টেস্টিংয়ের জন্য ডিপেন্ডেন্সি সবসময় `interface`-এর ওপর নির্ভর করাও।",
            en: "Program to interfaces at module, I/O, and DI boundaries.",
          },
          {
            bn: "`[Flags] enum`-এ কখনো `3, 5, 6` দিয়ে নতুন সিঙ্গেল ফ্ল্যাগ বানিও না — সবসময় `1 << n`।",
            en: "Always declare `[Flags]` single bits using powers of two (`1 << n`).",
          },
          {
            bn: "নতুন `struct` লেখার আগে ভাবো: এটি কি `readonly struct` বা `readonly record struct` হওয়া উচিত?",
            en: "Always make custom structs `readonly` unless a very rare low-level pattern demands mutation.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: `NotificationChannel` + `[Flags]`",
          en: "Mini Challenge: `[Flags]` Preferences + `IMessageSender`",
        },
        prompt: {
          bn: "একটি `[Flags] enum NotifyChannel` (`None = 0`, `Email = 1 << 0`, `Sms = 1 << 1`, `Push = 1 << 2`) এবং `interface IMessageSender` (`void Send(string text)`) বানাও। একটি `ConsoleSender` ক্লাস লিখে `NotifyChannel.Email | NotifyChannel.Push` ফ্ল্যাগ সেট করে `HasFlag` দিয়ে চেক করো কখন পাঠাতে হবে।",
          en: "Define `[Flags] enum NotifyChannel` (`None`, `Email`, `Sms`, `Push`) and `interface IMessageSender` (`void Send(string text)`). Implement `ConsoleSender` and dispatch a message only when `Email` or `Push` flags are enabled.",
        },
        hint: {
          bn: "`channels.HasFlag(NotifyChannel.Email)` দিয়ে চেক করে `IMessageSender` রেফারেন্সের ওপর `Send(...)` কল করো।",
          en: "Check each flag with `HasFlag` and invoke `sender.Send(...)` through the `IMessageSender` interface.",
        },
        lang: "csharp",
        sampleSolution: `NotifyChannel prefs = NotifyChannel.Email | NotifyChannel.Push;
IMessageSender sender = new ConsoleSender();

if (prefs.HasFlag(NotifyChannel.Email))
    sender.Send("Email alert sent");
if (prefs.HasFlag(NotifyChannel.Sms))
    sender.Send("SMS alert sent");
if (prefs.HasFlag(NotifyChannel.Push))
    sender.Send("Push alert sent");

[Flags]
public enum NotifyChannel
{
    None  = 0,
    Email = 1 << 0,
    Sms   = 1 << 1,
    Push  = 1 << 2
}

public interface IMessageSender
{
    void Send(string text);
}

public sealed class ConsoleSender : IMessageSender
{
    public void Send(string text) => Console.WriteLine(text);
}`,
      },
      nextBridge: {
        text: {
          bn: "চমৎকার! তোমার OOP ও Abstraction টুলকিট এখন সম্পূর্ণ। **কিন্তু রানটাইমে যখন অপ্রত্যাশিত ভুল ঘটে — ফাইল নেই, ভুল ইনপুট, বা নাল ডেটা — তখন ক্র্যাশ না করে কীভাবে নিরাপদে ডিবাগ ও এক্সসেপশন হ্যান্ডেল করবে?** চলো দেখি পরের চ্যাপ্টারে!",
          en: "Your OOP and abstraction toolkit is ready. **Next: what happens when real inputs go wrong at runtime?** Let's master debugging, guard clauses, and C# exception handling properly.",
        },
        nextSlug: "csharp-exceptions-debugging",
        nextTitle: { bn: "Exceptions ও Debugging", en: "Exceptions & Debugging" },
      },
    },
  },

  // =========================================================================
  // LESSON 9: Exceptions, Debugging & Guard Clauses
  // =========================================================================
  {
    slug: "csharp-exceptions-debugging",
    stageId: 1,
    order: 9,
    csharpCurriculumTier: 1,
    codeMode: "csharp-only",
    title: {
      bn: "Exceptions, Debugging Workflow ও Guard Clauses — `throw;` বনাম `throw ex;`",
      en: "Exceptions, Debugging Workflow & Guard Clauses — `throw;` vs `throw ex;`",
    },
    shortTitle: {
      bn: "Exceptions & Debugging",
      en: "Exceptions & Debugging",
    },
    summary: {
      bn: "Syntax/Runtime/Logic এররের পার্থক্য, breakpoint ও call stack ডিবাগিং, `try/catch/finally`, ভয়ংকর `throw ex;` স্ট্যাক-ট্রেস ফাঁদ, কাস্টম এক্সসেপশন ও মডার্ন .NET guard clauses।",
      en: "Distinguish syntax, runtime, and logic bugs; debug effectively with breakpoints and the call stack; master `try/catch/finally`, avoid the `throw ex;` stack-trace trap, write custom exceptions, and use .NET guard clauses.",
    },
    readMinutes: 14,
    difficulty: "Beginner",
    prerequisites: ["csharp-abstraction-interfaces-enums-structs"],
    whyItMatters: {
      bn: "একটি খারাপ `catch (Exception) {}` ব্লক অথবা `throw ex;` প্রোডাকশনে আসল এররের লাইন নম্বর মুছে দিয়ে ঘণ্টার পর ঘণ্টা ডিবাগিং নষ্ট করে। সঠিক এক্সসেপশন হ্যান্ডলিং ও ডিবাগিং শিখলে তুমি অনুমান করে নয়, প্রমাণ দেখে বাগ ঠিক করতে পারবে।",
      en: "A swallowed `catch { }` or careless `throw ex;` wipes out the real crash line and turns a two-minute fix into an overnight outage. Disciplined exception handling and debugger fluency save hours every single week.",
    },
    mentalModel: {
      heading: {
        bn: "৩ ধরনের বাগ, Call Stack ট্রেইল ও জরুরি `finally` পরিষ্কারকর্মী",
        en: "Three Bug Families, the Call Stack Trail & the `finally` Cleanup Crew",
      },
      paragraphs: [
        {
          bn: "**Syntax error** কম্পাইলারই সাথে সাথে ধরে ফেলে (যেমন `;` বাদ পড়া)। **Runtime error** (Exception) প্রোগ্রাম চলার সময় ঘটে (যেমন `DivideByZeroException`, `FormatException`)। আর সবচেয়ে সূক্ষ্ম হলো **Logic error** — প্রোগ্রাম কোনো ক্র্যাশ ছাড়াই ভুল উত্তর দেয় (যেমন `+`-এর বদলে `-` লেখা)!",
          en: "**Syntax errors** fail at compile time (missing `;`, typo). **Runtime errors** throw exceptions mid-execution (`FileNotFoundException`, `FormatException`). **Logic errors** are the sneakiest: the code runs cleanly yet produces the wrong answer.",
        },
        {
          bn: "একটি মেথড আরেকটিকে কল করলে CLR **Call Stack**-এ ফ্রেম জমা রাখে। এক্সসেপশন উঠলে CLR নিচের থেকে উপরের দিকে একটি ম্যাচিং `catch` ব্লক খোঁজে (stack unwinding)। **`finally`** ব্লক সবসময়ই চলে — এরর হোক বা না হোক — তাই রিসোর্স ক্লিনআপের জন্য এটি আদর্শ (যদিও বাস্তবে `using` আরও পরিষ্কার)।",
          en: "As methods call one another, the CLR tracks active frames on the **Call Stack**. An exception unwinds upward until a matching `catch` handles it. **`finally`** executes regardless of success or failure—ideal for cleanup (though `using` statements handle `IDisposable` automatically).",
        },
        {
          bn: "সবচেয়ে বড় জুনিয়র ফাঁদ: `catch` করে লগ লেখার পর যদি **`throw ex;`** লেখো, তাহলে .NET আসল লাইন নম্বর মুছে রিসেট করে দেয়! সবসময় খালি **`throw;`** লেখো যাতে মূল **stack trace** অক্ষত থাকে। আর সাধারণ ভ্যালিডেশনের জন্য এক্সসেপশন হ্যান্ডলিংয়ের বদলে শুরুতেই **Guard Clause** (`ArgumentNullException.ThrowIfNull`) ব্যবহার করো।",
          en: "The classic trap: rethrowing with **`throw ex;`** destroys the original stack trace! Always write bare **`throw;`** to preserve exact crash origin. And validate method arguments up front with **guard clauses** (`ArgumentNullException.ThrowIfNull`, `ArgumentOutOfRangeException.ThrowIfNegative`).",
        },
      ],
      analogy: {
        bn: "`try/catch` হলো সার্কাসের সেফটি নেট: শুধু সেই ত্রুটির জন্য পাতো যেটা তুমি আসলেই সামলাতে পারো। `throw ex;` হলো অপরাধের জায়গার সিসিটিভি ফুটেজ মুছে দিয়ে শুধু নিজের ঠিকানা লিখে দেওয়া — আর `throw;` হলো মূল প্রমাণসহ ঊর্ধ্বতন কর্মকর্তার কাছে পাঠানো!",
        en: "`try/catch` is a safety net placed only where you can actually recover. Rethrowing with `throw ex;` erases the crime-scene footprints and blames the messenger; bare `throw;` forwards the untouched evidence up the stack.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: `try { return 10; } finally { Console.WriteLine(\"CLEANUP\"); }` — ফাংশনটি `return 10;` করে ফেলার পর কি `\"CLEANUP\"` প্রিন্ট হবে?",
        en: "Predict first: inside `try { return 10; } finally { Console.WriteLine(\"CLEANUP\"); }`, does `\"CLEANUP\"` still execute even though `try` hits `return 10;`?",
      },
      answer: {
        bn: "**হ্যাঁ!** `return 10;` মানটি ঠিক করে রাখে, কিন্তু মেথড থেকে সত্যি বেরোনোর আগে **`finally` ব্লক অবশ্যই চলে** — তাই `\"CLEANUP\"` প্রিন্ট হয় এবং তারপরই `10` ফিরে আসে!",
        en: "**Yes!** The return value `10` is staged, then `finally` executes unconditionally before control actually leaves the method.",
      },
    },
    visualizerId: "dotnet-pipeline",
    visualizerIntro: {
      bn: "ASP.NET Core পাইপলাইনের শুরুতেই `UseExceptionHandler()` কীভাবে নিচের সব এক্সসেপশনকে এক জায়গায় ধরে নিরাপদ রেসপন্স দেয় তা স্টেপ করে দেখে নাও — এতে প্রতিটি মেথডে অপ্রয়োজনীয় `try/catch` লিখতে হয় না!",
      en: "Step through the pipeline below to see how one centralized exception handler at the top catches downstream failures cleanly—so you don't wrap every single method in redundant `try/catch` blocks.",
    },
    codeExample: {
      title: {
        bn: "Guard Clauses, কাস্টম এক্সসেপশন, `when` ফিল্টার ও সঠিক `throw;`",
        en: "Guard Clauses, Custom Exception, `when` Filter & Safe Rethrow (`throw;`)",
      },
      description: {
        bn: "বাস্তব .NET অ্যাপের মতো পরিষ্কার এক্সসেপশন ফ্লো, যেখানে ডোমেইন রুল ভঙ্গ হলে কাস্টম এক্সসেপশন ওঠে এবং `finally` রিসোর্স/স্টেট লগ করে।",
        en: "A runnable example demonstrating modern .NET 8 guard clauses, a custom domain exception, a `catch ... when` filter, `finally`, and stack-trace-preserving rethrow.",
      },
      c: {
        code: `// This lesson focuses on C# exceptions, debugging, and guard clauses.
// C reports errors via return codes and errno rather than try/catch.
#include <stdio.h>
int main(void) {
    printf("Open the C# tab for the full runnable .NET example.\\n");
    return 0;
}`,
        note: {
          bn: "এই লেসনটি C#-কেন্দ্রিক (`csharp-only` মোডে C ট্যাব লুকানো থাকে)।",
          en: "This lesson is C#-focused (hidden under `csharp-only` mode).",
        },
        runCmd: "gcc note.c -o note && ./note",
      },
      rust: {
        code: `// This lesson focuses on C# exceptions, debugging, and guard clauses.
// Rust uses Result<T, E> and the ? operator instead of exceptions.
fn main() {
    println!("Open the C# tab for the full runnable .NET example.");
}`,
        note: {
          bn: "এই লেসনটি C#-কেন্দ্রিক (`csharp-only` মোডে Rust ট্যাব লুকানো থাকে)।",
          en: "This lesson is C#-focused (hidden under `csharp-only` mode).",
        },
        runCmd: "rustc note.rs && ./note",
      },
      csharp: {
        code: `try
{
    ProcessRefund("ORD-42", amount: 500m, availableBalance: 200m);
}
catch (InsufficientBalanceException ex) when (ex.Shortfall > 100m)
{
    Console.WriteLine($"Escalated refund failure: {ex.Message} (short by {ex.Shortfall:N2})");
}
catch (InsufficientBalanceException ex)
{
    Console.WriteLine($"Minor shortfall: {ex.Message}");
}
finally
{
    Console.WriteLine("Audit log flushed.");
}

// Output:
// Escalated refund failure: Balance too low for ORD-42 (short by 300.00)
// Audit log flushed.

static void ProcessRefund(string orderId, decimal amount, decimal availableBalance)
{
    ArgumentException.ThrowIfNullOrWhiteSpace(orderId);
    ArgumentOutOfRangeException.ThrowIfNegativeOrZero(amount);
    ArgumentOutOfRangeException.ThrowIfNegative(availableBalance);

    if (amount > availableBalance)
        throw new InsufficientBalanceException(orderId, amount - availableBalance);

    Console.WriteLine($"Refunded {amount:N2} for {orderId}");
}

public sealed class InsufficientBalanceException(string orderId, decimal shortfall)
    : Exception($"Balance too low for {orderId}")
{
    public string OrderId { get; } = orderId;
    public decimal Shortfall { get; } = shortfall;
}`,
        note: {
          bn: "`ArgumentOutOfRangeException.ThrowIfNegativeOrZero` (.NET 8+) কোডকে এক লাইনে স্পষ্ট ও নিরাপদ রাখে, আর `when (ex.Shortfall > 100m)` দিয়ে কন্ডিশনাল `catch` করা যায় কোনো এক্সসেপশন নষ্ট না করেই!",
          en: ".NET 8 guard clauses keep precondition checks crisp, and `catch ... when` filters match conditions *before* unwinding the stack.",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "সঠিক `throw;` ব্যবহার করো, `throw ex;` কখনো না", en: "Always rethrow with `throw;`, never `throw ex;`" },
        detail: {
          bn: "`throw ex;` মূল লাইন নম্বর ও call stack মুছে দেয় — শুধু খালি `throw;` আসল প্রমাণ বাঁচায়।",
          en: "`throw ex;` resets the stack trace to the catch block; bare `throw;` preserves the real crash origin.",
        },
      },
      {
        title: { bn: "কখনোই খালি `catch { }` লিখো না", en: "Never swallow exceptions with empty `catch { }`" },
        detail: {
          bn: "এরর লুকিয়ে রাখলে নীরব ডেটা করাপশন তৈরি হয়। কেবল যে নির্দিষ্ট এক্সসেপশন তুমি সামলাতে পারো সেটিই ধরো।",
          en: "Catch only specific exceptions you can genuinely handle; let unexpected faults bubble to a global handler/logger.",
        },
      },
      {
        title: { bn: "শুরুতেই Guard Clauses বসাও", en: "Fail fast with guard clauses" },
        detail: {
          bn: "`ArgumentNullException.ThrowIfNull` ও `ArgumentOutOfRangeException.ThrowIfNegative` ভুল ইনপুটকে সাথে সাথেই আটকায়।",
          en: "Check preconditions at the top of public methods so bad arguments never corrupt deeper state.",
        },
      },
      {
        title: { bn: "Breakpoints + Call Stack = দ্রুত ডিবাগিং", en: "Debug with evidence: breakpoints & call stack" },
        detail: {
          bn: "অন্ধভাবে `Console.WriteLine` ছড়িয়ে দেওয়ার বদলে Breakpoint, Step Over (`F10`), Step Into (`F11`) ও Watch window ব্যবহার করো।",
          en: "Pause execution with breakpoints, inspect locals, and walk the Call Stack to see *how* bad state arrived.",
        },
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "cs-exc-q1",
        question: {
          bn: "একটি `catch (Exception ex)` ব্লকে লগ লেখার পর এক্সসেপশন উপরে পাঠাতে কোন লাইনটি লেখা উচিত?",
          en: "After logging inside `catch (Exception ex)`, how should you rethrow to preserve the original stack trace?",
        },
        options: [
          { bn: "`throw ex;`", en: "`throw ex;`" },
          { bn: "`throw;`", en: "`throw;`" },
          { bn: "`throw new Exception(ex.Message);`", en: "`throw new Exception(ex.Message);`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "খালি `throw;` মূল ফাংশন ও লাইন নম্বর অক্ষত রাখে; `throw ex;` তা মুছে দিয়ে `catch` লাইনটিকেই দোষী বানায়!",
          en: "Bare `throw;` preserves the exact line and call chain where the exception originated.",
        },
      },
      {
        id: "cs-exc-q2",
        question: {
          bn: "একটি মেথড কোনো কম্পাইল এরর ছাড়াই চলে, ক্র্যাশও করে না — কিন্তু ডিসকাউন্টের হিসাব উল্টো যোগ করে ফেলে। এটি কোন ধরনের এরর?",
          en: "A method compiles cleanly and never crashes, yet adds a discount instead of subtracting it. What error type is this?",
        },
        options: [
          { bn: "Syntax Error", en: "Syntax Error" },
          { bn: "Runtime Exception", en: "Runtime Exception" },
          { bn: "Logic Error", en: "Logic Error" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "Logic error কম্পাইলার বা এক্সসেপশন হ্যান্ডলার ধরতে পারে না — এটি ধরতে ইউনিট টেস্ট ও ব্রেকপয়েন্ট ডিবাগিং দরকার।",
          en: "Logic errors require unit tests, assertions, and breakpoint inspection to diagnose.",
        },
      },
      {
        id: "cs-exc-q3",
        question: {
          bn: "একাধিক `catch` ব্লক লেখার সময় কোন ক্রমটি সঠিক?",
          en: "When chaining multiple `catch` blocks, what ordering is required?",
        },
        options: [
          { bn: "`catch (Exception)` সবার আগে, তারপর নির্দিষ্ট এক্সসেপশন", en: "`catch (Exception)` first, specific exceptions below" },
          { bn: "সবচেয়ে নির্দিষ্ট এক্সসেপশন আগে (`FileNotFoundException`), সাধারণ (`Exception`) সবার শেষে", en: "Most specific first (`FileNotFoundException`), general (`Exception`) last" },
          { bn: "যেকোনো ক্রমেই লেখা যায়", en: "Order does not matter" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`catch (Exception)` আগে লিখলে নিচের নির্দিষ্ট `catch` ব্লক কখনো পৌঁছানো যায় না — কম্পাইলার `CS0160` এরর দেয়।",
          en: "Placing a base exception before a derived one makes the derived handler unreachable (`CS0160`).",
        },
      },
      {
        id: "cs-exc-q4",
        question: {
          bn: "ডিবাগারে একটি লাইনে ফাংশন কল আছে — তুমি সেই ফাংশনের ভেতরের লাইনগুলোতে ঢুকতে চাও। কোন শর্টকাট ব্যবহার করবে?",
          en: "When paused on a method call at a breakpoint, which action enters the method body line by line?",
        },
        options: [
          { bn: "Step Over (`F10`)", en: "Step Over (`F10`)" },
          { bn: "Step Into (`F11`)", en: "Step Into (`F11`)" },
          { bn: "Continue (`F5`)", en: "Continue (`F5`)" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`F11` (Step Into) কল করা ফাংশনের ভেতরে ঢোকে, আর `F10` (Step Over) পুরো ফাংশন চালিয়ে পরের লাইনে চলে যায়।",
          en: "Step Into (`F11`) descends into the callee; Step Over (`F10`) executes it and pauses at the next line in the current method.",
        },
      },
      {
        id: "cs-exc-q5",
        question: {
          bn: "`int.TryParse(userInput, out int age)` নাকি `try { age = int.Parse(userInput); } catch { }` — কোনটি সাধারণ ইউজার ইনপুট ভ্যালিডেশনের জন্য ভালো?",
          en: "Which pattern is preferred for validating expected bad user input like `\"abc\"`?",
        },
        options: [
          { bn: "`try { int.Parse(...) } catch { }`", en: "`try { int.Parse(...) } catch { }`" },
          { bn: "`int.TryParse(userInput, out int age)` — কারণ এক্সসেপশন কেবল অপ্রত্যাশিত ত্রুটির জন্য", en: "`int.TryParse(userInput, out int age)` — reserve exceptions for truly exceptional failures" },
          { bn: "উভয়ের গতি একদম সমান", en: "Both have identical runtime overhead" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "এক্সসেপশন তোলা ও স্ট্যাক আনওয়াইন্ড করা ব্যয়বহুল; প্রত্যাশিত ইনপুট ব্যর্থতার জন্য `TryParse` প্যাটার্ন ব্যবহার করো।",
          en: "Throwing exceptions captures stack frames and is orders of magnitude slower than returning `bool` from `TryParse`.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Exceptions and Exception Handling",
        author: "Microsoft Learn",
        section: { bn: "try/catch/finally, when filters & rethrowing", en: "try/catch/finally, when filters & rethrowing" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/exceptions/",
      },
      {
        title: "Best practices for exceptions",
        author: "Microsoft Learn",
        section: { bn: "Guard clauses, custom exceptions & stack traces", en: "Guard clauses, custom exceptions & stack traces" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/standard/exceptions/best-practices-for-exceptions",
      },
      {
        title: "C# Exceptions (Try..Catch)",
        author: "W3Schools",
        section: { bn: "Try, catch, finally & throw basics", en: "Try, catch, finally & throw basics" },
        isFree: true,
        url: "https://www.w3schools.com/cs/cs_exceptions.php",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "Exceptions ও Debugging-এর ৫টি মূল শব্দ",
          en: "5 Terms That Unlock Exceptions & Debugging",
        },
        intro: {
          bn: "যে কোনো ক্র্যাশ রিপোর্ট কয়েক সেকেন্ডে পড়ে ফেলার জন্য এই ৫টি শব্দ জানতেই হবে।",
          en: "Master these five terms and every stack trace becomes a clear map to the bug.",
        },
        terms: [
          {
            term: "Stack Trace",
            meaning: {
              bn: "এক্সসেপশন কোথায় উঠেছে এবং কোন মেথড কাকে কল করে সেখানে পৌঁছেছে তার exact তালিকা ও লাইন নম্বর।",
              en: "The ordered list of active method calls and line numbers leading straight to the thrown exception.",
            },
          },
          {
            term: "Breakpoint",
            meaning: {
              bn: "কোডের একটি লাইনে লাল ডট — ডিবাগার ঠিক সেখানে থেমে তোমাকে সব ভ্যারিয়েবলের মান দেখতে দেয়।",
              en: "A marker that pauses execution so you can inspect variables, expressions, and the Call Stack live.",
            },
          },
          {
            term: "Guard Clause",
            meaning: {
              bn: "মেথডের একদম শুরুতেই ভুল ইনপুট পরীক্ষা করে দ্রুত রিটার্ন বা এক্সসেপশন ছুড়ে দেওয়া।",
              en: "An early precondition check at the top of a method that prevents invalid state from flowing deeper.",
            },
          },
          {
            term: "Exception Filter (`when`)",
            meaning: {
              bn: "`catch (Ex e) when (cond)` — শর্ত মিললেই কেবল স্ট্যাক আনওয়াইন্ড করে ধরে।",
              en: "A boolean predicate checked before entering a `catch` block, leaving the call stack intact when false.",
            },
          },
          {
            term: "Rethrow (`throw;`)",
            meaning: {
              bn: "লগ বা ক্লিনআপ করার পর মূল স্ট্যাক-ট্রেস নষ্ট না করে একই এক্সসেপশন উপরে পাঠিয়ে দেওয়া।",
              en: "Re-propagating the active exception without overwriting its original stack trace.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "ভুল পদ্ধতি: Pokemon Exception Handling (সব ধরে চুপ করে থাকা!)",
          en: "Anti-Pattern: Swallowing Every Error With `catch (Exception)`",
        },
        intro: {
          bn: "অনেকে ক্র্যাশ এড়াতে পুরো মেথডকে `try { ... } catch { return 0; }` দিয়ে ঢেকে দেয় — ফলে আসল বাগ নীরবে লুকিয়ে থাকে!",
          en: "Wrapping everything in an empty `catch` hides crashes today and turns them into corrupted data tomorrow.",
        },
        lang: "csharp",
        code: `int LoadDiscount(string rawPercent)
{
    try
    {
        return int.Parse(rawPercent);
    }
    catch (Exception)
    {
        return 0; // Silent lie! Did user enter "none", a typo, or did something crash?
    }
}

Console.WriteLine($"Discount: {LoadDiscount("fifty")}%");`,
        output: `Discount: 0%`,
        whyItFailed: [
          {
            bn: "`\"fifty\"` একটি ভুল ইনপুট, কিন্তু ফাংশন কোনো লগ বা সতর্কবার্তা ছাড়াই `0` ফেরত দিয়ে সবাইকে বিভ্রান্ত করছে!",
            en: "Invalid input disappears silently as `0%`—callers cannot distinguish a typo from zero discount.",
          },
          {
            bn: "অপ্রত্যাশিত `OutOfMemoryException` বা অন্য গুরুতর এরর হলেও সেটি নীরবে গায়েব হয়ে যেত।",
            en: "Blanket `catch (Exception)` swallows even unrelated bugs and makes root-cause analysis impossible.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: ডিবাগিং ওয়ার্কফ্লো — Breakpoint, Step & Watch",
            en: "Step 1: Systematic Debugging Workflow (Reproduce -> Breakpoint -> Watch)",
          },
          explain: {
            bn: "এই ছোট লুপে একটি সূক্ষ্ম **logic error** লুকিয়ে আছে: মোট গড় হিসাব করতে `sum / scores.Length` হওয়ার কথা, কিন্তু integer division-এ দশমিক হারিয়ে যায়!",
            en: "Spot the logic bug in this method without crashing: integer division silently truncates decimals.",
          },
          lang: "csharp",
          code: `int[] scores = [80, 85, 81];
int sum = 0;
for (int i = 0; i < scores.Length; i++)
    sum += scores[i];

// Place breakpoint here! Watch: sum = 246 (80+85+81)
// Now test a score whose sum isn't divisible by 3: 80+85+82 = 247
scores[2] = 82;
sum = 80 + 85 + 82;
double wrongAvg = sum / scores.Length;         // int / int = 82!
double exactAvg = (double)sum / scores.Length; // 82.33...

Console.WriteLine($"Wrong: {wrongAvg:F2} | Exact: {exactAvg:F2}");`,
          output: `Wrong: 82.00 | Exact: 82.33`,
          breakdown: [
            {
              bn: "Breakpoint বসিয়ে `sum` (`247`) ও `scores.Length` (`3`) Watch window-এ দেখলেই বোঝা যায় `247 / 3` আসলে integer division হয়ে `.33` কেটে ফেলেছে।",
              en: "Inspecting `sum` and `scores.Length` at a breakpoint instantly exposes why integer division truncated `.33`.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: নির্দিষ্ট `catch` + `finally` ক্লিনআপ",
            en: "Step 2: Targeted `catch` Blocks & Guaranteed `finally`",
          },
          explain: {
            bn: "শুধু প্রত্যাশিত এক্সসেপশন (`FormatException`, `OverflowException`) আলাদা করে ধরো ও পরিষ্কার বার্তা দাও।",
            en: "Handle specific recoverable failure types separately so each produces actionable feedback.",
          },
          lang: "csharp",
          code: `static int ParseAgeOrDefault(string text, int fallback)
{
    try
    {
        return checked(int.Parse(text));
    }
    catch (FormatException)
    {
        Console.WriteLine($"'{text}' is not a valid number.");
        return fallback;
    }
    catch (OverflowException)
    {
        Console.WriteLine($"'{text}' is outside the int range.");
        return fallback;
    }
    finally
    {
        Console.WriteLine("Parse attempt finished.");
    }
}

Console.WriteLine($"Result: {ParseAgeOrDefault("abc", 18)}");`,
          output: `'abc' is not a valid number.
Parse attempt finished.
Result: 18`,
          breakdown: [
            {
              bn: "বাস্তব কোডে `int.Parse`-এর বদলে `int.TryParse` ব্যবহার করবে; `try/catch` রাখো ফাইল/নেটওয়ার্ক/ডাটাবেস অপারেশনের জন্য!",
              en: "In production prefer `int.TryParse` for parsing; reserve `try/catch` for I/O, network, or external boundaries.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: `throw;` বনাম `throw ex;` — স্ট্যাক-ট্রেস প্রমাণ!",
            en: "Step 3: Proving `throw;` vs. `throw ex;` on the Stack Trace",
          },
          explain: {
            bn: "দেখো কীভাবে `throw;` মূল ক্র্যাশ মেথড (`InnerWork`) ধরে রাখে, অথচ `throw ex;` তা মুছে ফেলে।",
            en: "Compare the stack trace printed by bare `throw;` vs. `throw ex;` directly.",
          },
          lang: "csharp",
          code: `try
{
    MiddleSafe();
}
catch (InvalidOperationException ex)
{
    Console.WriteLine($"Safe rethrow kept InnerWork: {ex.StackTrace?.Contains("InnerWork")}");
}

static void InnerWork() => throw new InvalidOperationException("Disk full");

static void MiddleSafe()
{
    try
    {
        InnerWork();
    }
    catch (InvalidOperationException)
    {
        // Log locally, then preserve original stack trace!
        throw; // NEVER write: throw ex;
    }
}`,
          output: `Safe rethrow kept InnerWork: True`,
          breakdown: [
            {
              bn: "যদি উপরের লাইনে `throw ex;` লেখা হতো, তবে `ex.StackTrace` থেকে `InnerWork` মুছে গিয়ে আউটপুট আসত **`False`**!",
              en: "Replacing `throw;` with `throw ex;` wipes `InnerWork` from the trace, flipping the output to **`False`**.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: Guard Clauses + Exception Wrapping (`InnerException`)",
            en: "Step 4: Guard Clauses & Preserving `InnerException`",
          },
          explain: {
            bn: "যখন নিম্নস্তরের এররকে (যেমন `IOException`) ডোমেইন এক্সসেপশনে রূপান্তর করবে, তখন অবশ্যই মূল `ex`-কে `innerException` হিসেবে পাস করো।",
            en: "When translating a low-level exception into a domain exception, attach the original `ex` as `innerException` so no diagnostic context is lost.",
          },
          lang: "csharp",
          code: `static string ReadConfigName(string? rawName)
{
    ArgumentException.ThrowIfNullOrWhiteSpace(rawName);
    return rawName.Trim().ToUpperInvariant();
}

try
{
    Console.WriteLine(ReadConfigName("   "));
}
catch (ArgumentException ex)
{
    Console.WriteLine($"Guard caught: {ex.ParamName} -> {ex.Message}");
}`,
          output: `Guard caught: rawName -> The value cannot be an empty string or composed entirely of whitespace. (Parameter 'rawName')`,
          breakdown: [
            {
              bn: "`CallerArgumentExpression`-এর কারণে `rawName` নামটিও .NET নিজেই বার্তায় বসিয়ে দেয়!",
              en: "Guard helpers automatically capture the caller's parameter name via `[CallerArgumentExpression]`.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "এক্সসেপশন কীওয়ার্ড ও .NET 8 Guard কুইক রেফারেন্স",
          en: "Quick Reference: Exception Keywords & .NET 8 Guards",
        },
        items: [
          {
            symbol: "throw;",
            context: { bn: "catch ব্লকের ভেতরে", en: "Inside catch block" },
            meaning: {
              bn: "আসল স্ট্যাক-ট্রেস অক্ষত রেখে এক্সসেপশন উপরে পাঠায়।",
              en: "Rethrows the active exception while preserving the exact origin stack trace.",
            },
          },
          {
            symbol: "throw ex;",
            context: { bn: "এড়িয়ে চলো!", en: "Avoid!" },
            meaning: {
              bn: "স্ট্যাক-ট্রেস রিসেট করে আসল বাগের লাইন নম্বর মুছে ফেলে।",
              en: "Overwrites the stack trace so debugging points at the catch line instead of the bug.",
            },
          },
          {
            symbol: "finally",
            context: { bn: "ক্লিনআপ ব্লক", en: "Guaranteed cleanup" },
            meaning: {
              bn: "নরমাল রিটার্ন বা এক্সসেপশন — উভয় ক্ষেত্রেই নিশ্চিতভাবে চলে।",
              en: "Executes unconditionally whether `try` finishes, returns, or throws.",
            },
          },
          {
            symbol: "ThrowIfNull",
            context: { bn: ".NET 6+ Guard", en: ".NET 6+ Guard" },
            meaning: {
              bn: "`if (x is null) throw new ...`-এর পরিষ্কার এক-লাইনের প্রতিস্থাপন।",
              en: "Clean one-line null guard that automatically captures the argument name.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "catch (HttpRequestException ex) when (ex.StatusCode == HttpStatusCode.TooManyRequests)",
          type: "Exception Filter",
          value: "Conditional catch",
          explanation: {
            bn: "কেবল HTTP 429 এররের জন্য retry লজিক চালাতে দারুণ কার্যকর।",
            en: "Matches only 429 rate-limit failures without disturbing stack frames for other errors.",
          },
        },
        {
          expr: "ArgumentOutOfRangeException.ThrowIfNegative(qty);",
          type: "Guard Clause",
          value: "Throws if qty < 0",
          explanation: {
            bn: "প্যারামিটার নেগেটিভ হলেই শুরুতে পরিষ্কার মেসেজসহ এক্সসেপশন তোলে।",
            en: "Fails immediately with the parameter name and actual invalid value in the message.",
          },
        },
        {
          expr: "throw new OrderException(\"Failed\", ex);",
          type: "Exception Wrap",
          value: "Preserves InnerException",
          explanation: {
            bn: "উপরের লেয়ারে পরিষ্কার ডোমেইন বার্তা দেয় আর ভেতরে আসল টেকনিক্যাল এরর (`ex`) সংরক্ষণ করে।",
            en: "Adds business context while keeping the full root-cause `InnerException` chain intact.",
          },
        },
        {
          expr: "ex.StackTrace",
          type: "string?",
          value: "Method call frames",
          explanation: {
            bn: "সবচেয়ে উপরের লাইনটি হলো আসল ত্রুটির স্থান — উপর থেকে নিচে পড়ে বাগ ট্র্যাক করো।",
            en: "Read top-to-bottom: the topmost frame is where the fault happened; lower frames show who called it.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "এক্সসেপশন হ্যান্ডলিংয়ের ৩টি ভয়াবহ ফাঁদ",
        en: "3 Exception Handling Traps That Hide Real Bugs",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: `catch (Exception)` আগে লিখে নির্দিষ্ট `catch` অকেজো করা (`CS0160`)",
            en: "Trap 1: Ordering General `catch` Before Specific `catch` (`CS0160`)",
          },
          severity: "compile-error",
          lang: "csharp",
          incorrectCode: `try
{
    File.ReadAllText("missing.txt");
}
catch (Exception ex)
{
    Console.WriteLine(ex.Message);
}
catch (FileNotFoundException ex) // Unreachable!
{
    Console.WriteLine($"Missing: {ex.FileName}");
}`,
          errorOutput: `error CS0160: A previous catch clause already catches all exceptions of this or of a super type ('Exception')`,
          correctCode: `try
{
    File.ReadAllText("missing.txt");
}
catch (FileNotFoundException ex)
{
    Console.WriteLine($"Missing: {ex.FileName}");
}
catch (Exception ex)
{
    Console.WriteLine($"Unexpected: {ex.Message}");
}`,
          explanation: {
            bn: "C# প্রথম ম্যাচিং `catch` বেছে নেয় — তাই সবসময় ছোট/নির্দিষ্ট টাইপ থেকে বড়/সাধারণ টাইপের ক্রমে সাজাও।",
            en: "Always order `catch` blocks from most derived (specific) down to base (`Exception`).",
          },
        },
        {
          title: {
            bn: "Trap 2: `throw ex;` দিয়ে আসল লাইন নম্বর মুছে ফেলা",
            en: "Trap 2: Wiping the Stack Trace With `throw ex;`",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `void ServiceCall()
{
    try { RepositoryCall(); }
    catch (Exception ex)
    {
        Console.WriteLine("Logged error");
        throw ex; // RESETS stack trace to this line!
    }
}`,
          errorOutput: `Unhandled exception. System.InvalidOperationException: Query failed
   at ServiceCall()  // <-- Lost RepositoryCall() completely!`,
          correctCode: `void ServiceCall()
{
    try { RepositoryCall(); }
    catch (Exception)
    {
        Console.WriteLine("Logged error");
        throw; // Keeps RepositoryCall() at top of stack trace!
    }
}`,
          explanation: {
            bn: "`throw ex;` দেখলেই কোড রিভিউয়ে সাথে সাথে ফ্ল্যাগ করো! এটি প্রোডাকশন ইনভেস্টিগেশনের সবচেয়ে বড় শত্রু।",
            en: "Flag `throw ex;` in every code review—bare `throw;` preserves the real origin line.",
          },
        },
        {
          title: {
            bn: "Trap 3: `finally` ব্লকের ভেতর থেকে আরেকটি এক্সসেপশন তোলা",
            en: "Trap 3: Throwing From Inside `finally` (Hiding the Original Error)",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `try
{
    throw new InvalidOperationException("Real root cause");
}
finally
{
    // If cleanup throws unchecked, the original error is completely replaced!
    string? path = null;
    Console.WriteLine(path!.Length);
}`,
          errorOutput: `Unhandled exception. System.NullReferenceException: Object reference not set to an instance of an object.
// 'Real root cause' disappeared completely!`,
          correctCode: `string? path = null;
try
{
    throw new InvalidOperationException("Real root cause");
}
finally
{
    if (path is not null)
        Console.WriteLine(path.Length);
}`,
          explanation: {
            bn: "`finally` ব্লককে সবসময় সহজ, সংক্ষিপ্ত ও null-safe রাখো — কারণ সেখানে নতুন এরর উঠলে মূল এক্সসেপশন চিরতরে হারিয়ে যায়!",
            en: "Keep `finally` defensive and tiny; an exception thrown inside `finally` replaces the in-flight original exception.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "VS Code / Visual Studio ডিবাগিং রুটিন ও Global Exception Handling",
          en: "Pro Debugging Checklist & Global Handlers in .NET",
        },
        intro: {
          bn: "প্রতিটি লাইনে `try/catch` বসানো ক্লিন কোড নয় — কোথায় ধরা উচিত আর কোথায় নয় তা জানাই অভিজ্ঞতার পরিচয়।",
          en: "Professional codebases catch rarely and handle centrally—keeping business logic clean and readable.",
        },
        blocks: [
          {
            title: {
              bn: "১. Conditional Breakpoint",
              en: "1. Use Conditional Breakpoints on Loops",
            },
            body: {
              bn: "১০,০০০ আইটেমের লুপে বারবার `F5` চাপার বদলে ব্রেকপয়েন্টে রাইট-ক্লিক করে শর্ত দাও: `item.Id == 8421` — ডিবাগার কেবল ওই মুহূর্তেই থামবে!",
              en: "Instead of stepping through 10,000 loop iterations manually, set a breakpoint condition like `item.Id == 8421`.",
            },
          },
          {
            title: {
              bn: "২. কাস্টম এক্সসেপশনের ৩টি কনস্ট্রাক্টর প্যাটার্ন",
              en: "2. Clean Custom Exception Shape",
            },
            body: {
              bn: "নিজস্ব ডোমেইন এক্সসেপশনে সবসময় একটি `message` এবং একটি `message + innerException` কনস্ট্রাক্টর রাখো ও ক্লাসটি `sealed` করো।",
              en: "Mark domain exceptions `sealed` and always expose a constructor accepting `innerException` for clean wrapping.",
            },
            lang: "csharp",
            code: `public sealed class PaymentDeclinedException : Exception
{
    public PaymentDeclinedException(string message) : base(message) { }
    public PaymentDeclinedException(string message, Exception inner) : base(message, inner) { }
}`,
          },
        ],
        checklist: [
          {
            bn: "মেথডের শুরুতেই `ArgumentNullException.ThrowIfNull` / `ThrowIfNegative` দিয়ে ভ্যালিডেট করো।",
            en: "Use modern .NET guard clauses at public API boundaries.",
          },
          {
            bn: "কখনো খালি `catch { }` বা `throw ex;` লিখো না।",
            en: "Ban empty `catch { }` blocks and `throw ex;` during code review.",
          },
          {
            bn: "ফ্লো কন্ট্রোল (যেমন সাধারণ ইউজার ইনপুট বা খুঁজে না পাওয়া) এক্সসেপশন নয়, `TryParse` / `TryGetValue` দিয়ে করো।",
            en: "Use `Try*` methods for expected failures rather than exception-driven control flow.",
          },
          {
            bn: "বাগ ফিক্স করার আগে ডিবাগার দিয়ে root cause নিশ্চিত করো ও একটি রিগ্রেশন টেস্ট লেখো।",
            en: "Confirm root causes in the debugger and lock fixes with a unit test.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: `Withdraw` Guard + Custom Exception",
          en: "Mini Challenge: Safe `Withdraw` With Guard Clauses",
        },
        prompt: {
          bn: "একটি `Withdraw(decimal balance, decimal amount)` মেথড লেখো যা `balance < 0` বা `amount <= 0` হলে Guard Clause দিয়ে `ArgumentOutOfRangeException` তুলবে, আর `amount > balance` হলে কাস্টম `OverdraftException` তুলবে। তারপর `try/catch` দিয়ে `Withdraw(500m, 750m)` কল করে পরিষ্কার মেসেজ প্রিন্ট করো।",
          en: "Write `Withdraw(decimal balance, decimal amount)` using .NET 8 guard clauses for negative balance and non-positive amount, throwing a custom `OverdraftException` when `amount > balance`. Catch it cleanly and print the shortfall.",
        },
        hint: {
          bn: "`ArgumentOutOfRangeException.ThrowIfNegative(balance);` ও `ThrowIfNegativeOrZero(amount);` দিয়ে শুরু করো।",
          en: "Start with `ThrowIfNegative(balance)` and `ThrowIfNegativeOrZero(amount)` before checking `amount > balance`.",
        },
        lang: "csharp",
        sampleSolution: `try
{
    decimal remaining = Withdraw(500m, 750m);
    Console.WriteLine($"Remaining: {remaining:N2}");
}
catch (OverdraftException ex)
{
    Console.WriteLine($"Denied: {ex.Message}");
}

static decimal Withdraw(decimal balance, decimal amount)
{
    ArgumentOutOfRangeException.ThrowIfNegative(balance);
    ArgumentOutOfRangeException.ThrowIfNegativeOrZero(amount);

    if (amount > balance)
        throw new OverdraftException($"Insufficient funds. Short by {amount - balance:N2}");

    return balance - amount;
}

public sealed class OverdraftException(string message) : Exception(message);`,
      },
      nextBridge: {
        text: {
          bn: "এখন তুমি ক্র্যাশ ছাড়াই নিরাপদে এরর সামলাতে ও ডিবাগ করতে জানো। **কিন্তু হাজার হাজার ডেটা দ্রুত সার্চ, গ্রুপিং ও সাজিয়ে রাখার জন্য কোন কালেকশন (`List`, `Dictionary`, `HashSet`, `Stack`, `Queue`) বেছে নেবে, আর বড় প্রজেক্টকে `namespace` ও `.csproj`-এ কীভাবে ভাগ করবে?** চলো দেখি Tier 1-এর শেষ চ্যাপ্টারে!",
          en: "You can now guard invariants and diagnose runtime failures cleanly. **Next: which collection gives `O(1)` lookup instead of `O(n)` scanning, and how do namespaces and `.csproj` assemblies organize real solutions?** On to Lesson 10!",
        },
        nextSlug: "csharp-collections-namespaces",
        nextTitle: { bn: "Collections, Namespaces & .csproj", en: "Collections, Namespaces & .csproj" },
      },
    },
  },

  // =========================================================================
  // LESSON 10: Core Collections, Namespaces, Assemblies & .csproj
  // =========================================================================
  {
    slug: "csharp-collections-namespaces",
    stageId: 1,
    order: 10,
    csharpCurriculumTier: 1,
    codeMode: "csharp-only",
    title: {
      bn: "Core Collections (`List`, `Dictionary`, `HashSet`, `Stack`, `Queue`), Namespaces ও `.csproj`",
      en: "Core Collections (`List`, `Dictionary`, `HashSet`, `Stack`, `Queue`), Namespaces & `.csproj`",
    },
    shortTitle: {
      bn: "Collections & Namespaces",
      en: "Collections & Namespaces",
    },
    summary: {
      bn: "Big-O দেখে সঠিক কালেকশন (`List<T>`, `Dictionary<TKey,TValue>`, `HashSet<T>`, `Stack<T>`, `Queue<T>`) নির্বাচন করা এবং `namespace`, `using`, assembly (`.dll`) ও `.csproj` project reference দিয়ে বড় .NET সলিউশন সাজানো।",
      en: "Pick the right generic collection by Big-O (`List<T>`, `Dictionary<TKey,TValue>`, `HashSet<T>`, `Stack<T>`, `Queue<T>`) and structure multi-project .NET solutions with `namespace`, `using`, assemblies, and `.csproj` references.",
    },
    readMinutes: 15,
    difficulty: "Beginner",
    prerequisites: ["csharp-exceptions-debugging"],
    whyItMatters: {
      bn: "একটি ১,০০,০০০ ইউজারের লিস্টে `list.Contains(id)` করলে প্রতিবার পুরো লিস্ট স্ক্যান হয় (`O(n)`) — অথচ `HashSet<T>` বা `Dictionary<TKey,TValue>` একই কাজ গড়ে `O(1)`-এ করে! একইভাবে `namespace`, `using` ও `.csproj` ছাড়া ১০টি ফাইলের পরই প্রজেক্ট এলোমেলো হয়ে যায়।",
      en: "Calling `list.Contains(id)` inside a loop over 100,000 users explodes into `O(n²)` work, whereas `HashSet<T>` and `Dictionary<TKey, TValue>` answer in `O(1)` average time. Clean namespaces and `.csproj` project boundaries keep multi-project .NET solutions maintainable as they grow.",
    },
    mentalModel: {
      heading: {
        bn: "৫টি জেনেরিক কালেকশন = ৫টি ভিন্ন আলমারি, আর `namespace` vs `Assembly` হলো ঠিকানা বনাম বিল্ডিং",
        en: "5 Collections = 5 Storage Tools; `namespace` = Folder Address, Assembly = Compiled Building",
      },
      paragraphs: [
        {
          bn: "**`List<T>`** হলো ডাইনামিক অ্যারে (ইনডেক্স দিয়ে `O(1)` পড়া, শেষে `Add` গড়ে `O(1)`, কিন্তু `Contains` `O(n)`)। **`Dictionary<TKey,TValue>`** ও **`HashSet<T>`** ভেতরে হ্যাশ টেবিল ব্যবহার করে গড়ে **`O(1)`** সময়ে লুকআপ দেয় — পার্থক্য হলো `Dictionary` key->value জোড়া রাখে আর `HashSet` শুধু ইউনিক আইটেম রাখে।",
          en: "**`List<T>`** is a resizable contiguous array (`O(1)` index access, amortized `O(1)` append, `O(n)` search). **`Dictionary<TKey, TValue>`** and **`HashSet<T>`** use hash tables for **`O(1)` average lookup**—one maps keys to values, the other tracks unique membership.",
        },
        {
          bn: "অর্ডার-নির্ভর কাজের জন্য: **`Stack<T>`** হলো **LIFO** (Last-In, First-Out — Undo বা call stack), আর **`Queue<T>`** হলো **FIFO** (First-In, First-Out — প্রিন্টার বা টিকিট লাইন)। দুটোতেই `Push`/`Pop` বা `Enqueue`/`Dequeue` **`O(1)`**।",
          en: "For ordered workflows: **`Stack<T>`** is **LIFO** (Last-In, First-Out—undo history, backtracking) and **`Queue<T>`** is **FIFO** (First-In, First-Out—job scheduling, BFS). Push/pop and enqueue/dequeue all run in **`O(1)`**.",
        },
        {
          bn: "একটি **`namespace`** কেবল কোডের **যৌক্তিক ঠিকানা** (যেমন `Shop.Domain.Orders`) যাতে একই নামের ক্লাস একে অপরের সাথে সংঘর্ষ না করে — **`using`** তা সংক্ষিপ্ত করে। অপরদিকে একটি **Assembly** (`.dll` বা `.exe`) হলো একটি `.csproj` প্রজেক্টের **কম্পাইল করা ভৌত ফাইল**; অন্য প্রজেক্ট ব্যবহার করতে `.csproj`-এ `<ProjectReference>` যোগ করতে হয়।",
          en: "A **`namespace`** is a **logical naming boundary** (e.g., `Shop.Domain.Orders`) imported via **`using`**—it prevents class-name collisions. An **Assembly** (`.dll`/`.exe`) is the **physical compiled output** of a `.csproj` project, linked across projects using `<ProjectReference>`.",
        },
      ],
      analogy: {
        bn: "`List<T>` হলো লাইনে রাখা বই (নম্বর দিয়ে তাড়াতাড়ি মেলে, নাম খুঁজতে সব ঘাঁটতে হয়)। `Dictionary` হলো সূচিপত্র বা ফোনবুক (নাম বললেই সাথে সাথে মান!)। `HashSet` হলো ক্লাবের গেস্ট লিস্ট (ডুপ্লিকেট ঢোকে না)। `Stack` হলো প্লেটের স্তূপ (উপরেরটা আগে ওঠে), আর `Queue` হলো ব্যাংকের লাইন (আগে আসা ব্যক্তি আগে সেবা পায়)!",
        en: "`List<T>` is a numbered shelf (fast by index, slow to scan by name). `Dictionary` is a phonebook index (instant key lookup). `HashSet` is a bouncer's unique guest list. `Stack` is a pile of plates (top first). `Queue` is a checkout line (first in, first served).",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: ১,০০,০০০টি ইউজার আইডি থেকে তুমি ৫,০০০ বার চেক করছো আইডিটি ব্যান-লিস্টে আছে কি না। `List<int>` বনাম `HashSet<int>` — আনুমানিক কতগুলো অপারেশনের পার্থক্য হবে?",
        en: "Predict first: checking whether 5,000 IDs appear inside a ban-list of 100,000 IDs — roughly how many comparisons does `List<int>.Contains` do vs `HashSet<int>.Contains`?",
      },
      answer: {
        bn: "`List<int>.Contains` করতে পারে ~**৫০০,০০০,০০০** (৫০ কোটি!) স্ক্যান! অথচ `HashSet<int>.Contains` করবে গড়ে মাত্র ~**৫,০০০** হ্যাশ লুকআপ — প্রায় **১ লক্ষ গুণ কম কাজ**!",
        en: "`List<int>.Contains` can scan up to **500,000,000** elements (`O(m * n)`), whereas `HashSet<int>.Contains` performs roughly **5,000** average hash lookups (`O(m)`)-orders of magnitude faster!",
      },
    },
    visualizerId: "big-o",
    visualizerIntro: {
      bn: "স্লাইডার টেনে `n = 10` থেকে `n = 1000` বাড়াও! চোখে দেখো কেন `Dictionary`/`HashSet`-এর **`O(1)`** এবং `List.Contains`-এর **`O(n)`** বা নেস্টেড লুপের **`O(n²)`**-এর মধ্যে আকাশ-পাতাল পার্থক্য তৈরি হয়।",
      en: "Drag the `n` slider up to `1000` below to watch `O(1)` (`Dictionary`/`HashSet` lookup) stay flat while `O(n)` (`List.Contains`) climbs linearly and `O(n²)` explodes!",
    },
    codeExample: {
      title: {
        bn: "একসাথে ৫টি মূল Collection + File-Scoped `namespace`",
        en: "All 5 Core Generic Collections + File-Scoped `namespace`",
      },
      description: {
        bn: "বাস্তব উদাহরণে `List<T>`, `Dictionary<TKey,TValue>` (`TryGetValue`), `HashSet<T>`, `Stack<T>` ও `Queue<T>` — প্রতিটি নিরাপদ প্যাটার্নসহ।",
        en: "A runnable clinic-desk scenario showing `List<T>`, `Dictionary<TKey,TValue>` with safe `TryGetValue`, `HashSet<T>`, `Stack<T>` undo history, `Queue<T>` FIFO waiting line, and a file-scoped namespace.",
      },
      c: {
        code: `// This lesson focuses on C# generic collections, namespaces, and .csproj assemblies.
#include <stdio.h>
int main(void) {
    printf("Open the C# tab for the full runnable .NET example.\\n");
    return 0;
}`,
        note: {
          bn: "এই লেসনটি C#-কেন্দ্রিক (`csharp-only` মোডে C ট্যাব লুকানো থাকে)।",
          en: "This lesson is C#-focused (hidden under `csharp-only` mode).",
        },
        runCmd: "gcc note.c -o note && ./note",
      },
      rust: {
        code: `// This lesson focuses on C# generic collections, namespaces, and .csproj assemblies.
// Rust equivalents live in std::collections (Vec, HashMap, HashSet, VecDeque).
fn main() {
    println!("Open the C# tab for the full runnable .NET example.");
}`,
        note: {
          bn: "এই লেসনটি C#-কেন্দ্রিক (`csharp-only` মোডে Rust ট্যাব লুকানো থাকে)।",
          en: "This lesson is C#-focused (hidden under `csharp-only` mode).",
        },
        runCmd: "rustc note.rs && ./note",
      },
      csharp: {
        code: `using System.Collections.Generic;
using ClinicApp.Scheduling;

// 1. List<T>: ordered collection
List<string> doctors = ["Dr. Karim", "Dr. Nadia"];
doctors.Add("Dr. Hasan");

// 2. Dictionary<TKey, TValue>: O(1) lookup with TryGetValue
Dictionary<string, int> roomNumbers = new(StringComparer.OrdinalIgnoreCase)
{
    ["Dr. Karim"] = 201,
    ["Dr. Nadia"] = 204
};
bool found = roomNumbers.TryGetValue("dr. nadia", out int room);
Console.WriteLine($"Room found: {found} -> {room}");

// 3. HashSet<T>: unique membership (duplicates ignored)
HashSet<string> checkedIn = new(StringComparer.OrdinalIgnoreCase);
Console.WriteLine($"Add P-10 first: {checkedIn.Add("P-10")} | Add duplicate: {checkedIn.Add("p-10")}");

// 4. Queue<T>: FIFO waiting line
Queue<Ticket> waiting = new();
waiting.Enqueue(new Ticket("P-10", "Fever"));
waiting.Enqueue(new Ticket("P-11", "Checkup"));
Console.WriteLine($"Next patient (FIFO): {waiting.Dequeue().PatientId}");

// 5. Stack<T>: LIFO undo history
Stack<string> undo = new();
undo.Push("Booked P-10");
undo.Push("Assigned Room 204");
Console.WriteLine($"Undo last action (LIFO): {undo.Pop()}");

// Output:
// Room found: True -> 204
// Add P-10 first: True | Add duplicate: False
// Next patient (FIFO): P-10
// Undo last action (LIFO): Assigned Room 204

namespace ClinicApp.Scheduling;

public sealed record Ticket(string PatientId, string Reason);`,
        note: {
          bn: "`StringComparer.OrdinalIgnoreCase` দিলে `\"Dr. Nadia\"` আর `\"dr. nadia\"` একই key হিসেবে ম্যাচ করে। আর সবসময় `dict[key]`-এর বদলে **`TryGetValue`** ব্যবহার করো যাতে `KeyNotFoundException` না হয়!",
          en: "Passing `StringComparer.OrdinalIgnoreCase` prevents casing surprises, and `TryGetValue` avoids throwing `KeyNotFoundException` on missing keys.",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "সঠিক কালেকশন = ১০০x দ্রুত কোড", en: "Right collection = orders-of-magnitude speedup" },
        detail: {
          bn: "বারবার membership বা key-ভিত্তিক খোঁজার জন্য `List<T>` নয় — `HashSet<T>` বা `Dictionary<TKey, TValue>` (`O(1)`) নাও।",
          en: "Switch repeated `List<T>.Contains` scans to `HashSet<T>` or `Dictionary<TKey, TValue>` for `O(1)` average lookups.",
        },
      },
      {
        title: { bn: "নিরাপদ লুকআপ: `TryGetValue`, `TryPop`, `TryDequeue`", en: "Use safe `Try*` lookups everywhere" },
        detail: {
          bn: "খালি স্ট্যাক/কিউ থেকে `Pop()`/`Dequeue()` বা অনুপস্থিত key-তে `dict[key]` করলে এক্সসেপশন ওঠে — `Try*` ব্যবহার করো।",
          en: "Prefer `TryGetValue`, `TryPop`, and `TryDequeue` over indexers or `Pop`/`Dequeue` that throw when missing/empty.",
        },
      },
      {
        title: { bn: "`foreach` চলাকালীন কালেকশন বদলানো নিষেধ", en: "Never mutate a collection while enumerating it" },
        detail: {
          bn: "লুপের ভেতর `list.Remove(x)` করলে `InvalidOperationException` হয় — `RemoveAll` বা আলাদা লিস্ট ব্যবহার করো।",
          en: "Modifying a `List<T>` inside `foreach` throws `InvalidOperationException`; use `RemoveAll` or iterate a snapshot.",
        },
      },
      {
        title: { bn: "`namespace` যৌক্তিক, Assembly (`.csproj`) ভৌত", en: "`namespace` is logical; Assembly (`.csproj`) is physical" },
        detail: {
          bn: "ফাইল-স্কোপড `namespace MyApp.Domain;` ক্লিন রাখে, আর প্রজেক্টগুলোর নির্ভরতা `.csproj`-এর `<ProjectReference>` দিয়ে যুক্ত হয়।",
          en: "Use file-scoped namespaces inside projects and wire cross-project dependencies via `<ProjectReference>` in `.csproj`.",
        },
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "cs-col-q1",
        question: {
          bn: "তোমার অ্যাপে ৫ লক্ষ `Guid` ইউজার আইডি আছে এবং প্রতি HTTP রিকোয়েস্টে চেক করতে হয় একটি আইডি ব্লকলিস্টে আছে কি না। কোন কালেকশন সেরা?",
          en: "You store 500,000 blocked user `Guid`s and check membership on every HTTP request. Which collection is best?",
        },
        options: [
          { bn: "`List<Guid>` (`O(n)` স্ক্যান)", en: "`List<Guid>` (`O(n)` scan)" },
          { bn: "`HashSet<Guid>` (গড়ে `O(1)` লুকআপ ও ডুপ্লিকেট মুক্ত)", en: "`HashSet<Guid>` (`O(1)` average lookup, unique elements)" },
          { bn: "`Queue<Guid>` (`FIFO`)", en: "`Queue<Guid>` (`FIFO`)" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "কেবল ইউনিক আইটেম আছে কি না তা দ্রুত চেক করতে `HashSet<T>` সবচেয়ে উপযুক্ত — গড়ে `O(1)` সময়ে উত্তর দেয়।",
          en: "`HashSet<T>` is purpose-built for fast `O(1)` average unique membership checks.",
        },
      },
      {
        id: "cs-col-q2",
        question: {
          bn: "একটি টেক্সট এডিটরের **Undo** ফিচার (সর্বশেষ কাজটি আগে বাতিল হবে) এবং একটি **Print Spooler** (যে আগে এসেছে তার প্রিন্ট আগে হবে) — কোন দুটি কালেকশন ঠিক?",
          en: "Which pair correctly matches an editor **Undo** feature and a **Print Spooler**?",
        },
        options: [
          { bn: "Undo -> `Stack<T>` (LIFO), Print -> `Queue<T>` (FIFO)", en: "Undo -> `Stack<T>` (LIFO), Print -> `Queue<T>` (FIFO)" },
          { bn: "Undo -> `Queue<T>` (FIFO), Print -> `Stack<T>` (LIFO)", en: "Undo -> `Queue<T>` (FIFO), Print -> `Stack<T>` (LIFO)" },
          { bn: "দুটোতেই `HashSet<T>`", en: "`HashSet<T>` for both" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "Undo-তে সর্বশেষ অ্যাকশন সবার আগে ফেরত আসে (`Stack`, LIFO); প্রিন্ট লাইনে প্রথম জবটি আগে চলে (`Queue`, FIFO)।",
          en: "LIFO (`Stack<T>`) pops the most recent edit first; FIFO (`Queue<T>`) processes the earliest queued print job first.",
        },
      },
      {
        id: "cs-col-q3",
        question: {
          bn: "`Dictionary<string, decimal>` থেকে একটি `key` অনুপস্থিত থাকলে `prices[key]` কী করে?",
          en: "What happens when you read `prices[key]` on a `Dictionary<string, decimal>` for a missing key?",
        },
        options: [
          { bn: "`0m` ফেরত দেয়", en: "Returns `0m`" },
          { bn: "`KeyNotFoundException` ছুড়ে দেয় (তাই `TryGetValue` ব্যবহার করা নিরাপদ)", en: "Throws `KeyNotFoundException` (prefer `TryGetValue` instead)" },
          { bn: "`key`-টিকে নিজে থেকেই `0m` দিয়ে যোগ করে", en: "Silently inserts the key with `0m`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "সরাসরি ইনডেক্সার অনুপস্থিত key-তে ক্র্যাশ করে; নিরাপদে পড়তে `if (prices.TryGetValue(key, out var price))` লেখো।",
          en: "The dictionary indexer throws on missing keys; `TryGetValue` safely returns `false` without throwing.",
        },
      },
      {
        id: "cs-col-q4",
        question: {
          bn: "`foreach (var x in list)` লুপের ভেতরে `list.Remove(x)` চালালে কী ঘটবে?",
          en: "What happens if you call `list.Remove(x)` inside a `foreach (var x in list)` loop?",
        },
        options: [
          { bn: "চুপচাপ পরের আইটেমে চলে যাবে", en: "Silently skips to the next item" },
          { bn: "`InvalidOperationException: Collection was modified` ক্র্যাশ করবে", en: "Throws `InvalidOperationException: Collection was modified`" },
          { bn: "কম্পাইল এরর হবে", en: "Causes a compile error" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Enumeration চলাকালীন `List<T>`-এর অভ্যন্তরীণ version বদলে যাওয়ায় রানটাইমে এক্সসেপশন ওঠে। এর বদলে `list.RemoveAll(...)` ব্যবহার করো।",
          en: "The enumerator checks a version counter and throws if the list mutates mid-iteration; use `RemoveAll` or iterate backward with `for`.",
        },
      },
      {
        id: "cs-col-q5",
        question: {
          bn: "`App.Api.csproj` থেকে `App.Domain.csproj`-এর ক্লাসগুলো ব্যবহার করতে কী করতে হয়?",
          en: "To use classes defined in `App.Domain.csproj` from `App.Api.csproj`, what is required?",
        },
        options: [
          { bn: "শুধু `using App.Domain;` লিখলেই হয় — কোনো `.csproj` রেফারেন্স লাগে না", en: "Only writing `using App.Domain;` — no `.csproj` reference is needed" },
          { bn: "`dotnet add reference` দিয়ে `<ProjectReference>` যোগ করতে হয় **এবং** কোডে `using App.Domain;` (বা পুরো নাম) লিখতে হয়", en: "Add a `<ProjectReference>` (via `dotnet add reference`) **and** import the namespace with `using`" },
          { bn: "`App.Domain`-এর সব `.cs` ফাইল কপি করে `App.Api`-এ বসাতে হয়", en: "Copy all `.cs` files manually into `App.Api`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`using` শুধু নামের শর্টকাট দেয়; আসল অ্যাসেম্বলি (`.dll`) লিংক করতে `.csproj`-এ `<ProjectReference>` অবশ্যই থাকতে হবে!",
          en: "`using` only shortens type names; the compiler cannot see types from another assembly until `.csproj` references it.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Collections (C#)",
        author: "Microsoft Learn",
        section: { bn: "List<T>, Dictionary<K,V>, HashSet<T>, Stack<T>, Queue<T>", en: "List<T>, Dictionary<K,V>, HashSet<T>, Stack<T>, Queue<T>" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/collections",
      },
      {
        title: "Namespaces & using directives",
        author: "Microsoft Learn",
        section: { bn: "File-scoped namespaces & global using", en: "File-scoped namespaces & global using" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/namespaces",
      },
      {
        title: "Assemblies in .NET & .csproj references",
        author: "Microsoft Learn",
        section: { bn: "How projects compile into DLL assemblies", en: "How projects compile into DLL assemblies" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/standard/assembly/",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "Collections, Namespaces ও Assemblies-এর ৫টি মূল শব্দ",
          en: "5 Terms That Unlock .NET Collections & Solution Structure",
        },
        intro: {
          bn: "একক ফাইল থেকে মাল্টি-প্রজেক্ট .NET অ্যাপে ওঠার আগে এই ৫টি ধারণা পরিষ্কার করে নাও।",
          en: "These five terms bridge single-file exercises into real multi-project .NET solutions.",
        },
        terms: [
          {
            term: "Generic Collection (`<T>`)",
            meaning: {
              bn: "টাইপ-সেফ, boxing-মুক্ত কালেকশন (`List<int>`, `Dictionary<string, User>`) যা কম্পাইল টাইমেই ভুল টাইপ ধরে।",
              en: "Type-safe, zero-boxing container parameterized by `<T>` so invalid inserts fail at compile time.",
            },
          },
          {
            term: "Hash Table (`Dictionary` / `HashSet`)",
            meaning: {
              bn: "`GetHashCode()` ও `Equals()` ব্যবহার করে বাকেট খুঁজে গড়ে **`O(1)`** সময়ে লুকআপ দেয়।",
              en: "Buckets entries via `GetHashCode()` + `Equals()` to achieve `O(1)` average lookup and insertion.",
            },
          },
          {
            term: "File-Scoped Namespace",
            meaning: {
              bn: "C# 10+ এর `namespace App.Orders;` — পুরো ফাইলের বাড়তি `{}` ইনডেন্টেশন বাঁচায়।",
              en: "C# 10+ syntax (`namespace App.Orders;`) applying to the whole file without extra brace nesting.",
            },
          },
          {
            term: "Assembly (`.dll` / `.exe`)",
            meaning: {
              bn: "একটি `.csproj` কম্পাইল করলে যে ভৌত ডিপ্লয়েবল ফাইল তৈরি হয় — এটিই ভার্সনিং ও `internal`-এর সীমানা।",
              en: "The compiled `.dll`/`.exe` unit produced by a `.csproj`; defines versioning and `internal` visibility.",
            },
          },
          {
            term: "`.csproj` Reference",
            meaning: {
              bn: "`<ProjectReference>` (নিজের সলিউশনের প্রজেক্ট) ও `<PackageReference>` (NuGet লাইব্রেরি)।",
              en: "MSBuild dependency links: `<ProjectReference>` for local projects and `<PackageReference>` for NuGet packages.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "ভুল পদ্ধতি: নেস্টেড `List.Contains` লুপে `O(n²)` ধীরগতি!",
          en: "Anti-Pattern: `O(n²)` Duplicate Detection With `List<T>.Contains`",
        },
        intro: {
          bn: "ছোট টেস্ট ডেটায় (১০টা আইটেম) সবকিছু দ্রুত লাগে — কিন্তু ১০০,০০০ আইটেম এলেই `List.Contains` অ্যাপকে থামিয়ে দেয়!",
          en: "Everything feels instant with 10 test rows; at 100,000 rows, scanning a `List<T>` inside a loop crawls to a halt.",
        },
        lang: "csharp",
        code: `List<string> allEmails = ["a@x.com", "b@x.com", "a@x.com", "c@x.com"];
List<string> seen = [];
int checks = 0;

foreach (var email in allEmails)
{
    checks += seen.Count; // Linear scan through every seen item!
    if (!seen.Contains(email))
        seen.Add(email);
}

Console.WriteLine($"Unique: {seen.Count} | Approx scan steps: {checks}");`,
        output: `Unique: 3 | Approx scan steps: 6`,
        whyItFailed: [
          {
            bn: "৪টি আইটেমে মাত্র `6` ধাপ দেখালেও `n` বড় হলে ধাপের সংখ্যা `n * (n-1) / 2` — অর্থাৎ ১০০,০০০ আইটেমে প্রায় **৫ বিলিয়ন** তুলনা!",
            en: "Growth is quadratic: 4 items take 6 comparisons, while 100,000 items trigger nearly **5 billion** comparisons.",
          },
          {
            bn: "`HashSet<string>` ব্যবহার করলে প্রতিটি `Add` গড়ে `O(1)` — ১০০,০০০ আইটেমে মাত্র ~১০০,০০০ ধাপ!",
            en: "A `HashSet<string>` deduplicates the exact same input in `O(n)` total time (~100,000 ops).",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: Big-O চেক — `HashSet<T>` ও `Dictionary<K,V>` দিয়ে `O(1)` লুকআপ",
            en: "Step 1: Replace Linear Scans With `O(1)` `HashSet<T>` & `Dictionary<K,V>`",
          },
          explain: {
            bn: "একই সাথে ডুপ্লিকেট বাদ দাও ও ফ্রিকোয়েন্সি গুনো মাত্র একটি পাসেই (`O(n)`)!",
            en: "Count word frequencies and check duplicates in a single `O(n)` pass.",
          },
          lang: "csharp",
          code: `string[] tags = ["api", "sql", "api", "dotnet", "sql", "api"];
Dictionary<string, int> counts = new(StringComparer.OrdinalIgnoreCase);

foreach (var tag in tags)
{
    counts[tag] = counts.TryGetValue(tag, out int current) ? current + 1 : 1;
}

foreach (var (tag, count) in counts)
    Console.WriteLine($"{tag}: {count}");`,
          output: `api: 3
sql: 2
dotnet: 1`,
          breakdown: [
            {
              bn: "নতুন কী হলে `TryGetValue` দেয় `false` ও `current = 0`, তাই কাউন্ট `1` থেকে শুরু হয়।",
              en: "`TryGetValue` avoids double hashing vs. calling `ContainsKey` followed by `counts[tag]`.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: `List<T>` ক্যাপাসিটি ও নিরাপদ `RemoveAll`",
            en: "Step 2: Pre-Sizing `List<T>` & Safe Removal",
          },
          explain: {
            bn: "যদি আগে থেকেই জানো কত আইটেম আসবে, `new List<int>(capacity)` দিলে ভেতরের অ্যারে বারবার রিসাইজ করতে হয় না।",
            en: "Pre-sizing `List<T>` avoids repeated array reallocations and copies, and `RemoveAll` deletes safely in one pass.",
          },
          lang: "csharp",
          code: `List<int> readings = new(capacity: 5) { 12, -3, 25, -1, 40 };
int removed = readings.RemoveAll(value => value < 0);

Console.WriteLine($"Removed negatives: {removed}");
Console.WriteLine($"Remaining: {string.Join(", ", readings)}");`,
          output: `Removed negatives: 2
Remaining: 12, 25, 40`,
          breakdown: [
            {
              bn: "`RemoveAll` ইন-প্লেস `O(n)` সময়ে সব ম্যাচিং আইটেম সরিয়ে ফেলে কোনো `InvalidOperationException` ছাড়াই।",
              en: "`RemoveAll` compacts the backing array in a single `O(n)` pass without iterator invalidation.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: `Stack<T>` (Undo) ও `Queue<T>` (Job Pipeline) নিরাপদ `Try*` দিয়ে",
            en: "Step 3: Safe `Stack<T>` & `Queue<T>` Processing With `TryPop` / `TryDequeue`",
          },
          explain: {
            bn: "খালি স্ট্যাক বা কিউ থেকে আইটেম তোলার আগে `Count > 0` ও `Pop()` আলাদা না লিখে সরাসরি `while (queue.TryDequeue(...))` লেখো।",
            en: "Drain queues and stacks idiomatically with `TryDequeue` and `TryPop`—no empty-collection crashes possible.",
          },
          lang: "csharp",
          code: `Queue<string> jobs = new(["Resize", "Watermark", "Upload"]);
while (jobs.TryDequeue(out string? job))
    Console.WriteLine($"Processing: {job}");

Stack<string> history = new();
history.Push("Open");
history.Push("Edit");
Console.WriteLine($"Top peek: {history.Peek()}");
while (history.TryPop(out string? step))
    Console.WriteLine($"Undo: {step}");`,
          output: `Processing: Resize
Processing: Watermark
Processing: Upload
Top peek: Edit
Undo: Edit
Undo: Open`,
          breakdown: [
            {
              bn: "`Peek()` আইটেম সরায় না, শুধু উপরের মান দেখায়; `TryPop()` দেখে এবং সরিয়ে নেয়।",
              en: "`Peek()` inspects without removing; `TryPop()` safely checks and removes atomically in one step.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: Multi-Project `.csproj` + `namespace` আর্কিটেকচার",
            en: "Step 4: Organizing Multi-Project `.csproj` Solutions & Namespaces",
          },
          explain: {
            bn: "একটি বাস্তব .NET সলিউশন কীভাবে `Domain`, `Infrastructure`, ও `Api` প্রজেক্টে ভাগ থাকে তা নিচের CLI ও `.csproj` কাঠামোতে দেখো।",
            en: "See how real .NET solutions separate projects into distinct assemblies wired with `dotnet add reference`.",
          },
          lang: "csharp",
          code: `// CLI workflow to create a clean 2-project solution:
// dotnet new sln -n ShopApp
// dotnet new classlib -n ShopApp.Domain
// dotnet new console -n ShopApp.Cli
// dotnet sln add ShopApp.Domain ShopApp.Cli
// dotnet add ShopApp.Cli reference ShopApp.Domain

// Inside ShopApp.Cli/ShopApp.Cli.csproj:
// <ItemGroup>
//   <ProjectReference Include="..\\ShopApp.Domain\\ShopApp.Domain.csproj" />
// </ItemGroup>

// Inside ShopApp.Domain/Order.cs (file-scoped namespace):
// namespace ShopApp.Domain;
// public sealed record Order(string Id, decimal Total);

// Inside ShopApp.Cli/Program.cs:
// using ShopApp.Domain;
// Console.WriteLine(new Order("ORD-1", 499m));

Console.WriteLine("Order { Id = ORD-1, Total = 499 }");`,
          output: `Order { Id = ORD-1, Total = 499 }`,
          breakdown: [
            {
              bn: "মনে রাখবে: `ShopApp.Domain` আগে কম্পাইল হয়ে `ShopApp.Domain.dll` তৈরি হয়, তারপর `ShopApp.Cli` সেটি রেফারেন্স করে চলে!",
              en: "`ShopApp.Domain` compiles to its own `.dll` assembly first; `ShopApp.Cli` references that assembly at compile and runtime.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "৫টি কালেকশনের Big-O কুইক চিটশিট",
          en: "Big-O Cheat Sheet: Choosing the Right Collection",
        },
        items: [
          {
            symbol: "List<T>",
            context: { bn: "অর্ডার্ড / ইনডেক্স অ্যাক্সেস", en: "Ordered / indexed list" },
            meaning: {
              bn: "Index: `O(1)`, End Add: amortized `O(1)`, Contains/Remove middle: **`O(n)`**।",
              en: "Index: `O(1)`, Append: amortized `O(1)`, Contains/Middle remove: **`O(n)`**.",
            },
          },
          {
            symbol: "Dictionary<K,V>",
            context: { bn: "Key -> Value ম্যাপ", en: "Key -> Value lookup" },
            meaning: {
              bn: "Lookup/Add/Remove: গড়ে **`O(1)`**; অর্ডারের নিশ্চয়তা নেই (ইউজ করতে `TryGetValue`)।",
              en: "Lookup/Add/Remove: **`O(1)`** average; unordered. Prefer `TryGetValue`.",
            },
          },
          {
            symbol: "HashSet<T>",
            context: { bn: "ইউনিক সেট / membership", en: "Unique set / membership" },
            meaning: {
              bn: "Add/Contains/Remove: গড়ে **`O(1)`**; ডুপ্লিকেট বাদ দিতে ও `UnionWith`/`IntersectWith`-এ সেরা।",
              en: "Add/Contains/Remove: **`O(1)`** average; ideal for deduping and set algebra.",
            },
          },
          {
            symbol: "Stack<T> / Queue<T>",
            context: { bn: "LIFO বনাম FIFO", en: "LIFO vs. FIFO" },
            meaning: {
              bn: "`Push`/`Pop` ও `Enqueue`/`Dequeue`: সবগুলোই **`O(1)`**; নিরাপদ ভার্সন `TryPop`/`TryDequeue`।",
              en: "`Push`/`Pop` and `Enqueue`/`Dequeue` are **`O(1)`**; use `TryPop`/`TryDequeue`.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "dict.TryGetValue(key, out var val)",
          type: "bool",
          value: "O(1) safe lookup",
          explanation: {
            bn: "একবারই হ্যাশ লুকআপ করে — `ContainsKey` + `dict[key]`-এর চেয়ে দ্রুত ও নিরাপদ।",
            en: "Performs a single hash lookup and avoids `KeyNotFoundException` completely.",
          },
        },
        {
          expr: "new HashSet<string>(StringComparer.OrdinalIgnoreCase)",
          type: "HashSet<string>",
          value: "Case-insensitive O(1)",
          explanation: {
            bn: "`\"ADMIN\"` ও `\"admin\"` দুটোকেই একই মান ধরে — ইমেইল বা ট্যাগের জন্য অত্যন্ত জরুরি।",
            en: "Treats casing variants identically, avoiding locale bugs too (`OrdinalIgnoreCase`).",
          },
        },
        {
          expr: "global using App.Domain;",
          type: "C# 10+ directive",
          value: "Project-wide import",
          explanation: {
            bn: "একটি `GlobalUsings.cs` ফাইলে লিখলে পুরো প্রজেক্টের সব ফাইলে বারবার `using` লিখতে হয় না।",
            en: "Imports a namespace into every file in the compiling `.csproj` assembly.",
          },
        },
        {
          expr: "<ProjectReference Include=\"..\\Core\\Core.csproj\" />",
          type: "MSBuild XML",
          value: "Links local assembly",
          explanation: {
            bn: "একই সলিউশনের অন্য একটি প্রজেক্টের `public` টাইপ ব্যবহার করার অনুমোদন দেয়।",
            en: "Wires a compile-time and runtime dependency on another local `.csproj` assembly.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "কালেকশন ও নেমস্পেসের ৩টি কমন ভুল",
        en: "3 Collection & Namespace Mistakes to Avoid",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: `foreach` চলাকালীন `List<T>` থেকে আইটেম মুছা (`InvalidOperationException`)",
            en: "Trap 1: Removing Items From a `List<T>` Inside `foreach`",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `List<int> nums = [1, 2, 3, 4, 5];
foreach (var n in nums)
{
    if (n % 2 == 0)
        nums.Remove(n); // Modifies list during enumeration!
}`,
          errorOutput: `Unhandled exception. System.InvalidOperationException: Collection was modified; enumeration operation may not execute.`,
          correctCode: `List<int> nums = [1, 2, 3, 4, 5];
nums.RemoveAll(n => n % 2 == 0);
Console.WriteLine(string.Join(", ", nums)); // 1, 3, 5`,
          explanation: {
            bn: "`foreach` এনিউমারেটর ভার্সন চেক করে। ফিল্টার করে মুছতে `RemoveAll` সবচেয়ে দ্রুত ও নিরাপদ।",
            en: "`List<T>` forbids structural edits during `foreach`. Use `RemoveAll` for clean single-pass filtering.",
          },
        },
        {
          title: {
            bn: "Trap 2: `Dictionary` কী না দেখে `dict[key]` অ্যাক্সেস (`KeyNotFoundException`)",
            en: "Trap 2: Blind `dict[key]` Indexing on Missing Keys",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `var stock = new Dictionary<string, int> { ["Pen"] = 10 };
int qty = stock["Pencil"]; // Key does not exist!`,
          errorOutput: `Unhandled exception. System.Collections.Generic.KeyNotFoundException: The given key 'Pencil' was not present in the dictionary.`,
          correctCode: `var stock = new Dictionary<string, int> { ["Pen"] = 10 };
int qty = stock.TryGetValue("Pencil", out int found) ? found : 0;
Console.WriteLine($"Pencil stock: {qty}");`,
          explanation: {
            bn: "অজানা ইনপুট key-তে সরাসরি `[key]` লিখলে অ্যাপ ক্র্যাশ করে — `TryGetValue` বা `GetValueOrDefault` ব্যবহার করো।",
            en: "Use `TryGetValue` or `GetValueOrDefault` whenever a key might legitimately be absent.",
          },
        },
        {
          title: {
            bn: "Trap 3: একই নামের দুই ক্লাসের সংঘর্ষ (`CS0104` Ambiguous Reference)",
            en: "Trap 3: Ambiguous Type Name Across Two Namespaces (`CS0104`)",
          },
          severity: "compile-error",
          lang: "csharp",
          incorrectCode: `using System.Timers;
using System.Threading;

// Both System.Timers and System.Threading define a 'Timer' class!
var t = new Timer();`,
          errorOutput: `error CS0104: 'Timer' is an ambiguous reference between 'System.Threading.Timer' and 'System.Timers.Timer'`,
          correctCode: `using ThreadingTimer = System.Threading.Timer;

// Alias makes intent crystal clear!
var t = new ThreadingTimer(_ => { }, null, 0, 1000);`,
          explanation: {
            bn: "দুটি `using` নেমস্পেসে একই নামের টাইপ থাকলে `using Alias = Full.Namespace.Type;` দিয়ে পরিষ্কার করে দাও।",
            en: "Resolve namespace collisions cleanly with a `using` alias instead of long repetitive qualifications.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "Circular Project Reference ফাঁদ ও `.NET` Namespace Naming Standard",
          en: "Avoiding Circular References & .NET Namespace Conventions",
        },
        intro: {
          bn: "দুটি `.csproj` একে অপরকে রেফারেন্স করতে পারে না — এটাই ক্লিন লেয়ার্ড আর্কিটেকচারের প্রথম নিয়ম!",
          en: "MSBuild forbids circular project references (`A -> B -> A`), naturally encouraging clean one-way dependency graphs.",
        },
        blocks: [
          {
            title: {
              bn: "১. Clean Dependency Direction",
              en: "1. Keep Project Dependencies Strictly One-Way",
            },
            body: {
              bn: "`Api` -> `Application` -> `Domain` — `Domain` কখনোই `Api` বা ডাটাবেস প্রজেক্টকে রেফারেন্স করবে না। শেয়ার্ড টাইপ দরকার হলে সেটি `Domain`-এ রাখো।",
              en: "Point dependencies inward (`Api -> Application -> Domain`). Never make `Domain` depend on infrastructure or web layers.",
            },
          },
          {
            title: {
              bn: "২. Namespace ফোল্ডার কাঠামোর সাথে মেলাও",
              en: "2. Match Namespaces to Folder Paths",
            },
            body: {
              bn: "ফাইল যদি `src/Shop.Domain/Orders/Order.cs` হয়, তাহলে তার নেমস্পেস হোক `namespace Shop.Domain.Orders;` — এতে যেকোনো ডেভেলপার এক পলকে ফাইলটি খুঁজে পাবে।",
              en: "Mirror folder layout in namespace names (`Shop.Domain/Orders/Order.cs` -> `namespace Shop.Domain.Orders;`).",
            },
          },
        ],
        checklist: [
          {
            bn: "বড় লিস্টে বারবার `Contains` করার আগে সেটি কি `HashSet<T>` হওয়া উচিত তা ভেবে নাও।",
            en: "Convert lookup lists to `HashSet<T>` or `Dictionary<K,V>` before scanning inside loops.",
          },
          {
            bn: "সবসময় `TryGetValue`, `TryPop`, `TryDequeue` ব্যবহার করো।",
            en: "Default to `Try*` accessors on dictionaries, stacks, and queues.",
          },
          {
            bn: "কেস-ইনসেনসিটিভ স্ট্রিং key-এর জন্য `StringComparer.OrdinalIgnoreCase` দাও।",
            en: "Specify `StringComparer.Ordinal` or `OrdinalIgnoreCase` for string-keyed maps/sets.",
          },
          {
            bn: "প্রতিটি ফাইলে file-scoped `namespace` ব্যবহার করো এবং ফোল্ডার স্ট্রাকচারের সাথে মিল রাখো।",
            en: "Use file-scoped namespaces that mirror your project folder hierarchy.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: `O(n)` Duplicate Detector + Word Counter",
          en: "Mini Challenge: `O(n)` Duplicate Email Finder",
        },
        prompt: {
          bn: "একটি স্ট্রিং অ্যারে `emails` থেকে কেস-ইনসেনসিটিভভাবে ডুপ্লিকেট ইমেইলগুলো বের করে একটি `List<string>`-এ রাখো — সময়সীমা হতে হবে **`O(n)`** (নেস্টেড লুপ নয়!)।",
          en: "Given an array `emails`, return a `List<string>` of duplicate addresses (case-insensitive) in **`O(n)`** time without nested loops.",
        },
        hint: {
          bn: "একটি `HashSet<string>(StringComparer.OrdinalIgnoreCase)` তৈরি করো — `if (!seen.Add(email))` হলেই সেটি ডুপ্লিকেট!",
          en: "`HashSet<T>.Add` returns `false` when the element is already present—use that in a single pass!",
        },
        lang: "csharp",
        sampleSolution: `string[] emails = ["ali@example.com", "nina@example.com", "ALI@example.com", "tariq@example.com", "nina@example.com"];
var duplicates = FindDuplicates(emails);
Console.WriteLine($"Duplicates: {string.Join(", ", duplicates)}");

static List<string> FindDuplicates(string[] items)
{
    var seen = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
    var dupes = new HashSet<string>(StringComparer.OrdinalIgnoreCase);

    foreach (var item in items)
    {
        if (!seen.Add(item))
            dupes.Add(item);
    }

    return [.. dupes];
}`,
      },
      nextBridge: {
        text: {
          bn: "অভিনন্দন — তুমি **Tier 1 (C# OOP, Errors & Core Data Structures)** শেষ করেছো! তুমি ইতিমধ্যে `List<T>` আর `Dictionary<TKey, TValue>` ব্যবহার করেছো — **কিন্তু এই `<T>` জিনিসটা আসলে কীভাবে কাজ করে এবং কীভাবে নিজের টাইপ-সেফ জেনেরিক ক্লাস, কনস্ট্রেইন্ট (`where`) ও Variance (`in`/`out`) বানাবে?** চলো শুরু করি **Tier 2: Modern C#**!",
          en: "Congratulations—you completed **Tier 1 (C# OOP, Errors & Core Data Structures)**! You already used `List<T>` and `Dictionary<TKey, TValue>` — **now let's uncover how `<T>` works under the hood and build your own type-safe generic classes, constraints (`where`), and variance (`in`/`out`) in Tier 2: Modern C#!**",
        },
        nextSlug: "csharp-generics-variance",
        nextTitle: { bn: "Generics, Constraints ও Variance", en: "Generics, Constraints & Variance" },
      },
    },
  },
];
