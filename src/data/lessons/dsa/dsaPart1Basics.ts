import type { BiText, LessonData, ReadingRef } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

const REF_CP_BINEXP: ReadingRef = {
  title: "Binary Exponentiation — CP-Algorithms",
  author: "CP-Algorithms",
  section: t("O(log n) Power & Modular Arithmetic", "O(log n) Power & Modular Arithmetic"),
  isFree: true,
  url: "https://cp-algorithms.com/algebra/binary-exp.html",
};

const REF_ROADMAP_DSA: ReadingRef = {
  title: "Data Structures & Algorithms Roadmap",
  author: "roadmap.sh",
  section: t("Core Foundations to Advanced Topics", "Core Foundations to Advanced Topics"),
  isFree: true,
  url: "https://roadmap.sh/datastructures-and-algorithms",
};

const REF_CTCI: ReadingRef = {
  title: "Cracking the Coding Interview (Local EBooks Vault)",
  author: "Gayle Laakmann McDowell",
  section: t("708 pp — Big-O, Arrays, Lists, Stacks, Trees & Recursion", "708 pp — Big-O, Arrays, Lists, Stacks, Trees & Recursion"),
  isFree: false,
};

const REF_RECURRENCES: ReadingRef = {
  title: "Recurrences Handout MCA-301 (Local EBooks Vault)",
  author: "Algorithms Course Notes",
  section: t("13 pp — Recurrence Relations & Master Theorem", "13 pp — Recurrence Relations & Master Theorem"),
  isFree: false,
};

