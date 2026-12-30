import type { BiText, LessonData, ReadingRef } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

const REF_ALGS_UF: ReadingRef = { title: "Algorithms 4e — Section 1.5 Union-Find", author: "Sedgewick & Wayne (Princeton)", section: t("Weighted Quick-Union & Path Compression", "Weighted Quick-Union & Path Compression"), isFree: true, url: "https://algs4.cs.princeton.edu/15uf" };
const REF_ALGS_PQ: ReadingRef = { title: "Algorithms 4e — Section 2.4 Priority Queues", author: "Sedgewick & Wayne (Princeton)", section: t("Binary Heaps & Heapsort", "Binary Heaps & Heapsort"), isFree: true, url: "https://algs4.cs.princeton.edu/24pq" };
const REF_ALGS_DIGRAPH: ReadingRef = { title: "Algorithms 4e — Section 4.2 Directed Graphs", author: "Sedgewick & Wayne (Princeton)", section: t("Topological Sort & SCC", "Topological Sort & SCC"), isFree: true, url: "https://algs4.cs.princeton.edu/42digraph" };
const REF_ALGS_SP: ReadingRef = { title: "Algorithms 4e — Section 4.4 Shortest Paths", author: "Sedgewick & Wayne (Princeton)", section: t("Dijkstra & Bellman-Ford", "Dijkstra & Bellman-Ford"), isFree: true, url: "https://algs4.cs.princeton.edu/44sp" };
const REF_ALGS_TRIE: ReadingRef = { title: "Algorithms 4e — Section 5.2 Tries", author: "Sedgewick & Wayne (Princeton)", section: t("R-way Tries & Ternary Search Tries", "R-way Tries & Ternary Search Tries"), isFree: true, url: "https://algs4.cs.princeton.edu/52trie" };
const REF_CP_DSU: ReadingRef = { title: "Disjoint Set Union — CP-Algorithms", author: "CP-Algorithms", section: t("Path Compression + Union by Rank", "Path Compression + Union by Rank"), isFree: true, url: "https://cp-algorithms.com/data_structures/disjoint_set_union.html" };
const REF_CP_DIJKSTRA: ReadingRef = { title: "Dijkstra Algorithm — CP-Algorithms", author: "CP-Algorithms", section: t("Sparse Priority Queue Implementation", "Sparse Priority Queue Implementation"), isFree: true, url: "https://cp-algorithms.com/graph/dijkstra.html" };
const REF_CTCI: ReadingRef = { title: "Cracking the Coding Interview (Local EBooks Vault)", author: "Gayle Laakmann McDowell", section: t("708 pp — Trees, Graphs, Sorting & Backtracking", "708 pp — Trees, Graphs, Sorting & Backtracking"), isFree: false };

