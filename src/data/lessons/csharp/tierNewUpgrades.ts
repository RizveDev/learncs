import type { LessonData } from "@/types/content";

export const CSHARP_NEW_UPGRADE_LESSONS: LessonData[] = [
  // =========================================================================
  // NEW LESSON 38: C# 13 & C# 14 Modern Language Deep Dive + .NET 10 File-Based Apps
  // =========================================================================
  {
    slug: "csharp-13-14-modern-features",
    stageId: 1,
    order: 38,
    csharpCurriculumTier: 2,
    codeMode: "csharp-only",
    title: {
      bn: "C# 13 ও C# 14 মডার্ন ফিচার এবং .NET 10 File-Based Apps",
      en: "C# 13 & C# 14 Modern Features and .NET 10 File-Based Apps",
    },
    shortTitle: {
      bn: "C# 13/14 ও .NET 10",
      en: "C# 13/14 & .NET 10",
    },
    summary: {
      bn: "`dotnet run app.cs` (file-based apps), `params` collections, `System.Threading.Lock`, `allows ref struct`, C# 14 **extension members**, `field` keyword, null-conditional assignment (`?.=`), `nameof(List<>)`, এবং `Span<T>` implicit conversions — সবগুলো বাস্তব প্রোডাকশন ট্র্যাপসহ।",
      en: "Master `.NET 10` file-based apps (`dotnet run app.cs`), `params` collections, `System.Threading.Lock`, `allows ref struct`, C# 14 **extension members**, the `field` keyword, null-conditional assignment (`?.=`), `nameof(List<>)`, and expanded `Span<T>` conversions—with real traps.",
    },
    readMinutes: 20,
    difficulty: "Intermediate",
    prerequisites: ["csharp-modern-records-patterns", "csharp-generics-variance"],
    whyItMatters: {
      bn: "অনেক .NET ডেভেলপার এখনো ২০১৮ সালের C# 8 স্টাইলে কোড লেখে — প্রতিবার ছোট স্ক্রিপ্টের জন্য `.csproj` বানায়, `lock (new object())` লিখে পুরোনো `Monitor` ওভারহেড দেয়, প্রোপার্টি ভ্যালিডেশনের জন্য অযথা private `_name` ফিল্ড ঘোষণা করে, অথবা `params T[]` দিয়ে প্রতি কলে নতুন হিপ অ্যারে অ্যালোকেট করে। C# 13/14 ও .NET 10 (LTS) তোমার দৈনন্দিন কোডকে আরও ছোট, নিরাপদ এবং জিরো-অ্যালোকেশন করে তোলে।",
      en: "Many .NET developers still write C# 8 idioms—scaffolding a `.csproj` for throwaway scripts, allocating hidden arrays with `params T[]`, declaring verbose backing fields, or locking with legacy `object` monitors. C# 13/14 and .NET 10 (LTS) unlock cleaner syntax and dramatically lower heap pressure.",
    },
    mentalModel: {
      heading: {
        bn: "মডুলার সুইস আর্মি নাইফ: পুরোনো ভারী বক্স না খুলেই দ্রুত, নিরাপদ ও কম-অ্যালোকেশন কাজ",
        en: "The Precision Toolkit: Less Boilerplate, Zero Hidden Allocations, Safer Semantics",
      },
      paragraphs: [
        {
          bn: "একটি সাধারণ চায়ের দোকানে যেমন এক কাপ চা বানাতে পুরো ক্যাটারিং কিচেন ভাড়া করতে হয় না, ঠিক তেমনি .NET 10-এর **file-based apps** দিয়ে কোনো `.csproj`/`.sln` ছাড়াই একটি মাত্র `app.cs` ফাইল চালানো যায় (`dotnet run app.cs`)। `#:package`, `#:sdk`, এবং `#:property` ডিরেক্টিভ দিয়ে প্যাকেজ ও SDK যোগ করে প্রয়োজনে সেটিকে Native AOT-তে পাবলিশও করা যায়।",
          en: "You do not rent a banquet kitchen just to boil one cup of tea. Similarly, .NET 10 **file-based apps** let you execute a single standalone `app.cs` via `dotnet run app.cs`—complete with inline `#:package`, `#:sdk`, and `#:property` directives and Native AOT publishing.",
        },
        {
          bn: "**C# 13** মূলত পারফরম্যান্স ও লাইব্রেরি-লেভেল ইর্গোনমিক্সে ফোকাস করেছে: `params ReadOnlySpan<T>` (জিরো-অ্যালোকেশন ভ্যারিয়াডিক কল), `System.Threading.Lock` (নতুন দ্রুত লক প্রিমিটিভ), `allows ref struct` (জেনেরিকে `Span<T>` পাস করা), `\\e` escape, object initializer-এ `^` ইনডেক্স, এবং `[OverloadResolutionPriority]`।",
          en: "**C# 13** sharpens performance and library ergonomics: `params ReadOnlySpan<T>` for allocation-free variadic calls, `System.Threading.Lock` for lighter synchronization, `allows ref struct` generic anti-constraints, `\\e` escape literals, `^` in initializers, and `[OverloadResolutionPriority]`.",
        },
        {
          bn: "**C# 14** (`.NET 10` LTS) এনেছে বড় সিনট্যাক্স আপগ্রেড: নতুন `extension` ব্লক দিয়ে **extension properties, operators ও static extension members**, কম্পাইলার-তৈরি ব্যাকিং ফিল্ড অ্যাক্সেসের জন্য **`field` কিওয়ার্ড**, null-safe অ্যাসাইনমেন্ট (`customer?.Order = ...`), unbound generic-এ `nameof(List<>)`, সিম্পল ল্যাম্বডায় `ref`/`in`/`out` মডিফায়ার, এবং আরও সহজ `Span<T>`/`ReadOnlySpan<T>` implicit conversions।",
          en: "**C# 14** (.NET 10 LTS) upgrades everyday expressiveness: `extension` blocks supporting **extension properties, operators, and static members**, the contextual **`field`** keyword for validated properties, null-conditional assignment (`?.=`), `nameof(List<>)`, parameter modifiers on untyped lambdas, and richer implicit `Span<T>` conversions.",
        },
      ],
      analogy: {
        bn: "আগে প্রতিবার ডেলিভারি পাঠাতে নতুন খালি কার্ডবোর্ড বক্স (`params T[]`) বানিয়ে কুরিয়ারে দিতে হতো; `params ReadOnlySpan<T>` হলো হাতে রাখা ট্রে থেকেই সরাসরি আইটেম দেখিয়ে দেওয়া — কোনো এক্সট্রা বক্সিং বা হিপ গার্বেজ নেই!",
        en: "Classic `params T[]` buys a brand-new cardboard box on every call; `params ReadOnlySpan<T>` hands a stack tray directly across the counter with zero heap garbage.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "একটি ক্লাসে `private readonly Lock _gate = new();` ডিক্লেয়ার করে যদি ভুল করে `object g = _gate; lock (g) { ... }` লেখো, তাহলে .NET 9/10-এ কী ঘটবে?",
        en: "If you declare `private readonly Lock _gate = new();` but accidentally write `object g = _gate; lock (g) { ... }`, what happens in .NET 9/10?",
      },
      answer: {
        bn: "কম্পাইলার `g`-এর স্ট্যাটিক টাইপ `object` দেখে পুরোনো `Monitor.Enter(g)` ব্যবহার করবে—নতুন `Lock.EnterScope()` নয়! ফলে একটি `Lock` অবজেক্টে দুটি ভিন্ন লক মেকানিজম মিশে **Thread Safety সম্পূর্ণ ভেঙে যাবে** (রেস কন্ডিশন!)।",
        en: "Because `g` is statically typed as `object`, the compiler emits legacy `Monitor.Enter(g)` instead of `Lock.EnterScope()`! Mixing both locks on the same `Lock` instance silently breaks mutual exclusion and causes race conditions.",
      },
    },
    visualizerId: "csharp-oop-heap",
    visualizerIntro: {
      bn: "ক্লাসিক `params T[]` বনাম `params ReadOnlySpan<T>` এবং `Lock` অবজেক্টের হিপ/স্ট্যাক আচরণ মেমোরি লেআউট ভিউতে তুলনা করে দেখো।",
      en: "Inspect how classic heap-allocated parameter arrays and wrapper objects contrast with modern stack-backed slices and direct lock scopes.",
    },
    codeExample: {
      title: {
        bn: "এক ফাইলে C# 13/14 ও .NET 10 File-Based App",
        en: "C# 13/14 Idioms Inside a .NET 10 File-Based App",
      },
      description: {
        bn: "`.csproj` ছাড়াই `dotnet run app.cs` দিয়ে চালাও—`field`, `params ReadOnlySpan<int>`, `System.Threading.Lock`, `extension` ব্লক ও `?.=` একসাথে।",
        en: "Run directly with `dotnet run app.cs` (zero `.csproj`)—combining `field`, `params ReadOnlySpan<int>`, `System.Threading.Lock`, `extension` blocks, and `?.=`.",
      },
      c: {
        code: `// C comparison: explicit slice (ptr + len) avoids heap allocation
#include <stdio.h>
#include <stddef.h>

int sum_slice(const int *values, size_t len) {
    int total = 0;
    for (size_t i = 0; i < len; i++) total += values[i];
    return total;
}

int main(void) {
    int nums[] = {10, 20, 30};
    printf("Sum=%d\\n", sum_slice(nums, 3));
    return 0;
}`,
        note: {
          bn: "C-তে শুরু থেকেই `(pointer, length)` পাস করে zero-alloc কাজ করা হয়; C# 13 `params ReadOnlySpan<int>` একই আইডিয়া নিরাপদ ও bounds-checked ভাবে দেয়।",
          en: "C has always passed `(pointer, length)` slices manually; C# 13 `params ReadOnlySpan<int>` brings that zero-alloc pattern with full bounds checking.",
        },
        runCmd: "gcc -O2 app.c -o app && ./app",
      },
      rust: {
        code: `// Rust comparison: slices (&[i32]) + Mutex<i64> + Result validation
use std::sync::Mutex;

fn sum(values: &[i32]) -> i32 {
    values.iter().sum()
}

struct MetricBox { hits: Mutex<i64> }
impl MetricBox {
    fn record_hit(&self) { *self.hits.lock().unwrap() += 1; }
}

fn main() {
    let m = MetricBox { hits: Mutex::new(0) };
    m.record_hit();
    println!("Sum={}", sum(&[10, 20, 30]));
}`,
        note: {
          bn: "Rust-এ `&[i32]` এবং `Mutex<T>` ডিফল্টেই ডেটা প্রোটেক্ট করে; C# 13 `System.Threading.Lock` ও `ReadOnlySpan<T>` সেই একই ergonomics ও স্পিড এনে দেয়।",
          en: "Rust bakes slices (`&[T]`) and data-owning `Mutex<T>` into the type system; C# 13's `ReadOnlySpan<T>` and `Lock` close much of that performance gap.",
        },
        runCmd: "rustc -O app.rs && ./app",
      },
      csharp: {
        code: `// Save as app.cs and run with: dotnet run app.cs (.NET 10 SDK)
#:property Nullable=enable

var stats = new MetricBox { Name = "  checkout  " };
Console.WriteLine($"Name={stats.Name}, Sum={MetricBox.Sum(10, 20, 30)}");

MetricBox? maybeBox = null;
maybeBox?.Name = ComputeExpensiveName(); // C# 14: RHS NOT even evaluated!

Console.WriteLine(nameof(List<>)); // C# 14: "List"
Console.WriteLine("  hello  ".TrimmedLength); // C# 14 extension property!

public sealed class MetricBox
{
    private readonly Lock _gate = new(); // C# 13: System.Threading.Lock
    private long _hits;

    public string Name
    {
        get => field;
        set => field = string.IsNullOrWhiteSpace(value)
            ? throw new ArgumentException("Required")
            : value.Trim();
    } = "default";

    public void RecordHit()
    {
        lock (_gate) { _hits++; } // Emits Lock.EnterScope()!
    }

    // C# 13: zero-allocation params collection
    public static int Sum(params ReadOnlySpan<int> values)
    {
        int total = 0;
        foreach (var v in values) total += v;
        return total;
    }
}

public static class StringExt
{
    extension(string source) // C# 14 extension member block
    {
        public int TrimmedLength => source.Trim().Length;
    }
}

static string ComputeExpensiveName() => throw new Exception("Should not run!");`,
        note: {
          bn: "`dotnet run app.cs` চালানোর জন্য .NET 10 SDK প্রয়োজন। `lock (_gate)` কম্পাইলারে স্বয়ংক্রিয়ভাবে `using (_gate.EnterScope())` প্যাটার্নে রূপান্তরিত হয়।",
          en: "Requires the .NET 10 SDK for `dotnet run app.cs`. The compiler lowers `lock (_gate)` directly to `using (_gate.EnterScope())`.",
        },
        runCmd: "dotnet run app.cs",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "`dotnet run app.cs` প্রোটোটাইপিং ঘর্ষণ কমায়", en: "File-based apps kill boilerplate" },
        detail: {
          bn: "`#:package`, `#:sdk` ও `#:property` দিয়ে একটি স্ক্রিপ্ট চালিয়ে পরে প্রয়োজন হলে `.csproj`-এ কনভার্ট করা যায়।",
          en: "Use `#:package`, `#:sdk`, and `#:property` for single-file tools and convert cleanly to a `.csproj` when it grows.",
        },
      },
      {
        title: { bn: "`System.Threading.Lock`-কে কখনো `object` হিসেবে পাস কোরো না", en: "Never box or upcast `Lock` to `object`" },
        detail: {
          bn: "`lock ((object)_gate)` আলাদা `Monitor` লক নেয় — একই সাথে দুটি থ্রেড ক্রিটিক্যাল সেকশনে ঢুকে পড়বে।",
          en: "Upcasting to `object` bypasses `EnterScope()` and uses the legacy Monitor sync block, silently breaking thread safety.",
        },
      },
      {
        title: { bn: "C# 14 `extension` ও `field` বয়লারপ্লেট কমায়", en: "Cleaner APIs with `extension` & `field`" },
        detail: {
          bn: "এখন প্রপার্টি ভ্যালিডেশনের জন্য আলাদা private ফিল্ড এবং extension property-র জন্য হেল্পার মেথডের দরকার নেই।",
          en: "Access compiler-synthesized backing fields via `field` and expose extension properties/operators cleanly.",
        },
      },
    ],
    tradeoffColumns: ["Classic C# 8–12", "C# 13 (.NET 9)", "C# 14 (.NET 10 LTS)"],
    tradeoffs: [
      {
        label: { bn: "Variadic params", en: "Variadic `params`" },
        c: { bn: "শুধু `params T[]` (হিপ অ্যালোকেশন)", en: "`params T[]` only (heap allocation)" },
        rust: { bn: "`params ReadOnlySpan<T>` / `List<T>`", en: "`params ReadOnlySpan<T>` / collections" },
        csharp: { bn: "`params` + উন্নত `Span<T>` implicit conversions", en: "`params` + richer `Span<T>` conversions" },
      },
      {
        label: { bn: "Locking primitive", en: "Locking Primitive" },
        c: { bn: "`lock (object)` (`Monitor` sync block)", en: "`lock (object)` (`Monitor` sync block)" },
        rust: { bn: "`System.Threading.Lock` (`EnterScope()`)", en: "`System.Threading.Lock` (`EnterScope()`)" },
        csharp: { bn: "`System.Threading.Lock` + JIT optimizations", en: "`System.Threading.Lock` + JIT opts" },
      },
      {
        label: { bn: "Extensions & Properties", en: "Extensions & Properties" },
        c: { bn: "শুধু extension method ও ম্যানুয়াল `_backingField`", en: "Methods only + manual `_backingField`" },
        rust: { bn: "Partial properties ও indexers", en: "Partial properties & indexers" },
        csharp: { bn: "`extension` ব্লক (properties/operators) + `field`", en: "`extension` members + `field` keyword" },
      },
    ],
    quiz: [
      {
        id: "cs1314-q1",
        question: {
          bn: "একটি হট-পাথ ASP.NET Core সার্ভিসে `private readonly Lock _lock = new();` ব্যবহারের পর ডেভেলপার একটি হেল্পার `ExecuteLocked(object syncRoot)`-এ `_lock` পাস করে `lock (syncRoot)` চালালো। প্রোডাকশনে কী ঘটবে?",
          en: "A developer stores `private readonly Lock _lock = new();` and passes it into `ExecuteLocked(object syncRoot)` which runs `lock (syncRoot)`. What breaks in production?",
        },
        options: [
          { bn: "কম্পাইল-টাইমে হার্ড এরর দেবে", en: "It fails to compile immediately" },
          { bn: "একই ইনস্ট্যান্সে `Lock.EnterScope()` ও `Monitor.Enter(object)` মিশে গিয়ে Mutual Exclusion ভেঙে যাবে (race condition)", en: "It silently mixes `Lock.EnterScope()` and `Monitor.Enter(object)`, breaking mutual exclusion under concurrency" },
          { bn: "`Lock` স্বয়ংক্রিয়ভাবে `Monitor`-কে `EnterScope()`-এ রিডাইরেক্ট করবে", en: "`Lock` automatically redirects `Monitor` calls to `EnterScope()`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`lock` কিওয়ার্ড স্ট্যাটিক টাইপ দেখে কোড জেনারেট করে। `object` হিসেবে পাস করলে পুরোনো `Monitor` sync block ব্যবহার হয়, তাই দুটি ভিন্ন লক তৈরি হয় এবং দুটি থ্রেড একই সাথে ডেটা করাপ্ট করে!",
          en: "C# binds `lock` based on the compile-time static type. Typing the parameter as `object` lowers to legacy `Monitor.Enter`, creating a separate lock domain from `Lock.EnterScope()`.",
        },
      },
      {
        id: "cs1314-q2",
        question: {
          bn: "একটি ক্লাসে `public string field = \"old\";` আগে থেকেই আছে এবং C# 14-এ তুমি প্রোপার্টির ভেতরে `set => field = value.Trim();` লিখলে। কম্পাইলার কোনটি অ্যাক্সেস করবে?",
          en: "If a legacy class already declares a member named `field` and in C# 14 you write `set => field = value.Trim();`, what happens?",
        },
        options: [
          { bn: "সবসময় কম্পাইলার-সিনথেসাইজড ব্যাকিং ফিল্ডই অগ্রাধিকার পাবে", en: "The synthesized backing field always wins" },
          { bn: "সম্ভাব্য অ্যাম্বিগুইটি সতর্কতা/কনফ্লিক্ট — পূর্বের ফিল্ডের জন্য `@field` বা `this.field` ব্যবহার করতে হয়", en: "Naming conflict: `field` is contextual inside accessors, so use `@field` or `this.field` to reference the legacy member" },
          { bn: "ক্লাসটি `abstract` না হলে কম্পাইল হবে না", en: "It only compiles on `abstract` classes" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`field` একটি contextual keyword। প্রোপার্টি অ্যাক্সেসরের ভেতর এটি ব্যাকিং ফিল্ড বোঝায়; পুরোনো সদস্যের নাম `field` হলে `@field` বা `this.field` দিয়ে স্পষ্ট করতে হবে।",
          en: "`field` is contextual inside property accessors to preserve backwards compatibility—disambiguate existing fields named `field` using `@field` or `this.field`.",
        },
      },
      {
        id: "cs1314-q3",
        question: {
          bn: "`C# 14`-এ `user?.Profile = LoadProfileFromDb();` লিখলে এবং `user == null` হলে `LoadProfileFromDb()` কতবার কল হবে?",
          en: "In C# 14, given `user?.Profile = LoadProfileFromDb();` when `user` is `null`, how many times does `LoadProfileFromDb()` execute?",
        },
        options: [
          { bn: "১ বার, কিন্তু রিটার্ন ভ্যালু ফেলে দেওয়া হবে", en: "Once, and the return value is discarded" },
          { bn: "০ বার — বাম দিক `null` হলে ডান দিক (RHS) শর্ট-সার্কিট হয়ে ইভালুয়েটই হয় না", en: "Zero times—when the left side is `null`, evaluation short-circuits and the RHS never runs" },
          { bn: "NullReferenceException ছুড়বে", en: "Throws `NullReferenceException`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Null-conditional assignment (`?.=`) শর্ট-সার্কিট করে: বাম দিকের রিসিভার `null` হলে ডান পাশের মেথড বা এক্সপ্রেশন একেবারেই এক্সিকিউট হয় না!",
          en: "Null-conditional assignment short-circuits cleanly; when the receiver is `null`, the right-hand side is never evaluated.",
        },
      },
      {
        id: "cs1314-q4",
        question: {
          bn: "একটি লাইব্রেরিতে `Log(params string[] items)` ও `Log(params ReadOnlySpan<string> items)` দুটি ওভারলোড একসাথে রাখলে কনজ্যুমাররা `Log(\"a\", \"b\")` কল করলে কী ঘটবে?",
          en: "When a library offers both `Log(params string[] items)` and `Log(params ReadOnlySpan<string> items)`, what happens to callers writing `Log(\"a\", \"b\")` in C# 13+?",
        },
        options: [
          { bn: "কম্পাইলার `ReadOnlySpan<string>` ওভারলোডটিকে অগ্রাধিকার দেয় (এবং লাইব্রেরি লেখক `[OverloadResolutionPriority]` দিয়ে স্পষ্ট অগ্রাধিকার নিয়ন্ত্রণ করতে পারে)", en: "C# 13 prefers `ReadOnlySpan<string>`, and authors can also steer resolution explicitly with `[OverloadResolutionPriority]`" },
          { bn: "সবসময় অ্যারে ওভারলোডটিই কল হবে", en: "The array overload is always picked" },
          { bn: "রানটাইমে `AmbiguousMatchException` হবে", en: "It throws `AmbiguousMatchException` at runtime" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "C# 13-এর উন্নত conversion rule ও `[OverloadResolutionPriority]` অ্যাট্রিবিউটের কারণে জিরো-অ্যালোকেশন `ReadOnlySpan<T>` ওভারলোড নিরাপদে ডিফল্ট হতে পারে।",
          en: "Betterness rules and `[OverloadResolutionPriority]` allow library authors to evolve APIs toward allocation-free `ReadOnlySpan<T>` overloads cleanly.",
        },
      },
      {
        id: "cs1314-q5",
        question: {
          bn: "একটি .NET 10 `app.cs` ফাইল-বেসড অ্যাপকে প্রোডাকশন Kubernetes কনটেইনারের জন্য ছোট, দ্রুত স্টার্টআপ বাইনারি বানাতে চাইলে কী জানবে?",
          en: "Which statement is true about publishing a .NET 10 file-based app (`app.cs`) for production?",
        },
        options: [
          { bn: "`dotnet run app.cs` কেবল ডেভেলপমেন্ট স্ক্রিপ্টের জন্য; কখনো পাবলিশ করা যায় না", en: "File-based apps are strictly dev-only and cannot be published" },
          { bn: "ফাইল-বেসড অ্যাপ সরাসরি `dotnet publish app.cs` সাপোর্ট করে (ডিফল্টে Native AOT-সহ) এবং বড় হলে `.csproj`-এ কনভার্ট করা যায়", en: "They support `dotnet publish app.cs` (with Native AOT enabled by default) and can convert to a `.csproj` project anytime" },
          { bn: "এটিতে NuGet প্যাকেজ ব্যবহারের কোনো উপায় নেই", en: "They cannot reference NuGet packages" },
        ],
        correctIndex: 1,
        explanation: {
          bn: ".NET 10 file-based apps-এ `#:package Name@Version` দিয়ে NuGet প্যাকেজ যোগ করা যায়, Native AOT-তে পাবলিশ করা যায় এবং প্রয়োজনে `dotnet project convert` দিয়ে পুরো প্রজেক্টে নেওয়া যায়।",
          en: "File-based apps support `#:package` references, Native AOT publishing by default, and smooth conversion into standard `.csproj` projects.",
        },
      },
    ],
    furtherReading: [
      {
        title: "What's new in C# 13",
        author: "Microsoft Learn",
        section: { bn: "অফিশিয়াল ডক্স (`params` collections, `Lock`, `allows ref struct`, `[OverloadResolutionPriority]`)", en: "Official docs (`params` collections, `Lock`, `allows ref struct`, overload priority)" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-13",
      },
      {
        title: "What's new in C# 14",
        author: "Microsoft Learn",
        section: { bn: "অফিশিয়াল ডক্স (`extension` members, `field`, `?.=`, `Span<T>` conversions)", en: "Official docs (`extension` members, `field`, `?.=`, `Span<T>` conversions)" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-14",
      },
      {
        title: "What's new in .NET 10 Overview",
        author: "Microsoft Learn",
        section: { bn: ".NET 10 LTS রানটাইম, SDK ও ফাইল-বেসড অ্যাপস", en: ".NET 10 LTS runtime, SDK & file-based apps" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-10/overview",
      },
      {
        title: "Performance Improvements in .NET 10",
        author: "Stephen Toub (.NET Blog)",
        section: { bn: "JIT escape analysis, stack allocations ও de-abstraction", en: "JIT escape analysis, stack allocations & de-abstraction" },
        isFree: true,
        url: "https://devblogs.microsoft.com/dotnet/performance-improvements-in-net-10/",
      },
    ],
    deepChapter: {
      primer: {
        title: { bn: "শুরুর আগে ৪টি মূল পরিভাষা", en: "4 Quick Terms Before Diving In" },
        intro: {
          bn: "C# 13/14-এর ফিচারগুলো শুধু নতুন সিনট্যাক্স নয় — এগুলো কম্পাইলার ও রানটাইমের খরচ কমানোর বাস্তব অস্ত্র।",
          en: "C# 13/14 features are not just syntactic sugar—each eliminates real allocations or subtle bugs.",
        },
        terms: [
          { term: "File-Based App", meaning: { bn: "`.csproj` ছাড়া শুধু একটি `app.cs` ফাইল যা `dotnet run app.cs` দিয়ে চলে।", en: "A standalone `.cs` file executed directly with `dotnet run app.cs` without a `.csproj`." } },
          { term: "allows ref struct", meaning: { bn: "C# 13-এর anti-constraint, যা `Span<T>`-এর মতো `ref struct`-কে জেনেরিক প্যারামিটার হিসেবে পাঠাতে দেয়।", en: "C# 13 anti-constraint letting `ref struct` types (like `Span<T>`) satisfy generic parameters." } },
          { term: "Extension Member", meaning: { bn: "C# 14-এর `extension(T)` ব্লক যেখানে মেথডের পাশাপাশি property, operator ও static member-ও লেখা যায়।", en: "C# 14 `extension(T)` block supporting extension properties, operators, and static members." } },
          { term: "Contextual `field`", meaning: { bn: "প্রপার্টির `get`/`set`-এর ভেতরে কম্পাইলার-সৃষ্ট প্রাইভেট ব্যাকিং ফিল্ড।", en: "Compiler-synthesized backing field accessed directly inside property accessors." } },
        ],
      },
      naiveExample: {
        heading: { bn: "পুরোনো অভ্যাস: অপ্রয়োজনীয় হিপ অ্যালোকেশন ও ভ্যারবস বয়লারপ্লেট", en: "Old Habit: Hidden `params T[]` Allocations & Verbose Backing Fields" },
        intro: {
          bn: "নিচের হট-লুপ কোডটি প্রতি সেকেন্ডে ১০০,০০০ বার কল হলে শুধু `params int[]` এর জন্য প্রতি সেকেন্ডে কয়েক মেগাবাইট হিপ গার্বেজ বানায়!",
          en: "Called 100k times/sec inside a hot loop, this classic C# helper churns megabytes of throwaway arrays every second!",
        },
        lang: "csharp",
        code: `public class NaiveStats
{
    private readonly object _sync = new(); // Legacy Monitor overhead
    private string _label = "default";

    public string Label
    {
        get => _label;
        set => _label = value?.Trim() ?? "default";
    }

    // Allocates a brand new int[] on the heap EVERY call!
    public int Sum(params int[] values)
    {
        lock (_sync)
        {
            int s = 0;
            foreach (var v in values) s += v;
            return s;
        }
    }
}`,
        output: `Benchmark (1M calls): Sum(1, 2, 3)
Allocated: 32,000,000 B (~30.5 MB Gen0 garbage!)
Lock: Monitor sync-block lookup on System.Object`,
        whyItFailed: [
          { bn: "`Sum(1, 2, 3)` প্রতিবার `new int[3]` হিপে অ্যালোকেট করে GC Gen0 চাপ বাড়ায়।", en: "Every `Sum(1, 2, 3)` allocates a fresh `int[]` on the managed heap." },
          { bn: "শুধু `Trim()` করার জন্য আলাদা `_label` ফিল্ড লিখতে হয়েছে।", en: "Declaring `_label` adds repetitive boilerplate for trivial normalization." },
          { bn: "`object` লকের তুলনায় `System.Threading.Lock` অনেক হালকা ও নিরাপদ ডোমেইন দেয়।", en: "`object` uses legacy Monitor locking instead of the dedicated `System.Threading.Lock`." },
        ],
      },
      microSteps: [
        {
          stepTitle: { bn: "ধাপ ১: `params ReadOnlySpan<int>` দিয়ে হিপ অ্যালোকেশন শূন্যে নামাও", en: "Step 1: Zero Out Allocations With `params ReadOnlySpan<int>`" },
          explain: {
            bn: "মেথড সিগনেচারে `int[]` বদলে `ReadOnlySpan<int>` দাও — কল-সাইট একদম একই থাকবে!",
            en: "Swap `int[]` for `ReadOnlySpan<int>`—callers don't even have to change their call site.",
          },
          lang: "csharp",
          code: `public static int Sum(params ReadOnlySpan<int> values)
{
    int total = 0;
    foreach (var v in values) total += v;
    return total;
}
// Call site unchanged -> stack/inline buffer, 0 B heap allocation!
int r = Sum(1, 2, 3);`,
          output: `Benchmark (1M calls): Sum(1, 2, 3) -> Allocated: 0 B!`,
          breakdown: [
            { bn: "কম্পাইলার কনস্ট্যান্ট বা লোকাল ডেটা সরাসরি stack inline array বা readonly data segment থেকে `ReadOnlySpan<int>` বানিয়ে পাস করে।", en: "Roslyn lowers literal args directly into an inline stack buffer or static RO data segment." },
          ],
        },
        {
          stepTitle: { bn: "ধাপ ২: `allows ref struct` দিয়ে জেনেরিকে `Span<T>` গ্রহণ করো", en: "Step 2: Accept `Span<T>` in Generics Using `allows ref struct`" },
          explain: {
            bn: "C# 13-এর আগে জেনেরিক `T`-তে কখনো `ReadOnlySpan<byte>` পাঠানো যেত না। এখন `where T : allows ref struct` দিয়ে নিরাপদে যায়।",
            en: "Before C# 13, `ref struct` types could not satisfy generic type parameters. Now `where T : allows ref struct` lifts that limit safely.",
          },
          lang: "csharp",
          code: `static int Measure<T>(T value, Func<T, int> measure)
    where T : allows ref struct
    => measure(value);`,
          output: `Compiled cleanly with zero boxing!`,
          breakdown: [
            { bn: "কম্পাইলার নিশ্চিত করে যে `T` কখনো `object`-এ বক্স হবে না বা `async` মেথডের ভেতর স্ট্যাক ছেড়ে পালাবে না।", en: "The compiler enforces that `T` never escapes to the heap or gets boxed." },
          ],
        },
      ],
      traps: [
        {
          title: { bn: "Trap 1: `System.Threading.Lock`-কে `object`-এ আপকাস্ট করা", en: "Trap 1: Casting `System.Threading.Lock` to `object`" },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `private readonly Lock _gate = new();
void Danger()
{
    object obj = _gate;
    lock (obj) { /* Monitor! Different lock domain! */ }
}`,
          errorOutput: `Warning CS9216: A value of type 'System.Threading.Lock' converted to a different type will use likely unintended monitor-based locking.`,
          correctCode: `private readonly Lock _gate = new();
void Safe()
{
    lock (_gate) { /* Compiles to using (_gate.EnterScope()) */ }
}`,
          explanation: {
            bn: "সবসময় `Lock`-এর নিজস্ব স্ট্যাটিক টাইপ ধরে রাখো; `object` প্যারামিটারে পাঠালে রেস কন্ডিশন তৈরি হয়।",
            en: "Always keep the variable statically typed as `Lock` so Roslyn emits `EnterScope()` instead of legacy `Monitor` locking.",
          },
        },
        {
          title: { bn: "Trap 2: `Lock.EnterScope()`-এর ভেতর `await` লেখা", en: "Trap 2: Using `await` Inside a `lock (_gate)` Block" },
          severity: "compile-error",
          lang: "csharp",
          incorrectCode: `private readonly Lock _gate = new();
public async Task BadAsync()
{
    lock (_gate) // CS1996 / ref struct scope cannot cross await!
    {
        await Task.Delay(10);
    }
}`,
          errorOutput: `error CS1996: Cannot await in the body of a lock statement`,
          correctCode: `private readonly SemaphoreSlim _sem = new(1, 1);
public async Task GoodAsync(CancellationToken ct)
{
    await _sem.WaitAsync(ct);
    try { await Task.Delay(10, ct); }
    finally { _sem.Release(); }
}`,
          explanation: {
            bn: "`Lock.Scope` একটি `ref struct` (thread-affine); `await`-এর পর কন্টিনিউয়েশন অন্য থ্রেডে ফিরলে লক আর সেই থ্রেডে থাকে না! Async ক্রিটিক্যাল সেকশনে সবসময় `SemaphoreSlim` ব্যবহার করো।",
            en: "`Lock` is thread-affine and its `Scope` is a `ref struct`; use `SemaphoreSlim` (with `try/finally`) for async mutual exclusion.",
          },
        },
        {
          title: { bn: "Trap 3: `params ReadOnlySpan<T>`-কে ফিল্ডে বা ল্যাম্বডায় আটকে রাখা", en: "Trap 3: Capturing `params ReadOnlySpan<T>` Inside a Closure" },
          severity: "compile-error",
          lang: "csharp",
          incorrectCode: `Func<int> Bad(params ReadOnlySpan<int> nums)
{
    return () => nums[0]; // Cannot escape stack frame!
}`,
          errorOutput: `error CS8175: Cannot use ref local 'nums' inside an anonymous method, lambda expression, or query expression`,
          correctCode: `Func<int> Good(params ReadOnlySpan<int> nums)
{
    int first = nums.Length > 0 ? nums[0] : 0;
    return () => first; // Copy value before escaping!
}`,
          explanation: {
            bn: "`ReadOnlySpan<T>` স্ট্যাক-বাউন্ড; ক্লোজার বা টাস্কে ক্যাপচার করলে dangling reference হতো — তাই প্রয়োজনীয় মান আগে কপি করে নাও।",
            en: "Spans are stack-only views; copy needed values or materialize `.ToArray()` before escaping into a closure or async task.",
          },
        },
      ],
      advancedDive: {
        heading: { bn: "সিনিয়র আর্কিটেকচার ও Mid / Senior / Staff+ ইন্টারভিউ Follow-Up Probes", en: "Senior Deep Dive & Mid / Senior / Staff+ Interview Follow-Up Probes" },
        intro: {
          bn: "ইন্টারভিউতে C# 13/14 সিনট্যাক্স নয়, বরং কম্পাইলার লোয়ারিং, থ্রেড-সেফটি ও হট-পাথ ট্রেড-অফ জানতে চায়।",
          en: "Interviewers probe lowering semantics, memory safety, and library evolution trade-offs—not syntax trivia.",
        },
        blocks: [
          {
            title: { bn: "Mid-Level Probe: `params T[]` বনাম `params ReadOnlySpan<T>`", en: "Mid-Level Probe: `params T[]` vs `params ReadOnlySpan<T>`" },
            body: {
              bn: "প্রশ্ন: *'আমার লাইব্রেরিতে দুটো ওভারলোডই কি রাখব? পুরোনো কলারদের বাইনারি কম্প্যাটিবিলিটি ভাঙবে না তো?'* উত্তর: বাইনারি কম্প্যাটিবিলিটি বজায় রাখতে `params T[]` রেখেই নতুন `params ReadOnlySpan<T>` যোগ করো (অ্যারেটি স্প্যান ওভারলোডে ফরোয়ার্ড করে দাও) — নতুন রি-কম্পাইল করা কোড স্বয়ংক্রিয়ভাবে জিরো-অ্যালোকেশন পথ নেবে।",
              en: "Q: *'Should I delete `params T[]` when adding `params ReadOnlySpan<T>`?'* A: No—deleting `params T[]` breaks binary compatibility for un-recompiled callers. Keep both and forward the array overload to the span overload.",
            },
          },
          {
            title: { bn: "Senior Probe: `field` কিওয়ার্ড বনাম Explicit Backing Field", en: "Senior Probe: `field` Keyword vs Explicit Backing Field" },
            body: {
              bn: "প্রশ্ন: *'JSON সিরিয়ালাইজেশন বা EF Core কনফিগারেশনে `field` কিওয়ার্ড ব্যবহার করলে কোনো ট্র্যাপ আছে কি?'* উত্তর: EF Core-এ প্রপার্টি-নেমড ব্যাকিং ফিল্ড (`_name`) কনভেনশনের ওপর নির্ভর করা মাইগ্রেশন বা রিফ্লেকশন কোড ভাঙতে পারে — কম্পাইলার-সিনথেসাইজড ফিল্ডের নাম `<Prop>k__BackingField` থাকে, যা পাবলিক কন্ট্রাক্ট নয়।",
              en: "Q: *'Any EF Core or reflection trap with `field`?'* A: Code relying on `_propName` backing-field naming conventions won't match `<Prop>k__BackingField`; configure explicit property access modes where needed.",
            },
          },
          {
            title: { bn: "Staff+ Probe: File-Based Apps বনাম Traditional `.csproj`", en: "Staff+ Probe: File-Based Apps in Enterprise CI/CD" },
            body: {
              bn: "প্রশ্ন: *'একটি মনোরিপোতে ৫০টি অপ্স স্ক্রিপ্টের জন্য Python/Bash ছেড়ে `.NET 10` file-based apps কখন ভালো?'* উত্তর: যখন টাইপ-সেফটি, শেয়ার্ড ডোমেইন লজিক বা Native AOT দ্রুত স্টার্টআপ দরকার। তবে প্যাকেজ ভার্সন পিন (`#:package Foo@1.2.3`) না করলে রিপ্রোডিউসিবল বিল্ড ও সাপ্লাই-চেইন সিকিউরিটি দুর্বল হতে পারে।",
              en: "Q: *'When do `.NET 10` file-based apps beat bash/Python scripts?'* A: When you need strong typing, .NET libraries, and Native AOT startup. Always pin exact `#:package Name@Version` tags for reproducible CI builds.",
            },
          },
        ],
        checklist: [
          { bn: "`lock (_gate)` লিখলে `_gate` সবসময় `private readonly System.Threading.Lock` রাখো।", en: "Keep `Lock` fields `private readonly Lock` and never cast to `object`." },
          { bn: "হট-পাথে `params ReadOnlySpan<T>` যোগ করার সময় পুরোনো `params T[]` ওভারলোড রেখে দাও।", en: "Keep `params T[]` alongside `params ReadOnlySpan<T>` for binary compatibility." },
          { bn: "ফাইল-বেসড অ্যাপে সব `#:package` রেফারেন্সের ভার্সন পিন করো।", en: "Pin exact versions in every `#:package` directive." },
        ],
      },
      practicePrompt: {
        title: { bn: "প্র্যাকটিস: এক ফাইলে জিরো-অ্যালোকেশন Stats CLI", en: "Practice: Single-File Zero-Alloc Stats CLI" },
        prompt: {
          bn: "একটি `.NET 10` ফাইল-বেসড অ্যাপ (`stats.cs`) লেখো যা `params ReadOnlySpan<double>` নিয়ে গড় ও ম্যাক্স হিসাব করে, `field` কিওয়ার্ড দিয়ে লেবেল ট্রিম করে, এবং `System.Threading.Lock` দিয়ে কাউন্টার আপডেট করে।",
          en: "Write a `.NET 10` file-based app (`stats.cs`) that computes mean/max using `params ReadOnlySpan<double>`, validates a `Label` property using `field`, and increments a hit counter safely with `System.Threading.Lock`.",
        },
        hint: {
          bn: "খালি ফাইল `stats.cs`-এ শুরু করো, উপরে `#:property Nullable=enable` দাও, আর `dotnet run stats.cs` দিয়ে টেস্ট করো।",
          en: "Start in an empty `stats.cs` with `#:property Nullable=enable` and run via `dotnet run stats.cs`.",
        },
        lang: "csharp",
        sampleSolution: `#:property Nullable=enable

var s = new StatsCollector { Label = "  api-latency  " };
Console.WriteLine($"{s.Label}: max={s.Analyze(12.5, 44.0, 9.2)}, hits={s.Hits}");

public sealed class StatsCollector
{
    private readonly Lock _gate = new();
    public long Hits { get; private set; }
    public string Label
    {
        get => field;
        set => field = string.IsNullOrWhiteSpace(value) ? "unnamed" : value.Trim();
    } = "unnamed";

    public double Analyze(params ReadOnlySpan<double> samples)
    {
        double max = samples.Length > 0 ? samples[0] : 0;
        for (int i = 1; i < samples.Length; i++)
            if (samples[i] > max) max = samples[i];
        lock (_gate) { Hits += samples.Length; }
        return max;
    }
}`,
        variationTwists: [
          {
            title: { bn: "Twist 1: C# 14 Extension Property", en: "Twist 1: C# 14 Extension Property" },
            prompt: { bn: "`extension(ReadOnlySpan<double> s)` ব্লক ব্যবহার করে `s.Median` প্রপার্টি যোগ করো।", en: "Add a `Median` extension property inside an `extension(ReadOnlySpan<double> s)` block." },
          },
          {
            title: { bn: "Twist 2: Async Thread Safety", en: "Twist 2: Async Safety Swap" },
            prompt: { bn: "লকের ভেতর একটি `await Task.Delay(5)` যোগ করার চেষ্টা করো — কী এরর আসে দেখো এবং `SemaphoreSlim`-এ রিফ্যাক্টর করো।", en: "Try adding `await Task.Delay(5)` inside `lock (_gate)`, record the compiler error, then refactor safely to `SemaphoreSlim`." },
          },
        ],
      },
      nextBridge: {
        text: {
          bn: "মডার্ন C# 13/14 হাতে আসার পর চলো দেখি বড় প্রজেক্টে এই ক্লিন কোডকে কীভাবে **Vertical Slice, Modular Monolith ও Transactional Outbox** দিয়ে সাজাতে হয়!",
          en: "Now that your C# 13/14 toolkit is sharp, let's structure real enterprise systems using **Vertical Slice Architecture, Modular Monoliths, and the Outbox Pattern**.",
        },
        nextSlug: "dotnet-vsa-modular-monolith-outbox",
        nextTitle: { bn: "VSA, Modular Monolith ও Outbox", en: "VSA, Modular Monolith & Outbox" },
      },
    },
  },

  // =========================================================================
  // NEW LESSON 39: Vertical Slice, Modular Monolith, Outbox & Result Pattern
  // =========================================================================
  {
    slug: "dotnet-vsa-modular-monolith-outbox",
    stageId: 5,
    order: 39,
    csharpCurriculumTier: 5,
    codeMode: "csharp-only",
    title: {
      bn: "Vertical Slice, Modular Monolith, Transactional Outbox ও Result Pattern",
      en: "Vertical Slice, Modular Monolith, Transactional Outbox & Result Pattern",
    },
    shortTitle: {
      bn: "VSA, Modular Monolith & Outbox",
      en: "VSA, Modular Monolith & Outbox",
    },
    summary: {
      bn: "প্রিম্যাচিউর মাইক্রোসার্ভিসের নেটওয়ার্ক ট্যাক্স এড়িয়ে **Modular Monolith** (macro boundary) + **Vertical Slice Architecture** (micro cohesion), **Transactional Outbox** দিয়ে dual-write ক্র্যাশ রিকভারি, এবং এক্সেপশন-ফ্রি **Result Pattern → RFC 9457 ProblemDetails** ডিজাইন করো।",
      en: "Avoid premature microservices tax with **Modular Monoliths** (macro boundaries) + **Vertical Slice Architecture** (micro cohesion), eliminate dual-write data loss via the **Transactional Outbox** pattern, and replace control-flow exceptions with **Result → ProblemDetails**.",
    },
    readMinutes: 24,
    difficulty: "Advanced",
    prerequisites: ["system-architecture-solid-ddd", "efcore-sql-query-tuning"],
    whyItMatters: {
      bn: "একটি সাধারণ .NET টিমের সবচেয়ে বড় দুটি ভুল: (১) ৫ জন ইঞ্জিনিয়ার মিলেই ১২টি মাইক্রোসার্ভিস বানিয়ে ডিস্ট্রিবিউটেড ডিবাগিং হেল তৈরি করা, এবং (২) `db.SaveChangesAsync()` করেই পরের লাইনে `bus.PublishAsync()` কল করা — ঠিক ওই দুই লাইনের মাঝে পড ক্র্যাশ করলে অর্ডার সেভ থাকে কিন্তু পেমেন্ট/ইমেইল ইভেন্ট চিরতরে হারিয়ে যায়! এই লেসনটি বাস্তব আর্কিটেকচারের সেই ফাঁকগুলো বন্ধ করে।",
      en: "Two costly mistakes haunt growing .NET teams: spinning up 12 microservices for 5 engineers, and calling `bus.PublishAsync()` right after `db.SaveChangesAsync()` (dual-write loss when a pod crashes between lines). This lesson fixes both with battle-tested patterns.",
    },
    mentalModel: {
      heading: {
        bn: "দুই-স্তরের আর্কিটেকচার: বড় শপিং মল (Modular Monolith) + প্রতিটি দোকানের নিজস্ব কাউন্টার (Vertical Slice)",
        en: "Two-Level Architecture: One Mall Building (Modular Monolith), Self-Contained Shops (Vertical Slices)",
      },
      paragraphs: [
        {
          bn: "**Macro (Modular Monolith):** সব মডিউল (`Orders`, `Billing`, `Inventory`) একটিই ডিপ্লয়মেন্টে থাকে, কিন্তু প্রতিটির নিজস্ব **DB Schema** ও পাবলিক কন্ট্রাক্ট থাকে। `Billing` কখনো `Orders.Orders` টেবিলে সরাসরি `JOIN` করতে পারবে না — এতে ভবিষ্যতে প্রয়োজন হলে যেকোনো মডিউল আলাদা সার্ভিসে বের করা সহজ হয়।",
          en: "**Macro (Modular Monolith):** Modules (`Orders`, `Billing`, `Inventory`) deploy together as one process, yet enforce strict schema isolation and explicit contracts. `Billing` never joins `Orders`'s internal tables directly.",
        },
        {
          bn: "**Micro (Vertical Slice Architecture):** `Controllers/`, `Services/`, `Repositories/` লেয়ারে ছড়িয়ে না রেখে প্রতিটি ফিচার (`PlaceOrder`) তার Endpoint, Validator, Handler এবং EF Core কুয়েরি এক ফোল্ডারে রাখে। এক ফিচার বদলালে আরেক ফিচার ভাঙার ভয় থাকে না।",
          en: "**Micro (Vertical Slice):** Instead of horizontal layers (`Controllers/Services/Repos`), group code by feature (`PlaceOrder`). Each slice encapsulates its endpoint, validation, handler, and DB call—maximizing cohesion.",
        },
        {
          bn: "**Reliability (Transactional Outbox + Result Pattern):** অর্ডার রো ও `OutboxMessage` রো **একই SQL ট্রানজ্যাকশনে** কমিট হয়; আলাদা ব্যাকগ্রাউন্ড ওয়ার্কার `Outbox` পড়ে মেসেজ ব্রোকারে পাঠায় (Idempotent Consumer সহ)। আর প্রত্যাশিত বিজনেস এররের জন্য `throw` না করে `Result<T>` রিটার্ন করে এন্ডপয়েন্টে `ProblemDetails`-এ ম্যাপ করা হয়।",
          en: "**Reliability (Outbox + Result):** Persist business state and `OutboxMessage` rows inside **one atomic DB transaction**; a background worker reliably publishes them to consumers (which stay idempotent). For expected business failures, return `Result<T>` mapped to `ProblemDetails` instead of throwing exceptions.",
        },
      ],
      analogy: {
        bn: "রিসিপশনে চিঠি পাঠানোর সময় খাম টেবিলে রেখেই 'পাঠানো শেষ!' বলে দিও না (dual-write)। রেজিস্টার খাতায় এন্ট্রির সাথেই একই কলমে 'ডিসপ্যাচ কিউ'-তে লিখে রাখো (Outbox) — পিয়ন বিদ্যুৎ গেলেও ফিরে এসে ঠিকই চিঠিটা পৌঁছে দেবে!",
        en: "Do not stamp a receipt 'Dispatched!' while hoping the courier shows up (dual-write). Write the ledger entry and the dispatch slip in the same atomic pen stroke (Outbox) so a worker finishes delivery even after a crash.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "তুমি Outbox Pattern ব্যবহার করলে — এখন ব্যাকগ্রাউন্ড ওয়ার্কার `bus.PublishAsync(msg)` সফলভাবে শেষ করেই `msg.ProcessedAt = UtcNow; SaveChanges()` করার ঠিক আগে ক্র্যাশ করল। কী ঘটবে?",
        en: "Your Outbox worker successfully calls `bus.PublishAsync(msg)`, then crashes *right before* committing `msg.ProcessedAt = UtcNow`. What happens on restart?",
      },
      answer: {
        bn: "মেসেজটি **দুইবার** পাবলিশ হবে (**at-least-once delivery**)! তাই Outbox Pattern কখনোই এককভাবে *exactly-once* দেয় না — প্রতিটি কনজ্যুমারকে অবশ্যই **Idempotent** হতে হবে (যেমন `ProcessedMessageIds` ইউনিক কি চেক)।",
        en: "The message publishes **twice** (**at-least-once delivery**)! Outbox alone never guarantees exactly-once—downstream consumers **must** be idempotent (e.g., unique `message_id` inbox table).",
      },
    },
    visualizerId: "architecture-layers",
    visualizerIntro: {
      bn: "Traditional N-Layer বনাম Clean Architecture বনাম Vertical Slice + Modular Monolith-এর বাউন্ডারি ও ডিপেন্ডেন্সি প্রবাহ তুলনা করো।",
      en: "Compare dependency boundaries across Layered, Clean Architecture, and Modular Monolith + Vertical Slice layouts.",
    },
    codeExample: {
      title: {
        bn: "PlaceOrder Vertical Slice: Result Pattern + Transactional Outbox",
        en: "PlaceOrder Vertical Slice: Result Pattern + Transactional Outbox",
      },
      description: {
        bn: "একটি ফাইলের ভেতরেই এন্ডপয়েন্ট, ইনভ্যারিয়েন্ট চেক, Result রিটার্ন এবং একই ট্রানজ্যাকশনে `Order` + `OutboxMessage` সেভ করার প্রোডাকশন প্যাটার্ন।",
        en: "One cohesive slice combining Minimal API mapping, explicit `Result<T>` errors, and atomic `Order` + `OutboxMessage` persistence.",
      },
      c: {
        code: `// C comparison: explicit return code (no exceptions) for control flow
#include <stdio.h>

typedef enum { ORDER_OK = 0, ORDER_INVALID_TOTAL = 1 } OrderErr;

OrderErr place_order(double total, int *out_id) {
    if (total <= 0.0) return ORDER_INVALID_TOTAL;
    /* BEGIN; INSERT orders; INSERT outbox_messages; COMMIT; */
    *out_id = 1001;
    return ORDER_OK;
}

int main(void) {
    int id = 0;
    OrderErr err = place_order(-10.0, &id);
    if (err != ORDER_OK) printf("Error code=%d (no throw!)\\n", err);
    return 0;
}`,
        note: {
          bn: "C কখনোই এক্সেপশন ছুড়ে না — explicit error code রিটার্ন করে; .NET-এর Result pattern সেই একই স্পষ্ট চুক্তি টাইপ-সেফ উপায়ে দেয়।",
          en: "C relies on explicit status codes instead of exceptions; the .NET Result pattern brings that explicitness with rich structured errors.",
        },
        runCmd: "gcc -O2 order.c -o order && ./order",
      },
      rust: {
        code: `// Rust comparison: built-in Result<T, E> + explicit slice module
#[derive(Debug)]
struct AppError { code: &'static str, status: u16 }

fn place_order(total: f64) -> Result<u64, AppError> {
    if total <= 0.0 {
        return Err(AppError { code: "Order.InvalidTotal", status: 400 });
    }
    // Single SQL TX: insert order + outbox row atomically
    Ok(1001)
}

fn main() {
    println!("{:?}", place_order(-5.0));
}`,
        note: {
          bn: "Rust-এ `Result<T, E>` ল্যাঙ্গুয়েজের ভেতরেই বাধ্যতামূলক — ঠিক এই ধারণাটাই C# ব্যাকএন্ডে Result pattern হিসেবে ব্যবহৃত হয়।",
          en: "Rust makes `Result<T, E>` first-class—directly inspiring explicit `Result<T>` domain returns in modern C#.",
        },
        runCmd: "rustc order.rs && ./order",
      },
      csharp: {
        code: `public sealed record Error(string Code, string Message, int Status);

public readonly record struct Result<T>(T? Value, Error? Error)
{
    public bool IsSuccess => Error is null;
    public static Result<T> Ok(T value) => new(value, null);
    public static Result<T> Fail(Error error) => new(default, error);
}

public sealed class OutboxMessage
{
    public Guid Id { get; init; } = Guid.NewGuid();
    public required string Type { get; init; }
    public required string PayloadJson { get; init; }
    public DateTime OccurredOnUtc { get; init; } = DateTime.UtcNow;
    public DateTime? ProcessedOnUtc { get; set; }
}

// Vertical Slice: Orders/Features/PlaceOrder.cs
public static class PlaceOrder
{
    public sealed record Command(Guid CustomerId, decimal Total);

    public static async Task<Result<Guid>> HandleAsync(
        Command cmd, OrdersDbContext db, CancellationToken ct)
    {
        if (cmd.Total <= 0)
            return Result<Guid>.Fail(new("Order.InvalidTotal", "Total must be > 0", 400));

        var order = new Order(Guid.NewGuid(), cmd.CustomerId, cmd.Total);
        db.Orders.Add(order);

        // Same DB transaction -> zero dual-write gap!
        db.OutboxMessages.Add(new OutboxMessage
        {
            Type = nameof(OrderPlacedIntegrationEvent),
            PayloadJson = JsonSerializer.Serialize(new OrderPlacedIntegrationEvent(order.Id, order.Total)),
        });

        await db.SaveChangesAsync(ct); // Atomic commit in Postgres/SQL Server!
        return Result<Guid>.Ok(order.Id);
    }

    public static void MapEndpoint(IEndpointRouteBuilder app) =>
        app.MapPost("/orders", async (Command cmd, OrdersDbContext db, CancellationToken ct) =>
        {
            var res = await HandleAsync(cmd, db, ct);
            return res.IsSuccess
                ? Results.Created($"/orders/{res.Value}", new { id = res.Value })
                : Results.Problem(title: res.Error!.Code, detail: res.Error.Message, statusCode: res.Error.Status);
        });
}`,
        note: {
          bn: "প্রোডাকশনে একই `OutboxMessages` টেবিল থেকে একাধিক পড পড়লে PostgreSQL-এ `FOR UPDATE SKIP LOCKED` (বা SQL Server-এ `UPDLOCK, READPAST`) ব্যবহার করে ডুপ্লিকেট প্রসেসিং কমাও।",
          en: "When scaling outbox workers across multiple replicas, claim batches with `FOR UPDATE SKIP LOCKED` (Postgres) or `UPDLOCK, READPAST` (SQL Server).",
        },
        runCmd: "dotnet test --filter Category=OrdersSlice",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "আগে Modular Monolith, পরে প্রয়োজন হলে Microservices", en: "Modular Monolith before Microservices" },
        detail: {
          bn: "শক্ত DB schema বাউন্ডারি ও ArchUnit/NetArchTest রুল থাকলে সিঙ্গেল প্রসেসেই ডিপেন্ডেন্সি ডিসিপ্লিন বজায় থাকে।",
          en: "Enforce schema isolation and NetArchTest rules first; extract a microservice only for genuine scaling or org boundaries.",
        },
      },
      {
        title: { bn: "Outbox দেয় at-least-once — কনজ্যুমারকে Idempotent বানাও", en: "Outbox guarantees at-least-once, not exactly-once" },
        detail: {
          bn: "প্রতিটি ইভেন্টে ইউনিক `MessageId` রেখে কনজ্যুমারে `InboxMessages` ইউনিক ইনডেক্সে ডুপ্লিকেট ড্রপ করো।",
          en: "Deduplicate retries on the consumer side with a unique `MessageId` inbox constraint.",
        },
      },
      {
        title: { bn: "Expected বিজনেস এররের জন্য Exception নয়, `Result<T>`", en: "Use `Result<T>` for expected failures" },
        detail: {
          bn: "স্ট্যাক ট্রেস আনওয়াইন্ডিং ব্যয়বহুল ও মেথড সিগনেচারে অদৃশ্য থাকে; `Result<T>` কন্ট্রাক্ট স্পষ্ট করে এবং `ProblemDetails`-এ ম্যাপ হয়।",
          en: "Reserve exceptions for unexpected infrastructure faults; return `Result<T>` for explicit, fast domain outcomes.",
        },
      },
    ],
    tradeoffColumns: ["Clean Architecture (Layered)", "Vertical Slice (VSA)", "Modular Monolith + VSA"],
    tradeoffs: [
      {
        label: { bn: "Code organization", en: "Code Organization" },
        c: { bn: "হরিজন্টাল লেয়ার (Domain/App/Infra)", en: "Horizontal technical layers" },
        rust: { bn: "ফিচার-ভিত্তিক ফোল্ডার (High cohesion)", en: "Feature-based slices (high cohesion)" },
        csharp: { bn: "ম্যাক্রো: মডিউল · মাইক্রো: ফিচার স্লাইস", en: "Macro: modules · Micro: feature slices" },
      },
      {
        label: { bn: "Change blast radius", en: "Change Blast Radius" },
        c: { bn: "এক ফিচারে ৪–৫ প্রজেক্ট এডিট", en: "Touches 4–5 projects per feature" },
        rust: { bn: "এক স্লাইস/ফাইলেই সীমাবদ্ধ", en: "Localized to one slice/file" },
        csharp: { bn: "মডিউল + স্লাইস উভয় সীমানায় সুরক্ষিত", en: "Bounded at both module & slice level" },
      },
      {
        label: { bn: "Ops complexity", en: "Ops Complexity" },
        c: { bn: "কম (একক ডিপ্লয়)", en: "Low (single deployable)" },
        rust: { bn: "কম (একক ডিপ্লয়)", en: "Low (single deployable)" },
        csharp: { bn: "কম-মাঝারি (DB schema + Outbox worker)", en: "Low-medium (separate schemas + Outbox)" },
      },
    ],
    quiz: [
      {
        id: "vsa-outbox-q1",
        question: {
          bn: "একটি অর্ডার API-তে `await db.SaveChangesAsync();` সফল হওয়ার পর `await rabbitMq.PublishAsync(evt);` কল করার সময় নেটওয়ার্ক টাইমআউট হলো। এই সমস্যার সঠিক নাম ও সমাধান কী?",
          en: "An order endpoint runs `await db.SaveChangesAsync()` and then fails on `await rabbitMq.PublishAsync(evt)`. What is this bug called and how do you fix it?",
        },
        options: [
          { bn: "N+1 Query সমস্যা — সমাধান: `AsSplitQuery()`", en: "N+1 query bug—fix with `AsSplitQuery()`" },
          { bn: "Dual-Write Problem — সমাধান: একই DB ট্রানজ্যাকশনে `OutboxMessages` টেবিলে ইভেন্ট লিখে ব্যাকগ্রাউন্ড ওয়ার্কার দিয়ে পাবলিশ করা", en: "Dual-Write Problem—persist the event to an `OutboxMessages` table in the same DB transaction and relay asynchronously" },
          { bn: "Deadlock — সমাধান: `try/catch` দিয়ে চুপচাপ ইগনোর করা", en: "Deadlock—silently swallow the exception" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "দুটি আলাদা সিস্টেমে (DB + Broker) ট্রানজ্যাকশন ছাড়া লেখা হলো Dual-Write। Transactional Outbox এটিকে একটি সিঙ্গেল ACID কমিটে রূপান্তর করে।",
          en: "Writing to two independent systems without an atomic commit creates silent inconsistency; Transactional Outbox closes that window.",
        },
      },
      {
        id: "vsa-outbox-q2",
        question: {
          bn: "৩টি Kubernetes পড একসাথে Outbox ওয়ার্কার চালাচ্ছে। কোন SQL কৌশল ছাড়া তিনটি পডই একই `OutboxMessage` রো তুলে নিয়ে ৩ বার পাবলিশ করবে?",
          en: "Three Kubernetes pods run the Outbox relay worker simultaneously. Which DB technique prevents all three from claiming the exact same batch of rows?",
        },
        options: [
          { bn: "`ORDER BY Id DESC`", en: "`ORDER BY Id DESC`" },
          { bn: "PostgreSQL-এ `FOR UPDATE SKIP LOCKED` (বা SQL Server-এ `WITH (UPDLOCK, READPAST)`)", en: "`FOR UPDATE SKIP LOCKED` (Postgres) or `UPDLOCK, READPAST` (SQL Server)" },
          { bn: "`AsNoTracking()` চালু করা", en: "Enabling `AsNoTracking()`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`SKIP LOCKED`/`READPAST` প্রতিটি পডকে অন্য পডের লক করা রো এড়িয়ে পরের আনলকড ব্যাচ ধরতে দেয় — তবে কনজ্যুমার তবুও idempotent রাখা বাধ্যতামূলক।",
          en: "Row-level lock skipping partitions work cleanly across worker replicas without blocking; consumers should still stay idempotent.",
        },
      },
      {
        id: "vsa-outbox-q3",
        question: {
          bn: "Modular Monolith-এ `Billing` মডিউলকে দ্রুত `Orders` মডিউলের কাস্টমার নাম পড়তে হচ্ছে। কোনটি আর্কিটেকচারাল সীমানা ভাঙে না?",
          en: "In a Modular Monolith, `Billing` needs the customer's display name owned by `Orders`. Which approach preserves module boundaries?",
        },
        options: [
          { bn: "`Billing` থেকে সরাসরি `SELECT * FROM orders.orders` JOIN করা", en: "Directly joining `orders.orders` from `Billing`'s SQL query" },
          { bn: "`Orders`-এর এক্সপ্লিসিট Public Contract/API কল করা বা ইভেন্ট শুনে `Billing`-এ লোকাল রিড প্রজেকশন রাখা", en: "Calling `Orders`'s explicit public contract/API or projecting a local read model from `OrderPlaced` events" },
          { bn: "সব মডিউলের `DbContext` মার্জ করে একটা `SuperDbContext` বানানো", en: "Merging all modules into one `SuperDbContext`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "অন্য মডিউলের ইন্টারনাল টেবিলে সরাসরি হাত দিলে দুটো মডিউল অদৃশ্যভাবে বাঁধা পড়ে; চুক্তিভিত্তিক API বা রিড-প্রজেকশন স্বাধীনতা বজায় রাখে।",
          en: "Sharing raw tables creates hidden coupling that kills modularity; communicate through public contracts or projected read models.",
        },
      },
      {
        id: "vsa-outbox-q4",
        question: {
          bn: "একটি ভ্যালিডেশন ফেলিওর (`email already taken`) হ্যান্ডেল করতে `throw new DuplicateEmailException()` বনাম `Result.Fail(Error.Conflict(...))` — কেন `Result<T>` প্রোডাকশনে বেশি কার্যকর?",
          en: "Why is `Result.Fail(Error.Conflict(...))` generally preferred over `throw new DuplicateEmailException()` for expected business rules?",
        },
        options: [
          { bn: "এক্সেপশন থ্রো করলে HTTP 200 চলে যায়", en: "Exceptions always return HTTP 200" },
          { bn: "এক্সেপশন স্ট্যাক-আনওয়াইন্ড খরচ বাড়ায় এবং সিগনেচারে অদৃশ্য থাকে; `Result<T>` এক্সপ্লিসিট, ফাস্ট ও `ProblemDetails`-এ সরাসরি ম্যাপযোগ্য", en: "Exceptions incur stack-unwind overhead and hide failure paths; `Result<T>` makes failure explicit, cheap, and cleanly mappable to `ProblemDetails`" },
          { bn: "`Result<T>` ডাটাবেস রোলব্যাক অটোমেটিক করে", en: "`Result<T>` automatically rolls back SQL Server" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "উচ্চ-ট্র্যাফিক এন্ডপয়েন্টে প্রত্যাশিত ইউজার এররের জন্য এক্সেপশন ছোড়া CPU ও লগিং দূষণ তৈরি করে; `Result<T>` ক্লিন কন্ট্রাক্ট ও দ্রুত হট-পাথ নিশ্চিত করে।",
          en: "Expected domain errors belong in the return type, reserving exceptions for genuinely unexpected faults.",
        },
      },
      {
        id: "vsa-outbox-q5",
        question: {
          bn: "Outbox Pattern-এর EF Core `SaveChangesInterceptor` ব্যবহার করার সময় সবচেয়ে বড় সূক্ষ্ম ট্র্যাপ কোনটি?",
          en: "What is a subtle production trap when writing `OutboxMessages` inside an EF Core `SaveChangesInterceptor`?",
        },
        options: [
          { bn: "`ExecuteUpdateAsync` বা `ExecuteDeleteAsync` কল করলে `ChangeTracker` ও `SaveChangesInterceptor` চলে না — তাই ডোমেইন ইভেন্ট চুপচাপ বাদ পড়তে পারে!", en: "`ExecuteUpdateAsync`/`ExecuteDeleteAsync` bypass the `ChangeTracker` and `SaveChangesInterceptor`, silently skipping domain events!" },
          { bn: "ইন্টারসেপ্টর JSON সিরিয়ালাইজ করতে পারে না", en: "Interceptors cannot serialize JSON" },
          { bn: "Postgres-এ `Guid` সেভ হয় না", en: "Postgres rejects `Guid` primary keys" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "বাল্ক অপারেশন (`ExecuteUpdateAsync`/`ExecuteDeleteAsync`) সরাসরি SQL চালায়, তাই `SaveChanges` লাইফসাইকেলে ঢোকে না! ডোমেইন ইভেন্ট দরকার হলে স্পষ্টভাবে আউটবক্স রো ইনসার্ট করো।",
          en: "Bulk SQL methods bypass EF Core's change tracker entirely; explicitly persist outbox rows inside a transaction when using them.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Domain-Driven Design: Tackling Complexity in the Heart of Software",
        author: "Eric Evans (Local EBooks Vault)",
        section: { bn: "Bounded Context, Aggregate Root ও Domain Events (359 pp)", en: "Bounded Context, Aggregate Roots & Domain Events (359 pp)" },
        isFree: false,
      },
      {
        title: "Designing Data-Intensive Applications",
        author: "Martin Kleppmann (Local EBooks Vault)",
        section: { bn: "Transactions, Reliability ও Dual-Write Consistency (613 pp)", en: "Transactions, reliability & dual-write consistency (613 pp)" },
        isFree: false,
      },
      {
        title: "Implementing the Outbox Pattern",
        author: "Milan Jovanović",
        section: { bn: "EF Core interceptor, polling worker ও idempotent messaging", en: "EF Core interceptor, polling worker & idempotent messaging" },
        isFree: true,
        url: "https://www.milanjovanovic.tech/blog/outbox-pattern",
      },
      {
        title: "Vertical Slice Architecture & Modular Monolith",
        author: "Milan Jovanović",
        section: { bn: "Feature cohesion ও module boundary patterns in .NET", en: "Feature cohesion & module boundary patterns in .NET" },
        isFree: true,
        url: "https://www.milanjovanovic.tech/blog/vertical-slice-architecture",
      },
      {
        title: "Functional Error Handling in .NET With the Result Pattern",
        author: "Milan Jovanović",
        section: { bn: "Exception-free domain results ও RFC ProblemDetails mapping", en: "Exception-free domain results & ProblemDetails mapping" },
        isFree: true,
        url: "https://www.milanjovanovic.tech/blog/functional-error-handling-in-dotnet-with-the-result-pattern",
      },
    ],
    deepChapter: {
      primer: {
        title: { bn: "প্রোডাকশন আর্কিটেকচারের ৪টি মূল টার্ম", en: "4 Production Architecture Terms" },
        intro: { bn: "কোনো প্যাটার্ন মুখস্থ নয় — কোন বাস্তব আউটেজ ঠেকাতে সেটি লাগে তা বোঝো।", en: "Learn every pattern by the exact outage it prevents." },
        terms: [
          { term: "Dual-Write Problem", meaning: { bn: "DB এবং মেসেজ ব্রোকারে আলাদাভাবে লেখার সময় মাঝপথে ক্র্যাশ হলে ডেটা অসামঞ্জস্যপূর্ণ হয়ে যাওয়া।", en: "Inconsistency when crashing between a database commit and a broker publish." } },
          { term: "Idempotent Consumer", meaning: { bn: "একই মেসেজ ২ বার বা ৫ বার এলেও ফলাফল ঠিক ১ বারের মতোই রাখা।", en: "Processing a duplicate message produces the exact same state as processing it once." } },
          { term: "Vertical Slice", meaning: { bn: "একটি বিজনেস ইউজ-কেসের সব কোড (endpoint → handler → SQL) এক ফোল্ডারে রাখা।", en: "Grouping all code for one feature (endpoint, handler, query) together." } },
          { term: "Result Pattern", meaning: { bn: "Expected failure-এ `throw` না করে টাইপড `Result<T>` রিটার্ন করা।", en: "Returning explicit success/error values instead of throwing exceptions for control flow." } },
        ],
      },
      naiveExample: {
        heading: { bn: "নাইভ কোড: Dual-Write + Exception Control Flow + God Service", en: "Naive Code: Dual-Write + Exception Control Flow" },
        intro: { bn: "দেখতে ১০ লাইন কিন্তু পেমেন্ট পড রিস্টার্ট হলেই কাস্টমারের টাকা কাটে, অর্ডার সেভ হয়, কিন্তু ইনভয়েস ইভেন্ট হারিয়ে যায়!", en: "Looks clean, yet a single pod restart drops invoice events permanently!" },
        lang: "csharp",
        code: `public async Task PlaceOrder(OrderDto dto)
{
    if (dto.Total <= 0)
        throw new BadRequestException("Invalid total"); // Expensive control flow!

    var order = new Order(dto.CustomerId, dto.Total);
    _db.Orders.Add(order);
    await _db.SaveChangesAsync();       // 1) Succeeds!
    // <-- POD OOM-KILLED HERE! Event LOST FOREVER!
    await _bus.PublishAsync(new OrderPlaced(order.Id)); // 2) Never runs!
}`,
        output: `DB row: Orders.Id = 9941 (status = Confirmed)
RabbitMQ / Kafka: 0 messages published!
Billing Module: NO invoice generated for Order 9941!`,
        whyItFailed: [
          { bn: "`SaveChangesAsync()` এবং `PublishAsync()`-এর মাঝে কোনো অ্যাটমিক সীমানা নেই।", en: "No atomicity bridges the SQL commit and the network publish." },
          { bn: "ভ্যালিডেশনের জন্য এক্সেপশন ছুড়ে হট-পাথে অকারণ স্ট্যাক ট্রেস তৈরি হচ্ছে।", en: "Expected validation errors abuse exception unwinding." },
        ],
      },
      microSteps: [
        {
          stepTitle: { bn: "ধাপ ১: একই ট্রানজ্যাকশনে Outbox রো কমিট", en: "Step 1: Commit Outbox Row Atomically" },
          explain: { bn: "`Order` আর `OutboxMessage` একই `SaveChangesAsync()` কলে কমিট করো।", en: "Persist both domain state and outbox record in a single commit." },
          lang: "csharp",
          code: `_db.Orders.Add(order);
_db.OutboxMessages.Add(OutboxMessage.From(new OrderPlaced(order.Id)));
await _db.SaveChangesAsync(ct); // All-or-nothing!`,
          output: `BEGIN; INSERT INTO orders...; INSERT INTO outbox_messages...; COMMIT;`,
          breakdown: [{ bn: "এখন ক্র্যাশ হলেও হয় দুটোই থাকবে, নয়তো কিছুই থাকবে না — হারানো অসম্ভব।", en: "A crash either keeps both rows or rolls both back." }],
        },
        {
          stepTitle: { bn: "ধাপ ২: Idempotent Consumer + Inbox Guard", en: "Step 2: Deduplicate on Consumer Side" },
          explain: { bn: "রিট্রাই বা পড রিস্টার্টে একই `MessageId` আবার এলে `InboxMessages` ইউনিক কি দিয়ে নিরাপদে স্কিপ করো।", en: "Check a unique `MessageId` inbox table before applying side effects." },
          lang: "csharp",
          code: `if (await db.Inbox.AnyAsync(x => x.MessageId == msg.Id, ct))
    return; // Safe idempotent skip!

db.Inbox.Add(new InboxEntry(msg.Id));
await billing.GenerateInvoiceAsync(msg.OrderId, ct);
await db.SaveChangesAsync(ct);`,
          output: `Duplicate delivery of msg.Id=a7b2 safely skipped.`,
          breakdown: [{ bn: "ইউনিক কনস্ট্রেইন্ট থাকায় কনকারেন্ট রিট্রাইতেও ডুপ্লিকেট ইনভয়েস তৈরি হয় না।", en: "A primary/unique constraint on `MessageId` handles concurrent duplicates too." }],
        },
      ],
      traps: [
        {
          title: { bn: "Trap 1: কনকারেন্ট Outbox Worker-এ `SKIP LOCKED` বাদ দেওয়া", en: "Trap 1: Missing `SKIP LOCKED` Across Replicas" },
          severity: "perf",
          lang: "csharp",
          incorrectCode: `var batch = await db.OutboxMessages
    .Where(m => m.ProcessedOnUtc == null)
    .Take(20).ToListAsync(ct); // 5 pods grab the SAME 20 rows!`,
          errorOutput: `Kafka received 5x duplicate OrderPlaced events per row!`,
          correctCode: `var batch = await db.OutboxMessages
    .FromSqlRaw(@"SELECT * FROM outbox_messages
        WHERE processed_on_utc IS NULL
        ORDER BY occurred_on_utc LIMIT 20
        FOR UPDATE SKIP LOCKED")
    .ToListAsync(ct);`,
          explanation: { bn: "একাধিক পড স্কেল করলে `FOR UPDATE SKIP LOCKED` প্রতিটি পডকে আলাদা ব্যাচ দেয়।", en: "Row-level locking with `SKIP LOCKED` lets worker pods claim disjoint batches safely." },
        },
        {
          title: { bn: "Trap 2: `SaveChangesInterceptor` + `ExecuteUpdateAsync` নীরব ইভেন্ট লস", en: "Trap 2: Bulk `ExecuteUpdateAsync` Skipping Interceptor" },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `// Bypasses ChangeTracker & SaveChangesInterceptor!
await db.Orders.Where(o => o.Id == id)
    .ExecuteUpdateAsync(s => s.SetProperty(o => o.Status, "Paid"));`,
          errorOutput: `DB updated to Paid, but 0 Outbox rows created!`,
          correctCode: `await using var tx = await db.Database.BeginTransactionAsync(ct);
await db.Orders.Where(o => o.Id == id)
    .ExecuteUpdateAsync(s => s.SetProperty(o => o.Status, "Paid"), ct);
db.OutboxMessages.Add(OutboxMessage.From(new OrderPaid(id)));
await db.SaveChangesAsync(ct);
await tx.CommitAsync(ct);`,
          explanation: { bn: "বাল্ক SQL মেথড ইন্টারসেপ্টর এড়িয়ে যায় — তাই একই ট্রানজ্যাকশনে ম্যানুয়ালি আউটবক্স রো যোগ করো।", en: "Wrap bulk updates and explicit outbox inserts inside an explicit database transaction." },
        },
        {
          title: { bn: "Trap 3: `Result<T>` দিয়ে ডাটাবেস ডাউন বা OOM লুকিয়ে ফেলা", en: "Trap 3: Swallowing Infrastructure Faults Into `Result.Fail`" },
          severity: "security",
          lang: "csharp",
          incorrectCode: `try { await db.SaveChangesAsync(ct); }
catch (Exception ex) { return Result.Fail(new("Bad", ex.Message, 400)); } // Leaks SQL stack/details as HTTP 400!`,
          errorOutput: `HTTP 400: "NpgsqlException: password authentication failed for user prod_admin"`,
          correctCode: `// Let unexpected infra exceptions bubble to IExceptionHandler (.NET 8/10)
// which logs full context internally and returns a safe generic 500 ProblemDetails!`,
          explanation: { bn: "Result pattern শুধু প্রত্যাশিত বিজনেস এররের জন্য; ইনফ্রা এররকে HTTP 400 হিসেবে ফেরত দিলে সিকিউরিটি ইনফো লিক হয় ও অ্যালার্টিং নষ্ট হয়।", en: "Never catch-all into `Result.Fail`; let unexpected faults reach `IExceptionHandler` to preserve 5xx alerting and hide internal errors." },
        },
      ],
      advancedDive: {
        heading: { bn: "Mid / Senior / Staff+ ইন্টারভিউ Follow-Up Probes", en: "Mid / Senior / Staff+ Interview Follow-Up Probes" },
        intro: { bn: "সিস্টেম ডিজাইন ও .NET আর্কিটেকচার রাউন্ডে ঠিক এই ফলো-আপ প্রশ্নগুলোই করা হয়:", en: "Expect these exact curveballs in .NET architecture interviews:" },
        blocks: [
          {
            title: { bn: "Mid Probe: Clean Architecture নাকি Vertical Slice?", en: "Mid Probe: Clean Architecture vs Vertical Slice" },
            body: { bn: "যদি একটি অ্যাপে শুধু CRUD ও কমপ্লেক্স ডোমেইন লজিকের মিশ্রণ থাকে, কীভাবে সাজাবে? উত্তর: জটিল ফিচারে ডোমেইন এগ্রিগেট রাখো, সাধারণ রিড ফিচারে সরাসরি Dapper/EF projection ব্যবহার করো — সব স্লাইসে জোর করে Repository/Interface অ্যাবস্ট্রাকশন বানাবে না।", en: "Use rich aggregates only where invariants demand them; keep simple read slices direct with EF projections or Dapper—avoid ceremonial boilerplate." },
          },
          {
            title: { bn: "Senior Probe: Outbox টেবিল ৫০ মিলিয়ন রো হয়ে গেলে?", en: "Senior Probe: Outbox Table Bloat at 50M Rows" },
            body: { bn: "সমাধান: (১) পেন্ডিং রো-র ওপর **Partial Index** (`WHERE processed_on_utc IS NULL`), (২) প্রসেসড রো নিয়মিত ব্যাচ-ডিলিট/পার্টিশন ড্রপ, (৩) অতি উচ্চ থ্রুপুটে পোলিংয়ের বদলে Postgres logical replication / Debezium CDC।", en: "Use a partial index (`WHERE processed_on_utc IS NULL`), partition or purge processed rows on a retention window, or switch to WAL-based CDC (Debezium) at extreme throughput." },
          },
          {
            title: { bn: "Staff+ Probe: কখন Modular Monolith ভেঙে Microservice করবে?", en: "Staff+ Probe: When to Extract a Microservice" },
            body: { bn: "কেবল তিনটি প্রমাণিত কারণে: (১) স্বতন্ত্র স্কেলিং/রিসোর্স প্রোফাইল (যেমন ভিডিও এনকোডিং), (২) ভিন্ন টিম ডিপ্লয়মেন্ট ক্যাডেন্স ও blast-radius আইসোলেশন, (৩) কঠোর সিকিউরিটি/কমপ্লায়েন্স বাউন্ডারি। শুধু 'কোড পরিষ্কার রাখতে' কখনোই নয়!", en: "Extract only for independent scaling profiles, separate team deployment cadence/fault isolation, or compliance boundaries—never just for 'cleaner code'." },
          },
        ],
        checklist: [
          { bn: "মডিউল-টু-মডিউল সরাসরি টেবিল `JOIN` বন্ধ করে NetArchTest যোগ করো।", en: "Add NetArchTest rules forbidding cross-module internal references." },
          { bn: "Outbox পোলিং কুয়েরিতে Partial Index + `SKIP LOCKED` নিশ্চিত করো।", en: "Back your Outbox query with a partial index and `SKIP LOCKED`." },
          { bn: "প্রতিটি ইভেন্ট কনজ্যুমারে `MessageId` idempotency guard রাখো।", en: "Guard every consumer with a unique `MessageId` inbox check." },
        ],
      },
      practicePrompt: {
        title: { bn: "প্র্যাকটিস: Order Cancellation স্লাইস + Outbox", en: "Practice: Order Cancellation Slice + Outbox" },
        prompt: {
          bn: "`CancelOrder` Vertical Slice লেখো: `Shipped` অর্ডার বাতিল হলে `Result.Fail(409 Conflict)` দাও, নাহলে একই ট্রানজ্যাকশনে স্ট্যাটাস বদলে `OrderCancelled` আউটবক্স রো লেখো।",
          en: "Implement a `CancelOrder` vertical slice: return `Result.Fail(409 Conflict)` if already `Shipped`; otherwise update status and insert an `OrderCancelled` outbox row atomically.",
        },
        hint: {
          bn: "ডোমেইন মেথড `order.Cancel()`-এ ইনভ্যারিয়েন্ট রাখো এবং আউটবক্স ইভেন্ট একই `SaveChangesAsync()`-এ কমিট করো।",
          en: "Enforce the transition rule inside `order.Cancel()` and flush both changes in one `SaveChangesAsync()`.",
        },
        lang: "csharp",
        sampleSolution: `public static async Task<Result<bool>> CancelAsync(Guid orderId, OrdersDbContext db, CancellationToken ct)
{
    var order = await db.Orders.FindAsync([orderId], ct);
    if (order is null)
        return Result<bool>.Fail(new("Order.NotFound", "Order missing", 404));
    if (order.Status == OrderStatus.Shipped)
        return Result<bool>.Fail(new("Order.AlreadyShipped", "Cannot cancel shipped order", 409));

    order.Status = OrderStatus.Cancelled;
    db.OutboxMessages.Add(new OutboxMessage
    {
        Type = "OrderCancelled",
        PayloadJson = JsonSerializer.Serialize(new { order.Id }),
    });
    await db.SaveChangesAsync(ct);
    return Result<bool>.Ok(true);
}`,
        variationTwists: [
          { title: { bn: "Twist 1: Optimistic Concurrency", en: "Twist 1: Optimistic Concurrency" }, prompt: { bn: "একই সাথে একজন `Ship` এবং আরেকজন `Cancel` কল করলে কী হবে? `xmin`/`RowVersion` যোগ করে 409 হ্যান্ডেল করো।", en: "Add a concurrency token (`RowVersion`/`xmin`) so simultaneous `Ship` and `Cancel` requests resolve deterministically with `409 Conflict`." } },
          { title: { bn: "Twist 2: Idempotent Retry", en: "Twist 2: Idempotent Cancel" }, prompt: { bn: "ক্লায়েন্ট একই `Cancel` রিকোয়েস্ট ২ বার পাঠালে যেন এরর না দিয়ে নিরাপদে `200 OK` দেয়।", en: "Make cancelling an already-cancelled order idempotent without emitting a duplicate outbox event." } },
        ],
      },
      nextBridge: {
        text: {
          bn: "আর্কিটেকচার মজবুত! এবার **L8–L9+ Principal War-Room**-এ ঢুকে বাস্তব প্রোডাকশনের ৪টি ভয়ংকরতম আউটেজ (GC Gen2/LOH লিক, ThreadPool Starvation, Deadlock ও `Span<T>` ট্র্যাপ) লাইভ ডিবাগ করব।",
          en: "Architecture locked in! Step into the **L8–L9+ Production War-Room** to diagnose 4 real outages: GC Gen2/LOH leaks, ThreadPool starvation, deadlocks, and `Span<T>` traps.",
        },
        nextSlug: "dotnet-production-debugging-warroom",
        nextTitle: { bn: "প্রোডাকশন ডিবাগিং ওয়ার-রুম", en: "Production Debugging War-Room" },
      },
    },
  },

  // =========================================================================
  // NEW LESSON 40: Production .NET Debugging War-Room (L8–L9+ Principal)
  // =========================================================================
  {
    slug: "dotnet-production-debugging-warroom",
    stageId: 5,
    order: 40,
    csharpCurriculumTier: 6,
    codeMode: "csharp-only",
    title: {
      bn: "প্রোডাকশন .NET ডিবাগিং ওয়ার-রুম: GC Gen2/LOH, ThreadPool Starvation, Deadlocks ও `Span<T>`",
      en: "Production .NET Debugging War-Room: GC Gen2/LOH, ThreadPool Starvation, Deadlocks & `Span<T>`",
    },
    shortTitle: {
      bn: "প্রোডাকশন ওয়ার-রুম ডিবাগিং",
      en: "Production War-Room",
    },
    summary: {
      bn: "রাত ৩টার ৪টি বাস্তব .NET আউটেজ কেস হ্যান্ডস-অন সিমুলেট ও ট্রায়াজ করো: (১) **GC Gen2/LOH** ব্লোট ও pinning, (২) **ThreadPool starvation** (০% CPU কিন্তু টাইমআউট!), (৩) **Async deadlock**, এবং (৪) **`ArrayPool<T>` / `Span<T>`** সাইলেন্স করাপশন — `dotnet-counters`, `dotnet-dump`, `dotnet-trace` কমান্ডসহ।",
      en: "Triage 4 real 3 AM .NET production outages end-to-end: (1) **GC Gen2/LOH** bloat & pinning, (2) **ThreadPool starvation** (low CPU + timeouts), (3) **Async deadlocks**, and (4) **`ArrayPool<T>` / `Span<T>`** silent corruption—using `dotnet-counters`, `dotnet-dump`, and `dotnet-trace`.",
    },
    readMinutes: 25,
    difficulty: "Expert",
    prerequisites: ["dotnet-pro-gc-generations", "dotnet-zero-alloc-span", "dotnet-threadpool-channels"],
    whyItMatters: {
      bn: "সিনিয়র ও স্টাফ ইন্টারভিউতে কেউ `List<T>`-এর সংজ্ঞা জিজ্ঞেস করে না। প্রশ্ন আসে: *'CPU মাত্র ১৮%, RAM স্বাভাবিক, অথচ পড ৫০০ টাইমআউট দিচ্ছে — প্রথম ৩টি কমান্ড কী চালাবে?'* কিংবা *'প্রতি ৪ ঘণ্টায় কনটেইনার OOM-Kill হচ্ছে — Gen2 নাকি LOH নাকি native leak, কীভাবে আলাদা করবে?'* এই ওয়ার-রুম তোমাকে ঠিক সেই বাস্তব ডায়াগনস্টিক ইনটুইশন দেবে।",
      en: "Staff interviews never ask for textbook definitions. They drop you in a burning outage: *'CPU is 18%, RAM is steady, yet P99 hit 30 seconds—what are your first 3 commands?'* This war-room builds the exact incident-response muscle memory.",
    },
    mentalModel: {
      heading: {
        bn: "ER ট্রায়াজ প্লেবুক: আগে লক্ষণ মাপো (`dotnet-counters`), তারপর এক্স-রে নাও (`dotnet-dump` / `dotnet-trace`), অনুমান করে কোড বদলাবে না!",
        en: "The ER Triage Playbook: Measure Vitals (`dotnet-counters`) → X-Ray (`dotnet-dump`/`dotnet-trace`) → Never Guess-Patch!",
      },
      paragraphs: [
        {
          bn: "**সিম্পটম ১ — Low CPU + High P99 + Rising `queue.length`:** এটি **ThreadPool Starvation** (অথবা lock contention)। কোনো হট পাথে `.Result` / `.Wait()` / সিঙ্ক্রোনাস DB/HTTP কল চলছে; ThreadPool হিল-ক্লাইম্বিং প্রতি ~১ সেকেন্ডে মাত্র ১–২টি নতুন থ্রেড যোগ করে!",
          en: "**Symptom 1 — Low CPU + Spiking P99 + Climbing `thread_pool.queue.length`:** Classic **ThreadPool starvation** from sync-over-async (`.Result`/`.Wait()`). The hill-climbing injector adds threads slowly (~1–2/sec), backing up requests even when CPU looks idle.",
        },
        {
          bn: "**সিম্পটম ২ — Sawtooth-এর বদলে সিঁড়ির মতো বেড়ে OOM:** **Gen2 / LOH / Event Handler leak**। GC চালিয়েও মেমোরি নামছে না — কোনো static `Dictionary`, আন-সাবস্ক্রাইবড `event`, `GCHandle.Alloc(..., Pinned)`, বা ৮৫ KB-র বড় বাফার (`LOH`) বারবার ধরে রাখা হয়েছে (অথবা native unmanaged leak)।",
          en: "**Symptom 2 — Staircase Memory Growth → OOMKill:** Likely a **Gen2/LOH retention leak** (static cache, unsubscribed event, captive `Scoped` dependency in a `Singleton`) or native memory growth. Compare `gc-heap-size` vs container RSS!",
        },
        {
          bn: "**সিম্পটম ৩ — হঠাৎ রিকোয়েস্টের ডেটা অন্য ইউজারের সাথে মিশে যাওয়া:** **`ArrayPool<T>.Shared.Rent()` ডাবল-রিটার্ন বা রিসাইকেলড বাফার ইউজ-আফটার-রিটার্ন!** ভাড়া নেওয়া বাফার `ClearArray` ছাড়া ফেরত দিলে পরের ইউজার আগের ইউজারের JWT/JSON বাইট দেখতে পায় (severe security bug!)।",
          en: "**Symptom 3 — Corrupted Cross-User Payloads:** Classic **`ArrayPool<T>` double-return or use-after-return**! Holding a slice after `Return()` or returning dirty buffers leaks prior users' JSON/tokens into new requests.",
        },
      ],
      analogy: {
        bn: "রোগীর জ্বর দেখেই অন্ধভাবে অ্যান্টিবায়োটিক দিলে যেমন বিপদ, তেমনি পড OOM হলেই অন্ধভাবে `GC.Collect()` বা `ThreadPool.SetMinThreads(500)` বসালে আউটেজ আরও বাড়ে — আগে থার্মোমিটার (`dotnet-counters`) দেখো!",
        en: "Prescribing random antibiotics without a thermometer kills the patient—blindly adding `GC.Collect()` or `SetMinThreads(1000)` masks bugs and worsens tail latency. Always measure first!",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "কনটেইনার `RSS = 3.9 GB` (4 GB limit, OOM impending), কিন্তু `dotnet-counters` দেখাচ্ছে `gc-heap-size = 420 MB`! এখন একজন জুনিয়র `GC.Collect(2, GCCollectionMode.Aggressive)` চালিয়ে দিল। মেমোরি কতটুকু নামবে?",
        en: "A container hits `RSS = 3.9 GB` (near a 4 GB limit), yet `dotnet-counters` reports `gc-heap-size = 420 MB`. A junior triggers `GC.Collect(2, Aggressive)`. How much RSS drops?",
      },
      answer: {
        bn: "প্রায় **০ MB** (বা সামান্য)! কারণ ~3.5 GB মেমোরি **managed GC heap-এ নয়** — এটি unmanaged/native মেমোরি (যেমন `Bitmap`/SkiaSharp/OpenSSL/ODBC driver leak, mmap file, বা অ-ডিসপোজড `MemoryStream`/native buffer)।",
        en: "Almost **zero**! Over 3.4 GB sits **outside** the managed GC heap—pointing straight to a **native/unmanaged leak** (native libs, OpenSSL, un-disposed `IDisposable` wrappers holding native handles, or allocator fragmentation).",
      },
    },
    visualizerId: "dotnet-gc-generations",
    visualizerIntro: {
      bn: "Gen0, Gen1, Gen2 ও LOH (`>= 85,000 bytes`) কীভাবে ভরে ওঠে, ফ্র্যাগমেন্ট হয় এবং DATAS কীভাবে হিপ সাইজ অ্যাডজাস্ট করে তা দেখো।",
      en: "Watch Gen0/Gen1/Gen2 and LOH (`>= 85,000 bytes`) fill, trigger pauses, and adapt dynamically under DATAS.",
    },
    codeExample: {
      title: {
        bn: "প্রোডাকশন ট্রায়াজ CLI কমান্ড প্লেবুক (Read-Only ও নিরাপদ)",
        en: "Read-Only Production Triage CLI Playbook",
      },
      description: {
        bn: "লাইভ Linux কনটেইনারে CPU, ThreadPool, GC Gen2/LOH ও হিপ রুট মাপার প্রথম ৪টি কমান্ড।",
        en: "The first 4 safe commands to separate ThreadPool starvation, Gen2/LOH leaks, and native leaks in a live container.",
      },
      c: {
        code: `// C / Linux OS equivalent vitals check when debugging native RSS leaks
// $ cat /proc/<PID>/status | grep -E 'VmRSS|Threads'
// $ perf top -p <PID>
// $ valgrind --leak-check=full ./my_service
#include <stdio.h>
int main(void) {
    puts("Check RSS vs heap allocator stats before guessing fixes!");
    return 0;
}`,
        note: {
          bn: "Native/unmanaged লিক ধরতে `.NET` `gc-heap-size` আর Linux `VmRSS` তুলনা করে `perf`/`smaps` দিয়ে ইনভেস্টিগেট করো।",
          en: "When `VmRSS` diverges from `gc-heap-size`, drop down to Linux diagnostics (`smaps`, `perf`, native heap profilers).",
        },
        runCmd: "gcc triage.c -o triage && ./triage",
      },
      rust: {
        code: `// Rust comparison: Tokio starvation check (never block async worker!)
// In Rust, std::thread::sleep inside async fn mimics .Result starvation.
// Fix: spawn_blocking for CPU/sync work, true async I/O everywhere else.
fn main() {
    println!("Rule across runtimes: never block event-loop or ThreadPool threads!");
}`,
        note: {
          bn: "`.NET` ThreadPool starvation আর `Rust`/`Tokio` worker starvation একই সমস্যার দুই রূপ — কখনোই async worker থ্রেড ব্লক কোরো না!",
          en: "Blocking a Tokio worker mirrors `.Result` on the .NET ThreadPool—never stall cooperative/pooled async workers.",
        },
        runCmd: "rustc triage.rs && ./triage",
      },
      csharp: {
        code: `// 1. Live Vitals: watch threadpool queue, gen2 size, LOH size & exceptions/sec
// $ dotnet-counters monitor -p <PID> \\
//     --counters System.Runtime[cpu-usage,threadpool-queue-length,threadpool-thread-count,gc-heap-size,gen-2-gc-count,loh-size,exception-count]

// 2. Capture ThreadPool / CPU trace (30s) when queue climbs & CPU is low
// $ dotnet-trace collect -p <PID> --duration 00:00:30 --profile cpu-sampling

// 3. Managed Memory Dump & GC Root Analysis (when gc-heap-size climbs)
// $ dotnet-gcdump collect -p <PID> -o prod.gcdump
// $ dotnet-dump collect -p <PID> --type Heap -o prod.dmp
// In dotnet-dump analyze:
//   > dumpheap -stat           (top allocating types)
//   > gcroot <ObjectAddress>   (who is keeping it alive?)
//   > clrstack -all            (spot .Result / .Wait() / locked threads!)

// Safe production rule: NEVER leave GC.Collect() in request paths!
// Fix root cause: async all the way, ArrayPool<T> for >85KB buffers, dispose handles.`,
        note: {
          bn: "`dotnet-dump collect --type Heap` বড় প্রসেসে কয়েক সেকেন্ড প্রসেস পজ করতে পারে — Kubernetes-এ liveness probe টাইমআউট না হয় সেজন্য আগে `dotnet-gcdump` চেষ্টা করো।",
          en: "Prefer lightweight `dotnet-gcdump` first; full dumps briefly freeze the process and can trip tight Kubernetes liveness probes.",
        },
        runCmd: "dotnet-counters monitor -p <PID>",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "Low CPU + Growing Queue = Blocking Code", en: "Low CPU + Rising Queue = Starvation" },
        detail: {
          bn: "`clrstack -all` খুলে `WaitOne`, `Task.Wait`, `GetResult` বা লক কনটেনশন খুঁজো।",
          en: "Inspect `clrstack -all` for `WaitOne`, `GetResult`, or synchronous I/O stalling worker threads.",
        },
      },
      {
        title: { bn: "Managed Heap vs Container RSS আলাদা করো", en: "Always diff `gc-heap-size` vs `RSS`" },
        detail: {
          bn: "বড় গ্যাপ থাকলে GC নয়, native/unmanaged লিক ইনভেস্টিগেট করো।",
          en: "A large gap between container RSS and `gc-heap-size` points to native/unmanaged allocations.",
        },
      },
      {
        title: { bn: "রেন্ট করা `ArrayPool` বাফার সবসময় `try/finally` + ডাবল-রিটার্ন মুক্ত রাখো", en: "Rent/Return `ArrayPool<T>` rigorously" },
        detail: {
          bn: "সিক্রেট/PII ডেটা থাকলে `Return(buf, clearArray: true)` দাও এবং রেফারেন্স `null` করে দাও।",
          en: "Pass `clearArray: true` for sensitive buffers and never hold slices past `Return()`.",
        },
      },
    ],
    tradeoffColumns: ["`dotnet-counters`", "`dotnet-gcdump`", "`dotnet-dump` (Full/Heap)"],
    tradeoffs: [
      {
        label: { bn: "Prod Overhead", en: "Prod Overhead" },
        c: { bn: "অতি নগণ্য (লাইভ চালানো যায়)", en: "Minimal (safe always-on)" },
        rust: { bn: "কম (শুধু managed graph)", en: "Low (managed object graph only)" },
        csharp: { bn: "উচ্চ (পজ + বড় ফাইল; probe সতর্কতা)", en: "High (brief pause + huge file)" },
      },
      {
        label: { bn: "Shows Native/Threads?", en: "Shows Stacks / Native?" },
        c: { bn: "মেট্রিক কাউন্টার (স্ট্যাক নয়)", en: "Counters only (no stacks)" },
        rust: { bn: "না (শুধু GC রুট গ্রাফ)", en: "Managed roots only" },
        csharp: { bn: "হ্যাঁ (`clrstack -all`, native heap)", en: "Yes (`clrstack -all`, sync blocks)" },
      },
      {
        label: { bn: "Best First Use", en: "Best First Use" },
        c: { bn: "প্রথম ২ মিনিটের ট্রায়াজ", en: "First 2-minute triage" },
        rust: { bn: "Gen2/LOH লিক (`gcroot`)", en: "Gen2/LOH managed leaks" },
        csharp: { bn: "Deadlock ও ThreadPool starvation", en: "Deadlocks, starvation & deep crashes" },
      },
    ],
    quiz: [
      {
        id: "net-warroom-q1",
        question: {
          bn: "একটি .NET 9 API পড ৪৫ মিনিট পর ৫০০ টাইমআউট দিচ্ছে। `dotnet-counters`-এ CPU মাত্র ১২%, কিন্তু `threadpool-queue-length` ১,৪০০+ এবং প্রতি সেকেন্ডে মাত্র ১টা থ্রেড বাড়ছে। রুট-কজ কী?",
          en: "A .NET 9 API shows 12% CPU, 1,400+ queued ThreadPool items, and thread count creeping up by ~1/sec. What is the root cause?",
        },
        options: [
          { bn: "LOH ফ্র্যাগমেন্টেশন", en: "LOH fragmentation" },
          { bn: "Sync-over-async বা সিঙ্ক্রোনাস ব্লকিংয়ের ফলে ThreadPool Starvation (`.Result`/`.Wait()`/blocking DB call)", en: "ThreadPool starvation caused by sync-over-async (`.Result`/`.Wait()`) or synchronous blocking calls" },
          { bn: "RyuJIT Tier 0 ক্র্যাশ", en: "RyuJIT Tier 0 crash" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "ThreadPool-এর থ্রেডগুলো ব্লকড থাকায় CPU কাজ পায় না, আর hill-climbing অ্যালগরিদম ধীরে থ্রেড যোগ করে। `async/await` all the way সমাধান!",
          en: "Blocked workers leave CPU idle while the pool injects replacements slowly. Remove sync-over-async blocking end-to-end.",
        },
      },
      {
        id: "net-warroom-q2",
        question: {
          bn: "প্রতিবার ১০০ KB-র নতুন `byte[]` বানিয়ে JSON পড়লে সেটি কোথায় অ্যালোকেট হয় এবং প্রোডাকশনে এর দীর্ঘমেয়াদি ক্ষতি কী?",
          en: "Allocating a fresh 100 KB `byte[]` per request places it where, and what hurts production at scale?",
        },
        options: [
          { bn: "Gen0-তে, তাৎক্ষণিক ফ্রি হয়", en: "Gen0, freed immediately" },
          { bn: "LOH (`>= 85,000 bytes`)-এ সরাসরি যায় — কমপ্যাকশন ডিফল্টে বন্ধ থাকায় ফ্র্যাগমেন্টেশন ও ঘন ঘন ব্যয়বহুল Gen2 ফুল GC ঘটায়!", en: "Straight to LOH (`>= 85,000 bytes`), causing heap fragmentation and triggering expensive Gen2 collections" },
          { bn: "স্ট্যাকে অ্যালোকেট হয়", en: "Stack-allocated automatically" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "৮৫,০০০ বাইট বা তার বড় অবজেক্ট LOH-এ যায় (Gen2-এর সাথে কালেক্ট হয়)। `ArrayPool<byte>.Shared` বা স্ট্রিমিং `PipeReader`/`Stream` ব্যবহার করো।",
          en: "Objects >= 85,000 bytes land on the LOH and are only reclaimed with Gen2 GCs. Pool them via `ArrayPool<byte>.Shared` or stream incrementally.",
        },
      },
      {
        id: "net-warroom-q3",
        question: {
          bn: "একজন ডেভেলপার `ArrayPool<byte>.Shared` থেকে বাফার নিয়ে `Return(buf)` করার পর একই লুপে ভুল করে দ্বিতীয়বার `Return(buf)` কল করল (বা `buf` দিয়ে অ্যাসিঙ্ক টাস্ক চালালো)। কী ভয়াবহ বাগ হবে?",
          en: "What catastrophic bug occurs when returning an `ArrayPool<byte>` buffer twice or reading from it after `Return()`?",
        },
        options: [
          { bn: "নিরাপদ `InvalidOperationException` থ্রো করে", en: "Safely throws `InvalidOperationException`" },
          { bn: "অন্য কনকারেন্ট রিকোয়েস্ট একই বাফার ধার নিয়ে ফেলে — সাইলেন্স ডেটা করাপশন ও ক্রস-ইউজার সিক্রেট লিক!", en: "Another concurrent request leases the same array—causing silent data corruption and cross-user PII/token leaks!" },
          { bn: "শুধু সামান্য মেমোরি লিক হয়", en: "Harmless minor memory leak" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`ArrayPool<T>` পারফরম্যান্সের জন্য ডাবল-রিটার্ন চেক করে না — তাই অন্য ইউজারের সেন্সিটিভ ডেটা মিশে যাওয়া পর্যন্ত কোনো এররও দেখায় না!",
          en: "`ArrayPool<T>` skips double-return tracking on hot paths, so overlapping leases silently corrupt payloads across users.",
        },
      },
      {
        id: "net-warroom-q4",
        question: {
          bn: "Kubernetes-এ `.NET 9/10` অ্যাপে DATAS (Dynamic Adaptation To Application Sizes) ডিফল্ট চালু আছে। কোন কেসে ডেভেলপারদের `GCHeapHardLimit` সেট করা বা DATAS টিউনিং জানা দরকার?",
          en: "With DATAS enabled by default for Server GC in .NET 9/10, why is it useful to understand container memory limits?",
        },
        options: [
          { bn: "DATAS মেমোরি সাইজ লাইভ ডেটা অনুযায়ী বাড়ায়-কমায়, কিন্তু স্পাইকি লোডে container cgroup limit পার না হয় তা নিশ্চিত করতে `DOTNET_GCHeapHardLimitPercent` মনিটর করা দরকার", en: "DATAS adapts heap footprint to live data size, dramatically shrinking idle bloat—yet bursty workloads still benefit from monitoring cgroup limits and GC budgets" },
          { bn: "DATAS কেবল Windows-এ কাজ করে", en: "DATAS only runs on Windows" },
          { bn: "DATAS চালু থাকলে Gen0 কালেকশন বন্ধ থাকে", en: "DATAS disables Gen0 collections" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "DATAS কনটেইনারে অপ্রয়োজনীয় বড় হিপ কমিয়ে আনে; তবুও bursty ট্র্যাফিকে cgroup OOM-Kill ঠেকাতে হিপ লিমিট ও DATAS মেট্রিক্স নজরে রাখা জরুরি।",
          en: "DATAS keeps Server GC proportional to live data size; tuning cgroup awareness prevents surprise OOM kills during sudden traffic spikes.",
        },
      },
      {
        id: "net-warroom-q5",
        question: {
          bn: "একটি `catch` ব্লক থেকে লগ না করেই `throw ex;` লেখার বদলে `throw;` লিখতে বলা হয় কেন?",
          en: "During a production incident, why does `throw ex;` wreck your debugging ability compared to bare `throw;`?",
        },
        options: [
          { bn: "`throw ex;` আসল অরিজিনাল স্ট্যাক ট্রেস মুছে ফেলে এবং কেবল `catch` লাইনটিকেই ক্র্যাশের স্থান হিসেবে দেখায়!", en: "`throw ex;` resets the stack trace to the catch line, destroying the exact frame where the outage happened!" },
          { bn: "`throw ex;` মেমোরি লিক ঘটায়", en: "`throw ex;` leaks memory" },
          { bn: "দুটো ঠিক একই IL জেনারেট করে", en: "Both emit identical IL" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "`throw;` (`rethrow` IL) মূল কল-স্ট্যাক অক্ষত রাখে; `throw ex;` (`throw` IL) নতুন স্ট্যাক ট্রেস শুরু করে রুট-কজ লুকিয়ে দেয়!",
          en: "Bare `throw;` emits IL `rethrow` preserving the original stack trace, whereas `throw ex;` resets it and blinds on-call engineers.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Debug ThreadPool Starvation",
        author: "Microsoft Learn",
        section: { bn: "অফিশিয়াল ডায়াগনস্টিক গাইড (`dotnet-counters`, `dotnet-dump`, `dotnet-trace`)", en: "Official guide (`dotnet-counters`, `dotnet-dump`, `dotnet-trace`)" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/core/diagnostics/debug-threadpool-starvation",
      },
      {
        title: "Performance Improvements in .NET 9",
        author: "Stephen Toub (.NET Blog)",
        section: { bn: "DATAS GC, unescaped box stack-alloc ও 1,000+ রানটাইম অপ্টিমাইজেশন", en: "DATAS GC, unescaped box stack-alloc & 1,000+ runtime opts" },
        isFree: true,
        url: "https://devblogs.microsoft.com/dotnet/performance-improvements-in-net-9/",
      },
      {
        title: "Performance Improvements in .NET 10",
        author: "Stephen Toub (.NET Blog)",
        section: { bn: "JIT escape analysis, devirtualization ও array stack allocation", en: "JIT escape analysis, devirtualization & array stack alloc" },
        isFree: true,
        url: "https://devblogs.microsoft.com/dotnet/performance-improvements-in-net-10/",
      },
      {
        title: "Advanced Programming in the UNIX Environment, 3e",
        author: "W. Richard Stevens & Stephen A. Rago (Local EBooks Vault)",
        section: { bn: "Threads, Signals ও OS Memory/Process Limits (1034 pp)", en: "Threads, signals & OS memory/process limits (1034 pp)" },
        isFree: false,
      },
    ],
    deepChapter: {
      primer: {
        title: { bn: "রাত ৩টার আউটেজ ট্রায়াজের ৪টি সংকেত", en: "4 Vital Signs of a 3 AM .NET Outage" },
        intro: { bn: "প্রথমে ভুল অনুমান নয়, এই ৪টি মাপকাঠি মিলিয়ে দেখো আসল দোষী কে।", en: "Correlate these 4 signals before touching production code." },
        terms: [
          { term: "ThreadPool Starvation", meaning: { bn: "সব ওয়ার্কার থ্রেড ব্লকড থাকায় নতুন রিকোয়েস্ট কিউতে জমে যাওয়া (low CPU, high P99)।", en: "Blocked workers starve queued items, causing low CPU with severe latency spikes." } },
          { term: "LOH (>= 85,000 bytes)", meaning: { bn: "Large Object Heap — বড় অ্যারে/স্ট্রিং এখানে গিয়ে ফ্র্যাগমেন্টেশন ও Gen2 চাপ বাড়ায়।", en: "Objects >= 85,000 bytes go straight to LOH and require Gen2 collections to free." } },
          { term: "RSS vs GC Heap", meaning: { bn: "OS দেখানো মোট মেমোরি (RSS) বনাম CLR ম্যানেজড হিপ — বড় ফারাক মানে native leak।", en: "Container RSS minus `gc-heap-size` exposes native/unmanaged memory leaks." } },
          { term: "Pinned Object", meaning: { bn: "যে অবজেক্টের ঠিকানা GC সরাতে পারে না — মেমোরি কমপ্যাকশন আটকে দেয়।", en: "Memory fixed in place for interop/I/O, blocking GC compaction if long-lived." } },
        ],
      },
      naiveExample: {
        heading: { bn: "ভয়ংকর “হট-ফিক্স”: `SetMinThreads(1000)` + `GC.Collect()` + `.Result`", en: "Dangerous 'Hotfix': `SetMinThreads(1000)` + `GC.Collect()` + `.Result`" },
        intro: { bn: "আসল বাগ না খুঁজে এরকম ব্যান্ড-এড বসালে সার্ভিস কিছুক্ষণ পর আরও জোরে ক্র্যাশ করে!", en: "Band-aids hide symptoms until context switching and Gen2 pauses knock the cluster over!" },
        lang: "csharp",
        code: `public IActionResult GetReport()
{
    // Bug 1: sync-over-async starves the ThreadPool!
    var json = _http.GetStringAsync("https://internal/report").Result;
    // Bug 2: allocates >85KB strings/arrays repeatedly onto LOH!
    var bytes = Encoding.UTF8.GetBytes(json);
    // Bug 3: desperate band-aid stalls ALL worker threads!
    GC.Collect();
    return File(bytes, "application/json");
}`,
        output: `CPU: 14% | ThreadPool Queue: 1,920 | Gen2 GCs: 42/min | P99: 28,400 ms (504 Gateway Timeout)`,
        whyItFailed: [
          { bn: "`.Result` ওয়ার্কার থ্রেড আটকে দিয়ে ThreadPool starvation ঘটায়।", en: "`.Result` blocks a ThreadPool thread waiting on network I/O." },
          { bn: "প্রতি রিকোয়েস্টে `GC.Collect()` কল করলে সব অ্যাপ থ্রেড Stop-The-World পজে চলে যায়।", en: "Forced `GC.Collect()` pauses all request threads and promotes short-lived junk into Gen1/Gen2!" },
        ],
      },
      microSteps: [
        {
          stepTitle: { bn: "ধাপ ১: `async/await` + স্ট্রিমিংয়ে রিফ্যাক্টর", en: "Step 1: Async All The Way + Stream Responses" },
          explain: { bn: "নেটওয়ার্ক স্ট্রিম সরাসরি ক্লায়েন্টে পাইপ করো — মাঝখানে বড় স্ট্রিং বা ১০০ KB `byte[]` তৈরিই হবে না!", en: "Stream the upstream response directly—eliminating both thread blocking and LOH buffers." },
          lang: "csharp",
          code: `public async Task GetReportAsync(HttpContext ctx, CancellationToken ct)
{
    using var resp = await _http.GetAsync("https://internal/report",
        HttpCompletionOption.ResponseHeadersRead, ct);
    resp.EnsureSuccessStatusCode();
    ctx.Response.ContentType = "application/json";
    await resp.Content.CopyToAsync(ctx.Response.Body, ct);
}`,
          output: `CPU: 9% | ThreadPool Queue: 0 | Gen2 GCs: 0/min | P99: 38 ms`,
          breakdown: [{ bn: "কোনো ব্লকড থ্রেড নেই, কোনো LOH স্পাইক নেই, এমনকি TTFB-ও কমে গেছে!", en: "Zero blocked threads, zero LOH allocations, and faster time-to-first-byte!" }],
        },
      ],
      traps: [
        {
          title: { bn: "Trap 1: Liveness-এর বদলে `dotnet-dump` পজ টাইমআউট", en: "Trap 1: Taking a Full Dump That Kills the Pod" },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `// In K8s with livenessProbe timeoutSeconds: 1
// $ dotnet-dump collect -p 1   (freezes 8GB process for 4+ sec -> SIGKILL!)`,
          errorOutput: `Liveness probe failed: context deadline exceeded -> Pod OOM/Restarted before dump finishes!`,
          correctCode: `// Start with non-pausing vitals first:
// $ dotnet-counters monitor -p 1
// $ dotnet-gcdump collect -p 1 -o /tmp/heap.gcdump
// Use createdump / full dump with generous probe timeout or cordoned pod!`,
          explanation: { bn: "ট্রাবলশুটিংয়ের সময় পডকে সার্ভিস থেকে সরিয়ে (cordon/remove readiness label) তারপর ফুল ডাম্প নেওয়া নিরাপদ।", en: "Capture counters or gcdump first; remove the pod from service rotation before taking multi-gigabyte full dumps." },
        },
        {
          title: { bn: "Trap 2: `static event` সাবস্ক্রিপশনে নীরব Gen2 লিক", en: "Trap 2: Unsubscribed `static event` Pinning Scoped Objects" },
          severity: "perf",
          lang: "csharp",
          incorrectCode: `public class OrderHandler
{
    public OrderHandler()
    {
        GlobalBus.OnPriceChanged += (_, _) => Handle(); // Strong ref FOREVER!
    }
}`,
          errorOutput: `dotnet-gcdump: 2,400,000 live OrderHandler instances rooted by GlobalBus.OnPriceChanged!`,
          correctCode: `public sealed class OrderHandler : IDisposable
{
    public OrderHandler() => GlobalBus.OnPriceChanged += Handle;
    public void Dispose() => GlobalBus.OnPriceChanged -= Handle;
}`,
          explanation: { bn: "স্ট্যাটিক ইভেন্ট থেকে `-=` করে আন-সাবস্ক্রাইব না করলে প্রতিটি হ্যান্ডলার চিরকাল Gen2-তে আটকে থাকে।", en: "Long-lived event publishers hold strong references to subscribers until explicitly unsubscribed (`-=`)." },
        },
        {
          title: { bn: "Trap 3: `HttpClient` প্রতি রিকোয়েস্টে `using new HttpClient()`", en: "Trap 3: Socket Exhaustion (`TIME_WAIT`) From `new HttpClient()`" },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `public async Task<string> FetchAsync(string url)
{
    using var client = new HttpClient(); // Exhausts ephemeral ports!
    return await client.GetStringAsync(url);
}`,
          errorOutput: `SocketException (99): Cannot assign requested address (16,000+ sockets stuck in TIME_WAIT)`,
          correctCode: `// Register once in DI:
// builder.Services.AddHttpClient<MyApiClient>();
// Inject typed HttpClient backed by IHttpClientFactory (handler pooling + DNS refresh)!`,
          explanation: { bn: "`HttpClient` ডিসপোজ করলেও TCP সকেট `TIME_WAIT`-এ বসে থাকে; তাই সবসময় `IHttpClientFactory` ব্যবহার করো।", en: "Disposing `HttpClient` per call exhausts OS ephemeral ports; pool handlers safely via `IHttpClientFactory`." },
        },
      ],
      advancedDive: {
        heading: { bn: "Staff / Principal War-Room Follow-Up Probes", en: "Staff / Principal War-Room Follow-Up Probes" },
        intro: { bn: "আসল L6–L9+ ইন্টারভিউয়ের কঠিনতম পরিস্থিতিগত প্রশ্নসমূহ:", en: "Hardest situational probes from L6–L9+ .NET engineering loops:" },
        blocks: [
          {
            title: { bn: "Probe 1: High CPU নয়, High GC Pause — কিন্তু LOH খালি!", en: "Probe 1: High Gen2 Pauses With Empty LOH" },
            body: { bn: "কারণ কী হতে পারে? উত্তর: **POH (Pinned Object Heap)** বা Gen0-এর অবজেক্ট `async` স্টেট মেশিন/ক্যাশে আটকে থাকায় **mid-life crisis** (দীর্ঘায়ু হওয়ার আগেই Gen2-তে প্রোমোট হচ্ছে), অথবা অত্যধিক finalizer queue (`~ClassName()` without `GC.SuppressFinalize`)!", en: "Check for the classic **mid-life crisis** (objects dying just after promoting to Gen2), un-suppressed finalizers sitting in the `f-reachable` queue, or excessive pinning." },
          },
          {
            title: { bn: "Probe 2: `.NET 9/10` Runtime Metrics দিয়ে OTel অ্যালার্ট কীভাবে সাজাবে?", en: "Probe 2: Proactive Alerting Before Users Notice" },
            body: { bn: "তিনটি leading indicator অ্যালার্ট: (১) `dotnet.thread_pool.queue.length` টানা ৬০ সেকেন্ড > `2 × CPU`, (২) `dotnet.gc.pause.time` > ৫% wall time, (৩) `dotnet.process.memory.working_set` বনাম container limit > ৮০%।", en: "Alert on leading signals: ThreadPool queue > `2× cores` for 60s, GC pause ratio > 5%, and RSS > 80% of container memory limit." },
          },
          {
            title: { bn: "Probe 3: `Span<T>` দিয়ে `Substring` সরালে কি সবসময় লাভ?", en: "Probe 3: When `Span<T>` Makes Things Worse" },
            body: { bn: "হ্যাঁ, যদি `span.ToString()` বারবার কল করে অরিজিনাল স্ট্রিংয়ের চেয়ে বেশি কপি করো, অথবা বড় `struct` (`> 16–32 bytes`) `in` ছাড়া কপি করো, অথবা প্রোফাইল না করেই অপাঠযোগ্য `unsafe` কোড লেখো!", en: "Calling `.ToString()` repeatedly negates the win, huge by-value structs hurt register pressure, and un-profiled complexity slows maintenance." },
          },
        ],
        checklist: [
          { bn: "সবসময় অ্যালার্ট ও কাউন্টার দিয়ে শুরু করো — অনুমানে `GC.Collect()` নয়।", en: "Start with telemetry (`dotnet-counters`), never guesswork `GC.Collect()`." },
          { bn: "`Managed Heap` আর `Container RSS` একসাথে মেলাও।", en: "Compare managed GC heap size against total container RSS." },
          { bn: "`async/await` all the way + `IHttpClientFactory` + `ArrayPool<T>` মেনে চলো।", en: "Keep I/O async, pool `HttpClient` handlers, and pool >85 KB buffers." },
        ],
      },
      practicePrompt: {
        title: { bn: "প্র্যাকটিস: ৩টি আউটেজ কেস রিবিল্ড", en: "Practice: Triage Playbook Drill" },
        prompt: {
          bn: "একটি ১-পৃষ্ঠার **Runbook** লেখো (খালি Markdown ফাইলে): (১) ThreadPool Starvation, (২) Gen2/LOH Leak, (৩) Native Memory Leak — প্রতিটির জন্য ১টি লক্ষণ, ২টি `dotnet-*` কমান্ড ও ১টি ফিক্স।",
          en: "Write a 1-page incident **Runbook** covering (1) ThreadPool Starvation, (2) Gen2/LOH Leak, and (3) Native Leak—each with 1 symptom, 2 exact CLI commands, and 1 root-cause fix.",
        },
        hint: {
          bn: "প্রতিটি ক্ষেত্রে `dotnet-counters` দিয়ে কীভাবে বাকি ২টি কারণ বাদ দেবে তা স্পষ্ট লেখো।",
          en: "Include the falsification step—how `dotnet-counters` rules out the other two hypotheses.",
        },
        lang: "csharp",
        sampleSolution: `// Runbook Checklist (store in repo /docs/runbook-dotnet.md):
// 1. ThreadPool Starvation: CPU low + threadpool-queue-length climbing.
//    Cmds: dotnet-counters monitor; dotnet-dump -> clrstack -all
//    Fix: Replace .Result/.Wait() with async/await + CancellationToken.
// 2. Gen2/LOH Leak: gc-heap-size climbs monotonically with RSS.
//    Cmds: dotnet-gcdump collect; dotnet-dump -> dumpheap -stat / gcroot
//    Fix: Unsubscribe static events, use ArrayPool<byte>, fix captive DI.
// 3. Native Leak: RSS climbs near limit while gc-heap-size stays flat.
//    Cmds: dotnet-counters monitor; inspect native libs / pmap /proc/<PID>/smaps
//    Fix: Dispose native wrappers (using), bound unmanaged caches.`,
        variationTwists: [
          { title: { bn: "Twist 1: Simulate Starvation Locally", en: "Twist 1: Simulate Starvation Locally" }, prompt: { bn: "একটি লোকাল Minimal API-তে `Task.Delay(500).Wait()` দিয়ে ৫০টি কনকারেন্ট রিকোয়েস্ট পাঠাও এবং `dotnet-counters`-এ কিউ বাড়তে দেখো।", en: "Hit a local Minimal API containing `Task.Delay(500).Wait()` with 50 concurrent requests and observe `threadpool-queue-length` spike live." } },
          { title: { bn: "Twist 2: Fix With Zero Code Bloat", en: "Twist 2: Fix & Verify" }, prompt: { bn: "`await Task.Delay(500)` করে আবার লোড টেস্ট চালাও ও P99 পার্থক্য নোট করো।", en: "Switch to `await Task.Delay(500)`, rerun the load test, and record the P99 latency drop." } },
        ],
      },
      nextBridge: {
        text: {
          bn: "অভিনন্দন! তুমি L0–L1 থেকে **L8–L9+ প্রিন্সিপাল .NET ইঞ্জিনিয়ারিং** পর্যন্ত পুরো ৪০টি লেসন সম্পন্ন করেছো। এবার **Triage Exercises** ও **Boring Micro-Builds** দিয়ে হাতে-কলমে রিইনফোর্স করো!",
          en: "Congratulations! You've reached **L8–L9+ Principal .NET Engineering** across all 40 lessons. Now sharpen your instincts with **Triage Exercises** and **Boring Micro-Builds**!",
        },
        nextSlug: "dotnet-pro-gc-generations",
        nextTitle: { bn: "GC জেনারেশন রিভিশন", en: "Review GC Generations" },
      },
    },
  },
];
