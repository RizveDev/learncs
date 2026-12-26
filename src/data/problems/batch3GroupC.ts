import type { DsaProblem } from "@/types/content";

export const BATCH3_GROUP_C_PROBLEMS: DsaProblem[] = [
  {
    slug: "longest-increasing-subseq",
    number: 67,
    patternId: "dp-1d",
    difficulty: "Medium",
    rating: 1550,
    title: {
      bn: "দীর্ঘতম ক্রমবর্ধমান সাবসিকোয়েন্স",
      en: "Longest Increasing Subsequence",
    },
    summary: {
      bn: "পূর্ণসংখ্যার অ্যারে `nums` থেকে কঠোরভাবে ক্রমবর্ধমান (strictly increasing) সবচেয়ে দীর্ঘ সাবসিকোয়েন্সের দৈর্ঘ্য `O(n log n)` সময়ে নির্ণয় করুন।",
      en: "Given an integer array `nums`, find the length of the longest strictly increasing subsequence in `O(n log n)` time.",
    },
    statement: [
      {
        bn: "একটি পূর্ণসংখ্যার অ্যারে `nums` দেওয়া আছে। একটি সাবসিকোয়েন্স তৈরি হয় মূল অ্যারের কিছু উপাদান বাদ দিয়ে (বা কোনোটিই বাদ না দিয়ে) বাকিগুলোর আপেক্ষিক ক্রম অটুট রেখে।",
        en: "You are given an integer array `nums`. A subsequence is formed by deleting zero or more elements without changing the relative order of the remaining elements.",
      },
      {
        bn: "এমন সবচেয়ে দীর্ঘ সাবসিকোয়েন্সের দৈর্ঘ্য রিটার্ন করুন যার প্রতিটি পরবর্তী উপাদান তার আগের উপাদানের চেয়ে কঠোরভাবে বড় (`a[k] < a[k + 1]`)। অ্যারে ফাঁকা হলে উত্তর `0`।",
        en: "Return the length of the longest subsequence where every chosen element is strictly greater than the previous one (`a[k] < a[k + 1]`). Return `0` if `nums` is empty.",
      },
    ],
    examples: [
      {
        input: "nums = [10,9,2,5,3,7,101,18]",
        output: "4",
        explanation: {
          bn: "`[2, 3, 7, 101]` (বা `[2, 3, 7, 18]`) হলো ৪ দৈর্ঘ্যের কঠোরভাবে ক্রমবর্ধমান সাবসিকোয়েন্স, এর চেয়ে দীর্ঘ কোনোটি নেই।",
          en: "`[2, 3, 7, 101]` (or `[2, 3, 7, 18]`) has length 4, which is the longest strictly increasing subsequence.",
        },
      },
      {
        input: "nums = [0,1,0,3,2,3]",
        output: "4",
        explanation: {
          bn: "`[0, 1, 2, 3]` বেছে নিলে দৈর্ঘ্য `4` হয়; মাঝের দ্বিতীয় `0` এবং প্রথম `3` বাদ দিতে হয়।",
          en: "Selecting `[0, 1, 2, 3]` achieves length `4` by skipping the second `0` and the earlier `3`.",
        },
      },
    ],
    constraints: [
      "0 <= nums.length <= 2500",
      "-10^4 <= nums[i] <= 10^4",
    ],
    hints: [
      {
        bn: "সহজ DP-তে `dp[i]` হলো ইনডেক্স `i`-তে শেষ হওয়া দীর্ঘতম ক্রমবর্ধমান সাবসিকোয়েন্সের দৈর্ঘ্য। প্রতিটি `j < i` যেখানে `nums[j] < nums[i]`, সেখানে `dp[i] = max(dp[i], dp[j] + 1)`।",
        en: "For quadratic DP, define `dp[i]` as the LIS length ending at index `i`, updating `dp[i] = max(dp[i], dp[j] + 1)` for all `j < i` with `nums[j] < nums[i]`.",
      },
      {
        bn: "`O(n log n)` করতে `tails` অ্যারে রাখুন: `tails[len - 1]` হলো ঠিক `len` দৈর্ঘ্যের যেকোনো ক্রমবর্ধমান সাবসিকোয়েন্সের সম্ভাব্য ক্ষুদ্রতম শেষ উপাদান।",
        en: "To reach `O(n log n)`, maintain `tails` where `tails[k]` stores the smallest possible ending value of any strictly increasing subsequence of length `k + 1`.",
      },
      {
        bn: "`tails` সবসময় কঠোরভাবে সাজানো থাকে, তাই প্রতিটি `x` এর জন্য বাইনারি সার্চে প্রথম `tails[pos] >= x` খুঁজে সেটি প্রতিস্থাপন করুন (বা শেষে যোগ করুন)।",
        en: "Because `tails` stays strictly sorted, binary search for the first index `pos` with `tails[pos] >= x` and overwrite it (or append if none exists).",
      },
    ],
    breakdown: [
      {
        bn: "রিকার্সিভ দৃষ্টিভঙ্গি: ইনডেক্স `i`-তে দুটি পছন্দ — আগের নির্বাচিত উপাদানের চেয়ে বড় হলে `nums[i]` নিন, অথবা `nums[i]` বাদ দিন। `(i, prevIdx)` মেমোইজ করলে ওভারল্যাপিং সাবপ্রবলেম দূর হয়।",
        en: "Recursive view: at index `i`, either skip `nums[i]` or take it when `nums[i] > nums[prevIdx]`. Memoizing `(i, prevIdx)` removes exponential recomputation.",
      },
      {
        bn: "বটম-আপ ১ডি DP: প্রতিটি উপাদান একা `1` দৈর্ঘ্যের সাবসিকোয়েন্স। বাম থেকে ডানে গিয়ে আগের ছোট মানগুলোর সেরা `dp[j] + 1` নিলে `O(n^2)` সময় ও `O(n)` স্পেস লাগে।",
        en: "Bottom-up 1D DP: seed every `dp[i] = 1` and relax from all earlier smaller elements `nums[j] < nums[i]` in `O(n^2)` time and `O(n)` space.",
      },
      {
        bn: "পেশেন্স সর্টিং ইনভ্যারিয়েন্ট: একই দৈর্ঘ্যের দুটি সাবসিকোয়েন্সের মধ্যে যার শেষ সংখ্যা ছোট, সেটির ভবিষ্যতে বড় হওয়ার সম্ভাবনা সবসময় বেশি বা সমান।",
        en: "Patience sorting invariant: among all increasing subsequences of length `L`, keeping only the smallest possible tail value never hurts future extensions.",
      },
      {
        bn: "কঠোর ক্রমবর্ধমান (`<`) নিশ্চিত করতে বাইনারি সার্চে লোয়ার বাউন্ড (`tails[mid] >= x`) ব্যবহার করুন; ফলে সমান মান এলে নতুন দৈর্ঘ্য না বেড়ে আগের টেইল আপডেট হয়।",
        en: "Use lower-bound binary search (`tails[mid] >= x`) so duplicate values replace an existing tail instead of extending the subsequence length.",
      },
    ],
    approaches: [
      {
        id: "brute-memo-recursion",
        label: {
          bn: "মেমোইজড রিকার্সন (Top-Down)",
          en: "Memoized Recursion (Top-Down)",
        },
        badge: "Brute Force",
        intuition: {
          bn: "প্রতিটি ইনডেক্স `i`-তে শেষ নির্বাচিত ইনডেক্স `prevIdx` মনে রেখে নেওয়া এবং বাদ দেওয়ার দুটি শাখা চালাই এবং `(i, prevIdx + 1)` টেবিলে ক্যাশ করি।",
          en: "Explore taking or skipping each element while tracking `prevIdx`, caching every `(i, prevIdx + 1)` state to avoid exponential re-work.",
        },
        steps: [
          { bn: "`n x (n + 1)` আকারের `memo` টেবিল `-1` দিয়ে পূরণ করুন (যেখানে `prevIdx = -1` মানে এখনো কিছু নেওয়া হয়নি)।", en: "Allocate an `n x (n + 1)` memo table filled with `-1` (`prevIdx = -1` mapped to column `0`)." },
          { bn: "`dfs(i, prevIdx)`-এ `skip = dfs(i + 1, prevIdx)` হিসাব করুন।", en: "In `dfs(i, prevIdx)`, compute `skip = dfs(i + 1, prevIdx)`." },
          { bn: "`prevIdx === -1` অথবা `nums[i] > nums[prevIdx]` হলে `take = 1 + dfs(i + 1, i)` নিয়ে `max(skip, take)` ক্যাশ ও রিটার্ন করুন।", en: "If `prevIdx == -1` or `nums[i] > nums[prevIdx]`, compute `take = 1 + dfs(i + 1, i)` and cache `max(skip, take)`." },
        ],
        timeComplexity: "O(n^2)",
        spaceComplexity: "O(n^2)",
        timeExplain: {
          bn: "সর্বোচ্চ `n * (n + 1)` টি অনন্য স্টেট এবং প্রতি স্টেটে `O(1)` কাজ।",
          en: "At most `n * (n + 1)` distinct states, each solved in `O(1)` time.",
        },
        spaceExplain: {
          bn: "দ্বিমাত্রিক মেমো টেবিলের জন্য `O(n^2)` মেমরি এবং কল-স্ট্যাক `O(n)`।",
          en: "2D memo table requires `O(n^2)` memory plus `O(n)` recursion depth.",
        },
        pros: {
          bn: "নেওয়া বনাম বাদ দেওয়ার সিদ্ধান্ত সরাসরি বোঝা যায়।",
          en: "Directly reflects the take-or-skip decision tree.",
        },
        cons: {
          bn: "`O(n^2)` মেমরি ব্যবহার করে এবং বড় `n`-এ কল-স্ট্যাক গভীর হয়।",
          en: "Consumes `O(n^2)` memory and incurs recursion stack overhead.",
        },
        code: {
          js: `function longestIncreasingSubseq(nums) {
  const n = nums.length;
  if (n === 0) return 0;
  const memo = Array.from({ length: n }, () => new Int32Array(n + 1).fill(-1));
  function dfs(i, prevIdx) {
    if (i === n) return 0;
    const col = prevIdx + 1;
    if (memo[i][col] !== -1) return memo[i][col];
    let best = dfs(i + 1, prevIdx);
    if (prevIdx === -1 || nums[i] > nums[prevIdx]) {
      const take = 1 + dfs(i + 1, i);
      if (take > best) best = take;
    }
    memo[i][col] = best;
    return best;
  }
  return dfs(0, -1);
}`,
          csharp: `public int LongestIncreasingSubseq(int[] nums) {
    int n = nums.Length;
    if (n == 0) return 0;
    var memo = new int[n, n + 1];
    for (int r = 0; r < n; r++)
        for (int c = 0; c <= n; c++)
            memo[r, c] = -1;

    int Dfs(int i, int prevIdx) {
        if (i == n) return 0;
        int col = prevIdx + 1;
        if (memo[i, col] != -1) return memo[i, col];
        int best = Dfs(i + 1, prevIdx);
        if (prevIdx == -1 || nums[i] > nums[prevIdx]) {
            int take = 1 + Dfs(i + 1, i);
            if (take > best) best = take;
        }
        memo[i, col] = best;
        return best;
    }
    return Dfs(0, -1);
}`,
          c: `#include <stdlib.h>

static int dfsLis(const int *nums, int n, int i, int prevIdx, int *memo) {
    if (i == n) return 0;
    int col = prevIdx + 1;
    int cell = i * (n + 1) + col;
    if (memo[cell] != -1) return memo[cell];
    int best = dfsLis(nums, n, i + 1, prevIdx, memo);
    if (prevIdx == -1 || nums[i] > nums[prevIdx]) {
        int take = 1 + dfsLis(nums, n, i + 1, i, memo);
        if (take > best) best = take;
    }
    memo[cell] = best;
    return best;
}

int longestIncreasingSubseq(const int *nums, int n) {
    if (n <= 0) return 0;
    int total = n * (n + 1);
    int *memo = malloc((size_t)total * sizeof(int));
    if (!memo) return 0;
    for (int k = 0; k < total; k++) memo[k] = -1;
    int ans = dfsLis(nums, n, 0, -1, memo);
    free(memo);
    return ans;
}`,
          rust: `pub fn longest_increasing_subseq(nums: &[i32]) -> i32 {
    let n = nums.len();
    if n == 0 { return 0; }
    let mut memo = vec![vec![-1; n + 1]; n];
    fn dfs(nums: &[i32], i: usize, prev_col: usize, memo: &mut [Vec<i32>]) -> i32 {
        if i == nums.len() { return 0; }
        if memo[i][prev_col] != -1 { return memo[i][prev_col]; }
        let mut best = dfs(nums, i + 1, prev_col, memo);
        if prev_col == 0 || nums[i] > nums[prev_col - 1] {
            let take = 1 + dfs(nums, i + 1, i + 1, memo);
            if take > best { best = take; }
        }
        memo[i][prev_col] = best;
        best
    }
    dfs(nums, 0, 0, &mut memo)
}`,
        },
      },
      {
        id: "better-dp-1d",
        label: {
          bn: "বটম-আপ ১ডি DP",
          en: "Bottom-Up 1D DP",
        },
        badge: "Better",
        intuition: {
          bn: "`dp[i]` হলো ইনডেক্স `i`-তে শেষ হওয়া দীর্ঘতম ক্রমবর্ধমান সাবসিকোয়েন্সের দৈর্ঘ্য। প্রতিটি `i`-এর জন্য আগের সব ছোট `nums[j]` দেখে `dp[i]` আপডেট করি।",
          en: "Let `dp[i]` be the LIS length ending specifically at index `i`, computed from all previous indices `j < i` where `nums[j] < nums[i]`.",
        },
        steps: [
          { bn: "`n === 0` হলে `0` রিটার্ন করুন; নইলে `dp = new Array(n).fill(1)` নিন।", en: "Return `0` if empty; otherwise initialize `dp` of size `n` with `1`." },
          { bn: "প্রতিটি `i = 1..n-1` এবং `j = 0..i-1` এর জন্য `nums[j] < nums[i]` হলে `dp[i] = max(dp[i], dp[j] + 1)`।", en: "For each `i` from `1` to `n - 1` and `j` from `0` to `i - 1`, relax `dp[i]` whenever `nums[j] < nums[i]`." },
          { bn: "`dp` অ্যারের সর্বোচ্চ মান রিটার্ন করুন।", en: "Return the maximum value across `dp`." },
        ],
        timeComplexity: "O(n^2)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "প্রতিটি জোড়া `(j, i)` একবার করে তুলনা করা হয়।",
          en: "Nested loops compare each index pair `(j, i)` once.",
        },
        spaceExplain: {
          bn: "শুধু `n` দৈর্ঘ্যের একটি `dp` অ্যারে লাগে।",
          en: "Uses a single 1D `dp` array of length `n`.",
        },
        pros: {
          bn: "সহজ কোড, রিকার্সন নেই, এবং চাইলে প্রকৃত সাবসিকোয়েন্স পুনর্গঠন করা সহজ।",
          en: "Simple iterative table; easy to extend with parent pointers to reconstruct the sequence.",
        },
        cons: {
          bn: "বড় ইনপুটে `O(n^2)` সময় বাইনারি সার্চের চেয়ে অনেক ধীর।",
          en: "Quadratic runtime is slower than `O(n log n)` on large inputs.",
        },
        code: {
          js: `function longestIncreasingSubseq(nums) {
  const n = nums.length;
  if (n === 0) return 0;
  const dp = new Array(n).fill(1);
  let best = 1;
  for (let i = 1; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[j] < nums[i] && dp[j] + 1 > dp[i]) {
        dp[i] = dp[j] + 1;
      }
    }
    if (dp[i] > best) best = dp[i];
  }
  return best;
}`,
          csharp: `public int LongestIncreasingSubseq(int[] nums) {
    int n = nums.Length;
    if (n == 0) return 0;
    var dp = new int[n];
    Array.Fill(dp, 1);
    int best = 1;
    for (int i = 1; i < n; i++) {
        for (int j = 0; j < i; j++) {
            if (nums[j] < nums[i] && dp[j] + 1 > dp[i]) {
                dp[i] = dp[j] + 1;
            }
        }
        if (dp[i] > best) best = dp[i];
    }
    return best;
}`,
          c: `#include <stdlib.h>

int longestIncreasingSubseq(const int *nums, int n) {
    if (n <= 0) return 0;
    int *dp = malloc((size_t)n * sizeof(int));
    if (!dp) return 0;
    int best = 1;
    for (int i = 0; i < n; i++) {
        dp[i] = 1;
        for (int j = 0; j < i; j++) {
            if (nums[j] < nums[i] && dp[j] + 1 > dp[i]) {
                dp[i] = dp[j] + 1;
            }
        }
        if (dp[i] > best) best = dp[i];
    }
    free(dp);
    return best;
}`,
          rust: `pub fn longest_increasing_subseq(nums: &[i32]) -> i32 {
    let n = nums.len();
    if n == 0 { return 0; }
    let mut dp = vec![1; n];
    let mut best = 1;
    for i in 1..n {
        for j in 0..i {
            if nums[j] < nums[i] && dp[j] + 1 > dp[i] {
                dp[i] = dp[j] + 1;
            }
        }
        if dp[i] > best { best = dp[i]; }
    }
    best
}`,
        },
      },
      {
        id: "optimal-patience-binary-search",
        label: {
          bn: "পেশেন্স সর্টিং + বাইনারি সার্চ",
          en: "Patience Sorting + Binary Search",
        },
        badge: "Optimal",
        intuition: {
          bn: "একটি সাজানো `tails` অ্যারে রাখি যেখানে `tails[k]` হলো `k + 1` দৈর্ঘ্যের ক্রমবর্ধমান সাবসিকোয়েন্সের ক্ষুদ্রতম শেষ উপাদান। প্রতিটি `x` এর জন্য লোয়ার-বাউন্ড বাইনারি সার্চ করে `tails` আপডেট করি।",
          en: "Maintain a sorted `tails` array where `tails[k]` is the minimum ending value of an increasing subsequence of length `k + 1`. Binary search each value into `tails`.",
        },
        steps: [
          { bn: "ফাঁকা অ্যারে `tails = []` নিন।", en: "Start with an empty `tails` array." },
          { bn: "প্রতিটি `x` এর জন্য `[0, tails.length)` রেঞ্জে বাইনারি সার্চ করে প্রথম `tails[mid] >= x` ইনডেক্স `lo` খুঁজুন।", en: "For each `x`, binary search `[0, tails.length)` for the smallest index `lo` with `tails[lo] >= x`." },
          { bn: "`lo === tails.length` হলে `tails.push(x)`, নইলে `tails[lo] = x` বসান। শেষে `tails.length` রিটার্ন করুন।", en: "Append `x` if `lo == tails.length`; otherwise overwrite `tails[lo] = x`. Return `tails.length`." },
        ],
        timeComplexity: "O(n log n)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "`n` টি উপাদানের প্রতিটিতে `O(log n)` বাইনারি সার্চ চলে।",
          en: "Each of the `n` elements performs one `O(log n)` binary search.",
        },
        spaceExplain: {
          bn: "`tails` অ্যারেতে সর্বোচ্চ `n` টি উপাদান থাকতে পারে।",
          en: "`tails` grows to at most `n` elements.",
        },
        pros: {
          bn: "ক্লাসিক্যালি সর্বোত্তম `O(n log n)` সময়, বিশাল ইনপুটেও অত্যন্ত দ্রুত।",
          en: "Optimal `O(n log n)` runtime, scaling smoothly to very large arrays.",
        },
        cons: {
          bn: "`tails` অ্যারেটি নিজে সবসময় বৈধ সাবসিকোয়েন্স নয় — শুধু এর দৈর্ঘ্য সঠিক; সাবসিকোয়েন্স চাইলে আলাদা প্রিডিসেসর অ্যারে রাখতে হয়।",
          en: "`tails` itself is not guaranteed to be the actual LIS; sequence reconstruction requires extra index tracking.",
        },
        code: {
          js: `function longestIncreasingSubseq(nums) {
  const tails = [];
  for (const x of nums) {
    let lo = 0;
    let hi = tails.length;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      if (tails[mid] < x) {
        lo = mid + 1;
      } else {
        hi = mid;
      }
    }
    if (lo === tails.length) {
      tails.push(x);
    } else {
      tails[lo] = x;
    }
  }
  return tails.length;
}`,
          csharp: `public int LongestIncreasingSubseq(int[] nums) {
    var tails = new int[nums.Length];
    int len = 0;
    foreach (int x in nums) {
        int lo = 0, hi = len;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (tails[mid] < x) lo = mid + 1;
            else hi = mid;
        }
        tails[lo] = x;
        if (lo == len) len++;
    }
    return len;
}`,
          c: `#include <stdlib.h>

int longestIncreasingSubseq(const int *nums, int n) {
    if (n <= 0) return 0;
    int *tails = malloc((size_t)n * sizeof(int));
    if (!tails) return 0;
    int len = 0;
    for (int i = 0; i < n; i++) {
        int x = nums[i];
        int lo = 0, hi = len;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (tails[mid] < x) lo = mid + 1;
            else hi = mid;
        }
        tails[lo] = x;
        if (lo == len) len++;
    }
    free(tails);
    return len;
}`,
          rust: `pub fn longest_increasing_subseq(nums: &[i32]) -> i32 {
    let mut tails: Vec<i32> = Vec::with_capacity(nums.len());
    for &x in nums {
        let mut lo = 0;
        let mut hi = tails.len();
        while lo < hi {
            let mid = lo + (hi - lo) / 2;
            if tails[mid] < x {
                lo = mid + 1;
            } else {
                hi = mid;
            }
        }
        if lo == tails.len() {
            tails.push(x);
        } else {
            tails[lo] = x;
        }
    }
    tails.len() as i32
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "শুধু দীর্ঘতম দৈর্ঘ্য চাইলে পেশেন্স সর্টিং + বাইনারি সার্চ (`O(n log n)` / `O(n)`) সর্বোত্তম; ছোট ইনপুটে বা শিক্ষার জন্য ১ডি DP (`O(n^2)`) খুব পরিষ্কার।",
        en: "Patience Sorting with binary search (`O(n log n)` time, `O(n)` space) is optimal for length; 1D DP is the cleanest quadratic stepping stone.",
      },
      rows: [
        {
          label: "Memoized Recursion",
          time: "O(n^2)",
          space: "O(n^2)",
          bestWhen: { bn: "নেওয়া-বাদ দেওয়ার রিকার্সিভ মডেল বোঝা", en: "Deriving take/skip transitions" },
          verdict: { bn: "ভারী মেমরি", en: "Heavy memory" },
        },
        {
          label: "Bottom-Up 1D DP",
          time: "O(n^2)",
          space: "O(n)",
          bestWhen: { bn: "ছোট n বা সহজে LIS পুনর্গঠন", en: "Small n or easy path reconstruction" },
          verdict: { bn: "ভালো", en: "Good" },
        },
        {
          label: "Patience Binary Search",
          time: "O(n log n)",
          space: "O(n)",
          bestWhen: { bn: "বড় ইনপুট ও ইন্টারভিউ অপ্টিমাল", en: "Large inputs and optimal interviews" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "বাইনারি সার্চে `tails[mid] <= x` (আপার বাউন্ড) ব্যবহার করলে সমান সংখ্যাগুলোও দৈর্ঘ্য বাড়িয়ে দেবে — কঠোর ক্রমবর্ধমান (`<`) রাখতে অবশ্যই `tails[mid] < x` ব্যবহার করুন।",
        en: "Using upper-bound (`tails[mid] <= x`) incorrectly counts equal numbers as increasing; use `tails[mid] < x` for strictly increasing subsequences.",
      },
      {
        bn: "`tails` অ্যারের উপাদানগুলোকে সরাসরি উত্তর সাবসিকোয়েন্স ভেবে নেওয়া ভুল; যেমন `[3, 4, 1]` এর শেষে `tails` হয় `[1, 4]`, যা মূল ক্রমে নেই, তবু দৈর্ঘ্য `2` সঠিক।",
        en: "Do not mistake `tails` for the actual subsequence itself; on `[3, 4, 1]`, `tails` ends as `[1, 4]`, whose length `2` is right even though `1` came after `4`.",
      },
      {
        bn: "সাবঅ্যারে (contiguous) এবং সাবসিকোয়েন্স (non-contiguous) গুলিয়ে ফেলবেন না — সাবসিকোয়েন্সে মাঝের উপাদান বাদ দেওয়া যায়।",
        en: "Do not confuse contiguous subarrays with subsequences, which allow skipping intermediate elements.",
      },
    ],
    entryFn: "longestIncreasingSubseq",
    starterCode: {
      js: `function longestIncreasingSubseq(nums) {
  // Return length of the longest strictly increasing subsequence
  return 0;
}`,
      csharp: `public class Solution {
    public int LongestIncreasingSubseq(int[] nums) {
        return 0;
    }
}`,
      c: `int longestIncreasingSubseq(const int *nums, int n) {
    return 0;
}`,
      rust: `pub fn longest_increasing_subseq(nums: &[i32]) -> i32 {
    0
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: "[10,9,2,5,3,7,101,18]",
        argsJson: "[[10,9,2,5,3,7,101,18]]",
        expectedJson: "4",
      },
      {
        id: "t2",
        inputDisplay: "[0,1,0,3,2,3]",
        argsJson: "[[0,1,0,3,2,3]]",
        expectedJson: "4",
      },
      {
        id: "t3",
        inputDisplay: "[7,7,7,7,7]",
        argsJson: "[[7,7,7,7,7]]",
        expectedJson: "1",
        explanation: { bn: "সব সমান মান: কঠোর ক্রমবর্ধমান দৈর্ঘ্য ১।", en: "All equal values give strictly increasing length 1." },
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
        inputDisplay: "[-5,-2,-3,0,2,-1,3]",
        argsJson: "[[-5,-2,-3,0,2,-1,3]]",
        expectedJson: "5",
        explanation: { bn: "ঋণাত্মক ও ধনাত্মক মিশ্র উপাদানে [-5,-3,0,2,3] দৈর্ঘ্য ৫।", en: "Mixed negatives and positives yield length 5." },
      },
    ],
    relatedLessonSlug: "problem-solving-big-o",
  },
  {
    slug: "minimum-edit-distance",
    number: 68,
    patternId: "dp-2d",
    difficulty: "Hard",
    rating: 1850,
    title: {
      bn: "সর্বনিম্ন এডিট দূরত্ব",
      en: "Minimum Edit Distance",
    },
    summary: {
      bn: "একটি স্ট্রিং `source`-কে শুধু ক্যারেক্টার ইনসার্ট, ডিলিট ও রিপ্লেস করে `target`-এ রূপান্তর করতে সর্বনিম্ন কতগুলো অপারেশন লাগে তা নির্ণয় করুন।",
      en: "Compute the minimum number of single-character insert, delete, or replace operations required to convert `source` into `target`.",
    },
    statement: [
      {
        bn: "আপনাকে দুটি স্ট্রিং `source` এবং `target` দেওয়া হয়েছে। এক ধাপে আপনি যেকোনো অবস্থানে নিচের তিনটি অপারেশনের যেকোনো একটি করতে পারেন: (১) একটি ক্যারেক্টার যোগ করা (Insert), (২) একটি ক্যারেক্টার মুছে ফেলা (Delete), অথবা (৩) একটি ক্যারেক্টার অন্যটি দিয়ে বদলে দেওয়া (Replace)।",
        en: "You are given two strings `source` and `target`. In one operation you may either insert a character, delete a character, or replace one character with another.",
      },
      {
        bn: "`source`-কে হুবহু `target`-এ পরিণত করতে সর্বনিম্ন কতটি অপারেশন লাগবে (Levenshtein distance) তা রিটার্ন করুন। দুটি স্ট্রিং একই হলে উত্তর `0`।",
        en: "Return the minimum total number of operations (Levenshtein distance) needed to transform `source` into `target`. Identical strings require `0` operations.",
      },
    ],
    examples: [
      {
        input: 'source = "kitten", target = "sitting"',
        output: "3",
        explanation: {
          bn: "`k -> s` (রিপ্লেস), `e -> i` (রিপ্লেস), এবং শেষে `g` (ইনসার্ট) — মোট ৩টি অপারেশন।",
          en: "Replace `k -> s`, replace `e -> i`, and insert `g` at the end — `3` operations total.",
        },
      },
      {
        input: 'source = "intention", target = "execution"',
        output: "5",
        explanation: {
          bn: "`in` ও `t` বদলে/মুছে `execu` তৈরি করতে সর্বনিম্ন ৫টি অপারেশন লাগে; শেষের `tion` অংশ মিলে যায়।",
          en: "Transforming prefix `inten` into `execu` while keeping suffix `tion` takes `5` minimal edits.",
        },
      },
    ],
    constraints: [
      "0 <= source.length, target.length <= 500",
      "source and target consist of lowercase English letters",
    ],
    hints: [
      {
        bn: "`dp[i][j]` হলো `source`-এর প্রথম `i` টি অক্ষরকে `target`-এর প্রথম `j` টি অক্ষরে রূপান্তরের সর্বনিম্ন খরচ।",
        en: "Define `dp[i][j]` as the minimum edits to convert the first `i` chars of `source` into the first `j` chars of `target`.",
      },
      {
        bn: "`source[i - 1] === target[j - 1]` হলে কোনো খরচ লাগে না: `dp[i][j] = dp[i - 1][j - 1]`। নইলে `1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])`।",
        en: "If `source[i - 1] == target[j - 1]`, cost is `dp[i - 1][j - 1]`; otherwise `1 + min(delete, insert, replace)`.",
      },
      {
        bn: "প্রতিটি সারি হিসাব করতে কেবল আগের সারি আর বাম কোণের (`prevDiag`) মান লাগে — ছোট স্ট্রিংকে কলাম বানালে স্পেস নেমে `O(min(m, n))` হয়।",
        en: "Each row depends only on the previous row and diagonal; putting the shorter string on the inner loop reduces space to `O(min(m, n))`.",
      },
    ],
    breakdown: [
      {
        bn: "বেস কেস: ফাঁকা স্ট্রিং থেকে `k` দৈর্ঘ্যের স্ট্রিং বানাতে `k` টি ইনসার্ট, আর `k` দৈর্ঘ্য থেকে ফাঁকা স্ট্রিং বানাতে `k` টি ডিলিট লাগে।",
        en: "Base cases: converting an empty prefix to length `j` costs `j` inserts; converting length `i` to empty costs `i` deletes.",
      },
      {
        bn: "তিনটি ট্রানজিশন: `dp[i - 1][j]` হলো ডিলিট, `dp[i][j - 1]` হলো ইনসার্ট, আর `dp[i - 1][j - 1]` হলো রিপ্লেস (অক্ষর মিললে `+0`, না মিললে `+1`)।",
        en: "Three transitions: `dp[i-1][j]` = delete from `source`, `dp[i][j-1]` = insert into `source`, `dp[i-1][j-1]` = replace (or match at cost `0`).",
      },
      {
        bn: "সিমেট্রি কাজে লাগান: `editDistance(a, b) === editDistance(b, a)`। তাই `a.length < b.length` হলে সোয়াপ করে নিলে `dp` অ্যারের আকার সর্বদা `min(m, n) + 1` থাকে।",
        en: "Exploit symmetry (`dist(a, b) == dist(b, a)`): swap so the inner dimension is always `min(m, n) + 1`.",
      },
      {
        bn: "১ডি রোলিং আপডেটে `dp[j]` ওভাররাইট করার আগেই `saved = dp[j]` সংরক্ষণ করে পরের কলামের `prevDiag` হিসেবে ব্যবহার করুন।",
        en: "When rolling in-place over 1D `dp`, save old `dp[j]` before overwriting it so it becomes `prevDiag` for column `j + 1`.",
      },
    ],
    approaches: [
      {
        id: "brute-memo-recursion",
        label: {
          bn: "মেমোইজড রিকার্সন (Top-Down)",
          en: "Memoized Recursion (Top-Down)",
        },
        badge: "Brute Force",
        intuition: {
          bn: "`(i, j)` সাফিক্স জোড়ার জন্য অক্ষর মিললে সরাসরি `(i + 1, j + 1)`-এ যাই, নইলে ইনসার্ট, ডিলিট ও রিপ্লেস তিনটি শাখার সর্বনিম্ন মান মেমো টেবিলে ক্যাশ করি।",
          en: "Recursively compare `source[i..]` and `target[j..]`, taking the minimum over insert, delete, and replace while memoizing every `(i, j)` pair.",
        },
        steps: [
          { bn: "`i === m` হলে `n - j`, `j === n` হলে `m - i` রিটার্ন করুন।", en: "Base cases: if `i == m` return `n - j`; if `j == n` return `m - i`." },
          { bn: "`memo[i][j]` ইতিমধ্যে হিসাব করা থাকলে সরাসরি রিটার্ন করুন।", en: "Return `memo[i][j]` immediately if already cached." },
          { bn: "অক্ষর মিললে `dfs(i + 1, j + 1)`, নইলে `1 + min(dfs(i + 1, j), dfs(i, j + 1), dfs(i + 1, j + 1))` ক্যাশ করে রিটার্ন করুন।", en: "If chars match, take `dfs(i+1, j+1)`; else `1 + min(delete, insert, replace)`, cache, and return." },
        ],
        timeComplexity: "O(m * n)",
        spaceComplexity: "O(m * n)",
        timeExplain: {
          bn: "সর্বোচ্চ `m * n` টি সাবপ্রবলেম প্রতিটি একবার করে সমাধান হয়।",
          en: "Each of the `m * n` suffix pairs is evaluated at most once.",
        },
        spaceExplain: {
          bn: "মেমো টেবিল `O(m * n)` এবং রিকার্সন স্ট্যাক `O(m + n)`।",
          en: "Memo table uses `O(m * n)` plus `O(m + n)` recursion stack.",
        },
        pros: {
          bn: "সরাসরি রিকারেন্সকে কোডে রূপান্তর করে, বুঝতে সহজ।",
          en: "Maps the recursive definition directly into code.",
        },
        cons: {
          bn: "রিকার্সন ওভারহেড এবং পূর্ণ `O(m * n)` মেমরি লাগে।",
          en: "Carries recursion overhead and full `O(m * n)` storage.",
        },
        code: {
          js: `function minEditDistance(source, target) {
  const m = source.length;
  const n = target.length;
  const memo = Array.from({ length: m }, () => new Int32Array(n).fill(-1));
  function dfs(i, j) {
    if (i === m) return n - j;
    if (j === n) return m - i;
    if (memo[i][j] !== -1) return memo[i][j];
    let ans;
    if (source[i] === target[j]) {
      ans = dfs(i + 1, j + 1);
    } else {
      const del = dfs(i + 1, j);
      const ins = dfs(i, j + 1);
      const rep = dfs(i + 1, j + 1);
      ans = 1 + Math.min(del, ins, rep);
    }
    memo[i][j] = ans;
    return ans;
  }
  return dfs(0, 0);
}`,
          csharp: `public int MinEditDistance(string source, string target) {
    int m = source.Length, n = target.Length;
    var memo = new int[m, n];
    for (int i = 0; i < m; i++)
        for (int j = 0; j < n; j++)
            memo[i, j] = -1;

    int Dfs(int i, int j) {
        if (i == m) return n - j;
        if (j == n) return m - i;
        if (memo[i, j] != -1) return memo[i, j];
        int ans;
        if (source[i] == target[j]) {
            ans = Dfs(i + 1, j + 1);
        } else {
            int del = Dfs(i + 1, j);
            int ins = Dfs(i, j + 1);
            int rep = Dfs(i + 1, j + 1);
            ans = 1 + Math.Min(del, Math.Min(ins, rep));
        }
        memo[i, j] = ans;
        return ans;
    }
    return Dfs(0, 0);
}`,
          c: `#include <stdlib.h>
#include <string.h>

static int min3(int a, int b, int c) {
    int m = a < b ? a : b;
    return m < c ? m : c;
}

static int dfsEdit(const char *s, int m, const char *t, int n, int i, int j, int *memo) {
    if (i == m) return n - j;
    if (j == n) return m - i;
    int idx = i * n + j;
    if (memo[idx] != -1) return memo[idx];
    int ans;
    if (s[i] == t[j]) {
        ans = dfsEdit(s, m, t, n, i + 1, j + 1, memo);
    } else {
        int del = dfsEdit(s, m, t, n, i + 1, j, memo);
        int ins = dfsEdit(s, m, t, n, i, j + 1, memo);
        int rep = dfsEdit(s, m, t, n, i + 1, j + 1, memo);
        ans = 1 + min3(del, ins, rep);
    }
    memo[idx] = ans;
    return ans;
}

int minEditDistance(const char *source, const char *target) {
    int m = (int)strlen(source);
    int n = (int)strlen(target);
    if (m == 0) return n;
    if (n == 0) return m;
    int *memo = malloc((size_t)(m * n) * sizeof(int));
    if (!memo) return 0;
    for (int k = 0; k < m * n; k++) memo[k] = -1;
    int ans = dfsEdit(source, m, target, n, 0, 0, memo);
    free(memo);
    return ans;
}`,
          rust: `pub fn min_edit_distance(source: &str, target: &str) -> i32 {
    let s = source.as_bytes();
    let t = target.as_bytes();
    let (m, n) = (s.len(), t.len());
    let mut memo = vec![vec![-1; n]; m];
    fn dfs(s: &[u8], t: &[u8], i: usize, j: usize, memo: &mut [Vec<i32>]) -> i32 {
        if i == s.len() { return (t.len() - j) as i32; }
        if j == t.len() { return (s.len() - i) as i32; }
        if memo[i][j] != -1 { return memo[i][j]; }
        let ans = if s[i] == t[j] {
            dfs(s, t, i + 1, j + 1, memo)
        } else {
            let del = dfs(s, t, i + 1, j, memo);
            let ins = dfs(s, t, i, j + 1, memo);
            let rep = dfs(s, t, i + 1, j + 1, memo);
            1 + del.min(ins).min(rep)
        };
        memo[i][j] = ans;
        ans
    }
    dfs(s, t, 0, 0, &mut memo)
}`,
        },
      },
      {
        id: "better-dp-2d",
        label: {
          bn: "২ডি DP টেবিল (Bottom-Up)",
          en: "2D DP Table (Bottom-Up)",
        },
        badge: "Better",
        intuition: {
          bn: "`(m + 1) x (n + 1)` টেবিলের প্রথম সারি ও কলাম বেস কেস দিয়ে পূরণ করে ইটারেটিভলি প্রতিটি প্রিফিক্স জোড়ার সর্বনিম্ন খরচ বের করি।",
          en: "Iteratively fill an `(m + 1) x (n + 1)` table from empty prefixes upward without recursion.",
        },
        steps: [
          { bn: "`dp[i][0] = i` এবং `dp[0][j] = j` সেট করুন।", en: "Seed base column `dp[i][0] = i` and base row `dp[0][j] = j`." },
          { bn: "`i = 1..m`, `j = 1..n` লুপে অক্ষর মিললে `dp[i - 1][j - 1]`, নইলে `1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])` বসান।", en: "For `i = 1..m` and `j = 1..n`, copy `dp[i-1][j-1]` on match or `1 + min(top, left, diag)` on mismatch." },
          { bn: "`dp[m][n]` রিটার্ন করুন।", en: "Return `dp[m][n]`." },
        ],
        timeComplexity: "O(m * n)",
        spaceComplexity: "O(m * n)",
        timeExplain: {
          bn: "টেবিলের প্রতিটি ঘর ধ্রুবক সময়ে একবার করে পূরণ হয়।",
          en: "Fills every cell of the `(m + 1) x (n + 1)` grid in `O(1)` time.",
        },
        spaceExplain: {
          bn: "সম্পূর্ণ `(m + 1) x (n + 1)` টেবিল সংরক্ষিত থাকে।",
          en: "Stores the full `(m + 1) x (n + 1)` table.",
        },
        pros: {
          bn: "কোনো কল-স্ট্যাক ঝুঁকি নেই এবং চাইলে ব্যাকট্র্যাক করে প্রকৃত এডিট স্ক্রিপ্ট (diff) তৈরি করা যায়।",
          en: "No recursion risk and supports backtracking to reconstruct exact edit scripts (diffs).",
        },
        cons: {
          bn: "শুধু সংখ্যা চাইলে পুরো 2D টেবিল রাখা মেমরির অপচয়।",
          en: "Allocates `O(m * n)` memory when only the scalar distance is needed.",
        },
        code: {
          js: `function minEditDistance(source, target) {
  const m = source.length;
  const n = target.length;
  const dp = Array.from({ length: m + 1 }, () => new Int32Array(n + 1));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (source[i - 1] === target[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
  }
  return dp[m][n];
}`,
          csharp: `public int MinEditDistance(string source, string target) {
    int m = source.Length, n = target.Length;
    var dp = new int[m + 1, n + 1];
    for (int i = 0; i <= m; i++) dp[i, 0] = i;
    for (int j = 0; j <= n; j++) dp[0, j] = j;
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (source[i - 1] == target[j - 1]) {
                dp[i, j] = dp[i - 1, j - 1];
            } else {
                dp[i, j] = 1 + Math.Min(dp[i - 1, j], Math.Min(dp[i, j - 1], dp[i - 1, j - 1]));
            }
        }
    }
    return dp[m, n];
}`,
          c: `#include <stdlib.h>
#include <string.h>

static int min3(int a, int b, int c) {
    int m = a < b ? a : b;
    return m < c ? m : c;
}

int minEditDistance(const char *source, const char *target) {
    int m = (int)strlen(source);
    int n = (int)strlen(target);
    int cols = n + 1;
    int *dp = malloc((size_t)((m + 1) * cols) * sizeof(int));
    if (!dp) return 0;
    for (int i = 0; i <= m; i++) dp[i * cols] = i;
    for (int j = 0; j <= n; j++) dp[j] = j;
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            int diag = dp[(i - 1) * cols + (j - 1)];
            if (source[i - 1] == target[j - 1]) {
                dp[i * cols + j] = diag;
            } else {
                int up = dp[(i - 1) * cols + j];
                int left = dp[i * cols + (j - 1)];
                dp[i * cols + j] = 1 + min3(up, left, diag);
            }
        }
    }
    int ans = dp[m * cols + n];
    free(dp);
    return ans;
}`,
          rust: `pub fn min_edit_distance(source: &str, target: &str) -> i32 {
    let s = source.as_bytes();
    let t = target.as_bytes();
    let (m, n) = (s.len(), t.len());
    let mut dp = vec![vec![0i32; n + 1]; m + 1];
    for i in 0..=m { dp[i][0] = i as i32; }
    for j in 0..=n { dp[0][j] = j as i32; }
    for i in 1..=m {
        for j in 1..=n {
            if s[i - 1] == t[j - 1] {
                dp[i][j] = dp[i - 1][j - 1];
            } else {
                dp[i][j] = 1 + dp[i - 1][j].min(dp[i][j - 1]).min(dp[i - 1][j - 1]);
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
          bn: "রোলিং ১ডি DP (`O(min(m, n))` স্পেস)",
          en: "Rolling 1D DP (O(min(m, n)) Space)",
        },
        badge: "Optimal",
        intuition: {
          bn: "এডিট দূরত্ব সিমেট্রিক হওয়ায় ছোট স্ট্রিংকে কলামে রেখে কেবল একটি `dp[0..min(m, n)]` অ্যারে ও একটি `prevDiag` ভ্যারিয়েবল দিয়ে পুরো টেবিল ইন-প্লেস রোল করি।",
          en: "Use symmetry to put the shorter string along columns, rolling a single `dp[0..min(m, n)]` array in-place with one `prevDiag` scalar.",
        },
        steps: [
          { bn: "`source.length < target.length` হলে দুটি স্ট্রিং অদলবদল করুন যাতে `n = target.length <= m` হয়।", en: "Swap `source` and `target` if `source.length < target.length` so `n <= m`." },
          { bn: "`dp[j] = j` (`0..n`) দিয়ে শুরু করুন। প্রতিটি সারিতে `prevDiag = dp[0]` সংরক্ষণ করে `dp[0] = i` সেট করুন।", en: "Initialize `dp[j] = j`. On row `i`, save `prevDiag = dp[0]` and update `dp[0] = i`." },
          { bn: "প্রতিটি `j = 1..n`-এ পুরোনো `saved = dp[j]` রেখে নতুন `dp[j]` হিসাব করুন এবং `prevDiag = saved` করুন। শেষে `dp[n]` রিটার্ন করুন।", en: "For `j = 1..n`, save `saved = dp[j]`, update `dp[j]` using `prevDiag`, `dp[j]` (top), `dp[j-1]` (left), then set `prevDiag = saved`." },
        ],
        timeComplexity: "O(m * n)",
        spaceComplexity: "O(min(m, n))",
        timeExplain: {
          bn: "মোট `m * n` টি ধাপ, কিন্তু L1 ক্যাশে পুরো `dp` সারি ফিট করে বলে বাস্তবে আরও দ্রুত।",
          en: "Same `O(m * n)` operations, with much better CPU cache locality.",
        },
        spaceExplain: {
          bn: "ছোট স্ট্রিংয়ের দৈর্ঘ্য `min(m, n) + 1` আকারের একটি মাত্র ১ডি অ্যারে।",
          en: "Single 1D array of size `min(m, n) + 1`.",
        },
        pros: {
          bn: "ন্যূনতম মেমরি, ক্যাশ-ফ্রেন্ডলি এবং ইন্টারভিউয়ের গোল্ড স্ট্যান্ডার্ড।",
          en: "Minimal memory footprint, cache-friendly, and interview gold standard.",
        },
        cons: {
          bn: "সরাসরি ব্যাকট্র্যাক করে অপারেশনের তালিকা বের করা যায় না (তার জন্য Hirschberg বা ২ডি টেবিল লাগে)।",
          en: "Does not retain full matrix for direct diff reconstruction without Hirschberg's algorithm.",
        },
        code: {
          js: `function minEditDistance(source, target) {
  let a = source;
  let b = target;
  if (a.length < b.length) {
    a = target;
    b = source;
  }
  const m = a.length;
  const n = b.length;
  const dp = new Int32Array(n + 1);
  for (let j = 0; j <= n; j++) dp[j] = j;
  for (let i = 1; i <= m; i++) {
    let prevDiag = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const saved = dp[j];
      if (a[i - 1] === b[j - 1]) {
        dp[j] = prevDiag;
      } else {
        dp[j] = 1 + Math.min(dp[j], dp[j - 1], prevDiag);
      }
      prevDiag = saved;
    }
  }
  return dp[n];
}`,
          csharp: `public int MinEditDistance(string source, string target) {
    string a = source, b = target;
    if (a.Length < b.Length) {
        a = target;
        b = source;
    }
    int m = a.Length, n = b.Length;
    var dp = new int[n + 1];
    for (int j = 0; j <= n; j++) dp[j] = j;
    for (int i = 1; i <= m; i++) {
        int prevDiag = dp[0];
        dp[0] = i;
        for (int j = 1; j <= n; j++) {
            int saved = dp[j];
            if (a[i - 1] == b[j - 1]) {
                dp[j] = prevDiag;
            } else {
                dp[j] = 1 + Math.Min(dp[j], Math.Min(dp[j - 1], prevDiag));
            }
            prevDiag = saved;
        }
    }
    return dp[n];
}`,
          c: `#include <stdlib.h>
#include <string.h>

static int min3(int a, int b, int c) {
    int m = a < b ? a : b;
    return m < c ? m : c;
}

int minEditDistance(const char *source, const char *target) {
    const char *a = source;
    const char *b = target;
    int m = (int)strlen(a);
    int n = (int)strlen(b);
    if (m < n) {
        const char *tmp = a; a = b; b = tmp;
        int ti = m; m = n; n = ti;
    }
    int *dp = malloc((size_t)(n + 1) * sizeof(int));
    if (!dp) return 0;
    for (int j = 0; j <= n; j++) dp[j] = j;
    for (int i = 1; i <= m; i++) {
        int prevDiag = dp[0];
        dp[0] = i;
        for (int j = 1; j <= n; j++) {
            int saved = dp[j];
            if (a[i - 1] == b[j - 1]) {
                dp[j] = prevDiag;
            } else {
                dp[j] = 1 + min3(dp[j], dp[j - 1], prevDiag);
            }
            prevDiag = saved;
        }
    }
    int ans = dp[n];
    free(dp);
    return ans;
}`,
          rust: `pub fn min_edit_distance(source: &str, target: &str) -> i32 {
    let (a, b) = if source.len() >= target.len() {
        (source.as_bytes(), target.as_bytes())
    } else {
        (target.as_bytes(), source.as_bytes())
    };
    let n = b.len();
    let mut dp: Vec<i32> = (0..=n as i32).collect();
    for (i, &ca) in a.iter().enumerate() {
        let mut prev_diag = dp[0];
        dp[0] = (i + 1) as i32;
        for j in 1..=n {
            let saved = dp[j];
            if ca == b[j - 1] {
                dp[j] = prev_diag;
            } else {
                dp[j] = 1 + dp[j].min(dp[j - 1]).min(prev_diag);
            }
            prev_diag = saved;
        }
    }
    dp[n]
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "রোলিং ১ডি DP (`O(m * n)` সময়, `O(min(m, n))` স্পেস) দূরত্ব হিসাবের সর্বোত্তম সমাধান; ডিফ-স্ক্রিপ্ট পুনর্গঠন লাগলে ২ডি টেবিল ব্যবহার করুন।",
        en: "Rolling 1D DP (`O(m * n)` time, `O(min(m, n))` space) is optimal for the distance value; keep the 2D table only if you need the full edit script.",
      },
      rows: [
        {
          label: "Memoized Recursion",
          time: "O(m * n)",
          space: "O(m * n)",
          bestWhen: { bn: "রিকারেন্স প্রথমবার শেখা", en: "Learning the recurrence" },
          verdict: { bn: "স্ট্যাক ওভারহেড", en: "Stack overhead" },
        },
        {
          label: "2D DP Table",
          time: "O(m * n)",
          space: "O(m * n)",
          bestWhen: { bn: "প্রকৃত এডিট তালিকা পুনর্গঠন", en: "Reconstructing actual edits" },
          verdict: { bn: "ভালো", en: "Good" },
        },
        {
          label: "Rolling 1D DP",
          time: "O(m * n)",
          space: "O(min(m, n))",
          bestWhen: { bn: "শুধু সর্বনিম্ন দূরত্ব দরকার", en: "Minimum edit count only" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "১ডি রোলিং DP-তে নতুন সারি শুরুর আগে `prevDiag = dp[0]` সংরক্ষণ না করে সরাসরি `dp[0] = i` লিখে ফেললে প্রথম কলামের ডায়াগোনাল মান নষ্ট হয়ে যায়।",
        en: "Overwriting `dp[0] = i` before saving `prevDiag = dp[0]` corrupts the diagonal value for column `1`.",
      },
      {
        bn: "অক্ষর মিলে গেলে (`a[i - 1] === b[j - 1]`) `+ 1` যোগ করা যাবে না — শূন্য খরচে ডায়াগোনাল মান `dp[i - 1][j - 1]` নিতে হবে।",
        en: "Matching characters cost `0` edits (`dp[i-1][j-1]`), never `1`.",
      },
      {
        bn: "একটি স্ট্রিং ফাঁকা (`\"\"`) হলে উত্তর অন্য স্ট্রিংয়ের দৈর্ঘ্য; `memo` বা টেবিল ইনডেক্সিংয়ে `m === 0` বা `n === 0` নিরাপদে হ্যান্ডেল করুন।",
        en: "Handle empty inputs (`\"\"`) cleanly so `0 x n` allocation or out-of-bounds access never occurs.",
      },
    ],
    entryFn: "minEditDistance",
    starterCode: {
      js: `function minEditDistance(source, target) {
  // Return minimum insert/delete/replace operations to convert source to target
  return 0;
}`,
      csharp: `public class Solution {
    public int MinEditDistance(string source, string target) {
        return 0;
    }
}`,
      c: `int minEditDistance(const char *source, const char *target) {
    return 0;
}`,
      rust: `pub fn min_edit_distance(source: &str, target: &str) -> i32 {
    0
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: 'source="kitten", target="sitting"',
        argsJson: '["kitten", "sitting"]',
        expectedJson: "3",
      },
      {
        id: "t2",
        inputDisplay: 'source="intention", target="execution"',
        argsJson: '["intention", "execution"]',
        expectedJson: "5",
      },
      {
        id: "t3",
        inputDisplay: 'source="", target="abc"',
        argsJson: '["", "abc"]',
        expectedJson: "3",
        explanation: { bn: "ফাঁকা সোর্স স্ট্রিংয়ে ৩টি ইনসার্ট লাগে।", en: "Empty source requires 3 insertions." },
      },
      {
        id: "t4",
        inputDisplay: 'source="same", target="same"',
        argsJson: '["same", "same"]',
        expectedJson: "0",
        explanation: { bn: "হুবহু সমান স্ট্রিংয়ে ০ এডিট।", en: "Identical strings require 0 edits." },
      },
      {
        id: "t5",
        inputDisplay: 'source="ab", target="bcdef"',
        argsJson: '["ab", "bcdef"]',
        expectedJson: "5",
        explanation: { bn: "অসম দৈর্ঘ্য (m < n) রোলিং সোয়াপ যাচাই করে।", en: "Asymmetric length (m < n) tests rolling swap." },
      },
    ],
    relatedLessonSlug: "problem-solving-big-o",
  },
  {
    slug: "partition-distinct-spans",
    number: 69,
    patternId: "greedy",
    difficulty: "Medium",
    rating: 1400,
    title: {
      bn: "স্বতন্ত্র অক্ষরের সর্বোচ্চ খণ্ড",
      en: "Partition Into Distinct Spans",
    },
    summary: {
      bn: "ছোট হাতের ইংরেজি অক্ষরের স্ট্রিং `s`-কে সর্বোচ্চ কতগুলো ধারাবাহিক অংশে ভাগ করা যায় যেন প্রতিটি অক্ষর সর্বোচ্চ একটি অংশেই থাকে, এবং প্রতিটি অংশের দৈর্ঘ্য রিটার্ন করুন।",
      en: "Partition a lowercase string `s` into as many contiguous parts as possible so that each letter appears in at most one part, returning the list of part lengths.",
    },
    statement: [
      {
        bn: "ছোট হাতের ইংরেজি অক্ষরে গঠিত একটি স্ট্রিং `s` দেওয়া আছে। আপনাকে `s`-কে এমনভাবে ধারাবাহিক অংশে (contiguous partitions) ভাগ করতে হবে যেন কোনো একটি অক্ষর একাধিক অংশে না থাকে।",
        en: "Given a string `s` of lowercase English letters, split `s` into contiguous parts such that no letter appears in more than one part.",
      },
      {
        bn: "এই শর্ত মেনে যত বেশি সম্ভব অংশ তৈরি করুন এবং বাম থেকে ডানে প্রতিটি অংশের দৈর্ঘ্যের অ্যারে রিটার্ন করুন। ফাঁকা স্ট্রিং হলে `[]` রিটার্ন করুন।",
        en: "Maximize the number of parts and return an array containing the length of each part in order. Return `[]` if `s` is empty.",
      },
    ],
    examples: [
      {
        input: 's = "abaccbdeffed"',
        output: "[6,6]",
        explanation: {
          bn: "`\"abaccb\"` (দৈর্ঘ্য ৬) এবং `\"deffed\"` (দৈর্ঘ্য ৬) — কোনো অক্ষর দুই অংশে পুনরাবৃত্ত হয়নি।",
          en: "Splits cleanly into `\"abaccb\"` (6) and `\"deffed\"` (6) with no shared letters.",
        },
      },
      {
        input: 's = "ababcbacadefegdehijhklij"',
        output: "[9,7,8]",
        explanation: {
          bn: "`\"ababcbaca\"` (৯), `\"defegde\"` (৭), এবং `\"hijhklij\"` (৮) — এর চেয়ে বেশি বৈধ ভাগে কাটা সম্ভব নয়।",
          en: "Partitioning into `\"ababcbaca\"` (9), `\"defegde\"` (7), and `\"hijhklij\"` (8) maximizes the part count.",
        },
      },
    ],
    constraints: [
      "0 <= s.length <= 10^5",
      "s consists only of lowercase English letters 'a' to 'z'",
    ],
    hints: [
      {
        bn: "কোনো অংশে যদি অক্ষর `c` থাকে, তবে ওই অংশকে অন্তত `lastIndex[c]` পর্যন্ত প্রসারিত হতেই হবে।",
        en: "If a part contains letter `c`, that part must extend at least through `lastIndex[c]`.",
      },
      {
        bn: "প্রতিটি অক্ষরের `[firstIndex, lastIndex]` স্প্যানকে ইন্টারভাল ভাবলে সমস্যাটি ওভারল্যাপিং ইন্টারভাল মার্জ করার সমতুল্য।",
        en: "Treating each letter's `[first, last]` span as an interval reduces the problem to merging overlapping intervals.",
      },
      {
        bn: "সর্টিং ছাড়াই মাত্র ২৬ সাইজের `last` অ্যারে নিয়ে এক পাসে `end = max(end, last[s[i]])` আপডেট করুন; `i === end` হলেই একটি অংশ শেষ!",
        en: "Skip sorting completely: store the last index of all 26 letters and cut a part whenever the scan index `i` catches up to `end`.",
      },
    ],
    breakdown: [
      {
        bn: "মূল বাধ্যবাধকতা: কোনো অক্ষর প্রথমবার `first[c]` এবং শেষবার `last[c]`-এ এলে `[first[c], last[c]]` পুরোটা একই অংশে থাকতেই হবে।",
        en: "Core constraint: every occurrence of letter `c` from `first[c]` to `last[c]` must stay inside the same partition.",
      },
      {
        bn: "ইন্টারভাল পদ্ধতি: ২৬টির মধ্যে উপস্থিত অক্ষরগুলোর `[first, last]` ইন্টারভাল সাজিয়ে ওভারল্যাপগুলো মার্জ করলে ঠিক প্রতিটি অংশের `[start, end]` পাওয়া যায়।",
        en: "Interval view: collecting each present letter's `[first, last]`, sorting by start, and merging overlaps yields every exact partition span.",
      },
      {
        bn: "গ্রিডি শর্টকাট: বাম থেকে ডানে হাঁটার সময় আমরা অটোমেটিক্যালি `first[c]` ক্রমেই অক্ষরগুলো পাই! তাই সর্ট না করেই শুধু `last[c]` রেখে বর্তমান অংশের ডান প্রান্ত `end` বাড়াতে থাকুন।",
        en: "Greedy shortcut: scanning left-to-right already visits intervals in increasing start order! Tracking only `last[c]` lets us expand `end` greedily.",
      },
      {
        bn: "যখন `i === end`, তখন বর্তমান অংশের ভেতরের সব অক্ষরের শেষ অবস্থান `i` বা তার আগেই শেষ হয়ে গেছে — তাই এখানেই কেটে ফেলা সর্বদা গ্রিডিভাবে সর্বোত্তম।",
        en: "The first moment `i == end`, no letter inside `[start..i]` ever reappears later, so cutting immediately is always greedily optimal.",
      },
    ],
    approaches: [
      {
        id: "better-merge-intervals",
        label: {
          bn: "ইন্টারভাল মার্জ পদ্ধতি",
          en: "Merge Character Intervals",
        },
        badge: "Better",
        intuition: {
          bn: "প্রতিটি অনন্য অক্ষরের `[first, last]` রেঞ্জ বের করে শুরু-ইনডেক্স অনুযায়ী সাজিয়ে ওভারল্যাপিং ইন্টারভালগুলো মার্জ করি।",
          en: "Compute each distinct character's `[first, last]` span, sort spans by start index, and merge overlapping intervals.",
        },
        steps: [
          { bn: "সব ২৬ অক্ষরের জন্য `first` ও `last` অবস্থান নির্ণয় করুন।", en: "Scan `s` once to record `[first, last]` for every appearing character." },
          { bn: "উপস্থিত `k <= 26` টি ইন্টারভাল `start` অনুযায়ী সাজান।", en: "Sort the `k <= 26` character intervals by their start index." },
          { bn: "ওভারল্যাপিং ইন্টারভাল মার্জ করে প্রতিটি মার্জড অংশের `end - start + 1` রিটার্ন করুন।", en: "Merge overlapping intervals and output `end - start + 1` for each." },
        ],
        timeComplexity: "O(n + k log k)",
        spaceComplexity: "O(k)",
        timeExplain: {
          bn: "`n` দৈর্ঘ্যের স্ট্রিং স্ক্যান এবং সর্বোচ্চ `k = 26` টি ইন্টারভাল সর্ট করা।",
          en: "One linear scan of length `n` plus sorting at most `k = 26` intervals.",
        },
        spaceExplain: {
          bn: "সর্বোচ্চ ২৬টি অক্ষরের স্প্যান রাখার জন্য ধ্রুবক `O(k)` স্পেস।",
          en: "Stores at most `k = 26` character spans (plus output array).",
        },
        pros: {
          bn: "বর্ণমালা বড় (যেমন Unicode) হলেও একই ইন্টারভাল ধারণা সরাসরি কাজ করে।",
          en: "Generalizes cleanly via hash maps to arbitrary Unicode alphabets.",
        },
        cons: {
          bn: "সর্টিং এবং মধ্যবর্তী ইন্টারভাল তালিকা বানানোর অতিরিক্ত কোড লাগে।",
          en: "Requires an intermediate interval list and a sort step.",
        },
        code: {
          js: `function partitionDistinctSpans(s) {
  if (s.length === 0) return [];
  const first = new Int32Array(26).fill(-1);
  const last = new Int32Array(26).fill(-1);
  for (let i = 0; i < s.length; i++) {
    const idx = s.charCodeAt(i) - 97;
    if (first[idx] === -1) first[idx] = i;
    last[idx] = i;
  }
  const intervals = [];
  for (let c = 0; c < 26; c++) {
    if (first[c] !== -1) intervals.push([first[c], last[c]]);
  }
  intervals.sort((a, b) => a[0] - b[0]);
  const result = [];
  let curStart = intervals[0][0];
  let curEnd = intervals[0][1];
  for (let i = 1; i < intervals.length; i++) {
    const [st, en] = intervals[i];
    if (st <= curEnd) {
      if (en > curEnd) curEnd = en;
    } else {
      result.push(curEnd - curStart + 1);
      curStart = st;
      curEnd = en;
    }
  }
  result.push(curEnd - curStart + 1);
  return result;
}`,
          csharp: `public IList<int> PartitionDistinctSpans(string s) {
    var result = new List<int>();
    if (s.Length == 0) return result;
    var first = new int[26];
    var last = new int[26];
    Array.Fill(first, -1);
    for (int i = 0; i < s.Length; i++) {
        int idx = s[i] - 'a';
        if (first[idx] == -1) first[idx] = i;
        last[idx] = i;
    }
    var intervals = new List<(int start, int end)>();
    for (int c = 0; c < 26; c++) {
        if (first[c] != -1) intervals.Add((first[c], last[c]));
    }
    intervals.Sort((a, b) => a.start.CompareTo(b.start));
    int curStart = intervals[0].start, curEnd = intervals[0].end;
    for (int i = 1; i < intervals.Count; i++) {
        if (intervals[i].start <= curEnd) {
            if (intervals[i].end > curEnd) curEnd = intervals[i].end;
        } else {
            result.Add(curEnd - curStart + 1);
            curStart = intervals[i].start;
            curEnd = intervals[i].end;
        }
    }
    result.Add(curEnd - curStart + 1);
    return result;
}`,
          c: `#include <stdlib.h>
#include <string.h>

typedef struct { int start; int end; } Span;

static int cmpSpan(const void *a, const void *b) {
    return ((const Span *)a)->start - ((const Span *)b)->start;
}

int *partitionDistinctSpans(const char *s, int *outLen) {
    int n = (int)strlen(s);
    if (n == 0) { *outLen = 0; return NULL; }
    int first[26], last[26];
    for (int c = 0; c < 26; c++) { first[c] = -1; last[c] = -1; }
    for (int i = 0; i < n; i++) {
        int idx = s[i] - 'a';
        if (first[idx] == -1) first[idx] = i;
        last[idx] = i;
    }
    Span spans[26];
    int k = 0;
    for (int c = 0; c < 26; c++) {
        if (first[c] != -1) {
            spans[k].start = first[c];
            spans[k].end = last[c];
            k++;
        }
    }
    qsort(spans, (size_t)k, sizeof(Span), cmpSpan);
    int *res = malloc((size_t)k * sizeof(int));
    int count = 0;
    int curStart = spans[0].start, curEnd = spans[0].end;
    for (int i = 1; i < k; i++) {
        if (spans[i].start <= curEnd) {
            if (spans[i].end > curEnd) curEnd = spans[i].end;
        } else {
            res[count++] = curEnd - curStart + 1;
            curStart = spans[i].start;
            curEnd = spans[i].end;
        }
    }
    res[count++] = curEnd - curStart + 1;
    *outLen = count;
    return res;
}`,
          rust: `pub fn partition_distinct_spans(s: &str) -> Vec<i32> {
    if s.is_empty() { return Vec::new(); }
    let mut first = [-1i32; 26];
    let mut last = [-1i32; 26];
    for (i, b) in s.bytes().enumerate() {
        let idx = (b - b'a') as usize;
        if first[idx] == -1 { first[idx] = i as i32; }
        last[idx] = i as i32;
    }
    let mut spans: Vec<(i32, i32)> = (0..26)
        .filter(|&c| first[c] != -1)
        .map(|c| (first[c], last[c]))
        .collect();
    spans.sort_unstable_by_key(|x| x.0);
    let mut res = Vec::new();
    let (mut cur_start, mut cur_end) = spans[0];
    for &(st, en) in &spans[1..] {
        if st <= cur_end {
            cur_end = cur_end.max(en);
        } else {
            res.push(cur_end - cur_start + 1);
            cur_start = st;
            cur_end = en;
        }
    }
    res.push(cur_end - cur_start + 1);
    res
}`,
        },
      },
      {
        id: "optimal-last-occurrence",
        label: {
          bn: "শেষ-অবস্থান গ্রিডি (Last-Occurrence)",
          en: "Last-Occurrence Greedy",
        },
        badge: "Optimal",
        intuition: {
          bn: "প্রথম পাসে প্রতিটি অক্ষরের শেষ ইনডেক্স সংরক্ষণ করি। দ্বিতীয় পাসে বর্তমান অংশের ডান সীমানা `end` বাড়াতে থাকি; `i === end` হলেই একটি অংশ সম্পূর্ণ হয়।",
          en: "Record every character's last index in pass 1. In pass 2, push `end = max(end, last[s[i]])` and emit a partition whenever `i == end`.",
        },
        steps: [
          { bn: "২৬ সাইজের `last` অ্যারেতে প্রতিটি `s[i]` এর শেষ ইনডেক্স সংরক্ষণ করুন।", en: "Fill a 26-element `last` array with the rightmost index of each character." },
          { bn: "`start = 0, end = 0` নিয়ে `i = 0..n-1` লুপ চালান এবং `end = max(end, last[s[i]])` আপডেট করুন।", en: "Scan `i = 0..n-1`, updating `end = max(end, last[s[i]])`." },
          { bn: "`i === end` হলে `end - start + 1` ফলাফলে যোগ করুন এবং `start = i + 1` সেট করুন।", en: "Whenever `i == end`, push `end - start + 1` to the result and set `start = i + 1`." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "স্ট্রিংয়ের ওপর ঠিক দুটি সরলরৈখিক পাস; কোনো সর্টিং নেই।",
          en: "Two tight linear passes over `s` with zero sorting.",
        },
        spaceExplain: {
          bn: "ফিক্সড ২৬-সাইজের `last` অ্যারে — ইনপুটের দৈর্ঘ্যের ওপর নির্ভরশীল নয় (আউটপুট বাদে)।",
          en: "Fixed 26-slot `last` array independent of `n` (excluding output).",
        },
        pros: {
          bn: "অতি সংক্ষিপ্ত কোড, সর্বোচ্চ গতি ও ধ্রুবক অতিরিক্ত স্পেস।",
          en: "Concise, blazing fast, and constant auxiliary space.",
        },
        cons: {
          bn: "২৬ অক্ষরের বাইরে বড় বর্ণমালা হলে ফিক্সড অ্যারের বদলে হ্যাশম্যাপ ব্যবহার করতে হবে।",
          en: "Requires a hash map instead of a 26-slot array if inputs contain arbitrary Unicode.",
        },
        code: {
          js: `function partitionDistinctSpans(s) {
  const last = new Int32Array(26);
  for (let i = 0; i < s.length; i++) {
    last[s.charCodeAt(i) - 97] = i;
  }
  const result = [];
  let start = 0;
  let end = 0;
  for (let i = 0; i < s.length; i++) {
    const reach = last[s.charCodeAt(i) - 97];
    if (reach > end) end = reach;
    if (i === end) {
      result.push(end - start + 1);
      start = i + 1;
    }
  }
  return result;
}`,
          csharp: `public IList<int> PartitionDistinctSpans(string s) {
    var last = new int[26];
    for (int i = 0; i < s.Length; i++) {
        last[s[i] - 'a'] = i;
    }
    var result = new List<int>();
    int start = 0, end = 0;
    for (int i = 0; i < s.Length; i++) {
        int reach = last[s[i] - 'a'];
        if (reach > end) end = reach;
        if (i == end) {
            result.Add(end - start + 1);
            start = i + 1;
        }
    }
    return result;
}`,
          c: `#include <stdlib.h>
#include <string.h>

int *partitionDistinctSpans(const char *s, int *outLen) {
    int n = (int)strlen(s);
    if (n == 0) { *outLen = 0; return NULL; }
    int last[26] = {0};
    for (int i = 0; i < n; i++) {
        last[s[i] - 'a'] = i;
    }
    int *res = malloc(26 * sizeof(int));
    int count = 0;
    int start = 0, end = 0;
    for (int i = 0; i < n; i++) {
        int reach = last[s[i] - 'a'];
        if (reach > end) end = reach;
        if (i == end) {
            res[count++] = end - start + 1;
            start = i + 1;
        }
    }
    *outLen = count;
    return res;
}`,
          rust: `pub fn partition_distinct_spans(s: &str) -> Vec<i32> {
    let bytes = s.as_bytes();
    let mut last = [0usize; 26];
    for (i, &b) in bytes.iter().enumerate() {
        last[(b - b'a') as usize] = i;
    }
    let mut result = Vec::new();
    let (mut start, mut end) = (0usize, 0usize);
    for (i, &b) in bytes.iter().enumerate() {
        let reach = last[(b - b'a') as usize];
        if reach > end { end = reach; }
        if i == end {
            result.push((end - start + 1) as i32);
            start = i + 1;
        }
    }
    result
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "শেষ-অবস্থান গ্রিডি (`O(n)` / `O(1)`) কোনো সর্টিং ছাড়াই দুই পাসে সবচেয়ে পরিষ্কার ও দ্রুত সমাধান দেয়।",
        en: "Last-Occurrence Greedy delivers `O(n)` time and `O(1)` auxiliary space in two simple passes without sorting.",
      },
      rows: [
        {
          label: "Merge Intervals",
          time: "O(n + k log k)",
          space: "O(k)",
          bestWhen: { bn: "ইন্টারভাল মানসিক মডেল বোঝা", en: "Visualizing spans as intervals" },
          verdict: { bn: "ভালো", en: "Good" },
        },
        {
          label: "Last-Occurrence Greedy",
          time: "O(n)",
          space: "O(1)",
          bestWhen: { bn: "ইন্টারভিউ ও প্রোডাকশন ব্যবহার", en: "Interviews and production" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "অংশ শেষ হওয়ার পর `start = i + 1` রিসেট করতে ভুলে গেলে পরের অংশগুলোর দৈর্ঘ্য ক্রমযোজিত (cumulative) হয়ে ভুল উত্তর দেবে।",
        en: "Forgetting to update `start = i + 1` after closing a partition produces cumulative lengths instead of individual part sizes.",
      },
      {
        bn: "নতুন অংশে ঢুকেই `end` কে `0`-এ রিসেট করার দরকার নেই (কারণ `last[s[i]] >= i`), তবে `reach > end` চেক করে `end` আপডেট করতে ভুলবেন না।",
        en: "Always update `end = max(end, last[s[i]])` before checking `if (i === end)`, even on the first character of a new part.",
      },
    ],
    entryFn: "partitionDistinctSpans",
    starterCode: {
      js: `function partitionDistinctSpans(s) {
  // Return array of partition lengths so each letter appears in at most one part
  return [];
}`,
      csharp: `using System.Collections.Generic;

public class Solution {
    public IList<int> PartitionDistinctSpans(string s) {
        return new List<int>();
    }
}`,
      c: `int *partitionDistinctSpans(const char *s, int *outLen) {
    *outLen = 0;
    return NULL;
}`,
      rust: `pub fn partition_distinct_spans(s: &str) -> Vec<i32> {
    Vec::new()
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: '"abaccbdeffed"',
        argsJson: '["abaccbdeffed"]',
        expectedJson: "[6,6]",
      },
      {
        id: "t2",
        inputDisplay: '"eccbbbbdec"',
        argsJson: '["eccbbbbdec"]',
        expectedJson: "[10]",
        explanation: { bn: "সব অক্ষর একে অপরকে জড়িয়ে থাকায় একটিই খণ্ড।", en: "All letters overlap into one single span." },
      },
      {
        id: "t3",
        inputDisplay: '"abcdef"',
        argsJson: '["abcdef"]',
        expectedJson: "[1,1,1,1,1,1]",
        explanation: { bn: "সব অক্ষর অনন্য হলে প্রতিটি অক্ষর আলাদা খণ্ড।", en: "All unique characters yield single-character parts." },
      },
      {
        id: "t4",
        inputDisplay: '"z"',
        argsJson: '["z"]',
        expectedJson: "[1]",
        explanation: { bn: "একক অক্ষরের এজ কেস।", en: "Single-character edge case." },
      },
      {
        id: "t5",
        inputDisplay: '"ababcbacadefegdehijhklij"',
        argsJson: '["ababcbacadefegdehijhklij"]',
        expectedJson: "[9,7,8]",
      },
    ],
    relatedLessonSlug: "csharp-loops-arrays",
  },
  {
    slug: "peak-concurrent-rooms",
    number: 70,
    patternId: "intervals",
    difficulty: "Medium",
    rating: 1450,
    title: {
      bn: "সর্বোচ্চ সমকালীন রুম সংখ্যা",
      en: "Peak Concurrent Rooms",
    },
    summary: {
      bn: "অর্ধ-খোলা মিটিং ইন্টারভাল `[start, end)` এর তালিকা দেওয়া থাকলে কোনো দ্বন্দ্ব ছাড়াই সব মিটিং চালাতে সর্বনিম্ন কতগুলো রুম লাগবে তা `O(n log n)` সময়ে নির্ণয় করুন।",
      en: "Given half-open meeting intervals `[start, end)`, find the minimum number of concurrent rooms needed so no two overlapping meetings share a room in `O(n log n)` time.",
    },
    statement: [
      {
        bn: "একটি অ্যারে `intervals` দেওয়া আছে যেখানে প্রতিটি উপাদান `[start, end)` একটি মিটিংয়ের শুরুর ও শেষের সময় নির্দেশ করে (`start < end`)।",
        en: "You are given an array `intervals` where each entry `[start, end)` represents a meeting's start and end timestamp (`start < end`).",
      },
      {
        bn: "যেহেতু ইন্টারভালগুলো অর্ধ-খোলা `[start, end)`, একটি মিটিং ঠিক `t` সময়ে শেষ হলে এবং আরেকটি `t` সময়ে শুরু হলে তারা সংঘর্ষ করে না এবং একই রুম ব্যবহার করতে পারে। সব মিটিং সম্পন্ন করতে সর্বনিম্ন কতটি রুম প্রয়োজন তা রিটার্ন করুন (`[]` হলে `0`)।",
        en: "Because intervals are half-open `[start, end)`, a meeting ending at `t` and another starting at `t` do NOT conflict and can reuse the same room. Return the minimum rooms required (`0` if `intervals` is empty).",
      },
    ],
    examples: [
      {
        input: "intervals = [[0,30],[5,10],[15,20]]",
        output: "2",
        explanation: {
          bn: "`[0,30]` চলাকালীন `[5,10]` এবং পরে `[15,20]` চলে, তবে `[5,10]` ও `[15,20]` একে অপরকে ওভারল্যাপ করে না — তাই ২টি রুম যথেষ্ট।",
          en: "`[0,30]` overlaps `[5,10]` and later `[15,20]`, while `[5,10]` and `[15,20]` share a second room — `2` rooms total.",
        },
      },
      {
        input: "intervals = [[1,5],[5,10],[10,15]]",
        output: "1",
        explanation: {
          bn: "প্রথমটি `5`-এ শেষ হয় ও দ্বিতীয়টি `5`-এ শুরু হয় — অর্ধ-খোলা নিয়মে কোনো সংঘর্ষ নেই, তাই মাত্র ১টি রুম লাগে।",
          en: "Back-to-back intervals touching at `5` and `10` never conflict under half-open `[start, end)`, requiring just `1` room.",
        },
      },
    ],
    constraints: [
      "0 <= intervals.length <= 10^5",
      "0 <= start < end <= 10^9",
    ],
    hints: [
      {
        bn: "যেকোনো মুহূর্তে সর্বোচ্চ যতগুলো মিটিং একসাথে চলছে, ঠিক ততগুলো রুমই সর্বনিম্ন প্রয়োজন।",
        en: "The minimum number of rooms equals the maximum number of meetings running simultaneously at any instant.",
      },
      {
        bn: "মিন-হিপ পদ্ধতি: শুরু-সময় অনুযায়ী ইন্টারভাল সাজান এবং হিপে সক্রিয় মিটিংগুলোর শেষ-সময় (`end`) রাখুন; নতুন মিটিং শুরু হওয়ার আগে যেগুলোর `end <= start` সেগুলো মুক্ত করুন।",
        en: "Min-heap approach: sort by `start`, keep active meeting `end` times in a min-heap, and pop any room whose `end <= currentStart` before assigning.",
      },
      {
        bn: "সুইপ-লাইন শর্টকাট: সব `start` এবং সব `end` আলাদাভাবে সাজিয়ে দুই পয়েন্টারে হাঁটুন; `starts[s] < ends[e]` হলে সক্রিয় রুম `+1`, নইলে (`ends[e] <= starts[s]`) একটি রুম `-1`।",
        en: "Sweep-line shortcut: sort `starts` and `ends` separately; if `starts[s] < ends[e]`, increment active rooms, else free a room first.",
      },
    ],
    breakdown: [
      {
        bn: "সর্বোচ্চ ওভারল্যাপ সবসময় কোনো না কোনো মিটিংয়ের শুরুর মুহূর্ত `t = start` এ ঘটে — এটিই ব্রুট-ফোর্স `O(n^2)` চেকের ভিত্তি।",
        en: "Peak concurrency always occurs at some meeting's start timestamp `t`, giving an immediate `O(n^2)` overlap-counting baseline.",
      },
      {
        bn: "রুম রিইউজ মডেল (Min-Heap): মিটিংগুলো শুরুর ক্রমে এলে আমরা কেবল সবচেয়ে আগে খালি হওয়া রুমটির (`minEnd`) সাথে তুলনা করলেই জানতে পারি নতুন রুম লাগবে কি না।",
        en: "Room-reuse model (Min-Heap): processing meetings in start order, you only need the earliest-ending active room to check if a room can be reused.",
      },
      {
        bn: "সুইপ-লাইন (Chronological Events): কোন মিটিং কোন রুমে গেল তা জানার দরকার নেই — শুধু কখন একটি রুম দখল হয় (`+1`) আর কখন খালি হয় (`-1`) তা টাইমলাইনে গুনে সর্বোচ্চ মান নিলেই হয়।",
        en: "Sweep-line view: room identities do not matter — only chronological `+1` (start) and `-1` (end) deltas along the timeline.",
      },
      {
        bn: "টাই-ব্রেকিং নিয়ম: একই সময় `t`-এ একটি শেষ (`end === t`) এবং আরেকটি শুরু (`start === t`) হলে শেষ ইভেন্টটি আগে প্রসেস করতে হবে (`starts[s] < ends[e]` কঠোর অসমতা)।",
        en: "Tie-breaking rule: when an end and a start happen at the exact same `t`, process the end first using strict `starts[s] < ends[e]`.",
      },
    ],
    approaches: [
      {
        id: "brute-overlap-scan",
        label: {
          bn: "প্রতিটি শুরু-সময়ে ওভারল্যাপ গণনা",
          en: "Check Overlap at Every Start",
        },
        badge: "Brute Force",
        intuition: {
          bn: "প্রতিটি মিটিংয়ের শুরুর সময় `t = intervals[i][0]` নিয়ে পুরো অ্যারে ঘুরে গুনি ঠিক কতগুলো মিটিং `t` মুহূর্তে চলছে (`s <= t < e`)।",
          en: "For every meeting's start time `t`, scan all intervals to count how many cover `t` (`s <= t && t < e`).",
        },
        steps: [
          { bn: "`peak = 0` সেট করুন।", en: "Initialize `peak = 0`." },
          { bn: "প্রতিটি `i`-এর জন্য `t = intervals[i][0]` নিন এবং সব `j` ঘুরে `intervals[j][0] <= t && t < intervals[j][1]` গুনুন।", en: "For each `i`, set `t = intervals[i][0]` and count all `j` with `start_j <= t < end_j`." },
          { bn: "সর্বোচ্চ গণনাটি `peak` হিসেবে রিটার্ন করুন।", en: "Track and return the maximum count `peak`." },
        ],
        timeComplexity: "O(n^2)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "প্রতিটি শুরু-সময়ের জন্য পুরো অ্যারে স্ক্যান করতে `n * n` তুলনা লাগে।",
          en: "Nested loops compare all `n^2` pairs of intervals.",
        },
        spaceExplain: {
          bn: "কোনো অতিরিক্ত অ্যারে বা হিপ লাগে না।",
          en: "Constant extra space — no sorting or auxiliary buffers.",
        },
        pros: {
          bn: "ইনপুট মিউটেট করে না, `O(1)` স্পেস এবং লজিক অত্যন্ত সহজ।",
          en: "Zero extra memory and does not mutate the input.",
        },
        cons: {
          bn: "বড় ইনপুটে (`n = 10^5`) `O(n^2)` সময় অত্যন্ত ধীর।",
          en: "Quadratic runtime times out on large schedules.",
        },
        code: {
          js: `function peakConcurrentRooms(intervals) {
  let peak = 0;
  for (let i = 0; i < intervals.length; i++) {
    const t = intervals[i][0];
    let active = 0;
    for (let j = 0; j < intervals.length; j++) {
      if (intervals[j][0] <= t && t < intervals[j][1]) {
        active++;
      }
    }
    if (active > peak) peak = active;
  }
  return peak;
}`,
          csharp: `public int PeakConcurrentRooms(int[][] intervals) {
    int peak = 0;
    for (int i = 0; i < intervals.Length; i++) {
        int t = intervals[i][0];
        int active = 0;
        for (int j = 0; j < intervals.Length; j++) {
            if (intervals[j][0] <= t && t < intervals[j][1]) {
                active++;
            }
        }
        if (active > peak) peak = active;
    }
    return peak;
}`,
          c: `int peakConcurrentRooms(const int (*intervals)[2], int n) {
    int peak = 0;
    for (int i = 0; i < n; i++) {
        int t = intervals[i][0];
        int active = 0;
        for (int j = 0; j < n; j++) {
            if (intervals[j][0] <= t && t < intervals[j][1]) {
                active++;
            }
        }
        if (active > peak) peak = active;
    }
    return peak;
}`,
          rust: `pub fn peak_concurrent_rooms(intervals: &[[i32; 2]]) -> i32 {
    let mut peak = 0;
    for iv in intervals {
        let t = iv[0];
        let mut active = 0;
        for other in intervals {
            if other[0] <= t && t < other[1] {
                active += 1;
            }
        }
        if active > peak { peak = active; }
    }
    peak
}`,
        },
      },
      {
        id: "better-min-heap",
        label: {
          bn: "সর্টিং + মিন-হিপ (Priority Queue)",
          en: "Sort + Min-Heap Priority Queue",
        },
        badge: "Better",
        intuition: {
          bn: "মিটিংগুলো `start` অনুযায়ী সাজিয়ে একটি মিন-হিপে চলমান মিটিংগুলোর `end` রাখি। নতুন মিটিং এলে যেগুলোর `end <= start` সেগুলো হিপ থেকে বাদ দিয়ে নতুন `end` পুশ করি।",
          en: "Sort meetings by start time and store active end times in a min-heap, popping all finished meetings (`end <= start`) before pushing each new end time.",
        },
        steps: [
          { bn: "ইন্টারভালগুলোর কপি নিয়ে `start` অনুযায়ী ঊর্ধ্বক্রমে সাজান।", en: "Sort a copy of `intervals` by start time ascending." },
          { bn: "প্রতিটি `[start, end)` এর জন্য হিপের শীর্ষ `minEnd <= start` হওয়া পর্যন্ত পপ করুন।", en: "For each `[start, end)`, pop from the min-heap while its root `<= start`." },
          { bn: "নতুন `end` হিপে পুশ করুন এবং হিপের সর্বোচ্চ সাইজ ট্র্যাক করে রিটার্ন করুন।", en: "Push `end` into the heap and track the maximum heap size reached." },
        ],
        timeComplexity: "O(n log n)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "সর্টিং `O(n log n)` এবং প্রতিটি উপাদান হিপে একবার পুশ ও সর্বোচ্চ একবার পপ হয় (`O(n log n)`)।",
          en: "Sorting takes `O(n log n)` and each meeting is pushed/popped at most once in `O(log n)`.",
        },
        spaceExplain: {
          bn: "সব মিটিং একসাথে ওভারল্যাপ করলে হিপে `n` টি উপাদান থাকতে পারে।",
          en: "Heap stores up to `n` concurrent end times.",
        },
        pros: {
          bn: "প্রকৃত রুম নম্বর বরাদ্দ করার প্রয়োজন হলে সহজেই `(endTime, roomId)` রাখা যায়।",
          en: "Extends naturally to assigning concrete room IDs by storing `(endTime, roomId)`.",
        },
        cons: {
          bn: "JavaScript/C-তে বিল্ট-ইন হিপ না থাকায় হিপ ইমপ্লিমেন্ট করতে হয়।",
          en: "Requires writing or importing a binary heap in languages without one built in.",
        },
        code: {
          js: `function peakConcurrentRooms(intervals) {
  if (intervals.length === 0) return 0;
  const sorted = intervals.slice().sort((a, b) => a[0] - b[0]);
  const heap = [];
  const push = (val) => {
    heap.push(val);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p] <= heap[i]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length > 0) {
      heap[0] = last;
      let i = 0;
      while (true) {
        let smallest = i;
        const l = 2 * i + 1;
        const r = 2 * i + 2;
        if (l < heap.length && heap[l] < heap[smallest]) smallest = l;
        if (r < heap.length && heap[r] < heap[smallest]) smallest = r;
        if (smallest === i) break;
        [heap[i], heap[smallest]] = [heap[smallest], heap[i]];
        i = smallest;
      }
    }
    return top;
  };
  let peak = 0;
  for (const [start, end] of sorted) {
    while (heap.length > 0 && heap[0] <= start) pop();
    push(end);
    if (heap.length > peak) peak = heap.length;
  }
  return peak;
}`,
          csharp: `using System;
using System.Collections.Generic;

public int PeakConcurrentRooms(int[][] intervals) {
    if (intervals.Length == 0) return 0;
    var sorted = (int[][])intervals.Clone();
    Array.Sort(sorted, (a, b) => a[0].CompareTo(b[0]));
    var pq = new PriorityQueue<int, int>();
    int peak = 0;
    foreach (var iv in sorted) {
        while (pq.Count > 0 && pq.Peek() <= iv[0]) {
            pq.Dequeue();
        }
        pq.Enqueue(iv[1], iv[1]);
        if (pq.Count > peak) peak = pq.Count;
    }
    return peak;
}`,
          c: `#include <stdlib.h>

typedef struct { int start; int end; } Meeting;

static int cmpMeeting(const void *a, const void *b) {
    int sa = ((const Meeting *)a)->start;
    int sb = ((const Meeting *)b)->start;
    return (sa > sb) - (sa < sb);
}

static void heapPush(int *h, int *sz, int val) {
    int i = (*sz)++;
    h[i] = val;
    while (i > 0) {
        int p = (i - 1) / 2;
        if (h[p] <= h[i]) break;
        int tmp = h[p]; h[p] = h[i]; h[i] = tmp;
        i = p;
    }
}

static void heapPop(int *h, int *sz) {
    h[0] = h[--(*sz)];
    int i = 0;
    while (1) {
        int smallest = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < *sz && h[l] < h[smallest]) smallest = l;
        if (r < *sz && h[r] < h[smallest]) smallest = r;
        if (smallest == i) break;
        int tmp = h[i]; h[i] = h[smallest]; h[smallest] = tmp;
        i = smallest;
    }
}

int peakConcurrentRooms(const int (*intervals)[2], int n) {
    if (n <= 0) return 0;
    Meeting *arr = malloc((size_t)n * sizeof(Meeting));
    int *heap = malloc((size_t)n * sizeof(int));
    for (int i = 0; i < n; i++) {
        arr[i].start = intervals[i][0];
        arr[i].end = intervals[i][1];
    }
    qsort(arr, (size_t)n, sizeof(Meeting), cmpMeeting);
    int sz = 0, peak = 0;
    for (int i = 0; i < n; i++) {
        while (sz > 0 && heap[0] <= arr[i].start) heapPop(heap, &sz);
        heapPush(heap, &sz, arr[i].end);
        if (sz > peak) peak = sz;
    }
    free(arr);
    free(heap);
    return peak;
}`,
          rust: `use std::cmp::Reverse;
use std::collections::BinaryHeap;

pub fn peak_concurrent_rooms(intervals: &[[i32; 2]]) -> i32 {
    if intervals.is_empty() { return 0; }
    let mut sorted = intervals.to_vec();
    sorted.sort_unstable_by_key(|iv| iv[0]);
    let mut heap: BinaryHeap<Reverse<i32>> = BinaryHeap::new();
    let mut peak = 0usize;
    for iv in sorted {
        while let Some(&Reverse(earliest_end)) = heap.peek() {
            if earliest_end <= iv[0] {
                heap.pop();
            } else {
                break;
            }
        }
        heap.push(Reverse(iv[1]));
        if heap.len() > peak { peak = heap.len(); }
    }
    peak as i32
}`,
        },
      },
      {
        id: "optimal-sweep-line",
        label: {
          bn: "সুইপ-লাইন সাজানো ইভেন্ট (Two Pointers)",
          en: "Sweep Line Sorted Events",
        },
        badge: "Optimal",
        intuition: {
          bn: "সমস্ত `start` এবং সমস্ত `end` আলাদাভাবে সাজিয়ে দুটি পয়েন্টার নিয়ে টাইমলাইন স্ক্যান করি। কোনো মিটিং শুরু হওয়ার আগে শেষ হওয়া রুমগুলো মুক্ত করে সক্রিয় রুমের সর্বোচ্চ মান গুনি।",
          en: "Sort all `starts` and `ends` independently and sweep chronologically with two pointers, freeing ended rooms before counting new starts.",
        },
        steps: [
          { bn: "সব `start` নিয়ে একটি অ্যারে ও সব `end` নিয়ে আরেকটি অ্যারে তৈরি করে উভয়টি ঊর্ধ্বক্রমে সাজান।", en: "Extract `starts` and `ends` into two arrays and sort both ascending." },
          { bn: "`s = 0, e = 0, active = 0, peak = 0` নিয়ে `s < n` লুপ চালান।", en: "Maintain pointers `s = 0`, `e = 0`, `active = 0`, and `peak = 0` while `s < n`." },
          { bn: "`starts[s] < ends[e]` হলে `active++`, `peak` আপডেট ও `s++`; নইলে `active--` ও `e++`। শেষে `peak` রিটার্ন করুন।", en: "If `starts[s] < ends[e]`, increment `active`, update `peak`, and advance `s`; else decrement `active` and advance `e`." },
        ],
        timeComplexity: "O(n log n)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "দুটি প্রিমিটিভ সংখ্যার অ্যারে সর্ট (`O(n log n)`) ও এক লিনিয়ার সুইপ (`O(n)`) — হিপ অপারেশনের তুলনায় ধ্রুবক ফ্যাক্টর কম।",
          en: "Two flat primitive array sorts plus a single `O(n)` pointer sweep — lower constant factor than a heap.",
        },
        spaceExplain: {
          bn: "`starts` ও `ends` রাখার জন্য `2n` সাইজের ফ্ল্যাট অ্যারে।",
          en: "Two flat arrays of length `n` for starts and ends.",
        },
        pros: {
          bn: "কোনো হিপ ডেটা স্ট্রাকচার লাগে না, ক্যাশ-ফ্রেন্ডলি ও অতি সংক্ষিপ্ত।",
          en: "Zero custom heap code, great cache locality, and very concise.",
        },
        cons: {
          bn: "নির্দিষ্ট কোন মিটিং কোন রুমে বসল সেই ম্যাপিং রাখে না (কেবল সর্বনিম্ন সংখ্যা দেয়)।",
          en: "Computes only the minimum room count, not per-meeting room assignments.",
        },
        code: {
          js: `function peakConcurrentRooms(intervals) {
  const n = intervals.length;
  if (n === 0) return 0;
  const starts = new Array(n);
  const ends = new Array(n);
  for (let i = 0; i < n; i++) {
    starts[i] = intervals[i][0];
    ends[i] = intervals[i][1];
  }
  starts.sort((a, b) => a - b);
  ends.sort((a, b) => a - b);
  let s = 0;
  let e = 0;
  let active = 0;
  let peak = 0;
  while (s < n) {
    if (starts[s] < ends[e]) {
      active++;
      if (active > peak) peak = active;
      s++;
    } else {
      active--;
      e++;
    }
  }
  return peak;
}`,
          csharp: `using System;

public int PeakConcurrentRooms(int[][] intervals) {
    int n = intervals.Length;
    if (n == 0) return 0;
    var starts = new int[n];
    var ends = new int[n];
    for (int i = 0; i < n; i++) {
        starts[i] = intervals[i][0];
        ends[i] = intervals[i][1];
    }
    Array.Sort(starts);
    Array.Sort(ends);
    int s = 0, e = 0, active = 0, peak = 0;
    while (s < n) {
        if (starts[s] < ends[e]) {
            active++;
            if (active > peak) peak = active;
            s++;
        } else {
            active--;
            e++;
        }
    }
    return peak;
}`,
          c: `#include <stdlib.h>

static int cmpInt(const void *a, const void *b) {
    int x = *(const int *)a;
    int y = *(const int *)b;
    return (x > y) - (x < y);
}

int peakConcurrentRooms(const int (*intervals)[2], int n) {
    if (n <= 0) return 0;
    int *starts = malloc((size_t)n * sizeof(int));
    int *ends = malloc((size_t)n * sizeof(int));
    for (int i = 0; i < n; i++) {
        starts[i] = intervals[i][0];
        ends[i] = intervals[i][1];
    }
    qsort(starts, (size_t)n, sizeof(int), cmpInt);
    qsort(ends, (size_t)n, sizeof(int), cmpInt);
    int s = 0, e = 0, active = 0, peak = 0;
    while (s < n) {
        if (starts[s] < ends[e]) {
            active++;
            if (active > peak) peak = active;
            s++;
        } else {
            active--;
            e++;
        }
    }
    free(starts);
    free(ends);
    return peak;
}`,
          rust: `pub fn peak_concurrent_rooms(intervals: &[[i32; 2]]) -> i32 {
    let n = intervals.len();
    if n == 0 { return 0; }
    let mut starts: Vec<i32> = intervals.iter().map(|iv| iv[0]).collect();
    let mut ends: Vec<i32> = intervals.iter().map(|iv| iv[1]).collect();
    starts.sort_unstable();
    ends.sort_unstable();
    let (mut s, mut e) = (0usize, 0usize);
    let (mut active, mut peak) = (0i32, 0i32);
    while s < n {
        if starts[s] < ends[e] {
            active += 1;
            if active > peak { peak = active; }
            s += 1;
        } else {
            active -= 1;
            e += 1;
        }
    }
    peak
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "শুধু সর্বনিম্ন রুম সংখ্যা চাইলে সুইপ-লাইন সাজানো ইভেন্ট সবচেয়ে দ্রুত ও সরল; কোন মিটিং কোন রুমে যাবে তাও লাগলে মিন-হিপ ব্যবহার করুন।",
        en: "Use Sweep Line Sorted Events for the cleanest, fastest room count; use Min-Heap when you also need to assign specific room IDs.",
      },
      rows: [
        {
          label: "Overlap Scan",
          time: "O(n^2)",
          space: "O(1)",
          bestWhen: { bn: "অতি ছোট ইনপুট ও শূন্য অ্যালোকেশন", en: "Tiny inputs with zero allocations" },
          verdict: { bn: "ধীর", en: "Too slow" },
        },
        {
          label: "Sort + Min-Heap",
          time: "O(n log n)",
          space: "O(n)",
          bestWhen: { bn: "রুম আইডি অ্যাসাইনমেন্ট দরকার হলে", en: "Assigning actual room IDs" },
          verdict: { bn: "ভালো", en: "Good" },
        },
        {
          label: "Sweep Line Events",
          time: "O(n log n)",
          space: "O(n)",
          bestWhen: { bn: "সর্বোচ্চ সমকালীন রুম সংখ্যা নির্ণয়", en: "Computing peak room count" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "JavaScript-এ `starts.sort()` কম্পারেটর ছাড়া ডাকলে সংখ্যাগুলো স্ট্রিং হিসেবে সাজানো হয় (`10` চলে আসে `2`-এর আগে) — সবসময় `(a, b) => a - b` দিন।",
        en: "Calling `starts.sort()` without a numeric comparator in JavaScript sorts lexicographically (`10` before `2`); always pass `(a, b) => a - b`.",
      },
      {
        bn: "`starts[s] <= ends[e]` ব্যবহার করলে `[1, 5]` এবং `[5, 10]` কে সংঘর্ষ ধরে ভুল করে `2` রিটার্ন করবে — অর্ধ-খোলা `[start, end)` এর জন্য কঠোর `<` ব্যবহার করুন।",
        en: "Using `starts[s] <= ends[e]` wrongly treats touching intervals `[1, 5]` and `[5, 10]` as overlapping; use strict `<`.",
      },
    ],
    entryFn: "peakConcurrentRooms",
    starterCode: {
      js: `function peakConcurrentRooms(intervals) {
  // Return minimum concurrent rooms needed for half-open [start, end) intervals
  return 0;
}`,
      csharp: `public class Solution {
    public int PeakConcurrentRooms(int[][] intervals) {
        return 0;
    }
}`,
      c: `int peakConcurrentRooms(const int (*intervals)[2], int n) {
    return 0;
}`,
      rust: `pub fn peak_concurrent_rooms(intervals: &[[i32; 2]]) -> i32 {
    0
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: "[[0,30],[5,10],[15,20]]",
        argsJson: "[[[0,30],[5,10],[15,20]]]",
        expectedJson: "2",
      },
      {
        id: "t2",
        inputDisplay: "[[1,5],[5,10],[10,15]]",
        argsJson: "[[[1,5],[5,10],[10,15]]]",
        expectedJson: "1",
        explanation: { bn: "পরপর সংযুক্ত [start, end) ইন্টারভালে সংঘর্ষ নেই।", en: "Back-to-back half-open intervals do not conflict." },
      },
      {
        id: "t3",
        inputDisplay: "[]",
        argsJson: "[[]]",
        expectedJson: "0",
        explanation: { bn: "ফাঁকা সময়সূচীর এজ কেস।", en: "Empty schedule edge case." },
      },
      {
        id: "t4",
        inputDisplay: "[[2,8],[3,9],[4,10],[5,11]]",
        argsJson: "[[[2,8],[3,9],[4,10],[5,11]]]",
        expectedJson: "4",
        explanation: { bn: "সব মিটিং একসাথে ওভারল্যাপ করে।", en: "All four meetings overlap simultaneously." },
      },
      {
        id: "t5",
        inputDisplay: "[[1,4],[2,5],[7,9],[3,6],[5,8]]",
        argsJson: "[[[1,4],[2,5],[7,9],[3,6],[5,8]]]",
        expectedJson: "3",
      },
    ],
    relatedLessonSlug: "system-thinking-tradeoffs",
  },
  {
    slug: "in-place-zero-markers",
    number: 71,
    patternId: "math-geometry",
    difficulty: "Medium",
    rating: 1400,
    title: {
      bn: "ইন-প্লেস শূন্য মার্কার প্রসারণ",
      en: "In-Place Zero Markers",
    },
    summary: {
      bn: "`R x C` পূর্ণসংখ্যার ম্যাট্রিক্সের কোনো ঘরে `0` থাকলে তার পুরো সারি ও পুরো কলাম `0` করে দিন — অতিরিক্ত `O(1)` স্পেসে ইন-প্লেস মার্কার ব্যবহার করে।",
      en: "Given an `R x C` integer matrix, if any cell is `0`, set its entire row and column to `0` using `O(1)` extra space with in-place header markers.",
    },
    statement: [
      {
        bn: "একটি `R x C` পূর্ণসংখ্যার ম্যাট্রিক্স `matrix` দেওয়া আছে। যদি কোনো ঘর `matrix[r][c]`-এর মূল মান `0` হয়, তবে পুরো সারি `r` এবং পুরো কলাম `c`-এর সব ঘর `0` করে দিতে হবে।",
        en: "You are given an `R x C` integer matrix `matrix`. If an element `matrix[r][c]` is originally `0`, its entire row `r` and column `c` must be set to `0`.",
      },
      {
        bn: "সতর্কতা: নতুন করে `0` বসানোর ফলে যেন চেইন রিঅ্যাকশনে পুরো ম্যাট্রিক্স শূন্য না হয়ে যায় — কেবল মূল শূন্যগুলোই প্রসারিত হবে। আপডেট করা ম্যাট্রিক্সটি রিটার্ন করুন।",
        en: "Important: zeros written during propagation must NOT trigger further zeroing — only original zeros propagate. Return the updated matrix.",
      },
    ],
    examples: [
      {
        input: "matrix = [[1,1,1],[1,0,1],[1,1,1]]",
        output: "[[1,0,1],[0,0,0],[1,0,1]]",
        explanation: {
          bn: "মাঝের `(1, 1)` ঘরে `0` থাকায় ১ নম্বর সারি ও ১ নম্বর কলামের সব ঘর `0` হয়ে গেছে।",
          en: "The `0` at `(1, 1)` zeroes out row `1` and column `1`.",
        },
      },
      {
        input: "matrix = [[0,1,2,0],[3,4,5,2],[1,3,1,5]]",
        output: "[[0,0,0,0],[0,4,5,0],[0,3,1,0]]",
        explanation: {
          bn: "`(0, 0)` এবং `(0, 3)`-এ `0` থাকায় ০ নম্বর সারি, ০ নম্বর কলাম এবং ৩ নম্বর কলাম শূন্য হয়েছে।",
          en: "Zeros at `(0, 0)` and `(0, 3)` clear row `0`, column `0`, and column `3`.",
        },
      },
    ],
    constraints: [
      "1 <= R, C <= 200",
      "-10^9 <= matrix[r][c] <= 10^9",
    ],
    hints: [
      {
        bn: "সরাসরি ম্যাট্রিক্স বদলালে মূল `0` আর নতুন লেখা `0` আলাদা করা যায় না — প্রথমে দুটি বুলিয়ান অ্যারে `zeroRow[R]` ও `zeroCol[C]` দিয়ে `O(R + C)` স্পেসে সমাধান করুন।",
        en: "To avoid cascading zeros, first solve it with two boolean arrays `zeroRow[R]` and `zeroCol[C]` in `O(R + C)` space.",
      },
      {
        bn: "`O(1)` অতিরিক্ত স্পেসের জন্য `zeroRow` ও `zeroCol` অ্যারেগুলোকে ম্যাট্রিক্সেরই প্রথম কলাম (`matrix[r][0]`) এবং প্রথম সারির (`matrix[0][c]`) ভেতরে সংরক্ষণ করুন!",
        en: "Eliminate extra arrays by storing the row flags in column `0` (`matrix[r][0]`) and column flags in row `0` (`matrix[0][c]`).",
      },
      {
        bn: "প্রথম সারি ও প্রথম কলাম `matrix[0][0]` ঘরটি ভাগাভাগি করে, তাই কাজ শুরুর আগেই দুটি আলাদা বুলিয়ান `firstRowZero` এবং `firstColZero` সংরক্ষণ করে নিন।",
        en: "Because row `0` and column `0` collide at `matrix[0][0]`, record `firstRowZero` and `firstColZero` upfront before overwriting headers.",
      },
    ],
    breakdown: [
      {
        bn: "মূল সমস্যা: একবারে স্ক্যান করে শূন্য বসালে নতুন শূন্যগুলো আবার নিজের সারি-কলাম শূন্য করে দেবে। তাই আগে চিহ্নিতকরণ (mark), পরে শূন্য করা (apply) — দুই ধাপে কাজ করতে হয়।",
        en: "Core challenge: modifying cells during detection causes cascading zeros, so separate marking from zeroing into two passes.",
      },
      {
        bn: "মধ্যবর্তী ধাপ: `R` সাইজের `zeroRow` এবং `C` সাইজের `zeroCol` বুলিয়ান ফ্ল্যাগ রাখলে সময় নেমে `O(R * C)` হয় এবং স্পেস `O(R + C)`।",
        en: "Intermediate step: boolean arrays `zeroRow[R]` and `zeroCol[C]` achieve `O(R * C)` time and `O(R + C)` space.",
      },
      {
        bn: "ইন-প্লেস স্পেস অপ্টিমাইজেশন: প্রথম সারি ও প্রথম কলামে কোনো মূল শূন্য ছিল কিনা তা মাত্র ২টি বুলিয়ানে (`firstRowZero`, `firstColZero`) ধরে রাখুন। এরপর ভেতরের `(1..R-1, 1..C-1)` ঘরের শূন্যগুলো প্রথম সারি ও কলামে চিহ্নিত করুন।",
        en: "In-place trick: snapshot `firstRowZero` and `firstColZero`, then use row `0` and column `0` as markers for all interior cells `(1..R-1, 1..C-1)`.",
      },
      {
        bn: "সবশেষে ভেতরের ঘরগুলো মার্কার দেখে শূন্য করার পর কেবল `firstRowZero` ও `firstColZero` অনুযায়ী প্রথম সারি ও প্রথম কলাম শূন্য করুন।",
        en: "Zero interior cells using the header markers first, then clear row `0` and column `0` last based on the two booleans.",
      },
    ],
    approaches: [
      {
        id: "brute-extra-copy",
        label: {
          bn: "সম্পূর্ণ কপি ম্যাট্রিক্স (Brute Force)",
          en: "Full Snapshot Copy",
        },
        badge: "Brute Force",
        intuition: {
          bn: "মূল ম্যাট্রিক্সের একটি হুবহু কপি তৈরি করে রাখি; মূল ম্যাট্রিক্সে যেখানে `0` পাই, কপি ম্যাট্রিক্সের সেই পুরো সারি ও কলাম `0` করে দিই।",
          en: "Allocate a full copy of the matrix; for every `0` in the original, zero its entire row and column in the output copy.",
        },
        steps: [
          { bn: "ম্যাট্রিক্সের গভীর কপি `out` তৈরি করুন।", en: "Deep-copy `matrix` into `out`." },
          { bn: "প্রতিটি `(r, c)`-এ `matrix[r][c] === 0` হলে `out`-এর সারি `r` এবং কলাম `c` শূন্য করুন।", en: "Whenever `matrix[r][c] == 0`, fill row `r` and column `c` of `out` with `0`." },
          { bn: "`out` রিটার্ন করুন।", en: "Return `out`." },
        ],
        timeComplexity: "O(R * C * (R + C))",
        spaceComplexity: "O(R * C)",
        timeExplain: {
          bn: "অনেকগুলো শূন্য থাকলে প্রতিটি শূন্যের জন্য `R + C` টি ঘর বারবার লেখা হয়।",
          en: "Each zero triggers an `O(R + C)` fill, costing `O(R * C * (R + C))` worst case.",
        },
        spaceExplain: {
          bn: "সম্পূর্ণ `R x C` সাইজের অতিরিক্ত ম্যাট্রিক্স বরাদ্দ করা হয়।",
          en: "Allocates a full duplicate `R x C` matrix.",
        },
        pros: {
          bn: "মূল ইনপুট অক্ষত রাখে এবং চেইন-রিঅ্যাকশন বাগ ঘটার সুযোগ নেই।",
          en: "Never mutates input and avoids cascading-zero bugs trivially.",
        },
        cons: {
          bn: "সময় ও মেমরি উভয় দিক থেকেই অদক্ষ।",
          en: "Wastes both time (redundant fills) and `O(R * C)` memory.",
        },
        code: {
          js: `function propagateZeroMarkers(matrix) {
  const rows = matrix.length;
  if (rows === 0) return matrix;
  const cols = matrix[0].length;
  const out = matrix.map((row) => row.slice());
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (matrix[r][c] === 0) {
        for (let k = 0; k < cols; k++) out[r][k] = 0;
        for (let k = 0; k < rows; k++) out[k][c] = 0;
      }
    }
  }
  return out;
}`,
          csharp: `public int[][] PropagateZeroMarkers(int[][] matrix) {
    int rows = matrix.Length;
    if (rows == 0) return matrix;
    int cols = matrix[0].Length;
    var outMat = new int[rows][];
    for (int r = 0; r < rows; r++) outMat[r] = (int[])matrix[r].Clone();
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (matrix[r][c] == 0) {
                for (int k = 0; k < cols; k++) outMat[r][k] = 0;
                for (int k = 0; k < rows; k++) outMat[k][c] = 0;
            }
        }
    }
    return outMat;
}`,
          c: `#include <stdlib.h>

void propagateZeroMarkers(int **matrix, int rows, int cols) {
    if (rows <= 0 || cols <= 0) return;
    int *snap = malloc((size_t)(rows * cols) * sizeof(int));
    if (!snap) return;
    for (int r = 0; r < rows; r++)
        for (int c = 0; c < cols; c++)
            snap[r * cols + c] = matrix[r][c];
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (snap[r * cols + c] == 0) {
                for (int k = 0; k < cols; k++) matrix[r][k] = 0;
                for (int k = 0; k < rows; k++) matrix[k][c] = 0;
            }
        }
    }
    free(snap);
}`,
          rust: `pub fn propagate_zero_markers(matrix: &mut [Vec<i32>]) {
    let rows = matrix.len();
    if rows == 0 { return; }
    let cols = matrix[0].len();
    let snap: Vec<Vec<i32>> = matrix.to_vec();
    for r in 0..rows {
        for c in 0..cols {
            if snap[r][c] == 0 {
                for k in 0..cols { matrix[r][k] = 0; }
                for k in 0..rows { matrix[k][c] = 0; }
            }
        }
    }
}`,
        },
      },
      {
        id: "better-row-col-sets",
        label: {
          bn: "সারি ও কলাম ফ্ল্যাগ অ্যারে (`O(R + C)`)",
          en: "Row & Column Flag Arrays",
        },
        badge: "Better",
        intuition: {
          bn: "কোন কোন সারি ও কলাম শূন্য করতে হবে তা `zeroRow[R]` এবং `zeroCol[C]` বুলিয়ান অ্যারেতে চিহ্নিত করে দ্বিতীয় পাসে একবারে শূন্য করি।",
          en: "Mark affected rows and columns in `zeroRow[R]` and `zeroCol[C]`, then apply all zeros in a single second pass.",
        },
        steps: [
          { bn: "`zeroRow[R]` ও `zeroCol[C]` ফ্ল্যাগ অ্যারে তৈরি করুন।", en: "Allocate boolean arrays `zeroRow[R]` and `zeroCol[C]`." },
          { bn: "প্রথম পাসে `matrix[r][c] === 0` হলে `zeroRow[r] = true` এবং `zeroCol[c] = true` করুন।", en: "Pass 1: whenever `matrix[r][c] == 0`, set `zeroRow[r] = true` and `zeroCol[c] = true`." },
          { bn: "দ্বিতীয় পাসে `zeroRow[r] || zeroCol[c]` হলে `matrix[r][c] = 0` বসান।", en: "Pass 2: zero every cell where `zeroRow[r] || zeroCol[c]`." },
        ],
        timeComplexity: "O(R * C)",
        spaceComplexity: "O(R + C)",
        timeExplain: {
          bn: "পুরো ম্যাট্রিক্সের ওপর ঠিক দুটি সরল পাস।",
          en: "Exactly two linear sweeps over all `R * C` cells.",
        },
        spaceExplain: {
          bn: "সারি ও কলামের জন্য মোট `R + C` টি বুলিয়ান ফ্ল্যাগ।",
          en: "Requires `R + C` boolean flags.",
        },
        pros: {
          bn: "সহজ, নিরাপদ ও দ্রুত `O(R * C)` সময়।",
          en: "Clean, bug-resistant, and optimal `O(R * C)` time.",
        },
        cons: {
          bn: "`O(R + C)` অতিরিক্ত মেমরি ব্যবহার করে।",
          en: "Still uses `O(R + C)` auxiliary memory.",
        },
        code: {
          js: `function propagateZeroMarkers(matrix) {
  const rows = matrix.length;
  if (rows === 0) return matrix;
  const cols = matrix[0].length;
  const zeroRow = new Uint8Array(rows);
  const zeroCol = new Uint8Array(cols);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (matrix[r][c] === 0) {
        zeroRow[r] = 1;
        zeroCol[c] = 1;
      }
    }
  }
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (zeroRow[r] || zeroCol[c]) matrix[r][c] = 0;
    }
  }
  return matrix;
}`,
          csharp: `public int[][] PropagateZeroMarkers(int[][] matrix) {
    int rows = matrix.Length;
    if (rows == 0) return matrix;
    int cols = matrix[0].Length;
    var zeroRow = new bool[rows];
    var zeroCol = new bool[cols];
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (matrix[r][c] == 0) {
                zeroRow[r] = true;
                zeroCol[c] = true;
            }
        }
    }
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (zeroRow[r] || zeroCol[c]) matrix[r][c] = 0;
        }
    }
    return matrix;
}`,
          c: `#include <stdlib.h>

void propagateZeroMarkers(int **matrix, int rows, int cols) {
    if (rows <= 0 || cols <= 0) return;
    unsigned char *zeroRow = calloc((size_t)rows, 1);
    unsigned char *zeroCol = calloc((size_t)cols, 1);
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (matrix[r][c] == 0) {
                zeroRow[r] = 1;
                zeroCol[c] = 1;
            }
        }
    }
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (zeroRow[r] || zeroCol[c]) matrix[r][c] = 0;
        }
    }
    free(zeroRow);
    free(zeroCol);
}`,
          rust: `pub fn propagate_zero_markers(matrix: &mut [Vec<i32>]) {
    let rows = matrix.len();
    if rows == 0 { return; }
    let cols = matrix[0].len();
    let mut zero_row = vec![false; rows];
    let mut zero_col = vec![false; cols];
    for r in 0..rows {
        for c in 0..cols {
            if matrix[r][c] == 0 {
                zero_row[r] = true;
                zero_col[c] = true;
            }
        }
    }
    for r in 0..rows {
        for c in 0..cols {
            if zero_row[r] || zero_col[c] {
                matrix[r][c] = 0;
            }
        }
    }
}`,
        },
      },
      {
        id: "optimal-in-place-markers",
        label: {
          bn: "প্রথম সারি ও কলাম ইন-প্লেস মার্কার (`O(1)` স্পেস)",
          en: "First Row/Col In-Place Markers (O(1) Space)",
        },
        badge: "Optimal",
        intuition: {
          bn: "প্রথম সারি ও প্রথম কলামকে হেডার ফ্ল্যাগ হিসেবে পুনর্ব্যবহার করি, আর প্রথম সারি/কলামে নিজেদের মূল শূন্য ছিল কিনা তা মাত্র ২টি বুলিয়ানে আলাদা করে রাখি।",
          en: "Reuse row `0` and column `0` as in-place zero markers, preserving their own original zero states in just two booleans.",
        },
        steps: [
          { bn: "প্রথম সারিতে `0` আছে কিনা `firstRowZero` এবং প্রথম কলামে `0` আছে কিনা `firstColZero`-এ সংরক্ষণ করুন।", en: "Scan row `0` for `firstRowZero` and column `0` for `firstColZero`." },
          { bn: "ভেতরের `(r >= 1, c >= 1)` ঘরে `0` পেলে `matrix[r][0] = 0` ও `matrix[0][c] = 0` চিহ্নিত করুন।", en: "For interior cells `r >= 1, c >= 1`, if `matrix[r][c] == 0`, mark `matrix[r][0] = 0` and `matrix[0][c] = 0`." },
          { bn: "আবার ভেতরের ঘরগুলো ঘুরে `matrix[r][0] === 0 || matrix[0][c] === 0` হলে `0` বসান।", en: "Zero every interior cell whose row header or column header is `0`." },
          { bn: "সবশেষে `firstRowZero` সত্য হলে সারি `0` এবং `firstColZero` সত্য হলে কলাম `0` শূন্য করে রিটার্ন করুন।", en: "Finally, zero row `0` if `firstRowZero` and column `0` if `firstColZero`." },
        ],
        timeComplexity: "O(R * C)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "ম্যাট্রিক্সের প্রতিটি ঘর ধ্রুবক সংখ্যক বার পড়া ও লেখা হয়।",
          en: "Constant number of sweeps over all `R * C` cells.",
        },
        spaceExplain: {
          bn: "কেবল দুটি বুলিয়ান ভ্যারিয়েবল — শূন্য হিপ অ্যালোকেশন।",
          en: "Only two booleans; zero extra heap allocations.",
        },
        pros: {
          bn: "সর্বোত্তম সময় ও প্রকৃত `O(1)` অতিরিক্ত মেমরি।",
          en: "Optimal time and true `O(1)` auxiliary space.",
        },
        cons: {
          bn: "ইনপুট ম্যাট্রিক্স ইন-প্লেস পরিবর্তন করে এবং হেডার আপডেটের ক্রম সাবধানে মানতে হয়।",
          en: "Mutates the input matrix and requires careful ordering of header updates.",
        },
        code: {
          js: `function propagateZeroMarkers(matrix) {
  const rows = matrix.length;
  if (rows === 0) return matrix;
  const cols = matrix[0].length;
  let firstRowZero = false;
  let firstColZero = false;
  for (let c = 0; c < cols; c++) {
    if (matrix[0][c] === 0) { firstRowZero = true; break; }
  }
  for (let r = 0; r < rows; r++) {
    if (matrix[r][0] === 0) { firstColZero = true; break; }
  }
  for (let r = 1; r < rows; r++) {
    for (let c = 1; c < cols; c++) {
      if (matrix[r][c] === 0) {
        matrix[r][0] = 0;
        matrix[0][c] = 0;
      }
    }
  }
  for (let r = 1; r < rows; r++) {
    for (let c = 1; c < cols; c++) {
      if (matrix[r][0] === 0 || matrix[0][c] === 0) {
        matrix[r][c] = 0;
      }
    }
  }
  if (firstRowZero) {
    for (let c = 0; c < cols; c++) matrix[0][c] = 0;
  }
  if (firstColZero) {
    for (let r = 0; r < rows; r++) matrix[r][0] = 0;
  }
  return matrix;
}`,
          csharp: `public int[][] PropagateZeroMarkers(int[][] matrix) {
    int rows = matrix.Length;
    if (rows == 0) return matrix;
    int cols = matrix[0].Length;
    bool firstRowZero = false, firstColZero = false;
    for (int c = 0; c < cols; c++) if (matrix[0][c] == 0) { firstRowZero = true; break; }
    for (int r = 0; r < rows; r++) if (matrix[r][0] == 0) { firstColZero = true; break; }
    for (int r = 1; r < rows; r++) {
        for (int c = 1; c < cols; c++) {
            if (matrix[r][c] == 0) {
                matrix[r][0] = 0;
                matrix[0][c] = 0;
            }
        }
    }
    for (int r = 1; r < rows; r++) {
        for (int c = 1; c < cols; c++) {
            if (matrix[r][0] == 0 || matrix[0][c] == 0) matrix[r][c] = 0;
        }
    }
    if (firstRowZero) for (int c = 0; c < cols; c++) matrix[0][c] = 0;
    if (firstColZero) for (int r = 0; r < rows; r++) matrix[r][0] = 0;
    return matrix;
}`,
          c: `void propagateZeroMarkers(int **matrix, int rows, int cols) {
    if (rows <= 0 || cols <= 0) return;
    int firstRowZero = 0, firstColZero = 0;
    for (int c = 0; c < cols; c++) if (matrix[0][c] == 0) { firstRowZero = 1; break; }
    for (int r = 0; r < rows; r++) if (matrix[r][0] == 0) { firstColZero = 1; break; }
    for (int r = 1; r < rows; r++) {
        for (int c = 1; c < cols; c++) {
            if (matrix[r][c] == 0) {
                matrix[r][0] = 0;
                matrix[0][c] = 0;
            }
        }
    }
    for (int r = 1; r < rows; r++) {
        for (int c = 1; c < cols; c++) {
            if (matrix[r][0] == 0 || matrix[0][c] == 0) matrix[r][c] = 0;
        }
    }
    if (firstRowZero) for (int c = 0; c < cols; c++) matrix[0][c] = 0;
    if (firstColZero) for (int r = 0; r < rows; r++) matrix[r][0] = 0;
}`,
          rust: `pub fn propagate_zero_markers(matrix: &mut [Vec<i32>]) {
    let rows = matrix.len();
    if rows == 0 { return; }
    let cols = matrix[0].len();
    let first_row_zero = (0..cols).any(|c| matrix[0][c] == 0);
    let first_col_zero = (0..rows).any(|r| matrix[r][0] == 0);
    for r in 1..rows {
        for c in 1..cols {
            if matrix[r][c] == 0 {
                matrix[r][0] = 0;
                matrix[0][c] = 0;
            }
        }
    }
    for r in 1..rows {
        for c in 1..cols {
            if matrix[r][0] == 0 || matrix[0][c] == 0 {
                matrix[r][c] = 0;
            }
        }
    }
    if first_row_zero {
        for c in 0..cols { matrix[0][c] = 0; }
    }
    if first_col_zero {
        for r in 0..rows { matrix[r][0] = 0; }
    }
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "ইন-প্লেস হেডার মার্কার পদ্ধতি (`O(R * C)` / `O(1)`) ইন্টারভিউয়ের সর্বোত্তম সমাধান; ইনপুট অপরিবর্তিত রাখতে চাইলে সারি/কলাম ফ্ল্যাগ নিয়ে নতুন কপিতে লিখুন।",
        en: "First row/column in-place markers achieve optimal `O(R * C)` time and `O(1)` extra space without sacrificing clarity.",
      },
      rows: [
        {
          label: "Full Matrix Copy",
          time: "O(R*C*(R+C))",
          space: "O(R * C)",
          bestWhen: { bn: "অতি ছোট ম্যাট্রিক্সে দ্রুত প্রোটোটাইপ", en: "Quick prototype on tiny grids" },
          verdict: { bn: "অদক্ষ", en: "Inefficient" },
        },
        {
          label: "Row/Col Flag Arrays",
          time: "O(R * C)",
          space: "O(R + C)",
          bestWhen: { bn: "সহজবোধ্য কোড অগ্রাধিকার হলে", en: "When simplicity beats O(1) space" },
          verdict: { bn: "ভালো", en: "Good" },
        },
        {
          label: "In-Place Header Markers",
          time: "O(R * C)",
          space: "O(1)",
          bestWhen: { bn: "বড় ম্যাট্রিক্স ও ইন্টারভিউ অপ্টিমাল", en: "Large matrices and interviews" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "`matrix[0][0]` ঘরটি প্রথম সারি ও প্রথম কলাম উভয়েরই অংশ; `firstRowZero` এবং `firstColZero` আলাদা বুলিয়ানে না রাখলে কলাম `0`-এর কোনো শূন্য ভুলে সারি `0`-কেও শূন্য করে দিতে পারে।",
        en: "`matrix[0][0]` overlaps row `0` and column `0`; without separate `firstRowZero` and `firstColZero` booleans, a zero in column `0` can falsely wipe row `0`.",
      },
      {
        bn: "ভেতরের ঘরগুলো শূন্য করার আগে প্রথম সারি বা প্রথম কলাম শূন্য করে ফেললে সব মার্কার মুছে গিয়ে পুরো ম্যাট্রিক্স শূন্য হয়ে যাবে — হেডার সবশেষে শূন্য করুন।",
        en: "Zeroing row `0` or column `0` before processing interior cells destroys the markers and wipes the entire matrix — always clear headers last.",
      },
      {
        bn: "একক-কলাম (`[[5],[0],[7]]`) বা একক-সারি ম্যাট্রিক্সে ভেতরের লুপ (`r = 1..`, `c = 1..`) চলে না, তাই `firstRowZero` ও `firstColZero` ধাপটি অপরিহার্য।",
        en: "On single-row or single-column matrices, interior loops do not run; `firstRowZero` and `firstColZero` handle them cleanly.",
      },
    ],
    entryFn: "propagateZeroMarkers",
    starterCode: {
      js: `function propagateZeroMarkers(matrix) {
  // Set entire row and column to 0 for every cell originally equal to 0, then return matrix
  return matrix;
}`,
      csharp: `public class Solution {
    public int[][] PropagateZeroMarkers(int[][] matrix) {
        return matrix;
    }
}`,
      c: `void propagateZeroMarkers(int **matrix, int rows, int cols) {
}`,
      rust: `pub fn propagate_zero_markers(matrix: &mut [Vec<i32>]) {
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: "[[1,1,1],[1,0,1],[1,1,1]]",
        argsJson: "[[[1,1,1],[1,0,1],[1,1,1]]]",
        expectedJson: "[[1,0,1],[0,0,0],[1,0,1]]",
      },
      {
        id: "t2",
        inputDisplay: "[[0,1,2,0],[3,4,5,2],[1,3,1,5]]",
        argsJson: "[[[0,1,2,0],[3,4,5,2],[1,3,1,5]]]",
        expectedJson: "[[0,0,0,0],[0,4,5,0],[0,3,1,0]]",
      },
      {
        id: "t3",
        inputDisplay: "[[1,2],[3,4]]",
        argsJson: "[[[1,2],[3,4]]]",
        expectedJson: "[[1,2],[3,4]]",
        explanation: { bn: "কোনো শূন্য না থাকলে ম্যাট্রিক্স অপরিবর্তিত।", en: "Matrix stays unchanged when no zeros exist." },
      },
      {
        id: "t4",
        inputDisplay: "[[5],[0],[7]]",
        argsJson: "[[[5],[0],[7]]]",
        expectedJson: "[[0],[0],[0]]",
        explanation: { bn: "একক কলামের এজ কেস।", en: "Single-column edge case." },
      },
      {
        id: "t5",
        inputDisplay: "[[1,2,3],[4,5,6],[0,8,9]]",
        argsJson: "[[[1,2,3],[4,5,6],[0,8,9]]]",
        expectedJson: "[[0,2,3],[0,5,6],[0,0,0]]",
        explanation: { bn: "প্রথম কলামের (2,0) শূন্য যেন প্রথম সারি নষ্ট না করে।", en: "Zero at (2,0) in first column must not wipe first row." },
      },
    ],
    relatedLessonSlug: "csharp-loops-arrays",
  },
  {
    slug: "reverse-32bit-signature",
    number: 72,
    patternId: "bit-manipulation",
    difficulty: "Easy",
    rating: 1000,
    title: {
      bn: "৩২-বিট স্বাক্ষর উল্টানো",
      en: "Reverse 32-Bit Signature",
    },
    summary: {
      bn: "একটি আনসাইনড ৩২-বিট পূর্ণসংখ্যা `n`-এর ৩২টি বিট সম্পূর্ণ উল্টে দিয়ে প্রাপ্ত নতুন আনসাইনড ৩২-বিট পূর্ণসংখ্যা রিটার্ন করুন।",
      en: "Reverse all 32 bits of an unsigned 32-bit integer `n` and return the resulting unsigned 32-bit integer.",
    },
    statement: [
      {
        bn: "একটি আনসাইনড ৩২-বিট পূর্ণসংখ্যা `n` (`0 <= n <= 4294967295`) দেওয়া আছে। এর ৩২-বিট বাইনারি উপস্থাপনার বিটগুলো সম্পূর্ণ উল্টে দিন — অর্থাৎ বিট `0` যাবে বিট `31`-এ, বিট `1` যাবে বিট `30`-এ, এভাবে সব ৩২টি বিট উল্টে যাবে।",
        en: "You are given an unsigned 32-bit integer `n` (`0 <= n <= 4294967295`). Reverse its entire 32-bit binary layout so bit `0` moves to bit `31`, bit `1` moves to bit `30`, and so on.",
      },
      {
        bn: "ফলাফলটি অবশ্যই অ-ঋণাত্মক আনসাইনড ৩২-বিট পূর্ণসংখ্যা হিসেবে রিটার্ন করতে হবে (JavaScript-এ শেষে `>>> 0` ব্যবহার করে সাইন-বিটকে আনসাইনড রূপে আনুন)।",
        en: "Return the result as a non-negative unsigned 32-bit integer (in JavaScript, apply `>>> 0` so a set bit 31 is not interpreted as negative).",
      },
    ],
    examples: [
      {
        input: "n = 43261596 (00000010100101000001111010011100)",
        output: "964176192 (00111001011110000010100101000000)",
        explanation: {
          bn: "৩২টি বিট ডান থেকে বামে উল্টে দিলে `964176192` পাওয়া যায়।",
          en: "Mirroring all 32 bits transforms `43261596` into `964176192`.",
        },
      },
      {
        input: "n = 1 (00000000000000000000000000000001)",
        output: "2147483648 (10000000000000000000000000000000)",
        explanation: {
          bn: "বিট `0` চলে যায় সর্বোচ্চ বিট `31`-এ, যার আনসাইনড মান `2^31 = 2147483648`।",
          en: "Bit `0` lands at bit `31`, yielding unsigned `2^31 = 2147483648`.",
        },
      },
    ],
    constraints: [
      "0 <= n <= 4294967295 (2^32 - 1)",
      "Result must be returned as an unsigned 32-bit integer",
    ],
    hints: [
      {
        bn: "ঠিক ৩২ বার লুপ চালিয়ে `n`-এর শেষ বিট (`n & 1`) তুলে নিয়ে `res`-কে বামে ১ ঘর সরিয়ে (`res << 1`) যুক্ত করুন এবং `n >>>= 1` করুন।",
        en: "Loop exactly 32 times: shift `res` left by 1, OR in `n & 1`, and unsigned-shift `n` right by 1.",
      },
      {
        bn: "কোনো লুপ ছাড়াই মাত্র ৫টি ধাপে ডিভাইড-অ্যান্ড-কনকার করা যায়: আগে ১৬-বিট অর্ধেক অদলবদল, তারপর ৮-বিট বাইট, ৪-বিট নিবল, ২-বিট জোড়া, শেষে ১-বিট জোড়া!",
        en: "Eliminate the loop with 5 divide-and-conquer mask swaps: swap 16-bit halves, then 8-bit bytes, 4-bit nibbles, 2-bit pairs, and adjacent single bits.",
      },
      {
        bn: "JavaScript-এ বিটওয়াইজ অপারেটর `<<`, `|`, `&` ফলাফলকে সাইনড ৩২-বিট ইন্টিজারে রূপান্তর করে, তাই রিটার্নের আগে `>>> 0` লাগানো আবশ্যক।",
        en: "In JavaScript, bitwise operators produce signed 32-bit ints; always apply `>>> 0` at the end to convert back to unsigned.",
      },
    ],
    breakdown: [
      {
        bn: "৩২-বিট প্রস্থ নির্দিষ্ট: `n = 1` এর ক্ষেত্রে শুধু `1` নয়, সামনের ৩১টি শূন্য বিটও উল্টে পেছনে যাবে — তাই `n > 0` নয়, ঠিক `32` বার শিফট করতে হবে।",
        en: "Fixed 32-bit width: leading zeros matter (`1` becomes `2^31`), so a loop must run all 32 iterations rather than stopping when `n == 0`.",
      },
      {
        bn: "বিট-বাই-বিট স্ট্রিম: প্রতিটি ধাপে `res = (res << 1) | (x & 1)` এবং `x >>>= 1` করলে ইনপুটের বিটগুলো উল্টো ক্রমে `res`-এ জমা হয়।",
        en: "Bit-by-bit stream: each step shifts `res` left, injects `x & 1`, and logical-right-shifts `x` by 1.",
      },
      {
        bn: "সমান্তরাল বিট মাস্ক সোয়াপ: ১৬ -> ৮ -> ৪ -> ২ -> ১ বিট ব্লকগুলো মাস্ক (`0xff00ff00`, `0xf0f0f0f0`, `0xcccccccc`, `0xaaaaaaaa`) দিয়ে একসাথে অদলবদল করলে ঠিক ৫টি ধাপে (`log2(32)`) পুরো ৩২ বিট উল্টে যায়!",
        en: "Parallel mask swaps: swapping 16-, 8-, 4-, 2-, and 1-bit blocks using hex masks reverses all 32 bits in just 5 branchless steps (`log2(32)`).",
      },
    ],
    approaches: [
      {
        id: "better-bit-loop",
        label: {
          bn: "বিট-বাই-বিট লুপ (৩২ ধাপ)",
          en: "Bit-by-Bit Loop (32 Steps)",
        },
        badge: "Better",
        intuition: {
          bn: "ঠিক ৩২ বার লুপ চালিয়ে প্রতিবার `x`-এর সর্বনিম্ন বিটটি বের করে `res`-এর ডান পাশে বসাই এবং `x`-কে আনসাইনড রাইট-শিফট করি।",
          en: "Extract the least-significant bit of `x` 32 times, pushing each extracted bit into `res` from the right.",
        },
        steps: [
          { bn: "`res = 0`, `x = n >>> 0` নিয়ে শুরু করুন।", en: "Initialize `res = 0` and unsigned `x = n >>> 0`." },
          { bn: "৩২ বার লুপে `res = (res << 1) | (x & 1)` এবং `x >>>= 1` করুন।", en: "Repeat 32 times: `res = (res << 1) | (x & 1)` and `x >>>= 1`." },
          { bn: "`res >>> 0` রিটার্ন করুন।", en: "Return `res >>> 0` as an unsigned 32-bit integer." },
        ],
        timeComplexity: "O(32) = O(1)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "সব ইনপুটের জন্য ঠিক ৩২ বার স্থির লুপ ঘোরে।",
          en: "Fixed 32-iteration loop regardless of input value.",
        },
        spaceExplain: {
          bn: "মাত্র দুটি ৩২-বিট রেজিস্টার ভ্যারিয়েবল।",
          en: "Only two 32-bit scalar variables.",
        },
        pros: {
          bn: "মাস্ক মুখস্থ করার দরকার নেই, যেকোনো বিট-প্রস্থে সহজেই লেখা যায়।",
          en: "Intuitive, no magic hex masks to memorize.",
        },
        cons: {
          bn: "লুপের কারণে ৩২টি ধারাবাহিক ডিপেন্ডেন্ট ধাপ চালায়।",
          en: "Executes 32 sequential iterations instead of 5 parallel bit ops.",
        },
        code: {
          js: `function reverse32BitSig(n) {
  let res = 0;
  let x = n >>> 0;
  for (let i = 0; i < 32; i++) {
    res = (res << 1) | (x & 1);
    x >>>= 1;
  }
  return res >>> 0;
}`,
          csharp: `public uint Reverse32BitSig(uint n) {
    uint res = 0;
    for (int i = 0; i < 32; i++) {
        res = (res << 1) | (n & 1u);
        n >>= 1;
    }
    return res;
}`,
          c: `#include <stdint.h>

uint32_t reverse32BitSig(uint32_t n) {
    uint32_t res = 0;
    for (int i = 0; i < 32; i++) {
        res = (res << 1) | (n & 1u);
        n >>= 1;
    }
    return res;
}`,
          rust: `pub fn reverse_32bit_sig(mut n: u32) -> u32 {
    let mut res = 0u32;
    for _ in 0..32 {
        res = (res << 1) | (n & 1);
        n >>= 1;
    }
    res
}`,
        },
      },
      {
        id: "optimal-mask-swaps",
        label: {
          bn: "ডিভাইড-অ্যান্ড-কনকার বিট মাস্ক সোয়াপ",
          en: "Divide-and-Conquer Bit Mask Swaps",
        },
        badge: "Optimal",
        intuition: {
          bn: "মার্জ সর্টের মতো সমান্তরালভাবে ১৬-বিট অর্ধেক, ৮-বিট বাইট, ৪-বিট নিবল, ২-বিট জোড়া এবং ১-বিট পাশাপাশি অদলবদল করে মাত্র ৫টি ব্রাঞ্চলেস অপারেশনে পুরো ৩২ বিট উল্টে দিই।",
          en: "Swap progressively smaller bit blocks in parallel (16 -> 8 -> 4 -> 2 -> 1 bits) using constant masks for a branchless 5-step reversal.",
        },
        steps: [
          { bn: "বাম ১৬ বিট ও ডান ১৬ বিট অদলবদল করুন (`(x >>> 16) | (x << 16)` )।", en: "Swap the upper and lower 16-bit halves." },
          { bn: "`0xff00ff00` / `0x00ff00ff` দিয়ে পাশাপাশি ৮-বিট বাইট এবং `0xf0f0f0f0` / `0x0f0f0f0f` দিয়ে ৪-বিট নিবল অদলবদল করুন।", en: "Swap adjacent 8-bit bytes and then adjacent 4-bit nibbles." },
          { bn: "`0xcccccccc` / `0x33333333` দিয়ে ২-বিট জোড়া এবং `0xaaaaaaaa` / `0x55555555` দিয়ে ১-বিট জোড়া অদলবদল করে `x >>> 0` রিটার্ন করুন।", en: "Swap adjacent 2-bit pairs and 1-bit pairs, then return `x >>> 0`." },
        ],
        timeComplexity: "O(1)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "কোনো লুপ বা ব্রাঞ্চ ছাড়াই ঠিক ৫টি (`log2(32)`) সমান্তরাল বিট মাস্ক ধাপ।",
          en: "Exactly 5 (`log2(32)`) branchless bitwise steps with zero loops.",
        },
        spaceExplain: {
          bn: "একটি মাত্র ৩২-বিট রেজিস্টারে ইন-প্লেস কাজ হয়।",
          en: "Operates in-place in a single 32-bit register.",
        },
        pros: {
          bn: "ব্রাঞ্চলেস, সর্বোচ্চ সিপিইউ থ্রুপুট — ক্রিপ্টোগ্রাফি, FFT ও নেটওয়ার্ক প্রোটোকলে ব্যবহৃত ক্লাসিক্যাল কৌশল।",
          en: "Branchless maximum throughput — classic technique used in FFT, CRC, and hardware/network bit-reversals.",
        },
        cons: {
          bn: "হেক্স মাস্কগুলোর বিট-প্যাটার্ন সঠিকভাবে লিখতে সতর্কতা লাগে।",
          en: "Hex masks require careful verification against typos.",
        },
        code: {
          js: `function reverse32BitSig(n) {
  let x = n >>> 0;
  x = ((x >>> 16) | (x << 16)) >>> 0;
  x = (((x & 0xff00ff00) >>> 8) | ((x & 0x00ff00ff) << 8)) >>> 0;
  x = (((x & 0xf0f0f0f0) >>> 4) | ((x & 0x0f0f0f0f) << 4)) >>> 0;
  x = (((x & 0xcccccccc) >>> 2) | ((x & 0x33333333) << 2)) >>> 0;
  x = (((x & 0xaaaaaaaa) >>> 1) | ((x & 0x55555555) << 1)) >>> 0;
  return x >>> 0;
}`,
          csharp: `public uint Reverse32BitSig(uint n) {
    n = (n >> 16) | (n << 16);
    n = ((n & 0xff00ff00u) >> 8) | ((n & 0x00ff00ffu) << 8);
    n = ((n & 0xf0f0f0f0u) >> 4) | ((n & 0x0f0f0f0fu) << 4);
    n = ((n & 0xccccccccu) >> 2) | ((n & 0x33333333u) << 2);
    n = ((n & 0xaaaaaaaau) >> 1) | ((n & 0x55555555u) << 1);
    return n;
}`,
          c: `#include <stdint.h>

uint32_t reverse32BitSig(uint32_t n) {
    n = (n >> 16) | (n << 16);
    n = ((n & 0xff00ff00u) >> 8) | ((n & 0x00ff00ffu) << 8);
    n = ((n & 0xf0f0f0f0u) >> 4) | ((n & 0x0f0f0f0fu) << 4);
    n = ((n & 0xccccccccu) >> 2) | ((n & 0x33333333u) << 2);
    n = ((n & 0xaaaaaaaau) >> 1) | ((n & 0x55555555u) << 1);
    return n;
}`,
          rust: `pub fn reverse_32bit_sig(mut n: u32) -> u32 {
    n = (n >> 16) | (n << 16);
    n = ((n & 0xff00_ff00) >> 8) | ((n & 0x00ff_00ff) << 8);
    n = ((n & 0xf0f0_f0f0) >> 4) | ((n & 0x0f0f_0f0f) << 4);
    n = ((n & 0xcccc_cccc) >> 2) | ((n & 0x3333_3333) << 2);
    n = ((n & 0xaaaa_aaaa) >> 1) | ((n & 0x5555_5555) << 1);
    n
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "ডিভাইড-অ্যান্ড-কনকার বিট মাস্ক সোয়াপ মাত্র ৫টি ব্রাঞ্চলেস ধাপে কাজ শেষ করে; সহজবোধ্যতার জন্য ৩২-ধাপের লুপও বেশ ভালো।",
        en: "Divide-and-Conquer bit mask swaps finish in 5 branchless operations; the 32-step loop is great when clarity beats raw throughput.",
      },
      rows: [
        {
          label: "Bit-by-Bit Loop",
          time: "O(32) = O(1)",
          space: "O(1)",
          bestWhen: { bn: "সহজবোধ্য ইমপ্লিমেন্টেশন", en: "Simple, readable code" },
          verdict: { bn: "ভালো", en: "Good" },
        },
        {
          label: "Bit Mask Swaps",
          time: "O(1) (5 ops)",
          space: "O(1)",
          bestWhen: { bn: "উচ্চ-গতির বিট প্রসেসিং ও ফলো-আপ", en: "High-throughput & follow-up calls" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "JavaScript-এ শেষে `>>> 0` না দিলে `1` উল্টে `-2147483648` (ঋণাত্মক) রিটার্ন করবে, অথচ আনসাইনড উত্তর হতে হবে `2147483648`।",
        en: "Omitting `>>> 0` in JavaScript returns `-2147483648` instead of `2147483648` when bit 31 is set.",
      },
      {
        bn: "JavaScript-এ সাইনড রাইট-শিফট (`>>`) ব্যবহার করলে MSB `1` হলে বামে `1` ঢুকে বিট নষ্ট হয় — সবসময় আনসাইনড জিরো-ফিল শিফট (`>>>`) ব্যবহার করুন।",
        en: "Using arithmetic right shift (`>>`) sign-extends bit 31 in JavaScript; always use unsigned zero-fill right shift (`>>>`).",
      },
      {
        bn: "`while (x > 0)` লুপ ব্যবহার করলে সামনের শূন্য বিটগুলো শিফট হবে না — ঠিক ৩২ বার লুপ চালাতে হবে।",
        en: "Looping `while (x > 0)` drops trailing zero shifts for leading zeros; always iterate all 32 bit positions.",
      },
    ],
    entryFn: "reverse32BitSig",
    starterCode: {
      js: `function reverse32BitSig(n) {
  // Reverse all 32 bits of unsigned integer n and return unsigned 32-bit result (>>> 0)
  return 0;
}`,
      csharp: `public class Solution {
    public uint Reverse32BitSig(uint n) {
        return 0;
    }
}`,
      c: `#include <stdint.h>

uint32_t reverse32BitSig(uint32_t n) {
    return 0;
}`,
      rust: `pub fn reverse_32bit_sig(n: u32) -> u32 {
    0
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: "43261596",
        argsJson: "[43261596]",
        expectedJson: "964176192",
      },
      {
        id: "t2",
        inputDisplay: "4294967293",
        argsJson: "[4294967293]",
        expectedJson: "3221225471",
        explanation: { bn: "উচ্চতম বিট ১ হলে আনসাইনড ফলাফল যাচাই।", en: "Verifies unsigned output when bit 31 becomes 1." },
      },
      {
        id: "t3",
        inputDisplay: "0",
        argsJson: "[0]",
        expectedJson: "0",
        explanation: { bn: "সব বিট শূন্যের এজ কেস।", en: "All-zero edge case." },
      },
      {
        id: "t4",
        inputDisplay: "4294967295",
        argsJson: "[4294967295]",
        expectedJson: "4294967295",
        explanation: { bn: "সব বিট ১ (প্যালিনড্রোম)।", en: "All 32 bits set (bitwise palindrome)." },
      },
      {
        id: "t5",
        inputDisplay: "1",
        argsJson: "[1]",
        expectedJson: "2147483648",
        explanation: { bn: "বিট ০ থেকে বিট ৩১-এ স্থানান্তর (সাইন-বিট ফাঁদ)।", en: "Bit 0 moves to bit 31, catching signed-int bugs." },
      },
    ],
    relatedLessonSlug: "bytes-and-addresses",
  },
];