export const DSA_PART2_LESSONS: LessonData[] = [
  // 4. L3: Binary Search, Sorting & Backtracking
  {
    slug: "dsa-binary-search-sorting-backtracking",
    stageId: 6,
    order: 653,
    codeMode: "tri-lang",
    title: t("বাইনারি সার্চ (Answer Space), সর্টিং ও ব্যাকট্র্যাকিং", "Binary Search on Answer, Sorting & Backtracking"),
    shortTitle: t("Binary Search, Sort & Backtrack", "Binary Search, Sort & Backtrack"),
    summary: t("`mid = lo + (hi - lo) / 2` ওভারফ্লো-সেফ সার্চ, Answer Space Binary Search, Merge/Quick/Counting Sort স্থিতিশীলতা ও Pruned Backtracking শিখো।", "Master overflow-safe binary search, monotonic answer spaces, Merge/Quick/TimSort/Counting stability trade-offs, and pruned backtracking."),
    readMinutes: 24,
    difficulty: "Intermediate",
    prerequisites: ["dsa-linked-list-stack-monotonic-queue"],
    whyItMatters: t("Google ও Amazon ইন্টারভিউয়ে কেবল ‘সর্টেড অ্যারে খোঁজা’ নয় — **‘সর্বনিম্ন কার্যকর স্পিড কত?’ (Binary Search on Answer)** এবং সঠিক সর্ট স্থিতিশীলতা (`Stability`) বারবার জিজ্ঞেস করা হয়!", "Binary Search on Answer unlocks hard optimization questions (`Koko Eating Bananas`, `Split Array Largest Sum`), while sorting stability and worst-case bounds prevent production latency cliffs."),
    mentalModel: {
      heading: t("মনোটোনিক `FFFFTTTT` → প্রথম `T` খোঁজো", "Find the Boundary in `FFFFTTTT`"),
      paragraphs: [
        t("**Binary Search on Answer:** কোনো সমস্যার ‘সম্ভব কি না’ চেক ফাংশন `can(x)` যদি `false, false, true, true` প্যাটার্নে চলে, তবে `x`-এর রেঞ্জের ওপর সরাসরি বাইনারি সার্চ চালিয়ে **সর্বনিম্ন বৈধ উত্তর** বের করো (`O(n log RANGE)`)!", "**Binary Search on Answer:** Whenever feasibility `can(x)` flips monotonically (`false → true`), binary search the answer space directly!"),
        t("**Sorting Trade-offs (Merge vs Quick vs Counting):** Merge Sort গ্যারান্টিড **`O(n log n)` ও Stable** (`O(n)` extra space); Quick Sort ইন-প্লেস দ্রুত কিন্তু বাজে পিভটে **`O(n²)`**; Counting/Radix Sort সীমিত রেঞ্জে **`O(n + k)`**! (Rust/Python/Java ব্যবহার করে **TimSort / pdqsort** হাইব্রিড!)।", "**Sorting Reality:** Merge Sort is stable & guaranteed `O(n log n)`; naive Quicksort hits `O(n²)` on sorted data (real stdlibs use IntroSort/pdqsort/TimSort). Counting/Radix breaks the `n log n` comparison barrier for bounded integer keys."),
        t("**Backtracking (`Choose → Explore → Undo`):** Subsets, Permutations, N-Queens ও Sudoku-তে অবৈধ শাখায় ঢোকার আগেই ছাঁটাই (**Pruning**) না করলে এক্সপোনেনশিয়াল সময় লাগে।", "**Backtracking:** Explore decision trees via choose-explore-undo; prune invalid branches immediately to shrink search space massively."),
      ],
      analogy: t("‘কোন সর্বনিম্ন গতির ইন্টারনেটে ২ ঘণ্টার সিনেমা ১ সেকেন্ডও বাফার ছাড়া চলবে?’ — প্রতিটি স্পিড একে একে না দেখে মাঝখানের স্পিড পরীক্ষা করে রেঞ্জ অর্ধেক করো = **Binary Search on Answer**!", "Guessing the minimum bandwidth needed for buffer-free streaming by halving the speed range is classic Binary Search on Answer."),
    },
    predictPuzzle: {
      prompt: t("২০ বছর ধরে লক্ষ লক্ষ প্রোগ্রামে `int mid = (low + high) / 2;` চলেছে — কিন্তু `low = 1,500,000,000` ও `high = 2,000,000,000` দিলে ৩২-বিট `int`-এ কী ঘটবে?", "Why famously did `int mid = (low + high) / 2;` hide a latent bug in Java's official JDK `Arrays.binarySearch` for 9 years?"),
      answer: t("**Signed Integer Overflow!** `1.5B + 2.0B = 3.5B > 2.147B (INT_MAX)` → নেগেটিভ `mid` → ক্র্যাশ! সঠিক সূত্র: **`low + (high - low) / 2`**।", "**Signed 32-bit overflow!** `low + high` wraps negative above `2^31 - 1`, crashing array indexing. Always write **`low + (high - low) / 2`**."),
    },
    visualizerId: "big-o",
    visualizerIntro: t("সর্টিংয়ের `O(n log n)` বনাম বাবল/নেস্টেড `O(n²)` ও ব্যাকট্র্যাকিংয়ের `O(2^n)` তুলনা দেখো।", "Compare `O(log n)`, `O(n log n)`, `O(n²)`, and `O(2^n)` scaling behavior."),
    codeExample: {
      title: t("Overflow-Safe Lower Bound (First True) — C / Rust / C#", "Binary Search on Answer (`lower_bound`) — C / Rust / C#"),
      description: t("সর্বনিম্ন যে ব্যাচ স্পিড `rate`-এ কাজ `limit` সময়ে শেষ হয় তা `O(n log M)`-এ বের করো।", "Find minimum feasible rate `k` such that total batches fit within `h` hours."),
      c: {
        code: `#include <stdio.h>
static int can_finish(const int *p, int n, int speed, long limit) {
    long hrs = 0;
    for (int i = 0; i < n; i++) hrs += (p[i] + speed - 1) / speed;
    return hrs <= limit;
}
static int min_speed(const int *p, int n, long limit) {
    int lo = 1, hi = 1000000;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2; /* overflow-safe! */
        if (can_finish(p, n, mid, limit)) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}
int main(void) {
    int piles[] = {3, 6, 7, 11};
    printf("min_speed=%d\\n", min_speed(piles, 4, 8));
    return 0;
}`,
        note: t("`lo < hi` ও `hi = mid` প্যাটার্নে কখনো ইনফিনিট লুপ হয় না!", "`lo < hi` with `hi = mid` converges cleanly onto the first `true`."),
        runCmd: "gcc -O2 -Wall bs_ans.c -o bs_ans && ./bs_ans",
      },
      rust: {
        code: `fn min_speed(piles: &[i32], limit: i64) -> i32 {
    let (mut lo, mut hi) = (1, *piles.iter().max().unwrap());
    while lo < hi {
        let mid = lo + (hi - lo) / 2;
        let hrs: i64 = piles.iter().map(|&x| ((x as i64) + mid as i64 - 1) / mid as i64).sum();
        if hrs <= limit { hi = mid; } else { lo = mid + 1; }
    }
    lo
}
fn main() { println!("min_speed={}", min_speed(&[3, 6, 7, 11], 8)); }`,
        note: t("`(x + mid - 1) / mid` হলো integer ceiling division — ফ্লোট রাউন্ডিং বাগমুক্ত!", "Integer ceiling avoids floating-point precision loss."),
        runCmd: "rustc bs_ans.rs && ./bs_ans",
      },
      csharp: {
        code: `int MinSpeed(int[] piles, long limit) {
    int lo = 1, hi = piles.Max();
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        long hrs = 0;
        foreach (var x in piles) hrs += (x + mid - 1L) / mid;
        if (hrs <= limit) hi = mid; else lo = mid + 1;
    }
    return lo;
}
Console.WriteLine($"min_speed={MinSpeed([3, 6, 7, 11], 8)}");`,
        note: t("বড় ইনপুটে `hrs` অবশ্যই `long` রাখো যাতে যোগফল ওভারফ্লো না হয়।", "Use `long` for accumulated hours."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("`lo + (hi - lo) / 2`", "Overflow-Safe Midpoint"), detail: t("JDK-তেও `(lo + hi) / 2` ৯ বছর লুকিয়ে ছিল!", "Always subtract before halving.") },
      { title: t("Stability মনে রাখো", "Know Sort Stability"), detail: t("আগে নাম তারপর বয়স দিয়ে সর্ট করতে স্ট্যাবল সর্ট (Merge/TimSort) অপরিহার্য।", "Multi-key sorting requires stable sorts or compound comparators.") },
      { title: t("Backtracking = Prune Early", "Prune Before Recursing"), detail: t("অবৈধ পথের শুরুতেই `return` করলে সময় `100×` পর্যন্ত কমে।", "Pruning beats checking validity strictly at leaves.") },
    ],
    tradeoffColumns: ["Algorithm", "Worst-Case Time", "Stable / Space"],
    tradeoffs: [
      { label: t("Merge Sort / TimSort", "Merge / TimSort"), c: t("O(n log n)", "O(n log n)"), rust: t("Yes (Stable)", "Stable"), csharp: t("O(n) extra buffer", "O(n) space") },
      { label: t("QuickSort (naive pivot)", "QuickSort (naive)"), c: t("O(n^2) on sorted!", "O(n^2) worst"), rust: t("No (Unstable)", "Unstable"), csharp: t("O(log n) stack; use pdqsort!", "Use random/pdqsort pivot") },
      { label: t("Counting / Radix Sort", "Counting / Radix"), c: t("O(n + k)", "O(n + k)"), rust: t("Yes (Stable)", "Stable"), csharp: t("Only bounded integer keys", "Fails if key range k huge") },
    ],
    quiz: [
      { id: "dsa-bs-q1", question: t("`lo = 1,500,000,000`, `hi = 2,000,000,000` হলে 32-bit `int` ভাষায় কোনটি নিরাপদ midpoint?", "Which midpoint formula avoids 32-bit signed overflow?"), options: [t("`lo + (hi - lo) / 2`", "`lo + (hi - lo) / 2`"), t("`(lo + hi) / 2`", "`(lo + hi) / 2`"), t("`lo * 2 - hi`", "`lo * 2 - hi`")], correctIndex: 0, explanation: t("`hi - lo` কখনোই সীমা ছাড়ায় না — তাই `lo + (hi - lo) / 2` সবসময় নিরাপদ।", "Subtracting first keeps intermediate values in bounds.") },
      { id: "dsa-bs-q2", question: t("ই-কমার্স টেবিলে প্রথমে ‘Date’ তারপর ‘Price’ দিয়ে সর্ট করলে সমান Price-এর আইটেমগুলো Date অর্ডার হারাবে না কোন সর্টে?", "Which sort preserves prior Date order when re-sorting by Price?"), options: [t("Merge Sort / TimSort (Stable Sort)", "Stable sort (Merge / TimSort)"), t("Unstable Heap Sort", "Heap Sort"), t("Naive QuickSort", "Unstable QuickSort")], correctIndex: 0, explanation: t("Stable sort সমান কী-গুলোর পূর্ববর্তী আপেক্ষিক ক্রম অক্ষুণ্ণ রাখে।", "Stability guarantees equal-key relative order is preserved.") },
      { id: "dsa-bs-q3", question: t("প্রায়-সর্টেড অ্যারেতে ফিক্সড-ফার্স্ট-পিভট QuickSort চালালে কী হয়?", "What happens with naive first-element-pivot QuickSort on an already-sorted array?"), options: [t("প্রতিটি পার্টিশন `1` ও `n-1` হয়ে `O(n²)` ও Stack Overflow!", "Degenerates to `O(n²)` time and deep recursion!"), t("`O(n)`-এ শেষ হয়", "Finishes in O(n)"), t("সর্বদা `O(n log n)`", "Always O(n log n)")], correctIndex: 0, explanation: t("বাস্তব লাইব্রেরি (C++ `std::sort`, Rust `sort_unstable`) এ জন্যই IntroSort/pdqsort ব্যবহার করে।", "Randomized pivot, median-of-3, or pdqsort eliminates sorted-input blowups.") },
      { id: "dsa-bs-q4", question: t("Backtracking-এ `path.push(x); dfs();` করার পর **`path.pop();`** ভুলে গেলে কী ঘটে?", "In backtracking, forgetting `path.pop()` after the recursive call causes what?"), options: [t("আগের শাখার উপাদানগুলো পরের সব কম্বিনেশনে ঢুকে ভুল/অতি-দীর্ঘ উত্তর তৈরি করে!", "Sibling branches inherit stale choices, corrupting outputs!"), t("শুধু সময় ১% বাড়ে", "1% slower only"), t("স্বয়ংক্রিয়ভাবে ঠিক থাকে", "No effect")], correctIndex: 0, explanation: t("Shared mutable state অবশ্যই `undo (pop)` করে পরিষ্কার করতে হবে।", "Always undo state changes right after returning from recursion.") },
      { id: "dsa-bs-q5", question: t("Binary Search `while (lo < hi)` লুপে `mid = lo + (hi - lo) / 2` নিয়ে `lo = mid;` লিখলে `lo = 4, hi = 5` হলে কী ঘটে?", "Why does `lo = mid` with floor midpoint cause an infinite loop when `lo = 4, hi = 5`?"), options: [t("`mid = 4` হয় → `lo = 4` বদলায় না → অসীম লুপ!", "Floor midpoint equals `lo` forever → infinite loop!"), t("সাথে সাথে রিটার্ন করে", "Exits cleanly"), t("Stack overflow", "Stack overflow")], correctIndex: 0, explanation: t("`lo = mid` চাইলে `mid = lo + (hi - lo + 1) / 2` (ceiling) নাও; নইলে `hi = mid; lo = mid + 1;` ব্যবহার করো।", "Pair `lo = mid` strictly with upper-mid ceiling rounding.") },
    ],
    furtherReading: [{ title: "Data Structures & Algorithms Roadmap", author: "roadmap.sh", section: t("Search, Sort & Recursion", "Search, Sort & Recursion"), isFree: true, url: "https://roadmap.sh/datastructures-and-algorithms" }, REF_CTCI],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি কী-কনসেপ্ট:", "Core concepts:"), terms: [{ term: "Stability", meaning: t("সমান মানের আইটেম সর্টের আগে যে ক্রমে ছিল পরেও সেই ক্রমে থাকা।", "Preserving relative order among equal keys.") }, { term: "Pruning", meaning: t("অসম্ভব ব্যাকট্র্যাকিং শাখা শুরুতেই কেটে দেওয়া।", "Cutting doomed decision-tree branches early.") }, { term: "Monotonic Predicate", meaning: t("একবার `true` হলে পরের সব বড় মানেও `true` থাকা।", "Boolean check flipping at most once across a range.") }] },
      naiveExample: { heading: t("ভুল: `(lo + hi) / 2` ও Unpruned Permutations", "Naive: Overflowing Midpoint & Full Brute Force"), intro: t("বড় ইনডেক্স ও `N = 15` পার্মুটেশনে নাভাল কোড ক্র্যাশ/টাইমআউট করে।", "Naive midpoint overflows; unpruned backtracking explodes."), lang: "c", code: `int mid = (lo + hi) / 2; // overflows when lo + hi > INT_MAX`, output: `Negative array index crash!`, whyItFailed: [t("সর্বদা `lo + (hi - lo) / 2` লেখো।", "Subtract before dividing.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: Lower vs Upper Bound", "Step 1: Template for First True"), explain: t("যে কোনো `FFFFTTTT` রেঞ্জে `lo < hi`, `mid = lo + (hi-lo)/2`, `if (ok) hi=mid; else lo=mid+1;`!", "One unified template eliminates off-by-one bugs."), lang: "rust", code: `// while lo < hi { let m = lo + (hi - lo) / 2; if ok(m) { hi = m; } else { lo = m + 1; } }`, output: `Converges to exact first true value`, breakdown: [t("লুপ শেষে `lo === hi`।", "Post-condition: `lo == hi`.")] }],
      traps: [
        { title: t("Trap 1: Binary Search Infinite Loop", "Infinite Loop on `lo = mid`"), severity: "crash", lang: "csharp", incorrectCode: `int m = lo + (hi - lo) / 2; if (ok(m)) lo = m;`, errorOutput: `Hangs forever when hi == lo + 1!`, correctCode: `int m = lo + (hi - lo + 1) / 2; if (ok(m)) lo = m; else hi = m - 1;`, explanation: t("ডান বাউন্ডারি (`TTTTFFFF`) খুঁজতে ceiling midpoint ব্যবহার করো।", "Use ceiling mid when assigning `lo = mid`.") },
        { title: t("Trap 2: Forgetting `visited` Undo", "Backtracking State Leak"), severity: "crash", lang: "rust", incorrectCode: `used[i] = true; dfs(path, used); // forgot used[i] = false!`, errorOutput: `Missing 90% of valid permutations!`, correctCode: `used[i] = true; path.push(a[i]); dfs(...); path.pop(); used[i] = false;`, explanation: t("রিকার্শন থেকে ফিরেই স্টেট আগের অবস্থায় ফেরত নাও।", "Mirror every state mutation on return.") },
        { title: t("Trap 3: Float Ceiling Precision Bug", "Float Math in Integer Binary Search"), severity: "perf", lang: "c", incorrectCode: `hrs += (long)ceil((double)piles[i] / speed);`, errorOutput: `Precision loss for very large 64-bit numbers`, correctCode: `hrs += (piles[i] + speed - 1) / speed;`, explanation: t("ইন্টিজার ডোমেইনে ফ্লোটিং-পয়েন্ট এড়িয়ে চলো।", "Integer ceiling division stays 100% exact.") },
      ],
      advancedDive: { heading: t("লাইভ `/practice` লিংক ও Probes", "Live `/practice` & Probes"), intro: t("প্র্যাকটিস: **`/practice/min-batch-drain-rate`**, **`/practice/search-rotated-sorted`**, **`/practice/generate-balanced-parens`**, **`/practice/non-attacking-queens`**।", "Practice: `min-batch-drain-rate`, `search-rotated-sorted`, `generate-balanced-parens`, `non-attacking-queens`."), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** Merge বনাম Quick Sort? **Senior:** ১০০ GB ফাইল যা RAM-এ আঁটে না — কীভাবে সর্ট করবে (**External K-Way Merge Sort**)? **Staff+:** `Median of Two Sorted Arrays` `O(log min(m,n))`-এ পার্টিশন ইনভ্যারিয়েন্ট প্রমাণ করো।", "**Senior:** External K-Way Merge Sort for disk-sized data. **Staff+:** Partition invariants in `O(log min(m,n))` median search.") }], checklist: [t("Midpoint ওভারফ্লো-সেফ।", "Overflow-safe midpoint."), t("Backtracking-এ undo পেয়ার চেক করা।", "All backtracking mutations undone.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Search in Rotated Array", "Mini Challenge: Rotated Binary Search"), prompt: t("`/practice/search-rotated-sorted` না দেখে সমাধান করো — খেয়াল রাখবে `nums[l] <= nums[m]`!", "Solve rotated binary search from memory verifying `<=` boundary handling."), hint: t("প্রতি ধাপে কোন অর্ধেক সর্টেড তা আগে বের করো।", "Classify the sorted half first."), lang: "csharp", sampleSolution: `// Full judge tests at /practice/search-rotated-sorted`, variationTwists: [{ title: t("Duplicates Twist", "Handle Duplicates"), prompt: t("যদি `[1,0,1,1,1]` ডুপ্লিকেট থাকে, কীভাবে শ্রিঙ্ক করবে (`l++; r--`)?", "Handle `nums[l] == nums[m] == nums[r]`.") }, { title: t("Answer Space", "Split Array Largest Sum"), prompt: t("একটি অ্যারে `k` ভাগে ভাগ করে সর্বোচ্চ সাবঅ্যারে যোগফল মিনিমাইজ করতে Answer Space সার্চ ভাবো।", "Frame minimizing maximum partition sum via feasibility check.") }] },
      nextBridge: { text: t("এবার যাও হায়ারার্কিক্যাল ও প্রায়োরিটি ডেটা স্ট্রাকচারে: Trees, BST, AVL/Red-Black, Heaps ও Tries!", "Next: Trees, BST invariants, self-balancing trees, Binary Heaps & Tries."), nextSlug: "dsa-trees-bst-heaps-tries", nextTitle: t("Trees, Heaps & Tries", "Trees, Heaps & Tries") },
    },
  },

  // 5. L4: Trees, BST, Self-Balancing, Heaps & Tries
  {
    slug: "dsa-trees-bst-heaps-tries",
    stageId: 6,
    order: 654,
    codeMode: "tri-lang",
    title: t("ট্রি, BST, AVL/Red-Black, Binary Heap ও Trie", "Trees, BSTs, Balanced Trees, Heaps & Tries"),
    shortTitle: t("Trees, Heaps & Tries", "Trees, Heaps & Tries"),
    summary: t("DFS/BFS ট্রি ট্রাভার্সাল, গ্লোবাল BST বাউন্ড চেক, কেন Skewed BST O(n) হয় (AVL/RB), **`O(n)` Bottom-up Heapify** ও Prefix Trie/Autocomplete শিখো।", "Master DFS/BFS tree traversals, global BST validation, balanced trees (AVL/RB), O(n) heapify priority queues, and prefix Tries."),
    readMinutes: 25,
    difficulty: "Intermediate",
    prerequisites: ["dsa-binary-search-sorting-backtracking"],
    whyItMatters: t("ফাইল সিস্টেম, DOM, ডাটাবেস ইনডেক্স, CPU শিডিউলার (Min-Heap), অটোকমপ্লিট (Trie) এবং কম্পাইলার AST — সবই **ট্রি ডেটা স্ট্রাকচারের** বাস্তব রূপ!", "File systems, DOM, database indexes, schedulers, and search autocomplete are all specialized trees."),
    mentalModel: {
      heading: t("৪টি ট্রি ও তাদের সুপারপাওয়ার", "4 Trees & Their Exact Job"),
      paragraphs: [
        t("**BST + Self-Balancing (AVL/Red-Black):** সর্টেড ইনপুট সাধারণ BST-কে `Linked List` (`O(n)`) বানিয়ে দেয়! AVL কঠোর ব্যালেন্স (রিড-হেভি), Red-Black কম রোটেশন (রাইট-হেভি; যেমন `std::map` / Linux `CFS`)।", "**BST → Balanced:** Sorted inserts skew plain BSTs into `O(n)` chains. AVL enforces tight height for reads; Red-Black reduces rotations for writes (Linux CFS, C++ `std::map`)."),
        t("**Binary Heap (`heapify = O(n)`!):** অ্যারে-ভিত্তিক কম্প্লিট ট্রি (`left = 2i+1`, `right = 2i+2`)। অনেকেই ভাবে `heapify` হলো `O(n log n)` — ভুল! নিচ থেকে `sift-down` করলে অর্ধেক নোডই পাতা (`height = 0`), তাই আসল সময় **`O(n)`**!", "**Binary Heaps:** Implicit array trees give zero pointer overhead. Bottom-up `sift-down` heapify builds a heap in **`O(n)`**, not `O(n log n)`!"),
        t("**Trie (Prefix Tree):** `Hash Map` শুধু পুরো শব্দ খোঁজে; কিন্তু `\"app\"` দিয়ে শুরু হওয়া সব শব্দ (`autocomplete`) `O(L)` সময়ে খুঁজতে **Trie** অদ্বিতীয়! (মেমরি কমাতে Compressed Radix Tree / TST ব্যবহার করা হয়)।", "**Tries:** Unlike hash maps, Tries answer prefix/wildcard/autocomplete queries strictly in `O(keyLen)` time."),
      ],
      analogy: t("লাইব্রেরির তাকগুলো বর্ণানুক্রমে সাজানো (BST); কিন্তু জরুরি রোগীর লাইন যেখানে সবচেয়ে সিরিয়াস রোগী সবার আগে ডাক্তার দেখান তা হলো **Min-Heap**, আর ফোনের কন্টাক্ট সার্চ (`R-a-h...`) হলো **Trie**!", "ER triage is a Min-Heap, sorted bookshelves are a BST, and instant contact autocomplete is a Trie."),
    },
    predictPuzzle: {
      prompt: t("একটি `1,000,000` সাইজের আনসর্টেড অ্যারে থেকে **Floyd's bottom-up `heapify`** চালালে এর টাইম কমপ্লেক্সিটি `O(n log n)` নাকি **`O(n)`**?", "What is the exact time complexity of building a Binary Heap bottom-up (`sift-down` from `n/2` down to `0`)?"),
      answer: t("**`O(n)`!!** কারণ অর্ধেক নোডের উচ্চতা `0` (০ কাজ), এক-চতুর্থাংশের উচ্চতা `1` (১ কাজ)... যোগফল $\\sum \\frac{h}{2^{h+1}} = 1$, তাই মোট কাজ **লিনিয়ার `O(n)`**!", "**Strictly `O(n)`!** Half the nodes are leaves doing zero swaps, a quarter swap at most once, converging to linear time!"),
    },
    visualizerId: "sql-index",
    visualizerIntro: t("ব্যালেন্সড ট্রি উচ্চতা কীভাবে `O(n)` স্ক্যানকে `O(log n)` পয়েন্ট লুকআপে নামিয়ে আনে দেখে নাও।", "See how balanced trees hold height logarithmic to eliminate full scans."),
    codeExample: {
      title: t("O(n) Bottom-Up Min-Heapify & Sift-Down — C / Rust / C#", "Bottom-Up Min-Heapify (O(n)) — C / Rust / C#"),
      description: t("ইন-প্লেস অ্যারে ভিত্তিক মিন-হিপ নির্মাণ (কোনো হিপ পয়েন্টার নেই!)।", "Zero-pointer array-backed min-heap construction in linear time."),
      c: {
        code: `#include <stdio.h>
static void sift_down(int *a, int n, int i) {
    while (1) {
        int l = 2*i + 1, r = 2*i + 2, best = i;
        if (l < n && a[l] < a[best]) best = l;
        if (r < n && a[r] < a[best]) best = r;
        if (best == i) break;
        int t = a[i]; a[i] = a[best]; a[best] = t;
        i = best;
    }
}
static void heapify(int *a, int n) { for (int i = n/2 - 1; i >= 0; i--) sift_down(a, n, i); }
int main(void) {
    int a[] = {9, 4, 7, 1, 3, 6}; heapify(a, 6);
    printf("min=%d\\n", a[0]); return 0;
}`,
        note: t("স্টার্ট ইনডেক্স `n/2 - 1` কারণ বাকি সব নোড পাতা!", "Start at `n/2 - 1` because indices `n/2..n-1` are leaves."),
        runCmd: "gcc -O2 -Wall heapify.c -o heapify && ./heapify",
      },
      rust: {
        code: `fn sift_down(a: &mut [i32], mut i: usize) {
    let n = a.len();
    loop {
        let (l, r) = (2 * i + 1, 2 * i + 2);
        let mut best = i;
        if l < n && a[l] < a[best] { best = l; }
        if r < n && a[r] < a[best] { best = r; }
        if best == i { break; }
        a.swap(i, best); i = best;
    }
}
fn main() {
    let mut a = [9, 4, 7, 1, 3, 6];
    for i in (0..a.len() / 2).rev() { sift_down(&mut a, i); }
    println!("min={} arr={a:?}", a[0]);
}`,
        note: t("Rust-এ `std::collections::BinaryHeap` ডিফল্টে **Max-Heap**; মিন-হিপে `Reverse<T>` ব্যবহার করো।", "Rust's `BinaryHeap` is a max-heap by default — wrap with `std::cmp::Reverse` for min-heap."),
        runCmd: "rustc heapify.rs && ./heapify",
      },
      csharp: {
        code: `void SiftDown(int[] a, int n, int i) {
    while (true) {
        int l = 2 * i + 1, r = 2 * i + 2, b = i;
        if (l < n && a[l] < a[b]) b = l;
        if (r < n && a[r] < a[b]) b = r;
        if (b == i) break;
        (a[i], a[b]) = (a[b], a[i]); i = b;
    }
}
int[] arr = [9, 4, 7, 1, 3, 6];
for (int i = arr.Length / 2 - 1; i >= 0; i--) SiftDown(arr, arr.Length, i);
Console.WriteLine($"min={arr[0]}");`,
        note: t(".NET 6+-এ বিল্ট-ইন `PriorityQueue<TElement, TPriority>` আছে।", "Use built-in `PriorityQueue<T, P>` in modern .NET."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("Heapify = `O(n)`", "Bottom-Up Heapify is Linear"), detail: t("পয়েন্টারহীন কম্প্যাক্ট অ্যারে + `O(n)` বিল্ড।", "Superior cache behavior and linear build time.") },
      { title: t("BST Validation = Global Bounds", "Pass `(low, high)` Down"), detail: t("শুধু চাইল্ড চেক করলে `[5,1,4,null,null,3,6]` বাগ ধরা পড়ে না!", "Local checks miss deep subtree violations.") },
      { title: t("Trie বনাম HashMap", "Prefix Search = Trie"), detail: t("অটোকমপ্লিট ও IP রাউটিংয়ে Trie অদ্বিতীয় (LPM)।", "Use Radix/Trie for prefix matching & longest-prefix IP lookup.") },
    ],
    tradeoffColumns: ["Tree", "Best Strength", "Weakness"],
    tradeoffs: [
      { label: t("Plain BST", "Plain BST"), c: t("Simple sorted order", "Simple"), rust: t("Skews to O(n) on sorted insert!", "O(n) worst case"), csharp: t("Use AVL/RB in prod", "Never ship unbalanced") },
      { label: t("Binary Min-Heap", "Min-Heap"), c: t("O(1) min, O(n) build", "O(1) peek"), rust: t("O(n) arbitrary search/delete", "No fast random lookup"), csharp: t("Top-K / Dijkstra", "Scheduling & streaming") },
      { label: t("Trie (26-way)", "R-Way Trie"), c: t("O(L) prefix queries", "Fast prefix"), rust: t("High RAM on sparse alphabets", "Memory heavy"), csharp: t("Compress to Radix Tree", "Radix/TST cuts RAM") },
    ],
    quiz: [
      { id: "dsa-th-q1", question: t("`[5,1,4,null,null,3,6]` ট্রিতে শুধু `left.val < node.val < right.val` চেক করলে কোন ভুল হয়?", "Why does checking only immediate children fail on `[5,1,4,null,null,3,6]`?"), options: [t("`3` ডান সাবট্রিতে থেকেও রুট `5`-এর চেয়ে ছোট — যা অবৈধ BST!", "`3` lies in `5`'s right subtree despite `3 < 5`!"), t("`6` ছোট", "6 is smaller"), t("এটি বৈধ BST", "It is valid")], correctIndex: 0, explanation: t("প্রতিটি নোডে গ্লোবাল `(low, high)` রেঞ্জ পাস করতে হয়।", "Pass global range bounds recursively.") },
      { id: "dsa-th-q2", question: t("১০০ কোটি ইভেন্টের মধ্যে **Top 100** বের করতে `O(n log n)` সর্ট না করে Min-Heap (`size = 100`) দিলে সময় ও RAM কী হবে?", "Finding Top 100 out of 1B items: Min-Heap of size 100 vs full sort?"), options: [t("`O(n log 100)` সময় ও মাত্র `100` আইটেম RAM!", "Linear-ish `O(n log K)` time & `O(K)` memory!"), t("১০০ GB RAM লাগবে", "100 GB RAM"), t("Max-Heap সাইজ 100 দিতে হয়", "Use Max-Heap of size 100")], correctIndex: 0, explanation: t("সবচেয়ে বড় `K` ধরে রাখতে **Min-Heap** লাগে — যাতে `top()` দিয়ে সবচেয়ে দুর্বলটা সাথে সাথে বাদ দেওয়া যায়!", "Always use a **Min-Heap** to retain the **Top-K largest**.") },
      { id: "dsa-th-q3", question: t("সর্টেড `1, 2, 3, ..., 10000` পরপর সাধারণ আনব্যালেন্সড BST-তে ইনসার্ট করলে ট্রির উচ্চতা কত হবে?", "Height of an unbalanced BST after inserting `1..10,000` in sorted order?"), options: [t("`10,000` (`O(n)` — লিংকড লিস্টের মতো হয়ে যায়!)", "10,000 (degenerates into a linked list)"), t("`14` (`log₂ 10000`)", "14"), t("`100`", "100")], correctIndex: 0, explanation: t("এ জন্যই AVL / Red-Black রোটেশন দিয়ে উচ্চতা `O(log n)` ধরে রাখে।", "Self-balancing rotations prevent sorted-input skew.") },
      { id: "dsa-th-q4", question: t("`Bottom-Up Heapify`-এর আসল টাইম কমপ্লেক্সিটি?", "Exact time complexity of bottom-up `heapify`?"), options: [t("`O(n)`", "O(n)"), t("`O(n log n)`", "O(n log n)"), t("`O(n²)`", "O(n²)")], correctIndex: 0, explanation: t("পাতাগুলো শূন্য কাজ করে এবং ওপরের নোড সংখ্যা জ্যামিতিক হারে কমে।", "Geometric series sum converges to strictly linear time.") },
      { id: "dsa-th-q5", question: t("কোন কাজে `HashMap`-এর বদলে **Trie** ব্যবহার করবে?", "When does a Trie beat a HashMap cleanly?"), options: [t("প্রিফিক্স অটোকমপ্লিট (`startsWith(\"ba\")`) ও লেক্সিকোগ্রাফিক অর্ডারে শব্দ স্ক্যান!", "Autocomplete prefix lookups & lexicographic prefix scans"), t("একটি ফিক্সড UUID লুকআপ", "Exact UUID lookup"), t("অ্যারে রিভার্স", "Reversing arrays")], correctIndex: 0, explanation: t("HashMap প্রিফিক্স ম্যাচিং করতে পারে না — সব কী ঘুরতে হয় (`O(n)`)।", "Hash maps destroy prefix structure; Tries preserve it natively.") },
    ],
    furtherReading: [REF_ALGS_PQ, REF_ALGS_TRIE, REF_CTCI],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি মূল ধারণা:", "Key ideas:"), terms: [{ term: "Heap Property", meaning: t("Min-Heap-এ প্রতিটি প্যারেন্ট তার দুই চাইল্ডের চেয়ে ছোট বা সমান।", "Parent key <= children keys everywhere.") }, { term: "Inorder Traversal", meaning: t("BST-তে `Left → Root → Right` সবসময় সর্টেড ক্রম দেয়।", "Visits BST nodes strictly ascending.") }, { term: "Radix Tree", meaning: t("একক চাইল্ড চেইনগুলো মার্জ করে Trie-এর RAM কমানো।", "Path-compressed Trie saving memory drastically.") }] },
      naiveExample: { heading: t("ভুল: Top-K বের করতে Max-Heap সাইজ K নেওয়া!", "Naive: Using Max-Heap for Top-K Largest"), intro: t("অনেকেই ‘বড়’ শুনেই Max-Heap নেয় — কিন্তু ছোটটিকে বাদ না দিলে K সাইজ ধরে রাখা যায় না!", "Max-Heap lets the smallest hide at the bottom."), lang: "rust", code: `// Wrong for Top-K largest: keeping a Max-Heap of size K evicts the largest!`, output: `Completely wrong Top-K output!`, whyItFailed: [t("Top-K বৃহত্তম → **Min-Heap**; Top-K ক্ষুদ্রতম → **Max-Heap**।", "Invert heap polarity so the weakest candidate sits at root.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: BST Delete (2 Children)", "Step 1: Replace With Inorder Successor"), explain: t("২ চাইল্ডযুক্ত নোড মুছতে তার ডান সাবট্রির সবচেয়ে ছোট নোডটি বসিয়ে রিকার্সিভলি মুছে দাও।", "Swap with min node of right subtree, then delete successor."), lang: "c", code: `/* successor = min_node(root->right); root->val = successor->val; */`, output: `BST invariant strictly preserved`, breakdown: [t("একক-চাইল্ড ও পাতা কেস সরাসরি বাইপাস হয়।", "Zero- and one-child nodes splice out trivially.")] }],
      traps: [
        { title: t("Trap 1: Local BST Check Only", "Only Checking `left < root < right`"), severity: "crash", lang: "csharp", incorrectCode: `if (n.left.val >= n.val || n.right.val <= n.val) return false;`, errorOutput: `Passes invalid tree [5,1,4,null,null,3,6]!`, correctCode: `// Pass (long lo, long hi) bounds recursively!`, explanation: t("প্রতিটি নোডের পূর্বপুরুষের সীমাও মানা বাধ্যতামূলক।", "Validate against inherited ancestor bounds.") },
        { title: t("Trap 2: Trie Child Pointer Explosion", "256-Way Unicode Trie OOM"), severity: "perf", lang: "c", incorrectCode: `struct TrieNode { struct TrieNode *next[256]; }; // 2KB per node!`, errorOutput: `1M characters consume > 2 GB RAM!`, correctCode: `/* Use Ternary Search Trie (TST), compressed Radix Tree, or HashMap children */`, explanation: t("বড় বর্ণমালায় স্পার্স ফিক্সড অ্যারে মেমরি নষ্ট করে।", "Use TST/Radix/small-vector children for large alphabets.") },
        { title: t("Trap 3: `INT_MIN` Sentinel in BST", "Edge Value Equals `int.MinValue`"), severity: "crash", lang: "rust", incorrectCode: `fn ok(n: &Node, lo: i32, hi: i32) -> bool { n.val > lo && n.val < hi }`, errorOutput: `Rejects valid single-node tree [i32::MIN]!`, correctCode: `// Use Option<i32> or widened i64 bounds (i64::MIN, i64::MAX)`, explanation: t("বাউন্ড কখনো ইনপুট ডোমেইনের সমান রাখবে না।", "Use `Option` or wider integer bounds.") },
      ],
      advancedDive: { heading: t("লাইভ `/practice` ও Probes", "Live `/practice` & Probes"), intro: t("প্র্যাকটিস: **`/practice/validate-bst`**, **`/practice/kth-smallest-in-bst`**, **`/practice/binary-tree-diameter`**, **`/practice/running-stream-median`**।", "Practice: `validate-bst`, `kth-smallest-in-bst`, `binary-tree-diameter`, `running-stream-median`."), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** `Validate BST` ও `Running Median` (Two Heaps)। **Senior:** ডিস্কে Red-Black/AVL-এর বদলে **B+ Tree** (বড় ফ্যানআউট) ব্যবহার হয় কেন? **Staff+:** কাস্টম autocomplete-এ Trie + Top-3 cached scores রাখলে `O(L)`-এ সাজেশন কীভাবে মেলে?", "**Senior:** B+ Tree high fan-out minimizes disk seeks vs binary trees. **Staff+:** Cache top-K weighted hits per Trie node for instant autocomplete.") }], checklist: [t("BST-তে `lo/hi` রেঞ্জ ও `Option`/64-bit বাউন্ড।", "Ancestor range bounds verified."), t("Top-K-তে সঠিক মিন/ম্যাক্স হিপ পোলারিটি।", "Heap polarity double-checked.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Two-Heap Running Median", "Mini Challenge: Streaming Median"), prompt: t("Max-Heap (বাম অর্ধেক) ও Min-Heap (ডান অর্ধেক) দিয়ে স্ট্রিমিং ডেটার মিডিয়ান বের করো।", "Maintain balanced max-heap and min-heap for O(log n) insert & O(1) median."), hint: t("সাইজের পার্থক্য কখনো ১-এর বেশি হতে দেবে না!", "Keep `0 <= left.len - right.len <= 1`."), lang: "rust", sampleSolution: `// Full judge tests at /practice/running-stream-median`, variationTwists: [{ title: t("Sliding Window Median", "Add Window Removal"), prompt: t("উইন্ডো থেকে বাদ পড়া আইটেম lazy-deletion দিয়ে কীভাবে সরাবে?", "Use lazy hash-map deletion counts.") }, { title: t("Trie Prefix Count", "Autocomplete Top-3"), prompt: t("`/practice/top3-autocomplete-picks`-এ টপ-৩ র‍্যাংকিং ডিজাইন করো।", "Rank prefix hits cleanly.") }] },
      nextBridge: { text: t("এবার যাও নেটওয়ার্ক ও গ্রাফ অ্যালগরিদমে: DSU, Topological Sort, Dijkstra, Bellman-Ford ও MST!", "Next: Disjoint Set Union, Topological Sort, Shortest Paths, and Minimum Spanning Trees."), nextSlug: "dsa-dsu-topo-dijkstra-mst", nextTitle: t("DSU, Topo, Dijkstra & MST", "DSU, Topo, Dijkstra & MST") },
    },
  },

  // 6. L5: DSU, Topological Sort, Dijkstra, Bellman-Ford & MST
  {
    slug: "dsa-dsu-topo-dijkstra-mst",
    stageId: 6,
    order: 655,
    codeMode: "tri-lang",
    title: t("গ্রাফ অ্যাডভান্সড: DSU (Union-Find), Topo Sort, Dijkstra, Bellman-Ford ও MST", "Advanced Graphs: DSU, Topo Sort, Dijkstra, Bellman-Ford & MST"),
    shortTitle: t("DSU, Topo, Dijkstra & MST", "DSU, Topo, Dijkstra & MST"),
    summary: t("Path Compression+Rank (`O(α(n))`), Kahn's Topological Sort (সাইকেল ডিটেকশনসহ), Lazy Dijkstra বনাম নেগেটিভ এজে Bellman-Ford এবং Kruskal MST শেখো।", "Master near-constant Disjoint Set Union, Kahn's topological sort, Dijkstra with stale-skip, Bellman-Ford for negative edges, and Kruskal's MST."),
    readMinutes: 26,
    difficulty: "Advanced",
    prerequisites: ["graphs-bfs-dfs", "dsa-trees-bst-heaps-tries"],
    whyItMatters: t("গুগল ম্যাপস/Uber রাউটিং, CI/CD বিল্ড ডিপেন্ডেন্সি (`Topo Sort`), নেটওয়ার্ক কানেক্টিভিটি (`DSU`) ও ফাইবার ক্যাবল মিনিমাম খরচ (`MST`) — সবই এই ১টি লেসনে!", "Routing engines, build DAGs, network clustering, and infrastructure cost minimization all rest on these four graph pillars."),
    mentalModel: {
      heading: t("কখন কোন গ্রাফ অ্যালগরিদম?", "Pick the Right Graph Weapon"),
      paragraphs: [
        t("**DSU (Union-Find):** ডাইনামিক কানেক্টিভিটি (`connected(a,b)` ও `union(a,b)`) — **Path Compression + Union by Rank** একসাথে দিলে প্রায় **`O(1)` (`O(α(n))`)**!", "**Disjoint Set Union:** Path compression + union by rank keeps dynamic connectivity virtually `O(1)` amortized (`α(n) ≤ 4` for all practical `n`)."),
        t("**Kahn's Topological Sort (BFS In-degree):** বিল্ড ডিপেন্ডেন্সি সাজাতে ও **ডাইরেক্টেড সাইকেল** ধরতে: `order.length < V` হলেই নিশ্চিতভাবে সাইকেল আছে!", "**Kahn's Topo Sort:** Process zero-indegree nodes via BFS; if emitted count `< V`, a directed cycle exists."),
        t("**Dijkstra বনাম Bellman-Ford:** কেবল **অঋণাত্মক (≥ 0)** ওয়েটে **Dijkstra (`O((V+E) log V)`)**; **ঋণাত্মক এজ / নেগেটিভ সাইকেল** থাকলে **Bellman-Ford (`O(V·E)`)**! আর **MST** (সব নোড সর্বনিম্ন খরচে যুক্ত): **Kruskal (Edge Sort + DSU)** বা **Prim**।", "**Shortest Path & MST:** Use Dijkstra strictly for non-negative weights (skip stale heap entries!). Negative edges demand Bellman-Ford. Kruskal (sort edges + DSU) builds minimum spanning trees cleanly."),
      ],
      analogy: t("দলের মধ্যে কে কার বন্ধু তা জানার জন্য সবাইকে সরাসরি দলনেতার সাথে যুক্ত রাখা = **Path Compression (DSU)**; আর টোল রাস্তায় সবচেয়ে সস্তা রুট খোঁজা = **Dijkstra**!", "Pointing every team member straight at the boss is Path Compression; always expanding the cheapest unpaid toll road is Dijkstra."),
    },
    predictPuzzle: {
      prompt: t("একটি ডাইরেক্টেড গ্রাফে **ঋণাত্মক ওয়েট (`-10`)** আছে। সেখানে **Dijkstra** চালালে কি এটি সঠিক শর্টেস্ট পাথ দেবে নাকি চুপিসারে ভুল উত্তর দেবে?", "What happens if you run standard Dijkstra (with visited/stale skip) on a graph containing a **negative edge weight** (`-10`)?"),
      answer: t("**চুপিসারে ভুল উত্তর দেবে!** Dijkstra ধরে নেয় একবার `pop` হওয়া নোডের দূরত্ব আর কখনো কমতে পারবে না। কিন্তু পরে নেগেটিভ এজ খুঁজে পেলেও সেটিকে আগেই ফিক্সড করে ফেলায় আপডেট করে না! সমাধান: **Bellman-Ford**!", "**Silently wrong answer!** Dijkstra greedily locks popped nodes assuming non-negative future edges. Negative weights invalidate that invariant — switch to **Bellman-Ford**!"),
    },
    visualizerId: "graph-traversal",
    visualizerIntro: t("গ্রাফ নোড এক্সপ্লোরেশন ও ভিজিটেড স্টেট কীভাবে সাইকেল ও শর্টেস্ট পাথ নিয়ন্ত্রণ করে দেখে নাও।", "Visualize graph exploration order and visited frontier behavior."),
    codeExample: {
      title: t("DSU (Path Compression + Size) & Lazy Dijkstra — C / Rust / C#", "DSU + Lazy Dijkstra — C / Rust / C#"),
      description: t("র‍্যাংক/সাইজসহ DSU এবং স্টেল-এন্ট্রি স্কিপসহ প্রোডাকশন Dijkstra।", "Amortized `O(α(n))` DSU and non-negative sparse Dijkstra."),
      c: {
        code: `#include <stdio.h>
static int parent[16], sz[16];
static void dsu_init(int n) { for (int i = 0; i < n; i++) { parent[i] = i; sz[i] = 1; } }
static int dsu_find(int x) { return parent[x] == x ? x : (parent[x] = dsu_find(parent[x])); }
static int dsu_union(int a, int b) {
    a = dsu_find(a); b = dsu_find(b);
    if (a == b) return 0; /* already connected -> cycle! */
    if (sz[a] < sz[b]) { int t = a; a = b; b = t; }
    parent[b] = a; sz[a] += sz[b];
    return 1;
}
int main(void) {
    dsu_init(4);
    printf("u(0,1)=%d u(1,2)=%d u(0,2)=%d\\n", dsu_union(0,1), dsu_union(1,2), dsu_union(0,2));
    return 0;
}`,
        note: t("`u(0, 2) == 0` মানেই আনডাইরেক্টেড গ্রাফে **সাইকেল** ধরা পড়েছে!", "Returning `0` detects redundant edges (cycles) instantly in Kruskal's MST."),
        runCmd: "gcc -O2 -Wall dsu.c -o dsu && ./dsu",
      },
      rust: {
        code: `use std::cmp::Reverse;
use std::collections::BinaryHeap;
fn dijkstra(n: usize, adj: &[Vec<(usize, i64)>], src: usize) -> Vec<i64> {
    let mut dist = vec![i64::MAX / 4; n];
    let mut pq = BinaryHeap::new();
    dist[src] = 0; pq.push(Reverse((0i64, src)));
    while let Some(Reverse((d, u))) = pq.pop() {
        if d > dist[u] { continue; } // skip stale entry!
        for &(v, w) in &adj[u] {
            if d + w < dist[v] { dist[v] = d + w; pq.push(Reverse((d + w, v))); }
        }
    }
    dist
}
fn main() {
    let adj = vec![vec![(1, 4), (2, 1)], vec![(3, 1)], vec![(1, 2), (3, 5)], vec![]];
    println!("{:?}", dijkstra(4, &adj, 0));
}`,
        note: t("`if d > dist[u] { continue; }` না লিখলে ডুপ্লিকেট পুরনো এন্ট্রি রিলাক্স হয়ে সময় `O(E²)` হতে পারে!", "Skipping stale heap entries is mandatory for `O((V+E) log V)`!"),
        runCmd: "rustc dsu.rs && ./dsu",
      },
      csharp: {
        code: `long[] Dijkstra(int n, List<(int v, long w)>[] adj, int src) {
    var dist = Enumerable.Repeat(long.MaxValue / 4, n).ToArray();
    var pq = new PriorityQueue<int, long>();
    dist[src] = 0; pq.Enqueue(src, 0);
    while (pq.TryDequeue(out var u, out var d)) {
        if (d > dist[u]) continue;
        foreach (var (v, w) in adj[u])
            if (d + w < dist[v]) { dist[v] = d + w; pq.Enqueue(v, d + w); }
    }
    return dist;
}
var g = new List<(int, long)>[] { new() { (1, 4), (2, 1) }, new() { (3, 1) }, new() { (1, 2), (3, 5) }, new() };
Console.WriteLine(string.Join(",", Dijkstra(4, g, 0)));`,
        note: t("`long.MaxValue / 4` নিলে `d + w` কখনো ওভারফ্লো হয় না।", "Use `INF = MAX / 4` to avoid overflow on relaxation."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("DSU = `α(n) ≈ O(1)`", "Combine Compression + Rank"), detail: t("শুধু একটি রাখলে `O(log n)` / খারাপ হতে পারে — দুটোই রাখো।", "Both heuristics together guarantee near-constant time.") },
      { title: t("Dijkstra-এ স্টেল স্কিপ", "Always Skip Stale Pop"), detail: t("`if (d > dist[u]) continue;` না থাকলে রিলাক্সেশন বিস্ফোরিত হয়।", "Stale heap entries blow up dense-graph runtime.") },
      { title: t("Negative Edge → Bellman-Ford", "Check Edge Weights First"), detail: t("`V-1` বার সব এজ রিলাক্স করো; `V`-তম বারে আরও কমলে **Negative Cycle**!", "A relaxation on pass `V` proves a negative cycle exists.") },
    ],
    tradeoffColumns: ["Algorithm", "Time Complexity", "Constraint"],
    tradeoffs: [
      { label: t("BFS", "Unweighted BFS"), c: t("O(V + E)", "O(V + E)"), rust: t("All edges weight = 1", "Unweighted only"), csharp: t("Fails on varying weights", "Weighted graphs") },
      { label: t("Dijkstra (Binary Heap)", "Dijkstra"), c: t("O((V+E) log V)", "O((V+E) log V)"), rust: t("Weights >= 0 only!", "Non-negative only"), csharp: t("Fails on negative edges", "Silent bug on < 0") },
      { label: t("Bellman-Ford", "Bellman-Ford"), c: t("O(V * E)", "O(V * E)"), rust: t("Allows negative + detects cycles", "Handles negative"), csharp: t("Slow on massive sparse graphs", "O(VE) cost") },
    ],
    quiz: [
      { id: "dsa-dg-q1", question: t("Kahn's Topological Sort শেষে `output.length < V` হলে তা নিশ্চিতভাবে কী প্রমাণ করে?", "If Kahn's Topo Sort emits fewer than `V` vertices, what is guaranteed?"), options: [t("ডাইরেক্টেড গ্রাফে অন্তত ১টি সাইকেল (cycle) আছে!", "The directed graph contains at least one cycle!"), t("গ্রাফটি সম্পূর্ণ বিচ্ছিন্ন", "Graph is empty"), t("এজগুলো ঋণাত্মক", "Negative weights")], correctIndex: 0, explanation: t("সাইকেলের ভেতরের কোনো নোডেরই `in-degree` কখনো `0` হতে পারে না।", "Nodes inside a cycle never reach zero in-degree.") },
      { id: "dsa-dg-q2", question: t("`Dijkstra`-এর হিপ থেকে পপ করার পর `if (d > dist[u]) continue;` লাইনটি কেন অত্যাবশ্যক?", "Why is `if (d > dist[u]) continue;` essential in lazy Dijkstra?"), options: [t("পুরনো বড়-দূরত্বের ডুপ্লিকেট এন্ট্রি এড়াতে — নইলে সময় মারাত্মক বেড়ে যায়!", "Skips obsolete worse entries already beaten by a shorter path!"), t("নেগেটিভ সাইকেল সরাতে", "Removes negative cycles"), t("মেমরি বাড়াতে", "Uses more RAM")], correctIndex: 0, explanation: t("Java/Rust/C# `PriorityQueue`-তে `decrease-key` না থাকায় lazy skip প্যাটার্নই প্রোডাকশন স্ট্যান্ডার্ড।", "Lazy deletion keeps code clean and complexity `O((V+E) log V)`.") },
      { id: "dsa-dg-q3", question: t("আনডাইরেক্টেড গ্রাফে **Kruskal's MST** চালানোর সময় কোন ডেটা স্ট্রাকচার দিয়ে `O(α(V))`-এ সাইকেল চেক করা হয়?", "Which structure checks cycles efficiently inside Kruskal's MST?"), options: [t("Disjoint Set Union (Union-Find)", "Disjoint Set Union (DSU)"), t("Stack", "Stack"), t("Trie", "Trie")], correctIndex: 0, explanation: t("দুটি ভার্টেক্সের `find(u) == find(v)` হলে এজটি বাদ দাও; নইলে `union` করে MST-তে নাও।", "Sorted edges + DSU builds MST cleanly.") },
      { id: "dsa-dg-q4", question: t("মুদ্রা এক্সচেঞ্জ / ফ্লাইটে **ঋণাত্মক এজ** থাকলে কোন অ্যালগরিদম বেছে নেবে?", "Which shortest-path algorithm safely handles negative edge weights and detects negative cycles?"), options: [t("Bellman-Ford", "Bellman-Ford"), t("Dijkstra", "Dijkstra"), t("Unweighted BFS", "BFS")], correctIndex: 0, explanation: t("Bellman-Ford `V-1` রিলাক্সেশন পাসে সঠিক দূরত্ব ও `V`-তম পাসে নেগেটিভ সাইকেল শনাক্ত করে।", "Bellman-Ford handles negatives cleanly.") },
      { id: "dsa-dg-q5", question: t("DSU-তে **Path Compression** কিন্তু `Union by Rank/Size` না রাখলে ওয়ার্স্ট কেস কী?", "Without Union by Rank/Size, what happens even with path compression?"), options: [t("লম্বা চেইন তৈরি হয়ে কিছু অপারেশনে `O(log n)` খরচ হতে পারে (উভয় রাখলে `O(α(n))`!)", "Slightly slower amortized `O(log n)` vs near-constant `O(α(n))`"), t("কম্পাইল হয় না", "Compile error"), t("ভুল উত্তর দেয়", "Wrong answer")], correctIndex: 0, explanation: t("দুটো হিউরিস্টিক একসাথেই `α(n) ≤ 4` গ্যারান্টি দেয়।", "Pair both heuristics for optimal amortized bounds.") },
    ],
    furtherReading: [REF_ALGS_UF, REF_ALGS_DIGRAPH, REF_ALGS_SP, REF_CP_DSU, REF_CP_DIJKSTRA],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("৩টি মূল শব্দ:", "Key terms:"), terms: [{ term: "In-Degree", meaning: t("একটি নোডের দিকে আসা ইনকামিং এজের সংখ্যা।", "Number of prerequisite edges entering a node.") }, { term: "Relaxation", meaning: t("যদি `dist[u] + w < dist[v]` হয়, তবে নতুন ছোট পথ দিয়ে আপডেট করা।", "Improving a vertex's best known distance via neighbor `u`.") }, { term: "MST", meaning: t("সব নোডকে সাইকেল ছাড়া সর্বনিম্ন মোট ওয়েটে যুক্ত করা ট্রি (`V - 1` এজ)।", "Minimum total-weight cycle-free tree spanning all vertices.") }] },
      naiveExample: { heading: t("ভুল: ওয়েটেড গ্রাফে সাধারণ BFS চালানো!", "Naive: Running Unweighted BFS on Weighted Roads"), intro: t("একটি সরাসরি রাস্তার খরচ ১০০ ও ২-হপ রাস্তার খরচ ২+২=৪ হলেও BFS ভুল করে সরাসরি রাস্তাটি বেছে নেবে!", "BFS optimizes hop count, not total cost."), lang: "c", code: `/* Direct edge 0->2 (cost 100) vs 0->1 (2) + 1->2 (2) -> BFS picks cost 100! */`, output: `Suboptimal expensive route chosen!`, whyItFailed: [t("ওয়েটেড গ্রাফে সবসময় Priority Queue (Dijkstra) ব্যবহার করো।", "Weight differences require Dijkstra or 0-1 deque BFS.")] },
      microSteps: [{ stepTitle: t("ধাপ ১: 0-1 BFS (Deque Trick)", "Step 1: O(V+E) When Weights ∈ {0, 1}"), explain: t("ওয়েট শুধু `0` বা `1` হলে হিপ লাগে না — `0` সামনে ও `1` পেছনে পুশ করে `O(V+E)`!", "Push 0-weight relaxations to deque front, 1-weight to back."), lang: "rust", code: `// if w == 0 { dq.push_front(v); } else { dq.push_back(v); }`, output: `Beats Dijkstra log factor cleanly`, breakdown: [t("গ্রিড অবস্ট্যাকল-রিমুভাল প্রবলেমে দারুণ কাজে লাগে।", "Ideal for minimum-cost binary grid traversals.")] }],
      traps: [
        { title: t("Trap 1: Dijkstra on Negative Edge", "Silent Failure With Negative Weight"), severity: "crash", lang: "rust", incorrectCode: `// Running Dijkstra when some edge w < 0`, errorOutput: `Returns suboptimal distance without throwing any error!`, correctCode: `// Use Bellman-Ford (or Johnson's for all-pairs sparse graphs)`, explanation: t("নেগেটিভ ওয়েট Dijkstra-র গ্রিডি অনুমান ভেঙে দেয়।", "Negative edges invalidate popped finality.") },
        { title: t("Trap 2: Bounded-Hop Dijkstra Visited Bug", "Cheapest Flights Within K Stops"), severity: "perf", lang: "csharp", incorrectCode: `if (visited[u]) continue; // drops a pricier path that used FEWER stops!`, errorOutput: `Misses valid cheaper path within K stops!`, correctCode: `// Track best (node, stops) OR run K+1 Bellman-Ford layers!`, explanation: t("স্টপ-সীমা থাকলে কম-স্টপের দামি পথও ভবিষ্যতে জেতার সুযোগ রাখে।", "State must include remaining stop budget.") },
        { title: t("Trap 3: `INF + w` Overflow", "Distance Sentinel Overflow"), severity: "crash", lang: "c", incorrectCode: `int dist[N]; /* initialized to INT_MAX */ if (dist[u] + w < dist[v]) ...`, errorOutput: `Signed wrap to INT_MIN -> fake "shortest" negative path!`, correctCode: `/* Use INF = INT_MAX / 4 or guard dist[u] < INF */`, explanation: t("সেন্টিনেল `INT_MAX`-এ `w` যোগ করলেই ওভারফ্লো হয়।", "Leave headroom when defining `INF`.") },
      ],
      advancedDive: { heading: t("লাইভ `/practice` ও Probes", "Live `/practice` & Probes"), intro: t("প্র্যাকটিস: **`/practice/shortest-relay-route`**, **`/practice/course-prerequisite-order`**, **`/practice/min-cable-network-cost`**, **`/practice/cheapest-bounded-hop`**, **`/practice/redundant-cluster-edge`**।", "Practice: `shortest-relay-route`, `course-prerequisite-order`, `min-cable-network-cost`, `cheapest-bounded-hop`, `redundant-cluster-edge`."), blocks: [{ title: t("Mid → Staff Probe", "Mid → Staff Probe"), body: t("**Mid:** `Course Schedule` (Topo)। **Senior:** `Cheapest Flights K Stops`-এ সাধারণ Dijkstra ফেল করে কেন? **Staff+:** কোটি নোডের রাস্তার ম্যাপে (Uber/Google Maps) Dijkstra ধীর কেন — কীভাবে A* / Contraction Hierarchies গতি ১০০× বাড়ায়?", "**Staff+:** Goal-directed A* heuristics & Contraction Hierarchies speed up continental road networks by orders of magnitude.") }], checklist: [t("এজ ওয়েট `≥ 0` যাচাই।", "Checked edge sign before picking Dijkstra."), t("`dist[u] < INF` বা `MAX/4` গার্ড।", "Overflow-safe infinity sentinel.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Kruskal MST", "Mini Challenge: Connect Cities Cheaply"), prompt: t("এজ লিস্ট ওয়েট অনুযায়ী সর্ট করে DSU দিয়ে `V-1` এজের মিনিমাম স্প্যানিং ট্রি খরচ বের করো (ডিসকানেক্টেড হলে `-1`)।", "Build Kruskal's MST using sorted edges + DSU, returning `-1` if disconnected."), hint: t("শেষে চেক করো ঠিক `n - 1`টি এজ যোগ হয়েছে কি না!", "Verify `edgesUsed == n - 1`."), lang: "rust", sampleSolution: `// Full judge tests at /practice/min-cable-network-cost`, variationTwists: [{ title: t("Dynamic Components", "Track Largest Cluster"), prompt: t("প্রতি `union`-এর পর সবচেয়ে বড় কম্পোনেন্টের সাইজ প্রিন্ট করো।", "Track `maxSize` during each merge.") }, { title: t("Topological Order", "Detect Cycle Nodes"), prompt: t("Kahn's BFS দিয়ে সাইকেল আছে কি না রিটার্ন করো।", "Return empty vec when cycle detected.") }] },
      nextBridge: { text: t("এবার যাও এলগরিদমিক অপ্টিমাইজেশনের শীর্ষে: Dynamic Programming (1D/2D/Knapsack) ও Greedy Proofs!", "Next: Dynamic Programming mastery (Memoization, Tabulation & Knapsack) and Greedy Exchange Proofs."), nextSlug: "dsa-dp-memo-tabulation-knapsack", nextTitle: t("DP, Memo & Knapsack", "DP, Memo & Knapsack") },
    },
  },
];
