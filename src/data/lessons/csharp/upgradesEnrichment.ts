import type { BiText, LessonData, ReadingRef } from "@/types/content";

interface LessonEnrichment {
  tierOverride?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  interviewProbe: {
    title: BiText;
    body: BiText;
    lang?: "csharp";
    code?: string;
  };
  variationTwists: { title: BiText; prompt: BiText }[];
  extraRefs?: ReadingRef[];
  extraCheck?: BiText;
}

const REF_CS13: ReadingRef = {
  title: "What's new in C# 13",
  author: "Microsoft Learn",
  section: { bn: "C# 13 (`params` collections, `Lock`, `allows ref struct`, `\\e`)", en: "C# 13 (`params` collections, `Lock`, `allows ref struct`, `\\e`)" },
  isFree: true,
  url: "https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-13",
};

const REF_CS14: ReadingRef = {
  title: "What's new in C# 14",
  author: "Microsoft Learn",
  section: { bn: "C# 14 (`extension` members, `field`, `?.=`, `Span<T>` conversions)", en: "C# 14 (`extension` members, `field`, `?.=`, `Span<T>` conversions)" },
  isFree: true,
  url: "https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-14",
};

const REF_NET10: ReadingRef = {
  title: "What's new in .NET 10 Overview",
  author: "Microsoft Learn",
  section: { bn: ".NET 10 LTS runtime, file-based apps (`dotnet run app.cs`), SDK", en: ".NET 10 LTS runtime, file-based apps & SDK" },
  isFree: true,
  url: "https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-10/overview",
};

const REF_ASPNET10: ReadingRef = {
  title: "What's new in ASP.NET Core in .NET 10",
  author: "Microsoft Learn",
  section: { bn: "Minimal API validation, OpenAPI, `IExceptionHandler` ও `WebSocketStream`", en: "Minimal API validation, OpenAPI, `IExceptionHandler` & diagnostics" },
  isFree: true,
  url: "https://learn.microsoft.com/en-us/aspnet/core/release-notes/aspnetcore-10.0",
};

const REF_HYBRID: ReadingRef = {
  title: "HybridCache in ASP.NET Core",
  author: "Microsoft Learn",
  section: { bn: "L1/L2 caching ও built-in cache stampede protection", en: "L1/L2 caching & built-in cache stampede protection" },
  isFree: true,
  url: "https://learn.microsoft.com/en-us/aspnet/core/performance/caching/hybrid",
};

const REF_HYBRID_MILAN: ReadingRef = {
  title: "HybridCache in ASP.NET Core",
  author: "Milan Jovanović",
  section: { bn: "Cache stampede protection ও multi-node Redis backplane trade-offs", en: "Stampede protection & multi-node Redis invalidation" },
  isFree: true,
  url: "https://www.milanjovanovic.tech/blog/hybrid-cache-in-aspnetcore",
};

const REF_RESULT_MILAN: ReadingRef = {
  title: "Functional Error Handling in .NET With the Result Pattern",
  author: "Milan Jovanović",
  section: { bn: "Exception-free business errors ও RFC ProblemDetails mapping", en: "Exception-free control flow & RFC ProblemDetails mapping" },
  isFree: true,
  url: "https://www.milanjovanovic.tech/blog/functional-error-handling-in-dotnet-with-the-result-pattern",
};

const REF_EF9: ReadingRef = {
  title: "What's new in EF Core 9.0",
  author: "Microsoft Learn",
  section: { bn: "Vector preview, complex `GroupBy`, safer `FromSql`", en: "Vector preview, complex `GroupBy`, safer `FromSql`" },
  isFree: true,
  url: "https://learn.microsoft.com/en-us/ef/core/what-is-new/ef-core-9.0/whatsnew",
};

const REF_EF10: ReadingRef = {
  title: "What's new in EF Core 10.0",
  author: "Microsoft Learn",
  section: { bn: "`LeftJoin`/`RightJoin`, native `json`, `SqlVector<float>`, `ExecuteUpdateAsync`", en: "`LeftJoin`/`RightJoin`, native `json`, `SqlVector<float>`, bulk updates" },
  isFree: true,
  url: "https://learn.microsoft.com/en-us/ef/core/what-is-new/ef-core-10.0/whatsnew",
};

const REF_TOUB_9: ReadingRef = {
  title: "Performance Improvements in .NET 9",
  author: "Stephen Toub (.NET Blog)",
  section: { bn: "Unescaped box stack-alloc, DATAS Server GC default, LINQ `CountBy`/`AggregateBy`", en: "Unescaped box stack-alloc, DATAS GC default, LINQ opts" },
  isFree: true,
  url: "https://devblogs.microsoft.com/dotnet/performance-improvements-in-net-9/",
};

const REF_TOUB_10: ReadingRef = {
  title: "Performance Improvements in .NET 10",
  author: "Stephen Toub (.NET Blog)",
  section: { bn: "JIT escape analysis, small array stack-alloc, devirtualization, AVX10.2", en: "JIT escape analysis, stack arrays, devirtualization, AVX10.2" },
  isFree: true,
  url: "https://devblogs.microsoft.com/dotnet/performance-improvements-in-net-10/",
};

const REF_THREADPOOL_DIAG: ReadingRef = {
  title: "Debug ThreadPool Starvation",
  author: "Microsoft Learn",
  section: { bn: "`dotnet-counters`, `dotnet-dump`, `dotnet-trace` দিয়ে starvation ট্রায়াজ", en: "Triaging starvation with `dotnet-counters`, `dotnet-dump` & `dotnet-trace`" },
  isFree: true,
  url: "https://learn.microsoft.com/en-us/dotnet/core/diagnostics/debug-threadpool-starvation",
};

const REF_DI_DOCS: ReadingRef = {
  title: "Dependency injection in ASP.NET Core",
  author: "Microsoft Learn",
  section: { bn: "Service lifetimes, captive dependencies ও Keyed Services", en: "Lifetimes, captive dependencies & Keyed Services" },
  isFree: true,
  url: "https://learn.microsoft.com/en-us/aspnet/core/fundamentals/dependency-injection",
};

const REF_BOOK_DDD: ReadingRef = {
  title: "Domain-Driven Design: Tackling Complexity in the Heart of Software",
  author: "Eric Evans (Local EBooks Vault)",
  section: { bn: "Bounded Context, Aggregate & Ubiquitous Language (359 pp)", en: "Bounded Context, Aggregates & Ubiquitous Language (359 pp)" },
  isFree: false,
};

const REF_BOOK_DB_INT: ReadingRef = {
  title: "Database Internals",
  author: "Alex Petrov (Local EBooks Vault)",
  section: { bn: "B-Tree, slotted pages ও covering index mechanics (590 pp)", en: "B-Tree, slotted pages & covering index mechanics (590 pp)" },
  isFree: false,
};

const REF_BOOK_CRYPTO: ReadingRef = {
  title: "Cryptography and Network Security, 4e",
  author: "William Stallings (Local EBooks Vault)",
  section: { bn: "Symmetric/asymmetric keys, signing ও token integrity (983 pp)", en: "Keys, signing & token integrity (983 pp)" },
  isFree: false,
};

const REF_BOOK_TESTING: ReadingRef = {
  title: "Control Flow Testing & White/Black Box Testing",
  author: "Local EBooks Vault",
  section: { bn: "Branch coverage, boundary-value ও test case design", en: "Branch coverage, boundary-value & test case design" },
  isFree: false,
};

const REF_MILAN_MODULAR: ReadingRef = {
  title: "Modular Monolith Architecture",
  author: "Milan Jovanović",
  section: { bn: "Schema isolation, public contracts ও async integration events", en: "Schema isolation, public contracts & integration events" },
  isFree: true,
  url: "https://www.milanjovanovic.tech/blog/modular-monolith-architecture",
};

const REF_MILAN_VSA: ReadingRef = {
  title: "Vertical Slice Architecture",
  author: "Milan Jovanović",
  section: { bn: "Feature-oriented cohesion বনাম horizontal layers", en: "Feature-oriented cohesion vs horizontal layers" },
  isFree: true,
  url: "https://www.milanjovanovic.tech/blog/vertical-slice-architecture",
};