export const DSA_PART1_LESSONS: LessonData[] = [
  // 1. L0-L1: Math, Recursion & Divide-and-Conquer
  {
    slug: "dsa-math-recursion-divide-conquer",
    stageId: 6,
    order: 650,
    codeMode: "tri-lang",
    title: t(
      "বেসিক ম্যাথ, রিকার্শন, Recurrences ও Divide-and-Conquer",
      "CS Math, Recursion, Recurrences & Divide-and-Conquer",
    ),
    shortTitle: t("Math, Recursion & D&C", "Math, Recursion & D&C"),
    summary: t(
      "মডুলার পাটিগণিত, GCD (Euclidean), Sieve, Binary Exponentiation এবং রিকার্শনের কল-স্ট্যাক ও Master Theorem সহজ বাংলা উপমায় শিখো।",
      "Master modular arithmetic, Euclidean GCD, Sieve of Eratosthenes, O(log n) binary exponentiation, recursion stack frames, and the Master Theorem.",
    ),
    readMinutes: 22,
    difficulty: "Beginner",
    prerequisites: ["problem-solving-big-o"],
    whyItMatters: t(
      "প্রায় সব অ্যাডভান্সড অ্যালগরিদম (Merge Sort, Quick Sort, Trees, DP, Segment Tree) রিকার্শন ও ডিভাইড-অ্যান্ড-কনকারের ওপর দাঁড়িয়ে। ক্রিপ্টোগ্রাফি, হ্যাশিং ও ইন্টারভিউ প্রবলেমে মডুলার ম্যাথ ছাড়া `10^9 + 7` ওভারফ্লো ধরা যায় না!",
      "Divide-and-conquer powers Merge Sort, trees, DP, and Segment Trees. Modular arithmetic and binary exponentiation prevent overflow in hashing, cryptography, and competitive/interview coding.",
    ),
    mentalModel: {
      heading: t("সমস্যা অর্ধেক করো + কল-স্ট্যাক কল্পনা করো", "Halve the Problem & Trace the Call Stack"),
      paragraphs: [
        t(
          "**Binary Exponentiation (O(log n)):** `2^1000` বের করতে ১,০০০ বার গুণ না করে বাইনারি পাওয়ার স্কোয়ারিং করো (`a^10 = (a^5)^2`) — মাত্র ১০টি ধাপেই উত্তর! বড় সংখ্যার জন্য প্রতি গুণে `% MOD` নাও।",
          "**Binary Exponentiation:** Square-and-multiply halves the exponent every step, computing `a^n mod M` in `O(log n)` multiplications instead of `O(n)`.",
        ),
        t(
          "**Euclidean GCD ও Sieve:** `gcd(a, b) = gcd(b, a % b)` মাত্র `O(log(min(a,b)))` ধাপে চলে। আর `1..N` পর্যন্ত সব প্রাইম বের করতে **Sieve of Eratosthenes** `O(N log log N)` সময়ে গুণিতক কেটে দেয়।",
          "**GCD & Sieve:** Euclid's algorithm reduces `gcd(a, b)` to `gcd(b, a % b)` in logarithmic steps; the Sieve marks multiples from `p*p` upward in `O(N log log N)`.",
        ),
        t(
          "**Recursion ও Master Theorem:** প্রতিটি রিকার্সিভ কলের অবশ্যই একটি **Base Case** ও **Shrink Step** থাকতে হবে। `T(n) = aT(n/b) + f(n)` দেখেই Merge Sort `O(n log n)` বনাম Binary Search `O(log n)` আলাদা করতে পারবে!",
          "**Recurrences & Master Theorem:** Every recursion needs a shrinking argument and base case. `T(n) = aT(n/b) + f(n)` instantly classifies Binary Search (`a=1,b=2 → log n`) vs Merge Sort (`a=2,b=2 → n log n`).",
        ),
      ],
      analogy: t(
        "১,০০০ পাতার অভিধানে একটি শব্দ খুঁজতে পাতা ১ থেকে ওল্টানোর বদলে প্রতিবার মাঝখান থেকে বই অর্ধেক করো = **Divide & Conquer**! আর ছোট ছোট বাক্সে কাজ ভাগ করে নিচ থেকে উত্তর জোড়া দেওয়া হলো **Call Stack Unwind**।",
        "Splitting a 1,000-page dictionary in half repeatedly finds any word in 10 flips — the exact power of logarithmic divide-and-conquer.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "সিম্পল রিকার্সিভ `fib(50)` চালালে আধুনিক ল্যাপটপে প্রোগ্রামটি প্রায় কয়েক মিনিট ধরে হ্যাং হয়ে থাকে কেন — যেখানে `50` সংখ্যাটা তো মাত্র পঞ্চাশ?",
        "Why does naive recursive `fib(50)` stall for minutes on a modern CPU even though `n = 50` looks tiny?",
      ),
      answer: t(
        "**ওভারল্যাপিং সাবপ্রবলেমের বিস্ফোরণ (`O(2^n)`)!** `fib(50)` প্রায় **`4 × 10^10`** বার একই `fib(5)`, `fib(6)` পুনরায় কল করে! Memoization বা DP ছাড়া রিকার্শন-ট্রি এক্সপোনেনশিয়ালভাবে বিস্ফোরিত হয়।",
        "**Exponential overlapping calls (`~1.618^50`)!** Naive recursion recomputes `fib(2)` billions of times; caching/iteration drops it from minutes to 50 operations.",
      ),
    },
    visualizerId: "big-o",
    visualizerIntro: t(
      "O(log n), O(n), O(n log n) ও O(2^n) গ্রোথ কার্ভ তুলনা করে দেখো কেন Divide-and-Conquer ও মেমোইজেশন এত শক্তিশালী।",
      "Compare `O(log n)`, `O(n log n)`, and `O(2^n)` growth as input size `n` climbs.",
    ),
    codeExample: {
      title: t("Modular Binary Exponentiation & Euclidean GCD — C / Rust / C#", "Modular Fast Power & GCD — C / Rust / C#"),
      description: t(
        "ইন্টিজার ওভারফ্লো এড়িয়ে `O(log n)` সময়ে `base^exp mod mod` ও `gcd(a, b)` হিসাব করো।",
        "Iterative overflow-safe fast modular exponentiation and Euclid's GCD.",
      ),
      c: {
        code: `#include <stdio.h>
#include <stdint.h>

static uint64_t mod_pow(uint64_t base, uint64_t exp, uint64_t mod) {
    uint64_t res = 1 % mod;
    base %= mod;
    while (exp > 0) {
        if (exp & 1ULL) res = (uint64_t)((__uint128_t)res * base % mod);
        base = (uint64_t)((__uint128_t)base * base % mod);
        exp >>= 1;
    }
    return res;
}

static uint64_t gcd(uint64_t a, uint64_t b) {
    while (b != 0) { uint64_t t = a % b; a = b; b = t; }
    return a;
}

int main(void) {
    printf("2^10 mod 1000 = %llu, gcd(48, 18) = %llu\\n",
           (unsigned long long)mod_pow(2, 10, 1000),
           (unsigned long long)gcd(48, 18));
    return 0;
}`,
        note: t("৬৪-বিট গুণের সময় `__uint128_t` দিলে মধ্যবর্তী ওভারফ্লো পুরোপুরি বন্ধ থাকে।", "Using 128-bit intermediate math prevents silent 64-bit multiplication overflow."),
        runCmd: "gcc -O2 -Wall math_rec.c -o math_rec && ./math_rec",
      },
      rust: {
        code: `fn mod_pow(mut base: u64, mut exp: u64, m: u64) -> u64 {
    let mut res = 1 % m;
    base %= m;
    while exp > 0 {
        if exp & 1 == 1 { res = ((res as u128 * base as u128) % m as u128) as u64; }
        base = ((base as u128 * base as u128) % m as u128) as u64;
        exp >>= 1;
    }
    res
}
fn gcd(mut a: u64, mut b: u64) -> u64 {
    while b != 0 { let t = a % b; a = b; b = t; }
    a
}
fn main() {
    println!("2^10 mod 1000 = {}, gcd(48,18) = {}", mod_pow(2, 10, 1000), gcd(48, 18));
}`,
        note: t("ইটারেটিভ ভার্সনে কল-স্ট্যাক ওভারফ্লোর কোনো ঝুঁকি নেই (`O(1)` space)।", "Iterative fast power uses `O(1)` stack space."),
        runCmd: "rustc math_rec.rs && ./math_rec",
      },
      csharp: {
        code: `ulong ModPow(ulong b, ulong e, ulong mod) {
    ulong res = 1 % mod;
    b %= mod;
    while (e > 0) {
        if ((e & 1) == 1) res = (ulong)((UInt128)res * b % mod);
        b = (ulong)((UInt128)b * b % mod);
        e >>= 1;
    }
    return res;
}
ulong Gcd(ulong a, ulong b) { while (b != 0) (a, b) = (b, a % b); return a; }
Console.WriteLine($"2^10 mod 1000 = {ModPow(2, 10, 1000)}, gcd(48,18) = {Gcd(48, 18)}");`,
        note: t("বড় `exp`-এর জন্য সর্বদা `base % mod` শুরুতেই করো।", "Always reduce `base` modulo `mod` before the loop."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("O(log n) Fast Power", "Iterative Fast Power"), detail: t("রিকার্সনের বদলে বিট-শিফট ইটারেটিভ ভার্সন O(1) স্পেসে নিরাপদ।", "Bit-shifting eliminates recursion overhead completely.") },
      { title: t("প্রতি গুণে `% MOD`", "Guard Every Multiply"), detail: t("শুধু শেষে `% MOD` নিলে মধ্যবর্তী ধাপেই `int64` ওভারফ্লো হয়!", "Applying modulo only at the end silently overflows intermediate products.") },
      { title: t("Master Theorem দিয়ে সময় মাপো", "Master Theorem Shortcut"), detail: t("`T(n) = 2T(n/2) + O(n) → O(n log n)`; `T(n) = T(n/2) + O(1) → O(log n)`।", "Instantly verify divide-and-conquer runtimes without guessing.") },
    ],
    tradeoffColumns: ["Problem", "Naive Method", "Optimal Math / D&C"],
    tradeoffs: [
      { label: t("Power a^n mod M", "Power a^n mod M"), c: t("Loop n times: O(n)", "O(n) multiplications"), rust: t("Slow & overflows early", "Fails for n = 10^9"), csharp: t("Binary Exponentiation: O(log n)", "O(log n), overflow-safe") },
      { label: t("Primes up to N", "Primes 1..N"), c: t("Trial division per x: O(N sqrt N)", "O(N sqrt N)"), rust: t("Very slow for N = 10^6", "Slow at 10^6"), csharp: t("Sieve of Eratosthenes: O(N log log N)", "O(N log log N)") },
    ],
    quiz: [
      { id: "dsa-mr-q1", question: t("`T(n) = 2T(n/2) + O(n)` রিকারেন্সটির টাইম কমপ্লেক্সিটি কোনটি?", "What is the time complexity of `T(n) = 2T(n/2) + O(n)`?"), options: [t("O(n log n)", "O(n log n)"), t("O(n^2)", "O(n^2)"), t("O(log n)", "O(log n)")], correctIndex: 0, explanation: t("Master Theorem Case 2 (`log_2(2) = 1`, `f(n) = n^1`) → `O(n log n)` (যেমন Merge Sort)।", "Case 2 of the Master Theorem yields `O(n log n)`.") },
      { id: "dsa-mr-q2", question: t("`a * b % MOD` (যেখানে `MOD = 10^9 + 7`)-এ কেবল ফাইনাল উত্তরে `%` দিলে 32-bit `int`-এ কী ঘটবে?", "In 32-bit signed integers with `MOD = 10^9 + 7`, what happens when computing `(a * b) % MOD`?"), options: [t("Silent integer overflow → ভুল/নেগেটিভ উত্তর!", "Silent signed overflow corrupting the result!"), t("কম্পাইলার নিজে BigInt বানিয়ে দেবে", "Auto-promotion to BigInt"), t("কোনো সমস্যা নেই", "No issue")], correctIndex: 0, explanation: t("`10^9 × 10^9 = 10^18`, যা 32-bit `int` সীমা (`2.1 × 10^9`) বহুগুণ ছাড়িয়ে যায়!", "Always cast operands to 64-bit (`long`/`i64`) before multiplying modulo `10^9 + 7`.") },
      { id: "dsa-mr-q3", question: t("Sieve of Eratosthenes-এ প্রাইম `p`-এর গুণিতক কাটা `2*p`-এর বদলে `p*p` থেকে শুরু করা যায় কেন?", "Why can the Sieve of Eratosthenes start crossing multiples at `p*p` instead of `2*p`?"), options: [t("`p*k` (`k < p`) সংখ্যাগুলো আগেই ছোট প্রাইম ফ্যাক্টর দিয়ে কাটা হয়ে গেছে!", "Every smaller multiple `k*p` (`k < p`) was already crossed off by smaller primes!"), t("`2*p` কখনো যৌগিক সংখ্যা হয় না", "2*p is always prime"), t("মেমরি অর্ধেক কমানোর জন্য", "Only to halve array length")], correctIndex: 0, explanation: t("এর ফলে অপ্রয়োজনীয় রিপিট ওয়ার্ক কমে `O(N log log N)` পাওয়া যায়।", "Skipping already-marked smaller multiples avoids redundant writes.") },
      { id: "dsa-mr-q4", question: t("নন-টেইল রিকার্সিভ ফাংশন `10^6` গভীরতায় চালালে কী এরর আসে?", "Running a non-tail recursive function to depth `10^6` triggers which failure?"), options: [t("Stack Overflow (কল-স্ট্যাক সীমা শেষ)", "Stack Overflow exhausting thread call stack"), t("DNS timeout", "DNS timeout"), t("Garbage collector pause only", "GC pause only")], correctIndex: 0, explanation: t("প্রতিটি কল ফ্রেম স্ট্যাকে জায়গা নেয়; গভীর ইনপুটে explicit stack বা iterative লুপ ব্যবহার করো।", "Convert deep recursion to an explicit loop/stack in production code.") },
      { id: "dsa-mr-q5", question: t("`gcd(10^18, 10^18 - 1)` বের করতে Euclidean অ্যালগরিদম কয়টি ধাপ নেবে?", "How fast does Euclid's `gcd(a, b)` terminate on huge inputs?"), options: [t("মাত্র ১–২টি ধাপ (`a % b = 1` → পরের ধাপেই উত্তর `1`!)", "1–2 steps (`a % b` shrinks drastically every iteration)"), t("`10^18`টি ধাপ", "10^18 steps"), t("সর্বদা `sqrt(a)` ধাপ", "sqrt(a) steps")], correctIndex: 0, explanation: t("সবচেয়ে খারাপ কেস (পরপর Fibonacci সংখ্যা)-এও এটি মাত্র `O(log min(a,b))` ধাপে শেষ হয়।", "Even worst-case consecutive Fibonacci inputs finish in logarithmic steps.") },
    ],
    furtherReading: [REF_CP_BINEXP, REF_ROADMAP_DSA, REF_RECURRENCES, REF_CTCI],
    deepChapter: {
      primer: {
        title: t("প্রি-ফ্লাইট: ৩টি গুরুত্বপূর্ণ শব্দ", "Pre-Flight: 3 Core Terms"),
        intro: t("এই লেসনের মূল ধারণাগুলো:", "Lock these in first:"),
        terms: [
          { term: "Modular Arithmetic", meaning: t("সংখ্যার সীমা ধরে রাখতে প্রতি অপারেশনে `% MOD` নেওয়া।", "Arithmetic wrapped inside `[0, M-1]` to prevent overflow.") },
          { term: "Recurrence Relation", meaning: t("একটি বড় সমস্যার সময়কে ছোট সাবপ্রবলেমের সময় দিয়ে প্রকাশ করার সমীকরণ।", "Equation expressing runtime `T(n)` via smaller subproblems.") },
          { term: "Tail Call", meaning: t("যখন রিকার্সিভ কলই ফাংশনের একদম শেষ কাজ (এর পরে আর গুণ/যোগ বাকি নেই)।", "Recursive call returned directly with zero pending work.") },
        ],
      },
      naiveExample: {
        heading: t("সাধারণ ভুল: নেগেটিভ মডুলো ও লিনিয়ার পাওয়ার", "Naive Mistake: Negative Modulo & O(n) Power"),
        intro: t("C/Rust/JS/C#-এ `-3 % 5` দেয় **`-3`** (পাইথনের `2` নয়!) — অ্যারে ইনডেক্স হিসেবে ব্যবহার করলেই ক্র্যাশ!", "Remainder in C/JS/Rust preserves negative sign — indexing directly crashes!"),
        lang: "c",
        code: `int idx = (-3) % 5; // -3 in C! Out-of-bounds read!`,
        output: `Undefined behavior / ArrayIndexOutOfBoundsException!`,
        whyItFailed: [t("সর্বদা `((x % mod) + mod) % mod` ব্যবহার করো যাতে মান `[0, mod-1]` থাকে।", "Normalize negative remainders via `((x % m) + m) % m`.")],
      },
      microSteps: [
        { stepTitle: t("ধাপ ১: Iterative Binary Power", "Step 1: Inspect Bits of Exponent"), explain: t("এক্সপোনেন্টের প্রতিটি বিট `1` হলেই ফলাফলে বর্তমান `base` গুণ করো।", "Multiply result whenever the current lowest bit of `exp` is set."), lang: "rust", code: `// exp = 13 (binary 1101) => base^8 * base^4 * base^1`, output: `4 loop steps instead of 13`, breakdown: [t("যেকোনো `10^9` এক্সপোনেন্ট মাত্র ৩০টি ধাপেই শেষ!", "Even `exp = 10^9` takes just 30 iterations.")] },
      ],
      traps: [
        { title: t("Trap 1: Negative `%` Array Index", "Negative Modulo Out-of-Bounds"), severity: "crash", lang: "csharp", incorrectCode: `int bucket = hashKey % tableSize; // negative if hashKey < 0!`, errorOutput: `IndexOutOfRangeException: Index was outside bounds of array.`, correctCode: `int bucket = ((hashKey % tableSize) + tableSize) % tableSize;`, explanation: t("হ্যাশ ভ্যালু ঋণাত্মক হলে `%` নেগেটিভ ইনডেক্স দেয়।", "Always normalize remainder into non-negative bucket range.") },
        { title: t("Trap 2: Missing Base Case", "Infinite Recursion Stack Overflow"), severity: "crash", lang: "c", incorrectCode: `int fact(int n) { return n * fact(n - 1); }`, errorOutput: `Segmentation fault (core dumped) — stack overflow!`, correctCode: `int fact(int n) { return n <= 1 ? 1 : n * fact(n - 1); }`, explanation: t("বেস কেস ছাড়া অথবা ভুল ডিরেকশনে (`n + 1`) কল করলে কল-স্ট্যাক ভরে ক্র্যাশ হয়।", "Always guard base cases with `<=` (not just `==`) to stop negative inputs too.") },
        { title: t("Trap 3: `p * p` Overflow in Sieve", "32-bit `p*p` Overflow in Sieve"), severity: "perf", lang: "rust", incorrectCode: `for mut m in (p * p..=n).step_by(p) { /* wraps if p > 46340 in i32! */ }`, errorOutput: `Panic: attempt to multiply with overflow (or infinite loop in C)!`, correctCode: `// Loop outer p while p * p <= n using usize/u64`, explanation: t("বড় `n`-এ `i * i` ৩২-বিট সীমা ছাড়িয়ে নেগেটিভ হয়ে অসীম লুপ বানাতে পারে।", "Use `usize`/`u64` or check `p <= n / p`.") },
      ],
      advancedDive: {
        heading: t("ইন্টারভিউ Follow-Up Probes (Mid → Staff+)", "Interview Follow-Up Probes"),
        intro: t("প্র্যাকটিস প্রবলেম: **`/practice/fast-binary-exp`** ও **`/practice/happy-number-cycle`**।", "Pair directly with `/practice/fast-binary-exp` and `/practice/happy-number-cycle`."),
        blocks: [
          { title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** `gcd(a,b)` থেকে `lcm(a,b)` ওভারফ্লো-সেফ কীভাবে লিখবে? (`(a / gcd(a,b)) * b`!) **Senior:** প্রোডাকশনে গভীর রিকার্সিভ DFS/JSON পার্সার Stack Overflow করলে কীভাবে ঠিক করবে? **Staff+:** ক্রিপ্টো/RSA-তে ১,০২৪-বিট মডুলার এক্সপোনেনশিয়েশন টাইমিং সাইড-চ্যানেলমুক্ত রাখতে কী সাবধানতা লাগে?", "**Mid:** Overflow-safe LCM = `(a / gcd(a,b)) * b`. **Senior:** Convert deep recursion to explicit heap stack. **Staff+:** Constant-time modular exponentiation against timing attacks.") },
        ],
        checklist: [t("মডুলার গুণের আগে ৬৪-বিট/১২৮-বিট কাস্ট।", "Widened intermediates before `% MOD`."), t("প্রতিটি রিকার্সনে বেস কেস `<=` গার্ড ও স্ট্যাক ডেপথ চিন্তা।", "Explicit stack limit checked for large inputs.")],
      },
      practicePrompt: {
        title: t("মিনি চ্যালেঞ্জ: Safe LCM & Fast Power", "Mini Challenge: Overflow-Safe LCM"),
        prompt: t("দুটি বড় `u64` সংখ্যার `lcm(a, b)` ও `mod_pow` লেখো যাতে `a * b` আগে গুণ করে ওভারফ্লো না হয়।", "Implement overflow-safe `lcm(a, b)` and iterative `mod_pow`."),
        hint: t("আগে ভাগ (`a / gcd(a, b)`), তারপর গুণ (`* b`)!", "Divide before multiplying."),
        lang: "rust",
        sampleSolution: `fn lcm(a: u64, b: u64) -> u64 { if a == 0 || b == 0 { 0 } else { (a / gcd(a, b)) * b } }`,
        variationTwists: [
          { title: t("Modular Inverse", "Fermat Little Theorem"), prompt: t("প্রাইম `MOD = 10^9 + 7` হলে `(a / b) % MOD` বের করতে `mod_pow(b, MOD - 2, MOD)` ব্যবহার করো।", "Compute modular division using Fermat's inverse.") },
          { title: t("Matrix Power", "O(log n) Fibonacci"), prompt: t("`2×2` ম্যাট্রিক্স ফাস্ট-পাওয়ার দিয়ে `n = 10^18`-তম Fibonacci বের করো!", "Use 2×2 matrix exponentiation for `fib(10^18) mod M`.") },
        ],
      },
      nextBridge: {
        text: t("ম্যাথ ও রিকার্শনের পর এবার শুরু করো আসল ইন্টারভিউ ওয়ার্কহর্স: Arrays, Strings, Hash Tables, Two Pointers ও Sliding Window!", "Next, tackle the highest-frequency interview foundation: Arrays, Hash Tables, Two Pointers & Sliding Window."),
        nextSlug: "dsa-arrays-strings-hashing-windows",
        nextTitle: t("Arrays, Hashing & Windows", "Arrays, Hashing & Windows"),
      },
    },
  },

  // 2. L2: Arrays, Strings, Hashing, Two Pointers & Sliding Window
  {
    slug: "dsa-arrays-strings-hashing-windows",
    stageId: 6,
    order: 651,
    codeMode: "tri-lang",
    title: t(
      "অ্যারে, স্ট্রিং, হ্যাশ টেবিল, Prefix Sum, Two Pointers ও Sliding Window",
      "Arrays, Strings, Hash Tables, Prefix Sums, Two Pointers & Sliding Window",
    ),
    shortTitle: t("Arrays, Hashing & Windows", "Arrays, Hashing & Windows"),
    summary: t(
      "ইন্টাভিউয়ের ৪০%+ প্রশ্ন আসে এই ১টি অধ্যায় থেকে! কনটিগুয়াস মেমরি, amortized growth, hash collisions, Prefix Sum+Map, Two Pointers ও Sliding Window invariants শেখো।",
      "Over 40% of coding interviews come from this family. Master contiguous arrays, amortized doubling, hash collisions, prefix sums, two pointers, and sliding windows.",
    ),
    readMinutes: 25,
    difficulty: "Beginner",
    prerequisites: ["dsa-math-recursion-divide-conquer"],
    whyItMatters: t(
      "CPU ক্যাশ-লাইন লোকালিটির কারণে অ্যারে লিংকড লিস্টের চেয়ে অনেক দ্রুত। আর বেশিরভাগ `O(n²)` নেস্টেড লুপকে মাত্র ১টি **Hash Map**, **Prefix Sum**, অথবা **Sliding Window** দিয়ে `O(n)`-এ নামিয়ে আনা যায়!",
      "Contiguous arrays dominate real CPU performance via cache locality. Hash maps, prefix sums, two pointers, and sliding windows turn most `O(n²)` scans into `O(n)`.",
    ),
    mentalModel: {
      heading: t("কখন কোন লিনিয়ার প্যাটার্ন নেবে?", "Pick the Right O(n) Linear Pattern"),
      paragraphs: [
        t(
          "**Dynamic Array (`Vec` / `List<T>`):** ক্যাপাসিটি পূর্ণ হলে **২× ডাবল** করে রিলোকেট করে → প্রতিটি `push`-এর **Amortized** খরচ **`O(1)`**! (শুধু `+1` বাড়ালে `O(n²)` হয়!)।",
          "**Dynamic Arrays:** Doubling capacity on overflow yields **amortized `O(1)`** append (`+1` linear growth degrades to `O(n²)` total copy cost).",
        ),
        t(
          "**Hash Table (`Map` / `Set`):** গড়ে `O(1)` লুকআপ, কিন্তু খারাপ হ্যাশ ফাংশনে সব কী এক বাকেটে পড়লে (Hash-Collision DoS!) `O(n)` হয়ে যায় — তাই প্রোডাকশনে সিডেড হ্যাশ (SipHash) জরুরি।",
          "**Hash Tables:** Average `O(1)` lookups via chaining or open addressing (with tombstones on delete). Defend against adversarial collision DoS with randomized hash seeds (SipHash).",
        ),
        t(
          "**Two Pointers বনাম Sliding Window বনাম Prefix Sum:** সর্টেড জোড়া/প্যালিনড্রোম = **Two Pointers**; *ধনাত্মক* সাবঅ্যারে/সাবস্ট্রিং = **Sliding Window**; **ঋণাত্মক সংখ্যাসহ** সাবঅ্যারে যোগফল `k` = **Prefix Sum + Hash Map**!",
          "**Pattern Chooser:** Sorted pairs/symmetry → **Two Pointers**; monotonic contiguous constraints → **Sliding Window**; subarray sums **with negative numbers** → **Prefix Sum + Hash Map**.",
        ),
      ],
      analogy: t(
        "একটি ট্রেনের বগিতে জানালা দিয়ে রাস্তার নির্দিষ্ট অংশ দেখছ (Sliding Window): ট্রেন সামনে এগোলে ডানের নতুন গাছ ঢোকে, বামের পুরনো গাছ বের হয় — পুরো শহর নতুন করে গুনতে হয় না!",
        "Sliding a window frame across a bookshelf updates only the entering and exiting book instead of re-counting the whole shelf.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "তুমি `nums = [1, -1, 1, -1]` এবং `k = 0` ইনপুটে **Sliding Window** চালালে। এটি কি সঠিক সাবঅ্যারে সংখ্যা (`4`) দেবে?",
        "Does a standard shrinking **Sliding Window** correctly count subarrays summing to `k = 0` on `nums = [1, -1, 1, -1]`?",
      ),
      answer: t(
        "**না! ভুল উত্তর দেবে!** ঋণাত্মক সংখ্যা থাকায় উইন্ডো বাড়ালে যোগফল কমে যেতে পারে ও কমালে বেড়ে যেতে পারে — মনোটোনিসিটি ভেঙে যায়! এখানে বাধ্যতামূলক সমাধান: **Prefix Sum + Hash Map (`O(n)`)**।",
        "**No — it breaks completely!** Negative numbers destroy monotonicity (expanding can lower the sum). Use **Prefix Sum + Hash Map** (`/practice/subarray-sum-equals-k`) instead!",
      ),
    },
    visualizerId: "big-o",
    visualizerIntro: t(
      "নেস্টেড লুপ O(n²) বনাম Sliding Window / Hash Map O(n) গ্রোথের বিশাল পার্থক্য দেখো।",
      "Contrast `O(n²)` nested loops against single-pass `O(n)` windows and hash maps.",
    ),
    codeExample: {
      title: t("Prefix Sum + Frequency Map (Negative-Safe Subarray Count) — C / Rust / C#", "Prefix Sum + Map (Handles Negatives) — C / Rust / C#"),
      description: t("ঋণাত্মক সংখ্যাসহ সাবঅ্যারে যোগফল `k` গোনার `O(n)` ক্লিন টেমপ্লেট।", "Count contiguous subarrays summing to `k` even with negative values."),
      c: {
        code: `#include <stdio.h>
static int subarray_sum_baseline(const int *a, int n, int k) {
    int count = 0;
    for (int i = 0; i < n; i++) {
        int s = 0;
        for (int j = i; j < n; j++) { s += a[j]; if (s == k) count++; }
    }
    return count;
}
int main(void) {
    int a[] = {1, -1, 1, -1};
    printf("count=%d\\n", subarray_sum_baseline(a, 4, 0));
    return 0;
}`,
        note: t("C-তে `O(n)` পেতে ওপেন-অ্যাড্রেসিং হ্যাশ ম্যাপ (linear probing + load factor < 0.7) যুক্ত করো।", "Pair with an open-addressing hash map in raw C for true `O(n)`."),
        runCmd: "gcc -O2 -Wall arr_hash.c -o arr_hash && ./arr_hash",
      },
      rust: {
        code: `use std::collections::HashMap;
fn subarray_sum(nums: &[i32], k: i32) -> i32 {
    let mut freq = HashMap::from([(0, 1)]);
    let (mut sum, mut count) = (0, 0);
    for &x in nums {
        sum += x;
        count += freq.get(&(sum - k)).copied().unwrap_or(0);
        *freq.entry(sum).or_insert(0) += 1;
    }
    count
}
fn main() { println!("count={}", subarray_sum(&[1, -1, 1, -1], 0)); }`,
        note: t("Rust-এর ডিফল্ট `HashMap` **SipHash** ব্যবহার করে — Hash-Collision DoS থেকে নিরাপদ!", "Rust's default SipHash defends against adversarial hash-flooding DoS."),
        runCmd: "rustc arr_hash.rs && ./arr_hash",
      },
      csharp: {
        code: `int SubarraySum(int[] nums, int k) {
    var freq = new Dictionary<int, int> { [0] = 1 };
    int sum = 0, count = 0;
    foreach (var x in nums) {
        sum += x;
        if (freq.TryGetValue(sum - k, out var c)) count += c;
        freq[sum] = freq.GetValueOrDefault(sum) + 1;
    }
    return count;
}
Console.WriteLine($"count={SubarraySum([1, -1, 1, -1], 0)}");`,
        note: t("`freq[0] = 1` দিতে ভুললে শুরু থেকেই `k` হওয়া সাবঅ্যারে বাদ পড়ে!", "Seed `freq[0] = 1` so prefix subarrays starting at index 0 count."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("ঋণাত্মক সংখ্যা → Prefix + Map", "Negatives Break Windows"), detail: t("Sliding Window শুধু মনোটোনিক/ধনাত্মক শর্তে চলে; ঋণাত্মক হলে Prefix Sum + Map।", "Use prefix-sum hashing whenever elements can be negative.") },
      { title: t("Doubling = Amortized O(1)", "Grow Arrays Exponentially"), detail: t("ক্যাপাসিটি `+1` নয়, `×2` বাড়াও যাতে কপি কস্ট লিনিয়ার থাকে।", "Linear capacity increments turn `n` appends into `O(n²)` copying.") },
      { title: t("String Concat ট্র্যাপ", "Avoid Loop String Concat"), detail: t("লুপে `s += ch` (immutable string) করলে `O(n²)` — `StringBuilder` / `Vec` ব্যবহার করো।", "Always accumulate strings in a mutable buffer (`O(n)`).") },
    ],
    tradeoffColumns: ["Pattern", "Time / Space", "Breaks When"],
    tradeoffs: [
      { label: t("Two Pointers", "Two Pointers"), c: t("O(n) / O(1)", "O(n) / O(1)"), rust: t("Sorted pairs, in-place", "Sorted pairs / symmetry"), csharp: t("Unsorted arbitrary queries", "Unsorted data without extra structure") },
      { label: t("Sliding Window", "Sliding Window"), c: t("O(n) / O(k)", "O(n) / O(k)"), rust: t("Substrings & positive sums", "Monotonic subarray constraints"), csharp: t("Negative numbers breaking monotonicity", "Negative numbers") },
      { label: t("Prefix Sum + HashMap", "Prefix + Map"), c: t("O(n) / O(n)", "O(n) / O(n)"), rust: t("Exact sum k with negatives", "Exact target sums w/ negatives"), csharp: t("Longest/min variable window non-exact", "Extra O(n) memory cost") },
    ],
    quiz: [
      { id: "dsa-ah-q1", question: t("একটি লুপে `n = 100,000` বার immutable স্ট্রিংয়ে `s += 'a'` করলে Java/C#/JS-এ কত সময় লাগতে পারে?", "What happens when appending one char 100,000 times via immutable `s += 'a'`?"), options: [t("`O(n²)` কপি → বিলিয়ন ক্যারেক্টার কপি হয়ে মারাত্মক ধীর!", "`O(n²)` repeated full-string copies"), t("সবসময় `O(1)`", "Always `O(1)`"), t("`O(log n)`", "O(log n)")], correctIndex: 0, explanation: t("প্রতিবার নতুন বড় স্ট্রিং বানিয়ে আগের সব অক্ষর কপি করতে হয়; `StringBuilder`/`push_str` ব্যবহার করো।", "Use mutable buffers (`StringBuilder`, `String`, `array.join`) for linear time.") },
      { id: "dsa-ah-q2", question: t("Open-Addressing Hash Table-এ ডিলিট করার সময় স্লটটিকে পুরো খালি (`EMPTY`) করে দিলে কী ভয়ঙ্কর বাগ হয়?", "In an open-addressing hash table, why does resetting a deleted slot directly to `EMPTY` break lookups?"), options: [t("প্রোব চেইন মাঝখানে ছিঁড়ে যায় — পরের বাকেটে থাকা বিদ্যমান কী আর খুঁজে পাওয়া যাবে না! (`TOMBSTONE` লাগে)", "It breaks the probe chain, hiding existing keys stored further down!"), t("CPU গরম হয়ে যায়", "CPU overheats"), t("কোনো বাগ নেই", "No bug")], correctIndex: 0, explanation: t("ডিলিটে `TOMBSTONE` মার্কার বসাও যাতে সার্চ চলতে থাকে, কিন্তু ইনসার্ট সেই স্লট পুনর্ব্যবহার করতে পারে।", "Mark deletions with tombstones (or backward-shift delete) to preserve probe invariants.") },
      { id: "dsa-ah-q3", question: t("JS-এ `[10, 2, 1].sort()` কী আউটপুট দেয়?", "What does `[10, 2, 1].sort()` return in JavaScript?"), options: [t("`[1, 10, 2]` (স্ট্রিং হিসেবে lexicographic সর্ট!)", "`[1, 10, 2]` (lexicographical string sort!)"), t("`[1, 2, 10]`", "`[1, 2, 10]`"), t("`[10, 2, 1]`", "`[10, 2, 1]`")], correctIndex: 0, explanation: t("সংখ্যা সর্ট করতে JS-এ সবসময় `.sort((a, b) => a - b)` দাও।", "Default JS `.sort()` compares UTF-16 code units as strings.") },
      { id: "dsa-ah-q4", question: t("`subarraySumEqualsK`-এ `freq` ম্যাপে বর্তমান `sum` যোগ করার আগে `sum - k` চেক করা জরুরি কেন?", "Why check `freq.get(sum - k)` BEFORE inserting `sum` into the map?"), options: [t("`k = 0` হলে খালি সাবঅ্যারে নিজেকেই মিলিয়ে ভুল ডাবল-কাউন্ট করবে!", "When `k = 0`, checking after insert falsely counts the empty subarray!"), t("মেমরি কমানোর জন্য", "Saves memory"), t("অর্ডার বদলালে একই ফল আসে", "Order never matters")], correctIndex: 0, explanation: t("আগের ইনডেক্সগুলোতে দেখা `sum - k` শুধু বৈধ নন-এম্পটি সাবঅ্যারে তৈরি করে।", "Lookup strictly prior prefixes to forbid zero-length matches.") },
      { id: "dsa-ah-q5", question: t("একটি পাবলিক HTTP API-তে অ্যাটাকার ইচ্ছাকৃতভাবে একই বাকেটে হ্যাশ হওয়া ১০,০০০ JSON কী পাঠালে কী আক্রমণ ঘটে?", "An attacker sends 10,000 JSON keys colliding into one hash bucket. What happens on an unseeded hash table?"), options: [t("Hash-Collision DoS: লুকআপ `O(1)` থেকে `O(n)`-এ নেমে গিয়ে পুরো API CPU ১০০% হয়ে পড়ে!", "Hash-flooding DoS degrades `O(n)` inserts into `O(n²)` CPU exhaustion!"), t("মেমরি লিক শূন্য হয়", "Zero impact"), t("DNS বন্ধ হয়", "DNS fails")], correctIndex: 0, explanation: t("এটি ঠেকাতে SipHash/Randomized Seed অথবা চেনিংয়ে বড় বাকেট ব্যালান্সড ট্রি (Java HashMap treeification) লাগে।", "Use keyed hash seeds (SipHash) or treeified buckets to resist collision attacks.") },
    ],
    furtherReading: [REF_ROADMAP_DSA, REF_CTCI],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight Terms"), intro: t("লিনিয়ার অপ্টিমাইজেশনের ৩টি ভিত্তি:", "Core terms:"), terms: [{ term: "Amortized O(1)", meaning: t("মাঝে মাঝে ১টি দামি রিসাইজ হলেও `n`টি অপারেশনের গড় খরচ `O(1)`।", "Occasional `O(n)` resizing spreads to constant average cost per op.") }, { term: "Tombstone", meaning: t("Open-addressing টেবিলে ডিলিটেড স্লটের মার্কার।", "Sentinel marker preserving probe chains after deletion.") }, { term: "Invariant", meaning: t("প্রতিটি উইন্ডো স্টেপের আগে ও পরে যে শর্তটা সর্বদা সত্য থাকে।", "Property kept strictly true as pointers advance.") }] },
      naiveExample: { heading: t("ভুল: নেস্টেড লুপে সাবঅ্যারে খোঁজা", "Naive: O(n²) Nested Loops & String Concat"), intro: t("১ লাখ আইটেমে `O(n²)` মানে ১০ বিলিয়ন অপারেশন!", "`10^5` items → `10^10` steps → instant timeout!"), lang: "csharp", code: `// Bad: string s = ""; for (int i=0;i<100000;i++) s += "x";`, output: `Timeout / massive Gen2 GC allocations!`, whyItFailed: [t("immutable স্ট্রিং ও নেস্টেড স্ক্যান — উভয়ই `O(n²)`।", "Replace with mutable buffer and linear prefix/window state.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: Window Shrink Loop", "Step 1: Expand Right, Shrink Left"), explain: t("স্লাইডিং উইন্ডোতে `left` কখনো পেছনে যায় না — তাই ভেতরে `while` থাকলেও মোট সময় `O(n)`!", "Even with a nested `while`, `left` moves monotonically → `2n` total ops."), lang: "rust", code: `// for r in 0..n { add(a[r]); while !valid() { remove(a[l]); l += 1; } ans = ans.max(r - l + 1); }`, output: `Total pointer moves <= 2n`, breakdown: [t("প্রতিটি উপাদান একবার ঢোকে ও সর্বোচ্চ একবার বেরোয়।", "Each element enters and leaves once.")] }],
      traps: [
        { title: t("Trap 1: Sliding Window With Negatives", "Window Fails on Negative Values"), severity: "perf", lang: "csharp", incorrectCode: `while (sum > k) sum -= nums[l++]; // WRONG if nums has negatives!`, errorOutput: `Silently misses valid subarrays like [1, -1, 2]`, correctCode: `// Switch to Prefix Sum + Dictionary<int, int>`, explanation: t("ঋণাত্মক সংখ্যা মনোটোনিসিটি ভেঙে দেয়।", "Monotonic shrink requires non-negative values.") },
        { title: t("Trap 2: JavaScript Lexicographic Sort", "JS Default `.sort()` Bug"), severity: "crash", lang: "c", incorrectCode: `// In JS: [10, 2, 1].sort() => [1, 10, 2] !`, errorOutput: `Two-pointer scan fails on unsorted numbers`, correctCode: `// In JS: nums.sort((a, b) => a - b)`, explanation: t("সবসময় নিউমেরিক কম্পারেটর পাস করো।", "Always pass an explicit numeric comparator in JS.") },
        { title: t("Trap 3: Hash Table Load Factor = 1.0", "Severe Probing Degradation"), severity: "perf", lang: "rust", incorrectCode: `// Linear probing table allowed to grow 98% full without resize`, errorOutput: `Lookup latency spikes 50x due to primary clustering!`, correctCode: `// Resize & rehash at load_factor >= 0.70 (doubling capacity)`, explanation: t("লোড ফ্যাক্টর ০.৭-এর ওপরে উঠলে ক্লাস্টারিংয়ে `O(1)` ভেঙে `O(n)` হয়।", "Keep load factor below `0.7` in open-addressing tables.") },
      ],
      advancedDive: { heading: t("ইন্টারভিউ Probes ও `/practice` লিংক", "Probes & Live `/practice` Links"), intro: t("সরাসরি প্র্যাকটিস করো: **`/practice/product-except-self`**, **`/practice/subarray-sum-equals-k`**, **`/practice/three-sum-zero`**, **`/practice/permutation-in-string`**।", "Drill live: `product-except-self`, `subarray-sum-equals-k`, `three-sum-zero`, `permutation-in-string`."), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** `Product Except Self` ডিভিশন ছাড়া ও `0` সহ কীভাবে? **Senior:** HashMap-এ অ্যামরটাইজড `O(1)` কেন এবং কখন রিসাইজ ল্যাটেন্সি স্পাইক করে (Redis progressive rehashing!)? **Staff+:** Hash-Collision DoS থেকে পাবলিক API বাঁচাতে কী করবে?", "**Mid:** Prefix×Suffix without division. **Senior:** Progressive rehashing prevents latency cliffs (Redis). **Staff+:** Randomized hash seeds against collision DoS.") }], checklist: [t("স্লাইডিং উইন্ডোর আগে নেগেটিভ সংখ্যা চেক।", "Checked for negative elements before picking window."), t("হ্যাশ ম্যাপে লোড ফ্যাক্টর ও ওভারফ্লো যাচাই।", "Verified hash resize threshold and collision handling.")] },
      practicePrompt: {
        title: t("মিনি চ্যালেঞ্জ: `Longest Substring Without Repeating`", "Mini Challenge: Max Unique Window"),
        prompt: t("একটি স্ট্রিংয়ে কোনো পুনরাবৃত্ত অক্ষর ছাড়া দীর্ঘতম সাবস্ট্রিং বের করো — `l` পেছনে না যাওয়ার গার্ড (`l = max(l, lastSeen + 1)`) সহ!", "Find the longest unique-character substring keeping `left` strictly monotonic."),
        hint: t("পুরোনো `lastSeen` বর্তমান `l`-এর বামে থাকলে `l` কমানো যাবে না!", "Clamp `left = Math.max(left, lastSeen[ch] + 1)`."),
        lang: "rust",
        sampleSolution: `// See live judge at /practice/max-unique-streak`,
        variationTwists: [
          { title: t("At Most K Distinct", "Generalize to K Distinct"), prompt: t("এবার সর্বোচ্চ `K`টি ভিন্ন অক্ষর অনুমোদন করে উইন্ডো লজিক আপডেট করো।", "Adapt window shrink rule for at most `K` distinct chars.") },
          { title: t("Unicode Safety", "Handle UTF-8 Runes"), prompt: t("বাইট ইনডেক্স নয়, বাংলা/ইমোজি অক্ষর (`chars()`) ধরে হিসাব করো।", "Iterate Unicode scalar values instead of raw bytes.") },
        ],
      },
      nextBridge: { text: t("এবার যাও পয়েন্টার ও অর্ডার ট্র্যাকিংয়ের মূল অস্ত্রে: Linked List, Stack, Queue ও Monotonic Deque!", "Next up: Linked Lists, Floyd Cycle Detection, Stacks, and Monotonic Queues."), nextSlug: "dsa-linked-list-stack-monotonic-queue", nextTitle: t("Lists, Stacks & Monotonic", "Lists, Stacks & Monotonic") },
    },
  },

  // 3. L2: Linked List, Stack, Queue & Monotonic Stack/Queue
  {
    slug: "dsa-linked-list-stack-monotonic-queue",
    stageId: 6,
    order: 652,
    codeMode: "tri-lang",
    title: t(
      "লিংকড লিস্ট, স্ট্যাক, কিউ ও মনোটোনিক স্ট্যাক/ডেক",
      "Linked Lists, Stacks, Queues & Monotonic Stack / Deque",
    ),
    shortTitle: t("Lists, Stacks & Monotonic", "Lists, Stacks & Monotonic"),
    summary: t(
      "Dummy Head, Floyd Tortoise-Hare সাইকেল ডিটেকশন, `O(1)` LRU (Doubly Linked List + Map) এবং `O(n)` Monotonic Stack/Deque হাতে-কলমে শিখো।",
      "Master dummy heads, Floyd's cycle detection, O(1) LRU cache design, monotonic stacks for next-greater queries, and O(n) monotonic deques for sliding maxima.",
    ),
    readMinutes: 23,
    difficulty: "Intermediate",
    prerequisites: ["dsa-arrays-strings-hashing-windows"],
    whyItMatters: t(
      "`Daily Temperatures`, `Largest Rectangle in Histogram`, `Trapping Rain Water` ও `Sliding Window Maximum`-এর মতো Hard/Medium ইন্টারভিউ প্রশ্নের গোপন অস্ত্রই হলো **Monotonic Stack/Deque**। আর **LRU Cache** হলো `HashMap + Doubly Linked List`-এর মাস্টারপিস!",
      "Monotonic stacks/deques collapse brutal `O(n²)` range queries to `O(n)`. Combining a doubly linked list with a hash map yields the iconic `O(1)` LRU Cache.",
    ),
    mentalModel: {
      heading: t("LIFO / FIFO → Monotonic (অপ্রয়োজনীয় ছোট/বড় মান ছেঁটে ফেলো)", "Keep Only Useful Candidates"),
      paragraphs: [
        t(
          "**Dummy Head (Linked List):** হেড নোড মুছে ফেলা বা ইনসার্ট করার সময় বিশেষ `if (head == null)` বাগ এড়াতে সামনে একটি ভুয়া `dummy` নোড বসাও → শেষে `dummy.next` রিটার্ন করো।",
          "**Dummy Sentinel Head:** Prepending a fake sentinel node unifies head deletion/insertion with middle nodes, eliminating special-case crashes.",
        ),
        t(
          "**Floyd Cycle Detection (O(1) space):** `slow` ১ ধাপ, `fast` ২ ধাপ। সাইকেল থাকলে তারা নিশ্চিতভাবে মিলবে; তারপর `slow = head` দিয়ে দুজনকে ১ ধাপ করে চালালে ঠিক **সাইকেলের প্রবেশদ্বারে** দেখা হবে!",
          "**Floyd's Tortoise & Hare:** Fast moves 2×, slow 1×. Meeting proves a cycle; resetting one pointer to `head` and walking both 1× meets strictly at the cycle entry.",
        ),
        t(
          "**Monotonic Stack / Deque:** স্ট্যাকে কেবল ক্রমবর্ধমান বা ক্রমহ্রাসমান **ইনডেক্স** রাখো। কোনো বড় সংখ্যা এলে তার চেয়ে ছোট পুরনো সব ইনডেক্স পপ করো — প্রতিটি উপাদান সর্বোচ্চ ১ বার ঢোকে ও ১ বার বেরোয় → **`O(n)`**!",
          "**Monotonic Stack / Deque:** Evict dominated indices permanently. Every index enters once and leaves once → amortized `O(n)` time for Next Greater / Sliding Max queries.",
        ),
      ],
      analogy: t(
        "এক লাইনে দাঁড়িয়ে সবাই ডানে তাকাচ্ছে — তোমার সামনে একজন ৭ ফুটের মানুষ দাঁড়ালে তার পেছনের ৫ ফুটের কাউকে আর কখনো দেখা যাবে না! **Monotonic Stack** ওই অদৃশ্য ৫ ফুটের লোকগুলোকে সাথে সাথে বাদ দেয়।",
        "If a 7-foot person steps in front of a 5-foot person, nobody ahead will ever see the shorter one again — pop dominated indices immediately.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "JavaScript-এ `Queue` বানানোর জন্য একটি অ্যারেতে `queue.shift()` কল করে ১০০,০০০ আইটেম প্রসেস করলে কত সময় লাগবে?",
        "What is the runtime of processing 100,000 items using `const q = []; q.push(x); q.shift();` in JavaScript?",
      ),
      answer: t(
        "**`O(n²)`!!** `Array.shift()` প্রতিবার বাকি সব উপাদানকে ১ ঘর বামে সরায় (`~5 × 10^9` কপি)! আসল `O(n)` পেতে **`head++` ইনডেক্স পয়েন্টার** অথবা **Ring Buffer / Deque** ব্যবহার করো!",
        "**`O(n²)`!!** `shift()` shifts every remaining element left on every pop. Use a `head++` cursor or ring-buffer deque for true `O(1)` dequeue!",
      ),
    },
    visualizerId: "stack-heap",
    visualizerIntro: t(
      "LIFO স্ট্যাক ফ্রেম ও পয়েন্টার অর্ডার কীভাবে ইন-প্লেস অপারেশন চালায় তা বুঝে নাও।",
      "Visualize LIFO stack behavior and pointer-based heap allocations.",
    ),
    codeExample: {
      title: t("Next Greater Element (Monotonic Stack O(n)) — C / Rust / C#", "Next Greater Element (Monotonic Stack) — C / Rust / C#"),
      description: t("ডানের প্রথম বড় সংখ্যার দূরত্ব `O(n)` সময়ে বের করো।", "Compute distance to the next warmer/greater element in strictly linear time."),
      c: {
        code: `#include <stdio.h>
static void next_greater(const int *a, int n, int *ans) {
    int st[64], top = 0;
    for (int i = 0; i < n; i++) ans[i] = 0;
    for (int i = 0; i < n; i++) {
        while (top > 0 && a[i] > a[st[top - 1]]) {
            int idx = st[--top];
            ans[idx] = i - idx;
        }
        st[top++] = i;
    }
}
int main(void) {
    int t[] = {73,74,75,71,69,72,76,73}, ans[8];
    next_greater(t, 8, ans);
    for (int i = 0; i < 8; i++) printf("%d ", ans[i]);
    puts(""); return 0;
}`,
        note: t("স্ট্যাকে ভ্যালু নয়, **ইনডেক্স** রাখলেই দূরত্ব (`i - idx`) ও আনসার স্লট সরাসরি পাওয়া যায়।", "Store indices, not values, to compute distances directly."),
        runCmd: "gcc -O2 -Wall mono_stack.c -o mono_stack && ./mono_stack",
      },
      rust: {
        code: `fn daily_temperatures(t: &[i32]) -> Vec<usize> {
    let mut ans = vec![0; t.len()];
    let mut st: Vec<usize> = Vec::new();
    for i in 0..t.len() {
        while st.last().is_some_and(|&top| t[i] > t[top]) {
            let idx = st.pop().unwrap();
            ans[idx] = i - idx;
        }
        st.push(i);
    }
    ans
}
fn main() { println!("{:?}", daily_temperatures(&[73,74,75,71,69,72,76,73])); }`,
        note: t("`while` লুপ থাকলেও প্রতিটি ইনডেক্স একবারই `push/pop` হয় → `O(n)`।", "Each index is pushed and popped at most once."),
        runCmd: "rustc mono_stack.rs && ./mono_stack",
      },
      csharp: {
        code: `int[] NextWarmer(int[] t) {
    var ans = new int[t.Length];
    var st = new Stack<int>();
    for (int i = 0; i < t.Length; i++) {
        while (st.Count > 0 && t[i] > t[st.Peek()]) {
            int idx = st.Pop(); ans[idx] = i - idx;
        }
        st.Push(i);
    }
    return ans;
}
Console.WriteLine(string.Join(", ", NextWarmer([73,74,75,71,69,72,76,73])));`,
        note: t("একই প্যাটার্ন `Largest Rectangle in Histogram`-এও চলে!", "Same invariant powers Histogram & Trapping Rain Water."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("`Array.shift()` নয়!", "Never Use O(n) `shift()`"), detail: t("BFS/Deque-এ `head++` বা `VecDeque` / `LinkedList` ব্যবহার করো।", "Hidden O(n) shifts turn linear BFS into quadratic TLE.") },
      { title: t("Dummy Head জীবন বাঁচায়", "Sentinel Nodes Cut Bugs"), detail: t("হেড ডিলিট ও এম্পটি লিস্ট কেস আলাদা হ্যান্ডেল করতে হয় না।", "Eliminates null-head special cases cleanly.") },
      { title: t("CPU Cache: Array > Linked List", "Cache Locality Matters"), detail: t("র‍্যান্ডম হিপ নোড পয়েন্টার-চেসিং আধুনিক CPU-তে অ্যারের চেয়ে ১০–৫০× ধীর।", "Prefer contiguous ring buffers over pointer-chased nodes in hot loops.") },
    ],
    tradeoffColumns: ["Structure", "Fast Op", "Trap"],
    tradeoffs: [
      { label: t("Singly Linked List", "Linked List"), c: t("O(1) head insert/delete", "O(1) splice"), rust: t("Poor CPU cache locality", "Cache-miss pointer chasing"), csharp: t("No O(1) random access", "O(n) indexing") },
      { label: t("Monotonic Stack", "Monotonic Stack"), c: t("O(n) next greater/smaller", "O(n) range extremes"), rust: t("Stores indices, strictly ordered", "Index invariant tricky"), csharp: t("Forgetting remaining stack tail", "Flush/sentinel needed for Histogram") },
    ],
    quiz: [
      { id: "dsa-lm-q1", question: t("`Reverse Linked List` ইন-প্লেস করার সময় `cur.next = prev;` লেখার আগে কোন লাইনটি না লিখলে পুরো লিস্ট হারিয়ে যাবে?", "When reversing a linked list in-place, what must run before `cur.next = prev;`?"), options: [t("`next = cur.next;` সেভ করে রাখা!", "Save `next = cur.next;` before rewiring!"), t("`prev = null;`", "Reset prev"), t("`head.next = null;`", "Clear head")], correctIndex: 0, explanation: t("পয়েন্টার ঘোরানোর আগে পরের নোডের ঠিকানা না রাখলে বাকি চেইন মেমোরিতে হারিয়ে যাবে (leak/lost chain)।", "Saving `cur.next` keeps the unreversed suffix reachable.") },
      { id: "dsa-lm-q2", question: t("`O(1)` `get()` ও `O(1)` `put()` সহ **LRU Cache** বানাতে কোন ২টি ডেটা স্ট্রাকচার একসাথে লাগে?", "Which two structures combine to implement an `O(1)` LRU Cache?"), options: [t("Hash Map + Doubly Linked List", "Hash Map + Doubly Linked List"), t("Binary Search Tree + Stack", "BST + Stack"), t("Singly Linked List + Queue", "Singly Linked List + Queue")], correctIndex: 0, explanation: t("Map দেয় `O(1)` লুকআপ; Doubly Linked List দেয় `O(1)` মুভ-টু-হেড ও টেইল ইভিকশন (সর্বদা `prev` পয়েন্টার লাগে!)।", "Singly linked list cannot detach an arbitrary middle node in O(1).") },
      { id: "dsa-lm-q3", question: t("`Sliding Window Maximum`-এর Monotonic Deque-এ আমরা ভ্যালু নয় বরং **ইনডেক্স** রাখি কেন?", "Why store indices instead of values inside the Sliding Window Maximum deque?"), options: [t("উইন্ডোর বাম সীমা (`dq[front] <= i - k`) পার হয়েছে কি না তা নিখুঁতভাবে জানতে!", "To check exact expiration against the window's left boundary `i - k`!"), t("ইন্টিজার ছোট হয়", "Smaller ints"), t("ডেক শুধু ইনডেক্স সাপোর্ট করে", "Deque restriction")], correctIndex: 0, explanation: t("ডুপ্লিকেট ভ্যালু থাকলে শুধু ভ্যালু দিয়ে পুরনো আর নতুন উপাদান আলাদা করা যায় না।", "Duplicate values make value-based eviction ambiguous.") },
      { id: "dsa-lm-q4", question: t("`Largest Rectangle in Histogram`-এ লুপ শেষে স্ট্যাকে আটকে থাকা বারগুলো কীভাবে প্রসেস করবে?", "In Histogram max-area, what catches bars still sitting in the monotonic stack after the loop ends?"), options: [t("শেষে একটি কাল্পনিক `height = 0` সেন্টিলেন পুশ/লুপ করা!", "Process one trailing sentinel bar of height `0`!"), t("ওগুলো বাদ দিয়ে দাও", "Discard them"), t("আরেকটি সম্পূর্ণ নেস্টেড লুপ চালাও", "Run a nested loop")], correctIndex: 0, explanation: t("`0` সব বাকি বারকে পপ করে তাদের ডান সীমানা `n` ধরে এরিয়া বের করে নেয়।", "Sentinel `0` cleanly flushes every remaining bar in `O(1)` per bar.") },
      { id: "dsa-lm-q5", question: t("JS-এ `const q = []; q.push(x); q.shift();` দিয়ে ১ লক্ষ নোডের BFS চালালে এটি TLE হয় কেন?", "Why does JS BFS using `q.shift()` time out on 100k nodes?"), options: [t("প্রতিটি `shift()` বাকি সব উপাদান সরিয়ে `O(n)` নেয় → মোট `O(n²)`!", "Each `shift()` re-indexes the remaining array (`O(n²)` total)!"), t("BFS সর্বদা এক্সপোনেনশিয়াল", "BFS is exponential"), t("JS মেমোরি ১ KB", "1 KB memory cap")], correctIndex: 0, explanation: t("একটি `head` ইনডেক্স বা `ring buffer` দিলে প্রকৃত `O(n)` সময় পাওয়া যায়।", "Use a `head` cursor instead of mutating array index 0.") },
    ],
    furtherReading: [REF_ROADMAP_DSA, REF_CTCI],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight Terms"), intro: t("মূল কাঠামো:", "Core vocabulary:"), terms: [{ term: "Sentinel / Dummy", meaning: t("এজ কেস মুছতে বসানো সহায়ক হেড বা টেইল নোড।", "Extra anchor node removing null-boundary checks.") }, { term: "Monotonic", meaning: t("সর্বদা শুধু বড়→ছোট বা ছোট→বড় ক্রম মেনে চলা।", "Strictly ordered container discarding dominated candidates.") }, { term: "Ring Buffer", meaning: t("মডুলো র‍্যাপ-অ্যারাউন্ড দিয়ে `O(1)` কিউ/ডেক।", "Circular array supporting O(1) push/pop with zero shifts.") }] },
      naiveExample: { heading: t("ভুল: `shift()` কিউ ও Singly-List LRU", "Naive: O(n) `shift()` & Missing Back-Pointers"), intro: t("একটি ভুল ডেটা স্ট্রাকচার চয়েস `O(n)` সমাধানকে `O(n²)` বানিয়ে দেয়!", "One wrong dequeue primitive quietly turns linear algorithms quadratic."), lang: "csharp", code: `// Bad in hot BFS: list.RemoveAt(0); // O(n) every single dequeue!`, output: `100,000 dequeues = 5,000,000,000 element moves!`, whyItFailed: [t("সর্বদা `Queue<T>` / `VecDeque` / `head++` ব্যবহার করো।", "Always pick an O(1) head-pop structure.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: Floyd Cycle Entry Proof", "Step 1: Reset Slow to Head"), explain: t("মিট করার পর `p1 = head, p2 = meet`; দুজনেই ১ ধাপ করে এগোলে সাইকেল শুরুতেই মিলবে!", "Math guarantees `dist(head → entry) ≡ dist(meet → entry) (mod cycleLen)`."), lang: "c", code: `/* slow=head; while (slow != fast) { slow=slow->next; fast=fast->next; } */`, output: `Exact cycle entry found in O(1) space`, breakdown: [t("`happy-number` এবং `Find Duplicate Number`-এও সরাসরি কাজ করে!", "Applies directly to implicit sequences too.")] }],
      traps: [
        { title: t("Trap 1: LRU Update Missing Move-To-Head", "LRU `get()` Forgot Recency Refresh"), severity: "crash", lang: "csharp", incorrectCode: `public int Get(int key) => map.TryGetValue(key, out var n) ? n.Val : -1;`, errorOutput: `Evicts hottest recently-read key instead of least-recently-used!`, correctCode: `// Detach node and MoveToFront(node) on BOTH Get and Put-overwrite!`, explanation: t("`get()` রিড করলেও আইটেমটি MRU হয়ে যায়।", "Every read hit must refresh recency.") },
        { title: t("Trap 2: Head Deletion Without Dummy", "Null Dereference Deleting Head"), severity: "crash", lang: "c", incorrectCode: `prev->next = cur->next; // crashes when deleting head (prev == NULL)!`, errorOutput: `SIGSEGV on [1], n = 1`, correctCode: `struct Node dummy = {0, head}; /* prev starts at &dummy */`, explanation: t("ডামি নোড থাকলে `prev` কখনো `NULL` হয় না।", "Dummy head guarantees a valid predecessor.") },
        { title: t("Trap 3: `>=` vs `>` in Monotonic Stack", "Double-Counting Equal Histogram Bars"), severity: "perf", lang: "rust", incorrectCode: `while h[i] > h[top] { /* breaks strict boundary when duplicate heights exist */ }`, errorOutput: `Wrong subarray count on duplicate values like [2, 2, 2]`, correctCode: `// Pick strict < on one side and <= on the other side consistently!`, explanation: t("সাবঅ্যারে কন্ট্রিবিউশন গোনায় ডুপ্লিকেট এড়াতে এক পাশে strict, অন্য পাশে non-strict inequality রাখো।", "Break ties asymmetrically (`<` left, `<=` right) to avoid double counting.") },
      ],
      advancedDive: { heading: t("লাইভ `/practice` লিংক ও ইন্টারভিউ Probes", "Live `/practice` Links & Probes"), intro: t("হাতে-কলমে সমাধান করো: **`/practice/bounded-lru-cache`**, **`/practice/sliding-window-maximum`**, **`/practice/remove-nth-from-end`**, **`/practice/eval-rpn-expression`**।", "Practice live: `bounded-lru-cache`, `sliding-window-maximum`, `remove-nth-from-end`, `eval-rpn-expression`."), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** `Valid Parentheses` ও `Eval RPN`। **Senior:** প্রোডাকশন `LRU`-তে কনকারেন্সি/লক কনটেনশন কমাতে কীভাবে শার্ড করবে (Sharded/TinyLFU)? **Staff+:** Redis/Linux পেজ-ক্যাশ কেন খাঁটি LRU নয় বরং Approximate-LRU / Clock অ্যালগরিদম ব্যবহার করে?", "**Mid:** Stack syntax eval. **Senior:** Sharded LRU / TinyLFU avoids global mutex locks. **Staff+:** Why Linux & Redis approximate LRU using Clock/random sampling to cut pointer overhead.") }], checklist: [t("কোনো লুপে `shift()` / `RemoveAt(0)` নেই।", "Zero hidden O(n) front removals."), t("ডুপ্লিকেট ও এম্পটি লিস্ট কেস টেস্ট করা।", "Tested empty, 1-node, and duplicate cases.")] },
      practicePrompt: {
        title: t("মিনি চ্যালেঞ্জ: `O(1)` Min Stack", "Mini Challenge: Constant-Time MinStack"),
        prompt: t("`push`, `pop`, `top` এবং `getMin()` — চারটিই `O(1)` সময়ে করা স্ট্যাক বানাও (`min` পেয়ার স্টোর করে)।", "Build a stack supporting O(1) `getMin()`."),
        hint: t("প্রতিটি পুশের সাথে বর্তমান রানিং `min` পেয়ার হিসেবে সেভ করো।", "Store `(value, minSoFar)` per frame."),
        lang: "csharp",
        sampleSolution: `// Full interactive test at /practice/min-tracker-stack`,
        variationTwists: [
          { title: t("Save Memory", "Aux Min-Stack Compression"), prompt: t("কেবল নতুন `val <= currentMin` এলেই মিন-স্ট্যাকে পুশ করে স্পেস বাঁচাও।", "Push onto aux stack only when `val <= top`.") },
          { title: t("Add TTL", "LRU With Expiry"), prompt: t("তোমার LRU Cache-এ lazy `expiresAt` যুক্ত করো।", "Add lazy expiration checks on `get()` in your LRU micro-build.") },
        ],
      },
      nextBridge: { text: t("এবার যাও লগারিথমিক সার্চিং, স্ট্যাবল সর্টিং ও ব্যাকট্র্যাকিং ডিসিশন-ট্রিতে!", "Next: Binary Search on Answer Spaces, Sorting Trade-offs, and Pruned Backtracking."), nextSlug: "dsa-binary-search-sorting-backtracking", nextTitle: t("Binary Search, Sort & Backtrack", "Binary Search, Sort & Backtrack") },
    },
  },
];
