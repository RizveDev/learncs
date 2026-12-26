import type { DsaProblem } from "@/types/content";

export const BATCH2_GROUP_A_PROBLEMS: DsaProblem[] = [
  // =========================================================================
  // #19 duplicate-log-fingerprint (Arrays & Hashing)
  // =========================================================================
  {
    slug: "duplicate-log-fingerprint",
    number: 19,
    patternId: "arrays-hashing",
    difficulty: "Easy",
    rating: 800,
    title: {
      bn: "ডুপ্লিকেট লগ ফিঙ্গারপ্রিন্ট",
      en: "Duplicate Log Fingerprint",
    },
    summary: {
      bn: "একটি সংখ্যার তালিকায় কোনো মান দুই বা ততোধিকবার এসেছে কি না তা দ্রুত শনাক্ত করো।",
      en: "Detect quickly whether any fingerprint value appears at least twice in an array.",
    },
    statement: [
      {
        bn: "একটি পূর্ণসংখ্যার অ্যারে `nums` দেওয়া আছে, যেখানে প্রতিটি সংখ্যা একটি লগ ইভেন্টের ফিঙ্গারপ্রিন্ট নির্দেশ করে।",
        en: "You are given an integer array `nums` where each element represents a log event fingerprint.",
      },
      {
        bn: "যদি কোনো মান অ্যারেতে **অন্তত দুইবার** উপস্থিত থাকে, তবে `true` রিটার্ন করো। আর সবগুলো মান সম্পূর্ণ ভিন্ন (distinct) হলে `false` রিটার্ন করো।",
        en: "Return `true` if any value appears **at least twice** in the array, and return `false` if every element is distinct.",
      },
    ],
    examples: [
      {
        input: "nums = [14, 7, 22, 7, 3]",
        output: "true",
        explanation: {
          bn: "`7` মানটি সূচক `1` এবং সূচক `3`—দুই জায়গায় এসেছে।",
          en: "The value `7` appears at both index `1` and index `3`.",
        },
      },
      {
        input: "nums = [1, 2, 3, 4, 5]",
        output: "false",
        explanation: {
          bn: "প্রতিটি সংখ্যা মাত্র একবার করে আছে, তাই কোনো ডুপ্লিকেট নেই।",
          en: "Every element occurs only once, so there are no duplicates.",
        },
      },
      {
        input: "nums = []",
        output: "false",
        explanation: {
          bn: "খালি অ্যারেতে কোনো ডুপ্লিকেট থাকা সম্ভব নয়।",
          en: "An empty array cannot contain any duplicate value.",
        },
      },
    ],
    constraints: [
      "0 <= nums.length <= 10^5",
      "-10^9 <= nums[i] <= 10^9",
    ],
    hints: [
      {
        bn: "সর্ট করা অ্যারেতে একই মানগুলো পাশাপাশি চলে আসে—তখন শুধু প্রতিবেশী উপাদান দুটি মিলিয়ে দেখলেই চলে।",
        en: "In a sorted array, identical values become adjacent, so you only need to compare neighbors.",
      },
      {
        bn: "সর্টিংয়ের `O(n log n)` সময় এড়াতে একটি হ্যাশ সেটে (Hash Set) আগে দেখা মানগুলো সংরক্ষণ করো।",
        en: "To avoid the `O(n log n)` sorting cost, record previously visited values in a hash set.",
      },
      {
        bn: "প্রতিটি সংখ্যা সেটে ঢোকানোর আগে সেটি আগে থেকেই আছে কি না পরীক্ষা করলে প্রথম ডুপ্লিকেটেই থেমে যাওয়া যাবে।",
        en: "Check membership before inserting so you can return `true` as soon as the first duplicate arrives.",
      },
    ],
    breakdown: [
      {
        bn: "**লক্ষ্য পরিষ্কার করো:** আমাদের ডুপ্লিকেটের সংখ্যা বা অবস্থান দরকার নেই—শুধু হ্যাঁ/না (`true`/`false`) উত্তর চাই যে কোনো পুনরাবৃত্তি আছে কি না।",
        en: "**Clarify the goal:** We do not need counts or positions—only a boolean answer telling whether any value repeats.",
      },
      {
        bn: "**বেসলাইন (Brute Force):** দুটি নেস্টেড লুপে প্রতিটি জোড়া `(i, j)` তুলনা করো। এটি `O(1)` মেমরি নেয়, কিন্তু `O(n²)` সময়ে চলে।",
        en: "**Start with a brute-force baseline:** Compare every pair `(i, j)`. It uses `O(1)` extra space but runs in `O(n²)` time.",
      },
      {
        bn: "**সর্ট করে উন্নত করো:** অ্যারের একটি কপি সর্ট করলে সমান মানগুলো পরপর অবস্থান করবে; এক পাসে পাশাপাশি তুলনা করেই `O(n log n)` সময়ে উত্তর মেলে।",
        en: "**Improve with sorting:** Sorting a copy groups equal values side by side, yielding an `O(n log n)` check with a single neighbor scan.",
      },
      {
        bn: "**হ্যাশ সেটে অপ্টিমাল:** একবার স্ক্যান করার সময় প্রতিটি মান `seen` সেটে রাখো। গড়ে `O(1)` লুকআপ হওয়ায় মোট সময় কমে `O(n)` হয়ে যায়।",
        en: "**Optimize with a hash set:** Track visited values in a set during one pass. Average `O(1)` lookups cut total runtime to `O(n)`.",
      },
    ],
    approaches: [
      {
        id: "brute-force",
        label: { bn: "সকল জোড়া তুলনা", en: "Nested Pair Scan" },
        badge: "Brute Force",
        intuition: {
          bn: "প্রতিটি উপাদানের সাথে তার পরের সব উপাদান মিলিয়ে দেখো কোনোটি সমান কি না।",
          en: "Compare every element against every element that follows it.",
        },
        steps: [
          { bn: "বাইরের লুপ `i = 0` থেকে `n - 1` পর্যন্ত চালাও।", en: "Loop `i` from `0` to `n - 1`." },
          { bn: "ভেতরের লুপ `j = i + 1` থেকে `n - 1` পর্যন্ত চালাও।", en: "Loop `j` from `i + 1` to `n - 1`." },
          { bn: "`nums[i] === nums[j]` হলে সাথে সাথে `true` রিটার্ন করো।", en: "If `nums[i] === nums[j]`, return `true` immediately." },
          { bn: "কোনো মিল না পেলে `false` রিটার্ন করো।", en: "If no pair matches, return `false`." },
        ],
        timeComplexity: "O(n^2)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "সবগুলো উপাদান ভিন্ন হলে প্রায় `n(n-1)/2` টি তুলনা করতে হয়।",
          en: "When all elements are distinct, it performs `n(n - 1) / 2` comparisons.",
        },
        spaceExplain: {
          bn: "কেবল দুটি লুপ সূচক ছাড়া কোনো অতিরিক্ত মেমরি লাগে না।",
          en: "Uses only constant loop index variables.",
        },
        pros: {
          bn: "বাস্তবায়ন খুব সহজ এবং শূন্য অতিরিক্ত মেমরি।",
          en: "Simple to implement with zero extra heap memory.",
        },
        cons: {
          bn: "`n = 10^5` হলে কোটি কোটি তুলনায় টাইমআউট হবে।",
          en: "Scales quadratically and times out on large inputs.",
        },
        code: {
          js: `function hasDuplicateLog(nums) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] === nums[j]) {
        return true;
      }
    }
  }
  return false;
}`,
          csharp: `public bool HasDuplicateLog(int[] nums)
{
    for (int i = 0; i < nums.Length; i++)
    {
        for (int j = i + 1; j < nums.Length; j++)
        {
            if (nums[i] == nums[j])
                return true;
        }
    }
    return false;
}`,
          c: `#include <stdbool.h>

bool hasDuplicateLog(const int* nums, int n) {
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (nums[i] == nums[j]) {
                return true;
            }
        }
    }
    return false;
}`,
          rust: `pub fn has_duplicate_log(nums: &[i32]) -> bool {
    for i in 0..nums.len() {
        for j in (i + 1)..nums.len() {
            if nums[i] == nums[j] {
                return true;
            }
        }
    }
    false
}`,
        },
      },
      {
        id: "sort-adjacent",
        label: { bn: "সর্ট ও প্রতিবেশী পরীক্ষা", en: "Sort + Adjacent Check" },
        badge: "Better",
        intuition: {
          bn: "মূল অ্যারে না বদলে একটি কপি সর্ট করলে ডুপ্লিকেট মানগুলো পাশাপাশি অবস্থান করবে।",
          en: "Sorting a copy places any duplicate values right next to each other.",
        },
        steps: [
          { bn: "`nums`-এর একটি কপি নিয়ে ছোট থেকে বড় ক্রমে সর্ট করো।", en: "Copy `nums` and sort it in ascending order." },
          { bn: "`i = 1` থেকে `n - 1` পর্যন্ত লুপ চালিয়ে `sorted[i] === sorted[i - 1]` কি না দেখো।", en: "Scan from `i = 1` to `n - 1` and check if `sorted[i] === sorted[i - 1]`." },
          { bn: "মিল পেলে `true`, নয়তো শেষে `false` রিটার্ন করো।", en: "Return `true` on the first match, or `false` after the loop." },
        ],
        timeComplexity: "O(n log n)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "সর্টিংয়ে `O(n log n)` সময় লাগে; এরপর প্রতিবেশী স্ক্যান `O(n)`।",
          en: "Sorting takes `O(n log n)`, followed by a linear `O(n)` scan.",
        },
        spaceExplain: {
          bn: "ইনপুট অপরিবর্তিত রাখতে একটি কপি অ্যারে তৈরি করা হয়।",
          en: "Allocates a copy so the caller's input array is not mutated.",
        },
        pros: {
          bn: "হ্যাশ কলিশনের ঝুঁকি নেই এবং নিশ্চিত `O(n log n)` সময়।",
          en: "Deterministic worst-case runtime with no hashing overhead.",
        },
        cons: {
          bn: "হ্যাশ সেটের রৈখিক `O(n)` সমাধানের চেয়ে ধীর।",
          en: "Slower than the linear hash set approach for large arrays.",
        },
        code: {
          js: `function hasDuplicateLog(nums) {
  const sorted = nums.slice().sort((a, b) => a - b);
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] === sorted[i - 1]) {
      return true;
    }
  }
  return false;
}`,
          csharp: `using System;

public bool HasDuplicateLog(int[] nums)
{
    int[] copy = (int[])nums.Clone();
    Array.Sort(copy);
    for (int i = 1; i < copy.Length; i++)
    {
        if (copy[i] == copy[i - 1])
            return true;
    }
    return false;
}`,
          c: `#include <stdbool.h>
#include <stdlib.h>
#include <string.h>

static int cmpInt(const void* a, const void* b) {
    int x = *(const int*)a;
    int y = *(const int*)b;
    return (x > y) - (x < y);
}

bool hasDuplicateLog(const int* nums, int n) {
    if (n < 2) return false;
    int* copy = (int*)malloc((size_t)n * sizeof(int));
    if (!copy) return false;
    memcpy(copy, nums, (size_t)n * sizeof(int));
    qsort(copy, (size_t)n, sizeof(int), cmpInt);

    bool dup = false;
    for (int i = 1; i < n; i++) {
        if (copy[i] == copy[i - 1]) {
            dup = true;
            break;
        }
    }
    free(copy);
    return dup;
}`,
          rust: `pub fn has_duplicate_log(nums: &[i32]) -> bool {
    let mut copy = nums.to_vec();
    copy.sort_unstable();
    for pair in copy.windows(2) {
        if pair[0] == pair[1] {
            return true;
        }
    }
    false
}`,
        },
      },
      {
        id: "hash-set-optimal",
        label: { bn: "হ্যাশ সেট ট্র্যাকার", en: "Hash Set Seen Tracker" },
        badge: "Optimal",
        intuition: {
          bn: "একটি সেটে ইতোমধ্যে দেখা সংখ্যাগুলো রাখো; নতুন কোনো সংখ্যা আগেই সেটে থাকলে সেটিই ডুপ্লিকেট।",
          en: "Keep every visited number in a hash set; if a number is already present, return `true` immediately.",
        },
        steps: [
          { bn: "একটি খালি হ্যাশ সেট `seen` তৈরি করো।", en: "Initialize an empty hash set `seen`." },
          { bn: "প্রতিটি `val` এর জন্য `seen`-এ সেটি আছে কি না পরীক্ষা করো।", en: "For each `val`, check whether `seen` already contains it." },
          { bn: "থাকলে সাথে সাথে `true` রিটার্ন করো; না থাকলে `seen`-এ যোগ করো।", en: "If present return `true`; otherwise insert `val` into `seen`." },
          { bn: "লুপ শেষ হলে `false` রিটার্ন করো।", en: "Return `false` once the full array is scanned." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "প্রতিটি উপাদান একবার প্রসেস হয় এবং সেট লুকআপ ও ইনসার্ট গড়ে `O(1)`।",
          en: "Each element is processed once with average `O(1)` hash set operations.",
        },
        spaceExplain: {
          bn: "সব উপাদান ভিন্ন হলে সেটে মোট `n` টি মান জমা হবে।",
          en: "Stores up to `n` distinct entries in the worst case.",
        },
        pros: {
          bn: "সর্বোচ্চ গতি এবং প্রথম ডুপ্লিকেটেই আর্লি এক্সিট সুবিধা।",
          en: "Linear runtime with early exit on the very first duplicate.",
        },
        cons: {
          bn: "অতিরিক্ত `O(n)` মেমরি প্রয়োজন।",
          en: "Requires `O(n)` extra memory for the hash set.",
        },
        code: {
          js: `function hasDuplicateLog(nums) {
  const seen = new Set();
  for (const val of nums) {
    if (seen.has(val)) {
      return true;
    }
    seen.add(val);
  }
  return false;
}`,
          csharp: `using System.Collections.Generic;

public bool HasDuplicateLog(int[] nums)
{
    var seen = new HashSet<int>();
    foreach (int val in nums)
    {
        if (!seen.Add(val))
            return true;
    }
    return false;
}`,
          c: `#include <stdbool.h>
#include <stdlib.h>

typedef struct {
    int key;
    unsigned char used;
} Slot;

static unsigned int hashInt(int key, unsigned int cap) {
    unsigned int x = (unsigned int)key;
    x ^= x >> 16;
    x *= 0x7feb352dU;
    x ^= x >> 15;
    x *= 0x846ca68bU;
    x ^= x >> 16;
    return x & (cap - 1);
}

bool hasDuplicateLog(const int* nums, int n) {
    if (n < 2) return false;
    unsigned int cap = 16;
    while (cap < (unsigned int)n * 2U + 8U) cap <<= 1;
    Slot* table = (Slot*)calloc(cap, sizeof(Slot));
    if (!table) return false;

    for (int i = 0; i < n; i++) {
        unsigned int idx = hashInt(nums[i], cap);
        while (table[idx].used) {
            if (table[idx].key == nums[i]) {
                free(table);
                return true;
            }
            idx = (idx + 1) & (cap - 1);
        }
        table[idx].key = nums[i];
        table[idx].used = 1;
    }
    free(table);
    return false;
}`,
          rust: `use std::collections::HashSet;

pub fn has_duplicate_log(nums: &[i32]) -> bool {
    let mut seen = HashSet::with_capacity(nums.len());
    for &val in nums {
        if !seen.insert(val) {
            return true;
        }
    }
    false
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "অধিকাংশ ক্ষেত্রে **Hash Set Seen Tracker** সেরা সমাধান কারণ এটি এক পাসে `O(n)` সময়ে কাজ করে। মেমরি অত্যন্ত সীমিত হলে ইনপুট মডিফাই করা গেলে ইন-প্লেস সর্টিং ব্যবহার করা যায়।",
        en: "Use the **Hash Set Seen Tracker** as your default solution for `O(n)` speed. Fall back to in-place sorting only when memory is strictly constrained and mutation is permitted.",
      },
      rows: [
        {
          label: "Nested Pair Scan",
          time: "O(n^2)",
          space: "O(1)",
          bestWhen: { bn: "অতি ক্ষুদ্র অ্যারে (n < 32)", en: "Very small arrays (n < 32)" },
          verdict: { bn: "কেবল বেসলাইন", en: "Baseline only" },
        },
        {
          label: "Sort + Adjacent Check",
          time: "O(n log n)",
          space: "O(n)",
          bestWhen: { bn: "হ্যাশ এড়িয়ে নিশ্চিত গতি চাইলে", en: "Deterministic cost without hashing" },
          verdict: { bn: "ভালো বিকল্প", en: "Solid alternative" },
        },
        {
          label: "Hash Set Seen Tracker",
          time: "O(n)",
          space: "O(n)",
          bestWhen: { bn: "বড় ডেটাসেট ও দ্রুত রেসপন্স", en: "Large datasets and fast exit" },
          verdict: { bn: "প্রস্তাবিত সেরা", en: "Recommended optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "**ইনপুট অ্যারে মিউটেট করা:** JavaScript-এ `nums.sort()` সরাসরি মূল অ্যারে বদলে দেয় এবং ডিফল্টভাবে স্ট্রিং হিসেবে সর্ট করে (`10` চলে আসে `2`-এর আগে!)—অবশ্যই `nums.slice().sort((a, b) => a - b)` ব্যবহার করো।",
        en: "**Mutating or lexicographical JS sort:** `nums.sort()` mutates the input in place and sorts lexicographically (`10` before `2`); always copy and pass `(a, b) => a - b`.",
      },
      {
        bn: "**C ভাষায় বিয়োগ দিয়ে কম্প্যারেটর:** `*(int*)a - *(int*)b` লিখলে `-10^9` ও `10^9` বিয়োগে ওভারফ্লো হয়; নিরাপদ উপায় হলো `(x > y) - (x < y)`।",
        en: "**Subtraction overflow in C comparators:** `*(int*)a - *(int*)b` overflows on extreme 32-bit integers; prefer `(x > y) - (x < y)`.",
      },
    ],
    entryFn: "hasDuplicateLog",
    starterCode: {
      js: `function hasDuplicateLog(nums) {
  // Return true if any value appears at least twice, else false
  
}`,
      csharp: `public class Solution {
    public bool HasDuplicateLog(int[] nums) {
        return false;
    }
}`,
      c: `#include <stdbool.h>

bool hasDuplicateLog(const int* nums, int n) {
    return false;
}`,
      rust: `pub fn has_duplicate_log(nums: &[i32]) -> bool {
    false
}`,
    },
    testCases: [
      {
        id: "dl-1",
        inputDisplay: "nums = [14, 7, 22, 7, 3]",
        argsJson: "[[14, 7, 22, 7, 3]]",
        expectedJson: "true",
        explanation: {
          bn: "`7` দুবার উপস্থিত আছে।",
          en: "`7` appears twice.",
        },
      },
      {
        id: "dl-2",
        inputDisplay: "nums = [1, 2, 3, 4, 5]",
        argsJson: "[[1, 2, 3, 4, 5]]",
        expectedJson: "false",
        explanation: {
          bn: "সবগুলো উপাদান ভিন্ন।",
          en: "All elements are unique.",
        },
      },
      {
        id: "dl-3",
        inputDisplay: "nums = []",
        argsJson: "[[]]",
        expectedJson: "false",
        explanation: {
          bn: "খালি অ্যারেতে ডুপ্লিকেট নেই।",
          en: "Empty array has no duplicates.",
        },
      },
      {
        id: "dl-4",
        inputDisplay: "nums = [42]",
        argsJson: "[[42]]",
        expectedJson: "false",
        explanation: {
          bn: "একটি মাত্র উপাদান ডুপ্লিকেট হতে পারে না।",
          en: "A single element cannot form a duplicate.",
        },
      },
      {
        id: "dl-5",
        inputDisplay: "nums = [-9, 0, 12, -9]",
        argsJson: "[[-9, 0, 12, -9]]",
        expectedJson: "true",
        explanation: {
          bn: "ঋণাত্মক সংখ্যা `-9` দুবার এসেছে।",
          en: "Negative value `-9` repeats.",
        },
      },
    ],
    relatedLessonSlug: "csharp-collections-namespaces",
  },

  // =========================================================================
  // #20 group-anagram-signatures (Arrays & Hashing)
  // =========================================================================
  {
    slug: "group-anagram-signatures",
    number: 20,
    patternId: "arrays-hashing",
    difficulty: "Medium",
    rating: 1200,
    title: {
      bn: "অ্যানাগ্রাম সিগনেচার গ্রুপিং",
      en: "Group Anagram Signatures",
    },
    summary: {
      bn: "ছোট হাতের শব্দের তালিকা থেকে অ্যানাগ্রামগুলোকে একত্রে গ্রুপ করে নির্দিষ্ট ক্যাননিকাল ক্রমে সাজিয়ে রিটার্ন করো।",
      en: "Partition lowercase words into anagram groups and return them in deterministic canonical sorted order.",
    },
    statement: [
      {
        bn: "ছোট হাতের ASCII অক্ষর (`'a'`–`'z'`) দিয়ে গঠিত স্ট্রিংয়ের অ্যারে `words` দেওয়া আছে (খালি স্ট্রিং `\"\"` ও ডুপ্লিকেট শব্দ থাকতে পারে)। যে শব্দগুলো পরস্পরের **অ্যানাগ্রাম** (অর্থাৎ অক্ষরের সংখ্যা ও ধরন হুবহু এক), তাদের একই গ্রুপে রাখো।",
        en: "Given an array `words` of lowercase ASCII strings (which may include empty strings `\"\"` and duplicate words), group all strings that are **anagrams** of one another.",
      },
      {
        bn: "**ক্যাননিকাল আউটপুট ক্রম (বাধ্যতামূলক):** প্রতিটি টেস্ট কেসের উত্তর নির্ধারিত রাখতে প্রতিটি ভেতরের গ্রুপকে **লেক্সিকোগ্রাফিক্যালি (ASCII ascending)** সাজাও, এবং এরপর বাইরের অ্যারেটিকে প্রতিটি গ্রুপের প্রথম উপাদান **`group[0]`** অনুযায়ী লেক্সিকোগ্রাফিক্যালি সাজাও।",
        en: "**Canonical Output Order (Required):** For deterministic evaluation, sort every inner group **lexicographically (ASCII ascending)**, then sort the outer array lexicographically by each group's first element **`group[0]`**.",
      },
      {
        bn: "ডুপ্লিকেট শব্দ ইনপুটে যতবার থাকবে, সংশ্লিষ্ট গ্রুপেও ততবারই রাখতে হবে।",
        en: "Duplicate words must be preserved with their original multiplicity inside their group.",
      },
    ],
    examples: [
      {
        input: "words = [\"listen\", \"silent\", \"enlist\", \"rat\", \"tar\", \"art\"]",
        output: "[[\"art\", \"rat\", \"tar\"], [\"enlist\", \"listen\", \"silent\"]]",
        explanation: {
          bn: "প্রথম গ্রুপটি সাজিয়ে `[\"art\", \"rat\", \"tar\"]`, দ্বিতীয়টি `[\"enlist\", \"listen\", \"silent\"]`। `\"art\" < \"enlist\"` হওয়ায় বাইরের ক্রমও নির্ধারিত।",
          en: "Sorted inner groups are `[\"art\", \"rat\", \"tar\"]` and `[\"enlist\", \"listen\", \"silent\"]`; since `\"art\" < \"enlist\"`, the outer order is unique.",
        },
      },
      {
        input: "words = [\"tab\", \"bat\", \"tab\", \"cab\", \"abc\"]",
        output: "[[\"abc\", \"cab\"], [\"bat\", \"tab\", \"tab\"]]",
        explanation: {
          bn: "`\"tab\"` দুবার থাকায় গ্রুপে দুবারই আছে, এবং `\"abc\" < \"bat\"`।",
          en: "Both occurrences of `\"tab\"` stay in the group, and `\"abc\" < \"bat\"` orders the outer array.",
        },
      },
      {
        input: "words = []",
        output: "[]",
        explanation: {
          bn: "কোনো শব্দ না থাকলে ফলাফল খালি অ্যারে।",
          en: "An empty input list produces no groups.",
        },
      },
    ],
    constraints: [
      "0 <= words.length <= 10^4",
      "0 <= words[i].length <= 100",
      "Every character in words[i] is a lowercase English letter ('a'..'z').",
      "Output must sort each group lexicographically and sort groups by group[0].",
    ],
    hints: [
      {
        bn: "দুটি শব্দ অ্যানাগ্রাম কি না বোঝার সবচেয়ে সহজ উপায় হলো উভয়ের অক্ষর সাজানো (sorted string) — সমান হলেই তারা একই গ্রুপের।",
        en: "Two strings are anagrams if and only if sorting their characters produces the exact same canonical string.",
      },
      {
        bn: "শুধু ২৬টি ছোট হাতের অক্ষর থাকায় সর্ট না করে ২৬-দৈর্ঘ্যের ফ্রিকোয়েন্সি অ্যারে বানিয়ে একটি ইউনিক সিগনেচার কী (যেমন `#` দিয়ে আলাদা করা) তৈরি করা যায়।",
        en: "With only 26 lowercase letters, a 26-element count vector serialized with a delimiter (like `#`) builds a unique key without sorting each word.",
      },
      {
        bn: "JavaScript-এ `localeCompare` ব্যবহার না করে সরাসরি `<` / `>` তুলনা করো যাতে সব এনভায়রনমেন্টে ASCII ক্রম হুবহু এক থাকে।",
        en: "In JavaScript, compare strings with `<` and `>` rather than `localeCompare` so ordering is strictly deterministic ASCII.",
      },
    ],
    breakdown: [
      {
        bn: "**ক্যাননিকাল কী সংজ্ঞায়িত করো:** অ্যানাগ্রাম মানে অক্ষরের মাল্টিসেট সমান। তাই প্রতিটি শব্দ থেকে একটি সিগনেচার বানাতে হবে যা শুধু অক্ষরের সংখ্যার ওপর নির্ভর করে, ক্রমের ওপর নয়।",
        en: "**Define a canonical signature:** Anagrams share identical character multisets, so map each word to a signature that ignores character order.",
      },
      {
        bn: "**সরাসরি সমাধান (Brute Force):** এখনো গ্রুপে না-পড়া প্রতিটি শব্দ নিয়ে বাকি শব্দগুলোর সাথে অক্ষর সাজিয়ে তুলনা করো। এটি সঠিক কিন্তু `O(n² · k log k)` সময় নেয়।",
        en: "**Establish a baseline:** For each unassigned word, scan remaining words and compare sorted character forms—simple but `O(n² · k log k)`.",
      },
      {
        bn: "**সর্টেড-কী হ্যাশ ম্যাপ:** প্রতিটি শব্দের অক্ষর সাজিয়ে হ্যাশ ম্যাপের কী হিসেবে ব্যবহার করলে গ্রুপিং `O(n · k log k)` সময়ে নেমে আসে।",
        en: "**Group via sorted-key map:** Sorting each word once to form a map key drops grouping work to `O(n · k log k)`.",
      },
      {
        bn: "**ফ্রিকোয়েন্সি সিগনেচার ও ক্যাননিকাল সর্ট:** ২৬টি কাউন্ট ব্যবহার করে গ্রুপিং `O(n · k)` সময়ে সম্পন্ন হয়; শেষে শর্ত অনুযায়ী প্রতিটি গ্রুপ এবং `group[0]` দিয়ে বাইরের অ্যারে সাজাও।",
        en: "**Eliminate per-word sorting with 26-count keys:** Frequency serialization groups in `O(n · k)`; finish by sorting each inner group and the outer list by `group[0]`.",
      },
    ],
    approaches: [
      {
        id: "brute-force",
        label: { bn: "জোড়া ধরে অ্যানাগ্রাম যাচাই", en: "Pairwise Sorted Compare" },
        badge: "Brute Force",
        intuition: {
          bn: "প্রতিটি অব্যবহৃত শব্দকে নতুন গ্রুপের শুরু ধরে বাকি সব শব্দের সাথে অক্ষর সাজিয়ে মিলিয়ে দেখো।",
          en: "Start a new group with each unvisited word and scan forward comparing sorted strings.",
        },
        steps: [
          { bn: "কোন শব্দ গ্রুপে চলে গেছে তা রাখতে `used` বুলিয়ান অ্যারে নাও।", en: "Track assigned words with a `used` boolean array." },
          { bn: "প্রতিটি অব্যবহৃত `words[i]` এর সর্টেড সিগনেচার তৈরি করে নতুন গ্রুপ খোলো।", en: "For each unvisited `words[i]`, compute its sorted form and start a group." },
          { bn: "সব `j > i` ঘুরে যাদের সর্টেড ফর্ম সমান তাদের এই গ্রুপে যোগ করে `used[j] = true` করো।", en: "Scan `j > i`; add matching words to the group and mark `used[j] = true`." },
          { bn: "শেষে প্রতিটি গ্রুপ এবং বাইরের অ্যারে `group[0]` অনুযায়ী ASCII ক্রমে সাজাও।", en: "Sort each group and then sort the outer array by `group[0]`." },
        ],
        timeComplexity: "O(n^2 * k log k)",
        spaceComplexity: "O(n * k)",
        timeExplain: {
          bn: "`n²` জোড়া তুলনা হতে পারে এবং প্রতিটি শব্দের দৈর্ঘ্য `k` হলে অক্ষর সাজাতে `O(k log k)` লাগে।",
          en: "Up to `n²` pairwise comparisons, each potentially sorting length-`k` strings.",
        },
        spaceExplain: {
          bn: "সব শব্দ ও গ্রুপ সংরক্ষণে `O(n · k)` মেমরি লাগে।",
          en: "Stores all grouped strings in the output structure.",
        },
        pros: {
          bn: "হ্যাশ ম্যাপ ছাড়াই সহজে বোঝা যায়।",
          en: "Easy to trace without designing a custom hash key.",
        },
        cons: {
          bn: "`n` বড় হলে অত্যন্ত ধীর।",
          en: "Quadratic scaling makes it impractical for thousands of words.",
        },
        code: {
          js: `function groupAnagrams(words) {
  const cmpStr = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
  const sig = (w) => w.split("").sort().join("");
  const used = new Array(words.length).fill(false);
  const groups = [];

  for (let i = 0; i < words.length; i++) {
    if (used[i]) continue;
    used[i] = true;
    const baseSig = sig(words[i]);
    const group = [words[i]];
    for (let j = i + 1; j < words.length; j++) {
      if (!used[j] && sig(words[j]) === baseSig) {
        used[j] = true;
        group.push(words[j]);
      }
    }
    group.sort(cmpStr);
    groups.push(group);
  }
  groups.sort((a, b) => cmpStr(a[0], b[0]));
  return groups;
}`,
          csharp: `using System;
using System.Collections.Generic;

public IList<IList<string>> GroupAnagrams(string[] words)
{
    static string Sig(string w)
    {
        char[] arr = w.ToCharArray();
        Array.Sort(arr);
        return new string(arr);
    }

    var used = new bool[words.Length];
    var groups = new List<IList<string>>();

    for (int i = 0; i < words.Length; i++)
    {
        if (used[i]) continue;
        used[i] = true;
        string baseSig = Sig(words[i]);
        var group = new List<string> { words[i] };

        for (int j = i + 1; j < words.Length; j++)
        {
            if (!used[j] && Sig(words[j]) == baseSig)
            {
                used[j] = true;
                group.Add(words[j]);
            }
        }
        group.Sort(StringComparer.Ordinal);
        groups.Add(group);
    }
    groups.Sort((a, b) => string.CompareOrdinal(a[0], b[0]));
    return groups;
}`,
          c: `#include <stdbool.h>
#include <stdlib.h>
#include <string.h>

static int cmpChar(const void* a, const void* b) {
    return (*(const unsigned char*)a) - (*(const unsigned char*)b);
}

static int cmpStrPtr(const void* a, const void* b) {
    return strcmp(*(const char* const*)a, *(const char* const*)b);
}

typedef struct { char** items; int size; } Group;

static int cmpGroup(const void* a, const void* b) {
    return strcmp(((const Group*)a)->items[0], ((const Group*)b)->items[0]);
}

static char* makeSig(const char* w) {
    size_t len = strlen(w);
    char* s = (char*)malloc(len + 1);
    memcpy(s, w, len + 1);
    qsort(s, len, 1, cmpChar);
    return s;
}

char*** groupAnagrams(const char** words, int n, int* returnSize, int** returnColumnSizes) {
    bool* used = (bool*)calloc((size_t)(n > 0 ? n : 1), sizeof(bool));
    Group* groups = (Group*)malloc((size_t)(n > 0 ? n : 1) * sizeof(Group));
    int gCount = 0;

    for (int i = 0; i < n; i++) {
        if (used[i]) continue;
        used[i] = true;
        char* baseSig = makeSig(words[i]);
        char** items = (char**)malloc((size_t)n * sizeof(char*));
        int sz = 0;
        items[sz++] = strdup(words[i]);

        for (int j = i + 1; j < n; j++) {
            if (!used[j]) {
                char* s = makeSig(words[j]);
                if (strcmp(s, baseSig) == 0) {
                    used[j] = true;
                    items[sz++] = strdup(words[j]);
                }
                free(s);
            }
        }
        free(baseSig);
        qsort(items, (size_t)sz, sizeof(char*), cmpStrPtr);
        groups[gCount].items = items;
        groups[gCount].size = sz;
        gCount++;
    }
    free(used);
    qsort(groups, (size_t)gCount, sizeof(Group), cmpGroup);

    char*** out = (char***)malloc((size_t)(gCount > 0 ? gCount : 1) * sizeof(char**));
    *returnColumnSizes = (int*)malloc((size_t)(gCount > 0 ? gCount : 1) * sizeof(int));
    for (int i = 0; i < gCount; i++) {
        out[i] = groups[i].items;
        (*returnColumnSizes)[i] = groups[i].size;
    }
    free(groups);
    *returnSize = gCount;
    return out;
}`,
          rust: `pub fn group_anagrams(words: &[String]) -> Vec<Vec<String>> {
    fn sig(w: &str) -> Vec<u8> {
        let mut b = w.as_bytes().to_vec();
        b.sort_unstable();
        b
    }

    let mut used = vec![false; words.len()];
    let mut groups: Vec<Vec<String>> = Vec::new();

    for i in 0..words.len() {
        if used[i] {
            continue;
        }
        used[i] = true;
        let base_sig = sig(&words[i]);
        let mut group = vec![words[i].clone()];

        for j in (i + 1)..words.len() {
            if !used[j] && sig(&words[j]) == base_sig {
                used[j] = true;
                group.push(words[j].clone());
            }
        }
        group.sort();
        groups.push(group);
    }
    groups.sort_by(|a, b| a[0].cmp(&b[0]));
    groups
}`,
        },
      },
      {
        id: "sorted-key-map",
        label: { bn: "সর্টেড-কী হ্যাশ ম্যাপ", en: "Sorted-Key Hash Map" },
        badge: "Better",
        intuition: {
          bn: "প্রতিটি শব্দের অক্ষর একবার সাজিয়ে সেটিকে হ্যাশ ম্যাপের কী হিসেবে ব্যবহার করে সংশ্লিষ্ট গ্রুপে রাখো।",
          en: "Sort each word's characters once to form a map key, collecting all matching anagrams under that bucket.",
        },
        steps: [
          { bn: "একটি হ্যাশ ম্যাপ `buckets` নাও (`sortedWord -> string[]`)।", en: "Create a map `buckets` from `sortedWord` to `string[]`." },
          { bn: "প্রতিটি শব্দ `w` এর অক্ষর সাজিয়ে কী `key` তৈরি করো এবং `buckets[key]`-এ `w` যোগ করো।", en: "For each word `w`, sort its characters to form `key` and append `w` to `buckets[key]`." },
          { bn: "প্রতিটি গ্রুপ লেক্সিকোগ্রাফিক্যালি সাজাও।", en: "Sort each inner group lexicographically." },
          { bn: "গ্রুপগুলোর তালিকা `group[0]` অনুযায়ী সাজিয়ে রিটার্ন করো।", en: "Sort the outer array by `group[0]` and return it." },
        ],
        timeComplexity: "O(n * k log k)",
        spaceComplexity: "O(n * k)",
        timeExplain: {
          bn: "`n` টি শব্দের প্রতিটিকে সাজাতে `O(k log k)` লাগে; শেষে ক্যাননিকাল আউটপুট সর্ট যোগ হয়।",
          en: "Sorting each of the `n` words of length `k` takes `O(n · k log k)`, dominating the grouping phase.",
        },
        spaceExplain: {
          bn: "হ্যাশ ম্যাপে প্রতিটি শব্দের রেফারেন্স ও সর্টেড কী থাকে।",
          en: "Stores keys and grouped word lists totaling `O(n · k)` space.",
        },
        pros: {
          bn: "খুব সংক্ষিপ্ত কোড এবং ইউনিকোড বা যেকোনো বর্ণমালার জন্যও কাজ করে।",
          en: "Very concise and naturally generalizes beyond 26 lowercase letters.",
        },
        cons: {
          bn: "শব্দ খুব লম্বা (`k` বড়) হলে প্রতিটি শব্দ সর্ট করার `log k` খরচ বেড়ে যায়।",
          en: "Per-word character sorting adds a `log k` factor when strings are long.",
        },
        code: {
          js: `function groupAnagrams(words) {
  const cmpStr = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
  const buckets = new Map();

  for (const w of words) {
    const key = w.split("").sort().join("");
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(w);
  }

  const groups = Array.from(buckets.values());
  for (const g of groups) g.sort(cmpStr);
  groups.sort((a, b) => cmpStr(a[0], b[0]));
  return groups;
}`,
          csharp: `using System;
using System.Collections.Generic;

public IList<IList<string>> GroupAnagrams(string[] words)
{
    var buckets = new Dictionary<string, List<string>>();
    foreach (string w in words)
    {
        char[] arr = w.ToCharArray();
        Array.Sort(arr);
        string key = new string(arr);
        if (!buckets.TryGetValue(key, out var list))
        {
            list = new List<string>();
            buckets[key] = list;
        }
        list.Add(w);
    }

    var groups = new List<IList<string>>(buckets.Count);
    foreach (var list in buckets.Values)
    {
        list.Sort(StringComparer.Ordinal);
        groups.Add(list);
    }
    groups.Sort((a, b) => string.CompareOrdinal(a[0], b[0]));
    return groups;
}`,
          c: `#include <stdlib.h>
#include <string.h>

typedef struct { char* key; char* word; } Entry;

static int cmpChar(const void* a, const void* b) {
    return (*(const unsigned char*)a) - (*(const unsigned char*)b);
}

static int cmpEntry(const void* a, const void* b) {
    const Entry* p = (const Entry*)a;
    const Entry* q = (const Entry*)b;
    int c = strcmp(p->key, q->key);
    if (c != 0) return c;
    return strcmp(p->word, q->word);
}

typedef struct { char** items; int size; } Group;

static int cmpGroup(const void* a, const void* b) {
    return strcmp(((const Group*)a)->items[0], ((const Group*)b)->items[0]);
}

char*** groupAnagrams(const char** words, int n, int* returnSize, int** returnColumnSizes) {
    if (n == 0) {
        *returnSize = 0;
        *returnColumnSizes = NULL;
        return NULL;
    }
    Entry* entries = (Entry*)malloc((size_t)n * sizeof(Entry));
    for (int i = 0; i < n; i++) {
        size_t len = strlen(words[i]);
        char* k = (char*)malloc(len + 1);
        memcpy(k, words[i], len + 1);
        qsort(k, len, 1, cmpChar);
        entries[i].key = k;
        entries[i].word = strdup(words[i]);
    }
    qsort(entries, (size_t)n, sizeof(Entry), cmpEntry);

    Group* groups = (Group*)malloc((size_t)n * sizeof(Group));
    int gCount = 0;
    for (int i = 0; i < n; ) {
        int j = i;
        while (j < n && strcmp(entries[i].key, entries[j].key) == 0) j++;
        int sz = j - i;
        char** items = (char**)malloc((size_t)sz * sizeof(char*));
        for (int t = 0; t < sz; t++) {
            items[t] = entries[i + t].word;
            free(entries[i + t].key);
        }
        groups[gCount].items = items;
        groups[gCount].size = sz;
        gCount++;
        i = j;
    }
    free(entries);
    qsort(groups, (size_t)gCount, sizeof(Group), cmpGroup);

    char*** out = (char***)malloc((size_t)gCount * sizeof(char**));
    *returnColumnSizes = (int*)malloc((size_t)gCount * sizeof(int));
    for (int i = 0; i < gCount; i++) {
        out[i] = groups[i].items;
        (*returnColumnSizes)[i] = groups[i].size;
    }
    free(groups);
    *returnSize = gCount;
    return out;
}`,
          rust: `use std::collections::HashMap;

pub fn group_anagrams(words: &[String]) -> Vec<Vec<String>> {
    let mut buckets: HashMap<Vec<u8>, Vec<String>> = HashMap::new();
    for w in words {
        let mut key = w.as_bytes().to_vec();
        key.sort_unstable();
        buckets.entry(key).or_default().push(w.clone());
    }

    let mut groups: Vec<Vec<String>> = buckets
        .into_values()
        .map(|mut g| {
            g.sort();
            g
        })
        .collect();
    groups.sort_by(|a, b| a[0].cmp(&b[0]));
    groups
}`,
        },
      },
      {
        id: "freq-signature-optimal",
        label: { bn: "২৬-অক্ষর ফ্রিকোয়েন্সি সিগনেচার", en: "26-Letter Frequency Key" },
        badge: "Optimal",
        intuition: {
          bn: "শব্দ সর্ট করার বদলে `'a'..'z'` অক্ষরের ২৬টি কাউন্ট গুনে সেগুলোকে `#` দিয়ে জুড়ে ইউনিক হ্যাশ কী তৈরি করো।",
          en: "Skip sorting each word by counting its 26 lowercase letters and joining counts with `#` to build a collision-free key.",
        },
        steps: [
          { bn: "প্রতিটি শব্দ `w` এর জন্য ২৬ দৈর্ঘ্যের `counts` অ্যারে শূন্য দিয়ে শুরু করো।", en: "For each word `w`, initialize a 26-slot `counts` array to zeros." },
          { bn: "প্রতিটি অক্ষরের জন্য `counts[ch - 'a']++` করো।", en: "Increment `counts[ch - 'a']` for every character in `w`." },
          { bn: "`counts.join('#')` সিগনেচারকে কী ধরে `buckets`-এ `w` জমা রাখো।", en: "Serialize `counts` with `'#'` separators and push `w` into `buckets[key]`." },
          { bn: "সব গ্রুপের ভেতরে এবং শেষে `group[0]` অনুযায়ী বাইরের অ্যারে ASCII ক্রমে সাজিয়ে রিটার্ন করো।", en: "Sort each inner group lexicographically, then sort the outer array by `group[0]`." },
        ],
        timeComplexity: "O(n * k + n log n)",
        spaceComplexity: "O(n * k)",
        timeExplain: {
          bn: "গ্রুপিং ধাপটি সম্পূর্ণ `O(n · k)` (যেহেতু ২৬টি স্লট ধ্রুবক); আর বাধ্যতামূলক ক্যাননিকাল আউটপুট সাজাতে অতিরিক্ত `O(n log n)` তুলনা (সর্বোচ্চ `O(n · k log n)` অক্ষর তুলনা) লাগে।",
          en: "Grouping itself runs in strict `O(n · k)` because 26 is constant; enforcing the canonical sorted output adds `O(n log n)` string comparisons (worst-case `O(n · k log n)` if strings tie deeply).",
        },
        spaceExplain: {
          bn: "হ্যাশ ম্যাপ ও ফলাফল অ্যারেতে মোট `O(n · k)` মেমরি ব্যবহৃত হয়।",
          en: "Stores the grouped words and fixed-size frequency keys in `O(n · k)` space.",
        },
        pros: {
          bn: "দীর্ঘ শব্দের ক্ষেত্রে সর্টিং কী-এর `O(k log k)` ওভারহেড পুরোপুরি দূর করে।",
          en: "Eliminates per-word `O(k log k)` sorting, shining when words are long.",
        },
        cons: {
          bn: "নির্দিষ্ট বর্ণমালা (`'a'..'z'`) এর ওপর নির্ভরশীল; বড় ইউনিকোড সেটে সর্টেড-কী বা ম্যাপ-কী ভালো।",
          en: "Assumes a small fixed alphabet (`'a'..'z'`).",
        },
        code: {
          js: `function groupAnagrams(words) {
  const cmpStr = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
  const buckets = new Map();

  for (const w of words) {
    const counts = new Array(26).fill(0);
    for (let i = 0; i < w.length; i++) {
      counts[w.charCodeAt(i) - 97]++;
    }
    const key = counts.join("#");
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(w);
  }

  const groups = Array.from(buckets.values());
  for (const g of groups) g.sort(cmpStr);
  groups.sort((a, b) => cmpStr(a[0], b[0]));
  return groups;
}`,
          csharp: `using System;
using System.Collections.Generic;
using System.Text;

public IList<IList<string>> GroupAnagrams(string[] words)
{
    var buckets = new Dictionary<string, List<string>>();
    var sb = new StringBuilder(64);
    int[] counts = new int[26];

    foreach (string w in words)
    {
        Array.Clear(counts, 0, 26);
        foreach (char ch in w)
            counts[ch - 'a']++;

        sb.Clear();
        for (int i = 0; i < 26; i++)
        {
            if (i > 0) sb.Append('#');
            sb.Append(counts[i]);
        }
        string key = sb.ToString();
        if (!buckets.TryGetValue(key, out var list))
        {
            list = new List<string>();
            buckets[key] = list;
        }
        list.Add(w);
    }

    var groups = new List<IList<string>>(buckets.Count);
    foreach (var list in buckets.Values)
    {
        list.Sort(StringComparer.Ordinal);
        groups.Add(list);
    }
    groups.Sort((a, b) => string.CompareOrdinal(a[0], b[0]));
    return groups;
}`,
          c: `#include <stdlib.h>
#include <string.h>

typedef struct { int counts[26]; char* word; } FreqEntry;

static int cmpFreqEntry(const void* a, const void* b) {
    const FreqEntry* p = (const FreqEntry*)a;
    const FreqEntry* q = (const FreqEntry*)b;
    int c = memcmp(p->counts, q->counts, sizeof(p->counts));
    if (c != 0) return c;
    return strcmp(p->word, q->word);
}

typedef struct { char** items; int size; } Group;

static int cmpGroup(const void* a, const void* b) {
    return strcmp(((const Group*)a)->items[0], ((const Group*)b)->items[0]);
}

char*** groupAnagrams(const char** words, int n, int* returnSize, int** returnColumnSizes) {
    if (n == 0) {
        *returnSize = 0;
        *returnColumnSizes = NULL;
        return NULL;
    }
    FreqEntry* entries = (FreqEntry*)calloc((size_t)n, sizeof(FreqEntry));
    for (int i = 0; i < n; i++) {
        for (const char* p = words[i]; *p; p++) {
            entries[i].counts[*p - 'a']++;
        }
        entries[i].word = strdup(words[i]);
    }
    qsort(entries, (size_t)n, sizeof(FreqEntry), cmpFreqEntry);

    Group* groups = (Group*)malloc((size_t)n * sizeof(Group));
    int gCount = 0;
    for (int i = 0; i < n; ) {
        int j = i;
        while (j < n && memcmp(entries[i].counts, entries[j].counts, sizeof(entries[i].counts)) == 0) {
            j++;
        }
        int sz = j - i;
        char** items = (char**)malloc((size_t)sz * sizeof(char*));
        for (int t = 0; t < sz; t++) items[t] = entries[i + t].word;
        groups[gCount].items = items;
        groups[gCount].size = sz;
        gCount++;
        i = j;
    }
    free(entries);
    qsort(groups, (size_t)gCount, sizeof(Group), cmpGroup);

    char*** out = (char***)malloc((size_t)gCount * sizeof(char**));
    *returnColumnSizes = (int*)malloc((size_t)gCount * sizeof(int));
    for (int i = 0; i < gCount; i++) {
        out[i] = groups[i].items;
        (*returnColumnSizes)[i] = groups[i].size;
    }
    free(groups);
    *returnSize = gCount;
    return out;
}`,
          rust: `use std::collections::HashMap;

pub fn group_anagrams(words: &[String]) -> Vec<Vec<String>> {
    let mut buckets: HashMap<[u32; 26], Vec<String>> = HashMap::new();
    for w in words {
        let mut counts = [0u32; 26];
        for b in w.bytes() {
            counts[(b - b'a') as usize] += 1;
        }
        buckets.entry(counts).or_default().push(w.clone());
    }

    let mut groups: Vec<Vec<String>> = buckets
        .into_values()
        .map(|mut g| {
            g.sort();
            g
        })
        .collect();
    groups.sort_by(|a, b| a[0].cmp(&b[0]));
    groups
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "ছোট হাতের ইংরেজি অক্ষরের জন্য **26-Letter Frequency Key** গ্রুপিংয়ের সময় `O(n · k)` রাখে। আর যদি ইউনিকোড বা বড় ক্যারেক্টার সেট থাকে, তবে **Sorted-Key Hash Map** বেশি ব্যবহারিক।",
        en: "Use the **26-Letter Frequency Key** for lowercase ASCII to achieve `O(n · k)` grouping. Prefer the **Sorted-Key Hash Map** when inputs contain arbitrary Unicode characters.",
      },
      rows: [
        {
          label: "Pairwise Sorted Compare",
          time: "O(n^2 * k log k)",
          space: "O(n * k)",
          bestWhen: { bn: "অতি ছোট তালিকা", en: "Tiny word lists" },
          verdict: { bn: "কেবল বেসলাইন", en: "Baseline only" },
        },
        {
          label: "Sorted-Key Hash Map",
          time: "O(n * k log k)",
          space: "O(n * k)",
          bestWhen: { bn: "যেকোনো বর্ণমালা ও ছোট শব্দ", en: "Arbitrary alphabet or short words" },
          verdict: { bn: "সহজ ও ভালো", en: "Clean alternative" },
        },
        {
          label: "26-Letter Frequency Key",
          time: "O(n * k + n log n)",
          space: "O(n * k)",
          bestWhen: { bn: "দীর্ঘ lowercase ASCII শব্দ", en: "Long lowercase ASCII words" },
          verdict: { bn: "প্রস্তাবিত সেরা", en: "Recommended optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "**ডিলিমিটার ছাড়া কাউন্ট জোড়া:** `counts.join(\"\")` করলে `[1, 11]` এবং `[11, 1]` দুটোই `\"111\"` হয়ে সংঘর্ষ ঘটাবে! সবসময় `#` বা `,` ডিলিমিটার ব্যবহার করো।",
        en: "**Joining counts without a delimiter:** `counts.join(\"\")` collides `[1, 11]` with `[11, 1]` as `\"111\"`. Always separate buckets with `#` or `,`.",
      },
      {
        bn: "**ক্যাননিকাল ক্রম ভুলে যাওয়া:** গ্রুপগুলো সঠিক হলেও ভেতরের শব্দ বা বাইরের `group[0]` সাজানো না থাকলে ডিপ-ইকুয়ালিটি টেস্ট ফেল করবে।",
        en: "**Skipping canonical output sorting:** Correct groupings still fail strict equality checks if inner groups or outer `group[0]` keys are unsorted.",
      },
      {
        bn: "**`localeCompare` বিভ্রাট:** ভিন্ন সিস্টেম লোকালে `localeCompare` ভিন্ন ক্রম দিতে পারে—ASCII ক্রমের জন্য সবসময় `<` / `>` বা `StringComparer.Ordinal` ব্যবহার করো।",
        en: "**Locale-sensitive sorting:** `localeCompare` varies across OS locales; use plain `<` / `>` or `StringComparer.Ordinal` for pure ASCII order.",
      },
    ],
    entryFn: "groupAnagrams",
    starterCode: {
      js: `function groupAnagrams(words) {
  // Group anagrams; sort each inner group and sort outer array by group[0] lexicographically
  
}`,
      csharp: `using System.Collections.Generic;

public class Solution {
    public IList<IList<string>> GroupAnagrams(string[] words) {
        return new List<IList<string>>();
    }
}`,
      c: `char*** groupAnagrams(const char** words, int n, int* returnSize, int** returnColumnSizes) {
    *returnSize = 0;
    *returnColumnSizes = NULL;
    return NULL;
}`,
      rust: `pub fn group_anagrams(words: &[String]) -> Vec<Vec<String>> {
    vec![]
}`,
    },
    testCases: [
      {
        id: "ga-1",
        inputDisplay: "words = [\"listen\", \"silent\", \"enlist\", \"rat\", \"tar\", \"art\"]",
        argsJson: "[[\"listen\", \"silent\", \"enlist\", \"rat\", \"tar\", \"art\"]]",
        expectedJson: "[[\"art\", \"rat\", \"tar\"], [\"enlist\", \"listen\", \"silent\"]]",
        explanation: {
          bn: "দুটি অ্যানাগ্রাম গ্রুপ; ভেতরে ও বাইরে ASCII ক্রমে সাজানো।",
          en: "Two anagram groups sorted inside and by `group[0]`.",
        },
      },
      {
        id: "ga-2",
        inputDisplay: "words = [\"loop\", \"pool\", \"polo\", \"desk\"]",
        argsJson: "[[\"loop\", \"pool\", \"polo\", \"desk\"]]",
        expectedJson: "[[\"desk\"], [\"loop\", \"polo\", \"pool\"]]",
        explanation: {
          bn: "`\"desk\"` একাই একটি গ্রুপ এবং `\"desk\" < \"loop\"`।",
          en: "`\"desk\"` forms a singleton group before `\"loop\"`.",
        },
      },
      {
        id: "ga-3",
        inputDisplay: "words = []",
        argsJson: "[[]]",
        expectedJson: "[]",
        explanation: {
          bn: "খালি ইনপুটে খালি আউটপুট।",
          en: "Empty input returns an empty array.",
        },
      },
      {
        id: "ga-4",
        inputDisplay: "words = [\"\"]",
        argsJson: "[[\"\"]]",
        expectedJson: "[[\"\"]]",
        explanation: {
          bn: "খালি স্ট্রিং নিজেই একটি বৈধ গ্রুপ তৈরি করে।",
          en: "A single empty string forms one group containing `\"\"`.",
        },
      },
      {
        id: "ga-5",
        inputDisplay: "words = [\"tab\", \"bat\", \"tab\", \"cab\", \"abc\"]",
        argsJson: "[[\"tab\", \"bat\", \"tab\", \"cab\", \"abc\"]]",
        expectedJson: "[[\"abc\", \"cab\"], [\"bat\", \"tab\", \"tab\"]]",
        explanation: {
          bn: "ডুপ্লিকেট `\"tab\"` সংরক্ষিত আছে এবং `\"abc\" < \"bat\"`।",
          en: "Duplicate `\"tab\"` is kept and groups are ordered by first element.",
        },
      },
    ],
    relatedLessonSlug: "csharp-collections-namespaces",
  },

  // =========================================================================
  // #21 sorted-pair-sum (Two Pointers)
  // =========================================================================
  {
    slug: "sorted-pair-sum",
    number: 21,
    patternId: "two-pointers",
    difficulty: "Easy",
    rating: 900,
    title: {
      bn: "সর্টেড পেয়ার সাম",
      en: "Sorted Pair Sum",
    },
    summary: {
      bn: "আগে থেকেই সর্ট করা অ্যারেতে `O(1)` অতিরিক্ত মেমরিতে এমন দুটি সূচক খুঁজে বের করো যাদের যোগফল টার্গেটের সমান।",
      en: "Exploit ascending order to locate two 0-based indices summing to `target` in `O(1)` extra space.",
    },
    statement: [
      {
        bn: "ছোট থেকে বড় ক্রমে (non-decreasing) সাজানো একটি পূর্ণসংখ্যার অ্যারে `nums` এবং একটি `target` দেওয়া আছে।",
        en: "You are given an integer array `nums` sorted in non-decreasing order and a target integer `target`.",
      },
      {
        bn: "এমন দুটি ভিন্ন **0-based সূচক `[i, j]` (`i < j`)** রিটার্ন করো যেন `nums[i] + nums[j] === target` হয়। কোনো বৈধ জোড়া না থাকলে `[]` রিটার্ন করো।",
        en: "Return the **0-based index pair `[i, j]` (`i < j`)** such that `nums[i] + nums[j] === target`, or `[]` if no valid pair exists.",
      },
      {
        bn: "প্রতিটি ইনপুটে সর্বোচ্চ একটিই বৈধ সমাধান থাকবে।",
        en: "You may assume each input contains at most one valid pair.",
      },
    ],
    examples: [
      {
        input: "nums = [2, 5, 8, 13, 19], target = 13",
        output: "[1, 2]",
        explanation: {
          bn: "`nums[1] + nums[2] = 5 + 8 = 13`।",
          en: "`nums[1] + nums[2] = 5 + 8 = 13`.",
        },
      },
      {
        input: "nums = [-10, -3, 0, 3, 7], target = 0",
        output: "[1, 3]",
        explanation: {
          bn: "`nums[1] + nums[3] = -3 + 3 = 0`।",
          en: "`nums[1] + nums[3] = -3 + 3 = 0`.",
        },
      },
      {
        input: "nums = [1, 3, 6, 10], target = 12",
        output: "[]",
        explanation: {
          bn: "কোনো দুটি উপাদানের যোগফল `12` নয়।",
          en: "No pair sums to `12`.",
        },
      },
    ],
    constraints: [
      "0 <= nums.length <= 10^5",
      "-10^9 <= nums[i] <= 10^9",
      "-10^9 <= target <= 10^9",
      "nums is sorted in non-decreasing order.",
      "At most one valid pair exists for each input.",
    ],
    hints: [
      {
        bn: "হ্যাশ ম্যাপ নিলে `O(n)` মেমরি খরচ হয়, কিন্তু এখানে অ্যারে আগে থেকেই সর্টেড—এই ক্রমটাকেই কাজে লাগাও।",
        en: "A hash map uses `O(n)` memory; here the array is already sorted—use that ordering instead.",
      },
      {
        bn: "বাম প্রান্তে `left = 0` এবং ডান প্রান্তে `right = n - 1` রাখো। যোগফল বেশি হলে বড় মানটি বাদ দিতে `right--` করো।",
        en: "Start `left = 0` and `right = n - 1`. If the sum is too large, shrink `right--` to lower it.",
      },
      {
        bn: "যোগফল কম হলে ছোট মানটি বাদ দিতে `left++` করো—প্রতি ধাপে একটি সূচক নিশ্চিতভাবে বাতিল হয়।",
        en: "If the sum is too small, advance `left++` to raise it—every step safely eliminates one endpoint.",
      },
    ],
    breakdown: [
      {
        bn: "**কেন সর্টেড ডেটা গুরুত্বপূর্ণ:** অসর্টেড অ্যারেতে কমপ্লিমেন্ট খুঁজতে হ্যাশ ম্যাপ লাগে, কিন্তু সর্টেড অ্যারেতে আমরা জানি কোন দিকে গেলে যোগফল বাড়বে বা কমবে।",
        en: "**Why sortedness matters:** Unsorted arrays need hash lookup, but sorted order tells us immediately whether moving a pointer increases or decreases the sum.",
      },
      {
        bn: "**বেসলাইন (Brute Force):** সব `(i, j)` জোড়া পরীক্ষা করো (`O(n²) / O(1)`)। এটি সর্টেড বৈশিষ্ট্যটি ব্যবহারই করে না।",
        en: "**Baseline scan:** Double loops test every pair in `O(n²) / O(1)` without leveraging sorted order.",
      },
      {
        bn: "**বাইনারি সার্চ (Better):** প্রতিটি `i`-এর জন্য ডান পাশের সাবঅ্যারে `[i+1..n-1]`-এ `target - nums[i]` বাইনারি সার্চ করো। সময় `O(n log n)`, মেমরি `O(1)`।",
        en: "**Binary search improvement:** For each `i`, binary-search `[i+1..n-1]` for `target - nums[i]` in `O(n log n)` time and `O(1)` space.",
      },
      {
        bn: "**টু পয়েন্টার্স (Optimal):** দুই প্রান্ত থেকে পয়েন্টার এগোলে `sum > target` মানে ডানের মানটি সবচেয়ে ছোট মানের সাথেও বেশি, তাই সেটি বাদ। এভাবে মোট `O(n)` সময়ে ও `O(1)` মেমরিতে সমাধান মেলে।",
        en: "**Two pointers optimal:** Whenever `sum > target`, `nums[right]` is too big even with the smallest remaining value, so decrement `right`; symmetrically increment `left` when `sum < target`.",
      },
    ],
    approaches: [
      {
        id: "brute-force",
        label: { bn: "সকল জোড়া পরীক্ষা", en: "Nested Pair Scan" },
        badge: "Brute Force",
        intuition: {
          bn: "সর্টেড বৈশিষ্ট্য উপেক্ষা করে সরাসরি সব `(i, j)` জোড়া পরীক্ষা করো।",
          en: "Ignore the sorting and directly test every `(i, j)` pair with `i < j`.",
        },
        steps: [
          { bn: "`i = 0..n-1` এবং `j = i+1..n-1` নেস্টেড লুপ চালাও।", en: "Run nested loops for `i = 0..n-1` and `j = i+1..n-1`." },
          { bn: "যোগফল `target` হলে `[i, j]` রিটার্ন করো।", en: "Return `[i, j]` when `nums[i] + nums[j] === target`." },
          { bn: "কোনো মিল না পেলে `[]` রিটার্ন করো।", en: "Return `[]` if no match exists." },
        ],
        timeComplexity: "O(n^2)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "সর্বোচ্চ `n(n-1)/2` টি যোগফল যাচাই হয়।",
          en: "Performs up to `n(n - 1) / 2` pair checks.",
        },
        spaceExplain: {
          bn: "অতিরিক্ত মেমরি শূন্য।",
          en: "Uses constant extra memory.",
        },
        pros: {
          bn: "সর্ট না থাকলেও কাজ করে এবং লেখা সহজ।",
          en: "Trivial to write and works even on unsorted input.",
        },
        cons: {
          bn: "সর্টেড অ্যারের সুবিধা নেয় না, বড় ইনপুটে ধীর।",
          en: "Wastes the sorted property and scales quadratically.",
        },
        code: {
          js: `function sortedPairSum(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) {
        return [i, j];
      }
    }
  }
  return [];
}`,
          csharp: `using System;

public int[] SortedPairSum(int[] nums, int target)
{
    for (int i = 0; i < nums.Length; i++)
    {
        for (int j = i + 1; j < nums.Length; j++)
        {
            if ((long)nums[i] + nums[j] == target)
                return new[] { i, j };
        }
    }
    return Array.Empty<int>();
}`,
          c: `#include <stdlib.h>

int* sortedPairSum(const int* nums, int n, int target, int* returnSize) {
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if ((long long)nums[i] + nums[j] == target) {
                int* out = (int*)malloc(2 * sizeof(int));
                out[0] = i;
                out[1] = j;
                *returnSize = 2;
                return out;
            }
        }
    }
    *returnSize = 0;
    return NULL;
}`,
          rust: `pub fn sorted_pair_sum(nums: &[i32], target: i32) -> Vec<usize> {
    for i in 0..nums.len() {
        for j in (i + 1)..nums.len() {
            if (nums[i] as i64) + (nums[j] as i64) == (target as i64) {
                return vec![i, j];
            }
        }
    }
    vec![]
}`,
        },
      },
      {
        id: "binary-search-complement",
        label: { bn: "বাইনারি সার্চ কমপ্লিমেন্ট", en: "Binary Search Complement" },
        badge: "Better",
        intuition: {
          bn: "একটি সূচক `i` স্থির রেখে ডান দিকের সর্টেড অংশে বাইনারি সার্চ দিয়ে `target - nums[i]` খোঁজো।",
          en: "Fix index `i` and binary-search the sorted suffix `[i + 1..n - 1]` for `target - nums[i]`.",
        },
        steps: [
          { bn: "`i = 0` থেকে `n - 2` পর্যন্ত লুপ চালাও এবং `need = target - nums[i]` হিসাব করো।", en: "Loop `i` from `0` to `n - 2` and compute `need = target - nums[i]`." },
          { bn: "`lo = i + 1, hi = n - 1` ধরে বাইনারি সার্চ চালাও।", en: "Binary-search within `[i + 1, n - 1]` for `need`." },
          { bn: "`nums[mid] === need` হলে `[i, mid]` রিটার্ন করো।", en: "Return `[i, mid]` as soon as `nums[mid] === need`." },
        ],
        timeComplexity: "O(n log n)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "`n` বার `O(log n)` বাইনারি সার্চ চালানো হয়।",
          en: "Performs up to `n` binary searches of cost `O(log n)` each.",
        },
        spaceExplain: {
          bn: "কোনো হ্যাশ ম্যাপ বা কপি অ্যারে লাগে না।",
          en: "No auxiliary array or hash map required.",
        },
        pros: {
          bn: "`O(1)` স্পেস রেখে ব্রুট ফোর্সের চেয়ে অনেক দ্রুত।",
          en: "Dramatically faster than brute force while keeping `O(1)` memory.",
        },
        cons: {
          bn: "টু পয়েন্টার্সের `O(n)` সমাধানের চেয়ে একটি `log n` গুণিতক বেশি।",
          en: "Still carries an extra `log n` factor compared to two pointers.",
        },
        code: {
          js: `function sortedPairSum(nums, target) {
  for (let i = 0; i < nums.length - 1; i++) {
    const need = target - nums[i];
    let lo = i + 1;
    let hi = nums.length - 1;
    while (lo <= hi) {
      const mid = lo + ((hi - lo) >> 1);
      if (nums[mid] === need) return [i, mid];
      if (nums[mid] < need) lo = mid + 1;
      else hi = mid - 1;
    }
  }
  return [];
}`,
          csharp: `using System;

public int[] SortedPairSum(int[] nums, int target)
{
    for (int i = 0; i < nums.Length - 1; i++)
    {
        long need = (long)target - nums[i];
        int lo = i + 1, hi = nums.Length - 1;
        while (lo <= hi)
        {
            int mid = lo + ((hi - lo) >> 1);
            if (nums[mid] == need) return new[] { i, mid };
            if (nums[mid] < need) lo = mid + 1;
            else hi = mid - 1;
        }
    }
    return Array.Empty<int>();
}`,
          c: `#include <stdlib.h>

int* sortedPairSum(const int* nums, int n, int target, int* returnSize) {
    for (int i = 0; i < n - 1; i++) {
        long long need = (long long)target - nums[i];
        int lo = i + 1, hi = n - 1;
        while (lo <= hi) {
            int mid = lo + ((hi - lo) >> 1);
            if (nums[mid] == need) {
                int* out = (int*)malloc(2 * sizeof(int));
                out[0] = i;
                out[1] = mid;
                *returnSize = 2;
                return out;
            }
            if (nums[mid] < need) lo = mid + 1;
            else hi = mid - 1;
        }
    }
    *returnSize = 0;
    return NULL;
}`,
          rust: `pub fn sorted_pair_sum(nums: &[i32], target: i32) -> Vec<usize> {
    if nums.len() < 2 {
        return vec![];
    }
    for i in 0..(nums.len() - 1) {
        let need = (target as i64) - (nums[i] as i64);
        let mut lo = i + 1;
        let mut hi = nums.len();
        while lo < hi {
            let mid = lo + (hi - lo) / 2;
            let val = nums[mid] as i64;
            if val == need {
                return vec![i, mid];
            }
            if val < need {
                lo = mid + 1;
            } else {
                hi = mid;
            }
        }
    }
    vec![]
}`,
        },
      },
      {
        id: "two-pointers-optimal",
        label: { bn: "কনভার্জিং টু পয়েন্টার্স", en: "Converging Two Pointers" },
        badge: "Optimal",
        intuition: {
          bn: "বাম ও ডান প্রান্ত থেকে দুটি পয়েন্টার মাঝের দিকে আনো; যোগফল ছোট হলে `left++`, বড় হলে `right--`।",
          en: "Start pointers at both ends and converge inward: raise the sum with `left++` or lower it with `right--`.",
        },
        steps: [
          { bn: "`left = 0` এবং `right = n - 1` সেট করো।", en: "Set `left = 0` and `right = n - 1`." },
          { bn: "`left < right` থাকা পর্যন্ত `sum = nums[left] + nums[right]` হিসাব করো।", en: "While `left < right`, compute `sum = nums[left] + nums[right]`." },
          { bn: "`sum === target` হলে `[left, right]` রিটার্ন করো।", en: "If `sum === target`, return `[left, right]`." },
          { bn: "`sum < target` হলে `left++`, নয়তো `right--` করো।", en: "Increment `left` if `sum < target`; otherwise decrement `right`." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "প্রতিটি ইটারেশনে `right - left` অন্তত ১ করে কমে, তাই সর্বোচ্চ `n - 1` ধাপ লাগে।",
          en: "Each iteration narrows `right - left` by 1, taking at most `n - 1` steps.",
        },
        spaceExplain: {
          bn: "শুধু দুটি সূচক চলক ব্যবহৃত হয়।",
          en: "Only two integer pointers are stored.",
        },
        pros: {
          bn: "সময় ও মেমরি উভয় দিকেই তাত্ত্বিক সেরা (`O(n) / O(1)`)।",
          en: "Asymptotically optimal in both time and memory.",
        },
        cons: {
          bn: "ইনপুট অবশ্যই সর্টেড হতে হবে।",
          en: "Requires the input array to already be sorted.",
        },
        code: {
          js: `function sortedPairSum(nums, target) {
  let left = 0;
  let right = nums.length - 1;
  while (left < right) {
    const sum = nums[left] + nums[right];
    if (sum === target) {
      return [left, right];
    }
    if (sum < target) left++;
    else right--;
  }
  return [];
}`,
          csharp: `using System;

public int[] SortedPairSum(int[] nums, int target)
{
    int left = 0, right = nums.Length - 1;
    while (left < right)
    {
        long sum = (long)nums[left] + nums[right];
        if (sum == target)
            return new[] { left, right };
        if (sum < target) left++;
        else right--;
    }
    return Array.Empty<int>();
}`,
          c: `#include <stdlib.h>

int* sortedPairSum(const int* nums, int n, int target, int* returnSize) {
    int left = 0, right = n - 1;
    while (left < right) {
        long long sum = (long long)nums[left] + nums[right];
        if (sum == target) {
            int* out = (int*)malloc(2 * sizeof(int));
            out[0] = left;
            out[1] = right;
            *returnSize = 2;
            return out;
        }
        if (sum < target) left++;
        else right--;
    }
    *returnSize = 0;
    return NULL;
}`,
          rust: `pub fn sorted_pair_sum(nums: &[i32], target: i32) -> Vec<usize> {
    if nums.len() < 2 {
        return vec![];
    }
    let (mut left, mut right) = (0usize, nums.len() - 1);
    while left < right {
        let sum = (nums[left] as i64) + (nums[right] as i64);
        if sum == target as i64 {
            return vec![left, right];
        }
        if sum < target as i64 {
            left += 1;
        } else {
            right -= 1;
        }
    }
    vec![]
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "ইনপুট আগে থেকে সর্টেড হওয়ায় **Converging Two Pointers** প্রশ্নাতীতভাবে সেরা—এটি `O(n)` সময় এবং মাত্র `O(1)` অতিরিক্ত মেমরিতে উত্তর দেয়।",
        en: "Because the array arrives sorted, **Converging Two Pointers** is strictly best: `O(n)` time and `O(1)` auxiliary space.",
      },
      rows: [
        {
          label: "Nested Pair Scan",
          time: "O(n^2)",
          space: "O(1)",
          bestWhen: { bn: "অতি ছোট ইনপুট", en: "Tiny inputs" },
          verdict: { bn: "কেবল বেসলাইন", en: "Baseline only" },
        },
        {
          label: "Binary Search Complement",
          time: "O(n log n)",
          space: "O(1)",
          bestWhen: { bn: "খুব কম হিট হলে (তাত্ত্বিক)", en: "Theoretical comparison" },
          verdict: { bn: "ভালো, তবে সেরা নয়", en: "Good but suboptimal" },
        },
        {
          label: "Converging Two Pointers",
          time: "O(n)",
          space: "O(1)",
          bestWhen: { bn: "সকল সর্টেড অ্যারে", en: "All sorted arrays" },
          verdict: { bn: "প্রস্তাবিত সেরা", en: "Recommended optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "**`left <= right` শর্ত দেওয়া:** `<=` লিখলে একই উপাদান নিজের সাথে যোগ হয়ে ভুল সূচক `[i, i]` রিটার্ন করতে পারে। অবশ্যই `left < right` ব্যবহার করো।",
        en: "**Using `left <= right`:** Allowing equality can pair an element with itself as `[i, i]`. Always require `left < right`.",
      },
      {
        bn: "**0-based বনাম 1-based সূচক:** এই সমস্যায় `0-based` সূচক চাওয়া হয়েছে—রিটার্ন করার সময় `+1` যোগ কোরো না।",
        en: "**Off-by-one indexing:** This problem expects 0-based indices; do not add `1` to the returned pair.",
      },
      {
        bn: "**Rust-এ `nums.len() - 1` আন্ডারফ্লো:** খালি অ্যারে হলে `usize` বিয়োগে প্যানিক হয়; তাই লুপের আগে `nums.len() < 2` চেক করো।",
        en: "**Underflow in Rust:** Subtracting `1` from `nums.len()` when empty panics on `usize`; guard with `nums.len() < 2` first.",
      },
    ],
    entryFn: "sortedPairSum",
    starterCode: {
      js: `function sortedPairSum(nums, target) {
  // Return 0-based [i, j] (i < j) summing to target, or []
  
}`,
      csharp: `public class Solution {
    public int[] SortedPairSum(int[] nums, int target) {
        return new int[0];
    }
}`,
      c: `#include <stdlib.h>

int* sortedPairSum(const int* nums, int n, int target, int* returnSize) {
    *returnSize = 0;
    return NULL;
}`,
      rust: `pub fn sorted_pair_sum(nums: &[i32], target: i32) -> Vec<usize> {
    vec![]
}`,
    },
    testCases: [
      {
        id: "sp-1",
        inputDisplay: "nums = [2, 5, 8, 13, 19], target = 13",
        argsJson: "[[2, 5, 8, 13, 19], 13]",
        expectedJson: "[1, 2]",
        explanation: {
          bn: "`5 + 8 = 13`, সূচক `[1, 2]`।",
          en: "`5 + 8 = 13` at indices `[1, 2]`.",
        },
      },
      {
        id: "sp-2",
        inputDisplay: "nums = [-10, -3, 0, 3, 7], target = 0",
        argsJson: "[[-10, -3, 0, 3, 7], 0]",
        expectedJson: "[1, 3]",
        explanation: {
          bn: "`-3 + 3 = 0`, সূচক `[1, 3]`।",
          en: "`-3 + 3 = 0` at indices `[1, 3]`.",
        },
      },
      {
        id: "sp-3",
        inputDisplay: "nums = [4, 4], target = 8",
        argsJson: "[[4, 4], 8]",
        expectedJson: "[0, 1]",
        explanation: {
          bn: "সমান মান হলেও ভিন্ন সূচক `[0, 1]`।",
          en: "Equal values at distinct indices `[0, 1]`.",
        },
      },
      {
        id: "sp-4",
        inputDisplay: "nums = [1, 3, 6, 10], target = 12",
        argsJson: "[[1, 3, 6, 10], 12]",
        expectedJson: "[]",
        explanation: {
          bn: "কোনো বৈধ জোড়া নেই।",
          en: "No valid pair sums to `12`.",
        },
      },
      {
        id: "sp-5",
        inputDisplay: "nums = [9], target = 9",
        argsJson: "[[9], 9]",
        expectedJson: "[]",
        explanation: {
          bn: "একটি উপাদান দিয়ে জোড়া হয় না।",
          en: "A single element cannot form a pair.",
        },
      },
    ],
    relatedLessonSlug: "problem-solving-big-o",
  },

  // =========================================================================
  // #22 max-container-capacity (Two Pointers)
  // =========================================================================
  {
    slug: "max-container-capacity",
    number: 22,
    patternId: "two-pointers",
    difficulty: "Medium",
    rating: 1250,
    title: {
      bn: "ম্যাক্স কন্টেইনার ক্যাপাসিটি",
      en: "Max Container Capacity",
    },
    summary: {
      bn: "দুটি উল্লম্ব রেখার মাঝে সর্বোচ্চ কত ক্ষেত্রফলের পানি ধরে রাখা যাবে তা `O(n)` সময়ে নির্ণয় করো।",
      en: "Compute the maximum water area trapped between any two vertical lines in linear time.",
    },
    statement: [
      {
        bn: "একটি অ-ঋণাত্মক পূর্ণসংখ্যার অ্যারে `heights` দেওয়া আছে, যেখানে `heights[i]` হলো `i` অবস্থানে দাঁড়িয়ে থাকা একটি উল্লম্ব দেয়ালের উচ্চতা।",
        en: "You are given an array `heights` of non-negative integers where `heights[i]` represents the height of a vertical wall at position `i`.",
      },
      {
        bn: "যেকোনো দুটি দেয়াল `i` ও `j` (`i < j`) মিলে একটি কন্টেইনার তৈরি করে যার ধারণক্ষমতা `min(heights[i], heights[j]) * (j - i)`।",
        en: "Any two walls `i` and `j` (`i < j`) form a container holding `min(heights[i], heights[j]) * (j - i)` units of water.",
      },
      {
        bn: "সম্ভাব্য **সর্বোচ্চ ধারণক্ষমতা** রিটার্ন করো। যদি ২টির কম দেয়াল থাকে তবে `0` রিটার্ন করো।",
        en: "Return the **maximum possible capacity**. If fewer than two walls exist, return `0`.",
      },
    ],
    examples: [
      {
        input: "heights = [1, 8, 6, 2, 5, 4, 8, 3, 7]",
        output: "49",
        explanation: {
          bn: "সূচক `1` (`8`) ও সূচক `8` (`7`) বেছে নিলে ক্ষেত্রফল `min(8, 7) × (8 - 1) = 7 × 7 = 49`।",
          en: "Choosing indices `1` (`8`) and `8` (`7`) yields `min(8, 7) * (8 - 1) = 7 * 7 = 49`.",
        },
      },
      {
        input: "heights = [4, 3, 2, 1, 4]",
        output: "16",
        explanation: {
          bn: "দুই প্রান্তের দেয়াল দুটি মিলে `4 × 4 = 16`।",
          en: "The two outer walls hold `4 * 4 = 16`.",
        },
      },
      {
        input: "heights = [7]",
        output: "0",
        explanation: {
          bn: "একটি দেয়াল দিয়ে পানি ধরে রাখা যায় না।",
          en: "A single wall cannot trap any water.",
        },
      },
    ],
    constraints: [
      "0 <= heights.length <= 10^5",
      "0 <= heights[i] <= 10^4",
    ],
    hints: [
      {
        bn: "সবচেয়ে বড় প্রস্থ (`right - left`) শুরু হয় দুই প্রান্ত `left = 0` ও `right = n - 1` থেকে।",
        en: "Maximum width begins at the two outermost walls `left = 0` and `right = n - 1`.",
      },
      {
        bn: "ভেতরের দিকে এলে প্রস্থ সবসময় কমে; তাই ক্ষেত্রফল বাড়াতে হলে একমাত্র সুযোগ হলো **খাটো** দেয়ালটিকে সরিয়ে আরও উঁচু দেয়াল খোঁজা।",
        en: "Stepping inward always reduces width, so the only chance to increase area is moving the **shorter** wall inward.",
      },
      {
        bn: "উঁচু দেয়ালটিকে সরালে বর্তমান খাটো দেয়ালটি তখনো সীমাবদ্ধতা হয়ে থাকবে, তাই কোনো বড় ক্ষেত্রফল হারানোর ভয় নেই।",
        en: "Moving the taller wall can never beat the current area because the shorter wall still caps the height.",
      },
    ],
    breakdown: [
      {
        bn: "**ক্ষেত্রফলের সূত্র বোঝো:** দুটি রেখার মধ্যের পানি সবসময় খাটো রেখাটির উচ্চতা এবং মধ্যবর্তী দূরত্বের গুণফলের সমান।",
        en: "**Understand the bottleneck:** Capacity equals `min(heights[left], heights[right]) * (right - left)`—the shorter wall always caps the water level.",
      },
      {
        bn: "**বেসলাইন (Brute Force):** সব `(i, j)` জোড়া পরীক্ষা করে সর্বোচ্চ মান রাখো। এটি নিশ্চিত সঠিক কিন্তু `O(n²)`।",
        en: "**Baseline scan:** Evaluate every `(i, j)` pair to guarantee correctness, at the cost of `O(n²)` time.",
      },
      {
        bn: "**গ্রিডি টু পয়েন্টার্স প্রমাণ:** `heights[left] <= heights[right]` হলে `left`-এর সাথে ভেতরের যেকোনো `k < right` জুড়লে প্রস্থ কমবে এবং উচ্চতা `heights[left]`-এর বেশি হবে না—তাই `left`-কে বাদ দেওয়া ১০০% নিরাপদ।",
        en: "**Greedy elimination proof:** When `heights[left] <= heights[right]`, every narrower pair involving `left` has smaller width and height capped at `heights[left]`, so advancing `left++` never discards the optimal pair.",
      },
    ],
    approaches: [
      {
        id: "brute-force",
        label: { bn: "সকল দেয়াল জোড়া পরীক্ষা", en: "All Wall Pairs Scan" },
        badge: "Brute Force",
        intuition: {
          bn: "প্রতিটি সম্ভাব্য জোড়া `(i, j)` এর ক্ষেত্রফল বের করে সর্বোচ্চ মান সংরক্ষণ করো।",
          en: "Calculate the area for every wall pair `(i, j)` and track the maximum.",
        },
        steps: [
          { bn: "`best = 0` ধরে শুরু করো।", en: "Initialize `best = 0`." },
          { bn: "`i = 0..n-1` এবং `j = i+1..n-1` লুপে `area = min(h[i], h[j]) * (j - i)` বের করো।", en: "For each pair `i < j`, compute `area = min(h[i], h[j]) * (j - i)`." },
          { bn: "`best = max(best, area)` আপডেট করো এবং শেষে `best` রিটার্ন করো।", en: "Update `best = max(best, area)` and return `best`." },
        ],
        timeComplexity: "O(n^2)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "`n(n-1)/2` টি জোড়া পরীক্ষা করতে হয়।",
          en: "Inspects all `n(n - 1) / 2` wall pairs.",
        },
        spaceExplain: {
          bn: "কোনো অতিরিক্ত ডেটা স্ট্রাকচার লাগে না।",
          en: "Uses only constant variables.",
        },
        pros: {
          bn: "যুক্তিটি সরাসরি ও ভুল হওয়ার সম্ভাবনা প্রায় শূন্য।",
          en: "Completely straightforward and easy to verify on small examples.",
        },
        cons: {
          bn: "`n = 10^5` হলে টাইমআউট করবে।",
          en: "Far too slow for `n = 10^5`.",
        },
        code: {
          js: `function maxContainerCapacity(heights) {
  let best = 0;
  for (let i = 0; i < heights.length; i++) {
    for (let j = i + 1; j < heights.length; j++) {
      const area = Math.min(heights[i], heights[j]) * (j - i);
      if (area > best) best = area;
    }
  }
  return best;
}`,
          csharp: `using System;

public int MaxContainerCapacity(int[] heights)
{
    int best = 0;
    for (int i = 0; i < heights.Length; i++)
    {
        for (int j = i + 1; j < heights.Length; j++)
        {
            int area = Math.Min(heights[i], heights[j]) * (j - i);
            if (area > best) best = area;
        }
    }
    return best;
}`,
          c: `int maxContainerCapacity(const int* heights, int n) {
    int best = 0;
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            int h = heights[i] < heights[j] ? heights[i] : heights[j];
            int area = h * (j - i);
            if (area > best) best = area;
        }
    }
    return best;
}`,
          rust: `pub fn max_container_capacity(heights: &[i32]) -> i32 {
    let mut best = 0;
    for i in 0..heights.len() {
        for j in (i + 1)..heights.len() {
            let h = heights[i].min(heights[j]);
            let area = h * ((j - i) as i32);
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
        id: "two-pointers-optimal",
        label: { bn: "দুই প্রান্তের টু পয়েন্টার্স", en: "Opposite-Ends Two Pointers" },
        badge: "Optimal",
        intuition: {
          bn: "সর্বোচ্চ প্রস্থ দিয়ে শুরু করো এবং প্রতিটি ধাপে খাটো দেয়ালটিকে ভেতরে সরাও।",
          en: "Start at maximum width and greedily move whichever pointer points to the shorter wall inward.",
        },
        steps: [
          { bn: "`left = 0`, `right = n - 1`, `best = 0` সেট করো।", en: "Set `left = 0`, `right = n - 1`, `best = 0`." },
          { bn: "`left < right` লুপে বর্তমান ক্ষেত্রফল হিসাব করে `best` আপডেট করো।", en: "While `left < right`, compute current area and update `best`." },
          { bn: "`heights[left] <= heights[right]` হলে `left++`, নয়তো `right--` করো।", en: "If `heights[left] <= heights[right]` advance `left`; else decrement `right`." },
          { bn: "লুপ শেষে `best` রিটার্ন করো।", en: "Return `best` when the pointers meet." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "প্রতিটি ধাপে দুই পয়েন্টার পরস্পরের দিকে ১ ঘর এগোয়, তাই মোট `n - 1` ধাপ।",
          en: "Pointers advance inward one step at a time, taking `n - 1` iterations total.",
        },
        spaceExplain: {
          bn: "শুধু `left`, `right`, ও `best` ভেরিয়েবল ব্যবহৃত হয়।",
          en: "Uses only constant scalar state.",
        },
        pros: {
          bn: "এক পাসে সর্বোচ্চ গতি ও শূন্য অতিরিক্ত মেমরি।",
          en: "Optimal linear time with zero extra space.",
        },
        cons: {
          bn: "কেন খাটো দেয়াল সরানো নিরাপদ তা প্রথমে প্রমাণ না করলে গ্রিডি মনে হতে পারে।",
          en: "Requires verifying the greedy elimination proof to be fully confident.",
        },
        code: {
          js: `function maxContainerCapacity(heights) {
  let left = 0;
  let right = heights.length - 1;
  let best = 0;

  while (left < right) {
    const h = heights[left] < heights[right] ? heights[left] : heights[right];
    const area = h * (right - left);
    if (area > best) best = area;

    if (heights[left] <= heights[right]) left++;
    else right--;
  }
  return best;
}`,
          csharp: `using System;

public int MaxContainerCapacity(int[] heights)
{
    int left = 0, right = heights.Length - 1, best = 0;
    while (left < right)
    {
        int h = Math.Min(heights[left], heights[right]);
        int area = h * (right - left);
        if (area > best) best = area;

        if (heights[left] <= heights[right]) left++;
        else right--;
    }
    return best;
}`,
          c: `int maxContainerCapacity(const int* heights, int n) {
    int left = 0, right = n - 1, best = 0;
    while (left < right) {
        int h = heights[left] < heights[right] ? heights[left] : heights[right];
        int area = h * (right - left);
        if (area > best) best = area;

        if (heights[left] <= heights[right]) left++;
        else right--;
    }
    return best;
}`,
          rust: `pub fn max_container_capacity(heights: &[i32]) -> i32 {
    if heights.len() < 2 {
        return 0;
    }
    let (mut left, mut right) = (0usize, heights.len() - 1);
    let mut best = 0;
    while left < right {
        let h = heights[left].min(heights[right]);
        let area = h * ((right - left) as i32);
        if area > best {
            best = area;
        }
        if heights[left] <= heights[right] {
            left += 1;
        } else {
            right -= 1;
        }
    }
    best
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "**Opposite-Ends Two Pointers** এই সমস্যার আদর্শ সমাধান—মাত্র এক পাসে `O(n)` সময় এবং `O(1)` মেমরিতে সঠিক সর্বোচ্চ ক্ষেত্রফল পাওয়া যায়।",
        en: "**Opposite-Ends Two Pointers** is the canonical optimal solution, achieving `O(n)` time and `O(1)` space with a clean invariant.",
      },
      rows: [
        {
          label: "All Wall Pairs Scan",
          time: "O(n^2)",
          space: "O(1)",
          bestWhen: { bn: "সমাধান যাচাই ও ছোট টেস্ট", en: "Cross-checking tiny inputs" },
          verdict: { bn: "কেবল বেসলাইন", en: "Baseline only" },
        },
        {
          label: "Opposite-Ends Two Pointers",
          time: "O(n)",
          space: "O(1)",
          bestWhen: { bn: "সকল প্রোডাকশন ও ইন্টারভিউ কেস", en: "All standard & large inputs" },
          verdict: { bn: "প্রস্তাবিত সেরা", en: "Recommended optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "**উঁচু দেয়াল সরিয়ে ফেলা:** উঁচু দেয়াল সরালে বর্তমান খাটো দেয়ালের কারণে উচ্চতা বাড়তে পারে না, অথচ প্রস্থ কমে—তাই সবসময় খাটো দেয়ালটিই সরাতে হবে।",
        en: "**Moving the taller pointer:** Moving the taller side shrinks width while remaining capped by the shorter wall, which can miss the optimal container.",
      },
      {
        bn: "**প্রস্থে `+1` ভুল যোগ করা:** এটি দেয়ালের মধ্যবর্তী দূরত্ব (`right - left`), সাবঅ্যারের দৈর্ঘ্য (`right - left + 1`) নয়।",
        en: "**Off-by-one width formula:** The distance between walls `left` and `right` is `right - left`, not `right - left + 1`.",
      },
    ],
    entryFn: "maxContainerCapacity",
    starterCode: {
      js: `function maxContainerCapacity(heights) {
  // Return maximum water area between any two vertical walls
  
}`,
      csharp: `public class Solution {
    public int MaxContainerCapacity(int[] heights) {
        return 0;
    }
}`,
      c: `int maxContainerCapacity(const int* heights, int n) {
    return 0;
}`,
      rust: `pub fn max_container_capacity(heights: &[i32]) -> i32 {
    0
}`,
    },
    testCases: [
      {
        id: "mc-1",
        inputDisplay: "heights = [1, 8, 6, 2, 5, 4, 8, 3, 7]",
        argsJson: "[[1, 8, 6, 2, 5, 4, 8, 3, 7]]",
        expectedJson: "49",
        explanation: {
          bn: "সূচক `1` ও `8` এর মাঝে `min(8, 7) × 7 = 49`।",
          en: "Between indices `1` and `8`: `min(8, 7) * 7 = 49`.",
        },
      },
      {
        id: "mc-2",
        inputDisplay: "heights = [4, 3, 2, 1, 4]",
        argsJson: "[[4, 3, 2, 1, 4]]",
        expectedJson: "16",
        explanation: {
          bn: "প্রান্তিক দেয়াল দুটিতে `4 × 4 = 16`।",
          en: "Outer walls give `4 * 4 = 16`.",
        },
      },
      {
        id: "mc-3",
        inputDisplay: "heights = [1, 1]",
        argsJson: "[[1, 1]]",
        expectedJson: "1",
        explanation: {
          bn: "ন্যূনতম দুটি দেয়ালে `1 × 1 = 1`।",
          en: "Two unit walls trap `1 * 1 = 1`.",
        },
      },
      {
        id: "mc-4",
        inputDisplay: "heights = [7]",
        argsJson: "[[7]]",
        expectedJson: "0",
        explanation: {
          bn: "দুটির কম দেয়াল থাকায় ধারণক্ষমতা `0`।",
          en: "Fewer than two walls yields `0`.",
        },
      },
      {
        id: "mc-5",
        inputDisplay: "heights = [0, 5, 0, 9, 0, 2]",
        argsJson: "[[0, 5, 0, 9, 0, 2]]",
        expectedJson: "10",
        explanation: {
          bn: "সূচক `1` (`5`) ও `3` (`9`) মিলে `5 × 2 = 10`।",
          en: "Indices `1` (`5`) and `3` (`9`) trap `5 * 2 = 10`.",
        },
      },
    ],
    relatedLessonSlug: "problem-solving-big-o",
  },

  // =========================================================================
  // #23 best-single-trade (Sliding Window)
  // =========================================================================
  {
    slug: "best-single-trade",
    number: 23,
    patternId: "sliding-window",
    difficulty: "Easy",
    rating: 900,
    title: {
      bn: "বেস্ট সিঙ্গেল ট্রেড",
      en: "Best Single Trade",
    },
    summary: {
      bn: "একবার কিনে পরে একবার বিক্রি করে সর্বোচ্চ কত লাভ করা সম্ভব তা এক পাসে বের করো।",
      en: "Find the maximum profit from one buy followed by a later sell in a single linear pass.",
    },
    statement: [
      {
        bn: "একটি অ্যারে `prices` দেওয়া আছে, যেখানে `prices[i]` হলো `i`-তম দিনে একটি অ্যাসেটের মূল্য।",
        en: "You are given an array `prices` where `prices[i]` is the price of an asset on day `i`.",
      },
      {
        bn: "তুমি ঠিক **একবার** কোনো একদিন `i` তে কিনে তার **পরবর্তী** কোনো একদিন `j` (`j > i`) তে বিক্রি করতে পারো।",
        en: "Choose at most one day `i` to buy and a strictly **later** day `j` (`j > i`) to sell.",
      },
      {
        bn: "সর্বোচ্চ সম্ভাব্য লাভ (`prices[j] - prices[i]`) রিটার্ন করো। যদি লাভ করা সম্ভব না হয় (বা ২টির কম দিন থাকে), তবে `0` রিটার্ন করো।",
        en: "Return the maximum achievable profit (`prices[j] - prices[i]`). If no profit is possible (or fewer than two days exist), return `0`.",
      },
    ],
    examples: [
      {
        input: "prices = [7, 1, 5, 3, 6, 4]",
        output: "5",
        explanation: {
          bn: "দিন `1`-এ `1` দামে কিনে দিন `4`-এ `6` দামে বিক্রি করলে লাভ `6 - 1 = 5`।",
          en: "Buy on day `1` at `1` and sell on day `4` at `6` for a profit of `6 - 1 = 5`.",
        },
      },
      {
        input: "prices = [9, 6, 4, 2, 1]",
        output: "0",
        explanation: {
          bn: "দাম শুধুই কমছে, তাই কোনো লাভজনক ট্রেড সম্ভব নয়।",
          en: "Prices strictly fall, so no profitable trade exists.",
        },
      },
      {
        input: "prices = [2, 10, 1, 3]",
        output: "8",
        explanation: {
          bn: "সর্বনিম্ন দাম `1` পরে এসেছে; তার আগেই `2` দামে কিনে `10` দামে বিক্রি করলে লাভ `8`।",
          en: "Even though the global minimum `1` appears later, buying at `2` and selling at `10` yields `8`.",
        },
      },
    ],
    constraints: [
      "0 <= prices.length <= 10^5",
      "0 <= prices[i] <= 10^9",
    ],
    hints: [
      {
        bn: "তুমি যদি দিন `j`-তে বিক্রি করতে চাও, তবে সবচেয়ে বেশি লাভ পেতে হলে `j`-এর **আগের** দিনগুলোর মধ্যে সর্বনিম্ন দামে কিনতে হবে।",
        en: "If you sell on day `j`, maximum profit comes from buying at the lowest price seen **before** day `j`.",
      },
      {
        bn: "একটি স্লাইডিং উইন্ডো বা চলমান `minPrice` ভেরিয়েবল ধরে রাখলে প্রতিটি দিন `j`-এর সম্ভাব্য লাভ `O(1)` সময়ে বের হয়।",
        en: "Maintain a running `minPrice` as your window's buy anchor to compute each day's candidate profit in `O(1)`.",
      },
      {
        bn: "বিক্রি করার আগে অবশ্যই কেনা হতে হবে, তাই গ্লোবাল ম্যাক্সিমাম থেকে গ্লোবাল মিনিমাম বিয়োগ করলে ভুল উত্তর আসবে।",
        en: "Never subtract global min from global max blindly—the buy day must strictly precede the sell day.",
      },
    ],
    breakdown: [
      {
        bn: "**সময়ের ক্রম রক্ষা করো:** কিনতে হবে আগে (`i < j`), বিক্রি করতে হবে পরে। তাই প্রতিটি সম্ভাব্য বিক্রয় দিন `j`-এর জন্য শুধু `0..j-1` রেঞ্জের সর্বনিম্ন দাম গুরুত্বপূর্ণ।",
        en: "**Respect chronological order:** For each candidate sell day `j`, only the minimum price in `0..j-1` matters.",
      },
      {
        bn: "**বেসলাইন (Brute Force):** সব বৈধ `(i, j)` জোড়া যাচাই করে সর্বোচ্চ `prices[j] - prices[i]` রাখো (`O(n²) / O(1)`)।",
        en: "**Baseline scan:** Check every `(i, j)` with `i < j` to maximize `prices[j] - prices[i]` in `O(n²) / O(1)`.",
      },
      {
        bn: "**সাফিক্স ম্যাক্সিমাম (Better):** ডান থেকে বামে ঘুরে প্রতিটি দিনের পরের সর্বোচ্চ বিক্রয়মূল্য `suffixMax[i]` রেখে দিলে `O(n) / O(n)` সময়ে উত্তর পাওয়া যায়।",
        en: "**Suffix maximum array:** Precompute the highest future price from each day onward in `O(n)` time and `O(n)` space.",
      },
      {
        bn: "**এক-পাস মিনিমাম ট্র্যাকার (Optimal):** সাফিক্স অ্যারে বানানোরও দরকার নেই—বাম থেকে ডানে ঘোরার সময় `minPrice` আপডেট করো এবং প্রতিটি দিনে `price - minPrice` দিয়ে `bestProfit` বাড়াও।",
        en: "**Collapse to `O(1)` space:** Sweep left to right maintaining `minPrice` (buy anchor) and updating `bestProfit = max(bestProfit, price - minPrice)`.",
      },
    ],
    approaches: [
      {
        id: "brute-force",
        label: { bn: "সকল ক্রয়-বিক্রয় জোড়া", en: "All Buy-Sell Pairs" },
        badge: "Brute Force",
        intuition: {
          bn: "প্রতিটি সম্ভাব্য ক্রয় দিন `i` এবং পরবর্তী বিক্রয় দিন `j` এর লাভ হিসাব করো।",
          en: "Try every buy day `i` paired with every later sell day `j`.",
        },
        steps: [
          { bn: "`best = 0` ধরে শুরু করো।", en: "Start with `best = 0`." },
          { bn: "`i = 0..n-1` এবং `j = i+1..n-1` লুপে `prices[j] - prices[i]` বের করো।", en: "For each `i < j`, compute `profit = prices[j] - prices[i]`." },
          { bn: "`profit > best` হলে `best = profit` আপডেট করো।", en: "Update `best` whenever `profit > best`." },
        ],
        timeComplexity: "O(n^2)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "প্রায় `n(n-1)/2` টি জোড়া যাচাই করতে হয়।",
          en: "Evaluates `n(n - 1) / 2` buy-sell combinations.",
        },
        spaceExplain: {
          bn: "অতিরিক্ত মেমরি শূন্য।",
          en: "Uses constant scalar variables.",
        },
        pros: {
          bn: "সহজে বোঝা যায় এবং ছোট ডেটায় সঠিক।",
          en: "Intuitive baseline for verifying edge cases.",
        },
        cons: {
          bn: "বড় ডেটাসেটে (`n = 10^5`) টাইমআউট হবে।",
          en: "Quadratic runtime fails on large time series.",
        },
        code: {
          js: `function bestSingleTrade(prices) {
  let best = 0;
  for (let i = 0; i < prices.length; i++) {
    for (let j = i + 1; j < prices.length; j++) {
      const profit = prices[j] - prices[i];
      if (profit > best) best = profit;
    }
  }
  return best;
}`,
          csharp: `public int BestSingleTrade(int[] prices)
{
    int best = 0;
    for (int i = 0; i < prices.Length; i++)
    {
        for (int j = i + 1; j < prices.Length; j++)
        {
            int profit = prices[j] - prices[i];
            if (profit > best) best = profit;
        }
    }
    return best;
}`,
          c: `int bestSingleTrade(const int* prices, int n) {
    int best = 0;
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            int profit = prices[j] - prices[i];
            if (profit > best) best = profit;
        }
    }
    return best;
}`,
          rust: `pub fn best_single_trade(prices: &[i32]) -> i32 {
    let mut best = 0;
    for i in 0..prices.len() {
        for j in (i + 1)..prices.len() {
            let profit = prices[j] - prices[i];
            if profit > best {
                best = profit;
            }
        }
    }
    best
}`,
        },
      },
      {
        id: "suffix-max",
        label: { bn: "সাফিক্স ম্যাক্সিমাম অ্যারে", en: "Suffix Max Precompute" },
        badge: "Better",
        intuition: {
          bn: "প্রতিটি দিনের জন্য ভবিষ্যতের সর্বোচ্চ বিক্রয়মূল্য আগে থেকে জমা রাখো।",
          en: "Precompute the maximum future price available from each day onward.",
        },
        steps: [
          { bn: "ডান থেকে বামে ঘুরে `futureMax[i]` অ্যারে তৈরি করো।", en: "Build `futureMax[i]` right to left storing the highest price in `[i..n-1]`." },
          { bn: "বাম থেকে ডানে ঘুরে প্রতিটি দিনে `futureMax[i] - prices[i]` দিয়ে `best` আপডেট করো।", en: "Scan left to right updating `best = max(best, futureMax[i] - prices[i])`." },
          { bn: "শেষে `best` রিটার্ন করো।", en: "Return `best`." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "দুটি সরল রৈখিক স্ক্যানেই সমাধান সম্পন্ন হয়।",
          en: "Runs two linear passes over the array.",
        },
        spaceExplain: {
          bn: "`futureMax` অ্যারেতে `n` টি মান রাখতে হয়।",
          en: "Stores an auxiliary array of size `n`.",
        },
        pros: {
          bn: "ডায়নামিক প্রোগ্রামিংয়ের প্রাক-গণনা ধারণাটি পরিষ্কারভাবে দেখায়।",
          en: "Clearly illustrates precomputation for linear-time optimization.",
        },
        cons: {
          bn: "এক-পাস সমাধানের তুলনায় অপ্রয়োজনীয় `O(n)` মেমরি খরচ।",
          en: "Uses unnecessary `O(n)` memory compared to tracking the running min.",
        },
        code: {
          js: `function bestSingleTrade(prices) {
  const n = prices.length;
  if (n < 2) return 0;

  const futureMax = new Array(n);
  futureMax[n - 1] = prices[n - 1];
  for (let i = n - 2; i >= 0; i--) {
    futureMax[i] = Math.max(prices[i], futureMax[i + 1]);
  }

  let best = 0;
  for (let i = 0; i < n; i++) {
    const profit = futureMax[i] - prices[i];
    if (profit > best) best = profit;
  }
  return best;
}`,
          csharp: `using System;

public int BestSingleTrade(int[] prices)
{
    int n = prices.Length;
    if (n < 2) return 0;

    int[] futureMax = new int[n];
    futureMax[n - 1] = prices[n - 1];
    for (int i = n - 2; i >= 0; i--)
        futureMax[i] = Math.Max(prices[i], futureMax[i + 1]);

    int best = 0;
    for (int i = 0; i < n; i++)
    {
        int profit = futureMax[i] - prices[i];
        if (profit > best) best = profit;
    }
    return best;
}`,
          c: `#include <stdlib.h>

int bestSingleTrade(const int* prices, int n) {
    if (n < 2) return 0;
    int* futureMax = (int*)malloc((size_t)n * sizeof(int));
    if (!futureMax) return 0;

    futureMax[n - 1] = prices[n - 1];
    for (int i = n - 2; i >= 0; i--) {
        futureMax[i] = prices[i] > futureMax[i + 1] ? prices[i] : futureMax[i + 1];
    }

    int best = 0;
    for (int i = 0; i < n; i++) {
        int profit = futureMax[i] - prices[i];
        if (profit > best) best = profit;
    }
    free(futureMax);
    return best;
}`,
          rust: `pub fn best_single_trade(prices: &[i32]) -> i32 {
    let n = prices.len();
    if n < 2 {
        return 0;
    }
    let mut future_max = vec![0; n];
    future_max[n - 1] = prices[n - 1];
    for i in (0..(n - 1)).rev() {
        future_max[i] = prices[i].max(future_max[i + 1]);
    }
    let mut best = 0;
    for i in 0..n {
        best = best.max(future_max[i] - prices[i]);
    }
    best
}`,
        },
      },
      {
        id: "running-min-optimal",
        label: { bn: "ওয়ান-পাস রানিং মিনিমাম", en: "One-Pass Running Minimum" },
        badge: "Optimal",
        intuition: {
          bn: "বাম থেকে ডানে ঘোরার সময় এখন পর্যন্ত দেখা সর্বনিম্ন দামটি মনে রাখো এবং বর্তমান দিনে বিক্রি করলে কত লাভ হতো তা তুলনা করো।",
          en: "Slide through prices tracking the lowest buy price seen so far and testing every day as a potential sell.",
        },
        steps: [
          { bn: "`prices.length < 2` হলে `0` রিটার্ন করো।", en: "If fewer than two prices exist, return `0`." },
          { bn: "`minBuy = prices[0]` এবং `best = 0` সেট করো।", en: "Set `minBuy = prices[0]` and `best = 0`." },
          { bn: "প্রতিটি পরের `price`-এর জন্য: `price < minBuy` হলে নতুন উইন্ডো শুরু করতে `minBuy = price` করো, নয়তো `price - minBuy` দিয়ে `best` আপডেট করো।", en: "For each subsequent `price`: if `price < minBuy`, shift the buy anchor to `price`; else update `best = max(best, price - minBuy)`." },
          { bn: "শেষে `best` রিটার্ন করো।", en: "Return `best`." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "পুরো অ্যারে মাত্র একবার স্ক্যান করা হয়।",
          en: "Makes a single linear sweep through `prices`.",
        },
        spaceExplain: {
          bn: "কেবল দুটি চলক (`minBuy`, `best`) লাগে।",
          en: "Tracks only `minBuy` and `best`.",
        },
        pros: {
          bn: "সময় ও মেমরি উভয় দিকেই সেরা, এবং লাইভ ডেটা স্ট্রিমেও কাজ করে।",
          en: "Optimal time/space and works naturally on streaming price feeds.",
        },
        cons: {
          bn: "কোনো সীমাবদ্ধতা নেই—এটিই আদর্শ সমাধান।",
          en: "No practical downsides; strictly dominates the alternatives.",
        },
        code: {
          js: `function bestSingleTrade(prices) {
  if (prices.length < 2) return 0;
  let minBuy = prices[0];
  let best = 0;

  for (let i = 1; i < prices.length; i++) {
    if (prices[i] < minBuy) {
      minBuy = prices[i];
    } else {
      const profit = prices[i] - minBuy;
      if (profit > best) best = profit;
    }
  }
  return best;
}`,
          csharp: `public int BestSingleTrade(int[] prices)
{
    if (prices.Length < 2) return 0;
    int minBuy = prices[0], best = 0;

    for (int i = 1; i < prices.Length; i++)
    {
        if (prices[i] < minBuy)
            minBuy = prices[i];
        else if (prices[i] - minBuy > best)
            best = prices[i] - minBuy;
    }
    return best;
}`,
          c: `int bestSingleTrade(const int* prices, int n) {
    if (n < 2) return 0;
    int minBuy = prices[0], best = 0;

    for (int i = 1; i < n; i++) {
        if (prices[i] < minBuy) {
            minBuy = prices[i];
        } else {
            int profit = prices[i] - minBuy;
            if (profit > best) best = profit;
        }
    }
    return best;
}`,
          rust: `pub fn best_single_trade(prices: &[i32]) -> i32 {
    if prices.len() < 2 {
        return 0;
    }
    let mut min_buy = prices[0];
    let mut best = 0;
    for &p in &prices[1..] {
        if p < min_buy {
            min_buy = p;
        } else {
            best = best.max(p - min_buy);
        }
    }
    best
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "**One-Pass Running Minimum** সবচেয়ে পরিষ্কার, দ্রুত ও মেমরি-সাশ্রয়ী সমাধান—এটি যেকোনো স্লাইডিং উইন্ডো ইন্টারভিউতে প্রত্যাশিত উত্তর।",
        en: "**One-Pass Running Minimum** is strictly best in time, space, and clarity, and doubles as an online streaming algorithm.",
      },
      rows: [
        {
          label: "All Buy-Sell Pairs",
          time: "O(n^2)",
          space: "O(1)",
          bestWhen: { bn: "অতি ছোট টেস্ট কেস", en: "Tiny verification cases" },
          verdict: { bn: "কেবল বেসলাইন", en: "Baseline only" },
        },
        {
          label: "Suffix Max Precompute",
          time: "O(n)",
          space: "O(n)",
          bestWhen: { bn: "ভবিষ্যৎ ম্যাক্সের রেফারেন্স লাগলে", en: "When suffix maxima are reused" },
          verdict: { bn: "ভালো বিকল্প", en: "Good alternative" },
        },
        {
          label: "One-Pass Running Minimum",
          time: "O(n)",
          space: "O(1)",
          bestWhen: { bn: "সকল ইনপুট ও স্ট্রিমিং ডেটা", en: "All inputs & live streams" },
          verdict: { bn: "প্রস্তাবিত সেরা", en: "Recommended optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "**সর্বনিম্ন মান আগে ধরে ভুল বিয়োগ:** `[2, 10, 1, 3]` অ্যারেতে গ্লোবাল মিন `1` এসেছে `10`-এর পরে; তাই আগের `best = 8` হারিয়ে ফেলা যাবে না।",
        en: "**Resetting best profit when `minBuy` drops:** In `[2, 10, 1, 3]`, discovering `1` later updates `minBuy` for future days while preserving the earlier `best = 8`.",
      },
      {
        bn: "**খালি অ্যারে গার্ড না করা:** `prices[0]` পড়ার আগে `prices.length < 2` চেক না করলে `undefined`/ক্র্যাশ ঘটবে।",
        en: "**Missing empty-array guard:** Reading `prices[0]` without checking `prices.length < 2` causes `undefined` bugs or out-of-bounds panics.",
      },
    ],
    entryFn: "bestSingleTrade",
    starterCode: {
      js: `function bestSingleTrade(prices) {
  // Return maximum profit from one buy then later sell, or 0
  
}`,
      csharp: `public class Solution {
    public int BestSingleTrade(int[] prices) {
        return 0;
    }
}`,
      c: `int bestSingleTrade(const int* prices, int n) {
    return 0;
}`,
      rust: `pub fn best_single_trade(prices: &[i32]) -> i32 {
    0
}`,
    },
    testCases: [
      {
        id: "bt-1",
        inputDisplay: "prices = [7, 1, 5, 3, 6, 4]",
        argsJson: "[[7, 1, 5, 3, 6, 4]]",
        expectedJson: "5",
        explanation: {
          bn: "`1` এ কিনে `6` এ বিক্রি করলে লাভ `5`।",
          en: "Buy at `1`, sell at `6` for profit `5`.",
        },
      },
      {
        id: "bt-2",
        inputDisplay: "prices = [9, 6, 4, 2, 1]",
        argsJson: "[[9, 6, 4, 2, 1]]",
        expectedJson: "0",
        explanation: {
          bn: "দাম ক্রমাগত কমছে, তাই লাভ `0`।",
          en: "Monotonically decreasing prices yield `0`.",
        },
      },
      {
        id: "bt-3",
        inputDisplay: "prices = [2, 10, 1, 3]",
        argsJson: "[[2, 10, 1, 3]]",
        expectedJson: "8",
        explanation: {
          bn: "সেরা ট্রেড হলো `2 -> 10` (`8`)।",
          en: "Best trade is `2 -> 10` (`8`), before the later minimum `1`.",
        },
      },
      {
        id: "bt-4",
        inputDisplay: "prices = [5]",
        argsJson: "[[5]]",
        expectedJson: "0",
        explanation: {
          bn: "মাত্র একদিন থাকায় বিক্রি সম্ভব নয়।",
          en: "Single day allows no later sell.",
        },
      },
      {
        id: "bt-5",
        inputDisplay: "prices = []",
        argsJson: "[[]]",
        expectedJson: "0",
        explanation: {
          bn: "খালি অ্যারেতে লাভ `0`।",
          en: "Empty input yields `0`.",
        },
      },
    ],
    relatedLessonSlug: "csharp-loops-arrays",
  },

  // =========================================================================
  // #24 longest-repainted-run (Sliding Window)
  // =========================================================================
  {
    slug: "longest-repainted-run",
    number: 24,
    patternId: "sliding-window",
    difficulty: "Medium",
    rating: 1350,
    title: {
      bn: "লঙ্গেস্ট রিপেইন্টেড রান",
      en: "Longest Repainted Run",
    },
    summary: {
      bn: "সর্বোচ্চ `k` টি অক্ষর পরিবর্তন করে একই অক্ষরে তৈরি করা যাবে এমন দীর্ঘতম সাবস্ট্রিংয়ের দৈর্ঘ্য নির্ণয় করো।",
      en: "Find the length of the longest substring that can be made uniform using at most `k` character replacements.",
    },
    statement: [
      {
        bn: "বড় হাতের ইংরেজি অক্ষর (`'A'`–`'Z'`) দিয়ে গঠিত একটি স্ট্রিং `s` এবং একটি অ-ঋণাত্মক পূর্ণসংখ্যা `k` দেওয়া আছে।",
        en: "You are given a string `s` consisting of uppercase English letters (`'A'`–`'Z'`) and a non-negative integer `k`.",
      },
      {
        bn: "একটি অপারেশনে তুমি স্ট্রিংয়ের যেকোনো **একটি** অবস্থান বেছে নিয়ে সেটিকে অন্য যেকোনো বড় হাতের অক্ষরে বদলে (repaint) দিতে পারো। সর্বোচ্চ `k` বার এই কাজটি করা যাবে।",
        en: "In one operation you may pick any index in `s` and replace its character with any other uppercase letter. You may perform at most `k` replacements.",
      },
      {
        bn: "এমন পরিবর্তন শেষে একই অক্ষরের পুনরাবৃত্তিতে তৈরি **দীর্ঘতম সাবস্ট্রিংয়ের** দৈর্ঘ্য রিটার্ন করো।",
        en: "Return the length of the **longest contiguous substring** containing only one distinct letter after at most `k` replacements.",
      },
    ],
    examples: [
      {
        input: "s = \"ABAB\", k = 2",
        output: "4",
        explanation: {
          bn: "দুটি `'A'`-কে `'B'` (অথবা দুটি `'B'`-কে `'A'`) বানালে পুরো স্ট্রিংটি `4` দৈর্ঘ্যের অভিন্ন রান হয়।",
          en: "Replacing both `'A'`s with `'B'` (or vice versa) yields a uniform run of length `4`.",
        },
      },
      {
        input: "s = \"AABABBA\", k = 1",
        output: "4",
        explanation: {
          bn: "মাঝখানের `\"AABA\"` বা `\"ABBA\"` সাবস্ট্রিংয়ে ১টি অক্ষর বদলালে `4` দৈর্ঘ্যের অভিন্ন স্ট্রিং পাওয়া যায়।",
          en: "Changing one letter inside `\"AABA\"` (or `\"ABBA\"`) forms a uniform substring of length `4`.",
        },
      },
      {
        input: "s = \"XYZZYX\", k = 0",
        output: "2",
        explanation: {
          bn: "কোনো পরিবর্তন অনুমোদিত নয়, তাই সবচেয়ে বড় অভিন্ন রান `\"ZZ\"` (`2`)।",
          en: "With zero replacements allowed, the longest existing uniform run is `\"ZZ\"` (`2`).",
        },
      },
    ],
    constraints: [
      "0 <= s.length <= 10^5",
      "0 <= k <= s.length",
      "Every character in s is an uppercase English letter ('A'..'Z').",
    ],
    hints: [
      {
        bn: "একটি উইন্ডো `[left..right]` কে বৈধ রাখতে কয়টি অক্ষর বদলাতে হবে? উইন্ডোতে সবচেয়ে বেশিবার থাকা অক্ষরটি রেখে বাকিগুলো বদলালেই খরচ সর্বনিম্ন: `windowLen - maxFreq <= k`।",
        en: "To make a window `[left..right]` uniform with the fewest edits, keep its most frequent letter and repaint the rest: `windowLen - maxFreq <= k`.",
      },
      {
        bn: "উইন্ডো ছোট করার সময় `maxFreq` বারবার ২৬টি কাউন্ট থেকে নতুন করে হিসাব না করলেও উত্তর সঠিক থাকে—কেন?",
        en: "You never need to recompute `maxFreq` downward when shrinking `left`—why does the historical maximum still give the exact answer?",
      },
      {
        bn: "কারণ দীর্ঘতর একটি বৈধ উইন্ডো পেতে হলে `maxFreq`-কে আগের সর্বোচ্চ মানের চেয়ে বড় হতেই হবে; তাই পুরোনো `maxFreq` রাখলে কখনো ভুলভাবে বড় উত্তর পাওয়া যাবে না।",
        en: "Because beating `best` requires a strictly larger `maxFreq` anyway, keeping a non-decreasing `maxFreq` never overestimates the optimal length.",
      },
    ],
    breakdown: [
      {
        bn: "**বৈধতার শর্ত:** কোনো সাবস্ট্রিং `[left..right]`-কে একই অক্ষরে রূপান্তর করার সর্বনিম্ন খরচ হলো `(right - left + 1) - maxFreq`। এই সংখ্যা `<= k` হলেই সাবস্ট্রিংটি বৈধ।",
        en: "**Define window validity:** The minimum replacements needed for `[left..right]` equals `(right - left + 1) - maxFreq`. The window is valid whenever this is `<= k`.",
      },
      {
        bn: "**বেসলাইন (Brute Force):** প্রতিটি শুরুর সূচক `i` থেকে ডানে বাড়তে বাড়তে ২৬-দৈর্ঘ্যের কাউন্ট আপডেট করো এবং শর্ত মানলে `best` আপডেট করো (`O(n²) / O(1)`)।",
        en: "**Baseline scan:** From every start `i`, extend `j` right maintaining a 26-slot frequency table and tracking `maxFreq` in `O(n²)` time.",
      },
      {
        bn: "**টার্গেট-অক্ষর স্লাইডিং উইন্ডো (Better):** প্রতিটি অক্ষর `target` (`'A'..'Z'`) স্থির ধরে একটি সহজ স্লাইডিং উইন্ডো চালাও যেখানে `target` ছাড়া অক্ষরের সংখ্যা `<= k`। ২৬টি পাস লাগে, অর্থাৎ `O(26 · n)`।",
        en: "**Target-letter sliding window:** Fix each target letter `'A'..'Z'` and run a textbook two-pointer window keeping non-target count `<= k`. Clear and linear (`O(26 · n)`).",
      },
      {
        bn: "**এক-পাস অপ্টিমাল উইন্ডো:** ২৬ বার ঘোরার বদলে একটি ২৬-স্লট কাউন্ট ও ঐতিহাসিক `maxFreq` রেখে একবারে `[left..right]` স্লাইড করো। শর্ত ভাঙলে `left++` করলেই `O(n)` সময়ে উত্তর মেলে।",
        en: "**Single-pass optimal window:** Track all 26 counts and a non-decreasing `maxFreq` in one pass. Whenever `(right - left + 1) - maxFreq > k`, shift `left` forward by one.",
      },
    ],
    approaches: [
      {
        id: "brute-force",
        label: { bn: "সকল সাবস্ট্রিং পরীক্ষা", en: "All Substrings Scan" },
        badge: "Brute Force",
        intuition: {
          bn: "প্রতিটি শুরুর অবস্থান `i` থেকে ডানে সম্প্রসারণ করে ২৬-অক্ষরের ফ্রিকোয়েন্সি হিসাব করো।",
          en: "Expand from every starting index `i` while incrementally tracking character frequencies.",
        },
        steps: [
          { bn: "`best = 0` ধরো এবং `i = 0..n-1` লুপ চালাও।", en: "Initialize `best = 0` and loop `i = 0..n-1`." },
          { bn: "নতুন `counts[26]` ও `maxFreq = 0` নিয়ে `j = i..n-1` পর্যন্ত এগোও।", en: "Reset `counts[26]` and `maxFreq = 0`, then expand `j = i..n-1`." },
          { bn: "`len - maxFreq <= k` হলে `best = max(best, len)` আপডেট করো; বড় হলেও পরের অক্ষর `maxFreq` বাড়াতে পারে তাই লুপ চালিয়ে যাও।", en: "If `len - maxFreq <= k`, update `best = max(best, len)`; keep extending `j` because later matching characters can raise `maxFreq`." },
        ],
        timeComplexity: "O(n^2)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "সর্বোচ্চ `n(n+1)/2` টি সাবস্ট্রিং যাচাই হয়, যেখানে প্রতি ধাপে আপডেট `O(1)`।",
          en: "Inspects up to `n(n + 1) / 2` substrings with `O(1)` incremental updates.",
        },
        spaceExplain: {
          bn: "কেবল ২৬ দৈর্ঘ্যের একটি ধ্রুবক অ্যারে ব্যবহৃত হয়।",
          en: "Uses only a fixed-size 26-element array.",
        },
        pros: {
          bn: "স্লাইডিং উইন্ডো ছাড়াই সরাসরি শর্তটি প্রমাণ করে।",
          en: "Directly checks the exact validity formula on every substring.",
        },
        cons: {
          bn: "`n = 10^5` হলে টাইমআউট হবে।",
          en: "Quadratic time is too slow for large strings.",
        },
        code: {
          js: `function longestRepaintedRun(s, k) {
  let best = 0;
  for (let i = 0; i < s.length; i++) {
    const counts = new Array(26).fill(0);
    let maxFreq = 0;
    for (let j = i; j < s.length; j++) {
      const idx = s.charCodeAt(j) - 65;
      counts[idx]++;
      if (counts[idx] > maxFreq) maxFreq = counts[idx];
      const len = j - i + 1;
      if (len - maxFreq <= k && len > best) {
        best = len;
      }
    }
  }
  return best;
}`,
          csharp: `public int LongestRepaintedRun(string s, int k)
{
    int best = 0;
    int[] counts = new int[26];
    for (int i = 0; i < s.Length; i++)
    {
        System.Array.Clear(counts, 0, 26);
        int maxFreq = 0;
        for (int j = i; j < s.Length; j++)
        {
            int idx = s[j] - 'A';
            counts[idx]++;
            if (counts[idx] > maxFreq) maxFreq = counts[idx];
            int len = j - i + 1;
            if (len - maxFreq <= k && len > best)
                best = len;
        }
    }
    return best;
}`,
          c: `#include <string.h>

int longestRepaintedRun(const char* s, int k) {
    int n = (int)strlen(s);
    int best = 0;
    for (int i = 0; i < n; i++) {
        int counts[26] = {0};
        int maxFreq = 0;
        for (int j = i; j < n; j++) {
            int idx = s[j] - 'A';
            counts[idx]++;
            if (counts[idx] > maxFreq) maxFreq = counts[idx];
            int len = j - i + 1;
            if (len - maxFreq <= k && len > best) {
                best = len;
            }
        }
    }
    return best;
}`,
          rust: `pub fn longest_repainted_run(s: &str, k: usize) -> usize {
    let bytes = s.as_bytes();
    let mut best = 0;
    for i in 0..bytes.len() {
        let mut counts = [0usize; 26];
        let mut max_freq = 0;
        for j in i..bytes.len() {
            let idx = (bytes[j] - b'A') as usize;
            counts[idx] += 1;
            if counts[idx] > max_freq {
                max_freq = counts[idx];
            }
            let len = j - i + 1;
            if len - max_freq <= k && len > best {
                best = len;
            }
        }
    }
    best
}`,
        },
      },
      {
        id: "per-letter-window",
        label: { bn: "অক্ষরভিত্তিক স্লাইডিং উইন্ডো (২৬ পাস)", en: "Per-Letter Sliding Window" },
        badge: "Better",
        intuition: {
          bn: "একবারে শুধু একটি লক্ষ্য অক্ষর `target` (`'A'..'Z'`) ধরে সহজ স্লাইডিং উইন্ডো চালাও যাতে অন্য অক্ষর `<= k` টি থাকে।",
          en: "Fix one target character at a time and slide a window allowing at most `k` non-matching characters.",
        },
        steps: [
          { bn: "`target` এর জন্য `'A'` থেকে `'Z'` পর্যন্ত লুপ চালাও।", en: "Loop `target` across `'A'` through `'Z'`." },
          { bn: "প্রতিটি `target`-এর জন্য `left = 0`, `mismatches = 0` ধরে `right` এগোও।", en: "Slide `[left..right]` counting characters unequal to `target`." },
          { bn: "`mismatches > k` হলে `left` এগিয়ে নিয়ে শর্ত ঠিক করো এবং `best` আপডেট করো।", en: "Shrink `left` while `mismatches > k`, then update `best`." },
        ],
        timeComplexity: "O(26 * n)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "সর্বোচ্চ ২৬টি অক্ষরের প্রতিটির জন্য একবার `O(n)` স্লাইডিং উইন্ডো চলে।",
          en: "Runs at most 26 linear sliding-window passes.",
        },
        spaceExplain: {
          bn: "অতিরিক্ত কোনো অ্যারে লাগে না—শুধু কয়েকটি স্ক্যালার চলক।",
          en: "Uses zero auxiliary arrays—only scalar pointers and counters.",
        },
        pros: {
          bn: "কোনো সূক্ষ্ম `maxFreq` যুক্তি ছাড়াই বোঝা অত্যন্ত সহজ।",
          en: "Completely transparent invariant without needing the non-decreasing `maxFreq` trick.",
        },
        cons: {
          bn: "এক-পাস সমাধানের চেয়ে ধ্রুবক গুণিতক (২৬×) বেশি সময় নেয়।",
          en: "Performs up to 26× more passes than the single-pass optimal window.",
        },
        code: {
          js: `function longestRepaintedRun(s, k) {
  let best = 0;
  for (let code = 65; code <= 90; code++) {
    const ch = String.fromCharCode(code);
    let left = 0;
    let mismatches = 0;
    for (let right = 0; right < s.length; right++) {
      if (s[right] !== ch) mismatches++;
      while (mismatches > k) {
        if (s[left] !== ch) mismatches--;
        left++;
      }
      const len = right - left + 1;
      if (len > best) best = len;
    }
  }
  return best;
}`,
          csharp: `public int LongestRepaintedRun(string s, int k)
{
    int best = 0;
    for (char ch = 'A'; ch <= 'Z'; ch++)
    {
        int left = 0, mismatches = 0;
        for (int right = 0; right < s.Length; right++)
        {
            if (s[right] != ch) mismatches++;
            while (mismatches > k)
            {
                if (s[left] != ch) mismatches--;
                left++;
            }
            int len = right - left + 1;
            if (len > best) best = len;
        }
    }
    return best;
}`,
          c: `#include <string.h>

int longestRepaintedRun(const char* s, int k) {
    int n = (int)strlen(s);
    int best = 0;
    for (char ch = 'A'; ch <= 'Z'; ch++) {
        int left = 0, mismatches = 0;
        for (int right = 0; right < n; right++) {
            if (s[right] != ch) mismatches++;
            while (mismatches > k) {
                if (s[left] != ch) mismatches--;
                left++;
            }
            int len = right - left + 1;
            if (len > best) best = len;
        }
    }
    return best;
}`,
          rust: `pub fn longest_repainted_run(s: &str, k: usize) -> usize {
    let bytes = s.as_bytes();
    let mut best = 0;
    for ch in b'A'..=b'Z' {
        let mut left = 0usize;
        let mut mismatches = 0usize;
        for right in 0..bytes.len() {
            if bytes[right] != ch {
                mismatches += 1;
            }
            while mismatches > k {
                if bytes[left] != ch {
                    mismatches -= 1;
                }
                left += 1;
            }
            best = best.max(right - left + 1);
        }
    }
    best
}`,
        },
      },
      {
        id: "single-pass-window-optimal",
        label: { bn: "ওয়ান-পাস স্লাইডিং উইন্ডো", en: "Single-Pass MaxFreq Window" },
        badge: "Optimal",
        intuition: {
          bn: "একবারে ২৬টি অক্ষরের কাউন্ট ও ঐতিহাসিক `maxFreq` ধরে রেখে উইন্ডো বড় করো; `windowLen - maxFreq > k` হলে শুধু `left` এক ঘর সরাও।",
          en: "Maintain a 26-slot frequency table and a non-decreasing `maxFreq` in one pass, sliding `left` by one whenever edits exceed `k`.",
        },
        steps: [
          { bn: "`counts[26]`, `left = 0`, `maxFreq = 0`, ও `best = 0` সেট করো।", en: "Initialize `counts[26]`, `left = 0`, `maxFreq = 0`, and `best = 0`." },
          { bn: "`right = 0..n-1` লুপে `counts[s[right]]++` এবং `maxFreq` আপডেট করো।", en: "Expand `right`, increment `counts[s[right]]`, and update `maxFreq`." },
          { bn: "`(right - left + 1) - maxFreq > k` হলে `counts[s[left]]--` করে `left++` করো।", en: "If `(right - left + 1) - maxFreq > k`, decrement `counts[s[left]]` and increment `left`." },
          { bn: "`best = max(best, right - left + 1)` আপডেট করে শেষে `best` রিটার্ন করো।", en: "Update `best` with the window size and return `best`." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "`left` ও `right` উভয়ই কেবল সামনের দিকে মোট সর্বোচ্চ `n` বার এগোয়।",
          en: "Both `left` and `right` move monotonically at most `n` times in a single pass.",
        },
        spaceExplain: {
          bn: "বর্ণমালার আকার ২৬ ধ্রুবক।",
          en: "Uses only a fixed 26-element frequency array.",
        },
        pros: {
          bn: "সর্বোচ্চ গতি—একটি মাত্র পাসে এবং ধ্রুবক মেমরিতে সমাধান।",
          en: "Fastest single-pass solution with strictly constant space.",
        },
        cons: {
          bn: "`maxFreq` কেন কমানো হয় না তা ইন্টারভিউতে পরিষ্কারভাবে ব্যাখ্যা করতে হয়।",
          en: "Requires explaining why keeping a stale `maxFreq` never overcounts `best`.",
        },
        code: {
          js: `function longestRepaintedRun(s, k) {
  const counts = new Array(26).fill(0);
  let left = 0;
  let maxFreq = 0;
  let best = 0;

  for (let right = 0; right < s.length; right++) {
    const rIdx = s.charCodeAt(right) - 65;
    counts[rIdx]++;
    if (counts[rIdx] > maxFreq) maxFreq = counts[rIdx];

    while (right - left + 1 - maxFreq > k) {
      counts[s.charCodeAt(left) - 65]--;
      left++;
    }
    const len = right - left + 1;
    if (len > best) best = len;
  }
  return best;
}`,
          csharp: `public int LongestRepaintedRun(string s, int k)
{
    int[] counts = new int[26];
    int left = 0, maxFreq = 0, best = 0;

    for (int right = 0; right < s.Length; right++)
    {
        int rIdx = s[right] - 'A';
        counts[rIdx]++;
        if (counts[rIdx] > maxFreq) maxFreq = counts[rIdx];

        while (right - left + 1 - maxFreq > k)
        {
            counts[s[left] - 'A']--;
            left++;
        }
        int len = right - left + 1;
        if (len > best) best = len;
    }
    return best;
}`,
          c: `#include <string.h>

int longestRepaintedRun(const char* s, int k) {
    int n = (int)strlen(s);
    int counts[26] = {0};
    int left = 0, maxFreq = 0, best = 0;

    for (int right = 0; right < n; right++) {
        int rIdx = s[right] - 'A';
        counts[rIdx]++;
        if (counts[rIdx] > maxFreq) maxFreq = counts[rIdx];

        while (right - left + 1 - maxFreq > k) {
            counts[s[left] - 'A']--;
            left++;
        }
        int len = right - left + 1;
        if (len > best) best = len;
    }
    return best;
}`,
          rust: `pub fn longest_repainted_run(s: &str, k: usize) -> usize {
    let bytes = s.as_bytes();
    let mut counts = [0usize; 26];
    let (mut left, mut max_freq, mut best) = (0usize, 0usize, 0usize);

    for right in 0..bytes.len() {
        let r_idx = (bytes[right] - b'A') as usize;
        counts[r_idx] += 1;
        if counts[r_idx] > max_freq {
            max_freq = counts[r_idx];
        }
        while right - left + 1 - max_freq > k {
            let l_idx = (bytes[left] - b'A') as usize;
            counts[l_idx] -= 1;
            left += 1;
        }
        best = best.max(right - left + 1);
    }
    best
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "**Single-Pass MaxFreq Window** এক পাসে `O(n) / O(1)` সময়ে সর্বোচ্চ পারফরম্যান্স দেয়। শুরুতে বুঝতে কষ্ট হলে **Per-Letter Sliding Window** দিয়ে ইনটুইশন তৈরি করে তারপর এক-পাসে যাও।",
        en: "**Single-Pass MaxFreq Window** delivers optimal `O(n) / O(1)` speed. Use **Per-Letter Sliding Window** as an intuition bridge if the non-decreasing `maxFreq` trick feels subtle.",
      },
      rows: [
        {
          label: "All Substrings Scan",
          time: "O(n^2)",
          space: "O(1)",
          bestWhen: { bn: "অতি ছোট স্ট্রিং", en: "Short debug inputs" },
          verdict: { bn: "কেবল বেসলাইন", en: "Baseline only" },
        },
        {
          label: "Per-Letter Sliding Window",
          time: "O(26 * n)",
          space: "O(1)",
          bestWhen: { bn: "সহজ প্রমাণসহ রৈখিক সমাধান", en: "Clean intuition-first solution" },
          verdict: { bn: "ভালো বিকল্প", en: "Solid alternative" },
        },
        {
          label: "Single-Pass MaxFreq Window",
          time: "O(n)",
          space: "O(1)",
          bestWhen: { bn: "সকল প্রোডাকশন ও ইন্টারভিউ কেস", en: "All large strings & interviews" },
          verdict: { bn: "প্রস্তাবিত সেরা", en: "Recommended optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "**ব্রুট ফোর্সে অকাল `break`:** `len - maxFreq > k` হলেই ভেতরের লুপ থামানো ভুল! কারণ পরের অক্ষরটি একই হয়ে `maxFreq` বাড়িয়ে উইন্ডোটিকে আবার বৈধ করতে পারে।",
        en: "**Breaking early in brute force:** Seeing `len - maxFreq > k` does not stop longer substrings from becoming valid again if future characters boost `maxFreq`.",
      },
      {
        bn: "**ASCII অফসেট ভুল করা:** বড় হাতের `'A'`-এর কোড `65` (ছোট হাতের `'a'` হলো `97`)—এখানে ভুল করলে অ্যারের বাইরে এক্সেস হবে।",
        en: "**Wrong ASCII offset:** Uppercase `'A'` is `65`, not `97` (`'a'`). Using the wrong base indexes out of bounds.",
      },
    ],
    entryFn: "longestRepaintedRun",
    starterCode: {
      js: `function longestRepaintedRun(s, k) {
  // Return length of longest uniform substring after at most k replacements
  
}`,
      csharp: `public class Solution {
    public int LongestRepaintedRun(string s, int k) {
        return 0;
    }
}`,
      c: `int longestRepaintedRun(const char* s, int k) {
    return 0;
}`,
      rust: `pub fn longest_repainted_run(s: &str, k: usize) -> usize {
    0
}`,
    },
    testCases: [
      {
        id: "lr-1",
        inputDisplay: "s = \"ABAB\", k = 2",
        argsJson: "[\"ABAB\", 2]",
        expectedJson: "4",
        explanation: {
          bn: "২টি অক্ষর বদলে পুরো `4` দৈর্ঘ্যের অভিন্ন রান তৈরি হয়।",
          en: "Two replacements turn the entire string uniform (`4`).",
        },
      },
      {
        id: "lr-2",
        inputDisplay: "s = \"AABABBA\", k = 1",
        argsJson: "[\"AABABBA\", 1]",
        expectedJson: "4",
        explanation: {
          bn: "১টি পরিবর্তনে সর্বোচ্চ `4` দৈর্ঘ্য মেলে।",
          en: "At most one replacement gives length `4`.",
        },
      },
      {
        id: "lr-3",
        inputDisplay: "s = \"XYZZYX\", k = 0",
        argsJson: "[\"XYZZYX\", 0]",
        expectedJson: "2",
        explanation: {
          bn: "`k = 0` হলে কেবল পাশাপাশি থাকা `\"ZZ\"` বৈধ (`2`)।",
          en: "With `k = 0`, longest existing uniform run is `\"ZZ\"` (`2`).",
        },
      },
      {
        id: "lr-4",
        inputDisplay: "s = \"\", k = 3",
        argsJson: "[\"\", 3]",
        expectedJson: "0",
        explanation: {
          bn: "খালি স্ট্রিংয়ে দীর্ঘতম রান `0`।",
          en: "Empty string returns `0`.",
        },
      },
      {
        id: "lr-5",
        inputDisplay: "s = \"ABCDE\", k = 2",
        argsJson: "[\"ABCDE\", 2]",
        expectedJson: "3",
        explanation: {
          bn: "সব অক্ষর ভিন্ন হলে সর্বোচ্চ `1 + k = 3`।",
          en: "All distinct letters allow length `1 + k = 3`.",
        },
      },
    ],
    relatedLessonSlug: "problem-solving-big-o",
  },
];
