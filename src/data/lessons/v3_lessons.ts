import type { LessonData } from "@/types/content";

export const V3_LESSONS: LessonData[] = [
  {
    slug: "dotnet-aspnetcore-di",
    stageId: 6,
    order: 3,
    title: {
      bn: "ASP.NET Core Middleware পাইপলাইন ও DI Lifetime",
      en: "ASP.NET Core Middleware Pipeline & DI Lifetimes",
    },
    shortTitle: {
      bn: "ASP.NET Core & DI",
      en: "ASP.NET Core & DI",
    },
    summary: {
      bn: "একটি HTTP রিকোয়েস্ট কীভাবে Middleware-এর পর পর ধাপ পেরিয়ে কন্ট্রোলারে পৌঁছায়, আর `Transient`, `Scoped`, `Singleton` সার্ভিসের আয়ুষ্কাল ও Captive Dependency ফাঁদ কীভাবে এড়াতে হয়।",
      en: "How an HTTP request flows through ASP.NET Core middleware layers, and how `Transient`, `Scoped`, and `Singleton` lifetimes prevent memory leaks and captive dependency bugs.",
    },
    readMinutes: 10,
    difficulty: "Practitioner",
    prerequisites: ["ipv4-tcp-tls-handshake", "stack-vs-heap"],
    whyItMatters: {
      bn: "বাস্তব .NET প্রোডাকশন অ্যাপে বেশিরভাগ অদ্ভুত বাগ — যেমন এক ইউজারের ডেটা অন্য ইউজারে চলে যাওয়া, `DbContext` থ্রেড-ক্র্যাশ, বা মেমোরি লিক — তৈরি হয় ভুল Middleware ক্রম অথবা ভুল DI Lifetime থেকে। এটি না জানলে বড় সিস্টেম নিরাপদভাবে স্কেল করা সম্ভব নয়।",
      en: "Most subtle production bugs in .NET — cross-request data leaks, `DbContext` concurrency crashes, and silent memory leaks — trace back to wrong middleware ordering or mismatched DI lifetimes. Mastering both is non-negotiable for backend engineers.",
    },
    mentalModel: {
      heading: {
        bn: "একটি রাশিয়ান ডল পাইপলাইন ও ৩ ধরনের পাস",
        en: "A Russian-Doll Pipeline & Three Badge Lifetimes",
      },
      paragraphs: [
        {
          bn: "ASP.NET Core-এর **Middleware Pipeline** কাজ করে একটার ভেতর আরেকটা পুতুলের (Russian Doll / Onion) মতো। রিকোয়েস্ট ঢোকার সময় `ExceptionHandler → HTTPS → Routing → Authentication → Authorization → Endpoint` ক্রমে ভেতরে যায়, আর রেসপন্স ফেরার সময় **ঠিক উল্টো ক্রমে** বাইরে আসে! তাই `UseAuthentication()` অবশ্যই `UseAuthorization()`-এর আগে রাখতে হয়।",
          en: "ASP.NET Core's **middleware pipeline** behaves like nested Russian dolls. Incoming requests travel inward through `ExceptionHandler → HTTPS → Routing → Authentication → Authorization → Endpoint`, and responses unwind in **exact reverse order** — which is why ordering matters (`UseAuthentication()` before `UseAuthorization()`).",
        },
        {
          bn: "Dependency Injection (DI) কন্টেইনার ঠিক করে একটি সার্ভিসের নতুন ইনস্ট্যান্স কখন তৈরি হবে। **`Transient`**: প্রতিবার চাইলেই নতুন; **`Scoped`**: একটি HTTP রিকোয়েস্টের জন্য ঠিক ১টি (যেমন `DbContext`); **`Singleton`**: পুরো অ্যাপ চালু থাকা পর্যন্ত মাত্র ১টি।",
          en: "The DI container controls when instances are created and disposed. **`Transient`** builds a fresh object every time it is requested; **`Scoped`** creates one instance per HTTP request (ideal for `DbContext`); **`Singleton`** shares one instance across the entire application lifetime.",
        },
        {
          bn: "**Captive Dependency Trap**: ধরো একটি `Singleton` সার্ভিস তার কনস্ট্রাক্টরে একটি `Scoped` সার্ভিস (`DbContext`) ইনজেক্ট করে রাখল! তখন সেই `Scoped` অবজেক্টটি আর রিকোয়েস্ট শেষে ডিসপোজ হয় না — বরং Singleton-এর সাথে বন্দী হয়ে পুরো অ্যাপের জন্য শেয়ার্ড হয়ে যায়, যার ফলে ডেটা করাপশন ও ক্র্যাশ ঘটে।",
          en: "**The Captive Dependency Trap**: if a `Singleton` injects a `Scoped` service (like `DbContext`) in its constructor, that scoped instance becomes trapped inside the singleton forever. It never disposes per request and gets hit concurrently by multiple users — causing race conditions and stale state.",
        },
      ],
      analogy: {
        bn: "`Transient` হলো ওয়ান-টাইম পেপার কাপ (প্রতি ব্যবহারে নতুন), `Scoped` হলো রেস্তোরাঁয় তোমার টেবিলের পানির জগ (পুরো মিল/রিকোয়েস্টে একটাই, শেষে পরিষ্কার হয়), আর `Singleton` হলো শহরের মেইন পানির ট্যাংক (সবার জন্য একটাই)! পেপার কাপের বদলে পুরো টেবিলের জগটা শহরের ট্যাংকের ভেতর আটকে রাখলেই Captive Dependency ঘটে।",
        en: "`Transient` is a disposable coffee cup (new every time), `Scoped` is a pitcher assigned to your dining table (cleared when your meal/request ends), and `Singleton` is the city water tower (one shared forever). Locking a table's pitcher inside the water tower is a captive dependency.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: একটি HTTP রিকোয়েস্টে Controller ও একটি Helper Service — দুজনেই একই `RequestTracker` সার্ভিস চায়। যদি `RequestTracker`-কে `Scoped` বনাম `Transient` হিসেবে রেজিস্টার করা হয়, তবে একটি রিকোয়েস্টে মোট কয়টি ইনস্ট্যান্স তৈরি হবে?",
        en: "Think first: both a Controller and a Helper Service ask for `RequestTracker` during a single HTTP request. How many instances are created if `RequestTracker` is registered as `Scoped` vs `Transient`?",
      },
      answer: {
        bn: "`Scoped` হলে তৈরি হবে **১টি** ইনস্ট্যান্স (Controller ও Helper দুজনেই একই অবজেক্ট শেয়ার করবে)। `Transient` হলে তৈরি হবে **২টি** আলাদা ইনস্ট্যান্স! আর পরের HTTP রিকোয়েস্টে `Scoped`-ও নতুন ১টি তৈরি করবে।",
        en: "`Scoped` creates **1** shared instance for that request (both Controller and Helper see the exact same ID). `Transient` creates **2** separate instances. On the next HTTP request, `Scoped` creates a fresh instance.",
      },
    },
    visualizerId: "dotnet-pipeline",
    visualizerIntro: {
      bn: "Middleware স্টেপগুলো চালিয়ে দেখো রিকোয়েস্ট ও রেসপন্স কীভাবে উল্টো ক্রমে ফেরে, তারপর `Transient`, `Scoped`, `Singleton` সিলেক্ট করে Request 1 ও Request 2-এর Instance ID তুলনা করো — আর Captive Dependency সতর্কবার্তাটি লক্ষ করো!",
      en: "Step through the middleware request/response flow, then toggle `Transient`, `Scoped`, and `Singleton` to compare instance IDs across Request 1 and Request 2 — including the captive dependency warning.",
    },
    codeExample: {
      title: {
        bn: "Middleware র‍্যাপিং ও DI Lifetime (৩টি ভাষার সমতুল্য প্যাটার্ন)",
        en: "Middleware wrapping & DI lifetimes across 3 ecosystems",
      },
      description: {
        bn: "একটি টাইমিং/লগিং Middleware এবং স্কোপড রিকোয়েস্ট কনটেক্সট কীভাবে C, Rust, ও ASP.NET Core (C#)-এ ডিজাইন করা হয়।",
        en: "Compare how request-scoped state and composable middleware pipelines look in C, Rust, and ASP.NET Core (C#).",
      },
      c: {
        code: `#include <stdio.h>
#include <stdint.h>

typedef struct { uint64_t app_boot_id; } AppSingleton;
typedef struct { uint64_t request_id; } RequestScoped;

typedef void (*HandlerFn)(AppSingleton *, RequestScoped *);

void logging_middleware(AppSingleton *app, RequestScoped *req, HandlerFn next) {
    printf("[IN]  req=%llu\\n", (unsigned long long)req->request_id);
    next(app, req); // call inner middleware / endpoint
    printf("[OUT] req=%llu (reverse unwind)\\n", (unsigned long long)req->request_id);
}

void endpoint(AppSingleton *app, RequestScoped *req) {
    printf("  handling req=%llu using singleton boot=%llu\\n",
           (unsigned long long)req->request_id,
           (unsigned long long)app->app_boot_id);
}

int main(void) {
    AppSingleton singleton = { .app_boot_id = 42 };
    for (uint64_t id = 1; id <= 2; id++) {
        RequestScoped scoped = { .request_id = id }; // stack-scoped per request
        logging_middleware(&singleton, &scoped, endpoint);
    }
    return 0;
}`,
        note: {
          bn: "C-তে কোনো ম্যাজিক DI কন্টেইনার নেই — ফাংশন পয়েন্টার ও প্যারামিটার লাইফটাইম দিয়েই স্পষ্টভাবে বোঝা যায় কোন ডেটা `Singleton` আর কোনটি প্রতি রিকোয়েস্টে `Scoped`!",
          en: "C has no DI container, making lifetimes explicit: `singleton` outlives the loop while `scoped` lives strictly on the stack for one request.",
        },
        runCmd: "gcc di_pipeline.c -o di_pipeline.exe && ./di_pipeline.exe",
      },
      rust: {
        code: `use std::sync::Arc;

struct AppState { app_name: &'static str } // Singleton via Arc
struct RequestCtx { req_id: u64 }          // Scoped per request

fn logging_middleware(state: Arc<AppState>, ctx: &mut RequestCtx, next: impl FnOnce(Arc<AppState>, &mut RequestCtx)) {
    println!("[IN]  req={}", ctx.req_id);
    next(state, ctx);
    println!("[OUT] req={} (unwind)", ctx.req_id);
}

fn main() {
    let singleton = Arc::new(AppState { app_name: "api" });
    for id in 1..=2 {
        let mut scoped = RequestCtx { req_id: id };
        let app_clone = Arc::clone(&singleton);
        logging_middleware(app_clone, &mut scoped, |app, req| {
            println!("  {} handling req={}", app.app_name, req.req_id);
        });
    } // 'scoped' drops deterministically at the end of every request
}`,
        note: {
          bn: "Rust-এ (যেমন Axum/Actix) `Arc<AppState>` হলো `Singleton` — আর বোরো চেকার নিশ্চিত করে যে একটি `RequestCtx` রেফারেন্স কখনোই ভুল করে `Singleton`-এ বন্দী (captive dependency) হতে পারবে না!",
          en: "In Rust web frameworks like Axum, `Arc<AppState>` models a singleton while the borrow checker makes captive dependencies to short-lived `&RequestCtx` impossible at compile time.",
        },
        runCmd: "rustc di_pipeline.rs -o di_pipeline.exe && ./di_pipeline.exe",
      },
      csharp: {
        code: `// ASP.NET Core minimal API (Program.cs)
var builder = WebApplication.CreateBuilder(args);

builder.Services.AddSingleton<AppMetrics>();       // 1 per app
builder.Services.AddScoped<OrderDbContext>();      // 1 per HTTP request
builder.Services.AddTransient<EmailFormatter>();   // new every injection

// In Development, ASP.NET Core auto-enables ValidateScopes!
var app = builder.Build();

app.Use(async (context, next) =>
{
    Console.WriteLine($"[IN]  {context.Request.Path}");
    await next(); // invokes next middleware / endpoint
    Console.WriteLine($"[OUT] {context.Response.StatusCode}");
});

app.MapGet("/orders", (OrderDbContext db, AppMetrics metrics) =>
{
    metrics.Increment();
    return Results.Ok(new { RequestScope = db.GetHashCode() });
});

app.Run();`,
        note: {
          bn: "বড় টিপ: ASP.NET Core `Development` মোডে `ValidateScopes = true` চালু থাকে, তাই `Singleton`-এর ভেতর `Scoped` ইনজেক্ট করলে সাথে সাথে এরর দেয়। প্রোডাকশনে `Singleton`-এ স্কোপড কাজ করতে চাইলে `IServiceScopeFactory.CreateScope()` ব্যবহার করো!",
          en: "ASP.NET Core enables `ValidateScopes` in Development to catch captive dependencies immediately. If a singleton genuinely needs scoped work, inject `IServiceScopeFactory` and call `CreateScope()`.",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "Middleware ক্রম মানেই আচরণ", en: "Middleware Order Defines Behavior" },
        detail: {
          bn: "Exception Handler সবার আগে, তারপর HTTPS/Routing, তারপর `UseAuthentication()` → `UseAuthorization()`, এবং শেষে Endpoint। ক্রম উল্টালে অথোরাইজেশন বাগ বা অরক্ষিত রুট তৈরি হয়।",
          en: "Exception handling belongs at the outer edge; `UseAuthentication()` must precede `UseAuthorization()` before hitting endpoints.",
        },
      },
      {
        title: { bn: "Captive Dependency এড়িয়ে চলো", en: "Never Capture Scoped in Singleton" },
        detail: {
          bn: "`Singleton` কেবল `Singleton` (বা stateless `Transient`) নিতে পারে — `Scoped` (`DbContext`) কখনো নয়! প্রয়োজনে `IServiceScopeFactory` দিয়ে আলাদা স্কোপ খোলো।",
          en: "A singleton must never capture a scoped dependency directly. Use `IServiceScopeFactory` inside background workers or singletons.",
        },
      },
      {
        title: { bn: "Stateful বনাম Stateless Singleton", en: "Thread-Safety in Singletons" },
        detail: {
          bn: "যেহেতু `Singleton` সব থ্রেডে শেয়ার হয়, এর ভেতরে সাধারণ `List<T>` বা `Dictionary<K,V>` মিউটেট করা বিপজ্জনক — `ConcurrentDictionary` বা `lock`/immutable ডিজাইন ব্যবহার করো।",
          en: "Singletons execute across concurrent requests; guard any mutable state with thread-safe collections (`ConcurrentDictionary`) or keep singletons immutable.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "DI ও Lifetime চেকিং", en: "DI & Lifetime Checking" },
        c: { bn: "ম্যানুয়াল struct পাসিং — কোনো runtime overhead নেই", en: "Manual structs — zero overhead, no container" },
        rust: { bn: "কম্পাইল-টাইম lifetime/ownership (`Arc` + borrow checker)", en: "Compile-time verified (`Arc` + borrow checker)" },
        csharp: { bn: "Built-in DI কন্টেইনার (`ValidateScopes` runtime check)", en: "Built-in DI container (`ValidateScopes` at startup)" },
      },
      {
        label: { bn: "Middleware কাস্টমাইজেশন", en: "Pipeline Ergonomics" },
        c: { bn: "ফাংশন পয়েন্টার দিয়ে নিম্ন-স্তরের নিয়ন্ত্রণ", en: "Raw function pointers, maximum control" },
        rust: { bn: "Tower/Axum লেয়ারে জিরো-কস্ট টাইপ-সেফ কম্পোজিশন", en: "Zero-cost typed Tower layers" },
        csharp: { bn: "`app.Use(...)` দিয়ে দ্রুত ও স্ট্যান্ডার্ড HTTP পাইপলাইন", en: "Ergonomic `app.Use(...)` delegate pipeline" },
      },
    ],
    quiz: [
      {
        id: "q-dotnet-1",
        question: {
          bn: "একটি `Singleton` ব্যাকগ্রাউন্ড সার্ভিসের কনস্ট্রাক্টরে সরাসরি `Scoped` `AppDbContext` ইনজেক্ট করলে কী সমস্যা হয়?",
          en: "What goes wrong if a `Singleton` service injects a `Scoped` `AppDbContext` directly in its constructor?",
        },
        options: [
          { bn: "অ্যাপটি সবসময় দ্রুত চলবে", en: "The app runs faster with zero downsides" },
          { bn: "Captive Dependency — `DbContext` চিরতরে বন্দী হয়ে থ্রেড-সেফটি ভাঙবে ও মেমোরি বাড়বে", en: "Captive dependency — `DbContext` stays trapped, breaking thread safety and leaking state" },
          { bn: "HTTP স্ট্যাটাস `200` বদলে `404` হয়ে যাবে", en: "All responses automatically turn into `404`" },
          { bn: "`DbContext` প্রতি মিলিসেকেন্ডে ডিসপোজ হবে", en: "`DbContext` disposes every millisecond" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`DbContext` থ্রেড-সেফ নয় এবং প্রতি রিকোয়েস্টের জন্য তৈরি হয়। `Singleton`-এর ভেতরে আটকে রাখলে একই ইনস্ট্যান্স একাধিক রিকোয়েস্টে একসাথে ব্যবহৃত হবে (Captive Dependency)। সঠিক সমাধান হলো `IServiceScopeFactory` ব্যবহার করা।",
          en: "`DbContext` is not thread-safe and is meant to live for one unit of work. Capturing it in a singleton traps it for the app's lifetime; create a fresh scope via `IServiceScopeFactory` instead.",
        },
      },
      {
        id: "q-dotnet-2",
        question: {
          bn: "ASP.NET Core পাইপলাইনে `UseAuthorization()` কি `UseAuthentication()`-এর আগে বসানো উচিত?",
          en: "In ASP.NET Core, should `UseAuthorization()` be registered before `UseAuthentication()`?",
        },
        options: [
          { bn: "হ্যাঁ, কারণ আগে পারমিশন চেক করা ভালো", en: "Yes, permissions should always run before identity" },
          { bn: "না, আগে `UseAuthentication()` দিয়ে ইউজার কে তা জানতে হবে, তারপর `UseAuthorization()` দিয়ে কী পারবে তা চেক করতে হবে", en: "No — `UseAuthentication()` must identify the user before `UseAuthorization()` checks permissions" },
          { bn: "ক্রমে কোনো পার্থক্য নেই", en: "Order does not affect middleware behavior" },
          { bn: "দুটো একসাথে ব্যবহার করা যায় না", en: "They cannot be used in the same app" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Authentication = তুমি কে (`HttpContext.User` সেট করা), Authorization = তোমার অনুমতি আছে কি না। উল্টো করলে ইউজারকে সবসময় anonymous ভেবে `401/403` দেবে!",
          en: "Authentication populates `HttpContext.User` (who you are); Authorization checks policies against that principal (what you can access).",
        },
      },
    ],
    furtherReading: [
      {
        title: "ASP.NET Core Middleware & Dependency Injection Docs",
        author: "Microsoft Learn",
        section: { bn: "Fundamentals — Middleware & DI Service Lifetimes", en: "Fundamentals — Middleware & DI Service Lifetimes" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/aspnet/core/fundamentals/middleware/",
      },
      {
        title: "Dependency Injection Principles, Practices, and Patterns",
        author: "Steven van Deursen & Mark Seemann",
        section: { bn: "Object Lifetime & Captive Dependencies", en: "Object Lifetime & Captive Dependencies" },
      },
    ],
  },
  {
    slug: "efcore-sql-query-tuning",
    stageId: 4,
    order: 2,
    title: {
      bn: "EF Core ও SQL Query Tuning (Index, N+1 ও Tracking)",
      en: "EF Core & SQL Query Tuning (Indexes, N+1 & Tracking)",
    },
    shortTitle: {
      bn: "EF Core & SQL Tuning",
      en: "EF Core & SQL",
    },
    summary: {
      bn: "কেন ১০ লাখ রো-এর টেবিলে **Full Table Scan** অ্যাপ থামিয়ে দেয়, কীভাবে **B-Tree Index Seek**, **N+1 Query** সমাধান, **`AsNoTracking()`**, ও **Parameterized Queries** অ্যাপকে ১০০× দ্রুত ও নিরাপদ করে।",
      en: "Why a **Full Table Scan** destroys latency at 1M rows, and how **B-Tree Index Seeks**, fixing **N+1 queries**, **`AsNoTracking()`**, and **parameterized queries** unlock order-of-magnitude speedups.",
    },
    readMinutes: 10,
    difficulty: "Practitioner",
    prerequisites: ["btree-vs-lsm-wal"],
    whyItMatters: {
      bn: "বেশিরভাগ ব্যাকএন্ড API ধীর হয় CPU বা কোডের কারণে নয় — বরং অদক্ষ SQL কুয়েরি, মিসিং ইনডেক্স, আর অজান্তে তৈরি হওয়া শত শত N+1 ডেটাবেস রাউন্ড-ট্রিপের কারণে। EF Core সুন্দরভাবে লেখার মানে SQL না বোঝা নয়!",
      en: "Most slow backend APIs are bound by the database, not CPU. Missing indexes, accidental N+1 loops, and unnecessary ORM change tracking silently kill throughput while looking completely innocent in C#.",
    },
    mentalModel: {
      heading: {
        bn: "পুরো বই উল্টে খোঁজা বনাম সূচিপত্র (Index) দেখে ১ পাতায় যাওয়া",
        en: "Reading Every Page vs Jumping via the Book's Index",
      },
      paragraphs: [
        {
          bn: "১০ লাখ ইউজার থেকে `Email = 'a@b.com'` খুঁজতে যদি ইনডেক্স না থাকে, ডেটাবেসকে **Full Table Scan** করে হাজার হাজার ডিস্ক পেজ পড়তে হয়। কিন্তু `Email`-এ **B-Tree Index** থাকলে ডেটাবেস মাত্র ৩–৪টি পেজ পেরিয়ে (**Index Seek**) সরাসরি ঠিক রো-তে পৌঁছে যায় (`O(log N)`)!",
          en: "Without an index on `Email`, finding one user among 1M rows forces a **Full Table Scan** across thousands of data pages. With a **B-Tree index**, the engine performs an **Index Seek** in just ~3–4 tree hops (`O(log N)`).",
        },
        {
          bn: "**N+1 Query Problem**: ধরো তুমি ১০০টি `Order` আনলে (১টি কুয়েরি), তারপর `foreach` লুপে প্রতিটির `order.Customer.Name` পড়লে — ORM লুপের ভেতর আরও ১০০টি আলাদা SQL কুয়েরি পাঠায়! মোট ১০১ রাউন্ড-ট্রিপ। সমাধান: `JOIN` / EF Core `.Include()` বা `.Select()` projection দিয়ে মাত্র **১টি কুয়েরি**!",
          en: "**The N+1 Problem**: fetching 100 `Orders` (1 query) and then reading `order.Customer.Name` inside a loop fires 100 extra queries — 101 network round trips! Fix it with an explicit `JOIN`, `.Include()`, or a `.Select()` projection (1 round trip).",
        },
        {
          bn: "রিড-অনলি API-তে EF Core ডিফল্টভাবে প্রতিটি অবজেক্টের স্ন্যাপশট মেমোরিতে ধরে রাখে (Change Tracking)। **`.AsNoTracking()`** দিলে CPU ও RAM অনেক বাঁচে। আর ইনপুট কখনো স্ট্রিং কনক্যাটেনেশন দিয়ে SQL-এ জুড়বে না — সবসময় **Parameterized Queries** ব্যবহার করো (SQL Injection রোধ + Query Plan ক্যাশিং)।",
          en: "For read-only endpoints, EF Core tracks every returned entity in RAM by default. Adding **`.AsNoTracking()`** skips snapshot allocation. And always use **parameterized queries** — never string concatenation — to block SQL injection and reuse execution plans.",
        },
      ],
      analogy: {
        bn: "N+1 হলো মুদি দোকানে গিয়ে ১ বার লিস্ট দেখা, তারপর ১০০টা জিনিসের জন্য ১০০ বার আলাদাভাবে বাসা থেকে দোকানে আসা-যাওয়া করা! `JOIN` / Projection হলো এক ট্রিপেই ব্যাগ ভরে সব নিয়ে আসা।",
        en: "An N+1 query is driving back and forth to the grocery store 100 separate times for each item on your list instead of loading one cart in a single trip.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: ১,০০০,০০০ (১০ লাখ) রো-এর একটি টেবিলে যদি `WHERE Email = @e` চালানো হয়, তবে **Full Table Scan** বনাম **B-Tree Index Seek**-এ আনুমানিক কতটি 8KB ডিস্ক পেজ পড়া লাগবে?",
        en: "Think first: querying `WHERE Email = @e` on a 1,000,000-row table — roughly how many 8 KB pages must the database read for a **Full Table Scan** vs a **B-Tree Index Seek**?",
      },
      answer: {
        bn: "Full Table Scan-এ **~10,000+ পেজ** পুরো পড়তে হয়! কিন্তু B-Tree Index Seek-এ সাধারণত মাত্র **3 থেকে 4টি পেজ** (root → branch → leaf → row lookup)! প্রায় ৩,০০০× কম I/O!",
        en: "A Full Table Scan reads **~10,000+ pages** sequentially; a B-Tree Index Seek walks root → branch → leaf in just **3–4 page reads** — over 3,000× less I/O!",
      },
    },
    visualizerId: "sql-index",
    visualizerIntro: {
      bn: "প্রথমে **Full Table Scan** ও **B-Tree Index Seek** টগল করে ১০ লাখ রো-এর পেজ রিড তুলনা করো; তারপর **N+1 Query (101 round trips)** বনাম **JOIN / Include (1 round trip)** টগল করে নেটওয়ার্ক ল্যাটেন্সি পার্থক্য দেখো!",
      en: "Toggle between Full Table Scan and B-Tree Index Seek to compare page reads across 1M rows, then compare N+1 (101 round trips) against a single JOIN/Include query.",
    },
    codeExample: {
      title: {
        bn: "Parameterized Query ও Projection (SQL Injection মুক্ত ও দ্রুত)",
        en: "Parameterized queries & projections across 3 languages",
      },
      description: {
        bn: "ব্যবহারকারীর ইমেইল প্যারামিটার হিসেবে পাঠিয়ে কেবল প্রয়োজনীয় কলামগুলো নিরাপদভাবে পড়া — N+1 ও Change Tracking ছাড়াই।",
        en: "Fetch only needed columns safely with bound parameters — avoiding SQL injection, SELECT *, and N+1 round trips.",
      },
      c: {
        code: `// SQLite C API: parameterized query prevents SQL injection!
#include <sqlite3.h>
#include <stdio.h>

void find_user(sqlite3 *db, const char *email) {
    const char *sql = "SELECT id, name FROM users WHERE email = ?1;";
    sqlite3_stmt *stmt = NULL;
    if (sqlite3_prepare_v2(db, sql, -1, &stmt, NULL) == SQLITE_OK) {
        sqlite3_bind_text(stmt, 1, email, -1, SQLITE_TRANSIENT);
        while (sqlite3_step(stmt) == SQLITE_ROW) {
            printf("User #%d: %s\\n",
                   sqlite3_column_int(stmt, 0),
                   sqlite3_column_text(stmt, 1));
        }
        sqlite3_finalize(stmt);
    }
}`,
        note: {
          bn: "`sqlite3_bind_text()` ডেটাকে SQL কোড থেকে আলাদা রাখে — তাই `email = \"' OR 1=1 --\"` দিলেও সেটি কেবল একটি সাধারণ স্ট্রিং হিসেবেই খোঁজা হবে!",
          en: "`sqlite3_bind_text()` separates SQL syntax from untrusted input so payloads like `' OR 1=1 --` are treated strictly as literal data.",
        },
        runCmd: "gcc query.c -lsqlite3 -o query.exe && ./query.exe",
      },
      rust: {
        code: `// Conceptual sqlx parameterized JOIN query (1 round trip, zero N+1!)
struct OrderSummary {
    order_id: i64,
    customer_name: String,
    total_cents: i64,
}

async fn recent_orders(pool: &sqlx::PgPool, min_cents: i64) -> sqlx::Result<Vec<OrderSummary>> {
    sqlx::query_as!(
        OrderSummary,
        r#"SELECT o.id AS order_id, c.name AS customer_name, o.total_cents
           FROM orders o
           JOIN customers c ON c.id = o.customer_id
           WHERE o.total_cents >= $1
           LIMIT 100"#,
        min_cents
    )
    .fetch_all(pool)
    .await
}`,
        note: {
          bn: "Rust-এর `sqlx::query_as!` ম্যাক্রো কম্পাইল টাইমেই SQL সিনট্যাক্স, কলাম টাইপ ও প্যারামিটার যাচাই করে — রানটাইম টাইপো প্রায় শূন্য!",
          en: "`sqlx::query_as!` type-checks the SQL query and bound parameters at compile time while keeping it to a single `JOIN` round trip.",
        },
        runCmd: "cargo check  # (requires sqlx dependency & DATABASE_URL)",
      },
      csharp: {
        code: `// Fast, read-only EF Core query: 1 SQL round trip, no tracking overhead!
public async Task<List<OrderDto>> GetRecentOrdersAsync(
    AppDbContext db,
    decimal minTotal,
    CancellationToken ct)
{
    return await db.Orders
        .AsNoTracking()                      // skip change-tracker snapshots!
        .Where(o => o.Total >= minTotal)     // parameterized SQL (@__minTotal)
        .OrderByDescending(o => o.CreatedAt)
        .Take(100)
        .Select(o => new OrderDto(           // projection avoids SELECT * & N+1!
            o.Id,
            o.Customer.Name,
            o.Total))
        .ToListAsync(ct);
}`,
        note: {
          bn: "লক্ষ করো: `.Select()` দিয়ে প্রোজেকশন করলে EF Core স্বয়ংক্রিয়ভাবে `JOIN` জেনারেট করে এবং কেবল ৩টি কলাম আনে — `.Include()`-এর চেয়েও হালকা ও দ্রুত! আর `ToListAsync(ct)`-এ `CancellationToken` পাস করলে ক্লায়েন্ট ডিসকানেক্ট হলে কুয়েরিও বাতিল হয়।",
          en: "`.Select()` projection generates a lean `JOIN` fetching only 3 columns (even leaner than `.Include()`), `.AsNoTracking()` skips snapshot memory, and `CancellationToken` frees DB resources if the caller cancels.",
        },
        runCmd: "dotnet build",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "আগে SQL Execution Plan (`EXPLAIN ANALYZE`) দেখো", en: "Read `EXPLAIN ANALYZE` Before Guessing" },
        detail: {
          bn: "অন্ধভাবে ইনডেক্স বসালে Write ধীর হয় (প্রতি INSERT-এ ইনডেক্স আপডেট করতে হয়)। সবসময় `EXPLAIN ANALYZE` দিয়ে নিশ্চিত হও `Seq Scan` হচ্ছে নাকি `Index Seek`।",
          en: "Every extra index slows down writes. Verify bottlenecks with `EXPLAIN ANALYZE` (Postgres) or Execution Plans (SQL Server) before adding composite indexes.",
        },
      },
      {
        title: { bn: "N+1 হলো নীরব ঘাতক", en: "Eliminate N+1 Queries Early" },
        detail: {
          bn: "লুপের ভেতর কখনো ডেটাবেস কল কোরো না। `.Select()` প্রোজেকশন বা `.Include()` / SQL `JOIN` দিয়ে ১ রাউন্ড-ট্রিপে কাজ সারো।",
          en: "Never trigger lazy loads or DB queries inside a loop. Collapse round trips via `JOIN`, `.Include()`, or DTO projections.",
        },
      },
      {
        title: { bn: "`AsNoTracking()` + Parameterization", en: "Read Performance & SQL Safety" },
        detail: {
          bn: "রিড-অনলি API-তে `.AsNoTracking()` ও প্যারামিটারাইজড কুয়েরি সবসময় ডিফল্ট অভ্যাস বানাও — এতে মেমোরি ও SQL Injection ঝুঁকি দুটোই কমে।",
          en: "Default to `.AsNoTracking()` for read-only queries and always bind user values as parameters — never interpolate raw strings into SQL.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "SQL নিয়ন্ত্রণ ও সেফটি", en: "SQL Control & Safety" },
        c: { bn: "Raw SQLite/libpq — পূর্ণ নিয়ন্ত্রণ, বেশি বয়লারপ্লেট", en: "Raw drivers — maximum control, verbose binding" },
        rust: { bn: "`sqlx` — কম্পাইল-টাইম যাচাইকৃত নিরাপদ SQL", en: "`sqlx` — compile-time checked parameterized SQL" },
        csharp: { bn: "EF Core LINQ + প্রয়োজনে Dapper/Raw SQL", en: "EF Core ergonomics + Dapper for hot SQL paths" },
      },
      {
        label: { bn: "Change Tracking খরচ", en: "Tracking Overhead" },
        c: { bn: "নেই (ম্যানুয়াল UPDATE)", en: "None (explicit updates)" },
        rust: { bn: "নেই (সরাসরি struct ম্যাপিং)", en: "None (direct struct mapping)" },
        csharp: { bn: "ডিফল্টে চালু; রিডে `.AsNoTracking()` জরুরি", en: "On by default; opt out via `.AsNoTracking()`" },
      },
    ],
    quiz: [
      {
        id: "q-sql-1",
        question: {
          bn: "একটি রিড-অনলি API-তে ১০০টি অর্ডার এবং প্রতিটির কাস্টমারের নাম দেখানোর জন্য নিচের কোন পদ্ধতিটি সবচেয়ে দ্রুত ও নিরাপদ?",
          en: "Which approach is fastest and safest for a read-only API listing 100 orders alongside each customer's name?",
        },
        options: [
          { bn: "১টি কুয়েরিতে অর্ডার এনে `foreach` লুপে প্রতিটির কাস্টমার আলাদাভাবে লোড করা", en: "Fetch 100 orders, then query each customer inside a `foreach` loop" },
          { bn: "`AsNoTracking()` + `.Select()` প্রোজেকশন (১টি parameterized `JOIN` কুয়েরি)", en: "`AsNoTracking()` + `.Select()` projection (1 parameterized `JOIN` query)" },
          { bn: "সব কাস্টমার স্ট্রিং কনক্যাট করে raw SQL-এ বসানো", en: "Concatenate user input directly into a raw SQL string" },
          { bn: "প্রতিটি কলামেই আলাদাভাবে ২০টি ইনডেক্স বসানো", en: "Create 20 separate indexes on every column" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`AsNoTracking()` অপ্রয়োজনীয় স্ন্যাপশট মেমোরি বাঁচায় এবং `.Select()` প্রোজেকশন মাত্র ১টি `JOIN` কুয়েরিতে শুধু প্রয়োজনীয় কলাম আনে (N+1 ও `SELECT *` দুটোই সমাধান হয়)।",
          en: "A single projected `JOIN` query with `.AsNoTracking()` eliminates N+1 round trips, skips tracking overhead, and fetches only the needed columns.",
        },
      },
      {
        id: "q-sql-2",
        question: {
          bn: "কেন একটি টেবিলের *প্রতিটি* কলামে ইনডেক্স বসিয়ে দেওয়া ভালো সমাধান নয়?",
          en: "Why shouldn't you blindly add a B-Tree index on every column of a table?",
        },
        options: [
          { bn: "প্রতিটি অতিরিক্ত ইনডেক্স `INSERT`/`UPDATE`/`DELETE` ধীর করে এবং অতিরিক্ত ডিস্ক ও RAM নেয়", en: "Every extra index slows down writes and consumes disk/RAM" },
          { bn: "ইনডেক্স থাকলে `SELECT` ধীর হয়ে যায়", en: "Indexes always make `SELECT` slower" },
          { bn: "SQL-এ ১টির বেশি ইনডেক্স নিষিদ্ধ", en: "SQL forbids more than one index per table" },
          { bn: "ইনডেক্স থাকলে SQL Injection বাড়ে", en: "Indexes increase SQL injection risk" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "ইনডেক্স রিড দ্রুত করে ঠিকই, কিন্তু প্রতিটি রাইটে ডেটাবেসকে মূল টেবিলের পাশাপাশি প্রতিটি ইনডেক্স ট্রি-ও আপডেট করতে হয়। তাই কেবল প্রকৃত কুয়েরি প্যাটার্ন দেখে ইনডেক্স বসাও।",
          en: "Indexes accelerate reads at the expense of write amplification and memory/disk overhead. Only index columns backed by real query patterns.",
        },
      },
    ],
    furtherReading: [
      {
        title: "EF Core Efficient Querying Guide",
        author: "Microsoft Learn",
        section: { bn: "Performance — No-Tracking, Projections & N+1", en: "Performance — No-Tracking, Projections & N+1" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/ef/core/performance/efficient-querying",
      },
      {
        title: "Use The Index, Luke",
        author: "Markus Winand",
        section: { bn: "Anatomy of a SQL Index & Performance", en: "Anatomy of a SQL Index & Performance" },
        isFree: true,
        url: "https://use-the-index-luke.com/",
      },
    ],
  },
  {
    slug: "problem-solving-big-o",
    stageId: 6,
    order: 1,
    title: {
      bn: "Problem Solving ও Big-O Growth (Constraints থেকে সমাধান)",
      en: "Problem Solving & Big-O Growth (Thinking in Constraints)",
    },
    shortTitle: {
      bn: "Big-O ও Constraints",
      en: "Problem Solving & Big-O",
    },
    summary: {
      bn: "কোড লেখার আগেই ইনপুট সাইজ `n` দেখে কীভাবে বুঝবে কোন সমাধান (`O(1)`, `O(log n)`, `O(n)`, `O(n log n)`, `O(n²)`) ১ মিলিসেকেন্ডে শেষ হবে আর কোনটি টাইমআউট করবে!",
      en: "How to read input constraints before coding and immediately tell whether `O(1)`, `O(log n)`, `O(n)`, `O(n log n)`, or `O(n²)` finishes in 1ms or times out.",
    },
    readMinutes: 9,
    difficulty: "Apprentice",
    prerequisites: ["bytes-and-addresses"],
    whyItMatters: {
      bn: "ছোট টেস্ট ডেটায় (`n = 10`) প্রায় সব কোডই ফাস্ট মনে হয়! কিন্তু প্রোডাকশনে বা ইন্টারভিউতে `n = 100,000` এলেই একটি লুকানো `O(n²)` লুপ অ্যাপকে কয়েক সেকেন্ড থেকে কয়েক মিনিটে নামিয়ে দেয়। Big-O হলো ইঞ্জিনিয়ারের রিস্ক-ডিটেক্টর!",
      en: "Every brute-force loop looks fast on `n = 10`. When real traffic sends `n = 100,000`, a hidden `O(n²)` bottleneck causes 10 billion steps and instant timeouts. Big-O predicts failure before you write line one.",
    },
    mentalModel: {
      heading: {
        bn: "সময় নয় — কাজ বাড়ার *গতির* নামই Big-O",
        en: "Big-O Measures Growth Rate, Not Wall-Clock Seconds",
      },
      paragraphs: [
        {
          bn: "**Big-O** বলে না কোড কত মিলিসেকেন্ড নেবে — এটি বলে ইনপুট `n` **১০ গুণ** বাড়লে অপারেশনের সংখ্যা কীভাবে বাড়ে। **`O(1)`**: একই থাকে (HashMap/Array index); **`O(log n)`**: প্রতিবার অর্ধেক হয় (Binary Search); **`O(n)`**: ১০× বাড়ে (একটি লুপ); **`O(n log n)`**: সর্টিংয়ের সোনালি মানদণ্ড; **`O(n²)`**: ১০০× বাড়ে (nested loop — সতর্কতা!)।",
          en: "**Big-O** asks: if input size `n` grows 10×, how violently do operations grow? **`O(1)`** stays flat; **`O(log n)`** barely nudges (halving); **`O(n)`** grows 10× (single pass); **`O(n log n)`** powers efficient sorting; **`O(n²)`** explodes 100× (nested loops).",
        },
        {
          bn: "একটি বাস্তব রুল অব থাম্ব (সাধারণ CPU ~`10^7–10^8` সিম্পল অপারেশন/সেকেন্ড ধরে): যদি `n ≤ 1,000` হয়, `O(n²)` চলতে পারে; যদি `n ≤ 100,000` হয়, তোমাকে `O(n log n)` বা `O(n)` লাগবে; আর যদি `n = 10^9` হয়, কেবল **`O(log n)`** বা **`O(1)`** বাঁচাবে!",
          en: "Constraint intuition (~`10^7–10^8` simple ops/sec): `n ≤ 1,000` tolerates `O(n²)`; `n ≤ 100,000` demands `O(n log n)` or `O(n)`; `n ≈ 10^9` demands **`O(log n)`** or **`O(1)`** math.",
        },
      ],
      analogy: {
        bn: "একটি নাম্বারবুক থেকে নাম খোঁজা: `O(n)` মানে প্রথম পাতা থেকে একে একে পড়া; `O(log n)` মানে বইয়ের মাঝখানে খুলে অর্ধেক বাদ দিয়ে দেওয়া; `O(1)` মানে সরাসরি পাতার ঠিকানা মনে থাকা; আর `O(n²)` মানে প্রতিটা নামের সাথে পুরো বই আবার মিলিয়ে দেখা!",
        en: "Searching a phonebook: `O(n)` reads every line; `O(log n)` splits the book in half repeatedly; `O(1)` jumps straight to the bookmark; `O(n²)` compares every person against every other person.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: দুটি ভিন্ন প্রোডাক্ট খুঁজে বের করার জন্য **nested loop (`O(n²)`)** আর **HashSet (`O(n)`)** ব্যবহার করলে `n = 1,000` এ অপারেশনের পার্থক্য কত গুণ হবে?",
        en: "Think first: at `n = 1,000`, roughly how many operations does an `O(n²)` nested-loop pair search perform compared to an `O(n)` HashSet pass?",
      },
      answer: {
        bn: "`O(n²)` করবে **~1,000,000 (১০ লাখ)** ধাপ, আর `O(n)` HashSet করবে মাত্র **~1,000** ধাপ — **১,০০০ গুণ দ্রুত!** আর `n = 100,000` হলে পার্থক্য হবে ১ লক্ষ গুণ (কয়েক সেকেন্ড বনাম <1ms)!",
        en: "`O(n²)` runs **~1,000,000** operations vs **~1,000** for `O(n)` — a **1,000× gap**! At `n = 100,000`, `O(n²)` hits 10 billion steps while `O(n)` still finishes in milliseconds.",
      },
    },
    visualizerId: "big-o",
    visualizerIntro: {
      bn: "নিচের স্লাইডার দিয়ে `n` কে `10` থেকে `1000` পর্যন্ত টেনে নিয়ে দেখো `O(1)`, `O(log n)`, `O(n)`, `O(n log n)`, আর `O(n²)` কীভাবে একে অপরকে ছেড়ে আকাশছোঁয়া হয়ে যায়!",
      en: "Drag the input-size slider `n` from `10` to `1000` and watch operation counts diverge across `O(1)`, `O(log n)`, `O(n)`, `O(n log n)`, and `O(n²)`.",
    },
    codeExample: {
      title: {
        bn: "Two-Sum: `O(n²)` ব্রুট-ফোর্সকে `O(n)` HashMap দিয়ে অপ্টিমাইজ করা",
        en: "Turning `O(n²)` into `O(n)` using a Hash Lookup (Two-Sum)",
      },
      description: {
        bn: "Space (`O(n)` হ্যাশ সেট) খরচ করে Time-কে `O(n²)` থেকে `O(n)`-এ নামিয়ে আনার সবচেয়ে ক্লাসিক টেকনিক!",
        en: "The classic space-for-time trade-off: spend `O(n)` memory for a hash table to collapse lookup time to `O(1)` per element.",
      },
      c: {
        code: `#include <stdio.h>
#include <stdbool.h>

// Brute force O(n^2) time, O(1) space — fine for tiny n, slow for large n!
bool has_pair_sum_slow(const int *a, int n, int target) {
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (a[i] + a[j] == target) return true;
        }
    }
    return false;
}

// Fast O(n) pattern for bounded values [0..10000] using a direct lookup table:
bool has_pair_sum_fast(const int *a, int n, int target) {
    bool seen[10001] = { false };
    for (int i = 0; i < n; i++) {
        int need = target - a[i];
        if (need >= 0 && need <= 10000 && seen[need]) return true;
        if (a[i] >= 0 && a[i] <= 10000) seen[a[i]] = true;
    }
    return false;
}`,
        note: {
          bn: "C-তে সীমিত রেঞ্জের জন্য ডিরেক্ট অ্যারে লুকআপ সত্যিকারের `O(1)` ক্যাশ-ফ্রেন্ডলি সমাধান; তবে বড় রেঞ্জের জন্য Hash Table ব্যবহার করতে হয়।",
          en: "When keys fall in a known small range, a direct-indexed table in C gives unbeatable cache-friendly `O(1)` lookups without heap allocations.",
        },
        runCmd: "gcc -c big_o.c",
      },
      rust: {
        code: `use std::collections::HashSet;

fn has_pair_sum(nums: &[i32], target: i32) -> bool {
    let mut seen = HashSet::with_capacity(nums.len());
    for &x in nums {
        let need = target - x;
        if seen.contains(&need) {
            return true; // O(1) average lookup!
        }
        seen.insert(x);
    }
    false
}

fn main() {
    println!("{}", has_pair_sum(&[2, 7, 11, 15], 9));
}`,
        note: {
          bn: "`HashSet::with_capacity(nums.len())` আগে থেকেই জায়গা রিজার্ভ করে — ফলে মাঝপথে রিসাইজ/রিহ্যাশিং করার লুকানো খরচ বাঁচে!",
          en: "Pre-sizing with `with_capacity` avoids repeated heap reallocations and rehashing as the `HashSet` grows.",
        },
        runCmd: "rustc big_o.rs -o big_o.exe && ./big_o.exe",
      },
      csharp: {
        code: `using System;
using System.Collections.Generic;

static bool HasPairSum(ReadOnlySpan<int> nums, int target)
{
    var seen = new HashSet<int>(nums.Length); // pre-sized O(n) space
    foreach (int x in nums)
    {
        if (seen.Contains(target - x)) // O(1) average
            return true;
        seen.Add(x);
    }
    return false;
}

Console.WriteLine(HasPairSum([2, 7, 11, 15], 9));`,
        note: {
          bn: "`ReadOnlySpan<int>` নেওয়ায় array, stackalloc বা slice — সবই অতিরিক্ত মেমোরি কপি ছাড়া সরাসরি এই ফাংশনে পাঠানো যায়!",
          en: "Taking `ReadOnlySpan<int>` accepts arrays, slices, or `stackalloc` buffers with zero extra allocations.",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "আগে Bottleneck খুঁজো, তারপর অপ্টিমাইজ করো", en: "Identify the Inner-Loop Bottleneck" },
        detail: {
          bn: "সবচেয়ে ভেতরের লুপে কোন `Contains` / DB call / string concat হচ্ছে সেটি দেখো। একটি `List.Contains` লুপের ভেতরে থাকলে `O(n²)` তৈরি করে — `HashSet` দিলেই `O(n)`!",
          en: "Hidden `O(n²)` bugs often disguise themselves as `list.Contains(x)` inside a `foreach` loop. Swapping `List` for `HashSet` instantly turns it `O(n)`.",
        },
      },
      {
        title: { bn: "Time বনাম Space ট্রেড-অফ", en: "Space-Time Trade-Off" },
        detail: {
          bn: "কখনো বেশি RAM (`HashSet`, memoization, cache) খরচ করে CPU সময় বাঁচানো যায়; আবার মেমোরি খুব সীমিত হলে Sort (`O(n log n)`) + Two-Pointers (`O(1)` extra space) ব্যবহার করা হয়।",
          en: "Hash maps buy speed with RAM. When memory is tight, sorting (`O(n log n)`) + two pointers gives near-linear scans with minimal extra space.",
        },
      },
      {
        title: { bn: "Constant Factors ও Cache Locality-ও সত্যি", en: "Big-O Isn't Everything" },
        detail: {
          bn: "ছোট `n`-এ (`n < 32`) একটি contiguous array স্ক্যান প্রায়ই pointer-heavy HashMap-এর চেয়ে দ্রুত চলে — CPU cache locality-এর কারণে!",
          en: "For tiny `n` (say `n < 32`), a contiguous linear array scan often beats a hash table thanks to CPU cache locality and zero hashing overhead.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "Hash Lookup Container", en: "Hash Lookup Container" },
        c: { bn: "কাস্টম হ্যাশ টেবিল বা ডিরেক্ট অ্যারে", en: "Custom table or direct array" },
        rust: { bn: "`HashSet` (SipHash DoS-safe default)", en: "`HashSet` (DoS-resistant SipHash)" },
        csharp: { bn: "`HashSet<T>` (`Dictionary` ও `Span`)", en: "`HashSet<T>` with pre-sizing" },
      },
      {
        label: { bn: "Zero-Allocation স্ক্যান", en: "Zero-Alloc Views" },
        c: { bn: "পয়েন্টার + length (`const int*, size_t`)", en: "Raw pointer + length" },
        rust: { bn: "স্লাইস (`&[i32]`)", en: "Safe slice (`&[i32]`)" },
        csharp: { bn: "`ReadOnlySpan<int>`", en: "`ReadOnlySpan<int>`" },
      },
    ],
    quiz: [
      {
        id: "q-bigo-1",
        question: {
          bn: "একটি `foreach` লুপের ভেতরে যদি `allowedUsers.Contains(id)` কল করো, যেখানে `allowedUsers` একটি `List<string>` (`n = 50,000`), তবে মোট Complexity কী?",
          en: "If a loop of `n = 50,000` items calls `allowedUsers.Contains(id)` where `allowedUsers` is an unsorted `List<string>`, what is the time complexity?",
        },
        options: [
          { bn: "`O(1)`", en: "`O(1)`" },
          { bn: "`O(log n)`", en: "`O(log n)`" },
          { bn: "`O(n)`", en: "`O(n)`" },
          { bn: "`O(n²)` — `HashSet<string>` ব্যবহার করলে `O(n)` হবে!", en: "`O(n²)` — switch to `HashSet<string>` for `O(n)`!" },
        ],
        correctIndex: 3,
        explanation: {
          bn: "`List.Contains` প্রতিবার শুরু থেকে শেষ পর্যন্ত খোঁজে (`O(n)`)। তাই বাইরের `n` লুপের ভেতর এটি `n × n = O(n²)` (২.৫ বিলিয়ন তুলনা)! `HashSet` দিলে তা `O(n)` হয়ে যায়।",
          en: "`List.Contains` is a linear scan (`O(n)`). Calling it inside an `O(n)` loop produces `O(n²)` — 2.5 billion checks instead of 50,000 with a `HashSet`.",
        },
      },
      {
        id: "q-bigo-2",
        question: {
          bn: "সর্টেড একটি ১০ লাখ এলিমেন্টের অ্যারে থেকে Binary Search (`O(log₂ n)`) দিয়ে একটি মান খুঁজতে সর্বোচ্চ আনুমানিক কতটি ধাপ লাগবে?",
          en: "At most how many comparisons does Binary Search (`O(log₂ n)`) need on a sorted array of 1,000,000 items?",
        },
        options: [
          { bn: "প্রায় **২০টি** ধাপ", en: "About **20** steps" },
          { bn: "প্রায় **১,০০০টি** ধাপ", en: "About **1,000** steps" },
          { bn: "প্রায় **৫০০,০০০টি** ধাপ", en: "About **500,000** steps" },
          { bn: "প্রায় **১,০০০,০০০টি** ধাপ", en: "About **1,000,000** steps" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "`2²⁰ = 1,048,576` — তাই প্রতি ধাপে অর্ধেক বাদ দিলে ১০ লাখ এলিমেন্ট থেকে মাত্র ২০টি তুলনাতেই উত্তর পাওয়া যায়!",
          en: "Because `2²⁰ = 1,048,576`, halving the search space each iteration finishes in at most 20 comparisons!",
        },
      },
    ],
    furtherReading: [
      {
        title: "Algorithmica — Complexity & Performance Intuition",
        author: "Sergey Slotin",
        section: { bn: "Asymptotic Analysis & Cache Locality", en: "Asymptotic Analysis & Cache Locality" },
        isFree: true,
        url: "https://en.algorithmica.org/hpc/",
      },
      {
        title: "Grokking Algorithms",
        author: "Aditya Bhargava",
        section: { bn: "Ch 1 — Introduction to Algorithms & Big-O", en: "Ch 1 — Introduction to Algorithms & Big-O" },
      },
    ],
  },
  {
    slug: "graphs-bfs-dfs",
    stageId: 6,
    order: 2,
    title: {
      bn: "Graphs: BFS (Queue) বনাম DFS (Stack)",
      en: "Graphs: BFS (Queue) vs DFS (Stack)",
    },
    shortTitle: {
      bn: "Graphs: BFS & DFS",
      en: "Graphs: BFS & DFS",
    },
    summary: {
      bn: "সোশ্যাল নেটওয়ার্ক, মাইক্রোসার্ভিস ডিপেন্ডেন্সি, ম্যাপ রাউটিং, বা বিল্ড অর্ডার — সবই আসলে গ্রাফ! কখন **BFS** (shortest unweighted path) আর কখন **DFS** (cycles, topological order) বেছে নেবে তা হাতে-কলমে শেখো।",
      en: "Social graphs, microservice dependencies, routing, and build ordering are all graphs. Learn when to pick **BFS** (shortest unweighted path) vs **DFS** (cycles, connected components, topological thinking).",
    },
    readMinutes: 9,
    difficulty: "Practitioner",
    prerequisites: ["problem-solving-big-o", "stack-vs-heap"],
    whyItMatters: {
      bn: "একটি বাস্তব সফটওয়্যার সিস্টেমে প্যাকেজ ডিপেন্ডেন্সি চেক করা, সার্কুলার রেফারেন্স ধরা, নেটওয়ার্ক হপ কাউন্ট করা, কিংবা ফ্রড-রিং শনাক্ত করা — সবই BFS/DFS দিয়ে সমাধান হয়। ডেটা স্ট্রাকচারে এই দুটো সবচেয়ে বেশি কাজে লাগে!",
      en: "Package dependency resolution, circular-reference detection, network hop discovery, and crawl engines all rely on BFS and DFS. Both run in optimal `O(V + E)` time.",
    },
    mentalModel: {
      heading: {
        bn: "পুকুরের ঢেউ (BFS) বনাম গোলকধাঁধায় একদম গভীরে যাওয়া (DFS)",
        en: "Ripples on a Pond (BFS) vs Exploring a Maze Deep First (DFS)",
      },
      paragraphs: [
        {
          bn: "**BFS (Breadth-First Search)** ব্যবহার করে একটি **FIFO Queue**। এটি শুরুর নোড থেকে ১ হপ দূরত্বের সব প্রতিবেশী আগে ঘুরে দেখে, তারপর ২ হপ, তারপর ৩ হপ! তাই ওজনহীন (unweighted) গ্রাফে প্রথমবার কোনো গন্তব্যে পৌঁছালে সেটিই গ্যারান্টিযুক্ত **সবচেয়ে ছোট পথ (Shortest Path)**।",
          en: "**BFS (Breadth-First Search)** uses a **FIFO Queue** to explore layer by layer — all 1-hop neighbors before any 2-hop neighbor. In an unweighted graph, the first time BFS visits a target is guaranteed to be a **shortest path**.",
        },
        {
          bn: "**DFS (Depth-First Search)** ব্যবহার করে একটি **LIFO Stack** (অথবা recursion / call stack)। এটি একটি রাস্তায় শেষ পর্যন্ত ঢুকে পড়ে, ডেড-এন্ডে গেলে ব্যাকট্র্যাক করে! তাই **Cycle detection**, **Maze backtracking**, **Connected components**, এবং **Topological Sort** (build/DI order)-এর জন্য DFS দুর্দান্ত।",
          en: "**DFS (Depth-First Search)** uses a **LIFO Stack** (or recursion). It plunges down one branch until hitting a dead end, then backtracks — ideal for **cycle detection**, **connected components**, **backtracking**, and **topological sorting** (build/DI ordering).",
        },
        {
          bn: "একটি জরুরি নিয়ম: ট্রি-তে কোনো সাইকেল থাকে না, কিন্তু গ্রাফে থাকতে পারে! তাই **`visited` সেট** ছাড়া BFS বা DFS চালালে সাইকেলে আটকে অসীম লুপ (infinite loop) তৈরি হবে।",
          en: "Unlike trees, graphs can contain cycles! Always track a **`visited` set** (marking nodes as visited when enqueued in BFS so duplicates don't flood the queue).",
        },
      ],
      analogy: {
        bn: "আগুন লাগলে পুকুরে ঢিল ছোড়ার মতো চারদিকে সমানভাবে ছড়িয়ে পড়া হলো **BFS**; আর লাইব্রেরিতে একটি বইয়ের সূত্র ধরে আরেকটি বইয়ের রেফারেন্সে শেষ পর্যন্ত চলে যাওয়া হলো **DFS**!",
        en: "BFS expands outward like ripples after dropping a pebble in water; DFS follows rabbit-hole references as deep as possible before coming back up for air.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: একজন ইঞ্জিনিয়ার `A → B → C → A` সাইকেলযুক্ত ডিপেন্ডেন্সি গ্রাফ থেকে DI কন্টেইনারে **সবচেয়ে কম হপের পথ** এবং **সার্কুলার ডিপেন্ডেন্সি (cycle)** খুঁজতে চান। কোন কাজের জন্য কোনটি সেরা?",
        en: "Think first: given a dependency graph that may contain `A → B → C → A`, which traversal fits finding (1) minimum hops in an unweighted network and (2) detecting circular dependencies?",
      },
      answer: {
        bn: "(1) সর্বনিম্ন হপের পথ → **BFS** (Queue লেয়ার ধরে খোঁজে বলে প্রথম পথই shortest)। (2) সার্কুলার ডিপেন্ডেন্সি / topological order → **DFS** (recursion stack-এ 'currently visiting' নোডে ফিরে এলেই সাইকেল ধরা পড়ে!)।",
        en: "(1) Minimum hops → **BFS** (layer-by-layer guarantees shortest unweighted path). (2) Circular dependency / topological order → **DFS** (re-entering an active recursion-stack node immediately proves a cycle).",
      },
    },
    visualizerId: "graph-traversal",
    visualizerIntro: {
      bn: "**BFS (Queue)** অথবা **DFS (Stack)** বেছে নিয়ে **Step** বাটনে ক্লিক করো! প্রতিটি ধাপে দেখো কীভাবে frontier (`Queue` vs `Stack`) বদলায়, কোন নোড `visited` হয়, আর Traversal Order কীভাবে আলাদা হয়!",
      en: "Toggle between BFS (Queue) and DFS (Stack), then press Step/Reset to watch the active frontier, visited nodes, and resulting traversal order unfold live.",
    },
    codeExample: {
      title: {
        bn: "Adjacency List-এ BFS ট্রাভার্সাল (`O(V + E)`)",
        en: "BFS traversal on an adjacency list (`O(V + E)`)",
      },
      description: {
        bn: "ডুপ্লিকেট ভিজিট এড়াতে কিউতে **ঢোকানোর সময়ই** `visited = true` মার্ক করার সঠিক প্যাটার্ন!",
        en: "Mark nodes visited **when pushing into the queue** (not only when popping) so each vertex enters the queue at most once.",
      },
      c: {
        code: `#include <stdio.h>
#include <stdbool.h>

void bfs(int start, int n, int adj[6][6], int deg[6]) {
    bool visited[6] = { false };
    int queue[6], head = 0, tail = 0;

    visited[start] = true;
    queue[tail++] = start;

    while (head < tail) {
        int u = queue[head++]; // FIFO dequeue
        printf("%d ", u);
        for (int i = 0; i < deg[u]; i++) {
            int v = adj[u][i];
            if (!visited[v]) {
                visited[v] = true; // mark on enqueue!
                queue[tail++] = v;
            }
        }
    }
    printf("\\n");
}`,
        note: {
          bn: "একটি সাধারণ অ্যারে ও দুটি ইনডেক্স (`head`, `tail`) দিয়েই C-তে শূন্য-অ্যালোকেশন অতি দ্রুত FIFO Queue তৈরি করা যায়!",
          en: "Two integer cursors (`head`, `tail`) over a fixed array implement a blazing-fast, zero-allocation FIFO queue in C.",
        },
        runCmd: "gcc -c bfs.c",
      },
      rust: {
        code: `use std::collections::{HashSet, VecDeque};

fn bfs(start: usize, adj: &[Vec<usize>]) -> Vec<usize> {
    let mut visited = HashSet::new();
    let mut queue = VecDeque::new();
    let mut order = Vec::new();

    visited.insert(start);
    queue.push_back(start);

    while let Some(u) = queue.pop_front() {
        order.push(u);
        for &v in &adj[u] {
            if visited.insert(v) { // returns true only on first visit!
                queue.push_back(v);
            }
        }
    }
    order
}`,
        note: {
          bn: "Rust-এর `visited.insert(v)` একসাথে দুটো কাজ করে — নতুন হলে ঢোকায় ও `true` দেয়, আগে থেকে থাকলে `false` দেয়! কোড একদম পরিষ্কার ও বাগ-মুক্ত।",
          en: "`VecDeque::pop_front()` is true `O(1)` and `visited.insert(v)` atomically checks-and-marks in a single line.",
        },
        runCmd: "rustc --crate-type lib bfs.rs",
      },
      csharp: {
        code: `using System.Collections.Generic;

static List<int> Bfs(int start, IReadOnlyList<int[]> adj)
{
    var visited = new HashSet<int> { start };
    var queue = new Queue<int>();
    var order = new List<int>();
    queue.Enqueue(start);

    while (queue.Count > 0)
    {
        int u = queue.Dequeue(); // FIFO
        order.Add(u);
        foreach (int v in adj[u])
        {
            if (visited.Add(v))  // mark when enqueuing!
                queue.Enqueue(v);
        }
    }
    return order;
}`,
        note: {
          bn: "DFS লিখতে চাইলে কেবল `Queue<int>` বদলে `Stack<int>` (`Push`/`Pop`) দিলেই ইটারেটিভ DFS তৈরি হয়ে যায় — যা বিশাল গ্রাফে `StackOverflowException`-ও এড়ায়!",
          en: "Swap `Queue<int>` for `Stack<int>` to get an iterative DFS that avoids `StackOverflowException` on very deep graphs!",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "Complexity সর্বদা `O(V + E)`", en: "Optimal `O(V + E)` Time" },
        detail: {
          bn: "Adjacency List ব্যবহার করলে প্রতিটি নোড (`V`) ও প্রতিটি এজ (`E`) সর্বোচ্চ একবার করে প্রক্রিয়াজাত হয়।",
          en: "With an adjacency list, both BFS and DFS inspect every vertex and edge at most once.",
        },
      },
      {
        title: { bn: "Enqueue করার সময়ই `visited` মার্ক করো", en: "Mark Visited on Enqueue" },
        detail: {
          bn: "শুধু dequeue করার সময় মার্ক করলে একই প্রতিবেশী একাধিকবার কিউতে ঢুকে মেমোরি ফুল করে ফেলবে।",
          en: "Waiting until dequeue lets multiple neighbors enqueue the same vertex repeatedly, wasting memory and time.",
        },
      },
      {
        title: { bn: "গভীর গ্রাফে Iterative DFS নিরাপদ", en: "Prefer Iterative DFS on Deep Graphs" },
        detail: {
          bn: "লক্ষ নোডের চেইনে recursive DFS কল-স্ট্যাক ওভারফ্লো ঘটাতে পারে; হিপে থাকা `Stack` ব্যবহার করলে নিরাপদ।",
          en: "Deep graphs can blow the thread call stack under recursion; an explicit heap-allocated stack removes that risk.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "Queue / Stack টাইপ", en: "Frontier Structure" },
        c: { bn: "রিং বাফার / স্ট্যাটিক অ্যারে", en: "Ring buffer / static array" },
        rust: { bn: "`VecDeque` (BFS) / `Vec` (DFS)", en: "`VecDeque` (BFS) / `Vec` (DFS)" },
        csharp: { bn: "`Queue<T>` (BFS) / `Stack<T>` (DFS)", en: "`Queue<T>` (BFS) / `Stack<T>` (DFS)" },
      },
      {
        label: { bn: "BFS vs DFS মেমোরি", en: "Peak Memory" },
        c: { bn: "চওড়া গ্রাফে BFS বেশি মেমোরি নেয়", en: "BFS stores entire widest level" },
        rust: { bn: "গভীর গ্রাফে DFS হালকা", en: "DFS stores only current path depth" },
        csharp: { bn: "শর্টেস্ট পথ লাগলে BFS, সাইকেল/টপোতে DFS", en: "BFS for shortest hop; DFS for cycles/topo" },
      },
    ],
    quiz: [
      {
        id: "q-graph-1",
        question: {
          bn: "একটি ওজনহীন (unweighted) নেটওয়ার্কে সার্ভার `A` থেকে `Z` পর্যন্ত **সবচেয়ে কম হপের (shortest)** পথ নিশ্চিতভাবে বের করতে কোন অ্যালগরিদম ব্যবহার করবে?",
          en: "Which traversal guarantees the shortest path (fewest hops) from server `A` to `Z` in an unweighted network?",
        },
        options: [
          { bn: "DFS (Stack)", en: "DFS (Stack)" },
          { bn: "BFS (Queue)", en: "BFS (Queue)" },
          { bn: "Bubble Sort", en: "Bubble Sort" },
          { bn: "Random Walk", en: "Random Walk" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "BFS দূরত্বের লেভেল অনুযায়ী (১ হপ → ২ হপ → ৩ হপ) এগোয়, তাই `Z`-এ প্রথম পৌঁছানো পথটিই সর্বদা ন্যূনতম হপের পথ!",
          en: "BFS explores strictly in order of hop count, so the first path reaching `Z` is guaranteed minimal.",
        },
      },
      {
        id: "q-graph-2",
        question: {
          bn: "BFS বা DFS-এ যদি `visited` সেট রাখা না হয়, তবে সাইকেলযুক্ত গ্রাফে কী হবে?",
          en: "What happens if you run BFS or DFS on a graph containing a cycle without tracking `visited` nodes?",
        },
        options: [
          { bn: "গ্রাফ স্বয়ংক্রিয়ভাবে সর্ট হয়ে যাবে", en: "The graph sorts itself automatically" },
          { bn: "অসীম লুপ (বা মেমোরি/স্ট্যাক শেষ হয়ে ক্র্যাশ)", en: "Infinite loop (eventually exhausting RAM or stack)" },
          { bn: "সবসময় `O(1)` সময়ে শেষ হবে", en: "It finishes in `O(1)` time" },
          { bn: "কোনো সমস্যা হবে না", en: "Nothing goes wrong" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "সাইকেলযুক্ত গ্রাফে নোডগুলো একে অপরের দিকে বারবার পাঠাতে থাকে; `visited` না থাকলে অ্যালগরিদম কখনো থামবে না।",
          en: "Cycles bounce traversal endlessly between the same nodes until memory or the call stack runs out.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Algorithms — Graph Traversal (CP-Algorithms)",
        author: "CP-Algorithms Community",
        section: { bn: "BFS & DFS Fundamentals", en: "BFS & DFS Fundamentals" },
        isFree: true,
        url: "https://cp-algorithms.com/graph/breadth-first-search.html",
      },
      {
        title: "Introduction to Algorithms (CLRS)",
        author: "Cormen, Leiserson, Rivest & Stein",
        section: { bn: "Ch 22 — Elementary Graph Algorithms", en: "Ch 22 — Elementary Graph Algorithms" },
      },
    ],
  },
  {
    slug: "system-architecture-solid-ddd",
    stageId: 6,
    order: 3,
    title: {
      bn: "সফটওয়্যার ও সিস্টেম আর্কিটেকচার (SOLID, Clean ও DDD)",
      en: "Software & System Architecture (SOLID, Clean & DDD)",
    },
    shortTitle: {
      bn: "Architecture, SOLID & DDD",
      en: "Architecture & DDD",
    },
    summary: {
      bn: "একটি অ্যাপ বড় হলে কীভাবে **Big Ball of Mud** হওয়া থেকে বাঁচাবে — **SOLID**, **Clean Architecture (Dependency Rule)**, **DDD Bounded Context**, এবং **.NET Specialist বনাম System Architect**-এর বাস্তব পার্থক্য!",
      en: "Prevent large systems from rotting into a **Big Ball of Mud** using **SOLID**, **Clean Architecture's inward dependency rule**, **DDD Bounded Contexts**, and understand how a **Top-Level .NET Specialist** differs from a **System Architect**.",
    },
    readMinutes: 11,
    difficulty: "Expert",
    prerequisites: ["dotnet-aspnetcore-di", "efcore-sql-query-tuning"],
    whyItMatters: {
      bn: "একজন মিড-লেভেল ডেভেলপার আজকের ফিচারটি কাজ করায়; একজন আর্কিটেক্ট নিশ্চিত করে যে ২ বছর পর ৫০ জন ডেভেলপার মিলেও যেন সেই কোড না ভেঙে নিরাপদে বদলাতে পারে! কোড লেখা সহজ — কোড **পরিবর্তনযোগ্য (evolvable)** রাখাই আসল চ্যালেঞ্জ।",
      en: "Getting a feature to work today is easy; keeping a system safe to change two years later across five teams is architecture. Good boundaries turn terrifying rewrites into calm, local edits.",
    },
    mentalModel: {
      heading: {
        bn: "ব্যবসার নিয়ম কেন্দ্রে, ডেটাবেস ও ফ্রেমওয়ার্ক বাইরে!",
        en: "Business Rules at the Core, Frameworks at the Edges",
      },
      paragraphs: [
        {
          bn: "**SOLID**-এর আসল সারকথা ৫টি মুখস্থ সংজ্ঞা নয়, বরং **পরিবর্তনের সীমানা তৈরি করা**: এক ক্লাসের এক কারণ (`SRP`), নতুন ফিচারে পুরনো কোড না ভাঙা (`OCP`), ইন্টারফেস ছোট রাখা (`ISP`), আর মূল বিজনেস লজিককে কনক্রিট SQL/HTTP-এর বদলে abstraction-এর ওপর নির্ভরশীল রাখা (`DIP`)।",
          en: "Forget memorizing textbook acronyms — **SOLID** is about isolating change: focused responsibility (`SRP`), extending safely without risky edits (`OCP`), honoring contracts (`LSP`), lean interfaces (`ISP`), and depending on abstractions rather than raw DB/HTTP details (`DIP`).",
        },
        {
          bn: "**Clean / Layered Architecture**-এর সোনালি নিয়ম (**Dependency Rule**): সব ডিপেন্ডেন্সি অ্যারো কেবল **ভেতরের দিকে** (Infrastructure/API → Application → **Domain Core**) নির্দেশ করবে! ফলে SQL বদলালেও বা Web API থেকে gRPC-তে গেলেও তোমার মূল **Domain Logic** অক্ষত থাকে এবং মিলিসেকেন্ডে ইউনিট টেস্ট করা যায়।",
          en: "**Clean Architecture's Dependency Rule**: source-code dependencies point strictly **inward** (`API / Infrastructure → Application → Domain`). Your business invariants never import EF Core, Stripe SDK, or HTTP classes — keeping them crystal-clear and fast to unit test.",
        },
        {
          bn: "**DDD (Domain-Driven Design)** শেখায় যে বড় প্রতিষ্ঠানে 'User' বা 'Order' সব ডিপার্টমেন্টে এক অর্থ বহন করে না। তাই একেকটি স্বাধীন সীমানাকে **Bounded Context** (যেমন *Billing Context* বনাম *Shipping Context*) বলে, আর ইঞ্জিনিয়ার ও বিজনেস টিমের শেয়ার্ড ভাষাকে বলে **Ubiquitous Language**। আর পার্থক্যটা মনে রেখো: একজন **Top-Level .NET Engineer** একটি সার্ভিসকে রকেট-ফাস্ট, মেমোরি-সেফ ও নিখুঁত করেন; আর একজন **System Architect** ঠিক করেন কোন সার্ভিসগুলো থাকবে, তাদের বাউন্ডারি কোথায় হবে, ও ব্যর্থ হলে পুরো সিস্টেম কীভাবে টিকে থাকবে!",
          en: "**DDD** warns that words like `Customer` or `Order` mean different things to Billing vs Shipping. Splitting models into **Bounded Contexts** with a shared **Ubiquitous Language** stops tangled mega-models. Note the distinction: a **Top-Level .NET Specialist** makes a service rock-solid, fast, and clean inside; a **System Architect** owns cross-service boundaries, data ownership, failure modes, and org-wide trade-offs.",
        },
      ],
      analogy: {
        bn: "একটি বিল্ডিংয়ের আসল গঠন (কলাম ও বিম) হলো তোমার **Domain**; আর রঙ, প্লাগ, ও আসবাব হলো **Database / Web UI**! দেয়ালের রঙ বদলাতে গেলে কখনোই মূল কলাম ভেঙে ফেলতে হয় না — আর জাহাজের আলাদা আলাদা **watertight compartments** হলো DDD Bounded Context!",
        en: "Your **Domain** is the steel frame of a building; Web UI and SQL are wallpaper and plumbing you can replace without tearing down columns. **Bounded Contexts** are watertight ship compartments that keep one leak from sinking everything.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: তোমার `Order.CalculateDiscount()` মেথডের ভেতরে যদি সরাসরি `new SqlConnection(...)` এবং `SendEmail(...)` কল করা থাকে, তবে এর সবচেয়ে বড় আর্কিটেকচারাল ক্ষতি কী?",
        en: "Think first: if `Order.CalculateDiscount()` directly creates a `new SqlConnection(...)` and calls `SendEmail(...)`, what is the biggest architectural cost?",
      },
      answer: {
        bn: "তোমার মূল **বিজনেস নিয়ম** সরাসরি SQL ও Email ইনফ্রাস্ট্রাকচারের সাথে আঠার মতো জুড়ে গেছে! ফলে আসল ডেটাবেস ছাড়া ইউনিট টেস্ট করা যাবে না, আর যেকোনো ইনফ্রা বদলালে ডিসকাউন্ট লজিকও ভেঙে যেতে পারে। সমাধান: Dependency Inversion (`IDiscountPolicy` / Repository interface)!",
        en: "Your core **business rule** is tightly coupled to external I/O. You can't unit-test discounts without a live DB/SMTP server, and infrastructure swaps risk breaking pricing logic. Inverting the dependency separates pure rules from side effects.",
      },
    },
    visualizerId: "architecture-layers",
    visualizerIntro: {
      bn: "**Big Ball of Mud (Coupled)** বনাম **Clean / DDD Layered Architecture** টগল করে দেখো কীভাবে ডিপেন্ডেন্সি অ্যারোগুলো ভেতরের Domain কোরকে সুরক্ষিত রাখে এবং Bounded Context সীমানা একেকটি মডিউলকে স্বাধীন করে!",
      en: "Toggle between a tightly coupled Big Ball of Mud and Clean/DDD Layered Architecture to see inward dependency arrows and isolated Bounded Context boundaries.",
    },
    codeExample: {
      title: {
        bn: "Dependency Inversion: Domain-কে Storage থেকে আলাদা রাখা",
        en: "Dependency Inversion: isolating Domain rules from storage",
      },
      description: {
        bn: "মূল বিজনেস লজিক কখনো জানে না ডেটা Postgres, SQLite নাকি ইন-মেমোরি মকে সংরক্ষিত হচ্ছে!",
        en: "Pure business rules depend only on an interface/trait/function contract — never on a concrete database driver.",
      },
      c: {
        code: `#include <stdbool.h>

// Port (abstraction) via function pointer struct
typedef struct {
    void *ctx;
    bool (*save_total)(void *ctx, int order_id, int cents);
} OrderRepo;

// Pure domain use-case: knows NOTHING about SQL or HTTP!
bool apply_discount(OrderRepo repo, int order_id, int cents, int pct) {
    if (cents < 0 || pct < 0 || pct > 50) return false; // domain invariant
    int final_cents = cents - (cents * pct) / 100;
    return repo.save_total(repo.ctx, order_id, final_cents);
}`,
        note: {
          bn: "OOP না থাকলেও C-তে `struct` + function pointer দিয়েই হুবহু Hexagonal/Clean Architecture-এর Port-Adapter প্যাটার্ন লেখা যায়!",
          en: "You don't need classes to practice Clean Architecture — a struct of function pointers implements a clean Port/Adapter seam in pure C.",
        },
        runCmd: "gcc -c arch.c",
      },
      rust: {
        code: `// Domain trait (Port) — zero DB imports here!
pub trait OrderRepository {
    fn save_total(&self, order_id: u64, cents: i64) -> Result<(), &'static str>;
}

// Pure domain rule enforcing business invariants
pub fn apply_discount(repo: &dyn OrderRepository, id: u64, cents: i64, pct: i64) -> Result<i64, &'static str> {
    if cents < 0 || !(0..=50).contains(&pct) {
        return Err("invalid discount invariant");
    }
    let final_cents = cents - (cents * pct) / 100;
    repo.save_total(id, final_cents)?;
    Ok(final_cents)
}`,
        note: {
          bn: "Rust-এর `trait` ডিপেন্ডেন্সি ইনভার্সনকে কম্পাইল-টাইম ও ক্লিন করে তোলে — টেস্টে সহজেই একটি ফেক ইন-মেমোরি struct পাস করা যায়!",
          en: "Rust traits separate domain logic from storage adapters cleanly, letting unit tests plug in an in-memory fake in 5 lines.",
        },
        runCmd: "rustc --crate-type lib arch.rs",
      },
      csharp: {
        code: `// Domain layer: NO EF Core, NO ASP.NET Core imports!
public interface IOrderRepository
{
    Task SaveTotalAsync(Guid orderId, decimal total, CancellationToken ct);
}

// Application / Domain service enforcing invariants
public sealed class DiscountService(IOrderRepository repo)
{
    public async Task<decimal> ApplyAsync(Guid orderId, decimal amount, decimal pct, CancellationToken ct)
    {
        if (amount < 0 || pct is < 0 or > 50)
            throw new InvalidOperationException("Discount must be between 0% and 50%.");

        decimal finalAmount = Math.Round(amount * (1 - pct / 100m), 2);
        await repo.SaveTotalAsync(orderId, finalAmount, ct);
        return finalAmount;
    }
}`,
        note: {
          bn: "মনে রাখো: *প্রতিটি* ছোট CRUD অ্যাপের জন্য ১০টি লেয়ার বানানো ওভার-ইঞ্জিনিয়ারিং! জটিল বিজনেস ডোমেইনে Clean/DDD জিতে যায়, আর সাধারণ সার্ভিসে Vertical Slice Architecture অনেক সময় বেশি হালকা।",
          en: "Pragmatism check: don't force 5 abstraction layers onto a tiny CRUD script. Clean/DDD shines in rich business domains; simpler endpoints can stay compact.",
        },
        runCmd: "dotnet build",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "Dependency Rule সর্বদা ভেতরের দিকে", en: "Dependencies Point Inward" },
        detail: {
          bn: "Domain কখনো Infrastructure বা Web ফ্রেমওয়ার্কের ওপর নির্ভর করবে না; Infrastructure কেবল Domain-এর ইন্টারফেস ইমপ্লিমেন্ট করবে।",
          en: "Frameworks are details. Core business rules must compile and pass unit tests with zero database or web framework running.",
        },
      },
      {
        title: { bn: "Bounded Context ও স্পষ্ট মালিকানা", en: "Respect Bounded Contexts" },
        detail: {
          bn: "একটি বিশাল `SharedDatabase` ও `God User` মডেল বানানোর বদলে প্রতিটি Context-কে নিজস্ব মডেল ও ডেটার মালিক বানাও।",
          en: "Avoid giant shared models across unrelated teams; explicit Bounded Contexts keep changes local and deployable.",
        },
      },
      {
        title: { bn: ".NET Specialist বনাম System Architect", en: "Specialist Depth vs Architect Breadth" },
        detail: {
          bn: "Top-Level .NET Engineer ফোকাস করেন GC, async, DI, EF Core ও সার্ভিস পারফরম্যান্সে; System Architect ফোকাস করেন সার্ভিস বাউন্ডারি, কনসিস্টেন্সি, সিকিউরিটি, খরচ ও দীর্ঘমেয়াদি ইভোল্যুশনে।",
          en: "A specialist masters deep runtime execution inside a stack; an architect aligns service boundaries, failure modes, cost, and team topology across the entire platform.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "Abstraction স্টাইল", en: "Port / Adapter Seam" },
        c: { bn: "`struct` + function pointer", en: "Struct of function pointers" },
        rust: { bn: "`trait` (static বা `dyn`)", en: "Traits (`impl Trait` or `dyn`)" },
        csharp: { bn: "`interface` + DI কন্টেইনার", en: "`interface` + built-in DI" },
      },
      {
        label: { bn: "Over-engineering ঝুঁকি", en: "Over-Engineering Risk" },
        c: { bn: "ছোট মডিউলে সরল ফাংশনই যথেষ্ট", en: "Keep small tools flat & direct" },
        rust: { bn: "অপ্রয়োজনীয় trait ছড়ালে জটিলতা বাড়ে", en: "Avoid premature generic traits" },
        csharp: { bn: "ছোট CRUD-এ Clean Architecture অতিরিক্ত ভারী", en: "Use Vertical Slices when domain is simple" },
      },
    ],
    quiz: [
      {
        id: "q-arch-1",
        question: {
          bn: "Clean Architecture-এর প্রধান **Dependency Rule** অনুযায়ী ডিপেন্ডেন্সি অ্যারো কোন দিকে নির্দেশ করে?",
          en: "According to Clean Architecture's **Dependency Rule**, which direction do dependencies point?",
        },
        options: [
          { bn: "Domain → Database → Controller", en: "Domain → Database → Controller" },
          { bn: "বাইরের লেয়ার (API / Infrastructure) → ভেতরের লেয়ার (Application / Domain)", en: "Outer layers (API / Infrastructure) → Inner layers (Application / Domain)" },
          { bn: "সব মডিউল একে অপরের ওপর বৃত্তাকারে নির্ভর করবে", en: "Every module references every other module cyclically" },
          { bn: "শুধু UI থেকে সরাসরি SQL টেবিলে", en: "UI queries SQL tables directly" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "ভেতরের Domain কোর কোনো বাইরের ফ্রেমওয়ার্ক বা ডেটাবেসকে চেনে না; বাইরের লেয়ারগুলো ভেতরের ইন্টারফেস ও মডেলকে ইমপ্লিমেন্ট করে।",
          en: "Outer adapters depend on inner policies — never the reverse — keeping core business invariants isolated and testable.",
        },
      },
      {
        id: "q-arch-2",
        question: {
          bn: "DDD-তে **Bounded Context** কেন ব্যবহার করা হয়?",
          en: "Why does Domain-Driven Design introduce **Bounded Contexts**?",
        },
        options: [
          { bn: "যেন প্রতিটি ডোমেইনের আলাদা অর্থ ও মডেল পরিষ্কার সীমানায় থাকে (যেমন Billing বনাম Shipping-এ ভিন্ন `Order`)", en: "To give distinct business subdomains clear model boundaries and ubiquitous language (e.g. Billing vs Shipping)" },
          { bn: "সব টেবিল একটিই গ্লোবাল মডেলে মিশিয়ে দেওয়ার জন্য", en: "To merge every table into one giant global class" },
          { bn: "HTTP এর বদলে FTP ব্যবহারের জন্য", en: "To replace HTTP with FTP" },
          { bn: "সার্ভারের RAM দ্বিগুণ করার জন্য", en: "To double physical server RAM" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "একই শব্দ ('Customer', 'Order') ভিন্ন ভিন্ন ডিপার্টমেন্টে ভিন্ন নিয়ম মেনে চলে; আলাদা Bounded Context থাকলে জটিলতা একেকটি পরিষ্কার মডিউলে আবদ্ধ থাকে।",
          en: "Explicit boundaries prevent conflicting business rules from colliding inside one fragile, bloated mega-model.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Patterns, Principles, and Practices of Domain-Driven Design",
        author: "Scott Millett & Nick Tune",
        section: { bn: "Bounded Contexts & Ubiquitous Language", en: "Bounded Contexts & Ubiquitous Language" },
      },
      {
        title: "Fundamentals of Software Architecture",
        author: "Mark Richards & Neal Ford",
        section: { bn: "Architectural Characteristics & Modularity", en: "Architectural Characteristics & Modularity" },
      },
    ],
  },
  {
    slug: "system-thinking-tradeoffs",
    stageId: 6,
    order: 4,
    title: {
      bn: "System Thinking ও Engineering Trade-offs (Feedback, Queues, CAP)",
      en: "System Thinking & Engineering Trade-offs",
    },
    shortTitle: {
      bn: "System Thinking",
      en: "System Thinking",
    },
    summary: {
      bn: "বাস্তব সফটওয়্যারে 'সবচেয়ে সেরা' বলে কিছু নেই — আছে শুধু **সচেতন ট্রেড-অফ**! **Feedback Loops**, **Queues & Backpressure**, **CAP / PACELC intuition**, এবং কেন **Maintenance Cost** সবচেয়ে বড় খরচ — সব একসাথে!",
      en: "There are no silver bullets in engineering — only conscious trade-offs. Build intuition for **feedback loops**, **queues & backpressure**, **CAP / PACELC**, **simplicity vs flexibility**, and why **maintenance cost dominates**.",
    },
    readMinutes: 10,
    difficulty: "Expert",
    prerequisites: ["api-rate-limiter", "consistent-hashing-ring", "system-architecture-solid-ddd"],
    whyItMatters: {
      bn: "ট্রাফিক ১০× বাড়লে একটি ছোট `retry()` লুপও পুরো সিস্টেমকে ডাউন করে দিতে পারে (retry storm)। সিস্টেম থিংকিং তোমাকে কেবল একটি ফাংশন নয় — পুরো ইকোসিস্টেমের আচরণ, ফিডব্যাক লুপ, আর দীর্ঘমেয়াদি খরচ দেখতে শেখায়!",
      en: "Local optimizations often cause global outages (like an aggressive `retry()` loop triggering a retry storm). System thinking helps you foresee second-order effects, cascading failures, and multi-year maintenance costs.",
    },
    mentalModel: {
      heading: {
        bn: "সফটওয়্যার হলো জীবন্ত পাইপ নেটওয়ার্ক, শুধু কোডের স্তূপ নয়",
        en: "Systems Behave Like Dynamic Networks, Not Static Lines of Code",
      },
      paragraphs: [
        {
          bn: "**Feedback Loops**: দুটি ধরন — *Reinforcing (পজিটিভ)* লুপ সংকটকে দ্রুত বাড়ায় (যেমন: DB ধীর → সব ক্লায়েন্ট সাথে সাথে retry করে → DB আরও ধীর → Retry Storm!), আর *Balancing (নেগেটিভ)* লুপ সিস্টেমকে স্থির রাখে (যেমন: Backpressure, Rate Limiter, Circuit Breaker)।",
          en: "**Feedback loops**: *reinforcing loops* amplify instability (DB slows → clients retry aggressively → traffic doubles → total outage), while *balancing loops* stabilize systems (rate limiting, circuit breakers, exponential backoff + jitter).",
        },
        {
          bn: "**Queues ও Backpressure**: প্রডিউসার যদি কনজিউমারের চেয়ে দ্রুত কাজ পাঠায়, তবে *unbounded queue* মেমোরি খেয়ে ক্র্যাশ করবে! তাই কিউয়ের সর্বোচ্চ সীমা (bounded capacity) ও **backpressure** (`429`/`503` ফেরত দেওয়া) থাকা জরুরি।",
          en: "**Queues & Backpressure**: if producers outpace consumers, an unbounded queue hides latency until RAM explodes (OOM). Bounded queues with explicit backpressure (`429`/`503` shed load) keep core services alive.",
        },
        {
          bn: "**CAP / PACELC Intuition ও Simplicity**: নেটওয়ার্ক পার্টিশন (`P`) ঘটলে তোমাকে **Consistency (`C`)** নাকি **Availability (`A`)** — একটি ছাড়তেই হবে! আর শান্ত সময়েও (`E`, Else) **Latency (`L`)** ও **Consistency (`C`)**-এর মধ্যে ট্রেড-অফ থাকে। আর মনে রেখো: **সিস্টেমের ৯০% সময় কাটে Maintenance-এ** — তাই অপ্রয়োজনীয় ফ্লেক্সিবিলিটির চেয়ে **সহজ ও স্পষ্ট ডিজাইন** প্রায় সবসময় জিতে যায়!",
          en: "**CAP / PACELC & Simplicity**: during a network partition (`P`), choose **Consistency (`C`)** or **Availability (`A`)** — never both. Even when healthy (`E`), you trade **Latency (`L`)** against **Consistency (`C`)**. And because **maintenance dominates lifecycle cost**, boring, simple systems consistently beat over-clever abstractions.",
        },
      ],
      analogy: {
        bn: "একটি রেস্তোরাঁয় রান্নাঘর ফুল হয়ে গেলে নতুন অর্ডার নেওয়া বন্ধ করাই **Backpressure**! না করে সব অর্ডার স্তূপ করে রাখলে গ্রাহক ৩ ঘণ্টা পরও খাবার পাবে না এবং পুরো কিচেন ভেঙে পড়বে!",
        en: "When a restaurant kitchen hits capacity, pausing new orders (backpressure) saves quality. Accepting unlimited tickets guarantees cold food and a kitchen meltdown.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: পেমেন্ট সার্ভিস সাময়িক ধীর হয়ে গেছে। যদি তোমার API গেটওয়ে সব ব্যর্থ রিকোয়েস্টে কোনো অপেক্ষা ছাড়াই সাথে সাথে `3x retry` পাঠায়, তবে সিস্টেমে কী ঘটবে?",
        en: "Think first: a payment service gets sluggish under load. If your API gateway blindly fires `3` immediate retries for every timed-out call, what happens next?",
      },
      answer: {
        bn: "একটি ভয়াবহ **Reinforcing Feedback Loop (Retry Storm)**! ট্রাফিক এক নিমিষে **৪ গুণ** হয়ে যাবে, পেমেন্ট সার্ভিস আর কখনোই রিকভার করতে পারবে না। সমাধান: **Circuit Breaker + Exponential Backoff with Jitter**!",
        en: "A classic **retry storm**! Load instantly multiplies **4×**, crushing the struggling dependency forever. Break the loop using **exponential backoff + jitter** and a **circuit breaker**.",
      },
    },
    visualizerId: "system-thinking",
    visualizerIntro: {
      bn: "নিচের স্লাইডার ও টগলগুলো (Consistency vs Availability, Simplicity vs Flexibility, Latency vs Throughput) বদলে দেখো সিস্টেমের লাইভ আউটকাম এবং ফিডব্যাক লুপ কীভাবে প্রতিক্রিয়া দেখায়!",
      en: "Adjust the trade-off controls (Consistency vs Availability, Simplicity vs Flexibility, Latency vs Throughput) to see live system outcomes and feedback-loop effects.",
    },
    codeExample: {
      title: {
        bn: "Bounded Queue + Exponential Backoff + Jitter (স্থিতিশীল সিস্টেম প্যাটার্ন)",
        en: "Stabilizing feedback loops: backoff with jitter & bounded pressure",
      },
      description: {
        bn: "Retry Storm ঠেকাতে অপেক্ষার সময়কে দ্বিগুণ করে সামান্য random jitter যোগ করার সোনালি নিয়ম!",
        en: "Break synchronized retry storms by backing off exponentially and spreading retries with random jitter.",
      },
      c: {
        code: `#include <stdint.h>
#include <stdlib.h>

// Returns backoff delay in milliseconds (capped) with pseudo-random jitter
uint32_t backoff_ms(uint32_t attempt, uint32_t base_ms, uint32_t max_ms) {
    uint32_t shift = (attempt > 6) ? 6 : attempt;
    uint32_t exp = base_ms << shift;             // 1x, 2x, 4x, 8x...
    if (exp > max_ms) exp = max_ms;
    uint32_t jitter = (uint32_t)(rand() % (exp / 2 + 1));
    return (exp / 2) + jitter;                   // spread clients evenly!
}`,
        note: {
          bn: "`jitter` না থাকলে হাজার হাজার ক্লায়েন্ট ঠিক একই সেকেন্ডে আবার আঘাত করবে (`thundering herd`) — তাই `exp/2 + random` অপেক্ষাকে ছড়িয়ে দেয়!",
          en: "Without jitter, thousands of clients retry in lockstep (thundering herd). Random jitter smears load smoothly across time.",
        },
        runCmd: "gcc -c backoff.c",
      },
      rust: {
        code: `// Bounded-capacity check (backpressure!) + exponential backoff helper
struct BoundedQueue { in_flight: usize, max_cap: usize }

impl BoundedQueue {
    fn try_accept(&mut self) -> Result<(), &'static str> {
        if self.in_flight >= self.max_cap {
            return Err("503 backpressure: shed load early");
        }
        self.in_flight += 1;
        Ok(())
    }
}

fn backoff_delay_ms(attempt: u32, base_ms: u64, max_ms: u64, jitter_0_to_1: f64) -> u64 {
    let cap = base_ms.saturating_mul(1u64 << attempt.min(10)).min(max_ms);
    ((cap as f64) * (0.5 + 0.5 * jitter_0_to_1)) as u64
}`,
        note: {
          bn: "`saturating_mul` বড় attempt সংখ্যায় integer overflow হতে দেয় না — সিস্টেম কোডে ছোট নিরাপত্তাগুলো বড় আউটেজ বাঁচায়!",
          en: "`saturating_mul` prevents silent overflow on high retry counts, and `try_accept` sheds load explicitly before RAM fills up.",
        },
        runCmd: "rustc --crate-type lib backoff.rs",
      },
      csharp: {
        code: `using System;
using System.Threading.Channels;

// .NET System.Threading.Channels makes backpressure a first-class feature!
var queue = Channel.CreateBounded<string>(new BoundedChannelOptions(100)
{
    FullMode = BoundedChannelFullMode.Wait // apply real backpressure to producers
});

static TimeSpan BackoffWithJitter(int attempt, int baseMs = 100, int maxMs = 5000)
{
    double exp = Math.Min(maxMs, baseMs * Math.Pow(2, Math.Min(attempt, 8)));
    double jitter = Random.Shared.NextDouble(); // [0, 1)
    return TimeSpan.FromMilliseconds(exp * (0.5 + 0.5 * jitter));
}`,
        note: {
          bn: "C#-এ আনবাউন্ডেড `ConcurrentQueue` দিয়ে ব্যাকগ্রাউন্ড ওয়ার্কার বানানোর বদলে সবসময় **`Channel.CreateBounded<T>`** ব্যবহার করো — এতে মেমোরি ও ল্যাটেন্সি দুটোই নিয়ন্ত্রণে থাকে!",
          en: "Prefer `Channel.CreateBounded<T>` over unbounded queues for background pipelines so memory stays bounded under traffic spikes.",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "সিস্টেম ট্রেড-অফ সবসময় স্পষ্ট করে লেখো (ADR)", en: "Document Trade-Offs Explicitly (ADR)" },
        detail: {
          bn: "কোনো বড় সিদ্ধান্ত (যেমন SQL বনাম NoSQL, Sync বনাম Async) নেওয়ার সময় *কী পাচ্ছ* এবং *কী ছাড়ছ* — দুটোই সংক্ষিপ্ত ADR (Architecture Decision Record)-এ লিখে রাখো।",
          en: "Capture what you gain AND what you sacrifice in short Architecture Decision Records (ADRs) so future teams understand the context.",
        },
      },
      {
        title: { bn: "Fail Fast ও Load Shedding", en: "Prefer Bounded Queues & Backpressure" },
        detail: {
          bn: "ক্লায়েন্টকে দ্রুত `429`/`503` জানানো ভালো — আনবাউন্ডেড কিউতে রেখে পুরো সার্ভার ক্র্যাশ করার চেয়ে অনেক নিরাপদ!",
          en: "Shedding excess load early with `429`/`503` keeps healthy users fast and prevents total cascading collapse.",
        },
      },
      {
        title: { bn: "Simple Beats Clever", en: "Maintenance Cost Dominates" },
        detail: {
          bn: "একটি সার্ভিস তৈরি করতে লাগে ১ মাস, চালাতে ও বাগ ফিক্স করতে লাগে ৫ বছর! তাই প্রয়োজনের আগে জটিল মাইক্রোসার্ভিস বা ম্যাজিক ফ্রেমওয়ার্ক আনবে না।",
          en: "Systems spend most of their life in maintenance. Choose the simplest architecture that meets today's real constraints with clear evolution paths.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "Bounded Queue প্রিমিটিভ", en: "Backpressure Primitive" },
        c: { bn: "ফিক্সড রিং বাফার + কাউন্টার", en: "Fixed ring buffer + atomic cap" },
        rust: { bn: "`tokio::sync::mpsc::channel(cap)`", en: "Bounded async `mpsc::channel(cap)`" },
        csharp: { bn: "`Channel.CreateBounded<T>`", en: "`Channel.CreateBounded<T>`" },
      },
      {
        label: { bn: "CAP / PACELC অগ্রাধিকার", en: "Consistency vs Availability" },
        c: { bn: "Banking/Ledger → Strong `C`", en: "Ledgers/locks → Strong `C` (CP)" },
        rust: { bn: "Consensus (Raft) → Strong `C`", en: "Raft/state machines → CP" },
        csharp: { bn: "Feed/Cache → High `A` + Low `L`", en: "Caches/feeds → AP / eventual `C`" },
      },
    ],
    quiz: [
      {
        id: "q-sys-1",
        question: {
          bn: "CAP থিওরেম অনুযায়ী নেটওয়ার্ক পার্টিশন (`P`) চলাকালীন একটি ডিস্ট্রিবিউটেড সিস্টেমকে কোন দুটির মধ্যে একটিকে বেছে নিতে হয়?",
          en: "During a network partition (`P`), which two guarantees must a distributed system trade off according to CAP?",
        },
        options: [
          { bn: "Consistency (`C`) বনাম Availability (`A`)", en: "Consistency (`C`) vs Availability (`A`)" },
          { bn: "HTML বনাম CSS", en: "HTML vs CSS" },
          { bn: "Dark Mode বনাম Light Mode", en: "Dark mode vs Light mode" },
          { bn: "Stack বনাম Pointer", en: "Stack vs Pointer" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "দুটি ডেটা সেন্টারের মধ্যে সংযোগ কেটে গেলে (`P`) — হয় পুরনো/অসম ডেটা না দেখিয়ে রিকোয়েস্ট আটকাও (`C` রক্ষা), নয়তো প্রতিটি নোড উত্তর দিক যদিও ডেটা সাময়িক অসঙ্গত হতে পারে (`A` রক্ষা)।",
          en: "When nodes cannot communicate, either reject writes/reads to prevent stale divergence (CP) or keep answering with potentially stale state (AP).",
        },
      },
      {
        id: "q-sys-2",
        question: {
          bn: "Retry লজিকে Exponential Backoff-এর সাথে **Jitter (র‍্যান্ডমনেস)** কেন যোগ করা হয়?",
          en: "Why do resilient systems add random **jitter** to exponential backoff retries?",
        },
        options: [
          { bn: "সব ক্লায়েন্ট যেন একই মুহূর্তে আবার সার্ভারকে আঘাত না করে (thundering herd / retry storm রোধ)", en: "To spread retries over time and prevent synchronized thundering-herd spikes" },
          { bn: "পাসওয়ার্ড হ্যাশ করার জন্য", en: "To hash user passwords" },
          { bn: "SQL কোয়েরি স্কিপ করার জন্য", en: "To skip SQL execution" },
          { bn: "সার্ভারের মেমোরি বাড়ানোর জন্য", en: "To allocate more server RAM" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "কেবল ফিক্সড `2s, 4s, 8s` হলে একসাথে ফেইল হওয়া সব ক্লায়েন্ট ঠিক একই সময়ে ফিরে এসে আবার সার্ভার ডাউন করে দেয়। Jitter সেই ট্রাফিককে সমানভাবে ছড়িয়ে দেয়!",
          en: "Randomizing the retry delay breaks lockstep synchronization across failing clients so a recovering service isn't hammered all at once.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Designing Data-Intensive Applications",
        author: "Martin Kleppmann",
        section: { bn: "Ch 1 (Reliability/Maintainability) & Ch 9 (Consistency)", en: "Ch 1 (Reliability/Maintainability) & Ch 9 (Consistency)" },
      },
      {
        title: "AWS Builders' Library — Timeouts, Retries, and Backoff with Jitter",
        author: "Marc Brooker (AWS)",
        section: { bn: "Distributed Systems Reliability Patterns", en: "Distributed Systems Reliability Patterns" },
        isFree: true,
        url: "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/",
      },
    ],
  },
];
