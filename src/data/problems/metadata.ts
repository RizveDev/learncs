import type { DsaProblem, ProblemFrequency, ProblemSheetId } from "@/types/content";

export const TOP_COMPANIES: readonly string[] = [
  "Google",
  "Amazon",
  "Microsoft",
  "Meta",
  "Apple",
  "Netflix",
  "Uber",
  "LinkedIn",
  "Twitter/X",
  "Spotify",
  "Bloomberg",
  "Adobe",
  "Airbnb",
  "DoorDash",
  "Lyft",
  "Goldman Sachs",
  "Oracle",
  "ByteDance",
  "Stripe",
  "Nvidia",
] as const;

export const PROBLEM_SHEETS: readonly ProblemSheetId[] = [
  "Blind 75",
  "NeetCode 150",
  "Grind 169",
  "Top Interview 150",
  "TutorialsPoint",
] as const;

/**
 * All 73 core DSA categories verified live from TutorialsPoint's All Coding Problems directory.
 */
export const TP_CORE_TOPICS: readonly string[] = [
  "Array", "Backtracking", "Biconnected Component", "Binary Indexed Tree",
  "Binary Search", "Binary Search Tree", "Binary Tree", "Bit Manipulation",
  "Bitmask", "Brainteaser", "Breadth-First Search", "Bucket Sort",
  "Combinatorics", "Concurrency", "Counting", "Counting Sort",
  "Data Stream", "Database", "Depth-First Search", "Design",
  "Divide and Conquer", "Doubly-Linked List", "Dynamic Programming", "Enumeration",
  "Eulerian Circuit", "Game Theory", "Geometry", "Graph",
  "Greedy", "Hash Function", "Hash Table", "Heap (Priority Queue)",
  "Interactive", "Iterator", "JavaScript", "Line Sweep",
  "Linked List", "Math", "Matrix", "Memoization",
  "Merge Sort", "Minimum Spanning Tree", "Monotonic Queue", "Monotonic Stack",
  "Number Theory", "Ordered Set", "Pandas", "Prefix Sum",
  "Probability and Statistics", "Queue", "Quickselect", "Radix Sort",
  "Randomized", "Recursion", "Rejection Sampling", "Reservoir Sampling",
  "Rolling Hash", "Segment Tree", "Shell", "Shortest Path",
  "Simulation", "Sliding Window", "Sorting", "Stack",
  "String", "String Matching", "Strongly Connected Component", "Suffix Array",
  "Topological Sort", "Tree", "Trie", "Two Pointers", "Union Find",
] as const;

interface ProblemMeta {
  companyTags: string[];
  sheets: ProblemSheetId[];
  topics: string[];
  frequency: ProblemFrequency;
  tpNumber?: string;
}

const B75: ProblemSheetId[] = ["Blind 75", "NeetCode 150", "Grind 169", "Top Interview 150", "TutorialsPoint"];
const NC150: ProblemSheetId[] = ["NeetCode 150", "Top Interview 150", "TutorialsPoint"];
const GRIND: ProblemSheetId[] = ["NeetCode 150", "Grind 169", "TutorialsPoint"];
const TP_TOP: ProblemSheetId[] = ["Top Interview 150", "TutorialsPoint"];

