import type { BiText, LessonData } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

const cOnlyNote = t(
  "এই লেসনটি C/OS-কেন্দ্রিক (`c-only` মোডে এই ট্যাব লুকানো থাকে)।",
  "This lesson is C/OS-focused (this tab is hidden under `c-only` mode).",
);

const rustStub = (topic: string) => ({
  code: `// ${topic}: see the C tab for the runnable simulator.\nfn main() {\n    println!("Switch to the C tab.");\n}`,
  note: cOnlyNote,
  runCmd: "rustc note.rs && ./note",
});

const csharpStub = (topic: string) => ({
  code: `// ${topic}: see the C tab for the runnable simulator.\nConsole.WriteLine("Switch to the C tab.");`,
  note: cOnlyNote,
  runCmd: "dotnet run",
});

export const OS_TIER1_LESSONS: LessonData[] = [
  // =========================================================================
  // LESSON 105: CPU Scheduling Basics (OSTEP Ch. 7)
  // =========================================================================
  {
    slug: "ostep-cpu-scheduling-basics",
    stageId: 2,
    order: 105,
    osCurriculumTier: 1,
    codeMode: "tri-lang",
    title: t(
      "CPU Scheduling নীতি: FIFO, SJF, STCF ও Round Robin",
      "CPU Scheduling Policies: FIFO, SJF, STCF & Round Robin",
    ),
    shortTitle: t("CPU Scheduling Basics", "CPU Scheduling Basics"),
    summary: t(
      "একটি CPU-তে অনেকগুলো প্রসেস দাঁড়িয়ে থাকলে OS কাকে আগে চালাবে? FIFO-র Convoy Effect, SJF/STCF-এর Turnaround দক্ষতা, Round Robin-এর Response Time জাদু, I/O ওভারল্যাপ এবং কেন 'No More Oracle' বাস্তব OS-এর আসল চ্যালেঞ্জ (নোট: লোকাল OSTEP ফোল্ডারে Ch. 8 MLFQ PDF নেই, তাই আমরা কেবল `07_cpu-sched.pdf`-এর যাচাইকৃত বিষয় ও পৃষ্ঠাই উল্লেখ করেছি)।",
      "When multiple processes wait for one CPU, who runs next? Explore FIFO's convoy effect, SJF/STCF turnaround optimality, Round Robin response time, I/O overlap, and the 'No More Oracle' reality (Note: Ch. 8 MLFQ PDF is not included in the local OSTEP folder, so citations strictly reference `07_cpu-sched.pdf`).",
    ),
    readMinutes: 22,
    difficulty: "Intermediate",
    prerequisites: ["ostep-limited-direct-execution"],
    whyItMatters: t(
      "ল্যাপটপে গান শোনার সময় টাইপ করতে গেলে কেন কীবোর্ড আটকে যায় না, আর ব্যাচ সার্ভারে ছোট রিকোয়েস্ট কেন বড় রিপোর্ট জবের পেছনে আটকে পড়ে P99 ল্যাটেন্সি উড়িয়ে দেয় — সবকিছুর পেছনে এই শিডিউলিং ট্রেড-অফ। থ্রেড পুল, রিকোয়েস্ট কিউ বা Kubernetes CPU throttling ডিজাইন করতে গেলেও একই FIFO বনাম SJF বনাম Round Robin গণিত কাজে লাগে!",
      "Every time you type smoothly while a background build compiles, or watch a quick API request stall behind a heavy report query, you are seeing CPU scheduling math in action. The exact same FIFO vs SJF vs Round Robin trade-offs govern OS run queues, thread pools, and backend request schedulers.",
    ),
    mentalModel: {
      heading: t(
        "একটা সুপারশপের ক্যাশ কাউন্টার: কার জন্য লাইনটা সাজাবে?",
        "A Single Supermarket Checkout Lane: Who Should Go First?",
      ),
      paragraphs: [
        t(
          "ভাবো একটি দোকানে মাত্র একজন ক্যাশিয়ার (CPU), আর সামনে ৩ জন ক্রেতা দাঁড়িয়ে: একজন পুরো মাসের বাজারভর্তি ৩টা ট্রলি (`A = 100s`) নিয়ে এসেছে, আর তার ঠিক পেছনে দুজন কেবল ১টা পানির বোতল (`B = 10s`, `C = 10s`) হাতে দাঁড়িয়ে! **FIFO** মানে যে আগে এসেছে সে আগে যাবে—ফলে পানির বোতলওয়ালা দুজন ১০০ সেকেন্ড ধরে অযথা দাঁড়িয়ে থাকবে। এটাই কুখ্যাত **Convoy Effect** (OSTEP Ch. 7.3, p. 3)!",
          "Picture one cashier (CPU) and three shoppers: Job `A` arrives first with three overflowing carts (`100s`), followed right behind by `B` (`10s`) and `C` (`10s`) each holding a single water bottle. **FIFO** serves `A` completely first, forcing both tiny jobs to rot in line for 100 seconds—the classic **Convoy Effect** (OSTEP Ch. 7.3, p. 3).",
        ),
        t(
          "তাহলে '১০-আইটেম বা কম' এক্সপ্রেস লেনের মতো **SJF (Shortest Job First)** চালিয়ে ছোট কাজ আগে শেষ করো! গড় অপেক্ষা নাটকীয়ভাবে কমে `110s` থেকে `50s` হয়ে যায়। কিন্তু `A` শুরু হওয়ার পর `B` ও `C` দেরিতে পৌঁছালে নন-প্রিম্পটিভ SJF আবার আটকে যায়—তখন দরকার **STCF (Shortest Time-to-Completion First)** যা চলমান `A`-কে মাঝপথে থামিয়ে (preempt করে) ছোট কাজগুলো আগে বের করে দেয়!",
          "Express checkout lanes apply **SJF (Shortest Job First)**: finish tiny jobs first and average turnaround plunges from `110s` to `50s`. When short jobs arrive *late*, non-preemptive SJF stalls again—so **STCF (Shortest Time-to-Completion First)** preempts the long job to run whichever job has the least time left.",
        ),
        t(
          "কিন্তু টার্মিনালে বসে টাইপ করার সময় আমরা শুধু কাজ শেষ হওয়ার সময় (**Turnaround Time**) দেখি না—প্রথম সাড়াটা কত দ্রুত পেলাম (**Response Time**) সেটাও জরুরি! **Round Robin (RR)** সবাইকে ছোট একটি **time slice (quantum)** দেয়; ফলে প্রত্যেকেই মুহূর্তে প্রথম সাড়া পায়, কিন্তু কাজগুলো টুকরো টুকরো হওয়ায় শেষ হতে দেরি হয়। আর I/O করলে OS প্রতিটি CPU বার্স্টকে আলাদা ছোট জব ধরে অন্য কাজের সাথে ওভারল্যাপ করায় যাতে CPU অলস না বসে থাকে।",
          "Interactive users care about **Response Time** (`T_firstrun - T_arrival`), not just **Turnaround Time** (`T_completion - T_arrival`). **Round Robin (RR)** slices the CPU into short **quantums**, delivering crisp interactivity while stretching total turnaround. When jobs issue I/O, treating each CPU burst as its own sub-job overlaps CPU and disk work for far higher utilization.",
        ),
      ],
      analogy: {
        bn: "STCF হলো সেরা ডেলিভারি ম্যানেজার যে ছোট পার্সেল দ্রুত বের করে গড় ডেলিভারি সময় কমায়; আর Round Robin হলো ন্যায়পরায়ণ হোস্ট যে প্রতিটা অতিথিকে প্রতি সেকেন্ডে একটু করে খোঁজ নেয়—কিন্তু তাতে সবার রান্না শেষ হতে একটু বেশি সময় লাগে!",
        en: "STCF maximizes throughput efficiency by clearing quick errands first; Round Robin maximizes responsiveness by checking in with every guest every slice—at the cost of taking longer to finish each full meal.",
      },
    },
    predictPuzzle: {
      prompt: t(
        "তিনটি জব `A, B, C` একই সময়ে (`t = 0`) এলো, প্রত্যেকের CPU বার্স্ট `5s`। Round Robin-এ `quantum = 1s` বনাম SJF-এ গড় **Turnaround Time** এবং গড় **Response Time** কে বেশি ভালো করবে?",
        "Three equal jobs `A, B, C` arrive at `t = 0`, each needing `5s` of CPU. Comparing Round Robin (`quantum = 1s`) vs SJF, which wins on average **Response Time** and which wins on average **Turnaround Time**?",
      ),
      answer: t(
        "**Response Time**-এ Round Robin জিতবে (`(0+1+2)/3 = 1s` বনাম SJF-এর `(0+5+10)/3 = 5s`)। কিন্তু **Turnaround Time**-এ SJF অনেক ভালো (`(5+10+15)/3 = 10s` বনাম RR-এর `(13+14+15)/3 = 14s`)! কারণ RR প্রতিটি কাজকে টেনে লম্বা করে (OSTEP Ch. 7.7, p. 8)।",
        "Round Robin crushes **Response Time** (`(0+1+2)/3 = 1s` vs SJF's `(0+5+10)/3 = 5s`), while SJF crushes **Turnaround Time** (`(5+10+15)/3 = 10s` vs RR's `(13+14+15)/3 = 14s`) because RR stretches every job out (OSTEP Ch. 7.7, p. 8).",
      ),
    },
    visualizerId: "cpu-scheduler",
    visualizerIntro: t(
      "নিচের ইন্টারেক্টিভ Gantt Chart-এ **Convoy Effect [A:24, B:3, C:3]** এবং **Short Job Arrival** প্রিসেট চালিয়ে দেখো—`FIFO`, `SJF`, `STCF`, ও `Round Robin` (Quantum স্লাইডার সরিয়ে) কীভাবে Turnaround ও Response Time বদলে দেয়!",
      "Load the **Convoy Effect** or **Short Job Arrival** presets in the Gantt Chart below, drag the Round Robin quantum slider, and watch Turnaround Time vs Response Time flip across all four algorithms!",
    ),
    codeExample: {
      title: t(
        "মিনি CPU Scheduler সিমুলেটর (FIFO, SJF, STCF, Round Robin)",
        "Mini CPU Scheduler Simulator (FIFO, SJF, STCF, Round Robin)",
      ),
      description: t(
        "একই ওয়ার্কলোড `A:100@0, B:10@10, C:10@10`-এর ওপর চারটি নীতির গড় Turnaround ও Response Time হিসাব করো।",
        "Compute average Turnaround and Response Time on the OSTEP Ch. 7 workload `A:100@0, B:10@10, C:10@10` across all three languages.",
      ),
      c: {
        code: `#include <stdio.h>
#include <limits.h>

typedef struct { const char *name; int arrival, burst; } Job;

static void print_metrics(const char *label, const Job *j, int n,
                          const int *first, const int *done) {
    double sum_t = 0.0, sum_r = 0.0;
    for (int i = 0; i < n; i++) {
        sum_t += done[i] - j[i].arrival;
        sum_r += first[i] - j[i].arrival;
    }
    printf("%-12s | Avg Turnaround: %6.2f | Avg Response: %5.2f\\n",
           label, sum_t / n, sum_r / n);
}

static void run_fifo(const Job *j, int n) {
    int t = 0, first[8], done[8];
    for (int i = 0; i < n; i++) {
        if (t < j[i].arrival) t = j[i].arrival;
        first[i] = t;
        t += j[i].burst;
        done[i] = t;
    }
    print_metrics("FIFO", j, n, first, done);
}

static void run_stcf(const Job *j, int n) {
    int rem[8], first[8], done[8], left = n, t = 0;
    for (int i = 0; i < n; i++) { rem[i] = j[i].burst; first[i] = -1; }
    while (left > 0) {
        int pick = -1, best = INT_MAX;
        for (int i = 0; i < n; i++) {
            if (j[i].arrival <= t && rem[i] > 0 && rem[i] < best) {
                best = rem[i]; pick = i;
            }
        }
        if (pick == -1) { t++; continue; }
        if (first[pick] == -1) first[pick] = t;
        rem[pick]--; t++;
        if (rem[pick] == 0) { done[pick] = t; left--; }
    }
    print_metrics("STCF", j, n, first, done);
}

static void run_rr(const Job *j, int n, int quantum) {
    int rem[8], first[8], done[8], inq[8] = {0}, q[64], qh = 0, qt = 0;
    int left = n, t = 0;
    for (int i = 0; i < n; i++) { rem[i] = j[i].burst; first[i] = -1; }
    while (left > 0) {
        for (int i = 0; i < n; i++)
            if (!inq[i] && j[i].arrival <= t && rem[i] > 0) { q[qt++] = i; inq[i] = 1; }
        if (qh == qt) { t++; continue; }
        int id = q[qh++];
        if (first[id] == -1) first[id] = t;
        int slice = rem[id] < quantum ? rem[id] : quantum;
        rem[id] -= slice;
        t += slice;
        for (int i = 0; i < n; i++)
            if (!inq[i] && j[i].arrival <= t && rem[i] > 0) { q[qt++] = i; inq[i] = 1; }
        if (rem[id] > 0) q[qt++] = id;
        else { done[id] = t; left--; }
    }
    print_metrics("RR (q=5)", j, n, first, done);
}

int main(void) {
    Job jobs[] = { {"A", 0, 100}, {"B", 10, 10}, {"C", 10, 10} };
    run_fifo(jobs, 3);
    run_stcf(jobs, 3);
    run_rr(jobs, 3, 5);
    return 0;
}`,
        note: {
          bn: "FIFO-তে গড় Turnaround `103.33` কিন্তু STCF-এ ঠিক `50.00` — অর্ধেকেরও কম! অন্যদিকে RR (`q=5`) `A`-কে ১০০-এর বদলে মাঝে মাঝে সুযোগ দিয়ে Response Time অনেক নিচে নামিয়ে আনে (OSTEP Ch. 7.4–7.7)।",
          en: "FIFO hits `103.33` avg turnaround while STCF drops straight to `50.00`. Notice also that RR enqueues newly arrived jobs *before* re-queuing the preempted job!",
        },
        runCmd: "gcc -O2 -Wall sched_sim.c -o sched_sim && ./sched_sim",
      },
      rust: {
        code: `#[derive(Clone)]
struct Job { arrival: i32, burst: i32 }

fn run_stcf(jobs: &[Job]) -> (f64, f64) {
    let n = jobs.len();
    let mut rem: Vec<i32> = jobs.iter().map(|j| j.burst).collect();
    let mut first = vec![-1; n];
    let mut done = vec![0; n];
    let (mut t, mut left) = (0, n);
    while left > 0 {
        let pick = (0..n)
            .filter(|&i| jobs[i].arrival <= t && rem[i] > 0)
            .min_by_key(|&i| rem[i]);
        match pick {
            None => t += 1,
            Some(i) => {
                if first[i] == -1 { first[i] = t; }
                rem[i] -= 1;
                t += 1;
                if rem[i] == 0 { done[i] = t; left -= 1; }
            }
        }
    }
    let avg_turn: f64 = (0..n).map(|i| (done[i] - jobs[i].arrival) as f64).sum::<f64>() / n as f64;
    let avg_resp: f64 = (0..n).map(|i| (first[i] - jobs[i].arrival) as f64).sum::<f64>() / n as f64;
    (avg_turn, avg_resp)
}

fn main() {
    let jobs = vec![Job { arrival: 0, burst: 100 }, Job { arrival: 10, burst: 10 }, Job { arrival: 10, burst: 10 }];
    let (turn, resp) = run_stcf(&jobs);
    println!("STCF | Avg Turnaround: {turn:.2} | Avg Response: {resp:.2}");
}`,
        note: {
          bn: "Rust-এর `.filter(...).min_by_key(...)` একেবারে পরিষ্কারভাবে STCF-এর মূল নিয়মটাই প্রকাশ করে—যে প্রস্তুত জবটির বাকি সময় সবচেয়ে কম, তাকেই বেছে নাও।",
          en: "Rust's `.filter(...).min_by_key(...)` reads directly like the textbook definition of STCF: pick the ready job with the smallest remaining time.",
        },
        runCmd: "rustc -O sched_sim.rs -o sched_sim && ./sched_sim",
      },
      csharp: {
        code: `using System;
using System.Collections.Generic;

record Job(string Name, int Arrival, int Burst);

static (double Turn, double Resp) RunRoundRobin(Job[] jobs, int quantum)
{
    int n = jobs.Length, t = 0, left = n;
    int[] rem = Array.ConvertAll(jobs, j => j.Burst);
    int[] first = new int[n]; Array.Fill(first, -1);
    int[] done = new int[n];
    bool[] queued = new bool[n];
    var q = new Queue<int>();

    while (left > 0)
    {
        for (int i = 0; i < n; i++)
            if (!queued[i] && jobs[i].Arrival <= t && rem[i] > 0) { q.Enqueue(i); queued[i] = true; }
        if (q.Count == 0) { t++; continue; }

        int id = q.Dequeue();
        if (first[id] == -1) first[id] = t;
        int slice = Math.Min(rem[id], quantum);
        rem[id] -= slice;
        t += slice;

        for (int i = 0; i < n; i++)
            if (!queued[i] && jobs[i].Arrival <= t && rem[i] > 0) { q.Enqueue(i); queued[i] = true; }
        if (rem[id] > 0) q.Enqueue(id);
        else { done[id] = t; left--; }
    }

    double sumT = 0, sumR = 0;
    for (int i = 0; i < n; i++) { sumT += done[i] - jobs[i].Arrival; sumR += first[i] - jobs[i].Arrival; }
    return (sumT / n, sumR / n);
}

var jobs = new[] { new Job("A", 0, 100), new Job("B", 10, 10), new Job("C", 10, 10) };
var (turn, resp) = RunRoundRobin(jobs, 5);
Console.WriteLine($"RR(q=5) | Avg Turnaround: {turn:F2} | Avg Response: {resp:F2}");`,
        note: {
          bn: "C#-এর `Queue<int>` ও `record` দিয়ে মাত্র ২৫ লাইনেই Round Robin সিমুলেট করা যায়—মনে রেখো, প্রিম্পট হওয়া জবটিকে কিউর শেষে ফেরত পাঠানোর *আগে* নতুন আসা জবগুলো কিউতে ঢোকাতে হয়।",
          en: "Notice how `Queue<int>` models the ready queue cleanly—always enqueue new arrivals at timestamp `t` *before* pushing the preempted job back to the tail.",
        },
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: { bn: "Convoy Effect (FIFO ও Late-Arrival SJF)", en: "Convoy Effect (FIFO & Non-Preemptive SJF)" },
        detail: {
          bn: "বড় একটি CPU-বাউন্ড কাজ সামনে পড়ে গেলে পেছনের ছোট কাজগুলোর Turnaround আকাশচুম্বী হয়ে যায়; প্রিম্পশন (`STCF` বা `RR`) এই জট ভাঙে।",
          en: "A single heavyweight job ahead of short tasks destroys average turnaround; preemption (STCF or RR) breaks the convoy.",
        },
      },
      {
        title: { bn: "Turnaround বনাম Response ট্রেড-অফ", en: "Turnaround vs Response Trade-Off" },
        detail: {
          bn: "SJF/STCF Turnaround কমায় কিন্তু Response খারাপ করে (অন্যায্য); Round Robin Response ভালো করে কিন্তু Turnaround খারাপ করে (ন্যায্য)।",
          en: "SJF/STCF optimize turnaround at the expense of response time; RR optimizes fairness/response at the expense of turnaround.",
        },
      },
      {
        title: { bn: "Amortization ও Context-Switch খরচ", en: "Amortizing Context-Switch Overhead" },
        detail: {
          bn: "টাইম স্লাইস খুব ছোট হলে রেজিস্টার সেভ করার পাশাপাশি CPU ক্যাশ, TLB ও branch predictor ফ্লাশ হয়ে প্রচুর সময় নষ্ট হয়।",
          en: "Too tiny a quantum lets context switching—including L1/L2 cache, TLB, and branch-predictor cold misses—dominate execution time.",
        },
      },
      {
        title: { bn: "I/O ওভারল্যাপ ও 'No More Oracle'", en: "I/O Overlap & 'No More Oracle'" },
        detail: {
          bn: "প্রতিটি CPU বার্স্টকে আলাদা জব ধরলে I/O চলাকালীন অন্য প্রসেস CPU ব্যবহার করে। কিন্তু বাস্তব OS ভবিষ্যতের রানটাইম জানে না—সেখানেই MLFQ-র মতো অনুমানভিত্তিক নীতি দরকার।",
          en: "Treating each CPU burst as a sub-job overlaps I/O with computation. Real OSes lack an oracle for future run-times, motivating history-based policies.",
        },
      },
    ],
    tradeoffs: [
      {
        label: t("Average Turnaround", "Average Turnaround"),
        c: t("সিমুলেটরে STCF প্রমাণিতভাবে সেরা (যদি রানটাইম জানা থাকে)", "STCF is provably optimal in turnaround (with known runtimes)"),
        rust: t("একই নীতি: ছোট বাকি-সময়ের টাস্ক আগে শেষ করো", "Same policy: finish shortest remaining task first"),
        csharp: t("একই নীতি: ThreadPool কিউতে ছোট কাজ আটকালে tail latency বাড়ে", "Same policy: long sync work on ThreadPool starves short tasks"),
      },
      {
        label: t("Interactive Response", "Interactive Response"),
        c: t("OS টাইমার ইন্টারাপ্ট + RR টাইম-স্লাইস দিয়ে দ্রুত সাড়া", "OS timer interrupts + RR time-slicing keep response low"),
        rust: t("Tokio কপারেটিভ টাস্ক পোলিংয়ে `.await` পয়েন্টে yield", "Async runtimes like Tokio yield cooperatively at `.await`"),
        csharp: t("`async/await` + work-stealing ThreadPool", "`async/await` + work-stealing .NET ThreadPool"),
      },
      {
        label: t("Context-Switch Cost", "Context-Switch Cost"),
        c: t("প্রসেস সুইচে TLB/ক্যাশ ফ্লাশ সবচেয়ে ব্যয়বহুল", "Process switch pays TLB/cache/branch-predictor flushes"),
        rust: t("ইউজার-স্পেস async টাস্কে OS প্রসেস সুইচের চেয়ে বহুগুণ সস্তা", "Userspace task poll avoids kernel context-switch overhead"),
        csharp: t("`Task` continuation সাধারণত OS থ্রেড সুইচ ছাড়াই চলে", "Pooled `Task` continuations avoid heavy OS thread churn"),
      },
    ],
    quiz: [
      {
        id: "os-sched-q1",
        question: t(
          "Job `A = 100s`, `B = 10s`, `C = 10s` সবাই `t = 0`-তে এলো। FIFO-তে গড় Turnaround Time কত?",
          "Jobs `A = 100s`, `B = 10s`, `C = 10s` all arrive at `t = 0`. What is the average Turnaround Time under FIFO?",
        ),
        options: [
          t("50 সেকেন্ড", "50 seconds"),
          t("110 সেকেন্ড (`(100 + 110 + 120) / 3`)", "110 seconds (`(100 + 110 + 120) / 3`)"),
          t("40 সেকেন্ড", "40 seconds"),
          t("103.33 সেকেন্ড", "103.33 seconds"),
        ],
        correctIndex: 1,
        explanation: t(
          "FIFO-তে `A` শেষ হয় `100`-এ, `B` `110`-এ, আর `C` `120`-এ — গড় `(100 + 110 + 120) / 3 = 110s`। এটাই Convoy Effect (OSTEP Ch. 7.3, p. 3)।",
          "`A` finishes at 100, `B` at 110, `C` at 120 -> average `110s`. Running `B, C, A` (SJF) cuts this to `50s`!",
        ),
      },
      {
        id: "os-sched-q2",
        question: t(
          "Job `A = 100s` এলো `t = 0`-তে, আর `B = 10s`, `C = 10s` এলো `t = 10`-এ। কেন নন-প্রিম্পটিভ SJF এখানে ব্যর্থ হয় এবং STCF জেতে?",
          "Job `A = 100s` arrives at `t = 0`; `B = 10s` and `C = 10s` arrive at `t = 10`. Why does non-preemptive SJF struggle while STCF wins?",
        ),
        options: [
          t("SJF চলমান `A`-কে থামাতে পারে না বলে `B` ও `C` অপেক্ষা করে (`103.33s`); STCF `A`-কে প্রিম্পট করে `B, C` শেষ করে (`50s`)", "SJF cannot preempt running `A` (`103.33s` avg); STCF preempts `A` to run `B, C` immediately (`50s` avg)"),
          t("STCF কখনোই `A` চালায় না", "STCF deletes job `A` completely"),
          t("SJF সবসময় `C`-কে সবার আগে চালায়", "SJF always runs `C` first"),
          t("দুটোর উত্তরই হুবহু সমান", "Both produce identical schedules"),
        ],
        correctIndex: 0,
        explanation: t(
          "STCF (Preemptive SJF)-এ `t = 10`-এ `A`-এর বাকি `90s`, কিন্তু `B, C`-এর মাত্র `10s`; তাই প্রিম্পট করে গড় Turnaround `((120-0)+(20-10)+(30-10))/3 = 50s` (OSTEP Ch. 7.5, p. 6)।",
          "At `t = 10`, `A` has `90s` remaining vs `10s` for `B` and `C`. Preempting `A` drops average turnaround from `103.33s` to `50s`.",
        ),
      },
      {
        id: "os-sched-q3",
        question: t(
          "Round Robin-এ টাইম স্লাইস (quantum) যদি `10 ms` হয় এবং প্রতিটি context switch-এ `1 ms` লাগে, তবে কত শতাংশ CPU সময় শুধু সুইচিংয়েই নষ্ট হবে?",
          "If Round Robin uses a `10 ms` time slice and each context switch costs `1 ms`, roughly what percentage of CPU time is wasted on switching?",
        ),
        options: [
          t("প্রায় ১%", "About 1%"),
          t("প্রায় ১০% (আর `100 ms` স্লাইসে <১%!)", "About 10% (dropping below 1% with a `100 ms` slice!)"),
          t("প্রায় ৫০%", "About 50%"),
          t("০% — context switch ফ্রি", "0% — context switches are free"),
        ],
        correctIndex: 1,
        explanation: t(
          "OSTEP Ch. 7.7 (p. 8)-এর Amortization টিপ অনুযায়ী `1 / 10 ≈ 10%` সময় নষ্ট হয়; স্লাইস `100 ms` করলে ওভারহেড `<1%`-এ নেমে আসে—তবে Response Time একটু ধীর হয়।",
          "Per OSTEP Ch. 7.7 (p. 8), `1 ms / 10 ms ≈ 10%` overhead. Raising the slice to `100 ms` amortizes switching below 1%, trading off responsiveness.",
        ),
      },
      {
        id: "os-sched-q4",
        question: t(
          "একটি I/O-বাউন্ড জব `A` (প্রতি `10 ms` CPU ব্যবহার করে `10 ms` ডিস্ক I/O করে) ও CPU-বাউন্ড জব `B` (`50 ms`) একসাথে থাকলে STCF কীভাবে সর্বোচ্চ ইউটিলাইজেশন পায়?",
          "When interactive job `A` alternates `10 ms` CPU / `10 ms` disk I/O alongside CPU-bound job `B` (`50 ms`), how does STCF keep the CPU busy?",
        ),
        options: [
          t("`A`-এর I/O শেষ না হওয়া পর্যন্ত CPU বন্ধ রাখে", "Halts the CPU until `A`'s disk I/O finishes"),
          t("`A`-এর প্রতিটি `10 ms` CPU বার্স্টকে আলাদা ছোট জব ধরে চালায় ও I/O অপেক্ষার সময় `B`-কে চালায় (overlap)", "Treats each `10 ms` CPU burst of `A` as a short independent sub-job and runs `B` during `A`'s I/O"),
          t("`B`-কে আগে শেষ করে তারপর `A` শুরু করে", "Runs all of `B` before starting `A`"),
          t("ডিস্ক I/O বাতিল করে দেয়", "Cancels `A`'s disk I/O"),
        ],
        correctIndex: 1,
        explanation: t(
          "এভাবে CPU ও Disk একসাথে (overlap হয়ে) কাজ করে; `A`-ও দ্রুত রেসপন্স পায় এবং CPU অলস বসে থাকে না (OSTEP Ch. 7.8, pp. 9–10)।",
          "Overlapping `A`'s I/O waits with `B`'s CPU execution keeps both CPU and disk utilized while giving interactive `A` snappy service.",
        ),
      },
      {
        id: "os-sched-q5",
        question: t(
          "SJF এবং STCF-এর সবচেয়ে বড় অবাস্তব অনুমান ('No More Oracle' — OSTEP Ch. 7.9) কোনটি?",
          "Which assumption behind SJF and STCF is explicitly called the worst/most unrealistic ('No More Oracle', OSTEP Ch. 7.9)?",
        ),
        options: [
          t("কম্পিউটারে RAM আছে", "That the machine has RAM"),
          t("শিডিউলার প্রতিটি জবের মোট রানটাইম আগে থেকেই নিখুঁতভাবে জানে", "That the scheduler knows the exact run-time of every job in advance"),
          t("জবগুলো শেষ পর্যন্ত টার্মিনেট করে", "That jobs eventually terminate"),
          t("CPU টাইমার ইন্টারাপ্ট সাপোর্ট করে", "That CPUs support timer interrupts"),
        ],
        correctIndex: 1,
        explanation: t(
          "একটি সাধারণ OS কখনোই ভবিষ্যৎ জানে না; তাই পরের ধাপে অতীতের আচরণ দেখে ভবিষ্যৎ অনুমান করার কৌশল (যেমন MLFQ — Ch. 8) প্রয়োজন হয়।",
          "General-purpose OSes cannot see the future; real schedulers must infer job behavior from recent history rather than an oracle.",
        ),
      },
    ],
    furtherReading: [
      {
        title: "Operating Systems: Three Easy Pieces (OSTEP)",
        author: "Arpaci-Dusseau",
        section: t(
          "Ch 7 — Scheduling: Introduction (`07_cpu-sched.pdf`, pp. 1–13: §7.1–7.2 Metrics, §7.3 FIFO/Convoy, §7.4 SJF, §7.5 STCF, §7.6 Response Time, §7.7 Round Robin, §7.8 I/O, §7.9 No More Oracle)",
          "Ch 7 — Scheduling: Introduction (`07_cpu-sched.pdf`, pp. 1–13: §7.1–7.2 Metrics, §7.3 FIFO/Convoy, §7.4 SJF, §7.5 STCF, §7.6 Response Time, §7.7 Round Robin, §7.8 I/O, §7.9 No More Oracle)",
        ),
        isFree: true,
        url: "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched.pdf",
      },
      {
        title: "OSTEP Local Library Note (Ch. 8 MLFQ)",
        author: "Repository Note",
        section: t(
          "সততা নোট: লোকাল `Operating Systems (OSTEP)/` ফোল্ডারে Ch. 8 (`08_cpu-mlfq.pdf`) অন্তর্ভুক্ত নেই, তাই এখানে কোনো অনুপস্থিত পৃষ্ঠা উল্লেখ করা হয়নি। অনলাইনে পড়তে চাইলে অফিসিয়াল OSTEP সাইট দেখো।",
          "Honest note: Ch. 8 MLFQ PDF is not included in the local `Operating Systems (OSTEP)/` folder, so no unincluded pages are cited here. Visit the official OSTEP site for Ch. 8 online.",
        ),
        isFree: true,
        url: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরু করার আগে ৫টি শিডিউলিং পরিমাপক ও শব্দ", "Five Core Scheduling Terms Before You Start"),
        intro: t(
          "একটি শিডিউলার 'ভালো' না 'খারাপ' তা অনুমান দিয়ে নয়, সুনির্দিষ্ট গণিত দিয়ে মাপা হয়।",
          "Schedulers are judged by precise metrics and explicit workload assumptions, never guesswork.",
        ),
        terms: [
          { term: "Turnaround Time", meaning: t("`T_completion - T_arrival` — জবটি সিস্টেমে ঢোকা থেকে পুরোপুরি শেষ হওয়া পর্যন্ত মোট সময় (পারফরম্যান্স মেট্রিক)।", "`T_completion - T_arrival` — total time from job arrival until completion (performance metric).") },
          { term: "Response Time", meaning: t("`T_firstrun - T_arrival` — জবটি ঢোকার পর *প্রথমবার* CPU পাওয়া পর্যন্ত অপেক্ষা (ইন্টারঅ্যাক্টিভিটি মেট্রিক)।", "`T_firstrun - T_arrival` — wait from arrival until the job runs for the *first* time (interactivity metric).") },
          { term: "Convoy Effect", meaning: t("একটি বিশাল CPU-বাউন্ড জবের পেছনে অনেকগুলো ছোট জব আটকে পড়ে সবার গড় অপেক্ষা বাড়িয়ে দেওয়া।", "Short jobs piling up behind one heavyweight CPU consumer, spiking average turnaround.") },
          { term: "Preemption", meaning: t("টাইমার ইন্টারাপ্টের মাধ্যমে চলমান প্রসেসকে জোর করে থামিয়ে অন্য রেডি প্রসেসকে CPU দেওয়া।", "Interrupting a currently running process via timer IRQ to switch the CPU to another ready job.") },
          { term: "Time Slice (Quantum)", meaning: t("Round Robin-এ প্রতিটি জবকে একবারে সর্বোচ্চ যত সময় CPU দেওয়া হয় (টাইমার ইন্টারাপ্ট পিরিয়ডের গুণিতক)।", "The fixed CPU turn length granted in Round Robin (always a multiple of the timer-interrupt period).") },
        ],
      },
      naiveExample: {
        heading: t("প্রথম চেষ্টা: সাদামাটা FIFO কিউতে Convoy বিপর্যয়", "First Attempt: Naive FIFO Queue Hits a Convoy Wall"),
        intro: t(
          "ধরো তুমি একটা ব্যাকএন্ড সার্ভারে একটাই FIFO কিউ রাখলে। শুরুতে একজন অ্যাডমিন ভারী `100s` এক্সপোর্ট জব ছাড়ল, আর ঠিক ১ মিলিসেকেন্ড পর দুজন কাস্টমার `10s` পেমেন্ট রিকোয়েস্ট পাঠাল!",
          "Suppose you put every request into a single FIFO queue. One heavy `100s` report job starts first, followed moments later by two quick `10s` tasks. Watch average turnaround explode!",
        ),
        lang: "c",
        code: `#include <stdio.h>

int main(void) {
    // A=100s arrives first, B=10s and C=10s right behind at t=0
    int burst[3] = { 100, 10, 10 };
    int t = 0, sum = 0;
    for (int i = 0; i < 3; i++) {
        t += burst[i];
        sum += t;
        printf("Job %c finished at %ds (turnaround=%ds)\\n", 'A' + i, t, t);
    }
    printf("FIFO Average Turnaround = %.2fs\\n", sum / 3.0);
    return 0;
}`,
        output: `Job A finished at 100s (turnaround=100s)
Job B finished at 110s (turnaround=110s)
Job C finished at 120s (turnaround=120s)
FIFO Average Turnaround = 110.00s`,
        whyItFailed: [
          t(
            "`B` ও `C`-এর কাজ মাত্র `10s`, অথচ তারা `A`-এর পুরো `100s` শেষ হওয়া পর্যন্ত অসহায়ের মতো বসে থাকল—ঠিক যেন ৩ ট্রলি বাজারের পেছনে ১টা পানির বোতল নিয়ে দাঁড়ানো!",
            "`B` and `C` only needed `10s`, yet sat completely idle behind `A`'s full `100s` run.",
          ),
          t(
            "মোট কাজের সময় `120s` অপরিবর্তিত থাকলেও কেবল *ক্রম* বদলালেই (`B, C, A`) গড় Turnaround `110s` থেকে `50s`-এ নেমে আসত—২.২× উন্নতি!",
            "Total CPU work stays `120s`, yet reordering `B, C, A` slashes average turnaround from `110s` down to `50s`—over 2× better.",
          ),
          t(
            "আর ইন্টারঅ্যাক্টিভ ওয়ার্কলোডে শুধু `A` চালু থাকাকালীন `B` ও `C`-এর Response Time যথাক্রমে `100s` ও `110s`—ব্যবহারকারীর চোখে সিস্টেম পুরো হ্যাং মনে হবে!",
            "For interactive responsiveness, `B` and `C` wait `100s` and `110s` just to start executing—feeling completely frozen.",
          ),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: ৫টি অনুমান ধাপে ধাপে শিথিল করো (OSTEP পদ্ধতি)", "Step 1: Relax the 5 Assumptions One by One"),
          explain: t(
            "OSTEP Ch. 7-এর আসল সৌন্দর্য হলো: সব জটিলতা একবারে না চাপিয়ে ৫টি অনুমান (সমান সময়, একসাথে আগমন, run-to-completion, নো I/O, জানা রানটাইম) একে একে তুলে দিয়ে প্রতিটি অ্যালগরিদমের জন্ম দেখা।",
            "OSTEP Ch. 7 builds intuition by starting with 5 unrealistic assumptions and relaxing them one at a time, exposing exactly why each new policy was invented.",
          ),
          lang: "c",
          code: `/* Relaxing assumptions step-by-step:
 * 1) Unequal lengths    -> FIFO breaks (Convoy) -> invent SJF
 * 2) Arbitrary arrivals -> SJF breaks  (late short job) -> invent STCF
 * 3) Need interactivity -> STCF breaks (Response Time)  -> invent Round Robin
 * 4) Jobs perform I/O   -> Treat each CPU burst as sub-job (overlap!)
 * 5) Unknown run-times  -> No More Oracle! (history-based predictors)
 */`,
          output: `Policy Ladder: FIFO -> SJF -> STCF -> Round Robin -> Burst-Aware -> History-Based`,
          breakdown: [
            t("প্রতিটি নতুন অ্যালগরিদম আগেরটির একটি সুনির্দিষ্ট ব্যর্থতা মেটাতে তৈরি হয়েছে—কোনোটিই এমনি এমনি বানানো হয়নি।", "Every scheduling algorithm directly remedies one broken assumption of its predecessor."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: SJF-এ Turnaround `110s` → `50s` হিসাব করো", "Step 2: Watch SJF Slash Turnaround From `110s` to `50s`"),
          explain: t(
            "একই সময়ে (`t=0`) আসা জবগুলোর মধ্যে ছোটগুলো আগে চালালে পরের প্রতিটি জবের অপেক্ষা সবচেয়ে কম হয়।",
            "When all jobs arrive together, running shorter bursts first minimizes the sum of waiting times across every subsequent job.",
          ),
          lang: "c",
          code: `int sjf_burst[3] = { 10, 10, 100 }; // B, C, A
// Completions: B=10, C=20, A=120
// Avg Turnaround = (10 + 20 + 120) / 3 = 50.00s!`,
          output: `B: 10s, C: 20s, A: 120s -> Avg Turnaround = 50.00s (vs FIFO 110.00s)`,
          breakdown: [
            t("কিন্তু মনে রেখো, SJF কেবল `T_arrival` সমান হলে ও রানটাইম জানা থাকলে প্রমাণিতভাবে সেরা (OSTEP Ch. 7.4, p. 5)।", "SJF is optimal only under simultaneous arrivals and known runtimes."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: প্রিম্পশন যোগ করে STCF-এ যাও (`t = 10`-এ `A` থামাও)", "Step 3: Add Preemption to Get STCF"),
          explain: t(
            "যদি `A` (`100s`) `t = 0`-তে শুরু হওয়ার পর `t = 10`-এ `B` (`10s`) ও `C` (`10s`) আসে, তবে নন-প্রিম্পটিভ SJF `A`-কে `100s` চালিয়ে `103.33s` গড়ে আটকে যায়। STCF `A`-কে থামিয়ে দেয়!",
            "With late arrivals (`B, C` at `t=10`), STCF compares remaining times (`A=90, B=10, C=10`), preempts `A`, finishes `B` & `C`, then resumes `A`.",
          ),
          lang: "c",
          code: `// Timeline: [0..10: A (rem 90)] [10..20: B] [20..30: C] [30..120: A]
// Turnarounds: A=120-0=120, B=20-10=10, C=30-10=20 -> Avg = 50.00s
// Responses:   A=0,         B=10-10=0,  C=20-10=10 -> Avg = 3.33s`,
          output: `STCF Avg Turnaround = 50.00s | Avg Response = 3.33s`,
          breakdown: [
            t("এখানে প্রিম্পশন সম্ভব হয়েছে আগের লেসনের **Timer Interrupt + Context Switch (LDE)** মেকানিজমের কারণেই।", "Preemption directly reuses the timer interrupt and context-switch mechanism from Limited Direct Execution."),
          ],
        },
        {
          stepTitle: t("ধাপ ৪: Round Robin টাইম-স্লাইস ও I/O ওভারল্যাপ", "Step 4: Round Robin Slicing & I/O Burst Overlap"),
          explain: t(
            "টাইম-স্লাইস (`q=1s`) দিয়ে `A, B, C` (`5s` প্রতিটি) ঘোরানো হলে সবার Response `0, 1, 2` (গড় `1s`) হলেও Turnaround হয় `13, 14, 15` (গড় `14s`)! আর I/O-বাউন্ড জব ব্লক হলেই OS অন্য জবকে CPU দিয়ে ওভারল্যাপ নিশ্চিত করে।",
            "Time-slicing equal `5s` jobs at `q=1s` slashes average response to `1s` while pushing turnaround to `14s`. For I/O-heavy apps, blocking frees the CPU immediately for compute-bound peers.",
          ),
          lang: "c",
          code: `// RR q=1s on A=5, B=5, C=5:
// Schedule: A B C A B C A B C A B C A B C
// First run: A=0, B=1, C=2 -> Avg Response = 1.00s
// Finish:    A=13, B=14, C=15 -> Avg Turnaround = 14.00s`,
          output: `RR(q=1s): Avg Response = 1.00s (wins!) | Avg Turnaround = 14.00s (worse than SJF 10s)`,
          breakdown: [
            t("যেকোনো ফেয়ার শিডিউলার (RR) স্বল্প সময়ে CPU ভাগ করে বলেই Turnaround-এ খারাপ ফল দেয়—এটিই সিস্টেম ডিজাইনের মৌলিক ট্রেড-অফ!", "Any fair policy that divides CPU finely pays a penalty in turnaround—you cannot maximize both fairness and turnaround simultaneously."),
          ],
        },
      ],
      symbolWarning: {
        title: t("সতর্কতা: শিডিউলিং গণনার ৪টি সাধারণ ভুল", "Watch Out: Four Common Scheduling Math Mistakes"),
        items: [
          { symbol: "T_completion vs T_turnaround", context: t("দেরিতে আসা জব (`T_arrival > 0`)", "Late arrivals (`T_arrival > 0`)"), meaning: t("সর্বদা `T_completion - T_arrival` বিয়োগ করো! শুধু `T_arrival = 0` হলেই দুটো সমান হয়।", "Always subtract `T_arrival`; forgetting this inflates turnaround for late-arriving jobs.") },
          { symbol: "T_response vs Turnaround", context: t("প্রথম রান বনাম শেষ হওয়া", "First CPU dispatch vs completion"), meaning: t("Response মানে কেবল *প্রথমবার* CPU পাওয়া পর্যন্ত সময়—পুরো কাজ শেষ হওয়ার সময় নয়।", "OSTEP defines `T_response = T_firstrun - T_arrival` (idealized best-case start time).") },
          { symbol: "Round Robin Queue Order", context: t("নতুন জব বনাম প্রিম্পট হওয়া জব", "Arrival vs re-enqueue order"), meaning: t("টাইম-স্লাইস শেষে চলমান জবটিকে কিউর শেষে পাঠানোর *আগে* ওই মুহূর্তে পৌঁছানো নতুন জবগুলোকে ঢোকাতে হয়।", "Enqueue jobs arriving by tick `t` before re-appending the preempted job to keep RR fair.") },
          { symbol: "Quantum < Timer Period", context: t("অসম্ভব হার্ডওয়্যার কনফিগারেশন", "Hardware timer granularity"), meaning: t("Round Robin-এর quantum অবশ্যই হার্ডওয়্যার টাইমার ইন্টারাপ্ট পিরিয়ডের গুণিতক হতে হয় (যেমন `10ms`, `20ms`)।", "Time slices must be multiples of the timer interrupt period (e.g., 10ms, 20ms).") },
        ],
      },
      expressionInspector: [
        { expr: "T_turnaround = T_completion - T_arrival", type: "Metric (Performance)", value: "Lower is better", explanation: t("কাজটি কত দ্রুত পুরোপুরি শেষ হলো তা মাপে; ব্যাচ জবে সবচেয়ে গুরুত্বপূর্ণ।", "Captures total job latency; key metric for batch workloads.") },
        { expr: "T_response = T_firstrun - T_arrival", type: "Metric (Interactivity)", value: "Lower is better", explanation: t("ব্যবহারকারী প্রথম প্রতিক্রিয়া কত দ্রুত পেল তা মাপে; UI ও API-তে জরুরি।", "Captures initial responsiveness; critical for interactive terminals and UIs.") },
        { expr: "switch_overhead = T_switch / T_quantum", type: "Efficiency ratio", value: "1ms / 10ms = 10%", explanation: t("স্লাইস বড় করে context-switch খরচ amortize করা হয়।", "Amortize fixed switch costs by keeping time slices well above context-switch time.") },
        { expr: "remaining_time(i)", type: "STCF priority key", value: "min among ready jobs", explanation: t("নতুন জব আসার সাথে সাথেই প্রতিটি প্রস্তুত জবের বাকি সময় তুলনা করা হয়।", "Re-evaluated whenever a new job arrives or an I/O burst completes.") },
      ],
      walkthroughTitle: t(
        "সম্পূর্ণ তুলনা: CPU শিডিউলিং সিমুলেশন — C বনাম Rust বনাম C#",
        "Complete Walkthrough: CPU Scheduling Simulation in C, Rust, and C#",
      ),
      traps: [
        {
          title: t("Trap 1 (C): `T_arrival` বিয়োগ না করে গড় Turnaround বের করা", "Trap 1 (C): Forgetting to Subtract `T_arrival` in Turnaround"),
          severity: "perf",
          lang: "c",
          incorrectCode: `// Bug: assumes every job arrived at t = 0!
double avg_turnaround(const int *done, int n) {
    double s = 0;
    for (int i = 0; i < n; i++) s += done[i];
    return s / n;
}`,
          errorOutput: `(Wrong metric: reports 56.67s instead of 50.00s for A=120@0, B=20@10, C=30@10!)`,
          correctCode: `double avg_turnaround(const int *done, const int *arrival, int n) {
    double s = 0;
    for (int i = 0; i < n; i++) s += done[i] - arrival[i];
    return s / n;
}`,
          explanation: t(
            "যে জব `t=10`-এ এলো ও `t=20`-এ শেষ হলো তার Turnaround `20` নয়, `10`! সবসময় `T_completion - T_arrival` ব্যবহার করো।",
            "A job arriving at `t=10` and finishing at `t=20` spent `10s` in the system, not `20s`.",
          ),
        },
        {
          title: t("Trap 2 (C): সবসময় `quantum = 1ms` সেট করা → Cache/TLB থ্র্যাশিং", "Trap 2 (C): Tiny Quantum Thrashing Caches & TLB"),
          severity: "perf",
          lang: "c",
          incorrectCode: `// Trying to maximize response time blindly:
const int TIME_SLICE_US = 200; // shorter than a cold cache/TLB refill!`,
          errorOutput: `(Perf disaster: CPUs burn massive cycles flushing L1/L2 caches, TLBs, and branch predictors instead of doing user work!)`,
          correctCode: `// Amortize context-switch cost (e.g., Linux/OS slices in multi-ms range):
const int TIME_SLICE_MS = 10; // switch cost << time slice`,
          explanation: t(
            "OSTEP Ch. 7.7 (p. 8) মনে করিয়ে দেয়: context switch শুধু কয়েকটি রেজিস্টার সেভ করা নয়—CPU cache, TLB ও branch predictor গরম অবস্থাও নষ্ট হয়ে যায়।",
            "Context switching flushes on-chip caches, TLBs, and branch predictors (Mogul & Borg, cited in OSTEP Ch. 7.7, p. 8).",
          ),
        },
        {
          title: t("Trap 3 (Rust): `STCF` লুপে CPU অলস (idle) হলে অসীম লুপ!", "Trap 3 (Rust): Hanging When No Job Has Arrived Yet"),
          severity: "crash",
          lang: "rust",
          incorrectCode: `// Bug: assumes a job is always ready at t = 0
// If first job arrives at t = 5, pick is None -> loop spins forever!
while left > 0 {
    if let Some(i) = pick_ready(&jobs, t) { /* run & decrement */ }
    // forgot t += 1 when idle!
}`,
          errorOutput: `(Infinite loop hang when ready queue is temporarily empty!)`,
          correctCode: `while left > 0 {
    match pick_ready(&jobs, t) {
        Some(i) => { /* run 1 tick, update first/done */ t += 1; }
        None => t += 1, // advance idle clock!
    }
}`,
          explanation: t(
            "সিমুলেটরে কোনো জব `t=0`-তে না এলে অথবা দুই জবের মাঝে ফাঁকা সময় থাকলে `t` বাড়াতে না ভুললে লুপ অনন্তকাল ঘুরবে।",
            "Always advance the simulation clock `t` (or jump to the next arrival) when the ready queue is temporarily empty.",
          ),
        },
        {
          title: t("Trap 4 (C#): লং-রানিং সিঙ্ক কাজ দিয়ে ASP.NET ThreadPool ব্লক করা (Convoy!)", "Trap 4 (C#): Blocking ThreadPool Workers Creates a Backend Convoy"),
          severity: "perf",
          lang: "csharp",
          incorrectCode: `// Convoy on backend ThreadPool:
app.MapGet("/report", () => {
    Thread.Sleep(5000); // ties up OS worker thread doing nothing!
    return "done";
});`,
          errorOutput: `(Starvation: quick /health requests queue up behind blocked workers — classic convoy effect!)`,
          correctCode: `app.MapGet("/report", async () => {
    await Task.Delay(5000); // yields worker thread immediately (I/O overlap!)
    return "done";
});`,
          explanation: t(
            "OS-এ I/O চলাকালীন থ্রেড ব্লক করে CPU অন্য প্রসেসকে দেওয়ার মতোই C#-এ `await` করলে ThreadPool ওয়ার্কার সাথে সাথে অন্য ছোট রিকোয়েস্ট সার্ভ করতে পারে।",
            "Just as an OS overlaps disk I/O with ready CPU work, `async/await` frees the ThreadPool worker to serve fast requests concurrently.",
          ),
        },
      ],
      advancedDive: {
        heading: t("Fairness, Real-World Linux CFS/EEVDF ও Ch. 8 MLFQ সম্পর্কে সৎ নোট", "Fairness, Real-World Schedulers & Honest Note on Ch. 8 MLFQ"),
        intro: t(
          "বাস্তব প্রোডাকশন OS শুধু গড় Turnaround নয়, **Fairness**, **Starvation প্রতিরোধ**, এবং **Oracle ছাড়াই অনুমান**—তিনটি সমস্যা একসাথে সমাধান করে।",
          "Production OS schedulers balance turnaround, interactivity, and fairness without any oracle knowing future job lengths.",
        ),
        blocks: [
          {
            title: t("১. Performance বনাম Fairness (Jain's Fairness Index)", "1. Performance vs Fairness (Jain's Fairness Index)"),
            body: t(
              "OSTEP Ch. 7.2 (p. 2) উল্লেখ করে: SJF/STCF পারফরম্যান্স (Turnaround) বাড়ালেও ক্রমাগত ছোট জব আসতে থাকলে বড় জবটি চিরতরে না খেয়ে মরতে পারে (**Starvation**)। অন্যদিকে Round Robin চমৎকার ফেয়ারনেস দেয় কিন্তু Turnaround খারাপ করে। বাস্তব সিস্টেমে এই দুইয়ের মাঝে ভারসাম্য রাখতে হয়।",
              "Ch. 7.2 (p. 2) highlights the tension between performance and fairness (e.g., Jain's Fairness Index): pure STCF can starve long jobs if short jobs keep arriving, whereas pure RR sacrifices turnaround.",
            ),
          },
          {
            title: t("২. No More Oracle — ও অনুপস্থিত Ch. 8 MLFQ সম্পর্কে নোট", "2. Beyond Ch. 7: No More Oracle (and Local Library Note)"),
            body: t(
              "Ch. 7-এর শেষে (p. 11) লেখক দেখান যে অতীতের আচরণ দেখে ভবিষ্যতের কাজ অনুমান করে Multi-Level Feedback Queue (MLFQ) বানানো হয়। **সততা নোট:** আমাদের লোকাল `Operating Systems (OSTEP)/` ফোল্ডারে `08_cpu-mlfq.pdf` নেই, তাই এখানে Ch. 8-এর কোনো পৃষ্ঠা উদ্ধৃত করা হয়নি—চাইলে তুমি `ostep.org` থেকে Ch. 8 পড়ে নিতে পারো।",
              "Ch. 7.10 (p. 11) bridges directly to predicting the future from the recent past (MLFQ). **Honest note:** `08_cpu-mlfq.pdf` is not stored in our local OSTEP directory, so we intentionally avoid citing missing local pages.",
            ),
          },
        ],
        checklist: [
          t("যেকোনো শিডিউলিং প্রবলেমে আগে ৪টি মেট্রিক লেখো: Arrival, Burst, First Run, Completion।", "List Arrival, Burst, First Run, and Completion timestamps before averaging."),
          t("গড় Turnaround-এর জন্য `T_completion - T_arrival` এবং Response-এর জন্য `T_firstrun - T_arrival` আলাদা করে যাচাই করো।", "Compute Turnaround and Response separately—never mix up first-run vs completion."),
          t("Round Robin স্লাইস নির্ধারণে context-switch + cache/TLB ওভারহেড `<< quantum` রাখো।", "Ensure Round Robin quantum comfortably amortizes context-switch and cache-flush costs."),
          t("ব্যাকএন্ড সার্ভারে লং I/O ও শর্ট CPU রিকোয়েস্টকে আলাদা কিউ বা নন-ব্লকিং `async` দিয়ে Convoy Effect ঠেকাও।", "Isolate heavyweight batch work from fast interactive requests to prevent application-level convoys."),
        ],
      },
      practicePrompt: {
        title: t("মিনি চ্যালেঞ্জ: নন-প্রিম্পটিভ SJF সিমুলেটর লেখো", "Mini Challenge: Implement Non-Preemptive SJF"),
        prompt: t(
          "C-তে `run_sjf(const Job *jobs, int n)` লেখো যা প্রতিবার কোনো জব শেষ হলে প্রস্তুত জবগুলোর মধ্যে সবচেয়ে ছোট `burst` বেছে নিয়ে শেষ পর্যন্ত চালাবে এবং গড় Turnaround ও Response Time প্রিন্ট করবে।",
          "Write `run_sjf` in C: whenever the CPU becomes free, pick the arrived unfinished job with the smallest `burst`, run it to completion, and print average turnaround and response times.",
        ),
        hint: t(
          "একটি `done_flag[n]` অ্যারে রাখো; প্রস্তুত জব না থাকলে `t++`, আর পেলে পুরো `burst` একবারেই `t += j[pick].burst` করে দাও!",
          "Track a boolean `finished[]` array; advance `t++` if no arrived job is waiting, otherwise run the shortest ready job to completion in one jump.",
        ),
        lang: "c",
        sampleSolution: `#include <stdio.h>
#include <limits.h>

typedef struct { int arrival, burst; } Job;

void run_sjf(const Job *j, int n) {
    int finished[16] = {0}, left = n, t = 0;
    double sum_t = 0, sum_r = 0;
    while (left > 0) {
        int pick = -1, best = INT_MAX;
        for (int i = 0; i < n; i++) {
            if (!finished[i] && j[i].arrival <= t && j[i].burst < best) {
                best = j[i].burst;
                pick = i;
            }
        }
        if (pick == -1) { t++; continue; }
        sum_r += t - j[pick].arrival;
        t += j[pick].burst;
        sum_t += t - j[pick].arrival;
        finished[pick] = 1;
        left--;
    }
    printf("SJF | Avg Turnaround: %.2f | Avg Response: %.2f\\n", sum_t / n, sum_r / n);
}`,
      },
      nextBridge: {
        text: t(
          "এখন তুমি বুঝলে OS কীভাবে CPU-কে সময়ের ভিত্তিতে ভাগ করে (`LDE` + `FIFO/SJF/STCF/RR`)। এরপর CPU-এর পর সবচেয়ে বড় রিসোর্স হলো **RAM / মেমোরি**! চলো একদম গোড়া থেকে দেখি বাইট, অ্যাড্রেস ও Endianness কীভাবে RAM-এ বসে।",
          "Now you understand how the OS time-shares the CPU. Next up is the other core machine resource: **RAM and memory virtualization**, starting from raw bytes, addresses, and endianness!",
        ),
        nextSlug: "bytes-and-addresses",
        nextTitle: t("বাইট, অ্যাড্রেস ও Endianness", "Bytes, Addresses & Endianness"),
      },
    },
  },

  // =========================================================================
  // LESSON 106: Address Space, Base/Bounds, Segmentation & Free-Space (OSTEP Ch. 13-17)
  // =========================================================================
  {
    slug: "ostep-vm-segmentation-freespace",
    stageId: 2,
    order: 106,
    osCurriculumTier: 1,
    codeMode: "c-only",
    title: t(
      "Base-and-Bounds, Segmentation ও Free-Space Management",
      "Base-and-Bounds, Segmentation & Free-Space Management",
    ),
    shortTitle: t("Segmentation & Free-Space", "Segmentation & Free-Space"),
    summary: t(
      "Paging-এ যাওয়ার ঠিক আগের সেতু: Address Space বিমূর্ততা (Ch. 13), `malloc`/`free` API ও `brk`/`mmap` ভিত্তি (Ch. 14), Base-and-Bounds ডায়নামিক রিলোকেশন (Ch. 15), Segmentation ও External Fragmentation (Ch. 16), এবং Splitting, Coalescing, Best/Worst/First/Next-Fit, Segregated Lists ও Buddy Allocator (Ch. 17)।",
      "The essential bridge before Paging: Address Spaces (Ch. 13), `malloc`/`free` API & `brk`/`mmap` (Ch. 14), Base-and-Bounds dynamic relocation (Ch. 15), Segmentation & external fragmentation (Ch. 16), and free-space management: splitting, coalescing, Best/Worst/First/Next-Fit, Segregated Lists & Buddy allocation (Ch. 17).",
    ),
    readMinutes: 25,
    difficulty: "Intermediate",
    prerequisites: ["virtual-memory-address-space"],
    whyItMatters: t(
      "আধুনিক OS-এ Paging ব্যবহৃত হলেও `Segmentation Fault` নামটি এসেছে এই অধ্যায় থেকেই! আর C-এর `malloc()`/`free()`, Linux কার্নেলের slab allocator এবং PostgreSQL/Redis-এর মেমোরি fragmentation বুঝতে হলে splitting, coalescing, header tracking ও buddy allocation চোখে দেখা ছাড়া উপায় নেই।",
      "Even though modern CPUs page memory, the name `Segmentation Fault` comes straight from this chapter—and every real allocator (`glibc malloc`, `jemalloc`, Linux slab/buddy) relies on the splitting, coalescing, headers, and segregated lists taught in OSTEP Ch. 17.",
    ),
    mentalModel: {
      heading: t(
        "একটা গোটা ফ্ল্যাট ভাড়া বনাম ৩টা আলাদা রুম ও ভাঙা ফার্নিচারের ধাঁধা",
        "Renting One Giant Apartment vs Three Separate Rooms & Fragmented Space",
      ),
      paragraphs: [
        t(
          "প্রাথমিক **Base-and-Bounds** মডেলে (Ch. 15) OS পুরো প্রসেসকে RAM-এ একটানা একটা ব্লক দেয়: MMU শুধু `Offset < Bounds` চেক করে `PhysAddr = Base + Offset` বের করে। দ্রুত ও সরল, কিন্তু সমস্যা ভয়ানক—Heap আর Stack-এর মাঝখানে বিশাল ফাঁকা জায়গা থাকলেও তা ফিজিক্যাল RAM আটকে রাখে!",
          "**Base-and-Bounds** (Ch. 15) places a whole address space contiguously in physical RAM: the MMU checks `VA < Bounds`, then adds `Base`. Fast and simple—yet the huge empty gap between Stack and Heap still wastes physical RAM!",
        ),
        t(
          "**Segmentation** (Ch. 16) এই ফাঁকা জায়গা বাঁচাতে Address Space-কে ৩টি আলাদা লজিক্যাল অংশে (`Code`, `Heap`, `Stack`) ভাগে, আর প্রতিটির জন্য আলাদা `Base/Bounds` ও `Grows Positive?` বিট রাখে। Stack উল্টো দিকে (নিম্ন ঠিকানার দিকে) বাড়ে বলে অনুবাদে `offset - max_segment_size` ঋণাত্মক অফসেট যোগ করা হয়। কিন্তু পরিবর্তনশীল সাইজের সেগমেন্ট আসা-যাওয়া করলেই RAM ছোট ছোট ছিদ্রে ভরে যায়—এটাই **External Fragmentation** (যেমন দুটি ১০-বাইট ফাঁকা থাকলেও ১৫-বাইট রিকোয়েস্ট ব্যর্থ হয়)!",
          "**Segmentation** (Ch. 16) gives `Code`, `Heap`, and `Stack` independent `Base/Bounds` pairs (plus a growth-direction bit because the Stack grows backward via negative offsets). That frees the sparse middle, *but* variable-sized segments chop RAM into awkward gaps—**External Fragmentation** (e.g., two free 10-byte holes cannot satisfy one 15-byte request).",
        ),
        t(
          "ঠিক একই সমস্যা ঘটে `malloc`/`free` হিপ অ্যালোকেটরে (Ch. 17)! `free(ptr)`-কে ইউজার সাইজ দেয় না, তাই অ্যালোকেটর পয়েন্টারের ঠিক আগে গোপন **header** (`size + magic`) রাখে। বড় ফ্রি ব্লক কেটে দেয় (**splitting**), পাশের ফ্রি ব্লকগুলো জোড়া লাগায় (**coalescing**), আর জায়গা খুঁজতে **First-Fit / Next-Fit / Best-Fit / Worst-Fit** কিংবা আধুনিক **Segregated Lists / Slab** ও **Buddy Allocator (`2^N`)** ব্যবহার করে।",
          "User-space `malloc`/`free` (Ch. 17) faces the exact same variable-size puzzle. Because `free(ptr)` receives no length, allocators hide a small **header** (`size + magic`) just before `ptr`. They carve requests via **splitting**, merge neighbors via **coalescing**, and pick holes via **First/Next/Best/Worst-Fit**, **Segregated Lists / Slab caches**, or **Binary Buddy Allocation**.",
        ),
      ],
      analogy: {
        bn: "মোট ২০টা সিট ফাঁকা থাকলেও যদি ২টা করে আলাদা আলাদা সারিতে ১০টা সিট থাকে, তবে ১৫ জনের একসাথে বসার দল কোথাও বসতে পারবে না—এটাই External Fragmentation!",
        en: "Twenty empty movie seats scattered as two separate rows of ten cannot seat a group of fifteen together—that's external fragmentation in a nutshell.",
      },
    },
    predictPuzzle: {
      prompt: t(
        "ফ্রি-লিস্টে তিনটি ব্লক আছে: `head -> [10] -> [30] -> [20]`। এখন `malloc(15)` এলো। **Best-Fit** আর **Worst-Fit** কোন ব্লকটি কেটে দেবে এবং শেষে ফ্রি-লিস্ট কী হবে?",
        "Given a free list `head -> [10] -> [30] -> [20]` and a request for `15` bytes, which block do **Best-Fit** and **Worst-Fit** choose, and what remains in the list?",
      ),
      answer: t(
        "**Best-Fit** সবচেয়ে কাছাকাছি বড় ব্লক `20` নিয়ে `5` বাকি রাখবে (`[10] -> [30] -> [5]`)। আর **Worst-Fit** সবচেয়ে বড় ব্লক `30` নিয়ে `15` বাকি রাখবে (`[10] -> [15] -> [20]`) — OSTEP Ch. 17.3, p. 12।",
        "**Best-Fit** picks `20` (smallest fit), leaving `[10] -> [30] -> [5]`. **Worst-Fit** picks `30` (largest), leaving `[10] -> [15] -> [20]` (OSTEP Ch. 17.3, p. 12).",
      ),
    },
    visualizerId: "stack-heap",
    visualizerIntro: t(
      "নিচের ভিজ্যুয়ালাইজারে Stack-কে উল্টো দিকে নামতে (`↓`) ও Heap-কে উপরের দিকে উঠতে (`↑`) দেখো—এর মাঝখানের ফাঁকা অংশটি বাঁচাতেই Segmentation ও Paging-এর জন্ম!",
      "Watch the Stack grow downward (`↓`) and the Heap grow upward (`↑`)—the empty expanse between them is precisely what Base-and-Bounds wasted and Segmentation solved!",
    ),
    codeExample: {
      title: t("Segmentation MMU অনুবাদ ও Free-List Splitting/Coalescing", "Segmentation MMU Translation & Free-List Allocator Simulator"),
      description: t(
        "OSTEP Ch. 16-এর ১৪-বিট Segmentation (Code/Heap/Stack ঋণাত্মক বৃদ্ধি) এবং Ch. 17-এর `Best-Fit`/`First-Fit`/`Worst-Fit` ও Coalescing একসাথে চালিয়ে দেখো।",
        "Run the exact 14-bit Segmentation translation from OSTEP Ch. 16 alongside a `Best-Fit` / `Worst-Fit` / `First-Fit` + coalescing free-list simulator from Ch. 17.",
      ),
      c: {
        code: `#include <stdio.h>
#include <stdint.h>

typedef struct { const char *name; uint32_t base, bounds; int grows_pos; } Seg;

static void translate_14bit(const Seg segs[4], uint32_t va) {
    uint32_t seg = (va & 0x3000u) >> 12;   // top 2 bits select segment
    uint32_t off = va & 0x0FFFu;           // low 12 bits (max 4096 B)
    const Seg *s = &segs[seg];
    if (!s->name) { printf("VA %5u -> SEGFAULT (invalid seg %u)\\n", va, seg); return; }

    if (s->grows_pos) {
        if (off >= s->bounds) printf("VA %5u (%s) -> PROTECTION_FAULT (off=%u >= %u)\\n", va, s->name, off, s->bounds);
        else printf("VA %5u (%s) -> PA %u (base %u + %u)\\n", va, s->name, s->base + off, s->base, off);
    } else {
        // Stack grows negatively: negative offset = off - 4096
        int32_t neg_off = (int32_t)off - 4096;
        uint32_t used = (uint32_t)(-neg_off);
        if (used > s->bounds) printf("VA %5u (%s) -> PROTECTION_FAULT (used=%u > %u)\\n", va, s->name, used, s->bounds);
        else printf("VA %5u (%s) -> PA %u (base %u + (%d))\\n", va, s->name, (uint32_t)((int32_t)s->base + neg_off), s->base, neg_off);
    }
}

typedef struct { int addr, size, free; } Block;

static void demo_strategy(const char *label, int mode, int req) {
    Block list[3] = { {0, 10, 1}, {10, 30, 1}, {40, 20, 1} };
    int pick = -1;
    for (int i = 0; i < 3; i++) {
        if (list[i].free && list[i].size >= req) {
            if (mode == 0) { pick = i; break; }                                // First-Fit
            if (mode == 1 && (pick == -1 || list[i].size < list[pick].size)) pick = i; // Best-Fit
            if (mode == 2 && (pick == -1 || list[i].size > list[pick].size)) pick = i; // Worst-Fit
        }
    }
    if (pick >= 0) {
        int rem = list[pick].size - req;
        printf("%-9s (req=%2d) -> picked size %2d at addr %2d, leftover = %2d\\n",
               label, req, list[pick].size, list[pick].addr, rem);
    }
}

int main(void) {
    Seg segs[4] = {
        { "Code",  32768, 2048, 1 }, // 00: base 32K, size 2K
        { "Heap",  34816, 3072, 1 }, // 01: base 34K, size 3K
        { NULL,    0,     0,    0 }, // 10: unused
        { "Stack", 28672, 2048, 0 }, // 11: base 28K, size 2K (grows down)
    };
    printf("=== OSTEP Ch.16 Segmentation ===\\n");
    translate_14bit(segs, 100);      // Code:  32768 + 100 = 32868
    translate_14bit(segs, 4200);     // Heap:  34816 + 104 = 34920
    translate_14bit(segs, 15 * 1024);// Stack: 28672 - 1024 = 27648 (27K)
    translate_14bit(segs, 7 * 1024); // Heap out of bounds -> fault!

    printf("\\n=== OSTEP Ch.17 Free-Space Strategies [10, 30, 20] ===\\n");
    demo_strategy("First-Fit", 0, 15);
    demo_strategy("Best-Fit",  1, 15);
    demo_strategy("Worst-Fit", 2, 15);
    return 0;
}`,
        note: {
          bn: "এই ছোট C প্রোগ্রামের প্রতিটি সংখ্যা হুবহু OSTEP Ch. 16 (pp. 3–6) ও Ch. 17 (p. 12)-এর উদাহরণের সাথে মেলে! Stack ঠিকানা `15 KB` (`0x3C00`) কীভাবে ঋণাত্মক অফসেট `-1024` হয়ে `27 KB`-এ পৌঁছায় তা সরাসরি চোখে দেখা যায়।",
          en: "Every single number reproduces OSTEP Ch. 16 (pp. 3–6) and Ch. 17 (p. 12) verbatim—notice VA `15 KB` mapping via negative offset `-1024` to PA `27 KB`.",
        },
        runCmd: "gcc -O2 -Wall seg_freespace.c -o seg_freespace && ./seg_freespace",
      },
      rust: rustStub("OSTEP Segmentation & Free-Space Simulator"),
      csharp: csharpStub("OSTEP Segmentation & Free-Space Simulator"),
    },
    keyTakeaways: [
      {
        title: t("Base-and-Bounds (Dynamic Relocation)", "Base-and-Bounds (Dynamic Relocation)"),
        detail: t("MMU-এর ২টি প্রিভিলেজড রেজিস্টার দিয়ে প্রতিটি এক্সেসে `VA < Bounds` চেক ও `PA = Base + VA`—কিন্তু মাঝের ফাঁকা জায়গা RAM নষ্ট করে (Internal waste)।", "Two privileged MMU registers check bounds and add base in hardware—fast, but wastes the huge gap between stack and heap."),
      },
      {
        title: t("Segmentation ও ঋণাত্মক Stack বৃদ্ধি", "Segmentation & Negative Stack Growth"),
        detail: t("`Code`, `Heap`, `Stack`-কে আলাদা `Base/Bounds` ও দিক-বিট দিয়ে বসানো যায়; তবে পরিবর্তনশীল সাইজের জন্য **External Fragmentation** তৈরি হয়।", "Separate segment pairs eliminate the empty middle, yet variable-sized allocations inevitably cause external fragmentation."),
      },
      {
        title: t("`malloc` ≠ syscall + Header মেটাডেটা", "`malloc` Is a Library Call + Hidden Header"),
        detail: t("`malloc`/`free` ইউজারস্পেস লাইব্রেরি কল যা `brk`/`sbrk`/`mmap`-এর ওপর দাঁড়িয়ে; `free(ptr)` সাইজ জানতে পয়েন্টারের আগের `header_t` পড়ে।", "`malloc`/`free` run in userspace atop `brk`/`sbrk`/`mmap`, hiding size/magic headers right before the returned pointer."),
      },
      {
        title: t("Splitting, Coalescing, Segregated Lists & Buddy", "Splitting, Coalescing, Segregated Lists & Buddy"),
        detail: t("বড় ব্লক ভেঙে দেওয়া (**splitting**), পাশের ফ্রি ব্লক জোড়া দেওয়া (**coalescing**), জনপ্রিয় সাইজের জন্য **Segregated/Slab**, আর `O(log N)` কোয়ালেসিংয়ের জন্য **Binary Buddy (`2^N`)**।", "Splitting carves blocks; coalescing merges adjacent holes; slab caches eliminate fragmentation for hot sizes; buddy trees make coalescing bit-flip simple."),
      },
    ],
    tradeoffs: [
      {
        label: t("Fragmentation Type", "Fragmentation Type"),
        c: t("Segmentation ও `malloc`-এ প্রধান শত্রু External Fragmentation; Buddy-তে Internal Fragmentation", "Segmentation/`malloc` battle external fragmentation; buddy incurs power-of-2 internal waste"),
        rust: t("একই অ্যালোকেটর (ডিফল্ট সিস্টেম বা `jemalloc`)", "Uses system allocator or pluggable `jemalloc`/`mimalloc`"),
        csharp: t("Managed GC হিপ কমপ্যাক্ট করে (compaction) External Fragmentation দূর করে!", "Compacting GC slides live objects to eliminate external fragmentation"),
      },
      {
        label: t("Free-Space Lookup", "Free-Space Lookup"),
        c: t("First/Next-Fit দ্রুত; Best/Worst-Fit পুরো লিস্ট স্ক্যান করে ধীর", "First/Next-Fit avoid full scans; Best/Worst-Fit scan the whole list"),
        rust: t("Segregated size-classes দিয়ে `O(1)` সাধারণ পথ", "Segregated size classes keep common allocations `O(1)`"),
        csharp: t("Gen0 bump-pointer allocation `O(1)`", "Gen0 bump-pointer allocation is `O(1)`"),
      },
      {
        label: t("`free(ptr)` Safety", "free(ptr) Safety"),
        c: t("হেডারে `magic` থাকলেও ওভারফ্লোয় করাপ্ট হতে পারে", "Hidden header metadata sits right beside user buffers—vulnerable to overflow"),
        rust: t("Ownership ও Drop দিয়ে একবারই স্বয়ংক্রিয়ভাবে মুক্ত", "RAII `Drop` guarantees single matching deallocation"),
        csharp: t("GC ট্রেসিং করে; কোনো ম্যানুয়াল `free` নেই", "GC eliminates manual `free` errors entirely"),
      },
    ],
    quiz: [
      {
        id: "os-vm1-q1",
        question: t(
          "Base-and-Bounds সিস্টেমে একটি প্রসেসের `Base = 16 KB (16384)` এবং `Bounds = 4 KB (4096)`। Virtual Address `3000` এবং `4400`-এর অনুবাদ কী হবে?",
          "In a Base-and-Bounds system with `Base = 16 KB (16384)` and `Bounds = 4 KB (4096)`, what do virtual addresses `3000` and `4400` translate to?",
        ),
        options: [
          t("`3000 -> 19384`, `4400 -> Fault (out of bounds)`", "`3000 -> 19384`, `4400 -> Fault (out of bounds)`"),
          t("`3000 -> 3000`, `4400 -> 20784`", "`3000 -> 3000`, `4400 -> 20784`"),
          t("দুটোই Fault হবে", "Both fault"),
          t("`3000 -> 13384`, `4400 -> 4400`", "`3000 -> 13384`, `4400 -> 4400`"),
        ],
        correctIndex: 0,
        explanation: t(
          "`3000 < 4096`, তাই `16384 + 3000 = 19384`। কিন্তু `4400 >= 4096`, তাই MMU হার্ডওয়্যার সাথে সাথে out-of-bounds exception ছুড়বে (OSTEP Ch. 15.3, p. 8)।",
          "`3000` is within `4096`, giving `19384`; `4400 >= 4096` triggers an out-of-bounds protection fault (OSTEP Ch. 15.3, p. 8).",
        ),
      },
      {
        id: "os-vm1-q2",
        question: t(
          "OSTEP Ch. 16-এ ১৪-বিট Segmentation-এ Stack সেগমেন্টের `Base = 28 KB`, `Max = 4 KB`, `Grows Positive = 0`। Virtual Address `15 KB` (সেগমেন্ট বিট `11`, অফসেট `3 KB`) কোন Physical Address-এ যাবে?",
          "With 14-bit Segmentation where Stack has `Base = 28 KB`, max segment `4 KB`, `Grows Positive = 0`, where does VA `15 KB` (seg `11`, offset `3 KB`) translate?",
        ),
        options: [
          t("`31 KB`", "`31 KB`"),
          t("`27 KB` (`offset 3 KB - max 4 KB = -1 KB`; `28 KB + (-1 KB) = 27 KB`)", "`27 KB` (`offset 3 KB - max 4 KB = -1 KB`; `28 KB + (-1 KB) = 27 KB`)"),
          t("`15 KB`", "`15 KB`"),
          t("`24 KB`", "`24 KB`"),
        ],
        correctIndex: 1,
        explanation: t(
          "উল্টো দিকে বাড়া সেগমেন্টে পজিটিভ অফসেট থেকে সর্বোচ্চ সেগমেন্ট সাইজ (`4 KB`) বিয়োগ করে নেগেটিভ অফসেট বের করতে হয় (OSTEP Ch. 16.3, p. 6)।",
          "For negative-growing segments, hardware subtracts max segment size (`3 KB - 4 KB = -1 KB`) and adds that to `Base = 28 KB` -> `27 KB`.",
        ),
      },
      {
        id: "os-vm1-q3",
        question: t(
          "`free(void *ptr)`-এ ইউজার সাইজ প্যারামিটার পাঠায় না—তবুও C-এর `malloc` লাইব্রেরি কীভাবে জানে কত বাইট মুক্ত করতে হবে?",
          "Because `free(void *ptr)` takes no size argument, how does the `malloc` library know how many bytes to return to the free list?",
        ),
        options: [
          t("এটি OS কার্নেলকে প্রতিবার জিজ্ঞেস করে", "It asks the kernel via a syscall every time"),
          t("এটি সাধারণত ইউজারকে ফেরত দেওয়া পয়েন্টারের ঠিক আগের ছোট একটি **header** ব্লকে `size` (ও sanity `magic`) সংরক্ষণ করে রাখে", "It stores a small **header** (`size` and often a `magic` check) immediately before the pointer handed to the caller"),
          t("এটি NULL টার্মিনেটর `'\\0'` না পাওয়া পর্যন্ত স্ক্যান করে", "It scans memory until hitting `'\\0'`"),
          t("সব `malloc` সবসময় ৪ KB নেয়", "Every `malloc` always allocates exactly 4 KB"),
        ],
        correctIndex: 1,
        explanation: t(
          "`header_t *hptr = (header_t *)ptr - 1;` দিয়ে অ্যালোকেটর পয়েন্টারের ঠিক আগের মেটাডেটা থেকে সাইজ পড়ে (OSTEP Ch. 17.2, pp. 5–6)।",
          "Simple free-list allocators rewind by one struct (`(header_t *)ptr - 1`) to read `size` and validate `magic` before coalescing.",
        ),
      },
      {
        id: "os-vm1-q4",
        question: t(
          "হিপে তিনটি পাশাপাশি ব্লক মুক্ত আছে: `[0..9]`, `[10..19]`, `[20..29]` (মোট ৩০ বাইট ফাঁকা)। **Coalescing** না করলে `malloc(20)` কেন ব্যর্থ হয়?",
          "Three adjacent 10-byte blocks sit free (`[0..9]`, `[10..19]`, `[20..29]`). Without **coalescing**, why does `malloc(20)` fail?",
        ),
        options: [
          t("কারণ কোনো একটি একক ফ্রি-লিস্ট এন্ট্রি ২০ বাইটের সমান বা বড় নয় (External Fragmentation)", "No single free-list node is at least 20 bytes contiguous (external fragmentation)"),
          t("কারণ `malloc` ২০ বাইট অনুমোদন করে না", "Because `malloc` forbids 20-byte requests"),
          t("কারণ ৩০ < ২০", "Because 30 is less than 20"),
          t("কারণ ফ্রি ব্লকগুলো read-only থাকে", "Because free blocks are read-only"),
        ],
        correctIndex: 0,
        explanation: t(
          "Coalescing না করলে ফ্রি-লিস্টে ৩টি আলাদা ১০-বাইট ব্লক পড়ে থাকে; পাশের ফ্রি ব্লকগুলো মার্জ করলেই ৩০ বাইটের একক ব্লক তৈরি হয় (OSTEP Ch. 17.2, p. 4)।",
          "Freeing a block without merging adjacent free neighbors leaves fragmented 10-byte nodes that cannot satisfy a 20-byte request.",
        ),
      },
      {
        id: "os-vm1-q5",
        question: t(
          "Binary Buddy Allocator (`64 KB` হিপ থেকে `7 KB` চাওয়া হলে `8 KB` দেওয়া হয়)-এর সবচেয়ে বড় শক্তি ও দুর্বলতা কী?",
          "In a Binary Buddy Allocator (e.g., carving `8 KB` out of `64 KB` for a `7 KB` request), what is its main strength and trade-off?",
        ),
        options: [
          t("দুটি বাডি ব্লকের ঠিকানা মাত্র ১ বিটে আলাদা বলে **coalescing অত্যন্ত সহজ ও দ্রুত**, কিন্তু কেবল `2^N` সাইজ দেওয়ায় **Internal Fragmentation** হতে পারে", "Buddy pairs differ by a single address bit so **recursive coalescing is super fast**, at the cost of power-of-2 **internal fragmentation**"),
          t("এতে কখনোই Internal Fragmentation হয় না", "It has zero internal fragmentation ever"),
          t("এটি কখনোই ব্লক ভাগ (split) করে না", "It never splits blocks"),
          t("এটি শুধু Stack মেমোরিতে কাজ করে", "It only works for Stack frames"),
        ],
        correctIndex: 0,
        explanation: t(
          "OSTEP Ch. 17.4 (pp. 14–15) দেখায়: বাডি ফ্রি হলেই `8+8 -> 16 -> 32 -> 64 KB` রিকার্সিভভাবে জোড়া লেগে যায়, তবে `7 KB`-কে `8 KB` দিলে `1 KB` ভেতরে অপচয় হয়।",
          "Flipping one bit locates a block's buddy for fast recursive merging, while rounding requests up to powers of 2 introduces internal waste.",
        ),
      },
    ],
    furtherReading: [
      {
        title: "Operating Systems: Three Easy Pieces (OSTEP)",
        author: "Arpaci-Dusseau",
        section: t(
          "Ch 13 (`13_vm-intro.pdf`, pp. 1–9) & Ch 14 (`14_vm-api.pdf`, pp. 1–12: Memory API, `brk`/`sbrk`/`mmap`)",
          "Ch 13 (`13_vm-intro.pdf`, pp. 1–9) & Ch 14 (`14_vm-api.pdf`, pp. 1–12: Memory API, `brk`/`sbrk`/`mmap`)",
        ),
        isFree: true,
        url: "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-api.pdf",
      },
      {
        title: "Operating Systems: Three Easy Pieces (OSTEP)",
        author: "Arpaci-Dusseau",
        section: t(
          "Ch 15 (`15_vm-mechanism.pdf`, pp. 1–15: Base & Bounds) & Ch 16 (`16_vm-segmentation.pdf`, pp. 1–12: Segmentation & External Fragmentation)",
          "Ch 15 (`15_vm-mechanism.pdf`, pp. 1–15: Base & Bounds) & Ch 16 (`16_vm-segmentation.pdf`, pp. 1–12: Segmentation & External Fragmentation)",
        ),
        isFree: true,
        url: "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-segmentation.pdf",
      },
      {
        title: "Operating Systems: Three Easy Pieces (OSTEP)",
        author: "Arpaci-Dusseau",
        section: t(
          "Ch 17 (`17_vm-freespace.pdf`, pp. 1–18: Splitting/Coalescing, Headers, Fit Strategies, Segregated Lists/Slab & Buddy)",
          "Ch 17 (`17_vm-freespace.pdf`, pp. 1–18: Splitting/Coalescing, Headers, Fit Strategies, Segregated Lists/Slab & Buddy)",
        ),
        isFree: true,
        url: "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-freespace.pdf",
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে ৫টি মেমোরি ভার্চুয়ালাইজেশন শব্দ", "Five Core Virtual Memory & Allocator Terms"),
        intro: t(
          "Paging শেখার আগে এই ৫টি মৌলিক ধারণা জানলে পুরো VM স্ট্যাক পানির মতো পরিষ্কার হয়ে যাবে।",
          "These five terms unlock how OSes and heap allocators carve up variable-sized memory.",
        ),
        terms: [
          { term: "Base & Bounds (Dynamic Relocation)", meaning: t("এক জোড়া MMU রেজিস্টার: `Base` শুরুর ফিজিক্যাল ঠিকানা রাখে, `Bounds` সর্বোচ্চ বৈধ দৈর্ঘ্য রাখে।", "An MMU register pair: `Base` stores physical start; `Bounds` enforces address-space length.") },
          { term: "External Fragmentation", meaning: t("মোট ফাঁকা জায়গা যথেষ্ট থাকলেও ছোট ছোট ছিদ্রে ছড়িয়ে থাকায় বড় একটানা রিকোয়েস্ট ব্যর্থ হওয়া।", "Enough total free bytes exist, yet no single contiguous chunk is large enough for the request.") },
          { term: "Internal Fragmentation", meaning: t("চাহিদার চেয়ে বড় ব্লক দেওয়ার ফলে বরাদ্দকৃত ব্লকের *ভেতরেই* অব্যবহৃত জায়গা অপচয় হওয়া (যেমন Buddy-তে `7 KB -> 8 KB`)।", "Wasted bytes *inside* an allocated chunk because the allocator hands out fixed/rounded units.") },
          { term: "Splitting & Coalescing", meaning: t("বড় ফ্রি ব্লক কেটে অংশ দেওয়া (splitting) এবং `free()`-এ পাশাপাশি ফ্রি ব্লক জোড়া দেওয়া (coalescing)।", "Splitting trims a large hole for a smaller request; coalescing merges adjacent free chunks on `free()`.") },
          { term: "Segregated Lists / Buddy", meaning: t("জনপ্রিয় অবজেক্ট সাইজের জন্য আলাদা লিস্ট (Slab) অথবা `2^N` ট্রি আকারে দ্রুত মার্জযোগ্য ব্লক (Buddy)।", "Dedicated pools for frequent object sizes (Slab) or power-of-2 recursive pairing (Buddy).") },
        ],
      },
      naiveExample: {
        heading: t("প্রথম চেষ্টা: `free()` করার পর Coalescing না করা!", "First Attempt: Freeing Blocks Without Coalescing"),
        intro: t(
          "ধরো ৩০ বাইটের হিপ থেকে `[0..9]`, `[10..19]`, `[20..29]` তিনটি ১০-বাইট ব্লক নিয়ে তারপর মাঝেরটা ও বাকিগুলো ফ্রি করা হলো—কিন্তু পাশের ফ্রি ব্লকগুলো জোড়া লাগানো হলো না!",
          "Allocate three 10-byte slices from a 30-byte heap, then free all three without merging adjacent free blocks. Watch `malloc(20)` fail on a *100% empty* heap!",
        ),
        lang: "c",
        code: `#include <stdio.h>

typedef struct { int addr, len; } FreeNode;

int main(void) {
    // All 30 bytes are free, yet stored as 3 unmerged 10-byte nodes!
    FreeNode list[3] = { {10, 10}, {0, 10}, {20, 10} };
    int req = 20, found = -1;
    for (int i = 0; i < 3; i++) {
        if (list[i].len >= req) { found = list[i].addr; break; }
    }
    printf("Total free = 30 bytes, malloc(%d) returned: %d (FAIL!)\\n", req, found);
    return 0;
}`,
        output: `Total free = 30 bytes, malloc(20) returned: -1 (FAIL!)`,
        whyItFailed: [
          t("প্রতিটি ব্লক `10` বাইটের—কোনোটিই একা `20` বাইটের চাহিদা মেটাতে পারে না, অথচ ঠিকানাগুলো একটানা পাশাপাশি (`0..29`)!", "Every node reports length `10`, so even though addresses `0..29` are contiguous and free, none satisfies `20` alone."),
          t("আসল অ্যালোকেটর ফ্রি-লিস্টকে ঠিকানার ক্রমে সাজিয়ে রাখে (বা বাউন্ডারি ট্যাগ ব্যবহার করে) এবং `free()`-র সাথে সাথে বাম ও ডান প্রতিবেশী ফ্রি হলেই মার্জ (**coalesce**) করে।", "Real allocators keep address-ordered lists or boundary tags so `free()` immediately merges with free left/right neighbors."),
          t("ঠিক একই কারণে Segmentation-এও মাঝে মাঝেই ব্যয়বহুল **compaction** (সব সেগমেন্ট কপি করে একপাশে সরানো) করতে হয়, নাহলে ফিজিক্যাল RAM ছিদ্রে ভরে যায়!", "The same phenomenon forces expensive physical **compaction** in segmented OSes (OSTEP Ch. 16.6, pp. 9–10)."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: `brk`/`sbrk` ও `mmap` — `malloc`-এর নিচের OS শক্তি", "Step 1: Under `malloc` Sit `brk`/`sbrk` and `mmap`"),
          explain: t("OSTEP Ch. 14.5 (p. 8) জোর দিয়ে বলে: `malloc`/`free` কিন্তু system call নয়—এগুলো C লাইব্রেরির ইউজারস্পেস ফাংশন। হিপ ছোট পড়ে গেলে এরা OS-কে `sbrk` বা `mmap` দিয়ে বড় খণ্ড চায়।", "`malloc`/`free` are userspace library calls, NOT direct syscalls. When the heap runs low, the allocator asks the OS for more virtual pages via `sbrk` or anonymous `mmap`."),
          lang: "c",
          code: `// Never call brk()/sbrk() directly alongside malloc()!
// Allocator policy:
//   small heap expansion -> sbrk(increment) (adjust program break)
//   large allocation     -> mmap(NULL, len, PROT_RW, MAP_PRIVATE|MAP_ANONYMOUS, -1, 0)`,
          output: `Userspace malloc arena <-> Kernel sbrk / anonymous mmap`,
          breakdown: [
            t("তুমি নিজে `sbrk()` কল করলে `malloc`-এর অভ্যন্তরীণ ফ্রি-লিস্ট পুরো এলোমেলো হয়ে ক্র্যাশ করবে—সর্বদা `malloc`/`free` ব্যবহার করো।", "Calling `sbrk()` manually corrupts the C allocator's internal arena state."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: ১৪-বিট Segmentation হার্ডওয়্যার লজিক", "Step 2: 14-Bit Segmentation Bit Math"),
          explain: t("`VA = 4200` (`0x1068`) বাইনারিতে `01 0000 0110 1000`। উপরের ২ বিট `01` মানে Heap সেগমেন্ট (`Base 34K`, `Bounds 3K`); নিচের ১২ বিট `0x068 = 104 < 3072`। তাই `PA = 34816 + 104 = 34920`!", "Top 2 bits (`01`) select Heap (`Base 34K, Bounds 3K`), bottom 12 bits give offset `104 < 3072`, yielding physical address `34920`."),
          lang: "c",
          code: `#define SEG_MASK    0x3000u
#define SEG_SHIFT   12
#define OFFSET_MASK 0x0FFFu

unsigned seg = (4200u & SEG_MASK) >> SEG_SHIFT; // 1 (Heap)
unsigned off = 4200u & OFFSET_MASK;             // 104 (< 3072 -> valid!)
unsigned pa  = 34816u + off;                    // 34920`,
          output: `seg=1 (Heap), off=104, PA=34920`,
          breakdown: [
            t("দুটি প্রসেসের Code সেগমেন্ট read-only (`r-x`) মার্ক করলে OS একই ফিজিক্যাল Code সেগমেন্ট উভয়ের মধ্যে শেয়ার করতে পারে (OSTEP Ch. 16.4, p. 7)!", "Adding protection bits (`r-x`) lets multiple processes safely share the same physical Code segment."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: পয়েন্টারের ঠিক আগের `header_t`", "Step 3: Hidden Header Right Before `ptr`"),
          explain: t("`ptr = malloc(20)` করলে লাইব্রেরি আসলে `sizeof(header_t) + 20` বাইট খোঁজে এবং ইউজারকে হেডার পার করে `ptr` দেয়। `free(ptr)`-এ `(header_t *)ptr - 1` করে সাইজ ও `magic` পড়ে!", "Requesting `N` bytes actually reserves `sizeof(header_t) + N` bytes. `free(ptr)` steps backward to inspect `size` and verify `magic`."),
          lang: "c",
          code: `typedef struct { int size; int magic; } header_t;
// Layout in RAM: [ size:20 | magic:1234567 ][ 20 user bytes returned as ptr ]
// On free(ptr):
// header_t *hptr = (header_t *)ptr - 1;`,
          output: `Total free-block size returned = sizeof(header_t) + hptr->size`,
          breakdown: [
            t("এই কারণেই বাফার আন্ডারফ্লো (`ptr[-1] = ...`) বা ওভারফ্লো করলে পাশের ব্লকের অ্যালোকেটর হেডার নষ্ট হয়ে মারাত্মক হিপ ক্র্যাশ হয়!", "Writing even 1 byte before `ptr` or past the block smashes allocator metadata."),
          ],
        },
        {
          stepTitle: t("ধাপ ৪: `Segregated Lists` / Slab ও `Binary Buddy`", "Step 4: Segregated Lists (Slab) & Binary Buddy Trees"),
          explain: t("সাধারণ লিস্ট সার্চ ধীর। তাই Solaris/Linux কার্নেল জনপ্রিয় সাইজের (যেমন lock, inode) জন্য **Slab Cache** (আলাদা ফ্রি-লিস্ট, প্রি-ইনিশিয়ালাইজড অবজেক্ট!) রাখে। আর **Buddy** (`64 -> 32 -> 16 -> 8 KB`) মাত্র ১ বিট XOR/ফ্লিপেই প্রতিবেশী বাডি খুঁজে রিকার্সিভ কোয়ালেসিং করে!", "Slab caches keep pre-initialized free lists per hot kernel object size, while Binary Buddy splits by powers of 2 so buddies differ by exactly 1 bit for rapid recursive merging."),
          lang: "c",
          code: `// 64 KB buddy pool serving a 7 KB request:
// 64 KB -> split 32 + 32 -> split 16 + 16 -> split 8 + 8 -> return left 8 KB
// Internal waste = 8 - 7 = 1 KB. On free, buddy addr = addr ^ block_size!`,
          output: `Allocated 8 KB (buddy at addr ^ 8192); merges back to 64 KB when buddies free`,
          breakdown: [
            t("এই ভিত্তির ওপরেই আধুনিক মাল্টি-থ্রেড অ্যালোকেটর `jemalloc`, `Hoard`, ও `glibc` তৈরি (OSTEP Ch. 17.4–17.5)।", "Production allocators like `jemalloc` and `glibc malloc` combine size classes, per-thread arenas, and coalescing."),
          ],
        },
      ],
      symbolWarning: {
        title: t("সতর্কতা: OSTEP Ch. 14–17-এর ৪টি ক্লাসিক ফাঁদ", "Watch Out: Four Classic Ch. 14–17 Traps"),
        items: [
          { symbol: "strlen(s) vs strlen(s)+1", context: t("C স্ট্রিং `malloc`", "Allocating C strings"), meaning: t("`\"hello\"`-এর জন্য `'\\0'` সহ **৬ বাইট** লাগে (`strlen + 1`); না নিলে ১ বাইটের heap buffer overflow হয় (Ch. 14.4, p. 5)!", "Forgetting `+ 1` for the NUL terminator causes a classic 1-byte heap overflow.") },
          { symbol: "SEG_MASK vs OFFSET_MASK", context: t("Segmentation বিট বিভাজন", "Bitwise translation"), meaning: t("১৪-বিট ঠিকানায় উপরের ২ বিট (`0x3000 >> 12`) সেগমেন্ট বেছে নেয়, ফলে প্রতি সেগমেন্টের সর্বোচ্চ সীমা `4 KB` (`2^12`) আটকে যায়!", "Using 2 top bits splits 16 KB into four 4 KB slots—preventing any single segment from exceeding 4 KB.") },
          { symbol: "Best-Fit vs First-Fit", context: t("গতি বনাম টুকরো", "Speed vs splinters"), meaning: t("Best-Fit পুরো লিস্ট ঘুরে ছোট ছোট অকেজো টুকরো (splinters) ফেলে রাখে; First/Next-Fit সার্চ থামিয়ে দেয় বলে দ্রুত।", "Best-Fit pays a full scan cost and often leaves tiny unusable splinters behind.") },
          { symbol: "Coarse vs Fine-Grained Segs", context: t("মাল্টি-সেগমেন্ট ডিজাইন", "Segment table granularity"), meaning: t("Coarse-grained মানে হাতেগোনা কয়েকটি বড় সেগমেন্ট (Code/Heap/Stack); Fine-grained (যেমন Multics) মানে হাজারো ছোট সেগমেন্ট যার জন্য মেমোরিতে Segment Table লাগত!", "Fine-grained segmentation enabled sharing tiny pieces at the cost of a segment table in memory (Ch. 16.5, p. 8).") },
        ],
      },
      expressionInspector: [
        { expr: "PhysAddr = Base + VA", type: "Base-and-Bounds MMU", value: "Valid iff 0 <= VA < Bounds", explanation: t("একটি যোগ ও একটি তুলনা—হার্ডওয়্যার প্রায় শূন্য খরচে ডায়নামিক রিলোকেশন করে।", "One compare and one add provide hardware-speed relocation and protection.") },
        { expr: "neg_off = off - MAX_SEG", type: "Stack translation", value: "3072 - 4096 = -1024", explanation: t("উল্টো দিকে বাড়া সেগমেন্টে `Base + neg_off` দিয়ে আসল ফিজিক্যাল ঠিকানা বের হয়।", "Translates backward-growing stack offsets relative to the high `Base`.") },
        { expr: "hptr = (header_t *)ptr - 1", type: "Allocator metadata", value: "Reads size & magic", explanation: t("পয়েন্টারটি `header_t` সাইজ পরিমাণ পিছিয়ে মেমোরি ব্লকের আসল দৈর্ঘ্য পায়।", "Pointer arithmetic steps back one header struct to recover allocation length.") },
        { expr: "buddy = addr ^ block_size", type: "Buddy allocator math", value: "Single-bit flip", explanation: t("পাওয়ার-অফ-টু ব্লকের বাডি জোড়া ঠিক ১টি বিটে আলাদা হওয়ায় খোঁজা `O(1)`!", "Finding the adjacent buddy takes one bitwise XOR.") },
      ],
      traps: [
        {
          title: t("Trap 1 (C): `malloc(strlen(src))` — `'\\0'`-এর ১ বাইট ভুলে যাওয়া!", "Trap 1 (C): Off-by-One Heap Overflow With `strlen`"),
          severity: "security",
          lang: "c",
          incorrectCode: `char *src = "hello";
char *dst = malloc(strlen(src)); // only 5 bytes!
strcpy(dst, src); // writes 6th byte '\\0' out of bounds!`,
          errorOutput: `==ERROR: AddressSanitizer: heap-buffer-overflow on address ... WRITE of size 6`,
          correctCode: `char *src = "hello";
size_t n = strlen(src) + 1;
char *dst = malloc(n);
if (!dst) return 1;
memcpy(dst, src, n);`,
          explanation: t("OSTEP Ch. 14.4 (p. 5)-এর সবচেয়ে সাধারণ বাগ: `strlen` নাল বাইট গোনে না, তাই সর্বদা `+ 1` যোগ করতে হবে।", "Always allocate `strlen(src) + 1` bytes so the trailing `'\\0'` stays inside bounds."),
        },
        {
          title: t("Trap 2 (C): ভুল সেগমেন্ট/স্লাইসে `sizeof(ptr)` দিয়ে `malloc`", "Trap 2 (C): Passing `sizeof(ptr)` Instead of `sizeof(*ptr)`"),
          severity: "crash",
          lang: "c",
          incorrectCode: `double *buf = malloc(10 * sizeof(buf)); // allocates 80 bytes only if ptr==double; wrong for structs!`,
          errorOutput: `(Silent under-allocation bug whenever sizeof(element) != sizeof(pointer)!)`,
          correctCode: `double *buf = malloc(10 * sizeof(*buf)); // always exact element size!`,
          explanation: t("বড় `struct` হলে `sizeof(ptr)` কেবল ৮ বাইট দেয়, পুরো স্ট্রাক্ট নয়! `sizeof(*ptr)` সবসময় নিরাপদ।", "Use `sizeof(*ptr)` so the element size never silently shrinks to pointer width (8 bytes)."),
        },
        {
          title: t("Trap 3 (C): ফ্রি করার পরও Uninitialized Heap পড়া (Garbage!)", "Trap 3 (C): Reading Uninitialized `malloc` Memory"),
          severity: "security",
          lang: "c",
          incorrectCode: `int *counts = malloc(4 * sizeof(*counts));
printf("%d\\n", counts[0]); // old bytes — NOT guaranteed zero!`,
          errorOutput: `WARNING: uninitialized value (Valgrind / MSan) — prints stale heap secrets!`,
          correctCode: `int *counts = calloc(4, sizeof(*counts)); // zero-initialized & overflow-checked!`,
          explanation: t("`malloc` পুরোনো বাইট মুছে দেয় না; `calloc` শূন্য দিয়ে পরিষ্কার করে (OSTEP Ch. 14.6, p. 8)।", "`calloc` zeroes every byte and protects against count * size integer overflow."),
        },
        {
          title: t("Trap 4 (C): `free(ptr)`-কে ইন্টেরিয়র পয়েন্টার (`ptr + 1`) দেওয়া!", "Trap 4 (C): Passing a Shifted Interior Pointer to `free()`"),
          severity: "crash",
          lang: "c",
          incorrectCode: `int *p = malloc(4 * sizeof(*p));
free(p + 1); // header_t lookup lands in user data, NOT the header!`,
          errorOutput: `free(): invalid pointer   Aborted (core dumped)`,
          correctCode: `int *p = malloc(4 * sizeof(*p));
// manipulate p[1] freely, but always free the exact base pointer 'p'!
free(p);`,
          explanation: t("`free(ptr)` `(header_t*)ptr - 1` দিয়ে হেডার খোঁজে; `p + 1` পাঠালে হেডার ম্যাাজিক মিলবে না এবং glibc সাথে সাথে প্রোগ্রাম abort করে দেবে!", "Always pass back the exact base pointer returned by `malloc`, never an offset inside the buffer."),
        },
      ],
      advancedDive: {
        heading: t("কেন Segmentation একাই যথেষ্ট নয় → Paging-এর দিকে যাত্রা", "Why Segmentation Isn't Enough → The Leap to Paging"),
        intro: t("OSTEP Ch. 16.7 (p. 10) পরিষ্কার করে দুটি মৌলিক সীমাবদ্ধতা দেখায় যা আধুনিক OS-কে **Paging**-এ ঠেলে দিয়েছে।", "Ch. 16.7 (p. 10) closes with two fundamental limitations that forced OSes to adopt fixed-size Paging."),
        blocks: [
          {
            title: t("১. External Fragmentation বনাম Fixed-Size Pages", "1. Variable Segments vs Fixed-Size Pages"),
            body: t("পরিবর্তনশীল সাইজের সেগমেন্টগুলো RAM-এ অদ্ভুত সাইজের ফাঁক তৈরি করে—কোনো fit অ্যালগরিদমই এটি পুরোপুরি দূর করতে পারে না, আর compaction খুব ব্যয়বহুল। সমান **4 KB পেজ** ব্যবহার করলে যেকোনো ফাঁকা ফ্রেমই যেকোনো পেজকে নিতে পারে—**External Fragmentation শূন্য**!", "Variable-size chunks always fragment RAM eventually; switching to fixed 4 KB pages lets any free frame hold any page, wiping out external fragmentation completely."),
          },
          {
            title: t("২. স্পার্স বিশাল Heap সেগমেন্ট", "2. Large, Sparsely Used Heaps"),
            body: t("একটি প্রসেস যদি বিশাল (ধরো ৪ GB) কিন্তু খুব কম ব্যবহৃত Heap রাখে, তবে Segmentation-এ পুরো Heap একটানা ফিজিক্যাল RAM-এ রাখতে হতো! Paging-এ কেবল ছুঁয়ে দেখা 4 KB পেজগুলোই RAM-এ বসে (demand paging)।", "Even with segmentation, a giant sparse heap still had to fit contiguously in physical RAM. Paging loads only touched 4 KB pages on demand."),
          },
        ],
        checklist: [
          t("C-তে `malloc`/`calloc`/`realloc` সবসময় `NULL` চেক করো এবং স্ট্রিংয়ে `strlen(s) + 1` বরাদ্দ করো।", "Always check allocation returns for `NULL` and include `+ 1` for C string NUL terminators."),
          t("কখনো `brk`/`sbrk` সরাসরি `malloc`-এর সাথে মেশাবে না।", "Never mix raw `brk`/`sbrk` calls with libc `malloc`/`free`."),
          t("বড় বা পরিবর্তনশীল হিপে splitting + coalescing + address-ordering বোঝো যাতে fragmentation কম থাকে।", "Understand how splitting, coalescing, and size classes keep heap fragmentation low."),
          t("Segmentation-এর সীমাবদ্ধতা পরিষ্কার হলেই পরের লেসনে fixed-size **Paging & TLB**-তে লাফ দাও!", "With segmentation's flaws clear, jump straight to fixed-size **Paging & TLB** next!"),
        ],
      },
      practicePrompt: {
        title: t("মিনি চ্যালেঞ্জ: ৩-ব্লক Splitting + Coalescing টেস্ট", "Mini Challenge: Free-List Splitting & Coalescing Helper"),
        prompt: t(
          "C-তে দুটি সংলগ্ন `FreeBlock { int addr, size; }` স্ট্রাক্ট যদি পাশাপাশি (`a.addr + a.size == b.addr`) থাকে, তবে তাদের একত্রে জোড়া লাগানোর `try_coalesce(FreeBlock *a, const FreeBlock *b)` ফাংশন লেখো। সফল হলে `1`, না হলে `0` রিটার্ন করবে।",
          "Write `int try_coalesce(FreeBlock *a, const FreeBlock *b)` in C that merges `b` into `a` when they are contiguous (`a->addr + a->size == b->addr` or vice versa), returning `1` if merged else `0`.",
        ),
        hint: t("উভয় ক্রম চেক করো: `a` যদি `b`-এর ঠিক আগে থাকে তবে `a->size += b->size`; আর `b` আগে থাকলে `a->addr = b->addr; a->size += b->size;`।", "Check both adjacency directions: `a` immediately left of `b`, and `b` immediately left of `a`."),
        lang: "c",
        sampleSolution: `#include <stdio.h>

typedef struct { int addr, size; } FreeBlock;

int try_coalesce(FreeBlock *a, const FreeBlock *b) {
    if (a->addr + a->size == b->addr) {
        a->size += b->size;
        return 1;
    }
    if (b->addr + b->size == a->addr) {
        a->addr = b->addr;
        a->size += b->size;
        return 1;
    }
    return 0;
}

int main(void) {
    FreeBlock a = { 10, 10 }, b = { 20, 10 };
    if (try_coalesce(&a, &b)) {
        printf("Merged -> addr=%d, size=%d\\n", a.addr, a.size);
    }
    return 0;
}`,
      },
      nextBridge: {
        text: t(
          "Segmentation কীভাবে ফাঁকা মাঝখানটা বাঁচালো কিন্তু External Fragmentation-এ আটকে গেল, তা এখন স্পষ্ট। এর চূড়ান্ত সমাধান কী? **সবকিছুকে সমান 4 KB পেজে ভেঙে ফেলা!** চলো **Paging, Page Table ও TLB ক্যাশ** দেখি।",
          "You've seen why variable-sized segments fracture physical RAM. How do modern CPUs cure external fragmentation forever? By slicing memory into fixed 4 KB chunks—let's enter **Paging, Page Tables & TLB**!",
        ),
        nextSlug: "paging-and-tlb",
        nextTitle: t("Paging, Page Table ও TLB ক্যাশ", "Paging, Page Tables & TLB Cache"),
      },
    },
  },
];
