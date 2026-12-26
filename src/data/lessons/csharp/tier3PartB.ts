import type { LessonData } from "@/types/content";

export const CSHARP_TIER3_B_LESSONS: LessonData[] = [
  // =========================================================================
  // LESSON 22: Caching, Rate Limiting & HTTP Resilience (Polly v8)
  // =========================================================================
  {
    slug: "dotnet-caching-resilience-polly",
    stageId: 1,
    order: 22,
    csharpCurriculumTier: 3,
    codeMode: "csharp-only",
    title: {
      bn: "Caching, Rate Limiting ও HTTP Resilience (HybridCache, OutputCache ও Polly v8)",
      en: "Caching, Rate Limiting & HTTP Resilience (HybridCache, OutputCache & Polly v8)",
    },
    shortTitle: {
      bn: "Caching & Resilience",
      en: "Caching & Resilience",
    },
    summary: {
      bn: "`IMemoryCache`, `OutputCache`, ডিস্ট্রিবিউটেড Redis (`IDistributedCache` / .NET 9 **`HybridCache`** stampede protection), ASP.NET Core বিল্ট-ইন **Rate Limiter** (`FixedWindow` ও `TokenBucket`), **Request Timeouts**, এবং `Microsoft.Extensions.Http.Resilience` / **Polly v8** (`AddStandardResilienceHandler`, exponential backoff + jitter, circuit breaker ও non-idempotent POST trap) আয়ত্ত করো।",
      en: "Master `IMemoryCache`, `OutputCache`, distributed Redis (`IDistributedCache` / .NET 9 `HybridCache` stampede protection), built-in ASP.NET Core Rate Limiting (`FixedWindow` / `TokenBucket`), Request Timeouts, and `Microsoft.Extensions.Http.Resilience` / Polly v8 (`AddStandardResilienceHandler`, exponential backoff + jitter, circuit breakers, and the non-idempotent POST trap).",
    },
    readMinutes: 20,
    difficulty: "Advanced",
    prerequisites: ["dotnet-auth-identity-jwt"],
    whyItMatters: {
      bn: "লোকালহোস্টে সব API-ই ঝড়ের গতিতে চলে—কিন্তু প্রোডাকশনে ফ্ল্যাশ সেল, ডাউনস্ট্রিম পেমেন্ট গেটওয়ের ধীরগতি বা হঠাৎ ক্যাশ এক্সপায়ার হলে একটি অরক্ষিত সার্ভিস কয়েক সেকেন্ডেই থ্রেড পুল ও ডেটাবেস ধসিয়ে দিতে পারে। ক্যাশিং, রেট লিমিটিং, টাইমআউট আর Polly v8 রেজিলিয়েন্স একসাথে না থাকলে হাই-ট্র্যাফিক .NET সার্ভিস কখনোই প্রোডাকশন-রেডি হয় না।",
      en: "Every API looks fast on `localhost`, yet in production a flash sale, slow downstream payment gateway, or expired hot cache key can exhaust thread pools and melt databases in seconds. Caching, rate limiting, timeouts, and Polly v8 resilience pipelines are what turn a working API into a production-hardened system.",
    },
    mentalModel: {
      heading: {
        bn: "প্রতিরক্ষার ৪ স্তর: Cache দিয়ে লোড কমাও, Rate Limiter দিয়ে বন্যা ঠেকাও, Timeout দিয়ে সীমা টানো, Resilience দিয়ে ব্যর্থতা সামলাও",
        en: "Four Layers of Defense: Cache to Shed Load, Rate-Limit to Cap Floods, Timeout to Bound Waits, Resilience to Survive Outages",
      },
      paragraphs: [
        {
          bn: "**১. সঠিক ক্যাশ স্তর বাছাই:** `IMemoryCache` প্রতিটি সার্ভারের নিজের র‍্যামে থাকে—সাব-মাইক্রোসেকেন্ড গতি, কিন্তু ৫টি কন্টেইনার থাকলে প্রত্যেকের ক্যাশ আলাদা। **`OutputCache`** পুরো HTTP রেসপন্স (স্ট্যাটাস + হেডার + বডি) সার্ভার-সাইডে ক্যাশ করে, **request coalescing** (একই সময় ১০০টি মিস এলে মাত্র ১টি হ্যান্ডলার চালায়) এবং ট্যাগ দিয়ে একসাথে ইনভ্যালিডেশন (`EvictByTagAsync`) দেয়। আর মাল্টি-সার্ভার শেয়ার্ড ডেটার জন্য `IDistributedCache` (Redis)-এর বিবর্তন হলো .NET 9-এর **`HybridCache`**—যা L1 (in-memory) + L2 (Redis) দুটোকে জুড়ে দেয় এবং বিল্ট-ইন **stampede protection** যোগ করে।",
          en: "**1. Choose the Right Cache Tier:** `IMemoryCache` lives inside one process's RAM—sub-microsecond reads, but isolated per replica. **`OutputCache`** caches complete HTTP responses on the server with built-in **request coalescing** (100 simultaneous cache misses run the endpoint once) and tag-based eviction (`EvictByTagAsync`). For shared multi-instance state, .NET 9's **`HybridCache`** unifies L1 (in-memory) + L2 (Redis) while eliminating manual byte serialization and adding automatic **stampede protection**.",
        },
        {
          bn: "**২. ইনবাউন্ড সুরক্ষা — Rate Limiting ও Request Timeouts:** `AddRateLimiter` তোমার API-তে আসা ট্র্যাফিকের গতিবেগ নিয়ন্ত্রণ করে (`HTTP 429 Too Many Requests`)। **Fixed Window** সহজ কিন্তু উইন্ডো সীমান্তে দ্বিগুণ বার্স্ট হতে দেয়; **Token Bucket** নির্দিষ্ট হারে টোকেন রিফিল করে স্বাভাবিক বার্স্ট সামলায় এবং দীর্ঘমেয়াদি রেট ধরে রাখে। পাশাপাশি `AddRequestTimeouts` ধীর রিকোয়েস্টের `HttpContext.RequestAborted` টোকেন ক্যান্সেল করে যাতে ডেটাবেস কোয়েরি অনির্দিষ্টকাল ঝুলে না থাকে।",
          en: "**2. Inbound Protection — Rate Limiting & Request Timeouts:** `AddRateLimiter` caps incoming request velocity and returns `429 Too Many Requests` when quotas are exceeded. **Fixed Window** is simple but allows boundary bursts; **Token Bucket** refills tokens steadily so short legitimate bursts succeed while sustained floods are throttled. Pair this with `AddRequestTimeouts`, which cancels `HttpContext.RequestAborted` cooperatively so runaway requests stop burning database and CPU resources.",
        },
        {
          bn: "**৩. আউটবাউন্ড সুরক্ষা — Polly v8 (`AddStandardResilienceHandler`):** অন্য মাইক্রোসার্ভিস বা থার্ড-পার্টি API কল করার সময় `Microsoft.Extensions.Http.Resilience` এক লাইনে পাঁচ স্তরের স্ট্যান্ডার্ড পাইপলাইন জুড়ে দেয়: **Rate Limiter -> Total Request Timeout -> Retry (Exponential Backoff + Jitter) -> Circuit Breaker -> Attempt Timeout**। ডাউনস্ট্রিম সার্ভার পড়ে গেলে সার্কিট ব্রেকার দ্রুত ফেইল করে তাকে সেরে ওঠার সুযোগ দেয়, আর **Jitter** (এলোমেলো বিরতি) সব ক্লায়েন্টকে একই মিলিসেকেন্ডে রিট্রাই করা থেকে আটকায়।",
          en: "**3. Outbound Protection — Polly v8 (`AddStandardResilienceHandler`):** When calling downstream services via `IHttpClientFactory`, `Microsoft.Extensions.Http.Resilience` attaches a battle-tested five-stage pipeline: **Rate Limiter -> Total Request Timeout -> Retry (Exponential Backoff + Jitter) -> Circuit Breaker -> Attempt Timeout**. The circuit breaker fails fast during outages so struggling dependencies can recover, while jitter spreads retries to avoid synchronized retry storms.",
        },
      ],
      analogy: {
        bn: "একটি জনপ্রিয় রেস্তোরাঁর কথা ভাবো: **Cache** হলো জনপ্রিয় খাবার আগে থেকে প্রস্তুত রাখা কাউন্টার; **Rate Limiter** হলো দরজার বাউন্সার যে প্রতি মিনিটে নির্দিষ্ট অতিথিকেই ভেতরে ঢুকতে দেয়; **Request Timeout** হলো টেবিলে বসার সর্বোচ্চ সময়সীমা; আর **Circuit Breaker** হলো রান্নাঘরে আগুন লাগলে নতুন অর্ডার নেওয়া সাময়িক বন্ধ রেখে রান্নাঘরকে বাঁচার সময় দেওয়া!",
        en: "Think of a busy restaurant: the **Cache** is the grab-and-go counter for hot dishes, the **Rate Limiter** is the host pacing entry at the door, the **Request Timeout** caps how long a table can stall, and the **Circuit Breaker** pauses new kitchen orders during an overload so the chefs can recover instead of collapsing.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: তোমার ই-কমার্স সাইটের হোমপেজ প্রোডাক্ট ক্যাশ (TTL ৬০ সেকেন্ড) রাত ১২:০০:০০-এ এক্সপায়ার হলো, এবং ঠিক সেই মুহূর্তে ৫০০ জন ইউজার একসাথে রিকোয়েস্ট পাঠালো। সাধারণ `IDistributedCache` (`GetAsync` -> null -> DB -> `SetAsync`) বনাম `.NET 9 HybridCache` (`GetOrCreateAsync`) ব্যবহার করলে ডেটাবেসে কতগুলো কোয়েরি যাবে?",
        en: "Predict first: your homepage product cache (60s TTL) expires at midnight while 500 concurrent users hit the endpoint at the exact same millisecond. Roughly how many database queries fire with naive `IDistributedCache` (`GetAsync` -> null -> DB -> `SetAsync`) versus `.NET 9 HybridCache` (`GetOrCreateAsync`)?",
      },
      answer: {
        bn: "সাধারণ `IDistributedCache`-এ **প্রায় ৫০০টিই** ক্যাশ মিস দেখে একসাথে ডেটাবেসে ঝাঁপিয়ে পড়বে (একেই বলে **Cache Stampede / Thundering Herd**)! অন্যদিকে `HybridCache.GetOrCreateAsync` ইন-ফ্লাইট রিকোয়েস্টগুলোকে একত্রে জুড়ে (coalesce) মাত্র **১টি** ডেটাবেস কোয়েরি চালায় এবং বাকি ৪৯৯ জন সেই একই ফলাফল পায়!",
        en: "Naive `IDistributedCache` lets **up to 500 concurrent misses** slam the database simultaneously (**Cache Stampede / Thundering Herd**). `HybridCache.GetOrCreateAsync` coalesces concurrent callers per key on the node so only **1** factory call hits the database while the other 499 await that single result.",
      },
    },
    visualizerId: "dotnet-resilience-cache",
    visualizerIntro: {
      bn: "নিচের **Caching, Rate Limiter ও Polly v8 Resilience** সিমুলেটরে ক্যাশ হিট/মিস, টোকেন বাকেট রেট লিমিটার এবং সার্কিট ব্রেকারের `Closed -> Open -> Half-Open` ট্রানজিশন হাতে-কলমে পরীক্ষা করো।",
      en: "Experiment with the **Caching, Rate Limiter & Polly v8 Resilience** visualizer below to trace cache hits/misses, token-bucket throttling, and circuit-breaker `Closed -> Open -> Half-Open` state transitions.",
    },
    codeExample: {
      title: {
        bn: "প্রোডাকশন ASP.NET Core পাইপলাইন: `OutputCache`, `HybridCache`, `TokenBucketLimiter`, `RequestTimeouts` ও `AddStandardResilienceHandler`",
        en: "Production ASP.NET Core Pipeline: `OutputCache`, `HybridCache`, `TokenBucketLimiter`, `RequestTimeouts` & `AddStandardResilienceHandler`",
      },
      description: {
        bn: "একটি পূর্ণাঙ্গ .NET 8/9 Minimal API যেখানে ইনবাউন্ড রেট লিমিটিং, রিকোয়েস্ট টাইমআউট, ট্যাগ-ভিত্তিক OutputCache, স্ট্যাম্পিড-নিরাপদ HybridCache এবং আউটবাউন্ড Polly v8 রেজিলিয়েন্স একসাথে কনফিগার করা হয়েছে।",
        en: "A complete .NET 8/9 Minimal API wiring inbound token-bucket rate limiting, cooperative request timeouts, tag-based `OutputCache`, stampede-safe `HybridCache`, and outbound Polly v8 resilience.",
      },
      c: {
        code: `// This lesson focuses on ASP.NET Core caching, rate limiting, and Polly v8 resilience.
// In C, equivalent behaviors require external libraries (hiredis, libcurl) and custom token buckets.
#include <stdio.h>
int main(void) {
    printf("Open the C# tab for the full ASP.NET Core caching and resilience pipeline.\\n");
    return 0;
}`,
        note: {
          bn: "এই লেসনটি ASP.NET Core-কেন্দ্রিক (`csharp-only` মোডে C ট্যাব লুকানো থাকে)।",
          en: "This lesson is ASP.NET Core-focused (hidden under `csharp-only` mode).",
        },
        runCmd: "gcc note.c -o note && ./note",
      },
      rust: {
        code: `// This lesson focuses on ASP.NET Core caching, rate limiting, and Polly v8 resilience.
// In Rust, tower middleware (tower::limit, tower::timeout) and moka/redis crates cover similar layers.
fn main() {
    println!("Open the C# tab for the full ASP.NET Core caching and resilience pipeline.");
}`,
        note: {
          bn: "এই লেসনটি ASP.NET Core-কেন্দ্রিক (`csharp-only` মোডে Rust ট্যাব লুকানো থাকে)।",
          en: "This lesson is ASP.NET Core-focused (hidden under `csharp-only` mode).",
        },
        runCmd: "rustc note.rs && ./note",
      },
      csharp: {
        code: `using System.Threading.RateLimiting;
using Microsoft.AspNetCore.OutputCaching;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.Extensions.Caching.Hybrid;
using Microsoft.Extensions.Http.Resilience;

var builder = WebApplication.CreateBuilder(args);

// 1. OutputCache with tag-based eviction + request coalescing
builder.Services.AddOutputCache(options =>
{
    options.AddPolicy("Catalog30s", p => p.Expire(TimeSpan.FromSeconds(30)).Tag("catalog"));
});

// 2. HybridCache (L1 in-memory + optional L2 IDistributedCache/Redis + stampede protection)
builder.Services.AddHybridCache(options =>
{
    options.DefaultEntryOptions = new HybridCacheEntryOptions
    {
        LocalCacheExpiration = TimeSpan.FromSeconds(15),
        Expiration = TimeSpan.FromMinutes(2)
    };
});

// 3. Built-in Rate Limiter (Token Bucket for smooth bursts)
builder.Services.AddRateLimiter(options =>
{
    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
    options.AddTokenBucketLimiter("api-bucket", opt =>
    {
        opt.TokenLimit = 20;
        opt.TokensPerPeriod = 10;
        opt.ReplenishmentPeriod = TimeSpan.FromSeconds(1);
        opt.QueueLimit = 0;
    });
});

// 4. Cooperative Request Timeouts
builder.Services.AddRequestTimeouts(options =>
{
    options.AddPolicy("FastRead", TimeSpan.FromSeconds(3));
});

// 5. Typed HttpClient + Polly v8 Standard Resilience Handler (Retries + Circuit Breaker + Timeouts)
builder.Services.AddHttpClient<PricingGateway>(client =>
{
    client.BaseAddress = new Uri("https://pricing.internal");
}).AddStandardResilienceHandler(options =>
{
    options.AttemptTimeout.Timeout = TimeSpan.FromSeconds(2);
    options.TotalRequestTimeout.Timeout = TimeSpan.FromSeconds(8);
    options.Retry.MaxRetryAttempts = 3;
    options.Retry.UseJitter = true;
    options.CircuitBreaker.FailureRatio = 0.5;
    options.CircuitBreaker.BreakDuration = TimeSpan.FromSeconds(15);
});

var app = builder.Build();

app.UseRateLimiter();
app.UseRequestTimeouts();
app.UseOutputCache();

app.MapGet("/api/catalog/{sku}", async (
    string sku,
    HybridCache cache,
    PricingGateway pricing,
    CancellationToken ct) =>
{
    var item = await cache.GetOrCreateAsync(
        $"catalog:{sku}",
        async cancel => await pricing.FetchPriceAsync(sku, cancel),
        tags: ["catalog"],
        cancellationToken: ct);

    return Results.Ok(item);
})
.RequireRateLimiting("api-bucket")
.WithRequestTimeout("FastRead")
.CacheOutput("Catalog30s");

app.MapPost("/api/catalog/invalidate", async (
    IOutputCacheStore outputStore,
    HybridCache hybridCache,
    CancellationToken ct) =>
{
    await outputStore.EvictByTagAsync("catalog", ct);
    await hybridCache.RemoveByTagAsync("catalog", ct);
    return Results.NoContent();
});

app.Run();

public sealed record PriceQuote(string Sku, decimal Amount, DateTimeOffset QuotedAt);

public sealed class PricingGateway(HttpClient http)
{
    public async Task<PriceQuote> FetchPriceAsync(string sku, CancellationToken ct)
    {
        var quote = await http.GetFromJsonAsync<PriceQuote>($"/quotes/{sku}", ct);
        return quote ?? new PriceQuote(sku, 0m, DateTimeOffset.UtcNow);
    }
}`,
        note: {
          bn: "প্যাকেজ: `Microsoft.Extensions.Caching.Hybrid` ও `Microsoft.Extensions.Http.Resilience`। খেয়াল করো মিডলওয়্যার অর্ডার: `UseRateLimiter()` -> `UseRequestTimeouts()` -> `UseOutputCache()` — ফলে ব্লকড রিকোয়েস্ট ক্যাশ বা হ্যান্ডলার পর্যন্ত পৌঁছায়ই না!",
          en: "Packages: `Microsoft.Extensions.Caching.Hybrid` and `Microsoft.Extensions.Http.Resilience`. Notice middleware ordering: `UseRateLimiter()` -> `UseRequestTimeouts()` -> `UseOutputCache()`, rejecting abusive traffic before touching caches or endpoints.",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "`IMemoryCache` দ্রুত, `OutputCache` HTTP-স্তরের, আর `HybridCache` ডিস্ট্রিবিউটেড + স্ট্যাম্পিড-নিরাপদ", en: "`IMemoryCache` is local, `OutputCache` is HTTP-level, `HybridCache` adds L1+L2 stampede safety" },
        detail: {
          bn: "একক নোডের ছোট রেফারেন্স ডেটায় `IMemoryCache`, পুরো GET রেসপন্স ক্যাশ করতে `OutputCache`, আর মাল্টি-ইন্সট্যান্স Redis + স্ট্যাম্পিড প্রোটেকশনের জন্য `HybridCache` ব্যবহার করো।",
          en: "Use `IMemoryCache` for single-node hot lookups, `OutputCache` for full HTTP responses with tag eviction, and `HybridCache` for L1+L2 Redis caching without stampedes.",
        },
      },
      {
        title: { bn: "Rate Limiting-এ Token Bucket বনাম Fixed Window", en: "Token Bucket vs. Fixed Window Rate Limiting" },
        detail: {
          bn: "`FixedWindowLimiter` উইন্ডোর শেষ আর শুরুতে দ্বিগুণ বার্স্ট হতে দেয়; `TokenBucketLimiter` স্মুথ রেট লিমিট ও নিয়ন্ত্রিত বার্স্ট দেয়। সবসময় `429 Too Many Requests` রিটার্ন করো।",
          en: "`FixedWindowLimiter` suffers from 2x boundary spikes; `TokenBucketLimiter` allows controlled bursts while enforcing a steady refill rate and returning `429`.",
        },
      },
      {
        title: { bn: "Polly v8 `AddStandardResilienceHandler`-এ পাইপলাইন অর্ডার গুরুত্বপূর্ণ", en: "Pipeline order in `AddStandardResilienceHandler` is deliberate" },
        detail: {
          bn: "বাইরে Total Timeout -> Retry (Exponential Backoff + Jitter) -> Circuit Breaker -> ভেতরে Attempt Timeout; ফলে সার্কিট ওপেন থাকলে অযথা রিট্রাই হয়ে ডাউনস্ট্রিমকে আরও চাপে ফেলে না।",
          en: "Outer Total Timeout wraps Retry (exponential backoff + jitter), which wraps Circuit Breaker, which wraps Attempt Timeout—preventing retries from hammering an open circuit.",
        },
      },
      {
        title: { bn: "Non-idempotent `POST`-এ অন্ধভাবে রিট্রাই করলে ডুপ্লিকেট চার্জ হয়!", en: "Blindly retrying non-idempotent `POST` requests causes duplicate side effects" },
        detail: {
          bn: "পেমেন্ট বা অর্ডার ক্রিয়েট `POST` রিকোয়েস্টে নেটওয়ার্ক টাইমআউট হলে সার্ভার হয়তো কাজটি করে ফেলেছে! তাই `Idempotency-Key` ছাড়া `POST` রিট্রাই নিষিদ্ধ।",
          en: "If a `POST /payments` call times out after the server already charged the card, an automatic retry double-charges the user unless protected by an `Idempotency-Key`.",
        },
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "dn-cache-q1",
        question: {
          bn: "উচ্চ-ট্র্যাফিক এন্ডপয়েন্টে একটি হট কী এক্সপায়ার হওয়ার মুহূর্তে ১০০টি কনকারেন্ট রিকোয়েস্ট এলে সাধারণ `IDistributedCache` বনাম `.NET 9 HybridCache` (`GetOrCreateAsync`)-এর মূল পার্থক্য কী?",
          en: "When a hot cache key expires under 100 concurrent requests, what is the critical advantage of `.NET 9 HybridCache` (`GetOrCreateAsync`) over naive `IDistributedCache`?",
        },
        options: [
          { bn: "`HybridCache` কখনো ডেটা এক্সপায়ার হতে দেয় না", en: "`HybridCache` never expires cached entries" },
          { bn: "`HybridCache` **stampede protection (request coalescing)** দেয়—ফলে ১০০টি কনকারেন্ট মিসেও ফ্যাক্টরি মেথড মাত্র ১ বার চলে এবং L1+L2 উভয় স্তরে ক্যাশ হয়", en: "`HybridCache` provides built-in **stampede protection (request coalescing)**—running the factory once per key for concurrent misses while combining L1 + L2 caching" },
          { bn: "`IDistributedCache` Redis সাপোর্ট করে না", en: "`IDistributedCache` cannot talk to Redis" },
          { bn: "`HybridCache` শুধুমাত্র ব্রাউজারে ডেটা স্টোর করে", en: "`HybridCache` stores entries only in the browser" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "সাধারণ `IDistributedCache`-এ প্রতিটি মিস স্বাধীনভাবে ডেটাবেসে কোয়েরি পাঠায় (Cache Stampede)। `HybridCache.GetOrCreateAsync` একই কী-এর কনকারেন্ট কলগুলোকে একত্র করে মাত্র একবার ফ্যাক্টরি চালায় এবং L1 (in-memory) + L2 (Redis) সিঙ্ক করে।",
          en: "Naive `IDistributedCache` lets every concurrent cache miss hit the database. `HybridCache.GetOrCreateAsync` coalesces concurrent callers for the same key and layers L1 in-memory speed over L2 Redis durability.",
        },
      },
      {
        id: "dn-cache-q2",
        question: {
          bn: "ASP.NET Core `OutputCache` বনাম পুরনো `ResponseCache` মিডলওয়্যারের মধ্যে কোনটি সার্ভার-সাইড সুরক্ষার দিক থেকে বড় সুবিধা?",
          en: "What major server-side advantage does ASP.NET Core `OutputCache` have over legacy `ResponseCaching` middleware?",
        },
        options: [
          { bn: "`OutputCache` ক্লায়েন্টের `Cache-Control: no-cache` হেডার অগ্রাহ্য করতে পারে, ট্যাগ-ভিত্তিক ইনভ্যালিডেশন (`EvictByTagAsync`) দেয় এবং রিকোয়েস্ট লকিং/কোয়ালেসিং সাপোর্ট করে", en: "`OutputCache` ignores client `Cache-Control: no-cache` bypasses by default, supports tag-based eviction (`EvictByTagAsync`), and coalesces concurrent misses" },
          { bn: "`OutputCache` শুধু স্ট্যাটিক `.png` ফাইলের জন্য কাজ করে", en: "`OutputCache` works only for static `.png` files" },
          { bn: "`ResponseCache` সবসময় Redis ব্যবহার করে", en: "`ResponseCaching` always uses Redis by default" },
          { bn: "`OutputCache`-এ কোনো TTL সেট করা যায় না", en: "`OutputCache` does not support expiration TTLs" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "পুরনো `ResponseCaching` HTTP প্রক্সি স্পেক মেনে চলে, তাই যেকোনো ক্লায়েন্ট `Cache-Control: no-cache` পাঠিয়ে ক্যাশ বাইপাস করে DoS করতে পারত! `OutputCache` সম্পূর্ণ সার্ভার-নিয়ন্ত্রিত এবং ট্যাগ দিয়ে নিখুঁত ইনভ্যালিডেশন দেয়।",
          en: "Legacy `ResponseCaching` obeys client `Cache-Control: no-cache` headers, allowing callers to bypass your cache. `OutputCache` is server-authoritative with request locking and tag eviction.",
        },
      },
      {
        id: "dn-cache-q3",
        question: {
          bn: "ASP.NET Core Rate Limiter-এ `AddFixedWindowLimiter` (প্রতি ৬০ সেকেন্ডে ১০০ রিকোয়েস্ট) ব্যবহার করলে কোন ক্লাসিক এজ-কেস দেখা দেয়?",
          en: "What classic edge case occurs with `AddFixedWindowLimiter` configured for 100 requests per 60-second window?",
        },
        options: [
          { bn: "এটি সবসময় `500 Internal Server Error` দেয়", en: "It always returns `500 Internal Server Error`" },
          { bn: "প্রথম উইন্ডোর ৫৯তম সেকেন্ডে ১০০টি এবং পরের উইন্ডোর ১ম সেকেন্ডে আরও ১০০টি—অর্থাৎ মাত্র ২ সেকেন্ডে **২০০ রিকোয়েস্টের (২x)** বার্স্ট ঢুকে যেতে পারে", en: "A client can send 100 requests at second 59 and 100 more at second 61—creating a **2x (200-request)** burst in 2 seconds across the window boundary" },
          { bn: "এটি HTTPS-এ কাজ করে না", en: "It cannot run over HTTPS" },
          { bn: "এটি প্রতি রিকোয়েস্টে ডেটাবেস লক করে", en: "It locks the database on every request" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Fixed Window সীমান্তে কাউন্টার শূন্য হয়ে যাওয়ায় ২x বার্স্ট সম্ভব। এই সমস্যা কমাতে `AddSlidingWindowLimiter` বা স্মুথ রিফিলের জন্য `AddTokenBucketLimiter` ব্যবহার করা হয়।",
          en: "Because the counter resets sharply at the window boundary, traffic can double across the seam. Use `SlidingWindowLimiter` or `TokenBucketLimiter` for smoother enforcement.",
        },
      },
      {
        id: "dn-cache-q4",
        question: {
          bn: "`Microsoft.Extensions.Http.Resilience`-এর `AddStandardResilienceHandler()`-এ **Total Request Timeout** এবং **Attempt Timeout**-এর সম্পর্ক কী?",
          en: "In `Microsoft.Extensions.Http.Resilience`'s `AddStandardResilienceHandler()`, how do **Total Request Timeout** and **Attempt Timeout** interact?",
        },
        options: [
          { bn: "দুটো একই জিনিস; শুধু নাম আলাদা", en: "They are aliases for the exact same timer" },
          { bn: "**Attempt Timeout** প্রতিটি একক HTTP চেষ্টাকে সীমাবদ্ধ করে (ভেতরে), আর **Total Request Timeout** সব রিট্রাই ও ব্যাকঅফ মিলিয়ে পুরো অপারেশনের সর্বোচ্চ সময়সীমা বেঁধে দেয় (বাইরে)", en: "**Attempt Timeout** bounds each individual HTTP attempt (inner), while **Total Request Timeout** caps the entire call including all retries and backoff delays (outer)" },
          { bn: "Attempt Timeout সবসময় Total Timeout-এর চেয়ে বড় হতে হয়", en: "Attempt Timeout must always be larger than Total Request Timeout" },
          { bn: "Total Request Timeout শুধু `GET` রিকোয়েস্টে কাজ করে", en: "Total Request Timeout only applies to `GET` requests" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "ধরো Attempt Timeout ২ সেকেন্ড এবং ৩টি রিট্রাই আছে—তাহলে শুধু Attempt Timeout থাকলে কলটি ১৫+ সেকেন্ড ঝুলে থাকতে পারত। বাইরের Total Request Timeout (যেমন ৮ সেকেন্ড) নিশ্চিত করে যে কলার কখনোই ৮ সেকেন্ডের বেশি অপেক্ষা করবে না!",
          en: "If each attempt can take 2s across 3 retries plus backoff, a call could drag on far longer than your caller's SLA. The outer Total Request Timeout guarantees a hard upper bound across all attempts.",
        },
      },
      {
        id: "dn-cache-q5",
        question: {
          bn: "একটি `PaymentClient`-এ `POST /v1/charges` কলের ওপর `AddStandardResilienceHandler()` যুক্ত আছে কিন্তু কোনো `Idempotency-Key` নেই। ডাউনস্ট্রিম গেটওয়ে কার্ড চার্জ করার পর রেসপন্স পাঠাতে দেরি করায় Attempt Timeout হলো। কী ঘটবে?",
          en: "A `PaymentClient` calls `POST /v1/charges` using `AddStandardResilienceHandler()` without an `Idempotency-Key`. The gateway charges the card but its response stalls past the Attempt Timeout. What happens next?",
        },
        options: [
          { bn: "Polly স্বয়ংক্রিয়ভাবে প্রথম চার্জ রিফান্ড করে দেয়", en: "Polly automatically refunds the first charge" },
          { bn: "রিজিলিয়েন্স হ্যান্ডলার টাইমআউটকে transient error ধরে নিয়ে `POST /v1/charges` রিট্রাই করবে—ফলে ইউজারের কার্ডে **ডাবল বা ট্রিপল চার্জ** হয়ে যাবে!", en: "The retry strategy treats the timeout as transient and replays `POST /v1/charges`—resulting in **duplicate customer charges**!" },
          { bn: "HTTP Client `POST` রিকোয়েস্ট কখনো রিট্রাই করতে দেয় না", en: "`HttpClient` refuses to retry any `POST` request at the runtime level" },
          { bn: "সার্কিট ব্রেকার প্রথম টাইমআউটেই চিরতরে অ্যাপ বন্ধ করে দেয়", en: "The circuit breaker permanently shuts down the app on the first timeout" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "টাইমআউট মানে কাজটি 'ব্যর্থ হয়েছে' নয়—বরং 'ফলাফল অজানা'! তাই নন-আইডেমপোটেন্ট `POST` রিকোয়েস্টে হয় রিট্রাই বন্ধ রাখো, অথবা ইউনিক `Idempotency-Key` হেডার পাঠাও যাতে সার্ভার ডুপ্লিকেট রিকোয়েস্ট চিনতে পারে।",
          en: "A timeout means an **unknown outcome**, not a guaranteed failure. Never retry non-idempotent mutations unless the server deduplicates requests via a client-generated `Idempotency-Key`.",
        },
      },
    ],
    furtherReading: [
      {
        title: "HybridCache library in ASP.NET Core",
        author: "Microsoft Learn",
        section: { bn: "L1 + L2 caching, stampede protection & tag-based invalidation", en: "L1 + L2 caching, stampede protection & tag-based invalidation" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/aspnet/core/performance/caching/hybrid",
      },
      {
        title: "Output caching middleware in ASP.NET Core",
        author: "Microsoft Learn",
        section: { bn: "Server-side HTTP response caching, locking & tag eviction", en: "Server-side HTTP response caching, locking & tag eviction" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/aspnet/core/performance/caching/output",
      },
      {
        title: "Rate limiting middleware in ASP.NET Core",
        author: "Microsoft Learn",
        section: { bn: "Fixed Window, Sliding Window, Token Bucket & Concurrency limiters", en: "Fixed Window, Sliding Window, Token Bucket & Concurrency limiters" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/aspnet/core/performance/rate-limit",
      },
      {
        title: "Build resilient HTTP apps with Microsoft.Extensions.Http.Resilience",
        author: "Microsoft Learn",
        section: { bn: "Polly v8 standard resilience handler, retries, jitter & circuit breakers", en: "Polly v8 standard resilience handler, retries, jitter & circuit breakers" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/core/resilience/http-resilience",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "ক্যাশিং ও রেজিলিয়েন্স-এর ৫টি অপরিহার্য ধারণা",
          en: "5 Essential Concepts Behind Caching & Resilience",
        },
        intro: {
          bn: "উচ্চ-লোড ASP.NET Core সার্ভিস ডিজাইন করার আগে এই ৫টি কনসেপ্টের অর্থ এবং কেন প্রতিটির প্রয়োজন তা একদম পরিষ্কার করে নাও।",
          en: "Before configuring caches or Polly pipelines, lock in these five production concepts and the exact failure mode each solves.",
        },
        terms: [
          {
            term: "Cache Stampede (Thundering Herd)",
            meaning: {
              bn: "কোনো জনপ্রিয় কী এক্সপায়ার হওয়ার সাথে সাথে শত শত কনকারেন্ট রিকোয়েস্ট একসাথে মিস খেয়ে ডেটাবেসে ঝাঁপিয়ে পড়া।",
              en: "Hundreds of concurrent requests missing an expired hot key simultaneously and overwhelming the backing database.",
            },
          },
          {
            term: "HybridCache (L1 + L2)",
            meaning: {
              bn: ".NET 9-এর আধুনিক ক্যাশ অ্যাবস্ট্রাকশন: লোকাল র‍্যাম (L1) + Redis (L2) এবং ইন-ফ্লাইট রিকোয়েস্ট কোয়ালেসিং (স্ট্যাম্পিড প্রোটেকশন)।",
              en: ".NET 9 caching abstraction uniting fast L1 in-process memory with L2 Redis plus automatic per-key stampede protection.",
            },
          },
          {
            term: "Output Caching",
            meaning: {
              bn: "সার্ভার-সাইডে সম্পূর্ণ HTTP রেসপন্স ক্যাশ করা—ট্যাগ-ভিত্তিক ইনভ্যালিডেশন ও কনকারেন্ট মিস লকিংসহ।",
              en: "Server-controlled HTTP response caching supporting tag-based invalidation and concurrent miss locking.",
            },
          },
          {
            term: "Token Bucket Rate Limiter",
            meaning: {
              bn: "নির্দিষ্ট হারে বাকেটে টোকেন জমা হয়; প্রতিটি রিকোয়েস্ট একটি টোকেন খরচ করে—স্বাভাবিক বার্স্ট সামলে অতিরিক্ত ট্র্যাফিকে `429` দেয়।",
              en: "Refills tokens at a fixed rate; each request consumes one token, permitting controlled bursts while rejecting sustained floods with `429`.",
            },
          },
          {
            term: "Circuit Breaker + Jitter",
            meaning: {
              bn: "ব্যর্থতার হার সীমা ছাড়ালে সার্কিট ব্রেকার সাময়িকভাবে কল বন্ধ রাখে (`Open`), আর জিটর রিট্রাইয়ের সময় এলোমেলো করে রিট্রাই-ঝড় ঠেকায়।",
              en: "Circuit breakers trip `Open` to fail fast during downstream outages; jitter randomizes retry delays to prevent synchronized retry storms.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "অদক্ষ পদ্ধতি: স্ট্যাম্পিড-অসুরক্ষিত ক্যাশ-অ্যাসাইড — ১০টি কনকারেন্ট রিকোয়েস্টে ১০ বার DB হিট!",
          en: "Anti-Pattern: Unprotected Cache-Aside — 10 Concurrent Requests Trigger 10 DB Queries",
        },
        intro: {
          bn: "নতুন ডেভেলপাররা প্রায়ই `TryGetValue` চেক করে মিস পেলে সরাসরি ডেটাবেস কল করে। দেখো ১টি কী খালি থাকা অবস্থায় মাত্র ১০টি কনকারেন্ট কল এলে কী বিপর্যয় ঘটে!",
          en: "A classic mistake is checking `TryGetValue` and calling the database directly on a miss. Watch what happens when just 10 concurrent requests arrive on a cold key.",
        },
        lang: "csharp",
        code: `using System.Collections.Concurrent;

var naiveCache = new ConcurrentDictionary<string, string>();
int dbHits = 0;

async Task<string> GetProductNaiveAsync(string key)
{
    if (naiveCache.TryGetValue(key, out var cached))
        return cached;

    // BUG: Every concurrent caller sees a cache miss and hits the DB!
    int hitNumber = Interlocked.Increment(ref dbHits);
    await Task.Delay(50); // Simulated slow SQL query
    string fresh = $"Product-Data (computed on DB hit #{hitNumber})";
    naiveCache[key] = fresh;
    return fresh;
}

var tasks = Enumerable.Range(0, 10).Select(_ => GetProductNaiveAsync("sku:42"));
await Task.WhenAll(tasks);

Console.WriteLine($"Total DB hits for 10 concurrent requests: {dbHits}");`,
        output: `Total DB hits for 10 concurrent requests: 10`,
        whyItFailed: [
          {
            bn: "প্রথম রিকোয়েস্ট ৫০ms ডেটাবেস থেকে উত্তর আনার আগেই বাকি ৯টি রিকোয়েস্ট `TryGetValue` চেক করে `false` পেয়েছে এবং সবাই ডেটাবেস কোয়েরি চালিয়েছে!",
            en: "Before request #1 returned from the 50ms DB call, requests #2–#10 all observed a cache miss and fired duplicate queries.",
          },
          {
            bn: "প্রোডাকশনে ১০ নয়, ৫,০০০ কনকারেন্ট ইউজার থাকলে এই স্ট্যাম্পিড কয়েক সেকেন্ডেই SQL Server বা PostgreSQL-এর কানেকশন পুল শেষ করে দেয়।",
            en: "At 5,000 concurrent users in production, a single expiring homepage key can exhaust your database connection pool and cascade into a full outage.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: `IMemoryCache` বনাম `OutputCache` (ট্যাগ ইনভ্যালিডেশন ও সাইজ লিমিট)",
            en: "Step 1: `IMemoryCache` (With `SizeLimit`) vs. `OutputCache` (With Tag Eviction)",
          },
          explain: {
            bn: "`IMemoryCache`-এ `SizeLimit` না দিলে আনবাউন্ডেড ক্যাশ OOM (OutOfMemory) ঘটাতে পারে; অন্যদিকে HTTP এন্ডপয়েন্টের জন্য `OutputCache` ট্যাগ দিয়ে একসাথে সব সম্পর্কিত ক্যাশ মুছতে দেয়।",
            en: "Always bound `IMemoryCache` with `SizeLimit` and expiration, and prefer `OutputCache` with tags when caching full HTTP GET responses.",
          },
          lang: "csharp",
          code: `using Microsoft.Extensions.Caching.Memory;

using var memCache = new MemoryCache(new MemoryCacheOptions { SizeLimit = 100 });

var entryOptions = new MemoryCacheEntryOptions()
    .SetSize(1)
    .SetAbsoluteExpiration(TimeSpan.FromMinutes(5))
    .SetSlidingExpiration(TimeSpan.FromMinutes(1));

memCache.Set("rate:USD_BDT", 119.50m, entryOptions);

bool hit = memCache.TryGetValue("rate:USD_BDT", out decimal rate);
Console.WriteLine($"IMemoryCache hit={hit}, rate={rate}");`,
          output: `IMemoryCache hit=True, rate=119.50`,
          breakdown: [
            {
              bn: "`SetAbsoluteExpiration` নিশ্চিত করে যে বারবার রিড হলেও ডেটা ৫ মিনিট পর রিফ্রেশ হবে; শুধু `SlidingExpiration` দিলে হট কী কখনোই আপডেট হয় না!",
              en: "Always pair `SlidingExpiration` with `AbsoluteExpiration` so constantly accessed keys still refresh instead of staying stale forever.",
            },
            {
              bn: "সম্পূর্ণ HTTP রেসপন্স (JSON + Headers) ক্যাশ করতে `app.MapGet(...).CacheOutput(p => p.Expire(TimeSpan.FromSeconds(30)).Tag(\"rates\"))` ব্যবহার করলে কন্ট্রোলার/হ্যান্ডলার কোডই আর রান করতে হয় না।",
              en: "For full HTTP responses, `.CacheOutput(p => p.Expire(...).Tag(\"rates\"))` bypasses endpoint serialization altogether and lets writes call `EvictByTagAsync(\"rates\")`.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: `IDistributedCache` (Redis) বনাম `.NET 9 HybridCache` (Stampede Protection)",
            en: "Step 2: Distributed Redis (`IDistributedCache`) vs. `.NET 9 HybridCache` (Stampede Protection)",
          },
          explain: {
            bn: "দেখো কীভাবে ইন-ফ্লাইট কোয়ালেসিং (`HybridCache.GetOrCreateAsync`-এর মূল মেকানিজম) ১০টি কনকারেন্ট রিকোয়েস্টের জন্য ডেটাবেস হিট ১০ থেকে কমিয়ে মাত্র **১**-এ নামিয়ে আনে!",
            en: "Watch how per-key coalescing (the exact mechanism built into `HybridCache.GetOrCreateAsync`) collapses 10 concurrent misses into exactly **1** DB call.",
          },
          lang: "csharp",
          code: `using System.Collections.Concurrent;

// Demonstrates HybridCache.GetOrCreateAsync coalescing semantics locally
var inFlight = new ConcurrentDictionary<string, Lazy<Task<string>>>();
int dbHits = 0;

Task<string> GetOrCreateCoalescedAsync(string key) =>
    inFlight.GetOrAdd(key, _ => new Lazy<Task<string>>(async () =>
    {
        Interlocked.Increment(ref dbHits);
        await Task.Delay(50);
        return $"Fresh:{key}";
    })).Value;

var results = await Task.WhenAll(
    Enumerable.Range(0, 10).Select(_ => GetOrCreateCoalescedAsync("sku:42")));

Console.WriteLine($"Callers served: {results.Length} | DB hits: {dbHits} | Sample: {results[0]}");`,
          output: `Callers served: 10 | DB hits: 1 | Sample: Fresh:sku:42`,
          breakdown: [
            {
              bn: "`HybridCache` নিজেই এই কোয়ালেসিং, সেরিয়ালাইজেশন, L1 (RAM) ও L2 (`IDistributedCache` / Redis) সিঙ্কিং ম্যানেজ করে—তোমাকে হাতে `SemaphoreSlim` বা `Lazy<Task>` লিখতে হয় না!",
              en: "`HybridCache` ships this stampede protection, serialization, and L1+L2 Redis layering out of the box—no hand-rolled locks or `byte[]` JSON boilerplate required.",
            },
            {
              bn: "মাল্টি-ইন্সট্যান্স ক্লাস্টারে `AddStackExchangeRedisCache(...)` রেজিস্টার করলেই `HybridCache` স্বয়ংক্রিয়ভাবে Redis-কে L2 স্টোর হিসেবে ব্যবহার করে।",
              en: "Register `AddStackExchangeRedisCache(...)` alongside `AddHybridCache()` and `HybridCache` automatically promotes Redis as its shared L2 layer.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: Built-in Rate Limiter (`TokenBucket`) ও Cooperative `RequestTimeouts`",
            en: "Step 3: Built-in `TokenBucketRateLimiter` & Cooperative Request Timeouts",
          },
          explain: {
            bn: "দেখো `TokenBucketRateLimiter` কীভাবে বাকেটে ৩টি টোকেন থাকা অবস্থায় প্রথম ৩টি রিকোয়েস্ট অ্যালাউ করে এবং ৪র্থ ও ৫ম রিকোয়েস্টে সাথে সাথে `429` রিজেক্ট করে।",
            en: "See `TokenBucketRateLimiter` admit the first 3 burst requests immediately and reject requests 4 and 5 without queuing.",
          },
          lang: "csharp",
          code: `using System.Threading.RateLimiting;

using var limiter = new TokenBucketRateLimiter(new TokenBucketRateLimiterOptions
{
    TokenLimit = 3,
    TokensPerPeriod = 1,
    ReplenishmentPeriod = TimeSpan.FromSeconds(1),
    QueueLimit = 0
});

for (int i = 1; i <= 5; i++)
{
    using var lease = limiter.AttemptAcquire(1);
    Console.WriteLine($"Req #{i}: {(lease.IsAcquired ? "200 Allowed" : "429 Too Many Requests")}");
}`,
          output: `Req #1: 200 Allowed
Req #2: 200 Allowed
Req #3: 200 Allowed
Req #4: 429 Too Many Requests
Req #5: 429 Too Many Requests`,
          breakdown: [
            {
              bn: "বাস্তব API-তে প্রতি ইউজার বা IP আলাদা কোটা দিতে `PartitionedRateLimiter` (অথবা `options.AddPolicy(\"per-user\", ctx => RateLimitPartition.GetTokenBucketLimiter(userKey, ...))`) ব্যবহার করো, নইলে একজন অ্যাটাকার সবার কোটা শেষ করে দেবে!",
              en: "In production, partition limits per user/API key/IP via `RateLimitPartition.GetTokenBucketLimiter(...)` so one noisy client cannot starve everyone else.",
            },
            {
              bn: "`AddRequestTimeouts()` শুধুমাত্র `HttpContext.RequestAborted` সিগন্যাল করে—তাই প্রতিটি EF Core ও `HttpClient` কলে `CancellationToken ct` পাস করা বাধ্যতামূলক।",
              en: "`AddRequestTimeouts()` cancels `HttpContext.RequestAborted` cooperatively—always pass `CancellationToken ct` down into EF Core and `HttpClient` calls.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: Polly v8 রেজিলিয়েন্স পাইপলাইন — Exponential Backoff + Jitter ও Circuit Breaker",
            en: "Step 4: Polly v8 Resilience Pipeline — Exponential Backoff + Jitter & Circuit Breaker",
          },
          explain: {
            bn: "দেখো Polly v8 পাইপলাইন কীভাবে প্রথম ২টি অস্থায়ী নেটওয়ার্ক ব্যর্থতায় এক্সপোনেনশিয়াল ব্যাকঅফ + জিটর নিয়ে রিট্রাই করে ৩য় চেষ্টায় সফল হয়।",
            en: "Trace a Polly v8 retry pipeline recovering automatically from 2 transient failures with exponential backoff + jitter and succeeding on attempt 3.",
          },
          lang: "csharp",
          code: `using Polly;
using Polly.Retry;

int attempt = 0;
var pipeline = new ResiliencePipelineBuilder<string>()
    .AddRetry(new RetryStrategyOptions<string>
    {
        MaxRetryAttempts = 3,
        BackoffType = DelayBackoffType.Exponential,
        UseJitter = true,
        Delay = TimeSpan.FromMilliseconds(20),
        ShouldHandle = new PredicateBuilder<string>().Handle<HttpRequestException>(),
        OnRetry = args =>
        {
            Console.WriteLine($"Retry #{args.AttemptNumber + 1} after {args.RetryDelay.TotalMilliseconds:F0}ms");
            return ValueTask.CompletedTask;
        }
    })
    .Build();

string payload = await pipeline.ExecuteAsync(async ct =>
{
    attempt++;
    if (attempt < 3)
        throw new HttpRequestException("503 Service Unavailable");
    await Task.Yield();
    return "200 OK (recovered)";
});

Console.WriteLine($"Final result: {payload} on attempt {attempt}");`,
          output: `Retry #1 after 24ms
Retry #2 after 47ms
Final result: 200 OK (recovered) on attempt 3`,
          breakdown: [
            {
              bn: "`UseJitter = true` প্রতিটি রিট্রাই ডিলেতে সামান্য র‍্যান্ডমনেস যোগ করে যাতে ১,০০০টি সার্ভার ঠিক একই মিলিসেকেন্ডে ডাউনস্ট্রিমে আঘাত না করে।",
              en: "`UseJitter = true` adds randomness to exponential delays so 1,000 pods do not retry in lockstep and create a secondary outage.",
            },
            {
              bn: "`AddStandardResilienceHandler()` ব্যবহার করলে এই রিট্রাইয়ের সাথে স্বয়ংক্রিয়ভাবে Circuit Breaker, Attempt Timeout এবং Total Request Timeout যুক্ত হয়ে যায়।",
              en: "On `IHttpClientBuilder`, `AddStandardResilienceHandler()` composes this exact Polly v8 retry strategy with Circuit Breaker, Attempt Timeout, and Total Request Timeout automatically.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "ক্যাশিং ও রেজিলিয়েন্স API কুইক চিটশিট",
          en: "Caching & Resilience API Cheat Sheet",
        },
        items: [
          {
            symbol: "HybridCache.GetOrCreateAsync",
            context: { bn: "L1 + L2 + Stampede Protection", en: "L1 + L2 + Stampede Protection" },
            meaning: {
              bn: "একই কী-এর কনকারেন্ট মিস কোয়ালেস করে, L1 র‍্যাম ও L2 Redis-এ ডেটা রাখে এবং ট্যাগ দিয়ে ইনভ্যালিডেশন দেয়।",
              en: "Coalesces concurrent misses per key, tiers L1 RAM over L2 Redis, and supports tag-based removal.",
            },
          },
          {
            symbol: "CacheOutput(policy)",
            context: { bn: "HTTP Response Caching", en: "HTTP Response Caching" },
            meaning: {
              bn: "পুরো HTTP রেসপন্স সার্ভার-সাইডে ক্যাশ করে; `IOutputCacheStore.EvictByTagAsync` দিয়ে তাৎক্ষণিক মুছা যায়।",
              en: "Caches full HTTP responses server-side; invalidate groups immediately via `IOutputCacheStore.EvictByTagAsync`.",
            },
          },
          {
            symbol: "AddTokenBucketLimiter",
            context: { bn: "Inbound Rate Limiting", en: "Inbound Rate Limiting" },
            meaning: {
              bn: "নিয়ন্ত্রিত বার্স্ট অ্যালাউ করে নির্দিষ্ট রেটে ট্র্যাফিক সীমিত করে; সীমা পেরোলে `429 Too Many Requests` দেয়।",
              en: "Allows bounded bursts while enforcing steady replenishment; rejects excess traffic with `429`.",
            },
          },
          {
            symbol: "AddStandardResilienceHandler",
            context: { bn: "Polly v8 / HttpClient", en: "Polly v8 / HttpClient" },
            meaning: {
              bn: "Total Timeout -> Retry (Jitter) -> Circuit Breaker -> Attempt Timeout পাইপলাইন এক লাইনে যুক্ত করে।",
              en: "Wires Total Timeout -> Retry (with Jitter) -> Circuit Breaker -> Attempt Timeout onto an `IHttpClientBuilder`.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "cache.GetOrCreateAsync(key, factory, tags: [\"catalog\"], cancellationToken: ct)",
          type: "ValueTask<T>",
          value: "L1 hit -> L2 hit -> single coalesced factory call",
          explanation: {
            bn: "প্রথমে L1 র‍্যামে খোঁজে (প্রায় জিরো-ল্যাটেন্সি), না পেলে L2 Redis-এ, তাও না পেলে লক করে মাত্র ১ বার ফ্যাক্টরি চালায়।",
            en: "Checks L1 in-memory first, falls back to L2 Redis, and executes the factory only once per key across concurrent misses.",
          },
        },
        {
          expr: "options.AddTokenBucketLimiter(\"api\", o => { o.TokenLimit = 20; o.TokensPerPeriod = 10; })",
          type: "RateLimiterOptions",
          value: "Max 20 burst, refills 10 tokens/period",
          explanation: {
            bn: "হঠাৎ ২০টি রিকোয়েস্ট এলে অ্যালাউ করবে, কিন্তু লাগাতার প্রতি পিরিয়ডে ১০টির বেশি ঢুকতে দেবে না।",
            en: "Admits a burst of up to 20 requests, then enforces a sustained throughput of 10 requests per replenishment period.",
          },
        },
        {
          expr: "builder.Services.AddHttpClient<T>().AddStandardResilienceHandler()",
          type: "IHttpStandardResiliencePipelineBuilder",
          value: "5-layer Polly v8 pipeline attached",
          explanation: {
            bn: "`HttpClientFactory` হ্যান্ডলার চেইনে রেজিলিয়েন্স পাইপলাইন বসায় যাতে ডিএনএস রোটেশন ও পুলিং ঠিক থাকে।",
            en: "Attaches the Polly v8 resilience pipeline directly to the `IHttpClientFactory` handler chain without breaking socket pooling.",
          },
        },
        {
          expr: "app.MapGet(\"/reports\", handler).WithRequestTimeout(\"FastRead\")",
          type: "RouteHandlerBuilder",
          value: "Cancels HttpContext.RequestAborted on expiry",
          explanation: {
            bn: "নির্ধারিত সময় পেরোলেই `CancellationToken` ক্যান্সেল হয় এবং হ্যান্ডলার `504 Gateway Timeout` (বা কাস্টম স্ট্যাটাস) রিটার্ন করে।",
            en: "Triggers `HttpContext.RequestAborted` when the deadline passes so cooperative async queries abort promptly.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "ক্যাশিং ও রেজিলিয়েন্স-এর ৩টি মারাত্মক প্রোডাকশন ফাঁদ",
        en: "3 Dangerous Production Traps in Caching & Resilience",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: Non-Idempotent `POST /payments`-এ blindly Retry চালু রাখা (Double Charge!)",
            en: "Trap 1: Enabling Automatic Retries on Non-Idempotent `POST /payments` (Double Charge!)",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `// DANGEROUS: Retrying a payment POST without an Idempotency-Key!
builder.Services.AddHttpClient<PaymentClient>(c => c.BaseAddress = new Uri("https://pay.internal"))
    .AddStandardResilienceHandler(); // Retries timeouts & 5xx on POST by default!`,
          errorOutput: `Attempt 1: POST /charges -> Charged $199, response timed out after 10s
Attempt 2: POST /charges -> Charged $199 AGAIN! Customer billed $398.`,
          correctCode: `// SAFE: Attach an Idempotency-Key per logical payment OR restrict retries to idempotent methods
builder.Services.AddHttpClient<PaymentClient>(c => c.BaseAddress = new Uri("https://pay.internal"))
    .AddStandardResilienceHandler(options =>
    {
        options.Retry.ShouldHandle = args => ValueTask.FromResult(
            args.Outcome.Result?.RequestMessage?.Method == HttpMethod.Get
            && HttpClientResiliencePredicates.IsTransient(args.Outcome));
    });`,
          explanation: {
            bn: "`AddStandardResilienceHandler()` ডিফল্টে যেকোনো HTTP মেথডে 5xx বা টাইমআউট পেলে রিট্রাই করে। পেমেন্ট, অর্ডার বা ইমেল পাঠানোর `POST` রিকোয়েস্টে সার্ভার যদি `Idempotency-Key` সাপোর্ট না করে, তবে রিট্রাই শুধুমাত্র আইডেমপোটেন্ট মেথড (`GET`/`HEAD`/`PUT`) বা আইডেমপোটেন্সি-সুরক্ষিত কলের মধ্যে সীমাবদ্ধ রাখো।",
            en: "Timeouts leave the server's state unknown. Only retry `POST` mutations when the downstream API enforces a client-supplied `Idempotency-Key`; otherwise restrict retries to idempotent operations.",
          },
        },
        {
          title: {
            bn: "Trap 2: ডেটাবেস কোয়েরিতে `CancellationToken` পাস না করায় `RequestTimeouts` অকার্যকর হওয়া",
            en: "Trap 2: Ignoring `CancellationToken` Makes `AddRequestTimeouts` Useless",
          },
          severity: "perf",
          lang: "csharp",
          incorrectCode: `app.MapGet("/slow-report", async (AppDbContext db) =>
{
    // BUG: CancellationToken not accepted or forwarded!
    var rows = await db.Orders.ToListAsync();
    return Results.Ok(rows);
}).WithRequestTimeout(TimeSpan.FromSeconds(2));`,
          errorOutput: `Client disconnected after 2s, but SQL query kept running for 45s holding DB locks & thread resources!`,
          correctCode: `app.MapGet("/slow-report", async (AppDbContext db, CancellationToken ct) =>
{
    // Cooperative cancellation aborts the SQL command as soon as timeout fires!
    var rows = await db.Orders.ToListAsync(ct);
    return Results.Ok(rows);
}).WithRequestTimeout(TimeSpan.FromSeconds(2));`,
          explanation: {
            bn: ".NET-এ টাইমআউট কখনোই জোর করে থ্রেড কিল (`Thread.Abort`) করে না—এটি কো-অপারেটিভ। তাই `CancellationToken ct` গ্রহণ করে প্রতিটি `ToListAsync(ct)` বা `GetAsync(url, ct)`-এ পাস করতেই হবে।",
            en: ".NET timeouts are cooperative—they signal `HttpContext.RequestAborted` rather than aborting threads. Always accept `CancellationToken ct` and forward it to every I/O call.",
          },
        },
        {
          title: {
            bn: "Trap 3: `UseOutputCache()`-কে `UseAuthentication()`/`UseCors()`-এর আগে বসিয়ে নিরাপত্তা ভাঙা",
            en: "Trap 3: Placing `UseOutputCache()` Before `UseCors()` or `UseAuthentication()`",
          },
          severity: "security",
          lang: "csharp",
          incorrectCode: `// BUG: OutputCache short-circuits BEFORE auth or CORS runs!
app.UseOutputCache();
app.UseCors();
app.UseAuthentication();
app.UseAuthorization();`,
          errorOutput: `CORS headers missing on cached responses; authenticated cache policies misbehave.`,
          correctCode: `// CORRECT: Rate limit -> CORS -> Auth -> Timeouts -> OutputCache
app.UseRateLimiter();
app.UseCors();
app.UseAuthentication();
app.UseAuthorization();
app.UseRequestTimeouts();
app.UseOutputCache();`,
          explanation: {
            bn: "ASP.NET Core ডকুমেন্টেশন অনুযায়ী `UseOutputCache()` অবশ্যই `UseCors()` এবং `UseRouting()`-এর পরে থাকতে হবে। আর পার্সোনালাইজড ইউজার ডেটা কখনোই শেয়ার্ড `OutputCache`-এ `VaryByValue` ছাড়া ক্যাশ করো না!",
            en: "`UseOutputCache()` must appear after `UseCors()` and `UseRouting()`, and never cache user-specific responses without explicit isolation (better yet, keep `OutputCache` for public/shared responses).",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "প্রোডাকশন আর্কিটেকচার: পাইপলাইন অর্ডার, ডিস্ট্রিবিউটেড রেট লিমিটিং ও TTL Jitter",
          en: "Production Architecture: Pipeline Order, Distributed Rate Limits & TTL Jitter",
        },
        intro: {
          bn: "একটি নোড থেকে ২০টি Kubernetes পডে স্কেল করলে ক্যাশিং ও রেজিলিয়েন্স কীভাবে আচরণ করে তা জানা সিনিয়র .NET ইঞ্জিনিয়ারদের অন্যতম প্রধান দক্ষতা।",
          en: "Scaling from 1 instance to 20 Kubernetes pods changes how caches and limiters behave. Here is what matters at fleet scale.",
        },
        blocks: [
          {
            title: {
              bn: "১. `AddStandardResilienceHandler()`-এর ভেতরের সঠিক এক্সিকিউশন অর্ডার",
              en: "1. Exact Execution Order Inside `AddStandardResilienceHandler()`",
            },
            body: {
              bn: "রিকোয়েস্ট বাইরে থেকে ভেতরে এভাবে প্রবাহিত হয়: `Rate Limiter` -> `Total Request Timeout` (ডিফল্ট 30s) -> `Retry` (ডিফল্ট 3 attempts, exponential backoff + jitter) -> `Circuit Breaker` (ডিফল্ট 10% failure ratio, min throughput 100) -> `Attempt Timeout` (ডিফল্ট 10s)। লক্ষ্য করো `Circuit Breaker` আছে `Retry`-এর **ভেতরে**—যাতে সার্কিট `Open` হলে প্রতিটি রিট্রাই `BrokenCircuitException` পেয়ে তাৎক্ষণিক থামে, ডাউনস্ট্রিমে কোনো প্যাকেট পাঠায় না!",
              en: "Calls flow outer-to-inner: `Rate Limiter` -> `Total Request Timeout` (default 30s) -> `Retry` (3 attempts, exponential + jitter) -> `Circuit Breaker` (10% failure ratio, 100 min throughput) -> `Attempt Timeout` (default 10s). Because the breaker sits **inside** retry, an open circuit fails fast instead of wasting network sockets.",
            },
            lang: "csharp",
            code: `// Customizing the standard pipeline for a fast internal microservice (SLA < 1.5s)
builder.Services.AddHttpClient("inventory")
    .AddStandardResilienceHandler(o =>
    {
        o.AttemptTimeout.Timeout = TimeSpan.FromMilliseconds(400);
        o.TotalRequestTimeout.Timeout = TimeSpan.FromMilliseconds(1500);
        o.Retry.MaxRetryAttempts = 2;
        o.Retry.Delay = TimeSpan.FromMilliseconds(100);
        o.Retry.UseJitter = true;
    });`,
          },
          {
            title: {
              bn: "২. L1+L2 ক্যাশ এক্সপায়ারেশন ও মাল্টি-পড রেট লিমিটিং",
              en: "2. Short L1 TTLs & Edge/Redis Rate Limiting at Multi-Pod Scale",
            },
            body: {
              bn: "`HybridCache`-এ L1 (`LocalCacheExpiration`) সবসময় L2 (`Expiration`)-এর চেয়ে ছোট রাখো (যেমন L1 = ১৫ সেকেন্ড, L2 = ৫ মিনিট), যাতে কোনো পডে ইনভ্যালিডেশন মেসেজ দেরিতে পৌঁছালেও স্টেল ডেটা বেশিক্ষণ না থাকে। আর ASP.NET Core-এর বিল্ট-ইন Rate Limiter ইন-মেমোরি (প্রতি পড আলাদা)—ফলে ১০টি পডে `100 req/min` আসলে ক্লাস্টার-ওয়াইড `1000 req/min` হয়; গ্লোবাল কোটার জন্য API Gateway (YARP/Envoy/Cloudflare) বা Redis-ব্যাকড লিমিটার ব্যবহার করো।",
              en: "Keep `LocalCacheExpiration` shorter than distributed `Expiration` so stale L1 entries expire quickly across pods. Also remember ASP.NET Core's built-in rate limiter is per-process: divide quotas by replica count or enforce global limits at your API gateway or Redis.",
            },
          },
        ],
        checklist: [
          {
            bn: "`IMemoryCache`-এ `SizeLimit` ও `AbsoluteExpiration` সেট করেছি; ডিস্ট্রিবিউটেড হট কী-তে `HybridCache` ব্যবহার করেছি।",
            en: "Bounded `IMemoryCache` with `SizeLimit` + `AbsoluteExpiration`, and used `HybridCache` for distributed stampede-safe caching.",
          },
          {
            bn: "Rate Limiter প্রতি ইউজার/IP পার্টিশন করে সেট করেছি এবং `429 Too Many Requests` রিটার্ন করছি।",
            en: "Partitioned rate limiters per user/tenant/IP and configured `429 Too Many Requests`.",
          },
          {
            bn: "প্রতিটি async DB/HTTP কলে `CancellationToken` ফরওয়ার্ড করেছি যাতে `AddRequestTimeouts` সত্যিই কাজ করে।",
            en: "Forwarded `CancellationToken` into all DB and HTTP calls so `AddRequestTimeouts` aborts runaway work.",
          },
          {
            bn: "নন-আইডেমপোটেন্ট `POST` এন্ডপয়েন্টে `Idempotency-Key` ছাড়া রিট্রাই নিষিদ্ধ করেছি।",
            en: "Disabled retries on non-idempotent `POST` endpoints unless protected by an `Idempotency-Key`.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: স্ট্যাম্পিড-নিরাপদ ক্যাটালগ + রেজিলিয়েন্ট প্রাইসিং কল",
          en: "Mini Challenge: Stampede-Safe Catalog Lookup + Resilient Pricing Client",
        },
        prompt: {
          bn: "একটি `GET /products/{id}` Minimal API কনফিগার করো যা: (১) `HybridCache.GetOrCreateAsync` ব্যবহার করে ৬০ সেকেন্ডের জন্য প্রোডাক্ট ক্যাশ করে (`tags: [\"products\"]`), (২) `AddFixedWindowLimiter` দিয়ে প্রতি ১০ সেকেন্ডে সর্বোচ্চ ৩০টি রিকোয়েস্ট সীমাবদ্ধ করে (`429`), এবং (৩) আউটবাউন্ড `CatalogClient`-এ `AddStandardResilienceHandler` বসিয়ে Attempt Timeout ১.৫ সেকেন্ড ও Total Timeout ৫ সেকেন্ড নির্ধারণ করে।",
          en: "Configure a `GET /products/{id}` Minimal API that: (1) caches results for 60s via `HybridCache.GetOrCreateAsync` with `tags: [\"products\"]`, (2) enforces `AddFixedWindowLimiter` (30 requests / 10s, returning `429`), and (3) attaches `AddStandardResilienceHandler` to `CatalogClient` with a 1.5s attempt timeout and 5s total timeout.",
        },
        hint: {
          bn: "`AddHybridCache()`, `AddRateLimiter(o => o.AddFixedWindowLimiter(...))`, এবং `AddHttpClient<CatalogClient>().AddStandardResilienceHandler(...)` রেজিস্টার করে `app.UseRateLimiter()` যোগ করো।",
          en: "Register `AddHybridCache()`, `AddRateLimiter(o => o.AddFixedWindowLimiter(...))`, and `AddHttpClient<CatalogClient>().AddStandardResilienceHandler(...)`, then enable `app.UseRateLimiter()`.",
        },
        lang: "csharp",
        sampleSolution: `using Microsoft.AspNetCore.RateLimiting;
using Microsoft.Extensions.Caching.Hybrid;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddHybridCache();
builder.Services.AddRateLimiter(o =>
{
    o.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
    o.AddFixedWindowLimiter("catalog-limit", opt =>
    {
        opt.PermitLimit = 30;
        opt.Window = TimeSpan.FromSeconds(10);
        opt.QueueLimit = 0;
    });
});

builder.Services.AddHttpClient<CatalogClient>(c => c.BaseAddress = new Uri("https://catalog.internal"))
    .AddStandardResilienceHandler(o =>
    {
        o.AttemptTimeout.Timeout = TimeSpan.FromMilliseconds(1500);
        o.TotalRequestTimeout.Timeout = TimeSpan.FromSeconds(5);
    });

var app = builder.Build();
app.UseRateLimiter();

app.MapGet("/products/{id}", async (string id, HybridCache cache, CatalogClient client, CancellationToken ct) =>
{
    var options = new HybridCacheEntryOptions { Expiration = TimeSpan.FromSeconds(60) };
    var product = await cache.GetOrCreateAsync(
        $"product:{id}",
        async cancel => await client.GetProductAsync(id, cancel),
        options,
        tags: ["products"],
        cancellationToken: ct);

    return Results.Ok(product);
}).RequireRateLimiting("catalog-limit");

app.Run();

public sealed record ProductDto(string Id, string Name, decimal Price);
public sealed class CatalogClient(HttpClient http)
{
    public Task<ProductDto?> GetProductAsync(string id, CancellationToken ct) =>
        http.GetFromJsonAsync<ProductDto>($"/items/{id}", ct);
}`,
      },
      nextBridge: {
        text: {
          bn: "তুমি এখন তোমার HTTP API-কে ক্যাশিং, রেট লিমিটিং আর Polly v8 দিয়ে দুর্ভেদ্য বানাতে পারো। **কিন্তু যখন কোনো কাজ HTTP রিকোয়েস্টের বাইরে ব্যাকগ্রাউন্ডে চালাতে হবে, ব্রাউজারে রিয়েল-টাইম লাইভ আপডেট পুশ করতে হবে, বা মাইক্রোসার্ভিসগুলোর মধ্যে সুপার-ফাস্ট বাইনারি RPC করতে হবে—তখন কী করবে?** চলো শিখি `BackgroundService`, **SignalR**, এবং **gRPC**!",
          en: "Your HTTP APIs can now withstand traffic spikes and downstream failures. **What about work that runs outside HTTP requests, live real-time push to browsers, and ultra-fast binary microservice RPC?** Next up: `BackgroundService`, **SignalR**, and **gRPC**!",
        },
        nextSlug: "dotnet-background-signalr-grpc",
        nextTitle: {
          bn: "BackgroundService, SignalR রিয়েল-টাইম ও gRPC",
          en: "BackgroundService, Real-Time SignalR & gRPC",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 23: BackgroundService, Real-Time SignalR & gRPC
  // =========================================================================
  {
    slug: "dotnet-background-signalr-grpc",
    stageId: 1,
    order: 23,
    csharpCurriculumTier: 3,
    codeMode: "csharp-only",
    title: {
      bn: "BackgroundService, SignalR রিয়েল-টাইম হাব ও gRPC (HTTP/2 + Protobuf)",
      en: "BackgroundService, Real-Time SignalR Hubs & gRPC (HTTP/2 + Protobuf)",
    },
    shortTitle: {
      bn: "Workers, SignalR & gRPC",
      en: "Workers, SignalR & gRPC",
    },
    summary: {
      bn: "`PeriodicTimer`, **`IServiceScopeFactory`** (no captive `DbContext`!) এবং গ্রেসফুল `stoppingToken` শাটডাউনসহ **`BackgroundService`**, টাইপড `Hub<IClient>` ও Redis ব্যাকপ্লেনসহ **SignalR** WebSocket রিয়েল-টাইম পুশ, এবং ইন্টারনাল মাইক্রোসার্ভিসের জন্য **gRPC** (HTTP/2 + Protobuf) গভীরভাবে শেখো।",
      en: "Build safe `BackgroundService` workers with `PeriodicTimer`, `IServiceScopeFactory` (zero captive `DbContext` bugs), and graceful `stoppingToken` shutdown; push real-time events via strongly-typed SignalR `Hub<IClient>` + Redis backplane; and run high-speed internal RPC with gRPC over HTTP/2 + Protobuf.",
    },
    readMinutes: 19,
    difficulty: "Advanced",
    prerequisites: ["dotnet-caching-resilience-polly"],
    whyItMatters: {
      bn: "আধুনিক ব্যাকএন্ড শুধু REST request/response নয়। ইমেল/ইনভয়েস কিউ প্রসেস করতে হয় ব্যাকগ্রাউন্ড ওয়ার্কারে, অর্ডার ট্র্যাকিং বা চ্যাট পাঠাতে হয় SignalR WebSocket-এ, আর ইন্টারনাল সার্ভিসগুলোর মধ্যে মিলিসেকেন্ড-স্তরের টাইপ-সেফ যোগাযোগ করতে হয় gRPC দিয়ে। ASP.NET Core এই তিনটিকেই একই Kestrel হোস্টে নেটিভলি চালায়।",
      en: "Modern backends go far beyond REST request/response. Background workers drain queues and run schedules, SignalR pushes live updates over WebSockets, and gRPC connects internal microservices with strict Protobuf schemas over HTTP/2—and ASP.NET Core hosts all three natively on Kestrel.",
    },
    mentalModel: {
      heading: {
        bn: "একই ASP.NET Core হোস্টে ৩টি যোগাযোগ প্যাটার্ন: Async Worker (Pull), SignalR (Server Push), এবং gRPC (Fast Binary RPC)",
        en: "Three Communication Patterns on One ASP.NET Core Host: Async Worker, SignalR Push & gRPC Binary RPC",
      },
      paragraphs: [
        {
          bn: "**১. `BackgroundService` (`IHostedService`):** এটি অ্যাপ চালু হওয়ার সাথে সাথে ব্যাকগ্রাউন্ডে শুরু হয় এবং `Singleton` লাইফটাইমে বাঁচে। তাই এর ভেতরে কখনোই সরাসরি Scoped সার্ভিস (যেমন `AppDbContext`) কনস্ট্রাক্টরে ইনজেক্ট করা যাবে না! প্রতিটি টিক বা জবের জন্য `IServiceScopeFactory.CreateAsyncScope()` দিয়ে নতুন স্কোপ খুলে কাজ শেষে ডিসপোজ করতে হবে। সময়ের ব্যবধানে কাজ চালাতে `PeriodicTimer` হলো সেরা—এটি আগের টিক শেষ না হলে ওভারল্যাপ করে না এবং `stoppingToken` ক্যান্সেল হলেই পরিষ্কারভাবে থামে।",
          en: "**1. `BackgroundService` (`IHostedService`):** Hosted services start with the host and live as **singletons**. Never inject a scoped `DbContext` into their constructor—instead, inject `IServiceScopeFactory` and open a fresh `CreateAsyncScope()` per tick or job. Use `PeriodicTimer` for scheduled loops: it avoids overlapping callbacks, has no thread-pool timer drift surprises, and exits cleanly when `stoppingToken` fires.",
        },
        {
          bn: "**২. SignalR (রিয়েল-টাইম WebSocket হাব):** ব্রাউজার বারবার পোলিং (`setInterval`) না করে একটি স্থায়ী WebSocket (প্রয়োজনে Server-Sent Events / Long Polling ফলব্যাক) কানেকশন ধরে রাখে। সার্ভার `Hub<IClient>` ইন্টারফেস দিয়ে কম্পাইল-টাইম টাইপ-সেফ মেথড কল করে নির্দিষ্ট ইউজার বা **Group**-এ (`Clients.Group(\"order:42\")`) মেসেজ পুশ করতে পারে। একাধিক সার্ভারের মধ্যে মেসেজ সিঙ্ক করতে **Redis Backplane** (`AddStackExchangeRedis`) যোগ করা হয়।",
          en: "**2. SignalR (Real-Time WebSocket Hubs):** Rather than clients polling every second, SignalR maintains a persistent WebSocket connection (falling back to SSE or Long Polling automatically). Strongly-typed `Hub<IClient>` gives compile-time safety when broadcasting to callers, users, or **Groups** (`Clients.Group(\"order:42\")`). When scaling horizontally across multiple servers, attach a **Redis Backplane** (`AddStackExchangeRedis`) so every pod relays group messages.",
        },
        {
          bn: "**৩. gRPC (HTTP/2 + Protocol Buffers):** দুটি ইন্টারনাল মাইক্রোসার্ভিসের মধ্যে JSON টেক্সট পার্স করা ওভারহেড তৈরি করে। gRPC-তে তুমি একটি `.proto` কন্ট্রাক্ট ফাইল লেখো; `Grpc.Tools` বিল্ডের সময়ই C# সার্ভার বেস ক্লাস এবং টাইপড ক্লায়েন্ট কোড জেনারেট করে দেয়। পেলোড যায় কমপ্যাক্ট **Protobuf বাইনারি** ফরম্যাটে এবং একটি মাত্র **HTTP/2** টিসিপি কানেকশনে শত শত রিকোয়েস্ট মাল্টিপ্লেক্স হয়—সাথে ইউনিয়ারি ও সার্ভার/বাই-ডাইরেকশনাল স্ট্রিমিং সাপোর্ট!",
          en: "**3. gRPC (HTTP/2 + Protocol Buffers):** Between internal microservices, verbose JSON parsing wastes CPU and bandwidth. With gRPC, you author a `.proto` contract and `Grpc.Tools` generates strongly-typed server base classes and clients at build time. Messages serialize into compact **Protobuf binary** frames multiplexed over a single **HTTP/2** connection with built-in unary and streaming RPC.",
        },
      ],
      analogy: {
        bn: "`BackgroundService` হলো রেস্তোরাঁর পেছনের বেকার যে প্রতি ১০ মিনিটে ওভেন চেক করে; **SignalR** হলো টেবিলের বেল যা খাবার রেডি হলেই সরাসরি গেস্টকে জানিয়ে দেয়; আর **gRPC** হলো রান্নাঘর ও স্টোররুমের মধ্যে হাই-স্পিড ইন্টারকম যেখানে কোড-ওয়ার্ডে মুহূর্তেই অর্ডার আদান-প্রদান হয়!",
        en: "`BackgroundService` is the night-shift baker running scheduled batches, **SignalR** is the restaurant pager buzzing the guest the instant food is ready, and **gRPC** is the high-speed intercom between kitchen stations using compact shorthand codes.",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: তুমি তোমার ASP.NET Core অ্যাপের ২টি রেপ্লিকা (Server A ও Server B) লোড ব্যালান্সারের পেছনে চালাচ্ছো—কোনো Redis Backplane ছাড়া। ইউজার ১ WebSocket দিয়ে যুক্ত Server A-তে, আর ইউজার ২ যুক্ত Server B-তে (দুজনই `room:alpha` গ্রুপে)। Server A-এর একটি REST এন্ডপয়েন্ট `hubContext.Clients.Group(\"room:alpha\").Notify(\"New bid!\")` কল করলে ইউজার ২ কি মেসেজটি পাবে?",
        en: "Predict first: you deploy 2 replicas (Server A and Server B) behind a load balancer **without** a SignalR Redis backplane. User 1 connects to Server A and User 2 connects to Server B (both in `room:alpha`). When an HTTP endpoint on Server A calls `hubContext.Clients.Group(\"room:alpha\").Notify(\"New bid!\")`, will User 2 receive it?",
      },
      answer: {
        bn: "**না! ইউজার ২ কিছুই পাবে না!** কারণ ব্যাকপ্লেন ছাড়া প্রতিটি সার্ভার কেবল নিজের র‍্যামে থাকা কানেকশনগুলোকেই চেনে। `AddSignalR().AddStackExchangeRedis(...)` যোগ করলে Server A ইভেন্টটি Redis Pub/Sub-এ পাঠায় এবং Server B তা শুনে ইউজার ২-এর WebSocket-এ ডেলিভার করে!",
        en: "**No—User 2 receives nothing!** Without a backplane, each server only knows about sockets held in its own memory. Adding `AddSignalR().AddStackExchangeRedis(...)` publishes the group event over Redis Pub/Sub so Server B delivers it to User 2.",
      },
    },
    visualizerId: "dotnet-pipeline",
    visualizerIntro: {
      bn: "ASP.NET Core হোস্ট পাইপলাইন ভিজ্যুয়ালাইজারে রিকোয়েস্ট ফ্লো দেখো—খেয়াল করো কীভাবে একই Kestrel ইঞ্জিন HTTP/1.1 REST, WebSocket SignalR হাব এবং HTTP/2 gRPC এন্ডপয়েন্ট একসাথে রাউট করে।",
      en: "Inspect the ASP.NET Core pipeline visualizer below to see how one Kestrel host routes HTTP endpoints, SignalR WebSocket hubs, and HTTP/2 gRPC services side by side.",
    },
    codeExample: {
      title: {
        bn: "সম্পূর্ণ .NET 8/9 হোস্ট: `PeriodicTimer` + `IServiceScopeFactory` ওয়ার্কার, টাইপড SignalR `Hub<IClient>` ও gRPC সার্ভিস",
        en: "Complete .NET 8/9 Host: `PeriodicTimer` + `IServiceScopeFactory` Worker, Typed SignalR `Hub<IClient>` & gRPC Endpoint",
      },
      description: {
        bn: "একটি রিয়েল-ওয়ার্ল্ড অর্ডার ট্র্যাকিং ব্যাকএন্ড যেখানে ব্যাকগ্রাউন্ড ওয়ার্কার `IServiceScopeFactory` দিয়ে স্কোপড রিপোজিটরি পড়ে, টাইপড `IHubContext<OrderHub, IOrderClient>` দিয়ে লাইভ আপডেট পাঠায়, এবং `MapGrpcService` রেজিস্টার করে।",
        en: "A cohesive order-tracking backend combining a scope-safe `PeriodicTimer` worker, strongly-typed SignalR `Hub<IOrderClient>` group notifications, and gRPC endpoint mapping.",
      },
      c: {
        code: `// This lesson focuses on ASP.NET Core BackgroundService, SignalR hubs, and gRPC.
// In C, equivalent features require POSIX threads, libwebsockets, and grpc-c/protobuf-c.
#include <stdio.h>
int main(void) {
    printf("Open the C# tab for the full ASP.NET Core worker, SignalR, and gRPC example.\\n");
    return 0;
}`,
        note: {
          bn: "এই লেসনটি ASP.NET Core-কেন্দ্রিক (`csharp-only` মোডে C ট্যাব লুকানো থাকে)।",
          en: "This lesson is ASP.NET Core-focused (hidden under `csharp-only` mode).",
        },
        runCmd: "gcc note.c -o note && ./note",
      },
      rust: {
        code: `// This lesson focuses on ASP.NET Core BackgroundService, SignalR hubs, and gRPC.
// In Rust, tokio::time::interval, axum WebSockets, and tonic (gRPC) serve comparable roles.
fn main() {
    println!("Open the C# tab for the full ASP.NET Core worker, SignalR, and gRPC example.");
}`,
        note: {
          bn: "এই লেসনটি ASP.NET Core-কেন্দ্রিক (`csharp-only` মোডে Rust ট্যাব লুকানো থাকে)।",
          en: "This lesson is ASP.NET Core-focused (hidden under `csharp-only` mode).",
        },
        runCmd: "rustc note.rs && ./note",
      },
      csharp: {
        code: `using Microsoft.AspNetCore.SignalR;

var builder = WebApplication.CreateBuilder(args);

// Scoped service (like EF Core DbContext) — MUST be resolved per worker tick!
builder.Services.AddScoped<IOrderRepository, InMemoryOrderRepository>();

// SignalR (for multi-instance scale, chain: .AddStackExchangeRedis(connString))
builder.Services.AddSignalR();

// gRPC server support (requires Grpc.AspNetCore + .proto generated service)
// builder.Services.AddGrpc();

// Background worker with graceful shutdown
builder.Services.AddHostedService<OrderDispatchWorker>();

var app = builder.Build();

app.MapHub<OrderHub>("/hubs/orders");
// app.MapGrpcService<InventoryGrpcService>();

app.MapGet("/", () => "Worker + SignalR Hub ready at /hubs/orders");
app.Run();

// 1. Strongly-typed SignalR client contract (no magic method-name strings!)
public interface IOrderClient
{
    Task OrderStatusChanged(string orderId, string status, DateTimeOffset updatedAt);
}

public sealed class OrderHub : Hub<IOrderClient>
{
    public Task JoinOrderGroup(string orderId) =>
        Groups.AddToGroupAsync(Context.ConnectionId, $"order:{orderId}");

    public Task LeaveOrderGroup(string orderId) =>
        Groups.RemoveFromGroupAsync(Context.ConnectionId, $"order:{orderId}");
}

// 2. Scope-safe BackgroundService with PeriodicTimer & graceful stoppingToken
public sealed class OrderDispatchWorker(
    IServiceScopeFactory scopeFactory,
    IHubContext<OrderHub, IOrderClient> hubContext,
    ILogger<OrderDispatchWorker> logger) : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        using var timer = new PeriodicTimer(TimeSpan.FromSeconds(5));
        logger.LogInformation("OrderDispatchWorker started.");

        try
        {
            while (await timer.WaitForNextTickAsync(stoppingToken))
            {
                await using var scope = scopeFactory.CreateAsyncScope();
                var repo = scope.ServiceProvider.GetRequiredService<IOrderRepository>();

                foreach (var orderId in await repo.ClaimPendingOrdersAsync(stoppingToken))
                {
                    await hubContext.Clients
                        .Group($"order:{orderId}")
                        .OrderStatusChanged(orderId, "Dispatched", DateTimeOffset.UtcNow);
                }
            }
        }
        catch (OperationCanceledException) when (stoppingToken.IsCancellationRequested)
        {
            logger.LogInformation("OrderDispatchWorker shutting down gracefully.");
        }
    }
}

public interface IOrderRepository
{
    Task<IReadOnlyList<string>> ClaimPendingOrdersAsync(CancellationToken ct);
}

public sealed class InMemoryOrderRepository : IOrderRepository
{
    public Task<IReadOnlyList<string>> ClaimPendingOrdersAsync(CancellationToken ct) =>
        Task.FromResult<IReadOnlyList<string>>(["ORD-1001", "ORD-1002"]);
}`,
        note: {
          bn: "খেয়াল করো: `OrderDispatchWorker` সরাসরি `IOrderRepository` ইনজেক্ট করেনি—`IServiceScopeFactory` দিয়ে প্রতি টিকে `CreateAsyncScope()` করেছে, এবং `IHubContext<OrderHub, IOrderClient>` ব্যবহার করে টাইপ-সেফ পুশ পাঠিয়েছে।",
          en: "Notice `OrderDispatchWorker` injects `IServiceScopeFactory` (not the scoped repository directly), uses `PeriodicTimer` to prevent tick overlap, and broadcasts via strongly-typed `IHubContext<OrderHub, IOrderClient>`.",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "`BackgroundService` হলো Singleton — তাই সবসময় `IServiceScopeFactory` ব্যবহার করো", en: "`BackgroundService` is a singleton — always create a scope via `IServiceScopeFactory`" },
        detail: {
          bn: "`DbContext` বা যেকোনো Scoped সার্ভিস সরাসরি ওয়ার্কারে ইনজেক্ট করলে স্টার্টআপে ক্র্যাশ বা ডেটা করাপশন হয়; প্রতি ইটারেশনে `await using var scope = scopeFactory.CreateAsyncScope()` খোলো।",
          en: "Injecting `DbContext` directly causes DI scope validation failures or corrupted change tracking. Open a fresh `AsyncServiceScope` per tick or message.",
        },
      },
      {
        title: { bn: "`PeriodicTimer` + `stoppingToken` = ড্রিফট-মুক্ত, গ্রেসফুল ব্যাকগ্রাউন্ড লুপ", en: "`PeriodicTimer` + `stoppingToken` = overlap-free, graceful background loops" },
        detail: {
          bn: "`PeriodicTimer.WaitForNextTickAsync(stoppingToken)` কখনো ওভারল্যাপিং কলব্যাক চালায় না এবং শাটডাউনের সময় `OperationCanceledException` দিয়ে পরিষ্কারভাবে বের হয়ে আসে।",
          en: "`PeriodicTimer` awaits each tick asynchronously without overlapping work and terminates cleanly when Kubernetes sends `SIGTERM`.",
        },
      },
      {
        title: { bn: "টাইপড SignalR `Hub<IClient>` + মাল্টি-ইন্সট্যান্সের জন্য Redis Backplane", en: "Strongly-typed SignalR `Hub<IClient>` + Redis Backplane for scale-out" },
        detail: {
          bn: "`Hub<IClient>` স্ট্রিং টাইপো দূর করে; আর ২+ সার্ভার থাকলে `AddStackExchangeRedis` ছাড়া অন্য সার্ভারের ক্লায়েন্টরা গ্রুপ ব্রডকাস্ট পাবে না।",
          en: "`Hub<IClient>` eliminates magic string typos, while a Redis backplane (or Azure SignalR Service) is mandatory once you run more than one instance.",
        },
      },
      {
        title: { bn: "ইন্টারনাল মাইক্রোসার্ভিস RPC-তে gRPC (HTTP/2 + Protobuf) জয়ী", en: "gRPC (HTTP/2 + Protobuf) shines for internal microservice RPC" },
        detail: {
          bn: "পাবলিক ব্রাউজার API-তে REST/JSON সহজ, কিন্তু সার্ভিস-টু-সার্ভিস হাই-থ্রুপুট যোগাযোগে gRPC-র স্ট্রিক্ট `.proto` কন্ট্রাক্ট, কমপ্যাক্ট বাইনারি ও HTTP/2 স্ট্রিমিং অনেক দ্রুত।",
          en: "Keep public web APIs on REST/JSON, and use gRPC for strict schema-first, low-latency, multiplexed binary calls between internal services.",
        },
      },
    ],
    tradeoffs: [],
    quiz: [
      {
        id: "dn-bg-q1",
        question: {
          bn: "একটি `BackgroundService`-এর কনস্ট্রাক্টরে সরাসরি `AppDbContext` (Scoped) ইনজেক্ট করলে ASP.NET Core-এ কী ঘটে?",
          en: "What happens if you inject a scoped `AppDbContext` directly into a `BackgroundService` constructor?",
        },
        options: [
          { bn: "প্রতি টিকে স্বয়ংক্রিয়ভাবে নতুন `DbContext` তৈরি হয়", en: "ASP.NET Core automatically creates a fresh `DbContext` on each loop tick" },
          { bn: "স্টার্টআপে `InvalidOperationException` (Cannot consume scoped service from singleton) ছুড়ে দেয়—অথবা স্কোপ ভ্যালিডেশন বন্ধ থাকলে **captive `DbContext`** তৈরি হয়ে মেমোরি লিক ও থ্রেড-সেফটি বিপর্যয় ঘটায়", en: "DI throws `InvalidOperationException` (cannot consume scoped service from singleton)—or, with validation off, creates a **captive `DbContext`** leaking memory and breaking thread safety" },
          { bn: "`DbContext` স্বয়ংক্রিয়ভাবে `Transient` হয়ে যায়", en: "`DbContext` is silently promoted to `Transient`" },
          { bn: "কম্পাইল টাইমে সিনট্যাক্স এরর হয়", en: "The C# compiler rejects it with a syntax error" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "`AddHostedService<T>()` ওয়ার্কারকে Singleton হিসেবে রেজিস্টার করে। তাই `IServiceScopeFactory` ইনজেক্ট করে প্রতি জবে `await using var scope = scopeFactory.CreateAsyncScope();` দিয়ে Scoped `AppDbContext` নেওয়া বাধ্যতামূলক।",
          en: "`BackgroundService` is a singleton, while `DbContext` is scoped and not thread-safe. Always resolve `DbContext` inside a short-lived `IServiceScopeFactory.CreateAsyncScope()`.",
        },
      },
      {
        id: "dn-bg-q2",
        question: {
          bn: "ব্যাকগ্রাউন্ড ওয়ার্কারে পর্যায়ক্রমিক কাজের জন্য পুরনো `System.Threading.Timer`-এর বদলে `.NET 6+` **`PeriodicTimer`** কেন বেশি নিরাপদ?",
          en: "Why is `.NET 6+` **`PeriodicTimer`** preferred over `System.Threading.Timer` inside a `BackgroundService`?",
        },
        options: [
          { bn: "`PeriodicTimer` `async/await` নেটিভলি সাপোর্ট করে, আগের টিকের কাজ শেষ না হওয়া পর্যন্ত নতুন কলব্যাক ওভারল্যাপ করে না, এবং `CancellationToken` দিয়ে পরিষ্কারভাবে থামে", en: "`PeriodicTimer` is natively `async/await`, guarantees no overlapping concurrent callbacks if a tick runs long, and honors `CancellationToken` cleanly" },
          { bn: "`PeriodicTimer` আলাদা ডেটাবেস প্রসেস তৈরি করে", en: "`PeriodicTimer` spawns an external database worker process" },
          { bn: "`PeriodicTimer` কোনো মেমোরি ব্যবহার করে না বলে ডিসপোজ করতে হয় না", en: "`PeriodicTimer` never needs disposal" },
          { bn: "`PeriodicTimer` শুধুমাত্র Windows সার্ভারে কাজ করে", en: "`PeriodicTimer` only works on Windows" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "`System.Threading.Timer` থ্রেডপুলে সিঙ্ক্রোনাস কলব্যাক ছোড়ে—ফলে আগের কাজ শেষ না হলেই পরের টিক ঢুকে রেস কন্ডিশন ঘটায়। `PeriodicTimer` সম্পূর্ণ অ্যাসিঙ্ক ও নন-ওভারল্যাপিং (তবে `using var timer` দিয়ে ডিসপোজ অবশ্যই করতে হবে)।",
          en: "`System.Threading.Timer` fires overlapping ThreadPool callbacks if work exceeds the interval. `PeriodicTimer` is pull-based (`await WaitForNextTickAsync`), async-first, and strictly non-overlapping.",
        },
      },
      {
        id: "dn-bg-q3",
        question: {
          bn: "SignalR `Hub` ক্লাসের একটি প্রাইভেট ফিল্ড `private int _count;` রাখলে এবং প্রতিটি ক্লায়েন্ট কল শেষে তা বাড়ালে কী হবে?",
          en: "What happens if you store state in an instance field like `private int _count;` inside a SignalR `Hub` class?",
        },
        options: [
          { bn: "সব ক্লায়েন্টের জন্য কাউন্টারটি শেয়ার হয়ে বাড়তে থাকবে", en: "The counter persists and increments across all client invocations" },
          { bn: "`Hub` ইনস্ট্যান্স **প্রতিটি হাব মেথড ইনভোকেশনে নতুন করে তৈরি ও ডিসপোজ হয়** (transient)—ফলে ইনস্ট্যান্স ফিল্ডে রাখা ডেটা পরের কলেই হারিয়ে যাবে!", en: "`Hub` instances are **transient per invocation**—any instance field state is lost immediately on the next hub call!" },
          { bn: "SignalR এটিকে স্বয়ংক্রিয়ভাবে Redis-এ সেভ করে", en: "SignalR automatically persists hub fields to Redis" },
          { bn: "এটি সিঙ্গলটন হওয়ায় কখনো রিসেট হয় না", en: "Hubs are singletons so the field never resets" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "ASP.NET Core প্রতিবার কোনো হাব মেথড কল হলে একটি নতুন `Hub` অবজেক্ট তৈরি করে। শেয়ার্ড স্টেট রাখতে চাইলে আলাদা Singleton সার্ভিস, Redis, বা ডেটাবেস ব্যবহার করো।",
          en: "SignalR creates a new `Hub` instance for every method invocation. Store shared connection or room state in an external store (Redis/DB) or a thread-safe singleton service.",
        },
      },
      {
        id: "dn-bg-q4",
        question: {
          bn: "৩টি ASP.NET Core পড লোড ব্যালান্সারের পেছনে চলছে। SignalR `Clients.Group(\"room-1\")` ব্রডকাস্ট যেন ৩টি পডে যুক্ত সব ক্লায়েন্টই পায়, সেজন্য কী প্রয়োজন?",
          en: "You run 3 ASP.NET Core pods behind a load balancer. What is required so SignalR `Clients.Group(\"room-1\")` reaches clients connected to all 3 pods?",
        },
        options: [
          { bn: "শুধু `app.UseResponseCompression()` যোগ করা", en: "Adding `app.UseResponseCompression()`" },
          { bn: "একটি শেয়ার্ড ব্যাকপ্লেন—যেমন `AddSignalR().AddStackExchangeRedis(...)` (অথবা Azure SignalR Service) এবং লোড ব্যালান্সারে sticky sessions (যদি WebSocket-এর বাইরে ফলব্যাক লাগে)", en: "A shared backplane such as `AddSignalR().AddStackExchangeRedis(...)` (or Azure SignalR Service), plus sticky sessions if non-WebSocket fallbacks are enabled" },
          { bn: "`Hub` ক্লাসটিকে `static` করা", en: "Marking the `Hub` class `static`" },
          { bn: "`BackgroundService` বন্ধ রাখা", en: "Disabling all `BackgroundService` instances" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Redis Backplane প্রতিটি সার্ভারের হাব মেসেজ Pub/Sub-এর মাধ্যমে অন্য সব সার্ভারে পৌঁছে দেয় যাতে প্রতিটি সার্ভার নিজের কানেক্টেড ক্লায়েন্টদের কাছে মেসেজটি পাঠাতে পারে।",
          en: "The Redis backplane forwards hub broadcasts over Redis Pub/Sub to every replica so each pod pushes to its locally connected sockets.",
        },
      },
      {
        id: "dn-bg-q5",
        question: {
          bn: "ইন্টারনাল মাইক্রোসার্ভিস-টু-মাইক্রোসার্ভিস যোগাযোগে JSON/HTTP 1.1-এর তুলনায় **gRPC** কেন সাধারণত বেশি দ্রুত ও কম ব্যান্ডউইথ খরচ করে?",
          en: "Why is **gRPC** typically faster and leaner on bandwidth than JSON over HTTP/1.1 for internal microservice-to-microservice calls?",
        },
        options: [
          { bn: "কারণ gRPC এনক্রিপশন (TLS) ব্যবহার করে না", en: "Because gRPC disables TLS encryption" },
          { bn: "কারণ এটি টেক্সট JSON-এর বদলে কমপ্যাক্ট **Protobuf বাইনারি সেরিয়ালাইজেশন** এবং একটিমাত্র **HTTP/2** কানেকশনে মাল্টিপ্লেক্সিং ও হেডার কম্প্রেশন ব্যবহার করে", en: "Because it uses compact **Protobuf binary serialization** from a `.proto` contract and multiplexes concurrent streams with header compression over **HTTP/2**" },
          { bn: "কারণ gRPC সরাসরি TCP বাইপাস করে", en: "Because gRPC bypasses TCP entirely" },
          { bn: "কারণ gRPC ডেটাবেস ছাড়াই ডেটা স্টোর করে", en: "Because gRPC stores data without a database" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Protobuf ফিল্ড নাম নয় বরং ছোট ফিল্ড ট্যাগ নম্বর বাইনারিতে পাঠায়, ফলে পেলোড ছোট ও পার্সিং দ্রুত হয়; আর HTTP/2 একটি কানেকশনেই বহু প্যারালাল কল ও স্ট্রিমিং চালায়।",
          en: "Protobuf encodes numeric field tags in binary instead of repeated JSON property names, while HTTP/2 multiplexes concurrent RPCs over a single persistent connection.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Background tasks with hosted services in ASP.NET Core",
        author: "Microsoft Learn",
        section: { bn: "`BackgroundService`, `IServiceScopeFactory` & `PeriodicTimer`", en: "`BackgroundService`, `IServiceScopeFactory` & `PeriodicTimer`" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/aspnet/core/fundamentals/host/hosted-services",
      },
      {
        title: "Introduction to ASP.NET Core SignalR",
        author: "Microsoft Learn",
        section: { bn: "Strongly-typed hubs, groups & Redis backplane scaling", en: "Strongly-typed hubs, groups & Redis backplane scaling" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/aspnet/core/signalr/introduction",
      },
      {
        title: "Redis backplane for ASP.NET Core SignalR",
        author: "Microsoft Learn",
        section: { bn: "Scaling SignalR across multiple server instances", en: "Scaling SignalR across multiple server instances" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/aspnet/core/signalr/redis-backplane",
      },
      {
        title: "Overview for gRPC on .NET",
        author: "Microsoft Learn",
        section: { bn: "`.proto` contracts, HTTP/2 services & generated C# clients", en: "`.proto` contracts, HTTP/2 services & generated C# clients" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/aspnet/core/grpc/",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "ব্যাকগ্রাউন্ড ওয়ার্কার, SignalR ও gRPC-এর ৫টি ভিত্তি",
          en: "5 Foundations of Workers, SignalR & gRPC",
        },
        intro: {
          bn: "HTTP request/response-এর বাইরে বেরিয়ে রিয়েল-টাইম ও অ্যাসিঙ্ক সিস্টেম বানাতে এই ৫টি টার্ম তোমার নখদর্পণে থাকা দরকার।",
          en: "Step beyond plain request/response APIs by mastering these five building blocks of asynchronous and real-time .NET systems.",
        },
        terms: [
          {
            term: "BackgroundService / IHostedService",
            meaning: {
              bn: "হোস্ট স্টার্ট হলে শুরু হওয়া এবং শাটডাউনে `stoppingToken` পাওয়া দীর্ঘ-মেয়াদি Singleton ব্যাকগ্রাউন্ড টাস্ক।",
              en: "Long-running singleton background worker started with the ASP.NET Core host and notified via `stoppingToken` on shutdown.",
            },
          },
          {
            term: "PeriodicTimer",
            meaning: {
              bn: "আধুনিক অ্যাসিঙ্ক টাইমার যা আগের টিক শেষ না হওয়া পর্যন্ত পরের টিক শুরু করে না এবং ক্যান্সেলেশন সাপোর্ট করে।",
              en: "Modern async timer that never overlaps ticks and stops cleanly on `CancellationToken` cancellation.",
            },
          },
          {
            term: "IServiceScopeFactory",
            meaning: {
              bn: "Singleton ওয়ার্কারের ভেতর থেকে প্রতি কাজের জন্য নিরাপদে নতুন DI স্কোপ (`DbContext` ইত্যাদির জন্য) তৈরির ফ্যাক্টরি।",
              en: "Factory injected into singletons to create fresh short-lived DI scopes for scoped services like `DbContext`.",
            },
          },
          {
            term: "SignalR Backplane",
            meaning: {
              bn: "Redis Pub/Sub-এর মতো মেসেজ বাস যা একাধিক সার্ভারের মধ্যে SignalR ব্রডকাস্ট রিলে করে।",
              en: "Message broker (e.g., Redis Pub/Sub) that relays SignalR group and broadcast messages across all server replicas.",
            },
          },
          {
            term: "gRPC (HTTP/2 + Protobuf)",
            meaning: {
              bn: "`.proto` স্কিমা-ফার্স্ট বাইনারি RPC প্রোটোকল যা HTTP/2 মাল্টিপ্লেক্সিং ও স্ট্রিমিং ব্যবহার করে।",
              en: "Schema-first binary RPC framework using `.proto` contracts and HTTP/2 multiplexed connections.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "অদক্ষ পদ্ধতি: `BackgroundService`-এ সরাসরি Scoped `DbContext` ইনজেক্ট করা ও `stoppingToken` উপেক্ষা করা",
          en: "Anti-Pattern: Captive Scoped `DbContext` in `BackgroundService` + Ignoring `stoppingToken`",
        },
        intro: {
          bn: "খুব সাধারণ একটি ভুল হলো `BackgroundService`-এর কনস্ট্রাক্টরে সরাসরি Scoped সার্ভিস নেওয়া এবং `while (true)` লুপে `stoppingToken` না দিয়ে চালানো। দেখো DI কনটেইনার কীভাবে সাথে সাথেই অ্যাপ ক্র্যাশ করায়!",
          en: "A classic bug is injecting a scoped service into a `BackgroundService` constructor and looping with `while (true)`. Watch ASP.NET Core's scope validator reject it immediately.",
        },
        lang: "csharp",
        code: `using Microsoft.Extensions.DependencyInjection;

var services = new ServiceCollection();
services.AddScoped<FakeDbContext>();
services.AddSingleton<BrokenWorker>();

using var provider = services.BuildServiceProvider(validateScopes: true);

try
{
    // Throws because Singleton BrokenWorker tries to capture Scoped FakeDbContext!
    _ = provider.GetRequiredService<BrokenWorker>();
}
catch (InvalidOperationException ex)
{
    Console.WriteLine(ex.Message);
}

public sealed class FakeDbContext;
public sealed class BrokenWorker(FakeDbContext db);`,
        output: `Cannot consume scoped service 'FakeDbContext' from singleton 'BrokenWorker'.`,
        whyItFailed: [
          {
            bn: "`BrokenWorker` হলো Singleton (অ্যাপের পুরো জীবনকাল বাঁচে), আর `FakeDbContext` হলো Scoped (প্রতি রিকোয়েস্টে নতুন তৈরি হয়ে ডিসপোজ হওয়ার কথা)।",
            en: "`BrokenWorker` lives for the entire process lifetime, while `FakeDbContext` is designed to be short-lived and non-thread-safe.",
          },
          {
            bn: "ডেভেলপমেন্টে ASP.NET Core `validateScopes: true` চালু রাখে বলে এররটা দ্রুত ধরা পড়ে; কিন্তু প্রোডাকশনে ভ্যালিডেশন না থাকলে চুপচাপ ডেটা করাপশন ও মেমোরি লিক হয়!",
            en: "Development scope validation catches this immediately; if bypassed, a captive `DbContext` silently accumulates tracked entities until memory leaks or concurrency crashes hit.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: `PeriodicTimer` + `IServiceScopeFactory` + গ্রেসফুল `stoppingToken`",
            en: "Step 1: Safe `PeriodicTimer` Loop With `IServiceScopeFactory` & Graceful Shutdown",
          },
          explain: {
            bn: "প্রতি টিকের জন্য নতুন `AsyncServiceScope` তৈরি করে কাজ শেষেই ডিসপোজ করো এবং `stoppingToken` ক্যান্সেল হলে শান্তভাবে লুপ থেকে বেরিয়ে এসো।",
            en: "Create and dispose an `AsyncServiceScope` per tick so scoped services stay isolated, and exit cleanly when `stoppingToken` cancels.",
          },
          lang: "csharp",
          code: `using Microsoft.Extensions.DependencyInjection;

var services = new ServiceCollection();
services.AddScoped<TickCounter>();
using var provider = services.BuildServiceProvider(validateScopes: true);
var scopeFactory = provider.GetRequiredService<IServiceScopeFactory>();

using var cts = new CancellationTokenSource(TimeSpan.FromMilliseconds(130));
using var timer = new PeriodicTimer(TimeSpan.FromMilliseconds(40));
int tick = 0;

try
{
    while (await timer.WaitForNextTickAsync(cts.Token))
    {
        tick++;
        await using var scope = scopeFactory.CreateAsyncScope();
        var scoped = scope.ServiceProvider.GetRequiredService<TickCounter>();
        Console.WriteLine($"Tick #{tick} -> ScopeId={scoped.InstanceId}");
    }
}
catch (OperationCanceledException)
{
    Console.WriteLine("Graceful shutdown complete.");
}

public sealed class TickCounter
{
    private static int _next;
    public int InstanceId { get; } = Interlocked.Increment(ref _next);
}`,
          output: `Tick #1 -> ScopeId=1
Tick #2 -> ScopeId=2
Tick #3 -> ScopeId=3
Graceful shutdown complete.`,
          breakdown: [
            {
              bn: "খেয়াল করো প্রতি টিকে `ScopeId` বদলে যাচ্ছে (`1`, `2`, `3`)—মানে প্রতিবার সম্পূর্ণ নতুন, পরিষ্কার `DbContext`/Scoped সার্ভিস তৈরি ও ডিসপোজ হচ্ছে।",
              en: "Each tick receives a fresh `InstanceId` (`1`, `2`, `3`), proving scoped dependencies are cleanly created and disposed per iteration.",
            },
            {
              bn: "Kubernetes পড বন্ধ করার সময় `SIGTERM` পাঠালে ASP.NET Core `stoppingToken` ক্যান্সেল করে এবং ডিফল্ট ৩০ সেকেন্ড (`HostOptions.ShutdownTimeout`) পর্যন্ত কাজ শেষ হওয়ার সুযোগ দেয়।",
              en: "On `SIGTERM`, ASP.NET Core cancels `stoppingToken` and waits up to `HostOptions.ShutdownTimeout` (default 30s) for in-flight work to finish.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: `Channel<T>` দিয়ে Fast HTTP Producer + Async Background Consumer",
            en: "Step 2: Decoupling Slow Work With Bounded `Channel<T>` Queue",
          },
          explain: {
            bn: "HTTP রিকোয়েস্টের ভেতরে ভারী ইমেল বা PDF জেনারেট না করে একটি bounded `Channel<T>`-এ জব পুশ করে সাথে সাথে `202 Accepted` রিটার্ন করো, আর `BackgroundService` তা একে একে প্রসেস করুক।",
            en: "Push slow jobs (PDF generation, webhook delivery) onto a bounded `Channel<T>` so HTTP returns `202 Accepted` immediately while a `BackgroundService` drains the queue.",
          },
          lang: "csharp",
          code: `using System.Threading.Channels;

var channel = Channel.CreateBounded<string>(new BoundedChannelOptions(100)
{
    FullMode = BoundedChannelFullMode.Wait
});

// Producer (HTTP endpoint enqueues fast)
await channel.Writer.WriteAsync("invoice:901");
await channel.Writer.WriteAsync("invoice:902");
channel.Writer.Complete();

// Consumer (BackgroundService reads via ReadAllAsync)
await foreach (var job in channel.Reader.ReadAllAsync())
{
    Console.WriteLine($"Processed background job: {job}");
}`,
          output: `Processed background job: invoice:901
Processed background job: invoice:902`,
          breakdown: [
            {
              bn: "`CreateBounded(100)` ব্যাকপ্রেশার তৈরি করে—ফলে প্রোডিউসার অসীম মেমোরি খেয়ে ফেলতে পারে না।",
              en: "A bounded channel applies backpressure so sudden traffic bursts cannot grow an unbounded in-memory queue until OOM.",
            },
            {
              bn: "মনে রেখো `Channel<T>` ইন-মেমোরি—অ্যাপ ক্র্যাশ হলে কিউয়ের অপ্রসেসড জব হারাতে পারে; পেমেন্টের মতো ক্রিটিক্যাল জবের জন্য ডেটাবেস Outbox বা RabbitMQ/Service Bus ব্যবহার করো।",
              en: "`Channel<T>` is in-memory; for durable jobs that must survive restarts, persist an Outbox table or enqueue to RabbitMQ / Azure Service Bus.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: SignalR Typed `Hub<IClient>`, Groups ও Redis Backplane",
            en: "Step 3: Strongly-Typed SignalR `Hub<IClient>`, Groups & Redis Backplane",
          },
          explain: {
            bn: "স্ট্রিং মেথড নাম (`SendAsync(\"RecieveMsg\")`—টাইপো!) এড়িয়ে `Hub<IChatClient>` ব্যবহার করো, রুম অনুযায়ী গ্রুপ ম্যানেজ করো, আর স্কেল-আউটের জন্য Redis ব্যাকপ্লেন জুড়ে দাও।",
            en: "Eliminate silent string typos with `Hub<IChatClient>`, scope messages using SignalR Groups, and plug in the Redis backplane for multi-instance scale.",
          },
          lang: "csharp",
          code: `using Microsoft.AspNetCore.SignalR;

public interface IAuctionClient
{
    Task BidPlaced(string itemId, decimal amount, string bidder);
}

public sealed class AuctionHub : Hub<IAuctionClient>
{
    public async Task WatchItem(string itemId)
    {
        await Groups.AddToGroupAsync(Context.ConnectionId, $"item:{itemId}");
    }

    public async Task PlaceBid(string itemId, decimal amount)
    {
        string user = Context.User?.Identity?.Name ?? "anonymous";
        await Clients.Group($"item:{itemId}").BidPlaced(itemId, amount, user);
    }
}

// Program.cs scale-out wiring:
// builder.Services.AddSignalR().AddStackExchangeRedis("redis:6379", o =>
//     o.Configuration.ChannelPrefix = StackExchange.Redis.RedisChannel.Literal("AuctionApp"));`,
          output: `Hub<IAuctionClient> compiled with zero magic strings; Group("item:42") broadcasts via Redis Pub/Sub across all replicas.`,
          breakdown: [
            {
              bn: "`Hub<IAuctionClient>`-এ মেথড নাম ভুল লিখলে রানটাইমে নীরব বাগ না হয়ে কম্পাইল টাইমেই ধরা পড়ে!",
              en: "Using `Hub<IAuctionClient>` catches method-name or argument mismatches at compile time instead of failing silently in browsers.",
            },
            {
              bn: "হাবের বাইরে থেকে (যেমন REST কন্ট্রোলার বা `BackgroundService`) পুশ করতে চাইলে `IHubContext<AuctionHub, IAuctionClient>` ইনজেক্ট করো।",
              en: "To push events from outside the hub (e.g., Minimal API endpoints or background workers), inject `IHubContext<AuctionHub, IAuctionClient>`.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: gRPC — `.proto` কন্ট্রাক্ট, সার্ভার ইমপ্লিমেন্টেশন ও ক্লায়েন্ট কল",
            en: "Step 4: gRPC — `.proto` Contract, ASP.NET Core Service & Typed Client",
          },
          explain: {
            bn: "একটি `.proto` ফাইল কীভাবে সার্ভার ও ক্লায়েন্টের জন্য স্ট্রংলি-টাইপড C# কোড তৈরি করে এবং HTTP/2 দিয়ে দ্রুত বাইনারি RPC চালায় তা দেখো।",
            en: "See how a concise `.proto` contract generates strongly-typed C# server and client classes communicating over binary HTTP/2.",
          },
          lang: "csharp",
          code: `// File: Protos/inventory.proto
// syntax = "proto3";
// option csharp_namespace = "Shop.Grpc";
// service Inventory {
//   rpc CheckStock (StockRequest) returns (StockReply);
// }
// message StockRequest { string sku = 1; }
// message StockReply   { string sku = 1; int32 available = 2; }

// Server implementation in ASP.NET Core (Grpc.AspNetCore):
using Grpc.Core;

public sealed class InventoryGrpcService : Inventory.InventoryBase
{
    public override Task<StockReply> CheckStock(StockRequest request, ServerCallContext context)
    {
        int stock = request.Sku == "BOOK-01" ? 42 : 0;
        return Task.FromResult(new StockReply { Sku = request.Sku, Available = stock });
    }
}

// Program.cs:
// builder.Services.AddGrpc();
// app.MapGrpcService<InventoryGrpcService>();

// Client side (Grpc.Net.ClientFactory):
// builder.Services.AddGrpcClient<Inventory.InventoryClient>(o => o.Address = new Uri("https://inventory:5001"));`,
          output: `HTTP/2 POST /Inventory/CheckStock (Protobuf 11 bytes) -> StockReply { Sku = "BOOK-01", Available = 42 }`,
          breakdown: [
            {
              bn: "`.proto` ফাইলের `= 1`, `= 2` হলো ফিল্ড ট্যাগ নম্বর—পেলোডে স্ট্রিং নাম না পাঠিয়ে এই নম্বরগুলোই বাইনারিতে যায়। একবার প্রোডাকশনে গেলে ট্যাগ নম্বর কখনো বদলাবে না!",
              en: "The `= 1` and `= 2` numbers are Protobuf wire field tags. Never renumber or reuse existing tags in production to preserve backwards compatibility.",
            },
            {
              bn: "ক্লায়েন্ট সাইডে `AddGrpcClient<T>()` ব্যবহার করলে `IHttpClientFactory` + Polly v8 রেজিলিয়েন্স + HTTP/2 কানেকশন পুলিং সবই একসাথে পাওয়া যায়!",
              en: "Use `AddGrpcClient<T>()` so gRPC clients reuse pooled HTTP/2 channels and integrate cleanly with `AddStandardResilienceHandler()`.",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "Workers, SignalR ও gRPC কুইক চিটশিট",
          en: "Workers, SignalR & gRPC Quick Cheat Sheet",
        },
        items: [
          {
            symbol: "BackgroundService",
            context: { bn: "Singleton Hosted Worker", en: "Singleton Hosted Worker" },
            meaning: {
              bn: "`ExecuteAsync(CancellationToken stoppingToken)` ওভাররাইড করে দীর্ঘ-মেয়াদি ব্যাকগ্রাউন্ড কাজ চালায়।",
              en: "Base `IHostedService` class running long-lived background loops via `ExecuteAsync(stoppingToken)`.",
            },
          },
          {
            symbol: "IServiceScopeFactory",
            context: { bn: "Scoped DI in Workers", en: "Scoped DI in Workers" },
            meaning: {
              bn: "Singleton ওয়ার্কারের ভেতরে `CreateAsyncScope()` দিয়ে নিরাপদে `DbContext` বা Scoped সার্ভিস রিজলভ করে।",
              en: "Creates an isolated DI scope per unit of work so singletons never capture scoped `DbContext` instances.",
            },
          },
          {
            symbol: "Hub<TClient> / IHubContext",
            context: { bn: "SignalR Real-Time Push", en: "SignalR Real-Time Push" },
            meaning: {
              bn: "কম্পাইল-টাইম টাইপ-সেফ WebSocket ব্রডকাস্ট; হাবের বাইরে থেকে পুশ করতে `IHubContext<THub, TClient>` লাগে।",
              en: "Compile-time safe WebSocket broadcasting; inject `IHubContext<THub, TClient>` from endpoints or workers.",
            },
          },
          {
            symbol: "MapGrpcService<T>()",
            context: { bn: "HTTP/2 + Protobuf RPC", en: "HTTP/2 + Protobuf RPC" },
            meaning: {
              bn: "Kestrel-এ HTTP/2 gRPC সার্ভিস মাউন্ট করে—ইন্টারনাল মাইক্রোসার্ভিসের জন্য অত্যন্ত দ্রুত ও টাইপ-সেফ।",
              en: "Exposes a generated Protobuf service over HTTP/2 on Kestrel for high-throughput internal RPC.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "while (await timer.WaitForNextTickAsync(stoppingToken))",
          type: "ValueTask<bool>",
          value: "True each interval; throws OperationCanceledException on stop",
          explanation: {
            bn: "আগের ইটারেশন শেষ না হওয়া পর্যন্ত পরের টিক ফায়ার হয় না; শাটডাউনে সাথে সাথে লুপ ভেঙে বের হয়ে আসে।",
            en: "Waits asynchronously for the next non-overlapping tick and unblocks immediately on host shutdown.",
          },
        },
        {
          expr: "await using var scope = scopeFactory.CreateAsyncScope()",
          type: "AsyncServiceScope",
          value: "Fresh DI scope disposed asynchronously",
          explanation: {
            bn: "`CreateAsyncScope()` (`.NET 6+`) `IAsyncDisposable` সার্ভিস যেমন `DbContext`-কেও সঠিকভাবে অ্যাসিঙ্ক ডিসপোজ করে।",
            en: "`CreateAsyncScope()` properly invokes `DisposeAsync()` on `IAsyncDisposable` scoped services like EF Core `DbContext`.",
          },
        },
        {
          expr: "hubContext.Clients.Group($\"order:{id}\").OrderStatusChanged(id, status, now)",
          type: "Task",
          value: "Typed push to subscribed WebSockets",
          explanation: {
            bn: "শুধু ওই নির্দিষ্ট অর্ডারের গ্রুপে থাকা ক্লায়েন্টদের কাছেই টাইপ-সেফ ইভেন্ট পাঠায়, সবার কাছে নয়।",
            en: "Targets only connections subscribed to that order's group, keeping broadcast fan-out tight.",
          },
        },
        {
          expr: "builder.Services.AddGrpcClient<Inventory.InventoryClient>(o => o.Address = uri)",
          type: "IHttpClientBuilder",
          value: "Pooled HTTP/2 gRPC client",
          explanation: {
            bn: "একটি HTTP/2 চ্যানেল পুনর্ব্যবহার করে বহু কনকারেন্ট Protobuf কল চালায় এবং `AddStandardResilienceHandler` সাপোর্ট করে।",
            en: "Reuses a pooled HTTP/2 connection for multiplexed Protobuf calls and supports Polly v8 resilience handlers.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "ওয়ার্কার, SignalR ও gRPC-এর ৩টি মারাত্মক প্রোডাকশন ফাঁদ",
        en: "3 Real Production Traps in Workers, SignalR & gRPC",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: `BackgroundService`-এ Unhandled Exception পুরো ASP.NET Core হোস্ট বন্ধ করে দেয়!",
            en: "Trap 1: An Unhandled Exception in `BackgroundService` Shuts Down the Entire Host!",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `protected override async Task ExecuteAsync(CancellationToken stoppingToken)
{
    using var timer = new PeriodicTimer(TimeSpan.FromSeconds(10));
    while (await timer.WaitForNextTickAsync(stoppingToken))
    {
        // BUG: If one external API call throws, BackgroundServiceExceptionBehavior.StopHost kills the whole web app!
        await SyncExternalRatesAsync(stoppingToken);
    }
}`,
          errorOutput: `fail: Microsoft.Extensions.Hosting.Internal.Host[9]
      BackgroundService failed -> The HostOptions.BackgroundServiceExceptionBehavior is configured to StopHost. Stopping host.`,
          correctCode: `protected override async Task ExecuteAsync(CancellationToken stoppingToken)
{
    using var timer = new PeriodicTimer(TimeSpan.FromSeconds(10));
    while (await timer.WaitForNextTickAsync(stoppingToken))
    {
        try
        {
            await SyncExternalRatesAsync(stoppingToken);
        }
        catch (OperationCanceledException) when (stoppingToken.IsCancellationRequested)
        {
            break; // Normal shutdown
        }
        catch (Exception ex)
        {
            logger.LogError(ex, "Rate sync tick failed; will retry on next tick.");
        }
    }
}`,
          explanation: {
            bn: ".NET 6 থেকে ডিফল্ট `BackgroundServiceExceptionBehavior` হলো `StopHost`! একটি অস্থায়ী এররের জন্য যাতে পুরো ওয়েব সার্ভার বন্ধ না হয়ে যায়, প্রতি ইটারেশনের ভেতরে `try/catch` রেখে এরর লগ করো (শুধু শাটডাউনের `OperationCanceledException` ছাড়া)।",
            en: "Since .NET 6, an unhandled exception escaping `ExecuteAsync` triggers `StopHost` and terminates the entire process. Catch and log transient per-iteration errors inside the loop.",
          },
        },
        {
          title: {
            bn: "Trap 2: SignalR `Hub` ক্লাসের ইনস্ট্যান্স ফিল্ডে কানেকশন/ইউজার স্টেট রাখা",
            en: "Trap 2: Storing State in Instance Fields of a SignalR `Hub`",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `public sealed class ChatHub : Hub
{
    // BUG: A brand-new ChatHub instance is created on EVERY hub call!
    private readonly List<string> _activeUsers = [];

    public Task Join(string name)
    {
        _activeUsers.Add(name); // Lost immediately when Join returns!
        return Clients.All.SendAsync("Count", _activeUsers.Count); // Always prints 1!
    }
}`,
          errorOutput: `Client 1 joins -> Count: 1
Client 2 joins -> Count: 1 (state was discarded between invocations!)`,
          correctCode: `public sealed class PresenceStore // Registered as Singleton (or backed by Redis!)
{
    private readonly System.Collections.Concurrent.ConcurrentDictionary<string, string> _users = new();
    public int Add(string connId, string name) { _users[connId] = name; return _users.Count; }
}

public sealed class ChatHub(PresenceStore presence) : Hub
{
    public Task Join(string name)
    {
        int count = presence.Add(Context.ConnectionId, name);
        return Clients.All.SendAsync("Count", count);
    }
}`,
          explanation: {
            bn: "SignalR `Hub` অবজেক্টগুলো ট্রানজিয়েন্ট—প্রতিটি মেথড কল শেষে ডিসপোজ হয়ে যায়। কানেকশন বা প্রেজেন্স ট্র্যাক করতে হলে আলাদা থ্রেড-সেফ Singleton সার্ভিস (সিঙ্গেল নোডে) অথবা Redis (মাল্টি-নোডে) ব্যবহার করো।",
            en: "Hubs are created per invocation and disposed immediately afterward. Store shared presence in a thread-safe singleton service (single node) or Redis (multi-node).",
          },
        },
        {
          title: {
            bn: "Trap 3: প্রতি gRPC কলে নতুন `GrpcChannel.ForAddress(...)` বানিয়ে HTTP/2 সকেট নিঃশেষ করা",
            en: "Trap 3: Creating a New `GrpcChannel` Per Request Instead of Reusing It",
          },
          severity: "perf",
          lang: "csharp",
          incorrectCode: `// BUG: Opens a fresh TLS + HTTP/2 connection on every single RPC!
public async Task<StockReply> CheckAsync(string sku, CancellationToken ct)
{
    using var channel = GrpcChannel.ForAddress("https://inventory:5001");
    var client = new Inventory.InventoryClient(channel);
    return await client.CheckStockAsync(new StockRequest { Sku = sku }, cancellationToken: ct);
}`,
          errorOutput: `High TLS handshake latency (40-80ms/call) and ephemeral port exhaustion under load!`,
          correctCode: `// CORRECT: Register once via AddGrpcClient<T> (reuses pooled HTTP/2 channels!)
// builder.Services.AddGrpcClient<Inventory.InventoryClient>(o =>
//     o.Address = new Uri("https://inventory:5001"));

public sealed class CheckoutService(Inventory.InventoryClient grpcClient)
{
    public Task<StockReply> CheckAsync(string sku, CancellationToken ct) =>
        grpcClient.CheckStockAsync(new StockRequest { Sku = sku }, cancellationToken: ct).ResponseAsync;
}`,
          explanation: {
            bn: "gRPC-র মূল শক্তিই হলো একটি পারসিস্টেন্ট HTTP/2 চ্যানেলে হাজারো কল মাল্টিপ্লেক্স করা। প্রতি রিকোয়েস্টে `GrpcChannel` বানালে HTTP/2-এর পুরো সুবিধাই নষ্ট হয়—সবসময় DI-তে `AddGrpcClient<T>()` রেজিস্টার করো।",
            en: "Creating a new `GrpcChannel` per call forces repeated TCP + TLS handshakes and throws away HTTP/2 multiplexing. Reuse channels via `AddGrpcClient<T>()`.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "কখন REST, কখন SignalR, আর কখন gRPC? আর্কিটেকচার ডিসিশন গাইড",
          en: "When to Pick REST vs. SignalR vs. gRPC — Architecture Decision Guide",
        },
        intro: {
          bn: "একজন সিনিয়র .NET ইঞ্জিনিয়ার কখনোই হাইপ দেখে প্রোটোকল বাছে না—বরং ক্লায়েন্ট, ল্যাটেন্সি ও ডিরেকশন দেখে সঠিক টুল বেছে নেয়।",
          en: "Senior engineers choose transport protocols by client ecosystem, directionality, and latency budget—not hype.",
        },
        blocks: [
          {
            title: {
              bn: "১. প্রোটোকল সিলেকশন ম্যাট্রিক্স",
              en: "1. Protocol Selection Matrix",
            },
            body: {
              bn: "**REST / Minimal APIs (JSON over HTTP):** পাবলিক API, থার্ড-পার্টি ইন্টিগ্রেশন, ব্রাউজার CRUD এবং HTTP ক্যাশিংয়ের (CDN / `OutputCache`) জন্য সেরা। **SignalR (WebSockets):** সার্ভার-থেকে-ক্লায়েন্ট লাইভ পুশ (নোটিফিকেশন, ড্যাশবোর্ড, চ্যাট, কোলাবোরেশন)। **gRPC (HTTP/2 + Protobuf):** ইন্টারনাল মাইক্রোসার্ভিস-টু-মাইক্রোসার্ভিস লো-ল্যাটেন্সি কল, পলিগ্লট সার্ভিস (Go/Rust/.NET), এবং বাই-ডাইরেকশনাল ডেটা স্ট্রিমিং।",
              en: "**REST / Minimal APIs:** Public APIs, browser CRUD, third-party integrations, and CDN/`OutputCache` friendliness. **SignalR:** Live server-to-browser push (chat, live dashboards, order tracking). **gRPC:** High-throughput internal microservice RPC, polyglot Go/Rust/.NET contracts, and bi-directional streaming.",
            },
          },
          {
            title: {
              bn: "২. Kubernetes `SIGTERM` ও গ্রেসফুল ড্রেনিং (`HostOptions.ShutdownTimeout`)",
              en: "2. Graceful Kubernetes `SIGTERM` Draining (`HostOptions.ShutdownTimeout`)",
            },
            body: {
              bn: "নতুন ভার্সন ডিপ্লয়ের সময় Kubernetes পডে `SIGTERM` পাঠায় এবং সাধারণত ৩০ সেকেন্ড (`terminationGracePeriodSeconds`) অপেক্ষা করে। তোমার `BackgroundService` যদি কোনো ব্যাচ জবে ৪০ সেকেন্ড নেয়, তবে `HostOptions.ShutdownTimeout` ও Kubernetes grace period সমন্বয় করো এবং ব্যাচ ছোট রাখো যাতে রোলিং ডিপ্লয়ে কোনো জব মাঝপথে কাটা না পড়ে।",
              en: "During rolling deployments, Kubernetes sends `SIGTERM` and waits `terminationGracePeriodSeconds` (default 30s). Align `HostOptions.ShutdownTimeout` with your pod grace period and keep worker batches small so shutdown completes cleanly without `SIGKILL`.",
            },
            lang: "csharp",
            code: `builder.Services.Configure<HostOptions>(options =>
{
    options.ShutdownTimeout = TimeSpan.FromSeconds(25);
    options.BackgroundServiceExceptionBehavior = BackgroundServiceExceptionBehavior.Ignore;
});`,
          },
        ],
        checklist: [
          {
            bn: "`BackgroundService`-এ `IServiceScopeFactory.CreateAsyncScope()` ব্যবহার করেছি—কোনো captive `DbContext` নেই।",
            en: "Resolved all scoped dependencies inside `BackgroundService` via `IServiceScopeFactory.CreateAsyncScope()`.",
          },
          {
            bn: "`PeriodicTimer` ব্যবহার করেছি এবং প্রতি টিকে `try/catch` ও `stoppingToken` হ্যান্ডেল করেছি।",
            en: "Used `PeriodicTimer`, handled `stoppingToken` cancellation cleanly, and caught transient per-tick errors.",
          },
          {
            bn: "SignalR-এ টাইপড `Hub<IClient>` ও মাল্টি-পড স্কেলের জন্য Redis Backplane প্ল্যান করেছি।",
            en: "Used strongly-typed SignalR `Hub<IClient>` and planned a Redis backplane for multi-instance deployments.",
          },
          {
            bn: "gRPC ক্লায়েন্টে `AddGrpcClient<T>()` ব্যবহার করে HTTP/2 চ্যানেল পুনর্ব্যবহার নিশ্চিত করেছি।",
            en: "Reused pooled HTTP/2 gRPC channels via `AddGrpcClient<T>()` instead of creating channels per call.",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: স্টক-অ্যালার্ট `BackgroundService` + টাইপড SignalR পুশ",
          en: "Mini Challenge: Low-Stock Alert `BackgroundService` + Typed SignalR Push",
        },
        prompt: {
          bn: "একটি `StockAlertWorker : BackgroundService` লেখো যা প্রতি ৩০ সেকেন্ডে `PeriodicTimer` চালায়, `IServiceScopeFactory` দিয়ে `IStockChecker` (Scoped) রিজলভ করে, কম স্টকের SKU-গুলো খুঁজে `IHubContext<AlertHub, IAlertClient>`-এর মাধ্যমে `\"ops-team\"` গ্রুপে `LowStockDetected(sku, qty)` পাঠায় এবং শাটডাউনে `stoppingToken` সম্মান করে।",
          en: "Write a `StockAlertWorker : BackgroundService` that ticks every 30s using `PeriodicTimer`, resolves a scoped `IStockChecker` via `IServiceScopeFactory`, broadcasts `LowStockDetected(sku, qty)` to the `\"ops-team\"` group through `IHubContext<AlertHub, IAlertClient>`, and shuts down cleanly on `stoppingToken`.",
        },
        hint: {
          bn: "`while (await timer.WaitForNextTickAsync(stoppingToken))`-এর ভেতরে `try/catch`, `await using var scope = scopeFactory.CreateAsyncScope()`, এবং `hubContext.Clients.Group(\"ops-team\")` ব্যবহার করো।",
          en: "Inside `while (await timer.WaitForNextTickAsync(stoppingToken))`, wrap work in `try/catch`, open `CreateAsyncScope()`, and invoke `hubContext.Clients.Group(\"ops-team\")`.",
        },
        lang: "csharp",
        sampleSolution: `using Microsoft.AspNetCore.SignalR;

public interface IAlertClient
{
    Task LowStockDetected(string sku, int remaining);
}

public sealed class AlertHub : Hub<IAlertClient>
{
    public Task JoinOps() => Groups.AddToGroupAsync(Context.ConnectionId, "ops-team");
}

public interface IStockChecker
{
    Task<IReadOnlyList<(string Sku, int Qty)>> GetLowStockAsync(CancellationToken ct);
}

public sealed class StockAlertWorker(
    IServiceScopeFactory scopeFactory,
    IHubContext<AlertHub, IAlertClient> hubContext,
    ILogger<StockAlertWorker> logger) : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        using var timer = new PeriodicTimer(TimeSpan.FromSeconds(30));

        while (await timer.WaitForNextTickAsync(stoppingToken))
        {
            try
            {
                await using var scope = scopeFactory.CreateAsyncScope();
                var checker = scope.ServiceProvider.GetRequiredService<IStockChecker>();

                foreach (var (sku, qty) in await checker.GetLowStockAsync(stoppingToken))
                {
                    await hubContext.Clients.Group("ops-team").LowStockDetected(sku, qty);
                }
            }
            catch (OperationCanceledException) when (stoppingToken.IsCancellationRequested)
            {
                break;
            }
            catch (Exception ex)
            {
                logger.LogError(ex, "StockAlertWorker tick failed.");
            }
        }
    }
}`,
      },
      nextBridge: {
        text: {
          bn: "এখন তোমার হাতে আছে রেজিলিয়েন্ট API, ব্যাকগ্রাউন্ড ওয়ার্কার, SignalR আর gRPC! **কিন্তু প্রোডাকশনে ডিপ্লয় করার আগে কীভাবে প্রমাণ করবে যে পুরো HTTP পাইপলাইন নিখুঁত কাজ করে, আর কীভাবে ৮৫০MB SDK ইমেজের বদলে নিরাপদ, নন-রুট, লেয়ার-ক্যাশড Docker কন্টেইনার বানাবে?** চলো Tier 3-এর শেষ অধ্যায়ে শিখি **xUnit, `WebApplicationFactory<Program>` ও Production Multi-Stage Docker**!",
          en: "You now have resilient APIs, background workers, SignalR, and gRPC in your toolkit. **How do you prove the full HTTP pipeline works before every deploy—and ship it in a tiny, non-root, layer-cached container instead of an 850 MB SDK image?** Let's finish Tier 3 with **xUnit, `WebApplicationFactory<Program>`, and Production Multi-Stage Docker**!",
        },
        nextSlug: "dotnet-testing-docker",
        nextTitle: {
          bn: "Testing (xUnit, WebApplicationFactory) ও Production Docker",
          en: "Testing (xUnit, WebApplicationFactory) & Production Docker",
        },
      },
    },
  },

  // =========================================================================
  // LESSON 24: Testing (.NET Pyramid, xUnit, WebApplicationFactory) & Production Docker
  // =========================================================================
  {
    slug: "dotnet-testing-docker",
    stageId: 1,
    order: 24,
    csharpCurriculumTier: 3,
    codeMode: "csharp-only",
    title: {
      bn: "Testing পিরামিড (xUnit, WebApplicationFactory) ও Production Multi-Stage Docker",
      en: "Testing Pyramid (xUnit, WebApplicationFactory) & Production Multi-Stage Docker",
    },
    shortTitle: {
      bn: "Testing & Docker",
      en: "Testing & Docker",
    },
    summary: {
      bn: ".NET টেস্টিং পিরামিড: **`xUnit`** (`[Fact]` / `[Theory]`), **`WebApplicationFactory<Program>`** + Testcontainers/DI ওভাররাইড দিয়ে রিয়েল HTTP ইন্টিগ্রেশন টেস্ট, `.http` স্মোক-টেস্ট ফাইল, এবং প্রোডাকশন **Multi-Stage Dockerfile** (`sdk:8.0` -> `aspnet:8.0-noble-chiseled` / `alpine`, `.csproj` লেয়ার ক্যাশিং, নন-রুট `USER $APP_UID`, `/healthz` হেলথ চেক) সম্পূর্ণভাবে শেখো।",
      en: "Master the .NET testing pyramid (`xUnit` `[Fact]`/`[Theory]`, `WebApplicationFactory<Program>` integration tests with Testcontainers/DI overrides, and `.http` smoke files) plus production multi-stage Dockerfiles (`sdk:8.0` -> `aspnet:8.0-noble-chiseled` or `alpine`, `.csproj` restore layer caching, non-root `USER $APP_UID`, and `/healthz` probes).",
    },
    readMinutes: 20,
    difficulty: "Advanced",
    prerequisites: ["dotnet-background-signalr-grpc"],
    whyItMatters: {
      bn: "অটোমেটেড টেস্ট ছাড়া রিফ্যাক্টরিং মানে চোখ বেঁধে সার্জারি করা—আর ভুল `Dockerfile` মানে ৮৫০MB ইমেজ, ধীর CI বিল্ড, আর `root` ইউজারে চালানো বিশাল সিকিউরিটি ঝুঁকি। `WebApplicationFactory<Program>` ও চিজেলড মাল্টি-স্টেজ Docker আয়ত্ত করলেই একটি .NET প্রজেক্ট সত্যিকারের এন্টারপ্রাইজ ডেলিভারি মানদণ্ডে পৌঁছায়।",
      en: "Refactoring without automated tests is flying blind, and a sloppy `Dockerfile` ships an 850 MB root-privileged SDK image with slow CI builds and massive CVE exposure. Mastering `WebApplicationFactory<Program>` and chiseled multi-stage containers is what completes production-grade .NET delivery.",
    },
    mentalModel: {
      heading: {
        bn: "টেস্ট পিরামিড দিয়ে কোডের সত্যতা প্রমাণ করো, আর Multi-Stage Chiseled Docker দিয়ে শূন্য-বাহুল্য কন্টেইনার শিপ করো",
        en: "Prove Correctness With the Testing Pyramid, Then Ship Zero-Bloat Chiseled Containers",
      },
      paragraphs: [
        {
          bn: "**১. .NET টেস্টিং পিরামিড:** নিচে থাকবে শত শত অতি-দ্রুত **Unit Tests** (`xUnit`-এর `[Fact]` ও ডেটা-ড্রিভেন `[Theory]` + `[InlineData]`), যা কোনো নেটওয়ার্ক বা DB ছাড়াই মিলিসেকেন্ডে ডোমেইন লজিক যাচাই করে। মাঝখানে থাকবে **Integration Tests** (`WebApplicationFactory<Program>`), যা ইন-মেমোরি `TestServer`-এ তোমার আসল `Program.cs`—রাউটিং, মিডলওয়্যার, মডেল বাইন্ডিং, ভ্যালিডেশন ও অথেনটিকেশন—সব চালিয়ে সত্যিকারের `HttpClient` দিয়ে যাচাই করে! সাথে দ্রুত ম্যানুয়াল স্মোক টেস্টের জন্য IDE-র নেটিভ **`.http`** ফাইল।",
          en: "**1. The .NET Testing Pyramid:** Anchor the base with hundreds of sub-millisecond **Unit Tests** (`xUnit` `[Fact]` and parameterized `[Theory]` + `[InlineData]`) covering pure domain rules. Layer **Integration Tests** above with `WebApplicationFactory<Program>`, booting your real `Program.cs` pipeline (routing, middleware, auth, DI, serialization) inside an in-memory `TestServer` against Testcontainers or targeted DI overrides—complemented by lightweight `.http` files for quick smoke checks.",
        },
        {
          bn: "**২. Multi-Stage Dockerfile ও লেয়ার ক্যাশিং:** তোমার `dotnet build` করতে SDK (~850 MB) লাগে, কিন্তু অ্যাপ চালাতে শুধু ASP.NET Core রানটাইম লাগে! তাই **Stage 1 (`mcr.microsoft.com/dotnet/sdk:8.0` AS `build`)**-এ প্রথমে শুধু `.csproj` কপি করে `dotnet restore` চালাও (ডকার লেয়ার ক্যাশ!), তারপর বাকি সোর্স কপি করে `dotnet publish` করো। এরপর **Stage 2 (`aspnet:8.0-noble-chiseled` বা `aspnet:8.0-alpine`)**-এ শুধু `/app/publish` কপি করে নাও—ফলে ফাইনাল ইমেজ নেমে আসে ~105 MB-এ!",
          en: "**2. Multi-Stage Dockerfiles & Layer Caching:** Compiling requires the ~850 MB `.NET SDK`, whereas running only needs the slim runtime. In **Stage 1 (`dotnet/sdk:8.0` AS `build`)**, copy `*.csproj` and run `dotnet restore` *before* `COPY . .` so Docker caches NuGet packages across code edits. In **Stage 2 (`aspnet:8.0-noble-chiseled` or `aspnet:8.0-alpine`)**, copy only `/app/publish`—slashing image size from ~850 MB down to ~105 MB.",
        },
        {
          bn: "**৩. চিজেলড নন-রুট নিরাপত্তা ও `/healthz` প্রোব:** .NET 8+ থেকে অফিশিয়াল ইমেজগুলো ডিফল্টে পোর্ট **`8080`**-এ এবং নন-রুট ইউজার (`USER $APP_UID`) হিসেবে চলার জন্য প্রস্তুত। **Chiseled (distroless Ubuntu)** ইমেজে `bash`, `curl` বা প্যাকেজ ম্যানেজারই থাকে না—ফলে কন্টেইনার কম্প্রোমাইজ হলেও অ্যাটাকার শেল পায় না! পাশাপাশি `AddHealthChecks()` + `MapHealthChecks(\"/healthz\")` Kubernetes-কে বলে দেয় কখন পড রিস্টার্ট বা ট্র্যাফিক রুট করতে হবে।",
          en: "**3. Chiseled Non-Root Hardening & `/healthz` Probes:** Official .NET 8+ container images default to non-privileged port **`8080`** and ship a built-in non-root `USER $APP_UID`. **Chiseled** Ubuntu images strip shells (`sh`/`bash`), `curl`, and package managers completely, dramatically shrinking CVE surface. Pair this with `MapHealthChecks(\"/healthz\")` and `/readyz` so orchestrators route traffic only to healthy replicas.",
        },
      ],
      analogy: {
        bn: "মাল্টি-স্টেজ ডকারফাইল হলো বাড়ি বানানোর মতো: নির্মাণের সময় বিশাল ক্রেন, সিমেন্ট মিক্সার আর স্ক্যাফোল্ডিং (`dotnet/sdk`) লাগে—কিন্তু বাড়ি হস্তান্তরের সময় তুমি ক্রেনটা লিভিং রুমে রেখে যাও না; শুধু পরিষ্কার, তালাবদ্ধ বাড়িটাই (`aspnet:8.0-noble-chiseled`) ডেলিভার করো!",
        en: "A multi-stage Dockerfile is like building a house: you need cranes, saws, and scaffolding (`dotnet/sdk`) during construction, but you never leave the crane inside the living room when handing over the keys—you deliver only the finished, locked home (`aspnet:8.0-noble-chiseled`).",
      },
    },
    predictPuzzle: {
      prompt: {
        bn: "আগে ভাবো: তোমার `Dockerfile`-এ যদি `COPY . .` আগে লিখে তারপর `RUN dotnet restore` এবং `RUN dotnet publish` লেখো, তাহলে মাত্র একটি `.cs` ফাইলে ১ লাইন বদলালে Docker বিল্ডে কী ঘটবে?",
        en: "Predict first: if your `Dockerfile` puts `COPY . .` *before* `RUN dotnet restore` and `RUN dotnet publish`, what happens on every 1-line edit to any `.cs` file?",
      },
      answer: {
        bn: "**প্রতিবারই `COPY . .` লেয়ারের ক্যাশ ভেঙে যাবে—ফলে `dotnet restore` নতুন করে ইন্টারনেট থেকে সব NuGet প্যাকেজ ডাউনলোড করবে!** অথচ আগে `COPY *.csproj ./` -> `RUN dotnet restore` করলে `.csproj` না বদলানো পর্যন্ত রিস্টোর লেয়ার ০.১ সেকেন্ডে ক্যাশ থেকে চলে!",
        en: "**Every single `.cs` edit invalidates the `COPY . .` layer, forcing `dotnet restore` to re-download every NuGet package from scratch!** Copying `*.csproj` and restoring first keeps the restore layer cached in ~0.1s unless dependencies actually change.",
      },
    },
    visualizerId: "architecture-layers",
    visualizerIntro: {
      bn: "নিচের আর্কিটেকচার লেয়ার ভিজ্যুয়ালাইজারে দেখো কীভাবে ইউনিট টেস্ট ভেতরের ডোমেইন লেয়ার যাচাই করে, আর `WebApplicationFactory<Program>` পুরো API স্তর ও মিডলওয়্যার এন্ড-টু-এন্ড টেস্ট করে।",
      en: "Use the architecture layers visualizer below to map where fast xUnit unit tests target pure domain logic versus where `WebApplicationFactory<Program>` exercises the full HTTP/DI boundary.",
    },
    codeExample: {
      title: {
        bn: "সম্পূর্ণ xUnit + `WebApplicationFactory<Program>` ইন্টিগ্রেশন টেস্ট ও প্রোডাকশন Chiseled Multi-Stage `Dockerfile`",
        en: "Complete xUnit + `WebApplicationFactory<Program>` Integration Test & Production Chiseled Multi-Stage `Dockerfile`",
      },
      description: {
        bn: "একটি বাস্তব `xUnit` টেস্ট ক্লাস যা `WebApplicationFactory<Program>` দিয়ে ডিপেন্ডেন্সি ওভাররাইড করে `/healthz` ও `/api/discounts` যাচাই করে—সাথে রেফারেন্স চিজেলড মাল্টি-স্টেজ ডকারফাইল।",
        en: "A runnable xUnit test suite exercising both `[Theory]` unit tests and `WebApplicationFactory<Program>` integration tests with DI overrides, paired with a production chiseled multi-stage Dockerfile.",
      },
      c: {
        code: `// This lesson focuses on .NET xUnit, WebApplicationFactory, and multi-stage Dockerfiles.
// C binaries can target FROM scratch (~2-5 MB) when statically linked with musl.
#include <stdio.h>
int main(void) {
    printf("Open the C# tab for the full xUnit + WebApplicationFactory + Dockerfile guide.\\n");
    return 0;
}`,
        note: {
          bn: "এই লেসনটি .NET-কেন্দ্রিক; নিচের Tradeoffs টেবিলে C, Rust ও C#/.NET-এর ডিপ্লয়মেন্ট ও কন্টেইনার তুলনা দেখো!",
          en: "This lesson is .NET-focused; see the Tradeoffs table below comparing C, Rust, and C#/.NET container footprints!",
        },
        runCmd: "gcc note.c -o note && ./note",
      },
      rust: {
        code: `// This lesson focuses on .NET xUnit, WebApplicationFactory, and multi-stage Dockerfiles.
// Rust release binaries linked with musl fit cleanly in distroless/scratch (~10-20 MB).
fn main() {
    println!("Open the C# tab for the full xUnit + WebApplicationFactory + Dockerfile guide.");
}`,
        note: {
          bn: "এই লেসনটি .NET-কেন্দ্রিক; নিচের Tradeoffs টেবিলে C, Rust ও C#/.NET-এর ডিপ্লয়মেন্ট ও কন্টেইনার তুলনা দেখো!",
          en: "This lesson is .NET-focused; see the Tradeoffs table below comparing C, Rust, and C#/.NET container footprints!",
        },
        runCmd: "rustc note.rs && ./note",
      },
      csharp: {
        code: `using System.Net;
using System.Net.Http.Json;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.AspNetCore.TestHost;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;
using Xunit;

// 1. Fast Pure Unit Tests (xUnit [Fact] & [Theory])
public sealed class PricingRulesTests
{
    [Theory]
    [InlineData(100, 10, 90)]
    [InlineData(250, 20, 200)]
    [InlineData(50, 0, 50)]
    public void ApplyPercentDiscount_ReturnsExpectedPrice(decimal price, decimal pct, decimal expected)
    {
        decimal actual = PricingRules.ApplyDiscount(price, pct);
        Assert.Equal(expected, actual);
    }

    [Fact]
    public void ApplyPercentDiscount_ThrowsOnInvalidPercent()
    {
        Assert.Throws<ArgumentOutOfRangeException>(() => PricingRules.ApplyDiscount(100m, 120m));
    }
}

// 2. Real HTTP Integration Tests with WebApplicationFactory<Program>
public sealed class ApiIntegrationTests(WebApplicationFactory<Program> factory)
    : IClassFixture<WebApplicationFactory<Program>>
{
    [Fact]
    public async Task HealthEndpoint_Returns200Healthy()
    {
        using var client = factory.CreateClient();
        var response = await client.GetAsync("/healthz");

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        Assert.Equal("Healthy", await response.Content.ReadAsStringAsync());
    }

    [Fact]
    public async Task QuoteEndpoint_UsesOverriddenPricingFeed()
    {
        using var customFactory = factory.WithWebHostBuilder(builder =>
        {
            builder.ConfigureTestServices(services =>
            {
                services.RemoveAll<ITaxRateProvider>();
                services.AddSingleton<ITaxRateProvider>(new FixedTaxRateProvider(0.10m));
            });
        });

        using var client = customFactory.CreateClient();
        var quote = await client.GetFromJsonAsync<QuoteDto>("/api/quote?subtotal=100");

        Assert.NotNull(quote);
        Assert.Equal(110m, quote.Total);
    }
}

public static class PricingRules
{
    public static decimal ApplyDiscount(decimal price, decimal pct) =>
        pct is < 0 or > 100
            ? throw new ArgumentOutOfRangeException(nameof(pct))
            : price - (price * pct / 100m);
}

public interface ITaxRateProvider { decimal GetRate(); }
public sealed class FixedTaxRateProvider(decimal rate) : ITaxRateProvider { public decimal GetRate() => rate; }
public sealed record QuoteDto(decimal Subtotal, decimal Total);

// Note: Expose top-level Program.cs to the test project by adding at the bottom of Program.cs:
// public partial class Program;`,
        note: {
          bn: "টেস্ট রান করতে: `dotnet test`। আর প্রোডাকশন ইমেজ বিল্ড করতে: `docker build -t shop-api:1.0 .` — নিচের মাইক্রো-স্টেপ ৪-এ সম্পূর্ণ Chiseled Multi-Stage `Dockerfile` ও `.http` স্মোক-টেস্ট ফাইল দেওয়া আছে!",
          en: "Run unit & integration tests with `dotnet test`. Check Micro-Step 3 and Micro-Step 4 below for the companion `.http` smoke file and production chiseled multi-stage `Dockerfile`.",
        },
        runCmd: "dotnet test",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "xUnit `[Fact]` ও `[Theory]` দিয়ে দ্রুত ডোমেইন লজিক যাচাই করো", en: "Verify pure domain rules fast with xUnit `[Fact]` and `[Theory]`" },
        detail: {
          bn: "একক সিনারিওতে `[Fact]` আর একাধিক ইনপুট-আউটপুট টেবিলের জন্য `[Theory]` + `[InlineData]` ব্যবহার করো—কোনো I/O ছাড়া হাজার টেস্ট সেকেন্ডেই চলে।",
          en: "Use `[Fact]` for single assertions and `[Theory]` + `[InlineData]` for parameterized edge cases—thousands run in under a second.",
        },
      },
      {
        title: { bn: "`WebApplicationFactory<Program>` আসল ASP.NET Core পাইপলাইন টেস্ট করে", en: "`WebApplicationFactory<Program>` tests the real ASP.NET Core pipeline" },
        detail: {
          bn: "রাউটিং, অথ, JSON বাইন্ডিং, মিডলওয়্যার এবং হেলথ চেক—সবকিছুই ইন-মেমোরি `TestServer`-এ বাস্তব HTTP রিকোয়েস্টের মতো টেস্ট হয়; ডেটাবেসের জন্য Testcontainers ব্যবহার করো।",
          en: "Exercises real routing, middleware, serialization, and DI inside `TestServer`; pair with Testcontainers for authentic PostgreSQL/SQL Server integration tests.",
        },
      },
      {
        title: { bn: "Multi-Stage Dockerfile: `.csproj` আগে কপি করে `dotnet restore` ক্যাশ করো", en: "Multi-stage Dockerfiles: copy `*.csproj` and `dotnet restore` before `COPY . .`" },
        detail: {
          bn: "SDK ইমেজে বিল্ড করে শুধু `publish` আউটপুট `aspnet:8.0-noble-chiseled` (বা `alpine`) ইমেজে কপি করো—ইমেজ ~৮৫০MB থেকে ~১০৫MB-এ নেমে আসে!",
          en: "Build in `dotnet/sdk:8.0` and copy only `/app/publish` into `aspnet:8.0-noble-chiseled` or `alpine`—cutting image size from ~850 MB to ~105 MB.",
        },
      },
      {
        title: { bn: "নন-রুট `USER $APP_UID`, পোর্ট `8080`, ও `/healthz` প্রোব", en: "Non-root `USER $APP_UID`, port `8080`, and `/healthz` health checks" },
        detail: {
          bn: "কন্টেইনার কখনো `root` হিসেবে চালিও না; .NET 8+ ইমেজ ডিফল্টে পোর্ট `8080` ও নন-রুট ইউজারে চলে, আর `/healthz` + `/readyz` Kubernetes প্রোব সচল রাখে।",
          en: "Never run production containers as `root`; .NET 8+ defaults to port `8080` with `USER $APP_UID`, while `/healthz` and `/readyz` wire directly into Kubernetes probes.",
        },
      },
    ],
    tradeoffs: [
      {
        label: { bn: "প্রোডাকশন কন্টেইনার ইমেজ সাইজ", en: "Production Container Image Size" },
        c: { bn: "~2–8 MB (`scratch` বা `distroless/static` + static musl binary)", en: "~2–8 MB (`scratch` or `distroless/static` + static musl binary)" },
        rust: { bn: "~10–25 MB (`scratch` / `distroless/cc` + release musl binary)", en: "~10–25 MB (`scratch` / `distroless/cc` + release musl binary)" },
        csharp: { bn: "~105 MB (`aspnet:8.0-noble-chiseled` JIT) অথবা **~18–30 MB** (`PublishAot=true` + `runtime-deps:8.0-noble-chiseled`)", en: "~105 MB (`aspnet:8.0-noble-chiseled` JIT) or **~18–30 MB** (`PublishAot=true` + `runtime-deps:8.0-noble-chiseled`)" },
      },
      {
        label: { bn: "কোল্ড স্টার্ট ও পিক থ্রুপুট", en: "Cold Start & Peak Throughput" },
        c: { bn: "তাৎক্ষণিক (<5 ms); সম্পূর্ণ AOT নেটিভ কোড", en: "Instant (<5 ms); pure AOT native machine code" },
        rust: { bn: "তাৎক্ষণিক (<10 ms); LLVM AOT নেটিভ কোড, জিরো ওয়ার্মআপ", en: "Instant (<10 ms); LLVM AOT native code, zero warmup" },
        csharp: { bn: "JIT-এ ~80–250 ms (Tiered PGO ওয়ার্মআপে দুর্দান্ত পিক থ্রুপুট); Native AOT-তে ~15–30 ms", en: "~80–250 ms under JIT (Tiered PGO achieves stellar steady-state throughput); ~15–30 ms with Native AOT" },
      },
      {
        label: { bn: "র‍্যাম ফুটপ্রিন্ট (Idle / Load)", en: "Memory Footprint (Idle / Load)" },
        c: { bn: "সর্বনিম্ন (~2–10 MB); ম্যানুয়াল অ্যালোকেশন, কোনো GC নেই", en: "Lowest (~2–10 MB); manual allocation, zero GC overhead" },
        rust: { bn: "খুবই কম (~5–20 MB); ডিটারমিনিস্টিক RAII, কোনো GC পজ নেই", en: "Very low (~5–20 MB); deterministic RAII, zero GC pauses" },
        csharp: { bn: "মাঝারি (~35–80 MB JIT, Server/DATAS GC কনটেইনার লিমিট মেনে চলে); Native AOT-তে ~15–30 MB", en: "Moderate (~35–80 MB JIT with container-aware DATAS GC); ~15–30 MB under Native AOT" },
      },
      {
        label: { bn: "টেস্টিং ও কন্টেইনার ইকোসিস্টেম", en: "Testing & Container Ergonomics" },
        c: { bn: "ম্যানুয়াল CMake/CTest ও কাস্টম মকিং; ক্রস-কম্পাইলে libc ম্যাচিং ঝামেলার", en: "Manual CMake/CTest setup; libc/ABI matching during cross-compilation requires care" },
        rust: { bn: "`cargo test` বিল্ট-ইন; কম্পাইল টাইম তুলনামূলক বেশি কিন্তু সিঙ্গেল বাইনারি ডিপ্লয় সহজ", en: "Built-in `cargo test`; slower release compiles, effortless single-binary shipping" },
        csharp: { bn: "`dotnet test` + `WebApplicationFactory<Program>` + Testcontainers + অফিশিয়াল Microsoft চিজেলড ইমেজ ও বিল্ট-ইন `/healthz`", en: "`dotnet test` + `WebApplicationFactory<Program>` + Testcontainers + official Microsoft chiseled images & built-in `/healthz`" },
      },
      {
        label: { bn: "নিরাপত্তা ও সাপ্লাই-চেইন হার্ডেনিং", en: "Security & Supply-Chain Hardening" },
        c: { bn: "ক্ষুদ্র ইমেজ হলেও মেমোরি সেফটি বাগ (overflow/UAF) রিস্ক বেশি", en: "Tiny container surface, but highest risk of memory-safety CVEs (overflow/UAF)" },
        rust: { bn: "মেমোরি-সেফ + `scratch` ইমেজে শূন্য OS প্যাকেজ = ক্ষুদ্রতম অ্যাটাক সারফেস", en: "Memory-safe + zero OS packages in `scratch` = smallest combined attack surface" },
        csharp: { bn: "মেমোরি-সেফ + `noble-chiseled` (শেলবিহীন, নন-রুট `USER $APP_UID`) — এন্টারপ্রাইজ ক্লাউডে চমৎকার ব্যালেন্স", en: "Memory-safe + `noble-chiseled` (shell-less, non-root `USER $APP_UID`) — strong enterprise security balance" },
      },
    ],
    quiz: [
      {
        id: "dn-test-q1",
        question: {
          bn: "`xUnit`-এ `[Fact]` এবং `[Theory]` অ্যাট্রিবিউটের মধ্যে পার্থক্য কী?",
          en: "In `xUnit`, what is the difference between `[Fact]` and `[Theory]`?",
        },
        options: [
          { bn: "`[Fact]` শুধু অ্যাসিঙ্ক মেথডে চলে, `[Theory]` শুধু সিঙ্ক মেথডে", en: "`[Fact]` is for async tests and `[Theory]` is for sync tests" },
          { bn: "`[Fact]` একটি নির্দিষ্ট কন্ডিশন (প্যারামিটার ছাড়া) একবার টেস্ট করে, আর `[Theory]` ডেটা-ড্রিভেন—`[InlineData]` বা `[MemberData]` দিয়ে একই টেস্ট লজিক একাধিক ইনপুটে চালায়", en: "`[Fact]` verifies one parameterless invariant, whereas `[Theory]` is parameterized and executes the same test across multiple `[InlineData]` / `[MemberData]` cases" },
          { bn: "`[Theory]` ফেইল করলে CI বিল্ড ব্যর্থ হয় না", en: "Failing `[Theory]` tests are treated as warnings and never fail CI" },
          { bn: "`[Fact]` শুধু ইন্টিগ্রেশন টেস্টের জন্য", en: "`[Fact]` can only be used for integration tests" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "যখন একই ফাংশনের ৫–১০টি ইনপুট-আউটপুট এজ-কেস টেস্ট করতে চাও (যেমন ডিসকাউন্ট, ভ্যালিডেশন, ট্যাক্স), তখন `[Theory]` + `[InlineData]` ডুপ্লিকেট কোড ছাড়াই প্রতিটি কেস আলাদা টেস্ট হিসেবে রান করে।",
          en: "`[Theory]` pairs with `[InlineData]`, `[MemberData]`, or `[ClassData]` to run each input tuple as its own test case without copy-pasting methods.",
        },
      },
      {
        id: "dn-test-q2",
        question: {
          bn: "ASP.NET Core Minimal API (`Program.cs`) প্রজেক্টে `WebApplicationFactory<Program>` ব্যবহার করতে গেলে `CS0122: 'Program' is inaccessible` এরর কেন আসে এবং এর স্ট্যান্ডার্ড সমাধান কী?",
          en: "Why does referencing `WebApplicationFactory<Program>` in a test project often fail with `CS0122: 'Program' is inaccessible`, and what is the standard fix?",
        },
        options: [
          { bn: "টপ-লেভেল স্টেটমেন্ট কম্পাইলার দ্বারা `internal class Program` হিসেবে তৈরি হয়; `Program.cs`-এর শেষে `public partial class Program;` যোগ করলে (অথবা `InternalsVisibleTo` দিলে) টেস্ট প্রজেক্ট একে অ্যাক্সেস করতে পারে", en: "Top-level statements generate an `internal class Program`; adding `public partial class Program;` at the bottom of `Program.cs` (or configuring `InternalsVisibleTo`) exposes it cleanly to tests" },
          { bn: "`WebApplicationFactory` Minimal API সাপোর্ট করে না", en: "`WebApplicationFactory` does not support Minimal APIs" },
          { bn: "`Program.cs`-কে অবশ্যই `static` করতে হয়", en: "`Program.cs` must be marked `static`" },
          { bn: "টেস্ট প্রজেক্টে `Docker` ইনস্টল না থাকায় এই এরর হয়", en: "The error happens because Docker is not installed" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "কম্পাইলার টপ-লেভেল `Program.cs` থেকে `internal` ক্লাস বানায়। এক লাইনে `public partial class Program;` যোগ করাই Microsoft Learn-এর সুপারিশকৃত সবচেয়ে পরিষ্কার উপায়।",
          en: "The compiler synthesizes an `internal` `Program` class for top-level statements. Adding `public partial class Program;` makes it visible to `WebApplicationFactory<Program>`.",
        },
      },
      {
        id: "dn-test-q3",
        question: {
          bn: "Multi-stage `Dockerfile`-এ `COPY . .`-এর **আগে** `COPY [\"MyApi.csproj\", \"./\"]` এবং `RUN dotnet restore` লেখা হয় কেন?",
          en: "In a multi-stage `Dockerfile`, why should `COPY [\"MyApi.csproj\", \"./\"]` and `RUN dotnet restore` appear **before** `COPY . .`?",
        },
        options: [
          { bn: "কারণ `dotnet restore` `.cs` ফাইল থাকলে ক্র্যাশ করে", en: "Because `dotnet restore` crashes if `.cs` files are present" },
          { bn: "ডকার **লেয়ার ক্যাশিং**-এর জন্য—ফলে `.cs` কোড বদলালেও যতক্ষণ `.csproj` অপরিবর্তিত থাকে, `dotnet restore` লেয়ার ক্যাশ থেকে চলে এবং CI বিল্ড অনেক দ্রুত হয়", en: "For Docker **layer caching**—edits to `.cs` files will not invalidate the `dotnet restore` layer unless `.csproj` dependencies actually change, dramatically speeding up builds" },
          { bn: "এতে ফাইনাল কন্টেইনারের র‍্যাম ব্যবহার অর্ধেক হয়ে যায়", en: "It cuts runtime RAM usage in half" },
          { bn: "নাহলে HTTPS সার্টিফিকেট কাজ করে না", en: "Otherwise HTTPS certificates fail to load" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Docker প্রতিটি ইন্সট্রাকশনকে একটি লেয়ার হিসেবে ক্যাশ করে। আগে `.csproj` কপি করে রিস্টোর করলে প্রতিদিনের কোড পরিবর্তনে আর বারবার শত শত MB NuGet প্যাকেজ নামাতে হয় না।",
          en: "Docker invalidates cache starting at the first changed layer. Isolating `.csproj` + `dotnet restore` keeps package downloads cached across almost all code edits.",
        },
      },
      {
        id: "dn-test-q4",
        question: {
          bn: "প্রোডাকশনে `mcr.microsoft.com/dotnet/sdk:8.0`-এর বদলে `mcr.microsoft.com/dotnet/aspnet:8.0-noble-chiseled` ব্যবহার করার প্রধান সুবিধা কী?",
          en: "What is the primary benefit of deploying `mcr.microsoft.com/dotnet/aspnet:8.0-noble-chiseled` instead of `mcr.microsoft.com/dotnet/sdk:8.0` in production?",
        },
        options: [
          { bn: "চিজেলড ইমেজে Visual Studio প্রি-ইনস্টল থাকে", en: "The chiseled image includes Visual Studio pre-installed" },
          { bn: "ইমেজ সাইজ অনেক ছোট (~105 MB বনাম ~850 MB), এতে শেল (`bash`), `curl` বা কম্পাইলার নেই, এবং এটি নন-রুট `USER $APP_UID` হিসেবে চলে—ফলে CVE ও অ্যাটাক সারফেস নাটকীয়ভাবে কমে", en: "It is vastly smaller (~105 MB vs. ~850 MB), contains no shell (`bash`), `curl`, or compiler, and runs as non-root `USER $APP_UID`—drastically shrinking CVE and attack surface" },
          { bn: "চিজেলড ইমেজে ডেটাবেস লাগে না", en: "Chiseled images eliminate the need for a database" },
          { bn: "`dotnet/sdk` ইমেজ Linux-এ চলে না", en: "The `dotnet/sdk` image cannot run on Linux" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "চিজেলড (distroless) রানটাইম ইমেজে শুধু .NET রানটাইম চালানোর জন্য অত্যাবশ্যক বাইনারিগুলো থাকে—কোনো শেল বা প্যাকেজ ম্যানেজার না থাকায় সিকিউরিটি স্ক্যানে CVE প্রায় শূন্যে নেমে আসে।",
          en: "Chiseled images strip OS package managers, shells, and compilers, leaving only the minimal files required to run ASP.NET Core securely as a non-root user.",
        },
      },
      {
        id: "dn-test-q5",
        question: {
          bn: "PostgreSQL-এর ইউনিক ইনডেক্স, ফরেন-কী কনস্ট্রেইন্ট এবং SQL ট্রানজ্যাকশন যাচাই করার জন্য EF Core `UseInMemoryDatabase` ব্যবহার করলে কেন ঝুঁকি তৈরি হয়?",
          en: "Why is EF Core's `UseInMemoryDatabase` risky when testing PostgreSQL unique constraints, foreign keys, or SQL transactions?",
        },
        options: [
          { bn: "`UseInMemoryDatabase` আসলে রিলেশনাল ডেটাবেস নয়—এটি SQL, ফরেন-কী, ইউনিক কনস্ট্রেইন্ট বা ট্রানজ্যাকশন এনফোর্স করে না, ফলে টেস্ট পাস করলেও প্রোডাকশন PostgreSQL-এ কোড ক্র্যাশ করতে পারে", en: "`UseInMemoryDatabase` is not a relational engine—it ignores SQL translation, foreign keys, unique indexes, and transactions, giving false-positive tests that break on real PostgreSQL" },
          { bn: "`UseInMemoryDatabase` চালাতে ইন্টারনেট লাগে", en: "`UseInMemoryDatabase` requires an active internet connection" },
          { bn: "`UseInMemoryDatabase` `xUnit`-এ সাপোর্ট করে না", en: "`UseInMemoryDatabase` is incompatible with `xUnit`" },
          { bn: "এটি সবসময় `500` এরর দেয়", en: "It always throws HTTP `500`" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "সত্যিকারের ডেটাবেস আচরণ টেস্ট করতে Microsoft নিজেই `UseInMemoryDatabase` এড়িয়ে **Testcontainers** (`Testcontainers.PostgreSql`) বা অন্তত রিলেশনাল SQLite ইন-মেমোরি ব্যবহারের পরামর্শ দেয়।",
          en: "Microsoft explicitly recommends testing against the real database engine via **Testcontainers** (e.g., `Testcontainers.PostgreSql`) rather than EF Core's non-relational in-memory provider.",
        },
      },
    ],
    furtherReading: [
      {
        title: "Integration tests in ASP.NET Core (WebApplicationFactory)",
        author: "Microsoft Learn",
        section: { bn: "In-memory `TestServer`, DI overrides & `IClassFixture`", en: "In-memory `TestServer`, DI overrides & `IClassFixture`" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/aspnet/core/test/integration-tests",
      },
      {
        title: "Unit testing C# in .NET using dotnet test and xUnit",
        author: "Microsoft Learn",
        section: { bn: "`[Fact]`, `[Theory]`, `[InlineData]` & test organization", en: "`[Fact]`, `[Theory]`, `[InlineData]` & test organization" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-with-dotnet-test",
      },
      {
        title: "Containerize a .NET app (Multi-stage Dockerfiles & Chiseled images)",
        author: "Microsoft Learn",
        section: { bn: "Layer caching, non-root `USER $APP_UID` & port `8080`", en: "Layer caching, non-root `USER $APP_UID` & port `8080`" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/dotnet/core/docker/build-container",
      },
      {
        title: "Health checks in ASP.NET Core",
        author: "Microsoft Learn",
        section: { bn: "Liveness (`/healthz`) vs. Readiness (`/readyz`) probes", en: "Liveness (`/healthz`) vs. Readiness (`/readyz`) probes" },
        isFree: true,
        url: "https://learn.microsoft.com/en-us/aspnet/core/host-and-deploy/health-checks",
      },
    ],
    deepChapter: {
      primer: {
        title: {
          bn: "টেস্টিং ও প্রোডাকশন Docker-এর ৫টি মূল স্তম্ভ",
          en: "5 Core Pillars of .NET Testing & Production Containers",
        },
        intro: {
          bn: "কমিট থেকে প্রোডাকশন কন্টেইনার পর্যন্ত প্রতিটি ধাপ নিরাপদ ও দ্রুত রাখতে এই ৫টি ধারণা আয়ত্ত করো।",
          en: "Keep your path from commit to production fast, verifiable, and secure with these five foundational concepts.",
        },
        terms: [
          {
            term: "Testing Pyramid",
            meaning: {
              bn: "অনেক দ্রুত Unit Test (ভিত্তি) -> মাঝারি সংখ্যায় `WebApplicationFactory` Integration Test -> অল্প সংখ্যক End-to-End স্মোক টেস্ট।",
              en: "Many fast unit tests at the base, focused `WebApplicationFactory` integration tests in the middle, and a thin layer of E2E smoke tests on top.",
            },
          },
          {
            term: "xUnit [Fact] & [Theory]",
            meaning: {
              bn: "`[Fact]` একক টেস্ট কেসের জন্য, আর `[Theory]` একাধিক ডেটা রো (`[InlineData]`) চালানোর জন্য।",
              en: "`[Fact]` marks a single test case; `[Theory]` runs parameterized test cases via `[InlineData]` or `[MemberData]`.",
            },
          },
          {
            term: "WebApplicationFactory<Program>",
            meaning: {
              bn: "আসল ASP.NET Core অ্যাপকে ইন-মেমোরি `TestServer`-এ বুট করে `HttpClient` দিয়ে ইন্টিগ্রেশন টেস্ট চালানোর ফ্যাক্টরি।",
              en: "Boots your real ASP.NET Core app in an in-memory `TestServer` so tests send real HTTP requests through the full middleware pipeline.",
            },
          },
          {
            term: "Multi-Stage Dockerfile + Layer Cache",
            meaning: {
              bn: "SDK স্টেজে `.csproj` রিস্টোর ক্যাশ করে বিল্ড করা এবং শুধু `publish` ফাইলগুলো ছোট রানটাইম ইমেজে কপি করা।",
              en: "Caching `dotnet restore` in an SDK build stage and copying only compiled publish artifacts into a slim runtime stage.",
            },
          },
          {
            term: "Chiseled Image & /healthz",
            meaning: {
              bn: "শেলবিহীন, নন-রুট `aspnet:8.0-noble-chiseled` কন্টেইনার এবং অর্কেস্ট্রেটরের জন্য `/healthz` ও `/readyz` হেলথ এন্ডপয়েন্ট।",
              en: "Shell-less, non-root `aspnet:8.0-noble-chiseled` runtime paired with `/healthz` and `/readyz` probe endpoints.",
            },
          },
        ],
      },
      naiveExample: {
        heading: {
          bn: "অদক্ষ পদ্ধতি: সিঙ্গেল-স্টেজ SDK `Dockerfile` — ৮৫০MB, `root` ইউজার, প্রতিবার ক্যাশ বাস্ট!",
          en: "Anti-Pattern: Single-Stage SDK `Dockerfile` — 850 MB, Root User & Broken Cache",
        },
        intro: {
          bn: "দ্রুত কন্টেইনার বানাতে গিয়ে অনেকেই নিচের মতো এক-স্টেজের `Dockerfile` লেখে। দেখো এর ফলে কী কী বিপর্যয় ঘটে!",
          en: "Many teams start with a single-stage Dockerfile like this—look at the size, build speed, and security damage it causes.",
        },
        lang: "csharp",
        code: `// Anti-pattern Dockerfile (shown as reference snippet):
// FROM mcr.microsoft.com/dotnet/sdk:8.0
// WORKDIR /app
// COPY . .                      # Cache busts on EVERY .cs edit!
// RUN dotnet restore            # Re-downloads all NuGet packages every time!
// RUN dotnet build -c Release
// ENTRYPOINT ["dotnet", "run", "--project", "ShopApi.csproj"]
//
// Result: runs as root, ships C# compiler + bash + 850 MB SDK into production!`,
        output: `IMAGE SIZE: 862 MB | USER: root (uid=0) | REBUILD AFTER 1-LINE EDIT: 48.2s (cache miss)`,
        whyItFailed: [
          {
            bn: "প্রোডাকশন কন্টেইনারে পুরো ৮৬২MB `.NET SDK`, কম্পাইলার, `bash`, `curl` এবং সোর্স কোড ঢুকে গেছে—এবং `root` হিসেবে চলছে!",
            en: "Ships the entire 862 MB SDK, compilers, source code, and shells into production running as `root` (uid=0).",
          },
          {
            bn: "`COPY . .` আগে থাকায় প্রতিটি ১-লাইনের কোড এডিটে `dotnet restore` ক্যাশ নষ্ট হয়ে CI বিল্ড ৫–১০ গুণ ধীর করে দেয়।",
            en: "Placing `COPY . .` before `dotnet restore` busts Docker's layer cache on every code change.",
          },
        ],
      },
      microSteps: [
        {
          stepTitle: {
            bn: "ধাপ ১: `xUnit` ইউনিট টেস্ট (`[Fact]`, `[Theory]`, AAA প্যাটার্ন)",
            en: "Step 1: Fast Unit Tests With `xUnit` (`[Fact]`, `[Theory]` & AAA Pattern)",
          },
          explain: {
            bn: "Arrange -> Act -> Assert কাঠামোতে একটি পিওর ডোমেইন ভ্যালিডেটর `[Theory]` দিয়ে একাধিক এজ-কেসে যাচাই করো।",
            en: "Test pure domain logic with Arrange-Act-Assert and `[Theory]` + `[InlineData]` across normal and boundary inputs.",
          },
          lang: "csharp",
          code: `using Xunit;

public sealed class ShippingCalculatorTests
{
    [Theory]
    [InlineData(0.5, false, 5.00)]
    [InlineData(3.0, false, 12.50)]
    [InlineData(3.0, true, 0.00)] // Free shipping for VIP
    public void CalculateFee_MatchesPolicy(double weightKg, bool isVip, decimal expected)
    {
        // Arrange & Act
        decimal actual = ShippingCalculator.Compute(weightKg, isVip);

        // Assert
        Assert.Equal(expected, actual);
    }
}

public static class ShippingCalculator
{
    public static decimal Compute(double weightKg, bool isVip) =>
        isVip ? 0m : (weightKg <= 1.0 ? 5.00m : 5.00m + (decimal)(weightKg - 1.0) * 3.75m);
}`,
          output: `Passed! - Failed: 0, Passed: 3, Skipped: 0, Total: 3, Duration: 8 ms`,
          breakdown: [
            {
              bn: "৩টি `[InlineData]` রো ৩টি আলাদা টেস্ট কেস হিসেবে রিপোর্ট হয়—কোনো একটি ফেল করলে ঠিক কোন ইনপুটে ফেল করেছে তা সাথে সাথে জানা যায়।",
              en: "Each `[InlineData]` row reports as an individual test case so failures pinpoint the exact broken input immediately.",
            },
            {
              bn: "ডোমেইন লজিককে HTTP বা `DbContext` থেকে আলাদা রাখলে ইউনিট টেস্ট ৮ মিলিসেকেন্ডেই চলে!",
              en: "Keeping pure business rules decoupled from HTTP and `DbContext` lets unit tests complete in milliseconds.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ২: `WebApplicationFactory<Program>` + Testcontainers / Service Override",
            en: "Step 2: Integration Testing With `WebApplicationFactory<Program>` & Overrides",
          },
          explain: {
            bn: "আসল `Program.cs` বুট করে `ConfigureTestServices` দিয়ে শুধু ডেটাবেস কানেকশন স্ট্রিং (যেমন Testcontainers PostgreSQL) বা এক্সটার্নাল পেমেন্ট গেটওয়ে ফ্যাক ওভাররাইড করো।",
            en: "Boot the real `Program.cs` pipeline while swapping only external boundaries (e.g., pointing EF Core at a Testcontainers PostgreSQL container or faking a third-party gateway).",
          },
          lang: "csharp",
          code: `using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.AspNetCore.TestHost;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;

public sealed class CustomApiFactory : WebApplicationFactory<Program>
{
    public string TestConnectionString { get; init; } = "Host=localhost;Port=5432;Database=testdb";

    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        builder.UseEnvironment("Testing");
        builder.ConfigureTestServices(services =>
        {
            // Swap external payment client with deterministic fake, keep real middleware/routing/auth!
            services.RemoveAll<IEmailSender>();
            services.AddSingleton<IEmailSender, NoOpEmailSender>();
        });
    }
}

public interface IEmailSender { Task SendAsync(string to, string subject); }
public sealed class NoOpEmailSender : IEmailSender
{
    public Task SendAsync(string to, string subject) => Task.CompletedTask;
}`,
          output: `TestServer booted with real routing, auth, and DI; IEmailSender replaced with NoOpEmailSender.`,
          breakdown: [
            {
              bn: "`IClassFixture<CustomApiFactory>` ব্যবহার করলে পুরো টেস্ট ক্লাসে হোস্ট একবারই বুট হয়—ফলে ইন্টিগ্রেশন টেস্ট অনেক দ্রুত চলে।",
              en: "Sharing `CustomApiFactory` via `IClassFixture<T>` boots the host once per test class instead of rebuilding DI on every test method.",
            },
            {
              bn: "`Testcontainers.PostgreSql` যোগ করে `IAsyncLifetime` ইমপ্লিমেন্ট করলে প্রতিটি টেস্ট রানে একটি সত্যিকারের ডিসপোজেবল PostgreSQL কন্টেইনার তৈরি হয়ে রান শেষে মুছে যায়!",
              en: "Implement `IAsyncLifetime` with `Testcontainers.PostgreSql` to spin up a real ephemeral Postgres container and tear it down automatically after tests finish.",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৩: `.http` ফাইল দিয়ে দ্রুত API স্মোক টেস্ট ও `/healthz` এন্ডপয়েন্ট",
            en: "Step 3: Quick API Smoke Tests With `.http` Files & `/healthz` Probes",
          },
          explain: {
            bn: "Postman ছাড়াই গিট রিপোতে থাকা একটি `.http` ফাইল দিয়ে টিমের সবাই Visual Studio, Rider বা VS Code থেকে এক ক্লিকে `/healthz` ও API এন্ডপয়েন্ট টেস্ট করতে পারে।",
            en: "Check a `.http` file into Git so every teammate can smoke-test `/healthz` and API routes directly from Visual Studio, Rider, or VS Code.",
          },
          lang: "csharp",
          code: `// Program.cs health check registration:
// builder.Services.AddHealthChecks();
// app.MapHealthChecks("/healthz");

// File: ShopApi.http (commit directly to your repo!)
// @host = http://localhost:8080
//
// ### 1. Liveness health probe
// GET {{host}}/healthz
// Accept: text/plain
//
// ### 2. Fetch price quote
// GET {{host}}/api/quote?subtotal=100
// Accept: application/json
//
// ### 3. Create order with Idempotency-Key
// POST {{host}}/api/orders
// Content-Type: application/json
// Idempotency-Key: 550e8400-e29b-41d4-a716-446655440000
//
// { "sku": "BOOK-01", "quantity": 2 }`,
          output: `HTTP/1.1 200 OK
Content-Type: text/plain

Healthy`,
          breakdown: [
            {
              bn: "`.http` ফাইলগুলো প্লেইন টেক্সট হওয়ায় Git PR-এ রিভিউ করা যায় এবং নতুন ডেভেলপারদের জন্য জীবন্ত ডকুমেন্টেশন হিসেবে কাজ করে।",
              en: "`.http` files live in Git alongside your code, stay diffable in PRs, and double as executable endpoint documentation.",
            },
            {
              bn: "`/healthz` (Liveness) কোনো এক্সটার্নাল DB চেক ছাড়াই দ্রুত `200 Healthy` দেবে; আর `/readyz` (Readiness) ডেটাবেস/Redis সংযোগ যাচাই করবে।",
              en: "Keep `/healthz` (liveness) lightweight with no external dependencies, and put DB/Redis checks on `/readyz` (readiness).",
            },
          ],
        },
        {
          stepTitle: {
            bn: "ধাপ ৪: প্রোডাকশন Multi-Stage Chiseled `Dockerfile` (লেয়ার-ক্যাশড, নন-রুট, পোর্ট `8080`)",
            en: "Step 4: Production Multi-Stage Chiseled `Dockerfile` (Cached, Non-Root, Port `8080`)",
          },
          explain: {
            bn: "দেখো কীভাবে দুটি স্টেজ আলাদা করে `.csproj` রিস্টোর ক্যাশ করা হয় এবং `aspnet:8.0-noble-chiseled` নন-রুট ইমেজে মাত্র ~১০৫MB প্রোডাকশন কন্টেইনার তৈরি হয়।",
            en: "Separate the build and runtime stages, cache `.csproj` restore, and publish into Microsoft's shell-less, non-root `aspnet:8.0-noble-chiseled` image.",
          },
          lang: "csharp",
          code: `// File: Dockerfile (Production Multi-Stage + Chiseled Non-Root)
// # Stage 1: Build & Publish
// FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
// WORKDIR /src
//
// # Copy ONLY project files first so Docker caches NuGet restore!
// COPY ["src/ShopApi/ShopApi.csproj", "src/ShopApi/"]
// RUN dotnet restore "src/ShopApi/ShopApi.csproj"
//
// # Now copy source and publish without re-restoring
// COPY . .
// WORKDIR "/src/src/ShopApi"
// RUN dotnet publish "ShopApi.csproj" -c Release -o /app/publish --no-restore /p:UseAppHost=false
//
// # Stage 2: Minimal Non-Root Chiseled Runtime (no bash, no curl, ~105 MB)
// FROM mcr.microsoft.com/dotnet/aspnet:8.0-noble-chiseled AS final
// WORKDIR /app
// EXPOSE 8080
// USER $APP_UID
// COPY --from=build /app/publish .
// ENTRYPOINT ["dotnet", "ShopApi.dll"]`,
          output: `IMAGE SIZE: 106 MB | USER: app (uid=1654, non-root) | REBUILD AFTER 1-LINE EDIT: 3.1s (restore CACHED!)`,
          breakdown: [
            {
              bn: "ইমেজ সাইজ ৮৬২MB থেকে নেমে **১০৬MB** (৮৮% ছোট!), আর কোড এডিটের পর রিবিল্ড ৪৮ সেকেন্ড থেকে নেমে **৩.১ সেকেন্ড**!",
              en: "Image footprint drops from 862 MB down to **106 MB** (88% smaller), and incremental rebuilds drop from 48s to **3.1s** thanks to `.csproj` layer caching.",
            },
            {
              bn: "যদি চিজেলড ইমেজে `curl` না থাকে, তবে Docker `HEALTHCHECK`-এর বদলে Kubernetes-এর নেটিভ `httpGet: { path: /healthz, port: 8080 }` প্রোব ব্যবহার করো (আর Alpine ইমেজে চাইলে `wget`/`curl` ব্যবহার করা যায়)।",
              en: "Because chiseled images omit `curl`/`wget`, configure Kubernetes native `httpGet` probes on `/healthz:8080` (or use `aspnet:8.0-alpine` if Docker-native `HEALTHCHECK` CLI tools are required).",
            },
          ],
        },
      ],
      symbolWarning: {
        title: {
          bn: "Testing ও Docker কমান্ড কুইক চিটশিট",
          en: "Testing & Docker Quick Cheat Sheet",
        },
        items: [
          {
            symbol: "[Fact] / [Theory]",
            context: { bn: "xUnit Test Attributes", en: "xUnit Test Attributes" },
            meaning: {
              bn: "`[Fact]` একক টেস্ট; `[Theory]` + `[InlineData]` ডেটা-ড্রিভেন মাল্টি-কেস টেস্ট।",
              en: "`[Fact]` runs one fixed case; `[Theory]` + `[InlineData]` runs parameterized cases.",
            },
          },
          {
            symbol: "WebApplicationFactory<Program>",
            context: { bn: "ASP.NET Core Integration Testing", en: "ASP.NET Core Integration Testing" },
            meaning: {
              bn: "আসল অ্যাপকে ইন-মেমোরি `TestServer`-এ বুট করে `WithWebHostBuilder` দিয়ে DI ওভাররাইড করার সুবিধা দেয়।",
              en: "Boots the real app in an in-memory `TestServer` with `WithWebHostBuilder` for targeted DI overrides.",
            },
          },
          {
            symbol: "COPY *.csproj + dotnet restore",
            context: { bn: "Dockerfile Layer Caching", en: "Dockerfile Layer Caching" },
            meaning: {
              bn: "`COPY . .`-এর আগে রেখে NuGet রিস্টোর ক্যাশ করে—CI বিল্ড বহুগুণ দ্রুত হয়।",
              en: "Placed before `COPY . .` to cache NuGet package restore across source-code edits.",
            },
          },
          {
            symbol: "aspnet:8.0-noble-chiseled",
            context: { bn: "Hardened Runtime Base Image", en: "Hardened Runtime Base Image" },
            meaning: {
              bn: "শেলবিহীন, নন-রুট (`USER $APP_UID`), পোর্ট `8080` ডিফল্ট এবং ~105 MB-এর অফিশিয়াল Microsoft রানটাইম ইমেজ।",
              en: "Official shell-less, non-root (`USER $APP_UID`), port-`8080`, ~105 MB production runtime image.",
            },
          },
        ],
      },
      expressionInspector: [
        {
          expr: "[Theory, InlineData(100, 10, 90)]",
          type: "xUnit Attribute Pair",
          value: "Generates 1 parameterized test case per InlineData",
          explanation: {
            bn: "একই টেস্ট মেথডকে বিভিন্ন ইনপুট ও এক্সপেক্টেড আউটপুটে বারবার চালায়—রিডানড্যান্ট টেস্ট কোড কমায়।",
            en: "Feeds input/expected tuples into one clean test method without duplicating test boilerplate.",
          },
        },
        {
          expr: "factory.WithWebHostBuilder(b => b.ConfigureTestServices(...))",
          type: "WebApplicationFactory<Program>",
          value: "Derived factory with overridden DI registrations",
          explanation: {
            bn: "অ্যাপের `Program.cs` রেজিস্ট্রেশনের *পরে* রান হয়, তাই টেস্ট ডাবল বা Testcontainer সহজেই আসল সার্ভিস রিপ্লেস করতে পারে।",
            en: "Executes *after* `Program.cs` service registration so test doubles cleanly replace production services.",
          },
        },
        {
          expr: "app.MapHealthChecks(\"/healthz\")",
          type: "IEndpointConventionBuilder",
          value: "200 Healthy / 503 Unhealthy probe endpoint",
          explanation: {
            bn: "Kubernetes liveness/readiness প্রোব এবং লোড ব্যালান্সার হেলথ চেকের স্ট্যান্ডার্ড এন্ডপয়েন্ট।",
            en: "Exposes a standard `200 Healthy` / `503 Unhealthy` endpoint for load balancers and Kubernetes probes.",
          },
        },
        {
          expr: "FROM mcr.microsoft.com/dotnet/aspnet:8.0-noble-chiseled",
          type: "Dockerfile Base Image",
          value: "~105 MB distroless, non-root, port 8080",
          explanation: {
            bn: "বিল্ড স্টেজের SDK বাদ দিয়ে শুধু রানটাইম ও নন-রুট ইউজারসহ প্রোডাকশন ইমেজ তৈরি করে।",
            en: "Provides a minimal distroless runtime stage without the SDK, shell, or root privileges.",
          },
        },
      ],
      walkthroughTitle: {
        bn: "টেস্টিং ও Docker-এর ৩টি মারাত্মক প্রোডাকশন ফাঁদ",
        en: "3 Costly Production Traps in .NET Testing & Docker",
      },
      traps: [
        {
          title: {
            bn: "Trap 1: `Program.cs`-এ `public partial class Program;` না থাকায় `WebApplicationFactory<Program>` কম্পাইল না হওয়া",
            en: "Trap 1: Missing `public partial class Program;` Breaks `WebApplicationFactory<Program>`",
          },
          severity: "compile-error",
          lang: "csharp",
          incorrectCode: `// In ShopApi/Program.cs (top-level statements):
var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();
app.MapHealthChecks("/healthz");
app.Run();
// No partial class declaration -> compiler emits 'internal class Program'!`,
          errorOutput: `error CS0122: 'Program' is inaccessible due to its protection level
error CS0051: Inconsistent accessibility: parameter type 'WebApplicationFactory<Program>' is less accessible`,
          correctCode: `// At the very bottom of ShopApi/Program.cs:
app.Run();

public partial class Program;`,
          explanation: {
            bn: "টপ-লেভেল `Program.cs` ডিফল্টে `internal` হওয়ায় আলাদা টেস্ট প্রজেক্ট থেকে `WebApplicationFactory<Program>` রেফারেন্স করা যায় না। নিচে এক লাইন `public partial class Program;` যোগ করলেই সমাধান!",
            en: "Top-level `Program.cs` generates an `internal` class. Append `public partial class Program;` at the end of `Program.cs` so test assemblies can reference it cleanly.",
          },
        },
        {
          title: {
            bn: "Trap 2: `.dockerignore` না থাকায় `bin/`, `obj/`, ও `.env` কন্টেইনারে কপি হয়ে যাওয়া!",
            en: "Trap 2: Missing `.dockerignore` Leaks Local `bin/`, `obj/`, and `.env` Into Docker Context",
          },
          severity: "security",
          lang: "csharp",
          incorrectCode: `// Project root has NO .dockerignore file!
// Running 'docker build .' sends:
//   - 400 MB of local Windows bin/ & obj/ folders (breaking Linux restore paths!)
//   - .git history
//   - .env / appsettings.Development.json with local secrets!`,
          errorOutput: `MSB3021 / NU1105: Unable to find project information (Windows paths inside Linux obj/ folder) + leaked secrets in build context!`,
          correctCode: `// File: .dockerignore (mandatory in every containerized .NET repo!)
// **/.git
// **/.vs
// **/bin/
// **/obj/
// **/.env*
// **/Dockerfile*
// **/*.user`,
          explanation: {
            bn: "`.dockerignore` না থাকলে তোমার Windows-এর `obj/` ফাইল Linux ডকার বিল্ডে ঢুকে পাথ এরর ঘটায়, বিল্ড কনটেক্সট বিশাল করে, এবং `.env` সিক্রেট ইমেজ লেয়ারে ফাঁস হওয়ার ঝুঁকি তৈরি করে!",
            en: "Always include a `.dockerignore` excluding `bin/`, `obj/`, `.git`, and `.env*` so host build artifacts never corrupt Linux container builds or leak secrets.",
          },
        },
        {
          title: {
            bn: "Trap 3: `UseInMemoryDatabase` দিয়ে রিলেশনাল SQL কনস্ট্রেইন্ট টেস্ট করার ভ্রান্ত আত্মবিশ্বাস",
            en: "Trap 3: False Confidence From EF Core `UseInMemoryDatabase` on Relational Queries",
          },
          severity: "crash",
          lang: "csharp",
          incorrectCode: `// BUG: In-memory EF provider ignores UNIQUE constraints, foreign keys, and raw SQL!
services.AddDbContext<AppDbContext>(opt => opt.UseInMemoryDatabase("FakeDb"));
// Test inserting duplicate unique Email PASSES locally, then crashes with 23505 in Postgres!`,
          errorOutput: `Production PostgresException (23505): duplicate key value violates unique constraint "IX_Users_Email"`,
          correctCode: `// CORRECT: Use Testcontainers.PostgreSql to run tests against real PostgreSQL!
// var pg = new PostgreSqlBuilder().WithImage("postgres:16-alpine").Build();
// await pg.StartAsync();
// services.AddDbContext<AppDbContext>(opt => opt.UseNpgsql(pg.GetConnectionString()));`,
          explanation: {
            bn: "পিওর ডোমেইন লজিক ইউনিট টেস্ট করো, আর ডেটাবেস-নির্ভর ইন্টিগ্রেশন টেস্টে Testcontainers দিয়ে আসল PostgreSQL/SQL Server কন্টেইনার চালাও—তাহলে কনস্ট্রেইন্ট, মাইগ্রেশন ও SQL ট্রান্সলেশন ১০০% বাস্তবসম্মত থাকবে।",
            en: "EF Core's in-memory provider skips relational semantics. Use Testcontainers in integration tests so migrations, indexes, foreign keys, and SQL translation match production.",
          },
        },
      ],
      advancedDive: {
        heading: {
          bn: "Kubernetes Liveness বনাম Readiness প্রোব এবং .NET 8/9 Native AOT কন্টেইনার",
          en: "Kubernetes Liveness vs. Readiness Probes & .NET 8/9 Native AOT Containers",
        },
        intro: {
          bn: "সাধারণ চিজেলড ইমেজের পরের ধাপ হলো স্মার্ট হেলথ প্রোব ডিজাইন এবং সার্ভারলেস/এজ কাজের জন্য Native AOT কন্টেইনার।",
          en: "Take containerized .NET even further with properly separated health probes and ultra-compact Native AOT builds.",
        },
        blocks: [
          {
            title: {
              bn: "১. Liveness (`/healthz`) বনাম Readiness (`/readyz`) আলাদা রাখো",
              en: "1. Separate Liveness (`/healthz`) From Readiness (`/readyz`)",
            },
            body: {
              bn: "কখনোই Liveness প্রোবে ডেটাবেস চেক দিও না! নইলে ডেটাবেস ৫ সেকেন্ডের জন্য ধীর হলে Kubernetes তোমার সব ওয়েব পড ক্র্যাশ-লুপে রিস্টার্ট করতে থাকবে (Cascading Outage)। Liveness শুধু `\"live\"` (প্রসেস বেঁচে আছে কিনা) বলবে, আর Readiness (`tags: [\"ready\"]`) ডেটাবেস ও Redis যাচাই করে শুধু ট্র্যাফিক রুট করা থামাবে।",
              en: "Never put a database check in a liveness probe—if the DB blips for 5 seconds, Kubernetes will restart every healthy web pod in a restart storm. Keep `/healthz` dependency-free and put DB/Redis checks on `/readyz`.",
            },
            lang: "csharp",
            code: `using Microsoft.AspNetCore.Diagnostics.HealthChecks;

builder.Services.AddHealthChecks()
    .AddCheck("self", () => Microsoft.Extensions.Diagnostics.HealthChecks.HealthCheckResult.Healthy(), tags: ["live"])
    .AddCheck("database", () => Microsoft.Extensions.Diagnostics.HealthChecks.HealthCheckResult.Healthy(), tags: ["ready"]);

app.MapHealthChecks("/healthz", new HealthCheckOptions { Predicate = r => r.Tags.Contains("live") });
app.MapHealthChecks("/readyz", new HealthCheckOptions { Predicate = r => r.Tags.Contains("ready") });`,
          },
          {
            title: {
              bn: "২. .NET 8/9 Native AOT (`PublishAot=true`) — ১৮–৩০MB চিজেলড ইমেজ!",
              en: "2. .NET 8/9 Native AOT (`PublishAot=true`) — 18–30 MB Chiseled Images",
            },
            body: {
              bn: "Minimal APIs ও gRPC-র মতো সোর্স-জেনারেটেড অ্যাপে `<PublishAot>true</PublishAot>` চালু করলে পুরো অ্যাপ নেটিভ মেশিন কোডে কম্পাইল হয়ে যায়। তখন রানটাইম স্টেজে `aspnet` ইমেজও লাগে না—মাত্র ~15–25 MB-এর `mcr.microsoft.com/dotnet/runtime-deps:8.0-noble-chiseled` ইমেজেই চলে এবং ~20 ms-এ কোল্ড স্টার্ট হয়!",
              en: "Enabling `<PublishAot>true</PublishAot>` on Minimal APIs compiles directly to native code so you can swap `aspnet` for `runtime-deps:8.0-noble-chiseled`, shrinking images to ~18–30 MB with ~20 ms cold starts.",
            },
          },
        ],
        checklist: [
          {
            bn: "ইউনিট টেস্টে `xUnit` `[Fact]`/`[Theory]` এবং HTTP পাইপলাইন টেস্টে `WebApplicationFactory<Program>` ব্যবহার করেছি।",
            en: "Covered domain logic with fast `xUnit` tests and HTTP pipelines with `WebApplicationFactory<Program>`.",
          },
          {
            bn: "Multi-stage `Dockerfile`-এ `.csproj` কপি করে `dotnet restore` আগে চালিয়ে লেয়ার ক্যাশ নিশ্চিত করেছি।",
            en: "Isolated `*.csproj` + `dotnet restore` before `COPY . .` in a multi-stage `Dockerfile`.",
          },
          {
            bn: "প্রোডাকশন ইমেজে `aspnet:8.0-noble-chiseled` (বা `alpine`), নন-রুট `USER $APP_UID`, এবং `.dockerignore` যুক্ত করেছি।",
            en: "Targeted a non-root chiseled/alpine runtime (`USER $APP_UID`, port `8080`) and added a strict `.dockerignore`.",
          },
          {
            bn: "Liveness (`/healthz`) ও Readiness (`/readyz`) হেলথ প্রোব আলাদা করে কনফিগার করেছি।",
            en: "Separated dependency-free liveness (`/healthz`) from dependency-checked readiness (`/readyz`).",
          },
        ],
      },
      practicePrompt: {
        title: {
          bn: "মিনি চ্যালেঞ্জ: `/healthz` ও `/api/ping` ইন্টিগ্রেশন টেস্ট + Chiseled Dockerfile",
          en: "Mini Challenge: `/healthz` & `/api/ping` Integration Test + Chiseled Dockerfile",
        },
        prompt: {
          bn: "একটি `xUnit` ইন্টিগ্রেশন টেস্ট ক্লাস লেখো যা `IClassFixture<WebApplicationFactory<Program>>` নিয়ে `/healthz` এন্ডপয়েন্টে `200 OK` ও `\"Healthy\"` যাচাই করে এবং `WithWebHostBuilder` দিয়ে একটি `IClock` সার্ভিস ওভাররাইড করে `/api/ping`-এ নির্ধারিত টাইমস্ট্যাম্প যাচাই করে।",
          en: "Write an `xUnit` integration test class using `IClassFixture<WebApplicationFactory<Program>>` that verifies `/healthz` returns `200 OK` (`\"Healthy\"`) and uses `WithWebHostBuilder` to override `IClock` so `/api/ping` returns a deterministic timestamp.",
        },
        hint: {
          bn: "`ConfigureTestServices` এর ভেতরে `services.RemoveAll<IClock>()` ও `services.AddSingleton<IClock>(new FixedClock(...))` ব্যবহার করে `CreateClient()` নাও।",
          en: "Inside `ConfigureTestServices`, call `services.RemoveAll<IClock>()` and register a `FixedClock`, then call `CreateClient().GetFromJsonAsync<PingResponse>(\"/api/ping\")`.",
        },
        lang: "csharp",
        sampleSolution: `using System.Net;
using System.Net.Http.Json;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.AspNetCore.TestHost;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;
using Xunit;

public interface IClock { DateTimeOffset UtcNow { get; } }
public sealed class FixedClock(DateTimeOffset fixedTime) : IClock { public DateTimeOffset UtcNow => fixedTime; }
public sealed record PingResponse(string Status, DateTimeOffset ServerTime);

public sealed class HealthAndPingTests(WebApplicationFactory<Program> factory)
    : IClassFixture<WebApplicationFactory<Program>>
{
    [Fact]
    public async Task Healthz_Returns200Healthy()
    {
        using var client = factory.CreateClient();
        var res = await client.GetAsync("/healthz");

        Assert.Equal(HttpStatusCode.OK, res.StatusCode);
        Assert.Equal("Healthy", await res.Content.ReadAsStringAsync());
    }

    [Fact]
    public async Task Ping_ReturnsDeterministicClockTime()
    {
        var expected = new DateTimeOffset(2026, 1, 15, 12, 0, 0, TimeSpan.Zero);

        using var custom = factory.WithWebHostBuilder(b => b.ConfigureTestServices(s =>
        {
            s.RemoveAll<IClock>();
            s.AddSingleton<IClock>(new FixedClock(expected));
        }));

        using var client = custom.CreateClient();
        var body = await client.GetFromJsonAsync<PingResponse>("/api/ping");

        Assert.NotNull(body);
        Assert.Equal("ok", body.Status);
        Assert.Equal(expected, body.ServerTime);
    }
}`,
      },
      nextBridge: {
        text: {
          bn: "অভিনন্দন! তুমি **ASP.NET Core Tier 3** সম্পূর্ণ করলে—Minimal APIs, Options/HttpClient, Auth/JWT, Caching/Polly v8, Workers/SignalR/gRPC, এবং xUnit + Chiseled Docker! **এবার প্রবেশ করো Tier 4 (Top 1% .NET Internals)-এ—চল শুরু করি CLR, IL, RyuJIT ও Boxing-এর ভেতরের মেকানিজম দিয়ে!**",
          en: "Congratulations—you just completed **ASP.NET Core Tier 3** from Minimal APIs and Auth to Resilience, SignalR/gRPC, and Chiseled Docker! **Ready for Tier 4 (Top 1% .NET Internals)? Let's open the hood of the CLR, IL, RyuJIT, and Boxing!**",
        },
        nextSlug: "dotnet-clr-il-ryujit-pgo",
        nextTitle: {
          bn: "CLR, IL, RyuJIT ও Boxing Internals",
          en: "CLR, IL, RyuJIT & Boxing Internals",
        },
      },
    },
  },
];
