import type { BiText, LessonData } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

export const SYSDESIGN_LAYERS_1_TO_3: LessonData[] = [
  // =========================================================================
  // LAYER 1: sysdesign-core-metrics-lb-ha
  // =========================================================================
  {
    slug: "sysdesign-core-metrics-lb-ha",
    stageId: 5,
    order: 620,
    codeMode: "tri-lang",
    title: t(
      "Layer 1: Core Metrics, Little's Law, HA/SPOF ও L4/L7 Load Balancing",
      "Layer 1: Core Metrics, Little's Law, HA/SPOF & L4/L7 Load Balancing",
    ),
    shortTitle: t("L1: Metrics, HA ও LB", "L1: Metrics, HA & LB"),
    summary: t(
      "Client-Server আর্কিটেকচার, Latency vs Throughput vs Bandwidth, Little's Law (`L = λW`), P99 Tail Latency, Availability Nines, Fault Tolerance/SPOF এবং L4 vs L7 Load Balancing অ্যালগরিদম (Round Robin, Least Connections, Power of Two Choices, Anycast)।",
      "Master Client-Server foundations, Latency vs Throughput vs Bandwidth, Little's Law (`L = λW`), P99 tail latency, availability nines, fault tolerance/SPOF, and L4 vs L7 load balancing algorithms.",
    ),
    readMinutes: 20,
    difficulty: "Beginner",
    prerequisites: [],
    whyItMatters: t(
      "সিস্টেম ডিজাইনের প্রতিটি বড় সিদ্ধান্ত — Cache বসাবো নাকি Replica বাড়াবো, L4 নাকি L7 LB নেব — সবই শেষমেশ একটিই প্রশ্ন: কত দ্রুত (Latency), একসাথে কত জন (Throughput), আর মেশিন মরলেও চলবে কি না (Availability)!",
      "Every scaling decision boils down to three numbers: how fast a single request finishes (latency), how many finish per second (throughput), and whether service survives crashes (availability).",
    ),
    mentalModel: {
      heading: t("রেস্টুরেন্টের কাউন্টার দিয়ে Latency, Throughput ও LB বোঝো", "The Restaurant Counter Mental Model"),
      paragraphs: [
        t(
          "**Latency vs Throughput:** একজন কাস্টমারের বার্গার হাতে পেতে যে ৫ মিনিট লাগে সেটাই **Latency**। আর পুরো রেস্টুরেন্ট ঘণ্টায় ১২০টি বার্গার ডেলিভারি দিতে পারে — সেটাই **Throughput**। রাস্তার প্রস্থ হলো **Bandwidth**। গড় (Average) নয়, সবচেয়ে ধীর ১% কাস্টমারের অভিজ্ঞতা (**P99 Tail Latency**) প্রোডাকশনে আসল সমস্যা দেখায়।",
          "**Latency vs Throughput:** Time for one burger is **Latency**. Burgers served per hour is **Throughput**. Road width is **Bandwidth**. Always watch **P99 tail latency**—averages hide painful stalls.",
        ),
        t(
          "**Little's Law (`L = λ × W`):** ধরো সেকেন্ডে `λ = 200` রিকোয়েস্ট আসে আর প্রতিটি কাজ শেষ হতে `W = 0.25s` লাগে। তাহলে সার্ভারে ঠিক ওই মুহূর্তে `L = 200 × 0.25 = 50`টি রিকোয়েস্ট ইন-ফ্লাইট থাকবে! ডেটাবেস ধীর হয়ে `W = 2s` হলেই ইন-ফ্লাইট জমে `400` হয়ে কানেকশন পুল শেষ হয়ে যায়!",
          "**Little's Law (`L = λ × W`):** At `200 req/s` with `250ms` avg latency, `50` requests are concurrently in flight. If the DB slows to `2s`, concurrency spikes to `400` and exhausts pools.",
        ),
        t(
          "**Availability vs Reliability vs Fault Tolerance:** Availability = কত শতাংশ সময় সাইট খোলা (`99.9%` ≈ বছরে ৮.৭৭ ঘণ্টা ডাউন; `99.99%` ≈ ৫২.৬ মিনিট)। Reliability = বারবার সঠিক কাজ করা (ভুল উত্তর না দেওয়া)। Fault Tolerance = একটি সার্ভার মরলেও **SPOF** ছাড়া রিডানড্যান্সির কারণে ইউজার টের পায় না।",
          "**Availability vs Reliability vs Fault Tolerance:** Availability measures uptime (`99.99%` = ~52.6m/yr downtime); Reliability measures correctness; Fault Tolerance survives failed components via redundancy and zero SPOFs.",
        ),
        t(
          "**L4 vs L7 Load Balancer & Algorithms:** **L4 LB** শুধু IP/Port (TCP/UDP) দেখে দ্রুত ফরওয়ার্ড করে; **L7 LB** HTTP URL/Header/Cookie দেখে স্মার্ট রাউটিং করে। অ্যালগরিদম: **Round Robin** (সমান সার্ভার), **Weighted RR** (বড়/ছোট মেশিন), **Least Connections** (লম্বা রিকোয়েস্ট), এবং **Power of Two Choices (P2C)** (র্যান্ডম ২টা দেখে হালকাটা বেছে নেওয়া — স্কেলে দুর্দান্ত!)।",
          "**L4 vs L7 LB & Algorithms:** **L4** forwards TCP/UDP packets fast by IP/Port; **L7** inspects HTTP paths/headers/cookies. Pick **Round Robin** for uniform boxes, **Least Connections** for skewed durations, or **Power of Two Choices** to avoid hot spots without global locking.",
        ),
      ],
      analogy: t(
        "টোল প্লাজায় এক গাড়ি পার হতে কত সময় লাগে = Latency; মিনিটে কয় গাড়ি পার হয় = Throughput; কয়টা লেন খোলা = Bandwidth; ট্রাফিক পুলিশ খালি লেন দেখিয়ে দেওয়া = Load Balancer!",
        "At a toll plaza: time per car = latency, cars/min = throughput, lane width = bandwidth, and the officer guiding cars into shorter lanes = load balancer.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি API-তে `λ = 500 req/s` আসে এবং গড় সময় `W = 0.08s` (80ms)। হঠাৎ ডাউনস্ট্রিম সার্ভিস ধীর হয়ে `W = 0.8s` হলে ইন-ফ্লাইট রিকোয়েস্ট `L` কত গুণ বাড়বে?",
        "An API receives `500 req/s` with `80ms` latency. If latency jumps to `800ms`, how many concurrent requests (`L`) are now in flight?",
      ),
      answer: t(
        "আগে `L = 500 × 0.08 = 40`; পরে `L = 500 × 0.8 = 400` — **ঠিক ১০ গুণ!** এজন্যই কানেকশন পুল ও থ্রেডপুল দ্রুত স্টার্ভ করে।",
        "From `40` to **`400` concurrent requests (10x jump)**—that is why slow dependencies trigger cascading pool exhaustion.",
      ),
    },
    visualizerId: "architecture-layers",
    visualizerIntro: t(
      "ক্লায়েন্ট থেকে Load Balancer হয়ে স্বাস্থ্যবান সার্ভারে ট্রাফিক কীভাবে ভাগ হয় দেখে নাও।",
      "Trace traffic from Client through DNS, Load Balancer, and redundant application tiers below.",
    ),
    codeExample: {
      title: t("Little's Law ও Power-of-Two-Choices (P2C) Load Balancer (C / Rust / C#)", "Little's Law & Power-of-Two-Choices Load Balancer (C / Rust / C#)"),
      description: t("১টি কনকারেন্সি ক্যালকুলেটর ও P2C রাউটার — কোনো গ্লোবাল লক ছাড়াই লোড ব্যালেন্সিং।", "Minimal concurrency estimator and P2C backend picker avoiding thundering hot-spots."),
      c: {
        code: `#include <stdio.h>
#include <stdlib.h>

static int pick_p2c(const int *in_flight, int n, unsigned int r1, unsigned int r2) {
    int a = (int)(r1 % (unsigned)n);
    int b = (int)(r2 % (unsigned)n);
    if (a == b) b = (a + 1) % n;
    return in_flight[a] <= in_flight[b] ? a : b;
}

int main(void) {
    double rps = 500.0, latency_s = 0.08;
    printf("Little's Law L = %.0f in-flight\\n", rps * latency_s);
    int load[4] = {18, 3, 27, 5};
    printf("P2C picked node #%d\\n", pick_p2c(load, 4, 2, 1));
    return 0;
}`,
        note: t("P2C মাত্র ২টি র্যান্ডম নোড তুলনা করেই সবচেয়ে খারাপ হট-স্পট এড়িয়ে যায়।", "P2C compares just 2 random backends to achieve near-optimal balance."),
        runCmd: "gcc -O2 -Wall lb_p2c.c -o lb_p2c && ./lb_p2c",
      },
      rust: {
        code: `fn pick_p2c(in_flight: &[usize], r1: usize, r2: usize) -> usize {
    let n = in_flight.len();
    let a = r1 % n;
    let mut b = r2 % n;
    if a == b { b = (a + 1) % n; }
    if in_flight[a] <= in_flight[b] { a } else { b }
}

fn main() {
    let rps = 500.0_f64;
    let latency_s = 0.08_f64;
    println!("Little's Law L = {:.0} in-flight", rps * latency_s);
    let load = [18, 3, 27, 5];
    println!("P2C picked node #{}", pick_p2c(&load, 2, 1));
}`,
        note: t("Rust স্লাইস বাউন্ড-চেকসহ নিরাপদ P2C সিলেকশন।", "Safe Rust slice indexing with zero heap allocations."),
        runCmd: "rustc lb_p2c.rs && ./lb_p2c",
      },
      csharp: {
        code: `using System;

int PickP2C(int[] inFlight, int r1, int r2)
{
    int a = Math.Abs(r1) % inFlight.Length;
    int b = Math.Abs(r2) % inFlight.Length;
    if (a == b) b = (a + 1) % inFlight.Length;
    return inFlight[a] <= inFlight[b] ? a : b;
}

double rps = 500.0, latencyS = 0.08;
Console.WriteLine($"Little's Law L = {rps * latencyS:F0} in-flight");
Console.WriteLine($"P2C picked node #{PickP2C([18, 3, 27, 5], 2, 1)}");`,
        note: t("মডার্ন C# collection expression দিয়ে ক্লিন P2C হেল্পার।", "Modern C# collection expression for concise P2C selection."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("Average নয়, P99 দেখো", "Track P99, Not Averages"), detail: t("১০০ জনের ১ জনও ৫ সেকেন্ড আটকে থাকলে বড় প্রোডাক্টে হাজারো ইউজার ক্ষতিগ্রস্ত হয়।", "At scale, a 1% slow tail hits thousands of users every minute.") },
      { title: t("Little's Law আর্লি ওয়ার্নিং", "Little's Law Sizing"), detail: t("`L = λ × W` দিয়ে আগে থেকেই কনকারেন্সি ও পুল সাইজ হিসাব করো।", "Size thread/DB pools from arrival rate times latency.") },
      { title: t("L4 দ্রুত, L7 স্মার্ট", "L4 Fast vs L7 Smart"), detail: t("রাউটিং ও Auth-এ L7, আর আল্ট্রা-হাই TCP থ্রুপুটে L4 ব্যবহার করো।", "Combine L4 edge with L7 service routing where needed.") },
    ],
    tradeoffColumns: ["Round Robin", "Least Connections", "Power of Two (P2C)"],
    tradeoffs: [
      { label: t("Best For", "Best For"), c: t("একই ক্ষমতার ও সমান গতির API", "Uniform fast requests"), rust: t("মিশ্র ধীর/দ্রুত রিকোয়েস্ট", "Mixed slow/fast requests"), csharp: t("ডিস্ট্রিবিউটেড লক-ফ্রি ক্লাস্টার", "Large multi-LB clusters") },
      { label: t("Overhead", "Overhead"), c: t("খুব কম (O(1))", "Minimal (O(1))"), rust: t("গ্লোবাল কাউন্ট সিঙ্ক লাগে", "Needs shared counts"), csharp: t("২টা র্যান্ডম স্যাম্পল (O(1))", "2 random reads (O(1))") },
    ],
    quiz: [
      { id: "sd27-l1-q1", question: t("`λ = 200 req/s` ও `W = 0.5s` হলে ইন-ফ্লাইট রিকোয়েস্ট `L` কত?", "With `λ = 200 req/s` and `W = 0.5s`, what is `L`?"), options: [t("50", "50"), t("100", "100"), t("400", "400")], correctIndex: 1, explanation: t("Little's Law: `L = 200 × 0.5 = 100`।", "`L = 200 * 0.5 = 100`.") },
      { id: "sd27-l1-q2", question: t("`99.9%` Availability মানে বছরে আনুমানিক কত ডাউনটাইম?", "`99.9%` availability allows roughly how much downtime/year?"), options: [t("৫২.৬ মিনিট", "52.6 minutes"), t("৮.৭৭ ঘণ্টা", "8.77 hours"), t("৩.৬৫ দিন", "3.65 days")], correctIndex: 1, explanation: t("৩টি নাইন = ~8.77 ঘণ্টা/বছর; ৪টি নাইন = ~52.6 মিনিট।", "Three nines ≈ 8.77 hours/year.") },
      { id: "sd27-l1-q3", question: t("HTTP Header বা URL পাথ দেখে রাউটিং করতে কোন LB লাগে?", "Which load balancer inspects HTTP paths and headers?"), options: [t("L4 Load Balancer", "L4 Load Balancer"), t("L7 Load Balancer", "L7 Load Balancer"), t("শুধু DNS A-Record", "DNS A-Record only")], correctIndex: 1, explanation: t("L7 Application-layer LB HTTP রিকোয়েস্ট পার্স করতে পারে।", "L7 operates at the HTTP application layer.") },
      { id: "sd27-l1-q4", question: t("একটি সিঙ্গেল Load Balancer ক্র্যাশ করলে পুরো সাইট ডাউন — একে কী বলে?", "A single load balancer whose crash brings down the entire site is called:"), options: [t("Single Point of Failure (SPOF)", "Single Point of Failure (SPOF)"), t("Tail Latency", "Tail Latency"), t("Consistent Hashing", "Consistent Hashing")], correctIndex: 0, explanation: t("Active-Passive/Active-Active রিডানড্যান্সি দিয়ে SPOF দূর করতে হয়।", "Eliminate SPOFs via redundant failover pairs.") },
      { id: "sd27-l1-q5", question: t("কোন LB অ্যালগরিদম মাত্র ২টি র্যান্ডম নোড তুলনা করে হট-স্পট কমায়?", "Which algorithm samples 2 random nodes to avoid hot spots?"), options: [t("IP Hash", "IP Hash"), t("Power of Two Choices (P2C)", "Power of Two Choices (P2C)"), t("Static First-Node", "Static First-Node")], correctIndex: 1, explanation: t("P2C গ্লোবাল লক ছাড়াই লোড অনেক সমান রাখে।", "P2C cuts max queue depth exponentially with minimal overhead.") },
    ],
    furtherReading: [
      { title: "System Design Primer", author: "Donne Martin", section: t("Core concepts, LB & HA", "Core concepts, LB & HA"), isFree: true, url: "https://github.com/donnemartin/system-design-primer" },
      { title: "Google SRE Book", author: "Google", section: t("Ch. 3 Embracing Risk & Availability", "Ch. 3 Embracing Risk & Availability"), isFree: true, url: "https://sre.google/sre-book/embracing-risk/" },
    ],
    deepChapter: {
      primer: {
        title: t("প্রাথমিক পরিভাষা (Pre-Flight)", "Pre-Flight Terms"),
        intro: t("বড় ডায়াগ্রামে যাওয়ার আগে এই ৪টি শব্দ একদম পরিষ্কার করে নাও:", "Lock in these four terms before drawing boxes:"),
        terms: [
          { term: "SPOF", meaning: t("একটি অংশ নষ্ট হলেই পুরো সিস্টেম বন্ধ হয়ে যাওয়া।", "Single component whose failure halts everything.") },
          { term: "P99 Latency", meaning: t("৯৯% রিকোয়েস্ট এর চেয়ে দ্রুত শেষ হয়।", "99% of requests finish faster than this threshold.") },
          { term: "L4 vs L7", meaning: t("Transport (TCP/UDP) বনাম Application (HTTP) রাউটিং।", "TCP/UDP vs HTTP-aware load balancing.") },
          { term: "Anycast", meaning: t("একই IP বহু শহরের সার্ভারে রাউট করে কাছের নোডে পাঠানো।", "BGP routes one IP to the nearest healthy PoP.") },
        ],
      },
      naiveExample: {
        heading: t("সাধারণ ভুল: গড় Latency (Mean) দেখে সব ঠিক ভাবা", "Naive Mistake: Trusting Average Latency"),
        intro: t("৯০% রিকোয়েস্ট ২০ms হলেও ১০% যদি ৪ সেকেন্ড আটকে যায়, অ্যাভারেজ দেখতে ভালো লাগতে পারে কিন্তু ইউজাররা ক্ষিপ্ত হবে!", "A fast average hides timeouts and unhappy power users."),
        lang: "c",
        code: `// Bad: only measuring average masks P99 stalls
double avg_ms = (90.0 * 20.0 + 10.0 * 4000.0) / 100.0;
// avg looks like 418ms, hiding 4s timeouts!`,
        output: `avg_ms = 418.0ms  (P99 = 4000ms! 10% users hit timeouts!)`,
        whyItFailed: [
          t("গড় মান বড় আউটলায়ার ঢেকে রাখে।", "Means blur extreme tail delays."),
          t("একটি পেজে ১০টি মাইক্রোসার্ভিস কল হলে অন্তত ১টি ধীর হওয়ার সম্ভাবনা `1 - 0.99^10 ≈ 9.6%`!", "Fan-out magnifies P99 tail latency rapidly."),
        ],
      },
      microSteps: [
        { stepTitle: t("ধাপ ১: Little's Law যাচাই", "Step 1: Verify In-Flight Capacity"), explain: t("আসল কানেকশন পুল লিমিট বসাতে `L = λW` হিসাব করো।", "Compute steady-state concurrency before tuning pools."), lang: "c", code: `double L = 250.0 * 0.2; // 250 RPS * 200ms`, output: `L = 50 concurrent connections`, breakdown: [t("সার্ভার পুল ৫০-এর কম হলেই রিকোয়েস্ট কিউতে দাঁড়াবে।", "Pools smaller than 50 start queuing immediately.")] },
        { stepTitle: t("ধাপ ২: Health Check ও Drain", "Step 2: Readiness & Graceful Drain"), explain: t("LB-তে `/healthz` নয়, `/readyz` দিয়ে ট্রাফিক বন্ধ করো।", "Fail readiness before terminating instances."), lang: "csharp", code: `app.MapGet("/readyz", () => isShuttingDown ? Results.StatusCode(503) : Results.Ok("ok"));`, output: `503 triggers LB drain with zero dropped requests`, breakdown: [t("ডিপ্লয়ের সময় চলমান রিকোয়েস্ট শেষ হতে দাও।", "Let in-flight calls finish cleanly.")] },
      ],
      traps: [
        {
          title: t("Round Robin-এ ধীর সার্ভার ওভারলোড", "Round Robin Overloading a Slow Node"),
          severity: "perf",
          lang: "c",
          incorrectCode: `// Blind RR sends equal traffic even to a degraded GC-paused box
int next = (counter++) % n;`,
          errorOutput: `node[2] GC stall -> queue spikes 1200 -> 504 Gateway Timeout`,
          correctCode: `// P2C or Least-Connections routes around stalled nodes automatically
int next = in_flight[a] <= in_flight[b] ? a : b;`,
          explanation: t("ধীর নোডের ইন-ফ্লাইট কাউন্ট বাড়লেই P2C স্বয়ংক্রিয়ভাবে সুস্থ নোডে ট্রাফিক পাঠায়।", "P2C shifts traffic away from degraded peers immediately."),
        },
      ],
      advancedDive: {
        heading: t("সিনিয়র ডিপ ডাইভ: Active-Active Multi-Region ও Tail Mitigation", "Senior Deep Dive: Multi-Region HA & Tail Mitigation"),
        intro: t("হাই-অ্যাভেইলেবিলিটি ডিজাইনে DNS/Anycast + Hedged Requests গুরুত্বপূর্ণ।", "Combine Anycast edge with strict timeouts and bounded retries."),
        blocks: [
          { title: t("Hedged Requests", "Hedged Requests"), body: t("P95 পেরোলেই দ্বিতীয় রেপ্লিকায় ব্যাকআপ রিড পাঠিয়ে আগে আসাটা নাও (শুধু idempotent GET-এ!)।", "Fire a backup read after P95 delay only for idempotent reads.") },
        ],
        checklist: [
          t("প্রতিটি কম্পোনেন্টের SPOF চিহ্নিত করা আছে।", "Zero single points of failure."),
          t("P50/P95/P99 এবং Error Budget মনিটর করা হয়।", "Tail percentiles tracked per endpoint."),
          t("L4/L7 LB হেলথ-চেক ও গ্রেসফুল ড্রেন সক্রিয়।", "Readiness checks & graceful shutdown configured."),
        ],
      },
      practicePrompt: {
        title: t("মিনি চ্যালেঞ্জ: Weighted Round Robin", "Mini Challenge: Weighted Round Robin"),
        prompt: t("৩টি সার্ভারের ক্ষমতা `[5, 1, 1]`। শুধু `counter % 3` নয়, ক্ষমতা অনুযায়ী ট্রাফিক ভাগ করার একটি ছোট ফাংশন লেখো।", "Implement a tiny Weighted Round Robin selector for server weights `[5, 1, 1]`."),
        hint: t("মোট ওয়েট (`total = 7`) নিয়ে `counter % total` দিয়ে প্রতিটি সার্ভারের কিউমুলেটিভ রেঞ্জ চেক করো।", "Take `pos = counter % totalWeight` and walk cumulative weights."),
        lang: "rust",
        sampleSolution: `fn pick_weighted(weights: &[usize], seq: usize) -> usize {
    let total: usize = weights.iter().sum();
    let mut r = seq % total;
    for (i, &w) in weights.iter().enumerate() {
        if r < w { return i; }
        r -= w;
    }
    0
}`,
        variationTwists: [
          { title: t("Smooth WRR", "Smooth Weighted RR (Nginx)"), prompt: t("পরপর ৫ বার একই সার্ভারে না পাঠিয়ে `[0,0,1,0,2,0,0]`-এর মতো ছড়িয়ে দাও।", "Avoid bursts by spreading picks using Nginx-style `current_weight`.") },
        ],
      },
      nextBridge: { text: t("কোর মেট্রিক্স ও LB ক্লিয়ার! এবার জানো সার্ভিসগুলো কীভাবে লাইভ কথা বলে (**Polling, SSE, WebSockets, Webhooks ও WebRTC**)।", "Next: real-time transport trade-offs (**Polling, SSE, WebSockets, Webhooks & WebRTC**)."), nextSlug: "sysdesign-realtime-polling-sse-ws-webrtc", nextTitle: t("L2: Real-Time প্রোটোকল", "L2: Real-Time Protocols") },
    },
  },

  // =========================================================================
  // LAYER 2A: sysdesign-realtime-polling-sse-ws-webrtc
  // =========================================================================
  {
    slug: "sysdesign-realtime-polling-sse-ws-webrtc",
    stageId: 5,
    order: 622,
    codeMode: "tri-lang",
    title: t(
      "Layer 2: Real-Time Communication — Polling, SSE, WebSockets, Webhooks ও WebRTC",
      "Layer 2: Real-Time Communication — Polling, SSE, WebSockets, Webhooks & WebRTC",
    ),
    shortTitle: t("L2: Real-Time প্রোটোকল", "L2: Real-Time Protocols"),
    summary: t(
      "WhatsApp চ্যাট, Uber লাইভ ট্র্যাকিং, AI টোকেন স্ট্রিমিং বা পেমেন্ট কলব্যাক — কোন পরিস্থিতিতে Short Polling, Long Polling, SSE, WebSockets, Webhooks নাকি WebRTC ব্যবহার করবে, তার পূর্ণাঙ্গ তুলনা ও সিকিউরিটি।",
      "Choose wisely between Short Polling, Long Polling, Server-Sent Events (SSE), WebSockets, Webhooks (HMAC + idempotency), and WebRTC (ICE/STUN/TURN).",
    ),
    readMinutes: 18,
    difficulty: "Intermediate",
    prerequisites: ["sysdesign-core-metrics-lb-ha"],
    whyItMatters: t(
      "লাইভ নোটিফিকেশনের জন্য অকারণে WebSocket বসালে স্টেটফুল কানেকশন স্কেলিং, LB স্টিকি সেশন ও প্রক্সি ড্রপ সামলাতে গিয়ে টিম ডুবে যাবে — যেখানে একটি সাধারণ SSE-ই HTTP/2-তে অনায়াসে চলে!",
      "Defaulting to WebSockets for one-way feeds adds stateful LB complexity when SSE over HTTP/2 solves it effortlessly.",
    ),
    mentalModel: {
      heading: t("খাবার অর্ডারের উদাহরণে ৬টি প্রোটোকল", "6 Real-Time Modes via Food Delivery"),
      paragraphs: [
        t("**Short Polling:** প্রতি ৩ সেকেন্ডে রান্নাঘরে জিজ্ঞেস করা — 'খাবার হলো?' (৯০% উত্তর 'না!')। **Long Polling:** ওয়েটারকে বলে রাখা 'হলে একবারে নিয়ে এসো, না হলে ৩০s পর জানাও'।", "**Short Polling** asks repeatedly; **Long Polling** holds the HTTP call open until data arrives or times out."),
        t("**SSE (Server-Sent Events):** শুধু একমুখী (`Server → Client`) HTTP স্ট্রিম — লাইভ স্কোর, নোটিফিকেশন, আর ChatGPT-এর মতো AI টোকেন স্ট্রিমিংয়ের রাজা! অটো-রিকানেক্ট (`Last-Event-ID`) বিল্টইন।", "**SSE** streams one-way over standard HTTP with automatic reconnect via `Last-Event-ID`—ideal for feeds and LLM tokens."),
        t("**WebSockets:** `101 Switching Protocols` দিয়ে ফুল-ডুপ্লেক্স TCP পাইপ — চ্যাট (WhatsApp), মাল্টিপ্লেয়ার গেম, কোলাবরেটিভ এডিটর। তবে স্কেল করতে Redis Pub/Sub ব্যাকপ্লেন লাগে।", "**WebSockets** upgrade to full-duplex TCP for bidirectional chat/gaming; horizontal scaling requires Pub/Sub routing across nodes."),
        t("**Webhooks & WebRTC:** **Webhooks** হলো সার্ভার-টু-সার্ভার HTTP POST (Stripe/bKash পেমেন্ট কলব্যাক — **HMAC সিগনেচার + Idempotency Key** বাধ্যতামূলক!)। **WebRTC** সরাসরি Peer-to-Peer UDP/SRTP ভিডিও-অডিও কল (STUN/TURN NAT traversal)।", "**Webhooks** push server-to-server events (always verify HMAC & deduplicate!). **WebRTC** streams peer-to-peer encrypted media over UDP via STUN/TURN."),
      ],
      analogy: t("একমুখী রেডিও ব্রডকাস্ট = SSE; দুমুখী ওয়াকি-টকি/ফোন = WebSocket; কুরিয়ার এসে বেল বাজাবে = Webhook; সরাসরি মুখোমুখি কথা = WebRTC!", "Radio = SSE; phone call = WebSocket; doorbell delivery = Webhook; direct video call = WebRTC."),
    },
    predictPuzzle: {
      prompt: t("একটি AI চ্যাটবটে ইউজার প্রশ্ন পাঠায় ১ বার (POST), আর সার্ভার ২০০টি টোকেন একে একে স্ট্রিম করে। WebSocket নাকি SSE কোনটি সহজ ও সস্তা?", "Users send one prompt and stream 200 tokens back. Prefer WebSocket or SSE?"),
      answer: t("**SSE (Fetch Streaming)**! কারণ রিয়াল-টাইম প্রবাহ একমুখী (`Server → Client`), HTTP/2 মাল্টিপ্লেক্সিং পায় এবং স্টেটলেস LB-তে সহজে কাজ করে।", "**SSE** — one-way streaming over standard HTTP/2 without WebSocket upgrade overhead."),
    },
    visualizerId: "realtime-protocols",
    visualizerIntro: t("প্রতিটি প্রোটোকলের প্যাকেট প্রবাহ Play/Step দিয়ে দেখো এবং ওয়েস্টেড রিকোয়েস্ট তুলনা করো।", "Step through packet timelines for all 6 communication protocols below."),
    codeExample: {
      title: t("Webhook HMAC-SHA256 সিগনেচার ও Constant-Time তুলনা (C / Rust / C#)", "Constant-Time Webhook Signature Compare (C / Rust / C#)"),
      description: t("টাইমিং অ্যাটাক ঠেকাতে কখনো `==` বা `strcmp` দিয়ে Webhook সিগনেচার তুলনা করবে না — সবসময় constant-time compare ব্যবহার করো!", "Prevent timing side-channels when validating incoming Webhook signatures."),
      c: {
        code: `#include <stddef.h>
#include <stdint.h>
#include <stdio.h>

static int ct_equal(const uint8_t *a, const uint8_t *b, size_t len) {
    uint8_t diff = 0;
    for (size_t i = 0; i < len; i++) diff |= (uint8_t)(a[i] ^ b[i]);
    return diff == 0;
}

int main(void) {
    const uint8_t s1[4] = {0x9a, 0x10, 0xfe, 0x22};
    const uint8_t s2[4] = {0x9a, 0x10, 0xfe, 0x22};
    printf("Webhook signature valid = %d\\n", ct_equal(s1, s2, 4));
    return 0;
}`,
        note: t("সব বাইট শেষ পর্যন্ত XOR করে — কোনো early exit নেই।", "Always scans every byte to avoid timing leaks."),
        runCmd: "gcc -O2 -Wall ct_sig.c -o ct_sig && ./ct_sig",
      },
      rust: {
        code: `fn ct_equal(a: &[u8], b: &[u8]) -> bool {
    if a.len() != b.len() { return false; }
    let mut diff: u8 = 0;
    for (x, y) in a.iter().zip(b.iter()) { diff |= x ^ y; }
    diff == 0
}

fn main() {
    println!("valid = {}", ct_equal(b"9a10fe", b"9a10fe"));
}`,
        note: t("প্রোডাকশনে `subtle::ConstantTimeEq` ব্যবহার করো।", "In production, prefer the audited `subtle` crate."),
        runCmd: "rustc ct_sig.rs && ./ct_sig",
      },
      csharp: {
        code: `using System.Security.Cryptography;
using System.Text;

byte[] a = Encoding.UTF8.GetBytes("9a10fe22");
byte[] b = Encoding.UTF8.GetBytes("9a10fe22");
bool valid = CryptographicOperations.FixedTimeEquals(a, b);
Console.WriteLine($"Webhook valid = {valid}");`,
        note: t(".NET-এ বিল্টইন `CryptographicOperations.FixedTimeEquals` আছে!", "Use .NET's built-in `FixedTimeEquals`."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("একমুখী = SSE", "One-Way = SSE"), detail: t("লাইভ ফিড, স্ট্যাটাস ও LLM স্ট্রিমিংয়ে SSE সবার আগে বেছে নাও।", "Default to SSE for server-to-client streams.") },
      { title: t("দুমুখী = WebSocket", "Two-Way = WebSocket"), detail: t("চ্যাট, গেমিং ও লাইভ কার্সরে WebSocket + Pub/Sub ব্যাকপ্লেন।", "Pair WebSockets with Pub/Sub for horizontal scale.") },
      { title: t("Webhook = Verify + Idempotent", "Secure Webhooks"), detail: t("টাইমস্ট্যাম্প রিপ্লে গার্ড, HMAC চেক ও ডুপ্লিকেট প্রোটেকশন বাধ্যতামূলক।", "Verify HMAC, timestamp window, and event ID deduplication.") },
    ],
    tradeoffColumns: ["SSE", "WebSocket", "WebRTC"],
    tradeoffs: [
      { label: t("Direction", "Direction"), c: t("একমুখী (Server → Client)", "Server → Client"), rust: t("দুমুখী (Full Duplex)", "Bidirectional"), csharp: t("P2P মিডিয়া / ডেটা", "Direct Peer-to-Peer") },
      { label: t("Transport", "Transport"), c: t("HTTP/1.1 বা HTTP/2", "HTTP/1.1 or HTTP/2"), rust: t("WS over TCP", "WS over TCP"), csharp: t("UDP / SRTP (STUN/TURN)", "UDP / SRTP (STUN/TURN)") },
    ],
    quiz: [
      { id: "sd27-l2a-q1", question: t("ChatGPT-এর মতো টোকেন স্ট্রিমিংয়ের জন্য সবচেয়ে উপযুক্ত কোনটি?", "Best protocol for one-way LLM token streaming?"), options: [t("Short Polling", "Short Polling"), t("SSE (Server-Sent Events)", "SSE"), t("WebRTC", "WebRTC")], correctIndex: 1, explanation: t("একমুখী HTTP স্ট্রিমিংয়ে SSE সরল ও কার্যকর।", "SSE streams cleanly over standard HTTP.") },
      { id: "sd27-l2a-q2", question: t("Webhook রিসিভারে কোনটি না করলে নকল পেমেন্ট কনফার্ম হতে পারে?", "What prevents spoofed payment webhooks?"), options: [t("HMAC সিগনেচার যাচাই", "HMAC signature verification"), t("HTML এনকোডিং", "HTML encoding"), t("Short Polling", "Short Polling")], correctIndex: 0, explanation: t("শেয়ার্ড সিক্রেট দিয়ে HMAC যাচাই ও constant-time তুলনা আবশ্যক।", "Always verify HMAC in constant time.") },
      { id: "sd27-l2a-q3", question: t("WebRTC-তে NAT ফায়ারওয়াল পার হয়ে মিডিয়া রিলে করে কোন সার্ভার?", "Which server relays WebRTC media when direct P2P fails?"), options: [t("SMTP", "SMTP"), t("TURN Server", "TURN Server"), t("DNS", "DNS")], correctIndex: 1, explanation: t("STUN আইপি জানায়; সরাসরি সংযোগ না হলে TURN রিলে করে।", "TURN relays media across restrictive NATs.") },
      { id: "sd27-l2a-q4", question: t("১০টি WebSocket সার্ভারের মধ্যে ইউজার A (S1) ও ইউজার B (S2) কীভাবে চ্যাট করবে?", "How do users on different WS servers exchange messages?"), options: [t("শেয়ার্ড Pub/Sub ব্যাকপ্লেন (যেমন Redis/Kafka)", "Shared Pub/Sub backplane (Redis/Kafka)"), t("হোস্টে লোকাল ভেরিয়েবল দিয়ে", "Local in-memory variables"), t("DNS বদলে", "Changing DNS")], correctIndex: 0, explanation: t("প্রতিটি WS সার্ভার Pub/Sub থেকে ইভেন্ট নিয়ে নিজের কানেকশনে পাঠায়।", "A Pub/Sub backplane routes frames across nodes.") },
      { id: "sd27-l2a-q5", question: t("SSE সংযোগ কেটে গেলে কোন হেডার দিয়ে মিস হওয়া ইভেন্ট পুনরুদ্ধার হয়?", "Which header lets SSE resume missed events?"), options: [t("ETag", "ETag"), t("Last-Event-ID", "Last-Event-ID"), t("User-Agent", "User-Agent")], correctIndex: 1, explanation: t("ব্রাউজার অটো-রিকানেক্টে `Last-Event-ID` পাঠায়।", "Browsers send `Last-Event-ID` on reconnect.") },
    ],
    furtherReading: [
      { title: "MDN: Server-Sent Events", author: "MDN", section: t("Using server-sent events", "Using server-sent events"), isFree: true, url: "https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events" },
      { title: "WebRTC Architecture Guide", author: "WebRTC.org", section: t("ICE, STUN & TURN", "ICE, STUN & TURN"), isFree: true, url: "https://webrtc.org/getting-started/overview" },
    ],
    deepChapter: {
      primer: {
        title: t("প্রাথমিক পরিভাষা", "Pre-Flight Terms"),
        intro: t("কানেকশন নিয়ে কথা বলার আগে এই ৩টি শব্দ চেনো:", "Core real-time primitives:"),
        terms: [
          { term: "Full-Duplex", meaning: t("একই সাথে দুই দিক থেকেই ডেটা পাঠানো যায়।", "Simultaneous two-way messaging.") },
          { term: "HMAC", meaning: t("সিক্রেট কি দিয়ে পেলোড অখণ্ডতা যাচাই।", "Keyed hash proving sender authenticity.") },
          { term: "STUN / TURN", meaning: t("NAT-এর পেছনে ক্লায়েন্টের আসল IP খোঁজা ও রিলে করা।", "NAT traversal & fallback relay for WebRTC.") },
        ],
      },
      naiveExample: {
        heading: t("সাধারণ ভুল: Webhook রিসিভারে ধীর কাজ করা", "Naive Mistake: Slow Sync Work Inside Webhook"),
        intro: t("Webhook হ্যান্ডলারে ১০ সেকেন্ড PDF বানালে প্রোভাইডার টাইমআউট ভেবে ৫ বার একই পেমেন্ট রিট্রাই করবে!", "Slow webhook handlers cause retry storms and duplicate work."),
        lang: "csharp",
        code: `// Bad: heavy work before replying 200 OK
app.MapPost("/webhook", async (Event ev) => {
    await GenerateInvoicePdf(ev); // takes 12s -> provider retries!
    return Results.Ok();
});`,
        output: `Timeout after 5s -> provider sends duplicate webhook x5!`,
        whyItFailed: [t("প্রথমে HMAC যাচাই করে Queue-তে রেখে সাথে সাথে `200 OK` দাও।", "Verify, enqueue durably, and return 200 fast.")],
      },
      microSteps: [
        { stepTitle: t("ধাপ ১: ইভেন্ট ডিডুপ্লিকেশন", "Step 1: Idempotent Webhook Insert"), explain: t("ডুপ্লিকেট ইভেন্ট আটকাতে `event_id` UNIQUE রাখো।", "Guard with a unique event ID constraint."), lang: "csharp", code: `// INSERT INTO webhook_events(id) VALUES (@id) ON CONFLICT DO NOTHING`, output: `Duplicate safely ignored`, breakdown: [t("প্রোভাইডার ১০ বার পাঠালেও ১ বারই প্রসেস হবে।", "At-least-once delivery becomes effectively-once.")] },
      ],
      traps: [
        {
          title: t("Webhooks-এ রিপ্লে অ্যাটাক (No Timestamp Check)", "Webhook Replay Attack"),
          severity: "security",
          lang: "rust",
          incorrectCode: `// Only checking HMAC allows an attacker to replay yesterday's payload!
verify_hmac(secret, body, sig)`,
          errorOutput: `Old valid event replayed 24h later -> double credit!`,
          correctCode: `// Reject stale timestamps (> 5 min) AND include timestamp inside HMAC!
if (now - ts).abs() > 300 { return Err("stale webhook"); }`,
          explanation: t("সিগনেচারের সাথে টাইমস্ট্যাম্প যোগ না করলে পুরোনো রিকোয়েস্ট রিপ্লে করা যায়।", "Bind the signature to a short timestamp window."),
        },
      ],
      advancedDive: {
        heading: t("সিনিয়র ডিপ ডাইভ: C10K ও WebSocket Heartbeat", "Senior Deep Dive: Scaling Millions of Sockets"),
        intro: t("লক্ষাধিক খোলা কানেকশনে মেমোরি ও Keepalive টিউনিং জরুরি।", "Watch fd limits, ping/pong intervals, and graceful drains."),
        blocks: [{ title: t("Thundering Reconnect", "Reconnect Jitter"), body: t("সার্ভার রিস্টার্ট হলে সব ক্লায়েন্ট একসাথে রিকানেক্ট করলে ক্র্যাশ — Exponential Backoff + Jitter ব্যবহার করো।", "Always add jitter to client reconnect delays.") }],
        checklist: [t("SSE বনাম WS সিলেকশন পরিষ্কার।", "Transport matches directionality."), t("Webhook-এ HMAC + Timestamp + Idempotency।", "Secure idempotent webhook ingestion."), t("রিকানেক্টে Jitter সক্রিয়।", "Jittered backoff on disconnect.")],
      },
      practicePrompt: {
        title: t("মিনি চ্যালেঞ্জ: Exponential Backoff + Jitter", "Mini Challenge: Reconnect Backoff + Jitter"),
        prompt: t("ডিসকানেক্ট হওয়ার পর `attempt` (0,1,2..) অনুযায়ী `1s → 2s → 4s...` (সর্বোচ্চ `30s`) ও র্যান্ডম jitter হিসাব করো।", "Write a capped exponential backoff function with jitter up to 30s."),
        hint: t("`min(cap, base * 2^attempt)` এর সাথে 0..500ms jitter যোগ করো।", "Cap `base << attempt`, then add random jitter."),
        lang: "c",
        sampleSolution: `int backoff_ms(int attempt, int rand_ms) {
    int base = 1000 << (attempt > 5 ? 5 : attempt);
    if (base > 30000) base = 30000;
    return base + (rand_ms % 500);
}`,
      },
      nextBridge: { text: t("লাইভ যোগাযোগ তো বুঝলে — এবার ধীর ব্যাকগ্রাউন্ড কাজ ডিকাপল করতে শেখো **Message Queues, Pub/Sub, RabbitMQ বনাম Apache Kafka**!", "Next: asynchronous decoupling with **Queues, Pub/Sub, RabbitMQ & Kafka**."), nextSlug: "sysdesign-async-queues-kafka-rabbitmq", nextTitle: t("L2: Queues, Kafka ও RabbitMQ", "L2: Queues, Kafka & RabbitMQ") },
    },
  },

  // =========================================================================
  // LAYER 2B: sysdesign-async-queues-kafka-rabbitmq
  // =========================================================================
  {
    slug: "sysdesign-async-queues-kafka-rabbitmq",
    stageId: 5,
    order: 624,
    codeMode: "tri-lang",
    title: t(
      "Layer 2: Async Messaging — Message Queues, Pub/Sub, RabbitMQ বনাম Apache Kafka",
      "Layer 2: Async Messaging — Queues, Pub/Sub, RabbitMQ vs Apache Kafka",
    ),
    shortTitle: t("L2: Kafka ও RabbitMQ", "L2: Kafka & RabbitMQ"),
    summary: t(
      "YouTube ভিডিও প্রসেসিং বা অর্ডার কনফার্মেশনে অ্যাসিঙ্ক্রোনাস ডিকাপলিং: Point-to-Point Queue vs Pub-Sub, RabbitMQ (Smart Broker/Dumb Consumer) vs Apache Kafka (Append-Only Partitioned Log), Delivery Semantics, DLQ এবং Backpressure।",
      "Async decoupling with Point-to-Point Queues vs Pub/Sub, RabbitMQ vs Apache Kafka, at-least-once/exactly-once semantics, Dead Letter Queues, and consumer backpressure.",
    ),
    readMinutes: 18,
    difficulty: "Intermediate",
    prerequisites: ["sysdesign-realtime-polling-sse-ws-webrtc"],
    whyItMatters: t(
      "একটি অর্ডার API-এর ভেতরেই ইমেইল, SMS, ইনভয়েস, অ্যানালিটিক্স কল করলে যেকোনো ১টি ধীর হলে পুরো চেকআউট ভেঙে পড়ে! মেসেজ ব্রোকার ট্রাফিক স্পাইক শুষে নিয়ে সিস্টেমকে স্থিতিশীল রাখে।",
      "Calling email, SMS, billing, and analytics synchronously turns every slow dependency into a checkout outage. Brokers absorb spikes and isolate failures.",
    ),
    mentalModel: {
      heading: t("পোস্ট অফিসের টিকিট বনাম ব্যাংকের স্থায়ী লেজার", "Ticket Counter vs Append-Only Ledger"),
      paragraphs: [
        t("**RabbitMQ (Smart Broker, Dumb Consumer):** কাজ শেষ হলেই মেসেজ **মুছে যায়**। জটিল রাউটিং, প্রায়োরিটি জব, রিট্রাই/DLQ ও টাস্ক কিউ-র জন্য দারুণ।", "**RabbitMQ** pushes tasks and deletes on ack—great for complex routing, job queues, and worker pools."),
        t("**Apache Kafka (Dumb Broker, Smart Consumer):** ডিস্কে **Append-Only Partitioned Log**। কনজিউমার মেসেজ পড়লেও তা মুছে যায় না — অফসেট পিছিয়ে **Replay** করা যায়! মিলিয়ন ইভেন্ট/সেকেন্ড ও মাল্টিপল কনজিউমার গ্রুপের রাজা।", "**Kafka** stores an immutable partitioned log so independent consumer groups can replay events at massive throughput."),
        t("**Delivery Semantics & DLQ:** নেটওয়ার্ক ফেইলিউরের কারণে প্রায়ই **At-least-once** ব্যবহার করা হয় (তাই কনজিউমারকে **Idempotent** হতে হবে!)। বারবার ফেল করা পয়জন মেসেজ **Dead Letter Queue (DLQ)**-তে পাঠিয়ে মূল কিউ সচল রাখা হয়।", "**Delivery & DLQ:** Build idempotent consumers for at-least-once delivery, and isolate poison pills into Dead Letter Queues so workers keep moving."),
      ],
      analogy: t("RabbitMQ = রেস্টুরেন্টের রান্নার স্লিপ (রান্না হলেই ছিঁড়ে ফেলা); Kafka = CCTV রেকর্ডিং/খাতা (যে কেউ যেকোনো সময় রিওয়াইন্ড করে দেখতে পারে)!", "RabbitMQ = kitchen ticket discarded once cooked; Kafka = DVR recording you can rewind and replay."),
    },
    predictPuzzle: {
      prompt: t("একই `OrderPlaced` ইভেন্ট ৪টি আলাদা টিম (Billing, Inventory, Email, Analytics) আলাদা গতিতে পড়বে এবং বাগ হলে গতকালের ইভেন্ট Replay করবে — RabbitMQ নাকি Kafka?", "Four teams consume `OrderPlaced` at different speeds and need replay. RabbitMQ or Kafka?"),
      answer: t("**Apache Kafka**! কারণ ডিস্কে অফসেট-ভিত্তিক লগ থাকায় প্রতিটি কনজিউমার গ্রুপ স্বাধীনভাবে Replay করতে পারে।", "**Kafka** — durable log offsets let every consumer group read and replay independently."),
    },
    visualizerId: "stream-pipeline",
    visualizerIntro: t("পার্টিশন, কনজিউমার গ্রুপ ও অফসেট ল্যাগ কীভাবে কাজ করে দেখে নাও।", "Explore partitions, consumer groups, and offset lag in the stream pipeline visualizer."),
    codeExample: {
      title: t("Partition Key Hash + Idempotent Consumer Deduplication (C / Rust / C#)", "Partition Key Routing & Bounded Retry/DLQ Logic (C / Rust / C#)"),
      description: t("একই `order_id`-কে সবসময় একই পার্টিশনে পাঠানো যাতে ইভেন্টের অর্ডার ঠিক থাকে, আর MAX_RETRY পার হলে DLQ-তে পাঠানো।", "Route by entity key for ordering and route poison messages to DLQ after max attempts."),
      c: {
        code: `#include <stdio.h>
#include <stdint.h>

static uint32_t route_partition(uint64_t order_id, uint32_t num_partitions) {
    return (uint32_t)(order_id % num_partitions);
}
static const char* next_action(int attempts, int max_retries) {
    return attempts >= max_retries ? "SEND_TO_DLQ" : "RETRY_WITH_BACKOFF";
}
int main(void) {
    printf("order=901 -> partition=%u, action=%s\\n",
           route_partition(901, 6), next_action(3, 3));
    return 0;
}`,
        note: t("একই কী একই পার্টিশনে থাকায় ক্রম (ordering) বজায় থাকে।", "Key-based partitioning preserves per-order sequence."),
        runCmd: "gcc -O2 -Wall kafka_route.c -o kafka_route && ./kafka_route",
      },
      rust: {
        code: `fn route_partition(order_id: u64, partitions: u64) -> u64 { order_id % partitions }
fn next_action(attempts: u32, max_retries: u32) -> &'static str {
    if attempts >= max_retries { "SEND_TO_DLQ" } else { "RETRY_WITH_BACKOFF" }
}
fn main() {
    println!("order=901 -> p={}, {}", route_partition(901, 6), next_action(3, 3));
}`,
        note: t("স্টেটলেস পিউর রাউটিং ফাংশন।", "Pure deterministic partition routing."),
        runCmd: "rustc kafka_route.rs && ./kafka_route",
      },
      csharp: {
        code: `uint RoutePartition(ulong orderId, uint partitions) => (uint)(orderId % partitions);
string NextAction(int attempts, int maxRetries) => attempts >= maxRetries ? "SEND_TO_DLQ" : "RETRY_WITH_BACKOFF";
Console.WriteLine($"order=901 -> p={RoutePartition(901, 6)}, {NextAction(3, 3)}");`,
        note: t("Kafka পার্টিশন রাউটিং ও DLQ গার্ড।", "Clean Kafka routing & poison-pill DLQ guard."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("অর্ডারিং পার-পার্টিশন", "Per-Partition Ordering"), detail: t("Kafka শুধু একই পার্টিশনের ভেতরে ক্রম নিশ্চিত করে — গ্লোবালি নয়।", "Kafka guarantees order only within a partition.") },
      { title: t("Idempotent Consumer", "Idempotent Consumers"), detail: t("At-least-once বাস্তবতা — ডুপ্লিকেট ইভেন্ট নিরাপদে ইগনোর করো।", "Expect duplicates and handle them safely.") },
      { title: t("DLQ দিয়ে পয়জন পিল সরাও", "Isolate Poison Pills"), detail: t("ভাঙা পেলোড ইনফিনিট রিট্রাই হয়ে যেন কনজিউমার ব্লক না করে।", "Route unrecoverable messages to a DLQ.") },
    ],
    tradeoffColumns: ["RabbitMQ", "Apache Kafka", "Amazon SQS"],
    tradeoffs: [
      { label: t("Model", "Model"), c: t("Push Queue (Smart Broker)", "Push Queue"), rust: t("Pull Log (Replayable)", "Pull Log"), csharp: t("Managed Serverless Queue", "Managed Queue") },
      { label: t("Replay", "Replay"), c: t("না (Ack হলেই মুছে যায়)", "No (deleted on ack)"), rust: t("হ্যাঁ (Offset Reset)", "Yes (offset replay)"), csharp: t("সীমিত (DLQ Redrive)", "Limited (DLQ redrive)") },
    ],
    quiz: [
      { id: "sd27-l2b-q1", question: t("একই Kafka পার্টিশনে ৬টি কনজিউমার গ্রুপের বদলে *একই গ্রুপে* ৬টি কনজিউমার আর ৪টি পার্টিশন থাকলে কয়টি অলস বসে থাকবে?", "In 1 consumer group with 6 consumers and 4 partitions, how many sit idle?"), options: [t("০টি", "0"), t("২টি", "2"), t("৪টি", "4")], correctIndex: 1, explanation: t("১টি পার্টিশন একই গ্রুপে সর্বোচ্চ ১টি কনজিউমার পড়তে পারে।", "Max parallelism inside one group equals partition count."), },
      { id: "sd27-l2b-q2", question: t("পয়জন মেসেজ ইনফিনিট রিট্রাই লুপে আটকে না রাখতে কোথায় পাঠানো হয়?", "Where do poison-pill messages go after max retries?"), options: [t("Dead Letter Queue (DLQ)", "Dead Letter Queue (DLQ)"), t("DNS Cache", "DNS Cache"), t("CDN Origin", "CDN Origin")], correctIndex: 0, explanation: t("DLQ মূল কিউকে সচল রাখে এবং পরে ডিবাগ/রিপ্লে করা যায়।", "DLQs prevent consumer stalls."), },
      { id: "sd27-l2b-q3", question: t("কোনটি 'Smart Broker, Dumb Consumer' মডেলের উদাহরণ?", "Which exemplifies Smart Broker / Dumb Consumer?"), options: [t("RabbitMQ", "RabbitMQ"), t("Apache Kafka", "Apache Kafka"), t("PostgreSQL WAL", "PostgreSQL WAL")], correctIndex: 0, explanation: t("RabbitMQ রাউটিং ও মেসেজ স্টেট নিজে ম্যানেজ করে পুশ করে।", "RabbitMQ tracks delivery state and pushes."), },
      { id: "sd27-l2b-q4", question: t("At-least-once ডেলিভারিতে ডাবল চার্জ ঠেকাতে কী দরকার?", "What stops double-charging under at-least-once delivery?"), options: [t("Idempotent Consumer + Unique Event ID", "Idempotent Consumer"), t("আরো বড় ডিস্ক", "Bigger disk"), t("TTL কমানো", "Shorter TTL")], correctIndex: 0, explanation: t("অন্যভাবে ডুপ্লিকেট ইভেন্ট দুবার প্রসেস হয়ে যাবে।", "Idempotency guarantees safe retries."), },
      { id: "sd27-l2b-q5", question: t("একই ইউজারের অর্ডার ইভেন্টগুলোর ক্রম ধরে রাখতে Kafka-তে কী করতে হবে?", "How to preserve event order per user in Kafka?"), options: [t("`user_id`-কে Partition Key বানাতে হবে", "Use `user_id` as the partition key"), t("সব ইভেন্ট র‍্যান্ডম পার্টিশনে পাঠানো", "Round-robin across partitions"), t("কনজিউমার সংখ্যা কমানো", "Reduce consumers")], correctIndex: 0, explanation: t("একই কী একই পার্টিশনে গেলে FIFO অর্ডার অটুট থাকে।", "Same key always hashes to the same partition."), },
    ],
    furtherReading: [
      { title: "Apache Kafka Design Docs", author: "Apache", section: t("Log, Partitions & Consumer Groups", "Log, Partitions & Consumer Groups"), isFree: true, url: "https://kafka.apache.org/documentation/#design" },
      { title: "RabbitMQ Tutorials", author: "VMware", section: t("Work Queues & DLX", "Work Queues & DLX"), isFree: true, url: "https://www.rabbitmq.com/tutorials" },
    ],
    deepChapter: {
      primer: { title: t("প্রাথমিক পরিভাষা", "Pre-Flight Terms"), intro: t("অ্যাসিঙ্ক মেসেজিংয়ের ৩টি স্তম্ভ:", "Key terms:"), terms: [{ term: "Consumer Group", meaning: t("একসাথে পার্টিশন ভাগ করে কাজ করা কনজিউমার দল।", "Group sharing partition workload.") }, { term: "Offset", meaning: t("পার্টিশনে একটি মেসেজের ক্রমিক অবস্থান।", "Sequential log index inside a partition.") }, { term: "DLQ", meaning: t("বারবার ফেল করা মেসেজ রাখার আলাদা কিউ।", "Holding queue for failed poison messages.") }] },
      naiveExample: { heading: t("সাধারণ ভুল: আনবাউন্ডেড ইনফিনিট রিট্রাই", "Naive Mistake: Infinite Retry Loop"), intro: t("একটি ভাঙা JSON মেসেজ চিরতরে রিট্রাই করলে পুরো কিউ জ্যাম হয়ে যায়!", "One bad payload halts every healthy message behind it."), lang: "c", code: `// Bad: infinite retry stalls consumer forever
while (!process(msg)) { /* no max_retry, no DLQ! */ }`, output: `Queue lag -> 1,400,000 messages stuck!`, whyItFailed: [t("ব্যর্থ রিট্রাই সংখ্যা সীমিত করে DLQ-তে পাঠাও।", "Always cap retries and escalate to DLQ.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: Consumer Lag মনিটর", "Step 1: Watch Consumer Lag"), explain: t("শুধু CPU নয়, `latest_offset - committed_offset` মাপো।", "Measure lag instead of just CPU utilization."), lang: "rust", code: `let lag = latest_offset.saturating_sub(committed_offset);`, output: `lag > 50_000 -> autoscale consumer replicas`, breakdown: [t("ল্যাগ বাড়লে অটো-স্কেল বা ব্যাচ টিউনিং করো।", "Lag directly predicts end-to-end delay.")] }],
      traps: [{ title: t("ACK আগে, প্রসেস পরে!", "Committing Offset Before Processing"), severity: "crash", lang: "csharp", incorrectCode: `consumer.Commit(msg); // crash next line loses message!
await SaveOrderAsync(msg);`, errorOutput: `OOM crash -> order silently vanished!`, correctCode: `await SaveOrderAsync(msg); // commit ONLY after durable write
consumer.Commit(msg);`, explanation: t("প্রসেসিং শেষ হওয়ার আগে অফসেট কমিট করলে ক্র্যাশে ডেটা চিরতরে হারায়।", "Commit only after side-effects succeed idempotently.") }],
      advancedDive: { heading: t("সিনিয়র ডিপ ডাইভ: Backpressure ও Rebalance Storm", "Senior Deep Dive: Backpressure & Rebalance Storms"), intro: t("ধীর কনজিউমারকে থ্রটল না করলে OOM হয়।", "Use cooperative sticky rebalancing and bounded prefetch."), blocks: [{ title: t("Consumer Rebalance Storm", "Rebalance Storms"), body: t("প্রসেসিং টাইম `max.poll.interval.ms` পার হলে বারবার রি-ব্যালান্স হয় — ভারী কাজ আলাদা ওয়ার্কার পুলে নাও।", "Keep poll loops fast so group membership stays stable.") }], checklist: [t("প্রতিটি কিউর সাথে DLQ ও অ্যালার্ট আছে।", "DLQ + alert attached."), t("At-least-once + Idempotent DB constraint।", "Safe duplicate handling."), t("Consumer Lag ড্যাশবোর্ডে মনিটর করা হয়।", "Lag monitored continuously.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: In-Memory Deduplication Set", "Mini Challenge: Idempotent Event Gate"), prompt: t("একটি ফাংশন লেখো যা একই `event_id` দ্বিতীয়বার এলে `false` রিটার্ন করে।", "Write an idempotent check that accepts an event ID only once."), hint: t("HashSet/array-তে ইতিমধ্যেই থাকা আইডি চেক করো।", "Check membership before inserting and returning true."), lang: "csharp", sampleSolution: `var seen = new HashSet<string>();
bool ShouldProcess(string eventId) => seen.Add(eventId);` },
      nextBridge: { text: t("মেসেজ তো বইল — এবার ডেটা কোথায় রাখবে? শেখো **Specialized Databases, Cache Write Policies, CDN ও Block/File/Object Storage**!", "Next: pick the right database, cache policy & storage engine."), nextSlug: "sysdesign-specialized-dbs-storage-cdn", nextTitle: t("L3: Specialized DB, Cache ও Storage", "L3: DB Types, Cache & Storage") },
    },
  },

  // =========================================================================
  // LAYER 3: sysdesign-specialized-dbs-storage-cdn
  // =========================================================================
  {
    slug: "sysdesign-specialized-dbs-storage-cdn",
    stageId: 5,
    order: 626,
    codeMode: "tri-lang",
    title: t(
      "Layer 3: Specialized DBs (7 Types), Cache Write Policies, CDN ও Block/File/Object Storage",
      "Layer 3: Specialized DBs, Cache Write Policies, CDN & Block/File/Object Storage",
    ),
    shortTitle: t("L3: DB Types, Cache ও Storage", "L3: DB Types, Cache & Storage"),
    summary: t(
      "কখন Relational, Document, KV, Wide-Column, Search (Inverted Index), Time-Series, Graph নাকি Vector DB বেছে নেবে; Cache-Aside vs Read/Write-Through vs Write-Back + LRU/LFU; CDN Pull/Push ও Invalidation; এবং Block vs File vs Object Storage (S3 + Erasure Coding)।",
      "Choose among 8 database models, master Cache-Aside/Read-Through/Write-Through/Write-Back + LRU/LFU, design CDNs, and compare Block vs File vs Object Storage (S3).",
    ),
    readMinutes: 22,
    difficulty: "Intermediate",
    prerequisites: ["sysdesign-async-queues-kafka-rabbitmq"],
    whyItMatters: t(
      "সব ডেটা Postgres-এ গুঁজে দেওয়া যেমন ভুল, আবার অকারণে ৫টি NoSQL জুড়ে দেওয়াও তেমন ভুল! সঠিক কাজের জন্য সঠিক স্টোরেজ ও ক্যাশ পলিসি বাছাই করলে খরচ ও ল্যাটেন্সি ১০ গুণ কমে।",
      "Picking the right storage model and cache policy avoids both premature NoSQL sprawl and severe DB bottlenecks.",
    ),
    mentalModel: {
      heading: t("লাইব্রেরি, গুদাম আর ফ্রিজে ডেটা সাজানো", "Organizing Books, Warehouses & Fridges"),
      paragraphs: [
        t("**৮টি ডেটাবেস মডেল (Workload দেখে বেছে নাও):** Relational/SQL (ACID, পেমেন্ট/অর্ডার), Document/Mongo (নমনীয় প্রোডাক্ট ক্যাটালগ), KV/Redis/Dynamo (আল্ট্রা-ফাস্ট সেশন/কার্ট), Wide-Column/Cassandra (বিশাল রাইট-হেভি লগ/চ্যাট), Search/Elasticsearch (ফাজি টেক্সট/ইনভার্টেড ইনডেক্স), Time-Series (মেট্রিক্স/IoT), Graph/Neo4j (সোশ্যাল সম্পর্ক/ফ্রড), Vector/pgvector (AI এমবেডিং/RAG)।", "**8 DB Models:** SQL for ACID relations; Document for flexible records; KV for O(1) hot lookups; Wide-Column for massive writes; Search for inverted-index text; TSDB for metrics; Graph for deep traversals; Vector for semantic RAG."),
        t("**Cache Policies:** **Cache-Aside** (অ্যাপ মিস হলে DB থেকে আনে), **Read-Through** (ক্যাশ লেয়ার নিজে লোড করে), **Write-Through** (Cache + DB সিঙ্ক — নিরাপদ কিন্তু ২ হপ), **Write-Back** (ক্যাশে লিখে পরে অ্যাসিঙ্ক ফ্লাশ — ফাস্ট কিন্তু ক্র্যাশে ডেটা লসের ঝুঁকি!), **Write-Around** (সরাসরি DB-তে লেখে)।", "**Cache Policies:** Balance read freshness, write latency, and crash safety across Cache-Aside, Read-Through, Write-Through, Write-Back, and Write-Around."),
        t("**Block vs File vs Object Storage:** **Block (EBS)** = র ডিস্ক ভলিউম (ডেটাবেসের জন্য)। **File (NFS/EFS)** = শেয়ার্ড ফোল্ডার ট্রি। **Object (S3/R2)** = ইম্যুটেবল ব্লাব + মেটাডেটা + HTTP API (ইমেজ, ভিডিও, ব্যাকআপ, ৯৯.৯৯৯৯৯৯৯৯৯% ডুরাবিলিটি via Erasure Coding)।", "**Storage Systems:** Block for low-latency DB disks; File for shared POSIX folders; Object (S3) for immutable media/backups with huge durability."),
      ],
      analogy: t("দোকানের ক্যাশ ড্রয়ার = Redis KV; রেজিস্টার খাতা = PostgreSQL; গুদামের র‍্যাক/ভিডিও ফোল্ডার = S3 Object Storage; শহরের মোড়ে ছোট কাউন্টার = CDN Edge!", "Cash register = Redis; accounting ledger = Postgres; warehouse = S3; neighborhood kiosk = CDN."),
    },
    predictPuzzle: {
      prompt: t("একটি ফিনটেক ওয়ালেট সিস্টেমে ব্যালেন্স আপডেটের জন্য **Write-Back** ক্যাশ ব্যবহার করলে কী ভয়াবহ বিপদ ঘটতে পারে?", "What catastrophic bug hits a fintech wallet using Write-Back caching?"),
      answer: t("অ্যাসিঙ্ক DB ফ্লাশ হওয়ার আগে ক্যাশ নোড ক্র্যাশ করলে **সফল দেখালেও ব্যালেন্স আপডেট চিরতরে হারিয়ে যাবে!** ফিনটেকে সবসময় ACID DB + Write-Through/Invalidate লাগে।", "A cache crash before async flush permanently drops committed balances!"),
    },
    visualizerId: "cache-storage-policies",
    visualizerIntro: t("ক্যাশ রাইট পলিসি ও LRU বনাম LFU ইভিকশন হাতে-কলমে টেস্ট করো।", "Compare cache write flows and test LRU vs LFU evictions live below."),
    codeExample: {
      title: t("Mini Cache Policy & Capacity Estimator (C / Rust / C#)", "Object Storage vs Cache-Aside Decision Helper (C / Rust / C#)"),
      description: t("ডুপ্লিকেশন ও ইভিকশন চেকসহ ছোট LRU-স্টাইল স্ট্রাকচারের প্রারম্ভিক লজিক।", "Core recency/frequency eviction decision check in C, Rust & C#."),
      c: {
        code: `#include <stdio.h>
typedef struct { char key; int freq; int last; } Slot;
int main(void) {
    Slot s[3] = {{'A', 3, 1}, {'B', 1, 2}, {'C', 2, 3}};
    int lru = 0, lfu = 0;
    for (int i = 1; i < 3; i++) {
        if (s[i].last < s[lru].last) lru = i;
        if (s[i].freq < s[lfu].freq) lfu = i;
    }
    printf("LRU victim=%c, LFU victim=%c\\n", s[lru].key, s[lfu].key);
    return 0;
}`,
        note: t("একই ক্যাশে LRU ও LFU ভিন্ন ভিকটিম বেছে নেয়!", "LRU and LFU pick completely different victims on identical state."),
        runCmd: "gcc -O2 -Wall evict.c -o evict && ./evict",
      },
      rust: {
        code: `#[derive(Copy, Clone)]
struct Slot { key: char, freq: u32, last: u32 }
fn main() {
    let s = [Slot { key: 'A', freq: 3, last: 1 }, Slot { key: 'B', freq: 1, last: 2 }, Slot { key: 'C', freq: 2, last: 3 }];
    let lru = s.iter().min_by_key(|x| x.last).unwrap();
    let lfu = s.iter().min_by_key(|x| x.freq).unwrap();
    println!("LRU victim={}, LFU victim={}", lru.key, lfu.key);
}`,
        note: t("ইটারেটর দিয়ে পরিষ্কার তুলনা।", "Expressive Rust iterator comparison."),
        runCmd: "rustc evict.rs && ./evict",
      },
      csharp: {
        code: `var s = new[] { (Key: 'A', Freq: 3, Last: 1), (Key: 'B', Freq: 1, Last: 2), (Key: 'C', Freq: 2, Last: 3) };
Console.WriteLine($"LRU={s.MinBy(x => x.Last).Key}, LFU={s.MinBy(x => x.Freq).Key}");`,
        note: t("C# LINQ `MinBy` দিয়ে ১ লাইনে ভিকটিম সিলেকশন।", "Clean one-liner via LINQ `MinBy`."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("ডিফল্ট Postgres, দরকার হলে NoSQL", "Start Relational"), detail: t("আগে SQL + ইনডেক্স + ক্যাশ — তারপর সত্যিকারের স্কেলে স্পেশালাইজড DB।", "Don't split stores before real workload pain.") },
      { title: t("বড় ফাইল = Object Storage + CDN", "Media → S3 + CDN"), detail: t("ভিডিও/ইমেজ কখনো RDBMS BLOB-এ রাখবে না; S3 Pre-signed URL + CDN ব্যবহার করো।", "Stream large binaries from S3/CDN, never DB BLOBs.") },
      { title: t("Write-Back শুধু যেখানে লস চলে", "Write-Back Caution"), detail: t("কাউন্টার/লাইক-এ Write-Back দারুণ, পেমেন্টে ভয়ঙ্কর!", "Reserve Write-Back for loss-tolerant counters.") },
    ],
    tradeoffColumns: ["Block (EBS)", "File (NFS/EFS)", "Object (S3)"],
    tradeoffs: [
      { label: t("Access", "Access"), c: t("র ডিস্ক I/O (OS-attached)", "Raw block volume"), rust: t("POSIX ফোল্ডার ট্রি", "Shared filesystem"), csharp: t("HTTP REST API + Key", "HTTP API + Metadata") },
      { label: t("Best For", "Best For"), c: t("PostgreSQL / DB ডিস্ক", "Low-latency DB storage"), rust: t("মাল্টি-সার্ভার শেয়ার্ড ফাইল", "Shared config/assets"), csharp: t("ইমেজ, ভিডিও, ব্যাকআপ", "Media, backups, lakes") },
    ],
    quiz: [
      { id: "sd27-l3-q1", question: t("ফ্রি-টেক্সট সার্চ, টাইপো টলারেন্স ও ইনভার্টেড ইনডেক্সের জন্য কোনটি সেরা?", "Best store for fuzzy full-text search?"), options: [t("Elasticsearch / OpenSearch", "Elasticsearch / OpenSearch"), t("Block Storage", "Block Storage"), t("Time-Series DB", "Time-Series DB")], correctIndex: 0, explanation: t("Inverted index সেকেন্ডের ভগ্নাংশে টেক্সট ম্যাচ করে।", "Search engines excel with inverted indexes.") },
      { id: "sd27-l3-q2", question: t("AI RAG-এ সেমান্টিক সিমিলারিটি খোঁজার জন্য কোন ডেটাবেস লাগে?", "Which DB indexes vector embeddings for semantic RAG?"), options: [t("Vector DB / pgvector (HNSW)", "Vector DB / pgvector"), t("SMTP Server", "SMTP Server"), t("DNS", "DNS")], correctIndex: 0, explanation: t("ANN/HNSW ইনডেক্স দিয়ে কাছাকাছি ভেক্টর খোঁজা হয়।", "Vector DBs run approximate nearest neighbor search.") },
      { id: "sd27-l3-q3", question: t("ক্যাশ ক্র্যাশ করলে আন-ফ্লাশড ডেটা হারানোর ঝুঁকি কোন পলিসিতে?", "Which cache write policy risks data loss on crash?"), options: [t("Write-Through", "Write-Through"), t("Write-Back (Behind)", "Write-Back"), t("Write-Around", "Write-Around")], correctIndex: 1, explanation: t("Write-Back DB-তে লেখার আগেই ক্লায়েন্টকে OK বলে।", "Write-Back acknowledges before durable DB flush.") },
      { id: "sd27-l3-q4", question: t("লক্ষাধিক ভিডিও ও ছবি কম খরচে স্টোর ও সার্ভ করতে সেরা কম্বো?", "Best combo for storing & serving large videos?"), options: [t("PostgreSQL BYTEA", "PostgreSQL BYTEA"), t("Object Storage (S3) + CDN", "Object Storage (S3) + CDN"), t("Redis String", "Redis String")], correctIndex: 1, explanation: t("S3 সস্তা ও টেকসই, CDN ইউজারের কাছে দ্রুত পৌঁছে দেয়।", "S3 + CDN minimizes origin load and latency.") },
      { id: "sd27-l3-q5", question: t("ইন-অ্যাড্রেস কনটেন্ট ভার্সনিং (`app.v9a2.js`) CDN-এ কেন সেরা?", "Why use content-hashed URLs on a CDN?"), options: [t("অসীম TTL দিয়ে ইনভ্যালিডেশন ঝামেলা এড়াতে", "Enables immutable long TTLs without purges"), t("DNS বন্ধ করতে", "Disables DNS"), t("DB ট্রানজ্যাকশন চালাতে", "Runs DB transactions")], correctIndex: 0, explanation: t("নতুন ফাইল = নতুন URL, তাই পুরোনো ক্যাশ ক্লিয়ার করতে হয় না।", "New hash busts caches cleanly without race windows.") },
    ],
    furtherReading: [
      { title: "AWS S3 Storage Docs", author: "AWS", section: t("Objects, Durability & Pre-signed URLs", "Objects, Durability & Pre-signed URLs"), isFree: true, url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html" },
      { title: "Redis Caching Patterns", author: "Redis", section: t("Cache-Aside & Eviction Policies", "Cache-Aside & Eviction Policies"), isFree: true, url: "https://redis.io/docs/latest/develop/use/patterns/" },
    ],
    deepChapter: {
      primer: { title: t("প্রাথমিক পরিভাষা", "Pre-Flight Terms"), intro: t("স্টোরেজ ডিজাইনের ৩টি কোর টার্ম:", "Key terms:"), terms: [{ term: "Erasure Coding", meaning: t("ডেটা চাঙ্ক+প্যারিটি ভাগ করে কম স্টোরেজে বিশাল ডুরাবিলিটি।", "Parity shards give high durability cheaper than 3x replication.") }, { term: "TTL", meaning: t("ক্যাশে ডেটা কতক্ষণ বেঁচে থাকবে।", "Time-to-live expiry duration.") }, { term: "Pre-signed URL", meaning: t("ব্যাকএন্ড হয়ে না গিয়ে সরাসরি S3-তে আপলোড/ডাউনলোডের অস্থায়ী লিংক।", "Short-lived signed URL for direct object access.") }] },
      naiveExample: { heading: t("সাধারণ ভুল: API সার্ভার দিয়ে 2GB ভিডিও আপলোড পাস করা", "Naive Mistake: Proxying 2GB Uploads Through API"), intro: t("সার্ভারের RAM ও ব্যান্ডউইথ জ্যাম হয়ে অন্য ইউজারদের API 502 হয়ে যাবে!", "Large uploads starve API memory and workers."), lang: "csharp", code: `// Bad: API buffers entire video file before writing to S3
var bytes = await Request.BodyReader.ReadAllAsync();`, output: `OutOfMemoryException under 50 concurrent uploads!`, whyItFailed: [t("Pre-signed URL দিয়ে ক্লায়েন্টকে সরাসরি S3-তে পাঠাতে দাও।", "Offload uploads directly to Object Storage via pre-signed URLs.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: CDN Cache Key ও Query String", "Step 1: Watch CDN Cache Keys"), explain: t("অকারণে `utm_source` ক্যাশ-কীতে রাখলে হিট-রেট ১০%-এ নেমে যাবে!", "Strip tracking query params from CDN cache keys."), lang: "c", code: `// Strip utm_* before computing cache key hash`, output: `CDN hit ratio jumped 18% -> 94%!`, breakdown: [t("শুধু আসল রেসপন্স বদলানো প্যারামিটার কী-তে রাখো।", "Normalize cache keys aggressively.")] }],
      traps: [{ title: t("Cache-Aside-এ DB Update করার পর Cache Delete না করা", "Forgetting Cache Invalidation After Write"), severity: "perf", lang: "rust", incorrectCode: `db.update_price(id, 450)?;
// Oops: Redis still serves 320 for next 1 hour!`, errorOutput: `User sees 320, pays 450 -> support tickets spike!`, correctCode: `db.update_price(id, 450)?;
cache.del(&format!("item:{id}"))?; // invalidate on write`, explanation: t("DB আপডেট করার পর পুরোনো ক্যাশ কী ডিলিট না করলে দীর্ঘ সময় ভুল ডেটা দেখায়।", "Always delete/invalidate stale entries after DB commit.") }],
      advancedDive: { heading: t("সিনিয়র ডিপ ডাইভ: Two-Tier Cache ও Hot-Key Sharding", "Senior Deep Dive: L1+L2 Cache & Hot Keys"), intro: t("অতি-জনপ্রিয় প্রোডাক্টে Redis-ও সিঙ্গেল শার্ডে আটকে যেতে পারে।", "Combine tiny local L1 LRU with shared Redis L2."), blocks: [{ title: t("Local L1 + Redis L2", "L1 In-Process + L2 Redis"), body: t("১–৫ সেকেন্ডের লোকালাইজড ইন-মেমরি ক্যাশ বসালে ৯৫% ট্রাফিক নেটওয়ার্ক হপই করে না!", "Short-TTL L1 absorbs viral celebrity spikes.") }], checklist: [t("ওয়ার্কলোড অনুযায়ী সঠিক DB মডেল বাছাই।", "Right DB for access pattern."), t("বড় ফাইল S3 Pre-signed URL + CDN।", "Direct object storage uploads."), t("Write-Back শুধু loss-tolerant ডেটায়।", "No Write-Back for money.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Hit Ratio হিসাব ও সিদ্ধান্ত", "Mini Challenge: Cache Hit Ratio Evaluator"), prompt: t("`hits` ও `misses` থেকে হিট রেট হিসাব করে `< 80%` হলে `TUNE_TTL_OR_KEY` রিটার্ন করো।", "Compute cache hit ratio and flag ratios below 80%."), hint: t("`hits + misses == 0` হলে divide-by-zero এড়াও।", "Guard zero total before dividing."), lang: "rust", sampleSolution: `fn check_cache(hits: u64, misses: u64) -> &'static str {
    let total = hits + misses;
    if total == 0 { return "NO_TRAFFIC"; }
    if (hits as f64 / total as f64) < 0.80 { "TUNE_TTL_OR_KEY" } else { "HEALTHY" }
}` },
      nextBridge: { text: t("ডেটা ও ক্যাশ সাজানো শেষ! এবার সব বিল্ডিং ব্লক জোড়া লাগাতে শেখো **Layer 4: Architecture & Microservices Patterns**।", "Next: **Layer 4 — Monolith, Microservices, CQRS, Hexagonal & Resilience Patterns**."), nextSlug: "sysdesign-architecture-microservices-patterns", nextTitle: t("L4: Architecture প্যাটার্ন", "L4: Architecture Patterns") },
    },
  },
];
