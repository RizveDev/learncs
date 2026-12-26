import type { DsaProblem } from "@/types/content";

export const BATCH1_TREES_GRAPHS_PROBLEMS: DsaProblem[] = [
  {
    slug: "max-hierarchy-depth",
    number: 7,
    patternId: "trees",
    difficulty: "Easy",
    rating: 1000,
    title: {
      bn: "সর্বোচ্চ হায়ারার্কি গভীরতা",
      en: "Max Hierarchy Depth",
    },
    summary: {
      bn: "লেভেল-অর্ডার অ্যারে থেকে বাইনারি ট্রি তৈরি করে রুট থেকে সবচেয়ে দূরবর্তী লিফ নোড পর্যন্ত সর্বোচ্চ গভীরতা নির্ণয় করুন।",
      en: "Build a binary tree from a level-order nullable array and return the longest root-to-leaf depth.",
    },
    statement: [
      {
        bn: "একটি অর্গানাইজেশন বা সার্ভিস হায়ারার্কিকে বাইনারি ট্রি হিসেবে প্রকাশ করা হয়েছে। ইনপুট হিসেবে লেভেল-অর্ডার অ্যারে `nodes` দেওয়া হবে, যেখানে `null` মানে ওই অবস্থানে কোনো নোড নেই।",
        en: "An organization or service hierarchy is modeled as a binary tree given as a level-order array `nodes`, where `null` represents an absent child.",
      },
      {
        bn: "রুট নোড থেকে শুরু করে সবচেয়ে নিচের লিফ নোড পর্যন্ত মোট কতটি নোড আছে (সর্বোচ্চ গভীরতা) তা রিটার্ন করুন। ট্রি ফাঁকা হলে `0` রিটার্ন করুন।",
        en: "Return the maximum depth: the number of nodes along the longest path from the root down to any leaf node. If the tree is empty, return `0`.",
      },
    ],
    examples: [
      {
        input: "nodes = [3,9,20,null,null,15,7]",
        output: "3",
        explanation: {
          bn: "রুট `3` (লেভেল 1) -> `20` (লেভেল 2) -> `15` বা `7` (লেভেল 3)। সবচেয়ে দীর্ঘ পথে ৩টি নোড।",
          en: "Root `3` (level 1) -> `20` (level 2) -> `15` or `7` (level 3), giving depth 3.",
        },
      },
      {
        input: "nodes = [1,null,2,null,3,null,4]",
        output: "4",
        explanation: {
          bn: "ট্রিটি ডানদিকে বাঁকানো (right-skewed)। তাই গভীরতা ৪।",
          en: "The tree is right-skewed like a chain of 4 nodes, so depth is 4.",
        },
      },
    ],
    constraints: [
      "0 <= nodes.length <= 10^4",
      "-10^5 <= nodes[i] <= 10^5 (or null)",
      "Level-order input represents a valid binary tree",
    ],
    hints: [
      {
        bn: "একটি নোডের গভীরতা সবসময় `1 + max(বাম সাবট্রির গভীরতা, ডান সাবট্রির গভীরতা)`।",
        en: "A node's depth is always `1 + max(depth(left), depth(right))`.",
      },
      {
        bn: "খালি নোড (`null`) এর গভীরতা `0` — এটিই রিকার্সনের বেস কেস।",
        en: "An empty child (`null`) has depth `0`, which serves as the recursion base case.",
      },
      {
        bn: "খুব গভীর (skewed) ট্রিতে রিকার্সন কল-স্ট্যাক ওভারফ্লো এড়াতে Queue দিয়ে লেভেল-অর্ডার BFS ব্যবহার করা যায়।",
        en: "On extremely skewed trees, iterative BFS with a queue avoids call-stack overflow.",
      },
    ],
    breakdown: [
      {
        bn: "লেভেল-অর্ডার অ্যারে থেকে Queue ব্যবহার করে আসল `TreeNode` (`val`, `left`, `right`) তৈরি করুন।",
        en: "Convert the level-order array into real `TreeNode` (`val`, `left`, `right`) pointers using a queue.",
      },
      {
        bn: "সাবপ্রবলেম চিহ্নিত করুন: বাম ও ডান সাবট্রির গভীরতা জানা থাকলে বর্তমান নোডের গভীরতা এক যোগ করলেই পাওয়া যায়।",
        en: "Identify the recurrence: once you know the heights of left and right subtrees, add 1 for the current node.",
      },
      {
        bn: "এজ কেস যাচাই করুন: খালি অ্যারে `[]` হলে `0`, একটি নোড `[42]` হলে `1`, এবং ডান/বাম-বাঁকানো ট্রি।",
        en: "Check edge cases: empty array `[]` returns `0`, single node `[42]` returns `1`, and skewed chains.",
      },
      {
        bn: "রিকার্সিভ DFS নাকি ইটারেটিভ BFS কোনটি উপযুক্ত তা ট্রির গভীরতা ও মেমরি বাজেট দেখে বেছে নিন।",
        en: "Decide between recursive DFS and iterative BFS based on expected tree height and width.",
      },
    ],
    approaches: [
      {
        id: "brute-all-paths",
        label: {
          bn: "সব রুট-টু-লিফ পথ সংগ্রহ",
          en: "Collect All Root-to-Leaf Paths",
        },
        badge: "Brute Force",
        intuition: {
          bn: "প্রতিটি রুট-টু-লিফ পথ পুরোপুরি কপি করে তালিকা বানিয়ে সবচেয়ে দীর্ঘ পথের দৈর্ঘ্য বের করি। এটি বোঝা সহজ কিন্তু অপ্রয়োজনীয় মেমরি খরচ করে।",
          en: "Materialize every root-to-leaf path explicitly and take the maximum length. Intuitive but wastes memory copying paths.",
        },
        steps: [
          {
            bn: "লেভেল-অর্ডার অ্যারে থেকে `TreeNode` তৈরি করুন।",
            en: "Build the `TreeNode` tree from the input array.",
          },
          {
            bn: "DFS চালিয়ে প্রতিটি লিফে পৌঁছালে বর্তমান পথের কপি সংরক্ষণ করুন।",
            en: "Run DFS, cloning the current path array whenever a leaf is reached.",
          },
          {
            bn: "সংরক্ষিত সব পথের দৈর্ঘ্যের মধ্যে সর্বোচ্চ মান রিটার্ন করুন।",
            en: "Return the maximum length among all collected paths.",
          },
        ],
        timeComplexity: "O(n * h)",
        spaceComplexity: "O(n * h)",
        timeExplain: {
          bn: "প্রতিটি লিফে পুরো পথ কপি করতে O(h) লাগে; অনেক লিফ থাকলে মোট O(n * h)।",
          en: "Copying the active path at leaves takes O(h) each, up to O(n * h) overall.",
        },
        spaceExplain: {
          bn: "সব রুট-টু-লিফ পথ মেমরিতে রাখতে O(n * h) স্পেস লাগে।",
          en: "Storing all root-to-leaf paths consumes O(n * h) extra memory.",
        },
        pros: {
          bn: "পুরো পথগুলো দেখার দরকার হলে সহজে ডিবাগ করা যায়।",
          en: "Easy to inspect when you also need the exact node paths.",
        },
        cons: {
          bn: "শুধু গভীরতা বের করতে এত কপি করা অদক্ষ।",
          en: "Huge wasted memory when only the numeric depth is required.",
        },
        code: {
          js: `function buildTree(arr) {
  if (!arr.length || arr[0] === null) return null;
  const root = { val: arr[0], left: null, right: null };
  const queue = [root];
  let i = 1;
  while (queue.length && i < arr.length) {
    const node = queue.shift();
    if (i < arr.length && arr[i] !== null) {
      node.left = { val: arr[i], left: null, right: null };
      queue.push(node.left);
    }
    i++;
    if (i < arr.length && arr[i] !== null) {
      node.right = { val: arr[i], left: null, right: null };
      queue.push(node.right);
    }
    i++;
  }
  return root;
}

function maxHierarchyDepth(nodes) {
  const root = buildTree(nodes);
  if (!root) return 0;
  const allPaths = [];
  function dfs(node, path) {
    if (!node) return;
    const next = path.concat(node.val);
    if (!node.left && !node.right) {
      allPaths.push(next);
      return;
    }
    dfs(node.left, next);
    dfs(node.right, next);
  }
  dfs(root, []);
  let best = 0;
  for (const p of allPaths) {
    if (p.length > best) best = p.length;
  }
  return best;
}`,
          csharp: `public class TreeNode {
    public int Val;
    public TreeNode? Left;
    public TreeNode? Right;
    public TreeNode(int val) { Val = val; }
}

public class Solution {
    public int MaxHierarchyDepth(TreeNode? root) {
        if (root == null) return 0;
        var allPaths = new List<List<int>>();
        void Dfs(TreeNode? node, List<int> path) {
            if (node == null) return;
            var next = new List<int>(path) { node.Val };
            if (node.Left == null && node.Right == null) {
                allPaths.Add(next);
                return;
            }
            Dfs(node.Left, next);
            Dfs(node.Right, next);
        }
        Dfs(root, new List<int>());
        int best = 0;
        foreach (var p in allPaths) best = Math.Max(best, p.Count);
        return best;
    }
}`,
          c: `typedef struct TreeNode {
    int val;
    struct TreeNode *left;
    struct TreeNode *right;
} TreeNode;

static void dfsPaths(TreeNode *node, int depth, int *best) {
    if (!node) return;
    int nextDepth = depth + 1;
    if (!node->left && !node->right) {
        if (nextDepth > *best) *best = nextDepth;
        return;
    }
    dfsPaths(node->left, nextDepth, best);
    dfsPaths(node->right, nextDepth, best);
}

int maxHierarchyDepth(TreeNode *root) {
    int best = 0;
    dfsPaths(root, 0, &best);
    return best;
}`,
          rust: `use std::cell::RefCell;
use std::rc::Rc;

#[derive(Debug)]
pub struct TreeNode {
    pub val: i32,
    pub left: Option<Rc<RefCell<TreeNode>>>,
    pub right: Option<Rc<RefCell<TreeNode>>>,
}

pub fn max_hierarchy_depth(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
    fn dfs(node: Option<Rc<RefCell<TreeNode>>>, path: Vec<i32>, best: &mut usize) {
        if let Some(rc) = node {
            let n = rc.borrow();
            let mut next = path;
            next.push(n.val);
            if n.left.is_none() && n.right.is_none() {
                *best = (*best).max(next.len());
                return;
            }
            dfs(n.left.clone(), next.clone(), best);
            dfs(n.right.clone(), next, best);
        }
    }
    let mut best = 0usize;
    dfs(root, Vec::new(), &mut best);
    best as i32
}`,
        },
      },
      {
        id: "better-bfs",
        label: {
          bn: "লেভেল-অর্ডার BFS (Queue)",
          en: "Level-Order BFS (Queue)",
        },
        badge: "Better",
        intuition: {
          bn: "এক লেভেল শেষ করে পরের লেভেলে যাই এবং প্রতিটি লেভেল শেষে `depth++` করি। এতে কোনো কল-স্ট্যাক ওভারফ্লোর ঝুঁকি থাকে না।",
          en: "Process the tree level by level with a queue, incrementing `depth` after finishing each wave. Zero recursion risk.",
        },
        steps: [
          {
            bn: "রুট না থাকলে `0` রিটার্ন করুন, না হলে রুটকে Queue-তে রাখুন।",
            en: "Return `0` if empty; otherwise enqueue the root node.",
          },
          {
            bn: "প্রতি ধাপে বর্তমান লেভেলের সাইজ `levelSize` নিন এবং ঠিক ততগুলো নোড প্রসেস করে তাদের চাইল্ড যোগ করুন।",
            en: "Snapshot `levelSize = queue.length`, dequeue exactly that many nodes, and enqueue their non-null children.",
          },
          {
            bn: "প্রতিটি লেভেল শেষ হলে `depth` ১ বাড়ান।",
            en: "Increment `depth` after each completed level.",
          },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(w)",
        timeExplain: {
          bn: "প্রতিটি নোড ঠিক একবার Queue-তে ঢোকে ও বের হয়।",
          en: "Every node is enqueued and dequeued exactly once.",
        },
        spaceExplain: {
          bn: "সর্বোচ্চ প্রস্থ `w` (পূর্ণ ট্রির নিচের স্তরে ~n/2) পরিমাণ স্পেস লাগে।",
          en: "Holds at most one level of width `w` (up to ~n/2 on a complete tree).",
        },
        pros: {
          bn: "লম্বা skewed ট্রিতেও কল-স্ট্যাক ওভারফ্লো হয় না।",
          en: "Immune to stack overflow even on deeply skewed trees.",
        },
        cons: {
          bn: "খুব চওড়া (balanced) ট্রিতে Queue বড় হয়ে যায়।",
          en: "Uses more memory than DFS on wide, balanced trees.",
        },
        code: {
          js: `function buildTree(arr) {
  if (!arr.length || arr[0] === null) return null;
  const root = { val: arr[0], left: null, right: null };
  const q = [root];
  let i = 1, head = 0;
  while (head < q.length && i < arr.length) {
    const node = q[head++];
    if (i < arr.length && arr[i] !== null) {
      node.left = { val: arr[i], left: null, right: null };
      q.push(node.left);
    }
    i++;
    if (i < arr.length && arr[i] !== null) {
      node.right = { val: arr[i], left: null, right: null };
      q.push(node.right);
    }
    i++;
  }
  return root;
}

function maxHierarchyDepth(nodes) {
  const root = buildTree(nodes);
  if (!root) return 0;
  const queue = [root];
  let head = 0;
  let depth = 0;
  while (head < queue.length) {
    const levelEnd = queue.length;
    while (head < levelEnd) {
      const node = queue[head++];
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    depth++;
  }
  return depth;
}`,
          csharp: `public int MaxHierarchyDepth(TreeNode? root) {
    if (root == null) return 0;
    var queue = new Queue<TreeNode>();
    queue.Enqueue(root);
    int depth = 0;
    while (queue.Count > 0) {
        int levelSize = queue.Count;
        for (int i = 0; i < levelSize; i++) {
            var node = queue.Dequeue();
            if (node.Left != null) queue.Enqueue(node.Left);
            if (node.Right != null) queue.Enqueue(node.Right);
        }
        depth++;
    }
    return depth;
}`,
          c: `int maxHierarchyDepth(TreeNode *root) {
    if (!root) return 0;
    TreeNode *queue[10005];
    int head = 0, tail = 0, depth = 0;
    queue[tail++] = root;
    while (head < tail) {
        int levelEnd = tail;
        while (head < levelEnd) {
            TreeNode *node = queue[head++];
            if (node->left) queue[tail++] = node->left;
            if (node->right) queue[tail++] = node->right;
        }
        depth++;
    }
    return depth;
}`,
          rust: `use std::collections::VecDeque;

pub fn max_hierarchy_depth(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
    let Some(r) = root else { return 0; };
    let mut queue = VecDeque::new();
    queue.push_back(r);
    let mut depth = 0;
    while !queue.is_empty() {
        let level_size = queue.len();
        for _ in 0..level_size {
            if let Some(rc) = queue.pop_front() {
                let n = rc.borrow();
                if let Some(l) = n.left.clone() { queue.push_back(l); }
                if let Some(ri) = n.right.clone() { queue.push_back(ri); }
            }
        }
        depth += 1;
    }
    depth
}`,
        },
      },
      {
        id: "optimal-dfs",
        label: {
          bn: "রিকার্সিভ পোস্ট-অর্ডার DFS",
          en: "Recursive Post-Order DFS",
        },
        badge: "Optimal",
        intuition: {
          bn: "প্রতিটি নোডের কাজ কেবল দুটি সাবট্রির গভীরতা জেনে `1 + max(left, right)` রিটার্ন করা — কোনো অতিরিক্ত ডেটা স্ট্রাকচারের দরকার নেই।",
          en: "Compute each subtree height recursively and return `1 + max(left, right)` — minimal, expressive, and zero heap allocations.",
        },
        steps: [
          {
            bn: "লেভেল-অর্ডার অ্যারে থেকে `TreeNode` তৈরি করুন।",
            en: "Construct the `TreeNode` tree from the input array.",
          },
          {
            bn: "বেস কেস: `node === null` হলে `0` রিটার্ন করুন।",
            en: "Base case: if `node === null`, return `0`.",
          },
          {
            bn: "রিকার্সিভভাবে `left` ও `right` গভীরতা বের করে `1 + Math.max(left, right)` রিটার্ন করুন।",
            en: "Recurse on `left` and `right`, returning `1 + Math.max(left, right)`.",
          },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(h)",
        timeExplain: {
          bn: "প্রতিটি নোড ঠিক একবার ভিজিট হয়।",
          en: "Each node is visited once in post-order.",
        },
        spaceExplain: {
          bn: "ব্যালান্সড ট্রিতে কল-স্ট্যাক মাত্র O(log n); খারাপ ক্ষেত্রে (skewed) O(n)।",
          en: "Call stack depth equals tree height `h` (`O(log n)` balanced, `O(n)` worst-case skewed).",
        },
        pros: {
          bn: "সবচেয়ে সংক্ষিপ্ত, পঠনযোগ্য এবং সাধারণ ট্রিতে ন্যূনতম মেমরি ব্যবহার করে।",
          en: "Shortest, clearest code with minimal memory on balanced trees.",
        },
        cons: {
          bn: "১০০,০০০+ নোডের একটানা skewed ট্রিতে স্ট্যাক ওভারফ্লো হতে পারে।",
          en: "Can overflow the call stack on extremely deep skewed trees.",
        },
        code: {
          js: `function buildTree(arr) {
  if (!arr.length || arr[0] === null) return null;
  const root = { val: arr[0], left: null, right: null };
  const q = [root];
  let i = 1, head = 0;
  while (head < q.length && i < arr.length) {
    const node = q[head++];
    if (i < arr.length && arr[i] !== null) {
      node.left = { val: arr[i], left: null, right: null };
      q.push(node.left);
    }
    i++;
    if (i < arr.length && arr[i] !== null) {
      node.right = { val: arr[i], left: null, right: null };
      q.push(node.right);
    }
    i++;
  }
  return root;
}

function maxHierarchyDepth(nodes) {
  const root = buildTree(nodes);
  function height(node) {
    if (!node) return 0;
    return 1 + Math.max(height(node.left), height(node.right));
  }
  return height(root);
}`,
          csharp: `public int MaxHierarchyDepth(TreeNode? root) {
    if (root == null) return 0;
    int left = MaxHierarchyDepth(root.Left);
    int right = MaxHierarchyDepth(root.Right);
    return 1 + Math.Max(left, right);
}`,
          c: `int maxHierarchyDepth(TreeNode *root) {
    if (!root) return 0;
    int left = maxHierarchyDepth(root->left);
    int right = maxHierarchyDepth(root->right);
    return 1 + (left > right ? left : right);
}`,
          rust: `pub fn max_hierarchy_depth(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
    match root {
        None => 0,
        Some(rc) => {
            let n = rc.borrow();
            let left = max_hierarchy_depth(n.left.clone());
            let right = max_hierarchy_depth(n.right.clone());
            1 + left.max(right)
        }
    }
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "ব্যালান্সড বা সাধারণ ট্রিতে Recursive DFS সবচেয়ে পরিষ্কার ও দ্রুত। যদি ইনপুট গভীর চেইন (skewed) হওয়ার সম্ভাবনা থাকে, তবে Iterative BFS বেছে নিন।",
        en: "Use Recursive DFS for clarity and minimal memory on typical trees; switch to Iterative BFS when trees might be dangerously skewed.",
      },
      rows: [
        {
          label: "All Paths",
          time: "O(n * h)",
          space: "O(n * h)",
          bestWhen: { bn: "সব পথ আউটপুট হিসেবে দরকার হলে", en: "When full root-to-leaf paths are needed" },
          verdict: { bn: "এড়িয়ে চলুন", en: "Avoid here" },
        },
        {
          label: "BFS Queue",
          time: "O(n)",
          space: "O(w)",
          bestWhen: { bn: "খুব গভীর skewed ট্রি", en: "Very deep skewed trees" },
          verdict: { bn: "স্ট্যাক-সেফ সেরা", en: "Best stack-safe" },
        },
        {
          label: "Recursive DFS",
          time: "O(n)",
          space: "O(h)",
          bestWhen: { bn: "বেশিরভাগ ইন্টারভিউ ও ব্যালান্সড ট্রি", en: "Most interviews & balanced trees" },
          verdict: { bn: "সেরা পছন্দ", en: "Recommended" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "এজ (edge) সংখ্যা আর নোড (node) সংখ্যা গুলিয়ে ফেলা — এখানে একক নোডের গভীরতা `1`, `0` নয়।",
        en: "Confusing edge count with node count — here a single-node tree has depth `1`, not `0`.",
      },
      {
        bn: "লেভেল-অর্ডার অ্যারেতে `null` চাইল্ডের জন্য ইনডেক্স বাড়াতে ভুলে যাওয়া।",
        en: "Skipping the index increment when encountering `null` children during tree construction.",
      },
      {
        bn: "JS-এ বারবার `queue.shift()` করলে সেটি O(n) হয়ে মোট BFS কে ধীর করে; হেড ইনডেক্স (`head++`) ব্যবহার করা ভালো।",
        en: "Using `queue.shift()` repeatedly in JS costs O(n) per dequeue; prefer a `head++` pointer.",
      },
    ],
    entryFn: "maxHierarchyDepth",
    starterCode: {
      js: `function buildTree(arr) {
  if (!arr.length || arr[0] === null) return null;
  const root = { val: arr[0], left: null, right: null };
  const q = [root];
  let i = 1, head = 0;
  while (head < q.length && i < arr.length) {
    const node = q[head++];
    if (i < arr.length && arr[i] !== null) {
      node.left = { val: arr[i], left: null, right: null };
      q.push(node.left);
    }
    i++;
    if (i < arr.length && arr[i] !== null) {
      node.right = { val: arr[i], left: null, right: null };
      q.push(node.right);
    }
    i++;
  }
  return root;
}

function maxHierarchyDepth(nodes) {
  const root = buildTree(nodes);
  // Write your solution using root (val, left, right)
  return 0;
}`,
      csharp: `public class TreeNode {
    public int Val;
    public TreeNode? Left;
    public TreeNode? Right;
    public TreeNode(int val) { Val = val; }
}

public class Solution {
    public int MaxHierarchyDepth(TreeNode? root) {
        // Return max node depth from root to leaf
        return 0;
    }
}`,
      c: `typedef struct TreeNode {
    int val;
    struct TreeNode *left;
    struct TreeNode *right;
} TreeNode;

int maxHierarchyDepth(TreeNode *root) {
    // Return max node depth from root to leaf
    return 0;
}`,
      rust: `use std::cell::RefCell;
use std::rc::Rc;

pub struct TreeNode {
    pub val: i32,
    pub left: Option<Rc<RefCell<TreeNode>>>,
    pub right: Option<Rc<RefCell<TreeNode>>>,
}

pub fn max_hierarchy_depth(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
    // Return max node depth from root to leaf
    0
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: "[3,9,20,null,null,15,7]",
        argsJson: "[[3,9,20,null,null,15,7]]",
        expectedJson: "3",
        explanation: { bn: "সুষম ৩-স্তরের ট্রি।", en: "Three-level tree." },
      },
      {
        id: "t2",
        inputDisplay: "[]",
        argsJson: "[[]]",
        expectedJson: "0",
        explanation: { bn: "খালি ট্রি।", en: "Empty tree." },
      },
      {
        id: "t3",
        inputDisplay: "[42]",
        argsJson: "[[42]]",
        expectedJson: "1",
        explanation: { bn: "একক নোড।", en: "Single root node." },
      },
      {
        id: "t4",
        inputDisplay: "[1,null,2,null,3,null,4]",
        argsJson: "[[1,null,2,null,3,null,4]]",
        expectedJson: "4",
        explanation: { bn: "ডান-বাঁকানো চেইন।", en: "Right-skewed chain." },
      },
      {
        id: "t5",
        inputDisplay: "[10,5,15,2,7,null,20,1]",
        argsJson: "[[10,5,15,2,7,null,20,1]]",
        expectedJson: "4",
        explanation: { bn: "বাম পাশে গভীর পাতা `1`।", en: "Deepest leaf `1` on the left." },
      },
    ],
    relatedLessonSlug: "graphs-bfs-dfs",
  },
  {
    slug: "command-prefix-index",
    number: 8,
    patternId: "tries",
    difficulty: "Medium",
    rating: 1350,
    title: {
      bn: "কমান্ড প্রিফিক্স ইনডেক্স",
      en: "Command Prefix Index",
    },
    summary: {
      bn: "Trie (Prefix Tree) তৈরি করে প্রতিটি প্রিফিক্স কোয়েরির জন্য কতটি কমান্ড শব্দ মিলে যায় তা দ্রুত গণনা করুন।",
      en: "Build a Trie over a list of command strings and return how many commands match each prefix query.",
    },
    statement: [
      {
        bn: "একটি CLI টুলের অটোকমপ্লিট ইঞ্জিনের জন্য দুটি স্ট্রিং অ্যারে দেওয়া হয়েছে: `words` (রেজিস্টার্ড কমান্ড) এবং `queries` (ব্যবহারকারীর টাইপ করা প্রিফিক্স)।",
        en: "You are building autocomplete for a CLI tool. Given an array `words` of registered commands and an array `queries` of typed prefixes:",
      },
      {
        bn: "একটি সংখ্যা অ্যারে রিটার্ন করুন, যেখানে প্রতিটি `i`-তম মান হবে `words`-এর মধ্যে কতটি শব্দ `queries[i]` দিয়ে শুরু হয়। `words`-এ ডুপ্লিকেট থাকলে প্রতিটি উপস্থিতিকে আলাদাভাবে গুনবেন। ফাঁকা প্রিফিক্স `\"\"` সব শব্দের সাথে মিলে যায়।",
        en: "Return an integer array where index `i` is the count of entries in `words` starting with `queries[i]`. Count duplicate words separately. An empty prefix `\"\"` matches every word.",
      },
    ],
    examples: [
      {
        input: 'words = ["deploy","debug","delete","build","bundle"], queries = ["de","dep","bu","x"]',
        output: "[3,1,2,0]",
        explanation: {
          bn: '"de" মেলে deploy, debug, delete (3); "dep" মেলে deploy (1); "bu" মেলে build, bundle (2); "x" কোনোটির সাথে মেলে না (0)।',
          en: '"de" matches 3 words, "dep" matches 1, "bu" matches 2, and "x" matches 0.',
        },
      },
      {
        input: 'words = ["ping","ping","pong"], queries = ["p","pi",""]',
        output: "[3,2,3]",
        explanation: {
          bn: 'ডুপ্লিকেট "ping" দুইবারই গণনা হয়েছে, আর ফাঁকা প্রিফিক্স "" তিনটি শব্দেরই প্রিফিক্স।',
          en: 'Duplicate "ping" entries are counted twice, and "" matches all 3 words.',
        },
      },
    ],
    constraints: [
      "0 <= words.length, queries.length <= 2 * 10^4",
      "0 <= words[i].length, queries[j].length <= 50",
      "Strings contain lowercase English letters a-z",
    ],
    hints: [
      {
        bn: "Trie নোডে শুধু `isEnd` রাখার বদলে একটি `count` ফিল্ড রাখুন। প্রতিটি শব্দ ইনসার্ট করার সময় অতিক্রান্ত প্রতিটি নোডে `count++` করুন।",
        en: "Store a `count` counter on every Trie node and increment it along the insertion path of each word.",
      },
      {
        bn: "কোয়েরির সময় প্রিফিক্সের অক্ষর ধরে নিচে নামুন; মাঝপথে কোনো চাইল্ড না থাকলে উত্তর `0`।",
        en: "When querying, walk down the prefix characters; if any edge is missing, the answer is `0`.",
      },
      {
        bn: "সাজানো অ্যারের ওপর বাইনারি সার্চ করেও ভালো সমাধান সম্ভব — তবে Trie প্রতিটি কোয়েরি মাত্র `O(L)` সময়ে উত্তর দেয়।",
        en: "Binary search on sorted words also works well, while a Trie answers each query strictly in `O(L)` time.",
      },
    ],
    breakdown: [
      {
        bn: "সকল শব্দকে অক্ষর-বাই-অক্ষর একটি শেয়ার্ড ট্রি (Trie) তে ঢোকান যাতে কমন প্রিফিক্স এক জায়গায় থাকে।",
        en: "Store all words character by character in a shared prefix tree (Trie).",
      },
      {
        bn: "রুটেও `count` রাখুন যাতে ফাঁকা প্রিফিক্স `\"\"` সরাসরি `words.length` রিটার্ন করে।",
        en: "Maintain `count` at the root too so the empty query `\"\"` naturally returns `words.length`.",
      },
      {
        bn: "কোয়েরি করার সময় প্রিফিক্সের শেষ নোডের `count` পড়লেই মোট ম্যাচিং শব্দের সংখ্যা পেয়ে যাবেন।",
        en: "For each query, traverse the characters and read `node.count` at the end of the prefix.",
      },
    ],
    approaches: [
      {
        id: "brute-scan",
        label: {
          bn: "প্রতি কোয়েরিতে সব শব্দ স্ক্যান",
          en: "Scan Every Word per Query",
        },
        badge: "Brute Force",
        intuition: {
          bn: "প্রতিটি প্রিফিক্স কোয়েরির জন্য `words` এর প্রতিটি শব্দ চেক করি `startsWith` দিয়ে।",
          en: "For each prefix query, iterate over all words and count how many satisfy `startsWith(query)`.",
        },
        steps: [
          {
            bn: "প্রতিটি `q` এর জন্য `count = 0` সেট করুন।",
            en: "Initialize `count = 0` for each query `q`.",
          },
          {
            bn: "সব `w` ঘুরে `w.startsWith(q)` সত্য হলে `count++` করুন।",
            en: "Loop through all `w` and increment `count` whenever `w.startsWith(q)` is true.",
          },
        ],
        timeComplexity: "O(Q * W * L)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "Q সংখ্যক কোয়েরির প্রতিটির জন্য W টি শব্দের সর্বোচ্চ L অক্ষর মিলিয়ে দেখা হয়।",
          en: "Each of Q queries checks up to W words across up to L characters.",
        },
        spaceExplain: {
          bn: "আউটপুট অ্যারে বাদে বাড়তি মেমরি লাগে না।",
          en: "Uses constant auxiliary memory excluding the output array.",
        },
        pros: {
          bn: "খুব ছোট ডেটাসেটে কোড সবচেয়ে ছোট ও দ্রুত লেখা যায়।",
          en: "Trivial to write and fast for tiny word lists.",
        },
        cons: {
          bn: "হাজার হাজার কমান্ড ও কোয়েরিতে অত্যন্ত ধীর।",
          en: "Too slow when both `words` and `queries` are large.",
        },
        code: {
          js: `function countPrefixMatches(words, queries) {
  const result = [];
  for (const q of queries) {
    let count = 0;
    for (const w of words) {
      if (w.startsWith(q)) count++;
    }
    result.push(count);
  }
  return result;
}`,
          csharp: `public int[] CountPrefixMatches(string[] words, string[] queries) {
    var result = new int[queries.Length];
    for (int i = 0; i < queries.Length; i++) {
        int count = 0;
        foreach (var w in words) {
            if (w.StartsWith(queries[i], StringComparison.Ordinal)) count++;
        }
        result[i] = count;
    }
    return result;
}`,
          c: `#include <string.h>

void countPrefixMatches(
    const char **words, int wLen,
    const char **queries, int qLen,
    int *out
) {
    for (int i = 0; i < qLen; i++) {
        size_t len = strlen(queries[i]);
        int count = 0;
        for (int j = 0; j < wLen; j++) {
            if (strncmp(words[j], queries[i], len) == 0) count++;
        }
        out[i] = count;
    }
}`,
          rust: `pub fn count_prefix_matches(words: &[String], queries: &[String]) -> Vec<i32> {
    queries
        .iter()
        .map(|q| words.iter().filter(|w| w.starts_with(q.as_str())).count() as i32)
        .collect()
}`,
        },
      },
      {
        id: "better-bsearch",
        label: {
          bn: "সর্টেড অ্যারে ও বাইনারি সার্চ",
          en: "Sorted Array + Binary Search",
        },
        badge: "Better",
        intuition: {
          bn: "`words` সর্ট করলে একই প্রিফিক্সের সব শব্দ পাশাপাশি থাকে। লোয়ার-বাউন্ড দিয়ে শুরু এবং প্রিফিক্স শেষ হওয়ার ইনডেক্স খুঁজে বিয়োগ করলেই উত্তর মেলে।",
          en: "Sorting groups words sharing a prefix contiguously. Two binary searches find the exact `[left, right)` range matching each prefix.",
        },
        steps: [
          {
            bn: "`words` এর একটি কপি লেক্সিকোগ্রাফিকালি সর্ট করুন।",
            en: "Sort a copy of `words` lexicographically.",
          },
          {
            bn: "বাইনারি সার্চে প্রথম শব্দ `w >= q` খুঁজুন (`left`)।",
            en: "Binary search for the first word `w >= q` (`left`).",
          },
          {
            bn: "একইভাবে `q + \"{\"` (`'z'` এর পরের অক্ষর) এর লোয়ার বাউন্ড (`right`) খুঁজে `right - left` রিটার্ন করুন।",
            en: "Binary search for the first word `>= q + \"{\"` (char after `'z'`) as `right` and return `right - left`.",
          },
        ],
        timeComplexity: "O((W + Q) * L * log W)",
        spaceComplexity: "O(W)",
        timeExplain: {
          bn: "সর্ট করতে O(W log W * L) এবং প্রতিটি কোয়েরিতে O(log W * L)।",
          en: "Sorting costs O(W log W * L) and each query costs O(log W * L).",
        },
        spaceExplain: {
          bn: "ইনপুট অপরিবর্তিত রাখতে একটি সর্টেড রেফারেন্স কপি রাখা হয়েছে।",
          en: "Stores a sorted copy of references to avoid mutating input.",
        },
        pros: {
          bn: "Trie-এর তুলনায় অনেক কম মেমরি খরচ ও দারুণ ক্যাশ-লোকালিটি।",
          en: "Much lower memory overhead and great CPU cache locality.",
        },
        cons: {
          bn: "নতুন শব্দ ডায়নামিকভাবে যোগ হলে আবার সর্ট করতে হয়।",
          en: "Re-sorting is expensive if words arrive dynamically online.",
        },
        code: {
          js: `function countPrefixMatches(words, queries) {
  const sorted = words.slice().sort();
  function lowerBound(target) {
    let lo = 0, hi = sorted.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (sorted[mid] < target) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  }
  return queries.map((q) => {
    if (q === "") return sorted.length;
    const left = lowerBound(q);
    const right = lowerBound(q + "{");
    return right - left;
  });
}`,
          csharp: `public int[] CountPrefixMatches(string[] words, string[] queries) {
    var sorted = (string[])words.Clone();
    Array.Sort(sorted, StringComparer.Ordinal);
    int LowerBound(string target) {
        int lo = 0, hi = sorted.Length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (string.CompareOrdinal(sorted[mid], target) < 0) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
    var result = new int[queries.Length];
    for (int i = 0; i < queries.Length; i++) {
        string q = queries[i];
        result[i] = q.Length == 0 ? sorted.Length : LowerBound(q + "{") - LowerBound(q);
    }
    return result;
}`,
          c: `#include <stdlib.h>
#include <string.h>

static int cmpStr(const void *a, const void *b) {
    return strcmp(*(const char *const *)a, *(const char *const *)b);
}

static int lowerBound(const char **arr, int n, const char *target) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (strcmp(arr[mid], target) < 0) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

void countPrefixMatches(
    const char **words, int wLen,
    const char **queries, int qLen,
    int *out
) {
    const char **sorted = malloc(sizeof(const char *) * (size_t)wLen);
    memcpy(sorted, words, sizeof(const char *) * (size_t)wLen);
    qsort(sorted, (size_t)wLen, sizeof(const char *), cmpStr);
    char upper[64];
    for (int i = 0; i < qLen; i++) {
        if (queries[i][0] == '\\0') { out[i] = wLen; continue; }
        size_t len = strlen(queries[i]);
        memcpy(upper, queries[i], len);
        upper[len] = '{';
        upper[len + 1] = '\\0';
        out[i] = lowerBound(sorted, wLen, upper) - lowerBound(sorted, wLen, queries[i]);
    }
    free(sorted);
}`,
          rust: `pub fn count_prefix_matches(words: &[String], queries: &[String]) -> Vec<i32> {
    let mut sorted: Vec<&str> = words.iter().map(|s| s.as_str()).collect();
    sorted.sort_unstable();
    queries
        .iter()
        .map(|q| {
            if q.is_empty() {
                return sorted.len() as i32;
            }
            let left = sorted.partition_point(|&w| w < q.as_str());
            let upper = format!("{q}{{");
            let right = sorted.partition_point(|&w| w < upper.as_str());
            (right - left) as i32
        })
        .collect()
}`,
        },
      },
      {
        id: "optimal-trie",
        label: {
          bn: "প্রিফিক্স-কাউন্ট Trie",
          en: "Prefix-Count Trie",
        },
        badge: "Optimal",
        intuition: {
          bn: "প্রতিটি শব্দ একবার Trie-তে ইনসার্ট করে প্রতি নোডে `count` বাড়াই। ফলে প্রতিটি কোয়েরির সময় শুধু প্রিফিক্সের দৈর্ঘ্যের (`L`) ওপর নির্ভর করে — `W` কত বড় তা কোনো ব্যাপারই না!",
          en: "Insert every word once while incrementing `count` on each visited node. Queries run purely in `O(L)`, completely independent of dictionary size `W`.",
        },
        steps: [
          {
            bn: "`{ children: new Map(), count: 0 }` গঠনসহ Trie রুট তৈরি করুন।",
            en: "Initialize a Trie root node with `children` map/array and `count = 0`.",
          },
          {
            bn: "প্রতিটি শব্দ ইনসার্ট করার সময় রুটের `count++` করে অক্ষর ধরে নিচে নেমে প্রতিটি নোডের `count++` করুন।",
            en: "For each word, increment root's `count`, walk/create child nodes per char, and increment each node's `count`.",
          },
          {
            bn: "প্রতিটি কোয়েরির জন্য প্রিফিক্স ধরে হাঁটুন; পথ না থাকলে `0`, না হলে শেষ নোডের `count` রিটার্ন করুন।",
            en: "For each query, walk the prefix characters; return `0` on a missing edge or `node.count` at the end.",
          },
        ],
        timeComplexity: "O((W + Q) * L)",
        spaceComplexity: "O(W * L)",
        timeExplain: {
          bn: "প্রতিটি শব্দের অক্ষর একবার ইনসার্ট এবং প্রতিটি কোয়েরির অক্ষর একবার পড়া হয়।",
          en: "Linear in total characters across all words and queries.",
        },
        spaceExplain: {
          bn: "সব অক্ষর আলাদা হলে সর্বোচ্চ W * L সংখ্যক Trie নোড তৈরি হতে পারে।",
          en: "Up to W * L Trie nodes when words share no prefixes.",
        },
        pros: {
          bn: "কোয়েরির সময় শব্দসংখ্যার ওপর নির্ভর করে না; নতুন কমান্ড লাইভ ইনসার্ট করা যায়।",
          en: "Query time is independent of dictionary size and supports online inserts.",
        },
        cons: {
          bn: "অনেক ছোট প্রিফিক্স মিলে না এমন শব্দ থাকলে পয়েন্টার/ম্যাপ মেমরি বেশি খরচ হয়।",
          en: "Higher pointer/node memory footprint than a sorted flat array.",
        },
        code: {
          js: `function countPrefixMatches(words, queries) {
  const root = { children: new Map(), count: 0 };

  for (const word of words) {
    let node = root;
    node.count++;
    for (let i = 0; i < word.length; i++) {
      const ch = word[i];
      let next = node.children.get(ch);
      if (!next) {
        next = { children: new Map(), count: 0 };
        node.children.set(ch, next);
      }
      node = next;
      node.count++;
    }
  }

  const out = new Array(queries.length);
  for (let i = 0; i < queries.length; i++) {
    const q = queries[i];
    let node = root;
    let found = true;
    for (let j = 0; j < q.length; j++) {
      const next = node.children.get(q[j]);
      if (!next) {
        found = false;
        break;
      }
      node = next;
    }
    out[i] = found ? node.count : 0;
  }
  return out;
}`,
          csharp: `public class TrieNode {
    public TrieNode?[] Next = new TrieNode?[26];
    public int Count;
}

public class Solution {
    public int[] CountPrefixMatches(string[] words, string[] queries) {
        var root = new TrieNode();
        foreach (var word in words) {
            var node = root;
            node.Count++;
            foreach (char ch in word) {
                int idx = ch - 'a';
                node.Next[idx] ??= new TrieNode();
                node = node.Next[idx]!;
                node.Count++;
            }
        }
        var result = new int[queries.Length];
        for (int i = 0; i < queries.Length; i++) {
            var node = root;
            bool ok = true;
            foreach (char ch in queries[i]) {
                int idx = ch - 'a';
                if (node.Next[idx] == null) { ok = false; break; }
                node = node.Next[idx]!;
            }
            result[i] = ok ? node.Count : 0;
        }
        return result;
    }
}`,
          c: `#include <stdlib.h>

typedef struct TrieNode {
    struct TrieNode *next[26];
    int count;
} TrieNode;

static TrieNode *newNode(void) {
    return calloc(1, sizeof(TrieNode));
}

static void freeTrie(TrieNode *node) {
    if (!node) return;
    for (int i = 0; i < 26; i++) freeTrie(node->next[i]);
    free(node);
}

void countPrefixMatches(
    const char **words, int wLen,
    const char **queries, int qLen,
    int *out
) {
    TrieNode *root = newNode();
    for (int i = 0; i < wLen; i++) {
        TrieNode *node = root;
        node->count++;
        for (const char *p = words[i]; *p; p++) {
            int idx = *p - 'a';
            if (!node->next[idx]) node->next[idx] = newNode();
            node = node->next[idx];
            node->count++;
        }
    }
    for (int i = 0; i < qLen; i++) {
        TrieNode *node = root;
        int ok = 1;
        for (const char *p = queries[i]; *p; p++) {
            int idx = *p - 'a';
            if (!node->next[idx]) { ok = 0; break; }
            node = node->next[idx];
        }
        out[i] = ok ? node->count : 0;
    }
    freeTrie(root);
}`,
          rust: `#[derive(Default)]
struct TrieNode {
    next: [Option<Box<TrieNode>>; 26],
    count: i32,
}

pub fn count_prefix_matches(words: &[String], queries: &[String]) -> Vec<i32> {
    let mut root = TrieNode::default();
    for word in words {
        let mut node = &mut root;
        node.count += 1;
        for b in word.bytes() {
            let idx = (b - b'a') as usize;
            node = node.next[idx].get_or_insert_with(Default::default);
            node.count += 1;
        }
    }
    queries
        .iter()
        .map(|q| {
            let mut node = &root;
            for b in q.bytes() {
                let idx = (b - b'a') as usize;
                match node.next[idx].as_deref() {
                    Some(next) => node = next,
                    None => return 0,
                }
            }
            node.count
        })
        .collect()
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "রিয়েল-টাইম অটোকমপ্লিট ও ডায়নামিক ইনসার্টের জন্য Trie সেরা। স্ট্যাটিক ডিকশনারিতে মেমরি বাঁচাতে চাইলে Sorted Array + Binary Search ব্যবহার করুন।",
        en: "Choose a Trie for real-time autocomplete and streaming inserts; choose Sorted Array + Binary Search when memory footprint matters on static dictionaries.",
      },
      rows: [
        {
          label: "Brute Scan",
          time: "O(Q*W*L)",
          space: "O(1)",
          bestWhen: { bn: "খুব ছোট তালিকা (< ৫০ শব্দ)", en: "Tiny lists (< 50 words)" },
          verdict: { bn: "বেসলাইন", en: "Baseline only" },
        },
        {
          label: "Binary Search",
          time: "O((W+Q)*L*log W)",
          space: "O(W)",
          bestWhen: { bn: "স্ট্যাটিক শব্দতালিকা ও কম মেমরি", en: "Static lists & low RAM" },
          verdict: { bn: "মেমরি-সাশ্রয়ী", en: "Memory-friendly" },
        },
        {
          label: "Prefix Trie",
          time: "O((W+Q)*L)",
          space: "O(W*L)",
          bestWhen: { bn: "বড় অটোকমপ্লিট ও লাইভ আপডেট", en: "Fast autocomplete & live updates" },
          verdict: { bn: "সেরা পছন্দ", en: "Recommended" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "ফাঁকা প্রিফিক্স `\"\"` এলে রুটের `count` না বাড়ালে ভুল করে `0` রিটার্ন করবে।",
        en: "Forgetting to increment `root.count` causes the empty prefix `\"\"` to return `0` instead of `words.length`.",
      },
      {
        bn: "শুধু `isEnd` রাখলে পুরো সাবট্রি বারবার ঘুরে গণনা করতে হয় — `count` ফিল্ড রাখাই মূল ট্রিক।",
        en: "Storing only `isEnd` forces a DFS traversal on every query; maintain `count` during insertion instead.",
      },
    ],
    entryFn: "countPrefixMatches",
    starterCode: {
      js: `function countPrefixMatches(words, queries) {
  // Build a Trie storing prefix counts and answer each query
  return [];
}`,
      csharp: `public class Solution {
    public int[] CountPrefixMatches(string[] words, string[] queries) {
        // Build a Trie storing prefix counts and answer each query
        return Array.Empty<int>();
    }
}`,
      c: `void countPrefixMatches(
    const char **words, int wLen,
    const char **queries, int qLen,
    int *out
) {
    // Build a Trie storing prefix counts and fill out[0..qLen-1]
}`,
      rust: `pub fn count_prefix_matches(words: &[String], queries: &[String]) -> Vec<i32> {
    // Build a Trie storing prefix counts and answer each query
    vec![]
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: '["deploy","debug","delete","build","bundle"], ["de","dep","bu","x"]',
        argsJson: '[["deploy","debug","delete","build","bundle"], ["de","dep","bu","x"]]',
        expectedJson: "[3,1,2,0]",
      },
      {
        id: "t2",
        inputDisplay: '["ping","ping","pong"], ["p","pi","ping",""]',
        argsJson: '[["ping","ping","pong"], ["p","pi","ping",""]]',
        expectedJson: "[3,2,2,3]",
        explanation: { bn: "ডুপ্লিকেট এবং ফাঁকা প্রিফিক্স টেস্ট।", en: "Checks duplicates and empty query." },
      },
      {
        id: "t3",
        inputDisplay: '[], ["a",""]',
        argsJson: '[[], ["a",""]]',
        expectedJson: "[0,0]",
        explanation: { bn: "খালি ডিকশনারি।", en: "Empty dictionary." },
      },
      {
        id: "t4",
        inputDisplay: '["cli","cloud","cluster"], ["cl","cloud","clouds"]',
        argsJson: '[["cli","cloud","cluster"], ["cl","cloud","clouds"]]',
        expectedJson: "[3,1,0]",
      },
      {
        id: "t5",
        inputDisplay: '["alpha"], ["a","al","alpha","alphab"]',
        argsJson: '[["alpha"], ["a","al","alpha","alphab"]]',
        expectedJson: "[1,1,1,0]",
      },
    ],
    relatedLessonSlug: "csharp-collections-namespaces",
  },
  {
    slug: "top-k-hot-keys",
    number: 9,
    patternId: "heap-pq",
    difficulty: "Medium",
    rating: 1300,
    title: {
      bn: "শীর্ষ K হট কী",
      en: "Top K Hot Keys",
    },
    summary: {
      bn: "টেলিমেট্রি অ্যারে থেকে সবচেয়ে বেশিবার আসা `k` টি কী খুঁজে বের করুন (টাই হলে ছোট মান আগে, ফলাফল ঊর্ধ্বক্রমে)।",
      en: "Return the `k` most frequent keys sorted ascending (breaking frequency ties by smaller value first).",
    },
    statement: [
      {
        bn: "একটি ক্যাশ মনিটরে রিকোয়েস্টের নিউমেরিক কীগুলোর অ্যারে `nums` এবং একটি পূর্ণসংখ্যা `k` দেওয়া হয়েছে। সবচেয়ে বেশিবার আসা `k` টি অনন্য কী বের করুন।",
        en: "A cache monitor recorded an integer array `nums` of accessed keys and an integer `k`. Find the `k` most frequent distinct keys.",
      },
      {
        bn: "দুটি কী-এর ফ্রিকোয়েন্সি সমান হলে **ছোট মানের কী-কে আগে** অগ্রাধিকার দিন। চূড়ান্ত ফলাফল অ্যারেটি **ছোট থেকে বড় (ascending)** ক্রমে রিটার্ন করুন।",
        en: "When two keys have the same frequency, **prefer the smaller value**. Return the final array of `k` keys **sorted in ascending order**.",
      },
    ],
    examples: [
      {
        input: "nums = [4,1,4,2,1,4], k = 2",
        output: "[1,4]",
        explanation: {
          bn: "ফ্রিকোয়েন্সি: 4->3, 1->2, 2->1। শীর্ষ ২টি হলো {4, 1}; ছোট থেকে বড় ক্রমে সাজালে `[1,4]`।",
          en: "Counts: 4->3, 1->2, 2->1. Top 2 are {4, 1}; sorted ascending gives `[1,4]`.",
        },
      },
      {
        input: "nums = [3,1,2,3,1,2], k = 2",
        output: "[1,2]",
        explanation: {
          bn: "সবকটির ফ্রিকোয়েন্সি ২। টাই-ব্রেক নিয়মে ছোট মান দুটি (`1` ও `2`) নির্বাচিত হবে।",
          en: "All three keys occur twice; tie-breaking picks the two smallest values: `[1,2]`.",
        },
      },
    ],
    constraints: [
      "1 <= nums.length <= 10^5",
      "-10^5 <= nums[i] <= 10^5",
      "1 <= k <= number of distinct elements in nums",
    ],
    hints: [
      {
        bn: "প্রথমে Hash Map ব্যবহার করে প্রতিটি সংখ্যার ফ্রিকোয়েন্সি গুনুন।",
        en: "First count occurrences of every value with a Hash Map.",
      },
      {
        bn: "সব ইউনিক মান সর্ট না করে `k` সাইজের Min-Heap রাখুন — সবচেয়ে দুর্বল ক্যান্ডিডেট (কম ফ্রিকোয়েন্সি, অথবা সমান ফ্রিকোয়েন্সিতে বড় মান) সবার উপরে থাকবে।",
        en: "Maintain a size-`k` Min-Heap ordered by weakest candidate first (lower count, or equal count & larger value).",
      },
      {
        bn: "বাকেট সর্টে ফ্রিকোয়েন্সি ইনডেক্সে গ্রুপ করলে `O(n)`-এর কাছাকাছি সময়ে সমাধান হয়।",
        en: "Bucket sort groups keys by frequency index `1..n` for near-linear runtime.",
      },
    ],
    breakdown: [
      {
        bn: "ফ্রিকোয়েন্সি ম্যাপ তৈরি করে সমস্যার আকার `n` থেকে অনন্য কী `u` তে নামিয়ে আনুন।",
        en: "Build a frequency map to reduce input size `n` down to `u` unique keys.",
      },
      {
        bn: "কম্পারেটর স্পষ্ট রাখুন: ভালো ক্যান্ডিডেট = বেশি ফ্রিকোয়েন্সি, টাই হলে ছোট মান।",
        en: "Define the ranking cleanly: higher count wins; on tie, smaller value wins.",
      },
      {
        bn: "শীর্ষ `k` টি কী সংগ্রহ করে আউটপুটটিকে ছোট থেকে বড় (`a - b`) সাজিয়ে রিটার্ন করুন।",
        en: "Collect the top `k` keys and sort the final array ascending.",
      },
    ],
    approaches: [
      {
        id: "brute-sort-all",
        label: {
          bn: "ম্যাপ + সব এন্ট্রি সর্ট",
          en: "Map + Sort All Entries",
        },
        badge: "Brute Force",
        intuition: {
          bn: "ফ্রিকোয়েন্সি গুনে সব অনন্য জোড়া `(val, count)` কে সর্ট করি, প্রথম `k` টি নিই, তারপর ছোট থেকে বড় সাজাই।",
          en: "Count frequencies, sort all unique `(val, count)` pairs by rank, slice the first `k`, and sort ascending.",
        },
        steps: [
          { bn: "`Map` এ প্রতিটি মানের সংখ্যা গুনুন।", en: "Tally frequencies in a hash map." },
          {
            bn: "এন্ট্রিগুলোকে `count desc, val asc` ক্রমে সর্ট করুন।",
            en: "Sort entries by `count desc`, then `val asc`.",
          },
          {
            bn: "প্রথম `k` টি কী নিয়ে ascending সর্ট করে রিটার্ন করুন।",
            en: "Take the first `k` keys and return them sorted ascending.",
          },
        ],
        timeComplexity: "O(n + u log u)",
        spaceComplexity: "O(u)",
        timeExplain: {
          bn: "ম্যাপ তৈরি O(n), সব `u` অনন্য কী সর্ট করতে O(u log u)।",
          en: "O(n) to count plus O(u log u) to sort all `u` unique entries.",
        },
        spaceExplain: {
          bn: "ফ্রিকোয়েন্সি ম্যাপ ও এন্ট্রি অ্যারেতে O(u) মেমরি।",
          en: "Stores `u` unique keys in the map and sorted array.",
        },
        pros: {
          bn: "অত্যন্ত সংক্ষিপ্ত ও ভুল হওয়ার সম্ভাবনা কম।",
          en: "Very concise and easy to verify.",
        },
        cons: {
          bn: "`k` ছোট আর `u` বিশাল হলে অপ্রয়োজনীয় পুরো সর্ট করা হয়।",
          en: "Sorts all `u` entries even when `k` is tiny.",
        },
        code: {
          js: `function topKHotKeys(nums, k) {
  const freq = new Map();
  for (const x of nums) {
    freq.set(x, (freq.get(x) || 0) + 1);
  }
  const entries = Array.from(freq.entries());
  entries.sort((a, b) => (b[1] !== a[1] ? b[1] - a[1] : a[0] - b[0]));
  return entries
    .slice(0, k)
    .map((e) => e[0])
    .sort((a, b) => a - b);
}`,
          csharp: `public int[] TopKHotKeys(int[] nums, int k) {
    var freq = new Dictionary<int, int>();
    foreach (int x in nums) freq[x] = freq.GetValueOrDefault(x) + 1;
    return freq
        .OrderByDescending(p => p.Value)
        .ThenBy(p => p.Key)
        .Take(k)
        .Select(p => p.Key)
        .OrderBy(x => x)
        .ToArray();
}`,
          c: `#include <stdlib.h>

typedef struct { int val; int cnt; } Pair;

static int cmpInt(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);
}

static int cmpPair(const void *a, const void *b) {
    const Pair *p = (const Pair *)a, *q = (const Pair *)b;
    if (p->cnt != q->cnt) return q->cnt - p->cnt;
    return (p->val > q->val) - (p->val < q->val);
}

void topKHotKeys(const int *nums, int n, int k, int *out) {
    int *copy = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) copy[i] = nums[i];
    qsort(copy, (size_t)n, sizeof(int), cmpInt);

    Pair *pairs = malloc(sizeof(Pair) * (size_t)n);
    int u = 0;
    for (int i = 0; i < n; i++) {
        if (u > 0 && pairs[u - 1].val == copy[i]) pairs[u - 1].cnt++;
        else pairs[u++] = (Pair){ copy[i], 1 };
    }
    qsort(pairs, (size_t)u, sizeof(Pair), cmpPair);
    for (int i = 0; i < k; i++) out[i] = pairs[i].val;
    qsort(out, (size_t)k, sizeof(int), cmpInt);
    free(copy);
    free(pairs);
}`,
          rust: `use std::collections::HashMap;

pub fn top_k_hot_keys(nums: &[i32], k: usize) -> Vec<i32> {
    let mut freq: HashMap<i32, usize> = HashMap::new();
    for &x in nums {
        *freq.entry(x).or_insert(0) += 1;
    }
    let mut entries: Vec<(i32, usize)> = freq.into_iter().collect();
    entries.sort_by(|a, b| b.1.cmp(&a.1).then_with(|| a.0.cmp(&b.0)));
    let mut out: Vec<i32> = entries.into_iter().take(k).map(|(v, _)| v).collect();
    out.sort_unstable();
    out
}`,
        },
      },
      {
        id: "better-min-heap",
        label: {
          bn: "সাইজ-K মিন-হিপ (Priority Queue)",
          en: "Size-K Min-Heap (Priority Queue)",
        },
        badge: "Better",
        intuition: {
          bn: "হিপের সাইজ কখনো `k`-এর বেশি হতে দিই না। সবচেয়ে দুর্বল ক্যান্ডিডেটকে (কম ফ্রিকোয়েন্সি বা সমান ফ্রিকোয়েন্সিতে বড় মান) হিপের রুটে রেখে সাথে সাথে বাদ দিই।",
          en: "Keep a bounded heap of size `k` with the weakest candidate on top (lowest count, or highest value on ties), evicting it whenever size exceeds `k`.",
        },
        steps: [
          { bn: "ফ্রিকোয়েন্সি ম্যাপ তৈরি করুন।", en: "Build the frequency map." },
          {
            bn: "প্রতিটি `(val, cnt)` মিন-হিপে পুশ করুন; সাইজ `> k` হলে টপ পপ করুন।",
            en: "Push each `(val, cnt)` into the min-heap; if size exceeds `k`, pop the weakest top.",
          },
          {
            bn: "হিপের বাকি `k` টি মান বের করে ছোট থেকে বড় সাজিয়ে রিটার্ন করুন।",
            en: "Extract the remaining `k` values and sort ascending.",
          },
        ],
        timeComplexity: "O(n + u log k)",
        spaceComplexity: "O(u)",
        timeExplain: {
          bn: "হিপ অপারেশন O(log k) হওয়ায় `k << u` হলে বিশাল গতি লাভ হয়।",
          en: "Each heap push/pop costs O(log k), much faster than sorting when `k << u`.",
        },
        spaceExplain: {
          bn: "ফ্রিকোয়েন্সি ম্যাপ O(u) এবং হিপ O(k)।",
          en: "O(u) for the map and O(k) for the bounded heap.",
        },
        pros: {
          bn: "বড় স্ট্রিম বা `k` ছোট হলে সেরা হিপ-ভিত্তিক সমাধান।",
          en: "Classic interview solution ideal when `k << u`.",
        },
        cons: {
          bn: "JavaScript-এ বিল্ট-ইন Heap না থাকায় নিজে লিখতে হয়।",
          en: "Requires writing a small binary heap in JS since there is no built-in one.",
        },
        code: {
          js: `function topKHotKeys(nums, k) {
  const freq = new Map();
  for (const x of nums) freq.set(x, (freq.get(x) || 0) + 1);

  // Weakest element comes first: lower count, or same count and LARGER value
  const heap = [];
  function weaker(a, b) {
    if (a[1] !== b[1]) return a[1] < b[1];
    return a[0] > b[0];
  }
  function push(item) {
    heap.push(item);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (!weaker(heap[i], heap[p])) break;
      [heap[i], heap[p]] = [heap[p], heap[i]];
      i = p;
    }
  }
  function pop() {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length > 0) {
      heap[0] = last;
      let i = 0;
      while (true) {
        let best = i;
        const l = 2 * i + 1, r = 2 * i + 2;
        if (l < heap.length && weaker(heap[l], heap[best])) best = l;
        if (r < heap.length && weaker(heap[r], heap[best])) best = r;
        if (best === i) break;
        [heap[i], heap[best]] = [heap[best], heap[i]];
        i = best;
      }
    }
    return top;
  }

  for (const entry of freq.entries()) {
    push(entry);
    if (heap.length > k) pop();
  }
  return heap.map((e) => e[0]).sort((a, b) => a - b);
}`,
          csharp: `public int[] TopKHotKeys(int[] nums, int k) {
    var freq = new Dictionary<int, int>();
    foreach (int x in nums) freq[x] = freq.GetValueOrDefault(x) + 1;

    var pq = new PriorityQueue<int, (int cnt, int negVal)>();
    foreach (var (val, cnt) in freq) {
        // Weakest candidate gets smallest priority key: (low cnt, high val)
        pq.Enqueue(val, (cnt, -val));
        if (pq.Count > k) pq.Dequeue();
    }
    var result = new int[pq.Count];
    for (int i = 0; i < result.Length; i++) result[i] = pq.Dequeue();
    Array.Sort(result);
    return result;
}`,
          c: `#include <stdlib.h>

typedef struct { int val; int cnt; } Pair;

static int weaker(Pair a, Pair b) {
    if (a.cnt != b.cnt) return a.cnt < b.cnt;
    return a.val > b.val;
}

static void heapPush(Pair *h, int *sz, Pair x) {
    int i = (*sz)++;
    h[i] = x;
    while (i > 0) {
        int p = (i - 1) / 2;
        if (!weaker(h[i], h[p])) break;
        Pair t = h[i]; h[i] = h[p]; h[p] = t;
        i = p;
    }
}

static void heapPop(Pair *h, int *sz) {
    h[0] = h[--(*sz)];
    int i = 0;
    for (;;) {
        int best = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < *sz && weaker(h[l], h[best])) best = l;
        if (r < *sz && weaker(h[r], h[best])) best = r;
        if (best == i) break;
        Pair t = h[i]; h[i] = h[best]; h[best] = t;
        i = best;
    }
}

static int cmpInt(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);
}

void topKHotKeys(const int *nums, int n, int k, int *out) {
    int *copy = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) copy[i] = nums[i];
    qsort(copy, (size_t)n, sizeof(int), cmpInt);

    Pair *heap = malloc(sizeof(Pair) * (size_t)(k + 2));
    int sz = 0, i = 0;
    while (i < n) {
        int j = i;
        while (j < n && copy[j] == copy[i]) j++;
        heapPush(heap, &sz, (Pair){ copy[i], j - i });
        if (sz > k) heapPop(heap, &sz);
        i = j;
    }
    for (int t = 0; t < k; t++) out[t] = heap[t].val;
    qsort(out, (size_t)k, sizeof(int), cmpInt);
    free(copy);
    free(heap);
}`,
          rust: `use std::cmp::Reverse;
