import type { RoleCategory, RoleItem, RoleLevel } from "@/types/content";
import { AI_DATA_ROLES } from "./roles/aiDataRoles";
import { ENGINEERING_ROLES } from "./roles/engineeringRoles";
import { INFRA_SECURITY_ROLES } from "./roles/infraSecurityRoles";
import { LADDER_META_BY_ID } from "./roles/ladderMeta";
import { LEADERSHIP_PRODUCT_ROLES } from "./roles/leadershipProductRoles";

const LEGACY_ROLES: RoleItem[] = [
  {
    slug: "dotnet-backend-developer",
    title: {
      bn: ".NET ব্যাকএন্ড ডেভেলপার",
      en: ".NET Backend Developer",
    },
    shortTitle: {
      bn: ".NET ব্যাকএন্ড",
      en: ".NET Backend",
    },
    status: "live",
    category: "Software Engineering",
    icon: "Server",
    accent: "violet",
    tagline: {
      bn: "ASP.NET Core API, EF Core, SQL টিউনিং, DI লাইফটাইম ও প্রোডাকশন-রেডি ব্যাকএন্ড সার্ভিস তৈরি করা।",
      en: "Build production ASP.NET Core APIs with clean DI, fast EF Core & SQL queries, and resilient backend services.",
    },
    whatTopLevelDoes: {
      bn: "একজন **টপ-লেভেল .NET ইঞ্জিনিয়ার** শুধু API বা CRUD কোড লেখেন না — তিনি .NET রানটাইমের ভেতরে মেমোরি ও GC প্রেসার বুঝে কোড অপটিমাইজ করেন, DI captive dependency বাগ এড়ান, ধীর SQL ও N+1 কোয়েরি ঠিক করেন, থ্রেড-সেফ কনকারেন্সি নিশ্চিত করেন এবং OWASP সিকিউরিটি ডিফল্টভাবে ধরে রাখেন। সহজ কথায়: তিনি **একটি নির্দিষ্ট সার্ভিসকে** C#/.NET দিয়ে অত্যন্ত দ্রুত, নিরাপদ ও নির্ভুলভাবে বানান ও অপটিমাইজ করেন। (অন্যদিকে একজন System Architect ঠিক করেন পুরো কোম্পানির **একাধিক সার্ভিস, ডেটাবেস, নেটওয়ার্ক ও টিম** একসাথে কীভাবে স্কেল ও বিবর্তিত হবে।)",
      en: "A **top-level .NET Engineer** goes far beyond writing CRUD endpoints — they master CLR memory & GC pressure, ASP.NET Core middleware & DI lifetimes (avoiding captive dependencies), EF Core & SQL query tuning (killing N+1 queries and full table scans), thread-safe concurrency, and OWASP API defenses. In short: they make **a service deeply fast, safe, and rock-solid in C#/.NET**. (By contrast, a System Architect decides how **multiple services, databases, teams, and trade-offs** fit together and evolve over years.)",
    },
    levels: [
      {
        id: "junior",
        label: { bn: "জুনিয়র (Junior)", en: "Junior" },
        description: {
          bn: "একদম শুরু থেকে Tier 0–1 C# ও OOP ফাউন্ডেশন, মেমোরি বেসিক এবং ASP.NET Core রিকোয়েস্ট পাইপলাইনের ভিত্তি।",
          en: "Build from zero through Tier 0–1 C# & OOP foundations, memory basics, and the ASP.NET Core request pipeline.",
        },
        items: [
          {
            lessonSlug: "csharp-setup-hello-world",
            title: { bn: "Tier 0 · .NET SDK, CLI ও প্রথম প্রোগ্রাম", en: "Tier 0 · .NET SDK, CLI & First Program" },
            priority: "core",
          },
          {
            lessonSlug: "csharp-variables-data-types",
            title: { bn: "Tier 0 · ভ্যারিয়েবল, ডেটা টাইপ ও TryParse", en: "Tier 0 · Variables, Data Types & TryParse" },
            priority: "core",
          },
          {
            lessonSlug: "csharp-operators-strings-control",
            title: { bn: "Tier 0 · অপারেটর, স্ট্রিং ও কন্ট্রোল ফ্লো", en: "Tier 0 · Operators, Strings & Control Flow" },
            priority: "core",
          },
          {
            lessonSlug: "csharp-loops-arrays",
            title: { bn: "Tier 0 · লুপ ও অ্যারে", en: "Tier 0 · Loops & Arrays" },
            priority: "core",
          },
          {
            lessonSlug: "csharp-methods-parameters",
            title: { bn: "Tier 0 · মেথড ও প্যারামিটার (ref/out/in)", en: "Tier 0 · Methods & Parameters (ref/out/in)" },
            priority: "core",
          },
          {
            lessonSlug: "csharp-classes-constructors-properties",
            title: { bn: "Tier 1 · ক্লাস, কনস্ট্রাক্টর ও প্রপার্টি", en: "Tier 1 · Classes, Constructors & Properties" },
            priority: "core",
          },
          {
            lessonSlug: "csharp-inheritance-polymorphism",
            title: { bn: "Tier 1 · ইনহেরিটেন্স ও পলিমরফিজম", en: "Tier 1 · Inheritance & Polymorphism" },
            priority: "core",
          },
          {
            lessonSlug: "csharp-abstraction-interfaces-enums-structs",
            title: { bn: "Tier 1 · অ্যাবস্ট্রাকশন, ইন্টারফেস, Enum ও Struct", en: "Tier 1 · Abstraction, Interfaces, Enums & Structs" },
            priority: "core",
          },
          {
            lessonSlug: "csharp-exceptions-debugging",
            title: { bn: "Tier 1 · এক্সেপশন হ্যান্ডলিং ও ডিবাগিং", en: "Tier 1 · Exception Handling & Debugging" },
            priority: "core",
          },
          {
            lessonSlug: "csharp-collections-namespaces",
            title: { bn: "Tier 1 · কোর কালেকশন ও নেমস্পেস", en: "Tier 1 · Core Collections & Namespaces" },
            priority: "core",
          },
          {
            lessonSlug: "bytes-and-addresses",
            title: { bn: "বাইট ও মেমোরি অ্যাড্রেস", en: "Bytes & Memory Addresses" },
            priority: "recommended",
          },
          {
            lessonSlug: "stack-vs-heap",
            title: { bn: "স্ট্যাক বনাম হিপ (C# struct/class)", en: "Stack vs Heap (C# struct/class)" },
            priority: "core",
          },
          {
            lessonSlug: "dotnet-aspnetcore-di",
            title: { bn: "ASP.NET Core পাইপলাইন ও DI লাইফটাইম", en: "ASP.NET Core Pipeline & DI Lifetimes" },
            priority: "core",
          },
          {
            lessonSlug: "problem-solving-big-o",
            title: { bn: "প্রবলেম সলভিং ও Big-O গ্রোথ", en: "Problem Solving & Big-O Growth" },
            priority: "core",
          },
        ],
      },
      {
        id: "mid",
        label: { bn: "মিড-লেভেল (Mid)", en: "Mid-Level" },
        description: {
          bn: "Tier 2 মডার্ন C# (Generics, LINQ, Records, Async/Await), EF Core ও SQL টিউনিং, নেটওয়ার্কিং বেসিক এবং API সিকিউরিটি।",
          en: "Master Tier 2 Modern C# (Generics, LINQ, Records, Async/Await), EF Core & SQL tuning, HTTP/TCP/TLS, and OWASP API defense.",
        },
        items: [
          {
            lessonSlug: "csharp-generics-variance",
            title: { bn: "Tier 2 · Generics, Constraints ও Variance", en: "Tier 2 · Generics, Constraints & Variance" },
            priority: "core",
          },
          {
            lessonSlug: "csharp-nullable-types",
            title: { bn: "Tier 2 · Nullable Value ও Reference Types", en: "Tier 2 · Nullable Value & Reference Types" },
            priority: "core",
          },
          {
            lessonSlug: "csharp-delegates-events-lambdas",
            title: { bn: "Tier 2 · Delegates, Events, Lambdas ও Closures", en: "Tier 2 · Delegates, Events, Lambdas & Closures" },
            priority: "core",
          },
          {
            lessonSlug: "csharp-iterators-extensions",
            title: { bn: "Tier 2 · Iterators (yield) ও Extension Methods", en: "Tier 2 · Iterators (yield) & Extension Methods" },
            priority: "core",
          },
          {
            lessonSlug: "csharp-linq-mastery",
            title: { bn: "Tier 2 · LINQ Mastery ও Deferred Execution", en: "Tier 2 · LINQ Mastery & Deferred Execution" },
            priority: "core",
          },
          {
            lessonSlug: "csharp-modern-records-patterns",
            title: { bn: "Tier 2 · Records, Tuples ও Pattern Matching", en: "Tier 2 · Records, Tuples & Pattern Matching" },
            priority: "core",
          },
          {
            lessonSlug: "csharp-files-streams-json",
            title: { bn: "Tier 2 · Files, Streams, IDisposable ও JSON", en: "Tier 2 · Files, Streams, IDisposable & JSON" },
            priority: "core",
          },
          {
            lessonSlug: "csharp-async-await",
            title: { bn: "Tier 2 · Async/Await, Task ও CancellationToken", en: "Tier 2 · Async/Await, Task & CancellationToken" },
            priority: "core",
          },
          {
            lessonSlug: "efcore-sql-query-tuning",
            title: { bn: "EF Core ও SQL কোয়েরি টিউনিং (N+1, Index)", en: "EF Core & SQL Query Tuning (N+1, Index)" },
            priority: "core",
          },
          {
            lessonSlug: "dotnet-minimal-apis-openapi",
            title: { bn: "Tier 3 · Minimal APIs বনাম Controllers, Routing ও OpenAPI", en: "Tier 3 · Minimal APIs vs Controllers, Routing & OpenAPI" },
            priority: "core",
          },
          {
            lessonSlug: "dotnet-config-options-httpclient",
            title: { bn: "Tier 3 · Configuration, IOptions<T> ও IHttpClientFactory", en: "Tier 3 · Configuration, IOptions<T> & IHttpClientFactory" },
            priority: "core",
          },
          {
            lessonSlug: "dotnet-auth-identity-jwt",
            title: { bn: "Tier 3 · Auth, AuthZ, ASP.NET Core Identity ও JWT Bearer", en: "Tier 3 · Auth, AuthZ, ASP.NET Core Identity & JWT Bearer" },
            priority: "core",
          },
          {
            lessonSlug: "memory-safety-models",
            title: { bn: "মেমোরি সেফটি: C বনাম Rust বনাম C# GC", en: "Memory Safety: C vs Rust vs C# GC" },
            priority: "recommended",
          },
          {
            lessonSlug: "ipv4-tcp-tls-handshake",
            title: { bn: "IPv4, TCP ও TLS 1.3 হ্যান্ডশেক", en: "IPv4, TCP & TLS 1.3 Handshake" },
            priority: "recommended",
          },
          {
            lessonSlug: "web-api-security-owasp",
            title: { bn: "ওয়েব ও API সিকিউরিটি (OWASP Top 10)", en: "Web & API Security (OWASP Top 10)" },
            priority: "core",
          },
          {
            projectSlug: "gateway-rate-limiter",
            title: { bn: "প্রজেক্ট: API Gateway Token-Bucket Rate Limiter", en: "Project: API Gateway Token-Bucket Rate Limiter" },
            priority: "recommended",
          },
        ],
      },
      {
        id: "senior",
        label: { bn: "সিনিয়র (Senior)", en: "Senior" },
        description: {
          bn: "কনকারেন্সি, ডেটাবেস ইন্টারনালস, রেট লিমিটিং এবং প্রোডাকশন পারফরম্যান্স অপটিমাইজেশন।",
          en: "Handle multi-threading, database storage internals, rate limiting, and high-throughput resilience.",
        },
        items: [
          {
            lessonSlug: "dotnet-caching-resilience-polly",
            title: { bn: "Tier 3 · Caching, Rate Limiting ও Resilience (Polly)", en: "Tier 3 · Caching, Rate Limiting & Resilience (Polly)" },
            priority: "core",
          },
          {
            lessonSlug: "dotnet-background-signalr-grpc",
            title: { bn: "Tier 3 · BackgroundService, SignalR ও gRPC", en: "Tier 3 · BackgroundService, SignalR & gRPC" },
            priority: "core",
          },
          {
            lessonSlug: "dotnet-testing-docker",
            title: { bn: "Tier 3 · Testing (xUnit, WebApplicationFactory) ও Docker", en: "Tier 3 · Testing (xUnit, WebApplicationFactory) & Docker" },
            priority: "core",
          },
          {
            lessonSlug: "dotnet-clr-il-ryujit-pgo",
            title: { bn: "Tier 4 · CLR, IL, RyuJIT, Tiered PGO ও Boxing Internals", en: "Tier 4 · CLR, IL, RyuJIT, Tiered PGO & Boxing Internals" },
            priority: "core",
          },
          {
            lessonSlug: "dotnet-pro-gc-generations",
            title: { bn: "Tier 4 · Pro GC: SOH (Gen0/1/2), LOH, POH ও Compaction", en: "Tier 4 · Pro GC: SOH (Gen0/1/2), LOH, POH & Compaction" },
            priority: "core",
          },
          {
            lessonSlug: "dotnet-zero-alloc-span",
            title: { bn: "Tier 4 · Zero-Alloc C#: Span<T>, Memory<T> ও ArrayPool<T>", en: "Tier 4 · Zero-Alloc C#: Span<T>, Memory<T> & ArrayPool<T>" },
            priority: "core",
          },
          {
            lessonSlug: "dotnet-async-state-machine",
            title: { bn: "Tier 4 · async/await State Machine ও ValueTask<T>", en: "Tier 4 · async/await State Machine & ValueTask<T>" },
            priority: "core",
          },
          {
            lessonSlug: "threads-and-race-conditions",
            title: { bn: "থ্রেড ও রেস কন্ডিশন", en: "Threads & Race Conditions" },
            priority: "core",
          },
          {
            lessonSlug: "locks-deadlock-event-loop",
            title: { bn: "লক, ডেডলক ও ইভেন্ট লুপ", en: "Locks, Deadlock & Event Loop" },
            priority: "core",
          },
          {
            lessonSlug: "btree-vs-lsm-wal",
            title: { bn: "B-Tree বনাম LSM-Tree ও WAL", en: "B-Tree vs LSM-Tree & WAL" },
            priority: "core",
          },
          {
            lessonSlug: "api-rate-limiter",
            title: { bn: "API রেট লিমিটার ও থ্রটলিং", en: "API Rate Limiter & Throttling" },
            priority: "core",
          },
          {
            projectSlug: "deadlock-free-worker-pool",
            title: { bn: "প্রজেক্ট: Deadlock-Free Worker Pool", en: "Project: Deadlock-Free Worker Pool" },
            priority: "recommended",
          },
        ],
      },
      {
        id: "architect",
        label: { bn: "স্টাফ / আর্কিটেক্ট (Staff / Architect)", en: "Staff / Architect" },
        description: {
          bn: "SOLID, Clean Architecture, DDD Bounded Context এবং সিস্টেম ট্রেড-অফ সিদ্ধান্ত।",
          en: "Apply SOLID, Clean Architecture, DDD Bounded Contexts, and distributed trade-off thinking.",
        },
        items: [
          {
            lessonSlug: "dotnet-threadpool-channels",
            title: { bn: "Tier 4 · ThreadPool, Interlocked, SemaphoreSlim ও Channel<T>", en: "Tier 4 · ThreadPool, Interlocked, SemaphoreSlim & Channel<T>" },
            priority: "core",
          },
          {
            lessonSlug: "dotnet-diagnostics-profiling",
            title: { bn: "Tier 4 · Diagnostics: BenchmarkDotNet, dotnet-trace ও dotnet-dump", en: "Tier 4 · Diagnostics: BenchmarkDotNet, dotnet-trace & dotnet-dump" },
            priority: "core",
          },
          {
            lessonSlug: "dotnet-opentelemetry-native-aot",
            title: { bn: "Tier 4 · OpenTelemetry Observability ও Native AOT", en: "Tier 4 · OpenTelemetry Observability & Native AOT" },
            priority: "core",
          },
          {
            lessonSlug: "consistent-hashing-ring",
            title: { bn: "Consistent Hashing ও স্কেলিং", en: "Consistent Hashing & Scaling" },
            priority: "recommended",
          },
          {
            lessonSlug: "system-architecture-solid-ddd",
            title: { bn: "সফটওয়্যার আর্কিটেকচার: SOLID ও DDD", en: "Software Architecture: SOLID & DDD" },
            priority: "core",
          },
          {
            lessonSlug: "system-thinking-tradeoffs",
            title: { bn: "সিস্টেম থিংকিং ও ইঞ্জিনিয়ারিং ট্রেড-অফ", en: "System Thinking & Engineering Trade-offs" },
            priority: "core",
          },
          {
            lessonSlug: "secure-rag-defense",
            title: { bn: "সিকিউর RAG ও এন্টারপ্রাইজ AI API ডিফেন্স", en: "Secure RAG & Enterprise AI API Defense" },
            priority: "optional",
          },
        ],
      },
    ],
  },
  {
    slug: "systems-engineer",
    title: {
      bn: "সিস্টেমস ইঞ্জিনিয়ার (C / Rust)",
      en: "Systems Engineer (C / Rust)",
    },
    shortTitle: {
      bn: "সিস্টেমস",
      en: "Systems",
    },
    status: "live",
    category: "Software Engineering",
    icon: "Cpu",
    accent: "emerald",
    tagline: {
      bn: "মেমোরি লেআউট, পয়েন্টার, OS ইন্টারনালস, লক-ফ্রি কনকারেন্সি এবং ক্র্যাশ-সেফ স্টোরেজ ইঞ্জিন।",
      en: "Master memory layout, pointers, OS virtual memory, concurrency, and crash-safe storage engines in C & Rust.",
    },
    whatTopLevelDoes: {
      bn: "একজন **টপ-লেভেল সিস্টেমস ইঞ্জিনিয়ার** হার্ডওয়্যার আর সফটওয়্যারের একদম কাছাকাছি কাজ করেন — প্রতিটি বাইট, CPU ক্যাশ লাইন, TLB মিস, পেজ ফল্ট এবং লক কনটেনশন মেপে পারফরম্যান্স বের করে আনেন। C-তে ম্যানুয়াল মেমোরি বাগ এড়ানো ও Rust-এ জিরো-কস্ট Ownership গ্যারান্টি কাজে লাগিয়ে তিনি ডেটাবেস, কম্পাইলার, ব্রাউজার ইঞ্জিন বা হাই-পারফরম্যান্স নেটওয়ার্ক সার্ভিস বানান।",
      en: "A **top-level Systems Engineer** works close to the metal — reasoning about bytes, cache locality, TLB misses, page faults, and lock contention. Using C's explicit control and Rust's compile-time ownership guarantees, they build databases, runtimes, OS components, and ultra-low-latency network engines.",
    },
    levels: [
      {
        id: "junior",
        label: { bn: "জুনিয়র (Junior)", en: "Junior" },
        description: {
          bn: "একদম শুরু থেকে C ও Rust Tier 0–1 ফাউন্ডেশন, বাইট, পয়েন্টার, স্ট্যাক-হিপ এবং মেমোরি সেফটির মৌলিক ধারণা।",
          en: "Build from zero through C & Rust Tier 0–1 foundations alongside bytes, pointers, stack vs heap, and memory safety models.",
        },
        items: [
          {
            lessonSlug: "c-setup-gcc-hello-world",
            title: { bn: "C Tier 0 · GCC/Clang সেটআপ ও Hello World", en: "C Tier 0 · GCC/Clang Setup & Hello World" },
            priority: "core",
          },
          {
            lessonSlug: "c-variables-types-conversions",
            title: { bn: "C Tier 0 · ভ্যারিয়েবল, টাইপ ও কনভার্শন", en: "C Tier 0 · Variables, Types & Conversions" },
            priority: "core",
          },
          {
            lessonSlug: "c-operators-control-flow",
            title: { bn: "C Tier 0 · অপারেটর ও কন্ট্রোল ফ্লো", en: "C Tier 0 · Operators & Control Flow" },
            priority: "core",
          },
          {
            lessonSlug: "c-functions-scope-arrays",
            title: { bn: "C Tier 0 · ফাংশন, স্কোপ ও অ্যারে", en: "C Tier 0 · Functions, Scope & Arrays" },
            priority: "core",
          },
          {
            lessonSlug: "c-pointers-arithmetic-strings",
            title: { bn: "C Tier 1 · পয়েন্টার অ্যারিথমেটিক ও C-স্ট্রিং", en: "C Tier 1 · Pointer Arithmetic & C-Strings" },
            priority: "core",
          },
          {
            lessonSlug: "c-structs-unions-enums-padding",
            title: { bn: "C Tier 1 · Struct, Union, Enum ও প্যাডিং", en: "C Tier 1 · Structs, Unions, Enums & Padding" },
            priority: "core",
          },
          {
            lessonSlug: "c-file-io-cli-args",
            title: { bn: "C Tier 1 · ফাইল I/O (`FILE*`) ও CLI আর্গুমেন্ট", en: "C Tier 1 · File I/O (`FILE*`) & CLI Args" },
            priority: "core",
          },
          {
            lessonSlug: "c-function-pointers-callbacks",
            title: { bn: "C Tier 1 · ফাংশন পয়েন্টার ও কলব্যাক", en: "C Tier 1 · Function Pointers & Callbacks" },
            priority: "core",
          },
          {
            lessonSlug: "rust-setup-cargo-hello",
            title: { bn: "Rust Tier 0 · Rustup, Cargo ও Hello World", en: "Rust Tier 0 · Rustup, Cargo & Hello World" },
            priority: "core",
          },
          {
            lessonSlug: "rust-variables-types-control",
            title: { bn: "Rust Tier 0 · ভ্যারিয়েবল, টাইপ ও কন্ট্রোল ফ্লো", en: "Rust Tier 0 · Variables, Types & Control Flow" },
            priority: "core",
          },
          {
            lessonSlug: "rust-functions-ownership-move",
            title: { bn: "Rust Tier 0 · ফাংশন, Ownership ও Move", en: "Rust Tier 0 · Functions, Ownership & Move" },
            priority: "core",
          },
          {
            lessonSlug: "rust-structs-methods-enums",
            title: { bn: "Rust Tier 1 · Struct, Method ও Enum Matching", en: "Rust Tier 1 · Structs, Methods & Enum Matching" },
            priority: "core",
          },
          {
            lessonSlug: "rust-collections-utf8-strings",
            title: { bn: "Rust Tier 1 · কালেকশন ও UTF-8 স্ট্রিং", en: "Rust Tier 1 · Collections & UTF-8 Strings" },
            priority: "core",
          },
          {
            lessonSlug: "rust-error-handling-result",
            title: { bn: "Rust Tier 1 · এরর হ্যান্ডলিং (`Result`, `Option`, `?`)", en: "Rust Tier 1 · Error Handling (`Result`, `Option`, `?`)" },
            priority: "core",
          },
          {
            lessonSlug: "rust-modules-crates-workspaces",
            title: { bn: "Rust Tier 1 · মডিউল, ক্রেট ও ওয়ার্কস্পেস", en: "Rust Tier 1 · Modules, Crates & Workspaces" },
            priority: "core",
          },
          {
            lessonSlug: "rust-testing-tdd-cli",
            title: { bn: "Rust Tier 1 · টেস্টিং, TDD ও CLI প্রজেক্ট", en: "Rust Tier 1 · Testing, TDD & CLI Project" },
            priority: "core",
          },
          {
            lessonSlug: "bytes-and-addresses",
            title: { bn: "বাইট ও মেমোরি অ্যাড্রেস", en: "Bytes & Memory Addresses" },
            priority: "core",
          },
          {
            lessonSlug: "pointers-and-references",
            title: { bn: "পয়েন্টার ও রেফারেন্স", en: "Pointers & References" },
            priority: "core",
          },
          {
            lessonSlug: "stack-vs-heap",
            title: { bn: "স্ট্যাক বনাম হিপ", en: "Stack vs Heap" },
            priority: "core",
          },
          {
            lessonSlug: "memory-safety-models",
            title: { bn: "মেমোরি সেফটি মডেল (C / Rust / C#)", en: "Memory Safety Models (C / Rust / C#)" },
            priority: "core",
          },
        ],
      },
      {
        id: "mid",
        label: { bn: "মিড-লেভেল (Mid)", en: "Mid-Level" },
        description: {
          bn: "Virtual Memory, Paging/TLB এবং অ্যালগরিদমিক জটিলতা বিশ্লেষণ।",
          en: "Understand OS virtual memory, paging/TLB translation, and algorithmic complexity.",
        },
        items: [
          {
            lessonSlug: "c-multifile-headers-linker",
            title: { bn: "মাল্টি-ফাইল প্রজেক্ট ও লিংকার", en: "Multi-File Projects & Linker" },
            priority: "core",
          },
          {
            lessonSlug: "c-preprocessor-macros-generic",
            title: { bn: "প্রিপ্রসেসর, ম্যাক্রো ও _Generic", en: "Preprocessor, Macros & _Generic" },
            priority: "core",
          },
          {
            lessonSlug: "c-qualifiers-const-restrict-atomic",
            title: { bn: "const, restrict ও atomic কোয়ালিফায়ার", en: "const, restrict & atomic Qualifiers" },
            priority: "core",
          },
          {
            lessonSlug: "c-fam-bitfields-goto-cleanup",
            title: { bn: "FAM, বিটফিল্ড ও goto ক্লিনআপ", en: "FAM, Bitfields & goto Cleanup" },
            priority: "core",
          },
          {
            lessonSlug: "c-build-make-cmake",
            title: { bn: "Make ও CMake বিল্ড সিস্টেম", en: "Make & CMake Build Systems" },
            priority: "core",
          },
          {
            lessonSlug: "rust-generics-monomorphization",
            title: { bn: "Rust Tier 2 · Generics ও Monomorphization", en: "Rust Tier 2 · Generics & Monomorphization" },
            priority: "core",
          },
          {
            lessonSlug: "rust-traits-dyn-dispatch",
            title: { bn: "Rust Tier 2 · Traits ও dyn Trait ডিসপ্যাচ", en: "Rust Tier 2 · Traits & dyn Trait Dispatch" },
            priority: "core",
          },
          {
            lessonSlug: "rust-lifetimes-mastery",
            title: { bn: "Rust Tier 2 · Lifetimes মাস্টারি", en: "Rust Tier 2 · Lifetimes Mastery" },
            priority: "core",
          },
          {
            lessonSlug: "rust-closures-iterators",
            title: { bn: "Rust Tier 2 · Closures ও Lazy Iterators", en: "Rust Tier 2 · Closures & Lazy Iterators" },
            priority: "core",
          },
          {
            lessonSlug: "rust-idiomatic-api-design",
            title: { bn: "Rust Tier 2 · ইডিওম্যাটিক API ও Typestate", en: "Rust Tier 2 · Idiomatic API & Typestate" },
            priority: "core",
          },
          {
            lessonSlug: "virtual-memory-address-space",
            title: { bn: "ভার্চুয়াল মেমোরি ও অ্যাড্রেস স্পেস", en: "Virtual Memory & Address Space" },
            priority: "core",
          },
          {
            lessonSlug: "paging-and-tlb",
            title: { bn: "পেজিং ও TLB ক্যাশ", en: "Paging & TLB Cache" },
            priority: "core",
          },
          {
            lessonSlug: "problem-solving-big-o",
            title: { bn: "প্রবলেম সলভিং ও Big-O গ্রোথ", en: "Problem Solving & Big-O Growth" },
            priority: "core",
          },
          {
            lessonSlug: "graphs-bfs-dfs",
            title: { bn: "গ্রাফ, BFS ও DFS ট্রাভার্সাল", en: "Graphs, BFS & DFS Traversal" },
            priority: "recommended",
          },
        ],
      },
      {
        id: "senior",
        label: { bn: "সিনিয়র (Senior)", en: "Senior" },
        description: {
          bn: "কনকারেন্সি, ডেডলক প্রতিরোধ, TCP/TLS ট্রান্সপোর্ট ও স্টোরেজ ইঞ্জিন।",
          en: "Engineer deadlock-free concurrent code, wire-level networking, and durable storage engines.",
        },
        items: [
          {
            lessonSlug: "c-posix-file-descriptors",
            title: { bn: "POSIX ফাইল ডেসক্রিপ্টর", en: "POSIX File Descriptors" },
            priority: "core",
          },
          {
            lessonSlug: "c-process-fork-exec-signals",
            title: { bn: "fork, exec ও সিগন্যাল", en: "Process fork, exec & Signals" },
            priority: "core",
          },
          {
            lessonSlug: "c-ipc-pipes-mmap",
            title: { bn: "IPC: পাইপ ও mmap", en: "IPC: Pipes & mmap" },
            priority: "core",
          },
          {
            lessonSlug: "c-sockets-epoll-server",
            title: { bn: "সকেট ও epoll সার্ভার", en: "Sockets & epoll Server" },
            priority: "core",
          },
          {
            lessonSlug: "c-pthreads-c11-atomics",
            title: { bn: "pthreads ও C11 অ্যাটমিক্স", en: "pthreads & C11 Atomics" },
            priority: "core",
          },
          {
            lessonSlug: "rust-smart-pointers",
            title: { bn: "Rust Tier 3 · Smart Pointers (Box/Rc/RefCell)", en: "Rust Tier 3 · Smart Pointers (Box/Rc/RefCell)" },
            priority: "core",
          },
          {
            lessonSlug: "rust-fearless-concurrency",
            title: { bn: "Rust Tier 3 · Fearless Concurrency (Send/Sync)", en: "Rust Tier 3 · Fearless Concurrency (Send/Sync)" },
            priority: "core",
          },
          {
            lessonSlug: "rust-async-tokio",
            title: { bn: "Rust Tier 3 · Async Rust ও Tokio", en: "Rust Tier 3 · Async Rust & Tokio" },
            priority: "core",
          },
          {
            lessonSlug: "rust-web-axum-sqlx",
            title: { bn: "Rust Tier 3 · প্রোডাকশন Web (axum/sqlx)", en: "Rust Tier 3 · Production Web (axum/sqlx)" },
            priority: "core",
          },
          {
            lessonSlug: "rust-production-hardening",
            title: { bn: "Rust Tier 3 · প্রোডাকশন হার্ডেনিং ও Docker", en: "Rust Tier 3 · Production Hardening & Docker" },
            priority: "core",
          },
          {
            lessonSlug: "threads-and-race-conditions",
            title: { bn: "থ্রেড ও রেস কন্ডিশন", en: "Threads & Race Conditions" },
            priority: "core",
          },
          {
            lessonSlug: "locks-deadlock-event-loop",
            title: { bn: "লক, ডেডলক ও ইভেন্ট লুপ", en: "Locks, Deadlock & Event Loop" },
            priority: "core",
          },
          {
            lessonSlug: "ipv4-tcp-tls-handshake",
            title: { bn: "IPv4, TCP ও TLS 1.3 হ্যান্ডশেক", en: "IPv4, TCP & TLS 1.3 Handshake" },
            priority: "recommended",
          },
          {
            lessonSlug: "btree-vs-lsm-wal",
            title: { bn: "B-Tree বনাম LSM-Tree ও WAL", en: "B-Tree vs LSM-Tree & WAL" },
            priority: "core",
          },
          {
            projectSlug: "deadlock-free-worker-pool",
            title: { bn: "প্রজেক্ট: Deadlock-Free Worker Pool", en: "Project: Deadlock-Free Worker Pool" },
            priority: "core",
          },
        ],
      },
      {
        id: "architect",
        label: { bn: "স্টাফ / আর্কিটেক্ট (Staff / Architect)", en: "Staff / Architect" },
        description: {
          bn: "ক্র্যাশ-সেফ KV ইঞ্জিন ও ডিস্ট্রিবিউটেড সিস্টেম ট্রেড-অফ।",
          en: "Ship crash-safe storage engines and reason about distributed trade-offs at scale.",
        },
        items: [
          {
            lessonSlug: "c-sanitizers-valgrind",
            title: { bn: "স্যানিটাইজার ও Valgrind", en: "Sanitizers & Valgrind" },
            priority: "core",
          },
          {
            lessonSlug: "c-gdb-lldb-static-analysis",
            title: { bn: "GDB/LLDB ও স্ট্যাটিক অ্যানালিসিস", en: "GDB/LLDB & Static Analysis" },
            priority: "core",
          },
          {
            lessonSlug: "c-strict-aliasing-alignment",
            title: { bn: "Strict Aliasing ও অ্যালাইনমেন্ট", en: "Strict Aliasing & Alignment" },
            priority: "core",
          },
          {
            lessonSlug: "c-abi-calling-conventions-ffi",
            title: { bn: "ABI, কলিং কনভেনশন ও FFI", en: "ABI, Calling Conventions & FFI" },
            priority: "core",
          },
          {
            lessonSlug: "rust-unsafe-soundness-miri",
            title: { bn: "Rust Tier 4 · Unsafe Rust, Soundness ও Miri", en: "Rust Tier 4 · Unsafe Rust, Soundness & Miri" },
            priority: "core",
          },
          {
            lessonSlug: "rust-data-layout-uninit",
            title: { bn: "Rust Tier 4 · Data Layout ও MaybeUninit", en: "Rust Tier 4 · Data Layout & MaybeUninit" },
            priority: "core",
          },
          {
            lessonSlug: "rust-advanced-lifetimes-variance",
            title: { bn: "Rust Tier 4 · Variance, HRTB ও Drop Check", en: "Rust Tier 4 · Variance, HRTB & Drop Check" },
            priority: "core",
          },
          {
            lessonSlug: "rust-atomics-vec-arc",
            title: { bn: "Rust Tier 4 · Atomics ও নিজের Vec/Arc", en: "Rust Tier 4 · Atomics & Building Vec/Arc" },
            priority: "core",
          },
          {
            lessonSlug: "rust-macros-declarative-proc",
            title: { bn: "Rust Tier 4 · Declarative ও Proc Macros", en: "Rust Tier 4 · Declarative & Proc Macros" },
            priority: "core",
          },
          {
            lessonSlug: "rust-ffi-nostd-perf",
            title: { bn: "Rust Tier 4 · FFI, no_std ও Perf টিউনিং", en: "Rust Tier 4 · FFI, no_std & Perf Tuning" },
            priority: "core",
          },
          {
            lessonSlug: "consistent-hashing-ring",
            title: { bn: "Consistent Hashing রিং", en: "Consistent Hashing Ring" },
            priority: "recommended",
          },
          {
            lessonSlug: "system-thinking-tradeoffs",
            title: { bn: "সিস্টেম থিংকিং ও ব্যাকপ্রেশার ট্রেড-অফ", en: "System Thinking & Backpressure Trade-offs" },
            priority: "core",
          },
          {
            projectSlug: "mini-kv-wal-engine",
            title: { bn: "প্রজেক্ট: Mini LSM Key-Value Store (WAL)", en: "Project: Mini LSM Key-Value Store (WAL)" },
            priority: "core",
          },
        ],
      },
    ],
  },
  {
    slug: "cybersecurity-ai-security",
    title: {
      bn: "সাইবার সিকিউরিটি ও AI সিকিউরিটি ইঞ্জিনিয়ার",
      en: "Cybersecurity & AI Security Engineer",
    },
    shortTitle: {
      bn: "সিকিউরিটি ও AI",
      en: "Security & AI",
    },
    status: "live",
    category: "Security & Quality",
    icon: "ShieldAlert",
    accent: "rose",
    tagline: {
      bn: "Zero Trust, OWASP API ডিফেন্স, LLM Prompt Injection প্রতিরোধ এবং Secure RAG আর্কিটেকচার।",
      en: "Defend modern apps and AI agents with Zero Trust, OWASP API hardening, and Secure RAG guardrails.",
    },
    whatTopLevelDoes: {
      bn: "একজন **টপ-লেভেল সিকিউরিটি ও AI সিকিউরিটি ইঞ্জিনিয়ার** শুধু চেকলিস্ট মেলায় না — সে আক্রমণকারীর (attacker) মতো চিন্তা করে মেমোরি কারাপশন, নেটওয়ার্ক ল্যাটারাল মুভমেন্ট, IDOR/SSRF এবং LLM Prompt Injection-এর পথ আগে থেকেই খুঁজে বন্ধ করে। সে ধরে নেয় LLM বা ইউজার ইনপুট কখনোই বিশ্বাসযোগ্য নয়, তাই IAM, mTLS, ACL, DLP এবং স্যান্ডবক্সিং দিয়ে ব্লাস্ট-রেডিয়াস শূন্যে নামিয়ে আনে।",
      en: "A **top-level Security & AI Security Engineer** thinks like an attacker to break assumptions before adversaries do — stopping memory corruption, lateral movement, IDOR/SSRF, and LLM prompt injections. Treating both user input and LLMs as untrusted compute, they enforce IAM, mTLS, pre-retrieval ACLs, DLP, and strict agent sandboxing.",
    },
    levels: [
      {
        id: "junior",
        label: { bn: "জুনিয়র (Junior)", en: "Junior" },
        description: {
          bn: "মেমোরি সেফটি, নেটওয়ার্ক ট্রান্সপোর্ট ও ওয়েব API নিরাপত্তা বেসিক।",
          en: "Learn why memory safety matters, how TCP/TLS protects data on the wire, and common web vulnerabilities.",
        },
        items: [
          {
            lessonSlug: "bytes-and-addresses",
            title: { bn: "বাইট ও মেমোরি অ্যাড্রেস (Buffer Overflow ভিত্তি)", en: "Bytes & Addresses (Buffer Overflow Basics)" },
            priority: "recommended",
          },
          {
            lessonSlug: "memory-safety-models",
            title: { bn: "মেমোরি সেফটি মডেল", en: "Memory Safety Models" },
            priority: "core",
          },
          {
            lessonSlug: "ipv4-tcp-tls-handshake",
            title: { bn: "IPv4, TCP ও TLS 1.3 এনক্রিপশন", en: "IPv4, TCP & TLS 1.3 Encryption" },
            priority: "core",
          },
          {
            lessonSlug: "web-api-security-owasp",
            title: { bn: "ওয়েব ও API সিকিউরিটি (OWASP)", en: "Web & API Security (OWASP)" },
            priority: "core",
          },
        ],
      },
      {
        id: "mid",
        label: { bn: "মিড-লেভেল (Mid)", en: "Mid-Level" },
        description: {
          bn: "Zero Trust IAM, ফায়ারওয়াল, API রেট লিমিটিং ও SQL ইনজেকশন প্রতিরোধ।",
          en: "Enforce Zero Trust IAM/mTLS, defend against DoS via rate limiting, and prevent SQL injection.",
        },
        items: [
          {
            lessonSlug: "zero-trust-iam-firewall",
            title: { bn: "Zero Trust, IAM ও ফায়ারওয়াল", en: "Zero Trust, IAM & Firewall" },
            priority: "core",
          },
          {
            lessonSlug: "api-rate-limiter",
            title: { bn: "API রেট লিমিটার ও DoS ডিফেন্স", en: "API Rate Limiter & DoS Defense" },
            priority: "core",
          },
          {
            lessonSlug: "efcore-sql-query-tuning",
            title: { bn: "প্যারামিটারাইজড SQL ও ডেটাবেস সেফটি", en: "Parameterized SQL & Database Safety" },
            priority: "recommended",
          },
          {
            projectSlug: "zero-trust-reverse-proxy",
            title: { bn: "প্রজেক্ট: Zero-Trust Reverse Proxy Lab", en: "Project: Zero-Trust Reverse Proxy Lab" },
            priority: "core",
          },
        ],
      },
      {
        id: "senior",
        label: { bn: "সিনিয়র (Senior)", en: "Senior" },
        description: {
          bn: "OWASP LLM Top 10, Secure RAG পাইপলাইন ও অ্যাডভার্সারিয়াল টেস্টিং।",
          en: "Master OWASP LLM Top 10 risks, build ACL-enforced Secure RAG pipelines, and run adversarial tests.",
        },
        items: [
          {
            lessonSlug: "owasp-llm-top10",
            title: { bn: "OWASP LLM Top 10 ও Prompt Injection", en: "OWASP LLM Top 10 & Prompt Injection" },
            priority: "core",
          },
          {
            lessonSlug: "secure-rag-defense",
            title: { bn: "Secure RAG ডিফেন্স (ACL ও DLP)", en: "Secure RAG Defense (ACL & DLP)" },
            priority: "core",
          },
          {
            lessonSlug: "graphs-bfs-dfs",
            title: { bn: "গ্রাফ থিঙ্কিং (Attack Graph বিশ্লেষণ)", en: "Graph Thinking (Attack Path Analysis)" },
            priority: "optional",
          },
          {
            projectSlug: "secure-rag-guardrails",
            title: { bn: "প্রজেক্ট: Secure RAG Pipeline & Guardrails", en: "Project: Secure RAG Pipeline & Guardrails" },
            priority: "core",
          },
        ],
      },
      {
        id: "architect",
        label: { bn: "স্টাফ / আর্কিটেক্ট (Staff / Architect)", en: "Staff / Architect" },
        description: {
          bn: "AI এজেন্ট স্যান্ডবক্সিং, থ্রেট মডেলিং ও অর্গানাইজেশন-ওয়াইড সিকিউরিটি আর্কিটেকচার।",
          en: "Design hardened AI agent sandboxes, threat models, and systemic security boundaries.",
        },
        items: [
          {
            lessonSlug: "system-thinking-tradeoffs",
            title: { bn: "সিস্টেম থিংকিং ও সিকিউরিটি ট্রেড-অফ", en: "System Thinking & Security Trade-offs" },
            priority: "core",
          },
          {
            lessonSlug: "system-architecture-solid-ddd",
            title: { bn: "সিস্টেম আর্কিটেকচার ও ট্রাস্ট বাউন্ডারি", en: "System Architecture & Trust Boundaries" },
            priority: "recommended",
          },
          {
            projectSlug: "agent-mcp-hardening",
            title: { bn: "প্রজেক্ট: AI Agent & MCP Hardening Lab", en: "Project: AI Agent & MCP Hardening Lab" },
            priority: "core",
          },
        ],
      },
    ],
  },
  {
    slug: "network-cloud-engineer",
    title: {
      bn: "নেটওয়ার্ক ও ক্লাউড ইঞ্জিনিয়ার",
      en: "Network & Cloud Engineer",
    },
    shortTitle: {
      bn: "নেটওয়ার্ক ও ক্লাউড",
      en: "Network & Cloud",
    },
    status: "live",
    category: "Cloud & Infrastructure",
    icon: "Network",
    accent: "cyan",
    tagline: {
      bn: "TCP/TLS ইন্টারনালস, রিভার্স প্রক্সি, Zero Trust নেটওয়ার্কিং, লোড ব্যালেন্সিং ও ডিস্ট্রিবিউটেড রাউটিং।",
      en: "Own wire-level TCP/TLS transport, Zero Trust segmentation, load balancing, and resilient cloud traffic.",
    },
    whatTopLevelDoes: {
      bn: "একজন **টপ-লেভেল নেটওয়ার্ক ও ক্লাউড ইঞ্জিনিয়ার** নিশ্চিত করেন যেন পৃথিবীর যেকোনো প্রান্ত থেকে আসা ট্রাফিক সবচেয়ে কম ল্যাটেন্সিতে, সম্পূর্ণ এনক্রিপ্টেড হয়ে এবং কোনো সিঙ্গেল পয়েন্ট অব ফেইলিউর ছাড়া সঠিক সার্ভিসে পৌঁছায়। প্যাকেট লস, MTU সমস্যা, TLS হ্যান্ডশেক বিলম্ব বা DDoS ফ্লাড — তিনি লগ ও প্রোটোকল স্তরে নেমে সমস্যার মূল কারণ সমাধান করেন।",
      en: "A **top-level Network & Cloud Engineer** guarantees traffic travels globally with minimal latency, end-to-end encryption, and zero single points of failure. Whether diagnosing MTU fragmentation, TLS handshake spikes, routing loops, or DDoS floods, they debug cleanly at the protocol level.",
    },
    levels: [
      {
        id: "junior",
        label: { bn: "জুনিয়র (Junior)", en: "Junior" },
        description: {
          bn: "IPv4/DNS, TCP/TLS হ্যান্ডশেক ও নেটওয়ার্ক সিকিউরিটির ভিত্তি।",
          en: "Master IPv4/DNS, TCP/TLS 1.3 handshakes, and foundational network hygiene.",
        },
        items: [
          {
            lessonSlug: "ipv4-tcp-tls-handshake",
            title: { bn: "IPv4, TCP ও TLS 1.3 হ্যান্ডশেক", en: "IPv4, TCP & TLS 1.3 Handshake" },
            priority: "core",
          },
          {
            lessonSlug: "bytes-and-addresses",
            title: { bn: "বাইট ও অ্যাড্রেসিং ভিত্তি", en: "Bytes & Addressing Fundamentals" },
            priority: "optional",
          },
          {
            lessonSlug: "zero-trust-iam-firewall",
            title: { bn: "Zero Trust, IAM ও ফায়ারওয়াল", en: "Zero Trust, IAM & Firewall" },
            priority: "core",
          },
        ],
      },
      {
        id: "mid",
        label: { bn: "মিড-লেভেল (Mid)", en: "Mid-Level" },
        description: {
          bn: "রিভার্স প্রক্সি হার্ডেনিং, API গেটওয়ে রেট লিমিটিং এবং গ্রাফ রাউটিং।",
          en: "Deploy hardened reverse proxies, rate-limiting gateways, and understand shortest-path routing.",
        },
        items: [
          {
            lessonSlug: "api-rate-limiter",
            title: { bn: "API রেট লিমিটার ও ট্রাফিক শেপিং", en: "API Rate Limiter & Traffic Shaping" },
            priority: "core",
          },
          {
            lessonSlug: "graphs-bfs-dfs",
            title: { bn: "গ্রাফ, BFS ও রাউটিং পাথ", en: "Graphs, BFS & Routing Paths" },
            priority: "recommended",
          },
          {
            lessonSlug: "web-api-security-owasp",
            title: { bn: "ওয়েব ও API নিরাপত্তা (SSRF, Headers)", en: "Web & API Security (SSRF, Headers)" },
            priority: "recommended",
          },
          {
            projectSlug: "zero-trust-reverse-proxy",
            title: { bn: "প্রজেক্ট: Zero-Trust Reverse Proxy Lab", en: "Project: Zero-Trust Reverse Proxy Lab" },
            priority: "core",
          },
        ],
      },
      {
        id: "senior",
        label: { bn: "সিনিয়র (Senior)", en: "Senior" },
        description: {
          bn: "Consistent Hashing, OS নেটওয়ার্ক কনকারেন্সি ও হাই-থ্রুপুট ইভেন্ট লুপ।",
          en: "Design load-balancing rings, tune OS event loops, and protect high-throughput edge gateways.",
        },
        items: [
          {
            lessonSlug: "consistent-hashing-ring",
            title: { bn: "Consistent Hashing ও লোড ব্যালেন্সিং", en: "Consistent Hashing & Load Balancing" },
            priority: "core",
          },
          {
            lessonSlug: "locks-deadlock-event-loop",
            title: { bn: "ইভেন্ট লুপ ও হাই-কনকারেন্সি I/O", en: "Event Loop & High-Concurrency I/O" },
            priority: "core",
          },
          {
            lessonSlug: "virtual-memory-address-space",
            title: { bn: "OS Virtual Memory ও বাফারিং", en: "OS Virtual Memory & Buffering" },
            priority: "optional",
          },
          {
            projectSlug: "gateway-rate-limiter",
            title: { bn: "প্রজেক্ট: API Gateway Rate Limiter", en: "Project: API Gateway Rate Limiter" },
            priority: "core",
          },
        ],
      },
      {
        id: "architect",
        label: { bn: "স্টাফ / আর্কিটেক্ট (Staff / Architect)", en: "Staff / Architect" },
        description: {
          bn: "ক্লাউড টপোলজি, ব্যাকপ্রেশার ও মাল্টি-রিজিয়ন ট্রেড-অফ।",
          en: "Architect multi-region resilience, backpressure loops, and cloud cost/latency trade-offs.",
        },
        items: [
          {
            lessonSlug: "system-thinking-tradeoffs",
            title: { bn: "সিস্টেম থিংকিং ও ফেইলিউর ফিডব্যাক লুপ", en: "System Thinking & Failure Feedback Loops" },
            priority: "core",
          },
          {
            projectSlug: "agent-mcp-hardening",
            title: { bn: "প্রজেক্ট: Egress Allowlist & Agent Sandbox", en: "Project: Egress Allowlist & Agent Sandbox" },
            priority: "recommended",
          },
        ],
      },
    ],
  },
  {
    slug: "system-architect",
    title: {
      bn: "সিস্টেম আর্কিটেক্ট",
      en: "System Architect",
    },
    shortTitle: {
      bn: "আর্কিটেক্ট",
      en: "Architect",
    },
    status: "live",
    category: "Architecture & Leadership",
    icon: "Compass",
    accent: "amber",
    tagline: {
      bn: "বড় সফটওয়্যার সিস্টেমের ব্লুপ্রিন্ট, DDD Bounded Context, ডিস্ট্রিবিউটেড ট্রেড-অফ ও দীর্ঘমেয়াদি মেইনটেইনেবিলিটি।",
      en: "Design resilient large-scale blueprints using DDD bounded contexts, distributed patterns, and clear trade-offs.",
    },
    whatTopLevelDoes: {
      bn: "সহজ ভাষায় **System Architect বনাম .NET Top-Level Engineer**: একজন টপ-লেভেল .NET ইঞ্জিনিয়ার হলেন একটি নির্দিষ্ট রেসিং কারের মাস্টার মেকানিক — তিনি ইঞ্জিন (CLR, SQL, Async, DI) সর্বোচ্চ পারফরম্যান্সে টিউন করেন। আর একজন **System Architect** হলেন পুরো হাইওয়ে ও ট্রাফিক নেটওয়ার্কের ডিজাইনার — তিনি ঠিক করেন কোন কাজ কোন সার্ভিস করবে (Bounded Context), ডেটা কোথায় থাকবে (B-Tree বনাম LSM, consistency), কোন জায়গায় খরচ বাঁচবে আর কোথায় সিম্পলিসিটি ধরে রাখতে হবে, এবং টিম কীভাবে ৩ বছর পরও ঝামেলা ছাড়া কোড পরিবর্তন করতে পারবে।",
      en: "In plain terms, **System Architect vs Top-Level .NET Engineer**: A top-level .NET Engineer is the master engine builder tuning one car to perfection (CLR, SQL, Async, DI). A **System Architect** designs the entire highway network — deciding service boundaries (DDD Bounded Contexts), storage choices (B-Tree vs LSM, consistency vs availability), failure isolation, security boundaries, and how multiple teams evolve the system smoothly over 3–5 years without drowning in maintenance cost.",
    },
    levels: [
      {
        id: "junior",
        label: { bn: "জুনিয়র ফাউন্ডেশন (Foundation)", en: "Foundation" },
        description: {
          bn: "আর্কিটেকচার বোঝার আগে ডেটা, অ্যালগরিদম ও নেটওয়ার্কের মূল সত্যগুলো জানা জরুরি।",
          en: "Before drawing architecture boxes, ground yourself in Big-O, memory, and networking reality.",
        },
        items: [
          {
            lessonSlug: "problem-solving-big-o",
            title: { bn: "প্রবলেম সলভিং ও Big-O গ্রোথ", en: "Problem Solving & Big-O Growth" },
            priority: "core",
          },
          {
            lessonSlug: "graphs-bfs-dfs",
            title: { bn: "গ্রাফ, ডিপেন্ডেন্সি ও BFS/DFS", en: "Graphs, Dependencies & BFS/DFS" },
            priority: "recommended",
          },
          {
            lessonSlug: "stack-vs-heap",
            title: { bn: "স্ট্যাক বনাম হিপ মেমোরি", en: "Stack vs Heap Memory" },
            priority: "recommended",
          },
          {
            lessonSlug: "ipv4-tcp-tls-handshake",
            title: { bn: "TCP/TLS ও নেটওয়ার্ক ল্যাটেন্সি বাস্তবতা", en: "TCP/TLS & Network Latency Reality" },
            priority: "core",
          },
        ],
      },
      {
        id: "mid",
        label: { bn: "মিড-লেভেল (Mid)", en: "Mid-Level" },
        description: {
          bn: "ডেটাবেস চয়েস, কনকারেন্সি মডেল ও সার্ভিস বাউন্ডারি।",
          en: "Understand storage engine internals, concurrency limits, and safe service communication.",
        },
        items: [
          {
            lessonSlug: "btree-vs-lsm-wal",
            title: { bn: "B-Tree বনাম LSM-Tree ও WAL", en: "B-Tree vs LSM-Tree & WAL" },
            priority: "core",
          },
          {
            lessonSlug: "efcore-sql-query-tuning",
            title: { bn: "SQL ইনডেক্সিং ও কোয়েরি বটলনেক", en: "SQL Indexing & Query Bottlenecks" },
            priority: "core",
          },
          {
            lessonSlug: "threads-and-race-conditions",
            title: { bn: "থ্রেড, রেস কন্ডিশন ও স্টেট শেয়ারিং", en: "Threads, Race Conditions & Shared State" },
            priority: "recommended",
          },
          {
            lessonSlug: "locks-deadlock-event-loop",
            title: { bn: "লক, ডেডলক ও ইভেন্ট লুপ", en: "Locks, Deadlock & Event Loop" },
            priority: "recommended",
          },
        ],
      },
      {
        id: "senior",
        label: { bn: "সিনিয়র (Senior)", en: "Senior" },
        description: {
          bn: "ডিস্ট্রিবিউটেড সিস্টেম প্যাটার্ন, রেট লিমিটিং এবং সিকিউরিটি বাই ডিজাইন।",
          en: "Master distributed scaling blocks, protective rate limiting, and security-by-design.",
        },
        items: [
          {
            lessonSlug: "consistent-hashing-ring",
            title: { bn: "Consistent Hashing ও শার্টিং", en: "Consistent Hashing & Sharding" },
            priority: "core",
          },
          {
            lessonSlug: "api-rate-limiter",
            title: { bn: "API রেট লিমিটার ও লোড প্রটেকশন", en: "API Rate Limiter & Load Protection" },
            priority: "core",
          },
          {
            lessonSlug: "zero-trust-iam-firewall",
            title: { bn: "Zero Trust ও আর্কিটেকচারাল আইসোলেশন", en: "Zero Trust & Architectural Isolation" },
            priority: "core",
          },
          {
            lessonSlug: "owasp-llm-top10",
            title: { bn: "AI যুগের আর্কিটেকচারাল রিস্ক (OWASP LLM)", en: "AI-Era Architectural Risks (OWASP LLM)" },
            priority: "recommended",
          },
          {
            projectSlug: "gateway-rate-limiter",
            title: { bn: "প্রজেক্ট: Distributed-Ready Rate Limiter", en: "Project: Distributed-Ready Rate Limiter" },
            priority: "recommended",
          },
        ],
      },
      {
        id: "architect",
        label: { bn: "প্রিন্সিপাল / আর্কিটেক্ট (Architect)", en: "Architect" },
        description: {
          bn: "SOLID, Clean Architecture, DDD এবং CAP/PACELC সিস্টেম থিংকিং।",
          en: "Lead architecture decisions with SOLID, Clean/DDD layering, and systemic trade-off analysis.",
        },
        items: [
          {
            lessonSlug: "system-architecture-solid-ddd",
            title: { bn: "SOLID, Clean Architecture ও DDD", en: "SOLID, Clean Architecture & DDD" },
            priority: "core",
          },
          {
            lessonSlug: "system-thinking-tradeoffs",
            title: { bn: "সিস্টেম থিংকিং, ফিডব্যাক লুপ ও ট্রেড-অফ", en: "System Thinking, Feedback Loops & Trade-offs" },
            priority: "core",
          },
          {
            lessonSlug: "secure-rag-defense",
            title: { bn: "Secure RAG সিস্টেম ডিজাইন", en: "Secure RAG System Design" },
            priority: "recommended",
          },
          {
            projectSlug: "mini-kv-wal-engine",
            title: { bn: "প্রজেক্ট: Mini KV Store (WAL & Compaction)", en: "Project: Mini KV Store (WAL & Compaction)" },
            priority: "optional",
          },
        ],
      },
    ],
  },
  {
    slug: "fullstack-developer",
    title: {
      bn: "ফুল-স্ট্যাক ডেভেলপার",
      en: "Full-Stack Developer",
    },
    shortTitle: {
      bn: "ফুল-স্ট্যাক",
      en: "Full-Stack",
    },
    status: "live",
    category: "Software Engineering",
    icon: "Layers",
    accent: "blue",
    tagline: {
      bn: "ফ্রন্টএন্ড থেকে API, SQL ডেটাবেস, সিকিউরিটি ও AI-রেডি ফিচার পর্যন্ত এন্ড-টু-এন্ড প্রোডাক্ট নির্মাণ।",
      en: "Ship end-to-end products spanning API pipelines, fast SQL databases, OWASP security, and AI features.",
    },
    whatTopLevelDoes: {
      bn: "একজন **টপ-লেভেল ফুল-স্ট্যাক ডেভেলপার** শুধু UI আর API জোড়া লাগান না — তিনি বোঝেন ব্রাউজার থেকে HTTP/TLS রিকোয়েস্ট হয়ে API, DI পাইপলাইন ও SQL ইনডেক্স পেরিয়ে রেসপন্স কীভাবে ফিরে আসে। তাই তিনি শুরু থেকেই দ্রুত, নিরাপদ (XSS/IDOR/SQLi-মুক্ত) ও সহজে পরিবর্তনযোগ্য ফিচার বানাতে পারেন।",
      en: "A **top-level Full-Stack Developer** traces the entire request lifecycle from browser through TLS, API middleware, DI pipelines, and SQL indexes. That lets them ship fast, secure (XSS/IDOR/SQLi-resistant), and maintainable features end to end.",
    },
    levels: [
      {
        id: "junior",
        label: { bn: "জুনিয়র (Junior)", en: "Junior" },
        description: {
          bn: "প্রবলেম সলভিং, HTTP/TLS ও ব্যাকএন্ড পাইপলাইনের ভিত্তি।",
          en: "Build strong fundamentals in problem solving, HTTP/TLS, and backend API pipelines.",
        },
        items: [
          {
            lessonSlug: "problem-solving-big-o",
            title: { bn: "প্রবলেম সলভিং ও Big-O গ্রোথ", en: "Problem Solving & Big-O Growth" },
            priority: "core",
          },
          {
            lessonSlug: "ipv4-tcp-tls-handshake",
            title: { bn: "IPv4, TCP ও TLS হ্যান্ডশেক", en: "IPv4, TCP & TLS Handshake" },
            priority: "core",
          },
          {
            lessonSlug: "dotnet-aspnetcore-di",
            title: { bn: "ASP.NET Core API পাইপলাইন ও DI", en: "ASP.NET Core API Pipeline & DI" },
            priority: "core",
          },
        ],
      },
      {
        id: "mid",
        label: { bn: "মিড-লেভেল (Mid)", en: "Mid-Level" },
        description: {
          bn: "SQL টিউনিং, ওয়েব/API সিকিউরিটি এবং ইভেন্ট লুপ।",
          en: "Speed up queries with indexes, eliminate OWASP bugs, and master async event loops.",
        },
        items: [
          {
            lessonSlug: "efcore-sql-query-tuning",
            title: { bn: "EF Core ও SQL কোয়েরি টিউনিং", en: "EF Core & SQL Query Tuning" },
            priority: "core",
          },
          {
            lessonSlug: "web-api-security-owasp",
            title: { bn: "ওয়েব ও API সিকিউরিটি (OWASP)", en: "Web & API Security (OWASP)" },
            priority: "core",
          },
          {
            lessonSlug: "locks-deadlock-event-loop",
            title: { bn: "ইভেন্ট লুপ ও অ্যাসিঙ্ক কনকারেন্সি", en: "Event Loop & Async Concurrency" },
            priority: "recommended",
          },
          {
            projectSlug: "zero-trust-reverse-proxy",
            title: { bn: "প্রজেক্ট: Hardened Reverse Proxy & Headers", en: "Project: Hardened Reverse Proxy & Headers" },
            priority: "optional",
          },
        ],
      },
      {
        id: "senior",
        label: { bn: "সিনিয়র (Senior)", en: "Senior" },
        description: {
          bn: "রেট লিমিটিং, ডেটাবেস ইন্টারনালস ও AI ফিচারের নিরাপদ ইন্টিগ্রেশন।",
          en: "Protect APIs under traffic spikes and safely ship AI/RAG product features.",
        },
        items: [
          {
            lessonSlug: "api-rate-limiter",
            title: { bn: "API রেট লিমিটার ও থ্রটলিং", en: "API Rate Limiter & Throttling" },
            priority: "core",
          },
          {
            lessonSlug: "btree-vs-lsm-wal",
            title: { bn: "ডেটাবেস ইনডেক্স ইন্টারনালস (B-Tree/LSM)", en: "Database Storage Internals (B-Tree/LSM)" },
            priority: "recommended",
          },
          {
            lessonSlug: "secure-rag-defense",
            title: { bn: "Secure RAG ও AI ফিচার সিকিউরিটি", en: "Secure RAG & AI Feature Security" },
            priority: "recommended",
          },
          {
            projectSlug: "secure-rag-guardrails",
            title: { bn: "প্রজেক্ট: Secure RAG Pipeline & Guardrails", en: "Project: Secure RAG Pipeline & Guardrails" },
            priority: "recommended",
          },
        ],
      },
      {
        id: "architect",
        label: { bn: "স্টাফ / আর্কিটেক্ট (Tech Lead)", en: "Tech Lead / Architect" },
        description: {
          bn: "ক্লিন আর্কিটেকচার ও প্রোডাক্ট ট্রেড-অফ চিন্তা।",
          en: "Balance product speed with long-term clean architecture and systemic trade-offs.",
        },
        items: [
          {
            lessonSlug: "system-architecture-solid-ddd",
            title: { bn: "SOLID, Clean Architecture ও DDD", en: "SOLID, Clean Architecture & DDD" },
            priority: "core",
          },
          {
            lessonSlug: "system-thinking-tradeoffs",
            title: { bn: "সিস্টেম থিংকিং ও ট্রেড-অফ", en: "System Thinking & Trade-offs" },
            priority: "core",
          },
        ],
      },
    ],
  },

];