export const PROBLEM_METADATA_MAP: Record<string, ProblemMeta> = {
  // Batch 1 (1–18)
  "pair-sum-lookup": { companyTags: ["Google", "Amazon", "Meta", "Microsoft", "Apple", "Bloomberg", "Adobe", "Uber"], sheets: B75, topics: ["Array", "Hash Table"], frequency: "Very High" },
  "mirror-text-check": { companyTags: ["Meta", "Microsoft", "Amazon", "Apple", "Bloomberg"], sheets: B75, topics: ["Two Pointers", "String"], frequency: "Very High" },
  "max-unique-streak": { companyTags: ["Amazon", "Google", "Meta", "Microsoft", "Apple", "Bloomberg", "Uber", "Stripe"], sheets: B75, topics: ["Hash Table", "String", "Sliding Window"], frequency: "Very High" },
  "balanced-packet-brackets": { companyTags: ["Amazon", "Meta", "Google", "Microsoft", "Apple", "Bloomberg", "Stripe"], sheets: B75, topics: ["String", "Stack"], frequency: "Very High" },
  "sorted-log-search": { companyTags: ["Google", "Amazon", "Microsoft", "Meta", "Oracle"], sheets: GRIND, topics: ["Array", "Binary Search"], frequency: "High" },
  "reverse-chain-nodes": { companyTags: ["Amazon", "Google", "Meta", "Microsoft", "Apple", "Adobe"], sheets: B75, topics: ["Linked List", "Recursion"], frequency: "Very High" },
  "max-hierarchy-depth": { companyTags: ["Amazon", "Google", "Microsoft", "Meta", "LinkedIn"], sheets: B75, topics: ["Tree", "Depth-First Search", "Breadth-First Search", "Binary Tree"], frequency: "Very High" },
  "command-prefix-index": { companyTags: ["Google", "Amazon", "Meta", "Microsoft", "Uber", "DoorDash"], sheets: B75, topics: ["Hash Table", "String", "Design", "Trie"], frequency: "Very High" },
  "top-k-hot-keys": { companyTags: ["Amazon", "Meta", "Google", "Microsoft", "Apple", "Uber", "Spotify"], sheets: B75, topics: ["Array", "Hash Table", "Heap (Priority Queue)", "Bucket Sort", "Counting"], frequency: "Very High" },
  "power-set-flags": { companyTags: ["Meta", "Google", "Amazon", "Microsoft", "Apple", "Bloomberg"], sheets: GRIND, topics: ["Array", "Backtracking", "Bit Manipulation"], frequency: "High" },
  "connected-server-clusters": { companyTags: ["Amazon", "Meta", "Google", "Microsoft", "Uber", "Bloomberg", "DoorDash"], sheets: B75, topics: ["Array", "Depth-First Search", "Breadth-First Search", "Union Find", "Matrix"], frequency: "Very High" },
  "shortest-relay-route": { companyTags: ["Google", "Amazon", "Microsoft", "Uber", "Lyft", "ByteDance"], sheets: NC150, topics: ["Graph", "Shortest Path", "Heap (Priority Queue)"], frequency: "High" },
  "step-cost-climber": { companyTags: ["Amazon", "Google", "Microsoft", "Apple", "Adobe", "Goldman Sachs"], sheets: B75, topics: ["Math", "Dynamic Programming", "Memoization"], frequency: "Very High" },
  "grid-delivery-paths": { companyTags: ["Google", "Amazon", "Meta", "Microsoft", "Bloomberg"], sheets: B75, topics: ["Math", "Dynamic Programming", "Combinatorics"], frequency: "High" },
  "fuel-station-loop": { companyTags: ["Amazon", "Google", "Microsoft", "Apple", "Uber", "Oracle"], sheets: TP_TOP, topics: ["Array", "Greedy"], frequency: "High" },
  "merge-maintenance-windows": { companyTags: ["Meta", "Google", "Amazon", "Microsoft", "Bloomberg", "Uber", "LinkedIn"], sheets: B75, topics: ["Array", "Sorting", "Intervals"], frequency: "Very High" },
  "spiral-matrix-scan": { companyTags: ["Amazon", "Microsoft", "Google", "Meta", "Apple", "Adobe"], sheets: B75, topics: ["Array", "Matrix", "Simulation"], frequency: "High" },
  "lone-packet-id": { companyTags: ["Amazon", "Google", "Microsoft", "Apple", "Oracle"], sheets: NC150, topics: ["Array", "Bit Manipulation"], frequency: "High" },

  // Batch 2 (19–54)
  "duplicate-log-fingerprint": { companyTags: ["Amazon", "Google", "Microsoft", "Apple", "Adobe"], sheets: B75, topics: ["Array", "Hash Table", "Sorting"], frequency: "Very High" },
  "group-anagram-signatures": { companyTags: ["Amazon", "Meta", "Google", "Microsoft", "Apple", "Uber", "Goldman Sachs"], sheets: B75, topics: ["Array", "Hash Table", "String", "Sorting"], frequency: "Very High" },
  "sorted-pair-sum": { companyTags: ["Amazon", "Google", "Microsoft", "Meta", "Adobe"], sheets: TP_TOP, topics: ["Array", "Two Pointers", "Binary Search"], frequency: "High" },
  "max-container-capacity": { companyTags: ["Amazon", "Meta", "Google", "Microsoft", "Apple", "Bloomberg", "Goldman Sachs"], sheets: B75, topics: ["Array", "Two Pointers", "Greedy"], frequency: "Very High" },
  "best-single-trade": { companyTags: ["Amazon", "Meta", "Google", "Microsoft", "Apple", "Goldman Sachs", "Bloomberg"], sheets: B75, topics: ["Array", "Dynamic Programming", "Sliding Window"], frequency: "Very High" },
  "longest-repainted-run": { companyTags: ["Google", "Amazon", "Meta", "Microsoft", "Uber"], sheets: B75, topics: ["Hash Table", "String", "Sliding Window"], frequency: "High" },
  "min-tracker-stack": { companyTags: ["Amazon", "Google", "Microsoft", "Meta", "Bloomberg", "Apple"], sheets: GRIND, topics: ["Stack", "Design"], frequency: "Very High" },
  "next-warmer-sensor": { companyTags: ["Meta", "Amazon", "Google", "Microsoft", "Apple", "Bloomberg"], sheets: GRIND, topics: ["Array", "Stack", "Monotonic Stack"], frequency: "Very High" },
  "rotated-array-minimum": { companyTags: ["Meta", "Amazon", "Google", "Microsoft", "Apple", "Bloomberg"], sheets: B75, topics: ["Array", "Binary Search"], frequency: "High" },
  "min-batch-drain-rate": { companyTags: ["Google", "Amazon", "Meta", "Airbnb", "DoorDash"], sheets: NC150, topics: ["Array", "Binary Search"], frequency: "Very High" },
  "merge-sorted-chains": { companyTags: ["Amazon", "Meta", "Google", "Microsoft", "Apple", "Adobe"], sheets: B75, topics: ["Linked List", "Recursion"], frequency: "Very High" },
  "cycle-entry-check": { companyTags: ["Amazon", "Microsoft", "Google", "Meta", "Oracle"], sheets: B75, topics: ["Hash Table", "Linked List", "Two Pointers"], frequency: "Very High" },
  "mirror-binary-tree": { companyTags: ["Google", "Amazon", "Meta", "Microsoft", "Apple"], sheets: B75, topics: ["Tree", "Depth-First Search", "Breadth-First Search", "Binary Tree"], frequency: "Very High" },
  "level-order-snapshot": { companyTags: ["Meta", "Amazon", "Google", "Microsoft", "LinkedIn"], sheets: B75, topics: ["Tree", "Breadth-First Search", "Binary Tree"], frequency: "Very High" },
  "wildcard-route-matcher": { companyTags: ["Meta", "Google", "Amazon", "Microsoft"], sheets: B75, topics: ["String", "Depth-First Search", "Design", "Trie"], frequency: "High" },
  "top3-autocomplete-picks": { companyTags: ["Google", "Amazon", "Meta", "Uber", "DoorDash", "Spotify"], sheets: ["TutorialsPoint"], topics: ["String", "Trie", "Design", "Sorting"], frequency: "High" },
  "stream-kth-largest": { companyTags: ["Amazon", "Google", "Meta", "Microsoft", "Apple"], sheets: NC150, topics: ["Tree", "Design", "Heap (Priority Queue)", "Data Stream"], frequency: "High" },
  "cooldown-task-scheduler": { companyTags: ["Meta", "Amazon", "Google", "Microsoft", "DoorDash", "Netflix"], sheets: GRIND, topics: ["Array", "Hash Table", "Greedy", "Heap (Priority Queue)"], frequency: "Very High" },
  "target-sum-combinations": { companyTags: ["Meta", "Amazon", "Google", "Microsoft", "Airbnb"], sheets: B75, topics: ["Array", "Backtracking"], frequency: "Very High" },
  "grid-word-trace": { companyTags: ["Amazon", "Meta", "Google", "Microsoft", "Apple", "Bloomberg"], sheets: B75, topics: ["Array", "String", "Backtracking", "Depth-First Search", "Matrix"], frequency: "Very High" },
  "course-prerequisite-order": { companyTags: ["Amazon", "Google", "Meta", "Microsoft", "Uber", "DoorDash"], sheets: B75, topics: ["Depth-First Search", "Breadth-First Search", "Graph", "Topological Sort"], frequency: "Very High" },
  "multisource-signal-spread": { companyTags: ["Amazon", "Meta", "Google", "Microsoft", "Uber", "DoorDash"], sheets: GRIND, topics: ["Array", "Breadth-First Search", "Matrix"], frequency: "Very High" },
  "min-cable-network-cost": { companyTags: ["Google", "Amazon", "Microsoft", "Meta"], sheets: NC150, topics: ["Graph", "Minimum Spanning Tree", "Union Find", "Heap (Priority Queue)"], frequency: "High" },
  "cheapest-bounded-hop": { companyTags: ["Google", "Amazon", "Airbnb", "Uber", "Lyft", "ByteDance"], sheets: NC150, topics: ["Dynamic Programming", "Breadth-First Search", "Graph", "Shortest Path"], frequency: "High" },
  "non-adjacent-max-loot": { companyTags: ["Amazon", "Google", "Meta", "Microsoft", "Apple", "Cisco", "Airbnb"], sheets: B75, topics: ["Array", "Dynamic Programming"], frequency: "Very High" },
  "fewest-coins-amount": { companyTags: ["Amazon", "Google", "Meta", "Microsoft", "Apple", "Goldman Sachs", "Uber"], sheets: B75, topics: ["Array", "Dynamic Programming", "Breadth-First Search"], frequency: "Very High" },
  "longest-common-subsequence": { companyTags: ["Google", "Amazon", "Meta", "Microsoft", "ByteDance", "DoorDash"], sheets: B75, topics: ["String", "Dynamic Programming"], frequency: "High" },
  "zero-one-budget-knapsack": { companyTags: ["Amazon", "Google", "Microsoft", "Oracle", "Goldman Sachs"], sheets: ["TutorialsPoint"], topics: ["Array", "Dynamic Programming"], frequency: "High" },
  "max-contiguous-sum": { companyTags: ["Amazon", "Google", "Meta", "Microsoft", "Apple", "LinkedIn", "Bloomberg"], sheets: B75, topics: ["Array", "Divide and Conquer", "Dynamic Programming", "Greedy"], frequency: "Very High" },
  "min-hops-to-end": { companyTags: ["Amazon", "Google", "Meta", "Microsoft", "Apple", "Adobe"], sheets: TP_TOP, topics: ["Array", "Dynamic Programming", "Greedy"], frequency: "High" },
  "insert-scheduled-window": { companyTags: ["Google", "Meta", "Amazon", "Microsoft", "LinkedIn", "Uber"], sheets: B75, topics: ["Array", "Intervals"], frequency: "Very High" },
  "min-overlap-removals": { companyTags: ["Meta", "Google", "Amazon", "Microsoft", "Uber"], sheets: B75, topics: ["Array", "Greedy", "Sorting", "Intervals"], frequency: "High" },
  "rotate-grid-90": { companyTags: ["Amazon", "Meta", "Google", "Microsoft", "Apple", "Adobe"], sheets: B75, topics: ["Array", "Math", "Matrix"], frequency: "High" },
  "fast-binary-exp": { companyTags: ["Meta", "Google", "Amazon", "Microsoft", "Bloomberg"], sheets: TP_TOP, topics: ["Math", "Recursion"], frequency: "High" },
  "count-active-bits": { companyTags: ["Apple", "Google", "Amazon", "Microsoft", "Nvidia"], sheets: B75, topics: ["Divide and Conquer", "Bit Manipulation"], frequency: "High" },
  "missing-sequence-number": { companyTags: ["Amazon", "Google", "Microsoft", "Meta", "Apple"], sheets: B75, topics: ["Array", "Hash Table", "Math", "Bit Manipulation"], frequency: "High" },

  // Batch 3 (55–72)
  "longest-consecutive-id-run": { companyTags: ["Google", "Meta", "Amazon", "Microsoft", "Apple", "Spotify", "Bloomberg"], sheets: B75, topics: ["Array", "Hash Table", "Union Find"], frequency: "Very High" },
  "trapped-basin-volume": { companyTags: ["Amazon", "Google", "Meta", "Microsoft", "Apple", "Goldman Sachs", "Bloomberg", "Uber"], sheets: GRIND, topics: ["Array", "Two Pointers", "Dynamic Programming", "Monotonic Stack"], frequency: "Very High" },
  "min-covering-substring": { companyTags: ["Meta", "Amazon", "Google", "Microsoft", "Airbnb", "Uber", "LinkedIn"], sheets: B75, topics: ["Hash Table", "String", "Sliding Window"], frequency: "Very High" },
  "largest-histogram-span": { companyTags: ["Google", "Amazon", "Meta", "Microsoft", "Adobe", "ByteDance"], sheets: GRIND, topics: ["Array", "Stack", "Monotonic Stack"], frequency: "High" },
  "median-two-sorted-feeds": { companyTags: ["Google", "Amazon", "Meta", "Microsoft", "Apple", "Goldman Sachs", "Uber"], sheets: TP_TOP, topics: ["Array", "Binary Search", "Divide and Conquer"], frequency: "Very High" },
  "bounded-lru-cache": { companyTags: ["Amazon", "Meta", "Google", "Microsoft", "Apple", "Netflix", "Stripe", "Uber", "LinkedIn"], sheets: GRIND, topics: ["Hash Table", "Linked List", "Design", "Doubly-Linked List"], frequency: "Very High" },
  "max-branch-path-sum": { companyTags: ["Meta", "Google", "Amazon", "Microsoft", "DoorDash", "ByteDance"], sheets: B75, topics: ["Dynamic Programming", "Tree", "Depth-First Search", "Binary Tree"], frequency: "Very High" },
  "multi-word-grid-scanner": { companyTags: ["Amazon", "Google", "Meta", "Microsoft", "Uber", "Airbnb"], sheets: B75, topics: ["Array", "String", "Backtracking", "Trie", "Matrix"], frequency: "High" },
  "running-stream-median": { companyTags: ["Amazon", "Google", "Meta", "Microsoft", "Apple", "Goldman Sachs", "Netflix"], sheets: B75, topics: ["Two Pointers", "Design", "Heap (Priority Queue)", "Data Stream"], frequency: "Very High" },
  "non-attacking-queens": { companyTags: ["Google", "Amazon", "Meta", "Microsoft", "Adobe"], sheets: NC150, topics: ["Array", "Backtracking"], frequency: "High" },
  "redundant-cluster-edge": { companyTags: ["Google", "Amazon", "Meta", "Microsoft"], sheets: NC150, topics: ["Depth-First Search", "Breadth-First Search", "Union Find", "Graph"], frequency: "High" },
  "rising-tide-grid-crossing": { companyTags: ["Google", "Amazon", "Meta", "Uber"], sheets: NC150, topics: ["Array", "Binary Search", "Depth-First Search", "Union Find", "Heap (Priority Queue)", "Shortest Path"], frequency: "Medium" },
  "longest-increasing-subseq": { companyTags: ["Google", "Amazon", "Meta", "Microsoft", "Apple", "ByteDance"], sheets: B75, topics: ["Array", "Binary Search", "Dynamic Programming"], frequency: "Very High" },
  "minimum-edit-distance": { companyTags: ["Google", "Amazon", "Meta", "Microsoft", "Adobe", "Bloomberg"], sheets: NC150, topics: ["String", "Dynamic Programming"], frequency: "Very High" },
  "partition-distinct-spans": { companyTags: ["Amazon", "Google", "Meta", "Microsoft"], sheets: NC150, topics: ["Hash Table", "Two Pointers", "String", "Greedy"], frequency: "High" },
  "peak-concurrent-rooms": { companyTags: ["Meta", "Amazon", "Google", "Microsoft", "Uber", "Bloomberg", "DoorDash"], sheets: B75, topics: ["Array", "Two Pointers", "Greedy", "Sorting", "Heap (Priority Queue)", "Intervals", "Line Sweep"], frequency: "Very High" },
  "in-place-zero-markers": { companyTags: ["Amazon", "Meta", "Google", "Microsoft", "Apple"], sheets: B75, topics: ["Array", "Hash Table", "Matrix"], frequency: "High" },
  "reverse-32bit-signature": { companyTags: ["Apple", "Amazon", "Google", "Microsoft", "Nvidia"], sheets: B75, topics: ["Divide and Conquer", "Bit Manipulation"], frequency: "Medium" },

  // Batch 4 NEW (73–90)
  "product-except-self": { companyTags: ["Amazon", "Meta", "Google", "Microsoft", "Apple", "Uber", "Stripe"], sheets: B75, topics: ["Array", "Prefix Sum"], frequency: "Very High" },
  "subarray-sum-equals-k": { companyTags: ["Meta", "Google", "Amazon", "Microsoft", "Bloomberg", "Oracle"], sheets: GRIND, topics: ["Array", "Hash Table", "Prefix Sum"], frequency: "Very High" },
  "valid-sudoku": { companyTags: ["Amazon", "Apple", "Microsoft", "Google", "Uber", "Oracle"], sheets: TP_TOP, topics: ["Array", "Hash Table", "Matrix", "Bitmask"], frequency: "High" },
  "three-sum-zero": { companyTags: ["Meta", "Amazon", "Google", "Microsoft", "Apple", "Bloomberg", "Adobe", "Uber"], sheets: B75, topics: ["Array", "Two Pointers", "Sorting"], frequency: "Very High", tpNumber: "#6" },
  "sort-colors-dutch-flag": { companyTags: ["Microsoft", "Meta", "Amazon", "Google", "Apple", "Adobe"], sheets: GRIND, topics: ["Array", "Two Pointers", "Sorting"], frequency: "High" },
  "permutation-in-string": { companyTags: ["Microsoft", "Meta", "Amazon", "Google", "ByteDance"], sheets: NC150, topics: ["Hash Table", "Two Pointers", "String", "Sliding Window"], frequency: "High" },
  "sliding-window-maximum": { companyTags: ["Google", "Amazon", "Meta", "Microsoft", "Uber", "ByteDance"], sheets: NC150, topics: ["Array", "Queue", "Sliding Window", "Heap (Priority Queue)", "Monotonic Queue"], frequency: "Very High" },
  "eval-rpn-expression": { companyTags: ["LinkedIn", "Amazon", "Google", "Meta", "Microsoft"], sheets: GRIND, topics: ["Array", "Math", "Stack"], frequency: "High" },
  "generate-balanced-parens": { companyTags: ["Meta", "Google", "Amazon", "Microsoft", "Apple", "Uber", "Bloomberg"], sheets: NC150, topics: ["String", "Dynamic Programming", "Backtracking", "Stack"], frequency: "Very High" },
  "search-2d-matrix": { companyTags: ["Amazon", "Microsoft", "Apple", "Meta", "Google", "Bloomberg"], sheets: NC150, topics: ["Array", "Binary Search", "Matrix"], frequency: "High" },
  "search-rotated-sorted": { companyTags: ["Meta", "Amazon", "Google", "Microsoft", "LinkedIn", "Apple", "Bloomberg"], sheets: B75, topics: ["Array", "Binary Search"], frequency: "Very High" },
  "remove-nth-from-end": { companyTags: ["Meta", "Amazon", "Google", "Microsoft", "Apple", "Bloomberg"], sheets: B75, topics: ["Linked List", "Two Pointers"], frequency: "Very High" },
  "validate-bst": { companyTags: ["Meta", "Amazon", "Microsoft", "Google", "Apple", "Bloomberg"], sheets: B75, topics: ["Tree", "Depth-First Search", "Binary Search Tree", "Binary Tree"], frequency: "Very High" },
  "kth-smallest-in-bst": { companyTags: ["Google", "Amazon", "Meta", "Microsoft", "Uber", "Oracle"], sheets: B75, topics: ["Tree", "Depth-First Search", "Binary Search Tree", "Binary Tree"], frequency: "High" },
  "binary-tree-diameter": { companyTags: ["Meta", "Google", "Amazon", "Microsoft", "Apple", "Bloomberg"], sheets: GRIND, topics: ["Tree", "Depth-First Search", "Binary Tree"], frequency: "Very High" },
  "house-robber-circle": { companyTags: ["Google", "Microsoft", "Amazon", "Meta", "Airbnb"], sheets: B75, topics: ["Array", "Dynamic Programming"], frequency: "High" },
  "partition-equal-subset": { companyTags: ["Meta", "Amazon", "Google", "Microsoft", "Uber"], sheets: GRIND, topics: ["Array", "Dynamic Programming"], frequency: "High" },
  "happy-number-cycle": { companyTags: ["Google", "Apple", "Airbnb", "Amazon", "Adobe"], sheets: TP_TOP, topics: ["Hash Table", "Math", "Two Pointers"], frequency: "High", tpNumber: "#1500" },
};

export function applyProblemMetadata(problem: DsaProblem): DsaProblem {
  const meta = PROBLEM_METADATA_MAP[problem.slug];
  if (!meta) return problem;
  return {
    ...problem,
    companyTags: meta.companyTags,
    sheets: meta.sheets,
    topics: meta.topics,
    frequency: meta.frequency,
    tpNumber: meta.tpNumber,
  };
}
