import type { LessonData } from "@/types/content";

export const CSHARP_TIER2_B_LESSONS: LessonData[] = [
  // =========================================================================
  // LESSON 15: LINQ Mastery — Deferred Execution, Operators & IQueryable vs IEnumerable
  // =========================================================================
  {
    slug: "csharp-linq-mastery",
    stageId: 1,
    order: 15,
    csharpCurriculumTier: 2,
    codeMode: "csharp-only",
    title: {
      bn: "LINQ Mastery — Deferred Execution, Operators ও IQueryable বনাম IEnumerable",
      en: "LINQ Mastery — Deferred Execution, Operators & IQueryable vs. IEnumerable",
    },
    shortTitle: {
      bn: "LINQ & IQueryable",
      en: "LINQ & IQueryable",
    },
    summary: {
      bn: "Method (fluent) বনাম Query সিনট্যাক্স, `Where`/`Select`/`SelectMany`/`GroupBy`/`Join`/`OrderBy`/`Aggregate`, **deferred execution**, **multiple enumeration trap**, এবং **`IQueryable<T>` (Expression Trees -> SQL) বনাম `IEnumerable<T>` (in-memory)** গভীরভাবে শেখো।",
      en: "Master fluent method vs. query syntax, `Where`/`Select`/`SelectMany`/`GroupBy`/`Join`/`OrderBy`/`Aggregate`, deferred execution, the multiple-enumeration trap, and `IQueryable<T>` (Expression Trees to SQL) vs. in-memory `IEnumerable<T>`.",
    },
    readMinutes: 16,
    difficulty: "Intermediate",
    prerequisites: ["csharp-iterators-extensions"],
    whyItMatters: {
      bn: "আধুনিক .NET কোডবেসের প্রায় প্রতিটি সার্ভিস, রিপোর্টিং ইঞ্জিন এবং EF Core ডেটাবেস কোয়েরি LINQ-এর ওপর দাঁড়িয়ে আছে। কিন্তু Deferred Execution আর `IQueryable<T>` বনাম `IEnumerable<T>`-এর পার্থক্য না বুঝলে নিরীহ দেখতে এক লাইনের কোড প্রোডাকশনে পুরো ১০ লাখ রো র‍্যামে টেনে এনে সার্ভার ক্র্যাশ করাতে বা একই SQL কোয়েরি ৩ বার চালাতে পারে!",
      en: "Nearly every modern .NET service, reporting pipeline, and EF Core database query is written in LINQ. Without understanding deferred execution and `IQueryable<T>` vs. `IEnumerable<T>`, a single innocent-looking line can pull a million database rows into RAM or execute the same expensive query three times.",
    },
    mentalModel: {
      heading: {
        bn: "LINQ কোয়েরি কোনো ডেটা নয় — এটি একটি 'রেসিপি' (পাইপলাইন) যা `foreach` বা `.ToList()` না বলা পর্যন্ত রান হয় না",
        en: "A LINQ Query Is a Recipe (Pipeline), Not a Result—Nothing Runs Until You Pull From It",
      },
      paragraphs: [
        {
          bn: "**LINQ (Language Integrated Query)** তোমাকে দুটি রূপে একই কাজ লিখতে দেয়: SQL-এর মতো **Query Syntax** (`from ... where ... select ...`) এবং ডট-চেইনড **Method (Fluent) Syntax** (`.Where(...).Select(...)`)। কম্পাইলার আসলে সব Query Syntax-কে সরাসরি Method Syntax-এ রূপান্তর করে দেয়; আর `Take`, `FirstOrDefault`, `Aggregate`-এর মতো অনেক অপারেটর শুধু Method Syntax-এই পাওয়া যায়।",
          en: "**LINQ (Language Integrated Query)** offers two syntaxes for the exact same operations: SQL-like **Query Syntax** (`from ... where ... select ...`) and chained **Method (Fluent) Syntax** (`.Where(...).Select(...)`). The C# compiler literally translates query syntax into method calls during compilation, while operators like `Take`, `Any`, and `Aggregate` exist only in method syntax.",
        },
        {
          bn: "LINQ-এর সবচেয়ে বড় সুপারপাওয়ার হলো **Deferred Execution (বিলম্বিত নির্বাহ)**। তুমি যখন `var q = items.Where(...).Select(...);` লেখো, তখন একটি আইটেমও প্রসেস হয় না! তুমি কেবল একটি ইটারেটর পাইপলাইন জুড়ে রাখলে। যে মুহূর্তে `foreach`, `.ToList()`, `.Count()`, বা `.First()` দিয়ে ডেটা টানবে, ঠিক তখনই আইটেমগুলো একটার পর একটা (`yield`-এর মতো) পাইপ দিয়ে বয়ে যাবে — আর `.Take(2)` থাকলে বাকি আইটেমগুলোতে হাতও দেবে না!",
          en: "LINQ's superpower is **Deferred Execution**. Writing `var q = items.Where(...).Select(...);` processes zero items—it merely wires up a chain of lazy iterators. Only when a consumer pulls elements via `foreach`, `.ToList()`, `.Count()`, or `.First()` do items stream one by one through the pipeline, allowing operators like `.Take(2)` to stop early without touching the rest of the source.",
        },
        {
          bn: "শেষে সবচেয়ে গুরুত্বপূর্ণ পার্থক্য: **`IEnumerable<T>` বনাম `IQueryable<T>`**। `IEnumerable<T>.Where` নেয় একটি কম্পাইল করা ডেলিগেট `Func<T, bool>` যা **র‍্যামে (in-memory)** চলে। অন্যদিকে `IQueryable<T>.Where` নেয় একটি **`Expression<Func<T, bool>>`** — অর্থাৎ কোডের একটি ডেটা স্ট্রাকচার (Expression Tree)! EF Core-এর মতো প্রোভাইডার সেই ট্রি পড়ে SQL-এ (`WHERE Price > 100`) অনুবাদ করে সরাসরি ডেটাবেস সার্ভারে পাঠায়।",
          en: "Finally, distinguish **`IEnumerable<T>` vs. `IQueryable<T>`**. `IEnumerable<T>.Where` accepts a compiled delegate `Func<T, bool>` that executes **in memory**. `IQueryable<T>.Where` accepts an **`Expression<Func<T, bool>>`**—an inspectable Expression Tree of your lambda's AST! Providers like EF Core walk that tree and translate it into native SQL (`WHERE Price > 100`) executed directly on the database server.",
        },
      ],
      analogy: {
        bn: "`IEnumerable<T>`-এ ফিল্টার করা মানে গুদামের সব ১০ লাখ বাক্স ট্রাকে তুলে অফিসে এনে তারপর লাল বাক্স খোঁজা; আর `IQueryable<T>`-এ ফিল্টার করা মানে গুদাম ম্যানেজারকে একটি লিখিত স্লিপ (Expression Tree -> SQL) পাঠানো যাতে সে শুধু ৫টি লাল বাক্সই অফিসে পাঠায়!",
        en: "Filtering with `IEnumerable<T>` after loading a table is like shipping all 1,000,000 warehouse boxes to your desk just to pick out 5 red ones; `IQueryable<T>` sends a written order slip (Expression Tree -> SQL) so the warehouse only ships those 5 boxes.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: `var nums = new List<int> { 5, 15, 25 }; var big = nums.Where(n => n > 10); nums.Add(40); Console.WriteLine(string.Join(\", \", big));` — এখানে কি `40` প্রিন্ট হবে, নাকি `Where` লেখার সময়ই রেজাল্ট লক হয়ে গিয়েছিল?",
        en: "Predict first: `var nums = new List<int> { 5, 15, 25 }; var big = nums.Where(n => n > 10); nums.Add(40); Console.WriteLine(string.Join(\", \", big));` — Will `40` appear in the output, or was the result frozen when `Where` was called?",
      },
      answer: {
        bn: "**`15, 25, 40` প্রিন্ট হবে!** কারণ `nums.Where(...)` ডেটা কপি করেনি — শুধু একটি deferred কোয়েরি তৈরি করেছিল। `string.Join` যখন `big`-এর ওপর ইটারেট করে, ততক্ষণে `nums`-এ `40` যোগ হয়ে গেছে!",
        en: "It prints **`15, 25, 40`**! `Where(...)` deferred execution until `string.Join` enumerated `big`, by which time `40` was already in `nums`.",
      },
    },
    visualizerId: "csharp-linq-pipeline",
    visualizerIntro: {
      bn: "নিচের LINQ পাইপলাইন ভিজ্যুয়ালাইজারে `Deferred (Lazy yield pull)`, `Eager (.ToList() per step)`, এবং `Multiple Enumeration Trap` মোড বদলে `Next` চাপো। দেখো `Deferred` মোডে `Take(2)` কীভাবে মাত্র ৪টি আইটেম ছুঁয়েই (০টি মধ্যবর্তী লিস্ট বানিয়ে) থেমে যায়!",
      en: "Switch between `Deferred (Lazy yield pull)`, `Eager (.ToList() per step)`, and `Multiple Enumeration Trap` below and step through with `Next`. Watch how `Deferred` finishes `Take(2)` after touching only 4 items with 0 intermediate lists!",
    },
    codeExample: {
      title: {
        bn: "সম্পূর্ণ LINQ পাইপলাইন: `SelectMany`, `GroupBy`, `Join`, `OrderBy`, `Aggregate` ও Expression Tree",
        en: "Complete LINQ Pipeline: `SelectMany`, `GroupBy`, `Join`, `OrderBy`, `Aggregate` & Expression Trees",
      },
      description: {
        bn: "অর্ডার-আইটেম বিশ্লেষণ, কাস্টমার জয়েন, ক্যাটাগরি গ্রুপিং, ও `IQueryable` Expression Tree দেখানো একটি পূর্ণাঙ্গ .NET 8 উদাহরণ।",
        en: "A runnable .NET 8 example showcasing flattening (`SelectMany`), grouping, joining, aggregation, single materialization, and inspecting an `IQueryable<T>` Expression Tree.",
      },
      c: {
        code: `// This lesson focuses on C# LINQ pipelines and Expression Trees.
// In C, equivalent filtering/grouping requires manual loops and hash tables.
#include <stdio.h>
int main(void) {
    printf("Open the C# tab for the full runnable .NET LINQ example.\\n");
    return 0;
}`,
        note: {
          bn: "এই লেসনটি C#-কেন্দ্রিক (`csharp-only` মোডে C ট্যাব লুকানো থাকে)।",
          en: "This lesson is C#-focused (hidden under `csharp-only` mode).",
        },
        runCmd: "gcc note.c -o note && ./note",
      },
      rust: {
        code: `// This lesson focuses on C# LINQ pipelines and Expression Trees.
// Rust uses lazy Iterator adapters (.filter().map().take()) with zero-cost monomorphization.
fn main() {
    println!("Open the C# tab for the full runnable .NET LINQ example.");
}`,
        note: {
          bn: "এই লেসনটি C#-কেন্দ্রিক (`csharp-only` মোডে Rust ট্যাব লুকানো থাকে)।",
          en: "This lesson is C#-focused (hidden under `csharp-only` mode).",
        },
        runCmd: "rustc note.rs && ./note",
      },
      csharp: {
        code: `using System.Linq.Expressions;

var customers = new List<Customer>
{
    new(1, "Amina"),
    new(2, "Tariq"),
};

var orders = new List<Order>
{
    new(101, 1, [new LineItem("Book", 40m, 2), new LineItem("Pen", 5m, 4)]),
    new(102, 2, [new LineItem("Book", 40m, 1), new LineItem("Lamp", 60m, 1)]),
    new(103, 1, [new LineItem("Lamp", 60m, 2)]),
};

// 1. Join + SelectMany + GroupBy + OrderByDescending (Method syntax)
var categorySummary = orders
    .Join(customers, o => o.CustomerId, c => c.Id, (o, c) => new { c.Name, o.Items })
    .SelectMany(x => x.Items, (x, item) => new { x.Name, item.Category, Total = item.Price * item.Qty })
    .GroupBy(x => x.Category)
    .Select(g => new
    {
        Category = g.Key,
        Revenue = g.Sum(x => x.Total),
        Buyers = g.Select(x => x.Name).Distinct().Order().ToList()
    })
    .OrderByDescending(x => x.Revenue)
    .ToList(); // Materialize ONCE!

foreach (var row in categorySummary)
{
    Console.WriteLine($"{row.Category,-5} | Revenue: {row.Revenue,6:N2} | Buyers: {string.Join(", ", row.Buyers)}");
}

// 2. Aggregate: build a running summary cleanly
decimal grandTotal = categorySummary.Aggregate(0m, (acc, row) => acc + row.Revenue);
Console.WriteLine($"Grand Total: {grandTotal:N2}");

// 3. IQueryable<T> captures an Expression Tree instead of compiled IL
IQueryable<Order> queryable = orders.AsQueryable().Where(o => o.CustomerId == 1);
Console.WriteLine($"Expression Tree: {queryable.Expression}");

// Output:
// Lamp  | Revenue: 180.00 | Buyers: Amina, Tariq
// Book  | Revenue: 120.00 | Buyers: Amina, Tariq
// Pen   | Revenue:  20.00 | Buyers: Amina
// Grand Total: 320.00
// Expression Tree: System.Collections.Generic.List\`1[Order].Where(o => (o.CustomerId == 1))

public record Customer(int Id, string Name);
public record LineItem(string Category, decimal Price, int Qty);
public record Order(int Id, int CustomerId, List<LineItem> Items);`,
        note: {
          bn: "খেয়াল করো: `.ToList()` একদম শেষে একবার কল করা হয়েছে যাতে `foreach` এবং `Aggregate` দুটোই একই মেটেরিয়ালাইজড লিস্ট পড়ে—পাইপলাইন দুবার রান না হয়! আর `queryable.Expression` দেখিয়ে দেয় যে `IQueryable` তোমার ল্যাম্বডাকে ডেটা ট্রি হিসেবে ধরে রাখে।",
          en: "Notice `.ToList()` is called once at the end so both `foreach` and `Aggregate` read the same materialized list instead of recomputing the join/grouping twice. Meanwhile, `queryable.Expression` proves `IQueryable<T>` stores your predicate as an inspectable Expression Tree.",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "Query Syntax হলো Method Syntax-এর সিনট্যাক্টিক সুগার", en: "Query syntax compiles directly into method syntax" },
        detail: {
          bn: "জটিল `join` বা একাধিক `from` (`SelectMany`)-এ Query Syntax পড়া সহজ, তবে বেশিরভাগ প্রোডাকশন .NET কোডে Fluent Method Syntax প্রাধান্য পায়।",
          en: "Query syntax shines for multi-clause joins and `let` bindings, while fluent method syntax covers every operator (`Take`, `Any`, `Aggregate`, `Chunk`).",
        },
      },
      {
        title: { bn: "Deferred Execution মেমোরি ও CPU বাঁচায়, কিন্তু Multiple Enumeration-এ সাবধান", en: "Deferred execution saves work—until you enumerate twice" },
        detail: {
          bn: "`Where`, `Select`, `Skip`, `Take` লেজি; `ToList`, `ToArray`, `Count`, `First`, `Any` ইমিডিয়েট। একই `IEnumerable<T>` দুবার ইটারেট করলে পুরো পাইপলাইন দুবার চলে।",
          en: "Streaming operators (`Where`, `Select`, `Take`) are lazy; terminal operators (`ToList`, `Count`, `Any`) force execution immediately. Materialize once before multi-pass reads.",
        },
      },
      {
        title: { bn: "`SelectMany` নেস্টেড কালেকশন ফ্ল্যাট করে", en: "`SelectMany` flattens one-to-many hierarchies" },
        detail: {
          bn: "প্রতিটি `Order`-এর ভেতরে `List<LineItem>` থাকলে `Select` দেয় `IEnumerable<List<LineItem>>`, কিন্তু `SelectMany` সবগুলোকে এক সমতল `IEnumerable<LineItem>` স্ট্রিমে জুড়ে দেয়।",
          en: "Whereas `Select` yields nested sequences (`IEnumerable<List<LineItem>>`), `SelectMany` flattens them into one continuous stream.",
        },
      },
      {
        title: { bn: "`IQueryable<T>` = সার্ভারে SQL অনুবাদ, `IEnumerable<T>` = র‍্যামে C# কোড", en: "`IQueryable<T>` translates to SQL; `IEnumerable<T>` runs in RAM" },
        detail: {
          bn: "EF Core কোয়েরিতে সব `Where`/`OrderBy`/`Take`/`Select` প্রোজেকশন `IQueryable<T>` অবস্থাতেই শেষ করো — তারপর সবার শেষে `.ToListAsync()` ডাকো।",
          en: "Keep filtering, sorting, paging, and projections on `IQueryable<T>` so the database does the heavy lifting before materializing with `.ToListAsync()`.",
        },
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "cs-linq-q1",
        question: {
          bn: "নিচের কোন LINQ অপারেটরটি **Deferred (বিলম্বিত)** নয়, বরং কল করার সাথে সাথেই কোয়েরি চালিয়ে দেয়?",
          en: "Which of the following LINQ operators is **NOT** deferred and forces immediate execution when called?",
        },
        options: [
          { bn: "`Where`", en: "`Where`" },
          { bn: "`SelectMany`", en: "`SelectMany`" },
          { bn: "`Count()` / `ToList()`", en: "`Count()` / `ToList()`" },
          { bn: "`OrderBy`", en: "`OrderBy`" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "`Where`, `SelectMany`, এমনকি `OrderBy`-ও deferred (যদিও `OrderBy` ইটারেশন শুরু হলে সর্টিংয়ের জন্য সব এলিমেন্ট বাফার করে)। কিন্তু `Count()` ও `ToList()` সাথে সাথেই পুরো সিকোয়েন্স ইটারেট করে রেজাল্ট রিটার্ন করে।",
          en: "`Count()` and `ToList()` are eager terminal operators that immediately iterate the sequence and return a concrete scalar or list.",
        },
      },
      {
        id: "cs-linq-q2",
        question: {
          bn: "তোমার কাছে `List<Order>` আছে যেখানে প্রতিটি `Order`-এ `List<Item> Items` আছে। সব অর্ডারের সব `Item`-কে একটিমাত্র ফ্ল্যাট সিকোয়েন্সে পেতে কোন অপারেটর ব্যবহার করবে?",
          en: "Given `List<Order>` where each `Order` contains `List<Item> Items`, which operator produces a single flat sequence of every `Item`?",
        },
        options: [
          { bn: "`orders.Select(o => o.Items)`", en: "`orders.Select(o => o.Items)`" },
          { bn: "`orders.SelectMany(o => o.Items)`", en: "`orders.SelectMany(o => o.Items)`" },
          { bn: "`orders.GroupBy(o => o.Items)`", en: "`orders.GroupBy(o => o.Items)`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`Select` রিটার্ন করে `IEnumerable<List<Item>>` (লিস্টের ভেতর লিস্ট), আর `SelectMany` প্রতিটি অর্ডারের `Items` ফ্ল্যাট করে একটি `IEnumerable<Item>` দেয়।",
          en: "`SelectMany` projects each element to a sequence and flattens all resulting sequences into one `IEnumerable<Item>`.",
        },
      },
      {
        id: "cs-linq-q3",
        question: {
          bn: "একটি মেথড `IEnumerable<Product> items` নিয়ে প্রথমে `if (!items.Any()) return;` চেক করে, তারপর `Console.WriteLine(items.Count());` এবং শেষে `foreach (var p in items)` চালায়। এখানে বড় ঝুঁকি কী?",
          en: "A method accepts `IEnumerable<Product> items`, checks `if (!items.Any()) return;`, prints `items.Count()`, and then runs `foreach (var p in items)`. What is the risk?",
        },
        options: [
          { bn: "কম্পাইল এরর হবে কারণ `IEnumerable<T>` একবারের বেশি পড়া যায় না", en: "Compile error because `IEnumerable<T>` can only be read once" },
          { bn: "**Multiple Enumeration**: সোর্সটি যদি deferred LINQ কোয়েরি বা ফাইল/DB ইটারেটর হয়, তবে সেটি ৩ বার সম্পূর্ণ রান হবে", en: "**Multiple Enumeration**: if the caller passed a deferred query or streaming iterator, the entire pipeline executes 3 times" },
          { bn: "`Any()` সবসময় সব এলিমেন্ট ডিলিট করে দেয়", en: "`Any()` removes elements from the sequence" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "প্রতিটি টার্মিনাল অপারেটর (`Any`, `Count`, `foreach`) নতুন করে `GetEnumerator()` ডাকে। সমাধান: শুরুতে একবার `var list = items.ToList();` করে নেওয়া অথবা `IReadOnlyList<Product>` নেওয়া।",
          en: "Each consumer calls `GetEnumerator()` again, re-running filters, projections, or I/O. Materialize once or accept `IReadOnlyCollection<Product>`.",
        },
      },
      {
        id: "cs-linq-q4",
        question: {
          bn: "EF Core-এ `IEnumerable<User> users = db.Users; var active = users.Where(u => u.IsActive).Take(10).ToList();` লিখলে কী বিপর্যয় ঘটতে পারে?",
          en: "In EF Core, what disaster happens if you write `IEnumerable<User> users = db.Users; var active = users.Where(u => u.IsActive).Take(10).ToList();`?",
        },
        options: [
          { bn: "SQL-এ `WHERE IsActive = 1 LIMIT 10` চলবে", en: "The database executes `WHERE IsActive = 1 LIMIT 10`" },
          { bn: "`users` ভ্যারিয়েবলটি `IEnumerable<User>` হওয়ায় `Enumerable.Where` কল হবে — ফলে ডেটাবেস থেকে **সম্পূর্ণ `Users` টেবিল** র‍্যামে টেনে এনে তারপর C#-এ ফিল্টার করবে!", en: "Typing `users` as `IEnumerable<User>` binds to `Enumerable.Where` — pulling the **entire `Users` table** over the network into RAM before filtering in C#!" },
          { bn: "কিছুই রিটার্ন হবে না কারণ `DbSet<T>` `IEnumerable<T>` ইমপ্লিমেন্ট করে না", en: "It fails to compile because `DbSet<T>` does not implement `IEnumerable<T>`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`IQueryable<T>` নিজেই `IEnumerable<T>` থেকে ইনহেরিট করে। একবার `IEnumerable<T>`-এ আপকাস্ট করলে কম্পাইলার `Queryable.Where` (`Expression`) ছেড়ে `Enumerable.Where` (`Func`) বেছে নেয় — যা SQL-এ অনুবাদ হয় না!",
          en: "Upcasting an `IQueryable<T>` to `IEnumerable<T>` switches overload resolution from `Queryable.Where(Expression<...>)` to in-memory `Enumerable.Where(Func<...>)`, causing a full table scan.",
        },
      },
      {
        id: "cs-linq-q5",
        question: {
          bn: "`IQueryable<T>.Where(...)` কেন সাধারণ `Func<T, bool>` না নিয়ে `Expression<Func<T, bool>>` নেয়?",
          en: "Why does `IQueryable<T>.Where(...)` accept `Expression<Func<T, bool>>` instead of `Func<T, bool>`?",
        },
        options: [
          { bn: "`Expression` সবসময় র‍্যামে `Func`-এর চেয়ে ১০ গুণ দ্রুত চলে", en: "`Expression` always runs 10x faster in memory than `Func`" },
          { bn: "কারণ `Expression` ল্যাম্বডাকে একটি পাঠযোগ্য ডেটা ট্রি (AST) হিসেবে সংরক্ষণ করে, যা EF Core-এর মতো প্রোভাইডার পড়ে SQL বা অন্য কোয়েরি ভাষায় অনুবাদ করতে পারে", en: "Because `Expression` captures the lambda as an inspectable AST data structure that providers like EF Core can translate into SQL" },
          { bn: "কারণ `Func<T, bool>`-এ জেনেরিক ব্যবহার করা যায় না", en: "Because `Func<T, bool>` does not support generics" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "কম্পাইল করা `Func<T, bool>` হলো একটি ব্ল্যাক-বক্স IL মেথড—EF Core তার ভেতরে কী লেখা আছে তা দেখতে পায় না। কিন্তু `Expression<Func<T, bool>>` হলো একটি সিনট্যাক্স ট্রি (`u.Age > 18`), যা সহজেই `WHERE Age > 18`-এ রূপান্তর করা যায়।",
          en: "A compiled `Func` is opaque IL instructions. An `Expression` tree exposes nodes (`MemberAccess`, `GreaterThan`, `Constant`) that a query provider translates to SQL.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Language Integrated Query (LINQ) in C#",
        author: "Microsoft Learn",
        section: { bn: "Query vs. Method syntax & standard query operators", en: "Query vs. Method syntax & standard query operators" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/linq/",
      },
      {
        title: "Classification of Standard Query Operators by Manner of Execution",
        author: "Microsoft Learn",
        section: { bn: "Deferred streaming vs. deferred non-streaming vs. immediate execution", en: "Deferred streaming vs. deferred non-streaming vs. immediate execution" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/linq/standard-query-operators/",
      },
      {
        title: "Expression Trees (C#)",
        author: "Microsoft Learn",
        section: { bn: "How `Expression<Func<T, bool>>` powers `IQueryable<T>` providers", en: "How `Expression<Func<T, bool>>` powers `IQueryable<T>` providers" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/advanced-topics/expression-trees/",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "LINQ ও Query Pipeline-এর ৫টি মূল ধারণা",
          en: "5 Core Concepts Behind LINQ & Query Pipelines",
        },
        intro: {
          bn: "LINQ মুখস্থ করার জিনিস নয় — নিচের ৫টি স্তম্ভ বুঝলেই তুমি যেকোনো ডেটা ট্রান্সফর্মেশন এক নিঃশ্বাসে লিখতে পারবে।",
          en: "LINQ is not a list of methods to memorize—internalize these five building blocks and every operator clicks into place.",
        },
        terms: [
          {
            term: "Deferred Execution",
            meaning: {
              bn: "কোয়েরি তৈরি করার সময় নয়, বরং যখন ডেটা ইটারেট (`foreach` / `ToList`) করা হয় ঠিক তখনই এক্সিকিউট হওয়া।",
              en: "Evaluation is postponed until the sequence is actually enumerated (`foreach`, `ToList`, `Count`).",
            },
          },
          {
            term: "Streaming vs. Buffering",
            meaning: {
              bn: "`Where`/`Select` এক আইটেম পড়ে এক আইটেম দেয় (streaming); কিন্তু `OrderBy`/`GroupBy`-কে প্রথম আইটেম দেওয়ার আগে পুরো সোর্স বাফার করতে হয়।",
              en: "`Where`/`Select` yield one item at a time (streaming), whereas `OrderBy`/`GroupBy` must read all items into a buffer before yielding the first.",
            },
          },
          {
            term: "Projection (`Select`)",
            meaning: {
              bn: "একটি টাইপের আইটেমকে অন্য শেপে (যেমন ফুল Entity থেকে ছোট DTO-তে) রূপান্তর করা।",
              en: "Transforming each element into a new shape (for example, projecting a fat entity into a slim DTO).",
            },
          },
          {
            term: "Multiple Enumeration",
            meaning: {
              bn: "একই deferred `IEnumerable<T>`-কে একাধিকবার (`Count`, `Any`, `foreach`) চালিয়ে ফেলা, ফলে সোর্স বা ফিল্টার বারবার রান হয়।",
              en: "Iterating a deferred `IEnumerable<T>` more than once, accidentally re-executing expensive filters or I/O.",
            },
          },
          {
            term: "Expression Tree (`IQueryable<T>`)",
            meaning: {
              bn: "ল্যাম্বডা কোডকে কম্পাইল করা মেথড না বানিয়ে ডেটা ট্রি (AST) হিসেবে রাখা, যাতে EF Core সেটি SQL-এ অনুবাদ করতে পারে।",
              en: "Representing a lambda as an inspectable AST (`Expression<Func<...>>`) so remote providers can compile it to SQL.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "অদক্ষ পদ্ধতি: ম্যানুয়াল নেস্টেড লুপ ও মধ্যবর্তী লিস্টের জঙ্গল",
          en: "Anti-Pattern: Imperative Nested Loops & Accidental Intermediate Lists",
        },
        intro: {
          bn: "একটি অর্ডার তালিকা থেকে শুধু 'Paid' অর্ডারগুলো নিয়ে বড় থেকে ছোট সাজিয়ে সেরা ২টির কাস্টমার নাম বের করতে গিয়ে নতুনরা প্রচুর মধ্যবর্তী `List` আর জটিল লুপ বানিয়ে ফেলে — অথবা প্রতি ধাপে `.ToList()` ডেকে deferred execution-এর সুবিধাই নষ্ট করে!",
          en: "Filtering, sorting, and taking the top 2 paid orders often tempts beginners into chaining `.ToList()` after every step—allocating pointless intermediate lists and evaluating every single element eagerly.",
        },
        lang: "csharp",
        code: `int checkedCount = 0;
var scores = new[] { 5, 14, 8, 22, 19, 30 };

// Eager .ToList() at EVERY step ruins lazy short-circuiting!
var step1 = scores.Where(x => { checkedCount++; return x > 10; }).ToList();
var step2 = step1.Select(x => x * 2).ToList();
var top2 = step2.Take(2).ToList();

Console.WriteLine($"Top 2: {string.Join(", ", top2)} | Items checked: {checkedCount}");`,
        output: `Top 2: 28, 44 | Items checked: 6`,
        whyItFailed: [
          {
            bn: "আমাদের দরকার ছিল মাত্র ২টি আইটেম (`14` ও `22`), কিন্তু `step1`-এ `.ToList()` দেওয়ায় পাইপলাইন ৬টি আইটেমই চেক করেছে (`19` আর `30` অকারণে প্রসেস হয়েছে)।",
            en: "We only needed 2 matching items (`14` and `22`), yet calling `.ToList()` early forced `Where` and `Select` to evaluate all 6 items.",
          },
          {
            bn: "`step1`, `step2`, `top2` — তিনটি আলাদা `List<int>` হিপে অ্যালোকেট হয়েছে, যেখানে একটিই যথেষ্ট ছিল!",
            en: "Three separate `List<int>` buffers were allocated on the heap when only one final result was needed.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: Deferred Pipeline + Method বনাম Query Syntax",
            en: "Step 1: Lazy Deferred Pipeline & Method vs. Query Syntax",
          },
          explain: {
            bn: "মাঝখানের `.ToList()` সরিয়ে দাও! দেখো এবার `Take(2)` কীভাবে মাত্র ৪টি আইটেম দেখেই (`5, 14, 8, 22`) থেমে যায়, আর একই কোয়েরি Query Syntax-এ কেমন দেখায়।",
            en: "Remove the intermediate `.ToList()` calls so `Take(2)` short-circuits after inspecting only 4 elements, and compare equivalent Query syntax.",
          },
          lang: "csharp",
          code: `int checkedCount = 0;
var scores = new[] { 5, 14, 8, 22, 19, 30 };

// Method (Fluent) syntax - fully deferred until ToList() at the very end!
var fluentTop2 = scores
    .Where(x => { checkedCount++; return x > 10; })
    .Select(x => x * 2)
    .Take(2)
    .ToList();

// Equivalent Query comprehension syntax (compiler turns this into Where + Select!)
var querySyntax =
    (from x in scores
     where x > 10
     select x * 2).Take(2).ToList();

Console.WriteLine($"Fluent: {string.Join(", ", fluentTop2)} | Items checked: {checkedCount}");
Console.WriteLine($"Query:  {string.Join(", ", querySyntax)}");`,
          output: `Fluent: 28, 44 | Items checked: 4
Query:  28, 44`,
          breakdown: [
            {
              bn: "আইটেম `5` (বাদ), `14` (নেওয়া হলো #1 -> `28`), `8` (বাদ), `22` (নেওয়া হলো #2 -> `44`) — এরপর `Take(2)` স্টপ সিগন্যাল দেয়! `19` ও `30` কখনোই ছোঁয়া হয়নি।",
              en: "Items `5` (skip), `14` (#1 -> `28`), `8` (skip), `22` (#2 -> `44`) satisfy `Take(2)`, immediately stopping enumeration before `19` or `30`.",
            },
            {
              bn: "Query Syntax ও Method Syntax একই IL কোড তৈরি করে — পারফরম্যান্সে কোনো পার্থক্য নেই।",
              en: "Query syntax and method syntax compile to the exact same method calls with identical runtime cost.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: `SelectMany`, `GroupBy` ও `OrderBy`/`ThenBy`",
            en: "Step 2: Flattening (`SelectMany`), Grouping (`GroupBy`) & Multi-Key Sorting",
          },
          explain: {
            bn: "একটি ডিপার্টমেন্ট তালিকার ভেতরে কর্মীদের তালিকা ফ্ল্যাট করে রোল অনুযায়ী গ্রুপ ও মাল্টি-কী সর্ট করো।",
            en: "Flatten nested teams with `SelectMany`, group by role with `GroupBy`, and sort deterministically with `OrderByDescending` + `ThenBy`.",
          },
          lang: "csharp",
          code: `var teams = new[]
{
    new { Dept = "Core", Members = new[] { ("Amina", "Dev", 92), ("Rafi", "QA", 85) } },
    new { Dept = "Cloud", Members = new[] { ("Tariq", "Dev", 88), ("Nadia", "QA", 95) } },
};

var report = teams
    .SelectMany(t => t.Members, (t, m) => new { t.Dept, Name = m.Item1, Role = m.Item2, Score = m.Item3 })
    .GroupBy(x => x.Role)
    .Select(g => new
    {
        Role = g.Key,
        Avg = g.Average(x => x.Score),
        Top = g.OrderByDescending(x => x.Score).ThenBy(x => x.Name).First().Name
    })
    .OrderBy(r => r.Role);

foreach (var r in report)
    Console.WriteLine($"{r.Role}: Avg={r.Avg:F1}, Top={r.Top}");`,
          output: `Dev: Avg=90.0, Top=Amina
QA: Avg=90.0, Top=Nadia`,
          breakdown: [
            {
              bn: "`SelectMany` দুটি টিমের `Members` অ্যারে মিশিয়ে ৪ জন কর্মীর এক ফ্ল্যাট স্ট্রিম তৈরি করেছে।",
              en: "`SelectMany` flattens both `Members` arrays while preserving the parent `Dept` via its result selector.",
            },
            {
              bn: "`OrderByDescending(...).ThenBy(...)` টাই-ব্রেকার হিসেবে কাজ করে — দ্বিতীয়বার `OrderBy` দিলে প্রথম সর্ট মুছে যেত!",
              en: "Always chain secondary sort keys with `ThenBy`; calling `OrderBy` twice overwrites the primary ordering.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: `Join` ও `Aggregate` (কাস্টম ফোল্ড/রিডিউস)",
            en: "Step 3: Relational `Join` & Custom Reductions With `Aggregate`",
          },
          explain: {
            bn: "দুটি কালেকশনকে কী (ID) দিয়ে জোড়া দিতে `Join` (ভেতরে হ্যাশ-টেবিল বানায়, তাই $O(N+M)$!) এবং কাস্টম একত্রিত ফলাফল বানাতে `Aggregate` ব্যবহার করো।",
            en: "Use `Join` for hash-indexed $O(N + M)$ inner joins and `Aggregate` for custom stateful reductions.",
          },
          lang: "csharp",
          code: `var users = new[] { (Id: 1, Name: "Sadia"), (Id: 2, Name: "Nabil") };
var payments = new[] { (UserId: 1, Amount: 120m), (UserId: 2, Amount: 80m), (UserId: 1, Amount: 50m) };

var joined = payments.Join(
    users,
    p => p.UserId,
    u => u.Id,
    (p, u) => $"{u.Name}:{p.Amount}");

string csv = joined.Aggregate((acc, next) => $"{acc} | {next}");
Console.WriteLine(csv);`,
          output: `Sadia:120 | Nabil:80 | Sadia:50`,
          breakdown: [
            {
              bn: "LINQ `Join` ভেতরে `users`-এর ওপর একটি `Lookup` (hash table) তৈরি করে, তাই নেস্টেড লুপের $O(N \\times M)$-এর বদলে $O(N+M)$ সময়ে চলে।",
              en: "LINQ `Join` hashes the inner sequence into a lookup table, avoiding quadratic $O(N \\times M)$ nested scans.",
            },
            {
              bn: "খালি সিকোয়েন্সের ঝুঁকি এড়াতে বাস্তব কোডে seed ভ্যালুসহ `Aggregate(seed, ...)` ওভারলোডটি বেশি নিরাপদ।",
              en: "In production, prefer the seeded overload `Aggregate(seed, (acc, item) => ...)` so an empty sequence does not throw `InvalidOperationException`.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: `IQueryable<T>` বনাম `IEnumerable<T>` — হাতে-কলমে Expression Tree দেখা",
            en: "Step 4: `IQueryable<T>` vs. `IEnumerable<T>` — Inspecting the Expression Tree",
          },
          explain: {
            bn: "একই ল্যাম্বডা `p => p.Price >= 50` কীভাবে `Func` হলে কম্পাইল করা মেথড হয় আর `Expression` হলে ডেটা ট্রি (AST) হয় — নিজে চোখে দেখো!",
            en: "See the exact same lambda `p => p.Price >= 50` compiled as an opaque `Func` vs. captured as an inspectable `Expression` tree.",
          },
          lang: "csharp",
          code: `using System.Linq.Expressions;

Func<Item, bool> inMemoryDelegate = i => i.Price >= 50m;
Expression<Func<Item, bool>> queryTree = i => i.Price >= 50m;

var binary = (BinaryExpression)queryTree.Body;
Console.WriteLine($"Delegate target: {inMemoryDelegate.Method.Name}");
Console.WriteLine($"AST NodeType:    {binary.NodeType}");
Console.WriteLine($"AST Left/Right:  {binary.Left} | {binary.Right}");

public record Item(string Name, decimal Price);`,
          output: `Delegate target: <<Main>$>b__0_0
AST NodeType:    GreaterThanOrEqual
AST Left/Right:  i.Price | 50`,
          breakdown: [
            {
              bn: "`inMemoryDelegate` হলো একটি কম্পাইল করা মেথড — এর ভেতরে ঢুকে SQL বানানো সম্ভব নয়।",
              en: "`inMemoryDelegate` is already compiled IL; a database driver cannot inspect what it compares.",
            },
            {
              bn: "`queryTree.Body` থেকে সরাসরি `GreaterThanOrEqual`, `i.Price`, ও `50` পড়া যাচ্ছে! EF Core ঠিক এভাবেই `WHERE Price >= 50` SQL জেনারেট করে।",
              en: "Inspecting `queryTree.Body` reveals `GreaterThanOrEqual`, `i.Price`, and `50`—the exact metadata EF Core uses to emit `WHERE Price >= 50`.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "LINQ অপারেটর ও রিটার্ন টাইপ কুইক চিটশিট",
          en: "LINQ Operators & Execution Timing Cheat Sheet",
        },
        items: [
          {
            symbol: "Where / Select / Take",
            context: { bn: "Deferred + Streaming", en: "Deferred + Streaming" },
            meaning: {
              bn: "ইটারেট না করা পর্যন্ত চলে না; চললেও এক আইটেম পড়ে এক আইটেম দেয় ($O(1)$ অতিরিক্ত মেমোরি)।",
              en: "Lazy and streaming—pulls one element at a time with $O(1)$ extra memory.",
            },
          },
          {
            symbol: "OrderBy / GroupBy",
            context: { bn: "Deferred + Buffering", en: "Deferred + Buffering" },
            meaning: {
              bn: "ইটারেশন শুরু না হওয়া পর্যন্ত চলে না, কিন্তু প্রথম আইটেম দেওয়ার আগেই পুরো ইনপুট মেমোরিতে বাফার করে।",
              en: "Lazy to start, but buffers the entire input upon first `MoveNext()` to sort or bucket elements.",
            },
          },
          {
            symbol: "ToList / Count / First / Any",
            context: { bn: "Immediate (Materializer)", en: "Immediate (Materializer)" },
            meaning: {
              bn: "কল করার মুহূর্তেই পাইপলাইন এক্সিকিউট করে এবং চূড়ান্ত ভ্যালু বা কালেকশন ফিরিয়ে দেয়।",
              en: "Triggers execution immediately and returns a concrete scalar or materialized collection.",
            },
          },
          {
            symbol: "IQueryable<T>",
            context: { bn: "EF Core / Remote Provider", en: "EF Core / Remote Provider" },
            meaning: {
              bn: "`Expression<Func<...>>` গ্রহণ করে; প্রোভাইডার একে SQL/OData-এ অনুবাদ করে রিমোট সার্ভারে চালায়।",
              en: "Accepts `Expression<Func<...>>` so query providers can translate the pipeline into SQL remotely.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "orders.Any(o => o.Total > 500m)",
          type: "bool",
          value: "Short-circuits at first match",
          explanation: {
            bn: "অস্তিত্ব যাচাই করতে কখনো `Count() > 0` লিখো না — `Any()` প্রথম ম্যাচ পেলেই থেমে যায় ($O(1)$ best case)!",
            en: "Never write `Count() > 0` to test existence—`Any()` stops at the very first matching element.",
          },
        },
        {
          expr: "items.OrderBy(x => x.Dept).ThenByDescending(x => x.Salary)",
          type: "IOrderedEnumerable<T>",
          value: "Multi-key stable sort",
          explanation: {
            bn: "প্রথমে `Dept` অনুযায়ী সাজিয়ে, একই ডিপার্টমেন্টের ভেতরে `Salary` বড় থেকে ছোট সাজায়।",
            en: "Primary sort by `Dept`, breaking ties descending by `Salary`.",
          },
        },
        {
          expr: "db.Orders.Where(o => o.Status == \"Paid\").Select(o => o.Id)",
          type: "IQueryable<int>",
          value: "SQL: SELECT Id FROM Orders WHERE Status = 'Paid'",
          explanation: {
            bn: "`Select` প্রোজেকশন `IQueryable`-এ রাখায় পুরো টেবিলের সব কলাম নয়, শুধু `Id` কলাম ডেটাবেস থেকে আসে।",
            en: "Projecting on `IQueryable` fetches only the `Id` column over the wire instead of `SELECT *`.",
          },
        },
        {
          expr: "seq.SingleOrDefault(x => x.Id == id)",
          type: "T?",
          value: "0 -> null/default, 1 -> item, >1 -> throws",
          explanation: {
            bn: "ইউনিক আইডি খুঁজতে `SingleOrDefault` ডেটা-ডুপ্লিকেশন বাগ ধরতে সাহায্য করে; নন-ইউনিক ম্যাচে `FirstOrDefault` ব্যবহার করো।",
            en: "Use `SingleOrDefault` when duplicates represent a bug; use `FirstOrDefault` when multiple matches are expected.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "প্রোডাকশন LINQ কোডের ৩টি মারাত্মক ফাঁদ",
        en: "3 High-Impact LINQ Traps in Production Code",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: Multiple Enumeration — একই কোয়েরি অজান্তে ২–৩ বার চালানো",
            en: "Trap 1: Multiple Enumeration of a Deferred Query",
          },
          severity: "perf",
          lang: "csharp",
          incorrectCode: `int dbHits = 0;
IEnumerable<int> FetchIds()
{
    dbHits++;
    yield return 10;
    yield return 20;
}

var query = FetchIds().Where(id => id > 5);
if (query.Any())                        // Run #1!
{
    Console.WriteLine(query.Count());   // Run #2!
    foreach (var id in query)           // Run #3!
        Console.WriteLine(id);
}
Console.WriteLine($"Total hits: {dbHits}");`,
          errorOutput: `2
10
20
Total hits: 3`,
          correctCode: `// Materialize ONCE into a List/Array before multiple inspections!
var results = FetchIds().Where(id => id > 5).ToList();
if (results.Count > 0)
{
    Console.WriteLine(results.Count);
    foreach (var id in results)
        Console.WriteLine(id);
}
// Total hits: 1`,
          explanation: {
            bn: "প্রতিবার `Any()`, `Count()`, বা `foreach` ডাকলে deferred ইটারেটর শুরু থেকে আবার চলে। একবার `.ToList()` করে নিলে সোর্স মাত্র ১ বার রান হয় এবং `results.Count` হয় $O(1)$।",
            en: "Every terminal consumer restarts a deferred iterator from scratch. Materialize once with `.ToList()` or `.ToArray()` so `Count` is $O(1)$ and the source executes once.",
          },
        },
        {
          title: {
            bn: "Trap 2: `IQueryable<T>`-এ কাস্টম C# মেথড কল করে SQL অনুবাদ ভেঙে দেওয়া",
            en: "Trap 2: Calling an Untranslatable Local C# Method Inside `IQueryable<T>.Where`",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `bool IsVip(string email) => email.EndsWith("@corp.io", StringComparison.OrdinalIgnoreCase);

// Inside EF Core: db.Users is IQueryable<User>
var vips = db.Users
    .Where(u => IsVip(u.Email)) // EF Core cannot translate local method IsVip() to SQL!
    .ToList();`,
          errorOutput: `System.InvalidOperationException: The LINQ expression 'DbSet<User>().Where(u => IsVip(u.Email))' could not be translated. Either rewrite the query in a form that can be translated, or switch to client evaluation explicitly.`,
          correctCode: `// Keep SQL-translatable primitives inside IQueryable.Where:
var vips = db.Users
    .Where(u => u.Email.EndsWith("@corp.io"))
    .ToList();`,
          explanation: {
            bn: "SQL সার্ভার তোমার প্রাইভেট C# মেথড `IsVip` চেনে না! তাই `IQueryable`-এর ভেতরে সরাসরি অনুবাদযোগ্য প্রপার্টি ও স্ট্যান্ডার্ড মেথড (`StartsWith`, `EndsWith`, `Contains`, তুলনা অপারেটর) ব্যবহার করো।",
            en: "Database engines cannot execute arbitrary C# methods. Express filters using SQL-translatable operators (`==`, `>`, `StartsWith`, `EndsWith`, `Contains`) directly inside the `IQueryable` expression.",
          },
        },
        {
          title: {
            bn: "Trap 3: দুইবার `OrderBy` ডেকে প্রথম সর্টিং মুছে ফেলা",
            en: "Trap 3: Chaining `OrderBy` Twice Instead of `OrderBy` + `ThenBy`",
          },
          severity: "perf",
          lang: "csharp",
          incorrectCode: `var items = new[] { ("B", 1), ("A", 2), ("A", 1) };
// BUG: Second OrderBy completely discards sorting by Item1!
var wrong = items.OrderBy(x => x.Item1).OrderBy(x => x.Item2);
Console.WriteLine(string.Join(", ", wrong));`,
          errorOutput: `(B, 1), (A, 1), (A, 2)   // Primary sort by letter was lost!`,
          correctCode: `var items = new[] { ("B", 1), ("A", 2), ("A", 1) };
var right = items.OrderBy(x => x.Item1).ThenBy(x => x.Item2);
Console.WriteLine(string.Join(", ", right));
// Output: (A, 1), (A, 2), (B, 1)`,
          explanation: {
            bn: "দ্বিতীয় `OrderBy` পুরো সিকোয়েন্সকে নতুন করে সর্ট করে, আগের `OrderBy` সম্পূর্ণ বাতিল হয়ে যায় (এবং দুইবার $O(N \\log N)$ খরচ হয়)। সেকেন্ডারি কী-এর জন্য সবসময় `ThenBy` বা `ThenByDescending` ব্যবহার করো।",
            en: "Calling `OrderBy` a second time re-sorts the entire collection from scratch and discards the first key. Always use `ThenBy` / `ThenByDescending` for tie-breakers.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: ".NET 8/9 LINQ পারফরম্যান্স অপটিমাইজেশন ও আধুনিক অপারেটর",
          en: "Modern .NET LINQ Operators & Performance Internals",
        },
        intro: {
          bn: "সিনিয়র .NET ইঞ্জিনিয়াররা শুধু `Where`/`Select` নয়, আধুনিক `.NET 6–9` অপারেটর (`DistinctBy`, `Chunk`, `MaxBy`, `TryGetNonEnumeratedCount`) ব্যবহার করে কোড আরও পরিষ্কার ও দ্রুত করে তোলে।",
          en: "Modern .NET added high-value operators that replace awkward `GroupBy` hacks and avoid needless allocations.",
        },
        blocks: [
          {
            title: {
              bn: "১. `MaxBy`, `DistinctBy`, `Chunk` — আধুনিক .NET LINQ রত্ন",
              en: "1. `MaxBy`, `DistinctBy`, and `Chunk`",
            },
            body: {
              bn: "আগে সর্বোচ্চ বেতনের কর্মী খুঁজতে `OrderByDescending(...).First()` লেখা হতো ($O(N \\log N)$)! এখন `MaxBy` মাত্র এক পাসে $O(N)$ সময়ে উত্তর দেয়। আর ব্যাচ প্রসেসিংয়ের জন্য `Chunk(size)` অসাধারণ।",
              en: "`MaxBy` finds the winner in a single $O(N)$ pass instead of an $O(N \\log N)$ full sort, while `Chunk` batches streams cleanly for bulk APIs.",
            },
            lang: "csharp",
            code: `var staff = new[] { ("Amina", 120), ("Tariq", 150), ("Rafi", 150) };
var topEarner = staff.MaxBy(s => s.Item2); // O(N), no sorting!
var batches = Enumerable.Range(1, 5).Chunk(2); // [1,2], [3,4], [5]`,
          },
          {
            title: {
              bn: "২. `TryGetNonEnumeratedCount` দিয়ে শূন্য-খরচে কাউন্ট যাচাই",
              en: "2. Checking Length Safely With `TryGetNonEnumeratedCount`",
            },
            body: {
              bn: "তুমি যদি একটি `IEnumerable<T>`-এর সাইজ জানতে চাও কিন্তু deferred কোয়েরি রান করতে না চাও, তবে `TryGetNonEnumeratedCount` শুধু তখনই `true` দেয় যখন নিচে `List`/`Array`/`ICollection` থাকে।",
              en: "`Enumerable.TryGetNonEnumeratedCount` reads `.Count` in $O(1)$ if backed by an array or list, without triggering enumeration on a deferred stream.",
            },
            lang: "csharp",
            code: `void PreallocateHint<T>(IEnumerable<T> source)
{
    var list = source.TryGetNonEnumeratedCount(out int count)
        ? new List<T>(count)
        : new List<T>();
    list.AddRange(source);
}`,
          },
        ],
        checklist: [
          {
            bn: "অস্তিত্ব যাচাই করতে `Count() > 0` নয়, সবসময় `Any()` ব্যবহার করো।",
            en: "Use `Any()` instead of `Count() > 0` to check for non-empty sequences.",
          },
          {
            bn: "একই `IEnumerable<T>` একাধিকবার পড়ার আগে একবার `.ToList()` বা `.ToArray()` দিয়ে মেটেরিয়ালাইজ করো।",
            en: "Materialize deferred queries once before iterating or inspecting them multiple times.",
          },
          {
            bn: "EF Core-এ `Where`, `OrderBy`, `Skip`, `Take`, `Select` সব `IQueryable<T>`-এ রেখে শেষে একবার `ToListAsync()` ডাকো।",
            en: "Keep filtering, sorting, paging, and projections on `IQueryable<T>` until the final `ToListAsync()`.",
          },
          {
            bn: "সর্বোচ্চ/সর্বনিম্ন আইটেমের জন্য `OrderByDescending().First()`-এর বদলে $O(N)$ `MaxBy()`/`MinBy()` ব্যবহার করো।",
            en: "Prefer $O(N)$ `MaxBy`/`MinBy` over sorting the whole sequence just to take the first item.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: টপ ৩ অ্যাক্টিভ ক্যাটাগরি রিপোর্ট (সিঙ্গেল-মেটেরিয়ালাইজেশন)",
          en: "Mini Challenge: Top 3 Active Categories Report (Single Materialization)",
        },
        prompt: {
          bn: "`record Sale(string Category, decimal Amount, bool IsRefunded);` তালিকা থেকে শুধু নন-রিফান্ডেড সেল নিয়ে `Category` অনুযায়ী গ্রুপ করো, মোট `Amount` বের করো, বড় থেকে ছোট সাজিয়ে সেরা ৩টি ক্যাটাগরি একবারে মেটেরিয়ালাইজ করো এবং মোট রেভিনিউ প্রিন্ট করো।",
          en: "Given `record Sale(string Category, decimal Amount, bool IsRefunded);`, exclude refunded sales, group by `Category`, compute total revenue per category, take the top 3 descending, materialize once, and print each row plus the combined top-3 total.",
        },
        hint: {
          bn: "`Where(s => !s.IsRefunded)` -> `GroupBy` -> `Select` -> `OrderByDescending` -> `Take(3)` -> `ToList()` চেইন করে তারপর ওই লিস্ট থেকেই `Sum` বের করো।",
          en: "Chain `Where` -> `GroupBy` -> `Select` -> `OrderByDescending` -> `Take(3)` -> `ToList()`, then reuse that materialized list for both printing and summing.",
        },
        lang: "csharp",
        sampleSolution: `var sales = new List<Sale>
{
    new("Books", 120m, false),
    new("Books", 80m, false),
    new("Books", 50m, true),
    new("Hardware", 450m, false),
    new("Courses", 260m, false),
    new("Swag", 40m, false),
};

var top3 = sales
    .Where(s => !s.IsRefunded)
    .GroupBy(s => s.Category)
    .Select(g => new { Category = g.Key, Total = g.Sum(x => x.Amount) })
    .OrderByDescending(x => x.Total)
    .Take(3)
    .ToList();

foreach (var row in top3)
    Console.WriteLine($"{row.Category}: {row.Total:N2}");

Console.WriteLine($"Top 3 Combined: {top3.Sum(x => x.Total):N2}");

public record Sale(string Category, decimal Amount, bool IsRefunded);`,
      },
      nextBridge: {
        text: {
          bn: "তুমি এখন LINQ পাইপলাইন ও `IQueryable<T>`-এর ভেতরের মেকানিজম আয়ত্ত করেছো। **কিন্তু খেয়াল করেছো ওপরের উদাহরণে আমরা এক লাইনে `record Order(...)` লিখে কত সুন্দর ইমমিউটেবল ডেটা মডেল বানালাম?** চলো এবার শিখি Modern C#-এর `record`, `ValueTuple`, Pattern Matching আর C# 12 Collection Expressions!",
          en: "You now command LINQ pipelines and `IQueryable<T>` expression trees. **Notice how clean those one-line `record` types were for projections?** Next up: `record` & `record struct`, `ValueTuple` deconstruction, modern Pattern Matching, and C# 12 collection expressions!",
        },
        nextSlug: "csharp-modern-records-patterns",
        nextTitle: {
          bn: "Records, Tuples, Pattern Matching ও C# 12 Collections",
          en: "Records, Tuples, Pattern Matching & C# 12 Collections",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 16: Modern Records, Tuples, Pattern Matching & C# 12 Collection Expressions
  // =========================================================================
  {
    slug: "csharp-modern-records-patterns",
    stageId: 1,
    order: 16,
    csharpCurriculumTier: 2,
    codeMode: "csharp-only",
    title: {
      bn: "Records, Tuples, Pattern Matching ও C# 12 Collection Expressions",
      en: "Records, Tuples, Pattern Matching & C# 12 Collection Expressions",
    },
    shortTitle: {
      bn: "Records & Pattern Matching",
      en: "Records & Pattern Matching",
    },
    summary: {
      bn: "`record` ও `record struct`-এর value-based equality এবং `with` non-destructive mutation, `ValueTuple` ও deconstruction, আধুনিক `switch` expression (property/positional/relational/list patterns), এবং C# 12 collection expressions (`[1, 2, ..more]`) শেখো।",
      en: "Master `record` & `record struct` value-based equality and `with` non-destructive mutation, `ValueTuple` & deconstruction, expressive pattern matching (`switch` expressions, property/positional/relational/list patterns), and C# 12 collection expressions (`[1, 2, ..more]`).",
    },
    readMinutes: 15,
    difficulty: "Intermediate",
    prerequisites: ["csharp-linq-mastery"],
    whyItMatters: {
      bn: "পুরোনো C#-এ একটি সামান্য ইমমিউটেবল DTO লিখতে ৬০ লাইন `Equals`, `GetHashCode`, কনস্ট্রাক্টর ও `ToString` বয়লারপ্লেট লাগত, আর জটিল বিজনেস রুল লিখতে ১০ স্তরের `if/else` সিঁড়ি বানাতে হতো। আধুনিক C# 9–12-এর `record`, Pattern Matching ও Collection Expressions সেই কোডকে ৫–১০ লাইনের নিরাপদ, বাগ-মুক্ত ও এক্সপ্রেসিভ ডেটা মডেলে পরিণত করে।",
      en: "In older C#, an immutable DTO required 60 lines of boilerplate (`Equals`, `GetHashCode`, `ToString`), and business rules spiraled into fragile `if`/`else` ladders. Modern C# 9–12 replaces both with declarative `record`s, exhaustive pattern matching, and concise collection expressions.",
    },
    mentalModel: {
      heading: {
        bn: "ডেটাকে 'শনাক্তকরণ-ভিত্তিক' (`class`) না রেখে 'মান-ভিত্তিক' (`record`) করো, আর কন্ডিশনালকে ডেটার 'শেপ' দিয়ে মেলাও",
        en: "Model Data by Value (`record`) Instead of Identity (`class`), and Branch by Shape With Patterns",
      },
      paragraphs: [
        {
          bn: "একটি সাধারণ `class`-এর দুটি অবজেক্ট `new Money(100, \"BDT\") == new Money(100, \"BDT\")` করলে উত্তর আসে **`false`** — কারণ `class` রেফারেন্সের ঠিকানা (identity) তুলনা করে। কিন্তু একটি **`record`** (অর্থাৎ `record class`, হিপে থাকে) বা **`readonly record struct`** (স্ট্যাকে থাকে) কম্পাইলার দিয়ে স্বয়ংক্রিয়ভাবে **value-based equality** (`Equals`, `GetHashCode`, `==`, `!=`), সুন্দর `ToString()`, এবং `Deconstruct` জেনারেট করে — তাই দুটি `Money(100, \"BDT\")` সমান (`true`)!",
          en: "Two `class` instances with identical fields return **`false`** for `==` because classes compare Managed Heap identity. A **`record`** (`record class`, heap-allocated) or **`readonly record struct`** (stack-allocated) tells the compiler to synthesize **value-based equality** (`Equals`, `GetHashCode`, `==`, `!=`), readable `ToString()`, and `Deconstruct`—so two `Money(100, \"BDT\")` values compare equal (`true`).",
        },
        {
          bn: "ইমমিউটেবল ডেটা বদলাতে আমরা পুরোনো অবজেক্ট বিকৃত না করে **`with` expression** ব্যবহার করি (`var shipped = order with { Status = \"Shipped\" };`)। এটি কম্পাইলারের বানানো কপি মেথড দিয়ে একটি নতুন কপি তৈরি করে শুধু নির্দিষ্ট প্রপার্টিগুলো বদলে দেয় — পুরোনো `order` একদম অক্ষত থাকে!",
          en: "To evolve immutable data without mutating shared state, use a **`with` expression** (`var shipped = order with { Status = \"Shipped\" };`). It clones the record and overrides only the named properties, leaving the original instance untouched.",
        },
        {
          bn: "এর সাথে যুক্ত হয়েছে আধুনিক **Pattern Matching** এবং **C# 12 Collection Expressions**। `switch` expression এখন শুধু কনস্ট্যান্ট নয় — অবজেক্টের প্রপার্টি (`{ Status: \"Paid\", Amount: > 1000m }`), পজিশন (`Point(0, > 0)`), রেঞ্জ (`>= 18 and <= 65`), এমনকি অ্যারে/লিস্টের গঠনও (`[var first, .., var last]`) এক লাইনে ম্যাচ করতে পারে। আর C# 12-এ `[1, 2, ..more]` দিয়ে যেকোনো `int[]`, `List<int>`, বা `ReadOnlySpan<int>` অভিন্ন সিনট্যাক্সে তৈরি করা যায়!",
          en: "Pair records with modern **Pattern Matching** and **C# 12 Collection Expressions**. `switch` expressions inspect types, properties (`{ Status: \"Paid\", Amount: > 1000m }`), positions (`Point(0, > 0)`), relational ranges (`>= 18 and <= 65`), and sequence shapes (`[var first, .., var last]`). Meanwhile, C# 12 `[1, 2, ..more]` unifies creating arrays, `List<T>`, and `ReadOnlySpan<T>` with spread syntax.",
        },
      ],
      analogy: {
        bn: "একটি ১০০ টাকার নোট হলো `record`: দুটি আলাদা ১০০ টাকার নোটের সিরিয়াল নম্বর ভিন্ন হলেও মানের দিক থেকে তারা সমান! আর `with` হলো নোটের ফটোকপি করে শুধু তারিখ বদলে নতুন স্লিপ বানানো — আসল স্লিপে কলমের দাগ না দিয়ে।",
        en: "A `record` is like a currency amount: two $10 bills are different physical pieces of paper, yet interchangeable by value. A `with` expression is like photocopying a receipt with one corrected line while keeping the original intact.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: `record Tag(string Name, List<string> Labels);`। যদি লেখো `var a = new Tag(\"v1\", [\"api\"]); var b = a with { Name = \"v2\" }; b.Labels.Add(\"beta\");` — তাহলে `a.Labels.Count` কত হবে?",
        en: "Predict first: `record Tag(string Name, List<string> Labels);`. After `var a = new Tag(\"v1\", [\"api\"]); var b = a with { Name = \"v2\" }; b.Labels.Add(\"beta\");`, what is `a.Labels.Count`?",
      },
      answer: {
        bn: "**`2` হবে!** কারণ `with` এক্সপ্রেশন **shallow copy (অগভীর কপি)** করে — `a.Labels` ও `b.Labels` এখনো Heap-এর **একই `List<string>`** রেফারেন্স শেয়ার করছে! তাই ইমমিউটেবল রেকর্ডের ভেতরে `ImmutableArray<T>` বা `with` করার সময় নতুন লিস্ট (`[..a.Labels, \"beta\"]`) ব্যবহার করা নিরাপদ।",
        en: "It is **`2`**! A `with` expression performs a **shallow copy**, so `a.Labels` and `b.Labels` still reference the exact same mutable `List<string>` on the heap. Store immutable collections or replace the list (`[..a.Labels, \"beta\"]`).",
      },
    },
    visualizerId: "csharp-oop-heap",
    visualizerIntro: {
      bn: "নিচের Heap ভিজ্যুয়ালাইজার দিয়ে মনে করে দেখো রেফারেন্স শেয়ারিং কীভাবে কাজ করে: `record` নিজে একটি রেফারেন্স টাইপ হলেও `==` তুলনা করে ভ্যালু দিয়ে, আর `with` নতুন Heap অবজেক্ট তৈরি করে — তবে ভেতরের মিউটেবল ফিল্ডগুলো shallow-copy হয়ে একই রেফারেন্সে থেকে যায়!",
      en: "Use the Heap visualizer below to ground reference semantics: a `record` class still lives on the Managed Heap (while `record struct` lives inline), `==` compares field values instead of addresses, and `with` allocates a fresh shallow copy on the heap.",
    },
    codeExample: {
      title: {
        bn: "Records, `with`, Tuples, Pattern Matching ও C# 12 Collection Expressions একত্রে",
        en: "Records, `with`, Tuples, Pattern Matching & C# 12 Collection Expressions Together",
      },
      description: {
        bn: "একটি রিয়েল-ওয়ার্ল্ড পেমেন্ট রাউটিং ও ডিসকাউন্ট ইঞ্জিন যেখানে `record`, `readonly record struct`, `ValueTuple`, সব ধরনের Pattern Matching এবং C# 12 `[..spread]` ব্যবহার করা হয়েছে।",
        en: "A complete runnable .NET 8 / C# 12 pricing and routing engine showcasing `record`, `readonly record struct`, `ValueTuple` deconstruction, exhaustive pattern matching, and collection expressions.",
      },
      c: {
        code: `// This lesson focuses on C# records, tuples, pattern matching, and C# 12 collection expressions.
// In C, tagged unions require manual structs + enums + switch statements.
#include <stdio.h>
int main(void) {
    printf("Open the C# tab for the full runnable .NET 8 / C# 12 example.\\n");
    return 0;
}`,
        note: {
          bn: "এই লেসনটি C#-কেন্দ্রিক (`csharp-only` মোডে C ট্যাব লুকানো থাকে)।",
          en: "This lesson is C#-focused (hidden under `csharp-only` mode).",
        },
        runCmd: "gcc note.c -o note && ./note",
      },
      rust: {
        code: `// This lesson focuses on C# records, tuples, pattern matching, and C# 12 collection expressions.
// Rust offers similar ergonomics via #[derive(PartialEq, Clone)] structs and match expressions.
fn main() {
    println!("Open the C# tab for the full runnable .NET 8 / C# 12 example.");
}`,
        note: {
          bn: "এই লেসনটি C#-কেন্দ্রিক (`csharp-only` মোডে Rust ট্যাব লুকানো থাকে)।",
          en: "This lesson is C#-focused (hidden under `csharp-only` mode).",
        },
        runCmd: "rustc note.rs && ./note",
      },
      csharp: {
        code: `// 1. Value-based equality & non-destructive mutation with records
var p1 = new Money(500m, "BDT");
var p2 = new Money(500m, "BDT");
Console.WriteLine($"Value equal: {p1 == p2}"); // True!

var draft = new Order("ORD-9", "Pending", p1, ["KB", "Mouse"]);
var paid = draft with { Status = "Paid", Items = [..draft.Items, "Pad"] }; // C# 12 spread!

// 2. ValueTuple return + deconstruction
var (tier, discountPct) = EvaluateDiscount(paid);
Console.WriteLine($"{paid.Id} -> Tier: {tier}, Discount: {discountPct}%");
Console.WriteLine($"Items summary: {DescribeBasket(paid.Items)}");
Console.WriteLine($"Draft still intact: {draft.Status}, Count={draft.Items.Length}");

// Output:
// Value equal: True
// ORD-9 -> Tier: Standard, Discount: 5%
// Items summary: 3 items (first: KB, last: Pad)
// Draft still intact: Pending, Count=2

static (string Tier, int DiscountPct) EvaluateDiscount(Order order) => order switch
{
    { Status: "Paid", Total.Amount: >= 2000m } => ("VIP", 15),
    { Status: "Paid", Total.Amount: >= 500m and < 2000m } => ("Standard", 5),
    { Status: "Pending" } => ("Unpaid", 0),
    _ => ("None", 0),
};

static string DescribeBasket(string[] items) => items switch
{
    [] => "Empty",
    [var single] => $"1 item ({single})",
    [var first, .., var last] => $"{items.Length} items (first: {first}, last: {last})",
};

public readonly record struct Money(decimal Amount, string Currency);
public record Order(string Id, string Status, Money Total, string[] Items);`,
        note: {
          bn: "লক্ষ্য করো: `Money` একটি `readonly record struct` (হিপ অ্যালোকেশন ছাড়াই ভ্যালু ইকুয়ালিটি!), `paid = draft with { ... }` পুরোনো `draft`-কে না বদলেই নতুন অর্ডার বানিয়েছে, আর `[..draft.Items, \"Pad\"]` দিয়ে C# 12 স্টাইলে নতুন অ্যারে তৈরি হয়েছে।",
          en: "Notice `Money` is a `readonly record struct` (zero heap allocation + value equality), `with` keeps `draft` untouched, `[..draft.Items, \"Pad\"]` creates a fresh array via C# 12 spread, and both functions use expressive pattern matching.",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "`record` = রেফারেন্স টাইপ + ভ্যালু ইকুয়ালিটি; `readonly record struct` = স্ট্যাক ভ্যালু টাইপ", en: "`record` = heap reference type with value equality; `readonly record struct` = stack value type" },
        detail: {
          bn: "ছোট ভ্যালু অবজেক্টে (`Money`, `Point`, `DateRange`) `readonly record struct` এবং বড় DTO/ইভেন্ট/ডোমেইন মডেলে `record` (`record class`) ব্যবহার করো।",
          en: "Use `readonly record struct` for small value objects (`Money`, `Point`) and `record` (`record class`) for DTOs, events, and domain snapshots.",
        },
      },
      {
        title: { bn: "`with` এক্সপ্রেশন Shallow Copy করে", en: "`with` expressions perform a shallow copy" },
        detail: {
          bn: "ভেতরের প্রিমিটিভ বা `string` নিরাপদ, কিন্তু `List<T>`-এর মতো মিউটেবল কালেকশন থাকলে নতুন কালেকশন স্প্রেড (`[..old, item]`) বা `ImmutableArray<T>` ব্যবহার করো।",
          en: "Scalar fields copy cleanly, while mutable reference fields still alias the same object unless explicitly replaced or stored as immutable collections.",
        },
      },
      {
        title: { bn: "আধুনিক `switch` Expression-এ Exhaustiveness ও Pattern Composition", en: "Compose patterns declaratively in `switch` expressions" },
        detail: {
          bn: "Property (`{ Status: \"Paid\" }`), Relational (`>= 100 and < 500`), Positional (`Point(0, > 0)`), ও List (`[var head, .. var tail]`) প্যাটার্ন একসাথে মিলিয়ে জটিল রুল পড়া সহজ করো।",
          en: "Combine property, relational, logical (`and`/`or`/`not`), positional, and list patterns into concise, compiler-checked `switch` expressions.",
        },
      },
      {
        title: { bn: "C# 12 Collection Expressions (`[...]`) সব কালেকশনে এক সিনট্যাক্স", en: "C# 12 collection expressions (`[...]`) unify collection creation" },
        detail: {
          bn: "`int[] a = [1, 2]; List<int> b = [..a, 3]; ReadOnlySpan<int> s = [];` — টার্গেট টাইপ অনুযায়ী কম্পাইলার সবচেয়ে দক্ষ ইমপ্লিমেন্টেশন বেছে নেয়।",
          en: "The compiler lowers `[...]` and spread `..` to the optimal target representation—arrays, `List<T>`, `ImmutableArray<T>`, or stack-friendly `ReadOnlySpan<T>`.",
        },
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "cs-rec-q1",
        question: {
          bn: "`record User(string Name, int Age);` সম্পর্কে নিচের কোন বক্তব্যটি **সঠিক**?",
          en: "Which statement is **TRUE** about `record User(string Name, int Age);`?",
        },
        options: [
          { bn: "এটি একটি ভ্যালু টাইপ (`struct`) যা সবসময় স্ট্যাকে থাকে", en: "It is a value type (`struct`) always allocated on the stack" },
          { bn: "এটি একটি রেফারেন্স টাইপ (`class`), কিন্তু কম্পাইলার স্বয়ংক্রিয়ভাবে ভ্যালু-ভিত্তিক `Equals`, `GetHashCode`, `==`, `ToString`, ও `Deconstruct` জেনারেট করে", en: "It is a reference type (`class`) with compiler-synthesized value-based `Equals`, `GetHashCode`, `==`, `ToString`, and `Deconstruct`" },
          { bn: "এর প্রপার্টিগুলো সব `public set` (সর্বদা মিউটেবল) হয়", en: "Its positional properties default to mutable `public set`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`record` মানেই `record class` (হিপে রেফারেন্স টাইপ), যার পজিশনাল প্রপার্টিগুলো `{ get; init; }` হয় এবং সমতা যাচাই হয় মান দিয়ে! স্ট্যাকে চাইলে `readonly record struct` লিখতে হয়।",
          en: "A plain `record` is a `record class` with `{ get; init; }` positional properties and synthesized value equality.",
        },
      },
      {
        id: "cs-rec-q2",
        question: {
          bn: "একটি সাধারণ পজিশনাল `record struct Point(int X, int Y);` এবং `readonly record struct Point(int X, int Y);`-এর মূল পার্থক্য কী?",
          en: "What is the key difference between `record struct Point(int X, int Y);` and `readonly record struct Point(int X, int Y);`?",
        },
        options: [
          { bn: "কোনো পার্থক্য নেই, দুটোই সম্পূর্ণ ইমমিউটেবল", en: "No difference; both are completely immutable" },
          { bn: "শুধু `record struct`-এর প্রপার্টিগুলো ডিফল্টে **mutable** (`get; set;`), আর `readonly record struct`-এর প্রপার্টিগুলো **immutable** (`get; init;`)", en: "Plain `record struct` generates **mutable** `{ get; set; }` properties, whereas `readonly record struct` generates **immutable** `{ get; init; }` properties" },
          { bn: "`readonly record struct`-এ `with` ব্যবহার করা যায় না", en: "`readonly record struct` does not support `with` expressions" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "এটি C# 10-এর খুব পরিচিত একটি সূক্ষ্মতা (Jon Skeet ও Albahari দুজনেই সতর্ক করেছেন!): `record class` ডিফল্টে `init`-only, কিন্তু `record struct` ডিফল্টে মিউটেবল `set`! তাই ইমমিউটেবল ভ্যালু টাইপের জন্য প্রায় সবসময় `readonly record struct` লেখো।",
          en: "Unlike `record class`, positional `record struct` defaults to mutable `{ get; set; }` for tuple compatibility. Prefer `readonly record struct` for true immutability.",
        },
      },
      {
        id: "cs-rec-q3",
        question: {
          bn: "একটি `int[] nums = [10, 20, 30, 40];` অ্যারেতে `nums is [10, .. var mid, 40]` প্যাটার্ন ম্যাচ করলে কী হবে?",
          en: "When matching `int[] nums = [10, 20, 30, 40];` against `nums is [10, .. var mid, 40]`, what happens?",
        },
        options: [
          { bn: "`true` হবে এবং `mid` হবে `[20, 30]`", en: "Evaluates to `true` and captures `mid` as `[20, 30]`" },
          { bn: "`false` হবে কারণ `..` শুধু একটি এলিমেন্ট ম্যাচ করে", en: "Evaluates to `false` because `..` matches only one element" },
          { bn: "কম্পাইল এরর হবে", en: "Compile error" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "List pattern-এ স্লাইস প্যাটার্ন `..` শূন্য বা ততোধিক মধ্যবর্তী এলিমেন্ট ম্যাচ করে এবং `.. var mid` সেই স্লাইসটিকে নতুন অ্যারে/স্প্যান হিসেবে ক্যাপচার করে।",
          en: "The slice pattern `..` matches zero or more elements, and `.. var mid` slices out the matched middle elements (`[20, 30]`).",
        },
      },
      {
        id: "cs-rec-q4",
        question: {
          bn: "C# 12 collection expression `var xs = [1, 2, 3];` লিখলে কম্পাইলার কী বলবে?",
          en: "What happens if you write `var xs = [1, 2, 3];` in C# 12?",
        },
        options: [
          { bn: "এটি স্বয়ংক্রিয়ভাবে `List<int>` তৈরি করে", en: "It automatically infers `List<int>`" },
          { bn: "কম্পাইল এরর (`CS9176`) — collection expression-এর কোনো natural type নেই, তাই বাম পাশে স্পষ্ট টাইপ (`int[]`, `List<int>`, `ReadOnlySpan<int>`) দিতে হয়", en: "Compile error (`CS9176`) — collection expressions have no natural type and require an explicit target type (`int[]`, `List<int>`, `ReadOnlySpan<int>`)" },
          { bn: "এটি `object[]` তৈরি করে", en: "It infers `object[]`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Collection expression target-typed! তাই `int[] xs = [1, 2, 3];` বা `List<int> xs = [1, 2, 3];` অথবা মেথড আর্গুমেন্টে সরাসরি `[1, 2, 3]` পাস করতে হয়।",
          en: "Collection expressions are target-typed so the compiler can pick the most efficient representation for the destination type; `var` gives it no target type.",
        },
      },
      {
        id: "cs-rec-q5",
        question: {
          bn: "কাস্টম `class` বা `struct`-এ `var (lat, lng) = location;` ডি-কনস্ট্রাকশন চালু করতে কোন মেথডটি লিখতে হয়?",
          en: "Which method signature enables `var (lat, lng) = location;` deconstruction on a custom `class` or `struct`?",
        },
        options: [
          { bn: "`public (double, double) Unpack()`", en: "`public (double, double) Unpack()`" },
          { bn: "`public void Deconstruct(out double lat, out double lng)`", en: "`public void Deconstruct(out double lat, out double lng)`" },
          { bn: "`public static implicit operator Deconstruct(...)`", en: "`public static implicit operator Deconstruct(...)`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "C# কনভেনশন অনুযায়ী যেকোনো টাইপে `public void Deconstruct(out T1 a, out T2 b)` মেথড (এমনকি extension method হিসেবেও!) থাকলে তা `var (a, b) = obj;` এবং positional pattern matching সাপোর্ট করে!",
          en: "Declaring `public void Deconstruct(out T1 a, out T2 b)` (as an instance or extension method) unlocks both tuple-style deconstruction and positional patterns.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Records in C# (Reference)",
        author: "Microsoft Learn",
        section: { bn: "Positional syntax, value equality, `with` & `readonly record struct`", en: "Positional syntax, value equality, `with` & `readonly record struct`" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/record",
      },
      {
        title: "Pattern Matching Overview (C#)",
        author: "Microsoft Learn",
        section: { bn: "Switch expressions, property, positional, relational & list patterns", en: "Switch expressions, property, positional, relational & list patterns" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/functional/pattern-matching",
      },
      {
        title: "Collection Expressions (C# 12)",
        author: "Microsoft Learn",
        section: { bn: "Target-typed `[...]` syntax & spread element `..`", en: "Target-typed `[...]` syntax & spread element `..`" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/collection-expressions",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "Modern C# ডেটা মডেলিং ও Pattern Matching-এর ৫টি মূল শব্দ",
          en: "5 Terms That Unlock Records, Tuples & Pattern Matching",
        },
        intro: {
          bn: "ফাংশনাল-স্টাইল পরিষ্কার C# লিখতে এই ৫টি ধারণা তোমার দৈনন্দিন টুলকিট হয়ে যাবে।",
          en: "These five concepts form the backbone of clean, data-oriented modern C#.",
        },
        terms: [
          {
            term: "Value-Based Equality",
            meaning: {
              bn: "মেমোরির ঠিকানা নয়, বরং সব প্রপার্টির মান মিলে গেলে দুটি অবজেক্টকে সমান ধরা (`record` এটি স্বয়ংক্রিয়ভাবে দেয়)।",
              en: "Treating two instances as equal when their types and field values match, rather than sharing a memory address.",
            },
          },
          {
            term: "Non-Destructive Mutation (`with`)",
            meaning: {
              bn: "পুরোনো অবজেক্ট না বদলে তার একটি কপি বানিয়ে শুধু নির্দিষ্ট এক বা একাধিক প্রপার্টি আপডেট করা।",
              en: "Creating a modified copy of a record or struct via `with { Prop = val }` while leaving the original unchanged.",
            },
          },
          {
            term: "`ValueTuple` & `Deconstruct`",
            meaning: {
              bn: "হালকা স্ট্যাক-ভিত্তিক মাল্টিপল রিটার্ন ভ্যালু `(string Name, int Score)` এবং অবজেক্টকে একাধিক ভ্যারিয়েবলে ভেঙে নেওয়ার নিয়ম।",
              en: "Lightweight stack-allocated named tuples `(string Name, int Score)` and unpacking types via `var (a, b) = x;`.",
            },
          },
          {
            term: "Exhaustive `switch` Expression",
            meaning: {
              bn: "এমন একটি এক্সপ্রেশন যা সরাসরি মান রিটার্ন করে এবং কোনো সম্ভাব্য কেস বাদ পড়লে কম্পাইলার `CS8509` ওয়ার্নিং দেয়।",
              en: "An expression-bodied `switch` returning a value, with compiler warnings (`CS8509`) when cases are missing.",
            },
          },
          {
            term: "Collection Expression (`[..a, b]`)",
            meaning: {
              bn: "C# 12-এর আধুনিক সিনট্যাক্স যা `[]` এবং স্প্রেড অপারেটর `..` দিয়ে অ্যারে, লিস্ট ও স্প্যান তৈরি করে।",
              en: "C# 12 target-typed `[...]` syntax with spread (`..`) that works uniformly across arrays, lists, and spans.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "পুরোনো পদ্ধতি: ভারী বয়লারপ্লেট `class` ও নেস্টেড `if/else` সিঁড়ি",
          en: "Anti-Pattern: Boilerplate `class` Equality & Tangled `if`/`else` Chains",
        },
        intro: {
          bn: "নিচের কোডটি দেখো: দুটি একই ভ্যালুর `Coordinate` `class` সমান বলে মানছে না, আর কোয়াড্র্যান্ট চেক করতে লম্বা `if/else` লিখতে হয়েছে।",
          en: "Without records and patterns, two identical `Coordinate` objects fail `==`, and classifying them takes repetitive `if`/`else` branching.",
        },
        lang: "csharp",
        code: `public class Coordinate
{
    public int X { get; }
    public int Y { get; }
    public Coordinate(int x, int y) { X = x; Y = y; }
}

var a = new Coordinate(0, 5);
var b = new Coordinate(0, 5);

Console.WriteLine($"Equal? {a == b}"); // False: compares heap addresses!
Console.WriteLine(a.ToString());       // Just prints type name!`,
        output: `Equal? False
Coordinate`,
        whyItFailed: [
          {
            bn: "`a == b` রেফারেন্স তুলনা করায় দুটি `(0, 5)` পয়েন্টকে অসমান (`False`) দেখিয়েছে — ফলে `HashSet` বা `Dictionary`-এর কী হিসেবেও এটি অকেজো!",
            en: "Default reference equality makes `a == b` return `False`, breaking `Dictionary`/`HashSet` lookups unless you hand-write `Equals` and `GetHashCode`.",
          },
          {
            bn: "`ToString()` কোনো ডেটাই দেখায়নি — ডিবাগিং ও লগিংয়ে শুধু ক্লাসের নাম প্রিন্ট হয়েছে।",
            en: "The default `ToString()` prints only the type name, giving zero visibility during debugging.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: `record` ও `readonly record struct` + `with` এক্সপ্রেশন",
            en: "Step 1: `record`, `readonly record struct` & `with` Mutation",
          },
          explain: {
            bn: "এক লাইনে `readonly record struct` লিখলেই ভ্যালু ইকুয়ালিটি, সুন্দর `ToString()`, এবং `with` ক্লোনিং ফ্রি পাওয়া যায়!",
            en: "Replacing the verbose class with a single `readonly record struct` gives you value equality, clean `ToString()`, and `with` copying automatically.",
          },
          lang: "csharp",
          code: `var a = new Coordinate(0, 5);
var b = new Coordinate(0, 5);
var shifted = a with { X = 10 };

Console.WriteLine($"Equal? {a == b}");
Console.WriteLine($"a:       {a}");
Console.WriteLine($"shifted: {shifted}");

public readonly record struct Coordinate(int X, int Y);`,
          output: `Equal? True
a:       Coordinate { X = 0, Y = 5 }
shifted: Coordinate { X = 10, Y = 5 }`,
          breakdown: [
            {
              bn: "`a == b` এবার `True` কারণ `X` ও `Y` দুটোই সমান, এবং `GetHashCode()`-ও স্বয়ংক্রিয়ভাবে সামঞ্জস্যপূর্ণ।",
              en: "`a == b` is `True` and `GetHashCode()` matches, making `Coordinate` safe as a dictionary key.",
            },
            {
              bn: "`a with { X = 10 }` নতুন মান তৈরি করেছে, কিন্তু `a` এখনো `(0, 5)` রয়ে গেছে।",
              en: "`with` creates a fresh copy with `X = 10` while keeping `a` immutable.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: `ValueTuple` ও কাস্টম `Deconstruct`",
            en: "Step 2: Named `ValueTuple` Returns & `Deconstruct`",
          },
          explain: {
            bn: "একটি মেথড থেকে একাধিক নামযুক্ত মান ফেরাতে অযথা `out` প্যারামিটার বা ওয়ান-অফ ক্লাস না বানিয়ে `ValueTuple` ব্যবহার করো, আর পজিশনাল `record`-কে সরাসরি আনপ্যাক করো।",
            en: "Return multiple named values cleanly with `ValueTuple`, and unpack both tuples and positional records via deconstruction.",
          },
          lang: "csharp",
          code: `static (int Min, int Max, double Avg) Summarize(ReadOnlySpan<int> data)
{
    int min = data[0], max = data[0], sum = 0;
    foreach (int v in data)
    {
        if (v < min) min = v;
        if (v > max) max = v;
        sum += v;
    }
    return (min, max, (double)sum / data.Length);
}

var (min, max, avg) = Summarize([10, 25, 15, 30]);
var (x, y) = new Coordinate(3, 4); // Auto-generated Deconstruct!

Console.WriteLine($"Min={min}, Max={max}, Avg={avg:F1} | Point=({x},{y})");

public readonly record struct Coordinate(int X, int Y);`,
          output: `Min=10, Max=30, Avg=20.0 | Point=(3,4)`,
          breakdown: [
            {
              bn: "`Summarize([10, 25, 15, 30])` সরাসরি C# 12 collection expression-কে `ReadOnlySpan<int>` হিসেবে পাস করেছে — কোনো হিপ অ্যালোকেশন ছাড়াই!",
              en: "Passing `[10, 25, 15, 30]` to a `ReadOnlySpan<int>` parameter can avoid heap array allocation completely!",
            },
            {
              bn: "`(min, max, avg)` হলো নামযুক্ত `ValueTuple` — ডিসকার্ড করতে চাইলে `_` লিখতে পারো (`var (_, max, _) = ...`)।",
              en: "Named `ValueTuple` fields let callers access `.Min`/`.Max` or deconstruct directly, using `_` to discard unwanted values.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: Property, Positional ও Relational Pattern Matching",
            en: "Step 3: Property, Positional & Relational Patterns in `switch` Expressions",
          },
          explain: {
            bn: "পজিশনাল (`Coordinate(0, 0)`), রিলেশনাল (`> 0`, `< 0`), এবং লজিক্যাল (`and`/`or`/`not`) প্যাটার্ন মিলিয়ে এক্সপ্রেসিভ লজিক লেখো।",
            en: "Combine positional, relational, and property patterns in a single readable `switch` expression.",
          },
          lang: "csharp",
          code: `static string ClassifyPoint(Coordinate p) => p switch
{
    (0, 0) => "Origin",
    (0, _) => "Y-Axis",
    (_, 0) => "X-Axis",
    (> 0, > 0) => "Quadrant I",
    (< 0, > 0) => "Quadrant II",
    (< 0, < 0) => "Quadrant III",
    (> 0, < 0) => "Quadrant IV",
};

static string GradeBand(int score) => score switch
{
    < 0 or > 100 => "Invalid",
    >= 80 => "A+",
    >= 60 and < 80 => "B",
    _ => "C"
};

Console.WriteLine($"{ClassifyPoint(new(0, 5))} | {ClassifyPoint(new(-2, 4))} | {GradeBand(74)}");

public readonly record struct Coordinate(int X, int Y);`,
          output: `Y-Axis | Quadrant II | B`,
          breakdown: [
            {
              bn: "`(> 0, > 0)` পজিশনাল ও রিলেশনাল প্যাটার্ন একসাথে ব্যবহার করে `Coordinate.Deconstruct` কল করে `X` এবং `Y` যাচাই করেছে।",
              en: "`(> 0, > 0)` invokes `Deconstruct` and tests both coordinates relationally in one clean arm.",
            },
            {
              bn: "`< 0 or > 100` এবং `>= 60 and < 80` কোনো ডুপ্লিকেট ভ্যারিয়েবল নাম (`score >= 60 && score < 80`) ছাড়াই পরিষ্কার রেঞ্জ প্রকাশ করে।",
              en: "Pattern combinators (`and`, `or`, `not`) eliminate repeating the subject variable across range bounds.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: List Patterns ও C# 12 Collection Expressions (`[1, 2, ..more]`)",
            en: "Step 4: List Patterns & C# 12 Collection Expressions (`[1, 2, ..more]`)",
          },
          explain: {
            bn: "C# 12-এর `[..spread]` দিয়ে একাধিক কালেকশন জুড়ে নতুন লিস্ট/অ্যারে বানাও, আর List Pattern দিয়ে কমান্ড-লাইন আর্গুমেন্ট বা ডেটা সিকোয়েন্স পার্স করো!",
            en: "Merge collections cleanly with C# 12 spread `[..a, ..b]` and parse sequences declaratively with list patterns.",
          },
          lang: "csharp",
          code: `int[] core = [1, 2];
int[] extra = [4, 5];
List<int> combined = [..core, 3, ..extra]; // [1, 2, 3, 4, 5]

static string ParseCli(string[] args) => args switch
{
    [] => "Usage: app <cmd>",
    ["help"] or ["--help"] => "Showing help",
    ["deploy", var env, .. var flags] => $"Deploy to {env} ({flags.Length} flags)",
    _ => "Unknown command"
};

Console.WriteLine(string.Join("-", combined));
Console.WriteLine(ParseCli(["deploy", "prod", "--dry-run", "--verbose"]));`,
          output: `1-2-3-4-5
Deploy to prod (2 flags)`,
          breakdown: [
            {
              bn: "`[..core, 3, ..extra]` যেকোনো `IEnumerable`/অ্যারে/স্প্যান ছড়িয়ে (spread) নতুন `List<int>` তৈরি করেছে।",
              en: "`..` spreads elements from `core` and `extra` inline when constructing the target `List<int>`.",
            },
            {
              bn: "`[\"deploy\", var env, .. var flags]` ইনডেক্স বাউন্ড চেক (`args.Length >= 2`) এবং স্লাইসিং নিজেই নিরাপদভাবে করে দিয়েছে — `IndexOutOfRangeException`-এর কোনো সুযোগ নেই!",
              en: "List patterns handle length checks and sub-slicing safely, eliminating manual `args.Length` bounds checks.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "Modern C# প্যাটার্ন ও কালেকশন সিনট্যাক্স চিটশিট",
          en: "Modern C# Pattern & Collection Syntax Cheat Sheet",
        },
        items: [
          {
            symbol: "with { ... }",
            context: { bn: "Records & Structs", en: "Records & Structs" },
            meaning: {
              bn: "নন-ডেস্ট্রাক্টিভ শ্যালো কপি তৈরি করে শুধু উল্লেখ করা প্রপার্টিগুলোর নতুন মান বসায়।",
              en: "Creates a non-destructive shallow clone with specified properties updated.",
            },
          },
          {
            symbol: "_",
            context: { bn: "Discard pattern", en: "Discard pattern" },
            meaning: {
              bn: "`switch` expression-এ ডিফল্ট/ক্যাচ-অল আর্ম অথবা ডি-কনস্ট্রাকশনে অপ্রয়োজনীয় মান ফেলে দিতে ব্যবহৃত হয়।",
              en: "Matches any value as a catch-all arm in `switch`, or ignores an unused value during deconstruction.",
            },
          },
          {
            symbol: "..",
            context: { bn: "Slice pattern & Spread operator", en: "Slice pattern & Spread element" },
            meaning: {
              bn: "List pattern-এ `0+` আইটেম ম্যাচ করে; C# 12 collection expression-এ (`[..a, 9]`) অন্য কালেকশনের সব আইটেম ছড়িয়ে দেয়।",
              en: "Matches zero or more elements in list patterns, or spreads another collection's elements inside `[...]`.",
            },
          },
          {
            symbol: "is not null",
            context: { bn: "Negated constant pattern", en: "Negated constant pattern" },
            meaning: {
              bn: "নাল চেকের আধুনিক ও নিরাপদ রূপ — কাস্টম `!=` অপারেটর ওভারলোড বাইপাস করে সরাসরি রেফারেন্স নাল চেক করে।",
              en: "Safe null check that cannot be hijacked by an overloaded `!=` operator.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "record User(string Name, string Role);",
          type: "record class (Reference Type)",
          value: "Immutable init properties + value equality",
          explanation: {
            bn: "পজিশনাল প্রপার্টিগুলো `{ get; init; }` হয়; কম্পাইলার `Equals`, `GetHashCode`, `ToString`, `Deconstruct` ও `<Clone>$` বানিয়ে দেয়।",
            en: "Synthesizes `{ get; init; }` properties, value equality, `ToString`, `Deconstruct`, and a clone method for `with`.",
          },
        },
        {
          expr: "order is { Status: \"Paid\", Items.Length: > 0 }",
          type: "bool (Extended Property Pattern)",
          value: "True if non-null, Paid, and non-empty",
          explanation: {
            bn: "নেস্টেড প্রপার্টি (`Items.Length`) চেক করার আগে `order` এবং `Items` নাল কি না তা প্যাটার্ন নিজেই নিরাপদে যাচাই করে!",
            en: "Extended property patterns automatically perform null checks along `order` and `Items` before reading `Length`.",
          },
        },
        {
          expr: "ReadOnlySpan<int> empty = [];",
          type: "ReadOnlySpan<int>",
          value: "Zero-allocation empty span",
          explanation: {
            bn: "খালি কালেকশন বানাতে `new List<int>()` বা `Array.Empty<int>()`-এর বদলে পরিষ্কার `[]` ব্যবহার করা যায়।",
            en: "Target-typed `[]` replaces `Array.Empty<T>()` and `Enumerable.Empty<T>()` with optimal zero-allocation lowering.",
          },
        },
        {
          expr: "var (first, _, last) = (10, 20, 30);",
          type: "ValueTuple Deconstruction",
          value: "first=10, last=30",
          explanation: {
            bn: "মাঝখানের মানটি `_` দিয়ে বাতিল করে প্রথম ও শেষ মান সরাসরি লোকাল ভ্যারিয়েবলে নেওয়া হয়েছে।",
            en: "Unpacks the first and third tuple elements while discarding the second.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "Records ও Pattern Matching-এ ৩টি বাস্তব ফাঁদ",
        en: "3 Real-World Traps With Records & Pattern Matching",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: `record`-এর ভেতরে মিউটেবল `List<T>` রাখলে `==` ও `with` ভেঙে যাওয়া",
            en: "Trap 1: Putting a Mutable `List<T>` Inside a `record` Breaks Equality & `with`",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `public record Cart(string Owner, List<string> Items);

var c1 = new Cart("Amina", ["Book"]);
var c2 = new Cart("Amina", ["Book"]);
var c3 = c1 with { Owner = "Tariq" };
c3.Items.Add("Pen"); // Mutates c1.Items too!

Console.WriteLine($"c1 == c2: {c1 == c2}");       // False! List uses reference equality!
Console.WriteLine($"c1 count: {c1.Items.Count}"); // 2! Leaked mutation!`,
          errorOutput: `c1 == c2: False
c1 count: 2`,
          correctCode: `using System.Collections.Immutable;

public record Cart(string Owner, ImmutableArray<string> Items);

var c1 = new Cart("Amina", ["Book"]);
var c3 = c1 with { Owner = "Tariq", Items = c1.Items.Add("Pen") };
Console.WriteLine($"c1 count: {c1.Items.Length}, c3 count: {c3.Items.Length}");
// Output: c1 count: 1, c3 count: 2`,
          explanation: {
            bn: "`record`-এর `==` প্রতিটি প্রপার্টির নিজস্ব `Equals` ডাকে — আর `List<T>` বা `T[]` রেফারেন্স ইকুয়ালিটি ব্যবহার করে! পাশাপাশি `with` শুধু রেফারেন্স কপি করে। তাই মিউটেবল লিস্ট এড়িয়ে `ImmutableArray<T>` ব্যবহার করো অথবা `with` করার সময় নতুন কালেকশন দাও।",
            en: "Record equality delegates to each member's `Equals`, and `List<T>`/`T[]` compare by reference; `with` also aliases the same list. Use immutable collections or copy on update, and override `Equals`/`GetHashCode` with `SequenceEqual` if sequence equality is required.",
          },
        },
        {
          title: {
            bn: "Trap 2: `switch` Expression-এ আন-হ্যান্ডেলড কেস বাদ রাখা (`SwitchExpressionException`)",
            en: "Trap 2: Non-Exhaustive `switch` Expression Crashing at Runtime",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `static string Label(int code) => code switch
{
    200 => "OK",
    404 => "Not Found",
    // Warning CS8509: missing discard arm '_'!
};

Console.WriteLine(Label(500));`,
          errorOutput: `Unhandled exception. System.Runtime.CompilerServices.SwitchExpressionException: Non-exhaustive switch expression failed to match its input.
Unmatched value was 500.`,
          correctCode: `static string Label(int code) => code switch
{
    200 => "OK",
    404 => "Not Found",
    _ => $"Status {code}",
};`,
          explanation: {
            bn: "`switch` expression-কে অবশ্যই একটি মান রিটার্ন করতে হবে। কোনো ইনপুট না মিললে রানটাইমে `SwitchExpressionException` ক্র্যাশ হয় — তাই `CS8509` ওয়ার্নিং কখনো উপেক্ষা কোরো না এবং সর্বদা `_` ডিফল্ট আর্ম (অথবা স্পষ্ট `throw new ArgumentOutOfRangeException(...)`) রাখো।",
            en: "Never ignore `CS8509`. A `switch` expression must produce a value for every runtime input—always include a `_` fallback arm or explicitly throw a domain exception.",
          },
        },
        {
          title: {
            bn: "Trap 3: `record` প্যারামিটার ভ্যালিডেট করতে গিয়ে ভুল জায়গায় কোড লেখা + `with` বাইপাস",
            en: "Trap 3: Assuming Constructor Validation Runs During `with` Expressions",
          },
          severity: "security",
          lang: "csharp",
          incorrectCode: `public record Percentage
{
    public int Value { get; init; }
    public Percentage(int value)
    {
        if (value is < 0 or > 100) throw new ArgumentOutOfRangeException(nameof(value));
        Value = value;
    }
}

var ok = new Percentage(50);
var invalid = ok with { Value = 999 }; // Bypasses constructor validation!
Console.WriteLine(invalid.Value);`,
          errorOutput: `999   // Invariant silently violated!`,
          correctCode: `public record Percentage
{
    private readonly int _value;
    public int Value
    {
        get => _value;
        init => _value = value is >= 0 and <= 100
            ? value
            : throw new ArgumentOutOfRangeException(nameof(value));
    }
    public Percentage(int value) => Value = value;
}`,
          explanation: {
            bn: "`with` এক্সপ্রেশন কনস্ট্রাক্টর কল না করে কপি-কনস্ট্রাক্টর + `init` অ্যাক্সেসর চালায়! তাই `record`-এ যেকোনো invariant ভ্যালিডেশন সবসময় `init` অ্যাক্সেসরের ভেতরে রাখো যাতে `new` এবং `with` দুটোই সুরক্ষিত থাকে।",
            en: "`with` clones the object and invokes property `init` accessors—not your custom constructor. Put invariant checks inside the `init` accessor so both construction and `with` enforce them.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "Sealed Record Hierarchy (Algebraic Data Types) ও `when` Guards",
          en: "Modeling Discriminated Unions With Sealed Records & `when` Guards",
        },
        intro: {
          bn: "রিয়েল .NET আর্কিটেকচারে `abstract record` + `sealed record` সাবটাইপ আর `switch` expression মিলে Rust-এর `enum` (ADT)-এর মতো অত্যন্ত পরিষ্কার Result বা Event মডেল তৈরি করা যায়।",
          en: "Combining an `abstract record` base with `sealed record` variants gives you clean algebraic data types for domain events and operation results.",
        },
        blocks: [
          {
            title: {
              bn: "১. `abstract record` দিয়ে Result / Domain Event মডেলিং",
              en: "1. Domain Events & Result Modeling With Record Hierarchies",
            },
            body: {
              bn: "নিচের `PaymentResult` দেখো: সফল হলে `ReceiptId`, ব্যর্থ হলে `Reason` ও `CanRetry` — আর `switch` expression এক নজরে প্রতিটি শাখা হ্যান্ডেল করে।",
              en: "Each variant carries only the data valid for that state, eliminating half-null DTOs.",
            },
            lang: "csharp",
            code: `public abstract record PaymentResult;
public sealed record Approved(string ReceiptId, decimal Amount) : PaymentResult;
public sealed record Declined(string Reason, bool CanRetry) : PaymentResult;

static string ToMessage(PaymentResult res) => res switch
{
    Approved(var id, var amt) => $"Paid {amt:N2} (Receipt {id})",
    Declined(var reason, true) => $"Retryable decline: {reason}",
    Declined(var reason, false) => $"Hard decline: {reason}",
    _ => "Unknown outcome"
};`,
          },
          {
            title: {
              bn: "২. Collection Expressions-এর আড়ালে কম্পাইলার ম্যাজিক",
              en: "2. Zero-Overhead Lowering of C# 12 Collection Expressions",
            },
            body: {
              bn: "`ReadOnlySpan<int> s = [1, 2, 3];` লিখলে .NET 8/C# 12 কম্পাইলার হিপে কোনো অ্যারে না বানিয়ে স্ট্যাক বা রো-ডেটা সেগমেন্ট (`.rodata`) থেকে সরাসরি স্প্যান তৈরি করতে পারে!",
              en: "For `ReadOnlySpan<T>` of compile-time constants, the C# 12 compiler can point directly into static PE metadata—zero heap allocation and zero GC pressure.",
            },
            lang: "csharp",
            code: `static bool IsWeekend(DayOfWeek d)
{
    ReadOnlySpan<DayOfWeek> weekend = [DayOfWeek.Friday, DayOfWeek.Saturday];
    return weekend.Contains(d);
}`,
          },
        ],
        checklist: [
          {
            bn: "ছোট ইমমিউটেবল ভ্যালু অবজেক্টের জন্য `readonly record struct`, বড় DTO/ইভেন্টের জন্য `sealed record` ব্যবহার করো।",
            en: "Prefer `readonly record struct` for small value objects and `sealed record` for DTOs and domain events.",
          },
          {
            bn: "রিকোয়ার্ড ইনভ্যারিয়েন্ট ভ্যালিডেশন কনস্ট্রাক্টরে নয়, `init` প্রপার্টি অ্যাক্সেসরে রাখো যাতে `with` তা এড়াতে না পারে।",
            en: "Validate record invariants inside `init` accessors so `with` expressions cannot bypass them.",
          },
          {
            bn: "প্রাইভেট হেল্পারের মাল্টিপল রিটার্নে `ValueTuple` ব্যবহার করো, তবে পাবলিক API-তে স্পষ্ট `record` টাইপ দাও।",
            en: "Use named `ValueTuple`s for internal helpers, and named `record` types for public API contracts.",
          },
          {
            bn: "নাল চেকের জন্য `!= null`-এর বদলে `is not null` এবং খালি কালেকশনের জন্য `[]` ব্যবহার করো।",
            en: "Use `is not null` for null checks and `[]` for empty target-typed collections.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: শিপিং ফি ক্যালকুলেটর (`record` + `switch` Expression + List Pattern)",
          en: "Mini Challenge: Shipping Fee Calculator (`record` + `switch` + List Pattern)",
        },
        prompt: {
          bn: "`readonly record struct Shipment(string Zone, decimal WeightKg, bool IsExpress);` তৈরি করো এবং একটি `CalculateFee(Shipment s)` মেথড লেখো যা `switch` expression দিয়ে: `\"Local\"` ও `<= 2m` হলে `60m`, `\"Local\"` ও `> 2m` হলে `100m`, `\"International\"` হলে `500m + s.WeightKg * 120m`, আর `IsExpress` সত্য হলে এক্সট্রা `150m` যোগ করে। পাশাপাশি একটি `with` এক্সপ্রেশন দিয়ে স্ট্যান্ডার্ড শিপমেন্টকে এক্সপ্রেস বানাও।",
          en: "Define `readonly record struct Shipment(string Zone, decimal WeightKg, bool IsExpress);` and write `CalculateFee(Shipment s)` using a `switch` expression: `\"Local\"` and `<= 2m` -> `60m`, `\"Local\"` and `> 2m` -> `100m`, `\"International\"` -> `500m + s.WeightKg * 120m`, plus `+ 150m` if `IsExpress` is true. Use `with` to upgrade a shipment to express.",
        },
        hint: {
          bn: "প্রথমে `s switch` দিয়ে বেস ফি বের করো (প্রপার্টি ও রিলেশনাল প্যাটার্ন ব্যবহার করে), তারপর `s.IsExpress ? 150m : 0m` যোগ করো।",
          en: "Compute the base fee with a property/relational `switch` expression on `s`, then add the express surcharge cleanly.",
        },
        lang: "csharp",
        sampleSolution: `var standard = new Shipment("Local", 1.5m, false);
var express = standard with { IsExpress = true };

Console.WriteLine($"Standard: {CalculateFee(standard)}");
Console.WriteLine($"Express:  {CalculateFee(express)}");

static decimal CalculateFee(Shipment s)
{
    decimal baseFee = s switch
    {
        { Zone: "Local", WeightKg: > 0m and <= 2m } => 60m,
        { Zone: "Local", WeightKg: > 2m } => 100m,
        { Zone: "International", WeightKg: > 0m } => 500m + s.WeightKg * 120m,
        _ => throw new ArgumentOutOfRangeException(nameof(s), "Unsupported shipment"),
    };
    return baseFee + (s.IsExpress ? 150m : 0m);
}

public readonly record struct Shipment(string Zone, decimal WeightKg, bool IsExpress);`,
      },
      nextBridge: {
        text: {
          bn: "দারুণ! তোমার ডেটা মডেলগুলো এখন আধুনিক, ইমমিউটেবল এবং প্যাটার্ন-ম্যাচিংয়ে ঝকঝকে। **এবার সেই ডেটা ডিস্কে সেভ করতে হবে, বিশাল লগ ফাইল র‍্যাম না ফাটিয়ে পড়তে হবে, টাইমজোন-সেফ তারিখ রাখতে হবে, আর দ্রুত JSON সিরিয়ালাইজ করতে হবে!** চলো যাই Files, Streams, Date/Time ও `System.Text.Json` লেসনে।",
          en: "Your in-memory data models are now crisp and immutable. **Next: how do you persist them to disk, stream multi-gigabyte files without running out of RAM, handle dates across time zones safely, and serialize fast JSON?** Let's dive into Files, Streams, Date/Time & `System.Text.Json`.",
        },
        nextSlug: "csharp-files-streams-json",
        nextTitle: {
          bn: "Files, Streams, Date/Time ও System.Text.Json",
          en: "Files, Streams, Date/Time & System.Text.Json",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 17: Files, Streams, IDisposable, Modern Date/Time & System.Text.Json
  // =========================================================================
  {
    slug: "csharp-files-streams-json",
    stageId: 1,
    order: 17,
    csharpCurriculumTier: 2,
    codeMode: "csharp-only",
    title: {
      bn: "Files, Streams, `IDisposable`, Date/Time ও `System.Text.Json`",
      en: "Files, Streams, `IDisposable`, Modern Date/Time & `System.Text.Json`",
    },
    shortTitle: {
      bn: "Files, Time & JSON",
      en: "Files, Time & JSON",
    },
    summary: {
      bn: "`IDisposable` ও `using` ডিক্লেয়ারেশন দিয়ে OS রিসোর্স মুক্ত রাখা, বিশাল ফাইলে `File.ReadAllText` OOM ফাঁদ এড়িয়ে বাফার্ড `FileStream`/`StreamReader`, টাইমজোন-সেফ `DateOnly`/`TimeOnly`/`DateTimeOffset`, এবং `System.Text.Json` (`JsonSerializerOptions` ক্যাশিং ও Source Generators প্রিভিউ) শেখো।",
      en: "Master deterministic resource cleanup with `IDisposable` and `using`, constant-memory `FileStream`/`StreamReader` streaming vs. `File.ReadAllText` OOM traps, timezone-safe `DateOnly`/`TimeOnly`/`DateTimeOffset`, and high-throughput `System.Text.Json` (`JsonSerializerOptions` caching & Source Generators).",
    },
    readMinutes: 16,
    difficulty: "Intermediate",
    prerequisites: ["csharp-modern-records-patterns"],
    whyItMatters: {
      bn: "ব্যাকএন্ড সার্ভারের তিনটি সবচেয়ে সাধারণ প্রোডাকশন আউটেজ হলো: (১) ফাইল/সকেট বন্ধ না করায় `IOException` বা file descriptor ফুরিয়ে যাওয়া, (২) `File.ReadAllText` দিয়ে ২ GB লগ পড়ে `OutOfMemoryException` খাওয়া, এবং (৩) ক্লাউড সার্ভারে `DateTime.Now` ব্যবহার করে ইউজারদের জন্মদিন বা ইনভয়েসের তারিখ এক দিন সরে যাওয়া। এই লেসন তোমাকে এই তিনটি বিপর্যয় থেকে চিরতরে সুরক্ষা দেবে।",
      en: "Three classic backend outages trace directly to I/O and serialization basics: leaking OS file handles, crashing containers with `OutOfMemoryException` by calling `File.ReadAllText` on gigabyte logs, and corrupting invoices across time zones with `DateTime.Now`. Mastering streams, `IDisposable`, `DateTimeOffset`, and `System.Text.Json` prevents all three.",
    },
    mentalModel: {
      heading: {
        bn: "GC শুধু মেমোরি সামলায় — OS হ্যান্ডেল সামলাবে `using`, বিশাল ফাইল বইবে `Stream` পাইপে, আর সময় থাকবে UTC অফসেটসহ",
        en: "GC Frees Memory, `using` Frees OS Handles, `Stream` Keeps RAM Flat, and `DateTimeOffset` Locks Instant in Time",
      },
      paragraphs: [
        {
          bn: ".NET Garbage Collector হিপের মেমোরি কখন পরিষ্কার করবে তার কোনো নির্দিষ্ট সময় নেই। কিন্তু একটি খোলা ফাইল (`FileStream`), নেটওয়ার্ক সকেট, বা ডেটাবেস কানেকশন অপারেটিং সিস্টেমের সীমিত **unmanaged handle** ধরে রাখে। তাই **`IDisposable`** ইমপ্লিমেন্ট করা যেকোনো অবজেক্টে **`using var reader = ...;`** লিখতে হয় — কম্পাইলার একে `try { ... } finally { reader?.Dispose(); }` ব্লকে রূপান্তর করে, ফলে এক্সেপশন ঘটলেও স্কোপ শেষ হওয়ামাত্র ফাইলটি বন্ধ হয়ে যায়!",
          en: "The .NET Garbage Collector runs non-deterministically and only understands managed memory—not OS file descriptors or sockets. Any type implementing **`IDisposable`** must be wrapped in a **`using` declaration** (`using var stream = ...;`), which the compiler lowers to `try { ... } finally { stream?.Dispose(); }`, guaranteeing immediate handle release even when exceptions are thrown.",
        },
        {
          bn: "একটি ২ GB লগ ফাইলে `File.ReadAllText(path)` ডাকলে .NET পুরো ২ GB টেক্সটকে একবারে UTF-16 `string` (৪ GB র‍্যাম!) হিসেবে Large Object Heap-এ লোড করার চেষ্টা করে এবং **`OutOfMemoryException`**-এ ক্র্যাশ করে। এর বিপরীতে **`FileStream` + `StreamReader`** (অথবা `File.ReadLines`) ছোট একটি স্থির বাফার (যেমন 4 KB) ব্যবহার করে লাইন বাই লাইন পড়ে — ফাইল ১০ MB হোক বা ১০০ GB, র‍্যাম খরচ থাকে **ধ্রুবক $O(1)$**!",
          en: "Calling `File.ReadAllText` on a 2 GB log attempts to allocate a single ~4 GB UTF-16 string on the Large Object Heap and crashes with `OutOfMemoryException`. Streaming through **`FileStream` + `StreamReader`** (or lazy `File.ReadLines`) reuses a tiny fixed buffer so memory stays **$O(1)$ flat** whether the file is 10 KB or 100 GB.",
        },
        {
          bn: "তারিখ ও সময়ের জন্য পুরোনো `DateTime.Now` সার্ভারের লোকাল টাইমজোনের ওপর নির্ভর করে (ঢাকায় এক রকম, AWS `us-east-1` সার্ভারে আরেক রকম, আবার DST বদলালে ১ ঘণ্টা লাফ দেয়!)। আধুনিক .NET-এ: শুধু তারিখের জন্য **`DateOnly`**, শুধু দিনের সময়ের জন্য **`TimeOnly`**, আর লগ/অর্ডার/API টাইমস্ট্যাম্পের জন্য সবসময় **`DateTimeOffset.UtcNow`**। আর JSON-এর জন্য **`System.Text.Json`** ব্যবহার করার সময় একটি **`static readonly JsonSerializerOptions`** ইনস্ট্যান্স রিউস করো — নইলে প্রতিবার নতুন `new JsonSerializerOptions()` বানালে রিফ্লেকশন ক্যাশ নতুন করে তৈরি হয়ে সার্ভারের CPU শেষ করে দেয়!",
          en: "Never trust `DateTime.Now` on servers—it silently embeds the host machine's local timezone and breaks across UTC cloud deployments and DST transitions. Use **`DateOnly`** for calendar dates, **`TimeOnly`** for wall-clock times, and **`DateTimeOffset.UtcNow`** for unambiguous instants. For JSON, cache and reuse a single **`static readonly JsonSerializerOptions`** instance (or use **Source Generators**) so `System.Text.Json` never rebuilds its reflection metadata cache on every call.",
        },
      ],
      analogy: {
        bn: "`File.ReadAllText` হলো পুরো পুকুরের পানি এক বালতিতে তোলার চেষ্টা (বালতি ফেটে যাবে!), আর `FileStream`/`StreamReader` হলো একটি সরু পানির পাইপ দিয়ে এক গ্লাস করে পানি প্রসেস করা — পাইপের আকার সবসময় একই থাকে!",
        en: "`File.ReadAllText` tries to lift an entire swimming pool in one bucket; `FileStream` + `StreamReader` pumps water through a small pipe one cup at a time so RAM usage never spikes.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: একজন ডেভেলপার একটি ASP.NET Core এন্ডপয়েন্টে প্রতি HTTP রিকোয়েস্টের ভেতরে লিখল `var opts = new JsonSerializerOptions { PropertyNameCaseInsensitive = true }; return JsonSerializer.Deserialize<Order>(body, opts);` — অ্যাপটি চলবে কি, আর ১০,০০০ req/sec লোডে কী ঘটবে?",
        en: "Predict first: an endpoint creates `new JsonSerializerOptions { PropertyNameCaseInsensitive = true }` inside every HTTP request handler before calling `JsonSerializer.Deserialize`. Will it work, and what happens at 10,000 req/sec?",
      },
      answer: {
        bn: "সঠিক আউটপুট দিলেও **ভয়াবহ CPU ও মেমোরি বিপর্যয় ঘটবে!** `JsonSerializerOptions` ভেতরে প্রতিটি টাইপের রিফ্লেকশন মেটাডেটা ক্যাশ করে রাখে। প্রতিবার `new JsonSerializerOptions()` বানালে সেই ক্যাশ শূন্য থেকে আবার তৈরি হয় এবং সাথে সাথেই গার্বেজ হয়ে Gen2 GC-কে জ্যাম করে দেয়!",
        en: "It returns valid JSON, **but throughput collapses and GC stalls spike!** `JsonSerializerOptions` owns the internal type-metadata cache; allocating a fresh options instance per request forces `System.Text.Json` to re-reflect every DTO and immediately discard the cache.",
      },
    },
    visualizerId: "stack-heap",
    visualizerIntro: {
      bn: "নিচের Stack বনাম Heap ভিজ্যুয়ালাইজার দেখো: `using var reader` স্ট্যাক ফ্রেম ছাড়ার সাথে সাথেই `finally` ব্লকে unmanaged ফাইল হ্যান্ডেল মুক্ত করে, আর বাফার্ড স্ট্রিমিং হিপে বিশাল একক স্ট্রিং (LOH) তৈরি হতে দেয় না!",
      en: "Inspect the Stack vs. Heap layout below: `using` ties OS file-handle cleanup directly to stack-frame exit, while buffered streaming avoids allocating massive strings on the Managed Heap.",
    },
    codeExample: {
      title: {
        bn: "বাফার্ড স্ট্রিমিং, `using`, `DateOnly`/`TimeOnly`/`DateTimeOffset` ও ক্যাশড `System.Text.Json`",
        en: "Buffered Streaming, `using`, Modern Date/Time & Cached `System.Text.Json`",
      },
      description: {
        bn: "অস্থায়ী ফাইলে বাফার্ড `StreamWriter`/`StreamReader` দিয়ে NDJSON (প্রতি লাইনে একটি JSON ইভেন্ট) লেখা ও পড়া, টাইমজোন-সেফ তারিখ এবং রিইউজেবল `JsonSerializerOptions`-এর সম্পূর্ণ রানএবল .NET 8 উদাহরণ।",
        en: "A runnable .NET 8 example writing and streaming line-delimited JSON (NDJSON) with `using`, `DateOnly`/`TimeOnly`/`DateTimeOffset`, and a cached `JsonSerializerOptions` instance.",
      },
      c: {
        code: `// This lesson focuses on C# IDisposable/using, FileStream, DateTimeOffset, and System.Text.Json.
// In C, you manage FILE* manually with fopen()/fclose() and external JSON libraries.
#include <stdio.h>
int main(void) {
    printf("Open the C# tab for the full runnable .NET 8 I/O and JSON example.\\n");
    return 0;
}`,
        note: {
          bn: "এই লেসনটি C#-কেন্দ্রিক (`csharp-only` মোডে C ট্যাব লুকানো থাকে)।",
          en: "This lesson is C#-focused (hidden under `csharp-only` mode).",
        },
        runCmd: "gcc note.c -o note && ./note",
      },
      rust: {
        code: `// This lesson focuses on C# IDisposable/using, FileStream, DateTimeOffset, and System.Text.Json.
// Rust ties cleanup to Drop (RAII), uses BufReader<File>, and serializes via serde_json.
fn main() {
    println!("Open the C# tab for the full runnable .NET 8 I/O and JSON example.");
}`,
        note: {
          bn: "এই লেসনটি C#-কেন্দ্রিক (`csharp-only` মোডে Rust ট্যাব লুকানো থাকে)।",
          en: "This lesson is C#-focused (hidden under `csharp-only` mode).",
        },
        runCmd: "rustc note.rs && ./note",
      },
      csharp: {
        code: `using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;

string tempPath = Path.Combine(Path.GetTempPath(), $"audit-{Guid.NewGuid():N}.ndjson");

try
{
    var events = new AuditEvent[]
    {
        new("EVT-1", new DateOnly(2026, 5, 14), new TimeOnly(9, 30),
            new DateTimeOffset(2026, 5, 14, 3, 30, 0, TimeSpan.Zero), 250m),
        new("EVT-2", new DateOnly(2026, 5, 14), new TimeOnly(14, 15),
            new DateTimeOffset(2026, 5, 14, 8, 15, 0, TimeSpan.Zero), 980m),
    };

    // 1. Write line-by-line with buffered FileStream + StreamWriter
    using (var fs = new FileStream(tempPath, FileMode.Create, FileAccess.Write, FileShare.None, bufferSize: 4096))
    using (var writer = new StreamWriter(fs, Encoding.UTF8))
    {
        foreach (var ev in events)
        {
            writer.WriteLine(JsonSerializer.Serialize(ev, JsonConfig.Default));
        }
    } // Disposes writer & fs deterministically BEFORE reading!

    // 2. Stream back in O(1) memory — safe even for 50 GB logs!
    decimal highValueSum = 0m;
    using var readStream = new FileStream(tempPath, FileMode.Open, FileAccess.Read, FileShare.Read, bufferSize: 4096);
    using var reader = new StreamReader(readStream, Encoding.UTF8);

    while (reader.ReadLine() is string line)
    {
        var ev = JsonSerializer.Deserialize<AuditEvent>(line, JsonConfig.Default)!;
        if (ev.Amount >= 500m) highValueSum += ev.Amount;
        Console.WriteLine($"{ev.Id} | Date={ev.BusinessDate:yyyy-MM-dd} {ev.OpenTime:HH:mm} | UTC={ev.RecordedAt:O}");
    }

    Console.WriteLine($"High-value total: {highValueSum:N2}");
}
finally
{
    if (File.Exists(tempPath)) File.Delete(tempPath);
}

// Output:
// EVT-1 | Date=2026-05-14 09:30 | UTC=2026-05-14T03:30:00.0000000+00:00
// EVT-2 | Date=2026-05-14 14:15 | UTC=2026-05-14T08:15:00.0000000+00:00
// High-value total: 980.00

public static class JsonConfig
{
    // Cache and reuse ONE JsonSerializerOptions instance app-wide!
    public static readonly JsonSerializerOptions Default = new(JsonSerializerDefaults.Web)
    {
        WriteIndented = false,
    };
}

public record AuditEvent(
    [property: JsonPropertyName("id")] string Id,
    DateOnly BusinessDate,
    TimeOnly OpenTime,
    DateTimeOffset RecordedAt,
    decimal Amount);`,
        note: {
          bn: "লক্ষ্য করো: লেখার ব্লক `{ ... }` শেষ হতেই `using` দিয়ে ফাইল বন্ধ হয়ে গেছে, নইলে পরের লাইনে পড়তে গেলে `IOException` দিত! আর `JsonConfig.Default` একবারই তৈরি হয়ে পুরো অ্যাপে ক্যাশড মেটাডেটা রিউস করে।",
          en: "Notice the explicit `using (...)` block closes the write handle before opening the read stream, streaming keeps RAM constant, `DateOnly`/`TimeOnly`/`DateTimeOffset` avoid timezone bugs, and `JsonConfig.Default` is cached once.",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "সব `IDisposable` রিসোর্সে `using` ব্যবহার করো", en: "Always dispose `IDisposable` resources with `using`" },
        detail: {
          bn: "`using var stream = ...;` কম্পাইল হয়ে `try/finally` হয়ে যায় — এক্সেপশন হলেও OS ফাইল হ্যান্ডেল ও বাফার ফ্লাশ নিশ্চিত হয়।",
          en: "`using` declarations compile into `try/finally { Dispose(); }`, guaranteeing OS handle release and buffer flushing even on exceptions.",
        },
      },
      {
        title: { bn: "বড় ফাইলে কখনো `File.ReadAllText` নয় — `StreamReader` বা `File.ReadLines`", en: "Never call `File.ReadAllText` on unbounded files" },
        detail: {
          bn: "`File.ReadAllText`/`ReadAllLines` পুরো ফাইল র‍্যামে লোড করে; `File.ReadLines` ও `StreamReader` এক লাইন করে স্ট্রিম করে $O(1)$ মেমোরিতে।",
          en: "`File.ReadAllText` and `File.ReadAllLines` materialize everything into RAM; `File.ReadLines` and `StreamReader` stream lazily in $O(1)$ memory.",
        },
      },
      {
        title: { bn: "`DateTime.Now` এড়িয়ে `DateOnly`, `TimeOnly` ও `DateTimeOffset.UtcNow` ব্যবহার করো", en: "Replace naive `DateTime.Now` with `DateOnly`, `TimeOnly` & `DateTimeOffset`" },
        detail: {
          bn: "`DateTimeOffset` অফসেটসহ সুনির্দিষ্ট মুহূর্ত ধরে রাখে; `DateOnly` জন্মদিন/বিলিং তারিখে মধ্যরাতের টাইমজোন-শিফট বাগ চিরতরে দূর করে।",
          en: "`DateTimeOffset` preserves the exact UTC offset; `DateOnly` prevents midnight timezone shifts on calendar dates like birthdays or invoice due dates.",
        },
      },
      {
        title: { bn: "`JsonSerializerOptions` সবসময় ক্যাশ করো — এবং AOT/হাই-থ্রুপুটে Source Generator ভাবো", en: "Always cache `JsonSerializerOptions` — and know JSON Source Generators" },
        detail: {
          bn: "`static readonly JsonSerializerOptions` রিউস করলে রিফ্লেকশন ক্যাশ নষ্ট হয় না; `[JsonSerializable]` Source Generator কম্পাইল-টাইমে জিরো-রিফ্লেকশন কোড তৈরি করে।",
          en: "Reusing a `static readonly JsonSerializerOptions` avoids rebuilding reflection metadata, while `[JsonSerializable]` source generators eliminate reflection completely.",
        },
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "cs-io-q1",
        question: {
          bn: "`using var sr = new StreamReader(path);` লেখার সাথে সাধারণ `var sr = new StreamReader(path);` লেখার মূল পার্থক্য কী?",
          en: "What is the key difference between `using var sr = new StreamReader(path);` and `var sr = new StreamReader(path);`?",
        },
        options: [
          { bn: "`using` ফাইলটি দ্বিগুণ গতিতে পড়ে", en: "`using` reads the file twice as fast" },
          { bn: "`using` স্কোপ শেষ হওয়ামাত্র (এমনকি এক্সেপশন ঘটলেও) `sr.Dispose()` চালিয়ে OS ফাইল হ্যান্ডেল মুক্ত করে; না লিখলে GC না চলা পর্যন্ত ফাইল লক হয়ে থাকতে পারে", en: "`using` guarantees `sr.Dispose()` runs on scope exit (even on exceptions) to free the OS file handle immediately; omitting it can leave the file locked until GC finalization" },
          { bn: "`using` ছাড়া `StreamReader` কম্পাইলই হয় না", en: "`StreamReader` does not compile without `using`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "C# `using` ডিক্লেয়ারেশনকে `try/finally` ব্লকে রূপান্তর করে। এতে `Dispose()` deterministic (নিশ্চিত সময়ে) কল হয় এবং অন্য প্রসেস বা পরের কোড ফাইলটিতে অ্যাক্সেস পায়।",
          en: "The compiler wraps `using` declarations in `try/finally`, ensuring deterministic disposal instead of leaking OS handles until an unpredictable GC cycle.",
        },
      },
      {
        id: "cs-io-q2",
        question: {
          bn: "একটি ৮ GB সার্ভার লগ ফাইলে `'ERROR'` শব্দটি কতবার আছে তা গুনতে নিচের কোন পদ্ধতিটি সবচেয়ে নিরাপদ (OOM-মুক্ত)?",
          en: "Which approach safely counts lines containing `'ERROR'` in an 8 GB server log without risking `OutOfMemoryException`?",
        },
        options: [
          { bn: "`File.ReadAllText(path).Split('\\n').Count(l => l.Contains(\"ERROR\"))`", en: "`File.ReadAllText(path).Split('\\n').Count(l => l.Contains(\"ERROR\"))`" },
          { bn: "`File.ReadAllLines(path).Count(l => l.Contains(\"ERROR\"))`", en: "`File.ReadAllLines(path).Count(l => l.Contains(\"ERROR\"))`" },
          { bn: "`File.ReadLines(path).Count(l => l.Contains(\"ERROR\"))` (অথবা বাফার্ড `StreamReader.ReadLine()` লুপ)", en: "`File.ReadLines(path).Count(l => l.Contains(\"ERROR\"))` (or a buffered `StreamReader.ReadLine()` loop)" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "`ReadAllText` ও `ReadAllLines` (খেয়াল করো `All`!) পুরো ৮ GB ফাইল একসাথে র‍্যামে টেনে নেয়! কিন্তু `File.ReadLines` (এবং `StreamReader`) লেজি ইটারেটর দিয়ে এক সময় মাত্র একটি লাইন র‍্যামে রাখে।",
          en: "`ReadAllText` and `ReadAllLines` materialize the entire file into RAM; `File.ReadLines` and `StreamReader` stream one line at a time in constant memory.",
        },
      },
      {
        id: "cs-io-q3",
        question: {
          bn: "একজন কাস্টমারের জন্মদিন (`1998-03-25`) এবং একজন ইউজারের পেমেন্ট করার সুনির্দিষ্ট মুহূর্ত ডেটাবেসে সংরক্ষণ করতে .NET-এর কোন দুটি টাইপ সবচেয়ে উপযুক্ত?",
          en: "Which pair of .NET types best models a customer's birthday (`1998-03-25`) and the exact timestamp a payment succeeded?",
        },
        options: [
          { bn: "দুটোর জন্যই `DateTime.Now`", en: "`DateTime.Now` for both" },
          { bn: "জন্মদিনের জন্য `DateOnly`, এবং পেমেন্ট মুহূর্তের জন্য `DateTimeOffset` (UTC)", en: "`DateOnly` for the birthday, and `DateTimeOffset` (UTC) for the payment instant" },
          { bn: "দুটোর জন্যই `TimeSpan`", en: "`TimeSpan` for both" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`DateOnly`-তে কোনো টাইম বা টাইমজোন না থাকায় জন্মদিন কখনো আগের দিন (`1998-03-24T18:00Z`) হয়ে যাবে না; আর `DateTimeOffset` অফসেটসহ অব্যর্থ টাইমস্ট্যাম্প ধরে রাখে।",
          en: "`DateOnly` carries no time-of-day or timezone shift bugs for calendar dates, while `DateTimeOffset` captures an unambiguous point in time with its UTC offset.",
        },
      },
      {
        id: "cs-io-q4",
        question: {
          bn: "`System.Text.Json`-এ প্রতি মেথড কলে `new JsonSerializerOptions { ... }` না বানিয়ে একটি `static readonly` ইনস্ট্যান্স রিউস করার পরামর্শ দেওয়া হয় কেন?",
          en: "Why does Microsoft strongly recommend caching and reusing a single `JsonSerializerOptions` instance instead of creating `new JsonSerializerOptions()` per call?",
        },
        options: [
          { bn: "কারণ `JsonSerializerOptions` থ্রেড-সেফ নয়", en: "Because `JsonSerializerOptions` is not thread-safe after serialization begins" },
          { bn: "কারণ প্রতিটি `JsonSerializerOptions` ইনস্ট্যান্স নিজের ভেতরে রিফ্লেকশন মেটাডেটা ক্যাশ ধরে রাখে — বারবার নতুন বানালে প্রতিবার ক্যাশ নতুন করে তৈরি হয়ে মারাত্মক CPU ও GC ওভারহেড হয়", en: "Because each `JsonSerializerOptions` instance owns its internal reflection metadata cache—recreating it per call rebuilds metadata repeatedly and causes heavy CPU and GC pressure" },
          { bn: "কারণ .NET-এ সর্বোচ্চ ৫টি `JsonSerializerOptions` বানানো যায়", en: "Because .NET enforces a hard limit of 5 instances" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "প্রথমবার সিরিয়ালাইজেশনে ব্যবহৃত হলে `JsonSerializerOptions` নিজেই লক (read-only ও thread-safe) হয়ে যায় এবং সব টাইপ মেটাডেটা ক্যাশ করে রাখে। তাই `static readonly` হিসেবে রিউস করাই সেরা অভ্যাস।",
          en: "Once used, `JsonSerializerOptions` locks into a thread-safe cached state; reusing one `static readonly` instance avoids throwing away its compiled metadata cache on every request.",
        },
      },
      {
        id: "cs-io-q5",
        question: {
          bn: "`System.Text.Json` Source Generator (`[JsonSerializable(typeof(Order))] partial class AppJsonContext : JsonSerializerContext`) ব্যবহারের প্রধান সুবিধা কী?",
          en: "What is the primary advantage of `System.Text.Json` Source Generators (`[JsonSerializable(typeof(Order))] partial class AppJsonContext : JsonSerializerContext`)?",
        },
        options: [
          { bn: "এটি JSON-কে XML-এ রূপান্তর করে", en: "It converts JSON into XML automatically" },
          { bn: "এটি রানটাইম রিফ্লেকশন বাদ দিয়ে **কম্পাইল-টাইমে** সিরিয়ালাইজেশন কোড জেনারেট করে — ফলে স্টার্টআপ দ্রুত হয়, মেমোরি কমে এবং Native AOT সাপোর্ট করে", en: "It generates serialization code at **compile time** with zero runtime reflection—yielding faster startup, lower memory usage, and full Native AOT compatibility" },
          { bn: "এটি ফাইল সিস্টেম ছাড়াই ডেটাবেস চালায়", en: "It runs a database without a filesystem" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "রিফ্লেকশন-ভিত্তিক JSON স্টার্টআপে স্লো এবং Native AOT ট্রিমিংয়ে ভেঙে যেতে পারে। Source Generator কম্পাইলের সময়ই শক্ত-টাইপড JSON রিডার/রাইটার তৈরি করে দেয়।",
          en: "Source-generated `JsonSerializerContext` replaces runtime reflection with compile-time strongly typed serialization logic, improving cold start, throughput, and Native AOT safety.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Using Objects That Implement IDisposable",
        author: "Microsoft Learn",
        section: { bn: "`using` declarations, `Dispose()` & unmanaged handle cleanup", en: "`using` declarations, `Dispose()` & unmanaged handle cleanup" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/standard/garbage-collection/using-objects",
      },
      {
        title: "Choose Between DateOnly, TimeOnly, DateTime & DateTimeOffset",
        author: "Microsoft Learn",
        section: { bn: "Timezone-safe date & time modeling in modern .NET", en: "Timezone-safe date & time modeling in modern .NET" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/standard/datetime/choosing-between-datetime",
      },
      {
        title: "System.Text.Json Overview & Source Generation",
        author: "Microsoft Learn",
        section: { bn: "Reusing `JsonSerializerOptions` & `[JsonSerializable]` AOT source generators", en: "Reusing `JsonSerializerOptions` & `[JsonSerializable]` AOT source generators" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/source-generation",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "I/O, সময় ও JSON সিরিয়ালাইজেশনের ৫টি মৌলিক ধারণা",
          en: "5 Core Concepts Behind .NET I/O, Time & JSON",
        },
        intro: {
          bn: "যেকোনো বাস্তব ব্যাকএন্ড সার্ভিস ডেটা পড়ে, সময় নথিভুক্ত করে এবং JSON আদান-প্রদান করে — এই ৫টি ভিত্তি পরিষ্কার থাকলে বাগ ৯০% কমে যাবে।",
          en: "Every real service reads bytes, timestamps events, and exchanges JSON. Master these five concepts to eliminate entire classes of production incidents.",
        },
        terms: [
          {
            term: "`IDisposable` & `using`",
            meaning: {
              bn: "আনম্যানেজড OS রিসোর্স (ফাইল হ্যান্ডেল, সকেট, DB কানেকশন) স্কোপ শেষ হওয়ামাত্র নিশ্চিতভাবে রিলিজ করার চুক্তি ও সিনট্যাক্স।",
              en: "The interface and compiler-generated `try/finally` syntax for deterministic cleanup of unmanaged OS resources.",
            },
          },
          {
            term: "Buffered `Stream`",
            meaning: {
              bn: "পুরো ডেটা একবারে র‍্যামে না তুলে ছোট স্থির বাফার (যেমন 4 KB–64 KB) দিয়ে ক্রমাগত বাইট পড়া বা লেখার পাইপলাইন।",
              en: "An abstraction for reading/writing sequences of bytes through a fixed-size buffer with $O(1)$ memory.",
            },
          },
          {
            term: "`DateTimeOffset`",
            meaning: {
              bn: "একটি তারিখ-সময় এবং তার UTC অফসেট (`+06:00` বা `+00:00`) একসাথে সংরক্ষণকারী টাইপ — টাইমজোন দ্ব্যর্থতা দূর করে।",
              en: "Stores a point in time together with its exact UTC offset (`+00:00`, `+06:00`), eliminating timezone ambiguity.",
            },
          },
          {
            term: "`DateOnly` & `TimeOnly`",
            meaning: {
              bn: ".NET 6+ এর ডেডিকেটেড টাইপ: শুধু ক্যালেন্ডার তারিখ (`2026-05-14`) বা শুধু ঘড়ির সময় (`09:30`), কোনো টাইমজোন ছাড়াই।",
              en: ".NET 6+ types representing a pure calendar date or pure wall-clock time without midnight or timezone artifacts.",
            },
          },
          {
            term: "JSON Source Generator",
            meaning: {
              bn: "`[JsonSerializable]` অ্যাট্রিবিউট দিয়ে কম্পাইল-টাইমেই রিফ্লেকশন-মুক্ত JSON সিরিয়ালাইজার তৈরি করার প্রযুক্তি।",
              en: "Compile-time code generation (`JsonSerializerContext`) that removes runtime reflection from `System.Text.Json`.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "ভুল পদ্ধতি: `using` ছাড়া ফাইল ওপেন + `File.ReadAllText` + `DateTime.Now`",
          en: "Anti-Pattern: Undisposed Streams, `File.ReadAllText` & Local `DateTime.Now`",
        },
        intro: {
          bn: "এই ছোট্ট কোডটিতে তিনটি প্রোডাকশন বাগ একসাথে লুকিয়ে আছে: `StreamWriter` ডিসপোজ না করায় ফাইল লক থাকে এবং বাফার ফ্লাশ হয় না, ফলে পরের লাইনেই ক্র্যাশ করে!",
          en: "Watch what happens when you forget `using` on a `StreamWriter`: buffered text never flushes and the OS keeps the file exclusively locked.",
        },
        lang: "csharp",
        code: `string path = Path.Combine(Path.GetTempPath(), "demo-leak.txt");

// BUG: No 'using' -> file handle stays open and locked!
var writer = new StreamWriter(path);
writer.WriteLine($"Logged at {DateTime.Now}"); // Also timezone-dependent!

// Immediately trying to read the locked file throws IOException on Windows!
string all = File.ReadAllText(path);
Console.WriteLine(all);`,
        output: `Unhandled exception. System.IO.IOException: The process cannot access the file '...\\demo-leak.txt' because it is being used by another process.`,
        whyItFailed: [
          {
            bn: "`writer.Dispose()` কল না হওয়ায় OS ফাইল হ্যান্ডেলটি খোলা রয়ে গেছে এবং বাফারের লেখা ডিস্কে ফ্লাশই হয়নি।",
            en: "Without `using` (or `Dispose()`), the OS lock remains held and buffered characters are never flushed to disk.",
          },
          {
            bn: "ফাইল বড় হলে `File.ReadAllText` পুরো ডেটা একসাথে হিপে তুলে OOM ঘটাতে পারে, আর `DateTime.Now` সার্ভারের লোকাল টাইমজোন ঢুকিয়ে দেয়।",
            en: "`File.ReadAllText` scales memory linearly with file size, and `DateTime.Now` silently leaks the server's local timezone into logs.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: `using` ডিক্লেয়ারেশন ও `IDisposable` দিয়ে নিরাপদ ক্লিনআপ",
            en: "Step 1: Deterministic Cleanup With `using` & Custom `IDisposable`",
          },
          explain: {
            bn: "নিজস্ব `IDisposable` ক্লাস বানিয়ে দেখো কীভাবে স্কোপ শেষ হওয়ামাত্র (অথবা এক্সেপশন ছুড়লেও!) `Dispose()` স্বয়ংক্রিয়ভাবে চলে।",
            en: "See how a `using` declaration invokes `Dispose()` deterministically at the end of the enclosing scope—even when an exception fires.",
          },
          lang: "csharp",
          code: `void RunScopedWork()
{
    using var lease = new ResourceLease("DB-Conn-1");
    Console.WriteLine("Working with lease...");
} // lease.Dispose() runs right here!

RunScopedWork();
Console.WriteLine("After scope exited.");

public sealed class ResourceLease(string name) : IDisposable
{
    private bool _disposed;
    public void Dispose()
    {
        if (_disposed) return;
        _disposed = true;
        Console.WriteLine($"Disposed {name}");
    }
}`,
          output: `Working with lease...
Disposed DB-Conn-1
After scope exited.`,
          breakdown: [
            {
              bn: "`using var lease = ...;` লেখায় অতিরিক্ত `{}` ইন্ডেন্টেশন ছাড়াই মেথডের শেষে `Dispose()` নিশ্চিত হয়েছে।",
              en: "C# 8+ `using` declarations avoid nested curly-brace pyramids while guaranteeing `finally` disposal at scope end.",
            },
            {
              bn: "`_disposed` গার্ড থাকায় ভুল করে দুবার `Dispose()` ডাকলেও কোনো সমস্যা হয় না (idempotent disposal)।",
              en: "Guarding with `_disposed` makes `Dispose()` safely idempotent if called more than once.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: বাফার্ড `StreamReader` দিয়ে $O(1)$ মেমোরিতে লাইন-বাই-লাইন প্রসেসিং",
            en: "Step 2: Constant-Memory Line Streaming With `StreamReader`",
          },
          explain: {
            bn: "বড় ডেটা ফাইল প্রসেস করতে `StreamReader.ReadLine()` (বা `MemoryStream` টেস্টের ক্ষেত্রে) ব্যবহার করলে এক সময় র‍্যামে মাত্র একটি লাইন থাকে।",
            en: "Process arbitrary-sized text streams one line at a time so RAM stays flat regardless of total file size.",
          },
          lang: "csharp",
          code: `using System.Text;

byte[] fakeLogBytes = Encoding.UTF8.GetBytes("INFO ok\nERROR disk full\nWARN retry\nERROR timeout\n");

using var stream = new MemoryStream(fakeLogBytes);
using var reader = new StreamReader(stream, Encoding.UTF8, bufferSize: 1024);

int errorCount = 0;
while (reader.ReadLine() is string line)
{
    if (line.StartsWith("ERROR", StringComparison.Ordinal))
        errorCount++;
}

Console.WriteLine($"Errors found: {errorCount}");`,
          output: `Errors found: 2`,
          breakdown: [
            {
              bn: "`while (reader.ReadLine() is string line)` C# প্যাটার্ন ম্যাচিং দিয়ে `null` (EOF) চেক ও অ্যাসাইনমেন্ট একসাথে পরিষ্কারভাবে করে।",
              en: "`is string line` cleanly checks for EOF (`null`) and binds the non-null line in one step.",
            },
            {
              bn: "বাস্তব ফাইলে `MemoryStream`-এর জায়গায় শুধু `new FileStream(path, FileMode.Open, FileAccess.Read)` বসালেই ১০০ GB ফাইলও একই মেমোরিতে প্রসেস হবে!",
              en: "Swapping `MemoryStream` for `FileStream` works identically on a 100 GB log file without increasing memory usage.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: `DateOnly`, `TimeOnly` ও `DateTimeOffset` — টাইমজোন-সেফ সময়",
            en: "Step 3: Timezone-Safe `DateOnly`, `TimeOnly` & `DateTimeOffset`",
          },
          explain: {
            bn: "ঢাকা (`+06:00`) ও UTC (`+00:00`)-এর একই মুহূর্ত তুলনা করো — দেখো `DateTimeOffset` কীভাবে দুটি ভিন্ন অফসেটকে একই প্রকৃত মুহূর্ত (`True`) হিসেবে চিনে নেয়!",
            en: "Compare the same instant expressed in Dhaka (`+06:00`) vs. UTC (`+00:00`), alongside clean `DateOnly` and `TimeOnly` arithmetic.",
          },
          lang: "csharp",
          code: `var dueDate = new DateOnly(2026, 6, 1).AddDays(14);
var cutoffTime = new TimeOnly(17, 30);

var dhakaTime = new DateTimeOffset(2026, 6, 15, 17, 30, 0, TimeSpan.FromHours(6));
var utcTime = new DateTimeOffset(2026, 6, 15, 11, 30, 0, TimeSpan.Zero);

Console.WriteLine($"Due: {dueDate:yyyy-MM-dd} at {cutoffTime:HH:mm}");
Console.WriteLine($"Same instant? {dhakaTime == utcTime}");
Console.WriteLine($"ISO-8601 UTC: {dhakaTime.ToUniversalTime():O}");`,
          output: `Due: 2026-06-15 at 17:30
Same instant? True
ISO-8601 UTC: 2026-06-15T11:30:00.0000000+00:00`,
          breakdown: [
            {
              bn: "`17:30+06:00` এবং `11:30+00:00` একই প্রকৃত মুহূর্ত — তাই `dhakaTime == utcTime` রিটার্ন করেছে `True`!",
              en: "`DateTimeOffset` compares points on the universal UTC timeline, so `17:30+06:00 == 11:30+00:00` evaluates to `True`.",
            },
            {
              bn: "`:O` (Round-trip ISO-8601) ফরম্যাট API ও লগে তারিখ আদান-প্রদানের জন্য গোল্ড স্ট্যান্ডার্ড।",
              en: "The `:O` round-trip ISO-8601 specifier preserves full precision and offset for APIs and audit logs.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: `System.Text.Json` — ক্যাশড `JsonSerializerOptions` ও কাস্টম অ্যাট্রিবিউট",
            en: "Step 4: `System.Text.Json` With Cached Options & Property Mapping",
          },
          explain: {
            bn: "`JsonSerializerDefaults.Web` দিয়ে camelCase ও case-insensitive ম্যাপিং চালু করো, একটি `static readonly` অপশন ক্যাশ করো, আর `[JsonPropertyName]` দিয়ে বাইরের API ফিল্ডের নাম ম্যাপ করো।",
            en: "Configure camelCase web defaults once in a cached `JsonSerializerOptions` instance and map external snake_case keys with `[JsonPropertyName]`.",
          },
          lang: "csharp",
          code: `using System.Text.Json;
using System.Text.Json.Serialization;

var options = new JsonSerializerOptions(JsonSerializerDefaults.Web);

var tx = new PaymentDto("TX-42", 149.50m, new DateOnly(2026, 5, 14));
string json = JsonSerializer.Serialize(tx, options);
var restored = JsonSerializer.Deserialize<PaymentDto>(json, options)!;

Console.WriteLine($"JSON: {json}");
Console.WriteLine($"Restored: {restored.TransactionId} = {restored.Amount:N2} ({restored.SettledOn:yyyy-MM-dd})");

public record PaymentDto(
    [property: JsonPropertyName("tx_id")] string TransactionId,
    decimal Amount,
    DateOnly SettledOn);`,
          output: `JSON: {"tx_id":"TX-42","amount":149.50,"settledOn":"2026-05-14"}
Restored: TX-42 = 149.50 (2026-05-14)`,
          breakdown: [
            {
              bn: "পজিশনাল `record`-এ প্রপার্টির ওপর অ্যাট্রিবিউট বসাতে `[property: JsonPropertyName(\"tx_id\")]` টার্গেট ব্যবহার করা হয়েছে।",
              en: "Positional records require the `[property: ...]` attribute target so the attribute attaches to the generated property rather than the constructor parameter.",
            },
            {
              bn: "`System.Text.Json` .NET 6+ থেকে `DateOnly`, `TimeOnly`, এবং `DateTimeOffset` সরাসরি ISO-8601 ফরম্যাটে সাপোর্ট করে!",
              en: "`System.Text.Json` natively serializes `DateOnly`, `TimeOnly`, and `DateTimeOffset` as standard ISO-8601 strings.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "I/O, সময় ও JSON API কুইক চিটশিট",
          en: "I/O, Time & JSON Quick Reference",
        },
        items: [
          {
            symbol: "using var x = ...;",
            context: { bn: "C# 8+ Resource Cleanup", en: "C# 8+ Resource Cleanup" },
            meaning: {
              bn: "বর্তমান ব্লক বা মেথড শেষ হলেই স্বয়ংক্রিয়ভাবে `x.Dispose()` কল করে।",
              en: "Calls `x.Dispose()` automatically in a compiler-generated `finally` block at scope exit.",
            },
          },
          {
            symbol: "File.ReadLines vs ReadAllLines",
            context: { bn: "Memory safety", en: "Memory safety" },
            meaning: {
              bn: "`ReadLines` লেজি স্ট্রিমিং ($O(1)$ র‍্যাম); `ReadAllLines` পুরো ফাইল `string[]`-এ ভরে ($O(N)$ র‍্যাম — বড় ফাইলে বিপজ্জনক)।",
              en: "`ReadLines` streams lazily ($O(1)$ RAM); `ReadAllLines` loads every line into a `string[]` ($O(N)$ RAM).",
            },
          },
          {
            symbol: "DateTimeOffset.UtcNow",
            context: { bn: "Server timestamps", en: "Server timestamps" },
            meaning: {
              bn: "সার্ভার যে দেশেই থাকুক না কেন, সর্বদা অভিন্ন UTC অফসেট (`+00:00`) সহ মুহূর্ত দেয়।",
              en: "Returns the current UTC instant with an explicit `+00:00` offset regardless of host timezone.",
            },
          },
          {
            symbol: "[JsonSerializable]",
            context: { bn: "System.Text.Json Source Gen", en: "System.Text.Json Source Gen" },
            meaning: {
              bn: "কম্পাইল-টাইমে রিফ্লেকশন-মুক্ত সিরিয়ালাইজার তৈরি করে — Native AOT ও হাই-থ্রুপুট API-এর জন্য সেরা।",
              en: "Generates reflection-free compile-time JSON serializers for Native AOT and high-throughput services.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "Path.Combine(baseDir, \"logs\", \"app.log\")",
          type: "string",
          value: "Cross-platform safe path",
          explanation: {
            bn: "কখনো হাতে `\"\\\\\"` বা `\"/\"` জোড়া দিও না — `Path.Combine` Windows ও Linux উভয় OS-এ সঠিক সেপারেটর বসায়।",
            en: "Never concatenate `/` or `\\` manually; `Path.Combine` handles OS-specific directory separators cleanly.",
          },
        },
        {
          expr: "new JsonSerializerOptions(JsonSerializerDefaults.Web)",
          type: "JsonSerializerOptions",
          value: "camelCase + case-insensitive + number-from-string",
          explanation: {
            bn: "ওয়েব API-এর জন্য স্ট্যান্ডার্ড কনফিগারেশন — অবশ্যই `static readonly` ফিল্ডে ক্যাশ করে রিউস করো।",
            en: "Applies ASP.NET Core web JSON defaults; store once in a `static readonly` field.",
          },
        },
        {
          expr: "DateOnly.FromDateTime(DateTime.UtcNow)",
          type: "DateOnly",
          value: "Calendar date without time component",
          explanation: {
            bn: "সময় অংশ বাদ দিয়ে নিরাপদ ক্যালেন্ডার তারিখ বের করে আনে।",
            en: "Extracts a clean calendar date with zero time-of-day baggage.",
          },
        },
        {
          expr: "await JsonSerializer.DeserializeAsync<T>(utf8Stream, opts, ct)",
          type: "ValueTask<T?>",
          value: "Streams UTF-8 directly without intermediate string",
          explanation: {
            bn: "পুরো JSON-কে আগে `string` বানিয়ে তারপর পার্স না করে সরাসরি UTF-8 `Stream` থেকে ডিসিরিয়ালাইজ করলে র‍্যাম ও GC খরচ অর্ধেক কমে যায়!",
            en: "Deserializing directly from a UTF-8 `Stream` avoids allocating a giant intermediate UTF-16 `string`.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "ফাইল, টাইম ও JSON-এ ৩টি ব্যয়বহুল প্রোডাকশন ফাঁদ",
        en: "3 Costly Production Traps in Files, Time & JSON",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: প্রতি কলে `new JsonSerializerOptions()` বানিয়ে সার্ভারের CPU ও মেমোরি ধ্বংস করা (`CA1869`)",
            en: "Trap 1: Allocating `new JsonSerializerOptions()` on Every Request (`CA1869`)",
          },
          severity: "perf",
          lang: "csharp",
          incorrectCode: `string SerializeOrder(Order order)
{
    // ANTI-PATTERN (CA1869): Rebuilds reflection metadata cache on EVERY call!
    var opts = new JsonSerializerOptions { PropertyNamingPolicy = JsonNamingPolicy.CamelCase };
    return JsonSerializer.Serialize(order, opts);
}`,
          errorOutput: `warning CA1869: Cache and reuse 'JsonSerializerOptions' instances (severe throughput drop & Gen2 GC pressure under load)`,
          correctCode: `private static readonly JsonSerializerOptions CachedOptions = new()
{
    PropertyNamingPolicy = JsonNamingPolicy.CamelCase
};

string SerializeOrder(Order order) =>
    JsonSerializer.Serialize(order, CachedOptions);`,
          explanation: {
            bn: ".NET অ্যানালাইজার `CA1869` বিশেষভাবে এই বাগটি ধরার জন্যই তৈরি। একবার `static readonly` ইনস্ট্যান্স বানালে `System.Text.Json` মেটাডেটা ক্যাশ ধরে রাখে এবং সিরিয়ালাইজেশন বহু গুণ দ্রুত হয়।",
            en: "The .NET analyzer `CA1869` exists specifically to flag this bottleneck. Sharing a `static readonly` instance lets `System.Text.Json` keep its warm metadata cache.",
          },
        },
        {
          title: {
            bn: "Trap 2: সার্ভার কোডে `DateTime.Now` ও `DateTimeKind.Unspecified` টাইমজোন বাগ",
            en: "Trap 2: Mixing `DateTime.Now` With UTC Cloud Servers",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `// Dev laptop in Dhaka (+06:00) vs Production container in UTC (+00:00):
DateTime localOrderTime = DateTime.Now;
DateTime parsed = DateTime.Parse("2026-05-14 10:00:00"); // Kind == Unspecified!
// Subtracting Unspecified from Local silently computes wrong duration across servers!
TimeSpan diff = localOrderTime - parsed;`,
          errorOutput: `Silent business bug: 6-hour offset drift between local dev (+06:00) and UTC production (+00:00) containers!`,
          correctCode: `// Always record instants with explicit UTC offset via DateTimeOffset:
DateTimeOffset nowUtc = DateTimeOffset.UtcNow;
DateTimeOffset parsedUtc = DateTimeOffset.Parse("2026-05-14T10:00:00+00:00");
TimeSpan diff = nowUtc - parsedUtc;`,
          explanation: {
            bn: "`DateTime` নিজের ভেতরে কোনো অফসেট রাখে না, ফলে সার্ভারের OS টাইমজোন বদলালেই বাগ দেখা দেয়। `DateTimeOffset.UtcNow` সব পরিবেশে অভিন্ন ও নির্ভুল ফলাফল দেয়।",
            en: "`DateTime` drops explicit UTC offsets and silently shifts behavior between developer laptops and UTC Linux containers. Standardize on `DateTimeOffset.UtcNow`.",
          },
        },
        {
          title: {
            bn: "Trap 3: `File.ReadAllText` দিয়ে বড় ফাইল পড়ে Large Object Heap ও OOM ক্র্যাশ",
            en: "Trap 3: Loading Huge Files Into RAM With `File.ReadAllText`",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `// If 'access.log' grows to 4 GB in production, this allocates ~8 GB UTF-16 string -> OOM!
string wholeLog = File.ReadAllText("/var/log/access.log");
int hits = wholeLog.Split('\n').Count(line => line.Contains("500"));`,
          errorOutput: `Unhandled exception. System.OutOfMemoryException: Exception of type 'System.OutOfMemoryException' was thrown.`,
          correctCode: `// Streams one line at a time in O(1) memory:
int hits = 0;
foreach (string line in File.ReadLines("/var/log/access.log"))
{
    if (line.Contains("500", StringComparison.Ordinal))
        hits++;
}`,
          explanation: {
            bn: "ছোট কনফিগ ফাইলের (কয়েক KB) জন্য `File.ReadAllText` ঠিক আছে, কিন্তু ইউজার-আপলোড, এক্সপোর্ট বা লগ ফাইলের মতো আনবাউন্ডেড ফাইলে সবসময় `File.ReadLines` বা `FileStream`/`StreamReader` ব্যবহার করো।",
            en: "Reserve `File.ReadAllText` for tiny config files; always stream unbounded logs, CSVs, and uploads via `File.ReadLines` or `StreamReader`.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "`System.Text.Json` Source Generators ও `TimeProvider` টেস্টিং",
          en: "`System.Text.Json` Source Generators & Testable Time With `TimeProvider`",
        },
        intro: {
          bn: ".NET 8-এ দুটি দারুণ সিনিয়র-লেভেল টুল এসেছে: রিফ্লেকশন-মুক্ত JSON Source Generators এবং ডেটারমিনিস্টিক টাইম টেস্টিংয়ের জন্য `TimeProvider`।",
          en: ".NET 8 ships two production game-changers: zero-reflection JSON source generation and injectable `TimeProvider` for deterministic unit tests.",
        },
        blocks: [
          {
            title: {
              bn: "১. Source-Generated `JsonSerializerContext` (AOT-রেডি, জিরো রিফ্লেকশন)",
              en: "1. Compile-Time JSON Serialization via `JsonSerializerContext`",
            },
            body: {
              bn: "নিচের `partial class AppJsonContext` দেখো — কম্পাইলার বিল্ডের সময়ই `InvoiceDto`-এর জন্য দ্রুততম UTF-8 রিডার/রাইটার C# কোড জেনারেট করে দেয়!",
              en: "Annotating a partial `JsonSerializerContext` generates strongly typed UTF-8 serialization logic at build time with zero runtime reflection.",
            },
            lang: "csharp",
            code: `using System.Text.Json;
using System.Text.Json.Serialization;

public record InvoiceDto(string Id, decimal Total, DateOnly IssuedOn);

[JsonSourceGenerationOptions(PropertyNamingPolicy = JsonKnownNamingPolicy.CamelCase)]
[JsonSerializable(typeof(InvoiceDto))]
public partial class AppJsonContext : JsonSerializerContext { }

// Usage (zero reflection, Native AOT safe!):
// string json = JsonSerializer.Serialize(dto, AppJsonContext.Default.InvoiceDto);`,
          },
          {
            title: {
              bn: "২. .NET 8 `TimeProvider` দিয়ে সময়কে ইউনিট-টেস্টযোগ্য করো",
              en: "2. Testable Clocks With .NET 8 `TimeProvider`",
            },
            body: {
              bn: "বিজনেস লজিকে সরাসরি `DateTimeOffset.UtcNow` হার্ডকোড করলে কুপন এক্সপায়ারি বা টাইমআউট টেস্ট করা কঠিন হয়। `TimeProvider` ইনজেক্ট করলে প্রোডাকশনে `TimeProvider.System` আর টেস্টে `FakeTimeProvider` দিয়ে সময়কে সামনে-পেছনে টেনে টেস্ট করা যায়!",
              en: "Injecting `TimeProvider` instead of calling `DateTimeOffset.UtcNow` directly lets unit tests freeze or advance time deterministically without `Thread.Sleep`.",
            },
            lang: "csharp",
            code: `public sealed class CouponValidator(TimeProvider clock)
{
    public bool IsExpired(DateTimeOffset expiresAtUtc) =>
        clock.GetUtcNow() >= expiresAtUtc;
}`,
          },
        ],
        checklist: [
          {
            bn: "`FileStream`, `StreamReader`, `StreamWriter`, `HttpResponseMessage`-সহ সব `IDisposable` অবজেক্টে `using` ব্যবহার করো।",
            en: "Wrap every `IDisposable` (`FileStream`, `StreamReader`, `StreamWriter`) in `using`.",
          },
          {
            bn: "বড় বা আনবাউন্ডেড ফাইলে কখনো `ReadAllText`/`ReadAllLines` নয় — `File.ReadLines` বা `StreamReader` স্ট্রিমিং ব্যবহার করো।",
            en: "Stream unbounded files line-by-line or chunk-by-chunk instead of loading them into RAM.",
          },
          {
            bn: "তারিখে `DateOnly`, সময়ে `TimeOnly`, টাইমস্ট্যাম্পে `DateTimeOffset.UtcNow`, এবং টেস্টেবল সার্ভিসে `TimeProvider` ব্যবহার করো।",
            en: "Use `DateOnly`, `TimeOnly`, `DateTimeOffset.UtcNow`, and `TimeProvider` instead of `DateTime.Now`.",
          },
          {
            bn: "`JsonSerializerOptions` সর্বদা `static readonly` হিসেবে ক্যাশ করো, আর Native AOT বা হাই-থ্রুপুটে `JsonSerializerContext` Source Generator ব্যবহার করো।",
            en: "Cache `JsonSerializerOptions` once, and adopt `JsonSerializerContext` source generators for high-throughput or Native AOT apps.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: সেফ CSV-টু-JSONL স্ট্রিমিং কনভার্টার",
          en: "Mini Challenge: Constant-Memory CSV-to-JSONL Stream Converter",
        },
        prompt: {
          bn: "একটি মেথড লেখো যা `StreamReader` দিয়ে `\"2026-05-14,Books,120.50\"` ফরম্যাটের লাইন একটার পর একটা পড়ে `record Expense(DateOnly Date, string Category, decimal Amount);` তৈরি করে এবং ক্যাশড `JsonSerializerOptions` দিয়ে `StreamWriter`-এ প্রতি লাইনে একটি JSON অবজেক্ট (NDJSON) লেখে।",
          en: "Write a method that reads CSV lines (`\"2026-05-14,Books,120.50\"`) one by one from a `TextReader`, parses each into `record Expense(DateOnly Date, string Category, decimal Amount);`, and writes one JSON line per record to a `TextWriter` using cached `JsonSerializerOptions`.",
        },
        hint: {
          bn: "`DateOnly.ParseExact(parts[0], \"yyyy-MM-dd\", CultureInfo.InvariantCulture)` ও `decimal.Parse(parts[2], CultureInfo.InvariantCulture)` ব্যবহার করলে যেকোনো লোকালের মেশিনে একইভাবে কাজ করবে।",
          en: "Parse dates and decimals with `CultureInfo.InvariantCulture` so comma/dot locales never break parsing.",
        },
        lang: "csharp",
        sampleSolution: `using System.Globalization;
using System.Text.Json;

var opts = new JsonSerializerOptions(JsonSerializerDefaults.Web);
using var input = new StringReader("2026-05-14,Books,120.50\n2026-05-15,Cloud,49.99\n");
using var output = new StringWriter();

while (input.ReadLine() is string line)
{
    if (string.IsNullOrWhiteSpace(line)) continue;
    string[] parts = line.Split(',');
    var item = new Expense(
        DateOnly.ParseExact(parts[0], "yyyy-MM-dd", CultureInfo.InvariantCulture),
        parts[1].Trim(),
        decimal.Parse(parts[2], CultureInfo.InvariantCulture));
    output.WriteLine(JsonSerializer.Serialize(item, opts));
}

Console.Write(output.ToString());

public record Expense(DateOnly Date, string Category, decimal Amount);`,
      },
      nextBridge: {
        text: {
          bn: "তুমি এখন ফাইল, স্ট্রিম ও JSON নিরাপদভাবে হ্যান্ডেল করতে জানো। **কিন্তু যখন একটি ওয়েব সার্ভারকে একসাথে ১০,০০০ ফাইল, HTTP API ও ডেটাবেস কল থ্রেড ব্লক না করেই সামলাতে হয়?** চলো Tier 2-এর চূড়ান্ত অধ্যায়ে শিখি `async`/`await`, `Task`, `CancellationToken`, এবং `IAsyncEnumerable<T>`!",
          en: "You can now handle files, streams, time, and JSON safely. **Next: how does a .NET server handle 10,000 concurrent disk, HTTP, and database calls without blocking threads?** Welcome to Tier 2's finale: Async/Await, Tasks, Cancellation & `IAsyncEnumerable<T>`!",
        },
        nextSlug: "csharp-async-await",
        nextTitle: {
          bn: "Async/Await, Task, Cancellation ও IAsyncEnumerable",
          en: "Async/Await, Tasks, Cancellation & IAsyncEnumerable",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 18: Async/Await, Task, CancellationToken & IAsyncEnumerable
  // =========================================================================
  {
    slug: "csharp-async-await",
    stageId: 1,
    order: 18,
    csharpCurriculumTier: 2,
    codeMode: "csharp-only",
    title: {
      bn: "Async/Await, `Task`, `CancellationToken` ও `IAsyncEnumerable<T>`",
      en: "Async/Await, `Task`, `CancellationToken` & `IAsyncEnumerable<T>`",
    },
    shortTitle: {
      bn: "Async/Await & Tasks",
      en: "Async/Await & Tasks",
    },
    summary: {
      bn: "I/O-bound বনাম CPU-bound কনকারেন্সি, `Task`/`Task<T>`, `async`/`await` স্টেট মেশিন, `Task.WhenAll`, `CancellationToken` প্রোপাগেশন, `IAsyncEnumerable<T>` (`await foreach`), এবং প্রোডাকশনের ৩টি প্রাণঘাতী ফাঁদ (`async void`, `.Result`/`.Wait()` ডেডলক ও স্টারভেশন, ASP.NET Core-এ `Task.Run` অপব্যবহার) শেখো।",
      en: "Master I/O-bound vs. CPU-bound concurrency, `Task`/`Task<T>`, the `async`/`await` state machine, `Task.WhenAll`, `CancellationToken` propagation, `IAsyncEnumerable<T>` (`await foreach`), and the 3 deadly traps (`async void`, `.Result`/`.Wait()` deadlocks & ThreadPool starvation, and `Task.Run` misuse in ASP.NET Core).",
    },
    readMinutes: 18,
    difficulty: "Intermediate",
    prerequisites: ["csharp-files-streams-json"],
    whyItMatters: {
      bn: "আধুনিক ASP.NET Core ওয়েব API, ক্লাউড মাইক্রোসার্ভিস এবং ডেস্কটপ অ্যাপের স্কেলেবিলিটির প্রাণ হলো `async`/`await`। একটি সার্ভার ৩২টি থ্রেড দিয়ে কীভাবে একসাথে ১০,০০০+ HTTP/DB রিকোয়েস্ট সামলায় — আর কেন মাত্র একটি `.Result` বা `async void` পুরো প্রোডাকশন সার্ভারকে থামিয়ে (ThreadPool starvation) বা ক্র্যাশ করিয়ে দিতে পারে — তা জানা প্রতিটি .NET ব্যাকএন্ড ইঞ্জিনিয়ারের জন্য অপরিহার্য।",
      en: "`async`/`await` is the engine behind modern .NET scalability—enabling an ASP.NET Core server with 32 threads to handle 10,000+ concurrent I/O requests. Knowing why a single `.Result` or `async void` can starve the ThreadPool or crash the process separates junior devs from production-ready .NET engineers.",
    },
    mentalModel: {
      heading: {
        bn: "`await` মানে নতুন থ্রেড তৈরি করা নয় — বরং অপেক্ষার সময় বর্তমান থ্রেডটি মুক্ত করে দেওয়া ('There Is No Thread!')",
        en: "`await` Does NOT Spawn a New Thread — It Releases the Current Thread While OS I/O Runs ('There Is No Thread')",
      },
      paragraphs: [
        {
          bn: "প্রথমেই **I/O-bound** বনাম **CPU-bound** কাজের পার্থক্য পরিষ্কার করো। ডেটাবেস কোয়েরি, HTTP কল, বা ডিস্ক রিড হলো **I/O-bound** — এখানে CPU ৯৯% সময় বসে অপেক্ষা করে নেটওয়ার্ক কার্ড বা SSD-এর উত্তরের জন্য। অন্যদিকে ভিডিও এনকোডিং, বড় অ্যারে সর্টিং বা ক্রিপ্টো হ্যাশিং হলো **CPU-bound** — এখানে সত্যিকারের CPU কোর ব্যস্ত থাকে। `async`/`await` তৈরি হয়েছে মূলত I/O-bound কাজের সময় থ্রেড আটকে রাখা বন্ধ করতে!",
          en: "First separate **I/O-bound** work from **CPU-bound** work. Database queries, HTTP calls, and disk reads are **I/O-bound**—the CPU spends 99% of the time waiting on network or SSD hardware. Image compression, password hashing, and heavy math are **CPU-bound**—they actively burn CPU cores. `async`/`await` shines at letting I/O wait without pinning any thread.",
        },
        {
          bn: "যখন তুমি একটি `async` মেথডে `await httpClient.GetStringAsync(url, ct)` লেখো, তখন কম্পাইলার মেথডটিকে একটি **স্টেট মেশিনে** রূপান্তর করে। মেথডটি প্রথম অসম্পূর্ণ `await` পর্যন্ত সিঙ্ক্রোনাসলি চলে, তারপর OS-কে (Windows IOCP / Linux `epoll`) I/O রিকোয়েস্ট পাঠিয়ে **বর্তমান ThreadPool থ্রেডটি সাথে সাথে ফেরত দিয়ে দেয়** যাতে সেটি অন্য ইউজারের HTTP রিকোয়েস্ট সার্ভ করতে পারে! I/O শেষ হলে OS নোটিফিকেশন দেয় এবং যেকোনো ফ্রি ThreadPool থ্রেড বাকি কোড (continuation) চালিয়ে শেষ করে।",
          en: "When an `async` method hits an incomplete `await` (like `await httpClient.GetStringAsync(url, ct)`), the compiler-generated **state machine** registers a continuation with the OS async I/O layer (Windows IOCP / Linux `epoll`) and **immediately returns the ThreadPool thread** to serve other requests. When the network bytes arrive, any free ThreadPool thread resumes the method right after the `await`.",
        },
        {
          bn: "এর ফলে দুটি সোনালি নিয়ম তৈরি হয়: (১) **Async all the way** — কখনো `Task`-এর ওপর `.Result` বা `.Wait()` ডেকে থ্রেড ব্লক কোরো না (UI/লিগ্যাসি অ্যাপে ডেডলক এবং ASP.NET Core-এ ThreadPool starvation ঘটে!); (২) সব অ্যাসিঙ্ক মেথডে **`CancellationToken ct = default`** পাস করো যাতে ক্লায়েন্ট ব্রাউজার বন্ধ করলে বা টাইমআউট হলে ডেটাবেস ও API কল সাথে সাথে বাতিল হয়ে রিসোর্স বাঁচে!",
          en: "This leads to two golden rules: (1) Go **async all the way**—never block on `.Result` or `.Wait()`, which causes deadlocks under a `SynchronizationContext` and ThreadPool starvation in ASP.NET Core; (2) Thread **`CancellationToken`** through every async call so disconnected clients or timeouts abort pending I/O immediately.",
        },
      ],
      analogy: {
        bn: "একজন রেস্টুরেন্ট ওয়েটার (ThreadPool থ্রেড) টেবিল ১-এর অর্ডার কিচেনে (DB/OS I/O) দিয়ে রান্না শেষ না হওয়া পর্যন্ত চুলার সামনে ঠায় দাঁড়িয়ে থাকলে (`.Result`/`.Wait()`) পুরো রেস্টুরেন্ট অচল হয়ে যাবে! আর `await` মানে অর্ডার দিয়েই ওয়েটার ফিরে এসে টেবিল ২ ও ৩-এর অর্ডার নেবে — আর কিচেনের বেল বাজলেই (I/O completion) খাবার পরিবেশন করবে!",
        en: "A blocking `.Wait()` is a waiter standing motionless at the kitchen window until Table 1's steak finishes cooking while Tables 2–20 starve. `await` drops the ticket in the kitchen and immediately serves Tables 2 and 3, returning when the kitchen bell rings.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: দুটি স্বাধীন অ্যাসিঙ্ক API কল `FetchUserAsync()` (200ms) এবং `FetchOrdersAsync()` (200ms) আছে। যদি তুমি লেখো `var u = await FetchUserAsync(); var o = await FetchOrdersAsync();` বনাম `var t1 = FetchUserAsync(); var t2 = FetchOrdersAsync(); await Task.WhenAll(t1, t2);` — দুটির মোট সময় যথাক্রমে কত হবে?",
        en: "Predict first: `FetchUserAsync()` takes 200ms and `FetchOrdersAsync()` takes 200ms independently. Compare `var u = await FetchUserAsync(); var o = await FetchOrdersAsync();` vs. starting both tasks and calling `await Task.WhenAll(t1, t2);` — what is the total elapsed time of each?",
      },
      answer: {
        bn: "প্রথমটিতে **~400ms** (ক্রমিক/sequential — প্রথমটি শেষ না হওয়া পর্যন্ত দ্বিতীয়টি শুরুই হয়নি!), আর দ্বিতীয়টিতে **`Task.WhenAll` দিয়ে ~200ms** (দুটো I/O কল একসাথে ফ্লাইটে ছিল)!",
        en: "The first takes **~400ms** (sequential—the second call doesn't even start until the first finishes), while **`Task.WhenAll` finishes in ~200ms** because both I/O operations run concurrently!",
      },
    },
    visualizerId: "csharp-async-flow",
    visualizerIntro: {
      bn: "নিচের Async ThreadPool ভিজ্যুয়ালাইজারে `Non-blocking await` বনাম `Blocking .Result / .Wait()` টগল করো এবং `Cancel (CancellationToken)` চালু করে দেখো — কীভাবে একটিমাত্র থ্রেড `await` ব্যবহার করে ৩টি HTTP রিকোয়েস্ট কনকারেন্টলি সার্ভ করে, আর `.Result` দিলে বাকি রিকোয়েস্টগুলো স্টারভেশনে আটকে যায়!",
      en: "Toggle `Non-blocking await` vs. `Blocking .Result / .Wait()` and test the `Cancel (CancellationToken)` button below. Watch how one ThreadPool thread serves 3 HTTP requests concurrently with `await`, whereas `.Result` freezes the thread and starves incoming traffic!",
    },
    codeExample: {
      title: {
        bn: "`Task.WhenAll`, `CancellationToken` ও `IAsyncEnumerable<T>` (`await foreach`) একসাথে",
        en: "`Task.WhenAll`, `CancellationToken` & `IAsyncEnumerable<T>` (`await foreach`) in Action",
      },
      description: {
        bn: "কনকারেন্ট I/O ফ্যান-আউট (`Task.WhenAll`), টাইমআউট ক্যান্সেলেশন (`CancellationTokenSource`), এবং অ্যাসিঙ্ক ডেটা স্ট্রিমিং (`IAsyncEnumerable<T>`) দেখানো একটি সম্পূর্ণ রানএবল .NET 8 উদাহরণ।",
        en: "A runnable .NET 8 program demonstrating concurrent fan-out with `Task.WhenAll`, cooperative cancellation with `CancellationToken`, and streaming async pages with `IAsyncEnumerable<T>`.",
      },
      c: {
        code: `// This lesson focuses on C# async/await, Task, CancellationToken, and IAsyncEnumerable<T>.
// In C, non-blocking I/O requires explicit state machines over epoll/kqueue/io_uring or pthreads.
#include <stdio.h>
int main(void) {
    printf("Open the C# tab for the full runnable .NET 8 async/await example.\\n");
    return 0;
}`,
        note: {
          bn: "এই লেসনটি C#-কেন্দ্রিক (`csharp-only` মোডে C ট্যাব লুকানো থাকে)।",
          en: "This lesson is C#-focused (hidden under `csharp-only` mode).",
        },
        runCmd: "gcc note.c -o note && ./note",
      },
      rust: {
        code: `// This lesson focuses on C# async/await, Task, CancellationToken, and IAsyncEnumerable<T>.
// Rust uses lazy poll-based Future<Output = T> driven by an executor like Tokio.
fn main() {
    println!("Open the C# tab for the full runnable .NET 8 async/await example.");
}`,
        note: {
          bn: "এই লেসনটি C#-কেন্দ্রিক (`csharp-only` মোডে Rust ট্যাব লুকানো থাকে)।",
          en: "This lesson is C#-focused (hidden under `csharp-only` mode).",
        },
        runCmd: "rustc note.rs && ./note",
      },
      csharp: {
        code: `using System.Diagnostics;
using System.Runtime.CompilerServices;

using var cts = new CancellationTokenSource(TimeSpan.FromSeconds(5));
CancellationToken ct = cts.Token;

// 1. Concurrent fan-out with Task.WhenAll (~120ms total, NOT 240ms!)
var sw = Stopwatch.StartNew();
Task<string> profileTask = FetchAsync("Profile", 120, ct);
Task<string> ordersTask = FetchAsync("Orders", 120, ct);

string[] results = await Task.WhenAll(profileTask, ordersTask);
sw.Stop();
Console.WriteLine($"Loaded [{string.Join(", ", results)}] concurrently.");

// 2. Async streaming with IAsyncEnumerable<T> + await foreach
await foreach (string batch in StreamAuditPagesAsync(3, ct))
{
    Console.WriteLine($"Received: {batch}");
}

// Output:
// Loaded [Profile:OK, Orders:OK] concurrently.
// Received: Page-1
// Received: Page-2
// Received: Page-3

static async Task<string> FetchAsync(string service, int delayMs, CancellationToken ct)
{
    await Task.Delay(delayMs, ct); // Simulates non-blocking network I/O
    return $"{service}:OK";
}

static async IAsyncEnumerable<string> StreamAuditPagesAsync(
    int totalPages,
    [EnumeratorCancellation] CancellationToken ct = default)
{
    for (int page = 1; page <= totalPages; page++)
    {
        await Task.Delay(30, ct); // Simulates fetching one page from DB/API
        yield return $"Page-{page}";
    }
}`,
        note: {
          bn: "লক্ষ্য করো: `profileTask` ও `ordersTask` প্রথমেই শুরু করে তারপর `await Task.WhenAll(...)` করা হয়েছে যাতে দুটো সমান্তরালে চলে! আর `IAsyncEnumerable<T>`-এ `[EnumeratorCancellation]` অ্যাট্রিবিউটটি নিশ্চিত করে যে `.WithCancellation(ct)` বা সরাসরি পাস করা টোকেন ফরওয়ার্ড হয়।",
          en: "Both I/O tasks start before `await Task.WhenAll(...)` so they overlap in flight, `CancellationToken` flows all the way down, and `IAsyncEnumerable<T>` streams pages lazily without buffering everything in memory.",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "`async`/`await` থ্রেড ব্লক না করে I/O স্কেল করে", en: "`async`/`await` scales I/O by freeing threads during waits" },
        detail: {
          bn: "I/O অপেক্ষার সময় কোনো থ্রেড ব্যস্ত থাকে না ('There Is No Thread') — থ্রেডটি ThreadPool-এ ফিরে গিয়ে অন্য রিকোয়েস্ট হ্যান্ডেল করে।",
          en: "During true async I/O, no ThreadPool thread is blocked; OS completion ports wake a continuation only when bytes arrive.",
        },
      },
      {
        title: { bn: "স্বাধীন I/O-তে `Task.WhenAll`, কিন্তু সবসময় Async All The Way", en: "Overlap independent I/O with `Task.WhenAll`, and stay async all the way" },
        detail: {
          bn: "লুপের ভেতর অপ্রয়োজনে সিরিয়াল `await` দিলে ল্যাটেন্সি যোগ হয়ে যায়; আর `.Result`/`.Wait()` ডাকলে ডেডলক ও ThreadPool starvation ঘটে।",
          en: "Avoid serializing independent network calls; never call `.Result` or `.Wait()` on incomplete tasks.",
        },
      },
      {
        title: { bn: "কখনো `async void` লিখো না (শুধু UI ইভেন্ট হ্যান্ডলার ছাড়া)", en: "Avoid `async void` everywhere except top-level UI event handlers" },
        detail: {
          bn: "`async void` মেথডে এক্সেপশন ঘটলে কলারের `try/catch` তা ধরতে পারে না — পুরো .NET প্রসেস ক্র্যাশ করে! সবসময় `async Task` রিটার্ন করো।",
          en: "Exceptions thrown in `async void` bypass caller `try/catch` blocks and tear down the process. Return `Task` or `Task<T>`.",
        },
      },
      {
        title: { bn: "`CancellationToken` প্রোপাগেট করো এবং বড় অ্যাসিঙ্ক স্ট্রিমে `IAsyncEnumerable<T>` ব্যবহার করো", en: "Propagate `CancellationToken` and stream with `IAsyncEnumerable<T>`" },
        detail: {
          bn: "প্রতিটি `HttpClient`, EF Core ও `Task.Delay` কলে `ct` পাঠাও; আর পেজ-বাই-পেজ ডেটা বা LLM টোকেন স্ট্রিম করতে `await foreach` ব্যবহার করো।",
          en: "Pass `CancellationToken` into every async leaf API, and use `IAsyncEnumerable<T>` + `await foreach` for lazy async streams.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "Concurrency Model", en: "Concurrency Model" },
        c: {
          bn: "ম্যানুয়াল OS থ্রেড (`pthread`) অথবা লো-লেভেল ইভেন্ট লুপ (`epoll`/`kqueue`/`io_uring`) + কলব্যাক স্টেট মেশিন",
          en: "Manual OS threads (`pthread`) or raw event loops (`epoll`/`kqueue`/`io_uring`) with hand-written state machines",
        },
        rust: {
          bn: "জিরো-কস্ট পোল-ভিত্তিক `Future<Output = T>` যা এক্সিকিউটর (`tokio`) ছাড়া চলে না (Lazy/Cold futures)",
          en: "Zero-cost poll-based `Future<Output = T>` driven by an explicit runtime (`tokio`); lazy/cold until polled",
        },
        csharp: {
          bn: "বিল্ট-ইন .NET ThreadPool + হট `Task`/`Task<T>` + কম্পাইলার-জেনারেটেড `async`/`await` স্টেট মেশিন",
          en: "Built-in .NET ThreadPool + hot `Task`/`Task<T>` + compiler-generated `async`/`await` state machines",
        },
      },
      {
        label: { bn: "Memory & Allocation", en: "Memory & Allocation" },
        c: {
          bn: "প্রতি `pthread`-এ ১–৮ MB স্ট্যাক; `epoll`-এ ম্যানুয়াল `malloc`/`free` (সর্বনিম্ন ফুটপ্রিন্ট, সর্বোচ্চ শ্রম)",
          en: "1–8 MB stack per OS thread; raw `epoll` uses manual `malloc`/`free` (tiny footprint, high complexity)",
        },
        rust: {
          bn: "কম্পাইল-টাইমে নির্ভুল সাইজের ইনলাইন স্টেট মেশিন — প্রায় জিরো হিপ অ্যালোকেশন ও নো GC",
          en: "Exact-sized compile-time state machine structs—near-zero heap allocations and no GC",
        },
        csharp: {
          bn: "অ্যাসিঙ্ক সাসপেন্ড হলে `Task` হিপে অ্যালোকেট হয় (GC-ম্যানেজড); হট পাথে `ValueTask<T>` দিয়ে অ্যালোকেশন কমানো যায়",
          en: "Heap-allocated `Task` on async suspension (GC-managed); `ValueTask<T>` eliminates allocations on synchronous hot paths",
        },
      },
      {
        label: { bn: "Cancellation Semantics", en: "Cancellation Semantics" },
        c: {
          bn: "ম্যানুয়াল অ্যাটোমিক ফ্ল্যাগ বা `pthread_cancel` (রিসোর্স লিক হওয়ার ঝুঁকি খুব বেশি)",
          en: "Manual atomic flags or risky `pthread_cancel` (easy to leak locks or heap buffers)",
        },
        rust: {
          bn: "ড্রপ-ভিত্তিক (Implicit): `Future` ড্রপ করলেই কাজ থেমে যায় — তবে cancel-safety খেয়াল রাখতে হয়",
          en: "Implicit drop-based cancellation: dropping a `Future` cancels it automatically (requires cancel-safety awareness)",
        },
        csharp: {
          bn: "কো-অপারেটিভ ও স্পষ্ট: `CancellationToken` প্যারামিটার হিসেবে নিচে পাস করতে হয় এবং `OperationCanceledException` হ্যান্ডেল করা হয়",
          en: "Explicit cooperative cancellation via `CancellationToken` threaded through APIs, throwing `OperationCanceledException`",
        },
      },
      {
        label: { bn: "Ergonomics & Ecosystem", en: "Ergonomics & Ecosystem" },
        c: {
          bn: "স্ট্যান্ডার্ড async সিনট্যাক্স নেই; জটিল I/O কোড লেখা ও মেইনটেইন করা কঠিন",
          en: "No language-level `async`/`await`; composing complex concurrent I/O is verbose and error-prone",
        },
        rust: {
          bn: "দুর্দান্ত `async`/`await`, তবে `Send + 'static`, `Pin`, এবং রানটাইম চয়েস (`tokio` vs `smol`) শেখার কার্ভ আছে",
          en: "Great `async`/`await`, with a steeper learning curve around `Send + 'static`, `Pin`, and choosing an executor (`tokio`)",
        },
        csharp: {
          bn: "সবচেয়ে মসৃণ ইন্ডাস্ট্রি-স্ট্যান্ডার্ড `async`/`await` + BCL জুড়ে একক `Task`/`CancellationToken`/`IAsyncEnumerable<T>`",
          en: "Unified first-class `async`/`await` across the entire BCL (`HttpClient`, EF Core, ASP.NET Core) with one standard runtime",
        },
      },
      {
        label: { bn: "Primary Footgun", en: "Primary Footgun" },
        c: {
          bn: "ডেটা রেস, ইউজ-আফটার-ফ্রি ও কলব্যাক হেল",
          en: "Data races, use-after-free bugs, and callback state-machine spaghetti",
        },
        rust: {
          bn: "অ্যাসিঙ্ক টাস্কে `std::sync::Mutex` বা ব্লকিং I/O চালিয়ে `tokio` ওয়ার্কার থ্রেড আটকে দেওয়া",
          en: "Blocking a `tokio` worker thread with synchronous I/O or holding a lock across `.await`",
        },
        csharp: {
          bn: "`async void` প্রসেস ক্র্যাশ, `.Result`/`.Wait()` ডেডলক ও ThreadPool starvation, এবং ASP.NET Core-এ `Task.Run` অপব্যবহার",
          en: "`async void` process crashes, `.Result`/`.Wait()` deadlocks & ThreadPool starvation, and needless `Task.Run` in ASP.NET Core",
        },
      },
    ],
    quiz: [
      {
        id: "cs-async-q1",
        question: {
          bn: "যখন একটি ASP.NET Core কন্ট্রোলার `await dbContext.Users.ToListAsync(ct);` চালায় এবং ডেটাবেস উত্তর দিতে ৮০ms সময় নেয়, ওই ৮০ms সময়ে কী ঘটে?",
          en: "When an ASP.NET Core endpoint executes `await dbContext.Users.ToListAsync(ct);` and the database takes 80ms to respond, what happens during those 80ms?",
        },
        options: [
          { bn: "একটি নতুন ব্যাকগ্রাউন্ড OS থ্রেড তৈরি হয়ে ৮০ms বসে অপেক্ষা করে", en: "A new background OS thread is spawned and sleeps for 80ms" },
          { bn: "কোনো থ্রেড ব্লক হয় না — ThreadPool থ্রেডটি মুক্ত হয়ে অন্য HTTP রিকোয়েস্ট সার্ভ করে, আর ডেটাবেস রেসপন্স এলে OS I/O নোটিফিকেশন কন্টিনিউয়েশন চালু করে", en: "No thread is blocked—the ThreadPool thread returns to serve other HTTP requests, and OS I/O completion resumes the continuation once bytes arrive" },
          { bn: "পুরো সার্ভার ৮০ms থেমে থাকে", en: "The entire server pauses for 80ms" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "এটিই 'There Is No Thread' নীতি! অ্যাসিঙ্ক I/O OS কার্নেল (IOCP/`epoll`) ব্যবহার করে অপেক্ষা করে, কোনো ম্যানেজড থ্রেড দখল না করেই।",
          en: "True async I/O relies on OS completion ports (`IOCP`/`epoll`) with zero blocked threads while waiting on the network.",
        },
      },
      {
        id: "cs-async-q2",
        question: {
          bn: "একটি সাধারণ সার্ভিস বা ব্যাকগ্রাউন্ড মেথডে `async void ProcessOrderAsync()` লেখা কেন এত বিপজ্জনক?",
          en: "Why is writing `async void ProcessOrderAsync()` in a service or business method so dangerous?",
        },
        options: [
          { bn: "এটি কম্পাইল হতে দ্বিগুণ সময় নেয়", en: "It takes twice as long to compile" },
          { bn: "কলার এটিকে `await` করতে পারে না এবং ভেতরে কোনো এক্সেপশন ছুড়লে কলারের `try/catch` তা ধরতে পারে না — ফলে পুরো .NET প্রসেস ক্র্যাশ করতে পারে!", en: "Callers cannot `await` it, and any unhandled exception escapes the caller's `try/catch` directly onto the SynchronizationContext/ThreadPool, crashing the process!" },
          { bn: "`async void` মেথডের ভেতরে `await` লেখা যায় না", en: "You cannot use `await` inside an `async void` method" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`async Task` এক্সেপশনকে রিটার্ন করা `Task` অবজেক্টের ভেতর বন্দী করে যাতে কলার `try { await ... } catch` দিয়ে ধরতে পারে। `async void`-এ কোনো `Task` না থাকায় এক্সেপশন সরাসরি আনহ্যান্ডেলড ক্র্যাশ ঘটায়।",
          en: "`async Task` captures exceptions on the returned `Task` for caller `try/catch`; `async void` has no `Task`, turning exceptions into fatal unhandled crashes.",
        },
      },
      {
        id: "cs-async-q3",
        question: {
          bn: "ASP.NET Core-এ একটি অ্যাসিঙ্ক মেথডের ওপর `.Result` বা `.Wait()` কল করলে (Sync-over-Async) উচ্চ ট্র্যাফিকে কী বিপর্যয় ঘটে?",
          en: "Under high traffic in ASP.NET Core, what happens if an endpoint blocks on an async call using `.Result` or `.Wait()` (sync-over-async)?",
        },
        options: [
          { bn: "রিকোয়েস্ট আরও দ্রুত শেষ হয় কারণ `await`-এর স্টেট মেশিন লাগে না", en: "Requests finish faster because no state machine is needed" },
          { bn: "**ThreadPool Starvation**: I/O অপেক্ষায় থ্রেডগুলো ব্লক হয়ে আটকে যায়, নতুন রিকোয়েস্ট কিউতে জমে থাকে এবং সার্ভারের রেসপন্স টাইম আকাশচুম্বী হয়ে টাইমআউট শুরু হয়", en: "**ThreadPool Starvation**: worker threads sit pinned waiting on I/O, starving incoming requests and even async continuations until latency spikes and requests time out" },
          { bn: "CLR স্বয়ংক্রিয়ভাবে `.Result`-কে `await`-এ রূপান্তর করে দেয়", en: "The CLR automatically rewrites `.Result` into `await`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "ASP.NET Core-এ `SynchronizationContext` না থাকলেও `.Result`/`.Wait()` একটি ThreadPool থ্রেড ব্লক করে রাখে এবং আরেকটি থ্রেড দরকার হয় কন্টিনিউয়েশন চালানোর জন্য! লোড বাড়লেই সব থ্রেড শেষ হয়ে সার্ভার জ্যাম হয়ে যায়।",
          en: "Blocking a ThreadPool thread while waiting on work that itself needs a ThreadPool thread to complete rapidly exhausts the ThreadPool under load.",
        },
      },
      {
        id: "cs-async-q4",
        question: {
          bn: "ASP.NET Core-এর একটি HTTP কন্ট্রোলার অ্যাকশনে `await Task.Run(() => ComputeHash(data))` দিয়ে কাজ র‍্যাপ করা সাধারণত অ্যান্টি-প্যাটার্ন কেন?",
          en: "Why is wrapping work in `await Task.Run(() => ...)` inside an ASP.NET Core HTTP controller action generally an anti-pattern?",
        },
        options: [
          { bn: "কারণ ASP.NET Core-এ `Task.Run` নিষিদ্ধ এবং রানটাইম এরর দেয়", en: "Because `Task.Run` throws `NotSupportedException` in ASP.NET Core" },
          { bn: "কারণ রিকোয়েস্টটি **ইতিমধ্যেই একটি ThreadPool থ্রেডে চলছে** — `Task.Run` শুধু আরেকটি ThreadPool থ্রেডে কাজ পাঠিয়ে অপ্রয়োজনীয় কনটেক্সট-সুইচ যোগ করে, স্কেলেবিলিটি বাড়ায় না!", en: "Because the HTTP request is **already executing on a ThreadPool thread**—`Task.Run` merely hops to another ThreadPool thread, adding scheduling overhead without increasing server throughput!" },
          { bn: "কারণ `Task.Run` কখনো রিটার্ন ভ্যালু দিতে পারে না", en: "Because `Task.Run` cannot return a value" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`Task.Run` দুর্দান্ত ডেস্কটপ/মোবাইল UI অ্যাপে (UI থ্রেড ফ্রিজ না করে CPU কাজ অফলোড করতে)। কিন্তু ASP.NET Core-এ কোনো UI থ্রেড নেই — সব রিকোয়েস্ট একই ThreadPool শেয়ার করে!",
          en: "`Task.Run` belongs in UI apps to keep the UI thread responsive during CPU work. On a web server, offloading from one ThreadPool thread to another just wastes context switches.",
        },
      },
      {
        id: "cs-async-q5",
        question: {
          bn: "একটি ডেটাবেস বা রিমোট API থেকে ১০০,০০০ রেকর্ড পেজ-বাই-পেজ স্ট্রিম করে সাথে সাথে প্রসেস করতে (সবগুলো একসাথে র‍্যামে না জমিয়ে) কোন রিটার্ন টাইপটি সেরা?",
          en: "Which return type lets you lazily stream 100,000 records asynchronously from a database or paginated API and process each item as it arrives without buffering all 100,000 in RAM?",
        },
        options: [
          { bn: "`Task<List<Record>>`", en: "`Task<List<Record>>`" },
          { bn: "`IAsyncEnumerable<Record>` (যা `await foreach` দিয়ে পড়া হয়)", en: "`IAsyncEnumerable<Record>` (consumed with `await foreach`)" },
          { bn: "`async void`", en: "`async void`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`Task<List<T>>` পুরো লিস্ট শেষ না হওয়া পর্যন্ত অপেক্ষা করে ও সব ডেটা মেমোরিতে রাখে; `IAsyncEnumerable<T>` প্রতিটি আইটেম বা পেজ আসার সাথে সাথে `yield return` দিয়ে স্ট্রিম করে!",
          en: "`IAsyncEnumerable<T>` combines lazy `yield return` streaming with non-blocking `await`, letting consumers process items via `await foreach` with flat memory.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Asynchronous Programming With async and await (C#)",
        author: "Microsoft Learn",
        section: { bn: "I/O-bound vs. CPU-bound, `Task.WhenAll`, and best practices", en: "I/O-bound vs. CPU-bound, `Task.WhenAll`, and best practices" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/",
      },
      {
        title: "Cancellation in Managed Threads",
        author: "Microsoft Learn",
        section: { bn: "`CancellationTokenSource`, cooperative cancellation & propagation", en: "`CancellationTokenSource`, cooperative cancellation & propagation" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/standard/threading/cancellation-in-managed-threads",
      },
      {
        title: "Async Streams (`IAsyncEnumerable<T>`)",
        author: "Microsoft Learn",
        section: { bn: "`await foreach`, `yield return` in async iterators & `[EnumeratorCancellation]`", en: "`await foreach`, `yield return` in async iterators & `[EnumeratorCancellation]`" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/generate-consume-asynchronous-stream",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "Async/Await ও কনকারেন্সির ৫টি মূল স্তম্ভ",
          en: "5 Pillars of Modern .NET Async/Await",
        },
        intro: {
          bn: "এই ৫টি ধারণা পরিষ্কার হলে অ্যাসিঙ্ক কোড আর কখনো জাদু বা ভয়ের বিষয় মনে হবে না।",
          en: "Internalize these five mental models and async .NET code becomes completely predictable.",
        },
        terms: [
          {
            term: "`Task` & `Task<T>`",
            meaning: {
              bn: "একটি চলমান বা ভবিষ্যতে সম্পন্ন হতে যাওয়া অ্যাসিঙ্ক অপারেশনের প্রতিশ্রুতি (promise), যা স্ট্যাটাস, রেজাল্ট বা এক্সেপশন ধারণ করে।",
              en: "An object representing an ongoing or completed asynchronous operation, carrying its result or captured exception.",
            },
          },
          {
            term: "Async State Machine",
            meaning: {
              bn: "কম্পাইলার প্রতিটি `async` মেথডকে একটি `IAsyncStateMachine` স্ট্রাক্টে রূপান্তর করে যা প্রতিটি `await`-এ পজ ও রিজিউম করতে পারে।",
              en: "The compiler-generated `IAsyncStateMachine` struct that pauses a method at an incomplete `await` and resumes it when the task completes.",
            },
          },
          {
            term: "`Task.WhenAll`",
            meaning: {
              bn: "একাধিক স্বাধীন `Task`-কে একসাথে কনকারেন্টলি চালিয়ে সবগুলো শেষ হওয়া পর্যন্ত নন-ব্লকিং অপেক্ষা করার কম্বিনেটর।",
              en: "Combinator that asynchronously awaits multiple already-started tasks concurrently without blocking threads.",
            },
          },
          {
            term: "`CancellationToken`",
            meaning: {
              bn: "একটি হালকা স্ট্রাক্ট যা কলার থেকে সব অ্যাসিঙ্ক লেয়ারে বাতিল হওয়ার (timeout/abort) সিগন্যাল পৌঁছে দেয়।",
              en: "A lightweight struct propagated down async call chains to cooperatively abort in-flight work on timeout or disconnect.",
            },
          },
          {
            term: "`IAsyncEnumerable<T>`",
            meaning: {
              bn: "`IEnumerable<T>`-এর অ্যাসিঙ্ক সংস্করণ: `async` মেথডে `yield return` করে এবং `await foreach` দিয়ে ধাপে ধাপে পড়া হয়।",
              en: "The asynchronous counterpart to `IEnumerable<T>`, produced with `async`/`yield return` and consumed via `await foreach`.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "অদক্ষ ও বিপজ্জনক পদ্ধতি: সিরিয়াল `await` লুপ ও `.Result` ব্লকিং",
          en: "Anti-Pattern: Accidental Sequential `await` + Blocking `.Result`",
        },
        intro: {
          bn: "নিচের কোডে ৩টি স্বাধীন সার্ভিস কল একটির পর একটি সিরিয়ালি `await` করা হয়েছে (তাই সময় ৩ গুণ!), আর `Main` বা কোনো সিঙ্ক র‍্যাপার `.Result` ডেকে থ্রেড ব্লক করছে!",
          en: "Awaiting independent calls one-by-one multiplies latency by N, while calling `.Result` pins a ThreadPool thread unnecessarily.",
        },
        lang: "csharp",
        code: `static async Task<string> CallServiceAsync(string name)
{
    await Task.Delay(100);
    return $"{name}:200";
}

// SLOW: Awaits sequentially -> ~300ms instead of ~100ms!
string a = await CallServiceAsync("Auth");
string b = await CallServiceAsync("Billing");
string c = await CallServiceAsync("Catalog");

Console.WriteLine($"{a}, {b}, {c} (Sequential: 3 rounds)");`,
        output: `Auth:200, Billing:200, Catalog:200 (Sequential: 3 rounds)`,
        whyItFailed: [
          {
            bn: "`Billing` কলটি `Auth`-এর ওপর নির্ভরশীল নয় — তবুও `Auth` শেষ না হওয়া পর্যন্ত `Billing` শুরুই হয়নি!",
            en: "`Billing` and `Catalog` did not depend on `Auth`, yet each sat idle waiting for the previous round-trip to finish.",
          },
          {
            bn: "আবার কোনো `CancellationToken` পাস না করায় ক্লায়েন্ট কানেকশন কেটে দিলেও সার্ভার ৩টি ব্যাকএন্ড কলই চালিয়ে রিসোর্স নষ্ট করবে।",
            en: "With no `CancellationToken`, an aborted client request still wastes backend and database capacity.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: `async`/`await` স্টেট মেশিন কীভাবে সিঙ্ক অংশ ও কন্টিনিউয়েশন চালায়",
            en: "Step 1: Watching Synchronous Start, Non-Blocking Yield & Resume",
          },
          explain: {
            bn: "খেয়াল করো: একটি `async` মেথড প্রথম অসম্পূর্ণ `await`-এর আগ পর্যন্ত কল করা থ্রেডেই সাথে সাথে চলে, তারপর কলারকে `Task` ফিরিয়ে দেয়!",
            en: "An `async` method executes synchronously right up to its first incomplete `await`, then returns control to its caller.",
          },
          lang: "csharp",
          code: `Task<int> workTask = ComputeAfterIoAsync();
Console.WriteLine("2. Caller continues while I/O is in flight!");

int answer = await workTask;
Console.WriteLine($"4. Final answer: {answer}");

static async Task<int> ComputeAfterIoAsync()
{
    Console.WriteLine("1. Runs synchronously before first incomplete await");
    await Task.Delay(50); // Yields thread immediately!
    Console.WriteLine("3. Resumed continuation after I/O completed");
    return 42;
}`,
          output: `1. Runs synchronously before first incomplete await
2. Caller continues while I/O is in flight!
3. Resumed continuation after I/O completed
4. Final answer: 42`,
          breakdown: [
            {
              bn: "আউটপুটের ক্রম `1 -> 2 -> 3 -> 4` প্রমাণ করে যে `ComputeAfterIoAsync()` প্রথম লাইন চালিয়েই `await Task.Delay(50)`-এ পজ করেছে এবং কন্ট্রোল কলারের কাছে ফিরিয়ে দিয়েছে!",
              en: "The `1 -> 2 -> 3 -> 4` order proves execution runs synchronously until `await Task.Delay(50)`, yields back to the caller (`2`), and resumes (`3`) once complete.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: `Task.WhenAll` দিয়ে সমান্তরাল I/O ফ্যান-আউট",
            en: "Step 2: Parallel I/O Fan-Out With `Task.WhenAll`",
          },
          explain: {
            bn: "সব স্বাধীন `Task` আগে শুরু করো, তারপর একসাথে `await Task.WhenAll(...)` করো — ল্যাটেন্সি ৩ গুণ থেকে কমে ১ রাউন্ড-ট্রিপে নেমে আসবে!",
            en: "Kick off all independent I/O tasks first, then await their combined completion in a single round-trip time.",
          },
          lang: "csharp",
          code: `static async Task<string> CallServiceAsync(string name, int ms)
{
    await Task.Delay(ms);
    return $"{name}:200";
}

Task<string>[] tasks =
[
    CallServiceAsync("Auth", 60),
    CallServiceAsync("Billing", 80),
    CallServiceAsync("Catalog", 40),
];

string[] responses = await Task.WhenAll(tasks);
Console.WriteLine(string.Join(" | ", responses));`,
          output: `Auth:200 | Billing:200 | Catalog:200`,
          breakdown: [
            {
              bn: "`Task.WhenAll` রেজাল্টগুলো ইনপুট টাস্কের **অর্ডার মেনেই** রিটার্ন করে (`Auth`, `Billing`, `Catalog`), যদিও `Catalog` সবার আগে (40ms-এ) শেষ হয়েছিল!",
              en: "`Task.WhenAll` preserves the exact input order of results regardless of which task finished first.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: `CancellationTokenSource` দিয়ে কো-অপারেটিভ ক্যান্সেলেশন ও টাইমআউট",
            en: "Step 3: Cooperative Cancellation & Timeouts With `CancellationToken`",
          },
          explain: {
            bn: "ক্যান্সেলেশন টোকেন কীভাবে নিচের অ্যাসিঙ্ক কলকে `OperationCanceledException` ছুড়ে পরিষ্কারভাবে থামিয়ে দেয় তা দেখো।",
            en: "Propagate `CancellationToken` into inner async operations and catch `OperationCanceledException` cleanly on timeout.",
          },
          lang: "csharp",
          code: `using var cts = new CancellationTokenSource(millisecondsDelay: 80);

try
{
    await SlowQueryAsync(cts.Token);
    Console.WriteLine("Completed");
}
catch (OperationCanceledException)
{
    Console.WriteLine("Query canceled cleanly on timeout!");
}

static async Task SlowQueryAsync(CancellationToken ct)
{
    for (int step = 1; step <= 5; step++)
    {
        ct.ThrowIfCancellationRequested();
        await Task.Delay(50, ct); // Cancels immediately when ct triggers!
    }
}`,
          output: `Query canceled cleanly on timeout!`,
          breakdown: [
            {
              bn: "`Task.Delay(50, ct)` টোকেন রিসিভ করায় ৮০ms পার হওয়ামাত্র কোনো অতিরিক্ত দেরি ছাড়াই `TaskCanceledException` (যা `OperationCanceledException`-এর সাবক্লাস) ছুড়েছে।",
              en: "`TaskCanceledException` derives from `OperationCanceledException`, so catching `OperationCanceledException` handles all standard .NET cancellations.",
            },
            {
              bn: "মনে রাখবে: `CancellationTokenSource` নিজেই `IDisposable` (কারণ টাইমার ধরে রাখে), তাই সবসময় `using var cts = ...;` লেখো!",
              en: "`CancellationTokenSource` implements `IDisposable`—always wrap it in `using` to avoid leaking timers.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: `IAsyncEnumerable<T>` + `await foreach` দিয়ে অ্যাসিঙ্ক স্ট্রিমিং",
            en: "Step 4: Lazy Async Streaming With `IAsyncEnumerable<T>` & `await foreach`",
          },
          explain: {
            bn: "পেজিনেটেড API, লগ টেইল, বা AI টোকেন স্ট্রিমিংয়ে সব ডেটা জমা হওয়ার অপেক্ষা না করে প্রতিটি চাঙ্ক আসামাত্র প্রসেস করো!",
            en: "Stream paginated rows or AI tokens as they arrive using `async IAsyncEnumerable<T>` and `await foreach`.",
          },
          lang: "csharp",
          code: `using System.Runtime.CompilerServices;

static async IAsyncEnumerable<string> StreamTokensAsync(
    [EnumeratorCancellation] CancellationToken ct = default)
{
    string[] chunks = ["Hello", "async", "stream!"];
    foreach (string chunk in chunks)
    {
        await Task.Delay(20, ct);
        yield return chunk;
    }
}

using var cts = new CancellationTokenSource(TimeSpan.FromSeconds(2));
await foreach (string token in StreamTokensAsync().WithCancellation(cts.Token))
{
    Console.Write($"[{token}] ");
}
Console.WriteLine();`,
          output: `[Hello] [async] [stream!] `,
          breakdown: [
            {
              bn: "`[EnumeratorCancellation]` অ্যাট্রিবিউটটি `.WithCancellation(cts.Token)` থেকে পাঠানো টোকেনকে ইটারেটরের ভেতরের `ct` প্যারামিটারে স্বয়ংক্রিয়ভাবে যুক্ত করে।",
              en: "`[EnumeratorCancellation]` wires `.WithCancellation(token)` from the consumer directly into the iterator's `ct` parameter.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "Async/Await কুইক ডিসিশন চিটশিট",
          en: "Async/Await Quick Decision Cheat Sheet",
        },
        items: [
          {
            symbol: "async Task / Task<T>",
            context: { bn: "৯৯% অ্যাসিঙ্ক মেথড", en: "99% of async methods" },
            meaning: {
              bn: "সব অ্যাসিঙ্ক মেথডের স্ট্যান্ডার্ড রিটার্ন টাইপ; এক্সেপশন ও কমপ্লিশন নিরাপদভাবে কলারকে দেয়।",
              en: "Standard return type for async operations, propagating completion and exceptions safely.",
            },
          },
          {
            symbol: "async void",
            context: { bn: "শুধু UI Event Handler", en: "UI Event Handlers ONLY" },
            meaning: {
              bn: "অ্যাওয়েট করা যায় না এবং আনহ্যান্ডেলড এক্সেপশন প্রসেস ক্র্যাশ করায় — সার্ভিস/লাইব্রেরিতে কখনো নয়!",
              en: "Cannot be awaited and crashes the process on unhandled exceptions—never use in services or libraries.",
            },
          },
          {
            symbol: "ValueTask<T>",
            context: { bn: "হট-পাথ ক্যাশড রেজাল্ট", en: "Hot-path cached completions" },
            meaning: {
              bn: "মেথডটি বেশিরভাগ সময় সিঙ্ক্রোনাসলি (যেমন ইন-মেমোরি ক্যাশ থেকে) শেষ হলে `Task<T>` হিপ অ্যালোকেশন বাঁচায়; তবে একবারের বেশি `await` করা যাবে না!",
              en: "Avoids heap-allocating `Task<T>` when results complete synchronously most of the time; must be awaited at most once.",
            },
          },
          {
            symbol: "ConfigureAwait(false)",
            context: { bn: "Reusable NuGet Libraries", en: "Reusable NuGet Libraries" },
            meaning: {
              bn: "লাইব্রেরি কোডে ক্যাপচার্ড `SynchronizationContext`-এ ফিরে আসার বাধ্যবাধকতা এড়ায় (ASP.NET Core-এ ডিফল্টে কোনো `SynchronizationContext` নেই)।",
              en: "Avoids marshaling continuations back to a captured UI `SynchronizationContext` inside general-purpose libraries.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "await Task.WhenAll(t1, t2)",
          type: "Task / Task<T[]>",
          value: "Concurrent fan-out",
          explanation: {
            bn: "দুটো টাস্ক সমান্তরালে শেষ হওয়ার অপেক্ষা করে; একাধিক টাস্ক ফেল করলে `await` প্রথম এক্সেপশন ছুড়বে আর `whenAllTask.Exception` সবগুলো ধরে রাখবে।",
            en: "Awaits all tasks concurrently; `await` rethrows the first fault while the combined task's `AggregateException` retains all faults.",
          },
        },
        {
          expr: "await Task.WhenAny(fetchTask, timeoutTask)",
          type: "Task<Task>",
          value: "First task to finish",
          explanation: {
            bn: "একাধিক রেস করা টাস্কের মধ্যে যেটি সবার আগে শেষ হয় তা ফিরিয়ে দেয় (টাইমআউটের জন্য .NET 6+ এ সরাসরি `task.WaitAsync(timeout, ct)` আরও সহজ!)।",
            en: "Returns whichever task completes first (for simple timeouts, .NET 6+ `task.WaitAsync(TimeSpan)` is even cleaner).",
          },
        },
        {
          expr: "CancellationToken.None",
          type: "CancellationToken",
          value: "Never-canceled token",
          explanation: {
            bn: "টেস্ট বা টপ-লেভেল কলে যখন ক্যান্সেলেশন সোর্স নেই, তখন পরিষ্কারভাবে `CancellationToken.None` (বা `default`) পাস করা হয়।",
            en: "Explicit empty token when no cancellation source exists.",
          },
        },
        {
          expr: "await using var conn = await OpenAsync(ct);",
          type: "IAsyncDisposable",
          value: "Non-blocking async cleanup",
          explanation: {
            bn: "ফ্লাশ বা নেটওয়ার্ক ক্লোজ নিজেই অ্যাসিঙ্ক হলে `IAsyncDisposable` ও `await using` ব্যবহার করে থ্রেড ব্লক ছাড়াই ডিসপোজ করা হয়।",
            en: "`await using` invokes `DisposeAsync()` for resources whose cleanup performs async I/O (like buffered streams or DB connections).",
          },
        },
      ],
      walkthroughTitle: {
        bn: "Async/Await-এর ৩টি প্রাণঘাতী প্রোডাকশন ফাঁদ",
        en: "The 3 Deadly Traps of .NET Async/Await",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: `async void` — আনক্যাচেবল এক্সেপশনে পুরো প্রসেস ক্র্যাশ!",
            en: "Trap 1: `async void` Crashing the Entire Process",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `try
{
    FireAndCrash(); // async void cannot be awaited!
}
catch (Exception ex)
{
    Console.WriteLine($"Never reached: {ex.Message}");
}

static async void FireAndCrash()
{
    await Task.Delay(10);
    throw new InvalidOperationException("Boom inside async void!");
}`,
          errorOutput: `Unhandled exception. System.InvalidOperationException: Boom inside async void!
   at Program.<<Main>$>g__FireAndCrash|0_0()
   (Caller's try/catch was completely bypassed — process terminated!)`,
          correctCode: `try
{
    await RunSafelyAsync();
}
catch (InvalidOperationException ex)
{
    Console.WriteLine($"Caught cleanly: {ex.Message}");
}

static async Task RunSafelyAsync()
{
    await Task.Delay(10);
    throw new InvalidOperationException("Handled cleanly!");
}`,
          explanation: {
            bn: "`async void` মেথড প্রথম `await`-এ কন্ট্রোল ফিরিয়ে দেয়, ফলে কলারের `try/catch` ব্লক আগেই শেষ হয়ে যায়! পরে এক্সেপশন ঘটলে তা সরাসরি ThreadPool-এ আঘাত করে পুরো অ্যাপ ক্র্যাশ করায়।",
            en: "`async void` returns immediately to the caller before the exception occurs, leaving the `try/catch` block and tearing down the entire process.",
          },
        },
        {
          title: {
            bn: "Trap 2: `.Result` / `.Wait()` ডেডলক ও ASP.NET Core ThreadPool Starvation",
            en: "Trap 2: Blocking With `.Result` / `.Wait()` (Deadlock & ThreadPool Starvation)",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `// ANTI-PATTERN: Sync-over-async inside an API controller or UI handler!
public string GetProfile()
{
    // Pins the current thread while waiting for an async continuation that needs a thread!
    // Deadlocks immediately in UI/WPF/legacy ASP.NET; starves ThreadPool in ASP.NET Core!
    return FetchProfileAsync().Result;
}`,
          errorOutput: `Deadlock (UI / SynchronizationContext hangs forever) OR ASP.NET Core ThreadPool Starvation (latency spikes to 30s+ and 503 timeouts under load)`,
          correctCode: `// Async all the way from controller to database/HTTP leaf:
public async Task<string> GetProfileAsync(CancellationToken ct)
{
    return await FetchProfileAsync(ct);
}`,
          explanation: {
            bn: "ডেডলক কেন হয়? UI থ্রেড `.Result`-এ বসে অপেক্ষা করে `FetchProfileAsync` শেষ হওয়ার, কিন্তু `FetchProfileAsync`-এর কন্টিনিউয়েশন চায় ওই একই UI থ্রেডে ফিরে আসতে — কেউ কাউকে ছাড়ে না! আর ASP.NET Core-এ এটি সব ThreadPool থ্রেড জ্যাম করে সার্ভার ডাউন করে দেয়।",
            en: "With a single-threaded `SynchronizationContext`, `.Result` deadlocks because the blocked thread is the exact thread the continuation needs. Without one (ASP.NET Core), blocking threads under load starves the ThreadPool.",
          },
        },
        {
          title: {
            bn: "Trap 3: ASP.NET Core রিকোয়েস্ট হ্যান্ডলারে `Task.Run` অপব্যবহার",
            en: "Trap 3: Wrapping I/O or Request Logic in `Task.Run` Inside ASP.NET Core",
          },
          severity: "perf",
          lang: "csharp",
          incorrectCode: `// ANTI-PATTERN in ASP.NET Core: "fake async" via Task.Run!
app.MapGet("/report", async () =>
{
    // Wastes a 2nd ThreadPool thread and STILL blocks it on synchronous File.ReadAllText!
    return await Task.Run(() => File.ReadAllText("report.json"));
});`,
          errorOutput: `Scalability anti-pattern: consumes 2 ThreadPool thread-hops and still blocks a thread on synchronous I/O!`,
          correctCode: `// Use TRUE async I/O APIs directly — zero blocked threads, zero Task.Run!
app.MapGet("/report", async (CancellationToken ct) =>
{
    return await File.ReadAllTextAsync("report.json", ct);
});`,
          explanation: {
            bn: "সিঙ্ক্রোনাস I/O-কে `Task.Run`-এ মুড়িয়ে দিলে তা সত্যিকারের অ্যাসিঙ্ক হয় না — বরং থ্রেড-হপ বাড়িয়ে সার্ভারের ক্যাপাসিটি আরও কমিয়ে দেয়! সবসময় ট্রু অ্যাসিঙ্ক API (`ReadAllTextAsync`, `ToListAsync`, `GetAsync`) ব্যবহার করো।",
            en: "Wrapping blocking I/O inside `Task.Run` is 'async-over-sync'—it still blocks a ThreadPool thread and adds scheduling overhead. Always call genuine async I/O APIs directly.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "Bounded Concurrency (`SemaphoreSlim` / `Parallel.ForEachAsync`) ও `Task.Run` কখন সঠিক",
          en: "Bounded Concurrency (`Parallel.ForEachAsync` / `SemaphoreSlim`) & When `Task.Run` Actually Fits",
        },
        intro: {
          bn: "১০,০০০ URL-এর ওপর সরাসরি `Task.WhenAll` চালালে নিজের নেটওয়ার্ক সকেট ও টার্গেট API দুটোই ডাউন হয়ে যাবে! প্রোডাকশনে কনকারেন্সি সবসময় সীমাবদ্ধ (bounded) রাখতে হয়।",
          en: "Unbounded `Task.WhenAll` over 10,000 items can exhaust sockets or DDoS downstream services. Production engineers bound concurrency cleanly.",
        },
        blocks: [
          {
            title: {
              bn: "১. .NET 6+ `Parallel.ForEachAsync` দিয়ে Bounded Async Concurrency",
              en: "1. Bounded Async Fan-Out With `Parallel.ForEachAsync`",
            },
            body: {
              bn: "`MaxDegreeOfParallelism = 8` সেট করলে ১০,০০০ আইটেমের মধ্যে এক মুহূর্তে সর্বোচ্চ ৮টি অ্যাসিঙ্ক রিকোয়েস্ট ফ্লাইটে থাকবে — রিসোর্স সুরক্ষিত, গতিও দারুণ!",
              en: "`Parallel.ForEachAsync` caps in-flight async operations cleanly while propagating `CancellationToken` automatically.",
            },
            lang: "csharp",
            code: `var urls = new[] { "https://a.test", "https://b.test", "https://c.test" };
var opts = new ParallelOptions { MaxDegreeOfParallelism = 4, CancellationToken = ct };

await Parallel.ForEachAsync(urls, opts, async (url, token) =>
{
    await Task.Delay(50, token); // Replace with await httpClient.GetAsync(url, token)
});`,
          },
          {
            title: {
              bn: "২. তাহলে `Task.Run` আসলেই কোথায় ব্যবহার করবে?",
              en: "2. When IS `Task.Run` the Right Tool?",
            },
            body: {
              bn: "(ক) **WPF / MAUI / WinForms UI অ্যাপে** ভারী CPU কাজ (ইমেজ রিসাইজ, বড় JSON পার্সিং) ব্যাকগ্রাউন্ডে পাঠাতে যাতে UI ফ্রিজ না হয়; (খ) **একক রিকোয়েস্টে CPU-bound প্যারালালিজম** দরকার হলে (সতর্কভাবে)। কখনোই ASP.NET Core-এ I/O র‍্যাপ করতে নয়!",
              en: "Use `Task.Run` at the top level of desktop/mobile UI apps to keep the UI thread responsive during CPU-heavy work—never inside library methods or to disguise blocking server I/O.",
            },
          },
        ],
        checklist: [
          {
            bn: "সর্বদা Async All The Way অনুসরণ করো — প্রোডাকশন কোডে `.Result`, `.Wait()`, বা `.GetAwaiter().GetResult()` নিষিদ্ধ।",
            en: "Stay async all the way—ban `.Result`, `.Wait()`, and `.GetAwaiter().GetResult()` on incomplete tasks.",
          },
          {
            bn: "সব অ্যাসিঙ্ক মেথড `Task`/`Task<T>` রিটার্ন করবে এবং নামে `Async` সাফিক্স ও শেষে `CancellationToken ct = default` রাখবে।",
            en: "Return `Task`/`Task<T>`, suffix method names with `Async`, and accept `CancellationToken ct = default`.",
          },
          {
            bn: "স্বাধীন I/O কলগুলো `Task.WhenAll` দিয়ে ওভারল্যাপ করো; বড় ব্যাচে `Parallel.ForEachAsync` দিয়ে কনকারেন্সি সীমাবদ্ধ রাখো।",
            en: "Overlap independent I/O with `Task.WhenAll`, and cap large fan-outs with `Parallel.ForEachAsync`.",
          },
          {
            bn: "কখনো `async void` লিখো না (UI ইভেন্ট হ্যান্ডলার ছাড়া) এবং ASP.NET Core-এ `Task.Run` দিয়ে I/O র‍্যাপ কোরো না।",
            en: "Never write `async void` outside UI events, and never wrap server I/O in `Task.Run`.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: টাইমআউট-সুরক্ষিত কনকারেন্ট ড্যাশবোর্ড লোডার",
          en: "Mini Challenge: Timeout-Protected Concurrent Dashboard Loader",
        },
        prompt: {
          bn: "একটি `LoadDashboardAsync(CancellationToken ct)` মেথড লেখো যা `FetchMetricsAsync(ct)` (80ms) ও `FetchAlertsAsync(ct)` (120ms) দুটি কাজকে `Task.WhenAll` দিয়ে সমান্তরালে চালায়, `CancellationToken` দুটোতেই পাস করে, এবং `CancellationTokenSource` দিয়ে ২০০ms টাইমআউট সেট করে রেজাল্ট প্রিন্ট করে।",
          en: "Write `LoadDashboardAsync(CancellationToken ct)` that runs `FetchMetricsAsync(ct)` (80ms) and `FetchAlertsAsync(ct)` (120ms) concurrently with `Task.WhenAll`, threads `ct` into both, and invokes it under a 200ms `CancellationTokenSource` timeout.",
        },
        hint: {
          bn: "দুটো `Task<string>` ভ্যারিয়েবলে আগে শুরু করো, তারপর `await Task.WhenAll(metricsTask, alertsTask)` করো, আর `cts.Token` পাস করো।",
          en: "Start both tasks first, await `Task.WhenAll`, and pass `cts.Token` down to every `Task.Delay`.",
        },
        lang: "csharp",
        sampleSolution: `using var cts = new CancellationTokenSource(TimeSpan.FromMilliseconds(200));

try
{
    var (metrics, alerts) = await LoadDashboardAsync(cts.Token);
    Console.WriteLine($"Dashboard ready -> {metrics} | {alerts}");
}
catch (OperationCanceledException)
{
    Console.WriteLine("Dashboard timed out!");
}

static async Task<(string Metrics, string Alerts)> LoadDashboardAsync(CancellationToken ct)
{
    Task<string> metricsTask = FetchAsync("Metrics:99.9%", 80, ct);
    Task<string> alertsTask = FetchAsync("Alerts:0", 120, ct);

    await Task.WhenAll(metricsTask, alertsTask);
    return (await metricsTask, await alertsTask);
}

static async Task<string> FetchAsync(string payload, int delayMs, CancellationToken ct)
{
    await Task.Delay(delayMs, ct);
    return payload;
}`,
      },
      nextBridge: {
        text: {
          bn: "অভিনন্দন! তুমি Modern C# Tier 2-এর পুরো যাত্রা (Generics -> Nullable -> Delegates/Events -> Iterators -> LINQ -> Records/Patterns -> Files/JSON -> Async/Await) সম্পন্ন করেছো! **এবার সময় আসল ব্যাকএন্ড সার্ভারে নামার:** দেখো কীভাবে ASP.NET Core-এর Middleware পাইপলাইন এবং Dependency Injection (`Transient`/`Scoped`/`Singleton`) প্রতিটি অ্যাসিঙ্ক HTTP রিকোয়েস্টকে অর্কেস্ট্রেট করে!",
          en: "Congratulations—you have conquered the entire Modern C# Tier 2 curriculum! **Now put your async & modern C# skills into production backend architecture:** step into ASP.NET Core's Middleware Pipeline and Dependency Injection lifetimes (`Transient`, `Scoped`, `Singleton`)!",
        },
        nextSlug: "dotnet-aspnetcore-di",
        nextTitle: {
          bn: "ASP.NET Core Middleware পাইপলাইন ও DI Lifetime",
          en: "ASP.NET Core Middleware Pipeline & DI Lifetimes",
        },
      },
    },
  },
];
