import type { DsaProblem } from "@/types/content";

export const BATCH2_GROUP_E_PROBLEMS: DsaProblem[] = [
  {
    slug: "non-adjacent-max-loot",
    number: 43,
    patternId: "dp-1d",
    difficulty: "Medium",
    rating: 1200,
    title: {
      bn: "পাশাপাশি-ছাড়া সর্বোচ্চ সংগ্রহ",
      en: "Non-Adjacent Max Loot",
    },
    summary: {
      bn: "অ-ঋণাত্মক সংখ্যার অ্যারে `nums` থেকে কোনো দুটি পাশাপাশি এলিমেন্ট না নিয়ে সর্বোচ্চ কত যোগফল পাওয়া যায় তা `O(n)` সময়ে ও `O(1)` স্পেসে নির্ণয় করুন।",
      en: "Given a non-negative array `nums`, find the maximum sum obtainable without selecting any two adjacent elements in `O(n)` time and `O(1)` space.",
    },
    statement: [
      {
        bn: "একটি সারিতে থাকা প্রতিটি চেকপয়েন্টের রিওয়ার্ড মান `nums` অ্যারেতে দেওয়া আছে (সবগুলো অ-ঋণাত্মক পূর্ণসংখ্যা)। নিয়ম হলো: আপনি পাশাপাশি থাকা দুটি ইনডেক্স (`i` এবং `i + 1`) একসাথে নির্বাচন করতে পারবেন না।",
        en: "Each checkpoint along a row holds a non-negative reward given in `nums`. Rule: you cannot select two adjacent indices (`i` and `i + 1`) together.",
      },
      {
        bn: "এই নিয়ম মেনে আপনি সর্বোচ্চ মোট কত মান সংগ্রহ করতে পারবেন তা রিটার্ন করুন। অ্যারে ফাঁকা (`nums.length === 0`) হলে উত্তর `0`।",
        en: "Return the maximum total reward you can collect under this constraint. If `nums` is empty, return `0`.",
      },
    ],
    examples: [
      {
        input: "nums = [2,7,9,3,1]",
        output: "12",
        explanation: {
          bn: "ইনডেক্স `0`, `2` ও `4` বেছে নিলে মোট যোগফল `2 + 9 + 1 = 12`, যা সর্বোচ্চ।",
          en: "Picking indices `0`, `2`, and `4` yields `2 + 9 + 1 = 12`, the maximum possible.",
        },
      },
      {
        input: "nums = [4,1,1,4,2,1,9,3]",
        output: "17",
        explanation: {
          bn: "ইনডেক্স `0`, `3` ও `6` বেছে নিলে যোগফল `4 + 4 + 9 = 17`। এখানে মাঝে দুইটি ঘর বাদ দেওয়া বেশি লাভজনক।",
          en: "Picking indices `0`, `3`, and `6` gives `4 + 4 + 9 = 17`; skipping two consecutive elements pays off.",
        },
      },
    ],
    constraints: [
      "0 <= nums.length <= 10^4",
      "0 <= nums[i] <= 10^4",
    ],
    hints: [
      {
        bn: "প্রতিটি ইনডেক্স `i`-তে দুটি সিদ্ধান্ত থাকে: `nums[i]` নিলে `i - 2` পর্যন্ত সেরা মান যোগ হবে, অথবা বাদ দিলে `i - 1` পর্যন্ত সেরা মান থাকবে।",
        en: "At each index `i`, either take `nums[i]` plus the best up to `i - 2`, or skip it and keep the best up to `i - 1`.",
      },
      {
        bn: "রিকারেন্স: `dp[i] = max(dp[i - 1], dp[i - 2] + nums[i])`।",
        en: "Recurrence: `dp[i] = max(dp[i - 1], dp[i - 2] + nums[i])`.",
      },
      {
        bn: "যেহেতু শুধু আগের দুটি মান (`prev2`, `prev1`) লাগে, তাই পুরো DP অ্যারে বাদ দিয়ে `O(1)` স্পেসে সমাধান করুন।",
        en: "Because only the last two states (`prev2`, `prev1`) are needed, drop the array for `O(1)` space.",
      },
    ],
    breakdown: [
      {
        bn: "স্টেট সংজ্ঞায়িত করুন: `dp[i]` হলো `0..i` অংশ থেকে পাশাপাশি-ছাড়া সর্বোচ্চ যোগফল।",
        en: "Define state: `dp[i]` is the maximum non-adjacent sum achievable within prefix `0..i`.",
      },
      {
        bn: "ট্রানজিশন: বর্তমান উপাদান নিলে `nums[i] + prev2`, না নিলে `prev1` — দুটির মধ্যে বড় মানটি রাখুন।",
        en: "Transition: compare taking (`nums[i] + prev2`) vs skipping (`prev1`) and keep the larger.",
      },
      {
        bn: "এজ কেস: `nums` ফাঁকা হলে `0` এবং এক উপাদান হলে `nums[0]` রিটার্ন হয় — লুপ শুরু করুন `prev2 = 0, prev1 = 0` থেকে।",
        en: "Edge cases: starting with `prev2 = 0, prev1 = 0` naturally handles empty (`0`) and single-element arrays.",
      },
    ],
    approaches: [
      {
        id: "brute-recursion",
        label: {
          bn: "সরাসরি রিকার্সন (Brute Force)",
          en: "Plain Recursion",
        },
        badge: "Brute Force",
        intuition: {
          bn: "প্রতিটি ইনডেক্সে নিয়ে যাওয়া (`i + 2`) ও বাদ দেওয়া (`i + 1`) — দুটি শাখা পরীক্ষা করে সর্বোচ্চ যোগফল নিই। একই সাবপ্রবলেম বারবার হিসাব হয়।",
          en: "Explore both choices recursively at every index: take (`i + 2`) or skip (`i + 1`). Recomputes overlapping subproblems.",
        },
        steps: [
          { bn: "`bestFrom(i)` লিখুন; `i >= n` হলে `0` রিটার্ন করে।", en: "Write `bestFrom(i)` returning `0` when `i >= n`." },
          { bn: "`take = nums[i] + bestFrom(i + 2)` ও `skip = bestFrom(i + 1)` বের করুন।", en: "Compute `take = nums[i] + bestFrom(i + 2)` and `skip = bestFrom(i + 1)`." },
          { bn: "`max(take, skip)` রিটার্ন করুন এবং `bestFrom(0)` কল করুন।", en: "Return `max(take, skip)` starting from `bestFrom(0)`." },
        ],
        timeComplexity: "O(2^n)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "প্রতি ধাপে দুটি রিকার্সিভ শাখা তৈরি হয়।",
          en: "Branching factor of 2 without memoization.",
        },
        spaceExplain: {
          bn: "কল-স্ট্যাকের সর্বোচ্চ গভীরতা `n`।",
          en: "Recursion stack grows up to depth `n`.",
        },
        pros: {
          bn: "নেওয়া বনাম বাদ দেওয়ার সিদ্ধান্ত সরাসরি প্রকাশ পায়।",
          en: "Directly expresses the take-or-skip decision.",
        },
        cons: {
          bn: "বড় ইনপুটে এক্সপোনেনশিয়াল সময়ের কারণে টাইমআউট হয়।",
          en: "Exponential runtime times out on larger arrays.",
        },
        code: {
          js: `function maxNonAdjacent(nums) {
  function bestFrom(i) {
    if (i >= nums.length) return 0;
    const take = nums[i] + bestFrom(i + 2);
    const skip = bestFrom(i + 1);
    return Math.max(take, skip);
  }
  return bestFrom(0);
}`,
          csharp: `public int MaxNonAdjacent(int[] nums) {
    int BestFrom(int i) {
        if (i >= nums.Length) return 0;
        int take = nums[i] + BestFrom(i + 2);
        int skip = BestFrom(i + 1);
        return Math.Max(take, skip);
    }
    return BestFrom(0);
}`,
          c: `static int maxInt(int a, int b) { return a > b ? a : b; }

static int bestFrom(const int *nums, int n, int i) {
    if (i >= n) return 0;
    int take = nums[i] + bestFrom(nums, n, i + 2);
    int skip = bestFrom(nums, n, i + 1);
    return maxInt(take, skip);
}

int maxNonAdjacent(const int *nums, int n) {
    return bestFrom(nums, n, 0);
}`,
          rust: `pub fn max_non_adjacent(nums: &[i32]) -> i32 {
    fn best_from(nums: &[i32], i: usize) -> i32 {
        if i >= nums.len() { return 0; }
        let take = nums[i] + best_from(nums, i + 2);
        let skip = best_from(nums, i + 1);
        take.max(skip)
    }
    best_from(nums, 0)
}`,
        },
      },
      {
        id: "better-dp-array",
        label: {
          bn: "বটম-আপ DP অ্যারে",
          en: "Bottom-Up DP Array",
        },
        badge: "Better",
        intuition: {
          bn: "প্রতিটি প্রিফিক্সের সেরা মান একবার হিসাব করে `dp` অ্যারেতে সংরক্ষণ করলে ওভারল্যাপিং কল পুরোপুরি দূর হয়।",
          en: "Tabulate each prefix's optimal sum once so overlapping subproblems are never recomputed.",
        },
        steps: [
          { bn: "`n === 0` হলে `0`, `n === 1` হলে `nums[0]` রিটার্ন করুন।", en: "Handle empty (`0`) and single-element (`nums[0]`) arrays." },
          { bn: "`dp[0] = nums[0]`, `dp[1] = max(nums[0], nums[1])` সেট করুন।", en: "Seed `dp[0] = nums[0]` and `dp[1] = max(nums[0], nums[1])`." },
          { bn: "`i = 2..n-1`: `dp[i] = max(dp[i-1], dp[i-2] + nums[i])`।", en: "Fill `dp[i] = max(dp[i-1], dp[i-2] + nums[i])` left to right." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "একটি লিনিয়ার লুপেই পুরো অ্যারে সমাধান হয়।",
          en: "Single linear pass over the array.",
        },
        spaceExplain: {
          bn: "`n` আকারের DP টেবিল বরাদ্দ করা হয়।",
          en: "Allocates a DP array of length `n`.",
        },
        pros: {
          bn: "সহজে কোন কোন ইনডেক্স নেওয়া হয়েছে তা ট্র্যাক করা যায়।",
          en: "Easy to inspect and reconstruct the chosen indices.",
        },
        cons: {
          bn: "শুধু সর্বোচ্চ মান দরকার হলে অতিরিক্ত `O(n)` মেমরি অপচয় হয়।",
          en: "Uses `O(n)` memory when only the last two states are needed.",
        },
        code: {
          js: `function maxNonAdjacent(nums) {
  const n = nums.length;
  if (n === 0) return 0;
  if (n === 1) return nums[0];
  const dp = new Array(n);
  dp[0] = nums[0];
  dp[1] = Math.max(nums[0], nums[1]);
  for (let i = 2; i < n; i++) {
    dp[i] = Math.max(dp[i - 1], dp[i - 2] + nums[i]);
  }
  return dp[n - 1];
}`,
          csharp: `public int MaxNonAdjacent(int[] nums) {
    int n = nums.Length;
    if (n == 0) return 0;
    if (n == 1) return nums[0];
    var dp = new int[n];
    dp[0] = nums[0];
    dp[1] = Math.Max(nums[0], nums[1]);
    for (int i = 2; i < n; i++) {
        dp[i] = Math.Max(dp[i - 1], dp[i - 2] + nums[i]);
    }
    return dp[n - 1];
}`,
          c: `#include <stdlib.h>

static int maxInt(int a, int b) { return a > b ? a : b; }

int maxNonAdjacent(const int *nums, int n) {
    if (n <= 0) return 0;
    if (n == 1) return nums[0];
    int *dp = malloc((size_t)n * sizeof(int));
    if (!dp) return 0;
    dp[0] = nums[0];
    dp[1] = maxInt(nums[0], nums[1]);
    for (int i = 2; i < n; i++) {
        dp[i] = maxInt(dp[i - 1], dp[i - 2] + nums[i]);
    }
    int ans = dp[n - 1];
    free(dp);
    return ans;
}`,
          rust: `pub fn max_non_adjacent(nums: &[i32]) -> i32 {
    let n = nums.len();
    if n == 0 { return 0; }
    if n == 1 { return nums[0]; }
    let mut dp = vec![0; n];
    dp[0] = nums[0];
    dp[1] = nums[0].max(nums[1]);
    for i in 2..n {
        dp[i] = dp[i - 1].max(dp[i - 2] + nums[i]);
    }
    dp[n - 1]
}`,
        },
      },
      {
        id: "optimal-rolling",
        label: {
          bn: "রোলিং ২-ভ্যারিয়েবল DP",
          en: "Rolling O(1) Space DP",
        },
        badge: "Optimal",
        intuition: {
          bn: "`dp[i]` বের করতে কেবল `prev1` (`dp[i - 1]`) এবং `prev2` (`dp[i - 2]`) দরকার। তাই দুটি ভ্যারিয়েবল সামনে স্লাইড করলেই `O(1)` স্পেসে সমাধান পাওয়া যায়।",
          en: "Keep only `prev2` (`dp[i - 2]`) and `prev1` (`dp[i - 1]`) and slide them forward across one pass.",
        },
        steps: [
          { bn: "`prev2 = 0`, `prev1 = 0` দিয়ে শুরু করুন।", en: "Initialize `prev2 = 0` and `prev1 = 0`." },
          { bn: "প্রতিটি `val` এর জন্য `cur = max(prev1, prev2 + val)`।", en: "For each `val`, compute `cur = max(prev1, prev2 + val)`." },
          { bn: "`prev2 = prev1`, `prev1 = cur` আপডেট করে শেষে `prev1` রিটার্ন করুন।", en: "Shift `prev2 = prev1`, `prev1 = cur`; return `prev1`." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "প্রতি উপাদানে কনস্ট্যান্ট কাজ করে এক পাসে শেষ।",
          en: "Single pass with constant work per element.",
        },
        spaceExplain: {
          bn: "কেবল ৩টি লোকাল ইন্টিজার — কোনো অতিরিক্ত অ্যারে নেই।",
          en: "Only 3 local variables; zero heap allocation.",
        },
        pros: {
          bn: "সর্বোত্তম সময় ও কনস্ট্যান্ট মেমরি।",
          en: "Optimal time and constant space.",
        },
        cons: {
          bn: "নির্বাচিত ইনডেক্সের তালিকা বের করতে হলে আলাদা DP টেবিল বা প্যারেন্ট অ্যারে লাগবে।",
          en: "Cannot reconstruct exact selected indices without storing history.",
        },
        code: {
          js: `function maxNonAdjacent(nums) {
  let prev2 = 0;
  let prev1 = 0;
  for (const val of nums) {
    const cur = Math.max(prev1, prev2 + val);
    prev2 = prev1;
    prev1 = cur;
  }
  return prev1;
}`,
          csharp: `public int MaxNonAdjacent(int[] nums) {
    int prev2 = 0, prev1 = 0;
    foreach (int val in nums) {
        int cur = Math.Max(prev1, prev2 + val);
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;
}`,
          c: `int maxNonAdjacent(const int *nums, int n) {
    int prev2 = 0, prev1 = 0;
    for (int i = 0; i < n; i++) {
        int take = prev2 + nums[i];
        int cur = prev1 > take ? prev1 : take;
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;
}`,
          rust: `pub fn max_non_adjacent(nums: &[i32]) -> i32 {
    let (mut prev2, mut prev1) = (0, 0);
    for &val in nums {
        let cur = prev1.max(prev2 + val);
        prev2 = prev1;
        prev1 = cur;
    }
    prev1
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "ইন্টারভিউ ও প্রোডাকশন উভয় ক্ষেত্রেই রোলিং ২-ভ্যারিয়েবল DP (`O(n)` / `O(1)`) সর্বোত্তম।",
        en: "Rolling two-variable DP (`O(n)` time, `O(1)` space) is the clean optimal solution.",
      },
      rows: [
        {
          label: "Plain Recursion",
          time: "O(2^n)",
          space: "O(n)",
          bestWhen: { bn: "রিকারেন্স বোঝার জন্য", en: "Understanding the recurrence" },
          verdict: { bn: "অদক্ষ", en: "Too slow" },
        },
        {
          label: "DP Array",
          time: "O(n)",
          space: "O(n)",
          bestWhen: { bn: "নির্বাচিত ইনডেক্স দরকার হলে", en: "Reconstructing chosen indices" },
          verdict: { bn: "ভালো", en: "Good" },
        },
        {
          label: "Rolling DP",
          time: "O(n)",
          space: "O(1)",
          bestWhen: { bn: "শুধু সর্বোচ্চ যোগফল দরকার", en: "Maximum sum only" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "জোড় ইনডেক্সের যোগফল বনাম বিজোড় ইনডেক্সের যোগফল নিলেই হবে — এটি ভুল! `[4, 1, 1, 4]` কেসে মাঝে দুইটি উপাদান বাদ দিয়ে `4 + 4 = 8` পাওয়া যায়।",
        en: "Comparing only even vs odd index sums fails on `[4, 1, 1, 4]`, where skipping two elements gives `8`.",
      },
      {
        bn: "ফাঁকা অ্যারে (`[]`) এবং এক-উপাদানের অ্যারে (`[5]`) আলাদাভাবে যাচাই করা জরুরি।",
        en: "Always handle empty (`[]` -> `0`) and single-element (`[5]` -> `5`) inputs cleanly.",
      },
    ],
    entryFn: "maxNonAdjacent",
    starterCode: {
      js: `function maxNonAdjacent(nums) {
  // Return max sum without picking two adjacent elements
  return 0;
}`,
      csharp: `public class Solution {
    public int MaxNonAdjacent(int[] nums) {
        return 0;
    }
}`,
      c: `int maxNonAdjacent(const int *nums, int n) {
    return 0;
}`,
      rust: `pub fn max_non_adjacent(nums: &[i32]) -> i32 {
    0
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: "[2,7,9,3,1]",
        argsJson: "[[2,7,9,3,1]]",
        expectedJson: "12",
      },
      {
        id: "t2",
        inputDisplay: "[1,2,3,1]",
        argsJson: "[[1,2,3,1]]",
        expectedJson: "4",
      },
      {
        id: "t3",
        inputDisplay: "[5]",
        argsJson: "[[5]]",
        expectedJson: "5",
        explanation: { bn: "একটি উপাদানের এজ কেস।", en: "Single-element edge case." },
      },
      {
        id: "t4",
        inputDisplay: "[]",
        argsJson: "[[]]",
        expectedJson: "0",
        explanation: { bn: "ফাঁকা অ্যারের এজ কেস।", en: "Empty array edge case." },
      },
      {
        id: "t5",
        inputDisplay: "[4,1,1,4,2,1,9,3]",
        argsJson: "[[4,1,1,4,2,1,9,3]]",
        expectedJson: "17",
        explanation: { bn: "পরপর দুটি বাদ দেওয়ার কেস।", en: "Optimal path skips two in a row." },
      },
    ],
    relatedLessonSlug: "problem-solving-big-o",
  },
  {
    slug: "fewest-coins-amount",
    number: 44,
    patternId: "dp-1d",
    difficulty: "Medium",
    rating: 1350,
    title: {
      bn: "সর্বনিম্ন কয়েনে লক্ষ্য পূরণ",
      en: "Fewest Coins for Amount",
    },
    summary: {
      bn: "অসীম সরবরাহের কয়েন মূল্যমান `coins` এবং লক্ষ্য `amount` দেওয়া থাকলে ঠিক ওই যোগফল বানাতে সর্বনিম্ন কয়টি কয়েন লাগবে (অসম্ভব হলে `-1`) নির্ণয় করুন।",
      en: "Given unlimited coin denominations `coins` and a target `amount`, find the minimum number of coins needed to sum to `amount`, or `-1` if impossible.",
    },
    statement: [
      {
        bn: "আপনার কাছে বিভিন্ন ধনাত্মক মূল্যমানের কয়েন আছে (`coins` অ্যারে), এবং প্রতিটি মূল্যমানের কয়েন যত খুশি ততবার ব্যবহার করা যাবে।",
        en: "You are given positive integer coin denominations in `coins`, with unlimited supply of each denomination.",
      },
      {
        bn: "মোট `amount` তৈরি করতে সর্বনিম্ন কতটি কয়েন প্রয়োজন তা রিটার্ন করুন। কোনোভাবেই `amount` তৈরি করা না গেলে `-1` রিটার্ন করুন। (`amount === 0` হলে উত্তর `0`।)",
        en: "Return the fewest coins required to sum exactly to `amount`, or `-1` if no combination works. For `amount === 0`, return `0`.",
      },
    ],
    examples: [
      {
        input: "coins = [1,2,5], amount = 11",
        output: "3",
        explanation: {
          bn: "`5 + 5 + 1 = 11` করতে মাত্র `3` টি কয়েন লাগে।",
          en: "`5 + 5 + 1 = 11` uses `3` coins.",
        },
      },
      {
        input: "coins = [1,3,4], amount = 6",
        output: "2",
        explanation: {
          bn: "গ্রিডিভাবে `4` নিলে `4 + 1 + 1` (৩টি কয়েন) হতো; কিন্তু সঠিক উত্তর `3 + 3 = 6` (২টি কয়েন)।",
          en: "Greedy picks `4 + 1 + 1` (3 coins), whereas optimal is `3 + 3` (2 coins).",
        },
      },
    ],
    constraints: [
      "1 <= coins.length <= 12",
      "1 <= coins[i] <= 10^4",
      "0 <= amount <= 10^4",
    ],
    hints: [
      {
        bn: "সবচেয়ে বড় কয়েন আগে নেওয়া (Greedy) সব সময় কাজ করে না — `[1, 3, 4], amount = 6` দিয়ে যাচাই করুন।",
        en: "Always picking the largest coin (greedy) fails on cases like `coins = [1, 3, 4], amount = 6`.",
      },
      {
        bn: "`dp[a]` হলো `a` যোগফল তৈরির ন্যূনতম কয়েন সংখ্যা। প্রতিটি `c <= a` এর জন্য: `dp[a] = min(dp[a], dp[a - c] + 1)`।",
        en: "Let `dp[a]` be minimum coins to make `a`. For each `c <= a`, relax `dp[a] = min(dp[a], dp[a - c] + 1)`.",
      },
      {
        bn: "`dp` অ্যারেটি `amount + 1` (অর্থাৎ অসম্ভব সেন্টিনেল মান) দিয়ে পূর্ণ করুন এবং `dp[0] = 0` সেট করুন।",
        en: "Initialize `dp` with sentinel `amount + 1` (strictly greater than any valid count) and set `dp[0] = 0`.",
      },
    ],
    breakdown: [
      {
        bn: "লক্ষ্য `a` বানাতে শেষ কয়েনটি যদি `c` হয়, তবে বাকি `a - c` ও ন্যূনতম কয়েনে বানাতে হবে — এটি অপ্টিমাল সাবস্ট্রাকচার।",
        en: "If the last coin used for `a` is `c`, the remaining `a - c` must also use the fewest coins (optimal substructure).",
      },
      {
        bn: "সেন্টিনেল মান হিসেবে `amount + 1` ব্যবহার করুন যাতে কোনো `Infinity` বা ইন্টিজার ওভারফ্লো না ঘটে।",
        en: "Use `amount + 1` as the unreachable sentinel to avoid overflow when adding `1`.",
      },
      {
        bn: "শেষে `dp[amount] > amount` হলে কোনো বৈধ সমাধান নেই, তাই `-1` রিটার্ন করুন।",
        en: "If `dp[amount] > amount` at the end, return `-1`.",
      },
    ],
    approaches: [
      {
        id: "brute-recursion",
        label: {
          bn: "সরাসরি রিকার্সন (Brute Force)",
          en: "Plain Recursion",
        },
        badge: "Brute Force",
        intuition: {
          bn: "প্রতিটি ধাপে প্রতিটি বৈধ কয়েন বিয়োগ করে সব সম্ভাব্য কম্বিনেশন চেষ্টা করি। একই সাব-অ্যামাউন্ট বারবার হিসাব হয়।",
          en: "Try subtracting every denomination recursively until reaching `0` or going negative.",
        },
        steps: [
          { bn: "`rem === 0` হলে `0`, `rem < 0` হলে `INF` রিটার্ন করুন।", en: "Return `0` if `rem == 0`, or `INF` if `rem < 0`." },
          { bn: "প্রতিটি `coin` এর জন্য `1 + solve(rem - coin)` এর ন্যূনতম নিন।", en: "Take the minimum of `1 + solve(rem - coin)` across all coins." },
          { bn: "ফলাফল `INF` হলে `-1` রিটার্ন করুন।", en: "Convert `INF` back to `-1` at the top level." },
        ],
        timeComplexity: "O(k^amount)",
        spaceComplexity: "O(amount)",
        timeExplain: {
          bn: "`k` টি কয়েন থাকায় প্রতি ধাপে `k` শাখায় কল বিভক্ত হয়।",
          en: "Up to `k` recursive branches at each remaining value.",
        },
        spaceExplain: {
          bn: "সবচেয়ে ছোট কয়েন `1` হলে কল-স্ট্যাকের গভীরতা `amount`।",
          en: "Stack depth can reach `amount` when coin `1` is present.",
        },
        pros: {
          bn: "সমস্যার রিকার্সিভ কাঠামো পরিষ্কারভাবে বোঝা যায়।",
          en: "Clearly exposes the recursive formulation.",
        },
        cons: {
          bn: "বড় `amount` হলেই মারাত্মক ধীর হয়ে যায়।",
          en: "Explodes exponentially for moderate targets.",
        },
        code: {
          js: `function fewestCoins(coins, amount) {
  const INF = amount + 1;
  function dfs(rem) {
    if (rem === 0) return 0;
    if (rem < 0) return INF;
    let best = INF;
    for (const c of coins) {
      const sub = dfs(rem - c);
      if (sub + 1 < best) best = sub + 1;
    }
    return best;
  }
  const ans = dfs(amount);
  return ans > amount ? -1 : ans;
}`,
          csharp: `public int FewestCoins(int[] coins, int amount) {
    int inf = amount + 1;
    int Dfs(int rem) {
        if (rem == 0) return 0;
        if (rem < 0) return inf;
        int best = inf;
        foreach (int c in coins) {
            int sub = Dfs(rem - c);
            if (sub + 1 < best) best = sub + 1;
        }
        return best;
    }
    int ans = Dfs(amount);
    return ans > amount ? -1 : ans;
}`,
          c: `static int dfs(const int *coins, int k, int rem, int inf) {
    if (rem == 0) return 0;
    if (rem < 0) return inf;
    int best = inf;
    for (int i = 0; i < k; i++) {
        int sub = dfs(coins, k, rem - coins[i], inf);
        if (sub < inf && sub + 1 < best) best = sub + 1;
    }
    return best;
}

int fewestCoins(const int *coins, int k, int amount) {
    int inf = amount + 1;
    int ans = dfs(coins, k, amount, inf);
    return ans > amount ? -1 : ans;
}`,
          rust: `pub fn fewest_coins(coins: &[i32], amount: i32) -> i32 {
    let inf = amount + 1;
    fn dfs(coins: &[i32], rem: i32, inf: i32) -> i32 {
        if rem == 0 { return 0; }
        if rem < 0 { return inf; }
        let mut best = inf;
        for &c in coins {
            let sub = dfs(coins, rem - c, inf);
            if sub < inf && sub + 1 < best {
                best = sub + 1;
            }
        }
        best
    }
    let ans = dfs(coins, amount, inf);
    if ans > amount { -1 } else { ans }
}`,
        },
      },
      {
        id: "better-memo",
        label: {
          bn: "টপ-ডাউন মেমোইজেশন",
          en: "Top-Down Memoization",
        },
        badge: "Better",
        intuition: {
          bn: "প্রতিটি `rem` এর ফলাফল একটি ক্যাশ অ্যারেতে সংরক্ষণ করলে একই সাব-অ্যামাউন্ট একবারের বেশি হিসাব করতে হয় না।",
          en: "Cache the result for every remaining amount `rem` so each subproblem executes at most once.",
        },
        steps: [
          { bn: "`memo = new Array(amount + 1).fill(-2)` তৈরি করুন (`-2` মানে অজানা)।", en: "Create `memo` of size `amount + 1` filled with `-2` (uncomputed)." },
          { bn: "ক্যাশে মান থাকলে সরাসরি রিটার্ন করুন, নইলে সব কয়েন চেষ্টা করে সেভ করুন।", en: "Return cached value if present; otherwise compute, cache, and return." },
          { bn: "শেষে `INF` হলে `-1` রিটার্ন করুন।", en: "Map unreachable results to `-1`." },
        ],
        timeComplexity: "O(amount * k)",
        spaceComplexity: "O(amount)",
        timeExplain: {
          bn: "মোট `amount` টি ইউনিক স্টেট × প্রতিটিতে `k` টি কয়েন লুপ।",
          en: "`amount` unique states, each looping over `k` coins.",
        },
        spaceExplain: {
          bn: "মেমো অ্যারে ও কল-স্ট্যাক উভয়ই `O(amount)`।",
          en: "Memo table and recursion stack each take `O(amount)`.",
        },
        pros: {
          bn: "শুধু প্রয়োজনীয় সাব-অ্যামাউন্টগুলোই হিসাব করে।",
          en: "Computes only reachable sub-amounts.",
        },
        cons: {
          bn: "বড় `amount` ও ছোট কয়েনে কল-স্ট্যাক ওভারফ্লো হতে পারে।",
          en: "Deep recursion risks stack overflow for large targets.",
        },
        code: {
          js: `function fewestCoins(coins, amount) {
  const INF = amount + 1;
  const memo = new Array(amount + 1).fill(-1);
  memo[0] = 0;
  function dfs(rem) {
    if (rem < 0) return INF;
    if (memo[rem] !== -1) return memo[rem];
    let best = INF;
    for (const c of coins) {
      const sub = dfs(rem - c);
      if (sub + 1 < best) best = sub + 1;
    }
    memo[rem] = best;
    return best;
  }
  const ans = dfs(amount);
  return ans > amount ? -1 : ans;
}`,
          csharp: `public int FewestCoins(int[] coins, int amount) {
    int inf = amount + 1;
    var memo = new int[amount + 1];
    Array.Fill(memo, -1);
    memo[0] = 0;
    int Dfs(int rem) {
        if (rem < 0) return inf;
        if (memo[rem] != -1) return memo[rem];
        int best = inf;
        foreach (int c in coins) {
            int sub = Dfs(rem - c);
            if (sub + 1 < best) best = sub + 1;
        }
        memo[rem] = best;
        return best;
    }
    int ans = Dfs(amount);
    return ans > amount ? -1 : ans;
}`,
          c: `#include <stdlib.h>

static int dfsMemo(const int *coins, int k, int rem, int *memo, int inf) {
    if (rem < 0) return inf;
    if (memo[rem] != -1) return memo[rem];
    int best = inf;
    for (int i = 0; i < k; i++) {
        int sub = dfsMemo(coins, k, rem - coins[i], memo, inf);
        if (sub < inf && sub + 1 < best) best = sub + 1;
    }
    memo[rem] = best;
    return best;
}

int fewestCoins(const int *coins, int k, int amount) {
    int inf = amount + 1;
    int *memo = malloc((size_t)(amount + 1) * sizeof(int));
    if (!memo) return -1;
    for (int i = 0; i <= amount; i++) memo[i] = -1;
    memo[0] = 0;
    int ans = dfsMemo(coins, k, amount, memo, inf);
    free(memo);
    return ans > amount ? -1 : ans;
}`,
          rust: `pub fn fewest_coins(coins: &[i32], amount: i32) -> i32 {
    let target = amount as usize;
    let inf = amount + 1;
    let mut memo = vec![-1; target + 1];
    memo[0] = 0;
    fn dfs(coins: &[i32], rem: i32, memo: &mut [i32], inf: i32) -> i32 {
        if rem < 0 { return inf; }
        let idx = rem as usize;
        if memo[idx] != -1 { return memo[idx]; }
        let mut best = inf;
        for &c in coins {
            let sub = dfs(coins, rem - c, memo, inf);
            if sub < inf && sub + 1 < best {
                best = sub + 1;
            }
        }
        memo[idx] = best;
        best
    }
    let ans = dfs(coins, amount, &mut memo, inf);
    if ans > amount { -1 } else { ans }
}`,
        },
      },
      {
        id: "optimal-bottomup-dp",
        label: {
          bn: "বটম-আপ ইটারেটিভ DP",
          en: "Bottom-Up Iterative DP",
        },
        badge: "Optimal",
        intuition: {
          bn: "`0` থেকে `amount` পর্যন্ত ছোট থেকে বড় ক্রমে প্রতিটি মানের সেরা কয়েন সংখ্যা হিসাব করি — কোনো রিকার্সন বা স্ট্যাক ওভারফ্লোর ঝুঁকি নেই।",
          en: "Iteratively fill `dp[1..amount]` from smallest target upward with zero recursion overhead.",
        },
        steps: [
          { bn: "`dp = new Array(amount + 1).fill(amount + 1)` এবং `dp[0] = 0` সেট করুন।", en: "Initialize `dp` of length `amount + 1` with `amount + 1`; set `dp[0] = 0`." },
          { bn: "`a = 1..amount` এর জন্য প্রতিটি কয়েন `c <= a` পরীক্ষা করে `dp[a] = min(dp[a], dp[a - c] + 1)`।", en: "For each `a` from `1` to `amount` and each `c <= a`, update `dp[a] = min(dp[a], dp[a - c] + 1)`." },
          { bn: "`dp[amount] > amount` হলে `-1`, নইলে `dp[amount]` রিটার্ন করুন।", en: "Return `-1` if `dp[amount] > amount`, else `dp[amount]`." },
        ],
        timeComplexity: "O(amount * k)",
        spaceComplexity: "O(amount)",
        timeExplain: {
          bn: "নেস্টেড লুপে ঠিক `amount × k` তুলনা চলে।",
          en: "Tight nested loop doing at most `amount * k` comparisons.",
        },
        spaceExplain: {
          bn: "শুধু একটি ফ্ল্যাট অ্যারে `dp[0..amount]`।",
          en: "Single flat array of size `amount + 1`.",
        },
        pros: {
          bn: "ক্যাশ-ফ্রেন্ডলি, স্ট্যাক-নিরাপদ ও সর্বোচ্চ বাস্তব গতি।",
          en: "Cache-friendly, stack-safe, and fastest in practice.",
        },
        cons: {
          bn: "`amount` খুব বিশাল (যেমন `10^8`) হলে মেমরি বেশি লাগবে।",
          en: "Memory grows linearly with `amount`.",
        },
        code: {
          js: `function fewestCoins(coins, amount) {
  const INF = amount + 1;
  const dp = new Array(amount + 1).fill(INF);
  dp[0] = 0;
  for (let a = 1; a <= amount; a++) {
    for (const c of coins) {
      if (c <= a && dp[a - c] + 1 < dp[a]) {
        dp[a] = dp[a - c] + 1;
      }
    }
  }
  return dp[amount] > amount ? -1 : dp[amount];
}`,
          csharp: `public int FewestCoins(int[] coins, int amount) {
    int inf = amount + 1;
    var dp = new int[amount + 1];
    Array.Fill(dp, inf);
    dp[0] = 0;
    for (int a = 1; a <= amount; a++) {
        foreach (int c in coins) {
            if (c <= a && dp[a - c] + 1 < dp[a]) {
                dp[a] = dp[a - c] + 1;
            }
        }
    }
    return dp[amount] > amount ? -1 : dp[amount];
}`,
          c: `#include <stdlib.h>

int fewestCoins(const int *coins, int k, int amount) {
    int inf = amount + 1;
    int *dp = malloc((size_t)(amount + 1) * sizeof(int));
    if (!dp) return -1;
    for (int a = 0; a <= amount; a++) dp[a] = inf;
    dp[0] = 0;
    for (int a = 1; a <= amount; a++) {
        for (int i = 0; i < k; i++) {
            int c = coins[i];
            if (c <= a && dp[a - c] < inf && dp[a - c] + 1 < dp[a]) {
                dp[a] = dp[a - c] + 1;
            }
        }
    }
    int ans = dp[amount] > amount ? -1 : dp[amount];
    free(dp);
    return ans;
}`,
          rust: `pub fn fewest_coins(coins: &[i32], amount: i32) -> i32 {
    let target = amount as usize;
    let inf = amount + 1;
    let mut dp = vec![inf; target + 1];
    dp[0] = 0;
    for a in 1..=target {
        for &c in coins {
            let cu = c as usize;
            if cu <= a && dp[a - cu] + 1 < dp[a] {
                dp[a] = dp[a - cu] + 1;
            }
        }
    }
    if dp[target] > amount { -1 } else { dp[target] }
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "বটম-আপ ইটারেটিভ DP (`O(amount · k)` / `O(amount)`) হলো সবচেয়ে নিরাপদ ও দ্রুততম সমাধান।",
        en: "Bottom-up iterative DP is the safest and fastest choice with zero stack risk.",
      },
      rows: [
        {
          label: "Plain Recursion",
          time: "O(k^amount)",
          space: "O(amount)",
          bestWhen: { bn: "রিকারেন্স যাচাই", en: "Deriving the recurrence" },
          verdict: { bn: "অদক্ষ", en: "Too slow" },
        },
        {
          label: "Top-Down Memo",
          time: "O(amount * k)",
          space: "O(amount)",
          bestWhen: { bn: "খুব কম স্টেট পৌঁছানো গেলে", en: "Sparse reachable states" },
          verdict: { bn: "ভালো", en: "Good" },
        },
        {
          label: "Bottom-Up DP",
          time: "O(amount * k)",
          space: "O(amount)",
          bestWhen: { bn: "সাধারণ সব ইনপুট", en: "General production use" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "গ্রিডি সমাধান (`[1, 3, 4], amount = 6`) ভুল উত্তর দেয় কারণ সেটি `4 + 1 + 1` (৩টি) বেছে নেয়, অথচ `3 + 3` (২টি) সম্ভব।",
        en: "Greedy fails on arbitrary denominations such as `[1, 3, 4]` for `amount = 6` (`3+3` beats `4+1+1`).",
      },
      {
        bn: "সেন্টিনেল হিসেবে `INT_MAX` নিলে `dp[a - c] + 1` ওভারফ্লো করে ঋণাত্মক হয়ে যেতে পারে — তাই `amount + 1` ব্যবহার করা নিরাপদ।",
        en: "Using `INT_MAX` as sentinel risks signed overflow when adding `1`; use `amount + 1` instead.",
      },
      {
        bn: "`amount === 0` হলে উত্তর অবশ্যই `0` (কয়েন খালি থাকলেও)।",
        en: "When `amount === 0`, the answer is always `0` coins.",
      },
    ],
    entryFn: "fewestCoins",
    starterCode: {
      js: `function fewestCoins(coins, amount) {
  // Return minimum coins summing to amount, or -1 if impossible
  return -1;
}`,
      csharp: `public class Solution {
    public int FewestCoins(int[] coins, int amount) {
        return -1;
    }
}`,
      c: `int fewestCoins(const int *coins, int k, int amount) {
    return -1;
}`,
      rust: `pub fn fewest_coins(coins: &[i32], amount: i32) -> i32 {
    -1
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: "coins=[1,2,5], amount=11",
        argsJson: "[[1,2,5], 11]",
        expectedJson: "3",
      },
      {
        id: "t2",
        inputDisplay: "coins=[1,3,4], amount=6",
        argsJson: "[[1,3,4], 6]",
        expectedJson: "2",
        explanation: { bn: "গ্রিডি ফাঁদ: 3+3 বনাম 4+1+1।", en: "Greedy trap: 3+3 beats 4+1+1." },
      },
      {
        id: "t3",
        inputDisplay: "coins=[2], amount=3",
        argsJson: "[[2], 3]",
        expectedJson: "-1",
        explanation: { bn: "অসম্ভব লক্ষ্য।", en: "Impossible target amount." },
      },
      {
        id: "t4",
        inputDisplay: "coins=[1,2,5], amount=0",
        argsJson: "[[1,2,5], 0]",
        expectedJson: "0",
        explanation: { bn: "শূন্য লক্ষ্যের এজ কেস।", en: "Zero target edge case." },
      },
      {
        id: "t5",
        inputDisplay: "coins=[5,10,25], amount=30",
        argsJson: "[[5,10,25], 30]",
        expectedJson: "2",
      },
    ],
    relatedLessonSlug: "system-thinking-tradeoffs",
  },
  {
    slug: "longest-common-subsequence",
    number: 45,
    patternId: "dp-2d",
    difficulty: "Medium",
    rating: 1450,
    title: {
      bn: "দীর্ঘতম সাধারণ সাবসিকোয়েন্স",
      en: "Longest Common Subsequence",
    },
    summary: {
      bn: "দুটি স্ট্রিং `a` এবং `b`-এর মধ্যবর্তী দীর্ঘতম সাধারণ সাবসিকোয়েন্সের (LCS) দৈর্ঘ্য রোলিং অ্যারে দিয়ে `O(m·n)` সময়ে ও `O(min(m, n))` স্পেসে বের করুন।",
      en: "Compute the length of the longest common subsequence between strings `a` and `b` in `O(m·n)` time and `O(min(m, n))` rolling-array space.",
    },
    statement: [
      {
        bn: "একটি সাবসিকোয়েন্স হলো মূল স্ট্রিং থেকে শূন্য বা ততোধিক ক্যারেক্টার মুছে (বাকিগুলোর আপেক্ষিক ক্রম অপরিবর্তিত রেখে) তৈরি স্ট্রিং। যেমন `\"ace\"` হলো `\"abcde\"`-এর একটি সাবসিকোয়েন্স।",
        en: "A subsequence is formed by deleting zero or more characters from a string without reordering the remaining ones (e.g., `\"ace\"` is a subsequence of `\"abcde\"`).",
      },
      {
        bn: "দুটি স্ট্রিং `a` এবং `b` দেওয়া থাকলে তাদের উভয়ের মধ্যে উপস্থিত দীর্ঘতম সাধারণ সাবসিকোয়েন্সের দৈর্ঘ্য রিটার্ন করুন। কোনো মিল না থাকলে `0` রিটার্ন করুন।",
        en: "Given two strings `a` and `b`, return the length of their longest common subsequence, or `0` if none exists.",
      },
    ],
    examples: [
      {
        input: 'a = "abcde", b = "ace"',
        output: "3",
        explanation: {
          bn: "দীর্ঘতম সাধারণ সাবসিকোয়েন্স হলো `\"ace\"`, যার দৈর্ঘ্য `3`।",
          en: "The longest common subsequence is `\"ace\"`, length `3`.",
        },
      },
      {
        input: 'a = "aggtab", b = "gxtxayb"',
        output: "4",
        explanation: {
          bn: "উভয় স্ট্রিংয়ে `\"gtab\"` একই ক্রমে বিদ্যমান, তাই দৈর্ঘ্য `4`।",
          en: "`\"gtab\"` appears in both strings in order, length `4`.",
        },
      },
    ],
    constraints: [
      "0 <= a.length, b.length <= 1000",
      "a and b consist of lowercase English letters",
    ],
    hints: [
      {
        bn: "`a[i - 1] === b[j - 1]` হলে দুটি অক্ষর মিলেছে: `dp[i][j] = 1 + dp[i - 1][j - 1]`।",
        en: "When `a[i - 1] === b[j - 1]`, both characters extend the match: `dp[i][j] = 1 + dp[i - 1][j - 1]`.",
      },
      {
        bn: "না মিললে যেকোনো একটি স্ট্রিং থেকে শেষ অক্ষর বাদ দিয়ে সেরা মান নিন: `max(dp[i - 1][j], dp[i][j - 1])`।",
        en: "On mismatch, take the best of dropping one character from either side: `max(dp[i - 1][j], dp[i][j - 1])`.",
      },
      {
        bn: "একটি রো হিসাব করতে কেবল আগের রো ও ডায়াগনাল মান (`prevDiag`) লাগে — ছোট স্ট্রিংকে কলাম বানালে স্পেস `O(min(m, n))` হয়।",
        en: "Each row depends only on the previous row and diagonal (`prevDiag`), shrinking space to `O(min(m, n))`.",
      },
    ],
    breakdown: [
      {
        bn: "স্টেট: `dp[i][j]` হলো `a[0..i-1]` ও `b[0..j-1]`-এর LCS দৈর্ঘ্য।",
        en: "State: `dp[i][j]` stores the LCS length of prefixes `a[0..i-1]` and `b[0..j-1]`.",
      },
      {
        bn: "বেস কেস: যেকোনো একটি প্রিফিক্স ফাঁকা (`i === 0` বা `j === 0`) হলে LCS হবে `0`।",
        en: "Base case: any empty prefix (`i == 0` or `j == 0`) has LCS `0`.",
      },
      {
        bn: "রোলিং অপটিমাইজেশন: `b` কে ছোট স্ট্রিং ধরে ১ডি অ্যারে `dp[0..n]` ও একটি `prevDiag` ভ্যারিয়েবল আপডেট করুন।",
        en: "Rolling optimization: ensure `b` is shorter, maintain `dp[0..n]`, and preserve the overwritten diagonal cell in `prevDiag`.",
      },
    ],
    approaches: [
      {
        id: "brute-recursion",
        label: {
          bn: "সরাসরি রিকার্সন (Brute Force)",
          en: "Plain Recursion",
        },
        badge: "Brute Force",
        intuition: {
          bn: "দুই স্ট্রিংয়ের বর্তমান অক্ষর মিললে দুটিই ১ ঘর এগোই ও `+1` যোগ করি; না মিললে দুটি শাখার সর্বোচ্চ নিই।",
          en: "Match both characters when equal; otherwise branch on advancing either string pointer.",
        },
        steps: [
          { bn: "`i === a.length` বা `j === b.length` হলে `0` রিটার্ন করুন।", en: "Return `0` when either index reaches the end." },
          { bn: "`a[i] === b[j]` হলে `1 + lcs(i + 1, j + 1)`।", en: "If `a[i] == b[j]`, return `1 + lcs(i + 1, j + 1)`." },
          { bn: "নইলে `max(lcs(i + 1, j), lcs(i, j + 1))`।", en: "Otherwise return `max(lcs(i + 1, j), lcs(i, j + 1))`." },
        ],
        timeComplexity: "O(2^(m+n))",
        spaceComplexity: "O(m+n)",
        timeExplain: {
          bn: "প্রতিটি অমিলের স্থানে দুটি রিকার্সিভ কল হয়।",
          en: "Every mismatch forks into two recursive subcalls.",
        },
        spaceExplain: {
          bn: "কল-স্ট্যাকের গভীরতা সর্বোচ্চ `m + n`।",
          en: "Recursion depth is bounded by `m + n`.",
        },
        pros: {
          bn: "LCS সংজ্ঞার সাথে হুবহু মিলে যায়।",
          en: "Mirrors the mathematical definition directly.",
        },
        cons: {
          bn: "১৫-২০ অক্ষরের স্ট্রিংয়েও অত্যন্ত ধীর হয়ে যায়।",
          en: "Intractable once strings exceed ~15-20 characters.",
        },
        code: {
          js: `function longestCommonSubseq(a, b) {
  function dfs(i, j) {
    if (i === a.length || j === b.length) return 0;
    if (a[i] === b[j]) return 1 + dfs(i + 1, j + 1);
    return Math.max(dfs(i + 1, j), dfs(i, j + 1));
  }
  return dfs(0, 0);
}`,
          csharp: `public int LongestCommonSubseq(string a, string b) {
    int Dfs(int i, int j) {
        if (i == a.Length || j == b.Length) return 0;
        if (a[i] == b[j]) return 1 + Dfs(i + 1, j + 1);
        return Math.Max(Dfs(i + 1, j), Dfs(i, j + 1));
    }
    return Dfs(0, 0);
}`,
          c: `#include <string.h>

static int maxInt(int x, int y) { return x > y ? x : y; }

static int dfs(const char *a, int m, const char *b, int n, int i, int j) {
    if (i == m || j == n) return 0;
    if (a[i] == b[j]) return 1 + dfs(a, m, b, n, i + 1, j + 1);
    return maxInt(dfs(a, m, b, n, i + 1, j), dfs(a, m, b, n, i, j + 1));
}

int longestCommonSubseq(const char *a, const char *b) {
    return dfs(a, (int)strlen(a), b, (int)strlen(b), 0, 0);
}`,
          rust: `pub fn longest_common_subseq(a: &str, b: &str) -> i32 {
    let ab = a.as_bytes();
    let bb = b.as_bytes();
    fn dfs(ab: &[u8], bb: &[u8], i: usize, j: usize) -> i32 {
        if i == ab.len() || j == bb.len() { return 0; }
        if ab[i] == bb[j] { return 1 + dfs(ab, bb, i + 1, j + 1); }
        dfs(ab, bb, i + 1, j).max(dfs(ab, bb, i, j + 1))
    }
    dfs(ab, bb, 0, 0)
}`,
        },
      },
      {
        id: "better-dp-2d",
        label: {
          bn: "২ডি DP টেবিল",
          en: "2D DP Table",
        },
        badge: "Better",
        intuition: {
          bn: "`(m + 1) × (n + 1)` টেবিল বানিয়ে প্রতিটি প্রিফিক্স-জোড়ার LCS দৈর্ঘ্য একবার হিসাব করি।",
          en: "Build an `(m + 1) x (n + 1)` matrix computing every prefix pair exactly once.",
        },
        steps: [
          { bn: "শূন্য-ভরা `(m + 1) × (n + 1)` টেবিল `dp` তৈরি করুন।", en: "Create a zero-initialized `(m + 1) x (n + 1)` matrix `dp`." },
          { bn: "মিললে `1 + dp[i-1][j-1]`, না মিললে `max(dp[i-1][j], dp[i][j-1])` বসান।", en: "Set `1 + dp[i-1][j-1]` on match, or `max(dp[i-1][j], dp[i][j-1])` on mismatch." },
          { bn: "`dp[m][n]` রিটার্ন করুন।", en: "Return `dp[m][n]`." },
        ],
        timeComplexity: "O(m * n)",
        spaceComplexity: "O(m * n)",
        timeExplain: {
          bn: "প্রতিটি সেল একবার করে আপডেট হয়।",
          en: "Each cell in the matrix is computed in constant time.",
        },
        spaceExplain: {
          bn: "পুরো ২ডি টেবিল সংরক্ষণ করা হয়।",
          en: "Stores the full `(m + 1) x (n + 1)` table.",
        },
        pros: {
          bn: "সহজে ডিবাগ ও আসল সাবসিকোয়েন্স স্ট্রিং রিকনস্ট্রাক্ট করা যায়।",
          en: "Simple to trace and lets you backtrack the actual subsequence string.",
        },
        cons: {
          bn: "দুটি লম্বা স্ট্রিং হলে মেমরি খরচ `m * n` হয়।",
          en: "Uses quadratic memory when only the length is requested.",
        },
        code: {
          js: `function longestCommonSubseq(a, b) {
  const m = a.length;
  const n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (a[i - 1] === b[j - 1]) {
        dp[i][j] = 1 + dp[i - 1][j - 1];
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }
  return dp[m][n];
}`,
          csharp: `public int LongestCommonSubseq(string a, string b) {
    int m = a.Length, n = b.Length;
    var dp = new int[m + 1, n + 1];
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (a[i - 1] == b[j - 1]) dp[i, j] = 1 + dp[i - 1, j - 1];
            else dp[i, j] = Math.Max(dp[i - 1, j], dp[i, j - 1]);
        }
    }
    return dp[m, n];
}`,
          c: `#include <stdlib.h>
#include <string.h>

static int maxInt(int x, int y) { return x > y ? x : y; }

int longestCommonSubseq(const char *a, const char *b) {
    int m = (int)strlen(a), n = (int)strlen(b);
    int cols = n + 1;
    int *dp = calloc((size_t)(m + 1) * (size_t)cols, sizeof(int));
    if (!dp) return 0;
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (a[i - 1] == b[j - 1]) {
                dp[i * cols + j] = 1 + dp[(i - 1) * cols + (j - 1)];
            } else {
                dp[i * cols + j] = maxInt(dp[(i - 1) * cols + j], dp[i * cols + (j - 1)]);
            }
        }
    }
    int ans = dp[m * cols + n];
    free(dp);
    return ans;
}`,
          rust: `pub fn longest_common_subseq(a: &str, b: &str) -> i32 {
    let ab = a.as_bytes();
    let bb = b.as_bytes();
    let (m, n) = (ab.len(), bb.len());
    let mut dp = vec![vec![0; n + 1]; m + 1];
    for i in 1..=m {
        for j in 1..=n {
            if ab[i - 1] == bb[j - 1] {
                dp[i][j] = 1 + dp[i - 1][j - 1];
            } else {
                dp[i][j] = dp[i - 1][j].max(dp[i][j - 1]);
            }
        }
    }
    dp[m][n]
}`,
        },
      },
      {
        id: "optimal-rolling-1d",
        label: {
          bn: "রোলিং ১ডি অ্যারে DP",
          en: "Rolling 1D Array DP",
        },
        badge: "Optimal",
        intuition: {
          bn: "ছোট স্ট্রিংটিকে কলাম ধরে মাত্র একটি ১ডি রো (`dp[0..n]`) রাখি। ওভাররাইট করার আগে `dp[j]` মানটি `temp` এ রেখে `prevDiag` হিসেবে পরবর্তী কলামে ব্যবহার করি।",
          en: "Swap so `b` is shorter and reuse a single row `dp[0..n]`, saving the overwritten top-left value in `prevDiag`.",
        },
        steps: [
          { bn: "`b.length > a.length` হলে `a` ও `b` অদলবদল করুন।", en: "Swap `a` and `b` if `b` is longer than `a`." },
          { bn: "প্রতিটি রো-এর শুরুতে `prevDiag = 0` সেট করুন এবং `temp = dp[j]` সংরক্ষণ করুন।", en: "Reset `prevDiag = 0` each row; save `temp = dp[j]` before updating `dp[j]`." },
          { bn: "মিললে `1 + prevDiag`, না মিললে `max(dp[j], dp[j-1])`; তারপর `prevDiag = temp`।", en: "Update `dp[j]` using `prevDiag` on match or `max(dp[j], dp[j-1])` on mismatch, then `prevDiag = temp`." },
        ],
        timeComplexity: "O(m * n)",
        spaceComplexity: "O(min(m, n))",
        timeExplain: {
          bn: "সব `(i, j)` জোড়া একবার করেই যাচাই হয়।",
          en: "Visits each `(i, j)` character pair once.",
        },
        spaceExplain: {
          bn: "শুধু ছোট স্ট্রিংয়ের দৈর্ঘ্য `+ 1` আকারের একটি অ্যারে।",
          en: "Single array sized `min(m, n) + 1`.",
        },
        pros: {
          bn: "চমৎকার ক্যাশ লোকালিটি ও ন্যূনতম মেমরি ব্যবহার।",
          en: "Excellent cache locality with minimal memory footprint.",
        },
        cons: {
          bn: "আসল LCS স্ট্রিংটি ফিরিয়ে দিতে চাইলে পুরো টেবিল বা Hirschberg অ্যালগরিদম লাগে।",
          en: "Reconstructing the full string requires the 2D table or Hirschberg's algorithm.",
        },
        code: {
          js: `function longestCommonSubseq(a, b) {
  if (b.length > a.length) {
    const tmp = a;
    a = b;
    b = tmp;
  }
  const m = a.length;
  const n = b.length;
  const dp = new Array(n + 1).fill(0);
  for (let i = 1; i <= m; i++) {
    let prevDiag = 0;
    for (let j = 1; j <= n; j++) {
      const temp = dp[j];
      if (a[i - 1] === b[j - 1]) {
        dp[j] = 1 + prevDiag;
      } else if (dp[j - 1] > dp[j]) {
        dp[j] = dp[j - 1];
      }
      prevDiag = temp;
    }
  }
  return dp[n];
}`,
          csharp: `public int LongestCommonSubseq(string a, string b) {
    if (b.Length > a.Length) (a, b) = (b, a);
    int m = a.Length, n = b.Length;
    var dp = new int[n + 1];
    for (int i = 1; i <= m; i++) {
        int prevDiag = 0;
        for (int j = 1; j <= n; j++) {
            int temp = dp[j];
            if (a[i - 1] == b[j - 1]) dp[j] = 1 + prevDiag;
            else if (dp[j - 1] > dp[j]) dp[j] = dp[j - 1];
            prevDiag = temp;
        }
    }
    return dp[n];
}`,
          c: `#include <stdlib.h>
#include <string.h>

int longestCommonSubseq(const char *a, const char *b) {
    int m = (int)strlen(a), n = (int)strlen(b);
    if (n > m) {
        const char *ts = a; a = b; b = ts;
        int ti = m; m = n; n = ti;
    }
    int *dp = calloc((size_t)(n + 1), sizeof(int));
    if (!dp) return 0;
    for (int i = 1; i <= m; i++) {
        int prevDiag = 0;
        for (int j = 1; j <= n; j++) {
            int temp = dp[j];
            if (a[i - 1] == b[j - 1]) dp[j] = 1 + prevDiag;
            else if (dp[j - 1] > dp[j]) dp[j] = dp[j - 1];
            prevDiag = temp;
        }
    }
    int ans = dp[n];
    free(dp);
    return ans;
}`,
          rust: `pub fn longest_common_subseq(a: &str, b: &str) -> i32 {
    let (mut ab, mut bb) = (a.as_bytes(), b.as_bytes());
    if bb.len() > ab.len() {
        std::mem::swap(&mut ab, &mut bb);
    }
    let n = bb.len();
    let mut dp = vec![0; n + 1];
    for &ca in ab {
        let mut prev_diag = 0;
        for j in 1..=n {
            let temp = dp[j];
            if ca == bb[j - 1] {
                dp[j] = 1 + prev_diag;
            } else if dp[j - 1] > dp[j] {
                dp[j] = dp[j - 1];
            }
            prev_diag = temp;
        }
    }
    dp[n]
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "রোলিং ১ডি অ্যারে DP একই `O(m·n)` সময়ে মাত্র `O(min(m, n))` মেমরিতে সমাধান করে।",
        en: "Rolling 1D DP delivers optimal `O(m·n)` time with `O(min(m, n))` memory.",
      },
      rows: [
        {
          label: "Plain Recursion",
          time: "O(2^(m+n))",
          space: "O(m+n)",
          bestWhen: { bn: "শুধু রিকারেন্স বুঝতে", en: "Understanding recurrence" },
          verdict: { bn: "অদক্ষ", en: "Too slow" },
        },
        {
          label: "2D DP Table",
          time: "O(m * n)",
          space: "O(m * n)",
          bestWhen: { bn: "আসল স্ট্রিং রিকনস্ট্রাক্ট করতে", en: "Reconstructing actual LCS" },
          verdict: { bn: "ভালো", en: "Good" },
        },
        {
          label: "Rolling 1D DP",
          time: "O(m * n)",
          space: "O(min(m, n))",
          bestWhen: { bn: "শুধু LCS দৈর্ঘ্য দরকার", en: "LCS length only" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "সাবসিকোয়েন্স ও সাবস্ট্রিং এক নয় — সাবসিকোয়েন্সে অক্ষরগুলো পাশাপাশি থাকা বাধ্যতামূলক নয়।",
        en: "Subsequence is not substring: matching characters do not have to be contiguous.",
      },
      {
        bn: "রোলিং অ্যারেতে `prevDiag` সংরক্ষণ না করলে আপডেট করা `dp[j - 1]` ভুল করে ডায়াগনালের জায়গায় ব্যবহৃত হবে।",
        en: "Forgetting to save `prevDiag` before overwriting `dp[j]` corrupts diagonal transitions.",
      },
    ],
    entryFn: "longestCommonSubseq",
    starterCode: {
      js: `function longestCommonSubseq(a, b) {
  // Return length of longest common subsequence
  return 0;
}`,
      csharp: `public class Solution {
    public int LongestCommonSubseq(string a, string b) {
        return 0;
    }
}`,
      c: `int longestCommonSubseq(const char *a, const char *b) {
    return 0;
}`,
      rust: `pub fn longest_common_subseq(a: &str, b: &str) -> i32 {
    0
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: '"abcde", "ace"',
        argsJson: '["abcde", "ace"]',
        expectedJson: "3",
      },
      {
        id: "t2",
        inputDisplay: '"abc", "abc"',
        argsJson: '["abc", "abc"]',
        expectedJson: "3",
      },
      {
        id: "t3",
        inputDisplay: '"abc", "def"',
        argsJson: '["abc", "def"]',
        expectedJson: "0",
        explanation: { bn: "কোনো সাধারণ অক্ষর নেই।", en: "No common characters." },
      },
      {
        id: "t4",
        inputDisplay: '"", "xyz"',
        argsJson: '["", "xyz"]',
        expectedJson: "0",
        explanation: { bn: "ফাঁকা স্ট্রিং এজ কেস।", en: "Empty string edge case." },
      },
      {
        id: "t5",
        inputDisplay: '"aggtab", "gxtxayb"',
        argsJson: '["aggtab", "gxtxayb"]',
        expectedJson: "4",
        explanation: { bn: "সাধারণ সাবসিকোয়েন্স \"gtab\"।", en: 'Matches "gtab".' },
      },
    ],
    relatedLessonSlug: "problem-solving-big-o",
  },
  {
    slug: "zero-one-budget-knapsack",
    number: 46,
    patternId: "dp-2d",
    difficulty: "Medium",
    rating: 1550,
    title: {
      bn: "০/১ বাজেট ন্যাপস্যাক",
      en: "0/1 Budget Knapsack",
    },
    summary: {
      bn: "প্রতিটি আইটেম সর্বোচ্চ একবার নিয়ে মোট ওজন `capacity`-র ভেতরে সর্বোচ্চ কত মূল্যমান (`values`) অর্জন করা যায় তা নির্ণয় করুন।",
      en: "Given item weights, values, and a capacity limit, find the maximum achievable total value taking each item at most once.",
    },
    statement: [
      {
        bn: "`weights` এবং `values` হলো একই দৈর্ঘ্যের দুটি অ্যারে, যেখানে `i`-তম আইটেমের ওজন `weights[i]` এবং মূল্য `values[i]`। একটি ব্যাগের সর্বোচ্চ ধারণক্ষমতা `capacity`।",
        en: "You are given parallel arrays `weights` and `values` where item `i` has weight `weights[i]` and value `values[i]`, plus a bag capacity limit `capacity`.",
      },
      {
        bn: "প্রতিটি আইটেম হয় পুরোটা নেবেন (`1`) নয়তো বাদ দেবেন (`0`) — একাধিকবার নেওয়া যাবে না। মোট ওজন `<= capacity` রেখে সর্বোচ্চ মোট মূল্য রিটার্ন করুন।",
        en: "Each item can be taken at most once (all or nothing). Return the maximum total value whose total weight does not exceed `capacity`.",
      },
    ],
    examples: [
      {
        input: "weights = [2,3,4,5], values = [3,4,5,6], capacity = 5",
        output: "7",
        explanation: {
          bn: "আইটেম `0` (ওজন ২, মূল্য ৩) এবং আইটেম `1` (ওজন ৩, মূল্য ৪) নিলে মোট ওজন `5` ও সর্বোচ্চ মূল্য `7`।",
          en: "Taking items `0` and `1` uses weight `2 + 3 = 5` for value `3 + 4 = 7`.",
        },
      },
      {
        input: "weights = [2,2,3,4], values = [6,10,12,15], capacity = 6",
        output: "25",
        explanation: {
          bn: "আইটেম `1` (ওজন ২, মূল্য ১০) ও আইটেম `3` (ওজন ৪, মূল্য ১৫) নিলে মোট মূল্য `25` — মূল্য/ওজন অনুপাত গ্রিডির চেয়ে বেশি!",
          en: "Items `1` and `3` give weight `6` and value `25`, beating greedy by value/weight ratio (`22`).",
        },
      },
    ],
    constraints: [
      "0 <= weights.length == values.length <= 200",
      "1 <= weights[i] <= 10^4",
      "0 <= values[i] <= 10^4",
      "0 <= capacity <= 10^4",
    ],
    hints: [
      {
        bn: "০/১ ন্যাপস্যাকে মূল্য/ওজন অনুপাত অনুযায়ী গ্রিডি নেওয়া সব সময় সঠিক নয়, কারণ আইটেম ভাঙা যায় না।",
        en: "Greedy by value-to-weight ratio fails for 0/1 knapsack because items cannot be split.",
      },
      {
        bn: "২ডি DP: `dp[i][w] = max(dp[i-1][w], values[i-1] + dp[i-1][w - weights[i-1]])` (যখন `weights[i-1] <= w`)।",
        en: "2D DP: `dp[i][w] = max(dp[i-1][w], values[i-1] + dp[i-1][w - weights[i-1]])` when `weights[i-1] <= w`.",
      },
      {
        bn: "১ডি অপটিমাইজেশনে `w` লুপ অবশ্যই **উল্টো দিকে** (`capacity` থেকে `weights[i]` পর্যন্ত) চালাতে হবে যাতে একই আইটেম দুইবার গণনা না হয়!",
        en: "In the 1D array version, iterate `w` **backwards** from `capacity` down to `weights[i]` so each item is used at most once.",
      },
    ],
    breakdown: [
      {
        bn: "স্টেট: `dp[w]` = সর্বোচ্চ `w` ধারণক্ষমতায় অর্জিত সর্বোচ্চ মূল্য।",
        en: "State: `dp[w]` is the best value achievable within capacity `w`.",
      },
      {
        bn: "প্রতিটি আইটেম `i` প্রক্রিয়াকরণের সময় `w = capacity` থেকে নিচের দিকে নামুন যাতে `dp[w - weights[i]]` সবসময় আগের রাউন্ডের মান হয়।",
        en: "Iterate `w` downward from `capacity` to `weights[i]` so `dp[w - weights[i]]` always reflects the previous item row.",
      },
      {
        bn: "শেষে `dp[capacity]` রিটার্ন করুন।",
        en: "Return `dp[capacity]` after processing all items.",
      },
    ],
    approaches: [
      {
        id: "brute-recursion",
        label: {
          bn: "সরাসরি রিকার্সন (Brute Force)",
          en: "Plain Recursion",
        },
        badge: "Brute Force",
        intuition: {
          bn: "প্রতিটি আইটেমকে নেওয়া ও বাদ দেওয়ার সব `2^n` কম্বিনেশন পরীক্ষা করে সর্বোচ্চ বৈধ মূল্য বেছে নিই।",
          en: "Try including or excluding every item recursively, respecting the remaining capacity.",
        },
        steps: [
          { bn: "`i === n` বা `cap === 0` হলে `0` রিটার্ন করুন।", en: "Return `0` when out of items or remaining capacity hits `0`." },
          { bn: "`skip = dfs(i + 1, cap)` বের করুন।", en: "Compute `skip = dfs(i + 1, cap)`." },
          { bn: "`weights[i] <= cap` হলে `take` এর সাথে তুলনা করে বড়টি রিটার্ন করুন।", en: "If `weights[i] <= cap`, return `max(skip, values[i] + dfs(i + 1, cap - weights[i]))`." },
        ],
        timeComplexity: "O(2^n)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "প্রতিটি আইটেমে দুটি শাখা তৈরি হয়।",
          en: "Two branches per item in the worst case.",
        },
        spaceExplain: {
          bn: "কল-স্ট্যাকের গভীরতা `n`।",
          en: "Recursion stack depth equals `n`.",
        },
        pros: {
          bn: "খুব সহজে বোঝা ও যাচাই করা যায়।",
          en: "Direct translation of take/skip logic.",
        },
        cons: {
          bn: "`n > 25` হলেই এক্সপোনেনশিয়াল টাইমআউট হয়।",
          en: "Becomes unusable once `n > 25`.",
        },
        code: {
          js: `function maxKnapsackValue(weights, values, capacity) {
  const n = weights.length;
  function dfs(i, cap) {
    if (i === n || cap === 0) return 0;
    const skip = dfs(i + 1, cap);
    if (weights[i] > cap) return skip;
    const take = values[i] + dfs(i + 1, cap - weights[i]);
    return Math.max(skip, take);
  }
  return dfs(0, capacity);
}`,
          csharp: `public int MaxKnapsackValue(int[] weights, int[] values, int capacity) {
    int n = weights.Length;
    int Dfs(int i, int cap) {
        if (i == n || cap == 0) return 0;
        int skip = Dfs(i + 1, cap);
        if (weights[i] > cap) return skip;
        int take = values[i] + Dfs(i + 1, cap - weights[i]);
        return Math.Max(skip, take);
    }
    return Dfs(0, capacity);
}`,
          c: `static int maxInt(int a, int b) { return a > b ? a : b; }

static int dfs(const int *w, const int *v, int n, int i, int cap) {
    if (i == n || cap == 0) return 0;
    int skip = dfs(w, v, n, i + 1, cap);
    if (w[i] > cap) return skip;
    int take = v[i] + dfs(w, v, n, i + 1, cap - w[i]);
    return maxInt(skip, take);
}

int maxKnapsackValue(const int *weights, const int *values, int n, int capacity) {
    return dfs(weights, values, n, 0, capacity);
}`,
          rust: `pub fn max_knapsack_value(weights: &[i32], values: &[i32], capacity: i32) -> i32 {
    fn dfs(w: &[i32], v: &[i32], i: usize, cap: i32) -> i32 {
        if i == w.len() || cap == 0 { return 0; }
        let skip = dfs(w, v, i + 1, cap);
        if w[i] > cap { return skip; }
        let take = v[i] + dfs(w, v, i + 1, cap - w[i]);
        skip.max(take)
    }
    dfs(weights, values, 0, capacity)
}`,
        },
      },
      {
        id: "better-dp-2d",
        label: {
          bn: "২ডি DP টেবিল",
          en: "2D DP Table",
        },
        badge: "Better",
        intuition: {
          bn: "প্রথম `i` টি আইটেম ও ধারণক্ষমতা `w` এর প্রতিটি জোড়ার সেরা মান সংরক্ষণ করলে ওভারল্যাপিং কল দূর হয়।",
          en: "Store the best value for every `(items used, capacity)` state in a 2D matrix.",
        },
        steps: [
          { bn: "`(n + 1) × (capacity + 1)` শূন্য-ভরা টেবিল `dp` তৈরি করুন।", en: "Create a zero-filled `(n + 1) x (capacity + 1)` table `dp`." },
          { bn: "প্রতিটি `i` ও `w` এর জন্য `skip = dp[i-1][w]` এবং ফিট করলে `take = values[i-1] + dp[i-1][w - weights[i-1]]`।", en: "Compute `skip = dp[i-1][w]`, and if the item fits, compare against `values[i-1] + dp[i-1][w - weights[i-1]]`." },
          { bn: "`dp[n][capacity]` রিটার্ন করুন।", en: "Return `dp[n][capacity]`." },
        ],
        timeComplexity: "O(n * W)",
        spaceComplexity: "O(n * W)",
        timeExplain: {
          bn: "`W = capacity`; প্রতি সেলে কনস্ট্যান্ট কাজ।",
          en: "Where `W = capacity`; constant work per table cell.",
        },
        spaceExplain: {
          bn: "`n × W` আকারের পূর্ণ টেবিল।",
          en: "Full `(n + 1) x (W + 1)` matrix.",
        },
        pros: {
          bn: "ব্যাকট্র্যাক করে কোন কোন আইটেম নেওয়া হয়েছে তা সহজে বের করা যায়।",
          en: "Allows backtracking to recover the exact chosen items.",
        },
        cons: {
          bn: "বড় `n` ও `W` হলে মেমরি দ্রুত বাড়ে।",
          en: "Memory scales with `n * W`.",
        },
        code: {
          js: `function maxKnapsackValue(weights, values, capacity) {
  const n = weights.length;
  const dp = Array.from({ length: n + 1 }, () => new Array(capacity + 1).fill(0));
  for (let i = 1; i <= n; i++) {
    const wt = weights[i - 1];
    const val = values[i - 1];
    for (let w = 0; w <= capacity; w++) {
      dp[i][w] = dp[i - 1][w];
      if (wt <= w) {
        dp[i][w] = Math.max(dp[i][w], val + dp[i - 1][w - wt]);
      }
    }
  }
  return dp[n][capacity];
}`,
          csharp: `public int MaxKnapsackValue(int[] weights, int[] values, int capacity) {
    int n = weights.Length;
    var dp = new int[n + 1, capacity + 1];
    for (int i = 1; i <= n; i++) {
        int wt = weights[i - 1], val = values[i - 1];
        for (int w = 0; w <= capacity; w++) {
            dp[i, w] = dp[i - 1, w];
            if (wt <= w) dp[i, w] = Math.Max(dp[i, w], val + dp[i - 1, w - wt]);
        }
    }
    return dp[n, capacity];
}`,
          c: `#include <stdlib.h>

static int maxInt(int a, int b) { return a > b ? a : b; }

int maxKnapsackValue(const int *weights, const int *values, int n, int capacity) {
    int cols = capacity + 1;
    int *dp = calloc((size_t)(n + 1) * (size_t)cols, sizeof(int));
    if (!dp) return 0;
    for (int i = 1; i <= n; i++) {
        int wt = weights[i - 1], val = values[i - 1];
        for (int w = 0; w <= capacity; w++) {
            int best = dp[(i - 1) * cols + w];
            if (wt <= w) {
                best = maxInt(best, val + dp[(i - 1) * cols + (w - wt)]);
            }
            dp[i * cols + w] = best;
        }
    }
    int ans = dp[n * cols + capacity];
    free(dp);
    return ans;
}`,
          rust: `pub fn max_knapsack_value(weights: &[i32], values: &[i32], capacity: i32) -> i32 {
    let n = weights.len();
    let cap = capacity as usize;
    let mut dp = vec![vec![0; cap + 1]; n + 1];
    for i in 1..=n {
        let wt = weights[i - 1] as usize;
        let val = values[i - 1];
        for w in 0..=cap {
            dp[i][w] = dp[i - 1][w];
            if wt <= w {
                dp[i][w] = dp[i][w].max(val + dp[i - 1][w - wt]);
            }
        }
    }
    dp[n][cap]
}`,
        },
      },
      {
        id: "optimal-rolling-1d",
        label: {
          bn: "১ডি রিভার্স-লুপ DP",
          en: "1D Reverse-Sweep DP",
        },
        badge: "Optimal",
        intuition: {
          bn: "প্রতিটি নতুন রো কেবল আগের রো-এর ছোট বা সমান কলামের ওপর নির্ভর করে। তাই ১ডি অ্যারেতে `capacity` থেকে উল্টো দিকে লুপ চালালে আগের রো-এর মান অক্ষত থাকে!",
          en: "Because updates only read smaller capacities from the prior row, sweeping `w` from `capacity` downward lets us reuse a single 1D array safely.",
        },
        steps: [
          { bn: "`dp = new Array(capacity + 1).fill(0)` তৈরি করুন।", en: "Create a zero-filled `dp` array of size `capacity + 1`." },
          { bn: "প্রতিটি আইটেম `(wt, val)` এর জন্য `w` কে `capacity` থেকে `wt` পর্যন্ত কমান।", en: "For each item `(wt, val)`, sweep `w` from `capacity` down to `wt`." },
          { bn: "`dp[w] = max(dp[w], val + dp[w - wt])`; শেষে `dp[capacity]` রিটার্ন করুন।", en: "Relax `dp[w] = max(dp[w], val + dp[w - wt])`; return `dp[capacity]`." },
        ],
        timeComplexity: "O(n * W)",
        spaceComplexity: "O(W)",
        timeExplain: {
          bn: "সর্বোচ্চ `n × W` ইটারেশন।",
          en: "At most `n * W` relaxations (`W = capacity`).",
        },
        spaceExplain: {
          bn: "কেবল একটি `W + 1` দৈর্ঘ্যের অ্যারে।",
          en: "Single 1D array of size `W + 1`.",
        },
        pros: {
          bn: "ন্যূনতম মেমরি, শূন্য রিকার্সন এবং অত্যন্ত সংক্ষিপ্ত কোড।",
          en: "Minimal memory, iterative, and remarkably concise.",
        },
        cons: {
          bn: "কোন আইটেম নেওয়া হয়েছে তা বের করতে হলে ২ডি টেবিল সংরক্ষণ করতে হবে।",
          en: "Cannot backtrack selected items without extra bookkeeping.",
        },
        code: {
          js: `function maxKnapsackValue(weights, values, capacity) {
  const dp = new Array(capacity + 1).fill(0);
  for (let i = 0; i < weights.length; i++) {
    const wt = weights[i];
    const val = values[i];
    for (let w = capacity; w >= wt; w--) {
      const candidate = val + dp[w - wt];
      if (candidate > dp[w]) dp[w] = candidate;
    }
  }
  return dp[capacity];
}`,
          csharp: `public int MaxKnapsackValue(int[] weights, int[] values, int capacity) {
    var dp = new int[capacity + 1];
    for (int i = 0; i < weights.Length; i++) {
        int wt = weights[i], val = values[i];
        for (int w = capacity; w >= wt; w--) {
            int candidate = val + dp[w - wt];
            if (candidate > dp[w]) dp[w] = candidate;
        }
    }
    return dp[capacity];
}`,
          c: `#include <stdlib.h>

int maxKnapsackValue(const int *weights, const int *values, int n, int capacity) {
    int *dp = calloc((size_t)(capacity + 1), sizeof(int));
    if (!dp) return 0;
    for (int i = 0; i < n; i++) {
        int wt = weights[i], val = values[i];
        for (int w = capacity; w >= wt; w--) {
            int candidate = val + dp[w - wt];
            if (candidate > dp[w]) dp[w] = candidate;
        }
    }
    int ans = dp[capacity];
    free(dp);
    return ans;
}`,
          rust: `pub fn max_knapsack_value(weights: &[i32], values: &[i32], capacity: i32) -> i32 {
    let cap = capacity as usize;
    let mut dp = vec![0; cap + 1];
    for (&wt_i32, &val) in weights.iter().zip(values.iter()) {
        let wt = wt_i32 as usize;
        for w in (wt..=cap).rev() {
            let candidate = val + dp[w - wt];
            if candidate > dp[w] {
                dp[w] = candidate;
            }
        }
    }
    dp[cap]
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "১ডি রিভার্স-লুপ DP (`O(n·W)` / `O(W)`) ০/১ ন্যাপস্যাকের আদর্শ সমাধান।",
        en: "1D reverse-sweep DP is the standard optimal solution for value-only 0/1 knapsack.",
      },
      rows: [
        {
          label: "Plain Recursion",
          time: "O(2^n)",
          space: "O(n)",
          bestWhen: { bn: "অতি ক্ষুদ্র `n` বা ধারণা স্পষ্ট করতে", en: "Tiny `n` or learning" },
          verdict: { bn: "অদক্ষ", en: "Too slow" },
        },
        {
          label: "2D DP Table",
          time: "O(n * W)",
          space: "O(n * W)",
          bestWhen: { bn: "কোন আইটেম নেওয়া হয়েছে বের করতে", en: "Reconstructing chosen items" },
          verdict: { bn: "ভালো", en: "Good" },
        },
        {
          label: "1D Reverse DP",
          time: "O(n * W)",
          space: "O(W)",
          bestWhen: { bn: "শুধু সর্বোচ্চ মূল্যমান দরকার", en: "Max value only" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "১ডি লুপ সামনের দিকে (`wt` থেকে `capacity`) চালালে সেটি **Unbounded Knapsack** হয়ে যায় (একই আইটেম বারবার নেওয়া হয়) — ০/১-এ অবশ্যই উল্টো লুপ চাই।",
        en: "Sweeping `w` forward turns this into unbounded knapsack (reusing the same item multiple times); always sweep backward for 0/1.",
      },
      {
        bn: "সব আইটেমের ওজন `capacity`-র চেয়ে বেশি হলে উত্তর `0` হতে হবে।",
        en: "If every item exceeds `capacity` (or `capacity === 0`), return `0`.",
      },
    ],
    entryFn: "maxKnapsackValue",
    starterCode: {
      js: `function maxKnapsackValue(weights, values, capacity) {
  // Take each item at most once without exceeding capacity
  return 0;
}`,
      csharp: `public class Solution {
    public int MaxKnapsackValue(int[] weights, int[] values, int capacity) {
        return 0;
    }
}`,
      c: `int maxKnapsackValue(const int *weights, const int *values, int n, int capacity) {
    return 0;
}`,
      rust: `pub fn max_knapsack_value(weights: &[i32], values: &[i32], capacity: i32) -> i32 {
    0
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: "w=[2,3,4,5], v=[3,4,5,6], cap=5",
        argsJson: "[[2,3,4,5], [3,4,5,6], 5]",
        expectedJson: "7",
      },
      {
        id: "t2",
        inputDisplay: "w=[1,3,4,5], v=[1,4,5,7], cap=7",
        argsJson: "[[1,3,4,5], [1,4,5,7], 7]",
        expectedJson: "9",
      },
      {
        id: "t3",
        inputDisplay: "w=[6,7,8], v=[10,20,30], cap=5",
        argsJson: "[[6,7,8], [10,20,30], 5]",
        expectedJson: "0",
        explanation: { bn: "কোনো আইটেমই ব্যাগে ধরে না।", en: "No item fits in capacity." },
      },
      {
        id: "t4",
        inputDisplay: "w=[1,2,3], v=[10,15,40], cap=0",
        argsJson: "[[1,2,3], [10,15,40], 0]",
        expectedJson: "0",
        explanation: { bn: "শূন্য ধারণক্ষমতা।", en: "Zero capacity edge case." },
      },
      {
        id: "t5",
        inputDisplay: "w=[2,2,3,4], v=[6,10,12,15], cap=6",
        argsJson: "[[2,2,3,4], [6,10,12,15], 6]",
        expectedJson: "25",
        explanation: { bn: "মূল্য/ওজন অনুপাত গ্রিডির ফাঁদ।", en: "Beats value/weight greedy (22)." },
      },
    ],
    relatedLessonSlug: "system-thinking-tradeoffs",
  },
  {
    slug: "max-contiguous-sum",
    number: 47,
    patternId: "greedy",
    difficulty: "Medium",
    rating: 1150,
    title: {
      bn: "সর্বোচ্চ সংলগ্ন যোগফল",
      en: "Max Contiguous Sum",
    },
    summary: {
      bn: "ঋণাত্মক মান থাকতে পারে এমন অ-ফাঁকা অ্যারে `nums`-এর দীর্ঘ-বা-হ্রস্ব যেকোনো অ-ফাঁকা সংলগ্ন সাবঅ্যারের সর্বোচ্চ যোগফল ক্যাডেনের (Kadane's) অ্যালগরিদমে নির্ণয় করুন।",
      en: "Given a non-empty integer array `nums` (possibly all negative), find the maximum contiguous subarray sum using Kadane's algorithm in `O(n)` time and `O(1)` space.",
    },
    statement: [
      {
        bn: "আপনাকে একটি অ-ফাঁকা পূর্ণসংখ্যার অ্যারে `nums` দেওয়া হয়েছে, যেখানে ধনাত্মক, শূন্য ও ঋণাত্মক সংখ্যা থাকতে পারে।",
        en: "You are given a non-empty integer array `nums` that may contain positive, zero, and negative values.",
      },
      {
        bn: "অন্তত একটি উপাদানযুক্ত সংলগ্ন সাবঅ্যারে বেছে নিয়ে তার সর্বোচ্চ সম্ভাব্য যোগফল রিটার্ন করুন। সব সংখ্যা ঋণাত্মক হলে সবচেয়ে বড় (কম ঋণাত্মক) একক উপাদানটিই হবে উত্তর।",
        en: "Find the non-empty contiguous subarray with the largest sum and return that sum. If all numbers are negative, return the largest single element.",
      },
    ],
    examples: [
      {
        input: "nums = [-2,1,-3,4,-1,2,1,-5,4]",
        output: "6",
        explanation: {
          bn: "সাবঅ্যারে `[4, -1, 2, 1]`-এর যোগফল `6`, যা সর্বোচ্চ।",
          en: "Subarray `[4, -1, 2, 1]` has the largest sum `6`.",
        },
      },
      {
        input: "nums = [-8,-3,-6,-2,-5,-4]",
        output: "-2",
        explanation: {
          bn: "সবগুলো সংখ্যা ঋণাত্মক হওয়ায় একক সাবঅ্যারে `[-2]` সর্বোচ্চ যোগফল দেয়।",
          en: "Because all values are negative, the single-element subarray `[-2]` is optimal.",
        },
      },
    ],
    constraints: [
      "1 <= nums.length <= 10^5",
      "-10^4 <= nums[i] <= 10^4",
    ],
    hints: [
      {
        bn: "আগের রানিং যোগফল যদি ঋণাত্মক হয়, তবে তা পরের উপাদানের সাথে যোগ করে লাভ নেই — বরং নতুন সাবঅ্যারে শুরু করাই ভালো।",
        en: "A negative running sum only drags down future elements; starting fresh at `nums[i]` is strictly better.",
      },
      {
        bn: "ক্যাডেনের নিয়ম: `cur = max(nums[i], cur + nums[i])`, `best = max(best, cur)`।",
        en: "Kadane's rule: `cur = max(nums[i], cur + nums[i])`, `best = max(best, cur)`.",
      },
      {
        bn: "সব সংখ্যা ঋণাত্মক হতে পারে বলে `best` কখনোই `0` দিয়ে শুরু করবেন না — শুরু করুন `nums[0]` দিয়ে!",
        en: "Never initialize `best = 0`; initialize both `cur` and `best` to `nums[0]`.",
      },
    ],
    breakdown: [
      {
        bn: "প্রতিটি ইনডেক্স `i`-তে প্রশ্ন করুন: `i`-তে শেষ হওয়া সেরা সাবঅ্যারেটি কি আগেরটির সাথে যুক্ত হবে, নাকি `nums[i]` থেকে নতুন শুরু হবে?",
        en: "At each index `i`, ask: should the best subarray ending at `i` extend the previous run or start fresh at `nums[i]`?",
      },
      {
        bn: "গ্রিডি সিদ্ধান্ত: `cur + nums[i] > nums[i]` (অর্থাৎ `cur > 0`) হলেই কেবল আগের রান রাখুন।",
        en: "Greedy decision: extend the previous run only when it adds positive value (`cur > 0`).",
      },
      {
        bn: "প্রতি ধাপে বৈশ্বিক সর্বোচ্চ `best` আপডেট করে শেষে রিটার্ন করুন।",
        en: "Track the global maximum `best` across all ending positions and return it.",
      },
    ],
    approaches: [
      {
        id: "brute-pairs",
        label: {
          bn: "সব সাবঅ্যারে পরীক্ষা (Brute Force)",
          en: "Enumerate All Subarrays",
        },
        badge: "Brute Force",
        intuition: {
          bn: "প্রতিটি শুরুর ইনডেক্স `i` থেকে শেষ ইনডেক্স `j` পর্যন্ত চলমান যোগফল বের করে সর্বোচ্চ মান সংরক্ষণ করি।",
          en: "Try every starting index `i` and extend `j` to the end while tracking the best running sum.",
        },
        steps: [
          { bn: "`best = nums[0]` সেট করুন।", en: "Initialize `best = nums[0]`." },
          { bn: "প্রতিটি `i = 0..n-1` এর জন্য `sum = 0` ধরে `j = i..n-1` যোগ করুন।", en: "For each start `i`, accumulate `sum` over `j = i..n-1`." },
          { bn: "প্রতি ধাপে `best = max(best, sum)`।", en: "Update `best = max(best, sum)` at every step." },
        ],
        timeComplexity: "O(n^2)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "মোট `n(n + 1) / 2` টি সাবঅ্যারে পরীক্ষা করা হয়।",
          en: "Checks all `n(n + 1) / 2` subarrays.",
        },
        spaceExplain: {
          bn: "কেবল দুটি লোকাল ভ্যারিয়েবল (`best`, `sum`)।",
          en: "Only two local scalar variables.",
        },
        pros: {
          bn: "খুব সহজ এবং কনস্ট্যান্ট স্পেস ব্যবহার করে।",
          en: "Trivial to implement with `O(1)` space.",
        },
        cons: {
          bn: "`n = 10^5` হলে প্রায় `5×10^9` অপারেশন লাগে — টাইমআউট।",
          en: "Far too slow for `n = 10^5`.",
        },
        code: {
          js: `function maxContiguousSum(nums) {
  let best = nums[0];
  for (let i = 0; i < nums.length; i++) {
    let sum = 0;
    for (let j = i; j < nums.length; j++) {
      sum += nums[j];
      if (sum > best) best = sum;
    }
  }
  return best;
}`,
          csharp: `public int MaxContiguousSum(int[] nums) {
    int best = nums[0];
    for (int i = 0; i < nums.Length; i++) {
        int sum = 0;
        for (int j = i; j < nums.Length; j++) {
            sum += nums[j];
            if (sum > best) best = sum;
        }
    }
    return best;
}`,
          c: `int maxContiguousSum(const int *nums, int n) {
    int best = nums[0];
    for (int i = 0; i < n; i++) {
        int sum = 0;
        for (int j = i; j < n; j++) {
            sum += nums[j];
            if (sum > best) best = sum;
        }
    }
    return best;
}`,
          rust: `pub fn max_contiguous_sum(nums: &[i32]) -> i32 {
    let mut best = nums[0];
    for i in 0..nums.len() {
        let mut sum = 0;
        for &val in &nums[i..] {
            sum += val;
            if sum > best { best = sum; }
        }
    }
    best
}`,
        },
      },
      {
        id: "better-divide-conquer",
        label: {
          bn: "ডিভাইড অ্যান্ড কনকোয়ার",
          en: "Divide & Conquer",
        },
        badge: "Better",
        intuition: {
          bn: "অ্যারেকে মাঝে ভাগ করলে সর্বোচ্চ সাবঅ্যারে হয় বাম অর্ধে, নয় ডান অর্ধে, নয়তো মাঝখান (`mid`) পার হয়ে থাকবে।",
          en: "Split at `mid`; the best subarray lies entirely left, entirely right, or crosses `mid`.",
        },
        steps: [
          { bn: "বেস কেস: `l === r` হলে `nums[l]` রিটার্ন করুন।", en: "Base case: when `l == r`, return `nums[l]`." },
          { bn: "বাম ও ডান অর্ধের সেরা মান রিকার্সিভলি বের করুন।", en: "Recursively solve the left and right halves." },
          { bn: "`mid` থেকে বামে ও ডানে সর্বোচ্চ প্রসারণ যোগ করে ক্রসিং যোগফল বের করুন এবং তিনটির সর্বোচ্চ নিন।", en: "Compute the max crossing sum across `mid` and return the max of the three." },
        ],
        timeComplexity: "O(n log n)",
        spaceComplexity: "O(log n)",
        timeExplain: {
          bn: "`T(n) = 2T(n/2) + O(n)` রিকারেন্স থেকে `O(n log n)`।",
          en: "Follows `T(n) = 2T(n/2) + O(n)` -> `O(n log n)`.",
        },
        spaceExplain: {
          bn: "সুষম রিকার্সন ট্রির গভীরতা `O(log n)`।",
          en: "Balanced recursion stack depth is `O(log n)`.",
        },
        pros: {
          bn: "প্যারালাল কম্পিউটেশন বা সেগমেন্ট ট্রির ভিত্তি হিসেবে দারুণ উপযোগী।",
          en: "Generalizes directly to segment trees for range max-subarray queries.",
        },
        cons: {
          bn: "সাধারণ একক প্রশ্নে ক্যাডেনের চেয়ে ধীর ও বেশি জটিল।",
          en: "Slower and more verbose than Kadane's algorithm.",
        },
        code: {
          js: `function maxContiguousSum(nums) {
  function solve(l, r) {
    if (l === r) return nums[l];
    const mid = (l + r) >> 1;
    const leftBest = solve(l, mid);
    const rightBest = solve(mid + 1, r);

    let sum = 0;
    let bestLeft = -Infinity;
    for (let i = mid; i >= l; i--) {
      sum += nums[i];
      if (sum > bestLeft) bestLeft = sum;
    }

    sum = 0;
    let bestRight = -Infinity;
    for (let i = mid + 1; i <= r; i++) {
      sum += nums[i];
      if (sum > bestRight) bestRight = sum;
    }

    return Math.max(leftBest, rightBest, bestLeft + bestRight);
  }
  return solve(0, nums.length - 1);
}`,
          csharp: `public int MaxContiguousSum(int[] nums) {
    int Solve(int l, int r) {
        if (l == r) return nums[l];
        int mid = l + (r - l) / 2;
        int leftBest = Solve(l, mid);
        int rightBest = Solve(mid + 1, r);

        int sum = 0, bestLeft = int.MinValue;
        for (int i = mid; i >= l; i--) {
            sum += nums[i];
            if (sum > bestLeft) bestLeft = sum;
        }
        sum = 0;
        int bestRight = int.MinValue;
        for (int i = mid + 1; i <= r; i++) {
            sum += nums[i];
            if (sum > bestRight) bestRight = sum;
        }
        return Math.Max(Math.Max(leftBest, rightBest), bestLeft + bestRight);
    }
    return Solve(0, nums.Length - 1);
}`,
          c: `#include <limits.h>

static int maxInt(int a, int b) { return a > b ? a : b; }

static int solve(const int *nums, int l, int r) {
    if (l == r) return nums[l];
    int mid = l + (r - l) / 2;
    int leftBest = solve(nums, l, mid);
    int rightBest = solve(nums, mid + 1, r);

    int sum = 0, bestLeft = INT_MIN;
    for (int i = mid; i >= l; i--) {
        sum += nums[i];
        if (sum > bestLeft) bestLeft = sum;
    }
    sum = 0;
    int bestRight = INT_MIN;
    for (int i = mid + 1; i <= r; i++) {
        sum += nums[i];
        if (sum > bestRight) bestRight = sum;
    }
    return maxInt(maxInt(leftBest, rightBest), bestLeft + bestRight);
}

int maxContiguousSum(const int *nums, int n) {
    return solve(nums, 0, n - 1);
}`,
          rust: `pub fn max_contiguous_sum(nums: &[i32]) -> i32 {
    fn solve(nums: &[i32], l: usize, r: usize) -> i32 {
        if l == r { return nums[l]; }
        let mid = l + (r - l) / 2;
        let left_best = solve(nums, l, mid);
        let right_best = solve(nums, mid + 1, r);

        let mut sum = 0;
        let mut best_left = i32::MIN;
        for i in (l..=mid).rev() {
            sum += nums[i];
            if sum > best_left { best_left = sum; }
        }
        sum = 0;
        let mut best_right = i32::MIN;
        for &val in &nums[mid + 1..=r] {
            sum += val;
            if sum > best_right { best_right = sum; }
        }
        left_best.max(right_best).max(best_left + best_right)
    }
    solve(nums, 0, nums.len() - 1)
}`,
        },
      },
      {
        id: "optimal-kadane",
        label: {
          bn: "ক্যাডেনের অ্যালগরিদম",
          en: "Kadane's Algorithm",
        },
        badge: "Optimal",
        intuition: {
          bn: "একটি সিঙ্গেল পাসে `cur` ধরে রাখি (`i`-তে শেষ হওয়া সেরা যোগফল)। আগের `cur` ঋণাত্মক হলে তা ফেলে দিয়ে `nums[i]` থেকে নতুন শুরু করি!",
          en: "Maintain the best sum ending at the current index in a single pass, discarding any negative prefix immediately.",
        },
        steps: [
          { bn: "`cur = nums[0]`, `best = nums[0]` সেট করুন।", en: "Initialize `cur = nums[0]` and `best = nums[0]`." },
          { bn: "`i = 1..n-1`: `cur = max(nums[i], cur + nums[i])`।", en: "For `i = 1..n-1`, set `cur = max(nums[i], cur + nums[i])`." },
          { bn: "`best = max(best, cur)` আপডেট করে শেষে `best` রিটার্ন করুন।", en: "Update `best = max(best, cur)` and return `best`." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "মাত্র একটি লিনিয়ার পাস — তাত্ত্বিক নিম্নসীমা।",
          en: "Single linear pass — theoretically optimal.",
        },
        spaceExplain: {
          bn: "কেবল ২টি লোকাল ভ্যারিয়েবল (`cur`, `best`)।",
          en: "Only 2 scalar variables (`cur`, `best`).",
        },
        pros: {
          bn: "সবচেয়ে ছোট, পরিষ্কার ও দ্রুততম সমাধান।",
          en: "Shortest, cleanest, and fastest possible.",
        },
        cons: {
          bn: "বারবার রেঞ্জ কোয়েরির জন্য সেগমেন্ট ট্রি (Divide & Conquer) ভালো।",
          en: "For dynamic range queries, a segment tree is needed instead.",
        },
        code: {
          js: `function maxContiguousSum(nums) {
  let cur = nums[0];
  let best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    cur = Math.max(nums[i], cur + nums[i]);
    if (cur > best) best = cur;
  }
  return best;
}`,
          csharp: `public int MaxContiguousSum(int[] nums) {
    int cur = nums[0];
    int best = nums[0];
    for (int i = 1; i < nums.Length; i++) {
        cur = Math.Max(nums[i], cur + nums[i]);
        if (cur > best) best = cur;
    }
    return best;
}`,
          c: `int maxContiguousSum(const int *nums, int n) {
    int cur = nums[0];
    int best = nums[0];
    for (int i = 1; i < n; i++) {
        int extend = cur + nums[i];
        cur = nums[i] > extend ? nums[i] : extend;
        if (cur > best) best = cur;
    }
    return best;
}`,
          rust: `pub fn max_contiguous_sum(nums: &[i32]) -> i32 {
    let mut cur = nums[0];
    let mut best = nums[0];
    for &val in &nums[1..] {
        cur = val.max(cur + val);
        if cur > best { best = cur; }
    }
    best
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "ক্যাডেনের অ্যালগরিদম (`O(n)` / `O(1)`) যেকোনো একক ম্যাক্স-সাবঅ্যারে সমস্যার অবিসংবাদিত সেরা সমাধান।",
        en: "Kadane's algorithm is the definitive `O(n)` time, `O(1)` space solution.",
      },
      rows: [
        {
          label: "All Subarrays",
          time: "O(n^2)",
          space: "O(1)",
          bestWhen: { bn: "শুধু ধারণা যাচাই", en: "Sanity-checking small inputs" },
          verdict: { bn: "অদক্ষ", en: "Too slow" },
        },
        {
          label: "Divide & Conquer",
          time: "O(n log n)",
          space: "O(log n)",
          bestWhen: { bn: "সেগমেন্ট ট্রি রেঞ্জ কোয়েরির ভিত্তি", en: "Building segment trees" },
          verdict: { bn: "ভালো", en: "Good" },
        },
        {
          label: "Kadane's Algorithm",
          time: "O(n)",
          space: "O(1)",
          bestWhen: { bn: "সাধারণ সব সিঙ্গেল-পাস ইনপুট", en: "All single-query inputs" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "`best = 0` দিয়ে শুরু করলে সব ঋণাত্মক অ্যারেতে (যেমন `[-8, -3, -6]`) ভুল করে `0` রিটার্ন হবে — সবসময় `nums[0]` দিয়ে শুরু করুন।",
        en: "Initializing `best = 0` wrongly returns `0` on all-negative arrays; always start from `nums[0]`.",
      },
      {
        bn: "লুপের শুরুতে `cur = 0` না রেখে `nums[0]` থেকে শুরু করে `i = 1` থেকে চালানো সবচেয়ে নিরাপদ।",
        en: "Seeding both `cur` and `best` with `nums[0]` and iterating from `i = 1` avoids empty-subarray bugs.",
      },
    ],
    entryFn: "maxContiguousSum",
    starterCode: {
      js: `function maxContiguousSum(nums) {
  // Return maximum non-empty contiguous subarray sum
  return 0;
}`,
      csharp: `public class Solution {
    public int MaxContiguousSum(int[] nums) {
        return 0;
    }
}`,
      c: `int maxContiguousSum(const int *nums, int n) {
    return 0;
}`,
      rust: `pub fn max_contiguous_sum(nums: &[i32]) -> i32 {
    0
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: "[-2,1,-3,4,-1,2,1,-5,4]",
        argsJson: "[[-2,1,-3,4,-1,2,1,-5,4]]",
        expectedJson: "6",
      },
      {
        id: "t2",
        inputDisplay: "[-8,-3,-6,-2,-5,-4]",
        argsJson: "[[-8,-3,-6,-2,-5,-4]]",
        expectedJson: "-2",
        explanation: { bn: "সব উপাদান ঋণাত্মক।", en: "All elements are negative." },
      },
      {
        id: "t3",
        inputDisplay: "[5]",
        argsJson: "[[5]]",
        expectedJson: "5",
      },
      {
        id: "t4",
        inputDisplay: "[-7]",
        argsJson: "[[-7]]",
        expectedJson: "-7",
        explanation: { bn: "একক ঋণাত্মক উপাদান।", en: "Single negative element." },
      },
      {
        id: "t5",
        inputDisplay: "[5,4,-1,7,8]",
        argsJson: "[[5,4,-1,7,8]]",
        expectedJson: "23",
      },
    ],
    relatedLessonSlug: "csharp-loops-arrays",
  },
  {
    slug: "min-hops-to-end",
    number: 48,
    patternId: "greedy",
    difficulty: "Medium",
    rating: 1350,
    title: {
      bn: "শেষ প্রান্তে ন্যূনতম লাফ",
      en: "Minimum Hops to End",
    },
    summary: {
      bn: "প্রতিটি ইনডেক্স `i` থেকে সর্বোচ্চ `nums[i]` ঘর লাফানো গেলে (শেষ ইনডেক্সে পৌঁছানো নিশ্চিত), গ্রিডি উইন্ডো পদ্ধতিতে `O(n)` সময়ে সর্বনিম্ন কতটি লাফে শেষ প্রান্তে পৌঁছানো যায় তা বের করুন।",
      en: "Given `nums` where `nums[i]` is the maximum jump length from index `i` (last index guaranteed reachable), return the minimum number of jumps to reach the last index in `O(n)` time.",
    },
    statement: [
      {
        bn: "আপনি `0` ইনডেক্সে দাঁড়িয়ে আছেন। যেকোনো ইনডেক্স `i` থেকে আপনি সামনের দিকে `1` থেকে সর্বোচ্চ `nums[i]` ঘর পর্যন্ত লাফ দিতে পারেন (অর্থাৎ `i + 1` থেকে `min(n - 1, i + nums[i])`)।",
        en: "Start at index `0`. From index `i`, you may jump forward up to `nums[i]` steps to any index `i + step` (`0 <= step <= nums[i]`).",
      },
      {
        bn: "শেষ ইনডেক্স `n - 1` এ পৌঁছানো সম্ভব — এটি নিশ্চিত। সেখানে পৌঁছাতে সর্বনিম্ন কতটি লাফ (`jumps`) লাগবে তা রিটার্ন করুন। (`n <= 1` হলে উত্তর `0`।)",
        en: "It is guaranteed that you can reach the last index `n - 1`. Return the minimum number of jumps required (`0` when `n <= 1`).",
      },
    ],
    examples: [
      {
        input: "nums = [2,3,1,1,4]",
        output: "2",
        explanation: {
          bn: "ইনডেক্স `0` থেকে `1`-এ (১ম লাফ), তারপর `1` থেকে সরাসরি `4`-এ (২য় লাফ) পৌঁছানো যায়।",
          en: "Jump `0 -> 1` (hop 1), then `1 -> 4` (hop 2).",
        },
      },
      {
        input: "nums = [2,3,0,1,4]",
        output: "2",
        explanation: {
          bn: "ইনডেক্স `2` এর মান `0` হওয়া সত্ত্বেও `0 -> 1 -> 4` পথে মাত্র `2` টি লাফেই শেষ প্রান্তে যাওয়া যায়।",
          en: "Even with the `0` trap at index `2`, jumping `0 -> 1 -> 4` takes `2` hops.",
        },
      },
    ],
    constraints: [
      "1 <= nums.length <= 10^4",
      "0 <= nums[i] <= 10^4",
      "The last index is guaranteed to be reachable",
    ],
    hints: [
      {
        bn: "প্রতিটি লাফকে একটি BFS লেভেল বা উইন্ডো হিসেবে ভাবুন: `[windowStart .. currentEnd]` হলো ঠিক `jumps` লাফে পৌঁছানো যায় এমন সব ইনডেক্স।",
        en: "Think of each jump as a BFS level `[start .. currentEnd]`: all indices reachable in exactly `jumps` hops.",
      },
      {
        bn: "বর্তমান উইন্ডো স্ক্যান করার সময় পরের উইন্ডোর সর্বোচ্চ সীমানা `farthest = max(farthest, i + nums[i])` হিসাব করে রাখুন।",
        en: "As you scan the current window, track the farthest reachable index `farthest = max(farthest, i + nums[i])`.",
      },
      {
        bn: "`i === currentEnd` এ পৌঁছালেই (শেষ ইনডেক্সের আগে: `i < n - 1`) একটি নতুন লাফ নিন: `jumps++`, `currentEnd = farthest`।",
        en: "When `i === currentEnd` (looping only up to `n - 2`), increment `jumps` and advance `currentEnd = farthest`.",
      },
    ],
    breakdown: [
      {
        bn: "ধরুন `currentEnd` হলো বর্তমান লাফে পৌঁছানো যায় এমন শেষ ইনডেক্স, আর `farthest` হলো পরের লাফে সর্বোচ্চ যেখানে যাওয়া যাবে।",
        en: "Maintain `currentEnd` (end of the current hop window) and `farthest` (end of the next hop window).",
      },
      {
        bn: "লুপ চালান কেবল `i = 0` থেকে `n - 2` পর্যন্ত — কারণ `n - 1` এ পৌঁছানো মানেই কাজ শেষ, নতুন লাফ নেওয়ার দরকার নেই!",
        en: "Loop strictly over `i = 0..n-2` so you never count an extra jump after already reaching `n - 1`.",
      },
      {
        bn: "যখন `i === currentEnd`, `jumps++` করুন এবং `currentEnd = farthest` করুন। যদি `currentEnd >= n - 1` হয়, তখনই ব্রেক করতে পারেন।",
        en: "Whenever `i == currentEnd`, commit one hop (`jumps++`, `currentEnd = farthest`) and optionally break early once `currentEnd >= n - 1`.",
      },
    ],
    approaches: [
      {
        id: "brute-recursion",
        label: {
          bn: "সরাসরি রিকার্সন (Brute Force)",
          en: "Plain Recursion",
        },
        badge: "Brute Force",
        intuition: {
          bn: "প্রতিটি ইনডেক্স `i` থেকে `1..nums[i]` পর্যন্ত প্রতিটি বৈধ লাফ রিকার্সিভলি পরীক্ষা করে ন্যূনতম মান নিই।",
          en: "Try every jump length from `1` to `nums[i]` recursively and return the minimum hops to the end.",
        },
        steps: [
          { bn: "`i >= n - 1` হলে `0` রিটার্ন করুন।", en: "Return `0` once `i >= n - 1`." },
          { bn: "`step = 1..nums[i]` লুপ চালিয়ে `1 + dfs(i + step)` এর সর্বনিম্ন বের করুন।", en: "Loop `step = 1..nums[i]` and take `min(1 + dfs(i + step))`." },
          { bn: "`dfs(0)` রিটার্ন করুন।", en: "Return `dfs(0)`." },
        ],
        timeComplexity: "O(k^n)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "গড় লাফের সীমা `k` হলে শাখা সংখ্যা এক্সপোনেনশিয়ালভাবে বাড়ে।",
          en: "Exponential branching factor depending on jump sizes.",
        },
        spaceExplain: {
          bn: "কল-স্ট্যাকের গভীরতা সর্বোচ্চ `n`।",
          en: "Recursion stack can reach depth `n`.",
        },
        pros: {
          bn: "সবচেয়ে সরল ব্রুট-ফোর্স মডেল।",
          en: "Simple exhaustive search model.",
        },
        cons: {
          bn: "বড় অ্যারেতে দ্রুত টাইমআউট হয়।",
          en: "Times out quickly on larger inputs.",
        },
        code: {
          js: `function minHopsToEnd(nums) {
  const n = nums.length;
  function dfs(i) {
    if (i >= n - 1) return 0;
    let best = Infinity;
    const limit = Math.min(n - 1, i + nums[i]);
    for (let next = i + 1; next <= limit; next++) {
      best = Math.min(best, 1 + dfs(next));
    }
    return best;
  }
  return dfs(0);
}`,
          csharp: `public int MinHopsToEnd(int[] nums) {
    int n = nums.Length;
    int Dfs(int i) {
        if (i >= n - 1) return 0;
        int best = n;
        int limit = Math.Min(n - 1, i + nums[i]);
        for (int next = i + 1; next <= limit; next++) {
            int cand = 1 + Dfs(next);
            if (cand < best) best = cand;
        }
        return best;
    }
    return Dfs(0);
}`,
          c: `static int dfs(const int *nums, int n, int i) {
    if (i >= n - 1) return 0;
    int best = n;
    int limit = i + nums[i];
    if (limit >= n) limit = n - 1;
    for (int next = i + 1; next <= limit; next++) {
        int cand = 1 + dfs(nums, n, next);
        if (cand < best) best = cand;
    }
    return best;
}

int minHopsToEnd(const int *nums, int n) {
    return dfs(nums, n, 0);
}`,
          rust: `pub fn min_hops_to_end(nums: &[i32]) -> i32 {
    fn dfs(nums: &[i32], i: usize) -> i32 {
        let n = nums.len();
        if i >= n - 1 { return 0; }
        let mut best = n as i32;
        let limit = (n - 1).min(i + nums[i] as usize);
        for next in (i + 1)..=limit {
            let cand = 1 + dfs(nums, next);
            if cand < best { best = cand; }
        }
        best
    }
    dfs(nums, 0)
}`,
        },
      },
      {
        id: "better-dp",
        label: {
          bn: "বটম-আপ DP",
          en: "Bottom-Up DP",
        },
        badge: "Better",
        intuition: {
          bn: "`dp[i]` হলো ইনডেক্স `i`-তে পৌঁছানোর ন্যূনতম লাফ। প্রতিটি `i` থেকে তার পৌঁছানো যায় এমন সব `j`-তে `dp[i] + 1` রিল্যাক্স করি।",
          en: "Track minimum hops `dp[i]` to reach every index, relaxing all forward indices `j` reachable from `i`.",
        },
        steps: [
          { bn: "`dp = new Array(n).fill(n)`, `dp[0] = 0` সেট করুন।", en: "Initialize `dp` of length `n` with sentinel `n` and `dp[0] = 0`." },
          { bn: "`i = 0..n-1`: `j = i+1..min(n-1, i+nums[i])` এর জন্য `dp[j] = min(dp[j], dp[i] + 1)`।", en: "For each `i`, relax `dp[j] = min(dp[j], dp[i] + 1)` for all reachable `j`." },
          { bn: "`dp[n - 1]` রিটার্ন করুন।", en: "Return `dp[n - 1]`." },
        ],
        timeComplexity: "O(n^2)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "বড় লাফ মান থাকলে প্রতিটি ইনডেক্স প্রায় বাকি সব ইনডেক্স আপডেট করে।",
          en: "Large jump ranges can make inner loops scan up to `O(n)` indices each.",
        },
        spaceExplain: {
          bn: "`n` দৈর্ঘ্যের `dp` অ্যারে।",
          en: "Allocates a DP array of length `n`.",
        },
        pros: {
          bn: "পৌঁছানো সম্ভব কিনা তাও সহজে চেক করা যায়।",
          en: "Works even if reachability were not guaranteed.",
        },
        cons: {
          bn: "গ্রিডি উইন্ডোর তুলনায় ধীর (`O(n^2)` বনাম `O(n)`)।",
          en: "Slower and heavier than the `O(n)` greedy window.",
        },
        code: {
          js: `function minHopsToEnd(nums) {
  const n = nums.length;
  const dp = new Array(n).fill(n);
  dp[0] = 0;
  for (let i = 0; i < n; i++) {
    const limit = Math.min(n - 1, i + nums[i]);
    for (let j = i + 1; j <= limit; j++) {
      if (dp[i] + 1 < dp[j]) dp[j] = dp[i] + 1;
    }
  }
  return dp[n - 1];
}`,
          csharp: `public int MinHopsToEnd(int[] nums) {
    int n = nums.Length;
    var dp = new int[n];
    Array.Fill(dp, n);
    dp[0] = 0;
    for (int i = 0; i < n; i++) {
        int limit = Math.Min(n - 1, i + nums[i]);
        for (int j = i + 1; j <= limit; j++) {
            if (dp[i] + 1 < dp[j]) dp[j] = dp[i] + 1;
        }
    }
    return dp[n - 1];
}`,
          c: `#include <stdlib.h>

int minHopsToEnd(const int *nums, int n) {
    int *dp = malloc((size_t)n * sizeof(int));
    if (!dp) return 0;
    for (int i = 0; i < n; i++) dp[i] = n;
    dp[0] = 0;
    for (int i = 0; i < n; i++) {
        int limit = i + nums[i];
        if (limit >= n) limit = n - 1;
        for (int j = i + 1; j <= limit; j++) {
            if (dp[i] + 1 < dp[j]) dp[j] = dp[i] + 1;
        }
    }
    int ans = dp[n - 1];
    free(dp);
    return ans;
}`,
          rust: `pub fn min_hops_to_end(nums: &[i32]) -> i32 {
    let n = nums.len();
    let mut dp = vec![n as i32; n];
    dp[0] = 0;
    for i in 0..n {
        let limit = (n - 1).min(i + nums[i] as usize);
        for j in (i + 1)..=limit {
            if dp[i] + 1 < dp[j] {
                dp[j] = dp[i] + 1;
            }
        }
    }
    dp[n - 1]
}`,
        },
      },
      {
        id: "optimal-greedy-window",
        label: {
          bn: "গ্রিডি BFS উইন্ডো",
          en: "Greedy BFS Window",
        },
        badge: "Optimal",
        intuition: {
          bn: "কোনো কিউ বা DP ছাড়াই শুধু বর্তমান লাফের শেষ সীমানা (`currentEnd`) ও পরের লাফের সর্বোচ্চ নাগাল (`farthest`) ধরে এক পাসে সর্বনিম্ন লাফ গুনি!",
          en: "Track only the current hop boundary (`currentEnd`) and next farthest reach (`farthest`) to simulate BFS levels in `O(n)` time and `O(1)` space.",
        },
        steps: [
          { bn: "`jumps = 0`, `currentEnd = 0`, `farthest = 0` সেট করুন।", en: "Initialize `jumps = 0`, `currentEnd = 0`, `farthest = 0`." },
          { bn: "`i = 0..n-2`: `farthest = max(farthest, i + nums[i])`।", en: "Loop `i = 0..n-2`, updating `farthest = max(farthest, i + nums[i])`." },
          { bn: "`i === currentEnd` হলে `jumps++`, `currentEnd = farthest` (এবং `currentEnd >= n - 1` হলে থামুন)।", en: "When `i == currentEnd`, bump `jumps++`, set `currentEnd = farthest`, and break if `currentEnd >= n - 1`." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "প্রতিটি ইনডেক্স সর্বোচ্চ একবার পরিদর্শন হয়।",
          en: "Visits each index at most once.",
        },
        spaceExplain: {
          bn: "কেবল ৩টি লোকাল ইন্টিজার ভ্যারিয়েবল।",
          en: "Only 3 integer variables; zero heap allocation.",
        },
        pros: {
          bn: "লিনিয়ার সময়, কনস্ট্যান্ট মেমরি ও খুব পরিষ্কার লজিক।",
          en: "Optimal `O(n)` time and `O(1)` space.",
        },
        cons: {
          bn: "গন্তব্য পৌঁছানো অসম্ভব হলে আলাদা চেক (`farthest <= i`) যোগ করতে হবে।",
          en: "Assumes reachability (otherwise check `if (i === farthest) return -1`).",
        },
        code: {
          js: `function minHopsToEnd(nums) {
  let jumps = 0;
  let currentEnd = 0;
  let farthest = 0;
  for (let i = 0; i < nums.length - 1; i++) {
    if (i + nums[i] > farthest) farthest = i + nums[i];
    if (i === currentEnd) {
      jumps++;
      currentEnd = farthest;
      if (currentEnd >= nums.length - 1) break;
    }
  }
  return jumps;
}`,
          csharp: `public int MinHopsToEnd(int[] nums) {
    int jumps = 0, currentEnd = 0, farthest = 0;
    for (int i = 0; i < nums.Length - 1; i++) {
        if (i + nums[i] > farthest) farthest = i + nums[i];
        if (i == currentEnd) {
            jumps++;
            currentEnd = farthest;
            if (currentEnd >= nums.Length - 1) break;
        }
    }
    return jumps;
}`,
          c: `int minHopsToEnd(const int *nums, int n) {
    int jumps = 0, currentEnd = 0, farthest = 0;
    for (int i = 0; i < n - 1; i++) {
        if (i + nums[i] > farthest) farthest = i + nums[i];
        if (i == currentEnd) {
            jumps++;
            currentEnd = farthest;
            if (currentEnd >= n - 1) break;
        }
    }
    return jumps;
}`,
          rust: `pub fn min_hops_to_end(nums: &[i32]) -> i32 {
    if nums.len() <= 1 { return 0; }
    let mut jumps = 0;
    let mut current_end = 0usize;
    let mut farthest = 0usize;
    for i in 0..(nums.len() - 1) {
        let reach = i + nums[i] as usize;
        if reach > farthest { farthest = reach; }
        if i == current_end {
            jumps += 1;
            current_end = farthest;
            if current_end >= nums.len() - 1 { break; }
        }
    }
    jumps
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "গ্রিডি BFS উইন্ডো (`O(n)` / `O(1)`) হলো সর্বনিম্ন লাফ বের করার সবচেয়ে দ্রুত ও মার্জিত সমাধান।",
        en: "The greedy BFS window achieves optimal `O(n)` time and `O(1)` space without a queue.",
      },
      rows: [
        {
          label: "Plain Recursion",
          time: "O(k^n)",
          space: "O(n)",
          bestWhen: { bn: "অতি ছোট ইনপুট বিশ্লেষণ", en: "Exploring brute search" },
          verdict: { bn: "অদক্ষ", en: "Too slow" },
        },
        {
          label: "Bottom-Up DP",
          time: "O(n^2)",
          space: "O(n)",
          bestWhen: { bn: "পৌঁছানো অনিশ্চিত হলে", en: "General DP baseline" },
          verdict: { bn: "ভালো", en: "Good" },
        },
        {
          label: "Greedy Window",
          time: "O(n)",
          space: "O(1)",
          bestWhen: { bn: "শেষ প্রান্ত পৌঁছানো নিশ্চিত", en: "Reachable last index" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "লুপ `i < nums.length` পর্যন্ত চালালে `n - 1` ইনডেক্সেও `i === currentEnd` হলে অকারণে ১টি অতিরিক্ত লাফ যোগ হয়ে যেতে পারে — সবসময় `i < nums.length - 1` রাখুন।",
        en: "Looping through `i < nums.length` can count an extra jump after already landing on `n - 1`; stop at `n - 2`.",
      },
      {
        bn: "একক উপাদান `[0]` ইনপুটে আমরা শুরুতেই গন্তব্যে থাকি, তাই উত্তর `0`।",
        en: "For a 1-element array `[0]`, you are already at the last index, so return `0`.",
      },
    ],
    entryFn: "minHopsToEnd",
    starterCode: {
      js: `function minHopsToEnd(nums) {
  // Return minimum hops to reach the last index
  return 0;
}`,
      csharp: `public class Solution {
    public int MinHopsToEnd(int[] nums) {
        return 0;
    }
}`,
      c: `int minHopsToEnd(const int *nums, int n) {
    return 0;
}`,
      rust: `pub fn min_hops_to_end(nums: &[i32]) -> i32 {
    0
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: "[2,3,1,1,4]",
        argsJson: "[[2,3,1,1,4]]",
        expectedJson: "2",
      },
      {
        id: "t2",
        inputDisplay: "[2,3,0,1,4]",
        argsJson: "[[2,3,0,1,4]]",
        expectedJson: "2",
        explanation: { bn: "মাঝের ০-কে এড়িয়ে যাওয়া।", en: "Skips over the zero trap at index 2." },
      },
      {
        id: "t3",
        inputDisplay: "[0]",
        argsJson: "[[0]]",
        expectedJson: "0",
        explanation: { bn: "শুরুতেই শেষ প্রান্ত।", en: "Already at the last index." },
      },
      {
        id: "t4",
        inputDisplay: "[5,1,1,1,1]",
        argsJson: "[[5,1,1,1,1]]",
        expectedJson: "1",
        explanation: { bn: "এক লাফেই গন্তব্য।", en: "Single jump clears the array." },
      },
      {
        id: "t5",
        inputDisplay: "[1,2,1,1,1]",
        argsJson: "[[1,2,1,1,1]]",
        expectedJson: "3",
      },
    ],
    relatedLessonSlug: "problem-solving-big-o",
  },
];
