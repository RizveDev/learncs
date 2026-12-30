import type { BiText, LessonData, ReadingRef } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

const REF_BLAZOR_MODES: ReadingRef = {
  title: "ASP.NET Core Blazor Render Modes",
  author: "Microsoft Learn",
  section: t("Static SSR, Interactive Server, WebAssembly & Auto", "Static SSR, Interactive Server, WebAssembly & Auto"),
  isFree: true,
  url: "https://learn.microsoft.com/aspnet/core/blazor/components/render-modes",
};

const REF_LOGGING: ReadingRef = {
  title: "Logging in C# and .NET",
  author: "Microsoft Learn",
  section: t("Structured Logging with ILogger", "Structured Logging with ILogger"),
  isFree: true,
  url: "https://learn.microsoft.com/dotnet/core/extensions/logging",
};

const REF_HIGHPERF_LOG: ReadingRef = {
  title: "High-Performance Logging & Source Generators",
  author: "Microsoft Learn",
  section: t("[LoggerMessage] Compile-Time Code Generation", "[LoggerMessage] Compile-Time Code Generation"),
  isFree: true,
  url: "https://learn.microsoft.com/dotnet/core/extensions/high-performance-logging",
};

const REF_DOTNET_BLOG: ReadingRef = {
  title: ".NET Developer Blog",
  author: "Microsoft .NET Team",
  section: t("Source Generators, Performance & .NET 10 Updates", "Source Generators, Performance & .NET 10 Updates"),
  isFree: true,
  url: "https://devblogs.microsoft.com/dotnet/",
};

