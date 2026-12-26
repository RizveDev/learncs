import type { LessonData } from "@/types/content";

export const CSHARP_TIER4_A_LESSONS: LessonData[] = [
  // =========================================================================
  // LESSON 25: CLR Internals, IL, RyuJIT, Tiered Compilation, Dynamic PGO & Boxing
  // =========================================================================
  {
    slug: "dotnet-clr-il-ryujit-pgo",
    stageId: 1,
    order: 25,
    csharpCurriculumTier: 4,
    codeMode: "csharp-only",
    title: {
      bn: "CLR Internals, IL, RyuJIT, Dynamic PGO ও Hidden Boxing/Unboxing",
      en: "CLR Internals, IL, RyuJIT, Dynamic PGO & Hidden Boxing/Unboxing",
    },
    shortTitle: {
      bn: "CLR, IL, RyuJIT & PGO",
      en: "CLR, IL, RyuJIT & PGO",
    },
    summary: {
      bn: "ম্যানেজড অ্যাসেম্বলি (PE/COFF + Metadata + IL), `csc`/Roslyn থেকে **RyuJIT** নেটিভ মেশিন কোড জেনারেশন, **Tiered Compilation** (Tier 0 QuickJIT -> Tier 1 Optimized) ও .NET 8/9-এর **Dynamic PGO** (guarded devirtualization + profile-guided inlining), এবং হট লুপে গোপন **Boxing/Unboxing** অ্যালোকেশন (`int` -> `object`/`interface` বনাম জেনেরিক `where T : struct` কনস্ট্রেইন্ট) গভীরভাবে আয়ত্ত করো।",
      en: "Master managed assemblies (PE/COFF + Metadata + IL), Roslyn-to-**RyuJIT** native codegen, **Tiered Compilation** (Tier 0 QuickJIT -> Tier 1 Optimized) & .NET 8/9 **Dynamic PGO** (guarded devirtualization + profile-guided inlining), and eliminating hidden **Boxing/Unboxing** heap allocations via generic `struct` constraints.",
    },
    readMinutes: 22,
    difficulty: "Advanced",
    prerequisites: ["dotnet-testing-docker"],
    whyItMatters: {
      bn: "বেশিরভাগ ডেভেলপার C# লেখে কিন্তু জানে না `.dll` ফাইলের ভেতরে কী আছে, প্রথমবার একটি মেথড কল হলে CLR ঠিক কী চালায়, কেন প্রথম ৩টি রিকোয়েস্ট ধীর অথচ ৩১তম রিকোয়েস্ট ৫x দ্রুত হয়, কিংবা কেন একটি নিরীহ `IComparable` প্যারামিটার প্রতি সেকেন্ডে লাখ লাখ লুকানো হিপ অবজেক্ট তৈরি করে GC-কে চাপে ফেলে। সিনিয়র ও স্টাফ .NET ইঞ্জিনিয়াররা রানটাইমের নিচের এই মেকানিক্স বুঝেই C/Rust-এর কাছাকাছি পারফরম্যান্স বের করে আনেন।",
      en: "Most developers write C# without seeing what sits inside a `.dll`, what the CLR executes on a method's very first call, why request #31 suddenly runs 5x faster than request #1, or why an innocent `IComparable` parameter silently allocates millions of heap objects per second. Top 1% .NET engineers understand CLR/RyuJIT mechanics so they can extract near-native C/Rust speed from idiomatic C#.",
    },
    mentalModel: {
      heading: {
        bn: "দুই-ধাপের কম্পাইলেশন: Roslyn তৈরি করে প্ল্যাটফর্ম-নিরপেক্ষ IL + Metadata, আর RyuJIT রানটাইমে প্রোফাইল দেখে বানায় স্পেশালাইজড মেশিন কোড",
        en: "Two-Stage Compilation: Roslyn Emits Portable IL + Metadata, Then RyuJIT Specializes Native Machine Code at Runtime",
      },
      paragraphs: [
        {
          bn: "**১. Managed Assembly-এর ভেতরকার গঠন (PE/COFF + Metadata + IL):** তুমি যখন `dotnet build` চালাও, Roslyn কম্পাইলার (`csc`) সরাসরি x64 বা ARM64 মেশিন কোড বানায় না। সে তৈরি করে একটি **Managed Assembly (`.dll`)**, যার ভেতরে তিনটি প্রধান অংশ থাকে: (ক) **PE/COFF + CLR Header** (OS লোডারকে জানায় এটি .NET অ্যাসেম্বলি), (খ) **Metadata Tables** (প্রতিটি টাইপ, মেথড সিগনেচার, ফিল্ড অফসেট ও রেফারেন্সড অ্যাসেম্বলির সম্পূর্ণ বাইনারি ডিরেক্টরি — এই কারণেই রিফ্লেকশন ও টাইপ-সেফটি কাজ করে), এবং (গ) **IL (Intermediate Language)** — একটি স্ট্যাক-ভিত্তিক CPU-নিরপেক্ষ বাইটকোড (`ldarg.0`, `add`, `ret`)।",
          en: "**1. Anatomy of a Managed Assembly (PE/COFF + Metadata + IL):** Running `dotnet build` does not emit x64 or ARM64 instructions directly. Roslyn (`csc`) emits a **Managed Assembly (`.dll`)** containing three core regions: (a) a **PE/COFF + CLR Header**, (b) **Metadata Tables** describing every type, method, field, and dependency (enabling runtime type safety, generics, and reflection), and (c) **Intermediate Language (IL)**—a stack-based, CPU-agnostic instruction stream (`ldarg.0`, `add`, `ret`).",
        },
        {
          bn: "**২. RyuJIT, Tiered Compilation ও Dynamic PGO (.NET 8/9 ডিফল্ট):** কোনো মেথড প্রথমবার কল হওয়ার আগে তার MethodTable স্লটে থাকে একটি **Prestub**। প্রথম কলে **Tier 0 (QuickJIT)** কয়েক মাইক্রোসেকেন্ডেই ন্যূনতম অপ্টিমাইজেশনসহ নেটিভ কোড বানিয়ে দেয় যাতে অ্যাপ দ্রুত স্টার্ট হয় — পাশাপাশি **Dynamic PGO (Profile-Guided Optimization)** কাউন্টার ও টাইপ-প্রোব বসিয়ে দেয়! মেথডটি হট হয়ে গেলে (~৩০ কল পর) ব্যাকগ্রাউন্ড থ্রেডে **Tier 1 RyuJIT** বাস্তব ট্র্যাফিকের প্রোফাইল দেখে (কোন কনক্রিট ক্লাসটি `IOrderValidator` ইন্টারফেসে ৯৯% সময় আসছে!) **Guarded Devirtualization** করে ভার্চুয়াল কল ভেঙে সরাসরি **inline** করে ফেলে!",
          en: "**2. RyuJIT, Tiered Compilation & Dynamic PGO (Default in .NET 8/9):** Before a method runs for the first time, its MethodTable slot points to a **prestub**. On first invocation, **Tier 0 (QuickJIT)** generates native code in microseconds for fast startup while instrumenting call sites for **Dynamic PGO**. Once a method gets hot (~30 calls), **Tier 1 RyuJIT** recompiles it on a background thread using real runtime profiles—applying **Guarded Devirtualization** to turn polymorphic interface/virtual calls into direct inlined fast paths!",
        },
        {
          bn: "**৩. Hidden Boxing ও Unboxing-এর গোপন খরচ:** ভ্যালু টাইপ (`int`, `Guid`, `DateTime`, `struct`) সাধারণত স্ট্যাকে বা প্যারেন্ট অবজেক্টের ভেতরে ইনলাইন থাকে — কোনো হিপ হেডার নেই। কিন্তু যে মুহূর্তে একটি ভ্যালু টাইপকে `object`, `ValueType` বা কোনো নন-জেনেরিক `interface` (`IComparable`, `IFormattable`) ভ্যারিয়েবলে অ্যাসাইন করা হয়, CLR IL-এ **`box`** ইনস্ট্রাকশন চালায়: হিপে ২৪ বাইট মেমোরি অ্যালোকেট করে (৮ বাইট Object Header + ৮ বাইট MethodTable Pointer + ৮ বাইট ভ্যালু/প্যাডিং) এবং মানটি কপি করে! জেনেরিক মেথড `T` এবং কনস্ট্রেইন্ট (`where T : struct, IComparable<T>`) ব্যবহার করলে RyuJIT প্রতিটি ভ্যালু টাইপের জন্য আলাদা **স্পেশালাইজড নেটিভ কোড** জেনারেট করে — ফলে `box` সম্পূর্ণ গায়েব হয়ে যায়!",
          en: "**3. The Hidden Cost of Boxing & Unboxing:** Value types (`int`, `Guid`, `DateTime`, custom `struct`) normally live inline on the stack or inside containing objects with zero heap header. The moment a value type is assigned to `object`, `ValueType`, or an `interface` reference, Roslyn emits the IL **`box`** instruction: allocating a 24-byte heap object on 64-bit (8-byte Object Header + 8-byte MethodTable pointer + 8-byte payload/padding) and copying the bytes. Using constrained generics (`where T : IComparable<T>`) lets RyuJIT emit **specialized native code** per value type—eliminating boxing completely!",
        },
      ],
      analogy: {
        bn: "একজন মাস্টার শেফের কথা ভাবো: Roslyn-এর IL হলো সার্বজনীন রেসিপি কার্ড। নতুন অর্ডার এলেই Tier 0 শেফ দ্রুত রান্না করে টেবিলে দেয় (fast startup)। কিন্তু যখন সে দেখে ৯৯% কাস্টমার একই কাস্টমাইজড ডিশ অর্ডার করছে (Dynamic PGO), তখন Tier 1 শেফ পুরো স্টেশন সেই ডিশের জন্য রিঅর্গানাইজ করে ফেলে—ফলে অর্ডারটি অর্ধেক সময়ে তৈরি হয়! আর Boxing হলো প্রতিটি চালের দানাকে আলাদা প্লাস্টিক বক্সে (২৪ বাইট হিপ অবজেক্ট) প্যাক করে ডেলিভারি দেওয়া!",
        en: "Think of a kitchen: Roslyn's IL is a portable recipe card. On the first order, Tier 0 cooks it fast with minimal prep (fast startup). Once the kitchen observes that 99% of guests order the exact same variant (Dynamic PGO), Tier 1 reorganizes the prep station specifically for that dish (guarded devirtualization + inlining). Boxing, by contrast, is wrapping every individual grain of rice inside its own 24-byte cardboard box before handing it over!",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: তোমার কাছে `readonly struct Metric : IComparable<Metric>` আছে। নিচের দুটি মেথডের মধ্যে ১,০০,০০০ বার লুপে কল করলে কোনটিতে **০ বাইট** হিপ অ্যালোকেশন হবে আর কোনটিতে ~**২.৪ MB** হিপ অ্যালোকেশন হবে?\n\n(A) `int CompareA(IComparable<Metric> a, Metric b) => a.CompareTo(b);`\n(B) `int CompareB<T>(T a, T b) where T : struct, IComparable<T> => a.CompareTo(b);`",
        en: "Predict first: given `readonly struct Metric : IComparable<Metric>`, calling these methods 100,000 times in a loop—which allocates **0 bytes** on the heap and which allocates ~**2.4 MB**?\n\n(A) `int CompareA(IComparable<Metric> a, Metric b) => a.CompareTo(b);`\n(B) `int CompareB<T>(T a, T b) where T : struct, IComparable<T> => a.CompareTo(b);`",
      },
      answer: {
        bn: "**(B) `CompareB<T>`-এ ০ বাইট অ্যালোকেশন!** কারণ জেনেরিক `T` (ভ্যালু টাইপের জন্য) RyuJIT আলাদা স্পেশালাইজড মেশিন কোড তৈরি করে এবং `constrained.` IL প্রিফিক্স দিয়ে বক্সিং ছাড়াই সরাসরি `Metric.CompareTo` কল (এমনকি inline) করে। অন্যদিকে **(A) `CompareA`**-তে `Metric` স্ট্রাক্টকে `IComparable<Metric>` ইন্টারফেসে পাস করার সময় প্রতিবার **`box`** হয়ে ২৪ বাইট হিপে অ্যালোকেট হয় (`100,000 * 24 B = 2.4 MB`)!",
        en: "**(B) `CompareB<T>` allocates 0 bytes!** RyuJIT specializes generic code for each value type and uses the `constrained.` IL prefix to dispatch (and inline!) `Metric.CompareTo` directly without boxing. **(A) `CompareA`** forces a **`box`** instruction on every call to convert the struct into an `IComparable<Metric>` reference—allocating `100,000 * 24 B = 2.4 MB` of garbage!",
      },
    },
    visualizerId: "byte-memory",
    visualizerIntro: {
      bn: "নিচের **Byte & Memory Layout** ভিজ্যুয়ালাইজারে খেয়াল করো কীভাবে একটি সাধারণ ৪-বাইট `int` স্ট্যাকে স্লিম বাইট হিসেবে থাকে—আর বক্সিং করলে কীভাবে হিপে Object Header + MethodTable Pointer + Payload মিলে ২৪ বাইট দখল করে।",
      en: "Inspect the **Byte & Memory Layout** visualizer below to see how raw value types pack tightly in bytes compared to heap-allocated boxed objects carrying an Object Header and MethodTable pointer.",
    },
    codeExample: {
      title: {
        bn: "CLR Internals প্রুফ: Boxing vs Constrained Generics অ্যালোকেশন + Dynamic PGO Devirtualization বেঞ্চ",
        en: "CLR Internals Proof: Boxing vs. Constrained Generics Allocation + Dynamic PGO Devirtualization Demo",
      },
      description: {
        bn: "`GC.GetAllocatedBytesForCurrentThread()` ব্যবহার করে সরাসরি প্রমাণ করো কীভাবে ইন্টারফেস প্যারামিটারে স্ট্রাক্ট পাস করলে ২.৪ MB হিপ বক্সিং ঘটে, অথচ কনস্ট্রেইনড জেনেরিক (`where T : struct, IScore`) ও Dynamic PGO-তে ০ বাইট অ্যালোকেশন হয়।",
        en: "Use `GC.GetAllocatedBytesForCurrentThread()` to prove live how passing a struct through an interface parameter allocates 2.4 MB via boxing, while constrained generics (`where T : struct, IScore`) allocate 0 bytes and enable RyuJIT inlining.",
      },
      c: {
        code: `// This lesson focuses on .NET CLR internals, RyuJIT Dynamic PGO, and Boxing/Unboxing.
// C compiles directly to static native machine code ahead of time with no managed runtime.
#include <stdio.h>
int main(void) {
    printf("Open the C# tab for the live CLR Boxing and Dynamic PGO demonstration.\\n");
    return 0;
}`,
        note: {
          bn: "এই লেসনটি .NET CLR ও RyuJIT-কেন্দ্রিক (`csharp-only` মোডে C ট্যাব লুকানো থাকে)।",
          en: "This lesson focuses on the .NET CLR & RyuJIT (hidden under `csharp-only` mode).",
        },
        runCmd: "gcc note.c -o note && ./note",
      },
      rust: {
        code: `// This lesson focuses on .NET CLR internals, RyuJIT Dynamic PGO, and Boxing/Unboxing.
// Rust uses static monomorphization (LLVM AOT) for generics and explicit Box<T> for heap boxing.
fn main() {
    println!("Open the C# tab for the live CLR Boxing and Dynamic PGO demonstration.");
}`,
        note: {
          bn: "এই লেসনটি .NET CLR ও RyuJIT-কেন্দ্রিক (`csharp-only` মোডে Rust ট্যাব লুকানো থাকে)।",
          en: "This lesson focuses on the .NET CLR & RyuJIT (hidden under `csharp-only` mode).",
        },
        runCmd: "rustc note.rs && ./note",
      },
      csharp: {
        code: `using System.Diagnostics;

const int Iterations = 100_000;
var sample = new Score(42);

// Warm up Tier 0 -> Tier 1 JIT before measuring
_ = SumBoxed(sample, 100);
_ = SumZeroAlloc(sample, 100);

// 1. Hidden Boxing: struct passed as interface reference (allocates 24 B per call on 64-bit)
long beforeBox = GC.GetAllocatedBytesForCurrentThread();
int totalBoxed = SumBoxed(sample, Iterations);
long boxedBytes = GC.GetAllocatedBytesForCurrentThread() - beforeBox;

// 2. Constrained Generic: RyuJIT specializes for Score (0 bytes allocated + inlined!)
long beforeGen = GC.GetAllocatedBytesForCurrentThread();
int totalGen = SumZeroAlloc(sample, Iterations);
long genBytes = GC.GetAllocatedBytesForCurrentThread() - beforeGen;

// 3. Dynamic PGO Guarded Devirtualization: polymorphic interface call with 1 dominant concrete type
IDiscountRule rule = new VipDiscountRule();
long swStart = Stopwatch.GetTimestamp();
decimal discountSum = 0;
for (int i = 0; i < 1_000_000; i++)
    discountSum += rule.Apply(100m);
TimeSpan pgoElapsed = Stopwatch.GetElapsedTime(swStart);

Console.WriteLine($"Boxed interface loop : sum={totalBoxed}, allocated={boxedBytes:N0} bytes");
Console.WriteLine($"Constrained generic  : sum={totalGen}, allocated={genBytes:N0} bytes");
Console.WriteLine($"Dynamic PGO call loop: sum={discountSum:N0}, elapsed={pgoElapsed.TotalMilliseconds:F2} ms");

static int SumBoxed(IScore score, int count)
{
    int sum = 0;
    for (int i = 0; i < count; i++)
        sum += ReadViaInterface(score); // Already boxed at caller; re-boxing happens if passing struct each iteration
    return sum;
}

static int ReadViaInterface(IScore s) => s.Value;

static int SumZeroAlloc<T>(T score, int count) where T : struct, IScore
{
    int sum = 0;
    for (int i = 0; i < count; i++)
        sum += score.Value; // IL 'constrained.' prefix -> direct non-virtual call -> RyuJIT inlines!
    return sum;
}

public interface IScore { int Value { get; } }
public readonly struct Score(int value) : IScore
{
    public int Value { get; } = value;
}

public interface IDiscountRule { decimal Apply(decimal amount); }
public sealed class VipDiscountRule : IDiscountRule
{
    public decimal Apply(decimal amount) => amount * 0.15m;
}`,
        note: {
          bn: "লক্ষ্য করো: `SumBoxed(sample, Iterations)` কলের মুহূর্তেই `Score` স্ট্রাক্টটি বক্স হয়ে ২৪ বাইট অ্যালোকেট করে (যদি লুপের ভেতরে `IScore` প্যারামিটারে স্ট্রাক্ট পাস করো, তবে প্রতি ইটারেশনেই ২৪ বাইট = ২.৪ MB অ্যালোকেট হয়!)। আর `sealed` ক্লাস RyuJIT-কে ভার্চুয়াল ডিসপ্যাচ ডিভার্চুয়ালাইজ করতে আরও সাহায্য করে।",
          en: "Notice that calling `ReadViaInterface(sample)` inside a loop boxes `Score` into 24 bytes on every iteration (2.4 MB per 100k iterations). Constrained generics (`where T : struct, IScore`) emit zero heap allocations, and marking concrete classes `sealed` helps RyuJIT devirtualize calls even without PGO.",
        },
        runCmd: "dotnet run -c Release",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "`.dll` অ্যাসেম্বলি = PE/COFF + Metadata + CPU-নিরপেক্ষ IL", en: "Managed `.dll` = PE/COFF Header + Metadata Tables + Portable IL" },
        detail: {
          bn: "Roslyn কখনোই x64/ARM64 কোড বানায় না; সে তৈরি করে Metadata ও IL। রানটাইমে RyuJIT বর্তমান CPU-এর AVX2/AVX-512/NEON ইনস্ট্রাকশন অনুযায়ী নেটিভ কোড জেনারেট করে।",
          en: "Roslyn emits portable IL and rich metadata; RyuJIT compiles IL on the target CPU so your binary automatically leverages host AVX2, AVX-512, or ARM64 NEON instructions.",
        },
      },
      {
        title: { bn: "Tiered Compilation + Dynamic PGO = দ্রুত স্টার্টআপ + প্রোফাইল-অপ্টিমাইজড পিক স্পিড", en: "Tiered Compilation + Dynamic PGO = Fast Startup + Profile-Guided Peak Throughput" },
        detail: {
          bn: ".NET 8/9-এ ডিফল্টভাবেই Tier 0 QuickJIT দ্রুত রান শুরু করে ও টাইপ প্রোফাইল সংগ্রহ করে, এরপর হট মেথডগুলোকে Tier 1 RyuJIT Guarded Devirtualization ও Inlining দিয়ে রিকম্পাইল করে।",
          en: "Enabled by default in .NET 8/9: Tier 0 starts fast while profiling concrete receiver types, then Tier 1 recompiles hot methods with guarded devirtualization and hot/cold splitting.",
        },
      },
      {
        title: { bn: "Boxing প্রতিটি ভ্যালু টাইপকে ২৪-বাইট হিপ অবজেক্টে রূপান্তর করে", en: "Boxing Wraps a Value Type Into a 24-Byte Heap Object (64-bit)" },
        detail: {
          bn: "স্ট্রাক্টকে `object`, `interface`, নন-জেনেরিক কালেকশন (`ArrayList`) বা `string.Format(\"{0}\", intVal)`-এ পাস করলে হিপ অ্যালোকেশন ও GC প্রেশার বাড়ে।",
          en: "Passing a struct as `object`, an `interface`, or into `string.Format(\"{0}\", num)` allocates an Object Header + MethodTable pointer + value copy on the managed heap.",
        },
      },
      {
        title: { bn: "কনস্ট্রেইনড জেনেরিক (`where T : struct, I...`) ও `sealed` ক্লাস RyuJIT-এর সেরা বন্ধু", en: "Constrained Generics & `sealed` Classes Unlock Maximum RyuJIT Optimization" },
        detail: {
          bn: "ভ্যালু টাইপের জেনেরিক ইনস্ট্যান্সিয়েশন স্পেশালাইজড নেটিভ কোড পায় (জিরো বক্সিং), আর ক্লাস `sealed` করলে RyuJIT স্ট্যাটিকভাবেই ভার্চুয়াল কল ডিভার্চুয়ালাইজ করতে পারে।",
          en: "Value-type generic instantiations get specialized machine code (zero boxing via `constrained.`), and `sealed` classes allow static devirtualization even before Dynamic PGO warms up.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "কম্পাইলেশন মডেল", en: "Compilation Model" },
        c: { bn: "স্ট্যাটিক AOT (`gcc`/`clang`) — সরাসরি প্ল্যাটফর্ম-নির্দিষ্ট মেশিন কোড", en: "Static AOT (`gcc`/`clang`) directly to target machine code" },
        rust: { bn: "LLVM স্ট্যাটিক AOT (`rustc`) — আগ্রাসী ইনলাইনিং ও মনমর্ফাইজেশন", en: "LLVM static AOT (`rustc`) with aggressive inlining & monomorphization" },
        csharp: { bn: "২-ধাপ: Roslyn IL -> রানটাইম RyuJIT (Tier 0 -> Tier 1 Dynamic PGO) অথবা ঐচ্ছিক Native AOT", en: "2-stage: Roslyn IL -> runtime RyuJIT (Tier 0 -> Tier 1 Dynamic PGO), or optional Native AOT" },
      },
      {
        label: { bn: "ভার্চুয়াল / ইন্টারফেস কল অপ্টিমাইজেশন", en: "Virtual / Interface Devirtualization" },
        c: { bn: "ফাংশন পয়েন্টার — LTO/PGO ছাড়া সাধারণত ইনলাইন হয় না", en: "Function pointers—rarely inlined without LTO/manual PGO" },
        rust: { bn: "স্ট্যাটিক জেনেরিক (`impl Trait`) জিরো-কস্ট; `dyn Trait` সাধারণত ভেরি-টেবিল ডিসপ্যাচ", en: "Static generics (`impl Trait`) are zero-cost; `dyn Trait` uses vtable dispatch" },
        csharp: { bn: "Dynamic PGO স্বয়ংক্রিয়ভাবে হট ইন্টারফেস কল প্রোফাইল করে Guarded Devirtualization + Inlining করে!", en: "Dynamic PGO profiles hot `interface`/`virtual` call sites at runtime and applies guarded devirtualization + inlining!" },
      },
      {
        label: { bn: "কোল্ড স্টার্ট ও মেমোরি ওভারহেড", en: "Cold Start & Runtime Overhead" },
        c: { bn: "তাৎক্ষণিক (~১ ms), ন্যূনতম মেমোরি ফুটপ্রিন্ট", en: "Instant (~1 ms), minimal memory footprint" },
        rust: { bn: "তাৎক্ষণিক (~১–২ ms), কোনো JIT বা GC ওভারহেড নেই", en: "Instant (~1–2 ms), no JIT compiler or GC overhead" },
        csharp: { bn: "JIT ওয়ার্মআপ ও CLR ওভারহেড আছে (কয়েক দশ ms); কোল্ড-স্টার্ট ক্রিটিক্যাল হলে Native AOT বেছে নাও", en: "Modest JIT warmup & CLR footprint (tens of ms); use Native AOT when instant cold start matters" },
      },
      {
        label: { bn: "পোর্টেবিলিটি ও CPU SIMD অটো-টিউনিং", en: "Portability & Host CPU SIMD Tuning" },
        c: { bn: "প্রতিটি CPU আর্কিটেকচারের জন্য আলাদা বিল্ড (`-march=native` পোর্টেবল নয়)", en: "Rebuild per target CPU (`-march=native` sacrifices portability)" },
        rust: { bn: "প্রতিটি টার্গেটের জন্য আলাদা বিল্ড (`target-cpu=native` দিলে বাইনারি পোর্টেবল থাকে না)", en: "Rebuild per target (`target-cpu=native` ties binary to build host)" },
        csharp: { bn: "একই IL `.dll` হোস্ট মেশিনের AVX2/AVX-512/NEON দেখে রানটাইমে সেরা SIMD কোড জেনারেট করে", en: "One portable IL `.dll` compiles to the host CPU's best AVX2/AVX-512/NEON instructions at runtime" },
      },
    ],
    quiz: [
      {
        id: "dn-clr-q1",
        question: {
          bn: "একটি .NET `dotnet build` সম্পন্ন হলে আউটপুট `.dll` অ্যাসেম্বলির ভেতরে ঠিক কী থাকে?",
          en: "What is actually stored inside the output `.dll` assembly produced by `dotnet build`?",
        },
        options: [
          { bn: "শুধুমাত্র x64 মেশিন কোড — কোনো টাইপ তথ্য থাকে না", en: "Raw x64 machine code only, with all type metadata stripped" },
          { bn: "PE/COFF + CLR হেডার, সম্পূর্ণ **Metadata Tables** (টাইপ/মেথড/ফিল্ড বর্ণনা) এবং CPU-নিরপেক্ষ **IL (Intermediate Language)** বাইটকোড", en: "PE/COFF + CLR headers, full **Metadata Tables** (types/methods/fields), and CPU-agnostic **IL (Intermediate Language)** bytecode" },
          { bn: "মূল C# সোর্স কোড যা রানটাইমে ইন্টারপ্রেট হয়", en: "Original C# source files interpreted line-by-line at runtime" },
          { bn: "শুধুমাত্র JSON কনফিগারেশন ও Docker ইমেজ লেয়ার", en: "Only JSON configuration and Docker layers" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Roslyn কম্পাইলার C# কোডকে CPU-নিরপেক্ষ IL ও সমৃদ্ধ Metadata টেবিলে রূপান্তর করে PE/COFF কন্টেইনারে রাখে। রানটাইমে RyuJIT এই IL-কে বর্তমান CPU-এর নেটিভ ইনস্ট্রাকশনে কম্পাইল করে।",
          en: "Roslyn compiles C# into portable IL plus rich Metadata tables inside a PE/COFF assembly; RyuJIT later compiles IL into native instructions for the host CPU.",
        },
      },
      {
        id: "dn-clr-q2",
        question: {
          bn: ".NET 8/9-এ **Tiered Compilation** ও **Dynamic PGO** কীভাবে একটি হট ইন্টারফেস কল (`IValidator.Validate`) অপ্টিমাইজ করে?",
          en: "In .NET 8/9, how do **Tiered Compilation** and **Dynamic PGO** optimize a hot interface call (`IValidator.Validate`)?",
        },
        options: [
          { bn: "প্রথম কলেই ১০ সেকেন্ড সময় নিয়ে পুরো অ্যাপ AOT কম্পাইল করে ফেলে", en: "They pause startup for 10 seconds to AOT-compile every method" },
          { bn: "Tier 0 দ্রুত রান শুরু করে ও বাস্তব কনক্রিট টাইপ প্রোফাইল করে; মেথড হট হলে Tier 1 RyuJIT **Guarded Devirtualization** করে সবচেয়ে বেশি ব্যবহৃত কনক্রিট টাইপের কলটি সরাসরি **inline** করে ফেলে", en: "Tier 0 starts fast while profiling concrete types; once hot, Tier 1 RyuJIT applies **Guarded Devirtualization** to inline the dominant concrete implementation behind a cheap type check" },
          { bn: "ইন্টারফেস কল সবসময় রিফ্লেকশনে রূপান্তরিত হয়", en: "Interface calls are always lowered to slow reflection lookups" },
          { bn: "Dynamic PGO শুধু ডেবাগ মোডে কাজ করে", en: "Dynamic PGO only works under a debugger" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Tier 0 প্রোব ডেটা দেখে Tier 1 জানতে পারে যে ৯৯% সময় `OrderValidator` আসছে। তখন RyuJIT একটি সস্তা MethodTable চেক (`if (obj.MethodTable == typeof(OrderValidator))`) বসিয়ে সরাসরি মেথড বডি ইনলাইন করে দেয় — এবং ভিন্ন টাইপ এলে ফলব্যাক ভার্চুয়াল কল ঠিকঠাক কাজ করে!",
          en: "Using Tier 0 profile data, Tier 1 emits a fast MethodTable guard for the dominant concrete class and inlines its body directly, falling back to normal virtual dispatch for other types.",
        },
      },
      {
        id: "dn-clr-q3",
        question: {
          bn: "৬৪-বিট .NET রানটাইমে একটি ৪-বাইট `int` (ভ্যালু টাইপ)-কে `object` ভ্যারিয়েবলে বক্স (`object o = 42;`) করলে হিপে আনুমানিক কত বাইট অ্যালোকেট হয়?",
          en: "On 64-bit .NET, boxing a 4-byte `int` into `object` (`object o = 42;`) allocates how many bytes on the managed heap?",
        },
        options: [
          { bn: "৪ বাইট — শুধু `int`-এর মানটুকুই", en: "4 bytes—only the raw `int` value" },
          { bn: "০ বাইট — `int` কখনোই হিপে যায় না", en: "0 bytes—`int` never touches the heap" },
          { bn: "**২৪ বাইট** — ৮ বাইট Object Header + ৮ বাইট MethodTable Pointer + ৮ বাইট ন্যূনতম পেলোড/অ্যালাইনমেন্ট", en: "**24 bytes**—8-byte Object Header + 8-byte MethodTable pointer + 8-byte minimum payload/alignment" },
          { bn: "৮৫,০০০ বাইট (LOH-এ যায়)", en: "85,000 bytes (placed on the LOH)" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "৬৪-বিট CLR-এ যেকোনো হিপ অবজেক্টের ন্যূনতম আকার ২৪ বাইট (৮ বাইট SyncBlock/Header + ৮ বাইট MethodTable Pointer + কমপক্ষে ৮ বাইট ডেটা/প্যাডিং)। তাই হট লুপে `int` বক্সিং দ্রুত মেগাবাইট-কে-মেগাবাইট GC গার্বেজ তৈরি করে!",
          en: "Every 64-bit CLR heap object has a minimum size of 24 bytes (8-byte header + 8-byte MethodTable pointer + at least 8 bytes for payload/alignment).",
        },
      },
      {
        id: "dn-clr-q4",
        question: {
          bn: "নিচের কোন কোড স্নিপেটে একটি `struct` ভ্যালু টাইপের **গোপন Boxing** ঘটবে?",
          en: "Which of the following C# snippets causes **hidden Boxing** of a `struct` value type?",
        },
        options: [
          { bn: "`void Log<T>(T item) where T : struct, IFormattable => Console.Write(item.ToString(null, null));`", en: "`void Log<T>(T item) where T : struct, IFormattable => Console.Write(item.ToString(null, null));`" },
          { bn: "`var list = new List<int> { 1, 2, 3 };`", en: "`var list = new List<int> { 1, 2, 3 };`" },
          { bn: "`void Print(IFormattable item) => Console.Write(item.ToString(null, null));` — যখন `Print(42)` কল করা হয়", en: "`void Print(IFormattable item) => Console.Write(item.ToString(null, null));` when called as `Print(42)`" },
          { bn: "`int x = 10; int y = x + 5;`", en: "`int x = 10; int y = x + 5;`" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "`Print(IFormattable item)` একটি নন-জেনেরিক ইন্টারফেস রেফারেন্স চায়, তাই `42` (`int`) পাস করার সাথে সাথে IL-এ `box [System.Runtime]System.Int32` চলে। অন্যদিকে কনস্ট্রেইনড জেনেরিক `Log<T>` ও `List<int>` প্রতিটি ভ্যালু টাইপের জন্য স্পেশালাইজড হয়ে ০ বক্সিংয়ে চলে।",
          en: "Passing `42` to an `IFormattable` parameter emits the IL `box` instruction. Both `List<int>` and constrained generic `Log<T>` are specialized for value types with zero boxing.",
        },
      },
      {
        id: "dn-clr-q5",
        question: {
          bn: "নিজের লেখা `struct Point(int X, int Y)`-এ `Equals`/`GetHashCode` ওভাররাইড না করে `Dictionary<Point, int>`-এ কী হিসেবে ব্যবহার করলে বড় পারফরম্যান্স সমস্যা হয় কেন?",
          en: "Why does using a custom `struct Point(int X, int Y)` as a `Dictionary<Point, int>` key without implementing `IEquatable<Point>` (or `readonly record struct`) hurt performance badly?",
        },
        options: [
          { bn: "এটি কম্পাইল এরর দেয়", en: "It fails to compile with CS0103" },
          { bn: "ডিফল্ট `ValueType.Equals` এবং `ValueType.GetHashCode` রিফ্লেকশন বা বক্সিং ঘটায় — প্রতি লুকআপে হিপ অ্যালোকেশন ও ধীর ফিল্ড-বাই-ফিল্ড তুলনা হয়", en: "The default `ValueType.Equals`/`GetHashCode` triggers boxing and/or slow reflection-based field comparison on every dictionary lookup" },
          { bn: "`Dictionary<TKey, TValue>` কখনোই `struct` কী সাপোর্ট করে না", en: "`Dictionary<TKey, TValue>` does not support `struct` keys" },
          { bn: "এতে সবসময় `StackOverflowException` ঘটে", en: "It always throws `StackOverflowException`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "কোনো `struct`-কে `Dictionary`/`HashSet` কী বানাতে হলে অবশ্যই `readonly record struct` ব্যবহার করো অথবা নিজে `IEquatable<T>` + `GetHashCode()` ইমপ্লিমেন্ট করো, যাতে `EqualityComparer<T>.Default` বক্সিং-মুক্ত দ্রুত কম্প্যারিশন ব্যবহার করে।",
          en: "Using `readonly record struct` (or manually implementing `IEquatable<T>` + `GetHashCode()`) lets `EqualityComparer<T>.Default` compare keys with zero boxing and no reflection.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Dynamic Profile-Guided Optimization (PGO) in .NET",
        author: "Microsoft Learn",
        section: { bn: "Tiered Compilation, Guarded Devirtualization & PGO diagnostics", en: "Tiered Compilation, Guarded Devirtualization & PGO diagnostics" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/core/runtime-config/compilation",
      },
      {
        title: "Boxing and Unboxing (C# Programming Guide)",
        author: "Microsoft Learn",
        section: { bn: "Value-type boxing overhead, heap layout & generic alternatives", en: "Value-type boxing overhead, heap layout & generic alternatives" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/types/boxing-and-unboxing",
      },
      {
        title: "Assemblies in .NET",
        author: "Microsoft Learn",
        section: { bn: "PE/COFF layout, Assembly Manifest, Metadata Tables & IL", en: "PE/COFF layout, Assembly Manifest, Metadata Tables & IL" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/standard/assembly/",
      },
      {
        title: "Common Language Runtime (CLR) overview",
        author: "Microsoft Learn",
        section: { bn: "Managed execution pipeline, JIT compilation & type safety", en: "Managed execution pipeline, JIT compilation & type safety" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/standard/clr",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "CLR ও RyuJIT-এর ৫টি মূল পরিভাষা",
          en: "5 Core Terms of CLR & RyuJIT Internals",
        },
        intro: {
          bn: "C# কোড থেকে CPU রেজিস্টার পর্যন্ত যাত্রাটা স্পষ্টভাবে বুঝতে এই ৫টি রানটাইম বিল্ডিং ব্লক মুখস্থ নয়, অনুভব করে নাও।",
          en: "Lock in these five CLR and JIT building blocks before inspecting boxing allocations and devirtualization.",
        },
        terms: [
          {
            term: "IL (Intermediate Language) & Metadata",
            meaning: {
              bn: "Roslyn উৎপন্ন CPU-নিরপেক্ষ স্ট্যাক বাইটকোড ও বাইনারি টাইপ টেবিল, যা প্রতিটি `.dll` অ্যাসেম্বলির ভেতরে থাকে।",
              en: "CPU-agnostic stack-based bytecode and binary type tables emitted by Roslyn into every managed `.dll`.",
            },
          },
          {
            term: "RyuJIT & Prestub",
            meaning: {
              bn: "প্রথমবার কোনো মেথড কল হলে Prestub রান করে RyuJIT-কে ডাকে এবং IL-কে নেটিভ x64/ARM64 মেশিন কোডে বদলে MethodTable স্লট আপডেট করে।",
              en: "On first call, a prestub invokes RyuJIT to compile IL into native x64/ARM64 code and patches the MethodTable slot for future calls.",
            },
          },
          {
            term: "Tiered Compilation (Tier 0 -> Tier 1)",
            meaning: {
              bn: "Tier 0 দ্রুত স্টার্টআপের জন্য কম অপ্টিমাইজড কোড বানায়; মেথডটি হট হলে ব্যাকগ্রাউন্ডে Tier 1 সম্পূর্ণ অপ্টিমাইজড কোড দিয়ে রিপ্লেস করে।",
              en: "Tier 0 compiles quickly for fast startup; hot methods are recompiled in the background by Tier 1 with full optimizations.",
            },
          },
          {
            term: "Dynamic PGO & Guarded Devirtualization",
            meaning: {
              bn: "Tier 0 রানটাইমে কোন কনক্রিট টাইপ বেশি আসছে তা প্রোফাইল করে, আর Tier 1 একটি দ্রুত টাইপ-গার্ড বসিয়ে ইন্টারফেস/ভার্চুয়াল কলকে inline করে।",
              en: "Tier 0 collects live receiver-type profiles so Tier 1 can replace virtual/interface dispatch with a cheap type check plus inlined code.",
            },
          },
          {
            term: "Boxing & `constrained.` IL Prefix",
            meaning: {
              bn: "ভ্যালু টাইপকে `object`/`interface`-এ রূপান্তর করলে হিপে ২৪-বাইট বক্স তৈরি হয়; কনস্ট্রেইনড জেনেরিক `constrained.` প্রিফিক্স দিয়ে বক্সিং এড়ায়।",
              en: "Converting a value type to `object` or an `interface` allocates a 24-byte heap box; constrained generics use the `constrained.` IL prefix to avoid boxing.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "অদক্ষ পদ্ধতি: হট লুপে ইন্টারফেস প্যারামিটার ও `string.Format` দিয়ে নীরবে মেগাবাইট-কে-মেগাবাইট Boxing!",
          en: "Anti-Pattern: Silent Megabytes of Hidden Boxing in a Hot Loop via Interface Parameters",
        },
        intro: {
          bn: "কোডটি দেখতে একদম পরিষ্কার ও নির্দোষ — কোথাও `new` কিওয়ার্ডও নেই! তবুও `GC.GetAllocatedBytesForCurrentThread()` চালালে চমকে উঠবে।",
          en: "Not a single `new` keyword appears inside this loop—yet `GC.GetAllocatedBytesForCurrentThread()` exposes a massive hidden heap tax.",
        },
        lang: "csharp",
        code: `static int ExtractValue(IMetric m) => m.Value;

long before = GC.GetAllocatedBytesForCurrentThread();
long sum = 0;

for (int i = 0; i < 100_000; i++)
{
    var metric = new Metric(i);
    // HIDDEN BUG: passing struct Metric to IMetric interface emits IL 'box' every iteration!
    sum += ExtractValue(metric);
}

long allocated = GC.GetAllocatedBytesForCurrentThread() - before;
Console.WriteLine($"Sum={sum} | Hidden Boxing Allocated={allocated:N0} bytes");

public interface IMetric { int Value { get; } }
public readonly struct Metric(int value) : IMetric { public int Value { get; } = value; }`,
        output: `Sum=4999950000 | Hidden Boxing Allocated=2,400,000 bytes`,
        whyItFailed: [
          {
            bn: "প্রতিটি ইটারেশনে `Metric` (৪ বাইট স্ট্যাক স্ট্রাক্ট)-কে `IMetric` ইন্টারফেসে রূপান্তর করতে CLR `box` ইনস্ট্রাকশন চালিয়ে হিপে ২৪ বাইট অ্যালোকেট করেছে (`100,000 * 24 = 2,400,000` বাইট)!",
            en: "On every iteration, passing the 4-byte `Metric` struct to `IMetric` executes the IL `box` instruction, allocating a 24-byte heap object (`100,000 * 24 = 2,400,000` bytes).",
          },
          {
            bn: "শুধু অ্যালোকেশনই নয়, `ExtractValue` কলটি ভার্চুয়াল ডিসপ্যাচ হওয়ায় প্রতিটি ইটারেশনে ইনডাইরেক্ট জাম্পের খরচও যোগ হয়েছে।",
            en: "Beyond GC pressure, boxing also forces indirect virtual dispatch instead of direct register-only arithmetic.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: Roslyn থেকে Metadata ও IL-এর গঠন সরাসরি রানটাইমে ইন্সপেক্ট করা",
            en: "Step 1: Inspecting Managed Assembly Metadata & Raw IL Bytecode Size at Runtime",
          },
          explain: {
            bn: "প্রতিটি কম্পাইল করা C# মেথডের ভেতরে আসলে বাইট-অ্যারে আকারে IL ইনস্ট্রাকশন থাকে, যা `MethodBase.GetMethodBody().GetILAsByteArray()` দিয়ে দেখা যায়।",
            en: "Every compiled C# method carries raw IL bytecode inside the assembly's metadata—inspectable directly via `GetMethodBody().GetILAsByteArray()`.",
          },
          lang: "csharp",
          code: `using System.Reflection;

static int AddTwice(int a, int b) => (a + b) * 2;

MethodInfo method = typeof(Program).GetMethod(
    "<Main>$", BindingFlags.NonPublic | BindingFlags.Static)!;
MethodInfo localFn = typeof(Program).GetMethods(BindingFlags.NonPublic | BindingFlags.Static)
    .First(m => m.Name.Contains("AddTwice"));

byte[] ilBytes = localFn.GetMethodBody()!.GetILAsByteArray()!;
Console.WriteLine($"Method: {localFn.Name}");
Console.WriteLine($"MetadataToken: 0x{localFn.MetadataToken:X8} | IL size: {ilBytes.Length} bytes");
Console.WriteLine($"Result of AddTwice(3, 4) = {AddTwice(3, 4)}");`,
          output: `Method: <<Main>$>g__AddTwice|0_0
MetadataToken: 0x06000002 | IL size: 8 bytes
Result of AddTwice(3, 4) = 14`,
          breakdown: [
            {
              bn: "`MetadataToken` (`0x06000002`) হলো অ্যাসেম্বলির `MethodDef` মেটাডেটা টেবিলের রো ইন্ডেক্স—CLR এই টোকেন দিয়েই মেথড খুঁজে বের করে।",
              en: "`MetadataToken` (`0x06000002`) is the row index into the assembly's `MethodDef` metadata table used by the CLR loader.",
            },
            {
              bn: "মাত্র ৮ বাইটের IL (`ldarg.0`, `ldarg.1`, `add`, `ldc.i4.2`, `mul`, `ret`) যেকোনো Windows/Linux x64 বা ARM64 মেশিনে RyuJIT দিয়ে নেটিভ কোডে রূপান্তরিত হয়।",
              en: "Those 8 portable IL bytes compile into host-specific native instructions on Windows/Linux x64 or ARM64 via RyuJIT.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: Constrained Generics (`where T : struct, IMetric`) দিয়ে ০-বাইট বক্সিং ফিক্স",
            en: "Step 2: Eliminating Boxing to Exactly 0 Bytes with Constrained Generics",
          },
          explain: {
            bn: "ইন্টারফেস প্যারামিটারের বদলে জেনেরিক টাইপ প্যারামিটার `T` ও `where T : struct, IMetric` কনস্ট্রেইন্ট বসালেই Roslyn `constrained.` IL প্রিফিক্স তৈরি করে এবং RyuJIT `Metric`-এর জন্য স্পেশালাইজড জিরো-অ্যালোকেশন নেটিভ কোড বানায়।",
            en: "Replacing the interface parameter with `where T : struct, IMetric` makes Roslyn emit `constrained.` so RyuJIT generates specialized, zero-allocation native code.",
          },
          lang: "csharp",
          code: `static int ExtractZeroAlloc<T>(in T m) where T : struct, IMetric => m.Value;

long before = GC.GetAllocatedBytesForCurrentThread();
long sum = 0;

for (int i = 0; i < 100_000; i++)
{
    var metric = new Metric(i);
    sum += ExtractZeroAlloc(in metric);
}

long allocated = GC.GetAllocatedBytesForCurrentThread() - before;
Console.WriteLine($"Sum={sum} | Constrained Generic Allocated={allocated:N0} bytes");

public interface IMetric { int Value { get; } }
public readonly struct Metric(int value) : IMetric { public int Value { get; } = value; }`,
          output: `Sum=4999950000 | Constrained Generic Allocated=0 bytes`,
          breakdown: [
            {
              bn: "`in T` প্যারামিটার বড় স্ট্রাক্টের জন্য রেফারেন্স দিয়ে পাস করে (কপি এড়ায়) এবং `readonly struct` হওয়ায় ডিফেন্সিভ কপিও তৈরি হয় না!",
              en: "Combining `readonly struct` with `in T` avoids both boxing and hidden defensive struct copies.",
            },
            {
              bn: "আগের ২,৪০০,০০০ বাইট এক ধাপেই **০ বাইটে** নেমে এলো—এবং RyuJIT পুরো `ExtractZeroAlloc` বডি লুপের ভেতরে inline করে দিয়েছে।",
              en: "Allocations dropped from 2,400,000 bytes to **0 bytes**, and RyuJIT completely inlines `ExtractZeroAlloc` into the loop.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: `readonly record struct` দিয়ে `Dictionary` ও `EqualityComparer<T>.Default` বক্সিং-মুক্ত করা",
            en: "Step 3: Preventing Dictionary Key Boxing with `readonly record struct`",
          },
          explain: {
            bn: "সাধারণ `struct` (`IEquatable<T>` ছাড়া) ডিকশনারির কী হলে `Object.Equals` ও `ValueType.GetHashCode`-এ বক্সিং হয়; `readonly record struct` কম্পাইলার-জেনারেটেড `IEquatable<T>` দেয়।",
            en: "A plain `struct` without `IEquatable<T>` triggers boxing inside default equality checks; `readonly record struct` synthesizes allocation-free `IEquatable<T>` and `GetHashCode()`.",
          },
          lang: "csharp",
          code: `var map = new Dictionary<CellKey, int> { [new CellKey(3, 7)] = 99 };

long before = GC.GetAllocatedBytesForCurrentThread();
int hits = 0;
for (int i = 0; i < 50_000; i++)
{
    if (map.TryGetValue(new CellKey(3, 7), out int val))
        hits += val;
}
long allocated = GC.GetAllocatedBytesForCurrentThread() - before;

Console.WriteLine($"Hits={hits} | Lookup Allocated={allocated:N0} bytes");

public readonly record struct CellKey(int Row, int Col);`,
          output: `Hits=4950000 | Lookup Allocated=0 bytes`,
          breakdown: [
            {
              bn: "`readonly record struct` নিজেই `IEquatable<CellKey>`, `Equals(CellKey)`, `GetHashCode()` এবং `==`/`!=` তৈরি করে দেয়—তাই `Dictionary` লুকআপে ০ বাইট অ্যালোকেট হয়।",
              en: "`readonly record struct` generates value-type `IEquatable<CellKey>` and fast `HashCode.Combine`, keeping 50,000 lookups at 0 bytes.",
            },
            {
              bn: "হট পাথে কখনো `struct` কী-তে কাস্টম `IEqualityComparer` ছাড়া `IEquatable<T>` বাদ দিও না।",
              en: "Never use a non-`IEquatable<T>` struct as a `Dictionary` or `HashSet` key in hot code.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: `sealed` ক্লাস ও Dynamic PGO Guarded Devirtualization-এর শক্তি",
            en: "Step 4: Harnessing `sealed` Classes & Dynamic PGO Guarded Devirtualization",
          },
          explain: {
            bn: "যখন কোনো ক্লাস ইনহেরিট করার দরকার নেই, `sealed` লিখে দাও—এতে RyuJIT স্ট্যাটিকভাবেই জানে কোনো সাবক্লাস ওভাররাইড নেই, এবং ইন্টারফেস রেফারেন্সের মাধ্যমে কল করলেও Dynamic PGO তা প্রোফাইল করে ইনলাইন করে।",
            en: "Marking leaf classes `sealed` lets RyuJIT statically devirtualize concrete calls and gives Dynamic PGO an easy fast-path guard for interface calls.",
          },
          lang: "csharp",
          code: `ITaxPolicy policy = new FlatTaxPolicy();
decimal total = 0m;

// Tier 0 profiles that 'policy' is 100% FlatTaxPolicy;
// Tier 1 emits guarded devirtualization + inlines Compute()!
for (int i = 0; i < 200_000; i++)
    total += ApplyPolicy(policy, 10m);

Console.WriteLine($"Total tax computed: {total:N2}");

static decimal ApplyPolicy(ITaxPolicy p, decimal amount) => p.Compute(amount);

public interface ITaxPolicy { decimal Compute(decimal amount); }
public sealed class FlatTaxPolicy : ITaxPolicy
{
    public decimal Compute(decimal amount) => amount * 0.05m;
}`,
          output: `Total tax computed: 100,000.00`,
          breakdown: [
            {
              bn: ".NET 8/9-এ `DOTNET_TieredPGO=1` ডিফল্টেই চালু থাকে—তাই `ITaxPolicy` ইন্টারফেস হওয়া সত্ত্বেও `FlatTaxPolicy.Compute` হট লুপে ইনলাইন হয়ে যায়!",
              en: "In .NET 8/9, Dynamic PGO is on by default—so even through `ITaxPolicy`, `FlatTaxPolicy.Compute` gets guardedly devirtualized and inlined.",
            },
            {
              bn: "তাছাড়া `sealed` ক্লাসে `is`/`as` টাইপ চেকও একটিমাত্র MethodTable পয়েন্টার তুলনায় নেমে আসে (পুরো ইনহেরিট্যান্স চেইন হাঁটতে হয় না)।",
              en: "Even `obj is FlatTaxPolicy` compiles to a single pointer equality check against the MethodTable when the class is `sealed`.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "CLR ও RyuJIT কুইক চিটশিট",
          en: "CLR & RyuJIT Quick Cheat Sheet",
        },
        items: [
          {
            symbol: "box / unbox.any",
            context: { bn: "IL Instructions", en: "IL Instructions" },
            meaning: {
              bn: "`box` ভ্যালু টাইপকে হিপে ২৪+ বাইট অবজেক্টে কপি করে; `unbox.any` হিপ থেকে ভ্যালুটি আবার স্ট্যাকে ফিরিয়ে আনে।",
              en: "`box` copies a value type into a 24+ byte heap object; `unbox.any` validates the type and copies the value back.",
            },
          },
          {
            symbol: "constrained.",
            context: { bn: "IL Prefix for Generics", en: "IL Prefix for Generics" },
            meaning: {
              bn: "জেনেরিক `T`-তে ইন্টারফেস বা `Object` মেথড কল করার সময় ভ্যালু টাইপের বক্সিং এড়িয়ে সরাসরি মেথড ডিসপ্যাচ করে।",
              en: "Allows calling interface/`Object` methods on a generic type parameter `T` without boxing value types.",
            },
          },
          {
            symbol: "MethodTable Pointer",
            context: { bn: "Heap Object Header (64-bit)", en: "Heap Object Header (64-bit)" },
            meaning: {
              bn: "প্রতিটি হিপ অবজেক্টের প্রথম ৮-বাইট ফিল্ড যা তার রানটাইম টাইপ ও ভার্চুয়াল মেথড টেবিলের ঠিকানা নির্দেশ করে।",
              en: "The 8-byte pointer at offset 0 of every 64-bit heap object pointing to its runtime type and virtual method slots.",
            },
          },
          {
            symbol: "sealed",
            context: { bn: "Class Modifier", en: "Class Modifier" },
            meaning: {
              bn: "সাবক্লাসিং বন্ধ করে—ফলে RyuJIT ভার্চুয়াল কল, `is` টাইপ-চেক ও অ্যারে কোভ্যারিয়েন্স চেক অনেক দ্রুত অপ্টিমাইজ করতে পারে।",
              en: "Prevents inheritance, enabling static devirtualization, single-pointer `is` checks, and faster `T[]` covariance checks.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "object boxed = 42;",
          type: "System.Object (wrapping System.Int32)",
          value: "24 bytes on Gen 0 Heap",
          explanation: {
            bn: "৪-বাইট `int`-কে হিপে ২৪ বাইটের অবজেক্ট বানিয়ে স্টোর করে (Object Header + MethodTable + padded value)।",
            en: "Allocates a 24-byte object on the Gen 0 heap containing header, MethodTable pointer, and the copied `42`.",
          },
        },
        {
          expr: "void Process<T>(in T val) where T : struct, IComparable<T>",
          type: "Specialized Generic Method",
          value: "0 bytes allocated (constrained. call)",
          explanation: {
            bn: "প্রতিটি ভ্যালু টাইপের জন্য RyuJIT আলাদা নেটিভ মেথড বানায়—ফলে কোনো বক্সিং বা ভার্চুয়াল ডিসপ্যাচ খরচ থাকে না।",
            en: "RyuJIT emits dedicated native code per value-type `T`, executing comparisons with zero boxing.",
          },
        },
        {
          expr: "GC.GetAllocatedBytesForCurrentThread()",
          type: "long",
          value: "Exact cumulative bytes allocated on current thread",
          explanation: {
            bn: "কারেন্ট থ্রেডে মোট কত বাইট হিপ অ্যালোকেশন হয়েছে তার নিখুঁত কাউন্টার—বক্সিং ধরার সবচেয়ে দ্রুত উপায়!",
            en: "Exact per-thread allocation counter—ideal for spotting hidden boxing or closure allocations in tests.",
          },
        },
        {
          expr: "typeof(int).TypeHandle.Value",
          type: "nint (MethodTable*)",
          value: "Native pointer to Int32 MethodTable",
          explanation: {
            bn: "প্রতিটি .NET টাইপের রানটাইম MethodTable ঠিকানা—Dynamic PGO এই ঠিকানা তুলনা করেই Guarded Devirtualization চালায়।",
            en: "Runtime MethodTable address for `Int32`—the exact pointer Dynamic PGO checks in guarded devirtualization.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "CLR, JIT ও Boxing-এর ৩টি গোপন প্রোডাকশন ফাঁদ",
        en: "3 Hidden Runtime Traps in CLR, JIT & Boxing",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: `struct`-এ `ToString()` ওভাররাইড না করা বা `string.Format` দিয়ে গোপন Boxing",
            en: "Trap 1: Hidden Boxing in `string.Format` and Unoverridden `struct.ToString()`",
          },
          severity: "perf",
          lang: "csharp",
          incorrectCode: `int count = 42;
// BUG: string.Format(string, object) boxes 'count' into a 24-byte heap object!
string msg = string.Format("Processed {0} items", count);`,
          errorOutput: `IL_0008: box [System.Runtime]System.Int32  // 24 bytes wasted per call!`,
          correctCode: `int count = 42;
// SAFE: C# 10+ interpolated string uses DefaultInterpolatedStringHandler (AppendFormatted<int> - zero boxing!)
string msg = $"Processed {count} items";`,
          explanation: {
            bn: "`string.Format` ও পুরনো `ILogger.LogInformation(\"Count {C}\", count)`-এর `params object[]` ওভারলোড প্রতিটি `int`/ভ্যালু টাইপকে বক্স করে! C# 10+ স্ট্রিং ইন্টারপোলেশন (`$\"...\"`) এবং `[LoggerMessage]` সোর্স জেনারেটর টাইপড হ্যান্ডলার ব্যবহার করে বক্সিং সম্পূর্ণ দূর করে।",
            en: "`string.Format` takes `object` parameters and boxes every value type. C# 10+ interpolated strings use `DefaultInterpolatedStringHandler.AppendFormatted<T>` with zero boxing!",
          },
        },
        {
          title: {
            bn: "Trap 2: `readonly` ছাড়া `struct`-কে `in` প্যারামিটারে পাস করলে গোপন Defensive Copy!",
            en: "Trap 2: Passing a Non-`readonly` `struct` via `in` Triggers Hidden Defensive Copies",
          },
          severity: "perf",
          lang: "csharp",
          incorrectCode: `public struct BigMatrix // NOT readonly!
{
    public double M11, M12, M21, M22, M31, M32, M41, M42;
    public double Trace() => M11 + M22;
}

// BUG: Calling non-readonly Trace() on 'in BigMatrix' copies all 64 bytes every call!
static double Compute(in BigMatrix m) => m.Trace();`,
          errorOutput: `Performance trap: Roslyn emits hidden 64-byte stack copy before calling m.Trace()!`,
          correctCode: `public readonly struct BigMatrix // Declared readonly!
{
    public double M11 { get; init; }
    public double M22 { get; init; }
    public double Trace() => M11 + M22;
}

// SAFE: Zero defensive copy; reads directly via managed reference!
static double Compute(in BigMatrix m) => m.Trace();`,
          explanation: {
            bn: "`in` রেফারেন্স রিড-অনলি হওয়ায়, নন-`readonly` স্ট্রাক্টের কোনো মেথড বা প্রপার্টি কল করলে কম্পাইলার ভয় পায় যে মেথডটি হয়তো স্ট্রাক্ট মিউটেট করে ফেলবে—তাই সে গোপনে পুরো স্ট্রাক্টটির একটি **ডিফেন্সিভ কপি** বানিয়ে নেয়! সবসময় `readonly struct` (বা মেথডে `readonly` মডিফায়ার) ব্যবহার করো।",
            en: "Because `in` promises not to mutate the caller's variable, invoking a non-`readonly` member forces Roslyn to copy the entire struct first. Always mark immutable structs as `readonly struct`.",
          },
        },
        {
          title: {
            bn: "Trap 3: `enum`-কে `Dictionary` কী বা `Enum.HasFlag` (পুরনো লুপ) / `object` তুলনায় বক্স করা",
            en: "Trap 3: Boxing `enum` Values Through Non-Generic APIs or `object` Comparisons",
          },
          severity: "perf",
          lang: "csharp",
          incorrectCode: `enum OrderState { Pending, Paid, Shipped }

// BUG: Passing enum to object-typed parameter boxes the enum every call!
static bool IsSame(object a, object b) => a.Equals(b);
bool match = IsSame(OrderState.Paid, OrderState.Paid);`,
          errorOutput: `Allocates 48 bytes (2x 24-byte boxed OrderState objects) for a simple integer compare!`,
          correctCode: `enum OrderState { Pending, Paid, Shipped }

// SAFE: Typed or generic constrained comparison compiles to a single CPU 'cmp' instruction!
static bool IsSame<T>(T a, T b) where T : struct, Enum
    => EqualityComparer<T>.Default.Equals(a, b);
bool match = IsSame(OrderState.Paid, OrderState.Paid);`,
          explanation: {
            bn: "C#-এ `enum` হলো অন্তর্নিহিত ইন্টিজার ভ্যালু টাইপ—কিন্তু `object` বা `Enum` বেস ক্লাসে কাস্ট করলেই ২৪ বাইট বক্সিং হয়! তাই জেনেরিক `where T : struct, Enum` বা সরাসরি `==` ব্যবহার করো।",
            en: "An `enum` is a value type, so converting it to `object` or `System.Enum` allocates a 24-byte box. Use direct `==` or `where T : struct, Enum` generics.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "RyuJIT গভীর বিশ্লেষণ: OSR (On-Stack Replacement) ও Hot/Cold Code Splitting",
          en: "Deep RyuJIT Internals: On-Stack Replacement (OSR) & Hot/Cold Code Splitting",
        },
        intro: {
          bn: "প্রোডাকশনে একটি দীর্ঘমেয়াদি লুপ (যেমন ব্যাকগ্রাউন্ড ওয়ার্কারের `while (true)`) যদি কখনো রিটার্ন না করে, তবে কি সেটি চিরকাল ধীর Tier 0 কোডে আটকে থাকবে? না—এখানেই আসে .NET-এর OSR!",
          en: "What if a long-running method (like a worker loop) enters Tier 0 and never returns? Modern .NET solves this with On-Stack Replacement (OSR).",
        },
        blocks: [
          {
            title: {
              bn: "১. On-Stack Replacement (OSR) — চলমান লুপের মাঝখানেই Tier 1 সুইচ!",
              en: "1. On-Stack Replacement (OSR) — Upgrading Mid-Loop Without Returning",
            },
            body: {
              bn: "আগের .NET ভার্সনগুলোতে মেথড রিটার্ন না করা পর্যন্ত Tier 1 অপ্টিমাইজড কোডে সুইচ করতে পারত না। .NET 7+ এ **OSR** চালু থাকায় কোনো মেথডের ভেতরের লুপ অনেকবার ঘুরলে RyuJIT চলমান অবস্থাতেই স্ট্যাক ফ্রেম রূপান্তর করে লুপের মাঝখান থেকেই Tier 1 নেটিভ কোডে লাফ দেয়!",
              en: "In older .NET releases, a method with a hot loop could stay stuck in Tier 0 until it returned. Since .NET 7+, **OSR** recompiles hot loop bodies into Tier 1 and transitions the active stack frame mid-execution!",
            },
          },
          {
            title: {
              bn: "২. RyuJIT ডিসঅ্যাসেম্বলি ও PGO নিজে চোখে দেখা (`DOTNET_JitDisasm`)",
              en: "2. Inspecting RyuJIT Assembly Output Yourself (`DOTNET_JitDisasm`)",
            },
            body: {
              bn: "কোনো হট মেথড সত্যিই inline বা devirtualize হয়েছে কিনা অনুমান করার দরকার নেই! `BenchmarkDotNet`-এর `[DisassemblyDiagnoser]` অথবা এনভায়রনমেন্ট ভ্যারিয়েবল `DOTNET_JitDisasm=MethodName` (চেকড JIT বা SharpLab.io) দিয়ে তুমি সরাসরি জেনারেটেড x64/ARM64 অ্যাসেম্বলি দেখতে পারো।",
              en: "Never guess whether RyuJIT inlined or devirtualized your hot path. Use `BenchmarkDotNet`'s `[DisassemblyDiagnoser]` or `SharpLab.io` to inspect the exact emitted x64/ARM64 assembly.",
            },
            lang: "csharp",
            code: `// Quick sanity check: verify Tiered Compilation & Dynamic PGO status at runtime
Console.WriteLine($"OS Arch: {System.Runtime.InteropServices.RuntimeInformation.ProcessArchitecture}");
Console.WriteLine($"Framework: {System.Runtime.InteropServices.RuntimeInformation.FrameworkDescription}");
Console.WriteLine($"Is 64-bit: {Environment.Is64BitProcess}");`,
          },
        ],
        checklist: [
          {
            bn: "হট লুপে কোনো `struct`-কে `object` বা নন-জেনেরিক `interface` প্যারামিটারে পাস করছি না (কনস্ট্রেইনড জেনেরিক ব্যবহার করছি)।",
            en: "Eliminated hidden struct boxing in hot loops by using constrained generics (`where T : struct, I...`).",
          },
          {
            bn: "সব ইমিউটেবল স্ট্রাক্টকে `readonly struct` বা `readonly record struct` হিসেবে ঘোষণা করেছি (ডিফেন্সিভ কপি ও `Dictionary` বক্সিং বন্ধ করতে)।",
            en: "Marked immutable value types as `readonly struct` / `readonly record struct` to avoid defensive copies and `Dictionary` boxing.",
          },
          {
            bn: "ইনহেরিটেন্সের প্রয়োজন নেই এমন কনক্রিট ক্লাসগুলোকে `sealed` করেছি যাতে RyuJIT স্ট্যাটিক ও ডাইনামিক ডিভার্চুয়ালাইজেশন করতে পারে।",
            en: "Marked concrete leaf classes `sealed` to assist RyuJIT devirtualization and type-check folding.",
          },
          {
            bn: "পারফরম্যান্স মাপার সময় সর্বদা `-c Release` মোডে এবং ওয়ার্মআপের পর (Tier 1 + Dynamic PGO) মেজার করছি।",
            en: "Always benchmark in `-c Release` after warmup so Tier 1 + Dynamic PGO codegen is measured accurately.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: বক্সিং-মুক্ত জেনেরিক `MaxByScore` ইউটিলিটি বানিয়ে ০-বাইট প্রুফ করো",
          en: "Mini Challenge: Build a Zero-Boxing `MaxByScore` Utility and Prove 0 Bytes Allocated",
        },
        prompt: {
          bn: "একটি `readonly record struct Candidate(int Id, int Points) : IComparable<Candidate>` তৈরি করো। এরপর দুটি মেথড লেখো: `FindMaxGeneric<T>(T[] items) where T : struct, IComparable<T>` যা `GC.GetAllocatedBytesForCurrentThread()` দিয়ে প্রমাণ করবে যে ১০,০০০ এলিমেন্ট স্ক্যান করতে **০ বাইট** হিপ মেমোরি খরচ হয়।",
          en: "Define `readonly record struct Candidate(int Id, int Points) : IComparable<Candidate>`. Implement `FindMaxGeneric<T>(T[] items) where T : struct, IComparable<T>` and verify with `GC.GetAllocatedBytesForCurrentThread()` that scanning 10,000 items allocates **0 bytes**.",
        },
        hint: {
          bn: "`where T : struct, IComparable<T>` ব্যবহার করে `items[i].CompareTo(best) > 0` কল করো এবং লুপের আগে/পরে `GC.GetAllocatedBytesForCurrentThread()` বিয়োগ করো।",
          en: "Use `where T : struct, IComparable<T>`, compare with `items[i].CompareTo(best) > 0`, and diff `GC.GetAllocatedBytesForCurrentThread()` before and after the call.",
        },
        lang: "csharp",
        sampleSolution: `var items = Enumerable.Range(1, 10_000)
    .Select(i => new Candidate(i, (i * 37) % 997))
    .ToArray();

_ = FindMaxGeneric(items); // JIT warmup

long before = GC.GetAllocatedBytesForCurrentThread();
Candidate winner = FindMaxGeneric(items);
long allocated = GC.GetAllocatedBytesForCurrentThread() - before;

Console.WriteLine($"Winner: Id={winner.Id}, Points={winner.Points} | Allocated={allocated} bytes");

static T FindMaxGeneric<T>(T[] data) where T : struct, IComparable<T>
{
    T best = data[0];
    for (int i = 1; i < data.Length; i++)
    {
        if (data[i].CompareTo(best) > 0)
            best = data[i];
    }
    return best;
}

public readonly record struct Candidate(int Id, int Points) : IComparable<Candidate>
{
    public int CompareTo(Candidate other) => Points.CompareTo(other.Points);
}`,
      },
      nextBridge: {
        text: {
          bn: "RyuJIT কীভাবে নেটিভ কোড বানায় এবং বক্সিং কীভাবে হিপে অ্যালোকেশন ঘটায় তা শিখলে। এবার চলো হিপের ভেতরেই ঢুকে পড়ি — .NET Garbage Collector-এর `Gen 0/1/2`, **LOH (`>= 85,000 B`)**, **POH**, Server GC এবং প্রোডাকশন মেমোরি লিক হান্টিং!",
          en: "You now understand how RyuJIT compiles IL and how boxing leaks objects onto the heap. Next, dive directly into the managed heap itself: .NET GC Generations (`Gen 0/1/2`), **LOH (`>= 85,000 B`)**, **POH**, Server GC, and hunting managed memory leaks!",
        },
        nextSlug: "dotnet-pro-gc-generations",
        nextTitle: {
          bn: "Pro .NET GC: Gen 0/1/2, LOH, POH, Finalizers ও মেমোরি লিক নির্ণয়",
          en: "Pro .NET GC: Gen 0/1/2, LOH, POH, Finalizers & Memory Leak Diagnosis",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 26: Pro .NET Garbage Collection: Gen 0/1/2, LOH, POH, Finalizers & Leaks
  // =========================================================================
  {
    slug: "dotnet-pro-gc-generations",
    stageId: 1,
    order: 26,
    csharpCurriculumTier: 4,
    codeMode: "csharp-only",
    title: {
      bn: "Pro .NET GC: Gen 0/1/2, LOH, POH, Finalizers ও মেমোরি লিক নির্ণয়",
      en: "Pro .NET GC: Gen 0/1/2, LOH, POH, Finalizers & Memory Leak Diagnosis",
    },
    shortTitle: {
      bn: "Pro .NET GC & Leaks",
      en: "Pro .NET GC & Leaks",
    },
    summary: {
      bn: "Generational Hypothesis, SOH (`Gen 0`, `Gen 1`, `Gen 2`), **LOH (`>= 85,000 B`)** ও **POH (Pinned Object Heap)**, **Mark -> Plan -> Sweep -> Compact** ফেজ, Workstation vs Server GC (+ DATAS), **Finalizer Queue** ফাঁদ (`GC.SuppressFinalize`), এবং স্ট্যাটিক ক্যাশ/আনসাবস্ক্রাইবড ইভেন্ট/`WeakReference<T>` দিয়ে ম্যানেজড মেমোরি লিক নির্ণয় আয়ত্ত করো।",
      en: "Master the Generational Hypothesis, SOH (`Gen 0`, `Gen 1`, `Gen 2`), **LOH (`>= 85,000 B`)** & **POH (Pinned Object Heap)**, **Mark -> Plan -> Sweep -> Compact** phases, Workstation vs. Server GC (+ DATAS), the **Finalizer Queue** trap (`GC.SuppressFinalize`), and diagnosing managed memory leaks (static caches, unsubscribed events, `WeakReference<T>`).",
    },
    readMinutes: 24,
    difficulty: "Advanced",
    prerequisites: ["dotnet-clr-il-ryujit-pgo"],
    whyItMatters: {
      bn: "অনেকের ভুল ধারণা আছে: 'C#-এ Garbage Collector আছে, তাই মেমোরি লিক বা পজ ল্যাটেন্সি নিয়ে ভাবতে হয় না।' বাস্তবে প্রোডাকশনে আনবাউন্ডেড স্ট্যাটিক ডিকশনারি, আনসাবস্ক্রাইবড ইভেন্ট, ৮৫ KB-এর বড় বাফার LOH-এ ফ্র্যাগমেন্টেশন, অথবা অপ্রয়োজনীয় ফাইন্যালাইজার ব্যবহার করলে তোমার ASP.NET Core সার্ভিস ধীরে ধীরে P99 ল্যাটেন্সি স্পাইক করে OOMKilled হয়ে ক্র্যাশ করবে! Konrad Kokosa-এর *Pro .NET Memory Management* মানের দক্ষতা ছাড়া হাই-থ্রুপুট .NET সিস্টেম টিউন করা অসম্ভব।",
      en: "A dangerous myth is 'C# has a Garbage Collector, so memory leaks and pause spikes cannot happen.' In production, unbounded static caches, unsubscribed event handlers, LOH fragmentation from `>= 85 KB` buffers, and careless finalizers silently inflate P99 tail latency until Kubernetes OOMKills your pod. Mastering the .NET GC turns memory pressure from a mystery into an engineering advantage.",
    },
    mentalModel: {
      heading: {
        bn: "Generational Hypothesis: বেশিরভাগ অবজেক্ট শৈশবেই (`Gen 0`) মারা যায় — আর যা বড় (`>= 85 KB`) বা পিন্ড, তার জন্য আলাদা হিপ!",
        en: "The Generational Hypothesis: Most Objects Die Young in `Gen 0`, While Oversized (`>= 85 KB`) and Pinned Objects Live in Dedicated Heaps",
      },
      paragraphs: [
        {
          bn: "**১. SOH (Small Object Heap: `Gen 0`, `Gen 1`, `Gen 2`):** .NET GC তৈরি হয়েছে *Generational Hypothesis*-এর ওপর—একটি HTTP রিকোয়েস্টে তৈরি ৯০%+ DTO, স্ট্রিং ও টেম্পোরারি অবজেক্ট মিলিসেকেন্ডের মধ্যেই অপ্রয়োজনীয় হয়ে যায়! নতুন অবজেক্ট **`Gen 0`**-এ একটি সিম্পল **bump pointer** বাড়িয়ে কয়েক ন্যানোসেকেন্ডেই অ্যালোকেট হয় (C-এর `malloc`-এর চেয়েও দ্রুত!)। Gen 0 ভরে গেলে GC শুধু Gen 0 স্ক্যান করে; বেঁচে যাওয়া অবজেক্টগুলো **`Gen 1`**-এ (বাফার জেনারেশন) এবং দীর্ঘস্থায়ী অবজেক্টগুলো **`Gen 2`**-এ (পুরো হিপ, ব্যয়বহুল কালেকশন) প্রোমোট হয়।",
          en: "**1. SOH (`Gen 0`, `Gen 1`, `Gen 2`):** The .NET GC exploits the *Generational Hypothesis*: 90%+ of objects (DTOs, request strings, iterators) die within milliseconds. Allocation in **`Gen 0`** is a lightning-fast **bump-pointer** increment. When Gen 0 fills, the GC scans only Gen 0; survivors promote to **`Gen 1`** (the short-lived-to-long-lived buffer), and long-lived survivors promote to **`Gen 2`** (full, expensive collections).",
        },
        {
          bn: "**২. LOH (`>= 85,000` বাইট) ও POH (Pinned Object Heap):** ৮৫,০০০ বাইট বা তার বড় অবজেক্ট (যেমন `new byte[100_000]`) সরাসরি **LOH (Large Object Heap)**-এ যায়। LOH-কে কপি করে কম্প্যাক্ট করা খুব ব্যয়বহুল, তাই ডিফল্টে GC LOH-কে শুধু **Sweep** করে (ফ্রি-লিস্টে জায়গা রাখে) এবং এটি শুধু **Gen 2** কালেকশনের সময়ই পরিষ্কার হয়—ফলে বড় অ্যারে বারবার `new` করলে মারাত্মক **LOH Fragmentation** ও Gen 2 পজ হয়! আর নেটিভ ইন্টারঅপ বা I/O-এর জন্য পিন করা বাফার যদি SOH-এ থাকে, তবে কম্প্যাকশন আটকে দেয়—তাই .NET 5+ দিয়েছে **POH (`GC.AllocateArray<T>(len, pinned: true)`)**, যেখানে পিন্ড অবজেক্ট আলাদা হয়ে থাকে!",
          en: "**2. LOH (`>= 85,000` bytes) & POH (Pinned Object Heap):** Objects `>= 85,000` bytes bypass Gen 0 and allocate directly onto the **Large Object Heap (LOH)**. Because moving giant arrays is expensive, LOH is swept (not compacted by default) and reclaimed only during full **Gen 2** collections—making repeated large `new byte[]` allocations a notorious source of fragmentation and Gen 2 spikes. Similarly, **POH** (`GC.AllocateArray<T>(len, pinned: true)`) isolates permanently pinned I/O buffers so they never block SOH compaction.",
        },
        {
          bn: "**৩. Mark -> Plan -> Sweep -> Compact ও Server GC:** কালেকশন শুরু হলে GC প্রথমে **Roots** (থ্রেড স্ট্যাক, স্ট্যাটিক ফিল্ড, CPU রেজিস্টার, GC Handles) থেকে পৌঁছানো যায় এমন সব জীবিত অবজেক্ট **Mark** করে (এবং Gen 2 -> Gen 0 পুরনো রেফারেন্স ধরতে ব্যবহার করে **Card Table / Write Barrier**)। এরপর **Plan** সিদ্ধান্ত নেয় কম্প্যাক্ট করা লাভজনক কিনা: কম ফ্র্যাগমেন্টেশন হলে শুধু **Sweep** (মৃত জায়গা ফ্রি-লিস্টে যোগ), আর বেশি ফ্র্যাগমেন্টেশন হলে **Compact** (জীবিত অবজেক্টগুলোকে ঠাসাঠাসি করে সরিয়ে পয়েন্টার আপডেট)। ডেস্কটপের জন্য **Workstation GC** (১টি হিপ, লো-ল্যাটেন্সি) এবং ASP.NET Core সার্ভারের জন্য **Server GC** (প্রতি CPU কোরের জন্য আলাদা হিপ ও ডেডিকেটেড GC থ্রেড + .NET 8/9-এর **DATAS** যা লোড কমলে হিপ সঙ্কুচিত করে) ব্যবহৃত হয়।",
          en: "**3. Mark -> Plan -> Sweep -> Compact & Server GC:** A collection walks **GC Roots** (stack locals, static fields, registers, GC handles) to **Mark** live objects—using **Write Barriers & Card Tables** to track Gen 2 -> Gen 0 references without scanning all of Gen 2. Next, **Plan** decides whether to **Sweep** dead gaps into a free list or **Compact** survivors to eliminate fragmentation. **Workstation GC** optimizes desktop responsiveness (1 heap), while **Server GC** (default for ASP.NET Core) creates per-core heaps with parallel GC threads—now enhanced by .NET 8/9 **DATAS** to dynamically adapt heap size to traffic.",
        },
      ],
      analogy: {
        bn: "তোমার পড়ার টেবিলের কথা ভাবো: **`Gen 0`** হলো হাতের কাছের ড্রাফট পেপার — প্রতি ঘণ্টায় ময়লার ঝুড়িতে ফেলা এক সেকেন্ডের কাজ। **`Gen 1`** হলো সাপ্তাহিক ফাইল ফোল্ডার, আর **`Gen 2`** হলো পুরো ঘরের বিশাল আলমারি (বছরে একবার গোছাতে পুরো দিন লাগে)। **`LOH`** হলো ভারী সোফা/আলমারি — সহজে সরানো (compact) যায় না! আর **মেমোরি লিক** হলো তোমার দেয়ালের স্টিকি নোটে (`static` লিস্ট বা ইভেন্ট) পুরনো রিসিট পিন করে রাখা — GC দেখে ওটা এখনো দেয়ালে আটকানো (rooted), তাই কখনোই ফেলতে পারে না!",
        en: "Imagine your workspace: **`Gen 0`** is your scratchpad—sweeping it takes a second. **`Gen 1`** is your weekly inbox, and **`Gen 2`** is the giant filing cabinet (reorganizing it halts everything). **`LOH`** is heavy furniture you avoid moving around. A **managed memory leak** is pinning old receipts to a permanent whiteboard (`static` dictionary or long-lived event)—because they are still pinned to a GC Root, the cleaner is forbidden to throw them out!",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: নিচের তিনটি অ্যারে অ্যালোকেশনের প্রতিটিতে `GC.GetGeneration(obj)` কী রিটার্ন করবে?\n\n1. `var small = new byte[1_024];`\n2. `var large = new byte[85_000];`\n3. `var pinned = GC.AllocateArray<byte>(512, pinned: true);`",
        en: "Predict first: immediately after allocating these three arrays, what does `GC.GetGeneration(obj)` return for each?\n\n1. `var small = new byte[1_024];`\n2. `var large = new byte[85_000];`\n3. `var pinned = GC.AllocateArray<byte>(512, pinned: true);`",
      },
      answer: {
        bn: "1. `small` -> **`0` (`Gen 0`)** — কারণ সাইজ `85,000` বাইটের কম।\n2. `large` -> **`2` (LOH!)** — `>= 85,000` বাইট হওয়ায় সরাসরি LOH-এ যায়, যা লজিক্যালি `Gen 2` হিসেবেই রিপোর্ট হয়!\n3. `pinned` -> **`2` (POH!)** — মাত্র ৫১২ বাইট হলেও `pinned: true` হওয়ায় সরাসরি Pinned Object Heap-এ যায়, যা `Gen 2`-এর সাথেই কালেক্ট হয়!",
        en: "1. `small` -> **`0` (`Gen 0`)** because it is below the 85,000-byte threshold.\n2. `large` -> **`2` (LOH)** because objects `>= 85,000` bytes allocate directly on the LOH, which reports generation `2`.\n3. `pinned` -> **`2` (POH)** because even at 512 bytes, `GC.AllocateArray(..., pinned: true)` places it on the Pinned Object Heap, collected with Gen 2!",
      },
    },
    visualizerId: "dotnet-gc-generations",
    visualizerIntro: {
      bn: "নিচের **Pro .NET GC Generations (SOH / LOH / POH)** ভিজ্যুয়ালাইজারে ছোট ও বড় (`>= 85 KB`) অবজেক্ট অ্যালোকেট করে, রুট সংযুক্ত/বিচ্ছিন্ন করে এবং `Gen 0` / `Gen 2` কালেকশন চালিয়ে দেখো কীভাবে অবজেক্ট প্রোমোট হয় এবং ফাইন্যালাইজার ও লিক কাজ করে!",
      en: "Use the interactive **Pro .NET GC Generations (SOH / LOH / POH)** visualizer below to allocate small, large (`>= 85 KB`), and pinned objects, toggle GC roots, and trigger `Gen 0` vs `Gen 2` collections.",
    },
    codeExample: {
      title: {
        bn: "লাইভ GC ইন্সপেক্টর: `Gen 0/1/2` প্রোমোশন, LOH/POH থ্রেশহোল্ড, `GC.SuppressFinalize` ও `WeakReference<T>`",
        en: "Live GC Inspector: `Gen 0/1/2` Promotion, LOH/POH Thresholds, `GC.SuppressFinalize` & `WeakReference<T>`",
      },
      description: {
        bn: "একটি সম্পূর্ণ রানেবল .NET 8/9 প্রোগ্রাম যা বাস্তবে দেখায় কীভাবে `85,000` বাইট LOH-এ যায়, `POH` কাজ করে, `GC.GetGCMemoryInfo()` রানটাইম মেট্রিক্স দেয়, এবং `WeakReference<T>` ইভেন্ট/ক্যাশ লিক রোধ করে।",
        en: "A runnable .NET 8/9 program proving the 85,000-byte LOH threshold, POH allocation, `GC.GetGCMemoryInfo()` telemetry, proper `IDisposable` + `GC.SuppressFinalize`, and `WeakReference<T>` leak-free caching.",
      },
      c: {
        code: `// This lesson focuses on the .NET Generational Garbage Collector (SOH, LOH, POH, Finalizers).
// C uses manual malloc/free with no tracing garbage collector.
#include <stdio.h>
int main(void) {
    printf("Open the C# tab for the live .NET GC Generations, LOH, POH, and WeakReference demo.\\n");
    return 0;
}`,
        note: {
          bn: "এই লেসনটি .NET Garbage Collector-কেন্দ্রিক (`csharp-only` মোডে C ট্যাব লুকানো থাকে)।",
          en: "This lesson focuses on the .NET GC (hidden under `csharp-only` mode).",
        },
        runCmd: "gcc note.c -o note && ./note",
      },
      rust: {
        code: `// This lesson focuses on the .NET Generational Garbage Collector (SOH, LOH, POH, Finalizers).
// Rust uses compile-time ownership and Drop instead of a tracing garbage collector.
fn main() {
    println!("Open the C# tab for the live .NET GC Generations, LOH, POH, and WeakReference demo.");
}`,
        note: {
          bn: "এই লেসনটি .NET Garbage Collector-কেন্দ্রিক (`csharp-only` মোডে Rust ট্যাব লুকানো থাকে)।",
          en: "This lesson focuses on the .NET GC (hidden under `csharp-only` mode).",
        },
        runCmd: "rustc note.rs && ./note",
      },
      csharp: {
        code: `using System.Runtime;

// 1. Inspect SOH vs LOH (>= 85,000 bytes) vs POH generations
var small = new byte[1_024];
var large = new byte[85_000];
var pinned = GC.AllocateArray<byte>(512, pinned: true);

Console.WriteLine($"GC Mode: {(GCSettings.IsServerGC ? "Server GC" : "Workstation GC")}");
Console.WriteLine($"Initial generations -> small: Gen {GC.GetGeneration(small)}, large(LOH): Gen {GC.GetGeneration(large)}, pinned(POH): Gen {GC.GetGeneration(pinned)}");

// 2. Observe Gen 0 -> Gen 1 -> Gen 2 promotion of a rooted object
GC.Collect(0, GCCollectionMode.Forced, blocking: true);
Console.WriteLine($"After Gen 0 GC -> small promoted to: Gen {GC.GetGeneration(small)}");

GC.Collect(1, GCCollectionMode.Forced, blocking: true);
Console.WriteLine($"After Gen 1 GC -> small promoted to: Gen {GC.GetGeneration(small)}");

// 3. WeakReference<T> lets GC reclaim cached items under memory pressure
WeakReference<byte[]> weakRef = CreateWeakBuffer();
GC.Collect(2, GCCollectionMode.Forced, blocking: true);
Console.WriteLine($"WeakReference alive after Gen 2 GC? {weakRef.TryGetTarget(out _)}");

// 4. Proper Dispose with GC.SuppressFinalize skips Finalizer queue promotion
using (var handle = new NativeBufferWrapper(256))
{
    Console.WriteLine($"Using wrapper of size {handle.Length} bytes");
}

// 5. Inspect live GC heap telemetry (.NET 6+)
GCMemoryInfo info = GC.GetGCMemoryInfo();
Console.WriteLine($"Heap Size: {info.HeapSizeBytes / 1024.0:F1} KB | HighMemoryLoadThreshold: {info.HighMemoryLoadThresholdBytes / (1024 * 1024)} MB");

static WeakReference<byte[]> CreateWeakBuffer()
{
    var temp = new byte[4_096];
    return new WeakReference<byte[]>(temp);
}

public sealed class NativeBufferWrapper : IDisposable
{
    private IntPtr _ptr;
    public int Length { get; }

    public NativeBufferWrapper(int length)
    {
        Length = length;
        _ptr = System.Runtime.InteropServices.Marshal.AllocHGlobal(length);
    }

    public void Dispose()
    {
        ReleaseNative();
        GC.SuppressFinalize(this); // CRITICAL: remove from Finalization Queue!
    }

    ~NativeBufferWrapper() => ReleaseNative(); // Safety net ONLY if caller forgot Dispose()

    private void ReleaseNative()
    {
        IntPtr p = Interlocked.Exchange(ref _ptr, IntPtr.Zero);
        if (p != IntPtr.Zero)
            System.Runtime.InteropServices.Marshal.FreeHGlobal(p);
    }
}`,
        note: {
          bn: "প্রোডাকশন কোডে কখনোই অযথা `GC.Collect()` কল করো না — এখানে শুধুমাত্র জেনারেশন প্রোমোশন হাতে-কলমে দেখানোর জন্য কল করা হয়েছে! এবং নেটিভ রিসোর্স ছাড়া সাধারণ ক্লাসে কখনোই `~Finalizer()` লিখো না (বরং `SafeHandle` ব্যবহার করো)।",
          en: "Never call `GC.Collect()` in production app logic—it is used here solely to demonstrate promotion. Also avoid writing custom `~Finalizer()` methods unless wrapping raw native handles (and even then prefer `SafeHandle`).",
        },
        runCmd: "dotnet run -c Release",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "সোনালি নিয়ম: অবজেক্ট হয় দ্রুত `Gen 0`-এ মরুক, নয়তো পুরো অ্যাপ জুড়ে স্থায়ী হোক", en: "Golden Rule: Objects Should Either Die Immediately in `Gen 0` or Live Forever" },
        detail: {
          bn: "মাঝারি আয়ুর অবজেক্ট (যেমন ৫ সেকেন্ড ক্যাশ বা স্লো রিকোয়েস্ট) Gen 1 পেরিয়ে Gen 2-এ ঢুকে পড়ে এবং বারবার ব্যয়বহুল Gen 2 কালেকশন ট্রিগার করে (একে **Mid-Life Crisis** বলে)।",
          en: "Medium-lived objects survive into Gen 2 and then die, forcing expensive Gen 2 full collections (the classic GC **Mid-Life Crisis**).",
        },
      },
      {
        title: { bn: "`>= 85,000` বাইট = LOH (No Compaction by Default); পিন্ড বাফারের জন্য POH", en: "`>= 85,000` Bytes = LOH; Use POH for Long-Lived Pinned Buffers" },
        detail: {
          bn: "বড় অ্যারে বারবার `new` না করে `ArrayPool<byte>.Shared` ব্যবহার করো, আর নেটিভ/সকেট I/O-এর জন্য স্থায়ী পিন্ড বাফার `GC.AllocateArray<byte>(len, pinned: true)` দিয়ে POH-এ রাখো।",
          en: "Pool large buffers via `ArrayPool<T>.Shared` to avoid LOH fragmentation, and allocate long-lived pinned buffers on the POH via `GC.AllocateArray(..., pinned: true)`.",
        },
      },
      {
        title: { bn: "Finalizer (`~ClassName()`) অবজেক্টের আয়ু দ্বিগুণ করে — `GC.SuppressFinalize(this)` বাধ্যতামূলক!", en: "Finalizers Double Object Lifetime — Always Call `GC.SuppressFinalize(this)`" },
        detail: {
          bn: "ফাইন্যালাইজার থাকলে প্রথম GC-তে অবজেক্টটি মরে না; এটি f-reachable কিউতে গিয়ে Gen 1/2-এ প্রোমোট হয়। শুধু নেটিভ রিসোর্স র‍্যাপ করতে হলে `SafeHandle` ব্যবহার করো এবং `Dispose()`-এ `GC.SuppressFinalize(this)` কল করো।",
          en: "Finalizable objects survive their first GC via the f-reachable queue and promote into Gen 1/2. Prefer `SafeHandle`, and always call `GC.SuppressFinalize(this)` inside `Dispose()`.",
        },
      },
      {
        title: { bn: "ম্যানেজড মেমোরি লিক = অপ্রয়োজনীয় অবজেক্ট এখনো কোনো GC Root-এর সাথে বাঁধা!", en: "Managed Memory Leak = Dead Logical Data Still Reachable from a GC Root" },
        detail: {
          bn: "প্রধান ৩ অপরাধী: (১) সীমাহীন `static` ডিকশনারি/ক্যাশ, (২) দীর্ঘস্থায়ী পাবলিশার ইভেন্ট থেকে সাবস্ক্রাইবার `-=` না করা, (৩) ডিসপোজ না করা `Timer` বা `CancellationTokenRegistration`।",
          en: "Top 3 culprits: (1) unbounded `static` collections, (2) short-lived subscribers never unsubscribing (`-=`) from long-lived events, and (3) undisposed `Timer` or `CancellationTokenRegistration` instances.",
        },
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "dn-gc-q1",
        question: {
          bn: ".NET GC-তে `new byte[90_000]` অ্যালোকেট করলে এটি কোন হিপে যায় এবং কেন লুপের ভেতরে এটি বারবার তৈরি করা বিপজ্জনক?",
          en: "Where is `new byte[90_000]` allocated in the .NET GC, and why is allocating it repeatedly inside a request loop dangerous?",
        },
        options: [
          { bn: "এটি স্ট্যাকে যায় এবং মেথড শেষ হলেই মুছে যায়", en: "It goes on the stack and disappears when the method returns" },
          { bn: "এটি `>= 85,000` বাইট হওয়ায় সরাসরি **LOH (Large Object Heap)**-এ যায়, যা শুধুমাত্র ব্যয়বহুল **Gen 2** কালেকশনে পরিষ্কার হয় এবং ডিফল্টে কম্প্যাক্ট না হওয়ায় **ফ্র্যাগমেন্টেশন** ঘটায়", en: "Because it is `>= 85,000` bytes, it allocates directly on the **LOH**, which is reclaimed only during expensive **Gen 2** collections and is not compacted by default—causing **fragmentation**" },
          { bn: "এটি `Gen 0`-এ যায় এবং শূন্য খরচে রিসাইকেল হয়", en: "It goes into `Gen 0` and is recycled for free" },
          { bn: "এটি POH-এ যায় এবং চিরকাল পিন হয়ে থাকে", en: "It goes into the POH and stays pinned forever" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "৮৫,০০০ বাইট বা বড় যেকোনো অবজেক্ট সরাসরি LOH-এ অ্যালোকেট হয়। প্রতিটি রিকোয়েস্টে নতুন ৯০ KB বাফার বানালে দ্রুত Gen 2 কালেকশন ট্রিগার হয় ও ফ্রি-লিস্ট ফ্র্যাগমেন্টেড হয়ে মেমোরি বেড়ে যায়। এর সমাধান `ArrayPool<byte>.Shared`!",
          en: "Objects `>= 85,000` bytes allocate on the LOH, triggering costly Gen 2 collections and heap fragmentation if allocated per request. Reuse buffers with `ArrayPool<byte>.Shared` instead.",
        },
      },
      {
        id: "dn-gc-q2",
        question: {
          bn: "একটি `Gen 0` কালেকশনের সময় পুরনো **`Gen 2`** অবজেক্ট যদি নতুন একটি **`Gen 0`** অবজেক্টকে রেফারেন্স করে রাখে, তাহলে GC পুরো `Gen 2` হিপ স্ক্যান না করেই সেটি চিনতে পারে কীভাবে?",
          en: "During a fast `Gen 0` collection, how does the GC know that a **`Gen 2`** object holds a reference to a **`Gen 0`** object without scanning the entire Gen 2 heap?",
        },
        options: [
          { bn: "Gen 2 অবজেক্ট কখনোই Gen 0 অবজেক্টকে রেফারেন্স করতে পারে না", en: "Gen 2 objects are forbidden from referencing Gen 0 objects" },
          { bn: "JIT-এর **Write Barrier** প্রতিটি রেফারেন্স অ্যাসাইনমেন্টে **Card Table**-এ সংশ্লিষ্ট মেমোরি পেজ 'dirty' মার্ক করে—ফলে Gen 0 GC শুধু সেই dirty কার্ডগুলোই চেক করে", en: "The JIT **Write Barrier** marks dirty bits in the **Card Table** whenever an older object is mutated to point to a younger one, so Gen 0 GC only scans dirty cards" },
          { bn: "GC প্রতিবার Gen 0-এর সাথে পুরো Gen 2 স্ক্যান করতে বাধ্য হয়", en: "The GC must scan the entire Gen 2 heap on every Gen 0 collection" },
          { bn: "Roslyn কম্পাইল টাইমেই সব রেফারেন্স স্ট্যাটিকভাবে ফিক্স করে দেয়", en: "Roslyn resolves all references statically at compile time" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Card Table ও Write Barrier হলো জেনারেশনাল GC-এর হৃদস্পন্দন! প্রতিবার কোনো রেফারেন্স ফিল্ড আপডেট হলে সামান্য কিছু অ্যাসেম্বলি ইনস্ট্রাকশন (Write Barrier) Card Table-এ একটি বিট সেট করে, ফলে Gen 0 কালেকশন সাব-মিলিসেকেন্ডে শেষ হতে পারে।",
          en: "Write Barriers + Card Tables allow Gen 0 collections to find Gen 2 -> Gen 0 pointers in microseconds by scanning only mutated memory regions rather than the entire Gen 2 heap.",
        },
      },
      {
        id: "dn-gc-q3",
        question: {
          bn: ".NET 5+-এ **POH (Pinned Object Heap)** চালু করার মূল কারণ কী?",
          en: "What problem did the introduction of the **POH (Pinned Object Heap)** in .NET 5+ solve?",
        },
        options: [
          { bn: "পিন্ড অবজেক্টগুলো SOH-এ থাকলে তারা মাঝখানে পাথরের মতো আটকে থেকে **Compaction** বাধাগ্রস্ত করে ও ফ্র্যাগমেন্টেশন বাড়ায়; POH সব পিন্ড বাফারকে আলাদা হিপে সরিয়ে রাখে", en: "Pinned objects in the SOH act like immovable rocks that block **Compaction** and cause fragmentation; POH isolates pinned buffers into a dedicated heap" },
          { bn: "POH স্বয়ংক্রিয়ভাবে সব স্ট্রিং ইন্টার্ন করে", en: "POH automatically interns all strings" },
          { bn: "POH ব্যবহার করলে `IDisposable` আর লাগে না", en: "POH removes the need for `IDisposable`" },
          { bn: "POH শুধুমাত্র `int` ভ্যালু টাইপ রাখার জন্য", en: "POH is only for storing boxed `int` values" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "আগে নেটওয়ার্ক I/O-এর জন্য `GCHandle.Alloc(..., GCHandleType.Pinned)` করলে SOH-এর মাঝখানে অচল বাফার তৈরি হয়ে কম্প্যাকশন ভেঙে যেত। `GC.AllocateArray<byte>(len, pinned: true)` সরাসরি POH-এ অ্যালোকেট করে SOH-কে একদম পরিষ্কার রাখে।",
          en: "Pinning buffers in the SOH fragments the heap by preventing the GC from sliding live objects together. `GC.AllocateArray(..., pinned: true)` places them on the POH so the SOH compacts cleanly.",
        },
      },
      {
        id: "dn-gc-q4",
        question: {
          bn: "কোনো ক্লাসে ফাইন্যালাইজার (`~MyResource()`) থাকলে এবং `Dispose()` মেথডে `GC.SuppressFinalize(this)` কল করতে ভুলে গেলে কী ঘটে?",
          en: "What happens if a class defines a finalizer (`~MyResource()`) and its `Dispose()` method forgets to call `GC.SuppressFinalize(this)`?",
        },
        options: [
          { bn: "প্রোগ্রাম কম্পাইল হবে না", en: "The compiler emits an error" },
          { bn: "ডিসপোজ হওয়ার পরও অবজেক্টটি প্রথম GC-তে মরবে না—এটি **f-reachable কিউতে** গিয়ে **Gen 1/2-এ প্রোমোট** হবে, ফাইন্যালাইজার থ্রেড দখল করবে এবং দ্বিতীয় GC-র আগে মেমোরি মুক্ত হবে না!", en: "Even after `Dispose()`, the object survives its first GC, promotes to **Gen 1/2** via the **f-reachable queue**, clogs the single Finalizer thread, and cannot be reclaimed until a later GC!" },
          { bn: "`Dispose()` কখনো রান হবে না", en: "`Dispose()` will never execute" },
          { bn: "অবজেক্টটি সাথে সাথে POH-এ চলে যাবে", en: "The object immediately moves to the POH" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "ফাইন্যালাইজার কিউয়ে থাকা প্রতিটি অবজেক্ট প্রথম কালেকশনে জীবিত বলে গণ্য হয় এবং সিঙ্গেল ফাইন্যালাইজার থ্রেডের ওপর চাপ সৃষ্টি করে। `GC.SuppressFinalize(this)` সেই অবজেক্টের ফাইন্যালাইজেশন ফ্ল্যাগ মুছে দেয় যাতে এটি সাধারণ `Gen 0`-তেই দ্রুত মারা যায়।",
          en: "Finalizable objects are kept alive for an extra GC cycle to run on the single finalizer thread. Calling `GC.SuppressFinalize(this)` clears the finalization bit so the object dies cleanly in Gen 0.",
        },
      },
      {
        id: "dn-gc-q5",
        question: {
          bn: "একটি দীর্ঘস্থায়ী `Singleton` সার্ভিস (`OrderBus`) তার `event Action<Order> OnOrderCreated;` এক্সপোজ করে। প্রতিটি HTTP রিকোয়েস্টের শর্ট-লিভড `AuditSubscriber` এতে `bus.OnOrderCreated += Handle;` করে কিন্তু কখনো `-=` করে না। ২৪ ঘণ্টা পর কী হবে?",
          en: "A long-lived `Singleton` service (`OrderBus`) exposes `event Action<Order> OnOrderCreated;`. Every short-lived per-request `AuditSubscriber` registers `bus.OnOrderCreated += Handle;` without ever unsubscribing (`-=`). What happens after 24 hours?",
        },
        options: [
          { bn: "HTTP রিকোয়েস্ট শেষ হলেই GC সাবস্ক্রাইবারগুলো স্বয়ংক্রিয়ভাবে মুছে ফেলবে", en: "The GC automatically collects each subscriber as soon as the HTTP request ends" },
          { bn: "**ক্লাসিক ম্যানেজড মেমোরি লিক!** `Singleton` পাবলিশারের ইভেন্ট ডেলিগেট প্রতিটি `AuditSubscriber`-কে স্ট্রং রেফারেন্সে ধরে রাখবে, সবগুলো Gen 2-এ জমতে জমতে অ্যাপ **OOM** হয়ে ক্র্যাশ করবে", en: "**Classic managed memory leak!** The singleton's event invocation list holds strong references to every `AuditSubscriber`, promoting them all into Gen 2 until the app crashes with **OOM**" },
          { bn: "ইভেন্টটি ১০০ সাবস্ক্রাইবার পর নিজেই ক্লিয়ার হয়ে যায়", en: "C# events automatically clear themselves after 100 subscribers" },
          { bn: "শুধুমাত্র Workstation GC-তে লিক হবে, Server GC-তে হবে না", en: "It only leaks under Workstation GC, not Server GC" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "C# ইভেন্টের রেফারেন্সের দিক হলো **Publisher -> Subscriber**! পাবলিশার যতক্ষণ বেঁচে থাকে (Singleton/Static), ততক্ষণ প্রতিটি আনসাবস্ক্রাইবড সাবস্ক্রাইবার GC Root থেকে রিচেবল থাকে। সবসময় `Dispose()`-এ `-=` করো অথবা দুর্বল রেফারেন্স / `IAsyncEnumerable` / Channel ব্যবহার করো।",
          en: "C# event delegates point **from Publisher to Subscriber**. As long as the singleton publisher stays rooted, every unsubscribed listener stays alive forever in Gen 2.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Fundamentals of garbage collection in .NET",
        author: "Microsoft Learn",
        section: { bn: "Generations, SOH, LOH, POH, Mark/Sweep/Compact & GC Roots", en: "Generations, SOH, LOH, POH, Mark/Sweep/Compact & GC Roots" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/standard/garbage-collection/fundamentals",
      },
      {
        title: "Workstation and server garbage collection (including DATAS)",
        author: "Microsoft Learn",
        section: { bn: "Server GC heaps, background GC & Dynamic Adaptation To Application Sizes", en: "Server GC heaps, background GC & Dynamic Adaptation To Application Sizes" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/standard/garbage-collection/workstation-server-gc",
      },
      {
        title: "Large object heap (LOH) on .NET",
        author: "Microsoft Learn",
        section: { bn: "85,000-byte threshold, fragmentation & LOH compaction mode", en: "85,000-byte threshold, fragmentation & LOH compaction mode" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/standard/garbage-collection/large-object-heap",
      },
      {
        title: "Implement a Dispose method & SafeHandle",
        author: "Microsoft Learn",
        section: { bn: "Dispose pattern, GC.SuppressFinalize & avoiding custom finalizers", en: "Dispose pattern, GC.SuppressFinalize & avoiding custom finalizers" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/standard/garbage-collection/implementing-dispose",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "Pro .NET GC-এর ৫টি অপরিহার্য স্তম্ভ",
          en: "5 Essential Pillars of Pro .NET Garbage Collection",
        },
        intro: {
          bn: "মেমোরি ডাম্প বা GC পজ বিশ্লেষণ করার আগে এই ৫টি আর্কিটেকচারাল স্তম্ভ একদম ক্রিস্টাল ক্লিয়ার করে নাও।",
          en: "Before reading heap dumps or tuning GC latency, master these five architectural pillars of the .NET GC.",
        },
        terms: [
          {
            term: "SOH (`Gen 0`, `Gen 1`, `Gen 2`)",
            meaning: {
              bn: "৮৫,০০০ বাইটের কম অবজেক্টের হিপ: Gen 0-এ বাম্প-পয়েন্টার অ্যালোকেশন, Gen 1 বাফার এবং Gen 2 দীর্ঘস্থায়ী অবজেক্ট।",
              en: "Small Object Heap (`< 85,000 B`): bump-pointer allocation in Gen 0, buffer Gen 1, and long-lived Gen 2.",
            },
          },
          {
            term: "LOH (`>= 85,000 B`) & POH",
            meaning: {
              bn: "বড় অবজেক্টের জন্য LOH (ডিফল্টে সুইপড, Gen 2-তে কালেক্টেড) এবং পিন্ড বাফারের জন্য POH যাতে SOH কম্প্যাকশন আটকে না যায়।",
              en: "Large Object Heap (`>= 85,000 B`, swept on Gen 2) and Pinned Object Heap (isolates pinned buffers from SOH compaction).",
            },
          },
          {
            term: "GC Roots & Card Table",
            meaning: {
              bn: "জীবিত অবজেক্ট খোঁজার শুরুর বিন্দু (স্ট্যাক, স্ট্যাটিক, রেজিস্টার) এবং Gen 2 -> Gen 0 পয়েন্টার ট্র্যাক করার Write Barrier বিটম্যাপ।",
              en: "Starting points for reachability (stacks, statics, registers) plus the Write Barrier Card Table tracking old-to-young references.",
            },
          },
          {
            term: "Finalization & f-reachable Queue",
            meaning: {
              bn: "`~Finalizer()` যুক্ত অবজেক্ট প্রথম GC-তে মরার বদলে f-reachable কিউতে গিয়ে প্রোমোট হয়—তাই `GC.SuppressFinalize(this)` জরুরি।",
              en: "Finalizable objects survive their first GC via the f-reachable queue and promote—making `GC.SuppressFinalize(this)` critical.",
            },
          },
          {
            term: "Server GC & DATAS (.NET 8/9)",
            meaning: {
              bn: "মাল্টি-কোর সার্ভারে প্রতি কোরে আলাদা হিপ + প্যারালাল GC থ্রেড, আর DATAS ট্র্যাফিক অনুযায়ী হিপ সাইজ ডাইনামিকালি অ্যাডজাস্ট করে।",
              en: "Per-core GC heaps with parallel threads for high throughput, plus DATAS dynamically right-sizing memory as load fluctuates.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "অদক্ষ পদ্ধতি: সিঙ্গেলটন ইভেন্টে আনসাবস্ক্রাইব না করা — শর্ট-লিভড সাবস্ক্রাইবার কখনোই GC হয় না!",
          en: "Anti-Pattern: Unsubscribed Event Handlers Pinning Short-Lived Objects Forever",
        },
        intro: {
          bn: "দেখো কীভাবে মাত্র ৫টি রিকোয়েস্ট হ্যান্ডলার ইভেন্টে সাবস্ক্রাইব করে `-=` না করায় `WeakReference` প্রমাণ করছে যে `GC.Collect(2)` চালানোর পরও একটি অবজেক্টও মেমোরি থেকে মুছেনি!",
          en: "Watch `WeakReference` prove that 5 short-lived handlers stay pinned in memory even after a full `GC.Collect(2)` simply because they forgot `-=`.",
        },
        lang: "csharp",
        code: `var bus = new EventBus();
var trackers = new List<WeakReference<RequestHandler>>();

void RunRequests()
{
    for (int i = 0; i < 5; i++)
    {
        var handler = new RequestHandler(bus);
        trackers.Add(new WeakReference<RequestHandler>(handler));
        // Request finishes here... handler goes out of local scope, BUT bus still references it!
    }
}

RunRequests();
GC.Collect(2, GCCollectionMode.Forced, blocking: true);
GC.WaitForPendingFinalizers();
GC.Collect(2, GCCollectionMode.Forced, blocking: true);

int leakedCount = trackers.Count(t => t.TryGetTarget(out _));
Console.WriteLine($"Handlers STILL alive in Gen 2 (LEAKED): {leakedCount}/5");

public sealed class EventBus { public event Action<string>? Published; }
public sealed class RequestHandler
{
    private readonly byte[] _state = new byte[10_000];
    public RequestHandler(EventBus bus) => bus.Published += OnPublished;
    private void OnPublished(string msg) => _ = _state.Length;
}`,
        output: `Handlers STILL alive in Gen 2 (LEAKED): 5/5`,
        whyItFailed: [
          {
            bn: "`bus.Published += OnPublished` তৈরি করেছে একটি ডেলিগেট যার `Target` সরাসরি `RequestHandler` ইন্সট্যান্সকে স্ট্রং রেফারেন্সে ধরে রেখেছে।",
            en: "`bus.Published += OnPublished` stores a delegate whose `.Target` holds a strong reference to each `RequestHandler` instance.",
          },
          {
            bn: "`EventBus` যতক্ষণ বেঁচে আছে (যেমন Singleton সার্ভিস), প্রতিটি `RequestHandler` ও তার `10 KB` বাফার Gen 2-এ জমতেই থাকবে—দিনশেষে OOM ক্র্যাশ!",
            en: "As long as `EventBus` lives, every `RequestHandler` and its 10 KB buffer remain permanently rooted in Gen 2 until the process runs out of memory.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: `IDisposable` দিয়ে `-=` আনসাবস্ক্রাইব করে ইভেন্ট লিক সম্পূর্ণ বন্ধ করা",
            en: "Step 1: Fixing the Event Leak Completely with `IDisposable` Unsubscription (`-=`)",
          },
          explain: {
            bn: "`RequestHandler`-এ `IDisposable` ইমপ্লিমেন্ট করে `Dispose()`-এ `bus.Published -= OnPublished` করলেই GC Root চেইন ছিঁড়ে যায় এবং সব ৫টি অবজেক্ট সাথে সাথে কালেক্ট হয়!",
            en: "Implementing `IDisposable` to execute `bus.Published -= OnPublished` severs the root chain so all 5 handlers are immediately reclaimed.",
          },
          lang: "csharp",
          code: `var bus = new EventBus();
var trackers = new List<WeakReference<SafeHandler>>();

void RunRequests()
{
    for (int i = 0; i < 5; i++)
    {
        using var handler = new SafeHandler(bus);
        trackers.Add(new WeakReference<SafeHandler>(handler));
    } // Dispose() runs here -> unsubscribes from bus!
}

RunRequests();
GC.Collect(2, GCCollectionMode.Forced, blocking: true);

int leakedCount = trackers.Count(t => t.TryGetTarget(out _));
Console.WriteLine($"Handlers alive after Dispose + GC: {leakedCount}/5");

public sealed class EventBus { public event Action<string>? Published; }
public sealed class SafeHandler : IDisposable
{
    private readonly EventBus _bus;
    public SafeHandler(EventBus bus) { _bus = bus; _bus.Published += OnPublished; }
    private void OnPublished(string msg) { }
    public void Dispose() => _bus.Published -= OnPublished;
}`,
          output: `Handlers alive after Dispose + GC: 0/5`,
          breakdown: [
            {
              bn: "স্কোপ শেষ হওয়ায় `using` ব্লক `Dispose()` চালিয়েছে এবং `-=` দিয়ে পাবলিশারের ইনভোকেশন লিস্ট থেকে ডেলিগেটটি সরিয়ে দিয়েছে।",
              en: "The `using` block invokes `Dispose()`, removing the delegate from `EventBus.Published` so no GC root retains the handler.",
            },
            {
              bn: "আধুনিক ASP.NET Core কোডে লং-লিভড C# ইভেন্টের চেয়ে `Channel<T>` বা `CancellationToken` স্কোপড সাবস্ক্রিপশন অনেক বেশি নিরাপদ।",
              en: "In modern ASP.NET Core, prefer scoped `Channel<T>` subscriptions or `IAsyncEnumerable<T>` over raw C# events on singletons.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: LOH (`85,000 B`) থ্রেশহোল্ড ও `POH` (`GC.AllocateArray`) বাস্তবে যাচাই করা",
            en: "Step 2: Verifying the Exact LOH Threshold (`85,000 B`) & POH Allocation",
          },
          explain: {
            bn: "দেখো কীভাবে `84,900` বাইটের অ্যারে `Gen 0`-এ যায়, অথচ `85,000` বাইটের অ্যারে (ও পিন্ড ছোট অ্যারে) সরাসরি `Gen 2` (LOH/POH)-এ অ্যালোকেট হয়।",
            en: "Observe how an 84,900-byte array lands in `Gen 0`, whereas an 85,000-byte array and a 256-byte pinned array land directly in generation `2` (LOH/POH).",
          },
          lang: "csharp",
          code: `byte[] justUnderLoh = new byte[84_900];
byte[] onLoh = new byte[85_000];
byte[] onPoh = GC.AllocateArray<byte>(256, pinned: true);

Console.WriteLine($"84,900 B array -> Gen {GC.GetGeneration(justUnderLoh)} (SOH)");
Console.WriteLine($"85,000 B array -> Gen {GC.GetGeneration(onLoh)} (LOH)");
Console.WriteLine($"256 B pinned   -> Gen {GC.GetGeneration(onPoh)} (POH)");`,
          output: `84,900 B array -> Gen 0 (SOH)
85,000 B array -> Gen 2 (LOH)
256 B pinned   -> Gen 2 (POH)`,
          breakdown: [
            {
              bn: "অ্যারে হেডার + মেটাডেটা ২৪ বাইট যোগ হয়, তাই ~84,976 বাইট পেলোড থেকেই মোট সাইজ `>= 85,000` বাইট হয়ে LOH-এ ঢুকে পড়ে!",
              en: "Remember the 24-byte array header counts toward object size—so `byte[84_976]` already crosses the 85,000-byte LOH boundary!",
            },
            {
              bn: "POH শুধুমাত্র ভ্যালু টাইপের (blittable / unmanaged) অ্যারে সাপোর্ট করে—রেফারেন্স টাইপের অ্যারে POH-এ পিন করা যায় না।",
              en: "The POH only accepts arrays of value types without object references (unmanaged/blittable elements).",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: Finalizer Queue ফাঁদ বনাম `GC.SuppressFinalize(this)` প্রমাণ করা",
            en: "Step 3: Proving the Finalizer Queue Trap vs. `GC.SuppressFinalize(this)`",
          },
          explain: {
            bn: "একই ক্লাসের দুটি ইন্সট্যান্স দেখো: একটি `Dispose()` কল করেছে (`SuppressFinalize`), অন্যটি করেনি। প্রথম `GC.Collect(0)`-এর পর যেটি ডিসপোজ হয়নি সেটি বেঁচে গিয়ে **Gen 1**-এ প্রোমোট হয়!",
            en: "Compare two instances of a finalizable class: the undisposed one survives the first `GC.Collect(0)` via the finalization queue, whereas the properly disposed one dies immediately.",
          },
          lang: "csharp",
          code: `int finalizerRuns = 0;

void CreateObjects()
{
    using var good = new FinalizableBox(() => Interlocked.Increment(ref finalizerRuns));
    var leaky = new FinalizableBox(() => Interlocked.Increment(ref finalizerRuns));
    _ = leaky; // Forgot Dispose()!
}

CreateObjects();
GC.Collect(0, GCCollectionMode.Forced, blocking: true);
GC.WaitForPendingFinalizers();

Console.WriteLine($"Finalizer executions (should be 1 for 'leaky', 0 for 'good'): {finalizerRuns}");

public sealed class FinalizableBox(Action onFinalize) : IDisposable
{
    public void Dispose() => GC.SuppressFinalize(this);
    ~FinalizableBox() => onFinalize();
}`,
          output: `Finalizer executions (should be 1 for 'leaky', 0 for 'good'): 1`,
          breakdown: [
            {
              bn: "`good` অবজেক্টটি `GC.SuppressFinalize(this)` কল করায় ফাইন্যালাইজার থ্রেড তাকে ছোঁয়নি এবং সে প্রথম Gen 0 কালেকশনেই সাথে সাথে মুক্ত হয়ে গেছে।",
              en: "`good` called `GC.SuppressFinalize(this)`, bypassing the finalizer thread and freeing memory on the first Gen 0 pass.",
            },
            {
              bn: "`leaky` অবজেক্টটি শুধু ফাইন্যালাইজার থ্রেডে রান করতেই একটি অতিরিক্ত GC সাইকেল (এবং প্রোমোশন) খরচ করেছে—তাই ম্যানেজড ক্লাসে কখনোই অকারণে `~Finalizer()` লিখো না!",
              en: "`leaky` forced an extra GC survival cycle and finalizer-thread invocation—never declare a finalizer on a class that owns only managed resources.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: `ConditionalWeakTable<TKey, TValue>` দিয়ে মেটাডেটা ক্যাশিং (জিরো মেমোরি লিক!)",
            en: "Step 4: Leak-Free Object Metadata Caching with `ConditionalWeakTable<TKey, TValue>`",
          },
          explain: {
            bn: "কোনো এক্সটার্নাল অবজেক্টের সাথে অতিরিক্ত মেটাডেটা জুড়ে দিতে গিয়ে সাধারণ `static ConcurrentDictionary<object, Meta>` ব্যবহার করলে ভয়াবহ লিক হয়—তার বদলে `ConditionalWeakTable` ব্যবহার করলে কী-অবজেক্ট মরার সাথে সাথেই ভ্যালুও GC হয়ে যায়!",
            en: "Attaching metadata to arbitrary objects via a `static ConcurrentDictionary<object, Meta>` leaks forever; `ConditionalWeakTable` holds keys weakly so entries vanish automatically when the key is collected.",
          },
          lang: "csharp",
          code: `using System.Runtime.CompilerServices;

var metadataTable = new ConditionalWeakTable<OrderDoc, string>();

WeakReference<OrderDoc> AttachMetadata()
{
    var doc = new OrderDoc("ORD-9001");
    metadataTable.Add(doc, "Computed-Audit-Hash-XYZ");
    Console.WriteLine($"While alive -> found metadata: {metadataTable.TryGetValue(doc, out var hash)} ({hash})");
    return new WeakReference<OrderDoc>(doc);
}

WeakReference<OrderDoc> weakDoc = AttachMetadata();
GC.Collect(2, GCCollectionMode.Forced, blocking: true);

Console.WriteLine($"After GC -> OrderDoc reclaimed? {!weakDoc.TryGetTarget(out _)}");

public sealed record OrderDoc(string Number);`,
          output: `While alive -> found metadata: True (Computed-Audit-Hash-XYZ)
After GC -> OrderDoc reclaimed? True`,
          breakdown: [
            {
              bn: "`ConditionalWeakTable` শুধুমাত্র রেফারেন্স টাইপ কী নেয় এবং কী-কে দুর্বলভাবে ধরে রাখে—ফলে ডকুমেন্টটি স্কোপ ছাড়লেই ক্যাশ এন্ট্রিও আপনাআপনি মুছে যায়।",
              en: "`ConditionalWeakTable` tracks object keys weakly so attached metadata never prevents the target object from being collected.",
            },
            {
              bn: "সতর্কতা: ভ্যালুর ভেতরে কী-এর স্ট্রং রেফারেন্স থাকলেও `.NET`-এর Ephemeron সাপোর্টের কারণে `ConditionalWeakTable` তা সঠিকভাবেই কালেক্ট করতে পারে (যেটি সাধারণ `WeakReference` ডিকশনারি পারে না)!",
              en: "Thanks to CLR ephemeron support, `ConditionalWeakTable` even collects cycles where the value references the key—something hand-rolled weak dictionaries cannot do.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "Pro .NET GC API ও কনফিগারেশন চিটশিট",
          en: "Pro .NET GC API & Runtime Config Cheat Sheet",
        },
        items: [
          {
            symbol: "GC.GetGCMemoryInfo()",
            context: { bn: "Runtime GC Telemetry", en: "Runtime GC Telemetry" },
            meaning: {
              bn: "বর্তমান হিপ সাইজ, জেনারেশন সাইজ, মেমোরি লোড, ফ্র্যাগমেন্টেশন ও শেষ GC পজের সময়সীমা রিটার্ন করে।",
              en: "Returns live heap size, generation sizes, memory load, fragmentation, and recent pause durations.",
            },
          },
          {
            symbol: "GC.AllocateArray<T>(n, pinned: true)",
            context: { bn: "Pinned Object Heap (POH)", en: "Pinned Object Heap (POH)" },
            meaning: {
              bn: "সরাসরি POH-এ পিন্ড অ্যারে তৈরি করে যাতে SOH-এর কম্প্যাকশন কখনোই বাধাগ্রস্ত না হয়।",
              en: "Allocates a pinned unmanaged-type array directly on the POH without fragmenting the SOH.",
            },
          },
          {
            symbol: "GC.SuppressFinalize(this)",
            context: { bn: "IDisposable Pattern", en: "IDisposable Pattern" },
            meaning: {
              bn: "CLR-কে জানায় রিসোর্স ডিসপোজ হয়ে গেছে, তাই ফাইন্যালাইজার কিউতে পাঠানোর দরকার নেই।",
              en: "Tells the GC that cleanup already ran so the object can skip the finalization queue and die in Gen 0.",
            },
          },
          {
            symbol: "ServerGarbageCollection + DATAS",
            context: { bn: ".csproj / runtimeconfig.json", en: ".csproj / runtimeconfig.json" },
            meaning: {
              bn: "ASP.NET Core সার্ভারে মাল্টি-কোর প্যারালাল GC চালু করে; .NET 9-এ DATAS ডিফল্টে হিপ সাইজ ডাইনামিকালি অপ্টিমাইজ করে।",
              en: "Enables per-core parallel GC heaps for servers; DATAS (default in .NET 9) dynamically shrinks/grows heaps with load.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "GC.CollectionCount(0) / GC.CollectionCount(2)",
          type: "int",
          value: "Cumulative Gen 0 vs Gen 2 GC counts",
          explanation: {
            bn: "স্বাস্থ্যকর .NET সার্ভারে Gen 0 : Gen 1 : Gen 2 অনুপাত সাধারণত 100 : 10 : 1 এর মতো হয়—Gen 2 খুব বেশি হলে Mid-Life Crisis বা LOH প্রেশার চলছে!",
            en: "Healthy apps see roughly 100:10:1 ratios across Gen 0:1:2; frequent Gen 2 collections signal LOH allocations or mid-life survival leaks.",
          },
        },
        {
          expr: "GCSettings.LargeObjectHeapCompactionMode = GCLargeObjectHeapCompactionMode.CompactOnce",
          type: "GCLargeObjectHeapCompactionMode",
          value: "Schedules one-time LOH compaction on next Gen 2 GC",
          explanation: {
            bn: "বিশেষ জরুরি অবস্থায় পরবর্তী Gen 2 কালেকশনে LOH কম্প্যাক্ট করতে অনুরোধ করে (স্থায়ী সমাধান হলো `ArrayPool<T>` ব্যবহার)।",
            en: "Requests a one-off LOH compaction on the next blocking Gen 2 GC (though pooling buffers is the true fix).",
          },
        },
        {
          expr: "GC.GetTotalPauseDuration()",
          type: "TimeSpan",
          value: "Total Stop-The-World pause time since process start",
          explanation: {
            bn: "প্রসেস শুরু হওয়ার পর থেকে GC মোট কতক্ষণ অ্যাপ্লিকেশন থ্রেড থামিয়েছে তা সরাসরি মাপার .NET 7+ API।",
            en: ".NET 7+ API measuring total cumulative Stop-The-World GC pause duration across the process lifetime.",
          },
        },
        {
          expr: "new WeakReference<T>(target)",
          type: "WeakReference<T>",
          value: "Non-rooting handle (TryGetTarget returns false after GC)",
          explanation: {
            bn: "অবজেক্টের দিকে রেফারেন্স রাখে কিন্তু GC-কে সেটি কালেক্ট করতে বাধা দেয় না।",
            en: "References an object without rooting it, allowing the GC to reclaim it whenever no strong roots remain.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "প্রোডাকশন .NET GC-এর ৩টি মারাত্মক ফাঁদ",
        en: "3 Deadly Production Traps in .NET Garbage Collection",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: স্ট্যাটিক ডিকশনারিতে আনবাউন্ডেড ক্যাশ রাখা (স্লো OOM মেমোরি লিক)",
            en: "Trap 1: Unbounded `static ConcurrentDictionary` Used as a Cache (Slow OOM Leak)",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `// BUG: Static root grows forever without eviction or size cap!
public static class UserProfileCache
{
    private static readonly ConcurrentDictionary<string, byte[]> _cache = new();
    public static byte[] GetOrAdd(string id, Func<string, byte[]> load) => _cache.GetOrAdd(id, load);
}`,
          errorOutput: `Gen 2 heap climbs 200 MB -> 1.8 GB -> 4.0 GB -> Pod OOMKilled (Exit Code 137)!`,
          correctCode: `// SAFE: Bounded IMemoryCache with SizeLimit + Expiration (or HybridCache)
using var cache = new Microsoft.Extensions.Caching.Memory.MemoryCache(
    new Microsoft.Extensions.Caching.Memory.MemoryCacheOptions { SizeLimit = 10_000 });

cache.Set("user:42", payloadBytes, new Microsoft.Extensions.Caching.Memory.MemoryCacheEntryOptions()
    .SetSize(1)
    .SetAbsoluteExpiration(TimeSpan.FromMinutes(10)));`,
          explanation: {
            bn: "যেকোনো `static` ফিল্ড হলো পার্মানেন্ট GC Root! তাই `ConcurrentDictionary`-কে কখনোই TTL ও `SizeLimit` ছাড়া ক্যাশ হিসেবে ব্যবহার করো না।",
            en: "Every `static` field is a permanent GC Root. Never use an unbounded `ConcurrentDictionary` as a cache—always enforce size limits and TTL eviction.",
          },
        },
        {
          title: {
            bn: "Trap 2: ল্যাম্বডা/ক্লোজার বড় অবজেক্ট ক্যাপচার করে তাকে অজান্তেই Gen 2-এ ধরে রাখা",
            en: "Trap 2: Long-Lived Lambda Closure Accidentally Capturing a Heavy Object Graph",
          },
          severity: "perf",
          lang: "csharp",
          incorrectCode: `public sealed class ReportJob
{
    private readonly byte[] _hugePayload = new byte[5_000_000]; // 5 MB on LOH!
    public string ReportId { get; } = "RPT-1";

    // BUG: Capturing 'ReportId' implicitly captures 'this' — keeping the 5 MB _hugePayload alive!
    public Func<string> CreateLabelCallback() => () => $"Report:{ReportId}";
}`,
          errorOutput: `Retained size of tiny Func<string> callback = 5,000,064 bytes on LOH!`,
          correctCode: `public sealed class ReportJob
{
    private readonly byte[] _hugePayload = new byte[5_000_000];
    public string ReportId { get; } = "RPT-1";

    // SAFE: Copy only the tiny string into a local variable before capturing!
    public Func<string> CreateLabelCallback()
    {
        string id = ReportId;
        return () => $"Report:{id}";
    }
}`,
          explanation: {
            bn: "ইনস্ট্যান্স প্রপার্টি `ReportId` ল্যাম্বডায় ব্যবহার করলে কম্পাইলার গোপনে পুরো `this` রেফারেন্স ক্যাপচার করে—ফলে `ReportJob`-এর ভেতরের ৫ MB `_hugePayload`-ও কখনো GC হয় না! সবসময় লোকাল ভ্যারিয়েবলে কপি করে নাও (অথবা `static` ল্যাম্বডা লেখো)।",
            en: "Referencing an instance property inside a lambda captures `this` (the entire object graph). Copy only the needed field into a local variable so the 5 MB buffer can be collected immediately.",
          },
        },
        {
          title: {
            bn: "Trap 3: ডকার/কুবারনেটিসে Server GC মেমোরি লিমিট না বুঝে OOMKill খাওয়া",
            en: "Trap 3: Ignoring Container Memory Limits Under Server GC (OOMKilled in Kubernetes)",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `<!-- Risky on tiny 256MB containers if old .NET or manual override disables container awareness -->
<PropertyGroup>
  <ServerGarbageCollection>true</ServerGarbageCollection>
  <GarbageCollectionAdaptationMode>0</GarbageCollectionAdaptationMode>
</PropertyGroup>`,
          errorOutput: `Server GC reserves 16 per-core heaps -> exceeds 256 MiB cgroup limit -> OOMKilled!`,
          correctCode: `<!-- .NET 8/9 best practice: keep DATAS enabled (default in .NET 9) or cap heap hard limit -->
<PropertyGroup>
  <ServerGarbageCollection>true</ServerGarbageCollection>
  <GarbageCollectionAdaptationMode>1</GarbageCollectionAdaptationMode>
</PropertyGroup>`,
          explanation: {
            bn: "উচ্চ-কোর হোস্টে (যেমন ৬৪ কোর) ছোট মেমোরি লিমিটের (২৫৬–৫১২ MB) কন্টেইনারে ক্লাসিক Server GC অনেকগুলো হিপ তৈরি করে অতিরিক্ত মেমোরি ধরে রাখতে পারে। .NET 8/9-এ **DATAS** (`GarbageCollectionAdaptationMode=1`, .NET 9-এ ডিফল্ট!) লোড অনুযায়ী হিপ সংখ্যা ও সাইজ ডাইনামিকালি কমায়-বাড়ায়—আর খুব ছোট কন্টেইনারে Workstation GC অনেক সময় বেশি সাশ্রয়ী হয়।",
            en: "Classic Server GC creates per-core heaps that can over-commit small containers on high-core nodes. Keep **DATAS** enabled (default in .NET 9) or set `DOTNET_GCHeapHardLimit` / Workstation GC for tiny pods.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "আধুনিক .NET 7/8/9 GC বিবর্তন: Segments -> Regions ও Background Concurrent GC",
          en: "Modern .NET 7/8/9 GC Evolution: Segments -> Regions & Background GC",
        },
        intro: {
          bn: "পুরনো বইগুলোতে .NET GC-কে বিশাল ফিক্সড মেমোরি **Segments** হিসেবে বর্ণনা করা আছে—কিন্তু .NET 7+ (৬৪-বিট)-এ Microsoft GC-কে সম্পূর্ণ নতুন **Regions** আর্কিটেকচারে আপগ্রেড করেছে!",
          en: "Older articles describe fixed multi-megabyte GC **Segments**, but 64-bit .NET 7+ modernized the heap into flexible **Regions**.",
        },
        blocks: [
          {
            title: {
              bn: "১. GC Regions (.NET 7+): নমনীয় জেনারেশন ও দ্রুত মেমোরি রিটার্ন",
              en: "1. GC Regions (.NET 7+): Flexible Generations & Faster OS Memory Release",
            },
            body: {
              bn: "আগে পুরো Ephemeral Segment (`Gen 0` + `Gen 1` + আংশিক `Gen 2`) একসাথে বাঁধা থাকত। এখন হিপ ভাগ থাকে ছোট ছোট ৪ MB **Regions**-এ—প্রতিটি রিজিয়ন এককভাবে `Gen 0`, `Gen 1`, `Gen 2`, `LOH` বা `POH` হিসেবে কাজ করতে পারে এবং খালি হলেই সাথে সাথে OS-কে মেমোরি ফেরত দেওয়া যায়!",
              en: "Instead of monolithic segments, the 64-bit heap consists of smaller 4 MB **Regions** dynamically assigned to `Gen 0`, `Gen 1`, `Gen 2`, `LOH`, or `POH`—allowing empty regions to be decommitted back to the OS rapidly.",
            },
          },
          {
            title: {
              bn: "২. Background Gen 2 GC: অ্যাপ না থামিয়েই বড় কালেকশন",
              en: "2. Background Gen 2 GC: Collecting Gen 2 Concurrently with App Threads",
            },
            body: {
              bn: "ডিফল্ট **Background GC** (`Concurrent`) চলাকালীন Gen 2 মার্ক ও সুইপ ব্যাকগ্রাউন্ড থ্রেডে অ্যাপ্লিকেশন চলার সাথে সাথেই হতে থাকে—এবং এই সময়েও তোমার অ্যাপ্লিকেশন `Gen 0` অ্যালোকেশন ও ফোরগ্রাউন্ড `Gen 0`/`Gen 1` কালেকশন চালিয়ে যেতে পারে! ফলে বড় হিপেও Stop-The-World পজ মাত্র কয়েক মিলিসেকেন্ডে সীমাবদ্ধ থাকে।",
              en: "Under default **Background GC**, expensive Gen 2 mark/sweep runs concurrently on a background thread while your app keeps allocating and even performs foreground Gen 0/1 collections—dramatically shrinking pause times.",
            },
          },
        ],
        checklist: [
          {
            bn: "`>= 85,000` বাইটের বাফার লুপ বা রিকোয়েস্টে `new` না করে `ArrayPool<T>.Shared` দিয়ে রিসাইকেল করছি।",
            en: "Avoided per-request LOH (`>= 85,000 B`) allocations by reusing buffers via `ArrayPool<T>.Shared`.",
          },
          {
            bn: "লং-লিভড পিন্ড I/O বাফার `GC.AllocateArray<T>(..., pinned: true)` দিয়ে POH-এ অ্যালোকেট করছি।",
            en: "Allocated long-lived pinned buffers on the POH via `GC.AllocateArray(..., pinned: true)`.",
          },
          {
            bn: "সব `IDisposable` + ফাইন্যালাইজার ক্লাসে `GC.SuppressFinalize(this)` কল করেছি (এবং সাধারণ ক্লাসে ফাইন্যালাইজার বাদ দিয়েছি)।",
            en: "Called `GC.SuppressFinalize(this)` in `Dispose()` and eliminated unnecessary custom finalizers.",
          },
          {
            bn: "স্ট্যাটিক ক্যাশ বাউন্ডেড রেখেছি, ইভেন্ট সাবস্ক্রিপশনে `-=` নিশ্চিত করেছি এবং ক্লোজারে `this` ক্যাপচার এড়িয়েছি।",
            en: "Bounded all caches, unsubscribed event listeners (`-=`), and avoided capturing `this` in long-lived lambdas.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: লিক-ফ্রি `WeakEventCache` ও জেনারেশন মনিটর তৈরি করো",
          en: "Mini Challenge: Build a Leak-Free `WeakReference` Object Tracker & GC Monitor",
        },
        prompt: {
          bn: "একটি হেল্পার ফাংশন লেখো যা: (১) একটি `WeakReference<byte[]>` তৈরি করে (ভেতরের বাফারটি `90_000` বাইট — LOH!), (২) প্রথম `GC.GetGeneration` প্রিন্ট করে (`2`), (৩) স্ট্রং রেফারেন্স ছেড়ে `GC.Collect(2)` চালানোর পর প্রমাণ করে যে `TryGetTarget` এখন `false` এবং `GC.CollectionCount(2)` বেড়েছে।",
          en: "Write a helper that: (1) creates a `90,000`-byte LOH buffer and wraps it in `WeakReference<byte[]>`, (2) prints its initial generation (`2`), and (3) drops the strong reference, runs `GC.Collect(2)`, and verifies `TryGetTarget` is `false` while `GC.CollectionCount(2)` incremented.",
        },
        hint: {
          bn: "বাফার তৈরির কাজটি একটি আলাদা নন-ইনলাইনড মেথডে (`[MethodImpl(MethodImplOptions.NoInlining)]`) রাখো যাতে `Main`-এর লোকাল ভ্যারিয়েবল তাকে রুট করে না রাখে।",
          en: "Create the buffer inside a `[MethodImpl(MethodImplOptions.NoInlining)]` helper so the caller's stack frame does not keep a local strong root alive.",
        },
        lang: "csharp",
        sampleSolution: `using System.Runtime.CompilerServices;

int gen2Before = GC.CollectionCount(2);
WeakReference<byte[]> weakLoh = AllocateLohBuffer();

GC.Collect(2, GCCollectionMode.Forced, blocking: true);
int gen2After = GC.CollectionCount(2);

Console.WriteLine($"Alive after Gen 2 GC? {weakLoh.TryGetTarget(out _)}");
Console.WriteLine($"Gen 2 collections: {gen2Before} -> {gen2After}");

[MethodImpl(MethodImplOptions.NoInlining)]
static WeakReference<byte[]> AllocateLohBuffer()
{
    var loh = new byte[90_000];
    Console.WriteLine($"Initial generation of 90,000 B buffer: Gen {GC.GetGeneration(loh)}");
    return new WeakReference<byte[]>(loh);
}`,
      },
      nextBridge: {
        text: {
          bn: "তুমি শিখলে GC কীভাবে হিপ পরিষ্কার করে এবং কেন অপ্রয়োজনীয় অ্যালোকেশনই পারফরম্যান্সের প্রধান শত্রু। এবার আসল সুপারপাওয়ার: **`Span<T>`**, **`ReadOnlySpan<T>`**, **`Memory<T>`**, `stackalloc` এবং **`ArrayPool<T>`** দিয়ে কীভাবে পুরোপুরি **Zero-Allocation** পার্সিং ও হাই-থ্রুপুট কোড লিখবে!",
          en: "You now understand how the GC reclaims memory—and why the fastest GC is the one that never has to run. Next, unlock .NET's zero-allocation superpower: **`Span<T>`**, **`ReadOnlySpan<T>`**, **`Memory<T>`**, `stackalloc`, and **`ArrayPool<T>`**!",
        },
        nextSlug: "dotnet-zero-alloc-span",
        nextTitle: {
          bn: "Zero-Allocation .NET: `Span<T>`, `Memory<T>`, `stackalloc` ও `ArrayPool<T>`",
          en: "Zero-Allocation .NET: `Span<T>`, `Memory<T>`, `stackalloc` & `ArrayPool<T>`",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 27: Zero-Allocation .NET: Span<T>, ReadOnlySpan<T>, Memory<T>, stackalloc & Pooling
  // =========================================================================
  {
    slug: "dotnet-zero-alloc-span",
    stageId: 1,
    order: 27,
    csharpCurriculumTier: 4,
    codeMode: "csharp-only",
    title: {
      bn: "Zero-Allocation .NET: `Span<T>`, `Memory<T>`, `stackalloc` ও `ArrayPool<T>`",
      en: "Zero-Allocation .NET: `Span<T>`, `Memory<T>`, `stackalloc` & `ArrayPool<T>`",
    },
    shortTitle: {
      bn: "Span<T> & Zero-Alloc",
      en: "Span<T> & Zero-Alloc",
    },
    summary: {
      bn: "স্ট্যাক-অনলি **`Span<T>` ও `ReadOnlySpan<T>`** (`ref struct`, interior pointer + length) দিয়ে জিরো-অ্যালোকেশন স্ট্রিং/CSV/UTF-8 পার্সিং, `async` বাউন্ডারির জন্য **`Memory<T>`** (কেন `Span<T>` কখনো `await` পেরোতে পারে না!), নিরাপদ **`stackalloc` থ্রেশহোল্ড**, এবং **`ArrayPool<T>.Shared` / `ObjectPool<T>`** দিয়ে বাফার পুনর্ব্যবহার আয়ত্ত করো।",
      en: "Master stack-only **`Span<T>` & `ReadOnlySpan<T>`** (`ref struct` interior pointer + length) for zero-allocation string/CSV/UTF-8 parsing, **`Memory<T>`** across `async` boundaries (why `Span<T>` cannot cross `await`!), safe **`stackalloc` thresholds**, and **`ArrayPool<T>.Shared` / `ObjectPool<T>`** buffer reuse.",
    },
    readMinutes: 23,
    difficulty: "Advanced",
    prerequisites: ["dotnet-pro-gc-generations"],
    whyItMatters: {
      bn: "ASP.NET Core (Kestrel) যে আজ পৃথিবীর অন্যতম দ্রুততম ওয়েব সার্ভার—Rust ও C++ ফ্রেমওয়ার্কের সাথে পাল্লা দিয়ে প্রতি সেকেন্ডে মিলিয়ন রিকোয়েস্ট সার্ভ করে—তার পেছনের গোপন অস্ত্রই হলো **`Span<T>`**, **`Memory<T>`** এবং **`ArrayPool<T>`**। সাধারণ `string.Split()`, `Substring()`, আর প্রতি রিকোয়েস্টে `new byte[]` বাদ দিয়ে স্লাইসিং ও পুলিং শিখলেই তোমার সার্ভিসের অ্যালোকেশন ৯০–১০০% কমে যায় এবং GC পজ প্রায় শূন্যে নেমে আসে!",
      en: "The reason ASP.NET Core's Kestrel server rivals C++ and Rust in TechEmpower benchmarks—handling millions of requests per second—is **`Span<T>`**, **`Memory<T>`**, and **`ArrayPool<T>`**. Replacing `string.Split()`, `Substring()`, and per-request `new byte[]` with zero-copy slicing and pooled buffers cuts allocations by 90–100% and eliminates GC tail-latency spikes.",
    },
    mentalModel: {
      heading: {
        bn: "`Span<T>` হলো একটি নিরাপদ ১৬-বাইট জানালার ফ্রেম (`ref T` + `Length`) — ডেটা কপি না করেই স্ট্যাক, হিপ বা নেটিভ মেমোরির যেকোনো অংশ দেখায়!",
        en: "`Span<T>` Is a Safe 16-Byte Window (`ref T` + `Length`) Viewing Any Contiguous Memory — Stack, Managed Heap, or Native — With Zero Copies",
      },
      paragraphs: [
        {
          bn: "**১. `Span<T>` ও `ReadOnlySpan<T>`-এর ভেতরকার গঠন (`ref struct`):** ৬৪-বিট .NET-এ একটি `Span<T>` মাত্র **১৬ বাইট** জায়গা নেয়: ৮ বাইট **managed interior pointer (`ref T`)** + ৪ বাইট **`int _length`** (+ ৪ বাইট প্যাডিং)। এটি স্ট্রিংয়ের মাঝখানে (`str.AsSpan(5, 4)`), অ্যারের মাঝখানে (`arr.AsSpan(2..8)`), স্ট্যাক বাফার (`stackalloc byte[128]`), কিংবা নেটিভ `Marshal.AllocHGlobal` পয়েন্টারের ওপর একটি একীভূত, বাউন্ডস-চেকড উইন্ডো তৈরি করে—কিন্তু **১ বাইটও হিপ অ্যালোকেশন বা কপি করে না!**",
          en: "**1. Inside `Span<T>` & `ReadOnlySpan<T>` (`ref struct`):** On 64-bit .NET, a `Span<T>` is just **16 bytes**: an 8-byte **managed interior pointer (`ref T`)** plus a 4-byte **`int _length`** (+ padding). It provides one unified, bounds-checked view over a `string`, a managed `T[]`, a `stackalloc` stack buffer, or native unmanaged memory—with **zero heap allocations and zero copying**.",
        },
        {
          bn: "**২. কেন `Span<T>` স্ট্যাক-অনলি এবং কেন `async`/`await`-এ `Memory<T>` লাগে:** `Span<T>` একটি **`ref struct`**। এটিকে হিপে রাখা নিষিদ্ধ (কোনো `class`-এর ফিল্ড হতে পারে না, `object`-এ বক্স হতে পারে না, ল্যাম্বডায় ক্যাপচার হতে পারে না, এবং `await`-এর ওপারে জীবিত থাকতে পারে না) — কারণ: (ক) এটি `stackalloc` করা স্ট্যাক মেমোরি পয়েন্ট করতে পারে (মেথড রিটার্ন করলে ড্যাংলিং পয়েন্টার হয়ে যেত!), এবং (খ) ১৬-বাইট `ref T` + `Length` হিপে দুটি থ্রেডে একসাথে লিখলে **struct tearing** হয়ে মেমোরি সেফটি ভেঙে যেত! `async` মেথডের ভেতরে `await`-এর ওপারে বাফার পাঠাতে হলে তাই হিপ-সেফ **`Memory<T>`** / **`ReadOnlyMemory<T>`** ব্যবহার করো, আর সিনক্রোনাস হেল্পারের ভেতরে `.Span` প্রপার্টি দিয়ে দ্রুত কাজ সারো।",
          en: "**2. Why `Span<T>` Is Stack-Only & Why `Memory<T>` Bridges `async`:** `Span<T>` is a **`ref struct`** that the compiler forbids from escaping to the heap (no class fields, no boxing, no lambda captures, no surviving across `await`). Why? First, a span might point to a caller's `stackalloc` frame that vanishes on return; second, tearing a 16-byte pointer+length struct across threads on the heap would break memory safety! Use **`Memory<T>`** / **`ReadOnlyMemory<T>`** across `async` boundaries and extract `.Span` inside synchronous inner loops.",
        },
        {
          bn: "**৩. `stackalloc` থ্রেশহোল্ড ও `ArrayPool<T>.Shared` / `ObjectPool<T>`:** ছোট অস্থায়ী বাফারের জন্য (`<= 256` বা `<= 1024` বাইট) `Span<byte> buf = stackalloc byte[256];` শূন্য GC খরচে স্ট্যাকে মেমোরি দেয়। কিন্তু বড় সাইজের জন্য (বা আনট্রাস্টেড ইউজার ইনপুটের দৈর্ঘ্য হলে!) কখনোই `stackalloc` করো না—নইলে `StackOverflowException` হয়ে প্রসেস তাৎক্ষণিক ক্র্যাশ করবে! প্রোডাকশন প্যাটার্ন হলো **হাইব্রিড বাফার**: ছোট হলে `stackalloc`, বড় হলে **`ArrayPool<byte>.Shared.Rent(size)`** এবং `try/finally`-এ **`Return(rented)`**! আর পুনর্ব্যবহারযোগ্য ক্লাস অবজেক্ট (যেমন `StringBuilder`) পুল করতে ব্যবহার করো `Microsoft.Extensions.ObjectPool`-এর **`ObjectPool<T>`**।",
          en: "**3. Safe `stackalloc` Thresholds & `ArrayPool<T>` / `ObjectPool<T>`:** For tiny scratch buffers (`<= 256–1024` bytes), `stackalloc` allocates directly on the thread stack at zero GC cost. Never `stackalloc` inside a loop or with untrusted lengths—overflowing the ~1 MB stack triggers an uncatchable `StackOverflowException`! Use the **hybrid pattern**: `stackalloc` below a small threshold, otherwise `ArrayPool<T>.Shared.Rent(n)` paired with `try/finally Return(...)`. For reusable reference objects like `StringBuilder`, use `ObjectPool<T>`.",
        },
      ],
      analogy: {
        bn: "একটি মোটা বইয়ের কথা ভাবো: পুরনো `Substring()` ও `Split()` হলো প্রতিটি লাইন পড়ার জন্য ফটোকপি মেশিনে নতুন পাতা ছাপানো (হিপে প্রচুর কাগজ জমে = GC প্রেশার)। **`ReadOnlySpan<char>`** হলো একটি স্লাইডিং বুকমার্ক ফ্রেম — মূল বইয়ের ওপরেই ফ্রেমটা বসিয়ে পড়া, কোনো ফটোকপি ছাড়াই! আর **`ArrayPool<T>`** হলো লাইব্রেরির রিডিং নোটবুক: কাজ শেষে মুছে ফেরত দিয়ে যাও, যাতে পরের রিকোয়েস্ট নতুন নোটবুক না কিনেই ওটাই ব্যবহার করতে পারে!",
        en: "Imagine reading a thick book: `Substring()` and `Split()` photocopy every sentence onto fresh sheets of paper (flooding the heap with garbage). **`ReadOnlySpan<char>`** is a sliding window frame placed directly over the original page—zero photocopies! And **`ArrayPool<T>`** is a reusable dry-erase whiteboard borrowed for one request and returned in `finally` for the next!",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: নিচের লাইনটি চালালে `buf.Length` কত হতে পারে?\n\n`byte[] buf = ArrayPool<byte>.Shared.Rent(1_000);`\n\n(ক) সবসময় ঠিক `1,000`\n(খ) **`>= 1,000` (যেমন `1,024` — পাওয়ার-অফ-টু বাকেট!), এবং আগের ব্যবহারকারীর পুরনো বাইটও ভেতরে থাকতে পারে!**",
        en: "Predict first: after executing `byte[] buf = ArrayPool<byte>.Shared.Rent(1_000);`, what is true about `buf.Length` and its initial contents?\n\n(A) Always exactly `1,000`, zero-initialized\n(B) **`>= 1,000` (e.g., `1,024` power-of-2 bucket), and it may contain stale dirty bytes from a previous renter!**",
      },
      answer: {
        bn: "সঠিক উত্তর **(খ)**! `ArrayPool<T>.Shared.Rent(minimumLength)` ন্যূনতম `minimumLength` বা তার **বড়** অ্যারে রিটার্ন করে (যেমন ১,০০০ চাইলে ১,০২৪ বাইটের বাকেট!) এবং পারফরম্যান্সের জন্য সেটি জিরো-ক্লিয়ার করে না! তাই সবসময় **`buf.AsSpan(0, exactLength)`** স্লাইস করে কাজ করো, এবং সেন্সিটিভ ডেটা (টোকেন/পাসওয়ার্ড) রাখলে `Return(buf, clearArray: true)` পাস করো!",
        en: "The answer is **(B)**! `ArrayPool<T>.Shared.Rent(minimumLength)` returns an array of **at least** `minimumLength` (typically power-of-2 buckets like `1,024`), and it is NOT zeroed out! Always slice **`buf.AsSpan(0, exactLength)`**, and pass `clearArray: true` to `Return` if the buffer held secrets or reference types.",
      },
    },
    visualizerId: "dotnet-span-slice",
    visualizerIntro: {
      bn: "নিচের **Zero-Allocation `Span<T>` / `ReadOnlySpan<T>` Slicing** ভিজ্যুয়ালাইজারে দেখো কীভাবে `string.Split()` অনেকগুলো হিপ অবজেক্ট বানায়, অথচ `ReadOnlySpan<char>.Slice()` মূল বাফারের ওপরেই ইন্টেরিয়র পয়েন্টার + লেন্থ সরিয়ে **০ বাইটে** CSV/টোকেন পার্স করে!",
      en: "Use the **Zero-Allocation `Span<T>` / `ReadOnlySpan<T>` Slicing** visualizer below to compare heap-heavy `string.Split()` against zero-copy interior-pointer slicing over the original buffer.",
    },
    codeExample: {
      title: {
        bn: "Zero-Allocation CSV ও UTF-8 পার্সিং + Hybrid `stackalloc`/`ArrayPool<T>` + `Memory<T>` Async বাউন্ডারি",
        en: "Zero-Allocation CSV & UTF-8 Parsing + Hybrid `stackalloc`/`ArrayPool<T>` + `Memory<T>` Async Boundary",
      },
      description: {
        bn: "একটি সম্পূর্ণ .NET 8/9 প্রোগ্রাম যা ০ বাইট অ্যালোকেশনে CSV ও UTF-8 বাইট পার্স করে, হাইব্রিড `stackalloc` + `ArrayPool<byte>.Shared` ব্যবহার করে, এবং `ReadOnlyMemory<byte>` দিয়ে `async` বাউন্ডারি নিরাপদে পার হয়।",
        en: "A runnable .NET 8/9 benchmark demonstrating 0-byte CSV and UTF-8 parsing via `ReadOnlySpan`, hybrid `stackalloc` + `ArrayPool<byte>.Shared`, and crossing `async` boundaries with `ReadOnlyMemory<byte>`.",
      },
      c: {
        code: `// This lesson focuses on C# Span<T>, ReadOnlySpan<T>, Memory<T>, stackalloc, and ArrayPool<T>.
// In C, manual (ptr, len) pairs give zero-copy slicing but without compiler bounds or lifetime checks.
#include <stdio.h>
int main(void) {
    printf("Open the C# tab for the live zero-allocation Span<T> and ArrayPool<T> demo.\\n");
    return 0;
}`,
        note: {
          bn: "এই লেসনটি .NET Zero-Allocation `Span<T>`-কেন্দ্রিক (`csharp-only` মোডে C ট্যাব লুকানো থাকে)।",
          en: "This lesson focuses on .NET `Span<T>` & pooling (hidden under `csharp-only` mode).",
        },
        runCmd: "gcc note.c -o note && ./note",
      },
      rust: {
        code: `// This lesson focuses on C# Span<T>, ReadOnlySpan<T>, Memory<T>, stackalloc, and ArrayPool<T>.
// Rust slices (&[T], &str) provide compile-time borrow-checked zero-copy slicing natively.
fn main() {
    println!("Open the C# tab for the live zero-allocation Span<T> and ArrayPool<T> demo.");
}`,
        note: {
          bn: "এই লেসনটি .NET Zero-Allocation `Span<T>`-কেন্দ্রিক (`csharp-only` মোডে Rust ট্যাব লুকানো থাকে)।",
          en: "This lesson focuses on .NET `Span<T>` & pooling (hidden under `csharp-only` mode).",
        },
        runCmd: "rustc note.rs && ./note",
      },
      csharp: {
        code: `using System.Buffers;
using System.Buffers.Text;

const string CsvLine = "1024,4500,899,12000,310";

// Warmup JIT
_ = SumCsvZeroAlloc(CsvLine.AsSpan());

// 1. Zero-allocation CSV integer sum using ReadOnlySpan<char>
long beforeSpan = GC.GetAllocatedBytesForCurrentThread();
int csvSum = SumCsvZeroAlloc(CsvLine.AsSpan());
long spanAlloc = GC.GetAllocatedBytesForCurrentThread() - beforeSpan;

// 2. Zero-allocation UTF-8 parsing directly from byte literal (C# 11+ "..."u8)
ReadOnlySpan<byte> utf8Price = "49995"u8;
Utf8Parser.TryParse(utf8Price, out int parsedCents, out int consumed);

// 3. Hybrid stackalloc + ArrayPool<byte> pattern (safe against StackOverflowException!)
int checksumSmall = ComputeXorChecksum(64);
int checksumLarge = ComputeXorChecksum(4096);

// 4. Crossing an async boundary safely via ReadOnlyMemory<byte>
ReadOnlyMemory<byte> packet = new byte[] { 10, 20, 30, 40 };
int asyncSum = await SumPacketAsync(packet);

Console.WriteLine($"CSV Sum={csvSum} | Span Allocated={spanAlloc} bytes");
Console.WriteLine($"UTF-8 Parsed={parsedCents} cents ({consumed} bytes consumed, 0 strings created!)");
Console.WriteLine($"Hybrid Checksums -> small(stackalloc)={checksumSmall}, large(ArrayPool)={checksumLarge}");
Console.WriteLine($"Async ReadOnlyMemory<byte> sum={asyncSum}");

static int SumCsvZeroAlloc(ReadOnlySpan<char> line)
{
    int sum = 0;
    while (!line.IsEmpty)
    {
        int comma = line.IndexOf(',');
        ReadOnlySpan<char> token = comma < 0 ? line : line[..comma];
        sum += int.Parse(token);
        line = comma < 0 ? ReadOnlySpan<char>.Empty : line[(comma + 1)..];
    }
    return sum;
}

static int ComputeXorChecksum(int size)
{
    const int StackThreshold = 256;
    byte[]? rented = size > StackThreshold ? ArrayPool<byte>.Shared.Rent(size) : null;
    try
    {
        Span<byte> buffer = rented is null
            ? stackalloc byte[size]
            : rented.AsSpan(0, size); // CRITICAL: slice to exact 'size', not rented.Length!

        int xor = 0;
        for (int i = 0; i < buffer.Length; i++)
        {
            buffer[i] = (byte)(i & 0xFF);
            xor ^= buffer[i];
        }
        return xor;
    }
    finally
    {
        if (rented is not null)
            ArrayPool<byte>.Shared.Return(rented);
    }
}

static async Task<int> SumPacketAsync(ReadOnlyMemory<byte> memory)
{
    await Task.Yield(); // Span<T> CANNOT survive here, but ReadOnlyMemory<byte> CAN!
    return SumSynchronously(memory.Span);
}

static int SumSynchronously(ReadOnlySpan<byte> span)
{
    int total = 0;
    foreach (byte b in span) total += b;
    return total;
}`,
        note: {
          bn: "খেয়াল করো: C# 11+ এর `\"49995\"u8` লিটারাল কোনো হিপ অ্যালোকেশন ছাড়াই সরাসরি অ্যাসেম্বলির রো ডেটা সেগমেন্টে পয়েন্ট করা `ReadOnlySpan<byte>` দেয়—নেটওয়ার্ক ও JSON পার্সারে এটি গেম-চেঞ্জার!",
          en: "Notice C# 11+'s `\"49995\"u8` literal creates a `ReadOnlySpan<byte>` pointing directly into the assembly's read-only data segment—zero heap allocations for UTF-8 protocol parsing!",
        },
        runCmd: "dotnet run -c Release",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "`Span<T>` ও `ReadOnlySpan<T>` = ১৬ বাইট স্ট্যাক-অনলি জিরো-কপি স্লাইসিং", en: "`Span<T>` & `ReadOnlySpan<T>` = 16-Byte Stack-Only Zero-Copy Slicing" },
        detail: {
          bn: "`string.Split()` ও `Substring()` বাদ দিয়ে `AsSpan()`, রেঞ্জ স্লাইস `span[..idx]`, `int.Parse(ReadOnlySpan<char>)` এবং `Utf8Parser` ব্যবহার করলে পার্সিংয়ের হিপ অ্যালোকেশন ০ বাইটে নেমে আসে।",
          en: "Replacing `Split()`/`Substring()` with `AsSpan()`, range slices `span[..idx]`, `int.Parse(ReadOnlySpan<char>)`, and `Utf8Parser` drops parsing allocations to 0 bytes.",
        },
      },
      {
        title: { bn: "`Span<T>` কখনো `await` পেরোতে পারে না — `async` বাউন্ডারিতে `Memory<T>` ব্যবহার করো", en: "`Span<T>` Cannot Cross `await` — Use `Memory<T>` Across Async Boundaries" },
        detail: {
          bn: "`async` মেথডের লোকাল ভ্যারিয়েবল হিপে হোয়েস্ট হয় (state machine), যেখানে `ref struct` নিষিদ্ধ! তাই `async` প্যারামিটারে `ReadOnlyMemory<T>` নাও এবং সিনক্রোনাস হেল্পারে `.Span` ব্যবহার করো।",
          en: "`async` state machines hoist locals onto the heap where `ref struct` is forbidden; accept `ReadOnlyMemory<T>` at async boundaries and read `.Span` synchronously.",
        },
      },
      {
        title: { bn: "হাইব্রিড প্যাটার্ন: ছোট বাফারে `stackalloc` (`<= 256–1024 B`), বড় হলে `ArrayPool<T>.Shared`", en: "Hybrid Buffer Pattern: `stackalloc` for Small Sizes (`<= 256–1024 B`), `ArrayPool<T>.Shared` for Large" },
        detail: {
          bn: "কখনো লুপের ভেতরে বা আনট্রাস্টেড লেন্থে `stackalloc` করো না; আর `ArrayPool.Rent(n)` সবসময় `>= n` ও অপরিষ্কার বাফার দেয়—তাই `.AsSpan(0, n)` ও `try/finally Return` বাধ্যতামূলক!",
          en: "Never `stackalloc` in a loop or on untrusted sizes; always slice `rented.AsSpan(0, n)` and return rented buffers in `finally`.",
        },
      },
      {
        title: { bn: "`ObjectPool<T>` ও `SearchValues<T>` (.NET 8/9 SIMD)", en: "`ObjectPool<T>` & Hardware-Accelerated `SearchValues<T>` (.NET 8/9)" },
        detail: {
          bn: "`StringBuilder`-এর মতো রিইউজেবল অবজেক্টের জন্য `ObjectPool<T>` ব্যবহার করো, আর ডেলিমিটার খোঁজার জন্য `SearchValues.Create(\",;\\r\\n\")` + `span.IndexOfAny(sv)` দিলে RyuJIT সরাসরি SIMD (AVX2/NEON) ভেক্টরাইজেশন চালায়!",
          en: "Reuse heavy reference objects like `StringBuilder` via `ObjectPool<T>`, and precompute `SearchValues<char>` for SIMD-vectorized `IndexOfAny` scans in .NET 8/9.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "স্লাইস রেপ্রেজেন্টেশন", en: "Slice Representation" },
        c: { bn: "ম্যানুয়াল `(T* ptr, size_t len)` — ল্যাঙ্গুয়েজের কোনো বিল্ট-ইন বাউন্ডস চেক নেই", en: "Manual `(T* ptr, size_t len)`—no language-enforced bounds check" },
        rust: { bn: "বিল্ট-ইন `&[T]` / `&mut [T]` ফ্যাট পয়েন্টার (`ptr + len`), সর্বদা বাউন্ডস-চেকড", en: "Built-in `&[T]` / `&mut [T]` fat pointer (`ptr + len`), bounds-checked" },
        csharp: { bn: "`Span<T>` / `ReadOnlySpan<T>` (`ref T + int`), বাউন্ডস-চেকড (হট লুপে RyuJIT বাউন্ডস চেক এলিমিনেট করে!)", en: "`Span<T>` / `ReadOnlySpan<T>` (`ref T + int`), bounds-checked (elided by RyuJIT in loops!)" },
      },
      {
        label: { bn: "মেমোরি সেফটি ও লাইফটাইম সুরক্ষা", en: "Memory Safety & Lifetime Guarantees" },
        c: { bn: "কোনো কম্পাইল-টাইম সুরক্ষা নেই — use-after-free ও buffer overflow সহজেই ঘটে", en: "Zero compile-time protection—prone to use-after-free & buffer overflows" },
        rust: { bn: "বোরো চেকার কম্পাইল টাইমেই লাইফটাইম `'a` ও এক্সক্লুসিভ `&mut` নিশ্চিত করে (জিরো রানটাইম কস্ট)", en: "Borrow checker enforces `'a` lifetimes and exclusive `&mut` at compile time" },
        csharp: { bn: "`ref struct` স্কোপ রুলস (C# 11 `scoped`) ড্যাংলিং `stackalloc` আটকায়; হিপে পাঠাতে `Memory<T>`", en: "`ref struct` + `scoped` rules block dangling `stackalloc` escapes; `Memory<T>` handles heap/async" },
      },
      {
        label: { bn: "`async` ও হিপ স্টোরেজ সাপোর্ট", en: "`async` & Heap Storage Support" },
        c: { bn: "হিপে রাখা যায় কিন্তু ম্যানুয়াল ওনারশিপ ট্র্যাকিং ছাড়া বিপজ্জনক", en: "Can store anywhere, but manual lifetime tracking is error-prone" },
        rust: { bn: "বোরোড `&[T]` ফিউচারে ধরে রাখা যায় লাইফটাইম ঠিক থাকলে, নইলে ওনড `Vec<T>` / `Bytes` লাগে", en: "Borrowed `&[T]` works in `async` when lifetimes outlive the future, otherwise owned `Vec`/`Bytes`" },
        csharp: { bn: "`Span<T>` `await` পেরোতে পারে না (`ref struct`); `Memory<T>` / `ReadOnlyMemory<T>` নির্বিঘ্নে `await` পেরোয়", en: "`Span<T>` cannot cross `await` (`ref struct`); `Memory<T>` / `ReadOnlyMemory<T>` crosses `await` seamlessly" },
      },
      {
        label: { bn: "ম্যানেজড GC ও নেটিভ মেমোরি ইউনিফিকেশন", en: "Unified Stack + Heap + Native Support" },
        c: { bn: "সবই র পয়েন্টার — GC নেই", en: "Raw pointers everywhere—no GC" },
        rust: { bn: "স্ট্যাক অ্যারে ও `Vec<T>` হিপ দুটোতেই `&[T]` চলে (GC নেই)", en: "Works uniformly over stack arrays and `Vec<T>` heap memory (no GC)" },
        csharp: { bn: "একই `Span<T>` API স্ট্যাক (`stackalloc`), GC-মুভেবল হিপ (`T[]`/`string`) ও নেটিভ পয়েন্টার তিনটিতেই কাজ করে!", en: "Single `Span<T>` API spans `stackalloc`, GC-relocatable heap arrays/strings, AND unmanaged native memory!" },
      },
    ],
    quiz: [
      {
        id: "dn-span-q1",
        question: {
          bn: "কেন C# কম্পাইলার একটি `async` মেথডে `await`-এর ওপারে `Span<byte>` ভ্যারিয়েবল জীবিত রাখতে দেয় না (`CS4012` / `CS9202`)?",
          en: "Why does the C# compiler forbid keeping a `Span<byte>` local variable alive across an `await` boundary?",
        },
        options: [
          { bn: "`Span<T>` শুধু সিঙ্গেল-থ্রেড কনসোল অ্যাপে কাজ করে", en: "`Span<T>` only works in single-threaded console apps" },
          { bn: "`Span<T>` একটি স্ট্যাক-অনলি **`ref struct`** যা `stackalloc` মেমোরি পয়েন্ট করতে পারে এবং ১৬-বাইট টিয়ারিং এড়াতে হিপে রাখা নিষিদ্ধ — অথচ `async` মেথডের লোকালগুলো কম্পাইলার-জেনারেটেড স্টেট মেশিনে **হিপে হোয়েস্ট** হয়", en: "`Span<T>` is a stack-only **`ref struct`** that may point to stack memory and cannot safely be torn on the heap—whereas locals crossing `await` are **hoisted into the async state machine** on the heap" },
          { bn: "`Span<T>` সবসময় `IDisposable` ইমপ্লিমেন্ট করে", en: "`Span<T>` implements `IDisposable` and closes before `await`" },
          { bn: "কারণ `Span<T>` LOH-এ অ্যালোকেট হয়", en: "Because `Span<T>` allocates on the LOH" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`await`-এর পর মেথডটি অন্য থ্রেডে নতুন স্ট্যাক ফ্রেমে রিজিউম হতে পারে, তাই কম্পাইলার সব লোকাল ভ্যারিয়েবলকে স্টেট মেশিন অবজেক্টে (হিপে) সরিয়ে রাখে। `ref struct` হিপে থাকতে পারে না—তাই `await`-এর ওপারে `Memory<byte>` / `ReadOnlyMemory<byte>` ব্যবহার করতে হয়।",
          en: "Locals spanning an `await` must be stored in the compiler-generated state machine (potentially boxed on the heap), which is illegal for `ref struct` types like `Span<T>`. Use `Memory<T>` instead.",
        },
      },
      {
        id: "dn-span-q2",
        question: {
          bn: "`byte[] rented = ArrayPool<byte>.Shared.Rent(500);` কল করার পর কোনটি সবচেয়ে বড় বাগ?",
          en: "After calling `byte[] rented = ArrayPool<byte>.Shared.Rent(500);`, which of the following is a serious production bug?",
        },
        options: [
          { bn: "`rented.AsSpan(0, 500)` স্লাইস করে কাজ করা", en: "Slicing `rented.AsSpan(0, 500)` before writing" },
          { bn: "ধরে নেওয়া যে `rented.Length == 500` এবং সব বাইট `0` — সরাসরি `rented.Length` জুড়ে লুপ চালিয়ে নেটওয়ার্কে পাঠানো!", en: "Assuming `rented.Length == 500` and zero-filled—iterating over `rented.Length` and transmitting stale bytes from a prior request!" },
          { bn: "`try / finally` ব্লকে `ArrayPool<byte>.Shared.Return(rented)` কল করা", en: "Returning `rented` inside a `try / finally` block" },
          { bn: "সেন্সিটিভ টোকেন রাখার পর `Return(rented, clearArray: true)` কল করা", en: "Passing `clearArray: true` to `Return` after storing sensitive tokens" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`Rent(500)` সাধারণত `512` বাইটের (power-of-2) পুরনো বাফার দেয় যাতে আগের রিকোয়েস্টের ডেটা থাকতে পারে! সরাসরি `rented.Length` পাঠালে শুধু ভুল ডেটাই নয়, অন্য ইউজারের গোপন মেমোরি লিক (security bug!) হয়ে যেতে পারে।",
          en: "`Rent(500)` typically returns a 512-byte buffer containing leftover bytes from previous requests. Sending `rented.Length` corrupts payloads and can even leak another user's sensitive data!",
        },
      },
      {
        id: "dn-span-q3",
        question: {
          bn: "একটি `for (int i = 0; i < 10_000; i++)` লুপের ভেতরে `Span<byte> tmp = stackalloc byte[256];` লিখলে কী ঘটবে?",
          en: "What happens if you place `Span<byte> tmp = stackalloc byte[256];` directly inside a `for (int i = 0; i < 10_000; i++)` loop?",
        },
        options: [
          { bn: "প্রতিটি ইটারেশন শেষে স্ট্যাক বাফার সাথে সাথে ফ্রি হয়ে যায়", en: "Each iteration frees its stack buffer immediately at the closing brace" },
          { bn: "`stackalloc` মেমোরি মেথড রিটার্ন না করা পর্যন্ত ফ্রি হয় না — ফলে `10,000 * 256 B = 2.56 MB` স্ট্যাক দখল করে **`StackOverflowException`** ঘটিয়ে পুরো প্রসেস ক্র্যাশ করবে!", en: "`stackalloc` memory is not released until the enclosing method returns—allocating `10,000 * 256 B = 2.56 MB` on a ~1 MB thread stack and crashing the process with **`StackOverflowException`**!" },
          { bn: "CLR এটিকে স্বয়ংক্রিয়ভাবে `Gen 0`-এ সরিয়ে নেয়", en: "The CLR automatically moves it to `Gen 0`" },
          { bn: "এটি শুধু প্রথম ইটারেশনেই অ্যালোকেট হয়", en: "It only allocates on the first iteration" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "স্ট্যাক পয়েন্টার (`RSP`) মেথডের এপিলগে রিসেট হয়—লুপের প্রতি ইটারেশনে নয়! তাই `stackalloc` সবসময় লুপের **বাইরে** একবার করো এবং লুপের ভেতরে সেই একই `Span<byte>` পুনর্ব্যবহার করো (Roslyn অ্যানালাইজার `CA2014`-ও এর বিরুদ্ধে সতর্ক করে)।",
          en: "The stack frame only unwinds when the method exits, not at loop boundaries (flagged by analyzer `CA2014`). Hoist `stackalloc` outside the loop and reuse the buffer!",
        },
      },
      {
        id: "dn-span-q4",
        question: {
          bn: "লগ ফাইল থেকে `\"2026-12-25|ERROR|404\"` স্ট্রিংয়ের শেষ সংখ্যা `404` পার্স করতে কোন পদ্ধতিতে **০ বাইট** হিপ অ্যালোকেশন হবে?",
          en: "Which approach parses the trailing status code `404` from `\"2026-12-25|ERROR|404\"` with **0 bytes** of heap allocation?",
        },
        options: [
          { bn: "`int.Parse(line.Split('|')[2])`", en: "`int.Parse(line.Split('|')[2])`" },
          { bn: "`int.Parse(line.Substring(line.LastIndexOf('|') + 1))`", en: "`int.Parse(line.Substring(line.LastIndexOf('|') + 1))`" },
          { bn: "`int.Parse(line.AsSpan(line.LastIndexOf('|') + 1))`", en: "`int.Parse(line.AsSpan(line.LastIndexOf('|') + 1))`" },
          { bn: "`int.Parse(Regex.Match(line, @\"\\d+$\").Value)`", en: "`int.Parse(Regex.Match(line, @\"\\d+$\").Value)`" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "`Split('|')` একটি `string[]` + ৩টি নতুন `string` অ্যালোকেট করে; `Substring()` ও `Regex.Match().Value` নতুন `string` অ্যালোকেট করে। শুধু `line.AsSpan(...)` + `int.Parse(ReadOnlySpan<char>)` সম্পূর্ণ ০ বাইট অ্যালোকেশনে সংখ্যাটি পার্স করে!",
          en: "`Split`, `Substring`, and `Regex.Match().Value` all allocate new heap strings (and arrays). `line.AsSpan(...)` passed to `int.Parse(ReadOnlySpan<char>)` allocates 0 bytes.",
        },
      },
      {
        id: "dn-span-q5",
        question: {
          bn: "তোমার API-তে প্রতি সেকেন্ডে ৫০,০০০ বার জটিল রিপোর্ট স্ট্রিং তৈরি করতে `StringBuilder` লাগছে। `ArrayPool<T>` বনাম `Microsoft.Extensions.ObjectPool.ObjectPool<StringBuilder>`-এর কোনটি সঠিক পছন্দ?",
          en: "Your API formats 50,000 complex text payloads per second using `StringBuilder`. Between `ArrayPool<T>` and `ObjectPool<StringBuilder>`, which fits and why?",
        },
        options: [
          { bn: "`ObjectPool<StringBuilder>` (`StringBuilderPooledObjectPolicy`) — কারণ এটি `StringBuilder` অবজেক্টগুলোকে পুনর্ব্যবহার করে এবং রিটার্নের সময় `.Clear()` করে (এবং অতিরিক্ত বড় হলে ডিসকার্ড করে)!", en: "`ObjectPool<StringBuilder>` (with `StringBuilderPooledObjectPolicy`)—it reuses `StringBuilder` instances, clears them on return, and discards oversized ones to prevent memory retention!" },
          { bn: "`ArrayPool<StringBuilder>.Shared` সব `StringBuilder` অটোমেটিক ক্লিয়ার করে দেয়", en: "`ArrayPool<StringBuilder>.Shared` automatically resets `StringBuilder` instances" },
          { bn: "`stackalloc StringBuilder[1]` স্ট্যাকে `StringBuilder` তৈরি করে", en: "`stackalloc StringBuilder[1]` allocates `StringBuilder` on the stack" },
          { bn: "একটি সিঙ্গেল `static StringBuilder` লক ছাড়া সব থ্রেডে শেয়ার করা", en: "Sharing one `static StringBuilder` across all threads without locking" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "`ArrayPool<T>` হলো অ্যারে বাফারের (`byte[]`, `char[]`) জন্য; `StringBuilder`-এর মতো ক্লাস অবজেক্ট পুল করতে `ObjectPool<T>` (`DefaultObjectPoolProvider.CreateStringBuilderPool()`) তৈরি হয়েছে, যা `MaximumRetainedCapacity` সীমা রেখে বড় অবজেক্ট হিপে আটকে থাকাও আটকায়।",
          en: "`ArrayPool<T>` pools raw arrays; `ObjectPool<T>` with `StringBuilderPooledObjectPolicy` pools reusable reference objects while capping `MaximumRetainedCapacity` so giant buffers are never pinned in memory.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Memory<T> and Span<T> usage guidelines",
        author: "Microsoft Learn",
        section: { bn: "Ownership rules, async boundaries & ref struct safety rules", en: "Ownership rules, async boundaries & ref struct safety rules" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/standard/memory-and-spans/memory-t-usage-guidelines",
      },
      {
        title: "ArrayPool<T> Class (System.Buffers)",
        author: "Microsoft Learn",
        section: { bn: "Shared pool Rent/Return semantics, clearArray & thread-local buckets", en: "Shared pool Rent/Return semantics, clearArray & thread-local buckets" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/api/system.buffers.arraypool-1",
      },
      {
        title: "stackalloc expression (C# reference)",
        author: "Microsoft Learn",
        section: { bn: "Stack allocation safety, CA2014 loop warning & Span<T> interop", en: "Stack allocation safety, CA2014 loop warning & Span<T> interop" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/stackalloc",
      },
      {
        title: "Object reuse with ObjectPool in ASP.NET Core",
        author: "Microsoft Learn",
        section: { bn: "ObjectPool<T>, StringBuilderPooledObjectPolicy & retention limits", en: "ObjectPool<T>, StringBuilderPooledObjectPolicy & retention limits" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/aspnet/core/performance/objectpool",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "Zero-Allocation .NET-এর ৫টি মূল হাতিয়ার",
          en: "5 Core Tools of Zero-Allocation .NET",
        },
        intro: {
          bn: "প্রতিটি টুল কখন ব্যবহার করবে আর কখন করবে না—সেই মানচিত্রটা আগে মাথায় গেঁথে নাও।",
          en: "Memorize exactly when to reach for each of these five memory primitives—and when to avoid them.",
        },
        terms: [
          {
            term: "Span<T> / ReadOnlySpan<T>",
            meaning: {
              bn: "স্ট্যাক-অনলি `ref struct` (`ref T` + `int Length`); স্ট্রিং, অ্যারে, `stackalloc` বা নেটিভ মেমোরিতে ০-কপি স্লাইসিং দেয়।",
              en: "Stack-only `ref struct` (`ref T` + `int Length`) giving zero-copy slicing over strings, arrays, `stackalloc`, or native memory.",
            },
          },
          {
            term: "Memory<T> / ReadOnlyMemory<T>",
            meaning: {
              bn: "সাধারণ (non-ref) `struct` যা হিপে, ক্লাস ফিল্ডে ও `async`/`await` বাউন্ডারির ওপারে নিরাপদে রাখা যায়; সিনক্রোনাস কাজে `.Span` দেয়।",
              en: "Heap-safe `struct` that can live in class fields and cross `await` boundaries; exposes `.Span` for synchronous processing.",
            },
          },
          {
            term: "stackalloc",
            meaning: {
              bn: "থ্রেড স্ট্যাকে ছোট অস্থায়ী বাফার (`<= 256–1024 B`) অ্যালোকেট করে—GC-কে মোটেও ছোঁয় না।",
              en: "Allocates tiny temporary buffers (`<= 256–1024 B`) directly on the thread stack with zero GC involvement.",
            },
          },
          {
            term: "ArrayPool<T>.Shared",
            meaning: {
              bn: "থ্রেড-সেফ শেয়ার্ড অ্যারে পুল (`Rent`/`Return`) যা বড় বাফার পুনর্ব্যবহার করে LOH ও Gen 0 অ্যালোকেশন কমায়।",
              en: "Thread-safe shared buffer pool (`Rent`/`Return`) that reuses arrays to eliminate Gen 0 churn and LOH fragmentation.",
            },
          },
          {
            term: "SearchValues<T> (.NET 8/9)",
            meaning: {
              bn: "আগে থেকে কম্পিউট করা ডেলিমিটার সেট, যা `ReadOnlySpan<T>.IndexOfAny` কলে হার্ডওয়্যার SIMD (AVX2/NEON) গতি দেয়।",
              en: "Precomputed lookup set enabling hardware SIMD (AVX2/NEON) acceleration in `ReadOnlySpan<T>.IndexOfAny`.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "অদক্ষ পদ্ধতি: `string.Split()` ও `Substring()` দিয়ে ১০,০০০ লগ লাইন পার্স করতে মেগাবাইট গার্বেজ!",
          en: "Anti-Pattern: Parsing 10,000 Log Lines with `string.Split()` Generates Megabytes of Garbage",
        },
        intro: {
          bn: "প্রতিটি লাইনে মাত্র একটি `Split('|')` কল করার ফলে কী পরিমাণ গোপন অ্যারে ও সাবস্ট্রিং হিপে জমে তা সরাসরি মেপে দেখো।",
          en: "Measure the hidden heap allocations caused by a single innocent `Split('|')` call across 10,000 log lines.",
        },
        lang: "csharp",
        code: `const string LogLine = "2026-12-25T10:15:30Z|WARN|OrderService|420";

long before = GC.GetAllocatedBytesForCurrentThread();
long totalLatency = 0;

for (int i = 0; i < 10_000; i++)
{
    // BUG: Allocates 1 string[] + 4 new string objects on EVERY iteration!
    string[] parts = LogLine.Split('|');
    totalLatency += int.Parse(parts[3]);
}

long allocated = GC.GetAllocatedBytesForCurrentThread() - before;
Console.WriteLine($"TotalLatency={totalLatency} | Naive Split() Allocated={allocated:N0} bytes");`,
        output: `TotalLatency=4200000 | Naive Split() Allocated=2,080,000 bytes`,
        whyItFailed: [
          {
            bn: "মাত্র ১০,০০০ লাইনেই ২.০৮ MB হিপ মেমোরি নষ্ট হয়েছে (৫০,০০০ অস্থায়ী অবজেক্ট!) — অথচ আমাদের দরকার ছিল শুধু শেষের `420` সংখ্যাটি!",
            en: "Just 10,000 lines burned 2.08 MB across 50,000 temporary heap objects—even though we only needed the trailing integer `420`!",
          },
          {
            bn: "প্রতি সেকেন্ডে ১০০,০০০ রিকোয়েস্টের লগ পাইপলাইনে এই একটি লাইন প্রতি সেকেন্ডে ২০ MB+ গার্বেজ বানিয়ে GC-কে ব্যস্ত রাখবে।",
            en: "In a 100k req/sec telemetry pipeline, this single line would churn 20+ MB/sec of unnecessary Gen 0 allocations.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: `ReadOnlySpan<char>` দিয়ে সেই একই ১০,০০০ লাইন পার্স — ২.০৮ MB -> **০ বাইট**!",
            en: "Step 1: Parsing the Same 10,000 Lines with `ReadOnlySpan<char>` — 2.08 MB -> **0 Bytes**!",
          },
          explain: {
            bn: "`AsSpan()`, `LastIndexOf('|')`, রেঞ্জ স্লাইস `[(idx + 1)..]` এবং `int.Parse(ReadOnlySpan<char>)` ব্যবহার করলে ১ বাইটও হিপে যায় না।",
            en: "Using `AsSpan()`, `LastIndexOf('|')`, slice `[(idx + 1)..]`, and `int.Parse(ReadOnlySpan<char>)` drops allocations to literally 0 bytes.",
          },
          lang: "csharp",
          code: `const string LogLine = "2026-12-25T10:15:30Z|WARN|OrderService|420";

long before = GC.GetAllocatedBytesForCurrentThread();
long totalLatency = 0;

for (int i = 0; i < 10_000; i++)
{
    ReadOnlySpan<char> span = LogLine.AsSpan();
    int lastPipe = span.LastIndexOf('|');
    totalLatency += int.Parse(span[(lastPipe + 1)..]);
}

long allocated = GC.GetAllocatedBytesForCurrentThread() - before;
Console.WriteLine($"TotalLatency={totalLatency} | ReadOnlySpan Allocated={allocated:N0} bytes");`,
          output: `TotalLatency=4200000 | ReadOnlySpan Allocated=0 bytes`,
          breakdown: [
            {
              bn: "`span[(lastPipe + 1)..]` কোনো নতুন স্ট্রিং বানায় না — শুধু মূল স্ট্রিংয়ের ভেতরে `4`-এর ঠিকানা ও দৈর্ঘ্য `3` নিয়ে একটি ১৬-বাইট স্ট্যাক `ReadOnlySpan<char>` তৈরি করে!",
              en: "`span[(lastPipe + 1)..]` allocates nothing—it just adjusts the interior pointer and length (`3`) in CPU registers.",
            },
            {
              bn: "আগের ২,০৮০,০০০ বাইট কমে সরাসরি **০ বাইটে** নেমে এসেছে!",
              en: "Allocations dropped from 2,080,000 bytes straight down to **0 bytes**.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: UTF-8 বাইট স্লাইসিং (`\"...\"u8` + `Utf8Parser`) — `string` ডিকোডিং ছাড়াই সরাসরি পার্স!",
            en: "Step 2: Direct UTF-8 Byte Parsing (`\"...\"u8` + `Utf8Parser`) Without Ever Creating a `string`",
          },
          explain: {
            bn: "নেটওয়ার্ক ও HTTP/JSON ডেটা আসে UTF-8 বাইট হিসেবে। `Encoding.UTF8.GetString()` দিয়ে প্রথমে `string` না বানিয়ে সরাসরি `ReadOnlySpan<byte>` ও `Utf8Parser` দিয়ে সংখ্যা পার্স করো।",
            en: "Network payloads arrive as UTF-8 bytes. Parse integers directly from `ReadOnlySpan<byte>` via `Utf8Parser` instead of allocating a UTF-16 `string` first.",
          },
          lang: "csharp",
          code: `using System.Buffers.Text;

ReadOnlySpan<byte> payload = "id=7842;qty=15"u8;
int semi = payload.IndexOf((byte)';');

ReadOnlySpan<byte> idBytes = payload[3..semi];
ReadOnlySpan<byte> qtyBytes = payload[(semi + 5)..];

Utf8Parser.TryParse(idBytes, out int id, out _);
Utf8Parser.TryParse(qtyBytes, out int qty, out _);

Console.WriteLine($"Parsed directly from UTF-8 bytes -> id={id}, qty={qty}");`,
          output: `Parsed directly from UTF-8 bytes -> id=7842, qty=15`,
          breakdown: [
            {
              bn: "`\"id=7842;qty=15\"u8` C# 11+ এ রো ডেটা সেগমেন্টে স্টোর হয়—রানটাইমে কোনো অ্যারে বা স্ট্রিং অ্যালোকেশন নেই!",
              en: "C# 11+ `u8` literals live in the assembly's static data segment with zero runtime allocation.",
            },
            {
              bn: "এই একই টেকনিক `System.Text.Json.Utf8JsonReader` এবং ASP.NET Core Kestrel HTTP হেডার পার্সারে ব্যবহৃত হয়।",
              en: "This exact UTF-8 span technique powers `Utf8JsonReader` and ASP.NET Core's Kestrel HTTP parser.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: .NET 8/9 `SearchValues<char>` — SIMD ভেক্টরাইজড ডেলিমিটার স্ক্যানিং",
            en: "Step 3: .NET 8/9 `SearchValues<char>` — SIMD-Accelerated Delimiter Scanning",
          },
          explain: {
            bn: "একটি স্ট্রিংয়ে একাধিক ডেলিমিটার বা অবৈধ ক্যারেক্টার খুঁজতে `SearchValues.Create(...)` একবার `static readonly` হিসেবে তৈরি করে `IndexOfAny` কল করলে RyuJIT AVX2/NEON ইনস্ট্রাকশন ব্যবহার করে!",
            en: "Precompute a `static readonly SearchValues<char>` set so `IndexOfAny` runs vectorized AVX2/NEON scans across spans.",
          },
          lang: "csharp",
          code: `using System.Buffers;

SearchValues<char> separators = SearchValues.Create(",;|\t");
ReadOnlySpan<char> input = "alpha;beta|gamma,delta".AsSpan();

int count = 0;
while (!input.IsEmpty)
{
    int idx = input.IndexOfAny(separators);
    ReadOnlySpan<char> token = idx < 0 ? input : input[..idx];
    count++;
    Console.WriteLine($"Token #{count}: {token}");
    input = idx < 0 ? ReadOnlySpan<char>.Empty : input[(idx + 1)..];
}`,
          output: `Token #1: alpha
Token #2: beta
Token #3: gamma
Token #4: delta`,
          breakdown: [
            {
              bn: "প্রতিবার `IndexOfAny(\",;|\\t\")` কল করলে অভ্যন্তরীণ ভেক্টর টেবিল নতুন করে সেটআপ করতে হয়; `SearchValues<T>` সেটি একবার প্রি-কম্পিউট করে রাখে।",
              en: "Precomputing `SearchValues<T>` once in a `static readonly` field avoids repeating vector setup on every scan.",
            },
            {
              bn: "পুরো লুপে ৪টি টোকেন আলাদা করতে ১ বাইটও সাবস্ট্রিং অ্যালোকেট হয়নি (প্রিন্ট বাদে)।",
              en: "Tokenizing all four fields performs zero intermediate string or array allocations.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: `ArrayPool<byte>.Shared` + `ReadOnlyMemory<byte>` দিয়ে `async` বাউন্ডারি পার করা",
            en: "Step 4: Combining `ArrayPool<byte>.Shared` with `ReadOnlyMemory<byte>` Across `await`",
          },
          explain: {
            bn: "যখন `async` স্ট্রিম থেকে ডেটা পড়ে প্রক্রিয়াকরণ করতে হবে, তখন `ArrayPool` থেকে বাফার ভাড়া নাও, `Memory<byte>` আকারে `await ReadAsync`-এ দাও, সিনক্রোনাস হেল্পারে `.Span` দিয়ে প্রসেস করো এবং `finally`-এ ফেরত দাও!",
            en: "Rent a pooled buffer, pass `Memory<byte>` into `await` I/O APIs, process synchronously via `.Span`, and always `Return` inside `finally`.",
          },
          lang: "csharp",
          code: `using System.Buffers;

byte[] rented = ArrayPool<byte>.Shared.Rent(1024);
try
{
    using var stream = new MemoryStream(new byte[] { 5, 10, 15, 20 });
    Memory<byte> slice = rented.AsMemory(0, 1024);
    int bytesRead = await stream.ReadAsync(slice);

    int sum = SumBytes(slice.Span[..bytesRead]);
    Console.WriteLine($"Read {bytesRead} bytes (rented len={rented.Length}), sum={sum}");
}
finally
{
    ArrayPool<byte>.Shared.Return(rented);
}

static int SumBytes(ReadOnlySpan<byte> data)
{
    int sum = 0;
    foreach (byte b in data) sum += b;
    return sum;
}`,
          output: `Read 4 bytes (rented len=1024), sum=50`,
          breakdown: [
            {
              bn: "`stream.ReadAsync(Memory<byte>)` ওভারলোড কোনো `byte[]` বা `Task<int>` অ্যালোকেশন ছাড়াই সরাসরি `ValueTask<int>` রিটার্ন করে!",
              en: "The `Stream.ReadAsync(Memory<byte>)` overload returns `ValueTask<int>`, avoiding both buffer and `Task<int>` allocations on sync hits!",
            },
            {
              bn: "`slice.Span[..bytesRead]` নিশ্চিত করে যে আমরা ঠিক যত বাইট পড়েছি শুধু ততটুকুই যোগ করছি—বাফারের বাকি ১০২০টি পুরনো বাইট স্পর্শ করছি না।",
              en: "Slicing `[..bytesRead]` guarantees we never inspect stale bytes past the actual read count.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "`Span<T>`, `Memory<T>` ও Pooling কুইক চিটশিট",
          en: "`Span<T>`, `Memory<T>` & Pooling Quick Cheat Sheet",
        },
        items: [
          {
            symbol: "ref struct",
            context: { bn: "Type Constraint (`Span<T>`)", en: "Type Constraint (`Span<T>`)" },
            meaning: {
              bn: "স্ট্যাক-অনলি টাইপ; ক্লাস ফিল্ড, বক্সিং, ল্যাম্বডা ক্যাপচার এবং `await` অতিক্রম নিষিদ্ধ।",
              en: "Stack-only type forbidden from heap boxing, class fields, lambda capture, and crossing `await`.",
            },
          },
          {
            symbol: "span[start..end]",
            context: { bn: "Zero-Copy Slicing", en: "Zero-Copy Slicing" },
            meaning: {
              bn: "মূল বাফারের ওপরেই নতুন অফসেট + লেন্থ দিয়ে ০-বাইটে সাব-ভিউ তৈরি করে।",
              en: "Creates a zero-allocation sub-window by shifting the interior pointer and length.",
            },
          },
          {
            symbol: "ArrayPool<T>.Shared.Rent(n)",
            context: { bn: "Pooled Buffers", en: "Pooled Buffers" },
            meaning: {
              bn: "`>= n` দৈর্ঘ্যের পুনর্ব্যবহৃত অ্যারে দেয়; সর্বদা `.AsSpan(0, n)` স্লাইস এবং `finally`-এ `Return` করো।",
              en: "Returns a pooled array of length `>= n` (not zeroed); always slice `.AsSpan(0, n)` and `Return` in `finally`.",
            },
          },
          {
            symbol: "ReadOnlyMemory<T>",
            context: { bn: "Async-Safe Buffer Handle", en: "Async-Safe Buffer Handle" },
            meaning: {
              bn: "`async`/`await` বাউন্ডারি বা ক্লাস ফিল্ডে নিরাপদে রাখা যায়; সিনক্রোনাস পার্সিংয়ের জন্য `.Span` প্রপার্টি দেয়।",
              en: "Safe in fields and across `await`; call `.Span` inside synchronous helper methods for fast access.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "str.AsSpan(5, 4)",
          type: "ReadOnlySpan<char>",
          value: "16-byte stack view (0 bytes allocated)",
          explanation: {
            bn: "মূল স্ট্রিংয়ের ৫ নম্বর ইনডেক্স থেকে ৪টি অক্ষরের ওপর জিরো-কপি রিড-অনলি উইন্ডো তৈরি করে।",
            en: "Zero-copy 16-byte read-only view covering 4 characters starting at index 5.",
          },
        },
        {
          expr: "Span<byte> buf = stackalloc byte[256];",
          type: "Span<byte>",
          value: "256 bytes on thread stack (0 GC cost)",
          explanation: {
            bn: "হিপ বা GC ছাড়াই সরাসরি স্ট্যাক ফ্রেমে ২৫৬ বাইট নেয়—মেথড রিটার্ন করলেই তাৎক্ষণিক ফ্রি।",
            en: "Allocates 256 bytes directly on the thread stack, freed automatically when the method returns.",
          },
        },
        {
          expr: "ArrayPool<byte>.Shared.Rent(1000).AsSpan(0, 1000)",
          type: "Span<byte>",
          value: "Exact 1000-byte slice of >=1024-byte pooled array",
          explanation: {
            bn: "পুল থেকে ভাড়া করা বড় অ্যারের ঠিক প্রথম ১,০০০ বাইট স্লাইস করে নিরাপদ সীমানা বেঁধে দেয়।",
            en: "Bounds a potentially oversized pooled array (`1024+`) down to the exact `1000` bytes requested.",
          },
        },
        {
          expr: "\"HTTP/1.1\"u8",
          type: "ReadOnlySpan<byte>",
          value: "Static UTF-8 bytes in assembly RDATA (0 alloc)",
          explanation: {
            bn: "C# 11+ UTF-8 স্ট্রিং লিটারাল—কোনো রানটাইম এনকোডিং বা অ্যালোকেশন ছাড়াই `ReadOnlySpan<byte>` দেয়।",
            en: "C# 11+ UTF-8 literal pointing directly to static assembly bytes with zero runtime allocation.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "`Span<T>`, `stackalloc` ও `ArrayPool<T>`-এর ৩টি বিপজ্জনক ফাঁদ",
        en: "3 Dangerous Traps with `Span<T>`, `stackalloc` & `ArrayPool<T>`",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: `ArrayPool.Return()`-এর পর সেই অ্যারে আবার ব্যবহার করা (Use-After-Return Data Corruption!)",
            en: "Trap 1: Using a Pooled Array After `ArrayPool.Return()` (Silent Data Corruption!)",
          },
          severity: "security",
          lang: "csharp",
          incorrectCode: `byte[] buf = ArrayPool<byte>.Shared.Rent(256);
ArrayPool<byte>.Shared.Return(buf);
// CATASTROPHIC BUG: Another thread may now own 'buf' for a different user's HTTP request!
buf[0] = 0xFF;`,
          errorOutput: `Race condition: Overwrote another concurrent HTTP request's response buffer in memory!`,
          correctCode: `byte[]? buf = ArrayPool<byte>.Shared.Rent(256);
try
{
    Span<byte> work = buf.AsSpan(0, 256);
    work[0] = 0xFF;
}
finally
{
    // Clear sensitive data if needed and null out local reference immediately!
    ArrayPool<byte>.Shared.Return(buf, clearArray: true);
    buf = null;
}`,
          explanation: {
            bn: "`ArrayPool` হলো ম্যানুয়াল লোন সিস্টেম! `Return` করার পরও যদি কোনো ফিল্ড বা টাস্ক সেই অ্যারে ধরে রেখে লেখে, তবে অন্য থ্রেডের ডেটা নীরবে করাপ্ট হয়ে যায়—যা প্রোডাকশনের সবচেয়ে ভয়াবহ বাগগুলোর একটি।",
            en: "Once returned to `ArrayPool`, another thread can immediately rent the same array. Never retain references after `Return`, and pass `clearArray: true` for secrets or reference-type arrays.",
          },
        },
        {
          title: {
            bn: "Trap 2: ইউজার-নিয়ন্ত্রিত দৈর্ঘ্যে বা লুপের ভেতরে `stackalloc` চালিয়ে প্রসেস ক্র্যাশ (`StackOverflowException`)",
            en: "Trap 2: `stackalloc` with Untrusted User Length or Inside a Loop (`StackOverflowException`)",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `void HandlePacket(int userRequestedLength)
{
    // CRASH / DoS: Attacker sends length = 2_000_000 -> kills entire .NET process instantly!
    Span<byte> buf = stackalloc byte[userRequestedLength];
}`,
          errorOutput: `Stack overflow. Process terminated immediately (cannot be caught by try/catch)!`,
          correctCode: `void HandlePacket(int length)
{
    ArgumentOutOfRangeException.ThrowIfNegativeOrZero(length);
    byte[]? rented = length > 512 ? ArrayPool<byte>.Shared.Rent(length) : null;
    try
    {
        Span<byte> buf = rented is null ? stackalloc byte[length] : rented.AsSpan(0, length);
        // Safe for any valid size!
    }
    finally
    {
        if (rented is not null) ArrayPool<byte>.Shared.Return(rented);
    }
}`,
          explanation: {
            bn: "উইন্ডোজ/লিনাক্সে থ্রেড স্ট্যাক সাধারণত মাত্র ১–৮ MB, এবং `StackOverflowException` কখনোই `try/catch` দিয়ে ধরা যায় না! তাই `stackalloc` শুধু ছোট ফিক্সড কনস্ট্যান্ট থ্রেশহোল্ডের নিচেই (`<= 512`–`1024` বাইট) ব্যবহার করো।",
            en: "Thread stacks are tiny (~1 MB on Windows), and `StackOverflowException` terminates the process immediately without running `catch` or `finally`. Always guard `stackalloc` behind a strict small threshold.",
          },
        },
        {
          title: {
            bn: "Trap 3: `async` মেথডের ভেতরে সরাসরি `Span<T>` ধরে রেখে `await` কল করা (Compile Error `CS4012`)",
            en: "Trap 3: Holding a `Span<T>` Local Across an `await` Boundary (Compile Error `CS4012`)",
          },
          severity: "compile-error",
          lang: "csharp",
          incorrectCode: `async Task<int> ParseAsync(byte[] data)
{
    ReadOnlySpan<byte> span = data.AsSpan();
    await Task.Delay(10); // CS4012 / CS9202: ref struct 'ReadOnlySpan<byte>' cannot be used across await!
    return span.Length;
}`,
          errorOutput: `error CS9202: Parameters or locals of type 'ReadOnlySpan<byte>' cannot be used across 'await' boundaries.`,
          correctCode: `async Task<int> ParseAsync(ReadOnlyMemory<byte> data)
{
    await Task.Delay(10); // ReadOnlyMemory<byte> safely crosses await!
    return CountNonZero(data.Span); // Use Span synchronously!
}

static int CountNonZero(ReadOnlySpan<byte> span)
{
    int n = 0;
    foreach (byte b in span) if (b != 0) n++;
    return n;
}`,
          explanation: {
            bn: "`async` মেথডে সবসময় `Memory<T>` বা `ReadOnlyMemory<T>` নাও, `await`-এর কাজ শেষ হলে সিনক্রোনাস হেল্পার মেথডে `.Span` পাস করে দ্রুত লুপ চালাও।",
            en: "Accept `ReadOnlyMemory<T>` in async methods, finish awaiting, and delegate tight synchronous loops to a helper taking `ReadOnlySpan<T>`.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "প্রোডাকশন আর্কিটেকচার: `System.IO.Pipelines` ও C# 13 `allows ref struct`",
          en: "Production Architecture: `System.IO.Pipelines` & C# 13 `allows ref struct`",
        },
        intro: {
          bn: "একটি সকেট স্ট্রিম থেকে যখন একটি HTTP মেসেজ ৩টি আলাদা TCP প্যাকেটে ভেঙে আসে, তখন `Span<T>`-এর পরের ধাপ কী? উত্তর হলো `ReadOnlySequence<byte>` ও `System.IO.Pipelines`!",
          en: "When a network message arrives split across multiple TCP packets (non-contiguous memory), .NET scales `Span<T>` up to `ReadOnlySequence<byte>` and `System.IO.Pipelines`.",
        },
        blocks: [
          {
            title: {
              bn: "১. `ReadOnlySequence<T>` — বহু বাফার জুড়ে জিরো-কপি পার্সিং",
              en: "1. `ReadOnlySequence<T>` — Zero-Copy Parsing Across Discontiguous Segments",
            },
            body: {
              bn: "একটি `Span<T>` শুধুমাত্র একটানা (contiguous) মেমোরি দেখাতে পারে। কিন্তু নেটওয়ার্ক সার্ভার (`Kestrel`, `SignalR`, `gRPC`) একাধিক পুলড বাফারের লিঙ্কড চেইনকে `ReadOnlySequence<byte>` হিসেবে এক্সপোজ করে—ফলে কমন কেসে (১ সেগমেন্ট) `seq.IsSingleSegment` চেক করে দ্রুত `seq.FirstSpan` ফাস্ট-পাথ চালায়, আর মাল্টি-সেগমেন্ট হলে `SequenceReader<byte>` ব্যবহার করে!",
              en: "`Span<T>` requires contiguous memory, whereas `System.IO.Pipelines` exposes linked pooled buffers as `ReadOnlySequence<byte>`. Fast-path `if (seq.IsSingleSegment)` drops right back to `ReadOnlySpan<byte>`!",
            },
          },
          {
            title: {
              bn: "২. C# 13 (.NET 9) `where T : allows ref struct`",
              en: "2. C# 13 (.NET 9) `where T : allows ref struct` Anti-Constraint",
            },
            body: {
              bn: "C# 12 পর্যন্ত জেনেরিক টাইপ প্যারামিটারে (`Foo<T>`) কখনোই `Span<byte>` পাস করা যেত না। C# 13-এ নতুন **`where T : allows ref struct`** অ্যান্টি-কনস্ট্রেইন্ট আসায় এখন জেনেরিক ইন্টারফেস ও মেথডেও `ReadOnlySpan<T>` বক্সিং ও অ্যালোকেশন ছাড়াই পাস করা যায় (যেমন .NET 9-এর `Dictionary<string, int>.GetAlternateLookup<ReadOnlySpan<char>>()` — যার ফলে নতুন `string` না বানিয়েই স্প্যান দিয়ে ডিকশনারি লুকআপ করা যায়!)।",
              en: "C# 13 introduced `where T : allows ref struct`, enabling .NET 9's `Dictionary<string, T>.GetAlternateLookup<ReadOnlySpan<char>>()`—letting you look up dictionary keys directly from a `ReadOnlySpan<char>` without allocating a `string`!",
            },
            lang: "csharp",
            code: `// .NET 9 Zero-Allocation Dictionary Lookup using ReadOnlySpan<char>!
var counts = new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase)
{
    ["GET"] = 120,
    ["POST"] = 45
};
var lookup = counts.GetAlternateLookup<ReadOnlySpan<char>>();

ReadOnlySpan<char> header = "GET /api/orders HTTP/1.1".AsSpan();
ReadOnlySpan<char> verb = header[..header.IndexOf(' ')];

if (lookup.TryGetValue(verb, out int hits))
    Console.WriteLine($"Zero-alloc lookup for '{verb}': {hits} hits");`,
          },
        ],
        checklist: [
          {
            bn: "হট পার্সিং লুপে `string.Split()` ও `Substring()` বাদ দিয়ে `ReadOnlySpan<char>` / `ReadOnlySpan<byte>` ব্যবহার করেছি।",
            en: "Replaced `string.Split()` / `Substring()` in hot parsing paths with `ReadOnlySpan<char>` / `ReadOnlySpan<byte>`.",
          },
          {
            bn: "`stackalloc` শুধুমাত্র লুপের বাইরে ও ছোট নিরাপদ থ্রেশহোল্ডের (`<= 512–1024 B`) নিচে সীমাবদ্ধ রেখেছি।",
            en: "Kept `stackalloc` outside loops and strictly guarded below a small threshold (`<= 512–1024 B`).",
          },
          {
            bn: "`ArrayPool<T>.Shared.Rent(n)`-এর ক্ষেত্রে সর্বদা `.AsSpan(0, n)` স্লাইস করেছি এবং `try/finally`-এ `Return` নিশ্চিত করেছি।",
            en: "Sliced `ArrayPool<T>.Shared.Rent(n)` to exact length `n` and always returned in `try/finally`.",
          },
          {
            bn: "`async` মেথডে `ReadOnlyMemory<T>` ব্যবহার করে সিনক্রোনাস হেল্পারে `.Span` পাস করেছি।",
            en: "Used `ReadOnlyMemory<T>` across `await` boundaries and `.Span` inside synchronous helpers.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: ০-বাইট `Key=Value` কুয়েরি স্ট্রিং পার্সার বানাও",
          en: "Mini Challenge: Build a Zero-Allocation `Key=Value` Query String Extractor",
        },
        prompt: {
          bn: "একটি স্ট্যাটিক মেথড `bool TryGetQueryInt(ReadOnlySpan<char> query, ReadOnlySpan<char> key, out int value)` লেখো যা `\"page=3&limit=25&sort=asc\"`-এর মতো কুয়েরি স্ট্রিং থেকে **০ বাইট হিপ অ্যালোকেশনে** `limit`-এর মান `25` বের করে আনবে এবং `GC.GetAllocatedBytesForCurrentThread()` দিয়ে ০ বাইট প্রমাণ করবে।",
          en: "Write `bool TryGetQueryInt(ReadOnlySpan<char> query, ReadOnlySpan<char> key, out int value)` that extracts `limit=25` from `\"page=3&limit=25&sort=asc\"` with **0 bytes** allocated, verified via `GC.GetAllocatedBytesForCurrentThread()`.",
        },
        hint: {
          bn: "`'&'` দিয়ে `while (!query.IsEmpty)` স্লাইস লুপ চালাও, প্রতিটি পেয়ারে `'='` খুঁজে `pair[..eq].SequenceEqual(key)` চেক করে `int.TryParse(pair[(eq + 1)..], out value)` কল করো।",
          en: "Loop slicing on `'&'`, find `'='` inside each pair, compare with `pair[..eq].SequenceEqual(key)`, and parse with `int.TryParse(pair[(eq + 1)..], out value)`.",
        },
        lang: "csharp",
        sampleSolution: `const string Query = "page=3&limit=25&sort=asc";

_ = TryGetQueryInt(Query.AsSpan(), "limit".AsSpan(), out _); // Warmup

long before = GC.GetAllocatedBytesForCurrentThread();
bool found = TryGetQueryInt(Query.AsSpan(), "limit".AsSpan(), out int limit);
long alloc = GC.GetAllocatedBytesForCurrentThread() - before;

Console.WriteLine($"found={found}, limit={limit} | Allocated={alloc} bytes");

static bool TryGetQueryInt(ReadOnlySpan<char> query, ReadOnlySpan<char> key, out int value)
{
    while (!query.IsEmpty)
    {
        int amp = query.IndexOf('&');
        ReadOnlySpan<char> pair = amp < 0 ? query : query[..amp];
        int eq = pair.IndexOf('=');

        if (eq > 0 && pair[..eq].SequenceEqual(key))
            return int.TryParse(pair[(eq + 1)..], out value);

        query = amp < 0 ? ReadOnlySpan<char>.Empty : query[(amp + 1)..];
    }

    value = 0;
    return false;
}`,
      },
      nextBridge: {
        text: {
          bn: "তুমি দেখলে `Span<T>` কেন `await` পেরোতে পারে না—কারণ কম্পাইলার `async` মেথডকে একটি **স্টেট মেশিনে** রূপান্তর করে! এবার চলো Roslyn-এর পর্দার আড়ালে ঢুকে দেখি compiler-generated **`IAsyncStateMachine`**, `ExecutionContext` vs `SynchronizationContext`, `ConfigureAwait(false)` এবং জিরো-অ্যালোকেশন **`ValueTask<T>`**-এর কঠোর নিয়ম!",
          en: "You just saw why `Span<T>` cannot cross `await`—because the compiler rewrites `async` methods into a **state machine**! Next, pull back the curtain on **`IAsyncStateMachine`**, `ExecutionContext` vs. `SynchronizationContext`, `ConfigureAwait(false)`, and the strict rules of **`ValueTask<T>`**!",
        },
        nextSlug: "dotnet-async-state-machine",
        nextTitle: {
          bn: "Inside `async/await`: `IAsyncStateMachine`, Contexts, `ConfigureAwait` ও `ValueTask<T>`",
          en: "Inside `async/await`: `IAsyncStateMachine`, Contexts, `ConfigureAwait` & `ValueTask<T>`",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 28: Inside async/await: IAsyncStateMachine, Contexts, ConfigureAwait & ValueTask<T>
  // =========================================================================
  {
    slug: "dotnet-async-state-machine",
    stageId: 1,
    order: 28,
    csharpCurriculumTier: 4,
    codeMode: "csharp-only",
    title: {
      bn: "Inside `async/await`: `IAsyncStateMachine`, Contexts, `ConfigureAwait` ও `ValueTask<T>`",
      en: "Inside `async/await`: `IAsyncStateMachine`, Contexts, `ConfigureAwait` & `ValueTask<T>`",
    },
    shortTitle: {
      bn: "Async State Machine & ValueTask",
      en: "Async State Machine & ValueTask",
    },
    summary: {
      bn: "Roslyn কম্পাইলার-জেনারেটেড **`IAsyncStateMachine`** (`MoveNext`, `<>1__state`, `AsyncTaskMethodBuilder<T>`), **`ExecutionContext`** বনাম **`SynchronizationContext`**, রিইউজেবল লাইব্রেরিতে **`ConfigureAwait(false)`**, এবং হট ক্যাশ পাথে জিরো-অ্যালোকেশন **`ValueTask<T>`** (এবং এর ৩টি অলঙ্ঘনীয় নিয়ম: কখনো দুবার await নয়, কখনো কমপ্লিটের আগে `.GetAwaiter().GetResult()` নয়!) গভীরভাবে আয়ত্ত করো।",
      en: "Master Roslyn's compiler-generated **`IAsyncStateMachine`** (`MoveNext`, `<>1__state`, `AsyncTaskMethodBuilder<T>`), **`ExecutionContext`** vs. **`SynchronizationContext`**, **`ConfigureAwait(false)`** in reusable libraries, and zero-allocation **`ValueTask<T>`** (including its strict rules: never await twice, never call `.GetAwaiter().GetResult()` before completion!).",
    },
    readMinutes: 23,
    difficulty: "Advanced",
    prerequisites: ["dotnet-zero-alloc-span"],
    whyItMatters: {
      bn: "প্রতিটি C# ডেভেলপার `async`/`await` লেখে, কিন্তু ভেতরের `IAsyncStateMachine` না বুঝে লিখলে প্রোডাকশনে ভয়ংকর ডেডলক (UI থ্রেডে `.Result`), হট ক্যাশ পাথে প্রতি সেকেন্ডে লাখ লাখ `Task<T>` অ্যালোকেশন, কিংবা `ValueTask<T>` দুবার `await` করে দুষ্প্রাপ্য রেস কন্ডিশন তৈরি হয়! C# `async/await`-এর ভেতরের যন্ত্রপাতি বুঝে গেলে তোমার অ্যাসিঙ্ক কোড হবে ডেডলক-মুক্ত ও সাব-মাইক্রোসেকেন্ড ফাস্ট।",
      en: "Every C# developer writes `async`/`await`, yet without understanding `IAsyncStateMachine` it is easy to trigger UI deadlocks (`.Result`), allocate millions of unnecessary `Task<T>` objects on cache hits, or introduce subtle race bugs by misusing `ValueTask<T>`. Mastering the async state machine separates everyday C# usage from Top 1% systems engineering.",
    },
    mentalModel: {
      heading: {
        bn: "`async`/`await` কোনো ম্যাজিক থ্রেড নয় — এটি একটি কম্পাইলার-জেনারেটেড `IAsyncStateMachine` স্ট্রাক্ট, যা সিনক্রোনাস হলে ০ বক্সিংয়ে শেষ হয় আর অ্যাসিঙ্ক I/O-তে থ্রেড মুক্ত করে দেয়!",
        en: "`async`/`await` Spawns No Threads — It Is a Compiler-Generated `IAsyncStateMachine` Struct That Runs Synchronously When Ready and Releases Threads During True I/O",
      },
      paragraphs: [
        {
          bn: "**১. `IAsyncStateMachine`-এর ভেতরে কী তৈরি হয়:** তুমি যখন একটি `async Task<int> FetchAsync()` মেথড লেখো, Roslyn সেটিকে দুটি অংশে ভেঙে দেয়: (ক) একটি ক্ষুদ্র **stub মেথড** যা `AsyncTaskMethodBuilder<int>.Create()` বানিয়ে স্টেট মেশিন স্ট্রাক্ট (`struct` ইন Release মোড!) চালু করে (`<>1__state = -1`), এবং (খ) **`MoveNext()`** মেথড যার ভেতরে একটি `switch (<>1__state)` থাকে! প্রতি `await`-এ সে প্রথমে `awaiter.IsCompleted` চেক করে: যদি কাজ আগেই শেষ হয়ে থাকে (fast path!), সে থ্রেড না ছেড়েই পরের লাইনে চলে যায় (স্টেট মেশিন স্ট্যাকেই থাকে, বক্সও হয় না!)। আর যদি সত্যিই নেটওয়ার্ক/ডিস্ক I/O বাকি থাকে, তবে `<>1__state = 0` সেট করে `AwaitUnsafeOnCompleted` দিয়ে কন্টিনিউয়েশন রেজিস্টার করে (শুধু তখনই স্টেট মেশিন হিপে বক্স হয়!) এবং কলিং থ্রেডকে সাথে সাথে থ্রেড পুলে মুক্ত করে দেয় — **I/O অপেক্ষার সময় কোনো থ্রেড ব্লক থাকে না (\"There Is No Thread\")!**",
          en: "**1. Inside `IAsyncStateMachine`:** Roslyn rewrites every `async Task<int>` method into: (a) a small **kickoff stub** creating `AsyncTaskMethodBuilder<int>` and starting a generated `IAsyncStateMachine` **`struct`** (in Release builds!) with `<>1__state = -1`, and (b) a **`MoveNext()`** method structured as a `switch (<>1__state)` jump table. At each `await`, it checks `awaiter.IsCompleted`: if already done, execution continues synchronously on the stack with zero boxing! Only when an await yields does it save `<>1__state = N`, box the state machine onto the heap via `AwaitUnsafeOnCompleted`, and return control—leaving **zero threads blocked during true async I/O**.",
        },
        {
          bn: "**২. `ExecutionContext` বনাম `SynchronizationContext` ও `ConfigureAwait(false)`:** এই দুটি কনটেক্সটকে কখনো গুলিয়ে ফেলো না! **`ExecutionContext`** বহন করে `AsyncLocal<T>`, OpenTelemetry `Activity.Current` ও সিকিউরিটি/কোরিলেশন আইডি—এটি **সর্বদা** `await`-এর ওপারে স্বয়ংক্রিয়ভাবে ফ্লো হয় (`ConfigureAwait(false)` দিলেও এটি ফ্লো হয়!)। অন্যদিকে **`SynchronizationContext`** নির্ধারণ করে কন্টিনিউয়েশন **কোন থ্রেডে** রান করবে: WPF/WinForms/MAUI-এর UI থ্রেডে একটি `SynchronizationContext` থাকে (তাই `await` শেষে UI থ্রেডে ফিরে আসে), কিন্তু **ASP.NET Core-এ কোনো `SynchronizationContext` নেই** (সর্বদা ThreadPool-এ রিজিউম হয়)। তাই সাধারণ **Reusable Class Library** (NuGet প্যাকেজ) লেখার সময় `await task.ConfigureAwait(false)` ব্যবহার করলে UI অ্যাপের কলাররা `.Result` ডেডলক ও অযথা UI থ্রেড মার্শালিং থেকে বাঁচে!",
          en: "**2. `ExecutionContext` vs. `SynchronizationContext` & `ConfigureAwait(false)`:** Never confuse these two! **`ExecutionContext`** carries ambient state (`AsyncLocal<T>`, OpenTelemetry `Activity.Current`, culture) and **always flows** across `await`—even with `ConfigureAwait(false)`! **`SynchronizationContext`** controls *where* continuations execute: UI frameworks (WPF/WinForms/MAUI) install one to marshal back to the UI thread, whereas **ASP.NET Core has NO `SynchronizationContext`** (continuations run directly on the ThreadPool). In reusable class libraries, use `ConfigureAwait(false)` so callers with a UI `SynchronizationContext` avoid unnecessary thread hops and classic `.Result` deadlocks.",
        },
        {
          bn: "**৩. `ValueTask<T>` — যখন ক্যাশ হিটে `Task<T>` অ্যালোকেশনও বাড়তি খরচ:** সাধারণ `Task<T>` একটি রেফারেন্স টাইপ (`class`), তাই একটি অ্যাসিঙ্ক মেথড যদি ৯৯% সময় ইন-মেমোরি ক্যাশ থেকে সিনক্রোনাসলি মান ফিরিয়ে দেয়, তবুও প্রতিটি ভিন্ন `T` ভ্যালুর জন্য একটি নতুন `Task<T>` হিপে অ্যালোকেট হয় (প্রতিটি ~৭২+ বাইট!)। **`ValueTask<T>`** একটি ডিসক্রিমিনেটেড **`readonly struct`** যা হয় সরাসরি ফলাফল `T` ধরে রাখে (**০ বাইট হিপ অ্যালোকেশন!**), অথবা সত্যিকারের অ্যাসিঙ্ক কলের জন্য একটি `Task<T>` বা পুলড `IValueTaskSource<T>` র‍্যাপ করে! তবে `ValueTask<T>` ব্যবহারের **৩টি অলঙ্ঘনীয় নিয়ম** আছে: (১) কখনোই একই `ValueTask<T>` **দুবার `await`** করো না, (২) কখনোই কনকারেন্টলি `await` করো না, এবং (৩) কখনোই `IsCompleted == false` অবস্থায় `.GetAwaiter().GetResult()` কল করো না! শেয়ার বা `Task.WhenAll` করতে হলে প্রথমে `.AsTask()`-এ রূপান্তর করো।",
          en: "**3. `ValueTask<T>` & Its Strict Usage Rules:** Because `Task<T>` is a heap-allocated `class`, an async method that completes synchronously from cache 99% of the time still allocates a new `Task<T>` for each distinct value. **`ValueTask<T>`** is a `readonly struct` holding either an inline `T` result (**0 bytes allocated!**) or a backing `Task<T>` / pooled `IValueTaskSource<T>` when truly asynchronous. Because pooled sources get recycled immediately upon completion, you must obey **3 strict rules**: (1) NEVER `await` a `ValueTask<T>` more than once, (2) NEVER await it concurrently, and (3) NEVER call `.GetAwaiter().GetResult()` before `IsCompleted` is true! Call `.AsTask()` if you need to cache, share, or pass it to `Task.WhenAll`.",
        },
      ],
      analogy: {
        bn: "একটি রেস্তোরাঁর ওয়েটারের কথা ভাবো: ওয়েটার অর্ডার নিয়ে কিচেনে জমা দিয়ে যদি চুলায় ভাত হওয়া পর্যন্ত ঠায় দাঁড়িয়ে থাকে—সেটাই **Blocking Sync I/O**। **`IAsyncStateMachine`** হলো অর্ডার স্লিপে (স্টেট নম্বর `<>1__state`) টেবিল নম্বর লিখে রেখে অন্যান্য টেবিল সার্ভ করা—খাবার তৈরি হলে কিচেন বেল (`IOCP/epoll`) বাজলে যেকোনো ফ্রি ওয়েটার (`ThreadPool`) খাবারটি পৌঁছে দেয়! আর **`ValueTask<T>`** হলো: কাস্টমার যদি বোতলজাত পানি চায় (ক্যাশ হিট), তবে অর্ডার স্লিপ (`Task<T>`) না লিখে সরাসরি কাউন্টার থেকেই হাতে দিয়ে দেওয়া!",
        en: "Think of a restaurant server: standing idle in the kitchen waiting for soup to boil is **blocking I/O**. **`IAsyncStateMachine`** writes the table number and step (`<>1__state`) on a ticket and goes back to serve other tables; when the kitchen bell (`IOCP/epoll`) rings, any free server resumes from that step! **`ValueTask<T>`** is handing over a pre-chilled bottle of water straight from the counter (cache hit) without even printing a paper ticket (`Task<T>`)!",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: তোমার ASP.NET Core অ্যাপে একটি `AsyncLocal<string> RequestCorrelationId` সেট করা আছে। তুমি ভেতরে লিখলে:\n\n`await httpClient.GetStringAsync(url).ConfigureAwait(false);`\n\nএই `await`-এর পরের লাইনে `RequestCorrelationId.Value` কি হারিয়ে (`null`) যাবে, নাকি অটুট থাকবে?",
        en: "Predict first: your ASP.NET Core request sets `AsyncLocal<string> RequestCorrelationId`. Inside a helper you execute:\n\n`await httpClient.GetStringAsync(url).ConfigureAwait(false);`\n\nOn the line right after that `await`, is `RequestCorrelationId.Value` lost (`null`) or preserved?",
      },
      answer: {
        bn: "**সম্পূর্ণ অটুট থাকবে!** `ConfigureAwait(false)` শুধুমাত্র **`SynchronizationContext`** (ও `TaskScheduler`) ক্যাপচার করা বন্ধ করে — এটি কখনোই **`ExecutionContext`** বন্ধ করে না! `AsyncLocal<T>`, OpenTelemetry `Activity.Current` এবং লগিং স্কোপ `ExecutionContext`-এর অংশ হওয়ায় সবসময় নিরাপদে ফ্লো হয়।",
        en: "**It is 100% preserved!** `ConfigureAwait(false)` only suppresses capturing the **`SynchronizationContext`** (and `TaskScheduler`); it NEVER suppresses **`ExecutionContext`**! Therefore `AsyncLocal<T>`, OpenTelemetry `Activity.Current`, and ambient logging scopes continue flowing intact.",
      },
    },
    visualizerId: "csharp-async-flow",
    visualizerIntro: {
      bn: "নিচের **C# Async/Await State Machine & Context Flow** ভিজ্যুয়ালাইজারে ধাপে ধাপে দেখো কীভাবে `<>1__state` (`-1 -> 0 -> 1 -> -2`) পরিবর্তিত হয়, কখন থ্রেড রিলিজ হয় এবং `ExecutionContext` কীভাবে কন্টিনিউয়েশনে প্রবাহিত হয়।",
      en: "Step through the **C# Async/Await State Machine & Context Flow** visualizer below to trace `<>1__state` transitions (`-1 -> 0 -> 1 -> -2`), thread release during I/O, and context flow across continuations.",
    },
    codeExample: {
      title: {
        bn: "হট-ক্যাশ `ValueTask<T>` (০-বাইট অ্যালোকেশন) বনাম `Task<T>` + `AsyncLocal<T>` ও `ConfigureAwait(false)` প্রুফ",
        en: "Hot-Cache `ValueTask<T>` (0-Byte Allocation) vs. `Task<T>` + `AsyncLocal<T>` & `ConfigureAwait(false)` Proof",
      },
      description: {
        bn: "একটি সম্পূর্ণ .NET 8/9 প্রোগ্রাম যা `GC.GetAllocatedBytesForCurrentThread()` দিয়ে প্রমাণ করে যে ক্যাশ হিটে `ValueTask<decimal>` ০ বাইট অ্যালোকেট করে (যেখানে `Task<decimal>` ৭২+ বাইট করে), এবং `ConfigureAwait(false)` সত্ত্বেও `ExecutionContext` (`AsyncLocal<T>`) অটুট থাকে।",
        en: "A runnable .NET 8/9 proof showing `ValueTask<decimal>` allocating 0 bytes on hot cache hits (vs. `Task<decimal>` allocating per call), while `AsyncLocal<T>` flows untouched across `ConfigureAwait(false)`.",
      },
      c: {
        code: `// This lesson focuses on C# IAsyncStateMachine, ExecutionContext/SynchronizationContext, and ValueTask<T>.
// C has no compiler-generated async/await state machines natively (uses manual epoll/io_uring callbacks).
#include <stdio.h>
int main(void) {
    printf("Open the C# tab for the live IAsyncStateMachine, AsyncLocal, and ValueTask<T> demo.\\n");
    return 0;
}`,
        note: {
          bn: "এই লেসনটি C# `async/await` স্টেট মেশিন ও `ValueTask<T>`-কেন্দ্রিক (`csharp-only` মোডে C ট্যাব লুকানো থাকে)।",
          en: "This lesson focuses on C# `async/await` internals & `ValueTask<T>` (hidden under `csharp-only` mode).",
        },
        runCmd: "gcc note.c -o note && ./note",
      },
      rust: {
        code: `// This lesson focuses on C# IAsyncStateMachine, ExecutionContext/SynchronizationContext, and ValueTask<T>.
// Rust async fn compiles to a stackless Future state-machine enum polled by an executor like Tokio.
fn main() {
    println!("Open the C# tab for the live IAsyncStateMachine, AsyncLocal, and ValueTask<T> demo.");
}`,
        note: {
          bn: "এই লেসনটি C# `async/await` স্টেট মেশিন ও `ValueTask<T>`-কেন্দ্রিক (`csharp-only` মোডে Rust ট্যাব লুকানো থাকে)।",
          en: "This lesson focuses on C# `async/await` internals & `ValueTask<T>` (hidden under `csharp-only` mode).",
        },
        runCmd: "rustc note.rs && ./note",
      },
      csharp: {
        code: `using System.Collections.Concurrent;

var priceService = new CachedPriceService();
priceService.Seed("BTC", 92_500.50m);

// Warmup JIT
_ = await priceService.GetPriceTaskAsync("BTC");
_ = await priceService.GetPriceValueTaskAsync("BTC");

// 1. Measure 10,000 synchronous cache hits returning Task<decimal> vs ValueTask<decimal>
long beforeTask = GC.GetAllocatedBytesForCurrentThread();
decimal sum1 = 0;
for (int i = 0; i < 10_000; i++)
    sum1 += await priceService.GetPriceTaskAsync("BTC");
long taskAlloc = GC.GetAllocatedBytesForCurrentThread() - beforeTask;

long beforeVt = GC.GetAllocatedBytesForCurrentThread();
decimal sum2 = 0;
for (int i = 0; i < 10_000; i++)
    sum2 += await priceService.GetPriceValueTaskAsync("BTC");
long vtAlloc = GC.GetAllocatedBytesForCurrentThread() - beforeVt;

Console.WriteLine($"10,000 cache hits -> Task<decimal> allocated     : {taskAlloc:N0} bytes");
Console.WriteLine($"10,000 cache hits -> ValueTask<decimal> allocated: {vtAlloc:N0} bytes");

// 2. Prove ExecutionContext (AsyncLocal<T>) flows even across ConfigureAwait(false)
var correlationId = new AsyncLocal<string>();
correlationId.Value = "REQ-9942";
await Task.Delay(5).ConfigureAwait(false);
Console.WriteLine($"After ConfigureAwait(false) -> AsyncLocal={correlationId.Value}, SyncCtx={SynchronizationContext.Current?.GetType().Name ?? "null (ThreadPool)"}");

// 3. Cold cache miss path on ValueTask<decimal> (seamlessly falls back to real async Task)
decimal ethPrice = await priceService.GetPriceValueTaskAsync("ETH");
Console.WriteLine($"Cold miss fetched asynchronously -> ETH={ethPrice:N2}");

public sealed class CachedPriceService
{
    private readonly ConcurrentDictionary<string, decimal> _cache = new();
    public void Seed(string symbol, decimal price) => _cache[symbol] = price;

    // Allocates a Task<decimal> on EVERY cache hit (decimal isn't cached like bool/small int)
    public async Task<decimal> GetPriceTaskAsync(string symbol)
    {
        if (_cache.TryGetValue(symbol, out decimal cached))
            return cached;

        return await FetchFromExchangeAsync(symbol).ConfigureAwait(false);
    }

    // ZERO-ALLOCATION fast path: no 'async' state machine needed when returning cached ValueTask!
    public ValueTask<decimal> GetPriceValueTaskAsync(string symbol)
    {
        if (_cache.TryGetValue(symbol, out decimal cached))
            return ValueTask.FromResult(cached);

        return new ValueTask<decimal>(FetchFromExchangeAsync(symbol));
    }

    private async Task<decimal> FetchFromExchangeAsync(string symbol)
    {
        await Task.Delay(10).ConfigureAwait(false);
        decimal live = symbol == "ETH" ? 3_420.00m : 100.00m;
        _cache[symbol] = live;
        return live;
    }
}`,
        note: {
          bn: "লক্ষ্য করো `GetPriceValueTaskAsync` মেথডে `async` কিওয়ার্ডও নেই! হট ক্যাশ পাথে এটি সরাসরি `ValueTask.FromResult(cached)` স্ট্রাক্ট রিটার্ন করে (**০ বাইট অ্যালোকেশন**), আর শুধু ক্যাশ মিস হলেই অ্যাসিঙ্ক হেল্পার `FetchFromExchangeAsync`-কে ডেলিগেট করে!",
          en: "Notice `GetPriceValueTaskAsync` isn't even marked `async`! On the hot cache hit path it returns `ValueTask.FromResult(cached)` (**0 bytes**), delegating to the async helper only on a rare cache miss.",
        },
        runCmd: "dotnet run -c Release",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "`async` মেথড কম্পাইল হয় `IAsyncStateMachine` স্ট্রাক্টে — শুধু সাসপেন্ড হলেই হিপে বক্স হয়", en: "`async` Compiles Into an `IAsyncStateMachine` Struct — Boxed Only Upon Actual Suspension" },
        detail: {
          bn: "Release বিল্ডে `IAsyncStateMachine` একটি `struct`। সব `await` যদি ইতিমধ্যে কমপ্লিট থাকে (`IsCompleted == true`), তবে স্টেট মেশিন স্ট্যাকেই শেষ হয় এবং কোনো থ্রেড সুইচ ঘটে না।",
          en: "In Release builds, the generated state machine is a `struct`. When awaits complete synchronously (`IsCompleted == true`), execution never yields or boxes the state machine.",
        },
      },
      {
        title: { bn: "`ExecutionContext` (সর্বদা ফ্লো হয়) != `SynchronizationContext` (থ্রেড অ্যাফিনিটি)", en: "`ExecutionContext` (Always Flows) != `SynchronizationContext` (Thread Affinity)" },
        detail: {
          bn: "ASP.NET Core-এ কোনো `SynchronizationContext` নেই; তাই অ্যাপ কোডে `ConfigureAwait(false)` বাধ্যতামূলক নয়। তবে রিইউজেবল NuGet/ক্লাস লাইব্রেরিতে UI কলারদের ডেডলক বাঁচাতে সর্বদা `ConfigureAwait(false)` লেখো।",
          en: "ASP.NET Core has no `SynchronizationContext`, so `ConfigureAwait(false)` is optional in app endpoints—but essential in reusable class libraries to avoid UI thread hops and deadlocks.",
        },
      },
      {
        title: { bn: "`ValueTask<T>` = ক্যাশ হিট / সিনক্রোনাস ফাস্ট-পাথে ০-বাইট অ্যালোকেশন", en: "`ValueTask<T>` Eliminates `Task<T>` Heap Allocations on Synchronous Fast Paths" },
        detail: {
          bn: "যে অ্যাসিঙ্ক মেথড অধিকাংশ সময় ক্যাশ বা বাফার থেকে সিনক্রোনাসলি ফলাফল দেয় (যেমন `Stream.ReadAsync`, `HybridCache`), সেখানে `ValueTask<T>` হিপ অ্যালোকেশন সম্পূর্ণ মুছে দেয়।",
          en: "Use `ValueTask<T>` on hot APIs that usually finish synchronously (like `Stream.ReadAsync` or `HybridCache`); keep standard `Task<T>` everywhere else for simplicity.",
        },
      },
      {
        title: { bn: "`ValueTask<T>`-এর ৩টি অলঙ্ঘনীয় নিয়ম — ভাঙলেই অদৃশ্য ডেটা করাপশন!", en: "The 3 Non-Negotiable Rules of `ValueTask<T>`" },
        detail: {
          bn: "(১) কখনোই দুবার `await` করো না, (২) কনকারেন্টলি `await` করো না, (৩) `IsCompleted == false` অবস্থায় `.GetAwaiter().GetResult()` কল করো না। প্রয়োজনে একবার `.AsTask()` করে নাও।",
          en: "(1) Never await twice, (2) never await concurrently, (3) never call `.GetAwaiter().GetResult()` before `IsCompleted` is true. Call `.AsTask()` once if you must store or share it.",
        },
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "dn-async-sm-q1",
        question: {
          bn: "Release বিল্ডে একটি `async Task` মেথডে compiler-generated `IAsyncStateMachine` কখন হিপে বক্স (allocate) হয়?",
          en: "In a Release build, when is the compiler-generated `IAsyncStateMachine` struct boxed onto the managed heap?",
        },
        options: [
          { bn: "প্রতিবার মেথডটি কল হওয়ার সাথে সাথেই, এমনকি কোনো `await` সাসপেন্ড না হলেও", en: "On every single method invocation, even if all awaits complete synchronously" },
          { bn: "শুধুমাত্র তখনই যখন কোনো `await`-এ `awaiter.IsCompleted == false` হয় এবং মেথডটিকে অ্যাসিঙ্ক্রোনাসলি সাসপেন্ড করে কন্টিনিউয়েশন রেজিস্টার করতে হয়", en: "Only when an `await` sees `awaiter.IsCompleted == false` and the method must actually suspend and register a continuation" },
          { bn: "এটি কখনোই হিপে যায় না — চিরকাল স্ট্যাকে থাকে", en: "It never goes to the heap and always stays on the stack" },
          { bn: "শুধুমাত্র `try/catch` ব্লক থাকলে", en: "Only when the method contains a `try/catch` block" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Release মোডে স্টেট মেশিনটি একটি `struct`। যদি সব `await` সিনক্রোনাসলি কমপ্লিট থাকে, `MoveNext()` স্ট্যাকেই পুরো মেথড শেষ করে দেয়। প্রথমবার সত্যিকারের সাসপেনশন ঘটলে `AsyncTaskMethodBuilder` সেটিকে `AsyncStateMachineBox<T>` হিসেবে হিপে রাখে।",
          en: "Because the Release state machine is a `struct`, synchronous completion keeps it on the stack. Only on actual asynchronous yield does the builder move it to the heap (`AsyncStateMachineBox<T>`).",
        },
      },
      {
        id: "dn-async-sm-q2",
        question: {
          bn: "`ConfigureAwait(false)` সম্পর্কে নিচের কোন বিবৃতিটি শতভাগ সঠিক?",
          en: "Which statement about `ConfigureAwait(false)` is 100% accurate?",
        },
        options: [
          { bn: "`ConfigureAwait(false)` কল করলে `AsyncLocal<T>` ও OpenTelemetry ট্রেস আইডি হারিয়ে যায়", en: "`ConfigureAwait(false)` breaks `AsyncLocal<T>` and drops OpenTelemetry trace IDs" },
          { bn: "এটি নতুন একটি ব্যাকগ্রাউন্ড থ্রেড স্পন করে", en: "It forces the runtime to spawn a brand-new OS thread" },
          { bn: "এটি শুধুমাত্র বর্তমান **`SynchronizationContext`** ক্যাপচার করা থেকে বিরত থাকে (যাতে কন্টিনিউয়েশন থ্রেড পুলে চলতে পারে), কিন্তু **`ExecutionContext`** (`AsyncLocal<T>`) ঠিকই ফ্লো হয়", en: "It only avoids capturing the current **`SynchronizationContext`** (allowing ThreadPool continuation), while **`ExecutionContext`** (`AsyncLocal<T>`) still flows normally" },
          { bn: "ASP.NET Core কন্ট্রোলারে `ConfigureAwait(false)` না দিলে ডেডলক হয়", en: "Omitting `ConfigureAwait(false)` in ASP.NET Core controllers causes deadlocks" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "`ExecutionContext` ও `SynchronizationContext` সম্পূর্ণ আলাদা। ASP.NET Core-এ কোনো `SynchronizationContext` না থাকায় অ্যাপ কোডে ডেডলক হয় না, কিন্তু রিইউজেবল লাইব্রেরিতে `ConfigureAwait(false)` লেখা সোনালি নিয়ম।",
          en: "`ConfigureAwait(false)` only skips `SynchronizationContext` capture—`ExecutionContext` always flows. Reusable libraries use it to protect callers that do run under a UI `SynchronizationContext`.",
        },
      },
      {
        id: "dn-async-sm-q3",
        question: {
          bn: "নিচের কোন কোডটি **`ValueTask<T>`**-এর অন্যতম কঠোর নিয়ম লঙ্ঘন করে এবং পুলড `IValueTaskSource<T>`-এ ভয়াবহ বাগ তৈরি করতে পারে?",
          en: "Which of the following violates a strict **`ValueTask<T>`** contract and can cause severe bugs when backed by a pooled `IValueTaskSource<T>`?",
        },
        options: [
          { bn: "`int x = await GetCachedAsync();`", en: "`int x = await GetCachedAsync();`" },
          { bn: "`Task<int> t = GetCachedAsync().AsTask(); var a = await t; var b = await t;`", en: "`Task<int> t = GetCachedAsync().AsTask(); var a = await t; var b = await t;`" },
          { bn: "`ValueTask<int> vt = GetCachedAsync(); var a = await vt; var b = await vt;` (একই `ValueTask<int>` দুবার `await` করা!)", en: "`ValueTask<int> vt = GetCachedAsync(); var a = await vt; var b = await vt;` (awaiting the same `ValueTask<int>` twice!)" },
          { bn: "`return ValueTask.FromResult(42);`", en: "`return ValueTask.FromResult(42);`" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "একটি `ValueTask<T>` যদি পুলড `IValueTaskSource<T>` (যেমন সকেট বা `ChannelReader`) দ্বারা ব্যাকড থাকে, তবে প্রথম `await` শেষ হওয়ার সাথে সাথেই সেই ব্যাকিং অবজেক্টটি অন্য অপারেশনের জন্য পুনর্ব্যবহৃত হয়ে যায়! দ্বিতীয়বার `await` করলে `InvalidOperationException` বা অন্য ইউজারের ডেটা চলে আসবে!",
          en: "When backed by a pooled `IValueTaskSource<T>`, the underlying object is returned to the pool on the first `await`. Awaiting it a second time throws or reads corrupted state from an unrelated operation!",
        },
      },
      {
        id: "dn-async-sm-q4",
        question: {
          bn: "কেন `ValueTask<T>`-এর ওপর `vt.GetAwaiter().GetResult()` কল করা (যখন `vt.IsCompleted == false`) নিষিদ্ধ?",
          en: "Why is calling `vt.GetAwaiter().GetResult()` on a `ValueTask<T>` forbidden when `vt.IsCompleted` is `false`?",
        },
        options: [
          { bn: "`IValueTaskSource<T>` ইমপ্লিমেন্টেশনগুলো ব্লকিং ওয়েট সাপোর্ট করতে বাধ্য নয় — ফলে এটি রেস কন্ডিশন, `InvalidOperationException` বা ভুল ফলাফল ঘটাতে পারে (ব্লক করতে বাধ্য হলে আগে `.AsTask().GetAwaiter().GetResult()` করো)", en: "`IValueTaskSource<T>` implementations are NOT required to support blocking waits until completion—calling `.GetResult()` early causes undefined behavior or exceptions (convert via `.AsTask()` if blocking is unavoidable)" },
          { bn: "এটি কম্পাইলার এরর দেয়", en: "It causes a compile-time error" },
          { bn: "`ValueTask<T>`-এ `GetAwaiter()` মেথডই নেই", en: "`ValueTask<T>` has no `GetAwaiter()` method" },
          { bn: "এটি সবসময় `0` রিটার্ন করে", en: "It always returns `0`" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "`Task<T>`-এর মতো `IValueTaskSource<T>` ব্লকিং ওয়েটের জন্য ইভেন্ট সিগন্যালিং দিতে বাধ্য নয়। তাই `.IsCompleted == true` না হওয়া পর্যন্ত কখনো `ValueTask.GetAwaiter().GetResult()` কল করো না!",
          en: "Unlike `Task<T>`, an `IValueTaskSource<T>` does not have to block waiting for completion when `GetResult()` is called prematurely. Always `await` it or call `.AsTask()` first.",
        },
      },
      {
        id: "dn-async-sm-q5",
        question: {
          bn: "একটি `async` মেথডে শুধু শেষ লাইনেই একটি অ্যাসিঙ্ক কল থাকে (`return await repo.FindAsync(id);`) — এখানে কখন `async`/`await` বাদ দিয়ে সরাসরি `return repo.FindAsync(id);` (eliding) করা **বিপজ্জনক**?",
          en: "When is eliding `async`/`await` (writing `return repo.FindAsync(id);` instead of `return await repo.FindAsync(id);`) **dangerous**?",
        },
        options: [
          { bn: "মেথডটি যখন কোনো `using` ব্লক বা `try/catch` ব্লকের ভেতরে থাকে — কারণ `await` বাদ দিলে `Task` শেষ হওয়ার আগেই `using` ডিসপোজ হয়ে যাবে বা `catch` এক্সেপশন ধরতে ব্যর্থ হবে!", en: "When the call sits inside a `using` or `try/catch` block—eliding `await` disposes the resource or exits the `try` block BEFORE the returned `Task` finishes!" },
          { bn: "যখন মেথডটি `Task<int>` রিটার্ন করে", en: "Whenever the method returns `Task<int>`" },
          { bn: "ASP.NET Core-এ কখনোই elide করা যায় না", en: "Eliding is forbidden in ASP.NET Core" },
          { bn: "যখন `repo` একটি ইন্টারফেস হয়", en: "Whenever `repo` is an interface" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "`using var conn = Open(); return conn.QueryAsync();` লিখলে মেথডটি `Task` রিটার্ন করার সাথে সাথেই `conn.Dispose()` চালিয়ে কানেকশন বন্ধ করে দেবে — অথচ কোয়েরি তখনো চলছে! একইভাবে `try/catch`-এ `await` বাদ দিলে অ্যাসিঙ্ক ফল্ট কখনোই `catch`-এ ঢুকবে না।",
          en: "Eliding `await` inside `using` disposes the resource immediately while the async operation is still in flight, and eliding inside `try/catch` misses async exceptions completely!",
        },
      },
    ],
    furtherReading: [
      {
        title: "How Async/Await Really Works in C#",
        author: "Stephen Toub (Microsoft .NET Blog / Microsoft Learn)",
        section: { bn: "Deep dive into IAsyncStateMachine, AsyncTaskMethodBuilder & ExecutionContext", en: "Deep dive into IAsyncStateMachine, AsyncTaskMethodBuilder & ExecutionContext" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/async-scenarios",
      },
      {
        title: "ConfigureAwait FAQ",
        author: "Microsoft Learn",
        section: { bn: "SynchronizationContext vs ExecutionContext, ASP.NET Core & library guidance", en: "SynchronizationContext vs ExecutionContext, ASP.NET Core & library guidance" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/task-asynchronous-programming-model",
      },
      {
        title: "ValueTask<TResult> Struct & Usage Rules",
        author: "Microsoft Learn",
        section: { bn: "Synchronous fast paths, IValueTaskSource<T> pooling & consumption rules", en: "Synchronous fast paths, IValueTaskSource<T> pooling & consumption rules" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/api/system.threading.tasks.valuetask-1",
      },
      {
        title: "AsyncLocal<T> Class (ExecutionContext flow)",
        author: "Microsoft Learn",
        section: { bn: "Copy-on-write ambient data flowing across async control flow", en: "Copy-on-write ambient data flowing across async control flow" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/api/system.threading.asynclocal-1",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "`async`/`await` ইন্টারনালসের ৫টি মূল পরিভাষা",
          en: "5 Core Terms Behind `async`/`await` Internals",
        },
        intro: {
          bn: "স্টেট মেশিন, কনটেক্সট ফ্লো ও `ValueTask<T>`-এর পার্থক্য এক নজরে আয়ত্ত করো।",
          en: "Master these five core async internals before tracing generated state machines and `ValueTask<T>`.",
        },
        terms: [
          {
            term: "IAsyncStateMachine (`MoveNext` + `<>1__state`)",
            meaning: {
              bn: "Roslyn উৎপন্ন স্ট্রাক্ট যা প্রতিটি `await` পয়েন্টে স্টেট নম্বর (`-1`, `0`, `1`, `-2`) সংরক্ষণ করে মেথডটিকে পজ ও রিজিউম করে।",
              en: "Compiler-generated struct using a `<>1__state` jump table (`-1`, `0`, `1`, `-2`) to pause and resume a method at each `await`.",
            },
          },
          {
            term: "AsyncTaskMethodBuilder<T>",
            meaning: {
              bn: "স্টেট মেশিন ও কলারের মাঝখানের সেতু — `Task<T>` তৈরি, এক্সেপশন ক্যাপচার (`SetException`) এবং কন্টিনিউয়েশন রেজিস্ট্রেশন পরিচালনা করে।",
              en: "Runtime helper coordinating state-machine startup, heap boxing on yield, continuation wiring, and `SetResult`/`SetException`.",
            },
          },
          {
            term: "ExecutionContext (`AsyncLocal<T>`)",
            meaning: {
              bn: "কপি-অন-রাইট অ্যাম্বিয়েন্ট কনটেক্সট (ট্রেস আইডি, `AsyncLocal<T>`) যা `ConfigureAwait(false)` দিলেও সর্বদা `await`-এর ওপারে ফ্লো হয়।",
              en: "Copy-on-write ambient state (trace IDs, `AsyncLocal<T>`) that ALWAYS flows across `await`, even with `ConfigureAwait(false)`.",
            },
          },
          {
            term: "SynchronizationContext & `ConfigureAwait(false)`",
            meaning: {
              bn: "কন্টিনিউয়েশন কোন থ্রেডে চলবে তা নির্ধারণ করে (UI থ্রেডে থাকে, ASP.NET Core-এ `null`); লাইব্রেরিতে `ConfigureAwait(false)` তা এড়িয়ে যায়।",
              en: "Controls where continuations run (present on UI threads, `null` in ASP.NET Core); `ConfigureAwait(false)` opts out in libraries.",
            },
          },
          {
            term: "ValueTask<T> & IValueTaskSource<T>",
            meaning: {
              bn: "সিনক্রোনাস ক্যাশ হিটে ০-বাইট রিটার্ন করা স্ট্রাক্ট (অ্যাসিঙ্ক হলে `Task<T>` বা পুলড `IValueTaskSource<T>` র‍্যাপ করে) — একবারই `await`যোগ্য!",
              en: "Struct returning inline `T` at 0 bytes on sync hits (or wrapping `Task<T>`/`IValueTaskSource<T>` when async)—must be awaited at most once!",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "অদক্ষ পদ্ধতি: কাস্টম `SynchronizationContext`-এ `ConfigureAwait(false)` ছাড়া `.Result` কল -> তাৎক্ষণিক ডেডলক!",
          en: "Anti-Pattern: Sync-Over-Async `.Result` Without `ConfigureAwait(false)` Under a Single-Threaded `SynchronizationContext`",
        },
        intro: {
          bn: "দেখো কীভাবে একটি লাইব্রেরি মেথডে `ConfigureAwait(false)` না থাকায় সিঙ্গেল-থ্রেডেড `SynchronizationContext` (যেমন WinForms/WPF/MAUI UI থ্রেড)-এ `.Wait()` বা `.Result` কল করলে দুজন একে অপরের জন্য চিরকাল অপেক্ষা করে ডেডলক তৈরি করে!",
          en: "Trace why a library method omitting `ConfigureAwait(false)` deadlocks forever when a UI-thread caller blocks on `.Result`!",
        },
        lang: "csharp",
        code: `// Simulated UI thread blocking on a library method that forgot ConfigureAwait(false)
static async Task<string> LibraryFetchNaiveAsync()
{
    // Captures caller's single-threaded SynchronizationContext by default!
    await Task.Delay(20);
    // Tries to post continuation BACK to the blocked UI thread -> DEADLOCK!
    return "payload";
}

// Imagine UI thread executing:
//   string result = LibraryFetchNaiveAsync().Result; // Blocks UI thread waiting for Task...
//   ...while Task's continuation waits in UI queue for the UI thread to become free!
Console.WriteLine("UI thread blocked on .Result <-> Continuation queued on UI thread = DEADLOCK!");`,
        output: `UI thread blocked on .Result <-> Continuation queued on UI thread = DEADLOCK!`,
        whyItFailed: [
          {
            bn: "১. UI থ্রেড `.Result` কল করে নিজে ব্লক হয়ে বসে আছে `LibraryFetchNaiveAsync()` শেষ হওয়ার অপেক্ষায়।",
            en: "1. The UI thread blocks inside `.Result`, refusing to pump its message loop until the returned `Task` completes.",
          },
          {
            bn: "২. ২০ms পর `Task.Delay` শেষ হলে স্টেট মেশিন ক্যাপচার করা UI `SynchronizationContext`-এ `MoveNext()` পোস্ট করে—কিন্তু UI থ্রেড তো ব্লকড! দুজনই একে অপরের জন্য চিরকাল অপেক্ষা করে!",
            en: "2. When `Task.Delay` completes, the state machine posts `MoveNext()` back to the captured UI `SynchronizationContext`—which can never run because that exact thread is blocked!",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: Roslyn-এর জেনারেটেড `IAsyncStateMachine` (`<>1__state` + `MoveNext`) নিজের হাতে লিখে দেখা!",
            en: "Step 1: Hand-Writing the Exact `IAsyncStateMachine` Roslyn Emits Under the Hood",
          },
          explain: {
            bn: "কোনো `async` বা `await` কিওয়ার্ড ছাড়াই দেখো কীভাবে `AsyncTaskMethodBuilder<int>`, `<>1__state` এবং `MoveNext()` হুবহু একই কাজ করে!",
            en: "See how `AsyncTaskMethodBuilder<int>`, `<>1__state`, and `MoveNext()` execute an async flow without using the `async`/`await` keywords at all.",
          },
          lang: "csharp",
          code: `using System.Runtime.CompilerServices;

int result = await RunHandWrittenStateMachineAsync();
Console.WriteLine($"Final result from IAsyncStateMachine: {result}");

static Task<int> RunHandWrittenStateMachineAsync()
{
    var sm = new ManualStateMachine
    {
        Builder = AsyncTaskMethodBuilder<int>.Create(),
        State = -1
    };
    sm.Builder.Start(ref sm);
    return sm.Builder.Task;
}

struct ManualStateMachine : IAsyncStateMachine
{
    public int State;
    public AsyncTaskMethodBuilder<int> Builder;
    private TaskAwaiter _awaiter;
    private int _x;

    public void MoveNext()
    {
        try
        {
            if (State == -1)
            {
                _x = 21;
                Console.WriteLine("State -1: starting work, awaiting Task.Delay(10)...");
                _awaiter = Task.Delay(10).GetAwaiter();
                if (!_awaiter.IsCompleted)
                {
                    State = 0; // Suspend here -> boxes struct onto heap!
                    Builder.AwaitUnsafeOnCompleted(ref _awaiter, ref this);
                    return;
                }
            }

            _awaiter.GetResult();
            Console.WriteLine("State 0 resumed: completing task with _x * 2");
            State = -2;
            Builder.SetResult(_x * 2);
        }
        catch (Exception ex)
        {
            State = -2;
            Builder.SetException(ex);
        }
    }

    public void SetStateMachine(IAsyncStateMachine stateMachine)
        => Builder.SetStateMachine(stateMachine);
}`,
          output: `State -1: starting work, awaiting Task.Delay(10)...
State 0 resumed: completing task with _x * 2
Final result from IAsyncStateMachine: 42`,
          breakdown: [
            {
              bn: "ঠিক এই কোডটাই Roslyn প্রতিটি `async` মেথডের জন্য অটোমেটিক জেনারেট করে! `_x` লোকাল ভ্যারিয়েবলটি স্ট্রাক্ট ফিল্ডে হোয়েস্ট হওয়ায় `await`-এর পরও তার মান `21` অক্ষত থাকে।",
              en: "This is the exact pattern Roslyn generates! Hoisting `_x` into a struct field preserves its value across suspension points—and also explains why `ref struct` (`Span<T>`) cannot be hoisted!",
            },
            {
              bn: "খেয়াল করো `if (!_awaiter.IsCompleted)` — যদি `awaiter` আগেই কমপ্লিট থাকে, তবে `return` না করেই সরাসরি নিচে নেমে সিনক্রোনাসলি শেষ হয়ে যায়!",
              en: "Notice the `if (!_awaiter.IsCompleted)` fast path: if already complete, execution falls straight through without ever yielding or boxing!",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: `ExecutionContext` (`AsyncLocal<T>`) ফ্লো ও কপি-অন-রাইট আইসোলেশন",
            en: "Step 2: `ExecutionContext` (`AsyncLocal<T>`) Copy-on-Write Isolation Across Child Tasks",
          },
          explain: {
            bn: "`AsyncLocal<T>` প্যারেন্ট থেকে চাইল্ড `Task`-এ ফ্লো হয়, কিন্তু চাইল্ড টাস্ক মান বদলালে প্যারেন্টের মান বদলায় না (copy-on-write)!",
            en: "`AsyncLocal<T>` flows down from parent to child tasks, yet mutations inside a child task never leak back to the parent thanks to copy-on-write semantics.",
          },
          lang: "csharp",
          code: `var traceId = new AsyncLocal<string>();
traceId.Value = "TRACE-ROOT";

Task child = Task.Run(async () =>
{
    Console.WriteLine($"Child inherited : {traceId.Value}");
    traceId.Value = "TRACE-CHILD-OVERRIDE";
    await Task.Delay(5).ConfigureAwait(false);
    Console.WriteLine($"Child after mod : {traceId.Value}");
});

await child;
Console.WriteLine($"Parent unchanged: {traceId.Value}");`,
          output: `Child inherited : TRACE-ROOT
Child after mod : TRACE-CHILD-OVERRIDE
Parent unchanged: TRACE-ROOT`,
          breakdown: [
            {
              bn: "এই copy-on-write মেকানিজমের কারণেই ASP.NET Core-এ ১০,০০০ কনকারেন্ট রিকোয়েস্টের প্রতিটির নিজের `HttpContext` ও OpenTelemetry `Activity.Current` কখনো একে অপরের সাথে মেশে না!",
              en: "Copy-on-write `ExecutionContext` is why 10,000 concurrent ASP.NET Core requests keep isolated `Activity.Current` and correlation IDs across ThreadPool switches.",
            },
            {
              bn: "লক্ষ্য করো চাইল্ডের ভেতরে `ConfigureAwait(false)` থাকা সত্ত্বেও `TRACE-CHILD-OVERRIDE` একদম অক্ষত আছে।",
              en: "Notice `TRACE-CHILD-OVERRIDE` survives `ConfigureAwait(false)` completely intact.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: রিইউজেবল লাইব্রেরিতে `ConfigureAwait(false)` দিয়ে ডেডলক ও থ্রেড-হপ প্রতিরোধ",
            en: "Step 3: Using `ConfigureAwait(false)` in Library Code to Prevent Thread Hops & Deadlocks",
          },
          explain: {
            bn: "লাইব্রেরির প্রতিটি অভ্যন্তরীণ `await`-এ `.ConfigureAwait(false)` যুক্ত করলে কন্টিনিউয়েশন কলিং UI থ্রেডের কিউয়ের অপেক্ষা না করে সরাসরি ThreadPool-এ শেষ হয়।",
            en: "Adding `.ConfigureAwait(false)` to every internal library `await` lets continuations complete on the ThreadPool regardless of the caller's `SynchronizationContext`.",
          },
          lang: "csharp",
          code: `static async Task<int> ComputeInLibraryAsync(int seed)
{
    await Task.Delay(10).ConfigureAwait(false);
    int step1 = seed * 2;
    await Task.Yield(); // Note: in real libraries, avoid unconfigured awaits!
    return step1 + 8;
}

int answer = await ComputeInLibraryAsync(17);
Console.WriteLine($"Library computed answer: {answer}");`,
          output: `Library computed answer: 42`,
          breakdown: [
            {
              bn: "গুরুত্বপূর্ণ নিয়ম: লাইব্রেরি মেথডের **প্রতিটি** অভ্যন্তরীণ `await`-এ `ConfigureAwait(false)` দাও—কারণ প্রথম `await` যদি সিনক্রোনাসলি শেষ হয়ে যায়, তবে দ্বিতীয় `await`-এও কিন্তু কলারের `SynchronizationContext` তখনো অ্যাক্টিভ থাকে!",
              en: "Important nuance: annotate **every** internal `await` in a library method—if the first `await` completes synchronously, the second `await` still executes on the caller's original `SynchronizationContext`!",
            },
            {
              bn: "ASP.NET Core অ্যাপ্লিকেশন এন্ডপয়েন্ট/সার্ভিসে (যেখানে কোনো `SynchronizationContext` নেই) প্রতি লাইনে `ConfigureAwait(false)` লিখে কোড ভারী করার প্রয়োজন নেই।",
              en: "In pure ASP.NET Core application code (no `SynchronizationContext`), omitting `ConfigureAwait(false)` keeps code clean with zero deadlock risk.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: `ValueTask<T>` সঠিকভাবে কনজিউম করা ও `.AsTask()` রূপান্তর",
            en: "Step 4: Consuming `ValueTask<T>` Safely — Single `await` vs. Converting Once with `.AsTask()`",
          },
          explain: {
            bn: "যদি একটি `ValueTask<T>` ফলাফলকে `Task.WhenAll`-এ পাঠাতে বা একাধিক জায়গায় শেয়ার করতে হয়, তবে প্রথমেই একবার `.AsTask()` কল করে সাধারণ `Task<T>` বানিয়ে নাও।",
            en: "Whenever you need to pass a `ValueTask<T>` to `Task.WhenAll` or await it in multiple places, convert it once via `.AsTask()` and never touch the original `ValueTask<T>` again.",
          },
          lang: "csharp",
          code: `static ValueTask<int> FastLookupAsync(int key)
    => key % 2 == 0
        ? ValueTask.FromResult(key * 10) // 0 bytes allocated!
        : new ValueTask<int>(FetchSlowAsync(key));

static async Task<int> FetchSlowAsync(int key)
{
    await Task.Delay(5).ConfigureAwait(false);
    return key * 10;
}

// Pattern A: Direct single await (best — zero overhead!)
int evenVal = await FastLookupAsync(4);

// Pattern B: Need Task.WhenAll? Convert each ValueTask ONCE via .AsTask()
int[] batch = await Task.WhenAll(
    FastLookupAsync(2).AsTask(),
    FastLookupAsync(3).AsTask());

Console.WriteLine($"Direct ValueTask={evenVal} | WhenAll via AsTask=[{string.Join(", ", batch)}]");`,
          output: `Direct ValueTask=40 | WhenAll via AsTask=[20, 30]`,
          breakdown: [
            {
              bn: "প্যাটার্ন A-তে `FastLookupAsync(4)` সরাসরি `ValueTask<int>` স্ট্রাক্ট হিসেবে `40` ফেরত দিয়েছে—কোনো হিপ অ্যালোকেশন ছাড়াই!",
              en: "In Pattern A, `FastLookupAsync(4)` completes inline with 0 heap allocations.",
            },
            {
              bn: "প্যাটার্ন B-তে `.AsTask()` একবার কল করার পর মূল `ValueTask<int>` আর কখনো ছোঁয়া যাবে না।",
              en: "In Pattern B, calling `.AsTask()` consumes the `ValueTask<int>` and hands you a standard multi-awaitable `Task<int>`.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "Async State Machine ও `ValueTask<T>` কুইক চিটশিট",
          en: "Async State Machine & `ValueTask<T>` Quick Cheat Sheet",
        },
        items: [
          {
            symbol: "<>1__state",
            context: { bn: "Generated `IAsyncStateMachine`", en: "Generated `IAsyncStateMachine`" },
            meaning: {
              bn: "`-1` = শুরু/চলমান, `0, 1, ...` = N-তম `await`-এ সাসপেন্ডেড, `-2` = সম্পন্ন।",
              en: "`-1` = initial/running, `0, 1, ...` = suspended at await #N, `-2` = completed.",
            },
          },
          {
            symbol: "ConfigureAwait(false)",
            context: { bn: "Reusable Class Libraries", en: "Reusable Class Libraries" },
            meaning: {
              bn: "`SynchronizationContext` ক্যাপচার এড়ায় (ডেডলক ও UI থ্রেড হপ কমায়); `ExecutionContext` অক্ষুণ্ণ রাখে।",
              en: "Skips capturing `SynchronizationContext` (avoiding UI hops & deadlocks) while keeping `ExecutionContext` intact.",
            },
          },
          {
            symbol: "ValueTask<T>",
            context: { bn: "Hot Sync-Hit Async APIs", en: "Hot Sync-Hit Async APIs" },
            meaning: {
              bn: "সিনক্রোনাস ক্যাশ হিটে `Task<T>` অ্যালোকেশন এড়ায়; সর্বোচ্চ একবারই `await` করো বা `.AsTask()` করো।",
              en: "Eliminates `Task<T>` allocation on sync fast paths; await at most once or convert via `.AsTask()`.",
            },
          },
          {
            symbol: "AsyncLocal<T>",
            context: { bn: "ExecutionContext Ambient Data", en: "ExecutionContext Ambient Data" },
            meaning: {
              bn: "প্রতিটি অ্যাসিঙ্ক ফ্লো-এর নিজস্ব copy-on-write ভ্যালু (ট্রেস/কোরিলেশন আইডির ভিত্তি)।",
              en: "Copy-on-write ambient storage flowing automatically across awaits (foundation of `Activity.Current`).",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "ValueTask.FromResult(cachedPrice)",
          type: "ValueTask<decimal>",
          value: "Inline struct result (0 bytes on heap)",
          explanation: {
            bn: "কোনো `Task<decimal>` হিপ অবজেক্ট না বানিয়েই সরাসরি স্ট্যাকে ফলাফল রিটার্ন করে।",
            en: "Returns the value inline inside the `ValueTask<decimal>` struct with zero heap allocation.",
          },
        },
        {
          expr: "await task.ConfigureAwait(false)",
          type: "ConfiguredTaskAwaitable",
          value: "Resumes on ThreadPool, preserves ExecutionContext",
          explanation: {
            bn: "কলারের `SynchronizationContext` ছাড়াই কন্টিনিউয়েশন রান করে কিন্তু `AsyncLocal<T>` অক্ষত রাখে।",
            en: "Avoids marshaling back to `SynchronizationContext` while preserving `ExecutionContext`.",
          },
        },
        {
          expr: "SynchronizationContext.Current",
          type: "SynchronizationContext?",
          value: "null in Console & ASP.NET Core; non-null on UI thread",
          explanation: {
            bn: "ASP.NET Core-এ এটি `null` থাকে—যার ফলে পুরনো ASP.NET Framework-এর চেয়ে ল্যাটেন্সি ও থ্রুপুট অনেক ভালো।",
            en: "Always `null` in ASP.NET Core and Console apps, giving lower overhead and no context-capture deadlocks.",
          },
        },
        {
          expr: "vt.AsTask()",
          type: "Task<T>",
          value: "Converts single-use ValueTask into multi-awaitable Task",
          explanation: {
            bn: "একাধিকবার `await`, ডিকশনারি ক্যাশিং বা `Task.WhenAll`-এর জন্য `ValueTask<T>`-কে `Task<T>`-এ রূপান্তর করে।",
            en: "Converts a `ValueTask<T>` into a standard `Task<T>` safe for caching, sharing, or `Task.WhenAll`.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "`async`/`await` ও `ValueTask<T>`-এর ৩টি মারাত্মক প্রোডাকশন ফাঁদ",
        en: "3 Dangerous Production Traps in `async`/`await` & `ValueTask<T>`",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: একই `ValueTask<T>` দুবার `await` করা বা কমপ্লিটের আগে `.GetAwaiter().GetResult()` ডাকা!",
            en: "Trap 1: Awaiting a `ValueTask<T>` Twice or Calling `.GetAwaiter().GetResult()` Before Completion",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `// BUG: Violates ValueTask<T> single-consumption contract!
ValueTask<int> vt = socketStream.ReadAsync(memory);
int first = await vt;
int second = await vt; // UNDEFINED BEHAVIOR / InvalidOperationException on pooled IValueTaskSource!`,
          errorOutput: `System.InvalidOperationException: Cannot await or access result of a pooled IValueTaskSource more than once!`,
          correctCode: `// SAFE: Await directly ONCE (or call .AsTask() once if you must await multiple times)
int bytesRead = await socketStream.ReadAsync(memory);`,
          explanation: {
            bn: "`Stream.ReadAsync`, `Socket.ReceiveAsync` ও `ChannelReader.WaitToReadAsync` অভ্যন্তরীণভাবে পুলড `IValueTaskSource<T>` ব্যবহার করে যা প্রথম `await`-এর পরপরই রিসাইকেল হয়ে যায়! তাই `ValueTask<T>` সরাসরি একবারই `await` করো।",
            en: "Pooled `IValueTaskSource<T>` instances (used by sockets, streams, and channels) reset immediately after consumption. Always await a `ValueTask<T>` once, or call `.AsTask()` once up front.",
          },
        },
        {
          title: {
            bn: "Trap 2: `using` বা `try/catch`-এর ভেতরে `await` বাদ দিয়ে (`return task;`) রিসোর্স আগেই ডিসপোজ করা!",
            en: "Trap 2: Eliding `await` Inside `using` or `try/catch` (Premature Disposal & Missed Exceptions!)",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `// BUG: HttpClient is disposed IMMEDIATELY before GetStringAsync finishes!
Task<string> DownloadBrokenAsync(string url)
{
    using var client = new HttpClient();
    return client.GetStringAsync(url); // Missing 'await'!
}`,
          errorOutput: `System.Threading.Tasks.TaskCanceledException / ObjectDisposedException: HttpClient disposed while request in flight!`,
          correctCode: `// SAFE: Keep async/await so 'using' waits until the HTTP call actually completes!
async Task<string> DownloadSafeAsync(string url)
{
    using var client = new HttpClient();
    return await client.GetStringAsync(url).ConfigureAwait(false);
}`,
          explanation: {
            bn: "সিম্পল পাস-থ্রু মেথডে `async`/`await` elide করলে ১টি স্টেট মেশিন বাঁচে, কিন্তু `using`, `try/catch`, বা `AsyncLocal<T>` স্কোপের ভেতরে কখনোই `await` বাদ দিও না!",
            en: "Never elide `async`/`await` inside `using`, `try/catch`, or `AsyncLocal<T>` blocks—the `finally`/dispose block runs as soon as the unawaited `Task` object is returned, not when it completes!",
          },
        },
        {
          title: {
            bn: "Trap 3: `async void` ব্যবহার করে আনহ্যান্ডলড এক্সেপশনে পুরো .NET প্রসেস ক্র্যাশ করানো!",
            en: "Trap 3: Using `async void` — Uncatchable Exceptions That Crash the Entire Process!",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `// BUG: No Task returned! Caller's try/catch CANNOT catch exceptions from async void!
async void ProcessWebhook(string body)
{
    await Task.Delay(10);
    throw new InvalidOperationException("Webhook parse failed!");
}`,
          errorOutput: `Unhandled exception on ThreadPool -> Process terminated immediately!`,
          correctCode: `// SAFE: Always return Task (or ValueTask) so exceptions flow through the Task to callers!
async Task ProcessWebhookAsync(string body)
{
    await Task.Delay(10).ConfigureAwait(false);
    // Exceptions are captured on the returned Task and handled safely by callers/middleware!
}`,
          explanation: {
            bn: "টপ-লেভেল UI ইভেন্ট হ্যান্ডলার (`button_Click`) ছাড়া আর কোথাও কখনো `async void` লিখো না! `async void`-এর কোনো `Task` না থাকায় তার এক্সেপশন সরাসরি `SynchronizationContext`/ThreadPool-এ আছড়ে পড়ে পুরো সার্ভার প্রসেস মেরে ফেলে।",
            en: "Outside top-level UI event handlers, `async void` is strictly forbidden: exceptions cannot be caught by callers and crash the entire host process.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "আল্ট্রা-হাই-পারফর্ম্যান্স .NET: `PoolingAsyncValueTaskMethodBuilder` ও `ManualResetValueTaskSourceCore<T>`",
          en: "Ultra-High-Performance .NET: `PoolingAsyncValueTaskMethodBuilder` & `ManualResetValueTaskSourceCore<T>`",
        },
        intro: {
          bn: "সাধারণ `async ValueTask<T>` সিনক্রোনাস ক্যাশ হিটে ০ বাইট অ্যালোকেট করে, কিন্তু অ্যাসিঙ্ক সাসপেন্ড হলে তো `IAsyncStateMachine` বক্স করতে হয়! .NET 6+ সেই অ্যাসিঙ্ক অ্যালোকেশনও শূন্যে নামানোর উপায় দিয়েছে।",
          en: "Standard `async ValueTask<T>` allocates 0 bytes on sync hits—and .NET 6+ even lets you pool the async state-machine box itself when suspended!",
        },
        blocks: [
          {
            title: {
              bn: "১. `[AsyncMethodBuilder(typeof(PoolingAsyncValueTaskMethodBuilder<>))]`",
              en: "1. `[AsyncMethodBuilder(typeof(PoolingAsyncValueTaskMethodBuilder<>))]`",
            },
            body: {
              bn: "যদি কোনো হট-পাথ `async ValueTask<T>` মেথড অ্যাসিঙ্ক্রোনাসলিও লাখ লাখ বার চলে (যেমন Kestrel সকেট রিড/রাইট লুপ), তবে মেথডের ওপর `[AsyncMethodBuilder(typeof(PoolingAsyncValueTaskMethodBuilder<>))]` বসালে CLR সাসপেন্ড হওয়া স্টেট মেশিন বক্সগুলোকেও ইন্টারনাল পুলে রিসাইকেল করে—ফলে অ্যাসিঙ্ক পাথেও প্রায় ০ বাইট অ্যালোকেশন হয়!",
              en: "Annotating a hot `async ValueTask<T>` method with `[AsyncMethodBuilder(typeof(PoolingAsyncValueTaskMethodBuilder<>))]` pools the boxed state machine across asynchronous yields—achieving near-zero allocations even on async paths!",
            },
            lang: "csharp",
            code: `using System.Runtime.CompilerServices;

// Pools the async state machine box across repeated async calls (.NET 6+)
[AsyncMethodBuilder(typeof(PoolingAsyncValueTaskMethodBuilder<>))]
static async ValueTask<int> ReadPooledAsync(Stream stream, Memory<byte> buffer, CancellationToken ct)
{
    int read = await stream.ReadAsync(buffer, ct).ConfigureAwait(false);
    return read;
}`,
          },
          {
            title: {
              bn: "২. .NET 8-এর `ConfigureAwaitOptions` (`SuppressThrowing` ও `ForceYielding`)",
              en: "2. .NET 8 `ConfigureAwaitOptions` (`SuppressThrowing` & `ForceYielding`)",
            },
            body: {
              bn: ".NET 8-এ `Task.ConfigureAwait(ConfigureAwaitOptions)` যোগ হয়েছে: যেমন `task.ConfigureAwait(ConfigureAwaitOptions.SuppressThrowing)` ক্যান্সেলেশন বা ফল্টে এক্সেপশন থ্রো করা (এবং স্ট্যাক-ট্রেস অ্যালোকেশন!) এড়িয়ে শুধু টাস্ক শেষ হওয়া পর্যন্ত অপেক্ষা করে (শ্যাটডাউন কোডে দারুণ কার্যকর!)।",
              en: ".NET 8 introduced `ConfigureAwaitOptions`: `SuppressThrowing` lets shutdown/cleanup code await a `Task` to completion without throwing (and allocating stack traces) on cancellation or fault.",
            },
          },
        ],
        checklist: [
          {
            bn: "ক্যাশ-হিট ডমিন্যান্ট হট অ্যাসিঙ্ক API-তে `ValueTask<T>` ব্যবহার করেছি, আর সাধারণ অ্যাসিঙ্ক মেথডে `Task<T>` রেখেছি।",
            en: "Used `ValueTask<T>` only on hot sync-hit paths and kept standard `Task<T>` everywhere else.",
          },
          {
            bn: "কোনো `ValueTask<T>` দুবার `await` করিনি এবং `IsCompleted == false` অবস্থায় `.GetAwaiter().GetResult()` ডাকিনি।",
            en: "Never awaited a `ValueTask<T>` twice or called `.GetAwaiter().GetResult()` before completion.",
          },
          {
            bn: "রিইউজেবল ক্লাস লাইব্রেরির প্রতিটি অভ্যন্তরীণ `await`-এ `ConfigureAwait(false)` ব্যবহার করেছি।",
            en: "Applied `ConfigureAwait(false)` to every internal `await` in reusable library code.",
          },
          {
            bn: "`using` বা `try/catch`-এর ভেতরে `await` elide করিনি এবং অ্যাপ কোডে `async void` সম্পূর্ণ নিষিদ্ধ রেখেছি।",
            en: "Kept `await` intact inside `using` and `try/catch` blocks, and eliminated all `async void` methods.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: ০-বাইট হট ক্যাশ `ValueTask<string>` সার্ভিস ও সিঙ্গেল-অ্যাওয়েট প্রুফ",
          en: "Mini Challenge: Build a Zero-Allocation Cached `ValueTask<string>` Lookup Service",
        },
        prompt: {
          bn: "একটি `TenantNameResolver` ক্লাস লেখো যাতে একটি `ConcurrentDictionary<int, string>` ক্যাশ থাকবে এবং `ValueTask<string> GetNameAsync(int tenantId)` মেথডটি ক্যাশ হিটে `ValueTask.FromResult` রিটার্ন করবে (**০ বাইট অ্যালোকেশন**, মেথডটি `async` ছাড়া!) আর ক্যাশ মিসে প্রাইভেট `async Task<string> LoadSlowAsync(int tenantId)` কল করে ক্যাশ আপডেট করবে। ৫,০০০ ক্যাশ হিটে ০ বাইট অ্যালোকেশন প্রিন্ট করো।",
          en: "Implement `TenantNameResolver` with a `ConcurrentDictionary<int, string>` and a non-`async` `ValueTask<string> GetNameAsync(int tenantId)` that returns `ValueTask.FromResult` on cache hits (**0 bytes**) and delegates to `LoadSlowAsync` on misses. Verify 0 bytes across 5,000 cache hits.",
        },
        hint: {
          bn: "`TryGetValue` সফল হলে সরাসরি `ValueTask.FromResult(name)` রিটার্ন করো, না হলে `new ValueTask<string>(LoadSlowAsync(tenantId))` রিটার্ন করো।",
          en: "Return `ValueTask.FromResult(name)` on `TryGetValue` hit; otherwise return `new ValueTask<string>(LoadSlowAsync(tenantId))`.",
        },
        lang: "csharp",
        sampleSolution: `using System.Collections.Concurrent;

var resolver = new TenantNameResolver();
string first = await resolver.GetNameAsync(7); // Cold miss -> populates cache

long before = GC.GetAllocatedBytesForCurrentThread();
int totalChars = 0;
for (int i = 0; i < 5_000; i++)
{
    string name = await resolver.GetNameAsync(7);
    totalChars += name.Length;
}
long allocated = GC.GetAllocatedBytesForCurrentThread() - before;

Console.WriteLine($"Tenant={first}, totalChars={totalChars} | 5,000 hits Allocated={allocated} bytes");

public sealed class TenantNameResolver
{
    private readonly ConcurrentDictionary<int, string> _cache = new();

    public ValueTask<string> GetNameAsync(int tenantId)
    {
        if (_cache.TryGetValue(tenantId, out string? name))
            return ValueTask.FromResult(name);

        return new ValueTask<string>(LoadSlowAsync(tenantId));
    }

    private async Task<string> LoadSlowAsync(int tenantId)
    {
        await Task.Delay(5).ConfigureAwait(false);
        string loaded = $"Tenant-{tenantId}";
        _cache[tenantId] = loaded;
        return loaded;
    }
}`,
      },
      nextBridge: {
        text: {
          bn: "তুমি শিখলে `IAsyncStateMachine` কীভাবে কন্টিনিউয়েশনগুলোকে CLR থ্রেড পুলে পাঠায়। এবার চলো সেই **CLR ThreadPool**-এর ভেতরকার ওয়ার্ক-স্টিলিং কিউ, **ThreadPool Starvation** নির্ণয়, লক-ফ্রি `Interlocked`, অ্যাসিঙ্ক-সেফ **`SemaphoreSlim`** এবং ব্যাকপ্রেশার-সুরক্ষিত **`System.Threading.Channels`** আয়ত্ত করি!",
          en: "You now know how `IAsyncStateMachine` schedules continuations onto the CLR ThreadPool. Next, master the **CLR ThreadPool** work-stealing queues, diagnosing **ThreadPool starvation**, lock-free `Interlocked`, async-safe **`SemaphoreSlim`**, and backpressure-safe **`System.Threading.Channels`**!",
        },
        nextSlug: "dotnet-threadpool-channels",
        nextTitle: {
          bn: "CLR ThreadPool, Lock-Free Atomics, `SemaphoreSlim` ও `System.Threading.Channels`",
          en: "CLR ThreadPool, Lock-Free Atomics, `SemaphoreSlim` & `System.Threading.Channels`",
        },
      },
    },
  },
];
