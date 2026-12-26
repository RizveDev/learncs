import type { DsaProblem } from "@/types/content";

export const BATCH1_DP_MATH_PROBLEMS: DsaProblem[] = [
  {
    slug: "step-cost-climber",
    number: 13,
    patternId: "dp-1d",
    difficulty: "Easy",
    rating: 1100,
    title: {
      bn: "ধাপ-খরচ আরোহী",
      en: "Step Cost Climber",
    },
    summary: {
      bn: "প্রতিটি ধাপের টোল খরচ `costs` দেওয়া থাকলে ১ বা ২ ধাপ করে লাফিয়ে শেষ ইনডেক্স পার হওয়ার ন্যূনতম মোট খরচ নির্ণয় করুন।",
      en: "Given per-step toll costs, compute the minimum cost to step 1 or 2 positions at a time past the final index.",
    },
    statement: [
      {
        bn: "একটি চেকপয়েন্ট সিঁড়িতে `costs` হলো প্রতিটি ধাপের অ-ঋণাত্মক টোল খরচ। আপনি ইনডেক্স `0` অথবা `1` থেকে বিনামূল্যে শুরু করতে পারেন, এবং যেকোনো ধাপ `i` এ পা রাখলে `costs[i]` খরচ দিয়ে `i + 1` অথবা `i + 2` এ যেতে পারেন।",
        en: "A checkpoint stairway has non-negative step tolls in array `costs`. You may start at either index `0` or index `1` for free; paying `costs[i]` lets you advance to `i + 1` or `i + 2`.",
      },
      {
        bn: "শেষ ইনডেক্স পার হয়ে টপ (`index >= costs.length`) এ পৌঁছানোর সর্বনিম্ন মোট খরচ রিটার্ন করুন। (`costs.length === 1` হলে ইনডেক্স `1` থেকে শুরু করেই টপে থাকা যায়, তাই উত্তর `0`।)",
        en: "Return the minimum total cost to reach past the last index (`index >= costs.length`). If `costs.length === 1`, starting at index `1` already clears the stair for cost `0`.",
      },
    ],
    examples: [
      {
        input: "costs = [10,15,20]",
        output: "15",
        explanation: {
          bn: "ইনডেক্স `1` থেকে শুরু করে `15` খরচ দিয়ে ২ ধাপ লাফিয়ে সরাসরি টপ (`index = 3`) এ পৌঁছানো যায়।",
          en: "Start at index `1`, pay `15`, and jump 2 steps straight past index `2`.",
        },
      },
      {
        input: "costs = [1,100,1,1,1,100,1,1,100,1]",
        output: "6",
        explanation: {
          bn: "সব `100` এড়িয়ে `0 -> 2 -> 4 -> 6 -> 7 -> 9 -> top` পথে মোট খরচ `6`।",
          en: "Bypass every `100` via indices `0, 2, 4, 6, 7, 9` for total cost `6`.",
        },
      },
    ],
    constraints: [
      "1 <= costs.length <= 10^4",
      "0 <= costs[i] <= 10^4",
    ],
    hints: [
      {
        bn: "ধাপ `i`-এ পৌঁছানোর সেরা উপায় কেবল দুটি: `i - 1` থেকে আসা অথবা `i - 2` থেকে আসা।",
        en: "To arrive at position `i`, you must come from either `i - 1` or `i - 2`.",
      },
      {
        bn: "রিকারেন্স সম্পর্ক: `dp[i] = min(dp[i - 1] + costs[i - 1], dp[i - 2] + costs[i - 2])`।",
        en: "Recurrence: `dp[i] = min(dp[i - 1] + costs[i - 1], dp[i - 2] + costs[i - 2])`.",
      },
      {
        bn: "যেহেতু শুধু আগের ২টি মানই লাগে, পুরো অ্যারের বদলে দুটি ভ্যারিয়েবল (`prev2`, `prev1`) রাখলেই `O(1)` স্পেসে সমাধান হয়।",
        en: "Since only the previous two values are needed, replace the DP array with two rolling variables for `O(1)` space.",
      },
    ],
    breakdown: [
      {
        bn: "স্টেট সংজ্ঞায়িত করুন: `dp[i]` = পজিশন `i` তে পৌঁছানোর ন্যূনতম খরচ।",
        en: "Define state: `dp[i]` is the minimum cost to stand at position `i`.",
      },
      {
        bn: "বেস কেস: ইনডেক্স `0` ও `1` থেকে বিনামূল্যে শুরু করা যায় বলে `dp[0] = 0, dp[1] = 0`।",
        en: "Base cases: `dp[0] = 0` and `dp[1] = 0` since either starting index is free.",
      },
      {
        bn: "`i = 2` থেকে `n` পর্যন্ত রোলিং আপডেট চালিয়ে `dp[n]` রিটার্ন করুন।",
        en: "Iterate `i = 2..n` using rolling variables and return the final value.",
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
          bn: "প্রতিটি ধাপ থেকে ১ এবং ২ ধাপ লাফানোর সব সম্ভাব্য কম্বিনেশন পরীক্ষা করে সবচেয়ে কম মানটি নিই। ওভারল্যাপিং সাবপ্রবলেমের কারণে সময় এক্সপোনেনশিয়াল হয়।",
          en: "Try jumping 1 or 2 steps recursively from every position. Recomputes identical subproblems exponentially.",
        },
        steps: [
          { bn: "`costFrom(i)` লিখুন যা `i >= n` হলে `0` রিটার্ন করে।", en: "Define `costFrom(i)` returning `0` when `i >= n`." },
          { bn: "`costs[i] + min(costFrom(i+1), costFrom(i+2))` রিটার্ন করুন।", en: "Return `costs[i] + min(costFrom(i+1), costFrom(i+2))`." },
          { bn: "`min(costFrom(0), costFrom(1))` বের করুন।", en: "Answer is `min(costFrom(0), costFrom(1))`." },
        ],
        timeComplexity: "O(2^n)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "প্রতি ধাপে ২টি করে রিকার্সিভ কল হয়।",
          en: "Two branching calls per step without memoization.",
        },
        spaceExplain: {
          bn: "সর্বোচ্চ কল-স্ট্যাক গভীরতা `n`।",
          en: "Recursion stack reaches depth `n`.",
        },
        pros: {
          bn: "রিকারেন্স সম্পর্ক সরাসরি বোঝা যায়।",
          en: "Makes the recurrence relation crystal clear.",
        },
        cons: {
          bn: "`n > 40` হলেই ভীষণ ধীর হয়ে টাইমআউট হয়।",
          en: "Times out quickly once `n > 40`.",
        },
        code: {
          js: `function minStepCost(costs) {
  const n = costs.length;
  function costFrom(i) {
    if (i >= n) return 0;
    return costs[i] + Math.min(costFrom(i + 1), costFrom(i + 2));
  }
  return Math.min(costFrom(0), costFrom(1));
}`,
          csharp: `public int MinStepCost(int[] costs) {
    int CostFrom(int i) {
        if (i >= costs.Length) return 0;
        return costs[i] + Math.Min(CostFrom(i + 1), CostFrom(i + 2));
    }
    return Math.Min(CostFrom(0), CostFrom(1));
}`,
          c: `static int minInt(int a, int b) { return a < b ? a : b; }

static int costFrom(const int *costs, int n, int i) {
    if (i >= n) return 0;
    return costs[i] + minInt(costFrom(costs, n, i + 1), costFrom(costs, n, i + 2));
}

int minStepCost(const int *costs, int n) {
    return minInt(costFrom(costs, n, 0), costFrom(costs, n, 1));
}`,
          rust: `pub fn min_step_cost(costs: &[i32]) -> i32 {
    fn from(costs: &[i32], i: usize) -> i32 {
        if i >= costs.len() { return 0; }
        costs[i] + from(costs, i + 1).min(from(costs, i + 2))
    }
    from(costs, 0).min(from(costs, 1))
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
          bn: "প্রতিটি পজিশনের সেরা খরচ একবার হিসাব করে অ্যারেতে জমা রাখি যাতে একই হিসাব আর করতে না হয়।",
          en: "Compute each position's optimal cost once from left to right and store it in a DP table.",
        },
        steps: [
          { bn: "`dp = new Array(n + 1).fill(0)` তৈরি করুন।", en: "Create `dp` of length `n + 1` initialized to `0`." },
          {
            bn: "`i = 2..n`: `dp[i] = min(dp[i-1] + costs[i-1], dp[i-2] + costs[i-2])`।",
            en: "For `i = 2..n`, set `dp[i] = min(dp[i-1] + costs[i-1], dp[i-2] + costs[i-2])`.",
          },
          { bn: "`dp[n]` রিটার্ন করুন।", en: "Return `dp[n]`." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "একটি লিনিয়ার লুপে সব সমাধান হয়।",
          en: "Single linear pass over `costs`.",
        },
        spaceExplain: {
          bn: "`n + 1` দৈর্ঘ্যের DP অ্যারে লাগে।",
          en: "Allocates an array of size `n + 1`.",
        },
        pros: {
          bn: "সহজে পাথ রিকনস্ট্রাকশন বা ডিবাগ করা যায়।",
          en: "Easy to debug or reconstruct which steps were chosen.",
        },
        cons: {
          bn: "অপ্রয়োজনীয় `O(n)` মেমরি নেয়।",
          en: "Uses `O(n)` memory when only 2 previous values matter.",
        },
        code: {
          js: `function minStepCost(costs) {
  const n = costs.length;
  if (n <= 1) return 0;
  const dp = new Array(n + 1).fill(0);
  for (let i = 2; i <= n; i++) {
    dp[i] = Math.min(dp[i - 1] + costs[i - 1], dp[i - 2] + costs[i - 2]);
  }
  return dp[n];
}`,
          csharp: `public int MinStepCost(int[] costs) {
    int n = costs.Length;
    if (n <= 1) return 0;
    var dp = new int[n + 1];
    for (int i = 2; i <= n; i++) {
        dp[i] = Math.Min(dp[i - 1] + costs[i - 1], dp[i - 2] + costs[i - 2]);
    }
    return dp[n];
}`,
          c: `#include <stdlib.h>

static int minInt(int a, int b) { return a < b ? a : b; }

int minStepCost(const int *costs, int n) {
    if (n <= 1) return 0;
    int *dp = calloc((size_t)(n + 1), sizeof(int));
    for (int i = 2; i <= n; i++) {
        dp[i] = minInt(dp[i - 1] + costs[i - 1], dp[i - 2] + costs[i - 2]);
    }
    int ans = dp[n];
    free(dp);
    return ans;
}`,
          rust: `pub fn min_step_cost(costs: &[i32]) -> i32 {
    let n = costs.len();
    if n <= 1 { return 0; }
    let mut dp = vec![0; n + 1];
    for i in 2..=n {
        dp[i] = (dp[i - 1] + costs[i - 1]).min(dp[i - 2] + costs[i - 2]);
    }
    dp[n]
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
          bn: "`dp[i]` হিসাব করতে কেবল `dp[i - 1]` ও `dp[i - 2]` লাগে — তাই দুটি রেজিস্টার ভ্যারিয়েবলেই কাজ শেষ!",
          en: "Track only the last two optimal costs (`prev2`, `prev1`) in constant space.",
        },
        steps: [
          { bn: "`prev2 = 0`, `prev1 = 0` সেট করুন।", en: "Initialize `prev2 = 0`, `prev1 = 0`." },
          {
            bn: "`i = 2..n`: `cur = min(prev1 + costs[i-1], prev2 + costs[i-2])`, তারপর `prev2 = prev1`, `prev1 = cur`।",
            en: "For `i = 2..n`, compute `cur = min(prev1 + costs[i-1], prev2 + costs[i-2])` and shift variables forward.",
          },
          { bn: "`prev1` রিটার্ন করুন।", en: "Return `prev1`." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "প্রতিটি ধাপে কনস্ট্যান্ট কাজ করে এক পাসে শেষ।",
          en: "Single pass with constant work per step.",
        },
        spaceExplain: {
          bn: "কেবল ৩টি লোকাল ভ্যারিয়েবল — শূন্য হিপ অ্যালোকেশন।",
          en: "Only 3 local variables; zero heap allocation.",
        },
        pros: {
          bn: "সর্বোচ্চ গতি ও ন্যূনতম মেমরি ব্যবহার।",
          en: "Optimal time and constant memory.",
        },
        cons: {
          bn: "কোন কোন ধাপ বেছে নেওয়া হয়েছে তা আলাদাভাবে সংরক্ষণ করতে হলে পুরো DP টেবিল লাগবে।",
          en: "Cannot reconstruct the exact sequence of steps without keeping parent links.",
        },
        code: {
          js: `function minStepCost(costs) {
  const n = costs.length;
  if (n <= 1) return 0;
  let prev2 = 0;
  let prev1 = 0;
  for (let i = 2; i <= n; i++) {
    const cur = Math.min(prev1 + costs[i - 1], prev2 + costs[i - 2]);
    prev2 = prev1;
    prev1 = cur;
  }
  return prev1;
}`,
          csharp: `public int MinStepCost(int[] costs) {
    int n = costs.Length;
    if (n <= 1) return 0;
    int prev2 = 0, prev1 = 0;
    for (int i = 2; i <= n; i++) {
        int cur = Math.Min(prev1 + costs[i - 1], prev2 + costs[i - 2]);
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;
}`,
          c: `int minStepCost(const int *costs, int n) {
    if (n <= 1) return 0;
    int prev2 = 0, prev1 = 0;
    for (int i = 2; i <= n; i++) {
        int a = prev1 + costs[i - 1];
        int b = prev2 + costs[i - 2];
        int cur = a < b ? a : b;
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;
}`,
          rust: `pub fn min_step_cost(costs: &[i32]) -> i32 {
    let n = costs.len();
    if n <= 1 { return 0; }
    let (mut prev2, mut prev1) = (0, 0);
    for i in 2..=n {
        let cur = (prev1 + costs[i - 1]).min(prev2 + costs[i - 2]);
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
        bn: "রোলিং `O(1)` স্পেস DP হলো এই সমস্যার আদর্শ সমাধান — কোনো অপ্রয়োজনীয় মেমরি বা রিকার্সন ছাড়াই লিনিয়ার সময়ে শেষ।",
        en: "Rolling `O(1)` space DP is ideal: linear time, zero allocations, zero recursion overhead.",
      },
      rows: [
        {
          label: "Plain Recursion",
          time: "O(2^n)",
          space: "O(n)",
          bestWhen: { bn: "শুধু রিকারেন্স চিন্তা করতে", en: "Deriving the recurrence" },
          verdict: { bn: "অদক্ষ", en: "Too slow" },
        },
        {
          label: "DP Array",
          time: "O(n)",
          space: "O(n)",
          bestWhen: { bn: "পথ রিকনস্ট্রাক্ট করতে হলে", en: "If reconstructing chosen path" },
          verdict: { bn: "ভালো", en: "Good" },
        },
        {
          label: "Rolling DP",
          time: "O(n)",
          space: "O(1)",
          bestWhen: { bn: "শুধু ন্যূনতম খরচ দরকার", en: "Minimum cost only" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "ভুলে `costs[n - 1]` কেই শেষ গন্তব্য মনে করা — লক্ষ্য হলো শেষ ইনডেক্স **পার হয়ে** (`index = n`) যাওয়া।",
        en: "Stopping at `n - 1` instead of stepping past it to `n` misses jumping directly over the last step.",
      },
      {
        bn: "`costs = [7]` এজ কেসে ইনডেক্স `1` থেকেই শুরু করে টপ পার হওয়া যায়, তাই উত্তর `0`।",
        en: "For a 1-element array `[7]`, starting at index `1` immediately clears the stairs for `0`.",
      },
    ],
    entryFn: "minStepCost",
    starterCode: {
      js: `function minStepCost(costs) {
  // Start at index 0 or 1 free; step +1 or +2 past the last index
  return 0;
}`,
      csharp: `public class Solution {
    public int MinStepCost(int[] costs) {
        return 0;
    }
}`,
      c: `int minStepCost(const int *costs, int n) {
    return 0;
}`,
      rust: `pub fn min_step_cost(costs: &[i32]) -> i32 {
    0
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: "[10,15,20]",
        argsJson: "[[10,15,20]]",
        expectedJson: "15",
      },
      {
        id: "t2",
        inputDisplay: "[1,100,1,1,1,100,1,1,100,1]",
        argsJson: "[[1,100,1,1,1,100,1,1,100,1]]",
        expectedJson: "6",
      },
      {
        id: "t3",
        inputDisplay: "[5,8]",
        argsJson: "[[5,8]]",
        expectedJson: "5",
      },
      {
        id: "t4",
        inputDisplay: "[7]",
        argsJson: "[[7]]",
        expectedJson: "0",
        explanation: { bn: "ইনডেক্স 1 থেকেই টপ পার।", en: "Starting at index 1 clears immediately." },
      },
      {
        id: "t5",
        inputDisplay: "[0,0,0,0]",
        argsJson: "[[0,0,0,0]]",
        expectedJson: "0",
      },
    ],
    relatedLessonSlug: "problem-solving-big-o",
  },
  {
    slug: "grid-delivery-paths",
    number: 14,
    patternId: "dp-2d",
    difficulty: "Medium",
    rating: 1500,
    title: {
      bn: "গ্রিড ডেলিভারি পথ গণনা",
      en: "Grid Delivery Paths",
    },
    summary: {
      bn: "অবরুদ্ধ সেল (`1`) এড়িয়ে `(0, 0)` থেকে `(R-1, C-1)` পর্যন্ত শুধু ডান ও নিচে গিয়ে মোট কয়টি ভিন্ন পথ আছে তা নির্ণয় করুন।",
      en: "Count unique right/down paths from `(0, 0)` to `(R-1, C-1)` avoiding blocked cells (`1`).",
    },
    statement: [
      {
        bn: "একটি ডেলিভারি ড্রোন `grid` এর `(0, 0)` থেকে `(R - 1, C - 1)` তে যেতে চায়। গ্রিডের `0` মানে খোলা রাস্তা এবং `1` মানে অবরুদ্ধ বাধা।",
        en: "A delivery bot travels from `(0, 0)` to `(R - 1, C - 1)` across a grid where `0` is an open cell and `1` is a blocked obstacle.",
      },
      {
        bn: "ড্রোনটি প্রতি পদক্ষেপে শুধু **ডানে** অথবা **নিচে** যেতে পারে। গন্তব্যে পৌঁছানোর মোট কতটি অনন্য নিরাপদ পথ আছে তা রিটার্ন করুন। শুরু বা শেষ সেল অবরুদ্ধ হলে `0` রিটার্ন করুন।",
        en: "At each step the bot may move only **right** or **down**. Return the total number of distinct valid paths. If either start or destination is blocked, return `0`.",
      },
    ],
    examples: [
      {
        input: "grid = [[0,0,0],[0,1,0],[0,0,0]]",
        output: "2",
        explanation: {
          bn: "মাঝখানের `(1,1)` বন্ধ। তাই দুটি পথ: ডান->ডান->নিচ->নিচ এবং নিচ->নিচ->ডান->ডান।",
          en: "Center `(1,1)` is blocked, leaving 2 paths: around the top-right or around the bottom-left.",
        },
      },
      {
        input: "grid = [[1,0],[0,0]]",
        output: "0",
        explanation: {
          bn: "শুরুর সেলই অবরুদ্ধ হওয়ায় কোনো পথ সম্ভব নয়।",
          en: "Start cell is blocked, so 0 valid paths exist.",
        },
      },
    ],
    constraints: [
      "1 <= R, C <= 30",
      "grid[r][c] is either 0 or 1",
      "Answer fits comfortably within a 32-bit signed integer",
    ],
    hints: [
      {
        bn: "কোনো খোলা সেল `(r, c)` এ আসার একমাত্র উপায়: উপর `(r - 1, c)` থেকে অথবা বাম `(r, c - 1)` থেকে।",
        en: "Any open cell `(r, c)` is entered only from above `(r - 1, c)` or from the left `(r, c - 1)`.",
      },
      {
        bn: "`grid[r][c] === 1` হলে `dp[r][c] = 0`; না হলে `dp[r][c] = dp[r - 1][c] + dp[r][c - 1]`।",
        en: "If blocked, set `dp = 0`; otherwise `dp[r][c] = dp[r - 1][c] + dp[r][c - 1]`.",
      },
      {
        bn: "২D টেবিলের বদলে মাত্র ১টি রো `dp[c]` আপডেট করে `O(C)` স্পেসে সমাধান করা যায়!",
        en: "Compress the 2D table into a single 1D row `dp[c]` updated left-to-right for `O(C)` space!",
      },
    ],
    breakdown: [
      {
        bn: "শুরুতে খালি গ্রিড বা অবরুদ্ধ `(0,0)` / `(R-1,C-1)` হলে সরাসরি `0` রিটার্ন করুন।",
        en: "Short-circuit immediately if the grid is empty or either endpoint is blocked.",
      },
      {
        bn: "প্রথম রো এবং প্রথম কলামে কোনো বাধা পেলে তার পরের সব সেলের পথসংখ্যা `0` হয়ে যায়।",
        en: "Along the top row or left column, the first obstacle blocks every cell beyond it.",
      },
      {
        bn: "১D রোলিং অ্যারেতে `dp[c]` নিজেই আগের রো-এর (উপরের) মান ধরে রাখে, আর `dp[c-1]` ধরে রাখে বামের মান!",
        en: "In a 1D rolling row, `dp[c]` already holds the top cell's value while `dp[c - 1]` holds the updated left cell's value.",
      },
    ],
    approaches: [
      {
        id: "brute-dfs",
        label: {
          bn: "সরাসরি রিকার্সিভ DFS",
          en: "Plain Recursive DFS",
        },
        badge: "Brute Force",
        intuition: {
          bn: "প্রতিটি খোলা সেল থেকে ডান ও নিচ দুটি পথে রিকার্সন চালিয়ে গন্তব্যে পৌঁছালে `1` যোগ করি।",
          en: "Recursively branch right and down from every open cell, counting arrivals at `(R-1, C-1)`.",
        },
        steps: [
          { bn: "বাউন্ডারি বা বাধা (`1`) হলে `0` রিটার্ন করুন।", en: "Return `0` if out of bounds or blocked." },
          { bn: "গন্তব্যে পৌঁছালে `1` রিটার্ন করুন।", en: "Return `1` at `(R-1, C-1)`." },
          { bn: "`dfs(r+1, c) + dfs(r, c+1)` রিটার্ন করুন।", en: "Return `dfs(r+1, c) + dfs(r, c+1)`." },
        ],
        timeComplexity: "O(2^(R+C))",
        spaceComplexity: "O(R + C)",
        timeExplain: {
          bn: "প্রতিটি ধাপে ২টি করে শাখা খোলে মেমোইজেশন ছাড়া।",
          en: "Branches exponentially without caching overlapping coordinates.",
        },
        spaceExplain: {
          bn: "রিকার্সন স্ট্যাকের সর্বোচ্চ গভীরতা `R + C`।",
          en: "Recursion stack depth equals path length `R + C - 1`.",
        },
        pros: {
          bn: "বোঝার জন্য একদম সহজ।",
          en: "Immediate brute-force baseline.",
        },
        cons: {
          bn: "১৫×১৫ গ্রিডেই প্রচণ্ড ধীর।",
          en: "Becomes impossibly slow even on 15x15 grids.",
        },
        code: {
          js: `function countSafePaths(grid) {
  const rows = grid.length;
  if (!rows || !grid[0].length) return 0;
  const cols = grid[0].length;
  if (grid[0][0] === 1 || grid[rows - 1][cols - 1] === 1) return 0;

  function dfs(r, c) {
    if (r >= rows || c >= cols || grid[r][c] === 1) return 0;
    if (r === rows - 1 && c === cols - 1) return 1;
    return dfs(r + 1, c) + dfs(r, c + 1);
  }
  return dfs(0, 0);
}`,
          csharp: `public int CountSafePaths(int[][] grid) {
    int rows = grid.Length;
    if (rows == 0 || grid[0].Length == 0) return 0;
    int cols = grid[0].Length;
    if (grid[0][0] == 1 || grid[rows - 1][cols - 1] == 1) return 0;
    int Dfs(int r, int c) {
        if (r >= rows || c >= cols || grid[r][c] == 1) return 0;
        if (r == rows - 1 && c == cols - 1) return 1;
        return Dfs(r + 1, c) + Dfs(r, c + 1);
    }
    return Dfs(0, 0);
}`,
          c: `static int dfsPaths(int **grid, int rows, int cols, int r, int c) {
    if (r >= rows || c >= cols || grid[r][c] == 1) return 0;
    if (r == rows - 1 && c == cols - 1) return 1;
    return dfsPaths(grid, rows, cols, r + 1, c) + dfsPaths(grid, rows, cols, r, c + 1);
}

int countSafePaths(int **grid, int rows, int cols) {
    if (rows == 0 || cols == 0 || grid[0][0] == 1 || grid[rows - 1][cols - 1] == 1) return 0;
    return dfsPaths(grid, rows, cols, 0, 0);
}`,
          rust: `pub fn count_safe_paths(grid: &[Vec<i32>]) -> i64 {
    let rows = grid.len();
    if rows == 0 || grid[0].is_empty() { return 0; }
    let cols = grid[0].len();
    if grid[0][0] == 1 || grid[rows - 1][cols - 1] == 1 { return 0; }
    fn dfs(grid: &[Vec<i32>], r: usize, c: usize) -> i64 {
        if r >= grid.len() || c >= grid[0].len() || grid[r][c] == 1 { return 0; }
        if r == grid.len() - 1 && c == grid[0].len() - 1 { return 1; }
        dfs(grid, r + 1, c) + dfs(grid, r, c + 1)
    }
    dfs(grid, 0, 0)
}`,
        },
      },
      {
        id: "better-dp-2d",
        label: {
          bn: "২D ডাইনামিক প্রোগ্রামিং টেবিল",
          en: "2D DP Table",
        },
        badge: "Better",
        intuition: {
          bn: "প্রতিটি সেলে পৌঁছানোর পথসংখ্যা একবার হিসাব করে ২D টেবিলে সংরক্ষণ করি।",
          en: "Fill an `R x C` DP table summing top and left neighbors for every open cell.",
        },
        steps: [
          { bn: "`dp[0][0] = 1` সেট করুন।", en: "Set `dp[0][0] = 1`." },
          {
            bn: "প্রতিটি `(r, c)` তে বাধা থাকলে `0`, না হলে উপর + বাম যোগ করুন।",
            en: "For each cell, leave `0` if blocked; otherwise add `dp[r-1][c]` and `dp[r][c-1]`.",
          },
          { bn: "`dp[R-1][C-1]` রিটার্ন করুন।", en: "Return `dp[R-1][C-1]`." },
        ],
        timeComplexity: "O(R * C)",
        spaceComplexity: "O(R * C)",
        timeExplain: {
          bn: "প্রতিটি সেল ঠিক একবার প্রসেস হয়।",
          en: "Computes each cell exactly once.",
        },
        spaceExplain: {
          bn: "সম্পূর্ণ `R x C` টেবিল মেমরিতে রাখা হয়।",
          en: "Stores an `R x C` table.",
        },
        pros: {
          bn: "ইনডেক্স লজিক অত্যন্ত স্পষ্ট ও ডিবাগ করতে সহজ।",
          en: "Very intuitive to read and inspect cell by cell.",
        },
        cons: {
          bn: "কেবল আগের রো-ই দরকার হওয়া সত্ত্বেও পুরো ২D টেবিল রাখা হয়।",
          en: "Uses more memory than necessary.",
        },
        code: {
          js: `function countSafePaths(grid) {
  const rows = grid.length;
  if (!rows || !grid[0].length) return 0;
  const cols = grid[0].length;
  if (grid[0][0] === 1 || grid[rows - 1][cols - 1] === 1) return 0;

  const dp = Array.from({ length: rows }, () => new Array(cols).fill(0));
  dp[0][0] = 1;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 1) {
        dp[r][c] = 0;
        continue;
      }
      if (r > 0) dp[r][c] += dp[r - 1][c];
      if (c > 0) dp[r][c] += dp[r][c - 1];
    }
  }
  return dp[rows - 1][cols - 1];
}`,
          csharp: `public int CountSafePaths(int[][] grid) {
    int rows = grid.Length;
    if (rows == 0 || grid[0].Length == 0) return 0;
    int cols = grid[0].Length;
    if (grid[0][0] == 1 || grid[rows - 1][cols - 1] == 1) return 0;
    var dp = new int[rows, cols];
    dp[0, 0] = 1;
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (grid[r][c] == 1) { dp[r, c] = 0; continue; }
            if (r > 0) dp[r, c] += dp[r - 1, c];
            if (c > 0) dp[r, c] += dp[r, c - 1];
        }
    }
    return dp[rows - 1, cols - 1];
}`,
          c: `#include <stdlib.h>

int countSafePaths(int **grid, int rows, int cols) {
    if (rows == 0 || cols == 0 || grid[0][0] == 1 || grid[rows - 1][cols - 1] == 1) return 0;
    int *dp = calloc((size_t)(rows * cols), sizeof(int));
    dp[0] = 1;
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            int idx = r * cols + c;
            if (grid[r][c] == 1) { dp[idx] = 0; continue; }
            if (r > 0) dp[idx] += dp[idx - cols];
            if (c > 0) dp[idx] += dp[idx - 1];
        }
    }
    int ans = dp[rows * cols - 1];
    free(dp);
    return ans;
}`,
          rust: `pub fn count_safe_paths(grid: &[Vec<i32>]) -> i64 {
    let rows = grid.len();
    if rows == 0 || grid[0].is_empty() { return 0; }
    let cols = grid[0].len();
    if grid[0][0] == 1 || grid[rows - 1][cols - 1] == 1 { return 0; }
    let mut dp = vec![vec![0i64; cols]; rows];
    dp[0][0] = 1;
    for r in 0..rows {
        for c in 0..cols {
            if grid[r][c] == 1 { dp[r][c] = 0; continue; }
            if r > 0 { dp[r][c] += dp[r - 1][c]; }
            if c > 0 { dp[r][c] += dp[r][c - 1]; }
        }
    }
    dp[rows - 1][cols - 1]
}`,
        },
      },
      {
        id: "optimal-dp-1d",
        label: {
          bn: "১D রোলিং রো DP",
          en: "1D Rolling Row DP",
        },
        badge: "Optimal",
        intuition: {
          bn: "বাম থেকে ডানে রো আপডেট করার সময় `dp[c]` তে আগের রো-এর (উপর) মান থাকে এবং `dp[c - 1]` এ ইতিমধ্যেই আপডেট হওয়া বামের মান থাকে!",
          en: "Updating one row left-to-right means `dp[c]` holds the value from above while `dp[c - 1]` holds the newly updated value from the left.",
        },
        steps: [
          { bn: "`dp = new Array(cols).fill(0)` এবং `dp[0] = 1` সেট করুন।", en: "Initialize `dp` of length `cols` to `0` with `dp[0] = 1`." },
          {
            bn: "প্রতিটি রো `r` ও কলাম `c` তে: বাধা হলে `dp[c] = 0`, না হলে `c > 0` হলে `dp[c] += dp[c - 1]`।",
            en: "For each cell: if blocked set `dp[c] = 0`; else if `c > 0` add `dp[c - 1]`.",
          },
          { bn: "`dp[cols - 1]` রিটার্ন করুন।", en: "Return `dp[cols - 1]`." },
        ],
        timeComplexity: "O(R * C)",
        spaceComplexity: "O(C)",
        timeExplain: {
          bn: "একই `O(R * C)` সময় কিন্তু অনেক ভালো CPU ক্যাশ লোকালিটি।",
          en: "Same `O(R * C)` time with superior L1 cache locality.",
        },
        spaceExplain: {
          bn: "মাত্র একটি কলাম-দৈর্ঘ্যের অ্যারে লাগে।",
          en: "Only one array of length `C`.",
        },
        pros: {
          bn: "ক্যাশ-ফ্রেন্ডলি, সংক্ষিপ্ত কোড এবং ন্যূনতম মেমরি খরচ।",
          en: "Compact, cache-friendly, and optimal space.",
        },
        cons: {
          bn: "পুরো ২D টেবিল না থাকায় আগের রো-গুলোর মান পরে দেখা যায় না।",
          en: "Overwrites previous rows as it advances.",
        },
        code: {
          js: `function countSafePaths(grid) {
  const rows = grid.length;
  if (!rows || !grid[0].length) return 0;
  const cols = grid[0].length;
  if (grid[0][0] === 1 || grid[rows - 1][cols - 1] === 1) return 0;

  const dp = new Array(cols).fill(0);
  dp[0] = 1;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 1) {
        dp[c] = 0;
      } else if (c > 0) {
        dp[c] += dp[c - 1];
      }
    }
  }
  return dp[cols - 1];
}`,
          csharp: `public int CountSafePaths(int[][] grid) {
    int rows = grid.Length;
    if (rows == 0 || grid[0].Length == 0) return 0;
    int cols = grid[0].Length;
    if (grid[0][0] == 1 || grid[rows - 1][cols - 1] == 1) return 0;
    var dp = new int[cols];
    dp[0] = 1;
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (grid[r][c] == 1) dp[c] = 0;
            else if (c > 0) dp[c] += dp[c - 1];
        }
    }
    return dp[cols - 1];
}`,
          c: `#include <stdlib.h>

int countSafePaths(int **grid, int rows, int cols) {
    if (rows == 0 || cols == 0 || grid[0][0] == 1 || grid[rows - 1][cols - 1] == 1) return 0;
    int *dp = calloc((size_t)cols, sizeof(int));
    dp[0] = 1;
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (grid[r][c] == 1) dp[c] = 0;
            else if (c > 0) dp[c] += dp[c - 1];
        }
    }
    int ans = dp[cols - 1];
    free(dp);
    return ans;
}`,
          rust: `pub fn count_safe_paths(grid: &[Vec<i32>]) -> i64 {
    let rows = grid.len();
    if rows == 0 || grid[0].is_empty() { return 0; }
    let cols = grid[0].len();
    if grid[0][0] == 1 || grid[rows - 1][cols - 1] == 1 { return 0; }
    let mut dp = vec![0i64; cols];
    dp[0] = 1;
    for row in grid {
        for c in 0..cols {
            if row[c] == 1 {
                dp[c] = 0;
            } else if c > 0 {
                dp[c] += dp[c - 1];
            }
        }
    }
    dp[cols - 1]
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "ইন্টারভিউতে আগে ২D রিকারেন্স পরিষ্কার করে বলুন, তারপর ১D রোলিং রো অপটিমাইজেশন দেখান — এটাই সেরা ইম্প্রেশন তৈরি করে।",
        en: "Explain the 2D recurrence first, then optimize down to the 1D rolling row for `O(C)` space.",
      },
      rows: [
        {
          label: "Plain DFS",
          time: "O(2^(R+C))",
          space: "O(R+C)",
          bestWhen: { bn: "শুধু বেসলাইন ধারণা", en: "Conceptual baseline" },
          verdict: { bn: "অদক্ষ", en: "Too slow" },
        },
        {
          label: "2D DP Table",
          time: "O(R*C)",
          space: "O(R*C)",
          bestWhen: { bn: "সহজ ডিবাগিং", en: "Clarity & debugging" },
          verdict: { bn: "ভালো", en: "Good" },
        },
        {
          label: "1D Rolling Row",
          time: "O(R*C)",
          space: "O(C)",
          bestWhen: { bn: "সর্বোত্তম মেমরি ও ক্যাশ", en: "Best RAM & cache" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "১D DP তে `c = 0` এর জন্য বাধা থাকলে `dp[0] = 0` করতে ভুলবেন না — না হলে নিচের রো-গুলোতে ভুলভাবে `1` থেকে যাবে।",
        en: "When column `0` hits an obstacle, `dp[0]` must reset to `0` so lower rows cannot pass through it.",
      },
      {
        bn: "শুরু `(0, 0)` অথবা শেষ `(R-1, C-1)` অবরুদ্ধ হলে `dp[0] = 1` করার আগেই `0` রিটার্ন করুন।",
        en: "Check blocked start and destination cells before initializing `dp[0] = 1`.",
      },
    ],
    entryFn: "countSafePaths",
    starterCode: {
      js: `function countSafePaths(grid) {
  // 0 = open, 1 = blocked. Move only right or down.
  return 0;
}`,
      csharp: `public class Solution {
    public int CountSafePaths(int[][] grid) {
        return 0;
    }
}`,
      c: `int countSafePaths(int **grid, int rows, int cols) {
    return 0;
}`,
      rust: `pub fn count_safe_paths(grid: &[Vec<i32>]) -> i64 {
    0
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: "[[0,0,0],[0,1,0],[0,0,0]]",
        argsJson: "[[[0,0,0],[0,1,0],[0,0,0]]]",
        expectedJson: "2",
      },
      {
        id: "t2",
        inputDisplay: "[[0,1],[0,0]]",
        argsJson: "[[[0,1],[0,0]]]",
        expectedJson: "1",
      },
      {
        id: "t3",
        inputDisplay: "[[1,0],[0,0]]",
        argsJson: "[[[1,0],[0,0]]]",
        expectedJson: "0",
        explanation: { bn: "শুরু অবরুদ্ধ।", en: "Blocked start cell." },
      },
      {
        id: "t4",
        inputDisplay: "[[0,0],[0,1]]",
        argsJson: "[[[0,0],[0,1]]]",
        expectedJson: "0",
        explanation: { bn: "গন্তব্য অবরুদ্ধ।", en: "Blocked destination cell." },
      },
      {
        id: "t5",
        inputDisplay: "[[0,0,0,0],[0,0,0,0],[0,0,0,0]]",
        argsJson: "[[[0,0,0,0],[0,0,0,0],[0,0,0,0]]]",
        expectedJson: "10",
        explanation: { bn: "বাধাহীন ৩×৪ গ্রিডে C(5,2) = 10 টি পথ।", en: "Open 3x4 grid has C(5,2) = 10 paths." },
      },
    ],
    relatedLessonSlug: "csharp-loops-arrays",
  },
  {
    slug: "fuel-station-loop",
    number: 15,
    patternId: "greedy",
    difficulty: "Medium",
    rating: 1450,
    title: {
      bn: "ফুয়েল স্টেশন সার্কুলার লুপ",
      en: "Fuel Station Loop",
    },
    summary: {
      bn: "বৃত্তাকার রুটে প্রতিটি স্টেশনের জ্বালানি `gain[i]` ও পরের স্টেশনে যাওয়ার খরচ `cost[i]` দেওয়া থাকলে সম্পূর্ণ চক্কর দেওয়ার সর্বনিম্ন শুরুর ইনডেক্স খুঁজুন।",
      en: "Find the lowest circular start index where a vehicle can complete the full loop without fuel dropping below zero, or `-1`.",
    },
    statement: [
      {
        bn: "একটি বৃত্তাকার হাইওয়েতে `n` টি ফুয়েল স্টেশন আছে। স্টেশন `i` তে পৌঁছালে `gain[i]` লিটার জ্বালানি পাওয়া যায় এবং স্টেশন `(i + 1) % n` এ যেতে `cost[i]` লিটার জ্বালানি খরচ হয়। যাত্রার শুরুতে ট্যাংক ফাঁকা থাকে।",
        en: "There are `n` fuel stations arranged in a circle. Station `i` supplies `gain[i]` fuel, and driving to station `(i + 1) % n` burns `cost[i]` fuel. You begin with an empty tank.",
      },
      {
        bn: "**সর্বনিম্ন (lowest)** বৈধ শুরুর ইনডেক্স রিটার্ন করুন যেখান থেকে ঘড়ির কাঁটার দিকে পুরো লুপ শেষ করা যায়। যদি কোনো স্টেশন থেকে সম্ভব না হয় তবে `-1` রিটার্ন করুন।",
        en: "Return the **lowest** starting index that can complete the entire clockwise loop without running negative on fuel, or `-1` if no such start exists.",
      },
    ],
    examples: [
      {
        input: "gain = [1,2,3,4,5], cost = [3,4,5,1,2]",
        output: "3",
        explanation: {
          bn: "ইনডেক্স `3` থেকে শুরু: 4-1=3 -> +5-2=6 -> +1-3=4 -> +2-4=2 -> +3-5=0। সফলভাবে পুরো লুপ সম্পন্ন!",
          en: "Starting at index 3: fuel goes 3 -> 6 -> 4 -> 2 -> 0, completing the loop.",
        },
      },
      {
        input: "gain = [2,3,4], cost = [3,4,3]",
        output: "-1",
        explanation: {
          bn: "মোট প্রাপ্ত জ্বালানি `9`, কিন্তু মোট খরচ `10` — কোনো স্টেশন থেকেই লুপ সম্ভব নয়।",
          en: "Total gain (9) is less than total cost (10), so completing the loop is impossible.",
        },
      },
    ],
    constraints: [
      "1 <= gain.length == cost.length <= 10^5",
      "0 <= gain[i], cost[i] <= 10^4",
    ],
    hints: [
      {
        bn: "যদি `sum(gain) < sum(cost)` হয়, তবে কোনো শুরু থেকেই লুপ শেষ করা অসম্ভব (`-1`)।",
        en: "If `sum(gain) < sum(cost)`, no circular start can ever succeed.",
      },
      {
        bn: "যদি `start` থেকে শুরু করে স্টেশন `i` তে ট্যাংক নেগেটিভ হয়ে যায়, তবে `start` এবং `i`-এর মধ্যবর্তী **কোনো** স্টেশনই বৈধ শুরু হতে পারে না!",
        en: "If starting at `start` fails at station `i`, **no** index between `start` and `i` can succeed either — jump `start = i + 1`!",
      },
      {
        bn: "এই গ্রিডি রিসেট নিয়মে `sum(gain) >= sum(cost)` হলে যে `start` অবশিষ্ট থাকে সেটিই নিশ্চিতভাবে **সর্বনিম্ন** বৈধ ইনডেক্স।",
        en: "When `sum(gain) >= sum(cost)`, the surviving `start` index is mathematically guaranteed to be the lowest valid start.",
      },
    ],
    breakdown: [
      {
        bn: "প্রতিটি স্টেশনের নেট পরিবর্তন হলো `net = gain[i] - cost[i]`।",
        en: "Reduce each station to its net delta: `net = gain[i] - cost[i]`.",
      },
      {
        bn: "মোট নেট `total` এবং বর্তমান ট্যাংক `tank` একই লুপে হিসাব করুন।",
        en: "Accumulate both `total` and running `tank` in a single left-to-right sweep.",
      },
      {
        bn: "`tank < 0` হলে `start = i + 1` ও `tank = 0` রিসেট করুন; শেষে `total >= 0 ? start : -1` রিটার্ন করুন।",
        en: "Reset `start = i + 1` and `tank = 0` whenever `tank < 0`; return `total >= 0 ? start : -1`.",
      },
    ],
    approaches: [
      {
        id: "brute-simulate",
        label: {
          bn: "প্রতিটি স্টার্ট সিমুলেট (Brute Force)",
          en: "Simulate Every Start Index",
        },
        badge: "Brute Force",
        intuition: {
          bn: "ইনডেক্স `0` থেকে শুরু করে প্রতিটি স্টেশনকে শুরুর পয়েন্ট ধরে পুরো লুপ সিমুলেট করি; প্রথম যেটি সফল হয় সেটিই সর্বনিম্ন বৈধ ইনডেক্স।",
          en: "Test each start index `0..n-1` by simulating all `n` hops; the first one that never drops below zero is the answer.",
        },
        steps: [
          { bn: "`s = 0..n-1` লুপ চালান।", en: "Loop candidate start `s` from `0` to `n - 1`." },
          {
            bn: "`tank = 0` থেকে `n` ধাপ ঘুরে চেক করুন কখনো `< 0` হয় কি না।",
            en: "Simulate `n` steps around the circle checking `tank >= 0` at every hop.",
          },
          { bn: "সফল হলেই `s` রিটার্ন করুন।", en: "Return the first succeeding `s`, or `-1`." },
        ],
        timeComplexity: "O(n^2)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "খারাপ ক্ষেত্রে `n` টি স্টার্টের প্রতিটিতে প্রায় `n` ধাপ হাঁটা হয়।",
          en: "Tests up to `n` starts taking up to `n` steps each.",
        },
        spaceExplain: {
          bn: "বাড়তি কোনো অ্যারে নেই।",
          en: "Constant extra variables.",
        },
        pros: {
          bn: "কোনো প্রুফ ছাড়াই সহজবোধ্য ও সঠিকতা নিশ্চিত।",
          en: "Self-evident correctness with zero tricks.",
        },
        cons: {
          bn: "বড় ইনপুটে (`10^5`) টাইমআউট হয়।",
          en: "Too slow for large inputs (`n = 10^5`).",
        },
        code: {
          js: `function findLoopStart(gain, cost) {
  const n = gain.length;
  for (let s = 0; s < n; s++) {
    let tank = 0;
    let ok = true;
    for (let step = 0; step < n; step++) {
      const idx = (s + step) % n;
      tank += gain[idx] - cost[idx];
      if (tank < 0) {
        ok = false;
        break;
      }
    }
    if (ok) return s;
  }
  return -1;
}`,
          csharp: `public int FindLoopStart(int[] gain, int[] cost) {
    int n = gain.Length;
    for (int s = 0; s < n; s++) {
        int tank = 0;
        bool ok = true;
        for (int step = 0; step < n; step++) {
            int idx = (s + step) % n;
            tank += gain[idx] - cost[idx];
            if (tank < 0) { ok = false; break; }
        }
        if (ok) return s;
    }
    return -1;
}`,
          c: `int findLoopStart(const int *gain, const int *cost, int n) {
    for (int s = 0; s < n; s++) {
        long long tank = 0;
        int ok = 1;
        for (int step = 0; step < n; step++) {
            int idx = (s + step) % n;
            tank += gain[idx] - cost[idx];
            if (tank < 0) { ok = 0; break; }
        }
        if (ok) return s;
    }
    return -1;
}`,
          rust: `pub fn find_loop_start(gain: &[i32], cost: &[i32]) -> i32 {
    let n = gain.len();
    for s in 0..n {
        let mut tank = 0i64;
        let mut ok = true;
        for step in 0..n {
            let idx = (s + step) % n;
            tank += (gain[idx] - cost[idx]) as i64;
            if tank < 0 { ok = false; break; }
        }
        if ok { return s as i32; }
    }
    -1
}`,
        },
      },
      {
        id: "optimal-greedy",
        label: {
          bn: "এক-পাস গ্রিডি রিসেট",
          en: "Single-Pass Greedy Reset",
        },
        badge: "Optimal",
        intuition: {
          bn: "একটি স্ক্যান চলাকালীন `start` থেকে `i` তে ট্যাংক `< 0` হলে, মাঝখানের কোনো স্টেশনেই (`start <= k <= i`) শুরু করলে আগে থেকে জমা `>= 0` জ্বালানিও হারানো যায় — তাই কেউই `i` পার হতে পারবে না! ফলে সরাসরি `start = i + 1` এ লাফ দেওয়া নিরাপদ এবং সেটিই সর্বনিম্ন বৈধ ইনডেক্স দেয়।",
          en: "Whenever `tank` drops below `0` at `i`, every intermediate index `k` (`start <= k <= i`) had non-negative incoming fuel from `start` and still failed — so none can succeed. Jumping `start = i + 1` is both safe and guarantees the lowest valid start.",
        },
        steps: [
          { bn: "`total = 0, tank = 0, start = 0` সেট করুন।", en: "Initialize `total = 0`, `tank = 0`, `start = 0`." },
          {
            bn: "প্রতিটি `i` তে `diff = gain[i] - cost[i]`, `total += diff`, `tank += diff` করুন।",
            en: "For each `i`, add `diff = gain[i] - cost[i]` to both `total` and `tank`.",
          },
          {
            bn: "`tank < 0` হলে `start = i + 1` এবং `tank = 0` করুন।",
            en: "If `tank < 0`, reset `start = i + 1` and `tank = 0`.",
          },
          {
            bn: "শেষে `total >= 0 ? start : -1` রিটার্ন করুন।",
            en: "Return `total >= 0 ? start : -1`.",
          },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "মাত্র একবার বৃত্তাকার রুট স্ক্যান করেই উত্তর পাওয়া যায়।",
          en: "One single linear pass over the arrays.",
        },
        spaceExplain: {
          bn: "মাত্র ৩টি ইন্টিজার ভ্যারিয়েবল ব্যবহার হয়।",
          en: "Only 3 scalar variables.",
        },
        pros: {
          bn: "অবিশ্বাস্য রকমের ছোট, দ্রুত ও গাণিতিকভাবে নিখুঁত।",
          en: "Tiny, blazing fast, and mathematically airtight.",
        },
        cons: {
          bn: "প্রথম দেখায় রিসেটের প্রমাণটি একটু সূক্ষ্ম মনে হতে পারে।",
          en: "Correctness proof takes a moment to appreciate on first sight.",
        },
        code: {
          js: `function findLoopStart(gain, cost) {
  let total = 0;
  let tank = 0;
  let start = 0;

  for (let i = 0; i < gain.length; i++) {
    const diff = gain[i] - cost[i];
    total += diff;
    tank += diff;
    if (tank < 0) {
      start = i + 1;
      tank = 0;
    }
  }
  return total >= 0 ? start : -1;
}`,
          csharp: `public int FindLoopStart(int[] gain, int[] cost) {
    long total = 0, tank = 0;
    int start = 0;
    for (int i = 0; i < gain.Length; i++) {
        long diff = gain[i] - cost[i];
        total += diff;
        tank += diff;
        if (tank < 0) {
            start = i + 1;
            tank = 0;
        }
    }
    return total >= 0 ? start : -1;
}`,
          c: `int findLoopStart(const int *gain, const int *cost, int n) {
    long long total = 0, tank = 0;
    int start = 0;
    for (int i = 0; i < n; i++) {
        long long diff = gain[i] - cost[i];
        total += diff;
        tank += diff;
        if (tank < 0) {
            start = i + 1;
            tank = 0;
        }
    }
    return total >= 0 ? start : -1;
}`,
          rust: `pub fn find_loop_start(gain: &[i32], cost: &[i32]) -> i32 {
    let mut total = 0i64;
    let mut tank = 0i64;
    let mut start = 0usize;
    for i in 0..gain.len() {
        let diff = (gain[i] - cost[i]) as i64;
        total += diff;
        tank += diff;
        if tank < 0 {
            start = i + 1;
            tank = 0;
        }
    }
    if total >= 0 { start as i32 } else { -1 }
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "এক-পাস গ্রিডি রিসেট একই সাথে `O(n)` সময়, `O(1)` স্পেস এবং সর্বনিম্ন বৈধ স্টার্ট ইনডেক্স নিশ্চিত করে।",
        en: "Single-pass greedy reset gives `O(n)` time, `O(1)` space, and provably returns the lowest valid start index.",
      },
      rows: [
        {
          label: "Simulate All Starts",
          time: "O(n^2)",
          space: "O(1)",
          bestWhen: { bn: "সমাধান ক্রস-চেক করতে", en: "Verifying brute-force expectations" },
          verdict: { bn: "অদক্ষ", en: "Too slow" },
        },
        {
          label: "Greedy Reset",
          time: "O(n)",
          space: "O(1)",
          bestWhen: { bn: "সকল ইনপুট সাইজে", en: "All input sizes" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "`tank <= 0` এর বদলে অবশ্যই `tank < 0` চেক করতে হবে — ট্যাংক শূন্য থাকা অবস্থায়ও পরের স্টেশনে পৌঁছানো বৈধ!",
        en: "Reset only on strict `tank < 0`, never `<= 0` — arriving at a station with exactly `0` fuel left is valid.",
      },
      {
        bn: "শেষে `total >= 0` চেক না করলে অসম্ভব কেসেও (`sum(gain) < sum(cost)`) একটি ভুয়া ইনডেক্স রিটার্ন হবে।",
        en: "Forgetting the `total >= 0` check returns a bogus index when no full loop exists.",
      },
    ],
    entryFn: "findLoopStart",
    starterCode: {
      js: `function findLoopStart(gain, cost) {
  // Return lowest valid circular start index, or -1
  return -1;
}`,
      csharp: `public class Solution {
    public int FindLoopStart(int[] gain, int[] cost) {
        return -1;
    }
}`,
      c: `int findLoopStart(const int *gain, const int *cost, int n) {
    return -1;
}`,
      rust: `pub fn find_loop_start(gain: &[i32], cost: &[i32]) -> i32 {
    -1
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: "[1,2,3,4,5], [3,4,5,1,2]",
        argsJson: "[[1,2,3,4,5], [3,4,5,1,2]]",
        expectedJson: "3",
      },
      {
        id: "t2",
        inputDisplay: "[2,3,4], [3,4,3]",
        argsJson: "[[2,3,4], [3,4,3]]",
        expectedJson: "-1",
      },
      {
        id: "t3",
        inputDisplay: "[5], [4]",
        argsJson: "[[5], [4]]",
        expectedJson: "0",
      },
      {
        id: "t4",
        inputDisplay: "[2,2,2], [2,2,2]",
        argsJson: "[[2,2,2], [2,2,2]]",
        expectedJson: "0",
        explanation: { bn: "সকল স্টার্ট বৈধ হলে সর্বনিম্ন `0` রিটার্ন।", en: "Multiple valid starts -> lowest index `0`." },
      },
      {
        id: "t5",
        inputDisplay: "[4,1,1,3,1], [2,3,2,1,2]",
        argsJson: "[[4,1,1,3,1], [2,3,2,1,2]]",
        expectedJson: "3",
      },
    ],
    relatedLessonSlug: "problem-solving-big-o",
  },
  {
    slug: "merge-maintenance-windows",
    number: 16,
    patternId: "intervals",
    difficulty: "Medium",
    rating: 1300,
    title: {
      bn: "রক্ষণাবেক্ষণ উইন্ডো একীভূতকরণ",
      en: "Merge Maintenance Windows",
    },
    summary: {
      bn: "এলোমেলো ও ওভারল্যাপিং সময়-ইন্টারভাল `[start, end]` গুলোকে একীভূত করে সর্টেড নন-ওভারল্যাপিং লিস্ট তৈরি করুন।",
      en: "Merge all overlapping or touching `[start, end]` intervals and return them sorted ascending.",
    },
    statement: [
      {
        bn: "একটি সার্ভিসের ডাউনটাইম/মেইনটেন্যান্স সময়সূচি `[start, end]` ইন্টারভালের অ্যারে `intervals` হিসেবে দেওয়া হয়েছে (যেখানে `start <= end`)।",
        en: "A service's scheduled maintenance windows are given as `[start, end]` pairs in `intervals` (with `start <= end`).",
      },
      {
        bn: "যেসব উইন্ডো একে অপরের সাথে **ওভারল্যাপ** করে অথবা সীমানায় **স্পর্শ** করে (যেমন `[1,4]` ও `[4,5]`), সেগুলোকে একত্রে মার্জ করে ছোট থেকে বড় সাজানো নন-ওভারল্যাপিং ইন্টারভাল অ্যারে রিটার্ন করুন।",
        en: "Merge all overlapping or touching intervals (e.g. `[1,4]` and `[4,5]` become `[1,5]`) and return the non-overlapping result sorted by start time.",
      },
    ],
    examples: [
      {
        input: "intervals = [[1,3],[2,6],[8,10],[15,18]]",
        output: "[[1,6],[8,10],[15,18]]",
        explanation: {
          bn: "`[1,3]` ও `[2,6]` ওভারল্যাপ করে `[1,6]` তৈরি করেছে; বাকিগুলো আলাদা।",
          en: "`[1,3]` and `[2,6]` overlap into `[1,6]`; the other two remain separate.",
        },
      },
      {
        input: "intervals = [[1,4],[4,5]]",
        output: "[[1,5]]",
        explanation: {
          bn: "সীমানা স্পর্শ করা দুটি উইন্ডো একীভূত হয়ে `[1,5]` হয়েছে।",
          en: "Touching endpoints merge into `[1,5]`.",
        },
      },
    ],
    constraints: [
      "0 <= intervals.length <= 10^5",
      "-10^9 <= start <= end <= 10^9",
    ],
    hints: [
      {
        bn: "প্রথমে `start` অনুযায়ী (টাই হলে `end` অনুযায়ী) ইন্টারভালগুলো সর্ট করুন — তাহলেই সম্ভাব্য ওভারল্যাপিং ইন্টারভাল সবসময় পাশাপাশি চলে আসবে।",
        en: "Sort intervals by `start` first — any intervals that can merge will now be adjacent.",
      },
      {
        bn: "নতুন `[s, e]` এবং সর্বশেষ মার্জ করা `[lastS, lastE]` এর জন্য যদি `s <= lastE` হয়, তবে `lastE = Math.max(lastE, e)` করুন।",
        en: "If the next interval satisfies `s <= lastEnd`, extend `lastEnd = Math.max(lastEnd, e)`.",
      },
      {
        bn: "ইনপুট অ্যারে মিউটেট না করতে প্রথমে একটি শ্যালো কপি (`slice()`) সর্ট করুন।",
        en: "Sort a shallow copy of `intervals` so you never mutate the caller's array.",
      },
    ],
    breakdown: [
      {
        bn: "খালি ইনপুট হলে সরাসরি `[]` রিটার্ন করুন।",
        en: "Return `[]` immediately for empty input.",
      },
      {
        bn: "`start` অনুসারে সর্ট করে প্রথম ইন্টারভালটি আউটপুটে রাখুন।",
        en: "Sort by start time and seed the output with the first interval.",
      },
      {
        bn: "একটি লিনিয়ার পাসে `s <= prevEnd` হলে মার্জ করুন, নতুবা নতুন ইন্টারভাল পুশ করুন।",
        en: "Sweep once: extend the last merged interval on overlap/touch, or push a fresh one.",
      },
    ],
    approaches: [
      {
        id: "brute-pair-merge",
        label: {
          bn: "বারবার পেয়ার-স্ক্যান মার্জ",
          en: "Repeated Pairwise Merge",
        },
        badge: "Brute Force",
        intuition: {
          bn: "কোনো দুটি ইন্টারভাল ওভারল্যাপ করে কি না তা প্রতি রাউন্ডে খুঁজে মার্জ করি যতক্ষণ না কোনো পরিবর্তন আর না হয়।",
          en: "Repeatedly scan for any overlapping pair and merge them until a full pass finds no overlaps.",
        },
        steps: [
          { bn: "ইন্টারভালগুলোর কপি তৈরি করুন।", en: "Clone all `[s, e]` pairs." },
          {
            bn: "যেকোনো দুটি ওভারল্যাপিং পেয়ার পেলে একত্রে মার্জ করে আবার শুরু থেকে স্ক্যান করুন।",
            en: "Whenever two intervals overlap (`a[0] <= b[1] && b[0] <= a[1]`), merge them and repeat.",
          },
          { bn: "শেষে `start` অনুযায়ী সর্ট করে রিটার্ন করুন।", en: "Sort final intervals by start time." },
        ],
        timeComplexity: "O(n^3)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "সর্বাধিক `n` বার মার্জের প্রতিটিতে `O(n^2)` পেয়ার পরীক্ষা হতে পারে।",
          en: "Up to `n` merges each potentially scanning `O(n^2)` pairs.",
        },
        spaceExplain: {
          bn: "ইন্টারভালের কপি রাখতে `O(n)` মেমরি।",
          en: "Copies the interval list.",
        },
        pros: {
          bn: "ওভারল্যাপের শর্ত (`a0 <= b1 && b0 <= a1`) সহজে বোঝা যায়।",
          en: "Makes the raw overlap predicate very clear.",
        },
        cons: {
          bn: "বড় ইনপুটে অত্যন্ত ধীর।",
          en: "Far too slow for large schedules.",
        },
        code: {
          js: `function mergeWindows(intervals) {
  const list = intervals.map(([s, e]) => [s, e]);
  let merged = true;
  while (merged) {
    merged = false;
    for (let i = 0; i < list.length && !merged; i++) {
      for (let j = i + 1; j < list.length; j++) {
        if (list[i][0] <= list[j][1] && list[j][0] <= list[i][1]) {
          list[i][0] = Math.min(list[i][0], list[j][0]);
          list[i][1] = Math.max(list[i][1], list[j][1]);
          list.splice(j, 1);
          merged = true;
          break;
        }
      }
    }
  }
  list.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  return list;
}`,
          csharp: `public int[][] MergeWindows(int[][] intervals) {
    var list = intervals.Select(x => new[] { x[0], x[1] }).ToList();
    bool merged = true;
    while (merged) {
        merged = false;
        for (int i = 0; i < list.Count && !merged; i++) {
            for (int j = i + 1; j < list.Count; j++) {
                if (list[i][0] <= list[j][1] && list[j][0] <= list[i][1]) {
                    list[i][0] = Math.Min(list[i][0], list[j][0]);
                    list[i][1] = Math.Max(list[i][1], list[j][1]);
                    list.RemoveAt(j);
                    merged = true;
                    break;
                }
            }
        }
    }
    list.Sort((a, b) => a[0] != b[0] ? a[0].CompareTo(b[0]) : a[1].CompareTo(b[1]));
    return list.ToArray();
}`,
          c: `#include <stdlib.h>

typedef struct { int s; int e; } Interval;

static int cmpStart(const void *a, const void *b) {
    const Interval *x = (const Interval *)a, *y = (const Interval *)b;
    if (x->s != y->s) return (x->s > y->s) - (x->s < y->s);
    return (x->e > y->e) - (x->e < y->e);
}

int mergeWindows(const Interval *in, int n, Interval *out) {
    if (n == 0) return 0;
    int len = n;
    for (int i = 0; i < n; i++) out[i] = in[i];
    int merged = 1;
    while (merged) {
        merged = 0;
        for (int i = 0; i < len && !merged; i++) {
            for (int j = i + 1; j < len; j++) {
                if (out[i].s <= out[j].e && out[j].s <= out[i].e) {
                    if (out[j].s < out[i].s) out[i].s = out[j].s;
                    if (out[j].e > out[i].e) out[i].e = out[j].e;
                    out[j] = out[--len];
                    merged = 1;
                    break;
                }
            }
        }
    }
    qsort(out, (size_t)len, sizeof(Interval), cmpStart);
    return len;
}`,
          rust: `pub fn merge_windows(intervals: &[[i32; 2]]) -> Vec<[i32; 2]> {
    let mut list = intervals.to_vec();
    let mut merged = true;
    while merged {
        merged = false;
        'outer: for i in 0..list.len() {
            for j in (i + 1)..list.len() {
                if list[i][0] <= list[j][1] && list[j][0] <= list[i][1] {
                    list[i][0] = list[i][0].min(list[j][0]);
                    list[i][1] = list[i][1].max(list[j][1]);
                    list.swap_remove(j);
                    merged = true;
                    break 'outer;
                }
            }
        }
    }
    list.sort_unstable();
    list
}`,
        },
      },
      {
        id: "optimal-sort-sweep",
        label: {
          bn: "সর্ট + এক-পাস মার্জ",
          en: "Sort + Single-Pass Merge",
        },
        badge: "Optimal",
        intuition: {
          bn: "`start` অনুযায়ী একবার সর্ট করলে কোনো নতুন ইন্টারভাল কখনো আগের মার্জড ইন্টারভালের বামে শুরু হতে পারে না — শুধু সর্বশেষ ইন্টারভালের সাথে তুলনা করলেই যথেষ্ট!",
          en: "After sorting by `start`, each interval can only overlap with the **last** merged interval in the output.",
        },
        steps: [
          { bn: "ফাঁকা হলে `[]` রিটার্ন করুন।", en: "Return `[]` if empty." },
          { bn: "`intervals` এর কপি `start` অনুযায়ী (টাই হলে `end`) সর্ট করুন।", en: "Sort a copy by `start` ascending, then `end` ascending." },
          {
            bn: "প্রতিটি `[s, e]` এর জন্য `s <= cur[1]` হলে `cur[1] = Math.max(cur[1], e)`; না হলে নতুন `[s, e]` পুশ করুন।",
            en: "If `s <= cur[1]`, extend `cur[1]`; otherwise append a new `[s, e]` interval.",
          },
        ],
        timeComplexity: "O(n log n)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "সর্টিং `O(n log n)` ও মার্জ পাস `O(n)`।",
          en: "Dominated by `O(n log n)` sorting plus an `O(n)` linear merge pass.",
        },
        spaceExplain: {
          bn: "আউটপুট ও সর্টেড কপির জন্য `O(n)` মেমরি।",
          en: "Output array and shallow copy require `O(n)` space.",
        },
        pros: {
          bn: "তুলনামূলকভাবে সর্বোত্তম সময়, সবচেয়ে পরিষ্কার প্রোডাকশন কোড।",
          en: "Asymptotically optimal comparison-based algorithm and cleanest production code.",
        },
        cons: {
          bn: "ইনপুট অপরিবর্তিত রাখতে শ্যালো কপি লাগে।",
          en: "Uses a copy to keep the input array immutable.",
        },
        code: {
          js: `function mergeWindows(intervals) {
  if (intervals.length === 0) return [];
  const sorted = intervals
    .map(([s, e]) => [s, e])
    .sort((a, b) => a[0] - b[0] || a[1] - b[1]);

  const merged = [sorted[0]];
  for (let i = 1; i < sorted.length; i++) {
    const cur = merged[merged.length - 1];
    const [s, e] = sorted[i];
    if (s <= cur[1]) {
      if (e > cur[1]) cur[1] = e;
    } else {
      merged.push([s, e]);
    }
  }
  return merged;
}`,
          csharp: `public int[][] MergeWindows(int[][] intervals) {
    if (intervals.Length == 0) return Array.Empty<int[]>();
    var sorted = intervals
        .Select(x => new[] { x[0], x[1] })
        .OrderBy(x => x[0])
        .ThenBy(x => x[1])
        .ToArray();

    var merged = new List<int[]> { sorted[0] };
    for (int i = 1; i < sorted.Length; i++) {
        var cur = merged[^1];
        if (sorted[i][0] <= cur[1]) {
            if (sorted[i][1] > cur[1]) cur[1] = sorted[i][1];
        } else {
            merged.Add(sorted[i]);
        }
    }
    return merged.ToArray();
}`,
          c: `#include <stdlib.h>

typedef struct { int s; int e; } Interval;

static int cmpStart(const void *a, const void *b) {
    const Interval *x = (const Interval *)a, *y = (const Interval *)b;
    if (x->s != y->s) return (x->s > y->s) - (x->s < y->s);
    return (x->e > y->e) - (x->e < y->e);
}

int mergeWindows(const Interval *in, int n, Interval *out) {
    if (n == 0) return 0;
    Interval *sorted = malloc(sizeof(Interval) * (size_t)n);
    for (int i = 0; i < n; i++) sorted[i] = in[i];
    qsort(sorted, (size_t)n, sizeof(Interval), cmpStart);

    int count = 0;
    out[count++] = sorted[0];
    for (int i = 1; i < n; i++) {
        if (sorted[i].s <= out[count - 1].e) {
            if (sorted[i].e > out[count - 1].e) out[count - 1].e = sorted[i].e;
        } else {
            out[count++] = sorted[i];
        }
    }
    free(sorted);
    return count;
}`,
          rust: `pub fn merge_windows(intervals: &[[i32; 2]]) -> Vec<[i32; 2]> {
    if intervals.is_empty() { return vec![]; }
    let mut sorted = intervals.to_vec();
    sorted.sort_unstable();

    let mut merged = vec![sorted[0]];
    for item in sorted.into_iter().skip(1) {
        let last = merged.last_mut().unwrap();
        if item[0] <= last[1] {
            last[1] = last[1].max(item[1]);
        } else {
            merged.push(item);
        }
    }
    merged
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "ইন্টারভাল সমস্যার ৯০% সমাধানই শুরু হয় `start` অনুযায়ী সর্ট করে এক-পাস লিনিয়ার মার্জ দিয়ে।",
        en: "Sorting by start time followed by a single-pass merge is the canonical optimal solution for interval problems.",
      },
      rows: [
        {
          label: "Pairwise Merge",
          time: "O(n^3)",
          space: "O(n)",
          bestWhen: { bn: "অত্যন্ত ছোট তালিকা", en: "Tiny inputs" },
          verdict: { bn: "এড়িয়ে চলুন", en: "Avoid" },
        },
        {
          label: "Sort + Sweep",
          time: "O(n log n)",
          space: "O(n)",
          bestWhen: { bn: "সকল ইন্টারভাল মার্জিংয়ে", en: "All scheduling & merge tasks" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "নেস্টেড ইন্টারভাল (`[5,8]` এর ভেতর `[6,7]`) এ `cur[1] = e` লিখে ফেললে বড় শেষ মানটি ছোট হয়ে যাবে — সবসময় `Math.max` ব্যবহার করুন!",
        en: "Writing `cur[1] = e` instead of `Math.max(cur[1], e)` shrinks nested intervals like `[5,8]` + `[6,7]`.",
      },
      {
        bn: "স্পর্শ করা ইন্টারভাল মার্জ করতে `s < cur[1]` নয়, `s <= cur[1]` ব্যবহার করুন।",
        en: "Use `s <= cur[1]` (not `<`) so touching intervals `[1,4]` and `[4,5]` merge properly.",
      },
    ],
    entryFn: "mergeWindows",
    starterCode: {
      js: `function mergeWindows(intervals) {
  // Merge overlapping or touching [start, end] intervals and sort ascending
  return [];
}`,
      csharp: `public class Solution {
    public int[][] MergeWindows(int[][] intervals) {
        return Array.Empty<int[]>();
    }
}`,
      c: `typedef struct { int s; int e; } Interval;

int mergeWindows(const Interval *in, int n, Interval *out) {
    return 0;
}`,
      rust: `pub fn merge_windows(intervals: &[[i32; 2]]) -> Vec<[i32; 2]> {
    vec![]
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: "[[1,3],[2,6],[8,10],[15,18]]",
        argsJson: "[[[1,3],[2,6],[8,10],[15,18]]]",
        expectedJson: "[[1,6],[8,10],[15,18]]",
      },
      {
        id: "t2",
        inputDisplay: "[[1,4],[4,5]]",
        argsJson: "[[[1,4],[4,5]]]",
        expectedJson: "[[1,5]]",
      },
      {
        id: "t3",
        inputDisplay: "[[10,12],[1,5],[3,7]]",
        argsJson: "[[[10,12],[1,5],[3,7]]]",
        expectedJson: "[[1,7],[10,12]]",
        explanation: { bn: "অসাজানো ইনপুট।", en: "Unsorted intervals." },
      },
      {
        id: "t4",
        inputDisplay: "[]",
        argsJson: "[[]]",
        expectedJson: "[]",
      },
      {
        id: "t5",
        inputDisplay: "[[5,8],[6,7],[5,9]]",
        argsJson: "[[[5,8],[6,7],[5,9]]]",
        expectedJson: "[[5,9]]",
        explanation: { bn: "ভেতরে সম্পূর্ণ নেস্টেড ইন্টারভাল।", en: "Fully nested interval." },
      },
    ],
    relatedLessonSlug: "problem-solving-big-o",
  },
  {
    slug: "spiral-matrix-scan",
    number: 17,
    patternId: "math-geometry",
    difficulty: "Medium",
    rating: 1500,
    title: {
      bn: "স্পাইরাল ম্যাট্রিক্স স্ক্যান",
      en: "Spiral Matrix Scan",
    },
    summary: {
      bn: "২D সংখ্যা ম্যাট্রিক্সের সব উপাদান উপর-বাম থেকে শুরু করে ঘড়ির কাঁটার দিকে (clockwise spiral) এক লাইনের অ্যারেতে রিটার্ন করুন।",
      en: "Traverse an `R x C` numeric matrix in clockwise spiral order starting at `(0, 0)`.",
    },
    statement: [
      {
        bn: "একটি আয়তাকার বা বর্গাকার ২D ম্যাট্রিক্স `matrix` দেওয়া হয়েছে (খালি, একক রো বা একক কলাম হতে পারে)।",
        en: "Given a 2D numeric matrix `matrix` (which may be empty, rectangular, a single row, or a single column):",
      },
      {
        bn: "`(0, 0)` থেকে শুরু করে ঘড়ির কাঁটার দিকে বাইরের স্তর থেকে ভেতরের স্তরে সব উপাদান একত্র করে একটি ১D অ্যারে হিসেবে রিটার্ন করুন।",
        en: "Return all its elements in clockwise spiral order starting from the top-left corner.",
      },
    ],
    examples: [
      {
        input: "matrix = [[1,2,3],[4,5,6],[7,8,9]]",
        output: "[1,2,3,6,9,8,7,4,5]",
        explanation: {
          bn: "বাইরের রিং `1,2,3 -> 6,9 -> 8,7 -> 4`, শেষে মাঝের `5`।",
          en: "Outer ring `1,2,3 -> 6,9 -> 8,7 -> 4`, then inner center `5`.",
        },
      },
      {
        input: "matrix = [[1,2,3,4],[5,6,7,8],[9,10,11,12]]",
        output: "[1,2,3,4,8,12,11,10,9,5,6,7]",
        explanation: {
          bn: "৩×৪ আয়তাকার ম্যাট্রিক্সের ক্লকওয়াইজ স্পাইরাল ক্রম।",
          en: "Clockwise spiral peel on a 3x4 rectangular matrix.",
        },
      },
    ],
    constraints: [
      "0 <= R, C <= 200",
      "-10^5 <= matrix[r][c] <= 10^5",
    ],
    hints: [
      {
        bn: "চারটি বাউন্ডারি পয়েন্টার রাখুন: `top = 0`, `bottom = R - 1`, `left = 0`, `right = C - 1`।",
        en: "Maintain four shrinking boundaries: `top`, `bottom`, `left`, and `right`.",
      },
      {
        bn: "প্রতিটি চক্র শেষে `top++`, `right--`, `bottom--`, `left++` করে একটি করে স্তর ছুলে ফেলুন।",
        en: "Peel one outer ring per loop by advancing `top++`, `right--`, `bottom--`, `left++`.",
      },
      {
        bn: "নিচের রো ও বামের কলাম পড়ার আগে অবশ্যই `if (top <= bottom)` ও `if (left <= right)` চেক করুন — নইলে একক রো বা একক কলামে উপাদান ডুপ্লিকেট হবে!",
        en: "Guard the bottom sweep with `if (top <= bottom)` and the left sweep with `if (left <= right)` so single rows/columns are never duplicated.",
      },
    ],
    breakdown: [
      {
        bn: "খালি ম্যাট্রিক্স হলে সরাসরি `[]` রিটার্ন করুন।",
        en: "Guard empty matrices (`rows === 0 || cols === 0`).",
      },
      {
        bn: "চার দিকের লুপ: ডানে (`top`), নিচে (`right`), বামে (`bottom`), উপরে (`left`)।",
        en: "Sweep in 4 edges: top row right, right col down, bottom row left, left col up.",
      },
      {
        bn: "বামে ও উপরে ফেরার আগে বাউন্ডারি ক্রস হয়েছে কি না পরীক্ষা করুন।",
        en: "Re-check boundary crossings before sweeping bottom and left edges.",
      },
    ],
    approaches: [
      {
        id: "brute-visited-sim",
        label: {
          bn: "ডিরেকশন ও Visited গ্রিড সিমুলেশন",
          en: "Direction Vector + Visited Grid",
        },
        badge: "Brute Force",
        intuition: {
          bn: "বর্তমান দিকে হাঁটতে থাকি; সামনে দেয়াল বা ভিজিটেড সেল পেলেই ৯০° ডানে ঘুরে যাই।",
          en: "Walk forward cell by cell, turning 90 degrees clockwise whenever hitting a boundary or a visited cell.",
        },
        steps: [
          { bn: "`visited` ২D গ্রিড ও ৪টি ডিরেকশন `[0,1],[1,0],[0,-1],[-1,0]` রাখুন।", en: "Keep a `visited` matrix and clockwise direction vectors." },
          { bn: "মোট `R * C` বার লুপ চালিয়ে সামনে বাউন্ডারি বা visited দেখলে দিক বদলান।", en: "Loop `R * C` steps, rotating direction `(d + 1) % 4` when blocked." },
        ],
        timeComplexity: "O(R * C)",
        spaceComplexity: "O(R * C)",
        timeExplain: {
          bn: "প্রতিটি সেল ঠিক একবার ভিজিট হয়।",
          en: "Visits each cell exactly once.",
        },
        spaceExplain: {
          bn: "আউটপুট ছাড়াও আলাদা `visited` ম্যাট্রিক্সে `O(R * C)` স্পেস লাগে।",
          en: "Extra `R x C` memory for the visited grid.",
        },
        pros: {
          bn: "ডুপ্লিকেট বা বাউন্ডারি এজ-কেসের চিন্তা কম।",
          en: "No risk of double-reading a single row or column.",
        },
        cons: {
          bn: "অপ্রয়োজনীয় `O(R * C)` অতিরিক্ত মেমরি নেয়।",
          en: "Wastes `O(R * C)` auxiliary space.",
        },
        code: {
          js: `function spiralScan(matrix) {
  const rows = matrix.length;
  if (!rows || !matrix[0].length) return [];
  const cols = matrix[0].length;
  const visited = Array.from({ length: rows }, () => new Uint8Array(cols));
  const dirs = [[0, 1], [1, 0], [0, -1], [-1, 0]];
  const out = [];
  let r = 0, c = 0, d = 0;

  for (let i = 0; i < rows * cols; i++) {
    out.push(matrix[r][c]);
    visited[r][c] = 1;
    const nr = r + dirs[d][0];
    const nc = c + dirs[d][1];
    if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || visited[nr][nc]) {
      d = (d + 1) % 4;
    }
    r += dirs[d][0];
    c += dirs[d][1];
  }
  return out;
}`,
          csharp: `public int[] SpiralScan(int[][] matrix) {
    int rows = matrix.Length;
    if (rows == 0 || matrix[0].Length == 0) return Array.Empty<int>();
    int cols = matrix[0].Length;
    var vis = new bool[rows, cols];
    int[] dr = { 0, 1, 0, -1 }, dc = { 1, 0, -1, 0 };
    var outArr = new int[rows * cols];
    int r = 0, c = 0, d = 0;
    for (int i = 0; i < rows * cols; i++) {
        outArr[i] = matrix[r][c];
        vis[r, c] = true;
        int nr = r + dr[d], nc = c + dc[d];
        if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || vis[nr, nc]) d = (d + 1) % 4;
        r += dr[d]; c += dc[d];
    }
    return outArr;
}`,
          c: `#include <stdlib.h>

void spiralScan(int **matrix, int rows, int cols, int *out) {
    if (rows == 0 || cols == 0) return;
    unsigned char *vis = calloc((size_t)(rows * cols), 1);
    int dr[4] = {0, 1, 0, -1}, dc[4] = {1, 0, -1, 0};
    int r = 0, c = 0, d = 0;
    for (int i = 0; i < rows * cols; i++) {
        out[i] = matrix[r][c];
        vis[r * cols + c] = 1;
        int nr = r + dr[d], nc = c + dc[d];
        if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || vis[nr * cols + nc]) d = (d + 1) % 4;
        r += dr[d]; c += dc[d];
    }
    free(vis);
}`,
          rust: `pub fn spiral_scan(matrix: &[Vec<i32>]) -> Vec<i32> {
    let rows = matrix.len();
    if rows == 0 || matrix[0].is_empty() { return vec![]; }
    let cols = matrix[0].len();
    let mut vis = vec![vec![false; cols]; rows];
    let dirs = [(0isize, 1isize), (1, 0), (0, -1), (-1, 0)];
    let mut out = Vec::with_capacity(rows * cols);
    let (mut r, mut c, mut d) = (0isize, 0isize, 0usize);
    for _ in 0..(rows * cols) {
        out.push(matrix[r as usize][c as usize]);
        vis[r as usize][c as usize] = true;
        let (nr, nc) = (r + dirs[d].0, c + dirs[d].1);
        if nr < 0 || nr >= rows as isize || nc < 0 || nc >= cols as isize || vis[nr as usize][nc as usize] {
            d = (d + 1) % 4;
        }
        r += dirs[d].0;
        c += dirs[d].1;
    }
    out
}`,
        },
      },
      {
        id: "optimal-boundaries",
        label: {
          bn: "৪-বাউন্ডারি সংকোচন (O(1) স্পেস)",
          en: "Shrinking Four Boundaries",
        },
        badge: "Optimal",
        intuition: {
          bn: "কোনো `visited` ম্যাট্রিক্স ছাড়াই `top`, `bottom`, `left`, `right` চারটি সীমা ভেতরের দিকে সংকুচিত করে একের পর এক রিং সংগ্রহ করি।",
          en: "Peel concentric rectangular layers using only four integer bounds — zero extra memory beyond the output array.",
        },
        steps: [
          { bn: "`top = 0, bottom = R-1, left = 0, right = C-1` সেট করুন।", en: "Set `top = 0`, `bottom = R - 1`, `left = 0`, `right = C - 1`." },
          { bn: "ডানে গিয়ে `top++`, নিচে গিয়ে `right--`।", en: "Sweep top row right then `top++`; right col down then `right--`." },
          { bn: "`top <= bottom` হলে বামে গিয়ে `bottom--`।", en: "If `top <= bottom`, sweep bottom row left then `bottom--`." },
          { bn: "`left <= right` হলে উপরে গিয়ে `left++`।", en: "If `left <= right`, sweep left col up then `left++`." },
        ],
        timeComplexity: "O(R * C)",
        spaceComplexity: "O(1) aux",
        timeExplain: {
          bn: "প্রতিটি উপাদান ঠিক একবার আউটপুটে যুক্ত হয়।",
          en: "Appends every element exactly once.",
        },
        spaceExplain: {
          bn: "আউটপুট বাদে মাত্র ৪টি পয়েন্টার ভ্যারিয়েবল লাগে।",
          en: "Only 4 integer boundary pointers aside from output.",
        },
        pros: {
          bn: "সর্বোচ্চ গতি ও শূন্য অতিরিক্ত মেমরি খরচ।",
          en: "Optimal time and constant auxiliary space.",
        },
        cons: {
          bn: "`if (top <= bottom)` ও `if (left <= right)` শর্ত দুটি সাবধানে লিখতে হয়।",
          en: "Requires careful boundary guards on odd rectangular matrices.",
        },
        code: {
          js: `function spiralScan(matrix) {
  const rows = matrix.length;
  if (!rows || !matrix[0].length) return [];
  let top = 0;
  let bottom = rows - 1;
  let left = 0;
  let right = matrix[0].length - 1;
  const out = [];

  while (top <= bottom && left <= right) {
    for (let c = left; c <= right; c++) out.push(matrix[top][c]);
    top++;

    for (let r = top; r <= bottom; r++) out.push(matrix[r][right]);
    right--;

    if (top <= bottom) {
      for (let c = right; c >= left; c--) out.push(matrix[bottom][c]);
      bottom--;
    }

    if (left <= right) {
      for (let r = bottom; r >= top; r--) out.push(matrix[r][left]);
      left++;
    }
  }
  return out;
}`,
          csharp: `public int[] SpiralScan(int[][] matrix) {
    int rows = matrix.Length;
    if (rows == 0 || matrix[0].Length == 0) return Array.Empty<int>();
    int cols = matrix[0].Length;
    int top = 0, bottom = rows - 1, left = 0, right = cols - 1;
    var outArr = new List<int>(rows * cols);

    while (top <= bottom && left <= right) {
        for (int c = left; c <= right; c++) outArr.Add(matrix[top][c]);
        top++;
        for (int r = top; r <= bottom; r++) outArr.Add(matrix[r][right]);
        right--;
        if (top <= bottom) {
            for (int c = right; c >= left; c--) outArr.Add(matrix[bottom][c]);
            bottom--;
        }
        if (left <= right) {
            for (int r = bottom; r >= top; r--) outArr.Add(matrix[r][left]);
            left++;
        }
    }
    return outArr.ToArray();
}`,
          c: `void spiralScan(int **matrix, int rows, int cols, int *out) {
    if (rows == 0 || cols == 0) return;
    int top = 0, bottom = rows - 1, left = 0, right = cols - 1, k = 0;
    while (top <= bottom && left <= right) {
        for (int c = left; c <= right; c++) out[k++] = matrix[top][c];
        top++;
        for (int r = top; r <= bottom; r++) out[k++] = matrix[r][right];
        right--;
        if (top <= bottom) {
            for (int c = right; c >= left; c--) out[k++] = matrix[bottom][c];
            bottom--;
        }
        if (left <= right) {
            for (int r = bottom; r >= top; r--) out[k++] = matrix[r][left];
            left++;
        }
    }
}`,
          rust: `pub fn spiral_scan(matrix: &[Vec<i32>]) -> Vec<i32> {
    let rows = matrix.len();
    if rows == 0 || matrix[0].is_empty() { return vec![]; }
    let cols = matrix[0].len();
    let (mut top, mut bottom) = (0isize, rows as isize - 1);
    let (mut left, mut right) = (0isize, cols as isize - 1);
    let mut out = Vec::with_capacity(rows * cols);

    while top <= bottom && left <= right {
        for c in left..=right { out.push(matrix[top as usize][c as usize]); }
        top += 1;
        for r in top..=bottom { out.push(matrix[r as usize][right as usize]); }
        right -= 1;
        if top <= bottom {
            for c in (left..=right).rev() { out.push(matrix[bottom as usize][c as usize]); }
            bottom -= 1;
        }
        if left <= right {
            for r in (top..=bottom).rev() { out.push(matrix[r as usize][left as usize]); }
            left += 1;
        }
    }
    out
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "৪-বাউন্ডারি সংকোচন কোনো অতিরিক্ত `visited` গ্রিড ছাড়াই সবচেয়ে দ্রুত ও পরিচ্ছন্ন সমাধান দেয়।",
        en: "Shrinking four boundaries achieves optimal `O(1)` extra space with clean, predictable memory access.",
      },
      rows: [
        {
          label: "Visited Simulation",
          time: "O(R*C)",
          space: "O(R*C)",
          bestWhen: { bn: "জটিল অনিয়মিত আকারের গ্রিড", en: "Irregular turn rules" },
          verdict: { bn: "ভালো", en: "Decent" },
        },
        {
          label: "4 Boundaries",
          time: "O(R*C)",
          space: "O(1) aux",
          bestWhen: { bn: "আয়তাকার ও বর্গাকার ম্যাট্রিক্স", en: "Rectangular & square matrices" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "একক রো `[[7,8,9]]` বা একক কলাম `[[7],[8],[9]]` এ `if (top <= bottom)` / `if (left <= right)` না থাকলে উল্টো দিকে একই মান দ্বিতীয়বার পড়া হবে।",
        en: "Omitting the `top <= bottom` or `left <= right` guards duplicates single-row or single-column elements.",
      },
      {
        bn: "খালি ম্যাট্রিক্স `[]` বা `[[]]` হলে `matrix[0].length` অ্যাক্সেস করার আগে চেক করুন।",
        en: "Check `!matrix.length` before accessing `matrix[0].length`.",
      },
    ],
    entryFn: "spiralScan",
    starterCode: {
      js: `function spiralScan(matrix) {
  // Return elements in clockwise spiral order
  return [];
}`,
      csharp: `public class Solution {
    public int[] SpiralScan(int[][] matrix) {
        return Array.Empty<int>();
    }
}`,
      c: `void spiralScan(int **matrix, int rows, int cols, int *out) {
    // Fill out[0..rows*cols-1] in clockwise spiral order
}`,
      rust: `pub fn spiral_scan(matrix: &[Vec<i32>]) -> Vec<i32> {
    vec![]
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: "[[1,2,3],[4,5,6],[7,8,9]]",
        argsJson: "[[[1,2,3],[4,5,6],[7,8,9]]]",
        expectedJson: "[1,2,3,6,9,8,7,4,5]",
      },
      {
        id: "t2",
        inputDisplay: "[[1,2,3,4],[5,6,7,8],[9,10,11,12]]",
        argsJson: "[[[1,2,3,4],[5,6,7,8],[9,10,11,12]]]",
        expectedJson: "[1,2,3,4,8,12,11,10,9,5,6,7]",
      },
      {
        id: "t3",
        inputDisplay: "[[7,8,9]]",
        argsJson: "[[[7,8,9]]]",
        expectedJson: "[7,8,9]",
        explanation: { bn: "একক রো।", en: "Single row." },
      },
      {
        id: "t4",
        inputDisplay: "[[7],[8],[9]]",
        argsJson: "[[[7],[8],[9]]]",
        expectedJson: "[7,8,9]",
        explanation: { bn: "একক কলাম।", en: "Single column." },
      },
      {
        id: "t5",
        inputDisplay: "[]",
        argsJson: "[[]]",
        expectedJson: "[]",
      },
    ],
    relatedLessonSlug: "csharp-loops-arrays",
  },
  {
    slug: "lone-packet-id",
    number: 18,
    patternId: "bit-manipulation",
    difficulty: "Easy",
    rating: 850,
    title: {
      bn: "একাকী প্যাকেট আইডি",
      en: "Lone Packet ID",
    },
    summary: {
      bn: "যে অ্যারেতে একটি সংখ্যা বাদে বাকি সবকটি ঠিক দুইবার করে আছে, বিটওয়াইজ XOR দিয়ে `O(1)` স্পেসে সেই একাকী সংখ্যাটি খুঁজে বের করুন।",
      en: "Find the single integer appearing once in an array where every other value appears twice, in `O(n)` time and `O(1)` space.",
    },
    statement: [
      {
        bn: "একটি প্যাকেট ডুপ্লিকেট ডিটেক্টরে পূর্ণসংখ্যার অ্যারে `ids` দেওয়া হয়েছে। এখানে একটি নির্দিষ্ট আইডি ঠিক **একবার** আছে, আর বাকি প্রতিটি আইডি ঠিক **দুইবার** করে এসেছে (ঋণাত্মক বা শূন্য হতে পারে)।",
        en: "A packet log `ids` contains integers where every ID appears **exactly twice** except for one lone ID that appears **once** (values may be negative or zero).",
      },
      {
        bn: "সেই একাকী আইডিটি রিটার্ন করুন। অতিরিক্ত মেমরি ছাড়াই (`O(1)` স্পেস) ও এক পাসে (`O(n)` সময়) সমাধান করার চেষ্টা করুন!",
        en: "Return the lone ID. Aim for `O(n)` time and `O(1)` extra space using bit manipulation.",
      },
    ],
    examples: [
      {
        input: "ids = [4,1,2,1,2]",
        output: "4",
        explanation: {
          bn: "`1 ^ 1 = 0`, `2 ^ 2 = 0`, আর `4 ^ 0 ^ 0 = 4`।",
          en: "`1 ^ 1 = 0`, `2 ^ 2 = 0`, leaving `4 ^ 0 = 4`.",
        },
      },
      {
        input: "ids = [-5,3,-5,8,3]",
        output: "8",
        explanation: {
          bn: "ঋণাত্মক জোড়াও টুস-কমপ্লিমেন্টে বিটওয়াইজ XOR এ শূন্য হয়ে বাতিল হয়; বাকি থাকে `8`।",
          en: "Negative duplicates cancel identically under two's-complement XOR, leaving `8`.",
        },
      },
    ],
    constraints: [
      "1 <= ids.length <= 10^5 (always odd)",
      "-10^9 <= ids[i] <= 10^9",
      "Every element appears twice except one unique element",
    ],
    hints: [
      {
        bn: "XOR-এর দুটি জাদুকরী ধর্ম: `x ^ x = 0` এবং `x ^ 0 = x`।",
        en: "Two key XOR identities: `x ^ x = 0` and `x ^ 0 = x`.",
      },
      {
        bn: "XOR কমুটেটিভ ও অ্যাসোসিয়েটিভ — তাই সংখ্যাগুলোর ক্রম যেমনই হোক, জোড়াগুলো একে অপরকে বাতিল করে দেয়!",
        en: "XOR is commutative and associative, so matching pairs cancel regardless of order.",
      },
      {
        bn: "`acc = 0` থেকে শুরু করে পুরো অ্যারে `acc ^= x` করলেই উত্তর পাওয়া যাবে।",
        en: "Start with `acc = 0` and XOR every element into it.",
      },
    ],
    breakdown: [
      {
        bn: "ব্রুট ফোর্সে প্রতিটি সংখ্যার কাউন্ট বের করতে `O(n^2)` লাগে।",
        en: "Naive counting checks every pair in `O(n^2)` time.",
      },
      {
        bn: "Hash Set এ টগল করে `O(n)` সময় পাওয়া যায়, কিন্তু `O(n)` মেমরি খরচ হয়।",
        en: "A Hash Set drops time to `O(n)` at the cost of `O(n)` extra memory.",
      },
      {
        bn: "বিটওয়াইজ XOR কোনো মেমরি ছাড়াই (`O(1)`) জোড়া বাতিল করে একই লিনিয়ার সময়ে সমাধান দেয়।",
        en: "Bitwise XOR cancels pairs in-register for `O(n)` time and `O(1)` space.",
      },
    ],
    approaches: [
      {
        id: "brute-nested",
        label: {
          bn: "নেস্টেড লুপ কাউন্টিং",
          en: "Nested Loop Counting",
        },
        badge: "Brute Force",
        intuition: {
          bn: "প্রতিটি উপাদানের জন্য পুরো অ্যারে আবার স্ক্যান করে দেখি সেটি ঠিক ১ বার আছে কি না।",
          en: "Count how many times each element occurs using a nested scan and return the one with count `1`.",
        },
        steps: [
          { bn: "প্রতিটি `i` এর জন্য `count = 0` সেট করুন।", en: "For each index `i`, initialize `count = 0`." },
          { bn: "সব `j` ঘুরে সমান পেলে `count++` করুন; `count === 1` হলেই `ids[i]` রিটার্ন করুন।", en: "Scan all `j`; return `ids[i]` when `count === 1`." },
        ],
        timeComplexity: "O(n^2)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "প্রতিটি উপাদানের জন্য পুরো অ্যারে স্ক্যান করা হয়।",
          en: "Quadratic nested comparison.",
        },
        spaceExplain: {
          bn: "কোনো বাড়তি ডেটা স্ট্রাকচার লাগে না।",
          en: "Constant extra variables.",
        },
        pros: {
          bn: "যেকোনো ধরনের সংখ্যার (২ বার বা ৩ বার ডুপ্লিকেট) ক্ষেত্রেই কাজ করে।",
          en: "Works even if duplicates appear 3+ times.",
        },
        cons: {
          bn: "`n = 10^5` এ মারাত্মক ধীর।",
          en: "Far too slow on large inputs.",
        },
        code: {
          js: `function findLoneId(ids) {
  for (let i = 0; i < ids.length; i++) {
    let count = 0;
    for (let j = 0; j < ids.length; j++) {
      if (ids[i] === ids[j]) count++;
    }
    if (count === 1) return ids[i];
  }
  return 0;
}`,
          csharp: `public int FindLoneId(int[] ids) {
    for (int i = 0; i < ids.Length; i++) {
        int count = 0;
        for (int j = 0; j < ids.Length; j++) {
            if (ids[i] == ids[j]) count++;
        }
        if (count == 1) return ids[i];
    }
    return 0;
}`,
          c: `int findLoneId(const int *ids, int n) {
    for (int i = 0; i < n; i++) {
        int count = 0;
        for (int j = 0; j < n; j++) {
            if (ids[i] == ids[j]) count++;
        }
        if (count == 1) return ids[i];
    }
    return 0;
}`,
          rust: `pub fn find_lone_id(ids: &[i32]) -> i32 {
    for &x in ids {
        if ids.iter().filter(|&&y| y == x).count() == 1 {
            return x;
        }
    }
    0
}`,
        },
      },
      {
        id: "better-hash-set",
        label: {
          bn: "Hash Set টগল",
          en: "Hash Set Toggle",
        },
        badge: "Better",
        intuition: {
          bn: "কোনো মান প্রথমবার দেখলে `Set`-এ যোগ করি, দ্বিতীয়বার দেখলে মুছে ফেলি। শেষে `Set`-এ কেবল একাকী মানটিই থাকে।",
          en: "Insert unseen IDs into a Set and delete them the second time they appear; the lone ID remains.",
        },
        steps: [
          { bn: "খালি `seen = new Set()` তৈরি করুন।", en: "Create an empty `Set`." },
          { bn: "আগে থাকলে মুছে ফেলুন, না থাকলে যোগ করুন।", en: "Delete if present, otherwise add." },
          { bn: "`seen` এর একমাত্র অবশিষ্ট উপাদান রিটার্ন করুন।", en: "Return the sole remaining element." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "গড়ে `O(1)` হ্যাশ অপারেশনসহ এক পাসে শেষ।",
          en: "Single linear pass with `O(1)` average hash ops.",
        },
        spaceExplain: {
          bn: "প্রথমার্ধের সব ইউনিক সংখ্যা `Set` এ জমা হতে পারে।",
          en: "Stores up to `(n + 1) / 2` elements.",
        },
        pros: {
          bn: "সহজ, নন-বিটওয়াইজ যেকোনো টাইপেও (যেমন স্ট্রিং) কাজ করে।",
          en: "Works on arbitrary hashable types like strings.",
        },
        cons: {
          bn: "`O(n)` মেমরি খরচ করে।",
          en: "Uses linear auxiliary memory.",
        },
        code: {
          js: `function findLoneId(ids) {
  const seen = new Set();
  for (const x of ids) {
    if (seen.has(x)) seen.delete(x);
    else seen.add(x);
  }
  return seen.values().next().value;
}`,
          csharp: `public int FindLoneId(int[] ids) {
    var seen = new HashSet<int>();
    foreach (int x in ids) {
        if (!seen.Add(x)) seen.Remove(x);
    }
    return seen.First();
}`,
          c: `#include <stdlib.h>

static int cmpInt(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);
}

int findLoneId(const int *ids, int n) {
    int *copy = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) copy[i] = ids[i];
    qsort(copy, (size_t)n, sizeof(int), cmpInt);
    int ans = copy[n - 1];
    for (int i = 0; i + 1 < n; i += 2) {
        if (copy[i] != copy[i + 1]) { ans = copy[i]; break; }
    }
    free(copy);
    return ans;
}`,
          rust: `use std::collections::HashSet;

pub fn find_lone_id(ids: &[i32]) -> i32 {
    let mut seen = HashSet::new();
    for &x in ids {
        if !seen.insert(x) {
            seen.remove(&x);
        }
    }
    *seen.iter().next().unwrap()
}`,
        },
      },
      {
        id: "optimal-xor",
        label: {
          bn: "বিটওয়াইজ XOR অ্যাকুমুলেটর",
          en: "Bitwise XOR Accumulator",
        },
        badge: "Optimal",
        intuition: {
          bn: "প্রতিটি বিট পজিশনে যেকোনো জোড়া সংখ্যা `x ^ x = 0` হয়ে একে অপরকে মুছে দেয়। শেষে `acc`-এ হুবহু একাকী সংখ্যাটিই টিকে থাকে!",
          en: "Every duplicate pair XORs to `0` across all 32 bits, leaving the lone integer untouched in `acc`.",
        },
        steps: [
          { bn: "`let acc = 0;` সেট করুন।", en: "Initialize `acc = 0`." },
          { bn: "সব `x` এর জন্য `acc ^= x;` করুন।", en: "For each `x` in `ids`, update `acc ^= x`." },
          { bn: "`acc` রিটার্ন করুন।", en: "Return `acc`." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "একক সিপিইউ রেজিস্টার অপারেশনে এক পাসে শেষ।",
          en: "Single pass doing one XOR instruction per element.",
        },
        spaceExplain: {
          bn: "মাত্র একটি ৩২-বিট ভ্যারিয়েবল!",
          en: "Just one 32-bit integer register.",
        },
        pros: {
          bn: "সর্বোচ্চ গতি, শূন্য হিপ অ্যালোকেশন, মাত্র ৩ লাইনের কোড।",
          en: "Blazing fast, zero heap allocation, 3 lines of code.",
        },
        cons: {
          bn: "শুধু তখনই কাজ করে যখন ডুপ্লিকেটগুলো **জোড়সংখ্যক** (যেমন ২) বার আসে।",
          en: "Only works when duplicates appear an even number of times.",
        },
        code: {
          js: `function findLoneId(ids) {
  let acc = 0;
  for (let i = 0; i < ids.length; i++) {
    acc ^= ids[i];
  }
  return acc;
}`,
          csharp: `public int FindLoneId(int[] ids) {
    int acc = 0;
    foreach (int x in ids) acc ^= x;
    return acc;
}`,
          c: `int findLoneId(const int *ids, int n) {
    int acc = 0;
    for (int i = 0; i < n; i++) acc ^= ids[i];
    return acc;
}`,
          rust: `pub fn find_lone_id(ids: &[i32]) -> i32 {
    ids.iter().fold(0, |acc, &x| acc ^ x)
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "ডুপ্লিকেটগুলো জোড়সংখ্যক বার এলে XOR সবসময় অবিসংবাদিত সেরা। স্ট্রিং বা বিজোড় ডুপ্লিকেটে Hash Map ব্যবহার করুন।",
        en: "XOR is unbeatable whenever duplicates occur in pairs; fall back to a Hash Map for arbitrary types or odd duplicate counts.",
      },
      rows: [
        {
          label: "Nested Loop",
          time: "O(n^2)",
          space: "O(1)",
          bestWhen: { bn: "অতি ছোট ডেটা", en: "Tiny arrays" },
          verdict: { bn: "অদক্ষ", en: "Too slow" },
        },
        {
          label: "Hash Set",
          time: "O(n)",
          space: "O(n)",
          bestWhen: { bn: "স্ট্রিং বা সাধারণ অবজেক্ট", en: "Strings or objects" },
          verdict: { bn: "ভালো", en: "Good" },
        },
        {
          label: "Bitwise XOR",
          time: "O(n)",
          space: "O(1)",
          bestWhen: { bn: "জোড়া ডুপ্লিকেট পূর্ণসংখ্যা", en: "Paired integers" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "ডুপ্লিকেট সংখ্যা ৩ বার হলে (`[2,2,2,5]`) XOR কাজ করে না — তখন বিট-কাউন্টিং মড ৩ বা Hash Map লাগে।",
        en: "If duplicates appear 3 times instead of 2, plain XOR fails (use per-bit count mod 3 or a Hash Map).",
      },
      {
        bn: "JS-এ বিটওয়াইজ অপারেটর `^` সংখ্যাকে ৩২-বিট সাইন্ড ইন্টিজারে রূপান্তর করে; আমাদের কনস্ট্রেইন্ট (`-10^9..10^9`) নিরাপদভাবে এর ভেতরেই থাকে।",
        en: "JS `^` operates on 32-bit signed ints; values beyond `±2^31 - 1` would require `BigInt` XOR.",
      },
    ],
    entryFn: "findLoneId",
    starterCode: {
      js: `function findLoneId(ids) {
  // Every element appears twice except one. Aim for O(1) space!
  return 0;
}`,
      csharp: `public class Solution {
    public int FindLoneId(int[] ids) {
        return 0;
    }
}`,
      c: `int findLoneId(const int *ids, int n) {
    return 0;
}`,
      rust: `pub fn find_lone_id(ids: &[i32]) -> i32 {
    0
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: "[4,1,2,1,2]",
        argsJson: "[[4,1,2,1,2]]",
        expectedJson: "4",
      },
      {
        id: "t2",
        inputDisplay: "[99]",
        argsJson: "[[99]]",
        expectedJson: "99",
      },
      {
        id: "t3",
        inputDisplay: "[-5,3,-5,8,3]",
        argsJson: "[[-5,3,-5,8,3]]",
        expectedJson: "8",
        explanation: { bn: "ঋণাত্মক ডুপ্লিকেট।", en: "Negative duplicate pair." },
      },
      {
        id: "t4",
        inputDisplay: "[0,7,0]",
        argsJson: "[[0,7,0]]",
        expectedJson: "7",
        explanation: { bn: "শূন্য ডুপ্লিকেট।", en: "Zero duplicate pair." },
      },
      {
        id: "t5",
        inputDisplay: "[12,45,12,9,45]",
        argsJson: "[[12,45,12,9,45]]",
        expectedJson: "9",
      },
    ],
    relatedLessonSlug: "bytes-and-addresses",
  },
];
