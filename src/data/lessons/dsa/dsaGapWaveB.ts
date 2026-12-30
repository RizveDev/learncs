import type { BiText, LessonData, ReadingRef } from "@/types/content";

const t = (bn: string, en: string): BiText => ({ bn, en });

const REF_PRINCETON_HEAP: ReadingRef = {
  title: "Algorithms, 4th Ed. — Priority Queues & Heapsort",
  author: "Sedgewick & Wayne",
  section: t("Binary Heaps, O(n) Bottom-Up Heapify & Heapsort", "Binary Heaps, O(n) Bottom-Up Heapify & Heapsort"),
  isFree: true,
  url: "https://algs4.cs.princeton.edu/24pq/",
};

const REF_CP_GEOM: ReadingRef = {
  title: "CP-Algorithms — Computational Geometry",
  author: "CP-Algorithms",
  section: t("Cross product, CCW orientation, intersections & Convex Hull", "Cross product, CCW orientation, intersections & Convex Hull"),
  isFree: true,
  url: "https://cp-algorithms.com/geometry/convex-hull.html",
};

const REF_RESERVOIR: ReadingRef = {
  title: "Wikipedia — Reservoir Sampling (Algorithm R & Proof)",
  author: "Jeffrey Vitter (1985)",
  section: t("Uniform random sampling over unbounded streams", "Uniform random sampling over unbounded streams"),
  isFree: true,
  url: "https://en.wikipedia.org/wiki/Reservoir_sampling",
};

