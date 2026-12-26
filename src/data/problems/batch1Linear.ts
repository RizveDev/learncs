import type { DsaProblem } from "@/types/content";

export const BATCH1_LINEAR_PROBLEMS: DsaProblem[] = [
  // =========================================================================
  // #1 pair-sum-lookup (Arrays & Hashing)
  // =========================================================================
  {
    slug: "pair-sum-lookup",
    number: 1,
    patternId: "arrays-hashing",
    difficulty: "Easy",
    rating: 800,
    title: {
      bn: "পেয়ার সাম লুকআপ",
      en: "Pair Sum Lookup",
    },
    summary: {
      bn: "একটি অ্যারে থেকে এমন দুটি ভিন্ন সূচক খুঁজে বের করো যাদের মানের যোগফল নির্দিষ্ট টার্গেটের সমান।",
      en: "Locate two distinct indices in an array whose values add up to a given target sum.",
    },
    statement: [
      {
        bn: "একটি পূর্ণসংখ্যার অ্যারে `nums` এবং একটি লক্ষ্য মান `target` দেওয়া আছে। এমন দুটি **ভিন্ন** সূচক `[i, j]` রিটার্ন করো যেন `nums[i] + nums[j] === target` হয়।",
        en: "Given an integer array `nums` and a target integer `target`, return two **distinct** indices `[i, j]` such that `nums[i] + nums[j] === target`.",
      },
      {
        bn: "ফলাফলের সূচক দুটি অবশ্যই ছোট থেকে বড় ক্রমে (`i < j`) সাজিয়ে দিতে হবে। কোনো বৈধ জোড়া না থাকলে খালি অ্যারে `[]` রিটার্ন করো। একই উপাদান দুইবার ব্যবহার করা যাবে না।",
        en: "Return the index pair sorted ascending (`i < j`). If no valid pair exists, return an empty array `[]`. You may not reuse the same index twice.",
      },
      {
        bn: "ইনপুটে সর্বোচ্চ একটিই বৈধ সমাধান থাকবে ধরে নেওয়া যায়।",
        en: "You may assume every input contains at most one valid matching pair.",
      },
    ],
    examples: [
      {
        input: "nums = [2, 11, 7, 15], target = 9",
        output: "[0, 2]",
        explanation: {
          bn: "`nums[0] + nums[2] = 2 + 7 = 9`, তাই সাজানো সূচক জোড়া `[0, 2]`।",
          en: "`nums[0] + nums[2] = 2 + 7 = 9`, so the sorted index pair is `[0, 2]`.",
        },
      },
      {
        input: "nums = [5, 5], target = 10",
        output: "[0, 1]",
        explanation: {
          bn: "মান একই হলেও সূচক দুটি ভিন্ন (`0` ও `1`)।",
          en: "Although both values are equal, they sit at distinct indices `0` and `1`.",
        },
      },
      {
        input: "nums = [1, 2, 3], target = 9",
        output: "[]",
        explanation: {
          bn: "কোনো দুইটি উপাদান যোগ করে `9` পাওয়া যায় না।",
          en: "No pair of distinct elements sums to `9`.",
        },
      },
    ],
    constraints: [
      "0 <= nums.length <= 10^5",
      "-10^9 <= nums[i] <= 10^9",
      "-10^9 <= target <= 10^9",
      "At most one valid pair exists for each input.",
    ],
    hints: [
      {
        bn: "প্রতিটি `nums[i]` দেখার সময় নিজেকে প্রশ্ন করো: জোড়া বানাতে ঠিক কোন মানটি (`need = target - nums[i]`) আগে দেখা থাকা দরকার?",
        en: "While inspecting `nums[i]`, ask yourself which exact complement (`need = target - nums[i]`) must have appeared earlier.",
      },
      {
        bn: "আগের প্রতিটি উপাদান বারবার স্ক্যান না করে একটি হ্যাশ ম্যাপে `মান -> সূচক` সংরক্ষণ করলে খোঁজার সময় `O(1)` হয়ে যায়।",
        en: "Storing previously seen `value -> index` pairs in a hash map turns complement lookups from `O(n)` into average `O(1)`.",
      },
      {
        bn: "নিজেকে নিজের সাথে মিলিয়ে ফেলা এড়াতে আগে `need` ম্যাপে আছে কি না যাচাই করো, তারপর বর্তমান `nums[i]` ম্যাপে বসাও।",
        en: "Check whether `need` is already in the map before inserting the current `nums[i]` so you never pair an element with itself.",
      },
    ],
    breakdown: [
      {
        bn: "**সমস্যাটি পুনরায় বলো:** দুটি সূচক `i < j` চাই যেখানে `nums[i] + nums[j] = target`। সমীকরণটিকে `nums[i] = target - nums[j]` আকারে লিখলে এটি সরাসরি খোঁজার সমস্যায় রূপান্তরিত হয়।",
        en: "**Reframe the equation:** Rearranging `nums[i] + nums[j] = target` into `nums[i] = target - nums[j]` transforms the task into a fast lookup problem.",
      },
      {
        bn: "**সরাসরি সমাধান (Brute Force):** দুটি নেস্টেড লুপ চালিয়ে সব `(i, j)` জোড়া পরীক্ষা করো। এটি সঠিক, তবে `n` বড় হলে `O(n²)` ধাপে ধীর হয়ে যায়।",
        en: "**Establish a baseline:** Double loops test every `(i, j)` pair accurately with zero extra memory, but scale poorly at `O(n²)`.",
      },
      {
        bn: "**সর্টিংয়ের সীমাবদ্ধতা বোঝো:** মান ও মূল সূচক জোড়া বেঁধে সর্ট করলে টু পয়েন্টার্সে `O(n log n)` সময়ে কাজ হয়—অনেক ভালো, কিন্তু আরও দ্রুত সম্ভব।",
        en: "**Consider sorting first:** Pairing each value with its original index lets you sort and use two pointers in `O(n log n)` time, better yet still not linear.",
      },
      {
        bn: "**এক পাসে অপ্টিমাল হ্যাশ ম্যাপ:** বাম থেকে ডানে একবার ঘুরে প্রতিটি সংখ্যার কমপ্লিমেন্ট ম্যাপে খুঁজো। যেহেতু `seen` ম্যাপে শুধু আগের সূচক থাকে, পাওয়া গেলেই `[seen.get(need), i]` স্বয়ংক্রিয়ভাবে `i < j` ক্রমে থাকে।",
        en: "**Collapse to one pass with a hash map:** Scan left to right checking `seen` for `target - nums[i]`. Because `seen` holds only earlier indices, `[seen.get(need), i]` is guaranteed sorted ascending.",
      },
    ],
    approaches: [
      {
        id: "brute-force",
        label: { bn: "সকল জোড়া পরীক্ষা", en: "Nested Pair Scan" },
        badge: "Brute Force",
        intuition: {
          bn: "সব সম্ভাব্য `(i, j)` জোড়া যেখানে `j > i`, সরাসরি যোগ করে `target`-এর সাথে তুলনা করো।",
          en: "Directly evaluate every distinct `(i, j)` pair with `j > i` and compare their sum against `target`.",
        },
        steps: [
          { bn: "বাইরের লুপ `i = 0` থেকে `n - 1` পর্যন্ত চালাও।", en: "Loop `i` from `0` to `n - 1`." },
          { bn: "ভেতরের লুপ `j = i + 1` থেকে `n - 1` পর্যন্ত চালাও।", en: "Loop `j` from `i + 1` to `n - 1`." },
          { bn: "`nums[i] + nums[j] === target` হলে সাথে সাথে `[i, j]` রিটার্ন করো।", en: "If `nums[i] + nums[j] === target`, return `[i, j]` immediately." },
          { bn: "লুপ শেষ হলে কিছু না মিললে `[]` রিটার্ন করো।", en: "Return `[]` if no pair matches." },
        ],
        timeComplexity: "O(n^2)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "সর্বোচ্চ `n(n-1)/2` টি জোড়া পরীক্ষা করতে হয়।",
          en: "Checks up to `n(n - 1) / 2` pairs in the worst case.",
        },
        spaceExplain: {
          bn: "কোনো অতিরিক্ত ডেটা স্ট্রাকচার লাগে না।",
          en: "Uses only constant loop variables.",
        },
        pros: {
          bn: "অত্যন্ত সহজ এবং শূন্য অতিরিক্ত মেমরি খরচ।",
          en: "Trivial to write and requires zero extra heap memory.",
        },
        cons: {
          bn: "`n = 10^5` হলে প্রায় `5 × 10^9` অপারেশন লাগবে, যা টাইমআউট করবে।",
          en: "Too slow for large arrays; `10^5` elements causes billions of comparisons.",
        },
        code: {
          js: `function pairSumLookup(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) {
        return [i, j];
      }
    }
  }
  return [];
}`,
          csharp: `public int[] PairSumLookup(int[] nums, int target)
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
          c: `int* pairSumLookup(const int* nums, int n, int target, int* returnSize) {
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
          rust: `pub fn pair_sum_lookup(nums: &[i32], target: i32) -> Vec<usize> {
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
        id: "sort-two-pointers",
        label: { bn: "সর্ট ও টু পয়েন্টার্স", en: "Sort + Two Pointers" },
        badge: "Better",
        intuition: {
          bn: "মূল সূচক ধরে রেখে `(value, index)` পেয়ারগুলো সর্ট করো, তারপর দুই প্রান্ত থেকে দুটি পয়েন্টার সরিয়ে যোগফল মিলিয়ে নাও।",
          en: "Attach original indices to values, sort ascending, and converge two pointers from both ends to hit the target.",
        },
        steps: [
          { bn: "`[nums[i], i]` পেয়ারের তালিকা বানিয়ে মান অনুযায়ী সর্ট করো।", en: "Build `[value, index]` pairs and sort them by `value`." },
          { bn: "`left = 0` এবং `right = n - 1` ধরে লুপ শুরু করো।", en: "Initialize `left = 0` and `right = n - 1`." },
          { bn: "যোগফল ছোট হলে `left++`, বড় হলে `right--`, সমান হলে দুটি সূচক সাজিয়ে রিটার্ন করো।", en: "If sum < target increment `left`; if > target decrement `right`; else return sorted indices." },
        ],
        timeComplexity: "O(n log n)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "সর্টিং ধাপে `O(n log n)` সময় লাগে; এরপর পয়েন্টার স্ক্যান মাত্র `O(n)`।",
          en: "Sorting dominates at `O(n log n)`, followed by a linear `O(n)` pointer sweep.",
        },
        spaceExplain: {
          bn: "মূল সূচক মনে রাখতে `(value, index)` কপি রাখতে হয়।",
          en: "Requires an auxiliary array of `(value, index)` pairs.",
        },
        pros: {
          bn: "হ্যাশ কলিশনের ভয় নেই এবং সর্টেড ইনপুটে সহজেই `O(1)` স্পেসে রূপান্তর করা যায়।",
          en: "Deterministic without hashing overhead; adapts nicely if input is already sorted.",
        },
        cons: {
          bn: "হ্যাশ ম্যাপের `O(n)` সমাধানের চেয়ে ধীর।",
          en: "Slower than linear hash lookup when extra sorting is unnecessary.",
        },
        code: {
          js: `function pairSumLookup(nums, target) {
  const paired = nums.map((val, idx) => [val, idx]);
  paired.sort((a, b) => a[0] - b[0]);

  let left = 0;
  let right = paired.length - 1;
  while (left < right) {
    const sum = paired[left][0] + paired[right][0];
    if (sum === target) {
      const i = paired[left][1];
      const j = paired[right][1];
      return i < j ? [i, j] : [j, i];
    }
    if (sum < target) left++;
    else right--;
  }
  return [];
}`,
          csharp: `public int[] PairSumLookup(int[] nums, int target)
{
    var paired = new (int Val, int Idx)[nums.Length];
    for (int i = 0; i < nums.Length; i++)
        paired[i] = (nums[i], i);

    Array.Sort(paired, (a, b) => a.Val.CompareTo(b.Val));

    int left = 0, right = paired.Length - 1;
    while (left < right)
    {
        long sum = (long)paired[left].Val + paired[right].Val;
        if (sum == target)
        {
            int i = paired[left].Idx, j = paired[right].Idx;
            return i < j ? new[] { i, j } : new[] { j, i };
        }
        if (sum < target) left++;
        else right--;
    }
    return Array.Empty<int>();
}`,
          c: `typedef struct { int val; int idx; } Pair;

static int cmpPair(const void* a, const void* b) {
    const Pair* p = (const Pair*)a;
    const Pair* q = (const Pair*)b;
    return (p->val > q->val) - (p->val < q->val);
}

int* pairSumLookup(const int* nums, int n, int target, int* returnSize) {
    Pair* paired = (Pair*)malloc(n * sizeof(Pair));
    for (int i = 0; i < n; i++) {
        paired[i].val = nums[i];
        paired[i].idx = i;
    }
    qsort(paired, n, sizeof(Pair), cmpPair);

    int left = 0, right = n - 1;
    while (left < right) {
        long long sum = (long long)paired[left].val + paired[right].val;
        if (sum == target) {
            int i = paired[left].idx, j = paired[right].idx;
            int* out = (int*)malloc(2 * sizeof(int));
            out[0] = i < j ? i : j;
            out[1] = i < j ? j : i;
            free(paired);
            *returnSize = 2;
            return out;
        }
        if (sum < target) left++;
        else right--;
    }
    free(paired);
    *returnSize = 0;
    return NULL;
}`,
          rust: `pub fn pair_sum_lookup(nums: &[i32], target: i32) -> Vec<usize> {
    let mut paired: Vec<(i32, usize)> = nums.iter().copied().enumerate().map(|(i, v)| (v, i)).collect();
    paired.sort_unstable_by_key(|&(v, _)| v);

    let (mut left, mut right) = (0usize, paired.len());
    while left + 1 < right {
        let r = right - 1;
        let sum = (paired[left].0 as i64) + (paired[r].0 as i64);
        if sum == target as i64 {
            let (i, j) = (paired[left].1, paired[r].1);
            return if i < j { vec![i, j] } else { vec![j, i] };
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
      {
        id: "hash-map-optimal",
        label: { bn: "ওয়ান-পাস হ্যাশ ম্যাপ", en: "One-Pass Hash Map" },
        badge: "Optimal",
        intuition: {
          bn: "একবার অ্যারে ঘুরে দেখা প্রতিটি মান ও তার সূচক ম্যাপে রাখো; প্রতিটি ধাপে শুধু `target - nums[i]` আগে দেখা হয়েছে কি না চেক করো।",
          en: "Remember each visited value and its index in a hash map; on every step query whether `target - nums[i]` has already appeared.",
        },
        steps: [
          { bn: "একটি খালি হ্যাশ ম্যাপ `seen` তৈরি করো (`value -> index`)।", en: "Create an empty hash map `seen` mapping `value -> index`." },
          { bn: "`i = 0..n-1` পর্যন্ত `need = target - nums[i]` হিসাব করো।", en: "For each index `i`, compute `need = target - nums[i]`." },
          { bn: "`seen`-এ `need` থাকলে `[seen.get(need), i]` রিটার্ন করো।", en: "If `seen` contains `need`, return `[seen.get(need), i]`." },
          { bn: "না থাকলে `seen.set(nums[i], i)` সংরক্ষণ করে পরের ধাপে যাও।", en: "Otherwise store `seen.set(nums[i], i)` and advance." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "অ্যারে একবার স্ক্যান হয় এবং প্রতিটি ম্যাপ লুকআপ গড়ে `O(1)`।",
          en: "Single pass through the array with average `O(1)` map lookup and insert per element.",
        },
        spaceExplain: {
          bn: "সর্বোচ্চ `n` টি উপাদান হ্যাশ ম্যাপে জমা হতে পারে।",
          en: "In the worst case, all `n` entries are stored in the hash map.",
        },
        pros: {
          bn: "এক পাসে সর্বোচ্চ গতি, এবং মূল সূচকের ক্রম স্বাভাবিকভাবেই সংরক্ষিত থাকে।",
          en: "Fastest single-pass solution that naturally preserves ascending index order.",
        },
        cons: {
          bn: "`O(n)` অতিরিক্ত মেমরি প্রয়োজন।",
          en: "Trades linear auxiliary memory for linear runtime.",
        },
        code: {
          js: `function pairSumLookup(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) {
      return [seen.get(need), i];
    }
    seen.set(nums[i], i);
  }
  return [];
}`,
          csharp: `public int[] PairSumLookup(int[] nums, int target)
{
    var seen = new Dictionary<long, int>();
    for (int i = 0; i < nums.Length; i++)
    {
        long need = (long)target - nums[i];
        if (seen.TryGetValue(need, out int prevIdx))
            return new[] { prevIdx, i };
        seen[nums[i]] = i;
    }
    return Array.Empty<int>();
}`,
          c: `typedef struct { long long key; int idx; int used; } Entry;

static unsigned int hashKey(long long key, unsigned int cap) {
    unsigned long long x = (unsigned long long)key;
    x ^= x >> 30;
    x *= 0xbf58476d1ce4e5b9ULL;
    x ^= x >> 27;
    return (unsigned int)(x % cap);
}

int* pairSumLookup(const int* nums, int n, int target, int* returnSize) {
    unsigned int cap = 16;
    while (cap < (unsigned int)(n * 2 + 8)) cap <<= 1;
    Entry* table = (Entry*)calloc(cap, sizeof(Entry));

    for (int i = 0; i < n; i++) {
        long long need = (long long)target - nums[i];
        unsigned int slot = hashKey(need, cap);
        while (table[slot].used) {
            if (table[slot].key == need) {
                int* out = (int*)malloc(2 * sizeof(int));
                out[0] = table[slot].idx;
                out[1] = i;
                free(table);
                *returnSize = 2;
                return out;
            }
            slot = (slot + 1) % cap;
        }
        slot = hashKey(nums[i], cap);
        while (table[slot].used && table[slot].key != nums[i]) {
            slot = (slot + 1) % cap;
        }
        table[slot].key = nums[i];
        table[slot].idx = i;
        table[slot].used = 1;
    }
    free(table);
    *returnSize = 0;
    return NULL;
}`,
          rust: `use std::collections::HashMap;

pub fn pair_sum_lookup(nums: &[i32], target: i32) -> Vec<usize> {
    let mut seen: HashMap<i64, usize> = HashMap::with_capacity(nums.len());
    for (i, &val) in nums.iter().enumerate() {
        let need = (target as i64) - (val as i64);
        if let Some(&prev) = seen.get(&need) {
            return vec![prev, i];
        }
        seen.insert(val as i64, i);
    }
    vec![]
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "সাধারণ অসর্টেড অ্যারের জন্য **One-Pass Hash Map** সেরা পছন্দ কারণ এটি `O(n)` সময়ে কাজ করে। ইনপুট যদি আগে থেকেই সর্টেড হয় এবং মেমরি খুব সীমিত থাকে, তাহলে সরাসরি Two Pointers (`O(n) / O(1)`) বেছে নাও।",
        en: "Pick the **One-Pass Hash Map** for general unsorted arrays to achieve linear runtime. Only switch to pure Two Pointers (`O(n) / O(1)`) when the input arrives pre-sorted and memory is tight.",
      },
      rows: [
        {
          label: "Nested Pair Scan",
          time: "O(n^2)",
          space: "O(1)",
          bestWhen: { bn: "খুব ছোট অ্যারে (n < 50)", en: "Tiny arrays (n < 50)" },
          verdict: { bn: "কেবল বেসলাইন হিসেবে", en: "Baseline only" },
        },
        {
          label: "Sort + Two Pointers",
          time: "O(n log n)",
          space: "O(n)",
          bestWhen: { bn: "ইনপুট আগে থেকে সর্টেড হলে", en: "When input is already sorted" },
          verdict: { bn: "মাঝারি পছন্দ", en: "Good alternative" },
        },
        {
          label: "One-Pass Hash Map",
          time: "O(n)",
          space: "O(n)",
          bestWhen: { bn: "বড় অসর্টেড ডেটাসেট", en: "Large unsorted arrays" },
          verdict: { bn: "প্রস্তাবিত সেরা", en: "Recommended optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "**নিজেকে নিজের সাথে জোড়া লাগানো:** আগে পুরো অ্যারে ম্যাপে বসিয়ে পরে লুপ চালালে `nums[i] * 2 === target` হলে একই সূচক দুবার মিলে যেতে পারে।",
        en: "**Self-pairing bug:** Pre-filling the map before checking can mistakenly match an element with itself when `2 * nums[i] === target`.",
      },
      {
        bn: "**সূচকের ক্রম ভুল করা:** Sort + Two Pointers পদ্ধতিতে `left`-এর মূল সূচক `right`-এর মূল সূচকের চেয়ে বড় হতে পারে—রিটার্নের আগে অবশ্যই `i < j` নিশ্চিত করো।",
        en: "**Unsorted return indices:** After sorting `(value, index)` pairs, `paired[left].idx` can exceed `paired[right].idx`; always sort the two returned indices.",
      },
      {
        bn: "**ইন্টিজার ওভারফ্লো:** C, C# ও Rust-এ `-10^9` ও `10^9` বিয়োগ/যোগ করার সময় `i32`/`int` সীমা পেরোতে পারে, তাই `long`/`i64` ব্যবহার করা নিরাপদ।",
        en: "**Integer overflow:** In C, C#, and Rust, subtracting extreme 32-bit values can overflow; widen arithmetic to 64-bit (`long`/`i64`).",
      },
    ],
    entryFn: "pairSumLookup",
    starterCode: {
      js: `function pairSumLookup(nums, target) {
  // Return sorted index pair [i, j] where nums[i] + nums[j] === target, or []
  
}`,
      csharp: `public class Solution {
    public int[] PairSumLookup(int[] nums, int target) {
        return new int[0];
    }
}`,
      c: `#include <stdlib.h>

int* pairSumLookup(const int* nums, int n, int target, int* returnSize) {
    *returnSize = 0;
    return NULL;
}`,
      rust: `pub fn pair_sum_lookup(nums: &[i32], target: i32) -> Vec<usize> {
    vec![]
}`,
    },
    testCases: [
      {
        id: "ps-1",
        inputDisplay: "nums = [2, 11, 7, 15], target = 9",
        argsJson: "[[2, 11, 7, 15], 9]",
        expectedJson: "[0, 2]",
        explanation: {
          bn: "`2 + 7 = 9`, সূচক `[0, 2]`।",
          en: "`2 + 7 = 9` at indices `[0, 2]`.",
        },
      },
      {
        id: "ps-2",
        inputDisplay: "nums = [5, 5], target = 10",
        argsJson: "[[5, 5], 10]",
        expectedJson: "[0, 1]",
        explanation: {
          bn: "ডুপ্লিকেট মান, কিন্তু ভিন্ন দুটি সূচক।",
          en: "Duplicate values at distinct indices.",
        },
      },
      {
        id: "ps-3",
        inputDisplay: "nums = [-4, 7, 4, 2], target = 0",
        argsJson: "[[-4, 7, 4, 2], 0]",
        expectedJson: "[0, 2]",
        explanation: {
          bn: "ঋণাত্মক ও ধনাত্মক সংখ্যা মিলে শূন্য তৈরি করে।",
          en: "Negative and positive values sum to zero.",
        },
      },
      {
        id: "ps-4",
        inputDisplay: "nums = [1, 2, 3], target = 9",
        argsJson: "[[1, 2, 3], 9]",
        expectedJson: "[]",
        explanation: {
          bn: "কোনো বৈধ জোড়া নেই।",
          en: "No valid pair exists.",
        },
      },
      {
        id: "ps-5",
        inputDisplay: "nums = [8], target = 8",
        argsJson: "[[8], 8]",
        expectedJson: "[]",
        explanation: {
          bn: "একটি মাত্র উপাদান দিয়ে জোড়া তৈরি হয় না।",
          en: "A single element cannot form a pair.",
        },
      },
    ],
    relatedLessonSlug: "problem-solving-big-o",
  },

  // =========================================================================
  // #2 mirror-text-check (Two Pointers)
  // =========================================================================
  {
    slug: "mirror-text-check",
    number: 2,
    patternId: "two-pointers",
    difficulty: "Easy",
    rating: 850,
    title: {
      bn: "মিরর টেক্সট চেক",
      en: "Mirror Text Check",
    },
    summary: {
      bn: "স্পেস, চিহ্ন ও বড়/ছোট হাতের অক্ষর উপেক্ষা করে স্ট্রিংটি সামনে ও পেছনে একই কি না যাচাই করো।",
      en: "Verify whether a string reads identically forward and backward while ignoring punctuation and casing.",
    },
    statement: [
      {
        bn: "একটি স্ট্রিং `s` দেওয়া আছে। শুধুমাত্র ইংরেজি বর্ণ (`a-z`, `A-Z`) ও অংক (`0-9`) বিবেচনা করো এবং অক্ষরের বড়/ছোট হাতের পার্থক্য উপেক্ষা করো।",
        en: "Given a string `s`, consider only ASCII alphanumeric characters (`a-z`, `A-Z`, `0-9`) and ignore letter case.",
      },
      {
        bn: "ফিল্টার করা অক্ষরগুলো সামনে থেকে ও পেছন থেকে পড়লে হুবহু একই হলে `true`, নইলে `false` রিটার্ন করো। কোনো অ্যালফানিউমেরিক অক্ষর না থাকলেও (যেমন খালি স্ট্রিং বা শুধু চিহ্ন) সেটি মিরর টেক্সট হিসেবে `true` হবে।",
        en: "Return `true` if the filtered characters read the same forward and backward, otherwise `false`. Strings containing zero alphanumeric characters are considered `true`.",
      },
    ],
    examples: [
      {
        input: 's = "A1b, 2! b1a"',
        output: "true",
        explanation: {
          bn: "ফিল্টার ও লোয়ারকেস করলে হয় `\"a1b2b1a\"`, যা উল্টালেও একই।",
          en: 'Filtering and lowercasing yields `"a1b2b1a"`, which is symmetric.',
        },
      },
      {
        input: 's = "node-90"',
        output: "false",
        explanation: {
          bn: "ফিল্টার করলে হয় `\"node90\"`, আর উল্টালে `\"09edon\"`।",
          en: 'Filtering gives `"node90"`, which does not match `"09edon"`.',
        },
      },
      {
        input: 's = "---:::"',
        output: "true",
        explanation: {
          bn: "কোনো বর্ণ বা অংক না থাকায় খালি ক্রমটি নিজেই মিরর।",
          en: "No alphanumeric characters remain, and the empty sequence is symmetric.",
        },
      },
    ],
    constraints: [
      "0 <= s.length <= 2 * 10^5",
      "s consists of printable ASCII characters.",
    ],
    hints: [
      {
        bn: "প্রথমে একটি সহজ সমাধান ভাবো: স্ট্রিং পরিষ্কার করে উল্টো কপির সাথে তুলনা করো। এতে `O(n)` অতিরিক্ত মেমরি লাগে।",
        en: "Start with the straightforward version: clean the string and compare against its reverse (`O(n)` extra memory).",
      },
      {
        bn: "দুটি পয়েন্টার `left = 0` এবং `right = s.length - 1` নিয়ে দুই দিক থেকে এগোও—কোনো নতুন স্ট্রিং বানানোর দরকার নেই।",
        en: "Walk `left` from the start and `right` from the end inward to avoid allocating a filtered copy.",
      },
      {
        bn: "অ্যালফানিউমেরিক নয় এমন অক্ষর দেখলে শুধু সংশ্লিষ্ট পয়েন্টারটি এগিয়ে দাও, তারপর `left < right` শর্ত বজায় রেখে তুলনা করো।",
        en: "Skip non-alphanumeric characters by advancing the pointer, guarding inner loops with `left < right`.",
      },
    ],
    breakdown: [
      {
        bn: "**কী রাখতে হবে আর কী বাদ দিতে হবে:** প্রতিটি অক্ষরের জন্য `isAlnum(ch)` ফাংশন ব্যবহার করে পরিষ্কারভাবে নির্ধারণ করো কোনগুলো তুলনায় অংশ নেবে।",
        en: "**Define valid characters clearly:** Use a small helper `isAlnum(ch)` so filtering logic stays exact and readable.",
      },
      {
        bn: "**সহজ তুলনা (Brute Force):** পরিষ্কার করা স্ট্রিং বানিয়ে উল্টে তুলনা করলে লজিক সহজে যাচাই হয়, কিন্তু `O(n)` মেমরি ব্যয় হয়।",
        en: "**Compare cleaned copies:** Building a normalized string and comparing it to its reverse works in `O(n)` time but allocates extra memory.",
      },
      {
        bn: "**ইন-প্লেস সিমেট্রি স্ক্যান (Optimal):** শুরু ও শেষ থেকে দুটি পয়েন্টার ভেতরের দিকে চালিয়ে অপ্রয়োজনীয় চিহ্ন এড়িয়ে যাও; প্রথম অমিল পাওয়ামাত্রই `false` রিটার্ন করো।",
        en: "**Exploit symmetry in-place:** Move `left` and `right` inward, skipping punctuation, and return `false` on the very first mismatch.",
      },
      {
        bn: "**এজ কেস যাচাই:** খালি স্ট্রিং, শুধু চিহ্ন, বা একক অক্ষরে `left < right` লুপ কখনো অমিল না পেয়ে `true` রিটার্ন করে।",
        en: "**Check boundaries:** Empty strings, punctuation-only text, and single characters exit the loop immediately with `true`.",
      },
    ],
    approaches: [
      {
        id: "filter-reverse",
        label: { bn: "ফিল্টার ও রিভার্স কপি", en: "Filter & Reverse Copy" },
        badge: "Brute Force",
        intuition: {
          bn: "সব অ্যালফানিউমেরিক অক্ষর লোয়ারকেস করে একটি নতুন স্ট্রিং বানাও, তারপর সেটি উল্টে মূল পরিষ্কার স্ট্রিংয়ের সাথে মেলাও।",
          en: "Collect lowercased alphanumeric characters into a fresh buffer and compare it against its reversed copy.",
        },
        steps: [
          { bn: "প্রতিটি অক্ষর যাচাই করে শুধু বর্ণ ও অংক লোয়ারকেস অবস্থায় `cleaned`-এ রাখো।", en: "Keep only lowercased alphanumeric characters in `cleaned`." },
          { bn: "`cleaned` উল্টিয়ে `reversed` তৈরি করো।", en: "Reverse `cleaned` into `reversed`." },
          { bn: "`cleaned === reversed` রিটার্ন করো।", en: "Return whether `cleaned` equals `reversed`." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "ফিল্টার, রিভার্স ও তুলনা প্রতিটিই একবার করে `O(n)` সময় নেয়।",
          en: "Filtering, reversing, and equality checking each run linearly.",
        },
        spaceExplain: {
          bn: "নতুন পরিষ্কার ও উল্টানো স্ট্রিং রাখতে `O(n)` মেমরি লাগে।",
          en: "Stores filtered and reversed copies proportional to `n`.",
        },
        pros: {
          bn: "পড়তে ও লিখতে অত্যন্ত সংক্ষিপ্ত।",
          en: "Short and effortless to read at a glance.",
        },
        cons: {
          bn: "বড় স্ট্রিংয়ে অপ্রয়োজনীয় হিপ অ্যালোকেশন ঘটায়।",
          en: "Allocates redundant buffers even when the very first and last characters mismatch.",
        },
        code: {
          js: `function isMirrorText(s) {
  let cleaned = "";
  for (const ch of s) {
    if (/[a-zA-Z0-9]/.test(ch)) {
      cleaned += ch.toLowerCase();
    }
  }
  const reversed = cleaned.split("").reverse().join("");
  return cleaned === reversed;
}`,
          csharp: `using System.Text;

public bool IsMirrorText(string s)
{
    var sb = new StringBuilder(s.Length);
    foreach (char ch in s)
    {
        if (char.IsAsciiLetterOrDigit(ch))
            sb.Append(char.ToLowerInvariant(ch));
    }
    string cleaned = sb.ToString();
    char[] rev = cleaned.ToCharArray();
    Array.Reverse(rev);
    return cleaned == new string(rev);
}`,
          c: `#include <ctype.h>
#include <stdbool.h>
#include <stdlib.h>
#include <string.h>

bool isMirrorText(const char* s) {
    size_t n = strlen(s);
    char* cleaned = (char*)malloc(n + 1);
    size_t len = 0;
    for (size_t i = 0; i < n; i++) {
        unsigned char ch = (unsigned char)s[i];
        if (isalnum(ch)) {
            cleaned[len++] = (char)tolower(ch);
        }
    }
    bool ok = true;
    for (size_t i = 0; i < len / 2; i++) {
        if (cleaned[i] != cleaned[len - 1 - i]) {
            ok = false;
            break;
        }
    }
    free(cleaned);
    return ok;
}`,
          rust: `pub fn is_mirror_text(s: &str) -> bool {
    let cleaned: Vec<u8> = s
        .bytes()
        .filter(|b| b.is_ascii_alphanumeric())
        .map(|b| b.to_ascii_lowercase())
        .collect();
    cleaned.iter().eq(cleaned.iter().rev())
}`,
        },
      },
      {
        id: "in-place-two-pointers",
        label: { bn: "ইন-প্লেস টু পয়েন্টার্স", en: "In-Place Two Pointers" },
        badge: "Optimal",
        intuition: {
          bn: "কোনো নতুন স্ট্রিং না বানিয়ে বাম ও ডান প্রান্ত থেকে দুটি পয়েন্টার চালিয়ে চিহ্ন এড়িয়ে যাও এবং অক্ষর মেলাও।",
          en: "Skip punctuation on the fly using opposing pointers and compare characters directly without extra allocations.",
        },
        steps: [
          { bn: "`left = 0` ও `right = s.length - 1` সেট করো।", en: "Set `left = 0` and `right = s.length - 1`." },
          { bn: "`left < right` এবং `s[left]` বৈধ না হলে `left++` করো।", en: "Advance `left` while `left < right` and `s[left]` is not alphanumeric." },
          { bn: "`left < right` এবং `s[right]` বৈধ না হলে `right--` করো।", en: "Move `right` left while `left < right` and `s[right]` is not alphanumeric." },
          { bn: "লোয়ারকেস মান অমিল হলে `false`; নইলে `left++`, `right--` করে চলো।", en: "If lowercased characters differ return `false`; otherwise move both pointers inward." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "প্রতিটি অক্ষর `left` বা `right` দ্বারা সর্বোচ্চ একবার স্পর্শ হয়।",
          en: "Each index is visited at most once across both pointers.",
        },
        spaceExplain: {
          bn: "মাত্র দুটি সূচক চলক ছাড়া কোনো মেমরি খরচ নেই।",
          en: "Only two pointer indices are kept in memory.",
        },
        pros: {
          bn: "শূন্য হিপ অ্যালোকেশন এবং প্রথম অমিলেই সাথে সাথে থেমে যায়।",
          en: "Zero allocations and exits immediately upon the first mismatch.",
        },
        cons: {
          bn: "নেস্টেড `while` লুপে `left < right` শর্ত দিতে ভুল করা যাবে না।",
          en: "Slightly more pointer bookkeeping requiring `left < right` guards.",
        },
        code: {
          js: `function isMirrorText(s) {
  const isAlnum = (code) =>
    (code >= 48 && code <= 57) ||
    (code >= 65 && code <= 90) ||
    (code >= 97 && code <= 122);

  let left = 0;
  let right = s.length - 1;
  while (left < right) {
    while (left < right && !isAlnum(s.charCodeAt(left))) left++;
    while (left < right && !isAlnum(s.charCodeAt(right))) right--;
    if (s[left].toLowerCase() !== s[right].toLowerCase()) {
      return false;
    }
    left++;
    right--;
  }
  return true;
}`,
          csharp: `public bool IsMirrorText(string s)
{
    int left = 0, right = s.Length - 1;
    while (left < right)
    {
        while (left < right && !char.IsAsciiLetterOrDigit(s[left])) left++;
        while (left < right && !char.IsAsciiLetterOrDigit(s[right])) right--;
        if (char.ToLowerInvariant(s[left]) != char.ToLowerInvariant(s[right]))
            return false;
        left++;
        right--;
    }
    return true;
}`,
          c: `#include <ctype.h>
#include <stdbool.h>
#include <string.h>

bool isMirrorText(const char* s) {
    int left = 0;
    int right = (int)strlen(s) - 1;
    while (left < right) {
        while (left < right && !isalnum((unsigned char)s[left])) left++;
        while (left < right && !isalnum((unsigned char)s[right])) right--;
        if (tolower((unsigned char)s[left]) != tolower((unsigned char)s[right])) {
            return false;
        }
        left++;
        right--;
    }
    return true;
}`,
          rust: `pub fn is_mirror_text(s: &str) -> bool {
    let bytes = s.as_bytes();
    let mut left = 0usize;
    let mut right = bytes.len();
    while left < right {
        while left < right && !bytes[left].is_ascii_alphanumeric() {
            left += 1;
        }
        while left < right && !bytes[right - 1].is_ascii_alphanumeric() {
            right -= 1;
        }
        if left < right {
            if bytes[left].to_ascii_lowercase() != bytes[right - 1].to_ascii_lowercase() {
                return false;
            }
            left += 1;
            right -= 1;
        }
    }
    true
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "ইন-প্লেস **Two Pointers** পদ্ধতিটি সব ক্ষেত্রেই সেরা: এটি একই `O(n)` সময়ে কাজ করলেও কোনো অতিরিক্ত মেমরি বরাদ্দ করে না।",
        en: "Always prefer **In-Place Two Pointers**: it achieves the same linear time with constant `O(1)` memory and early exit.",
      },
      rows: [
        {
          label: "Filter & Reverse Copy",
          time: "O(n)",
          space: "O(n)",
          bestWhen: { bn: "দ্রুত প্রোটোটাইপ বা ছোট টেক্সট", en: "Quick prototypes on short strings" },
          verdict: { bn: "অতিরিক্ত মেমরি ব্যয়", en: "Uses extra memory" },
        },
        {
          label: "In-Place Two Pointers",
          time: "O(n)",
          space: "O(1)",
          bestWhen: { bn: "প্রোডাকশন ও ইন্টারভিউ সমাধান", en: "Production and interview solutions" },
          verdict: { bn: "প্রস্তাবিত সেরা", en: "Recommended optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "**C-তে Signed char সমস্যা:** `isalnum`/`tolower`-এ সরাসরি `char` না পাঠিয়ে `(unsigned char)` কাস্ট করা উচিত, নইলে নেগেটিভ বাইটে অপ্রত্যাশিত আচরণ হতে পারে।",
        en: "**Signed char in C:** Always cast `char` to `(unsigned char)` before passing it to `isalnum` or `tolower` to avoid undefined behavior.",
      },
      {
        bn: "**বাউন্ডারি গার্ড বাদ পড়া:** ভেতরের চিহ্ন এড়ানোর লুপে `left < right` না থাকলে পুরো স্ট্রিং শুধু চিহ্ন হলে সূচক সীমার বাইরে চলে যাবে।",
        en: "**Missing inner guard:** Omitting `left < right` inside the skip loops causes out-of-bounds access on punctuation-only inputs.",
      },
      {
        bn: "**অংক বাদ পড়ে যাওয়া:** শুধু বর্ণ (`a-z`) ধরলে `\"12a1\"` বা `\"0P\"` ভুল উত্তর দেয়—অংক (`0-9`) অবশ্যই অন্তর্ভুক্ত রাখতে হবে।",
        en: "**Forgetting digits:** Checking only letters breaks cases like `\"0P\"` or `\"A1b2b1a\"`; digits `0-9` must count as alphanumeric.",
      },
    ],
    entryFn: "isMirrorText",
    starterCode: {
      js: `function isMirrorText(s) {
  // Ignore non-alphanumeric characters and case
  
}`,
      csharp: `public class Solution {
    public bool IsMirrorText(string s) {
        return false;
    }
}`,
      c: `#include <stdbool.h>

bool isMirrorText(const char* s) {
    return false;
}`,
      rust: `pub fn is_mirror_text(s: &str) -> bool {
    false
}`,
    },
    testCases: [
      {
        id: "mt-1",
        inputDisplay: 's = "A1b, 2! b1a"',
        argsJson: '["A1b, 2! b1a"]',
        expectedJson: "true",
        explanation: {
          bn: "পরিষ্কার রূপ `\"a1b2b1a\"` সম্পূর্ণ প্রতিসম।",
          en: 'Normalized `"a1b2b1a"` reads identically both ways.',
        },
      },
      {
        id: "mt-2",
        inputDisplay: 's = "node-90"',
        argsJson: '["node-90"]',
        expectedJson: "false",
        explanation: {
          bn: "`\"node90\"` উল্টালে একই হয় না।",
          en: '`"node90"` does not equal its reverse.',
        },
      },
      {
        id: "mt-3",
        inputDisplay: 's = "---:::"',
        argsJson: '["---:::"]',
        expectedJson: "true",
        explanation: {
          bn: "চিহ্ন বাদ দিলে খালি স্ট্রিং থাকে।",
          en: "Filtering leaves an empty sequence.",
        },
      },
      {
        id: "mt-4",
        inputDisplay: 's = ""',
        argsJson: '[""]',
        expectedJson: "true",
        explanation: {
          bn: "খালি স্ট্রিং সর্বদা মিরর।",
          en: "An empty string is trivially symmetric.",
        },
      },
      {
        id: "mt-5",
        inputDisplay: 's = "0P"',
        argsJson: '["0P"]',
        expectedJson: "false",
        explanation: {
          bn: "অংক ও অক্ষর দুটিই গণনায় ধরা হয় (`0 != p`)।",
          en: "Digits count alongside letters (`0 != p`).",
        },
      },
    ],
    relatedLessonSlug: "csharp-operators-strings-control",
  },

  // =========================================================================
  // #3 max-unique-streak (Sliding Window)
  // =========================================================================
  {
    slug: "max-unique-streak",
    number: 3,
    patternId: "sliding-window",
    difficulty: "Medium",
    rating: 1150,
    title: {
      bn: "ম্যাক্স ইউনিক স্ট্রিক",
      en: "Max Unique Streak",
    },
    summary: {
      bn: "কোনো অক্ষরের পুনরাবৃত্তি ছাড়া সবচেয়ে দীর্ঘ ধারাবাহিক সাবস্ট্রিংয়ের দৈর্ঘ্য নির্ণয় করো।",
      en: "Find the length of the longest contiguous substring containing all distinct characters.",
    },
    statement: [
      {
        bn: "একটি স্ট্রিং `s` দেওয়া আছে। এমন সবচেয়ে দীর্ঘ **কনটিগুয়াস সাবস্ট্রিং** খুঁজে বের করো যার প্রতিটি অক্ষর অনন্য (কোনো অক্ষর দুবার নেই), এবং তার দৈর্ঘ্য রিটার্ন করো।",
        en: "Given a string `s`, compute the length of its longest **contiguous substring** in which no character repeats.",
      },
      {
        bn: "সাবস্ট্রিং মানে পাশাপাশি থাকা অক্ষরগুলোর অংশ—সাবসিকোয়েন্স নয়। স্ট্রিং খালি হলে উত্তর হবে `0`। বড় ও ছোট হাতের অক্ষরকে ভিন্ন অক্ষর হিসেবে গণ্য করো।",
        en: "A substring must be contiguous (not a subsequence). An empty string yields `0`. Character comparisons are case-sensitive.",
      },
    ],
    examples: [
      {
        input: 's = "abcbdeaf"',
        output: "6",
        explanation: {
          bn: "`\"cbdeaf\"` সাবস্ট্রিংটিতে ৬টি অক্ষরের সবগুলোই ভিন্ন।",
          en: 'The substring `"cbdeaf"` holds 6 distinct characters.',
        },
      },
      {
        input: 's = "aaaa"',
        output: "1",
        explanation: {
          bn: "সব অক্ষর একই হওয়ায় সর্বোচ্চ অনন্য দৈর্ঘ্য `1`।",
          en: "Every character repeats, so the longest unique stretch has length `1`.",
        },
      },
      {
        input: 's = "dvdf"',
        output: "3",
        explanation: {
          bn: "দ্বিতীয় `d`-তে পৌঁছালে উইন্ডো শূন্য না করে প্রথম `d`-এর পর (`v`) থেকে শুরু করলে `\"vdf\"` পাওয়া যায়।",
          en: 'Advancing the left edge past the first `"d"` preserves `"vdf"` of length `3`.',
        },
      },
    ],
    constraints: [
      "0 <= s.length <= 10^5",
      "s contains ASCII characters including letters, digits, symbols, and spaces.",
    ],
    hints: [
      {
        bn: "একটি ডাইনামিক উইন্ডো `[left, right]` কল্পনা করো যেখানে সবসময় প্রতিটি অক্ষর সর্বোচ্চ একবার থাকে।",
        en: "Maintain a contiguous window `[left, right]` invariant where all characters inside are unique.",
      },
      {
        bn: "পুনরাবৃত্তি পাওয়া মাত্রই পুরো উইন্ডো খালি কোরো না—শুধু আগের কপিটি বাদ না পড়া পর্যন্ত `left` ডানে সরাও।",
        en: "Do not reset the window completely on collision; slide `left` just past the duplicate's previous occurrence.",
      },
      {
        bn: "প্রতিটি অক্ষরের সর্বশেষ সূচক ম্যাপে রাখলে `left` ধাপে ধাপে না সরিয়ে এক লাফে `Math.max(left, lastSeen + 1)`-এ নেওয়া যায়।",
        en: "Tracking each character's last seen index lets you jump `left` directly to `Math.max(left, lastSeen + 1)`.",
      },
    ],
    breakdown: [
      {
        bn: "**কেন রিসেট করলে ভুল হয়:** `\"dvdf\"` ইনপুটে দ্বিতীয় `d` দেখে `v`-কে ফেলে দিলে আসল সেরা উত্তর `\"vdf\"` হারিয়ে যাবে।",
        en: "**Why naive resets fail:** In `\"dvdf\"`, wiping the whole window at the second `d` discards the `\"v\"` needed for `\"vdf\"`.",
      },
      {
        bn: "**ব্রুট ফোর্স:** প্রতিটি শুরু সূচক `i` থেকে `Set` নিয়ে আগাও এবং পুনরাবৃত্তি হলেই থামো (`O(n²)`). ছোট স্ট্রিংয়ে সহজ কিন্তু বড় ইনপুটে ধীর।",
        en: "**Baseline scan:** Grow a `Set` from every starting position until a duplicate appears (`O(n²)`), simple yet too slow for `10^5` chars.",
      },
      {
        bn: "**স্লাইডিং উইন্ডো (Better):** `right` একবারই এগোয়, আর ডুপ্লিকেট মিললে `left` ধীরে ধীরে সরে গিয়ে আগের কপিটি মুছে দেয়—মোট `2n` ধাপ (`O(n)`). ",
        en: "**Shrinking window:** Advance `right` linearly and evict from `left` while the duplicate remains—at most `2n` total operations.",
      },
      {
        bn: "**লাস্ট-সিন জাম্প (Optimal):** `lastSeen` ম্যাপ দিয়ে `left` সরাসরি আগের কপির ঠিক পরের সূচকে নিয়ে যাও (`Math.max(left, prev + 1)` যাতে `left` কখনো পেছনে না যায়)।",
        en: "**Last-seen jump:** Store each character's latest index so `left` leaps directly past collisions using `Math.max(left, prev + 1)`.",
      },
    ],
    approaches: [
      {
        id: "brute-force-set",
        label: { bn: "প্রতি শুরু থেকে সেট স্ক্যান", en: "Start-Everywhere Set Scan" },
        badge: "Brute Force",
        intuition: {
          bn: "প্রতিটি সূচক `i` কে শুরু ধরে ডানে আগাতে থাকো এবং পুনরাবৃত্তি না হওয়া পর্যন্ত দৈর্ঘ্য মাপো।",
          en: "Try every starting index `i` and extend rightwards with a set until a duplicate stops the run.",
        },
        steps: [
          { bn: "`best = 0` ধরো এবং `i = 0..n-1` চালাও।", en: "Initialize `best = 0` and loop `i` from `0` to `n - 1`." },
          { bn: "প্রতি `i`-এর জন্য নতুন `seen` সেট বানিয়ে `j = i..n-1` ঘোরো।", en: "Create a fresh set per `i` and advance `j` rightwards." },
          { bn: "`s[j]` আগে থাকলে `break`; নইলে সেটে যোগ করে `best` আপডেট করো।", en: "Break if `s[j]` is seen; else insert and update `best`." },
        ],
        timeComplexity: "O(n^2)",
        spaceComplexity: "O(min(n, k))",
        timeExplain: {
          bn: "সব অক্ষর ভিন্ন হলে `n(n+1)/2` টি ধাপ লাগে।",
          en: "Quadratic iterations when characters rarely repeat.",
        },
        spaceExplain: {
          bn: "`k` হলো ইউনিক অক্ষর সেটের আকার (ASCII হলে সর্বোচ্চ ১২৮)।",
          en: "Bounded by the smaller of string length and alphabet size `k`.",
        },
        pros: {
          bn: "কোনো উইন্ডো বাউন্ডারি ট্র্যাক করতে হয় না।",
          en: "Zero sliding-window index edge cases.",
        },
        cons: {
          bn: "একই সাবস্ট্রিং বারবার পুনরায় স্ক্যান করে।",
          en: "Re-scans overlapping segments repeatedly.",
        },
        code: {
          js: `function maxUniqueStreak(s) {
  let best = 0;
  for (let i = 0; i < s.length; i++) {
    const seen = new Set();
    for (let j = i; j < s.length; j++) {
      if (seen.has(s[j])) break;
      seen.add(s[j]);
      if (j - i + 1 > best) best = j - i + 1;
    }
  }
  return best;
}`,
          csharp: `public int MaxUniqueStreak(string s)
{
    int best = 0;
    for (int i = 0; i < s.Length; i++)
    {
        var seen = new HashSet<char>();
        for (int j = i; j < s.Length; j++)
        {
            if (!seen.Add(s[j])) break;
            best = Math.Max(best, j - i + 1);
        }
    }
    return best;
}`,
          c: `#include <string.h>

int maxUniqueStreak(const char* s) {
    int n = (int)strlen(s);
    int best = 0;
    for (int i = 0; i < n; i++) {
        unsigned char seen[256] = {0};
        for (int j = i; j < n; j++) {
            unsigned char ch = (unsigned char)s[j];
            if (seen[ch]) break;
            seen[ch] = 1;
            if (j - i + 1 > best) best = j - i + 1;
        }
    }
    return best;
}`,
          rust: `pub fn max_unique_streak(s: &str) -> usize {
    let bytes = s.as_bytes();
    let mut best = 0usize;
    for i in 0..bytes.len() {
        let mut seen = [false; 256];
        for j in i..bytes.len() {
            let b = bytes[j] as usize;
            if seen[b] {
                break;
            }
            seen[b] = true;
            best = best.max(j - i + 1);
        }
    }
    best
}`,
        },
      },
      {
        id: "window-set",
        label: { bn: "স্লাইডিং উইন্ডো (সেট দিয়ে)", en: "Sliding Window with Set" },
        badge: "Better",
        intuition: {
          bn: "একটি উইন্ডো `[left, right]` বজায় রাখো; `s[right]` আগেই থাকলে সেটি বের না হওয়া পর্যন্ত `left` থেকে অক্ষর মুছে ডানে সরাও।",
          en: "Keep active window characters in a set; shrink `left` step by step until any duplicate disappears.",
        },
        steps: [
          { bn: "`left = 0`, `best = 0` এবং খালি সেট `window` নাও।", en: "Initialize `left = 0`, `best = 0`, and an empty set `window`." },
          { bn: "`right = 0..n-1` লুপে যতক্ষণ `window.has(s[right])`, ততক্ষণ `window.delete(s[left++])`।", en: "While `s[right]` is in `window`, remove `s[left]` and increment `left`." },
          { bn: "`s[right]` যোগ করে `best = Math.max(best, right - left + 1)` আপডেট করো।", en: "Insert `s[right]` and update `best` with `right - left + 1`." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(min(n, k))",
        timeExplain: {
          bn: "`left` ও `right` প্রতিটিই পুরো স্ট্রিংয়ে সর্বোচ্চ একবার করে এগোয় (`<= 2n` ধাপ)।",
          en: "Both pointers move monotonically right, giving at most `2n` set updates.",
        },
        spaceExplain: {
          bn: "উইন্ডোর ভেতর থাকা অনন্য অক্ষরের সমান জায়গা নেয়।",
          en: "Stores only characters currently inside the active window.",
        },
        pros: {
          bn: "সহজে বোঝা যায় এবং সরাসরি উইন্ডো ইনভ্যারিয়েন্ট ফুটিয়ে তোলে।",
          en: "Super intuitive expression of the sliding-window invariant.",
        },
        cons: {
          bn: "ডুপ্লিকেট বাদ দিতে `left` এক ঘর এক ঘর করে সরতে হয়।",
          en: "Evicts characters one by one instead of leaping past the duplicate.",
        },
        code: {
          js: `function maxUniqueStreak(s) {
  const window = new Set();
  let left = 0;
  let best = 0;
  for (let right = 0; right < s.length; right++) {
    while (window.has(s[right])) {
      window.delete(s[left]);
      left++;
    }
    window.add(s[right]);
    const len = right - left + 1;
    if (len > best) best = len;
  }
  return best;
}`,
          csharp: `public int MaxUniqueStreak(string s)
{
    var window = new HashSet<char>();
    int left = 0, best = 0;
    for (int right = 0; right < s.Length; right++)
    {
        while (window.Contains(s[right]))
        {
            window.Remove(s[left]);
            left++;
        }
        window.Add(s[right]);
        best = Math.Max(best, right - left + 1);
    }
    return best;
}`,
          c: `#include <string.h>

int maxUniqueStreak(const char* s) {
    unsigned char inWin[256] = {0};
    int left = 0, best = 0;
    for (int right = 0; s[right] != '\0'; right++) {
        unsigned char ch = (unsigned char)s[right];
        while (inWin[ch]) {
            inWin[(unsigned char)s[left]] = 0;
            left++;
        }
        inWin[ch] = 1;
        if (right - left + 1 > best) best = right - left + 1;
    }
    return best;
}`,
          rust: `pub fn max_unique_streak(s: &str) -> usize {
    let bytes = s.as_bytes();
    let mut in_win = [false; 256];
    let (mut left, mut best) = (0usize, 0usize);
    for right in 0..bytes.len() {
        let b = bytes[right] as usize;
        while in_win[b] {
            in_win[bytes[left] as usize] = false;
            left += 1;
        }
        in_win[b] = true;
        best = best.max(right - left + 1);
    }
    best
}`,
        },
      },
      {
        id: "last-seen-jump",
        label: { bn: "লাস্ট-সিন জাম্প ম্যাপ", en: "Last-Seen Index Jump" },
        badge: "Optimal",
        intuition: {
          bn: "প্রতিটি অক্ষর শেষ কোথায় দেখা গেছে তা মনে রাখো; বর্তমান উইন্ডোর ভেতর পুনরাবৃত্তি হলে `left` এক লাফে আগের সূচকের পরের ঘরে চলে যাবে।",
          en: "Record each character's last seen index so `left` jumps straight past any duplicate inside the current window.",
        },
        steps: [
          { bn: "`lastSeen` ম্যাপ (বা ASCII অ্যারে), `left = 0`, `best = 0` নাও।", en: "Create a `lastSeen` map (or 256-slot table), `left = 0`, and `best = 0`." },
          { bn: "`right = 0..n-1` লুপে `ch = s[right]` দেখো।", en: "Inspect `ch = s[right]` across the string." },
          { bn: "যদি `lastSeen[ch] >= left`, তাহলে `left = lastSeen[ch] + 1`।", en: "If `lastSeen` contains `ch` at index `>= left`, set `left = prev + 1`." },
          { bn: "`lastSeen[ch] = right` আপডেট করো এবং `best = Math.max(best, right - left + 1)`।", en: "Store `lastSeen[ch] = right` and update `best`." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(min(n, k))",
        timeExplain: {
          bn: "সঠিক এক পাস: প্রতিটি অক্ষরে কেবল একবার লুকআপ ও আপডেট।",
          en: "Strict single pass with one lookup and update per character.",
        },
        spaceExplain: {
          bn: "ম্যাপে সর্বোচ্চ ইউনিক অক্ষরের সমান এন্ট্রি থাকে।",
          en: "Holds at most one entry per distinct character.",
        },
        pros: {
          bn: "সত্যিকারের সিঙ্গেল পাস—কোনো ভেতরের `while` লুপ নেই।",
          en: "True single-pass traversal with no inner shrinking loop.",
        },
        cons: {
          bn: "`lastSeen[ch] >= left` শর্তটি ভুলে গেলে `left` ভুল করে পেছনে সরে যেতে পারে।",
          en: "Forgetting the `>= left` check accidentally moves `left` backward.",
        },
        code: {
          js: `function maxUniqueStreak(s) {
  const lastSeen = new Map();
  let left = 0;
  let best = 0;
  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    if (lastSeen.has(ch) && lastSeen.get(ch) >= left) {
      left = lastSeen.get(ch) + 1;
    }
    lastSeen.set(ch, right);
    const len = right - left + 1;
    if (len > best) best = len;
  }
  return best;
}`,
          csharp: `public int MaxUniqueStreak(string s)
{
    var lastSeen = new Dictionary<char, int>();
    int left = 0, best = 0;
    for (int right = 0; right < s.Length; right++)
    {
        char ch = s[right];
        if (lastSeen.TryGetValue(ch, out int prev) && prev >= left)
            left = prev + 1;
        lastSeen[ch] = right;
        best = Math.Max(best, right - left + 1);
    }
    return best;
}`,
          c: `#include <string.h>

int maxUniqueStreak(const char* s) {
    int lastSeen[256];
    for (int i = 0; i < 256; i++) lastSeen[i] = -1;

    int left = 0, best = 0;
    for (int right = 0; s[right] != '\0'; right++) {
        unsigned char ch = (unsigned char)s[right];
        if (lastSeen[ch] >= left) {
            left = lastSeen[ch] + 1;
        }
        lastSeen[ch] = right;
        if (right - left + 1 > best) best = right - left + 1;
    }
    return best;
}`,
          rust: `pub fn max_unique_streak(s: &str) -> usize {
    let bytes = s.as_bytes();
    let mut last_seen = [None::<usize>; 256];
    let (mut left, mut best) = (0usize, 0usize);
    for (right, &b) in bytes.iter().enumerate() {
        let idx = b as usize;
        if let Some(prev) = last_seen[idx] {
            if prev >= left {
                left = prev + 1;
            }
        }
        last_seen[idx] = Some(right);
        best = best.max(right - left + 1);
    }
    best
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "**Last-Seen Index Jump** সত্যিকারের এক পাসে কাজ করে এবং বড় স্ট্রিংয়ে সবচেয়ে কম অপারেশন নেয়। ASCII স্ট্রিংয়ে C/Rust-এ ২৫৬-সাইজের অ্যারে ব্যবহার করলে হ্যাশ ম্যাপের ওভারহেডও থাকে না।",
        en: "Use **Last-Seen Index Jump** for strict single-pass performance. With bounded ASCII input, a 256-entry lookup table eliminates hash-map overhead completely.",
      },
      rows: [
        {
          label: "Start-Everywhere Set Scan",
          time: "O(n^2)",
          space: "O(min(n, k))",
          bestWhen: { bn: "শুধু ধারণা বোঝার জন্য", en: "Understanding the problem" },
          verdict: { bn: "বড় ইনপুটে ধীর", en: "Too slow at scale" },
        },
        {
          label: "Sliding Window with Set",
          time: "O(n)",
          space: "O(min(n, k))",
          bestWhen: { bn: "পরিষ্কার ইনভ্যারিয়েন্ট দরকার হলে", en: "Teaching window invariants" },
          verdict: { bn: "ভালো বিকল্প", en: "Solid option" },
        },
        {
          label: "Last-Seen Index Jump",
          time: "O(n)",
          space: "O(min(n, k))",
          bestWhen: { bn: "সর্বোচ্চ গতির সিঙ্গেল পাস", en: "Peak single-pass speed" },
          verdict: { bn: "প্রস্তাবিত সেরা", en: "Recommended optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "**`left` পেছনে চলে যাওয়া:** `\"abba\"` ইনপুটে দ্বিতীয় `a` দেখলে আগের `a` ছিল সূচক `0`-তে, কিন্তু `left` তখন `2`-এ। তাই `prev >= left` চেক না করলে `left` ভুল করে `1`-এ নেমে যাবে।",
        en: "**Moving `left` backward:** On `\"abba\"`, seeing the final `'a'` must not drag `left` back from `2` to `1`—always guard with `prev >= left`.",
      },
      {
        bn: "**সাবস্ট্রিং ও সাবসিকোয়েন্স গুলিয়ে ফেলা:** মাঝের অক্ষর বাদ দিয়ে দূরবর্তী অক্ষর নেওয়া যাবে না।",
        en: "**Substring vs subsequence:** Characters must remain strictly contiguous.",
      },
      {
        bn: "**`best` আপডেটের ক্রম:** `left` সরানোর পর `right - left + 1` হিসাব করো—আগে করলে ভুলভাবে ডুপ্লিকেটসহ দৈর্ঘ্য গণনা হয়ে যাবে।",
        en: "**Updating `best` too early:** Always compute `right - left + 1` after adjusting `left`.",
      },
    ],
    entryFn: "maxUniqueStreak",
    starterCode: {
      js: `function maxUniqueStreak(s) {
  // Return length of the longest substring with all unique characters
  
}`,
      csharp: `public class Solution {
    public int MaxUniqueStreak(string s) {
        return 0;
    }
}`,
      c: `int maxUniqueStreak(const char* s) {
    return 0;
}`,
      rust: `pub fn max_unique_streak(s: &str) -> usize {
    0
}`,
    },
    testCases: [
      {
        id: "us-1",
        inputDisplay: 's = "abcbdeaf"',
        argsJson: '["abcbdeaf"]',
        expectedJson: "6",
        explanation: {
          bn: "`\"cbdeaf\"` সাবস্ট্রিংয়ের দৈর্ঘ্য ৬।",
          en: 'Longest unique substring is `"cbdeaf"` (length 6).',
        },
      },
      {
        id: "us-2",
        inputDisplay: 's = "aaaa"',
        argsJson: '["aaaa"]',
        expectedJson: "1",
        explanation: {
          bn: "সব অক্ষর পুনরাবৃত্ত, তাই সর্বোচ্চ দৈর্ঘ্য ১।",
          en: "All characters identical -> length 1.",
        },
      },
      {
        id: "us-3",
        inputDisplay: 's = "dvdf"',
        argsJson: '["dvdf"]',
        expectedJson: "3",
        explanation: {
          bn: "`\"vdf\"` সাবস্ট্রিংয়ের দৈর্ঘ্য ৩।",
          en: 'Longest unique substring is `"vdf"` (length 3).',
        },
      },
      {
        id: "us-4",
        inputDisplay: 's = "abba"',
        argsJson: '["abba"]',
        expectedJson: "2",
        explanation: {
          bn: "`left` কখনো পেছনে না গেলে সঠিক উত্তর ২ (`\"ab\"` বা `\"ba\"`)।",
          en: "Tests that `left` never regresses backward.",
        },
      },
      {
        id: "us-5",
        inputDisplay: 's = ""',
        argsJson: '[""]',
        expectedJson: "0",
        explanation: {
          bn: "খালি স্ট্রিংয়ে কোনো সাবস্ট্রিং নেই।",
          en: "Empty string returns 0.",
        },
      },
    ],
    relatedLessonSlug: "problem-solving-big-o",
  },

  // =========================================================================
  // #4 balanced-packet-brackets (Stack)
  // =========================================================================
  {
    slug: "balanced-packet-brackets",
    number: 4,
    patternId: "stack",
    difficulty: "Easy",
    rating: 900,
    title: {
      bn: "ব্যালেন্সড প্যাকেট ব্র্যাকেটস",
      en: "Balanced Packet Brackets",
    },
    summary: {
      bn: "শুধু `()`, `[]`, `{}` চিহ্নযুক্ত একটি স্ট্রিংয়ের সব ব্র্যাকেট সঠিক ক্রম ও জোড়ায় বন্ধ হয়েছে কি না যাচাই করো।",
      en: "Verify whether every opening bracket in a `()[]{}` string closes in strict matching LIFO order.",
    },
    statement: [
      {
        bn: "একটি স্ট্রিং `s` দেওয়া আছে যার মধ্যে কেবল `(`, `)`, `[`, `]`, `{`, `}` চিহ্ন থাকতে পারে।",
        en: "Given a string `s` composed solely of the characters `(`, `)`, `[`, `]`, `{`, and `}`.",
      },
      {
        bn: "স্ট্রিংটি বৈধ হবে যদি: প্রতিটি খোলা ব্র্যাকেট একই ধরনের বন্ধ ব্র্যাকেট দিয়ে বন্ধ হয়, সব ব্র্যাকেট সঠিক নেস্টেড ক্রমে বন্ধ হয়, এবং শেষে কোনো খোলা ব্র্যাকেট বাকি না থাকে। বৈধ হলে `true`, নইলে `false` রিটার্ন করো।",
        en: "Return `true` if every opener is closed by the matching bracket type in proper nested order with zero unclosed brackets left over; otherwise return `false`.",
      },
    ],
    examples: [
      {
        input: 's = "{[()]()}"',
        output: "true",
        explanation: {
          bn: "প্রতিটি খোলা ব্র্যাকেট ঠিক তার বিপরীত ক্রমে সঠিক ধরনে বন্ধ হয়েছে।",
          en: "Each bracket closes cleanly in exact reverse opening order.",
        },
      },
      {
        input: 's = "([)]"',
        output: "false",
        explanation: {
          bn: "সবার শেষে খোলা `[` বন্ধ হওয়ার আগেই `)` চলে এসেছে।",
          en: "`)` arrives while `[` is still awaiting closure.",
        },
      },
      {
        input: 's = "(()"',
        output: "false",
        explanation: {
          bn: "শেষ পর্যন্ত একটি `(` খোলাই থেকে যায়।",
          en: "One opening `(` remains unclosed at the end.",
        },
      },
    ],
    constraints: [
      "0 <= s.length <= 10^5",
      "s consists only of characters in \"()[]{}\".",
    ],
    hints: [
      {
        bn: "সবশেষে যে ব্র্যাকেটটি খোলা হয়েছে, সবার আগে সেটিই বন্ধ হতে হবে—এই আচরণ কোন ডেটা স্ট্রাকচারের সাথে মিলে?",
        en: "The most recently opened bracket must close first—which data structure enforces LIFO order?",
      },
      {
        bn: "বিজোড় দৈর্ঘ্যের কোনো স্ট্রিং কখনোই ব্যালেন্সড হতে পারে না—শুরুতেই তা দ্রুত ফিরিয়ে দেওয়া যায়।",
        en: "An odd-length string can never pair every bracket completely, allowing an immediate `false` return.",
      },
      {
        bn: "লুপ শেষে স্ট্যাক খালি (`stack.length === 0`) আছে কি না তা যাচাই করতে ভুলো না!",
        en: "Don't forget to verify that the stack is empty once the scan finishes.",
      },
    ],
    breakdown: [
      {
        bn: "**নেস্টিংয়ের নিয়ম বোঝো:** কেবল প্রতিটি ব্র্যাকেটের সংখ্যা গুনলেই হবে না; `\"([)]\"` স্ট্রিংয়ে সংখ্যা সমান হলেও ক্রম ভুল।",
        en: "**Order matters, not just counts:** Simple counters miss interleaved bugs like `\"([)]\"`.",
      },
      {
        bn: "**বারবার জোড়া মুছে ফেলা (Brute Force):** স্ট্রিং থেকে `\"()\"`, `\"[]\"`, `\"{}\"` মুছতে থাকো যতক্ষণ পরিবর্তন হয়। শেষে খালি হলে বৈধ—কিন্তু এটি `O(n²)`।",
        en: "**Repeated pair deletion:** Stripping `\"()\"`, `\"[]\"`, and `\"{}\"` until no changes remain works conceptually but degrades to `O(n²)`.",
      },
      {
        bn: "**LIFO স্ট্যাক ট্র্যাকিং (Optimal):** খোলা ব্র্যাকেট স্ট্যাকে পুশ করো (অথবা প্রত্যাশিত ক্লোজিং ব্র্যাকেট পুশ করো)। ক্লোজিং ব্র্যাকেট এলে স্ট্যাকের টপের সাথে মিলাও।",
        en: "**Track open brackets on a stack:** Push openers (or their expected closers); on every closer, pop and confirm an exact match.",
      },
      {
        bn: "**দুটি ব্যর্থতার শর্ত:** ক্লোজিং এলে স্ট্যাক খালি বা অমিল হলে `false`; আর লুপ শেষে স্ট্যাক খালি না থাকলে `false`।",
        en: "**Two failure exits:** Fail immediately if the stack is empty or mismatched on a closer, and fail at the end if anything remains unclosed.",
      },
    ],
    approaches: [
      {
        id: "repeated-replace",
        label: { bn: "বারবার জোড়া অপসারণ", en: "Repeated Pair Removal" },
        badge: "Brute Force",
        intuition: {
          bn: "যেকোনো বৈধ ব্র্যাকেট স্ট্রিংয়ে অন্তত একটি সংলগ্ন `()`, `[]` বা `{}` জোড়া থাকে; সেগুলো বারবার মুছে ফেলো।",
          en: "Every valid sequence contains at least one adjacent matched pair; strip them repeatedly until nothing shrinks.",
        },
        steps: [
          { bn: "`s` পরিবর্তন হওয়া পর্যন্ত লুপ চালাও।", en: "Loop while string length shrinks." },
          { bn: "`\"()\"`, `\"[]\"`, এবং `\"{}\"` সবগুলো খালি স্ট্রিং দিয়ে প্রতিস্থাপন করো।", en: "Remove all occurrences of `\"()\"`, `\"[]\"`, and `\"{}\"`." },
          { bn: "লুপ থামলে `s.length === 0` রিটার্ন করো।", en: "Return whether the resulting string is empty." },
        ],
        timeComplexity: "O(n^2)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "গভীর নেস্টিংয়ে (`(((...)))`) প্রতি পাসে কেবল ২টি অক্ষর কমে, তাই `O(n²)`।",
          en: "Deeply nested inputs peel only one pair per pass, taking quadratic time.",
        },
        spaceExplain: {
          bn: "প্রতিটি প্রতিস্থাপনে নতুন স্ট্রিং কপি তৈরি হয়।",
          en: "Rebuilds strings repeatedly across passes.",
        },
        pros: {
          bn: "গাণিতিক ধারণাটি খুবই সহজ।",
          en: "Very intuitive reduction idea.",
        },
        cons: {
          bn: "বড় নেস্টেড ইনপুটে অত্যন্ত ধীর ও মেমরি-ভারী।",
          en: "Slow and allocation-heavy on deeply nested strings.",
        },
        code: {
          js: `function isBalancedBrackets(s) {
  let curr = s;
  let prevLen;
  do {
    prevLen = curr.length;
    curr = curr.replaceAll("()", "").replaceAll("[]", "").replaceAll("{}", "");
  } while (curr.length !== prevLen);
  return curr.length === 0;
}`,
          csharp: `public bool IsBalancedBrackets(string s)
{
    string curr = s;
    int prevLen;
    do
    {
        prevLen = curr.Length;
        curr = curr.Replace("()", "").Replace("[]", "").Replace("{}", "");
    } while (curr.Length != prevLen);
    return curr.Length == 0;
}`,
          c: `#include <stdbool.h>
#include <stdlib.h>
#include <string.h>

bool isBalancedBrackets(const char* s) {
    size_t n = strlen(s);
    char* buf = (char*)malloc(n + 1);
    memcpy(buf, s, n + 1);
    bool changed = true;
    while (changed) {
        changed = false;
        size_t write = 0;
        for (size_t read = 0; read < n; read++) {
            if (write > 0 && (
                (buf[write - 1] == '(' && buf[read] == ')') ||
                (buf[write - 1] == '[' && buf[read] == ']') ||
                (buf[write - 1] == '{' && buf[read] == '}'))) {
                write--;
                changed = true;
            } else {
                buf[write++] = buf[read];
            }
        }
        n = write;
    }
    free(buf);
    return n == 0;
}`,
          rust: `pub fn is_balanced_brackets(s: &str) -> bool {
    let mut curr = s.to_string();
    loop {
        let next = curr.replace("()", "").replace("[]", "").replace("{}", "");
        if next.len() == curr.len() {
            return next.is_empty();
        }
        curr = next;
    }
}`,
        },
      },
      {
        id: "lifo-stack",
        label: { bn: "LIFO স্ট্যাক ম্যাচিং", en: "LIFO Stack Matching" },
        badge: "Optimal",
        intuition: {
          bn: "প্রতিটি খোলা ব্র্যাকেট দেখলে তার প্রত্যাশিত ক্লোজিং ব্র্যাকেট স্ট্যাকে রাখো; ক্লোজিং ব্র্যাকেট এলে টপ পপ করে মিলিয়ে নাও।",
          en: "Push the expected closing bracket whenever an opener arrives; on any closer, pop and assert equality.",
        },
        steps: [
          { bn: "দৈর্ঘ্য বিজোড় হলে সাথে সাথে `false` রিটার্ন করো।", en: "If `s.length` is odd, return `false` immediately." },
          { bn: "খালি স্ট্যাক `expected` নাও।", en: "Create an empty stack `expected`." },
          { bn: "`(`, `[`, `{` হলে যথাক্রমে `)`, `]`, `}` পুশ করো।", en: "Push `)`, `]`, or `}` for `(`, `[`, or `{`." },
          { bn: "ক্লোজিং অক্ষর এলে স্ট্যাক পপ করে না মিললে `false`; শেষে স্ট্যাক খালি হলে `true`।", en: "On a closer, pop and fail on mismatch; return `expected.length === 0` at the end." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "প্রতিটি অক্ষর সর্বোচ্চ একবার পুশ ও একবার পপ হয়।",
          en: "Every character is pushed and popped at most once.",
        },
        spaceExplain: {
          bn: "সব অক্ষর খোলা ব্র্যাকেট হলে স্ট্যাকে `n` টি উপাদান জমা হতে পারে।",
          en: "Worst-case stack depth equals `n` when all characters are openers.",
        },
        pros: {
          bn: "এক পাসে সর্বোচ্চ গতি, সংক্ষিপ্ত এবং বাগ-মুক্ত কোড।",
          en: "Optimal single-pass runtime with clean, predictable logic.",
        },
        cons: {
          bn: "সর্বোচ্চ `O(n)` স্ট্যাক মেমরি লাগে।",
          en: "Needs linear stack storage for deeply nested brackets.",
        },
        code: {
          js: `function isBalancedBrackets(s) {
  if (s.length % 2 === 1) return false;
  const expected = [];
  for (const ch of s) {
    if (ch === "(") expected.push(")");
    else if (ch === "[") expected.push("]");
    else if (ch === "{") expected.push("}");
    else if (expected.pop() !== ch) return false;
  }
  return expected.length === 0;
}`,
          csharp: `public bool IsBalancedBrackets(string s)
{
    if (s.Length % 2 == 1) return false;
    var expected = new Stack<char>(s.Length / 2);
    foreach (char ch in s)
    {
        if (ch == '(') expected.Push(')');
        else if (ch == '[') expected.Push(']');
        else if (ch == '{') expected.Push('}');
        else if (expected.Count == 0 || expected.Pop() != ch) return false;
    }
    return expected.Count == 0;
}`,
          c: `#include <stdbool.h>
#include <stdlib.h>
#include <string.h>

bool isBalancedBrackets(const char* s) {
    size_t n = strlen(s);
    if (n % 2 == 1) return false;
    char* stack = (char*)malloc(n);
    size_t top = 0;

    for (size_t i = 0; i < n; i++) {
        char ch = s[i];
        if (ch == '(') stack[top++] = ')';
        else if (ch == '[') stack[top++] = ']';
        else if (ch == '{') stack[top++] = '}';
        else if (top == 0 || stack[--top] != ch) {
            free(stack);
            return false;
        }
    }
    free(stack);
    return top == 0;
}`,
          rust: `pub fn is_balanced_brackets(s: &str) -> bool {
    if s.len() % 2 == 1 {
        return false;
    }
    let mut expected = Vec::with_capacity(s.len() / 2);
    for b in s.bytes() {
        match b {
            b'(' => expected.push(b')'),
            b'[' => expected.push(b']'),
            b'{' => expected.push(b'}'),
            _ => {
                if expected.pop() != Some(b) {
                    return false;
                }
            }
        }
    }
    expected.is_empty()
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "**LIFO Stack Matching** এই সমস্যার প্রমিত ও সেরা সমাধান। প্রত্যাশিত ক্লোজিং ব্র্যাকেট স্ট্যাকে পুশ করলে আলাদা হ্যাশ ম্যাপও লাগে না।",
        en: "**LIFO Stack Matching** is the textbook optimal solution. Pushing the expected closer removes any need for a separate bracket-mapping table.",
      },
      rows: [
        {
          label: "Repeated Pair Removal",
          time: "O(n^2)",
          space: "O(n)",
          bestWhen: { bn: "শুধু ধারণা স্পষ্ট করার জন্য", en: "Conceptual demonstration only" },
          verdict: { bn: "বড় ইনপুটে ধীর", en: "Too slow for large input" },
        },
        {
          label: "LIFO Stack Matching",
          time: "O(n)",
          space: "O(n)",
          bestWhen: { bn: "সব প্রোডাকশন পার্সার ও ইন্টারভিউ", en: "All parsers and interviews" },
          verdict: { bn: "প্রস্তাবিত সেরা", en: "Recommended optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "**খালি স্ট্যাকে পপ করা:** `\")(\"` ইনপুটে শুরুতেই `)` এলে স্ট্যাক খালি থাকে; JS-এ `undefined !== ')'` নিরাপদ হলেও C/C#-এ খালি চেক না করলে ক্র্যাশ করবে।",
        en: "**Popping an empty stack:** Inputs like `\")(\"` hit a closer with an empty stack—always verify emptiness before popping in C/C#.",
      },
      {
        bn: "**শেষে স্ট্যাক খালি চেক না করা:** `\"((()\"` বা `\"(((\"` কখনো অমিল না পেলেও শেষে খোলা ব্র্যাকেট থেকে যাওয়ায় উত্তর `false` হবে।",
        en: "**Forgetting final emptiness check:** Strings like `\"((\"` never trigger a mismatch yet remain invalid.",
      },
      {
        bn: "**কেবল কাউন্টার ব্যবহার:** শুধু `open - close` গুনলে `\"([)]\"` ভুলভাবে `true` হয়ে যাবে।",
        en: "**Using simple counters:** Tracking only depth counts misclassifies interleaved brackets like `\"([)]\"`.",
      },
    ],
    entryFn: "isBalancedBrackets",
    starterCode: {
      js: `function isBalancedBrackets(s) {
  // Return true if all ()[]{} brackets close in valid LIFO order
  
}`,
      csharp: `public class Solution {
    public bool IsBalancedBrackets(string s) {
        return false;
    }
}`,
      c: `#include <stdbool.h>

bool isBalancedBrackets(const char* s) {
    return false;
}`,
      rust: `pub fn is_balanced_brackets(s: &str) -> bool {
    false
}`,
    },
    testCases: [
      {
        id: "bb-1",
        inputDisplay: 's = "{[()]()}"',
        argsJson: '["{[()]()}"]',
        expectedJson: "true",
        explanation: {
          bn: "সকল ব্র্যাকেট সঠিক নেস্টেড ক্রমে বন্ধ হয়েছে।",
          en: "All brackets match cleanly in nested order.",
        },
      },
      {
        id: "bb-2",
        inputDisplay: 's = "([)]"',
        argsJson: '["([)]"]',
        expectedJson: "false",
        explanation: {
          bn: "ক্রস-নেস্টিং অবৈধ।",
          en: "Interleaved bracket types are invalid.",
        },
      },
      {
        id: "bb-3",
        inputDisplay: 's = ")]"',
        argsJson: '[")]"]',
        expectedJson: "false",
        explanation: {
          bn: "শুরুতেই ক্লোজিং ব্র্যাকেট এসেছে।",
          en: "Closes when nothing is open.",
        },
      },
      {
        id: "bb-4",
        inputDisplay: 's = "(()"',
        argsJson: '["(()"]',
        expectedJson: "false",
        explanation: {
          bn: "একটি খোলা ব্র্যাকেট বন্ধ হয়নি।",
          en: "One opening bracket left unclosed.",
        },
      },
      {
        id: "bb-5",
        inputDisplay: 's = ""',
        argsJson: '[""]',
        expectedJson: "true",
        explanation: {
          bn: "খালি স্ট্রিং বৈধভাবে ব্যালেন্সড।",
          en: "Empty string is vacuously balanced.",
        },
      },
    ],
    relatedLessonSlug: "stack-vs-heap",
  },

  // =========================================================================
  // #5 sorted-log-search (Binary Search)
  // =========================================================================
  {
    slug: "sorted-log-search",
    number: 5,
    patternId: "binary-search",
    difficulty: "Easy",
    rating: 950,
    title: {
      bn: "সর্টেড লগ সার্চ",
      en: "Sorted Log Search",
    },
    summary: {
      bn: "সর্টেড লেটেন্সি অ্যারে থেকে `threshold`-এর সমান বা তার চেয়ে বড় **প্রথম** সূচকটি `O(log n)` সময়ে খুঁজে বের করো।",
      en: "Locate the earliest index in a sorted latency array whose value is at least `threshold` in `O(log n)` time.",
    },
    statement: [
      {
        bn: "ছোট থেকে বড় ক্রমে সাজানো (non-decreasing) একটি পূর্ণসংখ্যার অ্যারে `latencies` এবং একটি লক্ষ্য মান `threshold` দেওয়া আছে।",
        en: "Given a non-decreasing sorted integer array `latencies` and an integer `threshold`.",
      },
      {
        bn: "এমন **সবচেয়ে ছোট সূচক** `i` রিটার্ন করো যেন `latencies[i] >= threshold` হয়। অ্যারেতে ডুপ্লিকেট মান থাকলে প্রথম উপস্থিতির সূচকটিই দিতে হবে। এমন কোনো উপাদান না থাকলে `-1` রিটার্ন করো।",
        en: "Return the **smallest index** `i` such that `latencies[i] >= threshold` (lower bound). If duplicates exist, return the earliest matching index. Return `-1` if every element is strictly below `threshold`.",
      },
    ],
    examples: [
      {
        input: "latencies = [10, 20, 20, 20, 35], threshold = 20",
        output: "1",
        explanation: {
          bn: "`20` মানটি সূচক `1`, `2`, `3`-এ আছে; সবচেয়ে ছোট সূচক হলো `1`।",
          en: "`20` appears at indices `1`, `2`, and `3`; the earliest index is `1`.",
        },
      },
      {
        input: "latencies = [4, 11, 19, 27], threshold = 15",
        output: "2",
        explanation: {
          bn: "`15` না থাকলেও প্রথম `>= 15` মানটি `19` (সূচক `2`)।",
          en: "`15` is absent, so the first element `>= 15` is `19` at index `2`.",
        },
      },
      {
        input: "latencies = [5, 8, 12], threshold = 50",
        output: "-1",
        explanation: {
          bn: "কোনো মানই `50`-এর সমান বা বড় নয়।",
          en: "No element meets or exceeds `50`.",
        },
      },
    ],
    constraints: [
      "0 <= latencies.length <= 2 * 10^5",
      "-10^9 <= latencies[i], threshold <= 10^9",
      "latencies is sorted in non-decreasing order.",
    ],
    hints: [
      {
        bn: "কোনো সাধারণ মান খুঁজে থেমে গেলে হবে না—`latencies[mid] >= threshold` হলেও বামে আরও আগের ম্যাচ থাকতে পারে।",
        en: "Do not return immediately upon finding a match—an earlier index to the left may also satisfy `>= threshold`.",
      },
      {
        bn: "মনোটোনিক প্রেডিকেট ভাবো: `F, F, F, T, T, T`—তোমার লক্ষ্য হলো প্রথম `T`-এর সূচক বের করা।",
        en: "Think of the boolean mask `F, F, F, T, T, T`—your task is finding the very first `T`.",
      },
      {
        bn: "হাফ-ওপেন রেঞ্জ `[left, right)` ধরে `left = 0, right = n` নাও; শেষে `left < n ? left : -1` রিটার্ন করো।",
        en: "Use the half-open interval `[left, right)` starting at `[0, n)` and return `left < n ? left : -1`.",
      },
    ],
    breakdown: [
      {
        bn: "**লিনিয়ার স্ক্যান (Brute Force):** বাম থেকে প্রথম যে মান `>= threshold` পাবে সেটিই রিটার্ন করো (`O(n)`). সহজ, তবে সর্টেড ডেটার সুবিধা কাজে লাগায় না।",
        en: "**Linear baseline:** Return the first index meeting `>= threshold` (`O(n)`). Correct, yet ignores sorted order.",
      },
      {
        bn: "**মনোটোনিক শর্ত চেনো:** অ্যারে সর্টেড হওয়ায় কোনো সূচকে `latencies[mid] >= threshold` সত্য হলে তার ডানের সব সূচকেই তা সত্য থাকবে।",
        en: "**Spot monotonicity:** Once `latencies[mid] >= threshold` becomes true, every index to its right is also true.",
      },
      {
        bn: "**লোয়ার-বাউন্ড বাইনারি সার্চ (Optimal):** `latencies[mid] >= threshold` হলে `right = mid` (সম্ভাব্য উত্তরটি ধরে রেখে বামে খোঁজো); নইলে `left = mid + 1`।",
        en: "**Lower-bound binary search:** When `latencies[mid] >= threshold`, shrink `right = mid` keeping `mid` as a candidate; otherwise advance `left = mid + 1`.",
      },
      {
        bn: "**ওভারফ্লো-মুক্ত মিডপয়েন্ট:** সবসময় `left + Math.floor((right - left) / 2)` ব্যবহার করো যাতে বড় সূচকে যোগফল ওভারফ্লো না করে।",
        en: "**Overflow-safe midpoint:** Compute `left + (right - left) / 2` to prevent integer overflow on large bounds.",
      },
    ],
    approaches: [
      {
        id: "linear-scan",
        label: { bn: "লিনিয়ার স্ক্যান", en: "Linear Scan" },
        badge: "Brute Force",
        intuition: {
          bn: "বাম থেকে ডানে প্রতিটি উপাদান পরীক্ষা করে প্রথম `>= threshold` মানের সূচক ফেরত দাও।",
          en: "Scan left to right and return the first position whose value meets or exceeds `threshold`.",
        },
        steps: [
          { bn: "`i = 0..n-1` পর্যন্ত ঘোরো।", en: "Loop `i` from `0` to `n - 1`." },
          { bn: "`latencies[i] >= threshold` হলে `i` রিটার্ন করো।", en: "Return `i` as soon as `latencies[i] >= threshold`." },
          { bn: "শেষ পর্যন্ত না পেলে `-1` রিটার্ন করো।", en: "Return `-1` if the loop completes." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "লক্ষ্য শেষে থাকলে বা না থাকলে পুরো অ্যারে পড়তে হয়।",
          en: "Visits every element when the threshold exceeds all entries.",
        },
        spaceExplain: {
          bn: "কোনো অতিরিক্ত মেমরি লাগে না।",
          en: "Uses only one loop index.",
        },
        pros: {
          bn: "সর্টেড না হলেও কাজ করে এবং লিখতে ৩ লাইন।",
          en: "Works even on unsorted input and takes just a few lines.",
        },
        cons: {
          bn: "সর্টেড অ্যারের ওপর অপ্রয়োজনীয়ভাবে `O(n)` সময় নেয়।",
          en: "Wastes sorted structure by scanning linearly.",
        },
        code: {
          js: `function firstThresholdIndex(latencies, threshold) {
  for (let i = 0; i < latencies.length; i++) {
    if (latencies[i] >= threshold) {
      return i;
    }
  }
  return -1;
}`,
          csharp: `public int FirstThresholdIndex(int[] latencies, int threshold)
{
    for (int i = 0; i < latencies.Length; i++)
    {
        if (latencies[i] >= threshold)
            return i;
    }
    return -1;
}`,
          c: `int firstThresholdIndex(const int* latencies, int n, int threshold) {
    for (int i = 0; i < n; i++) {
        if (latencies[i] >= threshold) {
            return i;
        }
    }
    return -1;
}`,
          rust: `pub fn first_threshold_index(latencies: &[i32], threshold: i32) -> i32 {
    for (i, &val) in latencies.iter().enumerate() {
        if val >= threshold {
            return i as i32;
        }
    }
    -1
}`,
        },
      },
      {
        id: "binary-lower-bound",
        label: { bn: "লোয়ার-বাউন্ড বাইনারি সার্চ", en: "Lower-Bound Binary Search" },
        badge: "Optimal",
        intuition: {
          bn: "সার্চ রেঞ্জ `[left, right)` প্রতি ধাপে অর্ধেক কেটে প্রথম `>= threshold` সূচকে এসে থামো।",
          en: "Halve the half-open search range `[left, right)` every step until both ends converge on the first index `>= threshold`.",
        },
        steps: [
          { bn: "`left = 0` ও `right = latencies.length` সেট করো।", en: "Initialize `left = 0` and `right = latencies.length`." },
          { bn: "`left < right` লুপে `mid = left + Math.floor((right - left) / 2)` বের করো।", en: "While `left < right`, compute `mid = left + Math.floor((right - left) / 2)`." },
          { bn: "`latencies[mid] >= threshold` হলে `right = mid`, নইলে `left = mid + 1`।", en: "If `latencies[mid] >= threshold`, set `right = mid`; else set `left = mid + 1`." },
          { bn: "`left < latencies.length` হলে `left`, নইলে `-1` রিটার্ন করো।", en: "Return `left` if `left < latencies.length`, else `-1`." },
        ],
        timeComplexity: "O(log n)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "প্রতিটি ধাপে সার্চ স্পেস অর্ধেক হয়; ২ লক্ষ উপাদানেও মাত্র ~১৮টি তুলনা লাগে।",
          en: "Halves candidate indices each iteration (~18 checks for 200,000 items).",
        },
        spaceExplain: {
          bn: "ইটারেটিভ হওয়ায় কোনো রিকার্সন স্ট্যাক বা অতিরিক্ত অ্যারে লাগে না।",
          en: "Iterative loop uses constant stack and heap memory.",
        },
        pros: {
          bn: "লক্ষ লক্ষ লগ রেকর্ডেও তাৎক্ষণিক ফলাফল ও নিখুঁত ডুপ্লিকেট হ্যান্ডলিং।",
          en: "Blazing fast at scale and cleanly finds the leftmost duplicate.",
        },
        cons: {
          bn: "অ্যারে অবশ্যই সর্টেড থাকতে হবে।",
          en: "Requires non-decreasing sorted input.",
        },
        code: {
          js: `function firstThresholdIndex(latencies, threshold) {
  let left = 0;
  let right = latencies.length;
  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);
    if (latencies[mid] >= threshold) {
      right = mid;
    } else {
      left = mid + 1;
    }
  }
  return left < latencies.length ? left : -1;
}`,
          csharp: `public int FirstThresholdIndex(int[] latencies, int threshold)
{
    int left = 0, right = latencies.Length;
    while (left < right)
    {
        int mid = left + (right - left) / 2;
        if (latencies[mid] >= threshold)
            right = mid;
        else
            left = mid + 1;
    }
    return left < latencies.Length ? left : -1;
}`,
          c: `int firstThresholdIndex(const int* latencies, int n, int threshold) {
    int left = 0, right = n;
    while (left < right) {
        int mid = left + (right - left) / 2;
        if (latencies[mid] >= threshold) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }
    return left < n ? left : -1;
}`,
          rust: `pub fn first_threshold_index(latencies: &[i32], threshold: i32) -> i32 {
    let (mut left, mut right) = (0usize, latencies.len());
    while left < right {
        let mid = left + (right - left) / 2;
        if latencies[mid] >= threshold {
            right = mid;
        } else {
            left = mid + 1;
        }
    }
    if left < latencies.len() { left as i32 } else { -1 }
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "সর্টেড অ্যারেতে সবসময় **Lower-Bound Binary Search** ব্যবহার করো। একই `[left, right)` টেমপ্লেট দিয়ে ডুপ্লিকেট বাউন্ডারি, ইনসার্ট পজিশন ও অ্যানসার-স্পেস সার্চ—সবই বাগ ছাড়া লেখা যায়।",
        en: "Always reach for **Lower-Bound Binary Search** on sorted data. The half-open `[left, right)` template cleanly unifies duplicates, insertion points, and monotonic answer spaces.",
      },
      rows: [
        {
          label: "Linear Scan",
          time: "O(n)",
          space: "O(1)",
          bestWhen: { bn: "অসর্টেড বা খুব ছোট অ্যারে", en: "Unsorted or tiny arrays" },
          verdict: { bn: "বেসলাইন সমাধান", en: "Baseline only" },
        },
        {
          label: "Lower-Bound Binary Search",
          time: "O(log n)",
          space: "O(1)",
          bestWhen: { bn: "সর্টেড লগ ও বাউন্ডারি সার্চ", en: "Sorted logs and boundary queries" },
          verdict: { bn: "প্রস্তাবিত সেরা", en: "Recommended optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "**ম্যাচ পেলেই রিটার্ন করা:** `[10, 20, 20, 20], 20` কেসে মাঝের `mid = 2` রিটার্ন করলে ভুল হবে; প্রথম সূচক `1` পেতে `right = mid` করে চালিয়ে যেতে হবে।",
        en: "**Early return on match:** Returning `mid` immediately breaks duplicate inputs where an earlier equal value exists to the left.",
      },
      {
        bn: "**ইনফিনিট লুপ বা অফ-বাই-ওয়ান:** `right = mid - 1` ও `while (left < right)` মিশিয়ে ফেললে সম্ভাব্য উত্তর হারিয়ে যেতে পারে বা লুপ আটকে যেতে পারে।",
        en: "**Mixing boundary styles:** Combining `while (left < right)` with `right = mid - 1` skips valid answers; stick strictly to `[left, right)`.",
      },
      {
        bn: "**মিডপয়েন্ট ওভারফ্লো:** `(left + right) / 2` বড় অ্যারেতে signed 32-bit ওভারফ্লো করতে পারে; `left + (right - left) / 2` নিরাপদ।",
        en: "**Midpoint overflow:** Prefer `left + (right - left) / 2` over `(left + right) / 2` in fixed-width integer languages.",
      },
    ],
    entryFn: "firstThresholdIndex",
    starterCode: {
      js: `function firstThresholdIndex(latencies, threshold) {
  // Return earliest index i where latencies[i] >= threshold, or -1
  
}`,
      csharp: `public class Solution {
    public int FirstThresholdIndex(int[] latencies, int threshold) {
        return -1;
    }
}`,
      c: `int firstThresholdIndex(const int* latencies, int n, int threshold) {
    return -1;
}`,
      rust: `pub fn first_threshold_index(latencies: &[i32], threshold: i32) -> i32 {
    -1
}`,
    },
    testCases: [
      {
        id: "bs-1",
        inputDisplay: "latencies = [10, 20, 20, 20, 35], threshold = 20",
        argsJson: "[[10, 20, 20, 20, 35], 20]",
        expectedJson: "1",
        explanation: {
          bn: "প্রথম `20` অবস্থিত সূচক `1`-এ।",
          en: "First `20` sits at index `1`.",
        },
      },
      {
        id: "bs-2",
        inputDisplay: "latencies = [4, 11, 19, 27], threshold = 15",
        argsJson: "[[4, 11, 19, 27], 15]",
        expectedJson: "2",
        explanation: {
          bn: "প্রথম `>= 15` মানটি `19` (সূচক `2`)।",
          en: "Smallest element `>= 15` is `19` at index `2`.",
        },
      },
      {
        id: "bs-3",
        inputDisplay: "latencies = [5, 8, 12], threshold = 1",
        argsJson: "[[5, 8, 12], 1]",
        expectedJson: "0",
        explanation: {
          bn: "প্রথম উপাদান থেকেই শর্ত পূরণ হয়।",
          en: "Index `0` already exceeds the threshold.",
        },
      },
      {
        id: "bs-4",
        inputDisplay: "latencies = [5, 8, 12], threshold = 50",
        argsJson: "[[5, 8, 12], 50]",
        expectedJson: "-1",
        explanation: {
          bn: "কোনো মানই যথেষ্ট বড় নয়।",
          en: "No element reaches `50`.",
        },
      },
      {
        id: "bs-5",
        inputDisplay: "latencies = [], threshold = 5",
        argsJson: "[[], 5]",
        expectedJson: "-1",
        explanation: {
          bn: "খালি অ্যারেতে কোনো সূচক নেই।",
          en: "Empty input returns `-1`.",
        },
      },
    ],
    relatedLessonSlug: "problem-solving-big-o",
  },

  // =========================================================================
  // #6 reverse-chain-nodes (Linked List)
  // =========================================================================
  {
    slug: "reverse-chain-nodes",
    number: 6,
    patternId: "linked-list",
    difficulty: "Easy",
    rating: 1000,
    title: {
      bn: "রিভার্স চেইন নোডস",
      en: "Reverse Chain Nodes",
    },
    summary: {
      bn: "একটি সিঙ্গলি লিংকড লিস্টের প্রতিটি নোডের পয়েন্টার ইন-প্লেসে উল্টে দাও যাতে শেষ নোডটি নতুন হেড হয়।",
      en: "Reverse a singly linked list in-place by rewiring node pointers so the tail becomes the new head.",
    },
    statement: [
      {
        bn: "একটি সিঙ্গলি লিংকড লিস্ট দেওয়া আছে যেখানে প্রতিটি নোডে একটি মান (`val`) এবং পরবর্তী নোডের রেফারেন্স (`next`) থাকে। তোমার কাজ হলো লিস্টের সব `next` লিংক উল্টে দেওয়া।",
        en: "Given the head of a singly linked list where each node stores `val` and `next`, reverse all links so the list runs backward from tail to head.",
      },
      {
        bn: "ইন-ব্রাউজার JavaScript টেস্টার যেন পরিষ্কারভাবে JSON ইনপুট/আউটপুট যাচাই করতে পারে, তাই JS ফাংশনটি `values` অ্যারে গ্রহণ করে ভেতরে আসল `ListNode` চেইন তৈরি করে, পয়েন্টার উল্টায় এবং শেষে উল্টানো চেইনের মানগুলো অ্যারে আকারে রিটার্ন করে। C#, C ও Rust সমাধানে সরাসরি `ListNode*` / `Option<Box<ListNode>>` পয়েন্টার রিওয়্যারিং দেখানো হয়েছে।",
        en: "For deterministic JSON testing in the browser sandbox, the JS function converts the input `values` array into a real `ListNode` chain, reverses the node pointers, and returns the resulting node values as an array. The C#, C, and Rust implementations show direct pointer manipulation on `ListNode` structures.",
      },
    ],
    examples: [
      {
        input: "head = [1 -> 2 -> 3 -> 4 -> 5]",
        output: "[5 -> 4 -> 3 -> 2 -> 1]",
        explanation: {
          bn: "প্রতিটি `next` পয়েন্টার আগের নোডের দিকে ঘুরিয়ে দিলে নতুন হেড হয় `5`।",
          en: "Flipping every `next` link backward makes `5` the new head.",
        },
      },
      {
        input: "head = [7 -> 9]",
        output: "[9 -> 7]",
        explanation: {
          bn: "দুটি নোডের সংযোগ উল্টে যায়।",
          en: "The two nodes swap direction.",
        },
      },
      {
        input: "head = []",
        output: "[]",
        explanation: {
          bn: "খালি লিস্ট উল্টালেও খালিই থাকে।",
          en: "An empty list remains empty.",
        },
      },
    ],
    constraints: [
      "0 <= number of nodes <= 10^5",
      "-10^9 <= node.val <= 10^9",
      "Optimal approach must use O(1) extra space.",
    ],
    hints: [
      {
        bn: "`curr.next = prev` করার আগে `curr.next`-টি একটি অস্থায়ী চলক `nextNode`-এ সেভ করে রাখো, নইলে বাকি চেইন হারিয়ে যাবে!",
        en: "Always save `nextNode = curr.next` before overwriting `curr.next = prev`, otherwise the rest of the list is lost.",
      },
      {
        bn: "ইটারেটিভ লুপে মাত্র তিনটি পয়েন্টার দরকার: `prev` (শুরুতে `null`), `curr` (শুরুতে `head`), এবং `nextNode`।",
        en: "Three pointers drive the iterative loop: `prev` (initially `null`), `curr` (initially `head`), and `nextNode`.",
      },
      {
        bn: "রিকার্সিভ সমাধান সুন্দর হলেও `n = 10^5` নোডে কল-স্ট্যাক ওভারফ্লো হতে পারে; তাই প্রোডাকশনে ইটারেটিভ `O(1)` স্পেস সমাধান সেরা।",
        en: "Recursion reads cleanly but consumes `O(n)` call stack; iterative reversal is safer for long chains.",
      },
    ],
    breakdown: [
      {
        bn: "**কেন সরাসরি ইনডেক্সে যাওয়া যায় না:** অ্যারের মতো লিংকড লিস্টে `list[i]` নেই—শুধু `head` থেকে `next` ধরে এগোনো যায়।",
        en: "**No random access:** Linked lists lack `list[i]` indexing; you can only walk forward via `next` pointers.",
      },
      {
        bn: "**অস্থায়ী অ্যারে/স্ট্যাক (Brute Force):** মানগুলো অ্যারেতে জমিয়ে উল্টে নতুন চেইন বানালে `O(n)` অতিরিক্ত মেমরি ব্যয় হয়।",
        en: "**Buffer values (Brute Force):** Copying values into an array and rebuilding reverses order at the cost of `O(n)` extra memory.",
      },
      {
        bn: "**রিকার্সিভ পয়েন্টার উল্টানো (Better):** শেষ নোড পর্যন্ত নেমে ফেরার পথে `head.next.next = head` এবং `head.next = null` করো। এতে হিপ মেমরি না লাগলেও `O(n)` কল স্ট্যাক লাগে।",
        en: "**Recursive rewiring (Better):** Reverse the suffix recursively and wire `head.next.next = head; head.next = null` on unwind—still `O(n)` stack space.",
      },
      {
        bn: "**তিন পয়েন্টার ইন-প্লেস (Optimal):** প্রতি ধাপে `nextNode` সংরক্ষণ → `curr.next = prev` → `prev = curr` → `curr = nextNode`। শেষে `prev` হবে নতুন হেড, অতিরিক্ত মেমরি `O(1)`।",
        en: "**Iterative 3-pointer flip (Optimal):** Save `nextNode`, flip `curr.next = prev`, then shift `prev` and `curr` forward. Returns `prev` in `O(1)` space.",
      },
    ],
    approaches: [
      {
        id: "value-stack",
        label: { bn: "মান সংগ্রহ করে পুনর্গঠন", en: "Collect Values & Rebuild" },
        badge: "Brute Force",
        intuition: {
          bn: "চেইন ঘুরে সব মান একটি অ্যারে/স্ট্যাকে জমা করো, তারপর উল্টো ক্রমে নতুন চেইন তৈরি করো।",
          en: "Drain all node values into a stack/array, then emit them backward into a reversed chain.",
        },
        steps: [
          { bn: "`head` থেকে `null` পর্যন্ত ঘুরে সব `val` স্ট্যাকে পুশ করো।", en: "Traverse from `head` pushing every `val` onto an array/stack." },
          { bn: "স্ট্যাক থেকে পপ করে নতুন লিস্ট চেইন তৈরি করো।", en: "Pop values one by one to construct the reversed list." },
          { bn: "নতুন হেড রিটার্ন করো।", en: "Return the new head." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "লিস্টটি একবার পড়া হয় ও একবার উল্টো ক্রমে তৈরি করা হয়।",
          en: "One pass to collect values and one pass to rebuild nodes.",
        },
        spaceExplain: {
          bn: "সব নোডের মান আলাদা অ্যারেতে জমা রাখতে `O(n)` জায়গা লাগে।",
          en: "Stores all `n` values in an auxiliary buffer.",
        },
        pros: {
          bn: "পয়েন্টার হারানোর ঝুঁকি নেই, সহজে বোঝা যায়।",
          en: "Simple to trace without worrying about broken pointers.",
        },
        cons: {
          bn: "অপ্রয়োজনীয় `O(n)` মেমরি ও নতুন নোড অ্যালোকেশন।",
          en: "Wastes `O(n)` memory copying data that already exists in nodes.",
        },
        code: {
          js: `function reverseChain(values) {
  function ListNode(val, next = null) {
    this.val = val;
    this.next = next;
  }
  const toList = (arr) => {
    const dummy = new ListNode(0);
    let tail = dummy;
    for (const v of arr) { tail.next = new ListNode(v); tail = tail.next; }
    return dummy.next;
  };
  const toArray = (head) => {
    const out = [];
    for (let c = head; c !== null; c = c.next) out.push(c.val);
    return out;
  };

  let head = toList(values);
  const stack = [];
  for (let curr = head; curr !== null; curr = curr.next) {
    stack.push(curr.val);
  }
  const dummy = new ListNode(0);
  let tail = dummy;
  while (stack.length > 0) {
    tail.next = new ListNode(stack.pop());
    tail = tail.next;
  }
  return toArray(dummy.next);
}`,
          csharp: `public class ListNode {
    public int Val;
    public ListNode? Next;
    public ListNode(int val = 0, ListNode? next = null) { Val = val; Next = next; }
}

public ListNode? ReverseChain(ListNode? head)
{
    var stack = new Stack<int>();
    for (var curr = head; curr != null; curr = curr.Next)
        stack.Push(curr.Val);

    var dummy = new ListNode(0);
    var tail = dummy;
    while (stack.Count > 0)
    {
        tail.Next = new ListNode(stack.Pop());
        tail = tail.Next;
    }
    return dummy.Next;
}`,
          c: `#include <stdlib.h>

typedef struct ListNode {
    int val;
    struct ListNode* next;
} ListNode;

ListNode* reverseChain(ListNode* head) {
    int cap = 16, len = 0;
    int* vals = (int*)malloc(cap * sizeof(int));
    for (ListNode* c = head; c != NULL; c = c->next) {
        if (len == cap) {
            cap *= 2;
            vals = (int*)realloc(vals, cap * sizeof(int));
        }
        vals[len++] = c->val;
    }
    ListNode dummy = {0, NULL};
    ListNode* tail = &dummy;
    for (int i = len - 1; i >= 0; i--) {
        ListNode* node = (ListNode*)malloc(sizeof(ListNode));
        node->val = vals[i];
        node->next = NULL;
        tail->next = node;
        tail = node;
    }
    free(vals);
    return dummy.next;
}`,
          rust: `#[derive(PartialEq, Eq, Clone, Debug)]
pub struct ListNode {
    pub val: i32,
    pub next: Option<Box<ListNode>>,
}

pub fn reverse_chain(mut head: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
    let mut vals = Vec::new();
    while let Some(node) = head {
        vals.push(node.val);
        head = node.next;
    }
    let mut result = None;
    for v in vals {
        result = Some(Box::new(ListNode { val: v, next: result }));
    }
    result
}`,
        },
      },
      {
        id: "recursive-flip",
        label: { bn: "রিকার্সিভ পয়েন্টার রিভার্সাল", en: "Recursive Pointer Reversal" },
        badge: "Better",
        intuition: {
          bn: "ধরে নাও `head.next` থেকে পরের অংশটুকু উল্টে গেছে; তাহলে `head.next.next = head` এবং `head.next = null` করলেই পুরো চেইন উল্টে যাবে।",
          en: "Assume the tail starting at `head.next` is already reversed, then point `head.next.next` back to `head` and clear `head.next`.",
        },
        steps: [
          { bn: "বেস কেস: `head === null` বা `head.next === null` হলে `head` রিটার্ন করো।", en: "Base case: return `head` if it is null or the last node." },
          { bn: "`newHead = reverse(head.next)` রিকার্সিভলি কল করো।", en: "Recursively reverse the rest: `newHead = reverse(head.next)`." },
          { bn: "`head.next.next = head` এবং `head.next = null` সেট করে `newHead` রিটার্ন করো।", en: "Rewire `head.next.next = head`, break `head.next = null`, and return `newHead`." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "প্রতিটি নোডে রিকার্সিভ ফাংশনটি ঠিক একবার প্রবেশ করে ও ফেরে।",
          en: "Visits every node exactly once on the call stack.",
        },
        spaceExplain: {
          bn: "কল স্ট্যাকের গভীরতা নোড সংখ্যা `n`-এর সমান।",
          en: "Consumes `O(n)` recursion frames on the call stack.",
        },
        pros: {
          bn: "খুবই সংক্ষিপ্ত এবং ইন-প্লেস পয়েন্টার রিওয়্যারিং করে।",
          en: "Concise expression that rewires existing nodes without copying values.",
        },
        cons: {
          bn: "বড় লিস্টে (`10^5` নোড) স্ট্যাক ওভারফ্লো হতে পারে।",
          en: "Can trigger stack overflow on very long linked lists.",
        },
        code: {
          js: `function reverseChain(values) {
  function ListNode(val, next = null) {
    this.val = val;
    this.next = next;
  }
  const toList = (arr) => {
    const dummy = new ListNode(0);
    let tail = dummy;
    for (const v of arr) { tail.next = new ListNode(v); tail = tail.next; }
    return dummy.next;
  };
  const toArray = (head) => {
    const out = [];
    for (let c = head; c !== null; c = c.next) out.push(c.val);
    return out;
  };

  function reverseRec(head) {
    if (head === null || head.next === null) return head;
    const newHead = reverseRec(head.next);
    head.next.next = head;
    head.next = null;
    return newHead;
  }
  return toArray(reverseRec(toList(values)));
}`,
          csharp: `public ListNode? ReverseChain(ListNode? head)
{
    if (head == null || head.Next == null) return head;
    ListNode newHead = ReverseChain(head.Next)!;
    head.Next.Next = head;
    head.Next = null;
    return newHead;
}`,
          c: `ListNode* reverseChain(ListNode* head) {
    if (head == NULL || head->next == NULL) return head;
    ListNode* newHead = reverseChain(head->next);
    head->next->next = head;
    head->next = NULL;
    return newHead;
}`,
          rust: `fn reverse_rec(head: Option<Box<ListNode>>, prev: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
    match head {
        None => prev,
        Some(mut node) => {
            let next = node.next.take();
            node.next = prev;
            reverse_rec(next, Some(node))
        }
    }
}

pub fn reverse_chain(head: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
    reverse_rec(head, None)
}`,
        },
      },
      {
        id: "iterative-three-pointers",
        label: { bn: "ইটারেটিভ ৩-পয়েন্টার রিভার্সাল", en: "Iterative 3-Pointer Reversal" },
        badge: "Optimal",
        intuition: {
          bn: "চেইন একবার ঘুরে প্রতিটি নোডের `next` পয়েন্টারকে ঠিক আগের নোড `prev`-এর দিকে ঘুরিয়ে দাও—কোনো অতিরিক্ত স্ট্যাক ছাড়াই।",
          en: "Sweep through once flipping each node's `next` link back to `prev` with constant auxiliary memory.",
        },
        steps: [
          { bn: "`prev = null` ও `curr = head` সেট করো।", en: "Initialize `prev = null` and `curr = head`." },
          { bn: "`curr !== null` থাকা অবস্থায় `nextNode = curr.next` সংরক্ষণ করো।", en: "While `curr` is non-null, save `nextNode = curr.next`." },
          { bn: "`curr.next = prev` করে লিংক উল্টে দাও।", en: "Flip the pointer: `curr.next = prev`." },
          { bn: "`prev = curr` ও `curr = nextNode` এক ধাপ এগিয়ে দাও; শেষে `prev` রিটার্ন করো।", en: "Advance `prev = curr` and `curr = nextNode`; return `prev`." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "প্রতিটি নোডের পয়েন্টার ঠিক একবার উল্টানো হয়।",
          en: "Visits and rewires every node exactly once.",
        },
        spaceExplain: {
          bn: "কেবল তিনটি পয়েন্টার চলক ব্যবহৃত হয়—স্ট্যাক বা হিপ লাগে না।",
          en: "Uses only three local pointer variables.",
        },
        pros: {
          bn: "শূন্য অতিরিক্ত মেমরি, স্ট্যাক ওভারফ্লো-মুক্ত এবং সর্বোচ্চ ক্যাশ/রানটাইম দক্ষতা।",
          en: "Zero heap allocations, zero stack-overflow risk, optimal runtime.",
        },
        cons: {
          bn: "অ্যাসাইনমেন্টের ক্রম একটু ভুল হলেই রেফারেন্স হারিয়ে যায়।",
          en: "Incorrect assignment order loses the remainder of the chain.",
        },
        code: {
          js: `function reverseChain(values) {
  function ListNode(val, next = null) {
    this.val = val;
    this.next = next;
  }
  const toList = (arr) => {
    const dummy = new ListNode(0);
    let tail = dummy;
    for (const v of arr) { tail.next = new ListNode(v); tail = tail.next; }
    return dummy.next;
  };
  const toArray = (head) => {
    const out = [];
    for (let c = head; c !== null; c = c.next) out.push(c.val);
    return out;
  };

  let prev = null;
  let curr = toList(values);
  while (curr !== null) {
    const nextNode = curr.next;
    curr.next = prev;
    prev = curr;
    curr = nextNode;
  }
  return toArray(prev);
}`,
          csharp: `public ListNode? ReverseChain(ListNode? head)
{
    ListNode? prev = null;
    ListNode? curr = head;
    while (curr != null)
    {
        ListNode? nextNode = curr.Next;
        curr.Next = prev;
        prev = curr;
        curr = nextNode;
    }
    return prev;
}`,
          c: `ListNode* reverseChain(ListNode* head) {
    ListNode* prev = NULL;
    ListNode* curr = head;
    while (curr != NULL) {
        ListNode* nextNode = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nextNode;
    }
    return prev;
}`,
          rust: `pub fn reverse_chain(mut head: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
    let mut prev: Option<Box<ListNode>> = None;
    while let Some(mut node) = head {
        let next = node.next.take();
        node.next = prev;
        prev = Some(node);
        head = next;
    }
    prev
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "প্রোডাকশন ও ইন্টারভিউ—উভয় জায়গাতেই **Iterative 3-Pointer Reversal** একমাত্র সেরা পছন্দ। এটি `O(1)` স্পেসে কাজ করে এবং লম্বা চেইনেও স্ট্যাক ওভারফ্লো করে না।",
        en: "Always ship **Iterative 3-Pointer Reversal**: it achieves optimal `O(1)` extra space and never overflows the call stack on long lists.",
      },
      rows: [
        {
          label: "Collect Values & Rebuild",
          time: "O(n)",
          space: "O(n)",
          bestWhen: { bn: "মূল লিস্ট অপরিবর্তিত রাখা বাধ্যতামূলক হলে", en: "When original nodes must stay immutable" },
          verdict: { bn: "অতিরিক্ত মেমরি ব্যয়", en: "Extra memory cost" },
        },
        {
          label: "Recursive Pointer Reversal",
          time: "O(n)",
          space: "O(n)",
          bestWhen: { bn: "ছোট চেইন ও রিকার্সন চর্চা", en: "Short lists & recursion practice" },
          verdict: { bn: "স্ট্যাক ঝুঁকি আছে", en: "Call-stack risk" },
        },
        {
          label: "Iterative 3-Pointer Reversal",
          time: "O(n)",
          space: "O(1)",
          bestWhen: { bn: "সব সাধারণ ও বড় লিংকড লিস্ট", en: "All production & interview lists" },
          verdict: { bn: "প্রস্তাবিত সেরা", en: "Recommended optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "**`nextNode` সেভ না করা:** আগে `curr.next = prev` লিখে ফেললে পরের নোডের রেফারেন্স হারিয়ে যায়।",
        en: "**Overwriting `curr.next` first:** Failing to store `nextNode` drops the rest of the list permanently.",
      },
      {
        bn: "**রিকার্সনে `head.next = null` ভুলে যাওয়া:** এতে মূল প্রথম ও দ্বিতীয় নোডের মাঝে একটি অসীম সাইকেল তৈরি হয়ে যায়!",
        en: "**Forgetting `head.next = null` in recursion:** Leaves a two-node cycle at the reversed tail.",
      },
      {
        bn: "**`curr` নাকি `prev` রিটার্ন করা:** লুপ শেষ হয় যখন `curr === null`, তাই নতুন হেড হলো `prev`।",
        en: "**Returning the wrong pointer:** When the loop ends, `curr` is null; always return `prev`.",
      },
    ],
    entryFn: "reverseChain",
    starterCode: {
      js: `function reverseChain(values) {
  function ListNode(val, next = null) {
    this.val = val;
    this.next = next;
  }
  const toList = (arr) => {
    const dummy = new ListNode(0);
    let tail = dummy;
    for (const v of arr) { tail.next = new ListNode(v); tail = tail.next; }
    return dummy.next;
  };
  const toArray = (head) => {
    const out = [];
    for (let c = head; c !== null; c = c.next) out.push(c.val);
    return out;
  };

  let head = toList(values);
  // Reverse the linked list pointers in-place iteratively
  
  return toArray(head);
}`,
      csharp: `public class ListNode {
    public int Val;
    public ListNode? Next;
    public ListNode(int val = 0, ListNode? next = null) { Val = val; Next = next; }
}

public class Solution {
    public ListNode? ReverseChain(ListNode? head) {
        return head;
    }
}`,
      c: `typedef struct ListNode {
    int val;
    struct ListNode* next;
} ListNode;

ListNode* reverseChain(ListNode* head) {
    return head;
}`,
      rust: `#[derive(PartialEq, Eq, Clone, Debug)]
pub struct ListNode {
    pub val: i32,
    pub next: Option<Box<ListNode>>,
}

pub fn reverse_chain(head: Option<Box<ListNode>>) -> Option<Box<ListNode>> {
    head
}`,
    },
    testCases: [
      {
        id: "rc-1",
        inputDisplay: "head = [1 -> 2 -> 3 -> 4 -> 5]",
        argsJson: "[[1, 2, 3, 4, 5]]",
        expectedJson: "[5, 4, 3, 2, 1]",
        explanation: {
          bn: "পাঁচটি নোডের পয়েন্টার সম্পূর্ণ উল্টে গেছে।",
          en: "All five node pointers are reversed.",
        },
      },
      {
        id: "rc-2",
        inputDisplay: "head = [7 -> 9]",
        argsJson: "[[7, 9]]",
        expectedJson: "[9, 7]",
        explanation: {
          bn: "দুটি নোডের দিক অদলবদল হয়েছে।",
          en: "Two-node chain reverses cleanly.",
        },
      },
      {
        id: "rc-3",
        inputDisplay: "head = [42]",
        argsJson: "[[42]]",
        expectedJson: "[42]",
        explanation: {
          bn: "একক নোডের লিস্ট অপরিবর্তিত থাকে।",
          en: "Single-node chain remains unchanged.",
        },
      },
      {
        id: "rc-4",
        inputDisplay: "head = []",
        argsJson: "[[]]",
        expectedJson: "[]",
        explanation: {
          bn: "খালি চেইন উল্টালেও খালি।",
          en: "Empty chain returns empty array.",
        },
      },
      {
        id: "rc-5",
        inputDisplay: "head = [3 -> -1 -> 3 -> 0]",
        argsJson: "[[3, -1, 3, 0]]",
        expectedJson: "[0, 3, -1, 3]",
        explanation: {
          bn: "ঋণাত্মক ও ডুপ্লিকেট মানসহ সঠিক রিভার্সাল।",
          en: "Handles negative and duplicate node values.",
        },
      },
    ],
    relatedLessonSlug: "pointers-and-references",
  },
];
