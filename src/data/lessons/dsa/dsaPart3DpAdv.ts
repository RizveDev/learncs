import type { BiText, LessonData, ReadingRef } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

const REF_CP_DP: ReadingRef = { title: "Introduction to Dynamic Programming — CP-Algorithms", author: "CP-Algorithms", section: t("State, Transition & Memo/Tabulation", "State, Transition & Memo/Tabulation"), isFree: true, url: "https://cp-algorithms.com/dynamic_programming/intro-to-dp.html" };
const REF_CP_SEGTREE: ReadingRef = { title: "Segment Tree — CP-Algorithms", author: "CP-Algorithms", section: t("Point/Range Queries & Lazy Propagation", "Point/Range Queries & Lazy Propagation"), isFree: true, url: "https://cp-algorithms.com/data_structures/segment_tree.html" };
const REF_CP_KMP: ReadingRef = { title: "Prefix Function & KMP — CP-Algorithms", author: "CP-Algorithms", section: t("O(n+m) Linear Pattern Matching", "O(n+m) Linear Pattern Matching"), isFree: true, url: "https://cp-algorithms.com/string/prefix-function.html" };
const REF_ROADMAP_DSA: ReadingRef = { title: "Data Structures & Algorithms Roadmap", author: "roadmap.sh", section: t("DP, Greedy & Advanced Data Structures", "DP, Greedy & Advanced Data Structures"), isFree: true, url: "https://roadmap.sh/datastructures-and-algorithms" };
const REF_CTCI: ReadingRef = { title: "Cracking the Coding Interview (Local EBooks Vault)", author: "Gayle Laakmann McDowell", section: t("708 pp — DP, Greedy & Hard Challenges", "708 pp — DP, Greedy & Hard Challenges"), isFree: false };