use std::collections::{BinaryHeap, HashMap};

pub fn top_k_hot_keys(nums: &[i32], k: usize) -> Vec<i32> {
    let mut freq: HashMap<i32, usize> = HashMap::new();
    for &x in nums {
        *freq.entry(x).or_insert(0) += 1;
    }
    // Min-heap by count, max-by value on ties (evict weakest first)
    let mut heap: BinaryHeap<(Reverse<usize>, i32)> = BinaryHeap::new();
    for (val, cnt) in freq {
        heap.push((Reverse(cnt), val));
        if heap.len() > k {
            heap.pop();
        }
    }
    let mut out: Vec<i32> = heap.into_iter().map(|(_, v)| v).collect();
    out.sort_unstable();
    out
}`,
        },
      },
      {
        id: "optimal-bucket",
        label: {
          bn: "ফ্রিকোয়েন্সি বাকেট সর্ট",
          en: "Frequency Bucket Sort",
        },
        badge: "Optimal",
        intuition: {
          bn: "কোনো সংখ্যার ফ্রিকোয়েন্সি কখনো `nums.length`-এর বেশি হতে পারে না। তাই ফ্রিকোয়েন্সিকেই ইনডেক্স ধরে বাকেটে রাখলে বড় থেকে ছোট স্ক্যান করে সরাসরি শীর্ষ `k` পাওয়া যায়।",
          en: "Since no frequency can exceed `nums.length`, index an array of buckets by frequency and walk downward from the highest bucket.",
        },
        steps: [
          { bn: "ফ্রিকোয়েন্সি ম্যাপ তৈরি করুন।", en: "Count frequencies in a hash map." },
          {
            bn: "`buckets[cnt].push(val)` করে `1..nums.length` বাকেটে সাজান।",
            en: "Place each key into `buckets[cnt]`.",
          },
          {
            bn: "সবচেয়ে উঁচু বাকেট থেকে নিচে আসুন; কোনো বাকেটে একাধিক মান থাকলে টাই-ব্রেকের জন্য বাকেটটি ascending সর্ট করুন এবং `k` টি নিন।",
            en: "Walk buckets from high to low, sorting a bucket ascending only when needed to honor the tie-break rule, until `k` keys are gathered.",
          },
          {
            bn: "ফলাফল অ্যারেটি ascending সর্ট করে রিটার্ন করুন।",
            en: "Sort the collected `k` keys ascending and return.",
          },
        ],
        timeComplexity: "O(n) avg",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "সাধারণ ক্ষেত্রে বাকেট সর্ট O(n); সব মান একই ফ্রিকোয়েন্সির হলে কেবল টাই-ব্রেক সর্ট লাগে।",
          en: "Linear O(n) in typical distributions; only tied boundary buckets require sorting.",
        },
        spaceExplain: {
          bn: "`n + 1` সাইজের বাকেট অ্যারে লাগে।",
          en: "Allocates an array of `n + 1` buckets.",
        },
        pros: {
          bn: "খুব বড় ডেটাসেটে সাধারণত হিপ বা পুরো সর্টের চেয়েও দ্রুত।",
          en: "Fastest in practice when frequencies are spread out.",
        },
        cons: {
          bn: "`nums` বিশাল কিন্তু ইউনিক মান কম হলে ফাঁকা বাকেট মেমরি নেয়।",
          en: "Allocates sparse empty buckets when `nums` is huge with few distinct values.",
        },
        code: {
          js: `function topKHotKeys(nums, k) {
  const freq = new Map();
  for (const x of nums) freq.set(x, (freq.get(x) || 0) + 1);

  const buckets = Array.from({ length: nums.length + 1 }, () => []);
  for (const [val, cnt] of freq.entries()) {
    buckets[cnt].push(val);
  }

  const picked = [];
  for (let c = buckets.length - 1; c >= 1 && picked.length < k; c--) {
    const group = buckets[c];
    if (!group.length) continue;
    if (group.length > k - picked.length) {
      group.sort((a, b) => a - b);
    }
    for (const v of group) {
      picked.push(v);
      if (picked.length === k) break;
    }
  }
  return picked.sort((a, b) => a - b);
}`,
          csharp: `public int[] TopKHotKeys(int[] nums, int k) {
    var freq = new Dictionary<int, int>();
    foreach (int x in nums) freq[x] = freq.GetValueOrDefault(x) + 1;

    var buckets = new List<int>?[nums.Length + 1];
    foreach (var (val, cnt) in freq) {
        buckets[cnt] ??= new List<int>();
        buckets[cnt]!.Add(val);
    }
    var picked = new List<int>(k);
    for (int c = buckets.Length - 1; c >= 1 && picked.Count < k; c--) {
        var group = buckets[c];
        if (group == null) continue;
        if (group.Count > k - picked.Count) group.Sort();
        foreach (int v in group) {
            picked.Add(v);
            if (picked.Count == k) break;
        }
    }
    picked.Sort();
    return picked.ToArray();
}`,
          c: `#include <stdlib.h>

