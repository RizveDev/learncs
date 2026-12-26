import type { DsaProblem } from "@/types/content";

export const BATCH2_GROUP_D_PROBLEMS: DsaProblem[] = [
  {
    slug: "target-sum-combinations",
    number: 37,
    patternId: "backtracking",
    difficulty: "Medium",
    rating: 1350,
    title: {
      bn: "টার্গেট সাম কম্বিনেশন",
      en: "Target Sum Combinations",
    },
    summary: {
      bn: "স্বতন্ত্র ধনাত্মক সংখ্যার অ্যারে থেকে যেকোনো সংখ্যা যতবার খুশি নিয়ে লক্ষ্যমাত্রা `target` তৈরি করার সব অনন্য কম্বিনেশন ক্যানোনিকাল অর্ডারে রিটার্ন করুন।",
      en: "Find all unique combinations of distinct positive candidates summing to `target` with unlimited reuse, returned in canonical sorted order.",
    },
    statement: [
      {
        bn: "আপনাকে স্বতন্ত্র ধনাত্মক পূর্ণসংখ্যার অ্যারে `candidates` এবং একটি অ-ঋণাত্মক পূর্ণসংখ্যা `target` দেওয়া হবে। প্রতিটি সংখ্যা যতবার খুশি (unlimited reuse) ব্যবহার করে যাদের যোগফল ঠিক `target` হয়, এমন সব অনন্য কম্বিনেশন খুঁজে বের করুন।",
        en: "Given an array of distinct positive integers `candidates` and a non-negative integer `target`, return all unique combinations of `candidates` whose elements sum to `target`. The same candidate may be chosen an unlimited number of times.",
      },
      {
        bn: "ডিটারমিনিস্টিক আউটপুটের জন্য ক্যানোনিকাল অর্ডার বাধ্যতামূলক: প্রতিটি কম্বিনেশনের ভেতরের সংখ্যাগুলো ছোট থেকে বড় (ascending) সাজানো থাকবে এবং বাইরের অ্যারেটি লেক্সিকোগ্রাফিক্যালি সাজানো থাকবে। `target === 0` হলে একটি ফাঁকা কম্বিনেশন `[[]]` রিটার্ন করুন।",
        en: "Canonical output is required: sort each inner combination in ascending order, and sort the outer array lexicographically. If `target === 0`, return `[[]]` (the single empty combination).",
      },
    ],
    examples: [
      {
        input: "candidates = [2,3,6,7], target = 7",
        output: "[[2,2,3],[7]]",
        explanation: {
          bn: "`2 + 2 + 3 = 7` এবং `7 = 7`। দুটি কম্বিনেশনই ছোট থেকে বড় এবং বাইরের তালিকাও লেক্সিকোগ্রাফিক্যাল অর্ডারে।",
          en: "`2 + 2 + 3 = 7` and `7 = 7`, with both inner combos and outer list sorted canonically.",
        },
      },
      {
        input: "candidates = [5,2,3], target = 8",
        output: "[[2,2,2,2],[2,3,3],[3,5]]",
        explanation: {
          bn: "ইনপুট সাজানো না থাকলেও আউটপুটে প্রতিটি কম্বিনেশন এবং বাইরের অ্যারে ক্যানোনিকাল অর্ডারে সাজানো।",
          en: "Even though the input is unsorted, every combination and the outer list are returned in canonical sorted order.",
        },
      },
    ],
    constraints: [
      "1 <= candidates.length <= 30",
      "1 <= candidates[i] <= 40 (all elements distinct)",
      "0 <= target <= 40",
      "Output must have each combination sorted ascending, outer array sorted lexicographically",
    ],
    hints: [
      {
        bn: "ডুপ্লিকেট পারমুটেশন (`[2,3,2]` বনাম `[2,2,3]`) এড়াতে রিকার্সনে সবসময় একটি `start` ইনডেক্স ধরে সামনে এগোন।",
        en: "Pass a `start` index into recursion so you never revisit earlier elements and generate duplicate permutations like `[2,3,2]` vs `[2,2,3]`.",
      },
      {
        bn: "একই সংখ্যা আবার নেওয়া যায়, তাই রিকার্সিভ কলে `start + 1` এর বদলে `i` পাঠান।",
        en: "Because unlimited reuse is allowed, recurse with index `i` (not `i + 1`).",
      },
      {
        bn: "শুরুতেই `candidates` ছোট থেকে বড় সাজিয়ে নিলে `candidates[i] > remaining` দেখলেই `break` করা যায় এবং আউটপুটও সরাসরি ক্যানোনিকাল অর্ডারে তৈরি হয়!",
        en: "Sorting `candidates` ascending up front lets you `break` as soon as `candidates[i] > remaining` and naturally emits canonical output!",
      },
    ],
    breakdown: [
      {
        bn: "প্রথমে বুঝুন এটি একটি ডিসিশন ট্রি সমস্যা: প্রতিটি ধাপে অবশিষ্ট লক্ষ্যমাত্রা `rem` থেকে কোন সংখ্যাটি নেওয়া হবে তা বাছাই করতে হয়।",
        en: "Model the problem as a decision tree where each node tracks the remaining sum `rem` and current chosen prefix `path`.",
      },
      {
        bn: "বেস কেস নির্ধারণ করুন: `rem === 0` হলে `path`-এর কপি রেজাল্টে যোগ করুন; `rem < 0` হলে ফিরে যান।",
        en: "Define base cases: when `rem === 0`, snapshot `path` into results; when `rem < 0`, backtrack immediately.",
      },
      {
        bn: "ডুপ্লিকেট প্রতিরোধ করুন: প্রতিবার সূচক `0` থেকে শুরু না করে `i >= start` থেকে শুরু করুন এবং সাজানো অ্যারেতে লুপ চালান।",
        en: "Prevent duplicates by restricting choices to indices `i >= start` over the sorted candidates array.",
      },
      {
        bn: "প্রুনিং যোগ করুন: `candidates[i] > rem` হলে পরের সব সংখ্যা আরও বড় হবে, তাই সাথে সাথে `break` করুন।",
        en: "Add pruning: once `candidates[i] > rem` in the sorted array, every later candidate is also too large, so `break`.",
      },
    ],
    approaches: [
      {
        id: "brute-perms-dedupe",
        label: {
          bn: "পারমুটেশন সার্চ + সেট ডিডুপ",
          en: "Permutation Search + Set Dedupe",
        },
        badge: "Brute Force",
        intuition: {
          bn: "প্রতিটি ধাপে সব `candidates` চেষ্টা করে `rem === 0` হলে কম্বিনেশনটিকে সাজিয়ে একটি `Set`-এ রেখে ডুপ্লিকেট বাদ দিই। সহজ হলেও একই কম্বিনেশনের সব পারমুটেশন ঘুরে দেখা হয়।",
          en: "Try every candidate at each step, sort every hit, deduplicate via a key set, and sort the outer list. Simple, but wastes work exploring all permutations.",
        },
        steps: [
          {
            bn: "`dfs(rem, path)` এ প্রতিটি `val` এর জন্য `val <= rem` হলে রিকার্স কল করুন।",
            en: "In `dfs(rem, path)`, recurse for every candidate with `val <= rem`.",
          },
          {
            bn: "`rem === 0` হলে `path` কপি করে সাজান এবং স্ট্রিং কী দিয়ে ডুপ্লিকেট বাদ দিন।",
            en: "When `rem === 0`, clone and sort `path`, then deduplicate using a serialized key.",
          },
          {
            bn: "শেষে সব অনন্য কম্বিনেশন লেক্সিকোগ্রাফিক্যাল অর্ডারে সাজিয়ে রিটার্ন করুন।",
            en: "Sort all unique combinations lexicographically and return.",
          },
        ],
        timeComplexity: "O(N^(T/M) * K log K)",
        spaceComplexity: "O(R * K + T/M)",
        timeExplain: {
          bn: "যেখানে `M` হলো সবচেয়ে ছোট সংখ্যা; পারমুটেশন শাখার কারণে সূচকীয়ভাবে বেশি কল হয়।",
          en: "With `M = min(candidates)`, revisiting index 0 explodes into ordered permutations plus sorting cost.",
        },
        spaceExplain: {
          bn: "ডিডুপ সেট, আউটপুট অ্যারে এবং রিকার্সন স্ট্যাক মিলিয়ে মেমরি লাগে।",
          en: "Holds the deduplication set, collected combos, and recursion depth up to `T/M`.",
        },
        pros: {
          bn: "কম্বিনেশন ও পারমুটেশনের পার্থক্য বোঝার জন্য দারুণ শুরুর ধাপ।",
          en: "Makes it crystal clear why unordered search causes duplicate work.",
        },
        cons: {
          bn: "মাঝারি `target` হলেও পারমুটেশন বিস্ফোরণে অনেক ধীর হয়ে যায়।",
          en: "Becomes slow quickly as `target` grows due to permutation blowup.",
        },
        code: {
          js: `function compareCombos(a, b) {
  const len = Math.min(a.length, b.length);
  for (let i = 0; i < len; i++) {
    if (a[i] !== b[i]) return a[i] - b[i];
  }
  return a.length - b.length;
}

function targetSumCombinations(candidates, target) {
  const seen = new Set();
  const result = [];
  const path = [];

  function dfs(rem) {
    if (rem === 0) {
      const sorted = path.slice().sort((a, b) => a - b);
      const key = sorted.join(",");
      if (!seen.has(key)) {
        seen.add(key);
        result.push(sorted);
      }
      return;
    }
    for (let i = 0; i < candidates.length; i++) {
      const val = candidates[i];
      if (val <= rem) {
        path.push(val);
        dfs(rem - val);
        path.pop();
      }
    }
  }

  dfs(target);
  result.sort(compareCombos);
  return result;
}`,
          csharp: `public class Solution {
    public List<List<int>> TargetSumCombinations(int[] candidates, int target) {
        var seen = new HashSet<string>();
        var result = new List<List<int>>();
        var path = new List<int>();

        void Dfs(int rem) {
            if (rem == 0) {
                var sorted = new List<int>(path);
                sorted.Sort();
                string key = string.Join(",", sorted);
                if (seen.Add(key)) result.Add(sorted);
                return;
            }
            foreach (int val in candidates) {
                if (val <= rem) {
                    path.Add(val);
                    Dfs(rem - val);
                    path.RemoveAt(path.Count - 1);
                }
            }
        }

        Dfs(target);
        result.Sort((a, b) => {
            int len = Math.Min(a.Count, b.Count);
            for (int i = 0; i < len; i++) {
                if (a[i] != b[i]) return a[i].CompareTo(b[i]);
            }
            return a.Count.CompareTo(b.Count);
        });
        return result;
    }
}`,
          c: `#include <stdlib.h>

typedef struct {
    int *data;
    int len;
} Combo;

static int cmpInt(const void *a, const void *b) {
    return (*(const int *)a) - (*(const int *)b);
}

static int cmpCombo(const void *a, const void *b) {
    const Combo *ca = (const Combo *)a;
    const Combo *cb = (const Combo *)b;
    int lim = ca->len < cb->len ? ca->len : cb->len;
    for (int i = 0; i < lim; i++) {
        if (ca->data[i] != cb->data[i]) return ca->data[i] - cb->data[i];
    }
    return ca->len - cb->len;
}

static void dfsPerm(const int *cand, int n, int rem, int *path, int depth,
                    Combo **out, int *cnt, int *cap) {
    if (rem == 0) {
        int *copy = malloc(sizeof(int) * (size_t)(depth > 0 ? depth : 1));
        for (int i = 0; i < depth; i++) copy[i] = path[i];
        qsort(copy, (size_t)depth, sizeof(int), cmpInt);
        Combo cur = { copy, depth };
        for (int i = 0; i < *cnt; i++) {
            if (cmpCombo(&(*out)[i], &cur) == 0) {
                free(copy);
                return;
            }
        }
        if (*cnt == *cap) {
            *cap *= 2;
            *out = realloc(*out, sizeof(Combo) * (size_t)(*cap));
        }
        (*out)[(*cnt)++] = cur;
        return;
    }
    for (int i = 0; i < n; i++) {
        if (cand[i] <= rem) {
            path[depth] = cand[i];
            dfsPerm(cand, n, rem - cand[i], path, depth + 1, out, cnt, cap);
        }
    }
}

Combo *targetSumCombinationsBrute(const int *cand, int n, int target, int *outCount) {
    int cap = 16;
    Combo *out = malloc(sizeof(Combo) * (size_t)cap);
    int path[64];
    *outCount = 0;
    dfsPerm(cand, n, target, path, 0, &out, outCount, &cap);
    qsort(out, (size_t)(*outCount), sizeof(Combo), cmpCombo);
    return out;
}`,
          rust: `use std::collections::BTreeSet;

pub fn target_sum_combinations_brute(candidates: &[i32], target: i32) -> Vec<Vec<i32>> {
    fn dfs(candidates: &[i32], rem: i32, path: &mut Vec<i32>, seen: &mut BTreeSet<Vec<i32>>) {
        if rem == 0 {
            let mut sorted = path.clone();
            sorted.sort();
            seen.insert(sorted);
            return;
        }
        for &val in candidates {
            if val <= rem {
                path.push(val);
                dfs(candidates, rem - val, path, seen);
                path.pop();
            }
        }
    }
    let mut seen = BTreeSet::new();
    let mut path = Vec::new();
    dfs(candidates, target, &mut path, &mut seen);
    seen.into_iter().collect()
}`,
        },
      },
      {
        id: "better-pick-skip",
        label: {
          bn: "পিক-অর-স্কিপ ব্যাকট্র্যাকিং",
          en: "Pick-or-Skip Backtracking",
        },
        badge: "Better",
        intuition: {
          bn: "প্রতিটি ইনডেক্সে দুটি স্পষ্ট সিদ্ধান্ত: বর্তমান সংখ্যাটি আবার নাও (ইনডেক্স একই থাকবে) অথবা একে বাদ দিয়ে পরের ইনডেক্সে যাও। এতে কোনো ডুপ্লিকেট পারমুটেশন তৈরি হয় না, তবে আউটপুট ক্যানোনিকাল করতে শেষে সর্ট করতে হয়।",
          en: "At each index choose to either pick the current candidate (staying at `idx`) or skip it (`idx + 1`). Eliminates duplicate permutations completely; sort at the end for canonical order.",
        },
        steps: [
          {
            bn: "`rem === 0` হলে বর্তমান `path` সর্ট করে ফলাফলে যোগ করুন।",
            en: "When `rem === 0`, sort a copy of `path` and push to results.",
          },
          {
            bn: "`idx === candidates.length` বা `rem < 0` হলে ফিরে যান।",
            en: "Stop if `idx === candidates.length` or `rem < 0`.",
          },
          {
            bn: "প্রথমে `candidates[idx]` নিয়ে `idx` এ রিকার্স করুন, পপ করে তারপর `idx + 1` এ রিকার্স করুন।",
            en: "Branch 1: pick `candidates[idx]` and recurse at `idx`. Backtrack, then Branch 2: skip to `idx + 1`.",
          },
        ],
        timeComplexity: "O(2^(T/M + N))",
        spaceComplexity: "O(T/M + N)",
        timeExplain: {
          bn: "কোনো ডুপ্লিকেট পারমুটেশন তৈরি হয় না, কিন্তু সাজানো না থাকায় প্রুনিং (early break) করা যায় না।",
          en: "No duplicate permutations, though unsorted input prevents early loop pruning.",
        },
        spaceExplain: {
          bn: "আউটপুট বাদে কল-স্ট্যাকের গভীরতা সর্বোচ্চ `T/M + N`।",
          en: "Auxiliary recursion stack depth is at most `T/M + N`.",
        },
        pros: {
          bn: "ডিডুপ সেট ছাড়াই সব অনন্য কম্বিনেশন তৈরি করে।",
          en: "Produces unique combinations with no deduplication set needed.",
        },
        cons: {
          bn: "বড় সংখ্যাগুলোর জন্যও অপ্রয়োজনীয় শাখা চেক করে এবং শেষে সর্ট করতে হয়।",
          en: "Still requires sorting each result and the outer list when input is unsorted.",
        },
        code: {
          js: `function compareCombos(a, b) {
  const len = Math.min(a.length, b.length);
  for (let i = 0; i < len; i++) {
    if (a[i] !== b[i]) return a[i] - b[i];
  }
  return a.length - b.length;
}

function targetSumCombinations(candidates, target) {
  const result = [];
  const path = [];

  function dfs(idx, rem) {
    if (rem === 0) {
      result.push(path.slice().sort((a, b) => a - b));
      return;
    }
    if (idx === candidates.length || rem < 0) return;

    const val = candidates[idx];
    if (val <= rem) {
      path.push(val);
      dfs(idx, rem - val);
      path.pop();
    }
    dfs(idx + 1, rem);
  }

  dfs(0, target);
  result.sort(compareCombos);
  return result;
}`,
          csharp: `public List<List<int>> TargetSumCombinations(int[] candidates, int target) {
    var result = new List<List<int>>();
    var path = new List<int>();

    void Dfs(int idx, int rem) {
        if (rem == 0) {
            var copy = new List<int>(path);
            copy.Sort();
            result.Add(copy);
            return;
        }
        if (idx == candidates.Length || rem < 0) return;

        int val = candidates[idx];
        if (val <= rem) {
            path.Add(val);
            Dfs(idx, rem - val);
            path.RemoveAt(path.Count - 1);
        }
        Dfs(idx + 1, rem);
    }

    Dfs(0, target);
    result.Sort((a, b) => {
        int len = Math.Min(a.Count, b.Count);
        for (int i = 0; i < len; i++) {
            if (a[i] != b[i]) return a[i].CompareTo(b[i]);
        }
        return a.Count.CompareTo(b.Count);
    });
    return result;
}`,
          c: `static void dfsPickSkip(const int *cand, int n, int idx, int rem,
                        int *path, int depth, Combo **out, int *cnt, int *cap) {
    if (rem == 0) {
        int *copy = malloc(sizeof(int) * (size_t)(depth > 0 ? depth : 1));
        for (int i = 0; i < depth; i++) copy[i] = path[i];
        qsort(copy, (size_t)depth, sizeof(int), cmpInt);
        if (*cnt == *cap) {
            *cap *= 2;
            *out = realloc(*out, sizeof(Combo) * (size_t)(*cap));
        }
        (*out)[(*cnt)++] = (Combo){ copy, depth };
        return;
    }
    if (idx == n || rem < 0) return;
    if (cand[idx] <= rem) {
        path[depth] = cand[idx];
        dfsPickSkip(cand, n, idx, rem - cand[idx], path, depth + 1, out, cnt, cap);
    }
    dfsPickSkip(cand, n, idx + 1, rem, path, depth, out, cnt, cap);
}`,
          rust: `pub fn target_sum_combinations_better(candidates: &[i32], target: i32) -> Vec<Vec<i32>> {
    fn dfs(cand: &[i32], idx: usize, rem: i32, path: &mut Vec<i32>, res: &mut Vec<Vec<i32>>) {
        if rem == 0 {
            let mut copy = path.clone();
            copy.sort();
            res.push(copy);
            return;
        }
        if idx == cand.len() || rem < 0 {
            return;
        }
        if cand[idx] <= rem {
            path.push(cand[idx]);
            dfs(cand, idx, rem - cand[idx], path, res);
            path.pop();
        }
        dfs(cand, idx + 1, rem, path, res);
    }
    let mut res = Vec::new();
    let mut path = Vec::new();
    dfs(candidates, 0, target, &mut path, &mut res);
    res.sort();
    res
}`,
        },
      },
      {
        id: "optimal-sorted-prune",
        label: {
          bn: "সর্টেড ব্যাকট্র্যাকিং + আর্লি প্রুনিং",
          en: "Sorted Backtracking + Early Pruning",
        },
        badge: "Optimal",
        intuition: {
          bn: "শুরুতে `candidates` একবার ছোট থেকে বড় সাজিয়ে নিই। এরপর `start` ইনডেক্স ধরে DFS চালালে প্রতিটি কম্বিনেশন আপনাআপনি ছোট থেকে বড় এবং বাইরের তালিকাও লেক্সিকোগ্রাফিক্যাল অর্ডারে তৈরি হয়। `sorted[i] > rem` হলেই `break`!",
          en: "Sort `candidates` once ascending. Backtracking from `start` with `if (val > rem) break` prunes dead subtrees immediately and guarantees every combo and the outer list are emitted in exact canonical order.",
        },
        steps: [
          {
            bn: "`candidates` এর একটি কপি নিয়ে ascending অর্ডারে সাজান।",
            en: "Copy and sort `candidates` in ascending order.",
          },
          {
            bn: "`backtrack(start, rem)` এ `rem === 0` হলে `path.slice()` সরাসরি পুশ করুন।",
            en: "In `backtrack(start, rem)`, push `path.slice()` when `rem === 0`.",
          },
          {
            bn: "`i = start` থেকে লুপ চালিয়ে `sorted[i] > rem` হলে সাথে সাথে `break` করুন।",
            en: "Loop `i` from `start` to end; immediately `break` when `sorted[i] > rem`.",
          },
          {
            bn: "`sorted[i]` পুশ করে `backtrack(i, rem - sorted[i])` কল করুন এবং ফিরে এসে পপ করুন।",
            en: "Push `sorted[i]`, recurse with `(i, rem - sorted[i])`, then pop to backtrack.",
          },
        ],
        timeComplexity: "O(N^(T/M))",
        spaceComplexity: "O(T/M)",
        timeExplain: {
          bn: "সর্টিং ও প্রুনিংয়ের ফলে `val > rem` হওয়া মাত্রই পুরো সাবট্রি বাদ পড়ে।",
          en: "Early break prunes every oversized branch immediately; sorting takes only O(N log N).",
        },
        spaceExplain: {
          bn: "আউটপুট বাদে শুধু `path` ও কল-স্ট্যাক মিলে `O(T/M)` অতিরিক্ত মেমরি লাগে।",
          en: "Only the active path and recursion stack of depth `O(T/M)` (excluding output).",
        },
        pros: {
          bn: "কোনো ডিডুপ সেট বা পোস্ট-সর্টিং লাগে না; স্বয়ংক্রিয়ভাবে ক্যানোনিকাল আউটপুট দেয়।",
          en: "Cleanest, fastest, zero deduplication overhead, and naturally canonical output.",
        },
        cons: {
          bn: "খুব বড় `target` ও ছোট `candidates` (যেমন `1`) থাকলে আউটপুট সাইজ নিজেই সূচকীয় হতে পারে।",
          en: "Output size itself is inherently exponential for large targets with small candidates.",
        },
        code: {
          js: `function targetSumCombinations(candidates, target) {
  const sorted = candidates.slice().sort((a, b) => a - b);
  const result = [];
  const path = [];

  function backtrack(start, rem) {
    if (rem === 0) {
      result.push(path.slice());
      return;
    }
    for (let i = start; i < sorted.length; i++) {
      const val = sorted[i];
      if (val > rem) break;
      path.push(val);
      backtrack(i, rem - val);
      path.pop();
    }
  }

  backtrack(0, target);
  return result;
}`,
          csharp: `public List<List<int>> TargetSumCombinations(int[] candidates, int target) {
    var sorted = (int[])candidates.Clone();
    Array.Sort(sorted);
    var result = new List<List<int>>();
    var path = new List<int>();

    void Backtrack(int start, int rem) {
        if (rem == 0) {
            result.Add(new List<int>(path));
            return;
        }
        for (int i = start; i < sorted.Length; i++) {
            int val = sorted[i];
            if (val > rem) break;
            path.Add(val);
            Backtrack(i, rem - val);
            path.RemoveAt(path.Count - 1);
        }
    }

    Backtrack(0, target);
    return result;
}`,
          c: `static void backtrackSorted(const int *sorted, int n, int start, int rem,
                            int *path, int depth, Combo **out, int *cnt, int *cap) {
    if (rem == 0) {
        int *copy = malloc(sizeof(int) * (size_t)(depth > 0 ? depth : 1));
        for (int i = 0; i < depth; i++) copy[i] = path[i];
        if (*cnt == *cap) {
            *cap *= 2;
            *out = realloc(*out, sizeof(Combo) * (size_t)(*cap));
        }
        (*out)[(*cnt)++] = (Combo){ copy, depth };
        return;
    }
    for (int i = start; i < n; i++) {
        if (sorted[i] > rem) break;
        path[depth] = sorted[i];
        backtrackSorted(sorted, n, i, rem - sorted[i], path, depth + 1, out, cnt, cap);
    }
}

Combo *targetSumCombinations(const int *candidates, int n, int target, int *outCount) {
    int *sorted = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) sorted[i] = candidates[i];
    qsort(sorted, (size_t)n, sizeof(int), cmpInt);
    int cap = 16;
    Combo *out = malloc(sizeof(Combo) * (size_t)cap);
    int path[64];
    *outCount = 0;
    backtrackSorted(sorted, n, 0, target, path, 0, &out, outCount, &cap);
    free(sorted);
    return out;
}`,
          rust: `pub fn target_sum_combinations(candidates: &[i32], target: i32) -> Vec<Vec<i32>> {
    fn backtrack(sorted: &[i32], start: usize, rem: i32, path: &mut Vec<i32>, res: &mut Vec<Vec<i32>>) {
        if rem == 0 {
            res.push(path.clone());
            return;
        }
        for i in start..sorted.len() {
            let val = sorted[i];
            if val > rem {
                break;
            }
            path.push(val);
            backtrack(sorted, i, rem - val, path, res);
            path.pop();
        }
    }
    let mut sorted = candidates.to_vec();
    sorted.sort();
    let mut res = Vec::new();
    let mut path = Vec::new();
    backtrack(&sorted, 0, target, &mut path, &mut res);
    res
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "ইনপুট একবার সাজিয়ে `start` ইনডেক্স ও `val > rem` ব্রেকসহ ব্যাকট্র্যাকিং করুন — এটাই সবচেয়ে পরিষ্কার, দ্রুত ও স্বয়ংক্রিয় ক্যানোনিকাল সমাধান।",
        en: "Sort once up front and backtrack with a `start` index plus early `break` when `val > rem` for optimal pruning and automatic canonical ordering.",
      },
      rows: [
        {
          label: "Perms + Set Dedupe",
          time: "O(N^(T/M) * K log K)",
          space: "O(R * K + T/M)",
          bestWhen: { bn: "শুধু ধারণা বোঝার জন্য", en: "Understanding duplicates" },
          verdict: { bn: "অদক্ষ", en: "Too slow" },
        },
        {
          label: "Pick-or-Skip",
          time: "O(2^(T/M + N))",
          space: "O(T/M + N)",
          bestWhen: { bn: "সিম্পল ডিসিশন ট্রি", en: "Simple binary branching" },
          verdict: { bn: "ভালো", en: "Good" },
        },
        {
          label: "Sorted + Early Break",
          time: "O(N^(T/M))",
          space: "O(T/M)",
          bestWhen: { bn: "সব প্রোডাকশন ও ইন্টারভিউ কেস", en: "All interviews & prod" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "`result.push(path)` লিখলে রেফারেন্স পুশ হয়ে যায়; পরে `path.pop()` করলে রেজাল্টের ভেতরের অ্যারে ফাঁকা হয়ে যাবে — সবসময় `path.slice()` পুশ করুন।",
        en: "Pushing `path` directly stores a mutable reference that ends up empty after popping; always push a snapshot (`path.slice()`).",
      },
      {
        bn: "রিকার্সনে `i + 1` পাঠালে প্রতিটি সংখ্যা কেবল একবার ব্যবহার করা যাবে, আর `0` পাঠালে ডুপ্লিকেট পারমুটেশন তৈরি হবে — সঠিক মান হলো `i`।",
        en: "Recursing with `i + 1` forbids reuse while passing `0` emits duplicate permutations; pass `i`.",
      },
      {
        bn: "ইনপুট `candidates` আগে থেকে সাজানো নাও থাকতে পারে — ক্যানোনিকাল অর্ডারের জন্য শুরুতেই কপি করে সর্ট করুন।",
        en: "Do not assume `candidates` is pre-sorted; sort a copy ascending first for canonical output and safe `break` pruning.",
      },
    ],
    entryFn: "targetSumCombinations",
    starterCode: {
      js: `function targetSumCombinations(candidates, target) {
  // candidates: distinct positive integers (unlimited reuse allowed)
  // Return unique combinations summing to target:
  // each combo sorted ascending, outer array sorted lexicographically.
  return [];
}`,
      csharp: `public class Solution {
    public List<List<int>> TargetSumCombinations(int[] candidates, int target) {
        return new List<List<int>>();
    }
}`,
      c: `/* Return dynamic array of Combo structs; each combo sorted ascending. */`,
      rust: `pub fn target_sum_combinations(candidates: &[i32], target: i32) -> Vec<Vec<i32>> {
    Vec::new()
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: "[2, 3, 6, 7], 7",
        argsJson: "[[2, 3, 6, 7], 7]",
        expectedJson: "[[2,2,3],[7]]",
      },
      {
        id: "t2",
        inputDisplay: "[5, 2, 3], 8",
        argsJson: "[[5, 2, 3], 8]",
        expectedJson: "[[2,2,2,2],[2,3,3],[3,5]]",
        explanation: {
          bn: "অগোছালো ইনপুটেও ক্যানোনিকাল অর্ডার বজায় রাখতে হবে।",
          en: "Ensures canonical sorting even when input is unsorted.",
        },
      },
      {
        id: "t3",
        inputDisplay: "[4, 7], 3",
        argsJson: "[[4, 7], 3]",
        expectedJson: "[]",
        explanation: { bn: "কোনো কম্বিনেশন সম্ভব নয়।", en: "No valid combination exists." },
      },
      {
        id: "t4",
        inputDisplay: "[3, 5, 2], 0",
        argsJson: "[[3, 5, 2], 0]",
        expectedJson: "[[]]",
        explanation: {
          bn: "`target === 0` হলে একটি ফাঁকা কম্বিনেশন `[[]]`।",
          en: "Edge case: target 0 yields one empty combination `[[]]`.",
        },
      },
      {
        id: "t5",
        inputDisplay: "[3, 1, 2], 4",
        argsJson: "[[3, 1, 2], 4]",
        expectedJson: "[[1,1,1,1],[1,1,2],[1,3],[2,2]]",
      },
    ],
    relatedLessonSlug: "problem-solving-big-o",
  },
  {
    slug: "grid-word-trace",
    number: 38,
    patternId: "backtracking",
    difficulty: "Medium",
    rating: 1450,
    title: {
      bn: "গ্রিড ওয়ার্ড ট্রেস",
      en: "Grid Word Trace",
    },
    summary: {
      bn: "2D অক্ষর গ্রিডে একই সেল দুবার ব্যবহার না করে ৪-দিকের সংলগ্ন পথে `word` তৈরি করা যায় কি না যাচাই করুন।",
      en: "Check whether a target `word` can be traced across a 2D character board using 4-directional moves without revisiting any cell.",
    },
    statement: [
      {
        bn: "একটি `m x n` অক্ষর গ্রিড `board` এবং একটি স্ট্রিং `word` দেওয়া হবে। পাশাপাশি (উপর, নিচ, বাম, ডান) সেলগুলোতে হেঁটে ঠিক `word` তৈরি করা যায় কি না তা `true`/`false` রিটার্ন করুন।",
        en: "Given an `m x n` grid of characters `board` and a string `word`, return `true` if `word` exists in the grid as a 4-directionally adjacent path (up, down, left, right).",
      },
      {
        bn: "একই পথের ভেতরে কোনো একটি সেল একবারের বেশি ব্যবহার করা যাবে না। ম্যাচিং কেস-সেন্সিটিভ।",
        en: "The same grid cell may not be used more than once in the same path. Character matching is case-sensitive.",
      },
    ],
    examples: [
      {
        input: 'board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCCED"',
        output: "true",
        explanation: {
          bn: "`(0,0)A -> (0,1)B -> (0,2)C -> (1,2)C -> (2,2)E -> (2,1)D` পথে কোনো সেল রিপিট হয়নি।",
          en: "Path `(0,0)A -> (0,1)B -> (0,2)C -> (1,2)C -> (2,2)E -> (2,1)D` visits distinct cells.",
        },
      },
      {
        input: 'board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCB"',
        output: "false",
        explanation: {
          bn: "`A->B->C` এর পর পুনরায় `B` এ ফেরা যাবে না, তাই `false`।",
          en: "After `A->B->C`, cell `B` is already used in the active path and cannot be revisited.",
        },
      },
    ],
    constraints: [
      "1 <= board.length, board[i].length <= 6",
      "1 <= word.length <= 15",
      "board cells and word contain single English letters",
      "4-directional adjacency only (no diagonals)",
    ],
    hints: [
      {
        bn: "গ্রিডের প্রতিটি সেল যেখানকার অক্ষর `word[0]`, সেখান থেকে DFS ব্যাকট্র্যাকিং শুরু করুন।",
        en: "Launch backtracking DFS from every cell whose character matches `word[0]`.",
      },
      {
        bn: "অতিরিক্ত `visited` ম্যাট্রিক্সের বদলে বর্তমান সেলে সাময়িকভাবে `'#'` বসিয়ে রিকার্স শেষে আসল অক্ষর ফিরিয়ে দিন।",
        en: "Instead of allocating a separate visited matrix, temporarily overwrite `board[r][c]` with `'#'` and restore it on backtrack.",
      },
      {
        bn: "প্রথমে বোর্ড ও ওয়ার্ডের অক্ষর ফ্রিকোয়েন্সি মিলিয়ে নিন এবং `word[0]`-এর চেয়ে `word[last]` বিরল হলে `word` উল্টে সার্চ করুন!",
        en: "Pre-check character counts and reverse `word` if its last character occurs less often on the board than its first character!",
      },
    ],
    breakdown: [
      {
        bn: "প্রতিটি সেলকে সম্ভাব্য শুরুর বিন্দু ধরে ৪টি দিকে রিকার্সিভ অনুসন্ধান চালান।",
        en: "Treat every matching cell as a start node and explore up, down, left, and right recursively.",
      },
      {
        bn: "একই সেলে ফিরে আসা আটকাতে `visited` স্টেট চালু করুন এবং ব্যাকট্র্যাক করার সময় অবশ্যই সেটি রিস্টোর করুন।",
        en: "Guard against revisiting cells on the current path, and always restore the cell state before returning.",
      },
      {
        bn: "সঠিকতা যাচাই করুন: `idx === word.length - 1` হলে ও অক্ষর মিললে সাথে সাথে `true` রিটার্ন করুন।",
        en: "Terminate early with `true` the moment the last character index matches.",
      },
      {
        bn: "পারফরম্যান্স উন্নত করুন: পর্যাপ্ত অক্ষর না থাকলে শুরুর আগেই `false` রিটার্ন করুন এবং বিরল প্রান্ত থেকে DFS শুরু করুন।",
        en: "Prune impossible words with a frequency check and start DFS from the rarer endpoint of `word`.",
      },
    ],
    approaches: [
      {
        id: "brute-visited-set",
        label: {
          bn: "DFS + আলাদা Visited Set",
          en: "DFS with Visited Set",
        },
        badge: "Brute Force",
        intuition: {
          bn: "প্রতিটি শুরুর সেল থেকে DFS চালাই এবং বর্তমান পথের সেলগুলো `\"r,c\"` স্ট্রিং কী হিসেবে একটি `Set`-এ রাখি। ইনপুট বোর্ড অপরিবর্তিত থাকে কিন্তু স্ট্রিং হ্যাশিংয়ের ওভারহেড বেশি।",
          en: "Run DFS using a `Set` of coordinate keys (`\"r,c\"`) to track active cells. Keeps the board immutable but pays extra allocation and hashing cost per step.",
        },
        steps: [
          {
            bn: "বোর্ডের প্রতিটি `(r, c)` থেকে `dfs(r, c, 0, new Set())` ডাকুন।",
            en: "Iterate every `(r, c)` cell and call `dfs(r, c, 0)`.",
          },
          {
            bn: "বাউন্ডারি, অক্ষর মিল এবং কী `visited`-এ আছে কি না চেক করুন।",
            en: "Check bounds, character equality, and whether the coordinate key is already in `visited`.",
          },
          {
            bn: "কী যোগ করে ৪ দিকে রিকার্স করুন; শেষে কী মুছে ফেলুন।",
            en: "Add the key, recurse in 4 directions, and delete the key when backtracking.",
          },
        ],
        timeComplexity: "O(R * C * 3^L)",
        spaceComplexity: "O(L)",
        timeExplain: {
          bn: "প্রথম ধাপে ৪ দিক ও পরের প্রতিটি ধাপে সর্বোচ্চ ৩ দিক (পূর্ববর্তী সেল বাদে), তবে সেট হ্যাশিং ধীর।",
          en: "Each step branches up to 3 ways after the first, with constant-factor overhead from string keys.",
        },
        spaceExplain: {
          bn: "`visited` সেট ও কল-স্ট্যাকের গভীরতা সর্বোচ্চ ওয়ার্ডের দৈর্ঘ্য `L`।",
          en: "The `visited` set and call stack both hold at most `L` entries.",
        },
        pros: {
          bn: "ইনপুট `board` কখনো পরিবর্তন হয় না।",
          en: "Does not mutate the input `board` at all.",
        },
        cons: {
          bn: "প্রতিটি রিকার্সিভ কলে স্ট্রিং কনক্যাট ও হ্যাশ লুকআপ বেশ ধীর।",
          en: "String allocation and hashing on every recursive call hurts performance.",
        },
        code: {
          js: `function gridWordExists(board, word) {
  const rows = board.length;
  const cols = board[0].length;
  const visited = new Set();
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];

  function dfs(r, c, idx) {
    if (r < 0 || r >= rows || c < 0 || c >= cols) return false;
    if (board[r][c] !== word[idx]) return false;
    const key = r + "," + c;
    if (visited.has(key)) return false;
    if (idx === word.length - 1) return true;

    visited.add(key);
    for (let d = 0; d < 4; d++) {
      if (dfs(r + dirs[d][0], c + dirs[d][1], idx + 1)) {
        visited.delete(key);
        return true;
      }
    }
    visited.delete(key);
    return false;
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (board[r][c] === word[0] && dfs(r, c, 0)) return true;
    }
  }
  return false;
}`,
          csharp: `public class Solution {
    public bool GridWordExists(char[][] board, string word) {
        int rows = board.Length, cols = board[0].Length;
        var visited = new HashSet<(int, int)>();
        int[] dr = { 1, -1, 0, 0 };
        int[] dc = { 0, 0, 1, -1 };

        bool Dfs(int r, int c, int idx) {
            if (r < 0 || r >= rows || c < 0 || c >= cols) return false;
            if (board[r][c] != word[idx] || !visited.Add((r, c))) return false;
            if (idx == word.Length - 1) {
                visited.Remove((r, c));
                return true;
            }
            for (int d = 0; d < 4; d++) {
                if (Dfs(r + dr[d], c + dc[d], idx + 1)) {
                    visited.Remove((r, c));
                    return true;
                }
            }
            visited.Remove((r, c));
            return false;
        }

        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (board[r][c] == word[0] && Dfs(r, c, 0)) return true;
            }
        }
        return false;
    }
}`,
          c: `#include <stdbool.h>
#include <string.h>

static bool dfsVis(char **board, int rows, int cols, bool *vis,
                   int r, int c, const char *word, int idx, int len) {
    if (r < 0 || r >= rows || c < 0 || c >= cols) return false;
    if (vis[r * cols + c] || board[r][c] != word[idx]) return false;
    if (idx == len - 1) return true;
    vis[r * cols + c] = true;
    bool found = dfsVis(board, rows, cols, vis, r + 1, c, word, idx + 1, len) ||
                 dfsVis(board, rows, cols, vis, r - 1, c, word, idx + 1, len) ||
                 dfsVis(board, rows, cols, vis, r, c + 1, word, idx + 1, len) ||
                 dfsVis(board, rows, cols, vis, r, c - 1, word, idx + 1, len);
    vis[r * cols + c] = false;
    return found;
}

bool gridWordExistsVis(char **board, int rows, int cols, const char *word) {
    bool vis[64] = { false };
    int len = (int)strlen(word);
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (board[r][c] == word[0] && dfsVis(board, rows, cols, vis, r, c, word, 0, len)) {
                return true;
            }
        }
    }
    return false;
}`,
          rust: `use std::collections::HashSet;

pub fn grid_word_exists_set(board: &[Vec<char>], word: &str) -> bool {
    fn dfs(
        board: &[Vec<char>],
        r: isize,
        c: isize,
        chars: &[char],
        idx: usize,
        vis: &mut HashSet<(isize, isize)>,
    ) -> bool {
        let rows = board.len() as isize;
        let cols = board[0].len() as isize;
        if r < 0 || r >= rows || c < 0 || c >= cols {
            return false;
        }
        if board[r as usize][c as usize] != chars[idx] || !vis.insert((r, c)) {
            return false;
        }
        if idx == chars.len() - 1 {
            vis.remove(&(r, c));
            return true;
        }
        let ok = dfs(board, r + 1, c, chars, idx + 1, vis)
            || dfs(board, r - 1, c, chars, idx + 1, vis)
            || dfs(board, r, c + 1, chars, idx + 1, vis)
            || dfs(board, r, c - 1, chars, idx + 1, vis);
        vis.remove(&(r, c));
        ok
    }

    let chars: Vec<char> = word.chars().collect();
    let mut vis = HashSet::new();
    for r in 0..board.len() {
        for c in 0..board[0].len() {
            if board[r][c] == chars[0] && dfs(board, r as isize, c as isize, &chars, 0, &mut vis) {
                return true;
            }
        }
    }
    false
}`,
        },
      },
      {
        id: "better-inplace-mark",
        label: {
          bn: "ইন-প্লেস মার্কার ব্যাকট্র্যাকিং",
          en: "In-Place Marker Backtracking",
        },
        badge: "Better",
        intuition: {
          bn: "আলাদা `visited` সেটের পরিবর্তে যে সেলটি ঘুরে এলাম তার অক্ষরটি সাময়িকভাবে `'#'` দিয়ে ঢেকে রাখি এবং ফেরার সময় আসল অক্ষর ফিরিয়ে দিই। এতে কোনো হ্যাশিং বা অতিরিক্ত অ্যারে লাগে না।",
          en: "Temporarily replace `board[r][c]` with a sentinel `'#'` while exploring neighbors, then restore the original character before returning. Zero hashing or extra visited storage.",
        },
        steps: [
          {
            bn: "অক্ষর মিললে `saved = board[r][c]` সংরক্ষণ করে `board[r][c] = '#'` বসান।",
            en: "On match, save `board[r][c]` and mark it `'#'`.",
          },
          {
            bn: "৪ দিকে `idx + 1` এর জন্য DFS চালান।",
            en: "Recurse in all 4 directions for `idx + 1`.",
          },
          {
            bn: "`true` বা `false` রিটার্ন করার আগেই `board[r][c] = saved` রিস্টোর করুন।",
            en: "Always restore `board[r][c] = saved` before returning either `true` or `false`.",
          },
        ],
        timeComplexity: "O(R * C * 3^L)",
        spaceComplexity: "O(L)",
        timeExplain: {
          bn: "হ্যাশ সেটের ওভারহেড বাদ পড়ায় প্রতি ধাপ সরাসরি O(1) অ্যারে অ্যাক্সেসে চলে।",
          en: "Direct array access removes all hashing overhead per recursive step.",
        },
        spaceExplain: {
          bn: "কেবল রিকার্সন কল-স্ট্যাকের জন্য `O(L)` স্পেস।",
          en: "Only the recursion call stack uses `O(L)` memory.",
        },
        pros: {
          bn: "সংক্ষিপ্ত, দ্রুত এবং অতিরিক্ত `visited` মেমরি শূন্য।",
          en: "Concise, cache-friendly, and needs zero extra visited memory.",
        },
        cons: {
          bn: "থ্রেড-সেফ নয় এবং রিটার্ন করার আগে রিস্টোর করতে ভুললে বোর্ড নষ্ট হয়ে যাবে।",
          en: "Mutates the board temporarily; not thread-safe without cloning.",
        },
        code: {
          js: `function gridWordExists(board, word) {
  const rows = board.length;
  const cols = board[0].length;

  function dfs(r, c, idx) {
    if (r < 0 || r >= rows || c < 0 || c >= cols) return false;
    if (board[r][c] !== word[idx]) return false;
    if (idx === word.length - 1) return true;

    const saved = board[r][c];
    board[r][c] = "#";
    const found =
      dfs(r + 1, c, idx + 1) ||
      dfs(r - 1, c, idx + 1) ||
      dfs(r, c + 1, idx + 1) ||
      dfs(r, c - 1, idx + 1);
    board[r][c] = saved;
    return found;
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (board[r][c] === word[0] && dfs(r, c, 0)) return true;
    }
  }
  return false;
}`,
          csharp: `public bool GridWordExists(char[][] board, string word) {
    int rows = board.Length, cols = board[0].Length;

    bool Dfs(int r, int c, int idx) {
        if (r < 0 || r >= rows || c < 0 || c >= cols) return false;
        if (board[r][c] != word[idx]) return false;
        if (idx == word.Length - 1) return true;

        char saved = board[r][c];
        board[r][c] = '#';
        bool found =
            Dfs(r + 1, c, idx + 1) ||
            Dfs(r - 1, c, idx + 1) ||
            Dfs(r, c + 1, idx + 1) ||
            Dfs(r, c - 1, idx + 1);
        board[r][c] = saved;
        return found;
    }

    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (board[r][c] == word[0] && Dfs(r, c, 0)) return true;
        }
    }
    return false;
}`,
          c: `static bool dfsMark(char **board, int rows, int cols, int r, int c,
                    const char *word, int idx, int len) {
    if (r < 0 || r >= rows || c < 0 || c >= cols) return false;
    if (board[r][c] != word[idx]) return false;
    if (idx == len - 1) return true;
    char saved = board[r][c];
    board[r][c] = '#';
    bool found = dfsMark(board, rows, cols, r + 1, c, word, idx + 1, len) ||
                 dfsMark(board, rows, cols, r - 1, c, word, idx + 1, len) ||
                 dfsMark(board, rows, cols, r, c + 1, word, idx + 1, len) ||
                 dfsMark(board, rows, cols, r, c - 1, word, idx + 1, len);
    board[r][c] = saved;
    return found;
}`,
          rust: `pub fn grid_word_exists_mark(board: &mut [Vec<char>], word: &str) -> bool {
    fn dfs(board: &mut [Vec<char>], r: isize, c: isize, chars: &[char], idx: usize) -> bool {
        let rows = board.len() as isize;
        let cols = board[0].len() as isize;
        if r < 0 || r >= rows || c < 0 || c >= cols {
            return false;
        }
        let (ru, cu) = (r as usize, c as usize);
        if board[ru][cu] != chars[idx] {
            return false;
        }
        if idx == chars.len() - 1 {
            return true;
        }
        let saved = board[ru][cu];
        board[ru][cu] = '#';
        let found = dfs(board, r + 1, c, chars, idx + 1)
            || dfs(board, r - 1, c, chars, idx + 1)
            || dfs(board, r, c + 1, chars, idx + 1)
            || dfs(board, r, c - 1, chars, idx + 1);
        board[ru][cu] = saved;
        found
    }

    let chars: Vec<char> = word.chars().collect();
    for r in 0..board.len() {
        for c in 0..board[0].len() {
            if board[r][c] == chars[0] && dfs(board, r as isize, c as isize, &chars, 0) {
                return true;
            }
        }
    }
    false
}`,
        },
      },
      {
        id: "optimal-pruned-backtrack",
        label: {
          bn: "ফ্রিকোয়েন্সি প্রুনিং + বিরল প্রান্ত রিভার্সাল",
          en: "Frequency Pruning + Rarer-End Reversal",
        },
        badge: "Optimal",
        intuition: {
          bn: "বোর্ডে কোনো অক্ষরের সংখ্যা `word`-এর প্রয়োজনের চেয়ে কম হলে শুরুতেই `false` রিটার্ন করি। তাছাড়া `word[0]` যদি শেষের অক্ষরের চেয়ে বোর্ডে বেশি বার থাকে, তবে `word` উল্টে বিরল প্রান্ত থেকে সার্চ শুরু করলে ব্রাঞ্চিং ফ্যাক্টর ব্যাপকভাবে কমে যায়!",
          en: "First verify the board has enough of every character in `word`. Then, if `word[0]` appears more frequently than `word[last]`, reverse `word` so backtracking starts from the rarer endpoint and dramatically prunes the search tree.",
        },
        steps: [
          {
            bn: "`board`-এর সব অক্ষরের ফ্রিকোয়েন্সি গণনা করুন।",
            en: "Count character frequencies across `board`.",
          },
          {
            bn: "`word`-এর কোনো অক্ষরের ঘাটতি থাকলেই `false` রিটার্ন করুন।",
            en: "If any character required by `word` exceeds its board count, return `false` immediately.",
          },
          {
            bn: "`freq[first] > freq[last]` হলে `word` রিভার্স করুন।",
            en: "Reverse `word` if its first character is more common on the board than its last.",
          },
          {
            bn: "ইন-প্লেস `'#'` মার্কার দিয়ে ব্যাকট্র্যাকিং DFS চালান।",
            en: "Run in-place `'#'` marker backtracking DFS.",
          },
        ],
        timeComplexity: "O(R * C * 3^L)",
        spaceComplexity: "O(L)",
        timeExplain: {
          bn: "অসম্ভব কেসগুলো O(R*C + L) সময়েই বাদ পড়ে এবং বিরল প্রান্ত রিভার্সাল বাস্তবে অনেক গুণ দ্রুত।",
          en: "Same worst-case bound, but eliminates impossible queries in O(R*C + L) and slashes branching in practice.",
        },
        spaceExplain: {
          bn: "ফ্রিকোয়েন্সি ম্যাপের আকার ধ্রুবক (অ্যালফাবেট সাইজ), আর কল-স্ট্যাক `O(L)`।",
          en: "Frequency map is bounded by alphabet size; recursion stack is `O(L)`.",
        },
        pros: {
          bn: "কঠিন রিপিটেড-ক্যারেক্টার বোর্ডে (যেমন `AAA...AB`) বিশাল স্পিডআপ দেয়।",
          en: "Crushes adversarial repeated-character boards like `AAAA...AB`.",
        },
        cons: {
          bn: "অতিরিক্ত ২০ লাইন প্রি-প্রসেসিং কোড লিখতে হয়।",
          en: "Slightly more setup code before starting DFS.",
        },
        code: {
          js: `function gridWordExists(board, word) {
  const rows = board.length;
  const cols = board[0].length;
  if (word.length > rows * cols) return false;

  const boardCount = new Map();
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const ch = board[r][c];
      boardCount.set(ch, (boardCount.get(ch) || 0) + 1);
    }
  }

  const wordCount = new Map();
  for (let i = 0; i < word.length; i++) {
    const ch = word[i];
    const next = (wordCount.get(ch) || 0) + 1;
    if (next > (boardCount.get(ch) || 0)) return false;
    wordCount.set(ch, next);
  }

  let target = word;
  const firstCount = boardCount.get(word[0]) || 0;
  const lastCount = boardCount.get(word[word.length - 1]) || 0;
  if (firstCount > lastCount) {
    target = word.split("").reverse().join("");
  }

  function dfs(r, c, idx) {
    if (r < 0 || r >= rows || c < 0 || c >= cols) return false;
    if (board[r][c] !== target[idx]) return false;
    if (idx === target.length - 1) return true;

    const saved = board[r][c];
    board[r][c] = "#";
    const found =
      dfs(r + 1, c, idx + 1) ||
      dfs(r - 1, c, idx + 1) ||
      dfs(r, c + 1, idx + 1) ||
      dfs(r, c - 1, idx + 1);
    board[r][c] = saved;
    return found;
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (board[r][c] === target[0] && dfs(r, c, 0)) return true;
    }
  }
  return false;
}`,
          csharp: `public bool GridWordExists(char[][] board, string word) {
    int rows = board.Length, cols = board[0].Length;
    if (word.Length > rows * cols) return false;

    var boardFreq = new int[128];
    for (int r = 0; r < rows; r++)
        for (int c = 0; c < cols; c++)
            boardFreq[board[r][c]]++;

    var wordFreq = new int[128];
    foreach (char ch in word) {
        if (++wordFreq[ch] > boardFreq[ch]) return false;
    }

    char[] chars = word.ToCharArray();
    if (boardFreq[chars[0]] > boardFreq[chars[^1]]) {
        Array.Reverse(chars);
    }

    bool Dfs(int r, int c, int idx) {
        if (r < 0 || r >= rows || c < 0 || c >= cols) return false;
        if (board[r][c] != chars[idx]) return false;
        if (idx == chars.Length - 1) return true;

        char saved = board[r][c];
        board[r][c] = '#';
        bool found =
            Dfs(r + 1, c, idx + 1) ||
            Dfs(r - 1, c, idx + 1) ||
            Dfs(r, c + 1, idx + 1) ||
            Dfs(r, c - 1, idx + 1);
        board[r][c] = saved;
        return found;
    }

    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (board[r][c] == chars[0] && Dfs(r, c, 0)) return true;
        }
    }
    return false;
}`,
          c: `bool gridWordExists(char **board, int rows, int cols, const char *word) {
    int len = (int)strlen(word);
    if (len > rows * cols) return false;

    int boardFreq[128] = { 0 };
    for (int r = 0; r < rows; r++)
        for (int c = 0; c < cols; c++)
            boardFreq[(unsigned char)board[r][c]]++;

    int wordFreq[128] = { 0 };
    for (int i = 0; i < len; i++) {
        unsigned char ch = (unsigned char)word[i];
        if (++wordFreq[ch] > boardFreq[ch]) return false;
    }

    char target[32];
    if (boardFreq[(unsigned char)word[0]] > boardFreq[(unsigned char)word[len - 1]]) {
        for (int i = 0; i < len; i++) target[i] = word[len - 1 - i];
    } else {
        for (int i = 0; i < len; i++) target[i] = word[i];
    }
    target[len] = '\\0';

    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (board[r][c] == target[0] && dfsMark(board, rows, cols, r, c, target, 0, len)) {
                return true;
            }
        }
    }
    return false;
}`,
          rust: `pub fn grid_word_exists(board: &mut [Vec<char>], word: &str) -> bool {
    let rows = board.len();
    let cols = board[0].len();
    let mut chars: Vec<char> = word.chars().collect();
    if chars.len() > rows * cols {
        return false;
    }

    let mut board_freq = [0usize; 128];
    for row in board.iter() {
        for &ch in row {
            board_freq[ch as usize] += 1;
        }
    }
    let mut word_freq = [0usize; 128];
    for &ch in &chars {
        let k = ch as usize;
        word_freq[k] += 1;
        if word_freq[k] > board_freq[k] {
            return false;
        }
    }
    if board_freq[chars[0] as usize] > board_freq[*chars.last().unwrap() as usize] {
        chars.reverse();
    }

    fn dfs(board: &mut [Vec<char>], r: isize, c: isize, chars: &[char], idx: usize) -> bool {
        let rows = board.len() as isize;
        let cols = board[0].len() as isize;
        if r < 0 || r >= rows || c < 0 || c >= cols {
            return false;
        }
        let (ru, cu) = (r as usize, c as usize);
        if board[ru][cu] != chars[idx] {
            return false;
        }
        if idx == chars.len() - 1 {
            return true;
        }
        let saved = board[ru][cu];
        board[ru][cu] = '#';
        let found = dfs(board, r + 1, c, chars, idx + 1)
            || dfs(board, r - 1, c, chars, idx + 1)
            || dfs(board, r, c + 1, chars, idx + 1)
            || dfs(board, r, c - 1, chars, idx + 1);
        board[ru][cu] = saved;
        found
    }

    for r in 0..rows {
        for c in 0..cols {
            if board[r][c] == chars[0] && dfs(board, r as isize, c as isize, &chars, 0) {
                return true;
            }
        }
    }
    false
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "ইন-প্লেস `'#'` মার্কারের সাথে ফ্রিকোয়েন্সি প্রুনিং ও বিরল প্রান্ত থেকে শুরু করার কৌশল যুক্ত করলেই গ্রিড ওয়ার্ড সার্চ সবচেয়ে দ্রুত চলে।",
        en: "Combine in-place `'#'` marking with frequency pruning and rarer-end reversal for peak real-world performance.",
      },
      rows: [
        {
          label: "DFS + Visited Set",
          time: "O(R*C*3^L)",
          space: "O(L)",
          bestWhen: { bn: "বোর্ড অপরিবর্তনীয় রাখা জরুরি", en: "Immutable input required" },
          verdict: { bn: "ধীর ওভারহেড", en: "High overhead" },
        },
        {
          label: "In-Place Marker DFS",
          time: "O(R*C*3^L)",
          space: "O(L)",
          bestWhen: { bn: "সাধারণ ইন্টারভিউ সমাধান", en: "Clean standard answer" },
          verdict: { bn: "ভালো", en: "Good" },
        },
        {
          label: "Pruned + Reversed End",
          time: "O(R*C*3^L)",
          space: "O(L)",
          bestWhen: { bn: "বড় ও রিপিটেড-লেটার গ্রিড", en: "Adversarial / large grids" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "কোনো শাখা থেকে `true` পাওয়ার পরও `board[r][c] = saved` রিস্টোর করতে ভুললে কলারের ইনপুট বোর্ড নষ্ট হয়ে যাবে।",
        en: "Always restore `board[r][c]` even on successful return paths so the caller's board stays intact.",
      },
      {
        bn: "`word.length === 1` হলে বেস কেস `idx === word.length - 1` প্রথম সেলেই `true` দেয়; ভুল করে `idx === word.length` লিখলে ৪ দিকে অতিরিক্ত কল হবে এবং ১×১ বোর্ডে বাউন্ডারি চেক ঠিক থাকতে হবে।",
        en: "Check `idx === word.length - 1` after matching the current character so single-cell boards succeed immediately.",
      },
    ],
    entryFn: "gridWordExists",
    starterCode: {
      js: `function gridWordExists(board, word) {
  // Return true if word exists via 4-directional non-revisiting path
  return false;
}`,
      csharp: `public class Solution {
    public bool GridWordExists(char[][] board, string word) {
        return false;
    }
}`,
      c: `#include <stdbool.h>

bool gridWordExists(char **board, int rows, int cols, const char *word) {
    return false;
}`,
      rust: `pub fn grid_word_exists(board: &mut [Vec<char>], word: &str) -> bool {
    false
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: '[["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], "ABCCED"',
        argsJson: '[[["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], "ABCCED"]',
        expectedJson: "true",
      },
      {
        id: "t2",
        inputDisplay: '[["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], "SEE"',
        argsJson: '[[["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], "SEE"]',
        expectedJson: "true",
      },
      {
        id: "t3",
        inputDisplay: '[["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], "ABCB"',
        argsJson: '[[["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], "ABCB"]',
        expectedJson: "false",
        explanation: {
          bn: "একই সেল `B` দ্বিতীয়বার ব্যবহার করা যাবে না।",
          en: "Cannot revisit cell `B` within the same path.",
        },
      },
      {
        id: "t4",
        inputDisplay: '[["A"]], "A"',
        argsJson: '[[["A"]], "A"]',
        expectedJson: "true",
        explanation: { bn: "১×১ গ্রিড এজ কেস।", en: "Single-cell grid match edge case." },
      },
      {
        id: "t5",
        inputDisplay: '[["A","B"],["C","D"]], "ABCD"',
        argsJson: '[[["A","B"],["C","D"]], "ABCD"]',
        expectedJson: "false",
        explanation: {
          bn: "ডায়াগোনাল চলাচল নিষিদ্ধ (`B` থেকে `C` যাওয়া যাবে না)।",
          en: "Diagonal moves are forbidden (`B` cannot reach `C`).",
        },
      },
    ],
    relatedLessonSlug: "graphs-bfs-dfs",
  },
  {
    slug: "course-prerequisite-order",
    number: 39,
    patternId: "graphs",
    difficulty: "Medium",
    rating: 1450,
    title: {
      bn: "কোর্স প্রিরিকুইজিট অর্ডার",
      en: "Course Prerequisite Order",
    },
    summary: {
      bn: "`numCourses` টি কোর্স ও প্রিরিকুইজিট জোড়া `[a, b]` (`b` আগে `a` পরে) দেওয়া হলে কোনো সাইকেল ছাড়া সব কোর্স শেষ করা সম্ভব কি না নির্ণয় করুন।",
      en: "Given `numCourses` and prerequisites `[a, b]` (`b` must precede `a`), determine whether all courses can be completed (no directed cycle).",
    },
    statement: [
      {
        bn: "`0` থেকে `numCourses - 1` পর্যন্ত লেবেলযুক্ত মোট `numCourses` টি কোর্স আছে। `prereqs` তালিকার প্রতিটি `[a, b]` জোড়ার অর্থ হলো কোর্স `a` নিতে হলে আগে কোর্স `b` শেষ করতে হবে (ডাইরেক্টেড এজ `b -> a`)।",
        en: "There are `numCourses` courses labeled `0` through `numCourses - 1`. Each pair `[a, b]` in `prereqs` means you must complete course `b` before taking course `a` (directed edge `b -> a`).",
      },
      {
        bn: "সবগুলো কোর্স সম্পন্ন করা সম্ভব হলে `true`, আর সাইক্লিক নির্ভরতার কারণে অসম্ভব হলে `false` রিটার্ন করুন।",
        en: "Return `true` if there exists a valid ordering that finishes all courses, or `false` if a prerequisite cycle makes completion impossible.",
      },
    ],
    examples: [
      {
        input: "numCourses = 4, prereqs = [[1,0],[2,0],[3,1],[3,2]]",
        output: "true",
        explanation: {
          bn: "একটি বৈধ ক্রম হলো `0 -> 1 -> 2 -> 3` (ডায়মন্ড DAG, কোনো সাইকেল নেই)।",
          en: "A valid schedule is `0 -> 1 -> 2 -> 3`; this diamond graph is acyclic.",
        },
      },
      {
        input: "numCourses = 2, prereqs = [[1,0],[0,1]]",
        output: "false",
        explanation: {
          bn: "`0` এর আগে `1` এবং `1` এর আগে `0` দরকার — এটি একটি সাইকেল।",
          en: "`0` requires `1` and `1` requires `0`, forming a cycle.",
        },
      },
    ],
    constraints: [
      "1 <= numCourses <= 10^4",
      "0 <= prereqs.length <= 5 * 10^4",
      "0 <= a, b < numCourses",
      "Self-dependencies [a, a] and duplicate edges may appear",
    ],
    hints: [
      {
        bn: "সব কোর্স শেষ করা সম্ভব ⇔ ডাইরেক্টেড গ্রাফে কোনো সাইকেল নেই (DAG)।",
        en: "Finishing all courses is possible if and only if the directed prerequisite graph is a DAG (has no cycles).",
      },
      {
        bn: "প্রতিটি কোর্সের `indegree` (কতগুলো প্রিরিকুইজিট বাকি আছে) গুনুন। যাদের `indegree === 0`, তারা এখনই নেওয়া যাবে।",
        en: "Count each course's `indegree` (number of pending prerequisites). Courses with `indegree === 0` are immediately ready.",
      },
      {
        bn: "Kahn's BFS-এ প্রতিটি `0`-indegree কোর্স পপ করে তার পরবর্তী কোর্সগুলোর `indegree` ১ কমান; মোট প্রসেসড সংখ্যা `numCourses` হলে `true`।",
        en: "In Kahn's BFS, pop each ready course and decrement its dependents' `indegree`; return `completed === numCourses`.",
      },
    ],
    breakdown: [
      {
        bn: "ডাইরেক্টেড গ্রাফ তৈরি করুন: প্রতিটি `[a, b]` এর জন্য `b -> a` এজ যোগ করুন (উল্টো নয়!)।",
        en: "Build directed edges `b -> a` for each `[a, b]` pair — mind the direction.",
      },
      {
        bn: "কোন কোন কোর্সের কোনো প্রিরিকুইজিট বাকি নেই (`indegree === 0`) তা শনাক্ত করুন।",
        en: "Seed the ready set with every course whose `indegree` is `0`.",
      },
      {
        bn: "ধাপে ধাপে কোর্স শেষ করুন এবং নতুন করে `indegree === 0` হওয়া কোর্সগুলো কিউতে যোগ করুন।",
        en: "Process ready courses, decrement neighbor indegrees, and enqueue neighbors hitting `0`.",
      },
      {
        bn: "শেষে চেক করুন সব `numCourses` টি কোর্স প্রসেস হয়েছে কি না; না হলে একটি সাইকেল আটকে আছে।",
        en: "Check whether all `numCourses` were processed; any remainder proves a cycle blocked completion.",
      },
    ],
    approaches: [
      {
        id: "brute-linear-indegree",
        label: {
          bn: "বারবার জিরো-ইনডিগ্রি লিনিয়ার স্ক্যান",
          en: "Repeated Zero-Indegree Scan",
        },
        badge: "Brute Force",
        intuition: {
          bn: "কোনো কিউ ব্যবহার না করে প্রতি রাউন্ডে পুরো `0..n-1` স্ক্যান করে একটি অব্যবহৃত `indegree === 0` কোর্স খুঁজে নিই এবং তার আউটগোয়িং এজগুলোর `indegree` কমাই।",
          en: "Repeatedly scan all vertices to pick one unprocessed node with `indegree === 0`, mark it done, and decrement its neighbors' indegrees.",
        },
        steps: [
          {
            bn: "`adj` ও `indegree` তৈরি করুন এবং `done` বুলিয়ান অ্যারে রাখুন।",
            en: "Build `adj`, `indegree`, and a `done` boolean array.",
          },
          {
            bn: "সর্বোচ্চ `numCourses` রাউন্ডে একটি `indegree === 0 && !done[i]` নোড খুঁজুন।",
            en: "In each of `numCourses` rounds, scan for an unfinished node with `indegree === 0`.",
          },
          {
            bn: "না পেলে `false` রিটার্ন করুন; পেলে তার সব নেবার-এর `indegree` ১ কমান।",
            en: "If none is found, return `false`; otherwise decrement its neighbors' indegrees.",
          },
        ],
        timeComplexity: "O(V^2 + E)",
        spaceComplexity: "O(V + E)",
        timeExplain: {
          bn: "প্রতিটি রাউন্ডে পুরো `V` টি নোড স্ক্যান করতে হয় বলে মোট `O(V^2 + E)`।",
          en: "Scanning all `V` nodes once per picked course takes `O(V^2 + E)`.",
        },
        spaceExplain: {
          bn: "অ্যাডজেসেন্সি লিস্ট, `indegree` এবং `done` অ্যারের জন্য `O(V + E)`।",
          en: "Adjacency list, `indegree`, and `done` arrays use `O(V + E)`.",
        },
        pros: {
          bn: "টপোলজিক্যাল সর্টের মূল ধারণা সবচেয়ে সহজে বোঝা যায়।",
          en: "Easiest way to grasp the greedy peeling intuition behind topological sort.",
        },
        cons: {
          bn: "বড় গ্রাফে (`V = 10^4`) দ্বিঘাত সময়ের কারণে ধীর হয়ে যায়।",
          en: "Too slow (`O(V^2)`) on large sparse graphs.",
        },
        code: {
          js: `function canFinishCourses(numCourses, prereqs) {
  const adj = Array.from({ length: numCourses }, () => []);
  const indegree = new Array(numCourses).fill(0);
  for (let i = 0; i < prereqs.length; i++) {
    const [a, b] = prereqs[i];
    adj[b].push(a);
    indegree[a]++;
  }

  const done = new Array(numCourses).fill(false);
  for (let round = 0; round < numCourses; round++) {
    let pick = -1;
    for (let u = 0; u < numCourses; u++) {
      if (!done[u] && indegree[u] === 0) {
        pick = u;
        break;
      }
    }
    if (pick === -1) return false;
    done[pick] = true;
    const nexts = adj[pick];
    for (let i = 0; i < nexts.length; i++) {
      indegree[nexts[i]]--;
    }
  }
  return true;
}`,
          csharp: `public bool CanFinishCoursesBrute(int numCourses, int[][] prereqs) {
    var adj = new List<int>[numCourses];
    for (int i = 0; i < numCourses; i++) adj[i] = new List<int>();
    var indegree = new int[numCourses];
    foreach (var p in prereqs) {
        adj[p[1]].Add(p[0]);
        indegree[p[0]]++;
    }
    var done = new bool[numCourses];
    for (int round = 0; round < numCourses; round++) {
        int pick = -1;
        for (int u = 0; u < numCourses; u++) {
            if (!done[u] && indegree[u] == 0) { pick = u; break; }
        }
        if (pick == -1) return false;
        done[pick] = true;
        foreach (int v in adj[pick]) indegree[v]--;
    }
    return true;
}`,
          c: `#include <stdbool.h>
#include <stdlib.h>

typedef struct { int to; int next; } CEdge;

bool canFinishCoursesBrute(int n, int (*prereqs)[2], int m) {
    int *head = malloc(sizeof(int) * (size_t)n);
    int *indeg = calloc((size_t)n, sizeof(int));
    bool *done = calloc((size_t)n, sizeof(bool));
    for (int i = 0; i < n; i++) head[i] = -1;
    CEdge *edges = malloc(sizeof(CEdge) * (size_t)(m + 1));
    for (int i = 0; i < m; i++) {
        int a = prereqs[i][0], b = prereqs[i][1];
        edges[i] = (CEdge){ a, head[b] };
        head[b] = i;
        indeg[a]++;
    }
    bool ok = true;
    for (int r = 0; r < n; r++) {
        int pick = -1;
        for (int u = 0; u < n; u++) {
            if (!done[u] && indeg[u] == 0) { pick = u; break; }
        }
        if (pick == -1) { ok = false; break; }
        done[pick] = true;
        for (int e = head[pick]; e != -1; e = edges[e].next) {
            indeg[edges[e].to]--;
        }
    }
    free(head); free(indeg); free(done); free(edges);
    return ok;
}`,
          rust: `pub fn can_finish_courses_brute(num_courses: usize, prereqs: &[[usize; 2]]) -> bool {
    let mut adj = vec![Vec::new(); num_courses];
    let mut indeg = vec![0usize; num_courses];
    for p in prereqs {
        adj[p[1]].push(p[0]);
        indeg[p[0]] += 1;
    }
    let mut done = vec![false; num_courses];
    for _ in 0..num_courses {
        let pick = (0..num_courses).find(|&u| !done[u] && indeg[u] == 0);
        let Some(u) = pick else { return false };
        done[u] = true;
        for &v in &adj[u] {
            indeg[v] -= 1;
        }
    }
    true
}`,
        },
      },
      {
        id: "better-dfs-3color",
        label: {
          bn: "৩-রঙ DFS সাইকেল ডিটেকশন",
          en: "3-Color DFS Cycle Detection",
        },
        badge: "Better",
        intuition: {
          bn: "প্রতিটি নোডের তিনটি অবস্থা রাখি: `0` অদেখা, `1` বর্তমান রিকার্সন স্ট্যাকে (visiting), `2` নিরাপদ/সম্পন্ন (done)। DFS চলাকালীন কোনো `1` নোডে ফিরে এলেই সাইকেল নিশ্চিত!",
          en: "Track 3 node states: `0` unvisited, `1` visiting on the current recursion stack, and `2` fully verified acyclic. Encountering a state-`1` node proves a directed cycle.",
        },
        steps: [
          {
            bn: "`adj` গ্রাফ তৈরি করুন এবং `state` অ্যারে `0` দিয়ে ইনিশিয়ালাইজ করুন।",
            en: "Build the directed adjacency list and initialize `state` array to `0`.",
          },
          {
            bn: "প্রতিটি অদেখা নোডে `hasCycle(u)` কল করুন; শুরুতে `state[u] = 1` বসান।",
            en: "For each unvisited node, call `hasCycle(u)` setting `state[u] = 1`.",
          },
          {
            bn: "কোনো নেবার-এর স্টেট `1` হলে `true` (সাইকেল!) রিটার্ন করুন; সব নেবার নিরাপদ হলে `state[u] = 2`।",
            en: "If any neighbor has state `1`, return `true` (cycle); after checking all neighbors, set `state[u] = 2`.",
          },
        ],
        timeComplexity: "O(V + E)",
        spaceComplexity: "O(V + E)",
        timeExplain: {
          bn: "প্রতিটি নোড ও এজ ঠিক একবার করে ভিজিট হয়।",
          en: "Each vertex and directed edge is explored at most once.",
        },
        spaceExplain: {
          bn: "গ্রাফ, স্টেট অ্যারে ও রিকার্সন স্ট্যাক মিলিয়ে `O(V + E)`।",
          en: "Adjacency list, state array, and recursion stack use `O(V + E)`.",
        },
        pros: {
          bn: "রিকার্সিভলি খুব ছোট কোড এবং লিনিয়ার টাইম কমপ্লেক্সিটি।",
          en: "Linear time and very compact recursive implementation.",
        },
        cons: {
          bn: "খুব লম্বা চেইন গ্রাফে (`10^4`+) কল-স্ট্যাক ওভারফ্লো হতে পারে।",
          en: "Deep chains (`10^4+` nodes) can overflow the call stack.",
        },
        code: {
          js: `function canFinishCourses(numCourses, prereqs) {
  const adj = Array.from({ length: numCourses }, () => []);
  for (let i = 0; i < prereqs.length; i++) {
    const [a, b] = prereqs[i];
    adj[b].push(a);
  }

  // 0 = unvisited, 1 = visiting, 2 = done
  const state = new Uint8Array(numCourses);

  function hasCycle(u) {
    state[u] = 1;
    const nexts = adj[u];
    for (let i = 0; i < nexts.length; i++) {
      const v = nexts[i];
      if (state[v] === 1) return true;
      if (state[v] === 0 && hasCycle(v)) return true;
    }
    state[u] = 2;
    return false;
  }

  for (let u = 0; u < numCourses; u++) {
    if (state[u] === 0 && hasCycle(u)) return false;
  }
  return true;
}`,
          csharp: `public bool CanFinishCoursesDfs(int numCourses, int[][] prereqs) {
    var adj = new List<int>[numCourses];
    for (int i = 0; i < numCourses; i++) adj[i] = new List<int>();
    foreach (var p in prereqs) adj[p[1]].Add(p[0]);

    var state = new byte[numCourses];
    bool HasCycle(int u) {
        state[u] = 1;
        foreach (int v in adj[u]) {
            if (state[v] == 1) return true;
            if (state[v] == 0 && HasCycle(v)) return true;
        }
        state[u] = 2;
        return false;
    }

    for (int u = 0; u < numCourses; u++) {
        if (state[u] == 0 && HasCycle(u)) return false;
    }
    return true;
}`,
          c: `static bool hasCycleDfs(int u, const int *head, const CEdge *edges, unsigned char *state) {
    state[u] = 1;
    for (int e = head[u]; e != -1; e = edges[e].next) {
        int v = edges[e].to;
        if (state[v] == 1) return true;
        if (state[v] == 0 && hasCycleDfs(v, head, edges, state)) return true;
    }
    state[u] = 2;
    return false;
}`,
          rust: `pub fn can_finish_courses_dfs(num_courses: usize, prereqs: &[[usize; 2]]) -> bool {
    fn has_cycle(u: usize, adj: &[Vec<usize>], state: &mut [u8]) -> bool {
        state[u] = 1;
        for &v in &adj[u] {
            if state[v] == 1 {
                return true;
            }
            if state[v] == 0 && has_cycle(v, adj, state) {
                return true;
            }
        }
        state[u] = 2;
        false
    }
    let mut adj = vec![Vec::new(); num_courses];
    for p in prereqs {
        adj[p[1]].push(p[0]);
    }
    let mut state = vec![0u8; num_courses];
    for u in 0..num_courses {
        if state[u] == 0 && has_cycle(u, &adj, &mut state) {
            return false;
        }
    }
    true
}`,
        },
      },
      {
        id: "optimal-kahn-bfs",
        label: {
          bn: "Kahn's টপোলজিক্যাল BFS",
          en: "Kahn's Topological BFS",
        },
        badge: "Optimal",
        intuition: {
          bn: "যাদের `indegree === 0` তাদের সবাইকে একটি কিউতে রেখে ইটারেটিভভাবে বের করি। প্রতিটি কোর্স বের করার পর তার নির্ভরশীল কোর্সের `indegree` কমাই এবং `0` হলে কিউতে পুশ করি। স্ট্যাক ওভারফ্লোর কোনো ঝুঁকি নেই এবং একই সাথে বৈধ ক্রমও পাওয়া যায়!",
          en: "Seed a queue with all `indegree === 0` courses and iteratively pop them, decrementing dependents' indegrees and pushing any that hit `0`. Fully iterative (no stack overflow) and naturally yields a valid topological order.",
        },
        steps: [
          {
            bn: "`adj` লিস্ট এবং `indegree` অ্যারে তৈরি করুন।",
            en: "Build adjacency list `adj` (`b -> a`) and `indegree` array.",
          },
          {
            bn: "শুরুতে `indegree[u] === 0` এমন সব নোড কিউতে পুশ করুন।",
            en: "Enqueue all courses with `indegree === 0`.",
          },
          {
            bn: "`head` পয়েন্টার দিয়ে কিউ থেকে নোড তুলে `completed++` করুন এবং নেবার-এর `indegree` কমিয়ে `0` হলে পুশ করুন।",
            en: "Pop using a `head` index, increment `completed`, decrement neighbor indegrees, and enqueue any hitting `0`.",
          },
          {
            bn: "`completed === numCourses` রিটার্ন করুন।",
            en: "Return `completed === numCourses`.",
          },
        ],
        timeComplexity: "O(V + E)",
        spaceComplexity: "O(V + E)",
        timeExplain: {
          bn: "প্রতিটি নোড সর্বোচ্চ একবার কিউতে ঢোকে ও বের হয়; প্রতিটি এজ একবার প্রসেস হয়।",
          en: "Every vertex is enqueued/dequeued at most once and every edge is relaxed once.",
        },
        spaceExplain: {
          bn: "অ্যাডজেসেন্সি লিস্ট, `indegree` এবং কিউ মিলিয়ে `O(V + E)`।",
          en: "Stores adjacency list, `indegree`, and queue in `O(V + E)`.",
        },
        pros: {
          bn: "ইটারেটিভ (স্ট্যাক-সেফ), দ্রুত এবং আসল অর্ডারিংয়ের জন্যও সরাসরি ব্যবহারযোগ্য।",
          en: "Stack-safe, optimal linear time, and doubles as a topological order generator.",
        },
        cons: {
          bn: "DFS-এর তুলনায় সামান্য বেশি কোড লাগে।",
          en: "Slightly more setup than 3-color DFS.",
        },
        code: {
          js: `function canFinishCourses(numCourses, prereqs) {
  const adj = Array.from({ length: numCourses }, () => []);
  const indegree = new Int32Array(numCourses);
  for (let i = 0; i < prereqs.length; i++) {
    const [a, b] = prereqs[i];
    adj[b].push(a);
    indegree[a]++;
  }

  const queue = [];
  for (let u = 0; u < numCourses; u++) {
    if (indegree[u] === 0) queue.push(u);
  }

  let head = 0;
  while (head < queue.length) {
    const u = queue[head++];
    const nexts = adj[u];
    for (let i = 0; i < nexts.length; i++) {
      const v = nexts[i];
      indegree[v]--;
      if (indegree[v] === 0) queue.push(v);
    }
  }
  return queue.length === numCourses;
}`,
          csharp: `public class Solution {
    public bool CanFinishCourses(int numCourses, int[][] prereqs) {
        var adj = new List<int>[numCourses];
        for (int i = 0; i < numCourses; i++) adj[i] = new List<int>();
        var indegree = new int[numCourses];
        foreach (var p in prereqs) {
            adj[p[1]].Add(p[0]);
            indegree[p[0]]++;
        }

        var queue = new Queue<int>();
        for (int u = 0; u < numCourses; u++) {
            if (indegree[u] == 0) queue.Enqueue(u);
        }

        int completed = 0;
        while (queue.Count > 0) {
            int u = queue.Dequeue();
            completed++;
            foreach (int v in adj[u]) {
                if (--indegree[v] == 0) queue.Enqueue(v);
            }
        }
        return completed == numCourses;
    }
}`,
          c: `bool canFinishCourses(int n, int (*prereqs)[2], int m) {
    int *head = malloc(sizeof(int) * (size_t)n);
    int *indeg = calloc((size_t)n, sizeof(int));
    int *queue = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) head[i] = -1;
    CEdge *edges = malloc(sizeof(CEdge) * (size_t)(m + 1));
    for (int i = 0; i < m; i++) {
        int a = prereqs[i][0], b = prereqs[i][1];
        edges[i] = (CEdge){ a, head[b] };
        head[b] = i;
        indeg[a]++;
    }
    int qh = 0, qt = 0;
    for (int u = 0; u < n; u++) {
        if (indeg[u] == 0) queue[qt++] = u;
    }
    while (qh < qt) {
        int u = queue[qh++];
        for (int e = head[u]; e != -1; e = edges[e].next) {
            int v = edges[e].to;
            if (--indeg[v] == 0) queue[qt++] = v;
        }
    }
    bool ok = (qt == n);
    free(head); free(indeg); free(queue); free(edges);
    return ok;
}`,
          rust: `use std::collections::VecDeque;

pub fn can_finish_courses(num_courses: usize, prereqs: &[[usize; 2]]) -> bool {
    let mut adj = vec![Vec::new(); num_courses];
    let mut indeg = vec![0usize; num_courses];
    for p in prereqs {
        adj[p[1]].push(p[0]);
        indeg[p[0]] += 1;
    }

    let mut queue = VecDeque::new();
    for u in 0..num_courses {
        if indeg[u] == 0 {
            queue.push_back(u);
        }
    }

    let mut completed = 0usize;
    while let Some(u) = queue.pop_front() {
        completed += 1;
        for &v in &adj[u] {
            indeg[v] -= 1;
            if indeg[v] == 0 {
                queue.push_back(v);
            }
        }
    }
    completed == num_courses
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "ডাইরেক্টেড সাইকেল চেক ও শিডিউলিংয়ের জন্য Kahn's টপোলজিক্যাল BFS সবসময় সবচেয়ে নিরাপদ ও স্ট্যাক-সেফ সমাধান।",
        en: "Use Kahn's Topological BFS as the default: it is O(V + E), completely iterative, and directly yields the schedule if needed.",
      },
      rows: [
        {
          label: "Repeated Zero Scan",
          time: "O(V^2 + E)",
          space: "O(V + E)",
          bestWhen: { bn: "ছোট উদাহরণে ধারণা বোঝা", en: "Conceptual learning" },
          verdict: { bn: "ধীর", en: "Too slow" },
        },
        {
          label: "3-Color DFS",
          time: "O(V + E)",
          space: "O(V + E)",
          bestWhen: { bn: "মাঝারি গভীরতার গ্রাফ", en: "Moderate graph depth" },
          verdict: { bn: "ভালো", en: "Good" },
        },
        {
          label: "Kahn's BFS",
          time: "O(V + E)",
          space: "O(V + E)",
          bestWhen: { bn: "বড় গ্রাফ ও প্রোডাকশন শিডিউলার", en: "Production / large DAGs" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "সেল্ফ-লুপ `[a, a]` থাকলে `indegree[a]` কখনো `0` হবে না — তাই Kahn's BFS ও ৩-রঙ DFS উভয়েই এটি স্বাভাবিকভাবে `false` রিটার্ন করবে।",
        en: "Self-dependencies `[a, a]` keep `indegree[a] >= 1` forever, so Kahn's BFS correctly detects them as cycles.",
      },
      {
        bn: "কিউ থেকে বের করতে `queue.shift()` ব্যবহার করলে JS-এ প্রতি অপারেশন `O(V)` হয়ে মোট `O(V^2)` হয়ে যেতে পারে — সবসময় `head` ইনডেক্স পয়েন্টার ব্যবহার করুন!",
        en: "Avoid `queue.shift()` in JS (it is `O(V)` per call); advance a `head` index pointer for true `O(1)` dequeues.",
      },
    ],
    entryFn: "canFinishCourses",
    starterCode: {
      js: `function canFinishCourses(numCourses, prereqs) {
  // prereqs: array of [course, prerequisite] meaning prerequisite before course
  // Return true if all courses can be finished without a cycle
  return false;
}`,
      csharp: `public class Solution {
    public bool CanFinishCourses(int numCourses, int[][] prereqs) {
        return false;
    }
}`,
      c: `#include <stdbool.h>

bool canFinishCourses(int n, int (*prereqs)[2], int m) {
    return false;
}`,
      rust: `pub fn can_finish_courses(num_courses: usize, prereqs: &[[usize; 2]]) -> bool {
    false
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: "4, [[1,0],[2,0],[3,1],[3,2]]",
        argsJson: "[4, [[1,0],[2,0],[3,1],[3,2]]]",
        expectedJson: "true",
      },
      {
        id: "t2",
        inputDisplay: "2, [[1,0],[0,1]]",
        argsJson: "[2, [[1,0],[0,1]]]",
        expectedJson: "false",
        explanation: { bn: "সরাসরি ২-কোর্স সাইকেল।", en: "Direct 2-node cycle." },
      },
      {
        id: "t3",
        inputDisplay: "3, []",
        argsJson: "[3, []]",
        expectedJson: "true",
        explanation: { bn: "কোনো প্রিরিকুইজিট নেই।", en: "No prerequisites at all." },
      },
      {
        id: "t4",
        inputDisplay: "5, [[1,0],[2,1],[3,2],[1,3],[4,2]]",
        argsJson: "[5, [[1,0],[2,1],[3,2],[1,3],[4,2]]]",
        expectedJson: "false",
        explanation: { bn: "গ্রাফের ভেতরে ১-২-৩ সাইকেল।", en: "Hidden 1->2->3->1 cycle." },
      },
      {
        id: "t5",
        inputDisplay: "3, [[0,0]]",
        argsJson: "[3, [[0,0]]]",
        expectedJson: "false",
        explanation: { bn: "নিজের উপর নিজেই নির্ভরশীল।", en: "Self-dependency cycle." },
      },
    ],
    relatedLessonSlug: "graphs-bfs-dfs",
  },
  {
    slug: "multisource-signal-spread",
    number: 40,
    patternId: "graphs",
    difficulty: "Medium",
    rating: 1400,
    title: {
      bn: "মাল্টি-সোর্স সিগন্যাল স্প্রেড",
      en: "Multi-Source Signal Spread",
    },
    summary: {
      bn: "একটি 2D গ্রিডে একাধিক সক্রিয় সিগন্যাল সোর্স (`2`) থেকে প্রতি মিনিটে ৪ দিকে সিগন্যাল ছড়ায়। সব অসংযুক্ত নোড (`1`) পৌঁছাতে ন্যূনতম কত মিনিট লাগবে নির্ণয় করুন।",
      en: "From multiple active signal sources (`2`) on a 2D grid, signal spreads 4-directionally every minute. Return the minimum minutes until every `1` is reached, or `-1` if impossible.",
    },
    statement: [
      {
        bn: "একটি `m x n` গ্রিডে প্রতিটি সেলের মান তিনটি হতে পারে: `0` (ফাঁকা স্থান, সিগন্যাল যায় না), `1` (সিগন্যাল-বিহীন নোড), এবং `2` (সক্রিয় সিগন্যাল সোর্স)।",
        en: "Each cell in the `m x n` grid is `0` (empty space blocking signal), `1` (unreached node), or `2` (active signal source).",
      },
      {
        bn: "প্রতি মিনিটে প্রতিটি সক্রিয় সেল (`2`) তার ৪-দিকের (উপর, নিচ, বাম, ডান) সংলগ্ন `1` সেলগুলোতে সিগন্যাল ছড়িয়ে সেগুলোকে `2` করে দেয়। সবগুলো `1` নোডে সিগন্যাল পৌঁছাতে ন্যূনতম কত মিনিট লাগবে তা রিটার্ন করুন; কোনো `1` চিরতরে বিচ্ছিন্ন থাকলে `-1` রিটার্ন করুন।",
        en: "Every minute, each active cell (`2`) activates any 4-directionally adjacent `1` cell. Return the minimum minutes until no `1` cells remain, or `-1` if any `1` is permanently unreachable.",
      },
    ],
    examples: [
      {
        input: "grid = [[2,1,1],[1,1,0],[0,1,1]]",
        output: "4",
        explanation: {
          bn: "মিনিট ১: `(0,1),(1,0)`। মিনিট ২: `(0,2),(1,1)`। মিনিট ৩: `(2,1)`। মিনিট ৪: `(2,2)` — সব `1` পৌঁছেছে।",
          en: "Wave reaches `(0,1),(1,0)` at t=1, `(0,2),(1,1)` at t=2, `(2,1)` at t=3, and `(2,2)` at t=4.",
        },
      },
      {
        input: "grid = [[2,1,1],[0,1,1],[1,0,1]]",
        output: "-1",
        explanation: {
          bn: "নিচের বাম কোণার `1` `(2,0)` ফাঁকা সেল `0` দ্বারা বিচ্ছিন্ন, তাই কখনো সিগন্যাল পাবে না।",
          en: "Bottom-left `1` at `(2,0)` is isolated by zeros and can never be reached.",
        },
      },
    ],
    constraints: [
      "1 <= grid.length, grid[i].length <= 200",
      "grid[r][c] is in {0, 1, 2}",
      "Return 0 if there are no unreached (1) cells initially",
    ],
    hints: [
      {
        bn: "শুরুতে যদি কোনো `1` সেল না থাকে তবে উত্তর সরাসরি `0` — এমনকি কোনো `2` না থাকলেও!",
        en: "If there are zero `1` cells at the start, the answer is immediately `0` — even with no sources.",
      },
      {
        bn: "প্রতিটি সোর্স থেকে আলাদাভাবে সিগন্যাল না চালিয়ে সবগুলো `2` সেলকে একসাথে `t = 0` লেভেলে BFS কিউতে ঢোকান।",
        en: "Enqueue all initial `2` cells simultaneously at minute 0 instead of running separate traversals per source.",
      },
      {
        bn: "`unreached` কাউন্ট ট্র্যাক করুন: কিউতে কোনো `1` ঢোকালেই `unreached--` করুন এবং প্রতি লেভেল শেষে `minutes++` করুন (কেবল নতুন সেল যোগ হলে)।",
        en: "Decrement `unreached` when marking each `1` as reached, and stop the moment `unreached === 0`.",
      },
    ],
    breakdown: [
      {
        bn: "গ্রিডটি একবার স্ক্যান করে সব `2` (সোর্স) ও মোট `1` (`unreached`) গুনে নিন।",
        en: "Scan the grid once to collect all initial sources (`2`) and count `unreached` nodes (`1`).",
      },
      {
        bn: "`unreached === 0` হলে সাথে সাথে `0` রিটার্ন করুন।",
        en: "Short-circuit and return `0` if `unreached === 0`.",
      },
      {
        bn: "মাল্টি-সোর্স লেভেল-অর্ডার BFS চালান: প্রতি মিনিটে বর্তমান কিউয়ের সব সেল থেকে ৪ দিকে নতুন `1` খুঁজে মার্ক করুন।",
        en: "Run level-by-level BFS: each minute expands the current frontier to adjacent `1` cells.",
      },
      {
        bn: "লুপ শেষে `unreached === 0` হলে `minutes`, না হলে `-1` রিটার্ন করুন।",
        en: "After the queue empties, return `minutes` if `unreached === 0`, otherwise `-1`.",
      },
    ],
    approaches: [
      {
        id: "brute-minute-sim",
        label: {
          bn: "মিনিট-বাই-মিনিট গ্রিড সিমুলেশন",
          en: "Minute-by-Minute Grid Simulation",
        },
        badge: "Brute Force",
        intuition: {
          bn: "প্রতি মিনিটে পুরো গ্রিড স্ক্যান করে কোন কোন `1` সেল কোনো `2`-এর পাশে আছে তা একটি ব্যাচে সংগ্রহ করি, তারপর একসাথে তাদের `2` করে দিই। কোনো পরিবর্তন না হলে থামি।",
          en: "Each minute scan the entire grid, collect all `1`s touching a `2` into a batch, flip them to `2`, and stop when a round flips nothing.",
        },
        steps: [
          {
            bn: "ইনপুট গ্রিড কপি করুন যাতে আসল ডেটা অপরিবর্তিত থাকে।",
            en: "Clone the grid so input remains untouched.",
          },
          {
            bn: "প্রতি রাউন্ডে সব `1` চেক করুন যাদের ৪-দিকের কোনো একটি `2`।",
            en: "Collect every `1` adjacent to at least one `2`.",
          },
          {
            bn: "ব্যাচ ফাঁকা হলে লুপ থামান; না হলে ব্যাচের সবাইকে `2` করে `minutes++`।",
            en: "If batch is empty, stop; otherwise mark all collected cells `2` and increment `minutes`.",
          },
        ],
        timeComplexity: "O(R * C * (R + C))",
        spaceComplexity: "O(R * C)",
        timeExplain: {
          bn: "সবচেয়ে খারাপ ক্ষেত্রে প্রতি রাউন্ডে একটি করে `1` বদলালে `O(R + C)` রাউন্ড পুরো গ্রিড স্ক্যান হয়।",
          en: "A long snake path can require `O(R * C)` scans in the worst case.",
        },
        spaceExplain: {
          bn: "গ্রিড কপি এবং প্রতি মিনিটের ব্যাচের জন্য `O(R * C)`।",
          en: "Stores the cloned grid and per-minute batch list.",
        },
        pros: {
          bn: "কিউ ছাড়াই সমস্যাটির প্রকৃত ভিজ্যুয়াল রূপ সরাসরি সিমুলেট করে।",
          en: "Directly mimics the problem statement minute by minute without a queue.",
        },
        cons: {
          bn: "একই সেলগুলো প্রতি মিনিটে বারবার স্ক্যান হয় বলে বড় গ্রিডে ধীর।",
          en: "Redundantly scans settled cells every minute.",
        },
        code: {
          js: `function signalSpreadMinutes(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const g = grid.map((row) => row.slice());
  let unreached = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (g[r][c] === 1) unreached++;
    }
  }
  if (unreached === 0) return 0;

  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  let minutes = 0;
  while (unreached > 0) {
    const wave = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (g[r][c] !== 1) continue;
        for (let d = 0; d < 4; d++) {
          const nr = r + dirs[d][0];
          const nc = c + dirs[d][1];
          if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && g[nr][nc] === 2) {
            wave.push([r, c]);
            break;
          }
        }
      }
    }
    if (wave.length === 0) return -1;
    for (let i = 0; i < wave.length; i++) {
      g[wave[i][0]][wave[i][1]] = 2;
    }
    unreached -= wave.length;
    minutes++;
  }
  return minutes;
}`,
          csharp: `public int SignalSpreadMinutesBrute(int[][] grid) {
    int rows = grid.Length, cols = grid[0].Length;
    var g = new int[rows][];
    int unreached = 0;
    for (int r = 0; r < rows; r++) {
        g[r] = (int[])grid[r].Clone();
        for (int c = 0; c < cols; c++)
            if (g[r][c] == 1) unreached++;
    }
    if (unreached == 0) return 0;

    int[] dr = { 1, -1, 0, 0 }, dc = { 0, 0, 1, -1 };
    int minutes = 0;
    while (unreached > 0) {
        var wave = new List<(int r, int c)>();
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (g[r][c] != 1) continue;
                for (int d = 0; d < 4; d++) {
                    int nr = r + dr[d], nc = c + dc[d];
                    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && g[nr][nc] == 2) {
                        wave.Add((r, c));
                        break;
                    }
                }
            }
        }
        if (wave.Count == 0) return -1;
        foreach (var (r, c) in wave) g[r][c] = 2;
        unreached -= wave.Count;
        minutes++;
    }
    return minutes;
}`,
          c: `#include <stdlib.h>

int signalSpreadMinutesBrute(const int *grid, int rows, int cols) {
    int n = rows * cols;
    int *g = malloc(sizeof(int) * (size_t)n);
    int *wave = malloc(sizeof(int) * (size_t)n);
    int unreached = 0;
    for (int i = 0; i < n; i++) {
        g[i] = grid[i];
        if (g[i] == 1) unreached++;
    }
    if (unreached == 0) { free(g); free(wave); return 0; }
    const int dr[4] = { 1, -1, 0, 0 }, dc[4] = { 0, 0, 1, -1 };
    int minutes = 0;
    while (unreached > 0) {
        int wc = 0;
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (g[r * cols + c] != 1) continue;
                for (int d = 0; d < 4; d++) {
                    int nr = r + dr[d], nc = c + dc[d];
                    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && g[nr * cols + nc] == 2) {
                        wave[wc++] = r * cols + c;
                        break;
                    }
                }
            }
        }
        if (wc == 0) { free(g); free(wave); return -1; }
        for (int i = 0; i < wc; i++) g[wave[i]] = 2;
        unreached -= wc;
        minutes++;
    }
    free(g); free(wave);
    return minutes;
}`,
          rust: `pub fn signal_spread_minutes_brute(grid: &[Vec<i32>]) -> i32 {
    let rows = grid.len();
    let cols = grid[0].len();
    let mut g = grid.to_vec();
    let mut unreached = g.iter().flatten().filter(|&&v| v == 1).count();
    if unreached == 0 { return 0; }
    let dirs = [(1isize, 0isize), (-1, 0), (0, 1), (0, -1)];
    let mut minutes = 0;
    while unreached > 0 {
        let mut wave = Vec::new();
        for r in 0..rows {
            for c in 0..cols {
                if g[r][c] != 1 { continue; }
                if dirs.iter().any(|&(dr, dc)| {
                    let nr = r as isize + dr;
                    let nc = c as isize + dc;
                    nr >= 0 && nr < rows as isize && nc >= 0 && nc < cols as isize
                        && g[nr as usize][nc as usize] == 2
                }) {
                    wave.push((r, c));
                }
            }
        }
        if wave.is_empty() { return -1; }
        for &(r, c) in &wave { g[r][c] = 2; }
        unreached -= wave.len();
        minutes += 1;
    }
    minutes
}`,
        },
      },
      {
        id: "better-per-source-bfs",
        label: {
          bn: "প্রতিটি সোর্স থেকে আলাদা BFS",
          en: "Per-Source BFS Relaxation",
        },
        badge: "Better",
        intuition: {
          bn: "প্রতিটি সোর্স `2` থেকে আলাদাভাবে BFS চালিয়ে প্রতিটি `1` সেলের ন্যূনতম পৌঁছানোর সময় `dist[r][c]` আপডেট করি। সঠিক হলেও অনেক সোর্স থাকলে একই সেল বারবার রিভিজিট হয়।",
          en: "Run a BFS starting from each source `2`, relaxing `dist[r][c]` to the earliest arrival minute across all sources.",
        },
        steps: [
          {
            bn: "`dist` ম্যাট্রিক্স `Infinity` দিয়ে ইনিশিয়ালাইজ করুন।",
            en: "Initialize `dist` matrix with `Infinity`.",
          },
          {
            bn: "প্রতিটি `2` সেল থেকে BFS চালিয়ে কেবল `nd < dist[nr][nc]` হলেই আপডেট ও পুশ করুন।",
            en: "Launch BFS from each `2`, pushing neighbor cells only when `nd < dist[nr][nc]`.",
          },
          {
            bn: "শেষে সব `1` সেলের সর্বোচ্চ `dist` নিন; কোনোটি `Infinity` থাকলে `-1`।",
            en: "Take the max `dist` among all `1` cells; return `-1` if any remains `Infinity`.",
          },
        ],
        timeComplexity: "O(S * R * C)",
        spaceComplexity: "O(R * C)",
        timeExplain: {
          bn: "`S` সংখ্যক সোর্স থাকলে প্রতিটি সোর্স থেকে পুরো গ্রিড ভিজিট হতে পারে।",
          en: "With `S` sources, relaxing the grid repeatedly can cost `O(S * R * C)`.",
        },
        spaceExplain: {
          bn: "`dist` ম্যাট্রিক্স এবং BFS কিউয়ের জন্য `O(R * C)`।",
          en: "`dist` matrix and queue require `O(R * C)`.",
        },
        pros: {
          bn: "ছোট-সংখ্যক সোর্সে সহজেই সর্বনিম্ন দূরত্ব আপডেট করে।",
          en: "Works naturally when thinking in single-source shortest distance.",
        },
        cons: {
          bn: "অনেক সোর্স থাকলে মাল্টি-সোর্স BFS-এর চেয়ে অপ্রয়োজনীয় কাজ বেশি করে।",
          en: "Does redundant work compared to one unified multi-source BFS.",
        },
        code: {
          js: `function signalSpreadMinutes(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const INF = 1e9;
  const dist = Array.from({ length: rows }, () => new Int32Array(cols).fill(INF));
  const sources = [];
  let hasOne = false;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 2) {
        dist[r][c] = 0;
        sources.push([r, c]);
      } else if (grid[r][c] === 1) {
        hasOne = true;
      }
    }
  }
  if (!hasOne) return 0;

  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  for (let s = 0; s < sources.length; s++) {
    const queue = [sources[s]];
    let head = 0;
    while (head < queue.length) {
      const [r, c] = queue[head++];
      const nd = dist[r][c] + 1;
      for (let d = 0; d < 4; d++) {
        const nr = r + dirs[d][0];
        const nc = c + dirs[d][1];
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === 1 && nd < dist[nr][nc]) {
          dist[nr][nc] = nd;
          queue.push([nr, nc]);
        }
      }
    }
  }

  let ans = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 1) {
        if (dist[r][c] === INF) return -1;
        if (dist[r][c] > ans) ans = dist[r][c];
      }
    }
  }
  return ans;
}`,
          csharp: `public int SignalSpreadMinutesPerSource(int[][] grid) {
    int rows = grid.Length, cols = grid[0].Length;
    const int INF = 1_000_000_000;
    var dist = new int[rows, cols];
    var sources = new List<(int r, int c)>();
    bool hasOne = false;
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            dist[r, c] = INF;
            if (grid[r][c] == 2) { dist[r, c] = 0; sources.Add((r, c)); }
            else if (grid[r][c] == 1) hasOne = true;
        }
    }
    if (!hasOne) return 0;

    int[] dr = { 1, -1, 0, 0 }, dc = { 0, 0, 1, -1 };
    foreach (var src in sources) {
        var q = new Queue<(int r, int c)>();
        q.Enqueue(src);
        while (q.Count > 0) {
            var (r, c) = q.Dequeue();
            int nd = dist[r, c] + 1;
            for (int d = 0; d < 4; d++) {
                int nr = r + dr[d], nc = c + dc[d];
                if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] == 1 && nd < dist[nr, nc]) {
                    dist[nr, nc] = nd;
                    q.Enqueue((nr, nc));
                }
            }
        }
    }
    int ans = 0;
    for (int r = 0; r < rows; r++)
        for (int c = 0; c < cols; c++)
            if (grid[r][c] == 1) {
                if (dist[r, c] == INF) return -1;
                ans = Math.Max(ans, dist[r, c]);
            }
    return ans;
}`,
          c: `int signalSpreadMinutesPerSource(const int *grid, int rows, int cols) {
    int n = rows * cols;
    const int INF = 1000000000;
    int *dist = malloc(sizeof(int) * (size_t)n);
    int *q = malloc(sizeof(int) * (size_t)n);
    int hasOne = 0;
    for (int i = 0; i < n; i++) {
        dist[i] = (grid[i] == 2) ? 0 : INF;
        if (grid[i] == 1) hasOne = 1;
    }
    if (!hasOne) { free(dist); free(q); return 0; }
    const int dr[4] = { 1, -1, 0, 0 }, dc[4] = { 0, 0, 1, -1 };
    for (int i = 0; i < n; i++) {
        if (grid[i] != 2) continue;
        int qh = 0, qt = 0;
        q[qt++] = i;
        while (qh < qt) {
            int cur = q[qh++];
            int r = cur / cols, c = cur % cols, nd = dist[cur] + 1;
            for (int d = 0; d < 4; d++) {
                int nr = r + dr[d], nc = c + dc[d];
                if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
                    int ni = nr * cols + nc;
                    if (grid[ni] == 1 && nd < dist[ni]) {
                        dist[ni] = nd;
                        q[qt++] = ni;
                    }
                }
            }
        }
    }
    int ans = 0;
    for (int i = 0; i < n; i++) {
        if (grid[i] == 1) {
            if (dist[i] == INF) { ans = -1; break; }
            if (dist[i] > ans) ans = dist[i];
        }
    }
    free(dist); free(q);
    return ans;
}`,
          rust: `use std::collections::VecDeque;

pub fn signal_spread_minutes_per_source(grid: &[Vec<i32>]) -> i32 {
    let rows = grid.len();
    let cols = grid[0].len();
    let mut dist = vec![vec![i32::MAX; cols]; rows];
    let mut sources = Vec::new();
    let mut has_one = false;
    for r in 0..rows {
        for c in 0..cols {
            if grid[r][c] == 2 { dist[r][c] = 0; sources.push((r, c)); }
            else if grid[r][c] == 1 { has_one = true; }
        }
    }
    if !has_one { return 0; }
    let dirs = [(1isize, 0isize), (-1, 0), (0, 1), (0, -1)];
    for src in sources {
        let mut q = VecDeque::new();
        q.push_back(src);
        while let Some((r, c)) = q.pop_front() {
            let nd = dist[r][c] + 1;
            for &(dr, dc) in &dirs {
                let nr = r as isize + dr;
                let nc = c as isize + dc;
                if nr >= 0 && nr < rows as isize && nc >= 0 && nc < cols as isize {
                    let (nu, ncu) = (nr as usize, nc as usize);
                    if grid[nu][ncu] == 1 && nd < dist[nu][ncu] {
                        dist[nu][ncu] = nd;
                        q.push_back((nu, ncu));
                    }
                }
            }
        }
    }
    let mut ans = 0;
    for r in 0..rows {
        for c in 0..cols {
            if grid[r][c] == 1 {
                if dist[r][c] == i32::MAX { return -1; }
                ans = ans.max(dist[r][c]);
            }
        }
    }
    ans
}`,
        },
      },
      {
        id: "optimal-multisource-bfs",
        label: {
          bn: "মাল্টি-সোর্স লেভেল-অর্ডার BFS",
          en: "Multi-Source Level-Order BFS",
        },
        badge: "Optimal",
        intuition: {
          bn: "সবগুলো `2` সোর্সকে একসাথে `t = 0` সময়ে কিউতে ঢুকিয়ে একক BFS চালাই। প্রতিটি সেল প্রথম যখন স্পর্শ হয় তখনই তার সবচেয়ে কাছের সোর্স থেকে ন্যূনতম সময়ে পৌঁছায় — তাই প্রতিটি সেল ঠিক একবারই প্রসেস হয়!",
          en: "Seed the BFS queue with every `2` simultaneously at minute 0. Because BFS explores waves in non-decreasing time order, every `1` is reached for the first time at its exact minimum distance from the nearest source.",
        },
        steps: [
          {
            bn: "গ্রিড কপি করুন (বা `visited` রাখুন), সব `2` কিউতে পুশ করুন এবং `unreached` গুনুন।",
            en: "Copy the grid, enqueue all initial `2`s, and count all `1`s as `unreached`.",
          },
          {
            bn: "`unreached === 0` হলে `0` রিটার্ন করুন।",
            en: "Return `0` immediately if `unreached === 0`.",
          },
          {
            bn: "প্রতি লেভেলের শুরুতে `waveEnd = queue.length` স্ন্যাপশট নিয়ে `minutes++` করুন (যতক্ষণ `unreached > 0`)।",
            en: "Process one level at a time while `head < queue.length && unreached > 0`, incrementing `minutes` per wave.",
          },
          {
            bn: "৪-দিকের `1` সেলকে `2` মার্ক করে কিউতে পুশ ও `unreached--` করুন; শেষে `unreached === 0 ? minutes : -1`।",
            en: "Mark adjacent `1`s as `2`, enqueue them, decrement `unreached`; return `unreached === 0 ? minutes : -1`.",
          },
        ],
        timeComplexity: "O(R * C)",
        spaceComplexity: "O(R * C)",
        timeExplain: {
          bn: "প্রতিটি সেল সর্বোচ্চ একবার কিউতে ঢোকে ও বের হয়।",
          en: "Every cell enters and leaves the queue at most once.",
        },
        spaceExplain: {
          bn: "গ্রিড কপি ও কিউয়ের সর্বোচ্চ আকার `O(R * C)`।",
          en: "Cloned grid and queue hold at most `R * C` cells.",
        },
        pros: {
          bn: "এটি গাণিতিকভাবে সর্বোচ্চ দক্ষ ও ক্লিন সমাধান।",
          en: "Asymptotically optimal single-pass wave expansion.",
        },
        cons: {
          bn: "কিউয়ের লেভেল কাউন্ট ও `unreached === 0` স্টপ কন্ডিশন সাবধানে লিখতে হয়।",
          en: "Easy to be off by one minute if you increment after an empty final wave.",
        },
        code: {
          js: `function signalSpreadMinutes(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const g = grid.map((row) => row.slice());
  const queue = [];
  let unreached = 0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (g[r][c] === 2) queue.push([r, c]);
      else if (g[r][c] === 1) unreached++;
    }
  }
  if (unreached === 0) return 0;

  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  let head = 0;
  let minutes = 0;

  while (head < queue.length && unreached > 0) {
    const waveEnd = queue.length;
    while (head < waveEnd) {
      const [r, c] = queue[head++];
      for (let d = 0; d < 4; d++) {
        const nr = r + dirs[d][0];
        const nc = c + dirs[d][1];
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && g[nr][nc] === 1) {
          g[nr][nc] = 2;
          unreached--;
          queue.push([nr, nc]);
        }
      }
    }
    minutes++;
  }
  return unreached === 0 ? minutes : -1;
}`,
          csharp: `public class Solution {
    public int SignalSpreadMinutes(int[][] grid) {
        int rows = grid.Length, cols = grid[0].Length;
        var g = new int[rows][];
        var queue = new Queue<(int r, int c)>();
        int unreached = 0;

        for (int r = 0; r < rows; r++) {
            g[r] = (int[])grid[r].Clone();
            for (int c = 0; c < cols; c++) {
                if (g[r][c] == 2) queue.Enqueue((r, c));
                else if (g[r][c] == 1) unreached++;
            }
        }
        if (unreached == 0) return 0;

        int[] dr = { 1, -1, 0, 0 }, dc = { 0, 0, 1, -1 };
        int minutes = 0;
        while (queue.Count > 0 && unreached > 0) {
            int waveSize = queue.Count;
            for (int i = 0; i < waveSize; i++) {
                var (r, c) = queue.Dequeue();
                for (int d = 0; d < 4; d++) {
                    int nr = r + dr[d], nc = c + dc[d];
                    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && g[nr][nc] == 1) {
                        g[nr][nc] = 2;
                        unreached--;
                        queue.Enqueue((nr, nc));
                    }
                }
            }
            minutes++;
        }
        return unreached == 0 ? minutes : -1;
    }
}`,
          c: `int signalSpreadMinutes(const int *grid, int rows, int cols) {
    int n = rows * cols;
    int *g = malloc(sizeof(int) * (size_t)n);
    int *queue = malloc(sizeof(int) * (size_t)n);
    int qh = 0, qt = 0, unreached = 0;
    for (int i = 0; i < n; i++) {
        g[i] = grid[i];
        if (g[i] == 2) queue[qt++] = i;
        else if (g[i] == 1) unreached++;
    }
    if (unreached == 0) { free(g); free(queue); return 0; }
    const int dr[4] = { 1, -1, 0, 0 }, dc[4] = { 0, 0, 1, -1 };
    int minutes = 0;
    while (qh < qt && unreached > 0) {
        int waveEnd = qt;
        while (qh < waveEnd) {
            int cur = queue[qh++];
            int r = cur / cols, c = cur % cols;
            for (int d = 0; d < 4; d++) {
                int nr = r + dr[d], nc = c + dc[d];
                if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
                    int ni = nr * cols + nc;
                    if (g[ni] == 1) {
                        g[ni] = 2;
                        unreached--;
                        queue[qt++] = ni;
                    }
                }
            }
        }
        minutes++;
    }
    free(g); free(queue);
    return unreached == 0 ? minutes : -1;
}`,
          rust: `use std::collections::VecDeque;

pub fn signal_spread_minutes(grid: &[Vec<i32>]) -> i32 {
    let rows = grid.len();
    let cols = grid[0].len();
    let mut g = grid.to_vec();
    let mut queue = VecDeque::new();
    let mut unreached = 0usize;

    for r in 0..rows {
        for c in 0..cols {
            if g[r][c] == 2 {
                queue.push_back((r, c));
            } else if g[r][c] == 1 {
                unreached += 1;
            }
        }
    }
    if unreached == 0 {
        return 0;
    }

    let dirs = [(1isize, 0isize), (-1, 0), (0, 1), (0, -1)];
    let mut minutes = 0;
    while !queue.is_empty() && unreached > 0 {
        let wave_size = queue.len();
        for _ in 0..wave_size {
            let (r, c) = queue.pop_front().unwrap();
            for &(dr, dc) in &dirs {
                let nr = r as isize + dr;
                let nc = c as isize + dc;
                if nr >= 0 && nr < rows as isize && nc >= 0 && nc < cols as isize {
                    let (nu, ncu) = (nr as usize, nc as usize);
                    if g[nu][ncu] == 1 {
                        g[nu][ncu] = 2;
                        unreached -= 1;
                        queue.push_back((nu, ncu));
                    }
                }
            }
        }
        minutes += 1;
    }
    if unreached == 0 { minutes } else { -1 }
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "একাধিক উৎস থেকে সমান্তরাল দূরত্ব বের করতে সবসময় মাল্টি-সোর্স লেভেল-অর্ডার BFS ব্যবহার করুন — এটি একক পাসে `O(R*C)` সময়ে সঠিক উত্তর দেয়।",
        en: "Always reach for multi-source level-order BFS when waves spread simultaneously from multiple origins.",
      },
      rows: [
        {
          label: "Minute Simulation",
          time: "O(R*C*(R+C))",
          space: "O(R*C)",
          bestWhen: { bn: "শুধু ধারণা বোঝার জন্য", en: "Quick mental trace" },
          verdict: { bn: "ধীর", en: "Too slow" },
        },
        {
          label: "Per-Source BFS",
          time: "O(S*R*C)",
          space: "O(R*C)",
          bestWhen: { bn: "অল্প সোর্স (S <= 2)", en: "Tiny source count" },
          verdict: { bn: "অপ্রয়োজনীয় কাজ", en: "Redundant" },
        },
        {
          label: "Multi-Source BFS",
          time: "O(R*C)",
          space: "O(R*C)",
          bestWhen: { bn: "সব গ্রিড ওয়েভ সমস্যা", en: "All grid wave problems" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "`while` লুপের শর্তে `unreached > 0` না দিলে শেষ লেভেল থেকে নতুন কিছু না ছড়ালেও `minutes` ১ বেশি গণনা হয়ে যাবে (off-by-one bug)!",
        en: "Forgetting `&& unreached > 0` in the `while` condition increments `minutes` on the final empty wave (off-by-one error).",
      },
      {
        bn: "নেবার `1` কে কিউ থেকে বের করার সময় নয়, কিউতে ঢোকানোর সময়ই `2` মার্ক করুন — না হলে একই সেল একাধিকবার কিউতে ঢুকবে!",
        en: "Mark adjacent `1`s as `2` when enqueuing, not when dequeuing, to prevent duplicate queue entries.",
      },
    ],
    entryFn: "signalSpreadMinutes",
    starterCode: {
      js: `function signalSpreadMinutes(grid) {
  // 0 = empty, 1 = unreached node, 2 = active signal source
  // Return minutes until all 1s are reached, or -1 if impossible
  return -1;
}`,
      csharp: `public class Solution {
    public int SignalSpreadMinutes(int[][] grid) {
        return -1;
    }
}`,
      c: `int signalSpreadMinutes(const int *grid, int rows, int cols) {
    return -1;
}`,
      rust: `pub fn signal_spread_minutes(grid: &[Vec<i32>]) -> i32 {
    -1
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: "[[2,1,1],[1,1,0],[0,1,1]]",
        argsJson: "[[[2,1,1],[1,1,0],[0,1,1]]]",
        expectedJson: "4",
      },
      {
        id: "t2",
        inputDisplay: "[[2,1,1],[0,1,1],[1,0,1]]",
        argsJson: "[[[2,1,1],[0,1,1],[1,0,1]]]",
        expectedJson: "-1",
        explanation: { bn: "নিচের বাম `1` বিচ্ছিন্ন।", en: "Bottom-left `1` is unreachable." },
      },
      {
        id: "t3",
        inputDisplay: "[[0,2]]",
        argsJson: "[[[0,2]]]",
        expectedJson: "0",
        explanation: { bn: "কোনো `1` নেই।", en: "Zero unreached nodes initially." },
      },
      {
        id: "t4",
        inputDisplay: "[[2,0,1]]",
        argsJson: "[[[2,0,1]]]",
        expectedJson: "-1",
        explanation: { bn: "মাঝখানের `0` সিগন্যাল আটকে দিয়েছে।", en: "Blocked by empty cell." },
      },
      {
        id: "t5",
        inputDisplay: "[[2,1,1,1,2],[1,0,1,0,1]]",
        argsJson: "[[[2,1,1,1,2],[1,0,1,0,1]]]",
        expectedJson: "3",
        explanation: {
          bn: "দুই প্রান্তের দুটি `2` থেকে একসাথে ছড়িয়ে মিনিট ২-এ `(0,2)` ও মিনিট ৩-এ নিচের `(1,2)` পৌঁছায়।",
          en: "Simultaneous spread from both corners reaches `(0,2)` at minute 2 and `(1,2)` at minute 3.",
        },
      },
    ],
    relatedLessonSlug: "graphs-bfs-dfs",
  },
  {
    slug: "min-cable-network-cost",
    number: 41,
    patternId: "advanced-graphs",
    difficulty: "Medium",
    rating: 1600,
    title: {
      bn: "ন্যূনতম কেবল নেটওয়ার্ক খরচ",
      en: "Min Cable Network Cost",
    },
    summary: {
      bn: "একটি অ-নির্দেশিত ওজনযুক্ত গ্রাফে সবগুলো `n` সার্ভার নোডকে সংযুক্ত করতে Minimum Spanning Tree (MST) এর সর্বনিম্ন মোট খরচ বের করুন; অসম্ভব হলে `-1` রিটার্ন করুন।",
      en: "Compute the Minimum Spanning Tree total cost connecting all `n` undirected nodes given weighted edges `[u, v, w]`, or return `-1` if disconnected.",
    },
    statement: [
      {
        bn: "`0` থেকে `n - 1` পর্যন্ত `n` টি ডেটাসেন্টার নোড এবং সম্ভাব্য কেবল সংযোগের তালিকা `edges` দেওয়া হয়েছে, যেখানে প্রতিটি `[u, v, w]` মানে `u` ও `v` এর মধ্যে দ্বিমুখী (undirected) কেবল বসাতে খরচ `w`।",
        en: "You are given `n` nodes labeled `0` to `n - 1` and undirected weighted edges `[u, v, w]`, representing the cost `w` to connect nodes `u` and `v`.",
      },
      {
        bn: "সবগুলো নোড পরস্পরের সাথে যুক্ত রাখতে (একটি Minimum Spanning Tree তৈরি করতে) সর্বনিম্ন মোট কেবল খরচ রিটার্ন করুন। গ্রাফটি বিচ্ছিন্ন (disconnected) হলে `-1` রিটার্ন করুন। প্যারালাল এজ ও সেল্ফ-লুপ থাকতে পারে এবং `n === 1` হলে খরচ `0`।",
        en: "Return the minimum total cost needed to connect all `n` nodes (the MST weight), or `-1` if the graph is disconnected. Parallel edges and self-loops may appear; a single node (`n === 1`) has cost `0`.",
      },
    ],
    examples: [
      {
        input: "n = 4, edges = [[0,1,1],[0,2,4],[1,2,2],[1,3,5],[2,3,3]]",
        output: "6",
        explanation: {
          bn: "সবচেয়ে কম খরচের স্প্যানিং ট্রি: `[0,1,1]`, `[1,2,2]`, `[2,3,3]`। মোট খরচ `1 + 2 + 3 = 6`।",
          en: "Optimal MST picks `[0,1,1]`, `[1,2,2]`, and `[2,3,3]` for a total cost of `6`.",
        },
      },
      {
        input: "n = 4, edges = [[0,1,3],[2,3,5]]",
        output: "-1",
        explanation: {
          bn: "`{0,1}` ও `{2,3}` দুটি আলাদা কম্পোনেন্ট — সব নোড যুক্ত করা সম্ভব নয়।",
          en: "Components `{0,1}` and `{2,3}` cannot be connected.",
        },
      },
    ],
    constraints: [
      "1 <= n <= 10^4",
      "0 <= edges.length <= 10^5",
      "0 <= u, v < n, 0 <= w <= 10^6",
      "Return -1 if graph cannot span all n nodes",
    ],
    hints: [
      {
        bn: "`n` নোডের একটি স্প্যানিং ট্রিতে ঠিক `n - 1` টি এজ থাকে এবং কোনো সাইকেল থাকে না।",
        en: "Any spanning tree over `n` nodes contains exactly `n - 1` edges and zero cycles.",
      },
      {
        bn: "Kruskal's পদ্ধতিতে সব এজ ওজন অনুযায়ী ছোট থেকে বড় সাজিয়ে নিই এবং Disjoint Set Union (DSU) ব্যবহার করে দুটি ভিন্ন কম্পোনেন্ট যুক্ত করা গেলেই এজটি নিই।",
        en: "Kruskal's sorts edges by weight ascending and uses a Disjoint Set Union (DSU) to greedily add each edge linking two distinct components.",
      },
      {
        bn: "শেষে যুক্ত হওয়া এজের সংখ্যা `used === n - 1` না হলে গ্রাফটি বিচ্ছিন্ন — `-1` রিটার্ন করুন।",
        en: "If fewer than `n - 1` edges were accepted, the graph is disconnected — return `-1`.",
      },
    ],
    breakdown: [
      {
        bn: "`n <= 1` হলে কোনো কেবল লাগে না, সরাসরি `0` রিটার্ন করুন।",
        en: "Handle the trivial case: `n <= 1` requires `0` cost.",
      },
      {
        bn: "গ্রিডি নিয়ম প্রয়োগ করুন: কম খরচের এজটি যদি সাইকেল তৈরি না করে তবে সেটি সবসময় নিরাপদে MST-তে নেওয়া যায় (Cut Property)।",
        en: "Apply the MST cut property: always add the cheapest edge that connects two previously separate components.",
      },
      {
        bn: "DSU (Path Compression + Union by Rank) দিয়ে দ্রুত যাচাই করুন `find(u) !== find(v)` কি না।",
        en: "Use DSU with path compression and union by rank for near-`O(1)` cycle checks.",
      },
      {
        bn: "`used === n - 1` হতেই লুপ থেকে বেরিয়ে আসুন; শেষে `used === n - 1 ? total : -1`।",
        en: "Stop early once `used === n - 1`; return `used === n - 1 ? total : -1`.",
      },
    ],
    approaches: [
      {
        id: "brute-prim-scan",
        label: {
          bn: "Prim's (লিনিয়ার মিনিমাম স্ক্যান)",
          en: "Prim's with Linear Scan",
        },
        badge: "Brute Force",
        intuition: {
          bn: "কোনো হিপ বা DSU ছাড়াই নোড `0` থেকে শুরু করে প্রতি ধাপে লিনিয়ার লুপে অব্যবহৃত সবচেয়ে কম খরচের সংযোগ নোডটি বেছে নিয়ে MST বড় করি। ঘন (dense) গ্রাফে এটি আসলে ভালো কাজ করে!",
          en: "Grow the MST from node `0` without a heap by scanning all `n` nodes each round to pick the cheapest crossing edge. Simple and actually strong on dense graphs.",
        },
        steps: [
          {
            bn: "অ্যাডজেসেন্সি লিস্ট বানান (`u <-> v`, ওজন `w`; সেল্ফ-লুপ বাদ)।",
            en: "Build undirected adjacency list (skipping self-loops).",
          },
          {
            bn: "`minEdge` অ্যারে `Infinity` দিয়ে শুরু করুন এবং `minEdge[0] = 0`।",
            en: "Initialize `minEdge` to `Infinity` with `minEdge[0] = 0`.",
          },
          {
            bn: "`n` রাউন্ডে সর্বনিম্ন অব্যবহৃত নোড `u` তুলে `total += minEdge[u]` করুন ও তার নেবার আপডেট করুন।",
            en: "In `n` steps pick the smallest unused `u`; if unreachable return `-1`; otherwise relax its neighbors.",
          },
        ],
        timeComplexity: "O(V^2 + E)",
        spaceComplexity: "O(V + E)",
        timeExplain: {
          bn: "প্রতিটি রাউন্ডে `V` টি নোড স্ক্যান করায় মোট `O(V^2 + E)`।",
          en: "Scanning `V` nodes in each of `V` rounds takes `O(V^2 + E)`.",
        },
        spaceExplain: {
          bn: "অ্যাডজেসেন্সি লিস্ট ও দুটি `V`-আকারের অ্যারে।",
          en: "Stores adjacency list plus `inMst` and `minEdge` arrays.",
        },
        pros: {
          bn: "হিপ বা DSU না জেনেও পরিষ্কারভাবে MST বের করা যায়।",
          en: "Zero extra data structures beyond basic arrays.",
        },
        cons: {
          bn: "বড় স্পার্স গ্রাফে (`V = 10^4`) দ্বিঘাত সময়ের কারণে ধীর।",
          en: "Slow on large sparse graphs compared to heap Prim's or Kruskal's.",
        },
        code: {
          js: `function minCableCost(n, edges) {
  if (n <= 1) return 0;
  const adj = Array.from({ length: n }, () => []);
  for (let i = 0; i < edges.length; i++) {
    const [u, v, w] = edges[i];
    if (u === v) continue;
    adj[u].push([v, w]);
    adj[v].push([u, w]);
  }

  const inMst = new Uint8Array(n);
  const minEdge = new Array(n).fill(Infinity);
  minEdge[0] = 0;
  let total = 0;

  for (let step = 0; step < n; step++) {
    let u = -1;
    let best = Infinity;
    for (let i = 0; i < n; i++) {
      if (!inMst[i] && minEdge[i] < best) {
        best = minEdge[i];
        u = i;
      }
    }
    if (u === -1) return -1;
    inMst[u] = 1;
    total += best;
    const nbrs = adj[u];
    for (let i = 0; i < nbrs.length; i++) {
      const [v, w] = nbrs[i];
      if (!inMst[v] && w < minEdge[v]) minEdge[v] = w;
    }
  }
  return total;
}`,
          csharp: `public int MinCableCostLinearPrim(int n, int[][] edges) {
    if (n <= 1) return 0;
    var adj = new List<(int to, int w)>[n];
    for (int i = 0; i < n; i++) adj[i] = new();
    foreach (var e in edges) {
        if (e[0] == e[1]) continue;
        adj[e[0]].Add((e[1], e[2]));
        adj[e[1]].Add((e[0], e[2]));
    }
    var inMst = new bool[n];
    var minEdge = new long[n];
    Array.Fill(minEdge, long.MaxValue);
    minEdge[0] = 0;
    long total = 0;
    for (int step = 0; step < n; step++) {
        int u = -1;
        long best = long.MaxValue;
        for (int i = 0; i < n; i++) {
            if (!inMst[i] && minEdge[i] < best) { best = minEdge[i]; u = i; }
        }
        if (u == -1) return -1;
        inMst[u] = true;
        total += best;
        foreach (var (v, w) in adj[u]) {
            if (!inMst[v] && w < minEdge[v]) minEdge[v] = w;
        }
    }
    return (int)total;
}`,
          c: `#include <stdlib.h>

typedef struct { int to; int w; int next; } MEdge;

long long minCableCostLinearPrim(int n, int (*edges)[3], int m) {
    if (n <= 1) return 0;
    int *head = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) head[i] = -1;
    MEdge *adj = malloc(sizeof(MEdge) * (size_t)(2 * m + 1));
    int ec = 0;
    for (int i = 0; i < m; i++) {
        int u = edges[i][0], v = edges[i][1], w = edges[i][2];
        if (u == v) continue;
        adj[ec] = (MEdge){ v, w, head[u] }; head[u] = ec++;
        adj[ec] = (MEdge){ u, w, head[v] }; head[v] = ec++;
    }
    const long long INF = (1LL << 60);
    unsigned char *inMst = calloc((size_t)n, 1);
    long long *minEdge = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) minEdge[i] = INF;
    minEdge[0] = 0;
    long long total = 0;
    for (int step = 0; step < n; step++) {
        int u = -1;
        long long best = INF;
        for (int i = 0; i < n; i++) {
            if (!inMst[i] && minEdge[i] < best) { best = minEdge[i]; u = i; }
        }
        if (u == -1) { total = -1; break; }
        inMst[u] = 1;
        total += best;
        for (int e = head[u]; e != -1; e = adj[e].next) {
            int v = adj[e].to;
            if (!inMst[v] && adj[e].w < minEdge[v]) minEdge[v] = adj[e].w;
        }
    }
    free(head); free(adj); free(inMst); free(minEdge);
    return total;
}`,
          rust: `pub fn min_cable_cost_linear_prim(n: usize, edges: &[[usize; 3]]) -> i64 {
    if n <= 1 { return 0; }
    let mut adj = vec![Vec::new(); n];
    for e in edges {
        if e[0] == e[1] { continue; }
        adj[e[0]].push((e[1], e[2] as i64));
        adj[e[1]].push((e[0], e[2] as i64));
    }
    let mut in_mst = vec![false; n];
    let mut min_edge = vec![i64::MAX; n];
    min_edge[0] = 0;
    let mut total = 0i64;
    for _ in 0..n {
        let mut pick = None;
        let mut best = i64::MAX;
        for i in 0..n {
            if !in_mst[i] && min_edge[i] < best {
                best = min_edge[i];
                pick = Some(i);
            }
        }
        let Some(u) = pick else { return -1 };
        in_mst[u] = true;
        total += best;
        for &(v, w) in &adj[u] {
            if !in_mst[v] && w < min_edge[v] {
                min_edge[v] = w;
            }
        }
    }
    total
}`,
        },
      },
      {
        id: "better-prim-heap",
        label: {
          bn: "Prim's + বাইনারি মিন-হিপ",
          en: "Prim's with Binary Min-Heap",
        },
        badge: "Better",
        intuition: {
          bn: "লিনিয়ার স্ক্যানের বদলে বাইনারি মিন-হিপে `[ওজন, নোড]` রাখি, ফলে প্রতিটি ধাপে সবচেয়ে সস্তা সংযোগটি `O(log V)` সময়ে বের হয়।",
          en: "Replace the linear scan with a binary min-heap of `[weight, node]` entries so finding the cheapest frontier edge takes `O(log V)`.",
        },
        steps: [
          {
            bn: "অ-নির্দেশিত অ্যাডজেসেন্সি লিস্ট তৈরি করুন।",
            en: "Build undirected adjacency list (ignoring self-loops).",
          },
          {
            bn: "হিপে `[0, 0]` পুশ করে `added = 0`, `total = 0` রাখুন।",
            en: "Seed min-heap with `[0, 0]`, setting `added = 0` and `total = 0`.",
          },
          {
            bn: "`[w, u]` পপ করুন; `inMst[u]` হলে স্কিপ; না হলে `total += w`, `added++` ও অব্যবহৃত নেবার পুশ করুন।",
            en: "Pop `[w, u]`; skip if already in MST; otherwise include it and push outgoing edges to unvisited neighbors.",
          },
          {
            bn: "`added === n ? total : -1` রিটার্ন করুন।",
            en: "Return `added === n ? total : -1`.",
          },
        ],
        timeComplexity: "O((V + E) log V)",
        spaceComplexity: "O(V + E)",
        timeExplain: {
          bn: "প্রতিটি এজ সর্বোচ্চ একবার হিপে ঢোকে ও বের হয়।",
          en: "Each edge triggers at most one push/pop on the min-heap.",
        },
        spaceExplain: {
          bn: "অ্যাডজেসেন্সি লিস্ট ও লেজি হিপ এন্ট্রি মিলে `O(V + E)`।",
          en: "Adjacency list and lazy heap entries occupy `O(V + E)`.",
        },
        pros: {
          bn: "স্পার্স ও মিডিয়াম গ্রাফে দ্রুত এবং আগে থেকেই `added === n` হলে থামা যায়।",
          en: "Fast on sparse graphs and terminates as soon as all `n` nodes join.",
        },
        cons: {
          bn: "JS-এ নিজের হাতে মিন-হিপ লিখতে হয়, যেখানে Kruskal's কোড অনেক ছোট।",
          en: "Requires writing a binary heap in JS; Kruskal's is much shorter.",
        },
        code: {
          js: `function minCableCost(n, edges) {
  if (n <= 1) return 0;
  const adj = Array.from({ length: n }, () => []);
  for (let i = 0; i < edges.length; i++) {
    const [u, v, w] = edges[i];
    if (u === v) continue;
    adj[u].push([v, w]);
    adj[v].push([u, w]);
  }

  const heap = [[0, 0]];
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
        let b = i;
        const l = 2 * i + 1;
        const r = 2 * i + 2;
        if (l < heap.length && heap[l][0] < heap[b][0]) b = l;
        if (r < heap.length && heap[r][0] < heap[b][0]) b = r;
        if (b === i) break;
        const tmp = heap[i];
        heap[i] = heap[b];
        heap[b] = tmp;
        i = b;
      }
    }
    return top;
  }

  const inMst = new Uint8Array(n);
  let total = 0;
  let added = 0;
  while (heap.length > 0 && added < n) {
    const [w, u] = pop();
    if (inMst[u]) continue;
    inMst[u] = 1;
    total += w;
    added++;
    const nbrs = adj[u];
    for (let i = 0; i < nbrs.length; i++) {
      const [v, nw] = nbrs[i];
      if (!inMst[v]) push([nw, v]);
    }
  }
  return added === n ? total : -1;
}`,
          csharp: `public int MinCableCostPrimHeap(int n, int[][] edges) {
    if (n <= 1) return 0;
    var adj = new List<(int to, int w)>[n];
    for (int i = 0; i < n; i++) adj[i] = new();
    foreach (var e in edges) {
        if (e[0] == e[1]) continue;
        adj[e[0]].Add((e[1], e[2]));
        adj[e[1]].Add((e[0], e[2]));
    }
    var inMst = new bool[n];
    var pq = new PriorityQueue<int, int>();
    pq.Enqueue(0, 0);
    long total = 0;
    int added = 0;
    while (pq.TryDequeue(out int u, out int w) && added < n) {
        if (inMst[u]) continue;
        inMst[u] = true;
        total += w;
        added++;
        foreach (var (v, nw) in adj[u]) {
            if (!inMst[v]) pq.Enqueue(v, nw);
        }
    }
    return added == n ? (int)total : -1;
}`,
          c: `typedef struct { int w; int u; } PrimItem;

static void pPush(PrimItem *h, int *sz, int w, int u) {
    int i = (*sz)++;
    h[i] = (PrimItem){ w, u };
    while (i > 0) {
        int p = (i - 1) / 2;
        if (h[p].w <= h[i].w) break;
        PrimItem t = h[p]; h[p] = h[i]; h[i] = t;
        i = p;
    }
}

static PrimItem pPop(PrimItem *h, int *sz) {
    PrimItem top = h[0];
    h[0] = h[--(*sz)];
    int i = 0;
    for (;;) {
        int b = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < *sz && h[l].w < h[b].w) b = l;
        if (r < *sz && h[r].w < h[b].w) b = r;
        if (b == i) break;
        PrimItem t = h[i]; h[i] = h[b]; h[b] = t;
        i = b;
    }
    return top;
}`,
          rust: `use std::cmp::Reverse;
use std::collections::BinaryHeap;

pub fn min_cable_cost_prim_heap(n: usize, edges: &[[usize; 3]]) -> i64 {
    if n <= 1 { return 0; }
    let mut adj = vec![Vec::new(); n];
    for e in edges {
        if e[0] == e[1] { continue; }
        adj[e[0]].push((e[1], e[2] as i64));
        adj[e[1]].push((e[0], e[2] as i64));
    }
    let mut in_mst = vec![false; n];
    let mut heap = BinaryHeap::new();
    heap.push(Reverse((0i64, 0usize)));
    let mut total = 0i64;
    let mut added = 0usize;
    while let Some(Reverse((w, u))) = heap.pop() {
        if in_mst[u] { continue; }
        in_mst[u] = true;
        total += w;
        added += 1;
        if added == n { break; }
        for &(v, nw) in &adj[u] {
            if !in_mst[v] {
                heap.push(Reverse((nw, v)));
            }
        }
    }
    if added == n { total } else { -1 }
}`,
        },
      },
      {
        id: "optimal-kruskal-dsu",
        label: {
          bn: "Kruskal's + DSU (Path Compression)",
          en: "Kruskal's Algorithm + DSU",
        },
        badge: "Optimal",
        intuition: {
          bn: "সব এজকে একবার ওজন অনুযায়ী ছোট থেকে বড় সাজিয়ে নিই। এরপর DSU (Path Compression + Union by Rank) দিয়ে প্রতিটি এজ পরীক্ষা করে ভিন্ন কম্পোনেন্ট যুক্ত করলেই সেটি MST-তে নিই। `used === n - 1` হলেই কাজ শেষ!",
          en: "Sort edges once by ascending weight, then greedily accept each edge uniting two distinct DSU components (with path compression and union by rank). Stop as soon as `n - 1` edges are accepted.",
        },
        steps: [
          {
            bn: "`n <= 1` হলে `0` রিটার্ন করুন।",
            en: "Return `0` if `n <= 1`.",
          },
          {
            bn: "এজ তালিকা কপি করে ওজন `e[2]` অনুযায়ী ascending সাজান।",
            en: "Copy and sort edges by weight `e[2]` ascending.",
          },
          {
            bn: "Path Compression ও Union by Rank সহ DSU ইনিশিয়ালাইজ করুন।",
            en: "Initialize DSU arrays (`parent`, `rank`) of size `n`.",
          },
          {
            bn: "প্রতিটি `[u, v, w]` এ `union(u, v)` সফল হলে `total += w`, `used++`; `used === n - 1` হলে থামুন।",
            en: "For each `[u, v, w]`, if `union(u, v)` merges two sets, add `w` and increment `used`; break at `n - 1`.",
          },
        ],
        timeComplexity: "O(E log E)",
        spaceComplexity: "O(V + E)",
        timeExplain: {
          bn: "এজ সর্টিং `O(E log E)` ডমিনেট করে; DSU অপারেশনগুলো অ্যামরটাইজড `O(alpha(V))` (~ধ্রুবক)।",
          en: "Dominated by sorting edges; DSU union/find is amortized `O(alpha(V))`.",
        },
        spaceExplain: {
          bn: "অ্যাডজেসেন্সি লিস্ট লাগে না; শুধু সর্টেড এজ কপি ও `parent`/`rank` অ্যারে।",
          en: "No adjacency list required — only DSU arrays and the sorted edge copy.",
        },
        pros: {
          bn: "খুব ছোট, সহজ, ক্যাশ-ফ্রেন্ডলি এবং সেল্ফ-লুপ ও প্যারালাল এজ স্বয়ংক্রিয়ভাবে হ্যান্ডেল করে।",
          en: "Compact, clean, cache-friendly, and naturally ignores self-loops and worse parallel edges.",
        },
        cons: {
          bn: "অত্যন্ত ঘন গ্রাফে (`E ≈ V^2`) লিনিয়ার Prim's দ্রুততর হতে পারে।",
          en: "On ultra-dense graphs (`E ≈ V^2`), array-based Prim's can beat edge sorting.",
        },
        code: {
          js: `function minCableCost(n, edges) {
  if (n <= 1) return 0;
  const sorted = edges.slice().sort((a, b) => a[2] - b[2]);
  const parent = new Int32Array(n);
  const rank = new Uint8Array(n);
  for (let i = 0; i < n; i++) parent[i] = i;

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

  function union(a, b) {
    let ra = find(a);
    let rb = find(b);
    if (ra === rb) return false;
    if (rank[ra] < rank[rb]) {
      const tmp = ra;
      ra = rb;
      rb = tmp;
    }
    parent[rb] = ra;
    if (rank[ra] === rank[rb]) rank[ra]++;
    return true;
  }

  let total = 0;
  let used = 0;
  for (let i = 0; i < sorted.length; i++) {
    const [u, v, w] = sorted[i];
    if (union(u, v)) {
      total += w;
      used++;
      if (used === n - 1) return total;
    }
  }
  return -1;
}`,
          csharp: `public class Solution {
    public int MinCableCost(int n, int[][] edges) {
        if (n <= 1) return 0;
        var sorted = (int[][])edges.Clone();
        Array.Sort(sorted, (a, b) => a[2].CompareTo(b[2]));

        var parent = new int[n];
        var rank = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;

        int Find(int x) {
            while (parent[x] != x) {
                parent[x] = parent[parent[x]];
                x = parent[x];
            }
            return x;
        }

        bool Union(int a, int b) {
            int ra = Find(a), rb = Find(b);
            if (ra == rb) return false;
            if (rank[ra] < rank[rb]) (ra, rb) = (rb, ra);
            parent[rb] = ra;
            if (rank[ra] == rank[rb]) rank[ra]++;
            return true;
        }

        long total = 0;
        int used = 0;
        foreach (var e in sorted) {
            if (Union(e[0], e[1])) {
                total += e[2];
                if (++used == n - 1) return (int)total;
            }
        }
        return -1;
    }
}`,
          c: `#include <stdlib.h>

typedef struct { int u; int v; int w; } KEdge;

static int cmpKEdge(const void *a, const void *b) {
    return ((const KEdge *)a)->w - ((const KEdge *)b)->w;
}

static int dsuFind(int *parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

long long minCableCost(int n, int (*edges)[3], int m) {
    if (n <= 1) return 0;
    KEdge *sorted = malloc(sizeof(KEdge) * (size_t)(m > 0 ? m : 1));
    for (int i = 0; i < m; i++) {
        sorted[i] = (KEdge){ edges[i][0], edges[i][1], edges[i][2] };
    }
    qsort(sorted, (size_t)m, sizeof(KEdge), cmpKEdge);

    int *parent = malloc(sizeof(int) * (size_t)n);
    int *rank = calloc((size_t)n, sizeof(int));
    for (int i = 0; i < n; i++) parent[i] = i;

    long long total = 0;
    int used = 0;
    for (int i = 0; i < m; i++) {
        int ra = dsuFind(parent, sorted[i].u);
        int rb = dsuFind(parent, sorted[i].v);
        if (ra != rb) {
            if (rank[ra] < rank[rb]) { int t = ra; ra = rb; rb = t; }
            parent[rb] = ra;
            if (rank[ra] == rank[rb]) rank[ra]++;
            total += sorted[i].w;
            if (++used == n - 1) break;
        }
    }
    free(sorted); free(parent); free(rank);
    return used == n - 1 ? total : -1;
}`,
          rust: `pub fn min_cable_cost(n: usize, edges: &[[usize; 3]]) -> i64 {
    if n <= 1 {
        return 0;
    }
    let mut sorted = edges.to_vec();
    sorted.sort_by_key(|e| e[2]);

    let mut parent: Vec<usize> = (0..n).collect();
    let mut rank = vec![0u8; n];

    fn find(parent: &mut [usize], mut x: usize) -> usize {
        while parent[x] != x {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        x
    }

    let mut total = 0i64;
    let mut used = 0usize;
    for e in sorted {
        let mut ra = find(&mut parent, e[0]);
        let mut rb = find(&mut parent, e[1]);
        if ra != rb {
            if rank[ra] < rank[rb] {
                std::mem::swap(&mut ra, &mut rb);
            }
            parent[rb] = ra;
            if rank[ra] == rank[rb] {
                rank[ra] += 1;
            }
            total += e[2] as i64;
            used += 1;
            if used == n - 1 {
                return total;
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
        bn: "সাধারণ স্পার্স বা মিডিয়াম গ্রাফে MST বের করতে Kruskal's + DSU সবচেয়ে ক্লিন ও ইন্টারভিউ-বান্ধব সমাধান।",
        en: "Kruskal's with DSU is the cleanest default for MST problems; switch to array-based Prim's only for very dense graphs.",
      },
      rows: [
        {
          label: "Prim's Linear Scan",
          time: "O(V^2 + E)",
          space: "O(V + E)",
          bestWhen: { bn: "অত্যন্ত ঘন গ্রাফ (E ~ V^2)", en: "Dense graphs (E ~ V^2)" },
          verdict: { bn: "ঘন গ্রাফে ভালো", en: "Good if dense" },
        },
        {
          label: "Prim's + Min-Heap",
          time: "O((V+E) log V)",
          space: "O(V + E)",
          bestWhen: { bn: "অ্যাডজেসেন্সি লিস্ট রেডি থাকলে", en: "Existing adjacency list" },
          verdict: { bn: "ভালো", en: "Good" },
        },
        {
          label: "Kruskal's + DSU",
          time: "O(E log E)",
          space: "O(V + E)",
          bestWhen: { bn: "এজ-লিস্ট ইনপুট ও সব সাধারণ MST", en: "Edge-list MST (default)" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "`used === n - 1` চেক না করলে বিচ্ছিন্ন (disconnected) গ্রাফে আংশিক ফরেস্টের যোগফল রিটার্ন হয়ে যাবে, `-1` নয়!",
        en: "Always check `used === n - 1` before returning the total, otherwise disconnected graphs wrongly return a partial forest sum.",
      },
      {
        bn: "সেল্ফ-লুপ `[u, u, w]` এবং একই দুই নোডের একাধিক প্যারালাল এজ DSU-তে স্বয়ংক্রিয়ভাবে বাদ পড়লেও অ্যাডজেসেন্সি লিস্ট বানানোর সময় সেল্ফ-লুপ বাদ দেওয়া ভালো।",
        en: "DSU naturally skips self-loops and worse parallel edges; when using Prim's, skip `u === v` explicitly.",
      },
    ],
    entryFn: "minCableCost",
    starterCode: {
      js: `function minCableCost(n, edges) {
  // edges: array of [u, v, w] undirected weighted edges
  // Return MST total cost to connect all n nodes, or -1 if disconnected
  return -1;
}`,
      csharp: `public class Solution {
    public int MinCableCost(int n, int[][] edges) {
        return -1;
    }
}`,
      c: `long long minCableCost(int n, int (*edges)[3], int m) {
    return -1;
}`,
      rust: `pub fn min_cable_cost(n: usize, edges: &[[usize; 3]]) -> i64 {
    -1
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: "4, [[0,1,1],[0,2,4],[1,2,2],[1,3,5],[2,3,3]]",
        argsJson: "[4, [[0,1,1],[0,2,4],[1,2,2],[1,3,5],[2,3,3]]]",
        expectedJson: "6",
      },
      {
        id: "t2",
        inputDisplay: "4, [[0,1,3],[2,3,5]]",
        argsJson: "[4, [[0,1,3],[2,3,5]]]",
        expectedJson: "-1",
        explanation: { bn: "বিচ্ছিন্ন গ্রাফ।", en: "Disconnected graph." },
      },
      {
        id: "t3",
        inputDisplay: "1, []",
        argsJson: "[1, []]",
        expectedJson: "0",
        explanation: { bn: "একটি নোডে কোনো কেবল লাগে না।", en: "Single node needs zero cable." },
      },
      {
        id: "t4",
        inputDisplay: "3, [[0,1,10],[0,1,2],[1,2,4],[0,2,7],[0,0,1]]",
        argsJson: "[3, [[0,1,10],[0,1,2],[1,2,4],[0,2,7],[0,0,1]]]",
        expectedJson: "6",
        explanation: {
          bn: "প্যারালাল এজ ও সেল্ফ-লুপ উপেক্ষা করে সবচেয়ে সস্তা এজ বেছে নেয়।",
          en: "Handles parallel edges and self-loops properly.",
        },
      },
      {
        id: "t5",
        inputDisplay: "5, [[0,1,6],[0,2,1],[1,2,5],[1,3,3],[2,3,5],[2,4,4],[3,4,2]]",
        argsJson: "[5, [[0,1,6],[0,2,1],[1,2,5],[1,3,3],[2,3,5],[2,4,4],[3,4,2]]]",
        expectedJson: "10",
      },
    ],
    relatedLessonSlug: "graphs-bfs-dfs",
  },
  {
    slug: "cheapest-bounded-hop",
    number: 42,
    patternId: "advanced-graphs",
    difficulty: "Medium",
    rating: 1700,
    title: {
      bn: "সীমিত-স্টপে সবচেয়ে সস্তা রুট",
      en: "Cheapest Bounded-Hop Route",
    },
    summary: {
      bn: "সর্বোচ্চ `maxStops` টি মধ্যবর্তী স্টপ (অর্থাৎ `maxStops + 1` টি ফ্লাইট এজ) ব্যবহার করে `src` থেকে `dst` পৌঁছানোর সর্বনিম্ন খরচ বের করুন; অসম্ভব হলে `-1`।",
      en: "Find the minimum flight cost from `src` to `dst` using at most `maxStops` intermediate stops (`maxStops + 1` edges), or `-1` if unreachable.",
    },
    statement: [
      {
        bn: "`0` থেকে `n - 1` পর্যন্ত `n` টি শহর এবং ডাইরেক্টেড ফ্লাইট `flights` দেওয়া হয়েছে, যেখানে `[from, to, price]` মানে `from` থেকে `to` তে যাওয়ার ভাড়া `price`।",
        en: "There are `n` cities (`0` to `n - 1`) connected by directed flights `[from, to, price]` indicating a flight from `from` to `to` costing `price`.",
      },
      {
        bn: "সর্বোচ্চ `maxStops` টি মধ্যবর্তী শহর (stops) ব্যবহার করে `src` থেকে `dst` পৌঁছানোর সর্বনিম্ন খরচ রিটার্ন করুন। নির্দিষ্ট স্টপ সীমার মধ্যে গন্তব্যে পৌঁছানো না গেলে `-1` রিটার্ন করুন। `src === dst` হলে খরচ `0`।",
        en: "Return the cheapest price from `src` to `dst` with at most `maxStops` intermediate stops (at most `maxStops + 1` edges), or `-1` if no such route exists. If `src === dst`, return `0`.",
      },
    ],
    examples: [
      {
        input: "n = 4, flights = [[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]], src = 0, dst = 3, maxStops = 1",
        output: "700",
        explanation: {
          bn: "সবচেয়ে সস্তা পথ `0->1->2->3` (খরচ 400) এ ২টি স্টপ লাগে, যা সীমা (1) অতিক্রম করে। তাই বৈধ সেরা রুট `0->1->3` (খরচ 700)।",
          en: "Although `0->1->2->3` costs 400, it uses 2 stops (>1). The cheapest valid 1-stop route is `0->1->3` costing 700.",
        },
      },
      {
        input: "n = 3, flights = [[0,1,100],[1,2,100],[0,2,500]], src = 0, dst = 2, maxStops = 0",
        output: "500",
        explanation: {
          bn: "কোনো মধ্যবর্তী স্টপ নেওয়া যাবে না, তাই সরাসরি ফ্লাইট `0->2` এর খরচ `500`।",
          en: "With 0 intermediate stops allowed, only the direct flight `0->2` costing 500 is valid.",
        },
      },
    ],
    constraints: [
      "1 <= n <= 100",
      "0 <= flights.length <= n * (n - 1) / 2",
      "0 <= src, dst < n, 0 <= maxStops < n",
      "1 <= price <= 10^4",
    ],
    hints: [
      {
        bn: "সাধারণ Dijkstra এখানে ব্যর্থ হতে পারে — একটি কম খরচের পথ বেশি স্টপ ব্যবহার করে কোনো নোডকে আগেই ফাইনাল করে দিলে বৈধ কিন্তু সামান্য ব্যয়বহুল পথটি বাদ পড়ে যাবে!",
        en: "Naive Dijkstra fails here: a cheaper path with too many stops can lock out a slightly costlier path that stays within the stop limit.",
      },
      {
        bn: "`maxStops` টি মধ্যবর্তী স্টপ মানে ঠিক `maxStops + 1` টি এজ। তাই Bellman-Ford ঠিক `maxStops + 1` রাউন্ড চালালেই সমাধান মেলে!",
        en: "At most `maxStops` stops equals at most `maxStops + 1` edges — run exactly `maxStops + 1` rounds of Bellman-Ford.",
      },
      {
        bn: "প্রতিটি রাউন্ডে অবশ্যই আগের রাউন্ডের `dist` অ্যারের একটি স্ন্যাপশট কপি (`next = dist.slice()`) ব্যবহার করুন, নাহলে একই রাউন্ডে একাধিক এজ চেইন হয়ে স্টপ সীমা ভেঙে যাবে!",
        en: "Always relax into a snapshot copy `next = dist.slice()` so two edges cannot chain together within a single round.",
      },
    ],
    breakdown: [
      {
        bn: "`src === dst` হলে কোনো ফ্লাইট ছাড়াই খরচ `0`।",
        en: "Short-circuit: return `0` when `src === dst`.",
      },
      {
        bn: "কেন স্টপ-সীমা সাধারণ shortest path থেকে আলাদা তা বুঝুন: প্রতিটি নোডের জন্য `(node, edgesUsed)` স্টেট গুরুত্বপূর্ণ।",
        en: "Recognize that both cost and edges used matter — minimizing cost alone can violate the hop cap.",
      },
      {
        bn: "`dist[v]` তে `k` এজের মধ্যে `v`-তে পৌঁছানোর ন্যূনতম খরচ রাখুন এবং `k = 1 .. maxStops + 1` পর্যন্ত লেয়ার-বাই-লেয়ার রিলাক্স করুন।",
        en: "Relax distances strictly by layer `k = 1 .. maxStops + 1` using Bellman-Ford snapshots.",
      },
      {
        bn: "সব রাউন্ড শেষে `dist[dst]` অসীম হলে `-1`, না হলে `dist[dst]` রিটার্ন করুন।",
        en: "Return `-1` if `dist[dst]` remains unreachable, else `dist[dst]`.",
      },
    ],
    approaches: [
      {
        id: "brute-dfs-hops",
        label: {
          bn: "DFS হপ-বাজেট + ব্রাঞ্চ প্রুনিং",
          en: "DFS with Hop Budget & Pruning",
        },
        badge: "Brute Force",
        intuition: {
          bn: "সব সম্ভাব্য পথ `maxStops + 1` এজ পর্যন্ত ঘুরে দেখি এবং বর্তমান খরচ `best`-এর সমান বা বেশি হলে শাখাটি কেটে দিই। তবে সাইকেল ও ঘন গ্রাফে সূচকীয় সময় লাগতে পারে।",
          en: "Explore routes recursively with remaining hop budget `maxStops + 1`, pruning paths whose running cost already meets or exceeds `best`.",
        },
        steps: [
          {
            bn: "অ্যাডজেসেন্সি লিস্ট তৈরি করে `best = Infinity` রাখুন।",
            en: "Build adjacency list and initialize `best = Infinity`.",
          },
          {
            bn: "`u === dst` হলে `best = Math.min(best, cost)` আপডেট করুন।",
            en: "When `u === dst`, update `best = min(best, cost)`.",
          },
          {
            bn: "`edgesLeft === 0` হলে থামুন; নাহলে কেবল `cost + w < best` হলে রিকার্স করুন।",
            en: "Stop if `edgesLeft === 0`; otherwise recurse only if `cost + w < best`.",
          },
        ],
        timeComplexity: "O(V^(K+1))",
        spaceComplexity: "O(K)",
        timeExplain: {
          bn: "হপ-সীমা `K = maxStops + 1` অনুযায়ী একই নোড ভিন্ন পথে বারবার ভিজিট হতে পারে।",
          en: "Without per-state memoization, branching up to `K = maxStops + 1` is exponential.",
        },
        spaceExplain: {
          bn: "রিকার্সন স্ট্যাকের গভীরতা সর্বোচ্চ `K = maxStops + 1`।",
          en: "Call stack depth is at most `K = maxStops + 1`.",
        },
        pros: {
          bn: "খুব ছোট গ্রাফে ধারণাটি সহজেই যাচাই করা যায়।",
          en: "Intuitive recursive formulation for small hop limits.",
        },
        cons: {
          bn: "বড় বা সাইক্লিক গ্রাফে প্রচণ্ড ধীর হয়ে টাইমআউট হয়।",
          en: "Explodes exponentially on dense or cyclic flight networks.",
        },
        code: {
          js: `function cheapestBoundedHop(n, flights, src, dst, maxStops) {
  if (src === dst) return 0;
  const adj = Array.from({ length: n }, () => []);
  for (let i = 0; i < flights.length; i++) {
    const [u, v, w] = flights[i];
    adj[u].push([v, w]);
  }

  let best = Infinity;
  function dfs(u, edgesLeft, cost) {
    if (u === dst) {
      if (cost < best) best = cost;
      return;
    }
    if (edgesLeft === 0 || cost >= best) return;
    const nbrs = adj[u];
    for (let i = 0; i < nbrs.length; i++) {
      const [v, w] = nbrs[i];
      if (cost + w < best) {
        dfs(v, edgesLeft - 1, cost + w);
      }
    }
  }

  dfs(src, maxStops + 1, 0);
  return best === Infinity ? -1 : best;
}`,
          csharp: `public int CheapestBoundedHopDfs(int n, int[][] flights, int src, int dst, int maxStops) {
    if (src == dst) return 0;
    var adj = new List<(int to, int w)>[n];
    for (int i = 0; i < n; i++) adj[i] = new();
    foreach (var f in flights) adj[f[0]].Add((f[1], f[2]));

    int best = int.MaxValue;
    void Dfs(int u, int edgesLeft, int cost) {
        if (u == dst) { best = Math.Min(best, cost); return; }
        if (edgesLeft == 0 || cost >= best) return;
        foreach (var (v, w) in adj[u]) {
            if (cost + w < best) Dfs(v, edgesLeft - 1, cost + w);
        }
    }
    Dfs(src, maxStops + 1, 0);
    return best == int.MaxValue ? -1 : best;
}`,
          c: `#include <stdlib.h>

typedef struct { int to; int w; int next; } FEdge;

static void dfsHop(int u, int dst, int edgesLeft, int cost,
                   const int *head, const FEdge *adj, int *best) {
    if (u == dst) { if (cost < *best) *best = cost; return; }
    if (edgesLeft == 0 || cost >= *best) return;
    for (int e = head[u]; e != -1; e = adj[e].next) {
        int nextCost = cost + adj[e].w;
        if (nextCost < *best) dfsHop(adj[e].to, dst, edgesLeft - 1, nextCost, head, adj, best);
    }
}`,
          rust: `pub fn cheapest_bounded_hop_dfs(
    n: usize,
    flights: &[[usize; 3]],
    src: usize,
    dst: usize,
    max_stops: usize,
) -> i32 {
    if src == dst { return 0; }
    let mut adj = vec![Vec::new(); n];
    for f in flights { adj[f[0]].push((f[1], f[2] as i32)); }
    fn dfs(u: usize, dst: usize, left: usize, cost: i32, adj: &[Vec<(usize, i32)>], best: &mut i32) {
        if u == dst { *best = (*best).min(cost); return; }
        if left == 0 || cost >= *best { return; }
        for &(v, w) in &adj[u] {
            if cost + w < *best {
                dfs(v, dst, left - 1, cost + w, adj, best);
            }
        }
    }
    let mut best = i32::MAX;
    dfs(src, dst, max_stops + 1, 0, &adj, &mut best);
    if best == i32::MAX { -1 } else { best }
}`,
        },
      },
      {
        id: "better-level-bfs",
        label: {
          bn: "লেভেল-বাই-লেভেল BFS রিলাক্সেশন",
          en: "Level-by-Level BFS Relaxation",
        },
        badge: "Better",
        intuition: {
          bn: "কিউতে `[নোড, খরচ]` রেখে ঠিক `maxStops + 1` লেভেল পর্যন্ত ছড়াই। কোনো নেবার `v` কেবল তখনই কিউতে ঢুকবে যখন নতুন খরচ আগের সেরা `dist[v]`-এর চেয়ে কম হয়।",
          en: "Expand `[node, cost]` pairs level by level for at most `maxStops + 1` waves, enqueueing a neighbor only when it strictly improves `dist[v]`.",
        },
        steps: [
          {
            bn: "অ্যাডজেসেন্সি লিস্ট তৈরি করে `dist[src] = 0` এবং কিউতে `[src, 0]` রাখুন।",
            en: "Build adjacency list, set `dist[src] = 0`, and enqueue `[src, 0]`.",
          },
          {
            bn: "প্রতিটি ওয়েভে আগের স্তরের সব `[u, cost]` পপ করে নেবার `[v, w]` রিলাক্স করুন।",
            en: "For each level up to `maxStops + 1`, pop every `[u, cost]` snapshot and relax outgoing edges.",
          },
          {
            bn: "`cost + w < dist[v]` হলেই `dist[v] = cost + w` আপডেট করে কিউতে পুশ করুন।",
            en: "Only enqueue `[v, cost + w]` when `cost + w < dist[v]`.",
          },
        ],
        timeComplexity: "O(K * E)",
        spaceComplexity: "O(V + E)",
        timeExplain: {
          bn: "যেখানে `K = maxStops + 1`; বাস্তবে কেবল পৌঁছানো যায় এমন নোডগুলোই প্রসেস হয়।",
          en: "Processes only reachable frontier nodes across at most `K = maxStops + 1` waves.",
        },
        spaceExplain: {
          bn: "অ্যাডজেসেন্সি লিস্ট, `dist` অ্যারে এবং কিউয়ের জন্য `O(V + E)`।",
          en: "Adjacency list, distance array, and queue take `O(V + E)`.",
        },
        pros: {
          bn: "অনেক অগম্য এজ থাকলে পুরো এজ-লিস্ট স্ক্যান না করেই দ্রুত শেষ হয়।",
          en: "Skips unreachable components instead of scanning every edge each round.",
        },
        cons: {
          bn: "প্রতি এন্ট্রির নিজের `cost` না রাখলে একই রাউন্ডে ওভাররাইট বাগ হতে পারে।",
          en: "Subtle bug risk if you read `dist[u]` instead of the queued snapshot `cost`.",
        },
        code: {
          js: `function cheapestBoundedHop(n, flights, src, dst, maxStops) {
  if (src === dst) return 0;
  const adj = Array.from({ length: n }, () => []);
  for (let i = 0; i < flights.length; i++) {
    const [u, v, w] = flights[i];
    adj[u].push([v, w]);
  }

  const dist = new Array(n).fill(Infinity);
  dist[src] = 0;
  const queue = [[src, 0]];
  let head = 0;
  let stops = 0;

  while (head < queue.length && stops <= maxStops) {
    const waveEnd = queue.length;
    while (head < waveEnd) {
      const [u, cost] = queue[head++];
      const nbrs = adj[u];
      for (let i = 0; i < nbrs.length; i++) {
        const [v, w] = nbrs[i];
        const nextCost = cost + w;
        if (nextCost < dist[v]) {
          dist[v] = nextCost;
          queue.push([v, nextCost]);
        }
      }
    }
    stops++;
  }
  return dist[dst] === Infinity ? -1 : dist[dst];
}`,
          csharp: `public int CheapestBoundedHopBfs(int n, int[][] flights, int src, int dst, int maxStops) {
    if (src == dst) return 0;
    var adj = new List<(int to, int w)>[n];
    for (int i = 0; i < n; i++) adj[i] = new();
    foreach (var f in flights) adj[f[0]].Add((f[1], f[2]));

    var dist = new int[n];
    Array.Fill(dist, int.MaxValue);
    dist[src] = 0;
    var q = new Queue<(int u, int cost)>();
    q.Enqueue((src, 0));

    int stops = 0;
    while (q.Count > 0 && stops <= maxStops) {
        int size = q.Count;
        for (int i = 0; i < size; i++) {
            var (u, cost) = q.Dequeue();
            foreach (var (v, w) in adj[u]) {
                int nc = cost + w;
                if (nc < dist[v]) {
                    dist[v] = nc;
                    q.Enqueue((v, nc));
                }
            }
        }
        stops++;
    }
    return dist[dst] == int.MaxValue ? -1 : dist[dst];
}`,
          c: `int cheapestBoundedHopBfs(int n, int (*flights)[3], int m, int src, int dst, int maxStops) {
    if (src == dst) return 0;
    int *head = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) head[i] = -1;
    FEdge *adj = malloc(sizeof(FEdge) * (size_t)(m + 1));
    for (int i = 0; i < m; i++) {
        adj[i] = (FEdge){ flights[i][1], flights[i][2], head[flights[i][0]] };
        head[flights[i][0]] = i;
    }
    const int INF = 1000000000;
    int *dist = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) dist[i] = INF;
    dist[src] = 0;

    int cap = (m + n + 5) * 4;
    int *qu = malloc(sizeof(int) * (size_t)cap);
    int *qc = malloc(sizeof(int) * (size_t)cap);
    int qh = 0, qt = 0;
    qu[qt] = src; qc[qt] = 0; qt++;
    int stops = 0;
    while (qh < qt && stops <= maxStops) {
        int end = qt;
        while (qh < end) {
            int u = qu[qh], cost = qc[qh]; qh++;
            for (int e = head[u]; e != -1; e = adj[e].next) {
                int v = adj[e].to, nc = cost + adj[e].w;
                if (nc < dist[v]) {
                    dist[v] = nc;
                    qu[qt] = v; qc[qt] = nc; qt++;
                }
            }
        }
        stops++;
    }
    int ans = dist[dst] == INF ? -1 : dist[dst];
    free(head); free(adj); free(dist); free(qu); free(qc);
    return ans;
}`,
          rust: `use std::collections::VecDeque;

pub fn cheapest_bounded_hop_bfs(
    n: usize,
    flights: &[[usize; 3]],
    src: usize,
    dst: usize,
    max_stops: usize,
) -> i32 {
    if src == dst { return 0; }
    let mut adj = vec![Vec::new(); n];
    for f in flights { adj[f[0]].push((f[1], f[2] as i32)); }
    let mut dist = vec![i32::MAX; n];
    dist[src] = 0;
    let mut q = VecDeque::new();
    q.push_back((src, 0i32));
    let mut stops = 0usize;
    while !q.is_empty() && stops <= max_stops {
        let len = q.len();
        for _ in 0..len {
            let (u, cost) = q.pop_front().unwrap();
            for &(v, w) in &adj[u] {
                let nc = cost + w;
                if nc < dist[v] {
                    dist[v] = nc;
                    q.push_back((v, nc));
                }
            }
        }
        stops += 1;
    }
    if dist[dst] == i32::MAX { -1 } else { dist[dst] }
}`,
        },
      },
      {
        id: "optimal-bellman-ford",
        label: {
          bn: "Bellman-Ford (স্ন্যাপশটসহ maxStops + 1 রাউন্ড)",
          en: "Bellman-Ford (maxStops + 1 Snapshot Rounds)",
        },
        badge: "Optimal",
        intuition: {
          bn: "ঠিক `maxStops + 1` রাউন্ড ধরে প্রতিটি রাউন্ডে আগের রাউন্ডের `dist` কপি (`next = dist.slice()`) করে সব ফ্লাইট রিলাক্স করি। কোনো অ্যাডজেসেন্সি লিস্ট বা কিউ লাগে না, স্টপ-সীমা গাণিতিকভাবে নিশ্চিত থাকে এবং কোনো পরিবর্তন না হলে আগেই থামা যায়!",
          en: "Run exactly `maxStops + 1` relaxation rounds over the edge list, always writing updates into a snapshot copy `next = dist.slice()`. Guarantees the exact hop bound with minimal code and `O(V)` extra space, plus early exit if a round makes no updates.",
        },
        steps: [
          {
            bn: "`dist` অ্যারে `Infinity` দিয়ে শুরু করে `dist[src] = 0` বসান।",
            en: "Initialize `dist` with `Infinity` and set `dist[src] = 0`.",
          },
          {
            bn: "`round = 0` থেকে `maxStops` (মোট `maxStops + 1` বার) লুপ চালান।",
            en: "Repeat `maxStops + 1` times.",
          },
          {
            bn: "প্রতিটি রাউন্ডে `next = dist.slice()` কপি করে প্রতিটি `[u, v, w]` এ `dist[u] + w < next[v]` হলে `next[v]` আপডেট করুন।",
            en: "Copy `next = dist.slice()`, relax each edge reading `dist[u]` and writing `next[v]`.",
          },
          {
            bn: "`changed === false` হলে আগেই ব্রেক করুন; শেষে `dist[dst] === Infinity ? -1 : dist[dst]`।",
            en: "Break early if nothing improved; return `-1` if `dist[dst]` is still `Infinity`.",
          },
        ],
        timeComplexity: "O((maxStops + 1) * E)",
        spaceComplexity: "O(V)",
        timeExplain: {
          bn: "সর্বোচ্চ `maxStops + 1` রাউন্ডে প্রতিবার `E` টি ফ্লাইট একবার স্ক্যান হয়।",
          en: "At most `maxStops + 1` linear passes over the `E` flights.",
        },
        spaceExplain: {
          bn: "কোনো অ্যাডজেসেন্সি লিস্ট বা কিউ নেই; কেবল দুটি `V`-আকারের অ্যারে `dist` ও `next`।",
          en: "Only two `V`-element arrays (`dist` and `next`) — no adjacency list or queue.",
        },
        pros: {
          bn: "সবচেয়ে সংক্ষিপ্ত, বাগ-মুক্ত, `O(V)` স্পেস এবং ঋণাত্মক ওজনেও কাজ করে!",
          en: "Shortest, rock-solid hop guarantee, `O(V)` space, and even tolerates negative weights.",
        },
        cons: {
          bn: "খুব কম সংখ্যক নোড পৌঁছানো গেলেও প্রতি রাউন্ডে সব এজ স্ক্যান করে।",
          en: "Always scans all edges per round even when the active frontier is small.",
        },
        code: {
          js: `function cheapestBoundedHop(n, flights, src, dst, maxStops) {
  if (src === dst) return 0;
  let dist = new Array(n).fill(Infinity);
  dist[src] = 0;

  for (let round = 0; round <= maxStops; round++) {
    const next = dist.slice();
    let changed = false;
    for (let i = 0; i < flights.length; i++) {
      const [u, v, w] = flights[i];
      if (dist[u] === Infinity) continue;
      const cand = dist[u] + w;
      if (cand < next[v]) {
        next[v] = cand;
        changed = true;
      }
    }
    dist = next;
    if (!changed) break;
  }
  return dist[dst] === Infinity ? -1 : dist[dst];
}`,
          csharp: `public class Solution {
    public int CheapestBoundedHop(int n, int[][] flights, int src, int dst, int maxStops) {
        if (src == dst) return 0;
        const int INF = 1_000_000_000;
        var dist = new int[n];
        Array.Fill(dist, INF);
        dist[src] = 0;

        for (int round = 0; round <= maxStops; round++) {
            var next = (int[])dist.Clone();
            bool changed = false;
            foreach (var f in flights) {
                int u = f[0], v = f[1], w = f[2];
                if (dist[u] == INF) continue;
                int cand = dist[u] + w;
                if (cand < next[v]) {
                    next[v] = cand;
                    changed = true;
                }
            }
            dist = next;
            if (!changed) break;
        }
        return dist[dst] == INF ? -1 : dist[dst];
    }
}`,
          c: `#include <stdbool.h>
#include <stdlib.h>

int cheapestBoundedHop(int n, int (*flights)[3], int m, int src, int dst, int maxStops) {
    if (src == dst) return 0;
    const int INF = 1000000000;
    int *dist = malloc(sizeof(int) * (size_t)n);
    int *next = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) dist[i] = INF;
    dist[src] = 0;

    for (int round = 0; round <= maxStops; round++) {
        for (int i = 0; i < n; i++) next[i] = dist[i];
        bool changed = false;
        for (int i = 0; i < m; i++) {
            int u = flights[i][0], v = flights[i][1], w = flights[i][2];
            if (dist[u] == INF) continue;
            int cand = dist[u] + w;
            if (cand < next[v]) {
                next[v] = cand;
                changed = true;
            }
        }
        int *tmp = dist; dist = next; next = tmp;
        if (!changed) break;
    }
    int ans = dist[dst] == INF ? -1 : dist[dst];
    free(dist); free(next);
    return ans;
}`,
          rust: `pub fn cheapest_bounded_hop(
    n: usize,
    flights: &[[usize; 3]],
    src: usize,
    dst: usize,
    max_stops: usize,
) -> i32 {
    if src == dst {
        return 0;
    }
    const INF: i32 = 1_000_000_000;
    let mut dist = vec![INF; n];
    dist[src] = 0;

    for _ in 0..=max_stops {
        let mut next = dist.clone();
        let mut changed = false;
        for f in flights {
            let (u, v, w) = (f[0], f[1], f[2] as i32);
            if dist[u] == INF {
                continue;
            }
            let cand = dist[u] + w;
            if cand < next[v] {
                next[v] = cand;
                changed = true;
            }
        }
        dist = next;
        if !changed {
            break;
        }
    }
    if dist[dst] == INF { -1 } else { dist[dst] }
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "হপ-সীমিত শর্টেস্ট পাথের জন্য স্ন্যাপশটসহ Bellman-Ford (`maxStops + 1` রাউন্ড) সবচেয়ে নির্ভরযোগ্য, সংক্ষিপ্ত এবং `O(V)` স্পেস সমাধান।",
        en: "Bellman-Ford with per-round snapshots for `maxStops + 1` rounds is the cleanest, most reliable, and most space-efficient solution.",
      },
      rows: [
        {
          label: "DFS + Pruning",
          time: "O(V^(K+1))",
          space: "O(K)",
          bestWhen: { bn: "অত্যন্ত ছোট গ্রাফ", en: "Tiny graphs" },
          verdict: { bn: "অদক্ষ", en: "Too slow" },
        },
        {
          label: "Level BFS Relax",
          time: "O(K * E)",
          space: "O(V + E)",
          bestWhen: { bn: "বড় ও স্পার্স গ্রাফ", en: "Sparse active frontier" },
          verdict: { bn: "ভালো", en: "Good" },
        },
        {
          label: "Bellman-Ford (Snapshot)",
          time: "O(K * E)",
          space: "O(V)",
          bestWhen: { bn: "সব সীমিত-স্টপ রুট সমস্যা", en: "All bounded-hop routing" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "`next = dist.slice()` কপি না করে সরাসরি `dist` আপডেট করলে একই রাউন্ডে একাধিক এজ চেইন হয়ে `maxStops` সীমা ভেঙে ভুল কম উত্তর চলে আসবে!",
        en: "Updating `dist` in place instead of relaxing into a snapshot `next` allows chaining multiple edges inside one round, violating `maxStops`.",
      },
      {
        bn: "`maxStops` টি মধ্যবর্তী স্টপ মানে `maxStops + 1` টি এজ — লুপ `round < maxStops` দিলে ১টি স্টপ কম ধরা হবে; সঠিক হলো `round <= maxStops`।",
        en: "Off-by-one trap: `maxStops` intermediate stops permit `maxStops + 1` flights (`round <= maxStops`, not `<`).",
      },
    ],
    entryFn: "cheapestBoundedHop",
    starterCode: {
      js: `function cheapestBoundedHop(n, flights, src, dst, maxStops) {
  // flights: array of [from, to, price]
  // Return minimum cost with at most maxStops intermediate stops, or -1
  return -1;
}`,
      csharp: `public class Solution {
    public int CheapestBoundedHop(int n, int[][] flights, int src, int dst, int maxStops) {
        return -1;
    }
}`,
      c: `int cheapestBoundedHop(int n, int (*flights)[3], int m, int src, int dst, int maxStops) {
    return -1;
}`,
      rust: `pub fn cheapest_bounded_hop(
    n: usize,
    flights: &[[usize; 3]],
    src: usize,
    dst: usize,
    max_stops: usize,
) -> i32 {
    -1
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: "4, [[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]], 0, 3, 1",
        argsJson: "[4, [[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]], 0, 3, 1]",
        expectedJson: "700",
        explanation: {
          bn: "১টি স্টপের মধ্যে `0->1->3` (700) সেরা।",
          en: "Within 1 stop, `0->1->3` (700) beats the invalid 2-stop route.",
        },
      },
      {
        id: "t2",
        inputDisplay: "3, [[0,1,100],[1,2,100],[0,2,500]], 0, 2, 0",
        argsJson: "[3, [[0,1,100],[1,2,100],[0,2,500]], 0, 2, 0]",
        expectedJson: "500",
        explanation: { bn: "০ স্টপ মানে শুধু সরাসরি ফ্লাইট।", en: "Direct flight only when maxStops=0." },
      },
      {
        id: "t3",
        inputDisplay: "3, [[0,1,100],[1,2,100]], 0, 2, 0",
        argsJson: "[3, [[0,1,100],[1,2,100]], 0, 2, 0]",
        expectedJson: "-1",
        explanation: { bn: "০ স্টপে পৌঁছানো অসম্ভব।", en: "Unreachable within 0 stops." },
      },
      {
        id: "t4",
        inputDisplay: "4, [[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]], 0, 3, 2",
        argsJson: "[4, [[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]], 0, 3, 2]",
        expectedJson: "400",
        explanation: { bn: "২ স্টপ অনুমোদিত হলে `0->1->2->3` (400)।", en: "With 2 stops allowed, `0->1->2->3` costs 400." },
      },
      {
        id: "t5",
        inputDisplay: "3, [[0,1,50]], 1, 1, 0",
        argsJson: "[3, [[0,1,50]], 1, 1, 0]",
        expectedJson: "0",
        explanation: { bn: "`src === dst` এজ কেস।", en: "Zero cost when source equals destination." },
      },
    ],
    relatedLessonSlug: "graphs-bfs-dfs",
  },
];