export const DSA_PART3_LESSONS: LessonData[] = [
  // 7. L6-L7: Dynamic Programming (Memoization, Tabulation, 0/1 vs Unbounded Knapsack)
  {
    slug: "dsa-dp-memo-tabulation-knapsack",
    stageId: 6,
    order: 656,
    codeMode: "tri-lang",
    title: t("ডাইনামিক প্রোগ্রামিং: Memoization, Tabulation, 0/1 ও Unbounded Knapsack", "Dynamic Programming: Memoization, Tabulation & Knapsack"),
    shortTitle: t("DP, Memo & Knapsack", "DP, Memo & Knapsack"),
    summary: t("রিকার্সন থেকে DP বানানোর ৪-ধাপের ফ্রেমওয়ার্ক, 1D/2D স্টেট ডিজাইন, **0/1 বনাম Unbounded Knapsack লুপের দিক**, LCS, LIS ও Edit Distance শিখো।", "Turn overlapping recursion into crisp DP using the 4-step State-Transition framework, rolling arrays, 0/1 vs Unbounded Knapsack loop order, LCS, LIS, and Edit Distance."),
    readMinutes: 27,
    difficulty: "Advanced",
    prerequisites: ["dsa-math-recursion-divide-conquer", "dsa-dsu-topo-dijkstra-mst"],
    whyItMatters: t("ইন্টারভিউয়ের সবচেয়ে ভয়ের বিষয় হলো DP — অথচ প্রতিটি DP সমস্যাই আসলে মাত্র ৩টি প্রশ্ন: **(1) State কী? (2) Transition কী? (3) Base Case ও Loop Order কী?** এই ৩টি ধরতে পারলে Hard DP-ও জলের মতো সহজ!", "Every DP solution reduces to State, Transition, Base Case, and Evaluation Order — unlocking classics from Coin Change and House Robber to Edit Distance and Partition Equal Subset Sum."),
    mentalModel: {
      heading: t("DP-এর ৪টি সুবর্ণ ধাপ + Knapsack-এর জাদুকরি লুপ", "4-Step DP Recipe & The Knapsack Loop Rule"),
      paragraphs: [
        t("**Top-Down (Memoization) বনাম Bottom-Up (Tabulation):** আগে স্বাভাবিক রিকার্সনে উত্তর লেখো + `cache[state]` বসাও (**Top-Down**)। পরে রিকার্শন স্ট্যাক সরাতে ও মেমরি রোল করতে **Bottom-Up** টেবিলে রূপান্তর করো।", "**Memoization → Tabulation:** Write the plain recurrence with a cache first; convert to bottom-up loops to remove stack limits and roll memory from `O(n²)` to `O(n)`."),
        t("**0/1 বনাম Unbounded Knapsack (সুবর্ণ নিয়ম!):** প্রতিটি আইটেম **সর্বোচ্চ একবার** (0/1: `Partition Equal Subset`) নিতে **উল্টো দিকে (`s = W → w`)** লুপ চালাও। আর **অসীম বার** (Unbounded: `Coin Change`) নিতে **সামনের দিকে (`s = w → W`)** লুপ চালাও!", "**The Loop-Direction Rule:** Rolling 1D **0/1 Knapsack** iterates capacity **backward (`W → w`)** so each item contributes at most once. **Unbounded Knapsack** iterates **forward (`w → W`)** to allow reuse!"),
        t("**Classic 2D String DP (`LCS` ও `Edit Distance`):** দুটো স্ট্রিং `s[i]` ও `t[j]` মিললে ডায়াগোনাল `dp[i-1][j-1]`, না মিললে `insert / delete / replace`-এর মিনিমাম/ম্যাক্সিমাম!", "**String Alignment DP:** Match advances diagonally `(i-1, j-1)`; mismatch branches across insert, delete, or replace."),
      ],
      analogy: t("‘১+১+১+১+১’ গুনতে বললে তুমি ‘৫’ বলো। আরেকটি `+১` যোগ করলে আবার শুরু থেকে না গুনে আগের ‘৫’ মনে রেখেই বলে দাও ‘৬’ — এটাই **Dynamic Programming** (*Remembering the past*!)।", "Adding `+ 1` to five already counted coins gives six instantly without recounting — DP is simply disciplined caching of overlapping subproblems."),
    },
    predictPuzzle: {
      prompt: t("1D Rolling **0/1 Knapsack** (যেমন `Partition Equal Subset Sum` `[1, 5, 11, 5]`)-এ কেউ ভুল করে ইনার লুপটা **`s = x; s <= target; s++`** (সামনের দিকে!) লিখল। `[5]` ইনপুটে `target = 5` হলে কি কোনো সমস্যা, নাকি `[1, 2, 5], target = 6` হলে মারাত্মক ভুল হবে?", "In 1D **0/1 Knapsack** (`dp[s] |= dp[s - x]`), someone mistakenly writes the inner loop **forward** (`for s = x..=target`). What happens on `[2], target = 6`?"),
      answer: t("**`true` রিটার্ন করবে — সম্পূর্ণ ভুল!** `s=2` সেট হওয়ার পর একই লুপে `s=4` তাকেই পুনরায় ব্যবহার করবে, তারপর `s=6` আবার! অর্থাৎ একটি মাত্র `2` তিনবার ব্যবহৃত হয়ে **Unbounded Knapsack** হয়ে যাবে! তাই 0/1-এ **উল্টো লুপ (`target → x`) বাধ্যতামূলক!**", "**It wrongly returns `true`!** Forward sweeping lets the single `2` fill `s=2 → s=4 → s=6` in the same pass, silently turning 0/1 into Unbounded Knapsack. Always iterate **backward** for 0/1!"),
    },
    visualizerId: "big-o",
    visualizerIntro: t("ওভারল্যাপিং রিকার্সন `O(2^n)` বনাম DP টেবিল `O(n·W)` পার্থক্য দেখো।", "Compare exponential recursion against polynomial DP tables."),
    codeExample: {
      title: t("0/1 (Backward) vs Unbounded (Forward) Knapsack — C / Rust / C#", "0/1 vs Unbounded 1D DP — C / Rust / C#"),
      description: t("কেবল ১টি ইনার লুপের দিক কীভাবে দুটি সম্পূর্ণ আলাদা DP সমস্যা সমাধান করে দেখো।", "Contrast backward (0/1) vs forward (Unbounded) inner loops side by side."),
      c: {
        code: `#include <stdio.h>
static int subset_sum_01(const int *a, int n, int target) {
    char dp[128] = {0}; dp[0] = 1;
    for (int i = 0; i < n; i++)
        for (int s = target; s >= a[i]; s--) /* BACKWARD = 0/1 */
            if (dp[s - a[i]]) dp[s] = 1;
    return dp[target];
}
static int coin_ways_unbounded(const int *c, int n, int amt) {
    int dp[128] = {0}; dp[0] = 1;
    for (int i = 0; i < n; i++)
        for (int s = c[i]; s <= amt; s++) /* FORWARD = Unbounded */
            dp[s] += dp[s - c[i]];
    return dp[amt];
}
int main(void) {
    int two[] = {2};
    printf("0/1([2],6)=%d | Unbounded([2],6)=%d\\n",
           subset_sum_01(two, 1, 6), coin_ways_unbounded(two, 1, 6));
    return 0;
}`,
        note: t("একই `[2], target=6`: 0/1 দেয় `0` (অসম্ভব), Unbounded দেয় `1` (`2+2+2`)!", "Backward yields `0`; forward yields `1` (`2+2+2`)."),
        runCmd: "gcc -O2 -Wall knapsack.c -o knapsack && ./knapsack",
      },
      rust: {
        code: `fn subset_01(a: &[usize], t: usize) -> bool {
    let mut dp = vec![false; t + 1]; dp[0] = true;
    for &x in a { for s in (x..=t).rev() { dp[s] |= dp[s - x]; } }
    dp[t]
}
fn ways_unbounded(coins: &[usize], t: usize) -> u64 {
    let mut dp = vec![0u64; t + 1]; dp[0] = 1;
    for &c in coins { for s in c..=t { dp[s] += dp[s - c]; } }
    dp[t]
}
fn main() { println!("0/1={} unbounded={}", subset_01(&[2], 6), ways_unbounded(&[2], 6)); }`,
        note: t("`(x..=t).rev()` হলো Rust-এ 0/1 কনস্ট্রাকশন মনে রাখার সবচেয়ে পরিষ্কার উপায়!", "`(x..=t).rev()` reads like documentation for 0/1 usage."),
        runCmd: "rustc knapsack.rs && ./knapsack",
      },
      csharp: {
        code: `bool Subset01(int[] a, int t) {
    var dp = new bool[t + 1]; dp[0] = true;
    foreach (var x in a) for (int s = t; s >= x; s--) dp[s] |= dp[s - x];
    return dp[t];
}
int WaysUnbounded(int[] c, int t) {
    var dp = new int[t + 1]; dp[0] = 1;
    foreach (var x in c) for (int s = x; s <= t; s++) dp[s] += dp[s - x];
    return dp[t];
}
Console.WriteLine($"0/1={Subset01([2], 6)} unbounded={WaysUnbounded([2], 6)}");`,
        note: t("`Coin Change II`-তে **কয়েনের লুপ বাইরে** থাকলে কম্বিনেশন (`{1,2} == {2,1}`); **অ্যামাউন্ট বাইরে** থাকলে পার্মুটেশন!", "Outer loop = coins → combinations; outer loop = amount → permutations!"),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("0/1 = উল্টো, Unbounded = সোজা", "Loop Direction Encodes Reuse"), detail: t("রোলিং 1D DP-তে লুপের দিক বদলালেই পুরো সমস্যার অর্থ বদলে যায়।", "One reversed bound separates 0/1 from unbounded knapsack.") },
      { title: t("Combinations vs Permutations", "Outer Loop Order Matters"), detail: t("`Coins` বাইরে = কম্বিনেশন (`1+2` একবার); `Amount` বাইরে = পার্মুটেশন (`1+2` ও `2+1` দুবার)।", "Swapping loop order toggles unordered vs ordered counting.") },
      { title: t("`LIS` `O(n log n)`", "Patience Sorting Trick"), detail: t("DP `O(n²)` থেকে বাইনারি সার্চ (`tails` অ্যারে) দিয়ে `O(n log n)`-এ নামানো যায়।", "Replace linear DP scan with `lower_bound` on `tails`.") },
    ],
    tradeoffColumns: ["DP Style", "Pros", "Cons"],
    tradeoffs: [
      { label: t("Top-Down Memoization", "Memoization"), c: t("Computes only reachable states", "Natural & lazy"), rust: t("Recursion stack overhead/risk", "Stack overflow risk"), csharp: t("Easy to derive from recurrence", "Great first draft") },
      { label: t("Bottom-Up Tabulation", "Tabulation"), c: t("Zero recursion, O(W) rolling", "Cache-friendly, rolling"), rust: t("Fills full table; trickier order", "Must order dependencies"), csharp: t("Production standard", "Preferred final form") },
    ],
    quiz: [
      { id: "dsa-dp-q1", question: t("`Coin Change II`-এ `coins = [1, 2], amount = 3` (অর্থাৎ `[1,1,1]` ও `[1,2]` = মোট `2` কম্বিনেশন)। কোন লুপ অর্ডারটি সঠিক?", "For unordered coin combinations (`Coin Change II`), which loop must be OUTER?"), options: [t("`coins` লুপ বাইরে, `amount` লুপ ভেতরে (`forward`)", "`for coin in coins` outer, `for s = coin..amount` inner"), t("`amount` বাইরে, `coins` ভেতরে (এটি পার্মুটেশন গুনবে!)", "`for s = 1..amount` outer, `for coin in coins` inner"), t("যেকোনো অর্ডারেই একই উত্তর", "Order doesn't matter")], correctIndex: 0, explanation: t("কয়েন বাইরে রাখলে প্রতিটি কয়েন টাইপ শুধু নির্দিষ্ট অর্ডারে যোগ হয় — তাই `[1,2]` ও `[2,1]` দুবার গোনা হয় না!", "Outer coins guarantees non-decreasing coin choice order.") },
      { id: "dsa-dp-q2", question: t("1D Rolling `0/1 Knapsack`-এ ইনার লুপ উল্টো (`W → w`) না চালালে কী ঘটে?", "In 1D rolling 0/1 Knapsack, running the capacity loop forward causes:"), options: [t("একই আইটেম একাধিকবার ব্যবহৃত হয়ে ভুল উত্তর আসে!", "Same item reused multiple times (turns into Unbounded Knapsack)!"), t("কম মেমরি লাগে", "Uses less RAM"), t("অবশ্যই সঠিক উত্তর আসে", "Still exact")], correctIndex: 0, explanation: t("বর্তমান রো-এর আপডেটেড মান আবার পড়তে না চাইলে ডান থেকে বামে লুপ চালাও।", "Sweeping backward reads strictly the previous item's row.") },
      { id: "dsa-dp-q3", question: t("`Longest Increasing Subsequence (LIS)`-এর অপ্টিমাল টাইম কমপ্লেক্সিটি কত?", "Optimal time complexity of Longest Increasing Subsequence (LIS)?"), options: [t("`O(n log n)` (`tails` অ্যারে + বাইনারি সার্চ)", "O(n log n) via patience-sorting `tails` + binary search"), t("`O(n²)`", "O(n²)"), t("`O(n log² n)`", "O(n log² n)")], correctIndex: 0, explanation: t("`tails[len]` রাখে ওই দৈর্ঘ্যের সবচেয়ে ছোট শেষ মান — যা সর্বদা সর্টেড!", "Binary searching `tails` finds the insertion index in O(log n).") },
      { id: "dsa-dp-q4", question: t("Memoization-এ `dp[i]` খালি বোঝাতে `0` সেন্টিনেল ব্যবহার করলে কখন নীরব `O(2^n)` ট্রেস বাগ হয়?", "When does using `0` as 'uncomputed' sentinel silently destroy Memoization speed?"), options: [t("যখন কোনো বৈধ স্টেটের আসল উত্তরই **`0`** (বারবার পুনরায় রিকার্শন চলবে!) — সর্বদা `-1` বা `Option` ব্যবহার করো!", "Whenever a valid subproblem evaluates to `0` — it recomputes forever!"), t("কখনোই সমস্যা হয় না", "Never"), t("শুধু ঋণাত্মক ইনপুটে", "Only negative inputs")], correctIndex: 0, explanation: t("আসল উত্তর আর ‘খালি’ আলাদা রাখতে `-1`, `None` বা আলাদা `visited` অ্যারে রাখো।", "Always pick an unreachable sentinel or `Option`.") },
      { id: "dsa-dp-q5", question: t("`Edit Distance` (`Levenshtein`) সমস্যার ২ডি স্টেট `dp[i][j]`-তে `s[i-1] != t[j-1]` হলে কয়টি ট্রানজিশন থেকে `min` নেওয়া হয়?", "In Edit Distance when characters mismatch, we take `1 + min(...)` of which 3 operations?"), options: [t("Insert (`dp[i][j-1]`), Delete (`dp[i-1][j]`), Replace (`dp[i-1][j-1]`)", "Insert, Delete, Replace"), t("Swap, Reverse, Split", "Swap, Reverse, Split"), t("শুধু Delete", "Delete only")], correctIndex: 0, explanation: t("তিনটি মৌলিক এডিট অপারেশনই ঠিক ১ কস্টে আগের ছোট সাবপ্রবলেমে নিয়ে যায়।", "Every single edit maps cleanly to one neighbor cell.") },
    ],
    furtherReading: [REF_CP_DP, REF_ROADMAP_DSA, REF_CTCI],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("DP চেনার ২টি লক্ষণ:", "2 DP hallmarks:"), terms: [{ term: "Overlapping Subproblems", meaning: t("একই সাবপ্রবলেম বারবার পুনরায় হিসাব হওয়া।", "Same subproblem solved repeatedly across branches.") }, { term: "Optimal Substructure", meaning: t("বড় সমস্যার সেরা উত্তর ছোট অংশের সেরা উত্তর থেকে গঠন করা যায়।", "Global optimum built directly from subproblem optima.") }] },
      naiveExample: { heading: t("ভুল: `-1`-এর বদলে `0` দিয়ে Memo Check", "Naive: Zero Sentinel Breaking Memoization"), intro: t("যদি কোনো স্টেটের আসল উত্তর `0` হয়, তবে `if (memo[i] != 0)` প্রতিবার মিস করে!", "Treating `0` as uncomputed quietly restores `O(2^n)`!"), lang: "c", code: `if (memo[i] != 0) return memo[i]; // recomputes every zero-answer state forever!`, output: `TLE on inputs with many zero-way states!`, whyItFailed: [t("`memset(memo, -1, sizeof(memo))` ব্যবহার করো।", "Use `-1` or `Option` for unvisited markers.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: 2D → 1D Memory Roll", "Step 1: Compress 2D Table to 1D"), explain: t("যেহেতু `dp[i]` কেবল `dp[i-1]`-এর ওপর নির্ভরশীল, পুরো `n × W` টেবিল না রেখে ১টি `W` অ্যারে রাখো!", "Space drops from `O(n*W)` to `O(W)` effortlessly."), lang: "rust", code: `// Keep single row of length target + 1`, output: `99% less memory on large N`, breakdown: [t("শুধু লুপের দিক (`rev()` vs forward) ঠিক রাখো।", "Respect backward vs forward order.")] }],
      traps: [
        { title: t("Trap 1: Forward Loop in 0/1 Knapsack", "Reusing Single Item in 0/1 DP"), severity: "crash", lang: "rust", incorrectCode: `for s in x..=target { dp[s] |= dp[s - x]; } // WRONG for 0/1!`, errorOutput: `Partition([2, 2, 1, 10]) -> wrong answer on [2], target=6`, correctCode: `for s in (x..=target).rev() { dp[s] |= dp[s - x]; }`, explanation: t("উল্টো লুপই 0/1 গ্যারান্টি।", "Always sweep backward for 0/1.") },
        { title: t("Trap 2: Coin Change `INT_MAX + 1`", "Overflow Adding 1 to Sentinel"), severity: "crash", lang: "c", incorrectCode: `dp[s] = min(dp[s], dp[s - coin] + 1); // wraps if dp[s-coin]==INT_MAX!`, errorOutput: `Returns negative coin count!`, correctCode: `/* Initialize dp[s] = amount + 1 (unreachable upper bound) */`, explanation: t("`amount + 1` নিলে কখনো ওভারফ্লো হয় না।", "Use `amount + 1` instead of `INT_MAX`.") },
        { title: t("Trap 3: `dp[0] = 0` on Counting Ways", "Zero Base Case Kills All Products/Sums"), severity: "crash", lang: "csharp", incorrectCode: `var dp = new int[amt + 1]; // forgot dp[0] = 1!`, errorOutput: `Always outputs 0 ways for every input!`, correctCode: `dp[0] = 1; // 1 empty way to make sum 0`, explanation: t("০ যোগফল বানানোর ঠিক **১টি** উপায় আছে (কিছুই না নেওয়া)।", "Empty subset gives the unique base way for sum `0`.") },
      ],
      advancedDive: { heading: t("লাইভ `/practice` ও Probes", "Live `/practice` & Probes"), intro: t("প্র্যাকটিস: **`/practice/fewest-coins-amount`**, **`/practice/house-robber-circle`**, **`/practice/partition-equal-subset`**, **`/practice/longest-common-subsequence`**, **`/practice/minimum-edit-distance`**।", "Practice: `fewest-coins-amount`, `house-robber-circle`, `partition-equal-subset`, `longest-common-subsequence`, `minimum-edit-distance`."), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** `Coin Change` বনাম `Coin Change II`। **Senior:** বড় স্ট্রিংয়ে `Edit Distance` `O(min(m,n))` স্পেসে নামাবে কীভাবে? **Staff+:** Bitmask / Tree / Digit DP কখন কাজে আসে এবং স্টেট সাইজ `2^20` পার হলে কী করবে?", "**Staff+:** When Bitmask DP (`n ≤ 20`) or Tree DP applies — and how to recognize state-space explosion early.") }], checklist: [t("`0/1` বনাম `Unbounded` লুপ দিক যাচাই।", "Verified inner loop direction."), t("বেস কেস ও নিরাপদ সেন্টিনেল (`amount+1` / `-1`)।", "Safe sentinels and base cases checked.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Partition Equal Subset Sum", "Mini Challenge: 1D 0/1 Subset Sum"), prompt: t("`/practice/partition-equal-subset` না দেখে `O(target)` স্পেসে সমাধান করো।", "Solve equal-subset partition from memory using a backward 1D DP sweep."), hint: t("মোট যোগফল বিজোড় হলে শুরুতেই `false`!", "Reject odd total sums immediately."), lang: "csharp", sampleSolution: `// Full judge tests at /practice/partition-equal-subset`, variationTwists: [{ title: t("Min Subset Diff", "Minimize |S1 - S2|"), prompt: t("সমান না হলে দুটি সাবসেটের পার্থক্য সবচেয়ে কম কত হতে পারে বের করো।", "Find largest reachable `s <= total / 2` to minimize difference.") }, { title: t("Count Subsets", "Count Target Ways"), prompt: t("`bool` নয়, কতভাবে `target` বানানো যায় তা গোনো (`+=`)।", "Switch `|=` to `+=` to count subsets.") }] },
      nextBridge: { text: t("এবার দেখো কখন ভারী DP না লাগিয়েও সরল **`O(n log n)` Greedy** কাজ করে — এবং কখন Greedy ব্যর্থ হয়!", "Next: Greedy algorithms, interval scheduling, and proving optimality via exchange arguments."), nextSlug: "dsa-greedy-intervals-exchange-proofs", nextTitle: t("Greedy & Intervals", "Greedy & Intervals") },
    },
  },

  // 8. L6-L7: Greedy, Intervals & Exchange Proofs
  {
    slug: "dsa-greedy-intervals-exchange-proofs",
    stageId: 6,
    order: 657,
    codeMode: "tri-lang",
    title: t("গ্রিডি অ্যালগরিদম, ইন্টারভাল শিডিউলিং ও Exchange Proofs", "Greedy Algorithms, Intervals & Exchange Proofs"),
    shortTitle: t("Greedy & Intervals", "Greedy & Intervals"),
    summary: t("কখন Greedy সঠিক (Activity Selection: Earliest End Time, Merge Intervals, Jump Game, Gas Station) আর কখন **কাউন্টার-এক্সাম্পলে** Greedy মারাত্মক ভুল উত্তর দেয় তা প্রমাণসহ শেখো।", "Learn when greedy beats DP (earliest-finish scheduling, interval merging, Kadane, Jump Game, Gas Station) and spot classic counterexamples where greedy fails!"),
    readMinutes: 21,
    difficulty: "Intermediate",
    prerequisites: ["dsa-dp-memo-tabulation-knapsack"],
    whyItMatters: t("ইন্টারভিউয়ে Greedy লেখা সহজ — কিন্তু **‘কেন এটাই গ্লোবালি সেরা?’** তা প্রমাণ করা এবং ভুল Greedy-কে **১টি ছোট কাউন্টার-এক্সাম্পল** দিয়ে ধরাটাই Senior/Staff সিগন্যাল!", "Writing a greedy guess is easy; proving it with an exchange argument — or disproving a bad greedy heuristic with a 3-element counterexample — separates Senior engineers."),
    mentalModel: {
      heading: t("ইন্টারভাল সর্টিং ও গ্রিডি প্রমাণ", "Sort Right, Then Prove Exchange"),
      paragraphs: [
        t("**Merge Intervals vs Non-Overlapping Intervals:** **মার্জ** করতে **`start` দিয়ে সর্ট** করো! আর সর্বোচ্চ **সংখ্যায়** নন-ওভারল্যাপিং মিটিং রাখতে **`end` দিয়ে সর্ট** করো (সবচেয়ে আগে যে মিটিং শেষ হয়, তাকেই রাখলে বাকিদের জন্য সবচেয়ে বেশি সময় বেঁচে থাকে — *Exchange Argument*)!", "**Sort Key Matters:** Sort by **`start`** to merge overlaps; sort by **`end`** (earliest finish first!) to maximize non-overlapping intervals!"),
        t("**Greedy Failure Check:** সবসময় আগে ১টি কাউন্টার-এক্সাম্পল খোঁজো! যেমন `coins = [1, 3, 4], amount = 6`: Greedy নেবে `4 + 1 + 1` (৩টি!), অথচ আসল সেরা হলো **`3 + 3` (২টি!)** — তাই Coin Change-এ DP বাধ্যতামূলক!", "**Counterexample First:** On coins `[1, 3, 4]` for `6`, greedy picks `4+1+1` (3 coins) instead of `3+3` (2 coins). Test counterexamples before trusting greedy!"),
      ],
      analogy: t("একই কনফারেন্স রুমে সবচেয়ে বেশি সংখ্যক মিটিং বসাতে চাইলে সবচেয়ে *ছোট* বা *সবার আগে শুরু* হওয়া মিটিং নয় — বরং **সবার আগে যেটা শেষ হয়** তাকে বেছে নাও, যেন রুমটা তাড়াতাড়ি খালি হয়!", "Freeing a conference room earliest always leaves strictly more room for all subsequent meetings."),
    },
    predictPuzzle: {
      prompt: t("মুদ্রা `[1, 3, 4]` দিয়ে `amount = 6` বানাতে বড় কয়েন আগে নিলে (Greedy) কয়টি কয়েন লাগবে বনাম আসল অপ্টিমাল সংখ্যা কত?", "Greedy largest-coin-first on `[1, 3, 4]` to make `6`: how many coins vs true optimum?"),
      answer: t("**Greedy = ৩টি (`4 + 1 + 1`), অপ্টিমাল DP = ২টি (`3 + 3`)!** তাই সাধারণ কয়েন সিস্টেমে কখনো Greedy ব্যবহার করবে না।", "**Greedy takes 3 (`4+1+1`), DP takes 2 (`3+3`).** Arbitrary coin sets break greedy cleanly!"),
    },
    visualizerId: "big-o",
    visualizerIntro: t("সঠিক Greedy পাওয়া গেলে সময় `O(n²)` DP থেকে `O(n)` / `O(n log n)`-এ নেমে আসে!", "Greedy shrinks multi-dimensional DP down to `O(n)` or `O(n log n)` when valid."),
    codeExample: {
      title: t("Max Non-Overlapping Intervals (Sort by End) — C / Rust / C#", "Activity Selection (Sort by End) — C / Rust / C#"),
      description: t("সর্বনিম্ন কয়টি ওভারল্যাপিং মিটিং বাদ দিলে বাকিগুলো শান্তিপূর্ণভাবে চলবে তা বের করো।", "Count minimum overlapping intervals to remove using earliest-finish greedy."),
      c: {
        code: `#include <stdio.h>
#include <stdlib.h>
typedef struct { int s, e; } Iv;
static int cmp_end(const void *a, const void *b) {
    return ((const Iv*)a)->e - ((const Iv*)b)->e;
}
static int min_removals(Iv *ivs, int n) {
    qsort(ivs, n, sizeof(Iv), cmp_end);
    int keep = 1, last_end = ivs[0].e;
    for (int i = 1; i < n; i++) {
        if (ivs[i].s >= last_end) { keep++; last_end = ivs[i].e; }
    }
    return n - keep;
}
int main(void) {
    Iv a[] = {{1,2},{2,3},{3,4},{1,3}};
    printf("remove=%d\\n", min_removals(a, 4));
    return 0;
}`,
        note: t("মনে রাখো: `cmp_end`-এ বড় মানের জন্য `(a.e > b.e) - (a.e < b.e)` আরও ওভারফ্লো-সেফ!", "Use comparison expression instead of subtraction to avoid signed overflow."),
        runCmd: "gcc -O2 -Wall greedy_iv.c -o greedy_iv && ./greedy_iv",
      },
      rust: {
        code: `fn min_removals(mut ivs: Vec<(i32, i32)>) -> usize {
    if ivs.is_empty() { return 0; }
    ivs.sort_by_key(|&(_, e)| e);
    let (mut keep, mut last_end) = (1, ivs[0].1);
    for &(s, e) in &ivs[1..] {
        if s >= last_end { keep += 1; last_end = e; }
    }
    ivs.len() - keep
}
fn main() { println!("remove={}", min_removals(vec![(1,2),(2,3),(3,4),(1,3)])); }`,
        note: t("`start` দিয়ে সর্ট করলে `[1, 100]` ঢুকে পুরো দিন নষ্ট করত!", "Sorting by `start` fails catastrophically on one giant `[1, 100]` interval."),
        runCmd: "rustc greedy_iv.rs && ./greedy_iv",
      },
      csharp: {
        code: `int MinRemovals((int s, int e)[] ivs) {
    Array.Sort(ivs, (a, b) => a.e.CompareTo(b.e));
    int keep = 1, lastEnd = ivs[0].e;
    for (int i = 1; i < ivs.Length; i++)
        if (ivs[i].s >= lastEnd) { keep++; lastEnd = ivs[i].e; }
    return ivs.Length - keep;
}
Console.WriteLine($"remove={MinRemovals([(1,2),(2,3),(3,4),(1,3)])}");`,
        note: t("`CompareTo` কখনো বিয়োগফলের ওভারফ্লো ঘটায় না।", "Prefer `.CompareTo()` over `a - b` in comparators."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("Merge → `start`, Pick Max → `end`", "Choose the Right Sort Key"), detail: t("ভুল সর্ট কী নিলে পুরো ইন্টারভাল অ্যালগরিদম ভেঙে পড়ে।", "Sort by start to merge; sort by end to maximize non-overlapping count.") },
      { title: t("আগে Counterexample খোঁজো", "Try Breaking Greedy First"), detail: t("৫ সেকেন্ডে কাউন্টার-এক্সাম্পল পেলেই সরাসরি DP-তে যাও।", "Never guess greedy without checking counterexamples (coins `[1,3,4]`, 0/1 knapsack).") },
      { title: t("Sweepline = Meeting Rooms II", "Split Starts & Ends"), detail: t("`+1` শুরুতে ও `-1` শেষে ইভেন্ট সাজালে পিক কনকারেন্ট রুম `O(n log n)`-এ বের হয়।", "Sweep-line events handle overlapping concurrency cleanly.") },
    ],
    tradeoffColumns: ["Problem", "Greedy Works?", "Why"],
    tradeoffs: [
      { label: t("Fractional Knapsack", "Fractional Knapsack"), c: t("YES", "Yes"), rust: t("Value/weight ratio", "Sort by density"), csharp: t("Can split items freely", "Divisible items") },
      { label: t("0/1 Knapsack", "0/1 Knapsack"), c: t("NO (Needs DP)", "No — DP"), rust: t("Discrete gap wastes space", "Counterexample trivial"), csharp: t("Whole items only", "Indivisible") },
    ],
    quiz: [
      { id: "dsa-gr-q1", question: t("সর্বোচ্চ সংখ্যক নন-ওভারল্যাপিং মিটিং রাখতে কোন কী দিয়ে সর্ট করা বাধ্যতামূলক?", "To maximize non-overlapping meetings, sort strictly by:"), options: [t("End time (Earliest finish first)", "End time ascending"), t("Start time", "Start time"), t("Duration", "Duration")], correctIndex: 0, explanation: t("`end` ছোট মানেই বাকি মিটিংয়ের জন্য সর্বোচ্চ ফাঁকা সময় থাকে।", "Earliest finish strictly dominates all alternatives (exchange argument).") },
      { id: "dsa-gr-q2", question: t("নিচের কোন সমস্যাটিতে Greedy **ব্যর্থ** হয়?", "Which problem breaks greedy heuristics?"), options: [t("0/1 Knapsack ও arbitrary-coin Coin Change", "0/1 Knapsack & arbitrary Coin Change"), t("Fractional Knapsack", "Fractional Knapsack"), t("Activity Selection", "Activity Selection")], correctIndex: 0, explanation: t("অবিভাজ্য আইটেম বা অ-ক্যানোনিকাল কয়েন সেটে DP বাধ্যতামূলক।", "Indivisible choices demand DP.") },
      { id: "dsa-gr-q3", question: t("C/Java/C# কম্পারেটরে `return a - b;` লিখলে কোন লুকানো ক্র্যাশ/বাগ হয়?", "What subtle bug hides in comparator `return a - b;`?"), options: [t("Signed Integer Overflow (`INT_MIN - 1` র‍্যাপ করে ভুল সর্ট অর্ডার দেয়!)", "Signed integer overflow reversing sort order!"), t("মেমরি লিক", "Memory leak"), t("কোনো বাগ নেই", "No bug")], correctIndex: 0, explanation: t("সর্বদা `CompareTo` বা `(a > b) - (a < b)` ব্যবহার করো।", "Never subtract arbitrary signed ints in comparators.") },
      { id: "dsa-gr-q4", question: t("`Gas Station` (`Fuel Station Loop`) সমস্যায় `totalTank >= 0` হলে শুরু পয়েন্ট এক পাসে কীভাবে পাওয়া যায়?", "In Gas Station, if running tank dips below 0 at index `i`, why jump `start = i + 1`?"), options: [t("`start..i`-এর কোনো মাঝের পয়েন্ট থেকেও ট্যাংক কখনো `i` পার করতে পারবে না!", "No station in `[start..i]` can pass `i` either since every prefix sum stayed `>= 0`!"), t("এলোমেলো অনুমান", "Random guess"), t("শুধু ছোট অ্যারেতে কাজ করে", "Only works for small n")], correctIndex: 0, explanation: t("এটাই O(n) গ্রিডি প্রুফ: যেকোনো সাব-স্টার্ট আরও কম বা সমান ফুয়েল নিয়ে শুরু করে।", "Prefix non-negativity eliminates the entire failed segment at once.") },
      { id: "dsa-gr-q5", question: t("`Meeting Rooms II`-এ ঠিক `[1, 5]` শেষ হওয়ার পর `[5, 8]` শুরু হলে কয়টি রুম লাগবে?", "If meeting A is `[1, 5)` and meeting B is `[5, 8)`, how many rooms are needed?"), options: [t("১টি (সমান টাইমে **end** ইভেন্ট **start**-এর আগে প্রসেস করো!)", "1 room — process end events before start on ties!"), t("২টি", "2 rooms"), t("৩টি", "3 rooms")], correctIndex: 0, explanation: t("হাফ-ওপেন ইন্টারভালে `[1,5)` শেষ হতেই রুম খালি হয়।", "Tie-break ends ahead of starts on half-open spans.") },
    ],
    furtherReading: [REF_ROADMAP_DSA, REF_CTCI],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("গ্রিডি যুক্তি:", "Proof tool:"), terms: [{ term: "Exchange Argument", meaning: t("কোনো অপ্টিমাল উত্তরের একটি পছন্দকে গ্রিডি পছন্দে বদলেও উত্তর খারাপ না হওয়া।", "Swapping one optimal choice for the greedy choice never worsens the score.") }, { term: "Sweep Line", meaning: t("ইন্টারভালগুলোকে `(time, +1/-1)` ইভেন্টে ভেঙে সর্ট করা।", "Flattening intervals into sorted start/end events.") }] },
      naiveExample: { heading: t("ভুল: সবচেয়ে ছোট Duration আগে নেওয়া!", "Naive: Shortest Meeting First"), intro: t("`[1,5], [4,6], [5,9]`-এ সবচেয়ে ছোট `[4,6]` নিলে বাকি দুটোই ব্লক হয়ে যায় (মাত্র ১টি vs ২টি!)।", "Picking `[4,6]` blocks both `[1,5]` and `[5,9]`!"), lang: "rust", code: `// Wrong key: ivs.sort_by_key(|&(s, e)| e - s);`, output: `Returns 1 meeting instead of optimal 2!`, whyItFailed: [t("সর্বদা `end` টাইম দিয়ে সর্ট করো।", "Sort strictly by finish time.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: Merge Overlapping Spans", "Step 1: Sort by Start to Merge"), explain: t("আগের শেষের চেয়ে নতুন শুরু `<=` হলে মার্জ করো (`prev.end = max(prev.end, cur.end)`)।", "Extend tail end with `max` to absorb nested spans."), lang: "csharp", code: `// if (s <= curEnd) curEnd = Math.Max(curEnd, e);`, output: `Nested [1,10] swallows [2,4] cleanly`, breakdown: [t("`max()` না দিয়ে সরাসরি `curEnd = e` লিখলে নেস্টেড ইন্টারভাল কেটে যায়!", "Always take `Math.Max(curEnd, e)`.")] }],
      traps: [
        { title: t("Trap 1: Overwriting End on Nested Interval", "Merge Interval Shrinks on Nested Span"), severity: "crash", lang: "csharp", incorrectCode: `if (s <= lastEnd) lastEnd = e; // shrinks [1,10] -> [1,4] on [2,4]!`, errorOutput: `Silently corrupts merged range [1,10]`, correctCode: `if (s <= lastEnd) lastEnd = Math.Max(lastEnd, e);`, explanation: t("ছোট ইন্টারভাল বড়টার ভেতর থাকলে শেষ মান কমতে দেওয়া যাবে না।", "Preserve outer boundary using `max`.") },
        { title: t("Trap 2: Comparator Subtraction Overflow", "`a - b` Overflow"), severity: "crash", lang: "c", incorrectCode: `return a - b; // overflows on INT_MIN vs INT_MAX!`, errorOutput: `Corrupted sort order`, correctCode: `return (a > b) - (a < b);`, explanation: t("বড় পূর্ণসংখ্যায় বিয়োগফল র‍্যাপ করে।", "Use relational comparisons.") },
        { title: t("Trap 3: Greedy Coin Change Trap", "Trusting Greedy Without Proof"), severity: "perf", lang: "rust", incorrectCode: `// Picking largest coin on [1, 3, 4], amount = 6 -> returns 3 instead of 2!`, errorOutput: `Wrong answer on non-canonical coin systems`, correctCode: `// Use DP (fewest-coins-amount) for arbitrary coin arrays`, explanation: t("অবশ্যই কাউন্টার-এক্সাম্পল চেক করো।", "Always test small counterexamples.") },
      ],
      advancedDive: { heading: t("লাইভ `/practice` ও Probes", "Live `/practice` & Probes"), intro: t("প্র্যাকটিস: **`/practice/merge-maintenance-windows`**, **`/practice/min-overlap-removals`**, **`/practice/fuel-station-loop`**, **`/practice/peak-concurrent-rooms`**।", "Practice: `merge-maintenance-windows`, `min-overlap-removals`, `fuel-station-loop`, `peak-concurrent-rooms`."), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** Merge বনাম Non-Overlapping Intervals। **Senior:** `Kadane's Algorithm` সব সংখ্যা নেগেটিভ হলেও কাজ করে কীভাবে? **Staff+:** ক্যালেন্ডার সার্ভিসে লক্ষ লক্ষ রিকারিং ইভেন্টের কনফ্লিক্ট `Interval Tree` দিয়ে কীভাবে `O(log n)`-এ ধরবে?", "**Staff+:** Use augmented Interval Trees for dynamic `O(log n)` overlap queries at scale.") }], checklist: [t("Start vs End সর্ট কী যাচাই।", "Sort key matches problem goal."), t("Counterexample দিয়ে Greedy টেস্ট করা।", "Tested counterexample.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Meeting Rooms II", "Mini Challenge: Peak Concurrent Rooms"), prompt: t("`/practice/peak-concurrent-rooms` Sweep Line অথবা Min-Heap দিয়ে সমাধান করো।", "Solve peak overlap count with sweep-line or min-heap."), hint: t("একই সময়ে end আগে প্রসেস করো!", "Sort end events before start on ties."), lang: "rust", sampleSolution: `// Full judge tests at /practice/peak-concurrent-rooms`, variationTwists: [{ title: t("Closed Intervals", "Inclusive [s, e]"), prompt: t("`[1,5]` ও `[5,8]` যদি ওভারল্যাপ ধরা হয় তবে টাই-ব্রেক কীভাবে উল্টাবে?", "Flip tie-breaker for closed intervals.") }, { title: t("Add Jump Game", "Jump Game II"), prompt: t("একই গ্রিডি ফার্দেস্ট-রিচ ইনভ্যারিয়েন্ট দিয়ে `/practice/min-hops-to-end` সমাধান করো।", "Apply BFS-greedy level windowing.") }] },
      nextBridge: { text: t("সর্বশেষ Principal টিয়ারে দেখো Segment Tree, Fenwick (BIT), KMP String Matching — এবং আমাদের B-Tree/LSM ও Consistent Hashing!", "Final Principal Tier: Segment Trees, Fenwick BIT, KMP linear string matching, plus B-Tree/LSM & Consistent Hashing."), nextSlug: "dsa-segment-fenwick-kmp-strings", nextTitle: t("Segment, Fenwick & KMP", "Segment, Fenwick & KMP") },
    },
  },

  // 9. L8-L9+: Segment Tree, Fenwick Tree (BIT), KMP & Rolling Hash
  {
    slug: "dsa-segment-fenwick-kmp-strings",
    stageId: 6,
    order: 658,
    codeMode: "tri-lang",
    title: t("অ্যাডভান্সড DSA: Segment Tree, Fenwick (BIT), KMP ও Rolling Hash", "Advanced DSA: Segment Tree, Fenwick BIT, KMP & Rolling Hash"),
    shortTitle: t("Segment, Fenwick & KMP", "Segment, Fenwick & KMP"),
    summary: t("ডাইনামিক রেঞ্জ সাম/মিন/আপডেটের জন্য **`O(log n)` Fenwick (BIT) ও Segment Tree**, আর নেস্টেড `O(n·m)` স্ট্রিং সার্চ ভেঙে **`O(n + m)` KMP Prefix Function** ও Rolling Hash (ReDoS-মুক্ত!) শেখো।", "Power dynamic range queries with O(log n) Fenwick Trees (BIT) and Segment Trees, and replace O(n·m) string search with O(n + m) KMP prefix functions and Rolling Hash."),
    readMinutes: 26,
    difficulty: "Advanced",
    prerequisites: ["dsa-greedy-intervals-exchange-proofs", "dsa-trees-bst-heaps-tries"],
    whyItMatters: t("Prefix Sum কেবল **স্ট্যাটিক** অ্যারেতে চলে — ১টি মান আপডেট করলেই `O(n)` পুনরায় বানাতে হয়! **Fenwick/Segment Tree** আপডেট ও রেঞ্জ কুয়েরি দুটোই **`O(log n)`**-এ করে। আর **KMP** কখনো টেক্সট ইনডেক্স পিছিয়ে নেয় না — তাই ওয়ার্স্ট-কেস অ্যাটাক (ReDoS/adversarial `\"aaa...b\"`) থেকে ১০০% নিরাপদ!", "Fenwick/Segment Trees power real-time telemetry aggregations and leaderboards under mutations. KMP guarantees worst-case `O(n + m)` matching immune to backtracking blowups."),
    mentalModel: {
      heading: t("বিট-ম্যাজিক (`i & -i`) ও ব্যাকট্র্যাকমুক্ত LPS টেবিল", "Bit-Trick Range Trees & Zero-Backtrack String Search"),
      paragraphs: [
        t("**Fenwick Tree / BIT (`i & -i`):** মাত্র ১৫ লাইনের কোডে **Point Update + Prefix/Range Sum** দুটোই `O(log n)`! `i += i & -i` করে ওপরের বাকেটে আপডেট, আর `i -= i & -i` করে প্রিফিক্স যোগফল! (১-indexed!)।", "**Fenwick Tree (BIT):** 1-indexed array using lowest set bit (`i & -i`) for blazingly compact `O(log n)` point updates and prefix sums."),
        t("**Segment Tree:** রেঞ্জ **`min` / `max` / `gcd` / রেঞ্জ আপডেট (Lazy Propagation)** চাইলে Fenwick-এর বদলে **Segment Tree** (`4*n` অ্যারে) নাও।", "**Segment Tree:** Generalizes range queries beyond invertible sums (`min`, `max`, `gcd`) and supports range updates via lazy propagation."),
        t("**KMP (`O(n + m)`):** প্যাটার্নের **LPS (Longest Proper Prefix = Suffix)** টেবিল আগেই বানিয়ে নাও। মিসম্যাচ হলে টেক্সট পয়েন্টার `i` কখনো পেছনে না গিয়ে শুধু প্যাটার্ন পয়েন্টার `j = lps[j - 1]`-এ ঝাঁপায়!", "**KMP Pattern Matching:** Precompute the LPS (prefix) array once. On mismatch, never backtrack the text cursor `i` — jump strictly via `j = lps[j - 1]`."),
      ],
      analogy: t("সাধারণ স্ট্রিং সার্চ `\"aaaaab\"` খুঁজতে প্রতিবার শুরুতে ফিরে যায় (`O(nm)`); কিন্তু KMP মনে রাখে ‘শেষ ৪টি অক্ষর তো আগেই মিলে আছে!’ — তাই কখনো পেছনে তাকায় না!", "KMP reuses already-matched prefixes instead of resetting the search cursor back to square one."),
    },
    predictPuzzle: {
      prompt: t("`text = \"a\" × 100,000` আর `pattern = \"a\" × 50,000 + \"b\"` হলে **Naive substring search** বনাম **KMP** কয়টি অক্ষর তুলনা করবে?", "Matching `\"a\"*50k + \"b\"` inside `\"a\"*100k`: roughly how many comparisons for Naive vs KMP?"),
      answer: t("**Naive: ~`2.5 × 10^9` (প্রায় TLE / DoS!), KMP: মাত্র ~`2 × 10^5` (`O(n + m)`)!** এ জন্যই টেক্সট এডিটর ও সিকিউরিটি স্ক্যানার ব্যাকট্র্যাকমুক্ত অ্যালগরিদম চায়।", "**Naive: ~2.5 billion comparisons. KMP: ~200,000 (`O(n + m)` strictly)!**"),
    },
    visualizerId: "big-o",
    visualizerIntro: t("`O(n·m)` ওয়ার্স্ট-কেস স্পাইক বনাম `O(n + m)` ও `O(log n)` গ্রোথের ব্যবধান দেখো।", "See why guaranteed worst-case bounds defeat adversarial inputs."),
    codeExample: {
      title: t("Fenwick Tree (BIT) & KMP Prefix Function — C / Rust / C#", "Fenwick BIT + KMP LPS — C / Rust / C#"),
      description: t("১৫ লাইনের `O(log n)` BIT ও `O(n + m)` KMP সার্চ।", "Compact 1-indexed BIT and linear KMP matcher."),
      c: {
        code: `#include <stdio.h>
static int bit[17], N = 8;
static void bit_add(int i, int d) { for (; i <= N; i += i & -i) bit[i] += d; }
static int bit_sum(int i) { int s = 0; for (; i > 0; i -= i & -i) s += bit[i]; return s; }
int main(void) {
    bit_add(1, 3); bit_add(3, 5); bit_add(6, 2);
    printf("sum[1..6]=%d sum[3..6]=%d\\n", bit_sum(6), bit_sum(6) - bit_sum(2));
    return 0;
}`,
        note: t("BIT সর্বদা **1-indexed** (`i = 0` দিলে `i & -i == 0` → অসীম লুপ!)।", "Never pass index `0` to `bit_add` — it loops infinitely!"),
        runCmd: "gcc -O2 -Wall fenwick.c -o fenwick && ./fenwick",
      },
      rust: {
        code: `fn build_lps(p: &[u8]) -> Vec<usize> {
    let mut lps = vec![0; p.len()];
    let mut len = 0;
    for i in 1..p.len() {
        while len > 0 && p[i] != p[len] { len = lps[len - 1]; }
        if p[i] == p[len] { len += 1; lps[i] = len; }
    }
    lps
}
fn kmp_find(text: &[u8], pat: &[u8]) -> Option<usize> {
    let lps = build_lps(pat); let mut j = 0;
    for (i, &ch) in text.iter().enumerate() {
        while j > 0 && ch != pat[j] { j = lps[j - 1]; }
        if ch == pat[j] { j += 1; if j == pat.len() { return Some(i + 1 - j); } }
    }
    None
}
fn main() { println!("{:?}", kmp_find(b"ababcabcabababd", b"ababd")); }`,
        note: t("টেক্সট ইনডেক্স `i` একবারও পেছনে যায় না!", "Text cursor `i` advances strictly forward."),
        runCmd: "rustc kmp.rs && ./kmp",
      },
      csharp: {
        code: `int[] BuildLps(string p) {
    var lps = new int[p.Length]; int len = 0;
    for (int i = 1; i < p.Length; i++) {
        while (len > 0 && p[i] != p[len]) len = lps[len - 1];
        if (p[i] == p[len]) lps[i] = ++len;
    }
    return lps;
}
Console.WriteLine(string.Join(",", BuildLps("ababd")));`,
        note: t("মাল্টি-প্যাটার্ন ম্যাচিংয়ে KMP + Trie মিলে হয় **Aho-Corasick**!", "Combining Trie + KMP failure links yields Aho-Corasick."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("BIT সর্বদা `1-indexed`", "1-Indexed Fenwick Trees"), detail: t("`0` দিলে `0 & 0 == 0` অসীম লুপে হ্যাং করে!", "Always shift input indices by `+1` before calling `add()`.") },
      { title: t("`min/max` → Segment Tree", "Non-Invertible → SegTree"), detail: t("Fenwick শুধু বিয়োগযোগ্য সাম/XOR-এ চলে; `min/max`-এ Segment Tree।", "Prefix subtraction fails on `min`/`max` ranges.") },
      { title: t("KMP = Backtrack-Free", "Guaranteed O(n + m)"), detail: t("অ্যাডভার্সারিয়াল `\"aaaa...b\"` ইনপুটেও সম্পূর্ণ নিরাপদ।", "Defeats worst-case naive matching blowups.") },
    ],
    tradeoffColumns: ["Structure", "Update / Query", "Best Fit"],
    tradeoffs: [
      { label: t("Prefix Sum", "Prefix Sum"), c: t("O(n) / O(1)", "O(n) / O(1)"), rust: t("Static immutable arrays", "Zero mutations"), csharp: t("Fails on frequent updates", "Static only") },
      { label: t("Fenwick Tree (BIT)", "Fenwick BIT"), c: t("O(log n) / O(log n)", "O(log n) / O(log n)"), rust: t("Invertible sums / XOR", "Small memory (1×n)"), csharp: t("Range min/max hard", "Invertible ops only") },
      { label: t("Segment Tree + Lazy", "Segment Tree"), c: t("O(log n) / O(log n)", "O(log n) / O(log n)"), rust: t("Min/max/gcd/range updates", "Most general"), csharp: t("4×n array size", "Slightly more code") },
    ],
    quiz: [
      { id: "dsa-sf-q1", question: t("Fenwick Tree (BIT)-এ `bit_add(0, 5)` কল করলে কী ঘটে?", "What happens if you call `bit_add(0, 5)` on a Fenwick Tree?"), options: [t("অসীম লুপ! কারণ `0 & -0 == 0` হওয়ায় `i` কখনো বাড়ে না!", "Infinite loop — `0 + (0 & -0)` stays `0` forever!"), t("স্বয়ংক্রিয়ভাবে ইনডেক্স `1`-এ যায়", "Auto-shifts to 1"), t("O(1)-এ রিটার্ন করে", "No-op")], correctIndex: 0, explanation: t("সর্বদা `1`-indexed রাখো (`i + 1` পাঠাও)।", "Fenwick trees are strictly 1-indexed.") },
      { id: "dsa-sf-q2", question: t("ডাইনামিক অ্যারেতে **Point Update + Range `min(l, r)`** চাই — কোনটি বেছে নেবে?", "Dynamic array needing both point updates and range `min(l, r)`?"), options: [t("Segment Tree", "Segment Tree"), t("Prefix Sum", "Prefix Sum"), t("Standard Fenwick Tree", "Vanilla Fenwick Tree")], correctIndex: 0, explanation: t("`min` ইনভার্টিবল নয় (`prefix(r) - prefix(l-1)` অসম্ভব) — তাই Segment Tree।", "Non-invertible aggregates need Segment Trees.") },
      { id: "dsa-sf-q3", question: t("KMP-তে মিসম্যাচ হলে `j` কে `0` না করে **`lps[j - 1]`**-এ পাঠানো হয় কেন?", "Why does KMP reset `j = lps[j - 1]` instead of `0` on mismatch?"), options: [t("আগে মিলে যাওয়া দীর্ঘতম proper prefix = suffix পুনর্ব্যবহার করে টেক্সট `i` না পিছিয়ে চালাতে!", "Reuses the longest matched prefix-suffix border without backtracking `i`!"), t("অ্যালফাবেট ছোট করতে", "Shrinks alphabet"), t("কোনো পার্থক্য নেই", "Same as 0")], correctIndex: 0, explanation: t("এতে প্রতিটি ক্যারেক্টারের জন্য টেক্সট কার্সর শুধু সামনেই যায় (`O(n+m)`)।", "Border reuse eliminates redundant re-scanning.") },
      { id: "dsa-sf-q4", question: t("Rolling Hash (Rabin-Karp) প্রোডাকশনে কোলিশন ঠেকাতে হ্যাশ মিলে গেলে কী করা বাধ্যতামূলক?", "In Rabin-Karp rolling hash, what must happen when two window hashes collide equal?"), options: [t("সরাসরি আসল স্ট্রিং ক্যারেক্টার-বাই-ক্যারেক্টার মিলিয়ে নিশ্চিত করা (বা ডাবল-হ্যাশ)!", "Verify characters directly (or use double-hashing) to reject false positives!"), t("হ্যাশ মিললেই চোখ বন্ধ করে match রিটার্ন", "Assume exact match blindly"), t("প্যাটার্ন উল্টে দাও", "Reverse pattern")], correctIndex: 0, explanation: t("মডুলো হ্যাশে ভিন্ন স্ট্রিংয়ের হ্যাশও সমান হতে পারে (Birthday paradox)।", "Rolling hashes trade exact equality for fast filtering.") },
      { id: "dsa-sf-q5", question: t("`n`-সাইজের অ্যারের Segment Tree-র জন্য সাধারণত **`4 * n`** সাইজ নেওয়া হয় কেন?", "Why allocate `4 * n` slots for an array-backed recursive Segment Tree?"), options: [t("`n` ২-এর ঘাত না হলে শেষ লেভেলের ফাঁকা চাইল্ড ইনডেক্স `2*n` ছাড়িয়ে `4*n`-এর মধ্যে নিরাপদে থাকে!", "Worst-case non-power-of-two `n` safely stays within `< 4*n`!"), t("মেমরি ডাবল করতে", "Only convention"), t("কোনো কারণ নেই", "Random guess")], correctIndex: 0, explanation: t("আগের ঘাত `2^(ceil(log2 n)+1) < 4*n` — তাই ওভারফ্লো হয় না।", "Tight upper bound for heap-indexed binary segment trees.") },
    ],
    furtherReading: [REF_CP_SEGTREE, REF_CP_KMP, REF_ROADMAP_DSA],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি মূল শব্দ:", "Key terms:"), terms: [{ term: "LPS / Prefix Function", meaning: t("`p[0..i]`-এর দীর্ঘতম proper prefix যা suffix-ও বটে।", "Length of longest proper border of prefix `p[0..i]`.") }, { term: "Lazy Propagation", meaning: t("Segment Tree-তে রেঞ্জ আপডেট পেন্ডিং ট্যাগ রেখে প্রয়োজনের সময় নিচে ঠেলা।", "Deferring range updates to child nodes until queried.") }, { term: "Lowest Set Bit", meaning: t("`i & -i` — Two's complement-এ সবচেয়ে ডানের `1` বিটটি আলাদা করে।", "Isolates the least significant set bit cleanly.") }] },
      naiveExample: { heading: t("ভুল: Lazy Tag পুশ না করেই চাইল্ড রিড করা!", "Naive: Forgetting `push_lazy()` Before Descending"), intro: t("পেন্ডিং রেঞ্জ আপডেট নিচে না ঠেলে সরাসরি চাইল্ডে গেলে পুরোনো ভুল মান রিটার্ন হয়!", "Querying children before propagating lazy tags returns stale answers."), lang: "c", code: `/* Query enters child node while parent->lazy != 0! */`, output: `Stale outdated range sum returned!`, whyItFailed: [t("প্রতিটি রিকার্সিভ ভিজিটের আগে `push_lazy(node)` কল করো।", "Always propagate pending lazy tags before branching.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: BIT Range Sum `[l, r]`", "Step 1: Range Sum Via Two Prefixes"), explain: t("`sum(l, r) = prefix(r) - prefix(l - 1)` — ১-indexed।", "Simple difference of two O(log n) prefixes."), lang: "rust", code: `// fn range_sum(l: usize, r: usize) -> i64 { prefix(r) - prefix(l - 1) }`, output: `O(log n) dynamic range queries`, breakdown: [t("ডাইনামিক লিডারবোর্ড ও রিয়েল-টাইম র‍্যাংক কাউন্টে দারুণ।", "Powers dynamic order-statistics and leaderboards.")] }],
      traps: [
        { title: t("Trap 1: Fenwick Index `0` Hang", "Infinite Loop at Index 0"), severity: "crash", lang: "c", incorrectCode: `for (int i = 0; i <= n; i += i & -i) bit[i] += val;`, errorOutput: `Process hangs at 100% CPU forever!`, correctCode: `for (int i = idx + 1; i <= n; i += i & -i) bit[i] += val;`, explanation: t("সর্বদা `1`-indexed রাখো।", "Shift 0-based indices by +1.") },
        { title: t("Trap 2: Segment Tree Size `2*n` Crash", "Out-of-Bounds Recursive SegTree"), severity: "crash", lang: "csharp", incorrectCode: `int[] tree = new int[2 * n]; // works only for iterative, crashes recursive!`, errorOutput: `IndexOutOfRangeException when n = 10`, correctCode: `int[] tree = new int[4 * n];`, explanation: t("রিকার্সিভ সেগমেন্ট ট্রিতে `4 * n` বাধ্যতামূলক।", "Use `4 * n` for recursive binary layout.") },
        { title: t("Trap 3: Single-Mod Rolling Hash Collision", "Unverified Hash Equality"), severity: "security", lang: "rust", incorrectCode: `if win_hash == pat_hash { return true; } // Birthday collision!`, errorOutput: `False-positive substring match on crafted input`, correctCode: `if win_hash == pat_hash && &text[i..i+m] == pat { return true; }`, explanation: t("কোলিশন-প্রতিরোধে ক্যারেক্টার ভেরিফাই বা ডাবল হ্যাশ ব্যবহার করো।", "Always verify exact equality on hash match.") },
      ],
      advancedDive: { heading: t("সিস্টেমস ব্রিজে যাও: B-Tree, LSM & Consistent Hashing", "Bridge to Production Systems"), intro: t("এই লেসনের ঠিক পরেই আছে আমাদের ২টি প্রোডাকশন স্ট্রাকচার: **`btree-vs-lsm-wal`** এবং **`consistent-hashing-ring`**।", "Continue to **`btree-vs-lsm-wal`** and **`consistent-hashing-ring`** to see DSA at distributed scale."), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** `BIT` বনাম `Segment Tree`। **Senior:** বড় লগ ফাইলে ১০,০০০ ব্যানড ওয়ার্ড এক পাসে খুঁজবে কীভাবে (**Aho-Corasick**!)? **Staff+:** Regex ইঞ্জিনে ব্যাকট্র্যাকিং ReDoS আটকাতে RE2/NFA স্টেট-মেশিন ব্যবহার করা হয় কেন?", "**Staff+:** Aho-Corasick for multi-pattern scanning; RE2 linear-time NFA prevents ReDoS outages.") }], checklist: [t("BIT `1-indexed` যাচাই।", "1-indexed BIT verified."), t("SegTree `4*n` ও lazy push চেক।", "SegTree sizing & lazy push checked.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Dynamic Range Sum", "Mini Challenge: Fenwick BIT + KMP"), prompt: t("একটি অ্যারেতে `add(i, delta)` ও `sum(l, r)` (`O(log n)`) লিখে র‍্যান্ডম টেস্টে brute-force-এর সাথে ১০০% মিল প্রমাণ করো।", "Differential-test your Fenwick BIT against a naive loop over 500 random updates."), hint: t("১-indexed রাখতে ভুলবে না (`idx + 1`)।", "Always wrap internal indices with `+ 1`."), lang: "rust", sampleSolution: `// See Micro-Build: mb-dsa-fenwick-kmp`, variationTwists: [{ title: t("Inversion Count", "Count Inversions"), prompt: t("Fenwick Tree দিয়ে `O(n log n)` সময়ে একটি অ্যারের ইনভার্শন কাউন্ট বের করো।", "Count pairs `(i < j, a[i] > a[j])` via coordinate-compressed BIT.") }, { title: t("Find All KMP Matches", "Non-Stop Overlapping Match"), prompt: t("প্রথম ম্যাচে থেমে না গিয়ে `j = lps[j - 1]` দিয়ে সব ওভারল্যাপিং ম্যাচ বের করো।", "Collect every overlapping occurrence in `O(n + m)`.") }] },
      nextBridge: { text: t("এবার দেখো প্রোডাকশন ডেটাবেস কীভাবে ডিস্কে B-Tree ও LSM-Tree দিয়ে কোটি কোটি কী-ভ্যালু রাখে!", "Next: see how real storage engines implement B-Trees, LSM-Trees, and WALs on disk."), nextSlug: "btree-vs-lsm-wal", nextTitle: t("B-Tree vs LSM-Tree & WAL", "B-Tree vs LSM-Tree & WAL") },
    },
  },
];