export const CSHARP_PHASE2_WEB_DATA_LESSONS: LessonData[] = [
  // 1. Tier 3: Blazor Render Modes & UI
  {
    slug: "dotnet-blazor-render-modes-ui",
    stageId: 1,
    order: 41,
    csharpCurriculumTier: 3,
    codeMode: "csharp-only",
    title: t(
      "Blazor Web Apps: Static SSR, Interactive Server, WebAssembly ও Auto Render Modes",
      "Blazor Web Apps: Static SSR, Interactive Server, WebAssembly & Auto Render Modes",
    ),
    shortTitle: t("Blazor Render Modes", "Blazor Render Modes"),
    summary: t(
      "JavaScript না লিখেই শুধু C# ও Razor দিয়ে আধুনিক ওয়েব UI বানাও — Static SSR, SignalR circuit-ভিত্তিক Interactive Server, WASM ও Auto render mode-এর আসল ট্রেড-অফসহ।",
      "Build rich web UIs in C# with Razor components — mastering Static SSR, SignalR-backed Interactive Server, client WebAssembly, Auto mode, and state persistence.",
    ),
    readMinutes: 24,
    difficulty: "Intermediate",
    prerequisites: ["dotnet-aspnetcore-di", "dotnet-minimal-apis-openapi"],
    whyItMatters: t(
      "সর্বশেষ .NET রোডম্যাপে ফুল-স্ট্যাক C# ডেভেলপারদের জন্য **Blazor** এখন অপরিহার্য! কিন্তু ভুল `@rendermode` বেছে নিলে সার্ভার RAM শেষ হয়ে যেতে পারে (SignalR circuits) অথবা প্রথম লোড ধীর হয়ে যেতে পারে (WASM download)! সঠিক মোড ও `PersistentComponentState` জানাই আসল প্রোডাকশন দক্ষতা।",
      "Blazor lets .NET teams share validation, DTOs, and C# UI logic end-to-end — yet picking the wrong `@rendermode` causes SignalR memory bloat on servers or slow cold downloads on clients.",
    ),
    mentalModel: {
      heading: t("UI কোথায় রান হবে — সার্ভারে, ব্রাউজারে, নাকি প্রথমে সার্ভারে তারপর ব্রাউজারে?", "Where Does C# Execute? Server, Browser, or Both?"),
      paragraphs: [
        t(
          "**Static SSR (ডিফল্ট):** সার্ভার সাধারণ HTML পাঠায়, কোনো SignalR সার্কিট নেই, কোনো WASM ডাউনলোড নেই — SEO, ব্লগ ও ফর্ম-হেভি পেজের জন্য সবচেয়ে দ্রুত ও সস্তা।",
          "**Static SSR:** Pure server-rendered HTML with zero persistent connection or WASM payload — unbeatable for SEO, marketing pages, and standard forms.",
        ),
        t(
          "**Interactive Server:** ব্রাউজারের প্রতিটি ক্লিক **SignalR WebSocket** দিয়ে সার্ভারে আসে, সার্ভার ডিফ পাঠিয়ে DOM আপডেট করে। শূন্য WASM ডাউনলোড, সরাসরি DB অ্যাক্সেস — কিন্তু প্রতি ইউজারে RAM-এ একটি **Circuit** থাকে (ড্রপ হলে স্টেট হারায়!)।",
          "**Interactive Server:** Runs C# on the server over a live SignalR circuit sending compact DOM diffs. Instant startup, but every active tab consumes server memory and drops state on disconnect.",
        ),
        t(
          "**Interactive WebAssembly ও Auto:** **WASM** ব্রাউজারেই .NET রানটাইম ডাউনলোড করে অফলাইন/স্টেটলেস স্কেল দেয়। **Interactive Auto** প্রথমবার *Server* দিয়ে তাৎক্ষণিক লোড করে ব্যাকগ্রাউন্ডে WASM ক্যাশ করে — পরের ভিজিটে সরাসরি ক্লায়েন্টে চলে!",
          "**WASM & Auto:** WebAssembly runs C# inside the browser with zero server circuit RAM. **Auto** serves first load via Server for speed while caching WASM in the background for future visits.",
        ),
      ],
      analogy: t(
        "Static SSR হলো **প্রিন্টেড মেনু**, Interactive Server হলো **হোটেল ওয়েটারের সাথে লাইভ কল**, WebAssembly হলো **নিজের রান্নাঘরে রেসিপি বই নামিয়ে রান্না করা**, আর Auto হলো **প্রথম দিন ডেলিভারি এনে পরের দিনের জন্য রেসিপি নামিয়ে রাখা!**",
        "Static SSR = printed menu; Server = live waiter over phone; WASM = downloading the recipe kit to cook locally; Auto = instant delivery today while downloading the kit for tomorrow.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি **Interactive Auto** পেজের `OnInitializedAsync()`-এ `HttpClient` দিয়ে সরাসরি প্রোডাক্ট লিস্ট লোড করা হলো। কোনো `PersistentComponentState` না থাকলে **প্রথম পেজ লোডে** ইউজারের কী চোখে পড়বে?",
        "An **Interactive Auto** component fetches products in `OnInitializedAsync()` without `PersistentComponentState`. What happens on first load?",
      ),
      answer: t(
        "**ডাবল ফেচ ও স্ক্রিন ফ্লিকার!** প্রথমবার স্ট্যাটিক SSR-এর সময় একবার DB/API কল হয়, তারপর SignalR/WASM হাইড্রেট হয়ে `OnInitializedAsync()` **দ্বিতীয়বার** কল হয়! সমাধান: **`PersistentComponentState`** দিয়ে প্রি-রেন্ডার করা JSON ডেটা সিরিয়ালাইজ করে হাইড্রেশনে পুনর্ব্যবহার করো!",
        "**Double fetch & visible UI flicker!** Prerendering runs `OnInitializedAsync()` once for SSR HTML, then again when the interactive runtime attaches. Persist prerendered data via **`PersistentComponentState`**!",
      ),
    },
    visualizerId: "dotnet-pipeline",
    visualizerIntro: t(
      "ASP.NET Core পাইপলাইনের শেষ প্রান্তে কীভাবে Razor Component রেন্ডার ও SignalR/WASM হ্যান্ড-অফ হয় দেখো।",
      "Trace how ASP.NET Core routes requests into Static SSR endpoints, SignalR circuits, and WASM payloads.",
    ),
    codeExample: {
      title: t("Blazor Interactive Auto + PersistentComponentState — C#", "Blazor Prerender State Persistence — C#"),
      description: t("ডাবল API/DB কল ও ফ্লিকার বন্ধ করতে `PersistentComponentState` ব্যবহারের প্রোডাকশন প্যাটার্ন।", "Prevent double-fetching during SSR → interactive handoff using PersistentComponentState."),
      c: {
        code: `// Blazor is C#-native; C/POSIX equivalent renders static HTML fragments server-side:
#include <stdio.h>
int main(void) { puts("<div id='catalog'>Laptop, Keyboard, Monitor</div>"); return 0; }`,
        note: t("C-তে রিচ স্টেটফুল DOM ডিফিংয়ের জন্য সাধারণত JavaScript/WASM ব্রিজ লাগে।", "Unlike Blazor, C has no built-in SignalR DOM diffing runtime."),
        runCmd: "gcc ssr.c -o ssr && ./ssr",
      },
      rust: {
        code: `// Rust WASM UI counterpart (Leptos / Yew): compile components to wasm32-unknown-unknown
fn main() { println!("SSR + hydration mirrors Blazor Auto's model"); }`,
        note: t("Rust ইকোসিস্টেমে Leptos/Yew Blazor Auto-র মতোই SSR + WASM হাইড্রেশন দেয়।", "Leptos/Yew mirror Blazor Auto's SSR + WASM architecture in Rust."),
        runCmd: "rustc main.rs && ./main",
      },
      csharp: {
        code: `using Microsoft.AspNetCore.Components;

public sealed class ProductCatalogBase : ComponentBase, IDisposable
{
    [Inject] public PersistentComponentState AppState { get; set; } = default!;
    [Inject] public HttpClient Http { get; set; } = default!;

    private PersistingComponentStateSubscription _sub;
    protected List<string>? Products;

    protected override async Task OnInitializedAsync()
    {
        _sub = AppState.RegisterOnPersisting(PersistAsync);

        if (!AppState.TryTakeFromJson<List<string>>("products", out var cached))
            Products = await LoadProductsAsync();
        else
            Products = cached;
    }

    private Task PersistAsync()
    {
        AppState.PersistAsJson("products", Products);
        return Task.CompletedTask;
    }

    private Task<List<string>> LoadProductsAsync() =>
        Task.FromResult(new List<string> { "Laptop", "Keyboard", "Monitor" });

    public void Dispose() => _sub.Dispose();
}`,
        note: t("মনে রাখো: `WASM` কম্পোনেন্ট কখনোই সরাসরি `DbContext` বা সিক্রেট কনফিগ ইনজেক্ট করতে পারবে না — সবসময় **BFF / HTTP API** দিয়ে কথা বলতে হবে!", "WASM components execute in the browser — never inject `DbContext` or secrets; call a backend/BFF API instead."),
        runCmd: "dotnet new blazor --interactivity Auto -o MyBlazorApp",
      },
    },
    keyTakeaways: [
      { title: t("ডিফল্ট Static SSR রাখো", "Prefer Static SSR First"), detail: t("পুরো অ্যাপে নয়, কেবল যে উইজেটে ইন্টারঅ্যাকটিভিটি দরকার সেখানেই `@rendermode` বসাও।", "Apply interactive render modes per-island, not blindly at App root.") },
      { title: t("`PersistentComponentState`", "Stop Double-Fetch Flicker"), detail: t("প্রি-রেন্ডার করা ডেটা JSON আকারে হাইড্রেশনে পাস করলে DB হিট অর্ধেক হয়।", "Rehydrate prerendered state instead of fetching twice.") },
      { title: t("Auto/WASM = কোনো সিক্রেট নয়", "Browser Is Untrusted"), detail: t("টোকেন ও API কী নিরাপদ রাখতে **BFF (Backend-for-Frontend)** কুকি প্যাটার্ন ব্যবহার করো।", "Keep OAuth secrets and DbContext strictly behind server BFF endpoints.") },
    ],
    tradeoffColumns: ["Render Mode", "Server Cost & Startup", "Best For"],
    tradeoffs: [
      { label: t("Static SSR", "Static SSR"), c: t("Lowest RAM, instant load", "Fastest"), rust: t("No live C# clicks", "Forms/SEO"), csharp: t("Content, catalogs, auth forms", "Default choice") },
      { label: t("Interactive Server", "Interactive Server"), c: t("Circuit RAM per tab", "Instant start"), rust: t("Latency-sensitive UI", "SignalR"), csharp: t("Internal admin dashboards", "Line-of-business apps") },
      { label: t("WASM / Auto", "WASM / Auto"), c: t("Zero server circuit RAM", "Cold download (WASM)"), rust: t("Client CPU & offline", "BFF API"), csharp: t("High-scale public SPAs", "Consumer web apps") },
    ],
    quiz: [
      { id: "dn-bz-q1", question: t("একটি পাবলিক ই-কমার্স সাইটে ৫০,০০০ একসাথে অ্যাক্টিভ ইউজারের জন্য পুরো অ্যাপে `InteractiveServer` দিলে সবচেয়ে বড় ঝুঁকি কী?", "Enabling global `InteractiveServer` on a 50k-concurrent public storefront primarily risks:"), options: [t("প্রতিটি ব্রাউজার ট্যাবের SignalR সার্কিট সার্ভারে RAM ও sticky-session চাপ সৃষ্টি করবে!", "Server RAM exhaustion & sticky-session scaling bottlenecks from 50k live SignalR circuits!"), t("CSS ফাইল লোড হবে না", "CSS won't load"), t("HTML সিও করা যাবে না", "HTML disappears")], correctIndex: 0, explanation: t("পাবলিক হাই-স্কেল সাইটে Static SSR অথবা Auto/WASM আইল্যান্ড ব্যবহার করো।", "Use Static SSR or Auto/WASM for high-concurrency public traffic.") },
      { id: "dn-bz-q2", question: t("Blazor **Interactive Auto** প্রোজেক্টের `.Client` প্রোজেক্টে ভুল করে `DbContext` বা Stripe সিক্রেট কী রেফারেন্স করলে কী হবে?", "Putting a `DbContext` or Stripe secret key inside a Blazor `.Client` (WASM) project causes:"), options: [t("সিক্রেট ব্রাউজারে ডাউনলোড হয়ে যাবে এবং SQL সংযোগ সরাসরি ব্রাউজার থেকে অসম্ভব/ভয়ঙ্কর অনিরাপদ!", "Secrets leak publicly inside downloaded DLLs and browsers cannot safely hold DB creds!"), t("অ্যাপ ২× দ্রুত চলবে", "2x faster app"), t("সার্ভার নিজেই লুকিয়ে রাখবে", "Runtime hides them")], correctIndex: 0, explanation: t("সব সময় সার্ভার API/BFF ইন্টারফেস (`IProductApi`) ইনজেক্ট করো।", "Always abstract data behind server HTTP/BFF endpoints.") },
      { id: "dn-bz-q3", question: t("প্রি-রেন্ডারিং চালু থাকা Blazor কম্পোনেন্টে প্রথম লোডে ডেটাবেস কোয়েরি দুবার কল হওয়া বন্ধ করবে কোনটি?", "Which built-in API prevents double API/DB calls across Blazor prerendering + hydration?"), options: [t("`PersistentComponentState`", "`PersistentComponentState`"), t("`Thread.Sleep(500)`", "`Thread.Sleep(500)`"), t("`GC.Collect()`", "`GC.Collect()`")], correctIndex: 0, explanation: t("এটি SSR-এ ফেচ করা ডেটাকে HTML-এ নিরাপদে এমবেড করে হাইড্রেশনের পর পুনর্ব্যবহার করে।", "Serializes prerendered state for one-time reuse during hydration.") },
      { id: "dn-bz-q4", question: t("Blazor কম্পোনেন্টে **JavaScript Interop (`IJSRuntime.InvokeVoidAsync`)** `OnInitializedAsync()`-এ কল করলে প্রি-রেন্ডারিংয়ে কী এরর আসে?", "Calling `IJSRuntime.InvokeVoidAsync` inside `OnInitializedAsync()` during prerendering throws:"), options: [t("`InvalidOperationException`: JavaScript interop calls cannot be issued at this time (DOM তখনো নেই!)", "`InvalidOperationException` — JS interop cannot run during server prerendering!"), t("কোনো এরর নেই", "Works normally"), t("NullReferenceException", "NullReferenceException")], correctIndex: 0, explanation: t("DOM ও JS রানটাইম কেবল **`OnAfterRenderAsync(bool firstRender)`**-এ পাওয়া যায়!", "Defer JS interop calls to `OnAfterRenderAsync(firstRender)`.") },
      { id: "dn-bz-q5", question: t("একটি ডেটা গ্রিডে ১০০টি রো `foreach` দিয়ে রেন্ডার করার সময় ডিলিট বা ইনসার্টে ভুল DOM স্টেট এড়াতে কোনটি জরুরি?", "In Razor loops over dynamic rows, which directive keeps DOM diffing and input state strictly tied to the right item?"), options: [t("`@key=\"item.Id\"`", "`@key=\"item.Id\"`"), t("`@ref=\"item\"`", "`@ref=\"item\"`"), t("`@page`", "`@page`")], correctIndex: 0, explanation: t("`@key` না দিলে Blazor ইনডেক্স ধরে ডিফ করে, ফলে ডিলিটের পর পরের রো-তে আগের ইনপুট/ফোকাস থেকে যায়।", "Always provide `@key` on mutable lists with stateful child elements.") },
    ],
    furtherReading: [REF_BLAZOR_MODES, REF_DOTNET_BLOG],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি মূল ধারণা:", "Core concepts:"), terms: [{ term: "SignalR Circuit", meaning: t("Interactive Server-এ প্রতিটি ব্রাউজার ট্যাবের জন্য সার্ভারে থাকা স্টেটফুল সেশন।", "Persistent stateful server session per connected browser tab.") }, { term: "Prerendering", meaning: t("ইন্টারেক্টিভ রানটাইম লোডের আগেই দ্রুত স্ট্যাটিক HTML পাঠানো।", "Initial server HTML pass before client interactivity attaches.") }, { term: "BFF", meaning: t("Backend-for-Frontend — ব্রাউজারের বদলে সার্ভারে OAuth টোকেন রেখে API প্রক্সি করা।", "Server-side proxy holding sensitive tokens securely out of browser JS/WASM.") }] },
      naiveExample: { heading: t("ভুল: `OnInitializedAsync()`-এ JS Interop কল!", "Naive: Calling `IJSRuntime` During Prerendering"), intro: t("সার্ভার প্রি-রেন্ডারিংয়ের সময় ব্রাউজার DOM এখনো তৈরিই হয়নি — কল করলেই পেজ ক্র্যাশ!", "Calling browser APIs before hydration immediately throws `InvalidOperationException`."), lang: "csharp", code: `protected override async Task OnInitializedAsync() => await JS.InvokeVoidAsync("focusInput");`, output: `InvalidOperationException: JavaScript interop calls cannot be issued at this time.`, whyItFailed: [t("সর্বদা `if (firstRender)` চেকসহ `OnAfterRenderAsync` ব্যবহার করো।", "Move JS calls into `OnAfterRenderAsync(bool firstRender)`.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: Per-Component Island", "Step 1: Isolate Interactive Islands"), explain: t("শুধু কার্ট বা সার্চ বারেই `@rendermode InteractiveAuto` দাও; পুরো লেআউট Static SSR রাখো।", "Keep layout static and attach interactivity strictly to stateful widgets."), lang: "csharp", code: `<CartWidget @rendermode="InteractiveAuto" />`, output: `Fast first paint + minimal server RAM`, breakdown: [t("Auth ও SEO পেজগুলো ১০০% স্ট্যাটিক ও বজ্রগতির থাকে।", "Zero wasted circuits on read-only pages.")] }],
      traps: [
        { title: t("Trap 1: JS Interop in `OnInitializedAsync`", "Prerender JS Crash"), severity: "crash", lang: "csharp", incorrectCode: `protected override async Task OnInitializedAsync() => await JS.InvokeVoidAsync("chart.init");`, errorOutput: `InvalidOperationException: statically rendering during prerender`, correctCode: `protected override async Task OnAfterRenderAsync(bool first) { if (first) await JS.InvokeVoidAsync("chart.init"); }`, explanation: t("ব্রাউজার JS কেবল রেন্ডার শেষেই প্রস্তুত থাকে।", "Run JS interop strictly after first render.") },
        { title: t("Trap 2: Missing `@key` on Dynamic Rows", "Corrupted Row State"), severity: "crash", lang: "csharp", incorrectCode: `@foreach (var row in Rows) { <OrderEditor Row="row" /> }`, errorOutput: `Deleting row 0 shifts checkbox state onto wrong order!`, correctCode: `@foreach (var row in Rows) { <OrderEditor @key="row.Id" Row="row" /> }`, explanation: t("ইউনিক `@key` দিলে DOM ডিফিং নির্ভুল থাকে।", "Preserve component identity across insertions/deletions.") },
        { title: t("Trap 3: `DbContext` Inside Interactive Server", "Scoped DbContext Concurrency Crash"), severity: "crash", lang: "csharp", incorrectCode: `@inject AppDbContext Db // lives for ENTIRE SignalR circuit (minutes/hours)!`, errorOutput: `InvalidOperationException: A second operation was started on this context instance`, correctCode: `@inject IDbContextFactory<AppDbContext> DbFactory // create & dispose per operation!`, explanation: t("Interactive Server-এ Scoped সার্ভিস সার্কিট জুড়ে বেঁচে থাকে — তাই **`IDbContextFactory<T>`** ব্যবহার করো!", "Use `IDbContextFactory<T>` in Blazor Server instead of long-lived scoped `DbContext`.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("আরও গভীরে:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** Interactive Server বনাম WASM কবে নেবে? **Senior:** Blazor Server-এ Scoped `DbContext` কেন **concurrency bug ও memory leak** ঘটায় এবং `IDbContextFactory<T>` কীভাবে সমাধান করে? **Staff+:** Multi-replica Kubernetes-এ Blazor Server চালালে Azure SignalR Service বা Sticky Sessions কেন অপরিহার্য?", "**Senior:** Blazor Server scopes survive the entire circuit, breaking `DbContext`. **Staff+:** Scale out circuits cleanly via Sticky Sessions or Azure SignalR backplane.") }], checklist: [t("Static SSR ডিফল্ট রাখা।", "Kept Static SSR default."), t("Interactive Server-এ `IDbContextFactory<T>` ব্যবহার।", "Avoided circuit-lived `DbContext`.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Island Counter With State Persistence", "Mini Challenge: Flicker-Free Product Feed"), prompt: t("একটি Blazor পেজ বানাও যাতে হেডার/ফুটার Static SSR এবং কেবল ফিল্টার উইজেট `InteractiveAuto` (প্রি-রেন্ডার স্টেটসহ)।", "Keep layout static and hydrate a filtered product widget via `PersistentComponentState`."), hint: t("`OnAfterRenderAsync(firstRender)` ছাড়া কোনো JS কল করবে না।", "Defer any JS calls until `firstRender`."), lang: "csharp", sampleSolution: `// RegisterOnPersisting -> PersistAsJson -> TryTakeFromJson`, variationTwists: [{ title: t("DB Factory", "Per-Action Scope"), prompt: t("একটি বাটন ক্লিকে `await using var db = await DbFactory.CreateDbContextAsync();` ব্যবহার করো।", "Adopt `IDbContextFactory<T>` for safe concurrent reads.") }, { title: t("Error Boundary", "Graceful Circuit Failure"), prompt: t("`<ErrorBoundary>` দিয়ে ক্র্যাশ হওয়া উইজেট আইসোলেট করো।", "Wrap interactive islands with `<ErrorBoundary>`.") }] },
      nextBridge: { text: t("এবার দেখো প্রোডাকশন .NET ব্যাকএন্ডের প্রতিদিনের হাতিয়ার: Dapper, GraphQL, Hangfire/Quartz, Serilog, Testcontainers, Health Checks ও API Versioning!", "Next: Dapper/ADO.NET, GraphQL DataLoaders, Hangfire/Quartz, Structured Logging/Serilog, Testcontainers/NSubstitute, Health Checks & API Versioning."), nextSlug: "dotnet-data-dapper-graphql-jobs-versioning", nextTitle: t("Dapper, GraphQL, Jobs & Logging", "Dapper, GraphQL, Jobs & Logging") },
    },
  },

  // 2. Tier 3: Dapper/ADO.NET, GraphQL, Jobs, Logging, Testing & Health/Versioning
  {
    slug: "dotnet-data-dapper-graphql-jobs-versioning",
    stageId: 1,
    order: 42,
    csharpCurriculumTier: 3,
    codeMode: "csharp-only",
    title: t(
      "Dapper/ADO.NET, GraphQL, Hangfire/Quartz, Serilog, Testcontainers, Health Checks ও API Versioning",
      "Dapper, GraphQL, Jobs (Hangfire/Quartz), Serilog, Testcontainers, Health Checks & Versioning",
    ),
    shortTitle: t("Dapper, GraphQL, Jobs & Logging", "Dapper, GraphQL, Jobs & Logging"),
    summary: t(
      "EF Core-এর বাইরে হট-পাথে **Dapper / raw ADO.NET**, **GraphQL (`HotChocolate` DataLoader)**, রিট্রাই-সেফ **Hangfire/Quartz**, জিরো-অ্যালক **`[LoggerMessage]` + Serilog**, **Testcontainers / NSubstitute**, এবং **`/health/live` বনাম `/health/ready` + API Versioning**!",
      "Pair EF Core with Dapper/ADO.NET hot paths, N+1-free GraphQL DataLoaders, durable Hangfire/Quartz jobs, `[LoggerMessage]`/Serilog structured logging, Testcontainers/NSubstitute, Health Checks & API Versioning.",
    ),
    readMinutes: 27,
    difficulty: "Intermediate",
    prerequisites: ["efcore-sql-query-tuning", "dotnet-testing-docker"],
    whyItMatters: t(
      "আসল এন্টারপ্রাইজ .NET টিমে শুধু EF Core দিয়ে সব হয় না! রিপোর্টিং/হট-পাথে **Dapper**, মাল্টি-ক্লায়েন্ট API-তে **GraphQL**, রিস্টার্ট-সেফ ক্রন জবে **Hangfire/Quartz**, ডিবাগিংয়ে **Structured Logging (Serilog)**, আর Kubernetes-এ **Health Checks** প্রতিদিনের কাজের অংশ।",
      "Real-world .NET backends blend Dapper for ultra-fast SQL, durable job schedulers (Hangfire/Quartz), source-generated structured logging, real-container integration tests, and K8s health probes.",
    ),
    mentalModel: {
      heading: t("প্রতিটি কাজের জন্য সঠিক টুল বেছে নাও", "Right Tool for Each Backend Concern"),
      paragraphs: [
        t(
          "**Dapper / raw ADO.NET:** CRUD/ডোমেইন মডেলে EF Core সেরা; কিন্তু জটিল রিপোর্ট/বাল্ক রিডে **Dapper** প্রায় হ্যান্ড-টিউনড `SqlDataReader`-এর মতো দ্রুত — তবে **সর্বদা `@param` প্যারামিটার** দাও (`$\"... {input}\"` = SQL Injection!)।",
          "**Dapper / ADO.NET:** Keep EF Core for rich writes; reach for Dapper on read-heavy reporting SQL — *always* parameterized (`@id`), never interpolated!",
        ),
        t(
          "**GraphQL (`HotChocolate`) ও Hangfire/Quartz:** GraphQL-এ রিজলভারের ভেতর সরাসরি DB কল করলে **N+1 ঝড়** ওঠে — **DataLoader** দিয়ে ব্যাচ করো! আর `BackgroundService` রিস্টার্টেই মেমোরি হারায়; রিট্রাই/ড্যাশবোর্ড/ক্রন-সেফ জবের জন্য **Hangfire** বা **Quartz.NET** ব্যবহার করো।",
          "**GraphQL & Durable Jobs:** GraphQL resolvers explode into N+1 unless batched via **DataLoader**. Use **Hangfire/Quartz** (DB-backed) instead of raw `BackgroundService` when jobs must survive restarts with retries.",
        ),
        t(
          "**Structured Logging (`[LoggerMessage]` + Serilog), Health Checks ও Testing:** স্ট্রিং ইন্টারপোলেশন নয়, **`logger.LogInformation(\"Order {OrderId} failed\", id)`**! `/health/live` শুধু ‘প্রসেস বেঁচে আছে?’ (DB চেক নয়!), আর **`/health/ready`** DB/Redis চেক করে ট্রাফিক চালু/বন্ধ করে। মকের জন্য **NSubstitute/Moq**, আর আসল Postgres/Redis টেস্টে **Testcontainers**!",
          "**Logging, Probes & Tests:** Emit structured properties (`{OrderId}`), source-gen hot logs via `[LoggerMessage]`. Never put DB checks in `/health/live` (it causes restart loops!). Use **NSubstitute/Moq** for unit isolation and **Testcontainers** for real DB SQL checks.",
        ),
      ],
      analogy: t(
        "`/health/live` হলো **‘রোগীর হৃদস্পন্দন চলছে তো?’** (বন্ধ হলে রিস্টার্ট!), আর `/health/ready` হলো **‘ডাক্তার চেম্বার খোলা তো?’** (DB ডাউন হলে নতুন রোগী পাঠাবে না, কিন্তু রিস্টার্টও করবে না!)।",
        "Liveness checks if the process itself is stuck (restart on fail); readiness checks if dependencies like DB/Redis are reachable (pause traffic without restarting!).",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "Kubernetes-এ একটি টিম **`/health/live`** এন্ডপয়েন্টেই SQL Server/Postgres কানেকশন চেক যোগ করল। ডাটাবেস ৩০ সেকেন্ডের জন্য স্লো/ডাউন হলে কী ভয়ঙ্কর **Cascading Outage** ঘটবে?",
        "What happens during a 30-second DB hiccup when a team puts a database ping inside Kubernetes **liveness** probe (`/health/live`)?",
      ),
      answer: t(
        "**CrashLoopBackOff ঝড়!** K8s ভাববে সব API পড নষ্ট হয়ে গেছে → সব পড একসাথে রিস্টার্ট করবে → চালু হয়ে আবার DB-তে কানেকশন স্টর্ম পাঠাবে → পুরো সিস্টেম ডাউন! **DB/Redis চেক সবসময় কেবল `/health/ready`-তে রাখো!**",
        "**Cluster-wide restart storm!** K8s kills and restarts healthy API pods during a DB blip, unleashing reconnection storms on recovery. Put external dependency checks **strictly in `/health/ready`**!",
      ),
    },
    visualizerId: "dotnet-pipeline",
    visualizerIntro: t(
      "ASP.NET Core পাইপলাইনে Health Checks, API Versioning ও Structured Logging কোথায় প্লাগ হয় দেখে নাও।",
      "See where health probes, API versioning, and structured logging execute inside ASP.NET Core.",
    ),
    codeExample: {
      title: t("Parameterized Dapper + `[LoggerMessage]` Source-Gen + Split Health Checks — C#", "Dapper, `[LoggerMessage]` & Split Probes — C#"),
      description: t("SQLi-মুক্ত Dapper, জিরো-অ্যালক সোর্স-জেনারেটেড স্ট্রাকচার্ড লগিং এবং নিরাপদ `/health/live` বনাম `/health/ready`।", "Safe Dapper querying, zero-alloc compile-time logging, and proper liveness vs readiness mapping."),
      c: {
        code: `// Parameterized SQL analog in C (libpq PQexecParams): never sprintf user input!
#include <stdio.h>
int main(void) { puts("SELECT id FROM orders WHERE user_id = $1"); return 0; }`,
        note: t("libpq-তে `PQexecParams` Dapper-এর `@Param`-এর মতোই SQLi আটকায়।", "Use `PQexecParams` in C libpq just like Dapper parameters."),
        runCmd: "gcc pq_note.c -o pq_note && ./pq_note",
      },
      rust: {
        code: `// Rust sqlx + tracing counterpart: compile-time checked SQL & structured fields
fn main() { println!("sqlx::query! + tracing::info!(order_id = %42, \"paid\")"); }`,
        note: t("Rust-এ `tracing` ও `sqlx` যথাক্রমে `[LoggerMessage]` ও Dapper-এর সমতুল্য।", "Rust's `tracing` and `sqlx` mirror Serilog/`[LoggerMessage]` and Dapper."),
        runCmd: "rustc log_note.rs && ./log_note",
      },
      csharp: {
        code: `using Dapper;
using System.Data;
using Microsoft.AspNetCore.Diagnostics.HealthChecks;
using Microsoft.Extensions.Logging;

public static partial class OrderLogs
{
    [LoggerMessage(Level = LogLevel.Information, Message = "Fetched {Count} orders for user {UserId}")]
    public static partial void OrdersFetched(this ILogger logger, int count, Guid userId);
}

public static class OrderQueries
{
    public static Task<IEnumerable<OrderSummary>> GetRecentAsync(IDbConnection conn, Guid userId) =>
        conn.QueryAsync<OrderSummary>(
            "SELECT id, total_cents FROM orders WHERE user_id = @UserId ORDER BY created_at DESC LIMIT 20",
            new { UserId = userId }); // Always parameterized!
}

public sealed record OrderSummary(Guid Id, long TotalCents);

// Program.cs health probe split:
// app.MapHealthChecks("/health/live", new HealthCheckOptions { Predicate = _ => false });
// app.MapHealthChecks("/health/ready", new HealthCheckOptions { Predicate = r => r.Tags.Contains("ready") });`,
        note: t("`[LoggerMessage]` কম্পাইল-টাইমে চেক জেনারেট করে — তাই Info লগ বন্ধ থাকলে কোনো বক্সিং বা স্ট্রিং ফরম্যাটিং খরচ হয় না!", "Source-generated `[LoggerMessage]` skips boxing and template parsing when the log level is disabled."),
        runCmd: "dotnet add package Dapper",
      },
    },
    keyTakeaways: [
      { title: t("`/live` ≠ `/ready`", "Separate Health Probes"), detail: t("DB/Redis চেক শুধু `ready` ট্যাগে রাখো যাতে DB ব্লিপে পড রিস্টার্ট লুপ না হয়।", "Dependency checks belong exclusively in readiness probes.") },
      { title: t("Structured `{Property}` লগিং", "Never Interpolate Logs"), detail: t("`$\"User {id}\"` দিলে Serilog/Seq-এ সার্চেবল ফিল্ড তৈরি হয় না ও প্রতিবার স্ট্রিং অ্যালোকেট হয়।", "Pass named placeholders so log sinks index fields cleanly.") },
      { title: t("Testcontainers > InMemory EF", "Test Real SQL"), detail: t("EF Core InMemory প্রোভাইডার কনস্ট্রেইন্ট/লক/ট্রানজ্যাকশন সাপোর্ট করে না — আসল Docker Postgres চালাও!", "InMemory hides SQL bugs; Testcontainers catches real constraints & indexes.") },
    ],
    tradeoffColumns: ["Concern", "Simple Option", "Production Choice"],
    tradeoffs: [
      { label: t("Data Access", "Data Access"), c: t("EF Core (rich domain)", "EF Core"), rust: t("Hot report SQL", "Dapper + @param"), csharp: t("Raw ADO.NET bulk/streaming", "Zero ORM overhead") },
      { label: t("Integration Tests", "Testing"), c: t("Moq / NSubstitute (unit)", "Fast unit mocks"), rust: t("EF InMemory (hides SQL bugs!)", "Avoid for SQL"), csharp: t("Testcontainers (real Postgres)", "High-confidence CI") },
      { label: t("Background Jobs", "Jobs"), c: t("BackgroundService (volatile)", "Simple loops"), rust: t("Restart loses queue", "No retry UI"), csharp: t("Hangfire / Quartz (durable)", "CRON + retry + dashboard") },
    ],
    quiz: [
      { id: "dn-dg-q1", question: t("`logger.LogInformation($\"Order {orderId} paid\");` লিখলে Serilog / OpenTelemetry-তে কী ক্ষতি হয়?", "What goes wrong when using string interpolation inside `logger.LogInformation($\"Order {id}\")`?"), options: [t("`orderId` আলাদা ফিল্ড হিসেবে ইনডেক্স হয় না এবং লগ লেভেল বন্ধ থাকলেও প্রতিবার স্ট্রিং অ্যালোকেট হয়!", "Breaks structured field indexing and allocates strings even when the log level is disabled!"), t("কম্পাইল এরর দেয়", "Fails to compile"), t("কোনো সমস্যা নেই", "Identical behavior")], correctIndex: 0, explanation: t("সর্বদা টেমপ্লেট + আর্গুমেন্ট বা `[LoggerMessage]` সোর্স জেনারেটর ব্যবহার করো।", "Always pass message templates with separate arguments.") },
      { id: "dn-dg-q2", question: t("Kubernetes-এ Database ping কোন হেলথ প্রোবে থাকা উচিত?", "Which Kubernetes probe should check downstream PostgreSQL / Redis connectivity?"), options: [t("Readiness probe (`/health/ready`)", "Readiness probe (`/health/ready`)"), t("Liveness probe (`/health/live`)", "Liveness probe (`/health/live`)"), t("কোনো প্রোবেই নয়", "Neither")], correctIndex: 0, explanation: t("ডাউনস্ট্রিম সাময়িক বন্ধ হলে ট্রাফিক থামাতে হয় (`ready`), পড কিল/রিস্টার্ট নয় (`live`)!", "Readiness removes traffic without triggering restart storms.") },
      { id: "dn-dg-q3", question: t("GraphQL API-তে `orders { customer { name } }` কুয়েরিতে ১০০টি অর্ডারে ১০১টি SQL কোয়েরি চলছে! সমাধান কী?", "A GraphQL query triggers 101 SQL queries for 100 orders. What fixes this cleanly?"), options: [t("**DataLoader** (ব্যাচ করে `WHERE id IN (...)` ১টি কোয়েরি!)", "**DataLoader** batching lookups into one `WHERE id IN (...)` query"), t("সব কোয়েরি লুপে `Task.Run` দাও", "Wrap resolvers in `Task.Run`"), t("GraphQL বন্ধ করো", "Disable GraphQL")], correctIndex: 0, explanation: t("HotChocolate DataLoader একই রিকোয়েস্টের কী-গুলো একত্রে ব্যাচ ও ক্যাশ করে N+1 নির্মূল করে।", "DataLoader deduplicates and batches nested resolver fetches.") },
      { id: "dn-dg-q4", question: t("EF Core **InMemory** প্রোভাইডার দিয়ে ইন্টিগ্রেশন টেস্ট সব পাস করল কিন্তু প্রোডাকশনে `FOREIGN KEY` ও `raw SQL` ক্র্যাশ করল কেন?", "Why can EF Core InMemory tests pass 100% yet fail on production Postgres constraints?"), options: [t("InMemory প্রোভাইডার আসল রিলেশনাল কনস্ট্রেইন্ট, ট্রানজ্যাকশন বা SQL ডায়ালেক্ট টেস্ট করে না — **Testcontainers** লাগে!", "InMemory skips relational constraints, locks, and real SQL dialects — use **Testcontainers**!"), t("Docker সবসময় ভুল টেস্ট দেয়", "Docker is inaccurate"), t("xUnit SQL সাপোর্ট করে না", "xUnit limitation")], correctIndex: 0, explanation: t("আসল কন্টেইনার ডাটাবেস ছাড়া রিলেশনাল ইন্টিগ্রেশন টেস্ট অসম্পূর্ণ।", "Spin real Postgres containers in CI via Testcontainers.") },
      { id: "dn-dg-q5", question: t("Dapper দিয়ে `$\"SELECT * FROM users WHERE name = '{name}'\"` লিখলে কোন ভয়ঙ্কর সিকিউরিটি বাগ হয়?", "Interpolating `{name}` directly into a Dapper SQL string introduces:"), options: [t("**SQL Injection** (`' OR 1=1 --`) — সর্বদা `@Name` প্যারামিটার দাও!", "**SQL Injection** — always pass `@Name` parameter object!"), t("শুধু মেমরি লিক", "Memory leak only"), t("Dapper নিজেই এস্কেপ করে দেয়", "Dapper auto-escapes interpolation")], correctIndex: 0, explanation: t("Dapper ইন্টারপোলেটেড স্ট্রিংকে কাঁচা SQL হিসেবেই এক্সিকিউট করে।", "Always use parameterized queries (`@Param`).") },
    ],
    furtherReading: [REF_LOGGING, REF_HIGHPERF_LOG, REF_DOTNET_BLOG],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি মূল ধারণা:", "Core concepts:"), terms: [{ term: "DataLoader", meaning: t("GraphQL-এ একাধিক নেস্টেড রিজলভার আইডি একসাথে ব্যাচ করে ১টি SQL পাঠানো।", "Per-request batcher & cache eliminating GraphQL N+1.") }, { term: "API Versioning", meaning: t("ব্রেকিং চেঞ্জের সময় পুরোনো ক্লায়েন্ট না ভেঙে `/v1` ও `/v2` একসাথে চালানো।", "Coexisting contract versions via URL or headers.") }, { term: "Testcontainers", meaning: t("টেস্টের সময় আসল Docker Postgres/Redis/Kafka চালু করে টেস্ট শেষে মুছে ফেলা।", "Ephemeral real Docker dependencies for integration tests.") }] },
      naiveExample: { heading: t("ভুল: ইন্টারপোলেটেড Dapper SQL ও `/live`-এ DB চেক", "Naive: Interpolated SQL & DB Ping in Liveness"), intro: t("দুটোই প্রোডাকশনে ভয়াবহ আউটেজ/ব্রিচ তৈরি করে।", "Classic security and reliability pitfalls."), lang: "csharp", code: `var rows = await conn.QueryAsync($"SELECT * FROM users WHERE email = '{email}'");`, output: `Critical SQL Injection vulnerability!`, whyItFailed: [t("সর্বদা `@Email` অ্যানোনিমাস প্যারামিটার অবজেক্ট পাস করো।", "Pass parameters separately via `new { Email = email }`.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: NSubstitute Unit Test", "Step 1: Clean Behavior Verification"), explain: t("ইউনিট টেস্টে এক্সটার্নাল পোর্ট (`IPaymentGateway`) NSubstitute/Moq দিয়ে মক করে ফাস্ট বিজনেস রুল টেস্ট করো।", "Mock external ports in unit tests; hit real Testcontainers for DB repositories."), lang: "csharp", code: `var gw = Substitute.For<IPaymentGateway>(); gw.ChargeAsync(100).Returns(true);`, output: `Sub-millisecond isolated unit test`, breakdown: [t("SQL রিপোজিটরি কখনোই মক করবে না — ওটা Testcontainers-এ টেস্ট করো।", "Don't mock EF Core DbContext — test real SQL.")] }],
      traps: [
        { title: t("Trap 1: DB Check Inside `/health/live`", "Cascading K8s Restart Loop"), severity: "crash", lang: "csharp", incorrectCode: `app.MapHealthChecks("/health/live"); // includes Npgsql check!`, errorOutput: `All pods CrashLoopBackOff during 20s DB failover!`, correctCode: `app.MapHealthChecks("/health/live", new() { Predicate = _ => false });`, explanation: t("DB চেক কেবল `/health/ready`-তে রাখো।", "Reserve dependency checks for readiness.") },
        { title: t("Trap 2: Interpolated Serilog Log", "Lost Structured Fields"), severity: "perf", lang: "csharp", incorrectCode: `logger.LogInformation($"Paid {amount} for {orderId}");`, errorOutput: `Unsearchable text blob + heap allocation even when Debug off!`, correctCode: `logger.LogInformation("Paid {Amount} for {OrderId}", amount, orderId);`, explanation: t("টেমপ্লেট প্লেসহোল্ডার বা `[LoggerMessage]` ব্যবহার করো।", "Always use structured message templates.") },
        { title: t("Trap 3: GraphQL Resolver N+1", "Missing DataLoader"), severity: "perf", lang: "csharp", incorrectCode: `// Field resolver calls await db.Users.FindAsync(order.UserId) per row`, errorOutput: `1,000 SQL round-trips for a single GraphQL page!`, correctCode: `// Batch via HotChocolate BatchDataLoader<Guid, User>`, explanation: t("DataLoader ১০০০ কোয়েরিকে ১টি `WHERE id = ANY(...)` করে দেয়।", "Batch nested reads cleanly.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("আরও গভীরে:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** EF Core বনাম Dapper কবে নেবে? **Senior:** Hangfire জবে কোনো জব দুবার রান হলে (`at-least-once`!) কীভাবে ডেটা করাপশন ঠেকাবে (**idempotent job key**)? **Staff+:** API Versioning-এ URL (`/v1/`) বনাম Header versioning-এর ক্যাশিং ও গেটওয়ে ট্রেড-অফ কী?", "**Senior:** Design idempotent Hangfire/Quartz handlers. **Staff+:** Compare URL vs header API versioning with CDN caching.") }], checklist: [t("`/health/live` ও `/health/ready` আলাদা।", "Split liveness & readiness."), t("Dapper `@Param` ও `[LoggerMessage]` / Serilog টেমপ্লেট।", "Parameterized SQL & structured logs.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: API Versioning + Split Health Probes", "Mini Challenge: Production Endpoint Hygiene"), prompt: t("একটি Minimal API-তে `/health/live`, `/health/ready`, `[LoggerMessage]` এবং `/api/v1/orders` ও `/api/v2/orders` সেটআপ করো।", "Wire split probes, source-gen logging, and versioned route groups."), hint: t("`Predicate = _ => false` দিয়ে liveness খালি রাখো।", "Keep liveness dependency-free."), lang: "csharp", sampleSolution: `// app.MapGroup("/api/v1/orders") + split HealthCheckOptions`, variationTwists: [{ title: t("Serilog Enricher", "Correlation ID"), prompt: t("প্রতিটি লগে `TraceId` যুক্ত করে ডিস্ট্রিবিউটেড ট্রেস মেলাও।", "Enrich Serilog logs with `Activity.Current?.TraceId`.") }, { title: t("Hangfire Retry", "Dead-Letter Alert"), prompt: t("৩ বার ফেইল হলে এক্সপোনেনশিয়াল ব্যাকঅফ ও অ্যাডমিন অ্যালার্ট দাও।", "Configure bounded retries and failure callback.") }] },
      nextBridge: { text: t("এবার যাও অ্যাডভান্সড C#-এর কোর পাওয়ারে: Reflection, Attributes, Expression Trees, Source Generators ও Parallel Programming!", "Next: Reflection, Attributes, Expression Trees, Incremental Source Generators, PLINQ, Parallel.ForEachAsync & TPL Dataflow."), nextSlug: "dotnet-metaprogramming-sourcegen-parallel", nextTitle: t("SourceGen, Reflection & Parallel", "SourceGen, Reflection & Parallel") },
    },
  },

  // 3. Tier 4: Reflection, Attributes, Source Generators, Expression Trees & Parallel Programming
  {
    slug: "dotnet-metaprogramming-sourcegen-parallel",
    stageId: 1,
    order: 43,
    csharpCurriculumTier: 4,
    codeMode: "csharp-only",
    title: t(
      "Reflection, Attributes, Expression Trees, Source Generators ও Parallel Programming",
      "Reflection, Attributes, Expression Trees, Source Generators & Parallel Programming",
    ),
    shortTitle: t("SourceGen, Reflection & Parallel", "SourceGen, Reflection & Parallel"),
    summary: t(
      "রানটাইম **Reflection** কেন ধীর ও Native AOT ভেঙে দেয়, কীভাবে **Expression Trees** ও **`IIncrementalGenerator`** দিয়ে জিরো-রিফ্লেকশন কোড তৈরি হয়, এবং **`PLINQ` / `Parallel.ForEachAsync` / `TPL Dataflow`** নিরাপদে চালানোর নিয়ম!",
      "Understand why Reflection hurts startup & Native AOT, generate compile-time code with `IIncrementalGenerator`, build Expression Trees, and safely parallelize with PLINQ, `Parallel.ForEachAsync`, and TPL Dataflow.",
    ),
    readMinutes: 26,
    difficulty: "Advanced",
    prerequisites: ["dotnet-clr-il-ryujit-pgo", "dotnet-threadpool-channels"],
    whyItMatters: t(
      "আধুনিক .NET (System.Text.Json, Regex, Logging, Minimal APIs, Native AOT) এখন রিফ্লেকশন ছেড়ে **Compile-Time Source Generators**-এ চলে গেছে! আর CPU/I/O ব্যাচ কাজে `Parallel.ForEachAsync` ভুল ব্যবহার করলে `ThreadPool` আটকে বা ডেটা রেস হয়ে সার্ভিস ক্র্যাশ করে।",
      "Modern .NET favors `IIncrementalGenerator` over runtime reflection for AOT compatibility and startup speed, while `Parallel.ForEachAsync` and TPL Dataflow safely cap concurrency.",
    ),
    mentalModel: {
      heading: t("রানটাইম অনুমান (Reflection) → কম্পাইল-টাইম কোড (Source Generator)", "Move Work From Runtime to Compile Time"),
      paragraphs: [
        t(
          "**Reflection ও Custom Attributes:** রানটাইমে টাইপ মেটাডেটা পড়তে কাজ করে, কিন্তু **বক্সিং/অ্যালোকেশন**, ধীর স্টার্টআপ এবং **Native AOT ট্রিমিংয়ে** মেটাডেটা মুছে গিয়ে ক্র্যাশ করতে পারে!",
          "**Reflection vs AOT:** Runtime reflection allocates, runs slowly, and breaks under trimming/Native AOT because unused metadata gets stripped.",
        ),
        t(
          "**Source Generators (`IIncrementalGenerator`) ও Expression Trees:** EF Core LINQ কুয়েরি বোঝে **Expression Trees** (ডেটা হিসেবে কোড AST) পড়ে! আর `IIncrementalGenerator` কম্পাইল করার সময়ই আসল টাইপ-সেফ C# কোড জেনারেট করে — **`[JsonSerializable]`**, **`[GeneratedRegex]`**, **`[LoggerMessage]`** এর সেরা উদাহরণ!",
          "**Source Generators & Expression Trees:** Expression Trees model code as inspectable ASTs (powering EF Core SQL translation). Incremental Source Generators emit typed C# at compile time with zero runtime cost and full AOT safety.",
        ),
        t(
          "**`PLINQ` বনাম `Parallel.ForEachAsync` বনাম `TPL Dataflow`:** `PLINQ`/`Parallel.ForEach` শুধু **CPU-bound** কাজে; I/O (`await HttpClient`)-এ **`Parallel.ForEachAsync`** (`MaxDegreeOfParallelism` সীমিত রেখে!)। আর মাল্টি-স্টেজ বাউন্ডেড পাইপলাইনের জন্য **`TPL Dataflow`** / `Channel<T>`!",
          "**Parallel Tools:** Use `PLINQ` / `Parallel.ForEach` strictly for CPU work; use `Parallel.ForEachAsync` (with bounded parallelism!) for async I/O; use `TPL Dataflow` / `Channel<T>` for staged pipelines.",
        ),
      ],
      analogy: t(
        "Reflection হলো **অনুষ্ঠানের দিন রান্নাঘরে বসে রেসিপি খোঁজা**, আর Source Generator হলো **আগের দিনই সব প্রস্তুত করে প্যাক করা!** আর I/O কাজে `Parallel.ForEach` হলো **ওয়েটারকে দাঁড় করিয়ে অপেক্ষা করানো**, যেখানে `Parallel.ForEachAsync` ওয়েটারকে মুক্ত রাখে!",
        "Reflection searches metadata at runtime; Source Generators bake the exact code at compile time. `Parallel.ForEachAsync` yields threads during I/O waits instead of blocking them.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "`Parallel.ForEach(urls, url => { var res = http.GetStringAsync(url).Result; results.Add(res); });` — সাধারণ `List<string> results` নিয়ে এই কোড চালালে কয়টি **গুরুতর প্রোডাকশন বাগ** একসাথে ঘটবে?",
        "How many serious production bugs hide inside `Parallel.ForEach(urls, u => results.Add(http.GetStringAsync(u).Result))` where `results` is `List<string>`?",
      ),
      answer: t(
        "**দুটি মারাত্মক বাগ একসাথে!** ১) **`List<T>.Add()` থ্রেড-সেফ নয়** → নীরব ডেটা লস বা `IndexOutOfRangeException`! ২) **`Parallel.ForEach`-এর ভেতরে `.Result`** → **ThreadPool Starvation!** সঠিক ফিক্স: **`Parallel.ForEachAsync`** + **`ConcurrentBag<T>`** (বা থ্রেড-সেফ কালেক্টর)!",
        "**Two fatal bugs at once!** (1) `List<T>.Add()` isn't thread-safe (corrupts internal array / drops items). (2) Blocking `.Result` inside `Parallel.ForEach` starves the ThreadPool! Use **`Parallel.ForEachAsync`** + `ConcurrentBag<T>`!",
      ),
    },
    visualizerId: "dotnet-gc-generations",
    visualizerIntro: t(
      "হট-পাথে Reflection বক্সিং/অ্যালোকেশন কীভাবে GC চাপ বাড়ায় আর Source Generator কীভাবে জিরো-অ্যালোকেশনে রাখে বোঝো।",
      "See why eliminating runtime reflection cuts startup time and GC allocation churn.",
    ),
    codeExample: {
      title: t("Bounded `Parallel.ForEachAsync` + `[GeneratedRegex]` Source Generator — C#", "Bounded Parallel Async & Source-Gen Regex — C#"),
      description: t("থ্রেডপুল-সেফ I/O প্যারালালিজম ও কম্পাইল-টাইম সোর্স-জেনারেটেড রেজেক্স (জিরো রানটাইম পার্সিং)।", "ThreadPool-safe bounded async fan-out paired with compile-time source generation."),
      c: {
        code: `// C has no runtime reflection; compile-time codegen uses macros or external scripts
#include <stdio.h>
int main(void) { puts("Prefer compile-time tables over runtime parsing"); return 0; }`,
        note: t("C-তে রিফ্লেকশন নেই — .NET Source Generator ঠিক একই কম্পাইল-টাইম গতির ধারণা দেয়।", "Source generators bring C-like zero-reflection dispatch to C#."),
        runCmd: "gcc codegen.c -o codegen && ./codegen",
      },
      rust: {
        code: `// Rust proc-macros (serde Derive) mirror .NET IIncrementalGenerator at compile time
fn main() { println!("#[derive(Serialize)] ~= [JsonSerializable]"); }`,
        note: t("Rust-এর `#[derive(...)]` ও .NET `[JsonSerializable]` উভয়ই কম্পাইল-টাইম কোডজেন!", "Rust derive macros and .NET source generators solve the same problem."),
        runCmd: "rustc macro_note.rs && ./macro_note",
      },
      csharp: {
        code: `using System.Collections.Concurrent;
using System.Text.RegularExpressions;

public static partial class FastMatchers
{
    [GeneratedRegex(@"^ORD-\d{6}$", RegexOptions.Compiled)]
    public static partial Regex OrderCode();
}

public static class BatchFetcher
{
    public static async Task<IReadOnlyCollection<string>> CheckOrdersAsync(
        IEnumerable<string> codes, CancellationToken ct)
    {
        var valid = new ConcurrentBag<string>();
        var opts = new ParallelOptions
        {
            MaxDegreeOfParallelism = 8, // Bounded! Protects downstream APIs & ThreadPool
            CancellationToken = ct
        };

        await Parallel.ForEachAsync(codes, opts, async (code, token) =>
        {
            if (FastMatchers.OrderCode().IsMatch(code))
            {
                await Task.Delay(5, token); // real async I/O
                valid.Add(code);
            }
        });
        return valid;
    }
}`,
        note: t("`[GeneratedRegex]` রেজেক্সকে সরাসরি IL/C# মেথডে কম্পাইল করে — স্টার্টআপ দ্রুত, ReDoS-ঝুঁকি কমাতে `matchTimeoutMilliseconds` দিতে পারো এবং Native AOT ১০০% সাপোর্ট!", "`[GeneratedRegex]` compiles straight to static C# methods — instant startup and full Native AOT support."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("`IIncrementalGenerator` > Reflection", "Compile-Time First"), detail: t("Native AOT ও দ্রুত স্টার্টআপের জন্য সোর্স জেনারেটরকে ডিফল্ট করো।", "Prefer incremental generators over runtime `Type.GetMethod` scanning.") },
      { title: t("I/O → `Parallel.ForEachAsync`", "Never Block Parallel.ForEach"), detail: t("`MaxDegreeOfParallelism` সীমিত রাখো যাতে ডাউনস্ট্রিম DB/API ওভারলোড না হয়।", "Bound concurrency to protect downstream pools.") },
      { title: t("`List<T>` থ্রেড-সেফ নয়", "Thread-Safe Collections"), detail: t("প্যারালাল লুপে `ConcurrentBag<T>` / `ConcurrentQueue<T>` বা `Interlocked` ব্যবহার করো।", "Never mutate `List<T>` or `Dictionary<K,V>` from parallel callbacks.") },
    ],
    tradeoffColumns: ["Tool", "CPU vs I/O", "Key Trap"],
    tradeoffs: [
      { label: t("PLINQ / Parallel.ForEach", "PLINQ / Parallel.ForEach"), c: t("CPU-bound only", "CPU"), rust: t("Starves pool on .Result", "No async!"), csharp: t("Thread-safe output needed", "Order lost unless AsOrdered()") },
      { label: t("Parallel.ForEachAsync", "Parallel.ForEachAsync"), c: t("Async I/O fan-out", "I/O"), rust: t("Unbounded floods DB", "Cap parallelism"), csharp: t("Best default for batches", "Supports CancellationToken") },
      { label: t("TPL Dataflow / Channels", "Dataflow / Channels"), c: t("Multi-stage backpressure", "Pipelines"), rust: t("Complete() + fault link", "Propagate faults"), csharp: t("ETL / ingestion stages", "Bounded capacity") },
    ],
    quiz: [
      { id: "dn-mp-q1", question: t("`Native AOT` পাবলিশে `Activator.CreateInstance(Type.GetType(name))` রানটাইমে ক্র্যাশ করে কেন?", "Why does dynamic `Type.GetType` + `Activator.CreateInstance` break under Native AOT?"), options: [t("IL ট্রিমিং অব্যবহৃত টাইপ ও রিফ্লেকশন মেটাডেটা মুছে ফেলে — **Source Generator** লাগে!", "Trimming strips dynamically referenced types and metadata — use **Source Generators**!"), t("Native AOT-তে ক্লাস নেই", "No classes in AOT"), t("শুধু Linux-এ সমস্যা", "Linux-only bug")], correctIndex: 0, explanation: t("স্ট্যাটিক অ্যানালাইসিস ডাইনামিক স্ট্রিং টাইপ নাম বুঝতে পারে না।", "Static analysis cannot prove dynamically named types are reachable.") },
      { id: "dn-mp-q2", question: t("`Parallel.ForEach` লুপে সাধারণ `List<int>`-এ `Add()` কল করলে প্রোডাকশনে কী হয়?", "Calling `list.Add(x)` concurrently from `Parallel.ForEach` causes:"), options: [t("রেস কন্ডিশন → ডেটা হারিয়ে যাওয়া বা `IndexOutOfRangeException`!", "Race condition causing lost items or corrupted internal arrays!"), t("লিস্ট নিজেই লক নেয়", "List auto-locks"), t("শুধু অর্ডার উল্টে যায়", "Order changes only")], correctIndex: 0, explanation: t("`ConcurrentBag<T>` / `ConcurrentQueue<T>` বা রিটার্ন ভ্যালু রিডাকশন ব্যবহার করো।", "Use concurrent collections or lock-protected merges.") },
      { id: "dn-mp-q3", question: t("EF Core-এ `Func<Order, bool>` নয় বরং **`Expression<Func<Order, bool>>`** পাস করতে হয় কেন?", "Why do EF Core `.Where()` calls require `Expression<Func<T, bool>>` instead of `Func<T, bool>`?"), options: [t("`Expression` AST ডেটা হিসেবে থাকে → EF Core সেটি পড়ে SQL `WHERE` জেনারেট করে (`Func` পুরো টেবিল RAM-এ টানবে!)", "Expression Trees expose an AST that EF translates into SQL (`Func` forces client-side evaluation!)"), t("`Func` ধীর কম্পাইল হয়", "Slower compile"), t("একই জিনিস", "Identical")], correctIndex: 0, explanation: t("`Func` কমপাইলড IL — ভেতরের লজিক EF পড়তে পারে না।", "Compiled delegates cannot be translated to SQL.") },
      { id: "dn-mp-q4", question: t("৫০,০০০ বাহ্যিক API কল করার সময় `Parallel.ForEachAsync`-এ `MaxDegreeOfParallelism` না দিলে কী হবে?", "Running `Parallel.ForEachAsync` over 50k URLs without capping `MaxDegreeOfParallelism` risks:"), options: [t("সকেট ও ডাউনস্ট্রিম API ওভারলোড (`429`/timeout ঝড়)!", "Overwhelming downstream APIs & exhausting sockets/connections!"), t("সবসময় ১টি থ্রেডেই চলে", "Runs single-threaded"), t("কোনো ঝুঁকি নেই", "Zero risk")], correctIndex: 0, explanation: t("সবসময় এক্সটার্নাল কল/DB-এর জন্য রিয়েলিস্টিক `MaxDegreeOfParallelism` ফিক্স করো।", "Always cap async fan-out explicitly.") },
      { id: "dn-mp-q5", question: t("`IIncrementalGenerator` কেন পুরোনো `ISourceGenerator`-এর চেয়ে IDE-তে অনেক দ্রুত?", "Why did Roslyn replace `ISourceGenerator` with `IIncrementalGenerator`?"), options: [t("শুধু পরিবর্তিত সিনট্যাক্স নোড রিকম্পিউট ও ক্যাশ করে — প্রতিটি কী-স্ট্রোকে পুরো সলিউশন স্ক্যান করে না!", "Caches pipeline steps and recomputes only changed syntax nodes!"), t("কম C# ফিচার সাপোর্ট করে", "Fewer features"), t("রানটাইমে চলে", "Runs at runtime")], correctIndex: 0, explanation: t("এতে Visual Studio/Rider টাইপিং ল্যাগ প্রায় শূন্যে নেমে আসে।", "Incremental caching keeps IDE responsiveness snappy.") },
    ],
    furtherReading: [REF_DOTNET_BLOG, REF_HIGHPERF_LOG],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি কী-কনসেপ্ট:", "Core concepts:"), terms: [{ term: "Expression Tree", meaning: t("C# কোডকে রানটাইম ডেটা/AST স্ট্রাকচারে প্রকাশ করা।", "Code represented as inspectable tree data rather than IL.") }, { term: "IIncrementalGenerator", meaning: t("Roslyn কম্পাইল-টাইম জেনারেটর যা কেবল পরিবর্তিত অংশ পুনরায় তৈরি করে।", "Caching compile-time Roslyn code generator.") }, { term: "Backpressure", meaning: t("কনজিউমার ধীর হলে প্রোডিউসারকে নিরাপদে থামিয়ে মেমোরি রক্ষা করা।", "Bounding buffer capacity so fast producers never OOM the app.") }] },
      naiveExample: { heading: t("ভুল: `Parallel.ForEach`-এ `.Result` ও `List<T>.Add()`", "Naive: Blocking `.Result` + Unsynchronized `List.Add`"), intro: t("এটি একইসাথে ThreadPool Starvation ও Data Corruption ঘটায়।", "Double bug common in legacy .NET batches."), lang: "csharp", code: `Parallel.ForEach(ids, id => list.Add(client.GetStringAsync(id).Result));`, output: `Missing items + ThreadPool hangs under load!`, whyItFailed: [t("সর্বদা `Parallel.ForEachAsync` + `ConcurrentBag<T>` ব্যবহার করো।", "Use async parallelism and thread-safe collections.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: Safe `Expression` Filter", "Step 1: Keep Queries Translatable"), explain: t("সার্ভার-সাইড SQL ফিল্টারে `Expression<Func<T,bool>>` রিটার্ন করো।", "Return `Expression<Func<T, bool>>` from reusable query specs."), lang: "csharp", code: `Expression<Func<Order, bool>> IsPaid = o => o.Status == "Paid";`, output: `Translates to WHERE status = 'Paid'`, breakdown: [t("লোকাল মেথড ভেতরে কল করলে EF Core ট্রান্সলেট করতে পারে না।", "Avoid calling opaque C# helpers inside Expression predicates.")] }],
      traps: [
        { title: t("Trap 1: Blocking `.Result` in `Parallel.ForEach`", "ThreadPool Starvation"), severity: "perf", lang: "csharp", incorrectCode: `Parallel.ForEach(urls, u => FetchAsync(u).Wait());`, errorOutput: `Massive latency spike & hung requests under load!`, correctCode: `await Parallel.ForEachAsync(urls, async (u, ct) => await FetchAsync(u, ct));`, explanation: t("Async I/O-এর জন্য `Parallel.ForEachAsync` বাধ্যতামূলক।", "Never block synchronous parallel workers on async I/O.") },
        { title: t("Trap 2: Mutating `List<T>` Across Threads", "Silent Race Corruption"), severity: "crash", lang: "csharp", incorrectCode: `Parallel.ForEach(items, x => results.Add(Transform(x)));`, errorOutput: `IndexOutOfRangeException or silently dropped elements!`, correctCode: `// Use ConcurrentBag<T> or PLINQ .Select(...).ToList()`, explanation: t("`List<T>` থ্রেড-সেফ নয়।", "Switch to concurrent collections.") },
        { title: t("Trap 3: Reflection Breaking Native AOT", "Trimmed Metadata Crash"), severity: "crash", lang: "csharp", incorrectCode: `var obj = JsonSerializer.Deserialize<Order>(json); // untrimmed reflection mode`, errorOutput: `NotSupportedException: Reflection-based serialization disabled in AOT`, correctCode: `[JsonSerializable(typeof(Order))] partial class AppJsonCtx : JsonSerializerContext {}`, explanation: t("AOT-তে `JsonSerializerContext` সোর্স জেনারেটর ব্যবহার করো।", "Generate serialization metadata at compile time.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("আরও গভীরে:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** `PLINQ` বনাম `Parallel.ForEachAsync`? **Senior:** TPL Dataflow পাইপলাইনে `BoundedCapacity` ও `PropagateCompletion = true` না দিলে কী লিক/হ্যাং হয়? **Staff+:** বড় রিপোতে নিজের `IIncrementalGenerator` লেখার সময় `SemanticModel` ধরে না রেখে `record struct` ভ্যালু-ইকুয়াল মডেল রিটার্ন করতে হয় কেন?", "**Staff+:** Keep incremental generator models value-equatable (`record`) and free of `Compilation`/`SyntaxNode` references so Roslyn caching works.") }], checklist: [t("কোনো `Parallel.ForEach`-এ `.Result`/`.Wait()` নেই।", "Zero blocking async inside parallel loops."), t("AOT টার্গেটে Source Generator ব্যবহার।", "Replaced reflection with source generation.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: AOT-Safe JSON Context + Bounded Fan-Out", "Mini Challenge: Source-Gen JSON & Async Batch"), prompt: t("`JsonSerializerContext` দিয়ে একটি রেকর্ড সিরিয়ালাইজ করো এবং `Parallel.ForEachAsync` (`MaxDegreeOfParallelism = 4`) দিয়ে ১০০টি আইটেম প্রসেস করো।", "Wire `[JsonSerializable]` and bounded `Parallel.ForEachAsync` with cancellation."), hint: t("`CancellationToken` পাস করতে ভুলো না!", "Thread the cancellation token through every call."), lang: "csharp", sampleSolution: `// partial class AppJsonCtx : JsonSerializerContext`, variationTwists: [{ title: t("TPL Dataflow", "Bounded 2-Stage Pipeline"), prompt: t("একটি `TransformBlock` → `ActionBlock` তৈরি করে `BoundedCapacity = 16` দাও।", "Link two bounded Dataflow blocks with `PropagateCompletion = true`.") }, { title: t("Custom Attribute", "Validation Marker"), prompt: t("একটি কাস্টম `[PositiveAmount]` অ্যাট্রিবিউট ও জিরো-লুপ ভ্যালিডেটর ডিজাইন করো।", "Design attribute metadata consumed by a generator or cached delegate.") }] },
      nextBridge: { text: t("এবার যাও এন্টারপ্রাইজ .NET সিকিউরিটিতে: OWASP Top 10, Data Protection API, Secrets (User Secrets / Key Vault) ও Azure Cloud Basics!", "Next: OWASP Top 10, ASP.NET Core Data Protection key rings, User Secrets / Key Vault & Azure basics."), nextSlug: "dotnet-security-owasp-dataprotection-secrets", nextTitle: t("OWASP, Data Protection & Azure", "OWASP, Data Protection & Azure") },
    },
  },
];