static int cmpInt(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);
}

void topKHotKeys(const int *nums, int n, int k, int *out) {
    int *copy = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) copy[i] = nums[i];
    qsort(copy, (size_t)n, sizeof(int), cmpInt);

    int *bCount = calloc((size_t)(n + 1), sizeof(int));
    int *vals = malloc(sizeof(int) * (size_t)n);
    int *cnts = malloc(sizeof(int) * (size_t)n);
    int u = 0;
    for (int i = 0; i < n; ) {
        int j = i;
        while (j < n && copy[j] == copy[i]) j++;
        vals[u] = copy[i];
        cnts[u] = j - i;
        bCount[j - i]++;
        u++;
        i = j;
    }

    int *offset = calloc((size_t)(n + 2), sizeof(int));
    for (int c = 1; c <= n; c++) offset[c + 1] = offset[c] + bCount[c];
    int *buckets = malloc(sizeof(int) * (size_t)u);
    int *cursor = malloc(sizeof(int) * (size_t)(n + 1));
    for (int c = 0; c <= n; c++) cursor[c] = offset[c];
    for (int i = 0; i < u; i++) buckets[cursor[cnts[i]]++] = vals[i];

    int picked = 0;
    for (int c = n; c >= 1 && picked < k; c--) {
        int sz = bCount[c];
        if (sz == 0) continue;
        // vals[] is already sorted ascending, so each bucket stays ascending!
        for (int j = 0; j < sz && picked < k; j++) {
            out[picked++] = buckets[offset[c] + j];
        }
    }
    qsort(out, (size_t)k, sizeof(int), cmpInt);
    free(copy); free(bCount); free(vals); free(cnts);
    free(offset); free(buckets); free(cursor);
}`,
          rust: `use std::collections::HashMap;

