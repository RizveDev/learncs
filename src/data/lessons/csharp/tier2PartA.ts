import type { LessonData } from "@/types/content";

export const CSHARP_TIER2_A_LESSONS: LessonData[] = [
  // =========================================================================
  // LESSON 11: Generics, Constraints & Variance (in / out)
  // =========================================================================
  {
    slug: "csharp-generics-variance",
    stageId: 1,
    order: 11,
    csharpCurriculumTier: 2,
    codeMode: "csharp-only",
    title: {
      bn: "Generics, Constraints ও Variance (`in` / `out`) — Type-Safe Reusable কোড",
      en: "Generics, Constraints & Variance (`in` / `out`) — Type-Safe Reusable Code",
    },
    shortTitle: {
      bn: "Generics & Variance",
      en: "Generics & Variance",
    },
    summary: {
      bn: "একই লজিক বারবার না লিখে এবং `object` boxing-এর পারফরম্যান্স ও ক্র্যাশ এড়িয়ে Generic ক্লাস/মেথড/ইন্টারফেস (`Box<T>`, `IRepository<T>`), কনস্ট্রেইন্ট (`where T : ...`), আর Covariance (`out T`) বনাম Contravariance (`in T`) আয়ত্ত করো।",
      en: "Master generic classes, methods, and interfaces (`Box<T>`, `IRepository<T>`), type constraints (`where T : ...`), how CLR reified generics eliminate `object` boxing, and covariance (`out T`) vs. contravariance (`in T`).",
    },
    readMinutes: 16,
    difficulty: "Intermediate",
    prerequisites: ["csharp-collections-namespaces"],
    whyItMatters: {
      bn: "Generics ছাড়া তোমাকে প্রতিটি টাইপের জন্য আলাদা `IntBox`, `StringBox`, `OrderRepository` লিখতে হতো অথবা `object` ব্যবহার করে রানটাইমে `InvalidCastException` ও Heap boxing-এর ঝুঁকি নিতে হতো। পুরো আধুনিক .NET (`List<T>`, `Task<T>`, `IEnumerable<T>`, EF Core, Dependency Injection) Generics এবং Variance-এর ওপর দাঁড়িয়ে আছে।",
      en: "Without generics, you either duplicate classes per type (`IntBox`, `StringBox`) or fall back to `object`, paying heap boxing costs and risking runtime `InvalidCastException`. Every corner of modern .NET—`List<T>`, `Task<T>`, LINQ, EF Core, and DI—runs on generics and variance.",
    },
    mentalModel: {
      heading: {
        bn: "টাইপকে প্যারামিটার হিসেবে পাস করো — আর `out` মানে প্রডিউসার, `in` মানে কনজিউমার",
        en: "Pass Types Like Parameters — and Remember: `out` Produces, `in` Consumes",
      },
      paragraphs: [
        {
          bn: "একটি সাধারণ মেথড ভ্যালু প্যারামিটার নেয় (`int count`); একটি **Generic** ক্লাস বা মেথড **টাইপ প্যারামিটার** নেয় (`Box<T>`, `Swap<T>`)। C# এবং CLR-এ Generics শুধু কম্পাইল-টাইম সাজসজ্জা নয় (Java-র type erasure-এর মতো নয়): CLR রানটাইমে সত্যিকারের **reified** টাইপ তৈরি করে। `List<int>` মেমোরিতে সরাসরি কাঁচা `int[]` অ্যারে রাখে — কোনো `object` boxing হয় না!",
          en: "A regular method takes value parameters (`int count`); a **generic** class or method takes **type parameters** (`Box<T>`, `Swap<T>`). Unlike Java's type erasure, CLR generics are **reified** at runtime: `List<int>` stores a contiguous raw `int[]` with zero `object` boxing, while reference-type instantiations (`List<string>`, `List<Order>`) share one JIT-compiled machine-code body.",
        },
        {
          bn: "বাই-ডিফল্ট কম্পাইলার `T` সম্পর্কে কিছুই জানে না (শুধু `object`-এর মেথড ছাড়া)। তাই `T`-এর ওপর কোনো অপারেশন করতে চাইলে **Constraints** (`where T : IComparable<T>`, `where T : class`, `where T : struct`, `where T : new()`) দিয়ে চুক্তি জানিয়ে দিতে হয় — এতে কম্পাইলারই ভুল টাইপ ঢোকা আটকে দেয়।",
          en: "By default, the compiler knows almost nothing about an unconstrained `T` beyond `System.Object`. **Constraints** (`where T : class`, `struct`, `new()`, `IComparable<T>`) declare what capabilities `T` must guarantee, unlocking those members safely at compile time.",
        },
        {
          bn: "এবার **Variance**: `Dog` যদি `Animal` হয়, তাহলে `IEnumerable<Dog>` কি `IEnumerable<Animal>` হিসেবে ব্যবহার করা যাবে? হ্যাঁ! কারণ `IEnumerable<out T>` শুধু `T` **বের করে দেয়** (producer = **Covariant**)। কিন্তু `List<Dog>` কখনো `List<Animal>` হতে পারে না (কারণ কেউ ওতে `Cat` ঢুকিয়ে দিতে পারত!) — তাই `List<T>` হলো **Invariant**। অন্যদিকে `IComparer<in T>` শুধু `T` **গ্রহণ করে** (consumer = **Contravariant**), তাই `IComparer<Animal>` নিরাপদে `IComparer<Dog>` হিসেবে কাজ করে!",
          en: "Now **Variance**: if `Dog` derives from `Animal`, can an `IEnumerable<Dog>` be treated as an `IEnumerable<Animal>`? Yes—because `IEnumerable<out T>` only **outputs** `T` (**covariant**). A mutable `List<Dog>` cannot become `List<Animal>` (someone could insert a `Cat`), so it is **invariant**. Conversely, `IComparer<in T>` only **consumes** `T` (**contravariant**), so an `IComparer<Animal>` safely compares any `Dog`!",
        },
      ],
      analogy: {
        bn: "একটি ভেন্ডিং মেশিন যা শুধু আপেল বের করে (`out Apple`) তাকে 'ফল বের করার মেশিন' (`out Fruit`) বলা একদম নিরাপদ। কিন্তু একটি জুসার যা যেকোনো ফল নেয় (`in Fruit`) তাকে 'আপেল জুসার' (`in Apple`) হিসেবে ব্যবহার করা একদম নিরাপদ। আর একটি ঝুড়ি যেখান থেকে ফল নেওয়া-রাখা দুটোই হয় (`List<Apple>`) — সেটিকে 'ফলের ঝুড়ি' বললে কেউ কলা ঢুকিয়ে আপেলের ঝুড়ি নষ্ট করে দেবে!",
        en: "A dispenser that only outputs apples (`out Apple`) safely satisfies a request for a fruit dispenser (`out Fruit`). A juicer that accepts any fruit (`in Fruit`) safely works as an apple juicer (`in Apple`). A basket you both read from and write into (`List<Apple>`) cannot be treated as `List<Fruit>`, or someone would drop a banana into your apples.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: `Dog` ক্লাসটি `Animal` থেকে ইনহেরিট করেছে। নিচের কোন অ্যাসাইনমেন্টটি কম্পাইল হবে, আর কোনটি কম্পাইল এরর দেবে?\n1) `IEnumerable<Animal> a = new List<Dog>();`\n2) `List<Animal> b = new List<Dog>();`",
        en: "Predict first: `Dog` inherits from `Animal`. Which assignment compiles and which fails at compile time?\n1) `IEnumerable<Animal> a = new List<Dog>();`\n2) `List<Animal> b = new List<Dog>();`",
      },
      answer: {
        bn: "**(1) কম্পাইল হবে**, কারণ `IEnumerable<out T>` কোভ্যারিয়েন্ট (শুধু পড়া যায়, নতুন কিছু অ্যাড করা যায় না)। **(2) কম্পাইল এরর (`CS0029`) দেবে**, কারণ `List<T>` ইনভ্যারিয়েন্ট — `b.Add(new Cat())` করতে দিলে `List<Dog>`-এর ভেতর বিড়াল ঢুকে পড়ত!",
        en: "**(1) Compiles** because `IEnumerable<out T>` is covariant (read-only output). **(2) Fails with `CS0029`** because `List<T>` is invariant—otherwise `b.Add(new Cat())` would corrupt a `List<Dog>`!",
      },
    },
    visualizerId: "csharp-oop-heap",
    visualizerIntro: {
      bn: "Heap ভিজ্যুয়ালাইজারে রেফারেন্স টাইপ ইনস্ট্যান্সিং দেখো এবং মনে রাখো: `List<int>` সরাসরি কন্টিগুয়াস ভ্যালু-টাইপ মেমোরি রাখে (নো বক্সিং), যেখানে পুরনো `ArrayList` প্রতিটি `int`-কে আলাদা Heap অবজেক্টে বক্স করত।",
      en: "Inspect heap reference allocation below and contrast it with generics: `List<int>` keeps raw value elements inline with zero boxing, unlike legacy `object`-based collections.",
    },
    codeExample: {
      title: {
        bn: "Generic Repository, Constraints ও Covariance/Contravariance একসাথে (.NET 8)",
        en: "Generic Repository, Constraints & Variance in Action (.NET 8)",
      },
      description: {
        bn: "জেনেরিক ইন্টারফেস `IRepository<T>`, কনস্ট্রেইন্ট (`where T : class, IEntity`), কোভ্যারিয়েন্ট `IReadOnlyProducer<out T>`, এবং কনট্রাভ্যারিয়েন্ট `IComparer<in T>`-এর সম্পূর্ণ রানএবল উদাহরণ।",
        en: "A runnable program demonstrating `IRepository<T>`, multi-constraints, covariant `IEnumerable<out T>`, and contravariant `IComparer<in T>`.",
      },
      c: {
        code: `// This lesson focuses on C# Generics and Variance.
// C has no runtime-reified generics (only macros or void*).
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
        code: `// This lesson focuses on C# Generics and Variance.
// Rust uses monomorphized generics and trait bounds instead of CLR reification.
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
        code: `var repo = new InMemoryRepository<Dog>();
repo.Add(new Dog(1, "Bruno", 24));
repo.Add(new Dog(2, "Milo", 14));

// Covariance (out T): IEnumerable<Dog> -> IEnumerable<Animal>
IEnumerable<Animal> animals = repo.GetAll();
foreach (var a in animals)
    Console.WriteLine($"[Covariant] #{a.Id} {a.Name} ({a.WeightKg} kg)");

// Contravariance (in T): IComparer<Animal> -> IComparer<Dog>
IComparer<Animal> byWeight = new AnimalWeightComparer();
IComparer<Dog> dogComparer = byWeight;

var sortedDogs = repo.GetAll().ToList();
sortedDogs.Sort(dogComparer);
Console.WriteLine($"Lightest dog: {sortedDogs[0].Name}");

// Generic method with IComparable<T> constraint + type inference
Console.WriteLine($"Max weight: {MaxOf(24, 14)} | Max name: {MaxOf("Bruno", "Milo")}");

// Output:
// [Covariant] #1 Bruno (24 kg)
// [Covariant] #2 Milo (14 kg)
// Lightest dog: Milo
// Max weight: 24 | Max name: Milo

static T MaxOf<T>(T left, T right) where T : IComparable<T>
    => left.CompareTo(right) >= 0 ? left : right;

public interface IEntity
{
    int Id { get; }
}

public interface IRepository<T> where T : class, IEntity
{
    void Add(T entity);
    T? FindById(int id);
    IEnumerable<T> GetAll();
}

public sealed class InMemoryRepository<T> : IRepository<T> where T : class, IEntity
{
    private readonly Dictionary<int, T> _store = new();
    public void Add(T entity) => _store[entity.Id] = entity;
    public T? FindById(int id) => _store.TryGetValue(id, out var item) ? item : null;
    public IEnumerable<T> GetAll() => _store.Values;
}

public class Animal(int id, string name, int weightKg) : IEntity
{
    public int Id { get; } = id;
    public string Name { get; } = name;
    public int WeightKg { get; } = weightKg;
}

public sealed class Dog(int id, string name, int weightKg) : Animal(id, name, weightKg);

public sealed class AnimalWeightComparer : IComparer<Animal>
{
    public int Compare(Animal? x, Animal? y)
        => (x?.WeightKg ?? 0).CompareTo(y?.WeightKg ?? 0);
}`,
        note: {
          bn: "লক্ষ করো: `MaxOf(24, 14)` কল করার সময় `<int>` লিখতে হয়নি — কম্পাইলার নিজেই type inference করেছে। আর `IEnumerable<out T>` ও `IComparer<in T>` কোনো কাস্টিং ছাড়াই কম্পাইল-টাইম সেফটি দিয়েছে!",
          en: "Notice that `MaxOf(24, 14)` infers `T = int` with zero boxing, while `IEnumerable<out T>` and `IComparer<in T>` enable zero-cast polymorphic reuse.",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "CLR Generics রানটাইমে Reified — জিরো বক্সিং", en: "CLR Generics Are Reified — Zero Value-Type Boxing" },
        detail: {
          bn: "`List<int>` সরাসরি raw `int` স্টোর করে, তাই `ArrayList`-এর মতো প্রতি সংখ্যায় Heap allocation ও unboxing খরচ নেই।",
          en: "`List<int>` stores unboxed `int`s directly in memory, eliminating heap allocations and runtime cast failures.",
        },
      },
      {
        title: { bn: "Constraints (`where T : ...`) কম্পাইল-টাইম চুক্তি", en: "Constraints (`where T : ...`) Unlock Capabilities Safely" },
        detail: {
          bn: "`class`, `struct`, `new()`, `IComparable<T>` বা নির্দিষ্ট বেস ক্লাস দিয়ে বলে দাও `T`-এর কী যোগ্যতা থাকতে হবে।",
          en: "Declare `class`, `struct`, `new()`, or interface bounds so generic code can call real members with compile-time checking.",
        },
      },
      {
        title: { bn: "`out T` = Covariant (প্রডিউসার), `in T` = Contravariant (কনজিউমার)", en: "`out T` = Covariant (Producer), `in T` = Contravariant (Consumer)" },
        detail: {
          bn: "শুধু `interface` ও `delegate`-এ variance দেওয়া যায়; ভ্যালু টাইপে (`IEnumerable<int>` -> `IEnumerable<object>`) variance কাজ করে না।",
          en: "Variance applies only to interfaces and delegates—and only for reference-type arguments (never `IEnumerable<int>` to `IEnumerable<object>`).",
        },
      },
      {
        title: { bn: "মিউটেবল কালেকশন সবসময় Invariant", en: "Mutable Collections Must Stay Invariant" },
        detail: {
          bn: "`List<T>` ও `IList<T>` একই সাথে `T` নেয় এবং দেয়, তাই `List<Dog>` কখনো `List<Animal>` হতে পারে না।",
          en: "Because `List<T>` both accepts and returns `T`, treating `List<Dog>` as `List<Animal>` would break type soundness.",
        },
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "cs-gen-q1",
        question: {
          bn: "`List<int>` কেন পুরনো `ArrayList`-এর চেয়ে অনেক দ্রুত ও নিরাপদ?",
          en: "Why is `List<int>` both faster and safer than the non-generic `ArrayList`?",
        },
        options: [
          { bn: "`List<int>`-এ প্রতিটি `int` আলাদা `object`-এ বক্স হয় কিন্তু দ্রুত গার্বেজ কালেক্ট হয়", en: "`List<int>` still boxes each `int` but triggers faster garbage collection" },
          { bn: "CLR রানটাইমে বিশেষায়িত `int[]` তৈরি করে — কোনো boxing/unboxing নেই এবং ভুল টাইপ যোগ করলে কম্পাইল এরর হয়", en: "The CLR creates a specialized `int[]` with zero boxing/unboxing and enforces type safety at compile time" },
          { bn: "`List<int>` শুধু স্ট্যাকে থাকে, হিপে নয়", en: "`List<int>` lives entirely on the stack instead of the heap" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "CLR ভ্যালু টাইপের জন্য আলাদা reified ক্লাস ও মেশিন কোড তৈরি করে, ফলে `int` সরাসরি মেমোরিতে থাকে (কোনো boxing নেই) এবং `list.Add(\"abc\")` কম্পাইলেই আটকে যায়।",
          en: "CLR reification specializes value-type generics so elements stay unboxed in an `int[]`, and invalid types fail at compile time.",
        },
      },
      {
        id: "cs-gen-q2",
        question: {
          bn: "একটি জেনেরিক মেথডের ভেতরে `return new T();` লিখতে হলে কোন constraint অবশ্যই দিতে হবে?",
          en: "Which constraint is required to write `return new T();` inside a generic class or method?",
        },
        options: [
          { bn: "`where T : class`", en: "`where T : class`" },
          { bn: "`where T : new()`", en: "`where T : new()`" },
          { bn: "`where T : IComparable<T>`", en: "`where T : IComparable<T>`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`where T : new()` নিশ্চিত করে যে `T`-এর একটি পাবলিক প্যারামিটারবিহীন কনস্ট্রাক্টর আছে (অথবা এটি একটি `struct`)। একাধিক কনস্ট্রেইন্ট থাকলে `new()` সবার শেষে লিখতে হয়।",
          en: "`where T : new()` requires a public parameterless constructor (and must appear last in a constraint list).",
        },
      },
      {
        id: "cs-gen-q3",
        question: {
          bn: "`interface IComparer<in T>`-এ `in` কীওয়ার্ডের কারণে নিচের কোন অ্যাসাইনমেন্টটি বৈধ?",
          en: "Because `IComparer<in T>` marks `T` as contravariant (`in`), which assignment is valid?",
        },
        options: [
          { bn: "`IComparer<Dog> c = new AnimalComparer();` (কম স্পেসিফিক থেকে বেশি স্পেসিফিক)", en: "`IComparer<Dog> c = new AnimalComparer();` (broader `Animal` comparer used as `Dog` comparer)" },
          { bn: "`IComparer<Animal> c = new DogComparer();` (বেশি স্পেসিফিক থেকে কম স্পেসিফিক)", en: "`IComparer<Animal> c = new DogComparer();` (narrow `Dog` comparer used as `Animal` comparer)" },
          { bn: "`IComparer<object> c = new IntComparer();`", en: "`IComparer<object> c = new IntComparer();`" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "যে কম্পারেটর যেকোনো `Animal` তুলনা করতে পারে, সে নিঃসন্দেহে দুটি `Dog`-ও তুলনা করতে পারবে — এটাই Contravariance (`in T`)।",
          en: "A comparer capable of comparing any two `Animal`s can safely compare any two `Dog`s—that is contravariance.",
        },
      },
      {
        id: "cs-gen-q4",
        question: {
          bn: "কেন `IEnumerable<object> items = new List<int> { 1, 2, 3 };` কম্পাইল হয় না, যদিও `IEnumerable<out T>` কোভ্যারিয়েন্ট?",
          en: "Why does `IEnumerable<object> items = new List<int> { 1, 2, 3 };` fail to compile even though `IEnumerable<out T>` is covariant?",
        },
        options: [
          { bn: "`List<T>` কখনো `IEnumerable<T>` ইমপ্লিমেন্ট করে না", en: "`List<T>` does not implement `IEnumerable<T>`" },
          { bn: "ভ্যালু টাইপের (`int`) মেমোরি লেআউট রেফারেন্সের (`object`) সাথে মেলে না — C# variance শুধু রেফারেন্স টাইপ কনভার্সনের জন্য কাজ করে", en: "Variance only works with reference-type conversions because value types like `int` have a different binary representation than `object` references" },
          { bn: "`IEnumerable<T>` আসলে কনট্রাভ্যারিয়েন্ট", en: "`IEnumerable<T>` is actually contravariant" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`int` থেকে `object`-এ রূপান্তর মানে boxing (মেমোরি বদলে যাওয়া), শুধু রেফারেন্স রি-ইন্টারপ্রিটেশন নয়। তাই ভ্যালু টাইপে `Cast<object>()` বা `Select(x => (object)x)` লাগবে।",
          en: "Converting `int` to `object` requires boxing, not a representation-preserving reference conversion, so CLR variance disallows value types.",
        },
      },
      {
        id: "cs-gen-q5",
        question: {
          bn: "একটি `static` ফিল্ড `Box<T>.Count` যদি `Box<int>` ও `Box<string>` উভয় জায়গায় ব্যবহার হয়, তবে মেমোরিতে কয়টি `Count` ফিল্ড থাকবে?",
          en: "If generic class `Box<T>` declares `public static int Count;`, how many separate `Count` fields exist when you use both `Box<int>` and `Box<string>`?",
        },
        options: [
          { bn: "১টি — সব `Box<T>` একই ফিল্ড শেয়ার করে", en: "1 — all `Box<T>` types share a single field" },
          { bn: "২টি — প্রতিটি closed generic type (`Box<int>`, `Box<string>`) নিজস্ব `static` ফিল্ড পায়", en: "2 — every closed constructed type (`Box<int>`, `Box<string>`) gets its own `static` field" },
          { bn: "০টি — জেনেরিক ক্লাসে `static` ফিল্ড রাখা যায় না", en: "0 — generic classes cannot have `static` fields" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "CLR-এ `Box<int>` এবং `Box<string>` সম্পূর্ণ আলাদা দুটি ক্লোজড টাইপ, তাই প্রত্যেকটির নিজস্ব `static` ডেটা থাকে! এটি পার-টাইপ ক্যাশিংয়ের জন্য খুবই কার্যকর কৌশল।",
          en: "Each closed generic type has its own static state in the CLR—a powerful trick for lock-free per-type caching.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Generics in C#",
        author: "Microsoft Learn",
        section: { bn: "Generic classes, methods, interfaces & runtime behavior", en: "Generic classes, methods, interfaces & runtime behavior" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/types/generics",
      },
      {
        title: "Constraints on type parameters (C# Programming Guide)",
        author: "Microsoft Learn",
        section: { bn: "Complete table of `where T : ...` constraints", en: "Complete table of `where T : ...` constraints" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/generics/constraints-on-type-parameters",
      },
      {
        title: "Covariance and Contravariance in C#",
        author: "Microsoft Learn",
        section: { bn: "`out T`, `in T`, and variance rules in interfaces & delegates", en: "`out T`, `in T`, and variance rules in interfaces & delegates" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/concepts/covariance-contravariance/",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "Generics ও Variance বোঝার ৫টি চাবিকাঠি",
          en: "5 Key Terms Behind Generics & Variance",
        },
        intro: {
          bn: "এই ৫টি শব্দ পরিষ্কার হলে .NET লাইব্রেরির যেকোনো `Func<in T, out TResult>` বা `where T : notnull` সিগনেচার দেখলেই এক সেকেন্ডে পড়ে ফেলতে পারবে।",
          en: "Master these five terms and any .NET signature like `Func<in T, out TResult>` or `where T : notnull` will read like plain English.",
        },
        terms: [
          {
            term: "Open vs Closed Generic Type",
            meaning: {
              bn: "`Box<T>` হলো Open type (প্লেসহোল্ডার বাকি আছে); `Box<int>` হলো Closed constructed type (আসল ব্যবহারযোগ্য টাইপ)।",
              en: "`Box<T>` is an open generic type with unbound parameters; `Box<int>` is a closed constructed type ready for instantiation.",
            },
          },
          {
            term: "Reification",
            meaning: {
              bn: "কম্পাইল হয়ে যাওয়ার পরও CLR রানটাইমে `T`-এর আসল পরিচয় মনে রাখে (টাইপ মুছে ফেলে না), তাই `typeof(T)` ও আনবক্সড `List<int>` সম্ভব হয়।",
              en: "The CLR preserves type arguments at runtime rather than erasing them, enabling `typeof(T)` and unboxed value-type collections.",
            },
          },
          {
            term: "Constraint (`where T : ...`)",
            meaning: {
              bn: "টাইপ প্যারামিটারের ওপর শর্ত — যেমন `class`, `struct`, `new()`, `notnull`, অথবা `IComparable<T>`।",
              en: "A compile-time requirement on `T` (`class`, `struct`, `new()`, `notnull`, or an interface/base class).",
            },
          },
          {
            term: "Covariance (`out T`)",
            meaning: {
              bn: "শুধু আউটপুট পজিশনে থাকা `T` — ছোট/সাবটাইপ (`Dog`) থেকে বড়/বেসটাইপ (`Animal`) হিসেবে ব্যবহারের অনুমতি।",
              en: "Output-only `T`, allowing a more derived type (`IEnumerable<Dog>`) to be used where a base type (`IEnumerable<Animal>`) is expected.",
            },
          },
          {
            term: "Contravariance (`in T`)",
            meaning: {
              bn: "শুধু ইনপুট পজিশনে থাকা `T` — বড়/বেসটাইপ (`Animal`) হ্যান্ডলারকে ছোট/সাবটাইপ (`Dog`) হিসেবে ব্যবহারের অনুমতি।",
              en: "Input-only `T`, allowing a base-type consumer (`IComparer<Animal>`) to be used where a derived-type consumer (`IComparer<Dog>`) is expected.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "ভুল পদ্ধতি: জেনেরিক্স ছাড়া `object` দিয়ে বক্স বানানো (Boxing + Runtime Crash)",
          en: "Anti-Pattern: Reusing Code via `object` (Hidden Boxing & Runtime Cast Crashes)",
        },
        intro: {
          bn: "C# 1.0 যুগে জেনেরিক্স ছিল না, তাই ডেভেলপাররা `object` দিয়ে কন্টেইনার লিখত। দেখো কীভাবে এটি নীরবে পারফরম্যান্স নষ্ট করে এবং রানটাইমে অ্যাপ ক্র্যাশ করায়!",
          en: "Before C# 2.0 generics, containers stored `object`. Every `int` was boxed onto the heap, and a wrong type compiled cleanly—only to crash in production.",
        },
        lang: "csharp",
        code: `public class ObjectBox
{
    public object Value { get; set; }
    public ObjectBox(object value) => Value = value;
}

var scoreBox = new ObjectBox(42); // Boxing: int 42 allocated on Heap!
scoreBox.Value = "forty-two";     // Compiles without warning!

try
{
    int score = (int)scoreBox.Value; // Runtime crash!
    Console.WriteLine(score);
}
catch (InvalidCastException ex)
{
    Console.WriteLine($"CRASH: {ex.GetType().Name}");
}`,
        output: `CRASH: InvalidCastException`,
        whyItFailed: [
          {
            bn: "`new ObjectBox(42)` একটি ভ্যালু টাইপ (`int`) কে হিপে নতুন অবজেক্ট বানিয়ে **box** করেছে — লুপে লাখ লাখ বার হলে GC চাপ বাড়িয়ে দেয়।",
            en: "Passing `42` to an `object` parameter **boxes** the `int` on the heap, creating unnecessary GC pressure.",
          },
          {
            bn: "`scoreBox.Value = \"forty-two\"` কম্পাইলার ধরতেই পারেনি, ফলে বাগটি রানটাইমে `InvalidCastException` হয়ে ফেটে পড়েছে।",
            en: "The compiler cannot catch a `string` assigned to a numeric box, deferring the bug to a runtime `InvalidCastException`.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: Generic Class (`Box<T>`) ও Generic Method (`Swap<T>`) তৈরি করো",
            en: "Step 1: Build a Generic Class (`Box<T>`) & Generic Method (`Swap<T>`)",
          },
          explain: {
            bn: "`object`-এর বদলে `<T>` বসাও। এখন `Box<int>` সরাসরি `int` ধরে (জিরো বক্সিং) এবং `Swap` কল করার সময় কম্পাইলার নিজেই `T` অনুমান (infer) করে নেয়।",
            en: "Replace `object` with `<T>`. `Box<int>` holds an unboxed `int`, and `Swap` infers `T` automatically from its arguments.",
          },
          lang: "csharp",
          code: `public sealed class Box<T>(T value)
{
    public T Value { get; set; } = value;
    public override string ToString() => $"Box<{typeof(T).Name}>({Value})";
}

static void Swap<T>(ref T a, ref T b)
{
    (a, b) = (b, a);
}

var scoreBox = new Box<int>(42);
var labelBox = new Box<string>("Gold");

int x = 10, y = 99;
Swap(ref x, ref y); // Type argument <int> inferred automatically!

Console.WriteLine($"{scoreBox} | {labelBox}");
Console.WriteLine($"After Swap: x={x}, y={y}");`,
          output: `Box<Int32>(42) | Box<String>(Gold)
After Swap: x=99, y=10`,
          breakdown: [
            {
              bn: "`typeof(T).Name` রানটাইমে `Int32` ও `String` রিটার্ন করেছে — প্রমাণ যে CLR-এ Generics reified।",
              en: "`typeof(T).Name` resolves accurately at runtime to `Int32` and `String` thanks to CLR reification.",
            },
            {
              bn: "`scoreBox.Value = \"text\"` লিখলে এখন কম্পাইলেই লাল এরর আসবে — কোনো রানটাইম ক্র্যাশ নয়।",
              en: "Assigning a string to `scoreBox.Value` is now rejected at compile time.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: Generic Constraints (`where T : class, struct, new(), IComparable<T>`)",
            en: "Step 2: Apply Generic Constraints (`where T : ...`)",
          },
          explain: {
            bn: "কনস্ট্রেইন্ট ছাড়া তুমি `a.CompareTo(b)` বা `new T()` লিখতে পারবে না। এখানে দুটি ক্লাসিক কনস্ট্রেইন্ট প্যাটার্ন দেখো: তুলনাযোগ্য মিনিমাম ফাইন্ডার ও ফ্যাক্টরি।",
            en: "Without constraints, you cannot call `CompareTo` or `new T()`. Add `where` clauses to express exact type requirements.",
          },
          lang: "csharp",
          code: `static T Clamp<T>(T value, T min, T max) where T : struct, IComparable<T>
{
    if (value.CompareTo(min) < 0) return min;
    if (value.CompareTo(max) > 0) return max;
    return value;
}

static T CreateAndConfigure<T>(Action<T> setup) where T : class, new()
{
    var instance = new T();
    setup(instance);
    return instance;
}

Console.WriteLine($"Clamped int: {Clamp(150, 0, 100)}");
Console.WriteLine($"Clamped double: {Clamp(-3.5, 0.0, 10.0)}");

var cfg = CreateAndConfigure<ServerConfig>(c => c.Port = 8080);
Console.WriteLine($"Config: {cfg.Host}:{cfg.Port}");

public sealed class ServerConfig
{
    public string Host { get; set; } = "localhost";
    public int Port { get; set; } = 5000;
}`,
          output: `Clamped int: 100
Clamped double: 0
Config: localhost:8080`,
          breakdown: [
            {
              bn: "`where T : struct, IComparable<T>` শুধু non-nullable ভ্যালু টাইপ (`int`, `double`, `decimal`, `DateOnly`) গ্রহণ করে।",
              en: "`where T : struct, IComparable<T>` restricts `Clamp` to comparable value types with zero heap allocations.",
            },
            {
              bn: "`where T : class, new()` নিশ্চিত করে `T` রেফারেন্স টাইপ এবং প্যারামিটারহীন কনস্ট্রাক্টর আছে (`new()` সবসময় শেষে থাকে)।",
              en: "`where T : class, new()` guarantees a reference type with a public parameterless constructor (`new()` must be listed last).",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: Covariance (`out T`) — প্রডিউসার ইন্টারফেসে সাবটাইপ রিইউজ",
            en: "Step 3: Covariance (`out T`) — Safe Upcasting on Producer Interfaces",
          },
          explain: {
            bn: "যখন একটি ইন্টারফেস শুধু `T` রিটার্ন করে (কখনো ইনপুট হিসেবে নেয় না), তখন `<out T>` দিলে `IProducer<Invoice>` স্বয়ংক্রিয়ভাবে `IProducer<Document>` হয়ে যাবে।",
            en: "When an interface only returns `T` (never accepts `T` as an input parameter), mark it `<out T>` so `IProducer<Invoice>` converts safely to `IProducer<Document>`.",
          },
          lang: "csharp",
          code: `public interface IReadOnlyBox<out T>
{
    T Peek(); // T only appears in output position!
}

public sealed class ReadOnlyBox<T>(T item) : IReadOnlyBox<T>
{
    public T Peek() => item;
}

public record Document(string Title);
public record Invoice(string Title, decimal Total) : Document(Title);

static void PrintDocumentTitle(IReadOnlyBox<Document> box)
{
    Console.WriteLine($"Document: {box.Peek().Title}");
}

IReadOnlyBox<Invoice> invoiceBox = new ReadOnlyBox<Invoice>(new Invoice("INV-42", 950m));
PrintDocumentTitle(invoiceBox); // Legal because IReadOnlyBox<out T> is covariant!`,
          output: `Document: INV-42`,
          breakdown: [
            {
              bn: "`PrintDocumentTitle` চেয়েছে `IReadOnlyBox<Document>`, আমরা দিয়েছি `IReadOnlyBox<Invoice>` — এবং কোনো কপি বা কাস্টিং ছাড়াই কাজ করেছে!",
              en: "`PrintDocumentTitle` accepts `IReadOnlyBox<Invoice>` directly as `IReadOnlyBox<Document>` with zero copying.",
            },
            {
              bn: "বিল্ট-ইন কোভ্যারিয়েন্ট টাইপ: `IEnumerable<out T>`, `IReadOnlyList<out T>`, `IReadOnlyCollection<out T>`, `Func<out TResult>`।",
              en: "Built-in covariant types include `IEnumerable<out T>`, `IReadOnlyList<out T>`, and `Func<out TResult>`.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: Contravariance (`in T`) — কনজিউমার ইন্টারফেসে বেস হ্যান্ডলার রিইউজ",
            en: "Step 4: Contravariance (`in T`) — Reusing Broad Handlers for Narrow Types",
          },
          explain: {
            bn: "যখন একটি ইন্টারফেস বা ডেলিগেট শুধু `T` গ্রহণ করে (ইনপুট পজিশন), তখন `<in T>` দিলে একটি সাধারণ `ILogger<Document>` অনায়াসে `ILogger<Invoice>` হিসেবে কাজ করবে!",
            en: "When an interface only consumes `T` in input positions, `<in T>` lets a general `IAuditSink<Document>` act as an `IAuditSink<Invoice>`.",
          },
          lang: "csharp",
          code: `public interface IAuditSink<in T>
{
    void Record(T item); // T only appears in input position!
}

public sealed class DocumentConsoleSink : IAuditSink<Document>
{
    public void Record(Document item) => Console.WriteLine($"[AUDIT] {item.Title}");
}

public record Document(string Title);
public record Invoice(string Title, decimal Total) : Document(Title);

IAuditSink<Document> generalSink = new DocumentConsoleSink();
IAuditSink<Invoice> invoiceSink = generalSink; // Contravariance: Document -> Invoice!

invoiceSink.Record(new Invoice("INV-99", 1200m));`,
          output: `[AUDIT] INV-99`,
          breakdown: [
            {
              bn: "`generalSink` যেকোনো `Document` অডিট করতে পারে; `Invoice` যেহেতু একটি `Document`, তাই `invoiceSink.Record(invoice)` ১০০% টাইপ-সেফ!",
              en: "`generalSink` handles any `Document`, so passing it an `Invoice` through `IAuditSink<Invoice>` is 100% sound.",
            },
            {
              bn: "বিল্ট-ইন কনট্রাভ্যারিয়েন্ট টাইপ: `IComparer<in T>`, `IEqualityComparer<in T>`, `Action<in T>`, `Predicate<in T>`।",
              en: "Built-in contravariant types include `IComparer<in T>`, `IEqualityComparer<in T>`, and `Action<in T>`.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "Variance ও Constraint চিহ্নগুলোর দ্রুত তুলনা",
          en: "Quick Cheat Sheet: Variance & Common Generic Constraints",
        },
        items: [
          {
            symbol: "out T",
            context: { bn: "Interface / Delegate (Covariant)", en: "Interface / Delegate (Covariant)" },
            meaning: {
              bn: "`T` শুধু রিটার্ন/আউটপুট পজিশনে থাকবে; `I<Derived>` -> `I<Base>` বৈধ।",
              en: "`T` appears only in output positions; `I<Derived>` converts to `I<Base>`.",
            },
          },
          {
            symbol: "in T",
            context: { bn: "Interface / Delegate (Contravariant)", en: "Interface / Delegate (Contravariant)" },
            meaning: {
              bn: "`T` শুধু প্যারামিটার/ইনপুট পজিশনে থাকবে; `I<Base>` -> `I<Derived>` বৈধ।",
              en: "`T` appears only in input positions; `I<Base>` converts to `I<Derived>`.",
            },
          },
          {
            symbol: "where T : notnull",
            context: { bn: "C# 8+ NRT Constraint", en: "C# 8+ NRT Constraint" },
            meaning: {
              bn: "`T` অবশ্যই non-nullable ভ্যালু টাইপ অথবা non-nullable রেফারেন্স টাইপ হতে হবে (যেমন `Dictionary<TKey, TValue>`-এর `TKey`)।",
              en: "Requires a non-nullable value or reference type (used on `Dictionary<TKey, TValue>` keys).",
            },
          },
          {
            symbol: "default(T) / default",
            context: { bn: "Generic fallback value", en: "Generic default literal" },
            meaning: {
              bn: "ভ্যালু টাইপে `0`/`false`, রেফারেন্স টাইপে `null` দেয় (কারণ আনকনস্ট্রেইন্ড `T`-কে সরাসরি `null` অ্যাসাইন করা যায় না)।",
              en: "Produces `0`/`false` for value types and `null` for reference types when `T` is unconstrained.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "IEnumerable<Animal> seq = new List<Dog>();",
          type: "Covariant Assignment",
          value: "Valid (out T)",
          explanation: {
            bn: "`List<Dog>` `IEnumerable<Dog>` ইমপ্লিমেন্ট করে, আর `IEnumerable<out T>` কোভ্যারিয়েন্ট হওয়ায় `IEnumerable<Animal>` হিসেবে নেওয়া যায়।",
            en: "Valid because `IEnumerable<out T>` only yields elements and cannot accept new writes.",
          },
        },
        {
          expr: "Action<Dog> act = (Animal a) => Console.WriteLine(a.Name);",
          type: "Contravariant Delegate",
          value: "Valid (in T)",
          explanation: {
            bn: "`Action<in T>` কনট্রাভ্যারিয়েন্ট — `Animal` হ্যান্ডলার নিরাপদে `Dog` ইনপুট নিতে পারে।",
            en: "`Action<in T>` is contravariant, so a callback expecting `Animal` works wherever `Action<Dog>` is required.",
          },
        },
        {
          expr: "where T : class, IEntity, new()",
          type: "Combined Constraint",
          value: "Ref type + IEntity + default ctor",
          explanation: {
            bn: "`class` (প্রাইমারি কনস্ট্রেইন্ট) প্রথমে, ইন্টারফেস মাঝে, এবং `new()` সবার শেষে বসতে হয়।",
            en: "Order matters: primary constraint (`class`/`struct`) first, interfaces next, `new()` last.",
          },
        },
        {
          expr: "typeof(Dictionary<,>)",
          type: "Unbound Generic Type",
          value: "System.Collections.Generic.Dictionary`2[TKey,TValue]",
          explanation: {
            bn: "রিফ্লেকশন বা DI রেজিস্ট্রেশনে ওপেন জেনেরিক টাইপ বোঝাতে কমা (`,`) দিয়ে আর্গুমেন্ট খালি রাখা হয়।",
            en: "Unbound generic `typeof` syntax is widely used when registering open generics in ASP.NET Core DI.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "Generics ও Variance-এর ৩টি আসল ফাঁদ",
        en: "3 Real-World Generics & Variance Traps",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: C# Array Covariance-এর রানটাইম ক্র্যাশ (`ArrayTypeMismatchException`)",
            en: "Trap 1: Legacy Array Covariance Crashing at Runtime (`ArrayTypeMismatchException`)",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `string[] names = ["Amina", "Rafi"];
object[] objects = names; // Compiles due to legacy C# 1.0 array covariance!
objects[0] = 12345;       // Runtime explosion!`,
          errorOutput: `Unhandled exception. System.ArrayTypeMismatchException: Attempted to access an element as a type incompatible with the array.`,
          correctCode: `IReadOnlyList<string> names = ["Amina", "Rafi"];
IReadOnlyList<object> objects = names; // Safe covariance (read-only!)
// objects[0] = 12345; // Compile error CS0200: read-only indexer prevents the bug!
Console.WriteLine(objects[0]);`,
          explanation: {
            bn: "C# 1.0 থেকে অ্যারে (`T[]`) মিউটেবল হওয়া সত্ত্বেও কোভ্যারিয়েন্ট ছিল — এটা একটি পরিচিত ঐতিহাসিক খুঁত। এর বদলে রিড-অনলি `IReadOnlyList<out T>` বা ইনভ্যারিয়েন্ট `List<T>` ব্যবহার করলে কম্পাইলারই এই ক্র্যাশ আটকে দেয়।",
            en: "Mutable arrays (`T[]`) inherited unsafe covariance from C# 1.0, forcing runtime type checks on writes. Prefer `IReadOnlyList<out T>` for safe covariance or `List<T>` for invariant mutation.",
          },
        },
        {
          title: {
            bn: "Trap 2: `out T` ইনপুট পজিশনে ব্যবহার করা (`CS1961`)",
            en: "Trap 2: Using a Covariant `out T` Parameter in an Input Position (`CS1961`)",
          },
          severity: "compile-error",
          lang: "csharp",
          incorrectCode: `public interface IStore<out T>
{
    T Get(int id);
    void Save(T item); // Illegal: 'out T' cannot appear as an input parameter!
}`,
          errorOutput: `error CS1961: Invalid variance: The type parameter 'T' must be contravariantly valid on 'IStore<T>.Save(T)'. 'T' is covariant.`,
          correctCode: `// Split read (covariant) and write (contravariant) contracts cleanly:
public interface IReadStore<out T>
{
    T Get(int id);
}

public interface IWriteStore<in T>
{
    void Save(T item);
}`,
          explanation: {
            bn: "কোনো ইন্টারফেস যদি `T` পড়ে এবং লেখে দুটোই করে, তবে তাকে ইনভ্যারিয়েন্ট (`IStore<T>`) রাখো অথবা `IReadStore<out T>` ও `IWriteStore<in T>`-এ ভাগ করো (Interface Segregation Principle!)।",
            en: "If an interface both reads and writes `T`, keep it invariant (`IStore<T>`) or split it into a covariant reader and contravariant writer.",
          },
        },
        {
          title: {
            bn: "Trap 3: Constraint ছাড়া `==` বা `CompareTo` কল করা (`CS0019` / `CS1061`)",
            en: "Trap 3: Using `==` or `.CompareTo` on Unconstrained `T` (`CS0019`)",
          },
          severity: "compile-error",
          lang: "csharp",
          incorrectCode: `static bool AreEqual<T>(T a, T b)
{
    return a == b; // Compiler does not know if T supports operator == !
}`,
          errorOutput: `error CS0019: Operator '==' cannot be applied to operands of type 'T' and 'T'`,
          correctCode: `static bool AreEqual<T>(T a, T b)
{
    // EqualityComparer<T>.Default avoids boxing for value types AND handles nulls!
    return EqualityComparer<T>.Default.Equals(a, b);
}`,
          explanation: {
            bn: "আনকনস্ট্রেইন্ড `T`-তে `==` অপারেটর নেই (কারণ `struct` বাই-ডিফল্ট `==` সাপোর্ট করে না)। `EqualityComparer<T>.Default.Equals(a, b)` জিরো বক্সিংয়ে ভ্যালু ও রেফারেন্স দুটোর জন্যই নিরাপদ!",
            en: "Unconstrained `T` cannot use `==`. `EqualityComparer<T>.Default.Equals(a, b)` handles `null`, custom `IEquatable<T>`, and avoids boxing.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "CLR-এর ভেতরে Generics কীভাবে কম্পাইল হয় & C# 11 Generic Math",
          en: "Under the Hood: CLR JIT Specialization & C# 11 Generic Math",
        },
        intro: {
          bn: "ইন্টারভিউ ও হাই-পারফরম্যান্স .NET কোডে দুটি বিষয় সবাইকে আলাদা করে দেয়: JIT কোড শেয়ারিং এবং `INumber<T>` দিয়ে Generic Math।",
          en: "Two senior-level insights set strong .NET engineers apart: how the JIT compiles closed generics and how C# 11+ static abstract interfaces enable Generic Math.",
        },
        blocks: [
          {
            title: {
              bn: "১. JIT কীভাবে ভ্যালু টাইপ বনাম রেফারেন্স টাইপ অপ্টিমাইজ করে",
              en: "1. JIT Code Specialization vs. Reference-Type Sharing",
            },
            body: {
              bn: "`List<int>` ও `List<Guid>`-এর সাইজ আলাদা, তাই JIT প্রতি ভ্যালু টাইপের জন্য আলাদা অপ্টিমাইজড মেশিন কোড বানায়। কিন্তু `List<string>`, `List<Order>`, `List<User>` — সব রেফারেন্সই একই পয়েন্টার সাইজ (64-bit), তাই CLR তাদের জন্য **একটাই** মেশিন কোড শেয়ার করে মেমোরি বাঁচায়!",
              en: "Because `int` (4 bytes) and `Guid` (16 bytes) differ in layout, the JIT generates specialized native code for each value-type instantiation. Reference types (`string`, `Order`, `User`) are all pointer-sized, so the JIT shares **one** compiled machine-code body across all of them.",
            },
          },
          {
            title: {
              bn: "২. C# 11+ Generic Math (`System.Numerics.INumber<T>`)",
              en: "2. C# 11+ Generic Math With `INumber<T>`",
            },
            body: {
              bn: "আগে জেনেরিক মেথডে `a + b` লেখা অসম্ভব ছিল! C# 11-এ `static abstract` ইন্টারফেস মেম্বার আসায় এখন `where T : INumber<T>` দিয়ে `int`, `double`, `decimal` সবার জন্য একটাই `SumAll<T>` লেখা যায়।",
              en: "Static abstract interface members in C# 11+ allow operators inside generic code via `INumber<T>`—one algorithm for `int`, `double`, and `decimal` with zero boxing.",
            },
            lang: "csharp",
            code: `using System.Numerics;

static T SumAll<T>(ReadOnlySpan<T> values) where T : INumber<T>
{
    T total = T.Zero;
    foreach (var v in values)
        total += v;
    return total;
}

Console.WriteLine(SumAll<int>([10, 20, 30]));
Console.WriteLine(SumAll<decimal>([1.5m, 2.25m, 0.25m]));`,
          },
        ],
        checklist: [
          {
            bn: "নতুন কোডে কখনো `ArrayList` বা `object`-ভিত্তিক কন্টেইনার নয় — সর্বদা `List<T>` ও জেনেরিক্স ব্যবহার করো।",
            en: "Never use legacy non-generic collections (`ArrayList`, `Hashtable`); default to generic `System.Collections.Generic` types.",
          },
          {
            bn: "রিড-অনলি প্যারামিটার হিসেবে `List<T>` নয়, কোভ্যারিয়েন্ট `IEnumerable<T>` বা `IReadOnlyList<T>` নাও।",
            en: "Accept `IEnumerable<T>` or `IReadOnlyList<T>` in APIs when you only read items, giving callers free covariance.",
          },
          {
            bn: "জেনেরিক ইকুয়ালিটি চেকের জন্য `EqualityComparer<T>.Default` ব্যবহার করো।",
            en: "Use `EqualityComparer<T>.Default` instead of `object.Equals` to avoid boxing value types.",
          },
          {
            bn: "ভুলে যেও না: প্রতিটি ক্লোজড জেনেরিক টাইপের (`Cache<A>` বনাম `Cache<B>`) নিজস্ব `static` ফিল্ড থাকে।",
            en: "Remember that static fields in generic types are allocated once per closed type argument set.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: Generic `Result<T>` ও `MinMax<T>` তৈরি করো",
          en: "Mini Challenge: Build a Generic `MinMax<T>` Helper With Constraints",
        },
        prompt: {
          bn: "একটি জেনেরিক মেথড `FindMinMax<T>(IEnumerable<T> items)` লেখো যেখানে `where T : IComparable<T>` থাকবে। এটি সিকোয়েন্সটি মাত্র **একবার** ঘুরে `(T Min, T Max)` টাপল রিটার্ন করবে, এবং সিকোয়েন্স খালি হলে `InvalidOperationException` ছুড়বে। `int[]` ও `string[]` দুটোর ওপর চালিয়ে দেখাও।",
          en: "Write a generic method `FindMinMax<T>(IEnumerable<T> items) where T : IComparable<T>` that returns `(T Min, T Max)` in a single pass and throws `InvalidOperationException` on an empty sequence. Test it on both `int[]` and `string[]`.",
        },
        hint: {
          bn: "`using var e = items.GetEnumerator();` দিয়ে প্রথম এলিমেন্ট দিয়ে `min` ও `max` ইনিশিয়ালাইজ করো, তারপর `while (e.MoveNext())`-এ `CompareTo` দিয়ে আপডেট করো।",
          en: "Initialize both `min` and `max` from the first element via `GetEnumerator()`, then update them in a single `while (e.MoveNext())` loop.",
        },
        lang: "csharp",
        sampleSolution: `var numBounds = FindMinMax([42, 7, 99, 13, 28]);
var wordBounds = FindMinMax(["mango", "apple", "pear", "banana"]);

Console.WriteLine($"Numbers -> Min: {numBounds.Min}, Max: {numBounds.Max}");
Console.WriteLine($"Words   -> Min: {wordBounds.Min}, Max: {wordBounds.Max}");

static (T Min, T Max) FindMinMax<T>(IEnumerable<T> items) where T : IComparable<T>
{
    ArgumentNullException.ThrowIfNull(items);
    using var e = items.GetEnumerator();
    if (!e.MoveNext())
        throw new InvalidOperationException("Sequence contains no elements.");

    T min = e.Current;
    T max = e.Current;

    while (e.MoveNext())
    {
        if (e.Current.CompareTo(min) < 0) min = e.Current;
        if (e.Current.CompareTo(max) > 0) max = e.Current;
    }

    return (min, max);
}`,
      },
      nextBridge: {
        text: {
          bn: "তুমি এখন টাইপ-সেফ Generics ও Variance আয়ত্ত করে ফেলেছো। **কিন্তু টাইপ সিস্টেমের সবচেয়ে কুখ্যাত শত্রু `null` এবং `NullReferenceException`-কে কম্পাইল টাইমেই কীভাবে হারাবে?** চলো শিখি Nullable Value Types (`int?`) ও Nullable Reference Types (`string?`)!",
          en: "You now have type-safe Generics and Variance in your toolkit. **Next: how does modern C# defeat the billion-dollar mistake (`NullReferenceException`) at compile time?** Let's master Nullable Value Types and Nullable Reference Types.",
        },
        nextSlug: "csharp-nullable-types",
        nextTitle: { bn: "Nullable Types ও Null Safety", en: "Nullable Types & Null Safety" },
      },
    },
  },

  // =========================================================================
  // LESSON 12: Nullable Value Types & Nullable Reference Types
  // =========================================================================
  {
    slug: "csharp-nullable-types",
    stageId: 1,
    order: 12,
    csharpCurriculumTier: 2,
    codeMode: "csharp-only",
    title: {
      bn: "`Nullable<T>` (`int?`) বনাম Nullable Reference Types (`string?`) — Null Safety-র পূর্ণ গাইড",
      en: "`Nullable<T>` (`int?`) vs. Nullable Reference Types (`string?`) — Complete Null Safety",
    },
    shortTitle: {
      bn: "Nullable Types",
      en: "Nullable Types",
    },
    summary: {
      bn: "ভ্যালু টাইপের `Nullable<T>` (`int?`) ও রেফারেন্স টাইপের NRT (`string?`, `<Nullable>enable</Nullable>`)-এর আসল পার্থক্য, `??`, `??=`, `?.`, প্যাটার্ন চেক (`is not null`), কেন `!` এড়িয়ে চলবে, এবং `ArgumentNullException.ThrowIfNull` শেখো।",
      en: "Understand the deep difference between `Nullable<T>` (`int?`) and Nullable Reference Types (`string?`), master `??`, `??=`, `?.`, pattern null checks (`is not null`), why `!` should stay rare, and boundary guards with `ArgumentNullException.ThrowIfNull`.",
    },
    readMinutes: 15,
    difficulty: "Intermediate",
    prerequisites: ["csharp-generics-variance"],
    whyItMatters: {
      bn: "প্রোডাকশন .NET সার্ভিসে সবচেয়ে বেশি ক্র্যাশ হয় `NullReferenceException` দিয়ে। C# 8+ এর `<Nullable>enable</Nullable>` চালু থাকলে কম্পাইলার প্রতিটি রেফারেন্সের null-state ট্র্যাক করে এবং সম্ভাব্য ক্র্যাশ কোড চালানোর আগেই দেখিয়ে দেয়।",
      en: "`NullReferenceException` is historically the #1 runtime crash in .NET services. With `<Nullable>enable</Nullable>` enabled by default in modern .NET, the compiler performs static flow analysis to catch missing null checks before your code ever ships.",
    },
    mentalModel: {
      heading: {
        bn: "`int?` হলো আসল রানটাইম `struct`; কিন্তু `string?` শুধু কম্পাইলারের ওয়ার্নিং কন্ট্র্যাক্ট!",
        en: "`int?` Is a Real Runtime `struct`; `string?` Is a Compile-Time Flow Contract",
      },
      paragraphs: [
        {
          bn: "দুটোর শেষে `?` থাকায় অনেকেই ভাবে `int?` আর `string?` একই জিনিস — কিন্তু CLR-এর চোখে এরা সম্পূর্ণ ভিন্ন! **`int?`** হলো **`System.Nullable<int>`** নামের একটি আসল জেনেরিক `struct`, যার ভেতরে একটি `bool HasValue` এবং একটি `int Value` ফিল্ড থাকে। তাই `int?` বক্স করলে যদি `HasValue == false` হয়, CLR সরাসরি `null` রেফারেন্স দেয়; আর ভ্যালু থাকলে শুধু ভেতরের `int`-কে বক্স করে!",
          en: "Both end with `?`, yet to the CLR they are completely different mechanisms! **`int?`** is shorthand for the real generic struct **`System.Nullable<int>`**, storing a `bool HasValue` flag plus the underlying `int Value` right on the stack (and CLR boxing specially turns an empty `int?` into a true `null` reference).",
        },
        {
          bn: "অন্যদিকে **`string?`** (Nullable Reference Type বা NRT) কোনো নতুন রানটাইম টাইপ তৈরি করে না — রানটাইমে `string` এবং `string?` দুটোই একই `System.String`! `<Nullable>enable</Nullable>` চালু থাকলে `string` মানে 'এখানে `null` থাকার কথা নয়', আর `string?` মানে 'এখানে `null` আসতে পারে — ব্যবহারের আগে চেক করো'। কম্পাইলারের flow analysis প্রতিটি `if (s is not null)` পড়ে নিশ্চিত হয় তুমি নিরাপদে ডিরেফারেন্স করছো কি না।",
          en: "By contrast, **`string?`** (a Nullable Reference Type) creates **no new runtime type**—both `string` and `string?` compile to `System.String` with compiler attributes. Under `<Nullable>enable</Nullable>`, `string` expresses intent ('non-null') while `string?` warns you to guard every dereference via static flow analysis.",
        },
        {
          bn: "আধুনিক C#-এ নাল হ্যান্ডলিংয়ের জন্য আছে চারটি পরিষ্কার অস্ত্র: **`?.`** (নাল হলে থামো), **`??`** (নাল হলে ডিফল্ট দাও), **`??=`** (নাল হলে অ্যাসাইন করো), এবং **`is null` / `is not null`** (ওভারলোডেড `==` বাইপাস করে আসল নাল চেক)। আর পাবলিক মেথডের প্রবেশপথে সবসময় **`ArgumentNullException.ThrowIfNull(arg)`** বসিয়ে দাও।",
          en: "Modern C# gives you four clean tools: **`?.`** (short-circuit on null), **`??`** (fallback value), **`??=`** (lazy assign if null), and **`is null` / `is not null`** (true null check immune to overloaded `==`). At public API boundaries, enforce non-null at runtime with **`ArgumentNullException.ThrowIfNull(arg)`**.",
        },
      ],
      analogy: {
        bn: "`int?` হলো একটি ছোট্ট বাক্স যার গায়ে 'ভরা/খালি' সুইচ (`HasValue`) লাগানো আছে। আর `string?` হলো রাস্তার সাইনবোর্ড ('সতর্কতা: সামনে ভাঙা ব্রিজ থাকতে পারে') — সাইনবোর্ড নিজে ব্রিজ মেরামত করে না, কিন্তু তোমাকে গাড়ি থামিয়ে চেক করতে বাধ্য করে; আর `!` (null-forgiving) দেওয়া মানে চোখ বন্ধ করে সাইনবোর্ডটা ঢেকে দেওয়া!",
        en: "`int?` is a real physical box with a 'full/empty' indicator (`HasValue`). `string?` is a compiler warning sign ('bridge may be out ahead')—the sign doesn't change the road, it forces you to check. Slapping `!` on an expression is taping over the warning sign and flooring the gas!",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: `int? a = null; int? b = 10;` হলে নিচের দুটি এক্সপ্রেশন কী রিটার্ন করবে?\n1) `a + b`\n2) `a < b`",
        en: "Predict first: given `int? a = null; int? b = 10;`, what do these two expressions evaluate to?\n1) `a + b`\n2) `a < b`",
      },
      answer: {
        bn: "**(1) `null`** — অ্যারিথমেটিক অপারেটরে যেকোনো অপারেন্ড `null` হলে রেজাল্ট `null` (lifted arithmetic)। **(2) `false`** — রিলেশনাল অপারেটর (`<`, `>`, `<=`, `>=`) সবসময় `bool` রিটার্ন করে এবং যেকোনো পাশ `null` হলে **`false`** দেয় (এমনকি `a >= b`-ও `false`!)।",
        en: "**(1) `null`** — lifted arithmetic propagates `null`. **(2) `false`** — lifted relational comparisons (`<`, `>`, `<=`, `>=`) always return `false` when either operand is `null` (so both `a < b` and `a >= b` are `false`!).",
      },
    },
    visualizerId: "csharp-vars-boxes",
    visualizerIntro: {
      bn: "নিচের ভ্যারিয়েবল বক্সে `int` ভ্যালু কীভাবে থাকে দেখো, আর কল্পনা করো `int?` (`Nullable<int>`) হলো ওই একই বক্সের সাথে বাড়তি একটা `HasValue` ফ্ল্যাগ — যেখানে `string?` হলো হিপে পয়েন্ট করা একটি রেফারেন্স যা `null` হতে পারে।",
      en: "Inspect how value boxes live directly in variables below: `int?` simply pairs that value box with a `HasValue` flag, whereas `string?` is a heap reference annotated for compile-time null analysis.",
    },
    codeExample: {
      title: {
        bn: "`Nullable<T>`, NRT, `?.`, `??`, `??=`, `is not null` ও `ThrowIfNull` (.NET 8)",
        en: "`Nullable<T>`, NRTs, `?.`, `??`, `??=`, `is not null` & `ThrowIfNull` (.NET 8)",
      },
      description: {
        bn: "ভ্যালু টাইপ ও রেফারেন্স টাইপের নাল সেফটি, প্যাটার্ন ম্যাচিং, এবং পাবলিক API বাউন্ডারি গার্ডসহ সম্পূর্ণ রানএবল উদাহরণ।",
        en: "A runnable program combining `Nullable<T>`, NRT flow analysis, null operators, pattern matching, and `ArgumentNullException.ThrowIfNull`.",
      },
      c: {
        code: `// This lesson focuses on C# Nullable<T> and Nullable Reference Types.
// In C, raw pointers can be NULL without compiler flow tracking.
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
        code: `// This lesson focuses on C# Nullable<T> and Nullable Reference Types.
// Rust encodes absence explicitly with Option<T> instead of null references.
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
        code: `#nullable enable

var profile1 = new UserProfile("Nadia", "nadia@example.com", DiscountPercent: 15);
var profile2 = new UserProfile("Karim", null, DiscountPercent: null);

Console.WriteLine(FormatSummary(profile1));
Console.WriteLine(FormatSummary(profile2));

// Null-coalescing assignment (??=) for lazy initialization
List<string>? tags = null;
tags ??= [];
tags.Add("dotnet");
Console.WriteLine($"Tags count: {tags.Count}");

// Pattern check (is not null) + Nullable<T> pattern matching
int? retryLimit = 3;
if (retryLimit is int limit and > 0)
    Console.WriteLine($"Retries configured: {limit}");

// Output:
// Nadia <nadia@example.com> | Discount: 15% | Final: 85.00
// Karim <no-email> | Discount: 0% | Final: 100.00
// Tags count: 1
// Retries configured: 3

static string FormatSummary(UserProfile profile)
{
    // Public boundary runtime guard (even if an NRT-disabled caller passes null!)
    ArgumentNullException.ThrowIfNull(profile);

    // ?. + ?? safely navigate optional string
    string emailDisplay = profile.Email?.Trim().ToLowerInvariant() ?? "no-email";

    // Nullable<int> safely unwrapped via ?? (GetValueOrDefault equivalent)
    int discount = profile.DiscountPercent ?? 0;
    decimal finalPrice = 100m * (1m - discount / 100m);

    return $"{profile.Name} <{emailDisplay}> | Discount: {discount}% | Final: {finalPrice:N2}";
}

public sealed record UserProfile(string Name, string? Email, int? DiscountPercent);`,
        note: {
          bn: "খেয়াল করো: `#nullable enable` (অথবা `.csproj`-এ `<Nullable>enable</Nullable>`) চালু থাকায় কম্পাইলার জানে `Name` কখনো `null` হবে না, কিন্তু `Email` (`string?`) ও `DiscountPercent` (`int?`) হ্যান্ডেল করা বাধ্যতামূলক।",
          en: "Notice how `UserProfile` separates required (`string`) from optional (`string?`, `int?`), while `ArgumentNullException.ThrowIfNull` protects the runtime boundary.",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "`int?` = রানটাইম `Nullable<int>`; `string?` = কম্পাইল-টাইম অ্যানোটেশন", en: "`int?` Is Runtime `Nullable<int>`; `string?` Is Static Analysis" },
        detail: {
          bn: "দুটোর চেহারা এক হলেও `int?` একটি আসল `struct` র‍্যাপার, আর `string?` শুধু কম্পাইলারকে বলে এখানে `null` থাকতে পারে।",
          en: "`int?` wraps a value in `Nullable<int>`, whereas `string?` leaves the runtime type as `System.String` and enables compiler flow warnings.",
        },
      },
      {
        title: { bn: "`is null` ও `is not null` ব্যবহার করো `== null`-এর বদলে", en: "Prefer `is null` and `is not null` Over `== null`" },
        detail: {
          bn: "প্যাটার্ন ম্যাচিং কখনোই কাস্টম ওভারলোডেড `operator ==` কল করে না — এটি সরাসরি রেফারেন্স নাল চেক করে এবং পড়াও সহজ।",
          en: "Pattern null checks bypass custom `operator ==` overloads, avoiding subtle bugs and extra calls.",
        },
      },
      {
        title: { bn: "Null-forgiving অপারেটর (`!`) মানে কোনো রানটাইম প্রোটেকশন নয়", en: "The Null-Forgiving Operator (`!`) Adds Zero Runtime Safety" },
        detail: {
          bn: "`x!.Length` শুধু কম্পাইলারের ওয়ার্নিং চুপ করায়; রানটাইমে `x` যদি `null` হয়, তবুও `NullReferenceException` হবেই।",
          en: "`x!.Length` silences the compiler warning without inserting a null check—only use it when an invariant is provably guaranteed (e.g., EF Core properties or unit tests).",
        },
      },
      {
        title: { bn: "পাবলিক API-এর শুরুতে `ArgumentNullException.ThrowIfNull`", en: "Guard Public Boundaries With `ArgumentNullException.ThrowIfNull`" },
        detail: {
          bn: "বাইরের কোনো কোড (বা JSON ডিসিরিয়ালাইজার) `null` পাঠাতেই পারে — তাই এনট্রি পয়েন্টেই ফাস্ট-ফেইল গার্ড দাও।",
          en: "Reflection, serializers, and legacy callers can bypass NRT warnings; validate public parameters immediately with `ThrowIfNull`.",
        },
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "cs-null-q1",
        question: {
          bn: "`typeof(string) == typeof(string?)` — NRT চালু (`<Nullable>enable</Nullable>`) অবস্থায় এটি রানটাইমে কী রিটার্ন করবে?",
          en: "Under `<Nullable>enable</Nullable>`, how do `string` and `string?` compare at runtime?",
        },
        options: [
          { bn: "`string?` হলো `Nullable<string>` নামের আলাদা একটি `struct`", en: "`string?` is a separate `Nullable<string>` struct type" },
          { bn: "দুটোই রানটাইমে একই `System.String` টাইপ (`Nullable<T>` শুধু ভ্যালু টাইপের জন্য)", en: "Both are the exact same runtime `System.String` type (`Nullable<T>` is constrained to value types)" },
          { bn: "`string?` একটি আলাদা `OptionalString` ক্লাস", en: "`string?` compiles to an `OptionalString` wrapper class" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`Nullable<T>`-এর সংজ্ঞাই হলো `struct Nullable<T> where T : struct`! তাই রেফারেন্স টাইপে `?` শুধু কম্পাইলার মেটাডেটা ও স্ট্যাটিক অ্যানালাইসিস যোগ করে।",
          en: "`Nullable<T>` has `where T : struct`. Nullable reference types emit metadata attributes for compiler flow analysis without changing the runtime type.",
        },
      },
      {
        id: "cs-null-q2",
        question: {
          bn: "একটি ভ্যালু টাইপ `int? count = null;` এর ওপর `int x = count.Value;` চালালে কী ঘটবে?",
          en: "What happens at runtime if you evaluate `int x = count.Value;` when `int? count = null;`?",
        },
        options: [
          { bn: "`x` এর মান `0` হয়ে যাবে", en: "`x` becomes `0`" },
          { bn: "`InvalidOperationException` থ্রো হবে (`Nullable object must have a value`)", en: "Throws `InvalidOperationException` (`Nullable object must have a value`)" },
          { bn: "`NullReferenceException` থ্রো হবে", en: "Throws `NullReferenceException`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`Nullable<T>.Value` কল করলে যদি `HasValue` `false` হয় তবে `InvalidOperationException` থ্রো হয়। এর বদলে `count ?? 0`, `count.GetValueOrDefault()`, বা `if (count is int n)` ব্যবহার করো।",
          en: "Reading `.Value` on an empty `Nullable<T>` throws `InvalidOperationException`. Use `??`, `GetValueOrDefault()`, or `if (count is int n)`.",
        },
      },
      {
        id: "cs-null-q3",
        question: {
          bn: "কেন `if (order is not null)` সাধারণত `if (order != null)`-এর চেয়ে ভালো?",
          en: "Why is `if (order is not null)` preferred over `if (order != null)` in modern C#?",
        },
        options: [
          { bn: "`is not null` কখনোই কাস্টম ওভারলোডেড `operator !=` কল করে না — এটি গ্যারান্টিড রেফারেন্স নাল চেক", en: "`is not null` never invokes a user-defined `operator !=` overload, guaranteeing a true null check" },
          { bn: "`!= null` C# 12-এ বাতিল করে দেওয়া হয়েছে", en: "`!= null` was removed in C# 12" },
          { bn: "`is not null` ভ্যালু টাইপে কাজ করে না", en: "`is not null` cannot be used with `Nullable<T>`" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "কোনো ক্লাস (যেমন Unity-র `UnityEngine.Object` বা ভুলভাবে লেখা কাস্টম ইকুয়ালিটি) `==`/`!=` ওভারলোড করলে `!= null` অপ্রত্যাশিত আচরণ করতে পারে; `is not null` সবসময় নিখুঁত।",
          en: "Custom `operator ==`/`!=` overloads can run arbitrary code or behave unexpectedly; pattern matching `is not null` always checks true nullability.",
        },
      },
      {
        id: "cs-null-q4",
        question: {
          bn: "`string? s = null; int len = s!.Length;` — কোডটি কম্পাইল ও রান করলে কী হবে?",
          en: "What happens when you compile and run `string? s = null; int len = s!.Length;`?",
        },
        options: [
          { bn: "কম্পাইল এরর হবে", en: "Fails to compile" },
          { bn: "`len` এর মান `0` হয়ে যাবে", en: "`len` evaluates safely to `0`" },
          { bn: "ওয়ার্নিং ছাড়াই কম্পাইল হবে, কিন্তু রানটাইমে `NullReferenceException` ক্র্যাশ করবে", en: "Compiles without a null warning, then crashes at runtime with `NullReferenceException`" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "`!` অপারেটর কোনো IL নাল-চেক যোগ করে না — এটি কেবল কম্পাইলারকে বলে 'আমি দায়িত্ব নিচ্ছি, চুপ থাকো'। তাই মিথ্যা প্রতিশ্রুতি দিলে রানটাইমে ক্র্যাশ নিশ্চিত!",
          en: "The `!` operator emits no runtime code; it only suppresses static nullability warnings.",
        },
      },
      {
        id: "cs-null-q5",
        question: {
          bn: "`config.Cache ??= new Dictionary<string, string>();` লাইনটি কী কাজ করে?",
          en: "What does `config.Cache ??= new Dictionary<string, string>();` do?",
        },
        options: [
          { bn: "সবসময় নতুন ডিকশনারি তৈরি করে পুরনোটি মুছে দেয়", en: "Always allocates and overwrites `config.Cache`" },
          { bn: "শুধুমাত্র `config.Cache` যদি `null` হয়, তবেই ডানপাশের `new Dictionary<...>()` এক্সপ্রেশনটি চালায় এবং অ্যাসাইন করে", en: "Evaluates and assigns the right-hand side ONLY if `config.Cache` is currently `null`" },
          { bn: "`config.Cache` নাল হলে এক্সেপশন ছুড়ে দেয়", en: "Throws an exception if `config.Cache` is `null`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`??=` শর্ট-সার্কিট করে: বামপাশে ইতিমধ্যেই ভ্যালু থাকলে ডানপাশের `new` এক্সপ্রেশনটি রানই হয় না — ফলে অপ্রয়োজনীয় অ্যালোকেশন বাঁচে!",
          en: "`??=` short-circuits: if `config.Cache` is already non-null, the right-hand allocation never runs.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Nullable value types (C# reference)",
        author: "Microsoft Learn",
        section: { bn: "`Nullable<T>`, lifted operators & boxing behavior", en: "`Nullable<T>`, lifted operators & boxing behavior" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/nullable-value-types",
      },
      {
        title: "Nullable reference types",
        author: "Microsoft Learn",
        section: { bn: "Static flow analysis, `<Nullable>enable</Nullable>` & attributes", en: "Static flow analysis, `<Nullable>enable</Nullable>` & attributes" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/nullable-references",
      },
      {
        title: "`??` and `??=` operators (C# reference)",
        author: "Microsoft Learn",
        section: { bn: "Null-coalescing expressions and throw expressions", en: "Null-coalescing expressions and throw expressions" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/null-coalescing-operator",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "Null Safety বোঝার ৫টি অপরিহার্য ধারণা",
          en: "5 Core Concepts of C# Null Safety",
        },
        intro: {
          bn: "ভ্যালু টাইপ ও রেফারেন্স টাইপের নাল হ্যান্ডলিং আলাদা চোখে দেখতে পারলেই C#-এর ৯০% নাল বাগ চিরতরে দূর হয়ে যায়।",
          en: "Once you separate `Nullable<T>` from NRT static flow analysis, 90% of null bugs disappear before compilation finishes.",
        },
        terms: [
          {
            term: "Nullable<T> (`int?`)",
            meaning: {
              bn: "ভ্যালু টাইপের জন্য জেনেরিক `struct` র‍্যাপার (`HasValue` + `Value`), যা ডেটাবেসের `NULL` কলাম বা অপশনাল সংখ্যা মডেল করে।",
              en: "A generic `struct` wrapping a value type with a `HasValue` flag to represent missing numbers, booleans, or dates.",
            },
          },
          {
            term: "NRT (`<Nullable>enable</Nullable>`)",
            meaning: {
              bn: "C# 8+ কম্পাইলার ফিচার যা `string` (non-null) ও `string?` (maybe-null) আলাদা করে ট্র্যাক করে এবং সম্ভাব্য `NullReferenceException`-এ ওয়ার্নিং দেয়।",
              en: "A C# 8+ compiler flow-analysis mode distinguishing `string` (expected non-null) from `string?` (may be null).",
            },
          },
          {
            term: "Null-Conditional (`?.` / `?[]`)",
            meaning: {
              bn: "বামপাশ `null` হলে বাকি চেইন না চালিয়ে সরাসরি `null` রিটার্ন করে (নিরাপদ নেভিগেশন)।",
              en: "Short-circuits member or index access when the receiver is `null`, evaluating cleanly to `null`.",
            },
          },
          {
            term: "Null-Coalescing (`??` / `??=`)",
            meaning: {
              bn: "`a ?? b` মানে `a` নাল না হলে `a`, নাহলে ফালব্যাক `b`; `a ??= b` নাল হলে তবেই `a`-তে `b` বসায়।",
              en: "`a ?? b` supplies a fallback when `a` is null; `a ??= b` assigns `b` to `a` only when `a` is null.",
            },
          },
          {
            term: "Null-Forgiving (`!`)",
            meaning: {
              bn: "কম্পাইলারকে ওয়ার্নিং উপেক্ষা করতে বলা অপারেটর (`expr!`) — রানটাইমে কোনো চেক যোগ করে না, তাই খুব বিরল ক্ষেত্রেই ব্যবহার্য।",
              en: "Suppresses compiler nullability warnings (`expr!`) with zero runtime checks—reserve strictly for proven invariants.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "ভুল পদ্ধতি: কোনো নাল চেক ছাড়াই ডিপ নেভিগেশন ও `.Value` পড়া",
          en: "Anti-Pattern: Unchecked Deep Dereferencing & Raw `.Value` Access",
        },
        intro: {
          bn: "ডেটাবেস বা API থেকে আসা অবজেক্টে অপশনাল ফিল্ড `null` থাকতেই পারে। চেক ছাড়া ডট চেইন (`order.Customer.City`) বা `discount.Value` কল করলে সাথে সাথেই অ্যাপ ক্র্যাশ করে!",
          en: "External payloads frequently contain missing fields. Blindly chaining dots or reading `.Value` turns ordinary missing data into a service outage.",
        },
        lang: "csharp",
        code: `public record Customer(string? City);
public record Order(Customer? Customer, int? Discount);

var order = new Order(Customer: null, Discount: null);

try
{
    // Crash #1: Dereferencing null Customer
    Console.WriteLine(order.Customer!.City!.ToUpper());
}
catch (NullReferenceException ex)
{
    Console.WriteLine($"Crash 1: {ex.GetType().Name}");
}

try
{
    // Crash #2: Calling .Value on empty Nullable<int>
    int pct = order.Discount.Value;
    Console.WriteLine(pct);
}
catch (InvalidOperationException ex)
{
    Console.WriteLine($"Crash 2: {ex.GetType().Name}");
}`,
        output: `Crash 1: NullReferenceException
Crash 2: InvalidOperationException`,
        whyItFailed: [
          {
            bn: "`order.Customer!` দিয়ে কম্পাইলারকে চুপ করানোয় `null` চেক বাদ পড়েছে এবং `NullReferenceException` হয়েছে।",
            en: "Silencing the compiler with `!` hid the missing null check on `Customer`, causing a `NullReferenceException`.",
          },
          {
            bn: "`order.Discount` ছিল `null` — তবুও `.Value` পড়ায় `InvalidOperationException` থ্রো হয়েছে।",
            en: "Reading `.Value` on a `Nullable<int>` whose `HasValue` is `false` throws `InvalidOperationException`.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: `Nullable<T>` (`int?`) নিরাপদে আনর‍্যাপ করো (`??`, `GetValueOrDefault`, pattern)",
            en: "Step 1: Unwrap `Nullable<T>` Safely With `??`, `GetValueOrDefault`, and Patterns",
          },
          explain: {
            bn: "কখনোই চেক ছাড়া `.Value` কল কোরো না। `??` দিয়ে ডিফল্ট নাও অথবা `is int n` প্যাটার্ন দিয়ে একই সাথে চেক ও আনর‍্যাপ দুটোই করো!",
            en: "Skip `.Value` almost everywhere: combine `??` for fallbacks or `is int n` to check and unwrap in one expression.",
          },
          lang: "csharp",
          code: `int? parsedAge = null;
int? rating = 5;

int safeAge = parsedAge ?? 18;
int zeroDefault = parsedAge.GetValueOrDefault();

string ratingMsg = rating is int r
    ? $"Rated {r}/5"
    : "Not rated yet";

// Lifted operator demo:
int? doubledNull = parsedAge * 2;
Console.WriteLine($"safeAge={safeAge}, zeroDefault={zeroDefault}, doubledNull={doubledNull?.ToString() ?? "null"}");
Console.WriteLine(ratingMsg);`,
          output: `safeAge=18, zeroDefault=0, doubledNull=null
Rated 5/5`,
          breakdown: [
            {
              bn: "`rating is int r` ভেরিফাই করে `HasValue == true` এবং সাথে সাথেই `int r` লোকাল ভ্যারিয়েবল তৈরি করে।",
              en: "`rating is int r` simultaneously verifies `HasValue` and binds the unwrapped `int` to `r`.",
            },
            {
              bn: "`parsedAge * 2` ক্র্যাশ করে না — lifted arithmetic অপারেটর নীরবে `null` ফিরিয়ে দেয়।",
              en: "Lifted arithmetic propagates `null` instead of crashing.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: `?.`, `?[]`, `??`, এবং `??=` চেইন করে ক্লিন নাল নেভিগেশন",
            en: "Step 2: Chain `?.`, `?[]`, `??`, and `??=` for Concise Navigation",
          },
          explain: {
            bn: "লম্বা নেস্টেড `if (a != null && a.B != null ...)` না লিখে এক লাইনে নিরাপদ নেভিগেশন ও ডিফল্ট ভ্যালু লেখো।",
            en: "Replace pyramids of nested null checks with a single readable `?.` + `??` pipeline.",
          },
          lang: "csharp",
          code: `public record Address(string? City);
public record Customer(string Name, Address? PrimaryAddress, string[]? Tags);

Customer? c1 = new Customer("Farhan", new Address("Dhaka"), ["vip", "early"]);
Customer? c2 = new Customer("Mina", null, null);
Customer? c3 = null;

static string Describe(Customer? c)
{
    string city = c?.PrimaryAddress?.City?.ToUpperInvariant() ?? "UNKNOWN";
    string firstTag = c?.Tags?[0] ?? "none";
    return $"{c?.Name ?? "Guest"} | City: {city} | Tag: {firstTag}";
}

Console.WriteLine(Describe(c1));
Console.WriteLine(Describe(c2));
Console.WriteLine(Describe(c3));`,
          output: `Farhan | City: DHAKA | Tag: vip
Mina | City: UNKNOWN | Tag: none
Guest | City: UNKNOWN | Tag: none`,
          breakdown: [
            {
              bn: "`c?.PrimaryAddress?.City` চেইনের যেকোনো ধাপ `null` হলেই বাকি অংশ আর চলে না — `?? \"UNKNOWN\"` ফালব্যাক দেয়।",
              en: "If any link in `c?.PrimaryAddress?.City` is `null`, evaluation short-circuits directly to `?? \"UNKNOWN\"`.",
            },
            {
              bn: "`c?.Tags?[0]` শুধু `Tags` নাল না হলে ইনডেক্স অ্যাক্সেস করে (মনে রেখো: খালি অ্যারে `[]` হলে কিন্তু `IndexOutOfRangeException` হবে — তাই লেন্থ চেকও গুরুত্বপূর্ণ)।",
              en: "`c?.Tags?[0]` guards against a `null` array (note: an empty non-null array still requires a length check).",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: `is null`, `is not null` এবং প্রপার্টি প্যাটার্ন দিয়ে ফ্লো অ্যানালাইসিস",
            en: "Step 3: Compiler Flow Analysis With `is null`, `is not null`, and Property Patterns",
          },
          explain: {
            bn: "তুমি যখন `if (email is not null)` লেখো, C# কম্পাইলার স্বয়ংক্রিয়ভাবে `if`-এর ভেতরে `email`-কে `string?` থেকে non-null `string` হিসেবে প্রোমোট করে — কোনো `!` দরকার হয় না!",
            en: "After `if (email is not null)`, the compiler narrows `email` from `string?` to non-null `string` inside that branch—zero `!` required.",
          },
          lang: "csharp",
          code: `#nullable enable

static string ExtractDomain(string? email)
{
    if (email is null || !email.Contains('@'))
        return "invalid";

    // Compiler knows 'email' is non-null here!
    int at = email.IndexOf('@');
    return email[(at + 1)..].ToLowerInvariant();
}

static bool IsPremiumDhakaUser(Account? acc)
    => acc is { IsActive: true, City: "Dhaka" };

Console.WriteLine(ExtractDomain("sadia@Example.COM"));
Console.WriteLine(ExtractDomain(null));
Console.WriteLine(IsPremiumDhakaUser(new Account(true, "Dhaka")));
Console.WriteLine(IsPremiumDhakaUser(null));

public sealed record Account(bool IsActive, string? City);`,
          output: `example.com
invalid
True
False`,
          breakdown: [
            {
              bn: "`acc is { IsActive: true, City: \"Dhaka\" }` প্রপার্টি প্যাটার্নটি নিজেই প্রথমে চেক করে `acc is not null` — তাই `null` দিলে নিরাপদে `False` দেয়!",
              en: "Property patterns (`{ ... }`) implicitly check `is not null` first, safely returning `False` for `null`.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: পাবলিক বাউন্ডারিতে `ArgumentNullException.ThrowIfNull` + `?? throw`",
            en: "Step 4: Public API Guards With `ArgumentNullException.ThrowIfNull` & Throw Expressions",
          },
          explain: {
            bn: ".NET 6+ এর `ArgumentNullException.ThrowIfNull(arg)` নিজেই `[CallerArgumentExpression]` দিয়ে প্যারামিটারের নাম ক্যাপচার করে — কোড ছোট হয় এবং পারফরম্যান্সও ভালো থাকে।",
            en: "`ArgumentNullException.ThrowIfNull` captures the parameter name automatically via `[CallerArgumentExpression]` and keeps hot paths clean.",
          },
          lang: "csharp",
          code: `#nullable enable

public sealed class MailSender
{
    private readonly string _smtpHost;

    public MailSender(string smtpHost)
    {
        // Classic concise throw expression in constructor:
        _smtpHost = smtpHost ?? throw new ArgumentNullException(nameof(smtpHost));
    }

    public string PrepareHeader(string recipient, string? subject)
    {
        ArgumentNullException.ThrowIfNull(recipient);
        string safeSubject = string.IsNullOrWhiteSpace(subject) ? "(No Subject)" : subject.Trim();
        return $"[{_smtpHost}] To: {recipient} | Subject: {safeSubject}";
    }
}

var sender = new MailSender("smtp.mail.local");
Console.WriteLine(sender.PrepareHeader("ali@example.com", null));`,
          output: `[smtp.mail.local] To: ali@example.com | Subject: (No Subject)`,
          breakdown: [
            {
              bn: "`ArgumentNullException.ThrowIfNull(recipient)`-এ `nameof(recipient)` হাতে লিখতে হয়নি — কম্পাইলারই বসিয়ে দিয়েছে!",
              en: "`ThrowIfNull` captures `nameof(recipient)` automatically and narrows `recipient` to non-null for the rest of the method.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "নাল অপারেটর কুইক রেফারেন্স (`?`, `?.`, `??`, `??=`, `!`)",
          en: "Null Operator Quick Reference (`?`, `?.`, `??`, `??=`, `!`)",
        },
        items: [
          {
            symbol: "T?",
            context: { bn: "টাইপ ডিক্লারেশন", en: "Type declaration" },
            meaning: {
              bn: "ভ্যালু টাইপে `Nullable<T>` struct; রেফারেন্স টাইপে NRT 'maybe-null' অ্যানোটেশন।",
              en: "`Nullable<T>` struct for value types; static nullability annotation for reference types.",
            },
          },
          {
            symbol: "?.  /  ?[]",
            context: { bn: "Null-conditional access", en: "Null-conditional access" },
            meaning: {
              bn: "রিসিভার `null` হলে থেমে গিয়ে `null` দেয়; ভ্যালু-টাইপ মেম্বারের রিটার্ন টাইপকে `T?` বানিয়ে দেয়।",
              en: "Short-circuits on `null`; lifts value-type member results into `Nullable<T>`.",
            },
          },
          {
            symbol: "??  /  ??=",
            context: { bn: "Null-coalescing", en: "Null-coalescing" },
            meaning: {
              bn: "`a ?? b` ডিফল্ট ভ্যালু দেয়; `a ??= b` শুধু `a` নাল হলে তবেই `b` অ্যাসাইন করে।",
              en: "`a ?? b` returns fallback `b` when `a` is null; `a ??= b` assigns lazily when `a` is null.",
            },
          },
          {
            symbol: "!",
            context: { bn: "Null-forgiving (postfix)", en: "Null-forgiving (postfix)" },
            meaning: {
              bn: "শুধুমাত্র কম্পাইলার ওয়ার্নিং দমন করে; কোনো রানটাইম নাল-চেক করে না! খুব জরুরি না হলে ব্যবহার কোরো না।",
              en: "Silences static null warnings with zero runtime check; keep usage rare and justified.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "user?.Name?.Length ?? 0",
          type: "int",
          value: "Non-null length or 0",
          explanation: {
            bn: "`user?.Name?.Length` এর টাইপ `int?`; শেষে `?? 0` যোগ করায় পুরো এক্সপ্রেশনটির টাইপ হয়ে গেছে নিরাপদ `int`।",
            en: "`user?.Name?.Length` yields `int?`; coalescing with `?? 0` unwraps it cleanly to `int`.",
          },
        },
        {
          expr: "int? a = null; a == null",
          type: "bool",
          value: "true",
          explanation: {
            bn: "`Nullable<T>`-এর `== null` ও `is null` দুটোই `HasValue == false` চেক করে `true` দেয়।",
            en: "Comparing an empty `Nullable<T>` against `null` returns `true`.",
          },
        },
        {
          expr: "int? a = null; a < 10",
          type: "bool",
          value: "false",
          explanation: {
            bn: "রিলেশনাল অপারেটর (`<`, `>`, `<=`, `>=`) যেকোনো পাশ `null` হলেই `false` রিটার্ন করে — `null` কখনো কিছুর চেয়ে ছোট বা বড় নয়!",
            en: "Lifted relational comparisons always return `false` when either operand is `null`.",
          },
        },
        {
          expr: "items is { Count: > 0 }",
          type: "bool",
          value: "Non-null AND non-empty",
          explanation: {
            bn: "একটি মাত্র ক্লিন প্যাটার্নেই চেক হয়ে যায় যে `items` নাল নয় এবং এর ভেতরে অন্তত ১টি এলিমেন্ট আছে।",
            en: "Verifies both `items is not null` and `items.Count > 0` in a single allocation-free pattern.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "Null Handling-এ ডেভেলপারদের ৩টি বড় ভুল",
        en: "3 Common Nullable Traps in Production C#",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: `if (user?.IsAdmin)` লিখে `CS0266` (`bool?` -> `bool`) কম্পাইল এরর",
            en: "Trap 1: Writing `if (user?.IsAdmin)` Directly (`CS0266` — `bool?` Is Not `bool`)",
          },
          severity: "compile-error",
          lang: "csharp",
          incorrectCode: `User? user = GetCurrentUser();
if (user?.IsAdmin) // Type is bool?, NOT bool!
{
    Console.WriteLine("Admin access granted");
}`,
          errorOutput: `error CS0266: Cannot implicitly convert type 'bool?' to 'bool'. An explicit conversion exists (are you missing a cast?)`,
          correctCode: `User? user = GetCurrentUser();
if (user?.IsAdmin == true) // Or: if (user is { IsAdmin: true })
{
    Console.WriteLine("Admin access granted");
}`,
          explanation: {
            bn: "`?.` ব্যবহার করলে `bool` প্রপার্টিও `bool?` হয়ে যায় (`true`, `false`, বা `null`)। তাই `== true`, `?? false`, অথবা `user is { IsAdmin: true }` লিখতে হবে।",
            en: "`?.` lifts a `bool` member to `bool?`. Compare explicitly with `== true`, `?? false`, or use `user is { IsAdmin: true }`.",
          },
        },
        {
          title: {
            bn: "Trap 2: ওয়ার্নিং সরাতে `!` (Null-Forgiving) অপব্যবহার করে রানটাইম ক্র্যাশ ডেকে আনা",
            en: "Trap 2: Abusing `!` to Silence `CS8602` Warnings — Leading to `NullReferenceException`",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `#nullable enable
using System.Text.Json;

// JSON payload omits "Email" -> Email is null at runtime!
var dto = JsonSerializer.Deserialize<UserDto>("{\"Name\":\"Rafi\"}");
Console.WriteLine(dto!.Email!.ToLowerInvariant()); // Silenced compiler, crashes at runtime!

public record UserDto(string Name, string? Email);`,
          errorOutput: `Unhandled exception. System.NullReferenceException: Object reference not set to an instance of an object.`,
          correctCode: `#nullable enable
using System.Text.Json;

var dto = JsonSerializer.Deserialize<UserDto>("{\"Name\":\"Rafi\"}")
    ?? throw new InvalidOperationException("Empty JSON payload.");

string email = dto.Email?.ToLowerInvariant() ?? "(missing email)";
Console.WriteLine($"{dto.Name}: {email}");

public record UserDto(string Name, string? Email);`,
          explanation: {
            bn: "JSON ডিসিরিয়ালাইজার NRT ওয়ার্নিং মানে না! `!` দিয়ে চোখ বন্ধ করার বদলে `?? throw` এবং `?.` + `??` দিয়ে আসল রানটাইম সেফটি নিশ্চিত করো।",
            en: "Deserializers can return `null` even for non-nullable types. Replace blind `!` with explicit `?? throw` and `?.`/`??` handling.",
          },
        },
        {
          title: {
            bn: "Trap 3: `Nullable<T>`-এ চেক ছাড়া `.Value` অ্যাক্সেস (`InvalidOperationException`)",
            en: "Trap 3: Reading `.Value` on a Null `Nullable<T>` (`InvalidOperationException`)",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `int? timeoutMs = null;
int actual = timeoutMs.Value; // Throws if HasValue is false!
Console.WriteLine(actual);`,
          errorOutput: `Unhandled exception. System.InvalidOperationException: Nullable object must have a value.`,
          correctCode: `int? timeoutMs = null;
int actual = timeoutMs ?? 5000;
Console.WriteLine($"Timeout: {actual} ms");`,
          explanation: {
            bn: "`Nullable<T>` থেকে মান বের করতে `.Value` তখনই ব্যবহার করো যখন আগেই `HasValue` চেক করা হয়েছে; তার চেয়েও পরিষ্কার হলো `timeoutMs ?? 5000` বা `if (timeoutMs is int ms)`।",
            en: "Prefer `??`, `GetValueOrDefault()`, or `is int ms` over `.Value` so missing values can never throw `InvalidOperationException`.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "সিনিয়র NRT অ্যাট্রিবিউট ও Warnings-As-Errors প্র্যাকটিস",
          en: "Senior NRT Techniques: Flow Attributes & Warnings-as-Errors",
        },
        intro: {
          bn: "বড় .NET টিমগুলো শুধু `<Nullable>enable</Nullable>` চালু করেই থামে না — কম্পাইলারকে আরও স্মার্ট গাইডেন্স দেয়।",
          en: "Production .NET codebases turn nullable warnings into compile errors and annotate `Try*` methods so callers never need `!`.",
        },
        blocks: [
          {
            title: {
              bn: "১. `[NotNullWhen(true)]` দিয়ে স্মার্ট `TryParse` / `TryGet` মেথড",
              en: "1. Guiding Flow Analysis With `[NotNullWhen(true)]`",
            },
            body: {
              bn: "`out string? value` প্যারামিটারে `[NotNullWhen(true)]` লাগিয়ে দিলে মেথডটি `true` রিটার্ন করলেই কম্পাইলার বুঝে নেয় `value` আর `null` নয়!",
              en: "Applying `[NotNullWhen(true)]` on an `out` parameter tells the compiler that when the method returns `true`, the output is guaranteed non-null.",
            },
            lang: "csharp",
            code: `using System.Diagnostics.CodeAnalysis;

static bool TryGetEnv(string key, [NotNullWhen(true)] out string? value)
{
    value = Environment.GetEnvironmentVariable(key);
    return !string.IsNullOrEmpty(value);
}

if (TryGetEnv("PATH", out var path))
{
    // No warning and no '!' needed — compiler knows 'path' is non-null!
    Console.WriteLine($"PATH length: {path.Length}");
}`,
          },
          {
            title: {
              bn: "২. `.csproj`-এ Null ওয়ার্নিংকে Error বানানো",
              en: "2. Promoting Nullable Warnings to Errors in `.csproj`",
            },
            body: {
              bn: "টিমে কেউ যেন NRT ওয়ার্নিং উপেক্ষা করে কোড মার্জ না করতে পারে, তার জন্য `.csproj`-এ `<WarningsAsErrors>Nullable</WarningsAsErrors>` যোগ করা হয়।",
              en: "Add `<WarningsAsErrors>Nullable</WarningsAsErrors>` in your `.csproj` so nullable regressions fail CI builds immediately.",
            },
            lang: "csharp",
            code: `// Inside YourApp.csproj:
// <PropertyGroup>
//   <TargetFramework>net8.0</TargetFramework>
//   <Nullable>enable</Nullable>
//   <WarningsAsErrors>Nullable</WarningsAsErrors>
// </PropertyGroup>`,
          },
        ],
        checklist: [
          {
            bn: "সব নতুন প্রজেক্টে `<Nullable>enable</Nullable>` চালু রাখো।",
            en: "Keep `<Nullable>enable</Nullable>` enabled across all projects.",
          },
          {
            bn: "`== null` / `!= null`-এর বদলে `is null` ও `is not null` অভ্যাস করো।",
            en: "Use `is null` and `is not null` instead of `== null` / `!= null`.",
          },
          {
            bn: "পাবলিক মেথড ও কনস্ট্রাক্টরের শুরুতে `ArgumentNullException.ThrowIfNull(...)` বসাও।",
            en: "Validate non-null public parameters at entry with `ArgumentNullException.ThrowIfNull`.",
          },
          {
            bn: "`!` (null-forgiving) ব্যবহার করার আগে দুবার ভাবো — ৯৫% ক্ষেত্রে `??`, `?.`, বা `[NotNullWhen]` ভালো সমাধান।",
            en: "Treat every `!` as a code smell; replace it with `??`, `?.`, pattern checks, or `[NotNullWhen]` wherever possible.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: Null-Safe `ShippingEstimator` লেখো",
          en: "Mini Challenge: Write a Null-Safe `ShippingEstimator`",
        },
        prompt: {
          bn: "`#nullable enable` চালু রেখে একটি মেথড `EstimateFee(Shipment? shipment)` লেখো। `shipment` নাল হলে `ArgumentNullException.ThrowIfNull` ছুড়বে। `shipment.WeightKg` (`double?`) নাল হলে ডিফল্ট `1.0` কেজি ধরবে, `shipment.Zone?.Trim().ToUpperInvariant()` যদি `\"EXPRESS\"` হয় তবে বেস ফি `150m`, নাহলে `60m`, এবং প্রতি কেজিতে `20m` যোগ করে মোট `decimal` রিটার্ন করবে।",
          en: "Under `#nullable enable`, write `EstimateFee(Shipment? shipment)` that guards `shipment` with `ArgumentNullException.ThrowIfNull`, defaults null `WeightKg` (`double?`) to `1.0`, charges a base fee of `150m` when `Zone` is `\"EXPRESS\"` (case-insensitive) or `60m` otherwise, plus `20m` per kg.",
        },
        hint: {
          bn: "`shipment.Zone?.Trim().ToUpperInvariant() == \"EXPRESS\"` ব্যবহার করো এবং `weight = shipment.WeightKg ?? 1.0` নাও।",
          en: "Use `shipment.Zone?.Trim().ToUpperInvariant() == \"EXPRESS\"` and `double weight = shipment.WeightKg ?? 1.0;`.",
        },
        lang: "csharp",
        sampleSolution: `#nullable enable

var s1 = new Shipment(" express ", 2.5);
var s2 = new Shipment(null, null);

Console.WriteLine($"Express 2.5kg: {EstimateFee(s1):N2}");
Console.WriteLine($"Default 1.0kg: {EstimateFee(s2):N2}");

static decimal EstimateFee(Shipment? shipment)
{
    ArgumentNullException.ThrowIfNull(shipment);

    double weight = shipment.WeightKg ?? 1.0;
    if (weight <= 0)
        throw new ArgumentOutOfRangeException(nameof(shipment), "Weight must be positive.");

    bool isExpress = string.Equals(
        shipment.Zone?.Trim(),
        "EXPRESS",
        StringComparison.OrdinalIgnoreCase);

    decimal baseFee = isExpress ? 150m : 60m;
    return baseFee + (decimal)weight * 20m;
}

public sealed record Shipment(string? Zone, double? WeightKg);`,
      },
      nextBridge: {
        text: {
          bn: "তুমি এখন `null`-কে কম্পাইল-টাইমেই বশে আনতে জানো। **এবার ডেটার বদলে 'কাজ' (ফাংশন/কলব্যাক) নিজেই ভ্যারিয়েবলে ভরে পাস করতে শিখি!** চলো যাই Delegates, Events & Lambdas অধ্যায়ে — যেখানে LINQ ও Event-Driven আর্কিটেকচারের আসল ইঞ্জিন লুকিয়ে আছে।",
          en: "Null safety is locked down. **Next: how do you pass *behavior* itself as a parameter, broadcast notifications safely, and avoid closure & event memory leaks?** Let's master Delegates, Events & Lambdas.",
        },
        nextSlug: "csharp-delegates-events-lambdas",
        nextTitle: { bn: "Delegates, Events ও Lambdas", en: "Delegates, Events & Lambdas" },
      },
    },
  },

  // =========================================================================
  // LESSON 13: Delegates, Events, Lambdas & Closures
  // =========================================================================
  {
    slug: "csharp-delegates-events-lambdas",
    stageId: 1,
    order: 13,
    csharpCurriculumTier: 2,
    codeMode: "csharp-only",
    title: {
      bn: "Delegates, Events, Lambdas ও Closure — ফাংশনকে ফার্স্ট-ক্লাস ভ্যালু হিসেবে ব্যবহার",
      en: "Delegates, Events, Lambdas & Closures — Behavior as a First-Class Value",
    },
    shortTitle: {
      bn: "Delegates, Events & Lambdas",
      en: "Delegates, Events & Lambdas",
    },
    summary: {
      bn: "কাস্টম delegate, বিল্ট-ইন `Func<>`/`Action<>`/`Predicate<>`, multicast delegates, `event EventHandler<T>` পাবলিশার/সাবস্ক্রাইবার প্যাটার্ন, lambda expression, এবং **closure capture trap** + **event-handler memory leak** এড়ানোর উপায় শেখো।",
      en: "Master custom delegates, built-in `Func<>`/`Action<>`/`Predicate<>`, multicast invocation, `event EventHandler<T>` publisher/subscriber encapsulation, lambdas, and how to defeat both the **loop closure capture trap** and **event-handler memory leaks**.",
    },
    readMinutes: 17,
    difficulty: "Intermediate",
    prerequisites: ["csharp-nullable-types"],
    whyItMatters: {
      bn: "LINQ-এর প্রতিটি `.Where(x => ...)`, ASP.NET Core-এর মিডলওয়্যার পাইপলাইন, এবং UI/মেসেজিং সিস্টেমের ইভেন্ট হ্যান্ডলার — সবকিছুই Delegates ও Lambdas দিয়ে তৈরি। আর Closure ক্যাপচার বাগ ও ইভেন্ট মেমোরি লিক হলো .NET প্রোডাকশন কোডের সবচেয়ে সূক্ষ্ম দুটি বাগ!",
      en: "Every LINQ `.Where(x => ...)`, ASP.NET Core middleware hook, and pub/sub notification relies on delegates and lambdas. Understanding closure capture semantics and event subscription lifecycles prevents two of the subtlest bugs in .NET systems.",
    },
    mentalModel: {
      heading: {
        bn: "Delegate হলো টাইপ-সেফ কলব্যাক অবজেক্ট, `event` হলো তার সেফটি লক, আর Closure ক্যাপচার করে *ভ্যারিয়েবল* (ভ্যালু নয়!)",
        en: "A Delegate Is a Type-Safe Callback Object, `event` Locks Its Surface, and Closures Capture *Variables* (Not Values)",
      },
      paragraphs: [
        {
          bn: "একটি **Delegate** হলো অবজেক্ট-ওরিয়েন্টেড, টাইপ-সেফ ফাংশন পয়েন্টার — এটি একটি নির্দিষ্ট মেথড সিগনেচারের (প্যারামিটার ও রিটার্ন টাইপ) চুক্তি সংজ্ঞায়িত করে। আধুনিক C#-এ বেশিরভাগ সময় নিজের কাস্টম `delegate` লেখার বদলে বিল্ট-ইন জেনেরিক ডেলিগেট ব্যবহার করা হয়: **`Action<T>`** (কিছু রিটার্ন করে না / `void`), **`Func<T, TResult>`** (শেষের টাইপটি রিটার্ন করে), এবং **`Predicate<T>`** (`bool` রিটার্ন করে)।",
          en: "A **delegate** is a type-safe, object-oriented function pointer holding a method reference (plus the target object instance for instance methods). In everyday .NET, reach for built-in generic delegates first: **`Action<...>`** (returns `void`), **`Func<..., TResult>`** (returns `TResult`), and **`Predicate<T>`** (returns `bool`).",
        },
        {
          bn: "C# ডেলিগেটগুলো স্বভাবতই **Multicast** — `+` বা `+=` দিয়ে একাধিক মেথড এক চেইনে জুড়ে দেওয়া যায়, আর `-=` দিয়ে সরানো যায়। কিন্তু কোনো ক্লাস যদি সরাসরি `public Action? OnChanged;` ফিল্ড উন্মুক্ত রাখে, তবে বাইরের যেকোনো কোড `obj.OnChanged = null;` লিখে সব সাবস্ক্রাইবার মুছে দিতে পারে! তাই **`event`** কীওয়ার্ড ব্যবহার করা হয়: বাইরে থেকে শুধু `+=` এবং `-=` করা যায়, আর `Invoke()` কল করতে পারে কেবল মালিক (publisher) ক্লাস।",
          en: "Every .NET delegate is **multicast**—`+=` appends another handler to an immutable invocation list, and `-=` removes one. Exposing a raw `public Action?` field lets any caller wipe out all subscribers with `= null` or fire the callback externally. Marking it **`event`** enforces publisher encapsulation: outsiders can only `+=` or `-=`, while only the owning class can invoke it.",
        },
        {
          bn: "**Lambda Expression** (`x => x * 2`) হলো সংক্ষিপ্ত ইনলাইন ডেলিগেট। যখন কোনো ল্যাম্বডা তার বাইরের লোকাল ভ্যারিয়েবল ব্যবহার করে, তখন তাকে **Closure** বলে। মনে রাখার সবচেয়ে বড় নিয়ম: C# কম্পাইলার ওই লোকাল ভ্যারিয়েবলকে একটি হিডেন ক্লাসের ফিল্ডে তুলে নিয়ে **রেফারেন্স হিসেবে ক্যাপচার** করে — কপি করে না! আর `event`-এ সাবস্ক্রাইব করা মানে পাবলিশার সাবস্ক্রাইবারের ওপর শক্ত রেফারেন্স ধরে রাখা — তাই দীর্ঘজীবী পাবলিশার থেকে `-=` না করলে সাবস্ক্রাইবার কখনোই GC হয় না!",
          en: "A **lambda** (`x => x * 2`) creates a concise delegate inline. When a lambda references an outer local variable, the compiler hoists that **variable** (not its snapshot value!) onto a hidden heap class (**closure**). Likewise, subscribing `publisher.Changed += this.OnChanged` makes the publisher hold a strong reference to `this`—if a short-lived subscriber forgets `-=`, the GC cannot collect it (**event-handler memory leak**).",
        },
      ],
      analogy: {
        bn: "`event` হলো YouTube চ্যানেলের বেল আইকন: দর্শকরা শুধু Subscribe (`+=`) বা Unsubscribe (`-=`) করতে পারে, কিন্তু কোনো দর্শক চ্যানেলের সব সাবস্ক্রাইবার মুছে (`= null`) দিতে বা চ্যানেলের হয়ে ভিডিও পাবলিশ (`Invoke`) করতে পারে না!",
        en: "An `event` is a YouTube channel subscription: viewers can only subscribe (`+=`) or unsubscribe (`-=`), never erase everyone else's subscriptions (`= null`) or publish a video on the channel's behalf (`Invoke`)!",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: নিচের `for` লুপের পর লিস্টের ৩টি ল্যাম্বডা চালালে কনসোলে কী প্রিন্ট হবে?\n`var actions = new List<Action>();`\n`for (int i = 0; i < 3; i++) actions.Add(() => Console.Write(i));`\n`foreach (var a in actions) a();`",
        en: "Predict first: what does this loop print when all three lambdas execute?\n`var actions = new List<Action>();`\n`for (int i = 0; i < 3; i++) actions.Add(() => Console.Write(i));`\n`foreach (var a in actions) a();`",
      },
      answer: {
        bn: "`012` নয় — প্রিন্ট করবে **`333`**! কারণ ৩টি ল্যাম্বডাই একই সিঙ্গেল ভ্যারিয়েবল `i`-কে রেফারেন্স হিসেবে ক্যাপচার করেছে। লুপ শেষে `i`-এর মান `3`, তাই তিনটি ল্যাম্বডাই `3` পড়ে!",
        en: "Not `012` — it prints **`333`**! All three lambdas capture the same single `i` variable by reference; by the time they run, `i` has finished incrementing to `3`.",
      },
    },
    visualizerId: "csharp-loop-array",
    visualizerIntro: {
      bn: "লুপ ভিজ্যুয়ালাইজারে খেয়াল করো: পুরো `for` লুপ জুড়ে ইনডেক্স ভ্যারিয়েবল `i` একটিই মেমোরি স্লটে বারবার আপডেট হয় — ঠিক এই কারণেই লুপের ভেতরের ল্যাম্বডা `i`-কে ক্যাপচার করলে সবাই মিলে শেষ মানটাই দেখে!",
      en: "Watch the loop counter below: a `for` loop mutates one single counter variable across iterations—the exact reason closures capturing `i` directly all observe its final value.",
    },
    codeExample: {
      title: {
        bn: "Publisher/Subscriber `event EventHandler<T>`, `Func`/`Action` ও Safe Unsubscribe (.NET 8)",
        en: "Publisher/Subscriber `event EventHandler<T>`, `Func`/`Action` & Safe Unsubscribe (.NET 8)",
      },
      description: {
        bn: "বিল্ট-ইন `Func`/`Predicate`, স্ট্যান্ডার্ড `event EventHandler<PriceChangedEventArgs>`, `?.Invoke`, এবং `IDisposable` দিয়ে ক্লিন `-=` আনসাবস্ক্রাইবের সম্পূর্ণ উদাহরণ।",
        en: "A runnable program combining `Func<>`/`Predicate<>`, standard `event EventHandler<T>`, thread-safe `?.Invoke`, and leak-free `-=` cleanup via `IDisposable`.",
      },
      c: {
        code: `// This lesson focuses on C# Delegates, Events, and Lambdas.
// In C, callbacks are raw function pointers without closures or multicast lists.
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
        code: `// This lesson focuses on C# Delegates, Events, and Lambdas.
// Rust uses Fn / FnMut / FnOnce traits and explicit channels rather than multicast events.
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
        code: `var ticker = new StockTicker("ACME", 100m);

// Built-in Func<T, TResult> & Predicate<T>
Func<decimal, decimal> addTax = price => price * 1.05m;
Predicate<decimal> isHighAlert = price => price >= 120m;

// Short-lived subscriber that cleans up its event handler via 'using'
using (var alert = new PriceAlertWatcher(ticker, isHighAlert))
{
    ticker.UpdatePrice(112m);
    ticker.UpdatePrice(125m);
} // Dispose() runs '-=' here -> zero memory leak!

// After unsubscribe, watcher no longer receives events:
ticker.UpdatePrice(140m);
Console.WriteLine($"Final taxed price: {addTax(ticker.Price):N2}");

// Output:
// [ALERT] ACME jumped 112.00 -> 125.00
// Final taxed price: 147.00

public sealed class PriceChangedEventArgs(string symbol, decimal oldPrice, decimal newPrice) : EventArgs
{
    public string Symbol { get; } = symbol;
    public decimal OldPrice { get; } = oldPrice;
    public decimal NewPrice { get; } = newPrice;
}

public sealed class StockTicker(string symbol, decimal initialPrice)
{
    public string Symbol { get; } = symbol;
    public decimal Price { get; private set; } = initialPrice;

    // Standard .NET event pattern: EventHandler<TEventArgs>
    public event EventHandler<PriceChangedEventArgs>? PriceChanged;

    public void UpdatePrice(decimal newPrice)
    {
        if (newPrice == Price) return;
        decimal old = Price;
        Price = newPrice;

        // Thread-safe null-conditional invocation
        PriceChanged?.Invoke(this, new PriceChangedEventArgs(Symbol, old, newPrice));
    }
}

public sealed class PriceAlertWatcher : IDisposable
{
    private readonly StockTicker _ticker;
    private readonly Predicate<decimal> _rule;

    public PriceAlertWatcher(StockTicker ticker, Predicate<decimal> rule)
    {
        _ticker = ticker;
        _rule = rule;
        _ticker.PriceChanged += OnPriceChanged;
    }

    private void OnPriceChanged(object? sender, PriceChangedEventArgs e)
    {
        if (_rule(e.NewPrice))
            Console.WriteLine($"[ALERT] {e.Symbol} jumped {e.OldPrice:N2} -> {e.NewPrice:N2}");
    }

    public void Dispose() => _ticker.PriceChanged -= OnPriceChanged;
}`,
        note: {
          bn: "খেয়াল করো: `PriceAlertWatcher` তার `Dispose()`-এ `_ticker.PriceChanged -= OnPriceChanged;` করায় `using` ব্লক শেষ হলেই পাবলিশার থেকে রেফারেন্স কেটে গেছে — আর তৃতীয় আপডেট (`140m`) কোনো অ্যালার্ট দেয়নি!",
          en: "Because `PriceAlertWatcher.Dispose()` unsubscribes via `-=`, the publisher drops its reference as soon as the `using` block ends—preventing both stale notifications and GC memory leaks.",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "`Func<>`, `Action<>`, `Predicate<>` ৯৫% কাস্টম ডেলিগেটের কাজ করে", en: "Prefer Built-In `Func<>`, `Action<>`, and `Predicate<>`" },
        detail: {
          bn: "নতুন `delegate` টাইপ তখনই বানাও যখন ডোমেইন-স্পেসিফিক নাম বা `ref`/`out` প্যারামিটার খুব জরুরি।",
          en: "Only declare custom `delegate` types when domain clarity, optional parameters, or `ref`/`out` modifiers require them.",
        },
      },
      {
        title: { bn: "পাবলিশার/সাবস্ক্রাইবারে সবসময় `event EventHandler<T>` + `?.Invoke`", en: "Encapsulate Events With `event EventHandler<T>` & `?.Invoke`" },
        detail: {
          bn: "`event` বাইরের `= null` রোধ করে, আর `PriceChanged?.Invoke(...)` মাল্টি-থ্রেডেড রেস কন্ডিশন এড়িয়ে নিরাপদে কল করে।",
          en: "`event` restricts outsiders to `+=`/`-=`, and `?.Invoke(...)` atomically copies the delegate reference before invoking.",
        },
      },
      {
        title: { bn: "Closure ক্যাপচার করে ভ্যারিয়েবল, মান নয়", en: "Closures Capture Outer Variables by Reference" },
        detail: {
          bn: "`for` লুপের ভেতরে ল্যাম্বডা বানালে আগে `int copy = i;` করে লোকাল কপি নাও (তবে C# 5+ থেকে `foreach` লুপের ভ্যারিয়েবল প্রতি ইটারেশনেই নতুন হয়)।",
          en: "Copy a `for`-loop counter into a loop-local variable (`int copy = i;`) before capturing it in a lambda (note: `foreach` variables are fresh per iteration since C# 5).",
        },
      },
      {
        title: { bn: "দীর্ঘজীবী Publisher-এ সাবস্ক্রাইব করলে অবশ্যই `-=` করো", en: "Always Unsubscribe (`-=`) From Longer-Lived Publishers" },
        detail: {
          bn: "পাবলিশার সাবস্ক্রাইবারের ওপর শক্ত রেফারেন্স ধরে রাখে; `-=` ভুলে গেলে সাবস্ক্রাইবার অবজেক্ট মেমোরিতে আটকে লিক হতে থাকে।",
          en: "A publisher's invocation list roots every subscriber; unsubscribing in `Dispose()` frees the subscriber for garbage collection.",
        },
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "cs-del-q1",
        question: {
          bn: "`Func<string, int, bool>` ডেলিগেটটির প্যারামিটার ও রিটার্ন টাইপ কী কী?",
          en: "What are the parameter types and return type of `Func<string, int, bool>`?",
        },
        options: [
          { bn: "প্যারামিটার: `(int, bool)`, রিটার্ন টাইপ: `string`", en: "Parameters: `(int, bool)`, Return type: `string`" },
          { bn: "প্যারামিটার: `(string, int)`, রিটার্ন টাইপ: `bool`", en: "Parameters: `(string, int)`, Return type: `bool`" },
          { bn: "প্যারামিটার: `(string, int, bool)`, রিটার্ন টাইপ: `void`", en: "Parameters: `(string, int, bool)`, Return type: `void`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`Func<...>`-এ সর্বশেষ টাইপ আর্গুমেন্টটি সবসময় রিটার্ন টাইপ (`TResult`), আর তার আগেরগুলো ইনপুট প্যারামিটার। `void` রিটার্নের জন্য `Action<...>` ব্যবহৃত হয়।",
          en: "In `Func<..., TResult>`, the last type argument is always the return type; earlier arguments are input parameters.",
        },
      },
      {
        id: "cs-del-q2",
        question: {
          bn: "একটি multicast `Func<int>` ডেলিগেটে ৩টি মেথড জুড়ে দেওয়া হলো যারা যথাক্রমে `10`, `20`, `30` রিটার্ন করে। `int result = fn();` চালালে `result`-এর মান কত হবে?",
          en: "A multicast `Func<int>` chains three methods returning `10`, `20`, and `30` in order. What does `int result = fn();` return?",
        },
        options: [
          { bn: "`60` (তিনটির যোগফল)", en: "`60` (sum of all three)" },
          { bn: "`10` (প্রথম মেথডের মান)", en: "`10` (first method's return value)" },
          { bn: "`30` (তিনটিই চলে, কিন্তু শুধু সর্বশেষ মেথডের রিটার্ন ভ্যালু পাওয়া যায়)", en: "`30` (all three execute, and only the last return value is returned)" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "মাল্টিকাস্ট ডেলিগেট সব হ্যান্ডলার একে একে চালায় কিন্তু আগের রিটার্ন মানগুলো ফেলে দিয়ে শুধু শেষটির মান ফেরত দেয়। সবগুলো চাইলে `GetInvocationList()` লুপ করতে হয়।",
          en: "Multicast delegates run every target in sequence and discard all return values except the last; use `GetInvocationList()` if you need every result.",
        },
      },
      {
        id: "cs-del-q3",
        question: {
          bn: "`public event Action? Saved;` বনাম `public Action? Saved;` — `event` কীওয়ার্ড যোগ করলে বাইরের ক্লাসের জন্য কী পরিবর্তন হয়?",
          en: "How does `public event Action? Saved;` differ from `public Action? Saved;` for external callers?",
        },
        options: [
          { bn: "বাইরের ক্লাস শুধু `+=` এবং `-=` করতে পারবে; সরাসরি `= null` অ্যাসাইন বা `Saved()` ইনভোক করতে পারবে না", en: "External classes may only `+=` and `-=`; they cannot overwrite with `=` or invoke `Saved()` directly" },
          { bn: "`event` শুধু একটিই সাবস্ক্রাইবার নিতে পারে", en: "`event` limits the delegate to a single subscriber" },
          { bn: "`event` অটোমেটিক্যালি ব্যাকগ্রাউন্ড থ্রেডে চলে", en: "`event` automatically runs subscribers on background threads" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "`event` হলো ডেলিগেটের ওপর এনক্যাপসুলেশন (অনেকটা ফিল্ডের ওপর প্রপার্টির মতো) — এটি সাবস্ক্রিপশন সুরক্ষিত রাখে।",
          en: "`event` encapsulates a delegate just like a property encapsulates a field, preventing external wipeout or unauthorized invocation.",
        },
      },
      {
        id: "cs-del-q4",
        question: {
          bn: "`for (int i = 0; i < 3; i++)` লুপের ভেতরে তৈরি ল্যাম্বডাগুলো যাতে `0, 1, 2` প্রিন্ট করে (`3, 3, 3` নয়), তার সঠিক সমাধান কী?",
          en: "How do you fix a `for (int i = 0; i < 3; i++)` loop so captured lambdas print `0, 1, 2` instead of `3, 3, 3`?",
        },
        options: [
          { bn: "লুপের ভেতরে `int captured = i;` কপি তৈরি করে ল্যাম্বডায় `captured` ব্যবহার করা", en: "Copy `int captured = i;` inside the loop body and capture `captured` in the lambda" },
          { bn: "`i`-কে `static` ভ্যারিয়েবল বানানো", en: "Make `i` a `static` variable" },
          { bn: "`Action`-এর বদলে `Func<int>` ব্যবহার করা", en: "Switch from `Action` to `Func<int>`" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "লুপ বডির ভেতরে ঘোষিত `int captured = i;` প্রতিটি ইটারেশনে নতুন স্টোরেজ স্লট (নতুন ক্লোজার অবজেক্ট) তৈরি করে, তাই প্রতিটি ল্যাম্বডা নিজের আলাদা মান ধরে রাখে!",
          en: "Declaring `int captured = i;` inside the loop allocates a distinct closure instance per iteration, preserving each iteration's value.",
        },
      },
      {
        id: "cs-del-q5",
        question: {
          bn: "একটি দীর্ঘজীবী `static` বা Singleton পাবলিশারের ইভেন্টে একটি শর্ট-লিভড সাবস্ক্রাইবার `+=` করে কিন্তু কখনো `-=` করে না। এর ফলাফল কী?",
          en: "A short-lived subscriber attaches (`+=`) to an event on a long-lived singleton publisher and never unsubscribes (`-=`). What happens?",
        },
        options: [
          { bn: "সাবস্ক্রাইবার স্কোপ থেকে বের হলেই GC স্বয়ংক্রিয়ভাবে `-=` করে দেয়", en: "The GC automatically unsubscribes it when it leaves scope" },
          { bn: "মেমোরি লিক — পাবলিশারের ডেলিগেট চেইন সাবস্ক্রাইবারের ওপর শক্ত রেফারেন্স ধরে রাখায় GC তাকে কালেক্ট করতে পারে না", en: "Memory leak — the publisher's invocation list holds a strong reference to the subscriber, preventing GC collection" },
          { bn: "কম্পাইলার `CS0165` এরর দেয়", en: "The compiler reports `CS0165`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "ইনস্ট্যান্স মেথড বা `this`-ক্যাপচার করা ল্যাম্বডা ডেলিগেটের `Target` প্রপার্টিতে সাবস্ক্রাইবারের শক্ত রেফারেন্স রাখে। তাই `Dispose()`-এ `-=` করা অপরিহার্য!",
          en: "The delegate's `Target` field roots the subscriber instance inside the publisher until `-=` removes it (or the publisher itself dies).",
        },
      },
    ],
    furtherReading: [
      {
        title: "Delegates (C# Programming Guide)",
        author: "Microsoft Learn",
        section: { bn: "Custom delegates, Func/Action & multicast invocation", en: "Custom delegates, Func/Action & multicast invocation" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/delegates/",
      },
      {
        title: "Events (C# Programming Guide)",
        author: "Microsoft Learn",
        section: { bn: "Standard EventHandler<T> pattern & publisher/subscriber rules", en: "Standard EventHandler<T> pattern & publisher/subscriber rules" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/events/",
      },
      {
        title: "Lambda expressions and anonymous functions",
        author: "Microsoft Learn",
        section: { bn: "Expression lambdas, closures & static lambdas", en: "Expression lambdas, closures & static lambdas" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/lambda-expressions",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "Delegates, Events ও Closures-এর ৫টি মূল ধারণা",
          en: "5 Essential Concepts of Delegates, Events & Closures",
        },
        intro: {
          bn: "এই ৫টি ধারণা বুঝলে তুমি শুধু ল্যাম্বডা ব্যবহারই করবে না — কম্পাইলার ভেতরে কী কোড বানাচ্ছে তা-ও পরিষ্কার দেখতে পাবে।",
          en: "Understanding these five mechanics reveals exactly what the C# compiler emits behind every lambda, event, and closure.",
        },
        terms: [
          {
            term: "Delegate (`Func` / `Action` / `Predicate`)",
            meaning: {
              bn: "টাইপ-সেফ অবজেক্ট যা এক বা একাধিক মেথডের রেফারেন্স (এবং ইনস্ট্যান্স টার্গেট) ধরে রাখে এবং ভ্যারিয়েবল/প্যারামিটার হিসেবে পাস করা যায়।",
              en: "A type-safe object encapsulating one or more method references (plus target instances) that can be stored and passed around.",
            },
          },
          {
            term: "Multicast Delegate",
            meaning: {
              bn: "`+=` দিয়ে একাধিক মেথড যুক্ত করা ডেলিগেট; কল করলে ইনভকেশন লিস্টের সবাই ক্রমানুসারে চলে।",
              en: "A delegate holding an ordered invocation list built with `+=` and pruned with `-=`.",
            },
          },
          {
            term: "Event (`event EventHandler<T>`)",
            meaning: {
              bn: "ডেলিগেটের ওপর এনক্যাপসুলেশন লক: বাইরের কোড শুধু `+=`/`-=` করতে পারে, কিন্তু `Invoke()` করতে পারে কেবল পাবলিশার নিজে।",
              en: "An encapsulated delegate wrapper that restricts external callers to `+=` and `-=` while reserving invocation for the publisher.",
            },
          },
          {
            term: "Lambda Expression",
            meaning: {
              bn: "`(a, b) => a + b` ধরনের সংক্ষিপ্ত ইনলাইন ফাংশন যা কম্পাইলার ডেলিগেট বা এক্সপ্রেশন ট্রিতে রূপান্তর করে।",
              en: "A concise anonymous function (`x => x * 2`) compiled into a delegate (or expression tree).",
            },
          },
          {
            term: "Closure (Display Class)",
            meaning: {
              bn: "বাইরের লোকাল ভ্যারিয়েবল ব্যবহার করা ল্যাম্বডা — কম্পাইলার ওই ভ্যারিয়েবলকে স্ট্যাক থেকে হিপের একটি হিডেন ক্লাসে তুলে নেয়।",
              en: "A lambda capturing outer variables; the compiler hoists those variables onto a heap-allocated display class shared by reference.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "ভুল পদ্ধতি: `public` ডেলিগেট ফিল্ড উন্মুক্ত রাখা ও অসতর্ক কল করা",
          en: "Anti-Pattern: Exposing a Raw `public Action` Field Instead of an `event`",
        },
        intro: {
          bn: "`event` কীওয়ার্ড না দিয়ে সাধারণ `public Action<string>?` রাখলে যেকোনো সাবস্ক্রাইবার ভুলে `=` লিখে আগের সব সাবস্ক্রাইবার মুছে ফেলতে পারে!",
          en: "Without `event`, one careless caller using `=` instead of `+=` silently deletes every other subscriber's handler!",
        },
        lang: "csharp",
        code: `public class UnsafeNotifier
{
    public Action<string>? OnNotify; // Missing 'event' keyword!
    public void Send(string msg) => OnNotify?.Invoke(msg);
}

var notifier = new UnsafeNotifier();
notifier.OnNotify += msg => Console.WriteLine($"Logger A: {msg}");

// Bug: Caller accidentally wrote '=' instead of '+=' -> wipes out Logger A!
notifier.OnNotify = msg => Console.WriteLine($"Logger B: {msg}");

// Bug 2: Outsider can even forge notifications directly!
notifier.OnNotify?.Invoke("Forged by outsider");`,
        output: `Logger B: Forged by outsider`,
        whyItFailed: [
          {
            bn: "`Logger A` সম্পূর্ণ মুছে গেছে, কারণ `=` অ্যাসাইনমেন্ট পুরো ডেলিগেট রেফারেন্সটাই বদলে দিয়েছে।",
            en: "Using `=` overwrote the entire delegate field, silently deleting `Logger A`.",
          },
          {
            bn: "পাবলিশার `Send()` কল না করেই বাইরের কোড সরাসরি `notifier.OnNotify?.Invoke(...)` করে ভুয়া নোটিফিকেশন ছড়িয়ে দিতে পেরেছে।",
            en: "External code invoked `OnNotify` directly, bypassing the publisher's invariants.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: Custom Delegate বনাম Built-in `Func<>`, `Action<>`, `Predicate<>`",
            en: "Step 1: Custom Delegates vs. Built-In `Func<>`, `Action<>`, and `Predicate<>`",
          },
          explain: {
            bn: "একই স্ট্র্যাটেজি প্যাটার্ন কাস্টম `delegate` দিয়ে এবং আধুনিক `Func`/`Action` দিয়ে কীভাবে পরিষ্কারভাবে লেখা যায় দেখো।",
            en: "Compare a custom delegate declaration against built-in `Func<>`, `Action<>`, and `Predicate<>`.",
          },
          lang: "csharp",
          code: `// Custom delegate (useful for expressive domain signatures)
public delegate decimal DiscountRule(decimal amount);

static decimal ApplyPipeline(
    decimal amount,
    DiscountRule discount,
    Predicate<decimal> qualifiesForBonus,
    Func<decimal, decimal> bonusAdjustment,
    Action<string> log)
{
    decimal afterDiscount = discount(amount);
    if (qualifiesForBonus(afterDiscount))
        afterDiscount = bonusAdjustment(afterDiscount);

    log($"Original: {amount:N2} -> Final: {afterDiscount:N2}");
    return afterDiscount;
}

DiscountRule tenPercentOff = amt => amt * 0.90m;
ApplyPipeline(
    amount: 500m,
    discount: tenPercentOff,
    qualifiesForBonus: amt => amt >= 400m,
    bonusAdjustment: amt => amt - 25m,
    log: msg => Console.WriteLine(msg));`,
          output: `Original: 500.00 -> Final: 425.00`,
          breakdown: [
            {
              bn: "৫০০-এর ওপর ১০% ছাড়ে হলো ৪৫০; `amt >= 400m` সত্য হওয়ায় আরও ২৫ বাদ গিয়ে ফাইনাল হলো `425.00`।",
              en: "10% off 500 yields 450, which satisfies the predicate (`>= 400`), applying the `-25` bonus to reach `425.00`.",
            },
            {
              bn: "ইন্টারফেস বানিয়ে ৫টি ছোট ক্লাস লেখার বদলে ল্যাম্বডা দিয়ে এক লাইনেই পলিসি পাস করা গেছে!",
              en: "Delegates replace single-method Strategy boilerplate with crisp inline lambdas.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: Multicast Delegates (`+=`, `-=`) এবং `GetInvocationList()`",
            en: "Step 2: Multicast Delegates (`+=`, `-=`) & Inspecting `GetInvocationList()`",
          },
          explain: {
            bn: "`Action` চেইনে একাধিক স্টেপ জুড়ে দাও; মনে রাখবে ডেলিগেট immutable — `+=` আসলে নতুন কম্বাইন্ড ডেলিগেট তৈরি করে।",
            en: "Chain multiple handlers with `+=` and detach with `-=`; delegates are immutable, so each `+=` produces a new combined instance.",
          },
          lang: "csharp",
          code: `Action<string> pipeline = step => Console.WriteLine($"1) Validate: {step}");
pipeline += step => Console.WriteLine($"2) Save: {step}");

Action<string> audit = step => Console.WriteLine($"3) Audit: {step}");
pipeline += audit;

Console.WriteLine($"Handlers attached: {pipeline.GetInvocationList().Length}");
pipeline("Order#77");

pipeline -= audit; // Safely detach named delegate reference
Console.WriteLine($"After detach ({pipeline.GetInvocationList().Length}):");
pipeline("Order#78");`,
          output: `Handlers attached: 3
1) Validate: Order#77
2) Save: Order#77
3) Audit: Order#77
After detach (2):
1) Validate: Order#78
2) Save: Order#78`,
          breakdown: [
            {
              bn: "গুরুত্বপূর্ণ: `-=` দিয়ে আনসাবস্ক্রাইব করতে হলে ডেলিগেটটির রেফারেন্স (`audit` বা মেথড গ্রুপ) সংরক্ষণ করতে হবে — নতুন ইনলাইন ল্যাম্বডা লিখে `-=` করলে তা ম্যাচ করবে না!",
              en: "To detach via `-=`, store the delegate reference (or use a named method group); a brand-new inline lambda will not match the earlier one.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: এনক্যাপসুলেটেড `event EventHandler<T>` Publisher/Subscriber",
            en: "Step 3: Encapsulated `event EventHandler<T>` Publisher/Subscriber",
          },
          explain: {
            bn: "`event` দিয়ে সুরক্ষিত পাবলিশার বানাও যেখানে সাবস্ক্রাইবাররা `+=` / `-=` করতে পারে, কিন্তু কেউ `= null` দিয়ে অন্যদের মুছে ফেলতে পারে না।",
            en: "Declare an `event EventHandler<T>` with a `protected virtual On...` raiser method following .NET Framework Design Guidelines.",
          },
          lang: "csharp",
          code: `public sealed class ThresholdReachedEventArgs(int current, int threshold) : EventArgs
{
    public int Current { get; } = current;
    public int Threshold { get; } = threshold;
}

public class Counter(int threshold)
{
    private int _total;
    public event EventHandler<ThresholdReachedEventArgs>? ThresholdReached;

    public void Add(int delta)
    {
        _total += delta;
        if (_total >= threshold)
            OnThresholdReached(new ThresholdReachedEventArgs(_total, threshold));
    }

    protected virtual void OnThresholdReached(ThresholdReachedEventArgs e)
        => ThresholdReached?.Invoke(this, e);
}

var counter = new Counter(10);
counter.ThresholdReached += (sender, e) =>
    Console.WriteLine($"Reached {e.Current} (limit {e.Threshold})");

counter.Add(4);
counter.Add(7);`,
          output: `Reached 11 (limit 10)`,
          breakdown: [
            {
              bn: "প্রথম `Add(4)` লিমিট পার হয়নি; দ্বিতীয় `Add(7)`-এ `_total` হলো `11 >= 10`, ফলে `ThresholdReached?.Invoke` ফায়ার হয়েছে।",
              en: "`Add(4)` stays below 10; `Add(7)` reaches 11 and raises `ThresholdReached` cleanly via `?.Invoke`.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: Closures ও লুপ ভ্যারিয়েবল ক্যাপচার ঠিক করার উপায়",
            en: "Step 4: Understanding Closures & Fixing Loop Variable Capture",
          },
          explain: {
            bn: "দেখো কীভাবে ল্যাম্বডা বাইরের লোকাল ভ্যারিয়েবল ধরে রাখে (এমনকি ফ্যাক্টরি মেথড রিটার্ন হয়ে যাওয়ার পরও!), আর লুপের ভেতরে কীভাবে নিরাপদ কপি নিতে হয়।",
            en: "See how a closure extends a local variable's lifetime past its declaring method, and how a loop-local copy fixes `for`-loop capture.",
          },
          lang: "csharp",
          code: `// Closure keeping state alive after MakeCounter() returns:
static Func<int> MakeCounter(int start)
{
    int value = start;
    return () => ++value;
}

var nextId = MakeCounter(100);
Console.WriteLine($"IDs: {nextId()}, {nextId()}, {nextId()}");

// Safe loop capture with loop-local copy:
var printers = new List<Action>();
for (int i = 0; i < 3; i++)
{
    int copy = i; // Fresh variable per iteration!
    printers.Add(() => Console.Write($"{copy} "));
}

foreach (var p in printers) p();
Console.WriteLine();`,
          output: `IDs: 101, 102, 103
0 1 2 `,
          breakdown: [
            {
              bn: "`MakeCounter(100)` শেষ হয়ে গেলেও `value` হিপের ক্লোজার অবজেক্টে বেঁচে থাকে — প্রতিবার `nextId()` কল করলে `101`, `102`, `103` বাড়ে।",
              en: "`value` is hoisted onto a heap closure object, preserving state across invocations of `nextId()`.",
            },
            {
              bn: "`int copy = i;` থাকায় প্রতিটি ল্যাম্বডা আলাদা `copy` ক্যাপচার করেছে এবং `0 1 2 ` প্রিন্ট করেছে।",
              en: "Each iteration creates a new `copy` slot, so the three lambdas print `0 1 2 ` instead of `3 3 3 `.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "Delegate ও Lambda সিনট্যাক্স কুইক চিটশিট",
          en: "Quick Cheat Sheet: Delegates, Events & Lambdas",
        },
        items: [
          {
            symbol: "Action<T1, T2>",
            context: { bn: "Built-in void delegate", en: "Built-in void delegate" },
            meaning: {
              bn: "০ থেকে ১৬টি ইনপুট নেয় এবং `void` রিটার্ন করে।",
              en: "Accepts 0–16 parameters and returns `void`.",
            },
          },
          {
            symbol: "Func<T1, TResult>",
            context: { bn: "Built-in value-returning delegate", en: "Built-in value-returning delegate" },
            meaning: {
              bn: "সর্বশেষ জেনেরিক প্যারামিটারটি রিটার্ন টাইপ; বাকিগুলো ইনপুট।",
              en: "Last type parameter is the return type; preceding ones are inputs.",
            },
          },
          {
            symbol: "static x => x * 2",
            context: { bn: "C# 9+ Static Lambda", en: "C# 9+ Static Lambda" },
            meaning: {
              bn: "ভুলে কোনো লোকাল ভ্যারিয়েবল বা `this` ক্যাপচার করলে কম্পাইল এরর দেয় — হট পাথে জিরো ক্লোজার অ্যালোকেশন নিশ্চিত করে!",
              en: "Forbids accidental variable/`this` capture at compile time, preventing hidden closure heap allocations on hot paths.",
            },
          },
          {
            symbol: "Event?.Invoke(this, e)",
            context: { bn: "Thread-safe event raise", en: "Thread-safe event raise" },
            meaning: {
              bn: "ইভেন্টের রেফারেন্স অ্যাটমিকভাবে কপি করে নাল চেক ও ইনভোক করে — রেস কন্ডিশন রোধ করে।",
              en: "Atomically copies the delegate reference before checking null and invoking, avoiding race conditions.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "Func<int, int, int> add = (a, b) => a + b;",
          type: "Func<int, int, int>",
          value: "add(3, 4) == 7",
          explanation: {
            bn: "দুটি `int` ইনপুট নিয়ে একটি `int` রিটার্ন করা এক্সপ্রেশন ল্যাম্বডা।",
            en: "Expression lambda taking two `int` inputs and returning an `int`.",
          },
        },
        {
          expr: "Predicate<string> nonEmpty = static s => !string.IsNullOrWhiteSpace(s);",
          type: "Predicate<string>",
          value: "Static zero-allocation lambda",
          explanation: {
            bn: "`static` মডিফায়ার নিশ্চিত করে এই ল্যাম্বডা কোনো বাইরের স্টেট ক্যাপচার করছে না — CLR এটি একবারই ক্যাশ করে।",
            en: "`static` guarantees zero outer captures, allowing the compiler to cache a single delegate instance forever.",
          },
        },
        {
          expr: "button.Clicked += OnClicked;",
          type: "Method Group Subscription",
          value: "Detachable via `-= OnClicked`",
          explanation: {
            bn: "মেথড গ্রুপ দিয়ে সাবস্ক্রাইব করলে পরে `-= OnClicked` দিয়ে পরিষ্কারভাবে আনসাবস্ক্রাইব করা সহজ হয়।",
            en: "Subscribing with a named method group makes symmetric `-= OnClicked` cleanup straightforward.",
          },
        },
        {
          expr: "Changed?.Invoke(this, EventArgs.Empty);",
          type: "Thread-Safe Event Invocation",
          value: "No-op when zero subscribers",
          explanation: {
            bn: "সাবস্ক্রাইবার না থাকলে কিছু না করেই নিরাপদে এগিয়ে যায়; অন্য থ্রেড মাঝপথে `-=` করলেও ক্র্যাশ করে না।",
            en: "Safely does nothing when no subscribers exist and stays immune to concurrent unsubscription.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "Delegates, Events ও Closures-এর ৩টি ভয়াবহ ফাঁদ",
        en: "3 Deadly Traps With Delegates, Events & Closures",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: `for`-লুপ Closure Variable Capture বাগ (`3, 3, 3`)",
            en: "Trap 1: Classic `for`-Loop Closure Capture Bug (Prints `3, 3, 3`)",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `var jobs = new List<Action>();
for (int i = 0; i < 3; i++)
{
    jobs.Add(() => Console.Write($"{i} ")); // Captures single variable 'i'!
}

foreach (var job in jobs) job();`,
          errorOutput: `3 3 3   (Expected: 0 1 2 — all lambdas shared the final value of 'i'!)`,
          correctCode: `var jobs = new List<Action>();
for (int i = 0; i < 3; i++)
{
    int index = i; // Per-iteration local copy
    jobs.Add(() => Console.Write($"{index} "));
}

foreach (var job in jobs) job(); // Output: 0 1 2`,
          explanation: {
            bn: "`for` লুপের `i` একটিই ভ্যারিয়েবল যা লুপের শুরু থেকে শেষ পর্যন্ত বদলায়। লুপ বডির ভেতরে `int index = i;` রাখলে প্রতিটি ইটারেশনে নতুন ক্লোজার ভ্যারিয়েবল তৈরি হয়।",
            en: "A `for` header declares one `i` shared by all iterations. Copying into `int index = i;` inside the body creates a fresh captured variable each iteration.",
          },
        },
        {
          title: {
            bn: "Trap 2: Event-Handler Memory Leak (`-=` করতে ভুলে যাওয়া)",
            en: "Trap 2: Event-Handler Memory Leak (Forgetting `-=` on Long-Lived Publishers)",
          },
          severity: "perf",
          lang: "csharp",
          incorrectCode: `public sealed class EventBus
{
    public event Action<string>? MessagePublished;
    public void Publish(string msg) => MessagePublished?.Invoke(msg);
}

public sealed class HeavyScreen
{
    private readonly byte[] _buffer = new byte[10_000_000]; // 10 MB!
    public HeavyScreen(EventBus bus)
    {
        // Inline lambda captures 'this' — impossible to unsubscribe later!
        bus.MessagePublished += msg => Console.WriteLine($"{_buffer.Length}: {msg}");
    }
}
// Every HeavyScreen created stays pinned in RAM as long as 'bus' lives!`,
          errorOutput: `Memory Leak: EventBus.MessagePublished roots every HeavyScreen (10 MB each) until EventBus is collected.`,
          correctCode: `public sealed class HeavyScreen : IDisposable
{
    private readonly EventBus _bus;
    private readonly byte[] _buffer = new byte[10_000_000];

    public HeavyScreen(EventBus bus)
    {
        _bus = bus;
        _bus.MessagePublished += OnMessage;
    }

    private void OnMessage(string msg) => Console.WriteLine($"{_buffer.Length}: {msg}");

    public void Dispose() => _bus.MessagePublished -= OnMessage; // Releases GC root!
}`,
          explanation: {
            bn: "ইনলাইন ল্যাম্বডা দিয়ে দীর্ঘজীবী পাবলিশারে সাবস্ক্রাইব করলে কখনোই `-=` করা যায় না, ফলে প্রতিটি স্ক্রিন/সার্ভিস মেমোরিতে জমে OOM ঘটায়। সবসময় নেমড মেথড + `Dispose()`-এ `-=` করো!",
            en: "Subscribing an anonymous lambda to a long-lived publisher makes unsubscribing impossible, pinning every subscriber in RAM. Store the handler or use a named method and detach via `-=` in `Dispose()`.",
          },
        },
        {
          title: {
            bn: "Trap 3: ইভেন্ট কল করার সময় নাল-চেক রেস কন্ডিশন (`if (Changed != null) Changed();`)",
            en: "Trap 3: Non-Atomic Event Null Check Race Condition (`NullReferenceException`)",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `public class UnsafePublisher
{
    public event Action? Changed;

    public void Notify()
    {
        if (Changed != null) // Thread A checks: non-null...
        {
            // Thread B unsubscribes last handler right here!
            Changed();       // Thread A crashes with NullReferenceException!
        }
    }
}`,
          errorOutput: `Unhandled exception. System.NullReferenceException: Object reference not set to an instance of an object.`,
          correctCode: `public class SafePublisher
{
    public event Action? Changed;

    public void Notify()
    {
        // Atomically copies the delegate reference to a local temp, then invokes:
        Changed?.Invoke();
    }
}`,
          explanation: {
            bn: "ডেলিগেট immutable — তাই `Changed?.Invoke()` প্রথমে রেফারেন্সটি একটি লোকাল টেম্প ভ্যারিয়েবলে কপি করে নেয়; পরে অন্য থ্রেড `-=` করলেও লোকাল কপিটি নিরাপদে চলে।",
            en: "Because delegates are immutable, `Changed?.Invoke()` reads the field once into a local temporary, making the null check and invocation completely race-free.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "পারফরম্যান্স ও আর্কিটেকচার: `static` Lambdas ও Custom `add`/`remove`",
          en: "Performance & Architecture: `static` Lambdas & Exception-Safe Multicast",
        },
        intro: {
          bn: "হাই-ট্রাফিক .NET সার্ভিসে ল্যাম্বডার লুকানো হিপ অ্যালোকেশন কমানো এবং মাল্টিকাস্ট এক্সেপশন সামলানো খুবই জরুরি।",
          en: "In high-throughput services, eliminating accidental closure allocations and isolating faulty subscribers keeps latency predictable.",
        },
        blocks: [
          {
            title: {
              bn: "১. `static` Lambda দিয়ে জিরো-অ্যালোকেশন গ্যারান্টি",
              en: "1. Zero-Allocation Hot Paths With `static` Lambdas (C# 9+)",
            },
            body: {
              bn: "কোনো ল্যাম্বডা যদি বাইরের ভ্যারিয়েবল ক্যাপচার করে, তবে প্রতি কল-এ হিপে একটি নতুন ক্লোজার অবজেক্ট তৈরি হয়। `static` কীওয়ার্ড লাগিয়ে দিলে কম্পাইলারই নিশ্চিত করে কোনো দুর্ঘটনাবশত ক্যাপচার হচ্ছে না!",
              en: "Capturing an outer variable allocates a heap display class on every call. Marking a lambda `static` causes a compile error (`CS8820`) if anyone accidentally captures a local or `this`.",
            },
            lang: "csharp",
            code: `var cache = new System.Collections.Concurrent.ConcurrentDictionary<int, string>();
int prefix = 42;

// Pass state as a parameter so the lambda stays static (zero closure allocation!):
string val = cache.GetOrAdd(7, static (key, p) => $"{p}-{key}", prefix);
Console.WriteLine(val);`,
          },
          {
            title: {
              bn: "২. একটি সাবস্ক্রাইবার ক্র্যাশ করলে বাকিদের রক্ষা করা",
              en: "2. Isolating Faulty Subscribers in Multicast Events",
            },
            body: {
              bn: "সাধারণ `Changed?.Invoke()`-এ ১ম সাবস্ক্রাইবার এক্সেপশন ছুড়লে ২য় ও ৩য় সাবস্ক্রাইবার আর চলেই না! গুরুত্বপূর্ণ সিস্টেমে `GetInvocationList()` ঘুরে প্রতিটি সাবস্ক্রাইবারকে আলাদা `try/catch`-এ চালানো হয়।",
              en: "In normal multicast invocation, if subscriber #1 throws, subscribers #2 and #3 never run. Iterate `GetInvocationList()` with per-handler error handling when fan-out reliability matters.",
            },
            lang: "csharp",
            code: `static void SafeBroadcast(Action<string>? handlers, string payload)
{
    if (handlers is null) return;
    foreach (Action<string> handler in handlers.GetInvocationList())
    {
        try { handler(payload); }
        catch (Exception ex) { Console.WriteLine($"Handler failed: {ex.Message}"); }
    }
}`,
          },
        ],
        checklist: [
          {
            bn: "নতুন কলব্যাক প্যারামিটারে `Action<>` বা `Func<>` ব্যবহার করো।",
            en: "Reach for `Action<>`, `Func<>`, and `Predicate<>` before inventing custom delegate types.",
          },
          {
            bn: "ক্লাসের নোটিফিকেশনে সর্বদা `event EventHandler<T>` (অথবা `event Action<T>?`) এবং `?.Invoke(...)` ব্যবহার করো।",
            en: "Always wrap public notifications with `event` and raise them via `?.Invoke(...)`.",
          },
          {
            bn: "`for` লুপে ল্যাম্বডা বানালে `int copy = i;` দিয়ে লোকাল কপি নাও।",
            en: "Copy `for`-loop counters into a loop-local variable before capturing them in lambdas.",
          },
          {
            bn: "শর্ট-লিভড সাবস্ক্রাইবার হলে `IDisposable` ইমপ্লিমেন্ট করে `Dispose()`-এ `-=` করো।",
            en: "Implement `IDisposable` and detach handlers (`-=`) whenever subscribing to longer-lived publishers.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: `RetryPolicy` ও `JobRunner` ইভেন্ট সিস্টেম বানাও",
          en: "Mini Challenge: Build a `JobRunner` With `Func<bool>` & `event EventHandler<JobEventArgs>`",
        },
        prompt: {
          bn: "একটি `JobRunner` ক্লাস লেখো যাতে `event EventHandler<JobCompletedEventArgs>? JobCompleted` ইভেন্ট থাকবে। এর `RunAll(IEnumerable<(string Name, Func<bool> Work)> jobs)` মেথডটি প্রতিটি জব চালাবে, সফল/ব্যর্থ রেজাল্ট ইভেন্টের মাধ্যমে ব্রডকাস্ট করবে, এবং একটি `for` লুপে ৩টি জব তৈরি করে (সঠিক closure copy সহ!) চালিয়ে দেখাও।",
          en: "Write a `JobRunner` class exposing `event EventHandler<JobCompletedEventArgs>? JobCompleted` and a `RunAll` method taking `(string Name, Func<bool> Work)` items. Build 3 jobs inside a `for` loop (avoiding the closure capture trap!), subscribe a logger, run them, and unsubscribe cleanly.",
        },
        hint: {
          bn: "`for (int i = 1; i <= 3; i++)` লুপে `int id = i;` কপি নাও, তারপর `Work: () => id % 2 == 1` ধরনের ল্যাম্বডা পাস করো।",
          en: "Copy `int id = i;` inside the `for` loop before constructing each `Func<bool>` lambda.",
        },
        lang: "csharp",
        sampleSolution: `var runner = new JobRunner();
EventHandler<JobCompletedEventArgs> logger = (_, e) =>
    Console.WriteLine($"Job '{e.JobName}': {(e.Succeeded ? "OK" : "FAILED")}");

runner.JobCompleted += logger;

var jobs = new List<(string Name, Func<bool> Work)>();
for (int i = 1; i <= 3; i++)
{
    int jobId = i; // Safe loop-local capture
    jobs.Add(($"Task-{jobId}", () => jobId != 2));
}

runner.RunAll(jobs);
runner.JobCompleted -= logger;

public sealed class JobCompletedEventArgs(string jobName, bool succeeded) : EventArgs
{
    public string JobName { get; } = jobName;
    public bool Succeeded { get; } = succeeded;
}

public sealed class JobRunner
{
    public event EventHandler<JobCompletedEventArgs>? JobCompleted;

    public void RunAll(IEnumerable<(string Name, Func<bool> Work)> jobs)
    {
        ArgumentNullException.ThrowIfNull(jobs);
        foreach (var (name, work) in jobs)
        {
            bool ok = work();
            JobCompleted?.Invoke(this, new JobCompletedEventArgs(name, ok));
        }
    }
}`,
      },
      nextBridge: {
        text: {
          bn: "তুমি এখন Delegates, Events ও Lambdas জয় করেছো। **এবার প্রশ্ন হলো: লক্ষ লক্ষ আইটেম র‍্যামে একসাথে লোড না করে এক-একটি করে Lazy স্ট্রিম করবে কীভাবে, আর বিদ্যমান টাইপে নিজের ক্লিন ফ্লুয়েন্ট মেথড কীভাবে জুড়ে দেবে?** চলো শিখি `IEnumerable<T>`, `yield return` Iterators ও Extension Methods — LINQ-এর সরাসরি ভিত্তি!",
          en: "Delegates, events, and lambdas are yours. **Next: how does C# stream millions of elements lazily in O(1) memory with `yield return`, and how do Extension Methods power fluent APIs?** Let's unlock Iterators & Extension Methods—the direct foundation of LINQ.",
        },
        nextSlug: "csharp-iterators-extensions",
        nextTitle: { bn: "Iterators (`yield`) ও Extension Methods", en: "Iterators (`yield`) & Extension Methods" },
      },
    },
  },

  // =========================================================================
  // LESSON 14: Iterators (`IEnumerable<T>`, `yield`) & Extension Methods
  // =========================================================================
  {
    slug: "csharp-iterators-extensions",
    stageId: 1,
    order: 14,
    csharpCurriculumTier: 2,
    codeMode: "csharp-only",
    title: {
      bn: "Iterators (`IEnumerable<T>`, `yield return`) ও Extension Methods — LINQ-এর ভেতরের ইঞ্জিন",
      en: "Iterators (`IEnumerable<T>`, `yield return`) & Extension Methods — The Engine Behind LINQ",
    },
    shortTitle: {
      bn: "Iterators & Extensions",
      en: "Iterators & Extensions",
    },
    summary: {
      bn: "`IEnumerable<T>` ও `IEnumerator<T>` চুক্তি, লেজি `yield return` ও `yield break` স্টেট মেশিনের অন্তর্দৃষ্টি, **deferred argument-validation trap** (wrapper + local iterator function সমাধান!), এবং ক্লিন Extension Methods (`static class` + `this T`) শেখো।",
      en: "Understand `IEnumerable<T>` & `IEnumerator<T>`, how `yield return` & `yield break` compile into lazy state machines, fix the classic **deferred argument-validation trap** with a local iterator function, and write clean Extension Methods (`static class` + `this T`).",
    },
    readMinutes: 16,
    difficulty: "Intermediate",
    prerequisites: ["csharp-delegates-events-lambdas"],
    whyItMatters: {
      bn: "পুরো LINQ কোনো জাদু নয় — এটি কেবল `IEnumerable<T>` + `yield return` লেজি ইটারেটর + `static class` Extension Methods + `Func<>` ল্যাম্বডার সমন্বয়! এগুলো বুঝে ফেললে তুমি বিশাল ফাইল বা ডেটা স্ট্রিমকে O(1) মেমোরিতে প্রসেস করতে পারবে এবং নিজের ডোমেইনের জন্য LINQ-এর মতো সুন্দর ফ্লুয়েন্ট API লিখতে পারবে।",
      en: "LINQ is not compiler magic—it is built directly from `IEnumerable<T>`, lazy `yield return` iterators, extension methods, and `Func<>` delegates. Mastering these lets you stream gigabyte datasets in O(1) memory and design clean, composable APIs.",
    },
    mentalModel: {
      heading: {
        bn: "`yield return` একটি পজ-ও-রিজিউম স্টেট মেশিন, আর Extension Method হলো `static` মেথডের সুন্দর ডট-সিনট্যাক্স!",
        en: "`yield return` Compiles Into a Pause-and-Resume State Machine; Extension Methods Are Syntactic Sugar for `static` Calls",
      },
      paragraphs: [
        {
          bn: "তুমি যখন `foreach (var x in items)` লেখো, C# কম্পাইলার আসলে `items.GetEnumerator()` কল করে একটি **`IEnumerator<T>`** (বুকমার্ক) নেয়, তারপর `while (e.MoveNext()) { var x = e.Current; ... }` চালায় এবং শেষে `using` দিয়ে `e.Dispose()` করে। `IEnumerable<T>` হলো পুরো বই ('আমার ওপর লুপ করা যায়'), আর `IEnumerator<T>` হলো পড়ার বুকমার্ক ('আমি এখন এই লাইনে আছি')।",
          en: "Every `foreach (var x in items)` lowers to calling `items.GetEnumerator()` to obtain an **`IEnumerator<T>`**, looping `while (e.MoveNext())` to read `e.Current`, and disposing the enumerator in a `finally` block. `IEnumerable<T>` is the iterable sequence; `IEnumerator<T>` is the cursor stepping through it.",
        },
        {
          bn: "হাতে `IEnumerator<T>` ক্লাস লেখা বিরক্তিকর, তাই C# দিয়েছে **`yield return`** ও **`yield break`**। কোনো মেথডে `yield return` লিখলে কম্পাইলার পুরো মেথডটিকে একটি **স্টেট মেশিন ক্লাসে** বদলে দেয়! মেথডটি কল করার সময় ভেতরের এক লাইনও চলে না (**deferred execution**); প্রতিবার `MoveNext()` কল হলে সেটি ঠিক আগের `yield return`-এর পর থেকে চালু হয়ে পরের ভ্যালু দিয়ে আবার পজ হয়ে যায়! ফলে অসীম ফিবোনাচি সিকোয়েন্সও O(1) র‍্যামে জেনারেট করা যায়!",
          en: "Writing `IEnumerator<T>` by hand is tedious, so C# provides **`yield return`** and **`yield break`**. The compiler transforms an iterator block into a hidden **state machine class**: calling the method executes **zero lines of its body** immediately (**deferred execution**). Each `MoveNext()` resumes right after the last `yield return`, computes the next item on demand, and pauses—making even infinite streams O(1) memory!",
        },
        {
          bn: "কিন্তু এই লেজি স্টেট মেশিনের একটি বিখ্যাত ফাঁদ আছে: তুমি যদি `yield return` মেথডের শুরুতে `ArgumentNullException.ThrowIfNull(source)` লেখো, তবে মেথড কল করার সময় সেটি থ্রো করবে না — অনেক পরে যখন কেউ `foreach` চালাবে তখন থ্রো করবে! এর সিনিয়র সমাধান: পাবলিক মেথডে সাথে সাথে ভ্যালিডেট করে একটি **local iterator function** রিটার্ন করা। আর **Extension Methods** (`public static class` + প্রথম প্যারামিটারে `this T`) দিয়ে যেকোনো টাইপ বা `IEnumerable<T>`-এ নিজের মেথড `items.WhereNonNull().Take(5)`-এর মতো ফ্লুয়েন্ট চেইনে জুড়ে দেওয়া যায়!",
          en: "That laziness creates a famous trap: putting `ArgumentNullException.ThrowIfNull(source)` directly inside a `yield return` method defers validation until enumeration begins! The idiomatic fix is an eager public wrapper that validates immediately and returns a **local iterator function**. Pair iterators with **Extension Methods** (`public static class` + `this T`) to chain custom transformations fluently—the exact design behind LINQ.",
        },
      ],
      analogy: {
        bn: "সাধারণ `List<T>` রিটার্ন করা হলো ১০০০টা পরোটা আগে থেকেই ভেজে বিশাল ট্রে-তে রাখা (জায়গা লাগে, নষ্ট হয় যদি কাস্টমার মাত্র ৩টা খায়)। `yield return` হলো লাইভ তাওয়া — কাস্টমার যখন `MoveNext()` বলে, ঠিক তখনই একটা গরম পরোটা ভেজে দেয়, আর ৩টার পর থেমে গেলে (`Take(3)`) বাকি ৯৯৭টা ভাজারই দরকার পড়ে না!",
        en: "Returning a `List<T>` pre-cooks 1,000 pancakes onto a huge tray even if the diner only wants 3. `yield return` is a made-to-order griddle: each `MoveNext()` cooks one fresh item on demand and stops immediately once the consumer has enough!",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: নিচের কোডে `var seq = Generate();` লাইনটি চালানোর পর (কিন্তু `foreach` না চালিয়ে!) কনসোলে কী প্রিন্ট হবে?\n`static IEnumerable<int> Generate() { Console.WriteLine(\"Started!\"); yield return 1; }`\n`var seq = Generate(); Console.WriteLine(\"After call\");`",
        en: "Predict first: what prints when `var seq = Generate(); Console.WriteLine(\"After call\");` runs (with no `foreach` yet)?\n`static IEnumerable<int> Generate() { Console.WriteLine(\"Started!\"); yield return 1; }`",
      },
      answer: {
        bn: "শুধুমাত্র **`After call`**! `\"Started!\"` একদমই প্রিন্ট হবে না, কারণ `yield return` থাকায় `Generate()` কল করলে শুধু একটি লেজি স্টেট মেশিন অবজেক্ট তৈরি হয় — প্রথম `MoveNext()` কল না করা পর্যন্ত বডির প্রথম লাইনও চলে না!",
        en: "Only **`After call`**! `\"Started!\"` never prints because calling an iterator method merely constructs the lazy state machine—its body does not start until the first `MoveNext()`.",
      },
    },
    visualizerId: "csharp-linq-pipeline",
    visualizerIntro: {
      bn: "নিচের পাইপলাইন ভিজ্যুয়ালাইজারে ধাপে ধাপে (pull-based) ডেটা প্রবাহ দেখো: কীভাবে প্রতিটি আইটেম একটার পর একটা `yield` ও এক্সটেনশন মেথডের মধ্য দিয়ে প্রবাহিত হয় — পুরো কালেকশন একবারে কপি না করেই!",
      en: "Step through the pull-based pipeline visualizer below to see items flow lazily one-by-one through iterator stages without materializing intermediate lists.",
    },
    codeExample: {
      title: {
        bn: "Lazy `yield return`, Eager Validation Wrapper ও Fluent Extension Methods (.NET 8)",
        en: "Lazy `yield return`, Eager Validation Wrapper & Fluent Extension Methods (.NET 8)",
      },
      description: {
        bn: "অসীম ফিবোনাচি জেনারেটর, `yield break`, eager validation সহ কাস্টম এক্সটেনশন মেথড (`Batch` ও `TakeUntil`) একসাথে চালিয়ে দেখো।",
        en: "A complete runnable program combining an infinite `yield return` Fibonacci stream, `yield break`, eager argument validation via a local iterator, and fluent extension methods.",
      },
      c: {
        code: `// This lesson focuses on C# Iterators (yield return) and Extension Methods.
// In C, lazy generators require manual state structs and function pointers.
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
        code: `// This lesson focuses on C# Iterators (yield return) and Extension Methods.
// Rust models lazy pipelines via the Iterator trait and extension traits.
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
        code: `// Stream an infinite Fibonacci sequence lazily in O(1) memory,
// stop as soon as value exceeds 30, and group into batches of 3!
var batches = Fibonacci()
    .TakeWhileLessThan(30)
    .Batch(3);

int batchNo = 1;
foreach (var batch in batches)
{
    Console.WriteLine($"Batch {batchNo++}: [{string.Join(", ", batch)}]");
}

// Eager validation fires IMMEDIATELY at call site (even without foreach!):
try
{
    _ = Fibonacci().Batch(0);
}
catch (ArgumentOutOfRangeException ex)
{
    Console.WriteLine($"Caught eagerly: {ex.ParamName}");
}

// Output:
// Batch 1: [0, 1, 1]
// Batch 2: [2, 3, 5]
// Batch 3: [8, 13, 21]
// Caught eagerly: size

static IEnumerable<long> Fibonacci()
{
    long a = 0, b = 1;
    while (true)
    {
        yield return a;
        (a, b) = (b, a + b);
    }
}

public static class SequenceExtensions
{
    public static IEnumerable<long> TakeWhileLessThan(this IEnumerable<long> source, long limit)
    {
        ArgumentNullException.ThrowIfNull(source);
        return Iterate();

        IEnumerable<long> Iterate()
        {
            foreach (long item in source)
            {
                if (item >= limit) yield break;
                yield return item;
            }
        }
    }

    public static IEnumerable<IReadOnlyList<T>> Batch<T>(this IEnumerable<T> source, int size)
    {
        // Eager validation happens BEFORE returning the lazy iterator!
        ArgumentNullException.ThrowIfNull(source);
        if (size <= 0) throw new ArgumentOutOfRangeException(nameof(size), "Batch size must be >= 1.");

        return Iterate();

        IEnumerable<IReadOnlyList<T>> Iterate()
        {
            var bucket = new List<T>(size);
            foreach (var item in source)
            {
                bucket.Add(item);
                if (bucket.Count == size)
                {
                    yield return bucket;
                    bucket = new List<T>(size);
                }
            }
            if (bucket.Count > 0)
                yield return bucket;
        }
    }
}`,
        note: {
          bn: "লক্ষ করো: `Fibonacci()` একটি `while (true)` অসীম লুপ — তবুও প্রোগ্রাম হ্যাং করেনি! কারণ `TakeWhileLessThan(30)`-এ `34 >= 30` হওয়া মাত্র `yield break` পুরো পাইপলাইন থামিয়ে দিয়েছে, আর `Batch(0)` `foreach` ছাড়াই সাথে সাথেই এক্সেপশন ছুড়েছে!",
          en: "Notice that `Fibonacci()` is an infinite `while (true)` loop, yet the program terminates cleanly because `yield break` stops pulling at `34 >= 30`, and `Batch(0)` throws eagerly at the call site!",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "`foreach` হলো `GetEnumerator()` + `MoveNext()` + `Current` + `Dispose()`", en: "`foreach` Lowers to `GetEnumerator()`, `MoveNext()`, `Current`, and `Dispose()`" },
        detail: {
          bn: "ইটারেটরের ভেতরে `try/finally` ব্লক রাখলে `break` বা এক্সেপশন হলেও `foreach`-এর `Dispose()` ওই `finally` ক্লিনআপ চালিয়ে দেয়।",
          en: "`try/finally` blocks inside a `yield` iterator reliably execute when `foreach` finishes or breaks early because `foreach` disposes the enumerator.",
        },
      },
      {
        title: { bn: "`yield return` = Deferred Execution & O(1) Streaming", en: "`yield return` Gives Deferred Execution & O(1) Memory Streaming" },
        detail: {
          bn: "কম্পাইলার একটি স্টেট মেশিন বানায় যা প্রতিবার `MoveNext()`-এ মাত্র একটি এলিমেন্ট তৈরি করে, ফলে বিশাল ফাইল বা অসীম ধারা সহজেই স্ট্রিম করা যায়।",
          en: "The compiler-generated state machine computes one element per `MoveNext()`, letting you stream huge or infinite sequences without buffering everything.",
        },
      },
      {
        title: { bn: "সর্বদা Wrapper + Local Iterator দিয়ে Eager Argument Validation করো", en: "Always Validate Arguments Eagerly With a Local Iterator Function" },
        detail: {
          bn: "`yield return` মেথডে সরাসরি `ThrowIfNull` লিখলে বাগ অনেক দেরিতে ধরা পড়ে; পাবলিক মেথডে ভ্যালিডেট করে লোকাল `Iterate()` রিটার্ন করো।",
          en: "Validate arguments in the outer non-iterator method, then delegate the `yield` loop to a local `Iterate()` function.",
        },
      },
      {
        title: { bn: "Extension Method মানেই টপ-লেভেল `static class` + `this T`", en: "Extension Methods Require a Top-Level `static class` + `this T`" },
        detail: {
          bn: "একই নামের আসল ইনস্ট্যান্স মেথড থাকলে ইনস্ট্যান্স মেথডই সবসময় জেতে; আর এক্সটেনশন মেথড `null` রিসিভারেও কল হয় (তাই ভেতরে নাল চেক রাখো!)।",
          en: "Real instance methods always take precedence over extensions, and calling an extension method on a `null` reference invokes the static method instead of throwing at the call site.",
        },
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "cs-iter-q1",
        question: {
          bn: "`yield return` ব্যবহার করা একটি মেথড কল করলে কখন তার ভেতরের কোড প্রথম চলতে শুরু করে?",
          en: "When does the body of a `yield return` iterator method actually start executing?",
        },
        options: [
          { bn: "মেথড কল করার সাথে সাথেই পুরো লুপ শেষ করে লিস্ট বানায়", en: "Immediately when called, computing all items up front" },
          { bn: "প্রথমবার ইটারেটরটির `MoveNext()` কল হওয়ার সময় (যেমন `foreach` বা `.ToList()` শুরু হলে)", en: "Only when the consumer calls `MoveNext()` for the first time (e.g., via `foreach` or `.ToList()`)" },
          { bn: "কম্পাইল টাইমেই সব ভ্যালু প্রি-কম্পিউট হয়ে যায়", en: "At compile time before the program runs" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "ইটারেটর মেথড কল করলে শুধু কম্পাইলার-জেনারেটেড স্টেট মেশিন অবজেক্টটি রিটার্ন হয়; প্রথম `MoveNext()` কল না হওয়া পর্যন্ত মেথডের প্রথম লাইনও এক্সিকিউট হয় না।",
          en: "Calling an iterator method returns a fresh state machine instance; execution begins only on the first `MoveNext()` call.",
        },
      },
      {
        id: "cs-iter-q2",
        question: {
          bn: "কোনো `yield return` মেথডে `ArgumentNullException.ThrowIfNull(source)` সরাসরি রাখলে কী সমস্যা হয়?",
          en: "What is the problem with placing `ArgumentNullException.ThrowIfNull(source)` directly inside a `yield return` method?",
        },
        options: [
          { bn: "কম্পাইল এরর হয়", en: "It fails to compile" },
          { bn: "ভ্যালিডেশন দেরি হয়ে যায় — `Method(null)` কল করলে এক্সেপশন থ্রো হয় না, বরং অনেক পরে `foreach` চালালে তবেই থ্রো হয়!", en: "Validation is deferred — calling `Method(null)` succeeds silently and only throws later when someone iterates the result" },
          { bn: "এটি মেমোরি লিক তৈরি করে", en: "It causes a memory leak" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "ডিবাগিংয়ে এটি ভয়ংকর, কারণ ভুল কল-সাইট আর এক্সেপশন-সাইট আলাদা হয়ে যায়। সমাধান: আউটার মেথডে `ThrowIfNull` করে একটি লোকাল `IEnumerable<T> Iterate()` রিটার্ন করা!",
          en: "Deferred validation separates the bug from its stack trace. Validate eagerly in the outer method, then return a local iterator function.",
        },
      },
      {
        id: "cs-iter-q3",
        question: {
          bn: "`yield break;` স্টেটমেন্ট একটি ইটারেটর ব্লকে কী কাজ করে?",
          en: "What does `yield break;` do inside an iterator method?",
        },
        options: [
          { bn: "ইটারেশন চিরতরে শেষ করে দেয় (পরবর্তী `MoveNext()` `false` রিটার্ন করে)", en: "Signals the end of the sequence (the current `MoveNext()` returns `false`)" },
          { bn: "শুধু ভেতরের `for` লুপ থেকে বের হয় কিন্তু ইটারেশন চলতে থাকে", en: "Breaks out of an inner loop while continuing the iterator" },
          { bn: "`OperationCanceledException` থ্রো করে", en: "Throws `OperationCanceledException`" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "`yield break;` মানে সিকোয়েন্সে আর কোনো এলিমেন্ট নেই — এটি ক্লিনলি `MoveNext()`-কে `false` রিটার্ন করিয়ে ইটারেশন শেষ করে (এবং `finally` ব্লক চালায়)।",
          en: "`yield break;` cleanly terminates the iterator state machine, running any enclosing `finally` blocks and returning `false` from `MoveNext()`.",
        },
      },
      {
        id: "cs-iter-q4",
        question: {
          bn: "একটি বৈধ C# Extension Method লেখার জন্য কোন শর্তটি বাধ্যতামূলক?",
          en: "Which rule is mandatory for declaring a valid C# Extension Method?",
        },
        options: [
          { bn: "মেথডটি যেকোনো `sealed` ক্লাসের ভেতরে লেখা যায়", en: "It can be declared inside any `sealed` instance class" },
          { bn: "এটি অবশ্যই একটি নন-জেনেরিক, নন-নেস্টেড `static class`-এর ভেতর `static` মেথড হতে হবে যার ১ম প্যারামিটারে `this` থাকবে", en: "It must be a `static` method inside a top-level, non-generic `static class` with `this` on the first parameter" },
          { bn: "এক্সটেনশন মেথড প্রাইভেট ফিল্ড সরাসরি অ্যাক্সেস করতে পারে", en: "Extension methods can directly access `private` fields of the extended type" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "এক্সটেনশন মেথড আসলে স্ট্যাটিক মেথডের সিনট্যাক্টিক সুগার — এটি টপ-লেভেল `static class`-এ থাকতে হয় এবং শুধু টাইপের `public`/`internal` মেম্বারই দেখতে পায়।",
          en: "Extension methods are compile-time sugar for static method calls, require a top-level non-generic `static class`, and respect encapsulation (no private field access).",
        },
      },
      {
        id: "cs-iter-q5",
        question: {
          bn: "`string? s = null;` এর ওপর যদি তুমি `s.IsNullOrBlank()` নামের একটি এক্সটেনশন মেথড কল করো, তবে কল-সাইটে কি `NullReferenceException` হবে?",
          en: "If `string? s = null;` and you call a custom extension method `s.IsNullOrBlank()`, does the call site itself throw `NullReferenceException`?",
        },
        options: [
          { bn: "হ্যাঁ, `null`-এর ওপর ডট (`.`) দিলেই সবসময় `NullReferenceException` হয়", en: "Yes, using `.` on `null` always throws `NullReferenceException`" },
          { bn: "না — কম্পাইলার এটিকে `StringExtensions.IsNullOrBlank(s)` স্ট্যাটিক কলে বদলে দেয়, তাই মেথডের ভেতরে `s` হিসেবে `null` পাস হয়!", en: "No — the compiler lowers it to `StringExtensions.IsNullOrBlank(s)`, passing `null` cleanly into the static method" },
          { bn: "এটি কম্পাইলই হবে না", en: "It does not compile" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "যেহেতু এক্সটেনশন মেথড কম্পাইল হয়ে সাধারণ স্ট্যাটিক মেথড কল হয়ে যায়, তাই `null` রিসিভারেও মেথড বডি চলে! তবে ডোমেইন এক্সটেনশনে `ArgumentNullException.ThrowIfNull` রাখা বা স্পষ্টভাবে `Null` নাম দেওয়া ভালো প্র্যাকটিস।",
          en: "Because extension calls compile to static calls, `null` receivers enter the method body without throwing at the call site—guard or explicitly document null handling.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Iterate through collections in C# (Iterators & yield)",
        author: "Microsoft Learn",
        section: { bn: "`yield return`, `yield break` & compiler state machine", en: "`yield return`, `yield break` & compiler state machine" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/iterators",
      },
      {
        title: "Extension Methods (C# Programming Guide)",
        author: "Microsoft Learn",
        section: { bn: "Syntax, binding rules & best practices", en: "Syntax, binding rules & best practices" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/extension-methods",
      },
      {
        title: "IEnumerable<T> Interface API Reference",
        author: "Microsoft Learn",
        section: { bn: "Core iteration contract in System.Collections.Generic", en: "Core iteration contract in System.Collections.Generic" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.ienumerable-1",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "Iterators ও Extension Methods-এর ৫টি স্তম্ভ",
          en: "5 Pillars of C# Iterators & Extension Methods",
        },
        intro: {
          bn: "LINQ শেখার ঠিক আগের ধাপ এটি — এই ৫টি ধারণা পরিষ্কার হলে পরের অধ্যায়ে `Where`/`Select`/`GroupBy` একদম কাঁচের মতো স্বচ্ছ মনে হবে!",
          en: "Master these five ideas and the next chapter on LINQ (`Where`, `Select`, `GroupBy`) will feel completely transparent.",
        },
        terms: [
          {
            term: "IEnumerable<T>",
            meaning: {
              bn: "একটি রিড-অনলি সিকোয়েন্স কন্ট্র্যাক্ট যার একটিই মূল মেথড আছে: `IEnumerator<T> GetEnumerator()`।",
              en: "The foundational read-only sequence interface exposing `IEnumerator<T> GetEnumerator()`.",
            },
          },
          {
            term: "IEnumerator<T>",
            meaning: {
              bn: "সিকোয়েন্সের ওপর হাঁটার কার্সার: `MoveNext()` (পরের ধাপে যাও), `Current` (বর্তমান আইটেম), এবং `Dispose()` (ক্লিনআপ)।",
              en: "The active iteration cursor providing `MoveNext()`, `Current`, and `IDisposable.Dispose()`.",
            },
          },
          {
            term: "yield return / yield break",
            meaning: {
              bn: "কম্পাইলারকে দিয়ে অটোমেটিক লেজি স্টেট মেশিন বানানোর কীওয়ার্ড — প্রতিবার `MoveNext()`-এ একটি মান দেয় বা স্ট্রিম থামায়।",
              en: "Keywords that instruct the compiler to generate a lazy state machine yielding one item per `MoveNext()` or ending the sequence.",
            },
          },
          {
            term: "Deferred Execution",
            meaning: {
              bn: "মেথড কল করার মুহূর্তে কাজ না করে, কনজিউমার যখন আইটেম চাইবে (`foreach` / `MoveNext`) তখন কাজ করা।",
              en: "Delaying computation until elements are actually pulled by an enumerator rather than when the query method is called.",
            },
          },
          {
            term: "Extension Method (`this T`)",
            meaning: {
              bn: "টপ-লেভেল `static class`-এ লেখা স্ট্যাটিক মেথড যা বিদ্যমান টাইপ পরিবর্তন না করেই ডট-নোটেশনে (`seq.MyOp()`) কল করা যায়।",
              en: "A static method in a top-level `static class` whose `this T` first parameter enables fluent dot-call syntax on existing types.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "ভুল পদ্ধতি: বিশাল রেঞ্জ পুরোটা `List<T>`-এ ভরে তারপর প্রথম ৩টি নেওয়া",
          en: "Anti-Pattern: Materializing an Entire `List<T>` Up Front Just to Read 3 Items",
        },
        intro: {
          bn: "ধরো তুমি ১,০০০,০০০ সংখ্যার ভেতর থেকে মাত্র প্রথম ৩টি জোড় বর্গ সংখ্যা খুঁজছো। ইগারভাবে পুরো লিস্ট বানালে বিশাল সময় ও র‍্যাম অপচয় হয়!",
          en: "Suppose you want the first 3 matching numbers from a 1,000,000-item scan. Eagerly building a full `List<long>` wastes both CPU and memory.",
        },
        lang: "csharp",
        code: `static List<long> ComputeAllEvenSquares(int limit)
{
    var results = new List<long>();
    int workCount = 0;
    for (int i = 1; i <= limit; i++)
    {
        workCount++;
        long sq = (long)i * i;
        if (sq % 2 == 0) results.Add(sq);
    }
    Console.WriteLine($"Eager work performed: {workCount} iterations, buffered {results.Count} items");
    return results;
}

var all = ComputeAllEvenSquares(100_000);
Console.WriteLine($"First 3: {all[0]}, {all[1]}, {all[2]}");`,
        output: `Eager work performed: 100000 iterations, buffered 50000 items
First 3: 4, 16, 36`,
        whyItFailed: [
          {
            bn: "আমাদের দরকার ছিল মাত্র **৩টি** সংখ্যা — কিন্তু ইগার লিস্ট ১,০০,০০০ বার লুপ চালিয়ে ৫০,০০০ সংখ্যা র‍্যামে জমিয়েছে!",
            en: "We only needed **3** numbers, yet eager materialization ran 100,000 iterations and buffered 50,000 items in memory.",
          },
          {
            bn: "ইনপুট যদি ১০ গিগাবাইট লগ ফাইল বা অসীম ডেটা স্ট্রিম হতো, তবে প্রোগ্রামটি `OutOfMemoryException` হয়ে ক্র্যাশ করত।",
            en: "On a 10 GB log file or infinite stream, eager buffering crashes with `OutOfMemoryException`.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: `foreach`-এর পর্দার আড়ালে `IEnumerator<T>` ম্যানুয়ালি চালানো",
            en: "Step 1: Peek Behind `foreach` by Driving `IEnumerator<T>` Manually",
          },
          explain: {
            bn: "`foreach` কোনো জাদু নয় — নিচের `using` + `while (e.MoveNext())` কোডটিই কম্পাইলার প্রতিবার জেনারেট করে!",
            en: "See the exact `GetEnumerator()` + `MoveNext()` + `Current` + `Dispose()` pattern every `foreach` loop lowers to.",
          },
          lang: "csharp",
          code: `IEnumerable<string> langs = ["C#", "F#", "Rust"];

using IEnumerator<string> enumerator = langs.GetEnumerator();
while (enumerator.MoveNext())
{
    Console.WriteLine($"Pulled: {enumerator.Current}");
}`,
          output: `Pulled: C#
Pulled: F#
Pulled: Rust`,
          breakdown: [
            {
              bn: "শুরুতে কার্সার প্রথম এলিমেন্টের *আগে* থাকে; তাই প্রথমেই `MoveNext()` কল করে তবেই `Current` পড়তে হয়।",
              en: "A fresh enumerator starts *before* index 0; you must call `MoveNext()` before reading `Current`.",
            },
            {
              bn: "`using` নিশ্চিত করে লুপ শেষ হলে বা `break` করলে `enumerator.Dispose()` অবশ্যই চলবে।",
              en: "`using` guarantees `Dispose()` runs even if the loop exits early via `break` or an exception.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: `yield return` দিয়ে লেজি স্ট্রিমিং — ১,০০,০০০-এর বদলে মাত্র ৬ ধাপ!",
            en: "Step 2: Stream Lazily With `yield return` — 6 Steps Instead of 100,000!",
          },
          explain: {
            bn: "আগের ইগার উদাহরণটাকে `yield return`-এ রূপান্তর করো। দেখো কীভাবে ৩টি সংখ্যা পাওয়ার সাথে সাথেই লুপ থেমে যায়!",
            en: "Convert the eager loop to `yield return` and watch execution pause and stop after just 6 iterations.",
          },
          lang: "csharp",
          code: `static IEnumerable<long> StreamEvenSquares(int limit)
{
    int workCount = 0;
    try
    {
        for (int i = 1; i <= limit; i++)
        {
            workCount++;
            long sq = (long)i * i;
            if (sq % 2 == 0)
                yield return sq;
        }
    }
    finally
    {
        Console.WriteLine($"Lazy work performed: {workCount} iterations (O(1) memory!)");
    }
}

var firstThree = new List<long>();
foreach (long n in StreamEvenSquares(100_000))
{
    firstThree.Add(n);
    if (firstThree.Count == 3) break; // Triggers Dispose() -> runs finally!
}

Console.WriteLine($"First 3: {string.Join(", ", firstThree)}");`,
          output: `Lazy work performed: 6 iterations (O(1) memory!)
First 3: 4, 16, 36`,
          breakdown: [
            {
              bn: "৩য় জোড় বর্গ (`i = 6 -> 36`) পাওয়া মাত্র `break` হয়েছে, ফলে `foreach` ইটারেটরকে `Dispose()` করেছে এবং `finally` ব্লক চলেছে — ১,০০,০০০-এর জায়গায় মাত্র **৬** ইটারেশন!",
              en: "Breaking after the 3rd match (`i = 6`) disposes the enumerator, running `finally` after just **6** iterations instead of 100,000.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: Wrapper + Local Iterator Function দিয়ে Eager Validation",
            en: "Step 3: Fix Deferred Argument Validation With a Local Iterator Function",
          },
          explain: {
            bn: "আউটার মেথডে `yield` না রেখে শুধু ভ্যালিডেশন করো, তারপর একটি লোকাল `Iterate()` ফাংশন রিটার্ন করো — এটাই .NET BCL-এর গোল্ড স্ট্যান্ডার্ড প্যাটার্ন!",
            en: "Keep `yield` inside a local function so argument validation in the public method throws immediately when called.",
          },
          lang: "csharp",
          code: `static IEnumerable<int> RepeatValue(int value, int count)
{
    // Runs IMMEDIATELY when RepeatValue(...) is called!
    if (count < 0)
        throw new ArgumentOutOfRangeException(nameof(count), "Count cannot be negative.");

    return Iterate();

    IEnumerable<int> Iterate()
    {
        for (int i = 0; i < count; i++)
            yield return value;
    }
}

Console.WriteLine(string.Join(", ", RepeatValue(7, 4)));

try
{
    var _ = RepeatValue(7, -1); // Throws right here, even without foreach!
}
catch (ArgumentOutOfRangeException ex)
{
    Console.WriteLine($"Validated immediately: {ex.ParamName}");
}`,
          output: `7, 7, 7, 7
Validated immediately: count`,
          breakdown: [
            {
              bn: "যেহেতু আউটার `RepeatValue` মেথডে কোনো `yield` নেই, তাই `if (count < 0)` সাথে সাথেই চলে — বাগ কল-সাইটেই ধরা পড়ে!",
              en: "Because the outer `RepeatValue` contains no `yield`, its guard clause executes synchronously at call time.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: Clean Extension Methods (`static class` + `this T`) দিয়ে ফ্লুয়েন্ট পাইপলাইন",
            en: "Step 4: Compose Fluent Pipelines With Extension Methods (`static class` + `this T`)",
          },
          explain: {
            bn: "নিজের কাস্টম `WhereBy` ও `MapBy` এক্সটেনশন মেথড লিখে দেখো — এভাবেই ঠিক `System.Linq.Enumerable` বানানো হয়েছে!",
            en: "Write your own mini-LINQ operators (`FilterBy` and `TransformBy`) using extension methods + `yield return` + `Func<>`.",
          },
          lang: "csharp",
          code: `int[] raw = [1, 2, 3, 4, 5, 6];

var result = raw
    .FilterBy(n => n % 2 == 0)
    .TransformBy(n => n * 10);

Console.WriteLine(string.Join(" -> ", result));

public static class MiniLinqExtensions
{
    public static IEnumerable<T> FilterBy<T>(this IEnumerable<T> source, Func<T, bool> predicate)
    {
        ArgumentNullException.ThrowIfNull(source);
        ArgumentNullException.ThrowIfNull(predicate);
        return Iterate();

        IEnumerable<T> Iterate()
        {
            foreach (var item in source)
                if (predicate(item))
                    yield return item;
        }
    }

    public static IEnumerable<TOut> TransformBy<TIn, TOut>(this IEnumerable<TIn> source, Func<TIn, TOut> map)
    {
        ArgumentNullException.ThrowIfNull(source);
        ArgumentNullException.ThrowIfNull(map);
        return Iterate();

        IEnumerable<TOut> Iterate()
        {
            foreach (var item in source)
                yield return map(item);
        }
    }
}`,
          output: `20 -> 40 -> 60`,
          breakdown: [
            {
              bn: "অভিনন্দন! তুমি মাত্র ৩টি কনসেপ্ট (Generics + `Func<>` + `yield return` Extension Method) জুড়ে নিজেই মিনি-LINQ তৈরি করে ফেলেছো!",
              en: "Generics + `Func<>` + `yield return` + Extension Methods = the exact architecture of .NET LINQ!",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "Iterator ও Extension Method কুইক চিটশিট",
          en: "Quick Cheat Sheet: Iterators & Extension Methods",
        },
        items: [
          {
            symbol: "yield return x;",
            context: { bn: "Iterator block", en: "Iterator block" },
            meaning: {
              bn: "`x` রিটার্ন করে স্টেট মেশিন পজ করে; পরের `MoveNext()`-এ পরের লাইন থেকে চালু হয়।",
              en: "Produces `x` and suspends the state machine until the next `MoveNext()` call.",
            },
          },
          {
            symbol: "yield break;",
            context: { bn: "Iterator block", en: "Iterator block" },
            meaning: {
              bn: "স্ট্রিম এখানেই শেষ করে `MoveNext()` থেকে `false` রিটার্ন করে।",
              en: "Ends iteration cleanly, returning `false` from `MoveNext()`.",
            },
          },
          {
            symbol: "this IEnumerable<T> src",
            context: { bn: "1st param of static method", en: "1st param of static method" },
            meaning: {
              bn: "মেথডটিকে এক্সটেনশন মেথড বানায় যাতে `src.MyMethod()` হিসেবে কল করা যায়।",
              en: "Declares an extension method callable with fluent `src.MyMethod()` syntax.",
            },
          },
          {
            symbol: "IEnumerable<T> Iterate()",
            context: { bn: "Local iterator pattern", en: "Local iterator pattern" },
            meaning: {
              bn: "আউটার মেথডে eager validation রেখে ইনার লোকাল ফাংশনে lazy `yield` আলাদা করে।",
              en: "Separates eager argument validation (outer method) from deferred `yield` execution (local function).",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "source.FilterBy(x => x > 0)",
          type: "Extension Method Call",
          value: "MiniLinqExtensions.FilterBy(source, x => x > 0)",
          explanation: {
            bn: "কম্পাইলার ডট-নোটেশনটিকে সরাসরি স্ট্যাটিক মেথড কলে অনুবাদ করে — কোনো রানটাইম ওভারহেড নেই।",
            en: "Compiled directly into a static method call with zero virtual-dispatch overhead.",
          },
        },
        {
          expr: "using var e = seq.GetEnumerator();",
          type: "IEnumerator<T>",
          value: "Disposable iteration cursor",
          explanation: {
            bn: "`IEnumerator<T>` `IDisposable` ইনহেরিট করে যাতে স্ট্রিম/ফাইল বা `yield finally` ব্লক নির্ভুলভাবে ক্লিন হয়।",
            en: "`IEnumerator<T>` extends `IDisposable` so file handles and `yield` `finally` blocks always clean up.",
          },
        },
        {
          expr: "File.ReadLines(path)",
          type: "IEnumerable<string>",
          value: "Lazy line-by-line yield stream",
          explanation: {
            bn: "`File.ReadAllLines` পুরো ফাইল র‍্যামে লোড করে, কিন্তু `File.ReadLines` লেজি ইটারেটর দিয়ে এক লাইন করে পড়ে!",
            en: "Unlike eager `File.ReadAllLines`, `File.ReadLines` streams one line at a time using an iterator.",
          },
        },
        {
          expr: "yield break;",
          type: "Iterator Termination",
          value: "MoveNext() -> false",
          explanation: {
            bn: "অসীম সিকোয়েন্স বা শর্তসাপেক্ষ স্ক্যানিংয়ে নির্দিষ্ট শর্ত মিললেই স্ট্রিম থামাতে ব্যবহৃত হয়।",
            en: "Terminates a sequence early once a stop condition is reached.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "Iterators ও Extension Methods-এর ৩টি আসল ফাঁদ",
        en: "3 Classic Traps With Iterators & Extension Methods",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: Deferred Argument-Validation Trap (Jon Skeet-এর বিখ্যাত ফাঁদ!)",
            en: "Trap 1: The Deferred Argument-Validation Trap in `yield` Methods",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `static IEnumerable<int> TakePositive(IEnumerable<int> source)
{
    // BUG: Inside a yield method, this check does NOT run on call!
    ArgumentNullException.ThrowIfNull(source);
    foreach (int n in source)
        if (n > 0) yield return n;
}

var query = TakePositive(null!); // Does NOT throw here! Bug hides silently...
Console.WriteLine("Passed null without error?!");
foreach (int x in query) Console.WriteLine(x); // Finally explodes far away!`,
          errorOutput: `Passed null without error?!
Unhandled exception. System.ArgumentNullException: Value cannot be null. (Parameter 'source')`,
          correctCode: `static IEnumerable<int> TakePositive(IEnumerable<int> source)
{
    ArgumentNullException.ThrowIfNull(source); // Throws IMMEDIATELY at call site!
    return Iterate();

    IEnumerable<int> Iterate()
    {
        foreach (int n in source)
            if (n > 0) yield return n;
    }
}`,
          explanation: {
            bn: "`yield return` মেথডে সব লাইন স্টেট মেশিনের `MoveNext()`-এ চলে যায়, তাই `ThrowIfNull` কল-সাইটে চলে না। আউটার মেথডে ভ্যালিডেট করে লোকাল `Iterate()` রিটার্ন করাই সঠিক প্যাটার্ন।",
            en: "Everything inside an iterator method moves into `MoveNext()`, deferring validation until enumeration starts. Split validation (outer method) from `yield` (local function).",
          },
        },
        {
          title: {
            bn: "Trap 2: `foreach` চলাকালীন কালেকশন মডিফাই করা (`InvalidOperationException`)",
            en: "Trap 2: Mutating a Collection While Iterating With `foreach` (`InvalidOperationException`)",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `var scores = new List<int> { 10, -5, 20, -1 };
foreach (int s in scores)
{
    if (s < 0)
        scores.Remove(s); // Mutates List<T> version during enumeration!
}`,
          errorOutput: `Unhandled exception. System.InvalidOperationException: Collection was modified; enumeration operation may not execute.`,
          correctCode: `var scores = new List<int> { 10, -5, 20, -1 };
// Option 1: Built-in RemoveAll (O(n) in-place!)
scores.RemoveAll(s => s < 0);
Console.WriteLine(string.Join(", ", scores)); // 10, 20`,
          explanation: {
            bn: "`List<T>` একটি ইন্টারনাল `_version` কাউন্টার রাখে; ইটারেশনের মাঝে `Add`/`Remove` করলে ভার্সন বদলে যায় এবং পরের `MoveNext()` ক্র্যাশ করে। `RemoveAll` বা নতুন সিকোয়েন্স ফিল্টার ব্যবহার করো।",
            en: "`List<T>` tracks an internal version counter checked on every `MoveNext()`. Use `RemoveAll` for in-place filtering or build a new filtered sequence.",
          },
        },
        {
          title: {
            bn: "Trap 3: নন-স্ট্যাটিক বা নেস্টেড ক্লাসে Extension Method লেখা (`CS1106` / `CS1109`)",
            en: "Trap 3: Declaring an Extension Method Outside a Top-Level `static class` (`CS1106`)",
          },
          severity: "compile-error",
          lang: "csharp",
          incorrectCode: `public class StringHelper // Missing 'static'!
{
    public static string Truncate(this string text, int maxLen)
        => text.Length <= maxLen ? text : text[..maxLen];
}`,
          errorOutput: `error CS1106: Extension method must be defined in a non-generic static class`,
          correctCode: `public static class StringExtensions
{
    public static string Truncate(this string text, int maxLen)
    {
        ArgumentNullException.ThrowIfNull(text);
        if (maxLen < 0) throw new ArgumentOutOfRangeException(nameof(maxLen));
        return text.Length <= maxLen ? text : text[..maxLen];
    }
}`,
          explanation: {
            bn: "এক্সটেনশন মেথড রাখতে হবে একটি টপ-লেভেল (নেস্টেড নয়), নন-জেনেরিক `static class`-এ (তবে মেথড নিজে জেনেরিক হতে পারে, যেমন `Batch<T>`!)।",
            en: "The enclosing class must be top-level, non-generic, and `static`—while individual extension methods inside it may freely be generic (`Batch<T>`).",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "Iterator State Machine ও Extension Method ডিজাইন ডিসিপ্লিন",
          en: "State Machine Internals & Extension Method Design Discipline",
        },
        intro: {
          bn: "সিনিয়র .NET লাইব্রেরি ডিজাইনাররা এক্সটেনশন মেথড কোথায় ও কীভাবে রাখে — এবং কখন `IEnumerable<T>` এর বদলে `IReadOnlyList<T>` নেয় — তা জানা খুব জরুরি।",
          en: "Great .NET library authors know both how iterator state machines behave on re-enumeration and how to keep extension namespaces clean.",
        },
        blocks: [
          {
            title: {
              bn: "১. `yield` ইটারেটর দুবার লুপ করলে কী হয়?",
              en: "1. What Happens When You Enumerate a `yield` Sequence Twice?",
            },
            body: {
              bn: "একটি `yield` মেথড রিটার্ন করা `IEnumerable<T>` প্রতিবার `foreach` চালালে প্রথম থেকে **আবার** চলে! ডেটাবেস কল বা হেভি কম্পিউটেশন থাকলে দুবার `foreach` করলে কাজটি দুবার হয়ে যাবে — সেক্ষেত্রে একবার `.ToList()` করে ম্যাটেরিয়ালাইজ করো (পরের LINQ অধ্যায়ে আরও গভীরে দেখবে!)।",
              en: "Every `foreach` over a `yield` iterator starts a fresh state machine from the top—re-running all side effects and computations. Materialize once (`.ToList()`) if you need multiple passes.",
            },
          },
          {
            title: {
              bn: "২. `object`-এর ওপর Extension Method লিখো না + সঠিক Namespace রাখো",
              en: "2. Never Extend `object` Polluting IntelliSense; Scope Namespaces Carefully",
            },
            body: {
              bn: "`this object x`-এ এক্সটেনশন লিখলে পুরো প্রজেক্টের প্রতিটি ভ্যারিয়েবলের IntelliSense নোংরা হয়ে যায়! সুনির্দিষ্ট টাইপ (`this IEnumerable<T>`, `this string`, `this IServiceCollection`) এক্সটেন্ড করো এবং প্রাসঙ্গিক নেমস্পেসে রাখো।",
              en: "Extending `this object` pollutes autocomplete on every expression in the solution. Target narrow interfaces (`this IEnumerable<T>`, `this IServiceCollection`) and place extensions in cohesive namespaces.",
            },
          },
        ],
        checklist: [
          {
            bn: "বড় ডেটা বা স্ট্রিম প্রসেসিংয়ে পুরো `List<T>` রিটার্ন না করে `yield return` দিয়ে লেজি স্ট্রিম করো।",
            en: "Use `yield return` to stream large or open-ended sequences in O(1) memory.",
          },
          {
            bn: "প্রতিটি `yield` মেথডে আউটার ওয়্যার্যাপার + লোকাল `Iterate()` দিয়ে eager validation নিশ্চিত করো।",
            en: "Pair every public iterator method with eager parameter validation and a local `Iterate()` function.",
          },
          {
            bn: "এক্সটেনশন মেথড টপ-লেভেল `static class`-এ রাখো এবং রিসিভারের ওপর নাল চেক করো।",
            en: "Declare extension methods in top-level `static` classes and guard against `null` receivers.",
          },
          {
            bn: "ফাইল লাইন-বাই-লাইন পড়তে `File.ReadAllLines` নয়, লেজি `File.ReadLines` ব্যবহার করো।",
            en: "Prefer lazy `File.ReadLines` over eager `File.ReadAllLines` for large text files.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: `Windowed<T>(int size)` Sliding-Window এক্সটেনশন মেথড লেখো",
          en: "Mini Challenge: Write a Lazy `Windowed<T>(int size)` Extension Method",
        },
        prompt: {
          bn: "`SequenceWindowExtensions` নামে একটি `public static class`-এ `public static IEnumerable<T[]> Windowed<T>(this IEnumerable<T> source, int size)` লেখো। ইনপুট `[1, 2, 3, 4, 5]` ও `size = 3` হলে এটি লেজিভাবে `[1, 2, 3]`, `[2, 3, 4]`, `[3, 4, 5]` রিটার্ন করবে। `source == null` বা `size <= 0` হলে **সাথে সাথেই** (eagerly) এক্সেপশন ছুড়বে!",
          en: "Implement `public static IEnumerable<T[]> Windowed<T>(this IEnumerable<T> source, int size)` in `public static class SequenceWindowExtensions`. For `[1, 2, 3, 4, 5]` with `size = 3`, lazily yield `[1, 2, 3]`, `[2, 3, 4]`, `[3, 4, 5]`. Validate `source` and `size` eagerly!",
        },
        hint: {
          bn: "একটি `Queue<T>(size)` রাখো; প্রতি এলিমেন্টে `Enqueue` করো, `queue.Count == size` হলে `yield return queue.ToArray();` করে তারপর `queue.Dequeue()` করো!",
          en: "Maintain a `Queue<T>(size)`: enqueue each item, and once `queue.Count == size`, `yield return queue.ToArray();` then `queue.Dequeue()`.",
        },
        lang: "csharp",
        sampleSolution: `int[] data = [1, 2, 3, 4, 5];
foreach (var win in data.Windowed(3))
{
    Console.WriteLine($"[{string.Join(", ", win)}]");
}

public static class SequenceWindowExtensions
{
    public static IEnumerable<T[]> Windowed<T>(this IEnumerable<T> source, int size)
    {
        ArgumentNullException.ThrowIfNull(source);
        if (size <= 0)
            throw new ArgumentOutOfRangeException(nameof(size), "Window size must be positive.");

        return Iterate();

        IEnumerable<T[]> Iterate()
        {
            var window = new Queue<T>(size);
            foreach (var item in source)
            {
                window.Enqueue(item);
                if (window.Count == size)
                {
                    yield return window.ToArray();
                    window.Dequeue();
                }
            }
        }
    }
}`,
      },
      nextBridge: {
        text: {
          bn: "তুমি এখন Generics, Nullable Safety, Delegates/Lambdas, `yield` Iterators এবং Extension Methods — **LINQ-এর প্রতিটি গিয়ার** হাতে বানিয়ে দেখেছো! এবার সময় পুরো LINQ-কে মাস্টার করার: `Where`/`Select`/`SelectMany`/`GroupBy`/`Join`, Deferred Execution, Multiple Enumeration Trap, আর **`IQueryable<T>` (SQL) বনাম `IEnumerable<T>`**!",
          en: "You have built every single gear that powers LINQ—Generics, Lambdas, `yield` Iterators, and Extension Methods. **Now it's time for full LINQ Mastery: `Where`, `SelectMany`, `GroupBy`, `Join`, Multiple Enumeration traps, and `IQueryable<T>` vs. `IEnumerable<T>`!**",
        },
        nextSlug: "csharp-linq-mastery",
        nextTitle: { bn: "LINQ Mastery (`IEnumerable` vs `IQueryable`)", en: "LINQ Mastery (`IEnumerable` vs `IQueryable`)" },
      },
    },
  },
];
