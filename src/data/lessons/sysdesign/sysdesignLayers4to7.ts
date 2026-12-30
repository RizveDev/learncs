import type { BiText, LessonData } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

export const SYSDESIGN_LAYERS_4_TO_7: LessonData[] = [
  // =========================================================================
  // LAYER 4: sysdesign-architecture-microservices-patterns
  // =========================================================================
  {
    slug: "sysdesign-architecture-microservices-patterns",
    stageId: 5,
    order: 628,
    codeMode: "tri-lang",
    title: t(
      "Layer 4: Architecture & Microservices — Modular Monolith, Hexagonal, CQRS, Gateway ও Circuit Breaker",
      "Layer 4: Architecture & Microservices — Modular Monolith, Hexagonal, CQRS, Gateway & Circuit Breaker",
    ),
    shortTitle: t("L4: Architecture প্যাটার্ন", "L4: Architecture Patterns"),
    summary: t(
      "কখন Monolith/Modular Monolith আর কখন Microservices; Event-Driven, Serverless, P2P, Hexagonal (Ports & Adapters), CQRS ও Event Sourcing; Service Discovery, API Gateway vs BFF; এবং Circuit Breaker, Bulkhead, Strangler Fig ও Load Shedding।",
      "Monolith vs Modular Monolith vs Microservices; Event-Driven, Serverless, P2P, Hexagonal, CQRS; Service Discovery, API Gateway/BFF, Circuit Breaker, Bulkhead, Strangler Fig & Load Shedding.",
    ),
    readMinutes: 20,
    difficulty: "Intermediate",
    prerequisites: ["sysdesign-specialized-dbs-storage-cdn"],
    whyItMatters: t(
      "ছোট টিমে আগেভাগেই Microservices করলে ডেভেলপমেন্ট স্পিড ৩ গুণ কমে যায়! সঠিক আর্কিটেকচার ও রেজিলিয়েন্স প্যাটার্ন (Circuit Breaker, Bulkhead) জানলে সিস্টেম সরলও থাকে, আবার আউটেজে ভেঙে পড়ে না।",
      "Premature microservices slow small teams down, while resilience patterns like Circuit Breaker & Bulkhead stop partial outages from cascading.",
    ),
    mentalModel: {
      heading: t("জাহাজের ওয়াটারটাইট কম্পার্টমেন্ট ও ইলেকট্রিক্যাল সার্কিট ব্রেকার", "Watertight Hulls & Electrical Circuit Breakers"),
      paragraphs: [
        t("**Monolith vs Modular Monolith vs Microservices:** নতুন প্রোডাক্ট শুরু করো **Modular Monolith** দিয়ে (পরিষ্কার মডিউল বাউন্ডারি, ১টি ডিপ্লয়মেন্ট)। যখন আলাদা টিম, আলাদা স্কেলিং বা স্বাধীন রিলিজ সত্যিই দরকার হয় তখন **Strangler Fig** দিয়ে ধীরে ধীরে Microservices-এ ভাঙো।", "**Modular Monolith First:** Keep clear module boundaries in one deployable unit; extract microservices via **Strangler Fig** only when team/scaling independence justifies distributed complexity."),
        t("**Hexagonal, Event-Driven, Serverless, P2P & CQRS:** **Hexagonal** কোর বিজনেস লজিককে DB/HTTP থেকে আলাদা রাখে। **CQRS** Read মডেল ও Write মডেল আলাদা করে স্কেল করে। **Event-Driven** কাপলিং কমায়, **Serverless** স্পাইকি কাজে দারুণ, আর **P2P** (BitTorrent) কেন্দ্রীয় সার্ভার ছাড়াই ফাইল ছড়ায়।", "**Styles:** Hexagonal isolates domain logic; CQRS splits read/write scaling; Event-Driven decouples workflows; Serverless fits bursty jobs; P2P distributes load directly."),
        t("**Gateway, Discovery & Resilience:** **API Gateway** একটি সিঙ্গেল এন্ট্রি পয়েন্ট দেয় (Auth, Rate Limit, Routing)। **BFF** মোবাইল ও ওয়েবের আলাদা payload দেয়। **Service Discovery** (DNS/K8s) পরিবর্তনশীল IP খুঁজে দেয়। **Circuit Breaker** (`Closed → Open → Half-Open`) মৃত ডাউনস্ট্রিমকে বাঁচায়; **Bulkhead** থ্রেডপুল আলাদা রাখে; **Load Shedding** ওভারলোডে ৫%-কে `503` দিয়ে বাকি ৯৫%-কে বাঁচায়!", "**Gateway & Resilience:** API Gateway centralizes routing/auth; BFF tailors payloads; Circuit Breaker stops retry storms; Bulkhead isolates resource pools; Load Shedding protects tail latency."),
      ],
      analogy: t("বাসায় শর্ট-সার্কিট হলে পুরো শহর না জ্বলে শুধু একটা MCB সুইচ ট্রিপ করে = Circuit Breaker! জাহাজের এক কামরায় পানি ঢুকলে দরজা বন্ধ করে পুরো জাহাজ ডোবা আটকানো = Bulkhead!", "Home breaker tripping = Circuit Breaker; watertight ship compartments = Bulkhead!"),
    },
    predictPuzzle: {
      prompt: t("Payment সার্ভিস ৫ সেকেন্ডে টাইমআউট হচ্ছে, তবু Checkout সার্ভিস প্রতি সেকেন্ডে ১০০০ বার কল ও রিট্রাই পাঠাতে থাকলে কী হবে?", "If Payment is timing out and Checkout keeps retrying 1,000 req/s, what happens?"),
      answer: t("**Retry Storm & Cascading Failure!** Checkout-এর সব থ্রেড আটকে যাবে এবং Payment কখনো সুস্থ হতে পারবে না। সমাধান: **Circuit Breaker + Timeout + Jittered Backoff + Load Shedding**।", "A **retry storm** starves Checkout threads and prevents Payment from recovering. Trip a **Circuit Breaker** to fail fast!"),
    },
    visualizerId: "system-thinking",
    visualizerIntro: t("সিস্টেমের আর্কিটেকচারাল কম্পোনেন্টগুলোর ট্রেড-অফ ও ফেইল-ওভার আচরণ দেখে নাও।", "Compare architectural trade-offs and dependency boundaries interactively."),
    codeExample: {
      title: t("Minimal Circuit Breaker State Machine (C / Rust / C#)", "Minimal Circuit Breaker State Machine (C / Rust / C#)"),
      description: t("৩টি স্টেট (`Closed`, `Open`, `HalfOpen`) দিয়ে ফেইল-ফাস্ট প্রোটেকশন।", "Three-state circuit breaker protecting callers from dead downstream services."),
      c: {
        code: `#include <stdio.h>
typedef enum { CB_CLOSED, CB_OPEN, CB_HALF_OPEN } CbState;
typedef struct { CbState state; int failures; int threshold; } Breaker;
static int cb_allow(Breaker *b) { return b->state != CB_OPEN; }
static void cb_record(Breaker *b, int ok) {
    if (ok) { b->failures = 0; b->state = CB_CLOSED; }
    else if (++b->failures >= b->threshold) b->state = CB_OPEN;
}
int main(void) {
    Breaker b = {CB_CLOSED, 0, 3};
    cb_record(&b, 0); cb_record(&b, 0); cb_record(&b, 0);
    printf("allow_call=%d (state=%d)\\n", cb_allow(&b), b.state);
    return 0;
}`,
        note: t("৩ বার টানা ফেল হলেই সার্কিট `OPEN` — তাৎক্ষণিক fail-fast!", "Opens immediately after threshold failures to protect resources."),
        runCmd: "gcc -O2 -Wall cb.c -o cb && ./cb",
      },
      rust: {
        code: `#[derive(Debug, PartialEq)]
enum State { Closed, Open, HalfOpen }
struct Breaker { state: State, failures: u32, threshold: u32 }
impl Breaker {
    fn allow(&self) -> bool { self.state != State::Open }
    fn record(&mut self, ok: bool) {
        if ok { self.failures = 0; self.state = State::Closed; }
        else { self.failures += 1; if self.failures >= self.threshold { self.state = State::Open; } }
    }
}
fn main() {
    let mut b = Breaker { state: State::Closed, failures: 0, threshold: 3 };
    for _ in 0..3 { b.record(false); }
    println!("allow={} state={:?}", b.allow(), b.state);
}`,
        note: t("Rust `enum` স্টেট ট্রানজিশনগুলো টাইপ-সেফ রাখে।", "Explicit enum states prevent illegal transitions."),
        runCmd: "rustc cb.rs && ./cb",
      },
      csharp: {
        code: `enum CbState { Closed, Open, HalfOpen }
var state = CbState.Closed;
int failures = 0, threshold = 3;
void Record(bool ok) {
    if (ok) { failures = 0; state = CbState.Closed; }
    else if (++failures >= threshold) state = CbState.Open;
}
Record(false); Record(false); Record(false);
Console.WriteLine($"allow={state != CbState.Open} state={state}");`,
        note: t("প্রোডাকশন .NET-এ `Microsoft.Extensions.Http.Resilience` (Polly v8) ব্যবহার করো।", "In production .NET, use Polly v8 resilience pipelines."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("প্রথমে Modular Monolith", "Modular Monolith First"), detail: t("টিম বড় হওয়ার আগে ডিস্ট্রিবিউটেড ট্যাক্স দিও না।", "Earn microservices complexity only when needed.") },
      { title: t("CQRS = Read/Write আলাদা স্কেল", "CQRS Splits Read & Write"), detail: t("রাইট মডেলের চেয়ে রিড মডেল ১০০ গুণ ভারী হলে আলাদা অপ্টিমাইজ করো।", "Scale denormalized reads independently from normalized writes.") },
      { title: t("Fail Fast > Hang Forever", "Circuit Breakers + Bulkheads"), detail: t("স্লো ডাউনস্ট্রিমে আটকে না থেকে দ্রুত ফলব্যাক বা `503` দাও।", "Never let one slow service exhaust every caller thread.") },
    ],
    tradeoffColumns: ["Modular Monolith", "Microservices", "Serverless"],
    tradeoffs: [
      { label: t("Complexity", "Ops Complexity"), c: t("কম (১টি ডিপ্লয়)", "Low (1 deploy)"), rust: t("বেশি (Tracing, Mesh)", "High (Mesh, Tracing)"), csharp: t("কম (তবে Cold Start)", "Low (Cold starts)") },
      { label: t("Team Scale", "Team Scaling"), c: t("১–৩ টিমের জন্য সেরা", "Great for 1–3 teams"), rust: t("১০+ স্বাধীন টিম", "10+ autonomous teams"), csharp: t("স্পাইকি ইভেন্ট ওয়ার্কলোড", "Bursty event jobs") },
    ],
    quiz: [
      { id: "sd27-l4-q1", question: t("লিগ্যাসি Monolith একবারে না ফেলে ধীরে ধীরে Microservices-এ সরানোর প্যাটার্ন?", "Pattern for incrementally replacing a legacy monolith?"), options: [t("Strangler Fig", "Strangler Fig"), t("Two-Phase Commit", "Two-Phase Commit"), t("Bloom Filter", "Bloom Filter")], correctIndex: 0, explanation: t("API Gateway-তে রুট ধরে একে একে নতুন সার্ভিসে ট্রাফিক সরানো হয়।", "Gradually route endpoints from legacy to new services.") },
      { id: "sd27-l4-q2", question: t("Circuit Breaker-এর কোন স্টেটে ডাউনস্ট্রিমে অল্প টেস্ট রিকোয়েস্ট পাঠিয়ে সুস্থতা যাচাই হয়?", "Which Circuit Breaker state sends probe calls to test recovery?"), options: [t("Closed", "Closed"), t("Open", "Open"), t("Half-Open", "Half-Open")], correctIndex: 2, explanation: t("Half-Open সফল হলে Closed-এ ফেরে, ফেল করলে আবার Open।", "Half-Open probes recovery safely before reopening full traffic.") },
      { id: "sd27-l4-q3", question: t("একটি সার্ভিসে Read ও Write ডেটা মডেল আলাদা করে অপ্টিমাইজ করার প্যাটার্ন?", "Separating read models from write models is called:"), options: [t("CQRS", "CQRS"), t("NAT", "NAT"), t("Erasure Coding", "Erasure Coding")], correctIndex: 0, explanation: t("CQRS স্বাধীন রিড ও রাইট স্কেলিং দেয়।", "Command Query Responsibility Segregation.") },
      { id: "sd27-l4-q4", question: t("কোর বিজনেস লজিককে DB ও HTTP ফ্রেমওয়ার্ক থেকে আলাদা রাখার আর্কিটেকচার?", "Isolating core domain logic from DB/HTTP adapters is:"), options: [t("Hexagonal (Ports & Adapters)", "Hexagonal (Ports & Adapters)"), t("Short Polling", "Short Polling"), t("Sticky Sessions", "Sticky Sessions")], correctIndex: 0, explanation: t("পোর্ট ইন্টারফেস ব্যবহার করে টেস্টিং ও রিফ্যাক্টরিং সহজ হয়।", "Hexagonal keeps business logic dependency-free.") },
      { id: "sd27-l4-q5", question: t("একটি কম-গুরুত্বপূর্ণ রেকমেন্ডেশন সার্ভিস স্লো হলে মূল Checkout থ্রেডপুল বাঁচাতে কোন প্যাটার্ন লাগে?", "Which pattern stops a non-critical service from exhausting checkout threads?"), options: [t("Bulkhead Isolation", "Bulkhead Isolation"), t("DNS Round Robin", "DNS Round Robin"), t("Write-Back Cache", "Write-Back Cache")], correctIndex: 0, explanation: t("আলাদা থ্রেড/কানেকশন পুল রাখলে সমস্যা ওই কম্পার্টমেন্টেই সীমিত থাকে।", "Dedicated pools contain failure blast radius.") },
    ],
    furtherReading: [
      { title: "AWS Architecture Center: Circuit Breaker", author: "AWS", section: t("Microservices Resilience Patterns", "Microservices Resilience Patterns"), isFree: true, url: "https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/circuit-breaker.html" },
      { title: "Martin Fowler: MonolithFirst", author: "Martin Fowler", section: t("Modular Monolith vs Microservices", "Modular Monolith vs Microservices"), isFree: true, url: "https://martinfowler.com/bliki/MonolithFirst.html" },
    ],
    deepChapter: {
      primer: { title: t("প্রাথমিক পরিভাষা", "Pre-Flight Terms"), intro: t("আর্কিটেকচারের ৩টি মূল টার্ম:", "Key terms:"), terms: [{ term: "BFF", meaning: t("Backend For Frontend — ওয়েব/মোবাইলের আলাদা গেটওয়ে।", "Tailored API layer per client experience.") }, { term: "Load Shedding", meaning: t("ওভারলোডে অতিরিক্ত রিকোয়েস্ট দ্রুত `503` দিয়ে বাদ দেওয়া।", "Drop excess traffic early to stay healthy.") }, { term: "Sidecar", meaning: t("অ্যাপ কন্টেইনারের পাশে Proxy/Telemetry হেল্পার (Service Mesh)।", "Co-located helper container for mTLS/metrics.") }] },
      naiveExample: { heading: t("সাধারণ ভুল: API Gateway-তে ভারী বিজনেস লজিক রাখা", "Naive Mistake: Bloating the API Gateway"), intro: t("সব সার্ভিসের বিজনেস রুল গেটওয়েতে লিখলে ওটাই নতুন মনোলিথ SPOF হয়ে যায়!", "Business logic in gateways creates fragile bottlenecks."), lang: "csharp", code: `// Bad: Gateway calculates tax, discounts & calls 4 DBs directly`, output: `Every team deploy breaks the shared API Gateway!`, whyItFailed: [t("গেটওয়ে পাতলা রাখো — শুধু Routing, Auth, Rate-Limit ও Observability।", "Keep gateways thin: edge concerns only.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: Load Shedding গার্ড", "Step 1: Priority Load Shedding"), explain: t("সিস্টেম ৯০% লোডে গেলে নন-ক্রিটিক্যাল রিকোয়েস্ট (analytics/recs) আগে `503` দাও।", "Shed low-priority traffic first."), lang: "rust", code: `if cpu_pct > 90 && !is_checkout { return 503; }`, output: `Checkout P99 stays 85ms during 4x traffic spike`, breakdown: [t("গুরুত্বপূর্ণ ফ্লো বাঁচাতে সবসময় প্রাইওরিটি ট্যাগ রাখো।", "Protect revenue paths under surge.")] }],
      traps: [{ title: t("Shared Database Across Microservices", "Shared Database Anti-Pattern"), severity: "perf", lang: "c", incorrectCode: `// Service B queries Service A's internal table directly!`, errorOutput: `Schema rename in Service A breaks Service B in production!`, correctCode: `// Communicate strictly via versioned API or domain events`, explanation: t("একাধিক সার্ভিস একই টেবিল শেয়ার করলে স্বাধীন ডিপ্লয়মেন্ট অসম্ভব হয়ে যায়।", "Own your data privately per service boundary.") }],
      advancedDive: { heading: t("সিনিয়র ডিপ ডাইভ: Distributed Monolith এড়ানো", "Senior Deep Dive: Avoiding Distributed Monoliths"), intro: t("সিনক্রোনাস চেইন (`A → B → C → D`) বানালে লেটেন্সি ও ডাউনটাইম গুণিতক হারে বাড়ে।", "Deep sync call chains multiply latency and reduce availability."), blocks: [{ title: t("Availability Math", "Serial Availability Tax"), body: t("৫টি সার্ভিসের প্রতিটি `99.9%` হলেও সিরিয়ালি কল করলে মোট Availability নেমে আসে `0.999^5 ≈ 99.5%` (বছরে ৪৪ ঘণ্টা ডাউন!)।", "Serial dependencies compound failure rates quickly.") }], checklist: [t("কোনো শেয়ার্ড প্রাইভেট DB টেবিল নেই।", "Database-per-service boundary respected."), t("সব আউটবাউন্ড কলে Timeout + Circuit Breaker।", "Timeouts and breakers everywhere."), t("API Gateway পাতলা ও স্টেটলেস।", "Thin stateless API gateway.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Half-Open State যোগ করো", "Mini Challenge: Complete Half-Open Recovery"), prompt: t("উপরের Circuit Breaker-এ `cooldown` সময় পার হলে `Open → HalfOpen` ট্রানজিশন যোগ করো।", "Extend the Circuit Breaker with cooldown-based `Open -> HalfOpen` transition."), hint: t("`last_fail_ts + cooldown <= now` হলে একটি প্রোব রিকোয়েস্ট Allow করো।", "Check elapsed time since last failure before blocking."), lang: "rust", sampleSolution: `fn allow_with_cooldown(open: bool, last_fail_s: u64, now_s: u64, cd_s: u64) -> bool {
    !open || (now_s.saturating_sub(last_fail_s) >= cd_s)
}` },
      nextBridge: { text: t("সার্ভিসগুলো তো আলাদা করলে — এবার একাধিক সার্ভিসের ডেটাবেসে অ্যাটমিক ট্রানজ্যাকশন কীভাবে করবে? শেখো **Layer 5: Consistency, 2PC, Saga ও Transactional Outbox**!", "Next: **Layer 5 — Consistency Models, 2PC, Saga & Transactional Outbox**."), nextSlug: "sysdesign-distributed-tx-saga-outbox", nextTitle: t("L5: 2PC, Saga ও Outbox", "L5: 2PC, Saga & Outbox") },
    },
  },

  // =========================================================================
  // LAYER 5: sysdesign-distributed-tx-saga-outbox
  // =========================================================================
  {
    slug: "sysdesign-distributed-tx-saga-outbox",
    stageId: 5,
    order: 630,
    codeMode: "tri-lang",
    title: t(
      "Layer 5: Distributed Transactions — Consistency Models, 2PC, Saga ও Transactional Outbox",
      "Layer 5: Distributed Transactions — Consistency Models, 2PC, Saga & Transactional Outbox",
    ),
    shortTitle: t("L5: 2PC, Saga ও Outbox", "L5: 2PC, Saga & Outbox"),
    summary: t(
      "Strong vs Causal vs Eventual Consistency, Read-your-writes, Two-Phase Commit (2PC ব্লকিং সমস্যা), Saga Pattern (Choreography vs Orchestration + Compensating Tx), এবং Dual-Write বাগ দূর করতে Transactional Outbox + CDC।",
      "Consistency models (Strong, Causal, Eventual), 2PC blocking flaws, Saga Choreography vs Orchestration with compensating transactions, and the Transactional Outbox pattern.",
    ),
    readMinutes: 20,
    difficulty: "Advanced",
    prerequisites: ["sysdesign-architecture-microservices-patterns"],
    whyItMatters: t(
      "অর্ডার সেভ হলো কিন্তু Kafka-তে ইভেন্ট পাঠানো ফেল হলো (Dual-Write Bug) — ডিস্ট্রিবিউটেড সিস্টেমে সবচেয়ে সাধারণ ও মারাত্মক বাগ এটি! Outbox আর Saga ছাড়া মাইক্রোসার্ভিসে ডেটা অসঙ্গতি অনিবার্য।",
      "Dual-writes silently corrupt microservices whenever a DB commit succeeds and a broker publish fails. Outbox & Saga prevent silent divergence.",
    ),
    mentalModel: {
      heading: t("বিয়ের প্ল্যানিং ও ট্রাভেল বুকিংয়ের উদাহরণে 2PC বনাম Saga", "Booking Flights, Hotels & Cars: 2PC vs Saga"),
      paragraphs: [
        t("**Consistency Models:** **Strong (Linearizable)** = সব রিড সর্বশেষ রাইট দেখবে (ব্যাংক ব্যালেন্স)। **Causal** = কারণ→ফল ক্রম মানা (কমেন্ট ও তার রিপ্লাই)। **Eventual** = সাময়িক পার্থক্য থাকতে পারে, তবে পরে মিলে যাবে (লাইক কাউন্ট)।", "**Consistency Spectrum:** Strong for invariants, Causal for replies/threads, Eventual for high-availability counters."),
        t("**2PC (Two-Phase Commit):** Coordinator সবাইকে জিজ্ঞেস করে `Prepare?` → সবাই `YES` বললে `Commit`। সমস্যা: Coordinator ক্র্যাশ করলে সবাই **লক ধরে অনন্তকাল বসে থাকে (Blocking)!** তাই হাই-স্কেল মাইক্রোসার্ভিসে 2PC এড়িয়ে চলা হয়।", "**2PC** blocks participants holding locks if the coordinator dies—unsuitable across independent microservices."),
        t("**Saga Pattern:** প্রতিটি সার্ভিসে আলাদা লোকাল ট্রানজ্যাকশন + ফেল করলে **Compensating Transaction** (যেমন: পেমেন্ট সফল → হোটেল বুকিং ফেল → রিফান্ড ইভেন্ট চালাও!)। **Choreography** = ইভেন্ট-ভিত্তিক; **Orchestration** = কেন্দ্রীয় স্টেট-মেশিন (জটিল ফ্লোতে বোঝা সহজ!)।", "**Saga** sequences local transactions with explicit compensating rollbacks. Use Choreography for 2–3 steps, Orchestration for complex workflows."),
        t("**Transactional Outbox:** একই DB ট্রানজ্যাকশনে `orders` টেবিলে অর্ডার **এবং** `outbox` টেবিলে ইভেন্ট সেভ করো → আলাদা Relay/Debezium CDC পড়ে Kafka-তে পাঠাবে। **Dual-Write সমস্যা চিরতরে শেষ!**", "**Transactional Outbox** writes domain state and event row atomically in one local DB transaction, then streams to Kafka via relay/CDC."),
      ],
      analogy: t("দোকান থেকে কিছু কিনে রসিদ না দিলে হিসাব মেলে না — একই খাতায় (`orders` + `outbox`) এক কলমে লিখে রাখা হলো Outbox!", "Writing both the receipt and ledger entry in one atomic pen stroke = Transactional Outbox."),
    },
    predictPuzzle: {
      prompt: t("অর্ডার `db.commit()` করার ঠিক পরের লাইনে `kafka.publish()` করলে সার্ভার ক্র্যাশ করলে কী হয়?", "If the server crashes right between `db.commit()` and `kafka.publish()`, what happens?"),
      answer: t("**Silent Inconsistency (Dual-Write Bug)!** অর্ডার DB-তে সেভ আছে, কিন্তু পেমেন্ট/ইমেইল সার্ভিস কোনোদিন জানতেই পারবে না। সমাধান: **Transactional Outbox**।", "The order is persisted while downstream services never hear about it — fix with **Transactional Outbox**!"),
    },
    visualizerId: "raft-consensus",
    visualizerIntro: t("কোরাম, লিডার ইলেকশন ও ডিস্ট্রিবিউটেড কনসেনসাস কীভাবে কাজ করে দেখে নাও।", "Inspect quorum agreement and leader-based replication below."),
    codeExample: {
      title: t("Transactional Outbox Worker & Saga Compensation (C / Rust / C#)", "Transactional Outbox Event Dispatch & Saga State (C / Rust / C#)"),
      description: t("ডুপ্লিকেট বা লস্ট ইভেন্ট ছাড়া নিরাপদ Outbox-এর মূল স্টেট লুপ।", "Atomic outbox state machine & Saga compensating step trigger."),
      c: {
        code: `#include <stdio.h>
typedef enum { TX_PENDING, TX_SENT } OutboxStatus;
typedef struct { int id; const char *event; OutboxStatus st; } OutboxRow;
int main(void) {
    OutboxRow row = {101, "OrderPlaced", TX_PENDING};
    /* Inside single DB tx: INSERT order + INSERT outbox(PENDING) */
    row.st = TX_SENT; /* Relay publishes then marks SENT */
    printf("outbox#%d (%s) status=%s\\n", row.id, row.event, row.st == TX_SENT ? "SENT" : "PENDING");
    return 0;
}`,
        note: t("DB কমিটের সাথে একই ট্রানজ্যাকশনে `outbox` রো লেখা বাধ্যতামূলক।", "Insert domain row and outbox row in the SAME DB transaction."),
        runCmd: "gcc -O2 -Wall outbox.c -o outbox && ./outbox",
      },
      rust: {
        code: `enum Step { ReserveStock, ChargeCard, BookDelivery }
fn compensate(failed_at: Step) -> Vec<&'static str> {
    match failed_at {
        Step::ReserveStock => vec![],
        Step::ChargeCard => vec!["ReleaseStock"],
        Step::BookDelivery => vec!["RefundCard", "ReleaseStock"],
    }
}
fn main() {
    println!("Rollback plan: {:?}", compensate(Step::BookDelivery));
}`,
        note: t("Saga Compensation সবসময় উল্টো ক্রমে (LIFO) চালাতে হয়!", "Compensate previously committed local steps in reverse order."),
        runCmd: "rustc saga.rs && ./saga",
      },
      csharp: {
        code: `string[] Compensate(string failedAt) => failedAt switch {
    "ChargeCard" => ["ReleaseStock"],
    "BookDelivery" => ["RefundCard", "ReleaseStock"],
    _ => []
};
Console.WriteLine("Rollback: " + string.Join(" -> ", Compensate("BookDelivery")));`,
        note: t("C# switch expression দিয়ে স্পষ্ট Saga rollback তালিকা।", "Declarative Saga compensation plan in modern C#."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("কখনো Dual-Write করবে না", "Never Dual-Write"), detail: t("DB + Kafka আলাদাভাবে কল করলে ক্র্যাশে অবশ্যই ডেটা হারাবে — Outbox ব্যবহার করো।", "Always bridge DB and broker via Transactional Outbox.") },
      { title: t("Saga = Compensate + Idempotent", "Saga Needs Compensation"), detail: t("সব কম্পেনসেটিং স্টেপ নিরাপদে একাধিকবার চলার মতো (Idempotent) বানাও।", "Make every compensating action retry-safe and idempotent.") },
      { title: t("সঠিক Consistency বেছে নাও", "Pick Minimum Consistency"), detail: t("সব জায়গায় Strong consistency চাইলে ল্যাটেন্সি ও খরচ আকাশছোঁয়া হয়।", "Use Eventual/Causal where domain allows.") },
    ],
    tradeoffColumns: ["2PC", "Saga (Orchestrated)", "Transactional Outbox"],
    tradeoffs: [
      { label: t("Atomicity", "Guarantee"), c: t("Strong (blocking locks)", "Strong ACID (blocks)"), rust: t("Eventual + Compensation", "Eventual via rollback"), csharp: t("Reliable event publish", "Zero dual-write loss") },
      { label: t("Best For", "Best For"), c: t("একই ক্লাস্টারের অভ্যন্তরীণ DB", "Tightly coupled DBs"), rust: t("মাল্টি-সার্ভিস বিজনেস ফ্লো", "Cross-service checkout"), csharp: t("DB → Kafka/SQS সিঙ্ক", "Reliable event emission") },
    ],
    quiz: [
      { id: "sd27-l5-q1", question: t("`db.commit()` এর পর `kafka.publish()` ফেল হওয়ার বাগকে কী বলে?", "Failing between `db.commit()` and `kafka.publish()` is called:"), options: [t("Dual-Write Bug", "Dual-Write Bug"), t("Cache Miss", "Cache Miss"), t("N+1 Problem", "N+1 Problem")], correctIndex: 0, explanation: t("Transactional Outbox দিয়ে এটি সম্পূর্ণ সমাধান হয়।", "Solved cleanly by the Transactional Outbox pattern.") },
      { id: "sd27-l5-q2", question: t("Two-Phase Commit (2PC)-এর সবচেয়ে বড় দুর্বলতা কোনটি?", "Main flaw of 2PC across microservices?"), options: [t("Coordinator ক্র্যাশ করলে লক ধরে ব্লক হয়ে থাকে", "Blocking locks if coordinator crashes"), t("JSON সাপোর্ট করে না", "No JSON support"), t("HTTPS লাগে না", "No HTTPS")], correctIndex: 0, explanation: t("রিসোর্স লক ধরে অপেক্ষা করার কারণে অ্যাভেইলেবিলিটি পড়ে যায়।", "Participants hold locks indefinitely waiting for decision.") },
      { id: "sd27-l5-q3", question: t("Saga প্যাটার্নে ৩য় ধাপ ফেল হলে আগের ২টি ধাপ কীভাবে ফেরানো হয়?", "How does Saga undo previously committed local steps?"), options: [t("Compensating Transactions দিয়ে (উল্টো ক্রমে)", "Compensating transactions in reverse order"), t("ডাটাবেস ডিলিট করে", "Dropping tables"), t("DNS ফ্ল্যাশ করে", "Flushing DNS")], correctIndex: 0, explanation: t("যেমন: `BookDelivery` ফেল → `RefundCard` → `ReleaseStock`।", "Semantic undo steps run in reverse order.") },
      { id: "sd27-l5-q4", question: t("কোন Consistency মডেলে কমেন্ট ও তার রিপ্লাইয়ের ক্রম সবসময় ঠিক থাকে, কিন্তু সম্পর্কহীন পোস্ট আলাদা ক্রমে আসতে পারে?", "Which model preserves cause-before-effect order only?"), options: [t("Causal Consistency", "Causal Consistency"), t("No Consistency", "No Consistency"), t("Strict Serializability", "Strict Serializability")], correctIndex: 0, explanation: t("Causal consistency কম ল্যাটেন্সিতে যৌক্তিক ক্রম ধরে রাখে।", "Causal respects happens-before dependencies.") },
      { id: "sd27-l5-q5", question: t("Transactional Outbox টেবিল থেকে কম-লেটেন্সিতে ইভেন্ট Kafka-তে পাঠাতে কোন টেকনোলজি জনপ্রিয়?", "Popular tool to stream Postgres Outbox rows to Kafka?"), options: [t("Debezium (CDC / WAL tailing)", "Debezium (CDC)"), t("cron every 24h", "Daily cron"), t("FTP", "FTP")], correctIndex: 0, explanation: t("Debezium সরাসরি WAL পড়ে কোনো polling লোড ছাড়াই ইভেন্ট পুশ করে।", "WAL-based CDC avoids heavy polling queries.") },
    ],
    furtherReading: [
      { title: "Microservices.io: Transactional Outbox", author: "Chris Richardson", section: t("Outbox & Saga Patterns", "Outbox & Saga Patterns"), isFree: true, url: "https://microservices.io/patterns/data/transactional-outbox.html" },
      { title: "DDIA Summary Notes", author: "Martin Kleppmann", section: t("Ch. 7 & 9 Consensus & 2PC", "Ch. 7 & 9 Consensus & 2PC"), isFree: true, url: "https://dataintensive.net/" },
    ],
    deepChapter: {
      primer: { title: t("প্রাথমিক পরিভাষা", "Pre-Flight Terms"), intro: t("ডিস্ট্রিবিউটেড ট্রানজ্যাকশনের ৩টি শব্দ:", "Key terms:"), terms: [{ term: "Dual-Write", meaning: t("একই অপারেশনে দুটি আলাদা সিস্টেমে (DB + Broker) আলাদাভাবে লেখা।", "Non-atomic writes to two independent systems.") }, { term: "Compensating Tx", meaning: t("কমিট হওয়া লোকাল কাজকে লজিক্যালি রিভার্স করা (যেমন Refund)।", "Domain action that semantically undoes prior work.") }, { term: "CDC", meaning: t("Change Data Capture — DB WAL থেকে সরাসরি পরিবর্তন স্ট্রিম করা।", "Streaming DB commits from write-ahead logs.") }] },
      naiveExample: { heading: t("সাধারণ ভুল: Outbox ছাড়া DB ও Kafka দুবার লেখা", "Naive Mistake: Separate DB Write + Kafka Publish"), intro: t("৯৯.৯% সময় কাজ করে, কিন্তু ঠিক পিক-আওয়ারে নেটওয়ার্ক ব্লিপ হলেই ডেটা হারিয়ে যায়!", "Works in dev, silently loses orders in production."), lang: "csharp", code: `await db.SaveChangesAsync(); // succeeded!
await kafka.ProduceAsync("orders", evt); // timeout -> LOST EVENT!`, output: `Order saved in DB, billing never notified!`, whyItFailed: [t("একই DB ট্রানজ্যাকশনে Outbox রো লিখে Relay/CDC দিয়ে পাঠাও।", "Use Transactional Outbox for atomic emission.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: Outbox টেবিল স্কিমা", "Step 1: Outbox Schema Design"), explain: t("`id`, `aggregate_id`, `event_type`, `payload`, `created_at` রাখো।", "Include idempotency ID and aggregate key for Kafka ordering."), lang: "c", code: `// CREATE TABLE outbox (id UUID PRIMARY KEY, topic TEXT, payload JSONB, sent_at TIMESTAMPTZ);`, output: `Single ACID commit captures state + event together`, breakdown: [t("পাবলিশের পর `sent_at` আপডেট করো বা CDC দিয়ে মুছে ফেলো।", "Clean up old rows periodically to prevent bloat.")] }],
      traps: [{ title: t("Saga রিফান্ড Idempotent না হওয়া", "Non-Idempotent Saga Compensation"), severity: "security", lang: "rust", incorrectCode: `refund_gateway.refund(order_id, amount)?; // retry refunds TWICE!`, errorOutput: `Network retry issued DOUBLE refund to customer!`, correctCode: `refund_gateway.refund_with_key(order_id, amount, format!("refund:{order_id}"))?;`, explanation: t("কম্পেনসেশন কল রিট্রাই হতে পারে — Idempotency key না থাকলে ডাবল রিফান্ড হবে!", "Every Saga step and compensation must carry an idempotency key.") }],
      advancedDive: { heading: t("সিনিয়র ডিপ ডাইভ: Read-Your-Writes Consistency", "Senior Deep Dive: Read-Your-Writes on Replicas"), intro: t("ইউজার প্রোফাইল আপডেট করেই রিফ্রেশ দিলে রেপ্লিকা ল্যাগের কারণে পুরোনো নাম দেখতে পারে!", "Replica lag confuses users right after their own writes."), blocks: [{ title: t("Primary Pinning (5s)", "Short Primary Pinning"), body: t("রাইটের পর ৫ সেকেন্ড ওই ইউজারের রিড প্রাইমারিতে পাঠাও (অথবা LSN/commit timestamp চেক করো)।", "Route recent writers briefly to primary or await replica LSN.") }], checklist: [t("সব DB→Broker ইভেন্ট Outbox/CDC দিয়ে যায়।", "Zero bare dual-writes."), t("প্রতিটি Saga স্টেপ Idempotent।", "Idempotent forward & undo actions."), t("ইউজার-নিজের রাইটে Read-your-writes নিশ্চিত।", "No stale refresh surprise.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Outbox Retry Filter", "Mini Challenge: Outbox Batch Picker"), prompt: t("`sent == false && attempts < 5` এমন ইভেন্টগুলো বাছাই করে একটি রিলে লুপ লেখো।", "Filter pending outbox events eligible for relay retry."), hint: t("এক্সপোনেনশিয়াল ব্যাকঅফ টাইমস্ট্যাম্পও চেক করলে আরও ভালো।", "Check both unsent status and retry cap."), lang: "csharp", sampleSolution: `record OutboxMsg(int Id, bool Sent, int Attempts);
var batch = msgs.Where(m => !m.Sent && m.Attempts < 5).Take(50).ToList();` },
      nextBridge: { text: t("মাল্টি-সার্ভিস ট্রানজ্যাকশন শেষ! এবার বিলিয়ন রেকর্ড ও রিয়েল-টাইম লোকেশনের জন্য শেখো **Layer 6: Geohash/H3, Bloom Filter, HLL ও Data Lakehouse**!", "Next: **Layer 6 — Geospatial, Probabilistic DS & Big Data Lakehouse**."), nextSlug: "sysdesign-geospatial-probabilistic-lakehouse", nextTitle: t("L6: Geospatial, Bloom ও Lakehouse", "L6: Geo, Bloom & Lakehouse") },
    },
  },

  // =========================================================================
  // LAYER 6: sysdesign-geospatial-probabilistic-lakehouse
  // =========================================================================
  {
    slug: "sysdesign-geospatial-probabilistic-lakehouse",
    stageId: 5,
    order: 632,
    codeMode: "tri-lang",
    title: t(
      "Layer 6: Data at Scale — Geospatial (Geohash/S2/H3), Probabilistic DS (Bloom/HLL/CMS) ও Lakehouse",
      "Layer 6: Data at Scale — Geospatial (Geohash/S2/H3), Probabilistic DS & Data Lakehouse",
    ),
    shortTitle: t("L6: Geo, Bloom ও Lakehouse", "L6: Geo, Bloom & Lakehouse"),
    summary: t(
      "Uber/Foodpanda-র মতো কাছের রাইডার খোঁজা (`Geohash`, `Quadtree`, `Google S2`, `Uber H3`); মেমোরি বাঁচিয়ে বিলিয়ন ডেটা মাপা (`Bloom Filter`, `HyperLogLog`, `Count-Min Sketch`); এবং Batch vs Stream, CDC, MapReduce, ETL/ELT, Warehouse vs Lake vs Lakehouse।",
      "Scale beyond traditional tables: Geospatial indexes (Geohash, Quadtree, S2, H3), Probabilistic structures (Bloom, HyperLogLog, Count-Min Sketch), and Batch/Stream/CDC/Lakehouse.",
    ),
    readMinutes: 20,
    difficulty: "Advanced",
    prerequisites: ["sysdesign-distributed-tx-saga-outbox"],
    whyItMatters: t(
      "১ কোটি ইউনিক ভিজিটর গুনতে `HashSet` নিলে GB-এর পর GB RAM পুড়ে যাবে — যেখানে **HyperLogLog** মাত্র **12 KB** মেমোরিতে ~0.8% অ্যাকুরেসিতে উত্তর দেয়! আর Uber/Foodpanda-র লোকেশন সার্চ **H3/Geohash** ছাড়া অসম্ভব।",
      "Counting billions or searching nearby riders breaks naive tables. Probabilistic & geospatial indexes deliver 1000x memory/CPU savings.",
    ),
    mentalModel: {
      heading: t("ঢাকা শহরকে ষড়ভুজে ভাগ করা ও ১২ KB-তে কোটি মানুষ গোনা", "Hex Grids & Counting Millions in 12 KB"),
      paragraphs: [
        t("**Geospatial Indexing:** **Geohash** (base32 স্ট্রিং প্রিফিক্স — কাছের জায়গা একই প্রিফিক্স!), **Quadtree** (ঘন এলাকায় বেশি ছোট বক্স — শহরের সেন্টারে নিখুঁত), **Google S2** (গোলকের ওপরে স্কয়ার), **Uber H3** (ষড়ভুজ/Hexagon — ৬টি প্রতিবেশী সমদূরবর্তী, এজ-ইফেক্ট কম!)।", "**Geospatial:** Geohash uses prefix strings; Quadtree adapts to density; S2 projects onto spheres; H3 uses hexagons for uniform neighbor distance."),
        t("**Probabilistic Data Structures:** **Bloom Filter** ('নেই' = ১০০% নিশ্চিত, 'আছে' = হয়তো আছে; LSM-Tree/DB ডিস্ক রিড বাঁচায়!)। **HyperLogLog (HLL)** = ১২ KB-তে বিলিয়ন ইউনিক কাউন্ট (`PFADD`/`PFCOUNT`)। **Count-Min Sketch** = টপ-K হেভি হিটার/ট্রেন্ডিং হ্যাশট্যাগ।", "**Probabilistic DS:** Bloom Filters prevent wasted disk lookups; HyperLogLog estimates unique cardinality in ~12 KB; Count-Min Sketch tracks frequent heavy hitters."),
        t("**Batch vs Stream & Storage Tiers:** **Batch** (Spark/MapReduce) = ঘণ্টা/দিন পর বড় বিশ্লেষণ। **Stream** (Kafka/Flink) = মিলিসেকেন্ডে রিয়েল-টাইম অ্যালার্ট। **Data Warehouse** (structured SQL/Snowflake) vs **Data Lake** (raw S3) vs **Data Lakehouse** (Iceberg/Delta — S3-এর খরচে Warehouse-এর ACID!)।", "**Analytics at Scale:** Batch for deep historical jobs, Stream for real-time reactions, Warehouse for BI SQL, Lake for raw blobs, and Lakehouse (Iceberg/Delta) uniting both."),
      ],
      analogy: t("Bloom Filter হলো দারোয়ানের খাতা — নাম না থাকলে ১০০% ভেতরে নেই! আর H3 হলো মৌচাকের ষড়ভুজ ঘর — নিজের ঘর + পাশের ৬ ঘর দেখলেই সব কাছের রাইডার পাওয়া যায়।", "Bloom Filter = bouncer instantly ruling out non-members; H3 = honeycomb cells making neighbor lookup trivial."),
    },
    predictPuzzle: {
      prompt: t("একটি **Bloom Filter** যদি বলে `key 'xyz' exists = FALSE` — তবে কি তোমার DB চেক করা উচিত?", "If a Bloom Filter returns `FALSE` for key `'xyz'`, should you query the database?"),
      answer: t("**একদম না!** Bloom Filter-এ কোনো **False Negative নেই** — `FALSE` মানে ১০০% নিশ্চিত DB-তে নেই (ডিস্ক I/O বেঁচে গেল!)। শুধু `TRUE` বললে DB চেক করতে হয়।", "**Never!** Bloom Filters guarantee **zero false negatives** — `FALSE` means definitely absent."),
    },
    visualizerId: "geo-prob-scale",
    visualizerIntro: t("Bloom Filter-এর বিট-অ্যারে ইনসার্ট/কোয়েরি ও Geohash/H3 নেইবার স্ক্যান হাতে-কলমে দেখো।", "Test false positives in a live Bloom Filter and move a rider across geo grid cells."),
    codeExample: {
      title: t("Minimal Bloom Filter Bit-Array (C / Rust / C#)", "Minimal Bloom Filter Bit-Array (C / Rust / C#)"),
      description: t("ডাবল-হ্যাশ দিয়ে একটি 64-বিট টাইনি Bloom Filter — শূন্য ডিপেন্ডেন্সি।", "Tiny 64-bit Bloom Filter using double hashing in C, Rust & C#."),
      c: {
        code: `#include <stdint.h>
#include <stdio.h>
static uint64_t bloom_hash(const char *s, uint64_t seed) {
    uint64_t h = seed;
    while (*s) h = (h * 131u) ^ (unsigned char)(*s++);
    return 1ULL << (h & 63u);
}
int main(void) {
    uint64_t bf = 0;
    bf |= bloom_hash("dhaka", 17) | bloom_hash("dhaka", 53);
    uint64_t q1 = bloom_hash("dhaka", 17) | bloom_hash("dhaka", 53);
    uint64_t q2 = bloom_hash("mars", 17) | bloom_hash("mars", 53);
    printf("dhaka=%d, mars=%d\\n", (bf & q1) == q1, (bf & q2) == q2);
    return 0;
}`,
        note: t("মাত্র ৮ বাইট (`uint64_t`) ব্যবহার করেই ইনস্ট্যান্ট মেম্বারশিপ চেক!", "64-bit mask Bloom Filter using just 8 bytes of RAM."),
        runCmd: "gcc -O2 -Wall bloom.c -o bloom && ./bloom",
      },
      rust: {
        code: `fn mask(s: &str, seed: u64) -> u64 {
    let mut h = seed;
    for b in s.bytes() { h = h.wrapping_mul(131) ^ b as u64; }
    1u64 << (h & 63)
}
fn main() {
    let mut bf = 0u64;
    bf |= mask("dhaka", 17) | mask("dhaka", 53);
    let q = mask("dhaka", 17) | mask("dhaka", 53);
    println!("dhaka maybe in = {}", (bf & q) == q);
}`,
        note: t("Rust `wrapping_mul` দিয়ে নিরাপদ হ্যাশিং।", "Deterministic wrapping hash in Rust."),
        runCmd: "rustc bloom.rs && ./bloom",
      },
      csharp: {
        code: `ulong Mask(string s, ulong seed) {
    ulong h = seed;
    foreach (char c in s) h = h * 131UL ^ c;
    return 1UL << (int)(h & 63);
}
ulong bf = Mask("dhaka", 17) | Mask("dhaka", 53);
ulong q = Mask("dhaka", 17) | Mask("dhaka", 53);
Console.WriteLine($"dhaka maybe in = {(bf & q) == q}");`,
        note: t("বিটওয়াইজ মাস্কে সুপার-ফাস্ট চেক।", "Zero-allocation bitwise Bloom check."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("H3 > Geohash বাউন্ডারিতে", "H3 Reduces Boundary Artifacts"), detail: t("ষড়ভুজের ৬টি প্রতিবেশী সমদূরবর্তী — রাইড-শেয়ারিংয়ে দুর্দান্ত।", "Hexagons provide uniform neighbor distances.") },
      { title: t("Exact দরকার না হলে HLL/Bloom", "Trade Tiny Error for 1000x RAM"), detail: t("১২ KB-তে বিলিয়ন ইউনিক ভিউ গোনা যায় (Redis `PFCOUNT`)।", "Redis HyperLogLog counts billions in 12 KB.") },
      { title: t("Lakehouse = Lake + ACID", "Data Lakehouse Unites Worlds"), detail: t("Apache Iceberg/Delta দিয়ে অবজেক্ট স্টোরেজেই টাইম-ট্রাভেল SQL।", "Open table formats bring ACID to S3 lakes.") },
    ],
    tradeoffColumns: ["Data Warehouse", "Data Lake", "Data Lakehouse"],
    tradeoffs: [
      { label: t("Data Type", "Schema"), c: t("স্ট্রাকচার্ড (Schema-on-write)", "Structured SQL"), rust: t("যেকোনো র ফাইল (Schema-on-read)", "Raw unstructured"), csharp: t("স্ট্রাকচার্ড + আনস্ট্রাকচার্ড (ACID)", "Open ACID tables") },
      { label: t("Cost", "Cost"), c: t("বেশি (কম্পিউট+স্টোরেজ)", "Higher"), rust: t("সবচেয়ে সস্তা (S3)", "Lowest (S3)"), csharp: t("সস্তা S3 + ফাস্ট কুয়েরি", "Low S3 + BI speed") },
    ],
    quiz: [
      { id: "sd27-l6-q1", question: t("বিলিয়ন ইউনিক ইউজার আনুমানিক গুনতে মাত্র ১২ KB মেমোরি নেয় কোন স্ট্রাকচার?", "Estimates unique counts across billions using only ~12 KB?"), options: [t("HashSet", "HashSet"), t("HyperLogLog (HLL)", "HyperLogLog (HLL)"), t("B-Tree", "B-Tree")], correctIndex: 1, explanation: t("Redis-এর `PFADD`/`PFCOUNT` ভেতরে HyperLogLog ব্যবহার করে।", "HLL achieves ~0.81% standard error in 12 KB.") },
      { id: "sd27-l6-q2", question: t("কোন জিওস্পেশিয়াল ইনডেক্সে প্রতিটি সেলের ৬টি প্রতিবেশী সমদূরবর্তী?", "Which geospatial index uses hexagons with equidistant neighbors?"), options: [t("Uber H3", "Uber H3"), t("Geohash", "Geohash"), t("B+ Tree", "B+ Tree")], correctIndex: 0, explanation: t("ষড়ভুজ গ্রিডে কর্নার ডিস্টর্টশন নেই।", "H3 hexagons eliminate diagonal neighbor skew.") },
      { id: "sd27-l6-q3", question: t("Bloom Filter সম্পর্কে কোন তথ্যটি **সত্য**?", "Which statement is TRUE about a Bloom Filter?"), options: [t("False Negative অসম্ভব (নেই বললে ১০০% নেই)", "Zero false negatives"), t("False Positive অসম্ভব", "Zero false positives"), t("সহজে আইটেম ডিলিট করা যায়", "Supports native deletion")], correctIndex: 0, explanation: t("ডিলিট করতে Counting Bloom বা Cuckoo Filter লাগে।", "Never misses an inserted key; may emit false positives.") },
      { id: "sd27-l6-q4", question: t("ফ্রিকোয়েন্সি বা টপ-K ট্রেন্ডিং শব্দ আনুমানিক মাপতে কোন স্ট্রাকচার ব্যবহৃত হয়?", "Which estimates item frequencies for Top-K / heavy hitters?"), options: [t("Count-Min Sketch", "Count-Min Sketch"), t("Quadtree", "Quadtree"), t("Merkle Tree", "Merkle Tree")], correctIndex: 0, explanation: t("Count-Min Sketch কনস্ট্যান্ট মেমোরিতে স্ট্রিমিং কাউন্ট রাখে।", "CMS tracks approximate frequency in sublinear space.") },
      { id: "sd27-l6-q5", question: t("Object Storage-এর কম খরচে ACID ট্রানজ্যাকশন ও Schema Evolution দেয় কোনটি?", "Adds ACID transactions & SQL performance on top of Data Lakes?"), options: [t("Data Lakehouse (Iceberg/Delta)", "Data Lakehouse (Iceberg/Delta)"), t("SMTP Relay", "SMTP Relay"), t("DNS Zone", "DNS Zone")], correctIndex: 0, explanation: t("Apache Iceberg ও Delta Lake ওপেন টেবিল ফরম্যাট হিসেবে কাজ করে।", "Lakehouse combines lake elasticity with warehouse reliability.") },
    ],
    furtherReading: [
      { title: "Uber H3 Indexing", author: "Uber", section: t("Hierarchical Hexagonal Grid", "Hierarchical Hexagonal Grid"), isFree: true, url: "https://h3geo.org/docs/" },
      { title: "Redis Probabilistic Data Structures", author: "Redis", section: t("Bloom, Cuckoo, HLL & CMS", "Bloom, Cuckoo, HLL & CMS"), isFree: true, url: "https://redis.io/docs/latest/develop/data-types/probabilistic/" },
    ],
    deepChapter: {
      primer: { title: t("প্রাথমিক পরিভাষা", "Pre-Flight Terms"), intro: t("স্কেল-ডেটার ৩টি টার্ম:", "Key terms:"), terms: [{ term: "False Positive", meaning: t("আইটেম না থাকা সত্ত্বেও 'হয়তো আছে' বলা।", "Filter reports present when key is absent.") }, { term: "ELT vs ETL", meaning: t("আগে raw লোড করে পরে ট্রান্সফর্ম (ELT) — মডার্ন ক্লাউডে জনপ্রিয়।", "Load raw first, transform in-warehouse (ELT).") }, { term: "Merkle Tree", meaning: t("হ্যাশ-ট্রি দিয়ে দ্রুত দুটি রেপ্লিকার ডেটা পার্থক্য বের করা (Dynamo/Git)।", "Hash tree for fast anti-entropy sync.") }] },
      naiveExample: { heading: t("সাধারণ ভুল: SQL `SQRT(...)` দিয়ে ১০ লাখ ড্রাইভার স্ক্যান", "Naive Mistake: Computing Distance to Every Driver"), intro: t("প্রতিটি রিকোয়েস্টে পুরো টেবিল স্ক্যান করলে DB CPU ১০০%-এ লক হয়ে যাবে!", "Full table trig scans collapse under real ride traffic."), lang: "c", code: `// Bad: O(N) scan of all 1M drivers on every ride request
// SELECT * FROM drivers ORDER BY distance(lat, lon, ulat, ulon) LIMIT 5;`, output: `Query time: 4.8s -> DB CPU pinned at 100%!`, whyItFailed: [t("Geohash/H3 সেল ইনডেক্সে শুধু পাশের ৯/৭টি সেল ফিল্টার করো।", "Filter to neighboring spatial index cells first.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: Redis HyperLogLog", "Step 1: O(1) Unique Count"), explain: t("কোটি ইউনিক ভিজিটর রাখতে `PFADD` + `PFCOUNT` মাত্র ১২ KB নেয়।", "Use `PFADD` / `PFCOUNT` for approximate uniques."), lang: "rust", code: `// PFADD page:home user_42  -> PFCOUNT page:home`, output: `12 KB RAM for 100,000,000 unique users (~0.8% error)`, breakdown: [t("এক্সাক্ট বিলিংয়ের জন্য নয়, অ্যানালিটিক্সে আদর্শ।", "Ideal for dashboards, not financial billing.")] }],
      traps: [{ title: t("Standard Bloom Filter থেকে আইটেম ডিলিট করার চেষ্টা", "Deleting From a Standard Bloom Filter"), severity: "crash", lang: "c", incorrectCode: `// Setting shared bit back to 0 breaks OTHER keys hashing to that bit!
bf &= ~bloom_hash("dhaka", 17);`, errorOutput: `False negative introduced! Existing key "khulna" now reports MISSING!`, correctCode: `// Use Counting Bloom (counters per slot) or Cuckoo Filter for deletions`, explanation: t("শেয়ার্ড বিট ০ করে দিলে অন্য কী-র জন্য False Negative তৈরি হয়!", "Clearing shared bits corrupts unrelated keys.") }],
      advancedDive: { heading: t("সিনিয়র ডিপ ডাইভ: Lambda vs Kappa Architecture", "Senior Deep Dive: Lambda vs Kappa"), intro: t("Lambda-তে Batch ও Stream আলাদা কোডবেস মেইনটেইন করতে হয়; Kappa সবকিছুকে Kafka লগ রি-প্লে দিয়ে এক পাইপলাইনে রাখে।", "Kappa eliminates dual-codebase drift via replayable streams."), blocks: [{ title: t("When to Prefer Kappa", "Kappa Simplicity"), body: t("Kafka দীর্ঘ রিটেনশন + Flink থাকলে একই কোড দিয়ে রিয়েল-টাইম ও ব্যাকফিল উভয়ই চলে।", "One streaming codebase replays historical logs on demand.") }], checklist: [t("জিও সার্চে H3/Geohash/Quadtree ইনডেক্স।", "Spatial index avoids full scans."), t("অপ্রয়োজনীয় DB রিড ঠেকাতে Bloom Filter।", "Bloom guards hot negative lookups."), t("র ডেটা ও BI অ্যানালিটিক্স Lakehouse-এ।", "Clean Bronze/Silver/Gold tiers.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Bloom Bit-Array সাইজ", "Mini Challenge: Multiple Hash Insertion"), prompt: t("উপরের 64-bit Bloom Filter-এ `insert` ও `contains` ফাংশন দুটি `3`টি ভিন্ন সিড দিয়ে লেখো।", "Implement `insert` and `might_contain` using 3 distinct hash seeds."), hint: t("তিনটি সিড লুপ করে প্রতিটি বিট সেট ও চেক করো।", "OR all 3 bit masks on insert; AND-compare on query."), lang: "rust", sampleSolution: `fn masks(s: &str) -> u64 {
    [17u64, 53, 97].into_iter().fold(0, |acc, seed| {
        let h = s.bytes().fold(seed, |x, b| x.wrapping_mul(131) ^ b as u64);
        acc | (1u64 << (h & 63))
    })
}` },
      nextBridge: { text: t("ডেটা-অ্যাট-স্কেল কমপ্লিট! এবার প্রোডাকশনে নিরাপদে রিলিজ করতে শেখো **Layer 7: Rolling, Blue-Green, Canary ও Expand-Contract Migrations**!", "Next: **Layer 7 — Safe Deployments, Canary Rollouts & Zero-Downtime Migrations**."), nextSlug: "sysdesign-deployment-strategies-prod", nextTitle: t("L7: Deployment স্ট্র্যাটেজি", "L7: Deploy Strategies") },
    },
  },

  // =========================================================================
  // LAYER 7: sysdesign-deployment-strategies-prod
  // =========================================================================
  {
    slug: "sysdesign-deployment-strategies-prod",
    stageId: 5,
    order: 634,
    codeMode: "tri-lang",
    title: t(
      "Layer 7: Running in Production — Rolling, Blue-Green, Canary, Shadow ও Zero-Downtime Migrations",
      "Layer 7: Running in Production — Rolling, Blue-Green, Canary, Shadow & Safe Migrations",
    ),
    shortTitle: t("L7: Deploy ও Rollback", "L7: Deploy & Rollback"),
    summary: t(
      "CI/CD ইম্যুটেবল আর্টিফ্যাক্ট, Rolling vs Blue-Green vs Canary vs Shadow/Dark Launch, Feature Flags, Expand-and-Contract জিরো-ডাউনটাইম স্কিমা মাইগ্রেশন, এবং Logs/Metrics/Traces-ভিত্তিক অটো রোলব্যাক।",
      "Ship safely with CI/CD, Rolling vs Blue-Green vs Canary vs Shadow launches, Feature Flags, Expand-and-Contract schema migrations, and metric-driven auto-rollbacks.",
    ),
    readMinutes: 16,
    difficulty: "Intermediate",
    prerequisites: ["sysdesign-geospatial-probabilistic-lakehouse"],
    whyItMatters: t(
      "সিস্টেম ডিজাইন শুধু কাগজের ডায়াগ্রাম নয় — আসল পরীক্ষা শুক্রবার বিকেলে ডিপ্লয় করার সময়! নিরাপদ Canary ও Expand-Contract মাইগ্রেশন ছাড়া একটা ভুল রিলিজেই পুরো কোম্পানি ডাউন হয়।",
      "Architecture means nothing if every deploy risks downtime. Canary rollouts and backward-compatible migrations make releases boring.",
    ),
    mentalModel: {
      heading: t("বিমানের নতুন ইঞ্জিন পরীক্ষা — সব যাত্রীর ওপর নয়, আগে ১টি টেস্টে!", "Testing Releases Safely Before 100% Traffic"),
      paragraphs: [
        t("**Rolling:** পুরোনো পড একে একে বদলে নতুন পড আসে (১x খরচ, কিন্তু mixed v1/v2 চলে)। **Blue-Green:** হুবহু ২টি এনভায়রনমেন্ট — LB ফ্লিপ করলেই ১০০% সুইচ, ভুল হলে ১ সেকেন্ডে রোলব্যাক! (২x খরচ)।", "**Rolling** replaces gradually at 1x cost; **Blue-Green** keeps a warm twin for instant router rollback at 2x cost."),
        t("**Canary & Shadow:** **Canary** আগে ৫% → ২৫% → ১০০% ইউজার দেখে (Error rate/P99 বাড়লেই অটো-রোলব্যাক!)। **Shadow (Dark Launch)** প্রোডাকশন ট্রাফিক v2-তে মিরর করে কিন্তু ইউজারকে শুধু v1-এর উত্তর দেয় (০% রিস্ক!)।", "**Canary** limits blast radius to 5%; **Shadow** validates real traffic with zero user impact."),
        t("**Expand-and-Contract Schema Migration:** কখনো এক ধাপে কলাম `RENAME` বা `DROP` করবে না! ধাপ ১: নতুন কলাম যোগ (`Expand`) → ধাপ ২: অ্যাপ দুটোতেই লেখে + ব্যাকফিল → ধাপ ৩: নতুন কলাম পড়ে → ধাপ ৪: পুরোনো কলাম বাদ (`Contract`)।", "**Expand-and-Contract:** Add new column, dual-write & backfill, switch reads, then drop old column across separate releases."),
      ],
      analogy: t("Feature Flag = ঘরের সুইচ বোর্ড — কোড আবার ডিপ্লয় না করেই ১ ক্লিকে নতুন ফিচার অন/অফ!", "Feature Flags = circuit switches that decouple deployment from release."),
    },
    predictPuzzle: {
      prompt: t("রোলিং ডিপ্লয়ের সময় `v1` এবং `v2` সার্ভার একসাথে চলছে — তখন তুমি সরাসরি `ALTER TABLE users RENAME COLUMN name TO full_name` চালালে কী হবে?", "During a rolling deploy with v1 and v2 running together, you rename column `name` to `full_name`. What happens?"),
      answer: t("**তাৎক্ষণিক 500 ক্র্যাশ!** এখনো চলা সব `v1` পড `column \"name\" does not exist` এরর খাবে। সবসময় **Expand-and-Contract** করতে হবে!", "Every live **v1** pod instantly crashes with missing-column SQL errors!"),
    },
    visualizerId: "deploy-rollout-strategies",
    visualizerIntro: t("১০টি সার্ভারে `v2` বাগ ইনজেক্ট করে দেখো কোন ডিপ্লয়মেন্ট স্ট্র্যাটেজিতে কত % ইউজার আক্রান্ত হয়!", "Inject a v2 bug and compare user blast radius across all 4 rollout strategies."),
    codeExample: {
      title: t("Deterministic Feature-Flag / Canary Percentage Gate (C / Rust / C#)", "Deterministic Canary Rollout Gate (C / Rust / C#)"),
      description: t("একই ইউজার যেন রিফ্রেশে v1 ↔ v2 ফ্লিকার না করে, তাই `user_id` হ্যাশ করে স্টেবল Canary বাকেটিং।", "Sticky hash-based percentage rollout so users never flip-flop between v1 and v2."),
      c: {
        code: `#include <stdint.h>
#include <stdio.h>
static int in_canary(uint64_t user_id, uint32_t pct) {
    uint64_t h = (user_id * 11400714819323198485ULL) >> 32;
    return (uint32_t)(h % 100u) < pct;
}
int main(void) {
    printf("u=42 @ 10%% -> %s\\n", in_canary(42, 10) ? "v2 (canary)" : "v1");
    return 0;
}`,
        note: t("র‍্যান্ডম নয়, হ্যাশ-ভিত্তিক বাকেটিং — ইউজার এক্সপেরিয়েন্স কনসিসটেন্ট থাকে।", "Deterministic bucketing prevents UI flicker across requests."),
        runCmd: "gcc -O2 -Wall canary.c -o canary && ./canary",
      },
      rust: {
        code: `fn in_canary(user_id: u64, pct: u64) -> bool {
    let h = user_id.wrapping_mul(11400714819323198485) >> 32;
    (h % 100) < pct
}
fn main() { println!("u=42 @ 10% => {}", in_canary(42, 10)); }`,
        note: t("শূন্য স্টেট ও শূন্য DB কলে মিলিসেকেন্ডে ফ্ল্যাগ ইভ্যালুয়েশন।", "Fast stateless flag evaluation with zero DB round-trips."),
        runCmd: "rustc canary.rs && ./canary",
      },
      csharp: {
        code: `bool InCanary(ulong userId, uint pct) => ((userId * 11400714819323198485UL >> 32) % 100) < pct;
Console.WriteLine($"u=42 @ 10% => {InCanary(42, 10)}");`,
        note: t("রোলব্যাক করতে শুধু `pct = 0` করে দাও!", "Instant kill-switch by dropping `pct` to 0."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("Deploy ≠ Release", "Decouple Deploy & Release"), detail: t("Feature Flag দিয়ে কোড ডিপ্লয় করে ধীরে ধীরে ইউজারকে খুলে দাও।", "Use feature flags to toggle exposure safely.") },
      { title: t("Expand-and-Contract DB", "Safe Schema Migrations"), detail: t("একই রিলিজে কখনো ব্রেকিং DDL চালাবে না।", "Keep schema backward-compatible across rolling releases.") },
      { title: t("SLO-ভিত্তিক অটো রোলব্যাক", "Automated Canary Abort"), detail: t("Error rate বা P99 বাড়লে মানুষের অপেক্ষা না করে রোলব্যাক করো।", "Gate rollouts automatically on metrics & traces.") },
    ],
    tradeoffColumns: ["Rolling", "Blue-Green", "Canary"],
    tradeoffs: [
      { label: t("Blast Radius", "Blast Radius"), c: t("মাঝারি", "Medium"), rust: t("১০০% (তবে ইনস্ট্যান্ট ফ্লিপ)", "100% (instant flip)"), csharp: t("সবচেয়ে কম (৫%)", "Minimal (5%)") },
      { label: t("Infra Cost", "Infra Cost"), c: t("১x", "1x"), rust: t("২x", "2x"), csharp: t("~১.১x", "~1.1x") },
    ],
    quiz: [
      { id: "sd27-l7-q1", question: t("রিয়েল ট্রাফিক v2-তে পাঠিয়ে টেস্ট করবে, কিন্তু ইউজার শুধু v1-এর উত্তর পাবে — একে কী বলে?", "Mirrors prod traffic to v2 while returning only v1 responses:"), options: [t("Shadow / Dark Launch", "Shadow / Dark Launch"), t("Rolling Update", "Rolling Update"), t("Big Bang Cutover", "Big Bang")], correctIndex: 0, explanation: t("Shadow টেস্টিংয়ে ইউজার ইমপ্যাক্ট শূন্য।", "Zero user impact while validating v2 under live load.") },
      { id: "sd27-l7-q2", question: t("কোন মাইগ্রেশন পদ্ধতিতে `v1` ও `v2` একসাথে নিরাপদে চলে?", "Pattern keeping DB schema compatible for v1 and v2 simultaneously?"), options: [t("Expand and Contract", "Expand and Contract"), t("Drop-and-Recreate", "Drop-and-Recreate"), t("Inline Rename", "Inline Rename")], correctIndex: 0, explanation: t("আগে যোগ, পরে ব্যাকফিল, শেষে পুরোনোটা বাদ।", "Multi-step additive migration avoids downtime.") },
      { id: "sd27-l7-q3", question: t("Blue-Green ডিপ্লয়মেন্টের প্রধান সুবিধা কী?", "Biggest strength of Blue-Green deployments?"), options: [t("সবচেয়ে কম মেমোরি", "Lowest infra cost"), t("ইনস্ট্যান্ট (<1s) রোলব্যাক", "Instant router rollback"), t("কোনো টেস্টিং লাগে না", "No testing needed")], correctIndex: 1, explanation: t("লোড ব্যালান্সার পুরোনো Blue-তে ঘুরিয়ে দিলেই সাথে সাথে ফিক্স।", "Flipping the LB back restores v1 immediately.") },
      { id: "sd27-l7-q4", question: t("Observability-এর তিনটি মূল স্তম্ভ কী কী?", "What are the three pillars of observability?"), options: [t("Logs, Metrics, Distributed Traces", "Logs, Metrics, Traces"), t("DNS, TCP, UDP", "DNS, TCP, UDP"), t("RAM, CPU, Disk", "RAM, CPU, Disk")], correctIndex: 0, explanation: t("OpenTelemetry দিয়ে ৩টি একসাথে কোরিলেট করা হয়।", "Correlate logs, metrics, and traces via trace_id.") },
      { id: "sd27-l7-q5", question: t("Canary রোলআউটকে কেন `user_id` হ্যাশ দিয়ে বাকেটিং করা হয়?", "Why hash `user_id` for canary bucketing instead of random per-request?"), options: [t("ইউজার যেন প্রতি রিফ্রেশে v1 ↔ v2 ফ্লিকার না করে", "Prevents flicker between v1 and v2"), t("CPU ১০০% করতে", "To spike CPU"), t("ক্যাশ বন্ধ করতে", "To disable cache")], correctIndex: 0, explanation: t("স্টিকি ডিটারমিনিস্টিক বাকেটিং সঠিক A/B মেট্রিক দেয়।", "Ensures consistent user experience and clean metrics.") },
    ],
    furtherReading: [
      { title: "Martin Fowler: Canary Release", author: "Martin Fowler", section: t("Canary & Feature Flags", "Canary & Feature Flags"), isFree: true, url: "https://martinfowler.com/bliki/CanaryRelease.html" },
      { title: "Google SRE Workbook", author: "Google", section: t("Canarying Releases", "Canarying Releases"), isFree: true, url: "https://sre.google/workbook/canarying-releases/" },
    ],
    deepChapter: {
      primer: { title: t("প্রাথমিক পরিভাষা", "Pre-Flight Terms"), intro: t("রিলিজের ৩টি টার্ম:", "Key terms:"), terms: [{ term: "Blast Radius", meaning: t("বাগ হলে কত শতাংশ ইউজার/সার্ভিস আক্রান্ত হবে।", "Scope of damage from a bad change.") }, { term: "Kill Switch", meaning: t("ডিপ্লয় না করেই ১ সেকেন্ডে ফিচার বন্ধ করার ফ্ল্যাগ।", "Config flag disabling broken paths immediately.") }, { term: "Immutable Artifact", meaning: t("একবার বিল্ড করা Docker ইমেজ সব এনভায়রনমেন্টে একই থাকে।", "Build once, promote identically across envs.") }] },
      naiveExample: { heading: t("সাধারণ ভুল: ফ্লিকারিং র‍্যান্ডম Canary", "Naive Mistake: Random Per-Request Canary"), intro: t("`rand() % 100 < 10` দিলে একই ইউজার এক পেজে v2 আর পরের রিফ্রেশে v1 দেখবে!", "Per-request randomness breaks sessions and A/B analytics."), lang: "c", code: `// Bad: inconsistent per request
if (rand() % 100 < 10) route_to_v2();`, output: `User sees new checkout -> refreshes -> old checkout!`, whyItFailed: [t("হ্যাশ-ভিত্তিক ডিটারমিনিস্টিক বাকেটিং ব্যবহার করো।", "Hash a stable user or session key instead.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: Safe Rollout Checklist", "Step 1: Metric-Gated Rollout"), explain: t("প্রতিটি ধাপে ৫ মিনিট `5xx` রেট ও `P99` দেখো।", "Bake each canary stage with automated SLO checks."), lang: "csharp", code: `if (canaryErrorRate > baseline * 2) TriggerRollback();`, output: `Bad deploy auto-aborted at 5% traffic`, breakdown: [t("মানুষের নোটিশ করার আগেই রোলব্যাক শেষ!", "Limits outages to minutes.")] }],
      traps: [{ title: t("Blue-Green-এ DB Schema ভুলে যাওয়া", "Breaking Shared DB in Blue-Green"), severity: "crash", lang: "rust", incorrectCode: `// Green runs DROP TABLE old_orders while Blue is still ready for rollback!`, errorOutput: `Instant rollback to Blue fails with 500 relation does not exist!`, correctCode: `// Keep schema backward-compatible so Blue rollback always works!`, explanation: t("Blue-Green-এ দুটো ভার্সন একই DB শেয়ার করলে ডিলিট করার আগে Blue পুরোপুরি সরিয়ে নাও।", "Never drop columns until rollback window expires.") }],
      advancedDive: { heading: t("সিনিয়র ডিপ ডাইভ: Multi-Region Wave Deploy", "Senior Deep Dive: Cell-Based Rollouts"), intro: t("একটি ছোট রিজিয়নে বা সেলে আগে ডিপ্লয় করে তারপর বাকিগুলোয় রোলআউট।", "Stage changes region-by-region to survive global faults."), blocks: [{ title: t("Zero-Blast Cell Architecture", "Cell Isolation"), body: t("প্রতিটি সেল আলাদা DB + LB রাখলে একটির আউটেজ অন্য শহরে ছড়ায় না।", "Blast radius stays capped to one isolated cell.") }], checklist: [t("রিলিজের আগে রোলব্যাক পথ টেস্ট করা।", "Rollback verified before deploy."), t("ব্রেকিং DDL-এ Expand-and-Contract।", "Additive migrations only."), t("Logs/Metrics/Traces-এ trace_id যুক্ত।", "Full observability wired.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Canary Promote / Abort Decision", "Mini Challenge: Automated Canary Gate"), prompt: t("`err_rate_pct` এবং `p99_ms` দেখে `PROMOTE` নাকি `ABORT` রিটার্ন করবে লেখো।", "Write an automated gate returning `ABORT` if error rate > 1% or P99 > 400ms."), hint: t("দুটি শর্তই `||` দিয়ে চেক করো।", "Fail fast if either SLO guard trips."), lang: "c", sampleSolution: `const char* canary_gate(double err_pct, double p99_ms) {
    return (err_pct > 1.0 || p99_ms > 400.0) ? "ABORT" : "PROMOTE";
}` },
      nextBridge: { text: t("৭টি Layer সম্পূর্ণ! এবার সব জ্ঞান একসাথে কাজে লাগাও **৪টি রিয়েল-ওয়ার্ল্ড কেস স্টাডিতে: Uber, Notification, YouTube ও Ticketmaster!**", "Next: apply all 7 layers in **4 Capstone Case Studies (Uber, Notifications, YouTube & Ticketmaster)**."), nextSlug: "sysdesign-cases-uber-youtube-notify-booking", nextTitle: t("Case Studies: Uber, YT, Ticket", "4 Real-World Case Studies") },
    },
  },
];
