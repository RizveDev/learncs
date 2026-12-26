import type { DeepChapterContent } from "@/types/content";

export const DOTNET_DI_DEEP: DeepChapterContent = {
  primer: {
    title: {
      bn: "ASP.NET Core DI ও Pipeline-এর ৫টি মূল শব্দ",
      en: "5 Terms That Unlock ASP.NET Core DI & Middleware",
    },
    intro: {
      bn: "প্রোডাকশন .NET কোডবেস দেখলে `AddScoped`, `IServiceProvider`, Middleware ইত্যাদি শব্দ বারবার আসে। এক নজরে প্রতিটি শব্দ পরিষ্কার করে নাও।",
      en: "Every real ASP.NET Core project revolves around these five ideas. Learn them once and every `Program.cs` file reads cleanly.",
    },
    terms: [
      {
        term: "DI (Dependency Injection)",
        meaning: {
          bn: "ক্লাসের ভেতরে `new Service()` না লিখে, বাইরের কনস্ট্রাক্টর থেকে প্রয়োজনীয় ডিপেন্ডেন্সি গ্রহণ করার নিয়ম।",
          en: "Supplying a class's dependencies from the outside (usually via constructor) instead of calling `new` inside it.",
        },
      },
      {
        term: "IoC Container",
        meaning: {
          bn: "`IServiceCollection` / `IServiceProvider`—একটি কেন্দ্রীয় রেজিস্ট্রি যা ঠিক করে কোন ইন্টারফেসের বদলে কোন ক্লাস তৈরি ও শেয়ার হবে।",
          en: "The central factory (`IServiceCollection`/`IServiceProvider`) that knows how to construct and manage service graphs.",
        },
      },
      {
        term: "Lifetime",
        meaning: {
          bn: "একটি সার্ভিস অবজেক্ট কতক্ষণ বেঁচে থাকবে: `Transient` (প্রতিবার নতুন), `Scoped` (প্রতি HTTP রিকোয়েস্টে একটি), `Singleton` (পুরো অ্যাপে একটি)।",
          en: "How long a created instance lives: `Transient` (per resolve), `Scoped` (per HTTP request), or `Singleton` (app lifetime).",
        },
      },
      {
        term: "Middleware Pipeline",
        meaning: {
          bn: "HTTP রিকোয়েস্ট কন্ট্রোলারে পৌঁছানোর আগে ও রেসপন্স ফেরার সময় যে ধারাবাহিক স্তরগুলোর (Logging → Auth → Endpoint) ভেতর দিয়ে যায়।",
          en: "An ordered chain of delegates (`UseExceptionHandler`, `UseAuthentication`, `UseAuthorization`, endpoints) wrapping every request.",
        },
      },
      {
        term: "Captive Dependency",
        meaning: {
          bn: "একটি দীর্ঘজীবী `Singleton` সার্ভিস যদি স্বল্পজীবী `Scoped` সার্ভিসকে (যেমন `DbContext`) আটকে রাখে—ভয়ংকর থ্রেড/স্টেট বাগ!",
          en: "A subtle bug where a long-lived `Singleton` captures a short-lived `Scoped` service (like `DbContext`) and never lets it go.",
        },
      },
    ],
  },

  naiveExample: {
    heading: {
      bn: "অ্যান্টি-প্যাটার্ন: কন্ট্রোলার বা সার্ভিসের ভেতরে সরাসরি `new` লেখা",
      en: "Anti-Pattern: Hardcoding `new SqlOrderRepo()` Inside a Service",
    },
    intro: {
      bn: "প্রজেক্টের শুরুতে সরাসরি `new` লেখা সহজ মনে হয়। কিন্তু ইউনিট টেস্ট বা ডাটাবেস বদলাতে গেলেই পুরো সিস্টেম ভেঙে পড়ে!",
      en: "Writing `new` directly looks harmless on day one—until you need unit tests, mocks, or a database change.",
    },
    lang: "csharp",
    code: `public class OrderService
{
    // Tightly coupled! Cannot swap, mock, or share DbContext lifetime.
    private readonly SqlOrderRepo _repo = new SqlOrderRepo();
    private readonly SmtpEmailSender _email = new SmtpEmailSender();

    public void PlaceOrder(Order order)
    {
        _repo.Save(order);
        _email.Send(order.CustomerEmail, "Confirmed!");
    }
}`,
    output: `Pain points discovered in production:
1. Unit tests send real emails & fail without SQL Server running.
2. Changing SMTP -> SendGrid forces editing every business class.
3. No shared HTTP-request transaction scope across repositories.`,
    whyItFailed: [
      {
        bn: "`OrderService` নিজেই সিদ্ধান্ত নিচ্ছে কোন ডাটাবেস ও ইমেইল প্রোভাইডার চলবে (violates Dependency Inversion Principle)।",
        en: "`OrderService` is glued to concrete infrastructure classes instead of abstractions.",
      },
      {
        bn: "কোনো ফ্যাক্টরি/কনটেইনার না থাকায় কনস্ট্রাকশন, `IDisposable` ক্লিনআপ ও টেস্ট মকিং সবই কঠিন হয়ে যায়।",
        en: "Without a container managing lifetimes, testing requires real infrastructure and cleanup gets messy.",
      },
    ],
  },

  microSteps: [
    {
      stepTitle: {
        bn: "ধাপ ১: ইন্টারফেস তৈরি করো (`IOrderRepo`)",
        en: "Step 1: Define an Abstraction (`IOrderRepo`)",
      },
      explain: {
        bn: "বিজনেস লজিককে বলো সে *কী চায়*—ডাটাবেসটা SQL না Postgres তা তার জানার দরকার নেই।",
        en: "Describe *what* your business logic needs—hide SQL, SMTP, or HTTP implementation details behind an interface.",
      },
      lang: "csharp",
      code: `public interface IOrderRepo
{
    Task SaveAsync(Order order, CancellationToken ct);
}

public interface IEmailSender
{
    Task SendAsync(string to, string subject, CancellationToken ct);
}`,
      output: `(Clean contract layer — zero dependency on EF Core or SMTP packages)`,
      breakdown: [
        {
          bn: "এখন টেস্টে সহজেই `FakeOrderRepo` বসিয়ে মিলিসেকেন্ডে ইউনিট টেস্ট চালানো যাবে।",
          en: "Tests can plug in an in-memory `FakeOrderRepo` and run in milliseconds.",
        },
      ],
    },
    {
      stepTitle: {
        bn: "ধাপ ২: কনস্ট্রাক্টর ইনজেকশন ব্যবহার করো",
        en: "Step 2: Inject Dependencies via Constructor",
      },
      explain: {
        bn: "`OrderService` আর `new` করবে না—প্রয়োজনীয় ডিপেন্ডেন্সিগুলো তার কনস্ট্রাক্টরে চাইবে।",
        en: "Stop calling `new` inside `OrderService`; declare required collaborators in the constructor instead.",
      },
      lang: "csharp",
      code: `public sealed class OrderService(IOrderRepo repo, IEmailSender email)
{
    public async Task PlaceOrderAsync(Order order, CancellationToken ct)
    {
        await repo.SaveAsync(order, ct);
        await email.SendAsync(order.CustomerEmail, "Confirmed!", ct);
    }
}`,
      output: `(Dependencies are now 100% explicit and testable)`,
      breakdown: [
        {
          bn: "C# 12+ primary constructor কোডকে আরও সংক্ষিপ্ত ও পরিষ্কার রাখে।",
          en: "C# 12+ primary constructors make constructor injection concise and readable.",
        },
      ],
    },
    {
      stepTitle: {
        bn: "ধাপ ৩: সঠিক Lifetime দিয়ে `Program.cs`-এ রেজিস্টার করো",
        en: "Step 3: Register Services With the Right Lifetime",
      },
      explain: {
        bn: "প্রতিটি ডিপেন্ডেন্সি তার স্টেট অনুযায়ী `Transient`, `Scoped`, বা `Singleton` হিসেবে রেজিস্টার করতে হয়।",
        en: "Choose the shortest lifetime that matches how state is shared: stateless, per-request, or app-wide.",
      },
      lang: "csharp",
      code: `var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDbContext<AppDbContext>();          // Scoped (1 per request)
builder.Services.AddScoped<IOrderRepo, SqlOrderRepo>(); // Scoped (shares DbContext!)
builder.Services.AddTransient<OrderService>();          // Transient (lightweight)
builder.Services.AddSingleton<IClock, SystemClock>();   // Singleton (thread-safe!)

var app = builder.Build();`,
      output: `info: Microsoft.Hosting.Lifetime[14]
      Now listening on: https://localhost:5001`,
      breakdown: [
        {
          bn: "`DbContext` থ্রেড-সেফ নয়, তাই এটি সবসময় **Scoped**।",
          en: "EF Core `DbContext` is NOT thread-safe—always keep it **Scoped** per HTTP request.",
        },
        {
          bn: "`Singleton` সার্ভিসকে অবশ্যই ১০০% thread-safe হতে হবে।",
          en: "Any `Singleton` is shared by every concurrent request, so it must be thread-safe.",
        },
      ],
    },
    {
      stepTitle: {
        bn: "ধাপ ৪: Middleware-এর সঠিক ক্রম সাজাও",
        en: "Step 4: Order the HTTP Middleware Pipeline Correctly",
      },
      explain: {
        bn: "Middleware উপরের থেকে নিচে ঠিক যেভাবে লেখা থাকে, রিকোয়েস্ট সেভাবেই চলে! Auth ভুল জায়গায় থাকলে নিরাপত্তা ফাঁকা হয়ে যায়।",
        en: "Middleware runs strictly in registration order. Swapping authentication and authorization breaks security silently!",
      },
      lang: "csharp",
      code: `app.UseExceptionHandler();   // 1. Catch all downstream exceptions
app.UseHttpsRedirection();   // 2. Enforce TLS
app.UseRouting();            // 3. Match route metadata
app.UseAuthentication();     // 4. Identify WHO the user is
app.UseAuthorization();      // 5. Check WHAT they may do
app.MapControllers();        // 6. Execute endpoint
app.Run();`,
      output: `Request -> ExceptionHandler -> HTTPS -> Routing -> AuthN -> AuthZ -> Controller -> Response`,
      breakdown: [
        {
          bn: "প্রথমে `UseAuthentication()` না চললে `User.Identity` ফাঁকা থাকবে এবং `[Authorize]` সবসময় `401` ফিরাবে।",
          en: "`UseAuthentication()` must run before `UseAuthorization()`, otherwise `HttpContext.User` is anonymous.",
        },
      ],
    },
  ],

  symbolWarning: {
    title: {
      bn: "এক নজরে ৩টি Lifetime বনাম `IDisposable`",
      en: "Quick Comparison: The 3 DI Lifetimes & Disposal",
    },
    items: [
      {
        symbol: "AddTransient",
        context: { bn: "প্রতিবার ইনজেক্ট হলে নতুন", en: "New instance every resolve" },
        meaning: {
          bn: "হালকা ও স্টেটলেস হেল্পারের জন্য সেরা। রিকোয়েস্ট শেষে container `IDisposable` কল করে।",
          en: "Best for lightweight stateless services; container still disposes tracked `IDisposable`s at scope end.",
        },
      },
      {
        symbol: "AddScoped",
        context: { bn: "প্রতি HTTP রিকোয়েস্টে ১টি", en: "1 instance per HTTP request" },
        meaning: {
          bn: "একই রিকোয়েস্টে একাধিক ক্লাস একই `DbContext` ও ট্রানজ্যাকশন শেয়ার করে; রিকোয়েস্ট শেষে `Dispose()` হয়।",
          en: "Shares one instance (and DB transaction) across a request; disposed automatically when the response finishes.",
        },
      },
      {
        symbol: "AddSingleton",
        context: { bn: "পুরো অ্যাপ্লিকেশনে ১টি", en: "1 instance for app lifetime" },
        meaning: {
          bn: "ক্যাশ, কনফিগ বা ক্লকের জন্য সেরা। কখনো `Scoped` সার্ভিস ইনজেক্ট কোরো না!",
          en: "For caches, config, or clocks. Must be thread-safe and must NEVER capture a `Scoped` service.",
        },
      },
      {
        symbol: "IHttpClientFactory",
        context: { bn: "HttpClient বিশেষ নিয়ম", en: "Special rule for HttpClient" },
        meaning: {
          bn: "ম্যানুয়ালি `new HttpClient()` করলে socket exhaustion হয়—`AddHttpClient<T>()` ব্যবহার করো।",
          en: "Never create `new HttpClient()` per request (socket exhaustion). Always use `AddHttpClient<T>()`.",
        },
      },
    ],
  },

  expressionInspector: [
    {
      expr: "AddScoped<IRepo, Repo>()",
      type: "IServiceCollection",
      value: "1 per HTTP request",
      explanation: {
        bn: "একই রিকোয়েস্টে কন্ট্রোলার ও সার্ভিস দুজনেই হুবহু একই `Repo` ইনস্ট্যান্স পাবে।",
        en: "Both controller and service receive the exact same `Repo` instance inside one HTTP request.",
      },
    },
    {
      expr: "app.UseAuthentication()",
      type: "Middleware",
      value: "Sets HttpContext.User",
      explanation: {
        bn: "JWT টোকেন বা কুকি যাচাই করে রিকোয়েস্টের সাথে ইউজার আইডেন্টিটি যুক্ত করে।",
        en: "Validates JWT/cookie credentials and populates `HttpContext.User`.",
      },
    },
    {
      expr: "app.UseAuthorization()",
      type: "Middleware",
      value: "Returns 401/403 if denied",
      explanation: {
        bn: "ইউজারের রোল বা পলিসি চেক করে; অনুমতি না থাকলে এখানেই শর্ট-সার্কিট করে রেসপন্স পাঠায়।",
        en: "Enforces `[Authorize]` policies and short-circuits with `401`/`403` when denied.",
      },
    },
    {
      expr: "IServiceScopeFactory",
      type: "Singleton Helper",
      value: "Safe scope in Singleton",
      explanation: {
        bn: "`BackgroundService` বা `Singleton`-এর ভেতরে নিরাপদে নতুন `Scoped` `DbContext` খোলার অফিসিয়াল উপায়।",
        en: "Official way for a `Singleton` or `BackgroundService` to create a fresh `Scoped` `DbContext` safely.",
      },
    },
  ],

  traps: [
    {
      title: {
        bn: "Trap 1: Captive Dependency — `Singleton`-এর ভেতরে `Scoped DbContext`",
        en: "Trap 1: Captive Dependency (`Scoped` Injected Into `Singleton`)",
      },
      severity: "crash",
      lang: "csharp",
      incorrectCode: `// Registered as AddSingleton<OrderWorker>()
public class OrderWorker(AppDbContext db) // DANGER: DbContext is Scoped!
{
    public Task RunAsync() => db.Orders.ToListAsync();
}`,
      errorOutput: `System.InvalidOperationException: Cannot consume scoped service 'AppDbContext' from singleton 'OrderWorker'.`,
      correctCode: `// Inject IServiceScopeFactory instead!
public class OrderWorker(IServiceScopeFactory scopeFactory)
{
    public async Task RunAsync()
    {
        using var scope = scopeFactory.CreateScope();
        var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
        await db.Orders.ToListAsync();
    }
}`,
      explanation: {
        bn: "`Singleton`-এ `DbContext` ঢোকালে তা সারা জীবন বেঁচে থাকে এবং একাধিক থ্রেড একসাথে একই কানেকশন ব্যবহার করে ডাটা করাপ্ট করে! `IServiceScopeFactory` প্রতিবার নিরাপদ স্কোপ দেয়।",
        en: "Capturing a `Scoped` `DbContext` inside a `Singleton` breaks thread safety and leaks tracked entities forever. Create a short-lived scope using `IServiceScopeFactory`.",
      },
    },
    {
      title: {
        bn: "Trap 2: Auth Middleware ভুল ক্রমে বসানো (`UseAuthorization` আগে)",
        en: "Trap 2: Registering `UseAuthorization` Before `UseAuthentication`",
      },
      severity: "security",
      lang: "csharp",
      incorrectCode: `app.UseAuthorization();  // runs BEFORE user is identified!
app.UseAuthentication();
app.MapControllers();`,
      errorOutput: `HTTP/1.1 401 Unauthorized (even with a valid Bearer JWT token!)`,
      correctCode: `app.UseAuthentication(); // 1. Identify user
app.UseAuthorization();  // 2. Enforce policies
app.MapControllers();`,
      explanation: {
        bn: "রোল বা পলিসি যাচাইয়ের আগেই যদি ইউজার কে তা না জানা যায়, তবে বৈধ টোকেনও কাজ করবে না!",
        en: "Authorization inspects `HttpContext.User`. If authentication hasn't populated it yet, every valid token gets rejected.",
      },
    },
    {
      title: {
        bn: "Trap 3: DI-এর দেওয়া `IDisposable` সার্ভিস নিজে হাতে `Dispose()` করা",
        en: "Trap 3: Manually Disposing a Container-Owned Service",
      },
      severity: "crash",
      lang: "csharp",
      incorrectCode: `public class ReportController(AppDbContext db) : ControllerBase
{
    public IActionResult Get()
    {
        var data = db.Reports.ToList();
        db.Dispose(); // WRONG: other services in this request still need db!
        return Ok(data);
    }
}`,
      errorOutput: `System.ObjectDisposedException: Cannot access a disposed context instance.`,
      correctCode: `public class ReportController(AppDbContext db) : ControllerBase
{
    public IActionResult Get()
    {
        return Ok(db.Reports.ToList());
        // Let ASP.NET Core dispose 'db' cleanly when the request ends.
    }
}`,
      explanation: {
        bn: "যে সার্ভিস তৈরি করেছে (DI container), সেই তাকে `Dispose()` করবে—নিজে হাতে করলে একই রিকোয়েস্টের পরের মিডলওয়্যার বা সার্ভিস ক্র্যাশ করে।",
        en: "Rule of thumb: whoever creates an object owns disposing it. Disposing container-injected services breaks downstream consumers.",
      },
    },
  ],

  advancedDive: {
    heading: {
      bn: "`.NET 8+ Keyed Services`, Startup Validation ও Production Guardrails",
      en: "`.NET 8+` Keyed Services, Startup Validation & Production Guardrails",
    },
    intro: {
      bn: "বড় এন্টারপ্রাইজ সিস্টেমে একই ইন্টারফেসের একাধিক ইমপ্লিমেন্টেশন ও দ্রুত বুট-টাইম বাগ ধরা অত্যন্ত গুরুত্বপূর্ণ।",
      en: "Senior .NET teams catch DI wiring bugs at startup instead of at 3 AM in production.",
    },
    blocks: [
      {
        title: {
          bn: "১. Keyed Services (.NET 8+)",
          en: "1. Keyed Services (.NET 8+)",
        },
        body: {
          bn: "একই `IPaymentGateway` ইন্টারফেসের `stripe` ও `bkash` দুটি ইমপ্লিমেন্টেশন পরিষ্কারভাবে ইনজেক্ট করতে Keyed Services ব্যবহার করো।",
          en: "Register multiple implementations of the same interface under keys and inject exactly the one you need.",
        },
        lang: "csharp",
        code: `builder.Services.AddKeyedScoped<IPayment, StripePayment>("stripe");
builder.Services.AddKeyedScoped<IPayment, LocalGateway>("local");

public class Checkout([FromKeyedServices("stripe")] IPayment gateway) { }`,
      },
      {
        title: {
          bn: "২. Startup-এ `ValidateOnBuild` ও `ValidateScopes`",
          en: "2. Fail Fast at Startup With `ValidateScopes` & `ValidateOnBuild`",
        },
        body: {
          bn: "Development-এ ASP.NET Core এগুলো নিজেই চালু রাখে। প্রোডাকশন CI/CD-তেও চালু রাখলে captive dependency বা মিসিং রেজিস্ট্রেশন সাথে সাথে ধরা পড়বে।",
          en: "Enable scope and build validation so missing registrations or captive dependencies crash immediately during deployment checks, never on live traffic.",
        },
        lang: "csharp",
        code: `builder.Host.UseDefaultServiceProvider(options =>
{
    options.ValidateScopes = true;
    options.ValidateOnBuild = true;
});`,
      },
    ],
    checklist: [
      {
        bn: "কোনো `Singleton`-এ কখনো `Scoped` সার্ভিস সরাসরি ইনজেক্ট কোরো না—`IServiceScopeFactory` ব্যবহার করো।",
        en: "Never inject `Scoped` services directly into `Singleton`s—use `IServiceScopeFactory`.",
      },
      {
        bn: "`new HttpClient()` নয়, সবসময় `AddHttpClient<T>()` ব্যবহার করো।",
        en: "Use `AddHttpClient<T>()` (`IHttpClientFactory`) instead of `new HttpClient()`.",
      },
      {
        bn: "`UseExceptionHandler` সবার আগে এবং `UseAuthentication` সবসময় `UseAuthorization`-এর আগে রাখো।",
        en: "Place exception handling first and `UseAuthentication()` strictly before `UseAuthorization()`.",
      },
      {
        bn: "CI/CD পাইপলাইনে `ValidateOnBuild = true` দিয়ে বুট-টাইম DI টেস্ট করো।",
        en: "Verify container graphs in CI using `ValidateOnBuild = true` and `ValidateScopes = true`.",
      },
    ],
  },

  practicePrompt: {
    title: {
      bn: "মিনি চ্যালেঞ্জ: `BackgroundService` ঠিক করো",
      en: "Mini Challenge: Fix a Broken `BackgroundService`",
    },
    prompt: {
      bn: "একটি `CleanupWorker : BackgroundService` প্রতি ৫ মিনিটে `AppDbContext` দিয়ে পুরোনো সেশন মুছতে চায়। এটি `Singleton` হিসেবে চলে—কীভাবে নিরাপদে `AppDbContext` ব্যবহার করবে?",
      en: "A `CleanupWorker : BackgroundService` (Singleton) needs to purge expired rows from `AppDbContext` (Scoped) every 5 minutes. Write the safe pattern.",
    },
    hint: {
      bn: "কনস্ট্রাক্টরে `IServiceScopeFactory` ইনজেক্ট করে লুপের প্রতিটি iteration-এ `using var scope = ...CreateScope();` করো।",
      en: "Inject `IServiceScopeFactory` and open a fresh `using var scope` inside each timer tick.",
    },
    lang: "csharp",
    sampleSolution: `public sealed class CleanupWorker(IServiceScopeFactory scopeFactory) : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken ct)
    {
        using var timer = new PeriodicTimer(TimeSpan.FromMinutes(5));
        while (await timer.WaitForNextTickAsync(ct))
        {
            using var scope = scopeFactory.CreateScope();
            var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
            await db.Sessions.Where(s => s.ExpiresAt < DateTime.UtcNow).ExecuteDeleteAsync(ct);
        }
    }
}`,
  },

  nextBridge: {
    text: {
      bn: "DI ও Middleware দিয়ে তোমার ASP.NET Core অ্যাপ এখন নিরাপদ ও পরিষ্কার। **কিন্তু রিকোয়েস্ট যখন EF Core দিয়ে ডাটাবেসে যায়, তখন N+1 কুয়েরি কীভাবে পারফরম্যান্স ধ্বংস করে?** চলো দেখি EF Core & SQL Tuning চ্যাপ্টারে!",
      en: "Your DI container and middleware pipeline are now rock-solid. **Next, what happens when requests hit SQL Server or Postgres?** Let's diagnose N+1 queries and B-Tree indexing next.",
    },
    nextSlug: "efcore-sql-query-tuning",
    nextTitle: { bn: "EF Core ও SQL Tuning", en: "EF Core & SQL Tuning" },
  },

  extraTradeoffs: [
    {
      label: { bn: "DI Culture", en: "DI Ecosystem Style" },
      c: { bn: "ফাংশন পয়েন্টার ও কনটেক্সট স্ট্রাক্ট (ম্যানুয়াল)", en: "Explicit function pointers & context structs" },
      rust: { bn: "জেনেরিকস/traits (`T: Repo`) ও `Arc<dyn Repo>`", en: "Zero-cost trait bounds (`T: Repo`) or `Arc<dyn Repo>`" },
      csharp: { bn: "বিল্ট-ইন IoC Container (`IServiceCollection`)", en: "Built-in runtime IoC container (`IServiceCollection`)" },
    },
    {
      label: { bn: "Dispatch Cost", en: "Dispatch Overhead" },
      c: { bn: "ন্যূনতম (ইনডাইরেক্ট ফাংশন কল)", en: "Minimal (indirect call)" },
      rust: { bn: "শূন্য (`impl Trait` static dispatch)", en: "Zero-cost with static dispatch (`impl Trait`)" },
      csharp: { bn: "খুব কম (ভার্চুয়াল কল + JIT devirtualization)", en: "Very low (interface dispatch + JIT)" },
    },
    {
      label: { bn: "Lifetime Safety", en: "Lifetime Safety" },
      c: { bn: "সম্পূর্ণ প্রোগ্রামারের দায়িত্ব", en: "Manual programmer responsibility" },
      rust: { bn: "কম্পাইল টাইমে নিশ্চিত", en: "Verified at compile time" },
      csharp: { bn: "স্টার্টআপে `ValidateScopes` দিয়ে ধরা যায়", en: "Caught at startup via `ValidateScopes`" },
    },
  ],

  extraQuiz: [
    {
      id: "di-q2",
      question: {
        bn: "একটি `Singleton` সার্ভিসে সরাসরি `Scoped` `DbContext` ইনজেক্ট করলে কী সমস্যা হয়?",
        en: "What bug occurs when you inject a `Scoped` `DbContext` directly into a `Singleton`?",
      },
      options: [
        { bn: "Captive Dependency — `DbContext` সারা জীবন আটকে থাকে ও থ্রেড-সেফটি নষ্ট হয়", en: "Captive Dependency — `DbContext` is trapped forever and loses thread safety" },
        { bn: "অ্যাপের ফন্ট বড় হয়ে যায়", en: "UI fonts scale incorrectly" },
        { bn: "JSON সিরিয়ালাইজেশন বন্ধ হয়ে যায়", en: "JSON serialization stops working" },
      ],
      correctIndex: 0,
      explanation: {
        bn: "`DbContext` থ্রেড-সেফ নয় এবং প্রতি রিকোয়েস্টে নতুন হওয়া উচিত। `Singleton`-এ সবসময় `IServiceScopeFactory` ব্যবহার করো।",
        en: "`DbContext` is non-thread-safe and designed per request. Always resolve it via `IServiceScopeFactory` from a `Singleton`.",
      },
    },
    {
      id: "di-q3",
      question: {
        bn: "বৈধ JWT টোকেন পাঠানো সত্ত্বেও যদি সব রিকোয়েস্ট `401 Unauthorized` দেয়, কোন Middleware ক্রমটি সন্দেহ করবে?",
        en: "If valid JWT tokens keep returning `401`, which middleware mistake should you check first?",
      },
      options: [
        { bn: "`UseAuthorization()` আগে এবং `UseAuthentication()` পরে লেখা", en: "`UseAuthorization()` registered before `UseAuthentication()`" },
        { bn: "`UseHttpsRedirection()` সবার শেষে লেখা", en: "`UseHttpsRedirection()` missing at the very end" },
        { bn: "`AddTransient` ব্যবহার করা", en: "Using `AddTransient` instead of `AddSingleton`" },
      ],
      correctIndex: 0,
      explanation: {
        bn: "আগে Authentication ইউজারকে শনাক্ত করে, পরে Authorization তার অনুমতি যাচাই করে।",
        en: "Authentication must populate `HttpContext.User` before Authorization inspects it.",
      },
    },
    {
      id: "di-q4",
      question: {
        bn: "কোন `HttpClient` ব্যবহারটি ASP.NET Core প্রোডাকশনের জন্য সঠিক?",
        en: "Which pattern prevents socket exhaustion when calling external APIs in ASP.NET Core?",
      },
      options: [
        { bn: "প্রতি মেথডে `using var client = new HttpClient();`", en: "Calling `new HttpClient()` inside every request method" },
        { bn: "`builder.Services.AddHttpClient<T>()` (`IHttpClientFactory`)", en: "`builder.Services.AddHttpClient<T>()` (`IHttpClientFactory`)" },
        { bn: "`DbContext`-এর ভেতরে সকেট খোলা", en: "Opening raw sockets inside `DbContext`" },
      ],
      correctIndex: 1,
      explanation: {
        bn: "`IHttpClientFactory` কানেকশন পুল ও DNS রিফ্রেশ দুটোই স্বয়ংক্রিয়ভাবে ম্যানেজ করে।",
        en: "`IHttpClientFactory` pools handlers safely and rotates them to respect DNS updates.",
      },
    },
    {
      id: "di-q5",
      question: {
        bn: "DI কনটেইনারের মাধ্যমে পাওয়া `AppDbContext`-এ কন্ট্রোলার অ্যাকশনের ভেতর `db.Dispose()` কল করা উচিত কি?",
        en: "Should a controller manually call `db.Dispose()` on an injected `AppDbContext`?",
      },
      options: [
        { bn: "হ্যাঁ, প্রতি লাইনের পর ডাকতে হবে", en: "Yes, after every query" },
        { bn: "না — কনটেইনার রিকোয়েস্ট শেষে নিজেই `Dispose()` করবে", en: "No — the DI container owns disposing services it created" },
        { bn: "শুধু শুক্রবারে", en: "Only on `POST` endpoints" },
      ],
      correctIndex: 1,
      explanation: {
        bn: "কনটেইনার তৈরি করেছে তাই ক্লিনআপও তার দায়িত্ব; আগেভাগে Dispose করলে `ObjectDisposedException` হয়।",
        en: "Disposing early causes `ObjectDisposedException` for any other code running in the same request scope.",
      },
    },
  ],
};