const CSHARP_ENRICHMENTS: Record<string, LessonEnrichment> = {
  // ===== TIER 0 (L0–L1) =====
  "csharp-setup-hello-world": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: `.NET 10` File-Based Apps বনাম `.csproj` ও Docker Layer Cache", en: "Mid / Senior Probe: `.NET 10` File-Based Apps vs `.csproj` & Docker Layers" },
      body: {
        bn: "**Mid:** `dotnet restore` ও `dotnet build` আলাদা কেন চালায়? Docker-এ আগে `.csproj` কপি করে `restore` না চালালে প্রতি কোড চেঞ্জে NuGet প্যাকেজ আবার ডাউনলোড হয়। **Senior (.NET 10):** ছোট CLI স্ক্রিপ্টের জন্য এখন `.csproj` ছাড়াই `dotnet run app.cs` (`#:package`, `#:sdk`) ব্যবহার করা যায় এবং `dotnet publish app.cs` ডিফল্টে Native AOT তৈরি করে। **Staff+:** CI-তে SDK রোল-ফরওয়ার্ড (`global.json`) না রাখলে এক মেশিনে পাস করে অন্য সার্ভারে বিল্ড ভাঙে কেন?",
        en: "**Mid:** Why split `dotnet restore` from `dotnet build` in Docker? Copying `.csproj` first caches NuGet layers across code edits. **Senior (.NET 10):** Standalone tools run via `dotnet run app.cs` with `#:package`/`#:sdk` directives and Native AOT publishing. **Staff+:** Why does pinning the SDK via `global.json` prevent drift across CI and developer machines?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Zero-csproj Script", en: "Twist 1: Single-File Script" }, prompt: { bn: "কোনো `.csproj` ছাড়া একটি `hello.cs` বানিয়ে `dotnet run hello.cs` দিয়ে চালাও (.NET 10 SDK থাকলে)।", en: "Create a standalone `hello.cs` without a `.csproj` and execute it with `dotnet run hello.cs` (.NET 10)." } },
      { title: { bn: "Twist 2: CLI Arg Validation", en: "Twist 2: Non-Zero Exit Code" }, prompt: { bn: "নাম আর্গুমেন্ট না দিলে স্পষ্ট এরর প্রিন্ট করে `Environment.ExitCode = 1` রিটার্ন করো।", en: "When no CLI name argument is passed, print a clear error and return exit code `1`." } },
    ],
    extraRefs: [REF_NET10],
  },
  "csharp-variables-data-types": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: `decimal` বনাম `double` আর্থিক বাগ ও `int` Overflow", en: "Mid / Senior Probe: `decimal` vs `double` Money Bugs & Silent Overflow" },
      body: {
        bn: "**Mid:** `0.1 + 0.2 == 0.3` `double`-এ `false` কেন, অথচ `decimal`-এ `true`? **Senior:** ডিফল্টে C#-এ `int.MaxValue + 1` কোনো এরর ছাড়াই নেগেটিভ হয়ে যায় (`unchecked`) — পেমেন্ট লেজারে `checked` ব্লক বা `decimal` না দিলে কী ঘটবে? **Staff+:** `decimal` (১৬ বাইট) `double` (৮ বাইট)-এর চেয়ে ধীর হওয়া সত্ত্বেও ফিনটেক সিস্টেমে বাধ্যতামূলক কেন?",
        en: "**Mid:** Why is `0.1 + 0.2 == 0.3` `false` for `double` but `true` for `decimal`? **Senior:** C# integer arithmetic silently wraps in `unchecked` mode—how does `checked` catch ledger overflows? **Staff+:** Why do financial systems accept `decimal`'s 16-byte cost over IEEE-754 binary floats?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Overflow Trap", en: "Twist 1: Catch Overflow" }, prompt: { bn: "`int.MaxValue + 1` আগে `unchecked` ও পরে `checked` ব্লকে চালিয়ে পার্থক্য দেখো।", en: "Run `int.MaxValue + 1` in both `unchecked` and `checked` contexts and observe the output." } },
      { title: { bn: "Twist 2: Safe Currency Parse", en: "Twist 2: Invariant Culture Parse" }, prompt: { bn: "`CultureInfo.InvariantCulture` ব্যবহার করে `\"1,250.50\"` ইনপুট নিরাপদে `decimal`-এ পার্স করো।", en: "Parse `\"1,250.50\"` safely using `decimal.TryParse` with `CultureInfo.InvariantCulture`." } },
    ],
    extraRefs: [REF_CS13],
  },
  "csharp-operators-strings-control": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: String Immutability, `\\e` Escape ও Culture-Sensitive Compare", en: "Mid / Senior Probe: String Immutability, `\\e` Escape & Culture Comparison" },
      body: {
        bn: "**Mid:** লুপে ১০,০০০ বার `s += item` করলে `O(N²)` মেমোরি খরচ কেন হয় (`StringBuilder` বনাম `string.Create`)? **Senior:** তুরস্কের লোকালে `\"i\".ToUpper()` করলে `\"I\"` না হয়ে `\"İ\"` হয়! Auth/Key তুলনায় `StringComparison.OrdinalIgnoreCase` বাধ্যতামূলক কেন? **Staff+:** C# 13-এর নতুন `\\e` escape sequence ANSI CLI কালার লগিং সহজ করে কীভাবে?",
        en: "**Mid:** Why is repeated `s += item` in a loop `O(N²)` in allocations? **Senior:** Explain the Turkish-I bug and why security comparisons must use `StringComparison.Ordinal` / `OrdinalIgnoreCase`. **Staff+:** How does C# 13's `\\e` escape simplify terminal control codes?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Allocation Benchmark", en: "Twist 1: Compare `+=` vs `StringBuilder`" }, prompt: { bn: "৫০,০০০ স্ট্রিং যুক্ত করতে `+=` বনাম `StringBuilder`-এর সময় `Stopwatch` দিয়ে মাপো।", en: "Time joining 50,000 strings with `+=` vs `StringBuilder` using `Stopwatch`." } },
      { title: { bn: "Twist 2: Ordinal Guard", en: "Twist 2: Culture-Safe Auth Check" }, prompt: { bn: "`ToLower()` বাদ দিয়ে `string.Equals(a, b, StringComparison.OrdinalIgnoreCase)` দিয়ে হ্যান্ডেল করো।", en: "Refactor a `.ToLower() ==` check to `string.Equals(..., StringComparison.OrdinalIgnoreCase)`." } },
    ],
    extraRefs: [REF_CS13],
  },
  "csharp-loops-arrays": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: Bounds Check Elimination ও Row-Major Cache Locality", en: "Mid / Senior Probe: JIT Bounds-Check Elimination & Cache Locality" },
      body: {
        bn: "**Mid:** `for (int i = 0; i < arr.Length; i++)` লিখলে RyuJIT অ্যারে bounds check সরিয়ে দেয় কীভাবে? **Senior:** ২ডি অ্যারে (`int[,]`) বনাম jagged array (`int[][]`) — হট লুপে কোনটি দ্রুত এবং কেন? **Staff+:** .NET 10 JIT কীভাবে ছোট fixed-size value-type অ্যারে হিপের বদলে স্ট্যাকে রাখে?",
        en: "**Mid:** When can RyuJIT eliminate array bounds checks inside a `for` loop? **Senior:** Compare multidimensional (`int[,]`) vs jagged (`int[][]`) layout & cache locality. **Staff+:** How does .NET 10 JIT stack-allocate small non-escaping value-type arrays?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Reverse Traversal", en: "Twist 1: Zero-Copy Slice" }, prompt: { bn: "`arr[^3..]` দিয়ে শেষ ৩টি এলিমেন্ট রিভার্স প্রিন্ট করো — কোনো লুপ বা নতুন `for` কপি ছাড়াই `AsSpan()`-এ চেষ্টা করো।", en: "Slice the last 3 items via `^3..` and inspect them without allocating a new array using `AsSpan()`." } },
      { title: { bn: "Twist 2: Off-by-One Trap", en: "Twist 2: Guard Empty Input" }, prompt: { bn: "খালি অ্যারে (`[]`) দিলে যেন `IndexOutOfRangeException` না ছুঁড়ে স্পষ্ট ফলাফল দেয়।", en: "Make your loop handle an empty array `[]` cleanly without throwing." } },
    ],
    extraRefs: [REF_TOUB_10],
  },
  "csharp-methods-parameters": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: `in`/`ref`/`out`, Defensive Copies ও `params ReadOnlySpan<T>`", en: "Mid / Senior Probe: `in`/`ref`/`out`, Defensive Struct Copies & `params ReadOnlySpan<T>`" },
      body: {
        bn: "**Mid:** `ref` আর `out`-এর চুক্তির পার্থক্য কী? **Senior:** `readonly` ছাড়া একটি বড় `struct` কে `in` প্যারামিটারে পাস করলে কম্পাইলার গোপনে **defensive copy** বানিয়ে পারফরম্যান্স নষ্ট করে কেন? **Staff+:** C# 13 `params ReadOnlySpan<T>` দিলে কল-সাইটে হিপ অ্যালোকেশন কীভাবে ০ বাইট হয়?",
        en: "**Mid:** Contrast `ref` vs `out` contracts. **Senior:** Why does passing a non-`readonly` struct by `in` silently trigger **defensive copies**? **Staff+:** How does C# 13 `params ReadOnlySpan<T>` eliminate hidden array allocations?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Upgrade `params`", en: "Twist 1: `params ReadOnlySpan<T>`" }, prompt: { bn: "`params int[]` মেথডটিকে `params ReadOnlySpan<int>`-এ আপগ্রেড করো।", en: "Convert a `params int[]` helper into `params ReadOnlySpan<int>` without changing callers." } },
      { title: { bn: "Twist 2: TryParse Pattern", en: "Twist 2: `out` Try-Method" }, prompt: { bn: "এক্সেপশন না ছুড়ে `bool TryDivide(decimal a, decimal b, out decimal result)` বানাও।", en: "Write `bool TryDivide(decimal a, decimal b, out decimal result)` with zero exceptions." } },
    ],
    extraRefs: [REF_CS13],
  },

  // ===== TIER 1 (L2) =====
  "csharp-classes-constructors-properties": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: C# 14 `field` Keyword ও `required` + `init` Invariants", en: "Mid / Senior Probe: C# 14 `field` Keyword & `required`/`init` Invariants" },
      body: {
        bn: "**Mid:** `init` প্রপার্টি ও `private set`-এর ব্যবহারগত পার্থক্য কী? **Senior:** C# 14-এ ম্যানুয়াল `_name` ফিল্ড ছাড়াই `field` কিওয়ার্ড দিয়ে ভ্যালিডেশন লেখার সুবিধা ও EF Core/reflection কনভেনশন ট্র্যাপ কী? **Staff+:** কনস্ট্রাক্টর থেকে `virtual` মেথড কল করলে সাবক্লাসের আন-ইনিশিয়ালাইজড ফিল্ড নাল থাকে কেন?",
        en: "**Mid:** Contrast `init` vs `private set`. **Senior:** Benefits and reflection/EF Core caveats of C# 14's `field` keyword. **Staff+:** Why is calling a `virtual` method inside a constructor a subtle initialization bug?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Convert to `field`", en: "Twist 1: Use C# 14 `field`" }, prompt: { bn: "একটি প্রাইভেট ব্যাকিং ফিল্ড মুছে C# 14-এর `field` কিওয়ার্ডে রিফ্যাক্টর করো।", en: "Remove a manual backing field and refactor property validation to C# 14's `field` keyword." } },
      { title: { bn: "Twist 2: Invariant Guard", en: "Twist 2: Block Negative State" }, prompt: { bn: "`required` + `init` দিয়ে অবজেক্ট তৈরি করার পর ঋণাত্মক ব্যালেন্স সেট হওয়া অসম্ভব করো।", en: "Make it impossible to construct or mutate an invalid negative balance." } },
    ],
    extraRefs: [REF_CS14],
  },
  "csharp-inheritance-polymorphism": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: `sealed` Devirtualization (RyuJIT) ও Method Hiding (`new`) Trap", en: "Mid / Senior Probe: `sealed` Devirtualization & Method Hiding (`new`) Trap" },
      body: {
        bn: "**Mid:** `override` বনাম `new` (method hiding)-এ বেস ক্লাস রেফারেন্সে ভিন্ন আউটপুট আসে কেন? **Senior:** RyuJIT ও Dynamic PGO-এর যুগে ক্লাস `sealed` করলে কী পারফরম্যান্স লাভ হয়? **Staff+:** Fragile Base Class Problem ঠেকাতে composition over inheritance কখন জরুরি?",
        en: "**Mid:** Why do `override` and `new` diverge when invoked through a base-type reference? **Senior:** How does marking concrete classes `sealed` unlock RyuJIT devirtualization and faster `is`/`as` checks? **Staff+:** When does composition prevent fragile base class failures?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Break & Fix `new`", en: "Twist 1: Spot Method Hiding" }, prompt: { bn: "ইচ্ছাকৃতভাবে `override`-এর বদলে `new` লিখে বেস রেফারেন্সে আউটপুট ভাঙো, তারপর ঠিক করো।", en: "Swap `override` for `new`, reproduce the surprise via a base reference, then fix it." } },
      { title: { bn: "Twist 2: Composition Refactor", en: "Twist 2: Composition Swap" }, prompt: { bn: "৩-লেভেল ইনহেরিটেন্স চেন ভেঙে `interface` + composition-এ রিফ্যাক্টর করো।", en: "Flatten a 3-level inheritance hierarchy into composition over a small interface." } },
    ],
    extraRefs: [REF_TOUB_10],
  },
  "csharp-abstraction-interfaces-enums-structs": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: Mutable Struct Trap ও Interface Boxing", en: "Mid / Senior Probe: Mutable Struct Trap & Hidden Interface Boxing" },
      body: {
        bn: "**Mid:** `enum` ভ্যালু কাস্ট `(OrderStatus)999` কি রানটাইমে এরর দেয়? (না! `Enum.IsDefined` চেক লাগে!) **Senior:** `List<MyStruct>`-এর ভেতর `list[0].Mutate()` করলে কম্পাইল এরর হয় কেন? এবং একটি `struct`-কে `interface` প্যারামিটারে পাস করলে **boxing** কীভাবে এড়াবে (`where T : IMyInterface`)? **Staff+:** Default Interface Method-এর ভার্সনিং ট্র্যাপ কী?",
        en: "**Mid:** Does casting `(MyEnum)999` throw? (No—validate untrusted ints with `Enum.IsDefined`!) **Senior:** Why are mutable structs dangerous inside collections, and how do generic constraints avoid boxing a struct through an interface? **Staff+:** Explain versioning risks with default interface implementations.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Catch Boxing", en: "Twist 1: Eliminate Interface Boxing" }, prompt: { bn: "`void Print(IFormattable x)` কে `void Print<T>(T x) where T : struct, IFormattable`-এ বদলাও।", en: "Convert an interface-taking helper to a constrained generic method to eliminate struct boxing." } },
      { title: { bn: "Twist 2: Invalid Enum Guard", en: "Twist 2: Validate Enum Input" }, prompt: { bn: "JSON থেকে আসা `999` স্ট্যাটাস `Enum.IsDefined` দিয়ে আটকে স্পষ্ট এরর দাও।", en: "Reject undefined integer enum values via `Enum.IsDefined`." } },
    ],
    extraRefs: [REF_TOUB_9],
  },
  "csharp-exceptions-debugging": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: `throw;` vs `throw ex;`, `async void` ও Result Pattern", en: "Mid / Senior Probe: `throw;` vs `throw ex;` & Result Pattern vs Exceptions" },
      body: {
        bn: "**Mid:** `throw ex;` আসল স্ট্যাক ট্রেস মুছে ফেলে কেন? **Senior:** ইউজার নট-ফাউন্ড বা ভ্যালিডেশন এররের মতো প্রত্যাশিত ক্ষেত্রে Exception ছুড়লে প্রোডাকশনে CPU/লগিং নয়েজ বাড়ে কীভাবে? (Result Pattern!) **Staff+:** `catch (Exception ex) when (...)` exception filter-এর স্ট্যাক-অক্ষত থাকার সুবিধা কী?",
        en: "**Mid:** Why must you write `throw;` instead of `throw ex;`? **Senior:** Why do expected domain failures perform and read better with the Result pattern? **Staff+:** How do exception filters (`when`) preserve the live call stack for debugging dumps?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Stack Trace Proof", en: "Twist 1: Compare `throw;` vs `throw ex;`" }, prompt: { bn: "একটি ২-লেভেল কল চেনে `throw ex;` ও `throw;` চালিয়ে স্ট্যাক ট্রেস তুলনা করো।", en: "Throw through a 2-method chain using `throw ex;` vs `throw;` and diff the stack traces." } },
      { title: { bn: "Twist 2: Result Refactor", en: "Twist 2: Remove Control-Flow Throw" }, prompt: { bn: "একটি `NotFoundException` মেথডকে `(bool Ok, T? Value, string? Error)` বা `Result<T>` রিটার্নে বদলাও।", en: "Replace a control-flow exception with an explicit `Result<T>` return value." } },
    ],
    extraRefs: [REF_RESULT_MILAN],
  },
  "csharp-collections-namespaces": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: `Dictionary` Concurrent Corruption ও `FrozenDictionary`", en: "Mid / Senior Probe: `Dictionary` Thread-Safety Bugs & `FrozenDictionary`" },
      body: {
        bn: "**Mid:** `foreach` লুপের ভেতর `list.Remove(item)` করলে কী হয়? **Senior:** মাল্টি-থ্রেডে সাধারণ `Dictionary<K,V>` একসাথে write করলে অসীম লুপ (100% CPU!) বা করাপশন হতে পারে কেন? রিড-হেভি কনফিগ টেবিলে `FrozenDictionary` বনাম `ConcurrentDictionary` কখন নেবে? **Staff+:** কাস্টম কি টাইপে `GetHashCode()` ও `Equals()` না মিলালে লুকআপ নিঃশব্দে `false` দেয় কীভাবে?",
        en: "**Mid:** Why does mutating a `List<T>` inside `foreach` throw? **Senior:** Why can concurrent writes to `Dictionary<K,V>` cause corruption or infinite loops, and when does `FrozenDictionary` beat `ConcurrentDictionary`? **Staff+:** Explain the `Equals`/`GetHashCode` contract and mutable-key corruption.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Break Hash Key", en: "Twist 1: Mutable Key Bug" }, prompt: { bn: "মিউটেবল `Id` ফিল্ডসহ ক্লাস `Dictionary`-র কী হিসেবে রেখে `Id` বদলে লুকআপ ব্যর্থ করাও, তারপর `readonly record struct`-এ ঠিক করো।", en: "Reproduce a lost lookup by mutating a dictionary key property, then fix it with an immutable `record`." } },
      { title: { bn: "Twist 2: Freeze Config", en: "Twist 2: `FrozenDictionary`" }, prompt: { bn: "স্টার্টআপে লোড হওয়া স্ট্যাটিক ম্যাপকে `.ToFrozenDictionary()`-তে রূপান্তর করো।", en: "Convert a read-only startup lookup table to `.ToFrozenDictionary()`." } },
    ],
    extraRefs: [REF_TOUB_9],
  },

  // ===== TIER 2 (L3) =====
  "csharp-generics-variance": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: Array Covariance Bug ও C# 13 `allows ref struct`", en: "Mid / Senior Probe: Array Covariance Bug & C# 13 `allows ref struct`" },
      body: {
        bn: "**Mid:** `IEnumerable<string>` → `IEnumerable<object>` বৈধ, কিন্তু `List<string>` → `List<object>` অবৈধ কেন? **Senior:** C#-এ `string[]` → `object[]` অ্যারে কোভ্যারিয়েন্স রানটাইমে `ArrayTypeMismatchException` ছোড়ে কেন (এবং জেনেরিক `in`/`out` এটিকে কম্পাইল-টাইমে আটকায় কীভাবে)? **Staff+:** C# 13 `where T : allows ref struct` লাইব্রেরি ডিজাইনে কীভাবে জিরো-অ্যালোকেশন অ্যাবস্ট্রাকশন খুলে দেয়?",
        en: "**Mid:** Why is `IEnumerable<out T>` covariant while `List<T>` is invariant? **Senior:** Explain C#'s legacy array covariance flaw (`ArrayTypeMismatchException`). **Staff+:** How does C# 13's `allows ref struct` generalize span-based APIs?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Trigger Runtime Error", en: "Twist 1: Array Covariance Trap" }, prompt: { bn: "`object[] arr = new string[2]; arr[0] = 42;` চালিয়ে রানটাইম এরর দেখো, তারপর `IReadOnlyList<T>`-এ নিরাপদ করো।", en: "Trigger `ArrayTypeMismatchException` with covariant arrays, then make the API safe with `IReadOnlyList<T>`." } },
      { title: { bn: "Twist 2: Generic `allows ref struct`", en: "Twist 2: Span Generic Helper" }, prompt: { bn: "`where T : allows ref struct` ব্যবহার করে একটি জেনেরিক helper লেখো যা `ReadOnlySpan<char>` গ্রহণ করে।", en: "Write a generic helper with `where T : allows ref struct` that accepts `ReadOnlySpan<char>`." } },
    ],
    extraRefs: [REF_CS13],
  },
  "csharp-nullable-types": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: NRT হলো Compile-Time Hint (Runtime Check নয়!) ও C# 14 `?.=`", en: "Mid / Senior Probe: NRT Is Erase-at-Runtime & C# 14 `?.=`" },
      body: {
        bn: "**Mid:** `Nullable<int>` (`int?`) আর `string?`-এর মেমোরি রিপ্রেজেন্টেশনে পার্থক্য কী? **Senior:** `string Name` (non-nullable) থাকা সত্ত্বেও `JsonSerializer.Deserialize` রানটাইমে `null` ঢুকিয়ে দিতে পারে কেন? (`ArgumentNullException.ThrowIfNull`!) **Staff+:** C# 14-এর `obj?.Prop = Compute()` কীভাবে সাইড-ইফেক্ট শর্ট-সার্কিট করে?",
        en: "**Mid:** Contrast `int?` (`Nullable<int>`) vs `string?` (NRT annotation). **Senior:** Why can JSON deserialization still stuff `null` into a non-nullable `string` property? **Staff+:** Explain how C# 14's `?.=` short-circuits RHS evaluation.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Defeat NRT", en: "Twist 1: JSON Null Bypass" }, prompt: { bn: "`{\"name\": null}` ডিজিয়ালাইজ করে দেখো non-nullable `string Name`-এ `null` ঢুকে যায় — তারপর `required` + `ThrowIfNull` দিয়ে আটকাও।", en: "Deserialize `{\"name\": null}` into a non-nullable property, watch it slip through, then guard it." } },
      { title: { bn: "Twist 2: Short-Circuit `?.=`", en: "Twist 2: C# 14 `?.=`" }, prompt: { bn: "`if (cfg != null) cfg.Timeout = Calc();` কে C# 14-এর `cfg?.Timeout = Calc();`-এ রূপান্তর করো।", en: "Refactor a null-guarded assignment into C# 14's `?.=` syntax and verify RHS doesn't run on null." } },
    ],
    extraRefs: [REF_CS14],
  },
  "csharp-delegates-events-lambdas": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: Closure Allocation, Captive Event Leak ও `static` Lambda", en: "Mid / Senior Probe: Closure Allocations, Event Leaks & `static` Lambdas" },
      body: {
        bn: "**Mid:** `Action` vs `Func` vs `Predicate` — কখন কোনটি? **Senior:** হট লুপে সাধারণ ল্যাম্বডা লোকাল ভ্যারিয়েবল ক্যাপচার করলে কম্পাইলার গোপনে **Display Class** হিপে অ্যালোকেট করে — `static` ল্যাম্বডা এটি কীভাবে ঠেকায়? **Staff+:** দীর্ঘায়ু `static event`-এ সাবস্ক্রাইব করে `-=` না করলে Gen2 মেমোরি লিক হয় কীভাবে?",
        en: "**Mid:** When do you pick `Action` vs `Func` vs `Predicate`? **Senior:** How does capturing a local allocate a hidden Display Class, and how do `static` lambdas guarantee zero capture? **Staff+:** Why do unsubscribed events pin entire object graphs in Gen2?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Loop Capture Bug", en: "Twist 1: Classic Closure Trap" }, prompt: { bn: "একটি `for` লুপে `List<Action>` বানিয়ে পুরোনো closure capture আচরণ ও `static` ল্যাম্বডার নিরাপদ পার্থক্য দেখাও।", en: "Demonstrate closure capture inside a loop and enforce capture-freedom with a `static` lambda." } },
      { title: { bn: "Twist 2: Fix Event Leak", en: "Twist 2: `IDisposable` Unsubscribe" }, prompt: { bn: "একটি event subscriber-এ `IDisposable` বসিয়ে `-=` নিশ্চিত করো।", en: "Implement `IDisposable` on a subscriber to detach from a long-lived event cleanly." } },
    ],
    extraRefs: [REF_CS14],
  },
  "csharp-iterators-extensions": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: Deferred Validation Trap ও C# 14 Extension Members", en: "Mid / Senior Probe: Deferred Arg-Validation Trap & C# 14 `extension` Blocks" },
      body: {
        bn: "**Mid:** `yield return` মেথড কল করলেই প্রথম লাইনটি চলে না কেন? **Senior:** `if (src == null) throw` সরাসরি `yield` মেথডে রাখলে `MoveNext()` না ডাকা পর্যন্ত এরর হয় না — ফিক্স: wrapper মেথডে ভ্যালিডেশন + local iterator function! **Staff+:** C# 14-এর `extension(T)` ব্লক এখন প্রপার্টি, অপারেটর ও static member সাপোর্ট করে কীভাবে?",
        en: "**Mid:** Why doesn't calling a `yield return` method execute line 1 immediately? **Senior:** Why must argument validation live in a non-iterator wrapper around a local `yield` function? **Staff+:** How do C# 14 `extension` blocks go beyond static extension methods?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Fix Late Throw", en: "Twist 1: Eager Validation Wrapper" }, prompt: { bn: "একটি `yield return` ফাংশনে `null` দিয়ে দেখো দেরিতে ক্র্যাশ করছে — তারপর local iterator pattern দিয়ে সাথে সাথে থ্রো করাও।", en: "Split a `yield` method into an eager-validating wrapper plus a local iterator function." } },
      { title: { bn: "Twist 2: C# 14 Extension Property", en: "Twist 2: `extension` Property" }, prompt: { bn: "একটি হেল্পার `IsNullOrBlank()` মেথডকে C# 14 `extension(string? s)` প্রপার্টিতে বদলাও।", en: "Convert a `string` extension method into a C# 14 extension property." } },
    ],
    extraRefs: [REF_CS14],
  },
  "csharp-linq-mastery": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: Multiple Enumeration, .NET 9 `CountBy`/`AggregateBy` ও EF Core 10 `LeftJoin`", en: "Mid / Senior Probe: Multiple Enumeration, `CountBy`/`AggregateBy` & EF Core 10 `LeftJoin`" },
      body: {
        bn: "**Mid:** একই `IEnumerable<T>`-এর ওপর `Any()` এবং তারপর `Count()` চালালে কী বিপদ হয়? **Senior (.NET 9):** `GroupBy(...).ToDictionary(...)`-এর বদলে **`CountBy` / `AggregateBy` / `Index`** কীভাবে ইন্টারমিডিয়েট গ্রুপ অ্যালোকেশন বন্ধ করে? **Staff+ (.NET 10):** `EF Core 10`-এ `LeftJoin`/`RightJoin` জটিল `GroupJoin + SelectMany + DefaultIfEmpty` সরিয়ে দেয় কীভাবে?",
        en: "**Mid:** What breaks when you call `.Any()` and then `.ToList()` on a deferred query? **Senior (.NET 9):** How do `CountBy`, `AggregateBy`, and `Index` skip intermediate `GroupBy` allocations? **Staff+ (.NET 10):** How does EF Core 10's native `LeftJoin` simplify SQL translation?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Swap `GroupBy` → `CountBy`", en: "Twist 1: .NET 9 `CountBy`" }, prompt: { bn: "একটি `GroupBy(x => x.Tag).ToDictionary(...)` কুয়েরিকে `.NET 9`-এর `CountBy`-তে বদলাও।", en: "Replace a `GroupBy(...).ToDictionary(...)` aggregation with `.NET 9`'s `CountBy`." } },
      { title: { bn: "Twist 2: Eliminate Double Enum", en: "Twist 2: Single-Pass Materialize" }, prompt: { bn: "দুবার ডেটা পড়া একটি কুয়েরিকে এক-পাসে `AggregateBy` বা single `ToList()`-এ ঠিক করো।", en: "Fix a multiple-enumeration bug so the source sequence is traversed strictly once." } },
    ],
    extraRefs: [REF_TOUB_9, REF_EF10],
  },
  "csharp-modern-records-patterns": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: `record class` বনাম `record struct` ও Mutable Property in Record Trap", en: "Mid / Senior Probe: `record` vs `record struct` & Equality Mutation Trap" },
      body: {
        bn: "**Mid:** `record` কেন `class`-এর মতো reference equality না দিয়ে value-based equality দেয়? **Senior:** `record` ব্যবহার করেও যদি `List<string>` প্রপার্টি রাখো, তাহলে `==` কি লিস্টের ভেতরের আইটেম তুলনা করবে? (না — `List<T>` reference equality ব্যবহার করে!) **Staff+:** `with` এক্সপ্রেশন deep copy নাকি shallow copy করে?",
        en: "**Mid:** Why does a `record` compare by value instead of reference? **Senior:** Why do two identical `record`s containing `List<string>` still compare `false` with `==`? **Staff+:** Prove that `with` performs a **shallow** copy and show when mutable nested fields bleed across copies.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Shallow Copy Proof", en: "Twist 1: Shallow `with` Trap" }, prompt: { bn: "`var b = a with { Name = \"X\" };` করার পর `b.Tags.Add(\"y\")` চালাও — `a.Tags` বদলে যায় কেন দেখাও!", en: "Mutate a nested list after a `with` clone to prove shallow copying, then fix with `ImmutableArray<T>`." } },
      { title: { bn: "Twist 2: Exhaustive `switch`", en: "Twist 2: Exhaustive Pattern Match" }, prompt: { bn: "একটি `if/else` চেইনকে list pattern + relational pattern `switch` এক্সপ্রেশনে রিফ্যাক্টর করো।", en: "Convert nested `if/else` checks into a concise `switch` expression with list & relational patterns." } },
    ],
    extraRefs: [REF_CS14],
  },
  "csharp-files-streams-json": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: `File.ReadAllText` LOH OOM ও .NET 10 JSON Duplicate-Property Security", en: "Mid / Senior Probe: `ReadAllText` OOM & .NET 10 Strict JSON Security" },
      body: {
        bn: "**Mid:** ৫ GB লগ ফাইলে `File.ReadAllLines()` চালালে কী ঘটে? **Senior (.NET 10):** `System.Text.Json`-এ একই JSON-এ ডুপ্লিকেট কি (`{\"role\":\"user\",\"role\":\"admin\"}`) পার্স করলে **authentication bypass** হতে পারে — `.NET 10`-এর `AllowDuplicateProperties = false` ও `PipeReader` সাপোর্ট এটি কীভাবে সমাধান করে? **Staff+:** Native AOT-তে reflection-based JSON কাজ করে না কেন (`JsonSerializerContext` source gen)?",
        en: "**Mid:** Why does `File.ReadAllLines()` crash on a 5 GB file? **Senior (.NET 10):** How does disallowing duplicate JSON properties prevent parser-differential security bugs, and how does `PipeReader` reduce buffering? **Staff+:** Why is `JsonSerializerContext` source-gen mandatory for Native AOT?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Stream Line-by-Line", en: "Twist 1: Constant-RAM Reader" }, prompt: { bn: "`File.ReadAllLines` সরিয়ে `File.ReadLinesAsync` দিয়ে কন্সট্যান্ট মেমোরিতে এরর লাইন গুনো।", en: "Swap `ReadAllLines` for `File.ReadLinesAsync` to count errors in constant memory." } },
      { title: { bn: "Twist 2: Source-Gen JSON", en: "Twist 2: `JsonSerializerContext`" }, prompt: { bn: "একটি DTO-র জন্য `[JsonSerializable(typeof(Dto))]` কনটেক্সট যোগ করে reflection-free সিরিয়ালাইজেশন চালাও।", en: "Add a `[JsonSerializable]` context to eliminate runtime reflection." } },
    ],
    extraRefs: [REF_NET10, REF_TOUB_10],
  },
  "csharp-async-await": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: `async void` Crash, Unpassed `CancellationToken` ও `Task.WhenAll` Trap", en: "Mid / Senior Probe: `async void`, Missing `CancellationToken` & `Task.WhenAll`" },
      body: {
        bn: "**Mid:** `async Task` ও `async void`-এর মধ্যে সবচেয়ে মারাত্মক পার্থক্য কী? **Senior:** ক্লায়েন্ট HTTP রিকোয়েস্ট বাতিল করলেও তুমি `HttpContext.RequestAborted` (`CancellationToken`) নিচে না পাঠালে DB CPU কীভাবে জ্বলে? **Staff+:** `Task.WhenAll(t1, t2)`-এ দুটো টাস্কই ফেইল করলে `await`-এ কয়টি এক্সেপশন ধরা পড়ে (শুধু প্রথমটি!)? সবগুলো কীভাবে পড়বে (`whenAllTask.Exception`)?",
        en: "**Mid:** Why does `async void` crash the entire process on unhandled exceptions? **Senior:** How does dropping `CancellationToken` waste DB capacity after client disconnects? **Staff+:** When two tasks fail in `await Task.WhenAll`, why do you only catch the first—and how do you inspect all inner exceptions?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Catch ALL Failures", en: "Twist 1: Inspect `Task.WhenAll` Exceptions" }, prompt: { bn: "২টি ফেইলিং টাস্কে `await Task.WhenAll` চালিয়ে দুটো এররই প্রিন্ট করো (`t.Exception?.InnerExceptions`)।", en: "Run two failing tasks with `Task.WhenAll` and print every failure from `task.Exception.InnerExceptions`." } },
      { title: { bn: "Twist 2: Timeout With `CancelAfter`", en: "Twist 2: Linked Timeout Token" }, prompt: { bn: "`CancellationTokenSource.CreateLinkedTokenSource` দিয়ে ২-সেকেন্ড হার্ড টাইমআউট যোগ করো।", en: "Combine caller cancellation with a 2-second timeout using `CreateLinkedTokenSource`." } },
    ],
    extraRefs: [REF_THREADPOOL_DIAG],
  },

  // ===== TIER 3 (L4) =====
  "dotnet-aspnetcore-di": {
    interviewProbe: {
      title: { bn: "Mid / Senior / Staff+ Probe: Captive Dependency, Keyed Services & `IExceptionHandler`", en: "Mid / Senior / Staff+ Probe: Captive Dependency, Keyed Services & Middleware Order" },
      body: {
        bn: "**Mid:** `Transient`, `Scoped`, `Singleton`-এর মেমোরি লাইফটাইম কখন মিলালে ক্র্যাশ/ডাটা করাপশন হয়? (`Scoped DbContext` inside `Singleton` = **Captive Dependency**!) **Senior:** `builder.Host.UseDefaultServiceProvider` দিয়ে CI-তে `ValidateOnBuild` ও `ValidateScopes` চালু না করলে কী বিপদ? এবং `.NET 8/9+` Keyed Services দিয়ে `bkash`/`stripe` সুইচ করবে কীভাবে? **Staff+:** `.NET 10`-এ `IExceptionHandler` এরর হ্যান্ডল করলে ডায়াগনস্টিক লগ ডুপ্লিকেট হয় না কীভাবে?",
        en: "**Mid:** Explain Captive Dependency (`Scoped DbContext` injected into a `Singleton`). **Senior:** Why enable `ValidateOnBuild`/`ValidateScopes` in CI, and when do Keyed Services replace factory dictionaries? **Staff+:** How does `.NET 10` suppress redundant diagnostics when `IExceptionHandler` handles an exception?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Trigger Captive DI", en: "Twist 1: Reproduce & Fix Captive DI" }, prompt: { bn: "একটি `Singleton`-এ `Scoped` সার্ভিস ইনজেক্ট করে `ValidateScopes = true` এরর দেখো, তারপর `IServiceScopeFactory` দিয়ে ঠিক করো।", en: "Intentionally inject a `Scoped` service into a `Singleton` to trigger the startup error, then fix it with `IServiceScopeFactory`." } },
      { title: { bn: "Twist 2: Keyed Payment Strategy", en: "Twist 2: Keyed Services Swap" }, prompt: { bn: "একটি `IPayment` ইন্টারফেসের `bkash` ও `stripe` ইমপ্লিমেন্টেশন `AddKeyedScoped`-এ রেজিস্টার করো।", en: "Register two `IPayment` implementations with `AddKeyedScoped` and resolve via `[FromKeyedServices]`." } },
    ],
    extraRefs: [REF_DI_DOCS, REF_ASPNET10],
  },
  "dotnet-minimal-apis-openapi": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: Built-in OpenAPI, `MapStaticAssets` & .NET 10 Minimal API Validation", en: "Mid / Senior Probe: Built-in OpenAPI, `MapStaticAssets` & .NET 10 Validation" },
      body: {
        bn: "**Mid:** Minimal API বনাম MVC Controllers — লার্জ টিমে মেইনটেইনেবিলিটি কীভাবে ধরে রাখবে (`MapGroup` + endpoint filters)? **Senior (.NET 9/10):** Swashbuckle ছেড়ে বিল্ট-ইন `AddOpenApi()` এবং `UseStaticFiles()` ছেড়ে `MapStaticAssets()` ব্যবহারের সুবিধা কী? **Staff+:** Native AOT-তে Minimal API JSON/routing কাজ করার জন্য `CreateSlimBuilder` ও source-gen লাগে কেন?",
        en: "**Mid:** How do you keep large Minimal API codebases clean (`MapGroup` + filters)? **Senior (.NET 9/10):** Why switch to built-in `AddOpenApi()` and `MapStaticAssets()` (compression + fingerprinting)? **Staff+:** Why does Native AOT pair with `WebApplication.CreateSlimBuilder`?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: TypedResults Contract", en: "Twist 1: `TypedResults` Union" }, prompt: { bn: "`IResult` রিটার্ন বদলে `Results<Ok<Dto>, NotFound, BadRequest>` দিয়ে OpenAPI স্কিমা অটো-ডকুমেন্ট করো।", en: "Swap `IResult` for `Results<Ok<Dto>, NotFound, BadRequest>` so OpenAPI emits accurate status codes." } },
      { title: { bn: "Twist 2: Validation Endpoint Filter", en: "Twist 2: Endpoint Filter" }, prompt: { bn: "একটি `IEndpointFilter` লিখে সব POST রুটে অটোমেটিক রিকোয়েস্ট ভ্যালিডেশন চালাও।", en: "Attach a reusable `IEndpointFilter` to validate payloads across a route group." } },
    ],
    extraRefs: [REF_ASPNET10],
  },
  "dotnet-config-options-httpclient": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: `IOptions` vs `IOptionsMonitor`, Socket Exhaustion & DNS Staleness", en: "Mid / Senior Probe: `IOptionsMonitor`, Socket Exhaustion & DNS Staleness" },
      body: {
        bn: "**Mid:** `IOptions<T>`, `IOptionsSnapshot<T>` ও `IOptionsMonitor<T>` — কোনটি `Singleton`-এ নিরাপদে হট-রিলোড হয়? (`IOptionsMonitor`!) **Senior:** স্ট্যাটিক `new HttpClient()` DNS IP বদলালে ফেইল করে কেন, আর প্রতি রিকোয়েস্টে `using new HttpClient()` করলে `TIME_WAIT` পোর্ট ফুরিয়ে যায় কেন? **Staff+:** `ValidateDataAnnotations().ValidateOnStart()` দিয়ে মিস-কনফিগ পডকে ট্র্যাফিক নেওয়ার আগেই আটকাবে কীভাবে?",
        en: "**Mid:** Which options interface supports hot-reload inside a `Singleton`? (`IOptionsMonitor<T>`!) **Senior:** Contrast `TIME_WAIT` socket exhaustion vs stale DNS on a static `HttpClient`, and how `PooledConnectionLifetime` / `IHttpClientFactory` fixes both. **Staff+:** Fail fast with `.ValidateOnStart()`.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Fail-Fast Config", en: "Twist 1: `.ValidateOnStart()`" }, prompt: { bn: "একটি কনফিগ ভ্যালু খালি রেখে অ্যাপ বুট করো — `.ValidateOnStart()` দিয়ে সাথে সাথে এরর নিশ্চিত করো।", en: "Leave a required setting empty and verify `.ValidateOnStart()` aborts startup immediately." } },
      { title: { bn: "Twist 2: Typed Client Timeout", en: "Twist 2: Typed `HttpClient`" }, prompt: { bn: "একটি `AddHttpClient<WeatherClient>()` রেজিস্টার করে ৩ সেকেন্ড টাইমআউট ও Correlation-ID হেডার ডেলিগেটিং হ্যান্ডলার যোগ করো।", en: "Wire a typed `HttpClient` with a `DelegatingHandler` that attaches a correlation ID header." } },
    ],
    extraRefs: [REF_DI_DOCS],
  },
  "efcore-sql-query-tuning": {
    interviewProbe: {
      title: { bn: "Mid / Senior / Staff+ Probe: N+1, Cartesian Explosion & EF Core 9/10 Upgrades", en: "Mid / Senior / Staff+ Probe: N+1, Cartesian Explosion & EF Core 9/10" },
      body: {
        bn: "**Mid:** `.Include(o => o.Items).Include(o => o.Payments)`-এ Cartesian Explosion ঠেকাতে কী ব্যবহার করবে (`.AsSplitQuery()`) — আর ট্রানজ্যাকশন ছাড়া এর রিড-কনসিস্টেন্সি ট্রেড-অফ কী? **Senior (EF 9/10):** `LeftJoin`/`RightJoin`, native `json` কলাম, `ExecuteUpdateAsync` regular lambdas এবং `parameterized collections` চেঞ্জ কী প্রভাব ফেলে? **Staff+:** B-Tree Composite Index `(TenantId, CreatedAt)` থাকতেও `WHERE CreatedAt.Year == 2026` Seq Scan করে কেন? (`Database Internals`!)",
        en: "**Mid:** How does `.AsSplitQuery()` kill Cartesian explosion, and what snapshot consistency trade-off does it carry? **Senior (EF 9/10):** Highlight `LeftJoin`/`RightJoin`, native `json`, `SqlVector<float>`, and `ExecuteUpdateAsync` non-expression lambdas. **Staff+:** Why does `CreatedAt.Year == 2026` defeat a B-Tree composite index?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Catch N+1 via `LogTo`", en: "Twist 1: SQL Count Assertion" }, prompt: { bn: "`options.LogTo(Console.WriteLine)` চালু করে দেখো লুপের ভেতর কয়টা SQL চলছে, তারপর `.Select()` দিয়ে ১টি কুয়েরিতে নামাও।", en: "Turn on `LogTo`, count round trips inside an N+1 loop, then collapse it into 1 projected query." } },
      { title: { bn: "Twist 2: EF 10 `LeftJoin`", en: "Twist 2: Explicit `LeftJoin`" }, prompt: { bn: "একটি `GroupJoin + SelectMany + DefaultIfEmpty` কুয়েরিকে EF Core 10-এর `LeftJoin`-এ সাজাও।", en: "Rewrite a legacy `GroupJoin`/`DefaultIfEmpty` query using EF Core 10's `LeftJoin` operator." } },
    ],
    extraRefs: [REF_EF9, REF_EF10, REF_BOOK_DB_INT],
  },
  "dotnet-auth-identity-jwt": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: `UseAuthentication` Order, `alg: none` & Short-Lived JWT Revocation", en: "Mid / Senior Probe: Middleware Order, Refresh Rotation & Revocation" },
      body: {
        bn: "**Mid:** `UseAuthorization()` ভুল করে `UseAuthentication()`-এর আগে রাখলে কী ঘটে? **Senior:** স্টেটলেস JWT-তে একজন ইউজারকে সাথে সাথে লগআউট/ব্যান করবে কীভাবে (short TTL access token + rotating opaque refresh token / Redis denylist)? **Staff+:** Multi-tenant API-তে IDOR ঠেকাতে শুধু `[Authorize]` যথেষ্ট নয় কেন (resource-based authorization handler + tenant claim check)?",
        en: "**Mid:** What fails if `UseAuthorization()` runs before `UseAuthentication()`? **Senior:** How do you revoke access immediately with stateless JWTs (short TTL + rotating refresh tokens or deny-list)? **Staff+:** Why isn't `[Authorize]` alone enough against IDOR/BOLA in multi-tenant APIs?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Resource Auth Policy", en: "Twist 1: Tenant/Owner Guard" }, prompt: { bn: "একটি `IAuthorizationHandler` লেখো যা নিশ্চিত করে ইউজার কেবল নিজের `TenantId`-র অর্ডার পড়তে পারবে।", en: "Add a resource-based authorization handler validating `order.TenantId == user.TenantId`." } },
      { title: { bn: "Twist 2: Clock Skew Trap", en: "Twist 2: Strict `ClockSkew`" }, prompt: { bn: "ডিফল্ট ৫ মিনিটের `ClockSkew` কমিয়ে `TimeSpan.FromSeconds(30)` টেস্ট করো।", en: "Tighten JWT `ClockSkew` from the 5-minute default to 30 seconds and test expiry." } },
    ],
    extraRefs: [REF_BOOK_CRYPTO, REF_ASPNET10],
  },
  "dotnet-caching-resilience-polly": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: `HybridCache` Stampede Protection, Multi-Node L1 Stale & Retry Storms", en: "Mid / Senior Probe: `HybridCache` Multi-Node L1 & Retry Storms" },
      body: {
        bn: "**Mid:** `IMemoryCache` + `IDistributedCache`-এর ওপর `.NET 9`-এর `HybridCache` কী কী সমাধান করে (built-in stampede protection, tag invalidation)? **Senior:** ৫টি পডে `HybridCache` চালালে পড-১-এ `RemoveAsync(key)` করার পরও পড-২-এ পুরোনো L1 ডেটা থেকে যায় কেন — ফিক্স কী? (Redis Pub/Sub backplane / FusionCache!) **Staff+:** নন-আইডেমপোটেন্ট `POST /charge` রিকোয়েস্টে blind retry বসালে ডাবল-চার্জ হয় কীভাবে — এবং Retry Storm ঠেকাতে Jitter + Circuit Breaker কেন জরুরি?",
        en: "**Mid:** What boilerplate and bugs does .NET 9 `HybridCache` eliminate over `IDistributedCache`? **Senior:** Explain stale L1 caches across multi-pod deployments and how Redis Pub/Sub backplanes synchronize invalidations. **Staff+:** Why must retries require idempotency keys, exponential backoff + jitter, and circuit breakers?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Stampede Load Test", en: "Twist 1: Prove Stampede Guard" }, prompt: { bn: "১০০টি কনকারেন্ট কল পাঠিয়ে দেখো `HybridCache.GetOrCreateAsync` ডেটাবেস ফ্যাক্টরি কেবল ১ বার চালায়!", en: "Fire 100 concurrent misses at `HybridCache.GetOrCreateAsync` and assert the factory ran strictly once." } },
      { title: { bn: "Twist 2: Tag Invalidation", en: "Twist 2: Tag Eviction" }, prompt: { bn: "`tags: [$\"tenant:{id}\"]` দিয়ে এক টেন্যান্টের সব ক্যাশ এক কলে মুছে ফেলো।", en: "Attach `tenant:{id}` tags and evict a whole tenant's cache via `RemoveByTagAsync`." } },
    ],
    extraRefs: [REF_HYBRID, REF_HYBRID_MILAN],
  },
  "dotnet-background-signalr-grpc": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: `BackgroundService` Captive `DbContext`, Graceful Shutdown & `WebSocketStream`", en: "Mid / Senior Probe: `BackgroundService` Shutdown & `WebSocketStream`" },
      body: {
        bn: "**Mid:** `BackgroundService`-এ `Task.Delay` লুপের চেয়ে `PeriodicTimer` ভালো কেন? **Senior:** Kubernetes `SIGTERM` পাঠালে `HostOptions.ShutdownTimeout` (default 30s) শেষ হওয়ার আগে ইন-ফ্লাইট কাজ কীভাবে নিরাপদে ড্রেন করবে? **Staff+:** একাধিক পডে SignalR স্কেল করলে Redis Backplane ছাড়া ব্রডকাস্ট অর্ধেক ইউজার মিস করে কেন? (.NET 10-এ `WebSocketStream` raw streaming সহজ করে কীভাবে?)",
        en: "**Mid:** Why prefer `PeriodicTimer` over `while` + `Task.Delay` in workers? **Senior:** How do you drain in-flight jobs cleanly before K8s `SIGTERM` / `ShutdownTimeout` kills the container? **Staff+:** Why does multi-pod SignalR require a Redis backplane, and what does .NET 10's `WebSocketStream` simplify?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Graceful Drain", en: "Twist 1: `CancellationToken` Drain" }, prompt: { bn: "`Ctrl+C` চাপলে বর্তমান জব শেষ করে তবেই এক্সিট হয় — এমন shutdown টেস্ট করো।", en: "Verify pressing `Ctrl+C` finishes the active tick cleanly before exiting." } },
      { title: { bn: "Twist 2: Error Isolation", en: "Twist 2: Don't Kill Worker Loop" }, prompt: { bn: "একটি ব্যাচ ফেইল করলেও যেন পুরো `BackgroundService` বন্ধ না হয়ে পরের টিক চালিয়ে যায়।", en: "Wrap per-item work in structured error handling so one poison job doesn't terminate the hosted service." } },
    ],
    extraRefs: [REF_NET10, REF_ASPNET10],
  },
  "dotnet-testing-docker": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: Testcontainers বনাম EF InMemory মিথ ও Non-Root Docker", en: "Mid / Senior Probe: Why EF InMemory Lies & Testcontainers" },
      body: {
        bn: "**Mid:** `WebApplicationFactory<Program>` দিয়ে পুরো HTTP পাইপলাইন (middleware + DI + routing) টেস্ট করার সুবিধা কী? **Senior:** EF Core `InMemory` প্রোভাইডার দিয়ে টেস্ট পাস করলেও প্রোডাকশন Postgres/SQL Server-এ ক্র্যাশ করে কেন? (transactions, SQL translation, unique indexes!) **Staff+:** .NET 10 `dotnet test` + `Microsoft.Testing.Platform` (MTP) এবং non-root `USER $APP_UID` (`chiseled` Ubuntu image) সাপ্লাই-চেইন আক্রমণ কমায় কীভাবে?",
        en: "**Mid:** What real bugs does `WebApplicationFactory<Program>` catch that pure unit tests miss? **Senior:** Why does EF Core's `InMemory` provider give false confidence (no real transactions, indexes, or SQL dialect)? **Staff+:** How do Testcontainers, non-root `chiseled` images, and .NET 10 MTP harden CI?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Catch Unique Violation", en: "Twist 1: Real Constraint Test" }, prompt: { bn: "ডুপ্লিকেট ইমেইল টেস্ট লেখো যা InMemory-তে পাস করে কিন্তু আসল SQLite/Postgres-এ `DbUpdateException` ধরে!", en: "Write a duplicate-key test that exposes EF InMemory's blind spot against a real DB engine." } },
      { title: { bn: "Twist 2: Slim Dockerfile", en: "Twist 2: Multi-Stage Non-Root" }, prompt: { bn: "Dockerfile-কে multi-stage করে `USER $APP_UID` ও `.csproj`-first cache layer বানাও।", en: "Refactor your Dockerfile to multi-stage with cached `restore` and non-root `USER $APP_UID`." } },
    ],
    extraRefs: [REF_BOOK_TESTING, REF_NET10],
  },

  // ===== TIER 4 (L5 — PRODUCTION / SENIOR CONCURRENCY & SAFETY) =====
  "stack-vs-heap": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe (.NET Lens): Escape Analysis, Boxed Structs & Stack Overflow", en: "Mid / Senior Probe (.NET Lens): Escape Analysis & Stack Allocation" },
      body: {
        bn: "**Mid:** সব `struct` কি সবসময় স্ট্যাকেই থাকে? (না — ক্লাসের ফিল্ড হলে বা বক্স হলে হিপেই যায়!) **Senior (.NET 9/10):** RyuJIT এখন **escape analysis** করে নন-এস্কেপিং বক্সড ভ্যালু-টাইপ ও ছোট অ্যারে হিপের বদলে স্ট্যাকে রাখে কীভাবে? **Staff+:** বড় `stackalloc byte[1_000_000]` লুপে দিলে **unrecoverable `StackOverflowException`** হয় কেন — `ArrayPool` হাইব্রিড প্যাটার্ন কী?",
        en: "**Mid:** Do structs always live on the stack? (No—fields of classes and boxed structs live on the heap!) **Senior (.NET 9/10):** How does RyuJIT escape analysis stack-allocate unescaped boxes and small arrays? **Staff+:** Why must `stackalloc` cap size (e.g., `<= 256–1024 B`) and fall back to `ArrayPool<T>`?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Safe `stackalloc` Threshold", en: "Twist 1: Hybrid `stackalloc` + Pool" }, prompt: { bn: "`len <= 256 ? stackalloc byte[256] : ArrayPool<byte>.Shared.Rent(len)` প্যাটার্ন লিখে `finally`-তে রিটার্ন করো।", en: "Implement the hybrid stackalloc-for-small / `ArrayPool`-for-large buffer pattern." } },
      { title: { bn: "Twist 2: Prove Heap Struct", en: "Twist 2: Struct Inside Class" }, prompt: { bn: "একটি `struct` ক্লাসের ফিল্ড হিসেবে রেখে ব্যাখ্যা করো কেন সেটি Gen0/Gen2 হিপে থাকে।", en: "Place a `struct` field inside a `class` and diagram where its bytes actually reside." } },
    ],
    extraRefs: [REF_TOUB_9, REF_TOUB_10],
  },
  "memory-safety-models": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe (.NET Lens): GC Safety vs `unsafe`/`Span<T>` Traps", en: "Mid / Senior Probe (.NET Lens): GC Safety vs `unsafe` & `ArrayPool`" },
      body: {
        bn: "**Mid:** .NET GC মেমোরি লিক সম্পূর্ণ বন্ধ করতে পারে না কেন (unreleased references, static caches, events)? **Senior:** C# 'safe' হওয়া সত্ত্বেও `ArrayPool<T>` ডাবল-রিটার্ন বা `MemoryMarshal.CreateSpan` কীভাবে use-after-return/corruption ঘটায়? **Staff+:** Native AOT + `unsafe` P/Invoke বাউন্ডারিতে Rust ownership মডেলের সাথে .NET GC-এর ট্রেড-অফ কী?",
        en: "**Mid:** Why can't a tracing GC eliminate all memory leaks? **Senior:** How can safe-looking `ArrayPool<T>` reuse or unsafe `Span<T>` APIs reintroduce use-after-free-style corruption? **Staff+:** Compare .NET GC + bounds checks against Rust's borrow checker at P/Invoke boundaries.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Unmanaged Handle Safety", en: "Twist 1: `SafeHandle` Discipline" }, prompt: { bn: "কাঁচা `IntPtr` এর বদলে `SafeHandle` ও `using` প্যাটার্নে রিসোর্স ডিসপোজাল দেখাও।", en: "Wrap a mock unmanaged handle with `using` / `IDisposable` so exceptions can never leak it." } },
      { title: { bn: "Twist 2: Clear Pooled Secrets", en: "Twist 2: Scrub Pooled Buffer" }, prompt: { bn: "সেন্সিটিভ টোকেন পার্স করার পর `ArrayPool.Return(buf, clearArray: true)` নিশ্চিত করো।", en: "Return sensitive `ArrayPool<byte>` buffers with `clearArray: true`." } },
    ],
    extraRefs: [REF_TOUB_10],
  },
  "locks-deadlock-event-loop": {
    interviewProbe: {
      title: { bn: "Mid / Senior Probe (.NET Lens): `System.Threading.Lock`, Lock Ordering & Sync-Over-Async", en: "Mid / Senior Probe (.NET Lens): C# 13 `Lock` & Async Deadlocks" },
      body: {
        bn: "**Mid:** AB-BA deadlock ভাঙার সবচেয়ে সহজ গাণিতিক নিয়ম কী (consistent global lock ordering)? **Senior:** C# 13-এর `System.Threading.Lock`-কে `object` হিসেবে পাস করলে রেস কন্ডিশন হয় কেন? এবং `lock` ব্লকের ভেতর `await` কেন নিষিদ্ধ (`SemaphoreSlim`)? **Staff+:** ASP.NET Core-এ `SynchronizationContext` না থাকলেও পুরোনো WPF/WinForms বা single-thread `SemaphoreSlim(1)`-এ `.Result` দিলে deadlock হয় কীভাবে?",
        en: "**Mid:** How does strict lock ordering break AB-BA deadlocks? **Senior:** Explain C# 13's `Lock`-vs-`object` pitfall and why async critical sections need `SemaphoreSlim`. **Staff+:** Contrast deadlocks under a `SynchronizationContext` vs ThreadPool starvation in ASP.NET Core.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Reproduce AB-BA Deadlock", en: "Twist 1: Order Locks by ID" }, prompt: { bn: "`Transfer(A, B)` ও `Transfer(B, A)`-এ ID অর্ডারিং বসিয়ে deadlock অসম্ভব করো।", en: "Fix a two-account `Transfer(a, b)` deadlock using deterministic `Id` lock ordering." } },
      { title: { bn: "Twist 2: Migrate to `Lock`", en: "Twist 2: Upgrade to `System.Threading.Lock`" }, prompt: { bn: "`object _sync = new();` কে C# 13 `Lock _sync = new();`-এ আপগ্রেড করে warning `CS9216` এড়াও।", en: "Migrate `object` monitors to `System.Threading.Lock` with zero `CS9216` warnings." } },
    ],
    extraRefs: [REF_CS13, REF_THREADPOOL_DIAG],
  },
  "dotnet-async-state-machine": {
    tierOverride: 4,
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: `ValueTask<T>` Misuse & `ConfigureAwait(false)` Nuance", en: "Mid / Senior Probe: `ValueTask<T>` Rules & `ConfigureAwait`" },
      body: {
        bn: "**Mid:** `async` মেথডে প্রথম `await`-এর আগে কোনো I/O না হলে সেটি কোন থ্রেডে চলে (সিনক্রোনাসলি কলারের থ্রেডে!)? **Senior:** একই `ValueTask<T>` দুইবার `await` করলে বা `.Result` দিলে ডেটা করাপশন হয় কেন? **Staff+:** ASP.NET Core অ্যাপে `ConfigureAwait(false)` প্রায়ই অপ্রয়োজনীয়, কিন্তু **NuGet লাইব্রেরি** লেখার সময় এটি বাধ্যতামূলক কেন? এবং C# 13-এ `async`/`yield` মেথডে `ref` local কীভাবে সীমিতভাবে অনুমোদিত?",
        en: "**Mid:** Which thread executes an `async` method before its first yielding `await`? **Senior:** Why must a `ValueTask<T>` never be awaited twice or accessed with `.Result` before completion? **Staff+:** Contrast `ConfigureAwait(false)` in libraries vs ASP.NET Core apps.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Catch `ValueTask` Reuse", en: "Twist 1: Convert to `.AsTask()`" }, prompt: { bn: "একটি `ValueTask<int>` দুবার পড়ার দরকার হলে `.AsTask()` করে নিরাপদ করো।", en: "Materialize a reusable `ValueTask<int>` with `.AsTask()` before multiple awaits." } },
      { title: { bn: "Twist 2: Drop Fake `Task.Run`", en: "Twist 2: Remove Sync-over-Async" }, prompt: { bn: "I/O মেথডের চারপাশে দেওয়া `Task.Run(() => db.Load())` সরিয়ে ট্রু async-এ বদলাও।", en: "Replace a pointless `Task.Run` wrapper around blocking I/O with native async I/O." } },
    ],
    extraRefs: [REF_CS13, REF_TOUB_10],
  },
  "dotnet-threadpool-channels": {
    tierOverride: 4,
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: ThreadPool Starvation Diagnosis & `Channel.CreateBounded` Backpressure", en: "Mid / Senior Probe: Starvation & Bounded Channels" },
      body: {
        bn: "**Mid:** `Channel.CreateUnbounded()` প্রোডাকশন ট্র্যাফিক স্পাইকে OOM ঘটায় কেন? (`CreateBounded` + `FullMode.Wait`!) **Senior:** `dotnet-counters`-এ CPU ১৫% কিন্তু `threadpool-queue-length` বাড়তে থাকলে প্রথম সন্দেহ কী (sync-over-async / `.Result` / lock contention)? **Staff+:** `ThreadPool.SetMinThreads(500)` কেন স্থায়ী ফিক্স নয় (memory per thread stack + context switching)?",
        en: "**Mid:** Why can `CreateUnbounded()` OOM your pod under burst traffic? **Senior:** Interpret low CPU + climbing `threadpool-queue-length` in `dotnet-counters`. **Staff+:** Why is cranking `SetMinThreads` only a temporary tourniquet, not a fix?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Apply Backpressure", en: "Twist 1: Bounded `DropOldest` vs `Wait`" }, prompt: { bn: "একটি `Channel.CreateBounded<string>(10)` বানিয়ে `FullMode.Wait` বনাম `DropOldest` আচরণ টেস্ট করো।", en: "Compare `BoundedChannelFullMode.Wait` vs `DropOldest` with a slow consumer." } },
      { title: { bn: "Twist 2: Graceful Writer Complete", en: "Twist 2: Drain on Shutdown" }, prompt: { bn: "`writer.Complete()` কল করে রিডার লুপকে সব বাকি আইটেম প্রসেস শেষে বন্ধ করো।", en: "Call `writer.Complete()` and confirm the reader drains all queued items before exiting." } },
    ],
    extraRefs: [REF_THREADPOOL_DIAG],
  },

  // ===== TIER 5 (L6–L7 — SCALE / STAFF) =====
  "system-architecture-solid-ddd": {
    tierOverride: 5,
    interviewProbe: {
      title: { bn: "Mid / Senior / Staff+ Probe: Anemic Model, Clean vs VSA & Premature Microservices", en: "Mid / Senior / Staff+ Probe: Anemic Models, VSA & Modular Monolith" },
      body: {
        bn: "**Mid:** Anemic Domain Model বনাম Rich Aggregate — `private set;` ও ডোমেইন মেথড (`MarkPaid()`) কীভাবে অবৈধ স্টেট আটকায়? **Senior:** সব CRUD ফিচারে Clean Architecture-এর ৪-লেয়ার বয়লারপ্লেট বনাম **Vertical Slice Architecture** কখন বেছে নেবে? **Staff+:** কখন **Modular Monolith** ভেঙে আলাদা মাইক্রোসার্ভিস করা যুক্তিসঙ্গত (এবং `NetArchTest` দিয়ে সীমানা লক করবে কীভাবে)?",
        en: "**Mid:** Contrast anemic setters vs rich aggregates enforcing invariants. **Senior:** When does Vertical Slice Architecture beat layered Clean Architecture? **Staff+:** Criteria for extracting a microservice from a Modular Monolith.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Eliminate Public Setters", en: "Twist 1: Guard Aggregate State" }, prompt: { bn: "একটি `Order` ক্লাসের সব `set;` মুছে `MarkPaid()` ও `Cancel()` ডোমেইন মেথডে স্টেট ট্রানজিশন সীমাবদ্ধ করো।", en: "Replace public setters on `Order` with invariant-checking methods." } },
      { title: { bn: "Twist 2: Architecture Fitness Test", en: "Twist 2: Boundary Rule Check" }, prompt: { bn: "`Domain` প্রজেক্ট যেন `EF Core` বা `ASP.NET Core` রেফারেন্স না করে — এমন ১টি চেক/টেস্ট প্ল্যান লেখো।", en: "Write a concrete architecture rule preventing `Domain` from referencing infrastructure packages." } },
    ],
    extraRefs: [REF_BOOK_DDD, REF_MILAN_MODULAR, REF_MILAN_VSA],
  },
  "dotnet-diagnostics-profiling": {
    tierOverride: 5,
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: `dotnet-gcdump` vs `dotnet-dump` & BenchmarkDotNet Traps", en: "Mid / Senior Probe: Live Dump Selection & Benchmark Traps" },
      body: {
        bn: "**Mid:** প্রোডাকশনে `Stopwatch` দিয়ে মাইক্রো-বেঞ্চমার্ক করলে ভুল রেজাল্ট আসে কেন (JIT warmup, Tier 0/1, dead-code elimination, GC noise)? **Senior:** কন্টেইনারে `dotnet-dump` নিতে গেলে K8s liveness probe পড কিল করতে পারে কেন — আগে `dotnet-counters` ও `dotnet-gcdump` চালাবে কেন? **Staff+:** `gc-heap-size` স্থির কিন্তু container RSS বাড়লে কীভাবে native leak শনাক্ত করবে?",
        en: "**Mid:** Why do `Stopwatch` micro-benchmarks mislead (JIT warmup, dead-code elimination, GC jitter)? **Senior:** Why prefer `dotnet-counters` + `dotnet-gcdump` before a pausing full dump on Kubernetes? **Staff+:** How do you confirm a native leak when `gc-heap-size` stays flat?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Spot Dead-Code Opt", en: "Twist 1: Benchmark Return Value" }, prompt: { bn: "BenchmarkDotNet-এ ফলাফল রিটার্ন না করলে JIT কাজটাই মুছে দিতে পারে — একটি টেস্টে `MemoryDiagnoser`সহ ভেরিফাই করো।", en: "Return computed results in BenchmarkDotNet and enable `[MemoryDiagnoser]` to verify allocations." } },
      { title: { bn: "Twist 2: Capture Event Leak", en: "Twist 2: `gcroot` Hunt" }, prompt: { bn: "একটি ইচ্ছাকৃত `static List<byte[]>` লিক বানিয়ে `dotnet-gcdump` বা `gcroot` দিয়ে রুট শনাক্ত করার ধাপ লেখো।", en: "Create a controlled static-list leak and document the `dumpheap -stat` → `gcroot` steps." } },
    ],
    extraRefs: [REF_THREADPOOL_DIAG, REF_TOUB_10],
  },
  "dotnet-opentelemetry-native-aot": {
    tierOverride: 5,
    interviewProbe: {
      title: { bn: "Mid / Senior Probe: High-Cardinality OTel Metric Explosion & Native AOT Reflection", en: "Mid / Senior Probe: Metric Cardinality & Native AOT Limits" },
      body: {
        bn: "**Mid:** OpenTelemetry Metrics-এ `user_id` বা `order_id` ট্যাগ হিসেবে দিলে Prometheus/Collector OOM করে কেন? (**High Cardinality!** ট্রেস স্প্যানে দাও, মেট্রিকে নয়!) **Senior:** `tail-based sampling` বনাম `head-based sampling` — কোনটিতে ১০০% এরর ট্রেস ধরে রাখা যায়? **Staff+:** Native AOT চালু করলে EF Core/JSON/DI-র কোন ডাইনামিক রিফ্লেকশন ফিচার ভাঙে এবং কীভাবে Trimming warning গুলো জিরো রাখবে?",
        en: "**Mid:** Why do high-cardinality tags like `user_id` crash metrics backends? (Keep them on trace spans!) **Senior:** Compare head-based vs tail-based trace sampling for retaining 100% of error traces. **Staff+:** Which reflection features break under Native AOT and how do you eliminate trim warnings?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Fix Cardinality Tag", en: "Twist 1: Move ID to Span" }, prompt: { bn: "একটি কাস্টম Counter থেকে `user_id` ট্যাগ সরিয়ে `Activity.Current?.SetTag(\"user.id\", id)`-তে দাও।", en: "Move a high-cardinality `user_id` label off a metric counter and onto the active trace `Activity`." } },
      { title: { bn: "Twist 2: AOT Publish Check", en: "Twist 2: `<PublishAot>true</PublishAot>`" }, prompt: { bn: "একটি ছোট API বা CLI প্রজেক্টে `<PublishAot>true</PublishAot>` ও `<InvariantGlobalization>true</InvariantGlobalization>` চেক করো।", en: "Test `<PublishAot>true</PublishAot>` compatibility on a small endpoint and fix any trim warnings." } },
    ],
    extraRefs: [REF_NET10, REF_TOUB_10],
  },

  // ===== TIER 6 (L8–L9+ — PRINCIPAL / FELLOW CLR, GC & WAR-ROOM) =====
  "dotnet-clr-il-ryujit-pgo": {
    tierOverride: 6,
    interviewProbe: {
      title: { bn: "Senior / Principal Probe: Dynamic PGO, Guarded Devirtualization & .NET 10 AVX10.2", en: "Senior / Principal Probe: Dynamic PGO, Devirtualization & .NET 10 JIT" },
      body: {
        bn: "**Senior:** একটি মেথড প্রথম কলে ধীর কিন্তু ~৩০ কল পর হঠাৎ ৫× দ্রুত হয় কেন? (Tier 0 QuickJIT → Tier 1 RyuJIT with Dynamic PGO!) **Principal (.NET 10):** Stephen Toub দেখিয়েছেন .NET 10 JIT কীভাবে array interface method devirtualization, loop inversion ও unescaped box/array stack allocation করে — এর ফলে **abstract code (`IEnumerable`/LINQ)** কীভাবে zero-overhead নেটিভ কোডের কাছাকাছি আসে?",
        en: "**Senior:** Why does request #31 run ~5× faster than request #1? (Tier 0 → Tier 1 Dynamic PGO recompilation!) **Principal (.NET 10):** Explain how array interface devirtualization, escape analysis, and AVX10.2 push idiomatic .NET closer to hand-tuned C.",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Inspect IL Boxing", en: "Twist 1: Spot `box` Opcode" }, prompt: { bn: "একটি `int` কে `object` বা `IComparable`-এ পাস করে `ildasm`/SharpLab-এ `box System.Int32` খুঁজে বের করো।", en: "Inspect IL (SharpLab/`ildasm`) for a hidden `box` instruction, then eliminate it with generics." } },
      { title: { bn: "Twist 2: Benchmark Cold vs Warm", en: "Twist 2: Measure Tiered JIT" }, prompt: { bn: "পৃথকভাবে কল #১ এবং কল #১০০-এর সময় ম্যাপ করে Tiered Compilation প্রমাণ করো।", en: "Compare latency of the first call vs call #100 to observe Tier 0 → Tier 1 JIT promotion." } },
    ],
    extraRefs: [REF_TOUB_9, REF_TOUB_10],
  },
  "dotnet-pro-gc-generations": {
    tierOverride: 6,
    interviewProbe: {
      title: { bn: "Senior / Principal Probe: DATAS GC (.NET 9/10), Mid-Life Crisis & LOH/POH", en: "Senior / Principal Probe: DATAS GC, Mid-Life Crisis & POH" },
      body: {
        bn: "**Senior:** .NET 9 থেকে Server GC-তে **DATAS (Dynamic Adaptation To Application Sizes)** ডিফল্ট চালু — Kubernetes-এ মেমোরি সাশ্রয় হয় কীভাবে এবং bursty লোডে কী trade-off আছে? **Principal:** **LOH (`>= 85,000 bytes`)** ও **POH (Pinned Object Heap)** কীভাবে Gen2 ফ্র্যাগমেন্টেশন বাড়ায় — আর অকারণে `Finalizer` (`~T()`) লিখলে একটি অবজেক্ট অন্তত ২টি GC সাইকেল বেঁচে থাকে কেন (`f-reachable` queue)?",
        en: "**Senior:** How does DATAS (default in .NET 9/10 Server GC) adapt heap size to live data in Kubernetes containers? **Principal:** Why do finalizers force extra GC survival cycles via `f-reachable`, and how do LOH/POH pinning cause fragmentation?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Trigger LOH Jump", en: "Twist 1: Cross the 85 KB Cliff" }, prompt: { bn: "`GC.GetGeneration(new byte[84_000])` বনাম `new byte[85_000]` প্রিন্ট করে সরাসরি LOH (Gen 2) প্রমাণ করো।", en: "Print `GC.GetGeneration` for 84 KB vs 85 KB arrays to observe the LOH jump live." } },
      { title: { bn: "Twist 2: Pool Large Buffers", en: "Twist 2: Replace With `ArrayPool`" }, prompt: { bn: "লুপে ১০০ KB `new byte[]` সরিয়ে `ArrayPool<byte>.Shared` দিয়ে Gen2 কাউন্ট ০ করো।", en: "Swap repeated 100 KB allocations for `ArrayPool<byte>.Shared` and confirm zero Gen2 triggers." } },
    ],
    extraRefs: [REF_TOUB_9, REF_TOUB_10],
  },
  "dotnet-zero-alloc-span": {
    tierOverride: 6,
    interviewProbe: {
      title: { bn: "Senior / Principal Probe: `Span<T>` Traps, `SearchValues<T>` & C# 14 Implicit Conversions", en: "Senior / Principal Probe: `Span<T>` Escapes, `SearchValues<T>` & C# 14" },
      body: {
        bn: "**Senior:** `Span<T>` কেন `async` মেথডে `await`-এর ওপারে রাখা যায় না (`Memory<T>` লাগে কেন)? **Principal (C# 13/14):** `C# 14`-এর নতুন implicit `Span<T>`/`ReadOnlySpan<T>` conversions এবং `.NET 9/10`-এর SIMD-accelerated `SearchValues<string>` ব্যবহার করার সময় কখন `span.ToString()` করলে হট-পাথে নেট লস হয়?",
        en: "**Senior:** Why can't `Span<T>` cross an `await` boundary (whereas `Memory<T>` can)? **Principal (C# 13/14):** How do C# 14's expanded `Span<T>` conversions and SIMD `SearchValues<T>` cut allocations—and when does excessive `.ToString()` undo the win?",
      },
    },
    variationTwists: [
      { title: { bn: "Twist 1: Replace `Split` With Ranges", en: "Twist 1: Zero-Alloc CSV Split" }, prompt: { bn: "`line.Split(',')` সরিয়ে `span.Split(',')` (`MemoryExtensions.Split` in .NET 9+) দিয়ে ০ বাইট অ্যালোকেশনে পার্স করো।", en: "Replace `string.Split(',')` with `.NET 9`'s zero-alloc `ReadOnlySpan<char>.Split(',')` enumerator." } },
      { title: { bn: "Twist 2: SIMD `SearchValues`", en: "Twist 2: `SearchValues.Create`" }, prompt: { bn: "লুপে `IndexOfAny(char[])` সরিয়ে `static readonly SearchValues<char>` ব্যবহার করো।", en: "Hoist a static `SearchValues<char>` instance to unlock vectorized delimiter scans." } },
    ],
    extraRefs: [REF_CS13, REF_CS14, REF_TOUB_10],
  },
};

