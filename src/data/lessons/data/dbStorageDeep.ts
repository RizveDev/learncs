import type { BiText, LessonData } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

export const DB_STORAGE_DEEP_LESSONS: LessonData[] = [
  // =========================================================================
  // LESSON 601: ddia-foundations-reliability-scalability
  // =========================================================================
  {
    slug: "ddia-foundations-reliability-scalability",
    stageId: 4,
    order: 601,
    codeMode: "tri-lang",
    title: t(
      "ডেটা সিস্টেমের ভিত্তি: Reliability, Twitter Fan-out, Percentiles (p99) ও Tail Latency Amplification",
      "Foundations of Data Systems: Reliability, Twitter Fan-out, Percentiles (p99) & Tail Latency Amplification",
    ),
    shortTitle: t("Reliability, Fan-out ও p99", "Reliability, Fan-out & p99"),
    summary: t(
      "Martin Kleppmann-এর DDIA Ch 1-এর আলোকে জানো কেন আজকের বেশিরভাগ অ্যাপ্লিকেশন compute-intensive নয় বরং data-intensive, Fault বনাম Failure-এর পার্থক্য কী, কীভাবে Twitter-এর 300k/sec Home Timeline রিড ও 30M ফলোয়ারের সেলিব্রিটি ফ্যান-আউট হাইব্রিড আর্কিটেকচারে সমাধান হলো, কেন Mean (গড়) রেসপন্স টাইম তোমাকে ধোঁকা দেয় আর p95/p99 ও Tail Latency Amplification কীভাবে প্রোডাকশন সিস্টেম ভেঙে দেয়।",
      "Grounded in Martin Kleppmann's DDIA Ch 1: why modern applications are data-intensive rather than compute-intensive, Fault vs Failure (hardware, systematic software, human errors), how Twitter solved 300k/sec timeline reads and 30M-follower celebrity fan-out with a hybrid model, why mean response time misleads, and how p95/p99 percentiles and tail latency amplification govern real-world SLOs.",
    ),
    readMinutes: 25,
    difficulty: "Intermediate",
    prerequisites: [],
    whyItMatters: t(
      "ইন্টারভিউ বা আর্কিটেকচার রিভিউতে 'সিস্টেমটা স্কেলেবল হতে হবে' বলাটা অর্থহীন — যতক্ষণ না তুমি সঠিক Load Parameters, p99 Tail Latency আর Fault-tolerance মডেল দিয়ে সংখ্যায় কথা বলছো। Amazon দেখেছে মাত্র 100ms লেটেন্সি বাড়লে বিক্রি 1% কমে যায়, আর 10,000 ডিস্কের ক্লাস্টারে গড়ে প্রতিদিন একটি হার্ডডিস্ক নষ্ট হয়। এই অধ্যায় তোমাকে সিনিয়র সিস্টেম ইঞ্জিনিয়ারের ভাষায় চিন্তা করতে শেখাবে।",
      "Saying 'the system must be scalable' is meaningless without concrete load parameters, p99 tail latency budgets, and fault models. Amazon observed a 1% sales drop per 100ms latency increase, and a 10,000-disk cluster loses roughly one disk every single day. This chapter gives you the quantitative vocabulary of senior data systems engineering.",
    ),
    mentalModel: {
      heading: t(
        "ডেটা-ইনটেনসিভ সিস্টেমের তিনটি স্তম্ভ: Reliability, Scalability ও Maintainability",
        "The Three Pillars of Data-Intensive Systems: Reliability, Scalability & Maintainability",
      ),
      paragraphs: [
        t(
          "**১. Reliability (Fault ≠ Failure):** সিস্টেমের কোনো একটি অংশ স্পেসিফিকেশন থেকে বিচ্যুত হলে তাকে **Fault** বলে, আর পুরো সিস্টেম ইউজারকে সার্ভিস দিতে ব্যর্থ হলে তাকে **Failure** বলে (DDIA Ch 1, p. 7)। Fault শূন্যে নামানো অসম্ভব — তাই লক্ষ্য হলো **Fault-tolerant** সিস্টেম বানানো যাতে Fault থেকে Failure না হয়। **Hardware faults** (ডিস্কের MTTF 10–50 বছর, তাই 10,000 ডিস্কের ক্লাস্টারে প্রতিদিন ~1টি ডিস্ক মারা যায়!) সাধারণত স্বাধীন ও র‍্যান্ডম; **Software faults** (যেমন Leap second বাগ বা runaway process) হলো **systematic** — এরা একই সাথে বহু নোড ফেলে দেয়; আর **Human errors** (অপারেটরের কনফিগারেশন ভুল) বৃহৎ আউটেজের প্রধান কারণ! এজন্যই Netflix-এর **Chaos Monkey** ইচ্ছে করে প্রোডাকশনে প্রসেস কিল করে fault-handling কোড নিয়মিত টেস্ট করে।",
          "**1. Reliability (Fault ≠ Failure):** A **fault** is one component deviating from its spec; a **failure** is the whole system failing to serve users (DDIA Ch 1, p. 7). Because faults cannot be reduced to zero, we build fault-tolerant systems that prevent faults from becoming failures. **Hardware faults** (disks have 10–50 yr MTTF, meaning ~1 disk dies per day in a 10,000-disk cluster) are largely uncorrelated; **software faults** are systematic and knock out many nodes together; and **human configuration errors** are the leading cause of outages. That is why Netflix's **Chaos Monkey** deliberately injects faults to keep recovery paths battle-tested.",
        ),
        t(
          "**২. Scalability ও Twitter Fan-out গল্প:** কোনো সিস্টেম কতটা স্কেলেবল তা বুঝতে আগে **Load Parameters** ঠিক করতে হয়। ২০১২ সালের Twitter ডেটা (DDIA Ch 1, pp. 11–13): টুইট পোস্ট গড়ে `4.6k/sec` (পিক `12k/sec`), কিন্তু Home Timeline রিড `300k/sec`! **Approach 1 (Read-time Join):** টুইট একটা টেবিলে লিখে রিডের সময় `JOIN` করে মার্জ করা — 300k/sec রিডে ডাটাবেস ভেঙে পড়ল। **Approach 2 (Write-time Fan-out):** প্রতিটি ইউজারের জন্য ইন-মেমরি টাইমলাইন ক্যাশ (মেইলবক্স) রাখা — গড়ে 75 ফলোয়ার হলে `4.6k × 75 = 345k writes/sec`। কিন্তু একজন সেলিব্রিটির `30M+` ফলোয়ার থাকলে একটিমাত্র টুইটে 30 মিলিয়ন রাইট করতে গিয়ে ৫ সেকেন্ডের টার্গেট ভেঙে যায়! তাই চূড়ান্ত সমাধান হলো **Hybrid Approach**: সাধারণ ইউজারদের জন্য Write-time fan-out, আর সেলিব্রিটিদের টুইট Read-time-এ আলাদা এনে মার্জ করা।",
          "**2. Scalability & Twitter's Fan-out:** Scalability starts with explicit **load parameters**. In Twitter's Nov 2012 workload (DDIA pp. 11–13), posting tweets averaged `4.6k/sec` (`12k/sec` peak), while home timeline reads hit `300k/sec`. **Approach 1 (read-time SQL join)** collapsed under 300k reads/sec. **Approach 2 (write-time fan-out to per-user timeline caches)** made reads cheap, turning `4.6k/sec` tweets into `~345k writes/sec` (avg 75 followers). Yet a celebrity with `30M+` followers triggered 30 million writes for one tweet! Twitter settled on a **Hybrid Approach**: push fan-out for normal users, pull-and-merge at read time for celebrities.",
        ),
        t(
          "**৩. Percentiles (p50, p95, p99) ও Tail Latency Amplification:** অনলাইন সার্ভিসে **Response time** (ক্লায়েন্ট যা দেখে: service time + network + queueing delay) হলো একটি distribution, একক গড় (mean) নয়! গড় (mean) ভয়ঙ্করভাবে বিভ্রান্তিকর কারণ অল্প কিছু স্লো রিকোয়েস্টকে লুকিয়ে ফেলে। তাই **p50 (median)** সাধারণ অভিজ্ঞতা দেখায়, আর **p95 / p99 / p999 (tail latency)** দেখায় সবচেয়ে ভ্যালুয়েবল (বেশি ডেটাওয়ালা) কাস্টমাররা কতটা ভুগছে। আরও ভয়ঙ্কর হলো **Head-of-line blocking** (কিউতে সামনের স্লো রিকোয়েস্ট পেছনের ফাস্ট রিকোয়েস্টকে আটকে দেয়) এবং **Tail Latency Amplification**: একটি ইউজার পেজ লোড করতে যদি প্যারালালি `n`টি ব্যাকএন্ড কল লাগে, আর প্রতিটির স্লো হওয়ার সম্ভাবনা `p` হয়, তবে পুরো পেজ স্লো হওয়ার সম্ভাবনা `1 - (1 - p)^n`! যেমন `p = 0.01` (p99) আর `n = 100` ব্যাকএন্ড কল হলে `1 - 0.99^100 ≈ 63.4%` ইউজার রিকোয়েস্ট স্লো হয়ে যাবে!",
          "**3. Percentiles (p50, p95, p99) & Tail Latency Amplification:** In online systems, **response time** (service time + network + queueing delay) is a distribution, never a single mean. **p50 (median)** captures typical wait time, while **p95/p99/p999** expose **tail latencies** that disproportionately hit your most active customers. Queueing causes **head-of-line blocking**, and fanning out a single user request across `n` parallel backend calls creates **tail latency amplification**: if each backend call has probability `p` of being slow, the chance the user waits on at least one slow call is `1 - (1 - p)^n` (at `p = 1%` and `n = 100`, `~63.4%` of end-user requests hit tail latency!).",
        ),
        t(
          "**৪. Maintainability (Operability, Simplicity, Evolvability):** সফটওয়্যারের বেশিরভাগ খরচ প্রাথমিক ডেভেলপমেন্টে নয়, বরং দীর্ঘমেয়াদী মেইনটেন্যান্সে যায় (DDIA Ch 1, p. 18)। ভালো সিস্টেমের তিনটি গুণ থাকে: **Operability** (অপস টিমের জন্য চমৎকার telemetry, অটোমেশন ও সহজ রোলব্যাক), **Simplicity** (আসল সমস্যা নয় বরং অপ্রয়োজনীয় *accidental complexity* কমিয়ে পরিষ্কার abstraction বানানো), এবং **Evolvability** (ভবিষ্যতে রিকোয়ারমেন্ট বদলালে — যেমন Twitter-এর Approach 1 থেকে Hybrid-এ যাওয়া — সহজেই সিস্টেম বদলানোর সক্ষমতা)।",
          "**4. Maintainability (Operability, Simplicity, Evolvability):** Most software cost lies in ongoing maintenance, not initial coding (DDIA p. 18). Maintainable systems optimize for **Operability** (clear telemetry, easy rollback, good defaults), **Simplicity** (eliminating *accidental complexity* via clean abstractions), and **Evolvability** (making architectural shifts—like Twitter moving from pull to hybrid fan-out—safe and fast).",
        ),
      ],
      analogy: t(
        "একটি বিরাট রেস্তোরাঁর কথা ভাবো যেখানে তোমার অর্ডারে ১০টি আলাদা ডিশ (১০টি মাইক্রোসার্ভিস কল) একসাথে সার্ভ করতে হয়। প্রতিটি ডিশ ৯৯% সময় ৫ মিনিটে তৈরি হলেও, ১০টি ডিশের যেকোনো একটি দেরি করলেই পুরো টেবিলের খাবার আটকে থাকে — এটাই Tail Latency Amplification! আর গড় (mean) হিসাব করলে মনে হবে রান্নাঘর ফাস্ট, অথচ প্রতি ১০ টেবিলের ১টিতে কাস্টমার রেগে চলে যাচ্ছে!",
        "Imagine a banquet where your table isn't served until 10 separate kitchen stations finish their dish. Even if each station hits 5 minutes 99% of the time, one slow dish delays the whole table — that's Tail Latency Amplification! Looking only at mean cooking time hides the angry tables walking out.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "ধরো তোমার একটি API গেটওয়ে প্রতিটি রিকোয়েস্টে প্যারালালি 50টি ব্যাকএন্ড শার্ড কল করে। প্রতিটি শার্ডের 99th percentile (p99) লেটেন্সি 1 সেকেন্ড (অর্থাৎ 1% কল >= 1s নেয়)। ধরে নিলাম কলগুলো স্বাধীন — তাহলে আনুমানিক কত শতাংশ এন্ড-ইউজার রিকোয়েস্ট 1 সেকেন্ড বা তার বেশি সময় নেবে?",
        "Suppose an API gateway fans out every request to 50 independent backend shards in parallel. Each shard has a p99 latency of 1 second (1% of calls take >= 1s). Roughly what percentage of end-user requests will take 1 second or longer?",
      ),
      answer: t(
        "প্রায় **39.5%** (`1 - 0.99^50 ≈ 0.39499`)! প্রতিটি শার্ড আলাদাভাবে 99% ফাস্ট হওয়া সত্ত্বেও, 50টি প্যারালাল কলের সবচেয়ে ধীর কলটির জন্য অপেক্ষা করতে গিয়ে প্রতি 5 জন ইউজারের প্রায় 2 জনই 1 সেকেন্ডের বেশি লেটেন্সি দেখবে। এটাই Tail Latency Amplification!",
        "Roughly **39.5%** (`1 - 0.99^50 ≈ 0.39499`)! Even though every individual shard is fast 99% of the time, waiting for the slowest of 50 parallel calls forces nearly 2 out of 5 end-user requests into the >= 1s tail.",
      ),
    },
    visualizerId: "big-o",
    visualizerIntro: t(
      "লোড প্যারামিটার বাড়ার সাথে সাথে অপারেশনাল গ্রোথ ও লেটেন্সি কার্ভ কীভাবে আচরণ করে — নিচের ভিজুয়ালাইজারে স্কেলিং গ্রোথের ইনটুইশন ঝালিয়ে নাও।",
      "Explore how operational cost and latency curves scale as load parameters grow in the interactive growth visualizer below.",
    ),
    codeExample: {
      title: t(
        "Percentile (p50/p95/p99) ক্যালকুলেটর ও Tail Latency Amplification সিমুলেটর (C, Rust, C#)",
        "Percentile (p50/p95/p99) Calculator & Tail Latency Amplification Simulator in C17, Rust & C#",
      ),
      description: t(
        "কেন Mean (গড়) তোমাকে ধোঁকা দেয় তা প্রমাণ করতে একটি বাস্তব রেসপন্স-টাইম স্যাম্পল থেকে `mean`, `p50`, `p95`, `p99` বের করো এবং `n`টি প্যারালাল ব্যাকএন্ড কলে `1 - (1 - p)^n` Tail Latency Amplification হিসাব করো।",
        "Compute `mean`, `p50`, `p95`, and `p99` from a skewed response-time sample and evaluate `1 - (1 - p)^n` tail latency amplification across parallel backend fan-out calls.",
      ),
      c: {
        code: `#include <math.h>
#include <stdio.h>
#include <stdlib.h>

static int cmp_double(const void *a, const void *b) {
    double da = *(const double *)a;
    double db = *(const double *)b;
    return (da > db) - (da < db);
}

static double percentile(const double *sorted, size_t n, double p) {
    if (n == 0) return 0.0;
    size_t idx = (size_t)ceil((p / 100.0) * (double)n);
    if (idx == 0) idx = 1;
    if (idx > n) idx = n;
    return sorted[idx - 1];
}

int main(void) {
    // 20 requests (ms): 18 fast (~15-35ms), 2 tail outliers (420ms, 980ms)
    double samples[20] = {
        18, 22, 15, 29, 25, 19, 31, 21, 17, 24,
        28, 20, 16, 33, 26, 23, 35, 27, 420, 980
    };
    size_t n = sizeof(samples) / sizeof(samples[0]);

    double sum = 0.0;
    for (size_t i = 0; i < n; i++) sum += samples[i];
    qsort(samples, n, sizeof(double), cmp_double);

    printf("Mean=%.1fms | p50=%.1fms | p95=%.1fms | p99=%.1fms\\n",
           sum / (double)n,
           percentile(samples, n, 50.0),
           percentile(samples, n, 95.0),
           percentile(samples, n, 99.0));

    // Tail latency amplification: P(at least 1 slow) = 1 - (1 - p)^fanout
    double p_slow = 0.01; // 1% backend tail (p99)
    int fanouts[] = {1, 10, 50, 100};
    for (int i = 0; i < 4; i++) {
        int k = fanouts[i];
        double amp = (1.0 - pow(1.0 - p_slow, k)) * 100.0;
        printf("Parallel calls=%3d -> User sees tail latency: %5.2f%%\\n", k, amp);
    }
    return 0;
}`,
        note: t(
          "লক্ষ্য করো: এই ডেটাসেটে `p50 = 24ms`, কিন্তু `Mean = 91.5ms` আর `p99 = 980ms`! বড় সিস্টেমে প্রতি রিকোয়েস্ট সর্ট না করে `HdrHistogram` বা `t-digest` ব্যবহার করা হয়।",
          "Notice how `p50 = 24ms` while `Mean = 91.5ms` and `p99 = 980ms`! In high-throughput services, use `HdrHistogram` or `t-digest` instead of sorting every sample.",
        ),
        runCmd: "gcc -O2 -Wall -Wextra -std=c17 latency_metrics.c -lm -o latency_metrics && ./latency_metrics",
      },
      rust: {
        code: `fn percentile(sorted: &[f64], p: f64) -> f64 {
    assert!(!sorted.is_empty());
    let rank = ((p / 100.0) * sorted.len() as f64).ceil() as usize;
    let idx = rank.clamp(1, sorted.len()) - 1;
    sorted[idx]
}

fn tail_amplification(p_slow: f64, fanout: i32) -> f64 {
    (1.0 - (1.0 - p_slow).powi(fanout)) * 100.0
}

fn main() {
    let mut samples = vec![
        18.0, 22.0, 15.0, 29.0, 25.0, 19.0, 31.0, 21.0, 17.0, 24.0,
        28.0, 20.0, 16.0, 33.0, 26.0, 23.0, 35.0, 27.0, 420.0, 980.0,
    ];
    let mean = samples.iter().sum::<f64>() / samples.len() as f64;
    samples.sort_by(|a, b| a.total_cmp(b));

    println!(
        "Mean={:.1}ms | p50={:.1}ms | p95={:.1}ms | p99={:.1}ms",
        mean,
        percentile(&samples, 50.0),
        percentile(&samples, 95.0),
        percentile(&samples, 99.0),
    );

    for fanout in [1, 10, 50, 100] {
        println!(
            "Parallel calls={:>3} -> User sees tail latency: {:5.2}%",
            fanout,
            tail_amplification(0.01, fanout)
        );
    }
}`,
        note: t(
          "`f64::total_cmp` NaN-safe সর্টিং দেয়। প্রোডাকশন Rust সার্ভিসে `hdrhistogram` ক্রেট দিয়ে O(1) মেমরিতে রোলিং উইন্ডো p99 ট্র্যাক করা হয়।",
          "`f64::total_cmp` gives NaN-safe sorting. In production Rust services, use the `hdrhistogram` crate to track rolling-window p99 in O(1) memory.",
        ),
        runCmd: "rustc -O latency_metrics.rs -o latency_metrics && ./latency_metrics",
      },
      csharp: {
        code: `using System;
using System.Linq;

class LatencyMetrics
{
    static double Percentile(double[] sorted, double p)
    {
        int rank = (int)Math.Ceiling((p / 100.0) * sorted.Length);
        int idx = Math.Clamp(rank, 1, sorted.Length) - 1;
        return sorted[idx];
    }

    static double TailAmplification(double pSlow, int fanout) =>
        (1.0 - Math.Pow(1.0 - pSlow, fanout)) * 100.0;

    static void Main()
    {
        double[] samples = {
            18, 22, 15, 29, 25, 19, 31, 21, 17, 24,
            28, 20, 16, 33, 26, 23, 35, 27, 420, 980
        };
        double mean = samples.Average();
        Array.Sort(samples);

        Console.WriteLine(
            $"Mean={mean:F1}ms | p50={Percentile(samples, 50):F1}ms | " +
            $"p95={Percentile(samples, 95):F1}ms | p99={Percentile(samples, 99):F1}ms");

        foreach (int k in new[] { 1, 10, 50, 100 })
        {
            Console.WriteLine(
                $"Parallel calls={k,3} -> User sees tail latency: {TailAmplification(0.01, k),5:F2}%");
        }
    }
}`,
        note: t(
          ".NET-এ OpenTelemetry `Meter.CreateHistogram<double>()` ব্যবহার করলে Prometheus/Grafana-তে হিস্টোগ্রাম বাকেট থেকে সঠিকভাবে অ্যাগ্রিগেট করা p95/p99 পাওয়া যায় — কখনোই মিনিট-বাই-মিনিট p99-এর গড় কোরো না!",
          "In .NET, emit latency via OpenTelemetry `Meter.CreateHistogram<double>()` so Prometheus/Grafana merges buckets accurately — never average per-minute p99 values!",
        ),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: t("Fault ≠ Failure; Systematic Fault সবচেয়ে বিপজ্জনক", "Fault ≠ Failure; Systematic Faults Hurt Most"),
        detail: t(
          "হার্ডওয়্যার ফল্ট র‍্যান্ডম ও স্বাধীন, তাই রিডানড্যান্সি দিয়ে সামলানো যায়। সফটওয়্যার বাগ ও হিউম্যান কনফিগ ভুল সিস্টেম্যাটিক — একসাথে সব রেপ্লিকা ফেলে দিতে পারে।",
          "Hardware faults are random and uncorrelated, so redundancy handles them. Software bugs and operator config errors are systematic and can take down all replicas simultaneously.",
        ),
      },
      {
        title: t("স্কেলেবিলিটি = সঠিক Load Parameters + Hybrid ট্রেডঅফ", "Scalability = Concrete Load Parameters + Hybrid Trade-offs"),
        detail: t(
          "Twitter-এর মূল চ্যালেঞ্জ টুইট সংখ্যা নয়, ফলোয়ার ডিস্ট্রিবিউশনের skew (fan-out)। সাধারণ ইউজারে write fan-out আর সেলিব্রিটিতে read-time merge — এটাই বাস্তব ইঞ্জিনিয়ারিং।",
          "Twitter's real bottleneck wasn't tweet volume but follower distribution skew (fan-out). Combining write fan-out for typical users with read-time merge for celebrities solved it.",
        ),
      },
      {
        title: t("Mean লুকিয়ে রাখে, Percentiles (p95/p99) সত্যি বলে", "Mean Hides Outliers; Percentiles (p95/p99) Reveal Truth"),
        detail: t(
          "ক্লায়েন্ট-সাইড রেসপন্স টাইম মাপো, coordinated omission এড়িয়ে লোড টেস্ট করো, আর প্যারালাল ফ্যান-আউটে Tail Latency Amplification `1 - (1 - p)^n` সবসময় হিসাবে রাখো।",
          "Measure response time client-side, avoid coordinated omission in load tests, and always budget for tail latency amplification `1 - (1 - p)^n` under parallel fan-out.",
        ),
      },
      {
        title: t("কখনোই Percentiles-এর গড় (Average of p99s) নিও না", "Never Average Percentiles Across Windows or Hosts"),
        detail: t(
          "পাঁচটি সার্ভারের আলাদা আলাদা p99 যোগ করে ৫ দিয়ে ভাগ করা গাণিতিকভাবে ভুল। সঠিক উপায় হলো `HdrHistogram` বা `t-digest` হিস্টোগ্রাম বাকেট মার্জ করা।",
          "Averaging p99 values across 5 hosts or 5 one-minute windows is mathematically invalid. Always merge histograms (`HdrHistogram`, `t-digest`) instead.",
        ),
      },
    ],
    tradeoffs: [
      {
        label: t("টেলিমেট্রি ও হিস্টোগ্রাম ওভারহেড", "Telemetry & Histogram Overhead"),
        c: t("জিরো-অ্যালোকেশন ফিক্সড-বাকেট অ্যারে; ন্যানোসেকেন্ড লেভেলে `HdrHistogram` পোর্টেবল।", "Zero-allocation fixed bucket arrays; nanosecond-grade `HdrHistogram` overhead."),
        rust: t("`hdrhistogram` ক্রেট টাইপ-সেফ ও জিরো-কস্ট; লক-ফ্রি অ্যাটমিক বাকেট সহজ।", "`hdrhistogram` crate is type-safe and zero-cost; lock-free atomic buckets are straightforward."),
        csharp: t("OpenTelemetry `Histogram<double>` বিল্ট-ইন ও প্রোডাকশন-রেডি, তবে হাই-ফ্রিকোয়েন্সি পাথে GC প্রেশার খেয়াল রাখতে হয়।", "Built-in OpenTelemetry `Histogram<double>` is production-ready; watch GC pressure on ultra-hot paths."),
      },
      {
        label: t("Fan-out প্যারালালিজম ও ব্যাকপ্রেশার", "Fan-out Parallelism & Backpressure"),
        c: t("`epoll`/`io_uring` দিয়ে সম্পূর্ণ কন্ট্রোল, কিন্তু ক্যান্সেলেশন ও টাইমআউট হাতে লিখতে হয়।", "Full control via `epoll`/`io_uring`, but timeouts and cancellation require manual plumbing."),
        rust: t("`tokio::select!` ও bounded channels দিয়ে চমৎকার ব্যাকপ্রেশার ও hedged requests।", "`tokio::select!` and bounded channels give clean backpressure and hedged requests."),
        csharp: t("`Task.WhenAll` + `CancellationTokenSource` + `Polly` দিয়ে টাইমআউট ও hedging দ্রুত লেখা যায়।", "`Task.WhenAll` + `CancellationTokenSource` + `Polly` make timeouts and hedging ergonomic."),
      },
    ],
    quiz: [
      {
        id: "ddia1-q1",
        question: t(
          "DDIA Ch 1 অনুযায়ী, একটি সিস্টেমে 'Fault' এবং 'Failure'-এর মধ্যে মূল পার্থক্য কী?",
          "According to DDIA Ch 1, what is the key distinction between a 'Fault' and a 'Failure'?",
        ),
        options: [
          t("Fault হলো একটি কম্পোনেন্টের স্পেসিফিকেশন থেকে বিচ্যুতি, আর Failure হলো পুরো সিস্টেমের ইউজারকে সার্ভিস দিতে ব্যর্থ হওয়া।", "A fault is one component deviating from its spec, while a failure is the whole system stopping service to the user."),
          t("Fault কেবল হার্ডওয়্যারে হয়, আর Failure কেবল সফটওয়্যার বাগে হয়।", "Faults only happen in hardware, whereas failures only happen in software bugs."),
          t("Fault সবসময় শূন্যে নামানো সম্ভব, কিন্তু Failure কখনোই প্রতিরোধ করা যায় না।", "Faults can always be reduced to zero, whereas failures can never be prevented."),
          t("Fault ও Failure সমার্থক — দুটিই পুরো ডেটাসেন্টার ডাউন হওয়া বোঝায়।", "Fault and failure are synonyms; both mean an entire datacenter outage."),
        ],
        correctIndex: 0,
        explanation: t(
          "DDIA Ch 1 (p. 7) পরিষ্কার বলে: একটি কম্পোনেন্ট নষ্ট হওয়া হলো Fault, আর পুরো সিস্টেম সার্ভিস দেওয়া বন্ধ করলে তা Failure। Fault-tolerant ডিজাইনের কাজ হলো Fault-কে Failure হতে না দেওয়া।",
          "DDIA Ch 1 (p. 7) defines a fault as a single component deviating from spec and a failure as the system failing to provide service. Fault tolerance prevents faults from causing failures.",
        ),
      },
      {
        id: "ddia1-q2",
        question: t(
          "Twitter কেন সম্পূর্ণ Write-time Fan-out (Approach 2) থেকে সরে এসে Hybrid Approach-এ গেল?",
          "Why did Twitter evolve from pure Write-time Fan-out (Approach 2) to a Hybrid Approach?",
        ),
        options: [
          t("কারণ Write-time Fan-out-এ Home Timeline রিড করা O(N) হয়ে গিয়েছিল।", "Because Write-time Fan-out made Home Timeline reads O(N)."),
          t("কারণ SQL ডাটাবেস `JOIN` সাপোর্ট করত না।", "Because SQL databases did not support `JOIN` operations."),
          t("কারণ 30M+ ফলোয়ারওয়ালা সেলিব্রিটির একটি টুইট 30 মিলিয়ন টাইমলাইন ক্যাশে রাইট করতে গিয়ে ৫ সেকেন্ডের টার্গেট ভেঙে দিত।", "Because a single tweet from a 30M+ follower celebrity triggered 30M cache writes, breaking the 5-second delivery target."),
          t("কারণ গড় টুইট পোস্টের হার (`4.6k/sec`) টাইমলাইন রিডের হারের (`300k/sec`) চেয়ে বেশি ছিল।", "Because average tweet writes (`4.6k/sec`) exceeded timeline reads (`300k/sec`)."),
        ],
        correctIndex: 2,
        explanation: t(
          "গড়ে 75 ফলোয়ার হলেও ফলোয়ার ডিস্ট্রিবিউশনে চরম skew আছে। সেলিব্রিটিদের (30M+ ফলোয়ার) টুইট write-time fan-out না করে read-time-এ মার্জ করাই Hybrid Approach (DDIA Ch 1, p. 13)।",
          "Despite averaging 75 followers, extreme follower skew meant celebrity tweets caused 30M+ writes. Pulling celebrity tweets at read time while fanning out regular users solves both sides (DDIA p. 13).",
        ),
      },
      {
        id: "ddia1-q3",
        question: t(
          "একটি লোড-জেনারেটর যদি আগের রিকোয়েস্টের রেসপন্স না আসা পর্যন্ত পরের রিকোয়েস্ট না পাঠায়, তাহলে লেটেন্সি মেজারমেন্টে কী সমস্যা হয়?",
          "What goes wrong if a load-testing client waits for the previous request to finish before sending the next one?",
        ),
        options: [
          t("সার্ভারের CPU ১০০% হয়ে ক্র্যাশ করে যায়।", "The server CPU hits 100% and crashes immediately."),
          t("সার্ভারের কিউ বাস্তবের চেয়ে কৃত্রিমভাবে ছোট থাকে, ফলে Head-of-line blocking ও tail latency (p99) কম দেখায় (Coordinated Omission)।", "Server queues stay artificially short, hiding head-of-line blocking and under-reporting tail latency (coordinated omission)."),
          t("রেসপন্স টাইমের p50 সবসময় p99-এর চেয়ে বড় হয়ে যায়।", "The p50 response time becomes mathematically larger than p99."),
          t("TCP কানেকশন কখনোই established হয় না।", "TCP connections can never be established."),
        ],
        correctIndex: 1,
        explanation: t(
          "DDIA Ch 1 (p. 16): বাস্তব ইউজাররা আগের ইউজারের রেসপন্সের জন্য অপেক্ষা করে না। লোড জেনারেটরকে রেসপন্স টাইম থেকে স্বাধীনভাবে রিকোয়েস্ট পাঠাতে হয়, নইলে কিউয়িং ডিলে মাপা যায় না।",
          "DDIA Ch 1 (p. 16): Real users arrive independently of prior response times. Waiting before sending the next request artificially shrinks server queues and skews tail latency measurements.",
        ),
      },
      {
        id: "ddia1-q4",
        question: t(
          "প্রতিটি ব্যাকএন্ড সার্ভিস কলের p99 লেটেন্সি 500ms (অর্থাৎ 1% কল স্লো)। একটি ইউজার রিকোয়েস্ট প্যারালালি 20টি স্বাধীন ব্যাকএন্ড কল করলে, অন্তত একটি কল স্লো হওয়ার সম্ভাবনা কত?",
          "Each backend call has a 1% chance of exceeding 500ms (p99). If one user request makes 20 independent parallel backend calls, what is the probability at least one call is slow?",
        ),
        options: [
          t("1% (কারণ কলগুলো প্যারালালি চলছে)", "1% (because the calls run in parallel)"),
          t("0.05% (কারণ 20টি কল লোড ভাগ করে নিচ্ছে)", "0.05% (because 20 calls share the load)"),
          t("50% (কারণ p50 সবসময় অর্ধেক)", "50% (because p50 is always half)"),
          t("প্রায় 18.2% (`1 - 0.99^20`)", "About 18.2% (`1 - 0.99^20`)"),
        ],
        correctIndex: 3,
        explanation: t(
          "সব 20টি কলই ফাস্ট হওয়ার সম্ভাবনা `0.99^20 ≈ 0.8179`। তাই অন্তত একটি কল স্লো হওয়ার সম্ভাবনা `1 - 0.8179 ≈ 18.2%` — এটাই Tail Latency Amplification!",
          "The chance all 20 calls are fast is `0.99^20 ≈ 0.8179`, so the chance at least one hits the slow tail is `1 - 0.8179 ≈ 18.2%` — Tail Latency Amplification!",
        ),
      },
      {
        id: "ddia1-q5",
        question: t(
          "মাল্টি-সার্ভার ড্যাশবোর্ডে ১০টি অ্যাপ্লিকেশন সার্ভারের আলাদা আলাদা p99 রেসপন্স টাইমকে একত্রিত (aggregate) করার সঠিক উপায় কোনটি?",
          "What is the mathematically valid way to aggregate p99 latency across 10 application servers on a monitoring dashboard?",
        ),
        options: [
          t("প্রতিটি সার্ভারের হিস্টোগ্রাম বাকেট (`HdrHistogram` বা `t-digest`) মার্জ করে সম্মিলিত ডিস্ট্রিবিউশন থেকে p99 বের করা।", "Merge the histogram buckets (`HdrHistogram` or `t-digest`) from each server and compute p99 from the combined distribution."),
          t("১০টি সার্ভারের p99 যোগ করে ১০ দিয়ে ভাগ করা (arithmetic mean of percentiles)।", "Sum the 10 servers' p99 values and divide by 10 (arithmetic mean of percentiles)."),
          t("সবচেয়ে কম p99 থাকা সার্ভারের মান দেখানো।", "Display the minimum p99 among the 10 servers."),
          t("প্রতিটি সার্ভারের Mean নিয়ে তাকে 1.99 দিয়ে গুণ করা।", "Take each server's mean and multiply by 1.99."),
        ],
        correctIndex: 0,
        explanation: t(
          "DDIA Ch 1 (p. 16–17): পার্সেন্টাইলগুলোর গড় নেওয়া গাণিতিকভাবে অর্থহীন। সঠিক উপায় হলো `HdrHistogram` বা `t-digest`-এর মতো মার্জেবল হিস্টোগ্রাম ব্যবহার করা।",
          "DDIA Ch 1 (pp. 16–17): Averaging percentiles is mathematically invalid. Mergeable sketches like `HdrHistogram` or `t-digest` preserve accurate global percentiles.",
        ),
      },
      {
        id: "ddia1-q6",
        question: t(
          "হার্ডডিস্কের Mean Time to Failure (MTTF) যদি 10 থেকে 50 বছর হয়, তবে 10,000 ডিস্কের একটি স্টোরেজ ক্লাস্টারে গড়ে কতদিন পরপর একটি ডিস্ক নষ্ট হওয়ার কথা?",
          "Given hard disk MTTF of 10 to 50 years, how often should a 10,000-disk storage cluster expect a disk failure on average?",
        ),
        options: [
          t("প্রতি ১০ বছরে একটি", "Once every 10 years"),
          t("প্রতি মাসে একটি", "Once per month"),
          t("গড়ে প্রায় প্রতিদিন একটি", "Roughly once per day on average"),
          t("প্রতি সেকেন্ডে দশটি", "Ten per second"),
        ],
        correctIndex: 2,
        explanation: t(
          "DDIA Ch 1 (p. 7): 10,000 ডিস্কে 30 বছরের MTTF (~10,950 দিন) ধরলে `10,000 / 10,950 ≈ 1 disk/day`! তাই বড় ক্লাস্টারে হার্ডওয়্যার ফল্ট ব্যতিক্রম নয়, দৈনন্দিন ঘটনা।",
          "DDIA Ch 1 (p. 7): With 10,000 disks and ~30-year MTTF (~10,950 days), you lose roughly one disk per day. At datacenter scale, hardware faults are routine.",
        ),
      },
    ],
    furtherReading: [
      {
        title: "Designing Data-Intensive Applications (1st Ed., 2017)",
        author: "Martin Kleppmann",
        section: t(
          "Chapter 1: Reliable, Scalable, and Maintainable Applications (PDF pp. 25–48 / Book pp. 3–26)",
          "Chapter 1: Reliable, Scalable, and Maintainable Applications (PDF pp. 25–48 / Book pp. 3–26)",
        ),
      },
      {
        title: "The Tail at Scale (Communications of the ACM, 2013)",
        author: "Jeffrey Dean & Luiz André Barroso",
        section: t(
          "Tail Latency Amplification, Hedged Requests & Micro-partitions",
          "Tail Latency Amplification, Hedged Requests & Micro-partitions",
        ),
      },
    ],
    deepChapter: {
      primer: {
        title: t("টার্মিনোলজি প্রাইমার: DDIA Ch 1-এর মূল শব্দকোষ", "Terminology Primer: Core DDIA Ch 1 Vocabulary"),
        intro: t(
          "সিস্টেম ডিজাইনে এই ৫টি শব্দের নিখুঁত অর্থ না জানলে টিমের মধ্যে ভুল বোঝাবুঝি তৈরি হয়।",
          "Precise definitions of these 5 terms prevent costly misunderstandings in design reviews.",
        ),
        terms: [
          {
            term: "Fault vs Failure",
            meaning: t(
              "Fault হলো একক কম্পোনেন্টের ত্রুটি; Failure হলো পুরো সিস্টেমের ইউজার সার্ভিস বন্ধ হয়ে যাওয়া।",
              "A fault is a component deviation; a failure is the system failing to serve users.",
            ),
          },
          {
            term: "Response Time vs Latency",
            meaning: t(
              "Response time = সার্ভিস টাইম + নেটওয়ার্ক + কিউয়িং ডিলে (ক্লায়েন্ট যা দেখে)। Latency = সার্ভিস পাওয়ার অপেক্ষায় রিকোয়েস্টটি যতক্ষণ 'latent' (অপেক্ষমাণ) ছিল।",
              "Response time = service + network + queueing delay (client-visible). Latency = time a request spends waiting (latent) to be handled.",
            ),
          },
          {
            term: "Fan-out",
            meaning: t(
              "একটি ইনকামিং রিকোয়েস্ট সার্ভ করতে অন্য সার্ভিস বা ক্যাশে যতগুলো আউটগোয়িং রিকোয়েস্ট/রাইট পাঠাতে হয়।",
              "The number of downstream requests or writes triggered to serve one incoming request.",
            ),
          },
          {
            term: "SLO & SLA",
            meaning: t(
              "SLO হলো ইন্টারনাল টার্গেট (যেমন p99 < 200ms); SLA হলো কাস্টমারের সাথে চুক্তি — ভাঙলে রিফান্ড/পেনাল্টি দিতে হয়।",
              "SLO is an internal performance objective (e.g., p99 < 200ms); SLA is a customer contract with penalties if breached.",
            ),
          },
          {
            term: "Head-of-Line Blocking",
            meaning: t(
              "অল্প কয়েকটি স্লো রিকোয়েস্ট সার্ভারের ওয়ার্কার/কিউ দখল করে রাখায় পেছনের ফাস্ট রিকোয়েস্টগুলোরও দেরি হওয়া।",
              "A few slow requests hogging server concurrency and delaying fast requests queued behind them.",
            ),
          },
        ],
      },
      naiveExample: {
        heading: t("নাঈভ চেষ্টা: শুধু Mean (গড়) রেসপন্স টাইম মনিটর করা", "Naive Approach: Monitoring Only Mean Response Time"),
        intro: t(
          "একটি টিম ড্যাশবোর্ডে শুধু `avg_ms` দেখে খুশি ছিল যে তাদের API `91ms`-এ রেসপন্স করছে — অথচ তাদের সবচেয়ে বড় এন্টারপ্রাইজ কাস্টমাররা `1s+` টাইমআউট খাচ্ছিল!",
          "A team only watched `avg_ms` on their dashboard and celebrated `91ms` latency — while their biggest enterprise accounts were hitting `1s+` timeouts.",
        ),
        lang: "c",
        code: `double avg_latency(const double *ms, size_t n) {
    double sum = 0.0;
    for (size_t i = 0; i < n; i++) sum += ms[i];
    return sum / (double)n; // Hides 1% of users waiting 1000ms+!
}`,
        output: `avg_latency = 91.5 ms  (Looks "healthy" under 100ms!)
Reality: p50 = 24.0 ms, p95 = 420.0 ms, p99 = 980.0 ms!`,
        whyItFailed: [
          t("গড় (mean) বলে না কতজন ইউজার আসলেই ওই সময় অপেক্ষা করেছে।", "The arithmetic mean never tells you how many users actually experienced that delay."),
          t("সবচেয়ে বড় অ্যাকাউন্টগুলোর ডেটা বেশি থাকায় তারাই p99 tail-এ পড়ে এবং বিক্রি কমে যায়।", "Heavy, high-value customers have more data and disproportionately suffer p99 tail latencies."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: Load Parameters সংজ্ঞায়িত করা", "Step 1: Define Explicit Load Parameters"),
          explain: t(
            "সিস্টেমকে 'স্কেলেবল' বলার আগে তার আসল বোতলনেক সংখ্যায় লেখো — যেমন Twitter-এর ক্ষেত্রে ফলোয়ার কাউন্ট ডিস্ট্রিবিউশন ও রিড/রাইট রেশিও।",
            "Before claiming scalability, model the real load parameters — such as follower-count skew and read/write ratio in Twitter's timeline.",
          ),
          lang: "rust",
          code: `struct TimelineLoad {
    tweets_per_sec_avg: u64,   // 4_600
    tweets_per_sec_peak: u64,  // 12_000
    reads_per_sec: u64,        // 300_000
    celebrity_threshold: u64,  // e.g. > 100_000 followers -> pull on read!
}`,
          output: `Avg fan-out writes/sec (75 followers) = 345,000
Celebrity (30M followers) routed to read-time merge -> 0 fan-out spike!`,
          breakdown: [
            t("গড় ফলোয়ার (75) দিয়ে স্বাভাবিক ক্যাপাসিটি প্ল্যান করা হয়।", "Average fan-out (75) sizes baseline write capacity."),
            t("`celebrity_threshold` দিয়ে চরম skew আলাদা করে হাইব্রিড পাথে পাঠানো হয়।", "`celebrity_threshold` isolates extreme skew onto the read-time merge path."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: সর্টেড পার্সেন্টাইল (p50/p95/p99) বের করা", "Step 2: Compute True Percentiles (p50/p95/p99)"),
          explain: t(
            "রেসপন্স টাইম ডিস্ট্রিবিউশনকে সর্ট করে নিয়ার-র‍্যাঙ্ক ইনডেক্স দিয়ে p50, p95, p99 বের করলে মিডিয়ান ও টেইল পরিষ্কার আলাদা হয়ে যায়।",
            "Sorting the distribution and indexing nearest-rank p50, p95, and p99 cleanly separates typical experience from tail outliers.",
          ),
          lang: "csharp",
          code: `double[] sorted = samples.OrderBy(x => x).ToArray();
double p50 = sorted[(int)Math.Ceiling(0.50 * sorted.Length) - 1];
double p99 = sorted[(int)Math.Ceiling(0.99 * sorted.Length) - 1];`,
          output: `p50 = 24.0 ms (typical user)
p99 = 980.0 ms (1 in 100 requests!)`,
          breakdown: [
            t("p50 দেখায় অর্ধেক ইউজার কত ফাস্ট রেসপন্স পেল।", "p50 shows the median threshold half of requests beat."),
            t("p99 দেখায় সবচেয়ে ধীর 1% রিকোয়েস্টের সীমা।", "p99 exposes the floor of the slowest 1% of requests."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: Tail Latency Amplification মডেল করা", "Step 3: Quantify Tail Latency Amplification"),
          explain: t(
            "একটি এন্ড-ইউজার রিকোয়েস্ট `n`টি প্যারালাল ব্যাকএন্ড কল করলে পুরো রিকোয়েস্টের সময় হলো `max(t_1, ..., t_n)` — তাই ধীর হওয়ার সম্ভাবনা সূচকীয়ভাবে বাড়ে।",
            "When one user request fans out to `n` parallel backend calls, total latency is `max(t_1, ..., t_n)`, amplifying tail probability rapidly.",
          ),
          lang: "c",
          code: `double p_user_slow = 1.0 - pow(1.0 - 0.01, 100); // 100 parallel calls at p99
// p_user_slow = 0.63396 -> 63.4% of users experience tail latency!`,
          output: `n=100, p=0.01 => 63.40% of end-user requests hit backend p99!`,
          breakdown: [
            t("প্রতিটি ব্যাকএন্ড 99% SLA মানলেও এন্ড-ইউজার মাত্র 36.6% সময় ফাস্ট রেসপন্স পায়।", "Even if every backend meets a 99% SLO, end users only get fast responses 36.6% of the time."),
            t("সমাধান: Hedged requests (কয়েক মিলিসেকেন্ড পর ব্যাকআপ রেপ্লিকায় ডুপ্লিকেট রিড পাঠানো) ও ফ্যান-আউট কমানো।", "Mitigation: Hedged requests to backup replicas and reducing synchronous fan-out."),
          ],
        },
      ],
      symbolWarning: {
        title: t("সতর্কতা: যে সংখ্যাগুলো ভুলভাবে পড়লে আর্কিটেকচার ভেঙে পড়ে", "Watch Out: Numbers That Break Architectures When Misread"),
        items: [
          {
            symbol: "p99 ≠ 99% uptime",
            context: t("SLO/SLA ডিজাইন", "SLO/SLA Design"),
            meaning: t(
              "p99 রেসপন্স টাইম হলো লেটেন্সি পার্সেন্টাইল (প্রতি 100 রিকোয়েস্টে 1টি ধীর), আর 99.9% availability হলো আপটাইম (বছরে ~8.76 ঘণ্টা ডাউনটাইম)।",
              "p99 is a latency percentile (1 in 100 requests slower), whereas 99.9% availability is uptime (~8.76 hours/year downtime).",
            ),
          },
          {
            symbol: "avg(p99_1, p99_2)",
            context: t("মাল্টি-নোড মনিটরিং", "Multi-Node Monitoring"),
            meaning: t(
              "আলাদা সার্ভার বা টাইম-উইন্ডোর p99-এর গড় নেওয়া গাণিতিকভাবে ভুল — সবসময় হিস্টোগ্রাম বাকেট মার্জ করো।",
              "Averaging p99s across hosts or windows is invalid — always merge underlying histogram buckets.",
            ),
          },
        ],
      },
      traps: [
        {
          title: t("ফাঁদ ১: লোড টেস্টে Coordinated Omission", "Trap 1: Coordinated Omission in Load Tests"),
          severity: "perf",
          lang: "csharp",
          incorrectCode: `// Closed-loop client: waits for slow response before sending next!
for (int i = 0; i < 1000; i++) {
    await http.GetAsync("/api/feed"); // Masks server queueing!
}`,
          errorOutput: `Reported p99: 45ms (FAKE! Real production p99 under 500 RPS: 1850ms)`,
          correctCode: `// Open-loop arrival rate: schedule requests on a fixed Poisson/constant tick
using var timer = new PeriodicTimer(TimeSpan.FromMilliseconds(2));
while (await timer.WaitForNextTickAsync(ct)) {
    _ = MeasureRequestAsync(http, "/api/feed", histogram);
}`,
          explanation: t(
            "ক্লোজড-লুপ লোড টেস্টার সার্ভার স্লো হলে নিজেও স্লো হয়ে যায়, ফলে কিউ তৈরি হয় না। ওপেন-লুপ লোড জেনারেটর বাস্তব ট্র্যাফিকের মতো নির্ধারিত হারে রিকোয়েস্ট পাঠায়।",
            "Closed-loop load generators slow down whenever the server slows down, preventing real queues from forming. Open-loop generators send requests at the target arrival rate.",
          ),
        },
        {
          title: t("ফাঁদ ২: সেলিব্রিটি ইউজারের জন্য ব্লাইন্ড Write Fan-out", "Trap 2: Unbounded Write Fan-out for Celebrities"),
          severity: "perf",
          lang: "rust",
          incorrectCode: `fn post_tweet(author_id: u64, followers: &[u64], tweet: &str) {
    for &f in followers { // 30,000,000 iterations blocks worker queue!
        push_to_timeline_cache(f, tweet);
    }
}`,
          errorOutput: `Queue backlog explodes -> 5s SLA breached -> cascading timeouts`,
          correctCode: `fn post_tweet(author_id: u64, followers: &[u64], tweet: &str) {
    save_global_tweet(author_id, tweet);
    if followers.len() <= 100_000 {
        enqueue_async_fanout(followers, tweet);
    } // Celebrities are merged at read time (Hybrid approach)!
}`,
          explanation: t(
            "গড় ফলোয়ার সংখ্যা কম হলেও টপ 0.01% সেলিব্রিটি ইউজার পুরো ফ্যান-আউট কিউ জাম করে দেয়। হাইব্রিড ফ্যান-আউট এই skew আলাদা করে সামলায়।",
            "Even when mean follower count is small, the top 0.01% celebrities saturate write queues. Hybrid fan-out routes them to read-time merge.",
          ),
        },
        {
          title: t("ফাঁদ ৩: শুধু Fault Prevention-এর উপর ভরসা, Recovery টেস্ট না করা", "Trap 3: Trusting Untested Error-Handling Paths"),
          severity: "crash",
          lang: "c",
          incorrectCode: `// Error handler written once, never exercised in staging or prod
if (replica_write(node, buf, len) < 0) {
    free(buf);
    return retry_on_backup(node, buf, len); // Use-after-free on failover!
}`,
          errorOutput: `SIGSEGV during first real disk outage -> total cluster failure!`,
          correctCode: `if (replica_write(node, buf, len) < 0) {
    int rc = retry_on_backup(node, buf, len);
    free(buf);
    return rc; // Tested continuously via fault injection / Chaos testing!
}`,
          explanation: t(
            "OSDI 2014 স্টাডি (DDIA Ch 1 ref [3]) দেখায় বেশিরভাগ ক্যাটাস্ট্রফিক ডিস্ট্রিবিউটেড ফেলিওর আসে আনটেস্টেড এরর-হ্যান্ডলিং কোড থেকে। নিয়মিত fault injection চালাও।",
            "Yuan et al. (OSDI 2014, cited in DDIA Ch 1) found most catastrophic distributed failures stem from buggy, untested error handlers. Exercise failover paths continuously.",
          ),
        },
      ],
      advancedDive: {
        heading: t("ডিপ ডাইভ: Vertical Scaling (Scale Up) বনাম Horizontal Scaling (Shared-Nothing)", "Deep Dive: Vertical Scaling vs Shared-Nothing Horizontal Scaling"),
        intro: t(
          "লোড বাড়লে রিসোর্স যোগ করার মূলত দুটি দর্শন আছে (DDIA Ch 1, pp. 17–18) — বাস্তব সিস্টেমে বেশিরভাগ সময় দুটির প্র্যাগম্যাটিক মিশ্রণ কাজে দেয়।",
          "When load grows, architectures balance scaling up (bigger machine) against scaling out (shared-nothing cluster) — pragmatic systems blend both (DDIA pp. 17–18).",
        ),
        blocks: [
          {
            title: t("Shared-Nothing আর্কিটেকচার ও Elastic বনাম Manual Scaling", "Shared-Nothing Architecture & Elastic vs Manual Scaling"),
            body: t(
              "**Shared-nothing** ক্লাস্টারে প্রতিটি নোড নিজস্ব CPU, RAM ও ডিস্ক ব্যবহার করে এবং নেটওয়ার্কে সমন্বয় করে। Stateless অ্যাপ্লিকেশন সার্ভার অটো-স্কেল (elastic) করা সহজ, কিন্তু **stateful data systems** অটো-স্কেল করা জটিল ও ঝুঁকিপূর্ণ — তাই ডেটাবেস স্কেলিংয়ে এখনো সতর্ক ম্যানুয়াল প্ল্যানিং ও ক্যাপাসিটি টেস্টিং সবচেয়ে নিরাপদ।",
              "In a **shared-nothing** cluster, each node uses independent CPU, RAM, and disk, coordinating over the network. Stateless web tiers auto-scale elastically, whereas **stateful data stores** are far riskier to auto-rebalance and still benefit from deliberate capacity planning.",
            ),
          },
          {
            title: t("অপরাবিলিটি ও দুর্ঘটনাজনিত জটিলতা (Accidental Complexity)", "Operability & Taming Accidental Complexity"),
            body: t(
              "একটি বড় কোডবেস যখন 'Big Ball of Mud' হয়ে যায়, তখন ছোট একটি ফিচার যোগ করতেও বাগ তৈরি হয়। ভালো **abstractions** (যেমন SQL বা হাই-লেভেল ট্রানজ্যাকশন API) ইমপ্লিমেন্টেশনের জটিলতা লুকিয়ে রেখে সিস্টেমকে **simple** ও **evolvable** রাখে।",
              "When complexity snowballs into a 'Big Ball of Mud', every change risks regressions. Clean **abstractions** (like SQL or storage engines) hide incidental mechanics so teams preserve **simplicity** and **evolvability**.",
            ),
          },
        ],
        checklist: [
          t("সিস্টেমের প্রধান Load Parameters (RPS, read/write ratio, fan-out skew) লিখিত আছে কি?", "Are primary load parameters (RPS, read/write ratio, fan-out skew) explicitly documented?"),
          t("ড্যাশবোর্ডে Mean-এর পাশাপাশি client-side p50, p95, p99 হিস্টোগ্রাম ট্র্যাক হচ্ছে কি?", "Are client-side p50, p95, and p99 tracked via mergeable histograms alongside mean?"),
          t("ফেলওভার ও রোলব্যাক পাথ কি নিয়মিত স্টেজিং বা ফাল্ট-ইনজেকশনে টেস্ট করা হয়?", "Are failover, recovery, and rollback paths continuously exercised via fault injection?"),
        ],
      },
      practicePrompt: {
        title: t("প্র্যাকটিস চ্যালেঞ্জ: Hybrid Fan-out Router ডিজাইন", "Practice Challenge: Design a Hybrid Fan-out Router"),
        prompt: t(
          "একটি ফাংশন লেখো যা ইউজারের ফলোয়ার সংখ্যা ও `celebrity_threshold` দেখে সিদ্ধান্ত নেবে টুইটটি Write-time Fan-out কিউতে যাবে নাকি Read-time Merge লিস্টে থাকবে, এবং আনুমানিক রাইট-অ্যামপ্লিফিকেশন রিটার্ন করবে।",
          "Write a function that decides whether a tweet should be pushed via write-time fan-out or pulled via read-time merge given a follower count and `celebrity_threshold`, returning the write-amplification factor.",
        ),
        hint: t(
          "যদি `followers <= threshold` হয় তবে write amplification = `1 + followers`, অন্যথায় কেবল গ্লোবাল টেবিলে `1` রাইট হবে।",
          "If `followers <= threshold`, write amplification is `1 + followers`; otherwise only `1` global write occurs.",
        ),
        lang: "rust",
        sampleSolution: `#[derive(Debug, PartialEq)]
enum DeliveryStrategy { WriteFanout(u64), ReadMergeOnly }

fn route_tweet(followers: u64, threshold: u64) -> (DeliveryStrategy, u64) {
    if followers <= threshold {
        (DeliveryStrategy::WriteFanout(followers), 1 + followers)
    } else {
        (DeliveryStrategy::ReadMergeOnly, 1)
    }
}`,
      },
      nextBridge: {
        text: t(
          "Reliability ও Scalability-র ভিত্তি পরিষ্কার হলো! এবার চলো পরের অধ্যায়ে দেখি ডেটাকে কীভাবে মডেল করা হয় (Relational vs Document vs Graph) আর সময়ের সাথে স্কিমা বদলালে Protobuf ও Avro কীভাবে জিরো-ডাউনটাইমে বাইট এনকোড করে।",
          "With Reliability and Scalability grounded, let's dive into how data is modeled (Relational vs Document vs Graph) and how Protobuf & Avro evolve binary schemas with zero downtime.",
        ),
        nextSlug: "ddia-data-models-encoding-evolution",
        nextTitle: t("ডেটা মডেল ও বাইনারি এনকোডিং ইভোলিউশন (DDIA Ch 2 & 4)", "Data Models & Binary Encoding Evolution (DDIA Ch 2 & 4)"),
      },
    },
  },

  // =========================================================================
  // LESSON 602: ddia-data-models-encoding-evolution
  // =========================================================================
  {
    slug: "ddia-data-models-encoding-evolution",
    stageId: 4,
    order: 602,
    codeMode: "tri-lang",
    title: t(
      "ডেটা মডেল, Declarative Queries ও বাইনারি এনকোডিং ইভোলিউশন: Relational/Document/Graph, Protobuf ও Avro",
      "Data Models, Declarative Queries & Binary Encoding Evolution: Relational/Document/Graph, Protobuf & Avro",
    ),
    shortTitle: t("Data Models ও Protobuf/Avro", "Data Models & Protobuf/Avro"),
    summary: t(
      "DDIA Ch 2 ও Ch 4-এর মূল গভীরে: কেন Relational, Document ও Graph মডেল আলাদা সমস্যার সমাধান করে, Schema-on-Read বনাম Schema-on-Write, Declarative (SQL/CSS) বনাম Imperative কোয়েরি, JSON-এর `2^53` নম্বর ফাঁদ, এবং কেন rolling upgrade-এ Forward/Backward Compatibility ধরে রাখতে Thrift/Protobuf (field tags) ও Apache Avro (writer/reader schema resolution) ব্যবহার করা হয়।",
      "Deep dive into DDIA Ch 2 & Ch 4: choosing between Relational, Document, and Graph models, Schema-on-Read vs Schema-on-Write, Declarative (SQL/CSS) vs Imperative queries, JSON's `2^53` precision trap, and how Thrift/Protobuf (field tags) and Apache Avro (writer/reader schema resolution) guarantee forward & backward compatibility during rolling upgrades.",
    ),
    readMinutes: 27,
    difficulty: "Intermediate",
    prerequisites: ["ddia-foundations-reliability-scalability"],
    whyItMatters: t(
      "ডেটা মডেল ঠিক করে দেয় তুমি সমস্যাটাকে কীভাবে ভাবছো — ভুল মডেল নিলে ৪ লাইনের গ্রাফ কোয়েরি ২৯ লাইনের জটিল SQL হয়ে যায়! আর মাইক্রোসার্ভিসে রোলিং ডিপ্লয়মেন্টের সময় পুরোনো ও নতুন ভার্সনের কোড একই সাথে চলে: এনকোডিং ও স্কিমা ইভোলিউশন (Forward/Backward compatibility) না বুঝলে একটিমাত্র ফিল্ড যোগ বা রিনেম করেই পুরো প্রোডাকশন ক্র্যাশ করিয়ে ফেলবে।",
      "Your data model shapes how you think about the problem—picking the wrong one turns a 4-line graph query into 29 lines of recursive SQL. And during rolling deployments, old and new code coexist: without understanding encoding and schema evolution (forward/backward compatibility), adding or renaming one field can crash production.",
    ),
    mentalModel: {
      heading: t(
        "ডেটা মডেল নির্বাচন + বাইনারি ওয়্যার ফরম্যাটে স্কিমা ইভোলিউশন",
        "Choosing the Right Data Model + Evolving Binary Wire Formats Safely",
      ),
      paragraphs: [
        t(
          "**১. Relational vs Document vs Graph (DDIA Ch 2):** তোমার অ্যাপ্লিকেশনের অবজেক্ট ও রিলেশনাল টেবিলের অমিলকে বলে **Impedance Mismatch**। LinkedIn প্রোফাইলের মতো **one-to-many** ট্রি-স্ট্রাকচার (positions, education) ডকুমেন্ট মডেলে (JSON/BSON) একসাথে রাখলে চমৎকার **storage locality** পাওয়া যায় — একটিমাত্র ডিস্ক সিকেই পুরো প্রোফাইল আসে। কিন্তু **many-to-one** ও **many-to-many** রিলেশনশিপ (যেমন কোম্পানি এনটিটি বা ইউজার রেকমেন্ডেশন) বাড়লে ডকুমেন্ট ডেটাবেসে join দুর্বল হওয়ায় অ্যাপ্লিকেশন কোডে ম্যানুয়ালি join বা denormalization করতে হয় (যেমন ১৯৭০-এর দশকের IBM IMS hierarchical ও CODASYL network মডেলে access path হাতে লিখতে হতো!)। আর ডেটা খুব বেশি আন্তঃসংযুক্ত হলে **Graph model** (Property Graph যেমন Neo4j/Cypher বা Triple-Store যেমন SPARQL) সবচেয়ে স্বাভাবিক।",
          "**1. Relational vs Document vs Graph (DDIA Ch 2):** The gap between OOP objects and SQL tables is the **impedance mismatch**. Self-contained **one-to-many** trees (like a LinkedIn résumé) enjoy great **storage locality** in document stores (JSON/BSON). Yet as **many-to-one** and **many-to-many** links grow (company entities, recommendations), document stores struggle with joins—echoing 1970s IBM IMS and CODASYL access paths! Relational databases shine with joins and query optimizers, while heavily interconnected domains fit **Graph models** (Property Graphs / Cypher or Triple-Stores / SPARQL).",
        ),
        t(
          "**২. Schema-on-Read vs Schema-on-Write ও Declarative vs Imperative:** Document ডেটাবেসকে 'schemaless' বলা ভুল — আসলে তা **Schema-on-Read** (ডায়নামিক টাইপিংয়ের মতো: পড়ার সময় কোড স্ট্রাকচার ধরে নেয়), আর Relational হলো **Schema-on-Write** (স্ট্যাটিক টাইপিংয়ের মতো: লেখার সময় ডাটাবেস স্কিমা যাচাই করে)। অন্যদিকে **Declarative** ভাষা (SQL, CSS) শুধু বলে *কী* চাই, *কীভাবে* আনবে তা বলে না — ফলে ডাটাবেসের **Query Optimizer** ইনডেক্স বাছাই, প্যারালাল এক্সিকিউশন ও ভেতরের স্টোরেজ অপ্টিমাইজেশন স্বয়ংক্রিয়ভাবে করতে পারে, যা **Imperative** লুপ কোডে সম্ভব নয়।",
          "**2. Schema-on-Read vs Schema-on-Write & Declarative vs Imperative:** Document stores aren't truly 'schemaless'—they use **schema-on-read** (like dynamic typing), whereas relational databases enforce **schema-on-write** (like static typing). Meanwhile, **declarative** languages (SQL, CSS) state *what* pattern you want rather than *how* to fetch it, freeing the **query optimizer** to pick indexes, reorder joins, and parallelize execution without rewriting application code.",
        ),
        t(
          "**৩. কেন Language-Specific Serializer ও JSON যথেষ্ট নয় (DDIA Ch 4):** Java `Serializable` বা Python `pickle` ভাষার সাথে আটকে দেয়, ভার্সনিং ভাঙে, আর আনট্রাস্টেড বাইট ডিকোড করতে গিয়ে **Remote Code Execution (RCE)** নিরাপত্তা ঝুঁকি তৈরি করে! JSON/XML ল্যাঙ্গুয়েজ-ইন্ডিপেন্ডেন্ট হলেও ভার্বোজ এবং নম্বরে অস্পষ্টতা আছে — যেমন JavaScript-এর IEEE 754 float `2^53`-এর বড় 64-bit ইন্টিজার (Twitter-এর 64-bit Tweet ID!) নির্ভুলভাবে রাখতে পারে না, তাই Twitter-কে একই ID নম্বর ও স্ট্রিং দুইভাবেই পাঠাতে হয়!",
          "**3. Why Language-Specific Serializers & JSON Fall Short (DDIA Ch 4):** Built-in serializers (`java.io.Serializable`, Python `pickle`) lock you into one language, neglect versioning, and enable **Remote Code Execution (RCE)** when instantiating arbitrary classes. JSON/XML are cross-language but verbose and ambiguous on numbers—JavaScript's IEEE 754 doubles corrupt 64-bit integers above `2^53` (forcing Twitter to duplicate tweet IDs as strings!).",
        ),
        t(
          "**৪. Thrift/Protobuf (Field Tags) বনাম Apache Avro (Writer/Reader Schema):** রোলিং আপগ্রেডে **Backward Compatibility** (নতুন কোড পুরোনো ডেটা পড়বে) এবং **Forward Compatibility** (পুরোনো কোড নতুন ডেটা পড়বে) অপরিহার্য। **Protobuf (33B)** ও **Thrift CompactProtocol (34B)** ফিল্ডের নাম না লিখে **Field Tag Number** (যেমন `1, 2, 3`) + **Wire Type** + **Varint** লেখে। তাই নতুন optional ফিল্ড যোগ করলে পুরোনো কোড অচেনা ট্যাগ দেখে তার wire type অনুযায়ী ঠিক ততগুলো বাইট স্কিপ করে! কিন্তু ট্যাগ নম্বর কখনোই পুনর্ব্যবহার করা যাবে না। অন্যদিকে **Apache Avro (32B)** কোনো ট্যাগ নম্বরই রাখে না — কেবল ভ্যালুগুলো পরপর লেখে এবং ডিকোডের সময় **Writer's Schema** ও **Reader's Schema** পাশাপাশি মিলিয়ে ফিল্ডের নাম দিয়ে রেজলভ করে (ডিফল্ট ভ্যালু ও `union { null, long }` বাধ্যতামূলক)। ফলে ডায়নামিকালি জেনারেটেড ডেটাবেস ডাম্পের জন্য Avro অসাধারণ!",
          "**4. Thrift/Protobuf (Field Tags) vs Apache Avro (Writer/Reader Schema):** Rolling upgrades demand **Backward Compatibility** (new code reads old data) and **Forward Compatibility** (old code reads new data). **Protobuf (33B)** and **Thrift CompactProtocol (34B)** replace field names with numeric **field tags** (`1, 2, 3`), **wire types**, and **varints**—letting old parsers safely skip unknown tags by byte length (rule: never reuse a tag, never add a `required` field). **Apache Avro (32B)** drops tags altogether, concatenating raw values and resolving differences side-by-side between **writer's schema** and **reader's schema** by field name (only adding/removing fields with defaults and explicit `union { null, T }`), making Avro ideal for dynamically generated schemas.",
        ),
      ],
      analogy: t(
        "Protobuf হলো কুরিয়ার পার্সেলের গায়ে নম্বরওয়ালা স্টিকার (Tag 1 = নাম, Tag 2 = বয়স): পুরোনো ডেলিভারি ম্যান Tag 4 চিনতে না পারলেও স্টিকারের মাপ দেখে সেটাকে নিরাপদে পাশ কাটিয়ে যায়। আর Avro হলো স্টিকার ছাড়া বাক্সের ভেতর সিরিয়াল করে জিনিস রাখা — যেখানে প্রেরকের প্যাকিং লিস্ট (Writer's Schema) আর প্রাপকের চেকলিস্ট (Reader's Schema) পাশাপাশি মিলিয়ে সব জিনিস বের করা হয়!",
        "Protobuf is a parcel with numbered stickers (Tag 1 = name, Tag 2 = age): an older courier who doesn't know Tag 4 reads its size label and skips right over it. Avro strips all stickers and packs items back-to-back, relying on comparing the sender's packing list (Writer's Schema) against the receiver's checklist (Reader's Schema) side-by-side!",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "Protobuf-এ একটি লাইভ সার্ভিসে `optional int64 user_id = 2;` ফিল্ডটি ডিলিট করে এক বছর পর সেই একই ট্যাগ নম্বর `2`-এ নতুন ফিল্ড `optional string email = 2;` যোগ করলে কী ভয়াবহ ঘটনা ঘটবে?",
        "In a live Protobuf service, you delete `optional int64 user_id = 2;` and a year later reuse tag `2` for `optional string email = 2;`. What breaks?",
      ),
      answer: t(
        "পুরোনো ডেটাবেস ব্যাকআপ, কাফকা লগ বা পুরোনো নোডে এখনো ট্যাগ `2`-এ `int64` (varint) ডেটা পড়ে আছে! নতুন কোড সেটাকে `string` (length-delimited) ভেবে পার্স করতে গিয়ে **ডিকোডিং ফেইল বা সাইলেন্ট ডেটা করাপশন** ঘটাবে। তাই Protobuf-এ ডিলিট করা ট্যাগ নম্বর সবসময় `reserved 2;` করে আজীবনের জন্য লক রাখতে হয়!",
        "Historical rows, Kafka logs, or old nodes still hold `int64` (varint) data under tag `2`. New code expects length-delimited UTF-8 `string` bytes under tag `2`, causing **parse failures or silent corruption**. Always mark retired Protobuf tags `reserved 2;` forever!",
      ),
    },
    visualizerId: "architecture-layers",
    visualizerIntro: t(
      "অ্যাপ্লিকেশন অবজেক্ট থেকে ডেটা মডেল, এনকোডিং ওয়্যার ফরম্যাট ও স্টোরেজ লেয়ার পর্যন্ত ডেটা কীভাবে প্রবাহিত হয় — নিচের আর্কিটেকচার লেয়ার ভিজুয়ালাইজারে দেখে নাও।",
      "Trace how data flows across application objects, data models, wire encoding formats, and storage layers in the architecture visualizer below.",
    ),
    codeExample: {
      title: t(
        "Protobuf-স্টাইল Varint + Field Tag এনকোডার/ডিকোডার (Forward-Compatible Unknown Field Skipping)",
        "Protobuf-Style Varint + Field Tag Encoder/Decoder with Forward-Compatible Skipping in C17, Rust & C#",
      ),
      description: t(
        "নতুন ভার্সনের Writer (v2) তিনটি ফিল্ড (Tag 1: `user_name`, Tag 2: `fav_num`, Tag 3: নতুন ফিল্ড `role`) এনকোড করে। পুরোনো ভার্সনের Reader (v1) Tag 3 চেনে না — কিন্তু wire-type দেখে নির্ভুলভাবে স্কিপ করে **Forward Compatibility** প্রমাণ করে!",
        "A v2 writer encodes 3 fields (Tag 1: `user_name`, Tag 2: `fav_num`, Tag 3: new `role`). A v1 reader that doesn't know Tag 3 reads its wire type, skips the exact byte length, and decodes v2 data cleanly—demonstrating real **Forward Compatibility**!",
      ),
      c: {
        code: `#include <stdint.h>
#include <stdio.h>
#include <string.h>

// Wire types (same principle as Protobuf): 0 = Varint, 2 = Length-delimited
enum { WIRE_VARINT = 0, WIRE_BYTES = 2 };

static size_t encode_varint(uint8_t *buf, uint64_t v) {
    size_t n = 0;
    while (v >= 0x80) {
        buf[n++] = (uint8_t)((v & 0x7F) | 0x80);
        v >>= 7;
    }
    buf[n++] = (uint8_t)v;
    return n;
}

static size_t decode_varint(const uint8_t *buf, size_t len, uint64_t *out) {
    uint64_t val = 0;
    unsigned shift = 0;
    for (size_t i = 0; i < len && shift < 64; i++) {
        val |= (uint64_t)(buf[i] & 0x7F) << shift;
        if ((buf[i] & 0x80) == 0) { *out = val; return i + 1; }
        shift += 7;
    }
    return 0;
}

static size_t write_string(uint8_t *buf, uint32_t tag, const char *s) {
    size_t slen = strlen(s), pos = 0;
    pos += encode_varint(buf + pos, ((uint64_t)tag << 3) | WIRE_BYTES);
    pos += encode_varint(buf + pos, slen);
    memcpy(buf + pos, s, slen);
    return pos + slen;
}

static size_t write_u64(uint8_t *buf, uint32_t tag, uint64_t v) {
    size_t pos = 0;
    pos += encode_varint(buf + pos, ((uint64_t)tag << 3) | WIRE_VARINT);
    pos += encode_varint(buf + pos, v);
    return pos;
}

int main(void) {
    uint8_t wire[128];
    size_t len = 0;
    // v2 Writer encodes tags 1, 2, AND new tag 3 ("architect")
    len += write_string(wire + len, 1, "Martin");
    len += write_u64(wire + len, 2, 1337);
    len += write_string(wire + len, 3, "architect");
    printf("v2 encoded size: %zu bytes (no field names on wire!)\\n", len);

    // v1 Reader only knows tags 1 and 2; safely skips unknown tag 3!
    size_t pos = 0;
    while (pos < len) {
        uint64_t key = 0;
        pos += decode_varint(wire + pos, len - pos, &key);
        uint32_t tag = (uint32_t)(key >> 3);
        uint32_t wtype = (uint32_t)(key & 0x07);
        if (wtype == WIRE_VARINT) {
            uint64_t v = 0;
            pos += decode_varint(wire + pos, len - pos, &v);
            if (tag == 2) printf("v1 read tag 2 (fav_num) = %llu\\n", (unsigned long long)v);
            else printf("v1 skipped unknown varint tag %u\\n", tag);
        } else if (wtype == WIRE_BYTES) {
            uint64_t slen = 0;
            pos += decode_varint(wire + pos, len - pos, &slen);
            if (tag == 1) printf("v1 read tag 1 (user_name) = %.*s\\n", (int)slen, (const char *)(wire + pos));
            else printf("v1 skipped unknown bytes tag %u (%llu bytes)\\n", tag, (unsigned long long)slen);
            pos += (size_t)slen;
        }
    }
    return 0;
}`,
        note: t(
          "দেখো কীভাবে `1337` সংখ্যাটি 8 বাইটের বদলে মাত্র 2 বাইটে Varint হয়ে বসেছে, আর v1 Reader অচেনা Tag 3-এর wire-type `WIRE_BYTES` দেখে ঠিক 9 বাইট স্কিপ করে নিয়েছে!",
          "Notice how `1337` encodes in just 2 varint bytes instead of 8, and the v1 reader skips unknown Tag 3 cleanly by reading its `WIRE_BYTES` length prefix!",
        ),
        runCmd: "gcc -O2 -Wall -Wextra -std=c17 wire_proto.c -o wire_proto && ./wire_proto",
      },
      rust: {
        code: `const WIRE_VARINT: u64 = 0;
const WIRE_BYTES: u64 = 2;

fn encode_varint(out: &mut Vec<u8>, mut v: u64) {
    while v >= 0x80 {
        out.push(((v & 0x7F) | 0x80) as u8);
        v >>= 7;
    }
    out.push(v as u8);
}

fn decode_varint(buf: &[u8]) -> (u64, usize) {
    let (mut val, mut shift) = (0u64, 0u32);
    for (i, &b) in buf.iter().enumerate() {
        val |= ((b & 0x7F) as u64) << shift;
        if b & 0x80 == 0 { return (val, i + 1); }
        shift += 7;
    }
    panic!("truncated varint");
}

fn write_str(out: &mut Vec<u8>, tag: u64, s: &str) {
    encode_varint(out, (tag << 3) | WIRE_BYTES);
    encode_varint(out, s.len() as u64);
    out.extend_from_slice(s.as_bytes());
}

fn write_u64(out: &mut Vec<u8>, tag: u64, v: u64) {
    encode_varint(out, (tag << 3) | WIRE_VARINT);
    encode_varint(out, v);
}

fn main() {
    let mut wire = Vec::new();
    // v2 Writer emits tags 1, 2, and new tag 3
    write_str(&mut wire, 1, "Martin");
    write_u64(&mut wire, 2, 1337);
    write_str(&mut wire, 3, "architect");
    println!("v2 encoded size: {} bytes", wire.len());

    // v1 Reader decodes tags 1 & 2, skipping unknown tag 3
    let mut pos = 0;
    while pos < wire.len() {
        let (key, n) = decode_varint(&wire[pos..]);
        pos += n;
        let (tag, wtype) = (key >> 3, key & 0x07);
        match wtype {
            WIRE_VARINT => {
                let (v, m) = decode_varint(&wire[pos..]);
                pos += m;
                if tag == 2 { println!("v1 read tag 2 = {v}"); }
                else { println!("v1 skipped unknown varint tag {tag}"); }
            }
            WIRE_BYTES => {
                let (slen, m) = decode_varint(&wire[pos..]);
                pos += m;
                let end = pos + slen as usize;
                if tag == 1 {
                    println!("v1 read tag 1 = {}", std::str::from_utf8(&wire[pos..end]).unwrap());
                } else {
                    println!("v1 skipped unknown bytes tag {tag} ({slen}B)");
                }
                pos = end;
            }
            _ => panic!("unsupported wire type"),
        }
    }
}`,
        note: t(
          "প্রোডাকশন Rust-এ `prost` (Protobuf) বা `apache-avro` ক্রেট একই বাইনারি ফরম্যাট জেনারেট করে এবং স্লাইস বাউন্ড-চেকিংয়ে বাফার ওভারফ্লো অসম্ভব করে তোলে।",
          "In production Rust, `prost` (Protobuf) and `apache-avro` generate this exact wire layout with slice bounds checking preventing buffer overruns.",
        ),
        runCmd: "rustc -O wire_proto.rs -o wire_proto && ./wire_proto",
      },
      csharp: {
        code: `using System;
using System.Collections.Generic;
using System.Text;

class WireProtoDemo
{
    const ulong WireVarint = 0, WireBytes = 2;

    static void EncodeVarint(List<byte> buf, ulong v)
    {
        while (v >= 0x80) { buf.Add((byte)((v & 0x7F) | 0x80)); v >>= 7; }
        buf.Add((byte)v);
    }

    static (ulong Val, int Read) DecodeVarint(ReadOnlySpan<byte> span)
    {
        ulong val = 0; int shift = 0;
        for (int i = 0; i < span.Length; i++)
        {
            val |= (ulong)(span[i] & 0x7F) << shift;
            if ((span[i] & 0x80) == 0) return (val, i + 1);
            shift += 7;
        }
        throw new FormatException("Truncated varint");
    }

    static void WriteStr(List<byte> buf, ulong tag, string s)
    {
        byte[] bytes = Encoding.UTF8.GetBytes(s);
        EncodeVarint(buf, (tag << 3) | WireBytes);
        EncodeVarint(buf, (ulong)bytes.Length);
        buf.AddRange(bytes);
    }

    static void WriteU64(List<byte> buf, ulong tag, ulong v)
    {
        EncodeVarint(buf, (tag << 3) | WireVarint);
        EncodeVarint(buf, v);
    }

    static void Main()
    {
        var wire = new List<byte>();
        WriteStr(wire, 1, "Martin");
        WriteU64(wire, 2, 1337);
        WriteStr(wire, 3, "architect");
        Console.WriteLine($"v2 encoded size: {wire.Count} bytes");

        ReadOnlySpan<byte> span = wire.ToArray();
        int pos = 0;
        while (pos < span.Length)
        {
            var (key, n) = DecodeVarint(span[pos..]); pos += n;
            ulong tag = key >> 3, wtype = key & 0x07;
            if (wtype == WireVarint)
            {
                var (v, m) = DecodeVarint(span[pos..]); pos += m;
                Console.WriteLine(tag == 2 ? $"v1 read tag 2 = {v}" : $"v1 skipped varint tag {tag}");
            }
            else if (wtype == WireBytes)
            {
                var (slen, m) = DecodeVarint(span[pos..]); pos += m;
                if (tag == 1) Console.WriteLine($"v1 read tag 1 = {Encoding.UTF8.GetString(span.Slice(pos, (int)slen))}");
                else Console.WriteLine($"v1 skipped bytes tag {tag} ({slen}B)");
                pos += (int)slen;
            }
        }
    }
}`,
        note: t(
          ".NET gRPC-তে `Google.Protobuf` একইভাবে `ReadOnlySpan<byte>` দিয়ে জিরো-কপি পার্সিং করে, যা JSON (`System.Text.Json`) থেকে অনেক কম CPU ও নেটওয়ার্ক ব্যান্ডউইথ খরচ করে।",
          "In .NET gRPC, `Google.Protobuf` parses directly over `ReadOnlySpan<byte>`, cutting both CPU and wire bandwidth dramatically compared to JSON.",
        ),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: t("মডেল বাছাই নির্ভর করে রিলেশনশিপের ধরনে", "Model Choice Follows Relationship Cardinality"),
        detail: t(
          "One-to-many ট্রি + লোকালিটি -> Document; Many-to-one/Many-to-many + অপ্টিমাইজড জয়েন -> Relational; গভীর আন্তঃসংযুক্ত নেটওয়ার্ক -> Graph (Property Graph / Triple-Store)।",
          "One-to-many trees + locality -> Document; Many-to-one/many-to-many + optimizer joins -> Relational; densely interconnected data -> Graph.",
        ),
      },
      {
        title: t("Declarative কোয়েরি ভবিষ্যতের অপ্টিমাইজেশন আনলক করে", "Declarative Queries Unlock Future Optimizations"),
        detail: t(
          "SQL বা CSS শুধু *কী* চাই তা বলে; ফলে কোয়েরি না বদলেই ডাটাবেস নতুন ইনডেক্স, প্যারালাল এক্সিকিউশন বা স্টোরেজ লেআউট বদলাতে পারে।",
          "SQL and CSS specify *what* rather than *how*, letting engines adopt new indexes, parallelism, and storage layouts without breaking queries.",
        ),
      },
      {
        title: t("Protobuf/Thrift (Field Tags) বনাম Avro (Writer/Reader Schema)", "Protobuf/Thrift (Tags) vs Avro (Writer/Reader Schema)"),
        detail: t(
          "Protobuf ট্যাগ নম্বর দিয়ে ফরওয়ার্ড-কম্প্যাটিবল স্কিপিং করে (ট্যাগ কখনো পুনর্ব্যবহার নয়!); Avro ট্যাগ ছাড়াই ৩২ বাইটে প্যাক করে এবং Writer/Reader স্কিমা ম্যাচ করে ডায়নামিক স্কিমা সাপোর্ট করে।",
          "Protobuf uses field tags for forward-compatible skipping (never reuse tags!); Avro packs into 32B without tags and resolves writer/reader schemas by name, shining for dynamic schemas.",
        ),
      },
      {
        title: t("RPC ≠ Local Function Call", "RPC Is Fundamentally Different From a Local Function Call"),
        detail: t(
          "নেটওয়ার্ক কল টাইমআউট হতে পারে (কাজ হয়েছে কি না অজানা!), রিট্রাইয়ে ডুপ্লিকেট এফেক্ট আটকাতে idempotence লাগে, আর ডেটা বাইটে এনকোড করতে হয়।",
          "Network calls can time out with ambiguous outcomes, retries require idempotence, latencies vary wildly, and every argument must be encoded to bytes.",
        ),
      },
    ],
    tradeoffs: [
      {
        label: t("বাইনারি এনকোডিং (Protobuf / Avro) বনাম JSON", "Binary Encoding (Protobuf / Avro) vs JSON"),
        c: t("`nanopb` বা কাস্টম বাইনারি পার্সার এমবেডেড/লো-লেটেন্সি সিস্টেমে জিরো-ম্যালক ও অতি দ্রুত।", "`nanopb` or custom binary codecs give zero-malloc, ultra-low-latency parsing."),
        rust: t("`prost` ও `serde` কম্পাইল-টাইম কোডজেনে নিরাপদ, টাইপ-চেকড জিরো-কপি ডিকোডিং দেয়।", "`prost` and `serde` deliver compile-time type-checked, zero-copy decoding."),
        csharp: t("`Google.Protobuf` ও `Apache.Avro` এন্টারপ্রাইজ gRPC/Kafka স্কিমা রেজিস্ট্রিতে ফার্স্ট-ক্লাস।", "`Google.Protobuf` and `Apache.Avro` have first-class gRPC and Kafka Schema Registry tooling."),
      },
      {
        label: t("Schema-on-Write বনাম Schema-on-Read", "Schema-on-Write vs Schema-on-Read"),
        c: t("স্ট্যাটিক `struct` লেআউট Schema-on-Write-এর সাথে দারুণ মেলে; ডায়নামিক JSON পার্সিং ভারী।", "Static `struct` layouts pair naturally with schema-on-write; dynamic JSON is verbose."),
        rust: t("`enum` ও `Option<T>` দিয়ে Avro union এবং স্কিমা ইভোলিউশন কম্পাইল-টাইমেই সুরক্ষিত।", "Rust `enum` and `Option<T>` model Avro unions and schema evolution with compile-time safety."),
        csharp: t("EF Core মাইগ্রেশন (Schema-on-Write) ও `JsonDocument` (Schema-on-Read) — দুটোই PostgreSQL `jsonb`-এ একসাথে চলে।", "EF Core migrations (schema-on-write) and `JsonDocument` (schema-on-read) blend cleanly with PostgreSQL `jsonb`."),
      },
    ],
    quiz: [
      {
        id: "ddia2-q1",
        question: t(
          "ডকুমেন্ট ডেটাবেসকে 'schemaless' বলা কেন বিভ্রান্তিকর, এবং DDIA এর বদলে কোন পরিভাষা ব্যবহার করে?",
          "Why is calling document databases 'schemaless' misleading, and what term does DDIA prefer?",
        ),
        options: [
          t("কারণ ডকুমেন্ট ডেটাবেসে SQL `CREATE TABLE` বাধ্যতামূলক।", "Because document databases actually enforce SQL `CREATE TABLE`."),
          t("কারণ ডেটা পড়ার সময় অ্যাপ্লিকেশন কোড একটি অন্তর্নিহিত স্ট্রাকচার আশা করে — তাই সঠিক নাম হলো 'Schema-on-Read' (ডায়নামিক টাইপিংয়ের মতো)।", "Because reading code still assumes an implicit structure — the accurate term is 'Schema-on-Read' (analogous to dynamic type checking)."),
          t("কারণ JSON ফরম্যাটে কখনোই নেস্টেড অবজেক্ট রাখা যায় না।", "Because JSON format cannot represent nested objects."),
          t("কারণ ডকুমেন্ট ডেটাবেস কেবল গ্রাফ কোয়েরি সাপোর্ট করে।", "Because document databases only support graph queries."),
        ],
        correctIndex: 1,
        explanation: t(
          "DDIA Ch 2 (pp. 39–40): ডকুমেন্ট ডেটাবেসে স্কিমা ডেটাবেস এনফোর্স না করলেও অ্যাপ্লিকেশন কোডের ভেতরে একটি implicit schema থাকে, যা পড়ার সময় যাচাই হয় — একেই Schema-on-Read বলে।",
          "DDIA Ch 2 (pp. 39–40): Document databases have an implicit schema interpreted at read time (schema-on-read), contrasted with relational schema-on-write.",
        ),
      },
      {
        id: "ddia2-q2",
        question: t(
          "Declarative কোয়েরি ভাষা (যেমন SQL বা CSS) Imperative কোয়েরি API-এর চেয়ে কেন দীর্ঘমেয়াদে অনেক শক্তিশালী?",
          "Why are declarative query languages (like SQL or CSS) far more resilient over time than imperative query APIs?",
        ),
        options: [
          t("কারণ Declarative ভাষায় কখনোই `WHERE` ক্লজ লিখতে হয় না।", "Because declarative languages never require `WHERE` clauses."),
          t("কারণ Imperative কোড কেবল সিঙ্গেল-থ্রেডেড C ভাষায় লেখা যায়।", "Because imperative code can only be written in single-threaded C."),
          t("কারণ Declarative ভাষা কেবল ডেটার ফিজিক্যাল ডিস্ক অফসেট নির্ধারণ করে।", "Because declarative languages hardcode physical disk offsets."),
          t("কারণ এতে শুধু *কী* ডেটা চাই তা বলা হয় (*কীভাবে* নয়), ফলে কোয়েরি না বদলেই Query Optimizer নতুন ইনডেক্স ও প্যারালাল এক্সিকিউশন ব্যবহার করতে পারে।", "Because you specify *what* data you want (not *how*), allowing the query optimizer to adopt new indexes and parallel execution without changing queries."),
        ],
        correctIndex: 3,
        explanation: t(
          "DDIA Ch 2 (pp. 42–45): Imperative কোড নির্দিষ্ট অর্ডার ও অ্যাক্সেস পাথের সাথে বাঁধা থাকে। Declarative SQL/CSS ইমপ্লিমেন্টেশন লুকিয়ে রেখে অটোমেটিক অপ্টিমাইজেশন ও প্যারালালিজম সম্ভব করে।",
          "DDIA Ch 2 (pp. 42–45): Declarative languages hide engine internals so optimizers can introduce new indexes, reorder operations, and parallelize execution safely.",
        ),
      },
      {
        id: "ddia2-q3",
        question: t(
          "Twitter-এর JSON API কেন একই 64-bit Tweet ID-কে একবার সংখ্যা (`id`) এবং আরেকবার স্ট্রিং (`id_str`) হিসেবে পাঠাতে বাধ্য হয়েছিল?",
          "Why did Twitter's JSON API include each 64-bit Tweet ID twice — once as a number (`id`) and once as a string (`id_str`)?",
        ),
        options: [
          t("কারণ JSON ইন্টিজার ও ফ্লোট আলাদা করে না, আর JavaScript-এর IEEE 754 double `2^53`-এর বড় 64-bit ইন্টিজার নির্ভুলভাবে রাখতে পারে না।", "Because JSON does not distinguish integers from floats, and JavaScript's IEEE 754 doubles lose precision for integers above `2^53`."),
          t("কারণ UTF-8 এনকোডিং সংখ্যা সাপোর্ট করে না।", "Because UTF-8 encoding cannot represent numeric digits."),
          t("কারণ JSON অবজেক্টে সবসময় জোড় সংখ্যক ফিল্ড থাকতে হয়।", "Because JSON objects must always contain an even number of fields."),
          t("কারণ HTTP হেডারে ইন্টিজার পাঠানো নিষেধ।", "Because HTTP prohibits sending integers in JSON bodies."),
        ],
        correctIndex: 0,
        explanation: t(
          "DDIA Ch 4 (p. 114): `2^53`-এর বেশি বড় 64-bit ইন্টিজার JS-এ পার্স করলে শেষের ডিজিটগুলো নষ্ট হয়ে যায়। তাই `id_str` স্ট্রিং হিসেবে পাঠাতে হয়েছিল।",
          "DDIA Ch 4 (p. 114): Integers larger than `2^53` cannot be represented accurately in IEEE 754 double-precision floats used by JavaScript, causing silent ID corruption.",
        ),
      },
      {
        id: "ddia2-q4",
        question: t(
          "Protobuf-এ নতুন একটি ফিল্ড যোগ করলে **Backward Compatibility** (নতুন কোড পুরোনো ডেটা পড়া) বজায় রাখার বাধ্যতামূলক শর্ত কী?",
          "When adding a new field in Protobuf, what rule must you follow to preserve **Backward Compatibility** (new code reading old data)?",
        ),
        options: [
          t("নতুন ফিল্ডটিকে অবশ্যই `required` মার্ক করতে হবে।", "The new field must be marked `required`."),
          t("পুরোনো একটি ফিল্ডের ট্যাগ নম্বর পুনর্ব্যবহার করতে হবে।", "You must reuse an existing field's tag number."),
          t("নতুন ফিল্ডটিকে অবশ্যই ইউনিক ট্যাগ নম্বর দিতে হবে এবং `optional` (বা ডিফল্ট ভ্যালুযুক্ত) রাখতে হবে।", "The new field must get a fresh unique tag number and be `optional` (or have a default value)."),
          t("পুরোনো সব ডেটাবেস টেবিল ডিলিট করে নতুন করে লিখতে হবে।", "All historical database rows must be deleted and rewritten first."),
        ],
        correctIndex: 2,
        explanation: t(
          "DDIA Ch 4 (p. 121): পুরোনো ডেটায় নতুন ফিল্ডটি থাকবে না। তাই নতুন ফিল্ড `required` হলে নতুন কোড পুরোনো ডেটা পড়তে গিয়ে ক্র্যাশ করবে! সবসময় নতুন ইউনিক ট্যাগ + `optional`/default ব্যবহার করতে হবে।",
          "DDIA Ch 4 (p. 121): Old records won't contain the new field, so making it `required` breaks new readers on old data. Always use a new tag and make it `optional` or defaulted.",
        ),
      },
      {
        id: "ddia2-q5",
        question: t(
          "Apache Avro-র বাইনারি ফরম্যাটে কোনো Field Tag নম্বর নেই — তবুও এটি কীভাবে Forward ও Backward Compatibility বজায় রাখে?",
          "Apache Avro's binary format contains no field tags at all — how does it still support Forward and Backward Compatibility?",
        ),
        options: [
          t("এটি প্রতিটি রেকর্ডের ভেতর পুরো JSON ফিল্ড নাম লিখে রাখে।", "It embeds full JSON field names inside every single binary record."),
          t("ডিকোড করার সময় Avro লাইব্রেরি Writer's Schema ও Reader's Schema পাশাপাশি রেখে ফিল্ডের নাম দিয়ে মিলিয়ে নেয় এবং অনুপস্থিত ফিল্ডে ডিফল্ট ভ্যালু বসায়।", "At decode time, Avro compares the Writer's Schema and Reader's Schema side-by-side, matching fields by name and filling missing ones with default values."),
          t("এটি কখনোই স্কিমা পরিবর্তন করতে দেয় না।", "It forbids any schema changes after initial deployment."),
          t("এটি প্রতিটি ফিল্ডকে ফিক্সড 64-বাইট স্লটে রাখে।", "It pads every field to a fixed 64-byte slot."),
        ],
        correctIndex: 1,
        explanation: t(
          "DDIA Ch 4 (pp. 123–125): Avro-র মূল জাদু হলো Writer's Schema এবং Reader's Schema আলাদা হতে পারে — কেবল কম্প্যাটিবল হলেই চলে! আর ফাইল হেডার বা স্কিমা রেজিস্ট্রি ভার্সন নম্বর থেকে Writer's Schema পাওয়া যায়।",
          "DDIA Ch 4 (pp. 123–125): Avro resolves writer's schema to reader's schema at read time by field name, using defaults for added/removed fields—no tag numbers needed.",
        ),
      },
      {
        id: "ddia2-q6",
        question: t(
          "Java-র `java.io.Serializable` বা Python-এর `pickle`-এর মতো Language-Specific এনকোডিং প্রোডাকশন ডেটা স্টোরেজ বা API-তে ব্যবহার না করার প্রধান নিরাপত্তা ঝুঁকি কী?",
          "What is the major security risk of using language-specific serializers like Java `Serializable` or Python `pickle` for persistent data or APIs?",
        ),
        options: [
          t("এগুলো ডেটা এনক্রিপ্ট করে ফেলে বলে পড়া যায় না।", "They automatically encrypt data so it becomes unreadable."),
          t("এগুলো কেবল ASCII ক্যারেক্টার সাপোর্ট করে।", "They only support 7-bit ASCII characters."),
          t("এগুলো HTTP/2 প্রোটোকলে কাজ করে না।", "They cannot travel over HTTP/2 connections."),
          t("ডিকোড করার সময় আর্বিট্রারি ক্লাস ইনস্ট্যানশিয়েট করার সুযোগ থাকায় আক্রমণকারী ক্ষতিকর বাইট পাঠিয়ে Remote Code Execution (RCE) ঘটাতে পারে।", "Decoding can instantiate arbitrary classes, allowing an attacker to trigger Remote Code Execution (RCE) via crafted byte payloads."),
        ],
        correctIndex: 3,
        explanation: t(
          "DDIA Ch 4 (p. 113): ল্যাঙ্গুয়েজ-স্পেসিফিক ডিসিরিয়ালাইজার আনট্রাস্টেড ইনপুট থেকে আর্বিট্রারি ক্লাস/গ্যাজেট চেইন তৈরি করে RCE ঘটায় — পাশাপাশি এগুলো ভার্সনিং ও ক্রস-ল্যাঙ্গুয়েজ ইন্টিগ্রেশনেও দুর্বল।",
          "DDIA Ch 4 (p. 113): Arbitrary class instantiation during deserialization is a classic RCE vector, in addition to language lock-in, poor versioning, and bloated payloads.",
        ),
      },
    ],
    furtherReading: [
      {
        title: "Designing Data-Intensive Applications (1st Ed., 2017)",
        author: "Martin Kleppmann",
        section: t(
          "Chapter 2: Data Models and Query Languages (PDF pp. 49–90 / Book pp. 27–68)",
          "Chapter 2: Data Models and Query Languages (PDF pp. 49–90 / Book pp. 27–68)",
        ),
      },
      {
        title: "Designing Data-Intensive Applications (1st Ed., 2017)",
        author: "Martin Kleppmann",
        section: t(
          "Chapter 4: Encoding and Evolution (PDF pp. 133–166 / Book pp. 111–144)",
          "Chapter 4: Encoding and Evolution (PDF pp. 133–166 / Book pp. 111–144)",
        ),
      },
    ],
    deepChapter: {
      primer: {
        title: t("টার্মিনোলজি প্রাইমার: মডেলিং ও স্কিমা ইভোলিউশন", "Terminology Primer: Modeling & Schema Evolution"),
        intro: t(
          "স্কিমা ও ওয়্যার-প্রোটোকল ডিজাইনের ৫টি অপরিহার্য পরিভাষা।",
          "Five essential terms for data modeling and wire-format evolution.",
        ),
        terms: [
          {
            term: "Backward Compatibility",
            meaning: t(
              "নতুন কোড পুরোনো কোডের লেখা ডেটা নির্ভুলভাবে পড়তে পারবে।",
              "Newer code can safely read data written by older code.",
            ),
          },
          {
            term: "Forward Compatibility",
            meaning: t(
              "পুরোনো কোড নতুন কোডের লেখা ডেটা (অচেনা ফিল্ড স্কিপ করে) নিরাপদে পড়তে পারবে।",
              "Older code can safely read data written by newer code (ignoring unknown fields).",
            ),
          },
          {
            term: "Varint",
            meaning: t(
              "ভ্যারিয়েবল-লেংথ ইন্টিজার এনকোডিং — প্রতিটি বাইটের MSB (top bit) বলে আরও বাইট বাকি আছে কি না; ছোট সংখ্যা ১–২ বাইটেই ধরে।",
              "Variable-length integer encoding where the MSB indicates continuation; small numbers fit in 1–2 bytes.",
            ),
          },
          {
            term: "Storage Locality",
            meaning: t(
              "সম্পর্কিত ডেটা ডিস্কে পাশাপাশি রাখা (যেমন ডকুমেন্ট বা Google Spanner interleaved tables), যাতে এক ডিস্ক সিকে পুরোটা পড়া যায়।",
              "Storing related data contiguously on disk (e.g., documents or Spanner interleaved tables) so one seek loads it all.",
            ),
          },
          {
            term: "Schema Registry",
            meaning: t(
              "Avro স্কিমা ভার্সনগুলোর কেন্দ্রীয় ডেটাবেস — প্রতিটি রেকর্ডের শুরুতে মাত্র একটি ভার্সন আইডি থাকে, পুরো স্কিমা নয়।",
              "Central store of Avro schema versions so records only carry a tiny version ID instead of repeating the full schema.",
            ),
          },
        ],
      },
      naiveExample: {
        heading: t("নাঈভ চেষ্টা: ফিল্ড নামসহ ভার্বোজ JSON + আন-ভার্সনড স্কিমা", "Naive Approach: Verbose JSON With Breaking Schema Edits"),
        intro: t(
          "একটি হাই-থ্রুপুট Kafka টপিকে প্রতি সেকেন্ডে ৫ লক্ষ মেসেজে পুরো JSON ফিল্ড নাম পাঠানো হলো, আর এক দিন `user_id` রিনেম করে `account_id` করতেই সব কনজিউমার ক্র্যাশ করল।",
          "A high-throughput Kafka topic sent verbose JSON field names at 500k msg/s, and renaming `user_id` to `account_id` broke every running consumer mid-deploy.",
        ),
        lang: "csharp",
        code: `// 81 bytes on wire — repeats field names on every single record!
string json = """{"userName":"Martin","favoriteNumber":1337,"interests":["daydreaming","hacking"]}""";
// Compare: MessagePack=66B, Thrift Binary=59B, Thrift Compact=34B, Protobuf=33B, Avro=32B!`,
        output: `JSON=81 bytes vs Protobuf=33 bytes vs Avro=32 bytes (>2.4x smaller!)
Plus: renaming a JSON key breaks uncoordinated consumers immediately.`,
        whyItFailed: [
          t("প্রতিটি রেকর্ডে ফিল্ড নাম রিপিট করায় নেটওয়ার্ক ও ডিস্ক স্পেস ২.৫ গুণ নষ্ট হয়।", "Repeating field names in every record wastes ~2.5x bandwidth and storage."),
          t("স্কিমা কন্ট্রাক্ট ও কম্প্যাটিবিলিটি চেক না থাকায় রোলিং আপগ্রেডে ব্রেকিং চেঞ্জ ঠেকানো যায় না।", "Without an explicit schema contract and compatibility rules, rolling upgrades break silently."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: Protobuf Wire Key (`(tag << 3) | wire_type`)", "Step 1: Pack Tag + Wire Type Into One Byte"),
          explain: t(
            "Protobuf-এ ১–১৫ ট্যাগ নম্বর মাত্র ১ বাইটে বসে: ওপরের বিটগুলো ট্যাগ নম্বর, আর নিচের ৩ বিট `wire_type` (0 = Varint, 2 = Length-delimited)।",
            "Protobuf packs tags 1–15 and their 3-bit `wire_type` (0 = Varint, 2 = Length-delimited) into a single byte.",
          ),
          lang: "c",
          code: `uint8_t key = (uint8_t)((tag << 3) | wire_type);
// tag=1, WIRE_BYTES(2) -> (1 << 3) | 2 = 0x0A (1 byte!)`,
          output: `tag=1, WIRE_BYTES -> 0x0A | tag=2, WIRE_VARINT -> 0x10`,
          breakdown: [
            t("ট্যাগ 1–15 সবচেয়ে ঘন ঘন ব্যবহৃত ফিল্ডের জন্য রাখা হয় কারণ এগুলো ১ বাইট নেয়।", "Reserve tags 1–15 for frequent fields since they take only 1 byte on the wire."),
            t("ফিল্ডের নাম বদলালেও ট্যাগ নম্বর এক থাকায় বাইনারি ডেটা সম্পূর্ণ অক্ষত থাকে!", "Renaming a field in `.proto` never breaks wire data because only the tag number is encoded."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: Avro Writer/Reader Schema Resolution", "Step 2: Avro Writer/Reader Schema Resolution"),
          explain: t(
            "Avro-তে কোনো ট্যাগ নেই। Writer যে স্কিমায় লিখেছে আর Reader যে স্কিমা আশা করছে, দুটোকে পাশাপাশি মিলিয়ে অনুপস্থিত ফিল্ডে ডিফল্ট ভ্যালু বসানো হয়।",
            "Avro omits tags entirely: at read time, it aligns writer's schema and reader's schema by field name and supplies defaults for missing fields.",
          ),
          lang: "rust",
          code: `// Avro IDL mental model: explicit union required for nullability!
// record Person {
//   string userName;
//   union { null, long } favoriteNumber = null; // default must match 1st union branch!
// }`,
          output: `Encoded Avro bytes = 32 bytes (most compact: raw values back-to-back!)`,
          breakdown: [
            t("Avro-তে নতুন ফিল্ড যোগ বা পুরোনো ফিল্ড মুছতে হলে অবশ্যই তার `default` ভ্যালু থাকতে হবে।", "In Avro, you may only add or remove fields that declare a default value."),
            t("ডায়নামিক ডেটাবেস ডাম্পে ম্যানুয়ালি ট্যাগ অ্যাসাইন করার ঝামেলা না থাকায় Avro অপ্রতিদ্বন্দ্বী।", "No manual tag assignment makes Avro ideal for dynamically generated schemas from SQL tables."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: Dataflow-এর তিনটি মাধ্যম (Database, Service, Async Broker)", "Step 3: Three Modes of Dataflow"),
          explain: t(
            "ডেটা শুধু API-তে নয় — তিনটি পথে প্রবাহিত হয়: (১) ডেটাবেস (অতীত থেকে ভবিষ্যতে লেখা), (২) সার্ভিস (REST/RPC), (৩) মেসেজ ব্রোকার (Kafka/RabbitMQ)।",
            "Data flows across three channels: databases (writing to your future self), services (REST/RPC), and asynchronous message brokers (Kafka/RabbitMQ).",
          ),
          lang: "csharp",
          code: `// Database pitfall: Old code reads a v2 row, updates 1 field, and writes it back!
// If old code drops unknown v2 fields during read-modify-write -> SILENT DATA LOSS!`,
          output: `Lesson: Preserve unknown fields on read-modify-write, or upgrade readers before writers!`,
          breakdown: [
            t("ডেটাবেসে 'Data outlives code': ৫ বছর আগের রো-ও আজকের নতুন কোডকে পড়তে হয়।", "In databases, data outlives code: rows written 5 years ago must still decode cleanly."),
            t("পুরোনো অ্যাপ ভার্সন নতুন ফিল্ড না চিনে রো আপডেট করলে অজানা ফিল্ড মুছে যেতে পারে — Protobuf-এ unknown fields সংরক্ষণ করা জরুরি।", "If old code rewrites a row written by new code without preserving unknown fields, data is silently lost."),
          ],
        },
      ],
      expressionInspector: [
        {
          expr: "(tag << 3) | wire_type",
          type: "uint64_t",
          value: "0x0A (for tag=1, bytes)",
          explanation: t(
            "Protobuf-এর প্রতিটি ফিল্ড হেডার — ওপরের বিট ফিল্ড আইডি, নিচের ৩ বিট ডেটার সাইজ স্কিপ করার নিয়ম।",
            "Protobuf field header: upper bits hold the field tag; low 3 bits tell old parsers how many bytes to skip.",
          ),
        },
        {
          expr: "union { null, long } = null",
          type: "Avro Schema Field",
          value: "Nullable 64-bit int",
          explanation: t(
            "Avro-তে কোনো ফিল্ড ডিফল্টভাবে nullable নয়; নাল অনুমোদন করতে `null` ব্রাঞ্চকে union-এর প্রথমে রাখতে হয়।",
            "Avro fields are non-nullable by default; to allow `null` as a default, `null` must be the first branch of the union.",
          ),
        },
      ],
      traps: [
        {
          title: t("ফাঁদ ১: Protobuf-এ পুরোনো ফিল্ড ট্যাগ পুনর্ব্যবহার করা", "Trap 1: Reusing a Retired Protobuf Tag"),
          severity: "crash",
          lang: "c",
          incorrectCode: `// v1: optional int64 legacy_id = 2;
// v2 (BROKEN!): deleted legacy_id and reused tag 2 for string email!
// optional string email = 2;`,
          errorOutput: `Wire type mismatch (expected 2=BYTES, got 0=VARINT) -> decode failure!`,
          correctCode: `// v2 (SAFE):
// reserved 2;
// reserved "legacy_id";
// optional string email = 4;`,
          explanation: t(
            "পুরোনো ডেটা বা লগে ট্যাগ `2` এখনো থাকতে পারে। `reserved 2;` কম্পাইলারকে নিশ্চিত করে কেউ কখনো দুর্ঘটনাবশত ট্যাগ `2` পুনর্ব্যবহার করবে না।",
            "Old stored data may still carry tag `2`. Declaring `reserved 2;` prevents accidental reuse at compile time.",
          ),
        },
        {
          title: t("ফাঁদ ২: ডকুমেন্ট ডেটাবেসে বড় ডকুমেন্ট বারবার ছোট আপডেট করা", "Trap 2: Frequent Small Updates on Huge Documents"),
          severity: "perf",
          lang: "csharp",
          incorrectCode: `// Appending 1 comment to a 4 MB monolithic JSON document on every click!
doc.Comments.Add(newComment);
await collection.ReplaceOneAsync(filter, doc); // Rewrites entire 4 MB!`,
          errorOutput: `Massive write amplification + document relocation fragmentation!`,
          correctCode: `// Keep documents small & bounded; move unbounded one-to-many children
// (like comments/events) into their own collection/table indexed by parent_id!`,
          explanation: t(
            "DDIA Ch 2 (p. 41): ডকুমেন্টের সাইজ বাড়লে সাধারণত পুরো ডকুমেন্টটাই নতুন জায়গায় রি-রাইট করতে হয়। তাই ডকুমেন্ট ছোট রাখা উচিত।",
            "DDIA Ch 2 (p. 41): Growing a document usually requires rewriting the entire document to a new disk slot. Keep documents small and bounded.",
          ),
        },
        {
          title: t("ফাঁদ ৩: আনট্রাস্টেড ইনপুটে Language-Specific Deserializer", "Trap 3: Deserializing Untrusted Bytes With Language Built-ins"),
          severity: "security",
          lang: "csharp",
          incorrectCode: `// DANGER: BinaryFormatter / Java ObjectInputStream / Python pickle on network input!
var obj = binaryFormatter.Deserialize(untrustedNetworkStream);`,
          errorOutput: `CRITICAL CVE: Remote Code Execution via gadget chain instantiation!`,
          correctCode: `// Use schema-driven data-only formats (Protobuf, Avro, or strict System.Text.Json)
var msg = Person.Parser.ParseFrom(untrustedBytes);`,
          explanation: t(
            "নেটিভ অবজেক্ট ডিসিরিয়ালাইজার আর্বিট্রারি ক্লাস তৈরি করতে পারে। সবসময় ডেটা-অনলি স্কিমা ফরম্যাট (Protobuf/Avro/JSON) ব্যবহার করো।",
            "Native object deserializers can instantiate arbitrary types (RCE). Always use data-only schema formats like Protobuf, Avro, or strict JSON.",
          ),
        },
      ],
      advancedDive: {
        heading: t("ডিপ ডাইভ: Property Graphs, Triple-Stores ও Relational-Document কনভার্জেন্স", "Deep Dive: Property Graphs, Triple-Stores & Relational-Document Convergence"),
        intro: t(
          "আধুনিক ডেটাবেসগুলো একে অপরের সেরা ফিচার গ্রহণ করছে — কিন্তু গ্রাফ কোয়েরির জন্য আলাদা মডেল এখনো অপরিহার্য।",
          "Modern databases borrow each other's strengths, yet graph models remain uniquely expressive for variable-length traversals.",
        ),
        blocks: [
          {
            title: t("Cypher (৪ লাইন) বনাম SQL Recursive CTE (২৯ লাইন)", "Cypher (4 Lines) vs SQL Recursive CTE (29 Lines)"),
            body: t(
              "DDIA Ch 2 (pp. 51–55)-এ 'যারা আমেরিকায় জন্মে ইউরোপে থাকে' খুঁজতে `within*0..` (অনির্দিষ্ট গভীরতার ট্রাভার্সাল: শহর -> অঙ্গরাজ্য -> দেশ -> মহাদেশ) Cypher-এ মাত্র ৪ লাইনে লেখা যায়, যেখানে SQL-এ দুটি `WITH RECURSIVE` CTE মিলিয়ে ২৯ লাইন লাগে!",
              "In DDIA Ch 2 (pp. 51–55), finding people born anywhere in the US living anywhere in Europe uses variable-length `[:WITHIN*0..]` traversal in 4 lines of Cypher versus 29 lines of SQL `WITH RECURSIVE` CTEs.",
            ),
          },
          {
            title: t("Relational ও Document মডেলের মিলন (Hybrid Future)", "Convergence of Relational & Document Models"),
            body: t(
              "PostgreSQL-এর `jsonb` (ইনডেক্সিংসহ) এবং MySQL-এর JSON সাপোর্ট রিলেশনাল টেবিলের ভেতরেই ডকুমেন্ট লোকালিটি এনে দিয়েছে — আর Google Spanner-এর interleaved tables রিলেশনাল স্কিমাতেই প্যারেন্ট-চাইল্ড লোকালিটি দেয়।",
              "PostgreSQL `jsonb` (with GIN indexing) brings document flexibility into SQL, while Google Spanner interleaved tables deliver document-like storage locality inside a relational schema.",
            ),
          },
        ],
        checklist: [
          t("ডেটায় many-to-many রিলেশনশিপ বাড়লে কি ডকুমেন্ট মডেলের বদলে রিলেশনাল/গ্রাফ ভেবে দেখেছো?", "Have you evaluated Relational or Graph models if many-to-many relationships will grow?"),
          t("রোলিং আপগ্রেডের আগে Forward ও Backward compatibility দুটোই স্কিমা চেকারে পাস হয়েছে কি?", "Do schema changes pass both forward and backward compatibility checks before rolling deploys?"),
          t("কোনো 64-bit ID কি JavaScript/JSON ক্লায়েন্টে নম্বর হিসেবে গিয়ে `2^53` প্রিসিশন হারাচ্ছে?", "Are 64-bit IDs serialized safely (e.g., strings in JSON or binary int64 in Protobuf) to avoid JS `2^53` truncation?"),
        ],
      },
      practicePrompt: {
        title: t("প্র্যাকটিস চ্যালেঞ্জ: Schema Evolution Compatibility Checker", "Practice Challenge: Schema Evolution Compatibility Checker"),
        prompt: t(
          "একটি ছোট চেকার ফাংশন লেখো যা পুরোনো ও নতুন Protobuf ফিল্ড লিস্ট `(tag, is_required)` নিয়ে যাচাই করবে: (ক) কোনো পুরোনো `required` ফিল্ড মুছে ফেলা হয়েছে কি না, (খ) কোনো নতুন ফিল্ড `required` করা হয়েছে কি না।",
          "Write a checker function that compares old vs new Protobuf field lists `(tag, is_required)` and flags breaking changes: (a) removing a `required` field, or (b) adding a new `required` field.",
        ),
        hint: t(
          "নতুন ট্যাগ `required` হলে Backward Compatibility ভাঙে; পুরোনো `required` ট্যাগ মুছলে Forward Compatibility ভাঙে।",
          "Adding a `required` tag breaks backward compatibility; removing a `required` tag breaks forward compatibility.",
        ),
        lang: "rust",
        sampleSolution: `use std::collections::HashMap;

fn check_compat(old: &[(u32, bool)], new: &[(u32, bool)]) -> Result<(), &'static str> {
    let old_map: HashMap<u32, bool> = old.iter().copied().collect();
    let new_map: HashMap<u32, bool> = new.iter().copied().collect();
    for (&tag, &req) in &new_map {
        if !old_map.contains_key(&tag) && req { return Err("Breaks backward compat: added required field"); }
    }
    for (&tag, &req) in &old_map {
        if !new_map.contains_key(&tag) && req { return Err("Breaks forward compat: removed required field"); }
    }
    Ok(())
}`,
      },
      nextBridge: {
        text: t(
          "ডেটা মডেল আর বাইনারি এনকোডিং তো বুঝলে — কিন্তু ডেটাবেস সেই বাইটগুলো ডিস্কের ৪–১৬ KB পেজের ভেতরে আসলে কীভাবে সাজিয়ে রাখে? চলো পরের অধ্যায়ে Alex Petrov-এর Database Internals ধরে Slotted Pages আর B-Tree Node Splits-এর ভেতরে ঢুকে পড়ি!",
          "Now that you master data models and wire encoding, how does a storage engine actually pack those bytes into 4–16 KiB disk pages? Next, dive into Alex Petrov's Database Internals: Slotted Pages and B-Tree Node Splits!",
        ),
        nextSlug: "db-slotted-pages-btree-splits",
        nextTitle: t("Slotted Pages, Page Header ও B-Tree Splits/Merges (Database Internals Ch 1–4)", "Slotted Pages, Page Headers & B-Tree Splits/Merges (Database Internals Ch 1–4)"),
      },
    },
  },

  // =========================================================================
  // LESSON 603: db-slotted-pages-btree-splits
  // =========================================================================
  {
    slug: "db-slotted-pages-btree-splits",
    stageId: 4,
    order: 603,
    codeMode: "tri-lang",
    title: t(
      "স্টোরেজ ইঞ্জিনের অন্দরমহল: Row vs Column, Slotted Pages, Page Header ও B-Tree Node Splits/Merges",
      "Inside the Storage Engine: Row vs Column, Slotted Pages, Page Headers & B-Tree Node Splits/Merges",
    ),
    shortTitle: t("Slotted Pages ও B-Tree Splits", "Slotted Pages & B-Tree Splits"),
    summary: t(
      "Alex Petrov-এর Database Internals Ch 1–4-এর গভীরে: একটি DBMS-এর পূর্ণ আর্কিটেকচার, Row-oriented (OLTP) বনাম Column-oriented (OLAP, SIMD, Parquet) ডিস্ক লেআউট, 4–16 KiB পেজের ভেতরে Page Header (Magic Number, CRC32, Lower/Upper Offsets), Slotted Pages-এ ভ্যারিয়েবল-সাইজ সেল ও ইনডাইরেকশন পয়েন্টারে বাইনারি সার্চ, ফ্র্যাগমেন্টেশন/Vacuum, এবং B-Tree-তে Breadcrumbs (`BTStack`) দিয়ে Cascading Splits, Merges, B*-Tree Rebalancing ও Write Amplification।",
      "Deep dive into Alex Petrov's Database Internals Ch 1–4: full DBMS component architecture, Row-oriented (OLTP) vs Column-oriented (OLAP, SIMD, Parquet) disk layouts, 4–16 KiB Page Headers (magic numbers, CRC32, lower/upper offsets), Slotted Pages for variable-size cells with binary search over indirection pointers, fragmentation/vacuum, and B-Tree Breadcrumbs (`BTStack`), cascading splits/merges, B*-Tree rebalancing, and write amplification.",
    ),
    readMinutes: 28,
    difficulty: "Advanced",
    prerequisites: ["ddia-data-models-encoding-evolution", "btree-vs-lsm-wal"],
    whyItMatters: t(
      "কেন PostgreSQL-এ `UUIDv4` (র‍্যান্ডম) প্রাইমারি কী দিলে ইনডেক্স ব্লোট ও Write Amplification আকাশছোঁয়া হয়, অথচ `BIGSERIAL` / `UUIDv7` দিলে Right-Only Append Fastpath কাজ করে? কেন `VACUUM` না চালালে পেজে ফ্রি স্পেস থাকলেও নতুন রো বসে না? ডিস্ক পেজের বাইট-বাই-বাইট লেআউট (Slotted Pages + B-Tree Splits) জানলে ডেটাবেস টিউনিং আর অন্ধ অনুমান থাকে না!",
      "Why do random `UUIDv4` primary keys cause severe B-Tree index bloat and write amplification in PostgreSQL, while monotonic keys unlock right-only append fastpaths? Why does a fragmented page reject inserts until `VACUUM` compacts it? Understanding byte-level Slotted Pages and B-Tree splits turns database tuning from guesswork into physics.",
    ),
    mentalModel: {
      heading: t(
        "দুই দিক থেকে বাড়া Slotted Page এবং নিচ থেকে ওপরে গড়া B-Tree",
        "The Two-Way Slotted Page & Bottom-Up B-Tree",
      ),
      paragraphs: [
        t(
          "**১. DBMS আর্কিটেকচার ও Row vs Column Layout (Database Internals Ch 1):** ক্লায়েন্টের কোয়েরি প্রথমে **Transport** -> **Query Processor** (parse/validate) -> **Query Optimizer** (execution plan) -> **Execution Engine** হয়ে নিচে **Storage Engine**-এ আসে (Transaction Manager, Lock Manager, Access Methods, Buffer Manager, Recovery Manager)। ডিস্কে ডেটা রাখার দুটি প্রধান লেআউট: **Row-oriented** (PostgreSQL, InnoDB) পুরো রো একসাথে রাখে — তাই OLTP পয়েন্ট রিড/রাইটে দারুণ spatial locality দেয়। আর **Column-oriented** (ClickHouse, Parquet, ORC) প্রতিটি কলামের মান পাশাপাশি রাখে — ফলে অ্যানালিটিক্যাল অ্যাগ্রিগেটে অপ্রয়োজনীয় কলাম পড়তে হয় না, একই টাইপের ডেটায় দারুণ কম্প্রেশন হয় এবং CPU **SIMD/vectorized instructions** চালাতে পারে!",
          "**1. DBMS Architecture & Row vs Column Layout (Ch 1):** Queries travel through **Transport -> Query Processor -> Optimizer -> Execution Engine -> Storage Engine** (Transaction, Lock, Access Methods, Buffer, and Recovery managers). On disk, **Row-oriented** stores pack full rows together for OLTP spatial locality, whereas **Column-oriented** stores (ClickHouse, Parquet, ORC) store each column contiguously—skipping unused columns, boosting type-specific compression, and unlocking CPU **SIMD vectorization** for OLAP.",
        ),
        t(
          "**২. On-Disk Page Header ও Slotted Pages (Ch 3–4):** ডেটাবেস ফাইলকে `4–16 KiB` ফিক্সড-সাইজ **Pages**-এ ভাগ করে। প্রতিটি পেজের শুরুতে থাকে ফিক্সড-সাইজ **Page Header**: এতে থাকে **Magic Number** (যেমন `0x50414745` = `'PAGE'` অ্যালাইনমেন্ট যাচাই করতে), **CRC32 Checksum** (মাল্টি-বিট বার্স্ট করাপশন ধরতে — সিকিউরিটি নয়, অ্যাক্সিডেন্টাল ডিস্ক বিট-রট ধরতে!), `cell_count`, এবং ফ্রি স্পেসের `lower` ও `upper` অফসেট। **Slotted Page**-এর জাদু হলো: **Cell Offset Pointers** হেডারের পর থেকে **সামনের দিকে (নিচে)** বাড়ে এবং কী-এর ক্রমানুসারে সর্টেড থাকে; আর আসল ভ্যারিয়েবল-সাইজ **Cells** পেজের শেষ প্রান্ত থেকে **পেছনের দিকে (ওপরে)** বাড়ে! মাঝখানের ফাঁকা জায়গা হলো free space।",
          "**2. Page Header & Slotted Pages (Ch 3–4):** Database files are partitioned into fixed `4–16 KiB` **pages**. Each begins with a fixed **Page Header** carrying a **Magic Number** (e.g., `0x50414745` `'PAGE'`), **CRC32 Checksum** (detecting multibit burst corruption), `cell_count`, and free-space `lower`/`upper` offsets. In a **Slotted Page**, sorted **cell offset pointers** grow *forward* from the header while variable-size **cells** grow *backward* from the end of the page, with free space in the middle.",
        ),
        t(
          "**৩. Indirection Binary Search, Fragmentation ও Vacuum:** সেলগুলো ডিস্কে ইনসার্শন অর্ডারে (যেমন `Tom`, `Leslie`, `Ron`) বসলেও তাদের **অফসেট পয়েন্টারগুলো** সর্টেড থাকে (`Leslie -> Ron -> Tom`)। ফলে ইনসার্ট করতে ভারী সেল সরাতে হয় না — শুধু ২-বাইটের পয়েন্টার শিফট করলেই হয়, আর সার্চের সময় **Binary Search with Indirection Pointers** চলে! ডিলিট করলে সেলটি মুছে না দিয়ে আনরিচেবল **garbage** মার্ক করা হয় (SQLite-এ **freeblocks** availability list: First-Fit বা Best-Fit)। অনেক ডিলিট/আপডেটের পর লজিক্যাল ফ্রি স্পেস থাকলেও কনটিগুয়াস জায়গা থাকে না — তখন **Defragmentation / Vacuum** লাইভ সেলগুলো রি-রাইট করে জায়গা পুনরুদ্ধার করে।",
          "**3. Indirection Binary Search, Fragmentation & Vacuum:** Cells are appended in arrival order (`Tom`, `Leslie`, `Ron`), while their 2-byte offset pointers stay sorted (`Leslie -> Ron -> Tom`). Inserts shift tiny pointers instead of moving heavy payloads, and lookups run **binary search with indirection pointers**. Deletes leave unreachable **garbage** tracked via freeblocks (First-Fit / Best-Fit). When fragmented free space can't fit a new cell, **defragmentation / vacuum** compacts live cells.",
        ),
        t(
          "**৪. B-Tree Splits, Merges, Breadcrumbs (`BTStack`) ও Write Amplification:** B-Tree নিচ থেকে ওপরে (bottom-up) বাড়ে; প্রতিটি নন-লিফ নোডে **Separator Keys** সাবট্রি ভাগ করে (`K_{i-1} <= K_s < K_i`)। লিফ পেজ ভরে গেলে ৪ ধাপে **Split** হয়: নতুন পেজ অ্যালোকেট -> অর্ধেক সেল কপি -> নতুন কী বসানো -> প্যারেন্টে সেপারেটর কী ও পয়েন্টার প্রোমোট। প্যারেন্টও ভরা থাকলে স্প্লিট ওপরে ক্যাসকেড করে — আর এই পথ মনে রাখতে রুট-টু-লিফ নামার সময় মেমরিতে **Breadcrumbs Stack** (PostgreSQL-এ `BTStack`) জমা রাখা হয়! রুট স্প্লিট হলেই কেবল ট্রি-র উচ্চতা `h` ১ বাড়ে। আন্ডারফ্লোতে **Merge** বা **B*-Tree Rebalancing** (দুটি নোডকে তিন ভাগে ২/৩ পূর্ণ করে স্প্লিট) হয়। মনোটোনিক কী-তে PostgreSQL **Right-Only Append Fastpath** (SQLite-এ `quickbalance`) চালায়, কিন্তু র‍্যান্ডম কী-তে ঘনঘন পেজ স্প্লিট + পুরো ৪–১৬ KB পেজ রি-রাইটের ফলে বড় **Write Amplification** হয়!",
          "**4. B-Tree Splits, Merges, Breadcrumbs (`BTStack`) & Write Amplification:** B-Trees grow bottom-up, using separator keys (`K_{i-1} <= K_s < K_i`) to route searches. A full leaf **splits** in 4 steps: allocate new page, copy half the cells, insert the new key, promote the separator key to the parent. To cascade splits/merges upward without storing persistent parent pointers, engines push visited nodes onto an in-memory **Breadcrumbs stack** (PostgreSQL `BTStack`). Tree height `h` grows only when the root splits! Underflow triggers **merges** or **B*-Tree sibling rebalancing** (2-to-3 splits at 67% occupancy). Monotonic keys enable PostgreSQL's **right-only fastpath** (SQLite `quickbalance`), whereas random keys cause frequent splits and full-page rewrites—driving high **write amplification**.",
        ),
      ],
      analogy: t(
        "Slotted Page হলো একটি লাইব্রেরির শেলফ: বইগুলো (ভ্যারিয়েবল-সাইজ সেল) শেলফের ডান দিক থেকে যেটা যখন আসে তখন রাখা হয়, কিন্তু বাম দিকের সূচিপত্রে (Cell Pointer Array) বইগুলোর নাম বর্ণানুক্রমে সাজানো থাকে এবং পাশে শেলফের ইঞ্চি-মাপ (offset) লেখা থাকে! নতুন বই এলে ভারী বইগুলো না সরিয়েই শুধু সূচিপত্রে একটি লাইন ঢুকিয়ে দেওয়া হয়!",
        "A Slotted Page is like a bookshelf where heavy books (variable-size cells) are placed from the right end in arrival order, while a slim index card strip on the left (cell pointer array) stays alphabetically sorted with each book's exact inch offset. Adding a book shifts a tiny index card, not the heavy books!",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি 4096-বাইট Slotted Page-এ `lower = 64` (হেডার + স্লট পয়েন্টার শেষ), `upper = 200` (সেলগুলোর শুরু), অর্থাৎ মাঝখানে কনটিগুয়াস ফ্রি স্পেস `136 bytes`। কিন্তু ডিলিট করা পুরোনো সেলের কারণে পেজের ভেতরে আরও `900 bytes` গার্বেজ ছড়িয়ে আছে। এখন `300 bytes`-এর একটি নতুন সেল ইনসার্ট করতে গেলে স্টোরেজ ইঞ্জিন কি সাথে সাথে B-Tree Page Split করবে?",
        "In a 4096-byte Slotted Page, `lower = 64` and `upper = 200` (136 bytes of contiguous free space), while deleted cells account for 900 bytes of scattered garbage inside the cell area. When inserting a 300-byte cell, should the engine immediately perform a B-Tree Page Split?",
      ),
      answer: t(
        "**না!** পেজের মোট লজিক্যাল ফ্রি স্পেস `136 + 900 = 1036 bytes`, যা `300 bytes`-এর চেয়ে অনেক বড়! তাই স্প্লিট করার আগে স্টোরেজ ইঞ্জিন পেজটিকে **Defragment (Compact)** করে লাইভ সেলগুলোকে একপাশে ঠেলে `1036 bytes` কনটিগুয়াস ফ্রি স্পেস বের করবে এবং তাতেই নতুন সেল বসাবে। কেবল ডিফ্র্যাগমেন্টেশনের পরেও জায়গা না হলেই B-Tree Split হবে (Database Internals Ch 3, p. 106)!",
        "**No!** Total logical free space is `136 + 900 = 1036 bytes`, plenty for a 300-byte cell. The engine first **defragments (compacts)** live cells in the page to reclaim contiguous space; it only triggers a B-Tree node split if the cell still doesn't fit after compaction (Database Internals p. 106).",
      ),
    },
    visualizerId: "btree-lsm",
    visualizerIntro: t(
      "B-Tree পেজ স্প্লিট, উচ্চতা বৃদ্ধি এবং রাইট অ্যামপ্লিফিকেশন কীভাবে কাজ করে তা নিচের B-Tree vs LSM ভিজুয়ালাইজারে হাতে-কলমে দেখো।",
      "Watch B-Tree page splits, height growth, and write amplification in action using the interactive B-Tree vs LSM visualizer below.",
    ),
    codeExample: {
      title: t(
        "4096-বাইট Slotted Page ইঞ্জিন: Page Header, সর্টেড স্লট ডিরেক্টরি ও Indirection Binary Search (C, Rust, C#)",
        "4096-Byte Slotted Page Engine: Page Header, Sorted Slot Directory & Indirection Binary Search in C17, Rust & C#",
      ),
      description: t(
        "Database Internals Ch 3–4-এর হুবহু ডিজাইন অনুযায়ী একটি 4096-বাইট পেজ বানাও: শুরুতে 16-বাইট Header (`MAGIC=\"PAGE\"`, `cell_count`, `lower`, `upper`), সামনে বাড়তে থাকা 2-বাইট সর্টেড স্লট অফসেট, পেছন থেকে বাড়তে থাকা ভ্যারিয়েবল-সাইজ কী-ভ্যালু সেল, আর ইনডাইরেকশন পয়েন্টার দিয়ে বাইনারি সার্চ!",
        "Build a genuine 4096-byte Slotted Page from Database Internals Ch 3–4: 16-byte Header (`MAGIC=\"PAGE\"`, `cell_count`, `lower`, `upper`), forward-growing sorted 2-byte slot offsets, backward-growing variable-size key-value cells, and binary search via indirection pointers!",
      ),
      c: {
        code: `#include <stdint.h>
#include <stdio.h>
#include <string.h>

#define PAGE_SIZE 4096
#define PAGE_MAGIC 0x50414745u // "PAGE"

typedef struct {
    uint32_t magic;
    uint16_t cell_count;
    uint16_t lower; // end of slot offset array (grows forward ->)
    uint16_t upper; // start of cell payload area (<- grows backward)
    uint16_t flags;
    uint32_t checksum;
} PageHeader;

typedef struct {
    uint8_t raw[PAGE_SIZE];
} SlottedPage;

static PageHeader *hdr(SlottedPage *p) { return (PageHeader *)p->raw; }
static uint16_t *slots(SlottedPage *p) { return (uint16_t *)(p->raw + sizeof(PageHeader)); }

static void page_init(SlottedPage *p) {
    memset(p->raw, 0, PAGE_SIZE);
    PageHeader *h = hdr(p);
    h->magic = PAGE_MAGIC;
    h->cell_count = 0;
    h->lower = (uint16_t)sizeof(PageHeader);
    h->upper = PAGE_SIZE;
}

static const char *cell_key(const SlottedPage *p, uint16_t off, uint16_t *klen) {
    memcpy(klen, p->raw + off, 2);
    return (const char *)(p->raw + off + 4);
}

// Binary search over sorted slot offsets (Database Internals Ch 4 Fig 4-7)
static int page_find(const SlottedPage *p, const char *key, int *out_pos) {
    const PageHeader *h = (const PageHeader *)p->raw;
    const uint16_t *sl = (const uint16_t *)(p->raw + sizeof(PageHeader));
    int lo = 0, hi = (int)h->cell_count - 1;
    size_t qlen = strlen(key);
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        uint16_t klen = 0;
        const char *ck = cell_key(p, sl[mid], &klen);
        size_t mlen = qlen < klen ? qlen : klen;
        int cmp = memcmp(key, ck, mlen);
        if (cmp == 0) cmp = (qlen > klen) - (qlen < klen);
        if (cmp == 0) { *out_pos = mid; return 1; }
        if (cmp < 0) hi = mid - 1; else lo = mid + 1;
    }
    *out_pos = lo;
    return 0;
}

// Returns 1 on success, 0 if page full (trigger B-Tree node split!)
static int page_insert(SlottedPage *p, const char *key, const char *val) {
    PageHeader *h = hdr(p);
    uint16_t klen = (uint16_t)strlen(key), vlen = (uint16_t)strlen(val);
    uint16_t cell_sz = (uint16_t)(4 + klen + vlen);
    if (h->upper - h->lower < cell_sz + 2) return 0; // Need defrag or B-Tree split!

    int pos = 0;
    page_find(p, key, &pos);
    h->upper = (uint16_t)(h->upper - cell_sz);
    uint8_t *dst = p->raw + h->upper;
    memcpy(dst, &klen, 2);
    memcpy(dst + 2, &vlen, 2);
    memcpy(dst + 4, key, klen);
    memcpy(dst + 4 + klen, val, vlen);

    uint16_t *sl = slots(p);
    memmove(&sl[pos + 1], &sl[pos], (size_t)(h->cell_count - pos) * sizeof(uint16_t));
    sl[pos] = h->upper;
    h->cell_count++;
    h->lower = (uint16_t)(h->lower + sizeof(uint16_t));
    return 1;
}

int main(void) {
    SlottedPage page;
    page_init(&page);
    // Insert out of order (Database Internals Ch 3 Fig 3-7 & 3-8: Tom, Leslie, Ron)
    page_insert(&page, "Tom", "dept=parks");
    page_insert(&page, "Leslie", "dept=director");
    page_insert(&page, "Ron", "dept=boss");

    PageHeader *h = hdr(&page);
    uint16_t *sl = slots(&page);
    printf("Magic=0x%X | cells=%u | lower=%u | upper=%u | free=%uB\\n",
           h->magic, h->cell_count, h->lower, h->upper, h->upper - h->lower);
    for (uint16_t i = 0; i < h->cell_count; i++) {
        uint16_t klen = 0;
        const char *k = cell_key(&page, sl[i], &klen);
        printf("  slot[%u] -> offset %u -> key=%.*s\\n", i, sl[i], klen, k);
    }
    return 0;
}`,
        note: t(
          "দেখো কীভাবে `Tom`, `Leslie`, `Ron` র‍্যান্ডম অর্ডারে পেজের শেষ দিকে বসেছে, কিন্তু `slot[0..2]` অফসেটগুলো সর্টেড অর্ডারে `Leslie`, `Ron`, `Tom` দেখাচ্ছে! জায়গা ফুরোলেই `page_insert` `0` রিটার্ন করে B-Tree Split ট্রিগার করে।",
          "Notice `Tom`, `Leslie`, `Ron` sit in arrival order near byte 4096, while `slot[0..2]` stay sorted as `Leslie`, `Ron`, `Tom`! Returning `0` signals the B-Tree to defragment or split the page.",
        ),
        runCmd: "gcc -O2 -Wall -Wextra -std=c17 slotted_page.c -o slotted_page && ./slotted_page",
      },
      rust: {
        code: `const PAGE_SIZE: usize = 4096;
const HEADER_SIZE: usize = 16;
const PAGE_MAGIC: u32 = 0x5041_4745; // "PAGE"

struct SlottedPage {
    raw: [u8; PAGE_SIZE],
    cell_count: u16,
    lower: u16,
    upper: u16,
}

impl SlottedPage {
    fn new() -> Self {
        let mut raw = [0u8; PAGE_SIZE];
        raw[0..4].copy_from_slice(&PAGE_MAGIC.to_le_bytes());
        Self { raw, cell_count: 0, lower: HEADER_SIZE as u16, upper: PAGE_SIZE as u16 }
    }

    fn slot_offset(&self, i: usize) -> u16 {
        let p = HEADER_SIZE + i * 2;
        u16::from_le_bytes([self.raw[p], self.raw[p + 1]])
    }

    fn set_slot_offset(&mut self, i: usize, off: u16) {
        let p = HEADER_SIZE + i * 2;
        self.raw[p..p + 2].copy_from_slice(&off.to_le_bytes());
    }

    fn cell_key(&self, off: u16) -> &str {
        let o = off as usize;
        let klen = u16::from_le_bytes([self.raw[o], self.raw[o + 1]]) as usize;
        std::str::from_utf8(&self.raw[o + 4..o + 4 + klen]).unwrap()
    }

    fn find_slot(&self, key: &str) -> Result<usize, usize> {
        let (mut lo, mut hi) = (0usize, self.cell_count as usize);
        while lo < hi {
            let mid = lo + (hi - lo) / 2;
            match self.cell_key(self.slot_offset(mid)).cmp(key) {
                std::cmp::Ordering::Equal => return Ok(mid),
                std::cmp::Ordering::Less => lo = mid + 1,
                std::cmp::Ordering::Greater => hi = mid,
            }
        }
        Err(lo)
    }

    fn insert(&mut self, key: &str, val: &str) -> bool {
        let cell_sz = 4 + key.len() + val.len();
        if (self.upper - self.lower) as usize <= cell_sz + 2 {
            return false; // Page full -> trigger compaction or B-Tree split!
        }
        let pos = match self.find_slot(key) { Ok(i) | Err(i) => i };
        self.upper -= cell_sz as u16;
        let o = self.upper as usize;
        self.raw[o..o + 2].copy_from_slice(&(key.len() as u16).to_le_bytes());
        self.raw[o + 2..o + 4].copy_from_slice(&(val.len() as u16).to_le_bytes());
        self.raw[o + 4..o + 4 + key.len()].copy_from_slice(key.as_bytes());
        self.raw[o + 4 + key.len()..o + cell_sz].copy_from_slice(val.as_bytes());

        for i in (pos..self.cell_count as usize).rev() {
            let prev = self.slot_offset(i);
            self.set_slot_offset(i + 1, prev);
        }
        self.set_slot_offset(pos, self.upper);
        self.cell_count += 1;
        self.lower += 2;
        true
    }
}

fn main() {
    let mut page = SlottedPage::new();
    for (k, v) in [("Tom", "parks"), ("Leslie", "director"), ("Ron", "boss")] {
        assert!(page.insert(k, v));
    }
    println!(
        "cells={} | lower={} | upper={} | free={}B",
        page.cell_count, page.lower, page.upper, page.upper - page.lower
    );
    for i in 0..page.cell_count as usize {
        let off = page.slot_offset(i);
        println!("  slot[{i}] -> offset {off} -> key={}", page.cell_key(off));
    }
}`,
        note: t(
          "Rust-এ `to_le_bytes()` / `from_le_bytes()` দিয়ে explicit endianness নিশ্চিত করা হয়েছে — ফলে কম্পাইলার স্ট্রাক্ট প্যাডিং বা CPU আর্কিটেকচার বদলালেও অন-ডিস্ক বাইনারি ফরম্যাট নষ্ট হয় না (Database Internals Ch 3, p. 110)!",
          "Explicit `to_le_bytes()`/`from_le_bytes()` avoids struct-padding and CPU endianness bugs across architectures (Database Internals p. 110).",
        ),
        runCmd: "rustc -O slotted_page.rs -o slotted_page && ./slotted_page",
      },
      csharp: {
        code: `using System;
using System.Buffers.Binary;
using System.Text;

class SlottedPage
{
    const int PageSize = 4096, HeaderSize = 16;
    const uint PageMagic = 0x50414745u; // "PAGE"
    readonly byte[] _raw = new byte[PageSize];
    public ushort CellCount { get; private set; }
    public ushort Lower { get; private set; } = HeaderSize;
    public ushort Upper { get; private set; } = PageSize;

    public SlottedPage() => BinaryPrimitives.WriteUInt32LittleEndian(_raw.AsSpan(0, 4), PageMagic);

    ushort GetSlot(int i) => BinaryPrimitives.ReadUInt16LittleEndian(_raw.AsSpan(HeaderSize + i * 2, 2));
    void SetSlot(int i, ushort off) => BinaryPrimitives.WriteUInt16LittleEndian(_raw.AsSpan(HeaderSize + i * 2, 2), off);

    string ReadKey(ushort off)
    {
        ushort klen = BinaryPrimitives.ReadUInt16LittleEndian(_raw.AsSpan(off, 2));
        return Encoding.UTF8.GetString(_raw, off + 4, klen);
    }

    int FindInsertPos(string key)
    {
        int lo = 0, hi = CellCount - 1;
        while (lo <= hi)
        {
            int mid = lo + (hi - lo) / 2;
            int cmp = string.CompareOrdinal(ReadKey(GetSlot(mid)), key);
            if (cmp == 0) return mid;
            if (cmp < 0) lo = mid + 1; else hi = mid - 1;
        }
        return lo;
    }

    public bool Insert(string key, string val)
    {
        byte[] kb = Encoding.UTF8.GetBytes(key), vb = Encoding.UTF8.GetBytes(val);
        int cellSz = 4 + kb.Length + vb.Length;
        if (Upper - Lower < cellSz + 2) return false; // Trigger compaction or B-Tree split!

        int pos = FindInsertPos(key);
        Upper = (ushort)(Upper - cellSz);
        BinaryPrimitives.WriteUInt16LittleEndian(_raw.AsSpan(Upper, 2), (ushort)kb.Length);
        BinaryPrimitives.WriteUInt16LittleEndian(_raw.AsSpan(Upper + 2, 2), (ushort)vb.Length);
        kb.CopyTo(_raw, Upper + 4);
        vb.CopyTo(_raw, Upper + 4 + kb.Length);

        for (int i = CellCount - 1; i >= pos; i--) SetSlot(i + 1, GetSlot(i));
        SetSlot(pos, Upper);
        CellCount++;
        Lower += 2;
        return true;
    }

    static void Main()
    {
        var page = new SlottedPage();
        page.Insert("Tom", "parks");
        page.Insert("Leslie", "director");
        page.Insert("Ron", "boss");

        Console.WriteLine($"cells={page.CellCount} | lower={page.Lower} | upper={page.Upper} | free={page.Upper - page.Lower}B");
        for (int i = 0; i < page.CellCount; i++)
        {
            ushort off = page.GetSlot(i);
            Console.WriteLine($"  slot[{i}] -> offset {off} -> key={page.ReadKey(off)}");
        }
    }
}`,
        note: t(
          "C#-এ `BinaryPrimitives` ও `Span<byte>` ব্যবহার করলে অন-ডিস্ক ফরম্যাট পুরোপুরি endian-safe থাকে এবং কোনো অপ্রয়োজনীয় হিপ অ্যালোকেশন হয় না।",
          "`BinaryPrimitives` with `Span<byte>` guarantees portable little-endian disk layouts without extra heap allocations.",
        ),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: t("Row Store (OLTP) বনাম Column Store (OLAP)", "Row Store (OLTP) vs Column Store (OLAP)"),
        detail: t(
          "পুরো রো পড়া/লেখার জন্য Row-oriented (spatial locality); কোটি রো-র ২–৩টি কলাম অ্যাগ্রিগেট করতে Column-oriented (SIMD + উচ্চ কম্প্রেশন)।",
          "Row stores maximize spatial locality for full-record OLTP; column stores skip unread columns, compress better, and enable SIMD vectorization for OLAP.",
        ),
      },
      {
        title: t("Slotted Page: সর্টেড পয়েন্টার সামনে, সেল পেছনে", "Slotted Page: Sorted Pointers Forward, Cells Backward"),
        detail: t(
          "ভ্যারিয়েবল-সাইজ রেকর্ড না সরিয়েই ২-বাইট স্লট পয়েন্টার শিফট করে সর্টেড অর্ডার ও বাইনারি সার্চ বজায় রাখা হয়, আর বাইরের পয়েন্টার শুধু স্লট আইডি জানে।",
          "Shifting 2-byte slot pointers preserves binary-searchable key order without relocating payloads, and external references address cells stably by slot ID.",
        ),
      },
      {
        title: t("Breadcrumbs (`BTStack`) ও Bottom-Up B-Tree Splits", "Breadcrumbs (`BTStack`) & Bottom-Up B-Tree Splits"),
        detail: t(
          "রুট-টু-লিফ নামার সময় ভিজিট করা নোড মেমরি স্ট্যাকে জমা রাখলে ডিস্কে প্যারেন্ট পয়েন্টার না লিখেই ক্যাসকেডিং স্প্লিট ও মার্জ করা যায়।",
          "Pushing root-to-leaf breadcrumbs onto an in-memory stack (`BTStack`) propagates cascading splits and merges upward without persisting parent pointers.",
        ),
      },
      {
        title: t("Right-Only Appends ও Write Amplification", "Right-Only Appends & Write Amplification"),
        detail: t(
          "মনোটোনিক কী (PostgreSQL fastpath / SQLite quickbalance) রাইটমোস্ট লিফে দ্রুত বসে; র‍্যান্ডম কী মাঝের পেজ স্প্লিট করে বড় Write Amplification ও ফ্র্যাগমেন্টেশন তৈরি করে।",
          "Monotonic keys hit PostgreSQL's rightmost fastpath / SQLite quickbalance; random keys split interior leaves, amplifying disk writes and fragmentation.",
        ),
      },
    ],
    tradeoffs: [
      {
        label: t("অন-ডিস্ক পেজ ম্যানিপুলেশন ও স্ট্রাক্ট অ্যালাইনমেন্ট", "On-Disk Page Layout & Alignment"),
        c: t("ডাইরেক্ট পয়েন্টার কাস্টিং ফাস্ট কিন্তু struct padding ও endianness-এ অসতর্ক হলে ক্রস-প্ল্যাটফর্ম করাপশন হয়।", "Direct struct casting is fast, but unguarded struct padding/endianness causes cross-platform corruption."),
        rust: t("`bytemuck` / explicit `from_le_bytes` বাউন্ড-চেকড ও মেমরি-সেফ পেজ বাফার দেয়।", "`bytemuck` or explicit `from_le_bytes` delivers bounds-checked, memory-safe page buffers."),
        csharp: t("`Span<byte>` + `BinaryPrimitives` দিয়ে managed কোডেই প্রায় নেটিভ-স্পিড পেজ পার্সিং।", "`Span<byte>` + `BinaryPrimitives` achieves near-native page manipulation inside managed .NET."),
      },
      {
        label: t("B-Tree (In-Place Update) বনাম LSM-Tree (Append-Only)", "B-Tree (In-Place) vs LSM-Tree (Append-Only)"),
        c: t("B-Tree পয়েন্ট রিড/রেঞ্জ স্ক্যানে ধারাবাহিক কম লেটেন্সি দেয়, কিন্তু র‍্যান্ডম রাইটে ফুল-পেজ রাইট অ্যামপ্লিফিকেশন আছে।", "B-Trees give predictable low-latency point/range reads, trading off full-page write amplification on random writes."),
        rust: t("ইমিউটেবল বাফার + COW B-Tree (যেমন LMDB/redb) রেস-ফ্রি রিডার স্ন্যাপশট দেয়।", "Copy-on-write B-Trees (like LMDB/redb) pair cleanly with Rust's ownership for lock-free snapshots."),
        csharp: t("SQL Server / PostgreSQL B-Tree ইনডেক্সে `FILLFACTOR` টিউন করে র‍্যান্ডম আপডেটে পেজ স্প্লিট কমানো যায়।", "Tuning `FILLFACTOR` on SQL Server / PostgreSQL B-Tree indexes leaves headroom to defer mid-page splits."),
      },
    ],
    quiz: [
      {
        id: "db3-q1",
        question: t(
          "Slotted Page ডিজাইনে কেন সেল (payload) এবং সেল-অফসেট পয়েন্টারগুলোকে পেজের দুই বিপরীত প্রান্ত থেকে বাড়ানো হয়?",
          "In a Slotted Page layout, why do cell offset pointers and actual cell payloads grow from opposite ends of the page?",
        ),
        options: [
          t("কারণ CPU কেবল বিপরীতমুখী মেমরি পড়তে পারে।", "Because CPUs can only read memory backward."),
          t("কারণ এতে পেজ হেডার ও CRC32 চেকসাম বাদ দেওয়া যায়।", "Because it eliminates the need for a page header or CRC32 checksum."),
          t("যাতে ভারী ভ্যারিয়েবল-সাইজ সেল না সরিয়েই কেবল ২-বাইটের স্লট পয়েন্টার শিফট করে সর্টেড অর্ডার বজায় রাখা যায় এবং মাঝখানের ফ্রি স্পেস সর্বোচ্চ ব্যবহার হয়।", "So sorted key order is maintained by shifting tiny 2-byte offset pointers without moving variable-size payloads, maximizing contiguous middle free space."),
          t("যাতে প্রতিটি সেলের সাইজ সবসময় ঠিক 64 বাইট হয়।", "So that every cell is forced to be exactly 64 bytes."),
        ],
        correctIndex: 2,
        explanation: t(
          "Database Internals Ch 3 (pp. 98–104): পয়েন্টার সামনে আর সেল পেছন থেকে বাড়লে ভ্যারিয়েবল-সাইজ ডেটা ইনসার্ট/সর্ট করতে সেল সরাতে হয় না, আর বাইরের পয়েন্টার কেবল স্থিতিশীল স্লট আইডি দিয়েই সেল খুঁজে পায়।",
          "Database Internals Ch 3 (pp. 98–104): Separating forward-growing pointers from backward-growing cells avoids relocating payloads on insert, preserves binary-searchable order, and stabilizes external slot IDs.",
        ),
      },
      {
        id: "db3-q2",
        question: t(
          "Database Internals Ch 3 অনুযায়ী, পেজ হেডারে থাকা CRC32 চেকসামের মূল কাজ কী এবং এটি কী করতে পারে না?",
          "According to Database Internals Ch 3, what is the purpose of a CRC32 checksum in a page header, and what can it NOT protect against?",
        ),
        options: [
          t("এটি ডিস্ক বা নেটওয়ার্কের অ্যাক্সিডেন্টাল মাল্টি-বিট বার্স্ট করাপশন ধরে, কিন্তু ইচ্ছাকৃত ট্যাম্পারিং বা সিকিউরিটি অ্যাটাক ঠেকাতে পারে না।", "It detects accidental multibit burst corruption on disk/network, but cannot protect against intentional tampering or malicious attacks."),
          t("এটি পেজের ডেটা AES-256 এনক্রিপ্ট করে।", "It encrypts the page contents using AES-256."),
          t("এটি পেজের সাইজ অর্ধেক করে কম্প্রেস করে।", "It compresses the page to half its original size."),
          t("এটি কেবল সিঙ্গেল-বিট ফ্লিপ ধরতে পারে, মাল্টি-বিট নয়।", "It only detects single-bit flips and fails on multibit burst errors."),
        ],
        correctIndex: 0,
        explanation: t(
          "Database Internals Ch 3 (p. 108): CRC মাল্টি-বিট বার্স্ট এরর চমৎকার ধরে, কিন্তু এটি ক্রিপ্টোগ্রাফিক হ্যাশ নয় — তাই ইচ্ছাকৃত ট্যাম্পারিং ঠেকাতে ক্রিপ্টোগ্রাফিক হ্যাশ/MAC লাগে।",
          "Database Internals Ch 3 (p. 108): CRCs excel at detecting accidental multibit burst errors, but they are noncryptographic and offer zero defense against intentional tampering.",
        ),
      },
      {
        id: "db3-q3",
        question: t(
          "PostgreSQL (`BTStack`)-এর মতো B-Tree ইমপ্লিমেন্টেশনগুলো ডিস্কে পার্সিস্টেন্ট প্যারেন্ট পয়েন্টার না রেখে কীভাবে ক্যাসকেডিং স্প্লিট ও মার্জ ওপরে প্রোপাগেট করে?",
          "How do B-Tree engines like PostgreSQL (`BTStack`) propagate cascading splits and merges upward without persisting parent pointers on disk?",
        ),
        options: [
          t("প্রতিটি স্প্লিটের পর পুরো ডেটাবেস ফাইল স্ক্যান করে প্যারেন্ট খোঁজে।", "They scan the entire database file after every split to find the parent."),
          t("তারা কখনোই নন-লিফ নোড স্প্লিট করে না।", "They never split nonleaf internal nodes."),
          t("সিবলিং লিংক দিয়ে নিচের দিক থেকে ওপরে উঠে যায়।", "They walk upward solely through horizontal sibling links."),
          t("রুট থেকে লিফে নামার সময় ভিজিট করা নোড ও সেল ইনডেক্সগুলো মেমরিতে একটি Breadcrumbs Stack-এ জমা রাখে এবং স্প্লিট/মার্জ হলে স্ট্যাক পপ করে ওপরে ওঠে।", "During root-to-leaf descent, they push visited nodes and cell indices onto an in-memory Breadcrumbs stack and pop it to propagate splits/merges upward."),
        ],
        correctIndex: 3,
        explanation: t(
          "Database Internals Ch 4 (p. 126): পার্সিস্টেন্ট প্যারেন্ট পয়েন্টার রাখলে প্রতি স্প্লিট/মার্জে সব চাইল্ড পেজ আপডেট করতে হতো! ইন-মেমরি Breadcrumbs Stack (`BTStack`) সেই ঝামেলা সম্পূর্ণ দূর করে।",
          "Database Internals Ch 4 (p. 126): Storing parent pointers on disk would require rewriting every child on a parent split. An in-memory Breadcrumbs stack (`BTStack`) tracks the exact ancestor path cheaply.",
        ),
      },
      {
        id: "db3-q4",
        question: t(
          "একটি B-Tree-র উচ্চতা (height `h`) ঠিক কখন ১ বাড়ে?",
          "When exactly does the height (`h`) of a B-Tree increase by 1?",
        ),
        options: [
          t("যখন যেকোনো একটি লিফ নোড স্প্লিট হয়।", "Whenever any single leaf node splits."),
          t("যখন স্প্লিট ক্যাসকেড করতে করতে রুট নোড পর্যন্ত পৌঁছে রুট নোডটি স্প্লিট হয় এবং একটি নতুন রুট তৈরি হয়।", "Only when splits cascade all the way up to the root node, splitting it and allocating a new root above."),
          t("যখনই একটি নতুন রো ইনসার্ট করা হয়।", "Every time a new row is inserted into the table."),
          t("যখন দুটি লিফ নোড আন্ডারফ্লো হয়ে মার্জ হয়।", "When two leaf nodes underflow and merge."),
        ],
        correctIndex: 1,
        explanation: t(
          "Database Internals Ch 2 (p. 79): B-Tree নিচ থেকে ওপরে গড়ে ওঠে। লিফ ও ইন্টারনাল স্প্লিটে ট্রি কেবল আনুভূমিকভাবে (horizontally) বাড়ে; কেবল রুট স্প্লিট হলেই উচ্চতা ১ বাড়ে!",
          "Database Internals Ch 2 (p. 79): B-Trees grow bottom-up. Leaf and internal splits expand the tree horizontally; height increases by 1 only when the root itself splits.",
        ),
      },
      {
        id: "db3-q5",
        question: t(
          "SQLite-এর মতো B*-Tree ভ্যারিয়্যান্টে সিবলিং রিব্যালেন্সিং (2-to-3 split) সাধারণ B-Tree স্প্লিটের চেয়ে কী সুবিধা দেয়?",
          "What advantage does B*-Tree sibling rebalancing (2-to-3 split, used in SQLite) offer over standard B-Tree 1-to-2 splits?",
        ),
        options: [
          t("এটি বাইনারি সার্চ বাদ দিয়ে লিনিয়ার সার্চ চালু করে।", "It replaces binary search with linear search."),
          t("এটি ওয়াল (WAL) লগিং সম্পূর্ণ অপ্রয়োজনীয় করে তোলে।", "It makes Write-Ahead Logging (WAL) completely unnecessary."),
          t("স্প্লিট পিছিয়ে দিয়ে ২টি পূর্ণ নোডকে ৩টি ~৬৭% (two-thirds) পূর্ণ নোডে ভাগ করে, ফলে পেজ অকুপেন্সি বাড়ে এবং ট্রি-র উচ্চতা কম থাকে।", "It defers splits by redistributing keys and splitting 2 full siblings into 3 nodes at ~67% (two-thirds) occupancy, improving utilization and keeping tree height smaller."),
          t("এটি কলাম-ওরিয়েন্টেড স্টোরে রূপান্তরিত হয়ে যায়।", "It converts the B-Tree into a column-oriented store."),
        ],
        correctIndex: 2,
        explanation: t(
          "Database Internals Ch 4 (p. 128): সাধারণ স্প্লিটে নোড ৫০% পূর্ণ হয়, কিন্তু B*-Tree সিবলিংয়ে কী সরিয়ে ২টি পূর্ণ নোড থেকে ৩টি ২/৩ পূর্ণ নোড বানায় — ফলে স্পেস ইউটিলাইজেশন ও সার্চ স্পিড দুটোই বাড়ে।",
          "Database Internals Ch 4 (p. 128): Standard splits leave nodes 50% full; B*-Tree rebalancing delays splits until two siblings are full, then splits 2-into-3 at two-thirds occupancy.",
        ),
      },
      {
        id: "db3-q6",
        question: t(
          "কলাম-ওরিয়েন্টেড স্টোর (যেমন ClickHouse বা Apache Parquet) কেন অ্যানালিটিক্যাল (OLAP) অ্যাগ্রিগেট কোয়েরিতে রো-ওরিয়েন্টেড স্টোরের চেয়ে বহুগুণ দ্রুত?",
          "Why are column-oriented stores (like ClickHouse or Apache Parquet) dramatically faster than row-oriented stores for analytical (OLAP) aggregate queries?",
        ),
        options: [
          t("কারণ কলাম স্টোরে কখনোই ডিস্ক থেকে ডেটা পড়তে হয় না।", "Because column stores never read data from disk."),
          t("কারণ কলাম স্টোর কেবল একটি মাত্র কলাম সাপোর্ট করে।", "Because column stores only allow tables with a single column."),
          t("কারণ রো স্টোর SQL `SUM()` বা `AVG()` সাপোর্ট করে না।", "Because row stores cannot execute SQL `SUM()` or `AVG()`."),
          t("কারণ একই কলামের মান পাশাপাশি থাকায় অপ্রয়োজনীয় কলাম পড়তে হয় না, একই টাইপের ডেটায় দারুণ কম্প্রেশন হয় এবং CPU SIMD ভেক্টরাইজেশন চালাতে পারে।", "Because values of the same column sit contiguously, skipping unread columns, achieving higher type-specific compression, and enabling CPU SIMD vectorization."),
        ],
        correctIndex: 3,
        explanation: t(
          "Database Internals Ch 1 (pp. 39–41): কলাম লেআউট I/O কমায়, ডেটা-টাইপ অনুযায়ী কম্প্রেশন বাড়ায় এবং ক্যাশ লাইনে একই টাইপের ভ্যালু ভরে SIMD ভেক্টর নির্দেশ ব্যবহার করতে দেয়।",
          "Database Internals Ch 1 (pp. 39–41): Columnar storage eliminates reading unused columns, boosts compression per data type, and maximizes CPU cache utilization and SIMD vectorization.",
        ),
      },
    ],
    furtherReading: [
      {
        title: "Database Internals: A Deep Dive into How Distributed Data Systems Work (2019)",
        author: "Alex Petrov",
        section: t(
          "Chapter 1 (DBMS Architecture, Row vs Column, PDF pp. 27–55) & Chapter 2 (B-Tree Basics, Splits & Merges, PDF pp. 56–85)",
          "Chapter 1 (DBMS Architecture, Row vs Column, PDF pp. 27–55) & Chapter 2 (B-Tree Basics, Splits & Merges, PDF pp. 56–85)",
        ),
      },
      {
        title: "Database Internals: A Deep Dive into How Distributed Data Systems Work (2019)",
        author: "Alex Petrov",
        section: t(
          "Chapter 3 (File Formats, Slotted Pages, Checksums, PDF pp. 86–110) & Chapter 4 (Implementing B-Trees, Breadcrumbs, Vacuum, PDF pp. 111–140)",
          "Chapter 3 (File Formats, Slotted Pages, Checksums, PDF pp. 86–110) & Chapter 4 (Implementing B-Trees, Breadcrumbs, Vacuum, PDF pp. 111–140)",
        ),
      },
    ],
    deepChapter: {
      primer: {
        title: t("টার্মিনোলজি প্রাইমার: অন-ডিস্ক পেজ ও B-Tree ইঞ্জিন", "Terminology Primer: On-Disk Pages & B-Tree Internals"),
        intro: t(
          "স্টোরেজ ইঞ্জিন কোড পড়ার আগে এই ৫টি কনসেপ্ট নখদর্পণে থাকা চাই।",
          "Master these 5 storage-engine terms before reading real database source code.",
        ),
        terms: [
          {
            term: "Slotted Page",
            meaning: t(
              "ফিক্সড-সাইজ পেজ যেখানে সর্টেড অফসেট পয়েন্টার সামনে বাড়ে আর ভ্যারিয়েবল-সাইজ সেল পেছন থেকে বাড়ে।",
              "Fixed-size page where sorted offset pointers grow forward and variable-size cells grow backward.",
            ),
          },
          {
            term: "Separator Key",
            meaning: t(
              "নন-লিফ B-Tree নোডের কী যা সাবট্রি রেঞ্জ ভাগ করে (`K_{i-1} <= K_s < K_i`)।",
              "Key in an internal B-Tree node dividing child subtrees (`K_{i-1} <= K_s < K_i`).",
            ),
          },
          {
            term: "Breadcrumbs (`BTStack`)",
            meaning: t(
              "রুট-টু-লিফ নামার সময় মেমরিতে রাখা অ্যানসেস্টর নোডের স্ট্যাক — ক্যাসকেডিং স্প্লিট ও মার্জে ব্যবহৃত।",
              "In-memory stack of ancestor nodes visited during descent, used to propagate splits/merges upward.",
            ),
          },
          {
            term: "Freeblocks / Garbage",
            meaning: t(
              "ডিলিট করা সেলের আনরিচেবল জায়গা; Availability list (First-Fit / Best-Fit) দিয়ে পুনর্ব্যবহার বা Vacuum-এ কম্প্যাক্ট করা হয়।",
              "Unreachable bytes left by deleted cells; reused via freeblocks (First-Fit/Best-Fit) or compacted by Vacuum.",
            ),
          },
          {
            term: "Right-Only Append Fastpath",
            meaning: t(
              "মনোটোনিক কী ইনসার্টে পুরো ট্রি না নেমে সরাসরি ক্যাশড রাইটমোস্ট লিফে বসানো (PostgreSQL fastpath / SQLite quickbalance)।",
              "Optimization for monotonic keys that inserts directly into the cached rightmost leaf without full tree descent.",
            ),
          },
        ],
      },
      naiveExample: {
        heading: t("নাঈভ চেষ্টা: ফিক্সড-সাইজ ট্রিপলেট পেজ (`[k, v, p]` কনক্যাটেনেশন)", "Naive Approach: Fixed-Size Concatenated Page"),
        intro: t(
          "১৯৭২ সালের মূল Bayer পেপারে ফিক্সড-সাইজ রেকর্ড পাশাপাশি রাখা হতো — কিন্তু আধুনিক ভ্যারিয়েবল-লেংথ স্ট্রিং ও ডিলিশনে এটি ভয়াবহ ফ্র্যাগমেন্টেশন ও ডেটা মুভমেন্ট তৈরি করে।",
          "The original 1972 Bayer layout concatenated fixed-size triplets, which breaks down on variable-size strings and mid-page inserts/deletes.",
        ),
        lang: "c",
        code: `// Naive fixed-slot layout: wastes space on short strings, breaks on long strings!
typedef struct {
    char key[64];   // Wastes 58 bytes for "Leslie"!
    char val[256];  // Cannot hold a 300-byte JSON blob!
} FixedRecord;`,
        output: `16 bytes of real data consumes 320 bytes (95% wasted!)
Inserting in the middle requires memmove() of kilobytes of records!`,
        whyItFailed: [
          t("ছোট রেকর্ডে বিশাল ইন্টারনাল ফ্র্যাগমেন্টেশন, আর বড় রেকর্ডে ওভারফ্লো।", "Massive internal fragmentation for small records and inability to hold larger variable records."),
          t("সর্টেড অর্ডার রাখতে মাঝখানে ইনসার্ট করলে পুরো পেজের সেল সরাতে হয় এবং বাইরের অফসেট ভেঙে যায়।", "Mid-page inserts shift entire records, invalidating external offsets."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: Page Header ও Magic Number ভ্যালিডেশন", "Step 1: Page Header & Magic Number Sanity Check"),
          explain: t(
            "ডিস্ক থেকে ৪–১৬ KB পেজ লোড করার সাথে সাথেই `magic` (`0x50414745`) এবং `checksum` যাচাই করে নিশ্চিত করা হয় পেজটি অ্যালাইনড ও অক্ষত আছে।",
            "Immediately upon reading a 4–16 KiB page from disk, validate its `magic` bytes (`0x50414745`) and CRC32 checksum.",
          ),
          lang: "rust",
          code: `fn validate_header(raw: &[u8; 4096]) -> Result<(), &'static str> {
    let magic = u32::from_le_bytes(raw[0..4].try_into().unwrap());
    if magic != 0x5041_4745 { return Err("Corrupt or misaligned page!"); }
    Ok(())
}`,
          output: `Magic 0x50414745 ("PAGE") verified -> safe to read slot directory`,
          breakdown: [
            t("ভুল অফসেট থেকে পড়া হলে র‍্যান্ডম বাইট `0x50414745` মেলার সম্ভাবনা প্রায় শূন্য।", "A misaligned read is astronomically unlikely to match the 4-byte magic constant."),
            t("পেজ-লেভেল CRC32 পুরো ফাইল না পড়েও একটি নির্দিষ্ট পেজের বিট-রট ধরে ফেলে।", "Per-page CRC32 isolates corruption to a single page instead of discarding the whole file."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: স্লট অফসেট দিয়ে Indirection Binary Search", "Step 2: Binary Search Over Indirection Slot Pointers"),
          explain: t(
            "সেলগুলো ইনসার্শন অর্ডারে ছড়িয়ে থাকলেও স্লট অ্যারে সর্টেড — তাই `mid` স্লট থেকে অফসেট পড়ে সেলের কী তুলনা করে O(log2 N) সার্চ চলে।",
            "Even though cells sit in arrival order, the slot array is sorted—allowing O(log2 N) binary search via one indirection hop.",
          ),
          lang: "c",
          code: `int mid = lo + (hi - lo) / 2;
uint16_t cell_offset = slot_array[mid]; // 1 indirection hop!
int cmp = compare_key(query, page + cell_offset);`,
          output: `Lookup in 200-key page takes at most 8 comparisons (ceil(log2 200))!`,
          breakdown: [
            t("লুকআপ কমপ্লেক্সিটি দুটি দৃষ্টিভঙ্গি: ডিস্ক সিক `O(log_K M)` (ফ্যানআউট `K`), আর নোডের ভেতর তুলনা `O(log_2 K)`।", "Lookup has two costs: `O(log_K M)` page transfers (high fanout `K`) and `O(log_2 K)` comparisons per node."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: B-Tree Leaf Split ও Breadcrumbs Propagation", "Step 3: 4-Step Leaf Split & Breadcrumbs Propagation"),
          explain: t(
            "ডিফ্র্যাগমেন্টেশনের পরেও সেল না বসলে: (১) নতুন পেজ অ্যালোকেট, (২) অর্ধেক সেল কপি, (৩) নতুন কী উপযুক্ত পেজে ইনসার্ট, (৪) `BTStack` পপ করে প্যারেন্টে সেপারেটর কী প্রোমোট।",
            "When compaction still can't fit a cell: (1) allocate new page, (2) move upper half of cells, (3) insert new key into left or right sibling, (4) pop `BTStack` and promote separator key to parent.",
          ),
          lang: "csharp",
          code: `// 4-step split summary when leaf overflows:
// 1. Page right = AllocatePage();
// 2. Key promoted = MoveUpperHalf(left, right);
// 3. (newKey < promoted ? left : right).Insert(newKey, val);
// 4. Parent parent = breadcrumbs.Pop(); parent.InsertSeparator(promoted, right.Id);`,
          output: `Leaf split promotes median key upward; if root splits -> tree height h += 1`,
          breakdown: [
            t("নন-লিফ নোড স্প্লিটে `N/2 + 1` থেকে সেলগুলো নতুন নোডে যায় এবং মিডল কীটি প্রোমোট হয় (কপি নয়, মুভ)।", "On internal-node splits, elements from `N/2 + 1` move to the new node while the split key moves up to the parent."),
            t("ডিলিশনে আন্ডারফ্লো হলে ডান সিবলিং থেকে বাম সিবলিংয়ে মার্জ করে প্যারেন্টের সেপারেটর কী ডিমোট করা হয়।", "On deletion underflow, right sibling merges into left and the parent separator key is demoted."),
          ],
        },
      ],
      symbolWarning: {
        title: t("সতর্কতা: পেজ ও B-Tree ইমপ্লিমেন্টেশনের সূক্ষ্ম ফাঁদ", "Watch Out: Subtle Page & B-Tree Implementation Hazards"),
        items: [
          {
            symbol: "struct padding",
            context: t("C/C++ অন-ডিস্ক হেডার", "C/C++ On-Disk Headers"),
            meaning: t(
              "কম্পাইলার অ্যালাইনমেন্টের জন্য স্ট্রাক্টের ভেতরে অদৃশ্য প্যাডিং বাইট ঢোকাতে পারে — প্রোডাকশনে explicit serialization বা `static_assert(sizeof(PageHeader) == 16)` ব্যবহার করো।",
              "Compilers may insert invisible alignment padding—always enforce `static_assert(sizeof(PageHeader) == 16)` or serialize fields explicitly.",
            ),
          },
          {
            symbol: "Sibling Links + Deadlock",
            context: t("কনকারেন্ট B-Tree ট্রাভার্সাল", "Concurrent B-Tree Traversal"),
            meaning: t(
              "সিবলিং পয়েন্টার রেঞ্জ স্ক্যান ফাস্ট করলেও স্প্লিট/মার্জে পাশের পেজ লক করতে গিয়ে ডেডলক হতে পারে (তাই WiredTiger প্যারেন্ট পাথ বা B-link-tree ব্যবহার করে)।",
              "Sibling pointers speed up range scans but complicate concurrent split/merge locking (motivating B-link-trees or WiredTiger's parent-based traversal).",
            ),
          },
        ],
      },
      traps: [
        {
          title: t("ফাঁদ ১: র‍্যান্ডম UUIDv4 প্রাইমারি কী দিয়ে Clustered B-Tree ভরা", "Trap 1: Random UUIDv4 Primary Keys on a Clustered B-Tree"),
          severity: "perf",
          lang: "csharp",
          incorrectCode: `// Random v4 UUIDs hit random leaf pages -> 50% fill, constant mid-page splits!
Guid id = Guid.NewGuid(); // Completely random across entire keyspace`,
          errorOutput: `Cache miss storm + 2x index bloat + massive full-page Write Amplification!`,
          correctCode: `// .NET 9+ monotonic UUIDv7 (or BIGSERIAL) hits right-only append fastpath!
Guid id = Guid.CreateVersion7(); // Time-ordered -> rightmost leaf fastpath!`,
          explanation: t(
            "র‍্যান্ডম কী পুরো B-Tree-জুড়ে ছড়িয়ে পড়ে বাফার পুল ক্যাশ নষ্ট করে এবং অজস্র পেজ স্প্লিট ঘটায়। টাইম-অর্ডার্ড `UUIDv7` বা সিকোয়েনশিয়াল কী Right-Only Append Fastpath চালু রাখে।",
            "Random keys thrash the buffer pool and split interior leaves down to ~50% occupancy. Time-ordered `UUIDv7` or monotonic keys unlock rightmost-leaf fastpath appends.",
          ),
        },
        {
          title: t("ফাঁদ ২: স্টোরেজ ইঞ্জিনে স্ট্রাক্ট সরাসরি ডিস্কে লেখা (Endianness + Padding)", "Trap 2: Writing Raw Unpacked Structs Directly to Disk"),
          severity: "crash",
          lang: "c",
          incorrectCode: `typedef struct { uint8_t kind; uint32_t page_id; } BadHdr; // 3 hidden pad bytes!
fwrite(&hdr, sizeof(BadHdr), 1, fp); // Uninitialized padding + host endianness!`,
          errorOutput: `File corrupt when opened on different compiler/arch; Valgrind uninit-write warning!`,
          correctCode: `uint8_t buf[5];
buf[0] = kind;
buf[1] = (uint8_t)(page_id & 0xFF);
buf[2] = (uint8_t)((page_id >> 8) & 0xFF);
buf[3] = (uint8_t)((page_id >> 16) & 0xFF);
buf[4] = (uint8_t)((page_id >> 24) & 0xFF);`,
          explanation: t(
            "Database Internals Ch 3 (p. 110): অন-ডিস্ক ফরম্যাট সবসময় explicit byte order ও ফিক্সড অফসেটে লিখতে হয়, কম্পাইলারের স্ট্রাক্ট প্যাডিংয়ের ওপর ভরসা করা যাবে না।",
            "Database Internals Ch 3 (p. 110): Always serialize on-disk headers with explicit byte offsets and endianness rather than raw struct dumps.",
          ),
        },
        {
          title: t("ফাঁদ ৩: গার্বেজ জমে থাকা পেজ ডিফ্র্যাগমেন্ট না করেই স্প্লিট করা", "Trap 3: Splitting Fragmented Pages Without Compaction"),
          severity: "perf",
          lang: "rust",
          incorrectCode: `if page.contiguous_free() < needed {
    split_btree_node(page); // Splits a page that is 70% dead garbage!
}`,
          errorOutput: `Index bloats endlessly with mostly-empty pages despite deletes!`,
          correctCode: `if page.contiguous_free() < needed {
    if page.total_free_with_garbage() >= needed {
        page.defragment_in_place(); // Reclaim dead cells first!
    } else {
        split_btree_node(page);
    }
}`,
          explanation: t(
            "ডিলিট বা আপডেটের পর পেজে অনেক গার্বেজ জমে। স্প্লিটের আগে `defragment_in_place()` চালালে অপ্রয়োজনীয় পেজ অ্যালোকেশন ও ইনডেক্স ব্লোট এড়ানো যায়।",
            "Reclaiming dead cells via in-place page defragmentation before splitting prevents unnecessary page allocations and index bloat.",
          ),
        },
      ],
      advancedDive: {
        heading: t("ডিপ ডাইভ: Bottom-Up Bulk Loading ও পেজ-লেভেল কম্প্রেশন ট্রেডঅফ", "Deep Dive: Bottom-Up Bulk Loading & Page-Level Compression"),
        intro: t(
          "ডেটা যদি আগে থেকেই সর্টেড থাকে (যেমন ইনডেক্স রিবিল্ড বা ডেটা মাইগ্রেশন), তবে একটা-একটা ইনসার্ট না করে B-Tree-কে অবিশ্বাস্য গতিতে বানানো যায়।",
          "When input data is presorted (e.g., index creation or rebuilds), bottom-up bulk loading builds B-Trees dramatically faster with near-100% fill.",
        ),
        blocks: [
          {
            title: t("Bottom-Up Bulk Loading (Database Internals Ch 4, p. 131)", "Bottom-Up Bulk Loading (Ch 4, p. 131)"),
            body: t(
              "সর্টেড কী-গুলোকে সরাসরি পেজ-বাই-পেজ লিফ নোডে ভর্তি করে প্রতিটি লিফের প্রথম কী প্যারেন্টে পাঠিয়ে নিচ থেকে ওপরে ট্রি তৈরি করা হয়। এতে কোনো মিড-পেজ স্প্লিট বা রিব্যালেন্সিং লাগে না, আর ইমিউটেবল B-Tree-তে পেজগুলো ~১০০% পূর্ণ থাকে!",
              "Presorted keys are packed page-wise into leaves, propagating each leaf's first key upward level by level—eliminating splits and achieving near-100% occupancy for read-heavy or immutable B-Trees.",
            ),
          },
          {
            title: t("পেজ কম্প্রেশন ও ব্লক প্যাডিং (Snappy, LZ4, zLib)", "Page Compression & Disk Block Padding (Snappy, LZ4, zLib)"),
            body: t(
              "পুরো ফাইল একসাথে কম্প্রেস করলে একটি পেজ পড়তে পুরো ফাইল ডিকম্প্রেস করতে হয় — তাই ডাটাবেস **page-wise** বা **column-wise** কম্প্রেশন (LZ4, Snappy, zLib) করে। তবে কম্প্রেসড পেজের সাইজ ডিস্ক ব্লকের (4 KB) চেয়ে ছোট হলে বা দুটি ব্লক জুড়ে ছড়ালে অতিরিক্ত ব্লক রিড হতে পারে (Database Internals Ch 4 Fig 4-10)।",
              "Whole-file compression breaks random page access, so engines compress **page-wise** or **column-wise** with LZ4/Snappy/zLib—trading CPU cycles against I/O while watching 4 KiB disk-block alignment (Database Internals Fig 4-10).",
            ),
          },
        ],
        checklist: [
          t("OLTP প্রাইমারি কী কি মনোটোনিক (`BIGSERIAL`/`UUIDv7`) যাতে Right-Only Append Fastpath কাজ করে?", "Are OLTP primary keys monotonic (`BIGSERIAL`/`UUIDv7`) to benefit from right-only append fastpaths?"),
          t("হাই-আপডেট টেবিলে কি `VACUUM`/ডিফ্র্যাগমেন্টেশন ও `FILLFACTOR` মনিটর করা হচ্ছে?", "Are `VACUUM`/compaction and `FILLFACTOR` monitored on update-heavy B-Tree tables?"),
          t("অন-ডিস্ক পেজ হেডারে কি Magic Number ও CRC32 চেকসাম দিয়ে সাইলেন্ট বিট-রট ধরা হচ্ছে?", "Do on-disk page headers validate magic numbers and CRC32 checksums against silent bit-rot?"),
        ],
      },
      practicePrompt: {
        title: t("প্র্যাকটিস চ্যালেঞ্জ: Slotted Page Defragmentation (Compaction)", "Practice Challenge: Implement Slotted Page Defragmentation"),
        prompt: t(
          "ধরো একটি Slotted Page-এ কয়েকটি স্লট ডিলিট করে `0` (nullified) করা হয়েছে, ফলে পেজে গার্বেজ জমেছে। একটি `defragment()` ফাংশনের লজিক লেখো যা শুধু লাইভ স্লটগুলোকে একটি অস্থায়ী 4096-বাইট বাফারে পেজের শেষ দিক থেকে নতুন করে কপি করে `upper` ও স্লট অফসেট আপডেট করবে।",
          "Suppose several slots in a Slotted Page were deleted (marked `0`), leaving scattered garbage. Write a `defragment()` routine that copies only live cells into a temporary 4096-byte page from the end backward, updating `upper` and every live slot offset.",
        ),
        hint: t(
          "নতুন বাফারে `new_upper = 4096` দিয়ে শুরু করো; প্রতিটি লাইভ স্লট `i`-এর জন্য সেলটি `new_upper - cell_len`-এ কপি করে `new_slots[i] = new_upper` বসাও, তারপর মূল পেজে কপি ব্যাক করো।",
          "Start with `new_upper = 4096` in a temp buffer; for each live slot `i`, copy its cell to `new_upper - cell_len`, record `new_slots[i] = new_upper`, then copy the compacted buffer back.",
        ),
        lang: "rust",
        sampleSolution: `fn defragment_cells(live_cells: &[&[u8]], page_size: usize) -> (Vec<u16>, usize) {
    let mut new_upper = page_size;
    let mut new_offsets = Vec::with_capacity(live_cells.len());
    for cell in live_cells {
        new_upper -= cell.len();
        new_offsets.push(new_upper as u16);
    }
    (new_offsets, new_upper) // All dead garbage bytes are now reclaimed below new_upper!
}`,
      },
      nextBridge: {
        text: t(
          "পেজ আর B-Tree স্প্লিট কীভাবে কাজ করে তা তো শিখলে — কিন্তু স্প্লিটের ঠিক মাঝখানেই যদি পাওয়ার চলে যায় (power crash)? ডেটাবেস কীভাবে Write-Ahead Log (WAL), ARIES Recovery আর LSM Compaction দিয়ে এক বাইটও ডেটা হারায় না, চলো পরের অধ্যায়ে দেখি!",
          "You now understand on-disk pages and B-Tree splits — but what if power dies halfway through a split? Next, discover how Write-Ahead Logging (WAL), ARIES Recovery, and LSM Compaction guarantee zero data loss!",
        ),
        nextSlug: "db-wal-recovery-aries-compaction",
        nextTitle: t("WAL, ARIES Crash Recovery ও LSM-Tree Compaction", "WAL, ARIES Crash Recovery & LSM-Tree Compaction"),
      },
    },
  },
];
