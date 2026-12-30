import type { BiText, LessonData, ReadingRef } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

const REF_CP_BITS: ReadingRef = {
  title: "Bit Manipulation — CP-Algorithms",
  author: "CP-Algorithms",
  section: t("XOR, Bitmasks & Brian Kernighan Trick", "XOR, Bitmasks & Brian Kernighan Trick"),
  isFree: true,
  url: "https://cp-algorithms.com/algebra/bit-manipulation.html",
};

const REF_CP_EXT_GCD: ReadingRef = {
  title: "Extended Euclidean Algorithm — CP-Algorithms",
  author: "CP-Algorithms",
  section: t("ax + by = gcd(a, b) & Diophantine Equations", "ax + by = gcd(a, b) & Diophantine Equations"),
  isFree: true,
  url: "https://cp-algorithms.com/algebra/extended-euclid-algorithm.html",
};

const REF_CP_MOD_INV: ReadingRef = {
  title: "Modular Inverse — CP-Algorithms",
  author: "CP-Algorithms",
  section: t("Extended Euclid & Fermat's Little Theorem", "Extended Euclid & Fermat's Little Theorem"),
  isFree: true,
  url: "https://cp-algorithms.com/algebra/module-inverse.html",
};

const REF_CP_NCR: ReadingRef = {
  title: "Binomial Coefficients — CP-Algorithms",
  author: "CP-Algorithms",
  section: t("Factorial & Inverse Factorial O(1) nCr", "Factorial & Inverse Factorial O(1) nCr"),
  isFree: true,
  url: "https://cp-algorithms.com/combinatorics/binomial-coefficients.html",
};

const REF_CP_LCA: ReadingRef = {
  title: "Lowest Common Ancestor - Binary Lifting — CP-Algorithms",
  author: "CP-Algorithms",
  section: t("O(n log n) Preprocessing & O(log n) Query", "O(n log n) Preprocessing & O(log n) Query"),
  isFree: true,
  url: "https://cp-algorithms.com/graph/lca_binary_lifting.html",
};

const REF_CTCI: ReadingRef = {
  title: "Cracking the Coding Interview (Local EBooks Vault)",
  author: "Gayle Laakmann McDowell",
  section: t("708 pp — Bit Manipulation, Arrays, Trees & Math", "708 pp — Bit Manipulation, Arrays, Trees & Math"),
  isFree: false,
};

const REF_COMBINATORICS: ReadingRef = {
  title: "Combinatorics (Local EBooks Vault)",
  author: "Course Reference",
  section: t("571 pp — Binomial Coefficients & Counting Principles", "571 pp — Binomial Coefficients & Counting Principles"),
  isFree: false,
};