const LEGACY_ROLE_META: Record<string, { nativeStack: string[]; roadmapRef?: string }> = {
  "dotnet-backend-developer": {
    nativeStack: ["C#", ".NET", "ASP.NET Core", "EF Core", "SQL Server/Postgres", "Docker"],
    roadmapRef: "https://roadmap.sh/aspnet-core",
  },
  "systems-engineer": {
    nativeStack: ["C", "Rust", "Linux/POSIX", "epoll", "pthreads", "GDB/ASan"],
    roadmapRef: "https://roadmap.sh/cpp",
  },
  "cybersecurity-ai-security": {
    nativeStack: ["OWASP", "AppSec", "LLM Security", "Zero Trust", "Threat Modeling", "TLS"],
    roadmapRef: "https://roadmap.sh/cyber-security",
  },
  "network-cloud-engineer": {
    nativeStack: ["TCP/IP", "DNS", "TLS 1.3", "Zero Trust", "Reverse Proxy", "Docker"],
    roadmapRef: "https://roadmap.sh/cloud-computing",
  },
  "system-architect": {
    nativeStack: ["DDIA", "DDD", "ADRs", "Distributed Systems", "Raft", "Event-Driven"],
    roadmapRef: "https://roadmap.sh/software-architect",
  },
  "fullstack-developer": {
    nativeStack: ["TypeScript", "React/Next.js", "APIs", "SQL", "Auth", "Docker"],
    roadmapRef: "https://roadmap.sh/full-stack",
  },
};