function mergeReadingRefs(base: ReadingRef[], extras?: ReadingRef[]): ReadingRef[] {
  if (!extras || extras.length === 0) return base;
  const seen = new Set(base.map((r) => r.url ?? r.title));
  const out = [...base];
  for (const r of extras) {
    const key = r.url ?? r.title;
    if (!seen.has(key)) {
      seen.add(key);
      out.push(r);
    }
  }
  return out;
}

export function applyCsharpEnrichment(lesson: LessonData): LessonData {
  const enrich = CSHARP_ENRICHMENTS[lesson.slug];
  if (!enrich) return lesson;

  const updatedTier = enrich.tierOverride ?? lesson.csharpCurriculumTier;
  const updatedRefs = mergeReadingRefs(lesson.furtherReading, enrich.extraRefs);

  if (!lesson.deepChapter) {
    return {
      ...lesson,
      csharpCurriculumTier: updatedTier,
      furtherReading: updatedRefs,
    };
  }

  const deep = lesson.deepChapter;
  const hasProbe = deep.advancedDive.blocks.some((b) =>
    /Probe|ইন্টারভিউ/i.test(b.title.en + b.title.bn),
  );
  const blocks = hasProbe
    ? deep.advancedDive.blocks
    : [...deep.advancedDive.blocks, enrich.interviewProbe];

  const practicePrompt = deep.practicePrompt
    ? {
        ...deep.practicePrompt,
        variationTwists:
          deep.practicePrompt.variationTwists && deep.practicePrompt.variationTwists.length > 0
            ? deep.practicePrompt.variationTwists
            : enrich.variationTwists,
      }
    : undefined;

  return {
    ...lesson,
    csharpCurriculumTier: updatedTier,
    furtherReading: updatedRefs,
    deepChapter: {
      ...deep,
      advancedDive: {
        ...deep.advancedDive,
        blocks,
      },
      practicePrompt,
    },
  };
}
