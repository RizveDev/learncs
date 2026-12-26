import type { DsaPatternMeta, PlannedProblemCard } from "@/types/content";

export const DSA_PATTERNS: DsaPatternMeta[] = [
  {
    id: "arrays-hashing",
    order: 1,
    title: { bn: "অ্যারে ও হ্যাশিং", en: "Arrays & Hashing" },
    shortTitle: "Arrays & Hash",
    accent: "#3b82f6",
    description: {
      bn: "হ্যাশ ম্যাপ, সেট ও প্রিফিক্স গণনা ব্যবহার করে O(n²) স্ক্যানকে O(n) সময়ে নামিয়ে আনার ভিত্তি কৌশল।",
      en: "Foundation techniques using hash maps, sets, and prefix aggregation to collapse O(n²) scans into linear time.",
    },
    whenToUse: {
      bn: "যখন দ্রুত উপস্থিতি যাচাই, ফ্রিকোয়েন্সি গণনা, বা কমপ্লিমেন্ট (target - x) খোঁজা দরকার।",
      en: "When you need fast membership checks, frequency counting, or complement (target - x) lookups.",
    },
    prerequisites: [],
  },
  {
    id: "two-pointers",
    order: 2,
    title: { bn: "টু পয়েন্টার্স", en: "Two Pointers" },
    shortTitle: "Two Pointers",
    accent: "#06b6d4",
    description: {
      bn: "দুটি ইনডেক্স একসাথে বা বিপরীত দিক থেকে চালিয়ে অতিরিক্ত মেমরি ছাড়াই অ্যারে ও স্ট্রিং যাচাই।",
      en: "Traverse arrays or strings using two coordinated indices to avoid extra allocations and nested loops.",
    },
    whenToUse: {
      bn: "সর্টেড অ্যারেতে জোড়া খোঁজা, প্যালিনড্রোম যাচাই, বা ইন-প্লেস ফিল্টারিং/পার্টিশনিং।",
      en: "Pair searching on sorted data, symmetry checks, or in-place filtering and partitioning.",
    },
    prerequisites: ["arrays-hashing"],
  },
  {
    id: "sliding-window",
    order: 3,
    title: { bn: "স্লাইডিং উইন্ডো", en: "Sliding Window" },
    shortTitle: "Window",
    accent: "#0ea5e9",
    description: {
      bn: "কনটিগুয়াস সাবঅ্যারে বা সাবস্ট্রিংয়ের ওপর ডাইনামিক [left, right] উইন্ডো প্রসারিত ও সংকুচিত করার কৌশল।",
      en: "Maintain a dynamic [left, right] contiguous range that expands and shrinks while preserving an invariant.",
    },
    whenToUse: {
      bn: "সর্বোচ্চ/সর্বনিম্ন দৈর্ঘ্যের সাবস্ট্রিং, বা নির্দিষ্ট শর্ত পূরণকারী সাবঅ্যারে খোঁজার ক্ষেত্রে।",
      en: "Longest or shortest contiguous subarray/substring problems satisfying a constraint.",
    },
    prerequisites: ["arrays-hashing", "two-pointers"],
  },
  {
    id: "stack",
    order: 4,
    title: { bn: "স্ট্যাক ও মনোটোনিক স্ট্যাক", en: "Stack & Monotonic Stack" },
    shortTitle: "Stack",
    accent: "#8b5cf6",
    description: {
      bn: "LIFO ক্রমে নেস্টেড কাঠামো যাচাই এবং মনোটোনিক স্ট্যাক দিয়ে পরবর্তী বড়/ছোট মান নির্ণয়।",
      en: "Use LIFO discipline for nested structure matching and monotonic stacks for next-greater/smaller queries.",
    },
    whenToUse: {
      bn: "ব্র্যাকেট ম্যাচিং, এক্সপ্রেশন মূল্যায়ন, আনডু লজিক, বা কাছাকাছি বড়/ছোট উপাদান খোঁজা।",
      en: "Bracket balancing, expression parsing, undo history, or nearest greater/smaller element scans.",
    },
    prerequisites: ["arrays-hashing"],
  },
  {
    id: "binary-search",
    order: 5,
    title: { bn: "বাইনারি সার্চ", en: "Binary Search" },
    shortTitle: "Binary Search",
    accent: "#10b981",
    description: {
      bn: "সর্টেড ডেটা বা মনোটোনিক উত্তর স্পেস প্রতি ধাপে অর্ধেক কেটে O(log n) সময়ে লক্ষ্য খুঁজে বের করা।",
      en: "Halve sorted arrays or monotonic answer spaces every step to pinpoint boundaries in O(log n) time.",
    },
    whenToUse: {
      bn: "সর্টেড ডেটা, বাউন্ডারি খোঁজা (প্রথম/শেষ সূচক), অথবা 'সর্বনিম্ন কার্যকর মান' টাইপের প্রশ্ন।",
      en: "Sorted lookups, lower/upper boundary detection, or minimizing/maximizing a feasible threshold.",
    },
    prerequisites: ["arrays-hashing"],
  },
  {
    id: "linked-list",
    order: 6,
    title: { bn: "লিংকড লিস্ট", en: "Linked List" },
    shortTitle: "Linked List",
    accent: "#f59e0b",
    description: {
      bn: "পয়েন্টার রিওয়্যারিং, ডামি হেড নোড এবং ফাস্ট-স্লো পয়েন্টার দিয়ে চেইন ডেটা কাঠামো নিয়ন্ত্রণ।",
      en: "Master pointer rewiring, sentinel dummy heads, and fast-slow runners across chained node structures.",
    },
    whenToUse: {
      bn: "ইন-প্লেস রিভার্সাল, সাইকেল শনাক্তকরণ, মিডল নোড খোঁজা বা O(1) স্পেসে লিস্ট মার্জ করা।",
      en: "In-place reversals, cycle detection, midpoint lookups, or merging ordered node chains.",
    },
    prerequisites: ["two-pointers"],
  },
  {
    id: "trees",
    order: 7,
    title: { bn: "ট্রি ও বাইনারি সার্চ ট্রি", en: "Trees & BST" },
    shortTitle: "Trees",
    accent: "#22c55e",
    description: {
      bn: "DFS (Pre/In/Post-order) ও BFS লেভেল-অর্ডার ট্রাভার্সালের মাধ্যমে হায়ারার্কিক্যাল ডেটা বিশ্লেষণ।",
      en: "Analyze hierarchical data with recursive DFS (pre/in/post-order) and iterative BFS level traversals.",
    },
    whenToUse: {
      bn: "সাবট্রি প্রপার্টি, উচ্চতা/গভীরতা, পাথ সাম, বা BST ইনভ্যারিয়েন্ট সম্পর্কিত সমস্যা।",
      en: "Subtree properties, height/depth metrics, path aggregations, or BST ordering invariants.",
    },
    prerequisites: ["linked-list", "stack"],
  },
  {
    id: "tries",
    order: 8,
    title: { bn: "ট্রাই (প্রিফিক্স ট্রি)", en: "Tries (Prefix Tree)" },
    shortTitle: "Tries",
    accent: "#14b8a6",
    description: {
      bn: "ক্যারেক্টার-বাই-ক্যারেক্টার ট্রি বানিয়ে অটোকমপ্লিট, প্রিফিক্স কাউন্ট ও ডিকশনারি সার্চ দ্রুত করা।",
      en: "Store character paths in shared trees to power rapid autocomplete, prefix counts, and dictionary lookup.",
    },
    whenToUse: {
      bn: "অনেক শব্দের ওপর প্রিফিক্স ম্যাচিং, ওয়াইল্ডকার্ড সার্চ, বা কমন প্রিফিক্স কাউন্ট প্রয়োজন হলে।",
      en: "Repeated prefix queries, wildcard dictionary search, or shared prefix counting across many words.",
    },
    prerequisites: ["trees"],
  },
  {
    id: "heap-pq",
    order: 9,
    title: { bn: "হিপ ও প্রায়োরিটি কিউ", en: "Heap / Priority Queue" },
    shortTitle: "Heap / PQ",
    accent: "#f97316",
    description: {
      bn: "মিন-হিপ বা ম্যাক্স-হিপ দিয়ে প্রতিনিয়ত পরিবর্তিত ডেটা থেকে দ্রুত শীর্ষ K বা ন্যূনতম মান বের করা।",
      en: "Use min/max heaps to repeatedly extract top-K items, extremes, or running medians in O(log n).",
    },
    whenToUse: {
      bn: "Top-K এলিমেন্ট, K-ওয়ে মার্জ, টাস্ক শিডিউলিং বা স্ট্রিমিং ডেটায় অগ্রাধিকার নির্বাচন।",
      en: "Top-K selection, K-way merges, scheduling highest-priority tasks, or streaming medians.",
    },
    prerequisites: ["trees", "arrays-hashing"],
  },
  {
    id: "backtracking",
    order: 10,
    title: { bn: "ব্যাকট্র্যাকিং", en: "Backtracking" },
    shortTitle: "Backtracking",
    accent: "#ec4899",
    description: {
      bn: "সিদ্ধান্ত ট্রি ধরে প্রতিটি সম্ভাবনা যাচাই (choose → explore → undo) এবং অবৈধ শাখা দ্রুত ছাঁটাই করা।",
      en: "Explore decision trees systematically with choose-explore-undo and prune invalid branches early.",
    },
    whenToUse: {
      bn: "সব সাবসেট, পার্মুটেশন, কম্বিনেশন, বা শর্তযুক্ত পাজল সমাধান জেনারেট করতে হলে।",
      en: "Generating all subsets, permutations, combinations, or solving constraint satisfaction puzzles.",
    },
    prerequisites: ["trees"],
  },
  {
    id: "graphs",
    order: 11,
    title: { bn: "গ্রাফ (BFS / DFS / Union-Find)", en: "Graphs (BFS / DFS / DSU)" },
    shortTitle: "Graphs",
    accent: "#6366f1",
    description: {
      bn: "গ্রিড ও অ্যাডজাসেন্সি লিস্টে ভিজিটেড ট্র্যাক করে কানেক্টেড কম্পোনেন্ট, ফ্লাড ফিল ও শর্টেস্ট আনওয়েটেড পাথ বের করা।",
      en: "Traverse grids and adjacency lists with visited tracking for components, flood fill, and unweighted shortest paths.",
    },
    whenToUse: {
      bn: "নেটওয়ার্ক রিচাবিলিটি, আইল্যান্ড কাউন্ট, সাইকেল চেক বা ডিপেন্ডেন্সি টপোলজিক্যাল সর্টিং।",
      en: "Reachability, cluster counting, cycle detection, or dependency topological ordering.",
    },
    prerequisites: ["trees", "stack"],
  },
  {
    id: "advanced-graphs",
    order: 12,
    title: { bn: "অ্যাডভান্সড গ্রাফ (Dijkstra / MST)", en: "Advanced Graphs" },
    shortTitle: "Adv. Graphs",
    accent: "#a855f7",
    description: {
      bn: "ওয়েটেড গ্রাফে ডাইক্সট্রা, বেলম্যান-ফোর্ড, ও মিনিমাম স্প্যানিং ট্রি দিয়ে অপ্টিমাল রুট ও খরচ নির্ণয়।",
      en: "Optimize weighted networks using Dijkstra, Bellman-Ford, and minimum spanning tree algorithms.",
    },
    whenToUse: {
      bn: "ধনাত্মক/ঋণাত্মক ওয়েটযুক্ত শর্টেস্ট পাথ, নেটওয়ার্ক লেটেন্সি রাউটিং বা মিনিমাম কস্ট কানেকশন।",
      en: "Weighted shortest paths, network latency routing, or minimum-cost spanning connections.",
    },
    prerequisites: ["graphs", "heap-pq"],
  },
  {
    id: "dp-1d",
    order: 13,
    title: { bn: "১ডি ডাইনামিক প্রোগ্রামিং", en: "1-D Dynamic Programming" },
    shortTitle: "1-D DP",
    accent: "#ef4444",
    description: {
      bn: "ওভারল্যাপিং সাবপ্রবলেম চিহ্নিত করে মেমোইজেশন বা বটম-আপ টেবিল দিয়ে এক্সপোনেনশিয়াল খরচ কমানো।",
      en: "Turn exponential overlapping recursion into linear bottom-up state transitions and rolling variables.",
    },
    whenToUse: {
      bn: "ধাপ ভিত্তিক খরচ, উপায় গণনা, বা পূর্বের কয়েকটি অবস্থার ওপর নির্ভরশীল অপ্টিমাল সিদ্ধান্ত।",
      en: "Counting ways or optimizing sequential decisions that depend on recent prior states.",
    },
    prerequisites: ["backtracking"],
  },
  {
    id: "dp-2d",
    order: 14,
    title: { bn: "২ডি ডাইনামিক প্রোগ্রামিং", en: "2-D Dynamic Programming" },
    shortTitle: "2-D DP",
    accent: "#dc2626",
    description: {
      bn: "গ্রিড, দুটি স্ট্রিং, বা ক্যাপাসিটি-ভিত্তিক সাবপ্রবলেমে দ্বিমাত্রিক স্টেট ট্রানজিশন গঠন।",
      en: "Model grid navigation, two-string alignment, and knapsack capacity choices with 2-D DP states.",
    },
    whenToUse: {
      bn: "গ্রিডে পাথ গণনা/অপ্টিমাইজেশন, স্ট্রিং এডিট ডিস্ট্যান্স, সাবসিকোয়েন্স ম্যাচিং বা ন্যাপসাক সমস্যা।",
      en: "Grid path problems, string comparison/alignment, common subsequences, or capacity knapsacks.",
    },
    prerequisites: ["dp-1d"],
  },
  {
    id: "greedy",
    order: 15,
    title: { bn: "গ্রিডি অ্যালগরিদম", en: "Greedy" },
    shortTitle: "Greedy",
    accent: "#84cc16",
    description: {
      bn: "স্থানীয়ভাবে সেরা সিদ্ধান্ত যে বৈশ্বিক সেরা ফলাফল দেয়, তা প্রমাণ ও ইনভ্যারিয়েন্ট দিয়ে প্রয়োগ করা।",
      en: "Make locally optimal choices backed by exchange arguments that guarantee a globally optimal outcome.",
    },
    whenToUse: {
      bn: "যখন অতীতের সিদ্ধান্ত ফিরিয়ে নেওয়ার দরকার নেই এবং একটি চলমান ইনভ্যারিয়েন্ট ধরে রাখা যায়।",
      en: "When choices never need backtracking and a single running invariant preserves optimality.",
    },
    prerequisites: ["arrays-hashing"],
  },
  {
    id: "intervals",
    order: 16,
    title: { bn: "ইন্টারভালস ও শিডিউলিং", en: "Intervals" },
    shortTitle: "Intervals",
    accent: "#eab308",
    description: {
      bn: "শুরু বা শেষ সময় দিয়ে সর্ট করে ওভারল্যাপিং সময়সীমা মার্জ, ইনসার্ট বা রুম বরাদ্দ নির্ণয়।",
      en: "Sort ranges by start or end boundaries to merge overlaps, detect conflicts, and allocate schedules.",
    },
    whenToUse: {
      bn: "মেইনটেন্যান্স উইন্ডো, মিটিং রুম বরাদ্দ, ইভেন্ট ওভারল্যাপ বা টাইমলাইন সংকুচিত করার কাজে।",
      en: "Calendar conflicts, maintenance windows, merging overlapping spans, or resource allocation.",
    },
    prerequisites: ["arrays-hashing", "greedy"],
  },
  {
    id: "math-geometry",
    order: 17,
    title: { bn: "ম্যাথ ও জিওমেট্রি", en: "Math & Geometry" },
    shortTitle: "Math & Geo",
    accent: "#0891b2",
    description: {
      bn: "ম্যাট্রিক্স ট্রান্সফর্ম, বাউন্ডারি শ্রিংকিং, মডুলার পাটিগণিত ও জ্যামিতিক প্যাটার্ন বিশ্লেষণ।",
      en: "Apply matrix boundary simulation, coordinate geometry, and modular arithmetic cleanly without bugs.",
    },
    whenToUse: {
      bn: "স্পাইরাল স্ক্যান, ম্যাট্রিক্স রোটেশন, প্রাইম/GCD হিসাব বা বৃহৎ সংখ্যার মডুলার অপারেশন।",
      en: "Matrix traversal/rotation, GCD/prime properties, or exact boundary coordinate simulations.",
    },
    prerequisites: ["arrays-hashing"],
  },
  {
    id: "bit-manipulation",
    order: 18,
    title: { bn: "বিট ম্যানিপুলেশন", en: "Bit Manipulation" },
    shortTitle: "Bitwise",
    accent: "#475569",
    description: {
      bn: "XOR, AND, OR ও শিফট অপারেটর ব্যবহার করে O(1) স্পেসে সিগন্যাল, মাস্ক ও একক আইডি বিশ্লেষণ।",
      en: "Harness XOR, AND, OR, and bit shifts for O(1)-space parity, masks, and unique-ID cancellation.",
    },
    whenToUse: {
      bn: "জোড়া বাতিল করে একক সংখ্যা খোঁজা, সেট বিট গোনা, পাওয়ার-অফ-টু যাচাই বা কমপ্যাক্ট ফ্ল্যাগ মাস্ক।",
      en: "Canceling duplicate pairs, counting set bits, power-of-two checks, or compact state bitmasks.",
    },
    prerequisites: ["math-geometry"],
  },
];

export const PLANNED_PROBLEMS: PlannedProblemCard[] = [];
