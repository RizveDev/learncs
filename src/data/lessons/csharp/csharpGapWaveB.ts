import type { BiText, LessonData, ReadingRef } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

const REF_NSUB: ReadingRef = {
  title: "NSubstitute Official Documentation",
  author: "NSubstitute",
  section: t("Substitute.For<T>(), Returns, Received & Arg Matchers", "Substitute.For<T>(), Returns, Received & Arg Matchers"),
  isFree: true,
  url: "https://nsubstitute.github.io/",
};

const REF_AZ_FUNC: ReadingRef = {
  title: "Microsoft Learn — Azure Functions .NET Isolated Worker Guide",
  author: "Microsoft",
  section: t("DI, Middleware, Triggers & Bindings (.NET 9/10)", "DI, Middleware, Triggers & Bindings (.NET 9/10)"),
  isFree: true,
  url: "https://learn.microsoft.com/azure/azure-functions/dotnet-isolated-process-guide",
};

export const CSHARP_GAP_WAVE_B_LESSONS: LessonData[] = [
  // 1. Unit Testing Mocking: NSubstitute vs Moq
  {
    slug: "dotnet-mocking-moq-nsubstitute",
    stageId: 1,
    order: 147,
    codeMode: "tri-lang",
    csharpCurriculumTier: 4,
    title: t(
      "C#/.NET Mocking মাস্টারি: NSubstitute বনাম Moq, Fakes ও Over-Mocking ফাঁদ",
      "C#/.NET Mocking: NSubstitute vs Moq, Fakes & Over-Mocking Traps",
    ),
    shortTitle: t("Mocking: Moq & NSubstitute", "Mocking: Moq & NSubstitute"),
    summary: t(
      "প্রকৃত AAA ইউনিট টেস্ট! **NSubstitute** (`Substitute.For<T>()`) বনাম **Moq** (`Mock<T>`), async `Returns`/`ThrowsAsync` ভুল, **কখন Mock করবে আর কখন Fake / Testcontainers**, এবং **EF Core `DbContext` মক না করার নিয়ম**!",
      "Write clean, non-brittle .NET tests: compare NSubstitute vs Moq, catch async setup/verify traps, know when to use Fakes or Testcontainers instead of mocking EF Core `DbContext`.",
    ),
    readMinutes: 18,
    difficulty: "Intermediate",
    prerequisites: ["dotnet-aspnetcore-di"],
    whyItMatters: t(
      "অনেকে EF Core `DbContext` ও প্রতিটা ইন্টারনাল ক্লাস মক করে এমন ভঙ্গুর টেস্ট লেখে যা রিফ্যাক্টর করলেই ভেঙে যায় — অথচ আসল SQL বাগ একটাও ধরে না!",
      "Over-mocking couples tests to implementation details and hides real EF Core SQL translation bugs that only Testcontainers catch.",
    ),
    mentalModel: {
      heading: t("সীমান্তে মক (HTTP/Email/Payment) · ভেতরে আসল লজিক/Testcontainers (DB)", "Mock Boundaries, Never Your Database Engine"),
      paragraphs: [
        t(
          "**NSubstitute বনাম Moq:** **NSubstitute** ক্লিন রিডেবল সিনট্যাক্স দেয় (`repo.GetAsync(1).Returns(order)`), আলাদা `Setup`/`Object` বয়লারপ্লেট নেই। **Moq** পুরোনো অনেক কোডবেসে আছে (`mock.Setup(...).ReturnsAsync(...)`) — কিন্তু ২০২৩ সালের SponsorLink বিতর্কের পর বহু টিম NSubstitute-এ সরে গেছে!",
          "**NSubstitute vs Moq:** NSubstitute offers succinct AAA syntax with zero `.Object` wrapper; Moq remains widespread in legacy suites.",
        ),
        t(
          "**Mock না করে Fake / Testcontainers:** বাইরের HTTP/Stripe গেটওয়ে মক করো। কিন্তু **PostgreSQL/SQL Server কুয়েরি** টেস্ট করতে মক বা InMemory DB নয় — আসল **`Testcontainers`** চালাও!",
          "**Don't Mock What You Don't Own:** Mock external HTTP/PSP ports; test database queries against real Postgres/SQL Server via Testcontainers.",
        ),
      ],
      analogy: t("সিনেমায় বাইরের আবহাওয়া নকল (Mock) করা চলে, কিন্তু গাড়ির ব্রেক (DB query/business rule) আসলটাই টেস্ট করতে হয়!", "Stub the external weather; always test your real brakes."),
    },
    predictPuzzle: {
      prompt: t("তুমি `EF Core InMemory` দিয়ে `ExecuteUpdateAsync` ও `ILIKE` কুয়েরি টেস্ট করে সবুজ পাস পেলে, কিন্তু প্রোডাকশনে ক্র্যাশ! কেন?", "Unit tests using EF Core InMemory pass green, yet production crashes on `ExecuteUpdateAsync` & raw SQL. Why?"),
      answer: t("**EF Core InMemory আসল রিলেশনাল DB নয়!** এটি কোনো ট্রানজ্যাকশন, FK constraint, `ExecuteUpdate` বা SQL ট্রান্সলেশন চেক করে না। রিলেশনাল টেস্টে **Testcontainers** ব্যবহার করো!", "**EF InMemory skips SQL translation, transactions, and constraints!** Always use Testcontainers for repository tests."),
    },
    visualizerId: "dotnet-pipeline",
    visualizerIntro: t("DI ইন্টারফেস ও টেস্ট সিম বাউন্ডারি দেখে নাও।", "Visualize clean DI port boundaries for test doubles."),
    codeExample: {
      title: t("NSubstitute Clean AAA Test — C# / Rust / C", "Mocking & Test Doubles — C# / Rust / C"),
      description: t("অ্যাসিঙ্ক সাবস্টিটিউট ও `Received(1)` ভেরিফিকেশন।", "Succinct NSubstitute test verifying a single email dispatch."),
      c: {
        code: `/* C uses cmocka or linker -Wl,--wrap=send_email for the same seam */
#include <stdio.h>
int main(void) { puts("Test seams work across C, Rust, and C#!"); return 0; }`,
        note: t("সব ভাষাতেই এক্সটার্নাল I/O ইন্টারফেসের পেছনে রাখলে টেস্ট সহজ হয়।", "Isolate side effects behind narrow ports."),
        runCmd: "gcc mt.c -o mt && ./mt",
      },
      rust: {
        code: `trait Mailer { fn send(&self, to: &str); }
struct FakeMailer;
impl Mailer for FakeMailer { fn send(&self, to: &str) { println!("fake sent to {to}"); } }
fn main() { FakeMailer.send("a@b.com"); }`,
        note: t("Rust-এ `mockall` বা সহজ হাতে লেখা `Fake` স্ট্রাক্ট সবচেয়ে জনপ্রিয়।", "Prefer simple hand-written fakes over complex macro mocks."),
        runCmd: "rustc mt.rs && ./mt",
      },
      csharp: {
        code: `public interface IMailer { Task SendAsync(string to); }
public class OrderSvc(IMailer mailer) {
    public Task ConfirmAsync(string email) => mailer.SendAsync(email);
}
// NSubstitute:
// var mailer = Substitute.For<IMailer>();
// await new OrderSvc(mailer).ConfirmAsync("u@x.com");
// await mailer.Received(1).SendAsync("u@x.com");
Console.WriteLine("NSubstitute: clean AAA without .Object boilerplate!");`,
        note: t("মনে রেখো: `Received()`-এ ভুল `Arg.Any<string>()` দিলে `OrderSvc` ইমেল না পাল্টালেও টেস্ট পাস হয়ে যায়!", "Assert meaningful arguments—not blind `Arg.Any<T>()` everywhere."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("Test Behavior, Not Internals", "Avoid Brittle Mocks"), detail: t("প্রাইভেট/ইন্টারনাল কল কাউন্ট না মেপে ফাইনাল আউটপুট বা স্টেট টেস্ট করো।", "Refactors shouldn't break passing tests.") },
      { title: t("EF Core InMemory নিষিদ্ধ", "Use Testcontainers"), detail: t("ট্রানজ্যাকশন, কনস্ট্রেইন্ট ও SQL অনুবাদ শুধু আসল DB-তেই প্রমাণ হয়।", "Test real SQL with Dockerized Postgres/SQL Server.") },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("NSubstitute", "NSubstitute"), c: t("সহজ AAA সিনট্যাক্স, নো `.Object`", "Clean syntax & OSS"), rust: t("ডাইনামিক প্রক্সির হালকা ওভারহেড", "Proxy setup"), csharp: t("নতুন সব .NET 8/9/10 প্রজেক্ট", "New .NET suites") },
      { label: t("Moq", "Moq"), c: t("পুরোনো বিশাল ডকস/উদাহরণ", "Legacy familiarity"), rust: t("`.Object` ও ভার্বোস `Setup`", "Verbose syntax"), csharp: t("বিদ্যমান লিগ্যাসি কোডবেস", "Existing Moq repos") },
    ],
    quiz: [
      { id: "cs-mk-1", question: t("`await mailer.Received(1).SendAsync(\"a@b.com\")` লেখার বদলে `await` ছাড়া লিখলে কী ঝুঁকি?", "Forgetting `await` on async mock setup/verify assertions can cause:"), options: [t("Syntax error", "Syntax error"), t("রেস/ফ্লেকি টেস্ট বা সাইলেন্ট ফলস-পজিটিভ!", "Flaky race or unawaited assertion warnings"), t("Fast execution", "Faster"), t("GC crash", "GC crash")], correctIndex: 1, explanation: t("Async মেথডে সবসময় `await` রাখো।", "Always await async verification calls."), },
      { id: "cs-mk-2", question: t("EF Core রিপোজিটরি কুয়েরি ও `UNIQUE` কনস্ট্রেইন্ট টেস্ট করার সেরা উপায়?", "Best way to test EF Core queries and UNIQUE constraints reliably?"), options: [t("`DbSet<T>` মক করা", "Mock DbSet"), t("EF Core `InMemory`", "EF Core InMemory"), t("**Testcontainers** (আসল Postgres/SQL Server)", "Testcontainers running the real DB engine"), t("Static list", "Static list")], correctIndex: 2, explanation: t("Mock ও InMemory আসল SQL বিহেভিয়ার দেখাতে পারে না।", "Real DB containers catch real SQL/constraint bugs."), },
      { id: "cs-mk-3", question: t("সব ইউনিট টেস্টে `Received().Method(Arg.Any<string>())` ব্যবহার করলে কী সমস্যা?", "Weakness of asserting `Arg.Any<string>()` on every critical mock verification?"), options: [t("RAM বেশি", "RAM"), t("ভুল মান (`\"\"` বা অন্যের ইমেল) পাস হলেও টেস্ট সবুজ পাস দেখায়!", "Wrong arguments (empty string or wrong user email) still pass green"), t("Compile slow", "Slow"), t("Thread-unsafe", "Unsafe")], correctIndex: 1, explanation: t("গুরুত্বপূর্ণ প্যারামিটার সবসময় এক্স্যাক্ট ভ্যালু বা প্রেডিকেট দিয়ে যাচাই করো।", "Assert exact expected inputs on critical calls."), },
      { id: "cs-mk-4", question: t("যখন কোনো সার্ভিসে ৬–৮টি মক ইনজেক্ট করতে হচ্ছে, তখন সেটি কী নির্দেশ করে?", "Needing 8 mocks just to construct one class in a unit test signals:"), options: [t("দারুণ ক্লিন কোড", "Clean code"), t("ক্লাসটির দায়িত্ব অনেক বেশি (**SRP ভঙ্গ / God Service**) — রিফ্যাক্টর দরকার!", "Class has too many responsibilities (SRP violation)"), t("Moq আপডেট দরকার", "Update Moq"), t("CPU কম", "Low CPU")], correctIndex: 1, explanation: t("টেস্ট লিখতে কষ্ট হলে ডিজাইনই ক্লিন নয়।", "Painful test setup reveals coupling smells early."), },
    ],
    furtherReading: [REF_NSUB],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("টেস্ট ডাবল:", "Terms:"), terms: [{ term: "Stub / Fake", meaning: t("কাজ করা সহজ মেমোরি ইমপ্লিমেন্টেশন বা রিটার্ন ভ্যালু।", "Supplies canned answers or in-memory behavior.") }, { term: "Mock", meaning: t("কোনো মেথড কল হয়েছে কি না (`Received`) তা যাচাই করে।", "Verifies interactions across boundaries.") }] },
      naiveExample: { heading: t("Naive: Mocking `HttpClient` Internals & `DbContext`", "Naive: Mocking Concrete `DbContext`"), intro: t("রিফ্যাক্টরে সব টেস্ট লাল কিন্তু প্রোডে SQL ক্র্যাশ!", "Brittle tests with zero real confidence."), lang: "csharp", code: `/* mock.Setup(x => x.Users.Where(...)) // fails on EF expression trees! */`, output: `NotSupportedException: Unsupported expression in mock proxy`, whyItFailed: [t("EF Core-কে মক না করে পাতলা রিপোজিটরি বা Testcontainers ব্যবহার করো।", "Test DB code against real containers.")] },
      microSteps: [{ stepTitle: t("১. Pure Domain Logic", "1. Test Pure Logic First"), explain: t("ডোমেইন নিয়মগুলোর জন্য কোনো মকই লাগে না।", "Zero mocks for pure calculations."), lang: "csharp", code: "Assert.Equal(95, Discount.Apply(100, 5));", output: "Fast & rock-solid", breakdown: [t("দ্রুততম ও সবচেয়ে স্থিতিশীল টেস্ট।", "High signal, zero brittleness.")] }],
      traps: [
        { title: t("Trap 1: Mocking Non-Virtual Methods", "Silent Setup Failure"), severity: "crash", lang: "csharp", incorrectCode: `/* sub.NonVirtualMethod().Returns(5); */`, errorOutput: `CouldNotSetReturnDueToNoLastCallException`, correctCode: `/* Mock an interface (IMailer) or mark method virtual */`, explanation: t("NSubstitute/Moq কেবল ইন্টারফেস বা `virtual` মেথড প্রক্সি করতে পারে।", "Always depend on narrow interfaces for mocking."), },
        { title: t("Trap 2: Swapping Clock With `DateTime.Now`", "Time-Flaky Tests"), severity: "crash", lang: "csharp", incorrectCode: `/* if (DateTime.UtcNow > token.Expiry) return false; */`, errorOutput: `Test passes locally, fails at midnight UTC in CI!`, correctCode: `/* Inject .NET 8+ TimeProvider (FakeTimeProvider in tests!) */`, explanation: t("`TimeProvider` ইনজেক্ট করে সময়কে ফ্রিজ/অ্যাডভান্স করে টেস্ট করো।", "Use `FakeTimeProvider` for deterministic expiry tests."), },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** Stub বনাম Mock? **Senior:** .NET 8+ `TimeProvider` ও `FakeTimeProvider` কীভাবে `Task.Delay` ও TTL টেস্ট ফাস্ট করে? **Staff+:** বড় টিমের Testing Pyramid-এ Unit / Testcontainers Integration / Playwright E2E অনুপাত ও CI বাজেট কীভাবে সেট করবে?", "**Staff+:** Keep CI fast with pure unit tests, real Testcontainers integration tests, and lean E2E smoke tests.") }], checklist: [t("No `DbContext` mocks।", "Real DB integration."), t("`TimeProvider` injected।", "Zero time flakiness.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Refactor Untestable Service", "Mini Challenge: NSubstitute + TimeProvider"), prompt: t("একটি `OtpService` (যা `DateTime.UtcNow` ও `ISmsSender` ব্যবহার করে) রিফ্যাক্টর করে মেয়াদোত্তীর্ণ OTP টেস্ট লেখো।", "Inject `TimeProvider` and `ISmsSender`, then verify expiry and exact SMS text with NSubstitute."), hint: t("`Microsoft.Extensions.Time.Testing` এর `FakeTimeProvider` দেখো।", "Advance clock by 6 minutes in test."), lang: "csharp", sampleSolution: `// clock.Advance(TimeSpan.FromMinutes(6)); Assert.False(svc.Verify(...));`, variationTwists: [{ title: t("Fake Class", "Drop the Mock"), prompt: t("একই টেস্ট একটি ১৫-লাইনের `FakeSmsSender` ক্লাস দিয়ে লিখে তুলনা করো।", "Compare readability vs NSubstitute.") }] },
      nextBridge: { text: t("এবার .NET সার্ভারলেস কম্পিউটে: **Azure Functions (.NET Isolated Worker Model)**!", "Next: .NET Isolated Worker Azure Functions — DI middleware, cold starts, and idempotent triggers!"), nextSlug: "dotnet-azure-functions-isolated-worker", nextTitle: t("Azure Functions (.NET Isolated)", "Azure Functions (.NET Isolated)") },
    },
  },

  // 2. Azure Functions (.NET Isolated Worker)
  {
    slug: "dotnet-azure-functions-isolated-worker",
    stageId: 1,
    order: 148,
    codeMode: "tri-lang",
    csharpCurriculumTier: 5,
    title: t(
      "Azure Functions (.NET Isolated Worker): Triggers, DI Middleware, Cold Start ও Idempotency",
      "Azure Functions (.NET Isolated Worker): Triggers, Middleware & Cold Starts",
    ),
    shortTitle: t("Azure Functions (.NET Isolated)", "Azure Functions (.NET Isolated)"),
    summary: t(
      "ইন-প্রসেস মডেল ডেপ্রিকেটেড! আধুনিক **.NET Isolated Worker** (`Program.cs`, ফুল DI ও middleware), HTTP/Timer/ServiceBus/Blob ট্রিগার, **Flex Consumption** কোল্ড-স্টার্ট টিউনিং, ও **At-Least-Once Idempotent Handler**!",
      "Build production serverless .NET with the Isolated Worker model: standard DI/middleware, queue & timer triggers, Flex Consumption cold-start trade-offs, and idempotent poison-message handling.",
    ),
    readMinutes: 18,
    difficulty: "Intermediate",
    prerequisites: ["dotnet-aspire-cicd-k8s-ai-mcp"],
    whyItMatters: t(
      "সার্ভারলেস কিউ ট্রিগার **At-Least-Once** চলে — মানে একই অর্ডার মেসেজ **দুবার** আসতে পারে! আর প্রতি ফাংশন ইনভোকেশনে `new HttpClient()` বানালে SNAT port exhaustion-এ পুরো অ্যাপ থেমে যায়!",
      "Serverless triggers guarantee at-least-once delivery and run in dense sandboxes where unpooled `HttpClient` quickly exhausts SNAT ports.",
    ),
    mentalModel: {
      heading: t("হোস্ট আলাদা + তোমার .NET অ্যাপ আলাদা (gRPC Bridge)", "Host Process Decoupled From Your .NET Worker"),
      paragraphs: [
        t(
          "**Isolated Worker Model:** তোমার কোড নিজেই একটি সাধারণ .NET কনসোল প্রসেস — তাই **যেকোনো .NET 9/10 ভার্সন**, কাস্টম মিডলওয়্যার ও `IHttpClientFactory` সরাসরি কাজ করে!",
          "**Isolated Model:** Decouples your runtime from the Functions host—enabling latest .NET versions, full middleware pipelines, and zero assembly conflicts.",
        ),
        t(
          "**Cold Start ও Scaling:** Flex Consumption / Premium প্ল্যান দিয়ে কোল্ড-স্টার্ট কমাও; Native AOT/Trimming দিয়ে স্টার্টআপ দ্রুত হয়। কিউ মেসেজ ব্যর্থ হলে `maxDeliveryCount` শেষে **Dead-Letter Queue (DLQ)**-তে যায়।",
          "**Resilience:** Always design queue handlers idempotently and monitor Dead-Letter Queues for poison messages.",
        ),
      ],
      analogy: t("সাধারণ API সার্ভার হলো সারা রাত জ্বালানো জেনারেটর; Azure Functions হলো মোশন-সেন্সর লাইট — কাজ এলেই জ্বলে, কিন্তু বারবার সুইচ অন হলে একটু দেরি (Cold Start) হতে পারে!", "Pay per invocation like a motion-sensor light—just keep it idempotent when triggered twice."),
    },
    predictPuzzle: {
      prompt: t("একটি Service Bus Trigger ফাংশন DB রাইট শেষ করে কিন্তু ACK পাঠানোর আগেই ক্র্যাশ করল। পরে কী ঘটবে?", "A Service Bus Azure Function commits to Postgres, then crashes before completing the message. What happens next?"),
      answer: t("**মেসেজটি আবার ডেলিভার হবে (At-Least-Once)!** Idempotency চেক (`UNIQUE message_id`) না থাকলে **ডুপ্লিকেট ইনভয়েস/চার্জ** হবে!", "**Redelivery!** Without atomic idempotency keys, your function processes the same event twice."),
    },
    visualizerId: "dotnet-resilience-cache",
    visualizerIntro: t("সার্ভারলেস রিট্রাই ও রেজিলিয়েন্স বাউন্ডারি দেখে নাও।", "Connect serverless triggers to retry and idempotency safeguards."),
    codeExample: {
      title: t(".NET Isolated Worker Setup — C# / Rust / C", "Azure Functions Isolated Worker — C# / Rust / C"),
      description: t("আধুনিক `FunctionsApplication.CreateBuilder` ও `IHttpClientFactory`।", "Standard DI + middleware host pattern in .NET Isolated."),
      c: {
        code: `/* Serverless rule across clouds (Lambda / Azure Functions / Cloud Run):
   Keep handlers stateless, idempotent, and reuse outbound HTTP pools! */
#include <stdio.h>
int main(void) { puts("Stateless + Idempotent + Pooled connections!"); return 0; }`,
        note: t("ক্লাউড ফাংশনের লোকাল ডিস্ক স্থায়ী নয় — S3/Blob ব্যবহার করো।", "Never store durable state on local temp disk."),
        runCmd: "gcc af.c -o af && ./af",
      },
      rust: {
        code: `fn main() {
    println!("Rust excels on cold starts for serverless custom handlers!");
}`,
        note: t("Azure Functions Custom Handler দিয়ে Rust/Go বাইনারিও চালানো যায়।", "Custom Handlers let non-.NET runtimes plug into Azure Functions."),
        runCmd: "rustc af.rs && ./af",
      },
      csharp: {
        code: `// Program.cs (.NET Isolated Worker)
// var builder = FunctionsApplication.CreateBuilder(args);
// builder.ConfigureFunctionsWebApplication();
// builder.Services.AddHttpClient("payments", c => c.Timeout = TimeSpan.FromSeconds(5));
// builder.Build().Run();
Console.WriteLine("Isolated worker uses full ASP.NET-style DI & middleware.");`,
        note: t("কখনোই `new HttpClient()` প্রতি ইনভোকেশনে তৈরি করবে না — `AddHttpClient` ব্যবহার করো!", "Reuse pooled connections with `IHttpClientFactory` to stop SNAT exhaustion."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("Isolated Worker Only", "Legacy In-Process Deprecated"), detail: t("সব নতুন প্রজেক্টে Isolated Worker + `FunctionsApplication.CreateBuilder`।", "Gain full control over .NET upgrades & middleware.") },
      { title: t("SNAT & Idempotency", "Two Serverless Must-Haves"), detail: t("`IHttpClientFactory` + atomic message-ID dedup।", "Survive redeliveries and bursts cleanly.") },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("Azure Functions (Consumption/Flex)", "Serverless Functions"), c: t("স্পাইকে অটো-স্কেল, ০ আইডল বিল", "Scale-to-zero cost"), rust: t("কোল্ড স্টার্ট ও টাইমআউট সীমা", "Cold starts & duration caps"), csharp: t("ওয়েবহুক, ক্রন, কিউ ওয়ার্কার", "Event-driven glue & jobs") },
      { label: t("Container Apps / AKS", "Always-On Containers"), c: t("জিরো কোল্ড স্টার্ট, ফুল কন্ট্রোল", "Predictable P99"), rust: t("বেসলাইন আইডল খরচ", "Always-on cost"), csharp: t("লো-ল্যাটেন্সি কোর API", "Latency-sensitive APIs") },
    ],
    quiz: [
      { id: "cs-af-1", question: t("সার্ভারলেস ফাংশনের ভেতর প্রতিবার `using var client = new HttpClient();` লিখলে লোডের সময় কী এরর আসে?", "What outage occurs when Azure Functions creates `new HttpClient()` per invocation?"), options: [t("DNS এরর", "DNS"), t("**SNAT Port Exhaustion** (`SocketException`) — আউটবাউন্ড পোর্ট শেষ হয়ে যায়!", "SNAT port exhaustion crashing outbound HTTP calls"), t("CORS", "CORS"), t("JWT expired", "JWT")], correctIndex: 1, explanation: t("`IHttpClientFactory` বা static/singleton ক্লায়েন্ট ব্যবহার করো।", "Always pool `HttpClient` across invocations."), },
      { id: "cs-af-2", question: t("Azure Functions ইন-প্রসেস বনাম **Isolated Worker** মডেলের মূল সুবিধা?", "Key advantage of .NET Isolated Worker over the retired in-process model?"), options: [t("বিনামূল্যে GPU", "Free GPU"), t("হোস্ট থেকে আলাদা প্রসেস — ফুল .NET 9/10, DI, ও কাস্টম middleware সমর্থন", "Independent .NET version, clean DI & full middleware control"), t("কোনো বিল নেই", "Always free"), t("No triggers", "No triggers")], correctIndex: 1, explanation: t("অ্যাসেম্বলি ভার্সন কনফ্লিক্ট চিরতরে দূর হয়।", "Eliminates host dependency conflicts."), },
      { id: "cs-af-3", question: t("একটি `TimerTrigger` ৫টি ইনস্ট্যান্সে স্কেল হলে ৫ বার একই ক্রন জব চলবে না কেন?", "How does Azure Functions avoid running a `TimerTrigger` 5 times simultaneously on 5 scaled instances?"), options: [t("একটি ব্লব স্টোরেজ **distributed lock lease** নিয়ে মাত্র ১টি ইনস্ট্যান্স চালায়", "Acquires a Blob Storage lease singleton lock"), t("DNS রাউটিং", "DNS"), t("সবসময় ১টা পড থাকে", "Never scales"), t("Random sleep", "Sleep")], correctIndex: 0, explanation: t("তবুও ম্যানুয়াল রিট্রাই/ফেইলওভারের জন্য জব idempotent রাখা ভালো।", "Blob leases coordinate timers; still keep jobs idempotent."), },
      { id: "cs-af-4", question: t("বারবার ফেল করা পয়জন কিউ মেসেজ অসীম লুপে DB না জ্বালাতে কোথায় যায়?", "Where does a repeatedly failing Service Bus trigger message go after `maxDeliveryCount`?"), options: [t("ডিলিট হয়", "Deleted"), t("Dead-Letter Queue (DLQ) — অ্যালার্ট ও ম্যানুয়াল পরিদর্শনের জন্য", "Dead-Letter Queue (DLQ) for inspection & replay"), t("HTTP 200", "200 OK"), t("Stdout", "Stdout")], correctIndex: 1, explanation: t("DLQ গভীরতা মনিটর করে অ্যালার্ট বসাও যেন হারানো অর্ডার ধরা পড়ে!", "Always alert when DLQ count > 0."), },
    ],
    furtherReading: [REF_AZ_FUNC],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("সার্ভারলেস টার্ম:", "Terms:"), terms: [{ term: "Cold Start", meaning: t("শূন্য থেকে নতুন ইনস্ট্যান্স/CLR উঠতে লাগা অতিরিক্ত সময়।", "Latency spike scaling up from zero.") }, { term: "SNAT Port", meaning: t("স্যান্ডবক্স থেকে বাইরে TCP কানেকশনের সীমিত পোর্ট পুল।", "Shared outbound ephemeral port budget.") }] },
      naiveExample: { heading: t("Naive: `new HttpClient()` + Non-Idempotent Queue Charge", "Naive: Unpooled Client & Duplicate Writes"), intro: t("ট্রাফিক স্পাইকেই `SocketException` ও ডাবল বিলিং।", "Outage under load."), lang: "csharp", code: `/* using var http = new HttpClient(); await http.PostAsync(...); */`, output: `SocketException: Only one usage of each socket address is normally permitted`, whyItFailed: [t("টাইমআউট না থাকায় ও সকেট TIME_WAIT-এ আটকে থাকায় SNAT পোর্ট ফুরিয়ে যায়।", "Use `IHttpClientFactory` + idempotency key.")] },
      microSteps: [{ stepTitle: t("১. Isolated Middleware", "1. Exception & Trace MW"), explain: t("সেন্ট্রাল `IFunctionsWorkerMiddleware` দিয়ে লগিং/ট্রেসিং।", "Clean cross-cutting concerns."), lang: "csharp", code: "builder.UseMiddleware<ExceptionMiddleware>();", output: "Structured logs with traceId", breakdown: [t("সব ট্রিগারে একই অবজারভেবিলিটি।", "Consistent OTel tracing.")] }],
      traps: [
        { title: t("Trap 1: Blocking `.Result` in Worker", "ThreadPool Starvation"), severity: "perf", lang: "csharp", incorrectCode: `/* var res = service.FetchAsync().Result; */`, errorOutput: `Requests queue up & hit function timeout`, correctCode: `/* var res = await service.FetchAsync(); */`, explanation: t("Async all the way ব্যবহার করো।", "Never block async I/O on `.Result`/`.Wait()`."), },
        { title: t("Trap 2: Silent DLQ Growth", "Lost Business Events"), severity: "crash", lang: "csharp", incorrectCode: `/* No metric/alert on Dead-Letter Queue depth */`, errorOutput: `3,000 failed invoices sit silently in DLQ for 2 weeks!`, correctCode: `/* Alert on DLQ message count > 0 + build replay runbook */`, explanation: t("DLQ মনিটর না করলে ব্যর্থ জব চিরতরে ভুলে যাওয়া হয়।", "Monitor and replay DLQs safely."), },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** Consumption বনাম Flex Consumption? **Senior:** Azure Durable Functions কীভাবে ফ্যান-আউট/ফ্যান-ইন ও দীর্ঘ-মেয়াদি ওয়ার্কফ্লো ক্র্যাশ-সেফ রাখে? **Staff+:** সার্ভারলেস স্কেলে ১০০ ইনস্ট্যান্স উঠে Postgres `max_connections` শেষ করে দিলে (thundering herd) PgBouncer/concurrency cap দিয়ে কীভাবে সামলাবে?", "**Staff+:** Cap `maxConcurrentCalls` per instance and front Postgres with PgBouncer/managed pooling.") }], checklist: [t("`IHttpClientFactory` wired।", "No SNAT leak."), t("DLQ alert + idempotency।", "At-least-once safe.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Idempotent Queue Processor", "Mini Challenge: Queue Trigger + Dedup"), prompt: t("Service Bus ট্রিগার মেসেজ প্রসেসরের ফ্লো লেখো যা `MessageId` চেক করে ডুপ্লিকেট বাদ দেয় ও DB কনকারেন্সি ক্যাপ রাখে।", "Outline an idempotent isolated-worker queue handler with `maxConcurrentCalls` and DLQ alerting."), hint: t("`host.json`-এ `maxConcurrentCalls` সীমিত রাখো।", "Track `MessageId` inside the same DB transaction."), lang: "csharp", sampleSolution: `// BEGIN TX -> INSERT processed_msgs(id) ON CONFLICT DO NOTHING -> domain write -> COMMIT`, variationTwists: [{ title: t("DB Pool Cap", "Throttle Scale"), prompt: t("Postgres পুল সাইজের হিসাব মিলিয়ে `maxConcurrentCalls` বের করো।", "Prevent DB saturation.") }] },
      nextBridge: { text: t("এবার Modern C++-এর ৩টি বাকি পাওয়ার-টপিক: **Freestanding (`std::inplace_vector`), `pybind11` ও Emscripten Wasm**!", "Next: embedded/freestanding C++23/26, `pybind11` Python interop, and Emscripten Wasm!"), nextSlug: "cpp-embedded-freestanding-inplace-vector", nextTitle: t("Embedded / Freestanding C++", "Embedded / Freestanding C++") },
    },
  },
];
