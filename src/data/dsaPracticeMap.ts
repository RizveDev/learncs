import type { BiText } from "@/types/content";

export interface DsaPracticeLink {
  patternId: string;
  label: BiText;
  hint: BiText;
}

/**
 * Curated mapping from every DSA & Algorithms lesson slug to its
 * live interactive problem patterns inside `/practice?pattern=<id>`.
 */
export const DSA_LESSON_PRACTICE_MAP: Record<string, DsaPracticeLink[]> = {
  "problem-solving-big-o": [
    { patternId: "arrays-hashing", label: { bn: "Arrays & Hashing", en: "Arrays & Hashing" }, hint: { bn: "O(n²) → O(n) হ্যাশ ম্যাপ", en: "Turn O(n²) scans into O(n)" } },
    { patternId: "two-pointers", label: { bn: "Two Pointers", en: "Two Pointers" }, hint: { bn: "O(1) স্পেসে পেয়ার স্ক্যান", en: "O(1) extra space pair scans" } },
  ],
  "dsa-math-recursion-divide-conquer": [
    { patternId: "math-geometry", label: { bn: "Math & Geometry", en: "Math & Geometry" }, hint: { bn: "GCD, ফাস্ট পাওয়ার ও ম্যাথ", en: "GCD, fast exp & number tricks" } },
    { patternId: "backtracking", label: { bn: "Backtracking", en: "Backtracking" }, hint: { bn: "রিকার্সন ট্রি ও প্রুনিং", en: "Decision trees & pruning" } },
  ],
  "dsa-bit-manipulation-number-theory": [
    { patternId: "bit-manipulation", label: { bn: "Bit Manipulation", en: "Bit Manipulation" }, hint: { bn: "XOR, bitmask ও Kernighan", en: "XOR, masks & popcount" } },
    { patternId: "math-geometry", label: { bn: "Number Theory", en: "Number Theory" }, hint: { bn: "Modular inverse ও nCr", en: "Modular math & primes" } },
  ],
  "dsa-arrays-strings-hashing-windows": [
    { patternId: "arrays-hashing", label: { bn: "Arrays & Hashing", en: "Arrays & Hashing" }, hint: { bn: "প্রিফিক্স সাম ও ফ্রিকোয়েন্সি", en: "Prefix sums & hash maps" } },
    { patternId: "sliding-window", label: { bn: "Sliding Window", en: "Sliding Window" }, hint: { bn: "সাবঅ্যারে/সাবস্ট্রিং O(n)", en: "Dynamic window O(n)" } },
    { patternId: "two-pointers", label: { bn: "Two Pointers", en: "Two Pointers" }, hint: { bn: "সর্টেড অ্যারে স্ক্যান", en: "Sorted array pointers" } },
  ],
  "dsa-linked-list-stack-monotonic-queue": [
    { patternId: "linked-list", label: { bn: "Linked List", en: "Linked List" }, hint: { bn: "ফাস্ট/স্লো পয়েন্টার ও রিভার্স", en: "Floyd cycle & reversal" } },
    { patternId: "stack", label: { bn: "Stack / Monotonic", en: "Stack / Monotonic" }, hint: { bn: "Next Greater ও হিস্টোগ্রাম", en: "Next greater & span" } },
  ],
  "dsa-binary-search-sorting-backtracking": [
    { patternId: "binary-search", label: { bn: "Binary Search", en: "Binary Search" }, hint: { bn: "Search on Answer", en: "Lower/upper bound & answer search" } },
    { patternId: "backtracking", label: { bn: "Backtracking", en: "Backtracking" }, hint: { bn: "সাবসেট ও পারমুটেশন", en: "Subsets & permutations" } },
  ],
  "dsa-matrix-kadane-quickselect": [
    { patternId: "arrays-hashing", label: { bn: "Matrix & Kadane", en: "Matrix & Kadane" }, hint: { bn: "স্পাইরাল/রোটেট ও ম্যাক্স সাবঅ্যারে", en: "Rotate, spiral & max subarray" } },
    { patternId: "heap-pq", label: { bn: "Quickselect / Kth", en: "Quickselect / Kth" }, hint: { bn: "K-th বৃহত্তম/ক্ষুদ্রতম", en: "Order statistics" } },
  ],
  "dsa-trees-bst-heaps-tries": [
    { patternId: "trees", label: { bn: "Trees & BST", en: "Trees & BST" }, hint: { bn: "DFS/BFS ট্রাভার্সাল", en: "Recursive & iterative DFS" } },
    { patternId: "tries", label: { bn: "Tries (Prefix Tree)", en: "Tries (Prefix Tree)" }, hint: { bn: "অটোকমপ্লিট ও ওয়ার্ড সার্চ", en: "Prefix search" } },
    { patternId: "heap-pq", label: { bn: "Heap / Priority Queue", en: "Heap / Priority Queue" }, hint: { bn: "Top-K ও মিডিয়ান স্ট্রিম", en: "Top-K & streams" } },
  ],
  "dsa-tree-dp-lca-binary-lifting": [
    { patternId: "trees", label: { bn: "Tree DP & LCA", en: "Tree DP & LCA" }, hint: { bn: "ডায়ামিটার ও অ্যানসেস্টর", en: "Diameter & LCA" } },
    { patternId: "dp-2d", label: { bn: "DP on Trees", en: "DP on Trees" }, hint: { bn: "সাবট্রি স্টেট মার্জ", en: "Subtree state transitions" } },
  ],
  "graphs-bfs-dfs": [
    { patternId: "graphs", label: { bn: "Graphs (BFS / DFS)", en: "Graphs (BFS / DFS)" }, hint: { bn: "আইল্যান্ড, ক্লোন ও মাল্টি-সোর্স BFS", en: "Grid & adjacency traversals" } },
  ],
  "dsa-dsu-topo-dijkstra-mst": [
    { patternId: "graphs", label: { bn: "Topo Sort & DSU", en: "Topo Sort & DSU" }, hint: { bn: "সাইকেল ও অর্ডারিং", en: "Cycle & course schedule" } },
    { patternId: "advanced-graphs", label: { bn: "Dijkstra & MST", en: "Dijkstra & MST" }, hint: { bn: "শর্টেস্ট পাথ ও মিনিমাম স্প্যানিং", en: "Weighted shortest path & MST" } },
  ],
  "dsa-floyd-tarjan-bipartite": [
    { patternId: "advanced-graphs", label: { bn: "Advanced Graphs", en: "Advanced Graphs" }, hint: { bn: "SCC, ব্রিজ ও বাইপার্টাইট", en: "All-pairs & graph connectivity" } },
  ],
  "dsa-dp-memo-tabulation-knapsack": [
    { patternId: "dp-1d", label: { bn: "1-D Dynamic Programming", en: "1-D DP" }, hint: { bn: "হাউস রবার, কয়েন ও LIS", en: "Memo, tabulate & space opt" } },
  ],
  "dsa-dp-grid-interval-bitmask-digit": [
    { patternId: "dp-2d", label: { bn: "2-D / Grid / Interval DP", en: "2-D / Grid / Interval DP" }, hint: { bn: "LCS, এডিট ডিস্ট্যান্স ও গ্রিড", en: "LCS, edit distance & intervals" } },
    { patternId: "bit-manipulation", label: { bn: "Bitmask DP", en: "Bitmask DP" }, hint: { bn: "TSP ও সাবসেট মাস্ক", en: "Subset mask states" } },
  ],
  "dsa-greedy-intervals-exchange-proofs": [
    { patternId: "greedy", label: { bn: "Greedy", en: "Greedy" }, hint: { bn: "জাম্প গেম ও এক্সচেঞ্জ প্রুফ", en: "Local optimal choices" } },
    { patternId: "intervals", label: { bn: "Intervals", en: "Intervals" }, hint: { bn: "মার্জ ও মিটিং রুম", en: "Merge & sweep line" } },
  ],
  "dsa-segment-fenwick-kmp-strings": [
    { patternId: "sliding-window", label: { bn: "Strings & Patterns", en: "Strings & Windows" }, hint: { bn: "সাবস্ট্রিং ম্যাচিং", en: "Fast pattern scans" } },
    { patternId: "arrays-hashing", label: { bn: "Range Queries", en: "Range Queries" }, hint: { bn: "প্রিফিক্স ও আপডেট রেঞ্জ", en: "Mutable prefix sums" } },
  ],
  "dsa-adv-strings-range-flow-probabilistic": [
    { patternId: "advanced-graphs", label: { bn: "Max Flow & Strings", en: "Advanced Graphs & Flow" }, hint: { bn: "নেটওয়ার্ক ফ্লো ও কানেক্টিভিটি", en: "Flow & matching" } },
    { patternId: "tries", label: { bn: "Multi-Pattern Tries", en: "Tries / Aho-Corasick" }, hint: { bn: "একাধিক প্যাটার্ন সার্চ", en: "Dictionary matching" } },
  ],
  "dsa-heap-sort-priority-internals": [
    { patternId: "heap-pq", label: { bn: "Heap / Priority Queue", en: "Heap / Priority Queue" }, hint: { bn: "Top-K, Floyd Heapify ও মার্জ", en: "K-way merge & Top-K" } },
  ],
  "dsa-reservoir-sampling-randomized": [
    { patternId: "math-geometry", label: { bn: "Randomized & Math", en: "Randomized & Math" }, hint: { bn: "Algorithm R ও সাফল", en: "Uniform sampling & math" } },
    { patternId: "linked-list", label: { bn: "Stream / Linked List", en: "Stream / Linked List" }, hint: { bn: "এক-পাস স্যাম্পলিং", en: "One-pass list sampling" } },
  ],
  "dsa-computational-geometry-basics": [
    { patternId: "math-geometry", label: { bn: "Computational Geometry", en: "Math & Geometry" }, hint: { bn: "CCW, রোটেট ও পয়েন্টস", en: "Cross product & hull" } },
  ],
  "btree-vs-lsm-wal": [
    { patternId: "binary-search", label: { bn: "Sorted Search / SSTable", en: "Sorted Search" }, hint: { bn: "পেজ/ব্লক বাইনারি সার্চ", en: "Block index lookup" } },
  ],
  "consistent-hashing-ring": [
    { patternId: "binary-search", label: { bn: "Ring Lookup (lower_bound)", en: "Ring Lookup" }, hint: { bn: "ভার্চুয়াল নোড সার্চ", en: "Sorted ring search" } },
  ],
};
