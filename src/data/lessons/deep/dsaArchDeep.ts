import type { DeepChapterContent } from "@/types/content";

export const DSA_ARCH_DEEP_MAP: Record<string, DeepChapterContent> = {
  // =========================================================================
  // 1. Problem Solving & Big-O Growth
  // =========================================================================
  "problem-solving-big-o": {
    primer: {
      title: {
        bn: "Big-O ও Constraints পড়ার ৫টি মূল শব্দ",
        en: "5 Terms That Unlock Big-O & Constraint Analysis",
      },
      intro: {
        bn: "কোড লেখার আগেই ইনপুটের সীমা (`N`) দেখে কোন অ্যালগরিদম টিকবে আর কোনটি টাইমআউট করবে তা বুঝতে এই ৫টি ধারণা অপরিহার্য।",
        en: "Before writing line one, master these five concepts to predict from input constraints (`N`) which algorithm finishes in 1ms and which times out.",
      },
      terms: [
        {
          term: "Asymptotic Growth (Big-O)",
          meaning: {
            bn: "ইনপুট `N` অনেক বড় হলে অপারেশনের সংখ্যা কীভাবে বাড়ে তার ঊর্ধ্বসীমা—এটি মেশিনের স্পিড নয়, স্কেলিং আচরণ মাপে।",
            en: "The upper-bound growth rate of operations as `N` scales toward infinity—measuring scalability rather than raw clock speed.",
          },
        },
        {
          term: "Constraint Budget (~10^8 ops/sec)",
          meaning: {
            bn: "আধুনিক এক কোর CPU সাধারণত সেকেন্ডে ~`10^7` থেকে `10^8` সাধারণ লুপ অপারেশন করতে পারে; তাই `N <= 10^5` হলে `O(n log n)` বা `O(n)` দরকার।",
            en: "A single modern CPU core executes roughly `10^7`–`10^8` simple ops/sec, so `N <= 10^5` requires `O(n log n)` or `O(n)`.",
          },
        },
        {
          term: "Amortized O(1)",
          meaning: {
            bn: "কখনো কখনো ব্যয়বহুল রিসাইজ (`O(n)`) ঘটলেও, `N`টি অপারেশনের গড় খরচ যখন `O(1)` থাকে—যেমন ডাইনামিক অ্যারে (`List.Add` / `Vec::push`) দ্বিগুণ হলে।",
            en: "When occasional expensive `O(n)` resizes are spread across many cheap `O(1)` operations so the average cost per op stays `O(1)` (e.g. `List.Add` / `Vec::push`).",
          },
        },
        {
          term: "Time-Space Trade-off",
          meaning: {
            bn: "অতিরিক্ত RAM (`HashSet`/`Dictionary`) খরচ করে CPU সময় `O(n^2)` থেকে `O(n)`-এ নামানো, অথবা RAM বাঁচাতে Sort (`O(n log n)`) + `O(1)` স্পেস বেছে নেওয়া।",
            en: "Spending extra RAM (`HashSet`/`Dictionary`) to drop time from `O(n^2)` to `O(n)`, or sorting in-place (`O(n log n)`) to save memory.",
          },
        },
        {
          term: "CPU Cache Locality",
          meaning: {
            bn: "RAM-এ পাশাপাশি থাকা ডেটা (`T[]`, `Vec<T>`) L1/L2 ক্যাশ লাইনে একসাথে লোড হয়; তাই একই Big-O হলেও linked list-এর চেয়ে contiguous array ১০× দ্রুত চলতে পারে।",
            en: "Contiguous memory (`T[]`, `Vec<T>`) rides CPU L1/L2 cache lines and prefetchers, making arrays far faster than pointer-chasing structures of the same Big-O.",
          },
        },
      ],
    },

    naiveExample: {
      heading: {
        bn: "অ্যান্টি-প্যাটার্ন: লুপের ভেতরে লুকানো `O(n)` স্ট্রিং জোড়া ও `List.Contains`",
        en: "Anti-Pattern: Hidden `O(n^2)` via Loop String Concat & Linear Lookups",
      },
      intro: {
        bn: "বাইরে থেকে কোডটি মাত্র একটি `for` লুপের মতো দেখায়—যেন এটি `O(n)`! কিন্তু স্ট্রিং ইমিউটেবল হওয়ায় প্রতি ধাপে পুরো স্ট্রিং নতুন করে কপি হয়ে নীরবে `O(n^2)` তৈরি করে।",
        en: "At first glance this looks like a single `O(n)` loop. Because C# strings are immutable, every `+=` copies the entire string so far—turning it into silent `O(n^2)`!",
      },
      lang: "csharp",
      code: `using System;
using System.Collections.Generic;
using System.Diagnostics;

static string BuildCsvNaive(List<string> ids, List<string> banned)
{
    string csv = "";
    foreach (string id in ids)                  // N iterations
    {
        if (banned.Contains(id)) continue;      // Hidden O(M) linear scan!
        csv += id + ",";                        // Hidden O(N) full string copy!
    }
    return csv;
}

var sw = Stopwatch.StartNew();
var ids = new List<string>();
for (int i = 0; i < 40_000; i++) ids.Add($"ORD-{i}");
var banned = new List<string> { "ORD-999999" };
string result = BuildCsvNaive(ids, banned);
sw.Stop();
Console.WriteLine($"Length={result.Length}, Elapsed={sw.ElapsedMilliseconds}ms");`,
      output: `Length=428890, Elapsed=1840ms
(At N = 100,000, this single loop stalls for >11,000ms and allocates ~25 GB of garbage!)`,
      whyItFailed: [
        {
          bn: "C#-এ `string` ইমিউটেবল: `csv += id` প্রতিবার আগের সব ক্যারেক্টার নতুন হিপ অ্যারেতে কপি করে (`1 + 2 + ... + N = N(N+1)/2 = O(n^2)`)।",
          en: "C# `string` is immutable: `csv += id` copies all prior characters on every step (`1 + 2 + ... + N = O(n^2)` bytes copied).",
        },
        {
          bn: "`banned.Contains(id)` একটি `List<string>`-এ লিনিয়ার স্ক্যান করে (`O(M)`); তাই নিষিদ্ধ তালিকা বড় হলে ভেতরের কাজ আরও বিস্ফোরিত হয়।",
          en: "`banned.Contains(id)` scans a `List<string>` linearly (`O(M)`), multiplying work to `O(N * M)` when `banned` grows.",
        },
        {
          bn: "অতিরিক্ত শর্ট-লিভড স্ট্রিং হিপে জমে GC pause বাড়িয়ে দেয় এবং ক্যাশ নষ্ট করে।",
          en: "Gigabytes of throwaway strings thrash the garbage collector and evict useful data from CPU caches.",
        },
      ],
    },

    microSteps: [
      {
        stepTitle: {
          bn: "ধাপ ১: কোড লেখার আগে Constraint টেবিল দিয়ে লক্ষ্য ঠিক করো",
          en: "Step 1: Map Input Constraints (`N`) to a Target Big-O",
        },
        explain: {
          bn: "প্রশ্নে বা প্রোডাকশন সিস্টেমে সর্বোচ্চ `N` কত হবে তা প্রথমে পড়ো। `N <= 10^5` দেখামাত্রই `O(n^2)` বাদ দিয়ে `O(n)` বা `O(n log n)` খুঁজতে হবে।",
          en: "Always inspect the maximum `N` first. Seeing `N <= 10^5` immediately rules out `O(n^2)` (~`10^10` ops) and narrows your design to `O(n)` or `O(n log n)`.",
        },
        lang: "c",
        code: `#include <stdio.h>

static const char* target_complexity(long long n) {
    if (n <= 20)        return "O(2^n) or O(n!) backtracking fits";
    if (n <= 1000)      return "O(n^2) nested loops or 2D DP fits";
    if (n <= 100000)    return "O(n log n) sort/heap or O(n) hash/two-ptr";
    if (n <= 10000000)  return "O(n) linear cache-friendly pass required";
    return "O(log n) binary search or O(1) math required";
}

int main(void) {
    long long tests[] = { 18, 800, 100000, 1000000000LL };
    for (int i = 0; i < 4; i++) {
        printf("N = %-10lld -> %s\\n", tests[i], target_complexity(tests[i]));
    }
    return 0;
}`,
        output: `N = 18         -> O(2^n) or O(n!) backtracking fits
N = 800        -> O(n^2) nested loops or 2D DP fits
N = 100000     -> O(n log n) sort/heap or O(n) hash/two-ptr
N = 1000000000 -> O(log n) binary search or O(1) math required`,
        breakdown: [
          {
            bn: "`N <= 20` মানেই সাধারণত subset/bitmask বা backtracking (`2^20 = 1,048,576`)।",
            en: "`N <= 20` strongly hints at bitmask/subset recursion (`2^20 = 1,048,576` states).",
          },
          {
            bn: "`N = 10^9` হলে লুপ চালানোই সম্ভব নয়—সরাসরি গাণিতিক সূত্র বা Binary Search (`log2(10^9) ≈ 30`) লাগবে।",
            en: "At `N = 10^9`, even an `O(n)` loop is too slow—you need `O(log n)` (~30 steps) or `O(1)` math.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ২: Worst-Case বনাম Amortized `O(1)` (ডাইনামিক অ্যারে ডাবলিং)",
          en: "Step 2: Understand Worst-Case vs Amortized `O(1)` Doubling",
        },
        explain: {
          bn: "`Vec::push` বা `List.Add` যখন ক্যাপাসিটি পূর্ণ করে, তখন নতুন ২× বাফার নিয়ে পুরো ডেটা কপি করে (`O(n)` worst-case)। তবু `N`টি push-এ মোট কপি হয় `< 2N`, তাই প্রতিটি push গড়ে **Amortized `O(1)`**!",
          en: "When `Vec::push` or `List.Add` fills its buffer, it allocates 2× capacity and copies `N` elements (`O(n)` worst-case). Yet across `N` pushes, total copies are `< 2N`—proving **Amortized `O(1)`**!",
        },
        lang: "rust",
        code: `fn main() {
    let mut v: Vec<i32> = Vec::new();
    let mut reallocs = 0usize;
    let mut prev_cap = v.capacity();

    for i in 0..1024 {
        v.push(i);
        if v.capacity() != prev_cap {
            reallocs += 1;
            println!("push #{:<4} -> cap grew {} -> {}", i, prev_cap, v.capacity());
            prev_cap = v.capacity();
        }
    }
    println!("Total pushes: 1024, reallocations: {}", reallocs);
}`,
        output: `push #0    -> cap grew 0 -> 4
push #4    -> cap grew 4 -> 8
push #8    -> cap grew 8 -> 16
push #16   -> cap grew 16 -> 32
push #32   -> cap grew 32 -> 64
push #64   -> cap grew 64 -> 128
push #128  -> cap grew 128 -> 256
push #256  -> cap grew 256 -> 512
push #512  -> cap grew 512 -> 1024
Total pushes: 1024, reallocations: 9`,
        breakdown: [
          {
            bn: "১,০২৪টি push-এর জন্য মাত্র **৯ বার** রিসাইজ হলো! যদি ২× না হয়ে প্রতিবার `+10` বাড়ত, তবে `O(n^2)` হয়ে যেত।",
            en: "Only **9** reallocations occurred across 1,024 pushes! Growing by a constant (`+10`) instead of `2x` would collapse to `O(n^2)`.",
          },
          {
            bn: "আগেই সাইজ জানা থাকলে `Vec::with_capacity(1024)` বা `new List<int>(1024)` দিলে রিসাইজ হবে **০ বার**।",
            en: "Pre-sizing with `Vec::with_capacity(1024)` or `new List<int>(1024)` eliminates even those 9 copies.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ৩: `StringBuilder` + `HashSet` দিয়ে লুকানো `O(n^2)` নির্মূল করো",
          en: "Step 3: Fix Hidden `O(n^2)` With `StringBuilder` + `HashSet`",
        },
        explain: {
          bn: "`HashSet<string>` লুকআপকে `O(1)` করে এবং `StringBuilder` মিউটেবল বাফারে Amortized `O(1)` অ্যাপেন্ড করে। পুরো কাজ এখন সত্যিকারের `O(N + M)`!",
          en: "Switching `banned` to `HashSet<string>` makes lookups `O(1)`, and `StringBuilder` appends into a mutable buffer in amortized `O(1)`—yielding true `O(N + M)`!",
        },
        lang: "csharp",
        code: `using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Text;

static string BuildCsvFast(List<string> ids, HashSet<string> banned)
{
    var sb = new StringBuilder(ids.Count * 12); // pre-sized buffer
    foreach (string id in ids)
    {
        if (banned.Contains(id)) continue;      // O(1) average
        sb.Append(id).Append(',');              // Amortized O(1)
    }
    return sb.ToString();                       // Single final O(N) copy
}

var sw = Stopwatch.StartNew();
var ids = new List<string>(40_000);
for (int i = 0; i < 40_000; i++) ids.Add($"ORD-{i}");
var banned = new HashSet<string> { "ORD-999999" };
string result = BuildCsvFast(ids, banned);
sw.Stop();
Console.WriteLine($"Length={result.Length}, Elapsed={sw.ElapsedMilliseconds}ms");`,
        output: `Length=428890, Elapsed=4ms`,
        breakdown: [
          {
            bn: "একই ৪০,০০০ আইটেমে সময় **1,840ms থেকে নেমে 4ms**—প্রায় ৪৬০× দ্রুত!",
            en: "On the exact same 40,000 items, runtime drops from **1,840ms to 4ms**—over 460× faster!",
          },
          {
            bn: "`new StringBuilder(ids.Count * 12)` শুরুতেই বাফার রিজার্ভ করে মাঝপথের রিসাইজও কমায়।",
            en: "Pre-sizing `StringBuilder` avoids intermediate chunk reallocations too.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ৪: Time-Space Trade-off বেছে নাও (HashMap বনাম Sort + Two Pointers)",
          en: "Step 4: Choose Between HashMap (`O(n)` Space) and Sort (`O(1)` Extra Space)",
        },
        explain: {
          bn: "যদি RAM পর্যাপ্ত থাকে, `HashSet` `O(n)` সময়ে উত্তর দেয়। আর এমবেডেড বা মেমোরি-সীমিত পরিবেশে অ্যারে ইন-প্লেস Sort (`O(n log n)`) করে Two-Pointers দিয়ে `O(1)` এক্সট্রা মেমোরিতে সমাধান করা যায়।",
          en: "When RAM is plentiful, a `HashSet` wins at `O(n)` time. When memory is tightly constrained, sorting in-place (`O(n log n)`) plus two pointers uses `O(1)` auxiliary space.",
        },
        lang: "rust",
        code: `fn has_pair_sum_low_mem(nums: &mut [i32], target: i32) -> bool {
    nums.sort_unstable(); // O(n log n) time, O(log n) stack space, zero heap!
    let (mut l, mut r) = (0, nums.len().saturating_sub(1));
    while l < r {
        let sum = nums[l] + nums[r];
        if sum == target {
            return true;
        } else if sum < target {
            l += 1;
        } else {
            r -= 1;
        }
    }
    false
}

fn main() {
    let mut data = [15, 2, 11, 7];
    println!("Found pair for 9: {}", has_pair_sum_low_mem(&mut data, 9));
}`,
        output: `Found pair for 9: true`,
        breakdown: [
          {
            bn: "`sort_unstable()` হিপ অ্যালোকেশন ছাড়াই ক্যাশ-ফ্রেন্ডলি প্যাটার্ন-ডিফিটিং কুইকসর্ট চালায়।",
            en: "`sort_unstable()` uses cache-friendly pdqsort with zero heap allocation.",
          },
          {
            bn: "ইনপুট মিউটেট করা অনুমোদিত না হলে তবেই `HashSet` বা কপি বেছে নিতে হবে।",
            en: "Choose the `HashSet` approach instead when you must not mutate the caller's input slice.",
          },
        ],
      },
    ],

    symbolWarning: {
      title: {
        bn: "সতর্কতা: Big-O-এর ৪টি বিভ্রান্তিকর ধারণা",
        en: "Watch Out: 4 Misleading Complexity Shorthands",
      },
      items: [
        {
          symbol: "O(1) vs Amortized O(1)",
          context: { bn: "রিয়েল-টাইম ল্যাটেন্সি বনাম গড় খরচ", en: "Tail latency vs average cost" },
          meaning: {
            bn: "গড়ে `O(1)` হলেও `List.Add` বা `HashMap::insert`-এর রিসাইজের মুহূর্তে একটি `O(n)` স্পাইক হতে পারে—লো-ল্যাটেন্সি সার্ভারে তাই প্রি-অ্যালোকেট করো।",
            en: "Even with amortized `O(1)`, a single resize spike costs `O(n)`. Pre-allocate buffers on latency-critical hot paths.",
          },
        },
        {
          symbol: "O(n) != always fast",
          context: { bn: "Constant factor ও Cache miss", en: "Constant factors & CPU cache misses" },
          meaning: {
            bn: "একটি `O(n)` LinkedList ট্রাভার্সাল প্রতি নোডে RAM ক্যাশ মিস করলে তা ছোট `N`-এ contiguous array-র `O(n log n)`-এর চেয়েও ধীর হতে পারে!",
            en: "Pointer-chasing through a heap `LinkedList` incurs L3/RAM stalls on every node and can lose to contiguous array sorting.",
          },
        },
        {
          symbol: "O(n + m) vs O(n * m)",
          context: { bn: "দুটি আলাদা ইনপুট সাইজ", en: "Two independent input sizes" },
          meaning: {
            bn: "দুটি ভিন্ন কালেকশন থাকলে কখনোই দুটোকে `n` বোলো না—আলাদা `N` ও `M` রাখো, নইলে `O(N * M)` বাগ চোখে পড়ে না।",
            en: "Never collapse two distinct input sizes into one `n`; keeping `N` and `M` separate exposes hidden `O(N * M)` loops.",
          },
        },
        {
          symbol: "HashMap O(1) avg / O(n) worst",
          context: { bn: "Hash Collision (HashDoS)", en: "Adversarial hash collisions" },
          meaning: {
            bn: "হ্যাশ ফাংশনে সব কী একই বাকেটে পড়লে লুকআপ `O(n)`-এ নেমে আসে; তাই Rust/C# র‍্যান্ডমাইজড হ্যাশ সিড ব্যবহার করে।",
            en: "If attacker-crafted keys collide into one bucket, lookup degrades to `O(n)`—that is why Rust and .NET randomize hash seeds.",
          },
        },
      ],
    },

    expressionInspector: [
      {
        expr: "N <= 10^5",
        type: "Constraint",
        value: "O(n) or O(n log n)",
        explanation: {
          bn: "`n log2 n` ≈ `1.7 * 10^6` অপারেশন, যা কয়েক মিলিসেকেন্ডে শেষ হয়; কিন্তু `n^2 = 10^10` নিশ্চিত টাইমআউট।",
          en: "`n log2 n` is ~`1.7M` ops (milliseconds), whereas `n^2 = 10^10` ops blows past any time budget.",
        },
      },
      {
        expr: "N <= 20",
        type: "Constraint",
        value: "O(2^n) (~1M ops)",
        explanation: {
          bn: "এত ছোট `N` দেখলে বুঝবে এক্সপোনেনশিয়াল ব্যাকট্র্যাকিং বা বিটমাস্ক DP (`2^20 = 1,048,576`) অনুমোদিত।",
          en: "A tiny upper bound like `20` signals that exponential bitmask DP or backtracking (`2^20 ≈ 1M`) is intended.",
        },
      },
      {
        expr: "vec.push(x)",
        type: "Amortized O(1)",
        value: "Worst-case O(n) copy",
        explanation: {
          bn: "জায়গা থাকলে শুধু ১টি মেমোরি রাইট; পূর্ণ হলে ২× বাফার নিয়ে কপি করে—ফলে মোট খরচ লিনিয়ার থাকে।",
          en: "Single write when spare capacity exists; doubles and copies when full, keeping total work across `N` pushes linear.",
        },
      },
      {
        expr: "s += chunk",
        type: "O(len(s) + len(chunk))",
        value: "O(n^2) in a loop",
        explanation: {
          bn: "ইমিউটেবল স্ট্রিংয়ে লুপের ভেতর `+=` করলে প্রতি ইটারেশনে পুরো আগের স্ট্রিং নতুন করে অ্যালোকেট ও কপি হয়।",
          en: "Repeated concatenation on immutable strings reallocates and copies the growing prefix every iteration.",
        },
      },
    ],

    traps: [
      {
        title: {
          bn: "Trap 1 (C): লুপের শর্তে প্রতিবার `strlen(s)` কল করা → লুকানো `O(n^2)`",
          en: "Trap 1 (C): Calling `strlen(s)` Inside a `for` Loop Condition → Hidden `O(n^2)`",
        },
        severity: "perf",
        lang: "c",
        incorrectCode: `// Scans to '\\0' on EVERY single iteration!
void to_upper_slow(char *s) {
    for (size_t i = 0; i < strlen(s); i++) {
        if (s[i] >= 'a' && s[i] <= 'z') s[i] -= 32;
    }
}`,
        errorOutput: `Benchmark (100,000-char string): 3,420 ms (5 billion byte comparisons!)`,
        correctCode: `// Hoist length or stop directly at '\\0' -> true O(n)!
void to_upper_fast(char *s) {
    for (size_t i = 0; s[i] != '\\0'; i++) {
        if (s[i] >= 'a' && s[i] <= 'z') s[i] -= 32;
    }
}`,
        explanation: {
          bn: "C স্ট্রিংয়ে দৈর্ঘ্য আলাদা করে সংরক্ষিত থাকে না, তাই `strlen(s)` প্রতিবার `O(n)` স্ক্যান করে! লুপের ভেতরে `s[i]` মিউটেট হওয়ায় কম্পাইলার এটিকে বাইরে বের (hoist) করতে পারে না—ফলে `O(n^2)` হয়ে যায়।",
          en: "C strings are null-terminated, so `strlen(s)` is `O(n)`. Because the loop mutates `s[i]`, the compiler often cannot hoist `strlen(s)`, turning a simple pass into `O(n^2)`.",
        },
      },
      {
        title: {
          bn: "Trap 2 (Rust): `Vec::remove(0)` লুপে চালানো → `O(n^2)` শিফটিং",
          en: "Trap 2 (Rust): Using `Vec::remove(0)` as a Queue → `O(n^2)` Element Shifting",
        },
        severity: "perf",
        lang: "rust",
        incorrectCode: `fn drain_front_slow(mut q: Vec<i32>) -> i64 {
    let mut sum = 0i64;
    while !q.is_empty() {
        sum += q.remove(0) as i64; // shifts ALL remaining elements left!
    }
    sum
}`,
        errorOutput: `Benchmark (200,000 items): 4,850 ms (20 billion element shifts!)`,
        correctCode: `use std::collections::VecDeque;

fn drain_front_fast(mut q: VecDeque<i32>) -> i64 {
    let mut sum = 0i64;
    while let Some(v) = q.pop_front() { // O(1) ring-buffer head advance
        sum += v as i64;
    }
    sum
}`,
        explanation: {
          bn: "`Vec`-এর সামনে থেকে `remove(0)` করলে বাকি `n-1` এলিমেন্ট বামে সরিয়ে আনতে হয় (`O(n)`)। Queue দরকার হলে সবসময় `VecDeque` (`O(1)` `pop_front`) ব্যবহার করো।",
          en: "`Vec::remove(0)` memmoves every remaining element left (`O(n)` per pop). Use `VecDeque::pop_front()` for true `O(1)` ring-buffer dequeues.",
        },
      },
      {
        title: {
          bn: "Trap 3 (C#): লুপের ভেতর `LINQ .Count()` বা `List.Contains()`",
          en: "Trap 3 (C#): Calling `List.Contains()` Inside a Loop on Large Sets",
        },
        severity: "perf",
        lang: "csharp",
        incorrectCode: `// O(N * M): List.Contains scans from index 0 every time!
int CountMatchesSlow(List<int> orders, List<int> vipIds)
{
    int count = 0;
    foreach (int id in orders)
        if (vipIds.Contains(id)) count++;
    return count;
}`,
        errorOutput: `Benchmark (N=100,000, M=50,000): 2,910 ms (5 billion comparisons)`,
        correctCode: `// O(N + M): Build a HashSet once, then O(1) lookups!
int CountMatchesFast(List<int> orders, List<int> vipIds)
{
    var vipSet = new HashSet<int>(vipIds);
    int count = 0;
    foreach (int id in orders)
        if (vipSet.Contains(id)) count++;
    return count;
}`,
        explanation: {
          bn: "`vipIds`-কে একবার `HashSet<int>`-এ নিলে (`O(M)`), পরের ১,০০,০০০ চেক প্রতিবার `O(1)`-এ শেষ হয়।",
          en: "Converting `vipIds` once to a `HashSet<int>` (`O(M)`) turns the loop into `O(N)` average time—milliseconds instead of seconds.",
        },
      },
    ],

    advancedDive: {
      heading: {
        bn: "CPU Cache Constant Factors, Pre-allocation এবং Real Benchmarking",
        en: "CPU Cache Constant Factors, Pre-Allocation & Real Benchmarking",
      },
      intro: {
        bn: "Big-O একই হলেও হার্ডওয়্যার-সচেতন ডেটা লেআউট প্রোডাকশন কোডকে ৫× থেকে ২০× দ্রুত করতে পারে।",
        en: "Two algorithms with identical Big-O can differ by 10×–20× in production due to cache lines, branch prediction, and memory allocation.",
      },
      blocks: [
        {
          title: {
            bn: "১. Contiguous Array বনাম Pointer-Chasing (`LinkedList`)",
            en: "1. Contiguous Array vs Pointer-Chasing (`LinkedList`)",
          },
          body: {
            bn: "একটি CPU cache line সাধারণত **64 bytes** (১৬টি `int`) একসাথে আনে। তাই অ্যারে স্ক্যানে হার্ডওয়্যার prefetcher আগেই পরের ডেটা L1 ক্যাশে এনে রাখে। অন্যদিকে `LinkedList<int>`-এর প্রতিটি নোড হিপের ভিন্ন জায়গায় ছড়ানো থাকে—ফলে প্রতি ধাপে RAM স্টল হয়!",
            en: "Each 64-byte CPU cache line pulls 16 contiguous `int`s at once and lets the hardware prefetcher stream ahead. A `LinkedList` scatters nodes across the heap, causing a cache miss on nearly every hop.",
          },
          lang: "csharp",
          code: `// Contiguous int[] (64-byte cache lines): ~0.3 ms for 1,000,000 ints
long sum = 0;
ReadOnlySpan<int> span = data;
for (int i = 0; i < span.Length; i++) sum += span[i];

// LinkedList<int> of 1,000,000 nodes: ~6-12 ms + ~48 MB object headers!`,
        },
        {
          title: {
            bn: "২. ল্যাটেন্সি স্পাইক কমাতে Capacity রিজার্ভ করো",
            en: "2. Eliminate Amortized Resize Spikes With Capacity Hints",
          },
          body: {
            bn: "Amortized `O(1)` গড়ে দারুণ, কিন্তু P99 ল্যাটেন্সি স্পাইক এড়াতে ইনপুট সাইজ জানা থাকলে সবসময় `with_capacity` / `new List<T>(n)` / `new Dictionary<K,V>(n)` দাও।",
            en: "Amortized `O(1)` still hides occasional `O(n)` reallocation pauses. Passing an initial capacity removes both extra allocations and P99 jitter.",
          },
          lang: "rust",
          code: `let mut index = std::collections::HashMap::with_capacity(expected_len);
let mut out = String::with_capacity(expected_len * 16);`,
        },
      ],
      checklist: [
        {
          bn: "কোড লেখার আগে সর্বোচ্চ `N` ও `M` পড়ে লক্ষ্য Big-O নির্ধারণ করো (`10^5` → `O(n log n)`/`O(n)`)।",
          en: "Read maximum `N` and `M` before coding and match them against the `~10^8 ops/sec` budget.",
        },
        {
          bn: "লুপের ভেতরে কোনো `Contains`, `IndexOf`, `strlen`, `remove(0)` বা `string +=` লুকিয়ে আছে কি না যাচাই করো।",
          en: "Audit inner loops for hidden `O(n)` calls (`Contains`, `strlen`, `remove(0)`, or immutable `+=`).",
        },
        {
          bn: "অতিরিক্ত RAM ব্যবহার করে সময় বাঁচাবে (`HashSet`), নাকি ইন-প্লেস Sort করে মেমোরি বাঁচাবে—সচেতনভাবে বেছে নাও।",
          en: "Choose explicitly between `HashSet` speed (`O(n)` space) and in-place sort + two pointers (`O(1)` extra space).",
        },
        {
          bn: "অ্যাডভান্সড অপ্টিমাইজেশনের আগে `BenchmarkDotNet` বা `cargo bench` দিয়ে পরিমাপ করো—অনুমান কোরো না।",
          en: "Measure cache effects and constant factors with `BenchmarkDotNet` or `cargo bench` instead of guessing.",
        },
      ],
    },

    practicePrompt: {
      title: {
        bn: "মিনি চ্যালেঞ্জ: `O(n^2)` ডুপ্লিকেট চেকারকে `O(n)`-এ রূপান্তর করো",
        en: "Mini Challenge: Upgrade an `O(n^2)` Duplicate Check to `O(n)`",
      },
      prompt: {
        bn: "`N <= 200,000` সাইজের একটি `int` স্লাইস/অ্যারে দেওয়া আছে। এতে কোনো ডুপ্লিকেট সংখ্যা আছে কি না তা `O(n)` সময়ে (এবং প্রি-সাইজড ক্যাপাসিটি দিয়ে) নির্ণয় করার ফাংশন লেখো।",
        en: "Given an integer array of size `N <= 200,000`, write an `O(n)` function using a pre-sized `HashSet` that returns `true` as soon as any duplicate value is encountered.",
      },
      hint: {
        bn: "`HashSet<int>`-এ `seen.Add(x)` নতুন এলিমেন্টের জন্য `true` এবং ডুপ্লিকেট হলে `false` রিটার্ন করে—একই ধাপে চেক ও ইনসার্ট হয়ে যায়!",
        en: "`seen.Add(x)` returns `false` immediately when `x` is already present, combining lookup and insertion in one `O(1)` call.",
      },
      lang: "csharp",
      sampleSolution: `using System;
using System.Collections.Generic;

static bool HasDuplicate(ReadOnlySpan<int> nums)
{
    var seen = new HashSet<int>(nums.Length);
    foreach (int x in nums)
    {
        if (!seen.Add(x))
            return true; // Early exit on first duplicate!
    }
    return false;
}`,
    },

    nextBridge: {
      text: {
        bn: "Constraints দেখে সঠিক Big-O বেছে নেওয়া এখন তোমার হাতে। **কিন্তু ডেটা যখন শুধু ফ্ল্যাট অ্যারে নয়, বরং পরস্পরের সাথে যুক্ত নেটওয়ার্ক বা ডিপেন্ডেন্সি হয়?** পরের চ্যাপ্টারে চলো দেখি Graphs: BFS ও DFS!",
        en: "You can now read constraints and eliminate hidden `O(n^2)` bottlenecks. **What when your data forms interconnected networks or dependencies?** Let's step into Graphs: BFS & DFS next!",
      },
      nextSlug: "graphs-bfs-dfs",
      nextTitle: { bn: "Graphs: BFS & DFS", en: "Graphs: BFS & DFS" },
    },

    extraTradeoffs: [
      {
        label: { bn: "Dynamic Array Growth", en: "Dynamic Array Growth" },
        c: { bn: "ম্যানুয়াল `realloc` (২× নিজেই লিখতে হয়)", en: "Manual `realloc` doubling (programmer-managed)" },
        rust: { bn: "`Vec::push` (২× ডাবলিং, Amortized `O(1)`)", en: "`Vec::push` (2× growth, amortized `O(1)`)" },
        csharp: { bn: "`List<T>.Add` (২× ডাবলিং + GC-ম্যানেজড অ্যারে)", en: "`List<T>.Add` (2× doubling, GC-managed array)" },
      },
      {
        label: { bn: "String Building in Loops", en: "Loop String Building" },
        c: { bn: "প্রি-অ্যালোকেটেড `char` বাফার + কার্সর", en: "Pre-allocated `char` buffer + write cursor" },
        rust: { bn: "`String::with_capacity` + `push_str` (মিউটেবল)", en: "Mutable `String::with_capacity` + `push_str`" },
        csharp: { bn: "`StringBuilder` বা `DefaultInterpolatedStringHandler`", en: "`StringBuilder` (since `string` is immutable)" },
      },
      {
        label: { bn: "Cache-Friendly Iteration", en: "Cache-Friendly Views" },
        c: { bn: "সরাসরি `const T*` + `size_t len`", en: "Raw contiguous pointer + length" },
        rust: { bn: "বাউন্ড-চেকড স্লাইস `&[T]` (জিরো কস্ট)", en: "Bounds-checked contiguous slice `&[T]`" },
        csharp: { bn: "`ReadOnlySpan<T>` (জিরো অ্যালোকেশন, JIT-অপ্টিমাইজড)", en: "`ReadOnlySpan<T>` (zero-alloc, JIT-optimized)" },
      },
    ],

    extraQuiz: [
      {
        id: "bigo-q3",
        question: {
          bn: "একটি প্রবলেমে `N <= 18` দেওয়া আছে এবং সব সাবসেট যাচাই করতে বলা হয়েছে। কোন Complexity এখানে নিরাপদে পাস করবে?",
          en: "A problem gives constraint `N <= 18` and asks to explore subsets. Which complexity comfortably passes within 1 second?",
        },
        options: [
          { bn: "`O(2^n)` (~262,144 স্টেট)", en: "`O(2^n)` (~262,144 states)" },
          { bn: "`O(n!)` (~`6.4 * 10^15` স্টেট)", en: "`O(n!)` (~`6.4 * 10^15` states)" },
          { bn: "`O(n^n)`", en: "`O(n^n)`" },
          { bn: "কোনোটাই নয়, `O(1)` ছাড়া অসম্ভব", en: "None—only `O(1)` can pass" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "`2^18 = 262,144` মাত্র কয়েক মিলিসেকেন্ডে চলে, কিন্তু `18!` হলো `6.4 * 10^15` যা কয়েক বছরেও শেষ হবে না।",
          en: "`2^18 = 262,144` finishes in milliseconds, whereas `18! ≈ 6.4 * 10^15` is astronomically too large.",
        },
      },
      {
        id: "bigo-q4",
        question: {
          bn: "`Vec::push` বা `List<T>.Add` রিসাইজের সময় `O(n)` কপি করা সত্ত্বেও কেন একে Amortized `O(1)` বলা হয়?",
          en: "Why is `Vec::push` / `List<T>.Add` still Amortized `O(1)` despite copying `O(n)` items during a resize?",
        },
        options: [
          { bn: "কারণ এটি কখনোই মেমোরি অ্যালোকেট করে না", en: "Because it never allocates heap memory" },
          { bn: "ক্যাপাসিটি দ্বিগুণ (`2x`) হওয়ায় `N`টি push-এ মোট কপি `< 2N` হয়, ফলে গড় খরচ `O(1)` থাকে", en: "Doubling capacity (`2x`) keeps total copies across `N` pushes `< 2N`, averaging `O(1)` per push" },
          { bn: "কারণ CPU কপি করতে ০ ন্যানোসেকেন্ড নেয়", en: "Because CPU copies take zero nanoseconds" },
          { bn: "কারণ এটি LinkedList ব্যবহার করে", en: "Because it uses a linked list internally" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "জ্যামিতিক ধারার যোগফল `1 + 2 + 4 + ... + N < 2N`। তাই `N`টি অপারেশনের মোট খরচ `O(N)` এবং প্রতিটি অপারেশনের গড় খরচ `O(1)`।",
          en: "The geometric series `1 + 2 + 4 + ... + N < 2N` proves total work across `N` pushes is `O(N)`, so amortized cost per push is `O(1)`.",
        },
      },
      {
        id: "bigo-q5",
        question: {
          bn: "একই `O(n)` ট্রাভার্সালে ১০ লাখ সংখ্যার যোগফল বের করতে `int[]` কেন প্রায়ই `LinkedList<int>`-এর চেয়ে অনেক দ্রুত হয়?",
          en: "For summing 1,000,000 integers (`O(n)`), why does `int[]` heavily outperform `LinkedList<int>` in practice?",
        },
        options: [
          { bn: "`int[]` এর Big-O আসলে `O(1)`", en: "Because summing `int[]` is `O(1)`" },
          { bn: "`int[]` RAM-এ পাশাপাশি থাকে (CPU cache locality + prefetcher), আর `LinkedList` প্রতি নোডে হিপ পয়েন্টার ফলো করে ক্যাশ মিস করে", en: "`int[]` is contiguous (CPU cache lines & prefetcher), whereas `LinkedList` chases scattered heap pointers causing cache misses" },
          { bn: "`LinkedList<int>` যোগ করতে পারে না", en: "`LinkedList<int>` does not support addition" },
          { bn: "কম্পাইলার `int[]` লুপ বাদ দিয়ে দেয়", en: "The compiler skips iterating arrays" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "আধুনিক CPU-তে L1 ক্যাশ হিট (~1ns) বনাম RAM মিস (~100ns) পার্থক্য ১০০ গুণ! Contiguous মেমোরি সেই ক্যাশ সর্বাধিক কাজে লাগায়।",
          en: "An L1 cache hit (~1ns) vs a main-RAM stall (~100ns) is a 100× gap. Contiguous arrays maximize cache-line utilization.",
        },
      },
    ],
  },

  // =========================================================================
  // 2. Graphs: BFS & DFS
  // =========================================================================
  "graphs-bfs-dfs": {
    primer: {
      title: {
        bn: "গ্রাফ ট্রাভার্সালের ৫টি মূল শব্দ",
        en: "5 Terms That Unlock Graph Traversal (BFS & DFS)",
      },
      intro: {
        bn: "নেটওয়ার্ক রাউটিং, প্যাকেজ ডিপেন্ডেন্সি বা ম্যাপ—সব গ্রাফ অ্যালগরিদম এই ৫টি ভিত্তির ওপর দাঁড়িয়ে আছে।",
        en: "Routing, package managers, and dependency analyzers all stand on these five graph primitives.",
      },
      terms: [
        {
          term: "Adjacency List vs Matrix",
          meaning: {
            bn: "Adjacency List প্রতিটি নোডের কেবল আসল প্রতিবেশী রাখে (`O(V + E)` স্পেস—sparse গ্রাফে সেরা); Adjacency Matrix `V x V` গ্রিড রাখে (`O(V^2)` স্পেস, `O(1)` এজ চেক)।",
            en: "Adjacency List stores only real neighbors (`O(V + E)` space—best for sparse graphs); Adjacency Matrix uses a `V x V` grid (`O(V^2)` space, `O(1)` edge check).",
          },
        },
        {
          term: "BFS (FIFO Queue)",
          meaning: {
            bn: "স্তর-ভিত্তিক (level-by-level) খোঁজ: ১ হপ, তারপর ২ হপ—তাই ওজনহীন গ্রাফে প্রথম পৌঁছানো পথই নিশ্চিত **Shortest Path**।",
            en: "Level-by-level search using a FIFO Queue: visits all 1-hop nodes before 2-hop nodes, guaranteeing the **unweighted shortest path**.",
          },
        },
        {
          term: "DFS (LIFO Stack / Recursion)",
          meaning: {
            bn: "এক শাখায় যতদূর সম্ভব গভীরে ঢুকে তারপর ব্যাকট্র্যাক করে—**Cycle Detection**, **Topological Sort**, ও **Connected Components**-এর জন্য সেরা।",
            en: "Plunges deep along one branch before backtracking—ideal for **cycle detection**, **topological sort**, and **connected components**.",
          },
        },
        {
          term: "Visited Timing (Enqueue vs Dequeue)",
          meaning: {
            bn: "BFS-এ কোনো নোড Queue-তে **ঢোকানোর মুহূর্তেই** `visited` মার্ক করতে হয়; বের করার সময় মার্ক করলে একই নোড শতবার Queue-তে ঢুকে পড়ে!",
            en: "In BFS, mark a vertex `visited` **on enqueue**—waiting until dequeue allows multiple parents to push duplicate copies of the same node.",
          },
        },
        {
          term: "3-Color Cycle State (0/1/2)",
          meaning: {
            bn: "Directed গ্রাফে সাইকেল ধরতে প্রতিটি নোডের ৩টি অবস্থা থাকে: `0` (Unvisited), `1` (In current DFS stack / Visiting), `2` (Completely Done)। `1`-এ ফিরলেই সাইকেল!",
            en: "Directed cycle detection tracks 3 states: `0` (Unvisited), `1` (Active on DFS path), `2` (Finished). Hitting a `1` node proves a cycle!",
          },
        },
      ],
    },

    naiveExample: {
      heading: {
        bn: "অ্যান্টি-প্যাটার্ন: BFS-এ Dequeue-র সময় `visited` মার্ক করা (Queue বিস্ফোরণ!)",
        en: "Anti-Pattern: Marking `visited` on Dequeue Instead of Enqueue",
      },
      intro: {
        bn: "একটি ঘন বা গ্রিড গ্রাফে অনেক নোডের একই প্রতিবেশী থাকে। যদি Queue থেকে তোলার পর `visited` সেট করো, তবে একটি নোড অসংখ্যবার Queue-তে ঢুকে সময় ও RAM দুই-ই খেয়ে ফেলবে!",
        en: "In a grid or diamond graph, many vertices share the same neighbor. Marking `visited` only after `Dequeue()` lets the same vertex be queued exponentially many times!",
      },
      lang: "csharp",
      code: `using System;
using System.Collections.Generic;

// Diamond chain: 0 -> {1,2} -> 3 -> {4,5} -> 6 ... (width 2, depth k)
static int BfsBadMarkOnDequeue(List<int>[] adj, int start)
{
    var visited = new bool[adj.Length];
    var q = new Queue<int>();
    q.Enqueue(start);
    int pushes = 1;

    while (q.Count > 0)
    {
        int u = q.Dequeue();
        if (visited[u]) continue;   // TOO LATE: duplicates already flooded q!
        visited[u] = true;
        foreach (int v in adj[u])
        {
            if (!visited[v])
            {
                q.Enqueue(v);       // v is NOT marked yet!
                pushes++;
            }
        }
    }
    return pushes;
}`,
      output: `On a 20-stage diamond DAG (61 nodes, 80 edges):
Bad (mark on dequeue):  2,097,151 queue pushes! (O(2^(V/3)) blowup!)
Good (mark on enqueue): 61 queue pushes!        (Exact O(V + E))`,
      whyItFailed: [
        {
          bn: "একই স্তরের দুটি নোড `1` ও `2` যখন `3`-কে দেখে, তখন `visited[3]` এখনো `false`—তাই দুজনেই `3`-কে Queue-তে ঢোকায়!",
          en: "Both `1` and `2` see `visited[3] == false` before `3` is dequeued, so both enqueue `3`!",
        },
        {
          bn: "প্রতিটি হীরক (diamond) ধাপে ডুপ্লিকেটের সংখ্যা দ্বিগুণ হতে হতে মাত্র ৬১ নোডের গ্রাফে ২০ লাখ পুশ তৈরি করে।",
          en: "Each diamond doubles duplicate entries, turning a 61-vertex graph into over 2 million queue operations.",
        },
      ],
    },

    microSteps: [
      {
        stepTitle: {
          bn: "ধাপ ১: Adjacency List বনাম Matrix মেমোরি হিসাব করো",
          en: "Step 1: Compare Adjacency List vs Adjacency Matrix Memory",
        },
        explain: {
          bn: "ধরো তোমার সোশ্যাল গ্রাফে `V = 100,000` ইউজার এবং গড়ে ২০টি ফ্রেন্ড (`E = 2,000,000`)। Matrix নিলে `10^10` সেল = **10 GB** লাগবে, কিন্তু Adjacency List নেবে মাত্র **~16 MB**!",
          en: "With `V = 100,000` users and 20 edges each (`E = 2M`), an Adjacency Matrix needs `10^10` bytes (~10 GB), while an Adjacency List fits in ~16 MB!",
        },
        lang: "c",
        code: `#include <stdio.h>

int main(void) {
    long long V = 100000;
    long long E = 2000000;
    long long matrix_mb = (V * V) / (1024 * 1024);          // 1 byte per cell
    long long list_mb   = ((V + E) * 8) / (1024 * 1024);    // ~8 bytes per entry

    printf("V=%lld, E=%lld\\n", V, E);
    printf("Adjacency Matrix: ~%lld MB (O(V^2))\\n", matrix_mb);
    printf("Adjacency List:   ~%lld MB (O(V + E))\\n", list_mb);
    return 0;
}`,
        output: `V=100000, E=2000000
Adjacency Matrix: ~9536 MB (O(V^2))
Adjacency List:   ~16 MB (O(V + E))`,
        breakdown: [
          {
            bn: "Sparse গ্রাফে (`E << V^2`) সবসময় Adjacency List ব্যবহার করো।",
            en: "Always default to Adjacency Lists for real-world sparse graphs (`E << V^2`).",
          },
          {
            bn: "কেবল খুব ছোট (`V <= 1,000`) ও ঘন গ্রাফে বা `O(1)` এজ-চেক লাগলে Adjacency Matrix বেছে নাও।",
            en: "Adjacency Matrices shine only when `V` is small (`<= 1,000`) and dense, or when constant-time `has_edge(u, v)` dominates.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ২: BFS দিয়ে Unweighted Shortest Path ও দূরত্ব বের করো",
          en: "Step 2: Compute Unweighted Shortest Path Distance via BFS",
        },
        explain: {
          bn: "`dist` অ্যারে `-1` দিয়ে শুরু করে এনকিউ করার মুহূর্তেই `dist[v] = dist[u] + 1` বসাও—এটি একইসাথে `visited` মার্ক ও শর্টেস্ট দূরত্ব রেকর্ড করে!",
          en: "Initialize `dist` to `-1` and set `dist[v] = dist[u] + 1` **on enqueue**—combining duplicate prevention and shortest-hop distance tracking cleanly.",
        },
        lang: "rust",
        code: `use std::collections::VecDeque;

fn shortest_hops(start: usize, target: usize, adj: &[Vec<usize>]) -> i32 {
    let mut dist = vec![-1; adj.len()];
    let mut q = VecDeque::new();
    dist[start] = 0;
    q.push_back(start);

    while let Some(u) = q.pop_front() {
        if u == target {
            return dist[u];
        }
        for &v in &adj[u] {
            if dist[v] == -1 {          // mark ON ENQUEUE!
                dist[v] = dist[u] + 1;
                q.push_back(v);
            }
        }
    }
    -1
}

fn main() {
    let adj = vec![vec![1, 2], vec![3], vec![3, 4], vec![4], vec![]];
    println!("Min hops 0 -> 4: {}", shortest_hops(0, 4, &adj));
}`,
        output: `Min hops 0 -> 4: 2`,
        breakdown: [
          {
            bn: "পথ `0 -> 2 -> 4` (২ হপ) পাওয়ার সাথে সাথেই BFS রিটার্ন করে, লম্বা পথ `0 -> 1 -> 3 -> 4` (৩ হপ) নিয়ে সময় নষ্ট করে না।",
            en: "BFS reaches `4` via `0 -> 2 -> 4` (2 hops) first and returns immediately without inspecting deeper levels.",
          },
          {
            bn: "এজের ওজন আলাদা হলে (যেমন রাস্তা ৫ কিমি বনাম ৫০ কিমি) BFS কাজ করবে না—তখন Dijkstra লাগবে।",
            en: "If edges have different positive weights, BFS is no longer shortest-path—switch to Dijkstra's priority queue.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ৩: 3-Color DFS দিয়ে Directed Graph-এ Cycle ধরো",
          en: "Step 3: Detect Cycles in a Directed Graph With 3-Color DFS",
        },
        explain: {
          bn: "শুধু `visited` (true/false) দিয়ে directed গ্রাফে সাইকেল ধরা যায় না! `0 = unvisited`, `1 = visiting (on current stack)`, `2 = done` রাখলে কেবল `1`-এ ফিরে এলেই আসল সাইকেল নিশ্চিত হয়।",
          en: "A plain boolean `visited` array gives false positives on diamond DAGs! Using 3 states (`0 = unvisited`, `1 = visiting`, `2 = done`) flags a cycle if and only if an edge hits state `1`.",
        },
        lang: "csharp",
        code: `using System;
using System.Collections.Generic;

static bool HasCycle(int n, List<int>[] adj)
{
    var state = new byte[n]; // 0=unvisited, 1=visiting, 2=done

    bool Dfs(int u)
    {
        state[u] = 1; // enter active recursion path
        foreach (int v in adj[u])
        {
            if (state[v] == 1) return true;            // back-edge => cycle!
            if (state[v] == 0 && Dfs(v)) return true;
        }
        state[u] = 2; // finished subtree
        return false;
    }

    for (int i = 0; i < n; i++)
        if (state[i] == 0 && Dfs(i)) return true;
    return false;
}

var graph = new List<int>[] { [1], [2], [0] }; // 0 -> 1 -> 2 -> 0
Console.WriteLine($"Cycle detected: {HasCycle(3, graph)}");`,
        output: `Cycle detected: True`,
        breakdown: [
          {
            bn: "সব নোডের ওপর বাইরের লুপ (`0..n-1`) চালাতে হয় যাতে বিচ্ছিন্ন (disconnected) কম্পোনেন্টও বাদ না পড়ে।",
            en: "Looping over all `0..n-1` ensures disconnected graph components are checked too.",
          },
          {
            bn: "যদি কোনো সাইকেল না থাকে, প্রতিটি নোড `state = 2` হওয়ার ক্রম উল্টে দিলেই **Topological Sort** পাওয়া যায়!",
            en: "When acyclic, reversing the order in which vertices reach `state = 2` produces a valid **Topological Sort**!",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ৪: বিশাল গভীর গ্রাফে Stack Overflow এড়াতে Iterative DFS লেখো",
          en: "Step 4: Guard Against Stack Overflow With Explicit-Stack Iterative DFS",
        },
        explain: {
          bn: "ডিফল্ট থ্রেড কল-স্ট্যাক মাত্র 1 MB–8 MB হয়। `V = 200,000` লম্বা চেইন গ্রাফে রিকার্সিভ DFS ক্র্যাশ করবে—তাই প্রোডাকশনে হিপ-অ্যালোকেটেড `Stack`/`Vec` ব্যবহার করো।",
          en: "Default thread call stacks are only 1–8 MB. A linear chain of `200,000` vertices crashes recursive DFS—move the stack to the heap using `Vec` or `Stack<int>`.",
        },
        lang: "rust",
        code: `fn count_reachable_iterative(start: usize, adj: &[Vec<usize>]) -> usize {
    let mut visited = vec![false; adj.len()];
    let mut stack = vec![start];
    let mut count = 0;

    while let Some(u) = stack.pop() {
        if visited[u] {
            continue;
        }
        visited[u] = true;
        count += 1;
        for &v in &adj[u] {
            if !visited[v] {
                stack.push(v);
            }
        }
    }
    count
}

fn main() {
    // 100,000-deep chain: recursive DFS crashes, iterative succeeds!
    let n = 100_000;
    let mut adj = vec![Vec::new(); n];
    for i in 0..n - 1 { adj[i].push(i + 1); }
    println!("Reachable in 100k chain: {}", count_reachable_iterative(0, &adj));
}`,
        output: `Reachable in 100k chain: 100000`,
        breakdown: [
          {
            bn: "হিপ মেমোরি গিগাবাইট পর্যন্ত বাড়তে পারে, তাই ১,০০,০০০ গভীরতার চেইনেও কোনো `StackOverflowException` হয় না।",
            en: "Heap-backed `Vec`/`Stack` scales to gigabytes, eliminating thread-stack crashes on deep chains.",
          },
        ],
      },
    ],

    symbolWarning: {
      title: {
        bn: "সতর্কতা: গ্রাফ সমস্যায় ৪টি সূক্ষ্ম পার্থক্য",
        en: "Watch Out: 4 Subtle Distinctions in Graph Algorithms",
      },
      items: [
        {
          symbol: "O(V + E) vs O(V^2)",
          context: { bn: "Adjacency List বনাম Matrix", en: "Representation dictates speed" },
          meaning: {
            bn: "একই BFS/DFS কোড Adjacency List-এ `O(V + E)` নেয়, কিন্তু Adjacency Matrix-এ প্রতি নোডে সব `V` কলাম চেক করতে গিয়ে `O(V^2)` হয়ে যায়।",
            en: "The exact same BFS/DFS runs in `O(V + E)` on an Adjacency List, but degrades to `O(V^2)` on an Adjacency Matrix.",
          },
        },
        {
          symbol: "Directed vs Undirected",
          context: { bn: "এজ সংযোগ ও সাইকেল চেক", en: "Edge symmetry & cycle rules" },
          meaning: {
            bn: "Undirected গ্রাফে `u-v` এজ দুদিকেই (`adj[u]` ও `adj[v]`) যোগ করতে হয়, আর সাইকেল চেকে সরাসরি `parent` নোডে ফেরা বাদ দিতে হয়।",
            en: "Undirected graphs store both `u->v` and `v->u`, and cycle checks must ignore the immediate `parent` edge.",
          },
        },
        {
          symbol: "Unweighted vs Weighted",
          context: { bn: "Shortest Path নির্বাচন", en: "Choosing shortest-path algorithm" },
          meaning: {
            bn: "সব এজের ওজন সমান হলে BFS (`O(V + E)`); অসমান ধনাত্মক ওজনে Dijkstra (`O((V+E) log V)`); নেগেটিভ ওজনে Bellman-Ford।",
            en: "Equal edge weights → BFS; positive varying weights → Dijkstra; negative weights → Bellman-Ford.",
          },
        },
        {
          symbol: "DAG (Directed Acyclic Graph)",
          context: { bn: "Topological Sort শর্ত", en: "Prerequisite for topological order" },
          meaning: {
            bn: "সাইকেল থাকলে কোনো বৈধ Topological Order থাকে না—বিল্ড সিস্টেম বা DI কন্টেইনার তখন সার্কুলার ডিপেন্ডেন্সি এরর দেয়।",
            en: "A valid topological ordering exists if and only if the directed graph has zero cycles (is a DAG).",
          },
        },
      ],
    },

    expressionInspector: [
      {
        expr: "dist[v] = dist[u] + 1",
        type: "BFS Relaxation",
        value: "Mark on enqueue",
        explanation: {
          bn: "প্রথমবার `v`-কে Queue-তে ঢোকানোর সময়ই তার ন্যূনতম হপ-দূরত্ব লক হয়ে যায়।",
          en: "Locks in the shortest hop distance the instant `v` is first discovered and enqueued.",
        },
      },
      {
        expr: "state[v] == 1",
        type: "bool (Back-Edge)",
        value: "Cycle proven",
        explanation: {
          bn: "বর্তমান DFS কল-পাথে সক্রিয় একটি নোডে আবার পৌঁছালে Directed গ্রাফে সাইকেল নিশ্চিত হয়।",
          en: "Reaching a vertex currently active on the DFS path proves a directed cycle.",
        },
      },
      {
        expr: "adj: Vec<Vec<usize>>",
        type: "Adjacency List",
        value: "O(V + E) RAM",
        explanation: {
          bn: "প্রতিটি ভার্টেক্সের কেবল আসল প্রতিবেশীদের তালিকা সংরক্ষণ করে—বাস্তব স্পার্স গ্রাফের জন্য আদর্শ।",
          en: "Stores only existing edges per vertex—compact and cache-friendly for sparse graphs.",
        },
      },
      {
        expr: "indegree[v] == 0",
        type: "Kahn's BFS Topo",
        value: "Ready to schedule",
        explanation: {
          bn: "যে টাস্কের আর কোনো অসমাপ্ত প্রি-রিকুইজিট নেই, সেটিই Kahn's Algorithm-এর Queue-তে ঢোকে।",
          en: "Tasks with zero remaining unsatisfied prerequisites enter Kahn's BFS queue next.",
        },
      },
    ],

    traps: [
      {
        title: {
          bn: "Trap 1 (C#): রিকার্সিভ DFS দিয়ে গভীর গ্রাফে `StackOverflowException`",
          en: "Trap 1 (C#): Recursive DFS Crashing With `StackOverflowException` on Deep Graphs",
        },
        severity: "crash",
        lang: "csharp",
        incorrectCode: `// Crashes on a 100,000-node chain (default .NET stack is ~1 MB)!
void DfsRecursive(int u, List<int>[] adj, bool[] seen)
{
    seen[u] = true;
    foreach (int v in adj[u])
        if (!seen[v]) DfsRecursive(v, adj, seen);
}`,
        errorOutput: `Stack overflow.
Process terminated due to StackOverflowException (uncatchable in .NET!)`,
        correctCode: `// Safe heap-backed Stack<int> handles millions of nodes!
void DfsIterative(int start, List<int>[] adj, bool[] seen)
{
    var stack = new Stack<int>();
    stack.Push(start);
    while (stack.Count > 0)
    {
        int u = stack.Pop();
        if (seen[u]) continue;
        seen[u] = true;
        foreach (int v in adj[u])
            if (!seen[v]) stack.Push(v);
    }
}`,
        explanation: {
          bn: ".NET-এ `StackOverflowException` `try/catch` দিয়ে ধরা যায় না—পুরো প্রসেস সাথে সাথে মরে যায়! অজানা গভীরতার গ্রাফে সবসময় ইটারেটিভ `Stack<int>` ব্যবহার করো।",
          en: "In .NET, `StackOverflowException` cannot be caught and terminates the process immediately. Use an explicit heap `Stack<int>` when graph depth is unbounded.",
        },
      },
      {
        title: {
          bn: "Trap 2 (Rust): Directed গ্রাফে ২-স্টেট `visited` দিয়ে ভুল সাইকেল রিপোর্ট",
          en: "Trap 2 (Rust): False Cycle Detection on a DAG Using a 2-State `visited` Array",
        },
        severity: "crash",
        lang: "rust",
        incorrectCode: `// BUG: In DAG 0->1, 0->2, 1->3, 2->3, hitting finished node 3 reports a false cycle!
fn bad_has_cycle(u: usize, adj: &[Vec<usize>], visited: &mut [bool]) -> bool {
    visited[u] = true;
    for &v in &adj[u] {
        if visited[v] { return true; } // FALSE POSITIVE on cross/forward edge!
        if bad_has_cycle(v, adj, visited) { return true; }
    }
    false
}`,
        errorOutput: `DAG 0->{1,2}->3 wrongly flagged as: cycle = true (build aborted!)`,
        correctCode: `// Track 3 states: 0=Unvisited, 1=OnStack, 2=Done
fn good_has_cycle(u: usize, adj: &[Vec<usize>], color: &mut [u8]) -> bool {
    color[u] = 1;
    for &v in &adj[u] {
        if color[v] == 1 { return true; } // True back-edge!
        if color[v] == 0 && good_has_cycle(v, adj, color) { return true; }
    }
    color[u] = 2;
    false
}`,
        explanation: {
          bn: "একটি ডায়মন্ড DAG (`0->1->3`, `0->2->3`) কোনো সাইকেল নয়, কিন্তু `3` দ্বিতীয়বার দেখলেই ২-স্টেট কোড ভুল সাইকেল ধরে! ৩-কালার স্টেট (`0/1/2`) এই বাগ সম্পূর্ণ দূর করে।",
          en: "Reaching an already-completed node (`color == 2`) in a diamond DAG is completely valid. Only edges to an active ancestor (`color == 1`) indicate a directed cycle.",
        },
      },
      {
        title: {
          bn: "Trap 3 (C): BFS-এ `visited` মার্ক করতে ভুলে যাওয়া বা Queue Overflow",
          en: "Trap 3 (C): Fixed Queue Overflow When Marking `visited` Late in BFS",
        },
        severity: "security",
        lang: "c",
        incorrectCode: `// DANGER: If visited[v] is marked on dequeue, queue[V] overflows on dense graphs!
int queue[100], head = 0, tail = 0;
queue[tail++] = start;
while (head < tail) {
    int u = queue[head++];
    visited[u] = true; // Too late! Duplicates push tail past 100 -> stack buffer overflow!
    for (int i = 0; i < deg[u]; i++)
        if (!visited[adj[u][i]]) queue[tail++] = adj[u][i];
}`,
        errorOutput: `AddressSanitizer: stack-buffer-overflow on address 0x7ffc... WRITE of size 4`,
        correctCode: `int queue[100], head = 0, tail = 0;
visited[start] = true; // Mark BEFORE enqueue!
queue[tail++] = start;
while (head < tail) {
    int u = queue[head++];
    for (int i = 0; i < deg[u]; i++) {
        int v = adj[u][i];
        if (!visited[v]) {
            visited[v] = true; // Guaranteed <= V pushes total!
            queue[tail++] = v;
        }
    }
}`,
        explanation: {
          bn: "C-তে `queue[V]` ফিক্সড অ্যারে কেবল তখনই নিরাপদ যখন প্রতিটি ভার্টেক্স সর্বোচ্চ **একবার** এনকিউ হয়। এনকিউয়ের সময় `visited[v] = true` না বসালে বাফার ওভারফ্লো (মেমোরি করাপশন) ঘটে!",
          en: "A fixed `queue[V]` buffer in C is safe ONLY when each vertex is enqueued at most once. Marking `visited` late overflows the stack buffer!",
        },
      },
    ],

    advancedDive: {
      heading: {
        bn: "Kahn's Algorithm (BFS Topological Sort) ও Multi-Source BFS",
        en: "Kahn's BFS Topological Sort & Multi-Source BFS",
      },
      intro: {
        bn: "প্রোডাকশন বিল্ড টুল, DI রেজোলিউশন এবং গ্রিড ডিস্ট্যান্স প্রবলেমে এই দুটি গ্রাফ প্যাটার্ন সবচেয়ে বেশি ব্যবহৃত হয়।",
        en: "Build pipelines, dependency resolvers, and nearest-exit grid maps rely heavily on these two production patterns.",
      },
      blocks: [
        {
          title: {
            bn: "১. Kahn's Algorithm: ইটারেটিভ Topological Sort + Cycle Detection",
            en: "1. Kahn's Algorithm: Iterative Topological Sort + Cycle Detection",
          },
          body: {
            bn: "প্রতিটি নোডের `indegree` (কয়টি ডিপেন্ডেন্সি বাকি) গুনে নাও। যেগুলোর `indegree == 0` সেগুলো Queue-তে দাও; একটি শেষ হলে প্রতিবেশীর `indegree` ১ কমাও। শেষে `order.Count < n` হলেই প্রমাণিত যে গ্রাফে সাইকেল আছে!",
            en: "Track each vertex's `indegree`, enqueue all zero-indegree nodes, and decrement neighbors as nodes complete. If fewer than `n` nodes are emitted, the graph contains a cycle—with zero recursion!",
          },
          lang: "csharp",
          code: `static List<int>? TopoSortKahn(int n, List<int>[] adj)
{
    var indeg = new int[n];
    for (int u = 0; u < n; u++)
        foreach (int v in adj[u]) indeg[v]++;

    var q = new Queue<int>();
    for (int i = 0; i < n; i++) if (indeg[i] == 0) q.Enqueue(i);

    var order = new List<int>(n);
    while (q.Count > 0)
    {
        int u = q.Dequeue();
        order.Add(u);
        foreach (int v in adj[u])
            if (--indeg[v] == 0) q.Enqueue(v);
    }
    return order.Count == n ? order : null; // null => cycle detected!
}`,
        },
        {
          title: {
            bn: "২. Multi-Source BFS (একসাথে একাধিক উৎস থেকে ন্যূনতম দূরত্ব)",
            en: "2. Multi-Source BFS (Simultaneous Distance From Many Sources)",
          },
          body: {
            bn: "প্রতিটি উৎস থেকে আলাদা BFS না চালিয়ে (`O(K * (V+E))`), শুরুতেই **সব উৎস একসাথে** Queue-তে `dist = 0` দিয়ে ঢুকিয়ে দাও! মাত্র একটি `O(V + E)` পাসে প্রতি নোডের নিকটতম উৎসের দূরত্ব পাওয়া যাবে।",
            en: "Instead of running `K` separate BFS passes (`O(K * (V+E))`), seed the queue with ALL sources at `dist = 0` simultaneously to compute nearest-source distance for every node in one `O(V + E)` pass.",
          },
          lang: "rust",
          code: `for &src in sources {
    dist[src] = 0;
    queue.push_back(src);
}
// Then run standard BFS once!`,
        },
      ],
      checklist: [
        {
          bn: "ওজনহীন শর্টেস্ট পথ বা লেভেল-অর্ডার চাইলে BFS (`Queue`), আর সাইকেল/কম্পোনেন্ট/টপো চাইলে DFS বা Kahn's বেছে নাও।",
          en: "Pick BFS (`Queue`) for unweighted shortest paths/levels, and DFS/Kahn's for cycles, components, and topological ordering.",
        },
        {
          bn: "BFS-এ সবসময় এনকিউ করার সময়ই `visited` / `dist` মার্ক করো।",
          en: "Always mark `visited` (or `dist`) at enqueue time in BFS—never wait until dequeue.",
        },
        {
          bn: "Directed গ্রাফে সাইকেল ধরতে ৩-স্টেট কালার (`0/1/2`) বা Kahn's `indegree` ব্যবহার করো।",
          en: "Use 3-color states (`0/1/2`) or Kahn's `indegree` for directed cycle detection.",
        },
        {
          bn: "গভীর বা আনট্রাস্টেড গ্রাফে স্ট্যাক ওভারফ্লো ঠেকাতে ইটারেটিভ `Stack`/`Queue` ব্যবহার করো।",
          en: "Prefer iterative heap-allocated stacks/queues on deep or untrusted graphs to prevent stack overflows.",
        },
      ],
    },

    practicePrompt: {
      title: {
        bn: "মিনি চ্যালেঞ্জ: Connected Components গণনা করো",
        en: "Mini Challenge: Count Connected Components in an Undirected Graph",
      },
      prompt: {
        bn: "`n`টি সার্ভার (`0..n-1`) এবং তাদের নেটওয়ার্ক লিংক (`adj`) দেওয়া আছে। ইটারেটিভ BFS বা DFS দিয়ে মোট কয়টি আলাদা বিচ্ছিন্ন নেটওয়ার্ক ক্লাস্টার (connected components) আছে তা `O(V + E)` সময়ে বের করো।",
        en: "Given `n` servers (`0..n-1`) and an undirected adjacency list `adj`, count how many disconnected network clusters (connected components) exist in `O(V + E)` time without recursion.",
      },
      hint: {
        bn: "`0` থেকে `n-1` লুপ চালাও; প্রতিটি unvisited নোড পেলেই `components++` করে সেটিকে স্ট্যাক/কিউ দিয়ে সম্পূর্ণ ভিজিট করে ফেলো।",
        en: "Loop `0..n-1`; whenever you hit an unvisited node, increment `components` and flood-fill its entire component using an iterative queue or stack.",
      },
      lang: "csharp",
      sampleSolution: `using System.Collections.Generic;

static int CountComponents(int n, List<int>[] adj)
{
    var visited = new bool[n];
    var q = new Queue<int>();
    int components = 0;

    for (int i = 0; i < n; i++)
    {
        if (visited[i]) continue;
        components++;
        visited[i] = true;
        q.Enqueue(i);
        while (q.Count > 0)
        {
            int u = q.Dequeue();
            foreach (int v in adj[u])
            {
                if (!visited[v])
                {
                    visited[v] = true;
                    q.Enqueue(v);
                }
            }
        }
    }
    return components;
}`,
    },

    nextBridge: {
      text: {
        bn: "এখন তুমি ডিপেন্ডেন্সি গ্রাফের সাইকেল ও শর্টেস্ট পথ ধরতে পারো। **বড় সফটওয়্যারে মডিউলগুলোর ডিপেন্ডেন্সি কীভাবে সাজালে তা কখনো সাইক্লিক জটলা (Big Ball of Mud) হবে না?** চলো দেখি Architecture, SOLID ও DDD চ্যাপ্টারে!",
        en: "You can now detect dependency cycles and traverse networks cleanly. **How do you structure module dependencies in real software so they stay an acyclic, maintainable architecture?** Let's dive into SOLID, Clean Architecture & DDD next!",
      },
      nextSlug: "system-architecture-solid-ddd",
      nextTitle: { bn: "Architecture, SOLID & DDD", en: "Architecture, SOLID & DDD" },
    },

    extraTradeoffs: [
      {
        label: { bn: "Adjacency Storage", en: "Graph Representation" },
        c: { bn: "CSR (Compressed Sparse Row) অ্যারে—সর্বোচ্চ ক্যাশ স্পিড", en: "CSR (Compressed Sparse Row) arrays—peak cache locality" },
        rust: { bn: "`Vec<Vec<usize>>` বা `petgraph` ক্রেট", en: "`Vec<Vec<usize>>` or `petgraph`" },
        csharp: { bn: "`List<int>[]` বা `Dictionary<T, List<T>>`", en: "`List<int>[]` (indexed) or `Dictionary<T, List<T>>`" },
      },
      {
        label: { bn: "Deep Recursion Safety", en: "Deep Graph Safety" },
        c: { bn: "স্ট্যাক সীমিত; ম্যানুয়াল হিপ স্ট্যাক সবচেয়ে নিরাপদ", en: "Fixed thread stack; manual heap stack is safest" },
        rust: { bn: "হিপ `Vec` স্ট্যাক ব্যবহারে স্ট্যাক ওভারফ্লো শূন্য", en: "Iterative `Vec` stack avoids thread stack overflow" },
        csharp: { bn: "রিকার্সিভ `StackOverflowException` ক্যাচ করা যায় না—`Stack<T>` ব্যবহার করো", en: "`StackOverflowException` is uncatchable—prefer `Stack<T>`" },
      },
      {
        label: { bn: "BFS vs DFS Space", en: "Frontier Peak Space" },
        c: { bn: "চওড়া গ্রাফে BFS `O(width)` বাফার নেয়", en: "BFS buffers widest level (`O(width)`)" },
        rust: { bn: "গভীর ট্রি-তে DFS `O(depth)` হালকা", en: "DFS holds active branch (`O(depth)`)" },
        csharp: { bn: "দুটোই ওয়ার্স্ট-কেসে `O(V)` হিপ মেমোরি নেয়", en: "Both are `O(V)` worst-case heap memory" },
      },
    ],

    extraQuiz: [
      {
        id: "gr-q3",
        question: {
          bn: "BFS-এ কোনো নোডকে Queue থেকে `Dequeue` করার সময় `visited` মার্ক করলে কী মারাত্মক সমস্যা হতে পারে?",
          en: "What serious bug occurs if BFS marks nodes `visited` on `Dequeue` instead of on `Enqueue`?",
        },
        options: [
          { bn: "একই নোড একাধিক প্রতিবেশী থেকে বারবার Queue-তে ঢুকে সময় ও মেমোরি বিস্ফোরিত হতে পারে", en: "Multiple neighbors enqueue duplicate copies of the same node, blowing up time and memory" },
          { bn: "গ্রাফটি অটোমেটিক Directed হয়ে যাবে", en: "The graph silently turns directed" },
          { bn: "শর্টেস্ট পথের বদলে দীর্ঘতম পথ পাওয়া যাবে", en: "It always computes the longest path" },
          { bn: "কোনো প্রভাব পড়ে না", en: "No measurable effect" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "এনকিউ করার সময়ই `visited` সেট না করলে ডায়মন্ড বা গ্রিড গ্রাফে একই নোড এক্সপোনেনশিয়াল বার Queue-তে ঢুকে পড়ে।",
          en: "Marking on enqueue guarantees every vertex enters the queue at most once (`O(V + E)`).",
        },
      },
      {
        id: "gr-q4",
        question: {
          bn: "`V = 200,000` এবং `E = 400,000` বিশিষ্ট একটি স্পার্স গ্রাফ RAM-এ সংরক্ষণের সেরা কাঠামো কোনটি?",
          en: "Which representation should you choose in RAM for a sparse graph with `V = 200,000` and `E = 400,000`?",
        },
        options: [
          { bn: "Adjacency Matrix (`O(V^2)` ≈ 40 GB)", en: "Adjacency Matrix (`O(V^2)` ≈ 40 GB)" },
          { bn: "Adjacency List (`O(V + E)` ≈ কয়েক MB)", en: "Adjacency List (`O(V + E)` ≈ a few MB)" },
          { bn: "প্রতিটি এজের জন্য আলাদা ফাইল", en: "One file on disk per edge" },
          { bn: "LinkedList-এর ভেতর Matrix", en: "Matrix nested inside a LinkedList" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "২ লাখ × ২ লাখ ম্যাট্রিক্স প্রায় ৪০ GB মেমোরি নেয়, যেখানে Adjacency List কেবল আসল ৪ লাখ এজ রেখে কয়েক মেগাবাইটেই এঁটে যায়!",
          en: "A `200,000 x 200,000` matrix requires ~40 GB, whereas an Adjacency List stores only the 400,000 real edges in a few megabytes.",
        },
      },
      {
        id: "gr-q5",
        question: {
          bn: "Kahn's Algorithm (BFS Topological Sort) কীভাবে প্রমাণ করে যে একটি ডিপেন্ডেন্সি গ্রাফে সার্কুলার ডিপেন্ডেন্সি (cycle) আছে?",
          en: "How does Kahn's Algorithm (BFS Topological Sort) prove that a dependency graph contains a cycle?",
        },
        options: [
          { bn: "Queue খালি হওয়ার পর প্রসেস করা নোডের সংখ্যা মোট ভার্টেক্স `V`-এর চেয়ে কম থাকে", en: "The queue empties before all `V` vertices have been output (`order.Count < V`)" },
          { bn: "প্রথম নোডের `indegree` শূন্য হয়", en: "The first node has `indegree == 0`" },
          { bn: "সব এজের ওজন শূন্য হয়ে যায়", en: "All edge weights become zero" },
          { bn: "Queue-এর সাইজ কখনো ১ হয় না", en: "The queue size never reaches 1" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "সাইকেলের ভেতরের নোডগুলোর `indegree` কখনো ০ হয় না, তাই সেগুলো কখনো Queue-তে ঢুকতে পারে না—ফলে `order.Count < V` থাকে।",
          en: "Vertices trapped in a cycle never drop to `indegree == 0`, so Kahn's algorithm halts early with fewer than `V` vertices emitted.",
        },
      },
    ],
  },

  // =========================================================================
  // 3. Software & System Architecture (SOLID, Clean & DDD)
  // =========================================================================
  "system-architecture-solid-ddd": {
    primer: {
      title: {
        bn: "SOLID, Clean Architecture ও DDD-এর ৫টি মূল শব্দ",
        en: "5 Terms That Unlock Practical SOLID, Clean Architecture & DDD",
      },
      intro: {
        bn: "বড় কোডবেসকে বছরের পর বছর পরিবর্তনযোগ্য রাখতে ফ্রেমওয়ার্ক নয়—সঠিক সীমানা (boundaries) ও ডোমেইন মডেলিং সবচেয়ে বড় ভূমিকা রাখে।",
        en: "Frameworks age fast; clean boundaries and crisp domain models keep a codebase healthy for years.",
      },
      terms: [
        {
          term: "Dependency Rule (Inward)",
          meaning: {
            bn: "Clean/Hexagonal আর্কিটেকচারের নিয়ম: বাইরের লেয়ার (API, EF Core, HTTP) ভেতরের **Domain**-এর ওপর নির্ভর করবে—Domain কখনো বাইরের কিছু ইম্পোর্ট করবে না।",
            en: "Outer layers (Web API, EF Core, HTTP adapters) depend on the inner **Domain**—the Domain imports zero infrastructure packages.",
          },
        },
        {
          term: "Bounded Context",
          meaning: {
            bn: "DDD-র একটি স্পষ্ট ডোমেইন সীমানা (যেমন *Billing* বনাম *Shipping*), যেখানে প্রতিটি টিমের `Order` মডেলের নিজস্ব অর্থ, নিয়ম ও ডেটা মালিকানা থাকে।",
            en: "An explicit DDD boundary (e.g. *Billing* vs *Shipping*) inside which a term like `Order` has one unambiguous model, rule set, and data owner.",
          },
        },
        {
          term: "Aggregate & Invariant",
          meaning: {
            bn: "কয়েকটি সংশ্লিষ্ট এনটিটির একটি ট্রানজ্যাকশনাল গুচ্ছ (যেমন `Order` + `OrderLines`), যার রুট (`Order`) নিশ্চিত করে যে বিজনেস নিয়ম (**invariant**) কখনো ভাঙবে না।",
            en: "A transactional cluster of entities guarded by an Aggregate Root (`Order`) that enforces business **invariants** on every state change.",
          },
        },
        {
          term: "Ubiquitous Language",
          meaning: {
            bn: "ডোমেইন এক্সপার্ট ও ডেভেলপাররা ঠিক একই শব্দে কথা বলবে ও কোড লিখবে (যেমন `InvoiceIssued`, `ShipmentDispatched`—অস্পষ্ট `DataManager` নয়)।",
            en: "A shared vocabulary spoken by both domain experts and code (`InvoiceIssued`, `ShipmentDispatched` instead of vague `DataHelper`).",
          },
        },
        {
          term: "Modular Monolith",
          meaning: {
            bn: "একটি সিঙ্গেল ডিপ্লয়েবল অ্যাপ, কিন্তু ভেতরে কঠোর Bounded Context মডিউল সীমানা—প্রিম্যাচিউর মাইক্রোসার্ভিসের নেটওয়ার্ক ট্যাক্স ছাড়াই পরিষ্কার আর্কিটেকচার।",
            en: "A single deployable unit organized into strictly isolated domain modules—delivering clean boundaries without premature microservices tax.",
          },
        },
      ],
    },

    naiveExample: {
      heading: {
        bn: "অ্যান্টি-প্যাটার্ন: একটিই `God Order` টেবিল ও কন্ট্রোলারে মেশানো বিজনেস লজিক",
        en: "Anti-Pattern: One Shared God `Order` Table + Anemic Controller Logic",
      },
      intro: {
        bn: "Billing, Warehouse এবং Support—তিন টিমই যদি একই `Order` ক্লাস ও টেবিলে ৫০টি কলাম ঢোকায় এবং কন্ট্রোলার সরাসরি ফিল্ড বদলায়, তবে এক টিমের সামান্য পরিবর্তনে অন্য দুই টিম ভেঙে পড়ে!",
        en: "When Billing, Warehouse, and Support pile 50 columns onto one shared `Order` entity and controllers mutate properties directly, every small change breaks another team!",
      },
      lang: "csharp",
      code: `// TANGLED GOD MODEL: 3 different teams fighting over 1 table & class!
public class Order
{
    public Guid Id { get; set; }
    public string Status { get; set; } = "";       // Anyone can set invalid state!
    public decimal TaxRate { get; set; }           // Billing concern
    public string InvoicePdfUrl { get; set; } = "";// Billing concern
    public string AisleBinCode { get; set; } = ""; // Warehouse concern
    public string TrackingNo { get; set; } = "";   // Shipping concern
    public string SupportNotes { get; set; } = ""; // Support concern
}

// Controller bypasses invariants & couples HTTP + SQL + Email!
public void ShipOrder(AppDbContext db, SmtpClient smtp, Guid id)
{
    var order = db.Orders.Find(id)!;
    order.Status = "Shipped"; // Even if unpaid or cancelled!
    order.TrackingNo = "TRK-1";
    db.SaveChanges();
    smtp.Send("ops@shop.com", "Shipped", id.ToString());
}`,
      output: `Production incidents observed:
1. Unpaid orders accidentally marked "Shipped" (broken invariant!).
2. Warehouse migration renaming AisleBinCode broke Billing's deployment.
3. Unit-testing shipping rules requires SQL Server + live SMTP server.`,
      whyItFailed: [
        {
          bn: "**Anemic Domain Model**: পাবলিক `set;` থাকায় যেকোনো কন্ট্রোলার পেমেন্ট না হওয়া অর্ডারকেও `Shipped` করে দিতে পারে—কোনো invariant সুরক্ষিত নেই।",
          en: "**Anemic Domain Model**: public setters let any caller transition an unpaid order to `Shipped`, violating core business invariants.",
        },
        {
          bn: "**Missing Bounded Contexts**: Billing-এর `Invoice` আর Warehouse-এর `Shipment` এক টেবিলে আটকে থাকায় টিমগুলো স্বাধীনভাবে ডিপ্লয় করতে পারে না।",
          en: "**No Bounded Contexts**: coupling Billing invoices and Warehouse shipments into one table locks unrelated teams into lockstep deployments.",
        },
      ],
    },

    microSteps: [
      {
        stepTitle: {
          bn: "ধাপ ১: Aggregate Root-এর ভেতরে Invariant লক করো",
          en: "Step 1: Enforce Invariants Inside a Rich Aggregate Root",
        },
        explain: {
          bn: "পাবলিক `set;` সরিয়ে `private set;` দাও এবং স্টেট বদলানোর জন্য স্পষ্ট ডোমেইন মেথড (`MarkPaid()`, `Dispatch()`) লেখো—যাতে অবৈধ অবস্থা তৈরি হওয়াই অসম্ভব হয়।",
          en: "Replace public setters with private state and explicit domain methods (`MarkPaid()`, `Dispatch()`) so invalid states become unrepresentable.",
        },
        lang: "csharp",
        code: `public enum OrderStatus { Draft, Paid, Cancelled }

public sealed class BillingOrder
{
    public Guid Id { get; }
    public decimal Total { get; private set; }
    public OrderStatus Status { get; private set; } = OrderStatus.Draft;

    public BillingOrder(Guid id, decimal total)
    {
        if (total <= 0) throw new InvalidOperationException("Total must be positive.");
        Id = id;
        Total = total;
    }

    public void MarkPaid()
    {
        if (Status != OrderStatus.Draft)
            throw new InvalidOperationException($"Cannot pay order in state {Status}.");
        Status = OrderStatus.Paid;
    }
}`,
        output: `Order created: Draft (120.00) -> MarkPaid() -> Paid (invariant guaranteed!)`,
        breakdown: [
          {
            bn: "এখন কোনো কন্ট্রোলার বা বাগি জব বাতিল অর্ডারকে `Paid` বানাতে পারবে না—ডোমেইন নিজেই নিজের প্রহরী।",
            en: "No controller or background job can mark a cancelled order as paid—the aggregate enforces its own rules.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ২: Dependency Rule (Port ও Adapter আলাদা করো)",
          en: "Step 2: Apply the Dependency Rule (Ports in Domain, Adapters Outside)",
        },
        explain: {
          bn: "Domain কেবল একটি ছোট ইন্টারফেস/ট্রেট (Port) সংজ্ঞায়িত করে—যেমন `IBillingOrderRepo`। SQL বা HTTP অ্যাডাপ্টার বাইরের লেয়ারে সেটি ইমপ্লিমেন্ট করে।",
          en: "Define lean Ports (traits/interfaces) inside the core; outer Infrastructure adapters implement them against Postgres, SQL Server, or HTTP.",
        },
        lang: "rust",
        code: `// CORE DOMAIN: zero SQL, zero HTTP imports!
pub trait BillingRepo {
    fn save_paid(&mut self, order_id: u64, amount_cents: i64) -> Result<(), &'static str>;
}

pub fn capture_payment(repo: &mut impl BillingRepo, id: u64, cents: i64) -> Result<(), &'static str> {
    if cents <= 0 {
        return Err("amount must be positive");
    }
    repo.save_paid(id, cents)
}

// TEST ADAPTER (runs in microseconds with no DB!)
struct InMemoryRepo { saved: Vec<(u64, i64)> }
impl BillingRepo for InMemoryRepo {
    fn save_paid(&mut self, id: u64, c: i64) -> Result<(), &'static str> {
        self.saved.push((id, c));
        Ok(())
    }
}

fn main() {
    let mut fake = InMemoryRepo { saved: vec![] };
    capture_payment(&mut fake, 42, 9900).unwrap();
    println!("Saved in fake adapter: {:?}", fake.saved);
}`,
        output: `Saved in fake adapter: [(42, 9900)]`,
        breakdown: [
          {
            bn: "বাস্তব ডাটাবেস না চালিয়েই ১০০% বিজনেস লজিক মাইক্রোসেকেন্ডে টেস্ট করা যাচ্ছে!",
            en: "100% of business rules execute and verify in microseconds with zero database container needed.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ৩: Bounded Context আলাদা করো (Billing `Invoice` ≠ Shipping `Shipment`)",
          en: "Step 3: Split Bounded Contexts (Billing `Invoice` vs Shipping `Shipment`)",
        },
        explain: {
          bn: "Billing আর Shipping আলাদা মডেল ও স্কিমা রাখবে; তারা শেয়ার্ড টেবিল জয়েন না করে কেবল ছোট ইভেন্ট (`OrderPaid(OrderId)`) দিয়ে যোগাযোগ করবে।",
          en: "Give Billing and Shipping separate models and tables; communicate across contexts via a slim contract/event (`OrderPaid(OrderId)`) instead of joining each other's internal tables.",
        },
        lang: "csharp",
        code: `// Context 1: Billing owns money & payment status
public sealed record OrderPaidEvent(Guid OrderId, DateTimeOffset PaidAtUtc);

// Context 2: Shipping owns warehouse bins & carrier tracking (no tax/invoice fields!)
public sealed class Shipment
{
    public Guid OrderId { get; }
    public string TrackingCode { get; private set; } = "";
    public Shipment(Guid orderId) => OrderId = orderId;

    public void Dispatch(string trackingCode)
    {
        if (string.IsNullOrWhiteSpace(trackingCode))
            throw new ArgumentException("Tracking code required.");
        TrackingCode = trackingCode;
    }
}`,
        output: `Billing emits OrderPaidEvent -> Shipping creates Shipment independently!`,
        breakdown: [
          {
            bn: "Shipping টিম এখন `AisleBinCode` বা `TrackingCode` যতবার খুশি বদলাতে পারবে—Billing-এর একটি লাইনও ভাঙবে না!",
            en: "Shipping can evolve its warehouse schema freely without ever breaking Billing code or tests.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ৪: প্র্যাকটিক্যাল SOLID — Modular Monolith দিয়ে শুরু করো",
          en: "Step 4: Pragmatic SOLID — Start With a Modular Monolith",
        },
        explain: {
          bn: "শুরুতেই ২০টি মাইক্রোসার্ভিস বানালে নেটওয়ার্ক ল্যাটেন্সি, ডিস্ট্রিবিউটেড ট্রানজ্যাকশন আর ডিবাগিং খরচ টিমকে ডুবিয়ে দেয়! আগে একটি **Modular Monolith**-এ পরিষ্কার মডিউল সীমানা বানাও; সত্যিকারের স্কেল বা টিম-বিভাজন লাগলে পরে আলাদা সার্ভিস বের করো।",
          en: "Launching 20 microservices on day one introduces network failures, distributed transactions, and CI overhead. Start as a **Modular Monolith** with strict internal module boundaries, and extract a service only when team/scaling pressure proves it necessary.",
        },
        lang: "csharp",
        code: `// Clean Modular Monolith layout in ONE solution/binary:
// src/
//   Modules/Billing/   (Internal DbContext + public IBillingApi contract)
//   Modules/Shipping/  (Internal DbContext + subscribes to OrderPaidEvent)
//   Modules/Catalog/   (Internal DbContext + read-only catalog DTOs)
//   Host/              (Wires modules via DI; zero cross-module internal refs!)

public interface IBillingModule { Task<bool> IsPaidAsync(Guid orderId, CancellationToken ct); }`,
        output: `1 deployment, 1 atomic debug session, 3 clean Bounded Contexts (extractable later!)`,
        breakdown: [
          {
            bn: "মডিউলগুলোর ভেতরের ক্লাস `internal` রাখলে কম্পাইলারই অন্য মডিউলকে সরাসরি টেবিল বা ক্লাসে হাত দিতে বাধা দেবে।",
            en: "Marking module internals `internal` lets the compiler enforce Bounded Context boundaries inside a single fast binary.",
          },
        ],
      },
    ],

    symbolWarning: {
      title: {
        bn: "সতর্কতা: আর্কিটেকচারে ৪টি জনপ্রিয় ভুল ধারণা",
        en: "Watch Out: 4 Common Architecture Myths",
      },
      items: [
        {
          symbol: "Interface-Per-Class",
          context: { bn: "অতিরিক্ত SOLID / Over-engineering", en: "Blindly wrapping every class" },
          meaning: {
            bn: "প্রতিটি হেল্পার ক্লাসের জন্য `IFoo` বানানো মানেই DIP নয়! ইন্টারফেস দাও কেবল **সীমানায়** (I/O, DB, external API, বা একাধিক বাস্তব স্ট্র্যাটেজি)।",
            en: "Creating `IFoo` for every class adds noise without flexibility. Add interfaces at real seams (I/O, DB, external APIs, or true polymorphic strategies).",
          },
        },
        {
          symbol: "Distributed Monolith",
          context: { bn: "ভুল মাইক্রোসার্ভিস বিভাজন", en: "Premature microservices trap" },
          meaning: {
            bn: "সার্ভিসগুলো আলাদা রিপোতে থাকলেও যদি তারা একই ডাটাবেস শেয়ার করে বা সব একসাথে ডিপ্লয় করতে হয়—তা হলে তুমি মনোলিথ ও মাইক্রোসার্ভিস দুটোরই সবচেয়ে খারাপ দিক পাচ্ছ!",
            en: "Separating binaries while sharing one database or requiring lockstep deployments gives you the worst of both monoliths and distributed systems.",
          },
        },
        {
          symbol: "Anemic vs Rich Model",
          context: { bn: "DDD ডোমেইন ডিজাইন", en: "Where business rules live" },
          meaning: {
            bn: "যদি এনটিটি শুধু `get; set;` ডেটা-ব্যাগ হয় আর নিয়ম ছড়িয়ে থাকে ১০টি সার্ভিসে, তবে ইনভ্যারিয়েন্ট ভাঙা সহজ হয়ে যায়।",
            en: "When entities are passive `get; set;` bags and rules scatter across services, invariants get bypassed easily.",
          },
        },
        {
          symbol: "Shared Kernel Trap",
          context: { bn: "কমন `Shared.Entities` লাইব্রেরি", en: "Overgrown shared NuGet/crate" },
          meaning: {
            bn: "সব টিমের মডেল একটিই `Shared.Models` প্যাকেজে রাখলে সেটিই গোটা কোম্পানির বটলনেক হয়ে যায়—কন্ট্রাক্ট ছোট রাখো।",
            en: "Dumping every entity into a giant `Shared.Models` package couples every team together. Share only slim, versioned contracts.",
          },
        },
      ],
    },

    expressionInspector: [
      {
        expr: "Domain -> (nothing)",
        type: "Dependency Rule",
        value: "0 infra packages",
        explanation: {
          bn: "ডোমেইন প্রজেক্টে EF Core, ASP.NET বা HTTP ক্লায়েন্টের কোনো রেফারেন্স থাকা উচিত নয়।",
          en: "The core Domain project references zero ORM, web framework, or transport libraries.",
        },
      },
      {
        expr: "private set;",
        type: "Encapsulation",
        value: "Protects Invariant",
        explanation: {
          bn: "বাইরের কোডকে সরাসরি প্রপার্টি বদলাতে না দিয়ে কেবল ভ্যালিডেটেড ডোমেইন মেথডের মাধ্যমে পরিবর্তন বাধ্য করে।",
          en: "Forces all state transitions through validated Aggregate methods instead of arbitrary external mutation.",
        },
      },
      {
        expr: "internal sealed class",
        type: "Module Boundary",
        value: "Hidden inside context",
        explanation: {
          bn: "Modular Monolith-এ এক মডিউলের ইমপ্লিমেন্টেশন অন্য মডিউল থেকে কম্পাইল-টাইমে লুকিয়ে রাখে।",
          en: "Enforces Bounded Context encapsulation at compile time inside a Modular Monolith.",
        },
      },
      {
        expr: "OrderPaidEvent",
        type: "Integration Contract",
        value: "Slim immutable DTO",
        explanation: {
          bn: "দুটি Bounded Context সরাসরি ডাটাবেস শেয়ার না করে শুধুমাত্র এই ন্যূনতম ইভেন্টে যোগাযোগ করে।",
          en: "Decouples Billing and Shipping by exchanging minimal immutable facts instead of sharing tables.",
        },
      },
    ],

    traps: [
      {
        title: {
          bn: "Trap 1 (C#): Domain লেয়ারে EF Core / HTTP অ্যাট্রিবিউট ঢুকিয়ে Dependency Rule ভাঙা",
          en: "Trap 1 (C#): Violating the Dependency Rule by Importing EF Core Inside Domain",
        },
        severity: "compile-error",
        lang: "csharp",
        incorrectCode: `// Inside Domain.csproj -> BAD: Domain now depends on database & JSON libs!
using Microsoft.EntityFrameworkCore;
using System.Text.Json.Serialization;

public class Customer
{
    public void Upgrade(AppDbContext db) // Domain directly hits SQL!
    {
        db.SaveChanges();
    }
}`,
        errorOutput: `Architecture Test FAILED: Domain assembly must NOT reference Infrastructure / EF Core!`,
        correctCode: `// Inside Domain.csproj -> Pure C# business rules only!
public sealed class Customer
{
    public CustomerTier Tier { get; private set; } = CustomerTier.Standard;

    public void UpgradeToVip(int completedOrders)
    {
        if (completedOrders < 10)
            throw new InvalidOperationException("Need 10+ orders for VIP.");
        Tier = CustomerTier.Vip;
    }
}`,
        explanation: {
          bn: "Domain-এ `AppDbContext` ঢোকালে বিজনেস নিয়ম ডাটাবেসের সাথে বাঁধা পড়ে যায়। Persistence-এর কাজ Application/Infrastructure লেয়ারে রাখো।",
          en: "Importing `AppDbContext` into Domain ties business policies to database lifecycles. Keep Domain pure and let Infrastructure persist it.",
        },
      },
      {
        title: {
          bn: "Trap 2 (Rust): বিশাল God Trait বানিয়ে ISP (Interface Segregation) ভাঙা",
          en: "Trap 2 (Rust): Fat God Trait Violating Interface Segregation Principle (ISP)",
        },
        severity: "compile-error",
        lang: "rust",
        incorrectCode: `// BAD: Read-only reporting service forced to implement write/delete/email!
trait MegaOrderStore {
    fn find(&self, id: u64) -> Option<String>;
    fn save(&mut self, id: u64);
    fn delete(&mut self, id: u64);
    fn send_receipt_email(&self, id: u64);
}
// Any read-only replica adapter must write fake todo!() stubs!`,
        errorOutput: `error[E0046]: not all trait items implemented, missing: \`save\`, \`delete\`, \`send_receipt_email\``,
        correctCode: `// GOOD (ISP): Small, role-focused traits!
trait OrderReader {
    fn find(&self, id: u64) -> Option<String>;
}
trait OrderWriter {
    fn save(&mut self, id: u64);
}
// Read-only report service depends ONLY on OrderReader!`,
        explanation: {
          bn: "বড় ফ্যাট ইন্টারফেস/ট্রেট ক্লায়েন্টকে এমন মেথডের ওপর নির্ভরশীল করে যা তার দরকারই নেই। ছোট ফোকাসড ইন্টারফেস কোড ও টেস্ট দুটোই সহজ রাখে।",
          en: "Fat traits force consumers and test fakes to stub unrelated methods. Splitting into lean role interfaces (`OrderReader`, `OrderWriter`) keeps couplings minimal.",
        },
      },
      {
        title: {
          bn: "Trap 3 (C): কনক্রিট হেডার ইনক্লুড করে সার্কুলার মডিউল ডিপেন্ডেন্সি তৈরি করা",
          en: "Trap 3 (C): Tight Header Coupling Causing Circular Module Dependencies",
        },
        severity: "compile-error",
        lang: "c",
        incorrectCode: `// billing.h includes shipping.h AND shipping.h includes billing.h!
// billing.h:
#include "shipping.h"
typedef struct { Shipment *ship; } Invoice;

// shipping.h:
#include "billing.h"
typedef struct { Invoice *inv; } Shipment;`,
        errorOutput: `error: unknown type name 'Shipment' (circular include cycle between billing.h and shipping.h!)`,
        correctCode: `// Decouple contexts via opaque ID (no cross-module struct coupling!)
// billing.h:
typedef struct { uint64_t order_id; int64_t total_cents; } Invoice;

// shipping.h:
typedef struct { uint64_t order_id; char tracking[32]; } Shipment;`,
        explanation: {
          bn: "দুটি Bounded Context একে অপরের অভ্যন্তরীণ স্ট্রাক্ট সরাসরি ধারণ করলে সার্কুলার ডিপেন্ডেন্সি তৈরি হয়। কেবল আইডি (`order_id`) দিয়ে লিংক করলে উভয় মডিউল সম্পূর্ণ স্বাধীন থাকে!",
          en: "Cross-referencing concrete structs creates circular dependencies. Linking Aggregates across Bounded Contexts by ID (`order_id`) keeps both modules independent.",
        },
      },
    ],

    advancedDive: {
      heading: {
        bn: "Vertical Slice বনাম Clean Layers এবং Architecture Fitness Tests",
        en: "Vertical Slices vs Clean Layers & Automated Architecture Tests",
      },
      intro: {
        bn: "সিনিয়র আর্কিটেক্টরা কেবল ডায়াগ্রাম এঁকে থেমে থাকেন না—তারা CI পাইপলাইনে আর্কিটেকচার নিয়ম স্বয়ংক্রিয়ভাবে যাচাই করেন এবং প্রজেক্টের জটিলতা অনুযায়ী সঠিক স্টাইল বাছেন।",
        en: "Senior architects match architecture depth to real domain complexity and enforce boundaries automatically in CI.",
      },
      blocks: [
        {
          title: {
            bn: "১. NetArchTest দিয়ে CI-তে Dependency Rule এনফোর্স করো",
            en: "1. Enforce the Dependency Rule Automatically in CI",
          },
          body: {
            bn: "কোড রিভিউতে মানুষের চোখ এড়িয়ে কেউ `Domain`-এ `EF Core` যোগ করে দিতে পারে। একটি ৫-লাইনের আর্কিটেকচার টেস্ট CI-তেই বিল্ড ফেল করে দেয়!",
            en: "Manual reviews miss accidental imports over time. A 5-line fitness test fails the build the instant `Domain` references `Infrastructure` or `EntityFrameworkCore`.",
          },
          lang: "csharp",
          code: `// Automated architecture fitness test (xUnit + NetArchTest)
var result = Types.InAssembly(typeof(BillingOrder).Assembly)
    .ShouldNot()
    .HaveDependencyOnAny("Microsoft.EntityFrameworkCore", "MyApp.Infrastructure")
    .GetResult();

Assert.True(result.IsSuccessful);`,
        },
        {
          title: {
            bn: "২. কখন Modular Monolith ভেঙে Microservice করবে?",
            en: "2. When to Extract a Microservice From a Modular Monolith",
          },
          body: {
            bn: "কেবল তিনটি বাস্তব কারণে সার্ভিস আলাদা করো: (১) ভিন্ন স্কেলিং প্রোফাইল (যেমন ভিডিও এনকোডিং বনাম CRUD API), (২) স্বাধীন টিম ও ডিপ্লয়মেন্ট ক্যাডেন্স, অথবা (৩) কঠোর সিকিউরিটি/কমপ্লায়েন্স আইসোলেশন (যেমন PCI পেমেন্ট ভল্ট)।",
            en: "Extract a service only for concrete pressures: radically different scaling/hardware needs (e.g. GPU inference vs CRUD), independent team release velocity, or strict security/compliance isolation (e.g. PCI vault).",
          },
        },
      ],
      checklist: [
        {
          bn: "ডোমেইন লেয়ারে কোনো ORM, HTTP বা তৃতীয় পক্ষের SDK ইম্পোর্ট নেই তা নিশ্চিত করো।",
          en: "Verify the Domain layer has zero ORM, HTTP, or third-party infrastructure imports.",
        },
        {
          bn: "প্রতিটি Aggregate Root-এ পাবলিক `set;` এড়িয়ে ইনভ্যারিয়েন্ট-রক্ষাকারী ডোমেইন মেথড ব্যবহার করো।",
          en: "Protect Aggregate invariants via private setters and explicit intent-revealing methods.",
        },
        {
          bn: "ভিন্ন টিম বা ডোমেইনের মডেল (`Billing` বনাম `Shipping`) এক টেবিলে না মিশিয়ে Bounded Context আলাদা রাখো।",
          en: "Keep distinct Bounded Contexts decoupled by ID/events instead of sharing one mega-table.",
        },
        {
          bn: "প্রথমে Modular Monolith বানাও; প্রকৃত অর্গ বা স্কেলিং প্রয়োজনেই কেবল Microservice-এ যাও।",
          en: "Start with a Modular Monolith; pay the microservices distributed-systems tax only when clearly justified.",
        },
      ],
    },

    practicePrompt: {
      title: {
        bn: "মিনি চ্যালেঞ্জ: Anemic `BankAccount`-কে Rich Aggregate-এ রূপান্তর করো",
        en: "Mini Challenge: Refactor an Anemic `BankAccount` Into a Rich Aggregate",
      },
      prompt: {
        bn: "`BankAccount` ক্লাসে `Balance` কখনো ঋণাত্মক (negative) হতে পারবে না এবং অ্যাকাউন্ট `Frozen` হলে কোনো টাকা তোলা (`Withdraw`) যাবে না। পাবলিক সেটার ছাড়া নিরাপদ `BankAccount` Aggregate লেখো।",
        en: "Write a `BankAccount` Aggregate enforcing two invariants: `Balance` can never go negative, and `Withdraw` must fail if `IsFrozen` is true—with no public property setters.",
      },
      hint: {
        bn: "`Balance` ও `IsFrozen`-এ `private set;` রাখো এবং `Deposit(decimal)` ও `Withdraw(decimal)` মেথডের ভেতরে শর্ত যাচাই করো।",
        en: "Use `private set;` on `Balance` and `IsFrozen`, validating both invariants inside `Deposit` and `Withdraw`.",
      },
      lang: "csharp",
      sampleSolution: `public sealed class BankAccount
{
    public Guid Id { get; }
    public decimal Balance { get; private set; }
    public bool IsFrozen { get; private set; }

    public BankAccount(Guid id, decimal openingBalance)
    {
        if (openingBalance < 0) throw new ArgumentOutOfRangeException(nameof(openingBalance));
        Id = id;
        Balance = openingBalance;
    }

    public void Freeze() => IsFrozen = true;

    public void Withdraw(decimal amount)
    {
        if (IsFrozen) throw new InvalidOperationException("Account is frozen.");
        if (amount <= 0) throw new ArgumentOutOfRangeException(nameof(amount));
        if (amount > Balance) throw new InvalidOperationException("Insufficient funds.");
        Balance -= amount;
    }
}`,
    },

    nextBridge: {
      text: {
        bn: "এখন তোমার কোডের ভেতরের বাউন্ডারি ও ডোমেইন মডেল মজবুত। **কিন্তু এই সার্ভিসগুলো যখন প্রোডাকশনে ১০× ট্রাফিক, কিউ জ্যাম আর নেটওয়ার্ক পার্টিশনের মুখে পড়বে তখন কী হবে?** চলো দেখি System Thinking ও Trade-offs চ্যাপ্টারে!",
        en: "Your internal boundaries and domain models are now rock-solid. **What happens when those services face 10× traffic spikes, queue buildup, and network partitions in production?** Let's master System Thinking & Trade-offs next!",
      },
      nextSlug: "system-thinking-tradeoffs",
      nextTitle: { bn: "System Thinking ও Trade-offs", en: "System Thinking & Trade-offs" },
    },

    extraTradeoffs: [
      {
        label: { bn: "Dependency Inversion", en: "Dependency Inversion Seam" },
        c: { bn: "অপেক হ্যান্ডেল + function pointer vtable", en: "Opaque struct handle + function-pointer vtable" },
        rust: { bn: "জিরো-কস্ট জেনেরিক `T: Trait` বা `&dyn Trait`", en: "Zero-cost generic `T: Trait` or `&dyn Trait`" },
        csharp: { bn: "`interface` + ASP.NET Core DI Container", en: "`interface` + built-in DI Container" },
      },
      {
        label: { bn: "Module Encapsulation", en: "Module Boundary Enforcement" },
        c: { bn: "`static` ফাংশন ও প্রাইভেট `.c` ফাইল", en: "`static` linkage & opaque `.h` headers" },
        rust: { bn: "`pub(crate)` ও Cargo workspace crates", en: "`pub(crate)` & Cargo workspace crates" },
        csharp: { bn: "`internal` ক্লাস + separate assemblies + NetArchTest", en: "`internal` types + separate assemblies + NetArchTest" },
      },
      {
        label: { bn: "Monolith vs Microservices", en: "Monolith vs Microservices" },
        c: { bn: "এক বাইনারি—ইন-প্রসেস কল ন্যানোসেকেন্ডে", en: "Single binary—nanosecond in-process calls" },
        rust: { bn: "Modular workspace → পরে সার্ভিসে ভাগ করা সহজ", en: "Cargo workspace monolith → easy future extraction" },
        csharp: { bn: "Modular Monolith → টিম বড় হলে gRPC/Queue সার্ভিস", en: "Modular Monolith → extract via gRPC/messaging when needed" },
      },
    ],

    extraQuiz: [
      {
        id: "arch-q3",
        question: {
          bn: "একটি স্টার্টআপে মাত্র ৬ জন ইঞ্জিনিয়ার আছেন। কেন শুরুতেই ১৫টি আলাদা মাইক্রোসার্ভিস বানানো সাধারণত একটি ফাঁদ?",
          en: "For a 6-engineer team building a new product, why is launching 15 microservices on day one usually an architectural trap?",
        },
        options: [
          { bn: "নেটওয়ার্ক ব্যর্থতা, ডিস্ট্রিবিউটেড ডিবাগিং ও ডিপ্লয়মেন্ট জটিলতা টিমের গতি থামিয়ে দেয়—Modular Monolith দিয়ে শুরু করা ভালো", en: "Network failures, distributed debugging, and deployment overhead stall a small team—a Modular Monolith fits far better" },
          { bn: "মাইক্রোসার্ভিসে HTTP কাজ করে না", en: "Microservices cannot use HTTP" },
          { bn: "মাইক্রোসার্ভিসে SQL ব্যবহার নিষিদ্ধ", en: "Microservices cannot use SQL databases" },
          { bn: "৬ জন ডেভেলপার Git ব্যবহার করতে পারে না", en: "Small teams cannot use version control" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "সঠিক ডোমেইন বাউন্ডারি চেনার আগেই সার্ভিস ভাগ করলে Distributed Monolith তৈরি হয় এবং অপারেশনাল খরচ বহুগুণ বেড়ে যায়।",
          en: "Splitting before domain boundaries stabilize creates a distributed monolith with heavy operational tax. Start modular, extract when needed.",
        },
      },
      {
        id: "arch-q4",
        question: {
          bn: "DDD-তে **Aggregate Root** (যেমন `Order`)-এর প্রধান দায়িত্ব কী?",
          en: "In Domain-Driven Design, what is the primary job of an **Aggregate Root** (such as `Order`)?",
        },
        options: [
          { bn: "HTML টেমপ্লেট রেন্ডার করা", en: "Rendering HTML templates" },
          { bn: "সব স্টেট পরিবর্তনের একমাত্র প্রবেশদ্বার হিসেবে বিজনেস ইনভ্যারিয়েন্ট (business invariants) রক্ষা করা", en: "Acting as the single entry point for mutations to guarantee business invariants stay valid" },
          { bn: "সব প্রপার্টিতে পাবলিক `set;` উন্মুক্ত রাখা", en: "Exposing public setters on every field" },
          { bn: "ডাটাবেস ব্যাকআপ নেওয়া", en: "Running nightly database backups" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "Aggregate Root বাইরের কোডকে সরাসরি চাইল্ড এনটিটি বা ফিল্ড বদলাতে বাধা দেয়, যাতে অর্ডারের মোট মূল্য বা স্টেট কখনো অসঙ্গত না হয়।",
          en: "By funneling all changes through the root, the aggregate enforces consistency boundaries and prevents invalid domain states.",
        },
      },
      {
        id: "arch-q5",
        question: {
          bn: "Billing টিম ও Shipping টিম দুজনেই `Order` নিয়ে কাজ করে। DDD অনুযায়ী সেরা ডিজাইন কোনটি?",
          en: "Both the Billing team and the Shipping team work with orders. What is the cleanest DDD design?",
        },
        options: [
          { bn: "দুটো টিমের জন্য একটিই ৬০-কলামের `Orders` টেবিল ও একই `Order` ক্লাস", en: "One shared 60-column `Orders` table and single `Order` class for both teams" },
          { bn: "আলাদা Bounded Context (`Billing.Invoice` ও `Shipping.Shipment`) যারা `OrderId` ও ছোট ডোমেইন ইভেন্টে যোগাযোগ করে", en: "Separate Bounded Contexts (`Billing.Invoice` & `Shipping.Shipment`) communicating via `OrderId` and slim events" },
          { bn: "Shipping টিম Billing-এর প্রাইভেট ফিল্ড রিফ্লেকশন দিয়ে পড়বে", en: "Shipping reads Billing's private fields via reflection" },
          { bn: "দুটি টিম একসাথে ডাটাবেস ছাড়াই চলবে", en: "Neither team persists any data" },
        ],
        correctIndex: 1,
        explanation: {
          bn: "প্রতিটি Bounded Context নিজের প্রয়োজনীয় অ্যাট্রিবিউট ও নিয়ম আলাদা রাখলে এক টিমের পরিবর্তনে অন্য টিম ভেঙে পড়ে না।",
          en: "Separate Bounded Contexts let each team evolve its own model and schema independently while coordinating through clean contracts.",
        },
      },
    ],
  },

  // =========================================================================
  // 4. System Thinking & Engineering Trade-offs
  // =========================================================================
  "system-thinking-tradeoffs": {
    primer: {
      title: {
        bn: "System Thinking ও Trade-offs-এর ৫টি মূল শব্দ",
        en: "5 Terms That Unlock System Thinking & Trade-Off Analysis",
      },
      intro: {
        bn: "একটি ফাংশন নিখুঁত হলেও পুরো সিস্টেম ভেঙে পড়তে পারে। ডিস্ট্রিবিউটেড সিস্টেমের আচরণ ও দীর্ঘমেয়াদি খরচ বুঝতে এই ৫টি আইন মাথায় গেঁথে নাও।",
        en: "Individually correct functions can still trigger global outages. Internalize these five laws to reason about load, consistency, and long-term cost.",
      },
      terms: [
        {
          term: "Reinforcing vs Balancing Loop",
          meaning: {
            bn: "**Reinforcing Loop** সমস্যা বাড়িয়ে বিস্ফোরণ ঘটায় (যেমন retry storm); **Balancing Loop** সিস্টেমকে স্থিতিশীল করে (rate limiter, circuit breaker, backoff)।",
            en: "A **Reinforcing Loop** amplifies shocks into outages (retry storms); a **Balancing Loop** dampens shocks back to stability (rate limiting, circuit breakers).",
          },
        },
        {
          term: "Little's Law (L = lambda * W)",
          meaning: {
            bn: "স্থিতিশীল সিস্টেমে গড় কনকারেন্সি/কিউ দৈর্ঘ্য `L` = আগমনের হার `lambda` × গড় সময় `W`। `W` দ্বিগুণ হলে কিউ `L`-ও দ্বিগুণ হয়ে RAM ভরতে থাকে!",
            en: "In steady state, average work-in-progress `L` equals arrival rate `lambda` times average latency `W`. Doubling latency doubles concurrency and memory pressure!",
          },
        },
        {
          term: "Backpressure & Load Shedding",
          meaning: {
            bn: "কিউয়ের সর্বোচ্চ সীমা (bounded queue) পূর্ণ হলে নতুন কাজ নিতে অস্বীকার করা (`429`/`503`)—যাতে সার্ভার OOM ক্র্যাশ না করে এবং চালু ইউজাররা দ্রুত সেবা পায়।",
            en: "Applying bounded queues and rejecting excess work early (`429`/`503`) so servers avoid OOM crashes and stay fast for admitted requests.",
          },
        },
        {
          term: "CAP & PACELC",
          meaning: {
            bn: "নেটওয়ার্ক পার্টিশন (`P`) হলে **Consistency (`C`)** বনাম **Availability (`A`)**; আর স্বাভাবিক সময়ে (`E`, Else) **Latency (`L`)** বনাম **Consistency (`C`)** বেছে নিতে হয়।",
            en: "Under Partition (`P`), trade **Consistency (`C`)** vs **Availability (`A`)**; Else (`E`, normal operation), trade **Latency (`L`)** vs **Consistency (`C`)**.",
          },
        },
        {
          term: "Essential vs Accidental Complexity",
          meaning: {
            bn: "ব্যবসার আসল কঠিন নিয়ম হলো *Essential Complexity*; আর অপ্রয়োজনীয় লেয়ার, ম্যাজিক ফ্রেমওয়ার্ক বা ওভার-ইঞ্জিনিয়ারিং হলো *Accidental Complexity* যা টিমের গতি মেরে ফেলে।",
            en: "*Essential complexity* comes from the real business problem; *accidental complexity* comes from needless layers, clever abstractions, and premature tooling.",
          },
        },
      ],
    },

    naiveExample: {
      heading: {
        bn: "অ্যান্টি-প্যাটার্ন: আনবাউন্ডেড কিউ + জিটরবিহীন ইমিডিয়েট রিট্রাই (Cascading Outage!)",
        en: "Anti-Pattern: Unbounded Queue + Immediate Retries (Cascading Failure)",
      },
      intro: {
        bn: "ডাউনস্ট্রিম পেমেন্ট API সাময়িকভাবে ধীর হয়ে গেলে এই নির্দোষ দেখতে রিট্রাই ও আনবাউন্ডেড কিউ কীভাবে পুরো সিস্টেমকে OOM ক্র্যাশে নিয়ে যায় দেখো।",
        en: "Watch how an innocent-looking immediate retry loop combined with an unbounded queue turns a brief downstream hiccup into a full cascading outage.",
      },
      lang: "csharp",
      code: `using System;
using System.Collections.Concurrent;
using System.Threading.Tasks;

// DANGER 1: Unbounded queue grows forever when producer > consumer -> OOM!
var jobs = new ConcurrentQueue<string>();

// DANGER 2: Immediate 4x retry storm hammers an already struggling dependency!
async Task<string> CallPaymentNaiveAsync(Func<Task<string>> downstream)
{
    for (int attempt = 1; attempt <= 4; attempt++)
    {
        try { return await downstream(); }
        catch (TimeoutException)
        {
            if (attempt == 4) throw;
            // ZERO delay, ZERO jitter, ZERO circuit breaker!
        }
    }
    throw new Exception("Unreachable");
}`,
      output: `Incident timeline under 500 req/s when Payment DB slows from 50ms -> 2000ms:
t=0s:  Little's Law L = 500 * 2.0s = 1,000 in-flight requests
t=5s:  Immediate 4x retries amplify load -> 2,000 req/s (Reinforcing Loop!)
t=15s: Unbounded ConcurrentQueue hits 450,000 buffered jobs -> OutOfMemoryException!`,
      whyItFailed: [
        {
          bn: "**Retry Storm (Reinforcing Loop)**: প্রতিটি টাইমআউটে সাথে সাথে ৩টি অতিরিক্ত রিকোয়েস্ট পাঠিয়ে ডাউনস্ট্রিম লোড ৪× করে দেওয়া হয়েছে।",
          en: "**Retry Storm (Reinforcing Loop)**: firing 3 immediate retries per timeout multiplies load 4× on an already saturated dependency.",
        },
        {
          bn: "**Unbounded Queue**: কোনো ধারণক্ষমতার সীমা না থাকায় কিউয়ের ল্যাটেন্সি মিনিট ছাড়িয়ে যায় এবং শেষে RAM শেষ হয়ে প্রসেস মরে যায়।",
          en: "**Unbounded Queue**: without a capacity bound or load shedding, memory grows without limit until the OOM killer terminates the service.",
        },
      ],
    },

    microSteps: [
      {
        stepTitle: {
          bn: "ধাপ ১: Little's Law (`L = lambda * W`) দিয়ে ক্যাপাসিটি হিসাব করো",
          en: "Step 1: Compute Required Concurrency & Queue Depth With Little's Law",
        },
        explain: {
          bn: "তোমার API যদি `200 req/s` (`lambda`) পায় এবং গড় ল্যাটেন্সি `0.05s` (`W`) হয়, তবে মাত্র `10` কনকারেন্ট স্লট লাগে। কিন্তু ল্যাটেন্সি বেড়ে `2.0s` হলে স্লট লাগে **৪০০টি**—এখানেই থ্রেড/কানেকশন পুল শেষ হয়ে যায়!",
          en: "At `lambda = 200 req/s` and `W = 0.05s`, you only need `L = 10` concurrent slots. When `W` degrades to `2.0s`, Little's Law demands **400** slots—exhausting DB pools unless you bound concurrency!",
        },
        lang: "c",
        code: `#include <stdio.h>

int main(void) {
    double arrival_rps = 200.0; // lambda (requests per second)
    double healthy_w   = 0.05;  // 50 ms
    double degraded_w  = 2.00;  // 2000 ms (DB slowdown)

    printf("Healthy:  L = %.0f * %.2fs = %.0f concurrent requests\\n",
           arrival_rps, healthy_w, arrival_rps * healthy_w);
    printf("Degraded: L = %.0f * %.2fs = %.0f concurrent requests (40x spike!)\\n",
           arrival_rps, degraded_w, arrival_rps * degraded_w);
    return 0;
}`,
        output: `Healthy:  L = 200 * 0.05s = 10 concurrent requests
Degraded: L = 200 * 2.00s = 400 concurrent requests (40x spike!)`,
        breakdown: [
          {
            bn: "ডেটাবেস কানেকশন পুল যদি `100` হয়, তবে `L = 400` হলে বাকি ৩০০ রিকোয়েস্ট কিউয়ে জমে আরও `W` বাড়াবে (positive feedback loop)।",
            en: "If your DB pool holds 100 connections, `L = 400` forces 300 requests to wait, further inflating `W` in a runaway loop.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ২: Bounded Queue + Load Shedding দিয়ে OOM ঠেকাও",
          en: "Step 2: Enforce Bounded Queues & Fast Load Shedding (`503`)",
        },
        explain: {
          bn: "কিউয়ের সর্বোচ্চ সীমা (যেমন `max_cap = 100`) বেঁধে দাও। পূর্ণ হলে নতুন রিকোয়েস্ট দ্রুত `503 Service Unavailable` ফিরিয়ে দাও—যাতে ভেতরের ১০০ জন দ্রুত সার্ভিস পায়।",
          en: "Cap in-flight work with a bounded queue (`max_cap = 100`). When full, shed new arrivals immediately with `503` so admitted users still get fast responses.",
        },
        lang: "csharp",
        code: `using System;
using System.Threading.Channels;

var channel = Channel.CreateBounded<string>(new BoundedChannelOptions(capacity: 2)
{
    FullMode = BoundedChannelFullMode.DropWrite // Fail fast (load shedding!)
});

for (int i = 1; i <= 4; i++)
{
    bool accepted = channel.Writer.TryWrite($"req-{i}");
    Console.WriteLine(accepted
        ? $"req-{i}: 202 Accepted"
        : $"req-{i}: 503 Load Shed (queue full, RAM safe!)");
}`,
        output: `req-1: 202 Accepted
req-2: 202 Accepted
req-3: 503 Load Shed (queue full, RAM safe!)
req-4: 503 Load Shed (queue full, RAM safe!)`,
        breakdown: [
          {
            bn: "দ্রুত `503` দেওয়া মানে সিস্টেমকে বাঁচানো; ২০ সেকেন্ড ঝুলিয়ে রেখে টাইমআউট দিলে ক্লায়েন্ট আরও রিট্রাই পাঠায়।",
            en: "Fast `503` load shedding protects core memory and prevents clients from waiting 20s only to time out and retry.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ৩: Balancing Feedback Loop — Circuit Breaker + Backoff with Jitter",
          en: "Step 3: Add a Balancing Loop (Circuit Breaker + Exponential Backoff & Jitter)",
        },
        explain: {
          bn: "টানা ব্যর্থতা সীমা ছাড়ালে Circuit Breaker খোলে (`Open`) এবং ডাউনস্ট্রিমকে শ্বাস নেওয়ার সময় দেয়; আর রিট্রাইতে জিটর যোগ করলে থাণ্ডারিং হার্ড হয় না।",
          en: "Opening a circuit breaker after consecutive failures gives a struggling dependency breathing room to recover instead of hammering it continuously.",
        },
        lang: "rust",
        code: `#[derive(Debug, PartialEq)]
enum State { Closed, Open }

struct CircuitBreaker {
    state: State,
    failures: u32,
    threshold: u32,
}

impl CircuitBreaker {
    fn record_failure(&mut self) {
        self.failures += 1;
        if self.failures >= self.threshold {
            self.state = State::Open; // Balancing loop stops retry storm!
        }
    }
    fn allow_request(&self) -> bool { self.state == State::Closed }
}

fn main() {
    let mut cb = CircuitBreaker { state: State::Closed, failures: 0, threshold: 3 };
    for i in 1..=4 {
        if cb.allow_request() {
            cb.record_failure();
            println!("Call #{}: failed -> breaker={:?}", i, cb.state);
        } else {
            println!("Call #{}: fast-rejected (Circuit Open!)", i);
        }
    }
}`,
        output: `Call #1: failed -> breaker=Closed
Call #2: failed -> breaker=Closed
Call #3: failed -> breaker=Open
Call #4: fast-rejected (Circuit Open!)`,
        breakdown: [
          {
            bn: "নির্দিষ্ট কুলডাউন শেষে ব্রেকার `Half-Open` হয়ে মাত্র ১টি প্রোব রিকোয়েস্ট পাঠায়; সফল হলে আবার `Closed` হয়।",
            en: "After a cooldown window, a real breaker transitions to `Half-Open`, lets one probe through, and closes again once healthy.",
          },
        ],
      },
      {
        stepTitle: {
          bn: "ধাপ ৪: CAP / PACELC ও Simplicity Trade-off সিদ্ধান্ত রেকর্ড করো (ADR)",
          en: "Step 4: Apply PACELC & Simplicity Equations via Explicit Decisions",
        },
        explain: {
          bn: "পেমেন্ট লেজারের জন্য `PC/EC` (Strong Consistency—একটু বেশি ল্যাটেন্সি মেনে নেওয়া), আর সোশ্যাল লাইক কাউন্টারের জন্য `PA/EL` (Low Latency + High Availability)। প্রতিটির ট্রেড-অফ ১ পাতার ADR-এ লিখে রাখো।",
          en: "Pick `PC/EC` (strong consistency) for money ledgers and `PA/EL` (low latency/high availability) for social counters—documenting both gains and sacrifices in a 1-page ADR.",
        },
        lang: "csharp",
        code: `// Explicit engineering trade-off matrix for two workloads:
// 1. Bank Ledger Transfer  -> PACELC: PC/EC (Quorum write, ~15ms, zero double-spend)
// 2. Product View Counter  -> PACELC: PA/EL (Local cache/async flush, ~1ms, eventual)
//
// Maintenance Cost Rule:
// Total_Cost = Build_Cost (10%) + 5_Year_Maintenance_Cost (90%)
// Keep accidental complexity near zero unless scale proves you need it!
Console.WriteLine("Ledger: PC/EC | Counter: PA/EL | Default: Simplest viable design");`,
        output: `Ledger: PC/EC | Counter: PA/EL | Default: Simplest viable design`,
        breakdown: [
          {
            bn: "একটি সিস্টেমে সব সার্ভিসকে একই কনসিস্টেন্সি লেভেলে চালাতে হয় না—ডাটা ক্রিটিক্যালিটি অনুযায়ী আলাদা নীতি নাও।",
            en: "Different subsystems within one product can—and should—choose different PACELC profiles based on business risk.",
          },
        ],
      },
    ],

    symbolWarning: {
      title: {
        bn: "সতর্কতা: সিস্টেম ডিজাইনের ৪টি বিভ্রান্তিকর টার্ম",
        en: "Watch Out: 4 Misunderstood System Design Terms",
      },
      items: [
        {
          symbol: "CAP (C vs A during P)",
          context: { bn: "নেটওয়ার্ক পার্টিশন অনিবার্য", en: "Partitions are not optional" },
          meaning: {
            bn: "বাস্তব নেটওয়ার্কে পার্টিশন (`P`) বাদ দেওয়া যায় না ('CA' ডিস্ট্রিবিউটেড ডাটাবেস অসম্ভব); তাই পছন্দটা সবসময় `CP` বনাম `AP`।",
            en: "Real networks always partition eventually, so you cannot 'skip P'—the real choice during a partition is `CP` vs `AP`.",
          },
        },
        {
          symbol: "PACELC (Else: L vs C)",
          context: { bn: "৯৯.৯% স্বাভাবিক সময়", en: "Normal non-partitioned operation" },
          meaning: {
            bn: "নেটওয়ার্ক ঠিক থাকলেও (`E`) ক্রস-রিজিয়ন কনসেনসাস (`C`) করলে ল্যাটেন্সি (`L`) বাড়ে—এটাই প্রতিদিনকার আসল ট্রেড-অফ!",
            en: "Even with zero partition (`E`), synchronous multi-region replication (`C`) adds round-trip latency (`L`) on every write.",
          },
        },
        {
          symbol: "Retry Without Idempotency",
          context: { bn: "পেমেন্ট বা রাইট রিট্রাই", en: "Retrying non-idempotent writes" },
          meaning: {
            bn: "আইডেম্পোটেন্সি কী ছাড়া পেমেন্ট রিট্রাই করলে টাইমআউট হওয়া রিকোয়েস্ট দুবার চার্জ কেটে নিতে পারে!",
            en: "Retrying a timed-out `POST /charge` without an idempotency key can double-charge the customer!",
          },
        },
        {
          symbol: "Throughput vs Latency",
          context: { bn: "ব্যাচিং বনাম ইন্টারেক্টিভ স্পিড", en: "Batching trade-off" },
          meaning: {
            bn: "বড় ব্যাচ থ্রুপুট (req/sec) বাড়ায় ঠিকই, কিন্তু প্রতিটি রিকোয়েস্টকে ব্যাচ পূর্ণ হওয়ার জন্য অপেক্ষা করতে হয়—তাই ল্যাটেন্সি (ms) বাড়ে।",
            en: "Batching boosts throughput (items/sec) at the expense of higher individual request latency while waiting for the batch to fill.",
          },
        },
      ],
    },

    expressionInspector: [
      {
        expr: "L = lambda * W",
        type: "Little's Law",
        value: "WIP = Rate * Latency",
        explanation: {
          bn: "সিস্টেমে মোট সক্রিয় রিকোয়েস্টের সংখ্যা সবসময় আগমনের হার এবং গড় প্রসেসিং সময়ের গুণফল।",
          en: "Average concurrent requests in-flight always equals arrival rate multiplied by average processing latency.",
        },
      },
      {
        expr: "429 / 503",
        type: "HTTP Backpressure",
        value: "Shed load early",
        explanation: {
          bn: "সার্ভার ওভারলোড হলে ক্লায়েন্টকে স্পষ্ট সিগন্যাল দিয়ে লোড কমানো (OOM ক্র্যাশ এড়ানো)।",
          en: "Explicit overload signals telling callers to slow down before the server exhausts memory or threads.",
        },
      },
      {
        expr: "PA/EL vs PC/EC",
        type: "PACELC Profile",
        value: "Latency vs Consistency",
        explanation: {
          bn: "`PA/EL` (যেমন Cassandra/Dynamo ডিফল্ট) গতি ও অ্যাভেইলেবিলিটিকে অগ্রাধিকার দেয়; `PC/EC` (যেমন Spanner/Raft) স্ট্রং কনসিস্টেন্সিকে।",
          en: "`PA/EL` prioritizes availability and low latency; `PC/EC` prioritizes strong consistency even during normal operation.",
        },
      },
      {
        expr: "Idempotency-Key",
        type: "HTTP Header",
        value: "Safe retry guard",
        explanation: {
          bn: "একই অপারেশন নেটওয়ার্ক রিট্রাইয়ে দুবার এলেও সার্ভার দ্বিতীয়বার চার্জ না করে আগের ফলাফলই ফিরিয়ে দেয়।",
          en: "Allows safe retries by guaranteeing that repeating the same logical mutation executes at most once.",
        },
      },
    ],

    traps: [
      {
        title: {
          bn: "Trap 1 (C#): আনবাউন্ডেড `Channel.CreateUnbounded<T>()` দিয়ে মেমোরি লিক (OOM)",
          en: "Trap 1 (C#): Using `Channel.CreateUnbounded<T>()` Under Traffic Spikes → OOM",
        },
        severity: "crash",
        lang: "csharp",
        incorrectCode: `// Producer writes 10,000 events/sec; slow consumer handles 500/sec!
var ch = Channel.CreateUnbounded<byte[]>(); // NO upper bound!
await ch.Writer.WriteAsync(new byte[4096]); // RAM grows ~40 MB/sec forever`,
        errorOutput: `Fatal error. OutOfMemoryException: Managed heap exhausted (container OOMKilled exit 137)`,
        correctCode: `// Bounded channel caps RAM and applies explicit backpressure!
var ch = Channel.CreateBounded<byte[]>(new BoundedChannelOptions(1000)
{
    FullMode = BoundedChannelFullMode.Wait
});
if (!ch.Writer.TryWrite(payload)) { /* return HTTP 503 Load Shed */ }`,
        explanation: {
          bn: "প্রডিউসার কনজিউমারের চেয়ে দ্রুত হলে আনবাউন্ডেড কিউ নীরবে গিগাবাইট RAM খেয়ে পুরো কন্টেইনার OOMKill করে। সবসময় `CreateBounded` ব্যবহার করো।",
          en: "Whenever producers outpace consumers, an unbounded channel silently buffers gigabytes until Kubernetes OOMKills the pod. Always bound queues.",
        },
      },
      {
        title: {
          bn: "Trap 2 (Rust): জিটর ছাড়া ফিক্সড রিট্রাই → Thundering Herd",
          en: "Trap 2 (Rust): Fixed Backoff Without Jitter → Synchronized Thundering Herd",
        },
        severity: "perf",
        lang: "rust",
        incorrectCode: `// All 10,000 clients that failed at t=0 retry at EXACTLY t=1000ms, 2000ms, 4000ms!
fn bad_backoff_ms(attempt: u32) -> u64 {
    1000u64 << attempt.min(5) // Identical delay for every client!
}`,
        errorOutput: `t=1.00s: 10,000 simultaneous requests hit recovering DB -> instant relapse outage!`,
        correctCode: `// Full/equal jitter smears 10,000 clients smoothly across the window!
fn good_backoff_ms(attempt: u32, rand_0_to_1: f64) -> u64 {
    let cap = (1000u64 << attempt.min(5)).min(30_000);
    ((cap as f64) * (0.5 + 0.5 * rand_0_to_1)) as u64
}`,
        explanation: {
          bn: "সব ক্লায়েন্ট একসাথে ফেইল করলে জিটরবিহীন ফিক্সড ব্যাকঅফ তাদের সবাইকে ঠিক একই মিলিসেকেন্ডে আবার সার্ভারে আছড়ে ফেলে। র‍্যান্ডম জিটর সেই ঢেউ ভেঙে দেয়।",
          en: "Without jitter, clients that fail together stay phase-locked and slam the recovering server in synchronized spikes. Jitter desynchronizes load.",
        },
      },
      {
        title: {
          bn: "Trap 3 (C): টাইমআউট ছাড়া ব্লকিং সকেট কল → থ্রেড-পুল স্টারভেশন",
          en: "Trap 3 (C): Blocking Network I/O With Zero Timeout → Cascading Thread Exhaustion",
        },
        severity: "crash",
        lang: "c",
        incorrectCode: `// DANGER: If peer drops packets silently (blackhole), recv() hangs FOREVER!
ssize_t read_upstream_bad(int sockfd, char *buf, size_t len) {
    return recv(sockfd, buf, len, 0); // Infinite wait ties up worker thread!
}`,
        errorOutput: `All 256 worker threads stuck in recv() -> 0 req/s served (total deadlock appearance!)`,
        correctCode: `// Always bound every outbound socket with explicit SO_RCVTIMEO / deadline!
#include <sys/time.h>
int set_socket_timeout(int sockfd, int sec) {
    struct timeval tv = { .tv_sec = sec, .tv_usec = 0 };
    return setsockopt(sockfd, SOL_SOCKET, SO_RCVTIMEO, &tv, sizeof(tv));
}`,
        explanation: {
          bn: "টাইমআউট না থাকলে Little's Law-এর `W` অসীম হয়ে যায়—ফলে অল্প সময়েই সব ওয়ার্কার থ্রেড আটকে গিয়ে সুস্থ এন্ডপয়েন্টগুলোও বন্ধ হয়ে যায়!",
          en: "Without a strict timeout, `W` approaches infinity in Little's Law—starving every worker thread and cascading a single dead peer into a full outage.",
        },
      },
    ],

    advancedDive: {
      heading: {
        bn: "Tail Latency Amplification, Bulkheads ও Simplicity-র অর্থনীতি",
        en: "Tail Latency Amplification, Bulkheads & The Economics of Simplicity",
      },
      intro: {
        bn: "সিনিয়র সিস্টেম আর্কিটেক্টরা কেবল গড় ল্যাটেন্সি (`avg`) দেখেন না—তারা `P99` টেইল ল্যাটেন্সি, ফেলিওর আইসোলেশন এবং ৫ বছরের মেইনটেন্যান্স খরচ হিসাব করেন।",
        en: "Senior architects look past averages—designing for P99 tail latency, bulkhead isolation, and 5-year maintenance cost.",
      },
      blocks: [
        {
          title: {
            bn: "১. ফ্যান-আউট টেইল ল্যাটেন্সি (`1 - 0.99^N`)",
            en: "1. Fan-Out Tail Latency Amplification (`1 - 0.99^N`)",
          },
          body: {
            bn: "একটি হোমপেজ রেন্ডার করতে যদি ২০টি মাইক্রোসার্ভিসে প্যারালাল কল করতে হয় এবং প্রতিটির P99 ধীর হওয়ার সম্ভাবনা ১% হয়, তবে ইউজারের ধীর রেসপন্স পাওয়ার সম্ভাবনা `1 - 0.99^20 ≈ 18.2%`—অর্থাৎ প্রতি ৫ জনে ১ জন! এজন্যই অপ্রয়োজনীয় ডিস্ট্রিবিউটেড হপ কমানো জরুরি।",
            en: "If one page fans out to 20 microservices each with a 1% slow tail, the chance the user waits on at least one slow call is `1 - 0.99^20 ≈ 18.2%`! Minimizing unnecessary network hops dramatically improves P99.",
          },
        },
        {
          title: {
            bn: "২. Bulkhead Pattern (জাহাজের ওয়াটারটাইট কম্পার্টমেন্ট)",
            en: "2. Bulkhead Pattern (Isolating Resource Pools)",
          },
          body: {
            bn: "ধীর রিপোর্ট জেনারেটর আর ক্রিটিক্যাল চেকআউট API-কে কখনো একই থ্রেড/কানেকশন পুলে রেখো না। আলাদা সীমিত সেমাফোর (`SemaphoreSlim` / আলাদা পুল) দিলে রিপোর্ট স্লো হলেও চেকআউট ১০০% দ্রুত চলবে।",
            en: "Never share one unbounded pool between slow reporting jobs and critical checkout APIs. Separate bounded semaphores/pools isolate slow failures so checkout stays unaffected.",
          },
          lang: "csharp",
          code: `// Dedicated bulkhead: slow reports can use at most 4 concurrent slots
private static readonly SemaphoreSlim ReportBulkhead = new(initialCount: 4, maxCount: 4);

if (!await ReportBulkhead.WaitAsync(TimeSpan.FromMilliseconds(50), ct))
    return Results.StatusCode(503); // Checkout pool remains 100% untouched!`,
        },
      ],
      checklist: [
        {
          bn: "প্রতিটি নেটওয়ার্ক কল ও ডাটাবেস কুয়েরিতে স্পষ্ট `Timeout` / `CancellationToken` দাও।",
          en: "Attach explicit timeouts (`CancellationToken` / socket deadlines) to every outbound network or DB call.",
        },
        {
          bn: "সব ইন-মেমোরি কিউ বাউন্ডেড (`CreateBounded`) রাখো এবং পূর্ণ হলে দ্রুত `429`/`503` ফেরত দাও।",
          en: "Make every queue bounded and shed excess load early with `429`/`503` instead of risking OOM.",
        },
        {
          bn: "রিট্রাইতে সবসময় Exponential Backoff + Jitter + Idempotency Key + Circuit Breaker যুক্ত করো।",
          en: "Pair retries with exponential backoff, random jitter, idempotency keys, and a circuit breaker.",
        },
        {
          bn: "নতুন কোনো লেয়ার বা সার্ভিস যোগ করার আগে প্রশ্ন করো: এটি কি আসল Essential সমস্যা সমাধান করছে, নাকি Accidental Complexity বাড়াচ্ছে?",
          en: "Before adding any abstraction or service, verify it solves essential complexity rather than adding accidental maintenance tax.",
        },
      ],
    },

    practicePrompt: {
      title: {
        bn: "মিনি চ্যালেঞ্জ: Little's Law দিয়ে সর্বোচ্চ নিরাপদ কিউ ক্যাপাসিটি নির্ণয় ও কোড লেখো",
        en: "Mini Challenge: Implement a Concurrency Gate Using Little's Law",
      },
      prompt: {
        bn: "তোমার পেমেন্ট সার্ভিস সর্বোচ্চ `lambda = 100 req/s` এবং সর্বোচ্চ গ্রহণযোগ্য ল্যাটেন্সি `W = 0.2s` সমর্থন করে। Little's Law অনুযায়ী সর্বোচ্চ কতটি কনকারেন্ট রিকোয়েস্ট (`L`) অনুমোদন করা নিরাপদ? একটি ফাংশন লেখো যা সেই সীমা পার হলে সাথে সাথে `false` (503 load shed) ফিরিয়ে দেবে।",
        en: "Your payment service supports `lambda = 100 req/s` at target `W = 0.2s`. Compute the safe concurrency limit `L` via Little's Law and implement a non-blocking concurrency gate that immediately sheds excess requests.",
      },
      hint: {
        bn: "`L = 100 * 0.2 = 20`। `Interlocked.Increment`/`Decrement` বা `SemaphoreSlim(20, 20)`-এ `Wait(0)` দিয়ে নন-ব্লকিং গেট তৈরি করো।",
        en: "`L = 100 * 0.2 = 20`. Use `SemaphoreSlim(20, 20)` with `Wait(0)` (and `Release()` in `finally`) for an instant non-blocking load-shedding gate.",
      },
      lang: "csharp",
      sampleSolution: `using System;
using System.Threading;
using System.Threading.Tasks;

public sealed class ConcurrencyGate
{
    // Little's Law: L = 100 req/s * 0.2s = 20 concurrent slots
    private readonly SemaphoreSlim _slots = new(20, 20);

    public async Task<bool> TryExecuteAsync(Func<Task> work)
    {
        if (!_slots.Wait(0))
            return false; // Shed load immediately (HTTP 503)
        try
        {
            await work();
            return true;
        }
        finally
        {
            _slots.Release();
        }
    }
}`,
    },

    nextBridge: {
      text: {
        bn: "অভিনন্দন! Big-O ও Graphs থেকে শুরু করে SOLID, DDD এবং System Thinking—পুরো আর্কিটেকচার যাত্রা শেষ করলে! **এবার চাইলে একদম নিচের স্তরে ফিরে গিয়ে বাইট ও RAM অ্যাড্রেস থেকে পুরো কম্পিউটার কীভাবে চলে তা আবার ঝালিয়ে নাও!**",
        en: "Congratulations—you have completed the arc from Big-O and Graphs through SOLID, DDD, and System Thinking! **Revisit Bytes & Memory Addresses anytime to reconnect high-level architecture all the way down to raw hardware.**",
      },
      nextSlug: "bytes-and-addresses",
      nextTitle: { bn: "Bytes ও Memory Addresses", en: "Bytes & Memory Addresses" },
    },

    extraTradeoffs: [
      {
        label: { bn: "Backpressure Primitive", en: "Bounded Backpressure" },
        c: { bn: "ফিক্সড সাইজ রিং বাফার + `EAGAIN` রিটার্ন", en: "Fixed ring buffer returning `EAGAIN` when full" },
        rust: { bn: "`tokio::sync::mpsc::channel(cap)` / `Semaphore`", en: "Bounded `tokio::sync::mpsc::channel(cap)`" },
        csharp: { bn: "`Channel.CreateBounded<T>` + `SemaphoreSlim`", en: "`Channel.CreateBounded<T>` + `SemaphoreSlim`" },
      },
      {
        label: { bn: "Resilience Ecosystem", en: "Retry / Circuit Breaker" },
        c: { bn: "কাস্টম স্টেট মেশিন + `SO_RCVTIMEO`", en: "Explicit state machine + socket timeouts" },
        rust: { bn: "`tower` middleware (`Timeout`, `ConcurrencyLimit`)", en: "`tower` layers (`Timeout`, `ConcurrencyLimit`)" },
        csharp: { bn: "`Microsoft.Extensions.Resilience` / Polly v8", en: "`Microsoft.Extensions.Resilience` / Polly v8" },
      },
      {
        label: { bn: "Simplicity vs Control", en: "Complexity Trade-Off" },
        c: { bn: "ন্যূনতম অ্যাবস্ট্রাকশন, ম্যানুয়াল এরর হ্যান্ডলিং", en: "Minimal abstraction, explicit failure handling" },
        rust: { bn: "`Result<T, E>` প্রতিটি ব্যর্থতা স্পষ্ট করে", en: "`Result<T, E>` makes every failure mode explicit" },
        csharp: { bn: "সিম্পল Modular Monolith + বিল্ট-ইন অবজারভেবিলিটি", en: "Clean Modular Monolith + built-in OpenTelemetry" },
      },
    ],

    extraQuiz: [
      {
        id: "st-q3",
        question: {
          bn: "Little's Law (`L = lambda * W`) অনুযায়ী একটি API-তে `300 req/s` ট্রাফিক এলে এবং গড় রেসপন্স সময় `0.5s` হলে সিস্টেমে গড়ে কতটি রিকোয়েস্ট একসাথে চালু (in-flight) থাকে?",
          en: "By Little's Law (`L = lambda * W`), if an API receives `300 req/s` and average latency is `0.5s`, how many requests are concurrently in-flight on average?",
        },
        options: [
          { bn: "150টি রিকোয়েস্ট", en: "150 requests" },
          { bn: "600টি রিকোয়েস্ট", en: "600 requests" },
          { bn: "300টি রিকোয়েস্ট", en: "300 requests" },
          { bn: "15টি রিকোয়েস্ট", en: "15 requests" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "`L = 300 * 0.5 = 150`। ল্যাটেন্সি যদি ২ সেকেন্ডে ওঠে, তাহলে একই ট্রাফিকে `L` বেড়ে ৬০০ হয়ে যাবে!",
          en: "`L = 300 * 0.5 = 150` concurrent requests. If latency rises to 2s, concurrency surges to 600!",
        },
      },
      {
        id: "st-q4",
        question: {
          bn: "PACELC থিওরেমে `ELC` অংশটি কী নির্দেশ করে?",
          en: "In the PACELC theorem, what does the `ELC` half describe?",
        },
        options: [
          { bn: "নেটওয়ার্ক পার্টিশন না থাকলেও (`Else`) সিস্টেমকে **Latency (`L`)** ও **Consistency (`C`)**-এর মধ্যে ট্রেড-অফ করতে হয়", en: "Even when there is NO partition (`Else`), a distributed system still trades off **Latency (`L`)** vs **Consistency (`C`)**" },
          { bn: "সবসময় ইলাস্টিক লোড ক্যালকুলেশন করতে হয়", en: "Always run elastic load calculation" },
          { bn: "নেটওয়ার্ক ঠিক থাকলে কোনো ট্রেড-অফ থাকে না", en: "There are zero trade-offs when the network is healthy" },
          { bn: "শুধু সিঙ্গেল-নোড SQLite-এ প্রযোজ্য", en: "Applies only to single-node SQLite" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "স্বাভাবিক সময়েও রেপ্লিকাগুলোর সাথে সিঙ্ক্রোনাস কনসিস্টেন্সি নিশ্চিত করতে গেলে নেটওয়ার্ক রাউন্ড-ট্রিপের কারণে ল্যাটেন্সি বাড়ে।",
          en: "Even under healthy networks, enforcing strong consistency across replicas requires extra coordination latency.",
        },
      },
      {
        id: "st-q5",
        question: {
          bn: "একটি আনবাউন্ডেড ব্যাকগ্রাউন্ড কিউ-এর বদলে **Bounded Queue + Load Shedding (`503`)** কেন প্রোডাকশনে অনেক বেশি নিরাপদ?",
          en: "Why is a **Bounded Queue + Load Shedding (`503`)** much safer in production than an unbounded queue?",
        },
        options: [
          { bn: "এটি মেমোরি ব্যবহারে সর্বোচ্চ সীমা দেয় (OOM রোধ করে) এবং গৃহীত রিকোয়েস্টগুলোর ল্যাটেন্সি কম রাখে", en: "It bounds RAM usage (preventing OOM crashes) and keeps latency low for admitted requests" },
          { bn: "এটি সব রিকোয়েস্ট ডিস্কে এনক্রিপ্ট করে", en: "It encrypts every request to disk" },
          { bn: "এটি CPU স্পিড দ্বিগুণ করে", en: "It doubles physical CPU clock speed" },
          { bn: "এতে কোনো ক্লায়েন্টই কখনো এরর পায় না", en: "No client ever receives an error" },
        ],
        correctIndex: 0,
        explanation: {
          bn: "আনবাউন্ডেড কিউ ওভারলোডে মেমোরি ফুল করে পুরো সার্ভার ক্র্যাশ করায় (সবার জন্য ১০০% ডাউনটাইম); বাউন্ডেড কিউ অতিরিক্ত লোড ফিরিয়ে দিয়ে মূল সার্ভিস চালু রাখে।",
          en: "An unbounded queue crashes the whole node via OOM (100% outage), whereas bounded load shedding preserves fast service for healthy capacity.",
        },
      },
    ],
  },
};
