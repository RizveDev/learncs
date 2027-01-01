export type FlagshipCourseSlug =
  | "csharp-dotnet"
  | "c"
  | "rust"
  | "system-design"
  | "dsa-problem-solving";

export type FlagshipDifficulty = "Apprentice" | "Practitioner" | "Expert";

export interface FlagshipBiText {
  bn: string;
  en: string;
}

export interface FlagshipExtraQuestion {
  id: string;
  courseSlug: FlagshipCourseSlug;
  moduleTag: string;
  difficulty: FlagshipDifficulty;
  question: FlagshipBiText;
  options: FlagshipBiText[];
  correctIndex: number;
  explanation: FlagshipBiText;
}

export const FLAGSHIP_EXTRA_QUESTIONS: FlagshipExtraQuestion[] = [
  // =========================================================================
  // DSA & PROBLEM SOLVING (65 scenario-based questions -> total 208+)
  // =========================================================================
  {
    id: "fx-dsa-001",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Complexity & Amortized Analysis",
    difficulty: "Practitioner",
    question: {
      bn: "একটি ডায়নামিক অ্যারে (যেমন `Vec` বা `List<T>`) পূর্ণ হলে ক্যাপাসিটি দ্বিগুণ করার বদলে প্রতিবার `+100` করে বাড়ালে `n`টি `push` অপারেশনের মোট টাইম কমপ্লেক্সিটি কত হবে?",
      en: "If a dynamic array grows its capacity by a fixed `+100` slots instead of doubling when full, what is the total time complexity of `n` consecutive `push` operations?",
    },
    options: [
      { bn: "O(n) অ্যামোর্টাইজড", en: "O(n) amortized" },
      { bn: "O(n log n)", en: "O(n log n)" },
      { bn: "O(n^2)", en: "O(n^2)" },
      { bn: "O(n sqrt(n))", en: "O(n sqrt(n))" },
    ],
    correctIndex: 2,
    explanation: {
      bn: "প্রতি ১০০টি এলিমেন্ট পরপর পুরো অ্যারে কপি করতে হয়: `100 + 200 + 300 + ... + n ≈ n^2 / 200`, যা `O(n^2)`। জ্যামিতিক প্রবৃদ্ধি (যেমন 2x বা 1.5x) ছাড়া O(1) অ্যামোর্টাইজড `push` পাওয়া যায় না।",
      en: "Copying every 100 inserts sums `100 + 200 + ... + n ≈ n^2 / 200 = O(n^2)`. Geometric growth (e.g., 2x or 1.5x) is required for O(1) amortized `push`.",
    },
  },
  {
    id: "fx-dsa-002",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Complexity & Amortized Analysis",
    difficulty: "Practitioner",
    question: {
      bn: "একটি এলোমেলো অ্যারে থেকে Floyd-এর bottom-up `build_heap` (অর্থাৎ `n/2` থেকে `0` পর্যন্ত `sift_down`) চালালে ওয়ার্স্ট-কেস টাইম কমপ্লেক্সিটি কত?",
      en: "What is the worst-case time complexity of building a binary heap from an unsorted array of `n` elements using Floyd's bottom-up `sift_down`?",
    },
    options: [
      { bn: "O(n)", en: "O(n)" },
      { bn: "O(n log n)", en: "O(n log n)" },
      { bn: "O(log n)", en: "O(log n)" },
      { bn: "O(n^2)", en: "O(n^2)" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "অর্ধেক নোডই লিফ (উচ্চতা 0), এক-চতুর্থাংশের উচ্চতা 1, এভাবে যোগফল `∑ (n / 2^(h+1)) * h ≤ n`, তাই bottom-up `build_heap` строго `O(n)`।",
      en: "Half the nodes are leaves (height 0), a quarter have height 1, and `∑ (n / 2^(h+1)) * h` converges to `O(n)`.",
    },
  },
  {
    id: "fx-dsa-003",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Complexity & Amortized Analysis",
    difficulty: "Expert",
    question: {
      bn: "কোনো রিকার্সিভ অ্যালগরিদমের রিকারেন্স রিলেশন `T(n) = 4T(n/2) + n^2 log n`। Master Theorem-এর বর্ধিত রূপ অনুযায়ী `T(n)` কত?",
      en: "A divide-and-conquer algorithm has recurrence `T(n) = 4T(n/2) + n^2 log n`. Using the extended Master Theorem, what is `T(n)`?",
    },
    options: [
      { bn: "Θ(n^2)", en: "Θ(n^2)" },
      { bn: "Θ(n^2 log n)", en: "Θ(n^2 log n)" },
      { bn: "Θ(n^2 log^2 n)", en: "Θ(n^2 log^2 n)" },
      { bn: "Θ(n^3)", en: "Θ(n^3)" },
    ],
    correctIndex: 2,
    explanation: {
      bn: "এখানে `n^(log_2 4) = n^2` এবং `f(n) = n^2 log^1 n`। এটি Case 2 (k = 1), তাই `T(n) = Θ(n^2 log^(k+1) n) = Θ(n^2 log^2 n)`।",
      en: "Here `n^(log_2 4) = n^2` and `f(n) = n^2 log^1 n`. By extended Master Theorem Case 2 (`k = 1`), `T(n) = Θ(n^2 log^2 n)`.",
    },
  },
  {
    id: "fx-dsa-004",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Complexity & Amortized Analysis",
    difficulty: "Apprentice",
    question: {
      bn: "একটি স্ট্যাকে `push(x)`, `pop()`, এবং `multipop(k)` (যা সর্বোচ্চ `k`টি আইটেম পপ করে) আছে। শুরুতে খালি স্ট্যাকে মোট `n`টি অপারেশন চালালে ওয়ার্স্ট-কেস মোট সময় কত?",
      en: "A stack supports `push(x)`, `pop()`, and `multipop(k)` (pops up to `k` items). Starting empty, what is the worst-case total time for `n` arbitrary operations?",
    },
    options: [
      { bn: "O(n^2) কারণ প্রতিটি `multipop` O(n) হতে পারে", en: "O(n^2) because each `multipop` can take O(n)" },
      { bn: "O(n log n)", en: "O(n log n)" },
      { bn: "O(n) কারণ প্রতিটি পুশ করা এলিমেন্ট সর্বোচ্চ একবারই পপ হতে পারে", en: "O(n) because each pushed element can be popped at most once" },
      { bn: "O(k * n)", en: "O(k * n)" },
    ],
    correctIndex: 2,
    explanation: {
      bn: "Aggregate বা Potential মেথডে প্রতিটি এলিমেন্ট একবার `push` হয় এবং সর্বোচ্চ একবার `pop` হয়। তাই `n`টি অপারেশনের মোট খরচ `≤ 2n = O(n)`।",
      en: "Each element is pushed once and popped at most once across the entire sequence, bounding total work to `≤ 2n = O(n)`.",
    },
  },
  {
    id: "fx-dsa-005",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Complexity & Amortized Analysis",
    difficulty: "Practitioner",
    question: {
      bn: "১ কোটি `int64` সংখ্যা যোগ করতে গিয়ে দেখা গেল লিংকড লিস্টের চেয়ে কনটিগুয়াস অ্যারে ৮ গুণ দ্রুত কাজ করছে, যদিও দুটিরই কমপ্লেক্সিটি O(n)। প্রধান কারণ কী?",
      en: "Summing 10 million `int64` values is 8x faster on a contiguous array than on a linked list despite both being O(n). What is the primary hardware reason?",
    },
    options: [
      { bn: "অ্যারেতে যোগফল O(log n)-এ হয়", en: "Array summation runs in O(log n)" },
      { bn: "অ্যারেতে spatial locality ও hardware prefetcher কাজ করে, আর লিংকড লিস্টে প্রতি নোডে pointer chasing ও cache miss হয়", en: "Contiguous arrays benefit from spatial locality and hardware prefetching, whereas linked lists suffer pointer-chasing cache misses" },
      { bn: "লিংকড লিস্টে SIMD ইনস্ট্রাকশন কম্পাইল করা যায় না বলে O(n^2) হয়ে যায়", en: "Linked lists degrade to O(n^2) without SIMD" },
      { bn: "অ্যারে সবসময় CPU রেজিস্টারে থাকে", en: "Arrays always reside entirely inside CPU registers" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "প্রতিটি ৬৪-বাইট ক্যাশ লাইনে ৮টি `int64` একসাথে লোড হয় এবং CPU হার্ডওয়্যার প্রিফেচার পরের ক্যাশ লাইন আগেই আনে। লিংকড লিস্টে হিপে ছড়ানো নোডগুলোতে প্রতিটি হপেই RAM লেটেন্সি (~100ns) লাগে।",
      en: "A 64-byte cache line pulls 8 `int64` values at once and enables hardware prefetching. Linked lists chase scattered heap pointers, causing frequent L3/RAM stalls.",
    },
  },
  {
    id: "fx-dsa-006",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Arrays & Sliding Window",
    difficulty: "Practitioner",
    question: {
      bn: "অ্যারেতে **ঋণাত্মক সংখ্যা (negative numbers)** থাকলে, যোগফল `K` এর সমান দীর্ঘতম সাবঅ্যারে খুঁজতে সাধারণ Two-Pointer Sliding Window কেন ব্যর্থ হয় এবং সঠিক O(n) সমাধান কী?",
      en: "When an array contains **negative numbers**, why does a standard two-pointer sliding window fail to find the longest subarray with sum `K`, and what is the correct O(n) approach?",
    },
    options: [
      { bn: "উইন্ডো বড় করলে যোগফল মনোটোনিকভাবে বাড়ে না; সঠিক সমাধান হলো Prefix Sum + HashMap (প্রথম ইনডেক্স সংরক্ষণ)", en: "Window sum is no longer monotonic when expanding/shrinking; use Prefix Sum + HashMap storing earliest index" },
      { bn: "Sliding Window শুধু জোড় সংখ্যার জন্য কাজ করে; সঠিক সমাধান Binary Search", en: "Sliding window only works for even integers; use binary search" },
      { bn: "সব সংখ্যাকে ধনাত্মক বানিয়ে Sliding Window চালালেই হবে", en: "Add a constant offset to make all numbers positive and run sliding window" },
      { bn: "ঋণাত্মক সংখ্যার জন্য O(n) সমাধান অসম্ভব", en: "No O(n) solution exists when negatives are present" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "নেগেটিভ সংখ্যা থাকলে ডান পয়েন্টার বাড়ালে যোগফল কমেও যেতে পারে, তাই কখন বাম পয়েন্টার সরাবে তা নিশ্চিত করা যায় না। `prefix[j] - prefix[i] = K` খুঁজতে HashMap-এ প্রতিটি prefix sum-এর প্রথম ইনডেক্স রাখলে O(n) সময়ে সমাধান হয়।",
      en: "Negative values break monotonicity of window sums. Storing the earliest index of each prefix sum in a HashMap finds `prefix[j] - K` in O(n) time.",
    },
  },
  {
    id: "fx-dsa-007",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Arrays & Sliding Window",
    difficulty: "Practitioner",
    question: {
      bn: "একটি সার্কুলার অ্যারেতে সর্বাধিক সাবঅ্যারে যোগফল (Maximum Circular Subarray Sum) বের করতে Kadane-এর অ্যালগরিদম ব্যবহার করলে কোন এজ কেসটি আলাদা করে হ্যান্ডেল করতে হয়?",
      en: "When computing Maximum Circular Subarray Sum as `max(maxKadane, totalSum - minKadane)`, which edge case must be handled explicitly?",
    },
    options: [
      { bn: "অ্যারেতে শূন্য থাকলে", en: "When the array contains zeros" },
      { bn: "সব এলিমেন্ট ঋণাত্মক হলে `totalSum - minKadane` ০ (খালি সাবঅ্যারে) হয়ে যায়, তখন `maxKadane` রিটার্ন করতে হবে", en: "When all elements are negative, `totalSum - minKadane` yields 0 (empty subarray), so you must return `maxKadane`" },
      { bn: "অ্যারের দৈর্ঘ্য বিজোড় হলে", en: "When the array length is odd" },
      { bn: "সব এলিমেন্ট সমান ধনাত্মক হলে", en: "When all elements are equal and positive" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "সব সংখ্যা নেগেটিভ হলে পুরো অ্যারেই `minKadane` হয়ে যায়, ফলে `totalSum - minKadane = 0` যা একটি খালি সাবঅ্যারে। নন-এম্পটি সাবঅ্যারে চাইলে `maxKadane < 0` হলে সরাসরি `maxKadane` ফেরত দিতে হয়।",
      en: "If every element is negative, `minKadane == totalSum`, making `totalSum - minKadane == 0` (invalid empty subarray). Guard with `if (maxKadane < 0) return maxKadane`.",
    },
  },
  {
    id: "fx-dsa-008",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Arrays & Sliding Window",
    difficulty: "Apprentice",
    question: {
      bn: "Dutch National Flag (0, 1, 2 ইন-প্লেস সর্ট) অ্যালগরিদমে `arr[mid] == 2` হলে `swap(arr[mid], arr[high]); high--;` করার পর `mid++` **করা হয় না** কেন?",
      en: "In the Dutch National Flag 3-way partition, when `arr[mid] == 2` and we do `swap(arr[mid], arr[high]); high--;`, why do we NOT increment `mid`?",
    },
    options: [
      { bn: "`high` থেকে যে এলিমেন্টটি `mid`-এ এসেছে তা এখনো পরীক্ষা করা হয়নি (তা 0, 1 বা 2 হতে পারে)", en: "The element swapped from `high` into `mid` has not been inspected yet (it could be 0, 1, or 2)" },
      { bn: "`mid` বাড়ালে ইনফিনিট লুপ তৈরি হয়", en: "Incrementing `mid` causes an infinite loop" },
      { bn: "`arr[mid]` সবসময় 0 হয়ে যায়", en: "`arr[mid]` always becomes 0 after the swap" },
      { bn: "`high` পয়েন্টার বাম দিকে সরে না", en: "The `high` pointer never moves left" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`low` থেকে সোয়াপ করলে আমরা জানি সেটি `1` (আগেই স্ক্যান করা), তাই `mid++` নিরাপদ। কিন্তু `high` অঞ্চলের এলিমেন্ট অজানা, তাই `mid` না বাড়িয়ে পরের ইটারেশনে আবার চেক করতে হয়।",
      en: "Elements from `low` are already known to be `1`, so `mid++` is safe there. Elements swapped from `high` are unprocessed and must be examined before advancing `mid`.",
    },
  },
  {
    id: "fx-dsa-009",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Arrays & Sliding Window",
    difficulty: "Practitioner",
    question: {
      bn: "একটি স্ট্রিমে `n`টি ভোটে কোনো প্রার্থী `> n/2` ভোট পেয়েছে কিনা তা O(n) সময় ও O(1) স্পেসে বের করতে Boyer-Moore Voting অ্যালগরিদম ব্যবহার করা হলো। যদি সংখ্যাগরিষ্ঠ প্রার্থী **না থাকে**, তবে প্রথম পাস শেষে কী হতে পারে?",
      en: "Using Boyer-Moore Majority Vote in O(n) time and O(1) space, what happens after the first pass if NO element actually occurs more than `n/2` times?",
    },
    options: [
      { bn: "`count` সবসময় ০ হবে", en: "`count` is guaranteed to be 0" },
      { bn: "অ্যালগরিদম একটি অযথা প্রার্থী (false candidate) রেখে দিতে পারে; তাই দ্বিতীয় পাস চালিয়ে আসল ফ্রিকোয়েন্সি `> n/2` যাচাই করতে হয়", en: "It may leave an arbitrary false candidate; a second verification pass is required to confirm frequency `> n/2`" },
      { bn: "এটি রানটাইম এক্সেপশন ছুড়বে", en: "It throws a runtime error" },
      { bn: "প্রথম এলিমেন্টটি সবসময় রিটার্ন হবে", en: "It always returns the first element" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "যেমন `[1, 2, 3]`-এ প্রথম পাস শেষে প্রার্থী `3` ও `count = 1` থাকবে, যদিও `3` মেজরিটি নয়। Boyer-Moore শুধু গ্যারান্টি দেয়: মেজরিটি থাকলে সে-ই টিকে থাকবে। তাই নিশ্চিত হতে ২য় পাস লাগে।",
      en: "On `[1, 2, 3]`, pass 1 ends with candidate `3` and `count = 1`. Boyer-Moore only guarantees that IF a majority exists, it survives—so a verification pass is mandatory when existence isn't guaranteed.",
    },
  },
  {
    id: "fx-dsa-010",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Arrays & Sliding Window",
    difficulty: "Apprentice",
    question: {
      bn: "`n` দৈর্ঘ্যের একটি শূন্য অ্যারেতে `q`টি রেঞ্জ-অ্যাড আপডেট (`[l, r]`-এ `+val`) করার পর শেষে পুরো অ্যারে প্রিন্ট করতে হবে। সবচেয়ে দ্রুত এবং সহজ টেকনিক কোনটি?",
      en: "You must apply `q` range-add updates (`+val` on `[l, r]`) to an initially zero array of length `n`, then output the final array once. What is the cleanest optimal technique?",
    },
    options: [
      { bn: "Difference Array: `diff[l] += val; diff[r+1] -= val;` এবং শেষে একবার Prefix Sum — মোট O(n + q)", en: "Difference Array: `diff[l] += val; diff[r+1] -= val;` followed by one prefix sum — O(n + q) total" },
      { bn: "প্রতি আপডেটে লুপ চালানো — O(n * q)", en: "Loop over `[l, r]` per update — O(n * q)" },
      { bn: "প্রতি আপডেটে অ্যারে সর্ট করা — O(q n log n)", en: "Sort after every update — O(q n log n)" },
      { bn: "Dijkstra অ্যালগরিদম — O(q log n)", en: "Dijkstra's algorithm — O(q log n)" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "যখন মাঝখানে কুয়েরি নেই (শুধু অফলাইন রেঞ্জ আপডেট + শেষে রিড), Difference Array প্রতিটি আপডেট O(1)-এ করে এবং শেষে একটি O(n) prefix sum-এ আসল অ্যারে তৈরি করে।",
      en: "For offline range updates with a final read, a difference array handles each update in O(1) and reconstructs the array in a single O(n) prefix-sum pass.",
    },
  },
  {
    id: "fx-dsa-011",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Arrays & Sliding Window",
    difficulty: "Practitioner",
    question: {
      bn: "Trapping Rain Water সমস্যায় Two-Pointer (`left`, `right`, `leftMax`, `rightMax`) সমাধানে কেন আমরা সবসময় `leftMax <= rightMax` হলে `left` পয়েন্টারটি প্রসেস করি?",
      en: "In the O(1)-space two-pointer solution for Trapping Rain Water, why is it mathematically safe to compute water at `left` whenever `leftMax <= rightMax`?",
    },
    options: [
      { bn: "কারণ ডানপাশে অন্তত `rightMax >= leftMax` উচ্চতার দেয়াল আছেই, তাই `left`-এর পানির উচ্চতা নিশ্চিতভাবে `leftMax` দ্বারাই সীমাবদ্ধ", en: "Because some wall on the right is already `>= rightMax >= leftMax`, guaranteeing `left`'s water level is bounded solely by `leftMax`" },
      { bn: "কারণ `left` সবসময় অ্যারের ছোট মানের দিকে থাকে", en: "Because `left` always points to the smaller array element" },
      { bn: "কারণ ডানপাশের কোনো দেয়াল `rightMax`-এর চেয়ে বড় হতে পারে না", en: "Because no unseen wall can exceed `rightMax`" },
      { bn: "শুধু কোড ছোট রাখার জন্য, যেকোনো পয়েন্টার সরালেই একই উত্তর আসে", en: "Purely for brevity; advancing either pointer yields the same result" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`left`-এর ডানদিকে অদেখা আরও বড় দেয়াল থাকলেও `min(leftMax, trueRightMax)` কখনোই `leftMax`-এর চেয়ে বড় বা ছোট হবে না (যেহেতু `trueRightMax >= rightMax >= leftMax`)।",
      en: "Even if taller unseen walls exist between `left` and `right`, `trueRightMax >= rightMax >= leftMax`, so `min(leftMax, trueRightMax) == leftMax` is exact.",
    },
  },
  {
    id: "fx-dsa-012",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Arrays & Sliding Window",
    difficulty: "Expert",
    question: {
      bn: "ঋণাত্মক সংখ্যাযুক্ত অ্যারেতে যোগফল `>= K` এমন **সবচেয়ে ছোট (shortest)** সাবঅ্যারে খুঁজতে O(n) সময়ে কোন ডেটা স্ট্রাকচার ব্যবহার করা হয়?",
      en: "Which data structure solves 'Shortest Subarray with Sum at Least K' (with negative numbers allowed) in O(n) time?",
    },
    options: [
      { bn: "সাধারণ Two-Pointer Sliding Window", en: "Standard two-pointer sliding window" },
      { bn: "Prefix Sum অ্যারের ওপর Monotonic Increasing Deque", en: "Monotonic increasing deque over the prefix-sum array" },
      { bn: "Min-Heap ছাড়া আর কোনো উপায় নেই", en: "Only a Min-Heap works" },
      { bn: "Union-Find (DSU)", en: "Union-Find (DSU)" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "Prefix sum `P[j] - P[i] >= K` খুঁজতে Deque-এ ক্রমবর্ধমান `P[i]` রাখা হয়: সামনে থেকে শর্ত মানা `i` পপ করে উত্তর আপডেট হয় (পরে আরও বড় `j` দিয়ে ছোট দৈর্ঘ্য হবে না), আর পেছনে `P[back] >= P[j]` হলে ডমিনেটেড ইনডেক্স বাদ দেওয়া হয়।",
      en: "Maintaining a monotonic increasing deque of prefix sums lets us pop satisfied indices from the front (cannot yield a shorter length later) and discard dominated larger prefix sums from the back in O(n) total time.",
    },
  },
  {
    id: "fx-dsa-013",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Binary Search & Bisection",
    difficulty: "Practitioner",
    question: {
      bn: "একটি রোটেটেড সর্টেড অ্যারেতে **ডুপ্লিকেট মান** থাকলে (যেমন `[2,2,2,0,2,2]`), টার্গেট খোঁজার Binary Search-এর ওয়ার্স্ট-কেস টাইম কমপ্লেক্সিটি কত হয় এবং কেন?",
      en: "In a rotated sorted array that allows **duplicates** (e.g., `[2,2,2,0,2,2]`), what is the worst-case time complexity of searching for a target and why?",
    },
    options: [
      { bn: "O(log n), কারণ অর্ধেক সবসময় সর্টেড থাকে", en: "O(log n), because one half is always sorted" },
      { bn: "O(n), কারণ `nums[lo] == nums[mid] == nums[hi]` হলে কোন অর্ধেক সর্টেড তা নির্ধারণ করা যায় না এবং `lo++`, `hi--` করতে হয়", en: "O(n), because when `nums[lo] == nums[mid] == nums[hi]` you cannot determine which half is sorted and must shrink `lo++`, `hi--`" },
      { bn: "O(log^2 n)", en: "O(log^2 n)" },
      { bn: "O(1) হ্যাশিংয়ের মাধ্যমে", en: "O(1) via hashing" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "যখন `nums[lo] == nums[mid] == nums[hi]`, তখন `0` বাম অর্ধেও থাকতে পারে আবার ডান অর্ধেও। একমাত্র উপায় দুই প্রান্ত থেকে ১ ঘর করে সঙ্কুচিত করা, যা ওয়ার্স্ট-কেসে O(n)।",
      en: "When `nums[lo] == nums[mid] == nums[hi]`, the pivot could lie in either half, forcing linear shrinking `lo++`/`hi--` with O(n) worst-case time.",
    },
  },
  {
    id: "fx-dsa-014",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Binary Search & Bisection",
    difficulty: "Expert",
    question: {
      bn: "দুটি সর্টেড অ্যারে `A` (দৈর্ঘ্য `m`) এবং `B` (দৈর্ঘ্য `n`)-এর মিডিয়ান `O(log(min(m, n)))` সময়ে বের করার সময় ছোট অ্যারের ওপর বাইনারি সার্চ করা হয় কেন?",
      en: "When finding the median of two sorted arrays `A` (size `m`) and `B` (size `n`) in `O(log(min(m, n)))`, why do we binary-search the partition index on the **smaller** array?",
    },
    options: [
      { bn: "কম সময় লাগে এবং বড় অ্যারের পরিপূরক পার্টিশন `j = (m + n + 1)/2 - i` কখনো ইনডেক্স বাউন্ডের বাইরে যায় না", en: "It minimizes iterations AND guarantees the complementary partition `j = (m + n + 1)/2 - i` stays within `[0, n]` without out-of-bounds" },
      { bn: "বড় অ্যারেতে বাইনারি সার্চ কাজ করে না", en: "Binary search cannot run on the larger array" },
      { bn: "এটি মার্জ সর্ট এড়াতে সাহায্য করে কিন্তু স্পেস O(m) লাগে", en: "It avoids merge sort but requires O(m) extra space" },
      { bn: "শুধুমাত্র `m + n` জোড় হলেই এটি দরকার", en: "It is only required when `m + n` is even" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`m <= n` নিশ্চিত করলে `0 <= i <= m`-এর জন্য `j = (m+n+1)/2 - i` সর্বদা `[0, n]` সীমার মধ্যে থাকে এবং সার্চ স্পেস `min(m, n)` হওয়ায় `O(log(min(m, n)))` সময় লাগে।",
      en: "Ensuring `m <= n` keeps `j = (m+n+1)/2 - i` strictly within `[0, n]` for every `i in [0, m]` and tightens the runtime to `O(log(min(m, n)))`.",
    },
  },
  {
    id: "fx-dsa-015",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Binary Search & Bisection",
    difficulty: "Practitioner",
    question: {
      bn: "Binary Search on Answer প্যাটার্ন (যেমন `D` দিনে সব প্যাকেজ শিপ করার ন্যূনতম জাহাজ ক্যাপাসিটি) প্রয়োগ করার মৌলিক গাণিতিক শর্ত কোনটি?",
      en: "What is the fundamental mathematical precondition required to apply Binary Search on the Answer (e.g., minimum ship capacity to deliver within `D` days)?",
    },
    options: [
      { bn: "ইনপুট অ্যারেটি অবশ্যই সর্টেড থাকতে হবে", en: "The input array must already be sorted" },
      { bn: "সম্ভাব্য উত্তরের স্পেসে ফিজিবিলিটি ফাংশন `can(x)` মনোটোনিক হতে হবে (`false, false, ..., true, true` বা উল্টোটা)", en: "The feasibility predicate `can(x)` must be monotonic over the answer space (`false...false, true...true` or vice versa)" },
      { bn: "সমস্ত ওজন ২-এর ঘাত (power of 2) হতে হবে", en: "All weights must be powers of 2" },
      { bn: "উত্তরটি অবশ্যই ইনপুট অ্যারের একটি এলিমেন্ট হতে হবে", en: "The answer must be an element present in the input array" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "ইনপুট অ্যারে আনসর্টেড হলেও সমস্যা নেই; যদি ক্যাপাসিটি `x` দিয়ে `D` দিনে শিপ করা যায় তবে `x+1` দিয়েও অবশ্যই যাবে — এই মনোটোনিসিটিই বাইনারি সার্চকে বৈধ করে।",
      en: "The input itself need not be sorted; monotonicity of `can(x)` (if capacity `x` works, any `y > x` also works) is what makes bisecting the answer space valid.",
    },
  },
  {
    id: "fx-dsa-016",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Binary Search & Bisection",
    difficulty: "Apprentice",
    question: {
      bn: "বাইনারি সার্চে `mid = (lo + hi) / 2` না লিখে `mid = lo + ((hi - lo) >> 1)` (বা `lo + (hi - lo) / 2`) লেখার বাস্তব কারণ কী?",
      en: "Why is `mid = lo + (hi - lo) / 2` preferred over `mid = (lo + hi) / 2` in systems languages like C, C++, Rust, and Java?",
    },
    options: [
      { bn: "এটি লুপের সংখ্যা অর্ধেক করে দেয়", en: "It cuts the number of iterations in half" },
      { bn: "`lo` ও `hi` বড় হলে `lo + hi` ৩২-বিট সাইনড ইন্টিজার ওভারফ্লো ঘটিয়ে নেগেটিভ ইনডেক্স তৈরি করতে পারে", en: "When `lo` and `hi` are large, `lo + hi` can overflow a 32-bit signed integer and produce a negative index" },
      { bn: "এটি ফ্লোটিং-পয়েন্ট সংখ্যায় কাজ করে", en: "It works on floating-point numbers" },
      { bn: "`(lo + hi) / 2` কম্পাইল এরর দেয়", en: "`(lo + hi) / 2` is a syntax error" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "বিখ্যাত Java `Arrays.binarySearch` বাগটি ঠিক এই কারণেই ৯ বছর ধরে ছিল: `lo + hi > 2^31 - 1` হলে সাইনড ওভারফ্লো হয়ে নেগেটিভ ইনডেক্সে ক্র্যাশ হয়।",
      en: "This caused the famous 9-year bug in Java's `Arrays.binarySearch`: when `lo + hi > INT_MAX`, signed overflow yields a negative midpoint.",
    },
  },
  {
    id: "fx-dsa-017",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Binary Search & Bisection",
    difficulty: "Practitioner",
    question: {
      bn: "একটি `n x n` ম্যাট্রিক্সের প্রতিটি রো এবং প্রতিটি কলাম আলাদাভাবে সর্টেড। এর `k`-তম ক্ষুদ্রতম এলিমেন্ট খুঁজতে ভ্যালু-রেঞ্জে বাইনারি সার্চ (`[minVal, maxVal]`) চালালে প্রতিটি স্টেপে `<= mid` কয়টি এলিমেন্ট আছে তা কত সময়ে গোনা যায়?",
      en: "In an `n x n` matrix where every row and column is sorted, how fast can you count elements `<= mid` during value-range binary search for the `k`-th smallest element?",
    },
    options: [
      { bn: "O(n) — নিচের-বাম (বা ওপরের-ডান) কোণা থেকে স্টেয়ারকেস ওয়াক করে", en: "O(n) — via a staircase walk starting from the bottom-left (or top-right) corner" },
      { bn: "O(n^2) — প্রতিটি সেল দেখতে হবে", en: "O(n^2) — every cell must be inspected" },
      { bn: "O(log n) — শুধু ডায়াগোনাল দেখে", en: "O(log n) — inspecting only the diagonal" },
      { bn: "O(k log n)", en: "O(k log n)" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "নিচের-বাম কোণা `(n-1, 0)` থেকে শুরু করে `mat[r][c] <= mid` হলে পুরো কলামের ওপরের `r+1`টি এলিমেন্ট যোগ করে ডানে (`c++`), নইলে ওপরে (`r--`) গেলে মোট সর্বোচ্চ `2n` ধাপেই গণনা শেষ হয়।",
      en: "Starting at `(n-1, 0)`, if `mat[r][c] <= mid` add `r+1` and move right (`c++`), else move up (`r--`). At most `2n` steps = O(n) per binary search iteration.",
    },
  },
  {
    id: "fx-dsa-018",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Binary Search & Bisection",
    difficulty: "Practitioner",
    question: {
      bn: "একটি স্ট্রিক্টলি ইউনিমোডাল ফাংশন (আগে বাড়ে, তারপর কমে) `f(x)`-এর সর্বোচ্চ মান খুঁজতে `[lo, hi]` রেঞ্জে বাইনারি সার্চে কীভাবে সিদ্ধান্ত নেবে?",
      en: "To find the peak of a strictly unimodal discrete array `arr[0..n-1]` in O(log n), what comparison at `mid` safely discards half the search space?",
    },
    options: [
      { bn: "`arr[mid] < arr[mid + 1]` হলে পিক ডানদিকে (`lo = mid + 1`), নইলে বামদিকে বা `mid`-এ (`hi = mid`)", en: "If `arr[mid] < arr[mid + 1]`, the peak is strictly to the right (`lo = mid + 1`); otherwise `hi = mid`" },
      { bn: "`arr[mid] > arr[0]` হলে `lo = mid + 1`", en: "If `arr[mid] > arr[0]`, set `lo = mid + 1`" },
      { bn: "`arr[lo] < arr[hi]` হলে `lo = mid`", en: "If `arr[lo] < arr[hi]`, set `lo = mid`" },
      { bn: "এটি বাইনারি সার্চে সম্ভব নয়, O(n) লাগবেই", en: "Binary search cannot find peaks; O(n) is required" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "স্লোপ পজিটিভ (`arr[mid] < arr[mid+1]`) মানে আমরা আরোহী অংশে আছি, তাই পিক নিশ্চিত ডানে। স্লোপ নেগেটিভ হলে আমরা পিক বা অবরোহী অংশে আছি, তাই `hi = mid`।",
      en: "A rising slope (`arr[mid] < arr[mid+1]`) guarantees a peak lies to the right; a falling slope guarantees a peak lies at or left of `mid`.",
    },
  },
  {
    id: "fx-dsa-019",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Hashing, Strings & Tries",
    difficulty: "Practitioner",
    question: {
      bn: "Rabin-Karp রোলিং হ্যাশ ব্যবহার করে টেক্সট `T` (দৈর্ঘ্য `n`)-এ প্যাটার্ন `P` (দৈর্ঘ্য `m`) খুঁজতে গিয়ে প্রতিপক্ষ (adversarial input) ইচ্ছাকৃত হ্যাশ কলিশন ঘটিয়ে O(nm) বানিয়ে দিচ্ছে। প্রোডাকশনে এর সেরা প্রতিরক্ষা কী?",
      en: "An adversary crafts inputs causing hash collisions in Rabin-Karp rolling hash, degrading it to O(nm). What is the standard defense?",
    },
    options: [
      { bn: "হ্যাশ মডুলাস ছোট করে 256 করা", en: "Shrink the hash modulus to 256" },
      { bn: "ডাবল হ্যাশিং (দুটি বড় ভিন্ন প্রাইম মডুলাস) বা র‍্যান্ডমাইজড বেস ব্যবহার করা, অথবা KMP-এ সুইচ করা", en: "Use double hashing with two large coprime moduli (or randomized base), or switch to deterministic O(n+m) KMP" },
      { bn: "কলিশন চেক (স্ট্রিং তুলনা) বাদ দেওয়া", en: "Skip exact string comparison on hash match" },
      { bn: "অ্যারে সর্ট করে নেওয়া", en: "Sort the text characters first" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "র‍্যান্ডম বেস + ডাবল হ্যাশ করলে অ্যাডভারসারিয়াল কলিশনের সম্ভাবনা `~10^-18`-এর নিচে নামে; আর গ্যারান্টিড ওয়ার্স্ট-কেস `O(n+m)` চাইলে KMP বা Z-algorithm ব্যবহার করতে হয়।",
      en: "Randomized bases with double hashing make adversarial collisions negligible; for guaranteed worst-case O(n+m), use KMP or Z-algorithm.",
    },
  },
  {
    id: "fx-dsa-020",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Hashing, Strings & Tries",
    difficulty: "Practitioner",
    question: {
      bn: "KMP স্ট্রিং ম্যাচিং অ্যালগরিদমে `text[i]` এবং `pattern[j]` না মিললে `i` কখনো পেছনে ফেরে না, বরং `j = lps[j - 1]` করা হয় কেন?",
      en: "In KMP string matching, when `text[i] != pattern[j]` (with `j > 0`), why do we keep `i` fixed and set `j = lps[j - 1]`?",
    },
    options: [
      { bn: "`lps[j-1]` জানায় ইতিমধ্যে ম্যাচ হওয়া `pattern[0..j-1]`-এর সবচেয়ে বড় প্রপার প্রিফিক্স যা সাফিক্সও বটে, তাই ওই অংশটুকু আবার ম্যাচ না করেই এগোনো যায়", en: "`lps[j-1]` gives the longest proper prefix of `pattern[0..j-1]` that is also a suffix, so those characters are already guaranteed to match" },
      { bn: "`lps` হলো টেক্সটের হ্যাশ ভ্যালু", en: "`lps` stores the rolling hash of the text" },
      { bn: "`j` সবসময় ০ হয়ে যায়", en: "`j` always resets to 0" },
      { bn: "এটি শুধু প্যাটার্নে ডুপ্লিকেট না থাকলে কাজ করে", en: "It only works when the pattern has unique characters" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "কারণ `pattern[0..j-1]` ইতিমধ্যেই `text`-এর সাথে মিলে গেছে। তার দীর্ঘতম প্রিফিক্স-সাফিক্স `k = lps[j-1]` জানা থাকায় প্রথম `k`টি অক্ষর ফের চেক না করেই `pattern[k]` বনাম `text[i]` তুলনা করা যায়।",
      en: "Because `pattern[0..j-1]` already matched `text`, its longest border `k = lps[j-1]` is guaranteed to align with the text suffix ending at `i-1`.",
    },
  },
  {
    id: "fx-dsa-021",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Hashing, Strings & Tries",
    difficulty: "Practitioner",
    question: {
      bn: "Open Addressing (Linear Probing) হ্যাশ টেবিল থেকে একটি কী ডিলিট করার সময় স্লটটিকে সরাসরি `EMPTY` না করে `TOMBSTONE` মার্ক করতে হয় কেন?",
      en: "In an open-addressing (linear probing) hash table, why must deleting a key mark the slot as a `TOMBSTONE` instead of resetting it to `EMPTY`?",
    },
    options: [
      { bn: "গার্বেজ কালেক্টরকে থামাতে", en: "To stop the garbage collector" },
      { bn: "স্লটটি `EMPTY` করে দিলে ওই স্লটের পরে প্রোব চেইনে থাকা অন্য কী-গুলোর সার্চ অকালে থেমে গিয়ে 'not found' দেবে", en: "Setting it to `EMPTY` prematurely terminates probe chains for keys inserted later via collisions, causing false 'not found' lookups" },
      { bn: "`EMPTY` মার্ক করলে ইনসার্শন O(n^2) হয়ে যায়", en: "Marking `EMPTY` makes insertion O(n^2)" },
      { bn: "লিনিয়ার প্রোবিংয়ে ডিলিট করা সম্ভব নয়", en: "Linear probing cannot support deletion at all" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "লিনিয়ার প্রোবিংয়ে লুকআপ `EMPTY` দেখলে থেমে যায়। মাঝখানের কোনো কী মুছে `EMPTY` করলে পরের কলিশন-চাপা কী-গুলো আর খুঁজে পাওয়া যাবে না। `TOMBSTONE` লুকআপকে এগোতে দেয় কিন্তু নতুন ইনসার্টকে সেই স্লট পুনর্ব্যবহার করতে দেয়।",
      en: "Lookup stops at `EMPTY`. A `TOMBSTONE` tells lookup to keep probing while allowing future inserts to reuse the slot.",
    },
  },
  {
    id: "fx-dsa-022",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Hashing, Strings & Tries",
    difficulty: "Practitioner",
    question: {
      bn: "একটি Bloom Filter ব্যবহার করে ১০০ কোটি URL-এর ক্যাশে লুকআপ করা হচ্ছে। Bloom Filter সম্পর্কে কোন বিবৃতিটি **সঠিক**?",
      en: "A Bloom Filter sits in front of a 1-billion-URL cache. Which statement about Bloom Filters is strictly TRUE?",
    },
    options: [
      { bn: "False Negative হতে পারে, কিন্তু False Positive কখনো হয় না", en: "It can produce false negatives, but never false positives" },
      { bn: "False Positive হতে পারে, কিন্তু False Negative (ডিলিশন ছাড়া স্ট্যান্ডার্ড ফিল্টারে) কখনো হয় না", en: "It can produce false positives, but never false negatives (in a standard non-deleting Bloom filter)" },
      { bn: "এটি প্রতিটি URL-এর আসল স্ট্রিং সংরক্ষণ করে", en: "It stores the full original URL strings" },
      { bn: "একটি বিট ০ করে দিলেই নিরাপদে আইটেম ডিলিট করা যায়", en: "Clearing a key's bits safely deletes it without affecting other keys" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "যদি কোনো বিট ০ থাকে তবে আইটেমটি ১০০% নিশ্চিতভাবে নেই (0% False Negative)। সব বিট ১ হলে অন্য আইটেমগুলোর বিট ওভারল্যাপ হতে পারে (False Positive)। ডিলিট করতে চাইলে Counting Bloom Filter লাগে।",
      en: "A 0 bit guarantees absence (zero false negatives). All 1 bits may come from overlapping hashes (false positives). Standard Bloom filters cannot clear bits without breaking other keys.",
    },
  },
  {
    id: "fx-dsa-023",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Hashing, Strings & Tries",
    difficulty: "Practitioner",
    question: {
      bn: "৫ লক্ষ URL রাউট স্টোর করতে গিয়ে সাধারণ Trie (প্রতি নোডে 26-স্লট অ্যারে) প্রচুর RAM নিচ্ছে। লুকআপ O(L) রেখেই মেমরি নাটকীয়ভাবে কমানোর সবচেয়ে কার্যকর কাঠামো কোনটি?",
      en: "Storing 500k URL routes in a naive Trie (fixed child array per character) consumes excessive RAM. Which structure keeps O(L) lookup while drastically cutting node count?",
    },
    options: [
      { bn: "Radix Tree (Compressed Trie / Patricia Trie), যা একক-চাইল্ড চেইনগুলোকে এক এজে কম্প্রেস করে", en: "Radix Tree (Compressed Trie / Patricia Trie), merging single-child character chains into single edges" },
      { bn: "Doubly Linked List", en: "Doubly Linked List" },
      { bn: "Adjacency Matrix", en: "Adjacency Matrix" },
      { bn: "Binary Max-Heap", en: "Binary Max-Heap" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "URL রাউটগুলোতে দীর্ঘ কমন সেগমেন্ট (যেমন `/api/v1/users/`) থাকে। Radix Tree এই একক-চাইল্ড নোডগুলোকে একটি স্ট্রিং-লেবেলযুক্ত এজে সংকুচিত করে, যেমন Go-র `httprouter` বা Linux kernel করে।",
      en: "Radix trees collapse unary paths like `/api/v1/users/` into single edges, slashing pointer overhead while preserving O(L) routing (used in Go's `httprouter` and Linux).",
    },
  },
  {
    id: "fx-dsa-024",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Hashing, Strings & Tries",
    difficulty: "Expert",
    question: {
      bn: "একটি স্ট্রিং `S` (দৈর্ঘ্য `n`)-এ প্রতিটি পজিশন `i` থেকে শুরু হওয়া সাবস্ট্রিংয়ের সাথে `S`-এর প্রিফিক্সের দীর্ঘতম কমন দৈর্ঘ্য O(n) সময়ে বের করার অ্যালগরিদম কোনটি?",
      en: "Which linear-time O(n) algorithm computes, for every index `i`, the length of the longest substring starting at `i` that matches a prefix of `S`?",
    },
    options: [
      { bn: "Z-Algorithm (`[L, R]` Z-box মেইনটেইন করে)", en: "Z-Algorithm (maintaining the rightmost `[L, R]` Z-box)" },
      { bn: "Floyd-Warshall", en: "Floyd-Warshall" },
      { bn: "Bellman-Ford", en: "Bellman-Ford" },
      { bn: "Manacher's Algorithm", en: "Manacher's Algorithm" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "Z-Algorithm ডানতম ম্যাচড উইন্ডো `[L, R]` ধরে রাখে যাতে `i <= R` হলে `Z[i - L]` পুনর্ব্যবহার করা যায়; ফলে `R` ডানে সরে মোট সর্বোচ্চ `n` বার — পুরো অ্যালগরিদম O(n)। (Manacher প্যালিনড্রোমের জন্য।)",
      en: "The Z-Algorithm reuses `Z[i - L]` inside the rightmost `[L, R]` Z-box so `R` advances at most `n` times total, achieving O(n). (Manacher finds palindromes.)",
    },
  },
  {
    id: "fx-dsa-025",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Stacks, Queues & Monotonic",
    difficulty: "Practitioner",
    question: {
      bn: "Largest Rectangle in Histogram সমস্যাটি O(n) সময়ে সমাধান করতে স্ট্যাকে বারের ইনডেক্সগুলো কীভাবে রাখা হয় এবং কখন এরিয়া হিসাব করা হয়?",
      en: "In the O(n) monotonic stack solution for Largest Rectangle in Histogram, what invariant does the stack maintain and when is a bar's maximal area computed?",
    },
    options: [
      { bn: "ক্রমহ্রাসমান (decreasing) উচ্চতা; বড় বার এলে পপ হয়", en: "Monotonically decreasing heights; popped when a taller bar arrives" },
      { bn: "ক্রমবর্ধমান (increasing) উচ্চতা; কোনো ছোট বার এলে স্ট্যাকের শীর্ষ বার পপ হয় এবং তার বাম সীমা হয় নতুন স্ট্যাক টপ ও ডান সীমা হয় বর্তমান ইনডেক্স", en: "Monotonically increasing heights; when a shorter bar arrives, the popped bar's right boundary is the current index and left boundary is the new stack top" },
      { bn: "যেকোনো অর্ডারে রাখা যায়, শেষে সর্ট করা হয়", en: "Arbitrary order, sorted at the end" },
      { bn: "শুধু সর্বোচ্চ উচ্চতার বার স্ট্যাকে রাখা হয়", en: "Only the tallest bar is ever kept in the stack" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "ক্রমবর্ধমান স্ট্যাকে কোনো বার `h` পপ হওয়ার অর্থই হলো: ডানে প্রথম ছোট বার পাওয়া গেছে (`i`) এবং স্ট্যাকে তার ঠিক নিচেই আছে বামের প্রথম ছোট বার (`stack.top()`)। তাই প্রস্থ `i - stack.top() - 1`।",
      en: "Popping bar `h` on a shorter bar at `i` immediately gives both nearest smaller bars: `i` on the right and the new `stack.top()` on the left, yielding width `i - stack.top() - 1`.",
    },
  },
  {
    id: "fx-dsa-026",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Stacks, Queues & Monotonic",
    difficulty: "Practitioner",
    question: {
      bn: "Sliding Window Maximum (`k` সাইজের উইন্ডো) O(n) সময়ে বের করতে Monotonic Decreasing Deque-তে নতুন এলিমেন্ট `nums[i]` ঢোকানোর আগে পেছন (back) থেকে কোন এলিমেন্টগুলো পপ করা হয়?",
      en: "For O(n) Sliding Window Maximum using a monotonic decreasing deque, which elements are popped from the **back** before pushing index `i`?",
    },
    options: [
      { bn: "যেসব ইনডেক্সের মান `<= nums[i]`, কারণ তারা কখনোই আর বর্তমান বা ভবিষ্যতের কোনো উইন্ডোর সর্বোচ্চ মান হতে পারবে না", en: "All indices whose values are `<= nums[i]`, since they can never become the maximum of this or any future window" },
      { bn: "যেসব ইনডেক্সের মান `> nums[i]`", en: "All indices whose values are `> nums[i]`" },
      { bn: "উইন্ডোর বাইরের ইনডেক্সগুলো পেছন থেকে পপ হয়", en: "Out-of-window indices are popped from the back" },
      { bn: "কোনো এলিমেন্ট পপ হয় না যতক্ষণ না ডেকের সাইজ `k` হয়", en: "Nothing is popped until the deque reaches size `k`" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`nums[i]` তাদের চেয়ে বড় (বা সমান) এবং ডানে থাকায় বেশি সময় উইন্ডোতে থাকবে। তাই পেছন থেকে ছোটগুলো বাদ দিলে ডেকের সামনে (`front`) সবসময় বর্তমান উইন্ডোর সর্বোচ্চ মান থাকে।",
      en: "`nums[i]` is both larger/equal and expires later, strictly dominating older smaller elements. Out-of-window indices are popped from the front.",
    },
  },
  {
    id: "fx-dsa-027",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Stacks, Queues & Monotonic",
    difficulty: "Apprentice",
    question: {
      bn: "O(1) `get(key)` এবং O(1) `put(key, value)` সাপোর্ট করা LRU Cache তৈরি করতে কোন দুটি ডেটা স্ট্রাকচার একসাথে ব্যবহার করা হয়?",
      en: "Which pair of data structures is combined to implement an LRU Cache with O(1) `get` and O(1) `put`?",
    },
    options: [
      { bn: "HashMap (`key -> Node*`) এবং Doubly Linked List (মাস্ট-রিসেন্ট থেকে লিস্ট-রিসেন্ট অর্ডার)", en: "HashMap (`key -> Node*`) and Doubly Linked List (most-recent to least-recent order)" },
      { bn: "HashMap এবং Singly Linked List", en: "HashMap and Singly Linked List" },
      { bn: "Binary Search Tree এবং Queue", en: "Binary Search Tree and Queue" },
      { bn: "Min-Heap এবং Dynamic Array", en: "Min-Heap and Dynamic Array" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "Singly Linked List-এ মাঝখানের নোড O(1)-এ আনলিংক করা যায় না কারণ `prev` পয়েন্টার নেই। Doubly Linked List + HashMap দিলে নোড মুভ ও ইভিকশন দুটিই O(1)।",
      en: "A singly linked list cannot unlink an arbitrary node in O(1) without its `prev` pointer. Combining a HashMap with a Doubly Linked List achieves O(1) lookup, promotion, and eviction.",
    },
  },
  {
    id: "fx-dsa-028",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Stacks, Queues & Monotonic",
    difficulty: "Expert",
    question: {
      bn: "LFU (Least Frequently Used) Cache-এ `get` এবং `put` উভয়ই প্রকৃত O(1) সময়ে করতে (অর্থাৎ O(log n) হিপ ছাড়াই) কীভাবে ডিজাইন করা হয়?",
      en: "How do you achieve true O(1) `get` and `put` in an LFU Cache (breaking ties by LRU) without using an O(log n) heap?",
    },
    options: [
      { bn: "`key -> Node` ম্যাপ + `freq -> DoublyLinkedList` ম্যাপ + একটি `minFreq` ইন্টিজার ট্র্যাকার", en: "A `key -> Node` map + a `freq -> DoublyLinkedList` bucket map + a `minFreq` integer tracker" },
      { bn: "শুধু দুটি স্ট্যাক ব্যবহার করে", en: "Using two stacks" },
      { bn: "একটি সর্টেড অ্যারে ও বাইনারি সার্চ দিয়ে", en: "Using a sorted array with binary search" },
      { bn: "LFU-তে O(1) সম্ভব নয়, সর্বনিম্ন O(log n) লাগবেই", en: "O(1) LFU is impossible; O(log n) is a lower bound" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "ফ্রিকোয়েন্সি প্রতি অ্যাক্সেসে কেবল `+1` বাড়ে এবং নতুন আইটেমের ফ্রিকোয়েন্সি সবসময় `1`। তাই `freq -> DLL` বাকেট ও `minFreq` ভ্যারিয়েবল রাখলেই O(1)-এ প্রমোশন ও ইভিকশন সম্ভব।",
      en: "Frequencies only increment by `+1` and new keys start at `1`, so frequency buckets of doubly linked lists plus a `minFreq` pointer support O(1) updates and eviction.",
    },
  },
  {
    id: "fx-dsa-029",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Stacks, Queues & Monotonic",
    difficulty: "Practitioner",
    question: {
      bn: "একটি Min-Stack-এ `push`, `pop`, `top`, `getMin` সব O(1) সময়ে করতে গিয়ে আমরা অতিরিক্ত `minStack` না রেখেই O(1) এক্সট্রা স্পেসে কীভাবে কাজটি করতে পারি?",
      en: "How can a Min-Stack support O(1) `getMin()` using O(1) extra space (no auxiliary stack) for integer values?",
    },
    options: [
      { bn: "নতুন মান `x < minVal` হলে স্ট্যাকে এনকোডেড মান `2*x - minVal` পুশ করে `minVal = x` করা (এবং পপের সময় রিভার্স করা)", en: "When `x < minVal`, push the encoded marker `2*x - minVal` and set `minVal = x` (decoding `oldMin = 2*minVal - top` on pop)" },
      { bn: "প্রতিবার `getMin` কল করলে স্ট্যাক স্ক্যান করা", en: "Scan the stack on each `getMin` call" },
      { bn: "স্ট্যাককে সবসময় সর্টেড রাখা", en: "Keep the stack sorted at all times" },
      { bn: "শুধু `minVal` ভ্যারিয়েবল রাখলেই হবে, এনকোডিং লাগবে না", en: "Store only `minVal` with no encoding" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "যেহেতু `x < minVal`, তাই `2*x - minVal < x` (নতুন `minVal`-এর চেয়ে ছোট) — এটাই ফ্ল্যাগ হিসেবে কাজ করে যে পপ করার সময় আগের `minVal = 2*minVal - top` রিকভার করতে হবে (64-bit বা BigInt দিয়ে ওভারফ্লো এড়িয়ে)।",
      en: "Because `2*x - minVal < x`, any stored value below current `minVal` signals an encoded minimum transition, allowing O(1) recovery of the previous minimum (using wide integers to avoid overflow).",
    },
  },
  {
    id: "fx-dsa-030",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Stacks, Queues & Monotonic",
    difficulty: "Apprentice",
    question: {
      bn: "দুটি স্ট্যাক (`inStack`, `outStack`) দিয়ে Queue ইমপ্লিমেন্ট করলে `dequeue()`-এর অ্যামোর্টাইজড টাইম কমপ্লেক্সিটি O(1) হয় কোন শর্তে?",
      en: "When implementing a Queue with two stacks (`inStack`, `outStack`), under what condition is `dequeue()` O(1) amortized?",
    },
    options: [
      { bn: "প্রতি `enqueue`-এর পর `inStack` থেকে `outStack`-এ সব এলিমেন্ট সরালে", en: "Moving all items to `outStack` after every `enqueue`" },
      { bn: "কেবল `outStack` খালি হলেই `inStack`-এর সব এলিমেন্ট `outStack`-এ ট্রান্সফার করলে", en: "Transferring elements from `inStack` to `outStack` ONLY when `outStack` is empty" },
      { bn: "প্রতি `dequeue`-এর পর দুটো স্ট্যাক সোয়াপ করলে", en: "Swapping both stacks after every `dequeue`" },
      { bn: "স্ট্যাকের সাইজ ১০০-এর কম হলে", en: "Only when queue size is under 100" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "কেবল `outStack` খালি হলে ট্রান্সফার করলে প্রতিটি এলিমেন্ট জীবনে একবার `inStack`-এ পুশ, একবার `outStack`-এ মুভ এবং একবার পপ হয় — মোট ৩টি O(1) ধাপ।",
      en: "Lazy transfer when `outStack` empties ensures each element is pushed once, moved once, and popped once — O(1) amortized per operation.",
    },
  },
  {
    id: "fx-dsa-031",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Trees, BSTs & Range Queries",
    difficulty: "Expert",
    question: {
      bn: "Morris Inorder Traversal ব্যবহার করে O(1) অক্সিলিয়ারি স্পেসে বাইনারি ট্রি ট্রাভার্স করার মূল কৌশল কী?",
      en: "What is the core mechanism that enables Morris Inorder Traversal to traverse a binary tree in O(1) auxiliary space (no recursion or explicit stack)?",
    },
    options: [
      { bn: "প্রতিটি নোডের ইনঅর্ডার প্রেডিসেসরের (বাম সাবট্রির ডানতম নোড) খালি `right` পয়েন্টারকে সাময়িকভাবে বর্তমান নোডে লিংক করা, এবং ফেরার পথে তা মুছে ট্রি আগের অবস্থায় ফিরিয়ে দেওয়া", en: "Temporarily threading each node's inorder predecessor's null `right` pointer back to the current node, then restoring it to null on the second visit" },
      { bn: "প্রতিটি নোডে একটি প্যারেন্ট পয়েন্টার যোগ করা", en: "Adding a parent pointer field to every node" },
      { bn: "ট্রিকে প্রথমে অ্যারেতে কপি করা", en: "Copying the tree into a flat array first" },
      { bn: "রুট নোডের মান XOR করে রাখা", en: "XOR-ing node pointers with the root address" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "Morris ট্রাভার্সাল লিফ নোডগুলোর অব্যবহৃত `right` পয়েন্টারকে থ্রেড হিসেবে ব্যবহার করে। প্রতিটি এজ সর্বোচ্চ ২-৩ বার ভিজিট হয়, তাই সময় O(n) এবং স্পেস O(1) — এবং শেষে ট্রি অপরিবর্তিত থাকে।",
      en: "Morris traversal threads null `right` pointers of inorder predecessors back to ancestors and cleans them up on revisit, achieving O(n) time and O(1) space without mutating the final tree.",
    },
  },
  {
    id: "fx-dsa-032",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Trees, BSTs & Range Queries",
    difficulty: "Expert",
    question: {
      bn: "একটি স্ট্যাটিক রুটেড ট্রিতে (`N = 10^5` নোড) `Q = 10^5`টি Lowest Common Ancestor (LCA) কুয়েরি প্রতিটি `O(log N)` সময়ে উত্তর দেওয়ার স্ট্যান্ডার্ড টেকনিক কোনটি?",
      en: "Given a static rooted tree of `N = 10^5` nodes, what standard technique answers `Q = 10^5` Lowest Common Ancestor (LCA) queries in `O(log N)` per query?",
    },
    options: [
      { bn: "প্রতি কুয়েরিতে রুট থেকে DFS চালানো", en: "Running DFS from the root per query" },
      { bn: "Binary Lifting: `up[u][k]` টেবিলে প্রতিটি নোডের `2^k`-তম অ্যানসেস্টর প্রি-কম্পিউট করা (`O(N log N)` প্রিপ্রসেসিং)", en: "Binary Lifting: precomputing `up[u][k]` (the `2^k`-th ancestor of `u`) in `O(N log N)` preprocessing" },
      { bn: "ব্রেডথ-ফার্স্ট সার্চ (BFS) প্রতি জোড়ার জন্য", en: "BFS between each query pair" },
      { bn: "কাদানেস অ্যালগরিদম", en: "Kadane's algorithm" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "Binary Lifting প্রথমে গভীর নোডটিকে সমান গভীরতায় তোলে, তারপর বড় পাওয়ার `2^k` থেকে নিচে নেমে দুজনকে LCA-এর ঠিক নিচে এনে থামায় — প্রতি কুয়েরি O(log N)।",
      en: "Binary lifting equalizes node depths using powers of 2, then lifts both nodes together until just below their LCA in O(log N) per query.",
    },
  },
  {
    id: "fx-dsa-033",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Trees, BSTs & Range Queries",
    difficulty: "Practitioner",
    question: {
      bn: "ডাটাবেস ইনডেক্সে (যেমন PostgreSQL, InnoDB) AVL বা Red-Black Tree-এর বদলে B+Tree ব্যবহার করা হয় কেন?",
      en: "Why do database storage engines (like PostgreSQL and InnoDB) use B+Trees instead of AVL or Red-Black trees for disk-backed indexes?",
    },
    options: [
      { bn: "B+Tree-এ র‍্যান্ডম অ্যাক্সেস O(1)", en: "B+Trees offer O(1) random access" },
      { bn: "উচ্চ ফ্যান-আউট (প্রতি 8KB/16KB পেজে শত শত কী) হওয়ায় ট্রির উচ্চতা মাত্র ৩-৪ হয় (কম ডিস্ক I/O), এবং লিফ নোডগুলো লিংকড থাকায় রেঞ্জ স্ক্যান সুপার-ফাস্ট হয়", en: "High fan-out per 8KB/16KB page keeps tree height at 3–4 (minimizing disk I/O), and linked leaf pages make range scans sequential and fast" },
      { bn: "Red-Black Tree সর্টেড ডেটা রাখতে পারে না", en: "Red-Black trees cannot store sorted keys" },
      { bn: "B+Tree কখনো ব্যালেন্সিং করে না", en: "B+Trees never need rebalancing" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "১০ কোটি রো-তে বাইনারি ট্রির উচ্চতা ~২৭ (২৭টি ডিস্ক সিক!), আর B+Tree-এ উচ্চতা মাত্র ৩–৪। পাশাপাশি সব রেকর্ড লিফে লিংকড থাকায় `BETWEEN` রেঞ্জ কুয়েরি সিকোয়েনশিয়াল পেজ রিডে চলে।",
      en: "100M rows need ~27 hops in a binary tree vs 3–4 page reads in a B+Tree, and linked leaves turn `BETWEEN` range queries into fast sequential scans.",
    },
  },
  {
    id: "fx-dsa-034",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Trees, BSTs & Range Queries",
    difficulty: "Practitioner",
    question: {
      bn: "AVL Tree এবং Red-Black Tree-এর মধ্যে প্র্যাকটিক্যাল ট্রেড-অফ কোনটি সঠিক?",
      en: "Which statement accurately describes the practical trade-off between AVL Trees and Red-Black Trees?",
    },
    options: [
      { bn: "AVL বেশি স্ট্রিক্টলি ব্যালেন্সড (উচ্চতা ≤ 1.44 log n) হওয়ায় রিড-হেভি ওয়ার্কলোডে কিছুটা দ্রুত, আর Red-Black-এ ইনসার্ট/ডিলিটে সর্বোচ্চ ২-৩টি রোটেশন লাগে বলে রাইট-হেভি ম্যাপে (যেমন C++ `std::map`) বেশি ব্যবহৃত হয়", en: "AVL trees are more strictly balanced (faster reads), while Red-Black trees bound rotations per insert/delete to O(1), making them preferred for write-heavy maps like C++ `std::map`" },
      { bn: "Red-Black Tree-এর সার্চ কমপ্লেক্সিটি O(1)", en: "Red-Black trees have O(1) lookup" },
      { bn: "AVL Tree-তে ডিলিট অপারেশন O(n)", en: "Deletion in AVL trees is O(n)" },
      { bn: "দুটির পারফরম্যান্স সব ওয়ার্কলোডে হুবহু এক", en: "Both have identical rotation counts in every workload" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "AVL-এ ডিলিটের পর রুট পর্যন্ত O(log n) রোটেশন লাগতে পারে, কিন্তু Red-Black-এ ডিলিটে সর্বোচ্চ ৩টি ও ইনসার্টে সর্বোচ্চ ২টি রোটেশন লাগে।",
      en: "AVL deletion may trigger O(log n) rotations up to the root, whereas Red-Black trees require at most 2 rotations on insert and 3 on delete.",
    },
  },
  {
    id: "fx-dsa-035",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Trees, BSTs & Range Queries",
    difficulty: "Practitioner",
    question: {
      bn: "Fenwick Tree (Binary Indexed Tree)-এ পয়েন্ট আপডেটের সময় `i += i & -i` এবং প্রিফিক্স সাম কুয়েরিতে `i -= i & -i` ব্যবহার করা হয়। এখানে `i & -i` কী নির্দেশ করে?",
      en: "In a Fenwick Tree (Binary Indexed Tree), update uses `i += i & -i` and prefix query uses `i -= i & -i`. What does `i & -i` compute?",
    },
    options: [
      { bn: "`i`-এর সবচেয়ে বামের (most significant) সেট বিট", en: "The most significant set bit of `i`" },
      { bn: "`i`-এর সবচেয়ে ডানের (least significant) সেট বিট, যা `bit[i]` রেঞ্জটির দৈর্ঘ্য নির্দেশ করে", en: "The least significant set bit (LSB) of `i`, which equals the range length covered by `bit[i]`" },
      { bn: "`i`-কে ২ দিয়ে ভাগফল", en: "Integer division of `i` by 2" },
      { bn: "`i`-এর ১-এর সংখ্যা (popcount)", en: "The popcount (number of 1-bits) of `i`" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "Two's complement-এ `-i = ~i + 1`, তাই `i & -i` কেবল সর্বনিম্ন সেট বিটটি রাখে। যেমন `12 (1100b)`-এর জন্য `12 & -12 = 4`, অর্থাৎ `bit[12]` শেষ ৪টি এলিমেন্ট `(9..12)` ধারণ করে।",
      en: "In two's complement, `i & -i` isolates the lowest set bit. For `i = 12 (1100b)`, `12 & -12 = 4`, meaning `bit[12]` aggregates the 4 elements `[9..12]`.",
    },
  },
  {
    id: "fx-dsa-036",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Trees, BSTs & Range Queries",
    difficulty: "Expert",
    question: {
      bn: "Segment Tree-তে রেঞ্জ আপডেট (`[l, r]`-এ `+val`) O(log n) সময়ে করতে Lazy Propagation ব্যবহার করা হয়। একটি নোডের `lazy` ভ্যালু চাইল্ড নোডগুলোতে কখন `pushDown` করা বাধ্যতামূলক?",
      en: "In a Segment Tree with Lazy Propagation, when is it mandatory to `pushDown` a node's pending `lazy` value to its children?",
    },
    options: [
      { bn: "প্রতিটি রেঞ্জ আপডেটের পর পুরো ট্রি রুট থেকে লিফ পর্যন্ত পুশ করতে হবে", en: "Immediately down to all leaves after every range update" },
      { bn: "যেকোনো রেঞ্জ আপডেট বা কুয়েরি যখন ওই নোডে আংশিকভাবে ওভারল্যাপ করে চাইল্ড নোডে নামতে যায়, তার ঠিক আগে", en: "Right before descending into children during any partial-overlap update or query" },
      { bn: "শুধুমাত্র কুয়েরির সময়, আপডেটের সময় কখনো নয়", en: "Only during queries, never during updates" },
      { bn: "কেবল যখন `lazy == 0` হয়", en: "Only when `lazy == 0`" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "যদি আপডেট বা কুয়েরি পুরো নোড কভার করে, চাইল্ডে নামার দরকার নেই। কিন্তু আংশিক ওভারল্যাপে চাইল্ডে নামার আগে `pushDown` না করলে চাইল্ডের পুরনো (stale) ডেটায় ভুল হিসাব হবে।",
      en: "Full overlaps update/read the current node directly. Any partial overlap descending into children must `pushDown` first so children do not compute on stale values.",
    },
  },
  {
    id: "fx-dsa-037",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Trees, BSTs & Range Queries",
    difficulty: "Practitioner",
    question: {
      bn: "একটি স্ট্যাটিক (অপরিবর্তনীয়) অ্যারেতে `10^6`টি Range Minimum Query (RMQ) প্রতি কুয়েরি **O(1)** সময়ে উত্তর দিতে কোন ডেটা স্ট্রাকচার ব্যবহার করা হয় এবং কেন এটি Range Sum-এ O(1) দেয় না?",
      en: "Which structure answers Range Minimum Queries (RMQ) on a static array in **O(1)** per query, and why does that O(1) overlap trick NOT work for Range Sum?",
    },
    options: [
      { bn: "Sparse Table: `min(a, a) = a` (idempotent) হওয়ায় দুটি ওভারল্যাপিং পাওয়ার-অফ-২ ব্লক নেওয়া যায়, কিন্তু `sum` idempotent নয় (ওভারল্যাপ অংশ দুবার যোগ হয়ে যাবে)", en: "Sparse Table: `min` is idempotent (`min(x,x) = x`) allowing two overlapping power-of-2 blocks, whereas `sum` double-counts overlaps" },
      { bn: "Fenwick Tree: এটি সবসময় O(1)", en: "Fenwick Tree: it is always O(1)" },
      { bn: "Trie: এটি শুধু মিনিমাম রাখে", en: "Trie: it only stores minimums" },
      { bn: "HashMap: সব জোড়ার উত্তর স্টোর করে O(n) স্পেসে", en: "HashMap: stores all pairs in O(n) space" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "Sparse Table `O(n log n)` প্রিপ্রসেসিংয়ে যেকোনো রেঞ্জ `[l, r]`-কে দুটি `2^k` দৈর্ঘ্যের ওভারল্যাপিং ব্লকে ভাগ করে। `min`, `max`, `gcd`, `&`, `|` idempotent বলে O(1) কুয়েরি সম্ভব।",
      en: "Sparse Tables cover `[l, r]` with two overlapping `2^k` intervals in O(1), which requires an idempotent operation (`min`, `max`, `gcd`, bitwise AND/OR).",
    },
  },
  {
    id: "fx-dsa-038",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Heaps & Priority Queues",
    difficulty: "Practitioner",
    question: {
      bn: "একটি অবিরাম ডেটা স্ট্রিম থেকে প্রতি নতুন সংখ্যা যোগ হওয়ার পর চলমান মিডিয়ান (Running Median) O(log n) সময়ে বের করতে কোন দুটি হিপ কীভাবে ব্যবহার করা হয়?",
      en: "To maintain the Running Median of a number stream in O(log n) per insert and O(1) per query, how are two heaps configured?",
    },
    options: [
      { bn: "বাম অর্ধেকের (ছোট সংখ্যাগুলোর) জন্য Max-Heap এবং ডান অর্ধেকের (বড় সংখ্যাগুলোর) জন্য Min-Heap, যাদের সাইজের পার্থক্য সর্বোচ্চ ১ রাখা হয়", en: "A Max-Heap for the smaller half and a Min-Heap for the larger half, rebalanced so their sizes differ by at most 1" },
      { bn: "বাম অর্ধেকের জন্য Min-Heap এবং ডান অর্ধেকের জন্য Max-Heap", en: "A Min-Heap for the smaller half and a Max-Heap for the larger half" },
      { bn: "দুটিই Min-Heap", en: "Two Min-Heaps" },
      { bn: "একটি Max-Heap-ই যথেষ্ট", en: "A single Max-Heap is sufficient" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "ছোট অর্ধেকের সর্বোচ্চ (`leftMax.top()`) এবং বড় অর্ধেকের সর্বনিম্ন (`rightMin.top()`) ঠিক মাঝখানে অবস্থান করে, ফলে O(1)-এ মিডিয়ান পাওয়া যায়।",
      en: "The boundary between halves sits at the roots (`leftMax.top()` and `rightMin.top()`), exposing the exact median in O(1) time.",
    },
  },
  {
    id: "fx-dsa-039",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Heaps & Priority Queues",
    difficulty: "Practitioner",
    question: {
      bn: "১ কোটি লগ রেকর্ড থেকে সবচেয়ে বড় `K = 100`টি লেটেন্সি ভ্যালু বের করতে হবে (স্ট্রিমিং ডেটা, পুরোটা RAM-এ রাখা যাবে না)। সেরা অ্যালগরিদম কোনটি?",
      en: "You must find the top `K = 100` highest latency values from a stream of 10 million records that does not fit in RAM. What is the optimal structure?",
    },
    options: [
      { bn: "সব রেকর্ড ডিস্কে রেখে External Sort করা", en: "External merge sort on disk" },
      { bn: "`K` সাইজের একটি **Min-Heap** রাখা: নতুন ভ্যালু `heap.top()`-এর চেয়ে বড় হলে পপ করে নতুনটি পুশ করা — O(N log K) সময় ও O(K) স্পেস", en: "Maintain a size-`K` **Min-Heap**: if an incoming value exceeds `heap.top()`, replace the root — O(N log K) time and O(K) space" },
      { bn: "`K` সাইজের একটি Max-Heap রাখা", en: "Maintain a size-`K` Max-Heap" },
      { bn: "QuickSelect চালানো (যদিও স্ট্রিম RAM-এ নেই)", en: "Run in-memory QuickSelect" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "টপ-K **বড়** মান রাখতে **Min-Heap** লাগে, কারণ রুটে থাকে বর্তমান টপ-K-এর সবচেয়ে দুর্বল (ছোট) মানটি যা নতুন বড় মান এলে সাথে সাথে ইভিক্ট করা যায়।",
      en: "A size-`K` Min-Heap keeps the smallest of the current top-K at the root so any larger incoming element evicts it in O(log K) using only O(K) memory.",
    },
  },
  {
    id: "fx-dsa-040",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Heaps & Priority Queues",
    difficulty: "Practitioner",
    question: {
      bn: "মোট `N`টি এলিমেন্ট `k`টি সর্টেড লিস্টে ভাগ করা আছে। Min-Heap দিয়ে সবগুলো মার্জ করলে টাইম ও স্পেস কমপ্লেক্সিটি কত?",
      en: "Merging `k` sorted lists containing `N` total elements using a Min-Heap has what time and auxiliary space complexity?",
    },
    options: [
      { bn: "সময় O(N log N), স্পেস O(N)", en: "Time O(N log N), Space O(N)" },
      { bn: "সময় O(N log k), স্পেস O(k)", en: "Time O(N log k), Space O(k)" },
      { bn: "সময় O(N * k), স্পেস O(1)", en: "Time O(N * k), Space O(1)" },
      { bn: "সময় O(k log N), স্পেস O(k)", en: "Time O(k log N), Space O(k)" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "হিপে প্রতি মুহূর্তে প্রতিটি লিস্ট থেকে সর্বোচ্চ ১টি করে মোট `<= k` এলিমেন্ট থাকে। প্রতিটি `N` এলিমেন্ট একবার পুশ ও পপ হয় `O(log k)` সময়ে, তাই মোট সময় `O(N log k)` এবং হিপ স্পেস `O(k)`।",
      en: "The heap holds at most one head element per list (`<= k`). Each of the `N` elements is pushed and popped once in `O(log k)`, giving `O(N log k)` time and `O(k)` space.",
    },
  },
  {
    id: "fx-dsa-041",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Heaps & Priority Queues",
    difficulty: "Practitioner",
    question: {
      bn: "Huffman Coding-এ প্রতি ধাপে সবচেয়ে কম ফ্রিকোয়েন্সির দুটি নোড একত্রিত করে একটি প্রিফিক্স-ফ্রি বাইনারি কোড তৈরি করা হয়। এটি অপ্টিমাল কেন?",
      en: "Why does Huffman Coding's greedy choice—repeatedly merging the two lowest-frequency symbols—guarantee an optimal prefix-free binary code?",
    },
    options: [
      { bn: "সবচেয়ে কম ফ্রিকোয়েন্সির দুটি অক্ষরকে সবচেয়ে বেশি গভীরতায় (সিবলিং হিসেবে) রাখলে গড় বিট দৈর্ঘ্য ন্যূনতম হয় (greedy choice + optimal substructure)", en: "Placing the two least-frequent symbols as deepest siblings minimizes expected code length (satisfies greedy-choice property and optimal substructure)" },
      { bn: "কারণ সব অক্ষরের কোড দৈর্ঘ্য সমান হয়", en: "Because all symbols end up with equal code length" },
      { bn: "কারণ এটি শুধু ASCII অক্ষরের জন্য কাজ করে", en: "Because it only applies to ASCII characters" },
      { bn: "এটি অপ্টিমাল নয়, শুধু হিউরিস্টিক", en: "It is only a heuristic, not optimal" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "এক্সচেঞ্জ আর্গুমেন্টে প্রমাণ করা যায়: যেকোনো অপ্টিমাল ট্রিতে সবচেয়ে গভীর দুটি লিফকে সর্বনিম্ন ফ্রিকোয়েন্সির দুটি প্রতীকের সাথে অদলবদল করলে মোট খরচ কখনোই বাড়ে না।",
      en: "By an exchange argument, swapping the two lowest-frequency symbols into the deepest sibling positions of any optimal tree never increases total weighted path length.",
    },
  },
  {
    id: "fx-dsa-042",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Heaps & Priority Queues",
    difficulty: "Practitioner",
    question: {
      bn: "একটি অ্যারেতে `k`-তম বৃহত্তম এলিমেন্ট বের করতে Randomized QuickSelect ব্যবহার করলে গড় (expected) ও ওয়ার্স্ট-কেস টাইম কমপ্লেক্সিটি কত?",
      en: "What are the expected and worst-case time complexities of Randomized QuickSelect for finding the `k`-th largest element in an unsorted array?",
    },
    options: [
      { bn: "গড় O(n log n), ওয়ার্স্ট-কেস O(n^2)", en: "Expected O(n log n), worst-case O(n^2)" },
      { bn: "গড় O(n), ওয়ার্স্ট-কেস O(n^2)", en: "Expected O(n), worst-case O(n^2)" },
      { bn: "গড় O(log n), ওয়ার্স্ট-কেস O(n)", en: "Expected O(log n), worst-case O(n)" },
      { bn: "গড় O(n), ওয়ার্স্ট-কেস O(n log n)", en: "Expected O(n), worst-case O(n log n)" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "QuickSort-এর মতো দুই অর্ধে না গিয়ে QuickSelect কেবল একটি পার্টিশনে রিকার্স করে: `n + n/2 + n/4 + ... = 2n = O(n)` গড়ে। কিন্তু প্রতিবার সবচেয়ে খারাপ পিভট পড়লে O(n^2) হতে পারে।",
      en: "Unlike QuickSort, QuickSelect recurses on only one side (`n + n/2 + n/4 + ... = O(n)` expected), though adversarial/unlucky pivots degrade it to O(n^2).",
    },
  },
  {
    id: "fx-dsa-043",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Graphs & Shortest Paths",
    difficulty: "Apprentice",
    question: {
      bn: "Kahn-এর অ্যালগরিদম (BFS + `inDegree` অ্যারে) দিয়ে একটি ডাইরেক্টেড গ্রাফের Topological Sort করার পর কীভাবে বুঝবে গ্রাফটিতে **সাইকেল (cycle)** আছে?",
      en: "When running Kahn's BFS topological sort using an `inDegree` array, how do you detect that the directed graph contains a cycle?",
    },
    options: [
      { bn: "শুরুতেই সব নোডের `inDegree` সমান হলে", en: "If all nodes start with equal `inDegree`" },
      { bn: "BFS শেষ হওয়ার পর প্রসেস হওয়া নোডের সংখ্যা মোট নোড `V`-এর চেয়ে কম হলে", en: "If the number of processed/output nodes after the queue empties is strictly less than `V`" },
      { bn: "কিউ-এর সাইজ ২-এর বেশি হলে", en: "If the queue size ever exceeds 2" },
      { bn: "Kahn-এর অ্যালগরিদম সাইকেল ধরতে পারে না", en: "Kahn's algorithm cannot detect cycles" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "কোনো সাইকেলে থাকা নোডগুলোর `inDegree` কখনোই ০ হয় না, তাই তারা কখনো কিউতে ঢুকতেই পারে না। ফলে `processedCount < V` হলেই নিশ্চিত সাইকেল আছে।",
      en: "Nodes inside (or reachable only from) a directed cycle never drop to `inDegree == 0`, so `processedCount < V` guarantees at least one cycle.",
    },
  },
  {
    id: "fx-dsa-044",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Graphs & Shortest Paths",
    difficulty: "Practitioner",
    question: {
      bn: "একটি গ্রাফে **ঋণাত্মক ওজনের এজ (negative edge weight)** থাকলে (কোনো নেগেটিভ সাইকেল না থাকলেও) স্ট্যান্ডার্ড Dijkstra অ্যালগরিদম কেন ভুল উত্তর দিতে পারে?",
      en: "Why can standard Dijkstra's algorithm return the wrong shortest path when a graph has **negative edge weights** (even with no negative cycles)?",
    },
    options: [
      { bn: "কারণ Dijkstra ইনফিনিট লুপে পড়ে", en: "Because Dijkstra enters an infinite loop" },
      { bn: "কারণ Dijkstra ধরে নেয় মিনিমাম দূরত্বের নোড একবার পপ/ফাইনালাইজ হলে পরে কোনো পথ দিয়ে তার দূরত্ব আর কমবে না — যা নেগেটিভ এজে ভেঙে যায়", en: "Because Dijkstra greedily finalizes the closest popped vertex assuming future paths can only add non-negative cost — which negative edges violate" },
      { bn: "কারণ Min-Heap নেগেটিভ সংখ্যা স্টোর করতে পারে না", en: "Because a Min-Heap cannot store negative numbers" },
      { bn: "Dijkstra নেগেটিভ এজে সবসময় সঠিক উত্তর দেয়", en: "Dijkstra is always correct with negative edges" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "ধরো `A->B (5)`, `A->C (2)`, `B->C (-4)`। Dijkstra আগে `C (2)` ফাইনালাইজ করবে, কিন্তু পরে `A->B->C` পথে দূরত্ব `1` হয়! নেগেটিভ এজ থাকলে Bellman-Ford (`O(VE)`) ব্যবহার করতে হয়।",
      en: "With `A->B (5)`, `A->C (2)`, `B->C (-4)`, Dijkstra finalizes `C` at cost 2 before discovering `A->B->C = 1`. Use Bellman-Ford (`O(VE)`) when negative weights exist.",
    },
  },
  {
    id: "fx-dsa-045",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Graphs & Shortest Paths",
    difficulty: "Practitioner",
    question: {
      bn: "একটি ওয়েটেড গ্রাফে প্রতিটি এজের ওজন কেবল **`0` অথবা `1`**। সোর্স থেকে শর্টেস্ট পাথ `O(V + E)` সময়ে (হিপের `log V` ছাড়াই!) বের করার অ্যালগরিদম কোনটি?",
      en: "Every edge in a graph has weight strictly **`0` or `1`**. Which algorithm finds single-source shortest paths in `O(V + E)` time without a priority queue?",
    },
    options: [
      { bn: "0-1 BFS (Deque ব্যবহার করে: ওজন `0` হলে `push_front`, ওজন `1` হলে `push_back`)", en: "0-1 BFS using a Deque: `push_front` on weight-0 edges and `push_back` on weight-1 edges" },
      { bn: "Floyd-Warshall", en: "Floyd-Warshall" },
      { bn: "Bellman-Ford", en: "Bellman-Ford" },
      { bn: "Prim's Algorithm", en: "Prim's Algorithm" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "Deque-তে যেকোনো মুহূর্তে সর্বোচ্চ দুটি ডিসট্যান্স লেভেল (`d` ও `d+1`) সর্টেড অবস্থায় থাকে — ওজন 0 সামনে এবং ওজন 1 পেছনে রাখলে এটি O(1) প্রাইওরিটি কিউয়ের মতো কাজ করে।",
      en: "Pushing 0-weight relaxations to the front and 1-weight relaxations to the back keeps the deque sorted across at most two distance levels (`d` and `d+1`), running in O(V + E).",
    },
  },
  {
    id: "fx-dsa-046",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Graphs & Shortest Paths",
    difficulty: "Practitioner",
    question: {
      bn: "Floyd-Warshall অল-পেয়ার্স শর্টেস্ট পাথ অ্যালগরিদমে ৩টি নেস্টেড লুপের (`k`, `i`, `j`) মধ্যে ইন্টারমিডিয়েট ভার্টেক্স **`k`-এর লুপটি সবার বাইরে** না রাখলে কী ভুল হয়?",
      en: "In Floyd-Warshall all-pairs shortest paths, why MUST the intermediate vertex loop `k` be the **outermost** loop over `i` and `j`?",
    },
    options: [
      { bn: "ভেতরে রাখলে টাইম কমপ্লেক্সিটি O(V^4) হয়ে যায়", en: "Putting `k` inside increases complexity to O(V^4)" },
      { bn: "DP ইনভ্যারিয়েন্ট হলো `dist[i][j]` কেবল `{0..k}` ইন্টারমিডিয়েট নোড ব্যবহার করে অপ্টিমাল; `k` ভেতরে রাখলে `dist[i][k]` ও `dist[k][j]` তখনও সম্পূর্ণ রিল্যাক্স না হওয়ায় মাল্টি-হপ পাথ মিস হয়", en: "The DP invariant requires `dist[i][k]` and `dist[k][j]` to already consider intermediates `{0..k-1}`; placing `k` inside fails to chain multi-hop shortest paths" },
      { bn: "লুপের অর্ডার পরিবর্তন করলে উত্তর বদলায় না", en: "Loop order does not affect correctness" },
      { bn: "শুধু ক্যাশ লোকালিটির জন্য `k` বাইরে রাখা হয়", en: "`k` is outermost purely for CPU cache locality" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "Floyd-Warshall আসলে `dp[k][i][j] = min(dp[k-1][i][j], dp[k-1][i][k] + dp[k-1][k][j])`-এর স্পেস-অপ্টিমাইজড রূপ। `k` বাইরে না থাকলে আগের স্টেটের সব পাথ তৈরি হয় না।",
      en: "Floyd-Warshall is DP over the allowed intermediate set `{0..k}`. Without `k` as the outer loop, subpaths through earlier intermediates aren't finalized before combining.",
    },
  },
  {
    id: "fx-dsa-047",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Graphs & Shortest Paths",
    difficulty: "Expert",
    question: {
      bn: "একটি আনডাইরেক্টেড নেটওয়ার্ক গ্রাফে কোন লিংক (এজ) কেটে গেলে নেটওয়ার্ক দুটি বিচ্ছিন্ন অংশে ভাগ হয়ে যাবে (Bridge / Critical Connection)? Tarjan-এর DFS-এ এজ `(u, v)` (যেখানে `v` হলো `u`-এর ট্রি চাইল্ড) ব্রিজ হওয়ার শর্ত কী?",
      en: "In Tarjan's DFS bridge-finding algorithm on an undirected graph, when is a tree edge `(u, v)` (with `v` as DFS child of `u`) guaranteed to be a bridge?",
    },
    options: [
      { bn: "`low[v] > disc[u]` — অর্থাৎ `v`-এর সাবট্রি থেকে কোনো ব্যাক-এজ `u` বা তার উপরের কোনো অ্যানসেস্টরে পৌঁছাতে পারে না", en: "`low[v] > disc[u]` — meaning no back-edge from `v`'s subtree can reach `u` or any ancestor of `u`" },
      { bn: "`low[v] == disc[u]`", en: "`low[v] == disc[u]`" },
      { bn: "`low[v] < disc[u]`", en: "`low[v] < disc[u]`" },
      { bn: "`degree(u) == 2`", en: "`degree(u) == 2`" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "যদি `low[v] <= disc[u]` হয়, তবে `v`-এর সাবট্রি থেকে `u` বা তার ওপরের নোডে বিকল্প ব্যাক-এজ আছে, তাই `(u, v)` কাটলেও গ্রাফ বিচ্ছিন্ন হবে না। কেবল `low[v] > disc[u]` হলেই এটি ব্রিজ।",
      en: "If `low[v] <= disc[u]`, a back-edge provides an alternate path back to `u` or higher. Strict inequality `low[v] > disc[u]` proves `(u, v)` is the sole connection.",
    },
  },
  {
    id: "fx-dsa-048",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Graphs & Shortest Paths",
    difficulty: "Practitioner",
    question: {
      bn: "Disjoint Set Union (Union-Find)-এ **Path Compression** এবং **Union by Rank/Size** একসাথে ব্যবহার করলে `m`টি অপারেশনের অ্যামোর্টাইজড কমপ্লেক্সিটি কত?",
      en: "When combining **Path Compression** with **Union by Rank/Size** in a Disjoint Set Union (DSU), what is the amortized time per operation?",
    },
    options: [
      { bn: "O(log n)", en: "O(log n)" },
      { bn: "O(α(n)) — ইনভার্স অ্যাকারম্যান ফাংশন (বাস্তব সব ইনপুটের জন্য `≤ 4`, প্রায় O(1))", en: "O(α(n)) — the inverse Ackermann function (`≤ 4` for all practical input sizes, effectively constant)" },
      { bn: "O(sqrt(n))", en: "O(sqrt(n))" },
      { bn: "O(n)", en: "O(n)" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "Tarjan প্রমাণ করেছেন উভয় অপ্টিমাইজেশন একসাথে থাকলে প্রতি অপারেশনে `O(α(n))` সময় লাগে, যেখানে `α(2^(2^(2^16))) <= 5`।",
      en: "Tarjan proved that path compression + union by rank/size yields `O(α(n))` amortized time per operation, where `α(n) <= 4` even for `n = 10^80`.",
    },
  },
  {
    id: "fx-dsa-049",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Graphs & Shortest Paths",
    difficulty: "Apprentice",
    question: {
      bn: "একটি আনডাইরেক্টেড গ্রাফ Bipartite (২-রঙে রাঙানো সম্ভব) কিনা তা পরীক্ষা করার সমতুল্য গাণিতিক শর্ত কোনটি?",
      en: "Which graph-theoretic property is mathematically equivalent to an undirected graph being Bipartite (2-colorable)?",
    },
    options: [
      { bn: "গ্রাফটি অবশ্যই একটি ট্রি হতে হবে", en: "The graph must be a tree" },
      { bn: "গ্রাফটিতে কোনো বিজোড় দৈর্ঘ্যের সাইকেল (odd-length cycle) থাকবে না", en: "The graph contains NO odd-length cycle" },
      { bn: "প্রতিটি নোডের ডিগ্রি জোড় হতে হবে", en: "Every vertex must have even degree" },
      { bn: "গ্রাফটি কানেক্টেড হতে হবে", en: "The graph must be connected" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "২-কালারিং (BFS/DFS দিয়ে প্রতি লেভেলে রঙ পাল্টানো) কেবল তখনই ব্যর্থ হয় যখন একই রঙের দুটি সংলগ্ন নোড পাওয়া যায় — যা ঠিক একটি বিজোড় সাইকেলের প্রমাণ।",
      en: "BFS/DFS 2-coloring fails if and only if an edge connects two same-colored vertices, which occurs iff the graph contains an odd-length cycle.",
    },
  },
  {
    id: "fx-dsa-050",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Graphs & Shortest Paths",
    difficulty: "Expert",
    question: {
      bn: "ডাইরেক্টেড গ্রাফে Strongly Connected Components (SCC) বের করতে Tarjan-এর অ্যালগরিদমে ব্যাক-এজ `(u, v)` পেলে `low[u] = min(low[u], disc[v])` আপডেট করার আগে `onStack[v] == true` চেক করা জরুরি কেন?",
      en: "In Tarjan's SCC algorithm, when encountering a visited neighbor `v` of `u`, why MUST we check `onStack[v] == true` before updating `low[u]`?",
    },
    options: [
      { bn: "যদি `v` ইতিমধ্যেই অন্য একটি সম্পন্ন SCC-র অংশ হয়ে স্ট্যাক থেকে পপ হয়ে থাকে (cross-edge), তবে `disc[v]` ব্যবহার করলে ভুল করে বর্তমান SCC-কে সেই পুরনো SCC-র সাথে মিশিয়ে ফেলা হবে", en: "If `v` already belongs to a finalized SCC popped off the stack (a cross-edge), using `disc[v]` would falsely pull `low[u]` down and merge distinct SCCs" },
      { bn: "কারণ `onStack` না দেখলে স্ট্যাক ওভারফ্লো হয়", en: "Because omitting `onStack` causes stack overflow" },
      { bn: "এটি শুধু আনডাইরেক্টেড গ্রাফে লাগে", en: "It is only needed for undirected graphs" },
      { bn: "`onStack` না চেক করলেও SCC সঠিক আসে", en: "SCCs remain correct without checking `onStack`" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "ডাইরেক্টেড গ্রাফে ক্রস-এজ এমন একটি নোডে যেতে পারে যার `disc[v]` ছোট কিন্তু যেখান থেকে `u`-তে ফেরার কোনো পথ নেই। `onStack[v]` নিশ্চিত করে `v` এখনো সক্রিয় SCC-র প্রার্থী।",
      en: "A cross-edge can point to an already-finished SCC with a smaller `disc[v]` that cannot reach `u`. Checking `onStack[v]` ignores finished SCCs.",
    },
  },
  {
    id: "fx-dsa-051",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Dynamic Programming",
    difficulty: "Practitioner",
    question: {
      bn: "0/1 Knapsack সমস্যাকে 1D DP অ্যারে `dp[0..W]` দিয়ে সমাধান করার সময় ইনার লুপ `w` কেন **`W` থেকে `weight[i]` পর্যন্ত উল্টো দিকে (backwards)** চালাতে হয়?",
      en: "In the 1D space-optimized 0/1 Knapsack DP (`dp[w] = max(dp[w], dp[w - wt] + val)`), why must the inner loop iterate `w` **backwards** from `W` down to `wt`?",
    },
    options: [
      { bn: "সামনের দিকে (`wt` থেকে `W`) চালালে বর্তমান আইটেম `i`-কে একই রো-তে একাধিকবার ব্যবহার হয়ে যায় (যা Unbounded Knapsack হয়ে যায়)", en: "Iterating forwards reuses the freshly updated `dp[w - wt]` from the current item `i`, turning it into Unbounded Knapsack" },
      { bn: "উল্টো দিকে চালালে ক্যাশ হিট বেশি হয়", en: "Backwards iteration has better CPU cache hits" },
      { bn: "সামনের দিকে চালালে অ্যারে ইনডেক্স নেগেটিভ হয়ে যায়", en: "Forward iteration causes negative array indices" },
      { bn: "0/1 Knapsack-এ উভয় দিকই একই উত্তর দেয়", en: "Both directions give identical results for 0/1 Knapsack" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "উল্টো দিকে `w` কমালে `dp[w - wt]` তখনও আগের আইটেম `(i-1)`-এর স্টেট ধরে রাখে। তাই প্রতিটি আইটেম সর্বোচ্চ একবারই নেওয়া যায়।",
      en: "Iterating downwards guarantees `dp[w - wt]` still reflects row `i-1`, enforcing that item `i` is picked at most once.",
    },
  },
  {
    id: "fx-dsa-052",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Dynamic Programming",
    difficulty: "Practitioner",
    question: {
      bn: "Longest Increasing Subsequence (LIS) `O(n log n)` সময়ে বের করার সময় আমরা একটি `tails` অ্যারে মেইনটেইন করি এবং `lower_bound` দিয়ে রিপ্লেস করি। `tails[k]` আসলে কী নির্দেশ করে?",
      en: "In the `O(n log n)` patience-sorting algorithm for Longest Increasing Subsequence (LIS), what invariant does `tails[k]` maintain?",
    },
    options: [
      { bn: "এটি সরাসরি আসল LIS সাবসিকোয়েন্সটি সংরক্ষণ করে", en: "It directly stores the actual LIS elements in order" },
      { bn: "`k+1` দৈর্ঘ্যের সব ইনক্রিজিং সাবসিকোয়েন্সের মধ্যে সম্ভাব্য **সর্বনিম্ন শেষ এলিমেন্ট (smallest tail value)**", en: "The **smallest possible ending value** of any strictly increasing subsequence of length `k + 1` seen so far" },
      { bn: "ইনপুটের প্রথম `k`টি এলিমেন্টের সর্টেড রূপ", en: "The sorted prefix of the first `k` elements" },
      { bn: "সর্বাধিক শেষ এলিমেন্ট", en: "The largest ending value of length `k + 1`" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "`tails` সর্বদা সর্টেড থাকে বলে `lower_bound` কাজ করে। মনে রেখো, `tails.length` সঠিক LIS দৈর্ঘ্য দেয়, কিন্তু `tails` নিজে আসল LIS নাও হতে পারে (রিকাভার করতে প্যারেন্ট পয়েন্টার লাগে)।",
      en: "Keeping the smallest tail maximizes room for future extensions and keeps `tails` sorted for binary search. Note `tails` gives the exact length, not necessarily the sequence itself.",
    },
  },
  {
    id: "fx-dsa-053",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Dynamic Programming",
    difficulty: "Practitioner",
    question: {
      bn: "Coin Change সমস্যায় মোট `amount` বানানোর কতটি **কম্বিনেশন** আছে (যেখানে `1+2` এবং `2+1` একটাই গণ্য হয়) তা গুনতে লুপের ক্রম কেমন হতে হবে?",
      en: "In Coin Change II (counting **combinations** summing to `amount`, where `1+2` and `2+1` count as one), which loop nesting is correct?",
    },
    options: [
      { bn: "বাইরের লুপ `for (coin of coins)`, ভেতরের লুপ `for (a = coin; a <= amount; a++)`", en: "Outer loop over `coins`, inner loop `a` from `coin` to `amount`" },
      { bn: "বাইরের লুপ `for (a = 1; a <= amount; a++)`, ভেতরের লুপ `for (coin of coins)`", en: "Outer loop over `a` from `1` to `amount`, inner loop over `coins`" },
      { bn: "দুটি লুপ অর্ডারই একই উত্তর দেয়", en: "Both loop orders produce the exact same count" },
      { bn: "ভেতরের লুপ উল্টো দিকে `amount` থেকে `coin` পর্যন্ত", en: "Inner loop backwards from `amount` down to `coin`" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "বাইরে `coin` রাখলে প্রতিটি কয়েন নির্দিষ্ট অর্ডারে বিবেচিত হয় (তাই শুধু `1+2` গোনা হয়, `2+1` নয় = কম্বিনেশন)। বাইরে `amount` রাখলে পারমুটেশন গোনা হয়।",
      en: "Iterating coins in the outer loop enforces a canonical coin order (combinations). Iterating `amount` outside counts ordered permutations instead.",
    },
  },
  {
    id: "fx-dsa-054",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Dynamic Programming",
    difficulty: "Expert",
    question: {
      bn: "Traveling Salesperson Problem (TSP)-এ `n <= 20` শহরের জন্য Held-Karp Bitmask DP-র স্টেট `dp[mask][u]`-এর টাইম ও স্পেস কমপ্লেক্সিটি কত?",
      en: "For the Held-Karp Bitmask DP solution to the Traveling Salesperson Problem (`dp[mask][u]`) over `n` cities, what are the time and space complexities?",
    },
    options: [
      { bn: "সময় `O(n!)`, স্পেস `O(n)`", en: "Time `O(n!)`, Space `O(n)`" },
      { bn: "সময় `O(n^2 * 2^n)`, স্পেস `O(n * 2^n)`", en: "Time `O(n^2 * 2^n)`, Space `O(n * 2^n)`" },
      { bn: "সময় `O(2^n)`, স্পেস `O(2^n)`", en: "Time `O(2^n)`, Space `O(2^n)`" },
      { bn: "সময় `O(n^3)`, স্পেস `O(n^2)`", en: "Time `O(n^3)`, Space `O(n^2)`" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "`2^n`টি ভিজিটেড সাবসেট × `n`টি বর্তমান শহর `u` = `O(n * 2^n)` স্টেট; প্রতিটি স্টেট থেকে `O(n)`টি পরবর্তী শহর `v`-এ ট্রানজিশন, তাই মোট সময় `O(n^2 * 2^n)`।",
      en: "There are `n * 2^n` states (`mask`, current city `u`), each transitioning to up to `n` unvisited cities `v`, yielding `O(n^2 * 2^n)` time and `O(n * 2^n)` space.",
    },
  },
  {
    id: "fx-dsa-055",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Dynamic Programming",
    difficulty: "Practitioner",
    question: {
      bn: "Matrix Chain Multiplication-এর মতো Interval DP সমস্যায় `dp[i][j]` হিসাব করার সঠিক ট্রানজিশন অর্ডার কোনটি?",
      en: "In Interval DP problems like Matrix Chain Multiplication (`dp[i][j]`), in what order must intervals `[i, j]` be computed?",
    },
    options: [
      { bn: "ছোট দৈর্ঘ্যের ইন্টারভ্যাল (`len = 2` থেকে `n`) আগে, তারপর বড় ইন্টারভ্যাল — যাতে প্রতি স্প্লিট `k`-এর জন্য `dp[i][k]` এবং `dp[k+1][j]` আগেই কম্পিউট করা থাকে", en: "Increasing interval length (`len = 2..n`) so sub-intervals `dp[i][k]` and `dp[k+1][j]` are already solved" },
      { bn: "`i = 0..n-1` এবং `j = 0..n-1` সাধারণ নেস্টেড লুপে", en: "Simple `i = 0..n-1`, `j = 0..n-1` row-major order" },
      { bn: "বড় ইন্টারভ্যাল থেকে ছোট ইন্টারভ্যালের দিকে", en: "Decreasing interval length from `n` down to `2`" },
      { bn: "যেকোনো অর্ডারে করলেই হবে", en: "Any loop order works" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`dp[i][j]` নির্ভর করে তার চেয়ে ছোট দৈর্ঘ্যের সাব-ইন্টারভ্যাল `dp[i][k]` ও `dp[k+1][j]`-এর ওপর। তাই দৈর্ঘ্য `len` বাড়িয়ে বটম-আপ টেবিল ভরতে হয়।",
      en: "`dp[i][j]` depends on strictly shorter sub-intervals `dp[i][k]` and `dp[k+1][j]`, so bottom-up tabulation must iterate by increasing length `len`.",
    },
  },
  {
    id: "fx-dsa-056",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Dynamic Programming",
    difficulty: "Practitioner",
    question: {
      bn: "দুটি স্ট্রিং `A` (দৈর্ঘ্য `m`) ও `B` (দৈর্ঘ্য `n`)-এর Edit Distance (Levenshtein) স্পেস অপ্টিমাইজ করে `O(min(m, n))` করা হলো। `dp[j]` আপডেট করার সময় `dp[i-1][j-1]` (ডায়াগোনাল মান) হারিয়ে না যাওয়ার জন্য কী করতে হয়?",
      en: "When space-optimizing Edit Distance to a single 1D array of size `O(min(m, n))`, what extra variable is needed so `dp[i-1][j-1]` isn't overwritten before use?",
    },
    options: [
      { bn: "একটি `prevDiag` স্কেলার ভ্যারিয়েবল, যা `dp[j]` ওভাররাইট করার আগেই পুরনো মান সংরক্ষণ করে পরের কলাম `j+1`-এর জন্য ডায়াগোনাল হিসেবে দেয়", en: "A single `prevDiag` scalar that saves the old `dp[j]` before overwriting it, supplying the diagonal value for `j + 1`" },
      { bn: "পুরো 2D টেবিল না রাখলে Edit Distance করা যায় না", en: "Edit Distance cannot be done in 1D space" },
      { bn: "স্ট্রিং দুটি রিভার্স করতে হয়", en: "Both strings must be reversed first" },
      { bn: "একটি আলাদা হ্যাশম্যাপ রাখতে হয়", en: "An auxiliary HashMap is required" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "১টি অ্যারেতে `dp[j]` হলো ওপরের সেল, `dp[j-1]` হলো বামের নতুন সেল, আর `prevDiag` ধরে রাখে আগের রো-র `j-1` (ডায়াগোনাল) মানটি।",
      en: "In a 1D rolling array, `dp[j]` holds the top cell, `dp[j-1]` holds the updated left cell, and `prevDiag` preserves the overwritten top-left diagonal.",
    },
  },
  {
    id: "fx-dsa-057",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Dynamic Programming",
    difficulty: "Expert",
    question: {
      bn: "একটি ট্রিতে **প্রতিটি নোড `u` থেকে অন্য সব নোডের দূরত্বের যোগফল** `O(N)` সময়ে বের করতে (প্রতি নোড থেকে আলাদা DFS না করে `O(N^2)` এড়িয়ে) কোন টেকনিক ব্যবহার করা হয়?",
      en: "How do you compute the **sum of distances from EVERY node `u` to all other nodes** in a tree in `O(N)` total time?",
    },
    options: [
      { bn: "Rerooting Tree DP (দুই-পাস DFS): প্রথম পাসে রুট ০-এর উত্তর ও প্রতিটি `subtreeSize[v]` বের করে, দ্বিতীয় পাসে `ans[v] = ans[u] - subtreeSize[v] + (N - subtreeSize[v])` দিয়ে রুট শিফট করা", en: "Rerooting Tree DP (two-pass DFS): pass 1 computes `ans[0]` and `subtreeSize[v]`; pass 2 shifts the root via `ans[v] = ans[u] - subtreeSize[v] + (N - subtreeSize[v])`" },
      { bn: "Floyd-Warshall চালানো", en: "Run Floyd-Warshall" },
      { bn: "প্রতিটি নোড থেকে Dijkstra চালানো", en: "Run Dijkstra from every node" },
      { bn: "BFS দিয়ে শুধু ডায়ামিটার বের করা", en: "Find only the tree diameter via BFS" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "রুট `u` থেকে চাইল্ড `v`-তে সরালে `v`-এর সাবট্রির `subtreeSize[v]`টি নোড ১ ধাপ কাছে আসে, আর বাকি `N - subtreeSize[v]`টি নোড ১ ধাপ দূরে সরে যায় — ফলে O(1)-এ `ans[v]` পাওয়া যায়।",
      en: "Moving the root from `u` to child `v` brings `subtreeSize[v]` nodes 1 step closer and pushes `N - subtreeSize[v]` nodes 1 step farther, computing all answers in O(N).",
    },
  },
  {
    id: "fx-dsa-058",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Dynamic Programming",
    difficulty: "Expert",
    question: {
      bn: "Digit DP ব্যবহার করে `[1, N]` রেঞ্জে (`N <= 10^18`) কোনো নির্দিষ্ট ডিজিট-ধর্ম মেনে চলা সংখ্যা গুনতে গিয়ে স্টেটে `tight` বুলিয়ান ফ্ল্যাগ রাখা হয় কেন?",
      en: "In Digit DP (counting valid integers in `[1, N]` for `N <= 10^18`), why is a `tight` boolean flag included in the DP state?",
    },
    options: [
      { bn: "এটি জানায় বর্তমান প্রিফিক্স `N`-এর প্রিফিক্সের সমান কিনা; `tight == true` হলে বর্তমান পজিশনে `0..N[pos]` পর্যন্ত, আর `tight == false` হলে মুক্তভাবে `0..9` পর্যন্ত ডিজিট বসানো যাবে", en: "It tracks whether the chosen prefix equals `N`'s prefix so far: if `tight`, the next digit is capped at `N[pos]`; otherwise any `0..9` is allowed (and memoizable)" },
      { bn: "এটি সংখ্যাটি জোড় নাকি বিজোড় তা জানায়", en: "It tracks whether the number is even or odd" },
      { bn: "এটি ওভারফ্লো আটকায়", en: "It prevents 64-bit overflow" },
      { bn: "এটি লিডিং জিরো নির্দেশ করে", en: "It indicates leading zeros" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`tight == false` হওয়া মাত্র বাকি ডিজিটগুলো `0..9` স্বাধীনভাবে নেওয়া যায় এবং সেই সাবপ্রবলেম বহুবার রিপিট হয় — মেমোরাইজেশন করেই `O(digits * states)` সময় পাওয়া যায়।",
      en: "Once `tight` becomes `false`, remaining positions can pick `0..9` freely, creating overlapping subproblems that memoize cleanly in `O(digits * states)`.",
    },
  },
  {
    id: "fx-dsa-059",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Dynamic Programming",
    difficulty: "Practitioner",
    question: {
      bn: "একটি ওয়েটেড Directed Acyclic Graph (DAG)-এ দীর্ঘতম পথ (Longest Path — যা সাধারণ গ্রাফে NP-Hard!) কীভাবে `O(V + E)` সময়ে বের করা যায়?",
      en: "Although Longest Path is NP-Hard on general graphs, how is it solved in `O(V + E)` on a weighted Directed Acyclic Graph (DAG)?",
    },
    options: [
      { bn: "Topological Sort অর্ডারে নোডগুলো প্রসেস করে প্রতিটি আউটগোয়িং এজ `(u, v, w)`-এ `dp[v] = max(dp[v], dp[u] + w)` রিল্যাক্স করে", en: "Process vertices in Topological Sort order and relax each outgoing edge `(u, v, w)` via `dp[v] = max(dp[v], dp[u] + w)`" },
      { bn: "সব ওজন নেগেটিভ করে Dijkstra চালিয়ে", en: "Negate all weights and run Dijkstra" },
      { bn: "Prim-এর MST অ্যালগরিদম চালিয়ে", en: "Run Prim's MST algorithm" },
      { bn: "BFS চালিয়ে", en: "Run unweighted BFS" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "DAG-এ কোনো সাইকেল নেই, তাই টপোলজিক্যাল অর্ডারে `u`-তে পৌঁছানোর আগেই `u`-তে আসা সব এজের হিসাব শেষ হয়ে যায়। (Dijkstra নেগেটিভ এজে কাজ করে না।)",
      en: "Topological ordering guarantees all predecessors of `u` are finalized before `u` relaxes its outgoing edges, solving DAG longest path in `O(V + E)`.",
    },
  },
  {
    id: "fx-dsa-060",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Greedy & Advanced Algorithms",
    difficulty: "Apprentice",
    question: {
      bn: "একটি মিটিং রুমে সর্বাধিক সংখ্যক নন-ওভারল্যাপিং মিটিং শিডিউল (Activity Selection) করতে কোন গ্রিডি সর্টিং ক্রাইটেরিয়া সবসময় অপ্টিমাল?",
      en: "To schedule the maximum number of non-overlapping meetings in a single room (Activity Selection), which greedy sorting criterion is ALWAYS optimal?",
    },
    options: [
      { bn: "সবচেয়ে আগে শুরু (`start` ছোট) হওয়া মিটিং আগে নেওয়া", en: "Sort by earliest start time" },
      { bn: "সবচেয়ে কম সময়কাল (`end - start` ছোট) মিটিং আগে নেওয়া", en: "Sort by shortest duration" },
      { bn: "সবচেয়ে আগে শেষ (`end` ছোট) হওয়া মিটিং আগে নেওয়া", en: "Sort by earliest finish time (`end` ascending)" },
      { bn: "সবচেয়ে কম কনফ্লিক্ট থাকা মিটিং আগে নেওয়া", en: "Sort by fewest overlapping meetings" },
    ],
    correctIndex: 2,
    explanation: {
      bn: "সবচেয়ে আগে শেষ হওয়া মিটিং নিলে রুমটি সবচেয়ে তাড়াতাড়ি খালি হয়, ফলে বাকি সময়ে সর্বাধিক মিটিং বসানোর সুযোগ থাকে। (সবচেয়ে আগে শুরু বা সবচেয়ে ছোট দৈর্ঘ্যের কাউন্টার-এক্সাম্পল সহজেই বানানো যায়।)",
      en: "Choosing the activity that finishes earliest leaves the maximum remaining time for subsequent activities. Earliest-start and shortest-duration both have simple counterexamples.",
    },
  },
  {
    id: "fx-dsa-061",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Greedy & Advanced Algorithms",
    difficulty: "Expert",
    question: {
      bn: "`N = 40`টি বড় পূর্ণসংখ্যা (`<= 10^12`) থেকে এমন একটি সাবসেট খুঁজতে হবে যার যোগফল `S`-এর সমান। `O(2^40)` ব্রুটফোর্স এবং `O(N * S)` DP দুটোই খুব ধীর। কোন অ্যালগরিদম এটি `~10^6` অপারেশনে সমাধান করে?",
      en: "Given `N = 40` large integers (up to `10^12`), find if a subset sums to `S`. Both `O(2^40)` brute force and `O(N * S)` DP are too slow. Which technique solves it in `~10^6` ops?",
    },
    options: [
      { bn: "Meet-in-the-Middle: অ্যারেটিকে ২০+২০ ভাগে বিভক্ত করে দুই অর্ধেকের সব `2^20` সাবসেট-সাম তৈরি করে সর্ট + বাইনারি সার্চ / টু-পয়েন্টার (`O(2^(N/2) * N)`)", en: "Meet-in-the-Middle: split into two halves of 20, enumerate all `2^20` subset sums per half, and match `S - leftSum` via sort + two-pointers/binary search (`O(N * 2^(N/2))`)" },
      { bn: "Greedy: বড় থেকে ছোট সর্ট করে নেওয়া", en: "Greedy: sort descending and pick" },
      { bn: "KMP স্ট্রিং সার্চ", en: "KMP string search" },
      { bn: "Bellman-Ford", en: "Bellman-Ford" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`2^40 ≈ 10^12` অসম্ভব, কিন্তু `2^20 ≈ 10^6` সহজেই ১ সেকেন্ডের নিচে চলে। Meet-in-the-Middle এক্সপোনেন্টকে অর্ধেক করে দেয়।",
      en: "`2^40 ≈ 10^12` times out, while `2^20 ≈ 10^6` runs in milliseconds. Splitting the search space in half reduces the exponent by half.",
    },
  },
  {
    id: "fx-dsa-062",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Greedy & Advanced Algorithms",
    difficulty: "Practitioner",
    question: {
      bn: "অজানা দৈর্ঘ্য `N`-এর একটি লাইভ ডেটা স্ট্রিম থেকে প্রতিটি আইটেমের সমান সম্ভাবনা (`k / N`) বজায় রেখে `k`টি র‍্যান্ডম স্যাম্পল `O(k)` মেমরিতে রাখতে কোন অ্যালগরিদম ব্যবহার হয়?",
      en: "Which algorithm selects `k` uniformly random samples (each with probability `k / N`) from a stream of unknown length `N` using only `O(k)` memory?",
    },
    options: [
      { bn: "Reservoir Sampling (Algorithm R): প্রথম `k`টি রেখে `i`-তম আইটেমের জন্য `[0, i]`-এ র‍্যান্ডম `j` বেছে `j < k` হলে `reservoir[j]` রিপ্লেস করা", en: "Reservoir Sampling (Algorithm R): keep the first `k` items; for the `i`-th item, draw `j in [0..i]` and if `j < k` replace `reservoir[j]`" },
      { bn: "Fisher-Yates Shuffle (পুরো স্ট্রিম RAM-এ না রেখেই)", en: "Fisher-Yates Shuffle without buffering" },
      { bn: "Bloom Filter", en: "Bloom Filter" },
      { bn: "Consistent Hashing", en: "Consistent Hashing" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "ইন্ডাকশনে প্রমাণ করা যায় `i` স্টেপ শেষে প্রতিটি আইটেমের রিজার্ভয়ারে থাকার সম্ভাবনা হুবহু `k / i`। এটি লগ স্যাম্পলিং ও টেলিমেট্রি পাইপলাইনে বহুল ব্যবহৃত।",
      en: "By induction, after item `i` arrives, every seen item has exact probability `k / i` of remaining in the reservoir, using strictly O(k) space.",
    },
  },
  {
    id: "fx-dsa-063",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Greedy & Advanced Algorithms",
    difficulty: "Expert",
    question: {
      bn: "একটি স্ট্যাটিক অ্যারেতে `Q`টি অফলাইন রেঞ্জ কুয়েরি (যেমন `[L, R]`-এ কয়টি ডিস্টিংট ভ্যালু আছে) `O((N + Q) sqrt(N))` সময়ে সমাধান করতে Mo's Algorithm কুয়েরিগুলোকে কীভাবে সর্ট করে?",
      en: "To answer `Q` offline range queries (e.g., distinct element count in `[L, R]`) in `O((N + Q) sqrt(N))`, how does Mo's Algorithm sort the queries?",
    },
    options: [
      { bn: "প্রথমে `L / sqrt(N)` (ব্লক নম্বর) অনুযায়ী, এবং একই ব্লকের ভেতরে `R` অনুযায়ী (অপ্টিমাইজেশনে জোড়/বিজোড় ব্লকে `R` উল্টো করে)", en: "By block index `floor(L / sqrt(N))`, breaking ties by `R` (with alternating ascending/descending `R` per block parity)" },
      { bn: "শুধু `L` অনুযায়ী অ্যাসেন্ডিং", en: "Ascending by `L` only" },
      { bn: "রেঞ্জের দৈর্ঘ্য `R - L` অনুযায়ী", en: "By range length `R - L`" },
      { bn: "র‍্যান্ডম শাফল করে", en: "Randomly shuffled" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "প্রতিটি `sqrt(N)` সাইজের ব্লকে `R` মনোটোনিকভাবে নড়ে (মোট `O(N)` মুভ × `sqrt(N)` ব্লক = `O(N sqrt N)`), আর `L` প্রতি কুয়েরিতে সর্বোচ্চ `sqrt(N)` নড়ে (`O(Q sqrt N)`)।",
      en: "Within each `sqrt(N)` block, `R` sweeps linearly (`O(N)` per block across `sqrt(N)` blocks) while `L` moves at most `sqrt(N)` per query, bounding total pointer shifts to `O((N + Q) sqrt(N))`.",
    },
  },
  {
    id: "fx-dsa-064",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Greedy & Advanced Algorithms",
    difficulty: "Practitioner",
    question: {
      bn: "একটি স্ট্যান্ডার্ড অ্যারেতে প্রতিটি সংখ্যা ঠিক দুবার আছে, কেবল **দুটি ভিন্ন সংখ্যা `a` ও `b`** একবার করে আছে। O(n) সময় ও O(1) স্পেসে `a` ও `b` আলাদা করার বিটওয়াইজ কৌশল কী?",
      en: "In an array where every integer appears twice except **two unique integers `a` and `b`**, how do you recover both in O(n) time and O(1) space?",
    },
    options: [
      { bn: "সব সংখ্যার XOR (`x = a ^ b`) বের করে তার যেকোনো একটি সেট বিট (`diffBit = x & -x`) দিয়ে অ্যারেটিকে দুই গ্রুপে ভাগ করে আলাদাভাবে XOR করা", en: "XOR all elements to get `x = a ^ b`, pick a set bit `diffBit = x & -x` where `a` and `b` differ, partition elements by `diffBit`, and XOR each group" },
      { bn: "অ্যারের যোগফল থেকে গড় বের করা", en: "Compute the mean of the array" },
      { bn: "সব সংখ্যাকে AND করা", en: "Bitwise AND all elements" },
      { bn: "O(1) স্পেসে দুটি ইউনিক সংখ্যা বের করা অসম্ভব", en: "Impossible in O(1) space without a HashSet" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`a != b` হওয়ায় `a ^ b`-এ অন্তত একটি বিট `1` হবে যেখানে `a` ও `b`-এর মান ভিন্ন। ওই বিট দিয়ে ভাগ করলে জোড়া সংখ্যাগুলো একসাথে বাতিল হয় এবং দুই গ্রুপে যথাক্রমে `a` ও `b` বাকি থাকে।",
      en: "Any set bit in `a ^ b` separates `a` from `b` into different groups while identical pairs fall into the same group and cancel out under XOR.",
    },
  },
  {
    id: "fx-dsa-065",
    courseSlug: "dsa-problem-solving",
    moduleTag: "Greedy & Advanced Algorithms",
    difficulty: "Practitioner",
    question: {
      bn: "তুলনা-ভিত্তিক (comparison-based) যেকোনো সর্টিং অ্যালগরিদমের ওয়ার্স্ট-কেস লোয়ার বাউন্ড `Ω(n log n)` হওয়ার ডিসিশন-ট্রি প্রমাণটি কী, এবং কখন `O(n)` সর্টিং সম্ভব?",
      en: "Why is `Ω(n log n)` a lower bound for comparison-based sorting, and when can sorting beat it in `O(n)`?",
    },
    options: [
      { bn: "`n!`টি সম্ভাব্য পারমুটেশন আলাদা করতে বাইনারি ডিসিশন ট্রির উচ্চতা অন্তত `log_2(n!) = Ω(n log n)`; কিন্তু কী-এর রেঞ্জ/ডিজিট কাঠামো জানা থাকলে নন-কম্পারিজন সর্ট (Counting/Radix Sort) `O(n + k)` বা `O(d * n)`-এ চলে", en: "A binary decision tree needs at least `log_2(n!) = Ω(n log n)` height to distinguish `n!` permutations; non-comparison sorts (Counting/Radix Sort) achieve linear time by exploiting key bit/range structure" },
      { bn: "QuickSort সবসময় `O(n)`-এ চলে", en: "QuickSort always runs in `O(n)`" },
      { bn: "কোনো অবস্থাতেই `O(n)` সর্টিং সম্ভব নয়", en: "Linear-time sorting is impossible under any assumption" },
      { bn: "শুধু লিংকড লিস্টেই `O(n)` সর্টিং হয়", en: "Linear sorting only works on linked lists" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "Stirling-এর সূত্র অনুযায়ী `log_2(n!) ≈ n log_2 n - 1.44n`। তুলনার বদলে সরাসরি বাকেট ইনডেক্সিং করলে (যেমন 32-bit ইন্টিজারে Radix Sort) `O(n)` সর্টিং সম্ভব।",
      en: "By Stirling's approximation, `log_2(n!) = Ω(n log n)`. Exploiting fixed-width integers or bounded keys via Counting/Radix Sort bypasses comparisons for `O(n)` time.",
    },
  },

  // =========================================================================
  // C# & .NET (15 scenario-based production & CLR questions -> total 294+)
  // =========================================================================
  {
    id: "fx-csharp-001",
    courseSlug: "csharp-dotnet",
    moduleTag: "Async & Concurrency",
    difficulty: "Practitioner",
    question: {
      bn: "একটি ASP.NET Core কন্ট্রোলারে ফায়ার-অ্যান্ড-ফরগেট লগিংয়ের জন্য `async void LogAuditAsync()` লেখা হলো। ভেতরে ডাটাবেস টাইমআউট এক্সেপশন ছুড়লে কী ঘটবে?",
      en: "An ASP.NET Core endpoint invokes an `async void LogAuditAsync()` fire-and-forget helper. What happens if it throws an unhandled exception?",
    },
    options: [
      { bn: "ASP.NET Core গ্লোবাল এক্সেপশন মিডলওয়্যার তা ধরে 500 রিটার্ন করবে", en: "ASP.NET Core's exception middleware catches it and returns HTTP 500" },
      { bn: "এক্সেপশনটি নীরবে ইগনোর হয়ে যাবে", en: "The exception is silently swallowed" },
      { bn: "অবজারভ করার মতো কোনো `Task` না থাকায় আনহ্যান্ডেলড এক্সেপশন সরাসরি ThreadPool-এ উঠে পুরো .NET প্রসেস ক্র্যাশ করিয়ে দিতে পারে", en: "With no `Task` to capture it, the unhandled exception surfaces directly on the ThreadPool and can crash the entire .NET process" },
      { bn: "কম্পাইলার `async void` অ্যালাউ করে না", en: "The C# compiler rejects `async void`" },
    ],
    correctIndex: 2,
    explanation: {
      bn: "`async void` শুধু UI ইভেন্ট হ্যান্ডলারের জন্য। ব্যাকগ্রাউন্ড কাজের জন্য `Task` রিটার্ন করে `Channel<T>` + `BackgroundService` (IHostedService) ব্যবহার করা প্রোডাকশন স্ট্যান্ডার্ড।",
      en: "`async void` is only meant for UI event handlers. In ASP.NET Core, queue background work via `Channel<T>` + `BackgroundService` with proper error handling.",
    },
  },
  {
    id: "fx-csharp-002",
    courseSlug: "csharp-dotnet",
    moduleTag: "Async & Concurrency",
    difficulty: "Expert",
    question: {
      bn: "একটি হট-পাথ ক্যাশ মেথড `ValueTask<User>` রিটার্ন করে। কলকারী কোডে একই `ValueTask<User>` ভ্যারিয়েবলকে দুবার `await` করলে বা `.GetAwaiter().GetResult()` কল করলে কী ঝুঁকি তৈরি হয়?",
      en: "A hot-path cache method returns `ValueTask<User>`. What is the danger of awaiting the SAME `ValueTask<User>` instance twice or calling `.GetAwaiter().GetResult()` before completion?",
    },
    options: [
      { bn: "কোনো ঝুঁকি নেই, `ValueTask<T>` হুবহু `Task<T>`-এর মতো", en: "No danger; `ValueTask<T>` behaves identically to `Task<T>`" },
      { bn: "`IValueTaskSource` পুল্ড অবজেক্ট প্রথম `await`-এর পর পুনর্ব্যবহৃত হতে পারে, ফলে ২য় `await`-এ ডেটা করাপশন বা `InvalidOperationException` হয়; একাধিকবার ব্যবহার করতে চাইলে `.AsTask()` করতে হয়", en: "A pooled `IValueTaskSource` may be recycled after the first await, causing corruption or `InvalidOperationException`; convert via `.AsTask()` if multiple awaits are needed" },
      { bn: "এটি শুধু মেমরি ডাবল করে", en: "It merely doubles memory usage" },
      { bn: "২য় `await` সবসময় `default(User)` রিটার্ন করে", en: "The second await always returns `default(User)`" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "`ValueTask<T>`-এর অন্যতম কঠোর চুক্তি: এটি কেবল একবার `await` করা যাবে এবং অসম্পূর্ণ অবস্থায় ব্লক করা যাবে না। একাধিক কনজিউমার থাকলে `.AsTask()` ব্যবহার করো।",
      en: "`ValueTask<T>` must be awaited at most once and never blocked synchronously while incomplete; use `.AsTask()` when caching or awaiting multiple times.",
    },
  },
  {
    id: "fx-csharp-003",
    courseSlug: "csharp-dotnet",
    moduleTag: "Dependency Injection & ASP.NET Core",
    difficulty: "Practitioner",
    question: {
      bn: "একটি `Singleton` সার্ভিসের কনস্ট্রাক্টরে একটি `Scoped` `AppDbContext` ইনজেক্ট করা হলো। .NET DI কন্টেইনারে একে কী বাগ বলা হয় এবং এর প্রোডাকশন পরিণতি কী?",
      en: "A `Singleton` service injects a `Scoped` `AppDbContext` in its constructor. What is this anti-pattern called and what happens in production?",
    },
    options: [
      { bn: "Captive Dependency — `DbContext` অ্যাপ্লিকেশনের পুরো লাইফটাইম বেঁচে থাকে, কনকারেন্ট রিকোয়েস্টে থ্রেড-সেফটি ভেঙে ক্র্যাশ করে এবং স্টেল ট্র্যাকড এন্টিটি জমে মেমরি লিক হয়", en: "Captive Dependency — the `DbContext` lives forever, crashes under concurrent requests (not thread-safe), and leaks memory via tracked entities" },
      { bn: "DI কন্টেইনার প্রতিটি মেথড কলে স্বয়ংক্রিয়ভাবে নতুন `DbContext` বানিয়ে দেয়", en: "The DI container automatically creates a fresh `DbContext` per method call" },
      { bn: "এটি পারফরম্যান্স বাড়ায় কারণ কানেকশন ওপেন থাকে", en: "It improves throughput by keeping one context open" },
      { bn: "শুধু ডেভেলপমেন্ট এনভায়রনমেন্টেই এরর দেয়, প্রোডাকশনে নিরাপদ", en: "Only fails in Development; safe in Production" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "সমাধান: `Singleton`-এ সরাসরি `DbContext` না নিয়ে `IServiceScopeFactory` বা `IDbContextFactory<AppDbContext>` ইনজেক্ট করো। (`ValidateScopes` ডেভেলপমেন্টে এটি আগেই ধরে ফেলে।)",
      en: "Inject `IDbContextFactory<AppDbContext>` or `IServiceScopeFactory` into singletons instead. `ValidateScopes` catches this at startup in Development.",
    },
  },
  {
    id: "fx-csharp-004",
    courseSlug: "csharp-dotnet",
    moduleTag: "EF Core & Data Access",
    difficulty: "Practitioner",
    question: {
      bn: "একটি রিড-অনলি রিপোর্টিং API-তে EF Core দিয়ে `Orders` এবং তার দুটি বড় চাইল্ড কালেকশন `.Include(o => o.Items).Include(o => o.Payments)` লোড করা হচ্ছে। কুয়েরিটি হঠাৎ বিশাল ডেটা ট্রান্সফার করছে ও ধীর হয়ে গেছে। দুটি মূল অপ্টিমাইজেশন কী?",
      en: "A read-only EF Core query loads `Orders` with `.Include(o => o.Items).Include(o => o.Payments)`, causing massive data transfer and slow materialization. What are the two key fixes?",
    },
    options: [
      { bn: "`.AsNoTracking()` (Change Tracker ওভারহেড বাদ) এবং `.AsSplitQuery()` (Cartesian explosion এড়ানো) অথবা সরাসরি DTO-তে `.Select(...)` প্রজেকশন", en: "`.AsNoTracking()` (skip Change Tracker) and `.AsSplitQuery()` (avoid Cartesian explosion), or project directly into a DTO via `.Select(...)`" },
      { bn: "`.ToList()` আগে কল করে তারপর `.Where()` চালানো", en: "Call `.ToList()` before `.Where()`" },
      { bn: "`SaveChanges()` কল করা", en: "Call `SaveChanges()` after reading" },
      { bn: "প্রতিটি অর্ডারের জন্য `foreach` লুপে আলাদা কুয়েরি চালানো", en: "Query each order inside a `foreach` loop" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "দুটি কালেকশন একসাথে `JOIN` করলে `M * N` রো-এর Cartesian Explosion হয়, আর রিড-অনলি কুয়েরিতে Change Tracker অযথা মেমরি নেয়। প্রজেকশন (`.Select`) বা `.AsNoTracking().AsSplitQuery()` উভয় সমস্যা মেটায়।",
      en: "Joining multiple sibling collections causes Cartesian explosion (`M * N` rows), and tracking adds snapshot overhead on read-only queries.",
    },
  },
  {
    id: "fx-csharp-005",
    courseSlug: "csharp-dotnet",
    moduleTag: "CLR, GC & High Performance",
    difficulty: "Expert",
    question: {
      bn: "একটি হাই-থ্রুপুট ইমেজ/ফাইল প্রসেসিং .NET সার্ভিসে প্রতি রিকোয়েস্টে `new byte[120_000]` অ্যালোকেট করা হচ্ছে। প্রোডাকশনে Gen 2 GC পজ ও মেমরি ফ্র্যাগমেন্টেশন বাড়ছে কেন, এবং সমাধান কী?",
      en: "A high-throughput .NET service allocates `new byte[120_000]` per request, causing Gen 2 GC pauses and memory fragmentation. Why, and what is the idiomatic fix?",
    },
    options: [
      { bn: "৮৫,০০০ বাইটের বড় অবজেক্ট সরাসরি Large Object Heap (LOH)-এ যায় যা কেবল Gen 2 GC-তে কালেক্ট হয়; সমাধান হলো `ArrayPool<byte>.Shared.Rent(...)` ও `Return(...)` ব্যবহার করা", en: "Objects `>= 85,000` bytes go straight to the Large Object Heap (LOH), collected only during expensive Gen 2 GCs; rent/return buffers via `ArrayPool<byte>.Shared`" },
      { bn: "৮৫,০০০ বাইটের অ্যারে স্ট্যাকে অ্যালোকেট হয়ে StackOverflow ঘটায়", en: "Arrays >= 85KB allocate on the stack and cause StackOverflow" },
      { bn: "`GC.Collect()` প্রতি রিকোয়েস্ট শেষে কল করলেই সমাধান হবে", en: "Calling `GC.Collect()` after every request solves it" },
      { bn: "`byte[]`-এর বদলে `List<byte>` ব্যবহার করলে LOH এড়ানো যায়", en: "Switching to `List<byte>` avoids the LOH" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "LOH সাধারণত কম্প্যাক্ট হয় না (ফ্র্যাগমেন্টেশন) এবং Gen 2 কালেকশন ছাড়া ফ্রি হয় না। `ArrayPool<byte>.Shared` (অথবা `RecyclableMemoryStream`) LOH অ্যালোকেশন শূন্যে নামায়।",
      en: "LOH allocations trigger Gen 2 collections and fragment memory. Pooling via `ArrayPool<byte>.Shared` eliminates repeated LOH allocations.",
    },
  },
  {
    id: "fx-csharp-006",
    courseSlug: "csharp-dotnet",
    moduleTag: "Modern C# 13/14 & Runtime",
    difficulty: "Practitioner",
    question: {
      bn: "C# 13 / .NET 9-এ নতুন `System.Threading.Lock` টাইপ (`private readonly Lock _gate = new();`) ব্যবহার করে `lock (_gate)` লেখার সুবিধা কী, এবং কেন `object` রেফারেন্সের মাধ্যমে `lock` করা উচিত নয়?",
      en: "What is the advantage of C# 13 / .NET 9's `System.Threading.Lock` in `lock (_gate)`, and why should you never upcast it to `object` before locking?",
    },
    options: [
      { bn: "কম্পাইলার `Monitor.Enter`-এর বদলে দ্রুততর ও লো-ওভারহেড `Lock.EnterScope()` কল করে; কিন্তু `object` হিসেবে কাস্ট করলে এটি পুরনো `Monitor` লক নেয় — ফলে দুই কোড সম্পূর্ণ ভিন্ন লক ধরে রেস কন্ডিশন ঘটাবে!", en: "The compiler emits faster `Lock.EnterScope()` calls instead of `Monitor.Enter`; upcasting to `object` falls back to `Monitor`, locking a different synchronization primitive and causing a race condition!" },
      { bn: "`System.Threading.Lock` লকের ভেতরে `await` অ্যালাউ করে", en: "`System.Threading.Lock` allows `await` inside the lock block" },
      { bn: "এটি ডিস্ট্রিবিউটেড লক হিসেবে একাধিক সার্ভারে কাজ করে", en: "It works as a distributed lock across servers" },
      { bn: "এটির সাথে `object` লকের কোনো পার্থক্য নেই", en: "It has no behavioral difference from `object`" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`Lock` অবজেক্টকে `object`-এ কাস্ট করে `lock` করলে `Monitor` সিঙ্ক-ব্লক ব্যবহার হয়, আর `Lock` টাইপে `Lock.EnterScope()` ব্যবহার হয় — দুটি একে অপরকে ব্লক করে না! (এটি `CS9216` ওয়ার্নিংও দেয়।)",
      en: "Locking on a `Lock` typed as `object` acquires the object's `Monitor` instead of `Lock.EnterScope()`, so two threads won't mutually exclude each other.",
    },
  },
  {
    id: "fx-csharp-007",
    courseSlug: "csharp-dotnet",
    moduleTag: "ASP.NET Core 9/10 & Caching",
    difficulty: "Practitioner",
    question: {
      bn: ".NET 9+-এর `HybridCache` (`GetOrCreateAsync`) ব্যবহার করলে `IMemoryCache` + `IDistributedCache` নিজে লেখার তুলনায় কোন বড় প্রোডাকশন সমস্যাটি স্বয়ংক্রিয়ভাবে সমাধান হয়?",
      en: "Which major production caching failure does .NET 9+'s `HybridCache.GetOrCreateAsync` solve out of the box compared to raw `IMemoryCache` + `IDistributedCache`?",
    },
    options: [
      { bn: "Cache Stampede (Thundering Herd) — একই কী-এর জন্য কনকারেন্ট মিস এলে কেবল একটি ফ্যাক্টরি কল চলে এবং বাকিরা সেই একই রেজাল্ট শেয়ার করে (L1 ইন-মেমরি + L2 ডিস্ট্রিবিউটেড সহ)", en: "Cache Stampede (Thundering Herd) — concurrent misses for the same key coalesce into a single factory execution across L1 in-memory + L2 distributed cache" },
      { bn: "এটি SQL ইনজেকশন বন্ধ করে", en: "It prevents SQL injection" },
      { bn: "এটি Redis ছাড়াই সব সার্ভারের RAM অটো-সিঙ্ক করে", en: "It automatically syncs RAM across servers without Redis" },
      { bn: "এটি JSON সিরিয়ালাইজেশন সম্পূর্ণ বাদ দেয়", en: "It eliminates serialization for distributed caches" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "পপুলার কী এক্সপায়ার হলে শত শত রিকোয়েস্ট একসাথে ডাটাবেসে হিট করে। `HybridCache` ইন-প্রসেস রিকোয়েস্ট কোয়ালেসিং (stampede protection) ও ট্যাগ-ভিত্তিক ইনভ্যালিডেশন বিল্ট-ইন দেয়।",
      en: "`HybridCache` coalesces concurrent factory calls per key to stop cache stampedes, combines L1+L2 seamlessly, and supports tag-based invalidation.",
    },
  },
  {
    id: "fx-csharp-008",
    courseSlug: "csharp-dotnet",
    moduleTag: "Async & Concurrency",
    difficulty: "Practitioner",
    question: {
      bn: "একটি ব্যাকগ্রাউন্ড ওয়ার্কারে প্রডিউসার প্রতি সেকেন্ডে ১০,০০০ ইভেন্ট পাঠাচ্ছে, কিন্তু কনজিউমার প্রসেস করতে পারে ২,০০০/সেকেন্ড। আনবাউন্ডেড `ConcurrentQueue<T>` ব্যবহার করায় OOM ক্র্যাশ হচ্ছে। সঠিক .NET সমাধান কী?",
      en: "A producer emits 10k events/sec while a consumer processes 2k/sec, causing OOM crashes with an unbounded `ConcurrentQueue<T>`. What is the idiomatic .NET solution?",
    },
    options: [
      { bn: "`Channel.CreateBounded<T>(new BoundedChannelOptions(capacity) { FullMode = BoundedChannelFullMode.Wait })` ব্যবহার করে অ্যাসিঙ্ক ব্যাকপ্রেশার তৈরি করা", en: "Use `Channel.CreateBounded<T>` with `BoundedChannelFullMode.Wait` (or `DropOldest`) to apply async backpressure" },
      { bn: "`List<T>`-এর ওপর `lock` ব্যবহার করা", en: "Use a `List<T>` guarded by `lock`" },
      { bn: "প্রতিটি ইভেন্টের জন্য `new Thread(...)` চালু করা", en: "Spawn `new Thread(...)` per event" },
      { bn: "`GC.TryStartNoGCRegion` কল করা", en: "Call `GC.TryStartNoGCRegion`" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`System.Threading.Channels`-এর Bounded Channel ক্যাপাসিটি পূর্ণ হলে প্রডিউসারকে `WriteAsync`-এ নন-ব্লকিংভাবে থামিয়ে ব্যাকপ্রেশার দেয় এবং মেমরি বাউন্ডেড রাখে।",
      en: "A bounded `Channel<T>` applies async backpressure on `WriteAsync` (or drops cleanly) so memory stays strictly bounded.",
    },
  },
  {
    id: "fx-csharp-009",
    courseSlug: "csharp-dotnet",
    moduleTag: "CLR, GC & High Performance",
    difficulty: "Practitioner",
    question: {
      bn: "`ReadOnlySpan<char>` একটি `ref struct`। এর ফলে C# কম্পাইলার কোন কাজটি স্ট্যাটিকভাবে **নিষিদ্ধ** করে এবং কেন?",
      en: "Because `ReadOnlySpan<char>` is a `ref struct`, what does the C# compiler statically forbid, and why?",
    },
    options: [
      { bn: "এটিকে ক্লাসের ফিল্ডে রাখা, `object`-এ বক্স করা, অথবা `async` মেথডের `await` বাউন্ডারি পেরিয়ে ধরে রাখা নিষিদ্ধ — কারণ এটি কেবল স্ট্যাকে থাকতে পারে এবং হিপ-অ্যালোকেটেড স্টেট মেশিনে গেলে অভ্যন্তরীণ রেফারেন্স ড্যাংলিং বা টিয়ারিং হতে পারে", en: "Storing it as a class field, boxing it to `object`, or holding it across an `await` boundary — it is stack-only to prevent heap-escaping interior pointers and struct tearing" },
      { bn: "এটিকে লুপের ভেতরে ব্যবহার করা নিষিদ্ধ", en: "Using it inside `for` loops is forbidden" },
      { bn: "এটিকে মেথডের প্যারামিটার হিসেবে পাস করা নিষিদ্ধ", en: "Passing it as a method parameter is forbidden" },
      { bn: "এটি শুধু `unsafe` ব্লকে ব্যবহার করা যায়", en: "It can only be used inside `unsafe` blocks" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`Span<T>`-এ একটি managed interior pointer ও length থাকে; এটি হিপে গেলে GC ও থ্রেড-সেফটি (non-atomic tearing) ভেঙে যেত। তাই `ref struct` কেবল স্ট্যাকেই সীমাবদ্ধ। (C# 13-এ `await`-এর আগে স্কোপ শেষ হলে ব্যবহার করা যায়।)",
      en: "`Span<T>` holds an interior pointer + length; keeping it stack-only prevents GC hazards and torn references on the heap.",
    },
  },
  {
    id: "fx-csharp-010",
    courseSlug: "csharp-dotnet",
    moduleTag: "Async & Concurrency",
    difficulty: "Apprentice",
    question: {
      bn: "একটি `BackgroundService`-এ প্রতি ১০ সেকেন্ডে হেলথ-চেক চালাতে `Task.Delay(10_000)`-এর বদলে `.NET 6+`-এর `PeriodicTimer` ব্যবহার করার সুবিধা কী?",
      en: "Why is `PeriodicTimer` preferred over a `while` loop with `Task.Delay` or `System.Timers.Timer` inside a .NET `BackgroundService`?",
    },
    options: [
      { bn: "এটি সম্পূর্ণ অ্যাসিঙ্ক (`await timer.WaitForNextTickAsync(ct)`), কলব্যাক ওভারল্যাপিং ঘটায় না, ক্যান্সেলেশন ক্লিনলি হ্যান্ডেল করে এবং আগের টাস্ক দেরি করলে কিউ জমে না", en: "It is async-native (`WaitForNextTickAsync`), prevents overlapping executions, handles `CancellationToken` cleanly, and never queues runaway callbacks" },
      { bn: "এটি CPU ব্যবহার ০% করে দেয়", en: "It guarantees 0% CPU usage" },
      { bn: "এটি আলাদা OS প্রসেস চালু করে", en: "It spawns a separate OS process" },
      { bn: "`Task.Delay` .NET 9-এ ডিপ্রেকেট করা হয়েছে", en: "`Task.Delay` was deprecated in .NET 9" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`System.Timers.Timer` থ্রেডপুলে ওভারল্যাপিং কলব্যাক ফায়ার করে এবং `async void` ফাঁদে ফেলে। `PeriodicTimer` সিঙ্গেল-কনজিউমার অ্যাসিঙ্ক লুপের জন্য তৈরি।",
      en: "`PeriodicTimer` avoids `async void` timer callbacks and overlapping ticks, integrating naturally with `BackgroundService` cancellation tokens.",
    },
  },
  {
    id: "fx-csharp-011",
    courseSlug: "csharp-dotnet",
    moduleTag: "CLR, GC & High Performance",
    difficulty: "Practitioner",
    question: {
      bn: "একটি টাইট লুপে `struct Point : IComparable<Point>`-কে `IComparable<Point>` ইন্টারফেস প্যারামিটারে পাস করলে (জেনেরিক কনস্ট্রেইন্ট `where T : IComparable<T>` ছাড়া) কী পারফরম্যান্স সমস্যা হয়?",
      en: "Passing a value type `struct Point : IComparable<Point>` to a method taking `IComparable<Point>` (instead of a constrained generic `T where T : IComparable<T>`) causes what hidden cost?",
    },
    options: [
      { bn: "প্রতিবার কলে `Point` হিপে **Boxing** হয়, ফলে অপ্রয়োজনীয় হিপ অ্যালোকেশন ও GC প্রেসার তৈরি হয়", en: "Every call **boxes** `Point` onto the managed heap, causing avoidable allocations and GC pressure" },
      { bn: "কম্পাইলার স্বয়ংক্রিয়ভাবে `Point`-কে ক্লাসে রূপান্তর করে", en: "The compiler converts `Point` into a class" },
      { bn: "এটি রানটাইমে `InvalidCastException` ছুড়ে", en: "It throws `InvalidCastException` at runtime" },
      { bn: "কোনো বাড়তি খরচ নেই", en: "There is zero overhead" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "ভ্যালু টাইপকে ইন্টারফেস টাইপে কাস্ট করলে বক্সিং হয়। কিন্তু `void Compare<T>(T a, T b) where T : IComparable<T>` লিখলে JIT `Point`-এর জন্য স্পেশালাইজড কোড জেনারেট করে এবং বক্সিং শূন্য হয়।",
      en: "Constrained generics (`where T : IComparable<T>`) let the JIT specialize for value types and invoke interface methods directly without boxing.",
    },
  },
  {
    id: "fx-csharp-012",
    courseSlug: "csharp-dotnet",
    moduleTag: "Dependency Injection & ASP.NET Core",
    difficulty: "Apprentice",
    question: {
      bn: ".NET 8+-এর Keyed Services (`builder.Services.AddKeyedSingleton<IPaymentGateway, BkashGateway>(\"bkash\")`) কোন বাস্তব সমস্যার ক্লিন সমাধান দেয়?",
      en: "What real-world DI problem does .NET 8+'s Keyed Services (`AddKeyedSingleton` + `[FromKeyedServices(\"bkash\")]`) cleanly solve?",
    },
    options: [
      { bn: "একই ইন্টারফেসের (`IPaymentGateway`) একাধিক ইমপ্লিমেন্টেশনকে নাম/কী দিয়ে আলাদা করে সরাসরি ইনজেক্ট করা — ম্যানুয়াল ফ্যাক্টরি বা `IEnumerable<IPaymentGateway>` লুপ ছাড়াই", en: "Resolving specific named implementations of the same interface (`IPaymentGateway`) directly via key without custom factory boilerplate or scanning `IEnumerable<T>`" },
      { bn: "ডাটাবেস প্রাইমারি কী অটো-জেনারেট করা", en: "Auto-generating database primary keys" },
      { bn: "API কী এনক্রিপ্ট করা", en: "Encrypting API keys at rest" },
      { bn: "ডিকশনারি O(1) লুকআপ বন্ধ করা", en: "Replacing Dictionary lookups" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "মাল্টি-প্রোভাইডার সিস্টেমে (bKash/Nagad/Stripe বা Primary/Replica Redis) `[FromKeyedServices(\"bkash\")]` সরাসরি সঠিক ইমপ্লিমেন্টেশন ইনজেক্ট করে।",
      en: "Keyed services let you register and inject multiple implementations of the same abstraction cleanly using a key.",
    },
  },
  {
    id: "fx-csharp-013",
    courseSlug: "csharp-dotnet",
    moduleTag: "Async & Concurrency",
    difficulty: "Practitioner",
    question: {
      bn: "একটি API-তে ১০ লক্ষ ডাটাবেস রো JSON হিসেবে ক্লায়েন্টে পাঠাতে `Task<List<Order>>`-এর বদলে `IAsyncEnumerable<Order>` (`yield return`) ব্যবহার করার মূল সুবিধা কী?",
      en: "When returning large query results from an ASP.NET Core endpoint, what is the primary benefit of returning `IAsyncEnumerable<Order>` instead of `Task<List<Order>>`?",
    },
    options: [
      { bn: "পুরো রেজাল্টসেট RAM-এ বাফার না করেই ডেটা আসা মাত্র স্ট্রিমিং করে ক্লায়েন্টে পাঠানো যায় (কম মেমরি ও দ্রুত Time-To-First-Byte)", en: "Rows stream to the client as they arrive without buffering the entire dataset in RAM, slashing peak memory and Time-To-First-Byte" },
      { bn: "এটি SQL কুয়েরিটিকে ১০ গুণ দ্রুত করে", en: "It makes the SQL query run 10x faster" },
      { bn: "এটি HTTP/1.1-এ কাজ করে না", en: "It disables HTTP/1.1 support" },
      { bn: "এটি অটোমেটিক ক্যাশিং চালু করে", en: "It enables automatic response caching" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`List<T>` পুরো ১০ লক্ষ অবজেক্ট হিপে জমানোর পর রেসপন্স শুরু করে (OOM ঝুঁকি)। `IAsyncEnumerable<T>` প্রতিটি আইটেম অ্যাসিঙ্ক্রোনাসলি ইল্ড করে স্ট্রিম করে।",
      en: "Streaming via `IAsyncEnumerable<T>` avoids materializing huge lists on the heap and begins flushing JSON chunks immediately.",
    },
  },
  {
    id: "fx-csharp-014",
    courseSlug: "csharp-dotnet",
    moduleTag: "Async & Concurrency",
    difficulty: "Expert",
    question: {
      bn: "মাল্টিথ্রেডেড কোডে একটি শেয়ার্ড কাউন্টার শুধু `count++` করলে রেস কন্ডিশন হয়। লক ছাড়াই অ্যাটোমিকভাবে আপডেট করতে (বা কন্ডিশনাল আপডেট যেমন `max` রাখতে) কোন API ব্যবহৃত হয়?",
      en: "Updating a shared counter with `count++` across threads loses updates. Which lock-free .NET primitive performs atomic increments and conditional compare-and-swap (CAS) updates?",
    },
    options: [
      { bn: "`Interlocked.Increment(ref count)` এবং CAS লুপে `Interlocked.CompareExchange(ref target, newVal, expected)`", en: "`Interlocked.Increment(ref count)` and `Interlocked.CompareExchange(ref target, newVal, expected)` in a CAS loop" },
      { bn: "`volatile int count;` লিখে `count++` করা", en: "Marking `volatile int count;` and doing `count++`" },
      { bn: "`Task.Yield()` কল করা", en: "Calling `Task.Yield()` before `count++`" },
      { bn: "`readonly int count` ব্যবহার করা", en: "Using `readonly int count`" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`volatile` কেবল রিড/রাইট রিঅর্ডারিং আটকায়, কিন্তু `count++` হলো ৩ ধাপের read-modify-write — যা অ্যাটোমিক নয়! `Interlocked` সরাসরি CPU-র `LOCK XADD`/`LOCK CMPXCHG` ব্যবহার করে।",
      en: "`volatile` does NOT make read-modify-write (`count++`) atomic. `Interlocked` emits hardware atomic instructions (`LOCK XADD` / `LOCK CMPXCHG`).",
    },
  },
  {
    id: "fx-csharp-015",
    courseSlug: "csharp-dotnet",
    moduleTag: "Networking & Resilience",
    difficulty: "Practitioner",
    question: {
      bn: "একটি .NET সার্ভিসে প্রতি HTTP কলের ভেতরে `using var client = new HttpClient();` তৈরি করা হলে হাই লোডে কোন প্রোডাকশন ইনসিডেন্ট ঘটে এবং সঠিক সমাধান কী?",
      en: "Creating `using var client = new HttpClient();` per outgoing request in a high-traffic .NET service causes what production outage, and what is the fix?",
    },
    options: [
      { bn: "TCP সকেটগুলো `TIME_WAIT` অবস্থায় জমে **Socket Exhaustion** (`SocketException`) ঘটায়; সমাধান হলো `IHttpClientFactory` (বা `PooledConnectionLifetime` সেট করা স্ট্যাটিক `SocketsHttpHandler`) ব্যবহার করা", en: "Sockets pile up in `TIME_WAIT` causing **Socket Exhaustion** (`SocketException`); use `IHttpClientFactory` or a long-lived `HttpClient` with `SocketsHttpHandler.PooledConnectionLifetime`" },
      { bn: "DNS ক্যাশ কখনো এক্সপায়ার হয় না", en: "DNS cache never expires" },
      { bn: "TLS হ্যান্ডশেক বন্ধ হয়ে যায়", en: "TLS handshakes stop working" },
      { bn: "`HttpClient` কখনো ডিসপোজ করা যায় না", en: "`HttpClient` does not implement `IDisposable`" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`HttpClient` ডিসপোজ করলেও OS TCP সকেট কয়েক মিনিট `TIME_WAIT`-এ রাখে, ফলে পোর্ট শেষ হয়ে যায়। আবার কোনো লাইফটাইম ছাড়া চিরস্থায়ী সিঙ্গেলটন রাখলে DNS আপডেট পায় না — `IHttpClientFactory` বা `PooledConnectionLifetime` দুটোই সমাধান করে।",
      en: "Disposing `HttpClient` per call exhausts ephemeral ports (`TIME_WAIT`), while an eternal singleton ignores DNS changes. `IHttpClientFactory` or `PooledConnectionLifetime` solves both.",
    },
  },

  // =========================================================================
  // C & POSIX (15 scenario-based systems & UB questions -> total 278+)
  // =========================================================================
  {
    id: "fx-c-001",
    courseSlug: "c",
    moduleTag: "Undefined Behavior & Optimizers",
    difficulty: "Expert",
    question: {
      bn: "একটি C কোডে `float f = 1.0f; uint32_t bits = *(uint32_t *)&f;` লিখে `-O2` দিয়ে কম্পাইল করলে প্রোডাকশনে অদ্ভুত ভুল মান আসছে। মূল কারণ এবং পোর্টেবল স্ট্যান্ডার্ড সমাধান কী?",
      en: "Compiling `float f = 1.0f; uint32_t bits = *(uint32_t *)&f;` with `-O2` produces broken results. What is the cause and the standard-compliant zero-overhead fix?",
    },
    options: [
      { bn: "এটি Strict Aliasing Rule ভঙ্গ করে (Undefined Behavior); সমাধান হলো `memcpy(&bits, &f, sizeof(bits))` — আধুনিক GCC/Clang এটিকে একক রেজিস্টার মুভ ইনস্ট্রাকশনে অপ্টিমাইজ করে", en: "It violates the Strict Aliasing Rule (UB); use `memcpy(&bits, &f, sizeof(bits))`, which GCC/Clang optimize to a single register move with zero call overhead" },
      { bn: "`float` ও `uint32_t`-এর সাইজ সবসময় আলাদা", en: "`float` and `uint32_t` always have different sizes" },
      { bn: "`volatile` যোগ করলেই স্ট্যান্ডার্ড টাইপ-পানিং বৈধ হয়ে যায়", en: "Adding `volatile` makes type-punning standard-compliant" },
      { bn: "`-O2` ফ্ল্যাগে `float` সাপোর্ট বন্ধ থাকে", en: "`-O2` disables IEEE-754 floats" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "অসম্পর্কিত পয়েন্টার টাইপ দিয়ে ডিরেফারেন্স করলে কম্পাইলার ধরে নিতে পারে `f` ও `bits` একই মেমরি নয় এবং রিঅর্ডার করে। `memcpy` সম্পূর্ণ স্ট্যান্ডার্ড ও `-O2`-এ জিরো-কস্ট।",
      en: "Dereferencing an aliased incompatible pointer type is UB. `memcpy` into `uint32_t` is strictly conforming C and compiles down to a single `movd` instruction.",
    },
  },
  {
    id: "fx-c-002",
    courseSlug: "c",
    moduleTag: "Undefined Behavior & Optimizers",
    difficulty: "Practitioner",
    question: {
      bn: "C স্ট্যান্ডার্ড অনুযায়ী `int x` (signed) এর ক্ষেত্রে `if (x + 1 < x)` ওভারফ্লো চেকটি `-O2` অপ্টিমাইজারে কম্পাইলার সম্পূর্ণ মুছে দিয়ে `false` বানিয়ে দিতে পারে কেন?",
      en: "Why can an optimizing C compiler (`-O2`) completely delete the overflow guard `if (x + 1 < x)` for a signed `int x`?",
    },
    options: [
      { bn: "কারণ Signed Integer Overflow হলো Undefined Behavior (UB), তাই কম্পাইলার ধরে নেয় এটি কখনো ঘটবে না এবং `x + 1 < x` সর্বদা `false` ধরে কোড এলিমিনেট করে", en: "Because signed integer overflow is Undefined Behavior, so the compiler assumes it never happens and constant-folds `x + 1 < x` to `false`" },
      { bn: "কারণ C-তে `int` কখনো ওভারফ্লো করে না", en: "Because `int` cannot overflow in C" },
      { bn: "কারণ `<` অপারেটর সাইনড সংখ্যায় কাজ করে না", en: "Because `<` is undefined for signed integers" },
      { bn: "এটি কেবল ARM CPU-তে ঘটে", en: "This only happens on ARM CPUs" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "ওভারফ্লো চেক করতে হলে ওভারফ্লো ঘটার **আগেই** `x > INT_MAX - 1` চেক করো, অথবা `__builtin_add_overflow` / C23 `<stdckdint.h>` ব্যবহার করো। (Unsigned wraparound ওয়েল-ডিফাইন্ড।)",
      en: "Check before overflowing (`x > INT_MAX - 1`) or use `__builtin_add_overflow` / C23 `ckd_add`. Only unsigned arithmetic wraps modulo 2^N.",
    },
  },
  {
    id: "fx-c-003",
    courseSlug: "c",
    moduleTag: "Memory Management",
    difficulty: "Apprentice",
    question: {
      bn: "নিচের C কোডটিতে কোন সূক্ষ্ম মেমরি-লিক বাগটি আছে?\n`buf = realloc(buf, new_size); if (!buf) return -1;`",
      en: "What subtle memory leak bug exists in: `buf = realloc(buf, new_size); if (!buf) return -1;`?",
    },
    options: [
      { bn: "`realloc` ফেইল করে `NULL` রিটার্ন করলে মূল ব্লকটি ফ্রি হয় না, কিন্তু `buf` ওভাররাইট হয়ে `NULL` হয়ে যাওয়ায় পুরনো পয়েন্টার হারিয়ে মেমরি লিক ঘটে; সমাধান: `void *tmp = realloc(buf, new_size);`", en: "If `realloc` fails and returns `NULL`, the original block remains allocated, but overwriting `buf` loses its pointer and leaks it; assign to a temporary pointer `tmp` first" },
      { bn: "`realloc` ফেইল করলে স্বয়ংক্রিয়ভাবে `buf` ফ্রি করে দেয়", en: "`realloc` automatically frees `buf` on failure" },
      { bn: "`realloc` কখনো `NULL` রিটার্ন করে না", en: "`realloc` never returns `NULL`" },
      { bn: "এটি ডাবল-ফ্রি ঘটায়", en: "It causes a double-free" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`realloc` ব্যর্থ হলে পুরনো মেমরি অক্ষত থাকে। সরাসরি `buf`-এ অ্যাসাইন করলে পুরনো ঠিকানা হারিয়ে যায়; তাই সবসময় `tmp`-এ নিয়ে `if (!tmp)` হ্যান্ডেল করে তারপর `buf = tmp` করতে হয়।",
      en: "On failure, `realloc` leaves the original allocation untouched. Saving into `tmp` first lets you clean up `buf` safely if `tmp == NULL`.",
    },
  },
  {
    id: "fx-c-004",
    courseSlug: "c",
    moduleTag: "Concurrency & Atomics",
    difficulty: "Practitioner",
    question: {
      bn: "মাল্টিথ্রেডেড C প্রোগ্রামে দুটি থ্রেডের মাঝে সিগন্যাল ফ্ল্যাগ শেয়ার করতে `volatile int ready = 0;` ব্যবহার করা হয়েছে। এটি কেন থ্রেড-সেফ সিঙ্ক্রোনাইজেশন **নয়**?",
      en: "Why is `volatile int ready = 0;` NOT sufficient for cross-thread synchronization in C11+?",
    },
    options: [
      { bn: "`volatile` কেবল কম্পাইলারকে মেমরি রিড/রাইট অপ্টিমাইজ আউট করতে বাধা দেয়; এটি ডেটা রেস (UB), অ্যাটোমিসিটি বা CPU মেমরি অর্ডারিং (acquire/release) দেয় না — এর জন্য `<stdatomic.h>`-এর `_Atomic` দরকার", en: "`volatile` only prevents compiler elision (for MMIO/signals); it provides no atomicity, no memory barriers, and still causes a data race (UB) — use C11 `_Atomic` with acquire/release" },
      { bn: "`volatile` ভ্যারিয়েবল কেবল `main()` ফাংশনে কাজ করে", en: "`volatile` only works inside `main()`" },
      { bn: "`volatile` গ্লোবাল ভ্যারিয়েবলে ব্যবহার করা যায় না", en: "`volatile` cannot be applied to globals" },
      { bn: "`volatile` সবসময় মিউটেক্স লক নেয় তাই ডেডলক হয়", en: "`volatile` acquires a hidden mutex and deadlocks" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`volatile` হার্ডওয়্যার রেজিস্টার (MMIO) ও সিগন্যাল হ্যান্ডলারের জন্য। মাল্টিথ্রেডিংয়ে CPU আউট-অফ-অর্ডার এক্সিকিউশন ও ক্যাশ কোহেরেন্সি নিয়ন্ত্রণে C11 `_Atomic` বা `pthread_mutex_t` বাধ্যতামূলক।",
      en: "`volatile` is for MMIO and `sig_atomic_t`, not thread synchronization. Use C11 `<stdatomic.h>` (`memory_order_release`/`acquire`) or mutexes.",
    },
  },
  {
    id: "fx-c-005",
    courseSlug: "c",
    moduleTag: "POSIX & Linux Systems",
    difficulty: "Practitioner",
    question: {
      bn: "একটি মাল্টিথ্রেডেড Linux সার্ভারে একটি থ্রেড `open()` করে ফাইল ডেসক্রিপ্টর খুলল এবং একই মুহূর্তে আরেক থ্রেড `fork()` + `execve()` করল। চাইল্ড প্রসেসে যেন সিক্রেট ফাইল/সকেট ডেসক্রিপ্টর লিক না হয় সেজন্য কোন ফ্ল্যাগটি **অ্যাটোমিকভাবে** `open()`/`socket()`-এ পাস করতে হয়?",
      en: "In a multithreaded Linux server, a thread calls `open()`/`socket()` while another calls `fork()` + `execve()`. Which flag prevents leaking the FD into the `exec`'d child atomically?",
    },
    options: [
      { bn: "`O_CLOEXEC` / `SOCK_CLOEXEC` (পরে আলাদা `fcntl` করলে `open` ও `fcntl`-এর মাঝে রেস কন্ডিশন থাকে)", en: "`O_CLOEXEC` / `SOCK_CLOEXEC` (calling `fcntl(FD_CLOEXEC)` afterward leaves a race window between `open` and `fcntl`)" },
      { bn: "`O_NONBLOCK`", en: "`O_NONBLOCK`" },
      { bn: "`O_DIRECT`", en: "`O_DIRECT`" },
      { bn: "`O_SYNC`", en: "`O_SYNC`" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`O_CLOEXEC` কার্নেল লেভেলে FD তৈরির মুহূর্তেই close-on-exec বিট সেট করে, ফলে `fork+exec` রেস উইন্ডোতেও চাইল্ড প্রসেসে FD লিক হতে পারে না।",
      en: "`O_CLOEXEC` sets close-on-exec atomically during FD creation, closing the race window where a concurrent `fork()+exec()` would inherit the FD.",
    },
  },
  {
    id: "fx-c-006",
    courseSlug: "c",
    moduleTag: "POSIX & Linux Systems",
    difficulty: "Expert",
    question: {
      bn: "Linux `epoll` Edge-Triggered (`EPOLLET`) মোডে একটি নন-ব্লকিং TCP সকেটে ডেটা আসার পর যদি তুমি একবার মাত্র `read(fd, buf, 1024)` করে `epoll_wait()`-এ ফিরে যাও (যখন কার্নেল বাফারে আরও ২KB ডেটা বাকি আছে), তবে কী ঘটবে?",
      en: "With Linux `epoll` in Edge-Triggered (`EPOLLET`) mode, if you call `read(fd, buf, 1024)` only ONCE when 3KB is buffered and return to `epoll_wait()`, what happens?",
    },
    options: [
      { bn: "`epoll_wait` সাথে সাথেই বাকি ২KB-এর জন্য আবার ওয়েকআপ করবে", en: "`epoll_wait` immediately wakes up again for the remaining 2KB" },
      { bn: "নতুন কোনো প্যাকেট না আসা পর্যন্ত `epoll_wait` আর ইভেন্ট দেবে না — ফলে বাকি ২KB ডেটা অনির্দিষ্টকাল আটকে থাকবে (স্টার্ভেশন/হ্যাং)! তাই `EPOLLET`-এ `EAGAIN`/`EWOULDBLOCK` না পাওয়া পর্যন্ত লুপে ড্রেন করতে হয়", en: "`epoll_wait` will NOT notify again until new bytes arrive, leaving the remaining 2KB stranded indefinitely! In `EPOLLET` you MUST drain in a loop until `EAGAIN`/`EWOULDBLOCK`" },
      { bn: "কার্নেল বাকি ২KB ডেটা ড্রপ করে দেবে", en: "The kernel discards the remaining 2KB" },
      { bn: "সকেটটি অটোমেটিক ক্লোজ হয়ে যাবে", en: "The kernel closes the socket" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "Level-Triggered (`epoll` ডিফল্ট) বাফারে ডেটা থাকলেই ইভেন্ট দেয়, কিন্তু Edge-Triggered কেবল স্টেট পরিবর্তনে (নতুন ডেটা এলে) একবারই ফায়ার করে। তাই `EAGAIN` পর্যন্ত লুপ বাধ্যতামূলক।",
      en: "Edge-triggered `epoll` only fires on state transitions. Always use `O_NONBLOCK` FDs and loop `read()`/`accept()` until `errno == EAGAIN`.",
    },
  },
  {
    id: "fx-c-007",
    courseSlug: "c",
    moduleTag: "POSIX & Linux Systems",
    difficulty: "Practitioner",
    question: {
      bn: "একটি C TCP সার্ভারে ক্লায়েন্ট হঠাৎ কানেকশন কেটে দেওয়ার পর সার্ভার ওই সকেটে `send()`/`write()` কল করল। কোনো হ্যান্ডলিং না থাকলে সার্ভার প্রসেসটি সাথে সাথেই মরে যাচ্ছে কেন এবং সমাধান কী?",
      en: "A C TCP server crashes silently whenever it `write()`/`send()`s to a socket closed by a remote peer. Why, and how do you prevent it?",
    },
    options: [
      { bn: "কার্নেল `SIGPIPE` সিগন্যাল পাঠায় যার ডিফল্ট অ্যাকশন প্রসেস টার্মিনেট করা; সমাধান হলো `signal(SIGPIPE, SIG_IGN)` অথবা `send(..., MSG_NOSIGNAL)` ব্যবহার করে `EPIPE` এরর হ্যান্ডেল করা", en: "The kernel delivers `SIGPIPE` whose default action terminates the process; ignore `SIGPIPE` (`SIG_IGN`) or pass `MSG_NOSIGNAL` to `send()` and handle `errno == EPIPE`" },
      { bn: "এটি `SIGSEGV` ঘটায়", en: "It raises `SIGSEGV`" },
      { bn: "সকেট বাফার ওভারফ্লো হয়", en: "The socket buffer overflows" },
      { bn: "`close()` কল না করায় OOM হয়", en: "Missing `close()` causes OOM" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "প্রতিটি প্রোডাকশন POSIX নেটওয়ার্ক সার্ভারে `SIGPIPE` ইগনোর করা বা `MSG_NOSIGNAL` ব্যবহার করা প্রথম নিয়ম, যাতে একটি ব্রোকেন ক্লায়েন্ট পুরো সার্ভার ডাউন না করতে পারে।",
      en: "Ignoring `SIGPIPE` or using `MSG_NOSIGNAL` converts broken-pipe writes into a clean `-1` return with `errno == EPIPE` instead of killing the daemon.",
    },
  },
  {
    id: "fx-c-008",
    courseSlug: "c",
    moduleTag: "Concurrency & Atomics",
    difficulty: "Practitioner",
    question: {
      bn: "POSIX `pthread_cond_wait(&cond, &mtx)` ব্যবহার করার সময় শর্তটি `if (!ready)` না লিখে সর্বদা `while (!ready)` লুপে লিখতে হয় কেন?",
      en: "Why must `pthread_cond_wait(&cond, &mtx)` ALWAYS be wrapped in a `while (!predicate)` loop instead of `if (!predicate)`?",
    },
    options: [
      { bn: "**Spurious wakeups** (কোনো সিগন্যাল ছাড়াই OS থ্রেড জাগিয়ে দিতে পারে) এবং একাধিক কনজিউমারের মাঝে আরেক থ্রেড আগে মিউটেক্স নিয়ে শর্তটি আবার `false` করে দিতে পারে", en: "**Spurious wakeups** can wake the thread without a signal, and another consumer thread may steal the condition before this thread reacquires the mutex" },
      { bn: "`if` ব্লকে `pthread_cond_wait` কম্পাইল হয় না", en: "`pthread_cond_wait` does not compile inside an `if`" },
      { bn: "`pthread_cond_wait` মিউটেক্স আনলক করে না", en: "`pthread_cond_wait` never releases the mutex" },
      { bn: "`while` লুপ স্পিন-লক হিসেবে কাজ করে", en: "The `while` loop turns it into a spinlock" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "POSIX স্পেক স্পষ্ট বলে: `pthread_cond_wait` রিটার্ন করলে মিউটেক্স পুনরায় অর্জিত হয়েছে, কিন্তু প্রিডিকেট সত্য হওয়ার কোনো গ্যারান্টি নেই। তাই `while` লুপ বাধ্যতামূলক।",
      en: "POSIX permits spurious wakeups and stolen wakeups; re-checking the predicate in a `while` loop is mandatory for correctness.",
    },
  },
  {
    id: "fx-c-009",
    courseSlug: "c",
    moduleTag: "Memory Layout & Alignment",
    difficulty: "Apprentice",
    question: {
      bn: "64-bit x86-64 সিস্টেমে `struct A { char a; double b; char c; };` বনাম `struct B { double b; char a; char c; };` — দুটির `sizeof` যথাক্রমে কত হবে?",
      en: "On 64-bit x86-64 (8-byte `double` alignment), what are `sizeof(struct A)` for `{ char a; double b; char c; }` vs `sizeof(struct B)` for `{ double b; char a; char c; }`?",
    },
    options: [
      { bn: "দুটিই 10 বাইট", en: "Both are 10 bytes" },
      { bn: "`struct A` = 24 বাইট (7 + 6 প্যাডিং), আর `struct B` = 16 বাইট (মাত্র 6 ট্রেইলিং প্যাডিং) — বড় অ্যালাইনমেন্টের ফিল্ড আগে রাখলে ৩৩% মেমরি বাঁচে!", en: "`struct A` = 24 bytes (7 + 6 bytes padding), while `struct B` = 16 bytes (only 6 trailing bytes) — ordering fields largest-to-smallest saves 33% RAM" },
      { bn: "`struct A` = 16 বাইট, `struct B` = 24 বাইট", en: "`struct A` = 16 bytes, `struct B` = 24 bytes" },
      { bn: "দুটিই 16 বাইট", en: "Both are 16 bytes" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "`A`-তে `a(1) + pad(7) + b(8) + c(1) + pad(7) = 24`। `B`-তে `b(8) + a(1) + c(1) + pad(6) = 16`। কোটি কোটি স্ট্রাক্টের অ্যারেতে এই সর্টিং বিশাল ক্যাশ ও RAM সাশ্রয় করে।",
      en: "`A` lays out `1 + 7 pad + 8 + 1 + 7 pad = 24`. `B` lays out `8 + 1 + 1 + 6 pad = 16`, shrinking cache footprint by a third.",
    },
  },
  {
    id: "fx-c-010",
    courseSlug: "c",
    moduleTag: "POSIX & Linux Systems",
    difficulty: "Practitioner",
    question: {
      bn: "একটি ব্লকিং `read(fd, buf, n)` বা `write(fd, buf, n)` সিস্টেম কল `-1` রিটার্ন করল এবং `errno == EINTR`। একজন সিস্টেমস প্রোগ্রামারের সঠিক পদক্ষেপ কী?",
      en: "A blocking POSIX `read()` or `write()` returns `-1` with `errno == EINTR`. What is the correct handling?",
    },
    options: [
      { bn: "এটিকে ফেটাল I/O এরর ধরে সকেট ক্লোজ করা", en: "Treat it as a fatal I/O error and close the descriptor" },
      { bn: "কোনো সিগন্যাল সিস্টেম কলটিকে ইন্টারাপ্ট করেছে — এটি ফেটাল নয়; কলটি নিরাপদে রিট্রাই লুপে আবার চালাতে হবে (এবং পার্শিয়াল রাইটের জন্য অফসেট অগ্রসর করতে হবে)", en: "A signal interrupted the syscall before completion — retry the syscall in a loop (and also loop for short/partial reads & writes)" },
      { bn: "`free(buf)` কল করে বের হয়ে যাওয়া", en: "Free the buffer and exit" },
      { bn: "`sleep(1)` কল করা", en: "Call `sleep(1)`" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "TCP সকেট ও পাইপে দুটি জিনিসই স্বাভাবিক: `EINTR` ইন্টারাপশন এবং `write()` চাওয়া `n` বাইটের চেয়ে কম বাইট লেখা (short write)। তাই `write_all()` হেল্পার লুপ স্ট্যান্ডার্ড।",
      en: "Both `EINTR` and partial `write()` returns are normal on POSIX pipes/sockets; always wrap in a `write_all()` retry loop.",
    },
  },
  {
    id: "fx-c-011",
    courseSlug: "c",
    moduleTag: "Safe C & String Handling",
    difficulty: "Apprentice",
    question: {
      bn: "`int n = snprintf(buf, sizeof(buf), \"%s/%s\", dir, file);` কল করার পর কীভাবে নিশ্চিত করবে আউটপুটটি **ট্রাঙ্কেটেড (truncated)** হয়নি?",
      en: "After calling `int n = snprintf(buf, sizeof(buf), \"%s/%s\", dir, file);`, how do you accurately check whether truncation occurred?",
    },
    options: [
      { bn: "`n < 0 || (size_t)n >= sizeof(buf)` হলে এরর বা ট্রাঙ্কেশন ঘটেছে (কারণ `snprintf` নাল-টার্মিনেটর ছাড়া যে দৈর্ঘ্য *হওয়া উচিত ছিল* তা রিটার্ন করে!)", en: "Truncation or error occurred iff `n < 0 || (size_t)n >= sizeof(buf)` (because `snprintf` returns the length that *would* have been written excluding `\\0`)" },
      { bn: "`n == 0` হলেই শুধু ট্রাঙ্কেশন ঘটেছে", en: "Truncation occurs only if `n == 0`" },
      { bn: "`snprintf` কখনো `sizeof(buf)`-এর বেশি রিটার্ন করে না", en: "`snprintf` never returns a value `>= sizeof(buf)`" },
      { bn: "`strlen(buf) == 0` চেক করলেই হবে", en: "Check `strlen(buf) == 0`" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "একটি কমন সিকিউরিটি বাগ হলো `offset += snprintf(...)` চেক ছাড়া লেখা — ট্রাঙ্কেশনে `n >= sizeof(buf)` রিটার্ন হওয়ায় পরের কলে বাফার ওভারফ্লো হতে পারে!",
      en: "Because `snprintf` returns the *untruncated* length, blindly doing `pos += snprintf(...)` without checking `(size_t)n >= remaining` causes buffer overflows.",
    },
  },
  {
    id: "fx-c-012",
    courseSlug: "c",
    moduleTag: "Memory & Virtual Memory",
    difficulty: "Practitioner",
    question: {
      bn: "একটি ৪GB ফাইলকে `mmap(NULL, size, PROT_READ | PROT_WRITE, MAP_PRIVATE, fd, 0)` দিয়ে ম্যাপ করে ১টি বাইট মডিফাই করা হলো। মূল ফাইলে কী পরিবর্তন হবে?",
      en: "You map a 4GB file with `mmap(..., PROT_READ | PROT_WRITE, MAP_PRIVATE, fd, 0)` and modify 1 byte. What happens to the underlying file on disk?",
    },
    options: [
      { bn: "মূল ফাইলের সেই বাইটটিও বদলে যাবে", en: "The byte is written back to the file on disk" },
      { bn: "মূল ফাইল অপরিবর্তিত থাকবে — `MAP_PRIVATE` Copy-on-Write (CoW) ব্যবহার করে কেবল ওই ১টি ৪KB পেজের প্রাইভেট কপি তৈরি করে", en: "The file on disk is untouched — `MAP_PRIVATE` uses Copy-on-Write (CoW) to duplicate only that modified 4KB page privately for this process" },
      { bn: "প্রসেসটি `SIGSEGV` দিয়ে ক্র্যাশ করবে", en: "The process crashes with `SIGSEGV`" },
      { bn: "পুরো ৪GB ফাইল সাথে সাথে RAM-এ কপি হয়ে যাবে", en: "All 4GB are immediately copied into RAM" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "`MAP_PRIVATE` ডিমান্ড পেজিং + CoW ব্যবহার করে, তাই কেবল যে পেজে রাইট করা হয় সেটিই প্রাইভেটলি কপি হয়। ফাইলে পারসিস্ট করতে চাইলে `MAP_SHARED` লাগে।",
      en: "`MAP_PRIVATE` faults in pages lazily and triggers Copy-on-Write only on written pages without modifying the backing file (`MAP_SHARED` persists changes).",
    },
  },
  {
    id: "fx-c-013",
    courseSlug: "c",
    moduleTag: "C Language & Compilers",
    difficulty: "Practitioner",
    question: {
      bn: "C99-এর `restrict` কোয়ালিফায়ার (`void add(int n, float *restrict a, const float *restrict b)`) কম্পাইলারকে কী প্রতিশ্রুতি দেয় এবং এটি ভাঙলে কী হয়?",
      en: "What contract does the C99 `restrict` qualifier promise the compiler in `void add(int n, float *restrict a, const float *restrict b)`, and what happens if violated?",
    },
    options: [
      { bn: "ফাংশনের স্কোপে `a` এবং `b` ওভারল্যাপিং মেমরিতে পয়েন্ট করে না, ফলে কম্পাইলার নিরাপদে SIMD ভেক্টরাইজেশন ও রেজিস্টার ক্যাশিং করতে পারে; ওভারল্যাপিং বাফার পাস করলে Undefined Behavior হয়", en: "It promises `a` and `b` do not alias overlapping memory within the scope, enabling SIMD vectorization and load hoisting; passing overlapping regions is UB" },
      { bn: "এটি রানটাইমে বাউন্ডস চেক যোগ করে", en: "It inserts runtime bounds checks" },
      { bn: "এটি পয়েন্টারকে রিড-অনলি বানায়", en: "It makes both pointers read-only" },
      { bn: "এটি শুধু ডকুমেন্টেশন কমেন্ট, কোডজেনে কোনো প্রভাব নেই", en: "It is documentation-only with no codegen effect" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "ঠিক একই কারণে `memcpy`-এর প্যারামিটারে `restrict` থাকে (ওভারল্যাপ করলে UB), আর ওভারল্যাপিং কপির জন্য `memmove` ব্যবহার করতে হয়।",
      en: "This is why `memcpy` uses `restrict` (overlapping is UB) while `memmove` does not.",
    },
  },
  {
    id: "fx-c-014",
    courseSlug: "c",
    moduleTag: "Pointers & Const-Correctness",
    difficulty: "Apprentice",
    question: {
      bn: "`const int *p` এবং `int * const p` — এই দুটি ডিক্লারেশনের মধ্যে পার্থক্য কী?",
      en: "What is the exact difference between `const int *p` and `int * const p` in C?",
    },
    options: [
      { bn: "`const int *p` হলো এমন পয়েন্টার যা দিয়ে পয়েন্ট করা `int` বদলানো যায় না (কিন্তু `p` অন্য ঠিকানায় পয়েন্ট করতে পারে); `int * const p` হলো কনস্ট্যান্ট পয়েন্টার (`p`-এর ঠিকানা বদলানো যায় না, কিন্তু `*p` বদলানো যায়)", en: "`const int *p` is a mutable pointer to a `const int` (`*p` cannot be modified); `int * const p` is a constant pointer to a mutable `int` (`p` cannot be reassigned)" },
      { bn: "দুটিই হুবহু একই অর্থ বহন করে", en: "Both mean the exact same thing" },
      { bn: "`int * const p` দিয়ে `*p` বদলানো যায় না", en: "`int * const p` forbids modifying `*p`" },
      { bn: "`const int *p` স্ট্যাকে রাখা যায় না", en: "`const int *p` cannot be stored on the stack" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "ডান-থেকে-বাম নিয়মে পড়ো: `const int *p` = pointer to const int; `int * const p` = const pointer to int।",
      en: "Read right-to-left: `const int *p` = pointer to `const int`; `int * const p` = `const` pointer to `int`.",
    },
  },
  {
    id: "fx-c-015",
    courseSlug: "c",
    moduleTag: "Tooling & Sanitizers",
    difficulty: "Apprentice",
    question: {
      bn: "একটি C সার্ভিসে মাঝে মাঝে হিপ-বাফার ওভারফ্লো ও ইউজ-আফটার-ফ্রি হচ্ছে যা প্রোডাকশনে র‍্যান্ডম ক্র্যাশ ঘটায়। CI ও লোকাল টেস্টিংয়ে এই মেমরি বাগগুলো সাথে সাথে ধরার জন্য কোন কম্পাইলার ফ্ল্যাগটি সবচেয়ে কার্যকর?",
      en: "A C service suffers intermittent heap-buffer-overflow and use-after-free crashes. Which compiler instrumentation flags catch these immediately during testing?",
    },
    options: [
      { bn: "`-fsanitize=address,undefined -fno-omit-frame-pointer -g` (ASan + UBSan)", en: "`-fsanitize=address,undefined -fno-omit-frame-pointer -g` (ASan + UBSan)" },
      { bn: "`-O3 -s` (অপ্টিমাইজ ও সিম্বল স্ট্রিপ)", en: "`-O3 -s`" },
      { bn: "`-DNDEBUG`", en: "`-DNDEBUG`" },
      { bn: "`-static`", en: "`-static`" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "AddressSanitizer (ASan) শ্যাডো মেমরি ও রেডজোন দিয়ে হিপ/স্ট্যাক ওভারফ্লো ও use-after-free তাৎক্ষণিক স্ট্যাক-ট্রেসসহ ধরে ফেলে; আর থ্রেড রেস ধরতে `-fsanitize=thread` (TSan) ব্যবহৃত হয়।",
      en: "ASan uses shadow memory and redzones to catch OOB and UAF instantly with full stack traces, while UBSan catches undefined behavior.",
    },
  },

  // =========================================================================
  // RUST (15 scenario-based ownership, async & unsafe questions -> total 230+)
  // =========================================================================
  {
    id: "fx-rust-001",
    courseSlug: "rust",
    moduleTag: "Async Rust & Tokio",
    difficulty: "Expert",
    question: {
      bn: "একটি মাল্টিথ্রেডেড Tokio `async fn`-এ `std::sync::MutexGuard` ধরে রেখে ভেতরে `.await` করলে কম্পাইলার `future cannot be sent between threads safely` এরর দেয় কেন, এবং প্রোডাকশনে সেরা সমাধান কী?",
      en: "In a multi-threaded Tokio runtime, holding a `std::sync::MutexGuard` across an `.await` fails with `future cannot be sent between threads safely`. Why, and what is the best fix?",
    },
    options: [
      { bn: "`MutexGuard` হলো `!Send` কারণ অন্য ওয়ার্কার থ্রেডে রিজিউম হয়ে আনলক করা অবৈধ এবং OS থ্রেড ব্লক করে ডেডলক ঘটায়; সমাধান: `.await`-এর আগেই লক স্কোপ শেষ (`drop(guard)`) করা, অথবা সত্যিই `.await` জুড়ে লক লাগলে `tokio::sync::Mutex` ব্যবহার করা", en: "`MutexGuard` is `!Send` (unlocking on another OS thread is invalid and blocks runtime workers); drop the guard in a tight scope BEFORE `.await`, or use `tokio::sync::Mutex` only if locking across `.await` is genuinely required" },
      { bn: "`unsafe impl Send` লিখে কম্পাইলারকে চুপ করানো", en: "Add `unsafe impl Send` to silence the compiler" },
      { bn: "`Rc<RefCell<T>>` ব্যবহার করা", en: "Switch to `Rc<RefCell<T>>`" },
      { bn: "Tokio-তে কোনো মিউটেক্সই ব্যবহার করা যায় না", en: "Tokio forbids all mutexes" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "বেশিরভাগ ক্ষেত্রে `std::sync::Mutex` দিয়ে ছোট ক্রিটিক্যাল সেকশনে ডেটা কপি/আপডেট করে `.await`-এর আগেই গার্ড ড্রপ করা `tokio::sync::Mutex`-এর চেয়ে অনেক দ্রুত এবং নিরাপদ।",
      en: "Short synchronous critical sections with `std::sync::Mutex` dropped before `.await` are faster and cleaner; use `tokio::sync::Mutex` only when protecting async I/O resources across `.await`.",
    },
  },
  {
    id: "fx-rust-002",
    courseSlug: "rust",
    moduleTag: "Concurrency: Send & Sync",
    difficulty: "Practitioner",
    question: {
      bn: "Rust-এ `Send` এবং `Sync` অটো-ট্রেইটের মধ্যে সঠিক গাণিতিক সম্পর্ক কোনটি?",
      en: "What is the exact formal relationship between Rust's `Send` and `Sync` marker traits?",
    },
    options: [
      { bn: "`T` হলো `Sync` যদি এবং কেবল যদি `&T` হলো `Send` (অর্থাৎ একাধিক থ্রেডে একইসাথে `&T` রেফারেন্স শেয়ার করা নিরাপদ)", en: "`T: Sync` if and only if `&T: Send` (it is safe to share immutable references `&T` across threads concurrently)" },
      { bn: "`Send` এবং `Sync` হুবহু একই ট্রেইট", en: "`Send` and `Sync` are identical aliases" },
      { bn: "প্রতিটি `Send` টাইপ অবশ্যই `Sync`", en: "Every `Send` type is automatically `Sync`" },
      { bn: "`Cell<T>` এবং `RefCell<T>` উভয়ই `Sync`", en: "`Cell<T>` and `RefCell<T>` are both `Sync`" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`RefCell<T>` হলো `Send` (অন্য থ্রেডে মুভ করা যায়) কিন্তু `!Sync` (নন-অ্যাটোমিক বোরো কাউন্টার থাকায় `&RefCell<T>` শেয়ার করা অনিরাপদ)। `Mutex<T>` হলো `Sync` (যদি `T: Send`)।",
      en: "`RefCell<T>` is `Send` (can move ownership to another thread) but `!Sync` (non-atomic borrow counter makes `&RefCell<T>` unsafe to share).",
    },
  },
  {
    id: "fx-rust-003",
    courseSlug: "rust",
    moduleTag: "Async Rust & Pinning",
    difficulty: "Expert",
    question: {
      bn: "Rust-এর `Future::poll(self: Pin<&mut Self>, cx: &mut Context<'_>)` মেথডে `Pin<&mut Self>` কেন আবশ্যক?",
      en: "Why does Rust's `Future::poll` require `self: Pin<&mut Self>` instead of `&mut Self`?",
    },
    options: [
      { bn: "একটি `async fn` কম্পাইল হয়ে যে স্টেট-মেশিন ফিউচার তৈরি করে তাতে `.await` জুড়ে লোকাল ভ্যারিয়েবলের রেফারেন্স থাকলে তা **self-referential** হয়; পোলিং শুরু হওয়ার পর সেটি মেমরিতে মুভ হলে অভ্যন্তরীণ পয়েন্টার ড্যাংলিং হয়ে যেত — `Pin` সেই মুভ আটকায়", en: "An `async fn` state machine holding local references across `.await` is **self-referential**; moving it in memory after polling would dangle internal pointers — `Pin` guarantees it stays fixed in memory" },
      { bn: "`Pin` ফিউচারটিকে স্ট্যাকের বদলে সবসময় GPU-তে পাঠায়", en: "`Pin` moves futures onto the GPU" },
      { bn: "`Pin` গার্বেজ কালেকশন চালু করে", en: "`Pin` enables garbage collection" },
      { bn: "শুধুমাত্র মাল্টিথ্রেডেড ফিউচারেই `Pin` লাগে", en: "`Pin` is only needed for multi-threaded futures" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "পোল করার আগে ফিউচার মুভ করা নিরাপদ, কিন্তু একবার পোল হলে সেলফ-রেফারেনশিয়াল পয়েন্টার তৈরি হতে পারে। `!Unpin` টাইপের জন্য `Pin` মেমরি লোকেশন লক করে সাউন্ডনেস নিশ্চিত করে।",
      en: "Once polled, a self-referential `!Unpin` future contains pointers into itself; `Pin` prevents `mem::swap`/`mem::replace` from invalidating them.",
    },
  },
  {
    id: "fx-rust-004",
    courseSlug: "rust",
    moduleTag: "Async Rust & Tokio",
    difficulty: "Expert",
    question: {
      bn: "`tokio::select!` ম্যাক্রোর একটি ব্রাঞ্চে নন-ক্যান্সেলেশন-সেফ ফিউচার (যেমন অর্ধেক ডেটা পড়া হয়ে যাওয়া `read_exact` বা বাফার্ড `write_all`) রাখলে অন্য ব্রাঞ্চ আগে শেষ হলে কী সমস্যা হয়?",
      en: "In `tokio::select!`, if one branch runs a non-cancellation-safe future (like `AsyncReadExt::read_exact`) and another branch wins first, what bug occurs?",
    },
    options: [
      { bn: "হেরে যাওয়া ব্রাঞ্চের ফিউচারটি `drop` হয়ে যায়, ফলে ইতিমধ্যে পড়া হয়ে যাওয়া আংশিক বাইটগুলো চিরতরে হারিয়ে গিয়ে প্রোটোকল ফ্রেমিং করাপ্ট হতে পারে", en: "The losing branch's future is dropped mid-flight, losing any partially read bytes and corrupting stream framing" },
      { bn: "Tokio হারানো ফিউচারটি ব্যাকগ্রাউন্ডে সম্পূর্ণ শেষ করে", en: "Tokio automatically finishes the losing future in the background" },
      { bn: "কম্পাইলার স্বয়ংক্রিয়ভাবে ক্যান্সেলেশন-সেফটি চেক করে এরর দেয়", en: "The Rust compiler rejects non-cancellation-safe futures in `select!`" },
      { bn: "`select!` কখনোই কোনো ব্রাঞ্চ ক্যান্সেল করে না", en: "`select!` waits for all branches to finish" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`select!`-এ ক্যান্সেলেশন-সেফ ফিউচার (`mpsc::Receiver::recv`, `AsyncReadExt::read_buf` এক্সটার্নাল বাফারে) ব্যবহার করো অথবা ফিউচারটিকে `tokio::pin!` করে লুপের বাইরে ধরে রাখো।",
      en: "Use cancellation-safe primitives (`read_buf` into an external buffer, `mpsc::recv`) or pin the future outside the loop so it resumes instead of dropping.",
    },
  },
  {
    id: "fx-rust-005",
    courseSlug: "rust",
    moduleTag: "Zero-Cost Abstractions",
    difficulty: "Practitioner",
    question: {
      bn: "একটি পার্সার বেশিরভাগ ক্ষেত্রে ইনপুট স্ট্রিং (`&str`) কোনো পরিবর্তন ছাড়াই রিটার্ন করে, কিন্তু মাঝে মাঝে এস্কেপ ক্যারেক্টার থাকলে নতুন `String` অ্যালোকেট করতে হয়। অপ্রয়োজনীয় হিপ অ্যালোকেশন এড়াতে সেরা রিটার্ন টাইপ কোনটি?",
      en: "A parser usually returns an unmodified slice of its `&str` input, but occasionally must allocate an owned `String` to unescape characters. Which standard type avoids heap allocation on the common path?",
    },
    options: [
      { bn: "`std::borrow::Cow<'a, str>` (`Cow::Borrowed(&str)` কমন পাথে, `Cow::Owned(String)` কেবল পরিবর্তনের সময়)", en: "`std::borrow::Cow<'a, str>` (`Cow::Borrowed` on the fast path, `Cow::Owned` only when mutating)" },
      { bn: "`String` সবসময় রিটার্ন করা", en: "Always returning `String`" },
      { bn: "`Box<str>`", en: "`Box<str>`" },
      { bn: "`Arc<Mutex<String>>`", en: "`Arc<Mutex<String>>`" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`Cow` (Clone-on-Write) বোরোড ডেটাকে জিরো-অ্যালোকেশনে পাস করে এবং কেবল সত্যিই মিউটেশন লাগলে ওউন্ড `String`-এ কনভার্ট হয়।",
      en: "`Cow<'a, str>` borrows with zero allocations when untouched and allocates an owned `String` only when escaping is needed.",
    },
  },
  {
    id: "fx-rust-006",
    courseSlug: "rust",
    moduleTag: "Trait Objects & Dispatch",
    difficulty: "Practitioner",
    question: {
      bn: "`fn process<T: Handler>(h: &T)` (স্ট্যাটিক ডিসপ্যাচ) বনাম `fn process(h: &dyn Handler)` (ডায়নামিক ডিসপ্যাচ) — প্র্যাকটিক্যাল ইঞ্জিনিয়ারিং ট্রেড-অফ কী?",
      en: "What is the practical trade-off between `fn process<T: Handler>(h: &T)` (static dispatch) and `fn process(h: &dyn Handler)` (dynamic dispatch)?",
    },
    options: [
      { bn: "জেনেরিক `T` প্রতি কনক্রিট টাইপের জন্য Monomorphize হয়ে ইনলাইনিং ও সর্বোচ্চ রানটাইম স্পিড দেয় (কিন্তু বাইনারি সাইজ ও কম্পাইল টাইম বাড়ায়); `&dyn Handler` vtable ইনডাইরেকশন ব্যবহার করে বাইনারি ছোট রাখে এবং হেটেরোজেনাস কালেকশন (`Vec<Box<dyn Handler>>`) সম্ভব করে", en: "Generics monomorphize per concrete type for inlining and peak speed (larger binary/compile time); `&dyn Handler` uses a vtable pointer, shrinking binaries and enabling heterogeneous collections like `Vec<Box<dyn Handler>>`" },
      { bn: "`&dyn Handler` সবসময় স্ট্যাটিক ডিসপ্যাচের চেয়ে দ্রুত", en: "`&dyn Handler` is always faster at runtime" },
      { bn: "জেনেরিক `T` দিয়ে `Vec`-এ ভিন্ন ভিন্ন টাইপ রাখা যায়", en: "Generics allow storing heterogeneous types in one `Vec<T>`" },
      { bn: "যেকোনো ট্রেইটই `dyn Trait` হতে পারে (কোনো শর্ত নেই)", en: "Every Rust trait is automatically dyn-compatible" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "হট লুপে জেনেরিক স্ট্যাটিক ডিসপ্যাচ দারুণ, আর প্লাগইন/রাউটার হ্যান্ডলার বা কম্পাইল টাইম কমাতে `dyn Trait` (dyn-compatible হলে) আদর্শ।",
      en: "Use monomorphized generics in hot loops and `dyn Trait` for plugin/heterogeneous collections or to reduce code bloat.",
    },
  },
  {
    id: "fx-rust-007",
    courseSlug: "rust",
    moduleTag: "Unsafe Rust & Soundness",
    difficulty: "Expert",
    question: {
      bn: "একটি স্ট্রাক্ট বা অ্যারে আন-ইনিশিয়ালাইজড অবস্থায় তৈরি করে পরে ম্যানুয়ালি ফিল্ডগুলো ভরতে `std::mem::zeroed()` বা `mem::uninitialized()`-এর বদলে `MaybeUninit<T>` ব্যবহার করা বাধ্যতামূলক কেন?",
      en: "Why must `std::mem::MaybeUninit<T>` be used instead of `mem::zeroed()` (or deprecated `mem::uninitialized()`) when manually initializing types like `&T`, `Box<T>`, or `NonNull<T>`?",
    },
    options: [
      { bn: "`&T`, `Box<T>`, `bool`-এর মতো টাইপে শূন্য বাইট (null) বা আন-ইনিশিয়ালাইজড বাইট থাকা মাত্রই **Immediate Undefined Behavior** (ইনভ্যালিড ভ্যালু ইনভ্যারিয়েন্ট ভঙ্গ হয়); `MaybeUninit<T>` এই ইনভ্যারিয়েন্ট সাসপেন্ড রাখে যতক্ষণ না `.assume_init()` কল করা হয়", en: "Types like `&T`, `Box<T>`, and `bool` have validity invariants where all-zero/uninit bytes are **immediate UB**; `MaybeUninit<T>` suspends those invariants until fully initialized and `.assume_init()` is called" },
      { bn: "`MaybeUninit<T>` অটোমেটিক সব বাইট ০ করে দেয়", en: "`MaybeUninit<T>` automatically zero-fills memory" },
      { bn: "`MaybeUninit<T>` ব্যবহারে কোনো `unsafe` লাগে না", en: "`MaybeUninit<T>` requires no `unsafe` even for `.assume_init()`" },
      { bn: "`mem::zeroed()` কেবল `i32`-এর জন্য কাজ করে না", en: "`mem::zeroed()` fails on `i32`" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "একটি `bool` যদি `0` বা `1` ছাড়া অন্য বাইট ধারণ করে বা `Box<T>` শূন্য হয়, তবে তা পড়ার আগেই UB। `MaybeUninit<T>` নিরাপদভাবে আন-ইনিট মেমরি রাইট করে শেষে `assume_init()` করতে দেয়।",
      en: "Merely creating a zeroed `&T` or `Box<T>` is instant UB. `MaybeUninit<T>` lets you write valid bytes via `.write()` before asserting validity with `assume_init()`.",
    },
  },
  {
    id: "fx-rust-008",
    courseSlug: "rust",
    moduleTag: "Async Rust & Tokio",
    difficulty: "Practitioner",
    question: {
      bn: "একটি Tokio `async fn` HTTP হ্যান্ডলারের ভেতরে সরাসরি ৩০০ms-এর CPU-বাউন্ড পাসওয়ার্ড হ্যাশিং (`Argon2`) বা ইমেজ রিসাইজ চালালে পুরো সার্ভারের p99 লেটেন্সি স্পাইক করছে কেন, এবং সমাধান কী?",
      en: "Running 300ms CPU-bound `Argon2` hashing directly inside a Tokio `async fn` handler spikes p99 latency across unrelated endpoints. Why, and how do you fix it?",
    },
    options: [
      { bn: "এটি Tokio-র কোঅপারেটিভ ওয়ার্কার থ্রেড ব্লক করে অন্য সব অ্যাসিঙ্ক টাস্ককে স্টার্ভ করে; সমাধান হলো `tokio::task::spawn_blocking` (অথবা ডেডিকেটেড Rayon থ্রেডপুল) ব্যবহার করা", en: "It starves the cooperative Tokio worker thread, stalling other multiplexed tasks; offload CPU-bound work to `tokio::task::spawn_blocking` or a dedicated Rayon pool" },
      { bn: "টাস্কটিকে `tokio::spawn` করলেই CPU ব্লকিং বন্ধ হয়ে যাবে", en: "Wrapping it in `tokio::spawn` prevents blocking the worker pool" },
      { bn: "`async` ফাংশনে CPU কোড চালানো অবৈধ", en: "CPU loops are illegal in async Rust" },
      { bn: "Tokio সিঙ্গেল-থ্রেডেড বলে এটি ঘটে", en: "Tokio only ever runs one thread" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "Tokio ওয়ার্কার থ্রেড সংখ্যা সাধারণত CPU কোর সংখ্যার সমান। প্রতিটি টাস্ক `~10–100µs`-এর মধ্যে `.await` না করলে অন্য শত শত কানেকশন আটকে থাকে। `spawn_blocking` আলাদা ব্লকিং পুলে কাজটি সরায়।",
      en: "Tokio's async workers expect tasks to yield quickly at `.await`. Heavy CPU work belongs on `spawn_blocking` or a dedicated Rayon thread pool.",
    },
  },
  {
    id: "fx-rust-009",
    courseSlug: "rust",
    moduleTag: "Error Handling",
    difficulty: "Apprentice",
    question: {
      bn: "Rust ইকোসিস্টেমে `thiserror` এবং `anyhow` ক্রেট দুটির মধ্যে ইন্ডাস্ট্রি-স্ট্যান্ডার্ড বিভাজন কোনটি?",
      en: "What is the idiomatic division of roles between `thiserror` and `anyhow` in production Rust codebases?",
    },
    options: [
      { bn: "**লাইব্রেরি ক্রেটে** `thiserror` দিয়ে স্ট্রাকচার্ড, ম্যাচযোগ্য `enum` এরর টাইপ তৈরি করা; আর **অ্যাপ্লিকেশন/বাইনারি ক্রেটে** `anyhow::Result` দিয়ে সহজে কনটেক্সটসহ (`.context(...)`) এরর প্রোপাগেট করা", en: "Use `thiserror` in **libraries** for structured, matchable error enums; use `anyhow` in **applications/binaries** for ergonomic context-rich error propagation" },
      { bn: "লাইব্রেরিতে `anyhow` এবং অ্যাপ্লিকেশনে `thiserror`", en: "`anyhow` in libraries and `thiserror` in applications" },
      { bn: "দুটোই `panic!` করার জন্য ব্যবহৃত হয়", en: "Both are wrappers around `panic!`" },
      { bn: "`thiserror` রানটাইমে ডায়নামিক ডিসপ্যাচ বাধ্যতামূলক করে", en: "`thiserror` forces `Box<dyn Error>` everywhere" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "লাইব্রেরির কলকারীকে নির্দিষ্ট এরর ভ্যারিয়েন্ট `match` করে রিট্রাই বা ফলব্যাক করতে হয় (`thiserror`), আর অ্যাপ্লিকেশন লেভেলের CLI/সার্ভার সাধারণত কনটেক্সটসহ লগ করে (`anyhow`)।",
      en: "Library callers need concrete error enums to branch on (`thiserror`), while top-level binaries benefit from `anyhow`'s `.with_context(...)`.",
    },
  },
  {
    id: "fx-rust-010",
    courseSlug: "rust",
    moduleTag: "Ownership & Drop Semantics",
    difficulty: "Practitioner",
    question: {
      bn: "একটি Rust ফাংশনে লোকাল ভ্যারিয়েবল `let a = ...; let b = ...;` এবং একটি স্ট্রাক্ট `struct S { x: A, y: B }` — স্কোপ শেষে এদের `Drop` অর্ডার কী?",
      en: "In Rust, what is the guaranteed `Drop` order for local variables `let a = ...; let b = ...;` vs struct fields `struct S { x: A, y: B }`?",
    },
    options: [
      { bn: "লোকাল ভ্যারিয়েবলগুলো ডিক্লারেশনের **উল্টো অর্ডারে** (`b` তারপর `a`), আর স্ট্রাক্টের ফিল্ডগুলো ডিক্লারেশনের **সঠিক অর্ডারে** (`x` তারপর `y`)", en: "Local variables drop in **reverse declaration order** (`b` then `a`); struct fields drop in **declaration order** (`x` then `y`)" },
      { bn: "দুটোই ডিক্লারেশনের উল্টো অর্ডারে ড্রপ হয়", en: "Both drop in reverse declaration order" },
      { bn: "দুটোই ডিক্লারেশনের সঠিক অর্ডারে ড্রপ হয়", en: "Both drop in declaration order" },
      { bn: "Rust-এ ড্রপ অর্ডার আনডিফাইন্ড", en: "Drop order is unspecified in Rust" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "লোকাল ভ্যারিয়েবল স্ট্যাকের মতো LIFO অর্ডারে ড্রপ হয় (যাতে `b` যদি `a`-কে বোরো করে তবে `b` আগে ড্রপ হয়)। স্ট্রাক্ট ফিল্ডগুলো ডিক্লারেশনের ক্রমে (`x`, তারপর `y`) ড্রপ হয় (RFC 1857)।",
      en: "Locals drop LIFO so later bindings borrowing earlier ones drop first; struct fields drop in source declaration order (guaranteed since RFC 1857).",
    },
  },
  {
    id: "fx-rust-011",
    courseSlug: "rust",
    moduleTag: "Unsafe Rust & Soundness",
    difficulty: "Expert",
    question: {
      bn: "একটি `unsafe` ব্লকে একই মেমরি অ্যাড্রেসে একসাথে দুটি অ্যাক্টিভ `&mut T` রেফারেন্স তৈরি করা হলো (এমনকি কোনো থ্রেড না থাকলেও এবং কোনোটা দিয়ে রাইট না করলেও)। Rust-এ এটি কী ঘটায়?",
      en: "Inside an `unsafe` block, you create two live `&mut T` references pointing to the same memory address on a single thread (even without writing through either). What is the status of this code?",
    },
    options: [
      { bn: "এটি সিঙ্গেল-থ্রেডেড বলে সম্পূর্ণ নিরাপদ", en: "Safe because it is single-threaded" },
      { bn: "এটি **তাৎক্ষণিক Undefined Behavior (UB)** — Rust কম্পাইলার `&mut T`-এর জন্য LLVM `noalias` এমিট করে, ফলে অ্যালিয়াসিং ভঙ্গ করলে অপ্টিমাইজার ভুল মেশিন কোড তৈরি করতে পারে (সমাধান: raw pointer `*mut T` ব্যবহার)", en: "It is **immediate Undefined Behavior** — Rust emits LLVM `noalias` for `&mut T`, so aliasing `&mut` lets the optimizer miscompile code; use raw pointers `*mut T` instead" },
      { bn: "এটি কেবল প্যানিক করে", en: "It triggers a clean runtime panic" },
      { bn: "শুধুমাত্র উভয় পয়েন্টার দিয়ে রাইট করলেই UB হয়", en: "UB only happens if both references write" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "Rust-এর অ্যালিয়াসিং মডেল (Stacked Borrows / Tree Borrows) অনুযায়ী `&mut T` সর্বদা ইউনিক হতেই হবে। মাল্টিপল মিউটেবল অ্যালিয়াসিং লাগলে raw pointers (`*mut T`) বা `UnsafeCell<T>` ব্যবহার করো।",
      en: "`&mut T` carries a strict uniqueness invariant (`noalias`). Whenever mutable aliasing is needed in `unsafe`, stay in raw pointers `*mut T` / `UnsafeCell<T>`.",
    },
  },
  {
    id: "fx-rust-012",
    courseSlug: "rust",
    moduleTag: "Concurrency & Locking",
    difficulty: "Practitioner",
    question: {
      bn: "একই থ্রেড একটি `std::sync::RwLock`-এর রিড গার্ড (`let r1 = lock.read().unwrap();`) ধরে থাকা অবস্থায় আরেকটি রিড গার্ড (`let r2 = lock.read().unwrap();`) নেওয়ার চেষ্টা করল। Linux `pthread_rwlock`-এ এটি কেন **ডেডলক** হতে পারে?",
      en: "Why can acquiring a second `std::sync::RwLock::read()` on the SAME thread while already holding a read guard cause a **deadlock**?",
    },
    options: [
      { bn: "মাঝখানে যদি অন্য কোনো থ্রেড `write()` লকের জন্য অপেক্ষায় থাকে, তবে writer-preferring `RwLock` নতুন রিডার (`r2`)-কে ব্লক করে রাখবে — আর রাইটার অপেক্ষা করবে `r1` ছাড়ার জন্য: ক্লাসিক ডেডলক!", en: "If another thread queues for `write()` in between, a writer-preferring `RwLock` blocks the second read (`r2`) behind the writer while the writer waits for `r1` — classic deadlock!" },
      { bn: "`RwLock` একসাথে ১টির বেশি রিডার অ্যালাউ করে না", en: "`RwLock` only allows one reader total" },
      { bn: "এটি কখনো ডেডলক হয় না, `RwLock` সবসময় রিকার্সিভ", en: "`RwLock` is always safely re-entrant" },
      { bn: "কম্পাইলার একই স্কোপে দুটি `.read()` ব্লক করে", en: "The borrow checker forbids two `.read()` calls" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`std::sync::RwLock` ডকুমেন্টেশনেই সতর্ক করা আছে: রিকার্সিভ রিড লক নেওয়া ডেডলকের কারণ হতে পারে। প্রয়োজন হলে `r1` ড্রপ করে বা ক্লোন করে তারপর আবার লক নাও।",
      en: "Recursive `RwLock::read()` deadlocks under writer-preferring implementations when a writer arrives between the two calls.",
    },
  },
  {
    id: "fx-rust-013",
    courseSlug: "rust",
    moduleTag: "Memory & Collections",
    difficulty: "Apprentice",
    question: {
      bn: "একটি ফাংশনে আগে থেকেই জানা আছে `Vec<u8>`-এ ঠিক ১০,০০০ বাইট পুশ করা হবে। `Vec::with_capacity(10_000)` বনাম `vec![0u8; 10_000]`-এর পার্থক্য কী?",
      en: "When you know a `Vec<u8>` will receive 10,000 pushed bytes, what is the difference between `Vec::with_capacity(10_000)` and `vec![0u8; 10_000]`?",
    },
    options: [
      { bn: "`with_capacity(10_000)` কেবল মেমরি রিজার্ভ করে (`len == 0, cap == 10_000`, কোনো জিরো-ফিল নেই) এবং `push` করলে ১ম ইনডেক্স থেকেই বসে; আর `vec![0u8; 10_000]` ১০,০০০টি `0` ইনিশিয়ালাইজ করে (`len == 10_000`), ফলে `push` করলে তা ১০,০০১তম ইনডেক্সে যাবে এবং রিঅ্যালোকেট হবে!", en: "`with_capacity(10_000)` reserves backing memory with `len == 0` (no zeroing) for `push`; `vec![0u8; 10_000]` initializes 10,000 zeros (`len == 10_000`), so `push` appends at index 10,000 and reallocates!" },
      { bn: "দুটিই হুবহু এক কাজ করে", en: "Both behave identically" },
      { bn: "`with_capacity` স্ট্যাকে অ্যালোকেট করে", en: "`with_capacity` allocates on the stack" },
      { bn: "`vec![0u8; 10_000]`-এ `len == 0` থাকে", en: "`vec![0u8; 10_000]` starts with `len == 0`" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`push` লুপের জন্য `Vec::with_capacity(n)` এবং সরাসরি স্লাইস `read(&mut buf)`-এ লেখার জন্য `vec![0u8; n]` ব্যবহার করা হয়।",
      en: "Use `Vec::with_capacity(n)` when pushing items, and `vec![0u8; n]` when you need an initialized `&mut [u8]` buffer to pass to `io::Read::read`.",
    },
  },
  {
    id: "fx-rust-014",
    courseSlug: "rust",
    moduleTag: "Type System & Generics",
    difficulty: "Expert",
    question: {
      bn: "একটি জেনেরিক স্ট্রাক্ট `struct TypedId<T> { raw: u64, _marker: PhantomData<fn() -> T> }` ডিজাইনে `PhantomData<T>`-এর বদলে `PhantomData<fn() -> T>` ব্যবহার করার সূক্ষ্ম কারণ কী?",
      en: "In a strongly-typed ID wrapper `struct TypedId<T> { raw: u64, _marker: PhantomData<fn() -> T> }`, why is `PhantomData<fn() -> T>` often preferred over `PhantomData<T>`?",
    },
    options: [
      { bn: "`PhantomData<T>` বোঝায় স্ট্রাক্টটি `T`-এর মালিক (ফলে `T: !Send` হলে `TypedId<T>`-ও `!Send` হয় এবং drop-check প্রভাবিত হয়); কিন্তু `PhantomData<fn() -> T>` কোনো মালিকানা দাবি না করেই কোভ্যারিয়েন্স বজায় রাখে এবং `TypedId<T>`-কে সবসময় `Send + Sync` রাখে", en: "`PhantomData<T>` acts as if the struct owns a `T` (inheriting `!Send`/`!Sync` and dropck), whereas `PhantomData<fn() -> T>` keeps `TypedId<T>` unconditionally `Send + Sync` while remaining covariant in `T`" },
      { bn: "`PhantomData<fn() -> T>` ৮ বাইট ফাংশন পয়েন্টার স্টোর করে", en: "`PhantomData<fn() -> T>` stores an 8-byte function pointer" },
      { bn: "`PhantomData<T>` কম্পাইল হয় না", en: "`PhantomData<T>` does not compile" },
      { bn: "এটি রানটাইমে `T`-এর নাম স্ট্রিং হিসেবে রাখে", en: "It embeds the runtime type name of `T`" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`PhantomData` জিরো-সাইজড (0 bytes)। `fn() -> T` মার্কার দিলে শুধু `u64` ধারণ করা `TypedId<NotSendType>` অযথা `!Send` হয়ে যায় না।",
      en: "`PhantomData` is always zero-sized. Using `fn() -> T` prevents a plain `u64` ID from needlessly losing `Send + Sync` when `T` is `!Send`.",
    },
  },
  {
    id: "fx-rust-015",
    courseSlug: "rust",
    moduleTag: "Memory & Smart Pointers",
    difficulty: "Apprentice",
    question: {
      bn: "একটি ট্রি বা গ্রাফ ডেটা স্ট্রাক্টে দুটি নোড পরস্পরের দিকে `Rc<RefCell<Node>>` পয়েন্টার ধরে রাখলে মেমরি লিক হয় কেন, এবং Rust-এ স্ট্যান্ডার্ড সমাধান কী?",
      en: "Why do two nodes holding `Rc<RefCell<Node>>` references to each other leak memory in Rust, and what is the idiomatic fix?",
    },
    options: [
      { bn: "রেফারেন্স সাইকেলের কারণে উভয়ের strong count কখনোই ০ হয় না; সমাধান হলো ব্যাক-রেফারেন্সের (যেমন `parent` পয়েন্টার) জন্য `Weak<RefCell<Node>>` ব্যবহার করা (অথবা ইন্ডেক্স-ভিত্তিক Arena)", en: "A reference cycle keeps strong counts `>= 1` forever so `Drop` never runs; break the cycle with `Weak<RefCell<Node>>` for parent/back pointers (or use an index-based arena)" },
      { bn: "Rust-এ মেমরি লিক হওয়া অসম্ভব", en: "Memory leaks are impossible in safe Rust" },
      { bn: "`Arc` ব্যবহার করলেই রেফারেন্স সাইকেল অটোমেটিক ডিলিট হয়", en: "Switching to `Arc` automatically breaks reference cycles" },
      { bn: "`Box<Node>` দিয়ে সাইকেল বানালে লিক হয় না", en: "`Box<Node>` resolves cycles automatically" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "সেফ Rust মেমরি সেফটি (no UAF/data race) গ্যারান্টি দেয়, কিন্তু রেফারেন্স সাইকেলের লিক গ্যারান্টি দেয় না। চাইল্ড->প্যারেন্ট এজে `Weak<T>` (বা স্লটম্যাপ/এরিনা ইনডেক্স) সাইকেল ভাঙে।",
      en: "Safe Rust prevents use-after-free, not reference-cycle leaks. Use `Weak<T>` for non-owning back edges or an index-based arena/slotmap.",
    },
  },

  // =========================================================================
  // SYSTEM DESIGN (15 scenario-based distributed systems questions -> total 334+)
  // =========================================================================
  {
    id: "fx-sys-001",
    courseSlug: "system-design",
    moduleTag: "Caching & Resilience",
    difficulty: "Practitioner",
    question: {
      bn: "একটি ই-কমার্স হোমপেজের অত্যন্ত পপুলার Redis কী-এর TTL শেষ হওয়া মাত্রই ৫,০০০ কনকারেন্ট রিকোয়েস্ট একসাথে ক্যাশ মিস করে সরাসরি PostgreSQL-এ হিট করে ডাটাবেস ডাউন করে দিচ্ছে (Cache Stampede)। সেরা প্রতিরক্ষা কী?",
      en: "When a hot homepage key expires in Redis, 5,000 concurrent requests miss simultaneously and crush PostgreSQL (Cache Stampede / Thundering Herd). What is the best defense?",
    },
    options: [
      { bn: "Request Coalescing (`singleflight` / ডিস্ট্রিবিউটেড লক যাতে মাত্র ১টি রিকোয়েস্ট DB থেকে ফেচ করে) + TTL Jitter + Probabilistic Early Expiration (বা ব্যাকগ্রাউন্ড রিফ্রেশ)", en: "Request coalescing (`singleflight` / mutex so only one caller recomputes) + TTL jitter + probabilistic early refresh (or stale-while-revalidate)" },
      { bn: "Redis-এর TTL কমিয়ে ১ সেকেন্ড করা", en: "Lower the Redis TTL to 1 second" },
      { bn: "সব রিকোয়েস্টে `SELECT *` চালানো", en: "Bypass Redis entirely" },
      { bn: "ডাটাবেসে কানেকশন পুল সাইজ ১০,০০০ করা", en: "Raise the DB connection pool to 10,000" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "কানেকশন পুল ১০,০০০ করলে DB আরও দ্রুত মারা যাবে। Singleflight + Stale-While-Revalidate + TTL Jitter একসাথে হট-কী এক্সপায়ারিতেও DB লোড O(1) রাখে।",
      en: "Coalescing concurrent misses (`singleflight`) and refreshing hot keys before expiry keeps DB load O(1) regardless of traffic spikes.",
    },
  },
  {
    id: "fx-sys-002",
    courseSlug: "system-design",
    moduleTag: "Distributed Transactions & Messaging",
    difficulty: "Practitioner",
    question: {
      bn: "একটি Order সার্ভিস প্রথমে PostgreSQL-এ অর্ডার সেভ করে এবং তারপর Kafka-তে `OrderCreated` ইভেন্ট পাবলিশ করে। DB কমিট হওয়ার পর Kafka পাবলিশের আগে সার্ভিস ক্র্যাশ করলে অর্ডার আছে কিন্তু ইভেন্ট নেই (Dual-Write Problem)। ইন্ডাস্ট্রি-স্ট্যান্ডার্ড সমাধান কোনটি?",
      en: "An Order service writes to PostgreSQL and then publishes `OrderCreated` to Kafka. If it crashes between the two, data diverges (Dual-Write Problem). What is the standard reliable pattern?",
    },
    options: [
      { bn: "**Transactional Outbox Pattern**: একই DB ট্রানজ্যাকশনে `orders` ও `outbox_events` টেবিলে ইনসার্ট করে, তারপর Debezium CDC (বা পোলিং রিলে) দিয়ে অ্যাড-লিস্ট-ওয়ান্স Kafka-তে পাবলিশ করা", en: "**Transactional Outbox Pattern**: insert into `orders` and `outbox_events` in the same ACID DB transaction, then relay to Kafka via CDC (e.g., Debezium) or a poller" },
      { bn: "আগে Kafka-তে পাবলিশ করে পরে DB-তে লেখা", en: "Publish to Kafka first, then write to Postgres" },
      { bn: "`try/catch`-এ ৩ বার রিট্রাই করা", en: "Wrap Kafka publish in a 3-retry `try/catch`" },
      { bn: "Kafka অ্যাকনলেজমেন্ট (`acks=0`) বন্ধ করা", en: "Set Kafka `acks=0`" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "রাইট-অর্ডার বদলালেও ক্র্যাশ উইন্ডো থেকে যায়। Outbox প্যাটার্ন লোকাল ACID ট্রানজ্যাকশন ব্যবহার করে গ্যারান্টি দেয়: অর্ডার কমিট হলে ইভেন্ট অবশ্যই আউটবক্সে থাকবে (এবং কনজিউমার আইডেমপোটেন্ট হবে)।",
      en: "Writing domain state and the outbox event in one local DB transaction eliminates the dual-write crash window; CDC relays it at-least-once to idempotent consumers.",
    },
  },
  {
    id: "fx-sys-003",
    courseSlug: "system-design",
    moduleTag: "Partitioning & Consistent Hashing",
    difficulty: "Practitioner",
    question: {
      bn: "একটি ডিস্ট্রিবিউটেড ক্যাশ ক্লাস্টারে Consistent Hashing রিংয়ে মাত্র ৫টি ফিজিক্যাল নোড আছে, কিন্তু লোড অসমভাবে বণ্টিত হচ্ছে (এক নোডে ৪০% ট্রাফিক, আরেকটিতে ৫%)। এই স্কিউ কমানোর স্ট্যান্ডার্ড উপায় কী?",
      en: "A 5-node Consistent Hashing ring suffers severe load skew (one node gets 40% of keys, another gets 5%). What is the standard technique to smooth key distribution?",
    },
    options: [
      { bn: "**Virtual Nodes (vnodes)**: প্রতিটি ফিজিক্যাল সার্ভারকে রিংয়ের বহু অবস্থানে (যেমন ১০০–২০০টি ভার্চুয়াল পয়েন্টে) ম্যাপ করা", en: "**Virtual Nodes (vnodes)**: map each physical server to many positions (e.g., 100–200 tokens) around the hash ring" },
      { bn: "`hash(key) % N` মডুলো হ্যাশিংয়ে ফিরে যাওয়া", en: "Revert to `hash(key) % N` modulo hashing" },
      { bn: "সব কী-কে একই সার্ভারে পাঠানো", en: "Route all keys to one coordinator node" },
      { bn: "হ্যাশ ফাংশনের বদলে অ্যালফাবেটিক্যাল রেঞ্জ ব্যবহার করা", en: "Use alphabetical range partitioning" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "ভার্চুয়াল নোড শুধু লোড সুষমই করে না, কোনো নোড ডাউন হলে তার লোড একটি মাত্র প্রতিবেশী নোডের বদলে পুরো ক্লাস্টারের বাকি সব নোডে সমানভাবে ছড়িয়ে দেয়।",
      en: "Virtual nodes reduce standard deviation of partition sizes AND spread a failed node's traffic evenly across all surviving nodes instead of overloading one neighbor.",
    },
  },
  {
    id: "fx-sys-004",
    courseSlug: "system-design",
    moduleTag: "Consensus & Replication",
    difficulty: "Practitioner",
    question: {
      bn: "৫-নোডের একটি Raft (যেমন etcd / CockroachDB) ক্লাস্টারে নেটওয়ার্ক পার্টিশন হয়ে নোডগুলো ২টি বনাম ৩টি গ্রুপে ভাগ হয়ে গেল। স্প্লিট-ব্রেইন (দুটি লিডার) কীভাবে প্রতিরোধ হয়?",
      en: "A 5-node Raft cluster splits into a 2-node partition and a 3-node partition. How does Raft prevent split-brain writes?",
    },
    options: [
      { bn: "লিডার ইলেকশন ও লগ কমিট উভয়ের জন্যই স্ট্রিক্ট মেজরিটি কোরাম (`⌊N/2⌋ + 1 = 3` নোড) লাগে; তাই ২-নোডের মাইনরিটি পার্টিশন কখনোই নতুন লিডার বানাতে বা রাইট কমিট করতে পারে না", en: "Both leader election and log commitment require a strict majority quorum (`⌊N/2⌋ + 1 = 3`); the 2-node minority cannot elect a leader or commit writes" },
      { bn: "দুটি পার্টিশনই রাইট নেয় এবং পরে মার্স করে", en: "Both partitions accept writes and merge later" },
      { bn: "ছোট পার্টিশনটি অটোমেটিক শাটডাউন হয়ে যায়", en: "The minority partition shuts down its OS" },
      { bn: "Raft-এ কেবল ৪ বা ৬ জোড় সংখ্যক নোড ব্যবহার করা হয়", en: "Raft requires an even number of nodes" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "যেকোনো দুটি মেজরিটি কোরাম অন্তত ১টি নোডে ওভারল্যাপ করতে বাধ্য। তাই একই টার্মে দুজন লিডার নির্বাচিত হওয়া গাণিতিকভাবে অসম্ভব।",
      en: "Any two majority quorums overlap in at least one node, making dual leaders in the same term mathematically impossible.",
    },
  },
  {
    id: "fx-sys-005",
    courseSlug: "system-design",
    moduleTag: "API & Payment Reliability",
    difficulty: "Apprentice",
    question: {
      bn: "একজন ইউজার মোবাইল নেটওয়ার্কে 'Pay 1500 BDT' চাপার পর সার্ভার পেমেন্ট কেটে নিল, কিন্তু রেসপন্স ফেরার আগেই নেটওয়ার্ক টাইমআউট হলো। অ্যাপ রিট্রাই করলে যেন ইউজারের টাকা **দুবার না কাটে**, কোন মেকানিজমটি বাধ্যতামূলক?",
      en: "A mobile client times out after the server charges a payment and automatically retries the POST request. What mechanism guarantees the user is NEVER double-charged?",
    },
    options: [
      { bn: "ক্লায়েন্ট-জেনারেটেড **Idempotency-Key** হেডার (UUID) + সার্ভারে ইউনিক কনস্ট্রেইন্টসহ সেই কী ও প্রথম রেসপন্স পারসিস্ট করা, যাতে রিট্রাই এলে নতুন চার্জ না করে আগের রেসপন্সই রিটার্ন হয়", en: "A client-generated **Idempotency-Key** (UUID) stored with a DB unique constraint alongside the result so retries return the original outcome without recharging" },
      { bn: "POST-এর বদলে GET রিকোয়েস্ট ব্যবহার করা", en: "Use HTTP GET instead of POST" },
      { bn: "ক্লায়েন্টে বাটন ৫ সেকেন্ড ডিজেবল রাখা", en: "Disable the submit button for 5 seconds on the client" },
      { bn: "HTTPS চালু রাখা", en: "Enable HTTPS/TLS" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "নেটওয়ার্ক লেয়ারে অ্যাট-লিস্ট-ওয়ান্স ডেলিভারি বাস্তবতা। সার্ভার-সাইড Idempotency Key (Stripe/Adyen স্ট্যান্ডার্ড) অ্যাটমিক DB ট্রানজ্যাকশনসহ ডুপ্লিকেট চার্জ ১০০% বন্ধ করে।",
      en: "Client UI locks cannot stop network-layer retries. Server-side idempotency keys backed by a unique DB constraint make retries safe.",
    },
  },
  {
    id: "fx-sys-006",
    courseSlug: "system-design",
    moduleTag: "Performance & Tail Latency",
    difficulty: "Expert",
    question: {
      bn: "একটি ফ্রন্টএন্ড রিকোয়েস্ট প্যারালালে ১০০টি ব্যাকএন্ড শার্ডে ফ্যান-আউট করে। প্রতিটি শার্ডের p99 লেটেন্সি ১০০ms হলে, পুরো ফ্যান-আউট রিকোয়েস্টের কত শতাংশ `> 100ms` সময় নেবে (স্বাধীন ধরলে)?",
      en: "A request fans out in parallel to 100 independent backend shards, each with a 1% chance (p99) of taking `> 100ms`. Roughly what percentage of top-level requests will take `> 100ms`?",
    },
    options: [
      { bn: "মাত্র ১%", en: "Still 1%" },
      { bn: "প্রায় **৬৩%** (`1 - 0.99^100 ≈ 0.634`) — এটাই Tail Latency Amplification, যার সমাধানে Hedged Requests ব্যবহৃত হয়", en: "Roughly **63%** (`1 - 0.99^100 ≈ 0.634`) — Tail Latency Amplification, commonly mitigated by Hedged Requests" },
      { bn: "১০%", en: "10%" },
      { bn: "১০০%", en: "100%" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "Jeff Dean-এর বিখ্যাত 'The Tail at Scale' পেপারের মূল পাঠ: ফ্যান-আউটে একটি ধীর শার্ড পুরো রেসপন্স আটকে দেয়। `p95` সময় পেরোলে ব্যাকআপ রেপ্লিকায় দ্বিতীয় Hedged Request পাঠালে মাত্র ~৫% বাড়তি লোডে টেইল লেটেন্সি নাটকীয়ভাবে কমে।",
      en: "From Jeff Dean's 'The Tail at Scale': `1 - 0.99^100 = 63.4%`. Sending a hedged duplicate request after p95 cuts tail latency dramatically for ~5% extra load.",
    },
  },
  {
    id: "fx-sys-007",
    courseSlug: "system-design",
    moduleTag: "Storage Internals",
    difficulty: "Practitioner",
    question: {
      bn: "রাইট-হেভি টাইম-সিরিজ বা লগ ইনজেশন সিস্টেমে (যেমন RocksDB, Cassandra, ScyllaDB) B-Tree-র বদলে **LSM-Tree (Log-Structured Merge-Tree)** বেশি রাইট থ্রুপুট দেয় কেন, এবং এর প্রধান ট্রেড-অফ কী?",
      en: "Why do write-heavy engines (RocksDB, Cassandra) achieve higher write throughput with **LSM-Trees** than B-Trees, and what is the primary trade-off?",
    },
    options: [
      { bn: "র‍্যান্ডম ডিস্ক রাইটকে সিকোয়েনশিয়াল WAL + ইন-মেমরি MemTable + ইমিউটেবল SSTable ফ্লাশে রূপান্তর করে; ট্রেড-অফ হলো **ব্যাকগ্রাউন্ড Compaction-এর Write Amplification** এবং একাধিক SSTable চেক করায় রিড অ্যামপ্লিফিকেশন (যা Bloom Filter দিয়ে কমানো হয়)", en: "LSM-Trees turn random writes into sequential WAL + MemTable + immutable SSTable flushes; trade-offs are **background compaction write amplification** and multi-level read amplification (mitigated with Bloom filters)" },
      { bn: "LSM-Tree কোনো ডিস্ক ব্যবহার করে না", en: "LSM-Trees never touch disk" },
      { bn: "LSM-Tree-তে রেঞ্জ কুয়েরি করা যায় না", en: "LSM-Trees cannot support range queries" },
      { bn: "B-Tree সর্টেড ডেটা রাখতে পারে না", en: "B-Trees cannot maintain sorted order" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "B-Tree ইন-প্লেস ৪KB/৮KB পেজ মডিফাই করে (র‍্যান্ডম I/O), আর LSM-Tree অ্যাপেন্ড-অনলি সিকোয়েনশিয়াল I/O করে — তবে ব্যাকগ্রাউন্ড কম্প্যাকশন I/O স্পাইক সামলানো জরুরি।",
      en: "LSM-Trees trade in-place B-Tree random writes for sequential appends, paying compaction overhead and Bloom-filter-assisted reads.",
    },
  },
  {
    id: "fx-sys-008",
    courseSlug: "system-design",
    moduleTag: "Replication & Consistency",
    difficulty: "Practitioner",
    question: {
      bn: "একটি অ্যাপে ইউজার নিজের প্রোফাইল আপডেট (প্রাইমারি DB-তে রাইট) করেই পেজ রিফ্রেশ করল, কিন্তু অ্যাসিঙ্ক রিড-রেপ্লিকা থেকে পুরনো নাম দেখাল (Replication Lag)। **Read-Your-Own-Writes** কনসিস্টেন্সি নিশ্চিত করার প্র্যাকটিক্যাল উপায় কী?",
      en: "A user updates their profile on the primary DB, immediately refreshes, and sees stale data from an async read replica. How do you guarantee **Read-Your-Own-Writes** consistency?",
    },
    options: [
      { bn: "রাইটের পর নির্দিষ্ট উইন্ডোতে ওই ইউজারের রিড প্রাইমারিতে রাউট করা, অথবা রাইটের LSN/টাইমস্ট্যাম্প টোকেন রেখে কেবল সেই LSN পর্যন্ত সিঙ্ক হওয়া রেপ্লিকা থেকে রিড করা", en: "Route that user's reads to the primary for a short window after a write, OR pass the write's LSN/version token and only read from replicas caught up to at least that LSN" },
      { bn: "সব রিড রেপ্লিকা মুছে ফেলা", en: "Delete all read replicas" },
      { bn: "ব্রাউজার ক্যাশ বন্ধ করা", en: "Disable browser caching" },
      { bn: "রিড করার আগে `sleep(5)` করা", en: "Add `sleep(5)` before reading" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "LSN/GTID-ভিত্তিক সেশন টোকেন (যেমন PostgreSQL `pg_last_wal_replay_lsn()`) স্কেলযোগ্যভাবে কেবল প্রয়োজনীয় রিডগুলোকেই আপ-টু-ডেট রেপ্লিকা বা প্রাইমারিতে পাঠায়।",
      en: "Tracking the write's WAL LSN / commit timestamp lets you serve reads from any replica that has replayed past that LSN, falling back to primary only when needed.",
    },
  },
  {
    id: "fx-sys-009",
    courseSlug: "system-design",
    moduleTag: "Streaming & Kafka",
    difficulty: "Apprentice",
    question: {
      bn: "একটি Kafka টপিকে **৬টি পার্টিশন** আছে এবং একই Consumer Group-এ তুমি **১০টি কনজিউমার ইনস্ট্যান্স** চালু করলে। কী ঘটবে?",
      en: "A Kafka topic has **6 partitions**, and you scale a single Consumer Group up to **10 consumer instances**. What happens?",
    },
    options: [
      { bn: "১০টি কনজিউমার প্রতিটি পার্টিশন ভাগাভাগি করে প্যারালালে পড়বে", en: "All 10 consumers share the 6 partitions in parallel" },
      { bn: "সর্বোচ্চ ৬টি কনজিউমার একটি করে পার্টিশন পাবে, আর বাকি **৪টি কনজিউমার সম্পূর্ণ অলস (idle)** বসে থাকবে — কারণ একই গ্রুপে একটি পার্টিশন একসাথে কেবল ১টি কনজিউমারই পড়তে পারে", en: "Only 6 consumers get assigned a partition; the extra **4 consumers sit completely idle**, because a partition is assigned to at most one consumer per group" },
      { bn: "Kafka অটোমেটিক পার্টিশন বাড়িয়ে ১০টি করে দেবে", en: "Kafka automatically splits partitions to 10" },
      { bn: "একই মেসেজ দুবার প্রসেস হবে", en: "Messages are delivered twice" },
    ],
    correctIndex: 1,
    explanation: {
      bn: "পার্টিশনের ভেতরে স্ট্রিক্ট অর্ডারিং বজায় রাখতে Kafka প্রতি পার্টিশনে গ্রুপ-প্রতি সর্বোচ্চ ১টি কনজিউমার অ্যাসাইন করে। তাই কনজিউমার প্যারালালিজমের ঊর্ধ্বসীমা হলো পার্টিশন সংখ্যা।",
      en: "Per-partition ordering limits max active consumers in a group to the partition count. To scale beyond 6, increase partition count (or decouple work to an internal worker pool).",
    },
  },
  {
    id: "fx-sys-010",
    courseSlug: "system-design",
    moduleTag: "Sharding & Hot Keys",
    difficulty: "Practitioner",
    question: {
      bn: "একটি সোশ্যাল মিডিয়া প্ল্যাটফর্মে `celebrity_id` দিয়ে পোস্ট/লাইক কাউন্টার শার্ড করা হয়েছে। একজন সেলিব্রিটি পোস্ট দেওয়া মাত্রই ১টি নির্দিষ্ট শার্ডে ১০০ গুণ ট্রাফিক এসে ক্র্যাশ করছে (Hot Partition)। সমাধান কী?",
      en: "Sharding like-counters by `post_id` causes a single shard to melt down whenever a celebrity posts (Hot Partition / Hot Key). How do you mitigate this?",
    },
    options: [
      { bn: "**Key Salting / Write Sharding**: হট কী-এর সাথে র‍্যান্ডম সাফিক্স (`post_id#0` থেকে `post_id#99`) যোগ করে রাইট ১০০টি শার্ডে ছড়িয়ে দেওয়া, এবং রিডের সময় (বা ব্যাকগ্রাউন্ড অ্যাগ্রিগেটরে) যোগফল মেলানো", en: "**Key Salting / Write Sharding**: append a random suffix (`post_id#0..99`) to spread writes across 100 shards, aggregating counts on read or via async rollup" },
      { bn: "শার্ডিং বাদ দিয়ে একটিই বড় DB ব্যবহার করা", en: "Remove sharding and use one DB" },
      { bn: "সব ইউজারের জন্যই হ্যাশ ফাংশন বদলে দেওয়া", en: "Change the hash function for all users" },
      { bn: "রিড রেপ্লিকা বাড়ালে রাইট হট-স্পট চলে যাবে", en: "Adding read replicas eliminates the write hot-spot" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "Key Salting রাইট স্ক্যাটার করে হট-পার্টিশন ঠান্ডা করে, আর কেবল চিহ্নিত হট কী-তেই সল্টিং চালু রাখলে সাধারণ পোস্টগুলোর রিড ওভারহেড বাড়ে না।",
      en: "Salting only flagged hot keys distributes write contention across shards without penalizing reads for normal keys.",
    },
  },
  {
    id: "fx-sys-011",
    courseSlug: "system-design",
    moduleTag: "Resilience & Overload Control",
    difficulty: "Practitioner",
    question: {
      bn: "একটি মাইক্রোসার্ভিসে হঠাৎ ট্রাফিক ৫ গুণ বেড়ে কিউ জমে গেছে এবং প্রতিটি রিকোয়েস্টের টাইমআউট ২ সেকেন্ড। FIFO কিউতে সব রিকোয়েস্ট ২.৫ সেকেন্ড অপেক্ষা করে টাইমআউট হয়ে যাচ্ছে (Goodput = 0%)। ওভারলোডেড সিস্টেমকে বাঁচানোর সেরা কৌশল কী?",
      en: "Under a 5x traffic spike, a FIFO queue builds a 2.5s backlog while client timeouts are 2s, dropping goodput to 0% (every request times out after wasting work). What overload pattern restores goodput?",
    },
    options: [
      { bn: "**Load Shedding + LIFO Queue (অথবা CoDel / Adaptive Concurrency Limit)**: ক্যাপাসিটির বাইরের রিকোয়েস্ট দ্রুত `503` রিজেক্ট করা এবং সবচেয়ে ফ্রেশ রিকোয়েস্ট আগে সার্ভ করা যাতে অন্তত সিস্টেমের পূর্ণ ক্যাপাসিটি সফল হয়", en: "**Load Shedding + LIFO / CoDel**: fast-reject excess requests with `503` and serve freshest requests first (or drop expired deadlines) so the service maintains 100% goodput at capacity" },
      { bn: "কিউ-এর সাইজ আনলিমিটেড করে দেওয়া", en: "Make the queue unbounded" },
      { bn: "ক্লায়েন্টকে আরও দ্রুত রিট্রাই করতে বলা", en: "Increase client retry aggressiveness" },
      { bn: "সব রিকোয়েস্টের টাইমআউট ১০ মিনিট করা", en: "Raise timeouts to 10 minutes" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "আনবাউন্ডেড FIFO কিউ ওভারলোডে 'death spiral' তৈরি করে। Deadline propagation + CoDel/LIFO + fast-fail load shedding সিস্টেমকে স্থিতিশীল ও উচ্চ গুডপুটে রাখে।",
      en: "Unbounded FIFO queues cause queue-induced death spirals. Bounded queues, deadline checks, and fast-fail load shedding preserve healthy goodput.",
    },
  },
  {
    id: "fx-sys-012",
    courseSlug: "system-design",
    moduleTag: "Resilience & Microservices",
    difficulty: "Apprentice",
    question: {
      bn: "Circuit Breaker প্যাটার্নে **Half-Open** স্টেটের সুনির্দিষ্ট কাজ কী?",
      en: "In the Circuit Breaker pattern, what is the exact purpose of the **Half-Open** state?",
    },
    options: [
      { bn: "কুলডাউন সময় শেষে ডাউনস্ট্রিম সার্ভিস সুস্থ হয়েছে কিনা তা যাচাই করতে সীমিত সংখ্যক প্রোব রিকোয়েস্ট (probe requests) পাঠাতে দেওয়া — সফল হলে `Closed`, ব্যর্থ হলে আবার `Open`", en: "After the cooldown window, allow a small number of probe requests through to test if the downstream recovered — closing on success or tripping back to `Open` on failure" },
      { bn: "সব ট্রাফিকের ৫০% ডাউনস্ট্রিমে পাঠানো", en: "Forward exactly 50% of all traffic" },
      { bn: "ক্যাশ থেকে পুরনো ডেটা দেওয়া", en: "Serve stale cached responses permanently" },
      { bn: "ডাউনস্ট্রিম সার্ভার রিস্টার্ট করা", en: "Automatically reboot the downstream server" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "`Open` থেকে সরাসরি `Closed` করলে রিকভারিং সার্ভিস সাথে সাথেই আবার ১০০% ট্রাফিকে ডুবে যেত। `Half-Open` নিরাপদে রিকভারি প্রোব করে।",
      en: "`Half-Open` prevents slamming a freshly recovering dependency with 100% traffic at once by probing with a few test requests first.",
    },
  },
  {
    id: "fx-sys-013",
    courseSlug: "system-design",
    moduleTag: "Rate Limiting",
    difficulty: "Practitioner",
    question: {
      bn: "একটি API রেট লিমিটার প্রতি মিনিটে ১০০ রিকোয়েস্ট অ্যালাউ করে। **Fixed Window Counter** অ্যালগরিদমের প্রধান দুর্বলতা কী?",
      en: "An API enforces 100 requests/minute. What is the classic boundary flaw of the **Fixed Window Counter** algorithm?",
    },
    options: [
      { bn: "মিনিটের শেষ সেকেন্ডে (`00:59`) ১০০টি এবং পরের মিনিটের প্রথম সেকেন্ডে (`01:00`) আরও ১০০টি রিকোয়েস্ট পাঠিয়ে ২ সেকেন্ডে **২০০টি (দ্বিগুণ)** রিকোয়েস্ট বার্স্ট করা সম্ভব — যা Sliding Window Counter বা GCRA/Token Bucket দিয়ে সমাধান হয়", en: "A client can send 100 requests at `00:59` and 100 at `01:00`, achieving **2x (200 reqs)** across a 2-second boundary — mitigated by Sliding Window or Token Bucket/GCRA" },
      { bn: "এটি Redis-এ ইমপ্লিমেন্ট করা যায় না", en: "It cannot be implemented in Redis" },
      { bn: "এটির মেমরি কমপ্লেক্সিটি O(N) প্রতি রিকোয়েস্টে", en: "It requires O(N) memory per request" },
      { bn: "এটি কোনো রিকোয়েস্টই ব্লক করে না", en: "It never blocks traffic" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "Fixed Window বাউন্ডারি বার্স্ট সমস্যায় পড়ে। Sliding Window Counter দুটি উইন্ডোর ওয়েটেড অ্যাভারেজ নিয়ে O(1) মেমরিতেই এই ২x বার্স্ট প্রায় সম্পূর্ণ দূর করে।",
      en: "Fixed windows permit 2x bursts straddling window edges. Sliding Window Counter smooths edges in O(1) memory per key.",
    },
  },
  {
    id: "fx-sys-014",
    courseSlug: "system-design",
    moduleTag: "Distributed IDs",
    difficulty: "Practitioner",
    question: {
      bn: "Twitter Snowflake 64-bit ডিস্ট্রিবিউটেড ID জেনারেটর (`timestamp | datacenter | worker | sequence`) ব্যবহার করার সময় কোনো সার্ভারে NTP সিঙ্কের কারণে **সিস্টেম ক্লক পেছনে চলে গেলে (Clock Skew / Rollback)** কী ঝুঁকি তৈরি হয় এবং কীভাবে হ্যান্ডেল করা হয়?",
      en: "In a Twitter Snowflake 64-bit ID generator (`timestamp | worker | sequence`), what happens if NTP steps the server clock backwards, and how do production generators handle it?",
    },
    options: [
      { bn: "ডুপ্লিকেট ID তৈরি হওয়ার ঝুঁকি থাকে; সমাধান: ছোট ড্রিফট (কয়েক ms) হলে ক্লক ধরা পর্যন্ত অপেক্ষা করা, বড় রোলব্যাক হলে এরর ছুড়ে দেওয়া বা বিকল্প worker-id / monotonic clock সোর্স ব্যবহার করা", en: "It risks emitting duplicate IDs; handle small drifts by waiting until `lastTimestamp` catches up, rejecting/alerting on large rollbacks, or using monotonic clock offsets / backup worker IDs" },
      { bn: "কোনো সমস্যা নেই, সিকোয়েন্স নম্বর অটোমেটিক ডুপ্লিকেট আটকায়", en: "No risk; the sequence field prevents duplicates across rollbacks" },
      { bn: "Snowflake টাইমস্ট্যাম্প ব্যবহার করে না", en: "Snowflake does not embed timestamps" },
      { bn: "ID-গুলো নেগেটিভ হয়ে যায়", en: "IDs simply become negative" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "Snowflake-এর ইউনিকনেস মনোটোনিক টাইমস্ট্যাম্পের ওপর নির্ভরশীল। তাই প্রতি জেনারেটর `lastTimestamp` ট্র্যাক করে এবং ক্লক পেছনে গেলে কখনোই পুরনো টাইমস্ট্যাম্পে ID দেয় না।",
      en: "Tracking `lastTimestamp` and refusing to generate IDs if `now < lastTimestamp` (waiting out tiny skews) protects uniqueness.",
    },
  },
  {
    id: "fx-sys-015",
    courseSlug: "system-design",
    moduleTag: "Distributed Transactions & Sagas",
    difficulty: "Practitioner",
    question: {
      bn: "মাইক্রোসার্ভিসে অর্ডার -> পেমেন্ট -> ইনভেন্টরি তিনটি আলাদা ডাটাবেস জুড়ে **2-Phase Commit (2PC)**-এর বদলে **Saga Pattern** বেশি ব্যবহার করা হয় কেন?",
      en: "Why do distributed microservices typically prefer the **Saga Pattern** over **2-Phase Commit (2PC)** across Order, Payment, and Inventory services?",
    },
    options: [
      { bn: "2PC-তে কোঅর্ডিনেটর ক্র্যাশ করলে লক আটকে থাকে (blocking protocol), লেটেন্সি বাড়ে এবং থার্ড-পার্টি API (যেমন bKash/Stripe) 2PC সাপোর্ট করে না; Saga প্রতিটি লোকাল ট্রানজ্যাকশন সাথে সাথে কমিট করে এবং ব্যর্থ হলে **Compensating Transactions** (যেমন রিফান্ড) চালায়", en: "2PC is blocking (holding DB locks if the coordinator fails), hurts availability/latency, and external APIs (bKash/Stripe) don't support 2PC; Sagas commit local transactions and undo failures via **Compensating Transactions**" },
      { bn: "Saga স্ট্রং ACID আইসোলেশন গ্যারান্টি দেয়", en: "Sagas guarantee strict ACID isolation" },
      { bn: "2PC কোনো রিলেশনাল ডাটাবেসে কাজ করে না", en: "2PC cannot run on relational databases" },
      { bn: "Saga-তে কোনো রোলব্যাক কোড লিখতে হয় না", en: "Sagas require no rollback logic" },
    ],
    correctIndex: 0,
    explanation: {
      bn: "Saga অ্যাভেইলেবিলিটি ও পারফরম্যান্স দেয়, তবে এতে আইসোলেশন (ACID-এর I) থাকে না — তাই সেমান্টিক লক বা `PENDING` স্টেট ডিজাইন করে ডার্টি রিড সামলাতে হয়।",
      en: "Sagas trade strict isolation for high availability and non-blocking execution, using semantic locks (`PENDING` states) and idempotent compensating actions.",
    },
  },
];

export function getFlagshipExtraQuestions(
  courseSlug?: string,
): FlagshipExtraQuestion[] {
  if (!courseSlug) return FLAGSHIP_EXTRA_QUESTIONS;
  return FLAGSHIP_EXTRA_QUESTIONS.filter((q) => q.courseSlug === courseSlug);
}
