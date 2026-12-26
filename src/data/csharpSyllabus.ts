import type { BiText, PlannedTopicCard } from "@/types/content";

export interface CSharpTierMeta {
  tier: 0 | 1 | 2 | 3 | 4;
  title: BiText;
  subtitle: BiText;
  badge: string;
  books: string;
}

export const CSHARP_TIERS: CSharpTierMeta[] = [
  {
    tier: 0,
    badge: "TIER 0 · ZERO",
    title: {
      bn: "একদম শুরু: .NET সেটআপ ও C# বেসিক",
      en: "Zero / Absolute Beginner: Setup & C# Basics",
    },
    subtitle: {
      bn: "প্রথম দিন থেকে শুরু — .NET SDK, CLI, ভ্যারিয়েবল, কন্ট্রোল ফ্লো, লুপ, অ্যারে ও মেথড।",
      en: "Start from zero — .NET SDK, CLI, variables, control flow, loops, arrays, and methods.",
    },
    books: "W3Schools C# · Microsoft Learn · C# 12 in a Nutshell (Ch. 1–2)",
  },
  {
    tier: 1,
    badge: "TIER 1 · CORE OOP",
    title: {
      bn: "কোর C#, OOP, ডিবাগিং ও কালেকশন",
      en: "Core C#, OOP, Debugging & Collections",
    },
    subtitle: {
      bn: "ক্লাস, ইনহেরিটেন্স, ইন্টারফেস, স্ট্রাক্ট বনাম ক্লাস, এক্সেপশন হ্যান্ডলিং ও `List`/`Dictionary`/`HashSet`।",
      en: "Classes, inheritance, interfaces, structs vs classes, exceptions, debugging, and core collections.",
    },
    books: "W3Schools C# · C# 12 in a Nutshell (Ch. 3, 6–7) · CLR via C# (Part II)",
  },
  {
    tier: 2,
    badge: "TIER 2 · MODERN C#",
    title: {
      bn: "মডার্ন ও ইন্টারমিডিয়েট C#",
      en: "Modern & Intermediate C#",
    },
    subtitle: {
      bn: "Generics, Nullable, Delegates/Lambdas, LINQ, Records, Streams ও `async`/`await` ফান্ডামেন্টালস।",
      en: "Generics, nullability, delegates/lambdas, LINQ, records, streams/JSON, and async/await fundamentals.",
    },
    books: "C# in Depth, 4e (Jon Skeet) · C# 12 in a Nutshell · Microsoft Learn",
  },
  {
    tier: 3,
    badge: "TIER 3 · BACKEND",
    title: {
      bn: ".NET ব্যাকএন্ড, ASP.NET Core ও ডেটা",
      en: ".NET Backend, ASP.NET Core & Data",
    },
    subtitle: {
      bn: "মিডলওয়্যার, DI, EF Core, Minimal API, Auth/JWT, রেজিলিয়েন্স, টেস্টিং ও Docker ডিপ্লয়মেন্ট।",
      en: "Middleware, DI, EF Core, Minimal APIs, Auth/JWT, resilience, testing, and Docker deployment.",
    },
    books: "ASP.NET Core in Action, 3e (Andrew Lock) · Microsoft Learn",
  },
  {
    tier: 4,
    badge: "TIER 4 · TOP 1%",
    title: {
      bn: "সিনিয়র / টপ ১% CLR, GC ও প্রোডাকশন পারফরম্যান্স",
      en: "Senior / Top 1% CLR, GC & Production Engineering",
    },
    subtitle: {
      bn: "মেমোরি লেআউট, GC জেনারেশন, `Span<T>`, `async` স্টেট মেশিন, ThreadPool, প্রোফাইলিং ও Native AOT।",
      en: "Memory layout, GC generations, `Span<T>`, async state machines, ThreadPool, diagnostics, and Native AOT.",
    },
    books: "CLR via C#, 4e · Pro .NET Memory Management, 2e · Microsoft Learn",
  },
];

// All 37/37 C# & .NET syllabus lessons (Tiers 0–4) are LIVE!
export const CSHARP_PLANNED_ITEMS: PlannedTopicCard[] = [];

export const CSHARP_LEGACY_TIER_MAP: Record<string, 0 | 1 | 2 | 3 | 4> = {
  "dotnet-aspnetcore-di": 3,
  "efcore-sql-query-tuning": 3,
  "stack-vs-heap": 4,
  "memory-safety-models": 4,
  "locks-deadlock-event-loop": 4,
  "system-architecture-solid-ddd": 4,
};
