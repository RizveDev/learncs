import type { BiText, LessonData } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

export const SYSDESIGN_FLAGSHIP_UPGRADES: LessonData[] = [
  // 1. L0-L1: Systems Thinking Deep Dive
  {
    slug: "systems-thinking-leverage-cynefin-wardley",
    stageId: 6,
    order: 640,
    codeMode: "tri-lang",
    title: t(
      "সিস্টেম থিংকিং গভীরভাবে: Meadows Leverage Points, Gall's Law, Cynefin ও Wardley Mapping",
      "Systems Thinking Deep Dive: Meadows Leverage Points, Gall's Law, Cynefin & Wardley Mapping",
    ),
    shortTitle: t("Leverage, Cynefin & Wardley", "Leverage, Cynefin & Wardley"),
    summary: t(
      "কেন শুধু টিউনিং বা কোড-রিফ্যাক্টরিং বড় প্রোডাকশন সমস্যা সারাতে পারে না? Donella Meadows-এর ১২ লিভারেজ পয়েন্ট, Gall's Law, Cynefin, Conway's Law ও Wardley Mapping দিয়ে মূল কারণের ওপরে আঘাত করা শিখো।",
      "Move beyond local patching. Master Donella Meadows' 12 leverage points, Gall's Law, the Cynefin framework, Conway's Law, and Wardley Mapping to solve root bottlenecks instead of symptoms.",
    ),
    readMinutes: 24,
    difficulty: "Beginner",
    prerequisites: [],
    whyItMatters: t(
      "সিনিয়র ও প্রিন্সিপাল ইঞ্জিনিয়াররা শুধু ‘কোন ফাংশন ধীর’ তা দেখেন না — তাঁরা দেখেন **কোন ফিডব্যাক লুপ, টিম বাউন্ডারি বা ভুল ইনসেন্টিভ** বারবার একই আউটেজ তৈরি করছে। ভুল লেভেলে ফিক্স করলে খরচ বাড়ে কিন্তু সমস্যা আরও বড় হয়ে ফিরে আসে!",
      "Most recurring outages are structural, not typos. Tuning a parameter when the rule, feedback loop, or team boundary is broken wastes months and amplifies future incidents.",
    ),
    mentalModel: {
      heading: t("মাইন্ডসেট: প্যারামিটার নয়, সিস্টেমের গঠন বদলাও", "Mindset: Change Structure, Not Just Knobs"),
      paragraphs: [
        t(
          "**Donella Meadows-এর ১২ লিভারেজ পয়েন্ট (দুর্বল → শক্তিশালী):** বেশিরভাগ টিম কেবল **Parameters** (TTL ৩০s → ৬০s, পড সংখ্যা ৫ → ১০) নিয়ে পড়ে থাকে। তার চেয়ে অনেক বেশি শক্তিশালী লিভারেজ হলো **Buffers** (কিউ/ক্যাশ), **Information Flows** (কোন মেট্রিক কার সামনে দৃশ্যমান), **Rules/Incentives** (এরর বাজেট, কোটা), এবং **System Goals** (ফিচার স্পিড বনাম রিলায়েবিলিটি)।",
          "**Donella Meadows' Leverage Points (Weak → Strong):** Teams obsess over **parameters** (timeouts, replicas). Much higher leverage sits in **buffers**, **feedback delays**, **information flows** (making outage costs visible to owning teams), **rules/incentives**, and **system goals**.",
        ),
        t(
          "**Gall's Law:** *একটি জটিল কার্যকর সিস্টেম সবসময়ই একটি সরল কার্যকর সিস্টেম থেকে বিবর্তিত হয়।* প্রথম দিনেই শূন্য থেকে ‘নেটফ্লিক্সের মতো’ ২০টি মাইক্রোসার্ভিস ডিজাইন করলে (Big Design Up Front) তা প্রায়ই ডিপেন্ডেন্সি জ্যামে ভেঙে পড়ে।",
          "**Gall's Law:** *A complex system that works invariably evolved from a simple system that worked.* Designing 20 microservices from scratch on day one guarantees accidental complexity and stalled delivery.",
        ),
        t(
          "**Cynefin Framework (Dave Snowden):** সমস্যাটা কোন ডোমেইনে তা আগে চেনো: **Clear** (বেস্ট প্র্যাকটিস: পাসওয়ার্ড হ্যাশিং), **Complicated** (এক্সপার্ট অ্যানালাইসিস: Postgres ইনডেক্স টিউনিং), **Complex** (অননুমেয়: ইউজার বিহেভিয়ার/এআই ফিডব্যাক → **Probe-Sense-Respond** এক্সপেরিমেন্ট!), **Chaotic** (চলমান আউটেজ → আগে **Act** করে রক্তক্ষরণ থামাও, পরে বিশ্লেষণ!)।",
          "**Cynefin Framework (Dave Snowden):** Match action to domain: **Clear** (best practice), **Complicated** (analyze with experts), **Complex** (emergent → Probe-Sense-Respond small safe-to-fail experiments), **Chaotic** (active outage → Act first to stabilize, analyze later).",
        ),
        t(
          "**Conway's Law ও Wardley Mapping:** অর্গানাইজেশনের যোগাযোগ কাঠামো সরাসরি সফটওয়্যারের আর্কিটেকচারে ছাপ ফেলে (`Inverse Conway Maneuver`: কাঙ্ক্ষিত সার্ভিস বাউন্ডারি অনুযায়ী ক্রস-ফাংশনাল টিম সাজাও)। আর **Wardley Map** দেখায় কোন কম্পোনেন্ট **Genesis/Custom Built** (আসল প্রতিযোগিতামূলক সুবিধা — নিজে বানাও!) আর কোনটি **Product/Commodity** (লগিং, অথ, ইমেইল — কখনোই নিজে বানিও না, কিনে/SaaS নাও!)।",
          "**Conway's Law & Wardley Mapping:** Org charts mirror software boundaries (use the **Inverse Conway Maneuver** to shape teams around desired service ownership). **Wardley Mapping** separates differentiating **Genesis/Custom** bets from **Product/Commodity** utilities you should rent or buy.",
        ),
      ],
      analogy: t(
        "ঢাকার একটি জ্যামযুক্ত মোড়ে শুধু ট্রাফিক সিগন্যালের সময় ৫ সেকেন্ড বদলানো (Parameter) মানে সাময়িক স্বস্তি। কিন্তু উল্টোপথের রুট বন্ধ করা (Rule), রাইড-শেয়ার ড্রাইভারদের লাইভ ম্যাপ দেখানো (Information Flow), আর আলাদা ইউ-লুপ বানানো (Structure) হলো আসল **High-Leverage** সমাধান!",
        "Changing a green light from 45s to 55s is a weak **parameter** tweak. Publishing live congestion data (**information flow**), removing conflicting merge lanes (**structure**), and aligning transit incentives (**rules**) are true high-leverage fixes.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি ই-কমার্স টিমে ডিপ্লয়মেন্টের পর প্রতি সপ্তাহে পেমেন্ট বাগ হচ্ছিল। ম্যানেজমেন্ট QA স্টেজে ৩টি অতিরিক্ত ম্যানুয়াল রিভিউ লেয়ার (Approvals) বসালো। পরের ৩ মাসে বাগ কমার বদলে আরও বেড়ে গেল এবং রিলিজের সময় ১ দিন থেকে ৩ সপ্তাহে গেল! এখানে কোন সিস্টেম ডায়নামিক কাজ করেছে?",
        "After repeated payment bugs, management added 3 manual approval gates before deploy. Three months later, release time grew from 1 day to 3 weeks AND outages increased. Which systems dynamic caused this?",
      ),
      answer: t(
        "**Reinforcing Feedback Loop (Batch-Size Explosion) + Weak Leverage Point!** ধীর রিলিজ → প্রতিটি ডিপ্লয়ে ১০ গুণ বেশি পরিবর্তন জমে → ঝুঁকি ও ব্লাস্ট-রেডিয়াস বাড়ে → বাগ বাড়ে → ম্যানেজমেন্ট আরও রিভিউ গেট বসায়! আসল উচ্চ-লিভারেজ ফিক্স ছিল ছোট ব্যাচ, অটোমেটেড টেস্ট ও ফিচার ফ্ল্যাগ/ক্যানারি রিলিজ।",
        "**A Reinforcing Feedback Loop (batch-size spiral)!** Slower approvals forced teams to bundle 10x larger changes per release → higher blast radius → more bugs → even stricter manual gates. High-leverage fix: shrink batch size with automated gates, feature flags, and canary rollouts.",
      ),
    },
    visualizerId: "system-thinking",
    visualizerIntro: t(
      "ফিডব্যাক লুপ, ব্যালেন্সিং ডিলে এবং রিট্রাই/ব্যাচ-সাইজ ডায়নামিকস কীভাবে ছোট পরিবর্তনকে বড় অস্থিতিশীলতায় রূপ দেয় তা দেখে নাও।",
      "Explore how reinforcing loops, feedback delays, and buffers amplify or stabilize system behavior.",
    ),
    codeExample: {
      title: t("Feedback Loop ও Batch-Size Risk Simulator — C / Rust / C#", "Reinforcing Loop: Retry/Batch Amplification — C / Rust / C#"),
      description: t(
        "দেখো কীভাবে দুর্বল লিভারেজ (অসীম রিট্রাই বা বড় ব্যাচ) সিস্টেমের লোডকে বিস্ফোরিত করে, আর ব্যালেন্সিং ফিডব্যাক (বাউন্ডেড বাজেট/কিউ) সিস্টেমকে স্থির রাখে।",
        "Simulate how an unchecked reinforcing loop compounds load exponentially while a balancing retry-budget cap stabilizes throughput.",
      ),
      c: {
        code: `#include <stdio.h>

static void sim_retry_loop(int rounds, double base_load, double fail_rate, int max_retry_budget) {
    double incoming = base_load;
    for (int r = 1; r <= rounds; r++) {
        double raw_retries = incoming * fail_rate * 3.0; /* 3 naive retries per failure */
        double applied_retries = raw_retries;
        if (max_retry_budget > 0 && applied_retries > base_load * max_retry_budget / 100.0) {
            applied_retries = base_load * max_retry_budget / 100.0;
        }
        incoming = base_load + applied_retries;
        printf("round=%d budget=%d%% total_load=%.1f\\n", r, max_retry_budget, incoming);
    }
}

int main(void) {
    puts("-- Unbounded (reinforcing loop) --");
    sim_retry_loop(4, 100.0, 0.5, 0);
    puts("-- Balanced (20% retry budget) --");
    sim_retry_loop(4, 100.0, 0.5, 20);
    return 0;
}`,
        note: t("প্রথম কেসে লোড প্রতি রাউন্ডে লাফিয়ে বাড়ছে (Retry Storm); দ্বিতীয় কেসে Rule/Buffer লিভারেজ লোডকে ১২০-এ আটকে রেখেছে।", "Unbounded retries spiral upward; a 20% retry-budget rule stabilizes total load."),
        runCmd: "gcc -O2 -Wall feedback_loop.c -o feedback_loop && ./feedback_loop",
      },
      rust: {
        code: `fn sim_retry_loop(rounds: usize, base: f64, fail_rate: f64, budget_pct: Option<f64>) {
    let mut incoming = base;
    for r in 1..=rounds {
        let mut retries = incoming * fail_rate * 3.0;
        if let Some(pct) = budget_pct {
            retries = retries.min(base * pct / 100.0);
        }
        incoming = base + retries;
        println!("round={r} budget={budget_pct:?} total_load={incoming:.1}");
    }
}

fn main() {
    sim_retry_loop(4, 100.0, 0.5, None);
    sim_retry_loop(4, 100.0, 0.5, Some(20.0));
}`,
        note: t("প্যারামিটার (timeout) নয়, বরং **Rule (retry budget)** বদলে দেওয়াই উচ্চ-লিভারেজ ফিক্স।", "Changing the rule (retry budget) beats endlessly tweaking timeout constants."),
        runCmd: "rustc feedback_loop.rs && ./feedback_loop",
      },
      csharp: {
        code: `void Sim(int rounds, double baseLoad, double failRate, double? budgetPct)
{
    double incoming = baseLoad;
    for (int r = 1; r <= rounds; r++)
    {
        double retries = incoming * failRate * 3.0;
        if (budgetPct is double pct)
            retries = Math.Min(retries, baseLoad * pct / 100.0);
        incoming = baseLoad + retries;
        Console.WriteLine($"round={r} budget={budgetPct?.ToString() ?? "unbounded"} load={incoming:F1}");
    }
}
Sim(4, 100, 0.5, null);
Sim(4, 100, 0.5, 20);`,
        note: t("সিস্টেমের ইনসেন্টিভ ও বাউন্ড বদলালে পুরো ডায়নামিকস শান্ত থাকে।", "Enforcing bounded feedback loops keeps downstream services alive during partial outages."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("Parameter নয়, Structure বদলাও", "Climb the Leverage Ladder"), detail: t("টাইমআউট/পড সাইজ সাময়িক; Information Flow, Rules ও Incentives দীর্ঘমেয়াদি সমাধান।", "Information flows, rules, and goals far out-leverage numeric knob tweaks.") },
      { title: t("Gall's Law মনে রাখো", "Respect Gall's Law"), detail: t("ছোট কার্যকর ভার্সন শিপ করে বাস্তব ফিডব্যাক নিয়ে বড় সিস্টেমে বিবর্তন করো।", "Evolve complex systems from working simple ones; never big-bang rewrite.") },
      { title: t("Cynefin অনুযায়ী প্রতিক্রিয়া", "Classify Before Acting"), detail: t("Chaotic আউটেজে আগে স্থিতিশীল করো; Complex সমস্যায় বড় স্পেক নয়, ছোট এক্সপেরিমেন্ট চালাও।", "Stabilize Chaotic fires first; probe Complex domains instead of writing 40-page specs.") },
      { title: t("Wardley Commodity কিনে নাও", "Buy Commodities, Build Differentiators"), detail: t("অথেনটিকেশন, পেমেন্ট রেল বা লগিং নিজে বানালে মূল প্রোডাক্টের সময় নষ্ট হয়।", "Focus custom engineering strictly on Genesis/Custom business differentiators.") },
    ],
    tradeoffColumns: ["Problem Pattern", "Low-Leverage Fix", "High-Leverage Systems Fix"],
    tradeoffs: [
      { label: t("Recurring deploys fail", "Recurring deploy bugs"), c: t("3 manual sign-off gates", "3 manual sign-off gates"), rust: t("Batch grows, bugs spiral", "Bigger batches, worse outages"), csharp: t("Small batches + canary + automated rollback", "Small batches + canary + auto-rollback") },
      { label: t("Slow cross-team API", "Cross-team API friction"), c: t("Add Slack escalations", "More status meetings"), rust: t("Conway friction stays locked", "Coupled org chart remains"), csharp: t("Inverse Conway team alignment + contract tests", "Inverse Conway teams + contract tests") },
      { label: t("Commodity infra", "Commodity capability"), c: t("Build custom auth/log engine", "Build custom auth/email"), rust: t("High maintenance tax forever", "Permanent undifferentiated toil"), csharp: t("Wardley check: buy/use managed commodity", "Adopt managed SaaS / open standard") },
    ],
    quiz: [
      {
        id: "sd-flg-st-q1",
        question: t("Meadows Leverage Points অনুযায়ী নিচের কোন পরিবর্তনটি সবচেয়ে শক্তিশালী ও টেকসই?", "Under Donella Meadows' leverage points, which change has the highest long-term impact?"),
        options: [
          t("প্রতিটি সার্ভিস টিমের ড্যাশবোর্ডে তাদের নিজের এরর বাজেট ও ক্লাউড খরচ রিয়েল-টাইমে দেখানো (Information Flow)", "Surfacing each owning team's error budget & cloud cost on their dashboard (information flow)"),
          t("Redis TTL ৬০ সেকেন্ড থেকে বাড়িয়ে ৯০ সেকেন্ড করা (Parameter)", "Increasing Redis TTL from 60s to 90s (parameter)"),
          t("একই সার্ভিসের আরও ২টি পড কপি যোগ করা (Buffer size)", "Adding 2 more pod replicas (minor buffer tweak)"),
        ],
        correctIndex: 0,
        explanation: t("Information Flow ও Rules সরাসরি মানুষের সিদ্ধান্ত ও আচরণ বদলে দেয় — প্যারামিটার টিউনিং শুধু লক্ষণ আড়াল করে।", "Adding missing information loops directly reshapes behavior and prevents systemic drift far more than numeric tuning."),
      },
      {
        id: "sd-flg-st-q2",
        question: t("একটি নতুন স্টার্টআপ প্রথম দিনেই শূন্য থেকে ১৫টি মাইক্রোসার্ভিস, Kafka ও Kubernetes মেশ বানিয়ে প্রোডাক্ট লঞ্চ করতে চায়। কোন নীতি এখানে সরাসরি লঙ্ঘিত হচ্ছে?", "A 6-engineer startup designs 15 microservices, Kafka, and a service mesh before getting 100 users. Which law predicts failure?"),
        options: [
          t("Gall's Law — সরল কার্যকর সিস্টেম ছাড়াই জটিল সিস্টেম বানানো", "Gall's Law — jumping straight to a complex system without a working simple one"),
          t("Moore's Law", "Moore's Law"),
          t("Amdahl's Law", "Amdahl's Law"),
        ],
        correctIndex: 0,
        explanation: t("কার্যকর জটিল সিস্টেম সবসময় সরল কার্যকর সিস্টেম থেকে বিবর্তিত হয়। আগে মডুলার মনোলিথ বানিয়ে বাস্তব বাউন্ডারি চেনা উচিত।", "Complex working systems evolve from simple working ones. Ship a clean modular monolith first."),
      },
      {
        id: "sd-flg-st-q3",
        question: t("প্রোডাকশনে এখন চেকআউট ১০০% ডাউন (Cynefin: Chaotic ডোমেইন)। প্রথম ৫ মিনিটে তোমার সঠিক পদক্ষেপ কী?", "Checkout is 100% down in production right now (Cynefin: Chaotic). First action?"),
        options: [
          t("Act → Sense → Respond: আগে রোলব্যাক/ফ্ল্যাগ অফ করে ট্রাফিক স্থিতিশীল করো, পরে রুট-কজ তদন্ত করো", "Act → Sense → Respond: rollback or shed load first to stop bleeding, investigate root cause after"),
          t("Sense → Analyze → Respond: আগে ২ ঘণ্টার রুট-কজ মিটিং করো", "Sense → Analyze → Respond: run a 2-hour root-cause meeting first"),
          t("বড় একটি নতুন আর্কিটেকচার RFC লেখা শুরু করো", "Start writing a 15-page architecture RFC"),
        ],
        correctIndex: 0,
        explanation: t("Chaotic ডোমেইনে Cause-and-Effect অস্পষ্ট; আগে রক্তক্ষরণ বন্ধ (stabilize) করতে হয়, তারপর Complicated ডোমেইনে ফিরে পোস্টমর্টেম।", "In chaos, stabilize immediately via rollback/kill-switch before shifting to analysis."),
      },
      {
        id: "sd-flg-st-q4",
        question: t("দুটো আলাদা টিম (Frontend ও Backend) আলাদা রিপো ও মিটিংয়ে কাজ করায় প্রতিটি নতুন ফিল্ডে ২ সপ্তাহ অপেক্ষা লাগে। Conway's Law অনুযায়ী সেরা সমাধান?", "Two siloed teams (DB team vs API team) create 2-week waits for every new column. Best Inverse Conway move?"),
        options: [
          t("ডোমেইন বাউন্ডারি ধরে ক্রস-ফাংশনাল Stream-Aligned টিম তৈরি করো যাতে ১টি টিম পুরো ফিচারের মালিক থাকে", "Reorganize into cross-functional stream-aligned teams owning one bounded capability end-to-end"),
          t("একটি নতুন ম্যানেজমেন্ট অ্যাপ্রুভাল চ্যানেল খোলো", "Add a cross-team approval committee"),
          t("প্রতিদিন ২টি করে স্ট্যাটাস মিটিং বাড়াও", "Double daily status syncs"),
        ],
        correctIndex: 0,
        explanation: t("Inverse Conway Maneuver বলে: কাঙ্ক্ষিত সফটওয়্যার বাউন্ডারির সাথে টিমের যোগাযোগ কাঠামো মিলিয়ে দাও।", "Mirror your desired modular architecture in team ownership to eliminate handoff queues."),
      },
      {
        id: "sd-flg-st-q5",
        question: t("Wardley Map অনুযায়ী একটি ফিনটেক কোম্পানির জন্য নিচের কোনটি নিজে (Custom Build) তৈরি করা উচিত এবং কোনটি কেনা (Commodity) উচিত?", "On a Wardley Map for a fintech startup, what belongs in Custom/Genesis vs Commodity?"),
        options: [
          t("Custom: নিজস্ব ফ্রড-স্কোরিং মডেল; Commodity: SMTP ইমেইল ডেলিভারি ও TLS সার্টিফিকেট ম্যানেজমেন্ট", "Custom: proprietary fraud scoring; Commodity: SMTP email & TLS cert management"),
          t("Custom: নিজস্ব TLS ক্রিপ্টো লাইব্রেরি; Commodity: মূল ফ্রড-রিস্ক ইঞ্জিন", "Custom: homegrown TLS crypto; Commodity: core fraud engine"),
          t("সব কিছুই নিজে শূন্য থেকে বানাতে হবে", "Build every single dependency in-house"),
        ],
        correctIndex: 0,
        explanation: t("কাস্টমার ভ্যালু ও প্রতিযোগিতামূলক সুবিধায় ফোকাস করো; Commodity ইউটিলিটি কিনে/SaaS দিয়ে সময় বাঁচাও।", "Invest scarce engineering energy in differentiating capabilities, never reinventing utilities."),
      },
    ],
    furtherReading: [
      { title: "Conway's Law & Inverse Conway Maneuver", author: "Martin Fowler", section: t("Socio-Technical Architecture", "Socio-Technical Architecture"), isFree: true, url: "https://martinfowler.com/bliki/ConwaysLaw.html" },
      { title: "Software Design & Architecture Roadmap", author: "roadmap.sh", section: t("Principles & Thinking", "Principles & Thinking"), isFree: true, url: "https://roadmap.sh/software-design-architecture" },
      { title: "System Design Primer", author: "Donne Martin", section: t("Foundational Trade-offs", "Foundational Trade-offs"), isFree: true, url: "https://github.com/donnemartin/system-design-primer" },
      { title: "Asking the Right Questions (8e) — Local EBook", author: "Browne & Keeley", section: t("Critical Evaluation & Hidden Assumptions (226 pp)", "Critical Evaluation & Hidden Assumptions (226 pp)"), isFree: false },
    ],
    deepChapter: {
      primer: {
        title: t("প্রি-ফ্লাইট: ৪টি শব্দ আগে পরিষ্কার করো", "Pre-Flight: 4 Mental Models"),
        intro: t("এই লেসনের আগে নিচের ৪টি ধারণা মনে রাখো:", "Lock in these four terms before reading further:"),
        terms: [
          { term: "Second-Order Effect", meaning: t("একটি ফিক্সের প্রথম ফলের পরে যে অনাকাঙ্ক্ষিত পার্শ্বপ্রতিক্রিয়া ঘটে (যেমন: রিট্রাই বাড়ানো → ডাউন সার্ভিস আরও চাপে পড়ে)।", "The delayed consequence of your first-order fix (e.g., aggressive retries turning a blip into a full outage).") },
          { term: "Feedback Delay", meaning: t("কোনো পরিবর্তন করার পর তার আসল প্রভাব দেখতে যে সময় লাগে — দেরি বেশি হলে ওভারশুট ঘটে।", "Time lag between an action and seeing its effect; long delays cause oscillation and over-correction.") },
          { term: "Information Flow", meaning: t("সিস্টেমের কোন ডেটা কোন সিদ্ধান্ত-গ্রহণকারীর সামনে পৌঁছায়।", "Which signals reach the humans or loops making decisions.") },
          { term: "Commodity", meaning: t("Wardley ম্যাপের এমন কম্পোনেন্ট যা সবার জন্য প্রায় এক ও মানসম্মত (যেমন: ইমেইল, DNS, সার্টিফিকেট)।", "Standardized, undifferentiated building blocks best consumed as managed services.") },
        ],
      },
      naiveExample: {
        heading: t("নাভাল ভুল: ‘সিম্পটম প্যারামিটার’ টিউন করে স্টর্ম বাড়ানো", "Naive Mistake: Tweaking Timeouts While Ignoring Feedback"),
        intro: t("পেমেন্ট গেটওয়ে ধীর হলে বিগিনাররা প্রায়ই ক্লায়েন্টে রিট্রাই সংখ্যা ৩ → ১০ করে দেয়।", "When a payment API slows down, a naive reaction raises client retries from 3 to 10."),
        lang: "csharp",
        code: `// Naive fix during a latency spike:
var policy = Policy.Handle<Exception>().Retry(10); // No jitter, no budget!`,
        output: `Gateway CPU 100% -> 10x amplification -> full cascading outage for 40 minutes!`,
        whyItFailed: [
          t("এটি একটি দুর্বল Parameter টুইক — উল্টো Reinforcing Feedback Loop তৈরি করে।", "Tweaking retry count upward turns a mild slowdown into a self-inflicted DDoS."),
          t("আসল উচ্চ-লিভারেজ সমাধান: Retry Budget (Rule), Exponential Backoff + Jitter ও Circuit Breaker।", "True leverage comes from changing the rule: retry budgets, jitter, and fail-fast breakers."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: ৫ মিনিটে সমস্যাটিকে Cynefin-এ বসাও", "Step 1: Classify the Incident on Cynefin"),
          explain: t("একই সমাধান সব ডোমেইনে কাজ করে না; ডোমেইন ভুল হলে মিটিং অথবা প্যানিক দুটোই ক্ষতি করে।", "Pick the response cadence that matches uncertainty."),
          lang: "c",
          code: `/* Clear: runbook  | Complicated: expert debug
 * Complex: small experiment (canary/A-B) | Chaotic: stabilize first! */`,
          output: `Domain chosen BEFORE proposing architecture`,
          breakdown: [
            t("প্রোডাকশন আউটেজে আগে স্থিতিশীলতা (Chaotic), পরে পোস্টমর্টেম (Complicated)।", "Separate active triage from deep architectural debate."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: Meadows-এর উচ্চ লিভারেজ খোঁজো", "Step 2: Walk Up Meadows' Leverage Stack"),
          explain: t("প্রতিটি বাগের পর নিজেকে জিজ্ঞেস করো: ‘এটা কি শুধু কোড ফিক্স, নাকি কোনো মিসিং Information Flow/Rule?’", "Ask whether a missing guardrail or feedback signal allowed the bug to reach prod."),
          lang: "rust",
          code: `// Weak:   bump timeout 2s -> 5s
// Medium: add bounded queue + backpressure
// Strong: surface P99 + cost per owning team + automated rollback gate`,
          output: `Permanent reduction in incident recurrence`,
          breakdown: [
            t("Rule ও Information Flow বদলালে ভবিষ্যতে একই ধরনের পুরো শ্রেণির বাগ কমে যায়।", "Strong leverage points eliminate entire classes of future incidents."),
          ],
        },
      ],
      traps: [
        {
          title: t("Trap 1: Goodhart's Law — মেট্রিককে টার্গেট বানানো", "Goodhart's Law Metric Gaming"),
          severity: "perf",
          lang: "csharp",
          incorrectCode: `// Management KPI: "Close 95% of alerts under 5 min"
// Team response: auto-silence noisy alerts or close without fixing!`,
          errorOutput: `Alert dashboards look green while silent customer failures double!`,
          correctCode: `// Pair speed KPI with outcome KPI: Change Failure Rate + Customer SLO Burn Rate`,
          explanation: t("একটি মেট্রিককে একক টার্গেট বানালে মানুষ সেটা গেম করতে বাধ্য হয়। সবসময় Counter-metric (যেমন SLO + Velocity) জোড়া রাখো।", "Always pair velocity metrics with reliability counter-metrics so teams optimize outcomes, not dashboards."),
        },
        {
          title: t("Trap 2: Conway's Law — Shared Database Lock", "Conway's Law Shared-Table Trap"),
          severity: "crash",
          lang: "rust",
          incorrectCode: `// 4 independent teams all run direct SQL JOINs on 'orders_core' table
// Team B renames 'status_code' -> Teams A, C, D crash simultaneously!`,
          errorOutput: `Unannounced schema change takes down 3 downstream products`,
          correctCode: `// Inverse Conway: 1 owning team per bounded context; expose versioned API/events only`,
          explanation: t("অন্য টিমের ইন্টারনাল টেবিলে সরাসরি JOIN মানে অদৃশ্য কাপলিং। কন্ট্রাক্ট/API বাউন্ডারি ছাড়া টিমের স্বাধীনতা থাকে না।", "Sharing raw tables bypasses ownership boundaries and couples every deploy across teams."),
        },
        {
          title: t("Trap 3: Wardley Waste — Commodity নিজে বানানো", "Reinventing a Commodity Utility"),
          severity: "security",
          lang: "c",
          incorrectCode: `/* Startup spends 4 months building custom JWT/OAuth2 + password reset flow */
if (strcmp(token_sig, expected) == 0) { /* timing side-channel! */ }`,
          errorOutput: `4 months delayed + severe authentication timing vulnerability shipped`,
          correctCode: `/* Buy/adopt battle-tested OIDC/Auth provider; spend 4 months on core product */`,
          explanation: t("অথেনটিকেশন ও ইমেইল Commodity — নিজে বানালে সিকিউরিটি ঝুঁকি ও অপারেশনাল ট্যাক্স উভয়ই বাড়ে।", "Custom-building undifferentiated security infrastructure costs months and invites severe flaws."),
        },
      ],
      advancedDive: {
        heading: t("ইন্টারভিউ ফলো-আপ Probes (Mid / Senior / Staff / Principal)", "Interview Follow-Up Probes (Mid → Principal)"),
        intro: t("আর্কিটেকচার ও সিস্টেম ডিজাইন ইন্টারভিউয়ে কেবল ডায়াগ্রাম নয়, এই ফলো-আপ প্রশ্নগুলোই লেভেল নির্ধারণ করে:", "Expect these exact probes during architecture discussions:"),
        blocks: [
          { title: t("Mid-Level Probe", "Mid-Level Probe"), body: t("“রিট্রাই অ্যাড করলে ব্যাকএন্ডের ওপর কী Second-Order Effect পড়তে পারে?” — উত্তর: Retry amplification ও cascading failure।", "“What second-order effect happens if every client retries 3 times?”") },
          { title: t("Senior-Level Probe", "Senior-Level Probe"), body: t("“একটি নতুন ফিনটেক প্রোডাক্টে আমরা এখন কি ২০টি মাইক্রোসার্ভিস করব?” — উত্তর: Gall's Law ও টিম সাইজ দেখিয়ে Modular Monolith ডিফেন্ড করো।", "“Should our 8-person team start with microservices?” — Apply Gall's Law + Conway's Law.") },
          { title: t("Staff / Principal Probe", "Staff / Principal Probe"), body: t("“গত ৬ মাসে একই ধরনের ৪টি আউটেজ হয়েছে — শুধু কোড প্যাচ নয়, কোন অর্গানাইজেশনাল ও Information Flow পরিবর্তন আনবে?”", "“Four similar outages happened in 6 months. What leverage point above the code level prevents #5?”") },
        ],
        checklist: [
          t("প্রতিটি সমাধানের সাথে অন্তত ১টি Second-Order Effect যাচাই করেছি।", "Named at least one second-order effect before shipping."),
          t("সমস্যাটিকে Clear/Complicated/Complex/Chaotic ডোমেইনে শ্রেণিবদ্ধ করেছি।", "Classified the problem on Cynefin before debating tools."),
          t("Custom Build বনাম Buy সিদ্ধান্তটি Wardley ম্যাপ দিয়ে যাচাই করেছি।", "Checked build-vs-buy on Wardley evolution axis."),
        ],
      },
      practicePrompt: {
        title: t("মিনি আর্কিটেকচার এক্সারসাইজ: Leverage Audit", "Mini Exercise: Audit One Real Bottleneck"),
        prompt: t("তোমার বর্তমান বা আগের কোনো প্রজেক্টের ১টি বারবার ঘটে যাওয়া বাগ বা ধীরগতির কাজ বেছে নাও। ১ পাতায় লিখো: (১) এটি Cynefin-এর কোন ডোমেইনে, (২) ১টি Reinforcing Loop, (৩) ১টি Weak Parameter ফিক্স বনাম ১টি Strong Rule/Information-Flow ফিক্স।", "Pick one recurring bottleneck from a real project. Write 1 page covering: Cynefin domain, 1 reinforcing loop, 1 weak parameter tweak vs 1 strong rule/information-flow change."),
        hint: t("প্রথমেই ‘কোড/ডাটাবেস’ না ভেবে জিজ্ঞেস করো: ‘কোন মেট্রিক অদৃশ্য ছিল বলে এই বাগটা প্রোডাকশনে গেল?’", "Ask: what signal was invisible to the engineer who merged the change?"),
        lang: "csharp",
        sampleSolution: `// Bottleneck: Unbounded N+1 queries slipping to production
// Cynefin: Complicated -> solvable with automated analysis
// Weak Parameter: bump DB instance size every quarter
// Strong Rule + Info Flow: emit SQL-query-count per endpoint in PR check + fail CI > 15 queries`,
        variationTwists: [
          { title: t("Conway Check", "Apply Conway's Law"), prompt: t("এই সমস্যাটার পেছনে কি কোনো টিম-হ্যান্ডঅফ বা শেয়ার্ড-টেবিল কাপলিং আছে? তা নকশায় দেখাও।", "Identify any shared-table or cross-team handoff driving the bottleneck.") },
          { title: t("Goodhart Counter-Metric", "Add Counter-Metric"), prompt: t("তোমার নতুন রুলটা টিম কীভাবে গেম করতে পারে? তা ঠেকাতে ১টি Counter-Metric দাও।", "How could teams game your new metric? Add one balancing counter-metric.") },
        ],
      },
      nextBridge: {
        text: t("মাইন্ডসেট পরিষ্কার হলে এবার যাও ব্লুপ্রিন্টে — C4 Model, ADR ও CI Fitness Functions দিয়ে বাউন্ডারিগুলো জীবন্ত রাখো!", "With systems thinking locked in, move to the blueprint: C4 diagrams, ADRs, and automated CI fitness functions."),
        nextSlug: "arch-c4-adr-quanta-fitness-functions",
        nextTitle: t("C4, ADR & Fitness Functions", "C4, ADR & Fitness Functions"),
      },
    },
  },

  // 2. L2: Architecture Blueprint — C4, ADRs, Quanta & Fitness Functions
  {
    slug: "arch-c4-adr-quanta-fitness-functions",
    stageId: 6,
    order: 641,
    codeMode: "tri-lang",
    title: t(
      "আর্কিটেকচার ব্লুপ্রিন্ট: C4 Model, ADR, Architectural Quanta, Connascence ও Fitness Functions",
      "Architecture Blueprint: C4 Model, ADRs, Quanta, Connascence & Fitness Functions",
    ),
    shortTitle: t("C4, ADR & Fitness Functions", "C4, ADR & Fitness Functions"),
    summary: t(
      "অস্পষ্ট বক্স-ও-অ্যারো ডায়াগ্রাম বন্ধ করো! Simon Brown-এর C4 Model (L1–L4), Michael Nygard-এর ADR, Architectural Quanta, Connascence এবং CI/CD-তে Automated Fitness Functions দিয়ে আর্কিটেকচারকে জীবন্ত রাখো।",
      "Replace ambiguous boxes-and-arrows with the C4 model, durable Architecture Decision Records (ADRs), Architectural Quanta, Connascence analysis, and CI-enforced fitness functions.",
    ),
    readMinutes: 25,
    difficulty: "Intermediate",
    prerequisites: ["systems-thinking-leverage-cynefin-wardley", "system-architecture-solid-ddd"],
    whyItMatters: t(
      "প্রায় সব সিস্টেম ডিজাইন শুরুতে সুন্দর থাকে — কিন্তু ৬ মাস পর ‘Architecture Drift’ হয়: ডোমেইন লজিক সরাসরি SQL ডাকে, অপ্রয়োজনীয় ক্রস-মডিউল ইমপোর্ট ঢুকে পড়ে, আর কেউ মনে রাখে না **কেন** ঐ সিদ্ধান্ত নেওয়া হয়েছিল! C4 + ADR + Fitness Functions এই ৩টি সমস্যা স্থায়ীভাবে দূর করে।",
      "Good diagrams rot within weeks without decision memory and automated guardrails. C4 keeps views crisp, ADRs preserve *why* you accepted a trade-off, and fitness functions fail CI the moment coupling drifts.",
    ),
    mentalModel: {
      heading: t("আর্কিটেকচারের ৪টি মূল স্তম্ভ (Richards, Ford & Simon Brown)", "4 Pillars of Living Architecture"),
      paragraphs: [
        t(
          "**C4 Model (Simon Brown — Google Maps-এর মতো জুম!):** (1) **Context** — পুরো সিস্টেম ও এক্সটার্নাল ইউজার/সিস্টেম; (2) **Container** — আলাদা ডিপ্লয়যোগ্য/রানিং ইউনিট (Web SPA, API, Worker, Postgres, Redis); (3) **Component** — একটি কন্টেইনারের ভেতরের মডিউল/সার্ভিস; (4) **Code** — শুধু জটিল ক্লাস/স্কিমার জন্য (প্রায়ই IDE থেকেই অটো-জেনারেট করো!)।",
          "**C4 Model (zoomable maps):** L1 **System Context** (users & external dependencies), L2 **Container** (separately runnable apps, DBs, queues), L3 **Component** (internal modules inside one container), L4 **Code** (sparingly, for tricky domains).",
        ),
        t(
          "**ADR (Architecture Decision Record):** ১ পাতার সংক্ষিপ্ত টেক্সট ফাইল (Git-এ কোডের সাথেই থাকে!): `Title`, `Status`, `Context`, `Decision`, `Rejected Alternatives`, ও `Consequences`। ৬ মাস পর নতুন ইঞ্জিনিয়ার জিজ্ঞেস করবে না *‘পাগলের মতো Postgres-এ কেন queue রাখলে?’* — ADR খুলে ট্রেড-অফটা পড়ে নেবে!",
          "**ADRs (Git-versioned decision log):** Short 1-page markdown capturing **Context**, **Decision**, **Rejected Alternatives**, and **Negative Consequences**. First Law of Software Architecture (*The Hard Parts*): *everything is a trade-off* — ADRs record which pain you consciously chose.",
        ),
        t(
          "**Architectural Quanta ও Connascence:** একটি **Quantum** হলো স্বাধীনভাবে ডিপ্লয়যোগ্য অংশ যার নিজের ডেটা স্টোর ও সিনক্রোনাস ডিপেন্ডেন্সি বাউন্ডারি আছে (যেমন: শেয়ার্ড DB-তে যুক্ত ৩টি মাইক্রোসার্ভিস আসলে মাত্র **১টি Quantum** — ডিস্ট্রিবিউটেড মনোলিথ!)। আর **Connascence** (Static vs Dynamic) মাপে এক মডিউল বদলালে অন্য মডিউল কতভাবে ভেঙে পড়ে।",
          "**Architectural Quanta & Connascence:** A **quantum** is the smallest independently deployable unit with high functional cohesion and synchronous coupling (3 microservices sharing 1 DB = **1 quantum**, i.e., a distributed monolith!). **Connascence** grades coupling strength from benign *Name* up to dangerous *Timing/Identity*.",
        ),
        t(
          "**Architectural Fitness Functions (Building Evolutionary Architectures):** আর্কিটেকচার নিয়মকে PDF-এ নয়, **CI টেস্টে** লিখে ফেলো! যেমন: `Domain` লেয়ার কখনো `Infrastructure` ইমপোর্ট করতে পারবে না (`NetArchTest` / `ArchUnit` / `cargo depgraph`), অথবা P99 ল্যাটেন্সি ২০০ms পার হলে বিল্ড ফেল!",
          "**Fitness Functions:** Turn architecture rules into automated CI checks! Examples: forbid `Domain → Infrastructure` imports, block cyclic module dependencies, cap bundle size, or fail PRs if critical endpoint latency regresses past budget.",
        ),
      ],
      analogy: t(
        "একটি বড় বিল্ডিংয়ে আর্কিটেক্ট শুধু ১টি ছবি আঁকেন না — শহরের ম্যাপ (Context), ফ্লোর প্ল্যান (Container), রুমের নকশা (Component) আর ইলেকট্রিক ওয়্যারিং (Code) আলাদা রাখেন; পৌরসভার অনুমোদিত কাগজপত্র হলো **ADR**, আর ফায়ার-সেফটি অটো-অ্যালার্ম হলো **Fitness Function**!",
        "Architects never cram city zoning, floor plans, and plumbing onto one napkin. C4 separates zoom levels, ADRs act as signed building permits, and fitness functions act as continuous smoke detectors against structural decay.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি কোম্পানি গর্ব করে বলছে তাদের ৮টি আলাদা ‘মাইক্রোসার্ভিস’ আছে। কিন্তু প্রতিটি সার্ভিস রানটাইমে একই PostgreSQL ডাটাবেসের `users` ও `orders` টেবিল সরাসরি JOIN করে, আর ডিপ্লয় করতে হলে সব ৮টি একসাথে রিলিজ দিতে হয়। আর্কিটেকচারাল ভাষায় তাদের কয়টি **Architectural Quantum** আছে?",
        "A team proudly runs 8 separate microservices, but all 8 synchronously JOIN the same shared PostgreSQL tables and must be deployed together. How many **Architectural Quanta** do they actually have?",
      ),
      answer: t(
        "**মাত্র ১টি Quantum!** আলাদা Git রিপো বা Docker কন্টেইনার থাকলেই স্বাধীন আর্কিটেকচার হয় না। শেয়ার্ড DB ও সিনক্রোনাস লক-স্টেপ ডিপ্লয়মেন্ট মানে এটি একটি **Distributed Monolith** — মনোলিথের সরলতাও হারিয়েছে, মাইক্রোসার্ভিসের স্বাধীনতাও পায়নি!",
        "**Exactly ONE quantum!** Separate containers sharing one database and lock-step deploys form a **distributed monolith** — paying distributed latency/ops cost with zero independent deployability.",
      ),
    },
    visualizerId: "architecture-layers",
    visualizerIntro: t(
      "Clean, Hexagonal ও Modular Monolith লেয়ার বাউন্ডারি এবং ডিপেন্ডেন্সি ডিরেকশন কীভাবে Fitness Function দিয়ে সুরক্ষিত রাখা হয় দেখে নাও।",
      "Inspect layer boundaries and strict inward dependency rules enforced by automated fitness checks.",
    ),
    codeExample: {
      title: t("Automated Architectural Fitness Function (Dependency Rule Gate) — C / Rust / C#", "CI Fitness Function: Forbid Layer Drift — C / Rust / C#"),
      description: t(
        "দেখো কীভাবে CI-তে একটি ছোট স্ক্যানার/চেক `Domain → Infra` নিষিদ্ধ ইমপোর্ট ধরে ফেলে এবং Architecture Drift শুরুতেই আটকে দেয়।",
        "Check forbidden cross-layer imports automatically in CI so domain code never leaks infrastructure dependencies.",
      ),
      c: {
        code: `#include <stdio.h>
#include <string.h>

static int check_fitness_rule(const char *module, const char *import_target) {
    if (strcmp(module, "domain") == 0 && strcmp(import_target, "infra_sql") == 0) {
        return 0; /* VIOLATION: Domain must not depend on SQL infra */
    }
    return 1;
}

int main(void) {
    printf("domain->math: %s\\n", check_fitness_rule("domain", "math") ? "PASS" : "FAIL");
    printf("domain->infra_sql: %s\\n", check_fitness_rule("domain", "infra_sql") ? "PASS" : "FAIL");
    return 0;
}`,
        note: t("বাস্তবে এটি `dep-graph`, `ArchUnit`, `NetArchTest` বা কাস্টম linter টেস্টে PR-এ চলে।", "Run real dependency checks on every PR before merge."),
        runCmd: "gcc -O2 -Wall fitness.c -o fitness && ./fitness",
      },
      rust: {
        code: `fn is_import_allowed(src_layer: &str, target_layer: &str) -> bool {
    match (src_layer, target_layer) {
        ("domain", "infra") | ("domain", "web") => false,
        _ => true,
    }
}

fn main() {
    assert!(is_import_allowed("domain", "value_objects"));
    assert!(!is_import_allowed("domain", "infra"));
    println!("Fitness gate passed: domain stays pure!");
}`,
        note: t("Rust-এ আলাদা workspace crate (`domain`, `infra`) বানালে কম্পাইলার নিজেই এই Fitness Function কার্যকর করে!", "Rust workspace crates enforce inward dependency direction directly at compile time."),
        runCmd: "rustc fitness.rs && ./fitness",
      },
      csharp: {
        code: `bool CheckLayerRule(string fromLayer, string toLayer) =>
    !(fromLayer == "Domain" && (toLayer == "Infrastructure" || toLayer == "Api"));

var ok1 = CheckLayerRule("Domain", "SharedKernel");
var ok2 = CheckLayerRule("Domain", "Infrastructure");
Console.WriteLine($"Domain->SharedKernel: {ok1}, Domain->Infrastructure: {ok2}");
// Real .NET CI: NetArchTest.Rules Types.InAssembly(domain).ShouldNot().HaveDependencyOn("Infra")`,
        note: t(".NET-এ `NetArchTest` বা `ArchUnitNET`, আর Java-তে `ArchUnit` সরাসরি ইউনিট টেস্টেই বিল্ড আটকে দেয়।", "Use NetArchTest / ArchUnit to convert architectural diagrams into failing unit tests."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("C4 = ৪টি পরিষ্কার জুম লেভেল", "Never Mix C4 Zoom Levels"), detail: t("একই ডায়াগ্রামে ‘Customer’, ‘Kafka’ আর ‘OrderController.cs’ মিশালে অস্পষ্টতা তৈরি হয়।", "Keep Context, Container, Component, and Code strictly on separate views.") },
      { title: t("ADR-এ ‘কেন না’ লেখো", "Document Rejected Alternatives"), detail: t("শুধু কী বেছে নিলে তা নয় — কেন অন্য অপশন বাদ দিলে এবং কোন কষ্ট মেনে নিলে তা লিখো।", "An ADR without rejected options and negative consequences is marketing, not engineering.") },
      { title: t("Quantum > কন্টেইনার সংখ্যা", "Count Quanta, Not Containers"), detail: t("শেয়ার্ড DB মানেই ১টি Quantum — আগে ডেটা বাউন্ডারি আলাদা করো।", "Independent deployment requires isolated data ownership and async contracts.") },
      { title: t("CI-তে Fitness Function", "Automate Architecture Rules"), detail: t("উইকি ডকুমেন্টকে সবাই ভুলে যায়; লাল CI বিল্ড কেউ এড়াতে পারে না।", "Static dependency tests, cycle checks, and latency budgets stop drift silently.") },
    ],
    tradeoffColumns: ["Architecture Style", "Best Fit", "Key Trade-off / Drift Trap"],
    tradeoffs: [
      { label: t("Modular Monolith", "Modular Monolith"), c: t("Small–mid teams, evolving domain", "Small–mid teams, evolving domain"), rust: t("Fast local calls, easy ACID tx", "Single deploy, fast ACID tx"), csharp: t("Needs fitness tests to stop module leaks", "Drifts to Big Ball of Mud without fitness checks") },
      { label: t("Microservices", "Microservices"), c: t("Many autonomous teams, hot scaling", "Many autonomous teams, diverse scale"), rust: t("Independent quanta & deploys", "True independent quanta"), csharp: t("Distributed tx, tracing, ops & network tax", "High network, tracing & operational cost") },
      { label: t("Hexagonal / Ports & Adapters", "Hexagonal / Clean"), c: t("Complex business rules + swappable IO", "Rich domain rules + multi-adapter IO"), rust: t("Easy unit tests without DB", "Testable core independent of frameworks"), csharp: t("Extra boilerplate if app is pure CRUD", "Overkill mapping layers for simple CRUD") },
    ],
    quiz: [
      {
        id: "sd-flg-c4-q1",
        question: t("C4 Model-এর কোন লেভেলে আলাদাভাবে ডিপ্লয়যোগ্য SPA, API সার্ভার, ব্যাকগ্রাউন্ড ওয়ার্কার ও PostgreSQL ডাটাবেস দেখানো হয়?", "Which C4 level shows separately runnable/deployable apps like the Web SPA, API, Worker, and Postgres DB?"),
        options: [
          t("Level 2 — Container Diagram", "Level 2 — Container Diagram"),
          t("Level 1 — System Context Diagram", "Level 1 — System Context Diagram"),
          t("Level 4 — Code Diagram", "Level 4 — Code Diagram"),
        ],
        correctIndex: 0,
        explanation: t("C4-এ ‘Container’ মানে শুধু Docker নয় — যেকোনো আলাদা রানিং অ্যাপ/ডেটা স্টোর (SPA, API, DB, Queue)।", "In C4, Container means any separately runnable/deployable unit or data store, not just Docker."),
      },
      {
        id: "sd-flg-c4-q2",
        question: t("একটি ভালো Architecture Decision Record (ADR)-এ কোন অংশটি না থাকলে রিভিউয়ারদের তা ফেরত পাঠানো উচিত?", "Which section is essential in a real ADR (and missing from most weak ones)?"),
        options: [
          t("Rejected Alternatives এবং Negative Consequences (আমরা কী ত্যাগ করছি)", "Rejected alternatives and honest negative consequences"),
          t("ডেভেলপারদের প্রিয় প্রোগ্রামিং ভাষার ইতিহাস", "History of the author's favorite language"),
          t("পরের ৫ বছরের মার্কেটিং স্লাইড", "Five-year marketing slides"),
        ],
        correctIndex: 0,
        explanation: t("প্রথম আর্কিটেকচার সূত্র: সবকিছুই ট্রেড-অফ। কী বাদ দেওয়া হলো ও কোন ঝুঁকি মেনে নেওয়া হলো না লিখলে ADR অর্থহীন।", "Recording trade-offs and rejected options stops future teams from repeating old debates blindly."),
      },
      {
        id: "sd-flg-c4-q3",
        question: t("Connascence-এর মধ্যে নিচের কোনটি সবচেয়ে বিপজ্জনক ও ডিবাগ করা কঠিন কাপলিং?", "Which form of Connascence represents the most fragile coupling across services?"),
        options: [
          t("Connascence of Timing / Identity (দুটো সার্ভিস নির্দিষ্ট ক্রমে বা একই ইনস্ট্যান্সে না চললে ভাঙে)", "Dynamic Connascence of Timing / Identity"),
          t("Connascence of Name (একই ভ্যারিয়েবল নাম)", "Static Connascence of Name"),
          t("একটি লোকাল ফাংশনের টাইপ সিগনেচার", "Local static type signature"),
        ],
        correctIndex: 0,
        explanation: t("ডাইনামিক কাপলিং (Position, Timing, Identity) কম্পাইল-টাইমে ধরা পড়ে না — প্রোডাকশনে লোড বাড়লে হঠাৎ ফেটে পড়ে!", "Dynamic connascence escapes compilers and breaks unpredictably under production timing."),
      },
      {
        id: "sd-flg-c4-q4",
        question: t("‘Building Evolutionary Architectures’ অনুযায়ী একটি Atomic Architectural Fitness Function-এর বাস্তব উদাহরণ কোনটি?", "Which is a genuine automated architectural fitness function?"),
        options: [
          t("CI টেস্ট যা `Domain` মডিউল থেকে `Infrastructure`/SQL ইমপোর্ট পেলেই PR ব্লক করে", "A CI architecture test that fails the PR if `Domain` imports `Infrastructure`/SQL"),
          t("Confluence-এ লেখা ‘ক্লিন কোড মেনে চলবে’ প্যারাগ্রাফ", "A Confluence wiki page reminding devs to write clean code"),
          t("বছরে একবার সিনিয়র আর্কিটেক্টের ম্যানুয়াল কোড রিভিউ", "An annual manual architecture slide review"),
        ],
        correctIndex: 0,
        explanation: t("Fitness Function অবশ্যই **objective এবং executable** হতে হয় যাতে আর্কিটেকচার নষ্ট হওয়ার মুহূর্তেই স্বয়ংক্রিয়ভাবে ধরা পড়ে।", "Fitness functions must be objective and automated so drift triggers immediate feedback."),
      },
      {
        id: "sd-flg-c4-q5",
        question: t("একটি টিম ‘ADR Lab: Zero-Downtime Monolith Extraction’ করতে চায় — Modular Monolith থেকে প্রথম সার্ভিস আলাদা করার আগে কোন শর্তটি পূরণ থাকা জরুরি?", "Before extracting a service out of a Modular Monolith, which precondition prevents a distributed monolith?"),
        options: [
          t("নিজস্ব ডেটা স্কিমা/বাউন্ডারি ও অ্যাসিঙ্ক/কন্ট্রাক্ট-ভিত্তিক যোগাযোগ (স্বাধীন Quantum!)", "Clear data ownership boundary and versioned API/event contracts (independent quantum)"),
          t("নতুন সার্ভিসে ভিন্ন প্রোগ্রামিং ভাষা ব্যবহার করা বাধ্যতামূলক", "Rewriting it in a brand-new programming language"),
          t("পুরনো মনোলিথের একই টেবিলে সরাসরি read/write চালু রাখা", "Keeping direct cross-service writes to the old monolith tables"),
        ],
        correctIndex: 0,
        explanation: t("ডেটা বাউন্ডারি ও কন্ট্রাক্ট ছাড়া আলাদা রিপো বানালে কেবল নেটওয়ার্ক ল্যাটেন্সি যোগ হবে; স্বাধীনতা আসবে না।", "Without separate data ownership, extraction only adds network failure modes."),
      },
    ],
    furtherReading: [
      { title: "The C4 Model for Visualising Software Architecture", author: "Simon Brown", section: t("Context, Container, Component & Code", "Context, Container, Component & Code"), isFree: true, url: "https://c4model.com/" },
      { title: "Architectural Decision Records (ADR)", author: "adr.github.io", section: t("Templates & Git Workflow", "Templates & Git Workflow"), isFree: true, url: "https://adr.github.io/" },
      { title: "Fitness Function-Driven Development", author: "Martin Fowler", section: t("Evolutionary Architectures", "Evolutionary Architectures"), isFree: true, url: "https://martinfowler.com/articles/fitness-functions.html" },
      { title: "Domain-Driven Design — Local EBook", author: "Eric Evans", section: t("Strategic Bounded Contexts (359 pp)", "Strategic Bounded Contexts (359 pp)"), isFree: false },
    ],
    deepChapter: {
      primer: {
        title: t("প্রি-ফ্লাইট: ডকুমেন্টেশন নয়, অটোমেটেড ব্লুপ্রিন্ট", "Pre-Flight: Living Blueprints"),
        intro: t("আর্কিটেকচার ডকুমেন্ট শুধু তখনই কার্যকর যখন তা ছোট, ভার্সন-কন্ট্রোলড ও যাচাইযোগ্য:", "Keep blueprints crisp, versioned, and testable:"),
        terms: [
          { term: "Architecture Drift", meaning: t("সময়ের সাথে তাড়াহুড়োয় কোডের আসল ডিপেন্ডেন্সি আসল ডিজাইন থেকে দূরে সরে যাওয়া।", "Gradual gap between the intended architecture and actual runtime/import dependencies.") },
          { term: "Connascence of Position", meaning: t("কলার ও কলির মাঝে প্যারামিটার বা কলামের ক্রম (`tuple[2]`) এক না হলেই নীরবে ভুল ডেটা আসে!", "Two components must agree on positional order of values — fragile and silent when broken.") },
          { term: "Holistic Fitness Function", meaning: t("একটি ফাংশন নয়, পুরো সিস্টেমের রানটাইম গুণ (যেমন P99 + Synthetic Canary) যাচাই করে।", "Measures combined end-to-end system quality in staging/production rather than one module.") },
        ],
      },
      naiveExample: {
        heading: t("সাধারণ ভুল: ১টি ‘গড ডায়াগ্রাম’ আর কোনো ADR না রাখা", "Naive Mistake: One Messy Diagram & Zero ADRs"),
        intro: t("নতুন সিস্টেমে অনেকে একটাই Lucidchart আঁকে যেখানে ইউজার, Nginx, `OrderHelper.cs` আর Kafka টপিক একই সাথে আছে।", "Cramming actors, cloud infra, and helper classes into one diagram confuses every reader."),
        lang: "csharp",
        code: `// Naive "architecture doc":
// [Web] -> [Auth] -> [Redis] -> [OrderService.ValidateCoupon()] -> [SQL Users Table]
// No decision log, no rejected alternatives, no CI rule.`,
        output: `6 months later: Orders directly updates Users table; nobody remembers why Redis holds billing locks.`,
        whyItFailed: [
          t("C4 জুম লেভেল ভাঙায় এক্সিকিউটিভ ও ইঞ্জিনিয়ার কেউই দ্রুত কিছু বুঝতে পারে না।", "Mixing abstraction levels hurts onboarding and design reviews."),
          t("কোনো Fitness Function না থাকায় ৬ মাসেই লেয়ার বাউন্ডারি ভেঙে পড়ে।", "Without automated CI checks, deadlines erode boundaries every sprint."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: C4 Level 1 → Level 2 লেখো (১৫ মিনিট)", "Step 1: Sketch C4 Context & Container First"),
          explain: t("একটি টেক্সট-বেসড ডায়াগ্রাম (`Mermaid` / `Structurizr`) গিটে রাখো যেন PR-এ ডিফ করা যায়।", "Keep C4 diagrams as code in Git so they evolve alongside pull requests."),
          lang: "c",
          code: `/* L1 Context:   [Customer] -> [Checkout System] -> [Payment Gateway]
 * L2 Container: [Web SPA]  -> [API Service]     -> [Postgres] + [Outbox Worker] */`,
          output: `Clear ownership + protocol labels on every arrow`,
          breakdown: [
            t("প্রতিটি তীরের (arrow) গায়ে প্রোটোকল ও দায়িত্ব লেখো (যেমন: `HTTPS/JSON`, `AMQP Event`)।", "Label every arrow with protocol and intent — never leave unlabeled arrows!"),
          ],
        },
        {
          stepTitle: t("ধাপ ২: ১-পেজের ADR গিটে কমিট করো", "Step 2: Commit a 1-Page ADR in Git"),
          explain: t("সংশ্লিষ্ট PR-এর সাথেই `/docs/adr/0004-modular-monolith.md` কমিট করো — আলাদা উইকি নয়!", "Keep ADRs directly in the repository next to the code they govern."),
          lang: "rust",
          code: `// ADR-0004: Modular Monolith over Microservices for v1
// Status: Accepted | Date: 2026-12
// Rejected: 6 microservices (team of 5 lacks ops/tracing maturity)
// Trade-off accepted: Shared process deployment; guarded by crate boundary tests.`,
          output: `Future engineers know *why* AND *when to revisit*`,
          breakdown: [
            t("প্রতিটি ADR-এ স্পষ্ট ‘Revisit trigger’ রাখো (যেমন: “টিম > ২৫ জন হলে বা Checkout QPS > 5K হলে এক্সট্রাক্ট করো”)।", "Add an explicit revisit condition so temporary trade-offs never become accidental dogma."),
          ],
        },
      ],
      traps: [
        {
          title: t("Trap 1: Connascence of Position নীরব বাগ", "Connascence of Position Silent Corruption"),
          severity: "crash",
          lang: "csharp",
          incorrectCode: `// Caller and callee rely strictly on positional CSV/tuple order!
var row = (price: 100, tax: 15, discount: 10);
ProcessPayment(row.Item1, row.Item3, row.Item2); // Swapped tax & discount!`,
          errorOutput: `Compiles cleanly! Silently undercharges tax on 10,000 invoices.`,
          correctCode: `// Convert Connascence of Position -> Connascence of Name / Type
record MoneyInput(decimal Price, decimal Tax, decimal Discount);`,
          explanation: t("পজিশনাল আর্গুমেন্ট বা অ্যারে ইনডেক্সে দুই সার্ভিস বাঁধা থাকলে কম্পাইলার ভুল ধরতে পারে না। Strong named types ব্যবহার করো।", "Upgrade weak positional coupling to explicit named fields/schemas."),
        },
        {
          title: t("Trap 2: ডিস্ট্রিবিউটেড মনোলিথ (Shared DB)", "Hidden Distributed Monolith"),
          severity: "perf",
          lang: "rust",
          incorrectCode: `// Billing service reads raw table 'orders_v2' owned by Order service
let q = "SELECT user_id, promo_flag FROM orders_v2 WHERE status = 3";`,
          errorOutput: `Order team migrates status=3 -> 'PAID'; Billing silently stops charging customers!`,
          correctCode: `// Communicate strictly via versioned Event / API Contract owned by Order service`,
          explanation: t("ম্যাজিক নম্বর `status = 3` (Connascence of Meaning) এবং ক্রস-সার্ভিস টেবিল রিড উভয়ই একসাথে ভেঙে পড়ে।", "Never expose internal DB tables or magic enums across bounded contexts."),
        },
        {
          title: t("Trap 3: নিষ্ক্রিয় ‘সর্বোচ্চ ADR’ (Decision Graveyard)", "Stale ADRs Never Superseded"),
          severity: "security",
          lang: "c",
          incorrectCode: `/* ADR-0001 says "Auth tokens valid 30 days, no revocation list"
 * Nobody wrote ADR-0019 when compliance changed to 15-min TTL! */`,
          errorOutput: `New engineer implements deprecated 30-day session rule from ADR-0001`,
          correctCode: `/* Mark ADR-0001 as "Superseded by ADR-0019" — never silently delete history */`,
          explanation: t("পুরনো ADR মুছে ফেলবে না; স্ট্যাটাস বদলে `Superseded by ADR-XXXX` করে দাও যেন ইতিহাসের ধারাবাহিকতা থাকে।", "Preserve history by marking old ADRs Superseded, never leaving two conflicting Accepted docs."),
        },
      ],
      advancedDive: {
        heading: t("ক্রস-লিংকড ADR Labs ও ইন্টারভিউ Probes", "Linked ADR Labs & Interview Probes"),
        intro: t("এই লেসনের সাথেই সরাসরি প্র্যাকটিস করো আমাদের বিদ্যমান **ADR Labs**: `adr-zero-downtime-monolith-extraction` এবং `adr-high-throughput-telemetry-storage`।", "Pair this blueprint lesson with the live ADR Labs: **Zero-Downtime Monolith Extraction** and **High-Throughput Telemetry Storage**."),
        blocks: [
          { title: t("Mid-Level Probe", "Mid-Level Probe"), body: t("“C4-এ Component আর Container ডায়াগ্রামের পার্থক্য কী?” — উত্তর: ডিপ্লয়মেন্ট/প্রসেস বাউন্ডারি।", "“When does a box belong in C4 Container vs Component?”") },
          { title: t("Senior-Level Probe", "Senior-Level Probe"), body: t("“কিভাবে নিশ্চিত করবে ৬ মাস পর কেউ `Domain` থেকে `EF Core/SQL` ইমপোর্ট করবে না?” — উত্তর: CI Fitness Function।", "“How do you stop architecture drift without turning into the Architecture Police?”") },
          { title: t("Staff / Principal Probe", "Staff / Principal Probe"), body: t("“কখন ১টি Modular Monolith ভেঙে আলাদা Quantum বের করা উচিত?” — উত্তর: ভিন্ন স্কেলিং প্রোফাইল, ভিন্ন সিকিউরিটি/রাইট আইসোলেশন বা টিম কনটেনশন (Conway)।", "“Name 3 concrete triggers to split a new Architectural Quantum out of a modular monolith.”") },
        ],
        checklist: [
          t("কমপক্ষে C4 Level 1 ও Level 2 ডায়াগ্রাম গিটে রাখা আছে।", "C4 Context + Container diagrams committed as code."),
          t("প্রতিটি বড় সিদ্ধান্তে `Rejected Alternatives` ও `Consequences` সহ ADR আছে।", "ADRs record rejected options and revisit triggers."),
          t("কমপক্ষে ১টি স্বয়ংক্রিয় Dependency Fitness Test CI-তে চলছে।", "At least one executable fitness check runs on every PR."),
        ],
      },
      practicePrompt: {
        title: t("মিনি চ্যালেঞ্জ: 1-Page ADR ও C4 Check", "Mini Challenge: Draft a Real ADR"),
        prompt: t("‘Modular Monolith বনাম Microservices’ বিষয়ে ১ পাতার একটি ADR লিখো: Context, Decision, কমপক্ষে ২টি Rejected Alternative, ৩টি Negative Consequence, এবং ১টি CI Fitness Function ও Revisit Trigger।", "Write a 1-page ADR comparing Modular Monolith vs Microservices for an e-commerce v1 — include 2 rejected options, 3 accepted pains, 1 CI fitness check, and a revisit trigger."),
        hint: t("“Microservices ভালো স্কেল করে” লিখলে হবে না — আসল টিম সাইজ ও অপারেশনাল খরচ উল্লেখ করো।", "Be honest about what you lose with your chosen option."),
        lang: "rust",
        sampleSolution: `// ADR-0001: Start Checkout as a Modular Monolith (Rust workspace)
// Rejected 1: 4 Microservices (high tracing/2PC tax for 6 engineers)
// Rejected 2: Serverless monolith (cold starts + strict DB conn limits)
// Fitness Function: cargo test architecture_boundary_rules fails PR on cross-module infra imports`,
        variationTwists: [
          { title: t("Quantum Split Trigger", "Add Split Trigger"), prompt: t("কোন ২টি সংখ্যাত্মক মেট্রিক (যেমন QPS, পিক মেমোরি বা টিম সাইজ) পার হলে ‘Payment’ আলাদা Quantum হবে?", "Define 2 quantitative thresholds that trigger extracting Payments.") },
          { title: t("Add C4 L2", "Sketch C4 Container"), prompt: t("API, Worker, Postgres ও Payment Gateway-র মাঝে প্রতিটি তীরে প্রোটোকল লেবেল দিয়ে লিস্ট বানাও।", "List every arrow protocol between Web, API, Worker, DB, and Gateway.") },
        ],
      },
      nextBridge: {
        text: t("ব্লুপ্রিন্টের পর এখন দেখো SOLID, Clean/Hexagonal ও DDD কীভাবে কোডের ভেতরের বাউন্ডারি নিরাপদ রাখে।", "Next, see how SOLID, Clean/Hexagonal layers, and DDD enforce those boundaries inside real codebases."),
        nextSlug: "system-architecture-solid-ddd",
        nextTitle: t("SOLID & DDD Architecture", "SOLID & DDD Architecture"),
      },
    },
  },

  // 3. L6-L7: Evolutionary Migration, Cell-Based Architecture & Shuffle Sharding
  {
    slug: "arch-strangler-cells-shuffle-sharding",
    stageId: 5,
    order: 642,
    codeMode: "tri-lang",
    title: t(
      "ইভোল্যুশনারি মাইগ্রেশন, Multi-Region Cell-Based Architecture ও Shuffle Sharding",
      "Evolutionary Migration, Cell-Based Architecture & Shuffle Sharding",
    ),
    shortTitle: t("Strangler, Cells & Sharding", "Strangler, Cells & Sharding"),
    summary: t(
      "একটি বিষাক্ত টেন্যান্ট যেন পুরো গ্লোবাল প্ল্যাটফর্ম ডুবিয়ে না দেয়! Strangler Fig ও Expand-and-Contract মাইগ্রেশন, AWS Cell-Based Architecture (1/N blast radius), Shuffle Sharding, Retry Jitter ও Netflix Load Shedding শেখো।",
      "Survive poison tenants and regional outages. Master Strangler Fig & Expand-and-Contract migrations, AWS Cell-Based architecture, Shuffle Sharding math, backoff+jitter, and Netflix-style prioritized load shedding.",
    ),
    readMinutes: 27,
    difficulty: "Advanced",
    prerequisites: ["sysdesign-deployment-strategies-prod", "consistent-hashing-ring"],
    whyItMatters: t(
      "সাধারণত একটি ৯৯.৯৯% সিস্টেমকে বড় কোনো সার্ভার ক্র্যাশ নয়, বরং **একটি ‘poison pill’ টেন্যান্ট বা রিজিয়নাল রিট্রাই স্টর্ম** ডুবিয়ে দেয়। Big-Bang রিরাইট ও শেয়ার্ড-পুল আর্কিটেকচার উভয়ই Staff/Principal লেভেলে বড় রেড ফ্ল্যাগ!",
      "Global outages rarely fail gracefully on shared pools: one toxic request or noisy tenant poisons every customer simultaneously. Cell-based isolation and incremental migrations bound blast radius cleanly.",
    ),
    mentalModel: {
      heading: t("ব্লাস্ট-রেডিয়াস `1/N`-এ নামিয়ে আনা: Ships, Cells & Shuffle Shards", "Bounding Blast Radius: Bulkheads, Cells & Shuffle Shards"),
      paragraphs: [
        t(
          "**Strangler Fig Pattern (Martin Fowler):** পুরনো লিগ্যাসি সিস্টেমকে এক রাতে বন্ধ করে রিরাইট (Big-Bang!) না করে সামনে একটি **Proxy/Facade** বসাও। একে একে রুট (`/orders`, `/invoices`) নতুন সার্ভিসে ঘোরাও — শেষে পুরনো গাছটি (monolith) আপনাআপনি অবসরে যায়!",
          "**Strangler Fig Pattern:** Route traffic incrementally through an edge proxy from legacy to new service one capability at a time — avoiding high-risk Big-Bang rewrites. Combine with **Expand-and-Contract** DB migrations so both versions run safely in parallel.",
        ),
        t(
          "**Cell-Based Architecture (AWS Well-Architected):** পুরো প্রোডাক্টকে ১টি বিশাল ক্লাস্টারে না রেখে `N`টি সম্পূর্ণ স্বয়ংসম্পূর্ণ **Cell**-এ ভাগ করো (নিজস্ব অ্যাপ, ক্যাশ, কিউ, DB!) — সামনে থাকে একটি পাতলা ও নিরবচ্ছিন্ন **Cell Router**। ১টি Cell পুরোপুরি পুড়ে গেলেও বাকি `(N - 1)/N` গ্রাহক অক্ষত থাকে!",
          "**Cell-Based Architecture:** Run `N` independent, share-nothing cells (each with its own compute, cache, queues, and DB) behind a minimal deterministic router. A catastrophic deployment or poison pill inside 1 cell impacts at most `1/N` of tenants.",
        ),
        t(
          "**Shuffle Sharding (Amazon Builders' Library):** ধরো ৮টি ওয়ার্কার নোডের মধ্যে প্রতিটি কাস্টমারকে **২টি করে আলাদা কম্বিনেশন** দাও। মোট কম্বিনেশন = $\\binom{8}{2} = 28$! এখন ১টি টেন্যান্ট তার ২টি নোড ক্র্যাশ করালেও **অন্য কোনো কাস্টমারের দুটো নোডই একসাথে ক্র্যাশ করার সম্ভাবনা মাত্র `1/28`!**",
          "**Shuffle Sharding:** Instead of static shards, assign each tenant a unique random subset of workers (e.g., 2 of 8 = `28` combinations). If a poison tenant kills both of its workers, nearly every other tenant still stays healthy on at least one surviving worker!",
        ),
        t(
          "**Exponential Backoff + Full Jitter ও Prioritized Load Shedding (Netflix):** সবাই একসাথে `1s, 2s, 4s`-এ রিট্রাই করলে **Thundering Herd** তৈরি হয় — তাই **Random Jitter** বাধ্যতামূলক। আর পিক ওভারলোডে **Netflix** অপ্রয়োজনীয় কাজ (যেমন পার্সোনালাইজড সাজেশন) ফেলে দেয় কিন্তু কোর **Play** রিকোয়েস্ট বাঁচিয়ে রাখে!",
          "**Backoff + Jitter & Load Shedding:** Synchronized exponential retries still create thundering herds without **random full jitter**. Under overload, **prioritized load shedding** drops low-value background traffic early so critical user journeys survive.",
        ),
      ],
      analogy: t(
        "টাইটানিক ডুবেছিল কারণ পানি-রোধক দেয়ালগুলো (bulkheads) ওপর থেকে খোলা ছিল। **Cell-Based Architecture** মানে প্রতিটি জাহাজের কামরা ওপর থেকে নিচ পর্যন্ত পুরোপুরি সিলড — ১টি কামরায় ফুটো হলেও বাকি জাহাজ নিরাপদে ভাসতে থাকে!",
        "Watertight bulkheads keep a ship afloat when one compartment floods. Cells turn one giant single-point-of-failure platform into sealed compartments with strict `1/N` blast radius.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "তোমার কাছে **১০টি** ওয়ার্কার সার্ভার আছে। নরমাল `2-node` স্ট্যাটিক শার্ডিং বনাম `2-node` **Shuffle Sharding** করলে একজন বিষাক্ত টেন্যান্ট সম্পূর্ণ ডাউন করে দিতে পারবে কত শতাংশ সাধারণ গ্রাহককে?",
        "You have **10** workers. Compare static 2-node shards (5 shards) vs **Shuffle Sharding** (2 workers picked per tenant). If 1 poison tenant crashes both of its workers, how many other tenants lose ALL connectivity?",
      ),
      answer: t(
        "**স্ট্যাটিক শার্ডিংয়ে ২০% (1/5), আর Shuffle Sharding-এ মাত্র ~২.২% (1/45)!** কারণ $\\binom{10}{2} = 45$টি ইউনিক জোড়া আছে! কোনো এক্সট্রা সার্ভার না কিনেই কেবল ম্যাথ ও রাউটিং বদলে ব্লাস্ট-রেডিয়াস **৯ গুণ** কমে গেল!",
        "**Static sharding: 20% (`1/5`). Shuffle sharding: ~2.2% (`1/45`)!** With zero extra hardware, picking 2 of 10 workers creates 45 unique pairs — cutting worst-case complete outage impact by **9×**!",
      ),
    },
    visualizerId: "consistent-hashing",
    visualizerIntro: t(
      "হট বা বিষাক্ত কীগুলো (hot/poison keys) স্ট্যাটিক রিংয়ে কীভাবে আশেপাশের নোডে ছড়িয়ে পড়ে এবং সেল/শাফল-শার্ড দিয়ে তা কীভাবে বিচ্ছিন্ন রাখা যায় বুঝে নাও।",
      "Visualize how key placement bounds noisy-neighbor spillover across shards and cells.",
    ),
    codeExample: {
      title: t("Shuffle Sharding Blast-Radius Calculator — C / Rust / C#", "Shuffle Sharding Blast-Radius Math — C / Rust / C#"),
      description: t(
        "দেখো কীভাবে অতিরিক্ত হার্ডওয়্যার ছাড়াই `choose(N, K)` কম্বিনেশন একটি বিষাক্ত টেন্যান্টের ব্লাস্ট-রেডিয়াস কমিয়ে আনে।",
        "Compute unique virtual shards `C(n, k)` and poison-tenant full-outage probability without adding servers.",
      ),
      c: {
        code: `#include <stdio.h>

static unsigned long long nCk(int n, int k) {
    unsigned long long res = 1;
    if (k > n - k) k = n - k;
    for (int i = 1; i <= k; i++) {
        res = res * (n - k + i) / i;
    }
    return res;
}

int main(void) {
    int n = 10, k = 2;
    unsigned long long combos = nCk(n, k);
    printf("Static 2-node shards: 1/%d (%.1f%%)\\n", n / k, 100.0 / (n / k));
    printf("Shuffle shards C(%d,%d)=%llu -> 1/%llu (%.2f%%)\\n",
           n, k, combos, combos, 100.0 / (double)combos);
    return 0;
}`,
        note: t("প্রোডাকশনে `C(20, 4) = 4,845` ইউনিক শাফল শার্ড মানে একজন বিষাক্ত টেন্যান্টের কারণে পুরো সার্ভিস ডাউনের সম্ভাবনা ০.০২%!", "With 20 workers and shard size 4, full-outage overlap drops to 0.02%."),
        runCmd: "gcc -O2 -Wall shuffle.c -o shuffle && ./shuffle",
      },
      rust: {
        code: `fn n_choose_k(n: u64, mut k: u64) -> u64 {
    if k > n - k { k = n - k; }
    (1..=k).fold(1u64, |acc, i| acc * (n - k + i) / i)
}

fn main() {
    for (n, k) in [(8, 2), (10, 2), (20, 4)] {
        let c = n_choose_k(n, k);
        println!("C({n},{k}) = {c} -> worst overlap {:.3}%", 100.0 / c as f64);
    }
}`,
        note: t("একই রাউটিং লেয়ার ব্যবহার করে Stripe/AWS ক্লাস্টারে Noisy Neighbor সমস্যা আটকে রাখে।", "Deterministic hashing assigns each tenant its fixed worker subset cleanly."),
        runCmd: "rustc shuffle.rs && ./shuffle",
      },
      csharp: {
        code: `long NCk(int n, int k)
{
    if (k > n - k) k = n - k;
    long r = 1;
    for (int i = 1; i <= k; i++) r = r * (n - k + i) / i;
    return r;
}
foreach (var (n, k) in new[] { (8, 2), (10, 2), (20, 4) })
{
    long c = NCk(n, k);
    Console.WriteLine($"C({n},{k})={c} -> full-outage={100.0 / c:F3}%");
}`,
        note: t("এমনকি `1/N` ব্লাস্ট রেডিয়াস বজায় রাখতে Cell Router নিজেকে অবশ্যই *সিম্পল ও ডেটারমিনিস্টিক* হতে হবে!", "Keep the top-level cell router trivially thin — complexity belongs inside cells."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("Big-Bang Rewrite নয়", "Strangle, Never Big-Bang"), detail: t("Strangler Fig + Expand-and-Contract দিয়ে জিরো-ডাউনটাইম ও তাৎক্ষণিক রোলব্যাক নিশ্চিত করো।", "Always keep a thin safe rollback path alive throughout multi-month migrations.") },
      { title: t("Cell Router পাতলা রাখো", "Keep the Cell Router Thin"), detail: t("Cell Router জটিল বিজনেস লজিক/DB লুকআপ করলে সেটাই নতুন সিঙ্গেল পয়েন্ট অব ফেইলিউর হয়ে যাবে!", "A fat routing tier defeats cell isolation by becoming a global failure point.") },
      { title: t("No Extra Hardware → Shuffle Sharding", "Math Beats Extra Servers"), detail: t("`C(N,K)` কম্বিনেশন শূন্য বাড়তি খরচে Noisy Neighbor ও Poison Pill আঘাত কমায়।", "Combinatorial shard assignment drastically slashes overlapping blast radius.") },
      { title: t("Jitter ও Prioritized Shedding", "Jitter + Shed Load Early"), detail: t("সিঙ্ক্রোনাইজড রিট্রাই স্টর্ম থামাতে Full Jitter ও Critical/Non-Critical ট্রাফিক অগ্রাধিকার দাও।", "Protect revenue/core playback requests by dropping non-essential load early.") },
    ],
    tradeoffColumns: ["Isolation Strategy", "Blast Radius", "Operational Complexity"],
    tradeoffs: [
      { label: t("Shared Multi-Tenant Pool", "Shared Pool"), c: t("100% (1 poison pill kills all)", "100%"), rust: t("Lowest ops cost initially", "Lowest"), csharp: t("Fragile at scale; noisy neighbors", "Severe noisy-neighbor risk") },
      { label: t("Static Cell-Based (N cells)", "Cell-Based (N cells)"), c: t("1/N of tenants per cell", "1/N"), rust: t("High — N control/deploy rings", "High (canary per cell)"), csharp: t("Best overall for enterprise blast bounds", "Strongest global fault domain isolation") },
      { label: t("Shuffle Sharding C(N,K)", "Shuffle Sharding"), c: t("1/C(N,K) full-outage overlap", "1/C(N,K)"), rust: t("Medium — smart routing + health checks", "Medium"), csharp: t("Huge win per worker without duplicating DBs", "Ideal for stateless/queue worker fleets") },
    ],
    quiz: [
      {
        id: "sd-flg-cell-q1",
        question: t("Strangler Fig মাইগ্রেশন চলাকালীন ‘Dual Write’ করার সময় নতুন সার্ভিসে রাইট ফেল করলে ও পুরনো DB-তে সফল হলে সবচেয়ে নিরাপদ সমাধান কী?", "During a Strangler Fig migration, dual-writing to old and new DBs leaves records out of sync on partial failure. Safer pattern?"),
        options: [
          t("১টি Single Source of Truth + Transactional Outbox / CDC সিঙ্ক ও শ্যাডো ভ্যালিডেশন", "Keep ONE source of truth + CDC/Outbox replication with shadow read verification"),
          t("একই HTTP রিকোয়েস্টে কোনো ট্রানজ্যাকশন ছাড়াই ২টি DB-তে ইনসার্ট চালিয়ে যাওয়া", "Keep naive uncoordinated dual writes in application code"),
          t("মাইগ্রেশন চলাকালীন এরর লগ বন্ধ করে রাখা", "Silence mismatch logs until cutover"),
        ],
        correctIndex: 0,
        explanation: t("অসমন্বিত Dual Write নিশ্চিতভাবে ডেটা ড্রিফট তৈরি করে। CDC/Outbox দিয়ে রিলায়েবল সিঙ্ক ও অটো-রিকার্সিভ ডিফ চেক করো।", "Uncoordinated dual writes drift silently on every network blip; use CDC/Outbox from one authority."),
      },
      {
        id: "sd-flg-cell-q2",
        question: t("AWS Cell-Based Architecture-এ ‘Thin Cell Router’ নিয়ম ভাঙার সবচেয়ে বড় বিপদ কী?", "What ruins the blast-radius guarantee of a Cell-Based Architecture?"),
        options: [
          t("Cell Router-এর ভেতরে শেয়ার্ড ডাটাবেস লুকআপ বা জটিল বিজনেস লজিক ঢুকানো (এটিই গ্লোবাল SPOF হয়!)", "Putting heavy business logic or shared DB lookups inside the global cell router"),
          t("একই সাইজের ৮টি আলাদা সেল রাখা", "Keeping all 8 cells identically sized"),
          t("প্রতিটি সেলে আলাদা ক্যানারি ডিপ্লয়মেন্ট ধাপ রাখা", "Rolling deployments cell-by-cell"),
        ],
        correctIndex: 0,
        explanation: t("সেল রাউটার অবশ্যই সিম্পল, স্ট্যাটিক ম্যাপিং বা কম-পরিবর্তনশীল হতে হবে — নইলে রাউটার ডাউন মানেই সব সেল ডাউন।", "Keep the routing layer minimal and deterministic so it never becomes a global failure domain."),
      },
      {
        id: "sd-flg-cell-q3",
        question: t("তোমার কাছে `8`টি ওয়ার্কার নোড আছে। প্রতিটি টেন্যান্টকে `2`টি করে নোড দিলে Shuffle Sharding-এ মোট কতটি ইউনিক শার্ড তৈরি হবে?", "With 8 workers and 2 workers assigned per tenant via Shuffle Sharding, how many unique virtual shards exist?"),
        options: [
          t("28টি (`C(8, 2)`)", "28 (`C(8, 2)`)"),
          t("4টি (`8 / 2`)", "4 (`8 / 2`)"),
          t("16টি (`8 × 2`)", "16 (`8 × 2`)"),
        ],
        correctIndex: 0,
        explanation: t("কম্বিনেশন `8 × 7 / 2 = 28`! তাই ১ জন বিষাক্ত টেন্যান্ট ২টি নোড হ্যাং করলেও মাত্র `1/28` (~3.5%) টেন্যান্ট পুরোপুরি আক্রান্ত হবে।", "Combinatorics turns 8 servers into 28 distinct isolation slices."),
      },
      {
        id: "sd-flg-cell-q4",
        question: t("৫০,০০০ ক্লায়েন্ট একই সেকেন্ডে ফেইল করে ‘Exponential Backoff (1s, 2s, 4s)’ চালু করল কিন্তু কোনো Jitter দিল না। এর ফল কী?", "50,000 clients hit an outage and retry using pure Exponential Backoff (1s, 2s, 4s) with NO jitter. What happens?"),
        options: [
          t("Thundering Herd — সব ক্লায়েন্ট ঠিক `t+1s`, `t+2s`, `t+4s`-এ একসাথে আবার ধাক্কা দেবে!", "Synchronized waves slam the recovering server together at t+1s, t+2s, t+4s"),
          t("সার্ভার সাথে সাথে পুরোপুরি শান্ত হয়ে যাবে", "Traffic instantly flattens out smoothly"),
          t("ডাটাবেস ইনডেক্স স্বয়ংক্রিয়ভাবে রিবিল্ড হবে", "Database indexes self-heal"),
        ],
        correctIndex: 0,
        explanation: t("Full Jitter (`rand(0, backoff)`) ছাড়া এক্সপোনেনশিয়াল ব্যাকঅফ কেবল স্পাইককে ঢেউ আকারে পিছিয়ে দেয়!", "Add random jitter so retry waves spread smoothly across time instead of striking in unison."),
      },
      {
        id: "sd-flg-cell-q5",
        question: t("ব্ল্যাক ফ্রাইডেতে স্ট্রিমিং সার্ভিসের CPU ৯৫%! Netflix-স্টাইল Prioritized Load Shedding-এর সঠিক ক্রম কোনটি?", "During a sudden surge hitting 95% CPU, what should Netflix-style prioritized load shedding drop FIRST?"),
        options: [
          t("লো-প্রায়োরিটি নন-ক্রিটিক্যাল রিকোয়েস্ট (যেমন ব্যাকগ্রাউন্ড সাজেশন/প্রিফেচ) — কিন্তু কোর প্লেব্যাক বাঁচিয়ে রাখো!", "Non-critical background requests (personalization/prefetch) first while preserving core playback"),
          t("লগইন ও মূল ভিডিও প্লেব্যাক আগে ড্রপ করো", "Drop core playback and auth first"),
          t("সব রিকোয়েস্ট এলোমেলোভাবে ৫০% বন্ধ করে দাও", "Randomly drop 50% of all requests regardless of value"),
        ],
        correctIndex: 0,
        explanation: t("ব্যবসায়িক মান অনুযায়ী ট্রাফিক গ্রেড (`CRITICAL` vs `DEGRADABLE`) করলে চরম লোডেও মূল প্রোডাক্ট সচল থাকে।", "Graceful degradation protects revenue-critical flows while shedding optional enrichments."),
      },
    ],
    furtherReading: [
      { title: "AWS Well-Architected: Cell-Based Architecture", author: "AWS", section: t("Reducing Scope of Impact", "Reducing Scope of Impact"), isFree: true, url: "https://docs.aws.amazon.com/wellarchitected/latest/reducing-scope-of-impact-with-cell-based-architecture/welcome.html" },
      { title: "Workload Isolation Using Shuffle Sharding", author: "Colm MacCárthaigh (AWS Builders' Library)", section: t("Poison-Tenant Isolation Math", "Poison-Tenant Isolation Math"), isFree: true, url: "https://aws.amazon.com/builders-library/workload-isolation-using-shuffle-sharding/" },
      { title: "Timeouts, Retries, and Backoff with Jitter", author: "Marc Brooker (AWS Builders' Library)", section: t("Full Jitter & Retry Amplification", "Full Jitter & Retry Amplification"), isFree: true, url: "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/" },
      { title: "Enhancing Netflix Reliability with Prioritized Load Shedding", author: "Netflix TechBlog", section: t("Service-Level Degradation", "Service-Level Degradation"), isFree: true, url: "https://netflixtechblog.com/enhancing-netflix-reliability-with-service-level-prioritized-load-shedding-63640244ba0e" },
      { title: "Strangler Fig Application", author: "Martin Fowler", section: t("Incremental Migration", "Incremental Migration"), isFree: true, url: "https://martinfowler.com/bliki/StranglerFigApplication.html" },
    ],
    deepChapter: {
      primer: {
        title: t("প্রি-ফ্লাইট: বিচ্ছিন্নতা ও সহনশীলতা", "Pre-Flight: Blast-Radius Terms"),
        intro: t("রিজিয়নাল বা টেন্যান্ট-ভিত্তিক বড় আউটেজ ঠেকাতে এই শব্দগুলো কাজে লাগে:", "Core vocabulary for high-scale fault isolation:"),
        terms: [
          { term: "Blast Radius", meaning: t("একটি সিঙ্গেল বাগ বা ক্র্যাশে সর্বোচ্চ কত শতাংশ গ্রাহক আক্রান্ত হতে পারে (`1/N`)।", "Maximum fraction of users or traffic damaged by one bad change or poison request.") },
          { term: "Poison Pill", meaning: t("একটি বৈধ-দেখতে কিন্তু মারাত্মক রিকোয়েস্ট যা যেকোনো ওয়ার্কারকে ক্র্যাশ/OOM করে (যেমন ১০MB গভীর JSON)।", "A malformed or pathological payload that crashes every worker attempting to process it.") },
          { term: "Expand-and-Contract", meaning: t("ডেটাবেসে কলাম রিনেম না করে আগে নতুন কলাম যোগ (Expand), ব্যাকফিল, তারপর পুরনোটি মোছা (Contract)।", "Multi-step backward-compatible schema migration avoiding lockouts and downtime.") },
        ],
      },
      naiveExample: {
        heading: t("সাধারণ ভুল: ‘Global Shared Queue’ যেখানে ১টি বিষাক্ত মেসেজ সবাইকে মারে", "Naive Mistake: One Global Worker Pool & Shared Queue"),
        intro: t("ধরো ৫০টি ওয়ার্কার একই Kafka পার্টিশন/কিউ থেকে সব কাস্টমারের জব টানছে — কোনো সেল বা শাফল শার্ড নেই।", "When every tenant shares one unisolated fleet, one crash loops across the entire fleet."),
        lang: "c",
        code: `/* Worker pulls Poison Job from global queue -> OOM crash ->
 * Kubernetes restarts pod -> next pod pulls SAME Poison Job -> ALL 50 pods die! */`,
        output: `100% platform outage triggered by 1 customer's malformed PDF!`,
        whyItFailed: [
          t("Retry সীমা ও Dead-Letter Queue (DLQ) না থাকায় বিষাক্ত জব পুরো পুল ঘুরে মারে।", "Unbounded redelivery cycles one poison message through every healthy worker."),
          t("সেল বা শাফল শার্ডিং থাকলে কেবল ওই টেন্যান্টের ছোট্ট অংশ আক্রান্ত হতো।", "Fault isolation contains toxic inputs before they touch unrelated tenants."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: Cell-Based Rollout Sequence", "Step 1: Deploy One Cell at a Time"),
          explain: t("একবারে ১০০% গ্রাহকে ডিপ্লয় নয় — `Canary Cell (1%) → 1 Cell (10%) → Wave 1 → Wave 2`।", "Treat each cell as an independent deployment ring with automated health bake times."),
          lang: "rust",
          code: `// Rollout waves:
// [canary_cell: 1%] -> bake 15m -> [cell_a: 10%] -> bake 30m -> [cells_b..j: 90%]`,
          output: `Bad release halts automatically at <= 1% blast radius`,
          breakdown: [
            t("যে কোনো একটি সেলে এরর রেট বাড়লেই পরের ওয়েভে যাওয়া স্বয়ংক্রিয়ভাবে বন্ধ (halt) হয়।", "Automated wave halts protect 90%+ of traffic from bad deployments."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: Retry Storm ঠেকাতে Full Jitter", "Step 2: Add Full Jitter to Backoff"),
          explain: t("সিম্পল `rand(0, min(cap, base * 2^attempt))` পুরো ওয়েভটিকে মসৃণভাবে ছড়িয়ে দেয়।", "Randomizing inside `[0, backoff]` breaks synchronized retry waves."),
          lang: "csharp",
          code: `// Full jitter formula:
int delayMs = Random.Shared.Next(0, Math.Min(maxMs, baseMs * (1 << attempt)));`,
          output: `Smooth evenly distributed retry load`,
          breakdown: [
            t("সার্ভিস লেভেলে কখনোই মাল্টি-হপ রিট্রাই (`API → B → C`) ৩×৩×৩ = ২৭× হতে দেবে না — শুধু **Edge**-এ একবার!", "Retry at the caller edge or budget strictly — never multiply retries across every hop."),
          ],
        },
      ],
      traps: [
        {
          title: t("Trap 1: Retry Amplification (3×3×3 = 27x!)", "Multi-Hop Retry Amplification"),
          severity: "perf",
          lang: "csharp",
          incorrectCode: `// Gateway retries 3x -> Order retries 3x -> Payment retries 3x
// 1 user click = 27+ downstream payment calls during a blip!`,
          errorOutput: `Mild 500ms latency spike escalates into 27x self-inflicted DDoS`,
          correctCode: `// Retry strictly at 1 hop OR enforce 10-20% retry budget + idempotency key`,
          explanation: t("প্রতিটি লেয়ার যদি নিজের মতো ৩ বার রিট্রাই করে, তবে লোড গুণিতক হারে (`3^hops`) বিস্ফোরিত হয়।", "Multiplicative retries quickly turn tiny brownouts into prolonged outages."),
        },
        {
          title: t("Trap 2: Non-Idempotent Retries on Stripe/Payment", "Duplicate Charge on Blind Retry"),
          severity: "security",
          lang: "rust",
          incorrectCode: `// Timeout hit after server charged card; client retries without key!
http_post("/v1/charges", body).await?;`,
          errorOutput: `Customer billed TWICE for the exact same order!`,
          correctCode: `// Always pass client-generated Idempotency-Key header (Stripe pattern!)
http_post("/v1/charges", body).header("Idempotency-Key", order_tx_id).await?;`,
          explanation: t("নেটওয়ার্ক টাইমআউট মানেই ‘কাজ হয়নি’ নয়! সার্ভার হয়তো চার্জ কেটে রেসপন্স পাঠানোর আগেই সংযোগ ছিঁড়েছে।", "Timeouts leave execution state unknown; idempotency keys make retries safe."),
        },
        {
          title: t("Trap 3: Hot Cell / Elephant Tenant", "Elephant Tenant Starving a Small Cell"),
          severity: "crash",
          lang: "c",
          incorrectCode: `/* Giant enterprise tenant shares small cell with 400 tiny customers */
/* Black Friday dump saturates cell DB IOPS to 100%! */`,
          errorOutput: `All 400 healthy small tenants suffer P99 > 15s!`,
          correctCode: `/* Graduate elephant tenants to dedicated single-tenant "VIP cells" */`,
          explanation: t("সবচেয়ে বড় গ্রাহককে ছোট শেয়ার্ড সেলে না রেখে আলাদা ডেডিকেটেড সেলে সরালে ছোট গ্রাহকরা সবসময় নিরাপদ থাকে।", "Isolate whale/elephant tenants in dedicated cells once they exceed threshold shares."),
        },
      ],
      advancedDive: {
        heading: t("ক্রস-লিংকড War-Room ও ইন্টারভিউ Probes", "Linked War-Room & Interview Probes"),
        intro: t("এই লেসনের সাথেই প্র্যাকটিস করো আমাদের লাইভ War-Room: **`consistent-hash-hotkey-cascade`** এবং **`lsm-compaction-write-stall`**।", "Follow this lesson with the live War-Room incidents on **hotkey cascades** and **compaction write stalls**."),
        blocks: [
          { title: t("Mid-Level Probe", "Mid-Level Probe"), body: t("“Expand-and-Contract মাইগ্রেশনে কলাম রিনেম করতে কমপক্ষে কয়টি ডিপ্লয় লাগে?” — উত্তর: ৩–৪টি (add → dual-write/backfill → switch reads → drop old)।", "“Walk through a zero-downtime column rename in production.”") },
          { title: t("Senior-Level Probe", "Senior-Level Probe"), body: t("“Exponential backoff-এর সাথে Jitter না দিলে কী ঘটে?” — উত্তর: Thundering herd waves।", "“Why is exponential backoff without jitter unsafe?”") },
          { title: t("Staff / Principal Probe", "Staff / Principal Probe"), body: t("“Multi-Region Active-Active বনাম Cell-Based Active-Passive — কোনটিতে RPO/RTO ও ডেটা কনফ্লিক্ট কীভাবে ম্যানেজ করবে?”", "“How does a cell-based architecture simplify disaster recovery and blast-radius math compared to global active-active?”") },
        ],
        checklist: [
          t("প্রতিটি ডিস্ট্রিবিউটেড কল-চেইনে Idempotency-Key ও জিটাসহ বাউন্ডেড রিট্রাই।", "Idempotency keys and jittered retry budgets on external calls."),
          t("নন-ক্রিটিক্যাল রিকোয়েস্টের জন্য Load Shedding প্রায়োরিটি টায়ার নির্ধারিত।", "Load shedding priority tiers defined before peak events."),
          t("বড় রিরাইটে Big-Bang নয়, Strangler Fig + Expand-and-Contract পরিকল্পনা।", "Incremental Strangler Fig cutover with instant rollback."),
        ],
      },
      practicePrompt: {
        title: t("মিনি চ্যালেঞ্জ: ব্লাস্ট-রেডিয়াস অডিট", "Mini Challenge: Design a Cell Router"),
        prompt: t("১,০০০টি SaaS কোম্পানির জন্য ১০-সেলের একটি আর্কিটেকচার ডিজাইন করো: কোন কী দিয়ে রাউট করবে? একটি বিষাক্ত ‘Elephant’ টেন্যান্ট কীভাবে শনাক্ত ও আলাদা সেলে সরাবে? কোন ৩টি কাজ কখনোই Cell Router-এ করবে না?", "Design a 10-cell SaaS layout for 1,000 tenants: shard key choice, whale-tenant graduation plan, and 3 things strictly forbidden inside the thin Cell Router."),
        hint: t("রাউটিং ম্যাপিং স্ট্যাটিক/ক্যাশড হওয়ার পাশাপাশি কাস্টমার-আইডি হ্যাশিং ও ডেডিকেটেড ওভাররাইড লিস্ট ভাবো।", "Combine an explicit override table for whale tenants with deterministic hashing for small ones."),
        lang: "csharp",
        sampleSolution: `// Cell Router (Thin & Stateless):
// 1. Check tiny static override map (whale tenants -> dedicated cell_vip_1)
// 2. Else deterministic hash(tenantId) % 9 -> cells 0..8
// Forbidden in router: SQL joins, auth password hashing, business rule validation`,
        variationTwists: [
          { title: t("Add Shuffle Layer", "Add Worker Shuffle"), prompt: t("প্রতিটি সেলের ভেতরে থাকা ৮টি রিপোর্ট-জেনারেটর ওয়ার্কারে `k=2` Shuffle Sharding যুক্ত করো।", "Layer `C(8,2)` shuffle sharding inside each cell's report-worker pool.") },
          { title: t("Live Cell Evacuation", "Drain 1 Cell"), prompt: t("১টি ডেটাসেন্টার ডাউন হলে ওই সেলের গ্রাহকদের কীভাবে জিরো-ডেটা-লস ছাড়া সরাবে?", "Describe draining traffic cleanly when an AZ or cell degrades.") },
        ],
      },
      nextBridge: {
        text: t("এবার Principal লেভেলে দেখো কীভাবে FinOps ইউনিট ইকোনমিকস, Blameless Postmortem ও ২০২৭ AI Gateway দিয়ে সিস্টেমকে টেকসই রাখা যায়।", "Next, step into Principal territory: FinOps unit economics, blameless postmortems, and 2027 AI-native gateways."),
        nextSlug: "sysdesign-finops-postmortems-ai-2027",
        nextTitle: t("FinOps, SRE & AI Systems", "FinOps, SRE & AI Systems"),
      },
    },
  },

  // 4. L8-L9+: FinOps, Blameless Postmortems & 2027 AI-Native Systems
  {
    slug: "sysdesign-finops-postmortems-ai-2027",
    stageId: 5,
    order: 643,
    codeMode: "tri-lang",
    title: t(
      "FinOps, Cost-Aware Design, Blameless Postmortems ও ২০২৭ AI-Native সিস্টেম ডিজাইন",
      "FinOps, Cost-Aware Design, Blameless Postmortems & 2027 AI-Native Systems",
    ),
    shortTitle: t("FinOps, SRE & AI Systems", "FinOps, SRE & AI Systems"),
    summary: t(
      "Principal ইঞ্জিনিয়ার শুধু P99 দেখেন না — **ডলার/মিলিয়ন রিকোয়েস্ট, Cross-AZ Egress ট্র্যাপ, Blameless Postmortem কালচার এবং LLM Gateway / Semantic Cache / Token Budget** একসাথে ডিজাইন করেন!",
      "Principal engineers balance latency, reliability, AND unit economics. Master FinOps cost-aware design (cross-AZ egress, NAT traps), Google SRE blameless postmortems, and 2027 AI-native architectures (LLM gateways, semantic caching, token budgets).",
    ),
    readMinutes: 26,
    difficulty: "Advanced",
    prerequisites: ["sysdesign-cases-uber-youtube-notify-booking", "arch-strangler-cells-shuffle-sharding"],
    whyItMatters: t(
      "অনেক সিস্টেম টেকনিক্যালি ‘চলছে’ কিন্তু প্রতি মাসে ক্লাউড ও LLM টোকেন বিলে কোম্পানির মার্জিন খেয়ে ফেলছে! ২০২৭-এ Staff/Principal ইন্টারভিউয়ে *‘এই ডিজাইনটার মাসিক খরচ কত এবং কীভাবে ৪০% কমাবে?’* — এটাই সবচেয়ে বড় ডিফারেনশিয়েটর।",
      "Architectures that pass latency SLOs can still bankrupt unit economics via hidden cross-AZ egress, NAT gateways, or unbounded LLM tokens. Principal design treats dollars-per-request as a first-class SLO.",
    ),
    mentalModel: {
      heading: t("ইউনিট ইকোনমিকস + শেখার সংস্কৃতি + ২০২৭ AI আর্কিটেকচার", "Unit Economics, Learning Loops & AI-Native Design"),
      paragraphs: [
        t(
          "**FinOps / Cost-Aware Architecture (`$/1M requests`):** ক্লাউডের সবচেয়ে বড় লুকানো খরচ প্রায়ই CPU নয় — বরং **Cross-AZ Data Transfer**, **NAT Gateway** (S3/DynamoDB তে VPC Endpoint না দিলে!), **Noisy Debug Logs** (Observability বিল!), এবং **Hot Storage-এ বছরের পর বছর কোল্ড ডেটা রাখা**। `Shift FinOps Left` — ডিজাইন ডকেই খরচ এস্টিমেট করো!",
          "**FinOps (`$/1M requests`):** Surprise cloud bills rarely come from raw compute — the usual culprits are **cross-AZ egress**, **NAT gateway fees** (missing VPC endpoints to S3), **high-cardinality logs/metrics**, and **un-tiered hot storage**. Shift FinOps left into every ADR and design doc.",
        ),
        t(
          "**Google SRE Blameless Postmortems:** আউটেজের পর *‘কে ভুল করেছে?’* না জিজ্ঞেস করে জিজ্ঞেস করো: *‘কোন সিস্টেম, ডিফল্ট কনফিগ বা মিসিং গার্ডরেইল একজন অভিজ্ঞ ইঞ্জিনিয়ারের জন্য ভুল করাটা সহজ করে দিয়েছিল?’* মানুষের ওপর দোষ চাপালে মানুষ সত্য লুকাবে; সিস্টেম বদলালে পুরো কোম্পানি শক্তিশালী হবে!",
          "**Blameless Postmortems (Google SRE):** Human error is a **symptom, never a root cause**. Ask what tooling, missing guardrail, or ambiguous UI made the failure easy to trigger — then attach owners & deadlines to concrete preventive action items.",
        ),
        t(
          "**2027 AI-Native System Design (LLM Gateway + Token Economics):** সাধারণ REST API-তে প্রতিটি রিকোয়েস্টের খরচ প্রায় সমান ($0.0001), কিন্তু LLM কলে ইনপুট/আউটপুট টোকেনের কারণে ১টি প্রম্পট **১,০০০× বেশি দামি** ও ধীর (`TTFT` + `Tokens/sec`) হতে পারে! তাই দরকার: (1) **AI Gateway** (fallback মডেল রাউটিং, prompt injection guard), (2) **Model Tiering** (সহজ ক্লাসিফিকেশনে ছোট/সস্তা মডেল, জটিল রিজনিংয়ে বড় মডেল), (3) **Token Rate Limiter** (Req/min নয়, Tokens/min + ডলার বাজেট!), ও (4) **Semantic Cache**।",
          "**2027 AI-Native Architecture:** Unlike uniform REST calls, LLM calls vary **1,000×** in latency (`TTFT`) and token cost. Modern systems require an **AI Gateway** (multi-provider fallbacks + security), **Model Routing** (cheap small model first, escalate selectively), **Token/Cost Rate Limiting**, and **Semantic/Prompt Caching**.",
        ),
        t(
          "**AI Evaluation & Guardrails:** সাধারণ API-তে ইউনিট টেস্টে `assert eq(2, 2)` চলে; AI সিস্টেমে আউটপুট নন-ডেটারমিনিস্টিক — তাই **Offline Golden Eval Sets**, **Online Feedback/Hallucination Monitoring**, এবং **Strict Read/Write Tool Budgets** (excessive agency রোধে) অপরিহার্য!",
          "**Eval-Driven Reliability:** Nondeterministic AI responses cannot rely only on exact-string unit tests. Combine golden offline eval datasets, automated PII/injection filters, streaming SSE responses, and strict tool-call budgets in production.",
        ),
      ],
      analogy: t(
        "একটি রেস্তোরাঁয় সব অর্ডারেই যদি সবচেয়ে দামি ৫-স্টার শেফ নিজে পানি ও চা বানান (every task → frontier LLM!), এবং প্রতিটি গ্লাস আলাদা ট্রাকে করে অন্য শহর থেকে আনা হয় (cross-AZ egress!), তবে কাস্টমার খুশি থাকলেও রেস্তোরাঁ ২ মাসেই দেউলিয়া হয়ে যাবে!",
        "Sending your most expensive Michelin chef to pour tap water (using frontier models for trivial routing) and trucking every cup across bridges (cross-AZ egress) gives great UX right up until bankruptcy.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি টিম AWS-এ API থেকে প্রতিদিন ১০০ TB ডেটা **S3**-তে আপলোড করছিল। তাদের ক্লাউড বিল হঠাৎ মাসে \$৪০,০০০ বেড়ে গেল — অথচ S3 স্টোরেজ ও EC2 খরচ প্রায় একই আছে! কোথায় চুপিসারে এই বিল জমছিল?",
        "A team sends 100 TB/day from private EC2/K8s pods to S3. Monthly AWS bill jumps by \$40,000, yet EC2 and S3 storage costs barely changed. What silent cost trap fired?",
      ),
      answer: t(
        "**NAT Gateway Data Processing Fee!** প্রাইভেট সাবনেট থেকে **S3 Gateway VPC Endpoint** না থাকায় সব ১০০ TB ট্রাফিক পেইড NAT Gateway দিয়ে ঘুরে যাচ্ছিল (`~\$0.045/GB`)! একটি ফ্রি S3 Gateway VPC Endpoint যোগ করলেই এই বিল রাতারাতি **প্রায় শূন্য** হয়ে যায়!",
        "**Missing S3 Gateway VPC Endpoint!** Private pods routed 100 TB/day straight through a paid NAT Gateway (`~\$0.045/GB` processing!). Attaching a free S3 Gateway VPC Endpoint eliminates that tax overnight.",
      ),
    },
    visualizerId: "geo-prob-scale",
    visualizerIntro: t(
      "হাই-স্কেল সিস্টেমে মেমোরি/স্টোরেজ/প্রবাবিলিস্টিক ডেটা স্ট্রাকচার কীভাবে রিসোর্স ও ক্লাউড খরচ নাটকীয়ভাবে কমায় তা যাচাই করো।",
      "Explore how probabilistic structures and smart sizing cut memory, bandwidth, and storage bills drastically.",
    ),
    codeExample: {
      title: t("LLM Token Budget & Model-Tier Router — C / Rust / C#", "AI Token-Cost Budget & Tiered Router — C / Rust / C#"),
      description: t(
        "Req/sec নয়, বরং **Token/Dollar Budget** ও **Small → Large Model Routing** দিয়ে কীভাবে ৭০–৮৫% AI খরচ কমানো যায়।",
        "Route simple intents to a cheap fast model and enforce per-tenant dollar budgets instead of naive request counts.",
      ),
      c: {
        code: `#include <stdio.h>

typedef struct { double spent_usd; double daily_limit_usd; } Budget;

static const char *route_model(Budget *b, int complexity, int tokens) {
    if (b->spent_usd >= b->daily_limit_usd) return "BLOCK_429_BUDGET";
    if (complexity <= 1) {
        b->spent_usd += tokens * 0.0000002; /* small fast model */
        return "small-fast-model";
    }
    b->spent_usd += tokens * 0.0000050;     /* 25x pricier frontier model */
    return "frontier-reasoning-model";
}

int main(void) {
    Budget b = {0.0, 1.0};
    printf("FAQ -> %s (spent=%.6f)\\n", route_model(&b, 0, 1000), b.spent_usd);
    printf("Code -> %s (spent=%.6f)\\n", route_model(&b, 3, 4000), b.spent_usd);
    return 0;
}`,
        note: t("প্রোডাকশনে `Prompt Caching` ও `Semantic Cache` যুক্ত করলে রিপিটেড প্রম্পটের খরচ আরও ৫০–৮০% কমে!", "Pair tiered routing with prompt caching and hard per-tenant spend caps."),
        runCmd: "gcc -O2 -Wall llm_router.c -o llm_router && ./llm_router",
      },
      rust: {
        code: `struct Budget { spent_micro_usd: u64, limit_micro_usd: u64 }

impl Budget {
    fn route(&mut self, complex: bool, tokens: u64) -> &'static str {
        if self.spent_micro_usd >= self.limit_micro_usd { return "429_BUDGET_EXCEEDED"; }
        let (model, rate_per_1k) = if complex { ("frontier", 5000) } else { ("small", 200) };
        self.spent_micro_usd += (tokens * rate_per_1k) / 1000;
        model
    }
}

fn main() {
    let mut b = Budget { spent_micro_usd: 0, limit_micro_usd: 50_000 };
    println!("{} ({}u$)", b.route(false, 1200), b.spent_micro_usd);
    println!("{} ({}u$)", b.route(true, 4000), b.spent_micro_usd);
}`,
        note: t("ইন্টিজার মাইক্রো-ডলার হিসাব করলে ফ্লোটিং-পয়েন্ট রাউন্ডিং বাগও এড়ানো যায়।", "Use integer micro-dollars for billing/budget enforcement to avoid float drift."),
        runCmd: "rustc llm_router.rs && ./llm_router",
      },
      csharp: {
        code: `long spentMicro = 0, limitMicro = 50_000;
string Route(bool complex, long tokens)
{
    if (spentMicro >= limitMicro) return "429_BUDGET_EXCEEDED";
    long ratePer1k = complex ? 5000 : 200; // 25x cost difference!
    spentMicro += (tokens * ratePer1k) / 1000;
    return complex ? "frontier" : "small";
}
Console.WriteLine($"{Route(false, 1200)} spent={spentMicro}u$");
Console.WriteLine($"{Route(true, 4000)} spent={spentMicro}u$");`,
        note: t("AI Gateway-তে সবসময় **hard timeout + fallback provider + cost circuit breaker** রাখো।", "Always enforce strict max_tokens, hard timeouts, and spend breakers at the AI gateway."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("Cross-AZ ও NAT ট্যাক্স", "Spot Hidden Cloud Taxes"), detail: t("VPC Gateway Endpoints, AZ-aware routing এবং লগ স্যাম্পলিং দিয়ে সহজেই ৩০–৬০% বিল কমে।", "Cross-AZ egress, NAT gateways, and high-cardinality logs often rival compute spend.") },
      { title: t("Unit Economics (`$/1M req`)", "Design Around Unit Economics"), detail: t("শুধু মোট বিল নয় — প্রতি অর্ডার/১M রিকোয়েস্টের খরচ ট্র্যাক করো যাতে স্কেল করলেও মার্জিন ঠিক থাকে।", "Track cost per business transaction so growth improves margins instead of burning cash.") },
      { title: t("Blameless Postmortem", "Fix Systems, Never Blame Humans"), detail: t("মানুষ ভুল করবেই — সিস্টেমে কনফ্লিক্টিং কমান্ড ও গার্ডরেইল-বিহীন ডিপ্লয়মেন্ট বদলাও।", "Actionable postmortems remove systemic traps instead of punishing the engineer on call.") },
      { title: t("2027 AI Gateway", "Budget Tokens, Not Just QPS"), detail: t("Model routing, prompt/semantic caching ও token rate limiting ছাড়া AI স্কেল নিরাপদ নয়।", "Pair multi-model fallbacks with prompt caching, eval suites, and per-tenant spend limits.") },
    ],
    tradeoffColumns: ["Cost / Reliability Lever", "Upside", "Hidden Risk / Trade-off"],
    tradeoffs: [
      { label: t("Single-AZ vs Multi-AZ", "Single-AZ vs Multi-AZ"), c: t("Zero cross-AZ egress cost", "Cheapest transfer"), rust: t("AZ outage = total downtime", "Low HA"), csharp: t("Use AZ-preferred routing to keep HA + low egress", "AZ-local routing gives HA with far less egress") },
      { label: t("Log Sampling (10% Info)", "Log / Trace Sampling"), c: t("Massive observability savings", "60-80% bill drop"), rust: t("Misses rare non-error traces", "Keep 100% errors + slow tail"), csharp: t("Tail-based sampling keeps 100% errors & P99!", "Tail-based sampling preserves every failure") },
      { label: t("Frontier vs Small LLM", "Tiered LLM Routing"), c: t("10-25x lower token cost + faster TTFT", "Huge cost/latency win"), rust: t("Weak router hurts answer quality", "Requires golden eval suite"), csharp: t("Small model + confidence escalation + evals", "Escalate low-confidence prompts automatically") },
    ],
    quiz: [
      {
        id: "sd-flg-fin-q1",
        question: t("একটি প্রাইভেট Kubernetes ক্লাস্টার থেকে S3-তে প্রতিদিন ৮০ TB ডেটা যাওয়ার ফলে বিল আকাশছোঁয়া। কোনো ফিচার না কমিয়ে সবচেয়ে দ্রুত ফিক্স কী?", "Private K8s pods push 80 TB/day to S3 and trigger massive AWS bills. Fastest zero-feature-loss fix?"),
        options: [
          t("ফ্রি S3 Gateway VPC Endpoint যুক্ত করো যাতে ট্রাফিক পেইড NAT Gateway এড়িয়ে যায়", "Attach a free S3 Gateway VPC Endpoint to bypass paid NAT Gateway processing"),
          t("S3-র বদলে সব ফাইল Redis RAM-এ রাখো", "Move all 80 TB into Redis memory"),
          t("সকল সার্ভিসকে সিঙ্গেল পডে নামিয়ে আনো", "Shrink the entire cluster to 1 pod"),
        ],
        correctIndex: 0,
        explanation: t("NAT Gateway প্রতি GB ট্রাফিকে অতিরিক্ত প্রসেসিং ফি নেয়; Gateway VPC Endpoint সরাসরি AWS ব্যাকবোনে ফ্রি রুট দেয়।", "VPC Gateway Endpoints remove NAT Gateway per-GB tolls completely for S3 and DynamoDB traffic."),
      },
      {
        id: "sd-flg-fin-q2",
        question: t("Google SRE নীতিতে একটি Blameless Postmortem-এ কোন বাক্যটি একটি **বড় রেড ফ্ল্যাগ**?", "In a Google SRE blameless postmortem, which statement is a red flag?"),
        options: [
          t("“Root Cause: অন-কল ইঞ্জিনিয়ার ভুল ক্লিক করেছে। Action: তাকে আরও সতর্ক হতে হবে।”", "“Root cause: operator clicked wrong button. Action: remind staff to be more careful.”"),
          t("“প্রোডাকশন ও স্টেজিং কনসোল দেখতে হুবহু এক ছিল এবং কোনো কনফার্মেশন গেট ছিল না।”", "“Prod and staging consoles looked identical with no destructive-action safeguard.”"),
          t("“ডিপ্লয়মেন্ট পাইপলাইনে অটো-ক্যানারি রোলব্যাক অনুপস্থিত ছিল।”", "“Automated canary rollback was missing from the deploy pipeline.”"),
        ],
        correctIndex: 0,
        explanation: t("‘আরও সতর্ক হওয়া’ কোনো অ্যাকশন আইটেম নয়! সিস্টেমে এমন গার্ডরেইল বসাও যেন ক্লান্ত ইঞ্জিনিয়ারও ভুল করে প্রোডাকশন ভাঙতে না পারেন।", "‘Be more careful’ fixes nothing; fix UI ambiguity, automation, and guardrails instead."),
      },
      {
        id: "sd-flg-fin-q3",
        question: t("সাধারণ HTTP API-এর মতো `100 req/min` রেট লিমিট দিয়ে একটি LLM চ্যাটবট প্রটেক্ট করা হলে কোন আক্রমণ/খরচ বিস্ফোরণ ঘটতে পারে?", "Protecting an LLM endpoint purely with `100 req/min` ignores which asymmetric risk?"),
        options: [
          t("১টি রিকোয়েস্টেই ১ লক্ষ টোকেন পাঠিয়ে খরচ ও GPU সময় সাধারণ কলের চেয়ে ১,০০০× বাড়িয়ে দেওয়া!", "One single request stuffing 100k tokens burns 1,000× the GPU cost and latency of a normal prompt"),
          t("TLS হ্যান্ডশেক বন্ধ হয়ে যাবে", "TLS handshakes stop working"),
          t("DNS ক্যাশ মুছে যাবে", "DNS TTL resets to zero"),
        ],
        correctIndex: 0,
        explanation: t("AI API-তে `max_tokens`, **Tokens-Per-Minute (TPM)** ও **Per-Tenant Dollar Budget** বাধ্যতামূলক!", "LLM endpoints need token-aware rate limits, hard input/output caps, and spend breakers."),
      },
      {
        id: "sd-flg-fin-q4",
        question: t("Observability (লগ/ট্রেস) বিল কমানোর সময় কোনটি সবচেয়ে বুদ্ধিমানের কৌশল যাতে আসল বাগ ডিবাগিং ক্ষতিগ্রস্ত না হয়?", "Best way to cut soaring OpenTelemetry/log bills without losing outage debugging power?"),
        options: [
          t("Tail-Based Sampling: সব `200 OK` ফাস্ট ট্রেসের ৫–১০% রাখো, কিন্তু ১০০% এরর ও P99 স্লো ট্রেস সংরক্ষণ করো", "Tail-based sampling: keep 5-10% of fast 200 OK traces, but retain 100% of errors and P99 outliers"),
          t("সব এরর লগ সম্পূর্ণ বন্ধ করে দাও", "Disable all error logging in production"),
          t("সকল ট্রেসে হাই-কার্ডিনালিটি `user_id` ও `request_id` মেট্রিক লেবেল হিসেবে রাখো", "Add `user_id` as a Prometheus metric label"),
        ],
        correctIndex: 0,
        explanation: t("ভলিউমের ৯৯%-ই সফল সাধারণ রিকোয়েস্ট; Tail-based sampling খরচ ৭০–৯০% কমিয়ে সব গুরুত্বপূর্ণ ফেইলিউর ধরে রাখে!", "Keep 100% of failure/high-latency traces while heavily sampling routine successes."),
      },
      {
        id: "sd-flg-fin-q5",
        question: t("RAG/LLM সিস্টেমে একই ধরনের সাধারণ প্রশ্ন (‘রিফান্ড পলিসি কী?’) দিনে ৫০,০০০ বার আসে। ল্যাটেন্সি ও খরচ কমাতে সেরা ডিজাইন প্যাটার্ন?", "Users ask semantically identical FAQ queries 50,000 times/day against your LLM. Best latency + cost defense?"),
        options: [
          t("Semantic / Exact Cache + Prompt Caching (মডেল কল করার আগেই উত্তর দাও)", "Semantic/exact response cache + provider prompt caching before invoking the LLM"),
          t("প্রতিবার বড় মডেলকে পুরো PDF ডকুমেন্ট নতুন করে পাঠানো", "Send the full PDF raw to the largest model every request"),
          t("ইউজারকে ৪৫ সেকেন্ড অপেক্ষা করতে বলা", "Make users wait 45s per FAQ"),
        ],
        correctIndex: 0,
        explanation: t("মডেল ইনফারেন্সের আগেই ক্যাশ হিট হলে ল্যাটেন্সি `2s → 15ms` এবং টোকেন খরচ প্রায় শূন্য!", "Caching common queries turns multi-second expensive generations into millisecond lookups."),
      },
    ],
    furtherReading: [
      { title: "Google SRE Book — Postmortem Culture", author: "Google SRE", section: t("Blameless Postmortems (Ch. 15)", "Blameless Postmortems (Ch. 15)"), isFree: true, url: "https://sre.google/sre-book/postmortem-culture/" },
      { title: "FinOps Framework — Cloud Cost Optimization", author: "FinOps Foundation", section: t("Unit Economics & Shifting Left", "Unit Economics & Shifting Left"), isFree: true, url: "https://www.finops.org/framework/" },
      { title: "Stripe Engineering: Idempotency & Cost Safety", author: "Stripe", section: t("Designing Robust APIs", "Designing Robust APIs"), isFree: true, url: "https://stripe.com/blog/idempotency" },
      { title: "AlgoMaster: System Design Roadmap", author: "Ashish Pratap Singh", section: t("Production Trade-offs", "Production Trade-offs"), isFree: true, url: "https://algomaster.io/" },
    ],
    deepChapter: {
      primer: {
        title: t("প্রি-ফ্লাইট: খরচ ও নির্ভরযোগ্যতার ভাষা", "Pre-Flight: Economics & AI Metrics"),
        intro: t("Principal ডিজাইনে P99-এর পাশেই এই ৩টি মেট্রিক বসানো থাকে:", "Track these alongside latency and availability:"),
        terms: [
          { term: "Unit Economics", meaning: t("একটি নির্দিষ্ট ব্যবসায়িক এককের (১M API কল, ১ অর্ডার, ১ AI চ্যাট) গড় ক্লাউড ও টোকেন খরচ।", "Marginal cloud/LLM cost per unit of business value delivered.") },
          { term: "TTFT (Time To First Token)", meaning: t("LLM প্রম্পট পাঠানোর পর প্রথম শব্দটি স্ক্রিনে দেখাতে যত মিলিসেকেন্ড লাগে — ইউজারের কাছে এটাই ‘স্পিড’!", "Perceived responsiveness of streaming AI endpoints.") },
          { term: "Tail-Based Sampling", meaning: t("রিকোয়েস্ট শেষ হওয়ার পর সিদ্ধান্ত নেওয়া যে ট্রেসটি রাখব কি না (এরর/স্লো → ১০০% রাখো)।", "Deciding trace retention after completion so every error and P99 outlier survives cost trimming.") },
        ],
      },
      naiveExample: {
        heading: t("সাধারণ ভুল: Prometheus-এ `user_id` লেবেল ও আনবাউন্ডেড LLM কল", "Naive Mistake: Metric Cardinality Bomb + Open LLM Endpoint"),
        intro: t("মেট্রিক ট্যাগে ইউনিক `user_id` দিলে ১ মিলিয়ন টাইম-সিরিজ জমে মনিটরিং বিল বিস্ফোরিত হয় — এবং টোকেন ক্যাপ ছাড়া LLM প্রম্পটে ওয়ালেট খালি!", "Unbounded metric labels crash TSDB bills just like uncapped prompts drain AI budgets."),
        lang: "rust",
        code: `// Bad 1: metrics.counter("http_req", &[("user_id", user_id), ("request_id", req_id)]);
// Bad 2: llm.complete(user_raw_prompt, /* max_tokens: None, budget: None */).await?;`,
        output: `TSDB memory OOM + Observability bill 8x + $12,000 overnight LLM runaway bill!`,
        whyItFailed: [
          t("Metric লেবেলে কেবল সীমিত সেট (`route`, `status_class`, `region`) রাখো — ইউজার আইডি শুধু ট্রেস/লগে!", "High-cardinality IDs belong in structured logs/traces, never metric labels."),
          t("AI গেটওয়ে ছাড়া সরাসরি প্রোভাইডার কল করলে কোনো বাজেট, ফলব্যাক বা প্রম্পট ইনজেকশন গার্ড থাকে না।", "Route all LLM traffic through one budgeted, observable AI gateway."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: ডিজাইন ডকে ৩ লাইনের Cost Estimate", "Step 1: Add a 3-Line Cost Section to Every Design"),
          explain: t("Compute + Storage + Network Egress (বিশেষ করে Cross-AZ ও NAT) + AI Tokens/mo হিসাব করো।", "Estimate compute, storage, egress/NAT, and token costs before writing code."),
          lang: "c",
          code: `/* Monthly Est:
 * 1) Compute: 6 c7g.xlarge   ~= $600
 * 2) Cross-AZ + NAT (if unfixed) ~= $4,200  <-- FIX WITH VPC ENDPOINT!
 * 3) LLM tokens (without cache)  ~= $9,500  <-- FIX WITH TIERED ROUTING! */`,
          output: `Top 2 hidden costs caught BEFORE launch`,
          breakdown: [
            t("প্রায়শই আসল সেভিংস আসে আর্কিটেকচার পরিবর্তনে, ছোট সার্ভার ডাউনগ্রেড করে নয়।", "Architectural egress/cache fixes beat micro-optimizing CPU by orders of magnitude."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: Postmortem Action Item টেমপ্লেট", "Step 2: Write Enforceable Postmortem Actions"),
          explain: t("প্রতিটি অ্যাকশন আইটেমের জন্য ৩টি জিনিস বাধ্যতামূলক: `System Change`, `Owner`, `Due Date`।", "Tie every contributing factor to a concrete engineering change with owner and date."),
          lang: "csharp",
          code: `// Action Item (Good):
// [P0] Add S3 Gateway VPC Endpoint via Terraform + CI policy check | Owner: Platform | Due: +7d
// Action Item (Bad):
// [P2] Remind devs to watch AWS billing dashboard sometimes.`,
          output: `Outage permanently lowers probability of recurrence`,
          breakdown: [
            t("প্রোডাকশন আউটেজের দাম দিয়ে তুমি শিক্ষা কিনেছ — অ্যাকশন আইটেম ছাড়া সেই শিক্ষা নষ্ট!", "An outage is tuition already paid — follow through on systemic fixes."),
          ],
        },
      ],
      traps: [
        {
          title: t("Trap 1: Cross-AZ Chatty Microservices", "Hidden Cross-AZ Transfer Shock"),
          severity: "perf",
          lang: "csharp",
          incorrectCode: `// Service A in us-east-1a calls Redis/Kafka/Service B randomly across 1a/1b/1c
// 20 internal fan-out calls per request x 5000 RPS = huge $0.01/GB each-way bill!`,
          errorOutput: `Cloud networking bill exceeds EC2 compute cost by 3x!`,
          correctCode: `// Enable AZ-aware routing / topology hints so pods prefer local-AZ replicas`,
          explanation: t("একই রিজিয়নের ভেতর ক্রস-AZ ডেটা ট্রান্সফার ফ্রিতে হয় না। লোকাল-AZ প্রিফারেন্স HA রেখেই খরচ কমায়।", "Use topology-aware routing to keep chatty traffic inside the same AZ whenever healthy."),
        },
        {
          title: t("Trap 2: Silent AI Cost Blowup (Retry on 429/Timeout)", "Retrying Expensive Streaming LLM Calls"),
          severity: "crash",
          lang: "rust",
          incorrectCode: `// Provider times out after generating 3,500 tokens -> retry loop runs 4x!
retry(4, || llm.generate(huge_prompt)).await?;`,
          errorOutput: `Billed 4x for full generations + worst P99 stalls for users!`,
          correctCode: `// Hedge/fallback to cheaper fast model, cancel orphaned stream, cap per-request USD`,
          explanation: t("LLM কল সাধারণ GET নয় — প্রতিটি রিট্রাই সরাসরি ডলার খরচ করে ও GPU কিউ জ্যাম করে।", "Use fallback providers, strict timeouts, and cancel aborted streams immediately."),
        },
        {
          title: t("Trap 3: Blame-Driven Silence", "Blame Culture Causing Hidden Incidents"),
          severity: "security",
          lang: "c",
          incorrectCode: `/* Policy: "Whoever broke prod gets reprimanded in the all-hands meeting" */
/* Result: engineers hide small bugs until they become catastrophic outages! */`,
          errorOutput: `Mean Time To Detect (MTTD) triples; senior engineers quit.`,
          correctCode: `/* Google SRE Blameless Postmortem: share incidents transparently to harden systems */`,
          explanation: t("ভয় দেখালে বাগ কমে না — কেবল বাগ লুকানো হয় এবং MTTR বেড়ে যায়।", "Psychological safety is a hard technical prerequisite for fast incident recovery."),
        },
      ],
      advancedDive: {
        heading: t("ক্রস-লিংকড ADR Lab ও Principal ইন্টারভিউ Probes", "Linked ADR Lab & Principal Probes"),
        intro: t("এই লেসনের সাথেই প্র্যাকটিস করো আমাদের লাইভ ADR Lab: **`adr-enterprise-ai-gateway-security`** এবং **`adr-payment-ledger-isolation`**।", "Continue with the live ADR Lab **`adr-enterprise-ai-gateway-security`** to balance safety, latency, and token cost."),
        blocks: [
          { title: t("Senior-Level Probe", "Senior-Level Probe"), body: t("“মাসিক AWS বিল হঠাৎ দ্বিগুণ হলে কোন ৩টি জিনিস প্রথমেই অডিট করবে?” — উত্তর: Cross-AZ/NAT egress, Observability/log volume, এবং idle/un-tiered storage।", "“Cloud bill doubled with flat traffic — first 3 suspects?”") },
          { title: t("Staff-Level Probe", "Staff-Level Probe"), body: t("“একটি RAG চ্যাটবটের খরচ ৭০% কমাতে হবে কিন্তু কোয়ালিটি কমতে দেওয়া যাবে না — কীভাবে করবে?” — উত্তর: Semantic cache, prompt caching, small-model routing + golden eval suite।", "“Cut RAG LLM spend by 70% without hurting accuracy — how?”") },
          { title: t("Principal-Level Probe", "Principal-Level Probe"), body: t("“একটি বড় পেমেন্ট আউটেজের পর CFO ‘একজনকে চাকরিচ্যুত করা হোক’ বললে তুমি কীভাবে Blameless Postmortem ও সিস্টেম গার্ডরেইল ডিফেন্ড করবে?”", "“Defend blameless postmortem culture to an executive demanding accountability after an outage.”") },
        ],
        checklist: [
          t("প্রতিটি নতুন ডিজাইন ডকে `$/1M req` ও Cross-AZ/NAT/Storage চেক আছে।", "Explicit monthly cost drivers & egress check included."),
          t("লগ/ট্রেসে হাই-কার্ডিনালিটি লেবেল নেই ও Tail-based sampling সক্রিয়।", "Observability stays affordable without losing error traces."),
          t("AI ফিচারে Token Rate Limit, Fallback Router, Cache ও Golden Eval আছে।", "AI gateway enforces spend caps, caching, and offline evals."),
        ],
      },
      practicePrompt: {
        title: t("মিনি চ্যালেঞ্জ: FinOps + AI Cost Cut Audit", "Mini Challenge: Halve an AI Support Bot's Bill"),
        prompt: t("একটি AI কাস্টমার সাপোর্ট বট মাসে \$২৫,০০০ খরচ করছে (`100K chats/day`, সব প্রম্পট frontier মডেলে যাচ্ছে, ৬০% প্রশ্ন সাধারণ FAQ, কোনো ক্যাশ নেই)। একটি ৫-লাইনের **Cost + Reliability Plan** লিখো যা খরচকে <\$৫,০০০-এ নামাবে।", "An AI support bot costs \$25k/mo (100K chats/day, 60% FAQs, every prompt hits a frontier model, zero caching). Draft a 5-line plan bringing monthly spend under \$5k while improving TTFT."),
        hint: t("আগেই ৬০% FAQ আলাদা করো, তারপর ছোট মডেল রাউটার + প্রম্পট ক্যাশ + হার্ড `max_tokens` ভাবো।", "Deflect repeated FAQs before any model call, then tier model selection."),
        lang: "csharp",
        sampleSolution: `// 1. Exact/Semantic FAQ Cache -> deflects ~55% of calls (0 token cost, ~15ms)
// 2. Small-model router handles 75% of remaining queries at 1/20th price
// 3. Provider prompt caching cuts repeated system/policy tokens by 80%
// 4. Hard max_tokens + TPM budget + golden eval suite guard quality & runaway bills`,
        variationTwists: [
          { title: t("Add Postmortem", "Write Postmortem Rule"), prompt: t("রাতে ১টি বাগি রিট্রাই লুপে $8,000 বিল পুড়ে গেলে তুমি কোন ২টি অটোমেটেড গার্ডরেইল বসাবে?", "Add 2 automated safeguards after a runaway retry burned $8k overnight.") },
          { title: t("Add Prompt Injection Defense", "Cross-Link Security"), prompt: t("AI গেটওয়েতে PII লিকেজ ও Prompt Injection ঠেকাতে কোন লেয়ারে ফিল্টার বসাবে?", "Where inside the gateway do PII redaction and injection guards run?") },
        ],
      },
      nextBridge: {
        text: t("এবার আসল কেস স্টাডি ও আমাদের Live War-Room / ADR Labs দিয়ে তোমার Systems Thinking → Architecture → Design দক্ষতা হাতে-কলমে যাচাই করো!", "Apply everything across real case studies and our live War-Room and ADR Labs!"),
        nextSlug: "sysdesign-cases-uber-youtube-notify-booking",
        nextTitle: t("Case Studies: 4 Designs", "4 Real-World Case Studies"),
      },
    },
  },
];