function enrichLegacyRoleToSevenLevels(role: RoleItem): RoleItem {
  const byId = new Map<string, RoleLevel>(role.levels.map((l) => [l.id, l]));
  const zeroMeta = LADDER_META_BY_ID.zero;
  const juniorMeta = LADDER_META_BY_ID.junior;
  const midMeta = LADDER_META_BY_ID.mid;
  const seniorMeta = LADDER_META_BY_ID.senior;
  const staffMeta = LADDER_META_BY_ID.staff;
  const principalMeta = LADDER_META_BY_ID.principal;
  const distMeta = LADDER_META_BY_ID.distinguished;

  const junior = byId.get("junior");
  const mid = byId.get("mid");
  const senior = byId.get("senior");
  const arch = byId.get("architect");

  const zeroItems = junior ? junior.items.slice(0, 3) : [];
  const remainingJuniorItems = junior && junior.items.length > 3 ? junior.items.slice(3) : junior?.items ?? [];
  const seniorAll = senior?.items ?? [];
  const seniorHalf = Math.ceil(seniorAll.length * 0.65);
  const seniorItems = seniorAll.slice(0, seniorHalf);
  const staffItems = seniorAll.length > seniorHalf ? seniorAll.slice(seniorHalf) : [
    {
      title: { bn: "মাল্টি-টিম RFC/ADR ও আর্কিটেকচারাল ট্রেড-অফ রিভিউ", en: "Cross-Team RFC/ADR & Architecture Trade-Off Reviews" },
      isPlanned: true,
      priority: "core" as const,
    },
  ];

  const meta = LEGACY_ROLE_META[role.slug];
  const levels: RoleLevel[] = [
    {
      id: "zero",
      label: zeroMeta.label,
      description: {
        bn: `${role.shortTitle.bn} ট্র্যাকের প্রথম ধাপ — মূল টার্মিনোলজি, টুলিং ও ফাউন্ডেশন।`,
        en: `Absolute zero entry into ${role.shortTitle.en} — core vocabulary, tooling & mental models.`,
      },
      scope: zeroMeta.scope,
      autonomy: zeroMeta.autonomy,
      impactRubric: zeroMeta.impactRubric,
      items: zeroItems,
    },
    {
      id: "junior",
      label: juniorMeta.label,
      description: junior?.description ?? { bn: "মূল ভিত্তি ও প্র্যাকটিক্যাল স্কোপড কাজ।", en: "Core foundation and scoped delivery." },
      scope: juniorMeta.scope,
      autonomy: juniorMeta.autonomy,
      impactRubric: juniorMeta.impactRubric,
      items: remainingJuniorItems,
    },
    {
      id: "mid",
      label: midMeta.label,
      description: mid?.description ?? { bn: "স্বাধীন ফিচার ওনারশিপ ও টেস্টিং।", en: "Independent feature ownership & testing." },
      scope: midMeta.scope,
      autonomy: midMeta.autonomy,
      impactRubric: midMeta.impactRubric,
      items: mid?.items ?? [],
    },
    {
      id: "senior",
      label: seniorMeta.label,
      description: senior?.description ?? { bn: "টিম-লেভেল সিস্টেম ডিজাইন ও ইন্টারনালস।", en: "Team-level systems, internals & reliability." },
      scope: seniorMeta.scope,
      autonomy: seniorMeta.autonomy,
      impactRubric: seniorMeta.impactRubric,
      items: seniorItems,
    },
    {
      id: "staff",
      label: staffMeta.label,
      description: {
        bn: "মাল্টি-টিম মাইগ্রেশন, ADR/RFC ও ক্রস-টিম টেকনিক্যাল স্ট্যান্ডার্ড।",
        en: "Multi-team migrations, RFC/ADR governance & cross-team standards.",
      },
      scope: staffMeta.scope,
      autonomy: staffMeta.autonomy,
      impactRubric: staffMeta.impactRubric,
      items: staffItems,
    },
    {
      id: "principal",
      label: principalMeta.label,
      description: arch?.description ?? { bn: "কোম্পানি-ওয়াইড আর্কিটেকচার ও রেজিলিয়েন্স।", en: "Company-wide architecture & resilience." },
      scope: principalMeta.scope,
      autonomy: principalMeta.autonomy,
      impactRubric: principalMeta.impactRubric,
      items: arch?.items ?? [],
    },
    {
      id: "distinguished",
      label: distMeta.label,
      description: {
        bn: "ইন্ডাস্ট্রি-লেভেল ইনোভেশন, ওপেন-সোর্স RFC ও দীর্ঘমেয়াদি রিসার্চ।",
        en: "Industry-defining RFCs, open-source innovation & research-grade architecture.",
      },
      scope: distMeta.scope,
      autonomy: distMeta.autonomy,
      impactRubric: distMeta.impactRubric,
      items: [
        {
          title: { bn: "ওপেন-সোর্স / ইন্ডাস্ট্রি RFC ও বেঞ্চমার্ক পাবলিকেশন", en: "Author Open-Source / Industry RFCs & Benchmarks" },
          isPlanned: true,
          priority: "core",
        },
        {
          title: { bn: "Principal মেন্টরশিপ ও মাল্টি-ইয়ার টেকনোলজি ভিশন", en: "Principal Mentorship & Multi-Year Technical Vision" },
          isPlanned: true,
          priority: "recommended",
        },
      ],
    },
  ];

  return {
    ...role,
    nativeStack: meta?.nativeStack,
    roadmapRef: meta?.roadmapRef,
    deepContentStatus: "live",
    levels,
  };
}

export const ROLES: RoleItem[] = [
  ...LEGACY_ROLES.map(enrichLegacyRoleToSevenLevels),
  ...ENGINEERING_ROLES,
  ...AI_DATA_ROLES,
  ...INFRA_SECURITY_ROLES,
  ...LEADERSHIP_PRODUCT_ROLES,
];

export function getRoleBySlug(slug: string): RoleItem | undefined {
  return ROLES.find((role) => role.slug === slug);
}

export function getRolesForLesson(lessonSlug: string): RoleItem[] {
  return ROLES.filter((role) =>
    role.levels.some((level) =>
      level.items.some((item) => item.lessonSlug === lessonSlug),
    ),
  );
}

export function getRolesForProject(projectSlug: string): RoleItem[] {
  return ROLES.filter((role) =>
    role.levels.some((level) =>
      level.items.some((item) => item.projectSlug === projectSlug),
    ),
  );
}

export function getRolesByCategory(category: RoleCategory): RoleItem[] {
  return ROLES.filter((role) => role.category === category);
}
