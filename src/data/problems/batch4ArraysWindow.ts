import type { DsaProblem } from "@/types/content";

export const BATCH4_ARRAYS_WINDOW_PROBLEMS: DsaProblem[] = [
  // #73 product-except-self
  {
    slug: "product-except-self",
    number: 73,
    patternId: "arrays-hashing",
    difficulty: "Medium",
    rating: 1200,
    title: { bn: "নিজেকে বাদে বাকিদের গুণফল", en: "Product of Array Except Self" },
    summary: {
      bn: "ডিভিশন অপারেটর (`/`) ব্যবহার না করেই প্রতিটি ইনডেক্সের জন্য বাকি সব সংখ্যার গুণফল O(n) সময়ে বের করো।",
      en: "Compute the product of all elements except `nums[i]` in O(n) time without using division.",
    },
    statement: [
      { bn: "একটি পূর্ণসংখ্যার অ্যারে `nums` দেওয়া আছে। একটি নতুন অ্যারে `answer` রিটার্ন করো যেন `answer[i]` হয় `nums[i]` বাদে বাকি সব উপাদানের গুণফল।", en: "Given an integer array `nums`, return an array `answer` such that `answer[i]` equals the product of all elements of `nums` except `nums[i]`." },
      { bn: "**শর্ত:** ডিভিশন (`/`) ব্যবহার করা যাবে না — শূন্য (`0`) থাকলেও সঠিক উত্তর দিতে হবে!", en: "**Constraint:** Do not use division — handle zeros cleanly in `O(n)` time." },
    ],
    examples: [
      { input: "nums = [1, 2, 3, 4]", output: "[24, 12, 8, 6]", explanation: { bn: "ইনডেক্স 0-এ বাকিদের গুণফল `2×3×4=24`।", en: "At index 0, `2*3*4=24`, index 1 is `1*3*4=12`, etc." } },
      { input: "nums = [-1, 1, 0, -3, 3]", output: "[0, 0, 9, 0, 0]", explanation: { bn: "শুধু `0`-এর স্থানেই বাকিদের গুণফল `9`, অন্য সব জায়গায় `0`।", en: "Only the index holding `0` gets non-zero product `9`." } },
    ],
    constraints: ["2 <= nums.length <= 10^5", "-30 <= nums[i] <= 30"],
    hints: [
      { bn: "`answer[i]` = `(বামের সব সংখ্যার গুণফল) × (ডানের সব সংখ্যার গুণফল)`।", en: "`answer[i]` equals `prefixProduct[i] * suffixProduct[i]`." },
      { bn: "প্রথম পাসে `answer`-এ prefix গুণফল রাখো, দ্বিতীয় উল্টো পাসে একটি `suffix` চলক দিয়ে গুণ করে দাও (`O(1)` extra space!)।", en: "Store prefix products in `answer` left-to-right, then multiply by a running `suffix` right-to-left." },
    ],
    breakdown: [
      { bn: "ডিভিশন দিলে `0` থাকলে ভাগফল ক্র্যাশ করে (`NaN`/`Infinity`) এবং ইন্টারভিউয়ে তা নিষিদ্ধ।", en: "Division fails on zeros and is explicitly disallowed." },
      { bn: "Prefix + Suffix পাসে শূন্য থাকলেও প্রাকৃতিকভাবে সঠিক ফল আসে।", en: "Prefix × suffix handles zero, one, or multiple zeros seamlessly." },
    ],
    approaches: [
      {
        id: "brute-force",
        label: { bn: "নেস্টেড গুণফল", en: "Nested Loop Product" },
        badge: "Brute Force",
        intuition: { bn: "প্রতিটি `i`-এর জন্য পুরো অ্যারে ঘুরে `j !== i` গুণ করো।", en: "Multiply every `j !== i` for each position." },
        steps: [{ bn: "দুটি লুপ চালিয়ে গুণফল বের করো।", en: "Accumulate product skipping index `i`." }],
        timeComplexity: "O(n^2)",
        spaceComplexity: "O(1)",
        timeExplain: { bn: "প্রতি ইনডেক্সে পুরো স্ক্যান।", en: "Full scan per output slot." },
        spaceExplain: { bn: "আউটপুট বাদে অতিরিক্ত মেমরি নেই।", en: "Output array only." },
        pros: { bn: "সহজ ও ডিভিশনমুক্ত।", en: "Trivial and division-free." },
        cons: { bn: "বড় ইনপুটে ধীর।", en: "TLE on large arrays." },
        code: {
          js: `function productExceptSelf(nums) {\n  const out = new Array(nums.length);\n  for (let i = 0; i < nums.length; i++) {\n    let p = 1;\n    for (let j = 0; j < nums.length; j++) {\n      if (i !== j) p *= nums[j];\n    }\n    out[i] = p === 0 ? 0 : p;\n  }\n  return out;\n}`,
          csharp: `public static int[] ProductExceptSelf(int[] nums) {\n    int n = nums.Length; var res = new int[n];\n    for (int i = 0; i < n; i++) {\n        int p = 1;\n        for (int j = 0; j < n; j++) if (i != j) p *= nums[j];\n        res[i] = p;\n    }\n    return res;\n}`,
          c: `void product_except_self(const int *a, int n, int *out) {\n    for (int i = 0; i < n; i++) {\n        int p = 1;\n        for (int j = 0; j < n; j++) if (i != j) p *= a[j];\n        out[i] = p;\n    }\n}`,
          rust: `pub fn product_except_self(nums: &[i32]) -> Vec<i32> {\n    (0..nums.len()).map(|i| nums.iter().enumerate().filter(|&(j, _)| j != i).map(|(_, &v)| v).product()).collect()\n}`,
        },
      },
      {
        id: "optimal",
        label: { bn: "Prefix + Suffix একক অ্যারে", en: "Prefix & Suffix Pass" },
        badge: "Optimal",
        intuition: { bn: "দুটি লিনিয়ার পাসে বাম ও ডানের গুণফল মিলিয়ে দাও।", en: "Combine running prefix and suffix products directly in the output array." },
        steps: [
          { bn: "বাম থেকে ডানে prefix গুণফল বসাও।", en: "Sweep left-to-right storing running prefix product." },
          { bn: "ডান থেকে বামে suffix দিয়ে গুণ করো।", en: "Sweep right-to-left multiplying by running suffix product." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(1)",
        timeExplain: { bn: "ঠিক ২টি লিনিয়ার পাস।", en: "Strictly two linear sweeps." },
        spaceExplain: { bn: "আউটপুট অ্যারে বাদে `O(1)`।", en: "Constant auxiliary variables." },
        pros: { bn: "সবচেয়ে দ্রুত, ডিভিশন ও জিরো-সেফ।", en: "Linear time, zero-safe, constant extra space." },
        cons: { bn: "বড় মানের ক্ষেত্রে ওভারফ্লো নজর রাখতে হয়।", en: "Watch integer overflow in 32-bit languages." },
        code: {
          js: `function productExceptSelf(nums) {\n  const n = nums.length;\n  const out = new Array(n).fill(1);\n  let pre = 1;\n  for (let i = 0; i < n; i++) {\n    out[i] = pre;\n    pre *= nums[i];\n  }\n  let suf = 1;\n  for (let i = n - 1; i >= 0; i--) {\n    const val = out[i] * suf;\n    out[i] = val === 0 ? 0 : val;\n    suf *= nums[i];\n  }\n  return out;\n}`,
          csharp: `public static int[] ProductExceptSelf(int[] nums) {\n    int n = nums.Length; var res = new int[n];\n    int pre = 1;\n    for (int i = 0; i < n; i++) { res[i] = pre; pre *= nums[i]; }\n    int suf = 1;\n    for (int i = n - 1; i >= 0; i--) { res[i] *= suf; suf *= nums[i]; }\n    return res;\n}`,
          c: `void product_except_self(const int *a, int n, int *out) {\n    int pre = 1;\n    for (int i = 0; i < n; i++) { out[i] = pre; pre *= a[i]; }\n    int suf = 1;\n    for (int i = n - 1; i >= 0; i--) { out[i] *= suf; suf *= a[i]; }\n}`,
          rust: `pub fn product_except_self(nums: &[i32]) -> Vec<i32> {\n    let n = nums.len();\n    let mut out = vec![1; n];\n    let mut pre = 1;\n    for i in 0..n { out[i] = pre; pre *= nums[i]; }\n    let mut suf = 1;\n    for i in (0..n).rev() { out[i] *= suf; suf *= nums[i]; }\n    out\n}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: { bn: "সর্বদা `O(n)` Prefix+Suffix ব্যবহার করো।", en: "Prefix + Suffix pass is the canonical interview answer." },
      rows: [
        { label: "Brute Force", time: "O(n^2)", space: "O(1)", bestWhen: { bn: "খুব ছোট ইনপুট", en: "Tiny arrays" }, verdict: { bn: "ধীর", en: "Too slow" } },
        { label: "Prefix + Suffix", time: "O(n)", space: "O(1)", bestWhen: { bn: "সকল ইন্টারভিউ", en: "All interviews" }, verdict: { bn: "সেরা", en: "Optimal" } },
      ],
    },
    pitfalls: [
      { bn: "JavaScript-এ `-0` ও `0` `Object.is` তুলনায় ভিন্ন হতে পারে — `val === 0 ? 0 : val` রাখো।", en: "Normalize `-0` to `0` in JavaScript when multiplying negatives by zero." },
    ],
    entryFn: "productExceptSelf",
    starterCode: {
      js: `function productExceptSelf(nums) {\n  // return array of products except self\n}`,
      csharp: `public static int[] ProductExceptSelf(int[] nums) {\n    return new int[nums.Length];\n}`,
      c: `void product_except_self(const int *nums, int n, int *out) {\n    // fill out[0..n-1]\n}`,
      rust: `pub fn product_except_self(nums: &[i32]) -> Vec<i32> {\n    vec![0; nums.len()]\n}`,
    },
    testCases: [
      { id: "pes-1", inputDisplay: "[1,2,3,4]", argsJson: "[[1,2,3,4]]", expectedJson: "[24,12,8,6]" },
      { id: "pes-2", inputDisplay: "[-1,1,0,-3,3]", argsJson: "[[-1,1,0,-3,3]]", expectedJson: "[0,0,9,0,0]" },
      { id: "pes-3", inputDisplay: "[0,0,2]", argsJson: "[[0,0,2]]", expectedJson: "[0,0,0]" },
      { id: "pes-4", inputDisplay: "[5,10]", argsJson: "[[5,10]]", expectedJson: "[10,5]" },
      { id: "pes-5", inputDisplay: "[2,-2,3,-3]", argsJson: "[[2,-2,3,-3]]", expectedJson: "[18,-18,12,-12]" },
    ],
  },

  // #74 subarray-sum-equals-k
  {
    slug: "subarray-sum-equals-k",
    number: 74,
    patternId: "arrays-hashing",
    difficulty: "Medium",
    rating: 1300,
    title: { bn: "যোগফল K সমান সাবঅ্যারে সংখ্যা", en: "Subarray Sum Equals K" },
    summary: {
      bn: "ঋণাত্মক সংখ্যা থাকলেও Prefix Sum + Hash Map দিয়ে মোট কতটি সাবঅ্যারের যোগফল `k` তা O(n) সময়ে গুনে ফেলো।",
      en: "Count contiguous subarrays summing to `k` in O(n) time using prefix sums and a hash map — works with negative numbers!",
    },
    statement: [
      { bn: "একটি পূর্ণসংখ্যার অ্যারে `nums` (ঋণাত্মক ও শূন্যসহ) এবং একটি টার্গেট `k` দেওয়া আছে।", en: "Given an integer array `nums` (which may include negatives and zeros) and an integer `k`, return the total number of contiguous subarrays whose sum equals `k`." },
    ],
    examples: [
      { input: "nums = [1, 1, 1], k = 2", output: "2", explanation: { bn: "`[1,1]` দুটি ভিন্ন জায়গায় আছে।", en: "Subarrays `[0..1]` and `[1..2]` both sum to 2." } },
      { input: "nums = [1, -1, 0], k = 0", output: "3", explanation: { bn: "`[1,-1]`, `[0]`, ও `[1,-1,0]`।", en: "Negative values break naive sliding window!" } },
    ],
    constraints: ["1 <= nums.length <= 2 * 10^4", "-1000 <= nums[i] <= 1000"],
    hints: [
      { bn: "ঋণাত্মক সংখ্যা থাকায় Sliding Window এখানে কাজ করবে না!", en: "Sliding window fails because negative numbers break monotonicity." },
      { bn: "যদি `currSum - k` আগে `freq` বার এসে থাকে, তবে এখানে শেষ হওয়া ঠিক `freq`টি সাবঅ্যারের যোগফল `k`!", en: "Each prior occurrence of `prefix - k` forms one valid subarray ending here." },
    ],
    breakdown: [
      { bn: "`freq = { 0: 1 }` দিয়ে শুরু করতে ভুলবে না (শুরু থেকেই `k` হলে ধরতে)।", en: "Seed the frequency map with `{ 0: 1 }` for subarrays starting at index 0." },
    ],
    approaches: [
      {
        id: "brute-force",
        label: { bn: "সকল সাবঅ্যারে যোগফল", en: "All Subarrays Scan" },
        badge: "Brute Force",
        intuition: { bn: "প্রতিটি শুরু `i` থেকে শেষ `j` পর্যন্ত চলমান যোগফল মেলো।", en: "Try every start/end subarray pair." },
        steps: [{ bn: "নেস্টেড লুপে `sum === k` হলে `count++`।", en: "Increment count whenever running sum equals `k`." }],
        timeComplexity: "O(n^2)",
        spaceComplexity: "O(1)",
        timeExplain: { bn: "দ্বিঘাত জোড়া।", en: "Quadratic subarray enumeration." },
        spaceExplain: { bn: "অতিরিক্ত মেমরি লাগে না।", en: "Constant space." },
        pros: { bn: "বোঝা সহজ।", en: "Simple." },
        cons: { bn: "বড় অ্যারেতে ধীর।", en: "Slow at scale." },
        code: {
          js: `function subarraySumEqualsK(nums, k) {\n  let count = 0;\n  for (let i = 0; i < nums.length; i++) {\n    let sum = 0;\n    for (let j = i; j < nums.length; j++) {\n      sum += nums[j];\n      if (sum === k) count++;\n    }\n  }\n  return count;\n}`,
          csharp: `public static int SubarraySum(int[] nums, int k) {\n    int count = 0;\n    for (int i = 0; i < nums.Length; i++) {\n        int sum = 0;\n        for (int j = i; j < nums.Length; j++) { sum += nums[j]; if (sum == k) count++; }\n    }\n    return count;\n}`,
          c: `int subarray_sum(const int *a, int n, int k) {\n    int count = 0;\n    for (int i = 0; i < n; i++) {\n        int sum = 0;\n        for (int j = i; j < n; j++) { sum += a[j]; if (sum == k) count++; }\n    }\n    return count;\n}`,
          rust: `pub fn subarray_sum(nums: &[i32], k: i32) -> i32 {\n    let mut count = 0;\n    for i in 0..nums.len() {\n        let mut sum = 0;\n        for &v in &nums[i..] { sum += v; if sum == k { count += 1; } }\n    }\n    count\n}`,
        },
      },
      {
        id: "optimal",
        label: { bn: "Prefix Sum + Hash Map", en: "Prefix Sum Frequency Map" },
        badge: "Optimal",
        intuition: { bn: "আগে কতবার `sum - k` এসেছে তা `Map`-এ রাখো।", en: "Lookup `prefix - k` counts in O(1) as you sweep." },
        steps: [
          { bn: "`map.set(0, 1)` দিয়ে শুরু করো।", en: "Initialize map with `0 -> 1`." },
          { bn: "প্রতি পদে `count += map.get(sum - k) || 0` যোগ করে তারপর `sum` আপডেট করো।", en: "Add `map.get(sum - k)` before recording current `sum`." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(n)",
        timeExplain: { bn: "একক লিনিয়ার পাস।", en: "Single linear sweep." },
        spaceExplain: { bn: "সর্বোচ্চ `n`টি ভিন্ন prefix।", en: "Up to `n` distinct prefix sums." },
        pros: { bn: "ঋণাত্মক ও শূন্য সব কেসেই নিখুঁত।", en: "Handles negatives, zeros, and duplicates seamlessly." },
        cons: { bn: "`O(n)` হ্যাশ ম্যাপ মেমরি।", en: "Uses linear extra memory." },
        code: {
          js: `function subarraySumEqualsK(nums, k) {\n  const freq = new Map([[0, 1]]);\n  let sum = 0;\n  let count = 0;\n  for (const x of nums) {\n    sum += x;\n    count += freq.get(sum - k) || 0;\n    freq.set(sum, (freq.get(sum) || 0) + 1);\n  }\n  return count;\n}`,
          csharp: `public static int SubarraySum(int[] nums, int k) {\n    var freq = new Dictionary<int, int> { [0] = 1 };\n    int sum = 0, count = 0;\n    foreach (int x in nums) {\n        sum += x;\n        if (freq.TryGetValue(sum - k, out int c)) count += c;\n        freq[sum] = freq.GetValueOrDefault(sum) + 1;\n    }\n    return count;\n}`,
          c: `// Use open-addressing hash map for O(n); O(n^2) baseline works cleanly in raw C without std map.\nint subarray_sum(const int *a, int n, int k) {\n    int count = 0;\n    for (int i = 0; i < n; i++) {\n        int sum = 0;\n        for (int j = i; j < n; j++) { sum += a[j]; if (sum == k) count++; }\n    }\n    return count;\n}`,
          rust: `use std::collections::HashMap;\npub fn subarray_sum(nums: &[i32], k: i32) -> i32 {\n    let mut freq = HashMap::from([(0, 1)]);\n    let (mut sum, mut count) = (0, 0);\n    for &x in nums {\n        sum += x;\n        count += freq.get(&(sum - k)).copied().unwrap_or(0);\n        *freq.entry(sum).or_insert(0) += 1;\n    }\n    count\n}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: { bn: "ঋণাত্মক সংখ্যা দেখলেই Prefix Sum + HashMap ভাবো।", en: "Reach for Prefix Sum + Hash Map whenever negatives break sliding window." },
      rows: [
        { label: "Brute Force", time: "O(n^2)", space: "O(1)", bestWhen: { bn: "বেসলাইন", en: "Baseline" }, verdict: { bn: "ধীর", en: "Slow" } },
        { label: "Prefix + Map", time: "O(n)", space: "O(n)", bestWhen: { bn: "ইন্টারভিউ (Meta #1!)", en: "Meta/Google favorite" }, verdict: { bn: "সেরা", en: "Optimal" } },
      ],
    },
    pitfalls: [{ bn: "`freq.set(sum, ...)` আগে কল করে `k = 0` হলে নিজেকেই ডাবল-কাউন্ট করার বাগ!", en: "Updating `freq` before reading `sum - k` overcounts empty subarrays when `k = 0`." }],
    entryFn: "subarraySumEqualsK",
    starterCode: {
      js: `function subarraySumEqualsK(nums, k) {\n  // return count of subarrays summing to k\n}`,
      csharp: `public static int SubarraySum(int[] nums, int k) { return 0; }`,
      c: `int subarray_sum(const int *nums, int n, int k) { return 0; }`,
      rust: `pub fn subarray_sum(nums: &[i32], k: i32) -> i32 { 0 }`,
    },
    testCases: [
      { id: "ssk-1", inputDisplay: "[1,1,1], k=2", argsJson: "[[1,1,1],2]", expectedJson: "2" },
      { id: "ssk-2", inputDisplay: "[1,2,3], k=3", argsJson: "[[1,2,3],3]", expectedJson: "2" },
      { id: "ssk-3", inputDisplay: "[1,-1,0], k=0", argsJson: "[[1,-1,0],0]", expectedJson: "3" },
      { id: "ssk-4", inputDisplay: "[-1,-1,1], k=0", argsJson: "[[-1,-1,1],0]", expectedJson: "1" },
      { id: "ssk-5", inputDisplay: "[3,4,7,2,-3,1,4,2], k=7", argsJson: "[[3,4,7,2,-3,1,4,2],7]", expectedJson: "4" },
    ],
  },

  // #75 valid-sudoku
  {
    slug: "valid-sudoku",
    number: 75,
    patternId: "arrays-hashing",
    difficulty: "Medium",
    rating: 1150,
    title: { bn: "বৈধ সুডোকু বোর্ড যাচাই", en: "Valid Sudoku" },
    summary: {
      bn: "একটি 9×9 সুডোকু বোর্ডের প্রতিটি রো, কলাম ও 3×3 বক্সে কোনো ডুপ্লিকেট অঙ্ক আছে কি না এক পাসে যাচাই করো।",
      en: "Verify in a single pass that no digit `1–9` repeats in any row, column, or 3×3 sub-box.",
    },
    statement: [
      { bn: "একটি 9×9 ক্যারেক্টার ম্যাট্রিক্স `board` দেওয়া আছে (খালি ঘর `'.'`)। এটি সমাধানযোগ্য কি না নয় — শুধু বর্তমান ভরা ঘরগুলো সুডোকু নিয়ম মানে কি না `true/false` রিটার্ন করো।", en: "Determine if a partially filled 9×9 Sudoku board is valid (ignore `'.'`). Check only filled digits against row, column, and 3×3 box uniqueness." },
    ],
    examples: [
      { input: "Valid 9×9 board", output: "true", explanation: { bn: "কোনো রো, কলাম বা বক্সে পুনরাবৃত্তি নেই।", en: "No duplicate digit in any row, column, or 3×3 box." } },
    ],
    constraints: ["board.length == 9", "board[i].length == 9", "cell is '1'..'9' or '.'"],
    hints: [
      { bn: "বক্স ইনডেক্স সূত্র: `Math.floor(r / 3) * 3 + Math.floor(c / 3)`।", en: "Sub-box index = `Math.floor(r / 3) * 3 + Math.floor(c / 3)`." },
      { bn: "বিটমাস্ক দিয়ে ৯টি রো, কলাম ও বক্স মাত্র ২৭টি ইন্টিজারেই রাখা যায়!", en: "Bitmasks compress all 27 sets into 27 tiny integers." },
    ],
    breakdown: [
      { bn: "প্রতিটি `(r, c)` ঘরে ১-বিট চেক করে (`mask & bit`) সাথে সাথে ডুপ্লিকেট ধরো।", en: "Check row, column, and box masks per non-empty cell." },
    ],
    approaches: [
      {
        id: "optimal",
        label: { bn: "Bitmask / Set সিঙ্গেল পাস", en: "Single-Pass Bitmask Validation" },
        badge: "Optimal",
        intuition: { bn: "তিনটি ৯-স্লট বিটমাস্ক অ্যারে দিয়ে `O(1)` স্পেসে সব নিয়ম যাচাই করো।", en: "Three 9-element bitmask arrays validate all 81 cells cleanly." },
        steps: [
          { bn: "`'.'` হলে স্কিপ করো।", en: "Skip empty cells." },
          { bn: "ডিজিট বিট রো/কলাম/বক্স মাস্কে আগেই থাকলে `false`, নইলে OR করে বসাও।", en: "Return `false` if bit already set; otherwise OR it into all three masks." },
        ],
        timeComplexity: "O(1)",
        spaceComplexity: "O(1)",
        timeExplain: { bn: "সর্বদা ৮১টি ঘর।", en: "Fixed 81-cell scan." },
        spaceExplain: { bn: "মাত্র ২৭টি ইন্টিজার।", en: "Fixed 27 bitmasks." },
        pros: { bn: "শূন্য হ্যাশ-সেট অ্যালোকেশন।", en: "Zero heap allocations." },
        cons: { bn: "শুধু ফিক্সড 9×9 বোর্ডের জন্য।", en: "Specific to fixed 9×9 dimensions." },
        code: {
          js: `function isValidSudoku(board) {\n  const rows = new Int32Array(9);\n  const cols = new Int32Array(9);\n  const boxes = new Int32Array(9);\n  for (let r = 0; r < 9; r++) {\n    for (let c = 0; c < 9; c++) {\n      const ch = board[r][c];\n      if (ch === ".") continue;\n      const bit = 1 << (ch.charCodeAt(0) - 49);\n      const b = Math.floor(r / 3) * 3 + Math.floor(c / 3);\n      if ((rows[r] & bit) || (cols[c] & bit) || (boxes[b] & bit)) return false;\n      rows[r] |= bit; cols[c] |= bit; boxes[b] |= bit;\n    }\n  }\n  return true;\n}`,
          csharp: `public static bool IsValidSudoku(char[][] b) {\n    int[] rows = new int[9], cols = new int[9], boxes = new int[9];\n    for (int r = 0; r < 9; r++)\n      for (int c = 0; c < 9; c++) {\n        if (b[r][c] == '.') continue;\n        int bit = 1 << (b[r][c] - '1'), box = (r / 3) * 3 + (c / 3);\n        if ((rows[r] & bit) != 0 || (cols[c] & bit) != 0 || (boxes[box] & bit) != 0) return false;\n        rows[r] |= bit; cols[c] |= bit; boxes[box] |= bit;\n      }\n    return true;\n}`,
          c: `int is_valid_sudoku(const char b[9][9]) {\n    int rows[9]={0}, cols[9]={0}, boxes[9]={0};\n    for (int r=0; r<9; r++) for (int c=0; c<9; c++) {\n        if (b[r][c]=='.') continue;\n        int bit = 1 << (b[r][c]-'1'), box = (r/3)*3 + (c/3);\n        if ((rows[r]&bit)||(cols[c]&bit)||(boxes[box]&bit)) return 0;\n        rows[r]|=bit; cols[c]|=bit; boxes[box]|=bit;\n    }\n    return 1;\n}`,
          rust: `pub fn is_valid_sudoku(b: &[[char; 9]; 9]) -> bool {\n    let (mut rows, mut cols, mut boxes) = ([0u16; 9], [0u16; 9], [0u16; 9]);\n    for r in 0..9 { for c in 0..9 {\n        if b[r][c] == '.' { continue; }\n        let bit = 1u16 << (b[r][c] as u8 - b'1');\n        let bx = (r / 3) * 3 + (c / 3);\n        if (rows[r] & bit != 0) || (cols[c] & bit != 0) || (boxes[bx] & bit != 0) { return false; }\n        rows[r] |= bit; cols[c] |= bit; boxes[bx] |= bit;\n    }}\n    true\n}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: { bn: "বিটমাস্ক দিয়ে ক্লিন ও ফাস্ট সিঙ্গেল পাস।", en: "Bitmasks give minimal allocation and crystal-clear box mapping." },
      rows: [{ label: "Bitmask Pass", time: "O(1)", space: "O(1)", bestWhen: { bn: "সকল 9×9 যাচাই", en: "All 9×9 boards" }, verdict: { bn: "সেরা", en: "Optimal" } }],
    },
    pitfalls: [{ bn: "বক্স ইনডেক্সে `(r/3)*3 + (c/3)` না লিখে `r/3 + c/3` লিখলে আলাদা বক্সগুলো একসাথে মিলে যায়!", en: "Remember to multiply row-box index by 3 so boxes map 0..8 uniquely." }],
    entryFn: "isValidSudoku",
    starterCode: {
      js: `function isValidSudoku(board) {\n  // return true if board rules hold\n}`,
      csharp: `public static bool IsValidSudoku(char[][] board) { return true; }`,
      c: `int is_valid_sudoku(const char board[9][9]) { return 1; }`,
      rust: `pub fn is_valid_sudoku(board: &[[char; 9]; 9]) -> bool { true }`,
    },
    testCases: [
      { id: "vs-1", inputDisplay: "Standard valid board", argsJson: "[[[\"5\",\"3\",\".\",\".\",\"7\",\".\",\".\",\".\",\".\"],[\"6\",\".\",\".\",\"1\",\"9\",\"5\",\".\",\".\",\".\"],[\".\",\"9\",\"8\",\".\",\".\",\".\",\".\",\"6\",\".\"],[\"8\",\".\",\".\",\".\",\"6\",\".\",\".\",\".\",\"3\"],[\"4\",\".\",\".\",\"8\",\".\",\"3\",\".\",\".\",\"1\"],[\"7\",\".\",\".\",\".\",\"2\",\".\",\".\",\".\",\"6\"],[\".\",\"6\",\".\",\".\",\".\",\".\",\"2\",\"8\",\".\"],[\".\",\".\",\".\",\"4\",\"1\",\"9\",\".\",\".\",\"5\"],[\".\",\".\",\".\",\".\",\"8\",\".\",\".\",\"7\",\"9\"]]]", expectedJson: "true" },
      { id: "vs-2", inputDisplay: "Duplicate in col 0 (8)", argsJson: "[[[\"8\",\"3\",\".\",\".\",\"7\",\".\",\".\",\".\",\".\"],[\"6\",\".\",\".\",\"1\",\"9\",\"5\",\".\",\".\",\".\"],[\".\",\"9\",\"8\",\".\",\".\",\".\",\".\",\"6\",\".\"],[\"8\",\".\",\".\",\".\",\"6\",\".\",\".\",\".\",\"3\"],[\"4\",\".\",\".\",\"8\",\".\",\"3\",\".\",\".\",\"1\"],[\"7\",\".\",\".\",\".\",\"2\",\".\",\".\",\".\",\"6\"],[\".\",\"6\",\".\",\".\",\".\",\".\",\"2\",\"8\",\".\"],[\".\",\".\",\".\",\"4\",\"1\",\"9\",\".\",\".\",\"5\"],[\".\",\".\",\".\",\".\",\"8\",\".\",\".\",\"7\",\"9\"]]]", expectedJson: "false" },
      { id: "vs-3", inputDisplay: "Duplicate in 3×3 box", argsJson: "[[[\"5\",\"3\",\".\",\".\",\"7\",\".\",\".\",\".\",\".\"],[\"6\",\"5\",\".\",\".\",\".\",\".\",\".\",\".\",\".\"],[\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\"],[\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\"],[\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\"],[\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\"],[\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\"],[\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\"],[\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\"]]]", expectedJson: "false" },
      { id: "vs-4", inputDisplay: "All empty dots", argsJson: "[[[\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\"],[\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\"],[\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\"],[\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\"],[\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\"],[\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\"],[\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\"],[\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\"],[\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\"]]]", expectedJson: "true" },
      { id: "vs-5", inputDisplay: "Duplicate in row 0", argsJson: "[[[\"1\",\".\",\".\",\".\",\".\",\".\",\".\",\".\",\"1\"],[\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\"],[\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\"],[\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\"],[\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\"],[\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\"],[\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\"],[\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\"],[\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\",\".\"]]]", expectedJson: "false" },
    ],
  },

  // #76 three-sum-zero
  {
    slug: "three-sum-zero",
    number: 76,
    patternId: "two-pointers",
    difficulty: "Medium",
    rating: 1300,
    title: { bn: "তিনটি সংখ্যার যোগফল শূন্য (3Sum)", en: "3Sum (Zero-Sum Triplets)" },
    summary: {
      bn: "সর্ট + Two Pointers ব্যবহার করে ডুপ্লিকেটমুক্ত সব `[a, b, c]` ট্রিপলেট বের করো যেন `a + b + c == 0`।",
      en: "Sort and sweep with Two Pointers to find all unique triplets summing to zero in O(n²) time.",
    },
    statement: [
      { bn: "একটি পূর্ণসংখ্যার অ্যারে `nums` দেওয়া আছে। সবগুলো **অনন্য (unique)** ট্রিপলেট `[nums[i], nums[j], nums[k]]` রিটার্ন করো যেন `i != j != k` এবং যোগফল `0` হয়।", en: "Return all unique triplets `[a, b, c]` from `nums` such that `a + b + c === 0` with no duplicate triplets." },
    ],
    examples: [
      { input: "nums = [-1, 0, 1, 2, -1, -4]", output: "[[-1, -1, 2], [-1, 0, 1]]", explanation: { bn: "ডুপ্লিকেট `[-1,0,1]` একবারই রাখা হয়েছে।", en: "Deduplicate sorted triplets cleanly." } },
    ],
    constraints: ["3 <= nums.length <= 3000", "-10^5 <= nums[i] <= 10^5"],
    hints: [
      { bn: "প্রথমে অ্যারেটি ছোট → বড় সর্ট করো। তারপর প্রতিটি `i` ফিক্স করে বাকি অংশে Two Sum II চালাও!", en: "Sort first, fix `i`, then run two pointers `l` and `r` on the suffix." },
      { bn: "ডুপ্লিকেট এড়াতে `i`, `l` ও `r` তিনটি জায়গাতেই সমান মান স্কিপ করো।", en: "Skip adjacent duplicates for `i`, `l`, and `r`." },
    ],
    breakdown: [
      { bn: "`nums[i] > 0` হলে আর কোনো ট্রিপলেটের যোগফল `0` হতে পারে না — দ্রুত `break` করো!", en: "Break early once `nums[i] > 0` since remaining values are positive." },
    ],
    approaches: [
      {
        id: "optimal",
        label: { bn: "Sort + Two Pointers", en: "Sort & Two Pointers" },
        badge: "Optimal",
        intuition: { bn: "সর্ট করলে ডুপ্লিকেট বাদ দেওয়া ও লিনিয়ার পেয়ার খোঁজা দুটোই সহজ হয়।", en: "Sorting enables O(n) pair sweeps and O(1) duplicate skipping." },
        steps: [
          { bn: "`nums` অ্যাসেন্ডিং সর্ট করো।", en: "Sort ascending." },
          { bn: "`l = i+1, r = n-1` চালিয়ে যোগফল `0` পেলে সেভ করে উভয় পয়েন্টার ডুপ্লিকেট পার করো।", en: "Shrink window and skip identical values on match." },
        ],
        timeComplexity: "O(n^2)",
        spaceComplexity: "O(1)",
        timeExplain: { bn: "আউটার লুপ × লিনিয়ার Two Pointers।", en: "Outer loop × linear pointer scan." },
        spaceExplain: { bn: "আউটপুট বাদে ধ্রুবক মেমরি।", en: "Constant extra pointers." },
        pros: { bn: "ক্লাসিক ইন্টারভিউ স্ট্যান্ডার্ড (TutorialsPoint #6)।", en: "Classic FAANG & TutorialsPoint #6 standard." },
        cons: { bn: "ইনপুট অ্যারে মিউটেট হয়।", en: "Copies/sorts the input array." },
        code: {
          js: `function threeSumZero(nums) {\n  const a = [...nums].sort((x, y) => x - y);\n  const res = [];\n  for (let i = 0; i < a.length - 2; i++) {\n    if (a[i] > 0) break;\n    if (i > 0 && a[i] === a[i - 1]) continue;\n    let l = i + 1, r = a.length - 1;\n    while (l < r) {\n      const sum = a[i] + a[l] + a[r];\n      if (sum < 0) l++;\n      else if (sum > 0) r--;\n      else {\n        res.push([a[i], a[l], a[r]]);\n        l++; r--;\n        while (l < r && a[l] === a[l - 1]) l++;\n        while (l < r && a[r] === a[r + 1]) r--;\n      }\n    }\n  }\n  return res;\n}`,
          csharp: `public static IList<IList<int>> ThreeSum(int[] nums) {\n    Array.Sort(nums);\n    var res = new List<IList<int>>();\n    for (int i = 0; i < nums.Length - 2 && nums[i] <= 0; i++) {\n        if (i > 0 && nums[i] == nums[i - 1]) continue;\n        int l = i + 1, r = nums.Length - 1;\n        while (l < r) {\n            int s = nums[i] + nums[l] + nums[r];\n            if (s < 0) l++; else if (s > 0) r--;\n            else {\n                res.Add(new List<int> { nums[i], nums[l], nums[r] });\n                l++; r--;\n                while (l < r && nums[l] == nums[l - 1]) l++;\n                while (l < r && nums[r] == nums[r + 1]) r--;\n            }\n        }\n    }\n    return res;\n}`,
          c: `// Sort with qsort, then fix i and sweep l/r while skipping adjacent equal values.`,
          rust: `pub fn three_sum(mut a: Vec<i32>) -> Vec<Vec<i32>> {\n    a.sort_unstable();\n    let mut res = Vec::new();\n    let n = a.len();\n    for i in 0..n.saturating_sub(2) {\n        if a[i] > 0 { break; }\n        if i > 0 && a[i] == a[i - 1] { continue; }\n        let (mut l, mut r) = (i + 1, n - 1);\n        while l < r {\n            match (a[i] + a[l] + a[r]).cmp(&0) {\n                std::cmp::Ordering::Less => l += 1,\n                std::cmp::Ordering::Greater => r -= 1,\n                std::cmp::Ordering::Equal => {\n                    res.push(vec![a[i], a[l], a[r]]);\n                    l += 1; r -= 1;\n                    while l < r && a[l] == a[l - 1] { l += 1; }\n                    while l < r && a[r] == a[r + 1] { r -= 1; }\n                }\n            }\n        }\n    }\n    res\n}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: { bn: "Sort + Two Pointers হলো `3Sum`-এর স্ট্যান্ডার্ড সমাধান।", en: "Sort + Two Pointers avoids Set deduplication overhead cleanly." },
      rows: [{ label: "Sort + Two Pointers", time: "O(n^2)", space: "O(1)", bestWhen: { bn: "ডুপ্লিকেটমুক্ত ট্রিপলেট", en: "All 3Sum interviews" }, verdict: { bn: "সেরা", en: "Optimal" } }],
    },
    pitfalls: [{ bn: "JS-এ `.sort()` ডিফল্টভাবে স্ট্রিং হিসেবে সর্ট করে (`-1, -4, 1`)! সর্বদা `(x, y) => x - y` দাও।", en: "JavaScript's default `.sort()` is lexicographical — always pass `(x, y) => x - y`!" }],
    entryFn: "threeSumZero",
    starterCode: {
      js: `function threeSumZero(nums) {\n  // return sorted unique triplets summing to 0\n}`,
      csharp: `public static IList<IList<int>> ThreeSum(int[] nums) { return new List<IList<int>>(); }`,
      c: `// Sort nums then sweep l/r skipping duplicates`,
      rust: `pub fn three_sum(nums: Vec<i32>) -> Vec<Vec<i32>> { vec![] }`,
    },
    testCases: [
      { id: "3s-1", inputDisplay: "[-1,0,1,2,-1,-4]", argsJson: "[[-1,0,1,2,-1,-4]]", expectedJson: "[[-1,-1,2],[-1,0,1]]" },
      { id: "3s-2", inputDisplay: "[0,1,1]", argsJson: "[[0,1,1]]", expectedJson: "[]" },
      { id: "3s-3", inputDisplay: "[0,0,0,0]", argsJson: "[[0,0,0,0]]", expectedJson: "[[0,0,0]]" },
      { id: "3s-4", inputDisplay: "[-2,0,1,1,2]", argsJson: "[[-2,0,1,1,2]]", expectedJson: "[[-2,0,2],[-2,1,1]]" },
      { id: "3s-5", inputDisplay: "[-4,-2,-2,-2,0,1,2,2,2,3,3,4,4,6,6]", argsJson: "[[-4,-2,-2,-2,0,1,2,2,2,3,3,4,4,6,6]]", expectedJson: "[[-4,-2,6],[-4,0,4],[-4,1,3],[-4,2,2],[-2,-2,4],[-2,0,2]]" },
    ],
  },

  // #77 sort-colors-dutch-flag
  {
    slug: "sort-colors-dutch-flag",
    number: 77,
    patternId: "two-pointers",
    difficulty: "Medium",
    rating: 1150,
    title: { bn: "তিনটি রঙ সর্ট (Dutch National Flag)", en: "Sort Colors (Dutch National Flag)" },
    summary: {
      bn: "বিল্ট-ইন সর্ট ছাড়াই এক পাসে ও `O(1)` স্পেসে `0`, `1`, ও `2` যুক্ত অ্যারে সাজিয়ে রিটার্ন করো।",
      en: "Sort an array containing only `0`, `1`, and `2` in a single pass and O(1) space using Dijkstra's Dutch National Flag pointers.",
    },
    statement: [
      { bn: "`nums` অ্যারেতে কেবল `0` (লাল), `1` (সাদা) ও `2` (নীল) আছে। লাইব্রেরি সর্ট ছাড়া একক লিনিয়ার পাসে সাজিয়ে অ্যারেটি রিটার্ন করো।", en: "Given an array of `0`s, `1`s, and `2`s, sort it in-place in one pass using `O(1)` extra space and return it." },
    ],
    examples: [
      { input: "nums = [2, 0, 2, 1, 1, 0]", output: "[0, 0, 1, 1, 2, 2]", explanation: { bn: "সব `0` বামে, `1` মাঝে, `2` ডানে।", en: "Three-way partition groups all 0s, 1s, and 2s." } },
    ],
    constraints: ["1 <= nums.length <= 10^5", "nums[i] in {0, 1, 2}"],
    hints: [
      { bn: "তিনটি পয়েন্টার: `low`, `mid`, `high`। `nums[mid] === 2` হলে সোয়াপ করার পর **`mid++` করবে না!**", en: "When swapping `nums[mid]` with `nums[high]`, do NOT increment `mid` because the incoming element hasn't been inspected yet." },
    ],
    breakdown: [
      { bn: "Invariant: `[0..low-1]=0`, `[low..mid-1]=1`, `[mid..high]=unknown`, `[high+1..n-1]=2`।", en: "Maintain four contiguous zones in one sweep." },
    ],
    approaches: [
      {
        id: "optimal",
        label: { bn: "Dutch National Flag (3-Pointer)", en: "3-Way Partition (One Pass)" },
        badge: "Optimal",
        intuition: { bn: "`mid` দিয়ে স্ক্যান করে `0` বামে ও `2` ডানে পাঠাও।", en: "Push `0` left and `2` right around the `1` band." },
        steps: [
          { bn: "`0`: swap `(low, mid)`, দুটোই `++`।", en: "If `0`, swap with `low`, advance both `low` and `mid`." },
          { bn: "`1`: শুধু `mid++`। `2`: swap `(mid, high)`, শুধু `high--`।", en: "If `1`, advance `mid`; if `2`, swap with `high` and decrement `high`." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(1)",
        timeExplain: { bn: "প্রতি পদে অজানা অঞ্চল কমে।", en: "Single linear sweep." },
        spaceExplain: { bn: "৩টি ইন্টিজার পয়েন্টার।", en: "In-place 3 pointers." },
        pros: { bn: "একক পাস ও জিরো অ্যালোকেশন।", en: "True one-pass O(1) partition." },
        cons: { bn: "শুধু ৩টি ভিন্ন মানের জন্য।", en: "Tailored to 3-value domains." },
        code: {
          js: `function sortColorsDutchFlag(nums) {\n  const a = [...nums];\n  let low = 0, mid = 0, high = a.length - 1;\n  while (mid <= high) {\n    if (a[mid] === 0) {\n      [a[low], a[mid]] = [a[mid], a[low]];\n      low++; mid++;\n    } else if (a[mid] === 1) {\n      mid++;\n    } else {\n      [a[mid], a[high]] = [a[high], a[mid]];\n      high--;\n    }\n  }\n  return a;\n}`,
          csharp: `public static int[] SortColors(int[] a) {\n    int low = 0, mid = 0, high = a.Length - 1;\n    while (mid <= high) {\n        if (a[mid] == 0) { (a[low], a[mid]) = (a[mid], a[low]); low++; mid++; }\n        else if (a[mid] == 1) mid++;\n        else { (a[mid], a[high]) = (a[high], a[mid]); high--; }\n    }\n    return a;\n}`,
          c: `void sort_colors(int *a, int n) {\n    int low=0, mid=0, high=n-1;\n    while (mid <= high) {\n        if (a[mid]==0) { int t=a[low]; a[low++]=a[mid]; a[mid++]=t; }\n        else if (a[mid]==1) mid++;\n        else { int t=a[mid]; a[mid]=a[high]; a[high--]=t; }\n    }\n}`,
          rust: `pub fn sort_colors(a: &mut [i32]) {\n    let (mut low, mut mid, mut high) = (0usize, 0usize, a.len());\n    while mid < high {\n        match a[mid] {\n            0 => { a.swap(low, mid); low += 1; mid += 1; }\n            1 => mid += 1,\n            _ => { high -= 1; a.swap(mid, high); }\n        }\n    }\n}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: { bn: "৩-পয়েন্টার পার্টিশন কুইকসর্টের মূল ভিত্তিও বটে।", en: "Core building block behind 3-way quicksort." },
      rows: [{ label: "Dutch Flag 1-Pass", time: "O(n)", space: "O(1)", bestWhen: { bn: "৩-মান ইন-প্লেস সর্ট", en: "3-value in-place sort" }, verdict: { bn: "সেরা", en: "Optimal" } }],
    },
    pitfalls: [{ bn: "`a[mid] === 2` সোয়াপ করে `mid++` করলে নতুন আসা `0` বা `2` বাদ পড়ে যায়!", en: "Incrementing `mid` after swapping with `high` skips inspecting the swapped element." }],
    entryFn: "sortColorsDutchFlag",
    starterCode: {
      js: `function sortColorsDutchFlag(nums) {\n  // return sorted array of 0, 1, 2\n}`,
      csharp: `public static int[] SortColors(int[] nums) { return nums; }`,
      c: `void sort_colors(int *nums, int n) {}`,
      rust: `pub fn sort_colors(nums: &mut [i32]) {}`,
    },
    testCases: [
      { id: "sc-1", inputDisplay: "[2,0,2,1,1,0]", argsJson: "[[2,0,2,1,1,0]]", expectedJson: "[0,0,1,1,2,2]" },
      { id: "sc-2", inputDisplay: "[2,0,1]", argsJson: "[[2,0,1]]", expectedJson: "[0,1,2]" },
      { id: "sc-3", inputDisplay: "[0]", argsJson: "[[0]]", expectedJson: "[0]" },
      { id: "sc-4", inputDisplay: "[2,2,0,0]", argsJson: "[[2,2,0,0]]", expectedJson: "[0,0,2,2]" },
      { id: "sc-5", inputDisplay: "[1,2,0,1,2,0,1]", argsJson: "[[1,2,0,1,2,0,1]]", expectedJson: "[0,0,1,1,1,2,2]" },
    ],
  },

  // #78 permutation-in-string
  {
    slug: "permutation-in-string",
    number: 78,
    patternId: "sliding-window",
    difficulty: "Medium",
    rating: 1250,
    title: { bn: "স্ট্রিংয়ে পার্মুটেশন খোঁজা", en: "Permutation in String" },
    summary: {
      bn: "ফিক্সড-সাইজ Sliding Window ও ২৬-লেটার ফ্রিকোয়েন্সি অ্যারে দিয়ে `s2`-এর ভেতরে `s1`-এর কোনো অ্যানাগ্রাম আছে কি না বের করো।",
      en: "Check in O(n) whether `s2` contains any permutation of `s1` using a fixed-width sliding window and a `matches` counter.",
    },
    statement: [
      { bn: "দুটি লোয়ারকেস ইংরেজি স্ট্রিং `s1` ও `s2` দেওয়া আছে। `s2`-এর কোনো সাবস্ট্রিং `s1`-এর পার্মুটেশন (অ্যানাগ্রাম) হলে `true`, নইলে `false` রিটার্ন করো।", en: "Return `true` if `s2` contains a contiguous substring that is a permutation of `s1`, else `false`." },
    ],
    examples: [
      { input: "s1 = \"ab\", s2 = \"eidbaooo\"", output: "true", explanation: { bn: "`\"ba\"` হলো `\"ab\"`-এর পার্মুটেশন।", en: "`\"ba\"` is a permutation of `\"ab\"`." } },
    ],
    constraints: ["1 <= s1.length, s2.length <= 10^4", "lowercase English letters only"],
    hints: [
      { bn: "প্রতি পদে ২৬টি লেটার লুপ না করে একটি `matches` কাউন্টার রাখো (`0..26`)।", en: "Maintain a `matches` counter tracking how many of the 26 counts agree." },
    ],
    breakdown: [
      { bn: "`s1.length > s2.length` হলে শুরুতেই `false` রিটার্ন করো।", en: "Short-circuit immediately if `s1.length > s2.length`." },
    ],
    approaches: [
      {
        id: "optimal",
        label: { bn: "Fixed Sliding Window + Matches", en: "O(n) Sliding Window" },
        badge: "Optimal",
        intuition: { bn: "ডানে ১ অক্ষর যোগ ও বামে ১ অক্ষর বাদ দিয়ে `matches === 26` চেক করো।", en: "Slide window width `|s1|` updating only the entering and exiting character counts." },
        steps: [
          { bn: "প্রথম `s1.length` অক্ষর দিয়ে `c1` ও `c2` পূরণ করে `matches` গোনো।", en: "Seed both 26-slot frequency arrays and initial match count." },
          { bn: "প্রতি স্লাইডে ডান অক্ষর বাড়াও ও বাম অক্ষর কমাও।", en: "Increment right char, decrement left char, update `matches` in O(1)." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(1)",
        timeExplain: { bn: "ফিক্সড ২৬ বর্ণমালা, তাই পুরোপুরি `O(n)`।", en: "Constant alphabet keeps every slide O(1)." },
        spaceExplain: { bn: "মাত্র দুটি ২৬-ঘরের অ্যারে।", en: "Two fixed 26-int arrays." },
        pros: { bn: "কোনো সর্টিং বা হ্যাশ-ম্যাপ লাগে না।", en: "Blazing fast, zero sorting overhead." },
        cons: { bn: "Unicode-এর জন্য `Map` লাগবে।", en: "Use a hash map for arbitrary Unicode." },
        code: {
          js: `function permutationInString(s1, s2) {\n  if (s1.length > s2.length) return false;\n  const c1 = new Int32Array(26), c2 = new Int32Array(26);\n  for (let i = 0; i < s1.length; i++) {\n    c1[s1.charCodeAt(i) - 97]++;\n    c2[s2.charCodeAt(i) - 97]++;\n  }\n  let matches = 0;\n  for (let i = 0; i < 26; i++) if (c1[i] === c2[i]) matches++;\n  for (let r = s1.length; r < s2.length; r++) {\n    if (matches === 26) return true;\n    const ri = s2.charCodeAt(r) - 97;\n    c2[ri]++;\n    if (c2[ri] === c1[ri]) matches++;\n    else if (c2[ri] === c1[ri] + 1) matches--;\n    const li = s2.charCodeAt(r - s1.length) - 97;\n    c2[li]--;\n    if (c2[li] === c1[li]) matches++;\n    else if (c2[li] === c1[li] - 1) matches--;\n  }\n  return matches === 26;\n}`,
          csharp: `public static bool CheckInclusion(string s1, string s2) {\n    if (s1.Length > s2.Length) return false;\n    int[] c1 = new int[26], c2 = new int[26];\n    for (int i = 0; i < s1.Length; i++) { c1[s1[i]-'a']++; c2[s2[i]-'a']++; }\n    int m = 0; for (int i = 0; i < 26; i++) if (c1[i] == c2[i]) m++;\n    for (int r = s1.Length; r < s2.Length; r++) {\n        if (m == 26) return true;\n        int ri = s2[r]-'a'; c2[ri]++; if (c2[ri]==c1[ri]) m++; else if (c2[ri]==c1[ri]+1) m--;\n        int li = s2[r-s1.Length]-'a'; c2[li]--; if (c2[li]==c1[li]) m++; else if (c2[li]==c1[li]-1) m--;\n    }\n    return m == 26;\n}`,
          c: `#include <string.h>\nint check_inclusion(const char *s1, const char *s2) {\n    int n1=(int)strlen(s1), n2=(int)strlen(s2); if (n1>n2) return 0;\n    int c1[26]={0}, c2[26]={0}, m=0;\n    for (int i=0;i<n1;i++){ c1[s1[i]-'a']++; c2[s2[i]-'a']++; }\n    for (int i=0;i<26;i++) if (c1[i]==c2[i]) m++;\n    for (int r=n1;r<n2;r++) {\n        if (m==26) return 1;\n        int ri=s2[r]-'a'; c2[ri]++; if (c2[ri]==c1[ri]) m++; else if (c2[ri]==c1[ri]+1) m--;\n        int li=s2[r-n1]-'a'; c2[li]--; if (c2[li]==c1[li]) m++; else if (c2[li]==c1[li]-1) m--;\n    }\n    return m==26;\n}`,
          rust: `pub fn check_inclusion(s1: &str, s2: &str) -> bool {\n    let (b1, b2) = (s1.as_bytes(), s2.as_bytes());\n    if b1.len() > b2.len() { return false; }\n    let (mut c1, mut c2) = ([0i32; 26], [0i32; 26]);\n    for i in 0..b1.len() { c1[(b1[i]-b'a') as usize]+=1; c2[(b2[i]-b'a') as usize]+=1; }\n    let mut m = (0..26).filter(|&i| c1[i]==c2[i]).count();\n    for r in b1.len()..b2.len() {\n        if m == 26 { return true; }\n        let ri = (b2[r]-b'a') as usize; c2[ri]+=1;\n        if c2[ri]==c1[ri] { m+=1; } else if c2[ri]==c1[ri]+1 { m-=1; }\n        let li = (b2[r-b1.len()]-b'a') as usize; c2[li]-=1;\n        if c2[li]==c1[li] { m+=1; } else if c2[li]==c1[li]-1 { m-=1; }\n    }\n    m == 26\n}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: { bn: "Matches কাউন্টারসহ ফিক্সড স্লাইডিং উইন্ডো সবচেয়ে ক্লিন।", en: "Fixed sliding window with `matches` achieves true O(n) runtime." },
      rows: [{ label: "Sliding Window + Matches", time: "O(n)", space: "O(1)", bestWhen: { bn: "অ্যানাগ্রাম/পার্মুটেশন", en: "Substring anagrams" }, verdict: { bn: "সেরা", en: "Optimal" } }],
    },
    pitfalls: [{ bn: "লুপ শেষের পর শেষ উইন্ডোর জন্য `return matches === 26;` ভুলে যেও না!", en: "Always check `matches === 26` after the loop ends for the final window." }],
    entryFn: "permutationInString",
    starterCode: {
      js: `function permutationInString(s1, s2) {\n  // return boolean\n}`,
      csharp: `public static bool CheckInclusion(string s1, string s2) { return false; }`,
      c: `int check_inclusion(const char *s1, const char *s2) { return 0; }`,
      rust: `pub fn check_inclusion(s1: &str, s2: &str) -> bool { false }`,
    },
    testCases: [
      { id: "pis-1", inputDisplay: "\"ab\", \"eidbaooo\"", argsJson: "[\"ab\",\"eidbaooo\"]", expectedJson: "true" },
      { id: "pis-2", inputDisplay: "\"ab\", \"eidboaoo\"", argsJson: "[\"ab\",\"eidboaoo\"]", expectedJson: "false" },
      { id: "pis-3", inputDisplay: "\"abc\", \"ab\"", argsJson: "[\"abc\",\"ab\"]", expectedJson: "false" },
      { id: "pis-4", inputDisplay: "\"adc\", \"dcda\"", argsJson: "[\"adc\",\"dcda\"]", expectedJson: "true" },
      { id: "pis-5", inputDisplay: "\"a\", \"a\"", argsJson: "[\"a\",\"a\"]", expectedJson: "true" },
    ],
  },
];
