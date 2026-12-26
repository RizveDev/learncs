import type { DsaProblem } from "@/types/content";

export const BATCH2_GROUP_C_PROBLEMS: DsaProblem[] = [
  {
    slug: "mirror-binary-tree",
    number: 31,
    patternId: "trees",
    difficulty: "Easy",
    rating: 950,
    title: {
      bn: "বাইনারি ট্রির আয়না প্রতিবিম্ব",
      en: "Mirror Binary Tree",
    },
    summary: {
      bn: "লেভেল-অর্ডার অ্যারে থেকে বাইনারি ট্রি তৈরি করে প্রতিটি নোডের বাম ও ডান সাবট্রি উল্টে দিন এবং শেষে অপ্রয়োজনীয় null বাদ দিয়ে লেভেল-অর্ডার অ্যারে রিটার্ন করুন।",
      en: "Build a binary tree from a level-order nullable array, swap every node's left and right subtrees, and return the level-order array trimmed of trailing nulls.",
    },
    statement: [
      {
        bn: "একটি বাইনারি ট্রি লেভেল-অর্ডার অ্যারে `nodes` হিসেবে দেওয়া আছে, যেখানে `null` মানে ওই অবস্থানে কোনো চাইল্ড নোড নেই।",
        en: "A binary tree is provided as a level-order array `nodes`, where `null` indicates a missing child node.",
      },
      {
        bn: "অ্যারেটি থেকে আসল `TreeNode` (`val`, `left`, `right`) তৈরি করুন এবং পুরো ট্রিটির আয়না প্রতিবিম্ব (প্রতিটি নোডের `left` ও `right` অদলবদল) বানান।",
        en: "Construct real `TreeNode` (`val`, `left`, `right`) nodes and invert the tree so that every node's `left` and `right` children are swapped.",
      },
      {
        bn: "উল্টানো ট্রিটিকে আবার লেভেল-অর্ডার অ্যারে হিসেবে রিটার্ন করুন এবং শেষের দিকের অতিরিক্ত `null` মানগুলো বাদ দিন। ট্রি খালি হলে `[]` রিটার্ন করুন।",
        en: "Serialize the inverted tree back into a level-order array with trailing `null` entries trimmed. Return `[]` for an empty tree.",
      },
    ],
    examples: [
      {
        input: "nodes = [4,2,7,1,3,6,9]",
        output: "[4,7,2,9,6,3,1]",
        explanation: {
          bn: "লেভেল ১-এ `2` ও `7` অদলবদল হয়েছে; লেভেল ২-এ তাদের চাইল্ডগুলোও উল্টে `9,6,3,1` হয়েছে।",
          en: "At level 1, `2` and `7` swap; at level 2, their children flip to `9,6,3,1`.",
        },
      },
      {
        input: "nodes = [1,2,null,3]",
        output: "[1,null,2,null,3]",
        explanation: {
          bn: "বাম-বাঁকানো চেইনটি উল্টে ডান-বাঁকানো চেইন হয়ে গেছে। ভেতরের `null` গুলো রাখতে হবে, শুধু শেষের অতিরিক্ত `null` বাদ যাবে।",
          en: "The left-skewed chain becomes right-skewed. Internal `null` placeholders remain, while trailing `null` values are removed.",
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
        bn: "আয়না করার মূল নিয়ম: প্রতিটি নোডে `left` এবং `right` পয়েন্টার অদলবদল করুন, তারপর দুই সাবট্রিতেই একই কাজ চালিয়ে যান।",
        en: "Core rule: swap `left` and `right` at the current node, then apply the same operation to both subtrees.",
      },
      {
        bn: "সিরিয়ালাইজেশনের সময় শুধু নন-`null` নোডের `left` ও `right` কিউতে যোগ করুন, এরপর আউটপুটের শেষের সব `null` পপ করে দিন।",
        en: "During serialization, enqueue `left` and `right` only for non-null nodes, then pop all trailing `null` values from the result.",
      },
      {
        bn: "একটি টেম্পোরারি ভ্যারিয়েবল না রেখে সরাসরি `node.left = node.right` করলে আগের `left` সাবট্রি হারিয়ে যাবে!",
        en: "Assigning `node.left = node.right` without saving the original `left` overwrites and loses that subtree.",
      },
    ],
    breakdown: [
      {
        bn: "লেভেল-অর্ডার অ্যারে থেকে Queue (`head++`) ব্যবহার করে আসল `TreeNode` তৈরি করুন।",
        en: "Build the `TreeNode` tree from the level-order array using an indexed queue (`head++`).",
      },
      {
        bn: "বাম ও ডান সাবট্রি উল্টানোর কৌশল ঠিক করুন: নতুন ক্লোন ট্রি, ইটারেটিভ BFS, নাকি রিকার্সিভ DFS।",
        en: "Choose the inversion strategy: cloned mirror tree, iterative BFS queue, or recursive in-place DFS.",
      },
      {
        bn: "উল্টানো ট্রিটিকে লেভেল-অর্ডারে অ্যারেতে রূপান্তর করুন যাতে ভেতরের `null` গুলো ঠিক থাকে।",
        en: "Serialize the inverted tree in level order while preserving internal `null` slots.",
      },
      {
        bn: "আউটপুট অ্যারের শেষের `null` গুলো `while (out.at(-1) === null) out.pop()` দিয়ে ছেঁটে ফেলুন।",
        en: "Trim trailing `null` values so the returned array has canonical representation.",
      },
    ],
    approaches: [
      {
        id: "brute-clone-mirror",
        label: {
          bn: "নতুন মিরর ট্রি ক্লোন করে তৈরি",
          en: "Build Cloned Mirror Tree",
        },
        badge: "Brute Force",
        intuition: {
          bn: "মূল ট্রি পরিবর্তন না করে প্রতিটি নোডের জন্য নতুন `TreeNode` তৈরি করি এবং তার বাম চাইল্ডে মূলের ডান সাবট্রি আর ডান চাইল্ডে মূলের বাম সাবট্রির ক্লোন বসাই।",
          en: "Without mutating the original tree, allocate a brand-new `TreeNode` for every node with mirrored left and right subtrees.",
        },
        steps: [
          {
            bn: "লেভেল-অর্ডার অ্যারে থেকে মূল `TreeNode` তৈরি করুন।",
            en: "Build the original `TreeNode` tree from the input array.",
          },
          {
            bn: "রিকার্সিভ `cloneMirror(node)` চালিয়ে নতুন নোড বানান যেখানে `left = cloneMirror(node.right)` এবং `right = cloneMirror(node.left)`।",
            en: "Run recursive `cloneMirror(node)` allocating a new node with `left = cloneMirror(node.right)` and `right = cloneMirror(node.left)`.",
          },
          {
            bn: "নতুন মিরর ট্রিটিকে লেভেল-অর্ডারে সিরিয়ালাইজ করে শেষের `null` বাদ দিন।",
            en: "Serialize the new mirrored tree in level order and trim trailing `null`s.",
          },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "মূল ট্রির প্রতিটি নোড একবার ক্লোন ও একবার সিরিয়ালাইজ করা হয়।",
          en: "Every node is cloned once and serialized once.",
        },
        spaceExplain: {
          bn: "সম্পূর্ণ নতুন n টি নোড মেমরিতে অ্যালোকেট করতে O(n) অতিরিক্ত স্পেস লাগে।",
          en: "Allocating an entire mirrored copy requires O(n) extra heap nodes on top of recursion.",
        },
        pros: {
          bn: "মূল ট্রিটি অপরিবর্তিত থাকে (immutable)।",
          en: "Keeps the original tree completely unmodified.",
        },
        cons: {
          bn: "ইন-প্লেস সোয়াপের তুলনায় দ্বিগুণ নোড মেমরি খরচ করে।",
          en: "Doubles node memory usage compared to in-place swapping.",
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

function serializeTree(root) {
  if (!root) return [];
  const out = [];
  const q = [root];
  let head = 0;
  while (head < q.length) {
    const node = q[head++];
    if (!node) {
      out.push(null);
      continue;
    }
    out.push(node.val);
    q.push(node.left);
    q.push(node.right);
  }
  while (out.length && out[out.length - 1] === null) out.pop();
  return out;
}

function mirrorBinaryTree(nodes) {
  const root = buildTree(nodes);
  function cloneMirror(node) {
    if (!node) return null;
    return {
      val: node.val,
      left: cloneMirror(node.right),
      right: cloneMirror(node.left),
    };
  }
  return serializeTree(cloneMirror(root));
}`,
          csharp: `public class TreeNode {
    public int Val;
    public TreeNode? Left;
    public TreeNode? Right;
    public TreeNode(int val, TreeNode? left = null, TreeNode? right = null) {
        Val = val;
        Left = left;
        Right = right;
    }
}

public class Solution {
    public TreeNode? MirrorBinaryTree(TreeNode? root) {
        if (root == null) return null;
        return new TreeNode(
            root.Val,
            MirrorBinaryTree(root.Right),
            MirrorBinaryTree(root.Left)
        );
    }
}`,
          c: `#include <stdlib.h>

typedef struct TreeNode {
    int val;
    struct TreeNode *left;
    struct TreeNode *right;
} TreeNode;

TreeNode *cloneMirror(TreeNode *root) {
    if (!root) return NULL;
    TreeNode *copy = (TreeNode *)malloc(sizeof(TreeNode));
    copy->val = root->val;
    copy->left = cloneMirror(root->right);
    copy->right = cloneMirror(root->left);
    return copy;
}`,
          rust: `use std::cell::RefCell;
use std::rc::Rc;

pub struct TreeNode {
    pub val: i32,
    pub left: Option<Rc<RefCell<TreeNode>>>,
    pub right: Option<Rc<RefCell<TreeNode>>>,
}

pub fn clone_mirror(root: Option<Rc<RefCell<TreeNode>>>) -> Option<Rc<RefCell<TreeNode>>> {
    let rc = root?;
    let n = rc.borrow();
    Some(Rc::new(RefCell::new(TreeNode {
        val: n.val,
        left: clone_mirror(n.right.clone()),
        right: clone_mirror(n.left.clone()),
    })))
}`,
        },
      },
      {
        id: "better-bfs-swap",
        label: {
          bn: "ইটারেটিভ BFS Queue ইন-প্লেস সোয়াপ",
          en: "Iterative BFS Queue In-Place Swap",
        },
        badge: "Better",
        intuition: {
          bn: "কোনো রিকার্সন ছাড়াই Queue দিয়ে প্রতিটি নোডে যাই এবং সরাসরি তার `left` ও `right` পয়েন্টার অদলবদল করে চাইল্ডগুলোকে Queue-তে রাখি।",
          en: "Traverse the tree iteratively with a queue, swapping each node's `left` and `right` pointers in place and enqueueing non-null children.",
        },
        steps: [
          {
            bn: "রুট তৈরি করে Queue-তে রাখুন (খালি হলে `[]` রিটার্ন করুন)।",
            en: "Build the root node; return `[]` if empty, else push root into a queue.",
          },
          {
            bn: "`head < queue.length` থাকা পর্যন্ত প্রতিটি নোডের `left` ও `right` সোয়াপ করুন।",
            en: "While `head < queue.length`, dequeue a node and swap its `left` and `right` pointers.",
          },
          {
            bn: "নন-`null` চাইল্ডগুলোকে Queue-তে যোগ করুন এবং শেষে ট্রি সিরিয়ালাইজ করে ট্রেইলিং `null` ছাঁটুন।",
            en: "Enqueue any non-null children, then serialize the inverted tree with trailing `null`s trimmed.",
          },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(w)",
        timeExplain: {
          bn: "প্রতিটি নোড ঠিক একবার ইন-প্লেস সোয়াপ হয় ও একবার সিরিয়ালাইজ হয়।",
          en: "Each node is visited and swapped once, then serialized once.",
        },
        spaceExplain: {
          bn: "BFS কিউতে সর্বোচ্চ এক লেভেলের প্রস্থ `w` (সর্বাধিক ~n/2) নোড থাকে; কল-স্ট্যাক ওভারফ্লো হয় না।",
          en: "The queue holds at most one tree level of width `w` (~n/2 max), avoiding call-stack overflow.",
        },
        pros: {
          bn: "খুব গভীর skewed ট্রিতেও কল-স্ট্যাক ক্র্যাশের ঝুঁকি নেই।",
          en: "Completely immune to call-stack overflow on deep skewed trees.",
        },
        cons: {
          bn: "খুব চওড়া ব্যালান্সড ট্রিতে Queue সাইজ DFS কল-স্ট্যাকের চেয়ে বড় হয়।",
          en: "Queue memory is larger than the DFS call stack on wide balanced trees.",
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

function serializeTree(root) {
  if (!root) return [];
  const out = [];
  const q = [root];
  let head = 0;
  while (head < q.length) {
    const node = q[head++];
    if (!node) {
      out.push(null);
      continue;
    }
    out.push(node.val);
    q.push(node.left);
    q.push(node.right);
  }
  while (out.length && out[out.length - 1] === null) out.pop();
  return out;
}

function mirrorBinaryTree(nodes) {
  const root = buildTree(nodes);
  if (!root) return [];
  const q = [root];
  let head = 0;
  while (head < q.length) {
    const node = q[head++];
    const tmp = node.left;
    node.left = node.right;
    node.right = tmp;
    if (node.left) q.push(node.left);
    if (node.right) q.push(node.right);
  }
  return serializeTree(root);
}`,
          csharp: `public class Solution {
    public TreeNode? MirrorBinaryTree(TreeNode? root) {
        if (root == null) return null;
        var queue = new Queue<TreeNode>();
        queue.Enqueue(root);
        while (queue.Count > 0) {
            var node = queue.Dequeue();
            (node.Left, node.Right) = (node.Right, node.Left);
            if (node.Left != null) queue.Enqueue(node.Left);
            if (node.Right != null) queue.Enqueue(node.Right);
        }
        return root;
    }
}`,
          c: `TreeNode *mirrorBinaryTree(TreeNode *root) {
    if (!root) return NULL;
    TreeNode *queue[10005];
    int head = 0, tail = 0;
    queue[tail++] = root;
    while (head < tail) {
        TreeNode *node = queue[head++];
        TreeNode *tmp = node->left;
        node->left = node->right;
        node->right = tmp;
        if (node->left) queue[tail++] = node->left;
        if (node->right) queue[tail++] = node->right;
    }
    return root;
}`,
          rust: `use std::collections::VecDeque;

pub fn mirror_binary_tree(root: Option<Rc<RefCell<TreeNode>>>) -> Option<Rc<RefCell<TreeNode>>> {
    let Some(r) = root.clone() else { return None; };
    let mut queue = VecDeque::new();
    queue.push_back(r);
    while let Some(rc) = queue.pop_front() {
        let mut n = rc.borrow_mut();
        let left = n.left.take();
        let right = n.right.take();
        n.left = right;
        n.right = left;
        if let Some(l) = n.left.clone() { queue.push_back(l); }
        if let Some(ri) = n.right.clone() { queue.push_back(ri); }
    }
    root
}`,
        },
      },
      {
        id: "optimal-dfs-inplace",
        label: {
          bn: "রিকার্সিভ ইন-প্লেস DFS সোয়াপ",
          en: "Recursive In-Place DFS Swap",
        },
        badge: "Optimal",
        intuition: {
          bn: "প্রতিটি নোডে সরাসরি তার দুই চাইল্ড পয়েন্টার অদলবদল করে বাম ও ডান সাবট্রিতে রিকার্সন চালাই — কোনো অতিরিক্ত নোড অ্যালোকেশন নেই।",
          en: "Swap each node's children in place and recurse on both subtrees — crisp, zero extra node allocations, and O(h) stack space.",
        },
        steps: [
          {
            bn: "বেস কেস: `node === null` হলে ফিরে যান।",
            en: "Base case: return immediately when `node === null`.",
          },
          {
            bn: "টেম্পোরারি ভ্যারিয়েবল দিয়ে `node.left` ও `node.right` সোয়াপ করুন।",
            en: "Swap `node.left` and `node.right` using a temporary variable (or tuple swap).",
          },
          {
            bn: "সোয়াপ করা `node.left` ও `node.right`-এ রিকার্সিভ কল করুন, শেষে লেভেল-অর্ডারে সিরিয়ালাইজ করুন।",
            en: "Recurse on both children, then serialize the inverted tree with trailing `null`s trimmed.",
          },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(h)",
        timeExplain: {
          bn: "প্রতিটি নোড ঠিক একবার ভিজিট ও সোয়াপ করা হয়।",
          en: "Each node is visited and swapped exactly once.",
        },
        spaceExplain: {
          bn: "ব্যালান্সড ট্রিতে রিকার্সন স্ট্যাক মাত্র O(log n), আর সবচেয়ে খারাপ skewed ট্রিতে O(n)।",
          en: "Inversion uses only O(h) call-stack depth (`O(log n)` balanced, `O(n)` worst-case skewed).",
        },
        pros: {
          bn: "সবচেয়ে পরিষ্কার, সংক্ষিপ্ত এবং ইন-প্লেস হওয়ায় দ্রুত।",
          en: "Shortest, cleanest, and fastest in-place solution.",
        },
        cons: {
          bn: "অতিরিক্ত গভীর একমুখী চেইনে স্ট্যাক ওভারফ্লো এড়াতে BFS দরকার।",
          en: "Switch to iterative BFS if input trees can be extremely deep chains.",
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

function serializeTree(root) {
  if (!root) return [];
  const out = [];
  const q = [root];
  let head = 0;
  while (head < q.length) {
    const node = q[head++];
    if (!node) {
      out.push(null);
      continue;
    }
    out.push(node.val);
    q.push(node.left);
    q.push(node.right);
  }
  while (out.length && out[out.length - 1] === null) out.pop();
  return out;
}

function mirrorBinaryTree(nodes) {
  const root = buildTree(nodes);
  function invert(node) {
    if (!node) return null;
    const tmp = node.left;
    node.left = invert(node.right);
    node.right = invert(tmp);
    return node;
  }
  return serializeTree(invert(root));
}`,
          csharp: `public class Solution {
    public TreeNode? MirrorBinaryTree(TreeNode? root) {
        if (root == null) return null;
        var temp = root.Left;
        root.Left = MirrorBinaryTree(root.Right);
        root.Right = MirrorBinaryTree(temp);
        return root;
    }
}`,
          c: `TreeNode *mirrorBinaryTree(TreeNode *root) {
    if (!root) return NULL;
    TreeNode *tmp = root->left;
    root->left = mirrorBinaryTree(root->right);
    root->right = mirrorBinaryTree(tmp);
    return root;
}`,
          rust: `pub fn mirror_binary_tree(root: Option<Rc<RefCell<TreeNode>>>) -> Option<Rc<RefCell<TreeNode>>> {
    if let Some(rc) = root.clone() {
        let (left, right) = {
            let mut n = rc.borrow_mut();
            (n.left.take(), n.right.take())
        };
        let inv_left = mirror_binary_tree(right);
        let inv_right = mirror_binary_tree(left);
        let mut n = rc.borrow_mut();
        n.left = inv_left;
        n.right = inv_right;
    }
    root
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "বেশিরভাগ ক্ষেত্রে Recursive In-Place DFS সেরা ও সবচেয়ে সংক্ষিপ্ত। তবে গভীর skewed ট্রিতে Iterative BFS ব্যবহার করা নিরাপদ।",
        en: "Recursive in-place DFS is the cleanest default; pick iterative BFS when stack safety on skewed trees matters.",
      },
      rows: [
        {
          label: "Clone Mirror",
          time: "O(n)",
          space: "O(n)",
          bestWhen: { bn: "মূল ট্রি অপরিবর্তিত রাখা জরুরি হলে", en: "When the original tree must stay immutable" },
          verdict: { bn: "অতিরিক্ত মেমরি", en: "Extra memory" },
        },
        {
          label: "Iterative BFS",
          time: "O(n)",
          space: "O(w)",
          bestWhen: { bn: "খুব গভীর একমুখী ট্রি", en: "Extremely deep skewed trees" },
          verdict: { bn: "স্ট্যাক-সেফ সেরা", en: "Best stack-safe" },
        },
        {
          label: "Recursive DFS",
          time: "O(n)",
          space: "O(h)",
          bestWhen: { bn: "সাধারণ ইন্টারভিউ ও ব্যালান্সড ট্রি", en: "Typical interviews & balanced trees" },
          verdict: { bn: "সেরা পছন্দ", en: "Recommended" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "টেম্পোরারি ভ্যারিয়েবল না রেখে `node.left = invert(node.right)` লিখলে আগের `left` রেফারেন্স হারিয়ে যাবে।",
        en: "Overwriting `node.left` before saving it in a temporary variable loses the original left subtree.",
      },
      {
        bn: "সিরিয়ালাইজেশনে ভেতরের `null` বাদ দিয়ে দিলে ট্রির সঠিক গঠন (বাম বনাম ডান চাইল্ড) নষ্ট হয়ে যাবে।",
        en: "Dropping internal `null` entries during serialization breaks the left-vs-right structure.",
      },
      {
        bn: "খালি অ্যারে `[]` বা `[null]` ইনপুট দিলে `serializeTree(null)` থেকে `[]` রিটার্ন হচ্ছে কি না যাচাই করুন।",
        en: "Make sure empty input `[]` cleanly returns `[]` without pushing `null` into the result.",
      },
    ],
    entryFn: "mirrorBinaryTree",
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

function serializeTree(root) {
  if (!root) return [];
  const out = [];
  const q = [root];
  let head = 0;
  while (head < q.length) {
    const node = q[head++];
    if (!node) {
      out.push(null);
      continue;
    }
    out.push(node.val);
    q.push(node.left);
    q.push(node.right);
  }
  while (out.length && out[out.length - 1] === null) out.pop();
  return out;
}

function mirrorBinaryTree(nodes) {
  const root = buildTree(nodes);
  // Invert root in-place and return serializeTree(root)
  return serializeTree(root);
}`,
      csharp: `public class TreeNode {
    public int Val;
    public TreeNode? Left;
    public TreeNode? Right;
    public TreeNode(int val) { Val = val; }
}

public class Solution {
    public TreeNode? MirrorBinaryTree(TreeNode? root) {
        // Swap left and right subtrees recursively or iteratively
        return root;
    }
}`,
      c: `typedef struct TreeNode {
    int val;
    struct TreeNode *left;
    struct TreeNode *right;
} TreeNode;

TreeNode *mirrorBinaryTree(TreeNode *root) {
    // Swap left and right subtrees recursively or iteratively
    return root;
}`,
      rust: `use std::cell::RefCell;
use std::rc::Rc;

pub struct TreeNode {
    pub val: i32,
    pub left: Option<Rc<RefCell<TreeNode>>>,
    pub right: Option<Rc<RefCell<TreeNode>>>,
}

pub fn mirror_binary_tree(root: Option<Rc<RefCell<TreeNode>>>) -> Option<Rc<RefCell<TreeNode>>> {
    // Swap left and right subtrees recursively or iteratively
    root
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: "[4,2,7,1,3,6,9]",
        argsJson: "[[4,2,7,1,3,6,9]]",
        expectedJson: "[4,7,2,9,6,3,1]",
        explanation: { bn: "পূর্ণ ৩-লেভেল বাইনারি ট্রি।", en: "Complete 3-level binary tree." },
      },
      {
        id: "t2",
        inputDisplay: "[]",
        argsJson: "[[]]",
        expectedJson: "[]",
        explanation: { bn: "খালি ট্রি।", en: "Empty tree." },
      },
      {
        id: "t3",
        inputDisplay: "[42]",
        argsJson: "[[42]]",
        expectedJson: "[42]",
        explanation: { bn: "একক রুট নোড।", en: "Single root node." },
      },
      {
        id: "t4",
        inputDisplay: "[1,2,null,3]",
        argsJson: "[[1,2,null,3]]",
        expectedJson: "[1,null,2,null,3]",
        explanation: { bn: "বাম-বাঁকানো চেইন উল্টে ডান-বাঁকানো হয়েছে।", en: "Left-skewed chain becomes right-skewed." },
      },
      {
        id: "t5",
        inputDisplay: "[5,3,8,1,null,null,10]",
        argsJson: "[[5,3,8,1,null,null,10]]",
        expectedJson: "[5,8,3,10,null,null,1]",
        explanation: { bn: "অপ্রতিসম ফাঁকা চাইল্ডসহ ট্রি।", en: "Asymmetric tree with internal null gaps." },
      },
    ],
    relatedLessonSlug: "graphs-bfs-dfs",
  },
  {
    slug: "level-order-snapshot",
    number: 32,
    patternId: "trees",
    difficulty: "Medium",
    rating: 1200,
    title: {
      bn: "লেভেল-অর্ডার স্ন্যাপশট",
      en: "Level-Order Snapshot",
    },
    summary: {
      bn: "লেভেল-অর্ডার বাইনারি ট্রি ইনপুট থেকে প্রতিটি গভীরতার (depth) নোডগুলোকে বাম থেকে ডানে আলাদা অ্যারেতে গ্রুপ করে `number[][]` রিটার্ন করুন।",
      en: "Group a binary tree's node values level by level from left to right into `number[][]` using BFS.",
    },
    statement: [
      {
        bn: "একটি ডিস্ট্রিবিউটেড রিপ্লিকেশন ট্রির কাঠামো লেভেল-অর্ডার অ্যারে `nodes` হিসেবে দেওয়া আছে (যেখানে `null` মানে অনুপস্থিত নোড)।",
        en: "A binary tree is given as a level-order nullable array `nodes`, where `null` marks an absent node.",
      },
      {
        bn: "রুট থেকে শুরু করে প্রতিটি স্তরের (level) মানগুলো বাম থেকে ডান ক্রমে একটি করে সাব-অ্যারেতে রেখে `number[][]` রিটার্ন করুন। ট্রি খালি হলে `[]` রিটার্ন করুন।",
        en: "Return a 2D array `number[][]` where each inner array contains all node values at that depth from left to right. Return `[]` for an empty tree.",
      },
    ],
    examples: [
      {
        input: "nodes = [3,9,20,null,null,15,7]",
        output: "[[3],[9,20],[15,7]]",
        explanation: {
          bn: "লেভেল ০-তে `[3]`, লেভেল ১-এ `[9,20]`, এবং লেভেল ২-এ `[15,7]`।",
          en: "Depth 0 holds `[3]`, depth 1 holds `[9,20]`, and depth 2 holds `[15,7]`.",
        },
      },
      {
        input: "nodes = []",
        output: "[]",
        explanation: {
          bn: "কোনো নোড না থাকায় ফাঁকা অ্যারে রিটার্ন করা হয়।",
          en: "An empty tree produces an empty outer array.",
        },
      },
    ],
    constraints: [
      "0 <= nodes.length <= 10^4",
      "-10^5 <= nodes[i] <= 10^5 (or null)",
      "Output contains no null entries",
    ],
    hints: [
      {
        bn: "BFS লুপের প্রতিটি ধাপের শুরুতে `levelSize = queue.length - head` নিন — এটি ঠিক ওই লেভেলের নোড সংখ্যা।",
        en: "Snapshot `levelSize = queue.length - head` at the start of each BFS wave to isolate one exact level.",
      },
      {
        bn: "নতুন চাইল্ডগুলো কিউয়ের শেষে পুশ করলেও আগেই নেওয়া `levelEnd` সীমার কারণে পরের লেভেলের নোড বর্তমান লেভেলে মিশবে না।",
        en: "New children are appended past the `levelEnd` snapshot, so they stay cleanly in the next level.",
      },
      {
        bn: "ইনপুট অ্যারেটি নিজেই লেভেল-অর্ডার হলেও `null` স্কিপ ও ট্রি স্তর আলাদা করতে `TreeNode` + BFS সবচেয়ে পরিষ্কার ও সাধারণ সমাধান।",
        en: "Building real `TreeNode` links guarantees exact per-level grouping even when subtrees are sparse.",
      },
    ],
    breakdown: [
      {
        bn: "লেভেল-অর্ডার অ্যারে থেকে `TreeNode` ট্রি তৈরি করুন।",
        en: "Construct the `TreeNode` binary tree from `nodes`.",
      },
      {
        bn: "খালি ট্রি হলে সাথে সাথে `[]` রিটার্ন করুন।",
        en: "Guard the empty tree edge case immediately by returning `[]`.",
      },
      {
        bn: "রুটকে Queue-তে রাখুন এবং প্রতিটি ওয়েভে ঠিক ততগুলো নোড প্রসেস করুন যতগুলো ওয়েভের শুরুতে ছিল।",
        en: "Enqueue the root and process each wave using the exact queue size captured at the start of the wave.",
      },
      {
        bn: "প্রতিটি ওয়েভ থেকে তৈরি `level` অ্যারেটি মূল `result`-এ পুশ করুন।",
        en: "Push each completed `level` array into the outer `result`.",
      },
    ],
    approaches: [
      {
        id: "brute-height-passes",
        label: {
          bn: "উচ্চতা বের করে প্রতি লেভেলে পুনরায় DFS",
          en: "Height-First Repeated DFS Passes",
        },
        badge: "Brute Force",
        intuition: {
          bn: "প্রথমে ট্রির মোট উচ্চতা `h` বের করি, তারপর `d = 0..h-1` প্রতিটি গভীরতার জন্য আলাদা করে পুরো ট্রি ঘুরে ওই স্তরের নোডগুলো সংগ্রহ করি।",
          en: "Compute the tree height `h` first, then run a separate DFS pass from the root for each target depth `0..h-1`.",
        },
        steps: [
          {
            bn: "`height(root)` ফাংশন দিয়ে মোট লেভেল সংখ্যা নির্ণয় করুন।",
            en: "Calculate the total number of levels via `height(root)`.",
          },
          {
            bn: "`target = 0` থেকে `h - 1` পর্যন্ত প্রতিটির জন্য রিকার্সিভ `collectLevel(node, target, out)` চালান।",
            en: "For each `target` from `0` to `h - 1`, run `collectLevel(node, target, out)`.",
          },
          {
            bn: "সংগৃহীত প্রতিটি লেভেল `result` অ্যারেতে যোগ করুন।",
            en: "Append each collected level array to `result`.",
          },
        ],
        timeComplexity: "O(n * h)",
        spaceComplexity: "O(h)",
        timeExplain: {
          bn: "skewed ট্রিতে h = n হওয়ায় বারবার ভিজিট করতে মোট O(n^2) সময় লাগে।",
          en: "Repeatedly traversing from root costs O(n * h), which degrades to O(n^2) on skewed trees.",
        },
        spaceExplain: {
          bn: "আউটপুট বাদে শুধু রিকার্সন কল-স্ট্যাক O(h) স্পেস নেয়।",
          en: "Excluding the output arrays, only O(h) call-stack space is used.",
        },
        pros: {
          bn: "কোনো Queue ডেটা স্ট্রাকচার লাগে না।",
          en: "Needs no auxiliary queue structure.",
        },
        cons: {
          bn: "একই উপরের নোডগুলো অসংখ্যবার ভিজিট করে।",
          en: "Redundantly revisits upper-level nodes up to `h` times.",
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

function levelOrderSnapshot(nodes) {
  const root = buildTree(nodes);
  function height(node) {
    if (!node) return 0;
    return 1 + Math.max(height(node.left), height(node.right));
  }
  function collect(node, depth, out) {
    if (!node) return;
    if (depth === 0) {
      out.push(node.val);
      return;
    }
    collect(node.left, depth - 1, out);
    collect(node.right, depth - 1, out);
  }
  const h = height(root);
  const res = [];
  for (let d = 0; d < h; d++) {
    const level = [];
    collect(root, d, level);
    res.push(level);
  }
  return res;
}`,
          csharp: `public class TreeNode {
    public int Val;
    public TreeNode? Left;
    public TreeNode? Right;
    public TreeNode(int val) { Val = val; }
}

public class Solution {
    private int Height(TreeNode? node) =>
        node == null ? 0 : 1 + Math.Max(Height(node.Left), Height(node.Right));

    private void Collect(TreeNode? node, int depth, List<int> outList) {
        if (node == null) return;
        if (depth == 0) {
            outList.Add(node.Val);
            return;
        }
        Collect(node.Left, depth - 1, outList);
        Collect(node.Right, depth - 1, outList);
    }

    public IList<IList<int>> LevelOrderSnapshot(TreeNode? root) {
        var res = new List<IList<int>>();
        int h = Height(root);
        for (int d = 0; d < h; d++) {
            var level = new List<int>();
            Collect(root, d, level);
            res.Add(level);
        }
        return res;
    }
}`,
          c: `static int treeHeight(TreeNode *node) {
    if (!node) return 0;
    int l = treeHeight(node->left);
    int r = treeHeight(node->right);
    return 1 + (l > r ? l : r);
}

static void collectLevel(TreeNode *node, int depth, int *buf, int *len) {
    if (!node) return;
    if (depth == 0) {
        buf[(*len)++] = node->val;
        return;
    }
    collectLevel(node->left, depth - 1, buf, len);
    collectLevel(node->right, depth - 1, buf, len);
}`,
          rust: `fn height(node: &Option<Rc<RefCell<TreeNode>>>) -> usize {
    match node {
        None => 0,
        Some(rc) => {
            let n = rc.borrow();
            1 + height(&n.left).max(height(&n.right))
        }
    }
}

fn collect(node: &Option<Rc<RefCell<TreeNode>>>, depth: usize, out: &mut Vec<i32>) {
    if let Some(rc) = node {
        let n = rc.borrow();
        if depth == 0 {
            out.push(n.val);
            return;
        }
        collect(&n.left, depth - 1, out);
        collect(&n.right, depth - 1, out);
    }
}

pub fn level_order_brute(root: Option<Rc<RefCell<TreeNode>>>) -> Vec<Vec<i32>> {
    let h = height(&root);
    let mut res = Vec::with_capacity(h);
    for d in 0..h {
        let mut level = Vec::new();
        collect(&root, d, &mut level);
        res.push(level);
    }
    res
}`,
        },
      },
      {
        id: "better-dfs-depth",
        label: {
          bn: "একক পাস প্রি-অর্ডার DFS (depth ইনডেক্সসহ)",
          en: "Single-Pass Pre-Order DFS with Depth",
        },
        badge: "Better",
        intuition: {
          bn: "বাম থেকে ডানে প্রি-অর্ডার DFS চালানোর সময় বর্তমান `depth` সাথে রাখি এবং `res[depth]` বাকেটে মান যোগ করি।",
          en: "Pass the current `depth` through a left-to-right pre-order DFS and append each node directly into `res[depth]`.",
        },
        steps: [
          {
            bn: "`res = []` তৈরি করে `dfs(root, 0)` কল করুন।",
            en: "Initialize `res = []` and call `dfs(root, 0)`.",
          },
          {
            bn: "যদি `depth === res.length` হয়, তবে নতুন খালি অ্যারে `[]` পুশ করুন।",
            en: "If `depth === res.length`, push a new empty bucket `[]`.",
          },
          {
            bn: "`res[depth].push(node.val)` করে বাম ও ডান চাইল্ডে `depth + 1` দিয়ে এগিয়ে যান।",
            en: "Append `node.val` to `res[depth]`, then recurse on `left` and `right` with `depth + 1`.",
          },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(h)",
        timeExplain: {
          bn: "প্রতিটি নোড ঠিক একবার ভিজিট হয়।",
          en: "Every node is visited once.",
        },
        spaceExplain: {
          bn: "আউটপুট বাদে অতিরিক্ত কল-স্ট্যাক মাত্র O(h)।",
          en: "Auxiliary stack space is O(h) (output holds O(n) values).",
        },
        pros: {
          bn: "ব্যালান্সড ট্রিতে খুব কম অতিরিক্ত মেমরি নেয় এবং কোডটি ছোট।",
          en: "Concise code with small auxiliary memory on balanced trees.",
        },
        cons: {
          bn: "গভীর skewed ট্রিতে কল-স্ট্যাক ওভারফ্লোর ঝুঁকি থাকে।",
          en: "Risk of call-stack overflow on very deep skewed trees.",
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

function levelOrderSnapshot(nodes) {
  const root = buildTree(nodes);
  const res = [];
  function dfs(node, depth) {
    if (!node) return;
    if (depth === res.length) res.push([]);
    res[depth].push(node.val);
    dfs(node.left, depth + 1);
    dfs(node.right, depth + 1);
  }
  dfs(root, 0);
  return res;
}`,
          csharp: `public class Solution {
    public IList<IList<int>> LevelOrderSnapshot(TreeNode? root) {
        var res = new List<IList<int>>();
        void Dfs(TreeNode? node, int depth) {
            if (node == null) return;
            if (depth == res.Count) res.Add(new List<int>());
            res[depth].Add(node.Val);
            Dfs(node.Left, depth + 1);
            Dfs(node.Right, depth + 1);
        }
        Dfs(root, 0);
        return res;
    }
}`,
          c: `static void dfsLevels(TreeNode *node, int depth, int **res, int *colSizes, int *numLevels) {
    if (!node) return;
    if (depth == *numLevels) {
        (*numLevels)++;
        colSizes[depth] = 0;
    }
    res[depth][colSizes[depth]++] = node->val;
    dfsLevels(node->left, depth + 1, res, colSizes, numLevels);
    dfsLevels(node->right, depth + 1, res, colSizes, numLevels);
}`,
          rust: `pub fn level_order_dfs(root: Option<Rc<RefCell<TreeNode>>>) -> Vec<Vec<i32>> {
    fn dfs(node: Option<Rc<RefCell<TreeNode>>>, depth: usize, res: &mut Vec<Vec<i32>>) {
        if let Some(rc) = node {
            let n = rc.borrow();
            if depth == res.len() {
                res.push(Vec::new());
            }
            res[depth].push(n.val);
            dfs(n.left.clone(), depth + 1, res);
            dfs(n.right.clone(), depth + 1, res);
        }
    }
    let mut res = Vec::new();
    dfs(root, 0, &mut res);
    res
}`,
        },
      },
      {
        id: "optimal-bfs-queue",
        label: {
          bn: "ইটারেটিভ BFS Queue (ওয়েভ স্ন্যাপশট)",
          en: "Iterative BFS Queue (Wave Snapshot)",
        },
        badge: "Optimal",
        intuition: {
          bn: "প্রতিটি ওয়েভের শুরুতে কিউয়ের শেষ ইনডেক্স `levelEnd` ধরে রেখে ঠিক ওই লেভেলের নোডগুলো বের করি ও পরবর্তী লেভেলের চাইল্ড পুশ করি।",
          en: "Capture `levelEnd = queue.length` before processing each wave so every level is emitted strictly breadth-first with zero recursion risk.",
        },
        steps: [
          {
            bn: "রুট না থাকলে `[]` রিটার্ন করুন, নতুবা `queue = [root]` ও `head = 0` নিন।",
            en: "Return `[]` for an empty root; otherwise initialize `queue = [root]` and `head = 0`.",
          },
          {
            bn: "প্রতিটি লুপে `levelEnd = queue.length` স্ন্যাপশট নিয়ে একটি খালি `level = []` বানান।",
            en: "At each iteration, capture `levelEnd = queue.length` and create a fresh `level = []`.",
          },
          {
            bn: "`head < levelEnd` থাকা পর্যন্ত নোড বের করে তার মান `level`-এ রাখুন এবং নন-`null` বাম ও ডান চাইল্ড কিউতে পুশ করুন।",
            en: "Dequeue until `head === levelEnd`, recording each value and enqueueing its non-null left and right children.",
          },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(w)",
        timeExplain: {
          bn: "`head++` পয়েন্টার ব্যবহারে প্রতিটি dequeue O(1), তাই মোট সময় O(n)।",
          en: "With a `head++` index pointer every dequeue is O(1), giving strict O(n) runtime.",
        },
        spaceExplain: {
          bn: "কিউতে সর্বোচ্চ এক লেভেলের নোড থাকে (প্রস্থ `w`, পূর্ণ ট্রিতে ~n/2); কল-স্ট্যাক ওভারফ্লো হয় না।",
          en: "Queue holds at most the widest level `w` (~n/2 on a complete tree), avoiding recursion overflow.",
        },
        pros: {
          bn: "সবচেয়ে স্বাভাবিক লেভেল-অর্ডার প্যাটার্ন এবং গভীর skewed ট্রিতেও সম্পূর্ণ নিরাপদ।",
          en: "Natural breadth-first order and stack-safe on arbitrarily deep skewed trees.",
        },
        cons: {
          bn: "খুব চওড়া ট্রির শেষ স্তরে একসাথে অনেক নোড কিউতে জমে থাকে।",
          en: "Holds ~n/2 nodes in memory at the bottom of a wide complete tree.",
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

function levelOrderSnapshot(nodes) {
  const root = buildTree(nodes);
  if (!root) return [];
  const res = [];
  const q = [root];
  let head = 0;
  while (head < q.length) {
    const levelEnd = q.length;
    const level = [];
    while (head < levelEnd) {
      const node = q[head++];
      level.push(node.val);
      if (node.left) q.push(node.left);
      if (node.right) q.push(node.right);
    }
    res.push(level);
  }
  return res;
}`,
          csharp: `public class Solution {
    public IList<IList<int>> LevelOrderSnapshot(TreeNode? root) {
        var res = new List<IList<int>>();
        if (root == null) return res;
        var queue = new Queue<TreeNode>();
        queue.Enqueue(root);
        while (queue.Count > 0) {
            int levelSize = queue.Count;
            var level = new List<int>(levelSize);
            for (int i = 0; i < levelSize; i++) {
                var node = queue.Dequeue();
                level.Add(node.Val);
                if (node.Left != null) queue.Enqueue(node.Left);
                if (node.Right != null) queue.Enqueue(node.Right);
            }
            res.Add(level);
        }
        return res;
    }
}`,
          c: `int **levelOrderSnapshot(TreeNode *root, int *returnSize, int **returnColSizes) {
    *returnSize = 0;
    if (!root) return NULL;
    TreeNode *queue[10005];
    int head = 0, tail = 0;
    queue[tail++] = root;
    int **res = (int **)malloc(sizeof(int *) * 10005);
    *returnColSizes = (int *)malloc(sizeof(int) * 10005);
    while (head < tail) {
        int levelEnd = tail;
        int count = levelEnd - head;
        int *level = (int *)malloc(sizeof(int) * count);
        for (int i = 0; i < count; i++) {
            TreeNode *node = queue[head++];
            level[i] = node->val;
            if (node->left) queue[tail++] = node->left;
            if (node->right) queue[tail++] = node->right;
        }
        (*returnColSizes)[*returnSize] = count;
        res[(*returnSize)++] = level;
    }
    return res;
}`,
          rust: `use std::collections::VecDeque;

pub fn level_order_snapshot(root: Option<Rc<RefCell<TreeNode>>>) -> Vec<Vec<i32>> {
    let Some(r) = root else { return Vec::new(); };
    let mut res = Vec::new();
    let mut queue = VecDeque::new();
    queue.push_back(r);
    while !queue.is_empty() {
        let level_size = queue.len();
        let mut level = Vec::with_capacity(level_size);
        for _ in 0..level_size {
            if let Some(rc) = queue.pop_front() {
                let n = rc.borrow();
                level.push(n.val);
                if let Some(l) = n.left.clone() { queue.push_back(l); }
                if let Some(ri) = n.right.clone() { queue.push_back(ri); }
            }
        }
        res.push(level);
    }
    res
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "লেভেল-অর্ডার সমস্যায় Iterative BFS Queue (ওয়েভ স্ন্যাপশট) স্ট্যান্ডার্ড এবং স্ট্যাক-সেফ সমাধান।",
        en: "Iterative BFS with a level-size snapshot is the canonical, stack-safe choice for level-order traversal.",
      },
      rows: [
        {
          label: "Repeated DFS",
          time: "O(n * h)",
          space: "O(h)",
          bestWhen: { bn: "শুধু কনসেপ্ট বোঝার জন্য", en: "Conceptual baseline only" },
          verdict: { bn: "ধীর (avoid)", en: "Too slow" },
        },
        {
          label: "DFS + Depth",
          time: "O(n)",
          space: "O(h)",
          bestWhen: { bn: "ছোট বা ব্যালান্সড ট্রি", en: "Small or balanced trees" },
          verdict: { bn: "ভালো বিকল্প", en: "Good alternative" },
        },
        {
          label: "BFS Queue",
          time: "O(n)",
          space: "O(w)",
          bestWhen: { bn: "সব ইন্টারভিউ ও skewed ট্রি", en: "All interviews & deep trees" },
          verdict: { bn: "সেরা পছন্দ", en: "Recommended" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "`while (head < q.length)`-এর ভেতরে `q.length` সরাসরি লুপ কন্ডিশনে রাখলে সব লেভেল একসাথে মিশে যাবে — শুরুতেই `levelEnd` সেভ করুন।",
        en: "Looping directly against live `q.length` merges adjacent levels; always snapshot `levelEnd` first.",
      },
      {
        bn: "JS-এ `q.shift()` বারবার ব্যবহার করলে dequeue O(n) হয়ে যায়; `head++` পয়েন্টার রাখুন।",
        en: "Repeated `q.shift()` in JS degrades dequeue to O(n); prefer an index pointer `head++`.",
      },
      {
        bn: "খালি ট্রির ক্ষেত্রে `[[]]` না রিটার্ন করে `[]` রিটার্ন করতে হবে।",
        en: "Return `[]` for an empty tree, never `[[]]`.",
      },
    ],
    entryFn: "levelOrderSnapshot",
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

function levelOrderSnapshot(nodes) {
  const root = buildTree(nodes);
  // Traverse root with a BFS queue and return number[][]
  return [];
}`,
      csharp: `public class TreeNode {
    public int Val;
    public TreeNode? Left;
    public TreeNode? Right;
    public TreeNode(int val) { Val = val; }
}

public class Solution {
    public IList<IList<int>> LevelOrderSnapshot(TreeNode? root) {
        // Return node values grouped by level
        return new List<IList<int>>();
    }
}`,
      c: `typedef struct TreeNode {
    int val;
    struct TreeNode *left;
    struct TreeNode *right;
} TreeNode;

int **levelOrderSnapshot(TreeNode *root, int *returnSize, int **returnColSizes) {
    *returnSize = 0;
    return NULL;
}`,
      rust: `use std::cell::RefCell;
use std::rc::Rc;

pub struct TreeNode {
    pub val: i32,
    pub left: Option<Rc<RefCell<TreeNode>>>,
    pub right: Option<Rc<RefCell<TreeNode>>>,
}

pub fn level_order_snapshot(root: Option<Rc<RefCell<TreeNode>>>) -> Vec<Vec<i32>> {
    // Return node values grouped by level
    Vec::new()
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: "[3,9,20,null,null,15,7]",
        argsJson: "[[3,9,20,null,null,15,7]]",
        expectedJson: "[[3],[9,20],[15,7]]",
        explanation: { bn: "সুষম ৩-স্তরের ট্রি।", en: "Three-level binary tree." },
      },
      {
        id: "t2",
        inputDisplay: "[]",
        argsJson: "[[]]",
        expectedJson: "[]",
        explanation: { bn: "খালি ট্রি।", en: "Empty tree returns empty array." },
      },
      {
        id: "t3",
        inputDisplay: "[9]",
        argsJson: "[[9]]",
        expectedJson: "[[9]]",
        explanation: { bn: "একক নোড।", en: "Single node." },
      },
      {
        id: "t4",
        inputDisplay: "[1,null,2,null,3,null,4]",
        argsJson: "[[1,null,2,null,3,null,4]]",
        expectedJson: "[[1],[2],[3],[4]]",
        explanation: { bn: "ডান-বাঁকানো চেইনে প্রতি লেভেলে ১টি নোড।", en: "Right-skewed chain has one node per level." },
      },
      {
        id: "t5",
        inputDisplay: "[10,5,15,2,7,null,20,1,null,null,8]",
        argsJson: "[[10,5,15,2,7,null,20,1,null,null,8]]",
        expectedJson: "[[10],[5,15],[2,7,20],[1,8]]",
        explanation: { bn: "স্পার্স ৪-স্তরের ট্রি।", en: "Sparse four-level tree." },
      },
    ],
    relatedLessonSlug: "graphs-bfs-dfs",
  },
  {
    slug: "wildcard-route-matcher",
    number: 33,
    patternId: "tries",
    difficulty: "Medium",
    rating: 1400,
    title: {
      bn: "ওয়াইল্ডকার্ড রাউট ম্যাচিং",
      en: "Wildcard Route Matcher",
    },
    summary: {
      bn: "Trie তৈরি করে এমন স্ট্রিং কোয়েরি যাচাই করুন যেখানে `.` চিহ্ন যেকোনো একটি ছোট হাতের ইংরেজি অক্ষরকে ম্যাচ করতে পারে।",
      en: "Build a Trie over lowercase words and evaluate queries where `.` matches any single lowercase ASCII letter.",
    },
    statement: [
      {
        bn: "একটি রাউটিং বা ডিকশনারি ইঞ্জিনে দুটি স্ট্রিং অ্যারে দেওয়া আছে: `words` (সংরক্ষিত শব্দসমূহ) এবং `queries` (ম্যাচ করার প্যাটার্ন)।",
        en: "Given an array `words` of registered lowercase strings and an array `queries` of patterns:",
      },
      {
        bn: "প্রতিটি কোয়েরিতে ছোট হাতের ইংরেজি অক্ষর (`a`–`z`) অথবা `.` (ডট) থাকতে পারে। এখানে `.` ঠিক **একটি** যেকোনো অক্ষরকে ম্যাচ করে।",
        en: "Each query contains lowercase letters (`a`–`z`) and optional `.` wildcards, where `.` matches exactly one letter of any kind.",
      },
      {
        bn: "প্রতিটি কোয়েরির সাথে `words`-এর অন্তত একটি শব্দ পুরোপুরি মিলে গেলে `true`, নতুবা `false` নিয়ে একটি `boolean[]` রিটার্ন করুন।",
        en: "Return a `boolean[]` indicating for each query whether at least one word in `words` matches the entire query.",
      },
    ],
    examples: [
      {
        input: 'words = ["bad","dad","mad"], queries = ["pad","bad",".ad","b.."]',
        output: "[false,true,true,true]",
        explanation: {
          bn: "`pad` নেই; `bad` হুবহু আছে; `.ad` -> `bad/dad/mad`; `b..` -> `bad`।",
          en: "`pad` is absent; `bad` matches literally; `.ad` matches `bad`/`dad`/`mad`; `b..` matches `bad`.",
        },
      },
      {
        input: 'words = ["api","app","log"], queries = ["a.","ap.","...","logs"]',
        output: "[false,true,true,false]",
        explanation: {
          bn: "`a.` এর দৈর্ঘ্য ২, তাই `api`/`app` ম্যাচ করে না। `ap.` ম্যাচ করে, `...` ম্যাচ করে, কিন্তু `logs` নেই।",
          en: "`a.` has length 2 so it matches no 3-letter word. `ap.` and `...` match; `logs` does not.",
        },
      },
    ],
    constraints: [
      "0 <= words.length <= 10^4",
      "0 <= queries.length <= 10^4",
      "0 <= words[i].length, queries[j].length <= 30",
      "words[i] contains only lowercase ASCII letters 'a'..'z'",
      "queries[j] contains only 'a'..'z' and '.'",
    ],
    hints: [
      {
        bn: "সাধারণ অক্ষরের জন্য Trie-এর একটাই চাইল্ড এজ অনুসরণ করতে হয় — O(1) সময়ে।",
        en: "For a literal character, follow the single matching child edge in O(1).",
      },
      {
        bn: "কোয়েরিতে `.` পেলে বর্তমান নোডের সব বিদ্যমান চাইল্ড নোডে রিকার্সিভ DFS চালিয়ে দেখুন বাকি অংশ ম্যাচ করে কি না।",
        en: "When hitting `.`, recursively branch over every existing child of the current Trie node for the remaining index.",
      },
      {
        bn: "স্ট্রিং শেষ হলে শুধু নোড থাকলেই চলবে না — `node.isEnd === true` হতে হবে!",
        en: "Reaching the end of the query only matches if `node.isEnd === true`.",
      },
    ],
    breakdown: [
      {
        bn: "প্রথমে `words`-এর সব শব্দ একটি `TrieNode` (`children` + `isEnd`) ট্রিতে ইনসার্ট করুন।",
        en: "Insert every string in `words` into a Trie with `children` and an `isEnd` flag.",
      },
      {
        bn: "সার্চ হেল্পার `search(node, idx, query)` লিখুন যা বর্তমান ক্যারেক্টার ইনডেক্স ট্র্যাক করবে।",
        en: "Define a DFS helper `search(node, idx, query)` tracking the current character index.",
      },
      {
        bn: "বেস কেস: `idx === query.length` হলে `node.isEnd` রিটার্ন করুন।",
        en: "Base case: when `idx === query.length`, return `node.isEnd`.",
      },
      {
        bn: "অক্ষর `.` হলে সব চাইল্ডে চেষ্টা করুন (যেকোনো একটি `true` হলেই শর্ট-সার্কিট); নতুবা নির্দিষ্ট চাইল্ডে যান।",
        en: "On `.`, try each existing child and short-circuit on the first `true`; otherwise step into the exact child.",
      },
    ],
    approaches: [
      {
        id: "brute-linear-scan",
        label: {
          bn: "প্রতিটি কোয়েরিতে সব শব্দ স্ক্যান",
          en: "Scan Every Word per Query",
        },
        badge: "Brute Force",
        intuition: {
          bn: "প্রতিটি কোয়েরির জন্য `words`-এর সব শব্দ একটি একটি করে পরীক্ষা করি: দৈর্ঘ্য সমান কি না এবং প্রতিটি অবস্থানে অক্ষর মিলছে কি না (বা `.` কি না)।",
          en: "For each query, scan every word in `words` and compare character by character, allowing `.` to match any letter.",
        },
        steps: [
          {
            bn: "`matches(word, query)` লিখুন: দৈর্ঘ্য ভিন্ন হলে `false`।",
            en: "Write `matches(word, query)`: return `false` immediately if lengths differ.",
          },
          {
            bn: "প্রতিটি পজিশন `i`-তে `query[i] !== '.' && query[i] !== word[i]` হলে `false`।",
            en: "If `query[i] !== '.' && query[i] !== word[i]` at any index, return `false`.",
          },
          {
            bn: "প্রতিটি কোয়েরির জন্য `words.some(...)` চালিয়ে `boolean[]` তৈরি করুন।",
            en: "Evaluate `words.some(w => matches(w, q))` for every query.",
          },
        ],
        timeComplexity: "O(Q * W * L)",
        spaceComplexity: "O(Q)",
        timeExplain: {
          bn: "Q টি কোয়েরিতে W টি শব্দ ও প্রতিটির দৈর্ঘ্য L পর্যন্ত তুলনা করতে হয়।",
          en: "Each of Q queries may compare against all W words of length up to L.",
        },
        spaceExplain: {
          bn: "আউটপুট অ্যারে বাদে কোনো অতিরিক্ত ডেটা স্ট্রাকচার লাগে না।",
          en: "No extra index structure beyond the output array.",
        },
        pros: {
          bn: "অত্যন্ত সহজ, ছোট ডিকশনারিতে দ্রুত কাজ করে।",
          en: "Trivial to write and fast for tiny word lists.",
        },
        cons: {
          bn: "হাজার হাজার শব্দ ও কোয়েরিতে পুনরাবৃত্ত স্ক্যান খুব ধীর হয়ে যায়।",
          en: "Scales poorly when both `words` and `queries` are large.",
        },
        code: {
          js: `function matchWildcardRoutes(words, queries) {
  function matches(word, query) {
    if (word.length !== query.length) return false;
    for (let i = 0; i < word.length; i++) {
      if (query[i] !== "." && query[i] !== word[i]) return false;
    }
    return true;
  }
  return queries.map((q) => words.some((w) => matches(w, q)));
}`,
          csharp: `public class Solution {
    private static bool Matches(string word, string query) {
        if (word.Length != query.Length) return false;
        for (int i = 0; i < word.Length; i++) {
            if (query[i] != '.' && query[i] != word[i]) return false;
        }
        return true;
    }

    public bool[] MatchWildcardRoutes(string[] words, string[] queries) {
        var res = new bool[queries.Length];
        for (int qi = 0; qi < queries.Length; qi++) {
            foreach (var w in words) {
                if (Matches(w, queries[qi])) {
                    res[qi] = true;
                    break;
                }
            }
        }
        return res;
    }
}`,
          c: `#include <stdbool.h>
#include <string.h>

static bool matchesWord(const char *word, const char *query) {
    int i = 0;
    while (word[i] && query[i]) {
        if (query[i] != '.' && query[i] != word[i]) return false;
        i++;
    }
    return word[i] == '\\0' && query[i] == '\\0';
}

void matchWildcardRoutesBrute(const char **words, int wCount, const char **queries, int qCount, bool *out) {
    for (int q = 0; q < qCount; q++) {
        out[q] = false;
        for (int w = 0; w < wCount; w++) {
            if (matchesWord(words[w], queries[q])) {
                out[q] = true;
                break;
            }
        }
    }
}`,
          rust: `fn matches_word(word: &str, query: &str) -> bool {
    if word.len() != query.len() {
        return false;
    }
    word.bytes()
        .zip(query.bytes())
        .all(|(w, q)| q == b'.' || q == w)
}

pub fn match_wildcard_routes_brute(words: &[&str], queries: &[&str]) -> Vec<bool> {
    queries
        .iter()
        .map(|q| words.iter().any(|w| matches_word(w, q)))
        .collect()
}`,
        },
      },
      {
        id: "better-length-buckets",
        label: {
          bn: "দৈর্ঘ্য অনুযায়ী বাকেটিং",
          en: "Length-Bucketed Scan",
        },
        badge: "Better",
        intuition: {
          bn: "`.` ঠিক একটি অক্ষর ম্যাচ করে বলে কেবল সমান দৈর্ঘ্যের শব্দই ম্যাচ হতে পারে; তাই শব্দগুলোকে দৈর্ঘ্য অনুযায়ী ম্যাপে ভাগ করে রাখি।",
          en: "Because `.` matches exactly one character, group words by length so queries skip every word of a different length.",
        },
        steps: [
          {
            bn: "`buckets = new Map()` তৈরি করে প্রতিটি শব্দকে তার `word.length` বাকেটে রাখুন।",
            en: "Group each word into `buckets.get(word.length)`.",
          },
          {
            bn: "প্রতিটি কোয়েরির দৈর্ঘ্যের বাকেট না থাকলে সাথে সাথে `false` রিটার্ন করুন।",
            en: "If no bucket exists for `query.length`, return `false` immediately.",
          },
          {
            bn: "শুধু ওই বাকেটের শব্দগুলোর সাথে ক্যারেক্টার ম্যাচিং করুন।",
            en: "Scan only the candidates inside that length bucket.",
          },
        ],
        timeComplexity: "O(W + Q * B * L)",
        spaceComplexity: "O(W * L)",
        timeExplain: {
          bn: "এখানে B হলো একই দৈর্ঘ্যের শব্দের সংখ্যা; বাস্তবে দ্রুত হলেও সব শব্দ একই দৈর্ঘ্যের হলে এখনও O(Q * W * L)।",
          en: "B is the bucket size for that length; faster in practice, though worst-case remains O(Q * W * L).",
        },
        spaceExplain: {
          bn: "সব শব্দের রেফারেন্স দৈর্ঘ্য বাকেটে সংরক্ষণে O(W * L) স্পেস।",
          en: "Stores references to all words grouped by length.",
        },
        pros: {
          bn: "খুব সাধারণ অপটিমাইজেশন, ভিন্ন দৈর্ঘ্যের অপ্রয়োজনীয় চেক বাদ দেয়।",
          en: "Simple pruning that skips all mismatched word lengths.",
        },
        cons: {
          bn: "একই দৈর্ঘ্যের অনেক শব্দে কমন প্রিফিক্স শেয়ার করতে পারে না।",
          en: "Cannot share prefixes when many words have the same length.",
        },
        code: {
          js: `function matchWildcardRoutes(words, queries) {
  const buckets = new Map();
  for (const w of words) {
    if (!buckets.has(w.length)) buckets.set(w.length, []);
    buckets.get(w.length).push(w);
  }
  return queries.map((q) => {
    const list = buckets.get(q.length);
    if (!list) return false;
    for (const w of list) {
      let ok = true;
      for (let i = 0; i < q.length; i++) {
        if (q[i] !== "." && q[i] !== w[i]) {
          ok = false;
          break;
        }
      }
      if (ok) return true;
    }
    return false;
  });
}`,
          csharp: `public class Solution {
    public bool[] MatchWildcardRoutes(string[] words, string[] queries) {
        var buckets = new Dictionary<int, List<string>>();
        foreach (var w in words) {
            if (!buckets.ContainsKey(w.Length)) buckets[w.Length] = new List<string>();
            buckets[w.Length].Add(w);
        }
        var res = new bool[queries.Length];
        for (int qi = 0; qi < queries.Length; qi++) {
            string q = queries[qi];
            if (!buckets.TryGetValue(q.Length, out var list)) continue;
            foreach (var w in list) {
                bool ok = true;
                for (int i = 0; i < q.Length; i++) {
                    if (q[i] != '.' && q[i] != w[i]) {
                        ok = false;
                        break;
                    }
                }
                if (ok) {
                    res[qi] = true;
                    break;
                }
            }
        }
        return res;
    }
}`,
          c: `// In C, group indices by strlen(word) into dynamic arrays (lengths 0..30)
// and scan only the bucket matching strlen(query).
#include <stdbool.h>
#include <string.h>

void matchByLengthBucket(const char **words, int wCount, const char **queries, int qCount, bool *out) {
    int lens[10005];
    for (int i = 0; i < wCount; i++) lens[i] = (int)strlen(words[i]);
    for (int q = 0; q < qCount; q++) {
        int qLen = (int)strlen(queries[q]);
        out[q] = false;
        for (int w = 0; w < wCount; w++) {
            if (lens[w] != qLen) continue;
            bool ok = true;
            for (int i = 0; i < qLen; i++) {
                if (queries[q][i] != '.' && queries[q][i] != words[w][i]) {
                    ok = false;
                    break;
                }
            }
            if (ok) { out[q] = true; break; }
        }
    }
}`,
          rust: `use std::collections::HashMap;

pub fn match_wildcard_routes_bucketed(words: &[&str], queries: &[&str]) -> Vec<bool> {
    let mut buckets: HashMap<usize, Vec<&str>> = HashMap::new();
    for &w in words {
        buckets.entry(w.len()).or_default().push(w);
    }
    queries
        .iter()
        .map(|q| {
            let Some(list) = buckets.get(&q.len()) else {
                return false;
            };
            let qb = q.as_bytes();
            list.iter().any(|w| {
                w.bytes().enumerate().all(|(i, b)| qb[i] == b'.' || qb[i] == b)
            })
        })
        .collect()
}`,
        },
      },
      {
        id: "optimal-trie-dfs",
        label: {
          bn: "Trie + DFS ওয়াইল্ডকার্ড ব্যাকট্র্যাকিং",
          en: "Trie + DFS Wildcard Backtracking",
        },
        badge: "Optimal",
        intuition: {
          bn: "সব শব্দকে একটি Trie-তে সংরক্ষণ করলে কমন প্রিফিক্সগুলো শেয়ার হয়; নির্দিষ্ট অক্ষরে O(1) ধাপে নিচে নামা যায় এবং শুধু `.` এলেই বিদ্যমান চাইল্ডগুলোতে শাখা ছড়ানো হয়।",
          en: "Storing words in a Trie merges shared prefixes: literal letters step down in O(1), while `.` branches only across existing child nodes.",
        },
        steps: [
          {
            bn: "`TrieNode` তৈরি করুন যেখানে `children` (26-স্লট বা ম্যাপ) ও `isEnd` থাকবে।",
            en: "Define `TrieNode` with `children` (26 slots or map) and `isEnd`.",
          },
          {
            bn: "`words`-এর প্রতিটি শব্দ Trie-তে ইনসার্ট করে শেষ নোডে `isEnd = true` করুন।",
            en: "Insert every word into the Trie and mark the terminal node with `isEnd = true`.",
          },
          {
            bn: "`dfs(node, idx, query)`: `idx === query.length` হলে `node.isEnd`; `.` হলে সব চাইল্ডে শর্ট-সার্কিট DFS; নির্দিষ্ট অক্ষরে সরাসরি ওই চাইল্ডে এগোন।",
            en: "Run `dfs(node, idx, query)`: return `node.isEnd` at end of query, branch over children on `.`, or follow the exact child letter.",
          },
        ],
        timeComplexity: "O(S + Q * L) avg",
        spaceComplexity: "O(S)",
        timeExplain: {
          bn: "S = সব শব্দের মোট অক্ষর। ডট ছাড়া প্রতিটি কোয়েরি O(L); অনেক ডট থাকলে সবচেয়ে খারাপ ক্ষেত্রে বর্তমান ট্রির নোড পর্যন্ত ছড়ায়।",
          en: "S is total characters inserted. Literal queries run in O(L); wildcard-heavy queries explore only matching branches of the Trie.",
        },
        spaceExplain: {
          bn: "কমন প্রিফিক্স শেয়ার হওয়ায় সর্বাধিক O(S) Trie নোড তৈরি হয়।",
          en: "Shared prefixes compress storage to at most O(S) Trie nodes.",
        },
        pros: {
          bn: "বড় ডিকশনারিতে কমন প্রিফিক্স ও ডট-হীন কোয়েরিতে দুর্দান্ত গতি।",
          en: "Blazing fast for large dictionaries with shared prefixes and mixed wildcard queries.",
        },
        cons: {
          bn: "খুব বেশি `....` ওয়াইল্ডকার্ড থাকলে শাখা বেশি ঘুরে দেখতে হয়।",
          en: "Queries made purely of dots still explore matching-depth branches in the Trie.",
        },
        code: {
          js: `function matchWildcardRoutes(words, queries) {
  const root = { children: new Array(26).fill(null), isEnd: false };

  for (const w of words) {
    let cur = root;
    for (let i = 0; i < w.length; i++) {
      const code = w.charCodeAt(i) - 97;
      if (!cur.children[code]) {
        cur.children[code] = { children: new Array(26).fill(null), isEnd: false };
      }
      cur = cur.children[code];
    }
    cur.isEnd = true;
  }

  function dfs(node, idx, query) {
    if (!node) return false;
    if (idx === query.length) return node.isEnd;
    const ch = query[idx];
    if (ch === ".") {
      for (let c = 0; c < 26; c++) {
        if (node.children[c] && dfs(node.children[c], idx + 1, query)) {
          return true;
        }
      }
      return false;
    }
    return dfs(node.children[query.charCodeAt(idx) - 97], idx + 1, query);
  }

  return queries.map((q) => dfs(root, 0, q));
}`,
          csharp: `public class Solution {
    private sealed class TrieNode {
        public TrieNode?[] Children = new TrieNode?[26];
        public bool IsEnd;
    }

    public bool[] MatchWildcardRoutes(string[] words, string[] queries) {
        var root = new TrieNode();
        foreach (var w in words) {
            var cur = root;
            foreach (var ch in w) {
                int idx = ch - 'a';
                cur.Children[idx] ??= new TrieNode();
                cur = cur.Children[idx]!;
            }
            cur.IsEnd = true;
        }

        bool Dfs(TrieNode? node, int i, string q) {
            if (node == null) return false;
            if (i == q.Length) return node.IsEnd;
            if (q[i] == '.') {
                foreach (var child in node.Children) {
                    if (child != null && Dfs(child, i + 1, q)) return true;
                }
                return false;
            }
            return Dfs(node.Children[q[i] - 'a'], i + 1, q);
        }

        var res = new bool[queries.Length];
        for (int qi = 0; qi < queries.Length; qi++) {
            res[qi] = Dfs(root, 0, queries[qi]);
        }
        return res;
    }
}`,
          c: `#include <stdbool.h>
#include <stdlib.h>

typedef struct TrieNode {
    struct TrieNode *children[26];
    bool isEnd;
} TrieNode;

static TrieNode *newNode(void) {
    return (TrieNode *)calloc(1, sizeof(TrieNode));
}

static void insertWord(TrieNode *root, const char *w) {
    TrieNode *cur = root;
    for (int i = 0; w[i]; i++) {
        int idx = w[i] - 'a';
        if (!cur->children[idx]) cur->children[idx] = newNode();
        cur = cur->children[idx];
    }
    cur->isEnd = true;
}

static bool dfsMatch(TrieNode *node, const char *q, int i) {
    if (!node) return false;
    if (q[i] == '\\0') return node->isEnd;
    if (q[i] == '.') {
        for (int c = 0; c < 26; c++) {
            if (node->children[c] && dfsMatch(node->children[c], q, i + 1)) {
                return true;
            }
        }
        return false;
    }
    return dfsMatch(node->children[q[i] - 'a'], q, i + 1);
}`,
          rust: `#[derive(Default)]
struct TrieNode {
    children: [Option<Box<TrieNode>>; 26],
    is_end: bool,
}

impl TrieNode {
    fn insert(&mut self, word: &str) {
        let mut cur = self;
        for b in word.bytes() {
            let idx = (b - b'a') as usize;
            cur = cur.children[idx].get_or_insert_with(|| Box::new(TrieNode::default()));
        }
        cur.is_end = true;
    }

    fn matches(&self, query: &[u8]) -> bool {
        if query.is_empty() {
            return self.is_end;
        }
        if query[0] == b'.' {
            return self.children.iter().flatten().any(|child| child.matches(&query[1..]));
        }
        let idx = (query[0] - b'a') as usize;
        match &self.children[idx] {
            Some(child) => child.matches(&query[1..]),
            None => false,
        }
    }
}

pub fn match_wildcard_routes(words: &[&str], queries: &[&str]) -> Vec<bool> {
    let mut root = TrieNode::default();
    for &w in words {
        root.insert(w);
    }
    queries.iter().map(|q| root.matches(q.as_bytes())).collect()
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "একাধিক কোয়েরি ও শেয়ার্ড প্রিফিক্স থাকলে Trie + DFS ব্যাকট্র্যাকিং সবচেয়ে নির্ভরযোগ্য ও দ্রুত সমাধান।",
        en: "Use Trie + DFS backtracking when serving many wildcard queries over a shared-prefix dictionary.",
      },
      rows: [
        {
          label: "Linear Scan",
          time: "O(Q * W * L)",
          space: "O(Q)",
          bestWhen: { bn: "অল্প শব্দ বা একবারের কোয়েরি", en: "Tiny dictionaries or one-off lookup" },
          verdict: { bn: "বেসলাইন", en: "Baseline only" },
        },
        {
          label: "Length Buckets",
          time: "O(W + Q * B * L)",
          space: "O(W * L)",
          bestWhen: { bn: "শব্দের দৈর্ঘ্য খুব বৈচিত্র্যময় হলে", en: "Diverse word lengths" },
          verdict: { bn: "মাঝারি উন্নতি", en: "Moderate gain" },
        },
        {
          label: "Trie + DFS",
          time: "O(S + Q * L) avg",
          space: "O(S)",
          bestWhen: { bn: "বড় ডিকশনারি ও অনেক কোয়েরি", en: "Large dictionary & many queries" },
          verdict: { bn: "সেরা পছন্দ", en: "Recommended" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "`idx === query.length` হলে সরাসরি `true` রিটার্ন করবেন না — প্রিফিক্স আর পুরো শব্দ আলাদা, তাই `node.isEnd` চেক করা আবশ্যক।",
        en: "Never return `true` merely upon exhausting the query — return `node.isEnd` so prefixes do not false-match.",
      },
      {
        bn: "`.` পেলে শুধু প্রথম নন-`null` চাইল্ডে রিটার্ন করে দিলে ভুল হবে; সেটি `false` দিলে পরের চাইল্ডগুলোও চেক করতে হবে।",
        en: "On `.`, do not return the first child's result directly; keep searching remaining children until one returns `true`.",
      },
      {
        bn: "ফাঁকা স্ট্রিং `\"\"` ও ডট `\"...\"` এজ কেস দুটো আলাদাভাবে টেস্ট করুন।",
        en: "Verify both empty string `\"\"` and all-wildcard queries like `\"...\"`.",
      },
    ],
    entryFn: "matchWildcardRoutes",
    starterCode: {
      js: `function matchWildcardRoutes(words, queries) {
  // Build a Trie for words and return boolean[] for queries ('.' matches any single letter)
  return queries.map(() => false);
}`,
      csharp: `public class Solution {
    public bool[] MatchWildcardRoutes(string[] words, string[] queries) {
        // Build a Trie and match each query where '.' matches any lowercase letter
        return new bool[queries.Length];
    }
}`,
      c: `#include <stdbool.h>

void matchWildcardRoutes(const char **words, int wCount, const char **queries, int qCount, bool *out) {
    // Build a Trie and populate out[0..qCount-1]
    for (int i = 0; i < qCount; i++) out[i] = false;
}`,
      rust: `pub fn match_wildcard_routes(words: &[&str], queries: &[&str]) -> Vec<bool> {
    // Build a Trie and return match results for each query
    vec![false; queries.len()]
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: 'words=["bad","dad","mad"], queries=["pad","bad",".ad","b.."]',
        argsJson: '[["bad","dad","mad"],["pad","bad",".ad","b.."]]',
        expectedJson: "[false,true,true,true]",
        explanation: { bn: "সঠিক অক্ষর ও ওয়াইল্ডকার্ডের মিশ্র কোয়েরি।", en: "Mixed literal and wildcard queries." },
      },
      {
        id: "t2",
        inputDisplay: 'words=["api","app","log"], queries=["a.","ap.","...","logs"]',
        argsJson: '[["api","app","log"],["a.","ap.","...","logs"]]',
        expectedJson: "[false,true,true,false]",
        explanation: { bn: "প্রিফিক্স বনাম পূর্ণ দৈর্ঘ্যের ম্যাচ যাচাই।", en: "Checks exact-length matching vs prefixes." },
      },
      {
        id: "t3",
        inputDisplay: 'words=[], queries=["a","."]',
        argsJson: '[[],["a","."]]',
        expectedJson: "[false,false]",
        explanation: { bn: "খালি ডিকশনারি।", en: "Empty dictionary always returns false." },
      },
      {
        id: "t4",
        inputDisplay: 'words=["a","ab","abc","xyz"], queries=["",".","..","a.c","x.z","...."]',
        argsJson: '[["a","ab","abc","xyz"],["",".","..","a.c","x.z","...."]]',
        expectedJson: "[false,true,true,true,true,false]",
        explanation: { bn: "খালি কোয়েরি ও বিভিন্ন দৈর্ঘ্যের ডট প্যাটার্ন।", en: "Empty query and multiple wildcard lengths." },
      },
      {
        id: "t5",
        inputDisplay: 'words=["cat","car","cart","dog"], queries=["c.t","ca..",".o.","d..t"]',
        argsJson: '[["cat","car","cart","dog"],["c.t","ca..",".o.","d..t"]]',
        expectedJson: "[true,true,true,false]",
        explanation: { bn: "শেয়ার্ড প্রিফিক্স ও নেগেটিভ ডট ম্যাচ।", en: "Shared prefixes and non-matching wildcard." },
      },
    ],
    relatedLessonSlug: "csharp-collections-namespaces",
  },
  {
    slug: "top3-autocomplete-picks",
    number: 34,
    patternId: "tries",
    difficulty: "Medium",
    rating: 1500,
    title: {
      bn: "শীর্ষ ৩ অটোকমপ্লিট সাজেশন",
      en: "Top-3 Autocomplete Picks",
    },
    summary: {
      bn: "একটি শব্দের তালিকা ও প্রিফিক্স দেওয়া হলে ওই প্রিফিক্স দিয়ে শুরু হওয়া সর্বোচ্চ ৩টি ইউনিক শব্দ লেক্সিকোগ্রাফিক্যাল (অভিধানগত) ক্রমে রিটার্ন করুন।",
      en: "Given a list of lowercase words and a prefix, return up to 3 lexicographically smallest unique words starting with that prefix.",
    },
    statement: [
      {
        bn: "একটি সার্চ বক্সের অটোকমপ্লিট ইঞ্জিনের জন্য `words` (ছোট হাতের ASCII শব্দের তালিকা, যেখানে ডুপ্লিকেট থাকতে পারে) এবং একটি `prefix` স্ট্রিং দেওয়া আছে।",
        en: "For a search autocomplete feature, you are given an array `words` of lowercase ASCII strings (which may contain duplicates) and a `prefix` string.",
      },
      {
        bn: "`prefix` দিয়ে শুরু হওয়া **ইউনিক** শব্দগুলোর মধ্যে লেক্সিকোগ্রাফিক্যালি (অভিধানের বর্ণানুক্রমে) সবচেয়ে ছোট সর্বোচ্চ **৩টি** শব্দ রিটার্ন করুন। কোনো শব্দ না মিললে `[]` রিটার্ন করুন।",
        en: "Return up to **3 lexicographically smallest unique** words from `words` that start with `prefix`. Return `[]` if none match.",
      },
    ],
    examples: [
      {
        input: 'words = ["mobile","mouse","moneypot","monitor","mousepad"], prefix = "mo"',
        output: '["mobile","moneypot","monitor"]',
        explanation: {
          bn: "সবকটি শব্দই `mo` দিয়ে শুরু; বর্ণানুক্রমে প্রথম ৩টি হলো `mobile`, `moneypot`, `monitor`।",
          en: "All five start with `mo`; the first 3 lexicographically are `mobile`, `moneypot`, and `monitor`.",
        },
      },
      {
        input: 'words = ["app","app","apple","apricot","app"], prefix = "ap"',
        output: '["app","apple","apricot"]',
        explanation: {
          bn: "ডুপ্লিকেট `app` বাদ দিয়ে ইউনিক ৩টি সাজেশন রিটার্ন করা হয়েছে।",
          en: "Duplicates of `app` are removed so 3 unique suggestions are returned.",
        },
      },
    ],
    constraints: [
      "0 <= words.length <= 10^4",
      "0 <= words[i].length, prefix.length <= 40",
      "All strings contain only lowercase ASCII letters 'a'..'z'",
      "Return at most 3 unique words in ascending ASCII lexicographical order",
    ],
    hints: [
      {
        bn: "Trie-তে প্রতিটি নোডের চাইল্ড অ্যারে `0..25` (`'a'..'z'`) ক্রমে ঘুরলে আলাদা করে সর্ট না করেই শব্দগুলো বর্ণানুক্রমে পাওয়া যায়।",
        en: "Iterating Trie children from index `0..25` (`'a'..'z'`) naturally yields words in exact ASCII lexicographical order without sorting.",
      },
      {
        bn: "৩টি শব্দ সংগ্রহ হয়ে গেলেই DFS থামিয়ে দিন (early exit) — পুরো সাবট্রি ঘোরার দরকার নেই।",
        en: "Stop DFS immediately once 3 words are collected instead of traversing the entire subtree.",
      },
      {
        bn: "Trie-তে একই শব্দ বারবার ইনসার্ট করলেও `node.isEnd = true` একবারই সেট হয়, ফলে ডুপ্লিকেট স্বয়ংক্রিয়ভাবে দূর হয়।",
        en: "Inserting duplicate words into a Trie simply sets `isEnd = true` on the same node, deduplicating automatically.",
      },
    ],
    breakdown: [
      {
        bn: "ডুপ্লিকেট ও কেস-সেন্সিটিভ ASCII বর্ণানুক্রম (`'a' < 'b' < ... < 'z'`) শর্ত দুটি খেয়াল রাখুন।",
        en: "Remember both requirements: deduplicate identical words and order strictly by ASCII lexicographical comparison.",
      },
      {
        bn: "বিকল্প পদ্ধতিগুলো তুলনা করুন: `Set` + sort, সর্ট করে binary search, এবং Trie + early-exit DFS।",
        en: "Compare `Set` + sort, sorted binary search (`lowerBound`), and Trie with early-exit DFS.",
      },
      {
        bn: "Trie পদ্ধতিতে প্রথমে `prefix`-এর শেষ নোডে যান; কোনো অক্ষর না পেলে `[]` রিটার্ন করুন।",
        en: "In the Trie approach, walk down `prefix`; if any character edge is missing, return `[]` immediately.",
      },
      {
        bn: "ওই নোড থেকে `'a'..'z'` ক্রমে DFS চালান এবং `res.length === 3` হলেই থামুন।",
        en: "Run DFS in `'a'..'z'` order from the prefix node and stop as soon as `res.length === 3`.",
      },
    ],
    approaches: [
      {
        id: "brute-filter-sort",
        label: {
          bn: "ফিল্টার + Set + ASCII সর্ট",
          en: "Filter, Deduplicate, and Sort",
        },
        badge: "Brute Force",
        intuition: {
          bn: "`prefix` দিয়ে শুরু হওয়া সব শব্দ `Set`-এ রেখে ডুপ্লিকেট বাদ দিই, তারপর ASCII ক্রমে সর্ট করে প্রথম ৩টি নিই।",
          en: "Filter words starting with `prefix`, deduplicate with a `Set`, sort using ASCII order, and take the first 3.",
        },
        steps: [
          {
            bn: "`words` ঘুরে `w.startsWith(prefix)` হলে একটি `Set`-এ রাখুন।",
            en: "Collect matching words into a `Set` to ensure uniqueness.",
          },
          {
            bn: "`Set`-কে অ্যারেতে বদলে `a < b ? -1 : a > b ? 1 : 0` কম্প্যারেটর দিয়ে সর্ট করুন।",
            en: "Sort the unique array with strict ASCII comparison (`a < b ? -1 : a > b ? 1 : 0`).",
          },
          {
            bn: "`slice(0, 3)` রিটার্ন করুন।",
            en: "Return the first 3 entries via `slice(0, 3)`.",
          },
        ],
        timeComplexity: "O(W * P + M * L log M)",
        spaceComplexity: "O(M * L)",
        timeExplain: {
          bn: "M হলো প্রিফিক্স ম্যাচ করা ইউনিক শব্দের সংখ্যা; সব ম্যাচ করলে পুরো তালিকা সর্ট করতে হয়।",
          en: "M is the count of matching unique words; all matches must be sorted even though only 3 are returned.",
        },
        spaceExplain: {
          bn: "ম্যাচ করা সব ইউনিক শব্দ `Set` ও অ্যারেতে রাখতে O(M * L) স্পেস লাগে।",
          en: "Stores every matching unique word before slicing to 3.",
        },
        pros: {
          bn: "অত্যন্ত সংক্ষিপ্ত ও সহজে বোঝা যায়।",
          en: "Very concise and easy to verify.",
        },
        cons: {
          bn: "শুধু ৩টি উত্তরের জন্য সব M টি ম্যাচিং শব্দ সর্ট করতে হয়।",
          en: "Wastes work sorting all matches when only the top 3 are needed.",
        },
        code: {
          js: `function top3Autocomplete(words, prefix) {
  const unique = new Set();
  for (const w of words) {
    if (w.startsWith(prefix)) unique.add(w);
  }
  return Array.from(unique)
    .sort((a, b) => (a < b ? -1 : a > b ? 1 : 0))
    .slice(0, 3);
}`,
          csharp: `public class Solution {
    public string[] Top3Autocomplete(string[] words, string prefix) {
        var unique = new HashSet<string>(StringComparer.Ordinal);
        foreach (var w in words) {
            if (w.StartsWith(prefix, StringComparison.Ordinal)) {
                unique.Add(w);
            }
        }
        return unique
            .OrderBy(w => w, StringComparer.Ordinal)
            .Take(3)
            .ToArray();
    }
}`,
          c: `#include <stdlib.h>
#include <string.h>

static int cmpStr(const void *a, const void *b) {
    const char *sa = *(const char *const *)a;
    const char *sb = *(const char *const *)b;
    return strcmp(sa, sb);
}

int top3AutocompleteBrute(const char **words, int n, const char *prefix, const char *out[3]) {
    size_t pLen = strlen(prefix);
    const char *matches[10005];
    int m = 0;
    for (int i = 0; i < n; i++) {
        if (strncmp(words[i], prefix, pLen) == 0) matches[m++] = words[i];
    }
    qsort(matches, (size_t)m, sizeof(const char *), cmpStr);
    int k = 0;
    for (int i = 0; i < m && k < 3; i++) {
        if (k == 0 || strcmp(matches[i], out[k - 1]) != 0) {
            out[k++] = matches[i];
        }
    }
    return k;
}`,
          rust: `use std::collections::BTreeSet;

pub fn top3_autocomplete_brute(words: &[&str], prefix: &str) -> Vec<String> {
    let mut set = BTreeSet::new();
    for &w in words {
        if w.starts_with(prefix) {
            set.insert(w);
        }
    }
    set.into_iter().take(3).map(|s| s.to_string()).collect()
}`,
        },
      },
      {
        id: "better-sort-bsearch",
        label: {
          bn: "সর্ট + বাইনারি সার্চ (lowerBound)",
          en: "Sort + Binary Search (lowerBound)",
        },
        badge: "Better",
        intuition: {
          bn: "শব্দগুলোকে একবার বর্ণানুক্রমে সর্ট করে রাখলে `prefix` বা তার পরের প্রথম শব্দটি বাইনারি সার্চে খুঁজে বের করা যায়, তারপর পরপর ৩টি ইউনিক ম্যাচ নিই।",
          en: "Sort the words once lexicographically, binary search for the first word `>= prefix`, and collect up to 3 consecutive unique matches.",
        },
        steps: [
          {
            bn: "ইনপুটের কপি নিয়ে ASCII ক্রমে সর্ট করুন।",
            en: "Copy and sort `words` in ascending ASCII order.",
          },
          {
            bn: "বাইনারি সার্চে প্রথম ইনডেক্স `lo` খুঁজুন যেখানে `sorted[lo] >= prefix`।",
            en: "Binary search for the lower bound index `lo` where `sorted[lo] >= prefix`.",
          },
          {
            bn: "`lo` থেকে সামনে এগিয়ে ডুপ্লিকেট বাদ দিয়ে সর্বোচ্চ ৩টি `startsWith(prefix)` শব্দ সংগ্রহ করুন।",
            en: "Scan forward from `lo`, skipping duplicates, until 3 matching words are collected or a word stops starting with `prefix`.",
          },
        ],
        timeComplexity: "O(W * L log W)",
        spaceComplexity: "O(W)",
        timeExplain: {
          bn: "একবার সর্ট করার পর প্রিফিক্স খোঁজা মাত্র O(L log W); বারবার কোয়েরি হলে সর্ট খরচ শেয়ার করা যায়।",
          en: "Sorting dominates one-off calls, while each subsequent prefix lookup takes only O(L log W).",
        },
        spaceExplain: {
          bn: "সর্টেড কপি রাখতে O(W) রেফারেন্স স্পেস লাগে।",
          en: "Stores a sorted array of references to the input words.",
        },
        pros: {
          bn: "Trie নোড তৈরির মেমরি ওভারহেড নেই এবং বারবার কোয়েরিতে দারুণ ক্যাশ-ফ্রেন্ডলি।",
          en: "Zero Trie pointer overhead and very cache-friendly for repeated queries.",
        },
        cons: {
          bn: "নতুন শব্দ ঘন ঘন যোগ হলে বারবার সর্ট করা ব্যয়বহুল।",
          en: "Expensive to maintain when words are inserted dynamically.",
        },
        code: {
          js: `function top3Autocomplete(words, prefix) {
  const sorted = words.slice().sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  let lo = 0, hi = sorted.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (sorted[mid] < prefix) lo = mid + 1;
    else hi = mid;
  }
  const res = [];
  for (let i = lo; i < sorted.length && res.length < 3; i++) {
    if (!sorted[i].startsWith(prefix)) break;
    if (res.length === 0 || sorted[i] !== res[res.length - 1]) {
      res.push(sorted[i]);
    }
  }
  return res;
}`,
          csharp: `public class Solution {
    public string[] Top3Autocomplete(string[] words, string prefix) {
        var sorted = (string[])words.Clone();
        Array.Sort(sorted, StringComparer.Ordinal);
        int lo = 0, hi = sorted.Length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (string.CompareOrdinal(sorted[mid], prefix) < 0) lo = mid + 1;
            else hi = mid;
        }
        var res = new List<string>(3);
        for (int i = lo; i < sorted.Length && res.Count < 3; i++) {
            if (!sorted[i].StartsWith(prefix, StringComparison.Ordinal)) break;
            if (res.Count == 0 || sorted[i] != res[^1]) res.Add(sorted[i]);
        }
        return res.ToArray();
    }
}`,
          c: `int top3AutocompleteBSearch(const char **sorted, int n, const char *prefix, const char *out[3]) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (strcmp(sorted[mid], prefix) < 0) lo = mid + 1;
        else hi = mid;
    }
    size_t pLen = strlen(prefix);
    int k = 0;
    for (int i = lo; i < n && k < 3; i++) {
        if (strncmp(sorted[i], prefix, pLen) != 0) break;
        if (k == 0 || strcmp(sorted[i], out[k - 1]) != 0) out[k++] = sorted[i];
    }
    return k;
}`,
          rust: `pub fn top3_autocomplete_bsearch(words: &[&str], prefix: &str) -> Vec<String> {
    let mut sorted = words.to_vec();
    sorted.sort_unstable();
    let start = sorted.partition_point(|&w| w < prefix);
    let mut res = Vec::with_capacity(3);
    for &w in &sorted[start..] {
        if res.len() == 3 || !w.starts_with(prefix) {
            break;
        }
        if res.last().map(String::as_str) != Some(w) {
            res.push(w.to_string());
        }
    }
    res
}`,
        },
      },
      {
        id: "optimal-trie-early-dfs",
        label: {
          bn: "Trie + বর্ণানুক্রমিক Early-Exit DFS",
          en: "Trie + Lexicographical Early-Exit DFS",
        },
        badge: "Optimal",
        intuition: {
          bn: "২৬-স্লট Trie-তে `'a'` থেকে `'z'` ক্রমে DFS চালালে কোনো সর্টিং ছাড়াই ঠিক প্রথম ৩টি ইউনিক শব্দ বের করে সাথে সাথে থামা যায়।",
          en: "A 26-slot Trie stores words in exact alphabetical branching order; walking `prefix` and running DFS from `'a'` to `'z'` yields the first 3 unique matches directly.",
        },
        steps: [
          {
            bn: "সব শব্দকে ২৬-চাইল্ডের `TrieNode`-এ ইনসার্ট করুন (`isEnd` ডুপ্লিকেট দূর করে)।",
            en: "Insert every word into a 26-branch Trie (`isEnd` naturally deduplicates repeated words).",
          },
          {
            bn: "`prefix` অনুসরণ করে প্রিফিক্স নোডে পৌঁছান; কোনো এজ না থাকলে `[]` রিটার্ন করুন।",
            en: "Follow the edges of `prefix`; return `[]` if any edge is missing.",
          },
          {
            bn: "প্রিফিক্স নোড থেকে `c = 0..25` ক্রমে DFS চালিয়ে `path` ক্যারেক্টার অ্যারে দিয়ে শব্দ তৈরি করুন এবং `res.length === 3` হলেই ফিরে আসুন।",
            en: "DFS children `0..25` with a mutable `path` buffer, pushing completed words and halting immediately once `res.length === 3`.",
          },
        ],
        timeComplexity: "O(S + P + K)",
        spaceComplexity: "O(S)",
        timeExplain: {
          bn: "S = ইনসার্ট করা মোট অক্ষর, P = প্রিফিক্সের দৈর্ঘ্য, K = প্রথম ৩টি সাজেশন সংগ্রহ করতে ভিজিট করা সীমিত নোড।",
          en: "S builds the Trie, P locates the prefix node, and K is bounded work along the leftmost 3 matching branches.",
        },
        spaceExplain: {
          bn: "কমন প্রিফিক্স শেয়ার করে সর্বোচ্চ O(S) Trie নোড।",
          en: "At most O(S) Trie nodes with shared prefixes compressed.",
        },
        pros: {
          bn: "ডায়নামিক ইনসার্ট ও অটোকমপ্লিট সাজেশনে সবচেয়ে স্বাভাবিক ও দ্রুত আর্কিটেকচার।",
          en: "Ideal architecture for dynamic dictionaries and real-time autocomplete.",
        },
        cons: {
          bn: "ছোট স্ট্যাটিক তালিকার জন্য ২৬-স্লট নোড কিছুটা বেশি মেমরি নেয়।",
          en: "26-slot pointer arrays use more memory than a flat sorted array for tiny static lists.",
        },
        code: {
          js: `function top3Autocomplete(words, prefix) {
  const root = { children: new Array(26).fill(null), isEnd: false };

  for (const w of words) {
    let cur = root;
    for (let i = 0; i < w.length; i++) {
      const idx = w.charCodeAt(i) - 97;
      if (!cur.children[idx]) {
        cur.children[idx] = { children: new Array(26).fill(null), isEnd: false };
      }
      cur = cur.children[idx];
    }
    cur.isEnd = true;
  }

  let cur = root;
  for (let i = 0; i < prefix.length; i++) {
    const idx = prefix.charCodeAt(i) - 97;
    if (!cur.children[idx]) return [];
    cur = cur.children[idx];
  }

  const res = [];
  const path = prefix.split("");

  function dfs(node) {
    if (res.length === 3) return;
    if (node.isEnd) res.push(path.join(""));
    for (let c = 0; c < 26 && res.length < 3; c++) {
      if (node.children[c]) {
        path.push(String.fromCharCode(97 + c));
        dfs(node.children[c]);
        path.pop();
      }
    }
  }

  dfs(cur);
  return res;
}`,
          csharp: `public class Solution {
    private sealed class TrieNode {
        public TrieNode?[] Children = new TrieNode?[26];
        public bool IsEnd;
    }

    public string[] Top3Autocomplete(string[] words, string prefix) {
        var root = new TrieNode();
        foreach (var w in words) {
            var cur = root;
            foreach (var ch in w) {
                int idx = ch - 'a';
                cur.Children[idx] ??= new TrieNode();
                cur = cur.Children[idx]!;
            }
            cur.IsEnd = true;
        }

        var node = root;
        foreach (var ch in prefix) {
            node = node.Children[ch - 'a'];
            if (node == null) return Array.Empty<string>();
        }

        var res = new List<string>(3);
        var path = new System.Text.StringBuilder(prefix);

        void Dfs(TrieNode cur) {
            if (res.Count == 3) return;
            if (cur.IsEnd) res.Add(path.ToString());
            for (int c = 0; c < 26 && res.Count < 3; c++) {
                if (cur.Children[c] != null) {
                    path.Append((char)('a' + c));
                    Dfs(cur.Children[c]!);
                    path.Length--;
                }
            }
        }

        Dfs(node);
        return res.ToArray();
    }
}`,
          c: `#include <stdbool.h>
#include <stdlib.h>
#include <string.h>

typedef struct TrieNode {
    struct TrieNode *children[26];
    bool isEnd;
} TrieNode;

static void dfsTop3(TrieNode *node, char *buf, int len, char out[3][64], int *count) {
    if (*count == 3) return;
    if (node->isEnd) {
        buf[len] = '\\0';
        strcpy(out[(*count)++], buf);
    }
    for (int c = 0; c < 26 && *count < 3; c++) {
        if (node->children[c]) {
            buf[len] = (char)('a' + c);
            dfsTop3(node->children[c], buf, len + 1, out, count);
        }
    }
}`,
          rust: `#[derive(Default)]
struct TrieNode {
    children: [Option<Box<TrieNode>>; 26],
    is_end: bool,
}

impl TrieNode {
    fn insert(&mut self, word: &str) {
        let mut cur = self;
        for b in word.bytes() {
            let idx = (b - b'a') as usize;
            cur = cur.children[idx].get_or_insert_with(|| Box::new(TrieNode::default()));
        }
        cur.is_end = true;
    }

    fn collect_top3(&self, path: &mut String, out: &mut Vec<String>) {
        if out.len() == 3 {
            return;
        }
        if self.is_end {
            out.push(path.clone());
        }
        for c in 0..26 {
            if out.len() == 3 {
                break;
            }
            if let Some(child) = &self.children[c] {
                path.push((b'a' + c as u8) as char);
                child.collect_top3(path, out);
                path.pop();
            }
        }
    }
}

pub fn top3_autocomplete(words: &[&str], prefix: &str) -> Vec<String> {
    let mut root = TrieNode::default();
    for &w in words {
        root.insert(w);
    }
    let mut cur = &root;
    for b in prefix.bytes() {
        match &cur.children[(b - b'a') as usize] {
            Some(next) => cur = next,
            None => return Vec::new(),
        }
    }
    let mut path = prefix.to_string();
    let mut out = Vec::with_capacity(3);
    cur.collect_top3(&mut path, &mut out);
    out
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "রিয়েল-টাইম অটোকমপ্লিটে Trie + Early-Exit DFS সেরা। স্ট্যাটিক একবার-সর্টেড অ্যারে হলে Sort + Binary Search খুব ক্যাশ-ফ্রেন্ডলি বিকল্প।",
        en: "Trie + early-exit DFS shines for live autocomplete; Sort + Binary Search is a strong low-memory choice for static lists.",
      },
      rows: [
        {
          label: "Filter + Sort",
          time: "O(W * P + M * L log M)",
          space: "O(M * L)",
          bestWhen: { bn: "ছোট ইনপুট ও দ্রুত প্রোটোটাইপ", en: "Small inputs & quick prototypes" },
          verdict: { bn: "বেসলাইন", en: "Baseline" },
        },
        {
          label: "Sort + BSearch",
          time: "O(W * L log W)",
          space: "O(W)",
          bestWhen: { bn: "স্ট্যাটিক শব্দতালিকা", en: "Static word lists" },
          verdict: { bn: "ক্যাশ-ফ্রেন্ডলি", en: "Great alternative" },
        },
        {
          label: "Trie + DFS",
          time: "O(S + P + K)",
          space: "O(S)",
          bestWhen: { bn: "রিয়েল-টাইম অটোকমপ্লিট", en: "Real-time autocomplete" },
          verdict: { bn: "সেরা পছন্দ", en: "Recommended" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "ডুপ্লিকেট শব্দ থাকলে একই শব্দ একাধিকবার ফলাফলে চলে আসতে পারে — ইউনিকনেস অবশ্যই নিশ্চিত করুন।",
        en: "Duplicate inputs must not appear twice in the top-3 output.",
      },
      {
        bn: "JS-এ `localeCompare()` ব্যবহার করলে কখনো কখনো ASCII বর্ণানুক্রমের চেয়ে আলাদা ফল দেয়; সরাসরি `<` / `>` ব্যবহার করুন।",
        en: "Avoid `localeCompare()` when strict ASCII lexicographical ordering is required; compare with `<` / `>`.",
      },
      {
        bn: "প্রিফিক্স নোডটি নিজেই যদি একটি পূর্ণ শব্দ হয় (`node.isEnd === true`), তবে DFS-এ চাইল্ডে নামার আগেই তাকে ফলাফলে যোগ করতে হবে।",
        en: "If `prefix` itself is a complete word (`node.isEnd === true`), include it before recursing into its children.",
      },
    ],
    entryFn: "top3Autocomplete",
    starterCode: {
      js: `function top3Autocomplete(words, prefix) {
  // Return up to 3 lexicographically smallest unique words starting with prefix
  return [];
}`,
      csharp: `public class Solution {
    public string[] Top3Autocomplete(string[] words, string prefix) {
        // Return up to 3 lexicographically smallest unique matches
        return Array.Empty<string>();
    }
}`,
      c: `int top3Autocomplete(const char **words, int n, const char *prefix, char out[3][64]) {
    // Write up to 3 lexicographically smallest unique matches into out
    return 0;
}`,
      rust: `pub fn top3_autocomplete(words: &[&str], prefix: &str) -> Vec<String> {
    // Return up to 3 lexicographically smallest unique matches
    Vec::new()
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: 'words=["mobile","mouse","moneypot","monitor","mousepad"], prefix="mo"',
        argsJson: '[["mobile","mouse","moneypot","monitor","mousepad"],"mo"]',
        expectedJson: '["mobile","moneypot","monitor"]',
        explanation: { bn: "৫টি ম্যাচের মধ্যে প্রথম ৩টি।", en: "Top 3 out of 5 matching words." },
      },
      {
        id: "t2",
        inputDisplay: 'words=["app","app","apple","apricot","app"], prefix="ap"',
        argsJson: '[["app","app","apple","apricot","app"],"ap"]',
        expectedJson: '["app","apple","apricot"]',
        explanation: { bn: "ডুপ্লিকেট `app` বাদ দিয়ে ইউনিক ৩টি।", en: "Deduplicates repeated `app` entries." },
      },
      {
        id: "t3",
        inputDisplay: 'words=["cat","car","dog"], prefix="z"',
        argsJson: '[["cat","car","dog"],"z"]',
        expectedJson: "[]",
        explanation: { bn: "কোনো শব্দ না মিললে `[]`।", en: "No matching prefix returns empty array." },
      },
      {
        id: "t4",
        inputDisplay: 'words=["delta","alpha","charlie","bravo","alpha"], prefix=""',
        argsJson: '[["delta","alpha","charlie","bravo","alpha"],""]',
        expectedJson: '["alpha","bravo","charlie"]',
        explanation: { bn: "ফাঁকা প্রিফিক্সে সবচেয়ে ছোট ৩টি ইউনিক শব্দ।", en: "Empty prefix returns the 3 smallest unique words." },
      },
      {
        id: "t5",
        inputDisplay: 'words=["code","coder","coding"], prefix="code"',
        argsJson: '[["code","coder","coding"],"code"]',
        expectedJson: '["code","coder"]',
        explanation: { bn: "প্রিফিক্স নিজেই পূর্ণ শব্দ এবং ৩টির কম ম্যাচ।", en: "Exact prefix match included; fewer than 3 results." },
      },
    ],
    relatedLessonSlug: "csharp-collections-namespaces",
  },
  {
    slug: "stream-kth-largest",
    number: 35,
    patternId: "heap-pq",
    difficulty: "Easy",
    rating: 1050,
    title: {
      bn: "স্ট্রিমে k-তম সর্বোচ্চ মান",
      en: "Stream K-th Largest",
    },
    summary: {
      bn: "আকার `k` এর একটি মিন-হিপ বজায় রেখে প্রতিটি নতুন সংখ্যা যোগ করার পর স্ট্রিমের k-তম সর্বোচ্চ মান রিটার্ন করুন।",
      en: "Maintain a min-heap of size `k` over an incoming stream of integers and return the k-th largest value after each insertion.",
    },
    statement: [
      {
        bn: "একটি রিয়েল-টাইম লিডারবোর্ডে তিনটি ইনপুট দেওয়া আছে: পূর্ণসংখ্যা `k`, শুরুর স্কোর তালিকা `initial`, এবং নতুন আগত স্কোরের তালিকা `adds`।",
        en: "You are given an integer `k`, an initial score array `initial`, and a stream of incoming scores `adds`.",
      },
      {
        bn: "`adds`-এর প্রতিটি সংখ্যা একে একে সিস্টেমে যোগ করুন এবং প্রতিবার যোগ করার পর এখন পর্যন্ত দেখা সব সংখ্যার মধ্যে (ডুপ্লিকেটসহ) **k-তম সর্বোচ্চ** মানটি আউটপুট অ্যারেতে রাখুন।",
        en: "Insert each value from `adds` sequentially into the stream and record the **k-th largest** element overall (counting duplicates) after each insertion.",
      },
    ],
    examples: [
      {
        input: "k = 3, initial = [4,5,8,2], adds = [3,5,10,9,4]",
        output: "[4,5,5,8,8]",
        explanation: {
          bn: "`3` যোগ করলে শীর্ষ ৩ হলো `[8,5,4]` -> `4`; `5` যোগে `[8,5,5]` -> `5`; `10` যোগে `[10,8,5]` -> `5`; `9` যোগে `[10,9,8]` -> `8`; `4` যোগে `[10,9,8]` -> `8`।",
          en: "Top 3 after each add: `[8,5,4]->4`, `[8,5,5]->5`, `[10,8,5]->5`, `[10,9,8]->8`, `[10,9,8]->8`.",
        },
      },
      {
        input: "k = 1, initial = [], adds = [-3,-1,-2,5]",
        output: "[-3,-1,-1,5]",
        explanation: {
          bn: "`k = 1` মানে সবসময় এ পর্যন্ত আসা সর্বোচ্চ মানটি রিটার্ন করতে হবে।",
          en: "With `k = 1`, each output is simply the running maximum.",
        },
      },
    ],
    constraints: [
      "1 <= k <= 10^4",
      "0 <= initial.length <= 10^4",
      "0 <= adds.length <= 10^4",
      "initial.length >= k - 1 (so at least k items exist after every add)",
      "-10^6 <= initial[i], adds[j] <= 10^6",
    ],
    hints: [
      {
        bn: "k-তম সর্বোচ্চ মান জানতে আমাদের ম্যাক্স-হিপ নয়, বরং আকার `k`-এর একটি **মিন-হিপ** দরকার!",
        en: "Tracking the k-th largest element calls for a **min-heap** of size `k`, not a max-heap.",
      },
      {
        bn: "হিপের ভেতরে সবচেয়ে বড় `k` টি সংখ্যা থাকলে তার রুট (সবচেয়ে ছোট মানটি) ঠিক k-তম সর্বোচ্চ মান!",
        en: "When the heap stores only the top `k` values seen so far, its minimum root is exactly the k-th largest.",
      },
      {
        bn: "নতুন মান `x` যদি হিপের সাইজ `k`-এর চেয়ে ছোট থাকে তবে সরাসরি পুশ করুন; নতুবা `x > heap[0]` হলেই রুট বদলে `siftDown` করুন।",
        en: "If heap size < `k`, push `x`; otherwise only replace the root and sift down when `x > heap[0]`.",
      },
    ],
    breakdown: [
      {
        bn: "কেন ছোট মানগুলোকে বাদ দেওয়া যায়? নতুন কোনো সংখ্যা শীর্ষ `k`-এর বাইরে চলে গেলে সেটি আর কখনো শীর্ষ `k`-তে ফিরতে পারবে না।",
        en: "Recognize that once an element falls out of the top `k`, it can never re-enter the top `k` as numbers are only added.",
      },
      {
        bn: "তিনটি ধাপে ভাবুন: প্রতিবার সর্ট করা, সর্টেড অ্যারেতে ইনসার্ট করা, আর সাইজ-`k` মিন-হিপ রাখা।",
        en: "Compare re-sorting every add, sorted insertion, and a bounded min-heap of size `k`.",
      },
      {
        bn: "JS-এ বিল্ট-ইন হিপ নেই, তাই পরিষ্কার `push`, `pop`, `siftUp`, `siftDown` হেল্পার লিখুন।",
        en: "In JS and C, write compact `siftUp` / `siftDown` helpers; C# has `PriorityQueue` and Rust has `BinaryHeap<Reverse<i32>>`.",
      },
      {
        bn: "`initial`-এর সব মান প্রসেস করার পর `adds`-এর প্রতিটি মান যোগ করে `heap[0]` ফলাফলে পুশ করুন।",
        en: "Seed the min-heap with `initial`, then process each value in `adds` and append the heap root.",
      },
    ],
    approaches: [
      {
        id: "brute-resort",
        label: {
          bn: "প্রতিবার যোগ করে সম্পূর্ণ সর্ট",
          en: "Append and Re-Sort Every Time",
        },
        badge: "Brute Force",
        intuition: {
          bn: "সব সংখ্যা একটি অ্যারেতে রাখি এবং প্রতিবার নতুন সংখ্যা এলে পুরো অ্যারে বড় থেকে ছোট সর্ট করে `arr[k - 1]` পড়ি।",
          en: "Keep every seen value in one list, append each new arrival, re-sort descending, and read index `k - 1`.",
        },
        steps: [
          {
            bn: "`arr = initial.slice()` নিন।",
            en: "Copy `initial` into a working list `arr`.",
          },
          {
            bn: "`adds`-এর প্রতিটি মান `x` পুশ করে `(a, b) => b - a` ক্রমে সর্ট করুন।",
            en: "For each `x` in `adds`, push `x` and sort descending.",
          },
          {
            bn: "`arr[k - 1]` আউটপুটে যোগ করুন।",
            en: "Record `arr[k - 1]` as the k-th largest value.",
          },
        ],
        timeComplexity: "O(A * (N + A) log(N + A))",
        spaceComplexity: "O(N + A)",
        timeExplain: {
          bn: "প্রতিটি `add`-এ বাড়ন্ত অ্যারেটি পুরোপুরি সর্ট করতে হচ্ছে।",
          en: "Every single insertion triggers a full sort of the growing stream.",
        },
        spaceExplain: {
          bn: "এ পর্যন্ত আসা সব সংখ্যা মেমরিতে রাখতে হয়।",
          en: "Retains all elements seen across `initial` and `adds`.",
        },
        pros: {
          bn: "অত্যন্ত সহজ ৫ লাইনের কোড, ডিবাগ করতে সহজ।",
          en: "Tiny and straightforward baseline for validating small tests.",
        },
        cons: {
          bn: "বড় স্ট্রিমে মারাত্মক ধীর।",
          en: "Far too slow for large streams.",
        },
        code: {
          js: `function streamKthLargest(k, initial, adds) {
  const arr = initial.slice();
  const out = [];
  for (const x of adds) {
    arr.push(x);
    arr.sort((a, b) => b - a);
    out.push(arr[k - 1]);
  }
  return out;
}`,
          csharp: `public class Solution {
    public int[] StreamKthLargest(int k, int[] initial, int[] adds) {
        var list = new List<int>(initial);
        var outArr = new int[adds.Length];
        for (int i = 0; i < adds.Length; i++) {
            list.Add(adds[i]);
            list.Sort((a, b) => b.CompareTo(a));
            outArr[i] = list[k - 1];
        }
        return outArr;
    }
}`,
          c: `#include <stdlib.h>

static int cmpDesc(const void *a, const void *b) {
    int va = *(const int *)a;
    int vb = *(const int *)b;
    return (vb > va) - (vb < va);
}

void streamKthLargestBrute(int k, const int *init, int nInit, const int *adds, int nAdds, int *out) {
    int *buf = (int *)malloc(sizeof(int) * (size_t)(nInit + nAdds));
    int len = nInit;
    for (int i = 0; i < nInit; i++) buf[i] = init[i];
    for (int i = 0; i < nAdds; i++) {
        buf[len++] = adds[i];
        qsort(buf, (size_t)len, sizeof(int), cmpDesc);
        out[i] = buf[k - 1];
    }
    free(buf);
}`,
          rust: `pub fn stream_kth_largest_brute(k: usize, initial: &[i32], adds: &[i32]) -> Vec<i32> {
    let mut vals = initial.to_vec();
    let mut out = Vec::with_capacity(adds.len());
    for &x in adds {
        vals.push(x);
        vals.sort_unstable_by(|a, b| b.cmp(a));
        out.push(vals[k - 1]);
    }
    out
}`,
        },
      },
      {
        id: "better-sorted-insert",
        label: {
          bn: "সর্টেড অ্যারেতে বাইনারি সার্চ ইনসার্ট",
          en: "Sorted Array + Binary Search Insert",
        },
        badge: "Better",
        intuition: {
          bn: "অ্যারেটিকে শুরুতেই একবার সর্ট করে রাখি, তারপর প্রতিটি নতুন মানকে বাইনারি সার্চে তার সঠিক অবস্থানে বসিয়ে `arr[arr.length - k]` পড়ি।",
          en: "Sort once upfront, binary search the insertion index for each incoming value, splice it in, and read `arr[arr.length - k]`.",
        },
        steps: [
          {
            bn: "`initial` কপি করে ছোট থেকে বড় সর্ট করুন।",
            en: "Copy and sort `initial` in ascending order.",
          },
          {
            bn: "প্রতিটি `x` এর জন্য বাইনারি সার্চে `lo` অবস্থান খুঁজে `arr.splice(lo, 0, x)` করুন।",
            en: "Find the insertion index `lo` via binary search and insert `x` there.",
          },
          {
            bn: "`arr[arr.length - k]` আউটপুটে পুশ করুন।",
            en: "Append `arr[arr.length - k]` to the result.",
          },
        ],
        timeComplexity: "O(N log N + A * (N + A))",
        spaceComplexity: "O(N + A)",
        timeExplain: {
          bn: "খুঁজতে O(log n) লাগলেও মাঝখানে ইনসার্ট করতে উপাদান সরাতে O(n) সময় লাগে।",
          en: "Binary search is O(log n), but shifting elements on insertion still takes O(n) per add.",
        },
        spaceExplain: {
          bn: "সব দেখা মান অ্যারেতে সংরক্ষণ করতে হয়।",
          en: "Keeps every seen value in memory.",
        },
        pros: {
          bn: "বারবার পুরো সর্ট করার চেয়ে অনেক দ্রুত।",
          en: "Much faster than re-sorting from scratch on every insertion.",
        },
        cons: {
          bn: "অ্যারে শিফটিং O(n) হওয়ায় বড় `adds` স্ট্রিমে মিন-হিপের চেয়ে পিছিয়ে পড়ে।",
          en: "Linear array shifts still lag behind a heap's O(log k) update.",
        },
        code: {
          js: `function streamKthLargest(k, initial, adds) {
  const arr = initial.slice().sort((a, b) => a - b);
  const out = [];
  for (const x of adds) {
    let lo = 0, hi = arr.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (arr[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    arr.splice(lo, 0, x);
    out.push(arr[arr.length - k]);
  }
  return out;
}`,
          csharp: `public class Solution {
    public int[] StreamKthLargest(int k, int[] initial, int[] adds) {
        var list = new List<int>(initial);
        list.Sort();
        var outArr = new int[adds.Length];
        for (int i = 0; i < adds.Length; i++) {
            int idx = list.BinarySearch(adds[i]);
            if (idx < 0) idx = ~idx;
            list.Insert(idx, adds[i]);
            outArr[i] = list[list.Count - k];
        }
        return outArr;
    }
}`,
          c: `void streamKthLargestInsert(int k, const int *init, int nInit, const int *adds, int nAdds, int *out) {
    int *buf = (int *)malloc(sizeof(int) * (size_t)(nInit + nAdds));
    int len = nInit;
    for (int i = 0; i < nInit; i++) buf[i] = init[i];
    for (int i = 0; i < len; i++) {
        for (int j = i + 1; j < len; j++) {
            if (buf[j] < buf[i]) { int t = buf[i]; buf[i] = buf[j]; buf[j] = t; }
        }
    }
    for (int i = 0; i < nAdds; i++) {
        int x = adds[i], lo = 0, hi = len;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (buf[mid] < x) lo = mid + 1;
            else hi = mid;
        }
        for (int j = len; j > lo; j--) buf[j] = buf[j - 1];
        buf[lo] = x;
        len++;
        out[i] = buf[len - k];
    }
    free(buf);
}`,
          rust: `pub fn stream_kth_largest_insert(k: usize, initial: &[i32], adds: &[i32]) -> Vec<i32> {
    let mut vals = initial.to_vec();
    vals.sort_unstable();
    let mut out = Vec::with_capacity(adds.len());
    for &x in adds {
        let pos = vals.partition_point(|&v| v < x);
        vals.insert(pos, x);
        out.push(vals[vals.len() - k]);
    }
    out
}`,
        },
      },
      {
        id: "optimal-min-heap",
        label: {
          bn: "সাইজ-k মিন-হিপ (Optimal)",
          en: "Bounded Min-Heap of Size k",
        },
        badge: "Optimal",
        intuition: {
          bn: "শুধু এখন পর্যন্ত দেখা শীর্ষ `k` টি সংখ্যা একটি মিন-হিপে রাখি। নতুন সংখ্যা রুট (`heap[0]`) থেকে বড় হলে রুটকে সরিয়ে নতুন মান বসাই — ফলে রুটই সর্বদা k-তম সর্বোচ্চ মান!",
          en: "Keep only the top `k` values inside a min-heap. Any smaller arrival is ignored in O(1); larger arrivals replace the root in O(log k).",
        },
        steps: [
          {
            bn: "খালি মিন-হিপ তৈরি করে `push(val)` ফাংশন লিখুন: সাইজ `< k` হলে ইনসার্ট করে `siftUp`, আর `val > heap[0]` হলে রুট প্রতিস্থাপন করে `siftDown`।",
            en: "Build a min-heap with `offer(val)`: push & sift up if size < `k`, or replace `heap[0]` and sift down when `val > heap[0]`.",
          },
          {
            bn: "`initial`-এর প্রতিটি মান `offer(x)` দিয়ে হিপে ভরুন।",
            en: "Feed every element of `initial` into `offer(x)`.",
          },
          {
            bn: "`adds`-এর প্রতিটি মান `offer(x)` করে সাথে সাথে `heap[0]` আউটপুটে পুশ করুন।",
            en: "For each `x` in `adds`, call `offer(x)` and append `heap[0]`.",
          },
        ],
        timeComplexity: "O((N + A) log k)",
        spaceComplexity: "O(k)",
        timeExplain: {
          bn: "প্রতিটি ইনসার্ট বা রুট রিপ্লেসমেন্টে সর্বোচ্চ O(log k) সময় লাগে; যে সংখ্যা `heap[0]`-এর চেয়ে ছোট তা O(1)-এই বাদ পড়ে।",
          en: "Each update takes at most O(log k), and values smaller than the current root are discarded in O(1).",
        },
        spaceExplain: {
          bn: "হিপে কখনো `k`-এর বেশি মান থাকে না — স্ট্রিম অসীম হলেও মেমরি O(k)!",
          en: "Memory stays strictly O(k) regardless of how long the stream runs.",
        },
        pros: {
          bn: "অনলাইন/রিয়েল-টাইম স্ট্রিমের জন্য সেরা টাইম ও স্পেস কমপ্লেক্সিটি।",
          en: "Optimal time and bounded memory for unbounded live streams.",
        },
        cons: {
          bn: "JS ও C-তে মিন-হিপের হেল্পার ফাংশন নিজে লিখতে হয়।",
          en: "Requires writing a small heap helper in languages without a built-in priority queue.",
        },
        code: {
          js: `function streamKthLargest(k, initial, adds) {
  const heap = [];

  function siftUp(i) {
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p] <= heap[i]) break;
      const tmp = heap[p];
      heap[p] = heap[i];
      heap[i] = tmp;
      i = p;
    }
  }

  function siftDown(i) {
    const n = heap.length;
    while (true) {
      let smallest = i;
      const l = 2 * i + 1;
      const r = 2 * i + 2;
      if (l < n && heap[l] < heap[smallest]) smallest = l;
      if (r < n && heap[r] < heap[smallest]) smallest = r;
      if (smallest === i) break;
      const tmp = heap[i];
      heap[i] = heap[smallest];
      heap[smallest] = tmp;
      i = smallest;
    }
  }

  function offer(val) {
    if (heap.length < k) {
      heap.push(val);
      siftUp(heap.length - 1);
    } else if (val > heap[0]) {
      heap[0] = val;
      siftDown(0);
    }
  }

  for (const x of initial) offer(x);
  const out = [];
  for (const x of adds) {
    offer(x);
    out.push(heap[0]);
  }
  return out;
}`,
          csharp: `public class Solution {
    public int[] StreamKthLargest(int k, int[] initial, int[] adds) {
        var pq = new PriorityQueue<int, int>();

        void Offer(int val) {
            if (pq.Count < k) {
                pq.Enqueue(val, val);
            } else if (val > pq.Peek()) {
                pq.Dequeue();
                pq.Enqueue(val, val);
            }
        }

        foreach (var x in initial) Offer(x);
        var outArr = new int[adds.Length];
        for (int i = 0; i < adds.Length; i++) {
            Offer(adds[i]);
            outArr[i] = pq.Peek();
        }
        return outArr;
    }
}`,
          c: `static void siftUp(int *h, int i) {
    while (i > 0) {
        int p = (i - 1) / 2;
        if (h[p] <= h[i]) break;
        int t = h[p]; h[p] = h[i]; h[i] = t;
        i = p;
    }
}

static void siftDown(int *h, int n, int i) {
    while (1) {
        int smallest = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && h[l] < h[smallest]) smallest = l;
        if (r < n && h[r] < h[smallest]) smallest = r;
        if (smallest == i) break;
        int t = h[i]; h[i] = h[smallest]; h[smallest] = t;
        i = smallest;
    }
}

void streamKthLargest(int k, const int *init, int nInit, const int *adds, int nAdds, int *out) {
    int *h = (int *)malloc(sizeof(int) * (size_t)k);
    int size = 0;
    for (int i = 0; i < nInit; i++) {
        if (size < k) { h[size] = init[i]; siftUp(h, size++); }
        else if (init[i] > h[0]) { h[0] = init[i]; siftDown(h, size, 0); }
    }
    for (int i = 0; i < nAdds; i++) {
        if (size < k) { h[size] = adds[i]; siftUp(h, size++); }
        else if (adds[i] > h[0]) { h[0] = adds[i]; siftDown(h, size, 0); }
        out[i] = h[0];
    }
    free(h);
}`,
          rust: `use std::cmp::Reverse;
use std::collections::BinaryHeap;

pub fn stream_kth_largest(k: usize, initial: &[i32], adds: &[i32]) -> Vec<i32> {
    let mut heap: BinaryHeap<Reverse<i32>> = BinaryHeap::with_capacity(k);
    let mut offer = |val: i32| {
        if heap.len() < k {
            heap.push(Reverse(val));
        } else if let Some(&Reverse(min_val)) = heap.peek() {
            if val > min_val {
                heap.pop();
                heap.push(Reverse(val));
            }
        }
    };
    for &x in initial {
        offer(x);
    }
    let mut out = Vec::with_capacity(adds.len());
    for &x in adds {
        offer(x);
        out.push(heap.peek().unwrap().0);
    }
    out
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "স্ট্রিমিং ডেটায় k-তম সর্বোচ্চ মান বের করতে সাইজ-k মিন-হিপ সবচেয়ে দ্রুত ও মেমরি-দক্ষ সমাধান।",
        en: "A size-k min-heap is the optimal data structure for maintaining the k-th largest element over an append-only stream.",
      },
      rows: [
        {
          label: "Re-Sort",
          time: "O(A * (N + A) log(N + A))",
          space: "O(N + A)",
          bestWhen: { bn: "খুব ছোট ইনপুট যাচাইয়ে", en: "Tiny brute-force verification" },
          verdict: { bn: "ধীর (avoid)", en: "Too slow" },
        },
        {
          label: "Sorted Insert",
          time: "O(N log N + A * (N + A))",
          space: "O(N + A)",
          bestWhen: { bn: "ছোট-মাঝারি অ্যারে", en: "Small-to-medium streams" },
          verdict: { bn: "মাঝারি", en: "Acceptable" },
        },
        {
          label: "Min-Heap (k)",
          time: "O((N + A) log k)",
          space: "O(k)",
          bestWhen: { bn: "বড় বা অসীম স্ট্রিম", en: "Large or unbounded streams" },
          verdict: { bn: "সেরা পছন্দ", en: "Recommended" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "ভুল করে ম্যাক্স-হিপ বানালে প্রতিবার `k` বার পপ করতে হবে — এখানে **মিন-হিপ** রাখলেই রুট সরাসরি k-তম সর্বোচ্চ!",
        en: "Using a max-heap forces popping `k` items per query; a min-heap of size `k` exposes the answer directly at the root.",
      },
      {
        bn: "হিপে ঋণাত্মক সংখ্যা থাকতে পারে; `val > 0` নয় বরং `val > heap[0]` চেক করুন।",
        en: "Streams may hold negative integers; always compare `val > heap[0]`, never assume `0` as a baseline.",
      },
      {
        bn: "`initial.length > k` হলে শুধু `k` টি সবচেয়ে বড় মানই হিপে থাকবে, বাকিগুলো বাদ দিতে হবে।",
        en: "Remember to trim `initial` down to only its top `k` elements when `initial.length > k`.",
      },
    ],
    entryFn: "streamKthLargest",
    starterCode: {
      js: `function streamKthLargest(k, initial, adds) {
  // Maintain a min-heap of size k and return the k-th largest after each add
  return [];
}`,
      csharp: `public class Solution {
    public int[] StreamKthLargest(int k, int[] initial, int[] adds) {
        // Use PriorityQueue<int, int> of max size k
        return new int[adds.Length];
    }
}`,
      c: `void streamKthLargest(int k, const int *init, int nInit, const int *adds, int nAdds, int *out) {
    // Maintain a min-heap of size k and store results in out[0..nAdds-1]
}`,
      rust: `pub fn stream_kth_largest(k: usize, initial: &[i32], adds: &[i32]) -> Vec<i32> {
    // Use BinaryHeap<Reverse<i32>> of max size k
    Vec::new()
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: "k=3, initial=[4,5,8,2], adds=[3,5,10,9,4]",
        argsJson: "[3,[4,5,8,2],[3,5,10,9,4]]",
        expectedJson: "[4,5,5,8,8]",
        explanation: { bn: "স্ট্যান্ডার্ড স্ট্রিম আপডেট সিকোয়েন্স।", en: "Standard stream update sequence." },
      },
      {
        id: "t2",
        inputDisplay: "k=1, initial=[], adds=[-3,-1,-2,5]",
        argsJson: "[1,[],[-3,-1,-2,5]]",
        expectedJson: "[-3,-1,-1,5]",
        explanation: { bn: "খালি শুরু ও ঋণাত্মক মানসহ `k=1`।", en: "Empty initial array with negatives and `k=1`." },
      },
      {
        id: "t3",
        inputDisplay: "k=2, initial=[5,5,5], adds=[5,4,6]",
        argsJson: "[2,[5,5,5],[5,4,6]]",
        expectedJson: "[5,5,5]",
        explanation: { bn: "সব মান সমান ও ডুপ্লিকেট।", en: "Duplicate values across the stream." },
      },
      {
        id: "t4",
        inputDisplay: "k=4, initial=[10,20,30], adds=[5,40,15]",
        argsJson: "[4,[10,20,30],[5,40,15]]",
        expectedJson: "[5,10,15]",
        explanation: { bn: "শুরুতে `k-1` টি উপাদান ছিল।", en: "Starts with exactly `k - 1` elements." },
      },
      {
        id: "t5",
        inputDisplay: "k=2, initial=[1,9], adds=[]",
        argsJson: "[2,[1,9],[]]",
        expectedJson: "[]",
        explanation: { bn: "কোনো নতুন মান যোগ না হলে `[]`।", en: "Empty `adds` yields empty output." },
      },
    ],
    relatedLessonSlug: "csharp-collections-namespaces",
  },
  {
    slug: "cooldown-task-scheduler",
    number: 36,
    patternId: "heap-pq",
    difficulty: "Medium",
    rating: 1500,
    title: {
      bn: "কুলডাউন টাস্ক শিডিউলার",
      en: "Cooldown Task Scheduler",
    },
    summary: {
      bn: "একই ধরনের দুটি কাজের মাঝে অন্তত `cooldown` বিরতি রেখে সব টাস্ক শেষ করতে ন্যূনতম কতটি ইন্টারভাল লাগবে তা বের করুন।",
      en: "Return the minimum total CPU intervals needed to execute all tasks when identical tasks require at least `cooldown` intervals between runs.",
    },
    statement: [
      {
        bn: "একটি সিঙ্গেল-কোর ওয়ার্কারের জন্য কাজের তালিকা `tasks` (বড় হাতের ইংরেজি অক্ষর `'A'`–`'Z'`) এবং একটি অঋণাত্মক পূর্ণসংখ্যা `cooldown` দেওয়া আছে।",
        en: "You are given an array `tasks` of uppercase ASCII labels (`'A'`–`'Z'`) and a non-negative integer `cooldown`.",
      },
      {
        bn: "প্রতিটি ইন্টারভালে ওয়ার্কার একটি টাস্ক চালাতে পারে অথবা নিষ্ক্রিয় (`idle`) থাকতে পারে। তবে **একই লেবেলের** দুটি টাস্কের মাঝে অন্তত `cooldown` টি ইন্টারভাল ফাঁকা থাকতে হবে।",
        en: "Each interval executes one task or stays `idle`. Any two executions of the **same** task label must be separated by at least `cooldown` intervals.",
      },
      {
        bn: "যেকোনো ক্রমে টাস্ক সাজিয়ে সব কাজ শেষ করতে ন্যূনতম মোট কতটি ইন্টারভাল লাগবে তা রিটার্ন করুন।",
        en: "Return the minimum total number of intervals required to finish all tasks in any valid order.",
      },
    ],
    examples: [
      {
        input: 'tasks = ["A","A","A","B","B","B"], cooldown = 2',
        output: "8",
        explanation: {
          bn: "একটি সেরা শিডিউল: `A -> B -> idle -> A -> B -> idle -> A -> B` (মোট ৮টি ইন্টারভাল)।",
          en: "One optimal schedule is `A -> B -> idle -> A -> B -> idle -> A -> B`, totaling 8 intervals.",
        },
      },
      {
        input: 'tasks = ["A","A","A","B","B","B","C","D","E","F"], cooldown = 2',
        output: "10",
        explanation: {
          bn: "অন্যান্য টাস্কগুলো দিয়ে সব ফাঁকা স্লট পূর্ণ হয়ে যাওয়ায় কোনো `idle` দরকার হয় না; তাই উত্তর `tasks.length = 10`।",
          en: "Extra distinct tasks fill all cooldown gaps with zero idle intervals, so the minimum is `tasks.length = 10`.",
        },
      },
    ],
    constraints: [
      "0 <= tasks.length <= 10^5",
      "0 <= cooldown <= 10^5",
      "tasks[i] is an uppercase ASCII letter 'A'..'Z'",
    ],
    hints: [
      {
        bn: "যে টাস্কটি সবচেয়ে বেশি বার এসেছে (`maxFreq`), সেটিই শিডিউলের মূল কাঠামো ঠিক করে দেয়।",
        en: "The most frequent task (`maxFreq`) determines the minimum frame skeleton of the schedule.",
      },
      {
        bn: "মোট `(maxFreq - 1)` টি ফ্রেম তৈরি হবে, প্রতিটির দৈর্ঘ্য `(cooldown + 1)`, আর শেষ ফ্রেমে থাকবে ঠিক `countMax` টি (সর্বোচ্চ ফ্রিকোয়েন্সির টাস্ক সংখ্যা) কাজ।",
        en: "There are `(maxFreq - 1)` full frames of length `(cooldown + 1)`, followed by a final tail containing `countMax` tasks.",
      },
      {
        bn: "যদি অনেক বৈচিত্র্যময় টাস্ক থাকে তাহলে ফাঁকা স্লটগুলো পুরো ভরে যায় — তাই উত্তর কখনোই `tasks.length`-এর চেয়ে কম হতে পারে না!",
        en: "If distinct tasks overflow the idle slots, no idle time is needed at all — take `max(tasks.length, frameLength)`.",
      },
    ],
    breakdown: [
      {
        bn: "প্রথমে `tasks`-এ প্রতিটি অক্ষর কতবার এসেছে তা গণনা করুন।",
        en: "Count the frequency of each task label in `tasks`.",
      },
      {
        bn: "সবচেয়ে বেশি বাকি থাকা টাস্ক আগে চালালে কুলডাউন স্লটগুলো সবচেয়ে ভালোভাবে কাজে লাগানো যায় (greedy choice)।",
        en: "Greedily running the task with the highest remaining count maximizes cooldown utilization.",
      },
      {
        bn: "তিনটি ধাপে সমাধান দেখুন: রাউন্ড-ভিত্তিক সর্ট সিমুলেশন, ম্যাক্স-হিপ + কুলডাউন কিউ (ফাস্ট-ফরওয়ার্ডসহ), এবং সরাসরি `O(n)` সূত্র।",
        en: "Compare cycle-by-cycle greedy sorting, max-heap + cooldown queue with idle jump, and the closed-form `O(n)` formula.",
      },
      {
        bn: "এজ কেস যাচাই করুন: খালি `tasks = []`, `cooldown = 0`, এবং অনেক বড় `cooldown`।",
        en: "Check edge cases: empty `tasks = []`, `cooldown = 0`, and very large `cooldown`.",
      },
    ],
    approaches: [
      {
        id: "brute-round-sort",
        label: {
          bn: "প্রতি রাউন্ডে ফ্রিকোয়েন্সি সর্ট (Greedy)",
          en: "Round-by-Round Greedy Sort",
        },
        badge: "Brute Force",
        intuition: {
          bn: "প্রতিটি `cooldown + 1` সাইজের রাউন্ডে বাকি থাকা কাজগুলো বড় থেকে ছোট সর্ট করে সর্বোচ্চ `cooldown + 1` টি আলাদা কাজ চালাই। আরও কাজ বাকি থাকলে রাউন্ডের বাকি স্লট `idle` হিসেবে গণনা করি।",
          en: "In each cycle of `cooldown + 1` slots, sort remaining counts descending and execute up to `cooldown + 1` distinct tasks, charging idle slots only if more work remains.",
        },
        steps: [
          {
            bn: "২৬টি অক্ষরের ফ্রিকোয়েন্সি গণনা করে ধনাত্মক মানগুলোর একটি তালিকা `freqs` নিন।",
            en: "Count frequencies of `'A'..'Z'` and collect all positive counts in `freqs`.",
          },
          {
            bn: "`freqs` খালি না হওয়া পর্যন্ত প্রতিবার বড় থেকে ছোট সর্ট করুন এবং প্রথম `min(freqs.length, cooldown + 1)` টি মান ১ কমান।",
            en: "While `freqs` is non-empty, sort descending and decrement up to `cooldown + 1` items.",
          },
          {
            bn: "শূন্য মানগুলো বাদ দিন; আরও কাজ বাকি থাকলে পুরো `cooldown + 1` যোগ করুন, নতুবা শুধু যতগুলো চলেছে তা যোগ করুন।",
            en: "Remove zeros; if tasks remain add `cooldown + 1`, otherwise add only the number executed in the final round.",
          },
        ],
        timeComplexity: "O(T * 26 log 26)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "২৬টি অক্ষর ধ্রুবক হওয়ায় প্রতি রাউন্ডের সর্ট ছোট, তবে প্রতিটি টাস্ক ধাপে ধাপে সিমুলেট করতে হয়।",
          en: "Sorting at most 26 buckets per cycle executes up to T rounds (O(T) with constant alphabet).",
        },
        spaceExplain: {
          bn: "সর্বোচ্চ ২৬টি ফ্রিকোয়েন্সি কাউন্টার।",
          en: "Only 26 integer counters are stored.",
        },
        pros: {
          bn: "ফর্মুলা মুখস্থ না করেই কেন গ্রিডি শিডিউলিং কাজ করে তা চোখে দেখা যায়।",
          en: "Visually intuitive demonstration of greedy cycle scheduling.",
        },
        cons: {
          bn: "সরাসরি ম্যাথ ফর্মুলার তুলনায় অপ্রয়োজনীয় লুপ ও সর্ট চালায়।",
          en: "Performs unnecessary simulation loops and sorting compared to the formula.",
        },
        code: {
          js: `function minCooldownIntervals(tasks, cooldown) {
  if (!tasks.length) return 0;
  const freq = new Array(26).fill(0);
  for (const t of tasks) freq[t.charCodeAt(0) - 65]++;
  let active = freq.filter((c) => c > 0);
  let time = 0;

  while (active.length) {
    active.sort((a, b) => b - a);
    const run = Math.min(active.length, cooldown + 1);
    const next = [];
    for (let i = 0; i < active.length; i++) {
      const rem = i < run ? active[i] - 1 : active[i];
      if (rem > 0) next.push(rem);
    }
    time += next.length ? cooldown + 1 : run;
    active = next;
  }
  return time;
}`,
          csharp: `public class Solution {
    public int MinCooldownIntervals(string[] tasks, int cooldown) {
        if (tasks.Length == 0) return 0;
        var freq = new int[26];
        foreach (var t in tasks) freq[t[0] - 'A']++;
        var active = freq.Where(c => c > 0).ToList();
        int time = 0;
        while (active.Count > 0) {
            active.Sort((a, b) => b.CompareTo(a));
            int run = Math.Min(active.Count, cooldown + 1);
            var next = new List<int>();
            for (int i = 0; i < active.Count; i++) {
                int rem = i < run ? active[i] - 1 : active[i];
                if (rem > 0) next.Add(rem);
            }
            time += next.Count > 0 ? cooldown + 1 : run;
            active = next;
        }
        return time;
    }
}`,
          c: `#include <stdlib.h>

static int cmpDesc(const void *a, const void *b) {
    int va = *(const int *)a, vb = *(const int *)b;
    return (vb > va) - (vb < va);
}

int minCooldownIntervalsRound(const char *tasks, int n, int cooldown) {
    if (n == 0) return 0;
    int freq[26] = {0};
    for (int i = 0; i < n; i++) freq[tasks[i] - 'A']++;
    int active[26], len = 0;
    for (int i = 0; i < 26; i++) if (freq[i] > 0) active[len++] = freq[i];
    int time = 0;
    while (len > 0) {
        qsort(active, (size_t)len, sizeof(int), cmpDesc);
        int run = len < cooldown + 1 ? len : cooldown + 1;
        int nextLen = 0;
        for (int i = 0; i < len; i++) {
            int rem = i < run ? active[i] - 1 : active[i];
            if (rem > 0) active[nextLen++] = rem;
        }
        time += nextLen > 0 ? cooldown + 1 : run;
        len = nextLen;
    }
    return time;
}`,
          rust: `pub fn min_cooldown_round(tasks: &[char], cooldown: i32) -> i32 {
    if tasks.is_empty() {
        return 0;
    }
    let mut freq = [0i32; 26];
    for &t in tasks {
        freq[(t as u8 - b'A') as usize] += 1;
    }
    let mut active: Vec<i32> = freq.into_iter().filter(|&c| c > 0).collect();
    let frame = cooldown + 1;
    let mut time = 0;
    while !active.is_empty() {
        active.sort_unstable_by(|a, b| b.cmp(a));
        let run = active.len().min(frame as usize) as i32;
        let mut next = Vec::with_capacity(active.len());
        for (i, &cnt) in active.iter().enumerate() {
            let rem = if (i as i32) < run { cnt - 1 } else { cnt };
            if rem > 0 {
                next.push(rem);
            }
        }
        time += if next.is_empty() { run } else { frame };
        active = next;
    }
    time
}`,
        },
      },
      {
        id: "better-max-heap-queue",
        label: {
          bn: "ম্যাক্স-হিপ + কুলডাউন কিউ (Fast-Forward)",
          en: "Max-Heap + Cooldown Queue",
        },
        badge: "Better",
        intuition: {
          bn: "একটি ম্যাক্স-হিপ থেকে সবচেয়ে বেশি বাকি থাকা টাস্ক চালাই; কাজটি শেষ না হলে `(remaining, readyTime)` হিসেবে FIFO কিউতে রাখি। হিপ খালি থাকলে সরাসরি পরের `readyTime`-এ লাফ দিই (fast-forward)!",
          en: "Pop the highest remaining task from a max-heap, execute it, and park `(remaining, time + cooldown + 1)` in a FIFO cooldown queue. When the heap is empty, jump straight to the next `readyTime`.",
        },
        steps: [
          {
            bn: "সব ধনাত্মক ফ্রিকোয়েন্সি একটি ম্যাক্স-হিপে পুশ করুন এবং খালি `cooldownQueue = []` নিন।",
            en: "Push all positive frequencies into a max-heap and initialize an empty FIFO cooldown queue.",
          },
          {
            bn: "হিপ খালি কিন্তু কিউতে কাজ থাকলে `time` সরাসরি কিউয়ের প্রথম `readyTime`-এ এগিয়ে নিন।",
            en: "If the heap is empty while the queue is non-empty, jump `time` directly to the front item's `readyTime`.",
          },
          {
            bn: "যে কাজগুলোর `readyTime <= time`, তাদের হিপে ফেরত আনুন; হিপ থেকে সর্বোচ্চ কাজটি চালিয়ে `time++` করুন এবং বাকি থাকলে কিউতে রাখুন।",
            en: "Move all tasks with `readyTime <= time` back to the heap, pop the max task, increment `time`, and re-queue if remaining > 0.",
          },
        ],
        timeComplexity: "O(T log U)",
        spaceComplexity: "O(U)",
        timeExplain: {
          bn: "U <= 26 আলাদা টাস্ক থাকায় প্রতিটি টাস্ক একবার হিপে ঢোকে ও বের হয়; ফাস্ট-ফরওয়ার্ড থাকায় বিশাল `cooldown`-এও টাইমআউট হয় না।",
          en: "Fast-forwarding idle gaps ensures only O(T) iterations even when `cooldown` is huge; each heap op is O(log U).",
        },
        spaceExplain: {
          bn: "হিপ ও কুলডাউন কিউ মিলিয়ে সর্বোচ্চ U (<= 26) এন্ট্রি।",
          en: "At most U (<= 26) entries live across the heap and queue combined.",
        },
        pros: {
          bn: "যেকোনো বাস্তব টাস্ক শিডিউলারের (যেখানে আসল অর্ডারও লাগে) স্ট্যান্ডার্ড প্যাটার্ন।",
          en: "Generalizes cleanly when you also need to emit the exact execution schedule.",
        },
        cons: {
          bn: "শুধু মোট সংখ্যা দরকার হলে ক্লোজড-ফর্ম সূত্রটি অনেক সহজ ও দ্রুত।",
          en: "More code than necessary when only the minimum interval count is required.",
        },
        code: {
          js: `function minCooldownIntervals(tasks, cooldown) {
  if (!tasks.length) return 0;
  const freq = new Array(26).fill(0);
  for (const t of tasks) freq[t.charCodeAt(0) - 65]++;

  const heap = [];
  function push(v) {
    heap.push(v);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p] >= heap[i]) break;
      const tmp = heap[p];
      heap[p] = heap[i];
      heap[i] = tmp;
      i = p;
    }
  }
  function pop() {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      let i = 0;
      const n = heap.length;
      while (true) {
        let best = i;
        const l = 2 * i + 1;
        const r = 2 * i + 2;
        if (l < n && heap[l] > heap[best]) best = l;
        if (r < n && heap[r] > heap[best]) best = r;
        if (best === i) break;
        const tmp = heap[i];
        heap[i] = heap[best];
        heap[best] = tmp;
        i = best;
      }
    }
    return top;
  }

  for (const c of freq) if (c > 0) push(c);

  const q = [];
  let head = 0;
  let time = 0;
  while (heap.length || head < q.length) {
    if (!heap.length && head < q.length) {
      time = q[head][1];
    }
    while (head < q.length && q[head][1] <= time) {
      push(q[head][0]);
      head++;
    }
    const rem = pop() - 1;
    time++;
    if (rem > 0) q.push([rem, time + cooldown]);
  }
  return time;
}`,
          csharp: `public class Solution {
    public int MinCooldownIntervals(string[] tasks, int cooldown) {
        if (tasks.Length == 0) return 0;
        var freq = new int[26];
        foreach (var t in tasks) freq[t[0] - 'A']++;

        var pq = new PriorityQueue<int, int>();
        foreach (var c in freq) {
            if (c > 0) pq.Enqueue(c, -c);
        }

        var waiting = new Queue<(int rem, int readyTime)>();
        int time = 0;
        while (pq.Count > 0 || waiting.Count > 0) {
            if (pq.Count == 0) time = waiting.Peek().readyTime;
            while (waiting.Count > 0 && waiting.Peek().readyTime <= time) {
                var item = waiting.Dequeue();
                pq.Enqueue(item.rem, -item.rem);
            }
            int rem = pq.Dequeue() - 1;
            time++;
            if (rem > 0) waiting.Enqueue((rem, time + cooldown));
        }
        return time;
    }
}`,
          c: `// Max-heap + ring-buffer cooldown queue in C (U <= 26).
static void maxPush(int *h, int *n, int v) {
    int i = (*n)++;
    h[i] = v;
    while (i > 0) {
        int p = (i - 1) / 2;
        if (h[p] >= h[i]) break;
        int t = h[p]; h[p] = h[i]; h[i] = t;
        i = p;
    }
}

static int maxPop(int *h, int *n) {
    int top = h[0];
    h[0] = h[--(*n)];
    int i = 0;
    while (1) {
        int best = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < *n && h[l] > h[best]) best = l;
        if (r < *n && h[r] > h[best]) best = r;
        if (best == i) break;
        int t = h[i]; h[i] = h[best]; h[best] = t;
        i = best;
    }
    return top;
}`,
          rust: `use std::collections::{BinaryHeap, VecDeque};

pub fn min_cooldown_heap(tasks: &[char], cooldown: i32) -> i32 {
    if tasks.is_empty() {
        return 0;
    }
    let mut freq = [0i32; 26];
    for &t in tasks {
        freq[(t as u8 - b'A') as usize] += 1;
    }
    let mut heap = BinaryHeap::new();
    for c in freq {
        if c > 0 {
            heap.push(c);
        }
    }
    let mut waiting: VecDeque<(i32, i32)> = VecDeque::new();
    let mut time = 0;
    while !heap.is_empty() || !waiting.is_empty() {
        if heap.is_empty() {
            time = waiting.front().unwrap().1;
        }
        while let Some(&(_, ready)) = waiting.front() {
            if ready <= time {
                heap.push(waiting.pop_front().unwrap().0);
            } else {
                break;
            }
        }
        let rem = heap.pop().unwrap() - 1;
        time += 1;
        if rem > 0 {
            waiting.push_back((rem, time + cooldown));
        }
    }
    time
}`,
        },
      },
      {
        id: "optimal-math-formula",
        label: {
          bn: "O(n) গ্রিডি ফ্রেম ফর্মুলা",
          en: "O(n) Greedy Frame Formula",
        },
        badge: "Optimal",
        intuition: {
          bn: "সর্বোচ্চ ফ্রিকোয়েন্সির (`maxFreq`) টাস্কগুলোকে `(cooldown + 1)` দূরত্বে বসালে `(maxFreq - 1)` টি ফ্রেম তৈরি হয় এবং শেষে থাকে `countMax` টি কাজ। উত্তর হবে `max(tasks.length, (maxFreq - 1) * (cooldown + 1) + countMax)`!",
          en: "Anchor the most frequent tasks `(cooldown + 1)` apart to form `(maxFreq - 1)` frames plus a tail of `countMax` tied leaders. Return `max(tasks.length, (maxFreq - 1) * (cooldown + 1) + countMax)`.",
        },
        steps: [
          {
            bn: "খালি `tasks` হলে `0` রিটার্ন করুন।",
            en: "Return `0` immediately if `tasks` is empty.",
          },
          {
            bn: "২৬টি অক্ষরের ফ্রিকোয়েন্সি গুনে সর্বোচ্চ মান `maxFreq` এবং কতটি অক্ষরের মান `maxFreq` (`countMax`) তা বের করুন।",
            en: "Count frequencies, find `maxFreq`, and count `countMax` (how many task labels achieve `maxFreq`).",
          },
          {
            bn: "`frameTotal = (maxFreq - 1) * (cooldown + 1) + countMax` হিসাব করে `Math.max(tasks.length, frameTotal)` রিটার্ন করুন।",
            en: "Compute `frameTotal = (maxFreq - 1) * (cooldown + 1) + countMax` and return `Math.max(tasks.length, frameTotal)`.",
          },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "`tasks` একবার স্ক্যান করেই ২৬টি কাউন্টার থেকে উত্তর মেলে।",
          en: "One linear pass to count frequencies plus a fixed scan of 26 buckets.",
        },
        spaceExplain: {
          bn: "মাত্র ২৬টি পূর্ণসংখ্যার অ্যারে লাগে।",
          en: "Uses a constant 26-element frequency array.",
        },
        pros: {
          bn: "সবচেয়ে দ্রুত, সবচেয়ে সংক্ষিপ্ত, এবং বিশাল `cooldown`-এও তৎক্ষণাৎ O(n)-এ উত্তর দেয়।",
          en: "Fastest possible runtime, shortest code, and unaffected by huge `cooldown` values.",
        },
        cons: {
          bn: "আসল এক্সিকিউশন অর্ডার চাইলে ম্যাক্স-হিপ সিমুলেশন দরকার।",
          en: "Gives only the optimal count, not the actual task sequence.",
        },
        code: {
          js: `function minCooldownIntervals(tasks, cooldown) {
  if (!tasks.length) return 0;
  const freq = new Array(26).fill(0);
  let maxFreq = 0;
  for (const t of tasks) {
    const idx = t.charCodeAt(0) - 65;
    freq[idx]++;
    if (freq[idx] > maxFreq) maxFreq = freq[idx];
  }
  let countMax = 0;
  for (const c of freq) {
    if (c === maxFreq) countMax++;
  }
  const frameTotal = (maxFreq - 1) * (cooldown + 1) + countMax;
  return Math.max(tasks.length, frameTotal);
}`,
          csharp: `public class Solution {
    public int MinCooldownIntervals(string[] tasks, int cooldown) {
        if (tasks.Length == 0) return 0;
        var freq = new int[26];
        int maxFreq = 0;
        foreach (var t in tasks) {
            int idx = t[0] - 'A';
            freq[idx]++;
            if (freq[idx] > maxFreq) maxFreq = freq[idx];
        }
        int countMax = 0;
        foreach (var c in freq) {
            if (c == maxFreq) countMax++;
        }
        long frameTotal = (long)(maxFreq - 1) * (cooldown + 1) + countMax;
        return (int)Math.Max(tasks.Length, frameTotal);
    }
}`,
          c: `int minCooldownIntervals(const char *tasks, int n, int cooldown) {
    if (n == 0) return 0;
    int freq[26] = {0};
    int maxFreq = 0;
    for (int i = 0; i < n; i++) {
        int idx = tasks[i] - 'A';
        freq[idx]++;
        if (freq[idx] > maxFreq) maxFreq = freq[idx];
    }
    int countMax = 0;
    for (int i = 0; i < 26; i++) {
        if (freq[i] == maxFreq) countMax++;
    }
    int frameTotal = (maxFreq - 1) * (cooldown + 1) + countMax;
    return n > frameTotal ? n : frameTotal;
}`,
          rust: `pub fn min_cooldown_intervals(tasks: &[char], cooldown: i32) -> i32 {
    if tasks.is_empty() {
        return 0;
    }
    let mut freq = [0i32; 26];
    let mut max_freq = 0;
    for &t in tasks {
        let idx = (t as u8 - b'A') as usize;
        freq[idx] += 1;
        max_freq = max_freq.max(freq[idx]);
    }
    let count_max = freq.iter().filter(|&&c| c == max_freq).count() as i32;
    let frame_total = (max_freq - 1) * (cooldown + 1) + count_max;
    (tasks.len() as i32).max(frame_total)
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "শুধু ন্যূনতম ইন্টারভাল সংখ্যা বের করতে O(n) গ্রিডি ফর্মুলা সেরা। আসল শিডিউল সিকোয়েন্স তৈরি করতে হলে ম্যাক্স-হিপ + কুলডাউন কিউ ব্যবহার করুন।",
        en: "Use the O(n) frame formula for the minimum count; reach for the max-heap + cooldown queue when you must materialize the schedule.",
      },
      rows: [
        {
          label: "Round Sort",
          time: "O(T * 26 log 26)",
          space: "O(1)",
          bestWhen: { bn: "কনসেপ্ট শেখার শুরুতে", en: "Understanding greedy rounds" },
          verdict: { bn: "বেসলাইন", en: "Baseline" },
        },
        {
          label: "Max-Heap + Queue",
          time: "O(T log U)",
          space: "O(U)",
          bestWhen: { bn: "আসল টাস্ক অর্ডার দরকার হলে", en: "When actual schedule order is needed" },
          verdict: { bn: "সিমুলেশন সেরা", en: "Best simulation" },
        },
        {
          label: "Frame Formula",
          time: "O(n)",
          space: "O(1)",
          bestWhen: { bn: "ন্যূনতম ইন্টারভাল কাউন্ট", en: "Minimum total interval count" },
          verdict: { bn: "সেরা পছন্দ", en: "Recommended" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "`Math.max(tasks.length, frameTotal)` নিতে ভুলে গেলে কম কুলডাউন ও অনেক বৈচিত্র্যময় টাস্কের ক্ষেত্রে ভুল (ছোট) উত্তর আসবে।",
        en: "Forgetting `Math.max(tasks.length, frameTotal)` undercounts schedules when all idle slots are completely filled.",
      },
      {
        bn: "একাধিক টাস্ক সর্বোচ্চ ফ্রিকোয়েন্সিতে টাই করলে (`countMax > 1`) শেষ ফ্রেমে সবগুলোকেই যোগ করতে হয়।",
        en: "When multiple labels tie for `maxFreq`, all `countMax` of them occupy the final tail frame.",
      },
      {
        bn: "ম্যাক্স-হিপ সিমুলেশনে `time + cooldown` নয় বরং `readyTime = (time_after_increment) + cooldown` হবে — `1`-অফ বাগ থেকে সাবধান!",
        en: "Watch the off-by-one: after running at `t` (advancing clock to `t + 1`), the task is ready again at `t + cooldown + 1`.",
      },
    ],
    entryFn: "minCooldownIntervals",
    starterCode: {
      js: `function minCooldownIntervals(tasks, cooldown) {
  // Return minimum total intervals to execute all tasks with cooldown spacing
  return 0;
}`,
      csharp: `public class Solution {
    public int MinCooldownIntervals(string[] tasks, int cooldown) {
        // Compute minimum total CPU intervals
        return 0;
    }
}`,
      c: `int minCooldownIntervals(const char *tasks, int n, int cooldown) {
    // Return minimum total CPU intervals
    return 0;
}`,
      rust: `pub fn min_cooldown_intervals(tasks: &[char], cooldown: i32) -> i32 {
    // Return minimum total CPU intervals
    0
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: 'tasks=["A","A","A","B","B","B"], cooldown=2',
        argsJson: '[["A","A","A","B","B","B"],2]',
        expectedJson: "8",
        explanation: { bn: "টাই হওয়া ২টি লিডার ও ২টি idle স্লট।", en: "Two tied max-frequency tasks with 2 idle slots." },
      },
      {
        id: "t2",
        inputDisplay: 'tasks=["A","A","A","B","B","B","C","D","E","F"], cooldown=2',
        argsJson: '[["A","A","A","B","B","B","C","D","E","F"],2]',
        expectedJson: "10",
        explanation: { bn: "অন্যান্য টাস্ক সব idle স্লট পূরণ করেছে।", en: "Distinct tasks eliminate all idle time." },
      },
      {
        id: "t3",
        inputDisplay: 'tasks=["A","A","A","B","B","B"], cooldown=0',
        argsJson: '[["A","A","A","B","B","B"],0]',
        expectedJson: "6",
        explanation: { bn: "কুলডাউন ০ মানে কোনো বিরতি লাগবে না।", en: "Zero cooldown needs no idle intervals." },
      },
      {
        id: "t4",
        inputDisplay: 'tasks=[], cooldown=3',
        argsJson: "[[],3]",
        expectedJson: "0",
        explanation: { bn: "কোনো কাজ নেই।", en: "Empty task list requires 0 intervals." },
      },
      {
        id: "t5",
        inputDisplay: 'tasks=["A","A","A","A","B","C"], cooldown=3',
        argsJson: '[["A","A","A","A","B","C"],3]',
        expectedJson: "13",
        explanation: { bn: "ফ্রেম সূত্র: `(4-1)*(3+1)+1 = 13`।", en: "Frame formula yields `(4-1)*(3+1)+1 = 13`." },
      },
    ],
    relatedLessonSlug: "problem-solving-big-o",
  },
];
