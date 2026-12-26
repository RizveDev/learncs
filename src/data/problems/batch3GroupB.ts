import type { DsaProblem } from "@/types/content";

export const BATCH3_GROUP_B_PROBLEMS: DsaProblem[] = [
  // =========================================================================
  // #61 — Max Branch Path Sum (Trees, Hard, 1950)
  // =========================================================================
  {
    slug: "max-branch-path-sum",
    number: 61,
    patternId: "trees",
    difficulty: "Hard",
    rating: 1950,
    title: {
      bn: "সর্বোচ্চ শাখা-পথ যোগফল",
      en: "Max Branch Path Sum",
    },
    summary: {
      bn: "লেভেল-অর্ডার অ্যারে থেকে বাইনারি ট্রি তৈরি করে যেকোনো দুটি নোডের মধ্যকার সর্বোচ্চ যোগফলের পথ নির্ণয় করুন — ঋণাত্মক মানসহ।",
      en: "Build a binary tree from a level-order nullable array and compute the maximum path sum between any two nodes, including negative values.",
    },
    statement: [
      {
        bn: "একটি বাইনারি ট্রি লেভেল-অর্ডার অ্যারে `nodes` হিসেবে দেওয়া আছে, যেখানে `null` মানে ওই অবস্থানে কোনো চাইল্ড নেই। ট্রিটিতে অন্তত একটি নন-`null` নোড থাকবে এবং নোডের মান ঋণাত্মকও হতে পারে।",
        en: "A binary tree is given as a level-order array `nodes`, where `null` denotes a missing child. The tree contains at least one non-null node, and node values may be negative.",
      },
      {
        bn: "অ্যারেটি থেকে আসল `TreeNode` (`val`, `left`, `right`) তৈরি করুন। একটি বৈধ পথ (path) হলো পাশাপাশি সংযুক্ত নোডের এমন একটি সিকোয়েন্স যেখানে কোনো নোড দুবার ঘুরে আসে না এবং পথটি কোনো নোডে তিন দিকে ভাগ হতে পারে না।",
        en: "Construct real `TreeNode` (`val`, `left`, `right`) nodes. A valid path is any sequence of connected nodes where no node is visited more than once and the path does not split three ways.",
      },
      {
        bn: "পথটি যেকোনো নোড থেকে শুরু হয়ে যেকোনো নোডে শেষ হতে পারে (এমনকি একটি মাত্র নোডও হতে পারে) এবং রুট দিয়ে যাওয়া বাধ্যতামূলক নয়। এমন সকল বৈধ পথের মধ্যে সর্বোচ্চ যোগফল রিটার্ন করুন।",
        en: "The path may start and end at any node (including a single node) and does not need to pass through the root. Return the maximum sum across all valid paths.",
      },
    ],
    examples: [
      {
        input: "nodes = [1,2,3]",
        output: "6",
        explanation: {
          bn: "সর্বোচ্চ পথ হলো `2 -> 1 -> 3`, যার যোগফল `2 + 1 + 3 = 6`।",
          en: "The optimal path is `2 -> 1 -> 3` with sum `2 + 1 + 3 = 6`.",
        },
      },
      {
        input: "nodes = [-10,9,20,null,null,15,7]",
        output: "42",
        explanation: {
          bn: "রুট `-10` এড়িয়ে `15 -> 20 -> 7` পথ নিলে যোগফল হয় `15 + 20 + 7 = 42`।",
          en: "Skipping root `-10` and taking `15 -> 20 -> 7` yields `15 + 20 + 7 = 42`.",
        },
      },
      {
        input: "nodes = [-8,-3,-10,-1,-6,null,-14]",
        output: "-1",
        explanation: {
          bn: "সব নোড ঋণাত্মক হওয়ায় একক নোড `-1` বেছে নেওয়াই সর্বোচ্চ যোগফল দেয়।",
          en: "Because every node is negative, choosing the single node `-1` produces the maximum sum.",
        },
      },
    ],
    constraints: [
      "1 <= number of non-null nodes <= 3 * 10^4",
      "-1000 <= node.val <= 1000",
      "Path must contain at least one node",
    ],
    hints: [
      {
        bn: "যেকোনো পথের একটি একক সর্বোচ্চ নোড (turning point বা LCA) থাকে, যেখান থেকে পথটি বাম সাবট্রিতে একটি সরল চেইন এবং ডান সাবট্রিতে একটি সরল চেইন হিসেবে নিচে নামে।",
        en: "Every valid path has a unique highest node (turning point) where it joins at most one downward chain from the left subtree and one from the right subtree.",
      },
      {
        bn: "কোনো সাবট্রির নিচমুখী চেইনের যোগফল ঋণাত্মক হলে তা নেওয়ার চেয়ে `0` (অর্থাৎ ওই শাখা না নেওয়া) ভালো।",
        en: "If a child subtree's best downward chain is negative, clamp it to `0` (drop that branch).",
      },
      {
        bn: "একটি নোড তার প্যারেন্টকে কেবল একটি শাখা (`node.val + max(leftGain, rightGain)`) ফেরত দিতে পারে, কিন্তু গ্লোবাল উত্তর আপডেট করার সময় দুই শাখাই (`node.val + leftGain + rightGain`) যোগ করতে পারে।",
        en: "A node can return only a single branch (`node.val + max(leftGain, rightGain)`) upward to its parent, while updating the global answer using both branches (`node.val + leftGain + rightGain`).",
      },
    ],
    breakdown: [
      {
        bn: "লেভেল-অর্ডার অ্যারে থেকে Queue (`head++`) দিয়ে আসল `TreeNode` স্ট্রাকচার তৈরি করুন।",
        en: "Reconstruct the `TreeNode` hierarchy from the level-order array using an indexed queue (`head++`).",
      },
      {
        bn: "প্রতিটি নোডকে পথের শীর্ষ বিন্দু (split node) ধরে বাম ও ডান নিচমুখী সর্বোচ্চ গেইন আলাদা করে ভাবুন।",
        en: "Treat each node as the highest turning point of a candidate path combining its left and right downward gains.",
      },
      {
        bn: "গ্লোবাল `best` শুরুতে `-Infinity` (বা ন্যূনতম পূর্ণসংখ্যা) রাখুন যাতে সব নোড ঋণাত্মক হলেও উত্তর ভুল করে `0` না হয়।",
        en: "Initialize the global `best` to `-Infinity` (or minimum integer) so all-negative trees never return a bogus `0`.",
      },
      {
        bn: "পোস্ট-অর্ডার DFS-এ একবার নিচ থেকে ওপরে উঠলেই প্রতিটি নোডের গেইন ও গ্লোবাল ম্যাক্সিমাম `O(n)` সময়ে বের হয়ে যায়।",
        en: "Fold downward gain computation and global maximum updates into one bottom-up post-order DFS in `O(n)` time.",
      },
    ],
    approaches: [
      {
        id: "brute-root-every-node",
        label: {
          bn: "প্রতিটি নোডে আলাদা নিচমুখী স্ক্যান",
          en: "Recompute Downward Gain Per Node",
        },
        badge: "Brute Force",
        intuition: {
          bn: "ট্রির প্রতিটি নোড `u`-কে শীর্ষ বিন্দু ধরে তার বাম ও ডান সাবট্রিতে আলাদা ফাংশন `maxDownward` চালিয়ে সর্বোচ্চ একমুখী চেইন বের করি এবং `u.val + left + right` যাচাই করি।",
          en: "For every node `u`, treat it as the path's turning point by invoking a separate `maxDownward` traversal on `u.left` and `u.right`, then evaluate `u.val + left + right`.",
        },
        steps: [
          {
            bn: "হেল্পার `maxDownward(node)` লিখুন যা `node` থেকে নিচে নামা সর্বোচ্চ চেইন-যোগফল (অথবা ঋণাত্মক হলে `0`) রিটার্ন করে।",
            en: "Write helper `maxDownward(node)` returning the best non-negative downward chain starting at `node`.",
          },
          {
            bn: "ট্রির প্রতিটি নোড ভিজিট করে `leftGain = maxDownward(node.left)` এবং `rightGain = maxDownward(node.right)` বের করুন।",
            en: "Visit every node and compute `leftGain = maxDownward(node.left)` and `rightGain = maxDownward(node.right)`.",
          },
          {
            bn: "`best = Math.max(best, node.val + leftGain + rightGain)` আপডেট করুন এবং চাইল্ড নোডগুলোতে রিকার্সন চালিয়ে যান।",
            en: "Update `best = Math.max(best, node.val + leftGain + rightGain)` and recurse on both children.",
          },
        ],
        timeComplexity: "O(n^2)",
        spaceComplexity: "O(h)",
        timeExplain: {
          bn: "skewed ট্রিতে প্রতিটি নোডের জন্য নিচের পুরো সাবট্রি আবার স্ক্যান হওয়ায় মোট কাজ `n + (n-1) + ... + 1 = O(n^2)`।",
          en: "On a skewed tree, scanning each node's subtree repeatedly sums to `n + (n-1) + ... + 1 = O(n^2)`.",
        },
        spaceExplain: {
          bn: "কেবল রিকার্সন কল-স্ট্যাকের গভীরতা `O(h)` ব্যবহৃত হয়।",
          en: "Only recursion stack depth `O(h)` is needed.",
        },
        pros: {
          bn: "টার্নিং-পয়েন্ট ধারণাটি পরিষ্কারভাবে আলাদা করে বোঝা যায়।",
          en: "Directly expresses the turning-point decomposition without subtle return-value duality.",
        },
        cons: {
          bn: "একই সাবট্রির নিচমুখী গেইন বারবার হিসাব করায় বড় ট্রিতে ধীর।",
          en: "Recomputes the exact same downward subtree gains over and over on deep trees.",
        },
        code: {
          js: `function buildTree(arr) {
  if (!arr.length || arr[0] === null) return null;
  const root = { val: arr[0], left: null, right: null };
  const q = [root];
  let i = 1;
  let head = 0;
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

function maxBranchPathSum(nodes) {
  const root = buildTree(nodes);
  let best = -Infinity;

  function maxDownward(node) {
    if (!node) return 0;
    const left = maxDownward(node.left);
    const right = maxDownward(node.right);
    return Math.max(0, node.val + Math.max(left, right));
  }

  function scanAll(node) {
    if (!node) return;
    const leftGain = maxDownward(node.left);
    const rightGain = maxDownward(node.right);
    best = Math.max(best, node.val + leftGain + rightGain);
    scanAll(node.left);
    scanAll(node.right);
  }

  scanAll(root);
  return best;
}`,
          csharp: `public class TreeNode {
    public int Val;
    public TreeNode? Left;
    public TreeNode? Right;
    public TreeNode(int val) { Val = val; }
}

public class Solution {
    private int best = int.MinValue;

    private int MaxDownward(TreeNode? node) {
        if (node == null) return 0;
        int left = MaxDownward(node.Left);
        int right = MaxDownward(node.Right);
        return Math.Max(0, node.Val + Math.Max(left, right));
    }

    private void ScanAll(TreeNode? node) {
        if (node == null) return;
        int leftGain = MaxDownward(node.Left);
        int rightGain = MaxDownward(node.Right);
        best = Math.Max(best, node.Val + leftGain + rightGain);
        ScanAll(node.Left);
        ScanAll(node.Right);
    }

    public int MaxBranchPathSum(TreeNode? root) {
        best = int.MinValue;
        ScanAll(root);
        return best;
    }
}`,
          c: `#include <limits.h>

typedef struct TreeNode {
    int val;
    struct TreeNode *left;
    struct TreeNode *right;
} TreeNode;

static int maxInt(int a, int b) { return a > b ? a : b; }

static int maxDownward(TreeNode *node) {
    if (!node) return 0;
    int left = maxDownward(node->left);
    int right = maxDownward(node->right);
    return maxInt(0, node->val + maxInt(left, right));
}

static void scanAll(TreeNode *node, int *best) {
    if (!node) return;
    int leftGain = maxDownward(node->left);
    int rightGain = maxDownward(node->right);
    *best = maxInt(*best, node->val + leftGain + rightGain);
    scanAll(node->left, best);
    scanAll(node->right, best);
}

int maxBranchPathSum(TreeNode *root) {
    int best = INT_MIN;
    scanAll(root, &best);
    return best;
}`,
          rust: `use std::cell::RefCell;
use std::rc::Rc;

pub struct TreeNode {
    pub val: i32,
    pub left: Option<Rc<RefCell<TreeNode>>>,
    pub right: Option<Rc<RefCell<TreeNode>>>,
}

fn max_downward(node: &Option<Rc<RefCell<TreeNode>>>) -> i32 {
    let Some(rc) = node else { return 0; };
    let n = rc.borrow();
    let left = max_downward(&n.left);
    let right = max_downward(&n.right);
    (n.val + left.max(right)).max(0)
}

fn scan_all(node: &Option<Rc<RefCell<TreeNode>>>, best: &mut i32) {
    let Some(rc) = node else { return; };
    let n = rc.borrow();
    let candidate = n.val + max_downward(&n.left) + max_downward(&n.right);
    if candidate > *best { *best = candidate; }
    scan_all(&n.left, best);
    scan_all(&n.right, best);
}

pub fn max_branch_path_sum(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
    let mut best = i32::MIN;
    scan_all(&root, &mut best);
    best
}`,
        },
      },
      {
        id: "better-memoized-gain",
        label: {
          bn: "মেমোইজড নিচমুখী গেইন ক্যাশ",
          en: "Memoized Downward Gain Cache",
        },
        badge: "Better",
        intuition: {
          bn: "প্রতিটি নোডের `maxDownward` ফলাফল একটি হ্যাশ-ম্যাপে ক্যাশ করলে প্রতিটি নোড মাত্র একবার গণনা হয়, আর দ্বিতীয় পাসে দ্রুত টার্নিং-পয়েন্ট চেক করা যায়।",
          en: "Cache each node's `maxDownward` value in a hash map so every node is computed once, then scan all turning points in linear time.",
        },
        steps: [
          {
            bn: "একটি `Map` তৈরি করে প্রতিটি নোডের `maxDownward(node)` মেমোইজ করুন।",
            en: "Create a `Map` to memoize `maxDownward(node)` for every visited node.",
          },
          {
            bn: "প্রথম পাসে সব নোডের নিচমুখী গেইন ক্যাশে সংরক্ষণ করুন।",
            en: "Populate downward gains in the cache via memoized recursion.",
          },
          {
            bn: "প্রতিটি নোডে ক্যাশ থেকে `O(1)` সময়ে `leftGain` ও `rightGain` পড়ে গ্লোবাল `best` আপডেট করুন।",
            en: "Look up `leftGain` and `rightGain` in `O(1)` at each node to update `best`.",
          },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "প্রতিটি নোডের নিচমুখী গেইন ঠিক একবার গণনা হয় এবং `O(1)` সময়ে পুনরায় পড়া হয়।",
          en: "Each node's downward gain is computed once and retrieved in `O(1)`.",
        },
        spaceExplain: {
          bn: "সব `n` নোডের ক্যাশ এন্ট্রি রাখতে `O(n)` হ্যাশ-ম্যাপ মেমরি লাগে।",
          en: "Storing one cache entry per node uses `O(n)` extra hash-map memory.",
        },
        pros: {
          bn: "`O(n^2)` থেকে সরাসরি লিনিয়ার `O(n)` সময়ে নামিয়ে আনে।",
          en: "Eliminates quadratic recomputation to achieve linear `O(n)` runtime.",
        },
        cons: {
          bn: "অতিরিক্ত `O(n)` হ্যাশ-ম্যাপ মেমরি ও দুই ধাপের ওভারহেড তৈরি করে।",
          en: "Allocates an unnecessary `O(n)` hash map compared to single-pass post-order DFS.",
        },
        code: {
          js: `function buildTree(arr) {
  if (!arr.length || arr[0] === null) return null;
  const root = { val: arr[0], left: null, right: null };
  const q = [root];
  let i = 1;
  let head = 0;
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

function maxBranchPathSum(nodes) {
  const root = buildTree(nodes);
  const memo = new Map();
  let best = -Infinity;

  function maxDownward(node) {
    if (!node) return 0;
    if (memo.has(node)) return memo.get(node);
    const gain = Math.max(0, node.val + Math.max(maxDownward(node.left), maxDownward(node.right)));
    memo.set(node, gain);
    return gain;
  }

  function evaluate(node) {
    if (!node) return;
    const total = node.val + maxDownward(node.left) + maxDownward(node.right);
    if (total > best) best = total;
    evaluate(node.left);
    evaluate(node.right);
  }

  evaluate(root);
  return best;
}`,
          csharp: `using System.Collections.Generic;

public class Solution {
    private readonly Dictionary<TreeNode, int> memo = new();
    private int best = int.MinValue;

    private int MaxDownward(TreeNode? node) {
        if (node == null) return 0;
        if (memo.TryGetValue(node, out int cached)) return cached;
        int gain = Math.Max(0, node.Val + Math.Max(MaxDownward(node.Left), MaxDownward(node.Right)));
        memo[node] = gain;
        return gain;
    }

    private void Evaluate(TreeNode? node) {
        if (node == null) return;
        int total = node.Val + MaxDownward(node.Left) + MaxDownward(node.Right);
        if (total > best) best = total;
        Evaluate(node.Left);
        Evaluate(node.Right);
    }

    public int MaxBranchPathSum(TreeNode? root) {
        memo.Clear();
        best = int.MinValue;
        Evaluate(root);
        return best;
    }
}`,
          c: `#include <limits.h>
#include <stdlib.h>

typedef struct TreeNode {
    int val;
    struct TreeNode *left;
    struct TreeNode *right;
} TreeNode;

typedef struct {
    TreeNode *node;
    int gain;
} GainEntry;

static int maxInt(int a, int b) { return a > b ? a : b; }

static int collectGains(TreeNode *node, GainEntry *table, int *count, int *best) {
    if (!node) return 0;
    int leftGain = maxInt(0, collectGains(node->left, table, count, best));
    int rightGain = maxInt(0, collectGains(node->right, table, count, best));
    *best = maxInt(*best, node->val + leftGain + rightGain);
    int upward = node->val + maxInt(leftGain, rightGain);
    table[(*count)++] = (GainEntry){ node, upward };
    return upward;
}

int maxBranchPathSum(TreeNode *root) {
    GainEntry *table = (GainEntry *)malloc(sizeof(GainEntry) * 30005);
    int count = 0;
    int best = INT_MIN;
    collectGains(root, table, &count, &best);
    free(table);
    return best;
}`,
          rust: `use std::cell::RefCell;
use std::collections::HashMap;
use std::rc::Rc;

fn max_downward(
    node: &Option<Rc<RefCell<TreeNode>>>,
    memo: &mut HashMap<*const RefCell<TreeNode>, i32>,
) -> i32 {
    let Some(rc) = node else { return 0; };
    let key = Rc::as_ptr(rc);
    if let Some(&v) = memo.get(&key) {
        return v;
    }
    let n = rc.borrow();
    let gain = (n.val + max_downward(&n.left, memo).max(max_downward(&n.right, memo))).max(0);
    memo.insert(key, gain);
    gain
}

fn evaluate(
    node: &Option<Rc<RefCell<TreeNode>>>,
    memo: &mut HashMap<*const RefCell<TreeNode>, i32>,
    best: &mut i32,
) {
    let Some(rc) = node else { return; };
    let n = rc.borrow();
    let total = n.val + max_downward(&n.left, memo) + max_downward(&n.right, memo);
    *best = (*best).max(total);
    evaluate(&n.left, memo, best);
    evaluate(&n.right, memo, best);
}

pub fn max_branch_path_sum(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
    let mut memo = HashMap::new();
    let mut best = i32::MIN;
    evaluate(&root, &mut memo, &mut best);
    best
}`,
        },
      },
      {
        id: "optimal-postorder-dfs",
        label: {
          bn: "এক-পাস পোস্ট-অর্ডার DFS",
          en: "Single-Pass Post-Order DFS",
        },
        badge: "Optimal",
        intuition: {
          bn: "একই পোস্ট-অর্ডার DFS-এ প্রতিটি নোড তার বাম ও ডান চাইল্ড থেকে সর্বোচ্চ অ-ঋণাত্মক গেইন নিয়ে গ্লোবাল `best` আপডেট করে, আর প্যারেন্টকে কেবল সেরা এক দিকের শাখা রিটার্ন করে।",
          en: "In one bottom-up post-order DFS, each node clamps left and right child gains at `0`, updates global `best` with both branches combined, and returns only the stronger single branch to its parent.",
        },
        steps: [
          {
            bn: "`best = -Infinity` সেট করে পোস্ট-অর্ডার `dfs(node)` চালু করুন।",
            en: "Initialize `best = -Infinity` and start post-order `dfs(node)`.",
          },
          {
            bn: "`leftGain = Math.max(0, dfs(node.left))` এবং `rightGain = Math.max(0, dfs(node.right))` হিসাব করুন।",
            en: "Compute `leftGain = Math.max(0, dfs(node.left))` and `rightGain = Math.max(0, dfs(node.right))`.",
          },
          {
            bn: "গ্লোবাল `best = Math.max(best, node.val + leftGain + rightGain)` আপডেট করে প্যারেন্টে `node.val + Math.max(leftGain, rightGain)` রিটার্ন করুন।",
            en: "Update `best = Math.max(best, node.val + leftGain + rightGain)` and return `node.val + Math.max(leftGain, rightGain)` upward.",
          },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(h)",
        timeExplain: {
          bn: "প্রতিটি নোড পোস্ট-অর্ডারে ঠিক একবার ভিজিট ও ধ্রুবক সময়ে প্রক্রিয়া করা হয়।",
          en: "Every node is visited exactly once in post-order with O(1) work per node.",
        },
        spaceExplain: {
          bn: "কোনো হ্যাশ-ম্যাপ নেই — শুধু ট্রির উচ্চতা `O(h)` পরিমাণ রিকার্সন স্ট্যাক লাগে।",
          en: "Zero extra hash tables — only `O(h)` call-stack space (`O(log n)` balanced, `O(n)` skewed).",
        },
        pros: {
          bn: "সবচেয়ে দ্রুত, ন্যূনতম মেমরি এবং ইন্টারভিউয়ের গোল্ড-স্ট্যান্ডার্ড সমাধান।",
          en: "Fastest runtime, minimal memory, and the gold-standard interview solution.",
        },
        cons: {
          bn: "রিটার্ন ভ্যালু (এক শাখা) ও গ্লোবাল আপডেট (দুই শাখা)-এর পার্থক্য পরিষ্কারভাবে মনে রাখতে হয়।",
          en: "Requires carefully distinguishing what is returned upward (one branch) vs. recorded globally (two branches).",
        },
        code: {
          js: `function buildTree(arr) {
  if (!arr.length || arr[0] === null) return null;
  const root = { val: arr[0], left: null, right: null };
  const q = [root];
  let i = 1;
  let head = 0;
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

function maxBranchPathSum(nodes) {
  const root = buildTree(nodes);
  let best = -Infinity;

  function dfs(node) {
    if (!node) return 0;
    const leftGain = Math.max(0, dfs(node.left));
    const rightGain = Math.max(0, dfs(node.right));
    best = Math.max(best, node.val + leftGain + rightGain);
    return node.val + Math.max(leftGain, rightGain);
  }

  dfs(root);
  return best;
}`,
          csharp: `public class Solution {
    private int best = int.MinValue;

    private int Dfs(TreeNode? node) {
        if (node == null) return 0;
        int leftGain = Math.Max(0, Dfs(node.Left));
        int rightGain = Math.Max(0, Dfs(node.Right));
        best = Math.Max(best, node.Val + leftGain + rightGain);
        return node.Val + Math.Max(leftGain, rightGain);
    }

    public int MaxBranchPathSum(TreeNode? root) {
        best = int.MinValue;
        Dfs(root);
        return best;
    }
}`,
          c: `#include <limits.h>

typedef struct TreeNode {
    int val;
    struct TreeNode *left;
    struct TreeNode *right;
} TreeNode;

static int maxInt(int a, int b) { return a > b ? a : b; }

static int dfs(TreeNode *node, int *best) {
    if (!node) return 0;
    int leftGain = maxInt(0, dfs(node->left, best));
    int rightGain = maxInt(0, dfs(node->right, best));
    *best = maxInt(*best, node->val + leftGain + rightGain);
    return node->val + maxInt(leftGain, rightGain);
}

int maxBranchPathSum(TreeNode *root) {
    int best = INT_MIN;
    dfs(root, &best);
    return best;
}`,
          rust: `use std::cell::RefCell;
use std::rc::Rc;

fn dfs(node: &Option<Rc<RefCell<TreeNode>>>, best: &mut i32) -> i32 {
    let Some(rc) = node else { return 0; };
    let n = rc.borrow();
    let left_gain = dfs(&n.left, best).max(0);
    let right_gain = dfs(&n.right, best).max(0);
    *best = (*best).max(n.val + left_gain + right_gain);
    n.val + left_gain.max(right_gain)
}

pub fn max_branch_path_sum(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
    let mut best = i32::MIN;
    dfs(&root, &mut best);
    best
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "এক-পাস পোস্ট-অর্ডার DFS সরাসরি `O(n)` সময় ও `O(h)` স্পেসে সমাধান দেয় — আলাদা ক্যাশ বা দ্বিগুণ ট্রাভার্সালের কোনো প্রয়োজন নেই।",
        en: "Single-Pass Post-Order DFS achieves optimal `O(n)` time and `O(h)` space with no extra hash table.",
      },
      rows: [
        {
          label: "Per-Node Downward Scan",
          time: "O(n^2)",
          space: "O(h)",
          bestWhen: { bn: "প্রাথমিক ধারণা যাচাই করার সময়", en: "Validating the turning-point idea on tiny trees" },
          verdict: { bn: "ধীর", en: "Too slow" },
        },
        {
          label: "Memoized Gain Cache",
          time: "O(n)",
          space: "O(n)",
          bestWhen: { bn: "টপ-ডাউন মেমোইজেশন অভ্যাস করতে", en: "Bridging brute force to linear time" },
          verdict: { bn: "ভালো, তবে অতিরিক্ত মেমরি", en: "Good, extra memory" },
        },
        {
          label: "Post-Order DFS",
          time: "O(n)",
          space: "O(h)",
          bestWhen: { bn: "সব প্রোডাকশন ও ইন্টারভিউ ক্ষেত্রে", en: "All production and interview settings" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "`best = 0` দিয়ে শুরু করলে সব নোড ঋণাত্মক (যেমন `[-3]`) হলে ভুল উত্তর `0` রিটার্ন হবে — সবসময় `-Infinity` / `INT_MIN` ব্যবহার করুন।",
        en: "Initializing `best = 0` breaks all-negative trees like `[-3]` — always initialize to `-Infinity` / `INT_MIN`.",
      },
      {
        bn: "প্যারেন্টের কাছে `node.val + leftGain + rightGain` রিটার্ন করলে পথটি তিন দিকে শাখা বিস্তার করে অবৈধ হয়ে যাবে!",
        en: "Returning `node.val + leftGain + rightGain` to the parent creates an invalid forked path — return only the single best branch.",
      },
      {
        bn: "ঋণাত্মক চাইল্ড গেইন `Math.max(0, ...)` দিয়ে ক্ল্যাম্প না করলে ভালো নোডের মান অকারণে কমে যাবে।",
        en: "Forgetting to clamp negative child gains with `Math.max(0, ...)` drags down valid higher-sum paths.",
      },
    ],
    entryFn: "maxBranchPathSum",
    starterCode: {
      js: `function buildTree(arr) {
  if (!arr.length || arr[0] === null) return null;
  const root = { val: arr[0], left: null, right: null };
  const q = [root];
  let i = 1;
  let head = 0;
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

function maxBranchPathSum(nodes) {
  const root = buildTree(nodes);
  // Compute maximum path sum across any two nodes in root
  return root ? root.val : 0;
}`,
      csharp: `public class TreeNode {
    public int Val;
    public TreeNode? Left;
    public TreeNode? Right;
    public TreeNode(int val) { Val = val; }
}

public class Solution {
    public int MaxBranchPathSum(TreeNode? root) {
        // Implement O(n) post-order DFS
        return 0;
    }
}`,
      c: `typedef struct TreeNode {
    int val;
    struct TreeNode *left;
    struct TreeNode *right;
} TreeNode;

int maxBranchPathSum(TreeNode *root) {
    // Implement O(n) post-order DFS
    return 0;
}`,
      rust: `use std::cell::RefCell;
use std::rc::Rc;

pub struct TreeNode {
    pub val: i32,
    pub left: Option<Rc<RefCell<TreeNode>>>,
    pub right: Option<Rc<RefCell<TreeNode>>>,
}

pub fn max_branch_path_sum(root: Option<Rc<RefCell<TreeNode>>>) -> i32 {
    // Implement O(n) post-order DFS
    0
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: "[1,2,3]",
        argsJson: "[[1,2,3]]",
        expectedJson: "6",
        explanation: { bn: "সহজ ৩-নোডের ট্রি: 2 -> 1 -> 3 = 6।", en: "Simple 3-node tree: 2 -> 1 -> 3 = 6." },
      },
      {
        id: "t2",
        inputDisplay: "[-10,9,20,null,null,15,7]",
        argsJson: "[[-10,9,20,null,null,15,7]]",
        expectedJson: "42",
        explanation: { bn: "রুট বাদ দিয়ে ডান সাবট্রিতে 15 -> 20 -> 7 = 42।", en: "Optimal path stays in right subtree: 15 -> 20 -> 7 = 42." },
      },
      {
        id: "t3",
        inputDisplay: "[-3]",
        argsJson: "[[-3]]",
        expectedJson: "-3",
        explanation: { bn: "একমাত্র ঋণাত্মক নোড এজ-কেস।", en: "Single negative node edge case." },
      },
      {
        id: "t4",
        inputDisplay: "[-8,-3,-10,-1,-6,null,-14]",
        argsJson: "[[-8,-3,-10,-1,-6,null,-14]]",
        expectedJson: "-1",
        explanation: { bn: "সব মান ঋণাত্মক হলে সর্বোচ্চ একক নোড -1।", en: "All-negative tree returns the largest single node -1." },
      },
      {
        id: "t5",
        inputDisplay: "[5,4,8,11,null,13,4,7,2,null,null,null,1]",
        argsJson: "[[5,4,8,11,null,13,4,7,2,null,null,null,1]]",
        expectedJson: "48",
        explanation: { bn: "বাম (7+11+4=22) + রুট (5) + ডান (8+13=21) = 48।", en: "Left chain (7+11+4=22) + root (5) + right chain (8+13=21) = 48." },
      },
    ],
    relatedLessonSlug: "graphs-bfs-dfs",
  },

  // =========================================================================
  // #62 — Multi-Word Grid Scanner (Tries, Hard, 2050)
  // =========================================================================
  {
    slug: "multi-word-grid-scanner",
    number: 62,
    patternId: "tries",
    difficulty: "Hard",
    rating: 2050,
    title: {
      bn: "মাল্টি-ওয়ার্ড গ্রিড স্ক্যানার",
      en: "Multi-Word Grid Scanner",
    },
    summary: {
      bn: "একটি ২ডি অক্ষর গ্রিডে ৪ দিকে হেঁটে (কোনো সেল পুনর্ব্যবহার না করে) তালিকার কোন কোন অনন্য শব্দ তৈরি করা যায় তা খুঁজে লেক্সিকোগ্রাফিক ক্রমে রিটার্ন করুন।",
      en: "Find all distinct words from a dictionary traceable 4-directionally on a 2D letter board without reusing any cell, returned in lexicographical order.",
    },
    statement: [
      {
        bn: "একটি `m x n` অক্ষর গ্রিড `board` এবং শব্দের তালিকা `words` দেওয়া আছে। প্রতিটি শব্দ গ্রিডের পাশাপাশি (উপরে, নিচে, বামে, ডানে) সংযুক্ত সেল ঘুরে তৈরি হতে হবে।",
        en: "You are given an `m x n` character matrix `board` and a list of target strings `words`. Each word must be formed by sequentially adjacent cells horizontally or vertically.",
      },
      {
        bn: "একই শব্দ গঠনের সময় গ্রিডের কোনো নির্দিষ্ট সেল একবারের বেশি ব্যবহার করা যাবে না। `words` তালিকায় একই শব্দ একাধিকবার থাকলেও ফলাফলে প্রতিটি পাওয়া শব্দ একবারই থাকবে।",
        en: "The same board cell may not be used more than once within a single word. Even if `words` contains duplicates, each discovered word must appear only once in the output.",
      },
      {
        bn: "গ্রিডে খুঁজে পাওয়া সব অনন্য শব্দ **লেক্সিকোগ্রাফিক (বর্ণানুক্রমিক) ক্রমে** সাজিয়ে অ্যারে হিসেবে রিটার্ন করুন।",
        en: "Return all distinct matched words **sorted lexicographically**.",
      },
    ],
    examples: [
      {
        input: 'board = [["o","a","a","n"],["e","t","a","e"],["i","h","k","r"],["i","f","l","v"]], words = ["oath","pea","eat","rain"]',
        output: '["eat","oath"]',
        explanation: {
          bn: "গ্রিডে `oath` ও `eat` পাওয়া যায়; বর্ণানুক্রমিক সাজালে হয় `[\"eat\",\"oath\"]`।",
          en: "Both `oath` and `eat` exist on the board; sorted lexicographically they are `[\"eat\",\"oath\"]`.",
        },
      },
      {
        input: 'board = [["a","b"],["c","d"]], words = ["abcb"]',
        output: "[]",
        explanation: {
          bn: "`b` সেলটি দুবার ব্যবহার করা নিষিদ্ধ হওয়ায় `abcb` তৈরি করা যায় না।",
          en: "Cell `b` cannot be reused, so `abcb` cannot be traced.",
        },
      },
    ],
    constraints: [
      "1 <= board.length, board[0].length <= 12",
      "1 <= words.length <= 3 * 10^4",
      "1 <= words[i].length <= 10",
      "board[r][c] and words[i] consist of lowercase English letters",
    ],
    hints: [
      {
        bn: "প্রতিটি শব্দের জন্য আলাদা করে পুরো বোর্ড স্ক্যান করলে একই প্রিফিক্স (যেমন `car`, `care`, `cat`) বারবার খোঁজা হয়।",
        en: "Scanning the whole board separately for each word wastes work re-exploring shared prefixes like `car`, `care`, and `cat`.",
      },
      {
        bn: "সব শব্দকে একটি Prefix Trie-তে ঢুকিয়ে বোর্ডের প্রতিটি সেল থেকে Trie-এর সাথে তাল মিলিয়ে একবারে DFS চালান।",
        en: "Insert all words into a Prefix Trie and run backtracking DFS from each board cell guided simultaneously by the Trie.",
      },
      {
        bn: "কোনো শব্দ পাওয়া মাত্র `node.word = null` করে দিন এবং চাইল্ডশূন্য পাতা-নোড Trie থেকে ছাঁটাই (prune) করুন — এতে স্পিড বহুগুণ বাড়ে!",
        en: "Clear `node.word = null` immediately upon matching and prune empty leaf nodes from the Trie to skip dead branches dynamically.",
      },
    ],
    breakdown: [
      {
        bn: "ব্যাকট্র্যাকিং চলাকালে বর্তমান সেলকে অস্থায়ীভাবে `'#'` চিহ্নিত করুন এবং রিটার্নের আগে অবশ্যই আসল অক্ষর ফিরিয়ে আনুন।",
        en: "Mark the active cell temporarily with `'#'` during DFS and always restore its original character before returning.",
      },
      {
        bn: "Trie নোডে `children` এবং শেষ শব্দটির জন্য `word` ফিল্ড রাখুন যাতে ডুপ্লিকেট এড়ানো সহজ হয়।",
        en: "Store `children` and an optional terminal `word` string on each Trie node for instant O(1) match recording and deduplication.",
      },
      {
        bn: "কোনো শাখার নিচে আর কোনো অবশিষ্ট শব্দ না থাকলে (`childCount === 0`) প্যারেন্ট থেকে সেই চাইল্ড মুছে দিন।",
        en: "After exploring a Trie child, delete it from its parent if it has no remaining children (dead-branch pruning).",
      },
      {
        bn: "শেষে পাওয়া শব্দের তালিকা `.sort()` করে লেক্সিকোগ্রাফিক অর্ডার নিশ্চিত করুন।",
        en: "Sort the collected result array lexicographically before returning.",
      },
    ],
    approaches: [
      {
        id: "brute-per-word-dfs",
        label: {
          bn: "প্রতি শব্দের জন্য আলাদা গ্রিড DFS",
          en: "Per-Word Grid DFS Backtracking",
        },
        badge: "Brute Force",
        intuition: {
          bn: "অনন্য শব্দগুলোর প্রতিটি নিয়ে গ্রিডের প্রতিটি সেলে প্রথম অক্ষর মিলিয়ে ৪-দিকে ব্যাকট্র্যাকিং DFS চালাই।",
          en: "Deduplicate `words` and independently run a 4-directional backtracking DFS on the board for every word.",
        },
        steps: [
          {
            bn: "`new Set(words)` দিয়ে ডুপ্লিকেট শব্দ বাদ দিন।",
            en: "Deduplicate the target list using a set.",
          },
          {
            bn: "প্রতিটি শব্দের জন্য বোর্ডের প্রতিটি `(r, c)` থেকে `dfs(r, c, 0)` চেষ্টা করুন; ভিজিট করা সেল `'#'` রেখে ফেরার আগে পুনরুদ্ধার করুন।",
            en: "For each word, launch `dfs(r, c, 0)` from every cell, marking visited cells `'#'` and always restoring them before returning.",
          },
          {
            bn: "পাওয়া শব্দগুলো সংগ্রহ করে লেক্সিকোগ্রাফিক ক্রমে সাজিয়ে রিটার্ন করুন।",
            en: "Collect matched words and return them sorted lexicographically.",
          },
        ],
        timeComplexity: "O(W * R * C * 3^L)",
        spaceComplexity: "O(L + W)",
        timeExplain: {
          bn: "`W` সংখ্যক শব্দের প্রতিটির জন্য `R * C` সেল থেকে সর্বোচ্চ `3^L` শাখা খোঁজা হতে পারে।",
          en: "Each of the `W` words can trigger a search from all `R * C` cells branching up to `3^L` ways.",
        },
        spaceExplain: {
          bn: "রিকার্সন ডেপথ `O(L)` এবং অনন্য শব্দের সেট `O(W)`।",
          en: "Recursion stack depth is `O(L)` plus `O(W)` for deduplicating words.",
        },
        pros: {
          bn: "ছোট ডিকশনারির ক্ষেত্রে কোনো অতিরিক্ত ডেটা স্ট্রাকচার ছাড়াই সহজ ইমপ্লিমেন্টেশন।",
          en: "Simple implementation with zero auxiliary tree structures when `words` is tiny.",
        },
        cons: {
          bn: "হাজার হাজার শব্দ থাকলে অভিন্ন প্রিফিক্স বারবার খুঁজে সময়সীমা ছাড়িয়ে যায়।",
          en: "Times out on large dictionaries because shared prefixes are re-searched repeatedly.",
        },
        code: {
          js: `function scanGridWords(board, words) {
  const rows = board.length;
  const cols = rows > 0 ? board[0].length : 0;
  const uniqueWords = Array.from(new Set(words));
  const found = [];

  function dfs(r, c, word, idx) {
    if (board[r][c] !== word[idx]) return false;
    if (idx === word.length - 1) return true;
    const ch = board[r][c];
    board[r][c] = "#";
    let ok = false;
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    for (let d = 0; d < 4; d++) {
      const nr = r + dirs[d][0];
      const nc = c + dirs[d][1];
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && board[nr][nc] !== "#") {
        if (dfs(nr, nc, word, idx + 1)) {
          ok = true;
          break;
        }
      }
    }
    board[r][c] = ch;
    return ok;
  }

  for (const word of uniqueWords) {
    let matched = false;
    for (let r = 0; r < rows && !matched; r++) {
      for (let c = 0; c < cols && !matched; c++) {
        if (board[r][c] === word[0] && dfs(r, c, word, 0)) {
          matched = true;
        }
      }
    }
    if (matched) found.push(word);
  }

  found.sort();
  return found;
}`,
          csharp: `using System;
using System.Collections.Generic;

public class Solution {
    private static readonly int[][] Dirs = {
        new[] { 1, 0 }, new[] { -1, 0 }, new[] { 0, 1 }, new[] { 0, -1 }
    };

    private bool Dfs(char[][] board, int r, int c, string word, int idx) {
        if (board[r][c] != word[idx]) return false;
        if (idx == word.Length - 1) return true;
        char ch = board[r][c];
        board[r][c] = '#';
        bool ok = false;
        foreach (var d in Dirs) {
            int nr = r + d[0], nc = c + d[1];
            if (nr >= 0 && nr < board.Length && nc >= 0 && nc < board[0].Length && board[nr][nc] != '#') {
                if (Dfs(board, nr, nc, word, idx + 1)) {
                    ok = true;
                    break;
                }
            }
        }
        board[r][c] = ch;
        return ok;
    }

    public List<string> ScanGridWords(char[][] board, string[] words) {
        var unique = new HashSet<string>(words);
        var found = new List<string>();
        foreach (var word in unique) {
            bool matched = false;
            for (int r = 0; r < board.Length && !matched; r++) {
                for (int c = 0; c < board[0].Length && !matched; c++) {
                    if (board[r][c] == word[0] && Dfs(board, r, c, word, 0)) matched = true;
                }
            }
            if (matched) found.Add(word);
        }
        found.Sort(StringComparer.Ordinal);
        return found;
    }
}`,
          c: `#include <stdbool.h>
#include <stdlib.h>
#include <string.h>

static bool dfsWord(char **board, int rows, int cols, int r, int c, const char *word, int idx) {
    if (board[r][c] != word[idx]) return false;
    if (word[idx + 1] == '\0') return true;
    char ch = board[r][c];
    board[r][c] = '#';
    static const int dr[4] = {1, -1, 0, 0};
    static const int dc[4] = {0, 0, 1, -1};
    bool ok = false;
    for (int d = 0; d < 4; d++) {
        int nr = r + dr[d], nc = c + dc[d];
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && board[nr][nc] != '#') {
            if (dfsWord(board, rows, cols, nr, nc, word, idx + 1)) {
                ok = true;
                break;
            }
        }
    }
    board[r][c] = ch;
    return ok;
}

static int cmpStr(const void *a, const void *b) {
    return strcmp(*(const char *const *)a, *(const char *const *)b);
}

char **scanGridWordsBrute(char **board, int rows, int cols, char **words, int wordCount, int *outCount) {
    char **res = (char **)malloc(sizeof(char *) * (size_t)wordCount);
    *outCount = 0;
    qsort(words, (size_t)wordCount, sizeof(char *), cmpStr);
    for (int i = 0; i < wordCount; i++) {
        if (i > 0 && strcmp(words[i], words[i - 1]) == 0) continue;
        bool matched = false;
        for (int r = 0; r < rows && !matched; r++) {
            for (int c = 0; c < cols && !matched; c++) {
                if (board[r][c] == words[i][0] && dfsWord(board, rows, cols, r, c, words[i], 0)) {
                    matched = true;
                }
            }
        }
        if (matched) res[(*outCount)++] = words[i];
    }
    return res;
}`,
          rust: `use std::collections::BTreeSet;

fn dfs(board: &mut [Vec<char>], r: usize, c: usize, bytes: &[char], idx: usize) -> bool {
    if board[r][c] != bytes[idx] {
        return false;
    }
    if idx + 1 == bytes.len() {
        return true;
    }
    let ch = board[r][c];
    board[r][c] = '#';
    let rows = board.len() as isize;
    let cols = board[0].len() as isize;
    let mut ok = false;
    for (dr, dc) in [(1, 0), (-1, 0), (0, 1), (0, -1)] {
        let nr = r as isize + dr;
        let nc = c as isize + dc;
        if nr >= 0 && nr < rows && nc >= 0 && nc < cols {
            let (ur, uc) = (nr as usize, nc as usize);
            if board[ur][uc] != '#' && dfs(board, ur, uc, bytes, idx + 1) {
                ok = true;
                break;
            }
        }
    }
    board[r][c] = ch;
    ok
}

pub fn scan_grid_words_brute(mut board: Vec<Vec<char>>, words: Vec<String>) -> Vec<String> {
    let unique: BTreeSet<String> = words.into_iter().collect();
    let mut found = Vec::new();
    for word in unique {
        let chars: Vec<char> = word.chars().collect();
        let mut matched = false;
        'outer: for r in 0..board.len() {
            for c in 0..board[0].len() {
                if board[r][c] == chars[0] && dfs(&mut board, r, c, &chars, 0) {
                    matched = true;
                    break 'outer;
                }
            }
        }
        if matched {
            found.push(word);
        }
    }
    found
}`,
        },
      },
      {
        id: "optimal-trie-pruning",
        label: {
          bn: "Trie + ব্যাকট্র্যাকিং ও ডেড-নোড প্রুনিং",
          en: "Trie + Backtracking with Node Pruning",
        },
        badge: "Optimal",
        intuition: {
          bn: "সব শব্দ একসাথে একটি Trie-তে রেখে গ্রিড থেকে একযোগে প্রিফিক্স মিলিয়ে DFS চালাই; কোনো শব্দ মিললে সেটি নোট করে মুছে ফেলি এবং ফাঁকা হয়ে যাওয়া Trie শাখা সাথে সাথেই ছাঁটাই করি।",
          en: "Index all target words into a single Trie and walk board cells in lockstep with Trie nodes; clear matched words immediately and prune exhausted leaf branches on unwind.",
        },
        steps: [
          {
            bn: "সব শব্দকে Trie-তে ইনসার্ট করুন এবং প্রতিটি চূড়ান্ত নোডে `node.word = w` সংরক্ষণ করুন।",
            en: "Insert every word into a Prefix Trie, storing `node.word = w` on terminal nodes.",
          },
          {
            bn: "গ্রিডের প্রতিটি `(r, c)` থেকে `root.children[ch]` থাকলে DFS চালান এবং `nextNode.word` পাওয়া মাত্র `found`-এ যোগ করে `nextNode.word = null` করে দিন।",
            en: "Launch DFS from each cell `(r, c)` present in `root.children`; when `nextNode.word` is non-null, record it and set `nextNode.word = null`.",
          },
          {
            bn: "চার দিকে খোঁজা শেষে `nextNode`-এর কোনো চাইল্ড বাকি না থাকলে (`childCount === 0`) প্যারেন্ট থেকে সেই কী ডিলিট করুন, শেষে `found.sort()` রিটার্ন করুন।",
            en: "On unwind, if `nextNode` has zero remaining children, delete it from its parent node; finally sort `found` lexicographically.",
          },
        ],
        timeComplexity: "O(S + R * C * 3^L)",
        spaceComplexity: "O(S)",
        timeExplain: {
          bn: "`S` হলো সব শব্দের মোট অক্ষরসংখ্যা। শেয়ার্ড প্রিফিক্স ও ডাইনামিক নোড প্রুনিংয়ের ফলে বাস্তবে প্রতি সেল থেকে কেবল বৈধ ও অবশিষ্ট শাখাই ঘোরা হয়।",
          en: "`S` is total dictionary characters. Shared prefixes and live leaf pruning collapse the search space dramatically in practice.",
        },
        spaceExplain: {
          bn: "Trie-তে সর্বোচ্চ `O(S)` নোড এবং রিকার্সন স্ট্যাকে `O(L)` স্পেস লাগে।",
          en: "The Trie stores at most `O(S)` nodes and recursion uses `O(L)` stack frames.",
        },
        pros: {
          bn: "এক পাসেই হাজার হাজার শব্দ খুঁজে বের করে এবং প্রুনিংয়ের মাধ্যমে মৃত শাখা বাদ দেয়।",
          en: "Matches thousands of words in one coordinated sweep with dynamic branch elimination.",
        },
        cons: {
          bn: "Trie বিল্ডিং ও প্রুনিং লজিক একটু সতর্কভাবে লিখতে হয়।",
          en: "Slightly more boilerplate to build the Trie and maintain child counts for pruning.",
        },
        code: {
          js: `function scanGridWords(board, words) {
  const rows = board.length;
  const cols = rows > 0 ? board[0].length : 0;

  const root = { children: Object.create(null), childCount: 0, word: null };
  for (const w of words) {
    let curr = root;
    for (let i = 0; i < w.length; i++) {
      const ch = w[i];
      if (!curr.children[ch]) {
        curr.children[ch] = { children: Object.create(null), childCount: 0, word: null };
        curr.childCount++;
      }
      curr = curr.children[ch];
    }
    curr.word = w;
  }

  const found = [];
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];

  function dfs(r, c, parent) {
    const ch = board[r][c];
    const next = parent.children[ch];
    if (!next) return;

    if (next.word !== null) {
      found.push(next.word);
      next.word = null;
    }

    board[r][c] = "#";
    if (next.childCount > 0) {
      for (let d = 0; d < 4; d++) {
        const nr = r + dirs[d][0];
        const nc = c + dirs[d][1];
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && board[nr][nc] !== "#") {
          dfs(nr, nc, next);
        }
      }
    }
    board[r][c] = ch;

    if (next.childCount === 0 && next.word === null) {
      delete parent.children[ch];
      parent.childCount--;
    }
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (root.children[board[r][c]]) {
        dfs(r, c, root);
      }
    }
  }

  found.sort();
  return found;
}`,
          csharp: `using System;
using System.Collections.Generic;

public class Solution {
    private sealed class TrieNode {
        public readonly TrieNode?[] Next = new TrieNode?[26];
        public int ChildCount;
        public string? Word;
    }

    private static readonly int[][] Dirs = {
        new[] { 1, 0 }, new[] { -1, 0 }, new[] { 0, 1 }, new[] { 0, -1 }
    };

    public List<string> ScanGridWords(char[][] board, string[] words) {
        var root = new TrieNode();
        foreach (var w in words) {
            var curr = root;
            foreach (char ch in w) {
                int idx = ch - 'a';
                if (curr.Next[idx] == null) {
                    curr.Next[idx] = new TrieNode();
                    curr.ChildCount++;
                }
                curr = curr.Next[idx]!;
            }
            curr.Word = w;
        }

        var found = new List<string>();
        int rows = board.Length, cols = board[0].Length;

        void Dfs(int r, int c, TrieNode parent) {
            char ch = board[r][c];
            int idx = ch - 'a';
            var node = parent.Next[idx];
            if (node == null) return;

            if (node.Word != null) {
                found.Add(node.Word);
                node.Word = null;
            }

            board[r][c] = '#';
            if (node.ChildCount > 0) {
                foreach (var d in Dirs) {
                    int nr = r + d[0], nc = c + d[1];
                    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && board[nr][nc] != '#') {
                        Dfs(nr, nc, node);
                    }
                }
            }
            board[r][c] = ch;

            if (node.ChildCount == 0 && node.Word == null) {
                parent.Next[idx] = null;
                parent.ChildCount--;
            }
        }

        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (root.Next[board[r][c] - 'a'] != null) Dfs(r, c, root);
            }
        }

        found.Sort(StringComparer.Ordinal);
        return found;
    }
}`,
          c: `#include <stdlib.h>
#include <string.h>

typedef struct TrieNode {
    struct TrieNode *next[26];
    int childCount;
    char *word;
} TrieNode;

static TrieNode *newNode(void) {
    return (TrieNode *)calloc(1, sizeof(TrieNode));
}

static void dfsTrie(char **board, int rows, int cols, int r, int c, TrieNode *parent, char **out, int *outCount) {
    char ch = board[r][c];
    int idx = ch - 'a';
    TrieNode *node = parent->next[idx];
    if (!node) return;

    if (node->word) {
        out[(*outCount)++] = node->word;
        node->word = NULL;
    }

    board[r][c] = '#';
    static const int dr[4] = {1, -1, 0, 0};
    static const int dc[4] = {0, 0, 1, -1};
    if (node->childCount > 0) {
        for (int d = 0; d < 4; d++) {
            int nr = r + dr[d], nc = c + dc[d];
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && board[nr][nc] != '#') {
                dfsTrie(board, rows, cols, nr, nc, node, out, outCount);
            }
        }
    }
    board[r][c] = ch;

    if (node->childCount == 0 && node->word == NULL) {
        free(node);
        parent->next[idx] = NULL;
        parent->childCount--;
    }
}

static int cmpStr(const void *a, const void *b) {
    return strcmp(*(const char *const *)a, *(const char *const *)b);
}

char **scanGridWords(char **board, int rows, int cols, char **words, int wordCount, int *outCount) {
    TrieNode *root = newNode();
    for (int i = 0; i < wordCount; i++) {
        TrieNode *curr = root;
        for (int j = 0; words[i][j] != '\0'; j++) {
            int idx = words[i][j] - 'a';
            if (!curr->next[idx]) {
                curr->next[idx] = newNode();
                curr->childCount++;
            }
            curr = curr->next[idx];
        }
        curr->word = words[i];
    }

    char **res = (char **)malloc(sizeof(char *) * (size_t)wordCount);
    *outCount = 0;
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (root->next[board[r][c] - 'a']) {
                dfsTrie(board, rows, cols, r, c, root, res, outCount);
            }
        }
    }
    qsort(res, (size_t)(*outCount), sizeof(char *), cmpStr);
    return res;
}`,
          rust: `#[derive(Default)]
struct TrieNode {
    next: [Option<Box<TrieNode>>; 26],
    child_count: usize,
    word: Option<String>,
}

fn dfs(
    board: &mut [Vec<char>],
    r: usize,
    c: usize,
    parent: &mut TrieNode,
    found: &mut Vec<String>,
) {
    let ch = board[r][c];
    let idx = (ch as u8 - b'a') as usize;
    let Some(mut node) = parent.next[idx].take() else { return; };

    if let Some(w) = node.word.take() {
        found.push(w);
    }

    board[r][c] = '#';
    let rows = board.len() as isize;
    let cols = board[0].len() as isize;
    if node.child_count > 0 {
        for (dr, dc) in [(1, 0), (-1, 0), (0, 1), (0, -1)] {
            let nr = r as isize + dr;
            let nc = c as isize + dc;
            if nr >= 0 && nr < rows && nc >= 0 && nc < cols {
                let (ur, uc) = (nr as usize, nc as usize);
                if board[ur][uc] != '#' {
                    dfs(board, ur, uc, &mut node, found);
                }
            }
        }
    }
    board[r][c] = ch;

    if node.child_count > 0 || node.word.is_some() {
        parent.next[idx] = Some(node);
    } else {
        parent.child_count -= 1;
    }
}

pub fn scan_grid_words(mut board: Vec<Vec<char>>, words: Vec<String>) -> Vec<String> {
    let mut root = TrieNode::default();
    for w in words {
        let mut curr = &mut root;
        for b in w.bytes() {
            let idx = (b - b'a') as usize;
            if curr.next[idx].is_none() {
                curr.next[idx] = Some(Box::new(TrieNode::default()));
                curr.child_count += 1;
            }
            curr = curr.next[idx].as_mut().unwrap();
        }
        curr.word = Some(w);
    }

    let mut found = Vec::new();
    for r in 0..board.len() {
        for c in 0..board[0].len() {
            let idx = (board[r][c] as u8 - b'a') as usize;
            if root.next[idx].is_some() {
                dfs(&mut board, r, c, &mut root, &mut found);
            }
        }
    }
    found.sort();
    found
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "একটির বেশি শব্দ খোঁজার ক্ষেত্রে Trie + Backtracking with Node Pruning অপ্রতিদ্বন্দ্বী; প্রুনিং ছাড়া বড় বোর্ডে একই মৃত শাখা বারবার ভিজিট হয়।",
        en: "Trie + Backtracking with live node pruning is the clear winner whenever searching multiple words on a grid.",
      },
      rows: [
        {
          label: "Per-Word Grid DFS",
          time: "O(W * R * C * 3^L)",
          space: "O(L + W)",
          bestWhen: { bn: "মাত্র ১-২টি ছোট শব্দ খুঁজতে হলে", en: "Searching only 1-2 short words" },
          verdict: { bn: "বড় ইনপুটে TLE", en: "TLE on large dictionaries" },
        },
        {
          label: "Trie + Pruning DFS",
          time: "O(S + R * C * 3^L)",
          space: "O(S)",
          bestWhen: { bn: "শত বা হাজার শব্দের ডিকশনারি স্ক্যানিং", en: "Scanning hundreds or thousands of words" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "কোনো শব্দ মিললেই রিটার্ন করে দিলে তার চেয়ে দীর্ঘ শব্দ (যেমন `car` পাওয়ার পর `care`) মিস হয়ে যাবে — ম্যাচ রেকর্ড করেও চাইল্ড শাখায় DFS চালিয়ে যান!",
        en: "Returning immediately after matching a word like `car` misses longer continuations like `care` — keep recursing when children remain.",
      },
      {
        bn: "আগেই রিটার্ন করার সময় বোর্ডের `'#'` চিহ্ন পুনরুদ্ধার না করলে পরবর্তী শব্দগুলো ভেঙে যাবে।",
        en: "Failing to restore `'#'` back to the original character on early returns corrupts the board for later words.",
      },
      {
        bn: "আউটপুট অবশ্যই লেক্সিকোগ্রাফিক ক্রমে সাজানো ও ডুপ্লিকেটমুক্ত হতে হবে।",
        en: "Always deduplicate discovered words and sort the returned list lexicographically.",
      },
    ],
    entryFn: "scanGridWords",
    starterCode: {
      js: `function scanGridWords(board, words) {
  // Build a Trie from words, run 4-directional backtracking with pruning,
  // and return all distinct found words sorted lexicographically.
  return [];
}`,
      csharp: `using System.Collections.Generic;

public class Solution {
    public List<string> ScanGridWords(char[][] board, string[] words) {
        // Build a Trie and run backtracking DFS with dead-branch pruning
        return new List<string>();
    }
}`,
      c: `char **scanGridWords(char **board, int rows, int cols, char **words, int wordCount, int *outCount) {
    // Build a Trie and run backtracking DFS with dead-branch pruning
    *outCount = 0;
    return NULL;
}`,
      rust: `pub fn scan_grid_words(board: Vec<Vec<char>>, words: Vec<String>) -> Vec<String> {
    // Build a Trie and run backtracking DFS with dead-branch pruning
    Vec::new()
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: 'board=4x4, words=["oath","pea","eat","rain"]',
        argsJson: '[[["o","a","a","n"],["e","t","a","e"],["i","h","k","r"],["i","f","l","v"]],["oath","pea","eat","rain"]]',
        expectedJson: '["eat","oath"]',
        explanation: { bn: "ক্লাসিক ৪x৪ গ্রিড; ফলাফল বর্ণানুক্রমে সাজানো।", en: "Classic 4x4 grid with lexicographically sorted output." },
      },
      {
        id: "t2",
        inputDisplay: 'board=[["a","b"],["c","d"]], words=["abcb"]',
        argsJson: '[[["a","b"],["c","d"]],["abcb"]]',
        expectedJson: "[]",
        explanation: { bn: "একই সেল দুবার ব্যবহার নিষিদ্ধ।", en: "Cannot reuse the same cell twice." },
      },
      {
        id: "t3",
        inputDisplay: 'board=[["a","a"]], words=["aaa","aa","a"]',
        argsJson: '[[["a","a"]],["aaa","aa","a"]]',
        expectedJson: '["a","aa"]',
        explanation: { bn: "ওভারল্যাপিং প্রিফিক্স: `a` পাওয়ার পরও `aa` খুঁজতে হবে, `aaa` অসম্ভব।", en: "Overlapping prefixes: continue past `a` to find `aa`, while `aaa` exceeds board size." },
      },
      {
        id: "t4",
        inputDisplay: 'board=3x3, words=["cat","car","care","core","code","cat","tea"]',
        argsJson: '[[["c","a","t"],["o","r","e"],["d","e","s"]],["cat","car","care","core","code","cat","tea"]]',
        expectedJson: '["car","care","cat","code","core"]',
        explanation: { bn: "ডুপ্লিকেট ইনপুট বাদ ও একাধিক প্রিফিক্স ম্যাচিং।", en: "Handles duplicate input words and dense shared prefixes." },
      },
      {
        id: "t5",
        inputDisplay: 'board=[["z"]], words=["z","zz","a"]',
        argsJson: '[[["z"]],["z","zz","a"]]',
        expectedJson: '["z"]',
        explanation: { bn: "১x১ বোর্ড এজ-কেস।", en: "Single-cell board edge case." },
      },
    ],
    relatedLessonSlug: "graphs-bfs-dfs",
  },

  // =========================================================================
  // #63 — Running Stream Median (Heap / Priority Queue, Hard, 1900)
  // =========================================================================
  {
    slug: "running-stream-median",
    number: 63,
    patternId: "heap-pq",
    difficulty: "Hard",
    rating: 1900,
    title: {
      bn: "চলমান ডেটা স্ট্রিমের মধ্যমা",
      en: "Running Stream Median",
    },
    summary: {
      bn: "সংখ্যার একটি চলমান স্ট্রিমের প্রতিটি ধাপে এখন পর্যন্ত দেখা সব উপাদানের সঠিক মধ্যমা (median) নির্ণয় করুন।",
      en: "Given a stream of numbers, return an array containing the exact running median after each incoming element.",
    },
    statement: [
      {
        bn: "একটি সংখ্যার অ্যারে `stream` (দৈর্ঘ্য অন্তত ১) দেওয়া আছে, যেখানে প্রতিটি উপাদান এক এক করে স্ট্রিমে আসছে।",
        en: "You are given an array of numbers `stream` (length at least 1), arriving one element at a time.",
      },
      {
        bn: "প্রতিটি ইনডেক্স `i`-এর জন্য `stream[0..i]` প্রিফিক্সটির সঠিক মধ্যমা (median) হিসাব করুন: প্রিফিক্সে বিজোড় সংখ্যক উপাদান থাকলে সাজানো অবস্থার ঠিক মাঝের উপাদান, আর জোড় সংখ্যক হলে মাঝের দুটি উপাদানের গড় `(mid1 + mid2) / 2`।",
        en: "For every index `i`, compute the exact median of prefix `stream[0..i]`: the middle value when sorted if the count is odd, or the average `(mid1 + mid2) / 2` of the two middle values if even.",
      },
      {
        bn: "`stream.length` দৈর্ঘ্যের একটি অ্যারে `res` রিটার্ন করুন যেখানে `res[i]` হলো `i`-তম ধাপের মধ্যমা।",
        en: "Return an array `res` of length `stream.length` where `res[i]` is the running median at step `i`.",
      },
    ],
    examples: [
      {
        input: "stream = [5, 15, 1, 3]",
        output: "[5, 10, 5, 4]",
        explanation: {
          bn: "`[5] -> 5`, `[5,15] -> 10`, `[1,5,15] -> 5`, `[1,3,5,15] -> (3+5)/2 = 4`।",
          en: "`[5] -> 5`, `[5,15] -> 10`, `[1,5,15] -> 5`, `[1,3,5,15] -> (3+5)/2 = 4`.",
        },
      },
      {
        input: "stream = [2, 3, 4]",
        output: "[2, 2.5, 3]",
        explanation: {
          bn: "জোড় দৈর্ঘ্যের `[2,3]`-এর মধ্যমা ভগ্নাংশ `2.5` হতে পারে।",
          en: "Even-length prefix `[2,3]` yields fractional median `2.5`.",
        },
      },
    ],
    constraints: [
      "1 <= stream.length <= 10^5",
      "-10^5 <= stream[i] <= 10^5",
      "Return exact numeric medians (floating point for .5 halves)",
    ],
    hints: [
      {
        bn: "মধ্যমা জানার জন্য পুরো প্রিফিক্স পুরোপুরি সাজানো থাকার দরকার নেই — শুধু ছোট অর্ধেকের সর্বোচ্চ মান আর বড় অর্ধেকের সর্বনিম্ন মান জানলেই চলে!",
        en: "To know the median you do not need a fully sorted list — you only need the maximum of the lower half and the minimum of the upper half.",
      },
      {
        bn: "ছোট অর্ধেকের জন্য একটি Max-Heap (`low`) এবং বড় অর্ধেকের জন্য একটি Min-Heap (`high`) রাখুন, যাতে সবসময় `low.size === high.size` অথবা `low.size === high.size + 1` থাকে।",
        en: "Maintain a Max-Heap `low` for the smaller half and a Min-Heap `high` for the larger half, enforcing `low.size == high.size` or `low.size == high.size + 1`.",
      },
      {
        bn: "নতুন সংখ্যা আগে `low`-তে পুশ করে `low`-এর শীর্ষ উপাদান `high`-এ পাঠান, তারপর `low.size < high.size` হলে `high`-এর শীর্ষ উপাদান `low`-তে ফিরিয়ে আনুন — এতে অর্ডার ও সাইজ দুই শর্তই একসাথে বজায় থাকে!",
        en: "Push each value to `low`, move `low.pop()` to `high`, and if `low.size < high.size`, move `high.pop()` back to `low` — maintaining both ordering and size invariants cleanly.",
      },
    ],
    breakdown: [
      {
        bn: "মধ্যমার সংজ্ঞা যাচাই করুন: জোড় ও বিজোড় দৈর্ঘ্যে ঠিক কোন উপাদান বা গড় নিতে হবে।",
        en: "Confirm median rules for odd length (`mid`) and even length (`(leftMid + rightMid) / 2`).",
      },
      {
        bn: "ব্রুট-ফোর্স প্রতি ধাপে সর্ট করলে `O(n^2 log n)` লাগে; বাইনারি সার্চ ইনসার্শনেও অ্যারে শিফটিংয়ের কারণে `O(n^2)` লাগে।",
        en: "Re-sorting each step takes `O(n^2 log n)`, and binary-search array insertion still takes `O(n^2)` due to element shifting.",
      },
      {
        bn: "দুটি হিপ (`MaxHeap` + `MinHeap`) ব্যবহার করলে প্রতিটি ইনসার্শন ও রি-ব্যালেন্স `O(log n)` এবং মধ্যমা পড়া `O(1)` হয়।",
        en: "Splitting data across a `MaxHeap` and `MinHeap` makes every insertion/rebalance `O(log n)` and median lookup `O(1)`.",
      },
      {
        bn: "হিপের দুটি ইনভ্যারিয়েন্ট সবসময় যাচাই করুন: (১) `max(low) <= min(high)` এবং (২) `0 <= low.size - high.size <= 1`।",
        en: "Preserve both heap invariants after every element: (1) `max(low) <= min(high)` and (2) `0 <= low.size - high.size <= 1`.",
      },
    ],
    approaches: [
      {
        id: "brute-sort-each-step",
        label: {
          bn: "প্রতি ধাপে প্রিফিক্স পুনরায় সর্ট",
          en: "Re-Sort Prefix Every Step",
        },
        badge: "Brute Force",
        intuition: {
          bn: "প্রতিটি নতুন সংখ্যা `seen` অ্যারেতে যোগ করে পুরো অ্যারেটিকে ছোট থেকে বড় সাজিয়ে মাঝের মানটি বের করি।",
          en: "Append each incoming number into `seen`, sort `seen` numerically at every step, and read the middle element(s).",
        },
        steps: [
          {
            bn: "খালি অ্যারে `seen = []` ও `res = []` তৈরি করুন।",
            en: "Initialize empty arrays `seen = []` and `res = []`.",
          },
          {
            bn: "প্রতিটি `x`-এর জন্য `seen.push(x)` করে `seen.sort((a, b) => a - b)` চালান।",
            en: "For each `x`, append to `seen` and sort numerically with `(a, b) => a - b`.",
          },
          {
            bn: "দৈর্ঘ্য বিজোড় হলে `seen[mid]`, আর জোড় হলে `(seen[mid - 1] + seen[mid]) / 2` যোগ করুন।",
            en: "Push `seen[mid]` when odd or `(seen[mid - 1] + seen[mid]) / 2` when even.",
          },
        ],
        timeComplexity: "O(n^2 log n)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "`i`-তম ধাপে `i` উপাদান সর্ট করতে `O(i log i)` লাগে, মোট যোগফল `O(n^2 log n)`।",
          en: "Sorting `i` elements at step `i` costs `O(i log i)`, summing to `O(n^2 log n)`.",
        },
        spaceExplain: {
          bn: "সব দেখা উপাদান সংরক্ষণের জন্য `O(n)` অ্যারে।",
          en: "`O(n)` storage for the accumulated elements.",
        },
        pros: {
          bn: "অত্যন্ত সংক্ষিপ্ত এবং সঠিকতা যাচাইয়ের জন্য দারুণ রেফারেন্স।",
          en: "Trivial to write and ideal as a ground-truth oracle for testing.",
        },
        cons: {
          bn: "`n = 10^5` হলে অসহনীয়ভাবে ধীর।",
          en: "Prohibitively slow for large streams (`n = 10^5`).",
        },
        code: {
          js: `function runningStreamMedians(stream) {
  const seen = [];
  const res = [];
  for (let i = 0; i < stream.length; i++) {
    seen.push(stream[i]);
    seen.sort((a, b) => a - b);
    const n = seen.length;
    const mid = n >> 1;
    if (n % 2 === 1) {
      res.push(seen[mid]);
    } else {
      res.push((seen[mid - 1] + seen[mid]) / 2);
    }
  }
  return res;
}`,
          csharp: `using System.Collections.Generic;

public class Solution {
    public double[] RunningStreamMedians(int[] stream) {
        var seen = new List<int>(stream.Length);
        var res = new double[stream.Length];
        for (int i = 0; i < stream.Length; i++) {
            seen.Add(stream[i]);
            seen.Sort();
            int n = seen.Count;
            int mid = n / 2;
            res[i] = (n % 2 == 1) ? seen[mid] : (seen[mid - 1] + seen[mid]) / 2.0;
        }
        return res;
    }
}`,
          c: `#include <stdlib.h>

static int cmpInt(const void *a, const void *b) {
    int x = *(const int *)a;
    int y = *(const int *)b;
    return (x > y) - (x < y);
}

double *runningStreamMediansBrute(const int *stream, int n) {
    int *seen = (int *)malloc(sizeof(int) * (size_t)n);
    double *res = (double *)malloc(sizeof(double) * (size_t)n);
    for (int i = 0; i < n; i++) {
        seen[i] = stream[i];
        int len = i + 1;
        qsort(seen, (size_t)len, sizeof(int), cmpInt);
        int mid = len / 2;
        res[i] = (len % 2 == 1) ? (double)seen[mid] : (seen[mid - 1] + seen[mid]) / 2.0;
    }
    free(seen);
    return res;
}`,
          rust: `pub fn running_stream_medians_brute(stream: &[i32]) -> Vec<f64> {
    let mut seen = Vec::with_capacity(stream.len());
    let mut res = Vec::with_capacity(stream.len());
    for &x in stream {
        seen.push(x);
        seen.sort_unstable();
        let n = seen.len();
        let mid = n / 2;
        let med = if n % 2 == 1 {
            seen[mid] as f64
        } else {
            (seen[mid - 1] as f64 + seen[mid] as f64) / 2.0
        };
        res.push(med);
    }
    res
}`,
        },
      },
      {
        id: "better-binary-search-insert",
        label: {
          bn: "বাইনারি সার্চ দিয়ে সর্টেড ইনসার্শন",
          en: "Binary Search Sorted Insertion",
        },
        badge: "Better",
        intuition: {
          bn: "প্রতি ধাপে পুরো অ্যারে সর্ট না করে অ্যারেটি আগে থেকেই সর্টেড রাখি এবং নতুন সংখ্যার সঠিক অবস্থান বাইনারি সার্চে `O(log n)` সময়ে খুঁজে ইনসার্ট করি।",
          en: "Keep the prefix array sorted at all times, locating each new element's insertion index via `O(log n)` binary search.",
        },
        steps: [
          {
            bn: "সর্টেড অ্যারে `sorted` রাখুন এবং প্রতিটি নতুন `x`-এর জন্য লোয়ার-বাউন্ড বাইনারি সার্চ চালান।",
            en: "Maintain a `sorted` list and run lower-bound binary search for each incoming `x`.",
          },
          {
            bn: "পাওয়া ইনডেক্সে `x` ইনসার্ট করুন।",
            en: "Insert `x` at the discovered index.",
          },
          {
            bn: "`O(1)` সময়ে মাঝের উপাদান বা দুটি মাঝের উপাদানের গড় নিয়ে `res`-এ রাখুন।",
            en: "Read the middle element(s) in `O(1)` and append to `res`.",
          },
        ],
        timeComplexity: "O(n^2)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "বাইনারি সার্চ `O(log n)` হলেও অ্যারেতে মাঝে ইনসার্ট করতে ডানের উপাদানগুলো সরাতে `O(n)` লাগে, মোট `O(n^2)`।",
          en: "Binary search is `O(log n)`, but shifting array elements on insertion takes `O(n)` per step, totaling `O(n^2)`.",
        },
        spaceExplain: {
          bn: "সর্টেড প্রিফিক্স ধরে রাখতে `O(n)` মেমরি।",
          en: "`O(n)` memory for the sorted prefix.",
        },
        pros: {
          bn: "প্রতি ধাপে সর্ট করার তুলনায় অনেক কম তুলনা ও ভালো ক্যাশ লোকালিটি।",
          en: "Much faster constant factors and cache locality than full re-sorting.",
        },
        cons: {
          bn: "অ্যারে শিফটিংয়ের কারণে এখনো কোয়াড্রাটিক `O(n^2)`।",
          en: "Still quadratic `O(n^2)` worst case due to linear array shifts.",
        },
        code: {
          js: `function runningStreamMedians(stream) {
  const sorted = [];
  const res = [];
  for (let i = 0; i < stream.length; i++) {
    const x = stream[i];
    let lo = 0;
    let hi = sorted.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (sorted[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    sorted.splice(lo, 0, x);
    const n = sorted.length;
    const mid = n >> 1;
    res.push(n % 2 === 1 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2);
  }
  return res;
}`,
          csharp: `using System.Collections.Generic;

public class Solution {
    public double[] RunningStreamMedians(int[] stream) {
        var sorted = new List<int>(stream.Length);
        var res = new double[stream.Length];
        for (int i = 0; i < stream.Length; i++) {
            int x = stream[i];
            int idx = sorted.BinarySearch(x);
            if (idx < 0) idx = ~idx;
            sorted.Insert(idx, x);
            int n = sorted.Count;
            int mid = n / 2;
            res[i] = (n % 2 == 1) ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2.0;
        }
        return res;
    }
}`,
          c: `#include <stdlib.h>
#include <string.h>

double *runningStreamMediansInsert(const int *stream, int n) {
    int *sorted = (int *)malloc(sizeof(int) * (size_t)n);
    double *res = (double *)malloc(sizeof(double) * (size_t)n);
    int len = 0;
    for (int i = 0; i < n; i++) {
        int x = stream[i];
        int lo = 0, hi = len;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (sorted[mid] < x) lo = mid + 1;
            else hi = mid;
        }
        memmove(&sorted[lo + 1], &sorted[lo], sizeof(int) * (size_t)(len - lo));
        sorted[lo] = x;
        len++;
        int mid = len / 2;
        res[i] = (len % 2 == 1) ? (double)sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2.0;
    }
    free(sorted);
    return res;
}`,
          rust: `pub fn running_stream_medians_insert(stream: &[i32]) -> Vec<f64> {
    let mut sorted = Vec::with_capacity(stream.len());
    let mut res = Vec::with_capacity(stream.len());
    for &x in stream {
        let pos = sorted.partition_point(|&v| v < x);
        sorted.insert(pos, x);
        let n = sorted.len();
        let mid = n / 2;
        res.push(if n % 2 == 1 {
            sorted[mid] as f64
        } else {
            (sorted[mid - 1] as f64 + sorted[mid] as f64) / 2.0
        });
    }
    res
}`,
        },
      },
      {
        id: "optimal-two-heaps",
        label: {
          bn: "দুটি হিপ (Max-Heap + Min-Heap)",
          en: "Two Heaps (Max-Heap + Min-Heap)",
        },
        badge: "Optimal",
        intuition: {
          bn: "ডেটাকে দুই ভাগে ভাগ করি: ছোট অর্ধেক `low` (Max-Heap) এবং বড় অর্ধেক `high` (Min-Heap)। ফলে মাঝের এক বা দুটি সংখ্যা সবসময় দুই হিপের রুটেই `O(1)` সময়ে প্রস্তুত থাকে!",
          en: "Partition numbers into a Max-Heap `low` (lower half) and a Min-Heap `high` (upper half) so the median sits directly at the heap tops in `O(1)`.",
        },
        steps: [
          {
            bn: "ছোট অর্ধেকের জন্য Max-Heap `low` এবং বড় অর্ধেকের জন্য Min-Heap `high` তৈরি করুন।",
            en: "Initialize a Max-Heap `low` and a Min-Heap `high`.",
          },
          {
            bn: "প্রতিটি `x`-কে আগে `low`-তে পুশ করে `low`-এর শীর্ষ মান `high`-এ সরান; এরপর `low.size < high.size` হলে `high`-এর শীর্ষ মান `low`-তে ফিরিয়ে আনুন।",
            en: "Push `x` into `low`, move `low.pop()` to `high`, and rebalance by moving `high.pop()` to `low` whenever `low.size < high.size`.",
          },
          {
            bn: "`low.size > high.size` হলে `low.peek()`, নতুবা `(low.peek() + high.peek()) / 2` যোগ করুন।",
            en: "Record `low.peek()` if `low.size > high.size`, else `(low.peek() + high.peek()) / 2`.",
          },
        ],
        timeComplexity: "O(n log n)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "প্রতিটি উপাদানের জন্য সর্বোচ্চ ৩টি `O(log n)` হিপ অপারেশন ও ১টি `O(1)` মধ্যমা রিড।",
          en: "At most three `O(log n)` heap operations and one `O(1)` median lookup per stream element.",
        },
        spaceExplain: {
          bn: "সব `n` উপাদান দুই হিপের মধ্যে ভাগ হয়ে মোট `O(n)` স্পেস নেয়।",
          en: "All `n` elements are partitioned cleanly across the two heaps in `O(n)` total space.",
        },
        pros: {
          bn: "রিয়েল-টাইম স্ট্রিমিং `10^5+` উপাদানে অনায়াসে চলে।",
          en: "Handles `10^5+` streaming elements effortlessly in real time.",
        },
        cons: {
          bn: "জাভাস্ক্রিপ্ট ও সি-তে বিল্ট-ইন হিপ না থাকায় ছোট হিপ হেল্পার নিজে লিখতে হয়।",
          en: "JavaScript and C require writing a compact binary heap helper since none is built in.",
        },
        code: {
          js: `class BinaryHeap {
  constructor(compare) {
    this.data = [];
    this.compare = compare;
  }
  get size() {
    return this.data.length;
  }
  peek() {
    return this.data[0];
  }
  push(val) {
    const a = this.data;
    a.push(val);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.compare(a[i], a[p]) < 0) {
        const tmp = a[i];
        a[i] = a[p];
        a[p] = tmp;
        i = p;
      } else {
        break;
      }
    }
  }
  pop() {
    const a = this.data;
    const top = a[0];
    const last = a.pop();
    if (a.length > 0) {
      a[0] = last;
      let i = 0;
      const n = a.length;
      while (true) {
        let best = i;
        const l = i * 2 + 1;
        const r = l + 1;
        if (l < n && this.compare(a[l], a[best]) < 0) best = l;
        if (r < n && this.compare(a[r], a[best]) < 0) best = r;
        if (best === i) break;
        const tmp = a[i];
        a[i] = a[best];
        a[best] = tmp;
        i = best;
      }
    }
    return top;
  }
}

function runningStreamMedians(stream) {
  const low = new BinaryHeap((a, b) => b - a);  // Max-Heap for lower half
  const high = new BinaryHeap((a, b) => a - b); // Min-Heap for upper half
  const res = [];

  for (let i = 0; i < stream.length; i++) {
    low.push(stream[i]);
    high.push(low.pop());
    if (low.size < high.size) {
      low.push(high.pop());
    }
    if (low.size > high.size) {
      res.push(low.peek());
    } else {
      res.push((low.peek() + high.peek()) / 2);
    }
  }
  return res;
}`,
          csharp: `using System.Collections.Generic;

public class Solution {
    public double[] RunningStreamMedians(int[] stream) {
        var low = new PriorityQueue<int, int>();  // Max-Heap via negated priority
        var high = new PriorityQueue<int, int>(); // Min-Heap
        var res = new double[stream.Length];

        for (int i = 0; i < stream.Length; i++) {
            int x = stream[i];
            low.Enqueue(x, -x);
            int moved = low.Dequeue();
            high.Enqueue(moved, moved);
            if (low.Count < high.Count) {
                int back = high.Dequeue();
                low.Enqueue(back, -back);
            }
            res[i] = low.Count > high.Count
                ? low.Peek()
                : (low.Peek() + high.Peek()) / 2.0;
        }
        return res;
    }
}`,
          c: `#include <stdlib.h>

static void pushHeap(int *h, int *sz, int val, int isMax) {
    int i = (*sz)++;
    h[i] = val;
    while (i > 0) {
        int p = (i - 1) / 2;
        int better = isMax ? (h[i] > h[p]) : (h[i] < h[p]);
        if (!better) break;
        int tmp = h[i]; h[i] = h[p]; h[p] = tmp;
        i = p;
    }
}

static int popHeap(int *h, int *sz, int isMax) {
    int top = h[0];
    h[0] = h[--(*sz)];
    int i = 0;
    while (1) {
        int best = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < *sz && (isMax ? h[l] > h[best] : h[l] < h[best])) best = l;
        if (r < *sz && (isMax ? h[r] > h[best] : h[r] < h[best])) best = r;
        if (best == i) break;
        int tmp = h[i]; h[i] = h[best]; h[best] = tmp;
        i = best;
    }
    return top;
}

double *runningStreamMedians(const int *stream, int n) {
    int *low = (int *)malloc(sizeof(int) * (size_t)(n + 1));
    int *high = (int *)malloc(sizeof(int) * (size_t)(n + 1));
    double *res = (double *)malloc(sizeof(double) * (size_t)n);
    int lowSz = 0, highSz = 0;

    for (int i = 0; i < n; i++) {
        pushHeap(low, &lowSz, stream[i], 1);
        pushHeap(high, &highSz, popHeap(low, &lowSz, 1), 0);
        if (lowSz < highSz) {
            pushHeap(low, &lowSz, popHeap(high, &highSz, 0), 1);
        }
        res[i] = (lowSz > highSz) ? (double)low[0] : (low[0] + high[0]) / 2.0;
    }
    free(low);
    free(high);
    return res;
}`,
          rust: `use std::cmp::Reverse;
use std::collections::BinaryHeap;

pub fn running_stream_medians(stream: &[i32]) -> Vec<f64> {
    let mut low: BinaryHeap<i32> = BinaryHeap::new();
    let mut high: BinaryHeap<Reverse<i32>> = BinaryHeap::new();
    let mut res = Vec::with_capacity(stream.len());

    for &x in stream {
        low.push(x);
        if let Some(moved) = low.pop() {
            high.push(Reverse(moved));
        }
        if low.len() < high.len() {
            if let Some(Reverse(back)) = high.pop() {
                low.push(back);
            }
        }
        let med = if low.len() > high.len() {
            *low.peek().unwrap() as f64
        } else {
            (*low.peek().unwrap() as f64 + high.peek().unwrap().0 as f64) / 2.0
        };
        res.push(med);
    }
    res
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "Two Heaps (Max-Heap + Min-Heap) হলো স্ট্রিমিং মধ্যমা নির্ণয়ের আদর্শ `O(n log n)` সমাধান; প্রতিটি মধ্যমা `O(1)` সময়ে পাওয়া যায়।",
        en: "Two Heaps (Max-Heap + Min-Heap) is the canonical `O(n log n)` streaming median algorithm with `O(1)` median reads.",
      },
      rows: [
        {
          label: "Re-Sort Each Step",
          time: "O(n^2 log n)",
          space: "O(n)",
          bestWhen: { bn: "খুব ছোট ইনপুট ও ভ্যালিডেশন", en: "Tiny inputs and sanity checks" },
          verdict: { bn: "অত্যন্ত ধীর", en: "Way too slow" },
        },
        {
          label: "Binary Search Insert",
          time: "O(n^2)",
          space: "O(n)",
          bestWhen: { bn: "মাঝারি ডেটাসেট (n <= 5000)", en: "Moderate datasets (n <= 5000)" },
          verdict: { bn: "শিফট ওভারহেড", en: "Shift overhead" },
        },
        {
          label: "Two Heaps",
          time: "O(n log n)",
          space: "O(n)",
          bestWhen: { bn: "বড় অনলাইন স্ট্রিম ও প্রোডাকশন সিস্টেম", en: "Large online streams and production telemetry" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "জাভাস্ক্রিপ্টে `arr.sort()` কম্পারেটর ছাড়া স্ট্রিং হিসেবে সাজায় (`10 < 2`) — সবসময় `(a, b) => a - b` দিন।",
        en: "In JavaScript, `arr.sort()` without a comparator sorts lexicographically (`10 < 2`) — always pass `(a, b) => a - b`.",
      },
      {
        bn: "শুধু `low.size` ও `high.size` সমান রাখলেই হবে না; `low`-এর সর্বোচ্চ উপাদান `high`-এর সর্বনিম্ন উপাদানের চেয়ে বড় হয়ে গেলে মধ্যমা ভুল হবে।",
        en: "Balancing heap sizes alone is insufficient — you must also guarantee `max(low) <= min(high)` via the push-transfer-rebalance flow.",
      },
      {
        bn: "সি/সি#-এ `(a + b) / 2` ইন্টিজার ডিভিশন করলে `.5` অংশ হারিয়ে যাবে — `2.0` দিয়ে ফ্লোটিং-পয়েন্ট ভাগ করুন।",
        en: "Integer division `(a + b) / 2` in C/C# truncates `.5` halves — divide by `2.0` in floating point.",
      },
    ],
    entryFn: "runningStreamMedians",
    starterCode: {
      js: `function runningStreamMedians(stream) {
  // Maintain a Max-Heap for the lower half and Min-Heap for the upper half
  return [];
}`,
      csharp: `public class Solution {
    public double[] RunningStreamMedians(int[] stream) {
        // Use two PriorityQueues (Max-Heap + Min-Heap) for O(n log n)
        return new double[stream.Length];
    }
}`,
      c: `double *runningStreamMedians(const int *stream, int n) {
    // Use a binary max-heap and min-heap for O(n log n)
    return NULL;
}`,
      rust: `pub fn running_stream_medians(stream: &[i32]) -> Vec<f64> {
    // Use BinaryHeap<i32> and BinaryHeap<Reverse<i32>> for O(n log n)
    Vec::new()
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: "[5, 15, 1, 3]",
        argsJson: "[[5,15,1,3]]",
        expectedJson: "[5,10,5,4]",
        explanation: { bn: "বিজোড় ও জোড় উভয় ধাপের পূর্ণসংখ্যার মধ্যমা।", en: "Alternating odd and even steps with integer medians." },
      },
      {
        id: "t2",
        inputDisplay: "[2, 3, 4]",
        argsJson: "[[2,3,4]]",
        expectedJson: "[2,2.5,3]",
        explanation: { bn: "অর্ধ-ভগ্নাংশ `2.5` মধ্যমা যাচাই।", en: "Verifies exact `.5` fractional median." },
      },
      {
        id: "t3",
        inputDisplay: "[-5, -1, -3, -2, -4]",
        argsJson: "[[-5,-1,-3,-2,-4]]",
        expectedJson: "[-5,-3,-3,-2.5,-3]",
        explanation: { bn: "ঋণাত্মক সংখ্যার স্ট্রিমে হিপ অর্ডারিং।", en: "Negative stream values verifying heap ordering." },
      },
      {
        id: "t4",
        inputDisplay: "[7]",
        argsJson: "[[7]]",
        expectedJson: "[7]",
        explanation: { bn: "একক উপাদানের স্ট্রিম।", en: "Single-element stream edge case." },
      },
      {
        id: "t5",
        inputDisplay: "[4, 4, 4, 4]",
        argsJson: "[[4,4,4,4]]",
        expectedJson: "[4,4,4,4]",
        explanation: { bn: "সব উপাদান সমান (ডুপ্লিকেট) হলে মধ্যমা অপরিবর্তিত।", en: "All duplicate values keep median constant." },
      },
    ],
    relatedLessonSlug: "csharp-collections-namespaces",
  },

  // =========================================================================
  // #64 — Non-Attacking Queens (Backtracking, Hard, 1900)
  // =========================================================================
  {
    slug: "non-attacking-queens",
    number: 64,
    patternId: "backtracking",
    difficulty: "Hard",
    rating: 1900,
    title: {
      bn: "আক্রমণমুক্ত কুইন বিন্যাস গণনা",
      en: "Non-Attacking Queens",
    },
    summary: {
      bn: "একটি `n x n` দাবা বোর্ডে `n` টি কুইনকে পরস্পরকে আক্রমণ না করে মোট কতটি ভিন্ন উপায়ে বসানো যায় তা নির্ণয় করুন।",
      en: "Return the total number of distinct ways to place `n` queens on an `n x n` chessboard so that no two queens attack each other.",
    },
    statement: [
      {
        bn: "একটি পূর্ণসংখ্যা `n` (`1 <= n <= 9`) দেওয়া আছে। আপনাকে একটি `n x n` দাবা বোর্ডে ঠিক `n` টি কুইন এমনভাবে বসাতে হবে যাতে কোনো দুটি কুইন একে অপরকে আক্রমণ করতে না পারে।",
        en: "Given an integer `n` (`1 <= n <= 9`), place `n` queens on an `n x n` chessboard such that no two queens can attack one another.",
      },
      {
        bn: "একটি কুইন তার একই সারি (row), একই কলাম (column) এবং উভয় কর্ণ (main diagonal ও anti-diagonal) বরাবর যেকোনো দূরত্বের কুইনকে আক্রমণ করতে পারে।",
        en: "A queen attacks any piece sharing its same row, same column, main diagonal (`row - col`), or anti-diagonal (`row + col`).",
      },
      {
        bn: "সমস্ত বৈধ ও স্বতন্ত্র বিন্যাসের মোট সংখ্যা রিটার্ন করুন।",
        en: "Return the total count of distinct valid placements.",
      },
    ],
    examples: [
      {
        input: "n = 4",
        output: "2",
        explanation: {
          bn: "`4 x 4` বোর্ডে মাত্র ২টি বৈধ কুইন বিন্যাস আছে: কলাম `[1,3,0,2]` এবং `[2,0,3,1]`।",
          en: "A `4 x 4` board has exactly 2 valid solutions: columns `[1,3,0,2]` and `[2,0,3,1]`.",
        },
      },
      {
        input: "n = 1",
        output: "1",
        explanation: {
          bn: "`1 x 1` বোর্ডে একমাত্র ঘরেই কুইন বসানো যায়।",
          en: "A `1 x 1` board has 1 trivial placement.",
        },
      },
    ],
    constraints: [
      "1 <= n <= 9",
      "Return the exact count as a non-negative integer",
    ],
    hints: [
      {
        bn: "প্রতি সারিতে ঠিক একটিই কুইন বসবে — তাই সারি বাই সারি (`row = 0..n-1`) এগোলে একই সারির সংঘর্ষ আপনাআপনি দূর হয়।",
        en: "Every row must hold exactly one queen, so recursing row-by-row (`row = 0..n-1`) eliminates row conflicts automatically.",
      },
      {
        bn: "একই প্রধান কর্ণে (main diagonal) `row - col` ধ্রুবক থাকে, আর একই বিপরীত কর্ণে (anti-diagonal) `row + col` ধ্রুবক থাকে।",
        en: "Cells on the same main diagonal share `row - col`, while cells on the same anti-diagonal share `row + col`.",
      },
      {
        bn: "কলাম ও দুই কর্ণের দখলকে ৩টি ইন্টিজার বিটমাস্ক (`cols`, `diag1`, `diag2`) হিসেবে রাখলে পরের সারিতে শিফট (`<< 1`, `>>> 1`) ও `avail & -avail` দিয়ে মুহূর্তেই বৈধ ঘর পাওয়া যায়!",
        en: "Encoding occupied columns and both diagonals as 3 integer bitmasks (`cols`, `diag1`, `diag2`) lets you shift attacks per row (`<< 1`, `>>> 1`) and jump directly across valid cells via `avail & -avail`.",
      },
    ],
    breakdown: [
      {
        bn: "প্রথম ধাপ: সারি-ভিত্তিক ব্যাকট্র্যাকিংয়ে আগের সারিগুলো স্ক্যান করে `col` ও `|r - row| === |c - col|` যাচাই করুন।",
        en: "Step 1: Start with row-by-row backtracking checking all previous rows in `O(n)` per placement.",
      },
      {
        bn: "দ্বিতীয় ধাপ: ৩টি বুলিয়ান অ্যারে (`usedCol`, `usedDiag1`, `usedDiag2`) দিয়ে প্রতিটি সংঘর্ষ যাচাইকে `O(1)` করুন।",
        en: "Step 2: Replace the `O(n)` scan with `O(1)` boolean lookup arrays for columns and both diagonals.",
      },
      {
        bn: "তৃতীয় ধাপ: বুলিয়ান অ্যারেগুলোকে বিটমাস্কে রূপান্তর করুন — নিচের সারিতে নামলে `diag1` বামে (`<< 1`) আর `diag2` ডানে (`>>> 1`) এক ঘর সরে যায়।",
        en: "Step 3: Compress lookup arrays into bitmasks — descending one row shifts `diag1` left (`<< 1`) and `diag2` right (`>>> 1`).",
      },
      {
        bn: "`avail = allMask & ~(cols | diag1 | diag2)` দিয়ে সরাসরি শুধু নিরাপদ কলামগুলোতে লাফ দিন।",
        en: "Use `avail = allMask & ~(cols | diag1 | diag2)` and isolate lowest set bits with `bit = avail & -avail`.",
      },
    ],
    approaches: [
      {
        id: "brute-board-scan",
        label: {
          bn: "ব্যাকট্র্যাকিং + O(n) পূর্ববর্তী সারি স্ক্যান",
          en: "Backtracking with O(n) Board Scan",
        },
        badge: "Brute Force",
        intuition: {
          bn: "প্রতিটি সারিতে প্রতিটি কলাম চেষ্টা করি এবং আগের বসানো সব কুইনের সাথে কলাম বা কর্ণের সংঘর্ষ আছে কি না লুপ চালিয়ে দেখি।",
          en: "Try every column in the current row and scan all previously placed queens to verify no column or diagonal clash.",
        },
        steps: [
          {
            bn: "`queenCol[row]` অ্যারেতে প্রতিটি সারির কুইনের কলাম রাখুন।",
            en: "Store placed column positions in `queenCol[row]`.",
          },
          {
            bn: "`(row, col)` নিরাপদ কি না দেখতে `r = 0..row-1` লুপ চালিয়ে `queenCol[r] === col` এবং `Math.abs(queenCol[r] - col) === row - r` চেক করুন।",
            en: "Check safety for `(row, col)` by looping `r = 0..row-1` for `queenCol[r] === col` or `Math.abs(queenCol[r] - col) === row - r`.",
          },
          {
            bn: "`row === n` পৌঁছালে কাউন্ট ১ বাড়ান।",
            en: "Increment the solution count whenever `row === n`.",
          },
        ],
        timeComplexity: "O(n! * n)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "বৈধ শাখাগুলো খুঁজতে সর্বাধিক `O(n!)` স্টেট এবং প্রতিটি যাচাইয়ে `O(n)` স্ক্যান।",
          en: "Explores `O(n!)` pruned states with an `O(n)` validation scan at each candidate cell.",
        },
        spaceExplain: {
          bn: "`queenCol` অ্যারে ও রিকার্সন স্ট্যাক মিলিয়ে `O(n)`।",
          en: "`O(n)` for `queenCol` and call stack.",
        },
        pros: {
          bn: "কোনো ইনডেক্স অফসেট বা বিট অপারেশন ছাড়াই সবচেয়ে সহজে বোঝা যায়।",
          en: "Easiest to reason about with zero diagonal offset math.",
        },
        cons: {
          bn: "প্রতিটি ঘর চেক করতে `O(n)` অতিরিক্ত লুপ চালায়।",
          en: "Pays an extra `O(n)` scan factor on every candidate placement.",
        },
        code: {
          js: `function countNonAttackingQueens(n) {
  const queenCol = new Array(n).fill(-1);
  let count = 0;

  function isSafe(row, col) {
    for (let r = 0; r < row; r++) {
      const c = queenCol[r];
      if (c === col || Math.abs(c - col) === row - r) {
        return false;
      }
    }
    return true;
  }

  function dfs(row) {
    if (row === n) {
      count++;
      return;
    }
    for (let col = 0; col < n; col++) {
      if (isSafe(row, col)) {
        queenCol[row] = col;
        dfs(row + 1);
      }
    }
  }

  dfs(0);
  return count;
}`,
          csharp: `using System;

public class Solution {
    public int CountNonAttackingQueens(int n) {
        int[] queenCol = new int[n];
        int count = 0;

        bool IsSafe(int row, int col) {
            for (int r = 0; r < row; r++) {
                int c = queenCol[r];
                if (c == col || Math.Abs(c - col) == row - r) return false;
            }
            return true;
        }

        void Dfs(int row) {
            if (row == n) { count++; return; }
            for (int col = 0; col < n; col++) {
                if (IsSafe(row, col)) {
                    queenCol[row] = col;
                    Dfs(row + 1);
                }
            }
        }

        Dfs(0);
        return count;
    }
}`,
          c: `#include <stdlib.h>

static int isSafe(const int *queenCol, int row, int col) {
    for (int r = 0; r < row; r++) {
        int c = queenCol[r];
        if (c == col || abs(c - col) == row - r) return 0;
    }
    return 1;
}

static void dfsScan(int n, int row, int *queenCol, int *count) {
    if (row == n) { (*count)++; return; }
    for (int col = 0; col < n; col++) {
        if (isSafe(queenCol, row, col)) {
            queenCol[row] = col;
            dfsScan(n, row + 1, queenCol, count);
        }
    }
}

int countNonAttackingQueensBrute(int n) {
    int queenCol[16];
    int count = 0;
    dfsScan(n, 0, queenCol, &count);
    return count;
}`,
          rust: `fn is_safe(queen_col: &[i32], row: usize, col: i32) -> bool {
    for (r, &c) in queen_col.iter().enumerate().take(row) {
        if c == col || (c - col).abs() == (row - r) as i32 {
            return false;
        }
    }
    true
}

fn dfs(n: usize, row: usize, queen_col: &mut [i32], count: &mut i32) {
    if row == n {
        *count += 1;
        return;
    }
    for col in 0..n as i32 {
        if is_safe(queen_col, row, col) {
            queen_col[row] = col;
            dfs(n, row + 1, queen_col, count);
        }
    }
}

pub fn count_non_attacking_queens_brute(n: i32) -> i32 {
    let n = n as usize;
    let mut queen_col = vec![-1; n];
    let mut count = 0;
    dfs(n, 0, &mut queen_col, &mut count);
    count
}`,
        },
      },
      {
        id: "better-array-lookup",
        label: {
          bn: "কলাম ও ডায়াগোনাল অ্যারে O(1) লুকআপ",
          en: "Column & Diagonal Arrays (O(1) Lookup)",
        },
        badge: "Better",
        intuition: {
          bn: "প্রতিটি কলাম, প্রধান কর্ণ (`row - col + n - 1`) ও বিপরীত কর্ণ (`row + col`) দখলকৃত কি না তিনটি বুলিয়ান অ্যারেতে রাখলে `O(1)` সময়েই সংঘর্ষ যাচাই করা যায়।",
          en: "Track occupied columns, main diagonals (`row - col + n - 1`), and anti-diagonals (`row + col`) in three boolean arrays for `O(1)` conflict checks.",
        },
        steps: [
          {
            bn: "`cols[n]`, `diag1[2*n - 1]` এবং `diag2[2*n - 1]` বুলিয়ান অ্যারে তৈরি করুন।",
            en: "Allocate boolean arrays `cols[n]`, `diag1[2*n - 1]`, and `diag2[2*n - 1]`.",
          },
          {
            bn: "`d1 = row - col + n - 1` এবং `d2 = row + col` ফাঁকা থাকলে চিহ্নিত করে পরের সারিতে যান।",
            en: "When `cols[col]`, `diag1[d1]`, and `diag2[d2]` are all false, mark them true and recurse to `row + 1`.",
          },
          {
            bn: "ব্যাকট্র্যাক করে ফেরার সময় তিনটি ফ্ল্যাগ আবার `false` করে দিন।",
            en: "Reset all three flags back to `false` on backtrack.",
          },
        ],
        timeComplexity: "O(n!)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "প্রতিটি সম্ভাব্য ঘরে `O(1)` সংঘর্ষ চেক; মোট অনুসন্ধান গাছ `O(n!)`।",
          en: "`O(1)` conflict check per cell across the `O(n!)` pruned search tree.",
        },
        spaceExplain: {
          bn: "তিনটি ছোট অ্যারে ও রিকার্সন স্ট্যাক মিলিয়ে `O(n)`।",
          en: "`O(n)` for the three tracking arrays and recursion stack.",
        },
        pros: {
          bn: "পরিষ্কার কোড এবং `O(1)` সংঘর্ষ লুকআপ — ইন্টারভিউয়ে ব্যাখ্যা করা খুব সহজ।",
          en: "Clean, readable, and `O(1)` conflict lookups — very easy to explain in interviews.",
        },
        cons: {
          bn: "প্রতি সারিতে তবুও `0..n-1` সব কলাম লুপ করে চেক করতে হয়।",
          en: "Still loops over all `n` columns at every row including blocked ones.",
        },
        code: {
          js: `function countNonAttackingQueens(n) {
  const usedCol = new Uint8Array(n);
  const usedDiag1 = new Uint8Array(2 * n - 1);
  const usedDiag2 = new Uint8Array(2 * n - 1);
  let count = 0;

  function dfs(row) {
    if (row === n) {
      count++;
      return;
    }
    for (let col = 0; col < n; col++) {
      const d1 = row - col + n - 1;
      const d2 = row + col;
      if (usedCol[col] || usedDiag1[d1] || usedDiag2[d2]) continue;
      usedCol[col] = 1;
      usedDiag1[d1] = 1;
      usedDiag2[d2] = 1;
      dfs(row + 1);
      usedCol[col] = 0;
      usedDiag1[d1] = 0;
      usedDiag2[d2] = 0;
    }
  }

  dfs(0);
  return count;
}`,
          csharp: `public class Solution {
    public int CountNonAttackingQueens(int n) {
        var usedCol = new bool[n];
        var usedDiag1 = new bool[2 * n - 1];
        var usedDiag2 = new bool[2 * n - 1];
        int count = 0;

        void Dfs(int row) {
            if (row == n) { count++; return; }
            for (int col = 0; col < n; col++) {
                int d1 = row - col + n - 1;
                int d2 = row + col;
                if (usedCol[col] || usedDiag1[d1] || usedDiag2[d2]) continue;
                usedCol[col] = usedDiag1[d1] = usedDiag2[d2] = true;
                Dfs(row + 1);
                usedCol[col] = usedDiag1[d1] = usedDiag2[d2] = false;
            }
        }

        Dfs(0);
        return count;
    }
}`,
          c: `static void dfsLookup(int n, int row, int *colUsed, int *d1Used, int *d2Used, int *count) {
    if (row == n) { (*count)++; return; }
    for (int col = 0; col < n; col++) {
        int d1 = row - col + n - 1;
        int d2 = row + col;
        if (colUsed[col] || d1Used[d1] || d2Used[d2]) continue;
        colUsed[col] = d1Used[d1] = d2Used[d2] = 1;
        dfsLookup(n, row + 1, colUsed, d1Used, d2Used, count);
        colUsed[col] = d1Used[d1] = d2Used[d2] = 0;
    }
}

int countNonAttackingQueensLookup(int n) {
    int colUsed[16] = {0}, d1Used[32] = {0}, d2Used[32] = {0};
    int count = 0;
    dfsLookup(n, 0, colUsed, d1Used, d2Used, &count);
    return count;
}`,
          rust: `fn dfs(
    n: usize,
    row: usize,
    cols: &mut [bool],
    d1: &mut [bool],
    d2: &mut [bool],
    count: &mut i32,
) {
    if row == n {
        *count += 1;
        return;
    }
    for col in 0..n {
        let i1 = row + n - 1 - col;
        let i2 = row + col;
        if cols[col] || d1[i1] || d2[i2] {
            continue;
        }
        cols[col] = true;
        d1[i1] = true;
        d2[i2] = true;
        dfs(n, row + 1, cols, d1, d2, count);
        cols[col] = false;
        d1[i1] = false;
        d2[i2] = false;
    }
}

pub fn count_non_attacking_queens_lookup(n: i32) -> i32 {
    let n = n as usize;
    let mut cols = vec![false; n];
    let mut d1 = vec![false; 2 * n - 1];
    let mut d2 = vec![false; 2 * n - 1];
    let mut count = 0;
    dfs(n, 0, &mut cols, &mut d1, &mut d2, &mut count);
    count
}`,
        },
      },
      {
        id: "optimal-bitmask-backtracking",
        label: {
          bn: "বিটমাস্ক ব্যাকট্র্যাকিং",
          en: "Bitmask Backtracking",
        },
        badge: "Optimal",
        intuition: {
          bn: "কোনো অ্যারে বা মিউটেশন ছাড়াই তিনটি ইন্টিজার বিটমাস্কে (`cols`, `diag1`, `diag2`) ব্লক করা কলামগুলো রাখি। `avail & -avail` সরাসরি পরের ফাঁকা ঘরটি দেয়, তাই ব্লক করা ঘরগুলো লুপই করতে হয় না!",
          en: "Encode blocked columns and shifted diagonals into 3 CPU-register bitmasks (`cols`, `diag1`, `diag2`). Extracting `avail & -avail` jumps straight over blocked cells with zero array mutations.",
        },
        steps: [
          {
            bn: "`allMask = (1 << n) - 1` নির্ধারণ করুন যাতে নিচের `n` বিট `1` হয়।",
            en: "Set `allMask = (1 << n) - 1` representing all `n` columns.",
          },
          {
            bn: "প্রতিটি সারিতে `avail = allMask & ~(cols | diag1 | diag2)` দিয়ে সব নিরাপদ কলামের বিট বের করুন।",
            en: "Compute all safe columns in one bitwise step: `avail = allMask & ~(cols | diag1 | diag2)`.",
          },
          {
            bn: "`bit = avail & -avail` নিয়ে `avail ^= bit` করুন এবং পরের সারিতে `(cols | bit, (diag1 | bit) << 1, (diag2 | bit) >>> 1)` পাস করুন।",
            en: "Extract `bit = avail & -avail`, clear it with `avail ^= bit`, and recurse with `(cols | bit, (diag1 | bit) << 1, (diag2 | bit) >>> 1)`.",
          },
        ],
        timeComplexity: "O(n!)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "অ্যাসিম্পটোটিকভাবে `O(n!)` হলেও বিটওয়াইজ অপারেশন ও ব্লকড কলাম স্কিপ করায় কনস্ট্যান্ট ফ্যাক্টর ১০ গুণ+ দ্রুত।",
          en: "Asymptotically `O(n!)`, with an order-of-magnitude faster constant factor by skipping all blocked columns in CPU registers.",
        },
        spaceExplain: {
          bn: "কোনো অ্যারে অ্যালোকেশন নেই — শুধু `O(n)` কল-স্ট্যাক।",
          en: "Zero heap allocations — only `O(n)` recursion stack frames.",
        },
        pros: {
          bn: "অবিশ্বাস্যরকম দ্রুত, কোনো আনডু/রোলব্যাক স্টেট নেই (পাস-বাই-ভ্যালু বিটমাস্ক)।",
          en: "Blazing fast with zero manual rollback since bitmasks are passed by value.",
        },
        cons: {
          bn: "বিট শিফট ও টু'স কমপ্লিমেন্ট (`avail & -avail`) বুঝতে একটু অনুশীলন লাগে।",
          en: "Relies on two's-complement bit tricks (`avail & -avail`) that take brief practice.",
        },
        code: {
          js: `function countNonAttackingQueens(n) {
  const allMask = (1 << n) - 1;
  let count = 0;

  function dfs(cols, diag1, diag2) {
    if (cols === allMask) {
      count++;
      return;
    }
    let avail = allMask & ~(cols | diag1 | diag2);
    while (avail !== 0) {
      const bit = avail & -avail;
      avail ^= bit;
      dfs(cols | bit, (diag1 | bit) << 1, (diag2 | bit) >>> 1);
    }
  }

  dfs(0, 0, 0);
  return count;
}`,
          csharp: `public class Solution {
    public int CountNonAttackingQueens(int n) {
        int allMask = (1 << n) - 1;
        int count = 0;

        void Dfs(int cols, int diag1, int diag2) {
            if (cols == allMask) { count++; return; }
            int avail = allMask & ~(cols | diag1 | diag2);
            while (avail != 0) {
                int bit = avail & -avail;
                avail ^= bit;
                Dfs(cols | bit, (diag1 | bit) << 1, (diag2 | bit) >> 1);
            }
        }

        Dfs(0, 0, 0);
        return count;
    }
}`,
          c: `static void dfsBits(int allMask, int cols, int diag1, int diag2, int *count) {
    if (cols == allMask) { (*count)++; return; }
    int avail = allMask & ~(cols | diag1 | diag2);
    while (avail != 0) {
        int bit = avail & -avail;
        avail ^= bit;
        dfsBits(allMask, cols | bit, (diag1 | bit) << 1, (diag2 | bit) >> 1, count);
    }
}

int countNonAttackingQueens(int n) {
    int allMask = (1 << n) - 1;
    int count = 0;
    dfsBits(allMask, 0, 0, 0, &count);
    return count;
}`,
          rust: `fn dfs(all_mask: i32, cols: i32, diag1: i32, diag2: i32, count: &mut i32) {
    if cols == all_mask {
        *count += 1;
        return;
    }
    let mut avail = all_mask & !(cols | diag1 | diag2);
    while avail != 0 {
        let bit = avail & -avail;
        avail ^= bit;
        dfs(all_mask, cols | bit, (diag1 | bit) << 1, (diag2 | bit) >> 1, count);
    }
}

pub fn count_non_attacking_queens(n: i32) -> i32 {
    let all_mask = (1 << n) - 1;
    let mut count = 0;
    dfs(all_mask, 0, 0, 0, &mut count);
    count
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "ইন্টারভিউতে প্রথমে `O(1)` কলাম+ডায়াগোনাল অ্যারে দেখিয়ে পরে বিটমাস্ক ব্যাকট্র্যাকিংয়ে অপটিমাইজ করা সেরা কৌশল।",
        en: "Start with O(1) column/diagonal arrays for clarity, then upgrade to Bitmask Backtracking for peak speed.",
      },
      rows: [
        {
          label: "O(n) Board Scan",
          time: "O(n! * n)",
          space: "O(n)",
          bestWhen: { bn: "প্রথমবারের মতো N-Queens শেখার সময়", en: "First introduction to N-Queens" },
          verdict: { bn: "অতিরিক্ত স্ক্যান", en: "Extra scan overhead" },
        },
        {
          label: "Cols + Diags Arrays",
          time: "O(n!)",
          space: "O(n)",
          bestWhen: { bn: "সর্বোচ্চ পাঠযোগ্যতা চাইলে", en: "Maximum clarity in code reviews" },
          verdict: { bn: "দৃঢ় সমাধান", en: "Solid choice" },
        },
        {
          label: "Bitmask Backtracking",
          time: "O(n!)",
          space: "O(n)",
          bestWhen: { bn: "সর্বোচ্চ গতি ও কম মেমরি", en: "Peak speed and zero allocations" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "`row - col` ঋণাত্মক হতে পারে, তাই অ্যারে ইনডেক্সে অবশ্যই `+ (n - 1)` অফসেট যোগ করতে হবে।",
        en: "`row - col` can be negative, so always add `n - 1` when indexing the main-diagonal array.",
      },
      {
        bn: "বিটমাস্ক সংস্করণে `diag1` ও `diag2`-এর শিফট দিক গুলিয়ে ফেলবেন না — এক কর্ণ `<< 1` এবং অন্য কর্ণ `>>> 1`।",
        en: "Keep diagonal shift directions opposite (`<< 1` vs `>>> 1`) when descending to the next row.",
      },
      {
        bn: "`n = 2` ও `n = 3`-এর জন্য কোনো বৈধ বিন্যাস নেই (উত্তর `0`), কিন্তু `n = 1`-এর উত্তর `1`।",
        en: "Remember `n = 2` and `n = 3` have `0` solutions while `n = 1` has `1`.",
      },
    ],
    entryFn: "countNonAttackingQueens",
    starterCode: {
      js: `function countNonAttackingQueens(n) {
  // Return total distinct ways to place n non-attacking queens on an n x n board
  return 0;
}`,
      csharp: `public class Solution {
    public int CountNonAttackingQueens(int n) {
        // Implement backtracking with column/diagonal tracking or bitmasks
        return 0;
    }
}`,
      c: `int countNonAttackingQueens(int n) {
    // Implement backtracking with column/diagonal tracking or bitmasks
    return 0;
}`,
      rust: `pub fn count_non_attacking_queens(n: i32) -> i32 {
    // Implement backtracking with column/diagonal tracking or bitmasks
    0
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: "n = 1",
        argsJson: "[1]",
        expectedJson: "1",
        explanation: { bn: "১x১ বোর্ডে ১টি সমাধান।", en: "1x1 board has 1 valid placement." },
      },
      {
        id: "t2",
        inputDisplay: "n = 2",
        argsJson: "[2]",
        expectedJson: "0",
        explanation: { bn: "২x২ বোর্ডে দুটি কুইন নিরাপদে বসানো অসম্ভব।", en: "No valid placement exists on a 2x2 board." },
      },
      {
        id: "t3",
        inputDisplay: "n = 4",
        argsJson: "[4]",
        expectedJson: "2",
        explanation: { bn: "৪x৪ বোর্ডে ২টি প্রতিসম সমাধান।", en: "4x4 board yields 2 symmetric solutions." },
      },
      {
        id: "t4",
        inputDisplay: "n = 8",
        argsJson: "[8]",
        expectedJson: "92",
        explanation: { bn: "ঐতিহাসিক ৮-কুইন সমস্যার ৯২টি সমাধান।", en: "Classic 8-queens puzzle has 92 solutions." },
      },
      {
        id: "t5",
        inputDisplay: "n = 9",
        argsJson: "[9]",
        expectedJson: "352",
        explanation: { bn: "সর্বোচ্চ সীমা `n = 9`-এ ৩৫২টি সমাধান।", en: "Upper constraint bound `n = 9` has 352 solutions." },
      },
    ],
    relatedLessonSlug: "problem-solving-big-o",
  },

  // =========================================================================
  // #65 — Redundant Cluster Edge (Graphs / DSU, Medium, 1550)
  // =========================================================================
  {
    slug: "redundant-cluster-edge",
    number: 65,
    patternId: "graphs",
    difficulty: "Medium",
    rating: 1550,
    title: {
      bn: "অতিরিক্ত ক্লাস্টার সংযোগ শনাক্তকরণ",
      en: "Redundant Cluster Edge",
    },
    summary: {
      bn: "`n` নোডের একটি ট্রিতে ১টি অতিরিক্ত অনির্দেশিত এজ যোগ হয়ে সাইকেল তৈরি হয়েছে; ইনপুটের সর্বশেষ যে এজটি বাদ দিলে আবার ট্রি ফিরে পাওয়া যাবে তা রিটার্ন করুন।",
      en: "An undirected tree of `n` nodes has 1 extra edge creating a cycle; return the edge appearing last in the input whose removal restores a valid tree.",
    },
    statement: [
      {
        bn: "একটি সার্ভার ক্লাস্টার শুরুতে `1` থেকে `n` নম্বরযুক্ত `n` টি নোডের একটি সংযুক্ত ট্রি ছিল (মোট `n - 1` টি অনির্দেশিত সংযোগ)। পরে এতে আরও একটি অতিরিক্ত সংযোগ যোগ করা হয়েছে।",
        en: "A server cluster originally formed a connected tree of `n` nodes labeled `1..n` (`n - 1` undirected edges), and one additional undirected edge between two existing nodes was added.",
      },
      {
        bn: "আপনাকে `n` দৈর্ঘ্যের `edges` অ্যারে দেওয়া আছে, যেখানে প্রতিটি উপাদান `[u, v]` একটি অনির্দেশিত এজ নির্দেশ করে।",
        en: "You are given an array `edges` of length `n`, where each `[u, v]` denotes an undirected connection between nodes `u` and `v`.",
      },
      {
        bn: "এমন একটি এজ `[u, v]` রিটার্ন করুন যা সরিয়ে ফেললে গ্রাফটি আবার `n` নোডের ট্রি হয়ে যাবে। একাধিক এজ সরিয়ে ট্রি বানানো গেলে `edges` অ্যারেতে **সর্বশেষে থাকা** এজটি রিটার্ন করুন।",
        en: "Return an edge `[u, v]` that can be removed so the remaining graph is a tree of `n` nodes. If multiple answers exist, return the one that appears **last** in `edges`.",
      },
    ],
    examples: [
      {
        input: "edges = [[1,2],[1,3],[2,3]]",
        output: "[2,3]",
        explanation: {
          bn: "`[1,2]` ও `[1,3]` যোগ হওয়ার পর `2` ও `3` আগেই সংযুক্ত হয়ে যায়, তাই `[2,3]` সাইকেল সম্পূর্ণ করে।",
          en: "After `[1,2]` and `[1,3]`, nodes `2` and `3` are already connected, so `[2,3]` closes the cycle.",
        },
      },
      {
        input: "edges = [[1,2],[2,3],[3,4],[1,4],[1,5]]",
        output: "[1,4]",
        explanation: {
          bn: "`1-2-3-4-1` সাইকেলের সর্বশেষ এজ হলো `[1,4]`। `[1,5]` সরালে নোড `5` বিচ্ছিন্ন হয়ে যাবে।",
          en: "`[1,4]` is the last edge completing cycle `1-2-3-4-1`; removing `[1,5]` would disconnect node `5`.",
        },
      },
    ],
    constraints: [
      "3 <= edges.length <= 1000",
      "edges[i] = [u, v] with 1 <= u < v <= n (or u != v, 1 <= u, v <= n)",
      "No duplicate edges and no self-loops",
      "The given graph is connected and contains exactly one cycle",
    ],
    hints: [
      {
        bn: "একটি ট্রিতে ঠিক ১টি অতিরিক্ত এজ থাকলে গ্রাফে ঠিক ১টি মাত্র সাইকেল থাকে, এবং ইনপুট ক্রমে এক এক করে এজ যোগ করতে থাকলে সাইকেলের যে এজটি সবার শেষে আসে, ঠিক সেটিই প্রথমবারের মতো আগে থেকেই সংযুক্ত দুটি নোডকে যুক্ত করে!",
        en: "With only one extra edge, the graph has a unique cycle; processing edges in input order guarantees that the last cycle edge is the exact first edge connecting two already-connected nodes!",
      },
      {
        bn: "ব্রুট-ফোর্সে প্রতিটি `[u, v]` যোগ করার আগে DFS চালিয়ে দেখতে পারেন `u` থেকে `v`-তে আগেই পৌঁছানো যায় কি না।",
        en: "In brute force, run DFS from `u` to `v` before inserting `[u, v]` to test if they are already connected.",
      },
      {
        bn: "Disjoint Set Union (Union-Find) ব্যবহার করে Path Compression ও Union by Rank দিলে প্রতিটি কানেক্টিভিটি চেক প্রায় `O(1)` (`O(alpha(n))`) সময়ে হয়ে যায়।",
        en: "Disjoint Set Union (Union-Find) with Path Compression and Union by Rank checks connectivity and merges components in nearly `O(1)` (`O(alpha(n))`) amortized time.",
      },
    ],
    breakdown: [
      {
        bn: "বুঝুন কেন 'প্রথম সাইকেল-ক্লোজিং এজ' আর 'সাইকেলের সর্বশেষ এজ' একই জিনিস: একটি অনন্য সাইকেলের `k` টি এজের প্রথম `k-1` টি কোনো সাইকেল তৈরি করে না; ঠিক `k`-তম (সর্বশেষ) এজটিই দুটি প্রান্তকে পুনরায় জোড়া লাগায়।",
        en: "Recognize why the first cycle-closing edge equals the last cycle edge in input order: the first `k - 1` edges of the unique cycle only build a path, and only the `k`-th (last) edge connects two already-linked endpoints.",
      },
      {
        bn: "ব্রুট-ফোর্স: ইনক্রিমেন্টাল অ্যাডজাসেন্সি লিস্ট + প্রতিটি এজে DFS রিচেবিলিটি (`O(n^2)`)।",
        en: "Brute force: incremental adjacency list + DFS reachability check per edge (`O(n^2)`).",
      },
      {
        bn: "অপটিমাল: `parent[1..n]` ও `rank[1..n]` নিয়ে DSU তৈরি করুন।",
        en: "Optimal: initialize DSU arrays `parent[1..n]` and `rank[1..n]`.",
      },
      {
        bn: "প্রতিটি `[u, v]`-এর জন্য `find(u) === find(v)` হলে সরাসরি `[u, v]` রিটার্ন করুন, নতুবা `union(u, v)` করুন।",
        en: "For each `[u, v]`, if `find(u) === find(v)` return `[u, v]` immediately; otherwise `union(u, v)`.",
      },
    ],
    approaches: [
      {
        id: "brute-dfs-reachability",
        label: {
          bn: "ইনক্রিমেন্টাল গ্রাফ + DFS রিচেবিলিটি",
          en: "Incremental Graph + DFS Reachability",
        },
        badge: "Brute Force",
        intuition: {
          bn: "একটি করে এজ গ্রাফে যোগ করার আগে DFS দিয়ে দেখি `u` থেকে `v`-তে আগেই পথ আছে কি না। পথ থাকলেই `[u, v]` হলো অতিরিক্ত এজ।",
          en: "Before inserting each edge `[u, v]` into the adjacency list, run DFS from `u` to see if `v` is already reachable; if so, `[u, v]` closes the cycle.",
        },
        steps: [
          {
            bn: "`1..n` নোডের জন্য খালি অ্যাডজাসেন্সি লিস্ট `adj` তৈরি করুন।",
            en: "Initialize an empty adjacency list `adj` for nodes `1..n`.",
          },
          {
            bn: "প্রতিটি `[u, v]`-এর জন্য `visited` নিয়ে `canReach(u, v)` DFS চালান।",
            en: "For each `[u, v]`, run `canReach(u, v)` with a fresh `visited` array.",
          },
          {
            bn: "পৌঁছানো গেলে `[u, v]` রিটার্ন করুন; নতুবা `adj[u].push(v)` ও `adj[v].push(u)` যোগ করুন।",
            en: "If reachable, return `[u, v]`; otherwise add both directions to `adj`.",
          },
        ],
        timeComplexity: "O(n^2)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "`n` টি এজের প্রতিটির জন্য সর্বোচ্চ `O(n)` নোড/এজ ঘুরে DFS চালানো হতে পারে।",
          en: "Each of the `n` edges may trigger a DFS visiting up to `O(n)` vertices.",
        },
        spaceExplain: {
          bn: "অ্যাডজাসেন্সি লিস্ট, `visited` ও রিকার্সন স্ট্যাক মিলিয়ে `O(n)`।",
          en: "`O(n)` for adjacency list, `visited` flags, and DFS call stack.",
        },
        pros: {
          bn: "DSU না জেনেও মৌলিক গ্রাফ DFS দিয়েই সমাধান করা যায়।",
          en: "Solves the problem using only fundamental graph DFS.",
        },
        cons: {
          bn: "প্রতিটি এজে পুরো গ্রাফ আবার ট্রাভার্স করায় `O(n^2)` সময় লাগে।",
          en: "Re-traverses existing components on every edge, taking `O(n^2)` time.",
        },
        code: {
          js: `function findRedundantEdge(edges) {
  const n = edges.length;
  const adj = Array.from({ length: n + 1 }, () => []);

  function canReach(src, target, visited) {
    if (src === target) return true;
    visited[src] = 1;
    for (const next of adj[src]) {
      if (!visited[next] && canReach(next, target, visited)) {
        return true;
      }
    }
    return false;
  }

  for (const [u, v] of edges) {
    const visited = new Uint8Array(n + 1);
    if (adj[u].length > 0 && adj[v].length > 0 && canReach(u, v, visited)) {
      return [u, v];
    }
    adj[u].push(v);
    adj[v].push(u);
  }
  return [];
}`,
          csharp: `using System.Collections.Generic;

public class Solution {
    public int[] FindRedundantEdge(int[][] edges) {
        int n = edges.Length;
        var adj = new List<int>[n + 1];
        for (int i = 0; i <= n; i++) adj[i] = new List<int>();

        bool CanReach(int src, int target, bool[] visited) {
            if (src == target) return true;
            visited[src] = true;
            foreach (int next in adj[src]) {
                if (!visited[next] && CanReach(next, target, visited)) return true;
            }
            return false;
        }

        foreach (var e in edges) {
            int u = e[0], v = e[1];
            if (adj[u].Count > 0 && adj[v].Count > 0 && CanReach(u, v, new bool[n + 1])) {
                return e;
            }
            adj[u].Add(v);
            adj[v].Add(u);
        }
        return new int[0];
    }
}`,
          c: `#include <stdbool.h>
#include <stdlib.h>
#include <string.h>

static bool canReach(int src, int target, int (*adj)[1005], const int *deg, bool *vis) {
    if (src == target) return true;
    vis[src] = true;
    for (int i = 0; i < deg[src]; i++) {
        int nxt = adj[src][i];
        if (!vis[nxt] && canReach(nxt, target, adj, deg, vis)) return true;
    }
    return false;
}

void findRedundantEdgeBrute(const int edges[][2], int n, int out[2]) {
    int (*adj)[1005] = calloc((size_t)(n + 1), sizeof(*adj));
    int *deg = calloc((size_t)(n + 1), sizeof(int));
    bool *vis = calloc((size_t)(n + 1), sizeof(bool));

    for (int i = 0; i < n; i++) {
        int u = edges[i][0], v = edges[i][1];
        memset(vis, 0, sizeof(bool) * (size_t)(n + 1));
        if (deg[u] > 0 && deg[v] > 0 && canReach(u, v, adj, deg, vis)) {
            out[0] = u;
            out[1] = v;
            break;
        }
        adj[u][deg[u]++] = v;
        adj[v][deg[v]++] = u;
    }
    free(adj);
    free(deg);
    free(vis);
}`,
          rust: `fn can_reach(src: usize, target: usize, adj: &[Vec<usize>], vis: &mut [bool]) -> bool {
    if src == target {
        return true;
    }
    vis[src] = true;
    for &nxt in &adj[src] {
        if !vis[nxt] && can_reach(nxt, target, adj, vis) {
            return true;
        }
    }
    false
}

pub fn find_redundant_edge_brute(edges: &[[i32; 2]]) -> [i32; 2] {
    let n = edges.len();
    let mut adj = vec![Vec::new(); n + 1];
    for &[u, v] in edges {
        let (uu, vv) = (u as usize, v as usize);
        let mut vis = vec![false; n + 1];
        if !adj[uu].is_empty() && !adj[vv].is_empty() && can_reach(uu, vv, &adj, &mut vis) {
            return [u, v];
        }
        adj[uu].push(vv);
        adj[vv].push(uu);
    }
    [0, 0]
}`,
        },
      },
      {
        id: "optimal-dsu-union-find",
        label: {
          bn: "Disjoint Set Union (Path Compression + Union by Rank)",
          en: "Disjoint Set Union (Path Compression + Union by Rank)",
        },
        badge: "Optimal",
        intuition: {
          bn: "প্রতিটি কানেক্টেড কম্পোনেন্টকে DSU সেট হিসেবে পরিচালনা করি। কোনো এজ `[u, v]`-এর দুই প্রান্তের রুট আগেই এক (`find(u) === find(v)`) হলে সেটিই সাইকেল তৈরিকারী অতিরিক্ত এজ।",
          en: "Track connected components with Union-Find. The first edge `[u, v]` whose endpoints already share the same root (`find(u) === find(v)`) is the redundant cycle-closing edge.",
        },
        steps: [
          {
            bn: "`parent[i] = i` এবং `rank[i] = 0` (`1 <= i <= n`) দিয়ে DSU শুরু করুন।",
            en: "Initialize `parent[i] = i` and `rank[i] = 0` for `1 <= i <= n`.",
          },
          {
            bn: "`find(x)`-এ Path Compression (রুট খুঁজে পথে থাকা নোড সরাসরি রুটে জুড়ে দেওয়া) প্রয়োগ করুন।",
            en: "Implement `find(x)` with path compression so lookups flatten tree height.",
          },
          {
            bn: "প্রতিটি `[u, v]`-এ `ru = find(u)`, `rv = find(v)` বের করুন: সমান হলে `[u, v]` রিটার্ন করুন, নতুবা র‍্যাংক অনুসারে মার্জ করুন।",
            en: "For each `[u, v]`, if `find(u) === find(v)` return `[u, v]`; otherwise attach the lower-rank root under the higher-rank root.",
          },
        ],
        timeComplexity: "O(n * alpha(n))",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "Path Compression ও Union by Rank-এর ফলে প্রতিটি অপারেশন অ্যামর্টাইজড `O(alpha(n))` (বাস্তবে `<= 4`), মোট প্রায় লিনিয়ার `O(n)`।",
          en: "With both path compression and union by rank, each operation is `O(alpha(n))` amortized (effectively constant), yielding near-linear `O(n)` total.",
        },
        spaceExplain: {
          bn: "দুটি `n + 1` সাইজের অ্যারে `parent` ও `rank`-এর জন্য `O(n)`।",
          en: "`O(n)` for `parent` and `rank` arrays of size `n + 1`.",
        },
        pros: {
          bn: "অত্যন্ত দ্রুত, সংক্ষিপ্ত ও ডাইনামিক কানেক্টিভিটির জন্য প্রোডাকশন-রেডি প্যাটার্ন।",
          en: "Ultra-fast, concise, and the canonical data structure for dynamic undirected connectivity.",
        },
        cons: {
          bn: "ডিরেক্টেড গ্রাফের সাইকেল বা এজ ডিলিশন সরাসরি সমর্থন করে না।",
          en: "Does not directly handle directed-graph cycles or arbitrary edge deletions.",
        },
        code: {
          js: `function findRedundantEdge(edges) {
  const n = edges.length;
  const parent = new Int32Array(n + 1);
  const rank = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) parent[i] = i;

  function find(x) {
    let root = x;
    while (parent[root] !== root) root = parent[root];
    while (parent[x] !== root) {
      const next = parent[x];
      parent[x] = root;
      x = next;
    }
    return root;
  }

  for (const [u, v] of edges) {
    const ru = find(u);
    const rv = find(v);
    if (ru === rv) return [u, v];
    if (rank[ru] < rank[rv]) {
      parent[ru] = rv;
    } else if (rank[ru] > rank[rv]) {
      parent[rv] = ru;
    } else {
      parent[rv] = ru;
      rank[ru]++;
    }
  }
  return [];
}`,
          csharp: `public class Solution {
    public int[] FindRedundantEdge(int[][] edges) {
        int n = edges.Length;
        int[] parent = new int[n + 1];
        int[] rank = new int[n + 1];
        for (int i = 1; i <= n; i++) parent[i] = i;

        int Find(int x) {
            while (parent[x] != x) {
                parent[x] = parent[parent[x]];
                x = parent[x];
            }
            return x;
        }

        foreach (var e in edges) {
            int ru = Find(e[0]);
            int rv = Find(e[1]);
            if (ru == rv) return e;
            if (rank[ru] < rank[rv]) parent[ru] = rv;
            else if (rank[ru] > rank[rv]) parent[rv] = ru;
            else { parent[rv] = ru; rank[ru]++; }
        }
        return new int[0];
    }
}`,
          c: `#include <stdlib.h>

static int findRoot(int *parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

void findRedundantEdge(const int edges[][2], int n, int out[2]) {
    int *parent = (int *)malloc(sizeof(int) * (size_t)(n + 1));
    int *rank = (int *)calloc((size_t)(n + 1), sizeof(int));
    for (int i = 1; i <= n; i++) parent[i] = i;

    for (int i = 0; i < n; i++) {
        int ru = findRoot(parent, edges[i][0]);
        int rv = findRoot(parent, edges[i][1]);
        if (ru == rv) {
            out[0] = edges[i][0];
            out[1] = edges[i][1];
            break;
        }
        if (rank[ru] < rank[rv]) parent[ru] = rv;
        else if (rank[ru] > rank[rv]) parent[rv] = ru;
        else { parent[rv] = ru; rank[ru]++; }
    }
    free(parent);
    free(rank);
}`,
          rust: `fn find(parent: &mut [usize], mut x: usize) -> usize {
    while parent[x] != x {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    x
}

pub fn find_redundant_edge(edges: &[[i32; 2]]) -> [i32; 2] {
    let n = edges.len();
    let mut parent: Vec<usize> = (0..=n).collect();
    let mut rank = vec![0u8; n + 1];

    for &[u, v] in edges {
        let ru = find(&mut parent, u as usize);
        let rv = find(&mut parent, v as usize);
        if ru == rv {
            return [u, v];
        }
        if rank[ru] < rank[rv] {
            parent[ru] = rv;
        } else if rank[ru] > rank[rv] {
            parent[rv] = ru;
        } else {
            parent[rv] = ru;
            rank[ru] += 1;
        }
    }
    [0, 0]
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "Disjoint Set Union (Path Compression + Union by Rank) মাত্র কয়েক লাইনেই প্রায় `O(n)` সময়ে সাইকেল-ক্লোজিং এজ শনাক্ত করে।",
        en: "Disjoint Set Union with Path Compression and Union by Rank detects the redundant cycle edge in near-linear `O(n * alpha(n))` time.",
      },
      rows: [
        {
          label: "Incremental DFS",
          time: "O(n^2)",
          space: "O(n)",
          bestWhen: { bn: "ছোট গ্রাফে দ্রুত প্রোটোটাইপিং", en: "Quick prototyping on small graphs" },
          verdict: { bn: "কোয়াড্রাটিক", en: "Quadratic" },
        },
        {
          label: "DSU (Path Compression + Rank)",
          time: "O(n * alpha(n))",
          space: "O(n)",
          bestWhen: { bn: "যেকোনো অনির্দেশিত সাইকেল/কানেক্টিভিটি সমস্যা", en: "Any undirected cycle or dynamic connectivity task" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "নোডগুলো `1..n` ইনডেক্সড — তাই `parent` অ্যারের দৈর্ঘ্য `n` নয় বরং `n + 1` হতে হবে।",
        en: "Nodes are 1-indexed (`1..n`), so allocate `parent` and `rank` with size `n + 1`.",
      },
      {
        bn: "এজগুলো সর্ট করে ফেলবেন না — ইনপুট অর্ডার অক্ষুণ্ণ রাখাই নিশ্চিত করে যে আমরা সাইকেলের সর্বশেষ এজটি রিটার্ন করছি।",
        en: "Do not sort `edges` — preserving input order guarantees you return the last cycle edge.",
      },
      {
        bn: "রুট না খুঁজে সরাসরি `parent[u] = v` অ্যাসাইন করলে আগের সাব-কম্পোনেন্ট বিচ্ছিন্ন হয়ে যাবে; সবসময় `ru = find(u)` ও `rv = find(v)` মার্জ করুন।",
        en: "Assigning `parent[u] = v` instead of merging their roots `ru` and `rv` corrupts existing components.",
      },
    ],
    entryFn: "findRedundantEdge",
    starterCode: {
      js: `function findRedundantEdge(edges) {
  // Use Disjoint Set Union (Path Compression + Union by Rank)
  // to return the last edge [u, v] that creates a cycle.
  return [];
}`,
      csharp: `public class Solution {
    public int[] FindRedundantEdge(int[][] edges) {
        // Use Disjoint Set Union (Path Compression + Union by Rank)
        return new int[0];
    }
}`,
      c: `void findRedundantEdge(const int edges[][2], int n, int out[2]) {
    // Use Disjoint Set Union (Path Compression + Union by Rank)
    out[0] = 0;
    out[1] = 0;
}`,
      rust: `pub fn find_redundant_edge(edges: &[[i32; 2]]) -> [i32; 2] {
    // Use Disjoint Set Union (Path Compression + Union by Rank)
    [0, 0]
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: "[[1,2],[1,3],[2,3]]",
        argsJson: "[[[1,2],[1,3],[2,3]]]",
        expectedJson: "[2,3]",
        explanation: { bn: "৩-নোড ত্রিভুজের সর্বশেষ এজ `[2,3]`।", en: "3-node triangle closed by `[2,3]`." },
      },
      {
        id: "t2",
        inputDisplay: "[[1,2],[2,3],[3,4],[1,4],[1,5]]",
        argsJson: "[[[1,2],[2,3],[3,4],[1,4],[1,5]]]",
        expectedJson: "[1,4]",
        explanation: { bn: "সাইকেল শেষ হওয়ার পরে টেইল এজ `[1,5]` থাকলেও উত্তর `[1,4]`।", en: "Cycle closes at `[1,4]` even with tail edge `[1,5]` afterward." },
      },
      {
        id: "t3",
        inputDisplay: "[[1,2],[2,3],[3,1]]",
        argsJson: "[[[1,2],[2,3],[3,1]]]",
        expectedJson: "[3,1]",
        explanation: { bn: "উল্টো অর্ডারের প্রান্তবিন্দু `[3,1]` ঠিক যেমন আছে তেমনই রিটার্ন হয়।", en: "Returns `[3,1]` preserving its exact input tuple order." },
      },
      {
        id: "t4",
        inputDisplay: "[[1,4],[3,4],[1,3],[1,2],[4,5]]",
        argsJson: "[[[1,4],[3,4],[1,3],[1,2],[4,5]]]",
        expectedJson: "[1,3]",
        explanation: { bn: "তৃতীয় এজ `[1,3]` ত্রিভুজ `1-4-3` সম্পূর্ণ করে।", en: "Third edge `[1,3]` closes triangle `1-4-3`." },
      },
      {
        id: "t5",
        inputDisplay: "[[1,2],[2,3],[3,4],[4,5],[5,6],[2,6]]",
        argsJson: "[[[1,2],[2,3],[3,4],[4,5],[5,6],[2,6]]]",
        expectedJson: "[2,6]",
        explanation: { bn: "বড় সাইকেল `2-3-4-5-6-2` শেষ হয় `[2,6]` এজে।", en: "Longer cycle `2-3-4-5-6-2` closes on `[2,6]`." },
      },
    ],
    relatedLessonSlug: "graphs-bfs-dfs",
  },

  // =========================================================================
  // #66 — Rising Tide Grid Crossing (Advanced Graphs, Hard, 2150)
  // =========================================================================
  {
    slug: "rising-tide-grid-crossing",
    number: 66,
    patternId: "advanced-graphs",
    difficulty: "Hard",
    rating: 2150,
    title: {
      bn: "ক্রমবর্ধমান জোয়ারে গ্রিড পারাপার",
      en: "Rising Tide Grid Crossing",
    },
    summary: {
      bn: "`n x n` উচ্চতা গ্রিডের `(0, 0)` থেকে `(n - 1, n - 1)` পর্যন্ত পৌঁছাতে ন্যূনতম কত সময় `t` অপেক্ষা করতে হবে যাতে পথের প্রতিটি সেলের উচ্চতা `<= t` হয়।",
      en: "Given an `n x n` elevation grid, return the minimum time `t` so a 4-directional path exists from `(0, 0)` to `(n - 1, n - 1)` where every visited cell has elevation `<= t`.",
    },
    statement: [
      {
        bn: "একটি `n x n` অ-ঋণাত্মক পূর্ণসংখ্যার গ্রিড `grid` দেওয়া আছে, যেখানে `grid[r][c]` হলো `(r, c)` সেলের ভূমি-উচ্চতা।",
        en: "You are given an `n x n` non-negative integer matrix `grid`, where `grid[r][c]` represents the elevation of cell `(r, c)`.",
      },
      {
        bn: "জোয়ারের পানির উচ্চতা প্রতি একক সময়ে ১ করে বাড়ে: সময় `t`-এ পানির স্তর `t`। আপনি যেকোনো সময় ৪ দিকে পাশাপাশি সেলে তাৎক্ষণিকভাবে যেতে পারবেন যদি বর্তমান ও পরবর্তী উভয় সেলের উচ্চতা `<= t` হয়।",
        en: "The rising tide reaches depth `t` at time `t`. You can move instantaneously between 4-directionally adjacent cells provided both cells have elevation at most `t`.",
      },
      {
        bn: "`(0, 0)` থেকে যাত্রা শুরু করে `(n - 1, n - 1)` সেলে পৌঁছানোর ন্যূনতম সময় `t` নির্ণয় করুন (অর্থাৎ সমস্ত বৈধ পথের মধ্যে `max(elevation on path)`-এর সর্বনিম্ন মান)।",
        en: "Return the minimum time `t` required to travel from `(0, 0)` to `(n - 1, n - 1)` — equivalently, the minimum possible peak elevation along any valid path.",
      },
    ],
    examples: [
      {
        input: "grid = [[0,2],[1,3]]",
        output: "3",
        explanation: {
          bn: "গন্তব্য `(1,1)`-এর উচ্চতাই `3`, তাই `t = 3` হলে `(0,0) -> (1,0) -> (1,1)` পথে পৌঁছানো যায়।",
          en: "Destination `(1,1)` itself has elevation `3`; at `t = 3` path `(0,0) -> (1,0) -> (1,1)` is open.",
        },
      },
      {
        input: "grid = [[3,2,8],[9,4,7],[6,5,1]]",
        output: "5",
        explanation: {
          bn: "`(0,0)=3 -> (0,1)=2 -> (1,1)=4 -> (2,1)=5 -> (2,2)=1` পথের সর্বোচ্চ উচ্চতা `5`, যা অন্য যেকোনো পথের চেয়ে কম।",
          en: "Path `(0,0)=3 -> (0,1)=2 -> (1,1)=4 -> (2,1)=5 -> (2,2)=1` has peak elevation `5`, beating every alternative.",
        },
      },
    ],
    constraints: [
      "1 <= n <= 50 (grid is n x n)",
      "0 <= grid[r][c] <= 10^6",
      "Movement is 4-directional (up, down, left, right)",
    ],
    hints: [
      {
        bn: "সমস্যাটি এক-কথায়: `(0,0)` থেকে `(n-1,n-1)` পর্যন্ত সব পথের মধ্যে যে পথের সর্বোচ্চ সেল-মান সবচেয়ে ছোট, সেই মানটি কত (Minimax Path)?",
        en: "Restated cleanly: find the Minimax Path from `(0,0)` to `(n-1,n-1)` minimizing the maximum elevation encountered.",
      },
      {
        bn: "যদি `t` সময়ে পৌঁছানো যায়, তবে `t`-এর চেয়ে বড় যেকোনো সময়েও পৌঁছানো যাবে — এই মনোটোনিসিটির কারণে `t`-এর ওপর Binary Search + BFS চালানো যায়।",
        en: "Reachability is monotonic in `t`: if `t` works, any `t' > t` works too — enabling Binary Search on the answer paired with BFS.",
      },
      {
        bn: "আরও ভালো উপায় হলো Min-Heap Dijkstra: হিপে `(pathMaxElevation, r, c)` রাখুন এবং সবসময় সর্বনিম্ন bottleneck উচ্চতার সেলটি প্রসারিত করুন; `(n-1, n-1)` পপ হওয়া মাত্রই সেটাই সঠিক ন্যূনতম `t`!",
        en: "Even better, run Min-Heap Dijkstra storing `(pathMaxElevation, r, c)` and always expanding the cell with the smallest bottleneck; the first time `(n-1, n-1)` is popped gives the exact optimal `t`.",
      },
    ],
    breakdown: [
      {
        bn: "এজ-কেস `n === 1` মাথায় রাখুন: শুরু ও শেষ একই সেল হলে উত্তর সরাসরি `grid[0][0]`।",
        en: "Handle `n === 1` cleanly: start equals destination, so the answer is `grid[0][0]`.",
      },
      {
        bn: "পদ্ধতি ১ (Binary Search + BFS): `lo = max(grid[0][0], grid[n-1][n-1])` থেকে `hi = max(grid)` পর্যন্ত বাইনারি সার্চ করে প্রতিটি `mid`-এ BFS চালান।",
        en: "Approach 1 (Binary Search + BFS): binary search `t` in `[max(start, end), max(grid)]`, checking reachability via `O(n^2)` BFS.",
      },
      {
        bn: "পদ্ধতি ২ (Min-Heap Dijkstra): প্রতি ধাপে `max(currEffort, grid[nr][nc])` দিয়ে প্রতিবেশী রিলাক্স করুন এবং মিন-হিপ থেকে সর্বনিম্ন এফর্ট পপ করুন।",
        en: "Approach 2 (Min-Heap Dijkstra): relax neighbors with `nextEffort = max(currEffort, grid[nr][nc])` and always pop the smallest effort from a min-heap.",
      },
      {
        bn: "Dijkstra-র লোভী বৈশিষ্ট্যের কারণে যেহেতু `max` অপারেশন কখনো কমে না, তাই `(n-1, n-1)` প্রথমবার পপ হলেই সেটি বৈশ্বিক ন্যূনতম।",
        en: "Because `max` is non-decreasing along paths, Dijkstra's greedy invariant guarantees the first pop of `(n-1, n-1)` is globally optimal.",
      },
    ],
    approaches: [
      {
        id: "better-binary-search-bfs",
        label: {
          bn: "বাইনারি সার্চ অন আনসার + BFS",
          en: "Binary Search on Answer + BFS",
        },
        badge: "Better",
        intuition: {
          bn: "পানির উচ্চতা `t` যত বাড়বে, পারাপারের সুযোগ শুধু বাড়তেই থাকবে। তাই সম্ভাব্য `t`-এর রেঞ্জে বাইনারি সার্চ করে প্রতিবার BFS দিয়ে দেখি `<= mid` সেল ঘুরে গন্তব্যে যাওয়া যায় কি না।",
          en: "Because reachability is monotonic in water level `t`, binary search `t` between `max(start, end)` and `max(grid)`, running a `O(n^2)` BFS feasibility check at each midpoint.",
        },
        steps: [
          {
            bn: "`lo = Math.max(grid[0][0], grid[n - 1][n - 1])` এবং `hi = max element in grid` নির্ণয় করুন।",
            en: "Set `lo = Math.max(grid[0][0], grid[n - 1][n - 1])` and `hi = maximum value in grid`.",
          },
          {
            bn: "`canCross(limit)` ফাংশনে `grid[r][c] <= limit` শর্ত মেনে `(0,0)` থেকে `(n-1,n-1)` পর্যন্ত BFS চালান।",
            en: "Implement `canCross(limit)` using BFS over cells satisfying `grid[r][c] <= limit`.",
          },
          {
            bn: "`canCross(mid)` সত্য হলে `hi = mid`, নতুবা `lo = mid + 1`; শেষে `lo` রিটার্ন করুন।",
            en: "Narrow `[lo, hi]` with `hi = mid` on success else `lo = mid + 1`, returning `lo`.",
          },
        ],
        timeComplexity: "O(n^2 log M)",
        spaceComplexity: "O(n^2)",
        timeExplain: {
          bn: "`M` হলো গ্রিডের সর্বোচ্চ উচ্চতার পরিসর; `O(log M)` বার `O(n^2)` BFS চলে।",
          en: "Performs `O(log M)` binary-search steps where `M` is the elevation range, each running an `O(n^2)` BFS.",
        },
        spaceExplain: {
          bn: "BFS `visited` অ্যারে ও কিউয়ের জন্য `O(n^2)` মেমরি।",
          en: "`O(n^2)` memory for the BFS `visited` grid and queue.",
        },
        pros: {
          bn: "কাস্টম হিপ ছাড়াই সহজ BFS ও বাইনারি সার্চ দিয়ে দ্রুত লেখা যায়।",
          en: "Requires no custom heap — combines standard binary search with plain BFS.",
        },
        cons: {
          bn: "উচ্চতার মান `10^9` হলে `log M` ফ্যাক্টর বেড়ে যায় এবং প্রতিবার পুরো BFS নতুন করে চলে।",
          en: "Depends on value range `log M` and repeats full BFS sweeps from scratch.",
        },
        code: {
          js: `function minRisingTideTime(grid) {
  const n = grid.length;
  let lo = Math.max(grid[0][0], grid[n - 1][n - 1]);
  let hi = lo;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (grid[r][c] > hi) hi = grid[r][c];
    }
  }

  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];

  function canCross(limit) {
    if (grid[0][0] > limit) return false;
    const vis = new Uint8Array(n * n);
    const q = new Int32Array(n * n);
    let head = 0;
    let tail = 0;
    vis[0] = 1;
    q[tail++] = 0;
    while (head < tail) {
      const code = q[head++];
      const r = (code / n) | 0;
      const c = code % n;
      if (r === n - 1 && c === n - 1) return true;
      for (let d = 0; d < 4; d++) {
        const nr = r + dirs[d][0];
        const nc = c + dirs[d][1];
        if (nr >= 0 && nr < n && nc >= 0 && nc < n) {
          const nCode = nr * n + nc;
          if (!vis[nCode] && grid[nr][nc] <= limit) {
            vis[nCode] = 1;
            q[tail++] = nCode;
          }
        }
      }
    }
    return false;
  }

  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (canCross(mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}`,
          csharp: `using System;
using System.Collections.Generic;

public class Solution {
    private static readonly int[][] Dirs = {
        new[] { 1, 0 }, new[] { -1, 0 }, new[] { 0, 1 }, new[] { 0, -1 }
    };

    public int MinRisingTideTime(int[][] grid) {
        int n = grid.Length;
        int lo = Math.Max(grid[0][0], grid[n - 1][n - 1]);
        int hi = lo;
        for (int r = 0; r < n; r++)
            for (int c = 0; c < n; c++)
                if (grid[r][c] > hi) hi = grid[r][c];

        bool CanCross(int limit) {
            var vis = new bool[n, n];
            var q = new Queue<(int r, int c)>();
            vis[0, 0] = true;
            q.Enqueue((0, 0));
            while (q.Count > 0) {
                var (r, c) = q.Dequeue();
                if (r == n - 1 && c == n - 1) return true;
                foreach (var d in Dirs) {
                    int nr = r + d[0], nc = c + d[1];
                    if (nr >= 0 && nr < n && nc >= 0 && nc < n && !vis[nr, nc] && grid[nr][nc] <= limit) {
                        vis[nr, nc] = true;
                        q.Enqueue((nr, nc));
                    }
                }
            }
            return false;
        }

        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (CanCross(mid)) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}`,
          c: `#include <stdbool.h>
#include <stdlib.h>

static bool canCross(int **grid, int n, int limit) {
    unsigned char *vis = (unsigned char *)calloc((size_t)(n * n), 1);
    int *q = (int *)malloc(sizeof(int) * (size_t)(n * n));
    int head = 0, tail = 0;
    vis[0] = 1;
    q[tail++] = 0;
    static const int dr[4] = {1, -1, 0, 0};
    static const int dc[4] = {0, 0, 1, -1};
    bool ok = false;
    while (head < tail) {
        int code = q[head++];
        int r = code / n, c = code % n;
        if (r == n - 1 && c == n - 1) { ok = true; break; }
        for (int d = 0; d < 4; d++) {
            int nr = r + dr[d], nc = c + dc[d];
            if (nr >= 0 && nr < n && nc >= 0 && nc < n) {
                int idx = nr * n + nc;
                if (!vis[idx] && grid[nr][nc] <= limit) {
                    vis[idx] = 1;
                    q[tail++] = idx;
                }
            }
        }
    }
    free(vis);
    free(q);
    return ok;
}

int minRisingTideTimeBfs(int **grid, int n) {
    int lo = grid[0][0] > grid[n - 1][n - 1] ? grid[0][0] : grid[n - 1][n - 1];
    int hi = lo;
    for (int r = 0; r < n; r++)
        for (int c = 0; c < n; c++)
            if (grid[r][c] > hi) hi = grid[r][c];

    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (canCross(grid, n, mid)) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}`,
          rust: `use std::collections::VecDeque;

fn can_cross(grid: &[Vec<i32>], limit: i32) -> bool {
    let n = grid.len();
    let mut vis = vec![vec![false; n]; n];
    let mut q = VecDeque::new();
    vis[0][0] = true;
    q.push_back((0usize, 0usize));
    while let Some((r, c)) = q.pop_front() {
        if r == n - 1 && c == n - 1 {
            return true;
        }
        for (dr, dc) in [(1isize, 0isize), (-1, 0), (0, 1), (0, -1)] {
            let nr = r as isize + dr;
            let nc = c as isize + dc;
            if nr >= 0 && nr < n as isize && nc >= 0 && nc < n as isize {
                let (ur, uc) = (nr as usize, nc as usize);
                if !vis[ur][uc] && grid[ur][uc] <= limit {
                    vis[ur][uc] = true;
                    q.push_back((ur, uc));
                }
            }
        }
    }
    false
}

pub fn min_rising_tide_time_bfs(grid: &[Vec<i32>]) -> i32 {
    let n = grid.len();
    let mut lo = grid[0][0].max(grid[n - 1][n - 1]);
    let mut hi = grid.iter().flatten().copied().max().unwrap_or(lo);
    while lo < hi {
        let mid = lo + (hi - lo) / 2;
        if can_cross(grid, mid) {
            hi = mid;
        } else {
            lo = mid + 1;
        }
    }
    lo
}`,
        },
      },
      {
        id: "optimal-dijkstra-minheap",
        label: {
          bn: "মিন-হিপ Dijkstra (মিনিম্যাক্স পাথ)",
          en: "Min-Heap Dijkstra (Minimax Path)",
        },
        badge: "Optimal",
        intuition: {
          bn: "গ্রিডটিকে একটি ওজনযুক্ত গ্রাফ ধরে নিই যেখানে পথের খরচ হলো পথের সর্বোচ্চ উচ্চতা। মিন-হিপ থেকে সবসময় সবচেয়ে কম bottleneck উচ্চতার সেলটি বের করলে `(n-1, n-1)` যেই মুহূর্তে বের হবে, সেটাই অনিবার্যভাবে সর্বনিম্ন সময় `t`।",
          en: "Run Min-Heap Dijkstra where a path's cost is its peak elevation (`max` instead of `+`). Always expanding the smallest peak elevation guarantees the first time `(n-1, n-1)` is popped yields the exact minimum time.",
        },
        steps: [
          {
            bn: "`dist[r][c] = Infinity` সেট করে `dist[0][0] = grid[0][0]` এবং মিন-হিপে `[grid[0][0], 0, 0]` পুশ করুন।",
            en: "Initialize `dist[r][c] = Infinity`, set `dist[0][0] = grid[0][0]`, and push `[grid[0][0], 0, 0]` onto a min-heap.",
          },
          {
            bn: "হিপ থেকে সর্বনিম্ন `[effort, r, c]` পপ করুন; পুরোনো স্টেল এন্ট্রি (`effort > dist[r][c]`) বাদ দিন এবং `(r, c) === (n-1, n-1)` হলে সরাসরি `effort` রিটার্ন করুন।",
            en: "Pop `[effort, r, c]` with smallest `effort`; skip stale entries (`effort > dist[r][c]`) and return `effort` immediately upon reaching `(n-1, n-1)`.",
          },
          {
            bn: "৪ প্রতিবেশী `(nr, nc)`-এর জন্য `nextEffort = Math.max(effort, grid[nr][nc])` যদি `dist[nr][nc]`-এর চেয়ে কম হয়, তবে আপডেট করে হিপে পুশ করুন।",
            en: "For each 4-neighbor `(nr, nc)`, if `nextEffort = Math.max(effort, grid[nr][nc]) < dist[nr][nc]`, update `dist` and push to the min-heap.",
          },
        ],
        timeComplexity: "O(n^2 log n)",
        spaceComplexity: "O(n^2)",
        timeExplain: {
          bn: "মোট `V = n^2` ভার্টেক্স ও `E <= 4n^2` এজ; মিন-হিপ Dijkstra-র সময় `O(E log V) = O(n^2 log(n^2)) = O(n^2 log n)`, যা উচ্চতার মান `M`-এর ওপর নির্ভরশীল নয়।",
          en: "With `V = n^2` cells and `E <= 4n^2` edges, Min-Heap Dijkstra runs in `O(E log V) = O(n^2 log n)`, completely independent of the elevation value range `M`.",
        },
        spaceExplain: {
          bn: "`dist` অ্যারে ও মিন-হিপের জন্য `O(n^2)` স্পেস।",
          en: "`O(n^2)` space for the `dist` matrix and priority queue.",
        },
        pros: {
          bn: "এক পাসেই গন্তব্যে পৌঁছানো মাত্র থেমে যায় এবং বিশাল উচ্চতা মান (`10^9`) থাকলেও সময় বাড়ে না।",
          en: "Terminates early as soon as `(n-1, n-1)` is settled and stays immune to huge elevation values.",
        },
        cons: {
          bn: "জাভাস্ক্রিপ্ট ও সি-তে মিন-হিপ ইমপ্লিমেন্ট করতে হয়।",
          en: "Needs an explicit min-heap implementation in JavaScript and C.",
        },
        code: {
          js: `function minRisingTideTime(grid) {
  const n = grid.length;
  const dist = new Float64Array(n * n).fill(Infinity);
  const heap = [];

  function push(item) {
    heap.push(item);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[i][0] < heap[p][0]) {
        const tmp = heap[i];
        heap[i] = heap[p];
        heap[p] = tmp;
        i = p;
      } else {
        break;
      }
    }
  }

  function pop() {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length > 0) {
      heap[0] = last;
      let i = 0;
      const len = heap.length;
      while (true) {
        let best = i;
        const l = i * 2 + 1;
        const r = l + 1;
        if (l < len && heap[l][0] < heap[best][0]) best = l;
        if (r < len && heap[r][0] < heap[best][0]) best = r;
        if (best === i) break;
        const tmp = heap[i];
        heap[i] = heap[best];
        heap[best] = tmp;
        i = best;
      }
    }
    return top;
  }

  dist[0] = grid[0][0];
  push([grid[0][0], 0, 0]);
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];

  while (heap.length > 0) {
    const [effort, r, c] = pop();
    const idx = r * n + c;
    if (effort > dist[idx]) continue;
    if (r === n - 1 && c === n - 1) return effort;

    for (let d = 0; d < 4; d++) {
      const nr = r + dirs[d][0];
      const nc = c + dirs[d][1];
      if (nr >= 0 && nr < n && nc >= 0 && nc < n) {
        const nextEffort = Math.max(effort, grid[nr][nc]);
        const nIdx = nr * n + nc;
        if (nextEffort < dist[nIdx]) {
          dist[nIdx] = nextEffort;
          push([nextEffort, nr, nc]);
        }
      }
    }
  }
  return -1;
}`,
          csharp: `using System;
using System.Collections.Generic;

public class Solution {
    private static readonly int[][] Dirs = {
        new[] { 1, 0 }, new[] { -1, 0 }, new[] { 0, 1 }, new[] { 0, -1 }
    };

    public int MinRisingTideTime(int[][] grid) {
        int n = grid.Length;
        var dist = new int[n, n];
        for (int r = 0; r < n; r++)
            for (int c = 0; c < n; c++)
                dist[r, c] = int.MaxValue;

        var pq = new PriorityQueue<(int r, int c), int>();
        dist[0, 0] = grid[0][0];
        pq.Enqueue((0, 0), grid[0][0]);

        while (pq.TryDequeue(out var cell, out int effort)) {
            int r = cell.r, c = cell.c;
            if (effort > dist[r, c]) continue;
            if (r == n - 1 && c == n - 1) return effort;

            foreach (var d in Dirs) {
                int nr = r + d[0], nc = c + d[1];
                if (nr >= 0 && nr < n && nc >= 0 && nc < n) {
                    int nextEffort = Math.Max(effort, grid[nr][nc]);
                    if (nextEffort < dist[nr, nc]) {
                        dist[nr, nc] = nextEffort;
                        pq.Enqueue((nr, nc), nextEffort);
                    }
                }
            }
        }
        return -1;
    }
}`,
          c: `#include <limits.h>
#include <stdlib.h>

typedef struct {
    int effort;
    int r;
    int c;
} HeapItem;

static void heapPush(HeapItem *h, int *sz, HeapItem item) {
    int i = (*sz)++;
    h[i] = item;
    while (i > 0) {
        int p = (i - 1) / 2;
        if (h[i].effort >= h[p].effort) break;
        HeapItem tmp = h[i]; h[i] = h[p]; h[p] = tmp;
        i = p;
    }
}

static HeapItem heapPop(HeapItem *h, int *sz) {
    HeapItem top = h[0];
    h[0] = h[--(*sz)];
    int i = 0;
    while (1) {
        int best = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < *sz && h[l].effort < h[best].effort) best = l;
        if (r < *sz && h[r].effort < h[best].effort) best = r;
        if (best == i) break;
        HeapItem tmp = h[i]; h[i] = h[best]; h[best] = tmp;
        i = best;
    }
    return top;
}

int minRisingTideTime(int **grid, int n) {
    int total = n * n;
    int *dist = (int *)malloc(sizeof(int) * (size_t)total);
    for (int i = 0; i < total; i++) dist[i] = INT_MAX;

    HeapItem *heap = (HeapItem *)malloc(sizeof(HeapItem) * (size_t)(total * 4 + 4));
    int heapSz = 0;
    dist[0] = grid[0][0];
    heapPush(heap, &heapSz, (HeapItem){ grid[0][0], 0, 0 });

    static const int dr[4] = {1, -1, 0, 0};
    static const int dc[4] = {0, 0, 1, -1};
    int ans = -1;

    while (heapSz > 0) {
        HeapItem cur = heapPop(heap, &heapSz);
        if (cur.effort > dist[cur.r * n + cur.c]) continue;
        if (cur.r == n - 1 && cur.c == n - 1) { ans = cur.effort; break; }
        for (int d = 0; d < 4; d++) {
            int nr = cur.r + dr[d], nc = cur.c + dc[d];
            if (nr >= 0 && nr < n && nc >= 0 && nc < n) {
                int nextEff = cur.effort > grid[nr][nc] ? cur.effort : grid[nr][nc];
                int nIdx = nr * n + nc;
                if (nextEff < dist[nIdx]) {
                    dist[nIdx] = nextEff;
                    heapPush(heap, &heapSz, (HeapItem){ nextEff, nr, nc });
                }
            }
        }
    }
    free(dist);
    free(heap);
    return ans;
}`,
          rust: `use std::cmp::Reverse;
use std::collections::BinaryHeap;

pub fn min_rising_tide_time(grid: &[Vec<i32>]) -> i32 {
    let n = grid.len();
    let mut dist = vec![vec![i32::MAX; n]; n];
    let mut pq: BinaryHeap<Reverse<(i32, usize, usize)>> = BinaryHeap::new();

    dist[0][0] = grid[0][0];
    pq.push(Reverse((grid[0][0], 0, 0)));

    while let Some(Reverse((effort, r, c))) = pq.pop() {
        if effort > dist[r][c] {
            continue;
        }
        if r == n - 1 && c == n - 1 {
            return effort;
        }
        for (dr, dc) in [(1isize, 0isize), (-1, 0), (0, 1), (0, -1)] {
            let nr = r as isize + dr;
            let nc = c as isize + dc;
            if nr >= 0 && nr < n as isize && nc >= 0 && nc < n as isize {
                let (ur, uc) = (nr as usize, nc as usize);
                let next_effort = effort.max(grid[ur][uc]);
                if next_effort < dist[ur][uc] {
                    dist[ur][uc] = next_effort;
                    pq.push(Reverse((next_effort, ur, uc)));
                }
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
        bn: "Min-Heap Dijkstra-কে মিনিম্যাক্স (`max`) রিলাক্সেশন দিয়ে চালালে এক পাসেই `O(n^2 log n)` সময়ে সঠিক উত্তর মেলে — উচ্চতার মান যত বড়ই হোক না কেন।",
        en: "Min-Heap Dijkstra with minimax (`max`) relaxation solves the problem in one pass in `O(n^2 log n)` regardless of the elevation range.",
      },
      rows: [
        {
          label: "Binary Search + BFS",
          time: "O(n^2 log M)",
          space: "O(n^2)",
          bestWhen: { bn: "হিপ না লিখে দ্রুত সমাধান চাইলে এবং M ছোট হলে", en: "Wanting simple BFS without a heap when M is small" },
          verdict: { bn: "ভালো বিকল্প", en: "Good alternative" },
        },
        {
          label: "Min-Heap Dijkstra",
          time: "O(n^2 log n)",
          space: "O(n^2)",
          bestWhen: { bn: "যেকোনো উচ্চতা পরিসর ও প্রোডাকশন পারফরম্যান্স", en: "Arbitrary elevation ranges and optimal performance" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "সাধারণ Dijkstra-র মতো `effort + grid[nr][nc]` যোগ করবেন না — এখানে পথের খরচ হলো `Math.max(effort, grid[nr][nc])`।",
        en: "Do not add `effort + grid[nr][nc]` like standard shortest path — the minimax transition is `Math.max(effort, grid[nr][nc])`.",
      },
      {
        bn: "বাইনারি সার্চে `lo = 0` ধরলে `grid[0][0]` চেক করতে ভুল হতে পারে; শুরু থেকেই `lo = Math.max(grid[0][0], grid[n-1][n-1])` ধরা নিরাপদ।",
        en: "Starting binary search at `lo = 0` without checking `grid[0][0] <= limit` fails when `grid[0][0]` is high — start at `Math.max(grid[0][0], grid[n-1][n-1])`.",
      },
      {
        bn: "`n = 1` গ্রিডে `(0, 0)` নিজেই গন্তব্য; লুপের শুরুতেই চেক করলে উত্তর সঠিকভাবে `grid[0][0]` আসবে।",
        en: "On a `1 x 1` grid, `(0, 0)` is already the destination — check `r === n - 1 && c === n - 1` right after popping.",
      },
    ],
    entryFn: "minRisingTideTime",
    starterCode: {
      js: `function minRisingTideTime(grid) {
  // Return minimum time t to reach (n - 1, n - 1) from (0, 0)
  // using Min-Heap Dijkstra or Binary Search + BFS.
  return 0;
}`,
      csharp: `public class Solution {
    public int MinRisingTideTime(int[][] grid) {
        // Use Min-Heap Dijkstra with minimax relaxation
        return 0;
    }
}`,
      c: `int minRisingTideTime(int **grid, int n) {
    // Use Min-Heap Dijkstra with minimax relaxation
    return 0;
}`,
      rust: `pub fn min_rising_tide_time(grid: &[Vec<i32>]) -> i32 {
    // Use Min-Heap Dijkstra with minimax relaxation
    0
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: "[[0,2],[1,3]]",
        argsJson: "[[[0,2],[1,3]]]",
        expectedJson: "3",
        explanation: { bn: "২x২ গ্রিডে গন্তব্যের উচ্চতা `3` নির্ধারক।", en: "2x2 grid bottlenecked by destination elevation `3`." },
      },
      {
        id: "t2",
        inputDisplay: "5x5 snake corridor grid",
        argsJson: "[[[0,1,2,3,4],[24,23,22,21,5],[12,13,14,15,16],[11,17,18,19,20],[10,9,8,7,6]]]",
        expectedJson: "16",
        explanation: { bn: "উঁচু প্রাচীর (২৪..১৭) এড়িয়ে সর্পিল পথে `16` সময়ে পারাপার।", en: "Snaking corridor bypasses high wall (17..24) at time `16`." },
      },
      {
        id: "t3",
        inputDisplay: "[[7]]",
        argsJson: "[[[7]]]",
        expectedJson: "7",
        explanation: { bn: "১x১ গ্রিড এজ-কেস।", en: "1x1 grid edge case." },
      },
      {
        id: "t4",
        inputDisplay: "[[10,12,4],[6,5,11],[1,2,3]]",
        argsJson: "[[[10,12,4],[6,5,11],[1,2,3]]]",
        expectedJson: "10",
        explanation: { bn: "শুরুর সেল `(0,0)=10` নিজেই সর্বোচ্চ bottleneck।", en: "Start cell `(0,0)=10` is itself the bottleneck." },
      },
      {
        id: "t5",
        inputDisplay: "[[3,2,8],[9,4,7],[6,5,1]]",
        argsJson: "[[[3,2,8],[9,4,7],[6,5,1]]]",
        expectedJson: "5",
        explanation: { bn: "মধ্যম পথ `3->2->4->5->1` মাত্র `5` সময়ে পৌঁছায়।", en: "Center route `3->2->4->5->1` crosses at time `5`." },
      },
    ],
    relatedLessonSlug: "graphs-bfs-dfs",
  },
];
