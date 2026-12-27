import type { BiText, LessonData } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

export const DDD_SIMPLICITY_LESSONS: LessonData[] = [
  // =========================================================================
  // LESSON 701: code-simplicity-design-laws
  // =========================================================================
  {
    slug: "code-simplicity-design-laws",
    stageId: 6,
    order: 701,
    codeMode: "tri-lang",
    title: t(
      "Code Simplicity-র চিরন্তন সূত্র: Design Equation, Three Flaws, DRY ও Incremental Design",
      "The Eternal Laws of Code Simplicity: Design Equation, Three Flaws, DRY & Incremental Design",
    ),
    shortTitle: t("Code Simplicity ও Design Laws", "Code Simplicity & Design Laws"),
    summary: t(
      "সফটওয়্যার ডিজাইন কোনো শিল্পীর খামখেয়ালি নয় — Max Kanat-Alexander দেখিয়েছেন এর পেছনে আছে স্পষ্ট বৈজ্ঞানিক সূত্র! এই অধ্যায়ে শিখবে সফটওয়্যারের একমাত্র উদ্দেশ্য, **Equation of Software Design** (`D = (V_n + V_f) / (E_i + E_m)` → `V_f / E_m`), পরিবর্তনের বিরুদ্ধে করা **তিনটি মারাত্মক ভুল (Three Flaws)**, **Incremental Development & Design**, প্রমাণ ছাড়া ফিক্স না করা, **DRY**, আপেক্ষিক সরলতা (*Stupid, Dumb Simple*) এবং **Law of Testing**।",
      "Software design isn't guesswork—Max Kanat-Alexander frames it as a concrete engineering science. Master the **Purpose of Software**, the **Equation of Software Design** (`D = (V_n + V_f) / (E_i + E_m)` reducing to `V_f / E_m`), the **Three Flaws** of handling change, **Incremental Development & Design**, evidence-first debugging (avoiding premature optimization), **DRY**, relative simplicity, readability, complexity traps, and the **Law of Testing**.",
    ),
    readMinutes: 26,
    difficulty: "Intermediate",
    prerequisites: ["system-thinking-tradeoffs"],
    whyItMatters: t(
      "বেশিরভাগ সফটওয়্যার প্রজেক্ট অ্যালগরিদম না পারার কারণে মরে না — মরে এমন জটিলতা আর ওভার-ইঞ্জিনিয়ারিংয়ের চাপে যেখানে একটি ছোট বাগ ফিক্স করতেও তিন দিন লাগে! `D = (V_n + V_f) / (E_i + E_m)` সূত্রটি একবার মাথায় বসে গেলে তুমি প্রতিদিনই বুঝতে পারবে কোন অ্যাবস্ট্রাকশনটা সত্যিই ভবিষ্যতের মেইনটেন্যান্স কমাবে আর কোনটা শুধু 'স্মার্ট দেখানোর' অপ্রয়োজনীয় বোঝা।",
      "Most real-world codebases don't die from hard algorithms—they drown in accidental complexity where a one-line fix takes three days. Once `D = (V_n + V_f) / (E_i + E_m)` becomes second nature, you'll instantly distinguish abstractions that slash future maintenance from clever overengineering that quietly rots.",
    ),
    mentalModel: {
      heading: t(
        "সফটওয়্যার ডিজাইনের আসল হিসাব: আজকের কোডিং সময় নয়, আগামীর মেইনটেন্যান্স খরচ!",
        "The Real Design Math: Tomorrow's Maintenance Effort Dwarfs Today's Coding Time",
      ),
      paragraphs: [
        t(
          "Max Kanat-Alexander তাঁর *Code Simplicity* বইয়ের শুরুতেই (Ch 3, PDF pp. 23–24) এক চমৎকার সত্য মনে করিয়ে দেন: **সফটওয়্যারের একমাত্র উদ্দেশ্য হলো মানুষকে সাহায্য করা (`To help people`)** — কম্পিউটারকে সাহায্য করা নয়, নিজের বুদ্ধিমত্তা দেখানোও নয়! এই ভিত্তির ওপর দাঁড়িয়ে তিনি দেন **Equation of Software Design** (Ch 4, PDF pp. 29–36): **`D = (V_n + V_f) / (E_i + E_m)`** — যেখানে `D` মানে পরিবর্তনের গ্রহণযোগ্যতা (*Desirability*), `V_n` মানে বর্তমানের উপকারিতা, `V_f` মানে ভবিষ্যতের উপকারিতা, `E_i` মানে ইমপ্লিমেন্টেশনের শ্রম, আর `E_m` মানে মেইনটেন্যান্সের শ্রম! সময়ের সাথে `V_f` এবং `E_m` ক্রমেই জমতে থাকে, ফলে `V_n` ও `E_i` তুলনায় নগণ্য হয়ে যায় এবং সূত্রটি সংকুচিত হয়: **`D ≈ V_f / E_m`**। অর্থাৎ, দ্রুত হ্যাক করে আজ সময় বাঁচানোর চেয়ে **ভবিষ্যতের মেইনটেন্যান্স খরচ (`E_m`) কমানো** বহুগুণ বেশি গুরুত্বপূর্ণ!",
          "Max Kanat-Alexander opens *Code Simplicity* (Ch 3, PDF pp. 23–24) with the senior law of engineering: **the purpose of software is to help people**—not to impress the computer or show off cleverness. From this comes the **Equation of Software Design** (Ch 4, PDF pp. 29–36): **`D = (V_n + V_f) / (E_i + E_m)`**, weighing present value (`V_n`) and future value (`V_f`) against implementation effort (`E_i`) and maintenance effort (`E_m`). Because `V_f` and `E_m` accumulate over months and years, the equation reduces to **`D ≈ V_f / E_m`**, proving that reducing maintenance effort matters far more than shaving a few hours off initial coding.",
        ),
        t(
          "এখন সমস্যা হলো **Law of Change**: একটি প্রোগ্রাম যতদিন টিকে থাকে, তার প্রতিটি অংশেরই বদলানোর সম্ভাবনা তত বাড়ে — কিন্তু আমরা ভবিষ্যৎ নির্ভুলভাবে অনুমান করতে পারি না (Ch 4–5, PDF pp. 37–48)! এই পরিবর্তন সামলাতে গিয়ে ডেভেলপাররা **তিনটি মারাত্মক ভুল (*The Three Flaws*, PDF pp. 44–50)** করে: **(১) অপ্রয়োজনীয় কোড লেখা** (এমন ফিচার যা এখনো দরকার নেই — অব্যবহৃত কোডে *bit rot* ধরে ও বাগ তৈরি করে), **(২) কোড সহজে পরিবর্তনযোগ্য না করা** (অনুমানভিত্তিক শক্ত ছাঁচে বেঁধে ফেলা), এবং **(৩) অতিরিক্ত জেনেরিক হওয়া (*Overengineering*)** (একজন গ্রাহক না চাওয়া সত্ত্বেও শত লাইনের প্লাগইন ফ্রেমওয়ার্ক বানিয়ে ফেলা)। এর সবচেয়ে নিরাপদ সমাধান হলো **Incremental Development & Design** (PDF pp. 50–51): শুধু যোগ (Addition) দরকার হলে শুধু যোগ বানাও; বিয়োগ লাগলে আগে ডিজাইন গুছিয়ে নিয়ে তারপর বিয়োগ যোগ করো — এভাবে ছোট ছোট ধাপে এগোও!",
          "Combine that with the **Law of Change**: the longer software lives, the more likely every piece will change—yet we cannot reliably predict the long-term future (Ch 4–5, PDF pp. 37–48). Trying to outsmart change triggers **The Three Flaws** (PDF pp. 44–50): **(1) writing code that isn't needed** (inviting bit rot and confusion), **(2) not making code easy to change** (rigid assumptions), and **(3) being too generic** (overengineering speculative plugin frameworks nobody requested). **Incremental Development & Design** (PDF pp. 50–51) prevents all three: build the simplest needed piece first, refactor just enough for the next step, and iterate.",
        ),
        t(
          "এরপর আসে বাগ কমানোর দুটি শক্তিশালী নিয়ম (Ch 6, PDF pp. 53–55): **Law of Defect Probability** — তুমি যত বড় পরিবর্তন করবে, নতুন বাগ ঢোকার সম্ভাবনা তত বাড়বে! তাই বাস্তব প্রমাণ (*evidence*) ছাড়া কোনো কিছু 'ফিক্স' বা অপটিমাইজ কোরো না (premature optimization এড়িয়ে চলো)। আর **DRY (*Don't Repeat Yourself*)**: সিস্টেমের প্রতিটি তথ্য বা নিয়ম আদর্শভাবে **একবারই** থাকা উচিত, যাতে পরিবর্তনের সময় ১০০ জায়গায় হাত না দিয়ে এক জায়গাতেই বদলানো যায়।",
          "Two core rules protect quality (Ch 6, PDF pp. 53–55). First, the **Law of Defect Probability**: the larger your change, the more likely it introduces a defect—so never 'fix' or optimize anything without real evidence that a problem exists. Second, **DRY (*Don't Repeat Yourself*)**: every piece of knowledge should ideally exist once so future changes touch one place instead of a hundred.",
        ),
        t(
          "সবশেষে *Simplicity*, *Complexity* ও *Testing* (Ch 7–9, PDF pp. 57–82): **Law of Simplicity** বলে, পুরো সিস্টেমের মেইনটেন্যান্স সহজ হয় তার প্রতিটি ছোট অংশের সরলতার সমানুপাতিক — ঠিক একটি ৩০ ফুট স্টিল টাওয়ার তিনটি দানবাকার কাস্টম পিলারের বদলে অসংখ্য ছোট রিপ্লেসেবল গার্ডার দিয়ে গড়ার মতো! তবে **Simplicity Is Relative** (PDF pp. 59–62): তোমার শ্রোতা (অন্য ডেভেলপার) নতুন কোডটি দেখে যেন প্রথম নজরেই বোঝে (*Stupid, Dumb Simple*)। তাই সঠিক স্পেসিং, অর্থপূর্ণ কিন্তু অতিরিক্ত লম্বা নয় এমন নাম, আর কোড *কী করছে* নয় বরং ***কেন* করছে** তা বোঝানোর কমেন্ট লেখো। মনে রেখো, অহেতুক পারপাস বাড়ানো, টিমে অতিরিক্ত লোক যোগ করা (*Mythical Man-Month*), লক-ইন বাজে টেকনোলজি, বা ভুল বোঝাবুঝি জটিলতাকে জ্যামিতিক হারে বাড়ায়! আর সবশেষে **Law of Testing**: *Unless you've tried it, you don't know that it works* — নির্ভুল অটোমেটেড টেস্ট ছাড়া কাজ করছে বলার কোনো ভিত্তি নেই।",
          "Chapters 7–9 (PDF pp. 57–82) tie everything together. By the **Law of Simplicity**, maintenance ease scales with the simplicity of individual pieces—like building a steel tower from small replaceable girders instead of three monolithic castings. **Simplicity is relative** to your audience, aiming for *stupid, dumb simple* clarity: clean spacing, balanced names, and comments explaining **why** rather than **what**. Beware complexity multipliers: scope creep, adding people late (*Mythical Man-Month*), lock-in technologies, and unnecessary churn. And never forget the **Law of Testing**: *unless you've tried it, you don't know that it works*.",
        ),
      ],
      analogy: t(
        "একটি ৩০ ফুট উঁচু স্টিলের কাঠামো (PDF p. 58) ভাবো: তুমি তিনটি বিশাল কাস্টম ঢালাই লোহার খণ্ড জোড়া দিতে পারো, অথবা অনেকগুলো ছোট সাধারণ গার্ডার (girder) দিয়ে গড়তে পারো। বিশাল খণ্ডের একটিতে ফাটল ধরলে পুরো ভবন ভেঙে পড়বে বলে তা বদলানো যায় না — শুধু কুৎসিত ঝালাই-প্যাচ মারতে হয়! কিন্তু ছোট সাধারণ গার্ডার দিয়ে গড়লে নষ্ট অংশটা মুহূর্তেই নতুন একটা দিয়ে বদলে ফেলা যায় — সফটওয়্যারেও ছোট, সরল মডিউল ঠিক সেই গার্ডারের মতোই কাজ করে।",
        "Picture a 30-foot steel structure (PDF p. 58): you could forge three gigantic custom beams or assemble small standard girders. When a giant beam cracks, you can't remove it without collapsing the tower—you weld ugly patches forever. With small girders, you swap out the faulty piece cleanly. Simple, cohesive modules are software's girders.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি ফিচার আজ দ্রুত হ্যাক করে বানাতে লাগে মাত্র ১ দিন (`E_i = 1`), কিন্তু এর ফলে প্রতি বছর মেইনটেন্যান্সে অতিরিক্ত ৪০ দিন নষ্ট হয় (`E_m = 40/yr`)। অন্য একটি ক্লিন ডিজাইনে বানাতে লাগে ৫ দিন (`E_i = 5`), কিন্তু প্রতি বছর মেইনটেন্যান্স মাত্র ১ দিন (`E_m = 1/yr`)। ৩ বছর পর **Equation of Software Design** অনুযায়ী কোনটি কত গুণ বেশি গ্রহণযোগ্য (`D`) হবে (ধরে নাও দুটিতেই `V_n + V_f` সমান)?",
        "Option A ships fast (`E_i = 1 day`), but costs `40 days/year` to maintain. Option B takes `5 days` upfront, costing `1 day/year` to maintain. Assuming equal total value (`V_n + V_f`), after 3 years how many times more desirable (`D`) is Option B according to the Equation of Software Design?",
      ),
      answer: t(
        "৩ বছর পর Option A-র মোট শ্রম = `1 + (40 × 3) = 121` দিন। Option B-র মোট শ্রম = `5 + (1 × 3) = 8` দিন! যেহেতু `D = V / E`, তাই **Option B প্রায় `121 / 8 ≈ 15.1` গুণ বেশি গ্রহণযোগ্য!** `E_i` শুরুতে ৫ গুণ বড় হলেও সময়ের সাথে `E_m` পুরো হিসাব উল্টে দেয়।",
        "After 3 years: Option A consumes `1 + 40 × 3 = 121` days vs. Option B's `5 + 1 × 3 = 8` days. Since `D = V / E`, **Option B is `121 / 8 ≈ 15.1×` more desirable!** Even a 5× higher upfront effort pays for itself massively as `E_m` dominates.",
      ),
    },
    visualizerId: "system-thinking",
    visualizerIntro: t(
      "নিচের সিস্টেমস থিঙ্কিং ভিজ্যুয়ালাইজারে দেখো কীভাবে আজকের শর্টকাট, জটিলতা এবং রিইনফোর্সিং টেকনিক্যাল ডেট লুপ সময়ের সাথে মেইনটেন্যান্স খরচ (`E_m`) আকাশছোঁয়া করে তোলে।",
      "Explore how today's shortcuts create reinforcing technical-debt feedback loops that drive maintenance effort (`E_m`) upward over time in the systems visualizer below.",
    ),
    codeExample: {
      title: t(
        "Design Equation র‍্যাঙ্কার (C), Overengineering বনাম Simple Policy (Rust) ও Single-Source DRY + Evidence Check (C#)",
        "Design Equation Ranker (C), Removing Speculative Generality (Rust) & DRY + Testing (C#)",
      ),
      description: t(
        "Code Simplicity-র তিনটি বাস্তব প্রয়োগ: C-তে `D = (V_n + V_f) / (E_i + E_m)` দিয়ে ফিচার প্রায়োরিটি মাপা, Rust-এ অপ্রয়োজনীয় জেনেরিক প্লাগইন বাদ দিয়ে সহজ ও টেস্টেবল লজিক রাখা, এবং C#-এ DRY (Single Source of Truth) ও প্রমাণভিত্তিক সরল কোড।",
        "See Code Simplicity applied across three languages: ranking proposals via `D = (V_n + V_f) / (E_i + E_m)` in C, pruning speculative generic abstractions in Rust, and enforcing DRY single-source-of-truth rules with tests in C#.",
      ),
      c: {
        code: `#include <stdio.h>
#include <assert.h>

typedef struct {
    const char *name;
    double value_now;
    double value_future_per_yr;
    double effort_impl;
    double effort_maint_per_yr;
} Proposal;

// Code Simplicity Ch 4 (PDF pp. 29-36): D = (V_n + V_f) / (E_i + E_m)
double desirability(const Proposal *p, double years) {
    double total_value = p->value_now + p->value_future_per_yr * years;
    double total_effort = p->effort_impl + p->effort_maint_per_yr * years;
    assert(total_effort > 0.0);
    return total_value / total_effort;
}

int main(void) {
    Proposal quick_hack = { "Quick Hack", 10.0, 20.0, 1.0, 40.0 };
    Proposal clean_design = { "Simple Modular Design", 10.0, 20.0, 5.0, 1.0 };

    for (int y = 0; y <= 3; y += (y == 0 ? 1 : 2)) {
        printf("Year %d -> %s: D=%.2f | %s: D=%.2f\\n",
               y,
               quick_hack.name, desirability(&quick_hack, y),
               clean_design.name, desirability(&clean_design, y));
    }
    // Law of Testing (Ch 9): "Unless you've tried it, you don't know that it works."
    assert(desirability(&clean_design, 3.0) > desirability(&quick_hack, 3.0));
    return 0;
}`,
        note: t(
          "বছর `0`-এ Quick Hack এগিয়ে মনে হলেও বছর `1` ও `3`-এ `Simple Modular Design` বিপুল ব্যবধানে জিতে যায় — কারণ দীর্ঘমেয়াদে `V_f / E_m` ডমিনেট করে!",
          "At year `0`, the hack looks cheaper, yet by years `1` and `3`, the simple design dominates overwhelmingly as `V_f / E_m` takes over.",
        ),
        runCmd: "gcc -O2 -Wall design_eq.c -o design_eq && ./design_eq",
      },
      rust: {
        code: `// Applying Code Simplicity Ch 5 (Flaw #3: Being too generic) & Ch 7 (Stupid, dumb simple)
// Real need right now: compute order discount for standard or VIP customers.
// NO speculative PluginRegistry<Box<dyn DiscountStrategyFactory>> needed!

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
enum CustomerTier {
    Standard,
    Vip,
}

// Single source of truth (DRY): policy constants live in one place.
const VIP_DISCOUNT_BPS: u32 = 1000; // 10.00% expressed in basis points (avoids float drift)

fn discount_cents(subtotal_cents: u64, tier: CustomerTier) -> u64 {
    match tier {
        CustomerTier::Standard => 0,
        CustomerTier::Vip => subtotal_cents * VIP_DISCOUNT_BPS as u64 / 10_000,
    }
}

fn main() {
    // Law of Testing: verify exact intended behavior with concrete inputs.
    assert_eq!(discount_cents(5_000, CustomerTier::Standard), 0);
    assert_eq!(discount_cents(5_000, CustomerTier::Vip), 500);
    println!("VIP discount on $50.00 = {} cents", discount_cents(5_000, CustomerTier::Vip));
}`,
        note: t(
          "ভবিষ্যতে 'হয়তো ১০টি প্লাগইন লাগবে' ভেবে জটিল ট্রেট-হায়ারার্কি বানানোর বদলে একটি স্পষ্ট `enum` + `match` লেখা হয়েছে — পড়তে ৩ সেকেন্ড লাগে, বদলাতে ১০ সেকেন্ড!",
          "Instead of inventing a speculative plugin registry for imaginary future tiers, an exhaustive `enum` + `match` solves today's requirement with zero bit rot and instant readability.",
        ),
        runCmd: "rustc simple_policy.rs && ./simple_policy",
      },
      csharp: {
        code: `using System;
using System.Diagnostics;

// DRY (Ch 6, p. 55): password policy limits live ONCE, shared by API, UI & validation.
public static class PasswordPolicy
{
    public const int MinLength = 12;

    // Why-comment (Ch 7, p. 66): explain non-obvious reason, NOT "checks length < 12".
    // NIST SP 800-63B favors length over forced symbol churn to reduce user lockouts.
    public static bool IsAcceptable(string? candidate) =>
        !string.IsNullOrWhiteSpace(candidate) && candidate.Length >= MinLength;
}

public static class Program
{
    public static void Main()
    {
        // Law of Testing (Ch 9, p. 81): precise question + expected answer.
        Debug.Assert(!PasswordPolicy.IsAcceptable("short"));
        Debug.Assert(PasswordPolicy.IsAcceptable("simple-clear-passphrase"));
        Console.WriteLine($"Policy OK (MinLength={PasswordPolicy.MinLength})");
    }
}`,
        note: t(
          "কমেন্টটি *কী করছে* তা বলে না (কোড নিজেই স্পষ্ট!), বরং ***কেন*** `MinLength = 12` রাখা হয়েছে তার কারণ জানায় — যাতে ভবিষ্যতের কেউ ভুল করে তা বদলে না দেয়।",
          "Notice the comment doesn't repeat *what* the code checks—it explains *why* the threshold exists, protecting future maintainers from accidental regression.",
        ),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: t("`D ≈ V_f / E_m` — মেইনটেন্যান্সই আসল খরচ", "Maintenance Effort Dominates Design"),
        detail: t(
          "আজ দ্রুত কোড লেখা সহজ, কিন্তু আগামী কয়েক বছরে সেই কোড পড়া, বদলানো ও বাগ ফিক্স করার খরচ (`E_m`) ইমপ্লিমেন্টেশন খরচকে (`E_i`) বহুগুণ ছাড়িয়ে যায়।",
          "Upfront coding (`E_i`) is usually tiny next to cumulative maintenance (`E_m`). Favor designs whose maintenance effort shrinks over time.",
        ),
      },
      {
        title: t("ভবিষ্যৎ অনুমান কোরো না — Three Flaws এড়িয়ে চলো", "Avoid the Three Flaws With Incremental Design"),
        detail: t(
          "অপ্রয়োজনীয় কোড লিখো না, অনমনীয় কোড লিখো না, আর অতিরিক্ত জেনেরিক ফ্রেমওয়ার্ক বানিও না। বর্তমানের নিশ্চিত প্রয়োজনের ওপর ছোট ছোট ধাপে ডিজাইন উন্নত করো।",
          "Don't write speculative code, don't freeze rigid assumptions, and don't over-generalize. Design incrementally for what you know now.",
        ),
      },
      {
        title: t("বড় পরিবর্তন মানেই বেশি বাগ — প্রমাণ ও DRY মেনে চলো", "Small Changes, Evidence-First Fixes & DRY"),
        detail: t(
          "Law of Defect Probability অনুযায়ী পরিবর্তনের আকার যত বড়, বাগের ঝুঁকি তত বেশি। বাস্তব প্রমাণ ছাড়া অপটিমাইজ কোরো না, আর প্রতিটি তথ্য এক জায়গাতেই রাখো।",
          "Defect risk scales with change size. Require concrete evidence before optimizing, and keep every piece of knowledge in one authoritative place.",
        ),
      },
      {
        title: t("সরলতা আপেক্ষিক, কিন্তু টেস্ট অপরিহার্য", "Relative Simplicity & Accurate Testing"),
        detail: t(
          "নতুন একজন ডেভেলপার যেন প্রথম দেখাতেই বুঝতে পারে এমন স্পষ্ট নাম, স্পেসিং ও *why* কমেন্ট লেখো; আর অটোমেটেড টেস্ট চালিয়ে নিশ্চিত করো কোড সত্যিই কাজ করে।",
          "Optimize readability for a teammate encountering your code cold, and never trust code works until an accurate automated test proves it.",
        ),
      },
    ],
    tradeoffs: [
      {
        label: t("ছোট পরিবর্তনের নিরাপত্তা (Compile-Time)", "Small-Change Safety"),
        c: t("কম্পাইলারের ধরন-যাচাই দুর্বল হওয়ায় রিফ্যাক্টরিংয়ে সতর্ক ম্যানুয়াল চেক ও `-Wall -Werror` লাগে", "Weaker type guards mean refactors lean heavily on tests, sanitizers & `-Wall -Werror`"),
        rust: t("Exhaustive `match` ও borrow checker রিফ্যাক্টরিংয়ে মিস করা কেস সাথে সাথে ধরে ফেলে", "Exhaustive `match` and strict types turn refactors into compiler-guided checklists"),
        csharp: t("স্ট্রং টাইপ, `record` ও IDE রিফ্যাক্টরিং টুল বড় টিমে DRY বজায় রাখা সহজ করে", "Strong types, records & analyzer/IDE refactors keep team-wide DRY clean"),
      },
      {
        label: t("ওভার-ইঞ্জিনিয়ারিং ঝুঁকি", "Overengineering Temptation"),
        c: t("অপ্রয়োজনীয় ম্যাক্রো বা `void*` জেনেরিক কনটেইনার কোডকে দুর্বোধ্য করে", "Clever preprocessor macros or `void*` pseudo-generics tank readability"),
        rust: t("দরকার ছাড়াই অতিরিক্ত জেনেরিক লাইফটাইম/ট্রেট বাউন্ড (`T: Foo + Bar + ...`) লেখার ফাঁদ", "Speculative trait-bound hierarchies and unnecessary lifetimes raise `E_m` fast"),
        csharp: t("একটিমাত্র ইমপ্লিমেন্টেশন থাকার পরও `IFooFactoryStrategyProvider` বানানোর অভ্যাস", "Reflexive `IFooFactoryStrategy` layers for single-implementation classes"),
      },
      {
        label: t("বিল্ট-ইন টেস্টিং কালচার", "Automated Testing Support"),
        c: t("বাহ্যিক ফ্রেমওয়ার্ক (Unity/CMocka) বা সহজ `assert()` হারনেস লাগে", "Needs lightweight harnesses (`assert()`, Unity, CMocka) plus sanitizers"),
        rust: t("`#[test]` বিল্ট-ইন — প্রতি ফাইলের নিচেই `cargo test` চালানো যায়", "Built-in `#[test]` right beside production code makes testing effortless"),
        csharp: t("xUnit / NUnit ও FluentAssertions — ব্যবসায়িক নিয়ম টেস্ট করা অত্যন্ত দ্রুত", "Mature xUnit/NUnit ecosystems speed up precise behavioral assertions"),
      },
    ],
    quiz: [
      {
        id: "cs-simplicity-q1",
        question: t(
          "যখন একটি সফটওয়্যার সিস্টেম বহু বছর ধরে চলে, তখন *Code Simplicity*-র **Equation of Software Design** (`D = (V_n + V_f) / (E_i + E_m)`) সংকুচিত হয়ে কী নির্দেশ করে?",
          "As a software system lives for years, what does Max Kanat-Alexander's **Equation of Software Design** (`D = (V_n + V_f) / (E_i + E_m)`) reduce to, and what does it prove?",
        ),
        options: [
          t("`D ≈ V_n / E_i` — তাই প্রথম দিনই যত দ্রুত সম্ভব কোড লিখে ফেলা উচিত", "`D ≈ V_n / E_i` — initial shipping speed is all that matters"),
          t("`D ≈ V_f / E_m` — কারণ সময়ের সাথে `V_f` ও `E_m` জমতে থাকে; তাই ইমপ্লিমেন্টেশন শ্রমের চেয়ে **মেইনটেন্যান্স শ্রম (`E_m`) কমানো** বহুগুণ বেশি জরুরি!", "`D ≈ V_f / E_m` — future value and maintenance effort accumulate, so **reducing maintenance effort (`E_m`)** beats reducing implementation effort (`E_i`)"),
          t("`D ≈ E_i + E_m` — যত বেশি সময় খরচ হবে, ডিজাইন তত ভালো", "`D ≈ E_i + E_m` — higher total effort automatically means better quality"),
          t("`D ≈ V_n × E_m` — বেশি মেইনটেন্যান্স মানেই বেশি আয়", "`D ≈ V_n × E_m` — high maintenance creates more product value"),
        ],
        correctIndex: 1,
        explanation: t(
          "*Code Simplicity* Ch 4 ও Appendix A (PDF pp. 33–36, 83): `V_n` ও `E_i` এককালীন, কিন্তু `V_f` ও `E_m` প্রতিদিন জমে। তাই দীর্ঘমেয়াদি সিদ্ধান্তে `E_m` কমানোই প্রধান লক্ষ্য।",
          "Because `V_n` and `E_i` happen once while `V_f` and `E_m` compound over the system's lifetime, `D` reduces to `V_f / E_m`.",
        ),
      },
      {
        id: "cs-simplicity-q2",
        question: t(
          "একজন ডেভেলপার কোনো গ্রাহক না চাওয়া সত্ত্বেও 'ভবিষ্যতে কাজে লাগতে পারে' ভেবে ৩০০ লাইনের একটি প্লাগইন ফ্রেমওয়ার্ক এবং একটি অব্যবহৃত `is_active` কলাম বানিয়ে ফেলল। এটি **Three Flaws**-এর কোন ভুল?",
          "A developer builds a 300-line pluggable strategy framework and stores an unused `is_active` flag 'just in case someone asks someday.' Which of the **Three Flaws** does this commit?",
        ),
        options: [
          t("শুধুমাত্র কমেন্ট না লেখার ভুল", "Only a code-commenting mistake"),
          t("DRY নীতি ভাঙার ভুল", "A pure DRY violation"),
          t("Premature Testing-এর ভুল", "Premature automated testing"),
          t("**অপ্রয়োজনীয় কোড লেখা (Writing code that isn't needed)** ও **অতিরিক্ত জেনেরিক হওয়া (Being too generic)** — যা *bit rot*, বিভ্রান্তি এবং বাড়তি মেইনটেন্যান্স খরচ তৈরি করে!", "**Writing code that isn't needed** and **being too generic**—inviting bit rot, developer confusion, and unnecessary maintenance effort"),
        ],
        correctIndex: 3,
        explanation: t(
          "*Code Simplicity* Ch 5 (PDF pp. 44–50): Max নিজেই তাঁর `active` ফিল্ডের বাস্তব গল্পে দেখিয়েছেন কীভাবে অব্যবহৃত কোড বছরের পর বছর বাগ ও বিভ্রান্তি তৈরি করে!",
          "In Ch 5's real-world story, Max's unused `active` dropdown flag sat idle for years confusing customers and developers alike before being removed.",
        ),
      },
      {
        id: "cs-simplicity-q3",
        question: t(
          "একটি প্রোগ্রামের পারফরম্যান্স বাড়ানোর নামে প্রোফাইলিং বা ইউজার-অভিযোগ ছাড়াই জটিল ক্যাশিং ও বিট-টুইডলিং যোগ করা কোন নিয়মের সরাসরি লঙ্ঘন?",
          "Adding intricate caching and bit-twiddling optimizations with zero benchmarks or user complaints directly violates which *Code Simplicity* rule?",
        ),
        options: [
          t("**'Never fix anything unless it's a problem, and you have evidence showing that the problem really exists'** (Premature Optimization নিষিদ্ধ!)", "**'Never fix anything unless it's a problem, and you have evidence showing that the problem really exists'** (avoid premature optimization)"),
          t("Readability-তে কম স্পেস ব্যবহার করার নিয়ম", "Use minimal whitespace for compactness"),
          t("সফটওয়্যারের সাইজ সবসময় দ্বিগুণ করার নিয়ম", "Always double module size before release"),
          t("অবশ্যই নতুন প্রোগ্রামিং ভাষা শেখার নিয়ম", "Always rewrite hot loops in assembly first"),
        ],
        correctIndex: 0,
        explanation: t(
          "*Code Simplicity* Ch 6 (PDF pp. 54–55): প্রমাণ ছাড়া 'অপটিমাইজেশন' আসলে এমন সমস্যা সমাধানের চেষ্টা যার অস্তিত্বই নেই — এটি শুধু জটিলতা ও নতুন বাগ যোগ করে।",
          "Without real evidence of a bottleneck, optimization wastes effort, adds complexity, and risks introducing new defects (Law of Defect Probability).",
        ),
      },
      {
        id: "cs-simplicity-q4",
        question: t(
          "*Code Simplicity* Ch 7 অনুযায়ী কোডে ভালো **কমেন্ট (Comments)** লেখার আসল উদ্দেশ্য কী?",
          "According to *Code Simplicity* Ch 7 (PDF p. 66), what is the true purpose of writing comments in code?",
        ),
        options: [
          t("প্রতিটি লাইন বাংলায় বা ইংরেজিতে অনুবাদ করে *কী করছে* লেখা", "Translating every line line-by-line to state *what* the code does"),
          t("ফাংশনের নাম ছোট রেখে কমেন্টে পুরো লজিক লুকিয়ে রাখা", "Keeping names cryptic and hiding intent inside comments"),
          t("কোড ***কেন*** এভাবে লেখা হয়েছে (অস্পষ্ট কারণ বা ডিজাইন সিদ্ধান্ত) তা ব্যাখ্যা করা — *কী করছে* তা কোড দেখেই স্পষ্ট হওয়া উচিত!", "Explaining ***why*** the code does something when the reason isn't obvious—*what* it does should already be clear from the code itself"),
          t("কমেন্ট পুরোপুরি নিষিদ্ধ করা, এমনকি বিজনেস কনস্ট্যান্টের ক্ষেত্রেও", "Banning comments entirely, even for subtle constraints"),
        ],
        correctIndex: 2,
        explanation: t(
          "PDF p. 66: *'The real purpose of comments is to explain why you did something, when the reason isn't obvious.'* অন্যথায় ভবিষ্যতের ডেভেলপার কারণ না বুঝে গুরুত্বপূর্ণ লজিক মুছে ফেলতে পারে!",
          "If code needs a comment just to explain *what* it does, simplify the code first; reserve comments to preserve the non-obvious *why*.",
        ),
      },
      {
        id: "cs-simplicity-q5",
        question: t(
          "একটি যোগ, বিয়োগ, গুণ, ভাগ ক্যালকুলেটর বানাতে **Incremental Development & Design** (PDF pp. 50–51) কোন ক্রমে এগোয়?",
          "When building an add/subtract/multiply/divide calculator, how does **Incremental Development & Design** (PDF pp. 50–51) proceed?",
        ),
        options: [
          t("প্রথমে শুধু যোগ বানাও → পরে বিয়োগের উপযোগী করে ডিজাইন গুছিয়ে বিয়োগ বানাও → একইভাবে গুণ → শেষে ভাগ; প্রতিটি ধাপ ছোট ও সরল!", "Build only addition → refine design for subtraction and implement → refine for multiplication → finally division, keeping each step minimal"),
          t("প্রথমে চারটি অপারেশনসহ প্লাগইন সিস্টেমের সম্পূর্ণ আর্কিটেকচার বানিয়ে একসাথে সব কোড করো", "Architect all four operations plus a plugin framework up front and implement everything in one commit"),
          t("সবচেয়ে কঠিন অপারেশন (ভাগ) দিয়ে শুরু করো যাতে বাকিটা সহজ লাগে", "Start with division first because it is the most complex"),
          t("এক ফাইলে কোনো রিফ্যাক্টরিং ছাড়াই চারটি ফিচার কপি-পেস্ট করে দাও", "Copy-paste all four features with no redesign steps between them"),
        ],
        correctIndex: 0,
        explanation: t(
          "Incremental Development & Design-এ প্রতিটি নতুন ফিচার যোগ করার আগে বিদ্যমান সিস্টেমকে একটু রিফ্যাক্টর করা হয় — ফলে Three Flaws (অপ্রয়োজনীয় কোড, অনমনীয়তা, অতিরিক্ত জেনেরিকতা) স্বাভাবিকভাবেই এড়ানো যায়।",
          "Alternating tiny implementation steps with small 'redesign for the next step' passes prevents all three flaws while converging on a clean architecture.",
        ),
      },
      {
        id: "cs-simplicity-q6",
        question: t(
          "*Code Simplicity* Ch 8 (PDF pp. 69–70) অনুযায়ী '১০টি ফিচারের সাথে ১টি নতুন ফিচার যোগ করলে মাত্র ১০% সময় লাগবে' — এই ধারণাটি ভুল কেন?",
          "Why does *Code Simplicity* Ch 8 (PDF p. 69) reject the assumption that adding 1 feature to a 10-feature app adds only 10% more effort?",
        ),
        options: [
          t("কারণ কম্পাইলার ১০টি ফিচারের বেশি সাপোর্ট করে না", "Because compilers cannot optimize more than 10 features"),
          t("কারণ নতুন ফিচারটি সবসময় পুরোনো ফিচারগুলোকে স্বয়ংক্রিয়ভাবে মুছে দেয়", "Because every new feature automatically deletes an older feature"),
          t("কারণ *Law of Testing* অনুযায়ী ১১তম ফিচারে কোনো টেস্ট লাগে না", "Because the 11th feature never needs testing"),
          t("কারণ **জটিলতা জ্যামিতিক বা আন্তঃনির্ভরশীলভাবে বাড়ে (complexity builds on complexity)** — নতুন ফিচারটিকে বিদ্যমান ১০টি ফিচারের সাথেও সামঞ্জস্যপূর্ণ করতে হয়, ফলে সমন্বয়ের খরচ ক্রমেই বাড়ে!", "Because **complexity builds on complexity**: the new feature must coordinate cleanly with existing features, compounding integration and maintenance effort"),
        ],
        correctIndex: 3,
        explanation: t(
          "PDF p. 69: ১০ ঘণ্টা কোডিংয়ের ফিচারটির জন্য পুরোনো ১০টি ফিচারের সাথে সমন্বয় করতে আরও ১০ ঘণ্টা লাগতে পারে! ভালো ডিজাইন এই খরচ কমায়, কিন্তু শূন্য করতে পারে না।",
          "Features don't live in isolation—each must coexist and stay consistent with existing features, so poor design causes non-linear schedule blowups.",
        ),
      },
    ],
    furtherReading: [
      {
        title: "Code Simplicity",
        author: "Max Kanat-Alexander",
        section: t(
          "Ch 3–9 ও Appendices A–B: Purpose of Software (PDF পৃ. ২৩–২৮), Equation of Software Design (PDF পৃ. ২৯–৩৮), Law of Change ও Three Flaws (PDF পৃ. ৪১–৫২), Defects ও DRY (PDF পৃ. ৫৩–৫৫), Simplicity ও Readability (PDF পৃ. ৫৭–৬৭), Complexity (PDF পৃ. ৬৯–৭৮), Testing (PDF পৃ. ৮১–৮৮)",
          "Ch 3–9 & Appendices A–B: Purpose of Software (PDF pp. 23–28), Equation of Software Design (PDF pp. 29–38), Law of Change & Three Flaws (PDF pp. 41–52), Defects & DRY (PDF pp. 53–55), Simplicity & Readability (PDF pp. 57–67), Complexity (PDF pp. 69–78), Testing (PDF pp. 81–88)",
        ),
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে: Code Simplicity-র ৫টি ভিত্তিস্তম্ভ", "Before You Start: 5 Pillars of Code Simplicity"),
        intro: t("যেকোনো কোড রিভিউ বা ডিজাইন আলোচনায় এই ৫টি শব্দ তোমাকে স্পষ্ট যুক্তি দেবে।", "Keep these five pillars front of mind during every code review and design debate."),
        terms: [
          { term: "D = (V_n + V_f) / (E_i + E_m)", meaning: t("সফটওয়্যার পরিবর্তনের গ্রহণযোগ্যতার মূল সূত্র; দীর্ঘমেয়াদে এটি `V_f / E_m`-এ রূপ নেয়।", "The Equation of Software Design; over time it simplifies to `V_f / E_m`.") },
          { term: "Three Flaws", meaning: t("অপ্রয়োজনীয় কোড লেখা, অনমনীয় ডিজাইন করা এবং অতিরিক্ত জেনেরিক (overengineered) হওয়া।", "Writing unneeded code, making rigid designs, and being overly generic.") },
          { term: "Bit Rot", meaning: t("অব্যবহৃত কোড সিস্টেমের বাকি অংশের সাথে অসামঞ্জস্যপূর্ণ হয়ে নিঃশব্দে বাগপূর্ণ হয়ে যাওয়া।", "Unused code quietly drifting out of sync with the live system until it breaks.") },
          { term: "DRY", meaning: t("প্রতিটি তথ্য বা ব্যবসায়িক নিয়ম সিস্টেমে আদর্শভাবে একবারই থাকা উচিত।", "Every piece of knowledge or rule should ideally exist in a single place.") },
          { term: "Law of Testing", meaning: t("তুমি যতটা নির্ভুলভাবে টেস্ট করেছ, ঠিক ততটাই নিশ্চিতভাবে জানো তোমার কোড কাজ করে।", "You know how software behaves only to the degree you have accurately tested it.") },
        ],
      },
      naiveExample: {
        heading: t("নাইভ কোড: অপ্রয়োজনীয় জেনেরিসিটি + দুর্বোধ্য নাম + কপি-পেস্ট লজিক", "Naive Code: Speculative Generality, Cryptic Names & Duplicated Rules"),
        intro: t("নিচের C# কোডে একজন ডেভেলপার 'ভবিষ্যতে কাজে লাগবে' ভেবে একটি ফ্যাক্টরি ফ্রেমওয়ার্ক বানিয়েছেন, আবার একই ট্যাক্স রেট ৩ জায়গায় হার্ডকোড করেছেন!", "Watch all three flaws collide with poor readability and DRY violations in a single tiny snippet:"),
        lang: "csharp",
        code: `// Flaw #3: Overengineered interface for a single tax calculation!
public interface ITaxCalcStrategyV2 { decimal Calc(decimal a); }
public class DefaultTax : ITaxCalcStrategyV2
{
    public decimal Calc(decimal a) => a * 0.15m; // Magic constant #1
}
// Elsewhere in Checkout & Invoice — duplicated magic rate!
decimal q = s * 0.15m; // What is q? What is s? Zero readability!
decimal r = t * 0.15m; // Forgot to update here when tax became 18%!`,
        output: `Checkout charges 15%, Invoice charges 15%, Summary report charges 18% -> silent billing discrepancy!`,
        whyItFailed: [
          t("মাত্র একটি ট্যাক্স নিয়ম থাকা সত্ত্বেও `ITaxCalcStrategyV2` বানানো হয়েছে — অযথা `E_m` বাড়ছে।", "Inventing `ITaxCalcStrategyV2` for a single formula adds ceremony with zero current benefit."),
          t("`0.15m` তিন জায়গায় কপি-পেস্ট থাকায় রেট বদলালে এক জায়গায় মিস হয়ে বাগ তৈরি হয়েছে (DRY লঙ্ঘন)।", "Duplicating `0.15m` turns a one-line tax update into a bug hunt across files."),
          t("`q`, `s`, `r`, `t`-এর মতো অস্পষ্ট নাম দেখে কোডের উদ্দেশ্য বোঝা অসম্ভব।", "Cryptic single-letter variables destroy readability, hiding defects in plain sight."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: অপ্রয়োজনীয় অ্যাবস্ট্রাকশন ছেঁটে ফেলো", "Step 1: Delete Speculative Abstractions"),
          explain: t("একটিমাত্র নিয়ম থাকলে কোনো স্ট্র্যাটেজি ইন্টারফেস নয় — সরাসরি স্পষ্ট একটি ফাংশন লেখো।", "When only one rule exists today, replace the interface hierarchy with one clear pure function."),
          lang: "csharp",
          code: `public static decimal CalculateVat(decimal subtotal) => subtotal * VatRate;`,
          output: `Interface + factory boilerplate removed: 12 lines -> 1 readable line.`,
          breakdown: [
            t("ভবিষ্যতে সত্যিই একাধিক দেশের ট্যাক্স লাগলে তখন সহজেই এক্সটেন্ড করা যাবে।", "When a second tax regime actually arrives, refactoring this single function is trivial."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: DRY — নিয়মটিকে এক জায়গাতেই কেন্দ্রীভূত করো", "Step 2: Centralize Knowledge (DRY)"),
          explain: t("ট্যাক্স রেটকে একক `const`-এ আনো যাতে Checkout, Invoice ও Report একই উৎস পড়ে।", "Store the VAT rate once so every caller stays automatically consistent."),
          lang: "csharp",
          code: `public static class TaxPolicy
{
    // Standard VAT rate effective FY2026; keep synchronized with finance spec.
    public const decimal StandardVatRate = 0.15m;
    public static decimal ComputeVat(decimal taxableAmount) => taxableAmount * StandardVatRate;
}`,
          output: `Single change updates Checkout, Invoice & Report together.`,
          breakdown: [
            t("`Law of Defect Probability` অনুযায়ী পরিবর্তনের আকার ৩ জায়গা থেকে কমে ১ লাইনে নেমে এসেছে!", "Shrinking a three-file edit to one line directly cuts defect probability."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: নির্ভুল অটোমেটেড টেস্ট দিয়ে প্রমাণ করো", "Step 3: Prove It With an Accurate Test"),
          explain: t("*Unless you've tried it, you don't know that it works* — একটি সুনির্দিষ্ট প্রশ্ন ও প্রত্যাশিত উত্তর লিখে ফেলো।", "Turn the requirement into an executable check with an exact expected output."),
          lang: "rust",
          code: `#[test]
fn computes_standard_vat_at_fifteen_percent() {
    let subtotal_cents = 10_000;
    assert_eq!(compute_vat_cents(subtotal_cents), 1_500);
}`,
          output: `test computes_standard_vat_at_fifteen_percent ... ok`,
          breakdown: [
            t("প্রতিটি রিফ্যাক্টরিংয়ের পর এই টেস্টই বলে দেবে পুরোনো আচরণ অক্ষত আছে কি না।", "Fast automated tests let you refactor fearlessly in tiny steps."),
          ],
        },
      ],
      symbolWarning: {
        title: t("সতর্কতা: যে ৩টি 'বুদ্ধিমান' অভ্যাস আসলে কোডকে জটিল বানায়", "Warning: 3 'Clever' Habits That Secretly Multiply Complexity"),
        items: [
          {
            symbol: "IFooFactoryStrategy (1 impl)",
            context: t("একটি মাত্র ক্লাসের জন্য ইন্টারফেস + ফ্যাক্টরি", "Interfaces created 'for future flexibility'"),
            meaning: t("এখন দরকার নেই এমন অ্যাবস্ট্রাকশন হলো Overengineering — এটি পড়ার ও ডিবাগ করার সময় দ্বিগুণ করে।", "Speculative generality increases `E_m` immediately without guaranteeing it fits real future needs."),
          },
          {
            symbol: "// TODO: unused_flag",
            context: t("ভবিষ্যতের আশায় রেখে দেওয়া অব্যবহৃত কোড/কলাম", "Dead code kept 'just in case'"),
            meaning: t("অব্যবহৃত কোডে *bit rot* ধরে এবং নতুন টিমমেটদের বিভ্রান্ত করে — Git ইতিহাসে তো থাকছেই, নির্ভয়ে মুছে ফেলো!", "Dead code rots and misleads readers—version control remembers it, so delete it cleanly."),
          },
          {
            symbol: "// increments i by 1",
            context: t("কোড কী করছে তা পুনরাবৃত্তি করা কমেন্ট", "Noise comments echoing syntax"),
            meaning: t("এগুলো কোড বদলানোর সময় পুরোনো হয়ে মিথ্যা তথ্য দেয়। কমেন্ট কেবল অস্পষ্ট *কেন* (why) জানাবে।", "Redundant *what* comments drift out of sync; keep comments focused on *why*."),
          },
        ],
      },
      expressionInspector: [
        {
          expr: "D = (V_n + V_f) / (E_i + E_m)",
          type: "Design Law",
          value: "Ranker across competing design choices",
          explanation: t("দুটি ডিজাইনের মধ্যে কোনটি 'সঠিক' তা নয়, কোনটি বেশি গ্রহণযোগ্য তা র‍্যাঙ্ক করে।", "Compares options relatively rather than demanding mythical perfection."),
        },
        {
          expr: "lim (t → ∞) D ≈ V_f / E_m",
          type: "Long-Term Reduction",
          value: "Maintenance effort governs survival",
          explanation: t("সময়ের সাথে `V_n` ও `E_i` স্থির থাকে কিন্তু `V_f` ও `E_m` বাড়তে থাকে — তাই `E_m → 0` করাই সবচেয়ে নিরাপদ কৌশল।", "As `t` grows, `E_m` dominates `E_i`; shrinking maintenance effort improves desirability for all future changes."),
        },
        {
          expr: "Value = Probability × Potential",
          type: "Prioritization Heuristic",
          value: "High-impact rare events still matter",
          explanation: t("বিরল হলেও জীবনরক্ষাকারী বা সিকিউরিটি-ক্রিটিক্যাল ফিচারের Potential অনেক বড় হওয়ায় তার Value অনেক বেশি হয়।", "Even a low-probability bug with catastrophic impact (like data loss) carries huge value."),
        },
      ],
      traps: [
        {
          title: t("ফাঁদ ১: প্রোফাইলিং ছাড়াই জটিল অপটিমাইজেশন", "Trap 1: Premature Optimization Without Evidence"),
          severity: "perf",
          lang: "c",
          incorrectCode: `// Hand-rolled cache with fragile manual eviction before any benchmark!
static char cache_k[64][32];
static int cache_v[64]; // No proof lookup is slow, no eviction race guard!`,
          errorOutput: `Stale cache bug in production while unoptimized lookup only took 0.02 ms!`,
          correctCode: `// Measure first! Use the simple direct lookup until profiling proves a bottleneck.
int find_rate(const RateTable *t, const char *code) {
    for (size_t i = 0; i < t->len; i++)
        if (strcmp(t->items[i].code, code) == 0) return t->items[i].bps;
    return -1;
}`,
          explanation: t("প্রথমে সহজ, সঠিক কোড লেখো। প্রোফাইলিং প্রমাণ করলে কেবল হট-পাথেই অপটিমাইজ করো।", "Write the simplest clear code first; optimize only the exact path proven slow by measurement."),
        },
        {
          title: t("ফাঁদ ২: ছোট পরিবর্তনের বদলে পুরো সিস্টেম একসাথে রি-রাইট", "Trap 2: Big-Bang Rewrite Instead of Incremental Steps"),
          severity: "crash",
          lang: "rust",
          incorrectCode: `// Replace 5,000-line working billing module in one giant PR with zero old tests...`,
          errorOutput: `Dozens of silent edge-case regressions shipped simultaneously!`,
          correctCode: `// Extract & test one tiny cohesive function at a time, shipping safely at each step.
fn calc_late_fee(days_late: u32, daily_fee_cents: u64) -> u64 {
    days_late as u64 * daily_fee_cents
}`,
          explanation: t("*Law of Defect Probability* ও Ch 8 (PDF p. 88): পুরো রি-রাইট খুব কম ক্ষেত্রেই সঠিক; ছোট ছোট রিফ্যাক্টরিং অনেক বেশি নিরাপদ।", "Big-bang rewrites spike defect probability and lose hard-won edge-case fixes; reshape incrementally."),
        },
        {
          title: t("ফাঁদ ৩: কপি-পেস্ট করে একই বিজনেস রুল ছড়িয়ে রাখা", "Trap 3: Duplicating Critical Domain Rules Across Layers"),
          severity: "security",
          lang: "csharp",
          incorrectCode: `// Controller checks age >= 18; background job checks age >= 21; UI checks age > 18!`,
          errorOutput: `Inconsistent access policy allows underage signups through the background path.`,
          correctCode: `// Single authoritative rule called by API, UI validation & worker alike:
public static bool IsEligibleAge(int years) => years >= 18;`,
          explanation: t("DRY কেবল কোড ছোট করে না — এটি অসঙ্গতিপূর্ণ সিকিউরিটি ও বিজনেস বাগও ঠেকায়!", "DRY eliminates drift between layers so authorization and business rules never contradict each other."),
        },
      ],
      advancedDive: {
        heading: t("ডিপ ডাইভ: জটিলতার ৮টি উৎস ও 'বাইরের জটিলতা' মোকাবিলা", "Deep Dive: 8 Sources of Complexity & Wrapping External Chaos"),
        intro: t("কখন বুঝবে কোনো প্রযুক্তি 'খারাপ' এবং যখন জটিলতা তোমার নিয়ন্ত্রণের বাইরে তখন কী করবে:", "How to diagnose structural complexity and shield your codebase from uncontrollable dependencies:"),
        blocks: [
          {
            title: t("১. খারাপ প্রযুক্তি চেনার ৩টি মাপকাঠি (Ch 8, PDF pp. 72–73)", "1. Evaluating Technology Quality (Ch 8, PDF pp. 72–73)"),
            body: t("কোনো লাইব্রেরি বা ফ্রেমওয়ার্ক গ্রহণের আগে দেখো: **(ক) Survival Potential** (কমিউনিটি ও রক্ষণাবেক্ষণ টিকে থাকবে কি?), **(খ) Interoperability** (সহজে অন্য টুলে সুইচ করা যাবে নাকি লক-ইন?), এবং **(গ) Attention to Quality** (নির্মাতারা কি সরলতা ও স্থায়িত্বে যত্নশীল?)।", "Max suggests checking three traits before adopting a dependency: survival potential, interoperability (no vendor lock-in), and consistent attention to quality."),
          },
          {
            title: t("২. অপরিবর্তনীয় বাহ্যিক জটিলতাকে Wrapper দিয়ে ঢেকে রাখো (PDF p. 88)", "2. Wrapping Unfixable External Complexity (PDF p. 88)"),
            body: t("যদি কোনো থার্ড-পার্টি API বা লেগ্যাসি প্রোটোকল ভয়াবহ জটিল হয় এবং তুমি তা বদলাতে না পারো, তবে পুরো কোডবেসে সেই জটিলতা ছড়াতে দিও না — এর চারপাশে একটি **সরল Wrapper** তৈরি করো (এটাই পরে DDD-র **Anti-Corruption Layer** হিসেবে বড় আকারে দেখবে!)।", "When external complexity is unfixable, isolate it behind a clean, simple wrapper—previewing DDD's Anti-Corruption Layer pattern."),
          },
          {
            title: t("৩. জটিল সমস্যার সেরা ডিবাগ টুল: কাগজ-কলম!", "3. The Underrated Debugging Tool: Paper & Pen"),
            body: t("কোড লিখতে লিখতে মাথা জ্যাম হয়ে গেলে Max-এর পরামর্শ: *'When presented with complexity, ask: What problem are you trying to solve?'* — তারপর সমস্যাটি কাগজে এঁকে ফেলো! অধিকাংশ জটিল ডিজাইন সমস্যাই কাগজে আঁকার সাথে সাথে সহজ হয়ে যায়।", "Before writing another abstraction, step back and ask 'What problem am I trying to solve?' Sketching it on paper reveals simpler structures hidden beneath code."),
          },
        ],
        checklist: [
          t("এই পরিবর্তনের `E_m` (ভবিষ্যৎ মেইনটেন্যান্স শ্রম) কি সময়ের সাথে কমবে নাকি বাড়বে?", "Does this change shrink future maintenance effort (`E_m`) rather than inflate it?"),
          t("কোনো কোড বা ইন্টারফেস কি 'হয়তো ভবিষ্যতে লাগবে' ভেবে লেখা হয়েছে?", "Have you deleted any speculative 'just-in-case' code or single-impl interfaces?"),
          t("একই ব্যবসায়িক নিয়ম কি সিস্টেমে মাত্র এক জায়গাতেই সংরক্ষিত আছে (DRY)?", "Does every critical rule or constant live in exactly one authoritative place?"),
          t("নতুন কোডটির আচরণ কি সুনির্দিষ্ট অটোমেটেড টেস্ট চালিয়ে প্রমাণ করা হয়েছে?", "Did you run accurate automated tests verifying the exact intended behavior?"),
        ],
      },
      practicePrompt: {
        title: t("হাতে-কলমে চ্যালেঞ্জ: জেনেরিক হজবরলকে সরল করে আনো", "Hands-On Challenge: Simplify an Overengineered Rate Calculator"),
        prompt: t(
          "একটি Rust ফাংশন `shipping_cost_cents(weight_kg: u32, express: bool) -> u64` লেখো (কোনো ট্রেট বা ডাইনামিক ডিসপ্যাচ ছাড়াই!): প্রথম ২ কেজি পর্যন্ত ফ্ল্যাট ৫০০ সেন্ট, অতিরিক্ত প্রতি কেজিতে ২০০ সেন্ট, এবং `express` হলে মোট খরচের ওপর ৫০% সারচার্জ। একটি `#[test]` দিয়ে দুটি কেস যাচাই করো।",
          "Write a clean, zero-boilerplate Rust function `shipping_cost_cents(weight_kg: u32, express: bool) -> u64`: flat `500` cents for up to `2` kg, `+200` cents per extra kg, and `+50%` surcharge if `express` is true. Include unit tests proving both standard and express cases.",
        ),
        hint: t("কনস্ট্যান্টগুলো উপরে এক জায়গায় রাখো (DRY), আর `weight_kg.saturating_sub(2)` ব্যবহার করে নেগেটিভ আন্ডারফ্লো ঠেকাও!", "Hoist pricing constants to the top (DRY) and use `weight_kg.saturating_sub(2)` to avoid underflow cleanly."),
        lang: "rust",
        sampleSolution: `const BASE_SHIPPING_CENTS: u64 = 500;
const EXTRA_KG_CENTS: u64 = 200;

fn shipping_cost_cents(weight_kg: u32, express: bool) -> u64 {
    let extra_kg = weight_kg.saturating_sub(2) as u64;
    let standard = BASE_SHIPPING_CENTS + extra_kg * EXTRA_KG_CENTS;
    if express { standard + standard / 2 } else { standard }
}

#[test]
fn calculates_standard_and_express_shipping() {
    assert_eq!(shipping_cost_cents(1, false), 500);
    assert_eq!(shipping_cost_cents(5, false), 1_100);
    assert_eq!(shipping_cost_cents(5, true), 1_650);
}`,
      },
      nextBridge: {
        text: t(
          "কোডকে সরল রাখার সূত্র তো শিখলে — কিন্তু আসল ব্যবসার নিয়মগুলো (ব্যাংকিং, শিপিং, ই-কমার্স) এত জটিল হলে কীভাবে সেগুলোকে পরিষ্কার কোডে সাজাবে? পরের অধ্যায়ে Eric Evans-এর **Tactical DDD** দিয়ে শিখো Ubiquitous Language, Entity vs Value Object, Aggregate ও Repository!",
          "You've learned how to keep code simple—now how do you tame inherently complex business rules? Next up: Eric Evans's **Tactical DDD**—Ubiquitous Language, Entities vs. Value Objects, Aggregates, and Repositories.",
        ),
        nextSlug: "ddd-tactical-entities-aggregates",
        nextTitle: t("Tactical DDD: Entities, Value Objects ও Aggregates", "Tactical DDD: Entities, Value Objects & Aggregates"),
      },
    },
  },

  // =========================================================================
  // LESSON 702: ddd-tactical-entities-aggregates
  // =========================================================================
  {
    slug: "ddd-tactical-entities-aggregates",
    stageId: 6,
    order: 702,
    codeMode: "tri-lang",
    title: t(
      "Tactical DDD: Ubiquitous Language, Entities বনাম Value Objects, Aggregates, Factories ও Repositories",
      "Tactical DDD: Ubiquitous Language, Entities vs. Value Objects, Aggregates, Factories & Repositories",
    ),
    shortTitle: t("Tactical DDD ও Aggregates", "Tactical DDD & Aggregates"),
    summary: t(
      "সফটওয়্যারের সবচেয়ে বড় জটিলতা টেকনোলজিতে নয়, বরং **ব্যবসার ডোমেইন লজিকে**! Eric Evans-এর *Domain-Driven Design* (Parts I–III, PDF pp. 24–229) থেকে শিখো **Ubiquitous Language**, **Layered Architecture** ও Smart UI অ্যান্টি-প্যাটার্ন, **Entity** বনাম অপরিবর্তনীয় **Value Object**, **Domain Service**, **Aggregate Root** ও কনসিস্টেন্সি বাউন্ডারি, **Factory**, **Repository**, **Supple Design** এবং আধুনিক **Domain Events**-এর প্রয়োগ।",
      "The hardest complexity in software usually lives in the **business domain**, not in frameworks. From Eric Evans's *Domain-Driven Design* (Parts I–III, PDF pp. 24–229), master **Ubiquitous Language**, **Layered Architecture** (and the Smart UI anti-pattern), **Entities** vs. immutable **Value Objects**, **Domain Services**, **Aggregates** and consistency boundaries, **Factories**, **Repositories**, **Supple Design**, and modern **Domain Events**.",
    ),
    readMinutes: 30,
    difficulty: "Intermediate",
    prerequisites: ["code-simplicity-design-laws", "system-architecture-solid-ddd"],
    whyItMatters: t(
      "যখন সব বিজনেস রুল কন্ট্রোলার, SQL স্টোরড প্রসিডিউর আর UI বাটনে ছড়িয়ে পড়ে, তখন একটি 'অর্ডার ক্যানসেল' নিয়ম বদলাতে গিয়েও ডাবল-রিফান্ড বা অসম্পূর্ণ স্টেট তৈরি হয়! Tactical DDD তোমাকে শেখায় কীভাবে ডেটাবেস টেবিল নয় বরং **ব্যবসার আসল ইনভ্যারিয়েন্ট (invariants)** ঘিরে মডেল গড়ে তুলতে হয় — যাতে কোডই ব্যবসার ভাষায় কথা বলে।",
      "When business rules scatter across controllers, stored procedures, and UI handlers, changing one cancellation rule triggers double refunds or impossible order states. Tactical DDD teaches you to model around **business invariants** rather than database rows so your code speaks the business's exact language.",
    ),
    mentalModel: {
      heading: t(
        "কোড ও ব্যবসার মধ্যে অনুবাদ বন্ধ করো — ডোমেইন মডেলকেই তৈরি করো একক সত্যের ভাষা!",
        "Stop Translating Between Business and Code—Make the Domain Model Your Shared Language",
      ),
      paragraphs: [
        t(
          "Eric Evans-এর প্রথম মূলনীতি হলো **Ubiquitous Language** (Ch 2, PDF pp. 25–31)। সাধারণত ডোমেইন এক্সপার্টরা বলেন 'Cargo Booking' আর 'Overbooking Policy', কিন্তু ডেভেলপাররা কোডে লেখেন `RowManager`, `tbl_tx_hdr`, `flag3`! এই দুই ভাষার অনুবাদে সবসময় সূক্ষ্ম ভুল ঢুকে যায়। তাই ডোমেইন এক্সপার্ট ও ডেভেলপার — সবাই মিটিংয়ে, ডায়াগ্রামে, **এবং সরাসরি কোডের ক্লাস ও মেথডের নামে** একই ভাষা ব্যবহার করবে! আর **Layered Architecture** (Ch 4, PDF pp. 52–59)-এর কাজ হলো UI, Application ও Infrastructure (DB/Email/HTTP) থেকে **Domain Layer**-কে সম্পূর্ণ আলাদা রাখা — যেন **Smart UI Anti-Pattern**-এর মতো UI ক্লিক হ্যান্ডলারে বিজনেস লজিক আটকে না পড়ে।",
          "Eric Evans starts with **Ubiquitous Language** (Ch 2, PDF pp. 25–31). Whenever domain experts talk about *Cargo Bookings* while developers code `TxHdrMgr` and `flag3`, constant translation silently corrupts requirements. Everyone—experts, specs, diagrams, **and code**—must share one crisp vocabulary. **Layered Architecture** (Ch 4, PDF pp. 52–59) then isolates the **Domain Layer** from UI, Application orchestration, and Infrastructure details, preventing the **Smart UI anti-pattern** where business logic rots inside button-click handlers.",
        ),
        t(
          "ডোমেইনের ভেতর দুটি প্রধান বিল্ডিং ব্লক (Ch 5, PDF pp. 65–74): **(১) Entity (Reference Object)** — যার পরিচয় (*Identity*) তার অ্যাট্রিবিউটের চেয়ে বড়! Evans-এর নিজের গল্পে, দুজন মানুষের নাম-ঠিকানা একরকম হলেও তারা আলাদা ব্যক্তি; ঠিক তেমনি একজন `Customer` বা একটি `Order` নাম বা ঠিকানা বদলালেও `OrderId` ধরে একই অবজেক্ট থাকে। **(২) Value Object** — যার কোনো নিজস্ব আইডি নেই, বরং **অ্যাট্রিবিউটের মানই তার পরিচয়** (যেমন `Money(500, \"BDT\")`, `Address`, `DateRange`)! Value Object-কে সবসময় **Immutable** রাখা হয় — `500 BDT + 200 BDT` দিলে পুরোনো `Money` বদলায় না, নতুন `Money(700, \"BDT\")` তৈরি হয় — ফলে শেয়ারিংয়ে কোনো সাইড-ইফেক্ট থাকে না! আর যে ডোমেইন কাজটি কোনো একটি Entity-র ওপর বসানো বেখাপ্পা (যেমন এক `Account` থেকে আরেক `Account`-এ ফান্ড ট্রান্সফার), তা হলো একটি স্টেটলেস **Domain Service** (PDF pp. 75–78)।",
          "Inside the domain live two core building blocks (Ch 5, PDF pp. 65–74). An **Entity** is defined by a continuous **identity**, not its attributes—like Evans's namesake story where two people with the same name are still distinct individuals; an `Order` keeps its `OrderId` even as its shipping address changes. A **Value Object** has NO identity—it is defined solely by its attributes (e.g., `Money(500, \"BDT\")`, `Address`, `DateRange`) and should be **immutable**, eliminating aliasing bugs. Operations that naturally span multiple entities (like transferring funds between two accounts) belong in a stateless **Domain Service** (PDF pp. 75–78).",
        ),
        t(
          "সবচেয়ে গুরুত্বপূর্ণ কনসিস্টেন্সি টুল হলো **Aggregate** (Ch 6, PDF pp. 89–97)! একটি `Order` ও তার `OrderLine` আইটেমগুলোর মাঝে একটি কঠোর নিয়ম (*invariant*) থাকে: 'অর্ডারের মোট মূল্য অবশ্যই ১০,০০০ টাকার সীমার নিচে থাকতে হবে, এবং সাবমিট করার পর আর লাইন যোগ করা যাবে না।' যদি বাইরের যেকোনো সার্ভিস সরাসরি `order.Lines.Add(...)` করে ফেলে, তবে এই নিয়ম ভেঙে যাবে! তাই Aggregate একটি **সীমানা (boundary)** টানে ও ঠিক একটি **Aggregate Root** (`Order`) ঠিক করে: বাইরের কোড কেবল **Root**-কে রেফারেন্স করতে পারে এবং `order.AddLine(...)` মেথড দিয়েই পরিবর্তন করতে হয়। ভেতরের `OrderLine`-এর আইডি কেবল লোকাল! একটি সিঙ্গেল ডেটাবেস ট্রানজ্যাকশনে সাধারণত **একটি Aggregate Root** আপডেট করাই সেরা অভ্যাস।",
          "Consistency across object graphs is guarded by **Aggregates** (Ch 6, PDF pp. 89–97). An `Order` and its `OrderLine` items share invariants (e.g., 'total cannot exceed credit limit' and 'submitted orders cannot be edited'). If outside code mutates `order.Lines` directly, invariants shatter. An **Aggregate** draws a transactional boundary with one **Aggregate Root** (`Order`): outsiders may hold references ONLY to the root, mutating state exclusively through root methods (`order.AddLine(...)`), while child entities carry only **local identity**. Aim to modify **one aggregate per transaction** for low contention and clean consistency.",
        ),
        t(
          "জীবনচক্র পরিচালনায় আসে আরও দুটি ব্লক (Ch 6, PDF pp. 98–112): জটিল বৈধ Aggregate তৈরির নিয়ম এনক্যাপসুলেট করে **Factory**, আর বিদ্যমান Aggregate Root-কে যেন মেমোরি কালেকশনের মতোই খুঁজে আনা/সেভ করা যায় তা দেয় **Repository** (মনে রাখো: *Factory নতুন অবজেক্ট তৈরি করে, Repository পুরোনো অবজেক্ট খুঁজে আনে* এবং ট্রানজ্যাকশন কমিটের দায়িত্ব ক্লায়েন্ট/Application Layer-কে দেয়!)। আর Evans-এর ২০০৩ সালের মূল পাণ্ডুলিপিতে (PDF p. 3) *Domain Events* আলাদা বিল্ডিং ব্লক হিসেবে না থাকলেও পরবর্তী DDD রেফারেন্স ও Kleppmann-এর DDIA Ch 11-এ (PDF p. 479) এটি মূলধারার প্যাটার্ন: Aggregate স্টেট বদলের পর একটি অপরিবর্তনীয় অতীত-ঘটনা (`OrderPlaced`, `OrderCancelled`) প্রকাশ করে, যাতে অন্য মডিউল বা রিড-ভিউ লুজলি কাপল্ড থাকে!",
          "Lifecycle management relies on **Factories** (assembling complex valid aggregates) and **Repositories** (providing the illusion of an in-memory collection of aggregate roots—*Factories create new objects; Repositories retrieve existing ones*, leaving transaction commits to the caller; PDF pp. 98–112). Note an honest historical detail: Evans's 2003 manuscript didn't yet list *Domain Events* as a standalone Chapter 5/6 block, though later DDD practice and DDIA Ch 11 (PDF p. 479) popularized emitting immutable past-tense events (`OrderPlaced`) to decouple side effects and power event sourcing.",
        ),
      ],
      analogy: t(
        "একটি ব্যাংকের সিন্দুক-কক্ষ (Vault) আর তার ম্যানেজারের কথা ভাবো! ভেতরে অনেক টাকা ও হিসাব-বহি (`OrderLine`) আছে, কিন্তু বাইরের গ্রাহকরা সরাসরি ভেতরে ঢুকে খাতায় সংখ্যা বদলাতে পারে না। সবাইকে **ম্যানেজার (`Aggregate Root`)**-এর জানালা দিয়ে অনুরোধ জানাতে হয়; ম্যানেজার নিয়ম (ইনভ্যারিয়েন্ট) যাচাই করে তবেই সিন্দুকের ভেতরে বদল আনেন এবং একটি **রসিদ (`Domain Event`)** লিখে রাখেন!",
        "Think of a bank vault manager: customers never walk inside to edit ledger slips (`OrderLine`) directly. Every change passes through the **manager (`Aggregate Root`)**, who enforces the vault's rules (invariants), updates the contents atomically, and issues a signed receipt (`Domain Event`).",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "ধরো `Customer` হলো একটি Aggregate এবং `Order` হলো আরেকটি Aggregate। `Order` ক্লাসের ভেতর কি সরাসরি `List<Customer>` বা `Customer` অবজেক্টের সম্পূর্ণ রেফারেন্স রাখা উচিত, নাকি শুধু `CustomerId` (Value Object / ID)? আর দুটি `Order` একসাথে আপডেট না করে কীভাবে ইনভ্যারিয়েন্ট সামলাবে?",
        "Suppose `Customer` and `Order` are separate Aggregates. Should `Order` hold a direct object reference to `Customer` or just its `CustomerId`? Why?",
      ),
      answer: t(
        "শুধু **`CustomerId`** রাখা উচিত! সরাসরি অবজেক্ট রেফারেন্স রাখলে একটি `Order` লোড করতে গিয়ে পুরো `Customer` গ্রাফ লোড হয়, দুটি আলাদা Aggregate একই ট্রানজ্যাকশনে লক হয়ে কনটেনশন ও ডেডলক বাড়ায়, এবং বাউন্ডারি অস্পষ্ট হয়ে পড়ে। ID দিয়ে রেফারেন্স রাখলে প্রতিটি Aggregate ছোট, স্বাধীন ও দ্রুত থাকে; ক্রস-অ্যাগ্রিগেট প্রভাব **Domain Event** দিয়ে সিঙ্ক করা হয়!",
        "Hold only **`CustomerId`**! Embedding a full object reference blurs aggregate boundaries, triggers bloated ORM loads, and drags two aggregates into one contested transaction lock. Referencing by ID keeps each aggregate small and atomic, coordinating cross-aggregate effects via **Domain Events**.",
      ),
    },
    visualizerId: "architecture-layers",
    visualizerIntro: t(
      "নিচের আর্কিটেকচার লেয়ার ভিজ্যুয়ালাইজারে দেখো কীভাবে UI, Application, Domain এবং Infrastructure লেয়ারগুলোকে আলাদা রেখে ডোমেইন লজিককে ডেটাবেস ও ফ্রেমওয়ার্ক থেকে রক্ষা করা হয়।",
      "Inspect how Layered Architecture shields the pure Domain Model from UI, framework, and database coupling in the interactive layer visualizer below.",
    ),
    codeExample: {
      title: t(
        "Order Aggregate ও Money Value Object (C, Rust, C#)",
        "Order Aggregate Root, Immutable Money Value Object & Domain Events (C, Rust, C#)",
      ),
      description: t(
        "তিন ভাষাতেই দেখো কীভাবে বাইরের কোড সরাসরি লাইন-আইটেম বদলাতে পারে না — সব পরিবর্তন **Aggregate Root** দিয়ে ইনভ্যারিয়েন্ট যাচাই করেই ঘটতে হয়, এবং `Money` ভ্যালু-অবজেক্ট কারেন্সি মিল না হলে যোগ করতেই দেয় না!",
        "Compare tactical DDD enforcement across C, Rust, and C#: immutable `Money` value objects rejecting currency mismatches, `Order` aggregate roots protecting line-item invariants, and emitted domain events.",
      ),
      c: {
        code: `#include <stdio.h>
#include <stdint.h>
#include <stdbool.h>
#include <string.h>

// Value Object: no identity, compared by value (amount + currency)
typedef struct {
    int64_t minor_units; // cents / poisha
    char currency[4];
} Money;

static bool money_add(Money a, Money b, Money *out) {
    if (strncmp(a.currency, b.currency, 3) != 0) return false; // Invariant!
    out->minor_units = a.minor_units + b.minor_units;
    memcpy(out->currency, a.currency, 4);
    return true;
}

typedef struct {
    uint32_t line_id; // Local identity — unique ONLY inside this Order!
    Money price;
    uint32_t qty;
} OrderLine;

// Aggregate Root: callers mutate state ONLY via order_* functions
typedef struct {
    uint64_t id;          // Global identity
    Money max_total;
    Money running_total;
    bool submitted;
    OrderLine lines[16];
    size_t line_count;
} Order;

bool order_add_line(Order *o, Money unit_price, uint32_t qty) {
    if (o->submitted || qty == 0 || o->line_count >= 16) return false;
    Money line_cost = { unit_price.minor_units * (int64_t)qty, "" };
    memcpy(line_cost.currency, unit_price.currency, 4);
    Money next_total;
    if (!money_add(o->running_total, line_cost, &next_total)) return false;
    if (next_total.minor_units > o->max_total.minor_units) return false; // Invariant!

    o->lines[o->line_count] = (OrderLine){ (uint32_t)(o->line_count + 1), unit_price, qty };
    o->line_count++;
    o->running_total = next_total;
    return true;
}

int main(void) {
    Order ord = { .id = 42, .max_total = { 10000, "USD" }, .running_total = { 0, "USD" } };
    printf("Add $40x2 -> %s\\n", order_add_line(&ord, (Money){ 4000, "USD" }, 2) ? "OK" : "REJECTED");
    printf("Add $30x1 -> %s\\n", order_add_line(&ord, (Money){ 3000, "USD" }, 1) ? "OK" : "REJECTED");
    printf("Add EUR   -> %s\\n", order_add_line(&ord, (Money){ 500, "EUR" }, 1) ? "OK" : "REJECTED");
    printf("Final total: %lld %s\\n", (long long)ord.running_total.minor_units, ord.running_total.currency);
    return 0;
}`,
        note: t(
          "লক্ষ্য করো: `Money` একটি ভ্যালু-অবজেক্ট (কোনো আইডি নেই), `line_id` কেবল এই `Order`-এর ভেতরে ইউনিক, এবং সীমা (`$100`) বা ভিন্ন কারেন্সির রাইট Aggregate Root-এই প্রত্যাখ্যান হয়!",
          "`Money` carries no ID, `line_id` is strictly local to its `Order`, and both credit-limit and currency invariants are enforced right at the Aggregate Root.",
        ),
        runCmd: "gcc -O2 -Wall ddd_order.c -o ddd_order && ./ddd_order",
      },
      rust: {
        code: `#[derive(Debug, Clone, Copy, PartialEq, Eq)]
struct OrderId(u64); // Strong Entity identity (never mixes with CustomerId!)

#[derive(Debug, Clone, PartialEq, Eq)]
struct Money {
    minor: i64,
    currency: &'static str,
}

impl Money {
    fn try_add(&self, other: &Money) -> Result<Money, &'static str> {
        if self.currency != other.currency {
            return Err("currency mismatch");
        }
        Ok(Money { minor: self.minor + other.minor, currency: self.currency })
    }
}

#[derive(Debug)]
enum OrderEvent {
    LineAdded { order_id: OrderId, total: Money },
    Submitted { order_id: OrderId },
}

struct Order {
    id: OrderId,
    limit: Money,
    total: Money,
    submitted: bool,
    events: Vec<OrderEvent>, // Private fields prevent invariant bypass!
}

impl Order {
    fn new(id: OrderId, limit: Money) -> Self {
        let cur = limit.currency;
        Self { id, limit, total: Money { minor: 0, currency: cur }, submitted: false, events: vec![] }
    }

    fn add_item(&mut self, amount: Money) -> Result<(), &'static str> {
        if self.submitted { return Err("order already submitted"); }
        let next = self.total.try_add(&amount)?;
        if next.minor > self.limit.minor { return Err("credit limit exceeded"); }
        self.total = next.clone();
        self.events.push(OrderEvent::LineAdded { order_id: self.id, total: next });
        Ok(())
    }

    fn submit(&mut self) -> Result<Vec<OrderEvent>, &'static str> {
        if self.submitted || self.total.minor == 0 { return Err("cannot submit empty/closed order"); }
        self.submitted = true;
        self.events.push(OrderEvent::Submitted { order_id: self.id });
        Ok(std::mem::take(&mut self.events))
    }
}

fn main() {
    let mut order = Order::new(OrderId(101), Money { minor: 10_000, currency: "BDT" });
    order.add_item(Money { minor: 6_000, currency: "BDT" }).unwrap();
    let blocked = order.add_item(Money { minor: 5_000, currency: "BDT" });
    println!("Blocked over limit: {:?}", blocked);
    println!("Events emitted: {:?}", order.submit().unwrap());
}`,
        note: t(
          "Rust-এর private ফিল্ড আর `struct OrderId(u64)` newtype নিশ্চিত করে যে বাইরের কেউ `CustomerId` ভুল করে `OrderId` হিসেবে পাঠাতে বা ইনভ্যারিয়েন্ট বাইপাস করতে পারবে না!",
          "Rust's module privacy and `OrderId(u64)` newtype make invariant bypasses and mixed-up entity IDs impossible at compile time.",
        ),
        runCmd: "rustc ddd_order.rs && ./ddd_order",
      },
      csharp: {
        code: `using System;
using System.Collections.Generic;

// Value Object: readonly record struct = immutable + structural equality!
public readonly record struct Money(decimal Amount, string Currency)
{
    public Money Add(Money other) =>
        Currency == other.Currency
            ? new Money(Amount + other.Amount, Currency)
            : throw new InvalidOperationException($"Cannot add {Currency} and {other.Currency}");
}

public sealed record OrderSubmitted(Guid OrderId, Money Total);

// Aggregate Root protecting private _lines list and invariants
public sealed class Order
{
    private readonly List<(string Sku, Money Price)> _lines = new();
    private readonly List<object> _domainEvents = new();

    public Guid Id { get; }
    public Money Total { get; private set; }
    public bool IsSubmitted { get; private set; }
    public IReadOnlyCollection<object> DomainEvents => _domainEvents.AsReadOnly();

    private Order(Guid id, string currency) { Id = id; Total = new Money(0, currency); }

    // Factory method ensures every new Order starts in a valid state!
    public static Order CreateDraft(string currency) => new(Guid.NewGuid(), currency);

    public void AddLine(string sku, Money price)
    {
        if (IsSubmitted) throw new InvalidOperationException("Submitted order is locked.");
        Total = Total.Add(price);
        _lines.Add((sku, price));
    }

    public void Submit()
    {
        if (IsSubmitted || _lines.Count == 0)
            throw new InvalidOperationException("Order must have at least one line.");
        IsSubmitted = true;
        _domainEvents.Add(new OrderSubmitted(Id, Total));
    }
}

public interface IOrderRepository
{
    Order? FindById(Guid id);
    void Save(Order order); // Caller (Application Layer) commits Unit of Work!
}

public static class Program
{
    public static void Main()
    {
        var order = Order.CreateDraft("USD");
        order.AddLine("BOOK-DDD", new Money(45m, "USD"));
        order.Submit();
        Console.WriteLine($"Order submitted! Total={order.Total.Amount} {order.Total.Currency}, Events={order.DomainEvents.Count}");
    }
}`,
        note: t(
          "C#-এর `readonly record struct` একেবারে স্বয়ংক্রিয়ভাবে Value Object-এর structural equality ও immutability দেয়; আর `private readonly List` বাইরের কোডকে ইনভ্যারিয়েন্ট ভাঙতে বাধা দেয়।",
          "C#'s `readonly record struct` gives Value Objects structural equality and immutability out of the box, while private collections lock down Aggregate Root invariants.",
        ),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: t("Ubiquitous Language কোড ও ব্যবসার দূরত্ব মুছে দেয়", "Ubiquitous Language Eliminates Translation Drift"),
        detail: t(
          "মিটিংয়ের ভাষা, ডকুমেন্ট এবং কোডের ক্লাস/মেথড নাম একই হতে হবে — আর ডোমেইন লজিক UI/DB থেকে আলাদা Domain Layer-এ থাকবে।",
          "Domain experts and engineers speak the exact same vocabulary—and that vocabulary appears directly inside isolated Domain Layer types.",
        ),
      },
      {
        title: t("Entity (Identity) বনাম Value Object (Attributes)", "Entities Track Identity; Value Objects Track Value"),
        detail: t(
          "সময়ের সাথে পরিবর্তিত হলেও একই জিনিস ধরে রাখতে Entity; আর মান দিয়ে তুলনাযোগ্য যেকোনো ধারণা (`Money`, `Range`, `Address`) হতে হবে অপরিবর্তনীয় Value Object।",
          "Use Entities when continuity of identity matters across changes; use immutable Value Objects whenever only attribute values matter.",
        ),
      },
      {
        title: t("Aggregate Root-ই ইনভ্যারিয়েন্টের একক দরজা", "One Aggregate Root Guards Every Invariant"),
        detail: t(
          "বাইরের কোড শুধু Aggregate Root ধরে মেথড কল করবে, চাইল্ড অবজেক্ট সরাসরি বদলাবে না; অন্য Aggregate-কে রেফারেন্স করো শুধু ID দিয়ে!",
          "Route all mutations through the Aggregate Root, give child entities only local identity, and reference other aggregates by ID.",
        ),
      },
      {
        title: t("Factory বানায়, Repository খুঁজে আনে, Domain Event জানায়", "Factory Creates, Repository Retrieves, Event Notifies"),
        detail: t(
          "Factory জটিল নতুন Aggregate তৈরি করে, Repository পুরোনো Root পুনরুদ্ধার করে (কমিট নিয়ন্ত্রণ করে না), আর Domain Event সাইড-ইফেক্টকে ডিকাপল করে।",
          "Factories encapsulate complex creation, Repositories simulate in-memory lookup (leaving commits to callers), and Domain Events decouple reactions.",
        ),
      },
    ],
    tradeoffs: [
      {
        label: t("Value Object তৈরি ও তুলনা", "Value Object Ergonomics"),
        c: t("ম্যানুয়াল `memcmp`/হেল্পার ফাংশন লাগে; প্যাডিং বাইটের কারণে সরাসরি `memcmp` ঝুঁকিপূর্ণ", "Manual comparison helpers required (`memcmp` is unsafe on structs with padding bytes)"),
        rust: t("`#[derive(Clone, PartialEq, Eq)]` + Newtype জিরো-কস্টে compile-time নিরাপত্তা দেয়", "`#[derive(Clone, PartialEq, Eq)]` + newtypes give zero-cost compile-time safety"),
        csharp: t("`readonly record struct` স্ট্যাকে অ্যালোকেট হয়ে স্বয়ংক্রিয় ভ্যালু-ইকুয়ালিটি দেয়", "`readonly record struct` gives stack-friendly immutability and value equality"),
      },
      {
        label: t("ইনভ্যারিয়েন্ট এনক্যাপসুলেশন", "Invariant Protection"),
        c: t("হেডার-ফাইলে opaque struct (`typedef struct Order Order;`) দিয়ে ডেটা লুকাতে হয়", "Enforced via opaque struct pointers in `.h` headers"),
        rust: t("মডিউল-লেভেল প্রাইভেসি + টাইপ-স্টেট প্যাটার্ন (compile-time state transitions!)", "Module privacy plus typestate patterns prevent invalid calls at compile time"),
        csharp: t("`private set`, `IReadOnlyCollection<T>` ও ফ্যাক্টরি মেথড (`private` constructor)", "`private set`, `IReadOnlyCollection<T>` and private constructors"),
      },
      {
        label: t("Repository বনাম ORM ফাঁদ", "Repository vs. ORM Friction"),
        c: t("সরাসরি SQL/SQLite ম্যাপার লেখা সহজ, তবে বয়লারপ্লেট বেশি", "Direct explicit SQL mapping—zero magic, higher boilerplate"),
        rust: t("SQLx compile-time checked query + পরিষ্কার Domain↔Row ম্যাপিং", "SQLx compile-time checked queries with explicit Row↔Aggregate mapping"),
        csharp: t("EF Core-এ নেভিগেশন প্রপার্টি ভুল করে `Include` করলে পুরো DB গ্রাফ লোড হয়ে যেতে পারে!", "Careless EF Core `.Include()` chains can accidentally drag huge object graphs"),
      },
    ],
    quiz: [
      {
        id: "ddd-tac-q1",
        question: t(
          "একটি ই-কমার্স সিস্টেমে `Money(500, \"BDT\")` এবং `Customer` — এদের মধ্যে কোনটি **Value Object** আর কোনটি **Entity**, এবং কেন?",
          "In an e-commerce domain, which is a **Value Object** and which is an **Entity** between `Money(500, \"BDT\")` and `Customer`, and why?",
        ),
        options: [
          t("দুটিই Entity, কারণ দুটিরই ডেটাবেসে টেবিল লাগে", "Both are Entities because both are persisted in a database"),
          t("`Customer` হলো Value Object আর `Money` হলো Entity", "`Customer` is a Value Object and `Money` is an Entity"),
          t("`Money` হলো **Value Object** (আইডি নেই, মান-ভিত্তিক তুলনা ও অপরিবর্তনীয়); `Customer` হলো **Entity** (নাম/ঠিকানা বদলালেও `CustomerId` ধরে পরিচয় অটুট থাকে)!", "`Money` is a **Value Object** (no identity, equality by value, immutable), while `Customer` is an **Entity** (continuous identity via `CustomerId` even when attributes change)"),
          t("দুটিই Domain Service", "Both are stateless Domain Services"),
        ],
        correctIndex: 2,
        explanation: t(
          "Eric Evans DDD Ch 5 (PDF pp. 65–74): দুটি ৫০০ টাকার নোট বিনিময়যোগ্য (attribute equality → Value Object), কিন্তু দুজন গ্রাহক একই নাম হলেও আলাদা মানুষ (identity → Entity)।",
          "Two identical `$50` amounts are interchangeable (Value Object), whereas two customers with the same name remain distinct people tracked by identity (Entity).",
        ),
      },
      {
        id: "ddd-tac-q2",
        question: t(
          "DDD-র **Aggregate** প্যাটার্ন (Ch 6, PDF pp. 89–97) অনুযায়ী বাইরের কোনো সার্ভিস `Order` অ্যাগ্রিগেটের ভেতরের একটি `OrderLine`-এ পরিবর্তন আনতে চাইলে কী নিয়ম মানতে হবে?",
          "Under Eric Evans's **Aggregate** rules (Ch 6, PDF pp. 89–97), how may external code mutate an `OrderLine` inside an `Order` aggregate?",
        ),
        options: [
          t("কেবল **Aggregate Root (`Order`)**-এর মাধ্যমেই রেফারেন্স ও পরিবর্তন করতে হবে (যেমন `order.UpdateLineQty(...)`), যাতে ইনভ্যারিয়েন্ট সবসময় অটুট থাকে!", "Only through the **Aggregate Root (`Order`)** (e.g., `order.UpdateLineQty(...)`), never holding direct external references to child entities, preserving all invariants"),
          t("যেকোনো কন্ট্রোলার সরাসরি `orderLine.Price = 0` করে ডেটাবেসে সেভ করতে পারবে", "Any controller may directly fetch `OrderLine` by global ID and mutate `Price = 0`"),
          t("প্রথমে সব অ্যাগ্রিগেট একটাই গ্লোবাল লকে লক করে তারপর বদলাতে হবে", "Lock all aggregates globally in one distributed transaction before modifying"),
          t("`OrderLine`-কে সবসময় Domain Service-এ রূপান্তর করতে হবে", "Convert `OrderLine` into a singleton Domain Service"),
        ],
        correctIndex: 0,
        explanation: t(
          "PDF p. 90: বাইরের অবজেক্ট কেবল Root-কেই রেফারেন্স করতে পারে; চাইল্ডের আইডি কেবল লোকাল। ফলে ইনভ্যারিয়েন্ট বাইপাস করা অসম্ভব হয়।",
          "Outside objects may hold references only to the Aggregate Root so every mutation passes through the root's invariant checks.",
        ),
      },
      {
        id: "ddd-tac-q3",
        question: t(
          "ব্যাংকিং সিস্টেমে 'Account A থেকে Account B-তে টাকা ট্রান্সফার করা' — এই অপারেশনটি **Domain Service** নাকি **Infrastructure Service** (PDF pp. 76–77)?",
          "In a banking system, 'transferring funds from Account A to Account B' belongs in which kind of service (Evans DDD Ch 5, PDF pp. 76–77)?",
        ),
        options: [
          t("UI Controller-এ (Smart UI)", "Inside the UI controller (Smart UI)"),
          t("Infrastructure Service-এ, কারণ এটি ডাটাবেসে কাজ করে", "Infrastructure Service because it touches persistent data"),
          t("Application-এর JSON পার্সিং ফাংশনে", "Inside the JSON serializer"),
          t("**Domain Service**-এ — কারণ এটি ব্যাংকিং ডোমেইনের অর্থবহ নিয়ম বহন করে (ডেবিট/ক্রেডিট ও ব্যালেন্স রুল), কিন্তু কোনো একক `Account` অবজেক্টের ভেতর রাখা বেখাপ্পা!", "A **Domain Service**—because it expresses meaningful banking rules (debit/credit invariants) that awkwardly span two `Account` entities"),
        ],
        correctIndex: 3,
        explanation: t(
          "PDF p. 77: ইমেইল পাঠানো Infrastructure Service, রিকোয়েস্ট আনপ্যাক করে অর্কেস্ট্রেট করা Application Service, আর একাধিক Entity জুড়ে ব্যবসায়িক নিয়ম প্রয়োগ করা Domain Service!",
          "Sending email is Infrastructure, orchestrating requests/commits is Application, and multi-entity business logic like funds transfer is a stateless Domain Service.",
        ),
      },
      {
        id: "ddd-tac-q4",
        question: t(
          "Evans-এর DDD Ch 6 (PDF pp. 111–112) অনুযায়ী **Factory** ও **Repository**-এর দায়িত্বের মূল পার্থক্য কী, এবং ট্রানজ্যাকশন কমিট কে করবে?",
          "According to Evans DDD Ch 6 (PDF pp. 111–112), how do **Factories** and **Repositories** differ, and who should control transaction commits?",
        ),
        options: [
          t("Repository নতুন অবজেক্ট তৈরি করে, আর Factory প্রতিটি কল শেষে নিজেই `COMMIT` করে", "Repositories construct brand-new objects, while Factories auto-commit transactions"),
          t("**Factory নতুন বৈধ Aggregate তৈরি করে**, আর **Repository পুরোনো Aggregate খুঁজে আনে** (ইন-মেমোরি কালেকশনের মতো); ট্রানজ্যাকশন কমিট করার দায়িত্ব থাকবে **ক্লায়েন্ট / Application Layer**-এর হাতে!", "**Factories create new valid aggregates**, while **Repositories retrieve existing ones** like an in-memory collection; the **client/application layer** controls transaction commits"),
          t("Repository-তে কখনোই কোনো কুয়েরি থাকা উচিত নয়", "Repositories should never accept lookup criteria"),
          t("দুটিই হুবহু একই প্যাটার্ন — শুধু নাম আলাদা", "They are identical synonyms with no conceptual separation"),
        ],
        correctIndex: 1,
        explanation: t(
          "PDF p. 111: *'Leave transaction control to the client.'* Repository নিজে `Commit()` কল করলে একই ইউনিট-অব-ওয়ার্কে একাধিক পরিবর্তন অ্যাটমিক রাখা কঠিন হয়ে পড়ে!",
          "Keeping commit control outside the Repository lets the Application Layer coordinate the full unit of work cleanly.",
        ),
      },
      {
        id: "ddd-tac-q5",
        question: t(
          "**Smart UI Anti-Pattern** (Ch 4, PDF pp. 57–59) বলতে কী বোঝায়?",
          "What is the **Smart UI Anti-Pattern** warned against in Evans DDD Ch 4 (PDF pp. 57–59)?",
        ),
        options: [
          t("ইউজার ইন্টারফেসে ডার্ক মোড ও কীবোর্ড শর্টকাট যোগ করা", "Adding dark mode and keyboard shortcuts to the UI"),
          t("ব্যাকএন্ডে রেসপন্স ক্যাশিং করা", "Caching API responses on the server"),
          t("সমস্ত বিজনেস লজিক ও ডেটাবেস কুয়েরি সরাসরি UI স্ক্রিন/বাটন হ্যান্ডলারের ভেতরে লিখে ফেলা — ফলে ডোমেইন লজিক পুনরায় ব্যবহার, টেস্ট বা রিফ্যাক্টর করা প্রায় অসম্ভব হয়ে পড়ে!", "Embedding business rules and direct DB calls straight inside UI screens/handlers, making the domain impossible to reuse, test, or evolve cleanly"),
          t("UI ও API-এর মধ্যে JSON ব্যবহার করা", "Passing JSON DTOs between UI and backend"),
        ],
        correctIndex: 2,
        explanation: t(
          "ছোট, স্বল্পস্থায়ী CRUD প্রোটোটাইপে Smart UI দ্রুত কাজ করলেও জটিল ডোমেইনে এটি Layered Architecture-এর সব সুবিধা ধ্বংস করে।",
          "Smart UI speeds up tiny throwaway CRUD forms, but on complex domains it collapses layering, kills testability, and breeds fragile duplicated rules.",
        ),
      },
      {
        id: "ddd-tac-q6",
        question: t(
          "Value Object-কে **Immutable (অপরিবর্তনীয়)** রাখার প্রধান ইঞ্জিনিয়ারিং সুবিধা কী?",
          "What is the main engineering benefit of keeping DDD **Value Objects immutable**?",
        ),
        options: [
          t("এতে CPU আর কোনো মেমোরি ব্যবহার করে না", "It uses zero CPU and memory"),
          t("শেয়ারিংয়ে কোনো অপ্রত্যাশিত **aliasing/side-effect বাগ** হয় না — `a` থেকে `b` কপি বা শেয়ার করলে অন্য কোনো কোড নিঃশব্দে `a`-র মান বদলে দিতে পারে না!", "It eliminates **aliasing/side-effect bugs**: sharing a `Money` or `Address` across objects is safe because no caller can mutate it underneath another"),
          t("এতে SQL-এ কোনো কলাম তৈরি করতে হয় না", "It removes the need for database columns"),
          t("এটি Value Object-কে স্বয়ংক্রিয়ভাবে গ্লোবাল সিঙ্গেলটন বানিয়ে দেয়", "It forces every Value Object to become a global singleton"),
        ],
        correctIndex: 1,
        explanation: t(
          "Immutable `Money(500, \"BDT\")` নিরাপদে মেমোরিতে শেয়ার বা ক্যাশ করা যায় এবং `Add()` সবসময় একটি নতুন মান রিটার্ন করে — ফলে মাল্টি-থ্রেড কোডেও রেস-ফ্রি থাকে!",
          "Immutability makes Value Objects safe to pass, share, copy, and cache—even across threads—without defensive cloning.",
        ),
      },
    ],
    furtherReading: [
      {
        title: "Domain-Driven Design: Tackling Complexity in the Heart of Software (Final Manuscript, 2003)",
        author: "Eric Evans",
        section: t(
          "Ch 2: Ubiquitous Language (PDF পৃ. ২৫–৩১), Ch 4: Layered Architecture ও Smart UI (PDF পৃ. ৫১–৫৯), Ch 5: Entities, Value Objects ও Services (PDF পৃ. ৬৫–৭৮), Ch 6: Aggregates, Factories ও Repositories (PDF পৃ. ৮৯–১১২), Ch 10: Supple Design (PDF পৃ. ১৬০–২০৬)",
          "Ch 2: Ubiquitous Language (PDF pp. 25–31), Ch 4: Layered Architecture & Smart UI (PDF pp. 51–59), Ch 5: Entities, Value Objects & Services (PDF pp. 65–78), Ch 6: Aggregates, Factories & Repositories (PDF pp. 89–112), Ch 10: Supple Design (PDF pp. 160–206)",
        ),
      },
      {
        title: "Designing Data-Intensive Applications (DDIA, 2017 Final Ed.)",
        author: "Martin Kleppmann",
        section: t(
          "Ch 11: Event Sourcing (DDD কমিউনিটির ইভেন্ট-সোর্সিং উল্লেখ — PDF পৃ. ৪৭৯)",
          "Ch 11: Event Sourcing (DDD origin of event sourcing & immutable logs — PDF p. 479)",
        ),
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে: Tactical DDD-র ৫টি মূল ব্লক", "Before You Start: 5 Tactical DDD Building Blocks"),
        intro: t("এই পাঁচটি ব্লক পরিষ্কার থাকলে বড় বিজনেস ডোমেইনও খেলার ছলে মডেল করতে পারবে।", "Anchor yourself in these five modeling blocks before crafting domain code."),
        terms: [
          { term: "Ubiquitous Language", meaning: t("ব্যবসায়ী ও ডেভেলপারদের একক, ভাগ করা ভাষা — যা সরাসরি কোডের নামেও প্রতিফলিত।", "One shared team vocabulary uniting conversations, specs, and actual code identifiers.") },
          { term: "Entity", meaning: t("ধারাবাহিক পরিচয় (Identity) দিয়ে চিহ্নিত অবজেক্ট, অ্যাট্রিবিউট বদলালেও একই থাকে।", "Object defined by a persistent thread of identity rather than its current attributes.") },
          { term: "Value Object", meaning: t("আইডি-বিহীন, অপরিবর্তনীয় ও মান-ভিত্তিক তুলনাযোগ্য ধারণা (`Money`, `Coordinates`)।", "Identity-less, immutable object compared strictly by its attribute values.") },
          { term: "Aggregate Root", meaning: t("কনসিস্টেন্সি বাউন্ডারির একমাত্র গেটকিপার Entity — সব ইনভ্যারিয়েন্ট রক্ষা করে।", "Single entry-point Entity owning a cluster of objects and enforcing transactional invariants.") },
          { term: "Repository", meaning: t("ইন-মেমোরি কালেকশনের মতোই Aggregate Root খুঁজে আনা ও সেভ করার অ্যাবস্ট্রাকশন।", "Collection-like abstraction retrieving and persisting Aggregate Roots without exposing SQL.") },
        ],
      },
      naiveExample: {
        heading: t("নাইভ কোড: অ্যানিমিক মডেল + সরাসরি চাইল্ড মিউটেশন", "Naive Code: Anemic Model & Broken Aggregate Boundary"),
        intro: t("অনেক প্রজেক্টে `Order` কেবল ডেটার পাত্র (getter/setter), আর যেকোনো সার্ভিস সরাসরি ভেতরের লিস্ট ঘাঁটে — ফলে ইনভ্যারিয়েন্ট ভেঙে যায়:", "When `Order` is just a bag of public setters, invariants vanish across callers:"),
        lang: "csharp",
        code: `public class Order {
    public decimal Total { get; set; }
    public string Status { get; set; } = "DRAFT";
    public List<OrderLine> Lines { get; set; } = new();
}
// Caller A forgets to recompute Total; Caller B edits an already SHIPPED order!
order.Lines.Add(new OrderLine { Price = 500 });
// order.Total is still 0 — AND status was "SHIPPED"!`,
        output: `DB stores Status="SHIPPED", 1 line worth 500, Total=0 -> Silent accounting corruption!`,
        whyItFailed: [
          t("`public set` থাকায় `Lines` আর `Total`-এর মধ্যকার ইনভ্যারিয়েন্ট যেকোনো জায়গা থেকে ভাঙা যায়।", "Public setters let callers change `Lines` without updating `Total`."),
          t("`'SHIPPED'` অবস্থায় অর্ডারে নতুন লাইন যোগ হওয়া ঠেকানোর কোনো একক গেটকিপার নেই।", "Nothing prevents adding lines after shipping."),
          t("স্ট্রিং `'SHIPPED'` ও `decimal Price` (কারেন্সিহীন) টাইপো ও কারেন্সি-মিসম্যাচ বাগ লুকিয়ে রাখে।", "Raw strings and bare decimals hide typos and currency mismatches."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: প্রিমিটিভ বদলে Value Object (`Money`) বানাও", "Step 1: Replace Bare Primitives With Value Objects"),
          explain: t("কারেন্সি ছাড়া `decimal Price` মানেই নীরব বিপদ — `Money` তৈরি করলে ভিন্ন কারেন্সি যোগ করাই অসম্ভব হয়ে যাবে।", "Wrap amount + currency into an immutable `Money` type so invalid math fails loudly."),
          lang: "csharp",
          code: `public readonly record struct Money(decimal Amount, string Currency)
{
    public Money Add(Money other) =>
        Currency == other.Currency
            ? new(Amount + other.Amount, Currency)
            : throw new InvalidOperationException("Currency mismatch");
}`,
          output: `new Money(10, "USD").Add(new Money(5, "EUR")) -> throws InvalidOperationException`,
          breakdown: [
            t("ভিন্ন মুদ্রা যোগ করার বাগটি এখনই ধরা পড়বে, বিলিং রিপোর্টে নয়!", "Invalid cross-currency arithmetic fails immediately at the domain boundary."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: `public set` বন্ধ করে Aggregate Root মেথড লেখো", "Step 2: Lock State Behind Aggregate Root Behavior"),
          explain: t("লিস্টকে `private` করে `AddLine()` ও `Submit()` মেথডে সব ইনভ্যারিয়েন্ট একসাথে যাচাই করো।", "Hide mutable fields and force every transition through meaningful domain verbs."),
          lang: "rust",
          code: `impl Order {
    fn add_line(&mut self, price: Money) -> Result<(), &'static str> {
        if self.submitted { return Err("locked"); }
        self.total = self.total.try_add(&price)?;
        self.lines.push(price);
        Ok(())
    }
}`,
          output: `Total and lines always stay in sync; submitted orders reject edits.`,
          breakdown: [
            t("এখন পুরো কোডবেস জুড়ে খোঁজা লাগবে না কে `Total` আপডেট করতে ভুলেছে!", "No caller can forget to recalculate `Total`—the root guarantees it."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: Repository ইন্টারফেসে Aggregate Root রিটার্ন করো", "Step 3: Persist Whole Aggregates via Repository"),
          explain: t("চাইল্ড টেবিলের জন্য আলাদা `OrderLineRepository` নয় — কেবল Root (`Order`)-এর জন্য `IOrderRepository` রাখো।", "Create repositories only for Aggregate Roots, keeping persistence atomic per boundary."),
          lang: "c",
          code: `// Repository contract operates strictly on the Aggregate Root (Order):
typedef struct OrderRepository {
    bool (*load_by_id)(void *ctx, uint64_t id, Order *out);
    bool (*save)(void *ctx, const Order *order);
} OrderRepository;`,
          output: `Application layer loads Order -> calls order_add_line -> saves Order -> commits tx.`,
          breakdown: [
            t("ডোমেইন লেয়ারে কোনো SQL নেই — ইউনিট টেস্টে সহজেই ইন-মেমোরি Repository বসানো যায়!", "Decoupling storage behind the root contract makes fast in-memory domain tests effortless."),
          ],
        },
      ],
      symbolWarning: {
        title: t("সতর্কতা: Tactical DDD-র ৩টি সাধারণ ফাঁদ", "Warning: 3 Common Tactical DDD Mistakes"),
        items: [
          {
            symbol: "Huge God Aggregate",
            context: t("একই Aggregate-এ হাজার হাজার চাইল্ড (যেমন `Customer -> AllOrders`) রাখা", "Stuffing unbounded collections inside one root"),
            meaning: t("একজন গ্রাহকের একটি নতুন অর্ডার যোগ করতে গিয়ে ৫,০০০ পুরোনো অর্ডার লোড ও লক হবে! ছোট Aggregate রাখো ও ID দিয়ে লিঙ্ক করো।", "Unbounded aggregates kill throughput and cause constant optimistic-lock collisions."),
          },
          {
            symbol: "OrderLineRepository",
            context: t("Aggregate-এর ভেতরের চাইল্ড Entity-র জন্য আলাদা রিপোজিটরি", "Giving non-root entities their own repositories"),
            meaning: t("এতে Root-এর ইনভ্যারিয়েন্ট এড়িয়ে সরাসরি চাইল্ড বদলানোর দরজা খুলে যায়। রিপোজিটরি কেবল **Root**-এর জন্যই হবে!", "Direct child repositories let callers bypass Root invariants completely."),
          },
          {
            symbol: "Anemic Domain Model",
            context: t("Entity-তে কেবল getter/setter রেখে সব লজিক `*Manager` ক্লাসে রাখা", "Data-bag entities paired with giant service scripts"),
            meaning: t("এতে OOP আর DDD-র মূল শক্তি হারিয়ে যায়; নিয়ম ও ডেটা একসাথে Aggregate-এ রাখাই আসল লক্ষ্য।", "Procedural service scripts scatter invariants across files and erode Ubiquitous Language."),
          },
        ],
      },
      expressionInspector: [
        {
          expr: "Entity A == Entity B",
          type: "bool (Identity Equality)",
          value: "A.id == B.id",
          explanation: t("অন্য সব ফিল্ড বদলে গেলেও শুধু `Id` এক হলেই দুটি রেফারেন্স একই Entity বোঝায়।", "Continuity of identity outweighs mutable attribute differences."),
        },
        {
          expr: "ValueObject A == ValueObject B",
          type: "bool (Structural Equality)",
          value: "all fields equal",
          explanation: t("সব অ্যাট্রিবিউট সমান হলেই দুটি Value Object সমান — আলাদা ID লাগে না।", "No key or lifecycle tracking required; two equal `Money` instances are interchangeable."),
        },
        {
          expr: "1 Tx == 1 Aggregate Root",
          type: "Design Heuristic",
          value: "Eventual consistency across roots",
          explanation: t("একটি ট্রানজ্যাকশনে একটি Root আপডেট করে Domain Event পাঠালে কনটেনশন সর্বনিম্ন থাকে।", "Protects strict invariants locally while scaling smoothly across aggregates."),
        },
      ],
      traps: [
        {
          title: t("ফাঁদ ১: ডেটাবেস লক ছাড়াই এক ট্রানজ্যাকশনে একাধিক Aggregate বদলানো", "Trap 1: Giant Transactions Touching Many Aggregates"),
          severity: "perf",
          lang: "csharp",
          incorrectCode: `// Updating Customer, Inventory, LoyaltyPoints, Shipping & Invoice inside one giant lock!`,
          errorOutput: `Frequent deadlocks & p99 latency spikes during flash sales!`,
          correctCode: `// Commit ONLY the Order aggregate, emit OrderSubmitted event via outbox/queue:
order.Submit();
repo.Save(order);
await uow.CommitAsync();`,
          explanation: t("সব Aggregate এক লকে বাঁধলে থ্রুপুট ভেঙে পড়ে। প্রকৃত জরুরি ইনভ্যারিয়েন্টই কেবল এক Aggregate-এ রাখো, বাকিটা Event-এ সিঙ্ক করো।", "Design smaller consistency boundaries and coordinate cross-aggregate reactions asynchronously."),
        },
        {
          title: t("ফাঁদ ২: `Order` এর ভেতর সরাসরি Mutable `Customer` রেফারেন্স রাখা", "Trap 2: Cross-Aggregate Object Reference Leaks"),
          severity: "crash",
          lang: "rust",
          incorrectCode: `struct Order { id: u64, customer: Customer } // Can mutate customer inside order!`,
          errorOutput: `Accidental customer credit-limit mutation while drafting a cancelled order!`,
          correctCode: `struct CustomerId(u64);
struct Order { id: OrderId, customer_id: CustomerId } // Reference strictly by ID!`,
          explanation: t("ID দিয়ে রেফারেন্স রাখলে Aggregate বাউন্ডারি পরিষ্কার ও নিরাপদ থাকে।", "ID-only references keep object graphs shallow and invariants strictly isolated."),
        },
        {
          title: t("ফাঁদ ৩: C struct-এ `memcmp` দিয়ে Value Object তুলনা করা", "Trap 3: Comparing C Struct Value Objects With `memcmp`"),
          severity: "security",
          lang: "c",
          incorrectCode: `// Padding bytes after currency[4] / uint8_t fields hold uninitialized garbage!
bool same = (memcmp(&money_a, &money_b, sizeof(Money)) == 0);`,
          errorOutput: `Two equal Money values return FALSE because stack padding bytes differ!`,
          correctCode: `bool money_eq(Money a, Money b) {
    return a.minor_units == b.minor_units && strncmp(a.currency, b.currency, 3) == 0;
}`,
          explanation: t("C-তে struct alignment padding-এ র‍্যান্ডম বাইট থাকতে পারে — তাই ফিল্ড ধরে স্পষ্ট ইকুয়ালিটি ফাংশন লেখো!", "Uninitialized padding bytes make `memcmp` unreliable for C Value Objects—compare field by field."),
        },
      ],
      advancedDive: {
        heading: t("ডিপ ডাইভ: Supple Design, Specification ও CQRS-এর সূচনা", "Deep Dive: Supple Design, Specifications & The Path to CQRS"),
        intro: t("Tactical ব্লকগুলো আয়ত্তে এলে Evans-এর Part III (Ch 9–10) শেখায় কীভাবে মডেলকে 'নমনীয়' (*supple*) বানাতে হয়:", "Once the core blocks click, Evans Part III teaches how to refine models until they are genuinely *supple*:"),
        blocks: [
          {
            title: t("১. Side-Effect-Free Functions ও Intention-Revealing Interfaces (PDF pp. 160–175)", "1. Intention-Revealing Interfaces & Pure Functions (PDF pp. 160–175)"),
            body: t("মেথডের নাম পড়লেই যেন বোঝা যায় এটি *কী করে* (কীভাবে করে নয়!)। আর হিসাবমূলক ফাংশনগুলোকে (যেমন `tax`, `discount`, `route_cost`) সাইড-ইফেক্ট মুক্ত রাখলে সেগুলো টেস্ট করা, কম্পোজ করা ও নিরাপদে কল করা অত্যন্ত সহজ হয়ে যায়।", "Name operations for *what* they accomplish in domain terms, and isolate calculations in pure, side-effect-free functions so callers combine them fearlessly."),
          },
          {
            title: t("২. Specification প্যাটার্ন (Ch 9–10, PDF pp. 193–200)", "2. Explicit Domain Rules via Specification (PDF pp. 193–200)"),
            body: t("জটিল ব্যবসায়িক যোগ্যতা (যেমন 'গ্রাহকের VIP স্ট্যাটাস + গত ৩০ দিনে রিফান্ড নেই + পেমেন্ট ভেরিফায়েড') `if`-এর জঞ্জালে না রেখে একটি স্পষ্ট **Specification** অবজেক্টে (`EligibleForExpressShipping`) বসাও — যাতে তা ভ্যালিডেশন ও ফিল্টারিং দুই জায়গাতেই পুনর্ব্যবহার করা যায়!", "Turn buried boolean conditions into explicit named **Specifications** that can be composed, tested, and read like legal business rules."),
          },
          {
            title: t("৩. Repository + Read-Model আলাদা হলেই CQRS!", "3. Why Read Queries Eventually Split From Aggregates"),
            body: t("Aggregate মডেল রাইট ইনভ্যারিয়েন্টের জন্য দারুণ, কিন্তু ড্যাশবোর্ডে ১০টি টেবিল জয়েন করে রিপোর্ট দেখাতে এটি ধীর! তাই রিড-কোয়েরির জন্য আলাদা ফ্ল্যাট DTO/ভিউ ব্যবহার করাই হলো আধুনিক CQRS-এর সরল শুরু।", "Aggregates optimize write consistency; flat read-only DTO projections handle dashboards cleanly without corrupting the write model."),
          },
        ],
        checklist: [
          t("সব Entity ও মেথডের নাম কি ডোমেইন এক্সপার্টের ভাষার সাথে মেলে (Ubiquitous Language)?", "Do class and method names mirror real domain expert vocabulary?"),
          t("Value Object-গুলো কি অপরিবর্তনীয় (immutable) এবং মান-ভিত্তিক সমতা যাচাই করে?", "Are Value Objects immutable with explicit value-based equality?"),
          t("Aggregate-এর বাইরে কি চাইল্ড Entity সরাসরি মিউটেট করার কোনো পথ বন্ধ করা আছে?", "Is every state mutation funneled strictly through the Aggregate Root?"),
          t("ডোমেইন লেয়ার কি SQL, HTTP বা UI ফ্রেমওয়ার্ক ডিপেন্ডেন্সি থেকে সম্পূর্ণ মুক্ত?", "Is the Domain Layer completely free of SQL, HTTP, and UI imports?"),
        ],
      },
      practicePrompt: {
        title: t("হাতে-কলমে চ্যালেঞ্জ: BankAccount Aggregate Root", "Hands-On Challenge: Overdraft-Safe BankAccount Aggregate"),
        prompt: t(
          "C#-এ একটি `BankAccount` Aggregate Root লেখো যেখানে `Balance` হবে `private set` `Money` (Value Object), আর `Deposit(Money)` ও `Withdraw(Money)` মেথড থাকবে: ঋণাত্মক/শূন্য অঙ্ক রিজেক্ট করবে, ভিন্ন কারেন্সি রিজেক্ট করবে, এবং পর্যাপ্ত ব্যালেন্স না থাকলে উত্তোলন বন্ধ করবে। প্রতিটি সফল অপারেশনে একটি Domain Event লিস্টে যুক্ত করো।",
          "Implement a `BankAccount` Aggregate Root in C# holding an immutable `Money` balance (`private set`) with `Deposit(Money)` and `Withdraw(Money)` rejecting zero/negative values, currency mismatches, and overdrafts while appending immutable domain events.",
        ),
        hint: t("একটি ছোট `private readonly List<object> _events = new();` রাখো এবং `Money.Amount <= 0` হলে `ArgumentOutOfRangeException` থ্রো করো!", "Keep `_events` private and validate `amount.Amount > 0`, matching currency, and sufficient funds before mutating `Balance`."),
        lang: "csharp",
        sampleSolution: `public readonly record struct Money(decimal Amount, string Currency);
public sealed record FundsWithdrawn(Guid AccountId, Money Amount, Money NewBalance);

public sealed class BankAccount
{
    private readonly List<object> _events = new();
    public Guid Id { get; }
    public Money Balance { get; private set; }
    public IReadOnlyList<object> Events => _events;

    public BankAccount(Guid id, Money initial) { Id = id; Balance = initial; }

    public void Withdraw(Money amount)
    {
        if (amount.Currency != Balance.Currency) throw new InvalidOperationException("Currency mismatch");
        if (amount.Amount <= 0) throw new ArgumentOutOfRangeException(nameof(amount));
        if (amount.Amount > Balance.Amount) throw new InvalidOperationException("Insufficient funds");
        Balance = new Money(Balance.Amount - amount.Amount, Balance.Currency);
        _events.Add(new FundsWithdrawn(Id, amount, Balance));
    }
}`,
      },
      nextBridge: {
        text: t(
          "একটি মডিউলের ভেতর কীভাবে সুন্দর মডেল বানাবে তা শিখলে — কিন্তু যখন ১০টি টিম মিলে একটি বিশাল সিস্টেম বানায়, তখন 'User' বা 'Order' শব্দটির অর্থ সেলস, বিলিং ও শিপিংয়ে আলাদা হয়ে যায়! পরের অধ্যায়ে শিখো **Strategic DDD**: Bounded Contexts, Context Maps, Anti-Corruption Layer ও DDIA Ch 12-এর **Unbundling Databases**!",
          "You've mastered modeling inside one boundary—now what happens when ten teams share words like 'Product' or 'Customer' with conflicting meanings? Next up: **Strategic DDD**—Bounded Contexts, Context Maps, Anti-Corruption Layers & DDIA Ch 12 **Unbundling Databases**.",
        ),
        nextSlug: "ddd-strategic-bounded-contexts",
        nextTitle: t("Strategic DDD: Bounded Contexts, ACL ও Unbundling", "Strategic DDD: Bounded Contexts, ACL & Unbundling"),
      },
    },
  },

  // =========================================================================
  // LESSON 703: ddd-strategic-bounded-contexts
  // =========================================================================
  {
    slug: "ddd-strategic-bounded-contexts",
    stageId: 6,
    order: 703,
    codeMode: "tri-lang",
    title: t(
      "Strategic DDD: Bounded Contexts, Context Maps, Subdomains ও DDIA Unbundling Databases",
      "Strategic DDD: Bounded Contexts, Context Maps, Subdomains & DDIA Unbundling Databases",
    ),
    shortTitle: t("Bounded Contexts ও Context Maps", "Bounded Contexts & Context Maps"),
    summary: t(
      "বড় প্রজেক্টে পুরো কোম্পানির জন্য 'একটিই বিশাল ইউনিক মডেল' বানানোর চেষ্টা সবসময় ব্যর্থ হয়! Eric Evans-এর *Domain-Driven Design* Part IV (PDF pp. 235–296) থেকে শিখো **Bounded Context**, ৭টি **Context Map** প্যাটার্ন (*Shared Kernel*, *Customer-Supplier*, *Conformist*, *Anti-Corruption Layer*, *Separate Ways*, *Open Host Service*, *Published Language*), এবং **Core বনাম Supporting বনাম Generic Subdomains**। সাথে DDIA Ch 12 (PDF pp. 511–536) থেকে দেখো কীভাবে **Unbundling Databases** ও ইভেন্ট-লগ কনটেক্সটগুলোর মধ্যে রিলায়েবল ডেটা ইন্টিগ্রেশন ঘটায়।",
      "Trying to force one giant enterprise-wide model always fractures. From Eric Evans's *Domain-Driven Design* Part IV (PDF pp. 235–296), master **Bounded Contexts**, all 7 **Context Map** patterns (**Shared Kernel**, **Customer-Supplier**, **Conformist**, **Anti-Corruption Layer**, **Separate Ways**, **Open Host Service**, **Published Language**), and **Core vs. Supporting vs. Generic Subdomains**—paired with **DDIA Ch 12's Unbundling Databases** and idempotent event-log integration.",
    ),
    readMinutes: 30,
    difficulty: "Advanced",
    prerequisites: ["ddd-tactical-entities-aggregates"],
    whyItMatters: t(
      "মাইক্রোসার্ভিস বা মডুলার মনোলিথ — দুটোই ব্যর্থ হয় যদি বাউন্ডারি ভুল জায়গায় টানা হয়! **Bounded Context** তোমাকে শেখায় কোথায় মডেলের সীমানা টানবে, **Anti-Corruption Layer** লেগ্যাসি কোডের বিষ থেকে তোমার নতুন ডিজাইনকে বাঁচায়, **Subdomain Distillation** বলে তোমার সেরা ইঞ্জিনিয়ারদের কোথায় বিনিয়োগ করবে, আর **DDIA Unbundling** দেখায় কীভাবে ভঙ্গুর 2PC ছাড়াই কনটেক্সটগুলোর মধ্যে ডেটা সিঙ্ক রাখবে।",
      "Microservices and modular monoliths alike crumble when boundaries are drawn carelessly. **Bounded Contexts** tell you where models split, **Anti-Corruption Layers** shield clean code from legacy swamps, **Subdomain Distillation** focuses top talent where competitive advantage lives, and **DDIA Unbundling** syncs contexts via durable logs instead of brittle 2PC transactions.",
    ),
    mentalModel: {
      heading: t(
        "জীবকোষের ঝিল্লি (Cell Membrane)-র মতোই প্রতিটি Bounded Context তার নিজস্ব মডেলের বিশুদ্ধতা রক্ষা করে!",
        "Like a Cell Membrane, Each Bounded Context Protects the Purity of Its Own Model",
      ),
      paragraphs: [
        t(
          "Eric Evans এক অসাধারণ উপমা দিয়েছেন (Ch 14, PDF pp. 238–239): *'Cells can exist because their membranes define what is in and out and determine what can pass.'* একটি ই-কমার্স কোম্পানিতে `'Customer'` শব্দটির অর্থ ৩ জায়গায় ৩ রকম! **Sales** কনটেক্সটে সে একজন লিড ও ক্রেডিট স্কোরধারী ক্রেতা; **Billing** কনটেক্সটে সে ট্যাক্স-আইডি ও ইনভয়েস ঠিকানা; আর **Shipping** কনটেক্সটে সে কেবল প্রাপকের নাম, ফোন ও ডেলিভারি লোকেশন! সবাইকে জোর করে একটি ৫০-কলামের `MegaCustomer` ক্লাসে ঢোকালে কোড জগাখিচুড়ি হয়ে যায়। তাই **Bounded Context** কোডবেস, ডেটাবেস স্কিমা এবং **টিম অর্গানাইজেশনের** স্পষ্ট সীমানা টানে: *সীমানার ভেতরে মডেল একক ও বিশুদ্ধ; সীমানা পার হতে হলে স্পষ্ট অনুবাদ (translation)!*",
          "Eric Evans opens Bounded Contexts with a biology metaphor (Ch 14, PDF pp. 238–239): *cells survive because membranes define what belongs inside and what may pass.* In e-commerce, `Product` means catalog SEO copy in **Discovery**, pricing/tax rules in **Billing**, and box weight/bin aisle in **Warehouse**. Forcing all three into one 60-column `MegaProduct` destroys clarity. A **Bounded Context** sets explicit boundaries across code, database schemas, and team ownership: unified language inside, explicit translation across boundaries.",
        ),
        t(
          "একটি বড় সিস্টেমে একাধিক Bounded Context কীভাবে একে অপরের সাথে কথা বলবে? সেটাই আঁকে **Context Map** (PDF pp. 244–265)! Evans সহযোগিতার মাত্রা অনুযায়ী মূল ৭টি সম্পর্ক দেখিয়েছেন: **(১) Shared Kernel** — দুটি ঘনিষ্ঠ টিম মডেলের ছোট অংশ শেয়ার করে (সমন্বয়ের খরচ বেশি); **(২) Customer/Supplier** — ডাউনস্ট্রিম (কাস্টমার) আপস্ট্রিমের (সাপ্লায়ার) সাথে প্রায়োরিটি ঠিক করে; **(৩) Conformist** — আপস্ট্রিম মানতে বাধ্য না হলে অনুবাদের খরচ বাঁচাতে ডাউনস্ট্রিম তাদের মডেলই হুবহু অনুসরণ করে; **(৪) Anti-Corruption Layer (ACL)** — আপস্ট্রিম যদি বাজে বা লেগ্যাসি হয়, তবে মাঝখানে একটি প্রতিরক্ষামূলক অনুবাদক স্তর বসিয়ে নিজের মডেলকে দূষণমুক্ত রাখা হয়! **(৫) Separate Ways** — ইন্টিগ্রেশনের খরচ বেশি হলে আলাদা রাখো; **(৬) Open Host Service (OHS)** — বহু ক্লায়েন্টের জন্য স্পষ্ট API/প্রোটোকল খোলা; এবং **(৭) Published Language** — সবার বোঝার মতো ডকুমেন্টেড ফরম্যাট (যেমন JSON Schema, Protobuf, OpenAPI, CML)!",
          "**Context Maps** (PDF pp. 244–265) explicitly chart how teams and contexts integrate along a spectrum of collaboration: **Shared Kernel** (small tightly coordinated overlap), **Customer/Supplier** (upstream plans with downstream needs), **Conformist** (downstream adopts upstream's model verbatim to skip translation cost), **Anti-Corruption Layer / ACL** (defensive Facade+Adapter shielding clean domain models from messy legacy schemas), **Separate Ways** (skip integration when cost outweighs value), **Open Host Service (OHS)** (well-defined protocol for many consumers), and **Published Language** (shared documented interchange schema like OpenAPI, Protobuf, or Avro).",
        ),
        t(
          "এখন প্রশ্ন: সব Bounded Context-এ কি সমান মেধা ও সময় দেবে? একদমই না! Evans-এর **Distillation** (Ch 15, PDF pp. 280–287) ডোমেইনকে তিন ভাগে ভাগ করে: **(১) Core Domain** — যা তোমার কোম্পানিকে প্রতিযোগীদের চেয়ে আলাদা করে (এখানেই সেরা ইঞ্জিনিয়ারদের রাখো ও কাস্টম রিচ মডেল বানাও!); **(২) Supporting Subdomain** — ব্যবসার জন্য জরুরি কিন্তু প্রতিযোগিতামূলক তফাত গড়ে না (সরল ও মেইনটেনেবল রাখো); এবং **(৩) Generic Subdomain** — যেমন Auth, Time Zones, Email, Payment Gateway — এখানে কখনোই চাকা নতুন করে আবিষ্কার না করে রেডিমেড লাইব্রেরি/SaaS কেনো বা আউটসোর্স করো (Evans-এর টাইমজোন গল্প, PDF p. 287)!",
          "Not every context deserves your best architects. **Distillation** (Ch 15, PDF pp. 280–287) separates: **(1) Core Domain**—your unique competitive differentiator (put your strongest long-term team here and build custom); **(2) Supporting Subdomain**—necessary business glue without competitive magic (keep it simple); and **(3) Generic Subdomain**—commodities like auth, time zones, billing PDFs, or email (buy, adopt standard libraries, or isolate rather than reinventing the wheel; PDF p. 287).",
        ),
        t(
          "কিন্তু আলাদা ডেটাবেস স্কিমাসহ একাধিক কনটেক্সটকে ডেটা-সিঙ্কে রাখবে কীভাবে? এখানেই *DDIA* Ch 12 (PDF pp. 523–536)-এর **Unbundling Databases** এসে Strategic DDD-কে সম্পূর্ণ করে! Kleppmann দুটি পথ দেখান: রিড-কোয়েরি একত্র করতে *Federated Databases*, আর **রাইট সিঙ্ক করতে *Unbundled Databases*** — ঠিক Unix pipe-এর মতো ছোট স্পেশালাইজড টুলকে একটি **Ordered Event Log (Kafka/CDC/Outbox)** ও **Idempotent Consumer** দিয়ে জোড়া লাগানো! এতে ভঙ্গুর ক্রস-সার্ভিস ডিস্ট্রিবিউটেড ট্রানজ্যাকশন (2PC) লাগে না — একটি কনটেক্সট ডাউন থাকলেও বাকিগুলো কাজ চালিয়ে যায় এবং পরে অফসেট ধরে ধরে নিরাপদে ক্যাচ-আপ করে!",
          "Finally, how do separately owned contexts stay synchronized without brittle two-phase commit (2PC)? **DDIA Ch 12** (PDF pp. 523–536) answers with **Unbundling Databases**. Rather than monolithically tying heterogeneous stores (Postgres, Elasticsearch, analytics) in distributed transactions, unify writes through an **ordered asynchronous event log** (CDC / Transactional Outbox) and **idempotent consumers**—mirroring Unix pipes. Contexts stay loosely coupled, absorb peer outages gracefully, and replay events deterministically from offsets.",
        ),
      ],
      analogy: t(
        "একটি আন্তর্জাতিক বিমানবন্দরের ইমিগ্রেশন ও কাস্টমস ডেস্ক (ACL) আর লাগেজ বেল্টের (Event Log) কথা ভাবো! বাইরের দেশ থেকে আসা পাসপোর্ট ও নিয়ম আলাদা (`Legacy/External Context`), কিন্তু কাস্টমস ডেস্ক (`Anti-Corruption Layer`) তা যাচাই-অনুবাদ করে কেবল পরিষ্কার ভিসাযুক্ত তথ্যই দেশের ভেতরে (`Core Domain`) ঢুকতে দেয়। আর বিভিন্ন এয়ারলাইন ও টার্মিনাল একে অপরের সাথে সরাসরি ফাইল না ঘেঁটে একটি কেন্দ্রীয় ডিসপ্লে-ইভেন্ট ফিড (`Published Language + Event Log`) দেখে আপডেট হয়!",
        "Picture airport customs (**ACL**) and departure boards (**Published Language + Event Log**). Foreign documents don't leak raw rules inside domestic operations—customs translates them cleanly at the border. Meanwhile, airlines, ground crews, and travelers read from a shared event stream without locking each other's internal desks.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "তোমার নতুন পরিষ্কার ই-কমার্স `Billing` কনটেক্সটকে একটি ১৫ বছর পুরোনো ERP সিস্টেমের সাথে ইন্টিগ্রেট করতে হবে, যেখানে কাস্টমার আইডিকে বলা হয় `KUNDEN_NR_09` এবং অ্যামাউন্ট আসে পাইপ-সেপারেটেড স্ট্রিং `'BDT|00012500'` আকারে। ERP টিম কোনো API বদলাবে না। তুমি কোন **Context Map** প্যাটার্ন বাছবে — **Conformist** নাকি **Anti-Corruption Layer (ACL)**, এবং কেন?",
        "Your clean new `Billing` context must consume a 15-year-old ERP emitting fields like `KUNDEN_NR_09` and pipe-delimited `'BDT|00012500'`. The ERP team refuses to change. Should you pick **Conformist** or **Anti-Corruption Layer (ACL)**—and why?",
      ),
      answer: t(
        "অবশ্যই **Anti-Corruption Layer (ACL)**! Conformist তখনই ভালো যখন আপস্ট্রিমের মডেল পরিষ্কার ও উন্নত (যেমন একটি ভালো থার্ড-পার্টি SDK) এবং অনুবাদের খরচ বাঁচানো লাভজনক। কিন্তু পুরোনো ERP-র অদ্ভুত নাম ও ফরম্যাট সরাসরি মেনে নিলে তোমার নতুন `Billing` ডোমেইনও দূষিত হয়ে যাবে! ACL মাঝখানে অনুবাদ করে বাইরের জঞ্জালকে সীমানার বাইরেই আটকে দেয়।",
        "Choose an **Anti-Corruption Layer (ACL)**! Conformist pays off only when the upstream model is clean and well-crafted. Adopting cryptic legacy formats directly would corrupt your clean `Billing` domain language; an ACL isolates and translates all legacy quirks at the boundary.",
      ),
    },
    visualizerId: "architecture-layers",
    visualizerIntro: t(
      "নিচের ভিজ্যুয়ালাইজারে দেখো কীভাবে স্পষ্ট বাউন্ডারি এবং অনুবাদক স্তর (ACL / Ports & Adapters) প্রতিটি কনটেক্সটের কোর ডোমেইনকে বাহ্যিক জটিলতা থেকে সুরক্ষিত রাখে।",
      "Visualize how explicit boundaries and adapter layers (ACL / Open Host Service) protect each context's Core Domain from external schema leaks.",
    ),
    codeExample: {
      title: t(
        "Anti-Corruption Layer (C), Idempotent Event-Log Consumer (Rust) ও Legacy Translator + Published Event (C#)",
        "Anti-Corruption Layer (C), Idempotent Event-Log Consumer (Rust) & Published Language Bridge (C#)",
      ),
      description: t(
        "তিন ভাষাতেই Strategic DDD ও DDIA Ch 12-এর মেলবন্ধন দেখো: C-তে লেগ্যাসি ERP স্ট্রিং থেকে ক্লিন ডোমেইন `Invoice` তৈরি (ACL), Rust-এ কনটেক্সটগুলোর মধ্যে Idempotent ইভেন্ট কনজিউমার, এবং C#-এ ACL অনুবাদক + Published Language DTO।",
        "Bridge Strategic DDD and DDIA Ch 12 across three languages: a C Anti-Corruption Layer parsing cryptic ERP records, a Rust idempotent cross-context event consumer, and a C# ACL emitting a clean Published Language event.",
      ),
      c: {
        code: `#include <stdio.h>
#include <stdint.h>
#include <stdbool.h>
#include <string.h>
#include <stdlib.h>

// Legacy external ERP payload (cryptic, outside our control)
typedef struct {
    const char *kunden_nr_09;
    const char *amt_pipe; // e.g. "BDT|12500"
} LegacyErpRecord;

// Clean Core Domain model inside our Billing Bounded Context
typedef struct {
    uint64_t customer_id;
    char currency[4];
    int64_t minor_units;
} BillingCharge;

// Anti-Corruption Layer (Evans DDD Ch 14, p. 257): shields Billing from ERP format leaks!
bool acl_translate_erp_charge(const LegacyErpRecord *raw, BillingCharge *out) {
    if (!raw || !raw->kunden_nr_09 || !raw->amt_pipe) return false;
    const char *sep = strchr(raw->amt_pipe, '|');
    if (!sep || (sep - raw->amt_pipe) != 3) return false;

    out->customer_id = strtoull(raw->kunden_nr_09, NULL, 10);
    memcpy(out->currency, raw->amt_pipe, 3);
    out->currency[3] = '\\0';
    out->minor_units = strtoll(sep + 1, NULL, 10);
    return out->customer_id > 0 && out->minor_units >= 0;
}

int main(void) {
    LegacyErpRecord legacy = { "90042", "BDT|12500" };
    BillingCharge clean;
    if (acl_translate_erp_charge(&legacy, &clean)) {
        printf("Clean charge: customer=%llu amount=%lld %s\\n",
               (unsigned long long)clean.customer_id,
               (long long)clean.minor_units,
               clean.currency);
    }
    return 0;
}`,
        note: t(
          "`kunden_nr_09` বা `amt_pipe` শব্দগুলো `acl_translate_erp_charge`-এর ভেতরেই আটকে থাকে — কোর `BillingCharge` ডোমেইন পুরোপুরি পরিষ্কার!",
          "Cryptic field names like `kunden_nr_09` never escape the ACL boundary; downstream Billing code touches only clean `BillingCharge` values.",
        ),
        runCmd: "gcc -O2 -Wall ddd_acl.c -o ddd_acl && ./ddd_acl",
      },
      rust: {
        code: `use std::collections::HashSet;

// Published Language event flowing through an unbundled event log (DDIA Ch 12, p. 524)
#[derive(Debug, Clone)]
struct OrderPaidV1 {
    event_id: u64,   // Enables idempotency across retries & replays!
    order_id: u64,
    sku: &'static str,
}

// Downstream Warehouse Bounded Context — owns its own local state & dedup set
struct WarehouseConsumer {
    processed_events: HashSet<u64>,
    reserved_count: u32,
}

impl WarehouseConsumer {
    fn new() -> Self {
        Self { processed_events: HashSet::new(), reserved_count: 0 }
    }

    // Idempotent handler: duplicate deliveries during network retries are harmless!
    fn handle_order_paid(&mut self, ev: &OrderPaidV1) -> &'static str {
        if !self.processed_events.insert(ev.event_id) {
            return "SKIPPED_DUPLICATE";
        }
        self.reserved_count += 1;
        "RESERVED_STOCK"
    }
}

fn main() {
    let mut wh = WarehouseConsumer::new();
    let ev = OrderPaidV1 { event_id: 7001, order_id: 42, sku: "BOOK-DDIA" };
    println!("1st delivery: {} (reserved={})", wh.handle_order_paid(&ev), wh.reserved_count);
    println!("Retry delivery: {} (reserved={})", wh.handle_order_paid(&ev), wh.reserved_count);
}`,
        note: t(
          "2PC-র বদলে Unbundled Event Log + Idempotent Consumer: একই ইভেন্ট নেটওয়ার্ক রিট্রাইয়ে দুবার এলেও `processed_events` তা নিরাপদে উপেক্ষা করে — ডাবল স্টক রিজার্ভ হয় না!",
          "Instead of fragile cross-service 2PC, `OrderPaidV1` flows over an ordered log; tracking `event_id` makes retries and replays strictly idempotent.",
        ),
        runCmd: "rustc unbundled_consumer.rs && ./unbundled_consumer",
      },
      csharp: {
        code: `using System;

// Upstream Open Host Service / Legacy payload
public sealed record LegacyShipmentDto(string TRK_NO, string DEST_CITY, int WT_GRAMS);

// Published Language contract exposed to downstream Notification/Analytics contexts
public sealed record ParcelDispatchedEvent(string TrackingId, string DestinationCity, double WeightKg);

// Anti-Corruption Layer translating upstream jargon into clean Shipping domain language
public sealed class ShippingAclTranslator
{
    public ParcelDispatchedEvent Translate(LegacyShipmentDto raw)
    {
        if (string.IsNullOrWhiteSpace(raw.TRK_NO) || raw.WT_GRAMS <= 0)
            throw new ArgumentException("Invalid legacy shipment payload");
        return new ParcelDispatchedEvent(
            TrackingId: raw.TRK_NO.Trim().ToUpperInvariant(),
            DestinationCity: raw.DEST_CITY.Trim(),
            WeightKg: raw.WT_GRAMS / 1000.0);
    }
}

public static class Program
{
    public static void Main()
    {
        var acl = new ShippingAclTranslator();
        var clean = acl.Translate(new LegacyShipmentDto(" trk-991 ", "Dhaka", 2500));
        Console.WriteLine($"Published event: {clean}");
    }
}`,
        note: t(
          "একই ফ্লোতে দুটি Strategic প্যাটার্ন: ভেতরে ঢুকতে **ACL** লেগ্যাসি ডেটাকে শুদ্ধ করে, আর বাইরে বেরোতে **Published Language (`ParcelDispatchedEvent`)** অন্য কনটেক্সটগুলোকে পরিষ্কার কন্ট্রাক্ট দেয়।",
          "Two strategic patterns cooperate cleanly: an ACL sanitizes inbound legacy data, and a versioned Published Language DTO decouples downstream consumers.",
        ),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: t("একটি Enterprise = একটি মডেল নয়, বরং একাধিক Bounded Context", "Multiple Bounded Contexts Beat One Mega-Model"),
        detail: t(
          "কোডবেস, ডেটাবেস স্কিমা ও টিমের মালিকানা মিলিয়ে সীমানা টানো; সীমানার ভেতরে ভাষা একক ও বিশুদ্ধ, বাইরে অনুবাদ স্পষ্ট।",
          "Align context boundaries with language, schemas, and team ownership. Keep models pure inside; translate explicitly outside.",
        ),
      },
      {
        title: t("Context Map-এর ৭টি সম্পর্ক সহযোগিতা ও শক্তির ভারসাম্য দেখায়", "Context Maps Clarify Cross-Team Power & Coupling"),
        detail: t(
          "সহযোগিতা উচ্চ হলে Shared Kernel বা Customer/Supplier; আপস্ট্রিম ভালো হলে Conformist; আপস্ট্রিম বাজে হলে ACL; আর বহু ক্লায়েন্ট হলে OHS + Published Language!",
          "Pick Shared Kernel or Customer/Supplier for tight allies, Conformist for great off-the-shelf models, ACL against legacy swamps, Separate Ways when independent, and OHS + Published Language for many consumers.",
        ),
      },
      {
        title: t("Core Domain-এ সেরা মেধা, Generic Subdomain-এ Buy/Reuse", "Invest Top Talent in Core, Reuse Generic Subdomains"),
        detail: t(
          "ব্যবসার প্রতিযোগিতামূলক সুবিধায় (Core) কাস্টম বিনিয়োগ করো; Auth বা TimeZone-এর মতো Generic কাজে চাকা পুনরাবিষ্কার কোরো না।",
          "Reserve deep custom modeling for your Core Domain; adopt proven off-the-shelf solutions for Generic Subdomains.",
        ),
      },
      {
        title: t("DDIA Unbundling: 2PC নয়, Event Log + Idempotent Consumer", "Unbundle Heterogeneous Writes With Event Logs"),
        detail: t(
          "ভিন্ন প্রযুক্তির ডেটাবেস ও কনটেক্সট সিঙ্ক রাখতে ক্রস-সার্ভিস 2PC-র বদলে অ্যাসিঙ্ক্রোনাস অর্ডার্ড লগ ও ইডেমপোটেন্ট কনজিউমার ব্যবহার করো।",
          "Prefer durable event logs with idempotent consumers over cross-system distributed transactions to keep bounded contexts resilient.",
        ),
      },
    ],
    tradeoffs: [
      {
        label: t("Published Language / স্কিমা বিবর্তন", "Published Language Serialization"),
        c: t("কমপ্যাক্ট বাইনারি/Protobuf-C, তবে ভার্সন চেক ও বাউন্ড চেক ম্যানুয়াল", "Fast compact structs/Protobuf-C, manual bounds & version hygiene"),
        rust: t("`serde` + স্ট্রং এনুম + `#[non_exhaustive]` ফরওয়ার্ড-কম্প্যাটিবিলিটি নিশ্চিত করে", "`serde` + strongly typed enums + `#[non_exhaustive]` guard evolution"),
        csharp: t("`record` DTO + OpenAPI/Protobuf জেনারেটর — টিম ইন্টিগ্রেশন অতি দ্রুত", "Immutable `record` DTOs + OpenAPI/Protobuf codegen speed up teams"),
      },
      {
        label: t("Shared Kernel বনাম ACL খরচ", "Shared Kernel vs. ACL Overhead"),
        c: t("শেয়ার্ড হেডার (`common.h`) দ্রুত, কিন্তু ABI বদলালে সব কনটেক্সট রি-কম্পাইল করতে হয়", "Shared `.h` headers couple ABI rebuilds across contexts"),
        rust: t("ওয়ার্কস্পেস ক্রেট শেয়ার সহজ, তবে পাবলিক API কমিয়ে আলাদা মডিউল রাখাই স্বাস্থ্যকর", "Cargo workspaces make sharing easy—resist leaking internal types across contexts"),
        csharp: t("শেয়ার্ড NuGet প্যাকেজে ভার্সন ড্রিফ্ট হতে পারে; ACL দিলে ডিপ্লয়মেন্ট স্বাধীন থাকে", "Shared NuGet packages risk lockstep deploys; thin ACLs preserve independence"),
      },
      {
        label: t("Unbundled Event Log কনসিস্টেন্সি", "Event-Log Consistency Tradeoff"),
        c: t("কম ওভারহেড অফসেট ট্র্যাকিং; অ্যাডমিনে ডেড-লেটার ও রিপ্লে টুল আলাদা বানাতে হয়", "Minimal overhead offsets; dead-letter & replay tooling must be built"),
        rust: t("শক্তিশালী ইডেমপোটেন্সি ও ব্যাকপ্রেশার চ্যানেল (async streams)", "Safe backpressure channels and rock-solid idempotent state machines"),
        csharp: t("MassTransit/Outbox/Inbox প্যাটার্ন রেডিমেড — শুধু Eventual Consistency UX মানাতে হয়", "Mature Outbox/Inbox ecosystems; UX must embrace brief eventual consistency"),
      },
    ],
    quiz: [
      {
        id: "ddd-str-q1",
        question: t(
          "একটি কোম্পানিতে 'Product' মানে Discovery-তে শিরোনাম/ছবি, Billing-এ ট্যাক্স/দাম, আর Warehouse-এ ওজন/র‍্যাক-নম্বর। সবচেয়ে পরিষ্কার আর্কিটেকচারাল সমাধান কোনটি?",
          "In one company, `Product` means photos/SEO in Discovery, tax/price in Billing, and weight/bin aisle in Warehouse. What is the cleanest strategic DDD solution?",
        ),
        options: [
          t("তিনটি আলাদা **Bounded Context** তৈরি করে প্রতিটিতে নিজস্ব সংক্ষিপ্ত `Product` মডেল রাখা এবং সীমানায় স্পষ্ট ID/Published Language দিয়ে যোগাযোগ করা!", "Define three distinct **Bounded Contexts**, each with a focused `Product` model tailored to its language, connected by IDs and explicit translation/events"),
          t("একটিই ৮০-কলামের গ্লোবাল `MegaProduct` ক্লাস বানিয়ে তিন টিমকে একই ফাইল এডিট করতে বলা", "Merge everything into one 80-column global `MegaProduct` table edited by all teams"),
          t("তিন টিমের জন্য একই নাম নিষিদ্ধ করে `Thing1`, `Thing2`, `Thing3` রাখা", "Ban the word Product and rename them `Thing1`, `Thing2`, `Thing3`"),
          t("সব লজিক একটাই UI কন্ট্রোলারে নিয়ে আসা", "Move all three into a single UI screen"),
        ],
        correctIndex: 0,
        explanation: t(
          "Evans Ch 14 (PDF pp. 238–240): ভিন্ন কনটেক্সটে একই শব্দের ভিন্ন অর্থ থাকা স্বাভাবিক; জোর করে এক মডেলে ঢোকালে অস্পষ্টতা ও বাগ জমে।",
          "Forcing conflicting dialects into one unified model breeds bloated classes and team friction; Bounded Contexts preserve conceptual purity.",
        ),
      },
      {
        id: "ddd-str-q2",
        question: t(
          "কখন **Conformist** প্যাটার্ন (PDF pp. 255–256) একটি **Anti-Corruption Layer (ACL)**-এর চেয়ে ভালো পছন্দ হতে পারে?",
          "When can the **Conformist** pattern (Evans DDD Ch 14, PDF pp. 255–256) be smarter than building a heavy **Anti-Corruption Layer**?",
        ),
        options: [
          t("যখন আপস্ট্রিম একটি ১৫ বছরের অস্পষ্ট ও বাগি লেগ্যাসি মেইনফ্রেম", "Whenever upstream is a cryptic 15-year-old legacy mainframe"),
          t("যখন দুটি টিমই সমান ক্ষমতা নিয়ে প্রতিনিয়ত একই কোড সহ-উন্নয়ন করে", "Whenever two peer teams actively co-edit the exact same domain core"),
          t("যখন আপস্ট্রিমের মডেলটি **ভালোভাবে ডিজাইন করা** (যেমন একটি পরিণত অফ-দ্য-শেলফ লাইব্রেরি/ক্লাউড SDK), ইন্টারফেসটি বড়, এবং আপস্ট্রিম টিম বদলাবে না — তখন অনুবাদক স্তরের খরচ বাঁচিয়ে তাদের মডেলেই চলা সহজ!", "When upstream exposes a **well-crafted model** (e.g., a mature component/SDK) across a large interface and won't customize for you—skipping heavy translation complexity"),
          t("যখন দুটি সিস্টেমের মধ্যে কোনো ডেটা আদান-প্রদানই দরকার নেই", "When no integration is needed at all"),
        ],
        correctIndex: 2,
        explanation: t(
          "Evans-এর সাইডবার *'Following isn't always bad'* (PDF p. 256): মানসম্মত ও বড় ইন্টারফেসওয়ালা কম্পোনেন্টের সাথে জোর করে আলাদা মডেল বানালে অযথা জটিলতা বাড়ে।",
          "Evans notes that conforming to a strong off-the-shelf model often slashes translation effort and pulls your boundary toward a cleaner design.",
        ),
      },
      {
        id: "ddd-str-q3",
        question: t(
          "একটি কার্গো শিপিং কোম্পানিতে **কাস্টম রাউটিং/প্রাইসিং ইঞ্জিন**, **ইউজার লগইন/Auth**, এবং **অভ্যন্তরীণ স্টেশনারি ইনভেন্টরি** — Evans-এর Distillation (Ch 15) অনুযায়ী কোনটি কী?",
          "For a cargo shipping company, classify **(A) custom routing/pricing engine**, **(B) login/Auth**, and **(C) internal office-supply tracking** using DDD Distillation:",
        ),
        options: [
          t("তিনটিই Core Domain — সবগুলো নিজে স্ক্র্যাচ থেকে বানাতে হবে", "All three are Core Domains—build all from scratch"),
          t("A = **Core Domain** (সেরা মেধা ও কাস্টম মডেল), B = **Generic Subdomain** (রেডিমেড/স্ট্যান্ডার্ড সমাধান), C = **Supporting Subdomain** (সরল ও কম খরচের সমাধান)!", "A = **Core Domain** (top talent & custom model), B = **Generic Subdomain** (buy/reuse standard solution), C = **Supporting Subdomain** (keep simple)"),
          t("A = Generic, B = Core, C = Published Language", "A = Generic, B = Core, C = Published Language"),
          t("Auth সবসময় Core Domain কারণ এটি সিকিউরিটি-ক্রিটিক্যাল", "Auth is always Core Domain even if unrelated to shipping differentiation"),
        ],
        correctIndex: 1,
        explanation: t(
          "Evans Ch 15 (PDF pp. 281–287): যেটি ব্যবসার প্রতিযোগিতামূলক তফাত গড়ে সেটিই Core; বাকিগুলোতে (Generic/Supporting) অযথা সেরা ইঞ্জিনিয়ার আটকে রাখা অপচয়।",
          "Important doesn't always mean Core—only the unique differentiator justifying custom investment is Core; Auth and time zones are textbook Generic Subdomains.",
        ),
      },
      {
        id: "ddd-str-q4",
        question: t(
          "অনেক ভিন্ন কনজিউমার টিমের সাথে ডেটা শেয়ার করতে Evans কোন দুটি প্যাটার্ন একসাথে ব্যবহারের পরামর্শ দেন (PDF pp. 263–265)?",
          "Which pair of Context Map patterns (Evans PDF pp. 263–265) lets one upstream service cleanly serve many independent consumer teams?",
        ),
        options: [
          t("Shared Kernel + Smart UI", "Shared Kernel + Smart UI"),
          t("Conformist + Separate Ways", "Conformist + Separate Ways"),
          t("Global Lock + 2PC", "Global Lock + Two-Phase Commit"),
          t("**Open Host Service (OHS)** + **Published Language** — স্পষ্ট প্রোটোকল/API ও সবার বোঝার মতো ডকুমেন্টেড ফরম্যাট (যেমন OpenAPI / Protobuf / JSON Schema)!", "**Open Host Service (OHS)** + **Published Language**—a well-defined protocol plus a documented shared interchange format (e.g., OpenAPI / Protobuf / JSON Schema)"),
        ],
        correctIndex: 3,
        explanation: t(
          "OHS + Published Language ব্যবহার করলে প্রতিটি নতুন কনজিউমারের জন্য আলাদা কাস্টম অনুবাদক বানাতে হয় না — ইকোসিস্টেম দ্রুত স্কেল করে!",
          "Combining OHS with a Published Language replaces N custom one-off translators with one documented public contract.",
        ),
      },
      {
        id: "ddd-str-q5",
        question: t(
          "DDIA Ch 12 (PDF pp. 523–524) অনুযায়ী আলাদা প্রযুক্তির দুটি স্টোরেজ বা কনটেক্সটের মধ্যে (যেমন PostgreSQL → Elasticsearch/Warehouse) রাইট সিঙ্ক করার সবচেয়ে নির্ভরযোগ্য উপায় কী?",
          "Per DDIA Ch 12 (PDF pp. 523–524), what is the most practical and resilient way to synchronize writes across heterogeneous storage systems/contexts (e.g., PostgreSQL → Search Index)?",
        ),
        options: [
          t("প্রতিটি রিকোয়েস্টে ক্রস-সার্ভিস **2PC ডিস্ট্রিবিউটেড ট্রানজ্যাকশন** চালানো", "Running cross-system **2PC distributed transactions** on every user write"),
          t("**Unbundled approach**: একটি অর্ডার্ড অ্যাসিঙ্ক্রোনাস **Event Log** (CDC / Outbox) + **Idempotent Consumer** — যাতে লুজ কাপলিং থাকে এবং একটি সিস্টেম ডাউন থাকলেও ডেটা না হারায়!", "**Unbundled approach**: an ordered asynchronous **event log** (CDC / Outbox) with **idempotent consumers**, keeping components loosely coupled and fault-tolerant"),
          t("রাতে একবার করে দুই ডেটাবেস ম্যানুয়ালি কপি করা", "Manually exporting CSVs once every night"),
          t("ক্লায়েন্ট ব্রাউজার থেকে একই সাথে দুটি আলাদা ডেটাবেসে রাইট পাঠানো (uncoordinated dual writes)", "Having the browser issue uncoordinated dual writes directly to both stores"),
        ],
        correctIndex: 1,
        explanation: t(
          "DDIA PDF p. 524: ভিন্ন টিম ও ভিন্ন প্রযুক্তির মধ্যে কোনো সর্বজনীন ট্রানজ্যাকশন প্রোটোকল না থাকায় লগ-ভিত্তিক ইডেমপোটেন্ট কনজিউমারই বাস্তবে সবচেয়ে শক্তপোক্ত!",
          "Uncoordinated dual writes lose consistency on partial failure, and heterogeneous 2PC is fragile; ordered logs plus idempotent consumers decouple outages cleanly.",
        ),
      },
      {
        id: "ddd-str-q6",
        question: t(
          "**Separate Ways** প্যাটার্ন (PDF p. 261) কখন সেরা আর্কিটেকচারাল সিদ্ধান্ত?",
          "When is the **Separate Ways** pattern (Evans DDD Ch 14, PDF p. 261) the wisest strategic decision?",
        ),
        options: [
          t("যখন দুটি কনটেক্সটের মধ্যে ইন্টিগ্রেশন করার জটিলতা ও খরচ তার ব্যবসায়িক উপকারের চেয়ে অনেক বেশি — তাই ইচ্ছাকৃতভাবে কোনো কাপলিং না রেখে আলাদা কাজ করাই লাভজনক!", "When integration adds more complexity and coupling cost than business value, so deliberately declaring no connection keeps both contexts simpler"),
          t("যখন দুটি কনটেক্সটকে প্রতি মিলিসেকেন্ডে সিঙ্ক্রোনাস রাইট সিঙ্ক করতে হয়", "When two contexts require synchronous lockstep writes every millisecond"),
          t("যখন দুটি টিম একে অপরের সাথে কথা বলতে বিরক্ত হয়, যদিও ডেটা শেয়ার অপরিহার্য", "Whenever two teams dislike talking even though tight integration is mandatory"),
          t("কখনোই নয় — সব সিস্টেমকে সবসময় ইন্টিগ্রেট করতেই হবে", "Never—every enterprise service must always be integrated"),
        ],
        correctIndex: 0,
        explanation: t(
          "*Code Simplicity*-র সূত্রের সাথেও এটি মেলে: অপ্রয়োজনীয় ইন্টিগ্রেশন `E_m` বাড়ায় অথচ `V_f` কম দেয় — আলাদা রাখাই সরল ও বুদ্ধিমানের কাজ!",
          "Skipping low-value integration avoids unnecessary `E_m` coupling and respects both Bounded Contexts' autonomy.",
        ),
      },
    ],
    furtherReading: [
      {
        title: "Domain-Driven Design: Tackling Complexity in the Heart of Software (Final Manuscript, 2003)",
        author: "Eric Evans",
        section: t(
          "Ch 14: Bounded Context (PDF পৃ. ২৩৮–২৪১), Context Map ও ৭টি সম্পর্ক — Shared Kernel, Customer/Supplier, Conformist, ACL, Separate Ways, OHS, Published Language (PDF পৃ. ২৪৪–২৬৫); Ch 15: Distillation — Core Domain ও Generic Subdomains (PDF পৃ. ২৮০–২৮৭)",
          "Ch 14: Bounded Context (PDF pp. 238–241), Context Map & 7 Patterns — Shared Kernel, Customer/Supplier, Conformist, ACL, Separate Ways, OHS, Published Language (PDF pp. 244–265); Ch 15: Distillation — Core Domain & Generic Subdomains (PDF pp. 280–287)",
        ),
      },
      {
        title: "Designing Data-Intensive Applications (DDIA, 2017 Final Ed.)",
        author: "Martin Kleppmann",
        section: t(
          "Ch 12: Data Integration, Federated vs Unbundled Databases, Log-Based Integration ও Loose Coupling (PDF পৃ. ৫১১–৫৩৬)",
          "Ch 12: Data Integration, Federated vs. Unbundled Databases, Log-Based Integration & Loose Coupling (PDF pp. 511–536)",
        ),
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে: Strategic DDD-র ৫টি মানচিত্র-চিহ্ন", "Before You Start: 5 Strategic DDD Map Markers"),
        intro: t("বড় সিস্টেমের নকশা আঁকার আগে এই ৫টি চিহ্ন আয়ত্তে রাখো।", "Keep these five map symbols handy when slicing large systems across teams."),
        terms: [
          { term: "Bounded Context", meaning: t("একটি স্পষ্ট ভাষাগত, কোড ও স্কিমা সীমানা যার ভেতরে একটি মডেল এককভাবে প্রযোজ্য।", "Explicit boundary (code, schema, team) inside which one domain model remains strictly consistent.") },
          { term: "Context Map", meaning: t("একাধিক Bounded Context ও টিমের মধ্যকার সম্পর্ক ও অনুবাদ-কৌশলের মানচিত্র।", "Diagram capturing relationships and translation seams between Bounded Contexts.") },
          { term: "Anti-Corruption Layer", meaning: t("বাজে/লেগ্যাসি আপস্ট্রিম মডেলের প্রভাব থেকে নিজের ডোমেইন বাঁচানোর অনুবাদক স্তর।", "Defensive adapter/facade translating external models so they never pollute your core.") },
          { term: "Published Language", meaning: t("অনেক সিস্টেমের মধ্যে ডেটা বিনিময়ের জন্য ডকুমেন্টেড কমন স্কিমা (Protobuf/OpenAPI)।", "Well-documented shared interchange schema serving as a neutral communication medium.") },
          { term: "Core Domain", meaning: t("প্রতিযোগিতামূলক সুবিধা দেওয়া মূল অংশ — যেখানে সেরা ইঞ্জিনিয়ারিং শক্তি ব্যয় হয়।", "The distinctive heart of your business warranting custom design and top long-term talent.") },
        ],
      },
      naiveExample: {
        heading: t("নাইভ কোড: লেগ্যাসি DTO সরাসরি কোর বিজনেস লজিকে ছড়িয়ে পড়া", "Naive Code: Legacy Jargon Leaking Straight Into Core Domain"),
        intro: t("ACL না বসিয়ে সরাসরি বাইরের ERP ফিল্ডগুলো ব্যবহার করলে পুরো নতুন কোডবেস পুরোনো সিস্টেমের বন্দী হয়ে যায়:", "Skipping an ACL lets cryptic external codes poison every layer of your new service:"),
        lang: "csharp",
        code: `public class InvoiceService
{
    public decimal CalculateDiscount(LegacyErpRecord rec)
    {
        // Legacy format leaked everywhere! What is "K_TYPE == 7" or "AMT_C_02"?
        if (rec.K_TYPE == "7" && rec.AMT_C_02.StartsWith("BDT|"))
        {
            var raw = decimal.Parse(rec.AMT_C_02.Split('|')[1]);
            return raw * 0.1m;
        }
        return 0m;
    }
}`,
        output: `ERP changes delimiter from '|' to ';' -> 14 domain classes break simultaneously!`,
        whyItFailed: [
          t("বাইরের `K_TYPE == \"7\"` ও স্ট্রিং পার্সিং কোর ডোমেইনের ভেতর ছড়িয়ে পড়েছে।", "External protocol quirks bled directly into domain logic."),
          t("ERP টিম ফরম্যাট বদলালে একটি অনুবাদক নয়, ১৪টি ব্যবসায়িক ক্লাস ভাঙবে!", "Any upstream rename ripples across the entire codebase."),
          t("ডোমেইন এক্সপার্টরা `AMT_C_02` দেখে কিছুই বুঝবেন না — Ubiquitous Language ভেঙে গেছে।", "Domain experts cannot read or verify logic littered with cryptic upstream codes."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: সীমানা ও Core Domain টাইপ আলাদা করো", "Step 1: Define Clean Core Domain Types First"),
          explain: t("তোমার নিজের কনটেক্সটের ভাষায় স্পষ্ট টাইপ তৈরি করো — লেগ্যাসি নামগুলো বাদ দাও।", "Model the domain strictly in your own Ubiquitous Language before touching external DTOs."),
          lang: "csharp",
          code: `public enum CustomerTier { Standard, WholesaleVip }
public sealed record ChargeRequest(CustomerTier Tier, Money Amount);`,
          output: `Domain logic now reads cleanly in English/business terms.`,
          breakdown: [
            t("এখন `DiscountPolicy` কোনো ERP ছাড়াই সম্পূর্ণ স্বাধীনভাবে টেস্ট করা যাবে।", "Policies depend only on your own model, making unit tests fast and durable."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: মাঝখানে ACL Adapter বসাও", "Step 2: Translate Once Inside an Anti-Corruption Layer"),
          explain: t("সমস্ত স্ট্রিং স্প্লিটিং ও কোড-ম্যাপিং একটি একক ক্লাসে বন্দী করো।", "Confine all messy parsing and code-table translation inside one replaceable adapter."),
          lang: "csharp",
          code: `public static ChargeRequest FromLegacy(LegacyErpRecord rec)
{
    var parts = rec.AMT_C_02.Split('|');
    var tier = rec.K_TYPE == "7" ? CustomerTier.WholesaleVip : CustomerTier.Standard;
    return new ChargeRequest(tier, new Money(decimal.Parse(parts[1]), parts[0]));
}`,
          output: `Delimiter change affects exactly ONE method in the entire solution.`,
          breakdown: [
            t("পুরোনো সিস্টেম একদিন বন্ধ হয়ে গেলে কেবল এই অ্যাডাপ্টারটাই মুছে ফেলতে হবে!", "When the legacy ERP retires, only this boundary layer is replaced."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: Event Log-এ Idempotency নিশ্চিত করো (DDIA Ch 12)", "Step 3: Sync Contexts Asynchronously & Idempotently"),
          explain: t("আউটবাউন্ড ইভেন্টে ইউনিক `event_id` রাখো এবং কনজিউমারকে ডুপ্লিকেট-সহনশীল বানাও।", "Give every published event a stable ID so downstream replays never double-apply state."),
          lang: "rust",
          code: `fn apply_once(seen: &mut HashSet<u64>, event_id: u64, apply: impl FnOnce()) {
    if seen.insert(event_id) {
        apply();
    }
}`,
          output: `Replaying 1,000 events after downtime yields the exact same final state.`,
          breakdown: [
            t("ক্লাস্টার ক্র্যাশ বা নেটওয়ার্ক রিট্রাইয়ের মাঝেও একাধিক কনটেক্সট শেষ পর্যন্ত কনসিস্টেন্ট থাকে।", "At-least-once delivery + idempotency delivers practical exactly-once effects."),
          ],
        },
      ],
      symbolWarning: {
        title: t("সতর্কতা: Strategic DDD-র ৩টি মারাত্মক আর্কিটেকচারাল ফাঁদ", "Warning: 3 Strategic Architecture Mistakes"),
        items: [
          {
            symbol: "Distributed Monolith",
            context: t("ভুল Bounded Context কাট করে ১০টি সার্ভিসে সিঙ্ক্রোনাস REST চেইন", "Chatty sync calls across wrongly split microservices"),
            meaning: t("একটি ফিচার বদলাতে যদি ৬টি সার্ভিস একসাথে ডিপ্লয় করতে হয়, তবে তুমি মনোলিথের সরলতা হারিয়ে ডিস্ট্রিবিউটেড সিস্টেমের সব কষ্ট পেয়েছ!", "If one feature forces lockstep deploys across six services, you built a distributed monolith."),
          },
          {
            symbol: "Shared Database Integration",
            context: t("দুটি কনটেক্সট সরাসরি একই টেবিলে R/W করা", "Bypassing APIs/events to query another team's tables"),
            meaning: t("টেবিল স্কিমা বদলালেই অন্য টিম ক্র্যাশ করবে — এটি Bounded Context-এর ঝিল্লি ছিঁড়ে ফেলে।", "Shared mutable tables turn private internal refactors into breaking outages for neighbors."),
          },
          {
            symbol: "Reinventing Generic Subdomains",
            context: t("নিজেদের কাস্টম টাইমজোন/Auth/ইমেইল ইঞ্জিন বানানো", "Putting top engineers on commodity infrastructure"),
            meaning: t("Evans-এর *Tale of Two Time Zones* (PDF p. 287): সেরা ইঞ্জিনিয়ারদের Core Domain থেকে সরিয়ে কমন সমস্যায় নষ্ট কোরো না।", "Building commodity infrastructure diverts precious domain talent away from your differentiator."),
          },
        ],
      },
      expressionInspector: [
        {
          expr: "OHS + Published Language",
          type: "Context Map Pair",
          value: "1-to-N decoupled integration",
          explanation: t("একটি আপস্ট্রিম কনটেক্সট অনেক কনজিউমারকে স্পষ্ট API + ডকুমেন্টেড স্কিমা দেয়।", "Lets ecosystems grow without custom point-to-point adapters."),
        },
        {
          expr: "Outbox → Event Log → Idempotent Consumer",
          type: "DDIA Ch 12 Unbundled Flow",
          value: "No 2PC required across contexts",
          explanation: t("লোকাল DB কমিটে ইভেন্ট আউটবক্সে লিখে পরে অ্যাসিঙ্ক্রোনাসলি অন্য কনটেক্সটে পাঠায়।", "Solves the dual-write problem reliably across heterogeneous engines."),
        },
        {
          expr: "Core > Supporting > Generic",
          type: "Investment Priority",
          value: "Custom build → Simple → Buy/Reuse",
          explanation: t("কী নিজে বানাবে আর কী কিনবে তা ঠিক করার সহজ স্ট্র্যাটেজিক কম্পাস।", "Allocates senior engineering time strictly to business differentiation."),
        },
      ],
      traps: [
        {
          title: t("ফাঁদ ১: ডেটাবেসে সেভ ও Kafka পাবলিশে Uncoordinated Dual Write", "Trap 1: Uncoordinated Dual Writes Between DB and Broker"),
          severity: "crash",
          lang: "csharp",
          incorrectCode: `await db.SaveOrderAsync(order); // Succeeds!
await kafka.PublishAsync(new OrderPlaced(order.Id)); // Network blip -> LOST EVENT!`,
          errorOutput: `Order is PAID in Billing DB, yet Warehouse never receives event to ship!`,
          correctCode: `// Transactional Outbox: write domain state AND outbox row in ONE local DB transaction!
await db.SaveOrderWithOutboxAsync(order, new OrderPlaced(order.Id));`,
          explanation: t("DDIA Ch 12-এর মূল শিক্ষা: একই লোকাল ট্রানজ্যাকশনে আউটবক্স টেবিলে ইভেন্ট রাখলে রিলে (CDC/worker) পরে নিরাপদে তা Kafka-তে পৌঁছে দেবে।", "Uncoordinated dual writes drop events on crashes; the Transactional Outbox ties state and event atomically inside one local commit."),
        },
        {
          title: t("ফাঁদ ২: ইডেমপোটেন্সি ছাড়া ইভেন্ট কনজিউমার চালানো", "Trap 2: Non-Idempotent Cross-Context Event Handler"),
          severity: "security",
          lang: "rust",
          incorrectCode: `fn on_payment(ev: &PaymentCaptured) {
    account.balance += ev.amount; // Retry duplicates double-credit the customer!
}`,
          errorOutput: `Broker retry after timeout credits $500 twice ($1,000)!`,
          correctCode: `fn on_payment(seen: &mut HashSet<u64>, ev: &PaymentCaptured) {
    if seen.insert(ev.event_id) { account.balance += ev.amount; }
}`,
          explanation: t("অ্যাট-লিস্ট-ওয়ান্স মেসেজিংয়ে ডুপ্লিকেট আসা স্বাভাবিক — ইউনিক ইভেন্ট আইডি দিয়ে ডিডুপ্লিকেশন অপরিহার্য।", "At-least-once brokers inevitably redeliver messages on timeout; store processed IDs atomically alongside updates."),
        },
        {
          title: t("ফাঁদ ৩: ACL-এ লেগ্যাসি স্ট্রিং পার্সিংয়ে বাউন্ড চেক ভুলে যাওয়া", "Trap 3: Unchecked Parsing Inside a C Anti-Corruption Layer"),
          severity: "security",
          lang: "c",
          incorrectCode: `char currency[4];
strcpy(currency, raw->amt_pipe); // Buffer overflow if upstream sends malformed string!`,
          errorOutput: `Malformed legacy packet smashes stack inside the ACL!`,
          correctCode: `const char *sep = strchr(raw->amt_pipe, '|');
if (!sep || (sep - raw->amt_pipe) != 3) return false;
memcpy(currency, raw->amt_pipe, 3); currency[3] = '\\0';`,
          explanation: t("ACL হলো অবিশ্বস্ত বাহ্যিক ডেটার সীমানা — এখানে কড়া ইনপুট ভ্যালিডেশন ও বাউন্ড চেক করতেই হবে!", "Treat every upstream payload entering an ACL as untrusted input and validate lengths strictly."),
        },
      ],
      advancedDive: {
        heading: t("ডিপ ডাইভ: Federated Reads বনাম Unbundled Writes ও Conway's Law", "Deep Dive: Federated Reads, Unbundled Writes & Team Boundaries"),
        intro: t("কেন আর্কিটেকচার ডায়াগ্রাম কেবল কোড নয় — টিম স্ট্রাকচার আর ডেটাফ্লোরও প্রতিফলন:", "Why strategic architecture unites database design with organizational structure:"),
        blocks: [
          {
            title: t("১. Federated Reads বনাম Unbundled Writes (DDIA PDF pp. 523–524)", "1. Federated Reads vs. Unbundled Writes (DDIA PDF pp. 523–524)"),
            body: t("Polystore/Federated query (যেমন PostgreSQL Foreign Data Wrapper) ভিন্ন সিস্টেম থেকে শুধু *পড়া* সহজ করে। কিন্তু ভিন্ন সিস্টেমে *রাইট সিঙ্ক* রাখা অনেক কঠিন — তাই Kleppmann Unbundled Log-ভিত্তিক ইন্টিগ্রেশনকে (CDC + Derived Views) ভবিষ্যতের সেরা পথ বলেছেন।", "Federation unifies read-only querying across tools; unbundling solves the much harder write-synchronization problem via durable ordered logs."),
          },
          {
            title: t("২. Shared Kernel → Continuous Integration ট্রান্সফর্মেশন (Evans PDF pp. 274–276)", "2. Evolving Context Maps Over Time (Evans PDF pp. 274–276)"),
            body: t("Context Map কোনো পাথরে খোদাই করা ছবি নয়! দুটি কনটেক্সট শুরুতে *Separate Ways* থেকে *Shared Kernel*, আবার বড় হয়ে *OHS + Published Language*-এ রূপান্তরিত হতে পারে — সবসময় বর্তমান যোগাযোগের বাস্তবতা অনুযায়ী ম্যাপ আপডেট রাখো।", "Context Maps are living maps: teams migrate from Separate Ways to Shared Kernel or split into OHS + Published Language as org size shifts."),
          },
          {
            title: t("৩. End-to-End Event Streams (DDIA PDF pp. 534–536)", "3. Extending the Write Path to Devices (DDIA PDF pp. 534–536)"),
            body: t("রাইট পাথ কেবল সার্ভার-টু-সার্ভারই শেষ হয় না: WebSocket / Server-Sent Events দিয়ে অফলাইন-ফার্স্ট মোবাইল/ওয়েব ক্লায়েন্টেও কনজিউমার অফসেট ধরে স্টেট পরিবর্তন পুশ করা যায় — ফলে ক্লায়েন্ট স্ক্রিনও হয়ে ওঠে সার্ভার স্টেটের একটি রিঅ্যাকটিভ ম্যাটেরিয়ালাইজড ভিউ!", "Modern architectures extend stream subscriptions straight to client devices via SSE/WebSockets, making UI state a live materialized view."),
          },
        ],
        checklist: [
          t("প্রতিটি Bounded Context-এর কি নিজস্ব স্পষ্ট স্কিমা ও একক টিমের মালিকানা আছে?", "Does every Bounded Context own its schema and map cleanly to team ownership?"),
          t("লেগ্যাসি বা থার্ড-পার্টি ইন্টিগ্রেশনে কি ACL বা স্পষ্ট Conformist সিদ্ধান্ত নথিভুক্ত আছে?", "Is every upstream seam consciously classified (ACL, Conformist, Customer/Supplier, OHS)?"),
          t("Core Domain-এ কি তোমার সেরা ইঞ্জিনিয়াররা কাজ করছেন এবং Generic কাজগুলো পুনর্ব্যবহার হচ্ছে?", "Are top engineers focused on the Core Domain while Generic Subdomains reuse proven tools?"),
          t("ক্রস-কনটেক্সট রাইটে কি Uncoordinated Dual Write সরিয়ে Outbox/CDC + Idempotency বসানো হয়েছে?", "Are cross-context writes protected with Outbox/CDC and idempotent consumers?"),
        ],
      },
      practicePrompt: {
        title: t("হাতে-কলমে চ্যালেঞ্জ: Order কনটেক্সট → Analytics কনটেক্সট ACL + Idempotency", "Hands-On Challenge: Cross-Context Event Translator With Dedup"),
        prompt: t(
          "একটি C# `AnalyticsIngestor` লেখো যা আপস্ট্রিম `OrderPlacedV1(string EventId, long TotalPoisha)` ইভেন্ট গ্রহণ করে, `EventId` আগে দেখা হলে উপেক্ষা করে, আর নতুন হলে মোট রেভিনিউ টাকা হিসেবে (`TotalPoisha / 100m`) যোগ করে। নেগেটিভ `TotalPoisha` হলে রিজেক্ট করবে।",
          "Build a C# `AnalyticsIngestor` consuming `OrderPlacedV1(string EventId, long TotalPoisha)`: ignore duplicate `EventId`s, reject negative amounts, and accumulate total revenue in major currency units (`TotalPoisha / 100m`).",
        ),
        hint: t("একটি `HashSet<string>` রেখে `if (!_seen.Add(ev.EventId)) return false;` চেক করো — এক লাইনেই ইডেমপোটেন্সি হয়ে যাবে!", "Validate amount before inserting into `_seen`, so invalid events don't pollute dedup state."),
        lang: "csharp",
        sampleSolution: `public sealed record OrderPlacedV1(string EventId, long TotalPoisha);

public sealed class AnalyticsIngestor
{
    private readonly HashSet<string> _seen = new();
    public decimal TotalRevenueBdt { get; private set; }

    public bool Ingest(OrderPlacedV1 ev)
    {
        if (string.IsNullOrWhiteSpace(ev.EventId) || ev.TotalPoisha < 0) return false;
        if (!_seen.Add(ev.EventId)) return false;
        TotalRevenueBdt += ev.TotalPoisha / 100m;
        return true;
    }
}`,
      },
      nextBridge: {
        text: t(
          "ডোমেইন বাউন্ডারি ও কনটেক্সট ম্যাপ এখন তোমার হাতের মুঠোয়! এবার শেষ ধাপ: বাস্তব ইন্টারভিউ বা আর্কিটেকচার রিভিউতে ৪৫ মিনিটে অস্পষ্ট সমস্যাকে কীভাবে **মাপা, ভাগ করা ও ট্রেড-অফ ব্যাখ্যা** করবে? পরের অধ্যায়ে শিখো Alex Xu-র **4-Step System Design Framework**, **Back-of-the-Envelope Estimation** ও DDIA Ch 12-এর **Correctness + Data Ethics**!",
          "You now own domain boundaries and context integration! Next, learn how to walk into an ambiguous 45-minute design review or interview with calm structure: Alex Xu's **4-Step System Design Framework**, **Back-of-the-Envelope Estimation**, and DDIA Ch 12 **Correctness & Data Ethics**.",
        ),
        nextSlug: "sysdesign-interview-framework-tradeoffs",
        nextTitle: t("System Design Framework, Estimation ও Ethics", "System Design Framework, Estimation & Ethics"),
      },
    },
  },

  // =========================================================================
  // LESSON 704: sysdesign-interview-framework-tradeoffs
  // =========================================================================
  {
    slug: "sysdesign-interview-framework-tradeoffs",
    stageId: 6,
    order: 704,
    codeMode: "tri-lang",
    title: t(
      "System Design Framework: Back-of-the-Envelope Estimation, Latency, ৪-ধাপ প্রক্রিয়া ও Data Ethics",
      "System Design Framework: Back-of-the-Envelope Estimation, Latency Numbers, 4-Step Framework & Data Ethics",
    ),
    shortTitle: t("SysDesign Framework ও Estimation", "SysDesign Framework & Estimation"),
    summary: t(
      "একটি অস্পষ্ট প্রশ্ন — 'Design a news feed' বা 'Design Twitter' — শুনে ঘাবড়ে যাওয়ার দিন শেষ! Alex Xu-র *System Design Interview* (Ch 2–3, PDF pp. 34–50) থেকে শিখো **Powers of Two**, **Latency Numbers Every Programmer Should Know**, **Availability Nines (SLA)**, বাস্তব Twitter QPS/Storage হিসাব এবং **4-Step Framework** (*Scope → High-Level Design → Deep Dive → Wrap Up*)। সাথে DDIA Ch 12 (PDF pp. 537–565) থেকে শিখো **End-to-End Correctness**, অডিটিং (Merkle trees) এবং **Data Privacy & Ethics**!",
      "Turn vague prompts like 'Design a news feed' into calm, structured engineering discussions. From Alex Xu's *System Design Interview* (Ch 2–3, PDF pp. 34–50), master **powers of two**, **latency numbers**, **availability nines (SLA)**, the Twitter QPS/storage estimate, and the **4-Step Framework** (*Scope → High-Level Design → Deep Dive → Wrap Up*), paired with DDIA Ch 12 (PDF pp. 537–565) on **End-to-End Correctness**, cryptographic auditing, and **Data Ethics & Privacy**.",
    ),
    readMinutes: 28,
    difficulty: "Advanced",
    prerequisites: ["ddd-strategic-bounded-contexts", "sysdesign-scale-zero-to-millions"],
    whyItMatters: t(
      "System Design ইন্টারভিউ বা প্রোডাকশন RFC-তে কেউ নিখুঁত 'মুখস্থ ডায়াগ্রাম' চায় না — চায় তোমার **চিন্তা করার কাঠামো, সংখ্যা দিয়ে যাচাই করার ক্ষমতা, এবং ট্রেড-অফ ব্যাখ্যা করার পরিপক্বতা**! আর প্রোডাকশনের ডেটা মানুষের জীবনের ওপর প্রভাব ফেলে বলে DDIA Ch 12-এর **End-to-End Correctness ও Ethics** তোমাকে সাধারণ কোডার থেকে দায়িত্বশীল সিনিয়র আর্কিটেক্টে পরিণত করে।",
      "System design interviews and real RFC reviews never seek one memorized blueprint—they evaluate how you **clarify ambiguity, sanity-check scale with math, and defend trade-offs**. Adding DDIA Ch 12's **end-to-end correctness and data ethics** elevates you from diagram drawer to responsible systems architect.",
    ),
    mentalModel: {
      heading: t(
        "প্রথমে প্রশ্ন করো ('Don't be like Jimmy!'), সংখ্যা দিয়ে সীমা মাপো, তারপর গভীরের বটলনেক সমাধান করো!",
        "Clarify First ('Don't Be Like Jimmy!'), Bound With Math, Then Deep-Dive Real Bottlenecks",
      ),
      paragraphs: [
        t(
          "Alex Xu Ch 3-এ (PDF p. 43) দারুণ একটি সতর্কবাণী দেন: **'Don't be like Jimmy!'** — ক্লাসে প্রশ্ন শেষ হওয়ার আগেই যে ছেলেটা হাত তুলে উত্তর দেয়, সিস্টেম ডিজাইনে সে-ই সবচেয়ে বড় ভুল করে! ৪৫ মিনিটের ইন্টারভিউয়ের **4-Step Framework** (PDF pp. 43–50) হলো: **(১) Step 1 — Understand Problem & Scope (3–10 মিনিট)**: ফাংশনাল/নন-ফাংশনাল চাহিদা, DAU, রিড/রাইট অনুপাত, মিডিয়া সাইজ জিজ্ঞেস করো। **(২) Step 2 — High-Level Design & Buy-in (10–15 মিনিট)**: API, বক্স-ডায়াগ্রাম, ক্যাশ/DB/কিউ আঁকো ও সতীর্থের মতো ফিডব্যাক নাও। **(৩) Step 3 — Design Deep Dive (10–25 মিনিট)**: আসল বটলনেক (যেমন URL শর্টেনারে হ্যাশ ডিজাইন, চ্যাটে ল্যাটেন্সি/অনলাইন স্ট্যাটাস) বেছে গভীরে যাও। **(৪) Step 4 — Wrap Up (3–5 মিনিট)**: কখনোই বোলো না 'আমার ডিজাইন নিখুঁত'! বরং সীমাবদ্ধতা, মনিটরিং/অ্যালার্টিং, ফেলিওর কেস ও **পরবর্তী ১০× স্কেল** কীভাবে সামলাবে তা সংক্ষেপে বলো!",
          "Alex Xu opens Ch 3 (PDF p. 43) with a memorable warning: **don't be like Jimmy**—the eager kid who shouts an answer before understanding the question! Follow the **4-Step Framework** across a ~45-minute session (PDF pp. 43–50): **(1) Scope & Requirements (3–10 min)**—ask clarifying questions; **(2) High-Level Design & Buy-In (10–15 min)**—sketch APIs, core boxes, and key flows collaboratively; **(3) Design Deep Dive (10–25 min)**—zoom into true bottlenecks (e.g., hash design or chat presence), not trivia; and **(4) Wrap Up (3–5 min)**—proactively name bottlenecks, failure cases, observability, and the next 10× scale curve (never claim perfection!).",
        ),
        t(
          "Step 2-কে বাস্তবে যাচাই করার অস্ত্র হলো **Back-of-the-Envelope Estimation** (Ch 2, PDF pp. 34–40)। মুখস্থ রাখো তিনটি ভিত্তি: **(ক) Power of 2**: `2^10 ≈ 1 KB`, `2^20 ≈ 1 MB`, `2^30 ≈ 1 GB`, `2^40 ≈ 1 TB`, `2^50 ≈ 1 PB`। **(খ) Latency Numbers** (Jeff Dean, PDF pp. 36–37): মেমোরি দ্রুত, ডিস্ক স্লো — ডিস্ক সিক এড়াও, ইন্টারনেটে পাঠানোর আগে ডেটা কম্প্রেস করো, এবং ক্রস-রিজিওন ডেটাসেন্টার RTT সবসময় বড়! **(গ) Availability Nines (SLA)** (PDF p. 38): `99.9%` মানে বছরে ~৮.৭৭ ঘণ্টা ডাউনটাইম, `99.99%` মানে মাত্র ~৫২.৬ মিনিট, আর `99.999%` মানে ~৫.২৬ মিনিট! Alex Xu-র Twitter অনুমানটি (PDF p. 39) দেখো: 300M MAU × 50% DAU = 150M; দিনে 2 টুইট → `150M × 2 / 86,400 ≈ 3,500 QPS` (পিক ~`7,000 QPS`), ১০% মিডিয়া (1 MB) হলে দিনে **`30 TB/day`**, আর ৫ বছরে `30 TB × 365 × 5 ≈ 55 PB`!",
          "**Back-of-the-Envelope Estimation** (Ch 2, PDF pp. 34–40) grounds diagrams in physics. Anchor three quick tables: **(1) Powers of two** (`2^10 = 1 KB`, `2^20 = 1 MB`, `2^30 = 1 GB`, `2^40 = 1 TB`, `2^50 = 1 PB`); **(2) Jeff Dean's latency rules** (memory ≫ faster than disk; avoid disk seeks; compress before WAN transit; cross-region round-trips dominate); and **(3) Availability nines** (`99.9% ≈ 8.77 h/yr`, `99.99% ≈ 52.6 min/yr`, `99.999% ≈ 5.26 min/yr`). Using round numbers (`1 day ≈ 86,400 s` or `~10^5 s`), Xu's Twitter example hits `~3,500` avg QPS (`~7,000` peak) and `30 TB/day` (`~55 PB` over 5 years).",
        ),
        t(
          "কিন্তু শুধু স্কেল আর QPS হলেই কি সিস্টেম ভালো? না! **DDIA Ch 12** (PDF pp. 537–549) আমাদের শেখায় **Aiming for Correctness**: Kyle Kingsbury-র **Jepsen** পরীক্ষায় দেখা গেছে অনেক ডেটাবেসের দাবি করা গ্যারান্টি আর বাস্তব নেটওয়ার্ক-পার্টিশনের আচরণ মেলে না! তাছাড়া ডেটাবেস *Serializable* হলেও অ্যাপ্লিকেশন বাগ ভুল ডেটা লিখতে পারে — এটাই **End-to-End Argument for Databases** (PDF p. 538)! তাই কেবল ডেটাবেসের ওপর অন্ধ বিশ্বাস না রেখে ক্লায়েন্ট থেকে স্টোরেজ পর্যন্ত **idempotency keys**, স্পষ্ট কনস্ট্রেইন্ট এবং **ক্রিপ্টোগ্রাফিক অডিটিং (যেমন Merkle Trees / Certificate Transparency, PDF p. 554)** ব্যবহার করে সঠিকতা প্রমাণযোগ্য করতে হয়।",
          "Scale without correctness is dangerous. **DDIA Ch 12** (PDF pp. 537–555) emphasizes **Aiming for Correctness**: Kyle Kingsbury's **Jepsen** tests expose wide gaps between database marketing claims and real partition behavior. Worse, even a serializable database can't stop an application bug from writing nonsense—the **End-to-End Argument** (PDF p. 538)! True reliability pairs end-to-end idempotency keys and integrity checks with **verifiable auditing** (such as **Merkle trees**, familiar from Certificate Transparency; PDF p. 554).",
        ),
        t(
          "সবশেষে Kleppmann বইয়ের চূড়ান্ত পৃষ্ঠাগুলোতে (PDF pp. 555–565) আমাদের বিবেকে নাড়া দেন — **Doing the Right Thing**! আমরা প্রায়ই ডেটাকে বিমূর্ত বাইট ভাবি, কিন্তু মনে রেখো সেই ডেটা আসলে **মানুষের জীবন, পরিচয় ও মর্যাদা**! Bruce Schneier-এর ভাষায়: ***'Data is the pollution problem of the information age, and protecting privacy is the environmental challenge.'*** তাই প্রেডিক্টিভ অ্যানালিটিক্সে (লোন রিজেকশন, রিক্রুটমেন্ট) বায়াস যাচাই করো, অযথা আজীবন ডেটা জমিয়ে না রেখে প্রয়োজন শেষে মুছে ফেলার (*data minimization & purging*) পথ রাখো — যেমনটা আধুনিক প্রাইভেসি নীতি ও সিস্টেম ডিজাইনের দায়িত্ব!",
          "Kleppmann closes DDIA (PDF pp. 555–565) with **Doing the Right Thing**. Datasets aren't abstract bytes—they describe human lives, dignity, and agency. Quoting Bruce Schneier: ***'Data is the pollution problem of the information age, and protecting privacy is the environmental challenge.'*** Question automated bias in predictive analytics, minimize collection, purge personal data once unneeded (even inside immutable pipelines via crypto-shredding/deletion design), and treat user trust as an architectural requirement.",
        ),
      ],
      analogy: t(
        "একজন স্থপতির কথা ভাবো: কেউ এসে বলল 'একটা ব্রিজ বানিয়ে দাও'। খারাপ স্থপতি সঙ্গে সঙ্গে ইট-সিমেন্ট আঁকতে বসে যায় (`Don't be like Jimmy!`)। ভালো স্থপতি আগে জিজ্ঞেস করে: *'কতগুলো গাড়ি চলবে? সাইকেল নাকি ভারী ট্রাক?'* (**Step 1 Scope**), খসড়া এঁকে মোট লোড হিসাব করে (**Step 2 Estimation + High-Level Design**), সবচেয়ে বেশি চাপ পড়া পিলারটা বিশদে ডিজাইন করে (**Step 3 Deep Dive**), তারপর ভূমিকম্প ও ভবিষ্যৎ লেন সম্প্রসারণের পরিকল্পনা জানায় (**Step 4 Wrap Up**) — এবং নিশ্চিত করে ব্রিজটা যেন মানুষের জন্য নিরাপদ হয় (**Correctness & Ethics**)!",
        "When asked to 'build a bridge,' a reckless engineer starts pouring concrete immediately (*Jimmy!*). A seasoned architect asks what traffic crosses it (**Step 1**), sketches spans and runs back-of-the-envelope load math (**Step 2**), deep-dives the highest-stress pier (**Step 3**), reviews failure modes and future expansion (**Step 4**), and takes ethical responsibility for public safety (**Correctness & Ethics**).",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "ধরো তোমার সার্ভিসের টার্গেট প্রাপ্যতা (SLA) **`99.99%` (four nines)**। পুরো ১ বছরে (৩৬৫ দিন) তোমার সার্ভিস সর্বোচ্চ মোট কত **মিনিট** ডাউন থাকতে পারবে? আর `99.9%`-এর তুলনায় এটি কত গুণ কম ডাউনটাইম?",
        "Your service targets **`99.99%` (four nines)** availability. How many **minutes** of total downtime are allowed across an entire 365-day year, and how much tighter is it than `99.9%`?",
      ),
      answer: t(
        "১ বছর = `365 × 24 × 60 = 525,600` মিনিট! `99.99%` মানে অনুমোদিত ডাউনটাইম `0.01% = 0.0001 × 525,600 ≈ 52.56 মিনিট/বছর` (প্রতি মাসে মাত্র ~৪.৩৮ মিনিট)! আর `99.9%` (three nines)-এ ডাউনটাইম ছিল ~`525.6` মিনিট (~৮.৭৭ ঘণ্টা) — অর্থাৎ প্রতিটি বাড়তি `9` ডাউনটাইম বাজেটকে **১০ গুণ** কমিয়ে দেয়!",
        "A year has `365 × 24 × 60 = 525,600` minutes. `0.01%` allows only **`~52.6 minutes/year`** (~4.38 min/month)—**10× tighter** than `99.9%` (`~525.6 min ≈ 8.77 hours/year`). Each added nine slashes the error budget by 10×!",
      ),
    },
    visualizerId: "system-thinking",
    visualizerIntro: t(
      "নিচের সিস্টেমস ভিজ্যুয়ালাইজারে দেখো কীভাবে QPS গ্রোথ, ল্যাটেন্সি, SLA এরর-বাজেট এবং ফেলিওর ফিডব্যাক লুপ মিলে পুরো আর্কিটেকচারের সিদ্ধান্ত নির্ধারণ করে।",
      "Explore how traffic growth, latency trade-offs, and failure feedback loops shape architecture choices in the interactive visualizer below.",
    ),
    codeExample: {
      title: t(
        "Back-of-the-Envelope Estimator (C), SLA Error-Budget Calculator (Rust) ও End-to-End Idempotency Checker (C#)",
        "Back-of-the-Envelope Estimator (C), SLA Budget Calculator (Rust) & End-to-End Idempotency Guard (C#)",
      ),
      description: t(
        "তিন ভাষাতেই Alex Xu Ch 2 ও DDIA Ch 12-এর টুলগুলো দেখো: C-তে Twitter-স্টাইল QPS/Peak/5-year PB স্টোরেজ অনুমানকারী, Rust-এ Availability Nines এরর-বাজেট ক্যালকুলেটর, এবং C#-এ End-to-End রিকোয়েস্ট আইডেমপোটেন্সি ও ডেটা-মিনিমাইজেশন চেক।",
        "Put Xu Ch 2 and DDIA Ch 12 into code: a C QPS/storage estimator reproducing the Twitter math, a Rust SLA error-budget calculator, and a C# end-to-end idempotency & retention guard.",
      ),
      c: {
        code: `#include <stdio.h>
#include <stdint.h>

typedef struct {
    double mau_millions;
    double dau_ratio;
    double writes_per_user_day;
    double media_fraction;
    double avg_media_mb;
    double retention_years;
} ScaleInputs;

int main(void) {
    // Alex Xu Ch 2 (PDF p. 39): Twitter Back-of-the-Envelope Estimation
    ScaleInputs s = {
        .mau_millions = 300.0,
        .dau_ratio = 0.50,
        .writes_per_user_day = 2.0,
        .media_fraction = 0.10,
        .avg_media_mb = 1.0,
        .retention_years = 5.0
    };

    double dau = s.mau_millions * 1e6 * s.dau_ratio;
    double qps = (dau * s.writes_per_user_day) / 86400.0;
    double peak_qps = qps * 2.0;
    double tb_per_day = (dau * s.writes_per_user_day * s.media_fraction * s.avg_media_mb) / 1e6;
    double pb_total = (tb_per_day * 365.0 * s.retention_years) / 1e3;

    printf("DAU: %.0f M\\n", dau / 1e6);
    printf("Avg QPS: %.0f | Peak QPS (2x): %.0f\\n", qps, peak_qps);
    printf("Media/day: %.1f TB | %.0f-yr storage: %.1f PB\\n", tb_per_day, s.retention_years, pb_total);
    return 0;
}`,
        note: t(
          "ইন্টারভিউতে এই exact ফলাফল মিলবে: `DAU = 150M`, `Avg QPS ≈ 3472 (~3500)`, `Peak ≈ 6944 (~7000)`, `Media = 30 TB/day`, এবং ৫ বছরে **`54.75 PB (~55 PB)`**!",
          "Matches Alex Xu's Ch 2 worked example exactly: `150M DAU`, `~3.5K QPS` (`~7K peak`), `30 TB/day`, and `~55 PB` over 5 years.",
        ),
        runCmd: "gcc -O2 -Wall estimate_qps.c -o estimate_qps && ./estimate_qps",
      },
      rust: {
        code: `// Alex Xu Ch 2 (PDF p. 38): Availability Nines -> Yearly/Monthly downtime budget
fn downtime_minutes_per_year(sla_percent: f64) -> f64 {
    const MINUTES_PER_YEAR: f64 = 365.0 * 24.0 * 60.0;
    MINUTES_PER_YEAR * (1.0 - sla_percent / 100.0)
}

fn main() {
    for sla in [99.0, 99.9, 99.95, 99.99, 99.999] {
        let yr = downtime_minutes_per_year(sla);
        let mo = yr / 12.0;
        println!("SLA {:>6.3}% -> {:>7.2} min/yr ({:>6.2} min/mo)", sla, yr, mo);
    }
}`,
        note: t(
          "লক্ষ্য করো: `99.9%` থেকে `99.999%`-এ যাওয়া মানে মাত্র ০.০৯৯% বৃদ্ধি নয়, বরং ডাউনটাইম বাজেটকে **১০০ গুণ ছোট** করা — তাই ইন্টারভিউতে সবসময় SLA-র খরচ/ট্রেড-অফ ব্যাখ্যা কোরো!",
          "Jumping from `99.9%` to `99.999%` shrinks the failure budget by `100×`—always weigh the engineering cost of each extra nine.",
        ),
        runCmd: "rustc sla_budget.rs && ./sla_budget",
      },
      csharp: {
        code: `using System;
using System.Collections.Generic;

// DDIA Ch 12: End-to-End correctness (client request_id) + data minimization (expiry)
public sealed record ChargeCommand(string RequestId, decimal Amount, DateTimeOffset ExpiresAtUtc);

public sealed class SafePaymentEndpoint
{
    private readonly Dictionary<string, (string Receipt, DateTimeOffset ExpiresAtUtc)> _processed = new();

    public string Handle(ChargeCommand cmd, DateTimeOffset nowUtc)
    {
        // Purge expired idempotency metadata rather than retaining user traces forever!
        var expired = new List<string>();
        foreach (var kv in _processed)
            if (kv.Value.ExpiresAtUtc <= nowUtc) expired.Add(kv.Key);
        foreach (var k in expired) _processed.Remove(k);

        if (_processed.TryGetValue(cmd.RequestId, out var existing))
            return $"REPLAYED:{existing.Receipt}";

        var receipt = $"TX-{cmd.RequestId}-{cmd.Amount:0.00}";
        _processed[cmd.RequestId] = (receipt, cmd.ExpiresAtUtc);
        return $"CHARGED:{receipt}";
    }
}

public static class Program
{
    public static void Main()
    {
        var ep = new SafePaymentEndpoint();
        var now = DateTimeOffset.UtcNow;
        var cmd = new ChargeCommand("REQ-88", 49.99m, now.AddHours(24));
        Console.WriteLine(ep.Handle(cmd, now));
        Console.WriteLine(ep.Handle(cmd, now.AddMinutes(1)));
    }
}`,
        note: t(
          "একই সাথে দুটি DDIA Ch 12 নীতি: **(১)** এন্ড-টু-এন্ড `RequestId` দিয়ে রি-ট্রাইয়ে ডাবল চার্জ বন্ধ করা, এবং **(২)** মেয়াদ শেষে অপ্রয়োজনীয় ডেটা মুছে প্রাইভেসি রক্ষা করা!",
          "Combines two DDIA Ch 12 ideals: end-to-end `RequestId` idempotency against duplicate charges, and proactive retention expiry for data minimization.",
        ),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      {
        title: t("4-Step Framework: আগে প্রশ্ন, পরে ডায়াগ্রাম", "Follow the 4-Step Framework Calmly"),
        detail: t(
          "Scope (3–10m) → High-Level Design & Buy-in (10–15m) → Deep Dive (10–25m) → Wrap Up (3–5m)। কখনোই অস্পষ্ট প্রশ্নে ঝাঁপিয়ে পড়ো না!",
          "Budget time across Scope, High-Level Design, Deep Dive, and Wrap Up—always clarifying ambiguity before drawing boxes.",
        ),
      },
      {
        title: t("রাউন্ড সংখ্যা দিয়ে স্কেল যাচাই করো", "Sanity-Check Scale With Round Math"),
        detail: t(
          "পাওয়ার-অব-টু, Jeff Dean-এর ল্যাটেন্সি নিয়ম (মেমোরি দ্রুত, ডিস্ক সিক স্লো, ক্রস-রিজিওন RTT বড়) এবং SLA nines মুখস্থ থাকলে ১০ সেকেন্ডেই আর্কিটেকচারের সীমা ধরতে পারবে।",
          "Powers of two, memory-vs-disk latency instincts, and SLA nines quickly reveal whether you need sharding, caching, or CDNs.",
        ),
      },
      {
        title: t("সিস্টেমের সঠিকতা End-to-End নিশ্চিত করতে হয়", "Correctness Must Be End-to-End"),
        detail: t(
          "ডেটাবেসের দাবির ওপর অন্ধ ভরসা নয় (Jepsen সতর্কতা!); ক্লায়েন্ট-থেকে-স্টোরেজ আইডেমপোটেন্সি, কনস্ট্রেইন্ট এবং অডিটাবল লগ (Merkle tree) ব্যবহার করো।",
          "Neither weak isolation nor strong serializability catches app bugs—pair idempotency keys with verifiable integrity checks.",
        ),
      },
      {
        title: t("ডেটা মানেই মানুষ — প্রাইভেসি ও ইথিকস ডিজাইনের অংশ", "Data Represents People — Design Ethically"),
        detail: t(
          "কম ডেটা সংগ্রহ করো, প্রয়োজনের পর মুছে ফেলার পথ রাখো, আর প্রেডিক্টিভ সিস্টেমের অবিচার/বায়াস নিয়ে প্রশ্ন তোলো।",
          "Minimize retention, build purging paths, and question how automated predictions affect real human dignity and fairness.",
        ),
      },
    ],
    tradeoffs: [
      {
        label: t("রাউন্ডিং বনাম এক্সাক্ট গাণিতিক হিসাব", "Approximation vs. Exact Math"),
        c: t("স্লাইড-রুল স্টাইল `double` হিসাব দ্রুত; `86,400 ≈ 10^5` ধরে মনে মনেই করা যায়", "Round `86,400s ≈ 100,000s` in mental math—precision is never the goal"),
        rust: t("ক্লিন `checked_*` পূর্ণসংখ্যা হিসাব বড় স্কেলে ওভারফ্লো (KB→PB) আটকায়", "`checked_*` arithmetic catches silent 32-bit overflow during PB estimation"),
        csharp: t("মানি/ফিন্যান্সে `decimal`, আর ক্যাপাসিটি এস্টিমেশনে `double` রাউন্ড করে", "Use `decimal` for money/SLA billing and rounded `double` for capacity sizing"),
      },
      {
        label: t("Availability Nines-এর বাস্তব খরচ", "Cost of Extra Nines"),
        c: t("সিঙ্গেল-নোড C সার্ভারে `99.9%` সহজ; `99.999%`-এ মাল্টি-রিজিওন + অটো-ফেইলওভার জরুরি", "Single-node apps plateau around `99.9%`; five nines demand multi-region failover"),
        rust: t("কম মেমোরি ও শূন্য GC pause টেইল ল্যাটেন্সি এবং রিজিওনাল রিকভারি দ্রুত করে", "Zero GC pauses cut tail latency spikes that breach strict SLO budgets"),
        csharp: t("হাই-SLA সার্ভিসে হেলথ-প্রোব, সার্কিট ব্রেকার ও জিরো-ডাউনটাইম রোলআউট আবশ্যক", "Strict SLAs need health probes, circuit breakers, and progressive rollouts"),
      },
      {
        label: t("Immutability বনাম Right to Purge", "Immutability vs. Data Deletion"),
        c: t("ইউজার ডেটা আলাদা এনক্রিপ্ট কি-তে রেখে কি মুছে দিলে (*crypto-shredding*) লগ অক্ষত থাকে", "Per-user encryption keys enable instant crypto-shredding of immutable logs"),
        rust: t("টাইপ-সেফ TTL ও মেমোরি `zeroize` সেন্সিটিভ ডেটা দীর্ঘস্থায়ী হওয়া আটকায়", "Typed retention TTLs and memory zeroization bound sensitive-data lifetimes"),
        csharp: t("ডিফল্ট TTL/ক্লিনআপ জব ও অডিট ট্রেইল আলাদা রাখা প্রাইভেসি নিশ্চিত করে", "Separate short-lived PII stores from immutable anonymized audit trails"),
      },
    ],
    quiz: [
      {
        id: "sd-fw-q1",
        question: t(
          "Alex Xu-র **4-Step System Design Framework** (Ch 3, PDF pp. 43–50) অনুযায়ী ৪৫ মিনিটের ইন্টারভিউতে প্রথম প্রশ্ন ('Design a News Feed') শোনার পর তোমার **প্রথম কাজ** কী হওয়া উচিত?",
          "In a 45-minute session using Alex Xu's **4-Step Framework** (PDF pp. 43–50), what should you do FIRST after hearing 'Design a News Feed'?",
        ),
        options: [
          t("সরাসরি হোয়াইটবোর্ডে Kafka, Redis আর Cassandra এঁকে ফেলা", "Immediately draw Kafka, Redis, and Cassandra on the whiteboard"),
          t("কোনো প্রশ্ন না করে ১০ মিনিট ধরে EdgeRank র‍্যাঙ্কিং অ্যালগরিদম লেখা", "Spend 10 minutes explaining the EdgeRank ML formula in detail"),
          t("প্রথম মিনিটেই ডাটাবেসের প্রতিটি কলাম টাইপ নির্ধারণ করা", "Finalize every SQL column type before asking about features"),
          t("**Step 1 (3–10 মিনিট)**: ধীরস্থির হয়ে ফাংশনাল/নন-ফাংশনাল চাহিদা, DAU, ফিড সর্টিং ও মিডিয়া সীমা জিজ্ঞেস করে স্কোপ স্পষ্ট করা (*Don't be like Jimmy!*)।", "**Step 1 (3–10 min)**: slow down and clarify requirements, DAU, feed ordering, friend limits, and media scope (*Don't be like Jimmy!*)"),
        ],
        correctIndex: 3,
        explanation: t(
          "PDF p. 43: চাহিদা না বুঝে দ্রুত উত্তর দিলে ভুল সিস্টেম ডিজাইন হয় — প্রশ্ন করাই সিনিয়র ইঞ্জিনিয়ারিংয়ের অন্যতম বড় সিগন্যাল!",
          "Jumping straight to components risks designing the wrong system; asking sharp clarifying questions is a primary senior engineering signal.",
        ),
      },
      {
        id: "sd-fw-q2",
        question: t(
          "একটি অ্যাপে **100M DAU**, প্রতি ইউজার দিনে গড়ে **2টি রাইট** করে, এবং ১০% রাইটে **1 MB মিডিয়া** থাকে। রাউন্ড হিসাবে গড় **Write QPS** এবং দৈনিক **মিডিয়া স্টোরেজ** কত?",
          "An app has **100M DAU**, averaging **2 writes/day** per user, with **10%** carrying **1 MB media**. Approximately what are average **Write QPS** and daily **media storage**?",
        ),
        options: [
          t("~`200 QPS` ও `2 TB/day`", "~`200 QPS` and `2 TB/day`"),
          t("~`2,300 QPS` (`200M / 86,400`) এবং **`20 TB/day`** (`200M × 10% × 1 MB`)!", "~`2,300 QPS` (`200M / 86,400`) and **`20 TB/day`** (`200M × 10% × 1 MB`)"),
          t("~`20,000 QPS` ও `200 TB/day`", "~`20,000 QPS` and `200 TB/day`"),
          t("~`2.3M QPS` ও `20 PB/day`", "~`2.3M QPS` and `20 PB/day`"),
        ],
        correctIndex: 1,
        explanation: t(
          "মোট দৈনিক রাইট = `100M × 2 = 200M`। `86,400` সেকেন্ডে ভাগ দিলে ≈ `2,315 QPS` (বা রাউন্ড `~2,000` ধরে `~2K QPS`), আর `20M × 1 MB = 20 TB/day`!",
          "`200M / 86,400 ≈ 2,315 QPS` (roughly `2K QPS` with `10^5`), and `200M × 0.1 × 1 MB = 20,000,000 MB = 20 TB/day`.",
        ),
      },
      {
        id: "sd-fw-q3",
        question: t(
          "Jeff Dean-এর **Latency Numbers Every Programmer Should Know** (Alex Xu Ch 2, PDF p. 37) থেকে নিচের কোন উপসংহারটি **সত্য**?",
          "Which takeaway from Jeff Dean's **Latency Numbers** (Alex Xu Ch 2, PDF p. 37) is **true**?",
        ),
        options: [
          t("র‍্যাম থেকে পড়া ডিস্ক সিকের চেয়ে ধীর", "Reading from RAM is slower than a spinning disk seek"),
          t("আন্তঃমহাদেশীয় নেটওয়ার্ক কল L1 ক্যাশ রেফারেন্সের সমান", "Cross-continent RTT roughly equals an L1 cache hit"),
          t("**মেমোরি দ্রুত, ডিস্ক স্লো** — তাই ডিস্ক সিক এড়াও, ইন্টারনেটে পাঠানোর আগে ডেটা কম্প্রেস করো, এবং ক্রস-রিজিওন RTT-র খরচ সর্বদা হিসাবে রাখো!", "**Memory is fast, disk is slow**—avoid disk seeks, compress data before sending over the network, and respect cross-region RTT costs"),
          t("কম্প্রেশন সবসময় নেটওয়ার্ক ট্রান্সফারের চেয়ে ধীর", "Simple compression is always slower than sending uncompressed payloads across continents"),
        ],
        correctIndex: 2,
        explanation: t(
          "PDF p. 37: সাধারণ কম্প্রেশন অত্যন্ত দ্রুত হওয়ায় বড় পে-লোড নেটওয়ার্কে পাঠানোর আগে কম্প্রেস করা প্রায়ই মোট ল্যাটেন্সি কমায়, আর ডিস্ক সিক এড়ানো অপরিহার্য।",
          "Xu explicitly lists all five takeaways: fast memory vs. slow disk, avoid seeks, fast simple compression, compress before WAN transit, and respect inter-DC latency.",
        ),
      },
      {
        id: "sd-fw-q4",
        question: t(
          "**Step 4 - Wrap Up** (PDF p. 49)-এ একজন ইন্টারভিউয়ার যদি তোমার ডিজাইনে কোনো সমস্যা/বটলনেক সম্পর্কে জানতে চান, তবে সবচেয়ে বড় ভুল কোনটি?",
          "During **Step 4 — Wrap Up** (PDF p. 49), what is the single biggest mistake a candidate can make when discussing improvements?",
        ),
        options: [
          t("বলা যে ***'আমার ডিজাইন নিখুঁত, এখানে আর কিছু উন্নত করার নেই!'*** — কারণ বাস্তব কোনো সিস্টেমই নিখুঁত নয়!", "Claiming ***'My design is perfect and nothing can be improved'***—no real system is free of trade-offs or bottlenecks"),
          t("সার্ভার ক্র্যাশ ও নেটওয়ার্ক লসের ফেলিওর কেস উল্লেখ করা", "Discussing server crashes and network error handling"),
          t("মনিটরিং মেট্রিক্স, লগ ও ১০× স্কেল কার্ভ ব্যাখ্যা করা", "Highlighting metrics, alerts, and the next 10× scale curve"),
          t("শুরুর দিকের সমাধানগুলোর একটি সংক্ষিপ্ত রিক্যাপ দেওয়া", "Giving a brief recap of trade-offs chosen"),
        ],
        correctIndex: 0,
        explanation: t(
          "PDF p. 49: *'Never say your design is perfect and nothing can be improved.'* নিজের ডিজাইনের সীমাবদ্ধতা ও পরবর্তী রিফাইনমেন্ট দেখানো ক্রিটিক্যাল থিঙ্কিংয়ের প্রমাণ!",
          "Naming real bottlenecks, error cases, observability, and how you'd evolve from 1M to 10M users leaves a strong final impression.",
        ),
      },
      {
        id: "sd-fw-q5",
        question: t(
          "DDIA Ch 12 (PDF p. 538)-এর **End-to-End Argument for Databases** কী সতর্কবার্তা দেয়?",
          "What does the **End-to-End Argument for Databases** in DDIA Ch 12 (PDF p. 538) warn us about?",
        ),
        options: [
          t("ডেটাবেসে SQL ইনডেক্স কখনোই ব্যবহার করা যাবে না", "Database indexes should never be used in OLTP systems"),
          t("ডেটাবেসের ট্রানজ্যাকশন সবসময় অ্যাপ্লিকেশনের সব লজিক বাগ অটো-ফিক্স করে দেয়", "Serializable transactions automatically fix every application logic bug"),
          t("কেবল ফায়ারওয়াল থাকলেই ডেটা করাপশন অসম্ভব", "Network firewalls alone eliminate data corruption"),
          t("ডেটাবেস নিজে *Serializable* হলেও অ্যাপ্লিকেশন কোডে বাগ থাকলে বা ক্লায়েন্ট রি-ট্রাইয়ে ডুপ্লিকেট এলে ভুল ডেটা লেখা হতে পারে — তাই **ক্লায়েন্ট থেকে স্টোরেজ পর্যন্ত End-to-End আইডেমপোটেন্সি ও চেক** জরুরি!", "Even a serializable database cannot stop an application bug or duplicate retry from corrupting data—correctness needs **end-to-end checks and idempotency keys** from client to storage"),
        ],
        correctIndex: 3,
        explanation: t(
          "নিম্নস্তরের গ্যারান্টি (TCP/ACID) প্রয়োজনীয়, কিন্তু একাই যথেষ্ট নয় — ডুপ্লিকেট পেমেন্ট বা ভুল রাইট ঠেকাতে অ্যাপ্লিকেশন স্তরের এন্ড-টু-এন্ড চেকও লাগে!",
          "Low-level guarantees (TCP checksums, ACID) cannot substitute for end-to-end application-level idempotency keys and integrity constraints.",
        ),
      },
      {
        id: "sd-fw-q6",
        question: t(
          "DDIA Ch 12 (PDF pp. 564–565)-এর *Doing the Right Thing* ও প্রাইভেসি আলোচনার মূল বার্তা কোনটি?",
          "What is the core architectural takeaway of DDIA Ch 12's *Doing the Right Thing* privacy section (PDF pp. 564–565)?",
        ),
        options: [
          t("ভবিষ্যতে কাজে লাগতে পারে ভেবে সব ইউজারের ব্যক্তিগত ডেটা এনক্রিপশন ছাড়াই আজীবন জমিয়ে রাখো", "Hoard all personal data forever unencrypted in case ML needs it someday"),
          t("প্রাইভেসি শুধু আইনি বিভাগের দায়িত্ব — ইঞ্জিনিয়ারের কোনো ভূমিকা নেই", "Privacy is purely legal work; systems engineers bear no ethical role"),
          t("ব্যক্তিগত ডেটা আজীবন জমিয়ে না রেখে **প্রয়োজন শেষে মুছে ফেলা**, অ্যাক্সেস কন্ট্রোল শক্ত করা, এবং ইউজারকে মেট্রিক নয় বরং **মর্যাদাশীল মানুষ** হিসেবে বিবেচনা করা!", "**Purge personal data once no longer needed**, enforce strong access control (even cryptographically), and treat users as dignified humans—not metrics to exploit"),
          t("প্রেডিক্টিভ অ্যালগরিদম সবসময় নিরপেক্ষ ও ভুল-মুক্ত", "Predictive analytics models are inherently neutral and error-free"),
        ],
        correctIndex: 2,
        explanation: t(
          "Bruce Schneier-কে উদ্ধৃত করে Kleppmann লিখেছেন ডেটা হলো তথ্যযুগের দূষণ সমস্যা — ইমিউটেবল লগেও পার-ইউজার এনক্রিপশন বা পার্জ-ডিজাইন করে প্রাইভেসি রক্ষা করা যায়।",
          "Kleppmann urges engineers to self-regulate, minimize retention, design deletion into immutable systems, and weigh real human consequences.",
        ),
      },
    ],
    furtherReading: [
      {
        title: "System Design Interview – An Insider's Guide (2nd Ed.)",
        author: "Alex Xu",
        section: t(
          "Ch 2: Back-of-the-Envelope Estimation — Powers of Two, Latency Numbers, Availability Nines, Twitter QPS/Storage (PDF পৃ. ৩৪–৪১) ও Ch 3: A Framework for System Design Interviews — 4-Step Process ও Time Allocation (PDF পৃ. ৪২–৫০)",
          "Ch 2: Back-of-the-Envelope Estimation — Powers of Two, Latency Numbers, Availability Nines, Twitter QPS/Storage (PDF pp. 34–41) & Ch 3: A Framework for System Design Interviews — 4-Step Process & Time Allocation (PDF pp. 42–50)",
        ),
      },
      {
        title: "Designing Data-Intensive Applications (DDIA, 2017 Final Ed.)",
        author: "Martin Kleppmann",
        section: t(
          "Ch 12: Aiming for Correctness, End-to-End Argument, Merkle Trees Auditing, Doing the Right Thing ও Privacy/Data Ethics (PDF পৃ. ৫৩৭–৫৬৬)",
          "Ch 12: Aiming for Correctness, End-to-End Argument, Merkle Tree Auditing, Doing the Right Thing & Privacy/Ethics (PDF pp. 537–566)",
        ),
      },
    ],
    deepChapter: {
      primer: {
        title: t("শুরুর আগে: System Design ও Ethics-এর ৫টি চেকপয়েন্ট", "Before You Start: 5 System Design & Ethics Anchors"),
        intro: t("যেকোনো ওপেন-এন্ডেড ডিজাইন আলোচনার শুরুতেই এই ৫টি সংখ্যা ও নীতি মাথায় রাখো।", "Keep these five anchors warm before entering any architecture review or interview."),
        terms: [
          { term: "1 day ≈ 86,400 s", meaning: t("রাউন্ড মেন্টাল ম্যাথে `10^5` ধরে QPS হিসাব করা যায় (অথবা এক্সাক্ট `86,400`)।", "Handy QPS divisor; rounding to `10^5` gives quick ballpark throughput.") },
          { term: "99.99% SLA", meaning: t("বছরে মাত্র ~৫২.৬ মিনিট ডাউনটাইম অনুমোদিত — `99.9%`-এর চেয়ে ১০× কঠিন!", "Allows ~52.6 min downtime/year—10× stricter than three nines.") },
          { term: "Peak QPS", meaning: t("সাধারণত গড় QPS-এর ২× থেকে ৫× ধরা হয় ট্রাফিক স্পাইক সামলাতে।", "Commonly modeled at 2×–5× average QPS to absorb bursts safely.") },
          { term: "End-to-End Argument", meaning: t("কেবল ডেটাবেসের ACID নয়, ক্লায়েন্ট থেকে স্টোরেজ পর্যন্ত আইডেমপোটেন্সি ও ভ্যালিডেশন লাগে।", "Lower-layer guarantees alone can't prevent app bugs or duplicate retries.") },
          { term: "Data Minimization", meaning: t("অযথা ব্যক্তিগত ডেটা আজীবন জমিয়ে না রেখে প্রয়োজন শেষে নিরাপদে মুছে ফেলা।", "Collecting only what's necessary and purging personal data once obsolete.") },
        ],
      },
      naiveExample: {
        heading: t("নাইভ ইন্টারভিউ আচরণ: 'Jimmy' স্টাইলে প্রশ্ন ছাড়াই ডায়াগ্রাম আঁকা", "Naive Approach: Diving Into Microservices Before Asking a Single Question"),
        intro: t("অনেকে 'Design URL Shortener' শুনেই নিচের মতো অকারণ জটিল স্ট্যাক এঁকে ফেলেন:", "Skipping Step 1 leads straight to overengineering and wrong scale assumptions:"),
        lang: "c",
        code: `// Naive design jump:
// "Let's deploy 12 microservices, Kafka, Cassandra, Kubernetes multi-region!"
// Nobody asked:
// - Is traffic 100 writes/day or 100,000 writes/sec?
// - Do short links expire? Custom aliases?
// - Read:Write ratio 100:1 or 1:1?`,
        output: `Interviewer feedback: "Over-engineered for unknown scope; missed the actual read-heavy caching bottleneck!"`,
        whyItFailed: [
          t("স্কোপ না জেনেই ১০,০০০× বড় ট্রাফিকের আর্কিটেকচার চাপিয়ে দেওয়া হয়েছে (*Code Simplicity* Overengineering!)।", "Pitched massive complexity with zero evidence of traffic justifying it."),
          t("রাউন্ড ক্যালকুলেশন না করায় ৫ বছরের স্টোরেজ বা ক্যাশ RAM সাইজ অজানাই থেকে গেছে।", "No numbers evaluated whether one Postgres node suffices or sharding is required."),
          t("ফেলিওর কেস, মনিটরিং বা ডেটা-রিটেনশন নিয়ে একটি কথাও বলা হয়নি।", "Ignored failure recovery, observability, and data lifecycle."),
        ],
      },
      microSteps: [
        {
          stepTitle: t("ধাপ ১: Scope প্রশ্ন ও Non-Functional লক্ষ্য ঠিক করো (3–10 min)", "Step 1: Clarify Functional & Scale Scope (3–10 min)"),
          explain: t("অ্যাপের আসল ২–৩টি মূল ফিচার, DAU, রিড/রাইট অনুপাত এবং SLA পরিষ্কার করে নাও।", "Confirm core user flows, read/write ratios, media types, and target availability."),
          lang: "c",
          code: `// Scope sheet:
// Core flows: create_post(), read_home_feed()
// Scale: 10M DAU, max 5000 friends, reverse-chronological feed
// Targets: p99 read < 200ms, 99.95% SLA (~4.38 hr/yr downtime)`,
          output: `Aligned scope with interviewer before drawing a single box.`,
          breakdown: [
            t("এখন আর অযথা ML র‍্যাঙ্কিংয়ে সময় নষ্ট হবে না!", "Clear scope keeps the next 30 minutes sharply focused."),
          ],
        },
        {
          stepTitle: t("ধাপ ২: Back-of-the-Envelope ম্যাথ + হাই-লেভেল ফ্লো (10–15 min)", "Step 2: Validate High-Level Blueprint With Math (10–15 min)"),
          explain: t("রাউন্ড সংখ্যা ব্যবহার করে দেখো রাইট বনাম রিড QPS এবং স্টোরেজ কোন পর্যায়ে পড়ে।", "Quick math immediately signals where caches, queues, CDNs, or object storage belong."),
          lang: "rust",
          code: `fn estimate_qps(dau: u64, actions_per_day: u64) -> (u64, u64) {
    let avg = (dau * actions_per_day) / 86_400;
    (avg, avg * 2) // (avg_qps, peak_qps)
}`,
          output: `10M DAU × 2 posts = ~231 avg write QPS (~462 peak) -> read-heavy cache wins!`,
          breakdown: [
            t("রাইট QPS কম কিন্তু রিড QPS বেশি হলে ফ্যান-আউট/ক্যাশিংয়ের গুরুত্ব চোখে স্পষ্ট হয়ে যায়।", "Quantifying read vs. write traffic drives every storage choice."),
          ],
        },
        {
          stepTitle: t("ধাপ ৩: Deep Dive + Wrap Up ও প্রাইভেসি চেক (13–30 min)", "Step 3: Deep-Dive Bottlenecks & Wrap Up Responsibly"),
          explain: t("সবচেয়ে জটিল ১–২টি কম্পোনেন্টে যাও, শেষে বটলনেক, মনিটরিং, ১০× স্কেল এবং ডেটা পার্জ নীতি বলো।", "Drill into 1–2 real bottlenecks, then close with failure modes, metrics, next-scale evolution, and privacy retention."),
          lang: "csharp",
          code: `// Wrap-up checklist encoded as architecture notes:
string[] wrapUp = {
    "Bottleneck: celebrity fan-out (hybrid push/pull)",
    "Correctness: end-to-end RequestId idempotency",
    "Observability: p99 latency, error rate & queue lag",
    "Privacy: expire deleted-account PII & purge backups on schedule"
};`,
          output: `Structured, humble, senior-level finish covering reliability + ethics.`,
          breakdown: [
            t("এভাবে শেষ করলে বোঝা যায় তুমি শুধু স্লাইড আঁকো না, প্রোডাকশনের সিস্টেম চালাতে পারো!", "Signals real production ownership well beyond textbook box drawing."),
          ],
        },
      ],
      symbolWarning: {
        title: t("সতর্কতা: System Design আলোচনার ৩টি লাল পতাকা (Red Flags)", "Warning: 3 Red Flags Interviewers Spot Immediately"),
        items: [
          {
            symbol: "Silent Whiteboarding",
            context: t("চুপচাপ ১০ মিনিট ধরে ডায়াগ্রাম আঁকা", "Thinking silently without collaborating"),
            meaning: t("Alex Xu p. 50: *'Don't think in silence!'* — ইন্টারভিউয়ার তোমার সতীর্থ; ট্রেড-অফগুলো উচ্চস্বরে ভাবো।", "Collaboration is half the rubric—narrate trade-offs and invite feedback."),
          },
          {
            symbol: "Buzzword Soup",
            context: t("প্রয়োজন ছাড়াই Kafka + K8s + Cassandra + Multi-Region", "Over-engineering trivial traffic"),
            meaning: t("স্টার্টআপের ১K QPS আর Google-এর ১B QPS-এর সমাধান এক নয় (p. 50); প্রমাণ ছাড়া জটিলতা যোগ কোরো না।", "Match complexity strictly to quantified requirements."),
          },
          {
            symbol: "Ignoring Data Ethics",
            context: t("লগ ও PII আজীবন আন-বাউন্ডেড রেখে দেওয়া", "Treating human data as infinite free fuel"),
            meaning: t("ডেটা লিক বা বায়াসড প্রেডিক্টিভ সিদ্ধান্তের ক্ষতি অপূরণীয় — রিটেনশন ও অ্যাক্সেস কন্ট্রোল শুরুতেই রাখো।", "Unbounded PII turns every future breach into a catastrophe."),
          },
        ],
      },
      expressionInspector: [
        {
          expr: "2^10, 2^20, 2^30, 2^40, 2^50",
          type: "Powers of Two",
          value: "1 KB, 1 MB, 1 GB, 1 TB, 1 PB",
          explanation: t("ব্যাক-অব-দ্য-এনভেলপ স্টোরেজ হিসাবে প্রতিটি `×1024` ধাপ এক ইউনিট ওপরে নিয়ে যায়।", "Core scaling ladder for rapid capacity sanity checks."),
        },
        {
          expr: "99.9% → 99.99% → 99.999%",
          type: "SLA Downtime / Year",
          value: "8.77 h → 52.6 min → 5.26 min",
          explanation: t("প্রতিটি অতিরিক্ত `9` অনুমোদিত ডাউনটাইম ১০ গুণ কমিয়ে দেয়।", "Every extra nine demands exponentially stronger redundancy."),
        },
        {
          expr: "Merkle Tree Hash Root",
          type: "Cryptographic Integrity (DDIA p. 554)",
          value: "O(log N) inclusion proof",
          explanation: t("ট্যাম্পার-এভিডেন্ট অডিট লগে (যেমন Certificate Transparency) কোনো রেকর্ড বদলানো হয়েছে কি না দ্রুত প্রমাণ করে।", "Lets auditors prove records haven't been silently altered or omitted."),
        },
      ],
      traps: [
        {
          title: t("ফাঁদ ১: 32-bit পূর্ণসংখ্যায় PB স্টোরেজ হিসাব করে ওভারফ্লো!", "Trap 1: Integer Overflow During Capacity Estimation"),
          severity: "crash",
          lang: "c",
          incorrectCode: `int bytes_5yr = 30 * 1000 * 1000 * 365 * 5; // Overflows signed 32-bit int!`,
          errorOutput: `Negative storage estimate printed from silent signed overflow!`,
          correctCode: `// Always compute in 64-bit / double with clear explicit units (TB -> PB):
double tb_per_day = 30.0;
double pb_5yr = (tb_per_day * 365.0 * 5.0) / 1000.0;`,
          explanation: t("ছোট একটি ইউনিট বা `int` ওভারফ্লো পুরো আর্কিটেকচার সিদ্ধান্ত উল্টে দিতে পারে — ইউনিট সবসময় লিখো (KB, MB, TB, PB)।", "Always label explicit units and use `double`/`uint64_t` for multi-year storage math."),
        },
        {
          title: t("ফাঁদ ২: Deep Dive-এ স্কেল বাদ দিয়ে অপ্রাসঙ্গিক খুঁটিনাটিতে হারিয়ে যাওয়া", "Trap 2: Wasting Deep Dive on Low-Signal Trivia"),
          severity: "perf",
          lang: "rust",
          incorrectCode: `// Spending 20 of 45 minutes perfecting CSS layouts or ML feature-weight math
// instead of covering caching, DB sharding, and failure recovery!`,
          errorOutput: `Timer expires with zero distributed-design signal demonstrated.`,
          correctCode: `// Prioritize highest-leverage bottlenecks:
// e.g. hash collision handling (URL shortener) or fan-out latency (News Feed).`,
          explanation: t("Alex Xu pp. 46–47: সময় সীমিত — সবচেয়ে উচ্চ-মূল্যের স্কেলেবিলিটি বটলনেকেই গভীর আলোচনা করো।", "Time-box relentlessly toward components that prove distributed systems judgment."),
        },
        {
          title: t("ফাঁদ ৩: ক্রিটিক্যাল পেমেন্ট রিকোয়েস্টে Idempotency Key না রাখা", "Trap 3: Charging Users Without End-to-End Idempotency Keys"),
          severity: "security",
          lang: "csharp",
          incorrectCode: `// Browser times out -> retries POST /pay -> server charges credit card TWICE!
public string Charge(decimal amount) => gateway.Bill(amount);`,
          errorOutput: `Customer billed $99.98 instead of $49.99 during brief cellular drop!`,
          correctCode: `// Client supplies RequestId; server deduplicates atomically end-to-end:
public string Charge(ChargeCommand cmd, DateTimeOffset now) => ep.Handle(cmd, now);`,
          explanation: t("DDIA Ch 12: ক্লায়েন্টের নেটওয়ার্ক রিট্রাই অনিবার্য — এন্ড-টু-এন্ড আইডেমপোটেন্সি কী না থাকলে ডাবল-চার্জ হবেই।", "Timeouts guarantee client retries—end-to-end idempotency keys make payments safe against lost replies."),
        },
      ],
      advancedDive: {
        heading: t("ডিপ ডাইভ: সিস্টেম ডিজাইন থেকে প্রোডাকশন RFC ও Ethical Auditing", "Deep Dive: Moving From Interview Diagrams to Production RFCs"),
        intro: t("বাস্তব কোম্পানির ডিজাইন ডক (RFC/ADR) এবং *DDIA* Ch 12-এর দীর্ঘমেয়াদি দৃষ্টিভঙ্গি:", "How Alex Xu's framework scales straight into real engineering RFCs and ethical systems stewardship:"),
        blocks: [
          {
            title: t("১. ৪টি ধাপই একটি দারুণ RFC / ADR টেমপ্লেট!", "1. The 4 Steps Double as a Real RFC Template"),
            body: t("প্রোডাকশন টিমেও ডিজাইন ডকে ঠিক একই ক্রম রাখো: Context ও Non-Goals (Step 1) → Proposed Architecture ও Capacity Math (Step 2) → Key Trade-offs ও Failure Modes (Step 3) → Rollout, Observability, Privacy Retention ও Future Scale (Step 4)।", "Use Scope, Blueprint+Math, Bottlenecks+Trade-offs, and Rollout+Observability+Retention for real team RFCs."),
          },
          {
            title: t("২. Merkle Tree ও Tamper-Evident Auditing (DDIA PDF p. 554)", "2. Cryptographic Integrity Beyond Trusting Admins (DDIA PDF p. 554)"),
            body: t("টাকা বা TLS সার্টিফিকেটের মতো উচ্চ-ঝুঁকিপূর্ণ ডোমেইনে শুধু 'ডেটাবেসে লগ আছে' বলাই যথেষ্ট নয় — Certificate Transparency-র মতো **Merkle Tree** হ্যাশ দিয়ে বাহ্যিক অডিটরদেরও গণিতের মাধ্যমে প্রমাণ করা যায় কোনো রেকর্ড গোপনে বদলানো বা বাদ দেওয়া হয়নি!", "Merkle-tree-backed logs prove record inclusion and tamper resistance even across mutually untrusting parties."),
          },
          {
            title: t("৩. Self-Regulation ও User Agency (DDIA PDF p. 565)", "3. User Agency Over Surveillance (DDIA PDF p. 565)"),
            body: t("রেগুলেশন (যেমন GDPR) ধীরে এগোয় — তাই ইঞ্জিনিয়ারদেরই আগে থেকে ন্যূনতম ডেটা সংগ্রহ, স্বচ্ছ প্রাইভেসি সেটিংস এবং মেয়াদোত্তীর্ণ ডেটা স্বয়ংক্রিয়ভাবে মুছে ফেলার (*TTL / crypto-shredding*) কালচার গড়ে তুলতে হবে।", "Don't wait for lawsuits or legislation: bake transparent controls, retention limits, and privacy-preserving access directly into architecture."),
          },
        ],
        checklist: [
          t("স্কোপ, DAU, QPS, পিক লোড ও SLA ডাউনটাইম বাজেট কি সংখ্যা দিয়ে স্পষ্ট করা হয়েছে?", "Did you clarify scope and verify QPS, storage, and SLA error budgets with math?"),
          t("হাই-লেভেল ডায়াগ্রামে কি রিড-পাথ ও রাইট-পাথ আলাদা ও বোধগম্য?", "Are read and write flows cleanly separated and easy to trace?"),
          t("এন্ড-টু-এন্ড আইডেমপোটেন্সি, ফেলিওর কেস, মনিটরিং ও পরবর্তী ১০× স্কেল কভার হয়েছে?", "Did you address idempotency, failure handling, observability, and the next 10× curve?"),
          t("ব্যক্তিগত ডেটার রিটেনশন সীমা, অ্যাক্সেস কন্ট্রোল ও মুছে ফেলার পথ কি ডিজাইনে আছে?", "Does the design enforce data minimization, access control, and safe purging of PII?"),
        ],
      },
      practicePrompt: {
        title: t("হাতে-কলমে চ্যালেঞ্জ: URL Shortener স্টোরেজ ও QPS অনুমানকারী", "Hands-On Challenge: URL Shortener Capacity Estimator"),
        prompt: t(
          "একটি C ফাংশন লেখো যা ধরে নেয় দিনে `100M` নতুন শর্ট URL তৈরি হয় (Read:Write অনুপাত `10:1`), প্রতিটি রেকর্ড গড়ে `500 bytes`, এবং রিটেনশন `10 years`। আউটপুটে প্রিন্ট করো: Write QPS, Read QPS, দৈনিক স্টোরেজ (GB), এবং ১০ বছরের মোট স্টোরেজ (TB)।",
          "Write a C program calculating capacity for a URL shortener receiving `100M` new URLs/day (`10:1` read:write ratio, `500 bytes`/record, `10-year` retention). Print Write QPS, Read QPS, daily storage (GB), and 10-year storage (TB).",
        ),
        hint: t("`double` ব্যবহার করো: `bytes_per_day = 100e6 * 500.0`, `1 GB = 1e9 bytes` (decimal rounding) বা `1073741824.0` (GiB) — কোনটি ধরেছ তা প্রিন্টে লিখে দাও!", "Use `double` and state explicitly whether you're using decimal SI units (`1e9 = GB`, `1e12 = TB`)."),
        lang: "c",
        sampleSolution: `#include <stdio.h>

int main(void) {
    double writes_per_day = 100e6;
    double write_qps = writes_per_day / 86400.0;
    double read_qps = write_qps * 10.0;
    double gb_per_day = (writes_per_day * 500.0) / 1e9;
    double tb_10yr = (gb_per_day * 365.0 * 10.0) / 1e3;

    printf("Write QPS: %.0f | Read QPS: %.0f\\n", write_qps, read_qps);
    printf("Daily: %.1f GB | 10-yr total: %.1f TB (SI decimal)\\n", gb_per_day, tb_10yr);
    return 0;
}`,
      },
      nextBridge: {
        text: t(
          "দারুণ! *Code Simplicity*, *Tactical & Strategic DDD*, *Unbundling Databases* ও *System Design Framework* — পুরো আর্কিটেকচার যাত্রাটি এখন তোমার সম্পূর্ণ! আগের ভিত্তিগুলো (SOLID, Clean Architecture ও লেয়ার্ড ডিপেন্ডেন্সি) নতুন দৃষ্টিভঙ্গিতে ঝালিয়ে নিতে ঘুরে এসো মূল **SOLID ও Clean Architecture** অধ্যায় থেকে।",
          "Well done! You've bridged *Code Simplicity*, *Tactical & Strategic DDD*, *Unbundling Databases*, and the *System Design Framework*. Revisit **SOLID & Clean Architecture** to see those foundational patterns through sharper strategic eyes.",
        ),
        nextSlug: "system-architecture-solid-ddd",
        nextTitle: t("SOLID, Clean Architecture ও DDD ভিত্তি", "SOLID, Clean Architecture & DDD Foundations"),
      },
    },
  },
];