export const DSA_GAP_WAVE_B_LESSONS: LessonData[] = [
  // 1. Heap Sort & Priority Queue Internals
  {
    slug: "dsa-heap-sort-priority-internals",
    stageId: 6,
    order: 650,
    codeMode: "tri-lang",
    title: t(
      "Heap Sort ও Priority Queue ইন্টারনালস: O(n) Floyd Heapify, Sift-Down ও Introsort",
      "Heap Sort & Priority Internals: O(n) Heapify, Sift-Down & Introsort",
    ),
    shortTitle: t("Heap Sort & O(n) Heapify", "Heap Sort & O(n) Heapify"),
    summary: t(
      "ইন-প্লেস `O(n log n)` টাইম ও **`O(1)` অতিরিক্ত মেমোরি**! কেন N বার `insert` (`O(n log n)`) না করে নিচ থেকে **`siftDown` (`O(n)`)** দ্রুত, কেন Heap Sort **unstable ও cache-hostile**, এবং `std::sort` / Introsort কীভাবে একে ব্যবহার করে!",
      "Master binary heap internals: prove why bottom-up Floyd heapify runs in O(n), understand why Heap Sort loses to Quicksort in CPU cache despite worst-case guarantees, and see how Introsort blends both.",
    ),
    readMinutes: 18,
    difficulty: "Intermediate",
    prerequisites: ["dsa-trees-bst-heaps-tries"],
    whyItMatters: t(
      "‘Heap তৈরি করতে কত সময় লাগে?’ — ইন্টারভিউতে ৯০% ক্যান্ডিডেট ভুল করে **`O(n log n)`** বলে! আসল উত্তর: bottom-up **Floyd Heapify মাত্র `O(n)`!** আর `std::sort` (Introsort) Quicksort-এর worst-case ঠেকাতে Heap Sort-এ ফলব্যাক করে!",
      "Most candidates wrongly answer O(n log n) for build-heap. Knowing O(n) Floyd heapify and Introsort's fallback makes your sorting mastery airtight.",
    ),
    mentalModel: {
      heading: t("ফ্ল্যাট অ্যারেতেই লুকানো বাইনারি ট্রি (`2i+1`, `2i+2`)", "Complete Binary Tree Packed Into a Flat Array"),
      paragraphs: [
        t(
          "**`O(n)` Build-Heap (Floyd):** নিচের অর্ধেক নোড ইতিমধ্যেই পাতা (height = 0)। অর্ধেক নোডের height ≤ 1, এক-চতুর্থাংশের height ≤ 2… এই জ্যামিতিক সিরিজের যোগফল **`≤ 2n = O(n)`!**",
          "**Why O(n)?** Half the nodes are leaves (0 swaps), a quarter sit at height 1, an eighth at height 2—the sum converges linearly to `O(n)`.",
        ),
        t(
          "**কেন Quicksort-এর চেয়ে ~২× ধীর?** Heap Sort বারবার `i → 2i+1` জাম্প করে RAM ক্যাশ-মিস ঘটায় (poor locality) এবং সমান মানের অর্ডার ধরে রাখে না (**unstable**)।",
          "**Cache & Stability:** Jumping between parent/child indices hurts L1 cache locality compared to sequential Quicksort scans; still, guaranteed `O(n log n)` + `O(1)` space makes it Introsort's safety net!",
        ),
      ],
      analogy: t("১০০০ জনের সৈন্যদলে সবাইকে উপর থেকে নামানোর বদলে নিচের সারি থেকে ছোট ছোট টিম সাজাতে শুরু করলে বেশিরভাগ লোককে নড়তেই হয় না (`O(n)`)!", "Fixing small sub-teams from the bottom up avoids pushing half the crowd all the way down."),
    },
    predictPuzzle: {
      prompt: t("১ কোটি আইটেম থেকে শুধু **Top-10** বৃহত্তম সংখ্যা লাগবে। পুরো অ্যারে `O(n log n)` সর্ট করবে নাকি Min-Heap?", "Find the Top-10 largest elements out of 10 million streaming items. Best approach?"),
      answer: t("**সাইজ-১০ এর Min-Heap!** টাইম **`O(n log 10) ≈ O(n)`** ও মেমোরি **`O(10)`**! প্রতি নতুন মান `heap.top()`-এর চেয়ে বড় হলে পপ করে পুশ করো।", "**Size-10 Min-Heap!** Runs in `O(n log K)` with only `O(K)` RAM—works on infinite streams too!"),
    },
    visualizerId: "big-o",
    visualizerIntro: t("`O(n)` Heapify বনাম `O(n log n)` সর্ট গ্রোথ কার্ভ দেখে নাও।", "Compare linear O(n) heapify against O(n log n) sorting."),
    codeExample: {
      title: t("In-Place Heap Sort — C / Rust / C#", "In-Place Heap Sort — C / Rust / C#"),
      description: t("O(1) এক্সট্রা স্পেসে guaranteed O(n log n) সর্টিং।", "Bottom-up Floyd heapify followed by repeated max extraction."),
      c: {
        code: `#include <stdio.h>
void sift_down(int a[], int n, int i) {
    while (2 * i + 1 < n) {
        int l = 2*i+1, r = l+1, best = l;
        if (r < n && a[r] > a[l]) best = r;
        if (a[i] >= a[best]) break;
        int tmp = a[i]; a[i] = a[best]; a[best] = tmp; i = best;
    }
}
void heap_sort(int a[], int n) {
    for (int i = n/2 - 1; i >= 0; i--) sift_down(a, n, i);
    for (int end = n - 1; end > 0; end--) {
        int tmp = a[0]; a[0] = a[end]; a[end] = tmp;
        sift_down(a, end, 0);
    }
}
int main(void) {
    int a[] = {4, 10, 3, 5, 1}; heap_sort(a, 5);
    for (int i = 0; i < 5; i++) printf("%d ", a[i]); puts("");
    return 0;
}`,
        note: t("প্রথম লুপ `i = n/2 - 1` থেকে `0` — এটাই O(n) Floyd heapify!", "Starting at `n/2 - 1` skips every leaf node automatically."),
        runCmd: "gcc hs.c -o hs && ./hs",
      },
      rust: {
        code: `fn sift_down(a: &mut [i32], mut i: usize) {
    while 2 * i + 1 < a.len() {
        let (l, r) = (2*i+1, 2*i+2);
        let best = if r < a.len() && a[r] > a[l] { r } else { l };
        if a[i] >= a[best] { break; }
        a.swap(i, best); i = best;
    }
}
fn main() {
    let mut a = [4, 10, 3, 5, 1];
    for i in (0..a.len()/2).rev() { sift_down(&mut a, i); }
    for end in (1..a.len()).rev() { a.swap(0, end); sift_down(&mut a[..end], 0); }
    println!("{a:?}");
}`,
        note: t("`BinaryHeap::from(vec)` Rust-এও O(n) bottom-up heapify ব্যবহার করে।", "Rust stdlib uses O(n) heapify internally too."),
        runCmd: "rustc hs.rs && ./hs",
      },
      csharp: {
        code: `// .NET PriorityQueue<TElement, TPriority> gives O(n) construction via ctor overload!
var pq = new PriorityQueue<string, int>(new[] { ("low", 5), ("urgent", 1), ("mid", 3) });
Console.WriteLine($"next={pq.Dequeue()}");`,
        note: t("সাবধান: .NET `PriorityQueue` হলো **min-heap**; আর Python `heapq`-ও min-heap!", "Check min-heap vs max-heap defaults in your interview language."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("Build-Heap = `O(n)`", "Bottom-Up Floyd Magic"), detail: t("সর্ট করার আগেই পুরো অ্যারে `O(n)`-এ হিপ হয়ে যায়।", "Never claim build-heap is O(n log n).") },
      { title: t("Introsort Fallback", "Worst-Case Armor"), detail: t("Quicksort গভীর হলেই Heap Sort-এ নেমে `O(n²)` আক্রমণ ঠেকায়।", "O(1) space + guaranteed O(n log n) time.") },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("Heap Sort", "Heap Sort"), c: t("O(1) RAM, guaranteed O(n log n)", "Guaranteed worst-case & in-place"), rust: t("Unstable ও poor CPU cache locality", "Unstable & cache-missy"), csharp: t("এমবেডেড/Introsort fallback", "Bounded-RAM worst-case") },
      { label: t("Merge Sort", "Merge Sort"), c: t("Stable ও cache-friendly", "Stable & predictable"), rust: t("O(n) অতিরিক্ত RAM লাগে", "Extra O(n) space"), csharp: t("এক্সটার্নাল/লিংকড-লিস্ট সর্ট", "Stable & external sorting") },
    ],
    quiz: [
      { id: "dsa-hs-1", question: t("`n` সংখ্যক এলিমেন্ট দিয়ে bottom-up `Floyd heapify` করে Binary Heap বানানোর টাইম কমপ্লেক্সিটি?", "Exact time complexity of bottom-up Floyd `build_heap` on `n` elements?"), options: [t("`O(n log n)`", "`O(n log n)`"), t("`O(n)`", "`O(n)`"), t("`O(log n)`", "`O(log n)`"), t("`O(n²)`", "`O(n²)`")], correctIndex: 1, explanation: t("পাতাগুলো নিচে থাকায় মোট কাজের সিরিজ `O(n)`-এ কনভার্জ করে।", "Most nodes sit near the bottom with tiny sift distances."), },
      { id: "dsa-hs-2", question: t("C++ `std::sort` (Introsort) কেন Heap Sort-কে ফলব্যাক হিসেবে রাখে?", "Why does C++ `std::sort` (Introsort) fall back to Heap Sort?"), options: [t("Stable সর্ট", "Stability"), t("Quicksort-এর `O(n²)` worst-case ঠেকাতে **O(1) স্পেসে O(n log n)** গ্যারান্টি দেয়", "Prevents Quicksort O(n²) worst-case in O(1) space"), t("ছোট N দ্রুত", "Fast small N"), t("Float সাপোর্ট", "Floats")], correctIndex: 1, explanation: t("ডিজাইনাররা একে Quick + Heap + Insertion-এর সেরা মিশ্রণ বলেন।", "Best of all three worlds."), },
      { id: "dsa-hs-3", question: t("স্ট্রিম থেকে Top-K **সর্বোচ্চ** সংখ্যা বের করতে কোন হিপ ব্যবহার করবে?", "Which heap tracks the Top-K *largest* elements from an unbounded stream?"), options: [t("Max-Heap of size K", "Max-Heap"), t("**Min-Heap of size K** (root = বর্তমান K-তম বড় মান!)", "Min-Heap of size K"), t("Max-Heap of size N", "Full Max-Heap"), t("Stack", "Stack")], correctIndex: 1, explanation: t("যেকোনো নতুন সংখ্যা মিনি-হিপ্রুটের বড় হলে রুট পপ করে নতুনটি ঢোকাও।", "Evict the smallest of your top K cleanly."), },
      { id: "dsa-hs-4", question: t("Heap Sort **Stable** কি না?", "Is standard in-place Heap Sort a stable sorting algorithm?"), options: [t("হ্যাঁ", "Yes"), t("না — দীর্ঘ দূরত্বের swap সমান মানের মূল ক্রম ভেঙে দেয়", "No — long-range swaps reorder equal keys"), t("শুধু int-এ", "Ints only"), t("শুধু min-heap", "Min-heap")], correctIndex: 1, explanation: t("সমান এলিমেন্টের অর্ডার রক্ষা করতে Merge Sort বা Timsort ব্যবহার করো।", "Heap Sort trades stability for O(1) space."), },
    ],
    furtherReading: [REF_PRINCETON_HEAP],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("হিপ টার্ম:", "Terms:"), terms: [{ term: "Sift-Down", meaning: t("প্যারেন্টকে বড়/ছোট সন্তানের সাথে বদলে নিচে নামানো।", "Restores heap order downward in O(log n).") }, { term: "Top-K", meaning: t("পুরো সর্ট ছাড়াই K-টি সেরা মান বের করা।", "O(n log K) streaming pattern.") }] },
      naiveExample: { heading: t("Naive: Top-K বের করতে পুরো ১M অ্যারে সর্ট", "Naive: Full Sort for Top-10"), intro: t("সময় ও RAM দুটোরই অপচয়।", "Wastes CPU & memory."), lang: "c", code: `/* sort_all(10_million_items); return first 10; */`, output: `10x slower & impossible on infinite streams`, whyItFailed: [t("সাইজ-K মিন-হিপ বা Quickselect (`O(n)`) ব্যবহার করো।", "Avoid sorting what you discard.")] },
      microSteps: [{ stepTitle: t("১. Extract Max Loop", "1. Swap & Shrink"), explain: t("রুট `a[0]` শেষে পাঠিয়ে `heap_size` ১ কমাও ও `sift_down(0)`।", "In-place sorted suffix grows right-to-left."), lang: "c", code: "swap(&a[0], &a[end]); sift_down(a, end, 0);", output: "Sorted ascending array", breakdown: [t("এক্সট্রা অ্যারে ০ বাইট!", "O(1) auxiliary space.")] }],
      traps: [
        { title: t("Trap 1: Wrong `n` Passed to `sift_down`", "Re-Sorting Already-Placed Suffix"), severity: "crash", lang: "c", incorrectCode: "/* sift_down(a, n, 0); // should be `end`, not `n`! */", errorOutput: `Sorted elements at end get dragged back into the heap!`, correctCode: `/* sift_down(a, end, 0); */`, explanation: t("প্রতি ধাপে সর্টেড অংশ বাদ দিতে হিপের আকার কমাও।", "Always pass the shrunk heap boundary `end`."), },
        { title: t("Trap 2: Passing Min-Heap for Max Extraction", "Reversed Top-K Result"), severity: "crash", lang: "c", incorrectCode: `/* Use Max-Heap of size K to keep largest K elements */`, errorOutput: `Largest element evicted instead of smallest!`, correctCode: `/* Use Min-Heap of size K to keep largest K */`, explanation: t("রুট = যাকে প্রথমে বিদায় করবে!", "Keep the *weakest* winner at the root for instant eviction."), },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** `i` এর সন্তান `2i+1`, `2i+2`? **Senior:** 4-ary heap (d-ary heap) কীভাবে গাছের উচ্চতা ও L1 ক্যাশ-মিস কমায় (RocksDB/Go timer)? **Staff+:** K-way merge (একাধিক সর্টেড SSTable/ফাইল জুড়তে) হিপ কীভাবে ব্যবহার করা হয়?", "**Staff+:** 4-ary heaps halve cache misses on pop-heavy schedulers and merge sorted disk runs in O(n log K).") }], checklist: [t("`build_heap = O(n)`।", "Exact proof known."), t("Shrink bound `end` verified।", "Bug-free loop.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: K-th Largest Stream", "Mini Challenge: Streaming Top-K"), prompt: t("`Min-Heap` দিয়ে K-th largest ট্র্যাক করা ক্লাস লেখো ও `/practice?pattern=heap-pq`-এ ৩টি প্রবলেম সমাধান করো।", "Build a streaming `KthLargest` class using a size-K min-heap."), hint: t("হিপ সাইজ `> K` হলেই `pop()`।", "Root is always the K-th largest."), lang: "c", sampleSolution: `// push(x); if (heap.len > K) pop(); return heap.peek();`, variationTwists: [{ title: t("Median Stream", "Two Heaps"), prompt: t("Max-Heap + Min-Heap দিয়ে O(log n) Running Median ডিজাইন করো।", "Keep halves balanced within 1.") }] },
      nextBridge: { text: t("এবার স্ট্রিমিং ও প্রোবাবিলিস্টিক অ্যালগরিদম: **Reservoir Sampling ও Fisher-Yates Shuffle**!", "Next: sample uniformly from infinite streams with O(K) memory using Algorithm R!"), nextSlug: "dsa-reservoir-sampling-randomized", nextTitle: t("Reservoir Sampling", "Reservoir Sampling") },
    },
  },

  // 2. Reservoir Sampling & Unbiased Randomness
  {
    slug: "dsa-reservoir-sampling-randomized",
    stageId: 6,
    order: 651,
    codeMode: "tri-lang",
    title: t(
      "Reservoir Sampling (Algorithm R) ও Fisher-Yates: অজানা দৈর্ঘ্যের স্ট্রিমে নিরপেক্ষ স্যাম্পল",
      "Reservoir Sampling (Algorithm R) & Fisher-Yates Unbiased Shuffling",
    ),
    shortTitle: t("Reservoir Sampling", "Reservoir Sampling"),
    summary: t(
      "যখন ডেটা স্ট্রিমের মোট দৈর্ঘ্য `N` **অজানা বা অসীম**, তখন `O(K)` মেমোরিতে প্রতিটি আইটেমকে হুবহু **`K / N`** সমান সম্ভাবনায় কীভাবে বাছাই করবে? **Algorithm R প্রমাণ** ও **Fisher-Yates বনাম Naive Shuffle বায়াস ফাঁদ**!",
      "Pick K uniformly random items from an unbounded stream in one pass and O(K) RAM via Algorithm R—plus prove why naive `swap(a[i], a[rand() % n])` produces biased shuffles.",
    ),
    readMinutes: 16,
    difficulty: "Intermediate",
    prerequisites: ["problem-solving-big-o"],
    whyItMatters: t(
      "লগ সিস্টেম, A/B টেস্টিং বা বিলিয়ন-রো স্ট্রিম থেকে পুরো ডেটা র‍্যামে না তুলে ১%-নিরপেক্ষ স্যাম্পল নিতে **Reservoir Sampling** অপরিহার্য! আর ভুল সাফল গেম/লটারিতে **চরম বায়াস** ঢোকায়!",
      "Essential for distributed log sampling, online telemetry, and fair shuffling—classic Google/Meta interview favorite with an elegant 5-line proof.",
    ),
    mentalModel: {
      heading: t("K-টি সিটের ট্রেন (প্রতি নতুন যাত্রীকে `K / i` সম্ভাবনায় সিট!)", "Shrink Replacement Probability as Stream Grows"),
      paragraphs: [
        t(
          "**Algorithm R:** প্রথম `K` আইটেম সরাসরি `reservoir[0..K)`-এ রাখো। এরপর `i`-তম আইটেমের (`i = K, K+1, ...`, 0-indexed) জন্য `j = rand(0..=i)` বাছো; যদি `j < K` হয় তবে `reservoir[j] = item`!",
          "**Algorithm R:** Fill the first K slots; for each subsequent index `i` (0-based), draw `j` uniformly in `[0, i]` and replace `reservoir[j]` if `j < K`.",
        ),
        t(
          "**Proof by Induction:** `i`-তম শেষে সবার বেঁচে থাকার সম্ভাবনা `K / (i+1)`। পরের ধাপে `(i+2)` এ টিকে থাকার সম্ভাবনা = `K/(i+1) × (i+1)/(i+2) = K/(i+2)`! (টেলিস্কোপিং ক্যান্সেল!)",
          "**Exact Uniformity:** Telescoping multiplication guarantees every item seen so far survives with identical probability `K / N`.",
        ),
      ],
      analogy: t("১০০০ লাইনের এক অজানা লটারি লাইনে **সবাইকে সমান সুযোগ** দিতে হলে যত বড় লাইন হবে, নতুন জনের আগের জনকে রিপ্লেস করার চান্স ঠিক ততটাই কম (`K/i`) করতে হবে!", "Every newcomer gets the exact fair chance `K / seen_count` to claim a seat."),
    },
    predictPuzzle: {
      prompt: t("৩টি কার্ডের (`[A, B, C]`) Naive shuffle: প্রতি `i`-এ `swap(a[i], a[rand() % 3])` লিখলে কি ৬টি পারমুটেশন সমান সম্ভাব্য হয়?", "Does `for i in 0..n: swap(a[i], a[rand() % n])` generate all `n!` permutations uniformly?"),
      answer: t("**না!** মোট পথ `n^n = 3³ = 27`, যা `n! = 3! = 6` দিয়ে ভাগ যায় না! তাই কিছু পারমুটেশন বেশি আসে! সঠিক: **Fisher-Yates** (`j = rand(i..n)`)!", "**No!** `3^3 = 27` isn't divisible by `3! = 6`! Use **Fisher-Yates** (`j = rand(i..=n-1)`)."),
    },
    visualizerId: "big-o",
    visualizerIntro: t("এক-পাস `O(N)` টাইম ও `O(K)` মেমোরি স্কেলিং দেখে নাও।", "Confirm strict O(N) time and constant O(K) space."),
    codeExample: {
      title: t("Algorithm R (Reservoir K=3) — C / Rust / C#", "Reservoir Sampling — C / Rust / C#"),
      description: t("সিঙ্গেল-পাস, O(K) RAM নিরপেক্ষ স্ট্রিম স্যাম্পলার।", "Exact Algorithm R sampling K items from any stream."),
      c: {
        code: `#include <stdio.h>
#include <stdlib.h>
void sample_k(const int *stream, int n, int k, int *res) {
    for (int i = 0; i < k && i < n; i++) res[i] = stream[i];
    for (int i = k; i < n; i++) {
        int j = rand() % (i + 1);
        if (j < k) res[j] = stream[i];
    }
}
int main(void) {
    int s[] = {10,20,30,40,50,60,70}, r[3];
    sample_k(s, 7, 3, r);
    printf("%d %d %d\\n", r[0], r[1], r[2]); return 0;
}`,
        note: t("প্রোডাকশনে `rand() % m` এ modulo bias আছে — C++ `uniform_int_distribution` বা Rust `gen_range` ব্যবহার করো!", "Use unbiased range generation in real security/lottery code."),
        runCmd: "gcc rs.c -o rs && ./rs",
      },
      rust: {
        code: `fn fisher_yates_step(i: usize, len: usize, r: usize) -> usize { i + (r % (len - i)) }
fn main() {
    println!("valid index for i=2, len=5 -> {}", fisher_yates_step(2, 5, 4));
}`,
        note: t("Rust-এ `rand::seq::SliceRandom::shuffle` বিল্ট-ইন Fisher-Yates দেয়।", "Prefer tested std/crate shuffles over raw `%`."),
        runCmd: "rustc rs.rs && ./rs",
      },
      csharp: {
        code: `// .NET 8+ has built-in unbiased Random.Shared.Shuffle(span)!
int[] arr = [1, 2, 3, 4, 5];
Random.Shared.Shuffle(arr);
Console.WriteLine(string.Join(",", arr));`,
        note: t("`Random.Shared.Shuffle` সি-শার্প ৮+-এ বিল্ট-ইন নিরপেক্ষ Fisher-Yates।", "Never roll biased manual shuffles when stdlib ships it."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("Algorithm R = `O(N)` Time, `O(K)` RAM", "One-Pass Unknown N"), detail: t("মোট `N` আগে জানার দরকার নেই।", "Exact uniform `K/N` survival probability.") },
      { title: t("Fisher-Yates > Naive Swap", "Avoid `n^n mod n!` Bias"), detail: t("সবসময় `j ∈ [i, n-1]` থেকে বাছাই করো।", "Guarantees exact `1/n!` probability.") },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("Algorithm R", "Algorithm R"), c: t("O(K) RAM, ৫ লাইনের কোড", "Simple & exact"), rust: t("প্রতি আইটেমে ১টি RNG কল", "N RNG calls"), csharp: t("সাধারণ স্ট্রিম স্যাম্পলিং", "Logs & interviews") },
      { label: t("Algorithm L (Optimal)", "Algorithm L"), c: t("জ্যামিতিক স্কিপ → `O(K(1+log(N/K)))`", "Much faster for huge N"), rust: t("সামান্য বেশি ম্যাথ", "Extra log math"), csharp: t("বিলিয়ন-ইভেন্ট ডেটা স্ট্রিম", "Ultra-fast sampling") },
    ],
    quiz: [
      { id: "dsa-rv-1", question: t("`K = 1` Reservoir Sampling-এ ৩য় আইটেমটি (`i = 2`, 0-indexed) সিলেক্ট করার সম্ভাবনা কত?", "In `K = 1` Reservoir Sampling, what replacement probability is used on the 3rd item?"), options: [t("`1/2`", "`1/2`"), t("`1/3` (`j = rand(0..=2) == 0`)", "`1/3`"), t("`1/1`", "`1/1`"), t("`2/3`", "`2/3`")], correctIndex: 1, explanation: t("তখন `1 × 1/2 × 2/3 = 1/3` — প্রতিটি আইটেমের চূড়ান্ত সম্ভাবনা সমান!", "Exact 1/3 probability for all three items."), },
      { id: "dsa-rv-2", question: t("`swap(a[i], a[rand() % n])` ভুল কেন?", "Why is `swap(a[i], a[rand() % n])` biased?"), options: [t("ধীর", "Slow"), t("মোট `n^n` পথ `n!` দিয়ে বিভাজ্য নয় (n ≥ 3 হলে)", "`n^n` outcomes aren't divisible by `n!` for `n >= 3`"), t("Overflow", "Overflow"), t("Crash", "Crash")], correctIndex: 1, explanation: t("Fisher-Yates-এ `j ∈ [i, n-1]` নাও যেন ঠিক `n!` পথ হয়।", "Use `j = i + rand(0..n-i)`."), },
      { id: "dsa-rv-3", question: t("Reservoir Sampling-এ `N` (মোট আইটেম সংখ্যা) আগে জানার দরকার হয় কি?", "Does Reservoir Sampling require knowing total stream length `N` in advance?"), options: [t("হ্যাঁ", "Yes"), t("না — যেকোনো সময় থামালে তখন পর্যন্ত সবার সমান `K/N` চান্স!", "No — valid at every single prefix of an infinite stream"), t("শুধু K=1 হলে", "K=1 only"), t("শুধু জোড় N", "Even N")], correctIndex: 1, explanation: t("এই কারণেই স্ট্রিমিং টেলিমেট্রিতে এটি সেরা।", "Works online in a single pass."), },
      { id: "dsa-rv-4", question: t("একটি ডিস্ট্রিবিউটেড ক্লাস্টারের ১০টি নোড থেকে মিলিতভাবে নিরপেক্ষ K স্যাম্পল নিতে কী করতে হয়?", "Combining Reservoir Samples from 10 parallel log shards requires:"), options: [t("শুধু লিস্টগুলো concat", "Plain concat"), t("প্রতি শার্ডের `(sample, total_count)` রেখে ওজন-অনুপাতে (`weighted`) মার্জ করা", "Weighted merge proportional to each shard's total count `N_i`"), t("প্রথম শার্ড নেওয়া", "Pick shard 0"), t("গড় করা", "Average")], correctIndex: 1, explanation: t("বড় শার্ডের আইটেমের সম্ভাবনা ছোট শার্ডের চেয়ে বেশি হতে হবে।", "Always weight merges by each shard's seen count."), },
    ],
    furtherReading: [REF_RESERVOIR],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("টার্ম:", "Terms:"), terms: [{ term: "Uniform", meaning: t("প্রতিটি এলিমেন্ট নির্বাচিত হওয়ার গাণিতিক সম্ভাবনা ঠিক সমান।", "Equal selection probability.") }, { term: "Modulo Bias", meaning: t("`RAND_MAX+1` যদি `m` দিয়ে ভাগ না যায় তবে ছোট সংখ্যা বেশি আসে।", "Use rejection sampling instead of raw `%`.") }] },
      naiveExample: { heading: t("Naive: `rand() % 100 < 1` নয়, পুরো লগ র‍্যামে লোড", "Naive: Loading Entire Stream Into RAM"), intro: t("১০GB লগে OOM ক্র্যাশ।", "Cannot scale to unbounded streams."), lang: "c", code: `/* load_all_rows(stream); shuffle(); return first K; */`, output: `OOMKilled on 10GB stream`, whyItFailed: [t("Algorithm R মাত্র `O(K)` RAM-এ ঠিক একই নিরপেক্ষ ফলাফল দেয়।", "Sample online in one pass.")] },
      microSteps: [{ stepTitle: t("১. Induction Check", "1. Verify `K/N`"), explain: t("১,০০০ বার চালিয়ে প্রতিটি আইটেমের ফ্রিকোয়েন্সি প্লট করো।", "Empirically prove uniformity."), lang: "c", code: "if (rand_0_to(i) < k) res[j] = item;", output: "Uniform counts across 0..N-1", breakdown: [t("বায়াস থাকলে সাথে সাথেই ধরা পড়ে।", "Quick Monte Carlo test.")] }],
      traps: [
        { title: t("Trap 1: Checking `j < k` With `rand() % i`", "Off-By-One Window Bug"), severity: "crash", lang: "c", incorrectCode: `/* int j = rand() % i; // excludes index i! */`, errorOutput: `Last item has wrong survival probability`, correctCode: `/* int j = rand() % (i + 1); // 0-indexed inclusive! */`, explanation: t("0-indexed `i`-এ এখন পর্যন্ত `i + 1` আইটেম দেখা হয়েছে!", "Denominator must equal total items seen so far."), },
        { title: t("Trap 2: Re-Seeding RNG Inside Loop", "Identical Samples"), severity: "crash", lang: "c", incorrectCode: `/* srand(time(NULL)); // inside hot loop! */`, errorOutput: `Every call in the same second returns identical index!`, correctCode: `/* Seed RNG exactly once at program startup */`, explanation: t("প্রতি লুপে সিড করলে `time(NULL)` একই মান দেয়।", "Initialize PRNG once outside loops."), },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** `K/(i+1)` প্রমাণ? **Senior:** Weighted Reservoir Sampling (`key = u^(1/w)`, Efraimidis-Spirakis) কীভাবে কাজ করে? **Staff+:** LeetCode `382 / 398` ও OpenTelemetry head vs tail-based sampling-এ কীভাবে একই চিন্তা লাগে?", "**Staff+:** Pair head-sampling (uniform reservoir) with tail-sampling to keep 100% of rare 5xx traces.") }], checklist: [t("`rand() % (i+1)` off-by-one মুক্ত।", "Exact bounds."), t("Fisher-Yates bias-free।", "Exact `1/n!`.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Bias Detector", "Mini Challenge: Test Shuffle Bias"), prompt: t("Naive shuffle বনাম Fisher-Yates ১০০,০০০ বার চালিয়ে ৩-এলিমেন্ট পারমুটেশন কাউন্ট তুলনা করো।", "Run 100k trials of naive swap vs Fisher-Yates on `[0,1,2]` and print the 6 frequencies."), hint: t("Naive-এ `[0,2,1]` বা `[1,0,2]` বেশি আসবে।", "Fisher-Yates gives ~16,667 each."), lang: "c", sampleSolution: `// count map of 6 permutations over 100_000 runs`, variationTwists: [{ title: t("Linked List", "LC 382"), prompt: t("Lined list-এর `getRandom()` (K=1) লিখে O(1) স্পেসে টেস্ট করো।", "Practice `/practice?pattern=math-geometry`.") }] },
      nextBridge: { text: t("এবার DSA-এর শেষ মিসিং টপিক: **Computational Geometry Basics (CCW, Cross Product ও Convex Hull)**!", "Next: cross/dot products, orientation tests, line intersections, and Andrew's Convex Hull!"), nextSlug: "dsa-computational-geometry-basics", nextTitle: t("Computational Geometry", "Computational Geometry") },
    },
  },

  // 3. Computational Geometry Basics
  {
    slug: "dsa-computational-geometry-basics",
    stageId: 6,
    order: 652,
    codeMode: "tri-lang",
    title: t(
      "Computational Geometry বেসিকস: Cross/Dot Product, CCW, Intersection ও Convex Hull",
      "Computational Geometry: Cross/Dot Product, CCW, Intersection & Convex Hull",
    ),
    shortTitle: t("Computational Geometry", "Computational Geometry"),
    summary: t(
      "কোণ বা `atan2`/`double` ভাগ না করেই **integer cross product** দিয়ে নির্ভুল দিক নির্ণয় (**CCW**), সেগমেন্ট ইন্টারসেকশন, **Andrew's Monotone Chain Convex Hull (`O(n log n)`)**, এবং **floating-point epsilon / overflow** ফাঁদ!",
      "Solve geometry bugs without fragile angles or division: integer cross/dot products, CCW orientation tests, segment intersections, Andrew's Monotone Chain Convex Hull, and overflow safety.",
    ),
    readMinutes: 20,
    difficulty: "Intermediate",
    prerequisites: ["dsa-math-recursion-divide-conquer"],
    whyItMatters: t(
      "স্লোপ `m = (y2-y1)/(x2-x1)` দিয়ে লাইন ইন্টারসেকশন বা কোলিনিয়ারিটি চেক করলে **খাড়া রেখায় divide-by-zero** ও **`double` রাউন্ডিং বাগ** আসে! ক্রস প্রোডাক্ট সব কাজ **১০০% নিখুঁত integer ম্যাথে** করে!",
      "Slope division explodes on vertical lines and floating-point drift corrupts collinearity checks. Integer cross products make geometry exact and fast.",
    ),
    mentalModel: {
      heading: t("ঘড়ির উল্টো দিকে (CCW) ঘোরা মানে ধনাত্মক ক্রস প্রোডাক্ট!", "Cross Product Sign Tells Left, Right, or Collinear"),
      paragraphs: [
        t(
          "**Cross Product:** `cross(A, B, C) = (B.x - A.x)*(C.y - A.y) - (B.y - A.y)*(C.x - A.x)`। **`> 0`** = বামদিকে মোড় (CCW), **`< 0`** = ডানদিকে (CW), **`== 0`** = একই সরলরেখায় (collinear)!",
          "**Orientation:** Positive cross product turns counter-clockwise (left), negative turns clockwise (right), zero means strictly collinear—no division, no trig!",
        ),
        t(
          "**Andrew's Monotone Chain (Convex Hull):** সব বিন্দু `(x, y)` ক্রমে সর্ট করে নিচের হাল (Lower Hull) ও ওপরের হাল (Upper Hull) বানাও — যেখানেই **ডানদিক/সোজা (`cross <= 0`)** মোড় দেখবে, আগের পয়েন্ট পপ করো!",
          "**Convex Hull:** Sort points lexicographically and sweep lower + upper hulls popping non-left turns (`cross <= 0`). Cleanest `O(n log n)` hull to code in interviews!",
        ),
      ],
      analogy: t("পেরেকে রাবার ব্যান্ড পেঁচিয়ে ছেড়ে দিলে ব্যান্ডটি যে বাইরের সীমানা ঘিরে থাকে — সেটিই **Convex Hull**!", "Stretch a rubber band around pegs on a board: the taut outer boundary is the Convex Hull."),
    },
    predictPuzzle: {
      prompt: t("দুটি বিন্দুর কো-অর্ডিনেট `10^9` রেঞ্জে আছে। `int` দিয়ে `(B.x-A.x)*(C.y-A.y)` করলে কী ঘটে?", "Coordinates sit around `10^9`. What happens computing `(B.x-A.x)*(C.y-A.y)` with 32-bit `int` (or even `int64_t`)?"),
      answer: t("**32-bit `int`-এ তাৎক্ষণিক overflow (`10^18` > `2×10^9`)!** **`int64_t` (বা `2×10^9` পার্থক্য হলে `__int128`!)** ব্যবহার করো!", "**Severe overflow!** Two differences up to `2×10^9` multiply to `4×10^18` — use `i128` / `__int128` when coords exceed `10^9`!"),
    },
    visualizerId: "graph-traversal",
    visualizerIntro: t("বাউন্ডারি পয়েন্ট ও টার্ন-ভিত্তিক ট্রাভার্সাল ধারণা দেখে নাও।", "Think of hull construction as a disciplined boundary sweep."),
    codeExample: {
      title: t("Exact CCW Cross Product — C / Rust / C#", "Exact Orientation (`CCW`) — C / Rust / C#"),
      description: t("ভাগ বা `atan2` ছাড়াই নির্ভুল ৩-বিন্দু দিক নির্ণয়।", "Overflow-safe integer cross product (`__int128`/`i128`)."),
      c: {
        code: `#include <stdio.h>
typedef struct { long long x, y; } Pt;
__int128 cross(Pt a, Pt b, Pt c) {
    return (__int128)(b.x - a.x) * (c.y - a.y) - (__int128)(b.y - a.y) * (c.x - a.x);
}
int main(void) {
    Pt a = {0,0}, b = {4,0}, c = {2,3};
    printf("turn=%s\\n", cross(a,b,c) > 0 ? "CCW (left)" : "CW/collinear");
    return 0;
}`,
        note: t("কখনো `slope == slope` চেক করবে না — `cross == 0` ১০০% নির্ভুল!", "Use cross product `== 0` for exact collinearity tests."),
        runCmd: "gcc geo.c -o geo && ./geo",
      },
      rust: {
        code: `#[derive(Clone, Copy)] struct Pt { x: i64, y: i64 }
fn cross(a: Pt, b: Pt, c: Pt) -> i128 {
    (b.x - a.x) as i128 * (c.y - a.y) as i128 - (b.y - a.y) as i128 * (c.x - a.x) as i128
}
fn main() { println!("{}", cross(Pt{x:0,y:0}, Pt{x:4,y:0}, Pt{x:2,y:3})); }`,
        note: t("Rust-এ `i128` বিল্ট-ইন ও পোর্টেবল!", "Native `i128` prevents overflow on `10^9` coordinates effortlessly."),
        runCmd: "rustc geo.rs && ./geo",
      },
      csharp: {
        code: `record Pt(long X, long Y);
static Int128 Cross(Pt a, Pt b, Pt c) =>
    (Int128)(b.X - a.X) * (c.Y - a.Y) - (Int128)(b.Y - a.Y) * (c.X - a.X);
Console.WriteLine(Cross(new(0,0), new(4,0), new(2,3)));`,
        note: t(".NET 7+ এ বিল্ট-ইন `Int128` আছে!", "C# ships built-in `Int128` for exact geometry math."),
        runCmd: "dotnet run",
      },
    },
    keyTakeaways: [
      { title: t("Cross Product > Slope", "Zero Division Bugs"), detail: t("খাড়া রেখা (`dx = 0`) ও ফ্লোটিং এরর চিরতরে দূর হয়।", "Exact integer orientation beats slopes every time.") },
      { title: t("Use `i128` / `Int128`", "Stop Silent Overflow"), detail: t("কো-অর্ডিনেট `10^9` হলেই গুণফল `int64` সীমার কাছে চলে যায়।", "Check coordinate bounds upfront.") },
    ],
    tradeoffColumns: ["Pros", "Cons", "Best For"],
    tradeoffs: [
      { label: t("Andrew's Monotone Chain", "Monotone Chain"), c: t("`O(n log n)`, `atan2` ছাড়াই সহজ", "Simple, integer-only"), rust: t("ডুপ্লিকেট/কোলিনিয়ার এজ-কেস চেক", "Handle collinear pops"), csharp: t("ইন্টারভিউ ও জিও-সার্ভিস", "Standard Convex Hull") },
      { label: t("Graham Scan", "Graham Scan"), c: t("ক্লাসিক অ্যালগরিদম", "Well-known"), rust: t("পোলার অ্যাঙ্গেল সর্ট ও কোলিনিয়ার ট্র্যাপ", "Tricky angle sorting"), csharp: t("তাত্ত্বিক রেফারেন্স", "Academic comparison") },
    ],
    quiz: [
      { id: "dsa-gm-1", question: t("`m = (y2 - y1) / (x2 - x1)` স্লোপ সূত্র দিয়ে ৩টি বিন্দু একই রেখায় কি না চেক করার প্রধান ২টি বাগ?", "Two fatal bugs of testing collinearity using slope division `(y2-y1)/(x2-x1)`?"), options: [t("স্লো", "Slow"), t("খাড়া রেখায় (`x2 == x1`) **Divide-by-Zero** ও **floating-point rounding error**!", "Divide-by-zero on vertical lines & floating-point precision drift"), t("Memory leak", "Leak"), t("Stack overflow", "Stack")], correctIndex: 1, explanation: t("`cross(A, B, C) == 0` দুটো বাগই একসাথে দূর করে।", "Use integer cross product == 0."), },
      { id: "dsa-gm-2", question: t("Andrew's Monotone Chain Convex Hull-এর টাইম কমপ্লেক্সিটি?", "Time complexity of Andrew's Monotone Chain Convex Hull?"), options: [t("`O(n)`", "`O(n)`"), t("`O(n log n)` (সর্টিং প্রধান খরচ, হাল বিল্ড `O(n)`)", "`O(n log n)` dominated by sorting"), t("`O(n²)`", "`O(n²)`"), t("`O(n³)`", "`O(n³)`")], correctIndex: 1, explanation: t("প্রতিটি পয়েন্ট স্ট্যাকে সর্বোচ্চ ১ বার ঢোকে ও ১ বার বের হয়।", "Linear sweep after lexicographical sort."), },
      { id: "dsa-gm-3", question: t("দুটি ভেক্টর `u` ও `v` লম্ব (90°) কি না কীভাবে চেক করবে?", "Exact integer check whether two vectors `u` and `v` are perpendicular (90°)?"), options: [t("`cross(u, v) == 0`", "Cross == 0"), t("`dot(u, v) == 0` (`ux*vx + uy*vy == 0`)", "Dot product == 0"), t("`u.x == v.y`", "x == y"), t("`atan2 == 1`", "atan2")], correctIndex: 1, explanation: t("Dot = 0 মানে লম্ব; Cross = 0 মানে সমান্তরাল!", "Dot checks orthogonality; cross checks parallelism."), },
      { id: "dsa-gm-4", question: t("`cross(A, B, C) == 0` হলে C কি সবসময় AB সেগমেন্টের **ভেতরে** আছে?", "If `cross(A, B, C) == 0`, is point C guaranteed to lie *on* segment AB?"), options: [t("হ্যাঁ", "Yes"), t("না — সেটি AB রেখার বাইরেও থাকতে পারে! bounding-box (`min ≤ x ≤ max`) চেকও লাগবে", "No — also check `min(A,B) <= C <= max(A,B)` on both X and Y"), t("শুধু X চেক", "X only"), t("শুধু Y চেক", "Y only")], correctIndex: 1, explanation: t("Collinear ≠ on-segment!", "Pair collinearity with axis bounding-box checks."), },
    ],
    furtherReading: [REF_CP_GEOM],
    deepChapter: {
      primer: { title: t("প্রি-ফ্লাইট", "Pre-Flight"), intro: t("জিওমেট্রি:", "Terms:"), terms: [{ term: "Cross Product", meaning: t("সমান্তরালতা ও মোড়ের দিক (`>0` বাম, `<0` ডান)।", "Orientation & signed double-area.") }, { term: "Dot Product", meaning: t("দুটো ভেক্টরের কোণ/প্রজেকশন (`0` = লম্ব)।", "Orthogonality & angle check.") }] },
      naiveExample: { heading: t("Naive: `double slope` ও `==` তুলনা", "Naive: Comparing Floating-Point Slopes"), intro: t("বড় ইনপুটেই সাইলেন্ট ভুল উত্তর!", "Fails on vertical lines and precision."), lang: "c", code: `/* if ((y2-y1)/(x2-x1) == (y3-y1)/(x3-x1)) // div0 + float drift! */`, output: `SIGFPE / incorrect false for collinear points`, whyItFailed: [t("সর্বদা ইন্টিজার ক্রস প্রোডাক্ট দিয়ে তুলনা করো।", "Avoid division completely.")] },
      microSteps: [{ stepTitle: t("১. Sort + Lower/Upper Hull", "1. Monotone Chain"), explain: t("বাম→ডান সর্ট → নিচের হাল → ডান→বাম ওপরের হাল।", "Two simple O(n) passes."), lang: "c", code: "while (sz >= 2 && cross(h[sz-2], h[sz-1], p) <= 0) sz--;", output: "Clean outer hull vertices", breakdown: [t("শেষে স্টার্টিং পয়েন্ট ডুপ্লিকেট বাদ দাও।", "Trim closing duplicate point.")] }],
      traps: [
        { title: t("Trap 1: Collinear Points Overlapping Segments", "Missed Intersection"), severity: "crash", lang: "c", incorrectCode: `/* Check only opposite orientations (o1 != o2 && o3 != o4) */`, errorOutput: `Misses T-junction and collinear overlapping segments!`, correctCode: `/* Handle o == 0 with on_segment(a, b, p) bounding-box check */`, explanation: t("এজ কেসে কোলিনিয়ার স্পর্শ ও ওভারল্যাপ আলাদা করে চেক করো।", "Always handle `o == 0` explicitly."), },
        { title: t("Trap 2: Comparing Floats With `==`", "Epsilon Precision Bug"), severity: "crash", lang: "c", incorrectCode: `/* if (dist1 + dist2 == dist3) */`, errorOutput: `0.30000000000000004 != 0.3 -> false!`, correctCode: `/* Use integer math or fabs(a - b) < 1e-9 */`, explanation: t("সম্ভব হলে `i128` ইন্টিজার ম্যাথ; নইলে `EPS` টলারেন্স দাও।", "Keep calculations exact whenever coordinates are integers."), },
      ],
      advancedDive: { heading: t("Mid → Staff+ Probes", "Mid → Staff+ Probes"), intro: t("গভীর প্রশ্ন:", "Follow-ups:"), blocks: [{ title: t("Mid → Staff+ Probe", "Mid → Staff+ Probe"), body: t("**Mid:** Dot বনাম Cross? **Senior:** Shoelace formula দিয়ে Polygon ক্ষেত্রফল ও Ray-Casting দিয়ে point-in-polygon কীভাবে করবে? **Staff+:** জিও-রাউটিংয়ে (Uber/Foodpanda) H3 হেক্সাগন বনাম R-Tree/QuadTree কীভাবে লাখো ড্রাইভারের `nearby` সার্চ সাব-মিলিসেকেন্ডে করে?", "**Staff+:** Combine spatial indexing (H3/QuadTree/R-Tree) for fast coarse lookup with exact polygon tests only on candidates.") }], checklist: [t("No slope division।", "Exact cross product."), t("`i128` overflow guard।", "Safe on `10^9`.")] },
      practicePrompt: { title: t("মিনি চ্যালেঞ্জ: Segment Intersection + Practice", "Mini Challenge: Exact Segment Check"), prompt: t("দুটি সেগমেন্ট `AB` ও `CD` পরস্পর ছেদ করে কি না (`on_segment` সহ) কোড করে `/practice?pattern=math-geometry` থেকে ৩টি প্রবলেম সমাধান করো।", "Implement exact `segments_intersect(A,B,C,D)` handling collinear overlaps."), hint: t("৪টি orientation + ৪টি `on_segment` চেক।", "Use `i128` cross product."), lang: "c", sampleSolution: `// return (o1*o2 < 0 && o3*o4 < 0) || (o1==0 && on_seg(a,b,c)) || ...`, variationTwists: [{ title: t("Polygon Area", "Shoelace Formula"), prompt: t("`cross(0, p[i], p[i+1])` যোগ করে বহুভুজের ২× ক্ষেত্রফল বের করো।", "Zero floating-point division until final display.") }] },
      nextBridge: { text: t("অভিনন্দন! বিদ্যমান ১৪টি লাইভ কোর্সের সব **৪০টি নতুন ডিপ লেসন** সম্পন্ন! এবার `/practice`-এ গিয়ে অ্যাক্টিভ কোডিং রেপ দাও।", "All 40 live-course gap lessons complete! Jump into `/practice` to build active reps across every pattern."), nextSlug: "problem-solving-big-o", nextTitle: t("Big-O & Complexity Review", "Big-O & Complexity Review") },
    },
  },
];
