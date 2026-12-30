import type { BiText, PlannedTopicCard } from "@/types/content";

export interface CSharpTierMeta {
  tier: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  title: BiText;
  subtitle: BiText;
  badge: string;
  books: string;
}

export const CSHARP_TIERS: CSharpTierMeta[] = [
  {
    tier: 0,
    badge: "L0–L1 · ZERO",
    title: {
      bn: "একদম শুরু: .NET 10 সেটআপ, `dotnet run app.cs` ও C# বেসিক",
      en: "Zero / Absolute Beginner: .NET 10 Setup & C# Basics",
    },
    subtitle: {
      bn: "প্রথম দিন থেকে শুরু — .NET SDK, file-based apps (`dotnet run app.cs`), `.csproj`, ভ্যারিয়েবল, কন্ট্রোল ফ্লো, লুপ, অ্যারে ও মেথড।",
      en: "Start from zero — .NET SDK, file-based apps (`dotnet run app.cs`), `.csproj`, variables, control flow, loops, arrays, and methods.",
    },
    books: "Microsoft Learn (.NET 10 / C# 13–14) · W3Schools C# · C# in a Nutshell (Ch. 1–2)",
  },
  {
    tier: 1,
    badge: "L2 · FOUNDATION",
    title: {
      bn: "কোর C#, OOP, ডিবাগিং ও কালেকশন",
      en: "Core Foundation: OOP, Debugging & Collections",
    },
    subtitle: {
      bn: "ক্লাস, ইনহেরিটেন্স, ইন্টারফেস, স্ট্রাক্ট বনাম ক্লাস, `field` কিওয়ার্ড, Result pattern বনাম এক্সেপশন ও `List`/`Dictionary`/`FrozenDictionary`।",
      en: "Classes, inheritance, interfaces, structs vs classes, `field` keyword, exceptions vs Result pattern, and core collections.",
    },
    books: "Microsoft Learn · C# in a Nutshell (Ch. 3, 6–7) · CLR via C# (Part II)",
  },
  {
    tier: 2,
    badge: "L3 · BUILDER / JUNIOR",
    title: {
      bn: "মডার্ন C# (Generics, LINQ, Async & C# 13/14)",
      en: "Builder / Junior: Modern C# & C# 13/14",
    },
    subtitle: {
      bn: "Generics (`allows ref struct`), Nullable, Delegates/Lambdas, LINQ (`CountBy`/`AggregateBy`), Records, C# 13/14 Extension Members, Streams/JSON ও `async`/`await`।",
      en: "Generics (`allows ref struct`), nullability, delegates/lambdas, LINQ (`CountBy`/`AggregateBy`), records, C# 13/14 features, streams/JSON, and async/await.",
    },
    books: "C# in Depth, 4e (Jon Skeet) · Microsoft Learn (C# 13/14) · devblogs.microsoft.com/dotnet",
  },
  {
    tier: 3,
    badge: "L4 · PRACTICAL / MID",
    title: {
      bn: ".NET ব্যাকএন্ড: ASP.NET Core 9/10, DI, EF Core ও টেস্টিং",
      en: "Practical / Mid: ASP.NET Core 9/10, DI, EF Core & Testing",
    },
    subtitle: {
      bn: "মিডলওয়্যার, DI ও Keyed Services, Minimal API, Blazor Render Modes, EF Core/Dapper, GraphQL, Hangfire/Quartz, Serilog, Testcontainers, Health Checks ও Versioning।",
      en: "Middleware, DI, Minimal APIs, Blazor Render Modes, EF Core/Dapper, GraphQL, Hangfire/Quartz, Serilog, Testcontainers, Health Checks & API Versioning.",
    },
    books: "ASP.NET Core in Action, 3e · Database Internals (Petrov) · Microsoft Learn · Milan Jovanović",
  },
  {
    tier: 4,
    badge: "L5 · PRODUCTION / SENIOR",
    title: {
      bn: "প্রোডাকশন কনকারেন্সি, মেমোরি সেফটি ও Async স্টেট মেশিন",
      en: "Production / Senior: Concurrency, Safety & Async Internals",
    },
    subtitle: {
      bn: "Stack vs Heap, `Lock`, Async State Machine, ThreadPool/`Channel<T>`, Reflection/Source Generators, PLINQ/Dataflow, OWASP/Data Protection, Key Vault ও Azure বেসিক।",
      en: "Stack/heap, `Lock`, async internals, ThreadPool/`Channel<T>`, Source Generators, PLINQ/Dataflow, OWASP, Data Protection, Key Vault & Azure basics.",
    },
    books: "OSTEP (Threads/Locks) · APUE 3e · Stephen Toub (.NET Blog) · Microsoft Learn Diagnostics",
  },
  {
    tier: 5,
    badge: "L6–L7 · SCALE / STAFF",
    title: {
      bn: "স্কেল ও আর্কিটেকচার: VSA, Modular Monolith, Outbox ও Observability",
      en: "Scale / Staff: Modular Monolith, VSA, Outbox & Native AOT",
    },
    subtitle: {
      bn: "SOLID ও DDD, Vertical Slice, Modular Monolith, Transactional Outbox, CQRS + MediatR, Kafka/RabbitMQ/MassTransit এবং YARP API Gateway।",
      en: "SOLID & DDD, Vertical Slice, Modular Monolith, Transactional Outbox, CQRS + MediatR, Kafka/RabbitMQ/MassTransit & YARP API Gateway.",
    },
    books: "Domain-Driven Design (Eric Evans) · DDIA (Kleppmann) · System Design Interview 2e · Milan Jovanović",
  },
  {
    tier: 6,
    badge: "L8–L9+ · PRINCIPAL / FELLOW",
    title: {
      bn: "CLR/RyuJIT, GC DATAS, `Span<T>` ও প্রোডাকশন ওয়ার-রুম ডিবাগিং",
      en: "Principal / Fellow: CLR/JIT, GC DATAS, `Span<T>` & War-Room Debugging",
    },
    subtitle: {
      bn: "CLR/RyuJIT PGO, GC DATAS, `Span<T>`, .NET Aspire 13, GitHub Actions CI/CD, K8s, `Microsoft.Extensions.AI`, Agent Framework, C# MCP Server ও ওয়ার-রুম।",
      en: "CLR/JIT PGO, GC DATAS, `Span<T>`, .NET Aspire 13, GitHub Actions CI/CD, K8s, Agent Framework, C# MCP servers & outage war-rooms.",
    },
    books: "CLR via C#, 4e · Pro .NET Memory Management, 2e · Stephen Toub (.NET 9/10 Performance)",
  },
];

// All 40/40 C# & .NET syllabus lessons (L0–L1 → L8–L9+) are LIVE!
export const CSHARP_PLANNED_ITEMS: PlannedTopicCard[] = [];

export const CSHARP_LEGACY_TIER_MAP: Record<string, 0 | 1 | 2 | 3 | 4 | 5 | 6> = {
  "dotnet-aspnetcore-di": 3,
  "efcore-sql-query-tuning": 3,
  "stack-vs-heap": 4,
  "memory-safety-models": 4,
  "locks-deadlock-event-loop": 4,
  "system-architecture-solid-ddd": 5,
};