export const DSA_PART4_LESSONS: LessonData[] = [
  // 1. L0-L1: Bit Manipulation & Number Theory
  {
    slug: "dsa-bit-manipulation-number-theory",
    stageId: 6,
    order: 659,
    codeMode: "tri-lang",
    title: t(
      "বিট ম্যানিপুলেশন ও নাম্বার থিওরি: XOR, Brian Kernighan, Extended GCD ও nCr",
      "Bit Manipulation & Number Theory: XOR, Kernighan, Extended GCD & nCr",
    ),
    shortTitle: t("Bit Tricks & Number Theory", "Bit Tricks & Number Theory"),
    summary: t(
      "XOR, bitmask, `n & (n - 1)` Brian Kernighan ট্রিক, `n & -n` এবং বড় মডে `Extended GCD`, `Modular Inverse` ও `O(1)` `nCr mod p` সহজ বাংলায় শিখো।",
      "Master XOR cancellation, bitmask ops, Brian Kernighan's set-bit trick, Extended Euclidean GCD, Modular Inverse, and O(1) factorial-based nCr mod p.",
    ),
    readMinutes: 24,
    difficulty: "Intermediate",
    prerequisites: ["dsa-math-recursion-divide-conquer"],
    whyItMatters: t(
      "ইন্টারভিউতে `Single Number`, `Counting Bits`, `Power of Two` প্রায় প্রতি সপ্তাহেই আসে। আর কম্বিনেটরিক্স ও প্রোবাবিলিটি প্রশ্নগুলোতে `MOD = 10^9 + 7` দিয়ে ভাগ করতে **Modular Inverse** ছাড়া সঠিক উত্তর অসম্ভব!",
      "XOR and bitmask tricks appear constantly in coding interviews (`Single Number`, subsets, flags), while Extended GCD, Modular Inverse, and `nCr mod p` unlock every counting/combinatorics problem.",
    ),
    mentalModel: {
      heading: t("বিট = ৩২টি স্বাধীন সুইচ; ভাগ = বিপরীত সংখ্যা দিয়ে গুণ", "Bits as Independent Switches; Division as Inverse Multiply"),
      paragraphs: [
        t(
          "**XOR সুপারপাওয়ার (`a ^ a = 0`, `a ^ 0 = a`):** একই সংখ্যা জোড়া লাগালেই ভ্যানিশ! তাই ডুপ্লিকেট জোড়ার ভিড়ে একা থাকা সংখ্যাটি `O(n)` সময় ও `O(1)` স্পেসেই বেরিয়ে আসে।",
          "**XOR Cancellation:** Because `a ^ a = 0` and `a ^ 0 = a` (and XOR is associative/commutative), paired elements cancel out leaving the lone element in `O(n)` time and `O(1)` space.",
        ),
        t(
          "**Brian Kernighan Trick (`n & (n - 1)`):** প্রতিবার এই একটি বিটওয়াইজ অপারেশন `n`-এর **সবচেয়ে ডানের সেট বিট (`1`)** মুছে দেয়! তাই সেট বিট গোনায় ৩২ ধাপের বদলে কেবল *কয়টি `1` আছে* ঠিক ততবার লুপ চলে। আর **`n > 0 && (n & (n - 1)) == 0`** মানেই `Power of Two`!",
          "**Brian Kernighan's Trick:** `n & (n - 1)` clears the lowest set `1` bit in a single CPU cycle — counting bits in `O(popcount)` and testing power-of-two via `n > 0 && (n & (n - 1)) == 0`.",
        ),
        t(
          "**Extended GCD → Modular Inverse → `nCr`:** মডের ভেতর সরাসরি ভাগ `(a / b) % M` **ভুল!** `b * inv ≡ 1 (mod M)` বের করো: `M` প্রাইম হলে **Fermat** (`b^(M-2) mod M`), আর সাধারণ `gcd(b, M) = 1` হলে **Extended GCD** (`ax + by = gcd`)। ফ্যাক্টোরিয়াল ও ইনভার্স ফ্যাক্টোরিয়াল প্রিকম্পিউট করলে প্রতিটি `nCr(n, r) mod p` মাত্র **`O(1)`**!",
          "**Modular Division & `nCr`:** Never divide inside `% M`. Multiply by `mod_inv(b, M)` using Fermat's `b^(M-2)` (prime `M`) or Extended Euclid (any coprime `M`). Precomputed `fact[]` and `invFact[]` answer `nCr` queries in `O(1)`!",
        ),
      ],
      analogy: t(
        "একই সুইচ দুবার চাপলে লাইট আগের অবস্থায় ফেরে — এটাই **XOR**! আর মডের ঘড়িতে ‘২ দিয়ে ভাগ’ মানে এমন সংখ্যা দিয়ে গুণ করা যা ঘুরিয়ে ১-এর সমতুল্য দেয় — সেটাই **Modular Inverse**।",
        "Flipping the same light switch twice restores its state (XOR). Dividing on a modular clock means multiplying by the number that wraps back to 1 (modular inverse).",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "C বা C++-এ ৩২-বিট সাইনড `int x = 1 << 31;` লিখলে কী ঘটে? আর `(n & (n - 1)) == 0` চেকটি **`n = 0`** ইনপুটে কী রিটার্ন করবে?",
        "What goes wrong with signed `int x = 1 << 31;` in C/C++, and what does `(n & (n - 1)) == 0` return when `n = 0`?",
      ),
      answer: t(
        "**দুটোই ক্লাসিক ইন্টারভিউ ট্র্যাপ!** ১) `1 << 31` সাইনড ৩২-বিট ইন্টিজারে **Undefined Behavior** (সর্বদা `1U << 31` বা `1ULL << 31` লেখো!)। ২) `n = 0`-এ `0 & -1 = 0`, তাই `true` দেয় — কিন্তু `0` পাওয়ার অব টু নয়! তাই **`n > 0 && (n & (n - 1)) == 0`** বাধ্যতামূলক!",
        "**Two classic traps:** (1) Shifting into the sign bit of signed 32-bit `int` is UB in C/C++ — use `1U << 31` or `1ULL << k`. (2) `0 & -1 == 0` falsely marks `0` as a power of two — always guard with `n > 0`!",
      ),
    },
    visualizerId: "big-o",
    visualizerIntro: t(
      "Naive `O(n)` বিট স্ক্যান / ফ্যাক্টোরিয়াল বনাম `O(popcount)` Kernighan এবং `O(1)` প্রিকম্পিউটেড `nCr` কুয়েরির স্কেলিং তুলনা দেখো।",
      "Contrast per-query recomputation against `O(1)` precomputed binomial queries and bit-level tricks.",
    ),
    codeExample: {
      title: t("Brian Kernighan, Extended GCD & nCr mod p — C / Rust / C#", "Kernighan Popcount, ExtGCD & nCr — C / Rust / C#"),
      description: t("বিট কাউন্টিং, মডুলার ইনভার্স (Extended Euclid) এবং ফ্যাক্টোরিয়াল ইনভার্স দিয়ে `nCr mod (10^9+7)`।", "Count set bits, compute modular inverses for any coprime modulus, and evaluate nCr mod p."),
      c: {
        code: `#include <stdio.h>
#include <stdint.h>

static int popcount_kernighan(uint64_t n) {
    int c = 0;
    while (n) { n &= (n - 1); c++; }
    return c;
}

static int64_t ext_gcd(int64_t a, int64_t b, int64_t *x, int64_t *y) {
    if (b == 0) { *x = 1; *y = 0; return a; }
    int64_t x1, y1;
    int64_t g = ext_gcd(b, a % b, &x1, &y1);
    *x = y1; *y = x1 - (a / b) * y1;
    return g;
}

static int64_t mod_inv(int64_t a, int64_t m) {
    int64_t x, y;
    if (ext_gcd(a, m, &x, &y) != 1) return -1;
    return ((x % m) + m) % m;
}

int main(void) {
    printf("bits(29)=%d, inv(3, 11)=%lld\\n",
           popcount_kernighan(29), (long long)mod_inv(3, 11));
    return 0;
}`,
        note: t("মনে রাখো: `x` ঋণাত্মক আসতে পারে, তাই সর্বদা `((x % m) + m) % m` দিয়ে নর্মালাইজ করো।", "Always normalize Extended GCD output into `[0, m - 1]`."),
        runCmd: "gcc -O2 -Wall bits_nt.c -o bits_nt && ./bits_nt",
      },
      rust: {
        code: `const MOD: u64 = 1_000_000_007;

fn popcount_bk(mut n: u64) -> u32 {
    let mut c = 0;
    while n != 0 { n &= n - 1; c += 1; }
    c
}

fn mod_pow(mut b: u64, mut e: u64, m: u64) -> u64 {
    let mut r = 1 % m; b %= m;
    while e > 0 {
        if e & 1 == 1 { r = ((r as u128 * b as u128) % m as u128) as u64; }
        b = ((b as u128 * b as u128) % m as u128) as u64; e >>= 1;
    }
    r
}

fn ncr_mod(n: usize, r: usize) -> u64 {
    if r > n { return 0; }
    let mut fact = vec![1u64; n + 1];
    for i in 1..=n { fact[i] = fact[i - 1] * i as u64 % MOD; }
    let mut inv_fact = vec![1u64; n + 1];
    inv_fact[n] = mod_pow(fact[n], MOD - 2, MOD);
    for i in (1..=n).rev() { inv_fact[i - 1] = inv_fact[i] * i as u64 % MOD; }
    fact[n] * inv_fact[r] % MOD * inv_fact[n - r] % MOD
}

fn main() { println!("bits(29)={} C(10,3)={}", popcount_bk(29), ncr_mod(10, 3)); }`,
        note: t("উল্টো দিকে `inv_fact[i-1] = inv_fact[i] * i % MOD` নিলে মাত্র ১টি `mod_pow` লাগে (`O(N)`!)।", "Only ONE `mod_pow` call precomputes all inverse factorials in `O(N)`!"),
        runCmd: "rustc bits_nt.rs && ./bits_nt",
      },
      csharp: {
        code: `const long MOD = 1_000_000_007;
int PopcountBk(ulong n) { int c = 0; while (n != 0) { n &= n - 1; c++; } return c; }
long ExtGcd(long a, long b, out long x, out long y) {
    if (b == 0) { x = 1; y = 0; return a; }
    long g = ExtGcd(b, a % b, out var x1, out var y1);
    x = y1; y = x1 - (a / b) * y1; return g;
}
long ModInv(long a, long m) => ExtGcd(a, m, out var x, out _) == 1 ? ((x % m) + m) % m : -1;
Console.WriteLine($"bits(29)={PopcountBk(29)}, inv(3,11)={ModInv(3, 11)}");`,
        note: t("প্রাইম `MOD` হলে Fermat (`b^(MOD-2)`) সহজ; নন-প্রাইম `m`-এ Extended GCD বাধ্যতামূলক!", "Use Fermat for prime moduli; Extended Euclid for composite coprime moduli."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("`n & (n - 1)` ও `n & -n`", "Core Bit Primitives"), detail: t("সর্বনিম্ন `1` বিট মুছে দেয় `n & (n - 1)` আর আলাদা করে বের করে `n & -n`।", "Lowest-bit clear powers popcount/power-of-2; lowest-bit isolate powers Fenwick BIT.") },
      { title: t("Shift Width গার্ড", "Avoid Signed Shift UB"), detail: t("C/C++-এ সবসময় `1ULL << k` (unsigned) ব্যবহার করো, কখনো `1 << 31` নয়।", "Always shift unsigned literals to avoid signed overflow UB.") },
      { title: t("১টি `mod_pow` দিয়ে সব `invFact`", "O(N) Inverse Factorial"), detail: t("`invFact[N]` একবার বের করে নিচে নেমে সব `O(1)`-এ পাওয়া যায়।", "Invert only `fact[N]` once and sweep backward to fill all inverse factorials.") },
    ],
    tradeoffColumns: ["Method", "Works When", "Complexity"],
    tradeoffs: [
      { label: t("Fermat Modular Inverse", "Fermat Inverse"), c: t("m must be prime!", "Prime m only"), rust: t("a^(m-2) mod m", "O(log m)"), csharp: t("Fails on composite m=10!", "Wrong for composite m") },
      { label: t("Extended GCD Inverse", "Extended Euclid"), c: t("Any gcd(a, m) == 1", "Any coprime m"), rust: t("Handles composite moduli", "O(log min(a, m))"), csharp: t("Normalize negative x!", "Requires positive mod norm") },
    ],
    quiz: [
      { id: "dsa-bm-q1", question: t("`n & (n - 1) == 0` দিয়ে Power of Two চেক করলে কোন ইনপুটে ভুলভাবে `true` আসে?", "Which input falsely returns `true` for `(n & (n - 1)) == 0`?"), options: [t("`n = 0` (এবং signed নেগেটিভ `INT_MIN`!)", "`n = 0` (must check `n > 0 && ...`)"), t("`n = 3`", "`n = 3`"), t("`n = 6`", "`n = 6`")], correctIndex: 0, explanation: t("`0`-এর কোনো `1` বিট নেই কিন্তু `0` পাওয়ার অব টু নয় — তাই `n > 0` গার্ড বাধ্যতামূলক।", "Always guard with `n > 0` to reject zero.") },
      { id: "dsa-bm-q2", question: t("`m = 10` (যৌগিক সংখ্যা!) হলে `3`-এর মডুলার ইনভার্স বের করতে Fermat (`3^(10-2) mod 10`) দিলে কী হয়?", "Using Fermat's `3^(m-2) mod m` when `m = 10` (composite) produces:"), options: [t("ভুল উত্তর! `3^8 mod 10 = 1` নয় বরং `1` কাকতালীয় হলেও সাধারণ `m`-এ কাজ করে না — Extended GCD বাধ্যতামূলক!", "Broken method for composite moduli — use Extended GCD!"), t("সবসময় সঠিক", "Always exact"), t("মড `10`-এ ইনভার্স থাকে না", "No inverse exists for 3 mod 10")], correctIndex: 0, explanation: t("`gcd(3, 10) = 1` হওয়ায় ইনভার্স `7` (`3×7 = 21 ≡ 1`), কিন্তু Fermat শুধু প্রাইম মডে গ্যারান্টিড!", "Extended GCD finds `3^-1 mod 10 = 7`; Fermat requires prime `m`.") },
      { id: "dsa-bm-q3", question: t("C/C++-এ ৩২-বিট ইন্টিজারে `int mask = 1 << 35;` লিখলে কী ঘটবে?", "In C/C++ with 32-bit `int`, what does `1 << 35` cause?"), options: [t("Undefined Behavior (বিট উইডথের সমান বা বেশি শিফট!)", "Undefined Behavior — shift >= type bit width!"), t("সবসময় `0` রিটার্ন করে", "Guaranteed 0"), t("BigInt তৈরি হয়", "Auto-promotes to BigInt")], correctIndex: 0, explanation: t("সর্বদা ৬৪-বিট unsigned (`1ULL << k`) এবং `k < 64` নিশ্চিত করো।", "Shift strictly less than the unsigned operand width.") },
      { id: "dsa-bm-q4", question: t("১০০,০০০টি `nCr(n, r) mod (10^9+7)` কুয়েরির জন্য কোন পদ্ধতিটি সবচেয়ে দ্রুত?", "Fastest way to answer 100k `nCr(n, r) mod (10^9+7)` queries (`n <= 10^5`)?"), options: [t("`O(N)` সময়ে `fact[]` ও `invFact[]` প্রিকম্পিউট করে প্রতিটি কুয়েরি `O(1)`!", "Precompute `fact[]` & `invFact[]` once → `O(1)` per query"), t("প্রতি কুয়েরিতে প্যাসকেল ট্রায়াঙ্গেল `O(n²)`", "Rebuild Pascal triangle per query"), t("প্রতি কুয়েরিতে `r` বার `mod_pow`", "Recompute inverse per query")], correctIndex: 0, explanation: t("একবার প্রিকম্পিউটেশন করলেই ১ লাখ কুয়েরি মাত্র কয়েক মিলিসেকেন্ডে শেষ হয়।", "Factorial inversion turns 100k queries into instant table lookups.") },
      { id: "dsa-bm-q5", question: t("অপারেটর প্রিসিডেন্স ফাঁদ: `if (x & 1 == 0)` C/Java/C#-এ ভুল কাজ করে কেন?", "Why does `if (x & 1 == 0)` silently misbehave in C/C++/C#/Java?"), options: [t("`==` এর অগ্রাধিকার `&`-এর চেয়ে বেশি — এটি আসলে `x & (1 == 0)` = `x & 0`!", "`==` binds tighter than `&`, evaluating as `x & (1 == 0)`!"), t("`&` সাপোর্ট করে না", "Unsupported operator"), t("সবসময় কম্পাইল এরর দেয়", "Always fails to compile")], correctIndex: 0, explanation: t("সর্বদা ব্র্যাকেট দিয়ে লেখো: `if ((x & 1) == 0)`।", "Always parenthesize bitwise checks before comparing.") },
    ],
    furtherReading: [REF_CP_BITS, REF_CP_EXT_GCD, REF_CP_MOD_INV, REF_CP_NCR, REF_CTCI, REF_COMBINATORICS],
    deepChapter: {
      primer: {
        title: t("প্রি-ফ্লাইট", "Pre-Flight"),
        intro: t("৩টি বিটওয়াইজ ও ম্যাথ টার্ম:", "Core vocabulary:"),
        terms: [
          { term: "Bitmask", meaning: t("একটি ইন্টিজারের বিটগুলো ব্যবহার করে ছোট সেট (`n <= 20..64`) প্রকাশ করা।", "Encoding a subset of flags or items as bits of an integer.") },
          { term: "Coprime", meaning: t("দুটি সংখ্যার `gcd(a, m) == 1` হওয়া — তখনই মডুলার ইনভার্স বিদ্যমান।", "Two integers sharing no factor > 1; required for modular inverse.") },
          { term: "Operator Precedence", meaning: t("`==` / `!=` বাইন্ড করে `&` / `|` / `^`-এর আগেই!", "Comparisons bind tighter than bitwise ops in C-family languages.") },
        ],
      },
      naiveExample: {
        heading: t("ভুল: মডের ভেতর সরাসরি ভাগ ও ব্র্যাকেটহীন `&`", "Naive: Direct Division Modulo & Precedence Bug"),
        intro: t("`(fact[n] / (fact[r] * fact[n-r])) % MOD` বড় `n`-এ পুরোপুরি ভেঙে পড়ে!", "Dividing before taking modulo fails completely once values wrap around `MOD`."),
        lang: "c",
        code: `if (n & 1 == 0) printf("even\\n"); /* BUG: parses as n & 0! */`,
        output: `Never prints "even" for any integer n!`,
        whyItFailed: [t("সর্বদা `((n & 1) == 0)` এবং ভাগের বদলে `* mod_inv(...)` ব্যবহার করো।", "Parenthesize bitwise expressions and multiply by modular inverse.")],
      },
      microSteps: [
        { stepTitle: t("ধাপ ১: Single Number II/III (XOR Split)", "Step 1: Isolate Differentiating Bit"), explain: t("দুটি একা সংখ্যা আলাদা করতে `xorAll` বের করে `diffBit = xorAll & -xorAll` নিয়ে অ্যারেটিকে ২ দলে ভাগ করো!", "Partition numbers using any set bit (`xorAll & -xorAll`) so the two unique values land in opposite buckets."), lang: "rust", code: `// let diff = xor_all & xor_all.wrapping_neg();`, output: `Splits pair into two XOR groups in O(1) space`, breakdown: [t("প্রতিটি ডুপ্লিকেট জোড়া একসাথেই থাকে ও আবার ভ্যানিশ হয়ে যায়।", "Every duplicate pair shares the same bucket and cancels.")] },
      ],
      traps: [
        { title: t("Trap 1: Signed Shift UB (`1 << 31`)", "Shifting Into Sign Bit"), severity: "crash", lang: "c", incorrectCode: `int mask = 1 << 31; // UB in signed 32-bit C/C++!`, errorOutput: `UBSan: left shift of 1 by 31 places cannot be represented in type 'int'`, correctCode: `uint32_t mask = 1U << 31;`, explanation: t("সাইনড লেফট-শিফট ওভারফ্লো Undefined Behavior।", "Always use unsigned literals for bitmasks.") },
        { title: t("Trap 2: Forgetting `n > 0` for Power of 2", "Zero Passes Power-of-Two Check"), severity: "crash", lang: "csharp", incorrectCode: `bool IsPow2(int n) => (n & (n - 1)) == 0;`, errorOutput: `IsPow2(0) wrongly returns true!`, correctCode: `bool IsPow2(int n) => n > 0 && (n & (n - 1)) == 0;`, explanation: t("`0` কখনো `2^k` নয়।", "Guard strictly with `n > 0`.") },
        { title: t("Trap 3: Direct Division Inside `nCr % MOD`", "Broken Modular Division"), severity: "perf", lang: "rust", incorrectCode: `let ans = (fact[n] / (fact[r] * fact[n - r] % MOD)) % MOD;`, errorOutput: `Wrong answer for n = 100 (division after modulo is invalid!)`, correctCode: `let ans = fact[n] * inv_fact[r] % MOD * inv_fact[n - r] % MOD;`, explanation: t("মডুলার এরিথমেটিকে ভাগ মানে ইনভার্স দিয়ে গুণ।", "Replace division with modular inverse multiplication.") },
      ],
      advancedDive: {
        heading: t("Mid → Staff+ Follow-Up Probes", "Mid → Staff+ Follow-Up Probes"),
        intro: t("এক্সারসাইজ ও ইন্টারভিউতে যাচাই করো:", "Probe deeper:"),
        blocks: [
          { title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** `Single Number III` (২টি একা সংখ্যা) `O(1)` স্পেসে কীভাবে? **Senior:** `nCr mod m` যখন `m` প্রাইম নয় (যেমন `10^9` বা `10^6`) তখন কীভাবে সমাধান করবে (Lucas / CRT / prime factorization)? **Staff+:** Redis/OS বিটম্যাপে কোটি কোটি ইউজারের ডেইলি অ্যাক্টিভ ট্র্যাকিং কীভাবে মাত্র ১২ MB-তে ধরে (`popcount` SIMD)?", "**Mid:** Split by `xor & -xor`. **Senior:** Composite moduli need CRT or prime-power factorization. **Staff+:** SIMD hardware `POPCNT` bitsets track 100M DAU in ~12 MB.") },
        ],
        checklist: [t("বিটমাস্কে unsigned টাইপ ও `==` ব্র্যাকেট চেক।", "Unsigned masks & parenthesized comparisons."), t("নন-প্রাইম মডে Fermat এড়িয়ে Extended GCD ব্যবহার।", "Used Extended GCD for non-prime moduli.")],
      },
      practicePrompt: {
        title: t("মিনি চ্যালেঞ্জ: `O(1)` Subsets & Modular `nCr`", "Mini Challenge: Bitmask Subsets & nCr"),
        prompt: t("একটি ছোট অ্যারে (`n <= 15`)-এর সব সাবসেট বিটমাস্ক দিয়ে জেনারেট করো এবং `C(100000, 50000) mod (10^9+7)` হিসাব করো।", "Enumerate all subsets via bitmasks and compute `C(100000, 50000) mod (10^9+7)`."),
        hint: t("`fact[n]`-কে একবার ইনভার্ট করে উল্টো লুপে `invFact` ভরো!", "Invert only `fact[n]` once."),
        lang: "rust",
        sampleSolution: `// Precompute fact[0..=N] and inv_fact[0..=N] using mod_pow(fact[N], MOD - 2, MOD)`,
        variationTwists: [
          { title: t("XOR Swap Edge Case", "Aliasing Bug in XOR Swap"), prompt: t("`a ^= b; b ^= a; a ^= b;` যখন `a` ও `b` একই মেমরি অ্যাড্রেসে থাকে তখন কী হয়? (`0` হয়ে যায়!)", "Explain why XOR-swap zeros out values when `a` and `b` alias.") },
          { title: t("Submask Enumeration", "O(3^n) Submasks"), prompt: t("`for (s = mask; s > 0; s = (s - 1) & mask)` লুপটি কীভাবে Bitmask DP-তে কাজে লাগে দেখো।", "Trace submask iteration complexity (`3^n`).") },
        ],
      },
      nextBridge: {
        text: t("এবার যাও অ্যারে/ম্যাট্রিক্স/সিলেকশনের সবচেয়ে জনপ্রিয় ৩টি অস্ত্রে: Kadane's Algorithm, Matrix Rotate/Spiral ও Quickselect!", "Next: Kadane's Algorithm, Matrix Rotate/Spiral traversals, and randomized O(n) Quickselect!"),
        nextSlug: "dsa-matrix-kadane-quickselect",
        nextTitle: t("Kadane, Matrix & Quickselect", "Kadane, Matrix & Quickselect"),
      },
    },
  },

  // 2. L3: Kadane's Algorithm, Matrix Traversals & Quickselect
  {
    slug: "dsa-matrix-kadane-quickselect",
    stageId: 6,
    order: 660,
    codeMode: "tri-lang",
    title: t(
      "Kadane's Algorithm, ম্যাট্রিক্স (Rotate/Spiral) ও Quickselect (Kth Largest)",
      "Kadane's Algorithm, Matrix (Rotate / Spiral) & Quickselect",
    ),
    shortTitle: t("Kadane, Matrix & Quickselect", "Kadane, Matrix & Quickselect"),
    summary: t(
      "সব-নেগেটিভ ও সার্কুলার অ্যারেসহ **Kadane's Algorithm**, ইন-প্লেস **90° Matrix Rotate ও Spiral Boundary**, এবং গড়ে `O(n)` **Randomized Quickselect** হাতে-কলমে শিখো।",
      "Master Kadane's max-subarray DP (including all-negative & circular variants), in-place 90° matrix rotation, boundary-safe spiral traversal, and randomized O(n) Quickselect.",
    ),
    readMinutes: 23,
    difficulty: "Intermediate",
    prerequisites: ["dsa-binary-search-sorting-backtracking"],
    whyItMatters: t(
      "প্রায় প্রতিটি অ্যারে-অপ্টিমাইজেশন ইন্টারভিউতে **Kadane's Algorithm** (`Max Subarray`), 2D বোর্ড ট্রাভার্সালে **Spiral/Rotate**, এবং `O(n log n)` সর্ট না করে **Kth Largest** বের করতে **Quickselect** জিজ্ঞেস করা হয়!",
      "Kadane's solves contiguous max-sum optimization in one pass, matrix rotation/spiral tests sharp index invariants, and Quickselect finds the Kth order statistic in expected linear time.",
    ),
    mentalModel: {
      heading: t("আগের বোঝা বইব নাকি নতুন করে শুরু করব?", "Extend the Streak or Start Fresh?"),
      paragraphs: [
        t(
          "**Kadane's Algorithm (`O(n)` / `O(1)`):** প্রতিটি ইনডেক্সে মাত্র ১টি সিদ্ধান্ত: `cur = max(x, cur + x)`! আগের যোগফল নেগেটিভ হলে তাকে বয়ে নিয়ে লাভ নেই — `x` থেকেই নতুন সাবঅ্যারে শুরু করো! (সার্কুলার অ্যারেতে উত্তর: **`max(maxSub, total - minSub)`**, তবে সব সংখ্যা নেগেটিভ হলে সরাসরি `maxSub`!)।",
          "**Kadane's Algorithm:** At each element decide `cur = max(x, cur + x)`. For circular arrays take `max(maxSub, total - minSub)` — guarding the all-negative edge case!",
        ),
        t(
          "**Matrix Rotate (90° CW) ও Spiral Order:** ইন-প্লেস ৯০° ক্লকওয়াইজ ঘোরাতে ২ ধাপ: **(1) Transpose (`a[i][j] ↔ a[j][i]`)**, **(2) প্রতিটি রো Reverse করো!** আর Spiral-এ ৪টি দেয়াল (`top, bottom, left, right`) কমানোর সময় `top <= bottom` ও `left <= right` চেক না দিলে শেষ লাইন দুবার প্রিন্ট হয়!",
          "**Matrix Invariants:** 90° clockwise rotation = Transpose + Reverse each row (`O(1)` extra space). Spiral traversal shrinks 4 walls while re-checking `top <= bottom` and `left <= right` to avoid double-visiting the center strip.",
        ),
        t(
          "**Quickselect (`O(n)` avg):** QuickSort দুই অর্ধেকেই রিকার্শন চালায় (`O(n log n)`); **Quickselect** কেবল **`k` যে অর্ধেকে আছে** সেই একদিকেই যায় (`n + n/2 + n/4 = 2n → O(n)` গড়ে)! কিন্তু র‍্যান্ডম পিভট ছাড়া সর্টেড ইনপুটে **`O(n²)`** হয়ে পড়ে!",
          "**Quickselect:** Partition like Quicksort but recurse strictly into the single half holding index `k`. Always randomize the pivot (or use 3-way partition for heavy duplicates!) to avoid `O(n²)` worst cases.",
        ),
      ],
      analogy: t(
        "ব্যবসায় আগের মাসের লোকসান `-৫০ লাখ` টেনে নতুন মাসে ঢোকার চেয়ে শূন্য থেকে নতুন হিসাব শুরু করা ভালো = **Kadane**! আর ১০০০ পাতার বইয়ের ঠিক ৫০০তম র‍্যাংকের পাতাটি খুঁজতে পুরো বই না সাজিয়ে শুধু মাঝের পাতা দেখে এক পাশ বাদ দেওয়া = **Quickselect**!",
        "Dropping past debt to start a fresh profit streak is Kadane's; finding the median score by discarding the irrelevant half after each partition is Quickselect.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "একটি অ্যারে `[-5, -2, -8]`-এ কেউ `int best = 0, cur = 0;` দিয়ে Kadane's চালাল, এবং Circular Kadane-তে `max(maxSub, total - minSub)` নিল। দুটি ক্ষেত্রেই কোন ভুল উত্তর আসবে?",
        "What goes wrong if you initialize `best = 0` on `[-5, -2, -8]` and blindly return `max(maxSub, total - minSub)` in Circular Kadane?",
      ),
      answer: t(
        "**`0` রিটার্ন করবে — সম্পূর্ণ ভুল!** আসল নন-এম্পটি সর্বোচ্চ সাবঅ্যারে **`-2`**! `best = nums[0], cur = nums[0]` দিয়ে শুরু করো। আর Circular-এ `total == minSub` (সব নেগেটিভ!) হলে `total - minSub = 0` হয়ে খালি সাবঅ্যারে নিয়ে নেবে — তাই `if (maxSub < 0) return maxSub;`!",
        "**Both return `0` instead of `-2`!** Seed `best = cur = nums[0]` for non-empty subarrays, and return `maxSub` directly whenever `maxSub < 0` in circular arrays.",
      ),
    },
    visualizerId: "big-o",
    visualizerIntro: t(
      "Kadane O(n) বনাম ব্রুট-ফোর্স O(n²), এবং Quickselect গড় O(n) বনাম সম্পূর্ণ সর্ট O(n log n) গ্রোথ দেখে নাও।",
      "Contrast `O(n)` Kadane/Quickselect against `O(n log n)` sorting and `O(n²)` scans.",
    ),
    codeExample: {
      title: t("Kadane (All-Negative Safe), Matrix 90° Rotate & Quickselect — C / Rust / C#", "Kadane, Matrix Rotate & Quickselect — C / Rust / C#"),
      description: t("ইন-প্লেস `O(1)` স্পেস ম্যাট্রিক্স রোটেশন, সেফ Kadane ও Kth Largest Quickselect।", "Zero-extra-space matrix rotation, negative-safe Kadane, and linear-time selection."),
      c: {
        code: `#include <stdio.h>
static int kadane(const int *a, int n) {
    int cur = a[0], best = a[0];
    for (int i = 1; i < n; i++) {
        cur = (cur + a[i] > a[i]) ? cur + a[i] : a[i];
        if (cur > best) best = cur;
    }
    return best;
}
static void rotate90(int m[3][3], int n) {
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++) { int t = m[i][j]; m[i][j] = m[j][i]; m[j][i] = t; }
    for (int i = 0; i < n; i++)
        for (int l = 0, r = n - 1; l < r; l++, r--) { int t = m[i][l]; m[i][l] = m[i][r]; m[i][r] = t; }
}
int main(void) {
    int neg[] = {-5, -2, -8};
    int mat[3][3] = {{1,2,3},{4,5,6},{7,8,9}};
    rotate90(mat, 3);
    printf("kadane=%d topRight=%d\\n", kadane(neg, 3), mat[0][2]);
    return 0;
}`,
        note: t("Transpose করার সময় `j = i + 1` দিতে ভুললে দুবার সোয়াপ হয়ে ম্যাট্রিক্স আগের অবস্থায় ফিরে যায়!", "Start `j` at `i + 1` so transpose doesn't swap elements twice!"),
        runCmd: "gcc -O2 -Wall kmq.c -o kmq && ./kmq",
      },
      rust: {
        code: `fn quickselect(a: &mut [i32], k_idx: usize) -> i32 {
    let (mut l, mut r) = (0usize, a.len() - 1);
    while l < r {
        let mid = l + (r - l) / 2; // median/mid pivot mitigates sorted input
        a.swap(mid, r);
        let pivot = a[r];
        let mut p = l;
        for i in l..r { if a[i] <= pivot { a.swap(i, p); p += 1; } }
        a.swap(p, r);
        if p == k_idx { return a[p]; }
        else if p < k_idx { l = p + 1; }
        else { r = p - 1; }
    }
    a[l]
}
fn main() {
    let mut nums = [7, 10, 4, 3, 20, 15];
    let n = nums.len();
    println!("2nd largest={}", quickselect(&mut nums, n - 2));
}`,
        note: t("অনেক ডুপ্লিকেট থাকলে (`[5,5,5,5,5]`) **3-Way Dutch Flag Partition** ব্যবহার করো নইলে `O(n²)` হয়!", "Use 3-way partitioning when inputs contain heavy duplicates."),
        runCmd: "rustc kmq.rs && ./kmq",
      },
      csharp: {
        code: `List<int> Spiral(int[][] g) {
    var res = new List<int>();
    int t = 0, b = g.Length - 1, l = 0, r = g[0].Length - 1;
    while (t <= b && l <= r) {
        for (int c = l; c <= r; c++) res.Add(g[t][c]); t++;
        for (int i = t; i <= b; i++) res.Add(g[i][r]); r--;
        if (t <= b) { for (int c = r; c >= l; c--) res.Add(g[b][c]); b--; }
        if (l <= r) { for (int i = b; i >= t; i--) res.Add(g[i][l]); l++; }
    }
    return res;
}
Console.WriteLine(string.Join(",", Spiral([[1,2,3],[4,5,6],[7,8,9]])));`,
        note: t("নিচের ও বামের লুপের আগে `if (t <= b)` ও `if (l <= r)` না দিলে ১×৩ বা ৩×১ ম্যাট্রিক্সে ডুপ্লিকেট হয়!", "Re-check `t <= b` and `l <= r` to avoid double-visiting single-row/col centers."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("Kadane: `best = nums[0]`", "Seed With First Element"), detail: t("`best = 0` দিলে সব-নেগেটিভ অ্যারেতে ভুল উত্তর `0` আসে।", "Handles all-negative arrays cleanly.") },
      { title: t("Spiral Boundary Re-Check", "Guard Reverse Sweeps"), detail: t("`t++` ও `r--` করার পর আবার `t <= b` এবং `l <= r` চেক করো।", "Prevents double-reading the middle row or column.") },
      { title: t("Quickselect Pivot & Duplicates", "Defend O(n²) Adversary"), detail: t("ফ্ল্যাকচুয়েশন ঠেকাতে র‍্যান্ডম পিভট + ডুপ্লিকেটে 3-way partition বা Min-Heap (`O(n log K)`) নাও।", "Randomize pivot + 3-way partition (or use a Min-Heap for guaranteed worst case).") },
    ],
    tradeoffColumns: ["Approach (Kth Largest)", "Avg / Worst Time", "Best Fit"],
    tradeoffs: [
      { label: t("Quickselect (Randomized)", "Quickselect"), c: t("O(n) avg / O(n^2) worst", "O(n) avg"), rust: t("In-place, mutates array", "O(1) extra space"), csharp: t("Random access array", "Fastest in-memory") },
      { label: t("Min-Heap (size K)", "Min-Heap"), c: t("O(n log K) guaranteed", "O(n log K) worst"), rust: t("K-element streaming RAM", "O(K) space"), csharp: t("Streams & small K", "Safe worst-case SLA") },
    ],
    quiz: [
      { id: "dsa-mk-q1", question: t("`[-8, -3, -6]` অ্যারেতে **Circular Kadane** চালালে `total - minSub` কত হবে এবং আসল উত্তর কত?", "On `[-8, -3, -6]`, what is `total - minSub` vs the true max non-empty subarray?"), options: [t("`total - minSub = 0` (ভুল!), আসল উত্তর **`-3`** (`maxSub < 0` হলে সরাসরি `maxSub`!)", "`total - minSub = 0` (empty!), true answer is **`-3`**"), t("দুটোই `-17`", "Both -17"), t("দুটোই `0`", "Both 0")], correctIndex: 0, explanation: t("সব উপাদান বাদ দিলে খালি সাবঅ্যারে হয়ে যায় — তাই `maxSub < 0` চেক বাধ্যতামূলক।", "When all elements are negative, never subtract `minSub` from `total`.") },
      { id: "dsa-mk-q2", question: t("ইন-প্লেস ৯০° ক্লকওয়াইজ ম্যাট্রিক্স রোটেশনে `for (j = 0; j < n; j++) swap(m[i][j], m[j][i])` চালালে কী হবে?", "Running `j = 0..n` instead of `j = i+1..n` during matrix transpose does what?"), options: [t("প্রতিটি জোড়া **দুবার সোয়াপ** হয়ে ম্যাট্রিক্স অপরিবর্তিত থাকে!", "Swaps every pair twice, canceling out the transpose!"), t("১৮০° ঘুরে যায়", "Rotates 180 degrees"), t("শুধু ডায়াগোনাল উল্টায়", "Reverses diagonal only")], correctIndex: 0, explanation: t("সর্বদা কেবল ওপরের ত্রিভুজ (`j = i + 1..n-1`) সোয়াপ করো।", "Restrict transpose swaps to the strict upper triangle.") },
      { id: "dsa-mk-q3", question: t("`1 × 4` ম্যাট্রিক্সে `Spiral Order` চালিয়ে নিচের `right → left` লুপের আগে `if (top <= bottom)` বাদ দিলে কী ঘটে?", "In Spiral Order on a `1 × 4` matrix, omitting `if (top <= bottom)` before the leftward sweep causes:"), options: [t("একই প্রথম রো উল্টোদিকে **দ্বিতীয়বার** রেজাল্টে যুক্ত হয়!", "Re-reads the single row backward, producing duplicate elements!"), t("খালি লিস্ট দেয়", "Returns empty list"), t("কোনো সমস্যা নেই", "No issue")], correctIndex: 0, explanation: t("ওপরের লুপ শেষে `top++` হয়ে `top > bottom` হয়ে গেছে — তাই বামে ফেরার আগে আবার চেক করতে হয়।", "Always re-check active bounds before bottom and left passes.") },
      { id: "dsa-mk-q4", question: t("৫ লক্ষ একই সংখ্যা `[5, 5, ..., 5]` ইনপুটে সাধারণ ২-ওয়ে Lomuto **Quickselect** চালালে কত সময় লাগবে?", "Standard 2-way Lomuto Quickselect on 500k identical elements `[5, 5, ..., 5]` runs in:"), options: [t("`O(n²)` — প্রতিবার পার্টিশন শুধু ১টি উপাদান বাদ দেয়!", "`O(n²)` because partition shrinks by only 1 element per step!"), t("`O(1)`", "O(1)"), t("`O(n log n)`", "O(n log n)")], correctIndex: 0, explanation: t("ডুপ্লিকেটে 3-Way Dutch National Flag Partition (বা Hoare/Min-Heap) ব্যবহার করো।", "Use 3-way partition or Hoare partition to survive heavy duplicates.") },
      { id: "dsa-mk-q5", question: t("কোন ডেটা সিনারিওতে Quickselect-এর বদলে **Min-Heap (`size K`)** সেরা?", "When does a `size K` Min-Heap clearly beat Quickselect for Top-K?"), options: [t("যখন ডেটা **ইনফিনিট স্ট্রিম** (RAM-এ সব আঁটে না) এবং `K` ছোট!", "Unbounded streaming data where everything doesn't fit in RAM and `K` is small"), t("যখন ইনপুট পরিবর্তন করতে মানা নেই", "Only when mutation is allowed"), t("যখন `K == N / 2`", "When finding median of static array")], correctIndex: 0, explanation: t("Quickselect-এ পুরো অ্যারে মেমরিতে ও মিউটেবল হতে হয়; Min-Heap কেবল `O(K)` RAM-এ স্ট্রিম প্রসেস করে।", "Min-Heap works single-pass on read-only streams with `O(K)` memory.") },
    ],
    furtherReading: [REF_CTCI, { title: "Data Structures & Algorithms Roadmap", author: "roadmap.sh", section: t("Arrays, Matrix & Sorting", "Arrays, Matrix & Sorting"), isFree: true, url: "https://roadmap.sh/datastructures-and-algorithms" }],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি কী-কনসেপ্ট:", "Core concepts:"), terms: [{ term: "Transpose", meaning: t("ম্যাট্রিক্সের রো ও কলাম অদলবদল (`a[i][j] ↔ a[j][i]`)।", "Flipping a matrix across its main diagonal.") }, { term: "Order Statistic", meaning: t("সর্ট করলে `k`-তম স্থানে যে মানটি বসবে।", "The element that lands at index `k` once sorted.") }, { term: "3-Way Partition", meaning: t("`< pivot`, `== pivot`, `> pivot` তিন ভাগে অ্যারে ভাগ করা।", "Separating equal keys together so duplicates skip recursion.") }] },
      naiveExample: { heading: t("ভুল: `best = 0` Kadane ও Double-Transpose", "Naive: Zero-Seeded Kadane & Full-Square Swap"), intro: t("সব নেগেটিভ অ্যারেতে `0` ও ম্যাট্রিক্স রোটেটে অপরিবর্তিত ম্যাট্রিক্স — ইন্টারভিউয়ে সবচেয়ে সাধারণ স্লিপ!", "Tiny boundary mistakes silently break core array/matrix solutions."), lang: "c", code: `for (int i = 0; i < n; i++) for (int j = 0; j < n; j++) swap(m[i][j], m[j][i]);`, output: `Matrix stays 100% unchanged after double-swapping!`, whyItFailed: [t("`j = i + 1` থেকে শুরু করো।", "Iterate strictly above the main diagonal.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: 90° CCW vs CW", "Step 1: Clockwise vs Counter-Clockwise"), explain: t("Transpose + **Row Reverse** = ৯০° CW; Transpose + **Column Reverse** (অথবা আগে Row Reverse তারপর Transpose) = ৯০° CCW!", "Flip order of transpose/reverse to toggle rotation direction effortlessly."), lang: "rust", code: `// CW: transpose then reverse rows | CCW: reverse rows then transpose`, output: `O(n^2) time, O(1) extra space`, breakdown: [t("আলাদা নতুন `n × n` অ্যারে বরাদ্দ করার দরকারই নেই।", "Zero heap allocation needed.")] }],
      traps: [
        { title: t("Trap 1: Circular Kadane All-Negative", "Empty Subarray Returned"), severity: "crash", lang: "csharp", incorrectCode: `return Math.Max(maxSub, total - minSub);`, errorOutput: `Returns 0 on [-3, -1, -2] instead of -1!`, correctCode: `return maxSub < 0 ? maxSub : Math.Max(maxSub, total - minSub);`, explanation: t("`maxSub < 0` মানেই সব সংখ্যা নেগেটিভ।", "Guard negative totals before subtracting `minSub`.") },
        { title: t("Trap 2: Spiral Single-Row Duplicate", "Missing Bound Check"), severity: "crash", lang: "csharp", incorrectCode: `for (int c = r; c >= l; c--) res.Add(g[b][c]); // no if (t <= b)!`, errorOutput: `1x3 matrix [[1,2,3]] outputs [1,2,3,2,1]!`, correctCode: `if (t <= b) { for (int c = r; c >= l; c--) res.Add(g[b][c]); b--; }`, explanation: t("`t` বেড়ে যাওয়ার পরও নিচের রো স্ক্যান বন্ধ করতে হবে।", "Always re-verify `t <= b` and `l <= r`.") },
        { title: t("Trap 3: Fixed-Pivot Quickselect DoS", "O(n²) on Sorted Input"), severity: "perf", lang: "rust", incorrectCode: `// Always picking a[r] as pivot on already-sorted 1..100,000`, errorOutput: `Latency explodes from 1 ms to 4,500 ms!`, correctCode: `// Randomize pivot index in [l, r] and use 3-way partition`, explanation: t("প্রোডাকশনে `std::nth_element` (Introselect) ব্যবহার হয় যাতে ওয়ার্স্ট-কেস `O(n)` থাকে।", "Introselect switches to Median-of-Medians/heap on deep recursion.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("আরও গভীরে:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** `Kadane`'s দিয়ে সর্বোচ্চ যোগফলের শুরু-শেষ ইনডেক্স দুটোও প্রিন্ট করো। **Senior:** `Set Matrix Zeroes` `O(1)` স্পেসে কীভাবে? (প্রথম রো/কলামকেই মার্কার বানাও!) **Staff+:** ডিস্ট্রিবিউটেড সার্ভারে ১০০ বিলিয়ন নম্বরের `P99` মিডিয়ান/পার্সেন্টাইল বের করতে Exact Quickselect নয় বরং **DDSketch / t-digest** ব্যবহার হয় কেন?", "**Senior:** Reuse row 0 / col 0 as markers for `O(1)` Set Matrix Zeroes. **Staff+:** Approximate quantiles (t-digest / DDSketch) replace Quickselect at TB scale.") }], checklist: [t("Kadane সব-নেগেটিভ ইনপুটে টেস্ট করা।", "Tested all-negative inputs."), t("Spiral-এ `1×N` ও `N×1` টেস্ট করা।", "Tested rectangular single-strip matrices.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: `Max Subarray` With Indices", "Mini Challenge: Kadane + Span Recovery"), prompt: t("Kadane লিখে কেবল যোগফল নয়, `[bestL, bestR]` ইনডেক্সও রিটার্ন করো।", "Extend Kadane's to return `(maxSum, startIdx, endIdx)` cleanly."), hint: t("যখন `a[i] > cur + a[i]`, তখনই `tmpL = i` রিসেট করো!", "Reset candidate start index only when starting a fresh streak."), lang: "rust", sampleSolution: `// Reset tmp_l = i when cur + x < x; update best_l = tmp_l when cur > best`, variationTwists: [{ title: t("Max Product Subarray", "Negative Flips Sign"), prompt: t("যোগফলের বদলে গুণফল হলে `curMin` ও `curMax` দুটোই কেন রাখতে হয় দেখো।", "Track both min and max running products.") }, { title: t("2D Max Submatrix", "Row-Compressed Kadane"), prompt: t("দুটি রো বাউন্ডারি ফিক্স করে কলাম সামগুলোর ওপর 1D Kadane চালাও (`O(R²·C)`)!", "Reduce 2D max rectangle to 1D Kadane over compressed columns.") }] },
      nextBridge: { text: t("এবার যাও ট্রির অ্যাডভান্সড ল্যাডারে: Binary Lifting দিয়ে `O(log n)` LCA ও Tree DP / Rerooting!", "Next: Binary Lifting for O(log n) Lowest Common Ancestor (LCA) and Tree DP / Rerooting."), nextSlug: "dsa-tree-dp-lca-binary-lifting", nextTitle: t("Tree DP & LCA (Binary Lifting)", "Tree DP & LCA (Binary Lifting)") },
    },
  },

  // 3. L4: Tree DP & LCA (Binary Lifting)
  {
    slug: "dsa-tree-dp-lca-binary-lifting",
    stageId: 6,
    order: 661,
    codeMode: "tri-lang",
    title: t(
      "Tree DP, Rerooting ও LCA (Binary Lifting)",
      "Tree DP, Rerooting & LCA (Binary Lifting)",
    ),
    shortTitle: t("Tree DP & LCA (Binary Lifting)", "Tree DP & LCA (Binary Lifting)"),
    summary: t(
      "`up[v][k]` জাম্প টেবিল দিয়ে **`O(log n)` LCA**, `Kth Ancestor` ও দুই নোডের দূরত্ব, এবং **Post-Order Tree DP** (`House Robber III`, Max Path Sum) ও **Rerooting DP** শেখো।",
      "Master O(n log n)-build / O(log n)-query LCA with Binary Lifting, Kth ancestor jumps, node-to-node distance, post-order Tree DP, and linear-time Rerooting DP.",
    ),
    readMinutes: 25,
    difficulty: "Advanced",
    prerequisites: ["dsa-trees-bst-heaps-tries"],
    whyItMatters: t(
      "কোম্পানির অর্গ-চার্ট, গিট কমিট হিস্টোরি, ভার্সন ট্রি বা রাউটিং নেটওয়ার্কে ‘দুটি নোডের সবচেয়ে কাছের কমন পূর্বপুরুষ কে?’ — সাধারণ প্যারেন্ট লুপে `O(n)` লাগে; **Binary Lifting** মাত্র **`O(log n)`** (১৭ জাম্পেই ১ লক্ষ নোড!) সময়ে উত্তর দেয়!",
      "Git merge-base, org charts, and routing queries rely on fast ancestor jumping. Binary Lifting answers `LCA`, `kth ancestor`, and tree distance queries in `O(log n)`!",
    ),
    mentalModel: {
      heading: t("১, ২, ৪, ৮, ১৬ ধাপ করে ওপরে লাফ দাও!", "Jump by Powers of Two (2^k)"),
      paragraphs: [
        t(
          "**Binary Lifting (`up[v][k]`):** প্রতিটি নোড `v`-এর `2^k`-তম পূর্বপুরুষ সেভ করো: **`up[v][k] = up[up[v][k-1]][k-1]`**! যেকোনো `k`-তম প্যারেন্ট পেতে `k`-এর বাইনারি বিটগুলো দেখে লাফ দাও (`O(log n)`)।",
          "**Binary Lifting Table:** `up[v][k] = up[up[v][k-1]][k-1]` stores the `2^k`-th ancestor. Answering `lca(u, v)` lifts the deeper node to equal depth, then jumps both from `LOG-1` down to `0` while parents differ!",
        ),
        t(
          "**LCA দিয়ে দূরত্ব:** দুই নোডের দূরত্ব **`dist(u, v) = depth[u] + depth[v] - 2 * depth[lca(u, v)]`**!",
          "**Distance Formula:** Once `lca(u, v)` is known, unweighted tree distance takes `O(1)` arithmetic: `depth[u] + depth[v] - 2 * depth[lca]`.",
        ),
        t(
          "**Tree DP & Rerooting:** Post-order DFS-এ প্রতিটি নোড তার চাইল্ডদের থেকে ২টি তথ্য ফেরত নেয় (যেমন `take` বনাম `skip`)। আর **Rerooting DP** ২টি DFS-এ (নিচ→ওপর, তারপর ওপর→নিচ) **প্রতিটি নোডকে রুট ধরে** উত্তর `O(n)`-এ বের করে (naive `O(n²)` নয়!)।",
          "**Tree DP & Rerooting:** Return compact child-state tuples upward in post-order DFS (`take`/`skip`, subtree sizes). Rerooting performs a second top-down DFS to compute answers for *every* root in `O(n)` total.",
        ),
      ],
      analogy: t(
        "সিঁড়ি ভেঙে ১৩ তলা ওপরে উঠতে ১ ধাপ করে ১৩ বার নয় — আগে **৮ তলা**, তারপর **৪ তলা**, তারপর **১ তলা** লাফ দাও (`8 + 4 + 1 = 13`) = **Binary Lifting**!",
        "Climbing 13 floors in jumps of 8 + 4 + 1 mirrors lifting any node upward by powers of two.",
      ),
    },
    predictPuzzle: {
      prompt: t(
        "Binary Lifting `lca(u, v)`-এ দুজনের ডেপথ সমান করার পর আমরা কি **`k = 0` থেকে `LOG-1`** লুপ চালাব, নাকি **`k = LOG-1` থেকে `0` (উল্টো!)** লুপ চালাব?",
        "After equalizing depths in Binary Lifting `lca(u, v)`, must the second loop iterate `k` **ascending (`0 → LOG-1`)** or **descending (`LOG-1 → 0`)**?",
      ),
      answer: t(
        "**অবশ্যই উল্টো (`LOG-1 → 0`)!** বড় লাফ আগে না নিলে ছোট লাফগুলো বাইনারি রিপ্রেজেন্টেশন সঠিকভাবে তৈরি করতে পারে না এবং `u`/`v` সঠিক LCA-এর ঠিক ১ ধাপ নিচে গিয়ে থামবে না!",
        "**Strictly descending (`LOG-1 → 0`)!** Just like greedy binary decomposition, taking largest valid jumps first stops both pointers exactly one step below the true LCA.",
      ),
    },
    visualizerId: "sql-index",
    visualizerIntro: t(
      "১ লক্ষ নোডের ট্রিতে লিনিয়ার প্যারেন্ট ওয়াক `O(n)` বনাম Binary Lifting জাম্প `O(log n)`-এর পার্থক্য বোঝো।",
      "Visualize logarithmic jump steps replacing linear ancestor walks.",
    ),
    codeExample: {
      title: t("Binary Lifting LCA & Tree DP (House Robber III) — C / Rust / C#", "Binary Lifting LCA & Tree DP — C / Rust / C#"),
      description: t("ডাইনামিক ডেপথ ইকুয়ালাইজেশনসহ `O(log n)` LCA ও `take/skip` Tree DP।", "Logarithmic ancestor table LCA paired with clean post-order Tree DP."),
      c: {
        code: `#include <stdio.h>
#define MAXN 16
#define LOG 5
static int up[MAXN][LOG], depth[MAXN];

static void set_parent(int v, int p) {
    up[v][0] = p; depth[v] = (v == p) ? 0 : depth[p] + 1;
    for (int k = 1; k < LOG; k++) up[v][k] = up[up[v][k - 1]][k - 1];
}
static int lca(int u, int v) {
    if (depth[u] < depth[v]) { int t = u; u = v; v = t; }
    int diff = depth[u] - depth[v];
    for (int k = 0; k < LOG; k++) if ((diff >> k) & 1) u = up[u][k];
    if (u == v) return u;
    for (int k = LOG - 1; k >= 0; k--)
        if (up[u][k] != up[v][k]) { u = up[u][k]; v = up[v][k]; }
    return up[u][0];
}
int main(void) {
    set_parent(0, 0); set_parent(1, 0); set_parent(2, 0); set_parent(3, 1); set_parent(4, 1);
    printf("lca(3,4)=%d lca(3,2)=%d\\n", lca(3, 4), lca(3, 2));
    return 0;
}`,
        note: t("রুট `0`-এর প্যারেন্ট `0` নিজে রাখলে ওভারশুটিং করলেও রুট নিরাপদে `0`-তেই থাকে (কোনো `-1` ক্র্যাশ নেই!)।", "Pointing root's parent to itself avoids out-of-bounds `-1` table lookups!"),
        runCmd: "gcc -O2 -Wall lca.c -o lca && ./lca",
      },
      rust: {
        code: `struct Node { val: i32, children: Vec<Node> }
// Returns (rob_this, skip_this)
fn tree_rob(n: &Node) -> (i32, i32) {
    let (mut take, mut skip) = (n.val, 0);
    for c in &n.children {
        let (ct, cs) = tree_rob(c);
        take += cs;
        skip += ct.max(cs);
    }
    (take, skip)
}
fn main() {
    let root = Node { val: 3, children: vec![
        Node { val: 2, children: vec![Node { val: 3, children: vec![] }] },
        Node { val: 3, children: vec![Node { val: 1, children: vec![] }] },
    ]};
    let (t, s) = tree_rob(&root);
    println!("max_rob={}", t.max(s));
}`,
        note: t("`take/skip` পেয়ার রিটার্ন করলে পুরো Tree DP মাত্র **`O(n)`** সময়ে শেষ হয়!", "Returning `(take, skip)` solves House Robber III in strictly linear time."),
        runCmd: "rustc tree_dp.rs && ./tree_dp",
      },
      csharp: {
        code: `int KthAncestor(int[][] up, int node, int k) {
    for (int bit = 0; bit < up[0].Length && node != -1; bit++)
        if (((k >> bit) & 1) == 1) node = up[node][bit];
    return node;
}
// Example: root=0 (-1), 1->0, 2->1
int[][] up = [[ -1, -1 ], [ 0, -1 ], [ 1, 0 ]];
Console.WriteLine($"2nd ancestor of 2 = {KthAncestor(up, 2, 2)}");`,
        note: t("`-1` সেন্টিনেল রাখলে `up[node][bit]` অ্যাক্সেসের আগে `node != -1` চেক করা জরুরি।", "Always guard `node != -1` if you store `-1` for missing ancestors."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("রুট প্যারেন্ট = রুট", "Self-Loop Root Trick"), detail: t("`up[root][0] = root` রাখলে ডাবল-ইন্ডেক্সিংয়ে `-1` ক্র্যাশ দূর হয়।", "Eliminates missing-parent guards inside `up[up[v][k-1]][k-1]`.") },
      { title: t("উল্টো লুপ (`LOG-1 → 0`)", "Descend Powers of Two"), detail: t("`u` ও `v` একসাথে তুলতে বড় পাওয়ার আগে নিলেই ঠিক LCA-এর নিচে থামে।", "Descending powers stop cleanly one step beneath LCA.") },
      { title: t("Tree Rerooting = `O(n)`", "2-Pass Rerooting DP"), detail: t("সব নোড থেকে দূরত্বের যোগফল বের করতে `n` বার BFS (`O(n²)`) নয় — ২টি DFS-এ `O(n)`!", "Compute subtree sizes once, then shift the root down in O(1) per edge.") },
    ],
    tradeoffColumns: ["Approach", "Build / Query", "Note"],
    tradeoffs: [
      { label: t("Naive Parent Walk", "Naive Parent Walk"), c: t("O(1) / O(n)", "O(n) query"), rust: t("TLE on skewed tree", "Fails 10^5 queries"), csharp: t("Only tiny trees", "Toy only") },
      { label: t("Binary Lifting LCA", "Binary Lifting"), c: t("O(n log n) / O(log n)", "O(log n) query"), rust: t("Supports Kth ancestor + path aggregates", "Handles max/min edge on path"), csharp: t("Best interview default", "Industry standard") },
    ],
    quiz: [
      { id: "dsa-tl-q1", question: t("`depth[u] = 5, depth[v] = 4, depth[lca(u,v)] = 2` হলে `u` থেকে `v`-এর দূরত্ব কত?", "Distance between `u` (depth 5) and `v` (depth 4) if `lca(u,v)` has depth 2?"), options: [t("`5 + 4 - 2×2 = 5`", "`5 + 4 - 2×2 = 5`"), t("`5 + 4 = 9`", "`9`"), t("`5 + 4 - 2 = 7`", "`7`")], correctIndex: 0, explanation: t("রুটের থেকে `lca` পর্যন্ত অংশ দুবার গোনা হয়েছে, তাই `2 × depth[lca]` বিয়োগ দিতে হয়।", "Subtract shared root-to-LCA prefix twice.") },
      { id: "dsa-tl-q2", question: t("Binary Lifting `lca(u, v)`-এ ডেপথ সমান করার পর যদি **`u == v`** হয়ে যায়, তাহলে LCA কে?", "After lifting `u` up to match `depth[v]`, if `u == v` already, what is the LCA?"), options: [t("`u` নিজেই! (`return u;` — `up[u][0]` নয়!)", "`u` itself (`return u;`)!"), t("`up[u][0]`", "`up[u][0]`"), t("সর্বদা রুট `0`", "Always root 0")], correctIndex: 0, explanation: t("একটি নোড অন্যটির সরাসরি পূর্বপুরুষ হলে ওপরে ওঠার পর `u == v` হবে — ওই নোডটিই LCA!", "Skip the second jump loop when one node is an ancestor of the other.") },
      { id: "dsa-tl-q3", question: t("`up[v][k] = up[up[v][k-1]][k-1]` তৈরিতে `up[root][0] = -1` রাখলে কী ক্র্যাশ হয়?", "If `up[root][0] = -1` with no guard, building `up[up[v][k-1]][k-1]` causes:"), options: [t("`up[-1][k-1]` — Out-of-bounds crash / Segfault!", "Negative array index crash (`up[-1][...]`)!"), t("সঠিক `LCA`", "Exact LCA"), t("কম মেমরি ব্যবহার", "Saves RAM")], correctIndex: 0, explanation: t("`-1` গার্ড দাও অথবা রুটকে নিজের প্যারেন্ট (`up[root][0] = root`) বানাও।", "Either guard `prev != -1` or self-loop the root.") },
      { id: "dsa-tl-q4", question: t("`Sum of Distances in Tree` (`N = 10^5`)-এ প্রতিটি নোড থেকে আলাদা BFS/DFS চালালে কী ঘটবে?", "Running separate BFS from each of `10^5` nodes to sum distances takes:"), options: [t("`O(n²)` → `10^10` অপারেশন → নিশ্চিত TLE! Rerooting DP (`O(n)`) লাগে।", "`O(n²)` TLE — use 2-pass Rerooting DP in `O(n)`!"), t("`O(n log n)`", "O(n log n)"), t("`O(n)`", "O(n)")], correctIndex: 0, explanation: t("Rerooting সূত্র: `ans[child] = ans[parent] - sub[child] + (N - sub[child])`।", "Shifting root down one edge updates distance sum in O(1).") },
      { id: "dsa-tl-q5", question: t("`N = 200,000` নোডের ট্রির জন্য `LOG` কমপক্ষে কত রাখা নিরাপদ?", "Minimum safe `LOG` table width for `N = 200,000` nodes in Binary Lifting?"), options: [t("`18` (`2^18 = 262,144 > 200,000`)", "`18` (`2^18 = 262,144 > 200,000`)"), t("`8` (`2^8 = 256`)", "`8`"), t("`10` (`2^10 = 1024`)", "`10`")], correctIndex: 0, explanation: t("সর্বদা `ceil(log2(N))` বা `2^LOG > N` নিশ্চিত করো।", "Ensure `2^LOG` strictly exceeds the maximum possible tree depth.") },
    ],
    furtherReading: [REF_CP_LCA, REF_CTCI],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি কী-কনসেপ্ট:", "Core ideas:"), terms: [{ term: "Binary Lifting", meaning: t("`2^k` জাম্প টেবিল রেখে পূর্বপুরুষে `O(log n)`-এ ওঠা।", "Jump table of power-of-two ancestors.") }, { term: "LCA", meaning: t("দুটি নোডের সবচেয়ে গভীর সাধারণ পূর্বপুরুষ।", "Deepest node that is an ancestor of both `u` and `v`.") }, { term: "Rerooting DP", meaning: t("একবার রুট `0`-এ হিসাব করে `O(1)` ডেল্টায় সব নোডকে রুট বানানো।", "Propagating parent answers down to solve every node as root in O(n).") }] },
      naiveExample: { heading: t("ভুল: সমান `u == v`-এর পরও `return up[u][0]` করা!", "Naive: Returning `up[u][0]` When `u` Is Ancestor of `v`"), intro: t("একই ব্রাঞ্চের দুটো নোডের ক্ষেত্রে `if (u == v) return u;` ভুলে গেলে এক ধাপ ওপরে ভুল প্যারেন্ট রিটার্ন করে!", "Forgetting the early return returns the parent of the LCA instead!"), lang: "c", code: `/* Missing: if (u == v) return u; -> falls through to return up[u][0]! */`, output: `Returns parent(u) instead of u!`, whyItFailed: [t("সমান ডেপথে `u == v` হলেই সাথে সাথে `return u;` করো।", "Always short-circuit immediately when equalized nodes match.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: Rerooting Shift Formula", "Step 1: Shift Root From Parent to Child"), explain: t("রুট `p` থেকে `c`-তে নামলে `c`-এর সাবট্রির **`sub[c]`** নোড ১ ধাপ *কাছে* আসে, আর বাকি **`N - sub[c]`** নোড ১ ধাপ *দূরে* যায়!", "Exact `O(1)` delta: `ans[c] = ans[p] - sub[c] + (N - sub[c])`."), lang: "rust", code: `// ans[c] = ans[p] + n - 2 * sub[c];`, output: `Computes all-roots distance sums in O(n)`, breakdown: [t("১টি bottom-up + ১টি top-down DFS যথেষ্ট।", "Two linear DFS passes solve all N roots.")] }],
      traps: [
        { title: t("Trap 1: Ascending Jump Loop in LCA", "Looping `k = 0..LOG-1`"), severity: "crash", lang: "c", incorrectCode: `for (int k = 0; k < LOG; k++) if (up[u][k] != up[v][k]) { u = up[u][k]; v = up[v][k]; }`, errorOutput: `Stops at wrong ancestor well below or above true LCA!`, correctCode: `for (int k = LOG - 1; k >= 0; k--) if (up[u][k] != up[v][k]) { u = up[u][k]; v = up[v][k]; }`, explanation: t("সবচেয়ে বড় পাওয়ার আগে ট্রাই করা বাধ্যতামূলক।", "Always iterate descending from `LOG - 1` down to `0`.") },
        { title: t("Trap 2: Missing `u == v` Early Return", "Off-By-One LCA"), severity: "crash", lang: "csharp", incorrectCode: `// After equalizing depths, jumps straight to return up[u][0];`, errorOutput: `Returns root instead of node when u is direct ancestor of v`, correctCode: `if (u == v) return u;`, explanation: t("`u == v` হলে আগেই LCA পাওয়া হয়ে গেছে।", "Early-return before the simultaneous jump loop.") },
        { title: t("Trap 3: `up[-1]` Crash on Root", "Unchecked Missing Parent"), severity: "crash", lang: "rust", incorrectCode: `up[v][k] = up[up[v][k - 1]][k - 1]; // crashes if parent == -1!`, errorOutput: `Index out of bounds when reaching above root`, correctCode: `// Self-loop root: up[root][0] = root;`, explanation: t("রুটকে নিজের প্যারেন্ট রাখলে বাউন্ডারি নিরাপদ।", "Root self-loop eliminates sentinel crashes.") },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("আরও গভীরে:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** `Binary Tree Max Path Sum`-এ রিকার্শন যা রিটার্ন করে বনাম যা গ্লোবাল `best`-এ আপডেট করে তার পার্থক্য কী? **Senior:** Weighted ট্রিতে দুই নোডের পথে **সর্বোচ্চ এজ ওয়েট** `O(log n)`-এ বের করতে Binary Lifting কীভাবে বাড়াবে (`maxEdge[v][k]`)? **Staff+:** `O(n log n)` নয় বরং **`O(n)` প্রিপ্রসেস + `O(1)` LCA** (Euler Tour + RMQ Sparse Table) কখন দরকার পড়ে?", "**Senior:** Store `maxEdge[v][k]` alongside `up[v][k]` for `O(log n)` path max queries. **Staff+:** Euler Tour + Sparse Table achieves `O(1)` LCA queries.") }], checklist: [t("`LOG` সাইজ `2^LOG > N` চেক করা।", "Verified `2^LOG > N`."), t("Tree DP-তে `take/skip` বা return vs global-max আলাদা রাখা।", "Separated returned branch gain from global split path.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: `Sum of Distances in Tree` (Rerooting)", "Mini Challenge: 2-Pass Rerooting"), prompt: t("একটি `n`-নোড ট্রির প্রতিটি নোড থেকে বাকি সব নোডের দূরত্বের যোগফল `O(n)`-এ বের করো।", "Solve all-roots distance sums in `O(n)` using two DFS passes."), hint: t("`ans[c] = ans[p] + n - 2 * sub[c]`!", "Apply the O(1) root-shift formula in the second DFS."), lang: "rust", sampleSolution: `// Pass 1: compute sub[v] and ans[0]. Pass 2: push ans[c] = ans[p] + n - 2 * sub[c]`, variationTwists: [{ title: t("Path Max Edge", "Weighted Lifting"), prompt: t("`up[v][k]`-এর সাথে `mx[v][k]` রেখে দুই নোডের পথের সর্বোচ্চ ওয়েট `O(log n)`-এ বের করো।", "Augment Binary Lifting with max edge weight per jump.") }, { title: t("Distance = K Check", "Subtree Distance DP"), prompt: t("একটি ট্রিতে ঠিক `K` দূরত্বে থাকা নোড জোড়ার সংখ্যা DP-তে কীভাবে গুনবে ভাবো।", "Track depth frequency buckets per subtree.") }] },
      nextBridge: { text: t("এবার যাও গ্রাফের হাই-ইম্প্যাক্ট অ্যালগরিদমগুলোতে: Floyd-Warshall, Bipartite Check ও Tarjan's SCC / Bridges!", "Next: Floyd-Warshall all-pairs shortest path, Bipartite 2-coloring, and Tarjan's SCC & Bridges."), nextSlug: "dsa-floyd-tarjan-bipartite", nextTitle: t("Floyd, Tarjan & Bipartite", "Floyd, Tarjan & Bipartite") },
    },
  },
];