pub fn top_k_hot_keys(nums: &[i32], k: usize) -> Vec<i32> {
    let mut freq: HashMap<i32, usize> = HashMap::new();
    for &x in nums {
        *freq.entry(x).or_insert(0) += 1;
    }
    let mut buckets: Vec<Vec<i32>> = vec![Vec::new(); nums.len() + 1];
    for (val, cnt) in freq {
        buckets[cnt].push(val);
    }
    let mut picked = Vec::with_capacity(k);
    for group in buckets.iter_mut().rev() {
        if group.is_empty() {
            continue;
        }
        if group.len() > k - picked.len() {
            group.sort_unstable();
        }
        for &v in group.iter() {
            picked.push(v);
            if picked.len() == k {
                break;
            }
        }
        if picked.len() == k {
            break;
        }
    }
    picked.sort_unstable();
    picked
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "`k` ছোট হলে Min-Heap সবচেয়ে ব্যালান্সড; ফ্রিকোয়েন্সি রেঞ্জ সীমিত ও বড় হলে Bucket Sort প্রায় লিনিয়ার গতি দেয়।",
        en: "Use a size-`k` Min-Heap when `k` is small compared to unique keys; use Bucket Sort for near-linear speed on large inputs.",
      },
      rows: [
        {
          label: "Sort All",
          time: "O(n + u log u)",
          space: "O(u)",
          bestWhen: { bn: "ছোট ইনপুট বা দ্রুত প্রোটোটাইপ", en: "Small inputs / quick baseline" },
          verdict: { bn: "সহজ", en: "Simple" },
        },
        {
          label: "Size-K Min-Heap",
          time: "O(n + u log k)",
          space: "O(u)",
          bestWhen: { bn: "`k << u` ইন্টারভিউ প্রশ্ন", en: "Classic interviews with `k << u`" },
          verdict: { bn: "সেরা হিপ", en: "Best heap" },
        },
        {
          label: "Bucket Sort",
          time: "O(n) avg",
          space: "O(n)",
          bestWhen: { bn: "সর্বাধিক থ্রুপুট", en: "Maximum throughput" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "হিপে টাই-ব্রেক উল্টে দেওয়া — Min-Heap এ দুর্বল (কম count বা **বড় val**) উপরে থাকতে হবে যাতে সেটি বাদ পড়ে।",
        en: "Reversing the tie-break in the min-heap — higher values must be evicted before lower values when counts tie.",
      },
      {
        bn: "JS-এ `Array.prototype.sort()` ডিফল্টভাবে স্ট্রিং হিসেবে সর্ট করে (`[10, 2]`), তাই সবসময় `(a, b) => a - b` দিন।",
        en: "JS `.sort()` sorts lexicographically by default (`[10, 2]`); always supply `(a, b) => a - b` for numbers.",
      },
    ],
    entryFn: "topKHotKeys",
    starterCode: {
      js: `function topKHotKeys(nums, k) {
  // Return top k most frequent elements sorted ascending
  // Tie-break: smaller value first
  return [];
}`,
      csharp: `public class Solution {
    public int[] TopKHotKeys(int[] nums, int k) {
        return Array.Empty<int>();
    }
}`,
      c: `void topKHotKeys(const int *nums, int n, int k, int *out) {
    // Fill out[0..k-1] with top k frequent values sorted ascending
}`,
      rust: `pub fn top_k_hot_keys(nums: &[i32], k: usize) -> Vec<i32> {
    vec![]
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: "[4,1,4,2,1,4], k = 2",
        argsJson: "[[4,1,4,2,1,4], 2]",
        expectedJson: "[1,4]",
      },
      {
        id: "t2",
        inputDisplay: "[9], k = 1",
        argsJson: "[[9], 1]",
        expectedJson: "[9]",
      },
      {
        id: "t3",
        inputDisplay: "[3,1,2,3,1,2], k = 2",
        argsJson: "[[3,1,2,3,1,2], 2]",
        expectedJson: "[1,2]",
        explanation: { bn: "সমান ফ্রিকোয়েন্সিতে ছোট মানগুলো নির্বাচিত।", en: "Tie-break chooses smaller values." },
      },
      {
        id: "t4",
        inputDisplay: "[5,5,5,2,2,8,8,8,1], k = 2",
        argsJson: "[[5,5,5,2,2,8,8,8,1], 2]",
        expectedJson: "[5,8]",
      },
      {
        id: "t5",
        inputDisplay: "[-2,-2,-2,0,0,7], k = 1",
        argsJson: "[[-2,-2,-2,0,0,7], 1]",
        expectedJson: "[-2]",
        explanation: { bn: "ঋণাত্মক কী টেস্ট।", en: "Handles negative keys." },
      },
    ],
    relatedLessonSlug: "csharp-collections-namespaces",
  },
  {
    slug: "power-set-flags",
    number: 10,
    patternId: "backtracking",
    difficulty: "Medium",
    rating: 1400,
    title: {
      bn: "পাওয়ার সেট ফিচার ফ্ল্যাগ",
      en: "Power Set Flags",
    },
    summary: {
      bn: "অনন্য ও সাজানো ফিচার ফ্ল্যাগ তালিকা থেকে সব সম্ভাব্য সাবসেট (কনফিগারেশন) নির্ধারিত ক্যানোনিকাল ক্রমে জেনারেট করুন।",
      en: "Generate every possible subset of distinct sorted feature flags in canonical length-then-lexicographical order.",
    },
    statement: [
      {
        bn: "একটি এক্সপেরিমেন্ট সিস্টেমে `nums` হলো অনন্য ও ছোট থেকে বড় সাজানো নিউমেরিক ফিচার ফ্ল্যাগ আইডির তালিকা। কোনো ফ্ল্যাগ চালু বা বন্ধ রেখে মোট `2^n` টি কনফিগারেশন তৈরি করা যায়।",
        en: "An experiment framework takes distinct sorted integer flag IDs `nums`. Each flag can be turned on or off, creating `2^n` total configurations.",
      },
      {
        bn: "নির্ধারিত **ক্যানোনিকাল ক্রমে** সব সাবসেট রিটার্ন করুন:\n1. প্রতিটি সাবসেটের ভেতরের মান **ছোট থেকে বড়** (ascending) থাকবে।\n2. বাইরের অ্যারেটি প্রথমে **দৈর্ঘ্য অনুযায়ী ছোট থেকে বড়** (length ascending), এবং একই দৈর্ঘ্য হলে **লেক্সিকোগ্রাফিক ক্রমে** (প্রথম ভিন্ন মানটি ছোট হলে আগে) সাজানো থাকবে।",
        en: "Return all subsets in this exact **canonical order**:\n1. Each subset is sorted **ascending** internally.\n2. The outer array is sorted by **length ascending**, and ties are broken **lexicographically** (element by element ascending).",
      },
    ],
    examples: [
      {
        input: "nums = [1,2,3]",
        output: "[[],[1],[2],[3],[1,2],[1,3],[2,3],[1,2,3]]",
        explanation: {
          bn: "প্রথমে ০-দৈর্ঘ্যের `[]`, এরপর ১-দৈর্ঘ্যের `[1],[2],[3]`, তারপর ২-দৈর্ঘ্যের `[1,2],[1,3],[2,3]`, শেষে `[1,2,3]`।",
          en: "Length 0 (`[]`), then length 1 (`[1],[2],[3]`), length 2 (`[1,2],[1,3],[2,3]`), and length 3 (`[1,2,3]`).",
        },
      },
      {
        input: "nums = [1,2]",
        output: "[[],[1],[2],[1,2]]",
        explanation: {
          bn: "মোট 2^2 = 4 টি সাবসেট নির্ধারিত ক্রমে।",
          en: "All 2^2 = 4 subsets in canonical order.",
        },
      },
    ],
    constraints: [
      "0 <= nums.length <= 10",
      "-100 <= nums[i] <= 100",
      "All values in nums are distinct and sorted ascending",
    ],
    hints: [
      {
        bn: "প্রতিটি উপাদানের জন্য দুটি সিদ্ধান্ত: হয় এটিকে বর্তমান সাবসেটে নিন, না হয় বাদ দিন।",
        en: "At each element make a binary choice: include it or skip it.",
      },
      {
        bn: "ব্যাকট্র্যাকিংয়ে `path.push(nums[i])`, রিকার্সন, তারপর `path.pop()` করলে নতুন অ্যারে বারবার কপি করা লাগে না।",
        en: "Reuse a single `path` buffer via `push`, recurse, then `pop` — cloning only when recording a subset.",
      },
      {
        bn: "আউটপুট মিলিয়ে দেখতে শেষে `length` এবং এলিমেন্ট-বাই-এলিমেন্ট কম্পারেটর দিয়ে সর্ট করুন।",
        en: "Apply the canonical comparator (length first, then element-by-element) before returning.",
      },
    ],
    breakdown: [
      {
        bn: "আউটপুট স্পেসের আকার `2^n`, তাই `n <= 10` (সর্বোচ্চ ১০২৪টি সাবসেট)।",
        en: "Output size is `2^n`, which is why constraints keep `n <= 10` (at most 1024 subsets).",
      },
      {
        bn: "সঠিক ক্যানোনিকাল ক্রম নিশ্চিত করতে ছোট হেল্পার কম্পারেটর লিখে নিন।",
        en: "Write a clean helper comparator for length-then-lexicographical order.",
      },
      {
        bn: "ব্যাকট্র্যাকিং, বিটমাস্ক বা ইটারেটিভ — যেকোনো পদ্ধতিতে সব `2^n` সাবসেট তৈরি করে কম্পারেটর দিয়ে সাজান।",
        en: "Generate all `2^n` subsets via backtracking, bitmask, or iteration, then sort canonically.",
      },
    ],
    approaches: [
      {
        id: "brute-bitmask",
        label: {
          bn: "বিটমাস্ক এনুমারেশন",
          en: "Bitmask Enumeration",
        },
        badge: "Brute Force",
        intuition: {
          bn: "`0` থেকে `2^n - 1` পর্যন্ত প্রতিটি পূর্ণসংখ্যার বিট বলে দেয় কোন ফ্ল্যাগটি চালু (`1`) এবং কোনটি বন্ধ (`0`)।",
          en: "Each integer mask from `0` to `2^n - 1` directly encodes which flags are enabled (`1`) or disabled (`0`).",
        },
        steps: [
          { bn: "`total = 1 << n` হিসাব করুন।", en: "Compute `total = 1 << n`." },
          {
            bn: "প্রতিটি `mask` এর জন্য `bit i` চালু থাকলে `nums[i]` সাবসেটে যোগ করুন।",
            en: "For each `mask`, include `nums[i]` whenever bit `i` is set.",
          },
          {
            bn: "সাবসেটগুলোকে ক্যানোনিকাল ক্রমে সর্ট করে রিটার্ন করুন।",
            en: "Sort the resulting array in canonical length-then-lex order.",
          },
        ],
        timeComplexity: "O(n * 2^n)",
        spaceComplexity: "O(n * 2^n)",
        timeExplain: {
          bn: "`2^n` মাস্কের প্রতিটিতে `n` টি বিট পরীক্ষা করা হয়।",
          en: "Checks `n` bits across each of `2^n` masks (plus sorting `2^n` subsets).",
        },
        spaceExplain: {
          bn: "সব `2^n` সাবসেট সংরক্ষণে O(n * 2^n) আউটপুট স্পেস লাগে।",
          en: "Output itself stores `n * 2^(n-1)` elements.",
        },
        pros: {
          bn: "কোনো রিকার্সন নেই, লজিক একদম সরল।",
          en: "Zero recursion overhead and crystal-clear bit mapping.",
        },
        cons: {
          bn: "সবসময় পুরো `n` বিট পরীক্ষা করতে হয় এবং ক্যানোনিকাল অর্ডারে আলাদা সর্ট লাগে।",
          en: "Inspects all `n` bits per mask and needs a final sort for canonical order.",
        },
        code: {
          js: `function compareSubsets(a, b) {
  if (a.length !== b.length) return a.length - b.length;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return a[i] - b[i];
  }
  return 0;
}

function powerSetFlags(nums) {
  const n = nums.length;
  const total = 1 << n;
  const res = [];
  for (let mask = 0; mask < total; mask++) {
    const sub = [];
    for (let i = 0; i < n; i++) {
      if ((mask & (1 << i)) !== 0) sub.push(nums[i]);
    }
    res.push(sub);
  }
  res.sort(compareSubsets);
  return res;
}`,
          csharp: `public List<List<int>> PowerSetFlags(int[] nums) {
    int n = nums.Length;
    int total = 1 << n;
    var res = new List<List<int>>(total);
    for (int mask = 0; mask < total; mask++) {
        var sub = new List<int>();
        for (int i = 0; i < n; i++) {
            if ((mask & (1 << i)) != 0) sub.Add(nums[i]);
        }
        res.Add(sub);
    }
    res.Sort((a, b) => {
        if (a.Count != b.Count) return a.Count.CompareTo(b.Count);
        for (int i = 0; i < a.Count; i++) {
            int cmp = a[i].CompareTo(b[i]);
            if (cmp != 0) return cmp;
        }
        return 0;
    });
    return res;
}`,
          c: `#include <stdlib.h>

typedef struct { int *data; int len; } Subset;

static int cmpSub(const void *a, const void *b) {
    const Subset *x = (const Subset *)a, *y = (const Subset *)b;
    if (x->len != y->len) return x->len - y->len;
    for (int i = 0; i < x->len; i++) {
        if (x->data[i] != y->data[i]) return x->data[i] - y->data[i];
    }
    return 0;
}

Subset *powerSetFlags(const int *nums, int n, int *outCount) {
    int total = 1 << n;
    *outCount = total;
    Subset *res = malloc(sizeof(Subset) * (size_t)total);
    for (int mask = 0; mask < total; mask++) {
        int len = 0;
        for (int i = 0; i < n; i++) if (mask & (1 << i)) len++;
        res[mask].len = len;
        res[mask].data = len ? malloc(sizeof(int) * (size_t)len) : NULL;
        int pos = 0;
        for (int i = 0; i < n; i++) if (mask & (1 << i)) res[mask].data[pos++] = nums[i];
    }
    qsort(res, (size_t)total, sizeof(Subset), cmpSub);
    return res;
}`,
          rust: `pub fn power_set_flags(nums: &[i32]) -> Vec<Vec<i32>> {
    let n = nums.len();
    let total = 1usize << n;
    let mut res = Vec::with_capacity(total);
    for mask in 0..total {
        let mut sub = Vec::new();
        for (i, &val) in nums.iter().enumerate() {
            if (mask & (1 << i)) != 0 {
                sub.push(val);
            }
        }
        res.push(sub);
    }
    res.sort_by(|a, b| a.len().cmp(&b.len()).then_with(|| a.cmp(b)));
    res
}`,
        },
      },
      {
        id: "optimal-backtracking",
        label: {
          bn: "ব্যাকট্র্যাকিং DFS (টার্গেট-দৈর্ঘ্য)",
          en: "Backtracking DFS (Exact Canonical Order)",
        },
        badge: "Optimal",
        intuition: {
          bn: "টার্গেট দৈর্ঘ্য `k = 0..n` এর জন্য ব্যাকট্র্যাক করলে সাবসেটগুলো **কোনো অতিরিক্ত সর্ট ছাড়াই** সরাসরি ক্যানোনিকাল (দৈর্ঘ্য ও লেক্সিকোগ্রাফিক) ক্রমে তৈরি হয়!",
          en: "Backtracking for each target size `k = 0..n` emits every subset **directly in canonical length-then-lexicographical order** with zero post-sorting!",
        },
        steps: [
          {
            bn: "`targetLen = 0` থেকে `nums.length` পর্যন্ত লুপ চালান।",
            en: "Loop `targetLen` from `0` to `nums.length`.",
          },
          {
            bn: "ব্যাকট্র্যাক ফাংশন `dfs(start, path)`: যদি `path.length === targetLen` হয়, `path.slice()` রেজাল্টে পুশ করুন।",
            en: "In `dfs(start, path)`, push `path.slice()` as soon as `path.length === targetLen`.",
          },
          {
            bn: "যথেষ্ট উপাদান বাকি না থাকলে প্রুনিং (`nums.length - i >= remaining`) করে শাখা ছোট করুন।",
            en: "Prune branches early when fewer than `remaining` elements left (`i <= nums.length - remaining`).",
          },
        ],
        timeComplexity: "O(n * 2^n)",
        spaceComplexity: "O(n) aux",
        timeExplain: {
          bn: "প্রতিটি সাবসেট ঠিক একবার তৈরি হয় এবং কোনো O(2^n log 2^n) পোস্ট-সর্ট লাগে না।",
          en: "Each subset is emitted once in final order with no extra sorting pass.",
        },
        spaceExplain: {
          bn: "আউটপুট বাদে শুধু রিকার্সন স্ট্যাক ও বর্তমান `path` বাফারে O(n) স্পেস।",
          en: "Only O(n) auxiliary space for the recursion stack and active `path` buffer.",
        },
        pros: {
          bn: "পোস্ট-সর্ট বাদ যায়, প্রুনিংয়ে অপ্রয়োজনীয় কল কমে, এবং প্রকৃত ব্যাকট্র্যাকিং প্যাটার্ন শেখায়।",
          en: "Eliminates post-sorting, prunes dead branches, and demonstrates idiomatic backtracking.",
        },
        cons: {
          bn: "রিকার্সনের কারণে `n > 20` হলে আউটপুট সাইজ নিজেই মেমরি সীমা ছাড়িয়ে যাবে (যেকোনো পদ্ধতিতেই)।",
          en: "Exponential output size naturally limits `n` under any algorithm.",
        },
        code: {
          js: `function powerSetFlags(nums) {
  const result = [];
  const path = [];
  const n = nums.length;

  function dfs(start, remaining) {
    if (remaining === 0) {
      result.push(path.slice());
      return;
    }
    const limit = n - remaining;
    for (let i = start; i <= limit; i++) {
      path.push(nums[i]);
      dfs(i + 1, remaining - 1);
      path.pop();
    }
  }

  for (let size = 0; size <= n; size++) {
    dfs(0, size);
  }
  return result;
}`,
          csharp: `public List<List<int>> PowerSetFlags(int[] nums) {
    var result = new List<List<int>>(1 << nums.Length);
    var path = new List<int>();

    void Dfs(int start, int remaining) {
        if (remaining == 0) {
            result.Add(new List<int>(path));
            return;
        }
        int limit = nums.Length - remaining;
        for (int i = start; i <= limit; i++) {
            path.Add(nums[i]);
            Dfs(i + 1, remaining - 1);
            path.RemoveAt(path.Count - 1);
        }
    }

    for (int size = 0; size <= nums.Length; size++) {
        Dfs(0, size);
    }
    return result;
}`,
          c: `#include <stdlib.h>
#include <string.h>

typedef struct { int *data; int len; } Subset;

static void dfs(
    const int *nums, int n, int start, int remaining,
    int *path, int depth, Subset *out, int *outIdx
) {
    if (remaining == 0) {
        Subset s;
        s.len = depth;
        s.data = depth ? malloc(sizeof(int) * (size_t)depth) : NULL;
        if (depth) memcpy(s.data, path, sizeof(int) * (size_t)depth);
        out[(*outIdx)++] = s;
        return;
    }
    int limit = n - remaining;
    for (int i = start; i <= limit; i++) {
        path[depth] = nums[i];
        dfs(nums, n, i + 1, remaining - 1, path, depth + 1, out, outIdx);
    }
}

Subset *powerSetFlags(const int *nums, int n, int *outCount) {
    int total = 1 << n;
    *outCount = total;
    Subset *out = malloc(sizeof(Subset) * (size_t)total);
    int *path = malloc(sizeof(int) * (size_t)(n + 1));
    int idx = 0;
    for (int size = 0; size <= n; size++) {
        dfs(nums, n, 0, size, path, 0, out, &idx);
    }
    free(path);
    return out;
}`,
          rust: `pub fn power_set_flags(nums: &[i32]) -> Vec<Vec<i32>> {
    fn dfs(nums: &[i32], start: usize, remaining: usize, path: &mut Vec<i32>, out: &mut Vec<Vec<i32>>) {
        if remaining == 0 {
            out.push(path.clone());
            return;
        }
        let limit = nums.len() - remaining;
        for i in start..=limit {
            path.push(nums[i]);
            dfs(nums, i + 1, remaining - 1, path, out);
            path.pop();
        }
    }

    let mut result = Vec::with_capacity(1usize << nums.len());
    let mut path = Vec::with_capacity(nums.len());
    for size in 0..=nums.len() {
        dfs(nums, 0, size, &mut path, &mut result);
    }
    result
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "টার্গেট-দৈর্ঘ্য ব্যাকট্র্যাকিং সরাসরি ক্যানোনিকাল ক্রমে আউটপুট দেয় এবং প্রুনিংয়ের মাধ্যমে অপ্রয়োজনীয় কাজ এড়ায়।",
        en: "Target-size backtracking emits canonical order directly with zero post-sort and built-in pruning.",
      },
      rows: [
        {
          label: "Bitmask + Sort",
          time: "O(n * 2^n)",
          space: "O(n * 2^n)",
          bestWhen: { bn: "রিকার্সন ছাড়া দ্রুত সমাধান", en: "Quick non-recursive code" },
          verdict: { bn: "ভালো", en: "Solid" },
        },
        {
          label: "Backtracking (by size)",
          time: "O(n * 2^n)",
          space: "O(n) aux",
          bestWhen: { bn: "ক্যানোনিকাল ক্রম + প্রুনিং", en: "Direct canonical order + pruning" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "রেজাল্টে `path.slice()` না করে সরাসরি `path` পুশ করলে সব এন্ট্রি ফাঁকা `[]` হয়ে যাবে (শেয়ার্ড রেফারেন্স বাগ)।",
        en: "Pushing `path` directly without cloning (`path.slice()`) leaves every entry pointing to the same mutated empty array.",
      },
      {
        bn: "ক্যানোনিকাল ক্রম (দৈর্ঘ্য আগে, তারপর লেক্সিকোগ্রাফিক) না মানলে সাধারণ pick/skip অর্ডার স্ট্রিক্ট টেস্টে ফেল করবে।",
        en: "Plain DFS subset order does not match length-then-lexicographical canonical order required by strict comparison.",
      },
    ],
    entryFn: "powerSetFlags",
    starterCode: {
      js: `function powerSetFlags(nums) {
  // Return all subsets sorted by length asc, then lexicographically asc.
  // Each subset must also be sorted ascending.
  return [];
}`,
      csharp: `public class Solution {
    public List<List<int>> PowerSetFlags(int[] nums) {
        return new List<List<int>>();
    }
}`,
      c: `typedef struct { int *data; int len; } Subset;

Subset *powerSetFlags(const int *nums, int n, int *outCount) {
    *outCount = 0;
    return NULL;
}`,
      rust: `pub fn power_set_flags(nums: &[i32]) -> Vec<Vec<i32>> {
    vec![]
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: "[]",
        argsJson: "[[]]",
        expectedJson: "[[]]",
        explanation: { bn: "খালি ইনপুটের একমাত্র সাবসেট `[]`।", en: "Empty input still has one subset: `[]`." },
      },
      {
        id: "t2",
        inputDisplay: "[7]",
        argsJson: "[[7]]",
        expectedJson: "[[],[7]]",
      },
      {
        id: "t3",
        inputDisplay: "[1,2]",
        argsJson: "[[1,2]]",
        expectedJson: "[[],[1],[2],[1,2]]",
      },
      {
        id: "t4",
        inputDisplay: "[1,2,3]",
        argsJson: "[[1,2,3]]",
        expectedJson: "[[],[1],[2],[3],[1,2],[1,3],[2,3],[1,2,3]]",
      },
      {
        id: "t5",
        inputDisplay: "[2,5,8]",
        argsJson: "[[2,5,8]]",
        expectedJson: "[[],[2],[5],[8],[2,5],[2,8],[5,8],[2,5,8]]",
      },
    ],
    relatedLessonSlug: "problem-solving-big-o",
  },
  {
    slug: "connected-server-clusters",
    number: 11,
    patternId: "graphs",
    difficulty: "Medium",
    rating: 1350,
    title: {
      bn: "সংযুক্ত সার্ভার ক্লাস্টার",
      en: "Connected Server Clusters",
    },
    summary: {
      bn: "২D গ্রিডে ৪-দিকে সংযুক্ত সক্রিয় সার্ভার (`1`) গুলোর মোট কয়টি আলাদা ক্লাস্টার আছে তা DFS/BFS দিয়ে গণনা করুন।",
      en: "Count the number of 4-directionally connected components of `1`s in a 2D binary grid.",
    },
    statement: [
      {
        bn: "একটি ডেটাসেন্টার ম্যাপে `grid` হলো `0` (ফাঁকা র‍্যাক) ও `1` (সক্রিয় সার্ভার) এর ২D গ্রিড। দুটি সক্রিয় সার্ভার একে অপরের সাথে **উপর, নিচ, বাম বা ডান** (৪-দিক) বরাবর যুক্ত থাকলে তারা একই ক্লাস্টারের অংশ।",
        en: "A datacenter floor map is represented as a 2D grid of `0` (empty rack) and `1` (active server). Active servers adjacent **horizontally or vertically** (4 directions, not diagonally) belong to the same cluster.",
      },
      {
        bn: "মোট কতটি আলাদা সার্ভার ক্লাস্টার আছে তা রিটার্ন করুন। গ্রিডটি অপরিবর্তিত রাখাই উত্তম অভ্যাস।",
        en: "Return the total number of distinct connected server clusters. Avoid mutating the caller's grid when possible.",
      },
    ],
    examples: [
      {
        input: "grid = [[1,1,0,0],[1,0,0,1],[0,0,1,1],[0,0,0,0]]",
        output: "2",
        explanation: {
          bn: "উপর-বামে ৩টি `1` মিলে একটি ক্লাস্টার এবং নিচ-ডানে ৩টি `1` মিলে আরেকটি ক্লাস্টার।",
          en: "Three `1`s at top-left form cluster 1; three `1`s at middle/bottom-right form cluster 2.",
        },
      },
      {
        input: "grid = [[1,0,1],[0,1,0],[1,0,1]]",
        output: "5",
        explanation: {
          bn: "কর্ণ বরাবর (diagonal) সংযোগ এখানে গণ্য হয় না, তাই ৫টি আলাদা ক্লাস্টার।",
          en: "Diagonal neighbors do not connect, so there are 5 isolated clusters.",
        },
      },
    ],
    constraints: [
      "0 <= grid.length <= 300",
      "0 <= grid[r].length <= 300",
      "grid[r][c] is either 0 or 1",
    ],
    hints: [
      {
        bn: "পুরো গ্রিড স্ক্যান করুন; যখনই কোনো অ-ভিজিটেড `1` পাবেন, `clusters++` করে BFS বা DFS চালিয়ে ওই ক্লাস্টারের সব `1` কে ভিজিটেড চিহ্নিত করুন।",
        en: "Scan every cell; whenever you hit an unvisited `1`, increment `clusters` and flood-fill its entire component.",
      },
      {
        bn: "কর্ন বা বাউন্ডারি চেক `(nr >= 0 && nr < rows && nc >= 0 && nc < cols)` করতে ভুলবেন না।",
        en: "Always guard neighbor coordinates within `[0, rows)` and `[0, cols)`.",
      },
      {
        bn: "বড় গ্রিডে রিকার্সিভ DFS কল-স্ট্যাক ওভারফ্লো করতে পারে — তাই ইটারেটিভ BFS (হেড পয়েন্টারসহ) ও ফ্ল্যাট `Uint8Array` visited বেশি নিরাপদ ও দ্রুত।",
        en: "On large grids, iterative BFS with a flat `Uint8Array` visited array avoids stack overflow and string-hashing overhead.",
      },
    ],
    breakdown: [
      {
        bn: "গ্রিডটিকে একটি গ্রাফ হিসেবে দেখুন: প্রতিটি `1` একটি নোড, আর ৪টি দিকের প্রতিবেশী `1` হলো এজ।",
        en: "Model the grid as an implicit graph where each `1` is a vertex connected to its 4 orthogonal neighbors.",
      },
      {
        bn: "কতবার নতুন ফ্লাড-ফিল শুরু করতে হচ্ছে সেটিই কানেক্টেড কম্পোনেন্টের সংখ্যা।",
        en: "The count of connected components equals the number of times a fresh traversal is launched.",
      },
      {
        bn: "ভিজিটেড ট্র্যাক করতে স্ট্রিং কী-এর বদলে বুলিয়ান বা `Uint8Array` ব্যবহার করলে মেমরি ও সময় দুটোই বাঁচে।",
        en: "Use a flat typed array or 2D boolean array for `visited` instead of hashing `\"r,c\"` strings.",
      },
    ],
    approaches: [
      {
        id: "brute-string-set",
        label: {
          bn: "BFS + স্ট্রিং-কী Set",
          en: "BFS with String-Key Set",
        },
        badge: "Brute Force",
        intuition: {
          bn: "অ-ভিজিটেড `1` পেলে `\"r,c\"` কী হিসেবে একটি `Set` এ রেখে BFS চালাই। কাজ করে তবে স্ট্রিং অ্যালোকেশনের কারণে ধীর।",
          en: "Flood-fill using a `Set` of `\"r,c\"` string keys. Safe and non-mutating, though string allocations add heavy overhead.",
        },
        steps: [
          { bn: "প্রতিটি `(r, c)` স্ক্যান করুন।", en: "Iterate over every `(r, c)` cell." },
          {
            bn: "`grid[r][c] === 1` এবং `visited` এ না থাকলে `clusters++` করে BFS চালান।",
            en: "On an unvisited `1`, increment `clusters` and run BFS storing `\"r,c\"` keys.",
          },
        ],
        timeComplexity: "O(R * C)",
        spaceComplexity: "O(R * C)",
        timeExplain: {
          bn: "প্রতিটি সেল একবার প্রসেস হলেও স্ট্রিং কনক্যাট ও হ্যাশিং কনস্ট্যান্ট ফ্যাক্টর বাড়ায়।",
          en: "Visits each cell once, but string hashing increases constant factor substantially.",
        },
        spaceExplain: {
          bn: "`Set` এ সব `1` সেলের স্ট্রিং কী জমা হয়।",
          en: "Stores string keys for all visited land cells.",
        },
        pros: {
          bn: "ইনপুট গ্রিড অপরিবর্তিত থাকে এবং সহজে বোঝা যায়।",
          en: "Leaves input grid intact and reads very clearly.",
        },
        cons: {
          bn: "স্ট্রিং অ্যালোকেশন ও গার্বেজ কালেকশন বেশি।",
          en: "Heavy GC pressure from per-cell string allocations.",
        },
        code: {
          js: `function countServerClusters(grid) {
  const rows = grid.length;
  if (!rows) return 0;
  const cols = grid[0].length;
  const visited = new Set();
  const dirs = [[1,0],[-1,0],[0,1],[0,-1]];
  let clusters = 0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const key = r + "," + c;
      if (grid[r][c] !== 1 || visited.has(key)) continue;
      clusters++;
      visited.add(key);
      const q = [[r, c]];
      for (let head = 0; head < q.length; head++) {
        const [cr, cc] = q[head];
        for (const [dr, dc] of dirs) {
          const nr = cr + dr, nc = cc + dc;
          if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
          const nKey = nr + "," + nc;
          if (grid[nr][nc] === 1 && !visited.has(nKey)) {
            visited.add(nKey);
            q.push([nr, nc]);
          }
        }
      }
    }
  }
  return clusters;
}`,
          csharp: `public int CountServerClusters(int[][] grid) {
    int rows = grid.Length;
    if (rows == 0) return 0;
    int cols = grid[0].Length;
    var visited = new HashSet<(int, int)>();
    int[][] dirs = { new[]{1,0}, new[]{-1,0}, new[]{0,1}, new[]{0,-1} };
    int clusters = 0;
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (grid[r][c] != 1 || visited.Contains((r, c))) continue;
            clusters++;
            var q = new Queue<(int, int)>();
            q.Enqueue((r, c));
            visited.Add((r, c));
            while (q.Count > 0) {
                var (cr, cc) = q.Dequeue();
                foreach (var d in dirs) {
                    int nr = cr + d[0], nc = cc + d[1];
                    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols
                        && grid[nr][nc] == 1 && visited.Add((nr, nc))) {
                        q.Enqueue((nr, nc));
                    }
                }
            }
        }
    }
    return clusters;
}`,
          c: `// Hash sets require boilerplate in C; prefer the flat visited array in the Optimal approach.
#include <stdlib.h>

int countServerClusters(int **grid, int rows, int cols) {
    if (rows == 0 || cols == 0) return 0;
    unsigned char *vis = calloc((size_t)(rows * cols), 1);
    int *qr = malloc(sizeof(int) * (size_t)(rows * cols));
    int *qc = malloc(sizeof(int) * (size_t)(rows * cols));
    int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    int clusters = 0;
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (grid[r][c] != 1 || vis[r * cols + c]) continue;
            clusters++;
            int head = 0, tail = 0;
            vis[r * cols + c] = 1;
            qr[tail] = r; qc[tail] = c; tail++;
            while (head < tail) {
                int cr = qr[head], cc = qc[head]; head++;
                for (int k = 0; k < 4; k++) {
                    int nr = cr + dr[k], nc = cc + dc[k];
                    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols
                        && grid[nr][nc] == 1 && !vis[nr * cols + nc]) {
                        vis[nr * cols + nc] = 1;
                        qr[tail] = nr; qc[tail] = nc; tail++;
                    }
                }
            }
        }
    }
    free(vis); free(qr); free(qc);
    return clusters;
}`,
          rust: `use std::collections::{HashSet, VecDeque};

pub fn count_server_clusters(grid: &[Vec<i32>]) -> i32 {
    let rows = grid.len();
    if rows == 0 { return 0; }
    let cols = grid[0].len();
    let mut visited = HashSet::new();
    let mut clusters = 0;
    for r in 0..rows {
        for c in 0..cols {
            if grid[r][c] != 1 || visited.contains(&(r, c)) { continue; }
            clusters += 1;
            visited.insert((r, c));
            let mut q = VecDeque::from([(r, c)]);
            while let Some((cr, cc)) = q.pop_front() {
                for (dr, dc) in [(1isize, 0isize), (-1, 0), (0, 1), (0, -1)] {
                    let nr = cr as isize + dr;
                    let nc = cc as isize + dc;
                    if nr >= 0 && nr < rows as isize && nc >= 0 && nc < cols as isize {
                        let (nr, nc) = (nr as usize, nc as usize);
                        if grid[nr][nc] == 1 && visited.insert((nr, nc)) {
                            q.push_back((nr, nc));
                        }
                    }
                }
            }
        }
    }
    clusters
}`,
        },
      },
      {
        id: "optimal-flat-bfs",
        label: {
          bn: "ইটারেটিভ BFS + ফ্ল্যাট Uint8Array",
          en: "Iterative BFS + Flat Visited Array",
        },
        badge: "Optimal",
        intuition: {
          bn: "স্ট্রিং কী বা রিকার্সন স্ট্যাক বাদ দিয়ে `r * cols + c` ইনডেক্সে একটি ফ্ল্যাট `Uint8Array` এবং প্রি-অ্যালোকেটেড ইনটিজার কিউ ব্যবহার করলে ক্যাশ-ফ্রেন্ডলি ও স্ট্যাক-সেফ সমাধান পাওয়া যায়।",
          en: "Flatten `(r, c)` to `r * cols + c` using a compact `Uint8Array` visited buffer and an integer index queue — fast, cache-friendly, and immune to stack overflow.",
        },
        steps: [
          {
            bn: "`visited = new Uint8Array(rows * cols)` এবং `queue = new Int32Array(rows * cols)` তৈরি করুন।",
            en: "Allocate a `Uint8Array(rows * cols)` for visited flags and an `Int32Array(rows * cols)` queue of flat indices.",
          },
          {
            bn: "অ-ভিজিটেড `1` পেলে `clusters++`, `visited[idx] = 1` করে কিউতে পুশ করুন।",
            en: "When hitting an unvisited `1`, increment `clusters`, mark visited, and push `idx`.",
          },
          {
            bn: "৪টি দিকের প্রতিবেশী যাচাই করে ভিজিটেড মার্ক করে কিউতে পুশ করুন।",
            en: "Expand the 4 orthogonal neighbors, marking visited immediately upon enqueue to prevent duplicates.",
          },
        ],
        timeComplexity: "O(R * C)",
        spaceComplexity: "O(R * C)",
        timeExplain: {
          bn: "প্রতিটি সেল সর্বোচ্চ একবার এনকিউ ও ডিকিউ হয় — কোনো হ্যাশিং বা স্ট্রিং অপারেশন নেই।",
          en: "Each cell is processed at most once with pure array indexing.",
        },
        spaceExplain: {
          bn: "প্রতি সেলে মাত্র ১ বাইট visited + প্রি-অ্যালোকেটেড কিউ বাফার।",
          en: "Compact 1 byte per cell for `visited` plus one flat integer queue.",
        },
        pros: {
          bn: "সর্বোচ্চ গতি, ইনপুট গ্রিড অপরিবর্তিত, কোনো স্ট্যাক ওভারফ্লো ঝুঁকি নেই।",
          en: "Fastest in practice, non-mutating, and immune to call-stack overflow.",
        },
        cons: {
          bn: "ইনডেক্স ম্যাথ (`idx / cols`, `idx % cols`) খেয়াল করে লিখতে হয়।",
          en: "Slightly more index arithmetic than recursive DFS.",
        },
        code: {
          js: `function countServerClusters(grid) {
  const rows = grid.length;
  if (!rows) return 0;
  const cols = grid[0].length;
  if (!cols) return 0;

  const total = rows * cols;
  const visited = new Uint8Array(total);
  const queue = new Int32Array(total);
  let clusters = 0;

  for (let r = 0; r < rows; r++) {
    const rowBase = r * cols;
    for (let c = 0; c < cols; c++) {
      const start = rowBase + c;
      if (grid[r][c] !== 1 || visited[start]) continue;
      clusters++;
      visited[start] = 1;
      let head = 0;
      let tail = 0;
      queue[tail++] = start;

      while (head < tail) {
        const cur = queue[head++];
        const cr = (cur / cols) | 0;
        const cc = cur - cr * cols;

        if (cr > 0) {
          const ni = cur - cols;
          if (grid[cr - 1][cc] === 1 && !visited[ni]) {
            visited[ni] = 1;
            queue[tail++] = ni;
          }
        }
        if (cr + 1 < rows) {
          const ni = cur + cols;
          if (grid[cr + 1][cc] === 1 && !visited[ni]) {
            visited[ni] = 1;
            queue[tail++] = ni;
          }
        }
        if (cc > 0) {
          const ni = cur - 1;
          if (grid[cr][cc - 1] === 1 && !visited[ni]) {
            visited[ni] = 1;
            queue[tail++] = ni;
          }
        }
        if (cc + 1 < cols) {
          const ni = cur + 1;
          if (grid[cr][cc + 1] === 1 && !visited[ni]) {
            visited[ni] = 1;
            queue[tail++] = ni;
          }
        }
      }
    }
  }
  return clusters;
}`,
          csharp: `public int CountServerClusters(int[][] grid) {
    int rows = grid.Length;
    if (rows == 0 || grid[0].Length == 0) return 0;
    int cols = grid[0].Length;
    var visited = new bool[rows * cols];
    var queue = new int[rows * cols];
    int clusters = 0;

    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            int start = r * cols + c;
            if (grid[r][c] != 1 || visited[start]) continue;
            clusters++;
            visited[start] = true;
            int head = 0, tail = 0;
            queue[tail++] = start;
            while (head < tail) {
                int cur = queue[head++];
                int cr = cur / cols, cc = cur % cols;
                if (cr > 0 && grid[cr - 1][cc] == 1 && !visited[cur - cols]) { visited[cur - cols] = true; queue[tail++] = cur - cols; }
                if (cr + 1 < rows && grid[cr + 1][cc] == 1 && !visited[cur + cols]) { visited[cur + cols] = true; queue[tail++] = cur + cols; }
                if (cc > 0 && grid[cr][cc - 1] == 1 && !visited[cur - 1]) { visited[cur - 1] = true; queue[tail++] = cur - 1; }
                if (cc + 1 < cols && grid[cr][cc + 1] == 1 && !visited[cur + 1]) { visited[cur + 1] = true; queue[tail++] = cur + 1; }
            }
        }
    }
    return clusters;
}`,
          c: `#include <stdlib.h>

int countServerClusters(int **grid, int rows, int cols) {
    if (rows == 0 || cols == 0) return 0;
    int total = rows * cols;
    unsigned char *visited = calloc((size_t)total, 1);
    int *queue = malloc(sizeof(int) * (size_t)total);
    int clusters = 0;

    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            int start = r * cols + c;
            if (grid[r][c] != 1 || visited[start]) continue;
            clusters++;
            visited[start] = 1;
            int head = 0, tail = 0;
            queue[tail++] = start;
            while (head < tail) {
                int cur = queue[head++];
                int cr = cur / cols, cc = cur % cols;
                if (cr > 0 && grid[cr - 1][cc] == 1 && !visited[cur - cols]) { visited[cur - cols] = 1; queue[tail++] = cur - cols; }
                if (cr + 1 < rows && grid[cr + 1][cc] == 1 && !visited[cur + cols]) { visited[cur + cols] = 1; queue[tail++] = cur + cols; }
                if (cc > 0 && grid[cr][cc - 1] == 1 && !visited[cur - 1]) { visited[cur - 1] = 1; queue[tail++] = cur - 1; }
                if (cc + 1 < cols && grid[cr][cc + 1] == 1 && !visited[cur + 1]) { visited[cur + 1] = 1; queue[tail++] = cur + 1; }
            }
        }
    }
    free(visited);
    free(queue);
    return clusters;
}`,
          rust: `pub fn count_server_clusters(grid: &[Vec<i32>]) -> i32 {
    let rows = grid.len();
    if rows == 0 || grid[0].is_empty() { return 0; }
    let cols = grid[0].len();
    let total = rows * cols;
    let mut visited = vec![false; total];
    let mut queue = Vec::with_capacity(total);
    let mut clusters = 0;

    for r in 0..rows {
        for c in 0..cols {
            let start = r * cols + c;
            if grid[r][c] != 1 || visited[start] { continue; }
            clusters += 1;
            visited[start] = true;
            queue.clear();
            queue.push(start);
            let mut head = 0;
            while head < queue.len() {
                let cur = queue[head];
                head += 1;
                let cr = cur / cols;
                let cc = cur % cols;
                if cr > 0 && grid[cr - 1][cc] == 1 && !visited[cur - cols] {
                    visited[cur - cols] = true;
                    queue.push(cur - cols);
                }
                if cr + 1 < rows && grid[cr + 1][cc] == 1 && !visited[cur + cols] {
                    visited[cur + cols] = true;
                    queue.push(cur + cols);
                }
                if cc > 0 && grid[cr][cc - 1] == 1 && !visited[cur - 1] {
                    visited[cur - 1] = true;
                    queue.push(cur - 1);
                }
                if cc + 1 < cols && grid[cr][cc + 1] == 1 && !visited[cur + 1] {
                    visited[cur + 1] = true;
                    queue.push(cur + 1);
                }
            }
        }
    }
    clusters
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "ফ্ল্যাট visited বাফারসহ ইটারেটিভ BFS প্রোডাকশন কোডে সবচেয়ে দ্রুত, মেমরি-সাশ্রয়ী এবং স্ট্যাক-সেফ।",
        en: "Iterative BFS with a flat visited buffer is fast, cache-friendly, non-mutating, and stack-safe.",
      },
      rows: [
        {
          label: "BFS + String Set",
          time: "O(R*C)",
          space: "O(R*C)",
          bestWhen: { bn: "দ্রুত ধারণা যাচাই", en: "Quick prototype" },
          verdict: { bn: "ধীর কনস্ট্যান্ট", en: "High overhead" },
        },
        {
          label: "Flat BFS + Uint8Array",
          time: "O(R*C)",
          space: "O(R*C)",
          bestWhen: { bn: "বড় গ্রিড ও প্রোডাকশন", en: "Large grids & production" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "কিউ থেকে বের করার সময় `visited` মার্ক করলে একই সেল বহুবার কিউতে ঢুকে মেমরি ও সময় বাড়িয়ে দেয় — সবসময় এনকিউ করার সময়ই মার্ক করুন।",
        en: "Marking cells visited on dequeue instead of enqueue duplicates cells in the queue and causes blow-ups.",
      },
      {
        bn: "ভুলে ৮-দিক (diagonal) চেক করলে ভুল ক্লাস্টার সংখ্যা আসবে।",
        en: "Including diagonal offsets violates the 4-directional adjacency rule.",
      },
    ],
    entryFn: "countServerClusters",
    starterCode: {
      js: `function countServerClusters(grid) {
  // Return count of 4-directionally connected 1 components
  return 0;
}`,
      csharp: `public class Solution {
    public int CountServerClusters(int[][] grid) {
        return 0;
    }
}`,
      c: `int countServerClusters(int **grid, int rows, int cols) {
    return 0;
}`,
      rust: `pub fn count_server_clusters(grid: &[Vec<i32>]) -> i32 {
    0
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: "[[1,1,0,0],[1,0,0,1],[0,0,1,1],[0,0,0,0]]",
        argsJson: "[[[1,1,0,0],[1,0,0,1],[0,0,1,1],[0,0,0,0]]]",
        expectedJson: "2",
      },
      {
        id: "t2",
        inputDisplay: "[[0,0,0],[0,0,0]]",
        argsJson: "[[[0,0,0],[0,0,0]]]",
        expectedJson: "0",
      },
      {
        id: "t3",
        inputDisplay: "[[1,1],[1,1]]",
        argsJson: "[[[1,1],[1,1]]]",
        expectedJson: "1",
      },
      {
        id: "t4",
        inputDisplay: "[[1,0,1],[0,1,0],[1,0,1]]",
        argsJson: "[[[1,0,1],[0,1,0],[1,0,1]]]",
        expectedJson: "5",
        explanation: { bn: "কর্ণের `1` গুলো যুক্ত নয়।", en: "Diagonals do not merge clusters." },
      },
      {
        id: "t5",
        inputDisplay: "[]",
        argsJson: "[[]]",
        expectedJson: "0",
      },
    ],
    relatedLessonSlug: "graphs-bfs-dfs",
  },
  {
    slug: "shortest-relay-route",
    number: 12,
    patternId: "advanced-graphs",
    difficulty: "Hard",
    rating: 1750,
    title: {
      bn: "সবচেয়ে কম লেটেন্সি রিলে রুট",
      en: "Shortest Relay Route",
    },
    summary: {
      bn: "অ-ঋণাত্মক ওজনযুক্ত নির্দেশিত নেটওয়ার্কে Dijkstra অ্যালগরিদম ব্যবহার করে `src` থেকে `dst` এর ন্যূনতম খরচ বের করুন।",
      en: "Find the minimum directed path cost from `src` to `dst` in a non-negative weighted graph using Dijkstra's algorithm.",
    },
    statement: [
      {
        bn: "`n` টি রিলে নোড (`0` থেকে `n - 1`) একটি একমুখী (directed) নেটওয়ার্কে যুক্ত আছে। প্রতিটি এজ `[u, v, w]` মানে নোড `u` থেকে `v` তে প্যাকেট পাঠাতে `w` মিলিসেকেন্ড (`w >= 0`) লাগে।",
        en: "A directed network has `n` relay nodes labeled `0..n-1`. Each edge `[u, v, w]` allows forwarding from `u` to `v` with non-negative latency `w`.",
      },
      {
        bn: "`src` থেকে `dst` তে পৌঁছানোর সর্বনিম্ন মোট লেটেন্সি রিটার্ন করুন। কোনো পথ না থাকলে `-1` রিটার্ন করুন। `src === dst` হলে উত্তর `0`।",
        en: "Return the minimum total latency from `src` to `dst`, or `-1` if `dst` is unreachable. If `src === dst`, return `0`.",
      },
    ],
    examples: [
      {
        input: "n = 4, edges = [[0,1,2],[0,2,5],[1,2,1],[1,3,7],[2,3,2]], src = 0, dst = 3",
        output: "5",
        explanation: {
          bn: "সরাসরি `0->1->3` খরচ `9`, কিন্তু `0->1->2->3` খরচ `2 + 1 + 2 = 5`।",
          en: "Path `0->1->3` costs 9, while `0->1->2->3` costs `2 + 1 + 2 = 5`.",
        },
      },
      {
        input: "n = 3, edges = [[0,1,4]], src = 0, dst = 2",
        output: "-1",
        explanation: {
          bn: "নোড `0` থেকে `2` এ যাওয়ার কোনো নির্দেশিত পথ নেই।",
          en: "There is no directed route reaching node `2`.",
        },
      },
    ],
    constraints: [
      "1 <= n <= 10^4",
      "0 <= edges.length <= 5 * 10^4",
      "0 <= u, v < n, 0 <= w <= 10^5",
      "0 <= src, dst < n",
    ],
    hints: [
      {
        bn: "সব এজ ওজন অ-ঋণাত্মক (`w >= 0`) হলে গ্রিডিভাবে এখন পর্যন্ত সবচেয়ে কাছের নোডটি বেছে নিলে তার দূরত্ব চূড়ান্ত হয়ে যায় — এটিই Dijkstra।",
        en: "With non-negative edge weights, popping the currently closest unsettled node guarantees its distance is final (Dijkstra).",
      },
      {
        bn: "হিপে পুরোনো (stale) এন্ট্রি থাকতে পারে। পপ করে `if (d > dist[u]) continue;` দিয়ে সাথে সাথে এড়িয়ে যান।",
        en: "Lazy Dijkstra pushes updated distances onto the heap; skip stale entries with `if (d > dist[u]) continue;`.",
      },
      {
        bn: "`u === dst` পপ হলেই সাথে সাথে `d` রিটার্ন করে দিতে পারেন (early exit)।",
        en: "As soon as `u === dst` is popped from the min-heap, you may return `d` immediately.",
      },
    ],
    breakdown: [
      {
        bn: "এজ লিস্ট থেকে অ্যাডজেসেন্সি লিস্ট `adj[u] = [[v, w], ...]` বানান।",
        en: "Convert the edge list into an adjacency list `adj[u] = [[v, w], ...]`.",
      },
      {
        bn: "`dist` অ্যারে `Infinity` দিয়ে পূরণ করুন এবং `dist[src] = 0` সেট করুন।",
        en: "Initialize `dist` to `Infinity` and set `dist[src] = 0`.",
      },
      {
        bn: "বাইনারি মিন-হিপ থেকে `[d, u]` পপ করে প্রতিবেশী `v` এর জন্য `d + w < dist[v]` হলে রিলাক্স ও পুশ করুন।",
        en: "Pop `[d, u]` from a binary min-heap and relax each outgoing edge `(v, w)` when `d + w < dist[v]`.",
      },
    ],
    approaches: [
      {
        id: "brute-dfs",
        label: {
          bn: "সব সরল পথ অন্বেষণ (DFS)",
          en: "Explore All Simple Paths (DFS)",
        },
        badge: "Brute Force",
        intuition: {
          bn: "সাইকেল এড়াতে `visited` রেখে `src` থেকে `dst` পর্যন্ত সম্ভাব্য সব পথ খুঁজে সবচেয়ে কম খরচ নিই। ছোট গ্রাফেই এক্সপোনেনশিয়াল হয়ে যায়।",
          en: "Try every simple path from `src` to `dst` using DFS and track the minimum cost. Exponential on dense graphs.",
        },
        steps: [
          { bn: "অ্যাডজেসেন্সি লিস্ট তৈরি করুন।", en: "Build the adjacency list." },
          {
            bn: "বর্তমান খরচ ইতিমধ্যেই `best` এর সমান বা বেশি হলে শাখাটি বাদ দিন (branch pruning)।",
            en: "Prune branches whose cost already meets or exceeds `best`.",
          },
          {
            bn: "`dst` পেলে `best` আপডেট করুন এবং শেষে `visited[u] = false` করুন।",
            en: "Update `best` at `dst` and unmark `visited[u]` on backtrack.",
          },
        ],
        timeComplexity: "O(V!)",
        spaceComplexity: "O(V + E)",
        timeExplain: {
          bn: "ডেন্স গ্রাফে সরল পথের সংখ্যা ফ্যাক্টোরিয়াল হারে বাড়ে।",
          en: "Number of simple paths grows factorially in dense graphs.",
        },
        spaceExplain: {
          bn: "অ্যাডজেসেন্সি লিস্ট ও রিকার্সন স্ট্যাকের জন্য O(V + E)।",
          en: "Adjacency list plus recursion stack up to depth V.",
        },
        pros: {
          bn: "খুব ছোট গ্রাফে সহজে যাচাই করা যায়।",
          en: "Simple mental model on tiny graphs.",
        },
        cons: {
          bn: "বড় গ্রাফে টাইমআউট নিশ্চিত।",
          en: "Unusable on medium or large graphs.",
        },
        code: {
          js: `function shortestRelayRoute(n, edges, src, dst) {
  if (src === dst) return 0;
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) adj[u].push([v, w]);
  const visited = new Uint8Array(n);
  let best = Infinity;

  function dfs(u, cost) {
    if (cost >= best) return;
    if (u === dst) {
      best = cost;
      return;
    }
    visited[u] = 1;
    for (const [v, w] of adj[u]) {
      if (!visited[v]) dfs(v, cost + w);
    }
    visited[u] = 0;
  }

  dfs(src, 0);
  return best === Infinity ? -1 : best;
}`,
          csharp: `public int ShortestRelayRoute(int n, int[][] edges, int src, int dst) {
    if (src == dst) return 0;
    var adj = new List<(int to, int w)>[n];
    for (int i = 0; i < n; i++) adj[i] = new();
    foreach (var e in edges) adj[e[0]].Add((e[1], e[2]));
    var vis = new bool[n];
    int best = int.MaxValue;
    void Dfs(int u, int cost) {
        if (cost >= best) return;
        if (u == dst) { best = cost; return; }
        vis[u] = true;
        foreach (var (v, w) in adj[u]) if (!vis[v]) Dfs(v, cost + w);
        vis[u] = false;
    }
    Dfs(src, 0);
    return best == int.MaxValue ? -1 : best;
}`,
          c: `#include <limits.h>

static void dfsPaths(
    int u, int dst, int cost, int *best,
    int n, int m, int (*edges)[3], unsigned char *vis
) {
    if (cost >= *best) return;
    if (u == dst) { *best = cost; return; }
    vis[u] = 1;
    for (int i = 0; i < m; i++) {
        if (edges[i][0] == u && !vis[edges[i][1]]) {
            dfsPaths(edges[i][1], dst, cost + edges[i][2], best, n, m, edges, vis);
        }
    }
    vis[u] = 0;
}

int shortestRelayRoute(int n, int (*edges)[3], int m, int src, int dst) {
    if (src == dst) return 0;
    unsigned char vis[10005] = {0};
    int best = INT_MAX;
    dfsPaths(src, dst, 0, &best, n, m, edges, vis);
    return best == INT_MAX ? -1 : best;
}`,
          rust: `pub fn shortest_relay_route(n: usize, edges: &[[usize; 3]], src: usize, dst: usize) -> i64 {
    if src == dst { return 0; }
    let mut adj = vec![Vec::new(); n];
    for e in edges {
        adj[e[0]].push((e[1], e[2] as i64));
    }
    fn dfs(u: usize, dst: usize, cost: i64, best: &mut i64, adj: &[Vec<(usize, i64)>], vis: &mut [bool]) {
        if cost >= *best { return; }
        if u == dst { *best = cost; return; }
        vis[u] = true;
        for &(v, w) in &adj[u] {
            if !vis[v] { dfs(v, dst, cost + w, best, adj, vis); }
        }
        vis[u] = false;
    }
    let mut vis = vec![false; n];
    let mut best = i64::MAX;
    dfs(src, dst, 0, &mut best, &adj, &mut vis);
    if best == i64::MAX { -1 } else { best }
}`,
        },
      },
      {
        id: "better-bellman-ford",
        label: {
          bn: "বেলম্যান-ফোর্ড এজ রিলাক্সেশন",
          en: "Bellman-Ford Relaxation",
        },
        badge: "Better",
        intuition: {
          bn: "প্রতিটি রাউন্ডে সব এজ একবার করে রিলাক্স করি। সর্বোচ্চ `n - 1` রাউন্ডে সব সংক্ষিপ্ততম পথ নিশ্চিতভাবে স্থির হয়ে যায় (এমনকি ঋণাত্মক ওজন থাকলেও)।",
          en: "Relax all edges up to `n - 1` passes until distances stabilize. Handles negative edge weights too, stopping early when a pass changes nothing.",
        },
        steps: [
          { bn: "`dist` অ্যারে `Infinity`, `dist[src] = 0` সেট করুন।", en: "Initialize `dist` to `Infinity` and `dist[src] = 0`." },
          {
            bn: "`n - 1` বার সব এজ `[u, v, w]` রিলাক্স করুন।",
            en: "Repeat edge relaxation over all `[u, v, w]` up to `n - 1` times.",
          },
          {
            bn: "কোনো রাউন্ডে আপডেট না হলে লুপ থামিয়ে দিন।",
            en: "Break early if an entire pass yields no improvement.",
          },
        ],
        timeComplexity: "O(V * E)",
        spaceComplexity: "O(V)",
        timeExplain: {
          bn: "`V - 1` রাউন্ড × `E` টি এজ।",
          en: "Up to `V - 1` passes over all `E` edges.",
        },
        spaceExplain: {
          bn: "কেবল `dist` অ্যারে দরকার হয়।",
          en: "Needs only a single `dist` array.",
        },
        pros: {
          bn: "ঋণাত্মক ওজন ও নেগেটিভ সাইকেল ডিটেকশনে কাজ করে।",
          en: "Works even with negative edge weights and detects negative cycles.",
        },
        cons: {
          bn: "অ-ঋণাত্মক ওজনের বড় স্পার্স গ্রাফে Dijkstra থেকে অনেক ধীর।",
          en: "Much slower than Dijkstra on large non-negative graphs.",
        },
        code: {
          js: `function shortestRelayRoute(n, edges, src, dst) {
  if (src === dst) return 0;
  const dist = new Array(n).fill(Infinity);
  dist[src] = 0;

  for (let i = 0; i < n - 1; i++) {
    let changed = false;
    for (let j = 0; j < edges.length; j++) {
      const [u, v, w] = edges[j];
      if (dist[u] !== Infinity && dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        changed = true;
      }
    }
    if (!changed) break;
  }
  return dist[dst] === Infinity ? -1 : dist[dst];
}`,
          csharp: `public int ShortestRelayRoute(int n, int[][] edges, int src, int dst) {
    if (src == dst) return 0;
    var dist = new long[n];
    Array.Fill(dist, long.MaxValue / 4);
    dist[src] = 0;
    for (int i = 0; i < n - 1; i++) {
        bool changed = false;
        foreach (var e in edges) {
            if (dist[e[0]] + e[2] < dist[e[1]]) {
                dist[e[1]] = dist[e[0]] + e[2];
                changed = true;
            }
        }
        if (!changed) break;
    }
    return dist[dst] >= long.MaxValue / 8 ? -1 : (int)dist[dst];
}`,
          c: `#include <stdlib.h>

int shortestRelayRoute(int n, int (*edges)[3], int m, int src, int dst) {
    if (src == dst) return 0;
    const long long INF = (1LL << 60);
    long long *dist = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) dist[i] = INF;
    dist[src] = 0;
    for (int i = 0; i < n - 1; i++) {
        int changed = 0;
        for (int j = 0; j < m; j++) {
            int u = edges[j][0], v = edges[j][1], w = edges[j][2];
            if (dist[u] < INF && dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                changed = 1;
            }
        }
        if (!changed) break;
    }
    long long ans = dist[dst] >= INF ? -1 : dist[dst];
    free(dist);
    return (int)ans;
}`,
          rust: `pub fn shortest_relay_route(n: usize, edges: &[[usize; 3]], src: usize, dst: usize) -> i64 {
    if src == dst { return 0; }
    let inf = i64::MAX / 4;
    let mut dist = vec![inf; n];
    dist[src] = 0;
    for _ in 0..n.saturating_sub(1) {
        let mut changed = false;
        for e in edges {
            let (u, v, w) = (e[0], e[1], e[2] as i64);
            if dist[u] + w < dist[v] {
                dist[v] = dist[u] + w;
                changed = true;
            }
        }
        if !changed { break; }
    }
    if dist[dst] >= inf { -1 } else { dist[dst] }
}`,
        },
      },
      {
        id: "optimal-dijkstra",
        label: {
          bn: "Dijkstra + বাইনারি মিন-হিপ",
          en: "Dijkstra with Binary Min-Heap",
        },
        badge: "Optimal",
        intuition: {
          bn: "সব এজ ওজন `>= 0` বলে মিন-হিপ থেকে এখন পর্যন্ত সবচেয়ে কম খরচের নোড `u` তুলে নিলে অন্য কোনো দীর্ঘ পথ ঘুরে আর কখনো `u`-তে আরও কম খরচে আসা সম্ভব নয়।",
          en: "Because all weights are non-negative, popping the smallest tentative distance `[d, u]` from a min-heap permanently settles `u` — no detour can ever beat it.",
        },
        steps: [
          { bn: "অ্যাডজেসেন্সি লিস্ট ও `dist` অ্যারে তৈরি করুন।", en: "Build adjacency list and initialize `dist` array." },
          { bn: "মিন-হিপে `[0, src]` পুশ করুন।", en: "Push `[0, src]` onto the min-heap." },
          {
            bn: "`[d, u]` পপ করুন। `d > dist[u]` হলে স্কিপ; `u === dst` হলে `d` রিটার্ন করুন।",
            en: "Pop `[d, u]`. Skip stale entries (`d > dist[u]`); return `d` immediately if `u === dst`.",
          },
          {
            bn: "প্রতিটি আউটগোয়িং এজ `(v, w)` চেক করে ছোট দূরত্ব পেলে আপডেট ও হিপে পুশ করুন।",
            en: "Relax outgoing edges `(v, w)`, updating `dist[v]` and pushing `[nd, v]` on improvement.",
          },
        ],
        timeComplexity: "O((V + E) log V)",
        spaceComplexity: "O(V + E)",
        timeExplain: {
          bn: "প্রতিটি এজ সর্বোচ্চ একবার হিপে পুশ করে; হিপ অপারেশন O(log V)।",
          en: "Each edge triggers at most one heap push at O(log V) cost.",
        },
        spaceExplain: {
          bn: "অ্যাডজেসেন্সি লিস্ট, `dist` অ্যারে এবং হিপের জন্য O(V + E)।",
          en: "Adjacency list, distance array, and lazy heap entries take O(V + E).",
        },
        pros: {
          bn: "অ-ঋণাত্মক নেটওয়ার্ক রাউটিংয়ের ইন্ডাস্ট্রি-স্ট্যান্ডার্ড সেরা সমাধান।",
          en: "Industry-standard optimal algorithm for non-negative shortest paths.",
        },
        cons: {
          bn: "ঋণাত্মক এজ ওজন থাকলে ভুল ফলাফল দিতে পারে।",
          en: "Invalid when negative edge weights exist.",
        },
        code: {
          js: `function shortestRelayRoute(n, edges, src, dst) {
  if (src === dst) return 0;
  const adj = Array.from({ length: n }, () => []);
  for (let i = 0; i < edges.length; i++) {
    const [u, v, w] = edges[i];
    adj[u].push([v, w]);
  }

  const dist = new Array(n).fill(Infinity);
  dist[src] = 0;

  // Binary min-heap of [distance, node]
  const heap = [[0, src]];
  function push(pair) {
    heap.push(pair);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p][0] <= heap[i][0]) break;
      const tmp = heap[p];
      heap[p] = heap[i];
      heap[i] = tmp;
      i = p;
    }
  }
  function pop() {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length > 0) {
      heap[0] = last;
      let i = 0;
      while (true) {
        let best = i;
        const l = 2 * i + 1;
        const r = 2 * i + 2;
        if (l < heap.length && heap[l][0] < heap[best][0]) best = l;
        if (r < heap.length && heap[r][0] < heap[best][0]) best = r;
        if (best === i) break;
        const tmp = heap[i];
        heap[i] = heap[best];
        heap[best] = tmp;
        i = best;
      }
    }
    return top;
  }

  while (heap.length > 0) {
    const [d, u] = pop();
    if (d > dist[u]) continue;
    if (u === dst) return d;
    const neighbors = adj[u];
    for (let i = 0; i < neighbors.length; i++) {
      const [v, w] = neighbors[i];
      const nd = d + w;
      if (nd < dist[v]) {
        dist[v] = nd;
        push([nd, v]);
      }
    }
  }
  return -1;
}`,
          csharp: `public int ShortestRelayRoute(int n, int[][] edges, int src, int dst) {
    if (src == dst) return 0;
    var adj = new List<(int to, int w)>[n];
    for (int i = 0; i < n; i++) adj[i] = new();
    foreach (var e in edges) adj[e[0]].Add((e[1], e[2]));

    var dist = new long[n];
    Array.Fill(dist, long.MaxValue);
    dist[src] = 0;

    var pq = new PriorityQueue<int, long>();
    pq.Enqueue(src, 0);
    while (pq.TryDequeue(out int u, out long d)) {
        if (d > dist[u]) continue;
        if (u == dst) return (int)d;
        foreach (var (v, w) in adj[u]) {
            long nd = d + w;
            if (nd < dist[v]) {
                dist[v] = nd;
                pq.Enqueue(v, nd);
            }
        }
    }
    return -1;
}`,
          c: `#include <stdlib.h>

typedef struct { long long d; int u; } HeapItem;
typedef struct { int to; int w; int next; } Edge;

static void hPush(HeapItem *h, int *sz, long long d, int u) {
    int i = (*sz)++;
    h[i] = (HeapItem){ d, u };
    while (i > 0) {
        int p = (i - 1) / 2;
        if (h[p].d <= h[i].d) break;
        HeapItem t = h[p]; h[p] = h[i]; h[i] = t;
        i = p;
    }
}

static HeapItem hPop(HeapItem *h, int *sz) {
    HeapItem top = h[0];
    h[0] = h[--(*sz)];
    int i = 0;
    for (;;) {
        int b = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < *sz && h[l].d < h[b].d) b = l;
        if (r < *sz && h[r].d < h[b].d) b = r;
        if (b == i) break;
        HeapItem t = h[i]; h[i] = h[b]; h[b] = t;
        i = b;
    }
    return top;
}

int shortestRelayRoute(int n, int (*edges)[3], int m, int src, int dst) {
    if (src == dst) return 0;
    int *head = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) head[i] = -1;
    Edge *adj = malloc(sizeof(Edge) * (size_t)(m + 1));
    for (int i = 0; i < m; i++) {
        adj[i] = (Edge){ edges[i][1], edges[i][2], head[edges[i][0]] };
        head[edges[i][0]] = i;
    }
    const long long INF = (1LL << 60);
    long long *dist = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) dist[i] = INF;
    dist[src] = 0;

    HeapItem *heap = malloc(sizeof(HeapItem) * (size_t)(m + 5));
    int hsz = 0;
    hPush(heap, &hsz, 0, src);
    long long ans = -1;
    while (hsz > 0) {
        HeapItem cur = hPop(heap, &hsz);
        if (cur.d > dist[cur.u]) continue;
        if (cur.u == dst) { ans = cur.d; break; }
        for (int e = head[cur.u]; e != -1; e = adj[e].next) {
            long long nd = cur.d + adj[e].w;
            if (nd < dist[adj[e].to]) {
                dist[adj[e].to] = nd;
                hPush(heap, &hsz, nd, adj[e].to);
            }
        }
    }
    free(head); free(adj); free(dist); free(heap);
    return (int)ans;
}`,
          rust: `use std::cmp::Reverse;
use std::collections::BinaryHeap;

pub fn shortest_relay_route(n: usize, edges: &[[usize; 3]], src: usize, dst: usize) -> i64 {
    if src == dst { return 0; }
    let mut adj = vec![Vec::new(); n];
    for e in edges {
        adj[e[0]].push((e[1], e[2] as i64));
    }
    let mut dist = vec![i64::MAX; n];
    dist[src] = 0;
    let mut heap = BinaryHeap::new();
    heap.push(Reverse((0i64, src)));

    while let Some(Reverse((d, u))) = heap.pop() {
        if d > dist[u] { continue; }
        if u == dst { return d; }
        for &(v, w) in &adj[u] {
            let nd = d + w;
            if nd < dist[v] {
                dist[v] = nd;
                heap.push(Reverse((nd, v)));
            }
        }
    }
    -1
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "অ-ঋণাত্মক ওজনের রাউটিংয়ের জন্য মিন-হিপ Dijkstra সবসময় প্রথম পছন্দ। ঋণাত্মক ওজন থাকলে Bellman-Ford ব্যবহার করুন।",
        en: "Always pick min-heap Dijkstra for non-negative weights; reserve Bellman-Ford for graphs that may contain negative edges.",
      },
      rows: [
        {
          label: "DFS All Paths",
          time: "O(V!)",
          space: "O(V+E)",
          bestWhen: { bn: "শুধু ছোট উদাহরণে বোঝা", en: "Conceptual toy graphs" },
          verdict: { bn: "অদক্ষ", en: "Too slow" },
        },
        {
          label: "Bellman-Ford",
          time: "O(V*E)",
          space: "O(V)",
          bestWhen: { bn: "ঋণাত্মক এজ ওজন", en: "Negative edge weights" },
          verdict: { bn: "বিশেষ ক্ষেত্র", en: "Specialized" },
        },
        {
          label: "Dijkstra + Heap",
          time: "O((V+E) log V)",
          space: "O(V+E)",
          bestWhen: { bn: "অ-ঋণাত্মক নেটওয়ার্ক রাউটিং", en: "Non-negative shortest paths" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "স্টেল এন্ট্রি স্কিপ (`if (d > dist[u]) continue;`) না করলে একই নোড বারবার এক্সপ্যান্ড হয়ে পারফরম্যান্স নষ্ট হবে।",
        en: "Forgetting `if (d > dist[u]) continue;` re-processes outdated heap entries and degrades runtime.",
      },
      {
        bn: "শূন্য-ওজন এজ (`w === 0`) থাকলেও `nd < dist[v]` শর্তটি সঠিক — কিন্তু ভুল করে `<=` দিলে ইনফিনিট লুপ তৈরি হতে পারে!",
        en: "With zero-weight edges, always relax with strict `<` (`nd < dist[v]`), never `<=`, or you risk infinite loops.",
      },
    ],
    entryFn: "shortestRelayRoute",
    starterCode: {
      js: `function shortestRelayRoute(n, edges, src, dst) {
  // edges: array of [from, to, nonNegativeWeight]
  // Return minimum cost from src to dst, or -1 if unreachable
  return -1;
}`,
      csharp: `public class Solution {
    public int ShortestRelayRoute(int n, int[][] edges, int src, int dst) {
        return -1;
    }
}`,
      c: `int shortestRelayRoute(int n, int (*edges)[3], int m, int src, int dst) {
    return -1;
}`,
      rust: `pub fn shortest_relay_route(n: usize, edges: &[[usize; 3]], src: usize, dst: usize) -> i64 {
    -1
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: "4, [[0,1,2],[0,2,5],[1,2,1],[1,3,7],[2,3,2]], 0, 3",
        argsJson: "[4, [[0,1,2],[0,2,5],[1,2,1],[1,3,7],[2,3,2]], 0, 3]",
        expectedJson: "5",
      },
      {
        id: "t2",
        inputDisplay: "3, [[0,1,4]], 0, 2",
        argsJson: "[3, [[0,1,4]], 0, 2]",
        expectedJson: "-1",
        explanation: { bn: "গন্তব্য অগম্য।", en: "Destination unreachable." },
      },
      {
        id: "t3",
        inputDisplay: "3, [[0,1,3],[1,2,4]], 1, 1",
        argsJson: "[3, [[0,1,3],[1,2,4]], 1, 1]",
        expectedJson: "0",
        explanation: { bn: "`src === dst`।", en: "Zero cost when source equals destination." },
      },
      {
        id: "t4",
        inputDisplay: "5, [[0,1,10],[0,2,3],[2,1,1],[1,3,2],[2,3,8],[2,4,2],[3,4,7]], 0, 4",
        argsJson: "[5, [[0,1,10],[0,2,3],[2,1,1],[1,3,2],[2,3,8],[2,4,2],[3,4,7]], 0, 4]",
        expectedJson: "5",
      },
      {
        id: "t5",
        inputDisplay: "4, [[0,1,0],[1,2,0],[2,3,4],[0,3,5]], 0, 3",
        argsJson: "[4, [[0,1,0],[1,2,0],[2,3,4],[0,3,5]], 0, 3]",
        expectedJson: "4",
        explanation: { bn: "শূন্য-ওজন এজ টেস্ট।", en: "Handles zero-weight edges." },
      },
    ],
    relatedLessonSlug: "graphs-bfs-dfs",
  },
];
