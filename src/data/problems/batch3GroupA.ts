import type { DsaProblem } from "@/types/content";

export const BATCH3_GROUP_A_PROBLEMS: DsaProblem[] = [
  // =========================================================================
  // #55 longest-consecutive-id-run (Arrays & Hashing)
  // =========================================================================
  {
    slug: "longest-consecutive-id-run",
    number: 55,
    patternId: "arrays-hashing",
    difficulty: "Medium",
    rating: 1350,
    title: {
      bn: "দীর্ঘতম ধারাবাহিক আইডি ধারা",
      en: "Longest Consecutive ID Run",
    },
    summary: {
      bn: "অসজ্জিত সংখ্যার অ্যারে থেকে O(n) সময়ে দীর্ঘতম ধারাবাহিক পূর্ণসংখ্যার ধারার দৈর্ঘ্য বের করো।",
      en: "Find the length of the longest consecutive integer sequence in an unsorted array in O(n) time.",
    },
    statement: [
      {
        bn: "একটি অসজ্জিত পূর্ণসংখ্যার অ্যারে `nums` দেওয়া আছে, যেখানে প্রতিটি মান কোনো বিতরণকৃত সিস্টেমে রেকর্ড হওয়া ইভেন্ট আইডি নির্দেশ করে। ডুপ্লিকেট বা ঋণাত্মক আইডিও থাকতে পারে।",
        en: "You are given an unsorted array of integers `nums` representing recorded event IDs in a distributed pipeline. Duplicate and negative IDs may appear.",
      },
      {
        bn: "অ্যারের উপাদানগুলো দিয়ে তৈরি করা যায় এমন **দীর্ঘতম ধারাবাহিক পূর্ণসংখ্যার ধারার** (`x, x + 1, x + 2, ...`) দৈর্ঘ্য রিটার্ন করো। উপাদানগুলো অ্যারেতে পাশাপাশি থাকা জরুরি নয়, তবে সমাধানটি **`O(n)`** সময়ে চলতে হবে।",
        en: "Return the length of the **longest consecutive integer sequence** (`x, x + 1, x + 2, ...`) that can be formed from values present in `nums`. Elements do not need to be adjacent in the array, and your algorithm should run in **`O(n)`** time.",
      },
    ],
    examples: [
      {
        input: "nums = [104, 4, 200, 1, 3, 2]",
        output: "4",
        explanation: {
          bn: "দীর্ঘতম ধারাবাহিক ধারা হলো `[1, 2, 3, 4]`, যার দৈর্ঘ্য `4`।",
          en: "The longest consecutive run is `[1, 2, 3, 4]`, which has length `4`.",
        },
      },
      {
        input: "nums = [0, 3, 7, 2, 5, 8, 4, 6, 0, 1]",
        output: "9",
        explanation: {
          bn: "ডুপ্লিকেট `0` বাদ দিয়ে `0` থেকে `8` পর্যন্ত মোট `9` টি ধারাবাহিক সংখ্যা পাওয়া যায়।",
          en: "Ignoring the duplicate `0`, the numbers `0` through `8` form a consecutive run of length `9`.",
        },
      },
      {
        input: "nums = []",
        output: "0",
        explanation: {
          bn: "খালি অ্যারেতে কোনো সংখ্যা নেই, তাই দৈর্ঘ্য `0`।",
          en: "An empty array contains no elements, so the longest run is `0`.",
        },
      },
    ],
    constraints: [
      "0 <= nums.length <= 10^5",
      "-10^9 <= nums[i] <= 10^9",
    ],
    hints: [
      {
        bn: "সর্ট করলে `O(n log n)` সময়ে কাজটি হয়ে যায়, তবে `O(n)` পেতে হলে সর্ট বাদ দিয়ে হ্যাশ সেটের `O(1)` লুকআপ ব্যবহার করতে হবে।",
        en: "Sorting solves it in `O(n log n)`, so to hit `O(n)` you need a hash set for `O(1)` membership queries.",
      },
      {
        bn: "কোনো সংখ্যা `x` কি একটি ধারার **শুরু**? কেবল তখনই যখন `x - 1` সেটে নেই!",
        en: "When is a number `x` the **start** of a consecutive sequence? Only when `x - 1` is NOT in the set!",
      },
      {
        bn: "মূল `nums`-এর বদলে হ্যাশ সেটের অনন্য উপাদানগুলোর ওপর লুপ চালালে ডুপ্লিকেট মানের কারণে অপ্রয়োজনীয় পুনরাবৃত্তি এড়ানো যায়।",
        en: "Iterate over the deduplicated hash set rather than raw `nums` so duplicate values never trigger redundant scans.",
      },
    ],
    breakdown: [
      {
        bn: "**সমস্যার মূল কাঠামো:** ধারাবাহিকতা মানে প্রতিটি ধাপে মান ঠিক `+1` করে বাড়া। অ্যারের সূচক বা ক্রম এখানে গুরুত্বপূর্ণ নয়—শুধু কোন মানগুলো উপস্থিত আছে তা জানলেই চলে।",
        en: "**Core structure:** Consecutiveness depends solely on value membership (`x`, `x + 1`, `x + 2`, ...), never on original array indices.",
      },
      {
        bn: "**বেসলাইন (Brute Force):** প্রতিটি সংখ্যার জন্য `cur + 1` পুরো অ্যারেতে খুঁজে দেখা। এটি অতিরিক্ত মেমরি নেয় না, কিন্তু প্রতিটি ধাপে লিনিয়ার সার্চ করায় সময় `O(n^3)` হয়ে যায়।",
        en: "**Brute-force baseline:** From each element, repeatedly search the array for `cur + 1`. It uses `O(1)` extra space but runs in `O(n^3)` worst-case time.",
      },
      {
        bn: "**সর্টিং দিয়ে উন্নতি (Better):** কপি অ্যারে সর্ট করে এক পাসে ডুপ্লিকেট এড়িয়ে ধারাবাহিক কাউন্টার বাড়াও। এতে `O(n log n)` সময়ে নির্ভরযোগ্য উত্তর পাওয়া যায়।",
        en: "**Sort + linear pass (Better):** Sort a copy, skip duplicates, and increment a running streak whenever `sorted[i] === sorted[i - 1] + 1` for `O(n log n)` time.",
      },
      {
        bn: "**হ্যাশ সেটে শুরুর বিন্দু শনাক্তকরণ (Optimal):** সব মান একটি `Set`-এ রাখো। কেবল যখন `val - 1` সেটে থাকে না, তখনই সামনে গুনতে শুরু করো। ফলে প্রতিটি সংখ্যা সর্বোচ্চ দুবার পরিদর্শিত হয়—মোট সময় `O(n)`।",
        en: "**Hash-set sequence-start check (Optimal):** Put all numbers in a `Set` and only expand forward from `val` when `val - 1` is absent. Every element is visited at most twice, giving `O(n)` time.",
      },
    ],
    approaches: [
      {
        id: "brute-force",
        label: { bn: "সরাসরি লিনিয়ার সার্চ", en: "Linear Extension Scan" },
        badge: "Brute Force",
        intuition: {
          bn: "অ্যারের প্রতিটি সংখ্যাকে শুরুর বিন্দু ধরে `+1` করে বাড়িয়ে পুরো অ্যারেতে খুঁজে দেখো কত দূর যাওয়া যায়।",
          en: "Treat every number as a potential start and linearly search the array for `cur + 1` until the chain breaks.",
        },
        steps: [
          { bn: "`best = 0` দিয়ে শুরু করো।", en: "Initialize `best = 0`." },
          { bn: "প্রতিটি `nums[i]`-এর জন্য `cur = nums[i]` এবং `streak = 1` নাও।", en: "For each `nums[i]`, set `cur = nums[i]` and `streak = 1`." },
          { bn: "যতক্ষণ `cur + 1` অ্যারেতে পাওয়া যায়, `cur` ও `streak` ১ করে বাড়াও।", en: "While `cur + 1` exists anywhere in `nums`, increment `cur` and `streak`." },
          { bn: "`best = max(best, streak)` আপডেট করো এবং শেষে `best` রিটার্ন করো।", en: "Update `best = max(best, streak)` and return `best`." },
        ],
        timeComplexity: "O(n^3)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "প্রতিটি উপাদানের জন্য সর্বোচ্চ `n` ধাপ সামনে যেতে হতে পারে, এবং প্রতিটি ধাপে পুরো অ্যারেতে `O(n)` সার্চ লাগে।",
          en: "Each of the `n` starts may extend up to `n` steps, and each membership check scans up to `n` items.",
        },
        spaceExplain: {
          bn: "কোনো অতিরিক্ত ডেটা স্ট্রাকচার লাগে না, কেবল কয়েকটি স্কেলার ভেরিয়েবল।",
          en: "Uses only constant scalar variables with zero extra heap allocation.",
        },
        pros: {
          bn: "অত্যন্ত সহজ যুক্তি এবং `O(1)` মেমরি।",
          en: "Dead-simple logic with `O(1)` extra space.",
        },
        cons: {
          bn: "বড় ইনপুটে ঘনকীয় (`O(n^3)`) সময়ে সম্পূর্ণ অকার্যকর।",
          en: "Cubic runtime makes it unusable beyond tiny arrays.",
        },
        code: {
          js: `function longestConsecutiveRun(nums) {
  function contains(arr, target) {
    for (let k = 0; k < arr.length; k++) {
      if (arr[k] === target) return true;
    }
    return false;
  }

  let best = 0;
  for (let i = 0; i < nums.length; i++) {
    let cur = nums[i];
    let streak = 1;
    while (contains(nums, cur + 1)) {
      cur++;
      streak++;
    }
    if (streak > best) best = streak;
  }
  return best;
}`,
          csharp: `public int LongestConsecutiveRun(int[] nums)
{
    static bool Contains(int[] arr, long target)
    {
        for (int k = 0; k < arr.Length; k++)
        {
            if (arr[k] == target) return true;
        }
        return false;
    }

    int best = 0;
    for (int i = 0; i < nums.Length; i++)
    {
        long cur = nums[i];
        int streak = 1;
        while (Contains(nums, cur + 1))
        {
            cur++;
            streak++;
        }
        if (streak > best) best = streak;
    }
    return best;
}`,
          c: `#include <stdbool.h>
#include <stdint.h>

static bool containsVal(const int* nums, int n, int64_t target) {
    for (int k = 0; k < n; k++) {
        if ((int64_t)nums[k] == target) return true;
    }
    return false;
}

int longestConsecutiveRun(const int* nums, int n) {
    int best = 0;
    for (int i = 0; i < n; i++) {
        int64_t cur = nums[i];
        int streak = 1;
        while (containsVal(nums, n, cur + 1)) {
            cur++;
            streak++;
        }
        if (streak > best) best = streak;
    }
    return best;
}`,
          rust: `pub fn longest_consecutive_run(nums: &[i32]) -> i32 {
    let mut best = 0;
    for &start in nums {
        let mut cur = start as i64;
        let mut streak = 1;
        while nums.iter().any(|&v| v as i64 == cur + 1) {
            cur += 1;
            streak += 1;
        }
        if streak > best {
            best = streak;
        }
    }
    best
}`,
        },
      },
      {
        id: "sort-scan",
        label: { bn: "সর্ট ও ধারাবাহিক স্ক্যান", en: "Sort + Streak Scan" },
        badge: "Better",
        intuition: {
          bn: "একটি কপি অ্যারে সর্ট করলে ধারাবাহিক সংখ্যাগুলো পরপর বসে; শুধু ডুপ্লিকেট এড়িয়ে গুনে নিলেই চলে।",
          en: "Sorting a copy aligns consecutive values next to each other; skip duplicates and count adjacent `+1` steps.",
        },
        steps: [
          { bn: "অ্যারে খালি হলে `0` রিটার্ন করো।", en: "If `nums` is empty, return `0`." },
          { bn: "`nums`-এর কপি নিয়ে ছোট থেকে বড় ক্রমে সর্ট করো।", en: "Sort a copy of `nums` in ascending order." },
          { bn: "`streak = 1`, `best = 1` ধরে সূচক `1` থেকে স্ক্যান করো।", en: "Scan from index `1` with `streak = 1` and `best = 1`." },
          { bn: "সমান হলে স্কিপ করো, ঠিক `+1` বেশি হলে `streak++`, নাহলে `streak = 1` রিসেট করো।", en: "Skip equal neighbors, increment `streak` if `diff === 1`, otherwise reset `streak = 1`." },
        ],
        timeComplexity: "O(n log n)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "সর্টিংয়ের খরচ `O(n log n)` এবং পরবর্তী স্ক্যান `O(n)`।",
          en: "Dominated by `O(n log n)` sorting followed by a single `O(n)` pass.",
        },
        spaceExplain: {
          bn: "মূল অ্যারে অক্ষুণ্ণ রাখতে `O(n)` আকারের একটি কপি ব্যবহার করা হয়।",
          en: "Allocates an `O(n)` copy to avoid mutating the caller's input.",
        },
        pros: {
          bn: "ক্যাশ-ফ্রেন্ডলি এবং হ্যাশ টেবিলের ওভারহেড ছাড়াই নিশ্চিত `O(n log n)` সময়।",
          en: "Cache-friendly with deterministic `O(n log n)` worst-case latency.",
        },
        cons: {
          bn: "সমস্যার কাঙ্ক্ষিত `O(n)` রৈখিক সীমা পূরণ করে না।",
          en: "Does not meet the `O(n)` linear-time target.",
        },
        code: {
          js: `function longestConsecutiveRun(nums) {
  if (nums.length === 0) return 0;
  const sorted = nums.slice().sort((a, b) => a - b);
  let best = 1;
  let streak = 1;

  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] === sorted[i - 1]) {
      continue;
    }
    if (sorted[i] === sorted[i - 1] + 1) {
      streak++;
      if (streak > best) best = streak;
    } else {
      streak = 1;
    }
  }
  return best;
}`,
          csharp: `using System;

public int LongestConsecutiveRun(int[] nums)
{
    if (nums.Length == 0) return 0;
    int[] sorted = (int[])nums.Clone();
    Array.Sort(sorted);

    int best = 1;
    int streak = 1;
    for (int i = 1; i < sorted.Length; i++)
    {
        if (sorted[i] == sorted[i - 1]) continue;
        if ((long)sorted[i] == (long)sorted[i - 1] + 1L)
        {
            streak++;
            if (streak > best) best = streak;
        }
        else
        {
            streak = 1;
        }
    }
    return best;
}`,
          c: `#include <stdint.h>
#include <stdlib.h>
#include <string.h>

static int cmpInt(const void* a, const void* b) {
    int x = *(const int*)a;
    int y = *(const int*)b;
    return (x > y) - (x < y);
}

int longestConsecutiveRun(const int* nums, int n) {
    if (n == 0) return 0;
    int* sorted = (int*)malloc((size_t)n * sizeof(int));
    if (!sorted) return 0;
    memcpy(sorted, nums, (size_t)n * sizeof(int));
    qsort(sorted, (size_t)n, sizeof(int), cmpInt);

    int best = 1;
    int streak = 1;
    for (int i = 1; i < n; i++) {
        if (sorted[i] == sorted[i - 1]) continue;
        if ((int64_t)sorted[i] == (int64_t)sorted[i - 1] + 1) {
            streak++;
            if (streak > best) best = streak;
        } else {
            streak = 1;
        }
    }
    free(sorted);
    return best;
}`,
          rust: `pub fn longest_consecutive_run(nums: &[i32]) -> i32 {
    if nums.is_empty() {
        return 0;
    }
    let mut sorted = nums.to_vec();
    sorted.sort_unstable();

    let mut best = 1;
    let mut streak = 1;
    for i in 1..sorted.len() {
        if sorted[i] == sorted[i - 1] {
            continue;
        }
        if sorted[i] as i64 == sorted[i - 1] as i64 + 1 {
            streak += 1;
            if streak > best {
                best = streak;
            }
        } else {
            streak = 1;
        }
    }
    best
}`,
        },
      },
      {
        id: "hashset-sequence-start",
        label: { bn: "হ্যাশ সেট স্টার্ট-চেক", en: "HashSet Sequence-Start Check" },
        badge: "Optimal",
        intuition: {
          bn: "সব সংখ্যা হ্যাশ সেটে রেখে কেবল সেই মানগুলো থেকে সামনে গুনো যাদের পূর্বসূরি (`val - 1`) সেটে নেই—তাহলে প্রতিটি ধারাবাহিক ধারা ঠিক একবারই স্ক্যান হবে।",
          en: "Insert all values into a hash set and only count upward from values whose predecessor (`val - 1`) is absent, ensuring each sequence is scanned exactly once.",
        },
        steps: [
          { bn: "`nums`-এর সব মান একটি হ্যাশ সেট `set`-এ যোগ করো।", en: "Insert every number from `nums` into a hash set `set`." },
          { bn: "`set`-এর প্রতিটি অনন্য মান `val`-এর জন্য দেখো `val - 1` সেটে আছে কি না।", en: "For each unique `val` in `set`, check if `val - 1` exists in `set`." },
          { bn: "`val - 1` থাকলে স্কিপ করো (এটি কোনো ধারার মাঝের অংশ)। না থাকলে `cur = val`, `streak = 1` থেকে `cur + 1` খুঁজতে থাকো।", en: "If `val - 1` is present, skip it; otherwise expand `cur + 1` while present and increment `streak`." },
          { bn: "সর্বোচ্চ `streak` সংরক্ষণ করে রিটার্ন করো।", en: "Track and return the maximum `streak` found." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "হ্যাশ সেট তৈরি করতে `O(n)` এবং ভেতরের `while` লুপ পুরো রান জুড়ে প্রতিটি উপাদানকে সর্বোচ্চ একবারই স্পর্শ করে—মোট `O(n)`।",
          en: "Building the set takes `O(n)`, and across the entire run the inner `while` loop visits each number at most once, totaling `O(n)`.",
        },
        spaceExplain: {
          bn: "সর্বাধিক `n` টি অনন্য উপাদান হ্যাশ সেটে সংরক্ষণ করতে `O(n)` মেমরি লাগে।",
          en: "Stores up to `n` distinct integers in the hash set.",
        },
        pros: {
          bn: "সর্বোত্তম রৈখিক `O(n)` সময় এবং পরিষ্কার, সংক্ষিপ্ত কোড।",
          en: "Optimal `O(n)` average runtime with clean, concise logic.",
        },
        cons: {
          bn: "হ্যাশ টেবিলের জন্য `O(n)` অতিরিক্ত মেমরি প্রয়োজন।",
          en: "Requires `O(n)` additional memory for the hash set.",
        },
        code: {
          js: `function longestConsecutiveRun(nums) {
  const set = new Set(nums);
  let best = 0;

  for (const val of set) {
    if (!set.has(val - 1)) {
      let cur = val;
      let streak = 1;
      while (set.has(cur + 1)) {
        cur++;
        streak++;
      }
      if (streak > best) best = streak;
    }
  }
  return best;
}`,
          csharp: `using System.Collections.Generic;

public int LongestConsecutiveRun(int[] nums)
{
    var set = new HashSet<long>();
    foreach (int v in nums) set.Add(v);

    int best = 0;
    foreach (long val in set)
    {
        if (!set.Contains(val - 1))
        {
            long cur = val;
            int streak = 1;
            while (set.Contains(cur + 1))
            {
                cur++;
                streak++;
            }
            if (streak > best) best = streak;
        }
    }
    return best;
}`,
          c: `#include <stdbool.h>
#include <stdint.h>
#include <stdlib.h>

typedef struct {
    int64_t key;
    unsigned char used;
} HashSlot;

static unsigned int hash64(int64_t key, unsigned int mask) {
    uint64_t x = (uint64_t)key;
    x ^= x >> 33;
    x *= 0xff51afd7ed558ccdULL;
    x ^= x >> 33;
    x *= 0xc4ceb9fe1a85ec53ULL;
    x ^= x >> 33;
    return (unsigned int)(x & mask);
}

static bool setContains(const HashSlot* tbl, unsigned int mask, int64_t key) {
    unsigned int idx = hash64(key, mask);
    while (tbl[idx].used) {
        if (tbl[idx].key == key) return true;
        idx = (idx + 1) & mask;
    }
    return false;
}

static void setInsert(HashSlot* tbl, unsigned int mask, int64_t key) {
    unsigned int idx = hash64(key, mask);
    while (tbl[idx].used) {
        if (tbl[idx].key == key) return;
        idx = (idx + 1) & mask;
    }
    tbl[idx].key = key;
    tbl[idx].used = 1;
}

int longestConsecutiveRun(const int* nums, int n) {
    if (n <= 0) return 0;
    unsigned int cap = 16;
    while (cap < (unsigned int)n * 2U + 8U) cap <<= 1;
    unsigned int mask = cap - 1;
    HashSlot* tbl = (HashSlot*)calloc(cap, sizeof(HashSlot));
    if (!tbl) return 0;

    for (int i = 0; i < n; i++) {
        setInsert(tbl, mask, (int64_t)nums[i]);
    }

    int best = 0;
    for (unsigned int i = 0; i < cap; i++) {
        if (!tbl[i].used) continue;
        int64_t val = tbl[i].key;
        if (!setContains(tbl, mask, val - 1)) {
            int64_t cur = val;
            int streak = 1;
            while (setContains(tbl, mask, cur + 1)) {
                cur++;
                streak++;
            }
            if (streak > best) best = streak;
        }
    }
    free(tbl);
    return best;
}`,
          rust: `use std::collections::HashSet;

pub fn longest_consecutive_run(nums: &[i32]) -> i32 {
    let set: HashSet<i64> = nums.iter().map(|&v| v as i64).collect();
    let mut best = 0;

    for &val in &set {
        if !set.contains(&(val - 1)) {
            let mut cur = val;
            let mut streak = 1;
            while set.contains(&(cur + 1)) {
                cur += 1;
                streak += 1;
            }
            if streak > best {
                best = streak;
            }
        }
    }
    best
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "**HashSet Sequence-Start Check** সমাধানটি `O(n)` সময়ে চলে এবং ডুপ্লিকেট বা ঋণাত্মক মান সহজেই সামলায়। হ্যাশ মেমরি সীমিত হলে ও ইনপুট মিউটেট করা গেলে ইন-প্লেস সর্ট বিকল্প হিসেবে নেওয়া যায়।",
        en: "Use **HashSet Sequence-Start Check** for optimal `O(n)` runtime across arbitrary duplicates and negatives. Only fall back to sorting when heap memory for a hash set is unavailable.",
      },
      rows: [
        {
          label: "Linear Extension Scan",
          time: "O(n^3)",
          space: "O(1)",
          bestWhen: { bn: "শুধুমাত্র ক্ষুদ্র উদাহরণে ধারণা যাচাই", en: "Conceptual baseline on tiny arrays" },
          verdict: { bn: "পরিহারযোগ্য", en: "Avoid in practice" },
        },
        {
          label: "Sort + Streak Scan",
          time: "O(n log n)",
          space: "O(n)",
          bestWhen: { bn: "হ্যাশিং ছাড়া নিশ্চিত সময়সীমা চাইলে", en: "Deterministic runtime without hashing" },
          verdict: { bn: "গ্রহণযোগ্য বিকল্প", en: "Solid fallback" },
        },
        {
          label: "HashSet Sequence-Start Check",
          time: "O(n)",
          space: "O(n)",
          bestWhen: { bn: "বড় অসজ্জিত অ্যারে ও রৈখিক চাহিদা", en: "Large unsorted inputs requiring O(n)" },
          verdict: { bn: "প্রস্তাবিত সেরা", en: "Recommended optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "**মূল অ্যারেতে লুপ চালানো:** `nums`-এ একই শুরুর সংখ্যা বহুবার থাকলে `for (const v of nums)` লুপ একই ধারা বারবার গুনে `O(n^2)` করে ফেলতে পারে—সবসময় `for (const v of set)` ব্যবহার করো।",
        en: "**Iterating over `nums` instead of `set`:** Repeated copies of a sequence start in `nums` re-scan the whole chain and degrade to `O(n^2)`; iterate over the deduplicated `set`.",
      },
      {
        bn: "**সর্ট সমাধানে ডুপ্লিকেট রিসেট করা:** `[1, 2, 2, 3]`-এ দ্বিতীয় `2` দেখে `streak = 1` করে দিলে উত্তর ভুল হবে; সমান প্রতিবেশীতে `continue` করতে হবে।",
        en: "**Resetting streak on duplicates when sorting:** In `[1, 2, 2, 3]`, seeing the second `2` must `continue` rather than reset `streak` to `1`.",
      },
      {
        bn: "**32-বিট ওভারফ্লো:** C/C#/Rust-এ `INT_MIN - 1` বা `INT_MAX + 1` সরাসরি `int`/`i32`-এ গণনা করলে ওভারফ্লো হতে পারে; `i64`/`long` ব্যবহার করা নিরাপদ।",
        en: "**32-bit integer overflow:** Computing `val - 1` or `cur + 1` on `INT_MIN`/`INT_MAX` overflows 32-bit signed integers; widen to 64-bit (`int64_t`/`long`/`i64`).",
      },
    ],
    entryFn: "longestConsecutiveRun",
    starterCode: {
      js: `function longestConsecutiveRun(nums) {
  // Return the length of the longest consecutive integer sequence in O(n) time
  
}`,
      csharp: `public class Solution {
    public int LongestConsecutiveRun(int[] nums) {
        return 0;
    }
}`,
      c: `int longestConsecutiveRun(const int* nums, int n) {
    return 0;
}`,
      rust: `pub fn longest_consecutive_run(nums: &[i32]) -> i32 {
    0
}`,
    },
    testCases: [
      {
        id: "lcr-1",
        inputDisplay: "nums = [104, 4, 200, 1, 3, 2]",
        argsJson: "[[104, 4, 200, 1, 3, 2]]",
        expectedJson: "4",
        explanation: {
          bn: "`[1, 2, 3, 4]` সবচেয়ে বড় ধারাবাহিক ধারা।",
          en: "`[1, 2, 3, 4]` is the longest consecutive sequence.",
        },
      },
      {
        id: "lcr-2",
        inputDisplay: "nums = [0, 3, 7, 2, 5, 8, 4, 6, 0, 1]",
        argsJson: "[[0, 3, 7, 2, 5, 8, 4, 6, 0, 1]]",
        expectedJson: "9",
        explanation: {
          bn: "ডুপ্লিকেট `0` সহ `0..8` পর্যন্ত মোট `9` টি সংখ্যা।",
          en: "Covers `0..8` of length `9` even with duplicate `0`.",
        },
      },
      {
        id: "lcr-3",
        inputDisplay: "nums = []",
        argsJson: "[[]]",
        expectedJson: "0",
        explanation: {
          bn: "খালি অ্যারের উত্তর `0`।",
          en: "Empty input yields `0`.",
        },
      },
      {
        id: "lcr-4",
        inputDisplay: "nums = [-2, -1, 0, 1, 5, 6, -3]",
        argsJson: "[[-2, -1, 0, 1, 5, 6, -3]]",
        expectedJson: "5",
        explanation: {
          bn: "ঋণাত্মক থেকে ধনাত্মক পেরিয়ে `[-3, -2, -1, 0, 1]` ধারার দৈর্ঘ্য `5`।",
          en: "`[-3, -2, -1, 0, 1]` spans negatives through zero with length `5`.",
        },
      },
      {
        id: "lcr-5",
        inputDisplay: "nums = [9, 9, 9, 9]",
        argsJson: "[[9, 9, 9, 9]]",
        expectedJson: "1",
        explanation: {
          bn: "সব উপাদান সমান হলে দীর্ঘতম অনন্য ধারার দৈর্ঘ্য `1`।",
          en: "All identical values form a sequence of length `1`.",
        },
      },
    ],
    relatedLessonSlug: "csharp-collections-namespaces",
  },

  // =========================================================================
  // #56 trapped-basin-volume (Two Pointers)
  // =========================================================================
  {
    slug: "trapped-basin-volume",
    number: 56,
    patternId: "two-pointers",
    difficulty: "Hard",
    rating: 1850,
    title: {
      bn: "আবদ্ধ জলাধারের আয়তন",
      en: "Trapped Basin Volume",
    },
    summary: {
      bn: "বিভিন্ন উচ্চতার বাঁধের মাঝে বৃষ্টির পর মোট কত একক পানি আটকে থাকবে তা O(n) সময় ও O(1) মেমরিতে হিসাব করো।",
      en: "Compute the total units of water trapped between elevation barriers in O(n) time and O(1) extra space.",
    },
    statement: [
      {
        bn: "একটি অ-ঋণাত্মক পূর্ণসংখ্যার অ্যারে `heights` দেওয়া আছে, যেখানে প্রতিটি উপাদান `1` একক প্রস্থের একটি স্তম্ভ বা বাঁধের উচ্চতা নির্দেশ করে।",
        en: "You are given an array of non-negative integers `heights` where each entry represents the height of a vertical barrier of width `1`.",
      },
      {
        bn: "ভারী বৃষ্টির পর এই বাঁধগুলোর মধ্যবর্তী নিচু অংশে মোট কত একক পানি আটকে থাকতে পারবে তা রিটার্ন করো। দুই প্রান্তের বাইরে কোনো দেয়াল নেই, তাই প্রান্ত দিয়ে পানি গড়িয়ে পড়ে।",
        en: "Return the total volume of water that can be trapped between the barriers after rainfall. There are no boundary walls beyond either end, so water spills off the edges.",
      },
    ],
    examples: [
      {
        input: "heights = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]",
        output: "6",
        explanation: {
          bn: "সূচক `2`-এ `1`, সূচক `4`-এ `1`, সূচক `5`-এ `2`, সূচক `6`-এ `1`, এবং সূচক `9`-এ `1`—মোট `1 + 1 + 2 + 1 + 1 = 6` একক পানি জমে।",
          en: "Water pools at indices `2` (`1`), `4` (`1`), `5` (`2`), `6` (`1`), and `9` (`1`) for a total of `6` units.",
        },
      },
      {
        input: "heights = [4, 2, 0, 3, 2, 5]",
        output: "9",
        explanation: {
          bn: "বাম দেয়াল `4` এবং ডান দেয়াল `5`-এর মাঝে পানির স্তর `4` পর্যন্ত ওঠে: `(4-2) + (4-0) + (4-3) + (4-2) = 9`।",
          en: "Between walls `4` and `5`, water fills up to level `4`: `2 + 4 + 1 + 2 = 9`.",
        },
      },
      {
        input: "heights = [1, 2, 3, 4, 5]",
        output: "0",
        explanation: {
          bn: "ক্রমাগত উঁচু হয়ে যাওয়া স্তম্ভের মাঝে কোনো গর্ত নেই, তাই পানি আটকায় না।",
          en: "Monotonically rising barriers form no basin, trapping `0` units.",
        },
      },
    ],
    constraints: [
      "0 <= heights.length <= 2 * 10^4",
      "0 <= heights[i] <= 10^5",
    ],
    hints: [
      {
        bn: "যেকোনো সূচক `i`-এর ওপরে কত পানি জমবে? `min(বামের সর্বোচ্চ দেয়াল, ডানের সর্বোচ্চ দেয়াল) - heights[i]`।",
        en: "How much water sits above index `i`? Exactly `min(maxLeft[i], maxRight[i]) - heights[i]`.",
      },
      {
        bn: "দুটি অ্যারেতে আগে থেকেই `prefixMax` এবং `suffixMax` হিসাব করলে সময় `O(n^2)` থেকে `O(n)`-এ নেমে আসে।",
        en: "Precomputing `prefixMax` and `suffixMax` arrays cuts the runtime from `O(n^2)` down to `O(n)`.",
      },
      {
        bn: "দুই প্রান্তে `left` ও `right` পয়েন্টার রেখে যে পাশের উচ্চতা ছোট, সে পাশের সীমা `leftMax` বা `rightMax` দিয়েই নিশ্চিতভাবে পানি মাপা যায়—কারণ বিপরীত পাশে এর চেয়েও বড় বা সমান দেয়াল আছেই!",
        en: "With pointers at both ends, whichever side has the smaller barrier is strictly bounded by its own running max—because the opposite side already guarantees a wall at least as tall.",
      },
    ],
    breakdown: [
      {
        bn: "**একক স্তম্ভের সূত্র:** প্রতিটি কলাম `i`-এ পানির সর্বোচ্চ স্তর নির্ধারিত হয় তার বামের সবচেয়ে উঁচু দেয়াল এবং ডানের সবচেয়ে উঁচু দেয়ালের মধ্যে যেটি **ছোট** সেটি দ্বারা।",
        en: "**Per-column invariant:** The water level at column `i` is capped by the shorter of the tallest wall to its left and the tallest wall to its right.",
      },
      {
        bn: "**বেসলাইন (Brute Force):** প্রতিটি `i`-এর জন্য বামে `0..i` এবং ডানে `i..n-1` স্ক্যান করে `leftMax` ও `rightMax` বের করো। সহজ কিন্তু `O(n^2)`।",
        en: "**Brute-force baseline:** For each `i`, scan left and right to find both maxima. Straightforward, `O(1)` space, `O(n^2)` time.",
      },
      {
        bn: "**প্রিফিক্স/সাফিক্স প্রিকম্পিউট (Better):** বাম থেকে ডানে `leftMax[]` এবং ডান থেকে বামে `rightMax[]` তৈরি করে এক পাসে যোগফল বের করো—সময় `O(n)`, মেমরি `O(n)`।",
        en: "**Prefix & suffix arrays (Better):** Precompute `leftMax[]` left-to-right and `rightMax[]` right-to-left to answer in `O(n)` time and `O(n)` space.",
      },
      {
        bn: "**দুই পয়েন্টার অপ্টিমাইজেশন (Optimal):** `left` ও `right` ভেতরের দিকে আনো। `heights[left] <= heights[right]` হলে বাম দিকের `leftMax` অবশ্যই ডানের আসল সর্বোচ্চ দেয়ালের চেয়ে ছোট বা সমান; তাই `O(1)` মেমরিতেই বাম কলামের পানি ফাইনাল করা যায়।",
        en: "**Converging two pointers (Optimal):** Advance the side with the smaller current height. When `heights[left] <= heights[right]`, `leftMax` alone determines column `left`'s water, achieving `O(n)` time and `O(1)` space.",
      },
    ],
    approaches: [
      {
        id: "brute-force",
        label: { bn: "প্রতিটি স্তম্ভে বাম-ডান স্ক্যান", en: "Per-Column Left/Right Scan" },
        badge: "Brute Force",
        intuition: {
          bn: "প্রতিটি সূচক `i`-এর জন্য আলাদাভাবে বামের ও ডানের সর্বোচ্চ স্তম্ভ খুঁজে পানির উচ্চতা বিয়োগ করো।",
          en: "For every column `i`, scan outward to both ends to find its left and right peaks and accumulate trapped water.",
        },
        steps: [
          { bn: "`n < 3` হলে `0` রিটার্ন করো।", en: "If `n < 3`, return `0`." },
          { bn: "প্রতিটি `i` এর জন্য `0..i`-এ `leftMax` এবং `i..n-1`-এ `rightMax` বের করো।", en: "For each `i`, compute `leftMax` across `0..i` and `rightMax` across `i..n-1`." },
          { bn: "`water += min(leftMax, rightMax) - heights[i]` যোগ করো।", en: "Add `min(leftMax, rightMax) - heights[i]` to `water`." },
          { bn: "মোট `water` রিটার্ন করো।", en: "Return total `water`." },
        ],
        timeComplexity: "O(n^2)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "প্রতিটি সূচকের জন্য পুরো অ্যারে একবার করে স্ক্যান করা হয়।",
          en: "Each of the `n` columns triggers `O(n)` work scanning left and right.",
        },
        spaceExplain: {
          bn: "কোনো অতিরিক্ত অ্যারে তৈরি করা হয় না।",
          en: "Uses only constant scalar variables.",
        },
        pros: {
          bn: "মূল গাণিতিক সূত্র সরাসরি কোডে প্রতিফলিত হয়।",
          en: "Directly mirrors the mathematical definition of trapped water.",
        },
        cons: {
          bn: "`n = 20,000` হলে ~40 কোটি অপারেশনে অত্যন্ত ধীর।",
          en: "Too slow (`~4e8` steps) for `n = 20,000`.",
        },
        code: {
          js: `function trappedBasinVolume(heights) {
  const n = heights.length;
  if (n < 3) return 0;
  let water = 0;

  for (let i = 0; i < n; i++) {
    let leftMax = 0;
    for (let l = 0; l <= i; l++) {
      if (heights[l] > leftMax) leftMax = heights[l];
    }
    let rightMax = 0;
    for (let r = i; r < n; r++) {
      if (heights[r] > rightMax) rightMax = heights[r];
    }
    water += Math.min(leftMax, rightMax) - heights[i];
  }
  return water;
}`,
          csharp: `using System;

public int TrappedBasinVolume(int[] heights)
{
    int n = heights.Length;
    if (n < 3) return 0;
    int water = 0;

    for (int i = 0; i < n; i++)
    {
        int leftMax = 0;
        for (int l = 0; l <= i; l++)
            if (heights[l] > leftMax) leftMax = heights[l];

        int rightMax = 0;
        for (int r = i; r < n; r++)
            if (heights[r] > rightMax) rightMax = heights[r];

        water += Math.Min(leftMax, rightMax) - heights[i];
    }
    return water;
}`,
          c: `int trappedBasinVolume(const int* heights, int n) {
    if (n < 3) return 0;
    int water = 0;

    for (int i = 0; i < n; i++) {
        int leftMax = 0;
        for (int l = 0; l <= i; l++) {
            if (heights[l] > leftMax) leftMax = heights[l];
        }
        int rightMax = 0;
        for (int r = i; r < n; r++) {
            if (heights[r] > rightMax) rightMax = heights[r];
        }
        int bound = leftMax < rightMax ? leftMax : rightMax;
        water += bound - heights[i];
    }
    return water;
}`,
          rust: `pub fn trapped_basin_volume(heights: &[i32]) -> i32 {
    let n = heights.len();
    if n < 3 {
        return 0;
    }
    let mut water = 0;
    for i in 0..n {
        let left_max = heights[..=i].iter().copied().max().unwrap_or(0);
        let right_max = heights[i..].iter().copied().max().unwrap_or(0);
        water += left_max.min(right_max) - heights[i];
    }
    water
}`,
        },
      },
      {
        id: "prefix-suffix-max",
        label: { bn: "প্রিফিক্স ও সাফিক্স ম্যাক্স অ্যারে", en: "Prefix & Suffix Max Arrays" },
        badge: "Better",
        intuition: {
          bn: "প্রতিটি সূচকের বাম ও ডানের সর্বোচ্চ মান আগে থেকেই দুটি অ্যারেতে সংরক্ষণ করে পুনরাবৃত্ত স্ক্যান বাদ দাও।",
          en: "Eliminate repeated scans by precomputing running maxima from the left and from the right in two auxiliary arrays.",
        },
        steps: [
          { bn: "`leftMax[i]` = `0..i` অংশের সর্বোচ্চ উচ্চতা বাম থেকে ডানে পূর্ণ করো।", en: "Fill `leftMax[i]` left-to-right as the maximum height in `0..i`." },
          { bn: "`rightMax[i]` = `i..n-1` অংশের সর্বোচ্চ উচ্চতা ডান থেকে বামে পূর্ণ করো।", en: "Fill `rightMax[i]` right-to-left as the maximum height in `i..n-1`." },
          { bn: "প্রতিটি `i`-এ `min(leftMax[i], rightMax[i]) - heights[i]` যোগ করো।", en: "Sum `min(leftMax[i], rightMax[i]) - heights[i]` across all `i`." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "তিনটি আলাদা রৈখিক পাস মিলিয়ে মোট সময় `O(n)`।",
          en: "Three linear passes take `O(n)` total time.",
        },
        spaceExplain: {
          bn: "`leftMax` ও `rightMax` অ্যারে রাখতে `O(n)` অতিরিক্ত মেমরি লাগে।",
          en: "Requires two auxiliary arrays of length `n`.",
        },
        pros: {
          bn: "রৈখিক `O(n)` গতি এবং বোঝা ও ডিবাগ করা খুব সহজ।",
          en: "Linear `O(n)` speed and very easy to reason about.",
        },
        cons: {
          bn: "অতিরিক্ত `O(n)` হিপ মেমরি ব্যবহার করে, যা দুই পয়েন্টারে এড়ানো সম্ভব।",
          en: "Uses `O(n)` extra heap memory that two pointers can eliminate.",
        },
        code: {
          js: `function trappedBasinVolume(heights) {
  const n = heights.length;
  if (n < 3) return 0;

  const leftMax = new Array(n);
  const rightMax = new Array(n);

  leftMax[0] = heights[0];
  for (let i = 1; i < n; i++) {
    leftMax[i] = Math.max(leftMax[i - 1], heights[i]);
  }

  rightMax[n - 1] = heights[n - 1];
  for (let i = n - 2; i >= 0; i--) {
    rightMax[i] = Math.max(rightMax[i + 1], heights[i]);
  }

  let water = 0;
  for (let i = 0; i < n; i++) {
    water += Math.min(leftMax[i], rightMax[i]) - heights[i];
  }
  return water;
}`,
          csharp: `using System;

public int TrappedBasinVolume(int[] heights)
{
    int n = heights.Length;
    if (n < 3) return 0;

    int[] leftMax = new int[n];
    int[] rightMax = new int[n];

    leftMax[0] = heights[0];
    for (int i = 1; i < n; i++)
        leftMax[i] = Math.Max(leftMax[i - 1], heights[i]);

    rightMax[n - 1] = heights[n - 1];
    for (int i = n - 2; i >= 0; i--)
        rightMax[i] = Math.Max(rightMax[i + 1], heights[i]);

    int water = 0;
    for (int i = 0; i < n; i++)
        water += Math.Min(leftMax[i], rightMax[i]) - heights[i];

    return water;
}`,
          c: `#include <stdlib.h>

int trappedBasinVolume(const int* heights, int n) {
    if (n < 3) return 0;
    int* leftMax = (int*)malloc((size_t)n * sizeof(int));
    int* rightMax = (int*)malloc((size_t)n * sizeof(int));
    if (!leftMax || !rightMax) {
        free(leftMax);
        free(rightMax);
        return 0;
    }

    leftMax[0] = heights[0];
    for (int i = 1; i < n; i++) {
        leftMax[i] = heights[i] > leftMax[i - 1] ? heights[i] : leftMax[i - 1];
    }

    rightMax[n - 1] = heights[n - 1];
    for (int i = n - 2; i >= 0; i--) {
        rightMax[i] = heights[i] > rightMax[i + 1] ? heights[i] : rightMax[i + 1];
    }

    int water = 0;
    for (int i = 0; i < n; i++) {
        int bound = leftMax[i] < rightMax[i] ? leftMax[i] : rightMax[i];
        water += bound - heights[i];
    }

    free(leftMax);
    free(rightMax);
    return water;
}`,
          rust: `pub fn trapped_basin_volume(heights: &[i32]) -> i32 {
    let n = heights.len();
    if n < 3 {
        return 0;
    }
    let mut left_max = vec![0; n];
    let mut right_max = vec![0; n];

    left_max[0] = heights[0];
    for i in 1..n {
        left_max[i] = left_max[i - 1].max(heights[i]);
    }

    right_max[n - 1] = heights[n - 1];
    for i in (0..n - 1).rev() {
        right_max[i] = right_max[i + 1].max(heights[i]);
    }

    let mut water = 0;
    for i in 0..n {
        water += left_max[i].min(right_max[i]) - heights[i];
    }
    water
}`,
        },
      },
      {
        id: "two-pointers-optimal",
        label: { bn: "দুই প্রান্তের টু-পয়েন্টার", en: "Converging Two Pointers" },
        badge: "Optimal",
        intuition: {
          bn: "দুই প্রান্ত থেকে এগিয়ে এসে সর্বদা নিচু প্রান্তটি প্রসেস করো—কারণ অপর প্রান্তে অন্তত সমান উঁচু দেয়াল থাকায় নিচু প্রান্তের `runningMax`-ই পানির নিশ্চিত সীমা।",
          en: "Move inward from both ends and always process the shorter side; the opposite side guarantees a wall at least as tall, so the shorter side's running max fully determines its trapped water.",
        },
        steps: [
          { bn: "`left = 0`, `right = n - 1`, `leftMax = 0`, `rightMax = 0`, `water = 0` নাও।", en: "Initialize `left = 0`, `right = n - 1`, `leftMax = 0`, `rightMax = 0`, `water = 0`." },
          { bn: "যতক্ষণ `left < right`: যদি `heights[left] <= heights[right]` হয়, তবে `heights[left] >= leftMax` হলে `leftMax` আপডেট করো, নাহলে `water += leftMax - heights[left]`; তারপর `left++`।", en: "While `left < right`: if `heights[left] <= heights[right]`, either update `leftMax` or add `leftMax - heights[left]`, then increment `left`." },
          { bn: "অন্যথায় `heights[right] >= rightMax` হলে `rightMax` আপডেট করো, নাহলে `water += rightMax - heights[right]`; তারপর `right--`।", en: "Otherwise, either update `rightMax` or add `rightMax - heights[right]`, then decrement `right`." },
          { bn: "লুপ শেষে `water` রিটার্ন করো।", en: "Return `water` once the pointers meet." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "প্রতিটি ধাপে `left` বা `right` ঠিক এক ঘর এগোয়, তাই এক পাসে `O(n)` সময়।",
          en: "Every iteration advances either `left` or `right` by one, completing in a single `O(n)` pass.",
        },
        spaceExplain: {
          bn: "মাত্র পাঁচটি পূর্ণসংখ্যা ভেরিয়েবল—শূন্য অতিরিক্ত হিপ অ্যালোকেশন।",
          en: "Uses only five scalar integers with zero auxiliary allocations.",
        },
        pros: {
          bn: "সর্বোত্তম `O(n)` সময় ও `O(1)` মেমরি—ইন্টারভিউ ও প্রোডাকশনের গোল্ড স্ট্যান্ডার্ড।",
          en: "Optimal `O(n)` time and `O(1)` space in a single pass.",
        },
        cons: {
          bn: "অপর প্রান্তের গ্যারান্টি (invariant) না বুঝে মুখস্থ করলে ভুল হওয়ার সম্ভাবনা থাকে।",
          en: "Invariant is slightly subtler than prefix/suffix arrays until internalized.",
        },
        code: {
          js: `function trappedBasinVolume(heights) {
  let left = 0;
  let right = heights.length - 1;
  let leftMax = 0;
  let rightMax = 0;
  let water = 0;

  while (left < right) {
    if (heights[left] <= heights[right]) {
      if (heights[left] >= leftMax) {
        leftMax = heights[left];
      } else {
        water += leftMax - heights[left];
      }
      left++;
    } else {
      if (heights[right] >= rightMax) {
        rightMax = heights[right];
      } else {
        water += rightMax - heights[right];
      }
      right--;
    }
  }
  return water;
}`,
          csharp: `public int TrappedBasinVolume(int[] heights)
{
    int left = 0;
    int right = heights.Length - 1;
    int leftMax = 0;
    int rightMax = 0;
    int water = 0;

    while (left < right)
    {
        if (heights[left] <= heights[right])
        {
            if (heights[left] >= leftMax)
                leftMax = heights[left];
            else
                water += leftMax - heights[left];
            left++;
        }
        else
        {
            if (heights[right] >= rightMax)
                rightMax = heights[right];
            else
                water += rightMax - heights[right];
            right--;
        }
    }
    return water;
}`,
          c: `int trappedBasinVolume(const int* heights, int n) {
    int left = 0;
    int right = n - 1;
    int leftMax = 0;
    int rightMax = 0;
    int water = 0;

    while (left < right) {
        if (heights[left] <= heights[right]) {
            if (heights[left] >= leftMax) {
                leftMax = heights[left];
            } else {
                water += leftMax - heights[left];
            }
            left++;
        } else {
            if (heights[right] >= rightMax) {
                rightMax = heights[right];
            } else {
                water += rightMax - heights[right];
            }
            right--;
        }
    }
    return water;
}`,
          rust: `pub fn trapped_basin_volume(heights: &[i32]) -> i32 {
    if heights.len() < 3 {
        return 0;
    }
    let mut left = 0usize;
    let mut right = heights.len() - 1;
    let mut left_max = 0;
    let mut right_max = 0;
    let mut water = 0;

    while left < right {
        if heights[left] <= heights[right] {
            if heights[left] >= left_max {
                left_max = heights[left];
            } else {
                water += left_max - heights[left];
            }
            left += 1;
        } else {
            if heights[right] >= right_max {
                right_max = heights[right];
            } else {
                water += right_max - heights[right];
            }
            right -= 1;
        }
    }
    water
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "**Converging Two Pointers** এক পাসে `O(n)` সময় এবং `O(1)` মেমরি দেয়। ইন্টারভিউয়ে প্রথমে `Prefix & Suffix Max` দেখিয়ে তারপর `Two Pointers`-এ অপ্টিমাইজ করলে যুক্তির ধাপগুলো চমৎকারভাবে ফুটে ওঠে।",
        en: "**Converging Two Pointers** achieves `O(n)` time and `O(1)` space in one pass. Presenting **Prefix & Suffix Max** first and then collapsing the arrays into two pointers is the cleanest way to prove correctness.",
      },
      rows: [
        {
          label: "Per-Column Left/Right Scan",
          time: "O(n^2)",
          space: "O(1)",
          bestWhen: { bn: "সূত্র যাচাইয়ের প্রাথমিক ধাপ", en: "Verifying the formula on small arrays" },
          verdict: { bn: "কেবল বেসলাইন", en: "Baseline only" },
        },
        {
          label: "Prefix & Suffix Max Arrays",
          time: "O(n)",
          space: "O(n)",
          bestWhen: { bn: "সহজ পঠনযোগ্যতা অগ্রাধিকার হলে", en: "When simplicity beats O(1) memory" },
          verdict: { bn: "ভালো বিকল্প", en: "Clean alternative" },
        },
        {
          label: "Converging Two Pointers",
          time: "O(n)",
          space: "O(1)",
          bestWhen: { bn: "সর্বোত্তম গতি ও শূন্য অতিরিক্ত মেমরি", en: "Maximum speed with zero extra memory" },
          verdict: { bn: "প্রস্তাবিত সেরা", en: "Recommended optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "**খালি বা ২-এর কম উপাদানের অ্যারে:** Rust-এ `heights.len() - 1` করলে খালি স্লাইসে আন্ডারফ্লো প্যানিক হবে—শুরুতেই `heights.len() < 3` চেক করো।",
        en: "**Unsigned underflow on empty arrays:** Computing `heights.len() - 1` on an empty slice panics in Rust; guard `heights.len() < 3` first.",
      },
      {
        bn: "**ভুল পয়েন্টার আগে বাড়ানো:** `leftMax` বা `rightMax` তুলনার আগে `left++`/`right--` করলে বর্তমান কলামের পানি ভুল সূচক থেকে বিয়োগ হয়ে যাবে।",
        en: "**Advancing pointers too early:** Always update the running max and accumulate water at the current index before moving `left` or `right`.",
      },
    ],
    entryFn: "trappedBasinVolume",
    starterCode: {
      js: `function trappedBasinVolume(heights) {
  // Return total units of trapped water between elevation barriers
  
}`,
      csharp: `public class Solution {
    public int TrappedBasinVolume(int[] heights) {
        return 0;
    }
}`,
      c: `int trappedBasinVolume(const int* heights, int n) {
    return 0;
}`,
      rust: `pub fn trapped_basin_volume(heights: &[i32]) -> i32 {
    0
}`,
    },
    testCases: [
      {
        id: "tbv-1",
        inputDisplay: "heights = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]",
        argsJson: "[[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]]",
        expectedJson: "6",
        explanation: {
          bn: "একাধিক ছোট-বড় খাঁজে মোট `6` একক পানি জমে।",
          en: "Multiple pockets trap a combined `6` units of water.",
        },
      },
      {
        id: "tbv-2",
        inputDisplay: "heights = [4, 2, 0, 3, 2, 5]",
        argsJson: "[[4, 2, 0, 3, 2, 5]]",
        expectedJson: "9",
        explanation: {
          bn: "দুই প্রান্তের উঁচু দেয়ালের মাঝে `9` একক পানি আটকায়।",
          en: "Outer walls `4` and `5` trap `9` units inside.",
        },
      },
      {
        id: "tbv-3",
        inputDisplay: "heights = [1, 2, 3, 4, 5]",
        argsJson: "[[1, 2, 3, 4, 5]]",
        expectedJson: "0",
        explanation: {
          bn: "ক্রমবর্ধমান ঢালে কোনো পানি জমে না।",
          en: "Strictly increasing slope traps `0` water.",
        },
      },
      {
        id: "tbv-4",
        inputDisplay: "heights = [5, 0, 0, 0, 5]",
        argsJson: "[[5, 0, 0, 0, 5]]",
        expectedJson: "15",
        explanation: {
          bn: "`5` উচ্চতার দুই দেয়ালের মাঝে `3` প্রস্থের গভীর গর্তে `15` একক পানি জমে।",
          en: "A wide basin of depth `5` and width `3` holds `15` units.",
        },
      },
      {
        id: "tbv-5",
        inputDisplay: "heights = [3, 1]",
        argsJson: "[[3, 1]]",
        expectedJson: "0",
        explanation: {
          bn: "তিনের কম স্তম্ভ দিয়ে কোনো আবদ্ধ জলাধার তৈরি হয় না।",
          en: "Fewer than three barriers cannot enclose any water.",
        },
      },
    ],
    relatedLessonSlug: "problem-solving-big-o",
  },

  // =========================================================================
  // #57 min-covering-substring (Sliding Window)
  // =========================================================================
  {
    slug: "min-covering-substring",
    number: 57,
    patternId: "sliding-window",
    difficulty: "Hard",
    rating: 1900,
    title: {
      bn: "ন্যূনতম আবরক সাবস্ট্রিং",
      en: "Minimum Covering Substring",
    },
    summary: {
      bn: "একটি সোর্স স্ট্রিংয়ের ক্ষুদ্রতম সাবস্ট্রিং খুঁজে বের করো যাতে টার্গেট স্ট্রিংয়ের প্রতিটি অক্ষর প্রয়োজনীয় সংখ্যায় উপস্থিত থাকে।",
      en: "Find the shortest substring of source containing every character of required with full multiplicity.",
    },
    statement: [
      {
        bn: "দুটি কেস-সেন্সিটিভ ASCII স্ট্রিং `source` এবং `required` দেওয়া আছে। `source`-এর এমন **সবচেয়ে ছোট সাবস্ট্রিং** রিটার্ন করো যাতে `required`-এর প্রতিটি অক্ষর (ডুপ্লিকেটসহ ঠিক যতবার আছে কমপক্ষে ততবার) উপস্থিত থাকে।",
        en: "Given two case-sensitive ASCII strings `source` and `required`, return the **shortest substring** of `source` that contains every character of `required`, including duplicates with at least their required multiplicity.",
      },
      {
        bn: "যদি এমন কোনো সাবস্ট্রিং না থাকে (অথবা `required` খালি হয়), তবে খালি স্ট্রিং `\"\"` রিটার্ন করো। প্রদত্ত টেস্ট কেসগুলোতে উত্তর থাকলে ক্ষুদ্রতম সাবস্ট্রিংটি অনন্য হবে।",
        en: "If no such substring exists (or `required` is empty), return the empty string `\"\"`. Whenever a valid answer exists in test inputs, the shortest covering substring is unique.",
      },
    ],
    examples: [
      {
        input: 'source = "ADOBECODEBANC", required = "ABC"',
        output: '"BANC"',
        explanation: {
          bn: '`"BANC"` সাবস্ট্রিংয়ে `A`, `B`, `C` তিনটিই আছে এবং এর দৈর্ঘ্য `4`, যা সবচেয়ে ছোট।',
          en: '`"BANC"` contains `A`, `B`, and `C` with minimum length `4`.',
        },
      },
      {
        input: 'source = "aaabbcc", required = "aabc"',
        output: '"aabbc"',
        explanation: {
          bn: 'দুটি `a`, একটি `b` ও একটি `c` ধারণকারী সবচেয়ে ছোট সাবস্ট্রিং হলো `"aabbc"` (দৈর্ঘ্য `5`)।',
          en: 'The shortest slice holding two `a`s, one `b`, and one `c` is `"aabbc"` (length `5`).',
        },
      },
      {
        input: 'source = "hello", required = "llz"',
        output: '""',
        explanation: {
          bn: '`source`-এ `z` অক্ষরটিই নেই, তাই কোনো আবরক সাবস্ট্রিং সম্ভব নয়।',
          en: '`z` does not appear in `source`, so no covering substring exists.',
        },
      },
    ],
    constraints: [
      "0 <= source.length, required.length <= 10^5",
      "source and required consist of printable ASCII characters (codes 0..127)",
    ],
    hints: [
      {
        bn: "`required`-এর প্রতিটি অক্ষরের ঘাটতি ট্র্যাক করতে `128` দৈর্ঘ্যের একটি ASCII কাউন্ট অ্যারে এবং মোট ঘাটতি `missing = required.length` রাখো।",
        en: "Track character deficits in a fixed `128`-slot ASCII array alongside a single integer `missing = required.length`.",
      },
      {
        bn: "ডান প্রান্ত `right` বাড়ানোর সময় `need[c] > 0` হলে একটি দরকারি অক্ষর পাওয়া গেছে—তাই `missing--` করো, তারপর সবসময় `need[c]--` করো।",
        en: "When expanding `right`, if `need[c] > 0` you satisfied a required slot so decrement `missing`; always decrement `need[c]`.",
      },
      {
        bn: "`missing === 0` হলে উইন্ডো বৈধ! এবার সেরা দৈর্ঘ্য আপডেট করে `left` ডানে সরিয়ে উইন্ডো ছোট করো যতক্ষণ না `need[leftChar]` আবার `> 0` হয়ে `missing` বাড়ে।",
        en: "Whenever `missing === 0`, the window is valid: update the best slice and shrink `left` until incrementing `need[leftChar]` makes it positive again.",
      },
    ],
    breakdown: [
      {
        bn: "**মাল্টিসেট চাহিদা:** অক্ষরের ক্রম গুরুত্বপূর্ণ নয়—কেবল উইন্ডোতে প্রতিটি অক্ষরের ফ্রিকোয়েন্সি `required`-এর সমান বা বেশি হতে হবে।",
        en: "**Multiset requirement:** Character order inside the window does not matter; each character's frequency just needs to meet or exceed its count in `required`.",
      },
      {
        bn: "**বেসলাইন (Brute Force):** প্রতিটি শুরুর সূচক `start` থেকে ডানদিকে বাড়তে থাকো যতক্ষণ না সব প্রয়োজনীয় অক্ষর পূরণ হয়। প্রথম পূরণেই থামলে সময় `O(n^2)`।",
        en: "**Brute-force baseline:** From every `start` index, expand `end` rightward with a fresh deficit table until `missing === 0`. This takes `O(n^2)` time.",
      },
      {
        bn: "**দুই পয়েন্টারের স্লাইডিং উইন্ডো (Optimal):** `right` বাড়িয়ে উইন্ডো বৈধ করো, তারপর `left` বাড়িয়ে যতটা সম্ভব আঁটসাঁট করো। `left` ও `right` কখনো পেছনে ফিরে না যাওয়ায় মোট সময় `O(n + m)`।",
        en: "**Variable sliding window (Optimal):** Expand `right` to reach validity, then greedily contract `left` to minimize length. Both pointers only move forward, giving `O(n + m)` time.",
      },
      {
        bn: "**ধনাত্মক বনাম ঋণাত্মক `need[c]`:** `need[c] > 0` মানে অক্ষরটি এখনো দরকার; `need[c] < 0` মানে উইন্ডোতে অক্ষরটি অতিরিক্ত (বা অপ্রয়োজনীয়) রয়েছে, যা বাদ দিলে `missing` বাড়ে না।",
        en: "**Sign meaning of `need[c]`:** Positive means still needed; zero means exact match; negative means surplus or irrelevant character, so removing it keeps `missing === 0`.",
      },
    ],
    approaches: [
      {
        id: "brute-force",
        label: { bn: "প্রতিটি শুরু থেকে বিস্তার", en: "Expand From Every Start" },
        badge: "Brute Force",
        intuition: {
          bn: "প্রতিটি সূচক `start` থেকে একটি নতুন ঘাটতি টেবিল নিয়ে ডানে এগোও এবং প্রথমবার `missing === 0` হলেই সেই শুরুর সেরা দৈর্ঘ্য রেকর্ড করো।",
          en: "For every starting index, reset the deficit counts and scan rightward until all required characters are covered.",
        },
        steps: [
          { bn: "`required` খালি হলে বা `source`-এর চেয়ে বড় হলে `\"\"` রিটার্ন করো।", en: "Return `\"\"` if `required` is empty or longer than `source`." },
          { bn: "প্রতিটি `start = 0..n-1`-এর জন্য `need[128]` পুনরায় ভরে `missing = m` নাও।", en: "For each `start`, populate `need[128]` from `required` with `missing = m`." },
          { bn: "`end = start..n-1` চালিয়ে ঘাটতি কমাও; `missing === 0` হলে সেরা উত্তর আপডেট করে `break` করো।", en: "Scan `end` from `start` to `n - 1`; once `missing === 0`, update best slice and `break`." },
          { bn: "পাওয়া গেলে সাবস্ট্রিং রিটার্ন করো, নাহলে `\"\"`।", en: "Return the shortest slice found, or `\"\"`." },
        ],
        timeComplexity: "O(n * (n + m))",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "প্রতিটি `n` শুরুর বিন্দুর জন্য ঘাটতি অ্যারে তৈরি (`O(m)`) ও ডানে স্ক্যান (`O(n)`) করতে হয়।",
          en: "Each of `n` starts initializes counts in `O(m)` and scans up to `n` characters.",
        },
        spaceExplain: {
          bn: "স্থির `128` আকারের ASCII কাউন্ট অ্যারে—ইনপুট দৈর্ঘ্যের ওপর নির্ভরশীল নয়।",
          en: "Uses a fixed `128`-element ASCII table independent of input length.",
        },
        pros: {
          bn: "সংকোচন (shrinking) লজিক ছাড়াই সহজবোধ্য এবং সঠিকতা যাচাই করা সহজ।",
          en: "Easy to verify with no left-pointer contraction state to track.",
        },
        cons: {
          bn: "দ্বিঘাত সময়ের কারণে বড় স্ট্রিংয়ে টাইমআউট হয়।",
          en: "Quadratic runtime times out on large strings.",
        },
        code: {
          js: `function minCoveringSubstring(source, required) {
  const n = source.length;
  const m = required.length;
  if (m === 0 || n < m) return "";

  let bestStart = -1;
  let bestLen = Infinity;

  for (let start = 0; start <= n - m; start++) {
    const need = new Int32Array(128);
    for (let k = 0; k < m; k++) {
      need[required.charCodeAt(k)]++;
    }
    let missing = m;

    for (let end = start; end < n; end++) {
      const code = source.charCodeAt(end);
      if (need[code] > 0) missing--;
      need[code]--;

      if (missing === 0) {
        const len = end - start + 1;
        if (len < bestLen) {
          bestLen = len;
          bestStart = start;
        }
        break;
      }
    }
  }
  return bestStart === -1 ? "" : source.slice(bestStart, bestStart + bestLen);
}`,
          csharp: `public string MinCoveringSubstring(string source, string required)
{
    int n = source.Length;
    int m = required.Length;
    if (m == 0 || n < m) return "";

    int bestStart = -1;
    int bestLen = int.MaxValue;
    int[] need = new int[128];

    for (int start = 0; start <= n - m; start++)
    {
        System.Array.Clear(need, 0, 128);
        for (int k = 0; k < m; k++) need[required[k]]++;
        int missing = m;

        for (int end = start; end < n; end++)
        {
            char c = source[end];
            if (need[c] > 0) missing--;
            need[c]--;

            if (missing == 0)
            {
                int len = end - start + 1;
                if (len < bestLen)
                {
                    bestLen = len;
                    bestStart = start;
                }
                break;
            }
        }
    }
    return bestStart == -1 ? "" : source.Substring(bestStart, bestLen);
}`,
          c: `#include <limits.h>
#include <stdlib.h>
#include <string.h>

char* minCoveringSubstring(const char* source, const char* required) {
    int n = (int)strlen(source);
    int m = (int)strlen(required);
    if (m == 0 || n < m) {
        char* empty = (char*)malloc(1);
        if (empty) empty[0] = '\\0';
        return empty;
    }

    int bestStart = -1;
    int bestLen = INT_MAX;
    int need[128];

    for (int start = 0; start <= n - m; start++) {
        memset(need, 0, sizeof(need));
        for (int k = 0; k < m; k++) need[(unsigned char)required[k]]++;
        int missing = m;

        for (int end = start; end < n; end++) {
            unsigned char c = (unsigned char)source[end];
            if (need[c] > 0) missing--;
            need[c]--;
            if (missing == 0) {
                int len = end - start + 1;
                if (len < bestLen) {
                    bestLen = len;
                    bestStart = start;
                }
                break;
            }
        }
    }

    if (bestStart == -1) {
        char* empty = (char*)malloc(1);
        if (empty) empty[0] = '\\0';
        return empty;
    }
    char* res = (char*)malloc((size_t)bestLen + 1);
    if (!res) return NULL;
    memcpy(res, source + bestStart, (size_t)bestLen);
    res[bestLen] = '\\0';
    return res;
}`,
          rust: `pub fn min_covering_substring(source: &str, required: &str) -> String {
    let s = source.as_bytes();
    let t = required.as_bytes();
    if t.is_empty() || s.len() < t.len() {
        return String::new();
    }

    let mut best_start: Option<usize> = None;
    let mut best_len = usize::MAX;

    for start in 0..=(s.len() - t.len()) {
        let mut need = [0i32; 128];
        for &b in t {
            need[b as usize] += 1;
        }
        let mut missing = t.len();

        for end in start..s.len() {
            let idx = s[end] as usize;
            if need[idx] > 0 {
                missing -= 1;
            }
            need[idx] -= 1;
            if missing == 0 {
                let len = end - start + 1;
                if len < best_len {
                    best_len = len;
                    best_start = Some(start);
                }
                break;
            }
        }
    }

    match best_start {
        Some(st) => source[st..st + best_len].to_string(),
        None => String::new(),
    }
}`,
        },
      },
      {
        id: "sliding-window-optimal",
        label: { bn: "ভ্যারিয়েবল স্লাইডিং উইন্ডো", en: "Variable Sliding Window (ASCII Deficit)" },
        badge: "Optimal",
        intuition: {
          bn: "একটি একক ঘাটতি টেবিল নিয়ে `right` দিয়ে উইন্ডো বাড়াও এবং `missing === 0` হলেই `left` এগিয়ে নিয়ে ক্ষুদ্রতম বৈধ উইন্ডো রেকর্ড করো।",
          en: "Maintain one shared ASCII deficit table: expand `right` until `missing === 0`, then contract `left` as tightly as possible while updating the minimum window.",
        },
        steps: [
          { bn: "`required` খালি হলে বা `source.length < required.length` হলে `\"\"` রিটার্ন করো।", en: "Return `\"\"` if `required` is empty or longer than `source`." },
          { bn: "`need[128]` অ্যারেতে `required`-এর প্রতিটি অক্ষরের সংখ্যা যোগ করো এবং `missing = required.length` নাও।", en: "Populate `need[128]` from `required` and set `missing = required.length`." },
          { bn: "`right = 0..n-1` চালাও: `need[c] > 0` হলে `missing--`, তারপর `need[c]--`।", en: "Loop `right` from `0` to `n - 1`: if `need[c] > 0` decrement `missing`, then decrement `need[c]`." },
          { bn: "যতক্ষণ `missing === 0`: সেরা `(bestStart, bestLen)` আপডেট করো, `need[source[left]]++` করো, সেটি `> 0` হলে `missing++` করো এবং `left++` করো।", en: "While `missing === 0`: update `(bestStart, bestLen)`, increment `need[source[left]]`, increment `missing` if it becomes positive, and advance `left`." },
        ],
        timeComplexity: "O(n + m)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "`required` স্ক্যানে `O(m)`, আর `source`-এ `left` ও `right` প্রতিটি সূচক সর্বোচ্চ একবার করে অতিক্রম করায় মোট `O(n + m)`।",
          en: "Counting `required` takes `O(m)`, and both `left` and `right` traverse `source` at most once for `O(n + m)` total.",
        },
        spaceExplain: {
          bn: "আউটপুট স্ট্রিং ছাড়া কেবল `128`-উপাদানের স্থির অ্যারে লাগে (`O(|Sigma|) = O(1)`)।",
          en: "Uses only a constant `128`-slot ASCII table (`O(1)`) aside from the output string.",
        },
        pros: {
          bn: "সর্বোত্তম রৈখিক সময় ও অতি কম ক্যাশ-ফ্রেন্ডলি মেমরি।",
          en: "Optimal linear runtime with tiny, cache-friendly fixed memory.",
        },
        cons: {
          bn: "ASCII-এর বাইরে পূর্ণ Unicode সাপোর্ট চাইলে ফিক্সড অ্যারের বদলে হ্যাশ ম্যাপ ব্যবহার করতে হবে।",
          en: "Non-ASCII Unicode alphabets require swapping the `128`-slot array for a hash map.",
        },
        code: {
          js: `function minCoveringSubstring(source, required) {
  const n = source.length;
  const m = required.length;
  if (m === 0 || n < m) return "";

  const need = new Int32Array(128);
  for (let i = 0; i < m; i++) {
    need[required.charCodeAt(i)]++;
  }

  let left = 0;
  let missing = m;
  let bestStart = -1;
  let bestLen = Infinity;

  for (let right = 0; right < n; right++) {
    const rc = source.charCodeAt(right);
    if (need[rc] > 0) missing--;
    need[rc]--;

    while (missing === 0) {
      const len = right - left + 1;
      if (len < bestLen) {
        bestLen = len;
        bestStart = left;
      }
      const lc = source.charCodeAt(left);
      need[lc]++;
      if (need[lc] > 0) missing++;
      left++;
    }
  }
  return bestStart === -1 ? "" : source.slice(bestStart, bestStart + bestLen);
}`,
          csharp: `public string MinCoveringSubstring(string source, string required)
{
    int n = source.Length;
    int m = required.Length;
    if (m == 0 || n < m) return "";

    int[] need = new int[128];
    for (int i = 0; i < m; i++) need[required[i]]++;

    int left = 0;
    int missing = m;
    int bestStart = -1;
    int bestLen = int.MaxValue;

    for (int right = 0; right < n; right++)
    {
        char rc = source[right];
        if (need[rc] > 0) missing--;
        need[rc]--;

        while (missing == 0)
        {
            int len = right - left + 1;
            if (len < bestLen)
            {
                bestLen = len;
                bestStart = left;
            }
            char lc = source[left];
            need[lc]++;
            if (need[lc] > 0) missing++;
            left++;
        }
    }
    return bestStart == -1 ? "" : source.Substring(bestStart, bestLen);
}`,
          c: `#include <limits.h>
#include <stdlib.h>
#include <string.h>

char* minCoveringSubstring(const char* source, const char* required) {
    int n = (int)strlen(source);
    int m = (int)strlen(required);
    if (m == 0 || n < m) {
        char* empty = (char*)malloc(1);
        if (empty) empty[0] = '\\0';
        return empty;
    }

    int need[128] = {0};
    for (int i = 0; i < m; i++) need[(unsigned char)required[i]]++;

    int left = 0;
    int missing = m;
    int bestStart = -1;
    int bestLen = INT_MAX;

    for (int right = 0; right < n; right++) {
        unsigned char rc = (unsigned char)source[right];
        if (need[rc] > 0) missing--;
        need[rc]--;

        while (missing == 0) {
            int len = right - left + 1;
            if (len < bestLen) {
                bestLen = len;
                bestStart = left;
            }
            unsigned char lc = (unsigned char)source[left];
            need[lc]++;
            if (need[lc] > 0) missing++;
            left++;
        }
    }

    if (bestStart == -1) {
        char* empty = (char*)malloc(1);
        if (empty) empty[0] = '\\0';
        return empty;
    }
    char* res = (char*)malloc((size_t)bestLen + 1);
    if (!res) return NULL;
    memcpy(res, source + bestStart, (size_t)bestLen);
    res[bestLen] = '\\0';
    return res;
}`,
          rust: `pub fn min_covering_substring(source: &str, required: &str) -> String {
    let s = source.as_bytes();
    let t = required.as_bytes();
    if t.is_empty() || s.len() < t.len() {
        return String::new();
    }

    let mut need = [0i32; 128];
    for &b in t {
        need[b as usize] += 1;
    }

    let mut left = 0usize;
    let mut missing = t.len();
    let mut best_start: Option<usize> = None;
    let mut best_len = usize::MAX;

    for right in 0..s.len() {
        let rc = s[right] as usize;
        if need[rc] > 0 {
            missing -= 1;
        }
        need[rc] -= 1;

        while missing == 0 {
            let len = right - left + 1;
            if len < best_len {
                best_len = len;
                best_start = Some(left);
            }
            let lc = s[left] as usize;
            need[lc] += 1;
            if need[lc] > 0 {
                missing += 1;
            }
            left += 1;
        }
    }

    match best_start {
        Some(st) => source[st..st + best_len].to_string(),
        None => String::new(),
    }
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "**Variable Sliding Window (ASCII Deficit)** হলো এই সমস্যার আদর্শ সমাধান—একটি মাত্র `need[128]` অ্যারে এবং `missing` কাউন্টার দিয়েই `O(n + m)` সময়ে নির্ভুল ফল মেলে।",
        en: "**Variable Sliding Window (ASCII Deficit)** is the canonical solution, combining a single `need[128]` table and a `missing` counter for `O(n + m)` speed and `O(1)` extra space.",
      },
      rows: [
        {
          label: "Expand From Every Start",
          time: "O(n * (n + m))",
          space: "O(1)",
          bestWhen: { bn: "অতি ছোট স্ট্রিংয়ে রেফারেন্স টেস্ট", en: "Reference oracle on tiny inputs" },
          verdict: { bn: "কেবল বেসলাইন", en: "Baseline only" },
        },
        {
          label: "Variable Sliding Window (ASCII Deficit)",
          time: "O(n + m)",
          space: "O(1)",
          bestWhen: { bn: "সব প্রোডাকশন ও ইন্টারভিউ ইনপুট", en: "All production and interview cases" },
          verdict: { bn: "প্রস্তাবিত সেরা", en: "Recommended optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "**ডুপ্লিকেট অক্ষর বাদ পড়া:** `Set` দিয়ে শুধু অনন্য অক্ষর চেক করলে `required = \"aabc\"` কেসে ভুল উত্তর আসবে—অবশ্যই ফ্রিকোয়েন্সি কাউন্ট ব্যবহার করতে হবে।",
        en: "**Ignoring character multiplicity:** Using a `Set` breaks on duplicate requirements like `required = \"aabc\"`; always track exact frequency counts.",
      },
      {
        bn: "**প্রতিবার সাবস্ট্রিং স্লাইস তৈরি করা:** লুপের ভেতরে `source.slice(left, right + 1)` করলে সময় `O(n^2)` হয়ে যেতে পারে; কেবল `(bestStart, bestLen)` রেখে একদম শেষে একবার স্লাইস করো।",
        en: "**Slicing inside the inner loop:** Calling `source.slice(...)` on every shrink can degrade runtime to `O(n^2)`; store only `(bestStart, bestLen)` and slice once at the end.",
      },
      {
        bn: "**কেস-সেন্সিটিভিটি উপেক্ষা করা:** `'A'` (65) আর `'a'` (97) সম্পূর্ণ আলাদা ASCII কোড—কখনো `toLowerCase()` কোরো না।",
        en: "**Breaking case sensitivity:** `'A'` (65) and `'a'` (97) are distinct ASCII characters; do not normalize casing.",
      },
    ],
    entryFn: "minCoveringSubstring",
    starterCode: {
      js: `function minCoveringSubstring(source, required) {
  // Return shortest substring of source covering all chars of required, or ""
  
}`,
      csharp: `public class Solution {
    public string MinCoveringSubstring(string source, string required) {
        return "";
    }
}`,
      c: `#include <stdlib.h>

char* minCoveringSubstring(const char* source, const char* required) {
    char* empty = (char*)malloc(1);
    if (empty) empty[0] = '\\0';
    return empty;
}`,
      rust: `pub fn min_covering_substring(source: &str, required: &str) -> String {
    String::new()
}`,
    },
    testCases: [
      {
        id: "mcs-1",
        inputDisplay: 'source = "ADOBECODEBANC", required = "ABC"',
        argsJson: '["ADOBECODEBANC", "ABC"]',
        expectedJson: '"BANC"',
        explanation: {
          bn: 'অনন্য ক্ষুদ্রতম আবরক সাবস্ট্রিং `"BANC"` (দৈর্ঘ্য `4`)।',
          en: 'Unique shortest covering window is `"BANC"` (length `4`).',
        },
      },
      {
        id: "mcs-2",
        inputDisplay: 'source = "xAAbBcCzA", required = "ABc"',
        argsJson: '["xAAbBcCzA", "ABc"]',
        expectedJson: '"AbBc"',
        explanation: {
          bn: 'কেস-সেন্সিটিভ ম্যাচ: `"AbBc"` দৈর্ঘ্য `4`, যেখানে `"BcCzA"` দৈর্ঘ্য `5`।',
          en: 'Case-sensitive check: `"AbBc"` (len `4`) uniquely beats `"BcCzA"` (len `5`).',
        },
      },
      {
        id: "mcs-3",
        inputDisplay: 'source = "aaabbcc", required = "aabc"',
        argsJson: '["aaabbcc", "aabc"]',
        expectedJson: '"aabbc"',
        explanation: {
          bn: 'দুটি `a`, একটি `b`, একটি `c` সহ একমাত্র ক্ষুদ্রতম উইন্ডো `"aabbc"`।',
          en: 'Multiplicity check: `"aabbc"` is the unique shortest window with two `a`s, one `b`, one `c`.',
        },
      },
      {
        id: "mcs-4",
        inputDisplay: 'source = "hello", required = "llz"',
        argsJson: '["hello", "llz"]',
        expectedJson: '""',
        explanation: {
          bn: '`z` অনুপস্থিত থাকায় কোনো বৈধ সাবস্ট্রিং নেই।',
          en: 'Missing `z` makes coverage impossible.',
        },
      },
      {
        id: "mcs-5",
        inputDisplay: 'source = "a", required = "a"',
        argsJson: '["a", "a"]',
        expectedJson: '"a"',
        explanation: {
          bn: 'এক অক্ষরের পূর্ণ ম্যাচ।',
          en: 'Single-character exact match.',
        },
      },
    ],
    relatedLessonSlug: "problem-solving-big-o",
  },

  // =========================================================================
  // #58 largest-histogram-span (Stack)
  // =========================================================================
  {
    slug: "largest-histogram-span",
    number: 58,
    patternId: "stack",
    difficulty: "Hard",
    rating: 1950,
    title: {
      bn: "হিস্টোগ্রামের বৃহত্তম আয়তক্ষেত্র",
      en: "Largest Histogram Span",
    },
    summary: {
      bn: "হিস্টোগ্রামের পাশাপাশি স্তম্ভগুলোর ভেতরে আঁকা যায় এমন সর্বোচ্চ ক্ষেত্রফলের আয়তক্ষেত্রটি মনোটোনিক স্ট্যাক দিয়ে O(n) সময়ে নির্ণয় করো।",
      en: "Find the largest rectangular area bounded by histogram bars in O(n) time using a monotonic stack.",
    },
    statement: [
      {
        bn: "একটি অ-ঋণাত্মক পূর্ণসংখ্যার অ্যারে `heights` দেওয়া আছে, যেখানে প্রতিটি উপাদান একটি হিস্টোগ্রামের `1` একক প্রস্থের স্তম্ভের উচ্চতা নির্দেশ করে।",
        en: "You are given an array of non-negative integers `heights` representing the heights of bars in a histogram where every bar has width `1`.",
      },
      {
        bn: "হিস্টোগ্রামের সীমার ভেতরে সম্পূর্ণভাবে অবস্থান করে এমন **সর্ববৃহৎ আয়তক্ষেত্রের ক্ষেত্রফল** রিটার্ন করো।",
        en: "Return the area of the **largest rectangle** that fits completely inside the histogram.",
      },
    ],
    examples: [
      {
        input: "heights = [2, 1, 5, 6, 2, 3]",
        output: "10",
        explanation: {
          bn: "সূচক `2` (`5`) ও সূচক `3` (`6`) মিলে `5` উচ্চতা ও `2` প্রস্থের আয়তক্ষেত্র তৈরি করে, যার ক্ষেত্রফল `5 * 2 = 10`।",
          en: "Bars at indices `2` (`5`) and `3` (`6`) form a `5 x 2 = 10` rectangle.",
        },
      },
      {
        input: "heights = [6, 2, 5, 4, 5, 1, 6]",
        output: "12",
        explanation: {
          bn: "সূচক `2..4` (`[5, 4, 5]`) অংশে `4` উচ্চতা ও `3` প্রস্থের আয়তক্ষেত্রের ক্ষেত্রফল `12`।",
          en: "Indices `2..4` (`[5, 4, 5]`) form a rectangle of height `4` and width `3`, giving `12`.",
        },
      },
      {
        input: "heights = [2, 4]",
        output: "4",
        explanation: {
          bn: "দ্বিতীয় স্তম্ভ একা `4 * 1 = 4` অথবা দুটি মিলে `2 * 2 = 4` ক্ষেত্রফল দেয়।",
          en: "Either bar `1` alone (`4 x 1`) or both bars together (`2 x 2`) gives area `4`.",
        },
      },
    ],
    constraints: [
      "0 <= heights.length <= 10^5",
      "0 <= heights[i] <= 10^4",
    ],
    hints: [
      {
        bn: "প্রতিটি স্তম্ভ `i`-কে আয়তক্ষেত্রের **সবচেয়ে নিচু উচ্চতা** ধরে ভাবো: এটি বামে ও ডানে ততদূর বিস্তৃত হতে পারে যতক্ষণ না তার চেয়ে ছোট কোনো স্তম্ভ সামনে পড়ে।",
        en: "Think of each bar `i` as the **limiting height** of a rectangle: it extends left and right until hitting the nearest strictly shorter bar on each side.",
      },
      {
        bn: "একটি মনোটোনিক ক্রমবর্ধমান স্ট্যাকে সূচক রাখো। বর্তমান উচ্চতা স্ট্যাকের শীর্ষের চেয়ে ছোট হলেই শীর্ষ স্তম্ভের ডান সীমানা ঠিক এখন (`i`) পাওয়া হয়ে গেছে!",
        en: "Keep bar indices in a monotonic increasing stack. When the current bar is shorter than the stack top, `i` is the exact right boundary for that top bar!",
      },
      {
        bn: "শীর্ষ পপ করার পর স্ট্যাকের নতুন শীর্ষ (অথবা স্ট্যাক খালি হলে `-1`) হলো ওই স্তম্ভের ঠিক বামের ছোট স্তম্ভ। শেষে একটি `0` উচ্চতার সেন্টিনেল পাস করলে স্ট্যাকে থাকা সব স্তম্ভ পরিষ্কারভাবে হিসাব হয়ে যায়।",
        en: "After popping the top, the new stack top (or `-1` if empty) is its nearest shorter bar to the left. Appending a sentinel height `0` at `i = n` flushes every remaining bar cleanly.",
      },
    ],
    breakdown: [
      {
        bn: "**মূল পর্যবেক্ষণ:** যেকোনো সর্বোচ্চ আয়তক্ষেত্রের উচ্চতা অবশ্যই তার ভেতরে থাকা কোনো একটি স্তম্ভের উচ্চতার সমান হবে।",
        en: "**Key observation:** Every optimal rectangle's height equals the height of at least one bar inside its span.",
      },
      {
        bn: "**বেসলাইন (Brute Force):** প্রতিটি জোড়া `[l..r]` পরীক্ষা করে চলমান `minHeight * (r - l + 1)` হিসাব করো। এটি `O(1)` মেমরিতে চলে কিন্তু সময় `O(n^2)`।",
        en: "**Brute-force baseline:** Evaluate every span `[l..r]` while maintaining `minHeight`, computing `minHeight * (r - l + 1)` in `O(n^2)` time and `O(1)` space.",
      },
      {
        bn: "**ডান ও বাম সীমানা এক পাসে (Optimal):** ক্রমবর্ধমান উচ্চতার সূচকগুলো স্ট্যাকে জমাও। যখনই `heights[i] < heights[stack.top]` হয়, শীর্ষ স্তম্ভ `h` আর ডানে বাড়তে পারবে না—তাই তার প্রস্থ `stack` খালি হলে `i`, নাহলে `i - stack.top - 1`।",
        en: "**Single-pass monotonic stack (Optimal):** Push indices of non-decreasing bars. Whenever `heights[i] < heights[stack.top]`, the popped bar's right boundary is `i` and its left boundary is the new stack top, yielding exact width in `O(1)`.",
      },
      {
        bn: "**অ্যামোর্টাইজড `O(n)` প্রমাণ:** প্রতিটি সূচক স্ট্যাকে ঠিক একবার পুশ হয় এবং সর্বোচ্চ একবার পপ হয়; ফলে মোট অপারেশন `<= 2n`।",
        en: "**Amortized `O(n)` guarantee:** Each bar index is pushed once and popped at most once, bounding total stack work to `<= 2n`.",
      },
    ],
    approaches: [
      {
        id: "brute-force",
        label: { bn: "সকল ব্যাপ্তির ন্যূনতম উচ্চতা স্ক্যান", en: "All-Spans Running Minimum" },
        badge: "Brute Force",
        intuition: {
          bn: "প্রতিটি শুরুর স্তম্ভ `l` থেকে ডানে `r` পর্যন্ত গিয়ে ন্যূনতম উচ্চতা ট্র্যাক করে সম্ভাব্য সব আয়তক্ষেত্রের ক্ষেত্রফল মাপো।",
          en: "For every starting bar `l`, sweep `r` rightward while maintaining the minimum bar height and updating the maximum area.",
        },
        steps: [
          { bn: "`best = 0` নাও।", en: "Initialize `best = 0`." },
          { bn: "`l = 0..n-1`-এর জন্য `minH = heights[l]` ধরে `r = l..n-1` চালাও।", en: "For each `l`, set `minH = heights[l]` and sweep `r` from `l` to `n - 1`." },
          { bn: "`minH = min(minH, heights[r])` এবং `best = max(best, minH * (r - l + 1))` আপডেট করো।", en: "Update `minH` and `best = max(best, minH * (r - l + 1))`." },
          { bn: "`best` রিটার্ন করো।", en: "Return `best`." },
        ],
        timeComplexity: "O(n^2)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "মোট `n(n+1)/2` টি সাব-রেঞ্জ পরীক্ষা করতে হয়।",
          en: "Evaluates all `n(n + 1) / 2` contiguous bar spans.",
        },
        spaceExplain: {
          bn: "কোনো স্ট্যাক বা অতিরিক্ত অ্যারে লাগে না।",
          en: "Uses only constant loop variables.",
        },
        pros: {
          bn: "অত্যন্ত সংক্ষিপ্ত এবং শূন্য অতিরিক্ত মেমরি।",
          en: "Trivial implementation with `O(1)` space.",
        },
        cons: {
          bn: "`n = 10^5`-এ দ্বিঘাত সময়ে টাইমআউট হয়।",
          en: "Times out on large histograms (`n = 10^5`).",
        },
        code: {
          js: `function largestHistogramSpan(heights) {
  let best = 0;
  for (let l = 0; l < heights.length; l++) {
    let minH = heights[l];
    for (let r = l; r < heights.length; r++) {
      if (heights[r] < minH) minH = heights[r];
      const area = minH * (r - l + 1);
      if (area > best) best = area;
    }
  }
  return best;
}`,
          csharp: `public int LargestHistogramSpan(int[] heights)
{
    int best = 0;
    for (int l = 0; l < heights.Length; l++)
    {
        int minH = heights[l];
        for (int r = l; r < heights.Length; r++)
        {
            if (heights[r] < minH) minH = heights[r];
            int area = minH * (r - l + 1);
            if (area > best) best = area;
        }
    }
    return best;
}`,
          c: `int largestHistogramSpan(const int* heights, int n) {
    int best = 0;
    for (int l = 0; l < n; l++) {
        int minH = heights[l];
        for (int r = l; r < n; r++) {
            if (heights[r] < minH) minH = heights[r];
            int area = minH * (r - l + 1);
            if (area > best) best = area;
        }
    }
    return best;
}`,
          rust: `pub fn largest_histogram_span(heights: &[i32]) -> i32 {
    let mut best = 0;
    for l in 0..heights.len() {
        let mut min_h = heights[l];
        for r in l..heights.len() {
            if heights[r] < min_h {
                min_h = heights[r];
            }
            let area = min_h * (r - l + 1) as i32;
            if area > best {
                best = area;
            }
        }
    }
    best
}`,
        },
      },
      {
        id: "monotonic-stack-optimal",
        label: { bn: "মনোটোনিক ক্রমবর্ধমান স্ট্যাক", en: "Monotonic Increasing Stack" },
        badge: "Optimal",
        intuition: {
          bn: "স্ট্যাকে ক্রমবর্ধমান উচ্চতার সূচক রেখে যখনই অপেক্ষাকৃত খাটো স্তম্ভ আসবে, তখনই শীর্ষ স্তম্ভগুলোর সর্বোচ্চ সম্ভাব্য আয়তক্ষেত্র চূড়ান্ত করে পপ করো।",
          en: "Maintain indices of non-decreasing heights on a stack; whenever a shorter bar arrives, pop taller bars and finalize their maximal rectangles immediately.",
        },
        steps: [
          { bn: "একটি খালি ইনডেক্স স্ট্যাক `stack` এবং `best = 0` নাও।", en: "Initialize an empty index stack `stack` and `best = 0`." },
          { bn: "`i = 0` থেকে `n` (সেন্টিনেলসহ) পর্যন্ত চালাও, যেখানে `curH = i === n ? 0 : heights[i]`।", en: "Loop `i` from `0` through `n` inclusive, setting `curH = i === n ? 0 : heights[i]`." },
          { bn: "যতক্ষণ স্ট্যাক খালি নয় এবং `heights[stack.top] > curH`: `top` পপ করো, `h = heights[top]`, `width = stack.empty ? i : i - stack.top - 1`, এবং `best = max(best, h * width)` আপডেট করো।", en: "While stack is non-empty and `heights[stack.top] > curH`: pop `top`, compute `width = stack.empty ? i : i - stack.top - 1`, and update `best`." },
          { bn: "`i` স্ট্যাকে পুশ করো এবং লুপ শেষে `best` রিটার্ন করো।", en: "Push `i` onto the stack and return `best` after the loop." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "প্রতিটি সূচক সর্বোচ্চ একবার পুশ ও একবার পপ হওয়ায় মোট সময় `O(n)`।",
          en: "Each bar index is pushed once and popped at most once, guaranteeing `O(n)` time.",
        },
        spaceExplain: {
          bn: "ক্রমবর্ধমান ইনপুটে স্ট্যাকে সর্বোচ্চ `n` টি সূচক জমা হতে পারে।",
          en: "In the worst case (strictly increasing heights), the stack holds `n` indices.",
        },
        pros: {
          bn: "এক পাসে `O(n)` গতি এবং সেন্টিনেল ট্রিকের কারণে কোড অত্যন্ত পরিচ্ছন্ন।",
          en: "Single-pass `O(n)` runtime with zero post-loop cleanup thanks to the sentinel.",
        },
        cons: {
          bn: "স্ট্যাক খালি হলে বাম সীমানা `-1`—এই প্রস্থ গণনাটি মনোযোগ দিয়ে বুঝতে হয়।",
          en: "Width formula when the stack becomes empty (`width = i`) requires careful attention.",
        },
        code: {
          js: `function largestHistogramSpan(heights) {
  const n = heights.length;
  const stack = [];
  let best = 0;

  for (let i = 0; i <= n; i++) {
    const curH = i === n ? 0 : heights[i];
    while (stack.length > 0 && heights[stack[stack.length - 1]] > curH) {
      const h = heights[stack.pop()];
      const width = stack.length === 0 ? i : i - stack[stack.length - 1] - 1;
      const area = h * width;
      if (area > best) best = area;
    }
    stack.push(i);
  }
  return best;
}`,
          csharp: `using System.Collections.Generic;

public int LargestHistogramSpan(int[] heights)
{
    int n = heights.Length;
    var stack = new Stack<int>();
    int best = 0;

    for (int i = 0; i <= n; i++)
    {
        int curH = i == n ? 0 : heights[i];
        while (stack.Count > 0 && heights[stack.Peek()] > curH)
        {
            int h = heights[stack.Pop()];
            int width = stack.Count == 0 ? i : i - stack.Peek() - 1;
            int area = h * width;
            if (area > best) best = area;
        }
        stack.Push(i);
    }
    return best;
}`,
          c: `#include <stdlib.h>

int largestHistogramSpan(const int* heights, int n) {
    if (n <= 0) return 0;
    int* stack = (int*)malloc((size_t)(n + 1) * sizeof(int));
    if (!stack) return 0;

    int top = -1;
    int best = 0;
    for (int i = 0; i <= n; i++) {
        int curH = (i == n) ? 0 : heights[i];
        while (top >= 0 && heights[stack[top]] > curH) {
            int h = heights[stack[top--]];
            int width = (top < 0) ? i : (i - stack[top] - 1);
            int area = h * width;
            if (area > best) best = area;
        }
        stack[++top] = i;
    }

    free(stack);
    return best;
}`,
          rust: `pub fn largest_histogram_span(heights: &[i32]) -> i32 {
    let n = heights.len();
    let mut stack: Vec<usize> = Vec::with_capacity(n + 1);
    let mut best = 0;

    for i in 0..=n {
        let cur_h = if i == n { 0 } else { heights[i] };
        while let Some(&top_idx) = stack.last() {
            if heights[top_idx] > cur_h {
                stack.pop();
                let h = heights[top_idx];
                let width = match stack.last() {
                    None => i,
                    Some(&left_idx) => i - left_idx - 1,
                };
                let area = h * width as i32;
                if area > best {
                    best = area;
                }
            } else {
                break;
            }
        }
        stack.push(i);
    }
    best
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "**Monotonic Increasing Stack** এক পাসে প্রতিটি স্তম্ভের বাম ও ডান ক্ষুদ্রতর সীমানা বের করে `O(n)` সময়ে উত্তর দেয়—এটি `Maximal Rectangle`-এর মতো 2D সমস্যারও ভিত্তি।",
        en: "**Monotonic Increasing Stack** resolves both left and right smaller boundaries in a single `O(n)` pass and serves as the building block for 2D maximal rectangle problems.",
      },
      rows: [
        {
          label: "All-Spans Running Minimum",
          time: "O(n^2)",
          space: "O(1)",
          bestWhen: { bn: "অতি ছোট ইনপুটে যাচাই", en: "Quick verification on tiny arrays" },
          verdict: { bn: "কেবল বেসলাইন", en: "Baseline only" },
        },
        {
          label: "Monotonic Increasing Stack",
          time: "O(n)",
          space: "O(n)",
          bestWhen: { bn: "সব বড় হিস্টোগ্রাম ও ইন্টারভিউ", en: "All large histograms and interviews" },
          verdict: { bn: "প্রস্তাবিত সেরা", en: "Recommended optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "**শেষে স্ট্যাক ফ্লাশ না করা:** পুরো অ্যারে ক্রমবর্ধমান (যেমন `[1, 2, 3, 4]`) হলে লুপ শেষে স্ট্যাকে সব সূচক রয়ে যায়; `i === n`-এ `curH = 0` সেন্টিনেল না চালালে উত্তর `0` চলে আসবে!",
        en: "**Forgetting to flush remaining bars:** On increasing arrays like `[1, 2, 3, 4]`, nothing pops during `0..n-1`; always run a sentinel step at `i = n` with height `0`.",
      },
      {
        bn: "**ভুল প্রস্থ সূত্র:** স্ট্যাক থেকে `top` পপ করার পর প্রস্থ হবে `i - stack.peek() - 1` (যেহেতু উভয় প্রান্তের ছোট স্তম্ভ বাদ যাবে), `i - top` নয়—কারণ `top`-এর বামেও সমান বা উঁচু স্তম্ভ থাকতে পারে।",
        en: "**Using `i - top` instead of `i - newTop - 1`:** Bars popped earlier to the left of `top` were taller than `heights[top]` and still belong to its rectangle, so the true left boundary is the new stack top.",
      },
    ],
    entryFn: "largestHistogramSpan",
    starterCode: {
      js: `function largestHistogramSpan(heights) {
  // Return the largest rectangular area inside the histogram
  
}`,
      csharp: `public class Solution {
    public int LargestHistogramSpan(int[] heights) {
        return 0;
    }
}`,
      c: `int largestHistogramSpan(const int* heights, int n) {
    return 0;
}`,
      rust: `pub fn largest_histogram_span(heights: &[i32]) -> i32 {
    0
}`,
    },
    testCases: [
      {
        id: "lhs-1",
        inputDisplay: "heights = [2, 1, 5, 6, 2, 3]",
        argsJson: "[[2, 1, 5, 6, 2, 3]]",
        expectedJson: "10",
        explanation: {
          bn: "`[5, 6]` অংশে `5 * 2 = 10`।",
          en: "Bars `[5, 6]` yield `5 * 2 = 10`.",
        },
      },
      {
        id: "lhs-2",
        inputDisplay: "heights = [2, 4]",
        argsJson: "[[2, 4]]",
        expectedJson: "4",
        explanation: {
          bn: "সর্বোচ্চ ক্ষেত্রফল `4` (ক্রমবর্ধমান স্ট্যাক ফ্লাশ পরীক্ষা)।",
          en: "Tests sentinel flush on strictly increasing bars (`area = 4`).",
        },
      },
      {
        id: "lhs-3",
        inputDisplay: "heights = [6, 2, 5, 4, 5, 1, 6]",
        argsJson: "[[6, 2, 5, 4, 5, 1, 6]]",
        expectedJson: "12",
        explanation: {
          bn: "`[5, 4, 5]`-এ `4 * 3 = 12`।",
          en: "Span `[5, 4, 5]` produces `4 * 3 = 12`.",
        },
      },
      {
        id: "lhs-4",
        inputDisplay: "heights = [0, 0, 0]",
        argsJson: "[[0, 0, 0]]",
        expectedJson: "0",
        explanation: {
          bn: "সব স্তম্ভ `0` উচ্চতার হলে ক্ষেত্রফল `0`।",
          en: "All-zero histogram has area `0`.",
        },
      },
      {
        id: "lhs-5",
        inputDisplay: "heights = [5, 5, 5, 5]",
        argsJson: "[[5, 5, 5, 5]]",
        expectedJson: "20",
        explanation: {
          bn: "সমান উচ্চতার `4` টি স্তম্ভে `5 * 4 = 20`।",
          en: "Uniform plateau of four bars yields `5 * 4 = 20`.",
        },
      },
    ],
    relatedLessonSlug: "stack-vs-heap",
  },

  // =========================================================================
  // #59 median-two-sorted-feeds (Binary Search)
  // =========================================================================
  {
    slug: "median-two-sorted-feeds",
    number: 59,
    patternId: "binary-search",
    difficulty: "Hard",
    rating: 2100,
    title: {
      bn: "দুই সর্টেড ফিডের মধ্যমা",
      en: "Median of Two Sorted Feeds",
    },
    summary: {
      bn: "দুটি সর্ট করা সংখ্যার অ্যারে একত্র না করেই O(log min(m, n)) সময়ে তাদের সঠিক মধ্যমা (median) নির্ণয় করো।",
      en: "Compute the exact median of two sorted numeric arrays in O(log min(m, n)) time without merging them.",
    },
    statement: [
      {
        bn: "ছোট থেকে বড় ক্রমে সাজানো দুটি পূর্ণসংখ্যার অ্যারে `a` (দৈর্ঘ্য `m`) এবং `b` (দৈর্ঘ্য `n`) দেওয়া আছে, যেখানে `m + n >= 1`।",
        en: "You are given two sorted integer arrays `a` (length `m`) and `b` (length `n`) in non-decreasing order, with `m + n >= 1`.",
      },
      {
        bn: "দুটি অ্যারে একসাথে সর্ট করলে যে সম্মিলিত ধারা পাওয়া যেত, তার সঠিক **মধ্যমা (median)** রিটার্ন করো। মোট উপাদান বিজোড় হলে মাঝের সংখ্যাটি, আর জোড় হলে মাঝের দুটি সংখ্যার গড় (যেমন `2.5`) রিটার্ন করতে হবে। অপ্টিমাল সমাধানের লক্ষ্য সময় **`O(log min(m, n))`**।",
        en: "Return the exact **median** of the combined sorted sequence: the middle value if `m + n` is odd, or the exact average of the two middle values (e.g., `2.5`) if `m + n` is even. Target optimal time is **`O(log min(m, n))`**.",
      },
    ],
    examples: [
      {
        input: "a = [1, 3], b = [2]",
        output: "2",
        explanation: {
          bn: "একত্রিত সর্টেড ধারা `[1, 2, 3]`—মধ্যের উপাদান `2`।",
          en: "Combined sorted sequence is `[1, 2, 3]`, whose median is `2`.",
        },
      },
      {
        input: "a = [1, 2], b = [3, 4]",
        output: "2.5",
        explanation: {
          bn: "একত্রিত ধারা `[1, 2, 3, 4]`—মাঝের দুটি মান `2` ও `3`-এর গড় `(2 + 3) / 2 = 2.5`।",
          en: "Combined sequence is `[1, 2, 3, 4]`, so the median is `(2 + 3) / 2 = 2.5`.",
        },
      },
      {
        input: "a = [], b = [7]",
        output: "7",
        explanation: {
          bn: "একটি অ্যারে খালি হলেও মোট দৈর্ঘ্য `1`, তাই মধ্যমা `7`।",
          en: "One array may be empty; the single element `7` is the median.",
        },
      },
    ],
    constraints: [
      "0 <= a.length, b.length <= 10^5",
      "1 <= a.length + b.length <= 2 * 10^5",
      "-10^9 <= a[i], b[j] <= 10^9",
    ],
    hints: [
      {
        bn: "মধ্যমা বের করতে পুরো অ্যারে মার্জ করা জরুরি নয়—শুধু সম্মিলিত উপাদানগুলোকে ঠিক অর্ধেক-অর্ধেক দুটি ভাগে (বাম অর্ধেক <= ডান অর্ধেক) ভাগ করলেই চলে।",
        en: "Finding the median only requires partitioning all elements into a left half and a right half such that every left value is <= every right value.",
      },
      {
        bn: "ছোট অ্যারে `a` থেকে `i` টি উপাদান বাম অর্ধেকে নিলে, `b` থেকে স্বয়ংক্রিয়ভাবে `j = floor((m + n + 1) / 2) - i` টি উপাদান বাম অর্ধেকে নিতে হবে।",
        en: "Once you pick `i` elements from the smaller array `a` for the left half, `b` must contribute exactly `j = floor((m + n + 1) / 2) - i` elements.",
      },
      {
        bn: "বৈধ বিভাজনের শর্ত: `aLeft <= bRight` এবং `bLeft <= aRight`। `aLeft > bRight` হলে `i` কমাও (`high = i - 1`), নাহলে `i` বাড়াও (`low = i + 1`)।",
        en: "A partition is valid iff `aLeft <= bRight` and `bLeft <= aRight`. If `aLeft > bRight`, shrink `i` (`high = i - 1`); otherwise raise `i` (`low = i + 1`).",
      },
    ],
    breakdown: [
      {
        bn: "**বেসলাইন (Brute Force):** মার্জ সর্টের মার্জ ধাপ চালিয়ে একটি `m + n` দৈর্ঘ্যের অ্যারে বানাও এবং মাঝের সূচক পড়ো। সময় `O(m + n)`, মেমরি `O(m + n)`।",
        en: "**Brute-force baseline:** Run a standard two-pointer merge into an array of size `m + n` and index the middle. Time `O(m + n)`, space `O(m + n)`.",
      },
      {
        bn: "**মেমরি হ্রাস (Better):** নতুন অ্যারে না বানিয়ে দুটি পয়েন্টার ঠিক `floor((m + n) / 2)` ধাপ চালিয়ে শেষ দুটি মান (`prev`, `curr`) ধরে রাখো—সময় `O(m + n)`, মেমরি `O(1)`।",
        en: "**Constant-space halfway scan (Better):** Advance two pointers only halfway while tracking `prev` and `curr`, eliminating the `O(m + n)` buffer.",
      },
      {
        bn: "**পার্টিশন বাইনারি সার্চ (Optimal):** সবসময় ছোট অ্যারে `a`-এর ওপর `0..m` পরিসরে কাটিং পয়েন্ট `i` বাইনারি সার্চ করো। এতে `j = half - i` কখনোই `b`-এর সীমা অতিক্রম করে না।",
        en: "**Partition binary search (Optimal):** Binary search cut position `i` in `[0, m]` on the smaller array `a`. Because `m <= n`, `j = half - i` is guaranteed within `[0, n]`.",
      },
      {
        bn: "**প্রান্তিক সীমা (Sentinel ±Infinity):** `i = 0` হলে `aLeft = -Infinity`, `i = m` হলে `aRight = +Infinity` (এবং `b`-এর জন্য একই)—ফলে সব এজ কেস একটিমাত্র শর্তেই মিটে যায়।",
        en: "**Boundary sentinels:** Treat out-of-bounds left values as `-Infinity` and right values as `+Infinity` so empty partitions work seamlessly without special branches.",
      },
    ],
    approaches: [
      {
        id: "brute-merge",
        label: { bn: "সম্পূর্ণ টু-পয়েন্টার মার্জ", en: "Full Two-Pointer Merge" },
        badge: "Brute Force",
        intuition: {
          bn: "দুটি সর্টেড অ্যারে মার্জ করে একটি একক সর্টেড অ্যারে বানিয়ে তার মাঝের উপাদান(গুলো) নাও।",
          en: "Merge both sorted arrays into one combined sorted array and read its middle element(s).",
        },
        steps: [
          { bn: "দুটি পয়েন্টার `p = 0`, `q = 0` নিয়ে `merged` অ্যারে পূর্ণ করো।", en: "Merge `a` and `b` into `merged` using two pointers `p` and `q`." },
          { bn: "`total = m + n` এবং `mid = floor(total / 2)` হিসাব করো।", en: "Compute `total = m + n` and `mid = floor(total / 2)`." },
          { bn: "`total` বিজোড় হলে `merged[mid]`, জোড় হলে `(merged[mid - 1] + merged[mid]) / 2` রিটার্ন করো।", en: "Return `merged[mid]` if `total` is odd, else `(merged[mid - 1] + merged[mid]) / 2`." },
        ],
        timeComplexity: "O(m + n)",
        spaceComplexity: "O(m + n)",
        timeExplain: {
          bn: "প্রতিটি উপাদান ঠিক একবার `merged` অ্যারেতে কপি হয়।",
          en: "Copies every element from both inputs once.",
        },
        spaceExplain: {
          bn: "`m + n` আকারের নতুন অ্যারে তৈরি করতে হয়।",
          en: "Allocates a merged array of length `m + n`.",
        },
        pros: {
          bn: "সবচেয়ে সহজবোধ্য এবং এজ কেস হ্যান্ডেল করা সহজ।",
          en: "Trivial to write and reason about.",
        },
        cons: {
          bn: "রৈখিক সময় ও রৈখিক অতিরিক্ত মেমরি নেয়।",
          en: "Linear time and linear extra memory.",
        },
        code: {
          js: `function medianTwoFeeds(a, b) {
  const merged = [];
  let i = 0;
  let j = 0;

  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) merged.push(a[i++]);
    else merged.push(b[j++]);
  }
  while (i < a.length) merged.push(a[i++]);
  while (j < b.length) merged.push(b[j++]);

  const total = merged.length;
  const mid = Math.floor(total / 2);
  if (total % 2 === 1) return merged[mid];
  return (merged[mid - 1] + merged[mid]) / 2;
}`,
          csharp: `public double MedianTwoFeeds(int[] a, int[] b)
{
    int[] merged = new int[a.Length + b.Length];
    int i = 0, j = 0, k = 0;

    while (i < a.Length && j < b.Length)
        merged[k++] = a[i] <= b[j] ? a[i++] : b[j++];
    while (i < a.Length) merged[k++] = a[i++];
    while (j < b.Length) merged[k++] = b[j++];

    int total = merged.Length;
    int mid = total / 2;
    if (total % 2 == 1) return merged[mid];
    return ((double)merged[mid - 1] + merged[mid]) / 2.0;
}`,
          c: `#include <stdlib.h>

double medianTwoFeeds(const int* a, int m, const int* b, int n) {
    int total = m + n;
    int* merged = (int*)malloc((size_t)total * sizeof(int));
    if (!merged) return 0.0;

    int i = 0, j = 0, k = 0;
    while (i < m && j < n) {
        merged[k++] = (a[i] <= b[j]) ? a[i++] : b[j++];
    }
    while (i < m) merged[k++] = a[i++];
    while (j < n) merged[k++] = b[j++];

    int mid = total / 2;
    double ans = (total % 2 == 1)
        ? (double)merged[mid]
        : ((double)merged[mid - 1] + (double)merged[mid]) / 2.0;

    free(merged);
    return ans;
}`,
          rust: `pub fn median_two_feeds(a: &[i32], b: &[i32]) -> f64 {
    let mut merged = Vec::with_capacity(a.len() + b.len());
    let (mut i, mut j) = (0, 0);

    while i < a.len() && j < b.len() {
        if a[i] <= b[j] {
            merged.push(a[i]);
            i += 1;
        } else {
            merged.push(b[j]);
            j += 1;
        }
    }
    merged.extend_from_slice(&a[i..]);
    merged.extend_from_slice(&b[j..]);

    let total = merged.len();
    let mid = total / 2;
    if total % 2 == 1 {
        merged[mid] as f64
    } else {
        (merged[mid - 1] as f64 + merged[mid] as f64) / 2.0
    }
}`,
        },
      },
      {
        id: "halfway-two-pointers",
        label: { bn: "অর্ধেক দূরত্বের টু-পয়েন্টার", en: "Halfway Two-Pointer Scan" },
        badge: "Better",
        intuition: {
          bn: "পুরো অ্যারে সংরক্ষণ না করে কেবল মাঝের সূচক পর্যন্ত এগিয়ে সর্বশেষ দুটি মান রেখে দিলেই মধ্যমা পাওয়া যায়।",
          en: "Avoid allocating a merged array by stepping two pointers up to index `floor((m + n) / 2)` and remembering only the last two values.",
        },
        steps: [
          { bn: "`total = m + n`, `steps = floor(total / 2)` এবং `prev = 0, curr = 0` নাও।", en: "Set `total = m + n`, `steps = floor(total / 2)`, and `prev = 0, curr = 0`." },
          { bn: "`0` থেকে `steps` পর্যন্ত লুপে `prev = curr` রেখে দুটি অ্যারের ছোট বর্তমান মানটি `curr`-এ নাও।", en: "For `0..=steps`, shift `prev = curr` and pick the smaller front element into `curr`." },
          { bn: "`total` বিজোড় হলে `curr`, জোড় হলে `(prev + curr) / 2` রিটার্ন করো।", en: "Return `curr` if `total` is odd, else `(prev + curr) / 2`." },
        ],
        timeComplexity: "O(m + n)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "সম্মিলিত দৈর্ঘ্যের অর্ধেক ধাপ পর্যন্ত লুপ চলে, যা অ্যাসিম্পটোটিকভাবে `O(m + n)`।",
          en: "Iterates through half of the combined length, which is `O(m + n)`.",
        },
        spaceExplain: {
          bn: "কোনো অতিরিক্ত অ্যারে ছাড়াই ধ্রুব মেমরি।",
          en: "Constant `O(1)` extra space with no heap allocation.",
        },
        pros: {
          bn: "`O(1)` মেমরি এবং বাইনারি সার্চের চেয়ে অনেক সহজ কোড।",
          en: "`O(1)` memory with much simpler edge handling than binary search.",
        },
        cons: {
          bn: "এখনো রৈখিক `O(m + n)` সময় নেয়, `O(log min(m, n))` নয়।",
          en: "Still linear time rather than logarithmic.",
        },
        code: {
          js: `function medianTwoFeeds(a, b) {
  const total = a.length + b.length;
  const steps = Math.floor(total / 2);
  let i = 0;
  let j = 0;
  let prev = 0;
  let curr = 0;

  for (let s = 0; s <= steps; s++) {
    prev = curr;
    if (i < a.length && (j >= b.length || a[i] <= b[j])) {
      curr = a[i++];
    } else {
      curr = b[j++];
    }
  }
  return total % 2 === 1 ? curr : (prev + curr) / 2;
}`,
          csharp: `public double MedianTwoFeeds(int[] a, int[] b)
{
    int total = a.Length + b.Length;
    int steps = total / 2;
    int i = 0, j = 0;
    int prev = 0, curr = 0;

    for (int s = 0; s <= steps; s++)
    {
        prev = curr;
        if (i < a.Length && (j >= b.Length || a[i] <= b[j]))
            curr = a[i++];
        else
            curr = b[j++];
    }
    return total % 2 == 1 ? curr : ((double)prev + curr) / 2.0;
}`,
          c: `double medianTwoFeeds(const int* a, int m, const int* b, int n) {
    int total = m + n;
    int steps = total / 2;
    int i = 0, j = 0;
    int prev = 0, curr = 0;

    for (int s = 0; s <= steps; s++) {
        prev = curr;
        if (i < m && (j >= n || a[i] <= b[j])) {
            curr = a[i++];
        } else {
            curr = b[j++];
        }
    }
    return (total % 2 == 1) ? (double)curr : ((double)prev + (double)curr) / 2.0;
}`,
          rust: `pub fn median_two_feeds(a: &[i32], b: &[i32]) -> f64 {
    let total = a.len() + b.len();
    let steps = total / 2;
    let (mut i, mut j) = (0usize, 0usize);
    let (mut prev, mut curr) = (0i32, 0i32);

    for _ in 0..=steps {
        prev = curr;
        if i < a.len() && (j >= b.len() || a[i] <= b[j]) {
            curr = a[i];
            i += 1;
        } else {
            curr = b[j];
            j += 1;
        }
    }
    if total % 2 == 1 {
        curr as f64
    } else {
        (prev as f64 + curr as f64) / 2.0
    }
}`,
        },
      },
      {
        id: "partition-binary-search",
        label: { bn: "পার্টিশন বাইনারি সার্চ", en: "Partition Binary Search" },
        badge: "Optimal",
        intuition: {
          bn: "ছোট অ্যারের ওপর বাইনারি সার্চ করে এমন একটি বিভাজন `(i, j)` খোঁজো যেখানে বাম অর্ধেকের সব মান ডান অর্ধেকের সব মানের চেয়ে ছোট বা সমান হয়।",
          en: "Binary search the cut index `i` on the shorter array so that the combined left half (`i + j` elements) is completely `<=` the combined right half.",
        },
        steps: [
          { bn: "`a.length > b.length` হলে `a` ও `b` অদলবদল করো যাতে `m <= n` হয়।", en: "Swap `a` and `b` if `a.length > b.length` so `m <= n`." },
          { bn: "`half = floor((m + n + 1) / 2)` এবং `low = 0, high = m` নাও।", en: "Set `half = floor((m + n + 1) / 2)` and search `i` in `[0, m]`." },
          { bn: "`i = floor((low + high) / 2)`, `j = half - i` নিয়ে `aLeft, aRight, bLeft, bRight` বের করো (সীমার বাইরে `±Infinity`)।", en: "Compute `j = half - i` and boundary values `aLeft, aRight, bLeft, bRight` using `±Infinity` sentinels." },
          { bn: "`aLeft <= bRight && bLeft <= aRight` হলে বিজোড়ে `max(aLeft, bLeft)` আর জোড়ে `(max(aLeft, bLeft) + min(aRight, bRight)) / 2` রিটার্ন করো। নাহলে `aLeft > bRight` হলে `high = i - 1`, নয়তো `low = i + 1`।", en: "If `aLeft <= bRight && bLeft <= aRight`, return the exact median; else move `high = i - 1` when `aLeft > bRight` or `low = i + 1` otherwise." },
        ],
        timeComplexity: "O(log min(m, n))",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "বাইনারি সার্চ কেবল ছোট অ্যারের `[0, min(m, n)]` পরিসরে চলে, প্রতিটি ধাপে সার্চ স্পেস অর্ধেক হয়।",
          en: "Binary search halves the `[0, min(m, n)]` range on every iteration.",
        },
        spaceExplain: {
          bn: "মাত্র কয়েকটি সূচক ও সীমানা ভেরিয়েবল—শূন্য অতিরিক্ত মেমরি।",
          en: "Uses only constant scalar variables.",
        },
        pros: {
          bn: "লগারিদমিক সময় ও ধ্রুব মেমরি—দুটি বিশাল সর্টেড ফিডের জন্যও তাৎক্ষণিক।",
          en: "Logarithmic time and `O(1)` space even on huge sorted feeds.",
        },
        cons: {
          bn: "অফ-বাই-ওয়ান (`half = (m + n + 1) / 2`, `i in [0, m]`) সূক্ষ্ম, তাই প্রান্তিক কেস সাবধানে যাচাই করতে হয়।",
          en: "Requires careful index math (`i` ranges over `0..=m`, not `0..m-1`).",
        },
        code: {
          js: `function medianTwoFeeds(a, b) {
  if (a.length > b.length) return medianTwoFeeds(b, a);

  const m = a.length;
  const n = b.length;
  const half = Math.floor((m + n + 1) / 2);
  let low = 0;
  let high = m;

  while (low <= high) {
    const i = Math.floor((low + high) / 2);
    const j = half - i;

    const aLeft = i === 0 ? -Infinity : a[i - 1];
    const aRight = i === m ? Infinity : a[i];
    const bLeft = j === 0 ? -Infinity : b[j - 1];
    const bRight = j === n ? Infinity : b[j];

    if (aLeft <= bRight && bLeft <= aRight) {
      if ((m + n) % 2 === 1) {
        return Math.max(aLeft, bLeft);
      }
      return (Math.max(aLeft, bLeft) + Math.min(aRight, bRight)) / 2;
    } else if (aLeft > bRight) {
      high = i - 1;
    } else {
      low = i + 1;
    }
  }
  return 0;
}`,
          csharp: `using System;

public double MedianTwoFeeds(int[] a, int[] b)
{
    if (a.Length > b.Length) return MedianTwoFeeds(b, a);

    int m = a.Length;
    int n = b.Length;
    int half = (m + n + 1) / 2;
    int low = 0, high = m;

    while (low <= high)
    {
        int i = low + (high - low) / 2;
        int j = half - i;

        long aLeft = i == 0 ? long.MinValue : a[i - 1];
        long aRight = i == m ? long.MaxValue : a[i];
        long bLeft = j == 0 ? long.MinValue : b[j - 1];
        long bRight = j == n ? long.MaxValue : b[j];

        if (aLeft <= bRight && bLeft <= aRight)
        {
            if ((m + n) % 2 == 1)
                return (double)Math.Max(aLeft, bLeft);
            return ((double)Math.Max(aLeft, bLeft) + Math.Min(aRight, bRight)) / 2.0;
        }
        else if (aLeft > bRight)
        {
            high = i - 1;
        }
        else
        {
            low = i + 1;
        }
    }
    return 0.0;
}`,
          c: `#include <limits.h>
#include <stdint.h>

double medianTwoFeeds(const int* a, int m, const int* b, int n) {
    if (m > n) return medianTwoFeeds(b, n, a, m);

    int half = (m + n + 1) / 2;
    int low = 0, high = m;

    while (low <= high) {
        int i = low + (high - low) / 2;
        int j = half - i;

        int64_t aLeft = (i == 0) ? INT64_MIN : (int64_t)a[i - 1];
        int64_t aRight = (i == m) ? INT64_MAX : (int64_t)a[i];
        int64_t bLeft = (j == 0) ? INT64_MIN : (int64_t)b[j - 1];
        int64_t bRight = (j == n) ? INT64_MAX : (int64_t)b[j];

        if (aLeft <= bRight && bLeft <= aRight) {
            int64_t maxL = aLeft > bLeft ? aLeft : bLeft;
            if ((m + n) % 2 == 1) {
                return (double)maxL;
            }
            int64_t minR = aRight < bRight ? aRight : bRight;
            return ((double)maxL + (double)minR) / 2.0;
        } else if (aLeft > bRight) {
            high = i - 1;
        } else {
            low = i + 1;
        }
    }
    return 0.0;
}`,
          rust: `pub fn median_two_feeds(a: &[i32], b: &[i32]) -> f64 {
    if a.len() > b.len() {
        return median_two_feeds(b, a);
    }

    let m = a.len();
    let n = b.len();
    let half = (m + n + 1) / 2;
    let mut low = 0usize;
    let mut high = m;

    while low <= high {
        let i = low + (high - low) / 2;
        let j = half - i;

        let a_left = if i == 0 { i64::MIN } else { a[i - 1] as i64 };
        let a_right = if i == m { i64::MAX } else { a[i] as i64 };
        let b_left = if j == 0 { i64::MIN } else { b[j - 1] as i64 };
        let b_right = if j == n { i64::MAX } else { b[j] as i64 };

        if a_left <= b_right && b_left <= a_right {
            let max_l = a_left.max(b_left) as f64;
            if (m + n) % 2 == 1 {
                return max_l;
            }
            let min_r = a_right.min(b_right) as f64;
            return (max_l + min_r) / 2.0;
        } else if a_left > b_right {
            high = i - 1;
        } else {
            low = i + 1;
        }
    }
    0.0
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "**Partition Binary Search** হলো প্রকৃত অপ্টিমাল `O(log min(m, n))` সমাধান। ইন্টারভিউয়ে ছোট অ্যারের ওপর সার্চ নিশ্চিত করা ও `±Infinity` সেন্টিনেল ব্যবহার করলে কোড নির্ভুল থাকে।",
        en: "**Partition Binary Search** achieves the gold-standard `O(log min(m, n))` time and `O(1)` space. Always binary-search the shorter array and use `±Infinity` (or `i64::MIN/MAX`) boundary sentinels.",
      },
      rows: [
        {
          label: "Full Two-Pointer Merge",
          time: "O(m + n)",
          space: "O(m + n)",
          bestWhen: { bn: "সহজ রেফারেন্স ইমপ্লিমেন্টেশন", en: "Simple reference oracle" },
          verdict: { bn: "কেবল বেসলাইন", en: "Baseline only" },
        },
        {
          label: "Halfway Two-Pointer Scan",
          time: "O(m + n)",
          space: "O(1)",
          bestWhen: { bn: "মাঝারি ডেটা ও সহজ কোড চাইলে", en: "Moderate inputs prioritizing simplicity" },
          verdict: { bn: "ভালো বিকল্প", en: "Good alternative" },
        },
        {
          label: "Partition Binary Search",
          time: "O(log min(m, n))",
          space: "O(1)",
          bestWhen: { bn: "বড় সর্টেড ফিড ও লগারিদমিক চাহিদা", en: "Large sorted feeds requiring O(log min(m, n))" },
          verdict: { bn: "প্রস্তাবিত সেরা", en: "Recommended optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "**বড় অ্যারেতে বাইনারি সার্চ চালানো:** `m > n` অবস্থায় `a`-এর ওপর সার্চ করলে `j = half - i` ঋণাত্মক বা `> n` হয়ে আউট-অফ-বাউন্ডস ক্র্যাশ করবে—শুরুতেই ছোট অ্যারেটিকে `a` বানাও।",
        en: "**Searching the longer array:** If `m > n`, `j = half - i` can fall outside `[0, n]` and crash; always swap so `a.length <= b.length`.",
      },
      {
        bn: "**পূর্ণসংখ্যা গড়ে ওভারফ্লো বা ট্রাংকেশন:** C/C#-এ `(maxL + minR) / 2` লিখলে ইন্টিজার ডিভিশনে `.5` হারিয়ে যাবে এবং বড় মানের যোগে 32-বিট ওভারফ্লো হবে; `double`-এ কাস্ট করে `2.0` দিয়ে ভাগ করো।",
        en: "**Integer division truncation:** Dividing by integer `2` drops the `.5` fractional part in C/C#/Rust; convert to `double`/`f64` and divide by `2.0`.",
      },
    ],
    entryFn: "medianTwoFeeds",
    starterCode: {
      js: `function medianTwoFeeds(a, b) {
  // Return the exact median of sorted arrays a and b in O(log min(m, n)) time
  
}`,
      csharp: `public class Solution {
    public double MedianTwoFeeds(int[] a, int[] b) {
        return 0.0;
    }
}`,
      c: `double medianTwoFeeds(const int* a, int m, const int* b, int n) {
    return 0.0;
}`,
      rust: `pub fn median_two_feeds(a: &[i32], b: &[i32]) -> f64 {
    0.0
}`,
    },
    testCases: [
      {
        id: "mtf-1",
        inputDisplay: "a = [1, 3], b = [2]",
        argsJson: "[[1, 3], [2]]",
        expectedJson: "2",
        explanation: {
          bn: "বিজোড় মোট দৈর্ঘ্য `3`, মধ্যের মান `2`।",
          en: "Odd total length `3`; middle element is `2`.",
        },
      },
      {
        id: "mtf-2",
        inputDisplay: "a = [1, 2], b = [3, 4]",
        argsJson: "[[1, 2], [3, 4]]",
        expectedJson: "2.5",
        explanation: {
          bn: "জোড় মোট দৈর্ঘ্য `4`; `(2 + 3) / 2 = 2.5`।",
          en: "Even total length `4`; `(2 + 3) / 2 = 2.5`.",
        },
      },
      {
        id: "mtf-3",
        inputDisplay: "a = [], b = [7]",
        argsJson: "[[], [7]]",
        expectedJson: "7",
        explanation: {
          bn: "একটি অ্যারে খালি থাকলে অন্যটির মধ্যমা `7`।",
          en: "Empty first array with single-element second array yields `7`.",
        },
      },
      {
        id: "mtf-4",
        inputDisplay: "a = [-10, -3, 0, 5], b = [-4, -1, 2, 8, 9]",
        argsJson: "[[-10, -3, 0, 5], [-4, -1, 2, 8, 9]]",
        expectedJson: "0",
        explanation: {
          bn: "সম্মিলিত `[-10, -4, -3, -1, 0, 2, 5, 8, 9]`-এর মাঝের মান `0`।",
          en: "Combined sorted sequence of length `9` has median `0`.",
        },
      },
      {
        id: "mtf-5",
        inputDisplay: "a = [1, 5, 9, 10], b = [2, 3, 4, 6]",
        argsJson: "[[1, 5, 9, 10], [2, 3, 4, 6]]",
        expectedJson: "4.5",
        explanation: {
          bn: "সম্মিলিত `[1, 2, 3, 4, 5, 6, 9, 10]`-এর মধ্যমা `(4 + 5) / 2 = 4.5`।",
          en: "Interleaved even-length arrays give `(4 + 5) / 2 = 4.5`.",
        },
      },
    ],
    relatedLessonSlug: "problem-solving-big-o",
  },

  // =========================================================================
  // #60 bounded-lru-cache (Linked List)
  // =========================================================================
  {
    slug: "bounded-lru-cache",
    number: 60,
    patternId: "linked-list",
    difficulty: "Medium",
    rating: 1550,
    title: {
      bn: "সীমিত ধারণক্ষমতার LRU ক্যাশ",
      en: "Bounded LRU Cache",
    },
    summary: {
      bn: "HashMap এবং ডাবলি লিংকড লিস্ট একত্র করে O(1) সময়ে get ও put সমর্থনকারী LRU (Least Recently Used) ক্যাশ তৈরি করো।",
      en: "Combine a HashMap and Doubly Linked List to build an LRU (Least Recently Used) cache with O(1) get and put.",
    },
    statement: [
      {
        bn: "একটি ধনাত্মক ধারণক্ষমতা `capacity`, অপারেশনের তালিকা `ops` এবং সংশ্লিষ্ট আর্গুমেন্টের তালিকা `args` দেওয়া আছে। প্রতিটি অপারেশন নিচের যেকোনো একটি:",
        en: "You are given a positive `capacity`, a list of operations `ops`, and matching `args`. Each operation is one of:",
      },
      {
        bn: "- `\"get\"` (`args[i] = [key]`): `key` ক্যাশে থাকলে তার মান রিটার্ন করো এবং সেটিকে **সবচেয়ে সাম্প্রতিক (Most Recently Used)** হিসেবে চিহ্নিত করো; না থাকলে `-1` রিটার্ন করো।\n- `\"put\"` (`args[i] = [key, value]`): `key` আগে থেকেই থাকলে মান আপডেট করে MRU-তে নাও; নতুন হলে যুক্ত করো এবং ক্যাশের আকার `capacity` ছাড়িয়ে গেলে **সবচেয়ে পুরোনো ব্যবহৃত (Least Recently Used)** কী বাদ দাও। `put`-এর ফলাফল হিসেবে `null` রেকর্ড করো।",
        en: "- `\"get\"` (`args[i] = [key]`): Return the cached value if `key` exists and mark it as **Most Recently Used (MRU)**; otherwise return `-1`.\n- `\"put\"` (`args[i] = [key, value]`): Update `key`'s value and move it to MRU if present; otherwise insert it, evicting the **Least Recently Used (LRU)** key if size exceeds `capacity`. Record `null` as the result of `put`.",
      },
      {
        bn: "সব অপারেশন ক্রমানুসারে চালানোর পর ফলাফলের অ্যারে `(number | null)[]` রিটার্ন করো। অপ্টিমাল সমাধানে প্রতিটি `get` ও `put` **`O(1)`** গড় সময়ে চলতে হবে।",
        en: "Return the array of operation outputs `(number | null)[]`. In the optimal design, every `get` and `put` must run in **`O(1)`** average time.",
      },
    ],
    examples: [
      {
        input: 'capacity = 2, ops = ["put","put","get","put","get","put","get","get","get"], args = [[1,10],[2,20],[1],[3,30],[2],[4,40],[1],[3],[4]]',
        output: "[null, null, 10, null, -1, null, -1, 30, 40]",
        explanation: {
          bn: "`get(1)` কী `1`-কে সতেজ করায় `put(3, 30)`-এ কী `2` বাদ পড়ে; এরপর `put(4, 40)`-এ কী `1` বাদ পড়ে।",
          en: "`get(1)` refreshes key `1`, so `put(3, 30)` evicts key `2`, and `put(4, 40)` then evicts key `1`.",
        },
      },
      {
        input: 'capacity = 1, ops = ["put","get","put","get","get"], args = [[5,50],[5],[6,60],[5],[6]]',
        output: "[null, 50, null, -1, 60]",
        explanation: {
          bn: "ধারণক্ষমতা `1` হওয়ায় `put(6, 60)` সাথে সাথে কী `5`-কে প্রতিস্থাপন করে।",
          en: "With capacity `1`, inserting key `6` immediately evicts key `5`.",
        },
      },
    ],
    constraints: [
      "1 <= capacity <= 3000",
      "1 <= ops.length == args.length <= 2 * 10^4",
      "ops[i] is either \"get\" or \"put\"",
      "0 <= key, value <= 10^5",
    ],
    hints: [
      {
        bn: "দ্রুত লুকআপের (`O(1)`) জন্য `HashMap` দরকার, কিন্তু `HashMap` একা কোনো কী কখন ব্যবহৃত হয়েছে সেই ক্রম বদলাতে বা পুরোনোটি খুঁজে বের করতে পারে না।",
        en: "A `HashMap` gives `O(1)` key lookup, but by itself it cannot reorder recency or identify the least recently used entry in `O(1)`.",
      },
      {
        bn: "একটি **Doubly Linked List** ব্যবহার করলে যেকোনো নোডের রেফারেন্স জানা থাকলে তাকে তালিকা থেকে খুলে (`remove`) সামনে বসানো (`insertFront`)—দুটিই `O(1)`!",
        en: "With a **Doubly Linked List**, holding a direct pointer/reference to any node lets you unlink (`remove`) and promote it to the front (`insertFront`) in `O(1)`.",
      },
      {
        bn: "দুই প্রান্তে দুটি ডামি সেন্টিনেল নোড (`head` এবং `tail`) রাখলে খালি লিস্ট বা এক নোডের `null` চেক ছাড়াই সব পয়েন্টার অপারেশন নিরাপদ হয়ে যায়।",
        en: "Adding dummy sentinel `head` and `tail` nodes eliminates all `null` boundary checks when unlinking or inserting nodes.",
      },
    ],
    breakdown: [
      {
        bn: "**দুটি আলাদা চাহিদা:** (১) `key -> value` তাৎক্ষণিক লুকআপ, (২) ব্যবহারের ক্রমানুসারে যেকোনো এন্ট্রিকে সামনে আনা এবং সবচেয়ে পেছনেরটি মুছে ফেলা।",
        en: "**Two distinct operations:** (1) `O(1)` lookup by key, and (2) `O(1)` recency promotion plus oldest-entry eviction.",
      },
      {
        bn: "**বেসলাইন (Brute Force):** `[key, value]` জোড়ার একটি সাধারণ অ্যারে রাখো—পেছনে MRU এবং সামনে (`0` সূচকে) LRU। প্রতিটি `get`/`put`-এ লিনিয়ার সার্চ ও `splice` করায় অপারেশনপ্রতি `O(capacity)` সময় লাগে।",
        en: "**Brute-force baseline:** Store `[key, value]` pairs in an array ordered oldest-to-newest. Each `get`/`put` scans and splices in `O(capacity)` time.",
      },
      {
        bn: "**হ্যাশম্যাপ + ডাবলি লিংকড লিস্ট (Optimal):** `Map<key, Node>` প্রতিটি কীকে সরাসরি তার DLL নোডের সাথে যুক্ত করে। `head.next` হলো সবচেয়ে সাম্প্রতিক (MRU) এবং `tail.prev` হলো সবচেয়ে পুরোনো (LRU)।",
        en: "**HashMap + Doubly Linked List (Optimal):** Map each `key` directly to its DLL node. Keep MRU right after dummy `head` and LRU right before dummy `tail`.",
      },
      {
        bn: "**উচ্ছেদ (Eviction) সিঙ্ক রাখা:** `tail.prev` নোডটি লিস্ট থেকে খুলে ফেললে অবশ্যই `node.key` ব্যবহার করে `HashMap` থেকেও সেটি ডিলিট করতে হবে—এই কারণেই প্রতিটি DLL নোডে `value`-এর পাশাপাশি `key`-ও রাখতে হয়!",
        en: "**Keeping Map and DLL synchronized:** Every DLL node stores both `key` and `value` so that when `tail.prev` is evicted, we can remove `evicted.key` from the `HashMap` in `O(1)`.",
      },
    ],
    approaches: [
      {
        id: "linear-array-baseline",
        label: { bn: "রৈখিক রিসেন্সি অ্যারে", en: "Linear Recency Array" },
        badge: "Brute Force",
        intuition: {
          bn: "একটি অ্যারেতে পুরোনো থেকে নতুন ক্রমে এন্ট্রি রাখো; প্রতিটি `get`/`put`-এ কী খুঁজে বের করে অ্যারের শেষে নিয়ে যাও।",
          en: "Maintain cache entries in an array from least recent (index `0`) to most recent (back), scanning and moving touched entries to the end.",
        },
        steps: [
          { bn: "`entries = []` তৈরি করো, যেখানে সূচক `0` হলো সবচেয়ে পুরোনো (LRU)।", en: "Keep `entries = []` ordered from LRU (front) to MRU (back)." },
          { bn: "`get(key)`: অ্যারেতে `key` খোঁজো; পেলে তুলে শেষে বসিয়ে `val` রিটার্ন করো, না পেলে `-1`।", en: "On `get(key)`: find `key`, move the pair to the back, and return its value (or `-1`)." },
          { bn: "`put(key, val)`: আগে থেকে থাকলে সরিয়ে নতুন মানসহ শেষে বসাও; না থাকলে পূর্ণ হয়ে গেলে `shift()` করে শেষে পুশ করো।", en: "On `put(key, val)`: remove existing entry if present (or evict index `0` when full) and append `[key, val]`." },
        ],
        timeComplexity: "O(q * capacity)",
        spaceComplexity: "O(capacity)",
        timeExplain: {
          bn: "`q` টি অপারেশনের প্রতিটিতে লিনিয়ার সার্চ ও শিফটিংয়ে `O(capacity)` সময় লাগে।",
          en: "Each of the `q` operations performs an `O(capacity)` scan and array shift.",
        },
        spaceExplain: {
          bn: "ক্যাশে সর্বোচ্চ `capacity` সংখ্যক জোড়া থাকে।",
          en: "Holds at most `capacity` key-value pairs.",
        },
        pros: {
          bn: "পয়েন্টার ম্যানিপুলেশন ছাড়াই কয়েক লাইনে বোঝা যায়।",
          en: "Easy to write with zero pointer manipulation.",
        },
        cons: {
          bn: "`capacity = 3000` ও `20,000` অপারেশনে অত্যন্ত ধীর; `O(1)` শর্ত পূরণ করে না।",
          en: "Fails the `O(1)` per-operation requirement for large capacities.",
        },
        code: {
          js: `function runLruCache(capacity, ops, args) {
  const entries = [];
  const out = [];

  for (let i = 0; i < ops.length; i++) {
    if (ops[i] === "get") {
      const key = args[i][0];
      const idx = entries.findIndex((pair) => pair[0] === key);
      if (idx === -1) {
        out.push(-1);
      } else {
        const [pair] = entries.splice(idx, 1);
        entries.push(pair);
        out.push(pair[1]);
      }
    } else {
      const key = args[i][0];
      const val = args[i][1];
      const idx = entries.findIndex((pair) => pair[0] === key);
      if (idx !== -1) {
        entries.splice(idx, 1);
      } else if (entries.length === capacity) {
        entries.shift();
      }
      entries.push([key, val]);
      out.push(null);
    }
  }
  return out;
}`,
          csharp: `using System.Collections.Generic;

public int?[] RunLruCache(int capacity, string[] ops, int[][] args)
{
    var entries = new List<(int Key, int Val)>();
    var outArr = new int?[ops.Length];

    for (int i = 0; i < ops.Length; i++)
    {
        if (ops[i] == "get")
        {
            int key = args[i][0];
            int idx = entries.FindIndex(e => e.Key == key);
            if (idx == -1)
            {
                outArr[i] = -1;
            }
            else
            {
                var item = entries[idx];
                entries.RemoveAt(idx);
                entries.Add(item);
                outArr[i] = item.Val;
            }
        }
        else
        {
            int key = args[i][0];
            int val = args[i][1];
            int idx = entries.FindIndex(e => e.Key == key);
            if (idx != -1)
                entries.RemoveAt(idx);
            else if (entries.Count == capacity)
                entries.RemoveAt(0);
            entries.Add((key, val));
            outArr[i] = null;
        }
    }
    return outArr;
}`,
          c: `#include <stdbool.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    bool hasValue;
    int value;
} LruResult;

typedef struct {
    int key;
    int val;
} Pair;

LruResult* runLruCache(int capacity, const char** ops, const int** args, int opCount) {
    LruResult* out = (LruResult*)malloc((size_t)opCount * sizeof(LruResult));
    Pair* entries = (Pair*)malloc((size_t)capacity * sizeof(Pair));
    if (!out || !entries) {
        free(out);
        free(entries);
        return NULL;
    }

    int size = 0;
    for (int i = 0; i < opCount; i++) {
        if (strcmp(ops[i], "get") == 0) {
            int key = args[i][0];
            int idx = -1;
            for (int k = 0; k < size; k++) {
                if (entries[k].key == key) { idx = k; break; }
            }
            if (idx == -1) {
                out[i].hasValue = true;
                out[i].value = -1;
            } else {
                Pair item = entries[idx];
                memmove(&entries[idx], &entries[idx + 1], (size_t)(size - idx - 1) * sizeof(Pair));
                entries[size - 1] = item;
                out[i].hasValue = true;
                out[i].value = item.val;
            }
        } else {
            int key = args[i][0];
            int val = args[i][1];
            int idx = -1;
            for (int k = 0; k < size; k++) {
                if (entries[k].key == key) { idx = k; break; }
            }
            if (idx != -1) {
                memmove(&entries[idx], &entries[idx + 1], (size_t)(size - idx - 1) * sizeof(Pair));
                size--;
            } else if (size == capacity) {
                memmove(&entries[0], &entries[1], (size_t)(size - 1) * sizeof(Pair));
                size--;
            }
            entries[size].key = key;
            entries[size].val = val;
            size++;
            out[i].hasValue = false;
            out[i].value = 0;
        }
    }
    free(entries);
    return out;
}`,
          rust: `pub fn run_lru_cache(capacity: usize, ops: &[&str], args: &[Vec<i32>]) -> Vec<Option<i32>> {
    let mut entries: Vec<(i32, i32)> = Vec::with_capacity(capacity);
    let mut out = Vec::with_capacity(ops.len());

    for (op, arg) in ops.iter().zip(args.iter()) {
        if *op == "get" {
            let key = arg[0];
            if let Some(idx) = entries.iter().position(|&(k, _)| k == key) {
                let item = entries.remove(idx);
                entries.push(item);
                out.push(Some(item.1));
            } else {
                out.push(Some(-1));
            }
        } else {
            let (key, val) = (arg[0], arg[1]);
            if let Some(idx) = entries.iter().position(|&(k, _)| k == key) {
                entries.remove(idx);
            } else if entries.len() == capacity {
                entries.remove(0);
            }
            entries.push((key, val));
            out.push(None);
        }
    }
    out
}`,
        },
      },
      {
        id: "hashmap-dll-optimal",
        label: { bn: "হ্যাশম্যাপ + ডাবলি লিংকড লিস্ট", en: "HashMap + Doubly Linked List" },
        badge: "Optimal",
        intuition: {
          bn: "একটি `HashMap` সরাসরি প্রতিটি কীকে তার ডাবলি লিংকড লিস্ট নোডে ম্যাপ করে; `head` ও `tail` সেন্টিনেলের মাঝে `remove` ও `insertFront` করে প্রতিটি অপারেশন `O(1)`-এ সম্পন্ন করো।",
          en: "Map each key directly to its Doubly Linked List node; using sentinel `head` (MRU) and `tail` (LRU), unlink and promote nodes in strict `O(1)` time.",
        },
        steps: [
          { bn: "ডামি `head` ও `tail` নোড সংযুক্ত করে `head.next = tail`, `tail.prev = head` এবং খালি `map` তৈরি করো।", en: "Wire dummy sentinels `head <-> tail` and create an empty `map`." },
          { bn: "`remove(node)` এবং `insertFront(node)` (ঠিক `head`-এর পরে) দুটি `O(1)` হেল্পার লেখো।", en: "Write `O(1)` helpers `remove(node)` and `insertFront(node)` right after `head`." },
          { bn: "`get(key)`: `map`-এ না থাকলে `-1`; থাকলে নোডটি `remove` করে `insertFront` করো ও `node.val` রিটার্ন করো।", en: "On `get(key)`: return `-1` if absent; otherwise `remove(node)`, `insertFront(node)`, and return `node.val`." },
          { bn: "`put(key, val)`: থাকলে মান আপডেট করে সামনে নাও; না থাকলে নতুন নোড যুক্ত করো এবং `map.size > capacity` হলে `tail.prev` খুলে `map` থেকেও মুছে দাও।", en: "On `put(key, val)`: update & promote if present; else insert new node, and if size exceeds `capacity`, unlink `tail.prev` and delete its key from `map`." },
        ],
        timeComplexity: "O(1) per op",
        spaceComplexity: "O(capacity)",
        timeExplain: {
          bn: "প্রতিটি `get` ও `put` ধ্রুব সংখ্যক পয়েন্টার বদল ও একটি `O(1)` হ্যাশ লুকআপ করে (`q` অপারেশনে মোট `O(q)`)।",
          en: "Every `get` and `put` performs constant pointer rewires and `O(1)` average hash operations (`O(q)` overall).",
        },
        spaceExplain: {
          bn: "`HashMap` ও ডাবলি লিংকড লিস্টে সর্বোচ্চ `capacity` টি নোড থাকে।",
          en: "Stores at most `capacity` live nodes across the map and doubly linked list.",
        },
        pros: {
          bn: "সত্যিকারের `O(1)` ল্যাটেন্সি এবং যেকোনো ভাষায় (JS/C#/C/Rust) একই আর্কিটেকচার প্রয়োগযোগ্য।",
          en: "True `O(1)` operations with a universal architecture across systems and managed languages.",
        },
        cons: {
          bn: "পয়েন্টার অর্ডারিংয়ে সামান্য ভুল হলে লিস্ট ভেঙে বা সাইকেল তৈরি হতে পারে—সেন্টিনেল নোড এটি অনেক সহজ করে।",
          en: "Pointer bugs can corrupt links if not structured carefully with sentinels.",
        },
        code: {
          js: `function runLruCache(capacity, ops, args) {
  function createNode(key, val) {
    return { key, val, prev: null, next: null };
  }

  const head = createNode(-1, -1);
  const tail = createNode(-1, -1);
  head.next = tail;
  tail.prev = head;
  const map = new Map();

  function remove(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }

  function insertFront(node) {
    node.next = head.next;
    node.prev = head;
    head.next.prev = node;
    head.next = node;
  }

  const out = [];
  for (let i = 0; i < ops.length; i++) {
    if (ops[i] === "get") {
      const key = args[i][0];
      const node = map.get(key);
      if (!node) {
        out.push(-1);
      } else {
        remove(node);
        insertFront(node);
        out.push(node.val);
      }
    } else {
      const key = args[i][0];
      const val = args[i][1];
      const existing = map.get(key);
      if (existing) {
        existing.val = val;
        remove(existing);
        insertFront(existing);
      } else {
        if (map.size === capacity) {
          const lru = tail.prev;
          remove(lru);
          map.delete(lru.key);
        }
        const node = createNode(key, val);
        insertFront(node);
        map.set(key, node);
      }
      out.push(null);
    }
  }
  return out;
}`,
          csharp: `using System.Collections.Generic;

public class Solution
{
    private sealed class Node
    {
        public int Key;
        public int Val;
        public Node Prev;
        public Node Next;

        public Node(int key, int val)
        {
            Key = key;
            Val = val;
        }
    }

    public int?[] RunLruCache(int capacity, string[] ops, int[][] args)
    {
        var head = new Node(-1, -1);
        var tail = new Node(-1, -1);
        head.Next = tail;
        tail.Prev = head;
        var map = new Dictionary<int, Node>(capacity);

        void Remove(Node node)
        {
            node.Prev.Next = node.Next;
            node.Next.Prev = node.Prev;
        }

        void InsertFront(Node node)
        {
            node.Next = head.Next;
            node.Prev = head;
            head.Next.Prev = node;
            head.Next = node;
        }

        var outArr = new int?[ops.Length];
        for (int i = 0; i < ops.Length; i++)
        {
            if (ops[i] == "get")
            {
                int key = args[i][0];
                if (!map.TryGetValue(key, out Node node))
                {
                    outArr[i] = -1;
                }
                else
                {
                    Remove(node);
                    InsertFront(node);
                    outArr[i] = node.Val;
                }
            }
            else
            {
                int key = args[i][0];
                int val = args[i][1];
                if (map.TryGetValue(key, out Node existing))
                {
                    existing.Val = val;
                    Remove(existing);
                    InsertFront(existing);
                }
                else
                {
                    if (map.Count == capacity)
                    {
                        Node lru = tail.Prev;
                        Remove(lru);
                        map.Remove(lru.Key);
                    }
                    var node = new Node(key, val);
                    InsertFront(node);
                    map[key] = node;
                }
                outArr[i] = null;
            }
        }
        return outArr;
    }
}`,
          c: `#include <stdbool.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    bool hasValue;
    int value;
} LruResult;

typedef struct DNode {
    int key;
    int val;
    struct DNode* prev;
    struct DNode* next;
    struct DNode* hnext;
} DNode;

static unsigned int hashKey(int key, unsigned int mask) {
    unsigned int x = (unsigned int)key;
    x ^= x >> 16;
    x *= 0x7feb352dU;
    x ^= x >> 15;
    return x & mask;
}

static void dllRemove(DNode* node) {
    node->prev->next = node->next;
    node->next->prev = node->prev;
}

static void dllInsertFront(DNode* head, DNode* node) {
    node->next = head->next;
    node->prev = head;
    head->next->prev = node;
    head->next = node;
}

static DNode* mapGet(DNode** buckets, unsigned int mask, int key) {
    DNode* cur = buckets[hashKey(key, mask)];
    while (cur) {
        if (cur->key == key) return cur;
        cur = cur->hnext;
    }
    return NULL;
}

static void mapPut(DNode** buckets, unsigned int mask, DNode* node) {
    unsigned int idx = hashKey(node->key, mask);
    node->hnext = buckets[idx];
    buckets[idx] = node;
}

static void mapDelete(DNode** buckets, unsigned int mask, int key) {
    unsigned int idx = hashKey(key, mask);
    DNode** pp = &buckets[idx];
    while (*pp) {
        if ((*pp)->key == key) {
            *pp = (*pp)->hnext;
            return;
        }
        pp = &((*pp)->hnext);
    }
}

LruResult* runLruCache(int capacity, const char** ops, const int** args, int opCount) {
    LruResult* out = (LruResult*)malloc((size_t)opCount * sizeof(LruResult));
    unsigned int bcap = 16;
    while (bcap < (unsigned int)capacity * 2U + 8U) bcap <<= 1;
    unsigned int mask = bcap - 1;
    DNode** buckets = (DNode**)calloc(bcap, sizeof(DNode*));
    if (!out || !buckets) {
        free(out);
        free(buckets);
        return NULL;
    }

    DNode head = { -1, -1, NULL, NULL, NULL };
    DNode tail = { -1, -1, NULL, NULL, NULL };
    head.next = &tail;
    tail.prev = &head;
    int size = 0;

    for (int i = 0; i < opCount; i++) {
        if (strcmp(ops[i], "get") == 0) {
            DNode* node = mapGet(buckets, mask, args[i][0]);
            out[i].hasValue = true;
            if (!node) {
                out[i].value = -1;
            } else {
                dllRemove(node);
                dllInsertFront(&head, node);
                out[i].value = node->val;
            }
        } else {
            int key = args[i][0];
            int val = args[i][1];
            DNode* node = mapGet(buckets, mask, key);
            if (node) {
                node->val = val;
                dllRemove(node);
                dllInsertFront(&head, node);
            } else {
                if (size == capacity) {
                    DNode* lru = tail.prev;
                    dllRemove(lru);
                    mapDelete(buckets, mask, lru->key);
                    free(lru);
                    size--;
                }
                DNode* fresh = (DNode*)malloc(sizeof(DNode));
                fresh->key = key;
                fresh->val = val;
                fresh->hnext = NULL;
                dllInsertFront(&head, fresh);
                mapPut(buckets, mask, fresh);
                size++;
            }
            out[i].hasValue = false;
            out[i].value = 0;
        }
    }

    DNode* cur = head.next;
    while (cur != &tail) {
        DNode* nxt = cur->next;
        free(cur);
        cur = nxt;
    }
    free(buckets);
    return out;
}`,
          rust: `use std::collections::HashMap;

struct Node {
    key: i32,
    val: i32,
    prev: usize,
    next: usize,
}

pub fn run_lru_cache(capacity: usize, ops: &[&str], args: &[Vec<i32>]) -> Vec<Option<i32>> {
    const HEAD: usize = 0;
    const TAIL: usize = 1;

    let mut nodes = vec![
        Node { key: -1, val: -1, prev: HEAD, next: TAIL },
        Node { key: -1, val: -1, prev: HEAD, next: TAIL },
    ];
    let mut free_slots: Vec<usize> = Vec::new();
    let mut map: HashMap<i32, usize> = HashMap::with_capacity(capacity);

    let remove = |nodes: &mut Vec<Node>, idx: usize| {
        let p = nodes[idx].prev;
        let n = nodes[idx].next;
        nodes[p].next = n;
        nodes[n].prev = p;
    };

    let insert_front = |nodes: &mut Vec<Node>, idx: usize| {
        let first = nodes[HEAD].next;
        nodes[idx].prev = HEAD;
        nodes[idx].next = first;
        nodes[first].prev = idx;
        nodes[HEAD].next = idx;
    };

    let mut out = Vec::with_capacity(ops.len());
    for (op, arg) in ops.iter().zip(args.iter()) {
        if *op == "get" {
            let key = arg[0];
            if let Some(&idx) = map.get(&key) {
                remove(&mut nodes, idx);
                insert_front(&mut nodes, idx);
                out.push(Some(nodes[idx].val));
            } else {
                out.push(Some(-1));
            }
        } else {
            let (key, val) = (arg[0], arg[1]);
            if let Some(&idx) = map.get(&key) {
                nodes[idx].val = val;
                remove(&mut nodes, idx);
                insert_front(&mut nodes, idx);
            } else {
                if map.len() == capacity {
                    let lru_idx = nodes[TAIL].prev;
                    let lru_key = nodes[lru_idx].key;
                    remove(&mut nodes, lru_idx);
                    map.remove(&lru_key);
                    free_slots.push(lru_idx);
                }
                let idx = if let Some(slot) = free_slots.pop() {
                    nodes[slot].key = key;
                    nodes[slot].val = val;
                    slot
                } else {
                    nodes.push(Node { key, val, prev: 0, next: 0 });
                    nodes.len() - 1
                };
                insert_front(&mut nodes, idx);
                map.insert(key, idx);
            }
            out.push(None);
        }
    }
    out
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "**HashMap + Doubly Linked List** হলো আসল `O(1)` ইন্টারভিউ ও সিস্টেমস সমাধান (Rust-এ নিরাপদ ইনডেক্স-ভিত্তিক এরিনা ব্যবহার করে `unsafe` ছাড়াই করা যায়)। JavaScript-এর বিল্ট-ইন `Map` ইনসার্সন-অর্ডার সংরক্ষণ করায় শর্টকাট হিসেবে `delete` + `set` করা যায়, তবে ইন্টারভিউয়ে নিজস্ব DLL তৈরি করাই প্রত্যাশিত।",
        en: "**HashMap + Doubly Linked List** is the true `O(1)` systems and interview standard (and in Rust, an index-based arena avoids `unsafe` pointers). Note that JavaScript's `Map` preserves insertion order (`delete` + `set`), which is handy in production JS, though interviews expect an explicit DLL.",
      },
      rows: [
        {
          label: "Linear Recency Array",
          time: "O(q * capacity)",
          space: "O(capacity)",
          bestWhen: { bn: "অতি ক্ষুদ্র ক্যাশ (capacity <= 16)", en: "Tiny caches (capacity <= 16)" },
          verdict: { bn: "কেবল বেসলাইন", en: "Baseline only" },
        },
        {
          label: "HashMap + Doubly Linked List",
          time: "O(1) per op",
          space: "O(capacity)",
          bestWhen: { bn: "যেকোনো স্কেলের LRU ক্যাশ ও ইন্টারভিউ", en: "Production LRU caches and interviews" },
          verdict: { bn: "প্রস্তাবিত সেরা", en: "Recommended optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "**বিদ্যমান কী আপডেটে ভুলে ইভিক্ট করা:** `put(existingKey, newVal)`-এ ক্যাশ পূর্ণ থাকলেও নতুন এন্ট্রি ঢুকছে না—তাই কোনো কী বাদ দেওয়া যাবে না, কেবল মান বদলে MRU-তে নিতে হবে।",
        en: "**Evicting when updating an existing key:** Updating an already-cached key does not grow cache size; never evict before checking whether `key` is already in `map`.",
      },
      {
        bn: "**নোডে `key` সংরক্ষণ না করা:** `tail.prev` উচ্ছেদ করার সময় কেবল `val` থাকলে `HashMap` থেকে কী মোছা সম্ভব হবে না—নোডে অবশ্যই `key` ও `val` দুটিই রাখো।",
        en: "**Omitting `key` from DLL nodes:** When evicting `tail.prev`, you need `lru.key` to delete the matching entry from the `HashMap` in `O(1)`.",
      },
      {
        bn: "**`0` মানকে falsy ভাবা:** JavaScript-এ ক্যাশড মান `0` হতে পারে (`put(9, 0)`); তাই `if (!map.get(key))` লিখলে `0` মিস হয়ে যাবে—সবসময় নোড রেফারেন্স বা `map.has(key)` পরীক্ষা করো।",
        en: "**Treating cached value `0` as missing:** Checking `if (!val)` fails when a key stores `0`; always check node existence (`!node` or `map.has(key)`).",
      },
    ],
    entryFn: "runLruCache",
    starterCode: {
      js: `function runLruCache(capacity, ops, args) {
  // Execute "get" and "put" LRU operations in O(1) each and return results array
  
}`,
      csharp: `public class Solution {
    public int?[] RunLruCache(int capacity, string[] ops, int[][] args) {
        return new int?[ops.Length];
    }
}`,
      c: `#include <stdbool.h>
#include <stdlib.h>

typedef struct {
    bool hasValue;
    int value;
} LruResult;

LruResult* runLruCache(int capacity, const char** ops, const int** args, int opCount) {
    return (LruResult*)calloc((size_t)opCount, sizeof(LruResult));
}`,
      rust: `pub fn run_lru_cache(capacity: usize, ops: &[&str], args: &[Vec<i32>]) -> Vec<Option<i32>> {
    let _ = (capacity, args);
    vec![None; ops.len()]
}`,
    },
    testCases: [
      {
        id: "lru-1",
        inputDisplay: 'capacity = 2, ops = ["put","put","get","put","get","put","get","get","get"], args = [[1,10],[2,20],[1],[3,30],[2],[4,40],[1],[3],[4]]',
        argsJson: '[2, ["put","put","get","put","get","put","get","get","get"], [[1,10],[2,20],[1],[3,30],[2],[4,40],[1],[3],[4]]]',
        expectedJson: "[null, null, 10, null, -1, null, -1, 30, 40]",
        explanation: {
          bn: "ক্লাসিক LRU উচ্ছেদ ধারা: `get(1)` কী `1`-কে বাঁচিয়ে রাখে ও `2` বাদ পড়ে।",
          en: "Classic LRU eviction sequence where `get(1)` refreshes `1` so `2` is evicted first.",
        },
      },
      {
        id: "lru-2",
        inputDisplay: 'capacity = 1, ops = ["put","get","put","get","get"], args = [[5,50],[5],[6,60],[5],[6]]',
        argsJson: '[1, ["put","get","put","get","get"], [[5,50],[5],[6,60],[5],[6]]]',
        expectedJson: "[null, 50, null, -1, 60]",
        explanation: {
          bn: "`capacity = 1`-এ প্রতিটি নতুন কী আগেরটিকে সরিয়ে দেয়।",
          en: "Capacity `1` evicts the sole entry on every distinct insertion.",
        },
      },
      {
        id: "lru-3",
        inputDisplay: 'capacity = 2, ops = ["put","put","put","put","get","get","get"], args = [[1,1],[2,2],[1,100],[3,3],[1],[2],[3]]',
        argsJson: '[2, ["put","put","put","put","get","get","get"], [[1,1],[2,2],[1,100],[3,3],[1],[2],[3]]]',
        expectedJson: "[null, null, null, null, 100, -1, 3]",
        explanation: {
          bn: "বিদ্যমান কী `1` আপডেট করলে তা সতেজ হয়, ফলে `put(3, 3)`-এ কী `2` বাদ পড়ে।",
          en: "Updating existing key `1` refreshes its recency without evicting, so `2` is evicted next.",
        },
      },
      {
        id: "lru-4",
        inputDisplay: 'capacity = 3, ops = ["get","put","get","get"], args = [[9],[9,0],[9],[8]]',
        argsJson: '[3, ["get","put","get","get"], [[9],[9,0],[9],[8]]]',
        expectedJson: "[-1, null, 0, -1]",
        explanation: {
          bn: "খালি ক্যাশে `get` এবং `0` মান সঠিকভাবে সংরক্ষণ ও রিটার্ন পরীক্ষা।",
          en: "Tests empty-cache miss and storing/retrieving value `0`.",
        },
      },
      {
        id: "lru-5",
        inputDisplay: 'capacity = 3, ops = ["put","put","put","get","put","get","get","put","get","get"], args = [[1,11],[2,22],[3,33],[1],[4,44],[2],[3],[5,55],[1],[3]]',
        argsJson: '[3, ["put","put","put","get","put","get","get","put","get","get"], [[1,11],[2,22],[3,33],[1],[4,44],[2],[3],[5,55],[1],[3]]]',
        expectedJson: "[null, null, null, 11, null, -1, 33, null, -1, 33]",
        explanation: {
          bn: "`capacity = 3`-এ একাধিক `get` ও ধারাবাহিক উচ্ছেদ যাচাই।",
          en: "Tests capacity `3` with interleaved hits and sequential evictions.",
        },
      },
    ],
    relatedLessonSlug: "pointers-and-references",
  },
];
