import type { BiText, LessonData } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

export const SYSTEM_DESIGN_CASES_LESSONS: LessonData[] = [
  // =========================================================================
  // LESSON 610: sysdesign-scale-zero-to-millions
  // =========================================================================
  {
    slug: "sysdesign-scale-zero-to-millions",
    stageId: 5,
    order: 610,
    codeMode: "tri-lang",
    title: t(
      "শূন্য থেকে মিলিয়ন ইউজারে স্কেলিং, Back-of-the-Envelope ক্যালকুলেশন ও ইন্টারভিউ ফ্রেমওয়ার্ক",
      "Scaling From Zero to Millions, Back-of-the-Envelope Estimation & System Design Framework",
    ),
    shortTitle: t("Zero → Millions ও Estimation", "Zero → Millions & Estimation"),
    summary: t(
      "Alex Xu-এর Ch 1–3-এর আলোকে একটি সিঙ্গেল সার্ভার থেকে শুরু করে ধাপে ধাপে মিলিয়ন ইউজার স্কেলের আর্কিটেকচার গড়ে তোলো: Separate DB, Load Balancer, Read Replicas, Cache, CDN, Stateless Web Tier, Multi-DC GeoDNS, Message Queue ও Sharding। সাথে শেখো Powers of 2, Jeff Dean-এর Latency Numbers, Availability Nines, QPS/Storage ম্যাথ এবং ৪-ধাপের System Design Interview Framework।",
      "Grounded in Alex Xu Ch 1–3: evolve a single server step-by-step to millions of users—Separate DB, Load Balancer, Read Replicas, Cache, CDN, Stateless Web Tier, Multi-DC GeoDNS, Message Queue, and Sharding—paired with Powers of 2, Jeff Dean's Latency Numbers, Availability Nines, QPS/Storage math, and the 4-step System Design Interview Framework.",
    ),
    readMinutes: 28,
    difficulty: "Intermediate",
    prerequisites: ["ddia-foundations-reliability-scalability"],
    whyItMatters: t(
      "একটি স্টার্টআপের প্রথম দিনেই কেউ Kubernetes + Multi-Region Sharding বানায় না — আবার ট্রাফিক বাড়লে সিঙ্গেল সার্ভার ভেঙে পড়াও অনিবার্য। একজন সিনিয়র ইঞ্জিনিয়ারের আসল শক্তি হলো: ঠিক কোন বোতলনেক এলে কোন লেয়ার (Cache, CDN, Queue, Shard) যোগ করতে হবে তা ডেটা ও ক্যালকুলেশন দিয়ে প্রমাণ করা, আর ইন্টারভিউতে অস্পষ্ট প্রশ্নকে ধাপে ধাপে পরিষ্কার ব্লুপ্রিন্টে রূপ দেওয়া।",
      "No one builds multi-region sharding on day one, yet a single server inevitably breaks under growth. A senior engineer's real craft is knowing exactly which bottleneck calls for each layer—cache, CDN, message queue, or shard—proving it with back-of-the-envelope numbers, and turning ambiguous prompts into clear blueprints.",
    ),
    mentalModel: {
      heading: t(
        "সিঙ্গেল সার্ভার → মিলিয়ন ইউজার: ধাপে ধাপে আর্কিটেকচার বিবর্তন + স্কেল ম্যাথ",
        "Single Server → Millions of Users: Iterative Evolution + Scale Math",
      ),
      paragraphs: [
        t(
          "**১. সিঙ্গেল সার্ভার থেকে টিয়ার বিভাজন ও Load Balancer (Ch 1, pp. 5–14):** শুরুতে ওয়েব অ্যাপ, ডেটাবেস আর ক্যাশ সবই এক সার্ভারে চলে (`DNS -> IP -> HTTP/HTML/JSON`)। ইউজার বাড়লে প্রথম ধাপ হলো **Web Tier** আর **Data Tier** আলাদা করা, যাতে দুটো আলাদাভাবে স্কেল করা যায়। এরপর সিঙ্গেল ওয়েব সার্ভারের **SPOF (Single Point of Failure)** দূর করতে সামনে বসে **Load Balancer** — ক্লায়েন্ট পাবলিক IP দিয়ে LB-তে আসে, আর LB প্রাইভেট IP-তে স্বাস্থ্যবান ওয়েব সার্ভারে ট্রাফিক পাঠায়। ডেটা টিয়ারের রিড লোড ও ফেইলওভার সামলাতে আসে **Master-Slave (Leader-Follower) Database Replication**: সব রাইট (`INSERT`/`UPDATE`/`DELETE`) যায় Master-এ, আর অসংখ্য রিড ভাগ হয়ে যায় Read Replicas (Slaves)-এ।",
          "**1. Single Server → Tier Separation & Load Balancer (Ch 1, pp. 5–14):** Everything starts on one box (`DNS -> IP -> HTTP/HTML/JSON`). As traffic grows, separate the **Web Tier** and **Data Tier** so they scale independently. Next, eliminate the web SPOF with a **Load Balancer**: clients hit the LB's public IP while the LB routes over private IPs to healthy web servers. For the data tier, add **Master-Slave Database Replication**—all writes go to the master, while heavy read traffic spreads across read replicas.",
        ),
        t(
          "**২. Cache, CDN এবং Stateless Web Tier (Ch 1, pp. 15–22):** প্রতিবার ডেটাবেসে কোয়েরি না করে ঘন ঘন পড়া ডেটা (read-heavy, write-infrequent) রাখা হয় ইন-মেমরি **Cache Tier**-এ (Redis/Memcached), যেখানে **TTL Expiration**, **LRU Eviction** আর **Cache Consistency** খেয়াল রাখতে হয়। স্ট্যাটিক অ্যাসেট (JS, CSS, ইমেজ, ভিডিও) ইউজারের সবচেয়ে কাছের এজ সার্ভারে দিতে বসে **CDN** (`image.png?v=2` ভার্সনিং বা API ইনভ্যালিডেশনসহ)। এরপর ওয়েব সার্ভারকে অটো-স্কেল করতে সবচেয়ে জরুরি ধাপ হলো **Stateless Web Tier**: ইউজার সেশন লোকাল সার্ভারের মেমরিতে রাখলে (Stateful + Sticky Sessions) সার্ভার যোগ-বিয়োগ ও ফেইলওভার দুঃস্বপ্ন হয়ে যায়; তাই সেশন ডেটা শেয়ার্ড Redis/NoSQL-এ সরিয়ে নিলে যেকোনো ওয়েব সার্ভার যেকোনো রিকোয়েস্ট সার্ভ করতে পারে।",
          "**2. Cache, CDN & Stateless Web Tier (Ch 1, pp. 15–22):** Offload repeated reads into a separate **Cache Tier** (Redis/Memcached) with thoughtful **TTL expiration**, **LRU eviction**, and multi-node redundancy. Serve static assets (JS, CSS, images, video) from the geographically closest **CDN** edge using TTLs and object versioning (`image.png?v=2`). To auto-scale web servers cleanly, move user session state out of web server memory into a shared NoSQL/Redis store—eliminating sticky sessions and creating a **Stateless Web Tier**.",
        ),
        t(
          "**৩. Multi-DC, Message Queue, Observability ও Sharding (Ch 1, pp. 23–32):** গ্লোবাল ইউজার ও ডেটাসেন্টার আউটেজ সামলাতে **Multi-Data Center** সেটআপে **GeoDNS** ইউজারকে কাছের DC-তে পাঠায় এবং ডেটা অ্যাসিঙ্ক্রোনাসলি রেপ্লিকেট হয়। ভারী কাজ (যেমন ছবি ক্রপ/রিসাইজ বা ইমেইল) ওয়েব সার্ভারকে ব্লক না করে **Message Queue** (Producer -> Queue -> Consumer Workers)-এর মাধ্যমে ডিকাপল করা হয়। বড় সিস্টেমে **Logging, Metrics (Host/Aggregated/Business) ও CI/CD Automation** বাধ্যতামূলক। অবশেষে ডেটাবেস একটি মেশিনের হার্ডওয়্যার সীমা ছাড়িয়ে গেলে **Vertical Scaling (Scale Up)**-এর বদলে **Horizontal Scaling (Sharding)** করতে হয় — যেমন `user_id % 4`। তবে শার্ডিং তিনটি নতুন চ্যালেঞ্জ আনে: **Resharding** (Consistent Hashing সমাধান), **Celebrity/Hotspot Key** (সেলিব্রিটিদের জন্য আলাদা শার্ড) এবং **Cross-Shard Joins** (Denormalization সমাধান)।",
          "**3. Multi-DC, Message Queue, Observability & Sharding (Ch 1, pp. 23–32):** Support global users and survive regional outages via **Multi-Data Center** routing (**GeoDNS** + cross-DC async replication). Decouple slow jobs (photo processing, notifications) with a **Message Queue** so producers and workers scale independently. Invest in centralized **Logging, Metrics, and CI/CD Automation**. When a single DB hits hardware limits, move from vertical scaling to **Sharding** (e.g., `user_id % N`), carefully managing **Resharding** (consistent hashing), **Celebrity/Hotspot keys**, and **Cross-shard Joins** (denormalization).",
        ),
        t(
          "**৪. Back-of-the-Envelope ম্যাথ ও ৪-ধাপের ইন্টারভিউ ফ্রেমওয়ার্ক (Ch 2–3, pp. 34–50):** Jeff Dean-এর ভাষায় ব্যাক-অফ-দ্য-এনভেলপ ক্যালকুলেশন হলো দ্রুত ডিজাইন যাচাইয়ের টুল। মুখস্থ রাখো **Powers of 2** (`2^10 = 1 KB`, `2^20 = 1 MB`, `2^30 = 1 GB`, `2^40 = 1 TB`, `2^50 = 1 PB`), **Latency Numbers** (L1 `0.5ns`, RAM `100ns`, ডিস্ক সিক `10ms`, আন্তঃমহাদেশীয় রাউন্ড-ট্রিপ `150ms`), এবং **Availability Nines** (`99.9%` = বছরে 8.77 ঘণ্টা ডাউনটাইম, `99.99%` = 52.6 মিনিট, `99.999%` = 5.26 মিনিট)। যেমন 300M MAU (50% DAU = 150M), দিনে 2 টুইট হলে `Avg QPS ≈ 3,500`, `Peak QPS ≈ 7,000`, আর 10% মিডিয়া (1 MB) হলে `30 TB/day` বা ৫ বছরে `~55 PB`! আর ৪৫ মিনিটের ইন্টারভিউতে সবসময় ৪ ধাপ মানো: **Step 1** স্কোপ ও প্রশ্ন (3–10m — 'Don't be like Jimmy!'), **Step 2** হাই-লেভেল ডিজাইন ও buy-in (10–15m), **Step 3** ডিপ ডাইভ (10–25m), **Step 4** বটলনেক ও র‍্যাপ-আপ (3–5m)।",
          "**4. Back-of-the-Envelope Math & 4-Step Interview Framework (Ch 2–3, pp. 34–50):** Keep three cheat sheets handy: **Powers of 2** (`2^10 = 1 KB` up to `2^50 = 1 PB`), **Latency Numbers** (L1 `0.5ns`, RAM `100ns`, disk seek `10ms`, cross-continent RTT `150ms`), and **Availability Nines** (`99.9%` = 8.77h/yr, `99.99%` = 52.6m/yr, `99.999%` = 5.26m/yr). Example (Ch 2, p. 39): 300M MAU × 50% DAU = 150M × 2 tweets/day → `~3,500 QPS` (`~7,000 peak`), and 10% media at 1 MB → `30 TB/day` (`~55 PB` over 5 years). In a 45-minute interview, follow the 4 steps: **Step 1** Clarify scope (3–10m—don't jump straight in!), **Step 2** High-level design & buy-in (10–15m), **Step 3** Deep dive (10–25m), **Step 4** Wrap-up & bottlenecks (3–5m).",
        ),
      ],
      analogy: t(
        "একটি ছোট চায়ের দোকান থেকে আন্তর্জাতিক কফি চেইন গড়ার মতো ভাবো: শুরুতে একাই চা বানাও আর ক্যাশ সামলাও (Single Server)। ভিড় বাড়লে ক্যাশিয়ার আর বারিস্তা আলাদা করো (Web/DB Split), একাধিক বারিস্তা ও লাইন ম্যানেজার বসাও (Load Balancer), জনপ্রিয় কফি আগে থেকেই থার্মোফ্লাস্কে রাখো (Cache), শহরের মোড়ে মোড়ে কিয়স্ক দাও (CDN), আর বড় কেটারিং অর্ডার আলাদা টোকেনে রান্নাঘরে পাঠাও (Message Queue)!",
        "Think of scaling a neighborhood coffee cart into a global chain: day one, one barista takes orders and brews (Single Server). Next, split cashier and kitchen (Web/DB split), add multiple baristas with a host directing lines (Load Balancer), keep hot espresso prepped (Cache), open kiosks near customers (CDN), and drop slow catering orders onto a kitchen ticket rail (Message Queue).",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "ধরো একটি সোশ্যাল অ্যাপে `100M DAU`, প্রতি ইউজার গড়ে দিনে `4`টি রিকোয়েস্ট পাঠায়, আর Peak-to-Average অনুপাত `2×`। রাউন্ড নাম্বার (`1 দিন ≈ 86,400 ≈ 10^5 সেকেন্ড` বা exact `86,400`) ব্যবহার করে আনুমানিক `Average QPS` এবং `Peak QPS` কত হবে? আর SLA যদি `99.99%` হয়, তবে বছরে সর্বোচ্চ কত মিনিট ডাউনটাইম অনুমোদিত?",
        "A social app has `100M DAU`, each sending `4` requests/day with a `2x` peak multiplier. Estimate `Average QPS` and `Peak QPS`. Also, if the SLA is `99.99%`, roughly how many minutes of downtime per year are allowed?",
      ),
      answer: t(
        "`400M / 86,400 ≈ 4,630 QPS` (বা রাউন্ড `10^5` ধরলে `~4,000 QPS`), তাই **Peak QPS ≈ 9,260 (বা ~8,000–9,300 QPS)**। আর `99.99%` মানে বছরে মাত্র `0.01%` ডাউনটাইম = `365.25 × 24 × 60 × 0.0001 ≈ 52.6 মিনিট/বছর` (চারটি নাইন = ~52.6 মিনিট)!",
        "`400M / 86,400 ≈ 4,630 QPS` (or `~4,000 QPS` using `10^5`), giving **Peak QPS ≈ 9,260**. For `99.99%` availability, `0.01%` of a year (`525,960` min) is only **~52.6 minutes/year**!",
      ),
    },
    visualizerId: "architecture-layers",
    visualizerIntro: t(
      "ক্লায়েন্ট → DNS/CDN → Load Balancer → Stateless Web Tier → Cache/Queue → Sharded DB: নিচের ইন্টারেক্টিভ আর্কিটেকচার লেয়ার ভিজুয়ালাইজারে প্রতিটি স্তরের দায়িত্ব ও ট্রাফিক প্রবাহ দেখে নাও।",
      "Explore how traffic flows through Client → DNS/CDN → Load Balancer → Stateless Web Tier → Cache/Queue → Sharded DB in the interactive architecture layers visualizer below.",
    ),
    codeExample: {
      title: t(
        "Back-of-the-Envelope ক্যাপাসিটি, স্টোরেজ ও Availability SLA এস্টিমেটর (C17, Rust, C#)",
        "Back-of-the-Envelope Capacity, Storage & Availability SLA Estimator in C17, Rust & C#",
      ),
      description: t(
        "Alex Xu Ch 2 (pp. 38–39)-এর Twitter অনুমানের আদলে একটি প্রোগ্রামেটিক ক্যাপাসিটি এস্টিমেটর: MAU/DAU থেকে Average & Peak QPS, দৈনিক/৫-বছরের মিডিয়া স্টোরেজ (TB/PB), শার্ড সংখ্যা এবং ৯৯% থেকে ৯৯.৯৯৯% SLA-র বার্ষিক ডাউনটাইম বাজেট হিসাব করে।",
        "Programmatic capacity estimator modeled after Alex Xu Ch 2 (pp. 38–39): computes DAU, Average & Peak QPS, daily and 5-year media storage (TB/PB), shard count, and annual downtime budgets from 99% to 99.999%.",
      ),
      c: {
        code: `#include <stdio.h>
#include <math.h>

typedef struct {
    double mau;
    double dau_ratio;
    double posts_per_user_day;
    double media_ratio;
    double avg_media_mb;
    double peak_factor;
    int retention_years;
} WorkloadSpec;

static void estimate_capacity(const WorkloadSpec *w) {
    const double secs_per_day = 86400.0;
    double dau = w->mau * w->dau_ratio;
    double daily_posts = dau * w->posts_per_user_day;
    double avg_qps = daily_posts / secs_per_day;
    double peak_qps = avg_qps * w->peak_factor;

    double daily_media_tb = (daily_posts * w->media_ratio * w->avg_media_mb) / 1e6;
    double total_pb = (daily_media_tb * 365.0 * w->retention_years) / 1e3;
    int shards_needed = (int)ceil((total_pb * 1000.0) / 10.0); // 10 TB per shard

    printf("DAU=%.0fM | Avg QPS=%.0f | Peak QPS=%.0f\\n",
           dau / 1e6, avg_qps, peak_qps);
    printf("Media=%.1f TB/day | %d-yr Storage=%.1f PB | Est Shards(10TB)=%d\\n",
           daily_media_tb, w->retention_years, total_pb, shards_needed);
}

int main(void) {
    // Alex Xu Ch 2 (p. 39) Twitter estimation example
    WorkloadSpec twitter = {
        .mau = 300e6, .dau_ratio = 0.50, .posts_per_user_day = 2.0,
        .media_ratio = 0.10, .avg_media_mb = 1.0,
        .peak_factor = 2.0, .retention_years = 5
    };
    estimate_capacity(&twitter);

    double slas[] = {99.0, 99.9, 99.99, 99.999};
    for (int i = 0; i < 4; i++) {
        double down_min = 365.25 * 24.0 * 60.0 * (1.0 - slas[i] / 100.0);
        printf("SLA %6.3f%% -> Downtime budget: %8.2f min/year\\n", slas[i], down_min);
    }
    return 0;
}`,
        note: t(
          "ইন্টারভিউতে ১ সেকেন্ডে `10^6 MB = 1 TB` আর `10^3 TB = 1 PB` ধরে রাউন্ডিং করলে ক্যালকুলেশন দ্রুত ও নির্ভুল থাকে।",
          "Using decimal rounding (`10^6 MB = 1 TB`, `10^3 TB = 1 PB`) keeps whiteboard math fast and error-free.",
        ),
        runCmd: "gcc -O2 -Wall -Wextra -std=c17 capacity_est.c -lm -o capacity_est && ./capacity_est",
      },
      rust: {
        code: `struct WorkloadSpec {
    mau: f64,
    dau_ratio: f64,
    posts_per_user_day: f64,
    media_ratio: f64,
    avg_media_mb: f64,
    peak_factor: f64,
    retention_years: u32,
}

fn estimate_capacity(w: &WorkloadSpec) {
    let dau = w.mau * w.dau_ratio;
    let daily_posts = dau * w.posts_per_user_day;
    let avg_qps = daily_posts / 86_400.0;
    let peak_qps = avg_qps * w.peak_factor;

    let daily_media_tb = (daily_posts * w.media_ratio * w.avg_media_mb) / 1e6;
    let total_pb = (daily_media_tb * 365.0 * w.retention_years as f64) / 1e3;
    let shards = ((total_pb * 1000.0) / 10.0).ceil() as u64;

    println!("DAU={:.0}M | Avg QPS={:.0} | Peak QPS={:.0}", dau / 1e6, avg_qps, peak_qps);
    println!(
        "Media={:.1} TB/day | {}-yr Storage={:.1} PB | Est Shards(10TB)={}",
        daily_media_tb, w.retention_years, total_pb, shards
    );
}

fn main() {
    let twitter = WorkloadSpec {
        mau: 300e6, dau_ratio: 0.50, posts_per_user_day: 2.0,
        media_ratio: 0.10, avg_media_mb: 1.0, peak_factor: 2.0, retention_years: 5,
    };
    estimate_capacity(&twitter);

    for sla in [99.0_f64, 99.9, 99.99, 99.999] {
        let down_min = 365.25 * 24.0 * 60.0 * (1.0 - sla / 100.0);
        println!("SLA {:6.3}% -> Downtime budget: {:8.2} min/year", sla, down_min);
    }
}`,
        note: t(
          "Alex Xu Ch 2 অনুযায়ী মিডিয়া স্টোরেজ 30 TB/day ও ৫ বছরে ~55 PB বের হয় — যা দেখায় কেন মিডিয়া ফাইল RDBMS-এ নয়, S3/Blob + CDN-এ রাখতে হয়।",
          "Matches Alex Xu Ch 2: 30 TB/day and ~55 PB over 5 years—immediately proving why media belongs in S3/Blob + CDN, never inside an RDBMS.",
        ),
        runCmd: "rustc -O capacity_est.rs -o capacity_est && ./capacity_est",
      },
      csharp: {
        code: `using System;

record WorkloadSpec(
    double Mau, double DauRatio, double PostsPerUserDay,
    double MediaRatio, double AvgMediaMb, double PeakFactor, int RetentionYears);

class CapacityEstimator
{
    static void Estimate(WorkloadSpec w)
    {
        double dau = w.Mau * w.DauRatio;
        double dailyPosts = dau * w.PostsPerUserDay;
        double avgQps = dailyPosts / 86_400.0;
        double peakQps = avgQps * w.PeakFactor;

        double dailyMediaTb = (dailyPosts * w.MediaRatio * w.AvgMediaMb) / 1e6;
        double totalPb = (dailyMediaTb * 365.0 * w.RetentionYears) / 1e3;
        long shards = (long)Math.Ceiling((totalPb * 1000.0) / 10.0);

        Console.WriteLine($"DAU={dau / 1e6:F0}M | Avg QPS={avgQps:F0} | Peak QPS={peakQps:F0}");
        Console.WriteLine($"Media={dailyMediaTb:F1} TB/day | {w.RetentionYears}-yr={totalPb:F1} PB | Shards(10TB)={shards}");
    }

    static void Main()
    {
        Estimate(new WorkloadSpec(300e6, 0.50, 2.0, 0.10, 1.0, 2.0, 5));

        foreach (double sla in new[] { 99.0, 99.9, 99.99, 99.999 })
        {
            double downMin = 365.25 * 24.0 * 60.0 * (1.0 - sla / 100.0);
            Console.WriteLine($"SLA {sla,6:F3}% -> Downtime budget: {downMin,8:F2} min/year");
        }
    }
}`,
        note: t(
          "প্রোডাকশন আর্কিটেকচার রিভিউতে এমন ছোট স্ক্রিপ্ট চালিয়ে ধরে নেওয়া অ্যাসাম্পশন (DAU, Peak Factor, SLA) ভেরিফাই করা খুবই কার্যকর।",
          "Running a compact capacity estimator during design reviews quickly sanity-checks DAU, peak multipliers, and SLA downtime budgets.",
        ),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: t("Stateless Web Tier + Redundancy = ইলাস্টিক স্কেলিং", "Stateless Web Tier + Redundancy = Elastic Scaling"),
        detail: t(
          "ওয়েব সার্ভার থেকে সেশন স্টেট সরিয়ে শেয়ার্ড Redis/NoSQL-এ নিলে Sticky Sessions লাগে না এবং অটো-স্কেলিং ও ফেইলওভার সম্পূর্ণ ঝামেলামুক্ত হয়।",
          "Moving session state out of web servers into shared Redis/NoSQL eliminates sticky sessions and unlocks seamless auto-scaling and failover.",
        ),
      },
      {
        title: t("Cache, CDN ও Message Queue আলাদা তিনটি বোতলনেক কাটায়", "Cache, CDN & Message Queue Solve Distinct Bottlenecks"),
        detail: t(
          "Cache ডেটাবেসের রিড লোড কমায়, CDN ইউজারের কাছ থেকে স্ট্যাটিক অ্যাসেট দিয়ে লেটেন্সি কমায়, আর Message Queue ভারী অ্যাসিঙ্ক কাজ ডিকাপল করে স্পাইক সামলায়।",
          "Caches absorb DB read load, CDNs cut latency on static assets at the edge, and message queues decouple slow async jobs to buffer traffic spikes.",
        ),
      },
      {
        title: t("Sharding সহজ নয়: Resharding, Hotspots ও Cross-Shard Joins", "Sharding Has Real Costs: Resharding, Hotspots & Joins"),
        detail: t(
          "সঠিক sharding key না বাছলে একটি শার্ড গরম (Celebrity/Hotspot) হয়ে যায়, আর শার্ড বাড়াতে হলে Consistent Hashing ও Cross-shard join এড়াতে Denormalization লাগে।",
          "A poor sharding key creates celebrity hotspots; growing clusters need consistent hashing to minimize resharding, and denormalization to avoid cross-shard joins.",
        ),
      },
      {
        title: t("৪-ধাপের ইন্টারভিউ ফ্রেমওয়ার্ক: আগে প্রশ্ন করো, তারপর আঁকো", "4-Step Interview Framework: Clarify First, Then Architect"),
        detail: t(
          "স্কোপ না বুঝেই সমাধানে ঝাঁপিয়ে পড়া (Don't be like Jimmy) ও অপ্রয়োজনীয় Over-engineering ইন্টারভিউয়ের সবচেয়ে বড় রেড ফ্ল্যাগ। ইউনিট ও অ্যাসাম্পশন লিখে দ্রুত রাউন্ড ম্যাথ করো।",
          "Jumping into design without clarifying scope ('Don't be like Jimmy') and over-engineering are top red flags. State assumptions, label units, and round boldly.",
        ),
      },
    ],
    tradeoffs: [
      {
        label: t("Stateless Web Service ও Concurrency", "Stateless Web Service & Concurrency"),
        c: t("সর্বোচ্চ থ্রুপুট ও ক্ষুদ্র মেমরি ফুটপ্রিন্ট (`nginx`/`envoy` স্টাইল), কিন্তু HTTP/TLS/Auth প্লাম্বিং ভারী।", "Peak throughput and tiny memory footprint (`nginx`/`envoy` style), but heavy manual HTTP/TLS plumbing."),
        rust: t("`axum`/`actix-web` + `tokio` দিয়ে মেমরি-সেফ হাই-কনকারেন্সি ও জিরো-GC পিক লেটেন্সি।", "Memory-safe high concurrency with `axum`/`actix-web` + `tokio` and zero GC pause spikes."),
        csharp: t("ASP.NET Core Kestrel অত্যন্ত দ্রুত, বিল্ট-ইন DI, Distributed Cache ও OpenTelemetry সাপোর্টসহ ডেভেলপার স্পিড সেরা।", "ASP.NET Core Kestrel is ultra-fast with first-class DI, distributed caching, and OpenTelemetry productivity."),
      },
      {
        label: t("Message Queue কনজিউমার ওয়ার্কার", "Message Queue Consumer Workers"),
        c: t("লো-লেভেল `librdkafka` ইন্টিগ্রেশন, জটিল এরর রিকভারি ও মেমরি ম্যানেজমেন্ট হাতে করতে হয়।", "Low-level `librdkafka` integration; manual error recovery and memory lifecycle management."),
        rust: t("স্ট্রং টাইপড চ্যানেল, ব্যাকপ্রেশার ও নিরাপদ অ্যাসিঙ্ক শাটডাউন — ডেটা রেস অসম্ভব।", "Strongly typed channels, clean backpressure, and fearless async worker shutdown without data races."),
        csharp: t("`BackgroundService` + `MassTransit` / Azure Service Bus / Kafka দিয়ে রিট্রাই ও ডেড-লেটার কিউ সহজেই মেলে।", "`BackgroundService` with `MassTransit`, Service Bus, or Kafka gives turnkey retries and dead-letter queues."),
      },
    ],
    quiz: [
      {
        id: "sd1-q1",
        question: t(
          "ওয়েব টিয়ারকে Stateful (Sticky Sessions) থেকে Stateless আর্কিটেকচারে নেওয়ার সবচেয়ে বড় সুবিধা কী?",
          "What is the primary architectural advantage of moving from a stateful web tier (sticky sessions) to a stateless web tier?",
        ),
        options: [
          t("যেকোনো ওয়েব সার্ভার যেকোনো ইউজারের রিকোয়েস্ট সার্ভ করতে পারে, ফলে সার্ভার ফেইলওভার ও অটো-স্কেলিং সহজ ও নির্ভরযোগ্য হয়।", "Any web server can serve any user request via a shared session store, making failover and auto-scaling simple and robust."),
          t("এতে ডেটাবেস আর লোড ব্যালেন্সারের প্রয়োজন পুরোপুরি উঠে যায়।", "It completely eliminates the need for both databases and load balancers."),
          t("স্ট্যাটিক ইমেজ ও ভিডিও আর CDN-এ রাখতে হয় না।", "Static images and videos no longer need to be served from a CDN."),
          t("ক্লায়েন্টকে আর কোনো HTTP কুকি বা অথেনটিকেশন টোকেন পাঠাতে হয় না।", "Clients no longer need to send cookies or authentication tokens."),
        ],
        correctIndex: 0,
        explanation: t(
          "Alex Xu Ch 1 (pp. 20–22): সেশন ডেটা শেয়ার্ড Redis/NoSQL-এ সরালে কোনো নির্দিষ্ট ওয়েব সার্ভারের সাথে ইউজারকে বেঁধে (sticky) রাখতে হয় না — সার্ভার ডাউন হলে বা স্কেল আউট করলে ট্রাফিক নির্বিঘ্নে রুট হয়।",
          "Alex Xu Ch 1 (pp. 20–22): Externalizing session state into shared Redis/NoSQL removes sticky-session coupling so servers can be added, removed, or replaced seamlessly.",
        ),
      },
      {
        id: "sd1-q2",
        question: t(
          "Alex Xu Ch 1 অনুযায়ী, একটি রিলেশনাল ডেটাবেসকে হরাইজন্টালি শার্ড (`user_id % 4`) করলে কোন তিনটি নতুন জটিলতা তৈরি হয়?",
          "According to Alex Xu Ch 1, what three major complexities are introduced when horizontally sharding a relational database (e.g., `user_id % 4`)?",
        ),
        options: [
          t("DNS লুকআপ ব্যর্থতা, TLS হ্যান্ডশেক দেরি, এবং ব্রাউজার ক্যাশ মিস।", "DNS lookup failure, TLS handshake overhead, and browser cache misses."),
          t("CPU ক্লক ড্রিফট, গারবেজ কালেকশন পজ, এবং স্টিকি সেশন লস।", "CPU clock drift, garbage collection pauses, and sticky session loss."),
          t("Resharding data, Celebrity (Hotspot key) সমস্যা, এবং Cross-shard Joins ও Denormalization-এর প্রয়োজনীয়তা।", "Resharding data, the Celebrity (hotspot key) problem, and difficulty performing cross-shard joins (requiring denormalization)."),
          t("অবজেক্ট স্টোরেজে TTL শেষ হয়ে যাওয়া, CDN আউটেজ, এবং মেসেজ কিউ ডুপ্লিকেশন।", "Object storage TTL expiry, CDN outages, and message queue duplication."),
        ],
        correctIndex: 2,
        explanation: t(
          "Alex Xu Ch 1 (p. 30): শার্ডিং স্কেল দেয় ঠিকই, কিন্তু ডেটা বাড়লে Resharding (Consistent Hashing), সেলিব্রিটিদের কারণে Hotspot শার্ড এবং একাধিক শার্ডে JOIN করতে না পারার জটিলতা আনে।",
          "Alex Xu Ch 1 (p. 30): Sharding introduces resharding overhead, celebrity/hotspot shard overload, and broken cross-shard SQL joins that typically require denormalization.",
        ),
      },
      {
        id: "sd1-q3",
        question: t(
          "একটি CDN-এ কোনো স্ট্যাটিক ফাইলের (`logo.png`) TTL শেষ হওয়ার আগেই নতুন ভার্সন ইউজারদের কাছে পৌঁছে দেওয়ার সবচেয়ে ক্লিন ও প্রচলিত উপায় কোনটি?",
          "What is a clean, standard way to serve an updated static file (`logo.png`) through a CDN before its cached TTL expires?",
        ),
        options: [
          t("সমস্ত CDN এজ সার্ভার রিবুট করা।", "Reboot all geographically distributed CDN edge servers."),
          t("Object Versioning ব্যবহার করা (যেমন `logo.png?v=2` বা কন্টেন্ট হ্যাশ URL) অথবা CDN ভেন্ডরের Invalidation API কল করা।", "Use object versioning (e.g., `logo.png?v=2` or content-hashed filenames) or invoke the CDN vendor's invalidation API."),
          t("TTL শূন্য সেকেন্ড করে দেওয়া যাতে CDN কখনোই ক্যাশ না করে।", "Set TTL to 0 seconds so the CDN never caches any asset."),
          t("GeoDNS বন্ধ করে সব ট্রাফিক একটি সিঙ্গেল ডেটাসেন্টারে পাঠানো।", "Disable GeoDNS and route all traffic to a single datacenter."),
        ],
        correctIndex: 1,
        explanation: t(
          "Alex Xu Ch 1 (p. 18): CDN ফাইল ইনভ্যালিডেট করার দুটি উপায় — ভেন্ডরের Invalidation API অথবা Object Versioning (`image.png?v=2`), যা ব্রাউজার ও এজ ক্যাশ দুটোকেই তাৎক্ষণিক বাইপাস করে।",
          "Alex Xu Ch 1 (p. 18): CDN files are invalidated early either via vendor invalidation APIs or via object versioning (`image.png?v=2`), which busts both edge and browser caches immediately.",
        ),
      },
      {
        id: "sd1-q4",
        question: t(
          "একটি ক্লাউড সার্ভিস যদি `99.99%` (four nines) Availability SLA প্রতিশ্রুতি দেয়, তবে এক বছরে সর্বোচ্চ কতটুকু ডাউনটাইম অনুমোদিত?",
          "If a cloud service promises a `99.99%` (four nines) Availability SLA, roughly how much downtime per year is permitted?",
        ),
        options: [
          t("প্রায় 3.65 দিন", "About 3.65 days"),
          t("প্রায় 8.77 ঘণ্টা", "About 8.77 hours"),
          t("প্রায় 5.26 মিনিট", "About 5.26 minutes"),
          t("প্রায় 52.6 মিনিট", "About 52.6 minutes"),
        ],
        correctIndex: 3,
        explanation: t(
          "Alex Xu Ch 2 (p. 38): `99%` = 3.65 দিন/বছর, `99.9%` = 8.77 ঘণ্টা/বছর, `99.99%` = 52.6 মিনিট/বছর, আর `99.999%` = 5.26 মিনিট/বছর।",
          "Alex Xu Ch 2 (p. 38): `99%` = 3.65 days/yr, `99.9%` = 8.77 hours/yr, `99.99%` = 52.6 minutes/yr, and `99.999%` = 5.26 minutes/yr.",
        ),
      },
      {
        id: "sd1-q5",
        question: t(
          "Jeff Dean-এর Latency Numbers (Alex Xu Ch 2) বিশ্লেষণ করলে প্রোডাকশন সিস্টেম ডিজাইনের কোন সিদ্ধান্তটি সবচেয়ে যুক্তিযুক্ত?",
          "Analyzing Jeff Dean's Latency Numbers (Alex Xu Ch 2), which architectural takeaway is most accurate?",
        ),
        options: [
          t("RAM অ্যাক্সেস ডিস্ক সিকের চেয়ে লক্ষ গুণ দ্রুত এবং নেটওয়ার্কের আগে সাধারণ কম্প্রেশন চালানো লাভজনক — তাই হট ডেটা মেমরিতে রাখো ও ডিস্ক সিক এড়াও।", "RAM is orders of magnitude faster than disk seeks and fast compression is cheap—so keep hot data in memory, avoid disk seeks, and compress payloads over WAN."),
          t("ডিস্ক সিক ও L1 ক্যাশ রেফারেন্সের লেটেন্সি প্রায় সমান, তাই ক্যাশ লেয়ার অপ্রয়োজনীয়।", "Disk seeks and L1 cache hits have similar latency, making caching unnecessary."),
          t("দুটি মহাদেশের ডেটাসেন্টারের মধ্যে রাউন্ড-ট্রিপ লেটেন্সি মাত্র কয়েক ন্যানোসেকেন্ড।", "Cross-continent datacenter round trips take only a few nanoseconds."),
          t("কম্প্রেশন সবসময় ইন্টারনেটে আনকম্প্রেসড ডেটা পাঠানোর চেয়ে ধীর।", "Compressing data is always slower than sending uncompressed bytes over the internet."),
        ],
        correctIndex: 0,
        explanation: t(
          "Alex Xu Ch 2 (p. 37): RAM (~100ns) ডিস্ক সিকের (~10ms) চেয়ে বহুগুণ দ্রুত, সিম্পল কম্প্রেশন খুব দ্রুত, আর দুই রিজিয়নের মধ্যে প্যাকেট পাঠানো ব্যয়বহুল (~150ms)।",
          "Alex Xu Ch 2 (p. 37): Memory is fast while disk seeks are slow, simple compression is very fast relative to WAN transit, and cross-region hops are costly (~150ms).",
        ),
      },
      {
        id: "sd1-q6",
        question: t(
          "Alex Xu Ch 3-এর ৪-ধাপের সিস্টেম ডিজাইন ইন্টারভিউ ফ্রেমওয়ার্কে Step 1-এ ('Don't be like Jimmy') সবচেয়ে গুরুত্বপূর্ণ কাজ কী?",
          "In Alex Xu Ch 3's 4-step System Design Interview framework, what is the core goal of Step 1 ('Don't be like Jimmy')?",
        ),
        options: [
          t("প্রথম ২ মিনিটেই ডেটাবেস স্কিমা আর মাইক্রোসার্ভিস কোড লিখে ফেলা।", "Write complete database schemas and microservice code in the first 2 minutes."),
          t("ইন্টারভিউয়ারের সাথে কথা না বলে নীরবে হোয়াইটবোর্ডে চূড়ান্ত ডায়াগ্রাম আঁকা।", "Silently draw the final architecture diagram without asking questions."),
          t("থামো, গভীরভাবে ভাবো এবং ফিচার স্কোপ, ট্রাফিক স্কেল ও অ্যাসাম্পশন পরিষ্কার করতে প্রশ্ন করো — আগে সমাধান দিও না।", "Slow down, ask clarifying questions to nail down features, scale, and assumptions—never jump straight into a solution."),
          t("সরাসরি EdgeRank-এর মতো লো-লেভেল র‍্যাঙ্কিং অ্যালগরিদম ব্যাখ্যা করা।", "Immediately dive into low-level ranking algorithms like Facebook EdgeRank."),
        ],
        correctIndex: 2,
        explanation: t(
          "Alex Xu Ch 3 (pp. 43–44, 50): সিস্টেম ডিজাইন ইন্টারভিউ ট্রিভিয়া কনটেস্ট নয়। শুরুতে ৩–১০ মিনিট প্রশ্ন করে স্কোপ ও অ্যাসাম্পশন পরিষ্কার না করলে ভুল সিস্টেম ডিজাইন হয়ে যাবে।",
          "Alex Xu Ch 3 (pp. 43–44, 50): System design interviews aren't trivia contests. Spending 3–10 minutes clarifying scope and assumptions prevents designing the wrong system.",
        ),
      },
    ],
    furtherReading: [
      {
        title: "System Design Interview – An Insider's Guide (Vol. 1 / 2nd Ed.)",
        author: "Alex Xu",
        section: t(
          "Ch 1: Scale From Zero to Millions (PDF pp. 5–33), Ch 2: Back-of-the-Envelope Estimation (PDF pp. 34–41), Ch 3: Interview Framework (PDF pp. 42–50)",
          "Ch 1: Scale From Zero to Millions (PDF pp. 5–33), Ch 2: Back-of-the-Envelope Estimation (PDF pp. 34–41), Ch 3: Interview Framework (PDF pp. 42–50)",
        ),
      },
      {
        title: "Scaling Memcache at Facebook (NSDI '13)",
        author: "Rajesh Nishtala et al.",
        section: t(
          "Look-aside caching, lease tokens, and multi-region invalidation",
          "Look-aside caching, lease tokens, and multi-region invalidation",
        ),
      },
    ],
    deepChapter: {
      primer: {
        title: t("টার্মিনোলজি প্রাইমার: স্কেলিং আর্কিটেকচারের ৬টি মূল স্তম্ভ", "Terminology Primer: 6 Pillars of Scaling Architecture"),
        intro: t(
          "এই ৬টি টার্ম তোমার ডিজাইন ডায়াগ্রামের প্রতিটি বক্সের পেছনের যুক্তি স্পষ্ট করবে।",
          "These 6 terms explain the 'why' behind every box on a scalable architecture diagram.",
        ),
        terms: [
          {
            term: "SPOF (Single Point of Failure)",
            meaning: t(
              "সিস্টেমের এমন কোনো একক অংশ যা নষ্ট হলে পুরো সার্ভিস বন্ধ হয়ে যায় (যেমন সিঙ্গেল ওয়েব সার্ভার বা সিঙ্গেল ক্যাশ নোড)।",
              "Any single component whose failure halts the entire system (e.g., a lone web server or cache node).",
            ),
          },
          {
            term: "Stateless Web Tier",
            meaning: t(
              "ওয়েব সার্ভার নিজের RAM-এ কোনো ইউজার সেশন রাখে না; শেয়ার্ড Redis/NoSQL থেকে স্টেট পড়ে নেয়।",
              "Web servers hold zero per-user session state locally, fetching shared state from Redis/NoSQL instead.",
            ),
          },
          {
            term: "GeoDNS",
            meaning: t(
              "ইউজারের ভৌগোলিক অবস্থান অনুযায়ী ডোমেইন নেমকে সবচেয়ে কাছের ডেটাসেন্টারের IP-তে রিজলভ করার DNS সার্ভিস।",
              "DNS routing that resolves a domain to the IP address of the datacenter geographically closest to the user.",
            ),
          },
          {
            term: "Sharding Key (Partition Key)",
            meaning: t(
              "ডেটাবেসের যে কলাম (যেমন `user_id`) দেখে ঠিক হয় কোন রো কোন শার্ডে বসবে — এর ডিস্ট্রিবিউশন সমান হওয়া জরুরি।",
              "The column(s) determining which shard owns a row—must distribute load evenly to avoid hotspots.",
            ),
          },
          {
            term: "Read-Through / Cache-Aside",
            meaning: t(
              "সার্ভার আগে ক্যাশ চেক করে; মিস হলে DB থেকে পড়ে ক্যাশে বসিয়ে ক্লায়েন্টকে ফেরত দেয়।",
              "Check cache first; on a miss, read from the DB, populate the cache with a TTL, and return to the client.",
            ),
          },
          {
            term: "Availability Nines",
            meaning: t(
              "SLA আপটাইম মাপার স্কেল: `99.9%` = 8.77h/yr, `99.99%` = 52.6m/yr, `99.999%` = 5.26m/yr ডাউনটাইম।",
              "SLA uptime scale: `99.9%` = 8.77h/yr, `99.99%` = 52.6m/yr, `99.999%` = 5.26m/yr downtime.",
            ),
          },
        ],
      },
      naiveExample: {
        heading: t("নাঈভ চেষ্টা: ওয়েব সার্ভারের লোকাল RAM-এ ইউজার সেশন রাখা (Stateful Tier)", "Naive Approach: Storing User Sessions in Local Web Server RAM"),
        intro: t(
          "একটি টিম লোড ব্যালেন্সারের পেছনে ২টি ওয়েব সার্ভার বসাল, কিন্তু লগইন সেশন রাখল প্রতিটি সার্ভারের লোকাল ডিকশনারিতে। পরের রিকোয়েস্ট রাউন্ড-রবিনে অন্য সার্ভারে যেতেই ইউজার লগআউট হয়ে গেল!",
          "A team placed two web servers behind a load balancer but kept login sessions in each server's local dictionary. The moment round-robin routed the next request to Server 2, the user got logged out!",
        ),
        lang: "csharp",
        code: `// BAD: Stateful web server — local memory breaks horizontal scaling!
var localSessions = new Dictionary<string, string>();
app.MapPost("/login", (string user) => {
    var sid = Guid.NewGuid().ToString();
    localSessions[sid] = user; // Stored ONLY on Server 1!
    return sid;
});
app.MapGet("/profile", (string sid) =>
    localSessions.TryGetValue(sid, out var u) ? Results.Ok(u) : Results.Unauthorized());`,
        output: `POST /login   -> Server 1 -> sid="a91f..." (saved in Server 1 RAM)
GET  /profile -> Server 2 -> 401 Unauthorized! (Server 2 has no idea!)`,
        whyItFailed: [
          t("রাউন্ড-রবিন LB রিকোয়েস্টকে Server 2-এ পাঠালে সেশন পাওয়া যায় না।", "Round-robin routing hits Server 2, which doesn't have Server 1's RAM."),
          t("Sticky Sessions বসালেও Server 1 ক্র্যাশ করলে বা অটো-স্কেল ইন হলে সব ইউজারের সেশন হারিয়ে যায়।", "Even with sticky sessions, crashing or scaling down Server 1 drops all pinned users' sessions."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: Shared Session Store দিয়ে Stateless Web Tier বানানো", "Step 1: Externalize Sessions to Build a Stateless Web Tier"),
          explain: t(
            "সেশন স্টেট শেয়ার্ড Redis বা NoSQL-এ সরালে যেকোনো ওয়েব সার্ভার যেকোনো রিকোয়েস্ট হ্যান্ডল করতে পারে — অটো-স্কেলিং হয়ে যায় নিমেষে।",
            "Moving session state to shared Redis/NoSQL lets any web server handle any request, unlocking effortless auto-scaling.",
          ),
          lang: "csharp",
          code: `app.MapGet("/profile", async (string sid, IDistributedCache redis) => {
    var user = await redis.GetStringAsync($"sess:{sid}");
    return user is not null ? Results.Ok(user) : Results.Unauthorized();
});`,
          output: `POST /login   -> Server 1 -> writes sess:a91f to Redis (TTL 30m)
GET  /profile -> Server 2 -> reads  sess:a91f from Redis -> 200 OK!`,
          breakdown: [
            t("ওয়েব সার্ভারের নিজস্ব কোনো স্টেট নেই, তাই ক্র্যাশ করলে নতুন নোড বসালেই কাজ চলে।", "Web servers hold zero state, so replacing a crashed instance loses no sessions."),
            t("Redis-কে মাল্টি-নোড ক্লাস্টার হিসেবে চালালে সেটিও SPOF থাকে না।", "Running Redis as a replicated cluster prevents the session store itself from becoming a SPOF."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: Cache-Aside প্যাটার্ন + সঠিক TTL", "Step 2: Cache-Aside Pattern with Sane TTL"),
          explain: t(
            "রিড-হেভি ডেটা আগে ক্যাশে খুঁজো; মিস হলে DB থেকে এনে নির্দিষ্ট TTL-সহ ক্যাশে বসাও যাতে মেমরি উপচে না পড়ে এবং ডেটা চিরকাল stale না থাকে।",
            "Check cache first for read-heavy data; on miss, load from DB and cache with a balanced TTL so memory stays bounded and staleness stays capped.",
          ),
          lang: "rust",
          code: `fn get_user_profile(uid: u64, cache: &mut Cache, db: &Db) -> Profile {
    if let Some(hit) = cache.get(uid) {
        return hit; // Sub-millisecond RAM hit!
    }
    let fresh = db.query_read_replica(uid);
    cache.set_with_ttl(uid, fresh.clone(), 300); // 5 min TTL
    fresh
}`,
          output: `Request 1 (miss): DB read replica (8ms) -> cached for 300s
Request 2..999 (hit): RAM cache (0.3ms) -> DB load cut by 99.9%!`,
          breakdown: [
            t("খুব ছোট TTL দিলে DB বারবার হিট হয়; খুব বড় TTL দিলে ডেটা stale থাকে (Ch 1, p. 15)।", "Too short a TTL causes frequent DB reloads; too long risks stale reads (Ch 1, p. 15)."),
            t("রিড রেপ্লিকা থেকে ক্যাশ পপুলেট করলে মাস্টার DB-র ওপর চাপ পড়ে না।", "Populating from a read replica shields the primary write master."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: Message Queue দিয়ে ভারী কাজ ডিকাপল করা", "Step 3: Decouple Heavy Tasks with a Message Queue"),
          explain: t(
            "ছবি রিসাইজ/ক্রপ বা PDF জেনারেশনের মতো ধীর কাজ HTTP রিকোয়েস্টের ভেতর না করে কিউতে পুশ করো; ওয়ার্কার পুল স্বাধীনভাবে স্কেল করবে।",
            "Push slow work like image cropping onto a durable queue instead of blocking HTTP threads; scale worker pools independently by queue depth.",
          ),
          lang: "c",
          code: `// Web server enqueues job in <1ms and returns 202 Accepted
int enqueue_photo_job(Queue *q, uint64_t photo_id, const char *op) {
    Job j = { .photo_id = photo_id, .op = op };
    return queue_push_durable(q, &j); // Workers scale when queue_len spikes!
}`,
          output: `HTTP POST /photos/crop -> 202 Accepted (2ms)
Queue depth jumps to 12,000 -> Autoscale workers 4 -> 24 -> drained cleanly!`,
          breakdown: [
            t("Consumer সাময়িক ডাউন থাকলেও Producer মেসেজ কিউতে রাখতে পারে (Ch 1, p. 25)।", "Producers keep accepting traffic even while consumers restart (Ch 1, p. 25)."),
            t("কিউ ডেপথ মনিটর করে ওয়ার্কার অটো-স্কেল করা সহজ।", "Queue depth becomes a clean autoscaling signal for worker pods."),
          ],
        },
        {
          stepTitle: t("ধাপ ৪: ডেটা টিয়ার শার্ডিং ও রাউটিং", "Step 4: Route Queries by Sharding Key"),
          explain: t(
            "একটি মাস্টার DB আর কুলাতে না পারলে `user_id` দিয়ে শার্ডে ভাগ করো, তবে সেলিব্রিটি হটস্পট এড়াতে ডেডিকেটেড শার্ড বা কনসিস্টেন্ট হ্যাশিং প্ল্যান রাখো।",
            "When one DB hits ceiling, partition rows across shards by a balanced sharding key, planning consistent hashing and hotspot isolation ahead of time.",
          ),
          lang: "rust",
          code: `fn pick_shard(user_id: u64, num_shards: u64, is_celebrity: bool) -> String {
    if is_celebrity {
        return format!("shard-celebrity-{}", user_id % 8); // Dedicated pool!
    }
    format!("shard-{}", user_id % num_shards)
}`,
          output: `user_id=42 (regular) -> shard-2
user_id=999 (celebrity) -> shard-celebrity-7 (isolated from regular users!)`,
          breakdown: [
            t("সেলিব্রিটিদের আলাদা শার্ডে রাখলে সাধারণ ইউজারদের কোয়েরি স্লো হয় না (Ch 1, p. 30)।", "Isolating celebrity keys prevents hotspot traffic from starving regular tenants (Ch 1, p. 30)."),
            t("মডুলো `% N` বদলালে প্রায় সব কী মুভ হয় — তাই পরের অধ্যায়ে Consistent Hashing লাগবে!", "Changing modulo `% N` remaps most keys—motivation for Consistent Hashing in the next chapter!"),
          ],
        },
      ],
      symbolWarning: {
        title: t("সতর্কতা: ব্যাক-অফ-দ্য-এনভেলপ ও স্কেলিংয়ের সাধারণ বিভ্রান্তি", "Watch Out: Common Back-of-the-Envelope & Scaling Pitfalls"),
        items: [
          {
            symbol: "1 day = 86,400s ≈ 10^5s",
            context: t("দ্রুত QPS রাউন্ডিং (Ch 2, p. 40)", "Fast QPS Rounding (Ch 2, p. 40)"),
            meaning: t(
              "রাফ হিসাবের সময় `86,400`-কে `100,000` ধরা যায়, কিন্তু `150M × 2 / 86,400 ≈ 3,500` বনাম `3,000` — ইন্টারভিউয়ারকে জানিয়ে রাউন্ড করো!",
              "Approximating `86,400` as `100,000` speeds up mental math, just state your rounding aloud to the interviewer!",
            ),
          },
          {
            symbol: "MB vs Mb (Byte vs bit)",
            context: t("স্টোরেজ বনাম ব্যান্ডউইথ ইউনিট", "Storage vs Bandwidth Units"),
            meaning: t(
              "স্টোরেজ মাপা হয় **Bytes (MB/GB/TB)**-এ, আর নেটওয়ার্ক ব্যান্ডউইথ প্রায়ই **bits/sec (Mbps/Gbps)**-এ (`1 Byte = 8 bits`) — ইউনিট না লিখলে ৮× ভুল হবে!",
              "Storage uses **Bytes (MB/GB/TB)** while network links often use **bits/sec (Mbps/Gbps)** (`1 B = 8 b`)—always label units to avoid an 8x error!",
            ),
          },
        ],
      },
      expressionInspector: [
        {
          expr: "2^10 / 2^20 / 2^30 / 2^40 / 2^50",
          type: "Powers of 2 (Alex Xu Ch 2, Table 2-1)",
          value: "1 KB / 1 MB / 1 GB / 1 TB / 1 PB",
          explanation: t(
            "প্রতি `2^10` গুণনে ইউনিট এক ধাপ উপরে ওঠে — স্টোরেজ ও মেমরি হিসাবের মৌলিক মই।",
            "Every `2^10` jump steps up one storage magnitude—the fundamental ladder for capacity estimation.",
          ),
        },
        {
          expr: "150M * 2 * 0.10 * 1 MB * 365 * 5",
          type: "5-Year Media Storage (Ch 2, p. 39)",
          value: "~54.75 PB (~55 PB)",
          explanation: t(
            "দৈনিক 30 TB মিডিয়া ৫ বছরে ~55 PB হয় — প্রমাণ করে মিডিয়া Blob Storage + CDN-এ রাখতেই হবে।",
            "30 TB/day of media compounds to ~55 PB in 5 years—immediately justifying object storage + CDN.",
          ),
        },
      ],
      traps: [
        {
          title: t("ফাঁদ ১: প্রাইভেট IP-র বদলে ওয়েব সার্ভার পাবলিক ইন্টারনেটে এক্সপোজ করা", "Trap 1: Exposing Web Servers Directly on Public IPs Behind LB"),
          severity: "security",
          lang: "c",
          incorrectCode: `// BAD: Load balancer talks to public IPs; web tier open to direct internet bypass
const char *backends[] = { "15.125.23.215", "15.125.23.216" }; // Public IPs!`,
          errorOutput: `Attackers bypass LB rate limits & WAF by hitting 15.125.23.215 directly!`,
          correctCode: `// GOOD: LB terminates public traffic; backends listen only on RFC1918 private VPC IPs
const char *backends[] = { "10.0.1.15", "10.0.1.16" }; // Private subnet only`,
          explanation: t(
            "Alex Xu Ch 1 (pp. 10–11): নিরাপত্তার জন্য Load Balancer-এর পেছনের ওয়েব সার্ভারগুলো কেবল Private IP-তে কমিউনিকেট করবে; পাবলিক ইন্টারনেট থেকে সরাসরি রিচেবল থাকবে না।",
            "Alex Xu Ch 1 (pp. 10–11): For security, load balancers communicate with web servers over private IPs unreachable from the public internet.",
          ),
        },
        {
          title: t("ফাঁদ ২: ক্যাশে কোনো Expiration/Eviction পলিসি না রাখা", "Trap 2: Caching Without Expiration (TTL) or Eviction Policy"),
          severity: "perf",
          lang: "rust",
          incorrectCode: `// BAD: Unbounded HashMap cache — grows forever until OOM crash!
cache.insert(key, payload); // No TTL, no LRU cap!`,
          errorOutput: `OOMKiller terminated cache-node-01 -> cache stampede hits DB -> site down!`,
          correctCode: `// GOOD: Bounded LRU capacity + TTL jitter to prevent synchronized stampedes
cache.put_lru_with_ttl(key, payload, 300 + jitter_secs(0..30));`,
          explanation: t(
            "Alex Xu Ch 1 (pp. 15–16): TTL ছাড়া ডেটা চিরকাল RAM দখল করে থাকে আর stale হয়ে যায়; আর LRU/LFU eviction ছাড়া মেমরি ফুল হয়ে নোড ক্র্যাশ করে।",
            "Alex Xu Ch 1 (pp. 15–16): Without TTLs, cached data lives forever and goes stale; without LRU/LFU eviction, memory exhausts and triggers cascading DB overload.",
          ),
        },
        {
          title: t("ফাঁদ ৩: প্রথম দিনেই Over-Engineering (ইন্টারভিউ রেড ফ্ল্যাগ)", "Trap 3: Over-Engineering Without Clarifying Requirements"),
          severity: "perf",
          lang: "csharp",
          incorrectCode: `// Interviewer: "Design a blog for 5,000 internal employees."
// Candidate jumps straight to: Multi-region Active-Active Kafka + 64 DB shards!`,
          errorOutput: `Interviewer feedback: "Strong red flag — ignored 5k scale & over-engineered."`,
          correctCode: `// Step 1: Clarify DAU (5k), QPS (<50), Read/Write ratio ->
// Propose: LB + 2 Stateless Web Servers + Managed Postgres (1 Primary + 1 Standby) + CDN!`,
          explanation: t(
            "Alex Xu Ch 3 (pp. 42, 50): ৫,০০০ ইউজারের সিস্টেম আর ৫ কোটি ইউজারের সিস্টেম এক নয়। Over-engineering বাস্তবে বিশাল খরচ ও জটিলতা আনে — আগে স্কোপ ও নাম্বার বের করো।",
            "Alex Xu Ch 3 (pp. 42, 50): Designing for 5k users differs radically from 50M users. Always match architectural complexity to verified scale requirements.",
          ),
        },
      ],
      advancedDive: {
        heading: t("ডিপ ডাইভ: Multi-Data Center ফেইলওভার ও Master Promotion-এর বাস্তব জটিলতা", "Deep Dive: Multi-DC Failover & Real-World Master Promotion"),
        intro: t(
          "ডায়াগ্রামে 'Slave-কে Master প্রোমোট করো' বা 'অন্য DC-তে ফেইলওভার করো' বলা সহজ, কিন্তু প্রোডাকশনে দুটি গভীর চ্যালেঞ্জ সামলাতে হয় (Ch 1, pp. 13, 24)।",
          "Saying 'promote a slave' or 'fail over to DC2' sounds simple on a whiteboard, yet production brings two subtle realities (Ch 1, pp. 13, 24).",
        ),
        blocks: [
          {
            title: t("১. Async Replication Lag ও Data Recovery Scripts", "1. Async Replication Lag & Data Recovery Scripts"),
            body: t(
              "Master হঠাৎ মারা গেলে Slave-এ সাম্প্রতিক কয়েক মিলিসেকেন্ডের রাইট এখনো নাও পৌঁছাতে পারে। তাই প্রোমোট করার পর হারানো ডেটা রিকভারি স্ক্রিপ্ট বা অডিট লগ থেকে রিকনসাইল করতে হয়, আর অ্যাসিঙ্ক মাল্টি-রিজিয়ন রেপ্লিকেশনে (যেমন Netflix Active-Active) রিজিয়ন ফেইলওভারের সময় কনফ্লিক্ট রিজলিউশন ডিজাইন করতে হয়।",
              "When a master dies abruptly, a replica may lag by milliseconds of committed writes. Production failovers require reconciliation scripts and—in multi-DC active-active setups like Netflix—conflict-aware async replication.",
            ),
          },
          {
            title: t("২. ৪৫-মিনিট ইন্টারভিউ টাইম বাজেট (Ch 3, p. 50)", "2. The 45-Minute Interview Time Budget (Ch 3, p. 50)"),
            body: t(
              "সময় বাঁচাতে এই চার্ট মনে রাখো: **Step 1 (Scope & Assumptions): 3–10 min** → **Step 2 (High-Level Blueprint + Rough Math): 10–15 min** → **Step 3 (Deep Dive on 2–3 Core Bottlenecks): 10–25 min** → **Step 4 (Bottlenecks, Error Cases, Monitoring, Next 10x Curve): 3–5 min**। কখনোই বলো না 'আমার ডিজাইন পারফেক্ট'!",
              "Budget a 45-minute session deliberately: **Step 1 (Scope): 3–10 min** → **Step 2 (High-Level + Math): 10–15 min** → **Step 3 (Deep Dive on 2–3 bottlenecks): 10–25 min** → **Step 4 (Wrap-up, failure modes, monitoring, 10x scale): 3–5 min**. Never claim a design is 'perfect'!",
            ),
          },
        ],
        checklist: [
          t("প্রতিটি টিয়ারে (LB, Web, Cache, DB, Queue) কি SPOF দূর করার রিডানড্যান্সি আছে?", "Does every tier (LB, Web, Cache, DB, Queue) have redundancy to eliminate SPOFs?"),
          t("QPS, Peak QPS ও ৫-বছরের স্টোরেজ কি পরিষ্কার ইউনিটসহ (KB/MB/TB/PB) লেখা হয়েছে?", "Are QPS, Peak QPS, and 5-year storage written with explicit units (KB/MB/TB/PB)?"),
          t("ওয়েব টিয়ার কি সম্পূর্ণ Stateless এবং স্ট্যাটিক অ্যাসেট CDN-এ অফলোড করা আছে?", "Is the web tier completely stateless with static assets offloaded to a CDN?"),
        ],
      },
      practicePrompt: {
        title: t("প্র্যাকটিস চ্যালেঞ্জ: একটি ফটো-শেয়ারিং অ্যাপের QPS ও ব্যান্ডউইথ এস্টিমেটর", "Practice Challenge: Photo-Sharing App QPS & Bandwidth Estimator"),
        prompt: t(
          "ধরো একটি ফটো অ্যাপে `50M DAU`, প্রতি ইউজার দিনে গড়ে `1`টি ছবি আপলোড করে (গড় সাইজ `2 MB`) এবং `20`টি ছবি দেখে। একটি ফাংশন লেখো যা Upload QPS, View QPS, দৈনিক স্টোরেজ (TB) এবং CDN ইগ্রেস ব্যান্ডউইথ (Gbps) রিটার্ন করবে।",
          "Given a photo app with `50M DAU`, `1` upload/day (`2 MB` avg) and `20` views/day per user, write a function returning Upload QPS, View QPS, daily storage (TB), and CDN egress bandwidth (Gbps).",
        ),
        hint: t(
          "`1 Byte = 8 bits` মনে রেখো! তাই `Gbps = (View_QPS * 2 MB * 8) / 1000`।",
          "Remember `1 Byte = 8 bits`! So `Gbps = (View_QPS * 2 MB * 8) / 1000`.",
        ),
        lang: "rust",
        sampleSolution: `fn photo_app_math(dau: f64, uploads_day: f64, views_day: f64, avg_mb: f64) {
    let up_qps = (dau * uploads_day) / 86_400.0;
    let view_qps = (dau * views_day) / 86_400.0;
    let daily_tb = (dau * uploads_day * avg_mb) / 1e6;
    let egress_gbps = (view_qps * avg_mb * 8.0) / 1_000.0;
    println!("UpQPS={:.0} | ViewQPS={:.0} | Storage={:.0} TB/day | CDN={:.1} Gbps",
             up_qps, view_qps, daily_tb, egress_gbps);
}`,
      },
      nextBridge: {
        text: t(
          "স্কেলিংয়ের মূল ব্লক আর ব্যাক-অফ-দ্য-এনভেলপ ম্যাথ হাতের মুঠোয়! এবার পরের অধ্যায়ে আমরা তিনটি ক্লাসিক ইনফ্রাস্ট্রাকচার সিস্টেম ডিজাইন করব: Distributed Key-Value Store (Dynamo), 64-bit Twitter Snowflake ID Generator এবং URL Shortener (Base62 + 301/302)।",
          "With scaling fundamentals and back-of-the-envelope math mastered, let's design three foundational infrastructure systems next: a Dynamo-style Key-Value Store, 64-bit Twitter Snowflake IDs, and a URL Shortener (Base62 + 301/302).",
        ),
        nextSlug: "sysdesign-kv-store-unique-id-url",
        nextTitle: t(
          "Key-Value Store (Dynamo), 64-bit Snowflake ID ও URL Shortener (Alex Xu Ch 6–8)",
          "Key-Value Store (Dynamo), 64-bit Snowflake ID & URL Shortener (Alex Xu Ch 6–8)",
        ),
      },
    },
  },

  // =========================================================================
  // LESSON 611: sysdesign-kv-store-unique-id-url
  // =========================================================================
  {
    slug: "sysdesign-kv-store-unique-id-url",
    stageId: 5,
    order: 611,
    codeMode: "tri-lang",
    title: t(
      "ইনফ্রাস্ট্রাকচার কেস স্টাডি: Distributed Key-Value Store, 64-bit Snowflake ID ও URL Shortener",
      "Infrastructure Case Studies: Distributed Key-Value Store, 64-bit Snowflake ID & URL Shortener",
    ),
    shortTitle: t("KV Store, Snowflake ও TinyURL", "KV Store, Snowflake & TinyURL"),
    summary: t(
      "Alex Xu-এর Ch 6–8-এর তিনটি ক্লাসিক ইনফ্রাস্ট্রাকচার ডিজাইন একসাথে: Amazon Dynamo/Cassandra স্টাইলের ডিস্ট্রিবিউটেড KV স্টোর (CAP, Consistent Hashing, `W + R > N` Quorum, Vector Clocks, Gossip Protocol, Sloppy Quorum & Hinted Handoff, Merkle Trees, Commit Log + Memtable + SSTable), Twitter Snowflake-এর নিখুঁত 64-bit বিট লেআউট, এবং TinyURL ডিজাইন (Base62 বনাম Hash+Collision+Bloom Filter, 301 বনাম 302 রিডাইরেক্ট)।",
      "Three classic infrastructure designs from Alex Xu Ch 6–8: a Dynamo/Cassandra-style Distributed KV Store (CAP, Consistent Hashing, `W + R > N` Quorums, Vector Clocks, Gossip Protocol, Sloppy Quorum & Hinted Handoff, Merkle Trees, Commit Log + Memtable + SSTable), Twitter Snowflake's exact 64-bit layout, and URL Shortener (Base62 vs Hash+Collision+Bloom Filter, 301 vs 302 redirects).",
    ),
    readMinutes: 30,
    difficulty: "Advanced",
    prerequisites: ["sysdesign-scale-zero-to-millions", "consistent-hashing-ring"],
    whyItMatters: t(
      "বড় যেকোনো অ্যাপ্লিকেশন (Chat, Feed, Drive) বানানোর আগেই নিচে তিনটি ভিত্তি লাগে: ডেটা রাখার জন্য ডিস্ট্রিবিউটেড Key-Value স্টোর, প্রতিটি রেকর্ডকে টাইম-সর্টেবল ইউনিক নম্বর দেওয়ার জন্য Snowflake ID জেনারেটর, আর শর্ট অ্যালিয়াস ম্যাপিংয়ের জন্য Base62/Hashing। এই তিনটি প্যাটার্ন ইন্টারভিউ ও প্রোডাকশন সিস্টেমে বারবার ফিরে আসে।",
      "Every massive application (chat, feeds, cloud storage) rests on three core building blocks: a distributed key-value store, a time-sortable distributed ID generator, and collision-safe Base62/hashing primitives. Mastering these three cases unlocks dozens of follow-up system designs.",
    ),
    mentalModel: {
      heading: t(
        "Dynamo-স্টাইল KV স্টোর + 64-bit Snowflake বিট-প্যাকিং + Base62 TinyURL",
        "Dynamo-Style KV Store + 64-bit Snowflake Bit-Packing + Base62 TinyURL",
      ),
      paragraphs: [
        t(
          "**১. Distributed Key-Value Store — CAP, Consistent Hashing ও Tunable Quorum (Ch 6, pp. 87–96):** নেটওয়ার্ক পার্টিশন বাস্তবে অনিবার্য, তাই **CA** ডিস্ট্রিবিউটেড সিস্টেম বাস্তবে অস্তিত্বহীন — নেটওয়ার্ক ভাগ হলে **CP** (কনসিস্টেন্সির জন্য রাইট ব্লক) অথবা **AP** (অ্যাভেইলেবিলিটির জন্য পুরোনো ডেটা মেনে নেওয়া) বেছে নিতে হয়। Dynamo/Cassandra স্টাইলে ডেটা **Consistent Hashing Ring** (Virtual Nodes-সহ) দিয়ে পার্টিশন করে ঘড়ির কাঁটার দিকে প্রথম `N`টি ইউনিক ফিজিক্যাল নোডে রেপ্লিকেট করা হয়। এরপর **Quorum Consensus** টিউন করা যায়: `N` রেপ্লিকা, `W` রাইট অ্যাক, `R` রিড অ্যাক — যদি **`W + R > N`** হয় তবে অন্তত একটি ওভারল্যাপিং নোডে সর্বশেষ ডেটা থাকবে (Strong Consistency, সাধারণত `N=3, W=2, R=2`); `W=1, R=N` দেয় ফাস্ট রাইট আর `R=1, W=N` দেয় ফাস্ট রিড!",
          "**1. Distributed KV Store — CAP, Consistent Hashing & Tunable Quorum (Ch 6, pp. 87–96):** Because network partitions are unavoidable, real distributed systems choose **CP** or **AP**, never CA. Dynamo/Cassandra partition keys onto a **Consistent Hashing Ring** (with virtual nodes) and replicate clockwise across the first `N` distinct physical servers. Tunable quorums govern consistency vs latency: with `N` replicas, `W` write acks, and `R` read responses, **`W + R > N`** guarantees overlap with the latest write (typically `N=3, W=2, R=2`), while `W=1, R=N` optimizes writes and `R=1, W=N` optimizes reads.",
        ),
        t(
          "**২. Vector Clocks, Gossip, Sloppy Quorum, Merkle Trees ও LSM পাথ (Ch 6, pp. 97–108):** Eventual consistency-তে কনকারেন্ট রাইট থেকে কনফ্লিক্ট ধরতে বসে **Vector Clock** (`D([S1, v1], [S2, v2])`): `Y`-এর সব কাউন্টার `X`-এর `>=` হলে `X` হলো ancestor (কোনো কনফ্লিক্ট নেই); কোনো কাউন্টার ছোট আর অন্যটি বড় হলে তারা **siblings (conflict)** — ক্লায়েন্ট রিকনসাইল করে। নোড ডাউন কিনা তা জানতে অল-টু-অল পিং নয়, বরং বিকেন্দ্রীকৃত **Gossip Protocol** চলে। সাময়িক ফেইলিওরে অ্যাভেইলেবিলিটি ধরে রাখতে **Sloppy Quorum** রিংয়ের পরের সুস্থ নোডে রাইট করে এবং নোড ফিরে এলে **Hinted Handoff** ডেটা ফিরিয়ে দেয়। স্থায়ী ফেইলিওর বা ডাইভার্জেন্স মেটাতে **Merkle Tree** (হ্যাশ ট্রি) রুট হ্যাশ মিলিয়ে কেবল অমিল থাকা বাকেটগুলোই সিঙ্ক করে! আর প্রতিটি নোডের ভেতরে Write যায় **Commit Log -> Memtable (RAM) -> SSTable (Disk)** পথে, আর Read দেখে **Memtable -> Bloom Filter -> SSTables**।",
          "**2. Vector Clocks, Gossip, Sloppy Quorum, Merkle Trees & LSM Path (Ch 6, pp. 97–108):** Under eventual consistency, **Vector Clocks** (`D([S1, v1], [S2, v2])`) distinguish causal descendants from conflicting siblings for client reconciliation. Failure detection uses decentralized **Gossip Protocol** heartbeats. Temporary outages stay available via **Sloppy Quorum** and **Hinted Handoff** (replay once the node recovers). Permanent replica drift is repaired via anti-entropy **Merkle Trees**, syncing only mismatched hash buckets. Inside each node (Cassandra-style), writes append to a **Commit Log**, buffer in a **Memtable**, and flush to sorted **SSTables**; reads check Memtable, then **Bloom Filters**, then SSTables.",
        ),
        t(
          "**৩. Distributed Unique ID Generator — Twitter Snowflake 64-bit (Ch 7, pp. 110–118):** আমাদের দরকার `64-bit`, শুধু নিউমেরিক, টাইম-সর্টেবল ও `10,000+ IDs/sec`! Multi-master `auto_increment (+k)` মাল্টি-DC স্কেল ও টাইম অর্ডারিংয়ে ব্যর্থ; **UUID** 128-bit ও নন-সর্টেবল; Flickr **Ticket Server** সিঙ্গেল পয়েন্ট অব ফেইলিওর। তাই জয়ী হলো **Twitter Snowflake (64-bit)**: **`1 bit Sign`** (সর্বদা `0`) + **`41 bits Timestamp`** (কাস্টম এপক `1288834974657` থেকে মিলিসেকেন্ড, `2^41 - 1` ms ≈ **69 বছর**) + **`5 bits Datacenter ID`** (32 DC) + **`5 bits Machine ID`** (32 মেশিন/DC) + **`12 bits Sequence`** (প্রতি মিলিসেকেন্ডে প্রতি মেশিনে `2^12 = 4,096` ইউনিক ID, প্রতি ms-এ `0`-এ রিসেট)! ফলে জিরো-কোঅর্ডিনেশনে প্রতি মেশিনেই সেকেন্ডে ৪ মিলিয়নের বেশি সর্টেবল ID তৈরি হয়।",
          "**3. Distributed Unique ID Generator — Twitter Snowflake 64-bit (Ch 7, pp. 110–118):** Requirements: `64-bit`, numeric, time-sortable, `10,000+ IDs/sec`. Multi-master `auto_increment (+k)` breaks time ordering across DCs; **UUID** is 128-bit and non-sortable; a **Ticket Server** is a SPOF. **Twitter Snowflake** partitions 64 bits cleanly: **`1 bit Sign`** (always `0`) + **`41 bits Timestamp`** (ms since custom epoch `1288834974657` → `~69 years`) + **`5 bits Datacenter ID`** (32 DCs) + **`5 bits Machine ID`** (32 machines/DC) + **`12 bits Sequence`** (`4,096` IDs/ms/machine, reset each ms). Zero cross-node locks, strictly time-ordered!",
        ),
        t(
          "**৪. URL Shortener (TinyURL) — Base62, Bloom Filter ও 301 vs 302 (Ch 8, pp. 119–131):** দিনে 100M নতুন URL মানে `~1,160 write QPS`, 10:1 রিড রেশিওতে `11,600 read QPS`, আর ১০ বছরে `365 billion` URL (`~365 TB`)। `[0-9, a-z, A-Z]` = 62 ক্যারেক্টারে ন্যূনতম দৈর্ঘ্য **`n = 7`**, কারণ `62^7 ≈ 3.5 trillion >= 365 billion`! শর্ট কোড বানানোর দুটি উপায়: (ক) **Hash + Collision Resolution** (CRC32/MD5/SHA-1-এর প্রথম ৭ অক্ষর নিয়ে কলিশন হলে predefined string যোগ করে আবার হ্যাশ করা + **Bloom Filter** দিয়ে দ্রুত চেক করে DB হিট বাঁচানো), অথবা (খ) **Base62 Conversion** — Snowflake-এর মতো ইউনিক ID জেনারেটর থেকে নম্বর নিয়ে Base62-তে রূপান্তর (`11157_10 -> 2TX`, `2009215674938 -> zn9edcu`), যাতে কলিশন জিরো! আর রিডাইরেক্টে: **HTTP 301 (Permanent)** ব্রাউজারে ক্যাশ হয় ফলে সার্ভার লোড কমে, কিন্তু **HTTP 302 (Temporary)** প্রতিবার আমাদের সার্ভারে আসে ফলে ক্লিক অ্যানালিটিক্স ও রেফারার ট্র্যাক করা যায়!",
          "**4. URL Shortener — Base62, Bloom Filter & 301 vs 302 (Ch 8, pp. 119–131):** At 100M writes/day (`1,160 write QPS`, `11,600 read QPS` at 10:1, `365B` URLs / `365 TB` over 10 years), `[0-9, a-z, A-Z]` needs length **`n = 7`** because `62^7 ≈ 3.5 trillion >= 365 billion`. Two encoding strategies: (a) **Hash + Collision Resolution** (truncate CRC32/MD5/SHA-1 to 7 chars, append salt on collision, fronted by a **Bloom Filter** to avoid DB probes), or (b) **Base62 Conversion** from a distributed unique ID (`11157_10 -> 2TX`, `2009215674938 -> zn9edcu`) with zero collisions. For redirects: **301 Permanent** lets browsers cache and reduces server load, while **302 Temporary** sends every click through your server so click analytics stay accurate.",
        ),
      ],
      analogy: t(
        "Snowflake ID-কে একটি আন্তর্জাতিক কুরিয়ার ট্র্যাকিং নম্বরের মতো ভাবো: প্রথম অংশে তারিখ-মিলিসেকেন্ড, পরের অংশে দেশের কোড (Datacenter), তারপর ব্রাঞ্চ কোড (Machine), আর শেষে ওই মিলিসেকেন্ডের সিরিয়াল নম্বর (Sequence)! কোনো কেন্দ্রীয় অফিসে ফোন না করেই সারা বিশ্বের সব ব্রাঞ্চ একই মুহূর্তে সম্পূর্ণ ইউনিক ও তারিখ-সাজানো ট্র্যাকিং নম্বর ছাপতে পারে!",
        "Think of a Snowflake ID like an international parcel barcode: timestamp first, then country hub (Datacenter), branch counter (Machine), and same-millisecond receipt serial (Sequence). Every branch worldwide prints globally unique, time-sorted labels without ever phoning headquarters.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি Dynamo-স্টাইল KV স্টোরে রেপ্লিকা সংখ্যা `N = 5`। তুমি চাও রাইট খুব দ্রুত হোক (`W = 2`), কিন্তু তবুও Strong Consistency (`W + R > N`) বজায় থাকুক। তাহলে রিড কোরাম `R`-এর ন্যূনতম মান কত হতে হবে? আর Twitter Snowflake-এ `12-bit` সিকোয়েন্স ফিল্ড থাকলে `32 × 32 = 1,024` মেশিনের পুরো ক্লাস্টার এক সেকেন্ডে তাত্ত্বিকভাবে সর্বোচ্চ কতটি ID বানাতে পারবে?",
        "In a Dynamo-style KV store with `N = 5` replicas, you set `W = 2` for faster writes while still requiring strong consistency (`W + R > N`). What is the minimum `R`? Also, with a `12-bit` sequence field, how many IDs/sec can a full `1,024`-machine Snowflake cluster theoretically generate?",
      ),
      answer: t(
        "`W + R > N` => `2 + R > 5` => ন্যূনতম **`R = 4`** (তাহলে অন্তত `2 + 4 - 5 = 1`টি ওভারল্যাপিং নোডে সর্বশেষ রাইট থাকবে)। আর Snowflake-এ প্রতি মেশিন প্রতি মিলিসেকেন্ডে `4,096` ID (`4.096M/sec`) বানাতে পারে, তাই 1,024 মেশিনে `1,024 × 4,096 × 1,000 ≈ 4.19 বিলিয়ন ID/sec`!",
        "`W + R > N` => `2 + R > 5` => minimum **`R = 4`** (guaranteeing at least 1 overlapping replica). For Snowflake, each machine produces `4,096 IDs/ms` (`4.096M/sec`), so 1,024 machines reach `~4.19 billion IDs/sec`!",
      ),
    },
    visualizerId: "consistent-hashing",
    visualizerIntro: t(
      "Consistent Hashing রিংয়ে নোড যোগ-বিয়োগ করলে কীভাবে ডেটা মুভমেন্ট ন্যূনতম থাকে এবং রেপ্লিকা `N` ঘড়ির কাঁটার দিকে বসে — নিচের ইন্টারেক্টিভ রিংয়ে হাতেকলমে দেখো।",
      "Explore how keys partition across a Consistent Hashing ring with minimal remapping when nodes join or leave, and how `N` clockwise replicas are selected.",
    ),
    codeExample: {
      title: t(
        "64-bit Twitter Snowflake ID জেনারেটর + Base62 URL শর্টনার (C17, Rust, C#)",
        "64-bit Twitter Snowflake ID Generator + Base62 URL Shortener in C17, Rust & C#",
      ),
      description: t(
        "Alex Xu Ch 7 & Ch 8-এর সরাসরি ইমপ্লিমেন্টেশন: `1 + 41 + 5 + 5 + 12` বিট প্যাক করে 64-bit Snowflake ID তৈরি ও আনপ্যাক করো, এবং Alex Xu p. 126-এর `11157 -> \"2TX\"` ও p. 128-এর `2009215674938` সহ Base62 এনকোড/ডিকোড করো।",
        "Direct implementation of Alex Xu Ch 7 & Ch 8: bit-pack and unpack `1 + 41 + 5 + 5 + 12` 64-bit Snowflake IDs, and Base62-encode/decode IDs including the book's exact `11157 -> \"2TX\"` example.",
      ),
      c: {
        code: `#include <stdint.h>
#include <stdio.h>
#include <string.h>

#define TW_EPOCH 1288834974657ULL // Nov 04, 2010 01:42:54 UTC (Alex Xu p. 114)
static const char B62[] = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

typedef struct {
    uint64_t dc_id;      // 5 bits (0..31)
    uint64_t machine_id; // 5 bits (0..31)
    uint64_t last_ts;
    uint64_t seq;        // 12 bits (0..4095)
} Snowflake;

static uint64_t next_id(Snowflake *sf, uint64_t now_ms) {
    if (now_ms < sf->last_ts) return 0; // Clock rollback guard!
    if (now_ms == sf->last_ts) {
        sf->seq = (sf->seq + 1) & 0xFFFULL;
        if (sf->seq == 0) now_ms = ++sf->last_ts; // Wait next ms
    } else {
        sf->seq = 0;
        sf->last_ts = now_ms;
    }
    return ((now_ms - TW_EPOCH) << 22)
         | ((sf->dc_id & 0x1FULL) << 17)
         | ((sf->machine_id & 0x1FULL) << 12)
         | sf->seq;
}

static void to_base62(uint64_t num, char *out) {
    char tmp[16];
    int len = 0;
    if (num == 0) { out[0] = '0'; out[1] = '\\0'; return; }
    while (num > 0) { tmp[len++] = B62[num % 62]; num /= 62; }
    for (int i = 0; i < len; i++) out[i] = tmp[len - 1 - i];
    out[len] = '\\0';
}

int main(void) {
    Snowflake sf = { .dc_id = 3, .machine_id = 17, .last_ts = 0, .seq = 0 };
    uint64_t id1 = next_id(&sf, 1700000000000ULL);
    uint64_t id2 = next_id(&sf, 1700000000000ULL);

    char code_book[16], code_sf[16];
    to_base62(11157ULL, code_book); // Alex Xu p. 126: 11157 -> 2TX
    to_base62(id1, code_sf);

    printf("Snowflake #1 = %llu (dc=%llu, m=%llu, seq=%llu)\\n",
           (unsigned long long)id1, (id1 >> 17) & 31, (id1 >> 12) & 31, id1 & 4095);
    printf("Snowflake #2 = %llu (seq=%llu) | 11157->Base62=%s | id1->Base62=%s\\n",
           (unsigned long long)id2, id2 & 4095, code_book, code_sf);
    return 0;
}`,
        note: t(
          "খেয়াল করো: বিট-শিফট `<< 22`, `<< 17`, `<< 12` সাইন বিটকে সর্বদা `0` রাখে। আর `now_ms < sf->last_ts` চেক NTP ক্লক পিছিয়ে গেলে ডুপ্লিকেট ID হওয়া ঠেকায়।",
          "Shifts `<< 22`, `<< 17`, and `<< 12` keep the sign bit `0`, while `now_ms < last_ts` guards against NTP clock rollbacks creating duplicate IDs.",
        ),
        runCmd: "gcc -O2 -Wall -Wextra -std=c17 snowflake_b62.c -o snowflake_b62 && ./snowflake_b62",
      },
      rust: {
        code: `const TW_EPOCH: u64 = 1_288_834_974_657;
const B62: &[u8; 62] = b"0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

struct Snowflake {
    dc_id: u64,
    machine_id: u64,
    last_ts: u64,
    seq: u64,
}

impl Snowflake {
    fn new(dc_id: u64, machine_id: u64) -> Self {
        assert!(dc_id < 32 && machine_id < 32);
        Self { dc_id, machine_id, last_ts: 0, seq: 0 }
    }

    fn next_id(&mut self, mut now_ms: u64) -> Result<u64, &'static str> {
        if now_ms < self.last_ts {
            return Err("clock moved backwards");
        }
        if now_ms == self.last_ts {
            self.seq = (self.seq + 1) & 0xFFF;
            if self.seq == 0 {
                now_ms = self.last_ts + 1;
                self.last_ts = now_ms;
            }
        } else {
            self.seq = 0;
            self.last_ts = now_ms;
        }
        Ok(((now_ms - TW_EPOCH) << 22) | (self.dc_id << 17) | (self.machine_id << 12) | self.seq)
    }
}

fn to_base62(mut n: u64) -> String {
    if n == 0 { return "0".to_string(); }
    let mut chars = Vec::new();
    while n > 0 {
        chars.push(B62[(n % 62) as usize] as char);
        n /= 62;
    }
    chars.into_iter().rev().collect()
}

fn main() {
    let mut sf = Snowflake::new(3, 17);
    let id1 = sf.next_id(1_700_000_000_000).unwrap();
    let id2 = sf.next_id(1_700_000_000_000).unwrap();
    println!("ID1={} (dc={}, m={}, seq={})", id1, (id1 >> 17) & 31, (id1 >> 12) & 31, id1 & 4095);
    println!("ID2={} | 11157->Base62={} | ID1->Base62={}", id2, to_base62(11157), to_base62(id1));
}`,
        note: t(
          "`Result<u64, &str>` দিয়ে ক্লক রোলব্যাক এরর টাইপ-সেফলি প্রকাশ করা হয়েছে। অ্যালফাবেট অর্ডার `0-9, a-z, A-Z` Alex Xu p. 126-এর সাথে হুবহু মিলে (`11157 -> 2TX`)।",
          "Using `Result<u64, &str>` makes clock rollback explicit. The `0-9, a-z, A-Z` alphabet matches Alex Xu p. 126 (`11157 -> 2TX`).",
        ),
        runCmd: "rustc -O snowflake_b62.rs -o snowflake_b62 && ./snowflake_b62",
      },
      csharp: {
        code: `using System;
using System.Text;

class SnowflakeShortener
{
    const long TwEpoch = 1_288_834_974_657L;
    const string B62 = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

    private readonly long _dcId, _machineId;
    private long _lastTs, _seq;

    public SnowflakeShortener(long dcId, long machineId)
    {
        if (dcId is < 0 or > 31 || machineId is < 0 or > 31)
            throw new ArgumentOutOfRangeException();
        _dcId = dcId; _machineId = machineId;
    }

    public long NextId(long nowMs)
    {
        if (nowMs < _lastTs) throw new InvalidOperationException("Clock moved backwards!");
        if (nowMs == _lastTs)
        {
            _seq = (_seq + 1) & 0xFFF;
            if (_seq == 0) nowMs = ++_lastTs;
        }
        else { _seq = 0; _lastTs = nowMs; }
        return ((nowMs - TwEpoch) << 22) | (_dcId << 17) | (_machineId << 12) | _seq;
    }

    public static string ToBase62(long num)
    {
        if (num == 0) return "0";
        var sb = new StringBuilder();
        while (num > 0) { sb.Append(B62[(int)(num % 62)]); num /= 62; }
        char[] arr = sb.ToString().ToCharArray();
        Array.Reverse(arr);
        return new string(arr);
    }

    static void Main()
    {
        var sf = new SnowflakeShortener(3, 17);
        long id1 = sf.NextId(1_700_000_000_000L);
        long id2 = sf.NextId(1_700_000_000_000L);
        Console.WriteLine($"ID1={id1} (dc={(id1 >> 17) & 31}, m={(id1 >> 12) & 31}, seq={id1 & 4095})");
        Console.WriteLine($"ID2={id2} | 11157->Base62={ToBase62(11157)} | ID1->Base62={ToBase62(id1)}");
    }
}`,
        note: t(
          "মাল্টি-থ্রেডেড ASP.NET Core সার্ভিসে `NextId` মেথডটিকে `lock` বা `Interlocked` দিয়ে সিঙ্ক্রোনাইজ করতে হবে যাতে একই মিলিসেকেন্ডে দুই থ্রেড একই `_seq` না পায়।",
          "In multithreaded ASP.NET Core services, guard `NextId` with a `lock` (or CAS loop) so concurrent threads never grab the same `_seq` within one millisecond.",
        ),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: t("Dynamo KV Store = Consistent Hashing + Quorum (`W+R>N`) + Anti-Entropy", "Dynamo KV Store = Consistent Hashing + Quorum (`W+R>N`) + Anti-Entropy"),
        detail: t(
          "ভার্চুয়াল নোডসহ কনসিস্টেন্ট হ্যাশিং ব্যালেন্স দেয়, `W+R>N` কনসিস্টেন্সি টিউন করে, Vector Clock কনফ্লিক্ট ধরে, আর Sloppy Quorum/Hinted Handoff ও Merkle Tree যথাক্রমে অস্থায়ী ও স্থায়ী ফেইলিওর সামলায়।",
          "Virtual-node consistent hashing balances partitions, `W+R>N` tunes consistency, vector clocks detect conflicts, and sloppy quorum/hinted handoff + Merkle trees handle temporary and permanent failures.",
        ),
      },
      {
        title: t("Twitter Snowflake: `1 + 41 + 5 + 5 + 12 = 64 bits`", "Twitter Snowflake: `1 + 41 + 5 + 5 + 12 = 64 bits`"),
        detail: t(
          "সেন্ট্রাল লক ছাড়াই 32 DC × 32 মেশিনে প্রতি ms-এ 4,096 টাইম-সর্টেবল 64-bit নিউমেরিক ID ~69 বছর পর্যন্ত তৈরি হয়; শুধু NTP ক্লক রোলব্যাক গার্ড করতে হয়।",
          "Generates 4,096 time-sortable 64-bit numeric IDs/ms across 32 DCs × 32 machines for ~69 years with zero coordination—just guard against NTP clock rollbacks.",
        ),
      },
      {
        title: t("URL Shortener: `62^7 ≈ 3.5T` এবং Base62 বনাম Hash+Collision", "URL Shortener: `62^7 ≈ 3.5T` and Base62 vs Hash+Collision"),
        detail: t(
          "Base62 + Unique ID জেনারেটরে কোনো কলিশন নেই, তবে পরের ID কিছুটা অনুমানযোগ্য হতে পারে (নিরাপত্তার দিক); Hash+Collision-এ দৈর্ঘ্য ফিক্সড ৭ অক্ষর কিন্তু Bloom Filter ছাড়া DB চেক ব্যয়বহুল।",
          "Base62 over a unique ID eliminates collisions (at the cost of sequential predictability), whereas Hash+Collision fixes 7-char length but relies on a Bloom Filter to keep collision checks cheap.",
        ),
      },
      {
        title: t("HTTP 301 (Permanent) বনাম HTTP 302 (Temporary) ট্রেডঅফ", "HTTP 301 (Permanent) vs HTTP 302 (Temporary) Trade-off"),
        detail: t(
          "সার্ভার লোড কমাতে চাইলে 301 (ব্রাউজার ক্যাশ করে), আর ক্লিক অ্যানালিটিক্স ও রেফারার ট্র্যাক করতে চাইলে 302 (প্রতি ক্লিক সার্ভারে আসে)।",
          "Use 301 to minimize server load via browser caching, or 302 when click-rate analytics and traffic attribution matter.",
        ),
      },
    ],
    tradeoffs: [
      {
        label: t("বিট-ম্যানিপুলেশন ও লক-ফ্রি ID জেনারেশন", "Bit-Manipulation & Lock-Free ID Generation"),
        c: t("সরাসরি `_Atomic uint64_t` CAS লুপে ন্যানোসেকেন্ড লেটেন্সি; কোনো রানটাইম ওভারহেড নেই।", "Direct `_Atomic uint64_t` CAS loop achieves nanosecond latency with zero runtime overhead."),
        rust: t("`AtomicU64` + কম্পাইল-টাইম ওভারফ্লো চেক ও জিরো-অ্যালোকেশন স্ট্যাক বাফারে Base62 এনকোডিং।", "`AtomicU64` plus compile-time safety and zero-allocation stack-buffer Base62 encoding."),
        csharp: t("`Span<char>` + `stackalloc` দিয়ে Base62-তে জিরো-হিপ-অ্যালোকেশন পাওয়া যায় এবং থ্রুপুট চমৎকার।", "`Span<char>` with `stackalloc` enables zero-allocation Base62 encoding at high throughput."),
      },
      {
        label: t("KV স্টোরেজ ইঞ্জিন (Memtable + SSTable + Bloom Filter)", "KV Storage Engine (Memtable + SSTable + Bloom Filter)"),
        c: t("RocksDB/LevelDB (C/C++)-এর মতো কাস্টম পেজ ক্যাশ ও `mmap`/`O_DIRECT` কন্ট্রোল।", "RocksDB/LevelDB-grade control over page cache, `mmap`, and `O_DIRECT` I/O."),
        rust: t("TiKV/SlateDB-এর মতো মেমরি-সেফ LSM ইঞ্জিন — ডেটা করাপশন ও use-after-free ঝুঁকিমুক্ত।", "Memory-safe LSM engines (like TiKV/SlateDB) free from use-after-free and data races."),
        csharp: t("দ্রুত প্রোটোটাইপ ও বিজনেস সার্ভিসে দারুণ; তবে হাই-থ্রুপুট কাস্টম LSM ইঞ্জিনে GC পজ এড়াতে `NativeMemory` দরকার হয়।", "Great for API/coordinator tiers; custom high-throughput LSM engines require `NativeMemory` to avoid GC pauses."),
      },
    ],
    quiz: [
      {
        id: "sd2-q1",
        question: t(
          "একটি Dynamo-স্টাইল Key-Value স্টোরে `N = 3` রেপ্লিকা থাকলে নিচের কোন কনফিগারেশনটি Strong Consistency (`W + R > N`) নিশ্চিত করে না?",
          "In a Dynamo-style Key-Value store with `N = 3` replicas, which configuration does NOT guarantee strong consistency (`W + R > N`)?",
        ),
        options: [
          t("`W = 2, R = 2`", "`W = 2, R = 2`"),
          t("`W = 1, R = 2`", "`W = 1, R = 2`"),
          t("`W = 3, R = 1`", "`W = 3, R = 1`"),
          t("`W = 1, R = 3`", "`W = 1, R = 3`"),
        ],
        correctIndex: 1,
        explanation: t(
          "Alex Xu Ch 6 (p. 96): `W = 1, R = 2` হলে `W + R = 3 <= N (3)` — তাই রাইট নোড ও রিড নোডগুলো ওভারল্যাপ নাও করতে পারে এবং ক্লায়েন্ট পুরোনো (stale) ডেটা পড়তে পারে!",
          "Alex Xu Ch 6 (p. 96): With `W = 1, R = 2`, `W + R = 3 <= N (3)`, so the read quorum may miss the single node that acknowledged the latest write.",
        ),
      },
      {
        id: "sd2-q2",
        question: t(
          "দুটি Vector Clock হলো `X = ([s0, 1], [s1, 2])` এবং `Y = ([s0, 2], [s1, 1])`। এদের সম্পর্ক কী?",
          "Given two Vector Clocks `X = ([s0, 1], [s1, 2])` and `Y = ([s0, 2], [s1, 1])`, what is their relationship?",
        ),
        options: [
          t("`X` হলো `Y`-এর ancestor (কোনো কনফ্লিক্ট নেই)।", "`X` is an ancestor of `Y` (no conflict)."),
          t("`Y` হলো `X`-এর ancestor (কোনো কনফ্লিক্ট নেই)।", "`Y` is an ancestor of `X` (no conflict)."),
          t("দুটি ভার্সন হুবহু সমান তাই একটি মুছে ফেলা যায়।", "Both versions are identical so either can be dropped."),
          t("`X` ও `Y` হলো siblings (কনকারেন্ট কনফ্লিক্ট আছে), যা ক্লায়েন্টকে রিকনসাইল করতে হবে।", "`X` and `Y` are conflicting siblings (concurrent writes) requiring client-side reconciliation."),
        ],
        correctIndex: 3,
        explanation: t(
          "Alex Xu Ch 6 (p. 99): `s0`-তে `Y > X` কিন্তু `s1`-এ `Y < X`! একজন আরেকজনের সব কাউন্টারের `>=` না হওয়ায় এরা কনকারেন্ট siblings এবং কনফ্লিক্ট রিজলিউশন প্রয়োজন।",
          "Alex Xu Ch 6 (p. 99): Neither clock dominates across all servers (`s0`: 2>1, `s1`: 1<2), proving concurrent sibling writes that require conflict resolution.",
        ),
      },
      {
        id: "sd2-q3",
        question: t(
          "ডিস্ট্রিবিউটেড KV স্টোরে অস্থায়ী (temporary) নোড ফেইলিওর এবং স্থায়ী (permanent) রেপ্লিকা অমিল সামলাতে যথাক্রমে কোন দুটি মেকানিজম ব্যবহৃত হয়?",
          "Which two mechanisms handle temporary node failures and permanent replica divergence respectively in a Dynamo-style KV store?",
        ),
        options: [
          t("Sloppy Quorum + Hinted Handoff (অস্থায়ী ফেইলিওর) এবং Merkle Tree-সহ Anti-Entropy প্রোটোকল (স্থায়ী অমিল)।", "Sloppy Quorum + Hinted Handoff (temporary failures) and Anti-Entropy with Merkle Trees (permanent divergence)."),
          t("Sticky Sessions (অস্থায়ী) এবং DNS Round-Robin (স্থায়ী)।", "Sticky Sessions (temporary) and DNS Round-Robin (permanent)."),
          t("HTTP 301 Redirect (অস্থায়ী) এবং Base62 Encoding (স্থায়ী)।", "HTTP 301 Redirect (temporary) and Base62 Encoding (permanent)."),
          t("Auto_increment (অস্থায়ী) এবং Two-Phase Commit (স্থায়ী)।", "Auto_increment (temporary) and Two-Phase Commit (permanent)."),
        ],
        correctIndex: 0,
        explanation: t(
          "Alex Xu Ch 6 (pp. 101–103): সাময়িক ফেইলিওরে Sloppy Quorum রিংয়ের পরের সুস্থ নোডে রাইট করে Hinted Handoff-এ ফেরত দেয়; স্থায়ী ফেইলিওরে Merkle Tree হ্যাশ তুলনা করে শুধু অমিল বাকেট সিঙ্ক করে।",
          "Alex Xu Ch 6 (pp. 101–103): Sloppy quorum + hinted handoff preserve availability during temporary outages, while Merkle tree anti-entropy minimizes sync transfer for permanent failures.",
        ),
      },
      {
        id: "sd2-q4",
        question: t(
          "Twitter Snowflake-এর 64-bit ID লেআউটে `41-bit Timestamp` এবং `12-bit Sequence` ফিল্ডের ক্যাপাসিটি যথাক্রমে কত?",
          "In Twitter Snowflake's 64-bit ID layout, what are the capacities of the `41-bit Timestamp` and `12-bit Sequence` fields?",
        ),
        options: [
          t("~10 বছর এবং প্রতি সেকেন্ডে 100 ID/মেশিন।", "~10 years and 100 IDs/sec per machine."),
          t("~138 বছর এবং প্রতি মিলিসেকেন্ডে 65,536 ID/মেশিন।", "~138 years and 65,536 IDs/ms per machine."),
          t("~69 বছর (`2^41 - 1` ms কাস্টম এপক থেকে) এবং প্রতি মিলিসেকেন্ডে 4,096 (`2^12`) ID/মেশিন।", "~69 years (`2^41 - 1` ms from custom epoch) and 4,096 (`2^12`) IDs/ms per machine."),
          t("~5 বছর এবং পুরো ক্লাস্টারে মোট 4,096 ID/দিন।", "~5 years and 4,096 total IDs/day cluster-wide."),
        ],
        correctIndex: 2,
        explanation: t(
          "Alex Xu Ch 7 (pp. 114–116): `2^41 - 1 = 2,199,023,255,551 ms ≈ 69 বছর` আর `2^12 = 4,096` সিকোয়েন্স প্রতি মিলিসেকেন্ডে প্রতিটি মেশিনে!",
          "Alex Xu Ch 7 (pp. 114–116): `2^41 - 1` milliseconds equals ~69 years from the custom epoch, and `2^12 = 4,096` IDs can be issued per millisecond per machine.",
        ),
      },
      {
        id: "sd2-q5",
        question: t(
          "URL Shortener-এ তুমি যদি প্রতিটি লিংকের ক্লিক-রেট ও ট্রাফিক সোর্স (Analytics) নিখুঁতভাবে ট্র্যাক করতে চাও, তবে কোন HTTP রিডাইরেক্ট কোড ব্যবহার করবে এবং কেন?",
          "In a URL Shortener, if accurate click analytics and traffic attribution are required, which HTTP redirect status should you return and why?",
        ),
        options: [
          t("HTTP 301 Permanent — কারণ ব্রাউজার এটি ক্যাশ করলে অ্যানালিটিক্স দ্বিগুণ দ্রুত হয়।", "HTTP 301 Permanent — because browser caching doubles analytics speed."),
          t("HTTP 404 Not Found — যাতে ইউজার আবার রিফ্রেশ করে।", "HTTP 404 Not Found — so the user retries the link."),
          t("HTTP 200 OK — কোনো রিডাইরেক্ট ছাড়াই লং URL টেক্সট হিসেবে প্রিন্ট করা।", "HTTP 200 OK — printing the long URL as plain text without redirecting."),
          t("HTTP 302 Temporary — কারণ ব্রাউজার এটি স্থায়ীভাবে ক্যাশ করে না, ফলে প্রতিটি ক্লিক আগে আমাদের শর্টনার সার্ভারে আসে।", "HTTP 302 Temporary — because browsers do not permanently cache it, routing every click through your shortener servers first."),
        ],
        correctIndex: 3,
        explanation: t(
          "Alex Xu Ch 8 (p. 122): 301 রিডাইরেক্টে ব্রাউজার সরাসরি লং URL-এ চলে যায় (সার্ভার লোড কমে কিন্তু ক্লিক মিস হয়); 302-তে প্রতি ক্লিক সার্ভারে আসায় ক্লিক অ্যানালিটিক্স নির্ভুল থাকে।",
          "Alex Xu Ch 8 (p. 122): 301 redirects are cached by browsers (cutting server load at the expense of analytics), whereas 302 hits your server on every click for accurate tracking.",
        ),
      },
      {
        id: "sd2-q6",
        question: t(
          "URL Shortener-এ `Hash + Collision Resolution` পদ্ধতিতে প্রতিবার কলিশন চেক করতে ডেটাবেস কোয়েরি না করে কোন ডেটা স্ট্রাকচারটি পারফরম্যান্স অনেক বাড়িয়ে দেয়?",
          "In the `Hash + Collision Resolution` URL shortener approach, which space-efficient data structure avoids expensive DB lookups on every collision check?",
        ),
        options: [
          t("B-Tree রেঞ্জ ইনডেক্স", "A B-Tree range index"),
          t("Bloom Filter (প্রোবাবিলিস্টিক সেট মেম্বারশিপ টেস্ট — 'নেই' বললে ১০০% নিশ্চিত DB-তে নেই!)", "A Bloom Filter (probabilistic set membership test—a negative result guarantees the short code is unused)"),
          t("Vector Clock", "A Vector Clock"),
          t("Linked List", "A Linked List"),
        ],
        correctIndex: 1,
        explanation: t(
          "Alex Xu Ch 8 (p. 126): Bloom Filter অত্যন্ত কম মেমরিতে বলে দিতে পারে কোনো `shortURL` আগে ব্যবহৃত হয়েছে কিনা — ফলস নেগেটিভ নেই, তাই 'না' বললে DB কোয়েরি ছাড়াই ইনসার্ট করা যায়।",
          "Alex Xu Ch 8 (p. 126): A Bloom Filter tests set membership in tiny memory with zero false negatives, eliminating DB probes whenever a candidate hash hasn't been seen.",
        ),
      },
    ],
    furtherReading: [
      {
        title: "System Design Interview – An Insider's Guide (Vol. 1 / 2nd Ed.)",
        author: "Alex Xu",
        section: t(
          "Ch 6: Key-Value Store (PDF pp. 87–109), Ch 7: Unique ID Generator (PDF pp. 110–118), Ch 8: URL Shortener (PDF pp. 119–131)",
          "Ch 6: Key-Value Store (PDF pp. 87–109), Ch 7: Unique ID Generator (PDF pp. 110–118), Ch 8: URL Shortener (PDF pp. 119–131)",
        ),
      },
      {
        title: "Dynamo: Amazon's Highly Available Key-Value Store (SOSP 2007)",
        author: "Giuseppe DeCandia et al.",
        section: t(
          "Consistent Hashing, Vector Clocks, Sloppy Quorum, Hinted Handoff & Merkle Trees",
          "Consistent Hashing, Vector Clocks, Sloppy Quorum, Hinted Handoff & Merkle Trees",
        ),
      },
    ],
    deepChapter: {
      primer: {
        title: t("টার্মিনোলজি প্রাইমার: KV Store, Snowflake ও TinyURL-এর ৬টি চাবিকাঠি", "Terminology Primer: 6 Keys to KV Stores, Snowflake & TinyURL"),
        intro: t(
          "এই ৬টি কনসেপ্ট একসাথে বুঝলে যেকোনো স্টোরেজ ও ID ইনফ্রাস্ট্রাকচার ইন্টারভিউতে আত্মবিশ্বাস দ্বিগুণ হবে।",
          "Mastering these 6 primitives prepares you for virtually any storage or infrastructure design question.",
        ),
        terms: [
          {
            term: "Quorum (`W + R > N`)",
            meaning: t(
              "রাইট অ্যাক `W` ও রিড রেসপন্স `R`-এর যোগফল রেপ্লিকা `N`-এর বেশি হলে রিড সেটে অন্তত একটি আপ-টু-ডেট নোড থাকে।",
              "When write acks `W` plus read responses `R` exceed replicas `N`, every read overlaps at least one up-to-date node.",
            ),
          },
          {
            term: "Vector Clock",
            meaning: t(
              "`[server, version]` জোড়ার তালিকা যা ডেটার কার্যকারণ (ancestor) বনাম কনকারেন্ট কনফ্লিক্ট (sibling) শনাক্ত করে।",
              "A list of `[server, version]` counters distinguishing causal ancestors from conflicting concurrent siblings.",
            ),
          },
          {
            term: "Sloppy Quorum & Hinted Handoff",
            meaning: t(
              "নোড ডাউন থাকলে রিংয়ের পরের সুস্থ নোডে রাইট জমা রাখা এবং আসল নোড ফিরলে সেই ডেটা হস্তান্তর করা।",
              "Writing to the next healthy ring node during outages and handing data back once the home node recovers.",
            ),
          },
          {
            term: "Merkle Tree",
            meaning: t(
              "বাকেট-ভিত্তিক হ্যাশ ট্রি — রুট হ্যাশ মিলিয়ে কেবল অমিল থাকা কী রেঞ্জ সিঙ্ক করে ব্যান্ডউইথ বাঁচায়।",
              "A hash tree over key buckets whose root comparison isolates and syncs only divergent ranges.",
            ),
          },
          {
            term: "Twitter Snowflake (64-bit)",
            meaning: t(
              "`1 sign + 41 ts + 5 dc + 5 machine + 12 seq` বিট প্যাকিংয়ে টাইম-সর্টেবল ডিস্ট্রিবিউটেড ID।",
              "Bit-packed `1 sign + 41 ts + 5 dc + 5 machine + 12 seq` time-sortable distributed ID.",
            ),
          },
          {
            term: "Base62 Encoding",
            meaning: t(
              "`[0-9, a-z, A-Z]` দিয়ে ১০-ভিত্তিক ID-কে ক্ষুদ্র URL-সেফ স্ট্রিংয়ে রূপান্তর (`62^7 ≈ 3.5T`)।",
              "Converting base-10 IDs into compact URL-safe strings using `[0-9, a-z, A-Z]` (`62^7 ≈ 3.5T`).",
            ),
          },
        ],
      },
      naiveExample: {
        heading: t("নাঈভ চেষ্টা: Truncated MD5 হ্যাশ বা DB `AUTO_INCREMENT` দিয়ে শর্ট URL ও ID বানানো", "Naive Approach: Truncated MD5 Without Collision Check or Single DB `AUTO_INCREMENT`"),
        intro: t(
          "একটি দল `MD5(longUrl)`-এর প্রথম ৭ অক্ষর নিয়ে সরাসরি DB-তে সেভ করল। কয়েক মিলিয়ন লিংকের পরই Birthday Paradox-এ হ্যাশ কলিশন হয়ে পুরোনো গ্রাহকের লিংক ওভাররাইট হয়ে গেল!",
          "A team sliced the first 7 hex chars of `MD5(longUrl)` and wrote directly to the DB. Within millions of links, collisions silently overwrote existing customers' URLs!",
        ),
        lang: "rust",
        code: `// BAD: 7 hex chars = only 16^7 (~268M) space -> collisions guaranteed!
fn naive_short_code(long_url: &str) -> String {
    let md5_hex = compute_md5_hex(long_url);
    md5_hex[..7].to_string() // Overwrites existing URL on collision!
}`,
        output: `Collision! url_A and url_B both map to "a9f31c0" -> url_A hijacked!`,
        whyItFailed: [
          t("Hex-এ মাত্র 16 অক্ষর (`16^7 ≈ 268M`), অথচ Base62-তে `62^7 ≈ 3.5 trillion`!", "Hex has only 16 chars (`16^7 ≈ 268M`), whereas Base62 gives `62^7 ≈ 3.5 trillion`!"),
          t("কলিশন চেক (Bloom Filter + DB unique constraint + salt retry) ছাড়া পুরোনো লিংক নষ্ট হয়ে যায়।", "Without collision detection (Bloom Filter + unique index + salt retry), old mappings get corrupted."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: Tunable Quorum ও Vector Clock কনফ্লিক্ট ডিটেকশন", "Step 1: Tunable Quorum & Vector Clock Conflict Detection"),
          explain: t(
            "দুটি Vector Clock-এর তুলনা করে সহজেই বের করা যায় একটি অন্যটির Ancestor নাকি কনকারেন্ট Sibling (Conflict)।",
            "Comparing two vector clocks determines cleanly whether one causally supersedes the other or they are conflicting siblings.",
          ),
          lang: "rust",
          code: `fn is_ancestor(a: &[u32], b: &[u32]) -> bool {
    a.iter().zip(b.iter()).all(|(x, y)| x <= y)
}
// If !is_ancestor(x, y) && !is_ancestor(y, x) => CONFLICT (siblings)!`,
          output: `X=[1,2], Y=[2,1] -> is_ancestor(X,Y)=false, is_ancestor(Y,X)=false -> CONFLICT!`,
          breakdown: [
            t("সব কাউন্টার `<=` হলে নতুন ভার্সন নিরাপদে পুরোনোটিকে ওভাররাইট করে।", "When every counter is `<=`, the newer version cleanly supersedes the older one."),
            t("কোনোটি বড় আর কোনোটি ছোট হলে দুটোই ক্লায়েন্টকে দিয়ে রিকনসাইল করতে হয়।", "Incomparable vectors return both siblings to the client for reconciliation."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: 64-bit Snowflake বিট-প্যাকিং", "Step 2: Pack 64-bit Snowflake Fields Without Locks"),
          explain: t(
            "Timestamp-কে সবচেয়ে বামের (MSB, sign bit-এর পর) ৪১ বিটে রাখায় সংখ্যার মান নিজেই সময়ের সাথে ক্রমবর্ধমান হয় — ডাটাবেস B-Tree ইনডেক্সেও অ্যাপেন্ড-ফ্রেন্ডলি!",
            "Placing the 41-bit timestamp in the most significant bits makes IDs monotonically increasing over time and friendly to B-Tree indexes.",
          ),
          lang: "c",
          code: `uint64_t pack_snowflake(uint64_t ts_delta, uint64_t dc, uint64_t m, uint64_t seq) {
    return ((ts_delta & 0x1FFFFFFFFFFULL) << 22)
         | ((dc & 0x1FULL) << 17)
         | ((m  & 0x1FULL) << 12)
         | (seq & 0xFFFULL);
}`,
          output: `ts_delta=411165025343ms, dc=3, m=17, seq=0 -> 1724550794346430464`,
          breakdown: [
            t("বিট মাস্কিং (`0x1F`, `0xFFF`) নিশ্চিত করে কোনো ফিল্ড পাশের ফিল্ডে ওভারফ্লো করে না।", "Bit masks (`0x1F`, `0xFFF`) prevent any field from bleeding into adjacent bits."),
            t("কাস্টম এপক বর্তমান তারিখের কাছাকাছি রাখলে পুরো ৬৯ বছরের আয়ু পাওয়া যায়।", "Choosing a recent custom epoch maximizes the full ~69-year lifespan."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: Base62 রূপান্তর (জিরো কলিশন শর্ট URL)", "Step 3: Zero-Collision Short Codes via Base62"),
          explain: t(
            "ইউনিক ID-কে ৬২ দিয়ে ভাগশেষ (`% 62`) নিয়ে রিভার্স করলেই নিখুঁত Base62 শর্ট কোড পাওয়া যায় — কোনো কলিশন রিট্রাই নেই!",
            "Repeatedly taking `id % 62` and reversing gives a collision-free short code directly from the unique ID generator.",
          ),
          lang: "csharp",
          code: `// Alex Xu Ch 8 (p. 126): 11157_10 = 2*62^2 + 55*62^1 + 59*62^0 -> [2, T, X]
string shortCode = SnowflakeShortener.ToBase62(11157); // "2TX"`,
          output: `11157         -> "2TX"
2009215674938 -> "zn9edcu" (7 chars!)`,
          breakdown: [
            t("`longURL` আগে থেকেই DB-তে থাকলে নতুন ID না বানিয়ে পুরোনো `shortURL` ফিরিয়ে দেওয়া যায়।", "Check if `longURL` already exists first to avoid duplicate rows if idempotency is desired."),
            t("রিড-হেভি হওয়ায় `<shortURL, longURL>` Redis ক্যাশে রাখলে 11,600+ QPS সাব-মিলিসেকেন্ডে সার্ভ হয়।", "Caching `<shortURL, longURL>` in Redis serves 11,600+ read QPS in sub-millisecond latency."),
          ],
        },
        {
          stepTitle: t("ধাপ ৪: Cassandra-স্টাইল Write & Read Path (Commit Log -> Memtable -> SSTable)", "Step 4: LSM Write & Read Path Inside Each KV Node"),
          explain: t(
            "র‍্যান্ডম ডিস্ক সিক এড়াতে প্রতিটি রাইট আগে সিকোয়েনশিয়াল Commit Log-এ লিখে RAM Memtable-এ যায়; পূর্ণ হলে সর্টেড SSTable ফ্লাশ হয়, আর রিডে Bloom Filter অপ্রয়োজনীয় SSTable স্কিপ করে।",
            "Writes append sequentially to a Commit Log then RAM Memtable, flushing sorted SSTables; reads check Memtable and Bloom Filters to skip irrelevant SSTables.",
          ),
          lang: "rust",
          code: `fn kv_get(key: &str, mem: &Memtable, tables: &[SsTable]) -> Option<Vec<u8>> {
    if let Some(v) = mem.get(key) { return Some(v); }
    for sst in tables.iter().rev() {
        if sst.bloom_might_contain(key) { // Skips ~99% of disk reads!
            if let Some(v) = sst.binary_search(key) { return Some(v); }
        }
    }
    None
}`,
          output: `Check Memtable (miss) -> SSTable#3 Bloom (no) -> SSTable#2 Bloom (yes) -> Hit!`,
          breakdown: [
            t("সিকোয়েনশিয়াল Commit Log ডিস্ক রাইটকে অতি দ্রুত ও ক্র্যাশ-সেফ রাখে।", "Sequential commit logs make durable writes fast and crash-recoverable."),
            t("Bloom Filter ডিস্ক I/O নাটকীয়ভাবে কমিয়ে দেয়।", "Bloom filters eliminate unnecessary SSTable disk reads."),
          ],
        },
      ],
      symbolWarning: {
        title: t("সতর্কতা: বিট-লেআউট ও কোরাম ম্যাথের সূক্ষ্ম ফাঁদ", "Watch Out: Subtle Bit-Layout & Quorum Pitfalls"),
        items: [
          {
            symbol: "W = 1 (with N = 3)",
            context: t("Quorum বনাম Replication Factor (Ch 6, p. 95)", "Quorum vs Replication Factor (Ch 6, p. 95)"),
            meaning: t(
              "`W = 1` মানে এই নয় যে ডেটা কেবল ১টি সার্ভারে লেখা হয়! ডেটা ৩টি রেপ্লিকাতেই পাঠানো হয়; শুধু কোঅর্ডিনেটর ১টির অ্যাক পেলেই ক্লায়েন্টকে সাকসেস বলে দেয়।",
              "`W = 1` does NOT mean data is stored on only 1 server—writes still replicate to all `N = 3` nodes; the coordinator just returns after 1 acknowledgment.",
            ),
          },
          {
            symbol: "301 vs 302",
            context: t("URL Shortener রিডাইরেক্ট (Ch 8, p. 122)", "URL Shortener Redirects (Ch 8, p. 122)"),
            meaning: t(
              "301 (Permanent) ব্রাউজারে স্থায়ী ক্যাশ হয় — একবার ভুলে 301 দিলে পরে গন্তব্য বদলানো বা ক্লিক গোনা কঠিন হয়ে যায়!",
              "301 (Permanent) gets cached aggressively by browsers—once sent, changing targets or counting repeat clicks becomes nearly impossible!",
            ),
          },
        ],
      },
      expressionInspector: [
        {
          expr: "((now_ms - TW_EPOCH) << 22) | (dc << 17) | (machine << 12) | seq",
          type: "64-bit Twitter Snowflake Formula (Ch 7, p. 114)",
          value: "1 sign + 41 ts + 5 dc + 5 machine + 12 seq = 64 bits",
          explanation: t(
            "প্রতিটি সেকশনের অফসেট (`22 = 5+5+12`, `17 = 5+12`, `12 = 12`) মিলে নিখুঁত পজিটিভ 64-bit ইন্টিজার তৈরি করে।",
            "Exact bit offsets (`22`, `17`, `12`) pack all four components into a strictly positive 64-bit signed integer.",
          ),
        },
        {
          expr: "62^7 = 3,521,614,606,208",
          type: "Base62 Short URL Capacity (Ch 8, p. 125)",
          value: "~3.52 Trillion unique URLs",
          explanation: t(
            "১০ বছরে ৩৬৫ বিলিয়ন URL-এর জন্য `62^6 ≈ 56.8B` যথেষ্ট নয়, তাই ন্যূনতম `n = 7` ক্যারেক্টার লাগে।",
            "For 365B URLs over 10 years, `62^6 ≈ 56.8B` falls short, making `n = 7` (~3.52T) the minimal length.",
          ),
        },
      ],
      traps: [
        {
          title: t("ফাঁদ ১: NTP ক্লক পিছিয়ে গেলে Snowflake-এ ডুপ্লিকেট ID তৈরি হওয়া", "Trap 1: NTP Clock Rollback Producing Duplicate Snowflake IDs"),
          severity: "crash",
          lang: "c",
          incorrectCode: `// BAD: Blindly trusts wall clock without comparing to last_ts!
uint64_t ts = get_wall_clock_ms();
return ((ts - TW_EPOCH) << 22) | (dc << 17) | (m << 12) | (seq++);`,
          errorOutput: `NTP stepped clock back 15ms -> Duplicate primary key collision in DB!`,
          correctCode: `if (ts < sf->last_ts) {
    // Reject, wait until ts >= last_ts (if small drift), or fail over machine ID!
    return ERR_CLOCK_ROLLBACK;
}`,
          explanation: t(
            "Alex Xu Ch 7 (p. 117): NTP সিঙ্কের সময় সিস্টেম ক্লক কয়েক মিলিসেকেন্ড পিছিয়ে যেতে পারে। `ts < last_ts` চেক না করলে একই মিলিসেকেন্ডের পুরোনো ID আবার তৈরি হয়ে ডেটাবেসে প্রাইমারি কী কনফ্লিক্ট ঘটাবে!",
            "Alex Xu Ch 7 (p. 117): NTP adjustments can step wall clocks backward. Without checking `ts < last_ts`, the generator can reissue past IDs and cause primary-key collisions.",
          ),
        },
        {
          title: t("ফাঁদ ২: Vector Clock আনবাউন্ডেড বেড়ে যাওয়া", "Trap 2: Unbounded Vector Clock Growth"),
          severity: "perf",
          lang: "rust",
          incorrectCode: `// BAD: Never prunes old [server, version] entries over years of churn
vc.entry(server_id).and_modify(|v| *v += 1).or_insert(1); // Grows to thousands!`,
          errorOutput: `Vector clock metadata exceeds the 2 KB value payload itself!`,
          correctCode: `vc.increment(server_id, now_epoch_sec);
if vc.len() > MAX_VC_ENTRIES { // e.g. 10 (Dynamo paper)
    vc.prune_oldest_entry();   // Trade tiny reconciliation precision for bounded metadata
}`,
          explanation: t(
            "Alex Xu Ch 6 (p. 99): সার্ভার বদলাতে থাকলে Vector Clock-এ `[server, version]` পেয়ার জমতে থাকে। Dynamo-র মতো ম্যাক্স লেন্থ থ্রেশহোল্ড দিয়ে সবচেয়ে পুরোনো এন্ট্রি প্রুন করতে হয়।",
            "Alex Xu Ch 6 (p. 99): As nodes churn, vector clocks grow indefinitely. Capping length and pruning the oldest pair keeps metadata bounded (Amazon Dynamo rarely hits reconciliation issues from it).",
          ),
        },
        {
          title: t("ফাঁদ ৩: Base62 সিকোয়েনশিয়াল ID-তে সিকিউরিটি/ইন্যুমারেশন না ভাবা", "Trap 3: Exposing Predictable Sequential Base62 Short URLs"),
          severity: "security",
          lang: "csharp",
          incorrectCode: `// Auto-increment 1001, 1002, 1003 -> anyone can scrape every private link!
string code = ToBase62(++globalCounter);`,
          errorOutput: `Scraper enumerates /g9, /ga, /gb... harvesting confidential shared docs!`,
          correctCode: `// Use Snowflake (timestamp + dc + machine + seq) or XOR/Feistel permutation before Base62!
long scrambled = FeistelPermute64(snowflake.NextId(nowMs), secretKey);
string code = ToBase62(scrambled);`,
          explanation: t(
            "Alex Xu Ch 8 (p. 127): সিকোয়েনশিয়াল কাউন্টার Base62 করলে পরের শর্ট URL সহজেই অনুমান করা যায়। Snowflake বা ১-টু-১ Feistel পারমুটেশন প্রয়োগ করলে কলিশন-ফ্রি থেকেই অনুমানযোগ্যতা দূর হয়!",
            "Alex Xu Ch 8 (p. 127): Pure sequential Base62 codes are trivially enumerable. Combining Snowflake with a bijective Feistel permutation preserves zero collisions while blocking scraping.",
          ),
        },
      ],
      advancedDive: {
        heading: t("ডিপ ডাইভ: Merkle Tree Anti-Entropy ও Snowflake বিট-টিউনিং", "Deep Dive: Merkle Tree Anti-Entropy & Snowflake Bit-Tuning"),
        intro: t(
          "বাস্তব সিস্টেমে আর্কিটেকচার কখনো এক-সাইজের নয় — ডেটা সাইজ ও ট্রাফিক অনুযায়ী Merkle Tree বাকেট এবং Snowflake বিট বাজেট টিউন করা হয়।",
          "Real systems tune Merkle bucket granularity and Snowflake bit budgets to their specific scale and longevity requirements.",
        ),
        blocks: [
          {
            title: t("১. Merkle Tree ব্যান্ডউইথ সাশ্রয় (Ch 6, pp. 102–103)", "1. Merkle Tree Sync Savings (Ch 6, pp. 102–103)"),
            body: t(
              "১ বিলিয়ন কী-র দুটি রেপ্লিকা পুরোটা নেটওয়ার্কে তুলনা করা অসম্ভব। কী-স্পেসকে ১ মিলিয়ন বাকেটে (প্রতি বাকেটে মাত্র ১,০০০ কী) ভাগ করে Merkle Tree বানালে, কেবল যে কয়েকটি বাকেটের হ্যাশ মেলেনি সেই কয়েকটিই সিঙ্ক হয় — ট্রান্সফার খরচ মোট ডেটার নয়, বরং **পার্থক্যের সমানুপাতিক**!",
              "Comparing 1 billion keys across replicas over WAN is infeasible. Dividing the key space into 1M buckets (1,000 keys each) in a Merkle tree means sync traffic is proportional only to the **differences**, not total dataset size.",
            ),
          },
          {
            title: t("২. Snowflake সেকশন লেন্থ টিউনিং (Ch 7, p. 117)", "2. Snowflake Section-Length Tuning (Ch 7, p. 117)"),
            body: t(
              "তোমার অ্যাপ যদি কম কনকারেন্সি কিন্তু শত বছরের বেশি স্থায়িত্ব চায়, তবে Sequence থেকে ২ বিট কমিয়ে (10 bits = 1,024 IDs/ms) Timestamp-এ ৪৩ বিট (`~278 বছর`) দিতে পারো! আবার একটি বিশাল ডেটাসেন্টারে অনেক মেশিন থাকলে DC ID 3 bit ও Machine ID 7 bit করা যায়।",
              "Low-concurrency, century-scale apps can shift 2 bits from sequence (10 bits = 1,024 IDs/ms) to timestamp (43 bits ≈ 278 years); conversely, single-region fleets can give more bits to Machine ID.",
            ),
          },
        ],
        checklist: [
          t("KV স্টোরে `N, W, R` মান কি তোমার কনসিস্টেন্সি বনাম লেটেন্সি রিকোয়ারমেন্টের সাথে মেলানো?", "Are `N, W, R` tuned explicitly to your consistency vs latency SLO?"),
          t("Snowflake জেনারেটরে কি NTP ক্লক রোলব্যাক এবং সিকোয়েন্স ওভারফ্লো (4096/ms) হ্যান্ডল করা আছে?", "Does your Snowflake generator handle NTP clock rollback and 4096/ms sequence overflow?"),
          t("URL Shortener-এ 301 বনাম 302-এর পছন্দ কি অ্যানালিটিক্স রিকোয়ারমেন্টের সাথে সামঞ্জস্যপূর্ণ?", "Does your 301 vs 302 choice match whether click analytics are required?"),
        ],
      },
      practicePrompt: {
        title: t("প্র্যাকটিস চ্যালেঞ্জ: 64-bit Snowflake ডিকোডার + Base62 ডিকোডার", "Practice Challenge: 64-bit Snowflake Unpacker + Base62 Decoder"),
        prompt: t(
          "একটি Base62 শর্ট কোড (যেমন `\"2TX\"` বা Snowflake-এনকোডেড স্ট্রিং) থেকে মূল 64-bit সংখ্যায় ফিরিয়ে এনে তার `(timestamp_ms, datacenter_id, machine_id, sequence)` রিটার্ন করার ফাংশন লেখো।",
          "Write a function that decodes a Base62 short code back to its 64-bit integer and extracts `(timestamp_ms, datacenter_id, machine_id, sequence)` using Twitter's epoch `1288834974657`.",
        ),
        hint: t(
          "`acc = acc * 62 + val(ch)` দিয়ে ডিকোড করো, তারপর `(id >> 22) + TW_EPOCH`, `(id >> 17) & 0x1F`, `(id >> 12) & 0x1F`, `id & 0xFFF` দিয়ে আনপ্যাক করো।",
          "Accumulate `acc = acc * 62 + val(ch)`, then unpack via `(id >> 22) + TW_EPOCH`, `(id >> 17) & 0x1F`, `(id >> 12) & 0x1F`, and `id & 0xFFF`.",
        ),
        lang: "rust",
        sampleSolution: `fn from_base62(s: &str) -> u64 {
    s.bytes().fold(0u64, |acc, b| {
        let v = match b {
            b'0'..=b'9' => (b - b'0') as u64,
            b'a'..=b'z' => (b - b'a' + 10) as u64,
            b'A'..=b'Z' => (b - b'A' + 36) as u64,
            _ => 0,
        };
        acc * 62 + v
    })
}

fn unpack_snowflake(id: u64) -> (u64, u64, u64, u64) {
    ((id >> 22) + 1_288_834_974_657, (id >> 17) & 31, (id >> 12) & 31, id & 4095)
}`,
      },
      nextBridge: {
        text: t(
          "ইনফ্রাস্ট্রাকচারের তিনটি মূল স্তম্ভ (KV Store, Snowflake, URL Shortener) এখন পরিষ্কার! এবার পরের অধ্যায়ে এগুলোকে কাজে লাগিয়ে পাঁচটি বিশাল প্রোডাক্ট আর্কিটেকচার দেখব: Notification System, News Feed Hybrid Fanout, WebSocket Chat + Presence, Top-K Trie Autocomplete এবং Chunked Delta-Sync Google Drive।",
          "With core infrastructure blocks locked in, let's compose them into five flagship product architectures next: Notification System, Hybrid News Feed Fanout, WebSocket Chat + Presence, Top-K Trie Autocomplete, and Chunked Delta-Sync Google Drive.",
        ),
        nextSlug: "sysdesign-feed-chat-drive-patterns",
        nextTitle: t(
          "বাস্তব প্রোডাক্ট আর্কিটেকচার: Notification, News Feed, Chat, Autocomplete ও Google Drive",
          "Product Architectures: Notification, News Feed, Chat, Autocomplete & Google Drive",
        ),
      },
    },
  },

  // =========================================================================
  // LESSON 612: sysdesign-feed-chat-drive-patterns
  // =========================================================================
  {
    slug: "sysdesign-feed-chat-drive-patterns",
    stageId: 5,
    order: 612,
    codeMode: "tri-lang",
    title: t(
      "বাস্তব প্রোডাক্ট আর্কিটেকচার: Notification, News Feed, WebSocket Chat, Trie Autocomplete ও Google Drive",
      "Real-World Product Patterns: Notification, News Feed, WebSocket Chat, Trie Autocomplete & Google Drive",
    ),
    shortTitle: t("Feed, Chat, Trie ও Drive", "Feed, Chat, Trie & Drive"),
    summary: t(
      "Alex Xu-এর Ch 10–15-এর পাঁচটি আইকনিক সিস্টেম ডিজাইন কেস স্টাডি: মাল্টি-চ্যানেল Notification System (APNS/FCM/SMS/Email, Dedupe, Retry, Opt-out), News Feed (Fanout-on-Write বনাম Fanout-on-Read হাইব্রিড + ৫-লেয়ার ক্যাশ), WebSocket Chat System (ZooKeeper Service Discovery, HBase/Cassandra, `cur_max_message_id`, Presence Heartbeat), Top-K Cached Trie Autocomplete (`<100ms`, Sampling, Smart Sharding) এবং Google Drive (Block Server Delta-Sync, ACID Metadata, Sync Conflict, Long Polling)।",
      "Five iconic product architectures from Alex Xu Ch 10–15: Multi-channel Notification System (APNS/FCM/SMS/Email, dedupe, retries, opt-out), News Feed (Hybrid Fanout-on-Write/Read + 5-layer cache), WebSocket Chat (ZooKeeper discovery, HBase/Cassandra, `cur_max_message_id`, Presence Heartbeat), Top-K Cached Trie Autocomplete (`<100ms`, sampling, smart sharding), and Google Drive (Block Server Delta-Sync, ACID metadata, sync conflicts, Long Polling).",
    ),
    readMinutes: 32,
    difficulty: "Advanced",
    prerequisites: ["sysdesign-kv-store-unique-id-url", "ddia-batch-stream-processing"],
    whyItMatters: t(
      "FAANG ও টপ টেক কোম্পানিগুলোর ৮০% সিস্টেম ডিজাইন ইন্টারভিউ ঘুরেফিরে এই পাঁচটি প্যাটার্নেরই ভিন্ন রূপ: অ্যাসিঙ্ক ইভেন্ট ডেলিভারি (Notification), সোশ্যাল ফ্যান-আউট (Feed), স্টেটফুল রিয়েল-টাইম কানেকশন (Chat), প্রিফিক্স র‍্যাঙ্কিং (Autocomplete), এবং স্ট্রং-কনসিস্টেন্সি ফাইল সিঙ্ক (Drive)। একবার এই ৫টির ট্রেডঅফ বুঝে ফেললে নতুন যেকোনো প্রোডাক্ট ডিজাইন করতে পারবে!",
      "Roughly 80% of real-world product design interviews remix these five core patterns: async multi-channel delivery (Notifications), social fan-out (News Feed), stateful real-time sockets (Chat), sub-100ms prefix search (Autocomplete), and strongly consistent chunked sync (Google Drive).",
    ),
    mentalModel: {
      heading: t(
        "৫টি প্রোডাক্ট প্যাটার্নের কোর মেকানিক্স ও আর্কিটেকচারাল ট্রেডঅফ",
        "Core Mechanics & Architectural Trade-offs Across 5 Flagship Products",
      ),
      paragraphs: [
        t(
          "**১. Notification System (Ch 10, pp. 151–165) ও News Feed Hybrid Fanout (Ch 11, pp. 166–177):** নোটিফিকেশন সিস্টেমে iOS (APNS), Android (FCM), SMS (Twilio) ও Email (SendGrid) চ্যানেলগুলোকে আলাদা **Message Queue + Worker** দিয়ে ডিকাপল করা হয়। ডেটা হারানো রোধে **Notification Log DB + Retry**, স্প্যাম ঠেকাতে **Opt-out Settings + Frequency Rate Limiting**, আর নেটওয়ার্কে *exactly-once* অসম্ভব হওয়ায় `event_id` দিয়ে **Deduplication** করা হয়। অন্যদিকে **News Feed**-এ (10M DAU, 5000 ফ্রেন্ড) সাধারণ ইউজারদের জন্য **Fanout-on-Write (Push)** পোস্ট পাবলিশের সাথে সাথেই ফ্রেন্ডদের `<post_id, user_id>` ক্যাশে বসিয়ে দেয় (রিড আল্ট্রা-ফাস্ট!), কিন্তু সেলিব্রিটিদের (লাখো ফলোয়ার) ক্ষেত্রে পুশ করলে **Hotkey/Fanout Storm** হয় — তাই সেলিব্রিটিদের জন্য **Fanout-on-Read (Pull)** মিলিয়ে **Hybrid Model** নেওয়া হয়। রিডের সময় ৫-লেয়ার ক্যাশ (News Feed, Content/Hot, Social Graph, Action, Counters) ও CDN থেকে ফুল পোস্ট হাইড্রেট হয়।",
          "**1. Notification System (Ch 10, pp. 151–165) & Hybrid News Feed (Ch 11, pp. 166–177):** Decouple iOS (APNS), Android (FCM), SMS (Twilio), and Email (SendGrid) via per-channel **Message Queues + Workers**. Guarantee zero lost notifications via a **Notification Log DB + Retries**, check **Opt-out Settings + Rate Limiting**, and guard against duplicates via `event_id` **Deduplication** (since true distributed exactly-once is impossible). For **News Feed**, **Fanout-on-Write (Push)** pre-populates friends' `<post_id, user_id>` caches for instant reads, while **Fanout-on-Read (Pull)** avoids hotkey storms for celebrities—combining into a **Hybrid Model** backed by a 5-layer cache (News Feed, Content, Social Graph, Action, Counters) and CDN.",
        ),
        t(
          "**২. WebSocket Chat System + Presence Heartbeat (Ch 12, pp. 178–199):** রিয়েল-টাইম চ্যাটে (50M DAU, 1-on-1 ও <=100 গ্রুপ) HTTP Polling ও Long Polling ব্যর্থ বা অপচয়ী — তাই পোর্ট 80/443-এ HTTP আপগ্রেড করে বাই-ডিরেকশনাল পারসিস্টেন্ট **WebSocket** ব্যবহৃত হয়। লগইন/প্রোফাইল থাকে **Stateless API**-তে, আর চ্যাট সার্ভারগুলো হয় **Stateful**; ক্লায়েন্টকে সেরা চ্যাট সার্ভার দিতে কাজ করে **Apache ZooKeeper (Service Discovery)**। চ্যাট হিস্ট্রি (1:1 read/write, বিশাল লং-টেইল) RDBMS-এ নয় বরং **Key-Value Store** (Facebook HBase, Discord Cassandra)-এ থাকে, যেখানে `(channel_id, message_id)` কী এবং `message_id` হয় Snowflake বা লোকাল সিকোয়েন্স। মাল্টি-ডিভাইস সিঙ্ক হয় প্রতিটি ডিভাইসের `cur_max_message_id` দিয়ে, আর ছোট গ্রুপে (<=500) মেসেজ প্রতিটি মেম্বারের **Inbox (Sync Queue)**-তে কপি হয়। টানেলে নেটওয়ার্ক বারবার যাওয়া-আসায় গ্রিন ডট যেন ফ্ল্যাপ না করে, সেজন্য **Presence Server**-এ ক্লায়েন্ট প্রতি `5s`-এ **Heartbeat** পাঠায় এবং `x = 30s` হার্টবিট না পেলে অফলাইন হয়!",
          "**2. WebSocket Chat + Presence Heartbeat (Ch 12, pp. 178–199):** For 50M DAU real-time messaging, bidirectional persistent **WebSockets** (upgraded from HTTP on port 80/443) beat polling and long polling. Auth/profile APIs remain **stateless**, while chat servers are **stateful**, assigned via **Apache ZooKeeper Service Discovery**. Massive 1:1 read/write chat history belongs in a **Key-Value Store** (HBase/Cassandra) keyed by `(channel_id, message_id)` with Snowflake or local sequence IDs. Multi-device sync tracks `cur_max_message_id` per device, and small groups copy messages to each member's inbox queue. To prevent online indicators from flapping in tunnels, clients emit a **Heartbeat** (e.g., every 5s) and **Presence Servers** mark offline only after `x = 30s` of silence.",
        ),
        t(
          "**৩. Search Autocomplete — Top-K Cached Trie (`<100ms`, Ch 13, pp. 200–219):** 10M DAU, গড়ে 10 সার্চ/দিন, 20 ক্যারেক্টার/সার্চ মানে **`~24,000 QPS` (Peak `48,000 QPS`)**, এবং ফেসবুকের স্টাডি অনুযায়ী রেসপন্স **`<100ms`** না হলে টাইপিং আটকে যায়! বেসিক **Trie**-তে প্রিফিক্স খুঁজে পুরো সাবট্রি ট্র্যাভার্স ও সর্ট করা `O(p) + O(c) + O(c log c)` — যা বড় ট্রিতে অতি ধীর। দুটি ম্যাজিক অপটিমাইজেশন সময়কে **`O(1)`**-এ নামায়: (১) প্রিফিক্সের সর্বোচ্চ দৈর্ঘ্য `p <= 50` সীমিত করা, এবং (২) **প্রতিটি Trie নোডেই ওই প্রিফিক্সের Top-5 কোয়েরি ক্যাশ করে রাখা** (Space-for-Time trade-off)! প্রতি সার্চে লাইভ Trie আপডেট না করে **1-in-N Data Sampling** দিয়ে অ্যানালিটিক্স লগ জমিয়ে অফলাইন ওয়ার্কারে সাপ্তাহিক (weekly) Trie স্ন্যাপশট রিবিল্ড করা হয়, সাথে থাকে অশ্লীল/ক্ষতিকর সাজেশন আটকাতে **Filter Layer**, ব্রাউজার ক্যাশ (`Cache-Control: private, max-age=3600`), এবং অসমান অক্ষর ডিস্ট্রিবিউশনের (`s` বনাম `u-z`) জন্য হিস্টোরিক্যাল ডেটাভিত্তিক **Shard Map Manager**।",
          "**3. Search Autocomplete — Top-K Cached Trie (`<100ms`, Ch 13, pp. 200–219):** At 10M DAU (`~24k QPS`, `48k peak`), suggestions must return within **`100ms`**. Naive Trie lookup + subtree DFS + sort takes `O(p) + O(c) + O(c log c)`. Two optimizations collapse lookup to **`O(1)`**: cap max prefix length `p <= 50`, and **cache the Top-5 queries directly on every Trie node** (classic space-for-time trade-off). Instead of mutating the Trie live on every query, use **1-in-N Data Sampling** to log queries and rebuild weekly snapshots offline, add a **Filter Layer** for unsafe terms, leverage browser caching (`Cache-Control: private, max-age=3600`), and balance uneven letter frequencies (`s` vs `u-z`) via a **Shard Map Manager**.",
        ),
        t(
          "**৪. Google Drive — Chunked Delta Sync, ACID Metadata ও Long Polling (Ch 15, pp. 244–263):** 10M DAU, 50M ইউজার × 10 GB = `500 PB` অ্যালোকেটেড স্পেস। ১০ GB ফাইল একবারে আপলোড বা ১ লাইন এডিটে পুরো ফাইল পাঠানো ব্যান্ডউইথ ধ্বংস করে — তাই **Block Servers** ফাইলকে ছোট ব্লকে ভেঙে, কম্প্রেস ও এনক্রিপ্ট করে S3-তে রাখে (মাল্টি-রিজিয়ন রেপ্লিকেশনসহ), এবং **Delta Sync** কেবল পরিবর্তিত ব্লকগুলোই (যেমন `block 2` ও `block 5`) ট্রান্সফার করে! একই হ্যাশওয়ালা ব্লক **Deduplicate** হয় আর পুরোনো নিষ্ক্রিয় ডেটা যায় সস্তা **Cold Storage (S3 Glacier)**-এ। আলাদা ক্লায়েন্টে একই ফাইল ভিন্ন দেখা অগ্রহণযোগ্য, তাই **Metadata DB**-তে নেটিভ **ACID Strong Consistency**-র জন্য রিলেশনাল DB (`User, Device, Namespace, File, File_version, Block`) ও রাইটে ক্যাশ ইনভ্যালিডেশন ব্যবহৃত হয়। **Sync Conflict**-এ যে ভার্সন আগে প্রসেস হয় সে জিতে, পরের ইউজার লোকাল ও সার্ভার দুই কপিই দেখে মার্জ/ওভাররাইড করে। আর ফাইল চেঞ্জ নোটিফিকেশনে WebSocket নয় বরং **Long Polling** বেছে নেওয়া হয় (Dropbox-এর মতো ~1M কানেকশন/মেশিন), কারণ ট্রাফিক একমুখী ও কম ফ্রিকোয়েন্ট! (আর Ch 14 YouTube-এর মতো বড় মিডিয়া পাইপলাইনে GOP চ্যাঙ্কিং, DAG ট্রান্সকোডিং ও Pre-signed S3 URL একই ডিকাপলিং নীতিই মানে।)",
          "**4. Google Drive — Chunked Delta Sync, ACID Metadata & Long Polling (Ch 15, pp. 244–263):** With 50M users × 10 GB (`500 PB` allocated), uploading whole files on every edit wastes massive bandwidth. **Block Servers** split files into chunks, compress and encrypt each block, store them in cross-region S3, and use **Delta Sync** to upload only modified blocks. Identical block hashes are **deduplicated**, and inactive data moves to **Cold Storage (S3 Glacier)**. Because users cannot tolerate divergent file views, **Metadata DB** uses a **Relational ACID** store (`User, Device, Namespace, File, File_version, Block`) with cache invalidation on writes. On **Sync Conflicts**, first-processed wins and the second user receives both copies to merge or override. Change alerts use **Long Polling** (not WebSocket) because updates are infrequent and unidirectional (handling ~1M connections/box per Dropbox)—echoing Ch 14 YouTube's GOP chunking, DAG transcoding, and pre-signed URL pipelines.",
        ),
      ],
      analogy: t(
        "Google Drive-এর Delta Sync হলো একটি ৫০০ পাতার বইয়ের মাত্র ২টি পাতা বদলে গেলে পুরো বই না ছাপিয়ে শুধু ওই ২টি পাতা নতুন করে প্রিন্ট করে লাগানো! আর Autocomplete-এর Top-K Cached Trie হলো ডিকশনারির প্রতিটি পাতার কোণায় আগে থেকেই ওই অক্ষরের ৫টি সবচেয়ে জনপ্রিয় শব্দ স্টিকি নোটে লিখে রাখা — পাতা উল্টানো মাত্রই `O(1)` সময়ে উত্তর হাজির!",
        "Google Drive's Delta Sync is like reprinting only the 2 edited pages of a 500-page book instead of the whole volume. And a Top-K Cached Trie is like sticking a note on every prefix tab with its top 5 popular words pre-sorted—instant `O(1)` lookup on every keystroke!",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "ধরো একটা চ্যাট অ্যাপে একজন ইউজার ৫ সেকেন্ড পরপর Presence Server-এ Heartbeat পাঠায়, আর অফলাইন থ্রেশহোল্ড `x = 30` সেকেন্ড। ইউজার সাবওয়ে টানেলে ঢুকে `18` সেকেন্ড নেটওয়ার্ক হারিয়ে আবার কানেক্ট হলো। তার বন্ধুদের স্ক্রিনে গ্রিন ডটটি কি অফলাইন হবে? আর Google Drive-এ নোটিফিকেশনের জন্য WebSocket-এর বদলে Long Polling বেছে নেওয়ার মূল দুটি কারণ কী?",
        "In a chat app with a `5s` heartbeat and a `30s` offline threshold, a user loses signal in a subway tunnel for `18s` and reconnects. Do friends see their green dot go offline? And why did Alex Xu choose Long Polling over WebSocket for Google Drive file-change notifications?",
      ),
      answer: t(
        "**না, অফলাইন হবে না!** `18s < 30s` হওয়ায় ইউজার থ্রেশহোল্ড পেরোনোর আগেই আবার হার্টবিট পাঠাবে — ফলে ফ্ল্যাপিং ও অপ্রয়োজনীয় Pub/Sub ফ্যান-আউট এড়ানো গেল। আর Google Drive-এ **Long Polling** নেওয়ার দুটি কারণ (Ch 15, pp. 259–260): (১) নোটিফিকেশন কমিউনিকেশন বাই-ডিরেকশনাল নয় (কেবল সার্ভার ক্লায়েন্টকে জানায়), এবং (২) চ্যাটের মতো ঘন ঘন মেসেজ বার্স্ট নেই — ফাইল পরিবর্তন তুলনামূলক বিরল।",
        "**No—they stay online!** Since `18s < 30s`, a fresh heartbeat arrives before timeout, eliminating status flapping and pub/sub storms. Google Drive chooses **Long Polling** (Ch 15, pp. 259–260) because (1) notifications are unidirectional (server→client only) and (2) file-change events are infrequent without chat-like bursts.",
      ),
    },
    visualizerId: "stream-pipeline",
    visualizerIntro: t(
      "অ্যাসিঙ্ক মেসেজ কিউ, ফ্যান-আউট ওয়ার্কার, চ্যাট সিঙ্ক ইনবক্স ও ডেল্টা ব্লক প্রসেসিং পাইপলাইন কীভাবে ইভেন্ট প্রবাহ ও ব্যাকপ্রেশার সামলায় — নিচের স্ট্রিম পাইপলাইন ভিজুয়ালাইজারে পর্যবেক্ষণ করো।",
      "Visualize how async message queues, fan-out workers, chat sync queues, and block pipelines stream events and absorb backpressure below.",
    ),
    codeExample: {
      title: t(
        "O(1) Top-K Cached Trie Autocomplete + Heartbeat Presence Tracker (C17, Rust, C#)",
        "O(1) Top-K Cached Trie Autocomplete + Heartbeat Presence Tracker in C17, Rust & C#",
      ),
      description: t(
        "Alex Xu Ch 13 (p. 209) ও Ch 12 (p. 195)-এর দুটি মূল ইঞ্জিন একসাথে: প্রতিটি Trie নোডে Top-K সাজেশন ক্যাশ করে `O(p)` (ক্যাপড `O(1)`) সময়ে অটোকমপ্লিট উত্তর দাও, এবং 30-সেকেন্ড হার্টবিট উইন্ডো দিয়ে Presence ট্র্যাক করো।",
        "Combining two core engines from Alex Xu Ch 13 (p. 209) and Ch 12 (p. 195): cache Top-K suggestions on every Trie node for `O(p)` (capped `O(1)`) lookups, and evaluate online presence via a 30s heartbeat window.",
      ),
      c: {
        code: `#include <stdbool.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define TOP_K 3

typedef struct { const char *word; int freq; } Entry;

typedef struct TrieNode {
    struct TrieNode *child[26];
    Entry top[TOP_K];
    int top_len;
} TrieNode;

static void update_top(TrieNode *node, const char *word, int freq) {
    for (int i = 0; i < node->top_len; i++) {
        if (strcmp(node->top[i].word, word) == 0) { node->top[i].freq = freq; goto sort; }
    }
    if (node->top_len < TOP_K) {
        node->top[node->top_len++] = (Entry){ word, freq };
    } else if (freq > node->top[TOP_K - 1].freq) {
        node->top[TOP_K - 1] = (Entry){ word, freq };
    }
sort:
    for (int i = node->top_len - 1; i > 0 && node->top[i].freq > node->top[i - 1].freq; i--) {
        Entry tmp = node->top[i]; node->top[i] = node->top[i - 1]; node->top[i - 1] = tmp;
    }
}

static void trie_insert(TrieNode *root, const char *word, int freq) {
    TrieNode *cur = root;
    for (size_t i = 0; word[i] && i < 50; i++) {
        int c = word[i] - 'a';
        if (c < 0 || c >= 26) continue;
        if (!cur->child[c]) cur->child[c] = calloc(1, sizeof(TrieNode));
        cur = cur->child[c];
        update_top(cur, word, freq); // Cache top-k at every prefix node!
    }
}

static bool is_online(uint64_t last_hb_sec, uint64_t now_sec, uint64_t timeout_sec) {
    return (now_sec >= last_hb_sec) && (now_sec - last_hb_sec <= timeout_sec);
}

int main(void) {
    TrieNode *root = calloc(1, sizeof(TrieNode));
    trie_insert(root, "tree", 10);
    trie_insert(root, "true", 35);
    trie_insert(root, "try", 29);
    trie_insert(root, "toy", 14);

    TrieNode *n = root->child['t' - 'a']->child['r' - 'a']; // O(p) lookup for "tr"
    printf("Autocomplete('tr'):");
    for (int i = 0; i < n->top_len; i++) printf(" [%s:%d]", n->top[i].word, n->top[i].freq);
    printf("\\nPresence(18s gap, 30s timeout)=%s | (35s gap)=%s\\n",
           is_online(100, 118, 30) ? "ONLINE" : "OFFLINE",
           is_online(100, 135, 30) ? "ONLINE" : "OFFLINE");
    return 0;
}`,
        note: t(
          "Alex Xu Ch 13 (p. 208)-এর হুবহু উদাহরণ (`tree:10, true:35, try:29`): প্রিফিক্স `'tr'`-এ কোনো সাবট্রি DFS না করেই `O(p)` = `O(1)` সময়ে `[true:35, try:29, tree:10]` পাওয়া গেল!",
          "Matches Alex Xu Ch 13 (p. 208) (`tree:10, true:35, try:29`): querying `'tr'` returns `[true:35, try:29, tree:10]` in `O(p)` = `O(1)` without traversing the subtree!",
        ),
        runCmd: "gcc -O2 -Wall -Wextra -std=c17 trie_presence.c -o trie_presence && ./trie_presence",
      },
      rust: {
        code: `use std::collections::HashMap;

const TOP_K: usize = 3;

#[derive(Default)]
struct TrieNode {
    children: HashMap<char, TrieNode>,
    top_k: Vec<(String, u32)>,
}

impl TrieNode {
    fn insert(&mut self, word: &str, freq: u32) {
        let mut cur = self;
        for ch in word.chars().take(50) {
            cur = cur.children.entry(ch).or_default();
            if let Some(item) = cur.top_k.iter_mut().find(|(w, _)| w == word) {
                item.1 = freq;
            } else {
                cur.top_k.push((word.to_string(), freq));
            }
            cur.top_k.sort_by(|a, b| b.1.cmp(&a.1));
            cur.top_k.truncate(TOP_K);
        }
    }

    fn suggest(&self, prefix: &str) -> &[(String, u32)] {
        let mut cur = self;
        for ch in prefix.chars().take(50) {
            match cur.children.get(&ch) {
                Some(next) => cur = next,
                None => return &[],
            }
        }
        &cur.top_k // Instant O(p) lookup!
    }
}

fn is_online(last_hb_sec: u64, now_sec: u64, timeout_sec: u64) -> bool {
    now_sec.saturating_sub(last_hb_sec) <= timeout_sec
}

fn main() {
    let mut root = TrieNode::default();
    for (w, f) in [("tree", 10), ("true", 35), ("try", 29), ("toy", 14)] {
        root.insert(w, f);
    }
    println!("Autocomplete('tr'): {:?}", root.suggest("tr"));
    println!("Presence(18s gap)={} | (35s gap)={}",
             is_online(100, 118, 30), is_online(100, 135, 30));
}`,
        note: t(
          "`HashMap<char, TrieNode>` ব্যবহার করায় Unicode (বাংলা বা অন্যান্য ভাষা, Alex Xu p. 218) অটোকমপ্লিটও সহজেই সাপোর্ট করে!",
          "Using `HashMap<char, TrieNode>` naturally extends autocomplete to Unicode/multilingual queries (Alex Xu p. 218).",
        ),
        runCmd: "rustc -O trie_presence.rs -o trie_presence && ./trie_presence",
      },
      csharp: {
        code: `using System;
using System.Collections.Generic;
using System.Linq;

class TrieNode
{
    public Dictionary<char, TrieNode> Children { get; } = new();
    public List<(string Word, int Freq)> TopK { get; } = new();
}

class ProductPatternsDemo
{
    static void Insert(TrieNode root, string word, int freq, int k = 3)
    {
        var cur = root;
        foreach (char ch in word.Take(50))
        {
            if (!cur.Children.TryGetValue(ch, out var next))
                cur.Children[ch] = next = new TrieNode();
            cur = next;
            int idx = cur.TopK.FindIndex(x => x.Word == word);
            if (idx >= 0) cur.TopK[idx] = (word, freq);
            else cur.TopK.Add((word, freq));
            cur.TopK.Sort((a, b) => b.Freq.CompareTo(a.Freq));
            if (cur.TopK.Count > k) cur.TopK.RemoveRange(k, cur.TopK.Count - k);
        }
    }

    static IReadOnlyList<(string Word, int Freq)> Suggest(TrieNode root, string prefix)
    {
        var cur = root;
        foreach (char ch in prefix.Take(50))
            if (!cur.Children.TryGetValue(ch, out cur!)) return Array.Empty<(string, int)>();
        return cur.TopK;
    }

    static bool IsOnline(long lastHbSec, long nowSec, long timeoutSec = 30) =>
        nowSec >= lastHbSec && (nowSec - lastHbSec) <= timeoutSec;

    static void Main()
    {
        var root = new TrieNode();
        Insert(root, "tree", 10); Insert(root, "true", 35);
        Insert(root, "try", 29);  Insert(root, "toy", 14);

        Console.WriteLine("Autocomplete('tr'): " +
            string.Join(", ", Suggest(root, "tr").Select(x => $"{x.Word}:{x.Freq}")));
        Console.WriteLine($"Presence(18s)={IsOnline(100, 118)} | (35s)={IsOnline(100, 135)}");
    }
}`,
        note: t(
          "প্রোডাকশনে এই Trie স্ন্যাপশট অফলাইন ওয়ার্কারে তৈরি করে read-only রেপ্লিকায় লোড করলে রিড পাথে কোনো লক ছাড়াই 48k+ QPS সার্ভ করা যায়।",
          "Building the Trie snapshot offline and serving it read-only lets query servers hit 48k+ QPS with zero read-path locking.",
        ),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: t("Notification + News Feed: অ্যাসিঙ্ক কিউ, Dedupe এবং Hybrid Fanout", "Notification + News Feed: Async Queues, Dedupe & Hybrid Fanout"),
        detail: t(
          "নোটিফিকেশনে `event_id` dedupe + log DB + opt-out চেক বাধ্যতামূলক; News Feed-এ সাধারণ ইউজারে Push ও সেলিব্রিটিতে Pull মিলিয়ে Hybrid Fanout হট-কী থামায়।",
          "Notifications rely on `event_id` deduplication, log DBs, and opt-out checks; News Feed combines Push for regular users with Pull for celebrities to prevent hotkey storms.",
        ),
      },
      {
        title: t("Chat System: Stateful WebSocket + ZooKeeper + HBase/Cassandra + Heartbeat", "Chat System: Stateful WebSocket + ZooKeeper + KV Store + Heartbeat"),
        detail: t(
          "চ্যাট সার্ভার স্টেটফুল (ZooKeeper দিয়ে অ্যাসাইন), হিস্ট্রি KV স্টোরে `(channel_id, message_id)` কী-তে, মাল্টি-ডিভাইস সিঙ্ক `cur_max_message_id`-তে, আর Presence হার্টবিট ফ্ল্যাপিং ঠেকায়।",
          "Stateful WebSocket servers discovered via ZooKeeper, KV chat history keyed by `(channel_id, message_id)`, per-device `cur_max_message_id` sync, and heartbeat presence to prevent flapping.",
        ),
      },
      {
        title: t("Autocomplete: প্রতিটি Trie নোডে Top-K ক্যাশ = `O(1)` লুকআপ", "Autocomplete: Caching Top-K Per Trie Node = `O(1)` Lookup"),
        detail: t(
          "প্রিফিক্স ক্যাপ `p<=50` + প্রতি নোডে Top-5 ক্যাশ + 1-in-N স্যাম্পলিংয়ে অফলাইন রিবিল্ড + ফিল্টার লেয়ার + স্মার্ট শার্ড ম্যাপ দিয়ে `<100ms` লেটেন্সি মেলে।",
          "Prefix cap `p<=50`, Top-5 cached per node, offline rebuilds from 1-in-N sampled logs, a filter layer, and smart sharding deliver `<100ms` suggestions.",
        ),
      },
      {
        title: t("Google Drive: Block Server Delta-Sync + ACID Metadata + Long Polling", "Google Drive: Block Server Delta-Sync + ACID Metadata + Long Polling"),
        detail: t(
          "ব্লক স্প্লিটিং, ডেল্টা সিঙ্ক, কম্প্রেশন/এনক্রিপশন ও হ্যাশ ডিডুপ্লিকেশন ব্যান্ডউইথ ও স্টোরেজ বাঁচায়; রিলেশনাল ACID মেটাডেটা স্ট্রং কনসিস্টেন্সি দেয়; আর একমুখী বিরল আপডেটে Long Polling সেরা।",
          "Chunked delta sync, compression/encryption, and block deduplication slash bandwidth and storage; relational ACID metadata guarantees strong consistency; and Long Polling fits infrequent unidirectional alerts.",
        ),
      },
    ],
    tradeoffs: [
      {
        label: t("হাই-কনকারেন্সি WebSocket / Long Polling কানেকশন (1M+)", "High-Concurrency WebSocket / Long Polling Connections (1M+)"),
        c: t("`epoll`/`kqueue` ইভেন্ট লুপে সর্বনিম্ন পার-কানেকশন RAM (~4–8 KB), তবে ম্যানুয়াল প্রোটোকল স্টেট মেশিন জটিল।", "Minimal per-connection RAM (~4–8 KB) on `epoll`/`kqueue`, but complex manual protocol state machines."),
        rust: t("`tokio-tungstenite` দিয়ে অ্যাসিঙ্ক স্ট্যাকলেস টাস্কে ~10 KB/কানেকশনে মেমরি-সেফ ১০ লক্ষ কানেকশন।", "Stackless async tasks with `tokio-tungstenite` comfortably hold ~1M connections safely at ~10 KB/conn."),
        csharp: t("ASP.NET Core SignalR / `System.Net.WebSockets` অত্যন্ত প্রোডাক্টিভ ও স্কেলেবল, তবে মিলিয়ন কানেকশনে সকেট বাফার পুলিং (`ArrayPool`) টিউন করতে হয়।", "ASP.NET Core SignalR / `WebSockets` are very productive and scalable; tune `ArrayPool` buffer pooling at 1M+ sockets."),
      },
      {
        label: t("ইন-মেমরি Top-K Trie সার্ভার ও ব্লক হ্যাশিং", "In-Memory Top-K Trie Serving & Block Hashing"),
        c: t("ডাবল-অ্যারে Trie ও SIMD SHA-256 ব্লক হ্যাশিংয়ে সর্বোচ্চ ক্যাশ লোকালিটি ও স্পিড।", "Double-array Tries and SIMD SHA-256 block hashing yield maximum cache locality and speed."),
        rust: t("ইমিউটেবল `Arc<Trie>` স্ন্যাপশট সোয়াপ (`arc-swap`) দিয়ে জিরো-ডাউনটাইম ও জিরো-লক সাপ্তাহিক Trie আপডেট।", "Atomic `Arc<Trie>` snapshot swapping enables zero-downtime, lock-free weekly Trie updates."),
        csharp: t("`FrozenDictionary` / ইমিউটেবল রেফারেন্স সোয়াপ দিয়ে লক-ফ্রি রিড ও বিল্ট-ইন `SHA256.HashData` দিয়ে দ্রুত ব্লক ডিডুপ্লিকেশন।", "`FrozenDictionary` / atomic reference swap gives lock-free reads, and `SHA256.HashData` speeds up block dedupe."),
      },
    ],
    quiz: [
      {
        id: "sd3-q1",
        question: t(
          "Alex Xu Ch 10 অনুযায়ী, একটি ডিস্ট্রিবিউটেড Notification System কি গ্যারান্টি দিতে পারে যে ইউজার প্রতিটি নোটিফিকেশন 'exactly once' (ঠিক একবার) পাবে?",
          "According to Alex Xu Ch 10, can a distributed Notification System strictly guarantee 'exactly once' delivery?",
        ),
        options: [
          t("হ্যাঁ, শুধু TCP ব্যবহার করলেই exactly-once নিশ্চিত হয়ে যায়।", "Yes, simply using TCP guarantees exactly-once delivery."),
          t("হ্যাঁ, Message Queue বসালে কখনোই ডুপ্লিকেট হয় না।", "Yes, adding a message queue completely prevents duplicates."),
          t("হ্যাঁ, যদি Push Notification-এর বদলে শুধু Email পাঠানো হয়।", "Yes, as long as Email is used instead of Mobile Push."),
          t("না — ডিস্ট্রিবিউটেড নেটওয়ার্কে ডুপ্লিকেট ঘটতে পারে, তাই `event_id` দিয়ে Deduplication মেকানিজম বসিয়ে ডুপ্লিকেট কমানো হয়।", "No — distributed retries can cause duplicates, so we introduce an `event_id` deduplication mechanism to minimize duplicate delivery."),
        ],
        correctIndex: 3,
        explanation: t(
          "Alex Xu Ch 10 (p. 160): ডিস্ট্রিবিউটেড সিস্টেমে true exactly-once delivery সম্ভব নয়; ডেটা লস ঠেকাতে log DB + retry ব্যবহার হয়, আর ডুপ্লিকেট কমাতে `event_id` dedupe চেক করা হয়।",
          "Alex Xu Ch 10 (p. 160): True exactly-once delivery is impossible in distributed networks; we combine durable log + retries (no loss) with `event_id` deduplication.",
        ),
      },
      {
        id: "sd3-q2",
        question: t(
          "News Feed সিস্টেমে (Alex Xu Ch 11) কেন শুধুমাত্র Fanout-on-Write (Push) ব্যবহার না করে Hybrid Model নেওয়া হয়?",
          "In a News Feed system (Alex Xu Ch 11), why is a Hybrid Model preferred over pure Fanout-on-Write (Push)?",
        ),
        options: [
          t("কারণ সাধারণ ইউজারদের জন্য Push ফাস্ট রিড দেয়, কিন্তু লাখো ফলোয়ারওয়ালা সেলিব্রিটিদের পুশ করলে Hotkey/Fanout ওভারলোড হয় — তাই সেলিব্রিটিদের পোস্ট Pull-on-read করা হয়।", "Push gives instant reads for normal users, whereas pushing celebrity posts to millions triggers hotkey/fanout overload—so celebrity posts are pulled on read."),
          t("কারণ Fanout-on-Write রিড লেটেন্সি বাড়িয়ে O(N^2) করে দেয়।", "Because Fanout-on-Write makes news feed reads O(N^2)."),
          t("কারণ Graph Database কেবল সেলিব্রিটিদের আইডিই স্টোর করতে পারে।", "Because graph databases can only store celebrity IDs."),
          t("কারণ News Feed ক্যাশে ছবি ও ভিডিওর পুরো বাইনারি ফাইল রাখা বাধ্যতামূলক।", "Because the news feed cache must store full binary images and videos."),
        ],
        correctIndex: 0,
        explanation: t(
          "Alex Xu Ch 11 (pp. 172–173): Push মডেল রিড ফাস্ট করে কিন্তু সেলিব্রিটিতে hotkey সমস্যা তৈরি করে ও নিষ্ক্রিয় ইউজারে রিসোর্স অপচয় করে; Hybrid মডেল দুটির সেরা দিক একত্র করে।",
          "Alex Xu Ch 11 (pp. 172–173): Push speeds up reads but causes hotkey spikes for celebrities and wastes work on inactive users; the hybrid approach gets the best of both.",
        ),
      },
      {
        id: "sd3-q3",
        question: t(
          "Chat System-এ (Alex Xu Ch 12) একজন ইউজারের ফোন ও ল্যাপটপ — দুই ডিভাইসে নতুন মেসেজ সিঙ্ক রাখতে এবং চ্যাট হিস্ট্রি সংরক্ষণে কোন ডিজাইন ব্যবহৃত হয়?",
          "In a Chat System (Alex Xu Ch 12), how are messages synchronized across a user's multiple devices and where is chat history stored?",
        ),
        options: [
          t("সব ডিভাইসে একই সিঙ্গেল SQL `AUTO_INCREMENT` টেবিল থেকে `created_at` দিয়ে অর্ডার করা হয়।", "Ordered by `created_at` inside a single SQL `AUTO_INCREMENT` table shared across devices."),
          t("মেসেজ শুধু ক্লায়েন্টের ব্রাউজার লোকাল স্টোরেজে রাখা হয়, সার্ভারে নয়।", "Messages are kept only in client local storage, never on the server."),
          t("প্রতিটি ডিভাইস নিজস্ব `cur_max_message_id` ট্র্যাক করে এবং চ্যাট হিস্ট্রি Key-Value Store (যেমন HBase/Cassandra)-এ থাকে।", "Each device tracks its own `cur_max_message_id` while chat history is persisted in a Key-Value store (e.g., HBase/Cassandra)."),
          t("প্রতিটি ডিভাইস প্রতি ১ সেকেন্ডে পুরো চ্যাট হিস্ট্রি আবার ডাউনলোড করে।", "Every device re-downloads its entire chat history every second."),
        ],
        correctIndex: 2,
        explanation: t(
          "Alex Xu Ch 12 (pp. 187–192): `created_at` একই মিলিসেকেন্ডে ক্ল্যাশ করতে পারে তাই `message_id` দিয়ে অর্ডারিং হয়, বিশাল লং-টেইল ডেটা থাকে HBase/Cassandra-র মতো KV স্টোরে, আর প্রতিটি ডিভাইস `cur_max_message_id`-এর বড় মেসেজগুলো সিঙ্ক করে।",
          "Alex Xu Ch 12 (pp. 187–192): Chat history lives in a KV store (HBase/Cassandra) ordered by unique `message_id` (not `created_at`), and each device syncs messages newer than its `cur_max_message_id`.",
        ),
      },
      {
        id: "sd3-q4",
        question: t(
          "Search Autocomplete সিস্টেমে (Alex Xu Ch 13) বেসিক Trie-এর `O(p) + O(c) + O(c log c)` কোয়েরি টাইমকে কীভাবে `O(1)`-এ নামিয়ে আনা হয়?",
          "In a Search Autocomplete system (Alex Xu Ch 13), how is basic Trie lookup reduced from `O(p) + O(c) + O(c log c)` down to `O(1)`?",
        ),
        options: [
          t("প্রতিটি কি-স্ট্রোকে SQL `LIKE 'prefix%' ORDER BY freq DESC LIMIT 5` চালিয়ে।", "Running SQL `LIKE 'prefix%' ORDER BY freq DESC LIMIT 5` on every keystroke."),
          t("সর্বোচ্চ প্রিফিক্স দৈর্ঘ্য `p` সীমিত করে (যেমন 50) এবং প্রতিটি Trie নোডেই ওই প্রিফিক্সের Top-K (5) জনপ্রিয় কোয়েরি ক্যাশ করে রেখে।", "Capping max prefix length `p` (e.g., 50) and caching the Top-K (5) most frequent queries directly inside every Trie node."),
          t("Trie থেকে সব ফ্রিকোয়েন্সি মুছে র‍্যান্ডম ৫টি শব্দ দেখিয়ে।", "Removing frequencies from the Trie and returning 5 random words."),
          t("প্রতিটি ইউজারের ব্রাউজারে পুরো ৫০ GB সার্চ ডাটাবেস ডাউনলোড করে।", "Downloading the entire 50 GB search database into every browser."),
        ],
        correctIndex: 1,
        explanation: t(
          "Alex Xu Ch 13 (p. 209): প্রিফিক্স দৈর্ঘ্য ক্যাপ করলে প্রিফিক্স খোঁজা `O(1)` হয়, আর প্রতি নোডে Top-5 ক্যাশ রাখলে সাবট্রি ট্র্যাভার্সাল ও সর্টিং বাদ পড়ে — মেমরির বিনিময়ে আল্ট্রা-ফাস্ট স্পিড!",
          "Alex Xu Ch 13 (p. 209): Capping prefix length makes finding the prefix node `O(1)`, and caching Top-5 at every node eliminates subtree traversal and sorting.",
        ),
      },
      {
        id: "sd3-q5",
        question: t(
          "Google Drive ডিজাইনে (Alex Xu Ch 15) বড় ফাইল এডিট করলে ব্যান্ডউইথ ও স্টোরেজ খরচ কমাতে Block Servers এবং Storage টিয়ারে কোন কৌশলগুলো ব্যবহৃত হয়?",
          "In Google Drive's design (Alex Xu Ch 15), which techniques in Block Servers and Storage minimize network bandwidth and storage cost on file edits?",
        ),
        options: [
          t("ফাইলকে ব্লকে ভাগ করে Delta Sync (শুধু পরিবর্তিত ব্লক আপলোড), ব্লক কম্প্রেশন/এনক্রিপশন, হ্যাশ দিয়ে ব্লক ডিডুপ্লিকেশন এবং পুরোনো ডেটা Cold Storage (S3 Glacier)-এ সরানো।", "Splitting files into blocks for Delta Sync (uploading only modified blocks), block compression/encryption, hash-based deduplication, and moving inactive data to Cold Storage (S3 Glacier)."),
          t("প্রতিটি ক্যারেক্টার টাইপ করার সাথে সাথে পুরো 10 GB ফাইল নতুন করে আপলোড করা।", "Re-uploading the entire 10 GB file on every character edit."),
          t("ফাইল মেটাডেটা ইভেনচুয়ালি কনসিস্টেন্ট ক্যাশে রেখে ডেটাবেস বাদ দেওয়া।", "Dropping the metadata database and keeping file trees only in an eventually consistent cache."),
          t("সব ফাইল রিভিশন অনন্তকাল হট RAM ক্যাশে জমিয়ে রাখা।", "Keeping every file revision forever in hot RAM cache."),
        ],
        correctIndex: 0,
        explanation: t(
          "Alex Xu Ch 15 (pp. 255–260): Block Servers চ্যাঙ্কিং, ডেল্টা সিঙ্ক, কম্প্রেশন ও এনক্রিপশন করে ব্যান্ডউইথ বাঁচায়; আর ব্লক হ্যাশ ডিডুপ্লিকেশন, ভার্সন লিমিট ও S3 Glacier স্টোরেজ খরচ কমায়।",
          "Alex Xu Ch 15 (pp. 255–260): Block servers cut bandwidth via chunking, delta sync, and compression/encryption, while block deduplication, version limits, and S3 Glacier cut storage cost.",
        ),
      },
      {
        id: "sd3-q6",
        question: t(
          "Google Drive-এ (Alex Xu Ch 15) দুইজন ইউজার একই সময়ে একই ফাইল এডিট করলে Sync Conflict কীভাবে সমাধান করা হয়, এবং মেটাডেটার জন্য কেন Relational DB নেওয়া হয়?",
          "In Google Drive (Alex Xu Ch 15), how are concurrent Sync Conflicts resolved and why is a Relational DB chosen for Metadata?",
        ),
        options: [
          t("শেষের রাইট নীরবে প্রথম রাইটকে মুছে দেয়; NoSQL নেওয়া হয় কারণ ACID দরকার নেই।", "Last-write-wins silently overwrites the first edit; NoSQL is used since ACID isn't needed."),
          t("দুটো ফাইলই ডিলিট করে ইউজারকে আবার লিখতে বলা হয়।", "Both edits are deleted and users must re-upload from scratch."),
          t("সব ফাইল লক করে সারা বিশ্বে একসাথে মাত্র একজন ইউজারকে Drive ব্যবহার করতে দেওয়া হয়।", "A global lock allows only one user worldwide to edit Drive at a time."),
          t("যে ভার্সন আগে প্রসেস হয় সে জিতে এবং পরের ইউজার Conflict পায় (লোকাল ও সার্ভার দুই কপি দেখে মার্জ/ওভাররাইড করে); আর নেটিভ ACID Strong Consistency-র জন্য Relational DB নেওয়া হয়।", "First-processed version wins while the second user receives a conflict with both copies to merge/override; a Relational DB provides native ACID strong consistency."),
        ],
        correctIndex: 3,
        explanation: t(
          "Alex Xu Ch 15 (pp. 251–252, 256): ফাইল মেটাডেটায় স্ট্রং কনসিস্টেন্সি অপরিহার্য বলে নেটিভ ACID-সমৃদ্ধ Relational DB বেছে নেওয়া হয়, আর কনফ্লিক্টে ডেটা না হারিয়ে দ্বিতীয় ইউজারকে উভয় ভার্সন দেখিয়ে মার্জ/ওভাররাইড অপশন দেওয়া হয়।",
          "Alex Xu Ch 15 (pp. 251–252, 256): Native ACID in a relational DB ensures strong metadata consistency, and first-processed-wins conflict handling preserves both copies so zero user edits are silently lost.",
        ),
      },
    ],
    furtherReading: [
      {
        title: "System Design Interview – An Insider's Guide (Vol. 1 / 2nd Ed.)",
        author: "Alex Xu",
        section: t(
          "Ch 10: Notification (pp. 151–165), Ch 11: News Feed (pp. 166–177), Ch 12: Chat (pp. 178–199), Ch 13: Autocomplete (pp. 200–219), Ch 14: YouTube (pp. 220–243), Ch 15: Google Drive (pp. 244–263)",
          "Ch 10: Notification (pp. 151–165), Ch 11: News Feed (pp. 166–177), Ch 12: Chat (pp. 178–199), Ch 13: Autocomplete (pp. 200–219), Ch 14: YouTube (pp. 220–243), Ch 15: Google Drive (pp. 244–263)",
        ),
      },
      {
        title: "How Discord Stores Billions of Messages & How We've Scaled Dropbox",
        author: "Discord Engineering / Dropbox (cited in Alex Xu Ch 12 & Ch 15)",
        section: t(
          "KV Chat Storage Partitioning (`channel_id, message_id`) & 1M+ Long-Poll Connections per Server",
          "KV Chat Storage Partitioning (`channel_id, message_id`) & 1M+ Long-Poll Connections per Server",
        ),
      },
    ],
    deepChapter: {
      primer: {
        title: t("টার্মিনোলজি প্রাইমার: ৫টি প্রোডাক্ট আর্কিটেকচারের ৬টি কোর টার্ম", "Terminology Primer: 6 Core Terms Across 5 Product Architectures"),
        intro: t(
          "এই ৬টি মেকানিজম একসাথে বুঝলেই আধুনিক কনজিউমার ও এন্টারপ্রাইজ অ্যাপের স্কেলিং ডিজাইন পরিষ্কার হয়ে যায়।",
          "These 6 mechanisms form the backbone of modern consumer and enterprise product architectures.",
        ),
        terms: [
          {
            term: "Fanout-on-Write vs Fanout-on-Read",
            meaning: t(
              "পোস্ট করার সময়ই ফ্রেন্ডদের ফিড ক্যাশে পুশ করা বনাম রিডের সময় অন-ডিমান্ড পুল করা (সেলিব্রিটিতে Hybrid)।",
              "Pre-populating friend feed caches at publish time vs pulling on demand at read time (Hybrid for celebrities).",
            ),
          },
          {
            term: "Service Discovery (ZooKeeper)",
            meaning: t(
              "সব স্টেটফুল চ্যাট সার্ভার রেজিস্টার রাখে এবং লোকেশন ও লোড দেখে ক্লায়েন্টকে সেরা WebSocket সার্ভার অ্যাসাইন করে।",
              "Registry of stateful chat servers that recommends the best WebSocket server based on region and capacity.",
            ),
          },
          {
            term: "Presence Heartbeat",
            meaning: t(
              "প্রতি কয়েক সেকেন্ডে (যেমন 5s) ক্লায়েন্টের 'আমি আছি' সিগন্যাল — `x` সেকেন্ড (30s) না এলে তবেই অফলাইন মার্ক হয়।",
              "Periodic client liveness ping (e.g., 5s); users flip offline only after `x` seconds (30s) of silence.",
            ),
          },
          {
            term: "Top-K Cached Trie",
            meaning: t(
              "প্রতিটি প্রিফিক্স নোডে শীর্ষ `k` জনপ্রিয় কোয়েরি সংরক্ষণ করে সাবট্রি ট্র্যাভার্সাল ছাড়াই `O(1)` অটোকমপ্লিট।",
              "Prefix tree storing top `k` popular queries at every node for `O(1)` lookup without subtree traversal.",
            ),
          },
          {
            term: "Delta Sync (Block Servers)",
            meaning: t(
              "ফাইল পরিবর্তনে পুরো ফাইল নয়, কেবল যে ব্লকগুলোর হ্যাশ বদলেছে শুধু সেগুলোই কম্প্রেস ও এনক্রিপ্ট করে আপলোড করা।",
              "Uploading only the blocks whose hashes changed on edit, compressed and encrypted by block servers.",
            ),
          },
          {
            term: "Deduplication (`event_id` & Block Hash)",
            meaning: t(
              "নোটিফিকেশনে `event_id` দেখে ডুপ্লিকেট বাদ দেওয়া, আর ড্রাইভে একই হ্যাশের ব্লক একবারই স্টোর করে স্পেস বাঁচানো।",
              "Dropping duplicate notifications by `event_id`, and storing identical file blocks once by content hash.",
            ),
          },
        ],
      },
      naiveExample: {
        heading: t("নাঈভ চেষ্টা: কানেকশন ড্রপেই অফলাইন মার্ক করা + প্রতি কি-স্ট্রোকে ফুল Trie DFS", "Naive Approach: Instant Disconnect = Offline + Full Trie DFS per Keystroke"),
        intro: t(
          "দুটি সাধারণ ভুল: (১) সাবওয়ে টানেলে ১ সেকেন্ড নেট গেলেই ইউজারকে অফলাইন করে ৫০০ বন্ধুকে Pub/Sub ইভেন্ট পাঠানো, এবং (২) ইউজার `'a'` টাইপ করতেই Trie-এর লাখো চাইল্ড নোড DFS করে সর্ট করা!",
          "Two classic blunders: (1) flipping a user offline on every 1-second mobile drop and fanning out 500 pub/sub events, and (2) running a full subtree DFS + sort across millions of Trie nodes when the user types `'a'`!",
        ),
        lang: "csharp",
        code: `// BAD 1: Flaps online/offline in tunnels -> storms pub/sub!
ws.OnDisconnect += (uid) => presencePubSub.BroadcastOfflineToAllFriends(uid);

// BAD 2: O(c log c) on every keystroke ("a" visits millions of nodes -> >500ms stutter!)
List<string> NaiveSuggest(TrieNode root, string prefix) {
    var all = CollectEntireSubtreeDfs(FindNode(root, prefix));
    return all.OrderByDescending(x => x.Freq).Take(5).ToList();
}`,
        output: `Tunnel commute -> 40 online/offline storms in 2 min!
User types 'a' -> 680ms lag (breaches 100ms autocomplete budget by 6.8x!)`,
        whyItFailed: [
          t("মোবাইল নেটওয়ার্কে ক্ষণস্থায়ী ড্রপ স্বাভাবিক; হার্টবিট বাফার না থাকলে Presence সিস্টেম ওভারলোড হয়।", "Brief mobile drops are routine; without a heartbeat timeout buffer, presence pub/sub melts down."),
          t("এক অক্ষরের প্রিফিক্সে পুরো সাবট্রি ট্র্যাভার্স করলে `100ms` বাজেট ভেঙে স্টাটারিং হয়।", "Traversing the whole subtree on 1-char prefixes destroys the `100ms` interactive latency budget."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: News Feed Hybrid Fanout রাউটার + `<post_id, user_id>` ক্যাশ", "Step 1: News Feed Hybrid Fanout & Compact ID Cache"),
          explain: t(
            "ফিড ক্যাশে পুরো পোস্ট অবজেক্ট নয়, কেবল `<post_id, user_id>` আইডি রেখে মেমরি বাঁচাও, আর সেলিব্রিটিদের Pull-on-read-এ পাঠাও।",
            "Store only `<post_id, user_id>` pairs in the news feed cache to stay memory-light, routing celebrities to read-time merge.",
          ),
          lang: "rust",
          code: `fn publish_post(author: u64, post_id: u64, friends: &[u64], is_celeb: bool) {
    save_post_db_and_cache(post_id, author);
    if !is_celeb {
        enqueue_fanout_ids(friends, post_id); // Store only IDs in feed cache!
    }
} // On read: fetch feed IDs + pull followed celebs + hydrate from User/Post caches`,
          output: `Regular user (400 friends): 400 lightweight ID appends in Redis (<5ms)
Celebrity (20M followers): 0 push writes -> merged lazily on follower read!`,
          breakdown: [
            t("ফিড ক্যাশে শুধু আইডি রাখলে র‍্যাম খরচ ১০×–৫০× কমে (Alex Xu Ch 11, p. 173)।", "Caching only IDs cuts feed memory by 10x–50x (Alex Xu Ch 11, p. 173)."),
            t("মিউট বা হাইড করা ফ্রেন্ডদের ফ্যান-আউটের আগেই ইউজার সেটিংস থেকে ফিল্টার করা হয়।", "Muted/hidden friends are filtered out before pushing to their feed queues."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: Chat মাল্টি-ডিভাইস সিঙ্ক (`cur_max_message_id`)", "Step 2: Chat Multi-Device Sync via `cur_max_message_id`"),
          explain: t(
            "প্রতিটি ডিভাইস (ফোন, ল্যাপটপ) তার সর্বশেষ দেখা `cur_max_message_id` মনে রাখে; অনলাইনে এলে KV স্টোর থেকে এর বড় সব মেসেজ টেনে সিঙ্ক করে নেয়।",
            "Each device tracks its own `cur_max_message_id`; on reconnect it pulls every message for that recipient with a larger ID from the KV store.",
          ),
          lang: "csharp",
          code: `List<ChatMsg> SyncDevice(long userId, long curMaxMsgId, IChatKvStore kv) =>
    kv.QueryRange(recipientId: userId, minExclusiveMsgId: curMaxMsgId);`,
          output: `Phone  (cur_max=502) -> fetches [503, 504]
Laptop (cur_max=498) -> fetches [499..504] (independent sync cursor!)`,
          breakdown: [
            t("Snowflake বা লোকাল মনোটনিক `message_id` থাকায় রেঞ্জ কোয়েরি নিখুঁত অর্ডারে ফেরে।", "Monotonic `message_id` guarantees exact message ordering across devices."),
            t("রিসিপিয়েন্ট অফলাইন থাকলে চ্যাট সার্ভার Push Notification সার্ভারে ইভেন্ট পাঠায়।", "Offline recipients get alerted via the Push Notification service (Ch 10 + Ch 12)."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: Autocomplete ফিল্টার লেয়ার ও স্মার্ট শার্ডিং", "Step 3: Autocomplete Filter Layer & Smart Shard Map"),
          explain: t(
            "অশ্লীল/বিপজ্জনক সাজেশন তাৎক্ষণিক আটকাতে Trie Cache-এর সামনে ফিল্টার লেয়ার বসাও, আর `'c'` বনাম `'x'` অসমান ডেটা ব্যালেন্স করতে Shard Map Manager রাখো।",
            "Place a filter layer in front of the Trie cache for instant policy enforcement, and use a Shard Map Manager to balance skewed letter frequencies.",
          ),
          lang: "c",
          code: `const char *route_trie_shard(char first_ch) {
    // Historical distribution: 's' alone equals 'u'..'z' combined (Alex Xu p. 217)
    if (first_ch == 's') return "trie-shard-s";
    if (first_ch >= 'u' && first_ch <= 'z') return "trie-shard-u-to-z";
    return "trie-shard-default";
}`,
          output: `prefix="system" -> trie-shard-s
prefix="zebra"  -> trie-shard-u-to-z (balanced load!)`,
          breakdown: [
            t("ফিল্টার লেয়ার তাৎক্ষণিক ব্লক করে, আর অ্যাসিঙ্কভাবে DB থেকে মুছে পরের সাপ্তাহিক রিবিল্ডে Trie পরিষ্কার হয়।", "The filter layer blocks immediately while async DB deletion cleans the next weekly rebuild."),
            t("হিস্টোরিক্যাল কোয়েরি ডিস্ট্রিবিউশন দেখে শার্ড ভাগ করলে হট শার্ড তৈরি হয় না।", "Data-driven shard ranges prevent letter-frequency hot shards."),
          ],
        },
        {
          stepTitle: t("ধাপ ৪: Google Drive Delta Sync ও কনটেন্ট-হ্যাশ ব্লক ডিডুপ্লিকেশন", "Step 4: Google Drive Delta Sync & Content-Hash Block Dedupe"),
          explain: t(
            "ফাইলের প্রতিটি ব্লকের SHA-256 হ্যাশ বের করো; সার্ভারে যে ব্লক হ্যাশগুলো আগে থেকেই আছে সেগুলো আর আপলোড করতে হয় না!",
            "Hash each file chunk with SHA-256; skip uploading any block whose hash already exists in the account's block store!",
          ),
          lang: "rust",
          code: `fn delta_blocks_to_upload<'a>(
    local_hashes: &'a [String],
    server_known: &std::collections::HashSet<String>,
) -> Vec<&'a String> {
    local_hashes.iter().filter(|h| !server_known.contains(*h)).collect()
}`,
          output: `100-block file edited -> only 2 block hashes changed -> 98% bandwidth saved!`,
          breakdown: [
            t("ব্লক হ্যাশ এক হলে অ্যাকাউন্ট লেভেলে স্টোরেজ ডিডুপ্লিকেশনও ফ্রি-তে হয়ে যায় (Ch 15, p. 260)।", "Matching block hashes give account-level storage deduplication for free (Ch 15, p. 260)."),
            t("আপলোড চলাকালে মেটাডেটা `pending` থাকে; সব ব্লক S3-তে গেলে কলব্যাকে `uploaded` হয় ও Long Polling ক্লায়েন্টদের জানায়।", "Metadata starts `pending`, flips to `uploaded` on S3 callback, and triggers Long Polling clients."),
          ],
        },
      ],
      symbolWarning: {
        title: t("সতর্কতা: ৫টি প্রোডাক্টে যে ডিজাইন ভুলগুলো সবচেয়ে বেশি হয়", "Watch Out: The Most Common Design Mistakes Across These 5 Products"),
        items: [
          {
            symbol: "WebSocket vs Long Polling",
            context: t("Chat (Ch 12) বনাম Google Drive (Ch 15)", "Chat (Ch 12) vs Google Drive (Ch 15)"),
            meaning: t(
              "চ্যাটে বাই-ডিরেকশনাল হাই-ফ্রিকোয়েন্সি বার্স্ট আছে তাই WebSocket; ড্রাইভে ফাইল-চেঞ্জ নোটিফিকেশন একমুখী ও বিরল তাই Long Polling বেশি মানানসই!",
              "Chat needs bidirectional burst messaging (WebSocket); Drive change notifications are infrequent and unidirectional (Long Polling fits better)!",
            ),
          },
          {
            symbol: "created_at vs message_id",
            context: t("Chat মেসেজ অর্ডারিং (Ch 12, p. 187)", "Chat Message Ordering (Ch 12, p. 187)"),
            meaning: t(
              "দুটি মেসেজ একই মিলিসেকেন্ডে আসতে পারে, তাই অর্ডারিংয়ের জন্য `created_at` নয় — সবসময় ইউনিক সর্টেবল `message_id` ব্যবহার করো।",
              "Two messages can share the exact same `created_at` timestamp—always order chats by unique sortable `message_id`.",
            ),
          },
        ],
      },
      expressionInspector: [
        {
          expr: "10M * 10 queries/day * 20 chars / 86,400",
          type: "Autocomplete QPS (Alex Xu Ch 13, p. 202)",
          value: "~24,000 QPS (Peak ~48,000 QPS)",
          explanation: t(
            "প্রতিটি অক্ষর টাইপেই রিকোয়েস্ট যায় বলে সার্চ অটোকমপ্লিটে QPS বিশাল হয় — এজন্যই Top-K ক্যাশ, AJAX এবং ব্রাউজার ক্যাশ অপরিহার্য।",
            "Firing a request per keystroke multiplies QPS by ~20x, making Top-K node caching and browser caching mandatory.",
          ),
        },
        {
          expr: "Cache-Control: private, max-age=3600",
          type: "Autocomplete Browser Cache Header (Ch 13, p. 215)",
          value: "1-hour per-user browser cache",
          explanation: t(
            "`private` মানে শেয়ার্ড প্রক্সি ক্যাশ করবে না (শুধু ওই ইউজারের ব্রাউজার), আর `max-age=3600` মানে ১ ঘণ্টা রিপিট প্রিফিক্সে সার্ভার হিট হবে না।",
            "`private` restricts caching to the user's browser (no shared proxies), and `max-age=3600` eliminates repeat server hits for an hour.",
          ),
        },
      ],
      traps: [
        {
          title: t("ফাঁদ ১: ১,০০,০০০ মেম্বারের বিশাল গ্রুপে Presence Pub/Sub ফ্যান-আউট", "Trap 1: Presence Pub/Sub Fanout in a 100,000-Member Group"),
          severity: "perf",
          lang: "rust",
          incorrectCode: `// BAD: Every single login/logout in a 100k group emits 100,000 events!
fn on_status_change(uid: u64, group_members: &[u64]) {
    for &m in group_members { publish_ws_event(m, uid); } // O(N^2) storm!
}`,
          errorOutput: `1,000 users log in at 9:00 AM -> 100,000,000 presence events crush servers!`,
          correctCode: `fn on_status_change(uid: u64, group_size: usize, friends: &[u64]) {
    if group_size <= 500 {
        for &f in friends { publish_ws_event(f, uid); } // Fine for WeChat <= 500
    } // For huge groups: fetch online status lazily when user enters/refreshes!
}`,
          explanation: t(
            "Alex Xu Ch 12 (p. 197): ছোট গ্রুপে (যেমন WeChat <= 500) Pub/Sub ফ্যান-আউট চলে, কিন্তু বিশাল গ্রুপে ইউজার গ্রুপ খুললে বা রিফ্রেশ করলেই অন-ডিমান্ড অনলাইন স্ট্যাটাস ফেচ করতে হয়।",
            "Alex Xu Ch 12 (p. 197): Pub/sub status fanout works for small groups (<= 500), but huge groups must pull presence lazily on room entry or manual refresh.",
          ),
        },
        {
          title: t("ফাঁদ ২: প্রতিটি সার্চ কোয়েরিতে লাইভ Trie আপডেট করা", "Trap 2: Mutating the Live Trie on Every Search Query"),
          severity: "perf",
          lang: "csharp",
          incorrectCode: `// BAD: Acquires write lock & bubbles updates up to root 48,000 times/sec!
void OnSearchQuery(string q) {
    lock (trieLock) { UpdateNodeAndAllAncestors(root, q); } // Blocks all reads!
}`,
          errorOutput: `Read latency spikes from 5ms to 2,400ms under lock contention!`,
          correctCode: `// GOOD: Sample 1-in-N queries to Analytics Log -> Offline workers rebuild weekly -> atomic swap!
void OnSearchQuery(string q) {
    if (Random.Shared.Next(100) == 0) analyticsLog.AppendAsync(q);
}`,
          explanation: t(
            "Alex Xu Ch 13 (pp. 215–216): প্রতি নোডে Top-K ক্যাশ থাকায় একটি নোড আপডেট করলে রুট পর্যন্ত সব ancestor আপডেট করতে হয় — লাইভ ট্রাফিকে এটা করলে রিড পুরো ব্লক হয়ে যাবে!",
            "Alex Xu Ch 13 (pp. 215–216): Updating one Trie node requires bubbling Top-K changes all the way to the root—doing this live destroys read latency. Sample logs and rebuild offline.",
          ),
        },
        {
          title: t("ফাঁদ ৩: নোটিফিকেশন পাঠানোর আগে User Opt-out ও Rate Limit না দেখা", "Trap 3: Skipping Opt-out Settings & Rate Limiting in Notifications"),
          severity: "security",
          lang: "c",
          incorrectCode: `// BAD: Blasts push/SMS without checking opt_in or frequency cap!
void send_promo(uint64_t uid, const char *msg) {
    enqueue_sms(uid, msg); // Violates opt-out & burns Twilio SMS budget!
}`,
          errorOutput: `Users disable app notifications globally; compliance complaints & huge SMS bill!`,
          correctCode: `void send_promo(uint64_t uid, const char *event_id, const char *msg) {
    if (is_duplicate_event(event_id)) return;
    if (!user_opted_in(uid, CH_SMS) || exceeded_daily_cap(uid)) return;
    log_notification_db(event_id, uid);
    enqueue_sms(uid, msg);
}`,
          explanation: t(
            "Alex Xu Ch 10 (p. 161): Opt-out চেক ও ফ্রিকোয়েন্সি রেট লিমিটিং না রাখলে ইউজার বিরক্ত হয়ে অ্যাপের সব নোটিফিকেশনই বন্ধ করে দেয় এবং SMS খরচ আকাশে ওঠে।",
            "Alex Xu Ch 10 (p. 161): Skipping opt-out checks and frequency capping annoys users into disabling notifications permanently and wastes SMS spend.",
          ),
        },
      ],
      advancedDive: {
        heading: t("ডিপ ডাইভ: Direct-to-S3 বনাম Block Servers, ও YouTube CDN কস্ট অপটিমাইজেশন", "Deep Dive: Direct-to-S3 vs Block Servers & YouTube CDN Cost Optimization"),
        intro: t(
          "সিনিয়র ইন্টারভিউতে র‍্যাপ-আপ ধাপে এই দুটি আর্কিটেকচারাল ট্রেডঅফ বললে দুর্দান্ত সিগন্যাল তৈরি হয় (Ch 14, pp. 239–240; Ch 15, p. 262)।",
          "Highlighting these two production trade-offs during wrap-up sends a strong senior-level signal (Ch 14, pp. 239–240; Ch 15, p. 262).",
        ),
        blocks: [
          {
            title: t("১. Google Drive: ক্লায়েন্ট থেকে সরাসরি S3 আপলোড বনাম Block Servers (Ch 15, p. 262)", "1. Google Drive: Direct-to-S3 Upload vs Block Servers (Ch 15, p. 262)"),
            body: t(
              "ক্লায়েন্ট সরাসরি S3-এ আপলোড করলে নেটওয়ার্ক হপ একবার কমে (ফাস্ট আপলোড)। কিন্তু দুটি বড় অসুবিধা: (ক) চ্যাঙ্কিং, কম্প্রেশন ও এনক্রিপশন লজিক iOS, Android ও Web — তিন প্ল্যাটফর্মে আলাদা করে বানাতে ও মেইনটেইন করতে হয়, এবং (খ) ক্লায়েন্ট হ্যাক বা ম্যানিপুলেট করা সহজ হওয়ায় সার্ভার-নিয়ন্ত্রিত এনক্রিপশন লজিক ক্লায়েন্টে রাখা ঝুঁকিপূর্ণ। তাই সেন্ট্রালাইজড Block Servers নিরাপদ ও মেইনটেইনেবল।",
              "Direct client-to-S3 uploads transfer bytes once instead of twice, but force duplicating chunking/compression/encryption across iOS, Android, and Web—and expose encryption logic on untrusted client devices. Centralized Block Servers avoid both risks.",
            ),
          },
          {
            title: t("২. YouTube (Ch 14, pp. 222, 239–240): Long-Tail CDN খরচ বাঁচানো", "2. YouTube (Ch 14, pp. 222, 239–240): Taming Long-Tail CDN Costs"),
            body: t(
              "5M DAU × 5 ভিডিও × 0.3 GB × $0.02/GB = দিনে `$150,000` CDN খরচ! কিন্তু ভিডিও ভিউ **Long-tail distribution** মেনে চলে (অল্প কিছু ভিডিও জনপ্রিয়, বেশিরভাগই খুব কম দেখা হয়)। তাই কেবল জনপ্রিয় ভিডিও CDN-এ রাখা, কম জনপ্রিয় ছোট ভিডিও অন-ডিমান্ড এনকোড করা, রিজিয়নাল ভিডিও শুধু ওই রিজিয়নে রাখা এবং Netflix-এর মতো ISP পার্টনারশিপ করা বিশাল খরচ বাঁচায়।",
              "Serving 5M DAU × 5 videos × 0.3 GB at $0.02/GB costs `$150,000/day`! Because video views follow a **long-tail distribution**, serve only popular videos from CDN, encode rarely watched short clips on demand, restrict regional videos to local regions, and partner with ISPs at Netflix scale.",
            ),
          },
        ],
        checklist: [
          t("নোটিফিকেশনে কি `event_id` dedupe, opt-out সেটিংস, রেট লিমিট এবং retry queue সবই আছে?", "Does your notification pipeline include `event_id` dedupe, opt-out checks, rate limits, and retry queues?"),
          t("News Feed ও Chat-এ কি সেলিব্রিটি বা বিশাল গ্রুপের ফ্যান-আউট স্টর্ম আলাদা করে হ্যান্ডল করা হয়েছে?", "Are celebrity fanout and huge-group presence storms isolated from normal user paths?"),
          t("Autocomplete `<100ms` বাজেট ও Drive-এর Strong Consistency (ACID Metadata + Delta Sync) কি যুক্তিসহ ব্যাখ্যা করা হয়েছে?", "Are the `<100ms` autocomplete budget and Drive's ACID metadata + delta sync explicitly justified?"),
        ],
      },
      practicePrompt: {
        title: t("প্র্যাকটিস চ্যালেঞ্জ: ইভেন্ট ডিডুপ্লিকেশন ও চ্যানেল রাউটার", "Practice Challenge: Notification Deduplicator & Channel Opt-out Router"),
        prompt: t(
          "একটি ছোট নোটিফিকেশন ডিসপ্যাচার লেখো যা `event_id` দেখে ডুপ্লিকেট বাদ দেবে, ইউজারের `opt_in` ম্যাপ চেক করবে, এবং অনুমোদিত চ্যানেলগুলোর (`Push`, `SMS`, `Email`) কিউতে মেসেজ রাউট করবে।",
          "Write a compact notification dispatcher that drops duplicate `event_id`s, checks the user's `opt_in` preferences, and routes payloads only to opted-in channel queues (`Push`, `SMS`, `Email`).",
        ),
        hint: t(
          "`seen_events: HashSet<String>` দিয়ে `insert()` রিটার্ন `false` হলেই আর্লি রিটার্ন করো, তারপর ইউজারের অনুমোদিত চ্যানেলে পুশ করো।",
          "Return early if `seen_events.insert(event_id)` returns `false`, then dispatch only to channels where `opt_in` is true.",
        ),
        lang: "rust",
        sampleSolution: `use std::collections::{HashMap, HashSet};

fn dispatch(
    event_id: &str,
    channels: &[&str],
    opt_in: &HashMap<&str, bool>,
    seen: &mut HashSet<String>,
) -> Vec<String> {
    if !seen.insert(event_id.to_string()) { return vec![]; } // Deduplicated!
    channels.iter()
        .filter(|&&ch| *opt_in.get(ch).unwrap_or(&false))
        .map(|&ch| format!("enqueued:{ch}:{event_id}"))
        .collect()
}`,
      },
      nextBridge: {
        text: t(
          "পাঁচটি বিশাল প্রোডাক্ট আর্কিটেকচার এখন তোমার নখদর্পণে! প্রতিটি সিস্টেমেই আমরা বারবার বলেছি 'Rate Limiting বসাও' — এবার পরের অধ্যায়ে **API Rate Limiter (Token Bucket)**-এর গাণিতিক অ্যালগরিদম ও লাইভ সিমুলেটরে ডুব দাও!",
          "You've mastered five flagship product architectures! Notice how every single one relied on rate limiting to stay resilient—next, dive into the **API Rate Limiter (Token Bucket)** algorithm and live request simulator.",
        ),
        nextSlug: "api-rate-limiter",
        nextTitle: t("API Rate Limiter (Token Bucket)", "API Rate Limiter (Token Bucket)"),
      },
    },
  },
];
