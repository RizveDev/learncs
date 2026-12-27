import type { BiText, LessonData } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

export const DDIA_DISTRIBUTED_LESSONS: LessonData[] = [
  // =========================================================================
  // LESSON 607: ddia-distributed-faults-clocks
  // =========================================================================
  {
    slug: "ddia-distributed-faults-clocks",
    stageId: 5,
    order: 607,
    codeMode: "tri-lang",
    title: t(
      "ডিস্ট্রিবিউটেড সিস্টেমের দুঃস্বপ্ন: Partial Failure, আনরিলায়েবল ক্লক, GC Pause ও Fencing Token",
      "The Trouble with Distributed Systems: Partial Failures, Unreliable Clocks, GC Pauses & Fencing Tokens",
    ),
    shortTitle: t("Partial Failure, ক্লক ও Fencing Token", "Faults, Clocks & Fencing Tokens"),
    summary: t(
      "একটি কম্পিউটারে কোড হয় কাজ করে নয়তো ক্র্যাশ করে, কিন্তু নেটওয়ার্কের ওপারে থাকা ১০০টি নোডে ঘটে অনির্দেশ্য **Partial Failure**। এই অধ্যায়ে শিখবে কেন অ্যাসিঙ্ক্রোনাস নেটওয়ার্কে টাইমআউট দিয়ে 'মৃত নোড' বনাম 'ধীর নেটওয়ার্ক' আলাদা করা যায় না, কীভাবে **Phi Accrual Failure Detector** কন্টিনিউয়াস সন্দেহ-মাত্রা মাপে, কেন `CLOCK_REALTIME` (Time-of-Day) বনাম `CLOCK_MONOTONIC` গুলিয়ে ফেললে মারাত্মক বাগ হয়, Google Spanner-এর **TrueTime `[earliest, latest]`**, এবং কীভাবে একটি **GC Pause**-এর পর জেগে ওঠা 'জম্বি লিডার' ডেটা নষ্ট করা ঠেকাতে **Fencing Token** কাজ করে।",
      "A single computer is deterministic—it works or crashes cleanly—but distributed systems confront nondeterministic **partial failures**. Learn why timeouts cannot distinguish dead nodes from slow networks, how **Phi Accrual Failure Detectors** replace binary timeouts with continuous suspicion scores, why mixing `CLOCK_REALTIME` (time-of-day) with `CLOCK_MONOTONIC` breaks timeouts and LWW, how Google Spanner's **TrueTime** uncertainty intervals establish causal order, and how **fencing tokens** stop a zombie leader waking up from a GC pause from corrupting storage.",
    ),
    readMinutes: 30,
    difficulty: "Advanced",
    prerequisites: ["ddia-replication-partitioning-sharding"],
    whyItMatters: t(
      "প্রোডাকশনে সবচেয়ে ভয়াবহ ডেটা করাপশনগুলো সিনট্যাক্স এররের কারণে ঘটে না — ঘটে এমন সময়ে যখন দুটি নোড নিজেদের একমাত্র লিডার ভেবে বসে (split-brain), অথবা একটি ডিস্ট্রিবিউটেড লক হোল্ডার ১৫ সেকেন্ডের Stop-the-World GC Pause থেকে জেগে উঠে মেয়াদোত্তীর্ণ লক নিয়ে স্টোরেজ ওভাররাইট করে ফেলে! DDIA Ch 8 ও Database Internals Ch 8–9-এর এই বাস্তব ফেলিওর মডেল না বুঝলে যেকোনো কনসেন্সাস অ্যালগরিদম (Raft/Paxos) বা ডিস্ট্রিবিউটেড লক ডিজাইন করা অন্ধকারে তীর ছোড়ার মতো।",
      "The worst production data-corruption incidents rarely come from syntax bugs—they happen when two nodes both think they are leader (split-brain), or a lock holder wakes up from a 15-second stop-the-world GC pause and overwrites storage under an expired lease. Without the pessimistic failure model of DDIA Ch 8 and Database Internals Ch 8–9, designing distributed locks or understanding Raft/Paxos is flying blind.",
    ),
    mentalModel: {
      heading: t(
        "সিঙ্গেল কম্পিউটার মানে গণিতের জগত, আর ডিস্ট্রিবিউটেড সিস্টেম মানে অনিশ্চিত বাস্তব পৃথিবী!",
        "Single Machine = Idealized Math; Distributed System = Messy Physical Reality",
      ),
      paragraphs: [
        t(
          "একটি ল্যাপটপে তুমি যখন `a + b` চালাও, সিপিইউ নির্ভুলভাবে উত্তর দেয়; হার্ডওয়্যার নষ্ট হলে পুরো মেশিন kernel panic হয়ে থেমে যায়। কিন্তু ডিস্ট্রিবিউটেড সিস্টেমে শেয়ার্ড মেমোরি নেই — শুধু **অনির্ভরযোগ্য অ্যাসিঙ্ক্রোনাস নেটওয়ার্ক (asynchronous network)** দিয়ে মেসেজ আদান-প্রদান হয় (DDIA Ch 8, PDF pp. 295–302)। তুমি রিমোট সার্ভারে রিকোয়েস্ট পাঠালে আর কোনো উত্তর এলো না — এর পেছনে **৬টি আলাদা কারণ** থাকতে পারে: রিকোয়েস্ট পথে হারিয়েছে, রিকোয়েস্ট কিউয়ে আটকে আছে, রিমোট নোড ক্র্যাশ করেছে, রিমোট নোড সাময়িকভাবে পজ (GC pause) হয়ে আছে, রিমোট নোড কাজ করে রেসপন্স পাঠিয়েছে কিন্তু রেসপন্স পথে হারিয়েছে, অথবা রেসপন্স পথে আটকে আছে! টাইমআউট হলো তোমার একমাত্র হাতিয়ার, কিন্তু টাইমআউট কখনোই নিশ্চিত করে বলতে পারে না রিমোট নোড রিকোয়েস্টটি পেয়েছে কি না।",
          "On a single machine, hardware faults trigger a clean total crash rather than silent corruption. In a distributed system there is no shared memory—only messages over an **unreliable asynchronous network** (DDIA Ch 8, PDF pp. 295–302). When a request receives no response, you cannot tell whether the request was lost, queued in a switch, the remote node crashed, paused in GC, or processed the request and lost the reply. Timeouts are your only clue, yet a timeout never proves the request did not execute.",
        ),
        t(
          "স্থির হার্ড টাইমআউটের (যেমন '৫ সেকেন্ডে উত্তর না এলে মৃত') সমস্যা হলো: নেটওয়ার্কে সামান্য জ্যাম বাড়লেই সুস্থ নোডকে মিথ্যা মৃত ঘোষণা করে (false positive) অপ্রয়োজনীয় ফেইলওভার ও ক্যাসকেডিং ফেলিওর শুরু হয়। এর চেয়ে স্মার্ট পদ্ধতি হলো **Phi Accrual (φ-Accrual) Failure Detector** (Database Internals Ch 9, PDF pp. 320–321; DDIA p. 306), যা Cassandra এবং Akka ব্যবহার করে। এটি নোডকে বাইনারি `UP/DOWN` না ধরে সর্বশেষ হার্টবিট আসার সময়ের একটি স্লাইডিং উইন্ডো (mean ও variance) থেকে ক্রমাগত একটি সন্দেহের মান **φ (phi)** হিসাব করে: নেটওয়ার্ক স্বাভাবিক থাকলে দ্রুত ক্র্যাশ ধরে, আর নেটওয়ার্ক জ্যাম থাকলে স্বয়ংক্রিয়ভাবে সহনশীল হয়! একইভাবে **SWIM** প্রোটোকল সরাসরি পিং ফেল করলে এলোমেলো অন্য নোডের মাধ্যমে *outsourced heartbeat* পাঠিয়ে লোকাল লিংক ফেলিওর আলাদা করে।",
          "Hard binary timeouts ('no reply in 5s = dead') trigger false failovers during transient congestion. **Phi Accrual (φ-Accrual) Failure Detectors** (Database Internals Ch 9, PDF pp. 320–321; DDIA p. 306)—used in Cassandra and Akka—sample recent heartbeat inter-arrival times in a sliding window and output a continuous suspicion level **φ**, adapting dynamically to network jitter. Likewise, **SWIM** sends *outsourced heartbeats* through random peers to separate a local link blip from an actual node crash.",
        ),
        t(
          "নেটওয়ার্কের মতোই ভয়ংকর হলো **Unreliable Clocks** (DDIA Ch 8, PDF pp. 310–318)। প্রতিটি কম্পিউটারে দুটি আলাদা ঘড়ি থাকে: **(১) Time-of-Day Clock** (`clock_gettime(CLOCK_REALTIME)`, `DateTime.UtcNow`, `SystemTime::now()`), যা ক্যালেন্ডারের সময় দেয় এবং NTP সিঙ্কের সময় **পেছনে লাফ (jump backwards)** দিতে পারে! **(২) Monotonic Clock** (`clock_gettime(CLOCK_MONOTONIC)`, `Stopwatch`, `Instant::now()`), যা কেবল সামনেই এগোয় — তাই টাইমআউট বা ল্যাটেন্সি মাপতে **সবসময় Monotonic Clock** ব্যবহার করতে হয়, যদিও দুটি আলাদা মেশিনের Monotonic মান তুলনা করা অর্থহীন। NTP-র ঘড়ি কয়েক মিলিসেকেন্ড থেকে শত মিলিসেকেন্ড পর্যন্ত ড্রিম/স্কিউ (skew) হতে পারে; তাই **Last-Write-Wins (LWW)**-এ `CLOCK_REALTIME` ব্যবহার করলে যে রাইটটি পরে ঘটেছে তার টাইমস্ট্যাম্প ছোট হতে পারে এবং ডেটা নিঃশব্দে মুছে যায় (DDIA Fig 8-3, PDF p. 314)! Google Spanner-এর **TrueTime API** (PDF pp. 316–317) একটি একক সময়ের বদলে `[earliest, latest]` অনিশ্চয়তার সীমা দেয় এবং কমিটের আগে সেই অনিশ্চয়তা-উইন্ডো অপেক্ষা (**commit-wait**) করে গ্লোবাল কজাল অর্ডার নিশ্চিত করে।",
          "Clocks are equally treacherous (DDIA Ch 8, PDF pp. 310–318). Every machine has two clocks: a **Time-of-Day clock** (`CLOCK_REALTIME`, `DateTime.UtcNow`) synced via NTP that can **jump backwards**, and a **Monotonic clock** (`CLOCK_MONOTONIC`, `Instant::now()`, `Stopwatch`) that only moves forward and is the ONLY safe clock for measuring timeouts and durations (though meaningless across machines). Because NTP drifts by milliseconds or more, **Last-Write-Wins (LWW)** using wall-clock timestamps silently drops causally newer writes (DDIA Fig 8-3, PDF p. 314). Google Spanner's **TrueTime** API (PDF pp. 316–317) returns an explicit uncertainty interval `[earliest, latest]` and performs a **commit-wait** for the uncertainty window so non-overlapping transactions strictly respect causality.",
        ),
        t(
          "সবশেষে আসে **Process Pauses ও Fencing Tokens** (DDIA Ch 8, PDF pp. 319–326)। ধরো Client 1 লক সার্ভিস থেকে ৩০ সেকেন্ডের লিজ (lease) নিল। স্টোরেজে ফাইল লেখার ঠিক আগের লাইনে Client 1-এ ৪৫ সেকেন্ডের **Stop-the-World GC Pause** (বা VM live migration, OS swap thrashing, বা দুর্ঘটনাবশত `SIGSTOP`) ঘটল! ইতিমধ্যে লিজ শেষ হয়ে যাওয়ায় লক সার্ভিস Client 2-কে লক দিল, এবং Client 2 ফাইল আপডেট করে ফেলল। এখন Client 1 ঘুম থেকে জেগে উঠে ভাবে তার লক এখনো বৈধ — আর স্টোরেজে গিয়ে Client 2-এর ডেটা ওভাররাইট করে দেয়! সমাধান হলো **Fencing Token**: লক সার্ভিস প্রতিবার লক দেওয়ার সময় একটি ক্রমবর্ধমান সংখ্যা দেয় (Client 1 পেল `token = 33`, Client 2 পেল `token = 34`)। স্টোরেজ সার্ভার নিজে সর্বোচ্চ দেখা টোকেন (`34`) মনে রাখে এবং Client 1-এর পুরোনো রাইট (`token = 33 < 34`) সরাসরি প্রত্যাখ্যান করে! এভাবে আমরা শুধু ক্র্যাশ নয়, প্রসেস পজের মাঝেও **Safety** ('কোনো ভুল কখনো ঘটবে না') বজায় রাখি — যদিও ডেটাসেন্টারে সাধারণত **Crash-Recovery** মডেল ধরা হয়, আর অবিশ্বাসী/ম্যালিশিয়াস নোড বা মহাকাশযানে লাগে **Byzantine Fault Tolerance (BFT)** (DDIA PDF pp. 326–331)।",
          "Finally come **Process Pauses and Fencing Tokens** (DDIA Ch 8, PDF pp. 319–326). Client 1 acquires a 30s lease, then freezes for 45s in a **stop-the-world GC pause** (or VM suspension, swap thrashing, or `SIGSTOP`). Its lease expires; Client 2 acquires the lock and updates storage. When Client 1 resumes, it still believes it holds the lock and corrupts Client 2's write! The cure is a **Fencing Token**: every lock grant issues a strictly increasing number (`33`, then `34`), and the **storage server itself** rejects any write carrying a token lower than the highest it has already processed. This preserves **Safety** ('nothing bad happens') even under arbitrary pauses. Inside a trusted datacenter we normally assume a **Crash-Recovery** model; adversarial environments or spacecraft require **Byzantine Fault Tolerance (BFT)**, which typically needs more than two-thirds honest nodes (`3f + 1`) (DDIA PDF pp. 326–331).",
        ),
      ],
      analogy: t(
        "হোটেলের রুমের চাবির কথা ভাবো! তুমি দুপুর ১২টা পর্যন্ত রুম বুক করলে (Lease), কিন্তু চাবি ফেরত না দিয়ে গভীর ঘুমে তলিয়ে গেলে (GC Pause)। ১২টার পর রিসেপশন (Lock Service) পরের অতিথিকে রুম দিয়ে দিল। যদি পুরোনো পিতলের চাবি এখনো তালা খুলতে পারে, তবে তুমি ঘুম থেকে উঠে নতুন অতিথির রুমে ঢুকে পড়বে! তাই আধুনিক হোটেলের ইলেকট্রনিক ডোর লক (Storage Server) নতুন অতিথির কার্ড (`Token #34`) পাঞ্চ করামাত্রই পুরোনো কার্ড (`Token #33`) চিরতরে অকার্যকর করে দেয় — এটাই হলো **Fencing Token**!",
        "Think of hotel room keycards! Your checkout time is noon (lease expiry), but you oversleep (GC pause). At noon, reception grants the room to a new guest with keycard `#34`. The moment the door lock (storage server) reads card `#34`, card `#33` is permanently invalidated—even if you still hold it in your hand. That is a **Fencing Token**!",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "ধরো Client 1 স্টোরেজে রাইট পাঠানোর ঠিক আগের লাইনে নিজের ঘড়ি দেখে চেক করল `if (Instant::now() < lease_expiry)` — এবং সত্য পেল! তারপর পরের লাইনেই `storage.write(data)` কল করল। তবুও কি Client 1 মেয়াদোত্তীর্ণ লক নিয়ে স্টোরেজ ডেটা করাপ্ট করতে পারে? কেন?",
        "Suppose Client 1 checks `if (Instant::now() < lease_expiry)` on the exact line before calling `storage.write(data)`, and the check passes! Can Client 1 still corrupt storage under an expired lease? Why?",
      ),
      answer: t(
        "**হ্যাঁ, অবশ্যই পারে!** `if` চেক আর `storage.write(data)`-এর মাঝখানেই (অথবা প্যাকেটটি নেটওয়ার্ক সুইচে আটকে থাকা অবস্থায়) একটি দীর্ঘ GC pause বা OS preemption ঘটতে পারে। প্যাকেট যখন স্টোরেজে পৌঁছাবে, ততক্ষণে লিজের মেয়াদ শেষ হয়ে Client 2-এর কাছে চলে গেছে! তাই ক্লায়েন্ট-সাইড টাইম চেক কখনোই যথেষ্ট নয় — **স্টোরেজ সার্ভারকেই Fencing Token যাচাই করতে হবে।**",
        "**Yes!** A GC pause, OS thread preemption, or network switch delay can happen right between the `if` check and the packet arriving at the storage server. By the time the write lands, the lease belongs to Client 2. Client-side lease checks are never enough—the **storage server itself must enforce Fencing Tokens**.",
      ),
    },
    visualizerId: "system-thinking",
    visualizerIntro: t(
      "অ্যাসিঙ্ক্রোনাস নেটওয়ার্ক ডিলে, নোড পজ, টাইমআউট অনিশ্চয়তা এবং ফিডব্যাক লুপ কীভাবে সিস্টেমের নির্ভরযোগ্যতায় প্রভাব ফেলে তা নিচের সিস্টেমস ভিজ্যুয়ালাইজারে দেখো।",
      "Explore how asynchronous network delays, node pauses, and feedback loops impact distributed reliability in the interactive systems visualizer below.",
    ),
    codeExample: {
      title: t(
        "Monotonic Clock + Fencing Token Guard (C), Phi Accrual Failure Detector (Rust) ও TrueTime Commit-Wait (C#)",
        "Monotonic Clock + Fencing Token Guard (C), Phi Accrual Detector (Rust) & TrueTime Commit-Wait (C#)",
      ),
      description: t(
        "DDIA Ch 8 ও Database Internals Ch 9-এর তিনটি বাস্তব প্রতিরক্ষা কৌশল তিন ভাষায় দেখো: C-তে Fencing Token স্টোরেজ গার্ড ও `CLOCK_MONOTONIC`, Rust-এ Phi Accrual সন্দেহ-মাত্রা হিসাব, এবং C#-এ TrueTime `[earliest, latest]` + commit-wait সিমুলেশন।",
        "See three core DDIA Ch 8 & Database Internals Ch 9 defenses in action: C monotonic timing + fencing-token storage guard, Rust Phi Accrual suspicion scoring, and C# TrueTime interval commit-wait.",
      ),
      c: {
        code: `#include <stdio.h>
#include <stdint.h>
#include <stdbool.h>
#include <time.h>

typedef struct {
    uint64_t highest_token;
    int value;
} FencedStorage;

// Storage server enforces fencing token monotonicity (DDIA Ch 8, p. 325)
bool fenced_write(FencedStorage *st, uint64_t token, int new_val) {
    if (token < st->highest_token) {
        printf("[REJECTED] Zombie write with stale token=%llu (highest=%llu)\\n",
               (unsigned long long)token, (unsigned long long)st->highest_token);
        return false;
    }
    st->highest_token = token;
    st->value = new_val;
    printf("[ACCEPTED] Write val=%d with fencing token=%llu\\n",
           new_val, (unsigned long long)token);
    return true;
}

static uint64_t monotonic_ms(void) {
    struct timespec ts;
    // NEVER use CLOCK_REALTIME for durations/timeouts — NTP can jump it backwards!
    clock_gettime(CLOCK_MONOTONIC, &ts);
    return (uint64_t)ts.tv_sec * 1000ULL + (uint64_t)(ts.tv_nsec / 1000000L);
}

int main(void) {
    uint64_t t0 = monotonic_ms();
    FencedStorage store = { .highest_token = 0, .value = 0 };

    // Client 1 gets token 33, then hits a long GC pause...
    // Client 2 acquires new lease with token 34 and writes 200:
    fenced_write(&store, 34, 200);

    // Client 1 wakes up from GC pause and sends delayed write with token 33:
    fenced_write(&store, 33, 100);

    printf("Final safe value=%d (elapsed=%llums monotonic)\\n",
           store.value, (unsigned long long)(monotonic_ms() - t0));
    return 0;
}`,
        note: t(
          "লক্ষ্য করো: Client 1 (`token=33`) ঘুম থেকে জেগে পরে রাইট পাঠালেও স্টোরেজ সার্ভার `token < highest_token` চেক করে তা বাতিল করে দিয়েছে! আর সময় মাপতে `CLOCK_REALTIME`-এর বদলে `CLOCK_MONOTONIC` ব্যবহার করা হয়েছে।",
          "Even though paused Client 1 (`token=33`) arrives later, the storage server rejects it via `token < highest_token`, preserving Client 2's value (`200`). Elapsed time uses `CLOCK_MONOTONIC`, immune to NTP backward jumps.",
        ),
        runCmd: "gcc -O2 -Wall fencing_clock.c -o fencing_clock && ./fencing_clock",
      },
      rust: {
        code: `// Simplified Phi Accrual Failure Detector (Database Internals Ch 9, pp. 320-321)
struct PhiAccrualDetector {
    intervals_ms: Vec<f64>,
    last_heartbeat_ms: f64,
}

impl PhiAccrualDetector {
    fn new(samples: Vec<f64>, last_heartbeat_ms: f64) -> Self {
        Self { intervals_ms: samples, last_heartbeat_ms }
    }

    // Approximate tail probability P(X > elapsed) using logistic approx of normal CDF
    fn phi(&self, now_ms: f64) -> f64 {
        let n = self.intervals_ms.len() as f64;
        let mean = self.intervals_ms.iter().sum::<f64>() / n;
        let var = self.intervals_ms.iter().map(|x| (x - mean).powi(2)).sum::<f64>() / n;
        let std_dev = var.sqrt().max(1.0);

        let elapsed = (now_ms - self.last_heartbeat_ms).max(0.0);
        let y = (elapsed - mean) / std_dev;
        // Hayashibara/Akka approximation for P_later = 1 - CDF(elapsed)
        let e = (-y * (1.5976 + 0.070566 * y * y)).exp();
        let p_later = if elapsed > mean { e / (1.0 + e) } else { 1.0 - 1.0 / (1.0 + e) };
        -p_later.max(1e-12).log10()
    }
}

fn main() {
    // Heartbeats normally arrive every ~1000ms (+/- 40ms jitter)
    let det = PhiAccrualDetector::new(vec![980.0, 1020.0, 995.0, 1010.0, 1005.0, 990.0], 10_000.0);
    for now in [11_000.0, 11_080.0, 11_200.0, 11_400.0] {
        let phi = det.phi(now);
        let status = if phi >= 8.0 { "SUSPECTED DEAD" } else { "ALIVE" };
        println!("elapsed={:>4.0}ms -> phi={:>5.2} [{}]", now - 10_000.0, phi, status);
    }
}`,
        note: t(
          "Phi Accrual-এ `phi = -log10(P_later)`: `phi = 1` মানে ভুল সিদ্ধান্তের সম্ভাবনা ১০%, `phi = 3` মানে ০.১%, আর `phi = 8` (Cassandra/Akka ডিফল্ট থ্রেশহোল্ড) মানে নেটওয়ার্ক জ্যাম নয় বরং নোড ক্র্যাশ করার সম্ভাবনা অতি প্রবল!",
          "In Phi Accrual, `phi = -log10(P_later)`: `phi = 1` means ~10% chance of a false mistake, `phi = 3` means ~0.1%, and `phi = 8` (common Cassandra/Akka threshold) flags a confident failure while adapting to network jitter.",
        ),
        runCmd: "rustc -O phi_accrual.rs && ./phi_accrual",
      },
      csharp: {
        code: `using System;
using System.Diagnostics;
using System.Threading;

public readonly record struct TrueTimeInterval(long EarliestMs, long LatestMs);

public sealed class SimulatedTrueTime
{
    private readonly long _uncertaintyMs;
    public SimulatedTrueTime(long uncertaintyMs) => _uncertaintyMs = uncertaintyMs;

    public TrueTimeInterval Now()
    {
        long now = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();
        return new TrueTimeInterval(now - _uncertaintyMs, now + _uncertaintyMs);
    }

    // Google Spanner Commit-Wait (DDIA Ch 8, PDF pp. 316-317):
    // Wait until now.Earliest > commitTs so any later tx gets strictly non-overlapping interval!
    public long CommitWithWait()
    {
        long commitTs = Now().LatestMs;
        var sw = Stopwatch.StartNew(); // Monotonic clock for wait duration!
        while (Now().EarliestMs <= commitTs)
        {
            Thread.Sleep(1);
        }
        sw.Stop();
        Console.WriteLine($"Committed at ts={commitTs} after commit-wait={sw.ElapsedMilliseconds}ms");
        return commitTs;
    }
}

public static class Program
{
    public static void Main()
    {
        var tt = new SimulatedTrueTime(uncertaintyMs: 5); // Spanner keeps epsilon ~1-7ms via GPS+Atomic clocks
        long tx1 = tt.CommitWithWait();
        long tx2 = tt.CommitWithWait();
        Console.WriteLine($"Causal order guaranteed: tx1({tx1}) < tx2({tx2}) => {tx1 < tx2}");
    }
}`,
        note: t(
          "Spanner-এ GPS ও অ্যাটমিক ক্লক থাকায় অনিশ্চয়তা `ε` মাত্র ~1–7ms রাখা সম্ভব হয়; তাই commit-wait করেও ল্যাটেন্সি কম থাকে। সাধারণ NTP সার্ভারে `ε` ১০০–২০০ms হওয়ায় commit-wait অনেক ধীর হতো!",
          "Spanner deploys GPS receivers and atomic clocks in every datacenter to keep uncertainty `ε` down to ~1–7 ms so commit-wait stays fast; with ~100 ms NTP skew, commit-wait would cripple throughput.",
        ),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: t("Partial Failure হলো ডিস্ট্রিবিউটেড সিস্টেমের স্বাভাবিক ধর্ম", "Partial Failures Are Nondeterministic"),
        detail: t(
          "নেটওয়ার্কে কোনো রিকোয়েস্টের উত্তর না এলে তুমি কখনোই নিশ্চিত হতে পারো না রিমোট নোড ক্র্যাশ করেছে নাকি প্যাকেট পথে আটকে আছে — তাই সব প্রোটোকলকে টাইমআউট ও রিট্রাইয়ের অনিশ্চয়তা ধরে ডিজাইন করতে হয়।",
          "When a network call times out, you cannot distinguish a crashed node from a lost reply or slow switch—protocols must treat timeouts as guesses, not truth.",
        ),
      },
      {
        title: t("সময় মাপতে `CLOCK_MONOTONIC`, অর্ডারিং-এ লজিক্যাল ক্লক বা TrueTime", "Monotonic for Durations, Logical Clocks/TrueTime for Ordering"),
        detail: t(
          "`CLOCK_REALTIME` NTP সিঙ্কে পেছনে লাফাতে পারে এবং মেশিনভেদে স্কিউ হয়; তাই টাইমআউট মাপতে সবসময় Monotonic Clock আর ইভেন্ট অর্ডারিং-এ Logical Clock (অথবা TrueTime commit-wait) ব্যবহার করো।",
          "Never measure timeouts with `CLOCK_REALTIME` (it jumps backward on NTP sync), and never trust raw wall clocks for Last-Write-Wins causal ordering.",
        ),
      },
      {
        title: t("Process Pause + Lease ভাঙতে Fencing Token অপরিহার্য", "Fencing Tokens Defeat Process-Pause Zombie Writers"),
        detail: t(
          "GC pause বা VM freeze যেকোনো লাইনে প্রসেসকে থামিয়ে দিতে পারে। ক্লায়েন্ট-সাইড লিজ চেক অকেজো; স্টোরেজ সার্ভারকেই মনোটনিক Fencing Token যাচাই করে পুরোনো রাইট বাতিল করতে হবে।",
          "Because GC pauses can freeze a thread right after checking a lease, only a server-enforced monotonic Fencing Token prevents a zombie writer from corrupting data.",
        ),
      },
      {
        title: t("Safety সর্বদা অটুট, Liveness শর্তসাপেক্ষ", "Safety Always Holds; Liveness Needs Recovery"),
        detail: t(
          "Safety ('কোনো ভুল ফল ফিরবে না') নেটওয়ার্ক বিচ্ছিন্ন থাকলেও ভাঙা যাবে না; Liveness ('অবশেষে উত্তর মিলবে') কেবল মেজরিটি নোড সুস্থ ও নেটওয়ার্ক ঠিক থাকলে প্রতিশ্রুত হয়।",
          "Safety ('nothing bad happens') must hold even during partitions; Liveness ('something good eventually happens') holds once a majority is reachable.",
        ),
      },
    ],
    tradeoffs: [
      {
        label: t("মনোটনিক ঘড়ির API", "Monotonic Clock API"),
        c: t("`clock_gettime(CLOCK_MONOTONIC, &ts)` — সরাসরি কার্নেল vDSO কল", "`clock_gettime(CLOCK_MONOTONIC, &ts)` via fast vDSO syscall"),
        rust: t("`std::time::Instant::now()` — টাইপ-সেফ মনোটনিক `Duration`", "`std::time::Instant::now()` with type-safe monotonic `Duration`"),
        csharp: t("`Stopwatch.GetTimestamp()` / `TimeProvider.GetTimestamp()` (কখনোই `DateTime.Now` নয়)", "`Stopwatch.GetTimestamp()` / `TimeProvider` (never `DateTime.Now`)"),
      },
      {
        label: t("GC Pause ঝুঁকি", "GC Pause Risk"),
        c: t("শূন্য GC pause (তবে OS swap, page fault বা CPU starvation পজ হতে পারে)", "Zero GC pauses (still subject to OS swap, disk I/O & scheduler preemption)"),
        rust: t("শূন্য GC pause + নির্ধারিত মেমোরি লাইফটাইম — টেইল ল্যাটেন্সিতে সেরা", "Zero GC pauses + deterministic drop — ideal for low tail latency"),
        csharp: t("Server GC ও Gen2 pause হতে পারে — লিজ টাইমআউট ও Fencing Token আবশ্যক", "Server GC / Gen2 pauses possible — fencing tokens & GC-aware drain essential"),
      },
      {
        label: t("বাইজেন্টাইন বনাম ক্র্যাশ-রিকভারি খরচ", "Byzantine vs. Crash-Recovery Overhead"),
        c: t("ক্রিপ্টোগ্রাফিক সিগনেচার + `3f+1` কোয়োরাম ও `O(N²)` মেসেজ অত্যন্ত ব্যয়বহুল", "Crypto verification + `3f+1` nodes & `O(N²)` messages add high latency"),
        rust: t("মেমোরি-সেফ পার্সিং ও স্ট্রং টাইপস ক্র্যাশ/করপশন বাগ কমায় (`2f+1` Raft/Paxos)", "Memory-safe parsing reduces bug-induced corruption in `2f+1` Crash-Recovery"),
        csharp: t("এন্টারপ্রাইজ ক্লাস্টারে সাধারণত Crash-Recovery + TLS + ইনপুট ভ্যালিডেশন", "Datacenter services rely on Crash-Recovery + TLS + server-side validation"),
      },
    ],
    quiz: [
      {
        id: "ddia-faults-q1",
        question: t(
          "একটি রিকোয়েস্টের টাইমআউট বা ল্যাটেন্সি মাপতে `CLOCK_REALTIME` (`DateTime.UtcNow`) ব্যবহার না করে কেন সবসময় **`CLOCK_MONOTONIC`** (`Stopwatch` / `Instant::now()`) ব্যবহার করা উচিত?",
          "Why must you always use a **monotonic clock** (`CLOCK_MONOTONIC` / `Instant::now()` / `Stopwatch`) instead of a time-of-day clock (`CLOCK_REALTIME`) to measure timeouts and elapsed durations?",
        ),
        options: [
          t("কারণ Monotonic Clock সব মেশিনে জিপিএস দিয়ে সিঙ্ক করা থাকে", "Because monotonic clocks are synchronized globally across all servers via GPS"),
          t("কারণ Time-of-Day ঘড়ি NTP সিঙ্কের সময় **পেছনে লাফ (jump backwards)** দিতে পারে, ফলে `end - start` ঋণাত্মক হয়ে টাইমআউট লজিক ভেঙে যায়; Monotonic Clock কখনো পেছনে যায় না!", "Because time-of-day clocks can **jump backwards** during NTP sync, producing negative durations and broken timeouts, whereas monotonic clocks strictly move forward"),
          t("কারণ Time-of-Day ঘড়িতে মিলিসেকেন্ড পাওয়া যায় না", "Because time-of-day clocks only have 1-minute resolution"),
          t("কারণ Monotonic Clock দুই মেশিনের ইভেন্ট অর্ডার করার জন্য তৈরি", "Because monotonic clocks are designed to compare timestamps across different machines"),
        ],
        correctIndex: 1,
        explanation: t(
          "DDIA Ch 8 (PDF pp. 310–311): Time-of-Day ঘড়ি NTP স্টেপ অ্যাডজাস্টমেন্টে পেছনে লাফাতে পারে; Monotonic Clock কেবল সামনেই এগোয় (সর্বোচ্চ ০.০৫% slew হয়), তাই একই মেশিনে সময় ব্যবধান মাপার একমাত্র নিরাপদ উপায়।",
          "Time-of-day clocks can be forcibly reset backward by NTP. Monotonic clocks are guaranteed to move forward on a given node, making them the only safe choice for measuring elapsed intervals.",
        ),
      },
      {
        id: "ddia-faults-q2",
        question: t(
          "Cassandra-র মতো সিস্টেমে **Last-Write-Wins (LWW)**-এ নোডের স্থানীয় Time-of-Day টাইমস্ট্যাম্প ব্যবহার করলে কেন একটি **পরে ঘটা** রাইটও নিঃশব্দে মুছে যেতে পারে (DDIA Fig 8-3)?",
          "Why can **Last-Write-Wins (LWW)** using local time-of-day timestamps silently drop a causally **later** write (DDIA Fig 8-3)?",
        ),
        options: [
          t("কারণ LWW সবসময় সবচেয়ে ছোট টাইমস্ট্যাম্পটিকে রাখে", "Because LWW always keeps the smallest timestamp"),
          t("কারণ TCP প্যাকেটগুলো সবসময় উল্টো ক্রমে আসে", "Because TCP always reverses packet order"),
          t("কারণ LWW কেবল সিঙ্গেল-নোড ডেটাবেসে কাজ করে", "Because LWW only operates on single-node databases"),
          t("কারণ দুটি নোডের NTP ঘড়িতে কয়েক মিলিসেকেন্ড স্কিউ থাকায় যে নোডের ঘড়ি একটু পিছিয়ে, তার পরে করা রাইটটি **ছোট টাইমস্ট্যাম্প** পায় এবং প্রথম রাইটের কাছে হেরে গিয়ে নিঃশব্দে বাদ পড়ে!", "Because even a few milliseconds of NTP clock skew can give a causally later write on a lagging node an **earlier timestamp**, causing replicas to discard it silently"),
        ],
        correctIndex: 3,
        explanation: t(
          "DDIA Ch 8 (PDF pp. 314–315): মাত্র 3 ms ক্লক স্কিউ থাকলেও Client B-এর পরের রাইট (`42.003s`) Client A-এর আগের রাইট (`42.004s`)-এর কাছে হেরে গিয়ে কোনো এরর ছাড়াই হারিয়ে যায়!",
          "With just 3 ms of clock skew, a causally subsequent write can receive a lower timestamp and be silently dropped by LWW without reporting any error.",
        ),
      },
      {
        id: "ddia-faults-q3",
        question: t(
          "একটি লক-হোল্ডার ক্লায়েন্টে দীর্ঘ **GC Pause** হওয়ার পর সে জেগে উঠে মেয়াদোত্তীর্ণ লিজ নিয়ে যেন স্টোরেজ ডেটা ওভাররাইট করতে না পারে, তার সবচেয়ে নির্ভরযোগ্য সমাধান কী?",
          "What is the only reliable way to prevent a lock holder that wakes up from a long **GC pause** from overwriting storage under an expired lease?",
        ),
        options: [
          t("**Fencing Token**: লক সার্ভিস প্রতিবার লক গ্রান্টে একটি মনোটনিক্যালি ক্রমবর্ধমান টোকেন দেবে, আর **স্টোরেজ সার্ভার নিজে** আগের দেখা সর্বোচ্চ টোকেনের চেয়ে ছোট টোকেনযুক্ত যেকোনো রাইট প্রত্যাখ্যান করবে!", "**Fencing Tokens**: the lock service issues a monotonically increasing token on every grant, and the **storage server itself** rejects any write carrying a lower token than one it has already seen"),
          t("রাইট করার ঠিক আগের লাইনে ক্লায়েন্টে `if (now < lease_expiry)` চেক বসানো", "Checking `if (now < lease_expiry)` on the client right before writing"),
          t("GC Pause পুরোপুরি বন্ধ করতে সব সার্ভার প্রতি মিনিটে রিবুট করা", "Rebooting every server every minute to prevent GC"),
          t("লিজের মেয়াদ ১ সেকেন্ড থেকে বাড়িয়ে ১ ঘণ্টা করে দেওয়া", "Increasing the lease timeout from 1 second to 1 hour"),
        ],
        correctIndex: 0,
        explanation: t(
          "DDIA Ch 8 (PDF pp. 324–326): ক্লায়েন্ট-সাইড চেকের পরপরই প্রসেস পজ বা নেটওয়ার্ক ডিলে হতে পারে। তাই স্টোরেজ সার্ভারের নিজস্ব Fencing Token যাচাই ছাড়া জম্বি রাইট ঠেকানো অসম্ভব।",
          "A pause or network delay can strike right after a client-side check. Only storage-side enforcement of monotonically increasing fencing tokens guarantees safety.",
        ),
      },
      {
        id: "ddia-faults-q4",
        question: t(
          "Google Spanner-এর **TrueTime API** কীভাবে ক্রস-ডেটাসেন্টার স্ন্যাপশট আইসোলেশনে কজাল অর্ডার নিশ্চিত করে (DDIA Ch 8, PDF pp. 316–317)?",
          "How does Google Spanner's **TrueTime API** guarantee causal ordering for global snapshots across datacenters (DDIA Ch 8, PDF pp. 316–317)?",
        ),
        options: [
          t("সব ডেটাসেন্টারে একটি সিঙ্গেল মাস্টার ক্লক থেকে প্রতি ন্যানোসেকেন্ডে NTP পুল করে", "By polling a single central NTP server every nanosecond"),
          t("কোনো ঘড়ি ছাড়াই শুধু র‍্যান্ডম UUID তৈরি করে", "By generating random UUIDs with no physical clocks"),
          t("এটি `[earliest, latest]` কনফিডেন্স ইন্টারভাল রিটার্ন করে এবং ট্রানজ্যাকশন কমিট প্রকাশের আগে সেই অনিশ্চয়তা-উইন্ডো অপেক্ষা (**commit-wait**) করে, যাতে পরের ট্রানজ্যাকশনের ইন্টারভাল আগেরটির সাথে ওভারল্যাপ না করে!", "It exposes an explicit `[earliest, latest]` confidence interval and performs a **commit-wait** across that uncertainty window so subsequent transactions get strictly non-overlapping timestamps"),
          t("অনিশ্চয়তা বাড়লে সব নোডকে বাইজেন্টাইন মোডে সুইচ করে", "By switching all nodes to PBFT whenever clock drift increases"),
        ],
        correctIndex: 2,
        explanation: t(
          "DDIA Ch 8 (PDF p. 317): যদি `A_latest < B_earliest` হয়, তবে নিশ্চিতভাবে B ঘটেছে A-র পরে। Commit-wait করে Spanner দুটি কজালি যুক্ত ট্রানজ্যাকশনের ইন্টারভাল ওভারল্যাপ হওয়া ঠেকায়।",
          "Waiting out the uncertainty window (`commit-wait`) guarantees that any causally later transaction starts after `A_latest`, making its interval strictly greater (`A_latest < B_earliest`).",
        ),
      },
      {
        id: "ddia-faults-q5",
        question: t(
          "বাইনারি হার্ড টাইমআউটের তুলনায় **Phi Accrual (φ-Accrual) Failure Detector** (Database Internals Ch 9, PDF pp. 320–321)-এর মূল সুবিধা কী?",
          "What is the primary advantage of a **Phi Accrual (φ-Accrual) Failure Detector** (Database Internals Ch 9, PDF pp. 320–321) over a fixed binary timeout?",
        ),
        options: [
          t("এটি অ্যাসিঙ্ক্রোনাস নেটওয়ার্কে ১০০% নিখুঁত (perfect) ফেলিওর ডিটেকশন দেয়", "It achieves a 100% perfect failure detector even in an asynchronous network"),
          t("এটি সাম্প্রতিক হার্টবিট আসার সময়ের পরিসংখ্যান (mean/variance) থেকে কন্টিনিউয়াস সন্দেহ-মাত্রা **φ** হিসাব করে, ফলে নেটওয়ার্কের জ্যাম/জিটার অনুযায়ী স্বয়ংক্রিয়ভাবে খাপ খাইয়ে নিয়ে মিথ্যা ফেইলওভার কমায়!", "It samples recent heartbeat arrival intervals to compute a continuous suspicion level **φ**, dynamically adapting to network jitter and reducing false failovers"),
          t("এতে কোনো হার্টবিট বা পিং মেসেজ পাঠাতে হয় না", "It requires zero heartbeat messages over the network"),
          t("এটি কেবল Byzantine fault শনাক্ত করার জন্য তৈরি", "It is designed exclusively for detecting malicious Byzantine nodes"),
        ],
        correctIndex: 1,
        explanation: t(
          "Database Internals pp. 320–321: হার্ড ডেডলাইন নেটওয়ার্ক সামান্য স্লো হলেই ফলস পজিটিভ দেয়; φ-Accrual স্লাইডিং উইন্ডো থেকে প্রবাবিলিটি ডিস্ট্রিবিউশন অনুমান করে কন্টিনিউয়াস স্কোর দেয়, যা অ্যাপ্লিকেশন নিজের থ্রেশহোল্ড অনুযায়ী ব্যবহার করে।",
          "Phi Accrual replaces rigid binary up/down deadlines with a continuous suspicion score derived from recent arrival statistics, letting systems adapt to changing network conditions.",
        ),
      },
      {
        id: "ddia-faults-q6",
        question: t(
          "ডিস্ট্রিবিউটেড অ্যালগরিদমে **Safety** এবং **Liveness** প্রপার্টির (DDIA Ch 8, PDF pp. 330–331) মধ্যে সঠিক পার্থক্য কোনটি?",
          "Which statement accurately contrasts **Safety** vs. **Liveness** properties in distributed algorithms (DDIA Ch 8, PDF pp. 330–331)?",
        ),
        options: [
          t("Safety মানে সিস্টেম দ্রুত উত্তর দেবে, আর Liveness মানে ডেটা এনক্রিপ্টেড থাকবে", "Safety means low latency; Liveness means TLS encryption"),
          t("Eventual Consistency একটি Safety প্রপার্টি, আর Fencing Token-এর Uniqueness একটি Liveness প্রপার্টি", "Eventual consistency is a Safety property; fencing-token uniqueness is a Liveness property"),
          t("নেটওয়ার্ক পার্টিশন হলে Safety ভাঙা যায়, কিন্তু Liveness কখনোই ভাঙা যাবে না", "Safety may be violated during network partitions, whereas Liveness must always hold"),
          t("**Safety** ('কোনো ভুল ঘটবে না', যেমন ইউনিক ফেন্সিং টোকেন) কখনোই ভাঙা যাবে না — ভাঙলে নির্দিষ্ট মুহূর্তে ক্ষতি স্থায়ী হয়ে যায়; আর **Liveness** ('অবশেষে ভালো কিছু ঘটবে', যেমন Availability বা Eventual Consistency) সাময়িকভাবে না থাকলেও নেটওয়ার্ক ঠিক হলে পূরণ হতে পারে!", "**Safety** ('nothing bad happens', e.g. unique fencing tokens) must ALWAYS hold because a violation is irreversible; **Liveness** ('something good eventually happens', e.g. availability / eventual consistency) can be delayed until the network recovers"),
        ],
        correctIndex: 3,
        explanation: t(
          "DDIA Ch 8 (PDF pp. 330–331): Safety প্রপার্টি একবার লঙ্ঘিত হলে তা আর ফেরানো যায় না; তাই কনসেন্সাস অ্যালগরিদম সব অবস্থাতেই Safety রক্ষা করে, আর Liveness-এর জন্য 'মেজরিটি নোড সচল থাকলে ও নেটওয়ার্ক ঠিক হলে' শর্ত রাখে।",
          "Safety violations happen at a specific instant and cannot be undone, so distributed algorithms preserve Safety under all faults while conditioning Liveness on partial synchrony and a healthy majority.",
        ),
      },
    ],
    furtherReading: [
      {
        title: "Designing Data-Intensive Applications (DDIA, 2017 Final Ed.)",
        author: "Martin Kleppmann",
        section: t(
          "Ch 8: The Trouble with Distributed Systems (Partial Failures, Unreliable Networks, Monotonic vs Time-of-Day Clocks, TrueTime, Process Pauses, Fencing Tokens, Byzantine Faults, Safety & Liveness — PDF পৃ. ২৯৫–৩৪২, বই পৃ. ২৭৩–৩২০)",
          "Ch 8: The Trouble with Distributed Systems (Partial Failures, Unreliable Networks, Monotonic vs. Time-of-Day Clocks, TrueTime, Process Pauses, Fencing Tokens, Byzantine Faults, Safety & Liveness — PDF pp. 295–342, book pp. 273–320)",
        ),
      },
      {
        title: "Database Internals",
        author: "Alex Petrov",
        section: t(
          "Ch 8: Introduction and Overview (Distributed Failure Models & FLP — PDF পৃ. ২৭৯–৩১০) এবং Ch 9: Failure Detection (Heartbeats, SWIM Outsourced Heartbeats, Phi-Accrual Failure Detector, Gossip, FUSE — PDF পৃ. ৩১১–৩২৬)",
          "Ch 8: Introduction and Overview (Distributed Failure Models & FLP — PDF pp. 279–310) & Ch 9: Failure Detection (Heartbeats, SWIM Outsourced Heartbeats, Phi-Accrual Failure Detector, Gossip, FUSE — PDF pp. 311–326)",
        ),
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে: ডিস্ট্রিবিউটেড ফেলিওর মডেলের ৫টি মূল ধারণা", "Before You Start: 5 Core Failure-Model Concepts"),
        intro: t("ক্লাস্টারের বাগ ও অ্যালগরিদম বুঝতে এই পাঁচটি শব্দ তোমার ভিত্তি তৈরি করবে।", "Anchor yourself in these five distributed systems terms before diving into clocks and locks."),
        terms: [
          { term: "Partial Failure", meaning: t("সিস্টেমের কিছু অংশ সুস্থ থেকেও কিছু নোড বা লিংক অনির্দেশ্যভাবে ফেল বা ধীর হয়ে যাওয়া।", "Nondeterministic failure of a subset of nodes or links while the rest of the system keeps running.") },
          { term: "Partially Synchronous Model", meaning: t("বেশিরভাগ সময় নেটওয়ার্ক স্বাভাবিক থাকে, কিন্তু মাঝে মাঝে অসীম বিলম্ব ও পজ হতে পারে — বাস্তব ইন্টারনেটের সবচেয়ে যথার্থ মডেল।", "The realistic model: mostly well-behaved networks and clocks punctuated by periods of unbounded delay or pauses.") },
          { term: "Phi Accrual (φ-Accrual)", meaning: t("বাইনারি UP/DOWN-এর বদলে হার্টবিট পরিসংখ্যান থেকে ক্রমাগত সন্দেহ-মাত্রা φ বের করা।", "Adaptive failure detector outputting a continuous suspicion score φ from recent heartbeat arrival distributions.") },
          { term: "Fencing Token", meaning: t("লক সার্ভিস প্রদত্ত ক্রমবর্ধমান সংখ্যা যা স্টোরেজ সার্ভার যাচাই করে পুরোনো (পজ হওয়া) ক্লায়েন্টের রাইট ঠেকায়।", "Monotonically increasing number issued on each lock grant and validated by the storage server to block zombie writes.") },
          { term: "Byzantine Fault", meaning: t("নোড শুধু ক্র্যাশ নয়, বরং মিথ্যা, বিকৃত বা ম্যালিশিয়াস মেসেজ পাঠানো (যেমন ব্লকচেইন বা রেডিয়েশন-আক্রান্ত এভিওনিক্স)।", "Arbitrary or malicious node behavior—lying or forging messages—beyond simple crash-stop/crash-recovery.") },
        ],
      },
      naiveExample: {
        heading: t("নাইভ কোড: `DateTime.UtcNow` দিয়ে লিজ টাইমআউট মাপা + Fencing Token ছাড়া লক!", "Naive Code: Measuring Leases With Wall-Clock Time & No Fencing Token"),
        intro: t("অনেক ডেভেলপার Redis `SET NX EX` বা ডেটাবেস লক নিয়ে নিচের মতো কোড লেখেন — দেখো একসাথে দুটি মারাত্মক ফাঁদ কীভাবে ডেটা নষ্ট করে:", "Many developers guard a shared resource with a distributed lock and a wall-clock check like this—watch two fatal flaws collide:"),
        lang: "csharp",
        code: `async Task UpdateLedgerNaiveAsync(ILockService lockSvc, IStorage storage, string data)
{
    var leaseUntil = DateTime.UtcNow.AddSeconds(10); // BUG 1: Time-of-day clock!
    if (!await lockSvc.TryAcquireAsync("ledger-lock", TimeSpan.FromSeconds(10)))
        return;

    // Suppose NTP jumps clock back 20s OR a 15-second Gen2 GC pause strikes here!
    if (DateTime.UtcNow < leaseUntil) // Looks valid to the paused thread!
    {
        // BUG 2: No fencing token checked by storage!
        await storage.OverwriteAsync("ledger.dat", data);
    }
}`,
        output: `Client 1 pauses 15s -> Lock expires -> Client 2 acquires lock & writes "v2"
Client 1 resumes -> passes stale check -> overwrites "ledger.dat" with stale "v1"!`,
        whyItFailed: [
          t("`DateTime.UtcNow` (wall-clock) NTP সিঙ্কে পেছনে লাফাতে পারে, ফলে লিজ শেষ হওয়ার পরও `UtcNow < leaseUntil` সত্য থেকে যেতে পারে।", "`DateTime.UtcNow` is a time-of-day clock that can jump backward on NTP adjustment, fooling lease expiry checks."),
          t("`if` চেক আর `OverwriteAsync()`-এর মাঝেই GC pause বা নেটওয়ার্ক ডিলে ঘটতে পারে (TOCTOU race)।", "A GC pause or packet queue delay can occur right between the `if` check and the write landing on storage."),
          t("স্টোরেজ সার্ভার কোনো Fencing Token যাচাই না করায় মেয়াদোত্তীর্ণ লিজধারী Client 1 নতুন ডেটা মুছে ফেলেছে!", "Without server-side Fencing Token validation, storage cannot tell Client 1's zombie write from a valid owner."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: টাইমআউট ও লিজ সময়সীমা মাপতে Monotonic Clock ব্যবহার", "Step 1: Switch Local Duration Checks to a Monotonic Clock"),
          explain: t("লোকাল টাইমআউট বা সার্কিট-ব্রেকারের সময় মাপতে কখনোই ক্যালেন্ডার ঘড়ি নয় — সবসময় `Stopwatch` / `Instant::now()` / `CLOCK_MONOTONIC` ব্যবহার করো।", "Always track local timeouts, heartbeats, and retry budgets with a monotonic clock so NTP steps never invert durations."),
          lang: "rust",
          code: `use std::time::{Duration, Instant};

let deadline = Instant::now() + Duration::from_secs(10);
// Monotonic: NTP backward jumps CANNOT extend this deadline!
if Instant::now() < deadline {
    // Still only an optimization — never rely on this alone for safety!
}`,
          output: `Monotonic deadline armed (immune to NTP wall-clock jumps)`,
          breakdown: [
            t("`Instant::now()` অপারেটিং সিস্টেমের মনোটনিক ক্লক পড়ে।", "`Instant::now()` reads the OS monotonic clock."),
            t("এটি অকারণে মেয়াদোত্তীর্ণ রিকোয়েস্ট পাঠানো কমায়, তবে একাই ডেটা সেফটি নিশ্চিত করে না।", "It avoids obviously expired work, though safety still requires server-side fencing."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: লক সার্ভিস থেকে মনোটনিক Fencing Token নেওয়া", "Step 2: Obtain a Monotonic Fencing Token From the Lock Service"),
          explain: t("ZooKeeper (`zxid`), etcd (`revision`), বা ডেটাবেস সিকুয়েন্স প্রতিবার নতুন লক গ্রান্টে একটি কঠোরভাবে ক্রমবর্ধমান `uint64_t` টোকেন দেয়।", "Consensus-backed lock services (ZooKeeper `zxid`, etcd `revision`) return a strictly increasing fencing token with every lease."),
          lang: "c",
          code: `typedef struct {
    uint64_t fencing_token; // Monotonically increasing across all lock grants
    uint64_t lease_ms;
} LeaseGrant;

// Grant #1 -> token=33 (Client 1)
// Grant #2 -> token=34 (Client 2, after Client 1 paused)`,
          output: `LeaseGrant { fencing_token: 33 } -> later expired -> LeaseGrant { fencing_token: 34 }`,
          breakdown: [
            t("টোকেনটি লক সার্ভিসের কনসেন্সাস লগ (যেমন Raft/Zab) থেকে তৈরি হয়, স্থানীয় ঘড়ি থেকে নয়!", "The token comes from the lock service's consensus log, never from a wall clock."),
            t("একটি টোকেন একবার ইস্যু হলে পরের লিজ সবসময় তার চেয়ে বড় টোকেন পায়।", "Every subsequent lease strictly exceeds all prior tokens."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: স্টোরেজ সার্ভারে Atomic Fencing Guard প্রয়োগ", "Step 3: Enforce the Fencing Token Atomically on the Storage Server"),
          explain: t("স্টোরেজ সার্ভার প্রতিটি রাইটের সাথে আসা টোকেনটি সংরক্ষিত `highest_token`-এর সাথে তুলনা করে। পুরোনো টোকেন এলেই HTTP `409 Conflict` / `ErrStaleToken` ফিরিয়ে দেয়।", "The storage server atomically checks `incoming_token >= current_token` (or SQL `WHERE fencing_token < @newToken`) before mutating state."),
          lang: "csharp",
          code: `// In PostgreSQL/SQL Server, enforce fencing directly in the UPDATE predicate:
const string sql = @"
    UPDATE ledger_state
       SET payload = @payload, fencing_token = @token
     WHERE id = @id AND fencing_token <= @token;";
// Rows affected == 0 => Zombie writer blocked cleanly!`,
          output: `Client 2 (token=34): 1 row updated.
Client 1 (token=33): 0 rows updated -> StaleFencingTokenException!`,
          breakdown: [
            t("চেক এবং আপডেট একই অ্যাটমিক SQL স্টেটমেন্টে হওয়ায় কোনো রেস কন্ডিশন নেই।", "Checking and updating in a single atomic statement eliminates TOCTOU races."),
            t("স্টোরেজ নিজেই গার্ড করায় ক্লায়েন্টের GC pause বা নেটওয়ার্ক ডিলে আর ডেটা নষ্ট করতে পারে না!", "Because storage enforces the guard, client GC pauses and delayed packets become harmless."),
          ],
        },
      ],
      symbolWarning: {
        title: t("সতর্কতা: যে ৩টি টাইম ও লক সিগন্যাল প্রোডাকশনে সবচেয়ে বেশি বাগ তৈরি করে", "Warning: 3 Time & Lock Signals That Commonly Cause Production Outages"),
        items: [
          {
            symbol: "CLOCK_REALTIME / DateTime.UtcNow",
            context: t("টাইমআউট, লিজ বা LWW অর্ডারিং", "Timeouts, leases, or LWW ordering"),
            meaning: t("NTP সিঙ্কে পেছনে লাফাতে পারে এবং সার্ভারভেদে স্কিউ থাকে — কখনোই সময় ব্যবধান বা কজাল অর্ডারিংয়ে অন্ধভাবে বিশ্বাস কোরো না!", "Can jump backward on NTP sync and drifts across hosts—never trust it for timeouts or causal LWW."),
          },
          {
            symbol: "Redlock / Lease Without Fencing",
            context: t("Redis-ভিত্তিক ডিস্ট্রিবিউটেড লক", "Redis-based distributed locks"),
            meaning: t("DDIA-র লেখক Martin Kleppmann দেখিয়েছেন: Fencing Token ছাড়া যেকোনো লিজ-ভিত্তিক লক (যেমন Redlock) GC pause-এ কেবল efficiency দেয়, **correctness (safety)** নয়!", "As Kleppmann proved, a lease lock without fencing tokens can optimize efficiency (avoid duplicate work) but cannot guarantee safety across process pauses."),
          },
          {
            symbol: "Timeout == Node Dead",
            context: t("ক্লাস্টার ফেইলওভার ও অটো-রিকভারি", "Cluster failover logic"),
            meaning: t("টাইমআউট কেবল 'উত্তর পাইনি' জানায় — নোডটি হয়তো এখনো বেঁচে আছে এবং ক্লায়েন্টের রাইট নিচ্ছে (split-brain ঝুঁকি)!", "A timeout only means 'no reply yet'—the node may still be alive and serving traffic, risking split-brain."),
          },
        ],
      },
      expressionInspector: [
        {
          expr: "clock_gettime(CLOCK_MONOTONIC, &ts)",
          type: "int (POSIX syscall / vDSO)",
          value: "monotonically non-decreasing timespec",
          explanation: t("একই মেশিনে দুটি সময়ের ব্যবধান মাপতে নিরাপদ; NTP কেবল গতি সামান্য স্লু (≤0.05%) করতে পারে, পেছনে লাফাতে পারে না।", "Safe for measuring elapsed intervals on one host; NTP can slew its rate slightly (≤0.05%) but never step it backward."),
        },
        {
          expr: "TrueTime.now() -> [earliest, latest]",
          type: "TimeInterval { earliest: u64, latest: u64 }",
          value: "[t - ε, t + ε] (ε ≈ 1–7 ms in Spanner)",
          explanation: t("প্রকৃত ভৌত সময় এই ইন্টারভালের ভেতরেই আছে; `A.latest < B.earliest` হলেই নিশ্চিত `A` আগে ঘটেছে।", "Guarantees true physical time lies inside `[earliest, latest]`; if `A.latest < B.earliest`, then `A` definitely preceded `B`."),
        },
        {
          expr: "phi = -log10(P_later(t_now - t_last))",
          type: "f64 (suspicion score)",
          value: "0.0 → ∞ (threshold ≈ 8.0)",
          explanation: t("যত বেশি সময় হার্টবিট না আসে, `P_later` তত শূন্যের কাছাকাছি যায় এবং `phi` লগারিদমিকভাবে বাড়ে।", "As time without a heartbeat grows, `P_later` shrinks toward zero and `phi` rises logarithmically."),
        },
      ],
      traps: [
        {
          title: t("ফাঁদ ১: ক্লায়েন্টের `Date.now()` / `DateTime.UtcNow` দিয়ে ডিস্ট্রিবিউটেড ইভেন্ট সর্ট করা", "Trap 1: Ordering Distributed Events by Local Wall-Clock Timestamps"),
          severity: "crash",
          lang: "csharp",
          incorrectCode: `// Two app servers write events to Cassandra/KV with local wall clock:
var ev = new Event(Key: "order:42", Status: "PAID", Ts: DateTimeOffset.UtcNow.ToUnixTimeMilliseconds());
// Server B's clock lags 15ms behind Server A -> "PAID" gets LOWER timestamp than "CREATED"!`,
          errorOutput: `LWW conflict resolution keeps "CREATED" (ts=10015) and silently drops "PAID" (ts=10000)!`,
          correctCode: `// Use a single-leader sequence number, Lamport clock, or state-machine version check (CAS):
await db.UpdateIfVersionMatchesAsync(key: "order:42", expectedVersion: 1, newStatus: "PAID");`,
          explanation: t("ক্লক স্কিউয়ের কারণে পরে ঘটা ইভেন্ট ছোট টাইমস্ট্যাম্প পেতে পারে। স্টেট ট্রানজিশনের জন্য সবসময় ভার্সন নম্বর (CAS) বা লজিক্যাল ক্লক ব্যবহার করো।", "Clock skew can assign an older timestamp to a causally newer event. Use version-checked CAS or logical clocks for state transitions."),
        },
        {
          title: t("ফাঁদ ২: ছোট হার্ড টাইমআউটে অটোমেটিক ফেইলওভার চালানো", "Trap 2: Aggressive Hard Timeouts Triggering Failover Storms"),
          severity: "perf",
          lang: "c",
          incorrectCode: `// 200ms fixed timeout on a busy multi-tenant network:
if (elapsed_ms > 200) {
    declare_node_dead_and_rebalance(peer_id); // Massive data migration starts!
}`,
          errorOutput: `Brief 250ms switch microburst -> 3 healthy nodes declared dead -> rebalance traffic melts cluster!`,
          correctCode: `// Use Phi Accrual suspicion score OR SWIM indirect ping probes before marking dead:
if (phi_accrual_score(peer_id, now_ms) > 8.0 && indirect_probes_failed(peer_id)) {
    mark_peer_suspected_then_dead(peer_id);
}`,
          explanation: t("DDIA Ch 8 (PDF p. 305): অতিরিক্ত ছোট টাইমআউট সামান্য নেটওয়ার্ক জ্যামেই সুস্থ নোডকে মৃত বানিয়ে ক্যাসকেডিং ওভারলোড তৈরি করে।", "Overly aggressive timeouts misdiagnose brief jitter as crashes, launching expensive failovers that overload the surviving cluster."),
        },
        {
          title: t("ফাঁদ ৩: শুধু রিসোর্স-লকের ওপর ভরসা করে স্টোরেজ লেয়ারে Fencing না রাখা", "Trap 3: Trusting a Distributed Lock Service Without Storage-Side Fencing"),
          severity: "security",
          lang: "rust",
          incorrectCode: `let _lease = lock_service.acquire("billing_job", Duration::from_secs(30))?;
// Thread freezes 40s due to swap thrashing / VM live migration...
storage.write_without_token("invoice_99", amount)?; // Corrupts new leader's write!`,
          errorOutput: `Double-billed customer & corrupted invoice state after VM pause!`,
          correctCode: `let lease = lock_service.acquire("billing_job", Duration::from_secs(30))?;
// Pass lease.fencing_token to storage; storage rejects if token < highest_seen!
storage.write_fenced("invoice_99", amount, lease.fencing_token)?;`,
          explanation: t("DDIA Ch 8 (PDF p. 325): স্টোরেজ যদি নিজে Fencing Token যাচাই না করে (অথবা প্রতি ফাইল নামে ইউনিক টোকেন না থাকে), তবে প্রসেস পজে লক ভেঙে ডেটা করাপশন অনিবার্য।", "Unless the storage server enforces the fencing token (or incorporates it into immutable filenames/CAS predicates), process pauses can break mutual exclusion."),
        },
      ],
      advancedDive: {
        heading: t("ডিপ ডাইভ: সিস্টেম মডেল, GC-অ্যাওয়ার ট্রাফিক ড্রেইনিং ও কখন BFT লাগে", "Deep Dive: System Models, GC-Aware Traffic Draining & When BFT Matters"),
        intro: t("বাস্তব ডিস্ট্রিবিউটেড ইঞ্জিনিয়ারিংয়ে কীভাবে ফেলিওর মডেল বাছা হয় এবং GC পজের প্রভাব কমানো হয়:", "How distributed engineers formalize failure models and tame runtime pauses in production:"),
        blocks: [
          {
            title: t("১. তিনটি টাইমিং মডেল ও তিনটি নোড ফেলিওর মডেল (DDIA PDF pp. 328–329)", "1. Three Timing Models & Three Node Fault Models (DDIA PDF pp. 328–329)"),
            body: t("টাইমিং মডেল: **Synchronous** (সীমিত বিলম্ব — বাস্তবে বিরল), **Partially Synchronous** (বেশিরভাগ সময় স্বাভাবিক কিন্তু মাঝে মাঝে অসীম ডিলে — বাস্তব ডেটাসেন্টার), এবং **Asynchronous** (কোনো ঘড়ি বা সময়সীমা নেই)। নোড মডেল: **Crash-Stop** (মরলে আর ফেরে না), **Crash-Recovery** (ক্র্যাশ করে ডিস্ক থেকে রিকভার হয় — সবচেয়ে বাস্তবসম্মত), এবং **Byzantine** (মিথ্যা বা ম্যালিশিয়াস আচরণ)।", "Timing models: Synchronous (unrealistic bounded delay), Partially Synchronous (the standard real-world model), and Asynchronous (no timing guarantees). Node models: Crash-Stop, Crash-Recovery (most datacenters), and Byzantine (arbitrary/malicious)."),
          },
          {
            title: t("২. GC Pause-কে 'প্ল্যানড মিনি-আউটেজ' হিসেবে সামলানো (DDIA PDF p. 321)", "2. Treating GC Pauses as Brief Planned Outages (DDIA PDF p. 321)"),
            body: t("হাই-ফ্রিকোয়েন্সি ট্রেডিং বা লো-ল্যাটেন্সি JVM/.NET সার্ভিসে রানটাইম যখন টের পায় শীঘ্রই Full GC লাগবে, তখন লোড ব্যালেন্সারকে সিগন্যাল দিয়ে ওই নোডে নতুন রিকোয়েস্ট পাঠানো বন্ধ করে (drain), চলমান রিকোয়েস্ট শেষ করে GC চালায়, এবং তারপর আবার ট্রাফিক চালু করে — ফলে ক্লায়েন্ট p99 স্পাইক টেরই পায় না!", "Latency-sensitive JVM/.NET services proactively drain traffic from a node before a scheduled full GC (or periodically roll-restart nodes before long-lived heap fills), hiding GC pauses from client p99 latency."),
          },
          {
            title: t("৩. ডেটাসেন্টারে কেন সাধারণত PBFT/BFT ব্যবহার করা হয় না?", "3. Why Most Datacenter Databases Skip Byzantine Fault Tolerance"),
            body: t("DDIA PDF p. 327 এবং Database Internals p. 476 অনুযায়ী: BFT অ্যালগরিদম (যেমন PBFT) `3f + 1` নোড এবং `O(N²)` ক্রিপ্টোগ্রাফিক মেসেজ চায়। তাছাড়া সব নোডে একই সফটওয়্যার থাকলে একটি কোড-বাগ সব নোডেই একসাথে ঘটবে — BFT তা ঠেকাতে পারবে না! তাই নিজের ডেটাসেন্টারে Crash-Recovery + Checksum + TLS ব্যবহার করা হয়, আর BFT লাগে ব্লকচেইন বা এয়ারক্রাফ্ট ফ্লাইট কন্ট্রোলে।", "BFT protocols like PBFT require `3f + 1` nodes and `O(N²)` signed messages, and still cannot survive a software bug deployed identically to every node. Datacenter stores therefore use Crash-Recovery + checksums + TLS, reserving BFT for untrusted multi-party networks or aerospace."),
          },
        ],
        checklist: [
          t("সব টাইমআউট, হার্টবিট ও রি-ট্রাই ব্যাকঅফে `CLOCK_MONOTONIC` / `Instant::now()` / `Stopwatch` ব্যবহার করেছ?", "Used monotonic clocks (`CLOCK_MONOTONIC` / `Instant` / `Stopwatch`) for all timeouts and durations?"),
          t("কোনো ক্রিটিক্যাল ডেটা মিউটেশনে লিজ/লক থাকলে স্টোরেজ লেয়ারে Fencing Token বা CAS ভার্সন চেক বসিয়েছ?", "Enforced server-side Fencing Tokens or versioned CAS on every lock-protected storage write?"),
          t("সার্ভারে OS swap বন্ধ (`vm.swappiness=0` বা `swapoff`) রেখেছ যাতে মেমোরি চাপে swap thrashing pause না ঘটে?", "Disabled or bounded OS swap on latency-sensitive database nodes to prevent swap-thrashing pauses?"),
          t("ফেইলওভার ডিটেকশনে অ্যাডাপ্টিভ থ্রেশহোল্ড (যেমন Phi Accrual) ও ব্যাকঅফ আছে যাতে ফলস ফেইলওভার স্টর্ম না হয়?", "Configured adaptive failure detection (e.g., Phi Accrual) and guardrails against failover storms?"),
        ],
      },
      practicePrompt: {
        title: t("হাতে-কলমে চ্যালেঞ্জ: স্টোরেজ সার্ভারে Idempotent + Fenced Write হ্যান্ডলার", "Hands-On Challenge: Fenced Key-Value Store Guard"),
        prompt: t(
          "একটি ইন-মেমোরি কী-ভ্যালু স্টোরে `write(key, value, fencing_token)` ফাংশন লেখো যেখানে প্রতিটি কী-র নিজস্ব `last_token` সংরক্ষিত থাকবে। যদি `fencing_token < last_token` হয় তবে `Err(\"stale token\")` রিটার্ন করবে, আর সমান বা বড় হলে মান আপডেট করবে। Client 1 (`token=10`) পজ হয়ে Client 2 (`token=11`)-এর পরে এলে কী হয় পরীক্ষা করো।",
          "Implement an in-memory `FencedKvStore::write(key, value, token)` that tracks the highest seen fencing token per key and rejects stale tokens (`token < last_token`). Test Client 2 (`token=11`) succeeding and delayed Client 1 (`token=10`) being rejected.",
        ),
        hint: t("`HashMap<String, (u64, String)>` রাখো: প্রতিটি কী-র জন্য `(highest_token, value)` স্টোর করো এবং `token < entry.0` হলে রিজেক্ট করো!", "Store `HashMap<String, (u64, String)>` mapping each key to `(highest_token, value)` and return an error whenever `token < current_token`."),
        lang: "rust",
        sampleSolution: `use std::collections::HashMap;

struct FencedKv {
    map: HashMap<String, (u64, String)>,
}

impl FencedKv {
    fn new() -> Self { Self { map: HashMap::new() } }

    fn write(&mut self, key: &str, val: &str, token: u64) -> Result<(), &'static str> {
        if let Some((highest, _)) = self.map.get(key) {
            if token < *highest {
                return Err("stale fencing token rejected");
            }
        }
        self.map.insert(key.to_string(), (token, val.to_string()));
        Ok(())
    }
}

fn main() {
    let mut kv = FencedKv::new();
    println!("Client 2 (token=11): {:?}", kv.write("doc:1", "fresh", 11));
    println!("Client 1 (token=10): {:?}", kv.write("doc:1", "zombie", 10));
    println!("Stored: {:?}", kv.map.get("doc:1"));
}`,
      },
      nextBridge: {
        text: t(
          "আমরা দেখলাম নেটওয়ার্ক, ঘড়ি আর প্রসেস পজ কীভাবে আমাদের সাথে বিশ্বাসঘাতকতা করতে পারে! এখন প্রশ্ন হলো: এই অস্থির পৃথিবীতেও একাধিক সার্ভার মিলে কীভাবে **একটি সত্যে একমত (Consensus)** হয় — যেমন একমাত্র লিডার নির্বাচন, ইউনিক ইউজারনেম এনফোর্স করা, বা লিনিয়ারাইজেবল স্টোরেজ বানানো? পরের অধ্যায়ে আমরা ঢুকব **Linearizability, CAP/PACELC, Lamport Clock, Total Order Broadcast, 2PC এবং Raft/Paxos Consensus**-এ!",
          "Now that we know every way networks, clocks, and pauses can betray us, how do multiple unreliable servers still agree on a single truth? Next up: **Linearizability, CAP/PACELC, Lamport Timestamps, Total Order Broadcast, 2PC, and Raft/Paxos Consensus**!",
        ),
        nextSlug: "ddia-consistency-consensus-raft",
        nextTitle: t(
          "Consistency ও Consensus: Linearizability, CAP/PACELC, 2PC, Paxos ও Raft",
          "Consistency & Consensus: Linearizability, CAP/PACELC, 2PC, Paxos & Raft",
        ),
      },
    },
  },

  // =========================================================================
  // LESSON 608: ddia-consistency-consensus-raft
  // =========================================================================
  {
    slug: "ddia-consistency-consensus-raft",
    stageId: 5,
    order: 608,
    codeMode: "tri-lang",
    title: t(
      "Consistency ও Consensus: Linearizability, CAP/PACELC, 2PC, Paxos ও Raft",
      "Consistency & Consensus: Linearizability, CAP/PACELC, 2PC, Paxos & Raft",
    ),
    shortTitle: t("Linearizability, CAP, 2PC ও Raft", "Linearizability, CAP, 2PC & Raft"),
    summary: t(
      "আগের অধ্যায়ে দেখা আনরিলায়েবল নেটওয়ার্ক, ক্লক স্কিউ ও নোড ক্র্যাশের মাঝেও একাধিক সার্ভার কীভাবে একটিমাত্র সত্যে একমত (Consensus) হয়? শিখবে **Linearizability** বনাম **Serializability**-এর সূক্ষ্ম পার্থক্য, **CAP** ও **PACELC** থিওরেমের বাস্তব অর্থ, **Lamport Timestamps** ও **Total Order Broadcast**, কেন **Two-Phase Commit (2PC)** কোঅর্ডিনেটর ক্র্যাশে চিরতরে ব্লক (`in-doubt`) হয়ে যায়, এবং কীভাবে **Paxos**, **Zab** ও **Raft** (Term, Randomized Election Timeout, Log Matching & Leader Completeness) দিয়ে etcd, ZooKeeper ও CockroachDB স্প্লিট-ব্রেইন ছাড়াই ফল্ট-টলারেন্ট লিডারশিপ চালায়।",
      "How do multiple unreliable machines agree on one single truth despite packet drops, clock skew, and crashes? Master **Linearizability** vs. **Serializability**, the real meaning of **CAP** and **PACELC**, **Lamport Timestamps** vs. **Total Order Broadcast**, why **Two-Phase Commit (2PC)** blocks indefinitely (`in-doubt`) on coordinator crash, and how **Paxos**, **Zab**, and **Raft** (terms, randomized election timeouts, log matching, and leader completeness) power fault-tolerant coordination in ZooKeeper, etcd, and CockroachDB.",
    ),
    readMinutes: 32,
    difficulty: "Advanced",
    prerequisites: ["ddia-distributed-faults-clocks"],
    whyItMatters: t(
      "যখনই কোনো সিস্টেমে সিঙ্গেল লিডার নির্বাচন, ইউনিক ইউজারনেম এনফোর্স করা, ডিস্ট্রিবিউটেড লক (Fencing Token), বা ক্রস-শার্ড অ্যাটমিক কমিট দরকার হয় — সেখানেই তোমাকে কনসেন্সাসের মুখোমুখি হতে হয়। Linearizability, 2PC-র ব্লকিং ঝুঁকি ও Raft-এর মেকানিক্স পরিষ্কার না থাকলে সিস্টেম ডিজাইন ইন্টারভিউয়ে 'CP/AP' মুখস্থ বুলি ছাড়া আসল ট্রেড-অফ ব্যাখ্যা করতে পারবে না এবং প্রোডাকশনে etcd/Kubernetes/Kafka-র কুয়োরাম আউটেজ ডিবাগ করতে হিমশিম খাবে।",
      "Leader election, uniqueness constraints, distributed fencing locks, and replicated metadata stores all reduce to consensus. Understanding Linearizability, 2PC's blocking flaw, and Raft's election/log invariants lets you design beyond hand-wavy 'CP vs AP' slogans and debug real etcd, Kubernetes, CockroachDB, and Kafka quorum incidents.",
    ),
    mentalModel: {
      heading: t(
        "অনেকগুলো সার্ভার, কিন্তু বাইরে থেকে মনে হবে যেন ঠিক একটিই ডেটা কপি আছে!",
        "Many Replicas Under the Hood, Yet the Illusion of a Single Atomic Copy",
      ),
      paragraphs: [
        t(
          "সবচেয়ে শক্তিশালী সিঙ্গেল-অবজেক্ট কনসিস্টেন্সি গ্যারান্টি হলো **Linearizability** (যাকে *atomic consistency* বা *strong consistency*-ও বলা হয়; DDIA Ch 9, PDF pp. 345–354)। সহজ কথায়: ভেতরে ৫টি রেপ্লিকা থাকলেও বাইরে থেকে মনে হবে **ডেটার ঠিক একটিই কপি আছে** এবং প্রতিটি রিড/রাইট অ্যাটমিক। কোনো একজন ক্লায়েন্ট একবার নতুন মান `v2` পড়ে ফেললে, তারপর অন্য যেকোনো ক্লায়েন্ট রিড করলেই তাকে `v2` (বা আরও নতুন মান) দেখতে হবে — কখনোই পুরোনো `v1`-এ ফিরে যাওয়া চলবে না! মনে রেখো, **Linearizability** হলো একটি অবজেক্টের *recency* (তাজা ডেটা) গ্যারান্টি, আর **Serializability** হলো মাল্টি-অবজেক্ট ট্রানজ্যাকশনের *isolation* গ্যারান্টি — দুটো মিলে তৈরি হয় **Strict Serializability** (যেমন Spanner)।",
          "The strongest single-object consistency guarantee is **Linearizability** (atomic consistency; DDIA Ch 9, PDF pp. 345–354): it gives clients the illusion that there is only a **single copy of the data** and every operation takes effect atomically at a point between its invocation and response. Once any client reads a new value `v2`, every subsequent read must return `v2` (or newer)—never stale `v1`. Do not confuse it with **Serializability** (multi-object transaction isolation); combining both yields **Strict Serializability** (e.g., Google Spanner).",
        ),
        t(
          "কিন্তু Linearizability-র মূল্য চড়া! **CAP Theorem** (DDIA PDF pp. 357–360) বলে: নেটওয়ার্ক পার্টিশন (`P`) ঘটলে তোমাকে **Linearizability (`C`)** অথবা **Total Availability (`A`)**-এর যেকোনো একটি বেছে নিতে হবে — দুটো একসাথে সম্ভব নয় (যদি ফলোয়ার লিডার থেকে বিচ্ছিন্ন হয়, তবে তাকে এরর দিতে হবে অথবা স্টেল ডেটা ফেরত দিতে হবে)। আরও বাস্তবসম্মত ফ্রেমওয়ার্ক হলো **PACELC** (Daniel Abadi): নেটওয়ার্ক **P**artition হলে **A** বনাম **C** বেছে নাও; **E**lse (অর্থাৎ নেটওয়ার্ক সম্পূর্ণ সুস্থ থাকলেও!) তোমাকে **L**atency বনাম **C**onsistency-র মধ্যে ট্রেড-অফ করতে হয় — কারণ Linearizability পেতে প্রতিটি অপারেশনে ক্রস-ডেটাসেন্টার নেটওয়ার্ক রাউন্ড-ট্রিপ লাগে, এমনকি যখন কোনো ফেলিওর নেই!",
          "Linearizability comes at a steep cost. The **CAP Theorem** (DDIA PDF pp. 357–360) states that during a network partition (`P`), a system must choose between **Linearizability (`C`)** and **Availability (`A`)** for disconnected replicas. Even more insightful is **PACELC** (Daniel Abadi): if there is a **P**artition, trade **A** vs. **C**; **E**lse (normal operation with zero faults!), you STILL trade **L**atency vs. **C**onsistency, because linearizable reads and writes require cross-node round-trips.",
        ),
        t(
          "এবার অর্ডারিং-এর গভীরে যাই: **Lamport Timestamps** (DDIA PDF pp. 366–369) প্রতিটি নোডে `(counter, nodeID)` জোড়া রাখে — কোনো মেসেজ পেলে নোড নিজের কাউন্টারকে `max(local, msg_counter) + 1` করে। এতে কজালিটি (cause before effect) রক্ষা করে একটি টোটাল অর্ডার পাওয়া যায়। কিন্তু একটি সূক্ষ্ম সীমাবদ্ধতা আছে: Lamport Timestamp শুধু *ঘটনা ঘটার পর* সব ডেটা সংগ্রহ করলে অর্ডার বলে দেয় — রাইট করার মুহূর্তেই এটি বলতে পারে না অন্য কোনো নোড সমসাময়িকভাবে আরও ছোট টাইমস্ট্যাম্পে একই ইউজারনেম দখল করেছে কি না! তাই রিয়েল-টাইমে ইউনিকনেস বা রেপ্লিকেটেড লগ বানাতে লাগে **Total Order Broadcast (Atomic Broadcast)** (DDIA PDF pp. 370–373): দুটি গ্যারান্টি — (১) **Reliable Delivery** (এক নোড পেলে সব নোড পাবে) এবং (২) **Totally Ordered Delivery** (সব নোড ঠিক একই ক্রমে মেসেজ পাবে, পরে পেছনে কিছু ঢোকানো যাবে না)। প্রমাণিত হয়েছে যে Total Order Broadcast, Linearizable Compare-and-Set এবং **Consensus** গাণিতিকভাবে একে অপরের সমতুল্য!",
          "**Lamport Timestamps** `(counter, nodeID)` (DDIA PDF pp. 366–369) track causality without physical clocks (`counter = max(local, received) + 1`), producing a total order consistent with cause and effect. Yet Lamport timestamps alone cannot enforce real-time uniqueness constraints because a node cannot know whether another node concurrently issued a lower timestamp until it gathers all messages. What you actually need is **Total Order Broadcast (Atomic Broadcast)** (DDIA PDF pp. 370–373): (1) **Reliable Delivery** and (2) **Totally Ordered Delivery** with fixed order at delivery time. Remarkably, Total Order Broadcast, Linearizable CAS, and **Consensus** are mathematically equivalent!",
        ),
        t(
          "একাধিক ডেটাবেসে অ্যাটমিক কমিটের পুরোনো প্রোটোকল **Two-Phase Commit (2PC)** (DDIA PDF pp. 378–383) কেন ঝুঁকিপূর্ণ? Phase 1 (`Prepare`)-এ সব পার্টিসিপেন্ট `'yes'` ভোট দিলে তারা প্রতিশ্রুতি দেয় যে কোনো অবস্থাতেই আর অ্যাবর্ট করবে না। ঠিক তখনই যদি **কোঅর্ডিনেটর ক্র্যাশ করে**, তবে পার্টিসিপেন্টগুলো **`in-doubt` (অনিশ্চিত)** অবস্থায় রো-লক ধরে চিরতরে আটকে (**blocking protocol**) থাকে যতক্ষণ না কোঅর্ডিনেটর ডিস্ক লগ থেকে রিকভার হয়! (3PC নন-ব্লকিং হতে চাইলেও বাউন্ডেড নেটওয়ার্ক ডিলে ধরে নেয়, যা বাস্তবে মিথ্যা।) এর প্রকৃত ফল্ট-টলারেন্ট সমাধান হলো **Consensus অ্যালগরিদম** — **Paxos** (Proposers/Acceptors/Learners), **Zab** (ZooKeeper: Epoch/Sync/Broadcast), এবং বিশেষত **Raft** (Database Internals Ch 14, PDF pp. 468–475; DDIA PDF pp. 386–393)। **Raft** পুরো সমস্যাকে দুটি স্বচ্ছ অংশে ভাগ করে: **(১) Leader Election** — প্রতিটি লিডারশিপ যুগকে বলে **Term**; ফলোয়ারের *randomized election timeout* শেষ হলে সে Candidate হয়ে `RequestVote` পাঠায় এবং কেবল তখনই ভোট পায় যখন তার লগ ভোটারের লগের চেয়ে অন্তত সমান আপ-টু-ডেট; **(২) Log Replication** — লিডার `AppendEntries` পাঠিয়ে মেজরিটি (`⌊N/2⌋ + 1`) নোডে এন্ট্রি রেপ্লিকেট হলে তবেই কমিট করে, এবং **Leader Completeness** নিশ্চিত করে যে একবার কমিট হওয়া এন্ট্রি ভবিষ্যতের প্রতিটি লিডারের লগে অবশ্যই থাকবে!",
          "Why does classic **Two-Phase Commit (2PC)** (DDIA PDF pp. 378–383) hurt in production? Once participants vote `'yes'` in Phase 1 (`Prepare`), they surrender the right to abort unilaterally. If the **coordinator crashes** before Phase 2 (`Commit`/`Abort`), participants stay stuck **`in-doubt`** holding locks until the coordinator recovers (**blocking**). (3PC assumes bounded delays, breaking in real networks.) True fault-tolerant agreement comes from **Consensus** algorithms—**Paxos** (Proposers/Acceptors/Learners), **Zab** (ZooKeeper), and **Raft** (Database Internals Ch 14, PDF pp. 468–475; DDIA pp. 386–393). **Raft** decomposes consensus cleanly: **(1) Leader Election** using monotonically increasing **Terms**, randomized election timeouts to avoid split votes, and an up-to-date log check on `RequestVote`; **(2) Log Replication** via `AppendEntries`, committing an entry once replicated on a **majority quorum** (`⌊N/2⌋ + 1`) so **Leader Completeness** guarantees committed entries are never lost.",
        ),
      ],
      analogy: t(
        "২-ফেজ কমিট (2PC) হলো বিয়ের কাজি (Coordinator) আর বর-কনে (Participants): বর ও কনে দুজনেই 'কবুল' (`Prepare -> YES`) বলে দেওয়ার ঠিক পরেই যদি কাজি অজ্ঞান হয়ে পড়েন, তবে বর-কনে জানে না বিয়েটা রেজিস্ট্রি হলো নাকি বাতিল — কাজির জ্ঞান না ফেরা পর্যন্ত তারা মঞ্চে আটকে (`in-doubt`) থাকে! আর **Raft Consensus** হলো একটি ৫ সদস্যের সংসদ কমিটি: কোনো প্রস্তাব পাস হতে অন্তত ৩ জনের (মেজরিটি কুয়োরাম) সই লাগে; একজন সভাপতি (Leader) অনুপস্থিত থাকলে বাকি ৩ জন মিলে সাথে সাথে নতুন সেশনে (`Term + 1`) নতুন সভাপতি নির্বাচিত করে কাজ চালিয়ে নেয় — একজন মারা গেলেও সংসদ থামে না!",
        "2PC is a wedding officiant: once both partners say 'I do' (`Prepare -> YES`), if the officiant faints before pronouncing them married, everyone freezes `in-doubt` until the officiant wakes up! **Raft Consensus** is a 5-member council requiring a 3-vote majority: if the chair disappears, the remaining 3 elect a new chair for `Term + 1` who must possess every previously passed law—no single crash stalls the council!",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "৫ নোডের একটি Raft ক্লাস্টারে (`N = 5`) নেটওয়ার্ক পার্টিশন হয়ে `{Node 1, Node 2}` এক পাশে (যেখানে পুরোনো লিডার `Node 1` আছে) এবং `{Node 3, Node 4, Node 5}` অন্য পাশে বিচ্ছিন্ন হয়ে গেল। পুরোনো লিডার `Node 1`-এর কাছে একটি ক্লায়েন্ট নতুন রাইট পাঠাল। ওই রাইটটি কি কমিট হতে পারবে? কেন?",
        "In a 5-node Raft cluster (`N = 5`), a network partition splits `{Node 1 (old leader), Node 2}` from `{Node 3, Node 4, Node 5}`. A client sends a new write to old leader `Node 1`. Can `Node 1` commit that write? Why?",
      ),
      answer: t(
        "**না, কোনোভাবেই কমিট হবে না!** Raft-এ কোনো লগ এন্ট্রি কমিট করতে **মেজরিটি কুয়োরাম (`⌊5/2⌋ + 1 = 3` নোড)**-এর স্বীকৃতি লাগে। সংখ্যালঘু পার্টিশনে `Node 1` সর্বোচ্চ ২টি নোড (`Node 1` ও `Node 2`) পর্যন্ত পৌঁছাতে পারবে, তাই রাইটটি কখনোই কমিট হবে না! এদিকে `{Node 3, Node 4, Node 5}` ৩টি নোডের মেজরিটি পেয়ে `Term + 1`-এ নতুন লিডার নির্বাচিত করে নিরাপদে কাজ চালাবে — কোনো split-brain বা ডেটা ডাইভার্জেন্স ঘটবে না।",
        "**No!** Raft requires a **majority quorum (`⌊5/2⌋ + 1 = 3` nodes)** to commit any log entry. Old leader `Node 1` can reach at most 2 nodes, so the write stays uncommitted. Meanwhile `{Node 3, Node 4, Node 5}` elect a new leader in `Term + 1` and safely process writes without split-brain!",
      ),
    },
    visualizerId: "raft-consensus",
    visualizerIntro: t(
      "নিচের ইন্টারেক্টিভ Raft Consensus ভিজ্যুয়ালাইজারে লিডার ইলেকশন, হার্টবিট, টার্ম বৃদ্ধি, লগ রেপ্লিকেশন এবং নেটওয়ার্ক পার্টিশনের সময় কুয়োরাম কীভাবে স্প্লিট-ব্রেইন ঠেকায় তা হাতে-কলমে চালিয়ে দেখো।",
      "Experiment with Raft leader election, terms, log replication, and network partitions in the interactive Raft Consensus visualizer below.",
    ),
    codeExample: {
      title: t(
        "Lamport Clock (C), Raft `RequestVote` ইলেকশন সেফটি (Rust) এবং 2PC `In-Doubt` স্টেট মেশিন (C#)",
        "Lamport Logical Clock (C), Raft `RequestVote` Safety (Rust) & 2PC `In-Doubt` State Machine (C#)",
      ),
      description: t(
        "C-তে Lamport Timestamp `(counter, node_id)` কজাল অর্ডারিং, Rust-এ Raft-এর `RequestVote` RPC (টার্ম ও লগ আপ-টু-ডেট যাচাই), এবং C#-এ 2PC-র `Prepared/In-Doubt` ব্লকিং স্টেট তিন ভাষায় দেখো।",
        "Inspect Lamport causal clocks in C, Raft's `RequestVote` log-freshness & term safety rules in Rust, and 2PC's `Prepared` (`in-doubt`) blocking state in C#.",
      ),
      c: {
        code: `#include <stdio.h>
#include <stdint.h>

typedef struct {
    uint64_t counter;
    uint32_t node_id;
} LamportTs;

// Local event increments counter
static LamportTs lamport_tick(LamportTs *self) {
    self->counter += 1;
    return *self;
}

// Receiving message updates counter = max(local, remote) + 1 (DDIA Ch 9, p. 368)
static LamportTs lamport_recv(LamportTs *self, LamportTs remote) {
    if (remote.counter > self->counter) {
        self->counter = remote.counter;
    }
    self->counter += 1;
    return *self;
}

// Total order: compare counter first, tie-break deterministically by node_id
static int lamport_cmp(LamportTs a, LamportTs b) {
    if (a.counter != b.counter) return (a.counter < b.counter) ? -1 : 1;
    if (a.node_id != b.node_id) return (a.node_id < b.node_id) ? -1 : 1;
    return 0;
}

int main(void) {
    LamportTs n1 = { 0, 1 }, n2 = { 0, 2 };
    LamportTs e1 = lamport_tick(&n1);         // (1, node=1)
    LamportTs e2 = lamport_tick(&n1);         // (2, node=1) -> sent to n2
    LamportTs e3 = lamport_recv(&n2, e2);     // (3, node=2) -> strictly > e2!

    printf("e1=(%llu,n%u), e2=(%llu,n%u), e3=(%llu,n%u) | cmp(e2,e3)=%d\\n",
           (unsigned long long)e1.counter, e1.node_id,
           (unsigned long long)e2.counter, e2.node_id,
           (unsigned long long)e3.counter, e3.node_id,
           lamport_cmp(e2, e3));
    return 0;
}`,
        note: t(
          "Lamport Timestamp-এ `e2 -> e3` (causal) হলে সবসময় `e2 < e3` হবে। তবে দুটি সম্পূর্ণ স্বাধীন (concurrent) ইভেন্টের ক্ষেত্রে `lamport_cmp` একটি কৃত্রিম টোটাল অর্ডার দেয় — কিন্তু কে আগে ছিল তা রিয়েল-টাইমে না জানলে ইউনিকনেস এনফোর্স করা যায় না!",
          "Lamport timestamps guarantee that if `e2` causally precedes `e3`, then `e2 < e3`. However, they cannot distinguish concurrent events nor enforce immediate uniqueness without Total Order Broadcast / consensus.",
        ),
        runCmd: "gcc -O2 -Wall lamport_clock.c -o lamport_clock && ./lamport_clock",
      },
      rust: {
        code: `// Raft RequestVote RPC handler enforcing Election Safety & Leader Completeness
// (Database Internals Ch 14, pp. 468-475)
#[derive(Debug)]
struct RaftNode {
    id: u32,
    current_term: u64,
    voted_for: Option<u32>,
    last_log_term: u64,
    last_log_index: u64,
}

struct VoteRequest {
    term: u64,
    candidate_id: u32,
    last_log_term: u64,
    last_log_index: u64,
}

impl RaftNode {
    fn handle_request_vote(&mut self, req: &VoteRequest) -> (u64, bool) {
        if req.term < self.current_term {
            return (self.current_term, false); // Stale term rejected!
        }
        if req.term > self.current_term {
            self.current_term = req.term;
            self.voted_for = None; // New term: step down to Follower
        }
        let can_vote = self.voted_for.is_none() || self.voted_for == Some(req.candidate_id);
        // Up-to-date log rule: higher last_log_term OR (same term && longer/equal index)
        let log_ok = (req.last_log_term > self.last_log_term)
            || (req.last_log_term == self.last_log_term && req.last_log_index >= self.last_log_index);

        if can_vote && log_ok {
            self.voted_for = Some(req.candidate_id);
            (self.current_term, true)
        } else {
            (self.current_term, false)
        }
    }
}

fn main() {
    let mut voter = RaftNode { id: 2, current_term: 4, voted_for: None, last_log_term: 4, last_log_index: 12 };
    // Candidate A has stale log (index 9 < 12) -> MUST be rejected!
    let stale_req = VoteRequest { term: 5, candidate_id: 3, last_log_term: 4, last_log_index: 9 };
    println!("Vote for stale Candidate 3: {:?}", voter.handle_request_vote(&stale_req));

    // Candidate B has up-to-date log (index 12) -> Granted!
    let fresh_req = VoteRequest { term: 5, candidate_id: 4, last_log_term: 4, last_log_index: 12 };
    println!("Vote for fresh Candidate 4: {:?}", voter.handle_request_vote(&fresh_req));
}`,
        note: t(
          "Raft-এর এই দুটি নিয়মই সব জাদু ঘটায়: (১) প্রতি টার্মে একটি নোড সর্বোচ্চ একজনকেই ভোট দেয় (`voted_for`), আর (২) ভোটারের লগের চেয়ে পুরোনো লগওয়ালা প্রার্থী কখনোই ভোট পায় না (`log_ok`) — ফলে প্রতিটি নতুন লিডারের কাছে সব কমিটেড এন্ট্রি থাকা গাণিতিকভাবে নিশ্চিত!",
          "These two checks uphold Raft's core invariants: at most one vote per term (`voted_for`) guarantees Election Safety, while `log_ok` guarantees Leader Completeness—no stale candidate can ever win a majority and erase committed entries.",
        ),
        runCmd: "rustc -O raft_vote.rs && ./raft_vote",
      },
      csharp: {
        code: `using System;

public enum ParticipantState { Init, PreparedInDoubt, Committed, Aborted }

public sealed class TwoPhaseParticipant
{
    public string Name { get; }
    public ParticipantState State { get; private set; } = ParticipantState.Init;

    public TwoPhaseParticipant(string name) => Name = name;

    // Phase 1: Prepare — durable WAL flush + row locks held!
    public bool Prepare(bool canCommit)
    {
        if (!canCommit)
        {
            State = ParticipantState.Aborted;
            return false;
        }
        // Point of no return: promised to commit if coordinator says so!
        State = ParticipantState.PreparedInDoubt;
        return true;
    }

    public void TryTimeoutRecovery()
    {
        if (State == ParticipantState.PreparedInDoubt)
        {
            // BLOCKING! Cannot unilaterally commit OR abort without risking split outcome!
            Console.WriteLine($"[{Name}] BLOCKED in PreparedInDoubt — holding locks waiting for Coordinator recovery!");
        }
    }

    public void ApplyDecision(bool commit) =>
        State = commit ? ParticipantState.Committed : ParticipantState.Aborted;
}

public static class Program
{
    public static void Main()
    {
        var db1 = new TwoPhaseParticipant("Shard-A");
        var db2 = new TwoPhaseParticipant("Shard-B");

        if (db1.Prepare(true) && db2.Prepare(true))
        {
            // Coordinator writes COMMIT to disk, notifies Shard-B, then CRASHES!
            db2.ApplyDecision(commit: true);
            db1.TryTimeoutRecovery(); // Stuck holding locks until coordinator reboots!
        }
    }
}`,
        note: t(
          "DDIA Ch 9 (PDF pp. 380–381): `db1` যদি টাইমআউট ভেবে নিজে নিজে অ্যাবর্ট করত তবে `db2` কমিটেড আর `db1` অ্যাবর্টেড হয়ে অ্যাটমিসিটি ভেঙে যেত! এই কারণেই 2PC হলো একটি **blocking atomic commit protocol**।",
          "If `Shard-A` unilaterally aborted on timeout while `Shard-B` committed, atomicity would break. That is why 2PC is fundamentally a **blocking protocol** when the coordinator crashes.",
        ),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: t("Linearizability বনাম Serializability", "Linearizability vs. Serializability"),
        detail: t(
          "Linearizability হলো সিঙ্গেল-অবজেক্টের রিয়েল-টাইম তাজা মান (recency) গ্যারান্টি; Serializability হলো মাল্টি-অবজেক্ট ট্রানজ্যাকশন আইসোলেশন। দুটি একসাথে থাকলে তাকে Strict Serializability বলে।",
          "Linearizability is a recency guarantee on single-object reads/writes; Serializability is transaction isolation across multiple objects. Together they form Strict Serializability.",
        ),
      },
      {
        title: t("CAP নয়, বাস্তবে ভাবো PACELC দিয়ে", "Think PACELC, Not Just CAP"),
        detail: t(
          "নেটওয়ার্ক পার্টিশন (P) হলে A বনাম C বেছে নিতে হয়; কিন্তু নেটওয়ার্ক সুস্থ থাকলেও (E) Linearizability-র জন্য ক্রস-নোড কোঅর্ডিনেশন করতে হয়, ফলে Latency (L) বনাম Consistency (C) ট্রেড-অফ সবসময়ই থাকে।",
          "CAP only speaks to partitions; PACELC reminds us that even with a healthy network, choosing strong consistency pays a real latency cost on every coordinated operation.",
        ),
      },
      {
        title: t("Total Order Broadcast ≡ Consensus", "Total Order Broadcast Is Equivalent to Consensus"),
        detail: t(
          "সব রেপ্লিকায় একই ক্রমে মেসেজ ডেলিভার করা (State Machine Replication) এবং Consensus (Paxos/Raft/Zab) গাণিতিকভাবে সমতুল্য — আর Lamport Timestamp একাই রিয়েল-টাইম ইউনিকনেস দিতে পারে না।",
          "Delivering all writes to all replicas in the same fixed order (State Machine Replication) is equivalent to consensus; Lamport timestamps alone cannot enforce real-time uniqueness.",
        ),
      },
      {
        title: t("2PC ব্লকিং, কিন্তু Raft/Paxos মেজরিটি কুয়োরামে ফল্ট-টলারেন্ট", "2PC Blocks on Coordinator Crash; Raft/Paxos Tolerate Failures via Quorums"),
        detail: t(
          "2PC-তে কোঅর্ডিনেটর ক্র্যাশ করলে `in-doubt` পার্টিসিপেন্ট লক ধরে আটকে যায়। Raft মেজরিটি কুয়োরাম (`2f+1` নোডে `f` ক্র্যাশ সহনশীল), Term এবং Log Matching দিয়ে নন-ব্লকিং ফল্ট-টলারেন্ট কনসেন্সাস দেয়।",
          "2PC stalls `in-doubt` participants if its coordinator dies. Raft/Paxos replicate the decision across a majority quorum (`2f+1` tolerates `f` crashes) with safe leader failover.",
        ),
      },
    ],
    tradeoffs: [
      {
        label: t("কনসেন্সাস প্রোটোকল প্রোডাকশন ইমপ্লিমেন্টেশন", "Production Consensus Implementations"),
        c: t("ZooKeeper C client / `libraft` (CQLite / Dqlite) — লো-লেভেল পোলিং ও জিরো-অ্যালোকেশন", "`libraft` / Dqlite / ZooKeeper C bindings — minimal memory footprint"),
        rust: t("`tikv/raft-rs`, `openraft` — টাইপ-সেফ স্টেট মেশিন, TiKV ও Databend-এ ব্যবহৃত", "`tikv/raft-rs`, `openraft` — type-safe state machines powering TiKV & Databend"),
        csharp: t("`DotNext.Net.Cluster` (Raft for .NET) অথবা etcd/ZooKeeper ক্লায়েন্ট (k8s lease)", "`DotNext.Net.Cluster` (Raft for .NET) or Kubernetes/etcd lease clients"),
      },
      {
        label: t("লিনিয়ারাইজেবল রিড বনাম ফলোয়ার রিড", "Linearizable Reads vs. Follower Reads"),
        c: t("লিডারে ReadIndex বা Quorum Read (`fsync` নয়, ১ RTT হার্টবিট) — স্ট্রং কনসিস্টেন্সি", "Leader ReadIndex / Quorum Read (1 RTT heartbeat check) for strict recency"),
        rust: t("Raft `ReadIndex` / Lease Read — স্টেল রিড শূন্য, কিন্তু লিডার লোড বাড়ে", "Raft `ReadIndex` / Lease Read prevents stale reads at higher leader load"),
        csharp: t("etcd `Serializable` রিড (ফাস্ট, স্টেল হতে পারে) বনাম ডিফল্ট Linearizable রিড", "etcd `Serializable` local reads (fast, possibly stale) vs. default linearizable reads"),
      },
      {
        label: t("2PC বনাম Saga / Outbox প্যাটার্ন", "2PC vs. Saga / Transactional Outbox"),
        c: t("হোমোজিনিয়াস শার্ডে অভ্যন্তরীণ 2PC + Raft (যেমন CockroachDB/Spanner)", "Database-internal 2PC layered over Raft groups (Spanner/CockroachDB)"),
        rust: t("মাইক্রোসার্ভিসে হেটারোজিনিয়াস XA 2PC এড়িয়ে ইভেন্ট-ড্রিভেন Saga + Idempotency", "Prefer Saga + idempotent state machines over heterogeneous XA 2PC across services"),
        csharp: t("হেটারোজিনিয়াস `TransactionScope`/MSDTC এড়িয়ে EF Core Outbox + MassTransit Saga", "Avoid heterogeneous MSDTC/XA; use EF Core Outbox + Saga compensation"),
      },
    ],
    quiz: [
      {
        id: "ddia-consensus-q1",
        question: t(
          "**Linearizability** এবং **Serializability**-এর মধ্যে মূল পার্থক্য কী (DDIA Ch 9, PDF pp. 345–350)?",
          "What is the fundamental difference between **Linearizability** and **Serializability** (DDIA Ch 9, PDF pp. 345–350)?",
        ),
        options: [
          t("দুটোই একই জিনিসের দুটি আলাদা নাম", "They are exact synonyms for the same property"),
          t("Serializability কেবল এক অবজেক্টে কাজ করে, Linearizability মাল্টি-টেবিল ট্রানজ্যাকশনে", "Serializability applies to a single key; Linearizability applies to multi-table SQL joins"),
          t("**Linearizability** হলো একটি অবজেক্টের রিয়েল-টাইম তাজা মানের (**recency**) গ্যারান্টি, আর **Serializability** হলো একাধিক অবজেক্ট জুড়ে ট্রানজ্যাকশনের **isolation** গ্যারান্টি — একটির উপস্থিতি অন্যটির নিশ্চয়তা দেয় না!", "**Linearizability** is a **recency** guarantee on reads/writes of a single object, whereas **Serializability** is an **isolation** guarantee for multi-object transactions—having one does not imply the other"),
          t("Linearizability কেবল সিঙ্গেল-নোড ডেটাবেসে প্রযোজ্য", "Linearizability only applies to non-replicated single-node databases"),
        ],
        correctIndex: 2,
        explanation: t(
          "DDIA Ch 9 (PDF p. 346): Serializable Snapshot Isolation (SSI) সিরিয়ালাইজেবল হলেও লিনিয়ারাইজেবল নয় (কারণ এটি একটু পুরোনো স্ন্যাপশট থেকে পড়ে); আর দুটো একসাথে থাকলে তাকে বলে **Strict Serializability**।",
          "SSI is serializable without being linearizable (reads see a consistent snapshot that may lag real time). Combining both gives Strict Serializability.",
        ),
      },
      {
        id: "ddia-consensus-q2",
        question: t(
          "CAP থিওরেমের চেয়ে **PACELC** ফ্রেমওয়ার্ককে বাস্তব সিস্টেম ডিজাইনে বেশি উপযোগী ধরা হয় কেন?",
          "Why is **PACELC** considered more practical than the classic **CAP** theorem for real-world system design?",
        ),
        options: [
          t("কারণ PACELC মনে করিয়ে দেয়: নেটওয়ার্ক পার্টিশন (**P**) না থাকলেও — অর্থাৎ স্বাভাবিক সুস্থ অবস্থাতেও (**E**) — স্ট্রং কনসিস্টেন্সি (**C**) এবং লো-ল্যাটেন্সি (**L**)-এর মধ্যে একটি বাস্তব ট্রেড-অফ সবসময় বিদ্যমান!", "Because PACELC captures that even when there is **no partition (E)**—normal operation—you still face a fundamental trade-off between **Latency (L)** and **Consistency (C)**"),
          t("কারণ PACELC প্রমাণ করে নেটওয়ার্ক পার্টিশন কখনো ঘটে না", "Because PACELC proves network partitions never happen in cloud datacenters"),
          t("কারণ PACELC-তে কোনো কোয়োরাম লাগে না", "Because PACELC removes the need for majority quorums"),
          t("কারণ PACELC শুধু গ্রাফ ডেটাবেসের জন্য তৈরি", "Because PACELC applies only to graph databases"),
        ],
        correctIndex: 0,
        explanation: t(
          "নেটওয়ার্ক পার্টিশন বিরল হলেও ক্রস-ডেটাসেন্টার স্পিড-অফ-লাইট ল্যাটেন্সি প্রতিদিনের বাস্তবতা! যেমন DynamoDB/Cassandra হলো PA/EL, আর Spanner/CockroachDB হলো PC/EC।",
          "Partitions are occasional, whereas speed-of-light coordination latency is paid on every request. PACELC distinguishes PA/EL systems (Cassandra) from PC/EC systems (Spanner/CockroachDB).",
        ),
      },
      {
        id: "ddia-consensus-q3",
        question: t(
          "**Lamport Timestamps** `(counter, nodeID)` কজাল অর্ডার ও টোটাল অর্ডার দেওয়া সত্ত্বেও কেন তা একাই ডিস্ট্রিবিউটেড সিস্টেমে **ইউনিক ইউজারনেম** এনফোর্স করতে পারে না (DDIA Ch 9, PDF p. 369)?",
          "Even though **Lamport Timestamps** produce a total order consistent with causality, why can't they alone enforce a **unique username** constraint in real time (DDIA Ch 9, PDF p. 369)?",
        ),
        options: [
          t("কারণ `nodeID` স্ট্রিং হিসেবে তুলনা করা যায় না", "Because `nodeID` cannot be compared deterministically"),
          t("কারণ Lamport কাউন্টার ৬৪-বিটে ওভারফ্লো করে ১ সেকেন্ডেই", "Because 64-bit Lamport counters overflow in 1 second"),
          t("কারণ Lamport Timestamps কেবল NTP সার্ভারের সাথে কাজ করে", "Because Lamport timestamps require GPS hardware"),
          t("কারণ কোনো নোড রাইট করার মুহূর্তে জানতে পারে না অন্য কোনো নোড সমসাময়িকভাবে **আরও ছোট টাইমস্ট্যাম্পে** একই ইউজারনেম দাবি করেছে কি না — সব নোডের সাথে যাচাই করতে গেলে ১টি নোড ডাউন থাকলেই সিস্টেম আটকে যায়!", "Because at write time a node cannot know whether another node concurrently claimed the same username with a **lower timestamp**—checking every node fails if even one node is unreachable"),
        ],
        correctIndex: 3,
        explanation: t(
          "DDIA Ch 9 (PDF pp. 369–371): Lamport Timestamp-এ অর্ডার জানা যায় কেবল *পরে* সব ইভেন্ট সংগ্রহ করলে; রিয়েল-টাইমে সিদ্ধান্ত নিতে লাগে **Total Order Broadcast** / Consensus, যেখানে ডেলিভারির মুহূর্তেই অর্ডার চূড়ান্ত হয়।",
          "Lamport timestamps only reveal the total order retroactively once all operations are collected; enforcing constraints immediately requires Total Order Broadcast / consensus where order is finalized upon delivery.",
        ),
      },
      {
        id: "ddia-consensus-q4",
        question: t(
          "**Two-Phase Commit (2PC)**-কে কেন **'blocking atomic commit protocol'** বলা হয় (DDIA Ch 9, PDF pp. 380–381)?",
          "Why is **Two-Phase Commit (2PC)** classified as a **blocking atomic commit protocol** (DDIA Ch 9, PDF pp. 380–381)?",
        ),
        options: [
          t("কারণ Phase 1-এ সব পার্টিসিপেন্ট সবসময় 'no' ভোট দেয়", "Because participants always vote 'no' in Phase 1"),
          t("কারণ পার্টিসিপেন্টগুলো Phase 1 (`Prepare`)-এ `'yes'` ভোট দেওয়ার পর যদি **কোঅর্ডিনেটর ক্র্যাশ করে**, তবে পার্টিসিপেন্টগুলো `in-doubt` অবস্থায় রো-লক ধরে কোঅর্ডিনেটর রিকভার না হওয়া পর্যন্ত আটকে থাকে — তারা নিজে নিজে কমিট বা অ্যাবর্ট কিছুই করতে পারে না!", "Because once participants vote `'yes'` in Phase 1 (`Prepare`), if the **coordinator crashes**, participants remain stuck `in-doubt` holding locks until the coordinator recovers—they cannot safely commit or abort unilaterally"),
          t("কারণ 2PC কেবল UDP ব্যবহার করে", "Because 2PC only runs over UDP"),
          t("কারণ 2PC-তে লগ ডিস্কে লেখা নিষিদ্ধ", "Because 2PC forbids writing to a WAL on disk"),
        ],
        correctIndex: 1,
        explanation: t(
          "DDIA Ch 9 (PDF p. 381): একজন পার্টিসিপেন্ট ইতিমধ্যে কমিট পেয়েছে কি না তা আরেকজন জানে না; তাই কোঅর্ডিনেটরের ডিস্ক লগ ফিরে না আসা পর্যন্ত `in-doubt` ট্রানজ্যাকশন রিসলভ করা যায় না।",
          "Because another participant may have already received `Commit`, an `in-doubt` node cannot unilaterally abort or commit without waiting for the coordinator's durable decision log.",
        ),
      },
      {
        id: "ddia-consensus-q5",
        question: t(
          "**Raft** অ্যালগরিদমে কোনো Candidate যদি অন্য নোডগুলোর চেয়ে পুরোনো লগ নিয়ে লিডার হওয়ার জন্য `RequestVote` পাঠায়, তবে ভোটার নোড কী করবে এবং এটি কোন নিরাপত্তা নিশ্চিত করে (Database Internals Ch 14, pp. 473–475)?",
          "In **Raft**, if a candidate with a stale (less up-to-date) log sends `RequestVote`, how do voters respond and what safety property does this protect (Database Internals Ch 14, pp. 473–475)?",
        ),
        options: [
          t("ভোটার সবসময় প্রথম আসা প্রার্থীকে ভোট দেয় এবং পরে লগ মুছে ফেলে", "Voters always grant votes to the first candidate and wipe their own logs"),
          t("ভোটার ওই প্রার্থীকে লিডার বানিয়ে তার কাছে নিজের লগ কপি করে", "Voters elect the stale candidate and stream missing entries up to it"),
          t("ভোটার **ভোট প্রত্যাখ্যান করবে** (`voteGranted = false`); এর ফলে কেবল সব কমিটেড এন্ট্রি ধারণকারী প্রার্থীই মেজরিটি ভোট জিততে পারে — এটাই **Leader Completeness** নিশ্চিত করে!", "Voters **reject the vote** (`voteGranted = false`), guaranteeing that only a candidate holding all previously committed entries can win a majority (**Leader Completeness**)"),
          t("ভোটার ক্লাস্টার থেকে নিজেকে সরিয়ে নেয়", "Voters permanently leave the Raft cluster"),
        ],
        correctIndex: 2,
        explanation: t(
          "Database Internals Ch 14 (p. 475): যেকোনো কমিটেড এন্ট্রি অন্তত একটি মেজরিটিতে থাকে, এবং যেকোনো দুই মেজরিটির অন্তত একটি নোড কমন থাকে — তাই আপ-টু-ডেট লগ চেক নিশ্চিত করে কোনো কমিটেড এন্ট্রি কখনোই নতুন লিডারের হাতে হারাবে না!",
          "Because every committed entry resides on a majority and any two majorities intersect, rejecting stale candidates guarantees every new leader already contains all committed entries.",
        ),
      },
      {
        id: "ddia-consensus-q6",
        question: t(
          "একটি **৫-নোড (`N = 5`)** Raft বা etcd ক্লাস্টার সর্বোচ্চ কয়টি নোড ক্র্যাশ সহ্য করে স্বাভাবিক রাইট চালিয়ে যেতে পারে, এবং কেন সাধারণত জোড় সংখ্যার বদলে **বিজোড় সংখ্যক** (৩, ৫, ৭) নোড রাখা হয়?",
          "How many crashed nodes can a **5-node (`N = 5`)** Raft/etcd cluster tolerate while staying available for writes, and why are **odd** cluster sizes (3, 5, 7) preferred over even sizes?",
        ),
        options: [
          t("৫-নোড ক্লাস্টার সর্বোচ্চ **২টি** ক্র্যাশ সহ্য করে (মেজরিটি `3`); আর ৪-নোড ক্লাস্টারের মেজরিটিও `3` হওয়ায় তা মাত্র **১টি** ক্র্যাশ সহ্য করে — অর্থাৎ ৪র্থ নোডটি ফল্ট-টলারেন্স না বাড়িয়েই নেটওয়ার্ক পার্টিশনে টাই (2-vs-2 split) ও রাইট ল্যাটেন্সি বাড়ায়!", "A 5-node cluster tolerates **2** crashes (majority `3`); a 4-node cluster ALSO requires majority `3` and tolerates only **1** crash (same as 3 nodes) while risking 2-vs-2 deadlocks during partitions"),
          t("৫-নোড ক্লাস্টার ৪টি ক্র্যাশ সহ্য করে; জোড় সংখ্যা নিষিদ্ধ কারণ Raft শুধু মৌলিক সংখ্যায় চলে", "5 nodes tolerate 4 crashes; Raft mathematically requires prime numbers"),
          t("৫-নোড ক্লাস্টার কেবল ১টি ক্র্যাশ সহ্য করে", "A 5-node cluster tolerates only 1 crash"),
          t("ক্লাস্টারের সাইজ যত বাড়ে রাইট ল্যাটেন্সি তত কমে", "Larger clusters always reduce write latency"),
        ],
        correctIndex: 0,
        explanation: t(
          "ফর্মুলা হলো `N = 2f + 1`: `N=3 -> f=1`, `N=4 -> f=1` (কোনো লাভ নেই!), `N=5 -> f=2`, `N=7 -> f=3`। তাই প্রোডাকশনে etcd/ZooKeeper সবসময় ৩ বা ৫ নোডে চালানো হয়।",
          "Majority quorum formula `N = 2f + 1` means `N=3` and `N=4` both tolerate `f=1`, while `N=5` tolerates `f=2`. Odd sizes maximize fault tolerance per node and avoid even split ties.",
        ),
      },
    ],
    furtherReading: [
      {
        title: "Designing Data-Intensive Applications (DDIA, 2017 Final Ed.)",
        author: "Martin Kleppmann",
        section: t(
          "Ch 9: Consistency and Consensus (Linearizability, CAP Theorem, Causality & Lamport Timestamps, Total Order Broadcast, 2PC/3PC, Fault-Tolerant Consensus, ZooKeeper/etcd — PDF পৃ. ৩৪৩–৪০৬, বই পৃ. ৩২১–৩৮৪)",
          "Ch 9: Consistency and Consensus (Linearizability, CAP Theorem, Causality & Lamport Timestamps, Total Order Broadcast, 2PC/3PC, Fault-Tolerant Consensus, ZooKeeper/etcd — PDF pp. 343–406, book pp. 321–384)",
        ),
      },
      {
        title: "Database Internals",
        author: "Alex Petrov",
        section: t(
          "Ch 14: Consensus (Atomic Broadcast / Zab, Paxos Proposers-Acceptors-Learners, Multi-Paxos, Raft Leader Election & Log Replication, PBFT — PDF পৃ. ৪৪১–৪৮২)",
          "Ch 14: Consensus (Atomic Broadcast / Zab, Paxos Proposers-Acceptors-Learners, Multi-Paxos, Raft Leader Election & Log Replication, PBFT — PDF pp. 441–482)",
        ),
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে: কনসিস্টেন্সি ও কনসেন্সাসের ৫টি মূল স্তম্ভ", "Before You Start: 5 Pillars of Consistency & Consensus"),
        intro: t("Raft, Paxos এবং 2PC-র ভেতরের মেকানিক্স বুঝতে এই পাঁচটি ধারণা পরিষ্কার রাখো।", "Keep these five concepts crisp as you trace distributed agreement protocols."),
        terms: [
          { term: "Linearizability", meaning: t("একক অবজেক্টের ওপর অ্যাটমিক ও রিয়েল-টাইম তাজা মান দেখার গ্যারান্টি — যেন ডেটার একটাই কপি আছে।", "Single-object real-time recency guarantee making replicas appear like one atomic copy.") },
          { term: "Total Order Broadcast", meaning: t("সব নোডে কোনো মেসেজ না হারিয়ে ঠিক একই স্থির ক্রমে ডেলিভার করার প্রোটোকল (Consensus-এর সমতুল্য)।", "Reliable delivery of all messages to all nodes in the exact same fixed order (equivalent to consensus).") },
          { term: "FLP Impossibility", meaning: t("সম্পূর্ণ অ্যাসিঙ্ক্রোনাস নেটওয়ার্কে একটিমাত্র নোড ক্র্যাশ হলেও কোনো ডিটারমিনিস্টিক অ্যালগরিদম সবসময় কনসেন্সাস শেষ করার গ্যারান্টি দিতে পারে না — তাই Raft/Paxos টাইমআউট ও র‍্যান্ডমাইজেশন ব্যবহার করে!", "In a purely asynchronous network with even 1 crash, no deterministic algorithm guarantees consensus termination—hence Raft/Paxos use randomized timeouts.") },
          { term: "Raft Term", meaning: t("লিডারশিপের ক্রমবর্ধমান লজিক্যাল যুগ নম্বর (Fencing Token-এর মতোই কাজ করে স্টেল লিডার থামাতে)।", "Monotonically increasing logical epoch number acting as a fencing token to depose stale leaders.") },
          { term: "Quorum Intersection", meaning: t("যেকোনো দুটি মেজরিটি (`> N/2`) সেটে অন্তত ১টি সাধারণ নোড থাকবেই — এটাই Raft ও Paxos-এর সেফটির গাণিতিক ভিত্তি।", "Any two majorities (`> N/2`) overlap by at least one node—the mathematical bedrock of consensus safety.") },
        ],
      },
      naiveExample: {
        heading: t("নাইভ কোড: কনসেন্সাস ছাড়াই 'সবচেয়ে বড় Node ID-ই লিডার' ধরে নেওয়া (Split-Brain)!", "Naive Code: Electing a Leader by 'Highest Reachable Node ID' (Instant Split-Brain!)"),
        intro: t("অনেকে কনসেন্সাস না বুঝে হার্টবিট দেখে জীবিত নোডগুলোর মধ্যে সর্বোচ্চ ID-কে লিডার বেছে নেন — দেখো নেটওয়ার্ক পার্টিশনে কী বিপর্যয় ঘটে:", "Without majority quorum consensus, picking the highest reachable ID as leader guarantees split-brain during a partition:"),
        lang: "rust",
        code: `// NAIVE LEADER ELECTION — NO QUORUM, NO TERM!
fn naive_am_i_leader(my_id: u32, reachable_peers: &[u32]) -> bool {
    let max_peer = reachable_peers.iter().copied().max().unwrap_or(0);
    my_id > max_peer
}
// Partition splits [1, 2] from [3, 4, 5]:
// Node 2 sees only [1] -> 2 > 1 => "I AM LEADER!"
// Node 5 sees [3, 4]   -> 5 > 4 => "I AM LEADER!"`,
        output: `SPLIT-BRAIN! Both Node 2 and Node 5 accept conflicting writes concurrently!`,
        whyItFailed: [
          t("কোনো মেজরিটি কুয়োরাম (`> N/2`) চেক না থাকায় সংখ্যালঘু পার্টিশন `[1, 2]`-এও Node 2 নিজেকে লিডার ঘোষণা করেছে!", "With no majority quorum check, minority partition `[1, 2]` also elects a leader."),
          t("কোনো Term/Epoch নম্বর না থাকায় পার্টিশন জোড়া লাগার পর কার রাইট আসল আর কারটা বাতিল তা মীমাংসা করা অসম্ভব।", "Without monotonic Terms, healing the partition leaves diverging, irreconcilable histories."),
          t("একই ইউজারনেম বা ব্যাংক ব্যালেন্সে দুটি লিডার আলাদা আলাদা রাইট কমিট করে স্থায়ী ডেটা করাপশন ঘটায়!", "Both leaders commit conflicting mutations, permanently violating safety invariants."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: Randomized Election Timeout দিয়ে Split Vote এড়ানো", "Step 1: Randomized Election Timeouts to Break Split Votes"),
          explain: t("সব ফলোয়ার যদি ঠিক একই সময়ে (যেমন ৩০০ms) লিডার-মৃত্যু টের পেয়ে প্রার্থী হয়, তবে কেউ মেজরিটি পাবে না (split vote)। তাই Raft প্রতিটি নোডের ইলেকশন টাইমআউট এলোমেলো রেঞ্জে (যেমন `150–300ms`) রাখে যাতে একজন আগে জেগে উঠে সহজেই মেজরিটি ভোট জিতে নেয়।", "If all followers time out simultaneously, votes split endlessly. Raft picks a randomized timeout (e.g., `150–300 ms`) per node so one candidate wakes first and wins a majority cleanly."),
          lang: "c",
          code: `// Pick randomized election timeout in [150ms, 300ms] to avoid livelock
uint32_t next_election_timeout_ms(uint32_t rng_val) {
    return 150 + (rng_val % 151);
}`,
          output: `Node 3 times out at 168ms (wins Term 5); Node 4 (241ms) & Node 5 (287ms) vote for Node 3`,
          breakdown: [
            t("র‍্যান্ডমাইজেশন FLP Impossibility-র লাইভলক বাস্তবে অত্যন্ত কমিয়ে দেয়।", "Randomization practically eliminates split-vote livelock."),
            t("লিডার প্রতি ~50ms পরপর `AppendEntries` হার্টবিট পাঠিয়ে ফলোয়ারদের টাইমার রিসেট রাখে।", "Healthy leaders send `AppendEntries` heartbeats well below 150ms to reset follower timers."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: Raft `AppendEntries` ও Log Matching Property", "Step 2: Raft `AppendEntries` Consistency Check (Log Matching)"),
          explain: t("লিডার নতুন এন্ট্রি পাঠানোর সময় ঠিক তার আগের এন্ট্রির `(prev_log_index, prev_log_term)` জুড়ে দেয়। ফলোয়ারের লগে ওই ইনডেক্সে ওই টার্ম না মিললে ফলোয়ার রিজেক্ট করে, আর লিডার ইনডেক্স পেছনে নিয়ে ফলোয়ারের ডাইভার্জেন্ট আনকমিটেড এন্ট্রি ওভাররাইট করে সিঙ্ক করে!", "Each `AppendEntries` RPC carries `(prev_log_index, prev_log_term)`. If a follower's log disagrees, it rejects and the leader decrements `nextIndex` until they find the highest common prefix and overwrite divergent uncommitted tail entries."),
          lang: "rust",
          code: `fn append_entries_check(log: &[(u64, String)], prev_idx: usize, prev_term: u64) -> bool {
    if prev_idx == 0 { return true; }
    match log.get(prev_idx - 1) {
        Some((term, _)) => *term == prev_term, // Log Matching Property!
        None => false, // Missing entries -> leader will backtrack nextIndex
    }
}`,
          output: `prev_idx=10, prev_term=4 matches -> follower appends index 11 & replies success=true`,
          breakdown: [
            t("ইন্ডাকশন প্রমাণ: দুটি লগে একই `(index, term)` থাকলে তার আগের সমস্ত এন্ট্রিও হুবহু এক!", "By induction, if two logs share an entry at `(index, term)`, all preceding entries are identical."),
            t("লিডার কখনোই নিজের লগের এন্ট্রি মুছে ফেলে না — কেবল ফলোয়াররাই লিডারের লগের সাথে মিলে যায়।", "Leaders only append; followers overwrite conflicting uncommitted suffixes to match the leader."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: Majority Commit ও Linearizable Read (`ReadIndex`)", "Step 3: Committing on Majority Quorum & Avoiding Stale Leader Reads"),
          explain: t("রাইট মেজরিটিতে রেপ্লিকেট হলে লিডার `commitIndex` বাড়িয়ে স্টেট মেশিনে প্রয়োগ করে। কিন্তু সতর্ক থাকো: নেটওয়ার্ক পার্টিশনে থাকা পুরোনো লিডার যদি কোনো চেক ছাড়াই লোকাল স্টেট থেকে রিড ফেরত দেয়, তবে স্টেল রিড হতে পারে! তাই Linearizable Read-এর আগে লিডার এক রাউন্ড হার্টবিট (`ReadIndex`) চালিয়ে নিশ্চিত হয় সে এখনো মেজরিটির লিডার আছে।", "Once replicated to a majority, the leader advances `commitIndex` and applies the command. For **linearizable reads**, the leader must still confirm leadership with a majority (`ReadIndex` heartbeat round) so a partitioned deposed leader never serves stale data!"),
          lang: "csharp",
          code: `// Linearizable ReadIndex flow on Raft Leader:
public async Task<string> ReadLinearizableAsync(string key)
{
    long readIndex = _commitIndex;
    // Confirm with a majority of peers that we are STILL leader (blocks partitioned zombie leader!)
    bool stillLeader = await ConfirmLeadershipQuorumAsync(_currentTerm);
    if (!stillLeader) throw new NotLeaderException("Deposed by higher term");
    await WaitUntilAppliedAsync(readIndex);
    return _stateMachine[key];
}`,
          output: `Quorum heartbeat confirmed (3/5) -> ReadIndex=42 applied -> Linearizable value returned!`,
          breakdown: [
            t("`ReadIndex` ডিস্কে কোনো রিড-এন্ট্রি লগ না লিখেই লিনিয়ারাইজেবল রিড দেয়!", "`ReadIndex` delivers linearizable reads without writing dummy read records to the Raft log."),
            t("পার্টিশনড পুরোনো লিডার কোয়োরাম হার্টবিট না পেয়ে এরর দেয় — ফলে স্টেল রিড শূন্য!", "A partitioned old leader fails the quorum check and refuses stale reads."),
          ],
        },
      ],
      symbolWarning: {
        title: t("সতর্কতা: কনসিস্টেন্সি ও কনসেন্সাস নিয়ে যে ৩টি ভুল ধারণা ইন্টারভিউ ও প্রোডাকশনে বিপদে ফেলে", "Warning: 3 Consistency & Consensus Myths That Break Systems"),
        items: [
          {
            symbol: "ZooKeeper / etcd Default Read",
            context: t("কোঅর্ডিনেশন সার্ভিস থেকে ডেটা পড়া", "Reading from ZooKeeper / etcd"),
            meaning: t("DDIA PDF p. 352 ফুটনোট: ZooKeeper-এ ডিফল্ট রিড যেকোনো ফলোয়ার থেকে আসতে পারে (স্টেল হতে পারে!); লিনিয়ারাইজেবল রিড চাইলে ZooKeeper-এ `sync()` কল করতে হয় এবং etcd-এ ডিফল্ট Quorum/Linearizable রিড রাখতে হয়!", "By default ZooKeeper reads may hit a lagging follower; linearizable reads require calling `sync()` first (or etcd's default linearizable quorum read)."),
          },
          {
            symbol: "Leaderless Quorum (W + R > N)",
            context: t("Dynamo / Cassandra লিনিয়ারাইজেবিলিটি দাবি", "Assuming `W + R > N` gives Linearizability"),
            meaning: t("DDIA Ch 9 (PDF pp. 356–357): স্লপি কুয়োরাম না থাকলেও এবং `W + R > N` মানলেও নেটওয়ার্ক রেস কন্ডিশনের কারণে Dynamo-style কুয়োরাম লিনিয়ারাইজেবল **নয়** (সিঙ্ক্রোনাস রিড-রিপেয়ার ও LWW বাদ না দেওয়া পর্যন্ত)!", "Even strict `W + R > N` in Dynamo-style stores is NOT linearizable without synchronous read repair and avoiding LWW timestamp races!"),
          },
          {
            symbol: "Raft Current-Term Commit Rule",
            context: t("Raft ফেলিওর রিকভারি এজ কেস (Fig. 8 of Raft paper)", "Raft leader committing old-term entries"),
            meaning: t("নতুন লিডার কখনোই কেবল রেপ্লিকা গুনে **আগের টার্মের** আনকমিটেড এন্ট্রি সরাসরি কমিট করে না — নিজের **বর্তমান টার্মের** একটি এন্ট্রি মেজরিটিতে কমিট হলেই তার আগের সব এন্ট্রি পরোক্ষভাবে নিরাপদে কমিট হয়!", "A Raft leader never commits an entry from a previous term by counting replicas alone; it commits an entry from its OWN current term, which indirectly commits all prior entries safely."),
          },
        ],
      },
      traps: [
        {
          title: t("ফাঁদ ১: ক্লাস্টারের লিডার থেকে হার্টবিট চেক না করেই লিনিয়ারাইজেবল রিড সার্ভ করা", "Trap 1: Serving 'Linearizable' Reads Directly From Leader Memory Without Quorum Confirmation"),
          severity: "crash",
          lang: "rust",
          incorrectCode: `fn read_key(&self, key: &str) -> Result<String, &'static str> {
    if self.role == Role::Leader {
        // BUG: What if we were partitioned 5s ago and a new leader already committed a newer value?
        return Ok(self.kv[key].clone());
    }
    Err("not leader")
}`,
          errorOutput: `Partitioned old leader serves stale balance=500 after new leader already debited to 0!`,
          correctCode: `async fn read_key_linearizable(&self, key: &str) -> Result<String, &'static str> {
    self.confirm_leader_via_read_index().await?; // 1 RTT majority heartbeat check!
    Ok(self.kv[key].clone())
}`,
          explanation: t("পার্টিশনড পুরোনো লিডার নিজে জানে না যে অন্য পাশে নতুন লিডার নির্বাচিত হয়ে গেছে। `ReadIndex` বা ক্লক-বাউন্ডেড লিডার লিজ ছাড়া লোকাল রিড লিনিয়ারাইজেবিলিটি ভাঙে।", "A partitioned leader does not immediately know it was deposed. Confirming leadership via `ReadIndex` preserves linearizability."),
        },
        {
          title: t("ফাঁদ ২: হেটারোজিনিয়াস মাইক্রোসার্ভিসে XA / 2PC চালানো", "Trap 2: Running Heterogeneous XA / 2PC Across Microservices & Message Brokers"),
          severity: "perf",
          lang: "csharp",
          incorrectCode: `// Distributed XA transaction spanning PostgreSQL + RabbitMQ/MSMQ across services:
using var scope = new TransactionScope(TransactionScopeOption.Required);
await orderDb.InsertOrderAsync(order);
await legacyQueue.SendXaMessageAsync(order);
scope.Complete(); // Coordinator crash leaves orphaned DB locks blocking whole table!`,
          errorOutput: `Coordinator restart failed -> PostgreSQL prepared transaction holds row locks for 4 hours!`,
          correctCode: `// Transactional Outbox Pattern: single-DB ACID commit + async relay / CDC!
await using var tx = await orderDb.BeginTransactionAsync();
await orderDb.InsertOrderAsync(order);
await orderDb.InsertOutboxEventAsync(new OrderCreated(order.Id));
await tx.CommitAsync(); // Zero 2PC blocking, 10x faster!`,
          explanation: t("DDIA Ch 9 (PDF pp. 382–385): হেটারোজিনিয়াস XA 2PC সিঙ্গেল-নোড ট্রানজ্যাকশনের চেয়ে ১০ গুণ ধীর হতে পারে এবং কোঅর্ডিনেটর ক্র্যাশে orphaned prepared transactions হাতে ধরে রিসলভ করতে হয়।", "Heterogeneous XA 2PC adds heavy `fsync` + network round-trip overhead and risks orphaned in-doubt locks. Prefer the Transactional Outbox or Saga pattern across services."),
        },
        {
          title: t("ফাঁদ ৩: কনসেন্সাস স্টোরে (etcd/ZooKeeper) অ্যাপ্লিকেশনের পুরো ডেটাবেস রাখা", "Trap 3: Treating etcd / ZooKeeper as a Bulk Application Database"),
          severity: "perf",
          lang: "c",
          incorrectCode: `// Writing 50,000 user session blobs/sec into etcd (Raft log + BoltDB):
for (int i = 0; i < 50000; i++) {
    etcd_put(key[i], huge_payload_2mb[i]); // Raft log explodes & heartbeats starve!
}`,
          errorOutput: `etcd WAL fsync stalls -> heartbeat timeout -> nonstop leader election storm!`,
          correctCode: `// Keep ONLY small, low-churn coordination metadata in etcd/ZooKeeper:
// e.g. leader leases, partition maps, config flags, fencing epochs!
etcd_put("/cluster/shard-01/leader", "node-3", lease_id);`,
          explanation: t("DDIA Ch 9 (PDF p. 392): ZooKeeper ও etcd র‍্যামে ফিট হওয়া ছোট কোঅর্ডিনেশন মেটাডেটার জন্য (লিডার নির্বাচন, পার্টিশন ম্যাপ, কনফিগ) — হাই-থ্রুপুট অ্যাপ্লিকেশন ডেটা সবসময় শার্ডেড ডেটাবেসে রাখবে।", "ZooKeeper and etcd replicate every write through a single Raft/Zab leader and fit working state in RAM; use them for coordination metadata, not bulk high-churn application payloads."),
        },
      ],
      advancedDive: {
        heading: t("ডিপ ডাইভ: Paxos vs Zab vs Raft এবং Multi-Raft (CockroachDB / TiKV / Spanner)", "Deep Dive: Paxos vs. Zab vs. Raft & Scaling Beyond One Leader via Multi-Raft"),
        intro: t("কেন Google Spanner, CockroachDB আর TiKV একটিমাত্র Raft গ্রুপের বদলে হাজার হাজার Raft গ্রুপ চালায়?", "How modern distributed SQL databases scale consensus horizontally using Multi-Raft:"),
        blocks: [
          {
            title: t("১. Paxos, Zab এবং Raft — মূল পার্থক্য কোথায়?", "1. Paxos vs. Zab vs. Raft: Same Core Theory, Different Ergonomics"),
            body: t("**Single-Decree Paxos** (Lamport) একটি মান ঠিক করতে `Prepare/Promise` ও `Accept/Accepted` দুই রাউন্ডে কাজ করে; বাস্তবে লগ বানাতে **Multi-Paxos** লাগে যা ইমপ্লিমেন্ট করা জটিল। **Zab** (ZooKeeper) সরাসরি প্রাইমারি-ব্যাকআপ অ্যাটমিক ব্রডকাস্টের জন্য তৈরি (`Discovery → Sync → Broadcast`, `zxid` ফেন্সিং)। **Raft** (Ongaro & Ousterhout, 2013) বুঝতে ও ইমপ্লিমেন্ট করতে সহজ হওয়ার জন্য স্ট্রং লিডারশিপ ও কনটিগুয়াস লগ এনফোর্স করে — সবগুলোর ফল্ট-টলারেন্সই সমান (`2f + 1`)।", "Single-decree Paxos decides one value; Multi-Paxos adds leader leases for logs but leaves gaps for implementers. Zab targets primary-backup atomic broadcast for ZooKeeper. Raft enforces strong leadership and contiguous logs for understandability—all three share the same `2f + 1` quorum foundation."),
          },
          {
            title: t("২. সিঙ্গেল কনসেন্সাস লিডার বটলনেক ভাঙা: Multi-Raft", "2. Breaking the Single-Leader Bottleneck With Multi-Raft"),
            body: t("একটি Raft গ্রুপে সব রাইট এক লিডারের মধ্য দিয়ে যায় বলে থ্রুপুট সীমিত। তাই **CockroachDB**, **TiKV** ও **YugabyteDB** ডেটাকে 64 MB-র হাজার হাজার **Range/Region**-এ ভাগ করে প্রতিটি রেঞ্জের জন্য একটি আলাদা ৩-নোড Raft গ্রুপ চালায়! একই নোড কিছু রেঞ্জের লিডার এবং অন্য কিছু রেঞ্জের ফলোয়ার — ফলে রাইট থ্রুপুট শত শত নোডে লিনিয়ারভাবে স্কেল করে, আর ক্রস-রেঞ্জ ট্রানজ্যাকশনে Raft-এর ওপর অভ্যন্তরীণ 2PC চলে (যেখানে কোঅর্ডিনেটর নিজেও Raft-রেপ্লিকেটেড বলে ব্লকিং সমস্যা দূর হয়!)।", "A single Raft group is bottlenecked by one leader. **Multi-Raft** (CockroachDB, TiKV, Spanner's Paxos groups) shards data into thousands of 64 MB ranges, each managed by its own Raft group. Cross-range transactions layer internal 2PC on top of Raft-replicated coordinators, eliminating 2PC's single-point coordinator crash flaw!"),
          },
          {
            title: t("৩. কজাল কনসিস্টেন্সি: Linearizability ছাড়া সবচেয়ে শক্তিশালী মডেল", "3. Causal Consistency: The Sweet Spot Without Linearizability's Latency"),
            body: t("DDIA Ch 9 (PDF p. 365) দেখায়: Linearizability না নিলে যে কেবল অগোছালো Eventual Consistency নিতে হবে তা নয়! **Causal Consistency** নেটওয়ার্ক পার্টিশনেও অ্যাভেইলেবল থাকে এবং ক্রস-ডেটাসেন্টার রাইট ল্যাটেন্সি কম রাখে, তবুও কারণ-ও-ফলাফলের ক্রম (যেমন প্রশ্নের আগে উত্তর না দেখা) নিখুঁতভাবে রক্ষা করে।", "Causal consistency is the strongest consistency model that remains available under network partitions and avoids cross-datacenter coordination latency while still preserving cause-and-effect order."),
          },
        ],
        checklist: [
          t("যেখানে ইউনিকনেস বা সিঙ্গেল-লিডার দরকার সেখানে Consensus (etcd/ZooKeeper/SQL serializable) ব্যবহার করেছ, নাকি শুধু LWW?", "Used consensus or strong leader serialization for uniqueness/locks rather than LWW?"),
          t("Raft/etcd ক্লাস্টারে বিজোড় সংখ্যক নোড (৩ বা ৫) ভিন্ন অ্যাভেইলেবিলিটি জোনে রেখেছ?", "Deployed odd-sized (3 or 5) Raft/etcd clusters across distinct failure domains (AZs)?"),
          t("মাইক্রোসার্ভিসের মাঝে হেটারোজিনিয়াস 2PC এড়িয়ে Transactional Outbox / Idempotent Saga বেছে নিয়েছ?", "Avoided heterogeneous XA 2PC across microservices in favor of Outbox + idempotent Sagas?"),
        ],
      },
      practicePrompt: {
        title: t("হাতে-কলমে চ্যালেঞ্জ: Raft `commitIndex` আপডেট হিসাব করা", "Hands-On Challenge: Compute Raft Leader's New `commitIndex`"),
        prompt: t(
          "একটি ৫-নোড Raft ক্লাস্টারে লিডারের বর্তমান টার্ম `5`, এবং `match_index` অ্যারে (নিজসহ ৫ নোডের সর্বশেষ রেপ্লিকেটেড ইনডেক্স) হলো `[14, 14, 12, 10, 8]`। লগের প্রতিটি ইনডেক্সের টার্ম `term_at(idx)` জানা আছে। লিডারের নতুন `commitIndex` কত হবে তা বের করার ফাংশন লেখো (মনে রেখো: কেবল `term_at(n) == current_term` হলেই মেজরিটি ইনডেক্স কমিট করা যাবে!)।",
          "Given a 5-node Raft cluster in `current_term = 5` with `match_index = [14, 14, 12, 10, 8]` and log terms per index, write a function to find the highest safe `commitIndex` replicated on a majority (`>= 3` nodes) whose entry belongs to `current_term`.",
        ),
        hint: t("`match_index`-কে বড় থেকে ছোট সাজালে ঠিক মাঝখানের উপাদানটি (`sorted[n / 2]`, এখানে `12`) হলো মেজরিটিতে রেপ্লিকেটেড সর্বোচ্চ ইনডেক্স — এবার চেক করো তার টার্ম `current_term` কি না!", "Sort `match_index` descending; index `n / 2` (here `12`) is the highest index on a majority. Advance `commitIndex` to `N` only if `log_term[N] == current_term`."),
        lang: "rust",
        sampleSolution: `fn compute_commit_index(mut match_index: Vec<usize>, log_terms: &[u64], current_term: u64, old_commit: usize) -> usize {
    match_index.sort_unstable_by(|a, b| b.cmp(a)); // descending
    let majority_idx = match_index[match_index.len() / 2]; // 3rd highest of 5 => >=3 replicas!
    if majority_idx > old_commit && log_terms[majority_idx] == current_term {
        majority_idx
    } else {
        old_commit
    }
}

fn main() {
    let mut terms = vec![0u64; 15];
    for i in 1..=10 { terms[i] = 4; }
    for i in 11..=14 { terms[i] = 5; }
    let new_commit = compute_commit_index(vec![14, 14, 12, 10, 8], &terms, 5, 9);
    println!("New safe commitIndex = {}", new_commit); // 12
}`,
      },
      nextBridge: {
        text: t(
          "কনসেন্সাস ও Total Order Broadcast আমাদের শেখাল কীভাবে একটি অভিন্ন লগে সব পরিবর্তন ক্রমানুসারে জমা হয়। এবার DDIA-র শেষ ও সবচেয়ে আধুনিক অংশে (Ch 10–12) দেখব কীভাবে এই অ্যাপিেন্ড-অনলি লগকেই কেন্দ্র করে তৈরি হয় আধুনিক **Batch (MapReduce/Dataflow) ও Stream Processing (Kafka, CDC, Event Sourcing, Watermarks, Stream Joins ও End-to-End Exactly-Once)** আর্কিটেকচার!",
          "Total Order Broadcast showed us the unifying power of an ordered append-only log. Now let's enter DDIA Part III (Ch 10–12) to see how logs power **Batch & Stream Processing: MapReduce vs. Dataflow, Kafka, CDC, Event Sourcing, Event-Time Watermarks, Stream Joins, and End-to-End Exactly-Once**!",
        ),
        nextSlug: "ddia-batch-stream-processing",
        nextTitle: t(
          "Batch ও Stream Processing: MapReduce/Dataflow, Kafka, CDC, Watermarks ও Exactly-Once",
          "Batch & Stream Processing: MapReduce/Dataflow, Kafka, CDC, Watermarks & Exactly-Once",
        ),
      },
    },
  },

  // =========================================================================
  // LESSON 609: ddia-batch-stream-processing
  // =========================================================================
  {
    slug: "ddia-batch-stream-processing",
    stageId: 5,
    order: 609,
    codeMode: "tri-lang",
    title: t(
      "Batch ও Stream Processing: MapReduce/Dataflow, Kafka, CDC, Watermarks ও Exactly-Once",
      "Batch & Stream Processing: MapReduce/Dataflow, Kafka, CDC, Watermarks & Exactly-Once",
    ),
    shortTitle: t("Batch, Kafka, CDC, Watermarks ও Exactly-Once", "Batch, Streams, CDC & Exactly-Once"),
    summary: t(
      "ডেটাবেস আর স্ট্রিম আসলে একই মুদ্রার দুই পিঠ! DDIA Part III (Ch 10–12)-এর আলোকে শিখবে কীভাবে **MapReduce**-এর ইন্টারমিডিয়েট ডিস্ক ম্যাটেরিয়ালাইজেশন সীমাবদ্ধতা কাটিয়ে আধুনিক **Dataflow Engine** (Spark/Flink) পাইপলাইন চালায়, কেন **AMQP/JMS কিউ**-এর চেয়ে **Partitioned Log Broker (Kafka)** রিপ্লে ও অর্ডারিংয়ে আলাদা, কীভাবে **CDC (Change Data Capture)** ও **Event Sourcing** ডুয়াল-রাইট রেস কন্ডিশন চিরতরে দূর করে, **Event-Time বনাম Processing-Time Watermark**, ৩ ধরনের **Stream Join**, এবং কেন প্রোডাকশনে সত্যিকারের **Effectively-Once (Exactly-Once)** পেতে **End-to-End Idempotence** অপরিহার্য।",
      "Databases and event streams are two sides of the same coin! Grounded in DDIA Part III (Ch 10–12), learn how **Dataflow engines** (Spark/Flink) overcome **MapReduce**'s intermediate materialization overhead, why **partitioned log brokers (Kafka)** differ from AMQP/JMS queues via offsets and replay, how **CDC** and **Event Sourcing** eliminate dual-write race conditions, how **Event-Time watermarks**, window types, and **Stream Joins** handle stragglers, and why true **Effectively-Once** delivery demands **End-to-End Idempotence**.",
    ),
    readMinutes: 32,
    difficulty: "Advanced",
    prerequisites: ["ddia-consistency-consensus-raft"],
    whyItMatters: t(
      "আধুনিক কোনো বড় অ্যাপ্লিকেশনই কেবল একটি SQL ডেটাবেসে চলে না — একসাথে থাকে PostgreSQL (OLTP), Elasticsearch (Search), Redis (Cache), আর Snowflake/ClickHouse (Analytics)। অ্যাপ্লিকেশন কোড থেকে সবার কাছে একসাথে রাইট (`dual writes`) করলে নেটওয়ার্ক রেস কন্ডিশনে সিস্টেমগুলো স্থায়ীভাবে অসামঞ্জস্যপূর্ণ হয়ে পড়ে! Partitioned Logs (Kafka), CDC, Stream Joins এবং End-to-End Idempotence আয়ত্ত করলে তুমি জিরো-ডেটা-লস ইভেন্ট-ড্রিভেন আর্কিটেকচার ডিজাইন করতে পারবে।",
      "No real large-scale system runs on a single database—you sync OLTP (PostgreSQL), search (Elasticsearch), caches (Redis), and analytics warehouses together. Application-level **dual writes** inevitably drift out of sync under concurrency and partial failures. Mastering Partitioned Logs, CDC, Event-Time Watermarks, and End-to-End Idempotence equips you to build clean, self-healing derived data architectures.",
    ),
    mentalModel: {
      heading: t(
        "স্টেট হলো স্ট্রিমের ইন্টিগ্রাল, আর স্ট্রিম হলো স্টেটের ডেরিভেটিভ (DDIA Ch 11)!",
        "A Database Table Is the Integral of a Stream; a Changelog Stream Is the Derivative of a Table",
      ),
      paragraphs: [
        t(
          "ডেটা প্রসেসিংয়ের শুরুটা ছিল **Batch Processing** (DDIA Ch 10, PDF pp. 411–455) — সীমাবদ্ধ (bounded) ইনপুট ফাইল পড়ে আউটপুট বানানো। ইউনিক্স পাইপ (`cat | sort | uniq`) যেভাবে ইমিউটেবল ডেটা প্রবাহিত করে, **MapReduce** ঠিক সেটাই হাজার মেশিনে HDFS-এর ওপর করেছে (Sort-Merge Join, Reduce-Side ও Broadcast Hash Join)। কিন্তু MapReduce-এর বড় দুর্বলতা ছিল **Materialization of Intermediate State** (PDF pp. 441–444): ৫০ ধাপের একটি ওয়ার্কফ্লোতে প্রতিটি ধাপের ফলাফল পুরোপুরি HDFS ডিস্কে লেখা ও রেপ্লিকেট না হওয়া পর্যন্ত পরের ধাপ শুরুই হতে পারত না! এই বাধা ভাঙতেই এসেছে **Dataflow Engines** (Apache Spark, Apache Flink, Tez) — এরা পুরো কম্পিউটেশনকে একটি DAG অপারেটর গ্রাফ হিসেবে দেখে, ইন্টারমিডিয়েট ডেটা নেটওয়ার্ক/র‍্যামে স্ট্রিম করে, কেবল দরকার হলে সর্ট করে এবং ক্র্যাশ হলে লিনিয়াজ (lineage) থেকে রিকম্পিউট করে!",
          "**Batch Processing** (DDIA Ch 10, PDF pp. 411–455) transforms bounded immutable inputs—like Unix pipes scaled across clusters. **MapReduce** proved fault tolerance on commodity machines, yet suffered from **Materialization of Intermediate State** (PDF pp. 441–444): every job wrote its full intermediate output to HDFS before the next stage could begin. Modern **Dataflow Engines** (Spark, Flink, Tez) generalize MapReduce into pipelined operator DAGs, streaming intermediate records in memory, sorting only when needed, and recomputing lost partitions from lineage.",
        ),
        t(
          "ব্যাচ প্রসেসিং ঘণ্টার পর ঘণ্টা অপেক্ষা করে; রিয়েল-টাইমে অসীম (unbounded) ইভেন্ট প্রসেস করাই **Stream Processing** (DDIA Ch 11, PDF pp. 461–502)। এখানে দুটি ব্রোকার আর্কিটেকচার আলাদা চেনা জরুরি: **(১) AMQP/JMS Message Broker** (RabbitMQ) প্রতিটি মেসেজ কনজিউমারকে দিয়ে `ACK` পেলেই ডিলিট করে দেয় (টাস্ক কিউয়ের জন্য ভালো, কিন্তু কনজিউমার ক্র্যাশে রি-ডেলিভারি হলে অর্ডার ভেঙে যায় এবং পুরোনো মেসেজ রিপ্লে করা যায় না)। **(২) Log-Based Partitioned Broker** (Apache Kafka, Pulsar) ডিস্কে অ্যাপিেন্ড-অনলি পার্টিশনড লগ ধরে রাখে! প্রতিটি পার্টিশনে অর্ডার ১০০% অটুট থাকে, কনজিউমার শুধু একটি সংখ্যা — **`offset`** — চেকপয়েন্ট করে, ফলে যেকোনো সময় `offset = 0` থেকে পুরো ইতিহাস আবার **রিপ্লে** করে নতুন সার্চ ইনডেক্স বা অ্যানালিটিক্স ভিউ তৈরি করা যায়!",
          "**Stream Processing** (DDIA Ch 11, PDF pp. 461–502) turns batch processing continuous over unbounded streams. Compare two broker families: **(1) AMQP/JMS Brokers** (RabbitMQ) delete messages on ack—great for async work queues, but redelivery breaks ordering and prohibits replay. **(2) Log-Based Partitioned Brokers** (Kafka, Pulsar) persist an append-only partitioned log on disk: every partition preserves strict order, consumers track only an integer **`offset`**, and new services can rewind to `offset = 0` to replay history and rebuild derived views.",
        ),
        t(
          "একাধিক ডেটা সিস্টেম (যেমন Postgres + Elasticsearch + Redis) সিঙ্ক রাখতে অ্যাপ্লিকেশন থেকে দুজায়গায় রাইট (**Dual Writes**, DDIA Fig 11-4, PDF pp. 474–475) করলে দুটি কনকারেন্ট রাইট উল্টো ক্রমে পৌঁছে ডেটা স্থায়ীভাবে নষ্ট করে দেয়! এর সমাধান হলো একটিমাত্র সিঙ্গেল-লিডার সোর্স-অব-ট্রুথ রাখা এবং সেখান থেকে অ্যাসিঙ্ক্রোনাস ইভেন্ট স্ট্রিম তৈরি করা: **(ক) Change Data Capture (CDC)** (যেমন Debezium) ডেটাবেসের WAL/binlog থেকে প্রতিটি রো-চেঞ্জ ক্যাপচার করে Kafka-তে পাঠায় (এবং **Log Compaction** দিয়ে প্রতিটি কী-র সর্বশেষ ভার্সন ধরে রাখে); **(খ) Event Sourcing** অ্যাপ্লিকেশন লেভেলেই ইমিউটেবল ডোমেইন ইভেন্ট (যেমন `SeatReserved`, `OrderCancelled`) লগে লেখে এবং বর্তমান স্টেট (Materialized View / CQRS) ইভেন্ট থেকে ডিরাইভ করে।",
          "Syncing Postgres, Elasticsearch, and Redis via application **Dual Writes** (DDIA Fig 11-4, PDF pp. 474–475) causes silent permanent divergence when concurrent requests interleave differently or one write fails. Instead, use one ordered log as the source of truth: **(a) Change Data Capture (CDC)** (e.g., Debezium) tails the database WAL/binlog into a log-compacted Kafka topic; **(b) Event Sourcing** stores immutable domain facts (`SeatReserved`, `PaymentCaptured`) directly as the log and derives mutable read views (CQRS) from it.",
        ),
        t(
          "স্ট্রিম প্রসেসিংয়ের সবচেয়ে সূক্ষ্ম চ্যালেঞ্জ হলো **সময় ও ফেলিওর** (DDIA PDF pp. 490–501 & Ch 12, PDF pp. 538–541)। নেটওয়ার্ক ডিলে বা অফলাইন মোবাইলের কারণে ঘটনা ঘটার সময় (**Event-Time**) আর সার্ভারে পৌঁছানোর সময় (**Processing-Time**) এক হয় না! Processing-Time দিয়ে ১-মিনিটের উইন্ডো গুনলে সার্ভার রিস্টার্টের পর ব্যাকলগ প্রসেস করার সময় ভুয়া ট্রাফিক স্পাইক দেখায়। তাই আধুনিক ইঞ্জিন (Flink/Beam) **Event-Time** ও **Watermarks** (একটি হিউরিস্টিক সিগন্যাল যে `t`-এর আগের সব ইভেন্ট চলে এসেছে) ব্যবহার করে, আর দেরিতে আসা **Straggler** ইভেন্টের জন্য উইন্ডো আপডেট/রিট্র্যাকশন বা সাইড-আউটপুট রাখে। আর **Stream Joins** তিন ধরনের: **Stream-Stream** (নির্দিষ্ট উইন্ডোতে সার্চ ও ক্লিক ম্যাচ), **Stream-Table** (CDC দিয়ে লোকাল টেবিল আপডেট রেখে ইভেন্ট এনরিচমেন্ট), ও **Table-Table** (দুটি চেঞ্জলগ থেকে ম্যাটেরিয়ালাইজড ভিউ)। সবশেষে **Exactly-Once (Effectively-Once)**: Flink-এর ব্যারিয়ার চেকপয়েন্ট বা Spark-এর মাইক্রোব্যাচ কেবল স্ট্রিম প্রসেসরের *ভেতরে* কাজ করে — কিন্তু বাইরে পেমেন্ট গেটওয়ে বা ডেটাবেসে রাইট করলে রিট্রাইয়ে ডুপ্লিকেট চার্জ হতে পারে! তাই DDIA Ch 12-এর **End-to-End Argument** বলে: প্রকৃত অর্থে একবারই ইফেক্ট নিশ্চিত করতে ক্লায়েন্ট থেকে ডেটাবেস পর্যন্ত **End-to-End Idempotency Key (Deduplication)** + Fencing রাখতেই হবে!",
          "The hardest challenges in streaming are **time and fault tolerance** (DDIA PDF pp. 490–501 & Ch 12, pp. 538–541). Because mobile devices go offline and networks stall, **Event-Time** diverges from **Processing-Time**; windowing by processing time turns crash recovery backlogs into fake traffic spikes! Modern engines use **Event-Time** with **Watermarks** (plus straggler policies: drop, retract/update, or side-output) across four window types (**Tumbling, Hopping, Sliding, Session**) and three join patterns (**Stream-Stream, Stream-Table enrichment, Table-Table**). Finally, **Exactly-Once (Effectively-Once)**: microbatching (Spark) and barrier checkpoints (Flink) protect internal operator state, but external side effects (billing, emails, DB writes) still duplicate on retry unless protected by **End-to-End Idempotence** (unique operation IDs + deduplication + fencing, DDIA Ch 12).",
        ),
      ],
      analogy: t(
        "একটি ব্যাংকের খাতার কথা ভাবো: তোমার বর্তমান অ্যাকাউন্ট ব্যালেন্স (`৫,০০০ টাকা`) হলো **Table (State)**, আর প্রতিটি জমা-খরচের তারিখ-অনুযায়ী পাসবুক এন্ট্রি (`+৭,০০০`, `-২,০০০`) হলো **Event Stream (Log)**! তুমি যদি পাসবুক (Event Stream) ঠিকঠাক রাখো, তবে মূল ব্যালেন্স টেবিল মুছে গেলেও প্রথম পাতা থেকে যোগ করে হুবহু `৫,০০০ টাকা` (এবং নতুন কোনো ট্যাক্স রিপোর্ট বা সার্চ ইনডেক্স!) যেকোনো সময় তৈরি করতে পারবে — কিন্তু শুধু `৫,০০০` সংখ্যাটা থাকলে কখনোই আগের ইতিহাস ফেরত পাবে না!",
        "Your bank account balance (`$5,000`) is a **Table (State)**, while the chronological ledger of deposits and withdrawals (`+$7,000`, `-$2,000`) is the **Event Stream (Log)**. From the immutable ledger you can always reconstruct the balance—or build brand-new analytics views—at any time; from a mutable overwritten balance alone, history is gone forever!",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "ধরো একটি স্ট্রিম প্রসেসর প্রতি মিনিটে ওয়েবসাইটের রিকোয়েস্ট সংখ্যা গণনা করে। প্রসেসরটি হঠাৎ **৫ মিনিটের জন্য ক্র্যাশ** করে আবার চালু হলো, এবং চালু হয়েই ১০ সেকেন্ডের মধ্যে আগের জমে থাকা ৫ মিনিটের সব Kafka মেসেজ প্রসেস করে ফেলল। যদি এটি **Processing-Time** উইন্ডো ব্যবহার করে বনাম **Event-Time** উইন্ডো ব্যবহার করে, তবে ড্যাশবোর্ডের গ্রাফে কী পার্থক্য দেখা যাবে?",
        "A stream processor counts requests per 1-minute window. It crashes for **5 minutes**, restarts, and drains the entire 5-minute Kafka backlog in 10 seconds. How does the metrics chart differ under **Processing-Time** vs. **Event-Time** windowing?",
      ),
      answer: t(
        "**Processing-Time**-এ ৫ মিনিটের পুরো ব্যাকলগ একসাথে রিস্টার্টের সেই ১ মিনিটের উইন্ডোতে ঢুকে **৫ গুণ বিশাল ভুয়া ট্রাফিক স্পাইক** (আর আগের ৫ মিনিটে ০) দেখাবে! কিন্তু **Event-Time**-এ প্রতিটি ইভেন্ট তার আসল ঘটার টাইমস্ট্যাম্প অনুযায়ী সঠিক পুরোনো মিনিটের বাক্সে বসবে, ফলে ড্যাশবোর্ডে আসল স্থিতিশীল ট্রাফিক কার্ভই দেখা যাবে!",
        "Under **Processing-Time**, all 5 minutes of backlogged events pile into the single restart minute—creating a fake **5x traffic spike** preceded by 5 minutes of zeros! Under **Event-Time**, every event lands in the historical minute it actually occurred, preserving the true traffic curve.",
      ),
    },
    visualizerId: "stream-pipeline",
    visualizerIntro: t(
      "নিচের ইন্টারেক্টিভ Stream Pipeline ভিজ্যুয়ালাইজারে Kafka পার্টিশন, কনজিউমার অফসেট, ইভেন্ট-টাইম ওয়াটারমার্ক এবং উইন্ডো অ্যাগ্রিগেশন কীভাবে কাজ করে তা সরাসরি দেখে নাও।",
      "Explore partitioned logs, consumer offsets, event-time watermarks, and windowed aggregations in the interactive Stream Pipeline visualizer below.",
    ),
    codeExample: {
      title: t(
        "Partitioned Log Broker ও Offset Replay (C), Event-Time Watermark Window (Rust) এবং End-to-End Idempotent Consumer (C#)",
        "Partitioned Log & Offset Replay (C), Event-Time Watermark Window (Rust) & End-to-End Idempotent Consumer (C#)",
      ),
      description: t(
        "C-তে Kafka-স্টাইল অ্যাপিেন্ড-অনলি পার্টিশন লগ ও কনজিউমার অফসেট রিপ্লে, Rust-এ Event-Time টাম্বলিং উইন্ডো + Watermark + লেট স্ট্র্যাগলার হ্যান্ডলিং, এবং C#-এ ডুপ্লিকেট সাপ্রেশনসহ End-to-End Idempotent পেমেন্ট কনজিউমার দেখো।",
        "Inspect a Kafka-style partitioned append-only log with offset replay in C, an Event-Time tumbling window + watermark straggler detector in Rust, and an end-to-end idempotent consumer in C#.",
      ),
      c: {
        code: `#include <stdio.h>
#include <stdint.h>
#include <string.h>

#define MAX_LOG 16

typedef struct {
    uint64_t offset;
    char key[16];
    char payload[32];
} LogRecord;

typedef struct {
    LogRecord entries[MAX_LOG];
    uint64_t next_offset;
} PartitionLog;

static uint64_t log_append(PartitionLog *p, const char *key, const char *payload) {
    uint64_t off = p->next_offset++;
    p->entries[off].offset = off;
    snprintf(p->entries[off].key, sizeof(p->entries[off].key), "%s", key);
    snprintf(p->entries[off].payload, sizeof(p->entries[off].payload), "%s", payload);
    return off;
}

// Non-destructive read from any offset: multiple consumer groups read independently!
static void consume_from(const PartitionLog *p, const char *group, uint64_t start_offset) {
    printf("[%s] consuming from offset %llu:\\n", group, (unsigned long long)start_offset);
    for (uint64_t i = start_offset; i < p->next_offset; i++) {
        printf("  offset=%llu key=%s payload=%s\\n",
               (unsigned long long)p->entries[i].offset, p->entries[i].key, p->entries[i].payload);
    }
}

int main(void) {
    PartitionLog part0 = { .next_offset = 0 };
    log_append(&part0, "order:1", "CREATED");
    log_append(&part0, "order:1", "PAID");
    log_append(&part0, "order:2", "CREATED");

    // Group A reads live from offset 1; Group B (new search indexer) replays from offset 0!
    consume_from(&part0, "billing-svc", 1);
    consume_from(&part0, "search-rebuild", 0);
    return 0;
}`,
        note: t(
          "AMQP কিউয়ের বিপরীতে Partitioned Log-এ কনজিউমার মেসেজ পড়লেও তা মুছে যায় না — `search-rebuild` কনজিউমার গ্রুপ `offset = 0` থেকে পুরো ইতিহাস রিপ্লে করে নতুন সার্চ ইনডেক্স বানাতে পারে, যেখানে `billing-svc` নিজের অফসেটে স্বাধীনভাবে চলে!",
          "Unlike destructive AMQP queues, log-based brokers retain records so a brand-new `search-rebuild` consumer group can rewind to `offset = 0` without disturbing `billing-svc`.",
        ),
        runCmd: "gcc -O2 -Wall kafka_log.c -o kafka_log && ./kafka_log",
      },
      rust: {
        code: `use std::collections::BTreeMap;

struct Event { event_time_sec: u64, amount: u64 }

// Event-Time Tumbling Window (60s) with Bounded-Out-of-Orderness Watermark (DDIA Ch 11)
struct EventTimeAggregator {
    window_size: u64,
    allowed_lateness: u64,
    max_event_time: u64,
    windows: BTreeMap<u64, u64>, // window_start -> sum
}

impl EventTimeAggregator {
    fn new(window_size: u64, allowed_lateness: u64) -> Self {
        Self { window_size, allowed_lateness, max_event_time: 0, windows: BTreeMap::new() }
    }

    fn watermark(&self) -> u64 {
        self.max_event_time.saturating_sub(self.allowed_lateness)
    }

    fn ingest(&mut self, ev: Event) {
        let wm = self.watermark();
        let win_start = (ev.event_time_sec / self.window_size) * self.window_size;
        let win_end = win_start + self.window_size;

        if win_end <= wm {
            println!("[LATE STRAGGLER] event_t={} < watermark={} -> route to side-output/correction!",
                     ev.event_time_sec, wm);
            return;
        }
        *self.windows.entry(win_start).or_insert(0) += ev.amount;
        if ev.event_time_sec > self.max_event_time {
            self.max_event_time = ev.event_time_sec;
        }
        println!("[OK] event_t={} -> window [{}, {}) sum={} | new_watermark={}",
                 ev.event_time_sec, win_start, win_end, self.windows[&win_start], self.watermark());
    }
}

fn main() {
    let mut agg = EventTimeAggregator::new(60, 15); // 60s tumbling window, 15s allowed lateness
    agg.ingest(Event { event_time_sec: 10, amount: 100 });
    agg.ingest(Event { event_time_sec: 55, amount: 50 });
    agg.ingest(Event { event_time_sec: 80, amount: 200 }); // advances watermark to 80 - 15 = 65 -> closes [0, 60)!
    agg.ingest(Event { event_time_sec: 42, amount: 999 }); // straggler after window [0, 60) closed!
}`,
        note: t(
          "`event_time = 80` আসায় Watermark `80 - 15 = 65`-এ চলে যায়, ফলে `[0, 60)` উইন্ডো ক্লোজ হয়ে যায়। এরপর অফলাইন মোবাইল থেকে দেরিতে আসা `event_time = 42` স্ট্র্যাগলার হিসেবে ধরা পড়ে (যা সাইড-আউটপুট বা আপডেট-রিট্র্যাকশনে পাঠানো যাবে)!",
          "Once `event_time = 80` advances the watermark to `65`, window `[0, 60)` closes; a late mobile event at `t = 42` is cleanly flagged as a straggler for side-output or retraction rather than silently corrupting metrics.",
        ),
        runCmd: "rustc -O event_time_wm.rs && ./event_time_wm",
      },
      csharp: {
        code: `using System;
using System.Collections.Generic;

public readonly record struct TransferCommand(string IdempotencyKey, string From, string To, decimal Amount);

// End-to-End Idempotent Ledger (DDIA Ch 12, PDF pp. 538-541)
public sealed class IdempotentLedger
{
    private readonly Dictionary<string, decimal> _balances = new() { ["alice"] = 500m, ["bob"] = 100m };
    private readonly HashSet<string> _processedOpIds = new(); // In real DB: UNIQUE constraint in same ACID tx!

    public bool ApplyTransfer(TransferCommand cmd)
    {
        // Atomic check+insert inside the SAME DB transaction as balance mutation!
        if (!_processedOpIds.Add(cmd.IdempotencyKey))
        {
            Console.WriteLine($"[DEDUP] Ignoring retried op={cmd.IdempotencyKey} (already applied!)");
            return false;
        }
        _balances[cmd.From] -= cmd.Amount;
        _balances[cmd.To] += cmd.Amount;
        Console.WriteLine($"[APPLIED] op={cmd.IdempotencyKey}: alice={_balances["alice"]}, bob={_balances["bob"]}");
        return true;
    }
}

public static class Program
{
    public static void Main()
    {
        var ledger = new IdempotentLedger();
        var cmd = new TransferCommand("tx-uuid-9f81c", "alice", "bob", 11.00m);

        // First attempt commits on server, but TCP reply drops -> client retries twice!
        ledger.ApplyTransfer(cmd);
        ledger.ApplyTransfer(cmd); // Safe no-op! Alice charged $11 once, NOT $22!
    }
}`,
        note: t(
          "DDIA Ch 12 (Example 12-1, PDF p. 539): TCP ডুপ্লিকেট সাপ্রেশন কেবল একটি কানেকশনের ভেতর কাজ করে; কানেকশন ছিঁড়ে রিট্রাই হলে `$11`-এর বদলে `$22` কাটা যেত! ক্লায়েন্ট-জেনারেটেড `IdempotencyKey` ডেটাবেসের একই ACID ট্রানজ্যাকশনে `UNIQUE` টেবিলে সংরক্ষণ করলেই প্রকৃত End-to-End Exactly-Once পাওয়া যায়!",
          "TCP only deduplicates within one connection. Persisting a client-generated `IdempotencyKey` with a `UNIQUE` constraint inside the exact same ACID transaction guarantees `$11` is transferred effectively-once across arbitrary network retries.",
        ),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: t("MapReduce-এর ডিস্ক ব্যারিয়ার বনাম Dataflow পাইপলাইন", "MapReduce Materialization vs. Dataflow Pipelines"),
        detail: t(
          "MapReduce প্রতি ধাপে HDFS-এ পুরো ইন্টারমিডিয়েট ফাইল ম্যাটেরিয়ালাইজ করে; Spark/Flink-এর Dataflow ইঞ্জিন DAG অপারেটরগুলোকে ইন-মেমোরি স্ট্রিম করে ও লিনিয়াজ থেকে ফল্ট রিকভার করে ১০–১০০x দ্রুত চলে।",
          "MapReduce materializes every intermediate stage to HDFS; Dataflow engines (Spark, Flink) pipeline DAG operators in memory and recompute partitions selectively on failure.",
        ),
      },
      {
        title: t("Dual Writes বাদ দিয়ে CDC / Event Sourcing + Partitioned Log", "Replace Dual Writes With CDC / Event Sourcing + Partitioned Logs"),
        detail: t(
          "অ্যাপ থেকে একাধিক ডেটাবেসে Dual Write করলে কনকারেন্ট রেস কন্ডিশনে ডেটা স্থায়ীভাবে অসামঞ্জস্যপূর্ণ হয়। সোর্স-অব-ট্রুথ লগ (CDC বা Event Sourcing) + Kafka অফসেট রিপ্লে দিয়ে সব ডিরাইভড সিস্টেম নিরাপদে সিঙ্ক রাখো।",
          "Dual writes silently diverge under concurrency. Derive search indexes, caches, and warehouses from a single ordered log via CDC (with log compaction) or Event Sourcing.",
        ),
      },
      {
        title: t("সবসময় Event-Time + Watermark দিয়ে উইন্ডো গোনো", "Window by Event-Time + Watermarks, Not Processing-Time"),
        detail: t(
          "Processing-Time রিস্টার্ট ব্যাকলগ বা নেটওয়ার্ক ডিলেতে ভুয়া স্পাইক তৈরি করে। Event-Time + Watermark এবং স্ট্র্যাগলার পলিসি (update/side-output) সঠিকভাবে প্রকৃত সময়চিত্র ধরে রাখে।",
          "Processing-time windows distort metrics on retries and outages; Event-Time with watermarks and straggler handling preserves accurate historical aggregations.",
        ),
      },
      {
        title: t("সত্যিকারের Exactly-Once মানে End-to-End Idempotence", "True Exactly-Once Requires End-to-End Idempotence"),
        detail: t(
          "ফ্রেমওয়ার্কের ভেতরের চেকপয়েন্ট এক্সটার্নাল সাইড-ইফেক্ট (পেমেন্ট/ইমেইল) ডুপ্লিকেট হওয়া ঠেকাতে পারে না। ক্লায়েন্ট থেকে স্টোরেজ পর্যন্ত ইউনিক `IdempotencyKey` + অ্যাটমিক ডুপ্লিকেট চেকই একমাত্র চূড়ান্ত সমাধান।",
          "Internal framework checkpoints cannot undo external side effects. Combine client-generated idempotency keys with atomic deduplication in the destination store.",
        ),
      },
    ],
    tradeoffs: [
      {
        label: t("হাই-থ্রুপুট স্ট্রিম প্রসেসর ও ব্রোকার", "High-Throughput Stream Engines & Brokers"),
        c: t("`librdkafka` / Redpanda (C++/Seastar) — জিরো-কপি `sendfile` ও থ্রেড-পার-কোর", "`librdkafka` / Redpanda (C++/Seastar) — zero-copy `sendfile` & thread-per-core"),
        rust: t("`rdkafka`, Arroyo, Fluvio, RisingWave — জিরো-GC পজ, স্টেটফুল স্ট্রিম জয়েনে দুর্দান্ত", "`rdkafka`, RisingWave, Arroyo — zero-GC stateful stream joins & low p99"),
        csharp: t("`Confluent.Kafka`, `System.Threading.Channels`, MassTransit — শক্তিশালী ব্যাকপ্রেশার ও Outbox", "`Confluent.Kafka`, `System.Threading.Channels`, MassTransit — ergonomic backpressure & Outbox"),
      },
      {
        label: t("CDC বনাম Event Sourcing", "CDC vs. Event Sourcing"),
        c: t("CDC: বিদ্যমান ডেটাবেস স্কিমা না বদলেই WAL/binlog থেকে স্ট্রিম (`Debezium`)", "CDC: attach to existing mutable DB WAL/binlog without rewriting app logic"),
        rust: t("Event Sourcing: ইমিউটেবল ডোমেইন ইভেন্ট অ্যাপিেন্ড + অডিট ট্রেইল ও টাইম-ট্রাভেল ডিবাগিং", "Event Sourcing: immutable domain intent log enabling full auditability & view rebuilds"),
        csharp: t("EventStoreDB / Marten (.NET) দিয়ে CQRS প্রজেকশন, অথবা Postgres + Debezium CDC", "EventStoreDB / Marten for .NET CQRS projections, or Postgres + Debezium CDC"),
      },
      {
        label: t("স্ট্রিম ফল্ট-টলারেন্স কৌশল", "Stream Fault-Tolerance Strategy"),
        c: t("অ্যাট-লিস্ট-ওয়ান্স ডেলিভারি + ডেস্টিনেশনে আইডেম্পোটেন্ট upsert/dedup", "At-least-once delivery paired with idempotent upserts / dedup keys at sink"),
        rust: t("Flink/RisingWave অ্যাসিঙ্ক্রোনাস ব্যারিয়ার স্ন্যাপশট (Chandy-Lamport) + রকসডিবি স্টেট", "Chandy-Lamport barrier checkpoints (Flink/RisingWave) with embedded LSM state"),
        csharp: t("মাইক্রোব্যাচিং বা Kafka Transactions (`EOS`) + SQL `IdempotencyKey` ইউনিক ইনডেক্স", "Microbatching or Kafka Transactions (`EOS`) + SQL `IdempotencyKey` unique index"),
      },
    ],
    quiz: [
      {
        id: "ddia-stream-q1",
        question: t(
          "**MapReduce**-এর তুলনায় **Spark / Flink / Tez**-এর মতো আধুনিক **Dataflow Engines** বহু-ধাপের ওয়ার্কফ্লোতে কেন কয়েক গুণ বেশি দ্রুত হয় (DDIA Ch 10, PDF pp. 441–444)?",
          "Why are modern **Dataflow Engines** (Spark, Flink, Tez) orders of magnitude faster than **MapReduce** on multi-stage workflows (DDIA Ch 10, PDF pp. 441–444)?",
        ),
        options: [
          t("কারণ Dataflow ইঞ্জিনগুলো কোনো ফল্ট-টলারেন্স দেয় না", "Because Dataflow engines sacrifice all fault tolerance"),
          t("কারণ MapReduce কেবল সিঙ্গেল-থ্রেড CPU-তে চলে", "Because MapReduce only runs on a single machine"),
          t("কারণ Dataflow ইঞ্জিন সব ইনপুট ফাইল ডিলিট করে দেয়", "Because Dataflow engines compress input files by deleting 90% of rows"),
          t("কারণ MapReduce প্রতিটি ধাপের ইন্টারমিডিয়েট ফলাফল পুরোপুরি HDFS ডিস্কে **ম্যাটেরিয়ালাইজ (materialize)** করে ও পরের ধাপকে আটকে রাখে; Dataflow ইঞ্জিনগুলো DAG অপারেটরগুলোর মাঝে ডেটা ইন-মেমোরি পাইপলাইন করে, কেবল প্রয়োজনেই সর্ট করে এবং ক্র্যাশে লিনিয়াজ থেকে রিকম্পিউট করে!", "Because MapReduce fully **materializes** every stage's intermediate output to HDFS and blocks downstream jobs, whereas Dataflow engines pipeline DAG operators in memory, sort only when required, and recompute selectively on failure"),
        ],
        correctIndex: 3,
        explanation: t(
          "DDIA Ch 10 (PDF pp. 441–445): ইন্টারমিডিয়েট স্টেট ডিস্কে না লিখে পাইপলাইনিং করা, অপ্রয়োজনীয় ম্যাপার রিস্টার্ট না করা এবং সর্টিং ঐচ্ছিক রাখাই Dataflow ইঞ্জিনগুলোর মূল গতি-রহস্য।",
          "Avoiding full HDFS materialization between stages, pipelining operators, and skipping unnecessary sorts make Dataflow engines vastly faster than raw MapReduce.",
        ),
      },
      {
        id: "ddia-stream-q2",
        question: t(
          "AMQP/JMS মেসেজ কিউ (যেমন RabbitMQ)-এর তুলনায় **Log-Based Partitioned Broker (Apache Kafka)**-এর কোন বৈশিষ্ট্যটি নতুন ডিরাইভড সিস্টেম (যেমন নতুন সার্চ ইনডেক্স) তৈরি করাকে সহজ করে (DDIA Ch 11, PDF pp. 501–502)?",
          "Which property of a **Log-Based Partitioned Broker (Apache Kafka)** over an AMQP/JMS queue makes bootstrapping a brand-new derived view (like a new search index) straightforward (DDIA Ch 11, PDF pp. 501–502)?",
        ),
        options: [
          t("Kafka-তে মেসেজ পড়ামাত্রই সাথে সাথে ডিস্ক থেকে মুছে ফেলা হয়", "Kafka deletes every message immediately after a consumer reads it"),
          t("Kafka ডিস্কে অ্যাপিেন্ড-অনলি লগ সংরক্ষণ করে এবং কনজিউমার কেবল একটি সংখ্যা (**`offset`**) ট্র্যাক করে — ফলে নতুন কনজিউমার গ্রুপ `offset = 0` থেকে পুরো ইতিহাস অ-ধ্বংসাত্মকভাবে **রিপ্লে** করে নিজের ভিউ বানিয়ে নিতে পারে!", "Kafka retains an append-only partitioned log on disk while consumers track an integer **`offset`**, allowing any new consumer group to rewind to `offset = 0` and replay history non-destructively"),
          t("Kafka সব পার্টিশন জুড়ে গ্লোবাল টোটাল অর্ডার দেয় কোনো পার্টিশন ছাড়াই", "Kafka enforces a single global total order across all partitions with zero partitioning"),
          t("Kafka-তে কোনো নেটওয়ার্ক প্রোটোকল লাগে না", "Kafka operates without TCP or disk storage"),
        ],
        correctIndex: 1,
        explanation: t(
          "DDIA Ch 11 (PDF p. 502): AMQP-তে `ACK` পেলেই মেসেজ হারিয়ে যায়; কিন্তু Kafka-তে রিটেনশন উইন্ডো (বা Log Compaction) থাকায় পুরোনো ডেটা বারবার রিপ্লে করা এবং বাগ ফিক্সের পর রিকম্পিউট করা যায়!",
          "Retaining logs with independent consumer offsets lets teams spin up new derived services, experiment, or recover from consumer bugs simply by replaying from an earlier offset.",
        ),
      },
      {
        id: "ddia-stream-q3",
        question: t(
          "অ্যাপ্লিকেশন কোড থেকে সরাসরি PostgreSQL এবং Elasticsearch দুজায়গাতেই রাইট (**Dual Writes**) না করে কেন **Change Data Capture (CDC)** ব্যবহার করা হয় (DDIA Fig 11-4, PDF pp. 474–475)?",
          "Why should you replace application-level **Dual Writes** (writing to both PostgreSQL and Elasticsearch) with **Change Data Capture (CDC)** (DDIA Fig 11-4, PDF pp. 474–475)?",
        ),
        options: [
          t("কারণ Elasticsearch-এ কোনো নেটওয়ার্ক API নেই", "Because Elasticsearch does not accept write requests"),
          t("কারণ Dual Writes-এ সিপিইউ ব্যবহার ০% হয়ে যায়", "Because dual writes consume zero CPU"),
          t("কারণ Dual Writes-এ দুটি কনকারেন্ট রাইট ডেটাবেস ও সার্চ ইনডেক্সে **উল্টো ক্রমে** পৌঁছে (অথবা একটি ফেইল করে) দুটি সিস্টেমকে চিরতরে অসামঞ্জস্যপূর্ণ করে দেয়; CDC ডেটাবেসের সিঙ্গেল-লিডার WAL ক্রম অনুসরণ করে সব ডিরাইভড সিস্টেমে হুবহু একই ক্রমে আপডেট পাঠায়!", "Because dual writes suffer from **interleaved race conditions** and partial failures that permanently desync systems; CDC streams changes directly from the primary database's single-leader WAL in exact commit order"),
          t("কারণ CDC ব্যবহার করলে কোনো ইনডেক্সিং লাগে না", "Because CDC eliminates the need for search indexes"),
        ],
        correctIndex: 2,
        explanation: t(
          "DDIA Fig 11-4: Client 1 (`X=A`) ও Client 2 (`X=B`) কনকারেন্টলি চালালে DB-তে `B` আর সার্চ ইনডেক্সে `A` থেকে যেতে পারে — কোনো এরর ছাড়াই! CDC একটি সিঙ্গেল-লিডার লগ থেকে ক্রম নির্ধারণ করে এই রেস পুরোপুরি মুছে দেয়।",
          "Without a single authoritative write order, concurrent dual writes can land as `A→B` in Postgres and `B→A` in Elasticsearch with zero errors. CDC derives every downstream system from one ordered WAL.",
        ),
      },
      {
        id: "ddia-stream-q4",
        question: t(
          "একটি **Stream-Table Join**-এ (যেমন বিক্রয়ের ইনভয়েস স্ট্রিমের সাথে ট্যাক্স-রেট টেবিল জয়েন করা) ঐতিহাসিক ডেটা রিপ্লে করার সময় ট্যাক্স রেট বদলে গেলে ফলাফল যেন নন-ডিটারমিনিস্টিক না হয়ে যায়, সেজন্য **Slowly Changing Dimension (SCD)** প্যাটার্ন কীভাবে সমাধান দেয় (DDIA Ch 11, PDF p. 498)?",
          "In a **Stream-Table Join** (e.g., joining a stream of sales invoices against a changing tax-rate table), how does the **Slowly Changing Dimension (SCD)** pattern keep historical replays deterministic (DDIA Ch 11, PDF p. 498)?",
        ),
        options: [
          t("ট্যাক্স রেট প্রতিবার বদলালে সেটিকে একটি **নতুন ইউনিক ভার্সন আইডি** দেওয়া হয় এবং প্রতিটি ইনভয়েসে বিক্রয়ের সময়ের ওই নির্দিষ্ট ভার্সন আইডি সংরক্ষণ করা হয় — ফলে রিপ্লে করলেও হুবহু সেই সময়ের ট্যাক্স রেটের সাথেই জয়েন হয়!", "Every change to a tax rate receives a **unique version ID**, and each invoice references the exact version ID active at the time of sale, making historical replays 100% deterministic"),
          t("সব পুরোনো ইনভয়েস নতুন ট্যাক্স রেটে জোর করে বদলে ফেলা হয়", "By retroactively rewriting all historical invoices with today's tax rate"),
          t("ট্যাক্স টেবিলে Log Compaction চালিয়ে পুরোনো সব রেট মুছে ফেলা হয়", "By enabling aggressive log compaction to erase all historical tax rates"),
          t("Processing-Time দিয়ে জয়েন করে র‍্যান্ডমলি একটি রেট বেছে নেওয়া হয়", "By joining using processing time and picking any rate at random"),
        ],
        correctIndex: 0,
        explanation: t(
          "DDIA Ch 11 (PDF p. 498): ভার্সনড আইডি দিয়ে জয়েন করলে রিপ্লে সম্পূর্ণ ডিটারমিনিস্টিক হয় — তবে মনে রাখতে হবে, সব ভার্সন ধরে রাখতে হয় বলে ওই ডাইমেনশন টপিকে Log Compaction করা যায় না!",
          "Versioning each dimension change makes the join deterministic across replays, at the cost of retaining all historical versions (so log compaction cannot discard old versions).",
        ),
      },
      {
        id: "ddia-stream-q5",
        question: t(
          "স্ট্রিম প্রসেসিংয়ে **Tumbling**, **Hopping**, **Sliding** এবং **Session** উইন্ডোর (DDIA Ch 11, PDF pp. 494–495) মধ্যে **Session Window**-র অনন্য বৈশিষ্ট্য কোনটি?",
          "Among **Tumbling**, **Hopping**, **Sliding**, and **Session** windows (DDIA Ch 11, PDF pp. 494–495), what makes a **Session Window** unique?",
        ),
        options: [
          t("এর দৈর্ঘ্য সবসময় ঠিক ১ মিনিট স্থির থাকে", "It always has a fixed 1-minute length"),
          t("এটি কেবল ব্যাচ প্রসেসিংয়ে কাজ করে, স্ট্রিমে নয়", "It only exists in MapReduce batch jobs"),
          t("এটি সব ইউজারের ইভেন্ট একসাথে মিলিয়ে একটি গ্লোবাল উইন্ডো বানায়", "It merges all users globally into a single non-overlapping window"),
          t("এর কোনো **স্থির দৈর্ঘ্য (fixed duration)** নেই — একই ইউজারের কাছাকাছি সময়ে ঘটা ইভেন্টগুলো একসাথে গ্রুপ হয় এবং নির্দিষ্ট সময় (যেমন ৩০ মিনিট) নিষ্ক্রিয় (inactive) থাকলেই উইন্ডোটি শেষ হয়!", "It has **no fixed duration**—it groups closely spaced events per user and closes only after an inactivity gap (e.g., 30 minutes with no events)"),
        ],
        correctIndex: 3,
        explanation: t(
          "DDIA Ch 11 (PDF p. 494): Tumbling ও Hopping-এর ফিক্সড বাউন্ডারি আছে, Sliding-এর ফিক্সড ইন্টারভাল আছে, আর Session Window ইউজারের অ্যাক্টিভিটি অনুযায়ী ডায়নামিকভাবে বড় হয় ও ইনঅ্যাক্টিভিটি গ্যাপে বন্ধ হয়।",
          "Unlike fixed-length tumbling/hopping/sliding windows, session windows expand dynamically while a user stays active and close after a configured inactivity gap.",
        ),
      },
      {
        id: "ddia-stream-q6",
        question: t(
          "Apache Flink-এর মতো স্ট্রিম প্রসেসরে চেকপয়েন্টিং (বা Spark-এর মাইক্রোব্যাচিং) চালু থাকার পরও যদি এটি একটি এক্সটার্নাল পেমেন্ট API বা ডেটাবেসে রাইট করে, তবে কেন **End-to-End Idempotence** ছাড়া ডাবল চার্জ (ডুপ্লিকেট সাইড-ইফেক্ট) হতে পারে (DDIA Ch 11–12, PDF pp. 499, 538–540)?",
          "Even when Apache Flink checkpointing (or Spark microbatching) is enabled, why can writing to an external payment API or database still cause duplicate side effects without **End-to-End Idempotence** (DDIA Ch 11–12, PDF pp. 499, 538–540)?",
        ),
        options: [
          t("কারণ Flink চেকপয়েন্ট কখনোই কাজ করে না", "Because Flink checkpoints never persist operator state"),
          t("কারণ চেকপয়েন্টের পর এবং পরের চেকপয়েন্ট হওয়ার আগেই যদি অপারেটর ক্র্যাশ করে, তবে রিস্টার্টের পর সে আগের ইভেন্টগুলো আবার রিপ্লে করবে — আর স্ট্রিম ফ্রেমওয়ার্ক এক্সটার্নাল সিস্টেমে ইতিমধ্যে ঘটে যাওয়া সাইড-ইফেক্ট রোলব্যাক করতে পারে না, তাই ডেস্টিনেশনে **Idempotency Key / Deduplication** অপরিহার্য!", "Because if an operator crashes after invoking an external side effect but before the next checkpoint completes, replay re-executes that event—and the stream framework cannot roll back external APIs, requiring **Idempotency Keys / Deduplication** at the sink"),
          t("কারণ TCP কানেকশন সবসময় প্রতি প্যাকেট দুবার পাঠায়", "Because TCP always delivers every byte twice to applications"),
          t("কারণ এক্সটার্নাল ডেটাবেস কোনো প্রাইমারি কী সাপোর্ট করে না", "Because external databases cannot enforce primary keys"),
        ],
        correctIndex: 1,
        explanation: t(
          "DDIA Ch 11 p. 499 & Ch 12 p. 539: স্ট্রিম ইঞ্জিনের অভ্যন্তরীণ চেকপয়েন্ট কেবল নিজের স্টেট রোলব্যাক করতে পারে; বাইরের জগতে একবার মেসেজ/পেমেন্ট চলে গেলে সেটি ঠেকানোর একমাত্র উপায় হলো ডেস্টিনেশন পর্যন্ত End-to-End Idempotence (অথবা অ্যাটোমিক দুই-ফেজ সিঙ্ক)।",
          "Internal checkpoints only roll back state inside the stream processor; once an external API call or DB write escapes, only end-to-end idempotency keys (or transactional sinks) prevent duplicate effects on replay.",
        ),
      },
    ],
    furtherReading: [
      {
        title: "Designing Data-Intensive Applications (DDIA, 2017 Final Ed.)",
        author: "Martin Kleppmann",
        section: t(
          "Ch 10: Batch Processing (Unix Philosophy, MapReduce Joins, Materialization vs Dataflow Engines — PDF পৃ. ৪১১–৪৬০, বই পৃ. ৩৮৯–৪৩৮); Ch 11: Stream Processing (Partitioned Logs/Kafka, Dual Writes, CDC, Log Compaction, Event Sourcing, Event-Time vs Processing-Time, Stream Joins, Fault Tolerance — PDF পৃ. ৪৬১–৫১০, বই পৃ. ৪৩৯–৪৮৮); Ch 12: The Future of Data Systems (Unbundling Databases, End-to-End Idempotence & Duplicate Suppression — PDF পৃ. ৫১১–৫৭৪, বই পৃ. ৪৮৯–৫৫২)",
          "Ch 10: Batch Processing (Unix Philosophy, MapReduce Joins, Materialization vs. Dataflow Engines — PDF pp. 411–460, book pp. 389–438); Ch 11: Stream Processing (Partitioned Logs/Kafka, Dual Writes, CDC, Log Compaction, Event Sourcing, Event-Time vs. Processing-Time, Stream Joins, Fault Tolerance — PDF pp. 461–510, book pp. 439–488); Ch 12: The Future of Data Systems (Unbundling Databases, End-to-End Idempotence & Duplicate Suppression — PDF pp. 511–574, book pp. 489–552)",
        ),
      },
      {
        title: "Database Internals",
        author: "Alex Petrov",
        section: t(
          "Ch 7 & Part II Conclusion (Log-Structured Storage, Immutability, Compaction & Distributed Consensus Logs — PDF পৃ. ২২০–২৪৫, ৪৮২–৪৮৫)",
          "Ch 7 & Part II Conclusion (Log-Structured Storage, Immutability, Compaction & Distributed Consensus Logs — PDF pp. 220–245, 482–485)",
        ),
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে: ব্যাচ ও স্ট্রিম প্রসেসিংয়ের ৫টি চাবিকাঠি", "Before You Start: 5 Core Batch & Stream Concepts"),
        intro: t("আধুনিক ইভেন্ট-ড্রিভেন ও ডেটা-পাইপলাইন আর্কিটেকচারের মূল শব্দগুলো চটজলদি ঝালিয়ে নাও।", "Lock in these five foundational concepts behind modern data pipelines."),
        terms: [
          { term: "Materialization (Intermediate State)", meaning: t("এক ধাপের আউটপুট পুরোপুরি ডিস্কে লিখে তারপর পরের ধাপ শুরু করা — MapReduce-এর মূল গতি-বাধা।", "Eagerly writing a job's intermediate output to disk before downstream stages start—MapReduce's core overhead.") },
          { term: "Change Data Capture (CDC)", meaning: t("ডেটাবেসের WAL/binlog পড়ে প্রতিটি ইনসার্ট/আপডেট/ডিলিটকে ক্রমানুসারে ইভেন্ট স্ট্রিমে পরিণত করা।", "Tailing a database's WAL/binlog to stream every row mutation in exact commit order to derived systems.") },
          { term: "Log Compaction", meaning: t("একটি লগ টপিকে প্রতিটি কী-র কেবল সর্বশেষ মানটি রেখে পুরোনো ওভাররাইটগুলো ছেঁটে ফেলা — ফলে পুরো ডেটাবেস লগ থেকেই রিবিল্ড করা যায়!", "Retaining only the latest record per key in a Kafka log so new consumers can reconstruct a full table snapshot from the stream.") },
          { term: "Watermark", meaning: t("Event-Time স্ট্রিমে একটি টাইমস্ট্যাম্প থ্রেশহোল্ড যা জানায় এর আগের প্রায় সব ইভেন্ট চলে এসেছে, তাই ওই উইন্ডো ক্লোজ করা যাবে।", "A timestamp heuristic in event-time processing signaling that no more earlier events are expected so windows can emit.") },
          { term: "End-to-End Idempotence", meaning: t("একই অপারেশন নেটওয়ার্ক রিট্রাইয়ের কারণে ১০ বার চললেও চূড়ান্ত ফলাফল ঠিক একবার চলার মতোই (effectively-once) থাকা।", "Designing operations with unique IDs + atomic dedup so executing 1 time or 10 times produces the exact same final state.") },
        ],
      },
      naiveExample: {
        heading: t("নাইভ কোড: অ্যাপ থেকে Postgres + Elasticsearch-এ Dual Write এবং Idempotency ছাড়া Retrying Consumer!", "Naive Code: Dual Writes Across DB & Search + Non-Idempotent Retry"),
        intro: t("দেখো নিচের সাধারণ অ্যাপ কোডটি কীভাবে একইসাথে দুটি প্রোডাকশন বিপর্যয় ডেকে আনে:", "Watch how a seemingly clean service method triggers both permanent search-index drift and double-charges on retries:"),
        lang: "csharp",
        code: `public async Task UpdatePriceAndChargeNaiveAsync(string itemId, decimal newPrice, decimal fee)
{
    // BUG 1: Dual write without single ordering log!
    // Request A (price=100) and Request B (price=120) can interleave in opposite order!
    await _postgres.ExecuteAsync("UPDATE items SET price = @p WHERE id = @id", new { p = newPrice, id = itemId });
    await _elastic.IndexAsync(itemId, new { Price = newPrice }); // What if this call times out?

    // BUG 2: Non-idempotent balance mutation on message retry!
    await _postgres.ExecuteAsync("UPDATE wallets SET balance = balance - @fee WHERE user_id = 1", new { fee });
}`,
        output: `Postgres has price=120, Elasticsearch stuck at price=100 permanently!
Message broker redelivers after timeout -> wallet debited 2x fee!`,
        whyItFailed: [
          t("কোনো গ্লোবাল অর্ডারিং না থাকায় দুটি কনকারেন্ট রিকোয়েস্ট Postgres ও Elasticsearch-এ উল্টো ক্রমে পৌঁছে স্থায়ী ড্রিফট ঘটায়।", "Concurrent updates can land in opposite orders across Postgres and Elasticsearch with no error raised."),
          t("Postgres কমিট হওয়ার পর Elasticsearch টাইমআউট হলে দুটি সিস্টেম চিরতরে অসামঞ্জস্যপূর্ণ হয়ে থাকে।", "If Elasticsearch fails after Postgres commits, the search index permanently misses the update."),
          t("`balance = balance - @fee` আইডেম্পোটেন্ট নয় — কনজিউমার ক্র্যাশ বা নেটওয়ার্ক রিট্রাইয়ে গ্রাহকের টাকা দুবার কাটা যায়!", "`balance = balance - @fee` is not idempotent—retrying after a timeout charges the customer twice."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: Dual Write বাদ দিয়ে Transactional Outbox / CDC লগ", "Step 1: Eliminate Dual Writes With Transactional Outbox or CDC"),
          explain: t("একই সিঙ্গেল-ডেটাবেস ACID ট্রানজ্যাকশনে মূল রো-আপডেট এবং `outbox_events` টেবিলে ইভেন্ট ইনসার্ট করো (অথবা Debezium দিয়ে সরাসরি Postgres WAL পড়ো)। এতে ডেটাবেস লগই একমাত্র সোর্স-অব-ট্রুথ হয়ে যায়!", "Write the state change and an outbox event inside ONE local ACID transaction (or capture the WAL directly via Debezium CDC). Now every downstream consumer follows the exact commit order."),
          lang: "csharp",
          code: `await using var tx = await _postgres.BeginTransactionAsync();
await _postgres.ExecuteAsync("UPDATE items SET price = @p WHERE id = @id", new { p = newPrice, id = itemId }, tx);
await _postgres.ExecuteAsync("INSERT INTO outbox(event_id, aggregate_id, payload) VALUES (@eid, @id, @json)",
    new { eid = eventId, id = itemId, json = payload }, tx);
await tx.CommitAsync(); // Debezium streams outbox WAL -> Kafka -> Elasticsearch in exact order!`,
          output: `Single ACID commit -> Debezium WAL capture -> Kafka partition(itemId) -> Elasticsearch synced!`,
          breakdown: [
            t("একই `itemId` পার্টিশন কী হওয়ায় ওই আইটেমের সব আপডেট একই Kafka পার্টিশনে ক্রমানুসারে যায়।", "Partitioning Kafka by `itemId` preserves strict per-item causal ordering."),
            t("Elasticsearch ডাউন থাকলেও Kafka-তে ইভেন্ট সুরক্ষিত থাকে এবং চালু হলেই ক্যাচ-আপ করে!", "If Elasticsearch is down for an hour, events queue safely in Kafka and catch up automatically."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: Stream-Table Enrichment-এর জন্য লোকাল স্টেট (CDC + Compacted Topic)", "Step 2: Local State Store for Fast Stream-Table Joins (No Remote DB RPC per Event)"),
          explain: t("প্রতি সেকেন্ডে ১ লাখ ইউজার অ্যাক্টিভিটি ইভেন্ট এলে প্রতি ইভেন্টে রিমোট ইউজার-প্রোফাইল ডেটাবেসে কোয়েরি করলে ডেটাবেস ক্র্যাশ করবে! তাই DDIA Ch 11 (PDF p. 496) বলে: প্রোফাইল টেবিলের একটি **CDC Compacted Stream** স্ট্রিম প্রসেসরের ভেতরের লোকাল RocksDB/HashMap-এ সাবস্ক্রাইব করে রাখো — ফলে Stream-Table জয়েন হবে জিরো-নেটওয়ার্ক লোকাল মেমোরি লুকআপে!", "Querying a remote user-profile DB 100,000 times/sec inside a stream job melts the DB. Instead, maintain a local copy of the profile table inside the stream processor updated continuously by a **log-compacted CDC stream**, turning enrichment into an instant local lookup!"),
          lang: "rust",
          code: `// Stream-Table Join: UserClick stream enriched with local CDC-fed profile table
use std::collections::HashMap;

fn enrich_click(click_user_id: u64, url: &str, local_profiles: &HashMap<u64, &str>) -> String {
    let country = local_profiles.get(&click_user_id).copied().unwrap_or("UNKNOWN");
    format!("click(user={}, country={}, url={})", click_user_id, country, url)
}`,
          output: `click(user=42, country=BD, url=/courses/ddia) in 80ns (0 network RPCs!)`,
          breakdown: [
            t("প্রোফাইল আপডেট হলেই CDC স্ট্রিম লোকাল টেবিল আপডেট করে দেয়।", "Profile mutations flow asynchronously via CDC into the local embedded store."),
            t("স্ট্রিম প্রসেসর ক্র্যাশ করলে Compacted Kafka টপিক রিপ্লে করেই লোকাল টেবিল আবার গড়ে তোলে।", "On crash recovery, replaying the compacted CDC topic rebuilds local state cleanly."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: Consumer-এ Offset Commit ও Idempotent Sink সমন্বয়", "Step 3: Safe At-Least-Once Processing + Idempotent Sink = Effectively-Once"),
          explain: t("সবসময় **আগে** ডেস্টিনেশন ডেটাবেসে `IdempotencyKey` সহ অ্যাটমিক রাইট কমিট করো, এবং **তারপর** Kafka কনজিউমার `offset` কমিট করো। মাঝপথে ক্র্যাশ করলে মেসেজটি আবার আসবে, কিন্তু `ON CONFLICT (op_id) DO NOTHING` ডুপ্লিকেটটি নিঃশব্দে আটকে দেবে!", "Always commit the idempotent sink write BEFORE committing the Kafka consumer offset. If a crash strikes in between, at-least-once replay re-delivers the message, and the sink's unique `op_id` guard makes the retry a safe no-op."),
          lang: "c",
          code: `// Pseudocode flow for Effectively-Once consumer loop:
// 1. msg = kafka_poll()
// 2. BEGIN DB TX:
//      INSERT INTO processed_ops(op_id) VALUES (msg.op_id) ON CONFLICT DO NOTHING;
//      IF inserted == 1 THEN UPDATE wallets SET balance = balance - msg.fee ...;
//    COMMIT DB TX;
// 3. kafka_commit_offset(msg.partition, msg.offset + 1); // ONLY AFTER DB COMMIT!`,
          output: `Crash between Step 2 and Step 3 -> redelivered -> ON CONFLICT DO NOTHING -> Effectively-Once!`,
          breakdown: [
            t("আগে অফসেট কমিট করলে (`at-most-once`) ক্র্যাশে মেসেজ চিরতরে হারাবে — আর্থিক সিস্টেমে তা অগ্রহণযোগ্য!", "Committing the Kafka offset BEFORE the DB write (`at-most-once`) risks silent data loss on crash."),
            t("At-least-once ডেলিভারি + Idempotent Sink = প্রোডাকশন-গ্রেড Effectively-Once!", "At-least-once delivery + idempotent atomic sink yields practical production Effectively-Once."),
          ],
        },
      ],
      symbolWarning: {
        title: t("সতর্কতা: ব্যাচ ও স্ট্রিম পাইপলাইনে যে ৩টি জিনিস নীরবে ভুল ফলাফল তৈরি করে", "Warning: 3 Subtle Streaming & Pipeline Gotchas"),
        items: [
          {
            symbol: "Auto-Commit Offset (enable.auto.commit=true)",
            context: t("Kafka Consumer কনফিগারেশন", "Kafka consumer configuration"),
            meaning: t("ব্যাকগ্রাউন্ডে প্রতি ৫ সেকেন্ডে অফসেট অটো-কমিট হলে মেসেজ প্রসেস শেষ হওয়ার আগেই অফসেট কমিট হয়ে ক্র্যাশে **ডেটা লস** হতে পারে! ক্রিটিক্যাল পাইপলাইনে ম্যানুয়াল কমিট (প্রসেসিংয়ের পর) ব্যবহার করো।", "Auto-committing offsets on a timer can advance offsets before processing finishes, silently losing messages on crash—commit offsets explicitly after durable sink writes."),
          },
          {
            symbol: "Cross-Partition Ordering Assumption",
            context: t("মাল্টি-পার্টিশন Kafka টপিক", "Multi-partition Kafka topics"),
            meaning: t("Kafka কেবল **একটি পার্টিশনের ভেতরেই** অর্ডার গ্যারান্টি দেয়, দুটি আলাদা পার্টিশনের মাঝে নয়! একই এনটিটির সব ইভেন্ট (যেমন `order_id`) অবশ্যই একই পার্টিশন কী দিয়ে পাঠাতে হবে।", "Kafka guarantees strict order ONLY within a single partition, never across partitions—always partition by entity key (e.g., `order_id` or `user_id`)."),
          },
          {
            symbol: "Client Device Clock for Event-Time",
            context: t("মোবাইল/ব্রাউজার ইভেন্ট টাইমস্ট্যাম্প", "Mobile/browser event timestamps"),
            meaning: t("DDIA Ch 11 (PDF p. 492): ইউজারের ফোনের ঘড়ি ভুল সেট করা থাকতে পারে! তাই তিনটি টাইমস্ট্যাম্প লগ করে অফসেট অ্যাডজাস্ট করা ভালো: (১) ডিভাইসে ইভেন্টের সময়, (২) ডিভাইস থেকে পাঠানোর সময়, এবং (৩) সার্ভারে পৌঁছানোর সময়।", "User device clocks can be wildly skewed. Log (1) device event time, (2) device send time, and (3) server receive time so you can compute the device clock offset and adjust event timestamps!"),
          },
        ],
      },
      traps: [
        {
          title: t("ফাঁদ ১: প্রসেস করার আগেই Kafka Offset কমিট করে দেওয়া (`At-Most-Once` ডেটা লস)", "Trap 1: Committing Kafka Offsets Before Processing Finishes"),
          severity: "crash",
          lang: "csharp",
          incorrectCode: `var msg = consumer.Consume(ct);
consumer.Commit(msg); // BUG: Committed BEFORE DB write!
await ProcessPaymentAsync(msg.Message.Value); // Process crashes here -> payment lost forever!`,
          errorOutput: `Pod OOMKilled mid-payment -> Kafka offset already moved past message -> silent data loss!`,
          correctCode: `var msg = consumer.Consume(ct);
await ProcessPaymentIdempotentlyAsync(msg.Message.Value); // Durable + IdempotencyKey!
consumer.Commit(msg); // Commit offset ONLY after sink succeeded!`,
          explanation: t("সবসময় আগে আইডেম্পোটেন্ট প্রসেসিং ও ডেটাবেস কমিট শেষ করে তারপর কনজিউমার অফসেট কমিট করো।", "Commit consumer offsets strictly AFTER the idempotent sink write succeeds so crashes replay safely instead of dropping events."),
        },
        {
          title: t("ফাঁদ ২: স্ট্রিম অপারেটরের ভেতর থেকে রিমোট API / DB-তে সিঙ্ক্রোনাস কল করা", "Trap 2: Synchronous Blocking Remote Lookups Per Event in a High-Volume Stream"),
          severity: "perf",
          lang: "rust",
          incorrectCode: `// Inside a 100,000 events/sec Kafka stream consumer:
for ev in stream {
    let profile = http_client.get_blocking(&format!("http://users-api/{}", ev.user_id))?; // 20ms each!
    emit_enriched(ev, profile);
}`,
          errorOutput: `Consumer lag grows to 40 million messages & users-api DDoS'd by our own stream job!`,
          correctCode: `// Maintain local CDC-fed state table (Stream-Table Join) inside the stream processor:
for ev in stream {
    let profile = local_rocksdb_profiles.get(ev.user_id); // ~1 microsecond local lookup!
    emit_enriched(ev, profile);
}`,
          explanation: t("DDIA Ch 11 (PDF p. 496): স্ট্রিমের প্রতি ইভেন্টে রিমোট RPC করলে ল্যাটেন্সি ও ডেটাবেস লোড বিস্ফোরিত হয়; CDC দিয়ে লোকাল স্টেট রেপ্লিকা রাখলে জয়েন হয় সাব-মাইক্রোসেকেন্ডে।", "Remote lookups per event destroy stream throughput and overload OLTP databases. Materialize a local table fed by a compacted CDC stream instead."),
        },
        {
          title: t("ফাঁদ ৩: পার্টিশন কী ছাড়া `null` কী পাঠিয়ে একই অর্ডারের ইভেন্ট আলাদা পার্টিশনে ছড়ানো", "Trap 3: Omitting Partition Keys and Breaking Per-Entity Event Order"),
          severity: "crash",
          lang: "c",
          incorrectCode: `// Round-robin partitioning (key = NULL):
kafka_produce(topic, /*key=*/NULL, "order:77 CREATED"); // lands in Partition 0
kafka_produce(topic, /*key=*/NULL, "order:77 CANCELLED"); // lands in Partition 3 -> processed FIRST!`,
          errorOutput: `Consumer processes CANCELLED before CREATED -> order:77 stays stuck as CREATED forever!`,
          correctCode: `// Deterministic partition key = aggregate/entity ID:
kafka_produce(topic, /*key=*/"order:77", "order:77 CREATED");   // Partition 2, offset 10
kafka_produce(topic, /*key=*/"order:77", "order:77 CANCELLED"); // Partition 2, offset 11 (strict order!)`,
          explanation: t("একই এনটিটির স্টেট মেশিন ইভেন্টগুলো আলাদা পার্টিশনে গেলে কনকারেন্ট কনজিউমার সেগুলো উল্টো ক্রমে প্রসেস করবে; এনটিটি আইডিকে পার্টিশন কী বানালে ক্রম ১০০% সুরক্ষিত থাকে।", "Without an entity partition key, related events scatter across partitions and arrive out of order. Keying by `order_id` guarantees causal order inside one partition."),
        },
      ],
      advancedDive: {
        heading: t("ডিপ ডাইভ: Unbundling Databases (DDIA Ch 12), Kappa Architecture ও Stream-First ডিজাইন", "Deep Dive: Unbundling Databases (DDIA Ch 12) & Kappa vs. Lambda Architecture"),
        intro: t("Martin Kleppmann DDIA-র শেষ অধ্যায়ে (Ch 12) কীভাবে পুরো ডেটা সিস্টেমকে একটি ইমিউটেবল লগ ও ডিরাইভড ভিউয়ের সমন্বয় হিসেবে দেখেছেন:", "How DDIA Chapter 12 unifies batch, streaming, and databases into a single cohesive mental model:"),
        blocks: [
          {
            title: t("১. Unbundling Databases: পুরো ডেটাসেন্টারই একটি ডিস্ট্রিবিউটেড ডেটাবেস!", "1. Unbundling Databases: Composing Specialized Tools Over One Event Log"),
            body: t("একটি একক ডেটাবেসের ভেতরে যেমন WAL থেকে B-Tree ইনডেক্স ও ম্যাটেরিয়ালাইজড ভিউ আপডেট হয়, ঠিক তেমনই অর্গানাইজেশন লেভেলে **Kafka + CDC/Event Log** হলো গ্লোবাল WAL, আর **Elasticsearch, Redis, ClickHouse, Feature Store** হলো সেই লগ থেকে তৈরি আলাদা আলাদা ডিরাইভড ইনডেক্স (materialized views)! একে Kleppmann বলেন **Unbundling the Database** (DDIA Ch 12, PDF pp. 521–529)।", "Just as a single database updates its secondary indexes from its internal WAL, an organization can treat a partitioned event log as the central WAL and feed search indexes, caches, and analytics warehouses as asynchronously maintained materialized views (**Unbundling Databases**, DDIA Ch 12)."),
          },
          {
            title: t("২. Lambda Architecture বনাম Kappa Architecture", "2. Lambda vs. Kappa Architecture"),
            body: t("**Lambda Architecture**-এ একই বিজনেস লজিক দুবার লিখতে হতো — একবার ব্যাচে (Hadoop/Spark) আর একবার স্ট্রিমে (Storm) — ফলে দুটি কোডবেস মিলিয়ে রাখা ছিল দুঃস্বপ্ন। আধুনিক **Kappa Architecture** (Jay Kreps) ও **Apache Flink/Beam** ব্যাচকে স্ট্রিমেরই একটি বিশেষ রূপ (সীমাবদ্ধ স্ট্রিম) হিসেবে দেখে: একটাই স্ট্রিম প্রসেসিং কোডবেস রিয়েল-টাইমেও চলে, আবার ঐতিহাসিক ডেটা রিপ্লে (reprocessing) করতেও চলে!", "Lambda Architecture forced teams to maintain duplicate batch and stream codebases. Kappa Architecture and unified engines (Flink/Beam) treat batch as bounded streaming—one codebase serves both live events and historical log replays."),
          },
          {
            title: t("৩. অডিটিং ও অখণ্ডতা (Integrity > Timeliness, DDIA PDF pp. 546–550)", "3. Timeliness vs. Integrity: Auditing Derived Data"),
            body: t("Kleppmann দুটি ধারণা আলাদা করেন: **Timeliness** (ইউজারের সর্বশেষ স্টেট দেখানো — যেমন Linearizability) বনাম **Integrity** (ডেটা করাপশন বা হারানো না হওয়া — যেমন Atomicity, Idempotency ও Immutability)। অনেক ব্যবসায়িক সিস্টেমে কয়েক মিলিসেকেন্ড দেরি (weak timeliness) সহনীয়, কিন্তু টাকা দুবার কাটা বা ইনভেন্টরি হারানো (broken integrity) কখনোই গ্রহণযোগ্য নয়! তাই অ্যাসিঙ্ক্রোনাস ইভেন্ট-ড্রিভেন সিস্টেমে **অডিটেবল ইমিউটেবল লগ + আইডেম্পোটেন্সি** দিয়ে সর্বোচ্চ ইন্টেগ্রিটি ও হাই-অ্যাভেইলেবিলিটি একসাথে পাওয়া যায়।", "Kleppmann distinguishes **Timeliness** (seeing the freshest state immediately) from **Integrity** (zero corruption or lost/duplicated transactions). Many applications tolerate slight staleness but never tolerate broken integrity—immutable append-only logs + end-to-end idempotence + auditing deliver rock-solid integrity at scale."),
          },
        ],
        checklist: [
          t("একাধিক ডেটা স্টোর (DB + Search + Cache) সিঙ্ক করতে Dual Writes বাদ দিয়ে CDC বা Transactional Outbox ব্যবহার করেছ?", "Eliminated dual writes in favor of CDC or the Transactional Outbox pattern?"),
          t("প্রতিটি ইভেন্টে এনটিটি-ভিত্তিক Partition Key দিয়েছ যাতে এক এনটিটির অর্ডার কখনো না ভাঙে?", "Assigned deterministic entity partition keys to preserve per-entity ordering?"),
          t("সব টাইম-উইন্ডো অ্যাগ্রিগেশনে Processing-Time-এর বদলে Event-Time + Watermark ও লেট-ইভেন্ট পলিসি সেট করেছ?", "Used Event-Time + Watermarks with explicit late-straggler handling instead of Processing-Time?"),
          t("প্রতিটি ক্রিটিক্যাল কনজিউমার ও পেমেন্ট/বিলিং সিঙ্কে `IdempotencyKey` অ্যাটমিক ডুপ্লিকেট-চেক রেখেছ?", "Enforced atomic `IdempotencyKey` deduplication end-to-end on every stateful consumer sink?"),
        ],
      },
      practicePrompt: {
        title: t("হাতে-কলমে চ্যালেঞ্জ: Kafka Log Compaction সিমুলেটর", "Hands-On Challenge: Simulate Kafka Log Compaction"),
        prompt: t(
          "একটি Kafka পার্টিশনে আসা `(offset, key, Option<value>)` রেকর্ডগুলোর তালিকা দেওয়া আছে (`None` মানে ডিলিট Tombstone)। একটি ফাংশন লেখো যা **Log Compaction** চালিয়ে প্রতিটি কী-র কেবল সর্বশেষ অফসেটের রেকর্ডটি (অফসেটের ক্রম বজায় রেখে!) রিটার্ন করবে।",
          "Given a partition log of `(offset, key, Option<value>)` records (`None` = tombstone), write a function performing **Log Compaction** that keeps only the latest offset per key while preserving original offset order.",
        ),
        hint: t("প্রথম পাসে প্রতিটি `key`-এর সর্বোচ্চ `offset` একটি `HashMap`-এ বের করো; দ্বিতীয় পাসে কেবল যে রেকর্ডগুলোর `offset == latest[key]` সেগুলো ফিল্টার করে রাখো!", "Pass 1: record the highest offset per key in a `HashMap`. Pass 2: retain only records whose `offset == latest[key]`, automatically preserving offset order!"),
        lang: "rust",
        sampleSolution: `use std::collections::HashMap;

fn compact_log<'a>(log: &[(u64, &'a str, Option<&'a str>)]) -> Vec<(u64, &'a str, Option<&'a str>)> {
    let mut latest: HashMap<&str, u64> = HashMap::new();
    for &(off, key, _) in log {
        latest.insert(key, off);
    }
    log.iter().copied().filter(|&(off, key, _)| latest[key] == off).collect()
}

fn main() {
    let topic = vec![
        (0, "user:1", Some("Dhaka")),
        (1, "user:2", Some("Chattogram")),
        (2, "user:1", Some("Sylhet")),
        (3, "user:2", None), // Tombstone
        (4, "user:3", Some("Rajshahi")),
    ];
    for rec in compact_log(&topic) {
        println!("offset={} key={} val={:?}", rec.0, rec.1, rec.2);
    }
}`,
      },
      nextBridge: {
        text: t(
          "অভিনন্দন! তুমি স্টোরেজ ইঞ্জিন থেকে শুরু করে MVCC, রেপ্লিকেশন, শার্ডিং, ফেলিওর মডেল, Raft কনসেন্সাস এবং Batch/Stream Processing — পুরো **DDIA ও Database Internals**-এর মূল স্তম্ভগুলো জয় করে ফেলেছ! এবার এই সমস্ত জ্ঞান একত্র করে আমরা ঢুকব বাস্তব **System Design**-এর দুনিয়ায়: কীভাবে একটি সিস্টেমকে **Zero থেকে Millions of Users** পর্যন্ত স্কেল করতে হয়!",
          "Congratulations! You have mastered the core foundations of **DDIA & Database Internals**—from storage engines and MVCC to replication, distributed faults, Raft consensus, and batch/stream pipelines! Next, let's assemble every building block into real-world **System Design: Scaling from Zero to Millions of Users**!",
        ),
        nextSlug: "sysdesign-scale-zero-to-millions",
        nextTitle: t(
          "সিস্টেম ডিজাইন: জিরো থেকে মিলিয়ন ইউজার স্কেলিং আর্কিটেকচার",
          "System Design: Scaling From Zero to Millions of Users",
        ),
      },
    },
  },
];
