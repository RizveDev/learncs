import type { DsaProblem } from "@/types/content";

export const BATCH2_GROUP_B_PROBLEMS: DsaProblem[] = [
  // =========================================================================
  // #25 min-tracker-stack (Stack)
  // =========================================================================
  {
    slug: "min-tracker-stack",
    number: 25,
    patternId: "stack",
    difficulty: "Medium",
    rating: 1150,
    title: {
      bn: "মিন-ট্র্যাকার স্ট্যাক",
      en: "Min-Tracker Stack",
    },
    summary: {
      bn: "এমন একটি স্ট্যাক ডিজাইন করো যা `push`, `pop`, `top`-এর পাশাপাশি প্রতি মুহূর্তে সর্বনিম্ন মান `getMin` দেয় `O(1)` সময়ে।",
      en: "Design a stack supporting `push`, `pop`, `top`, and constant-time `getMin` queries on the current elements.",
    },
    statement: [
      {
        bn: "তোমাকে দুটি সমান্তরাল অ্যারে `ops` (অপারেশনের নাম) এবং `values` (সম্পর্কিত পূর্ণসংখ্যা অথবা `null`) দেওয়া হয়েছে। প্রতিটি ধাপে একটি মিন-ট্র্যাকিং স্ট্যাকের উপর `ops[i]` কার্যকর করতে হবে।",
        en: "You are given two parallel arrays `ops` (operation names) and `values` (corresponding integers or `null`). Execute each operation sequentially on a min-tracking stack.",
      },
      {
        bn: "সমর্থিত চারটি অপারেশন হলো: `\"push\"` (স্ট্যাকের শীর্ষে `values[i]` রাখো, আউটপুট `null`), `\"pop\"` (শীর্ষ উপাদান সরাও, আউটপুট `null`), `\"top\"` (শীর্ষ উপাদান রিটার্ন করো), এবং `\"getMin\"` (বর্তমানে স্ট্যাকে থাকা সর্বনিম্ন মান রিটার্ন করো)।",
        en: "Supported operations are: `\"push\"` (push `values[i]`, output `null`), `\"pop\"` (remove top element, output `null`), `\"top\"` (return top element), and `\"getMin\"` (return the smallest value currently in the stack).",
      },
      {
        bn: "সব অপারেশনের ফলাফল একই ক্রমে একটি অ্যারে হিসেবে রিটার্ন করো। নিশ্চয়তা দেওয়া হচ্ছে যে `pop`, `top` এবং `getMin` কেবল তখনই কল হবে যখন স্ট্যাক খালি নয়।",
        en: "Return the array of outputs in the same order as `ops`. It is guaranteed that `pop`, `top`, and `getMin` are only called on a non-empty stack.",
      },
    ],
    examples: [
      {
        input: 'ops = ["push","push","push","getMin","pop","top","getMin"], values = [-2,0,-3,null,null,null,null]',
        output: "[null,null,null,-3,null,0,-2]",
        explanation: {
          bn: "`-2, 0, -3` পুশ করার পর সর্বনিম্ন `-3`। এরপর `pop` করে `-3` সরালে শীর্ষ `0` এবং নতুন সর্বনিম্ন `-2` হয়ে যায়।",
          en: "After pushing `-2, 0, -3`, the minimum is `-3`. Popping `-3` leaves top `0` and restores the minimum to `-2`.",
        },
      },
      {
        input: 'ops = ["push","push","getMin","pop","getMin"], values = [4,4,null,null,null]',
        output: "[null,null,4,null,4]",
        explanation: {
          bn: "ডুপ্লিকেট সর্বনিম্ন `4` দুবার পুশ হয়েছে, তাই একটি `4` পপ করলেও বাকি `4`-ই সর্বনিম্ন থাকে।",
          en: "Because `4` was pushed twice, popping one instance must keep `4` as the active minimum.",
        },
      },
    ],
    constraints: [
      "1 <= ops.length <= 3 * 10^4",
      "values.length === ops.length",
      'ops[i] is one of "push", "pop", "top", "getMin"',
      "-10^9 <= values[i] <= 10^9 when ops[i] === 'push'; null otherwise",
      "pop, top, and getMin are always called on a non-empty stack.",
    ],
    hints: [
      {
        bn: "শুধু একটি `minVal` ভেরিয়েবল রাখলে `pop` করার সময় আগের সর্বনিম্ন মানটি হারিয়ে যাবে—ইতিহাস সংরক্ষণ করা দরকার।",
        en: "A single `minVal` variable breaks after `pop` because you lose the previous minimum history.",
      },
      {
        bn: "প্রতিটি স্ট্যাক ফ্রেমের সাথে শুধু তার মান নয়, বরং সেই স্তর পর্যন্ত দেখা সর্বনিম্ন মানটিও জুড়ে দাও।",
        en: "Store each pushed value alongside the minimum seen up to and including that stack depth.",
      },
      {
        bn: "সহায়ক মিন-স্ট্যাক ব্যবহার করলে ডুপ্লিকেট মিনিমাম (`val <= currentMin`) অবশ্যই পুশ করতে হবে, নইলে একটি পপ করলে মিনিমাম আগেই মুছে যাবে।",
        en: "If using an auxiliary min stack, push whenever `val <= currentMin` (not strictly `<`) so duplicate minimums survive pops.",
      },
    ],
    breakdown: [
      {
        bn: "**সমস্যা বোঝা:** সাধারণ স্ট্যাকে `push`, `pop`, `top` সবই `O(1)`, কিন্তু `getMin` করতে পুরো স্ট্যাক স্ক্যান করলে `O(n)` লেগে যায়।",
        en: "**Pinpoint the bottleneck:** Standard stacks give `O(1)` for `push`, `pop`, and `top`; only `getMin` threatens to scan all `n` elements.",
      },
      {
        bn: "**ইনভ্যারিয়েন্ট খোঁজা:** স্ট্যাক LIFO হওয়ায় কোনো উপাদান পপ না হওয়া পর্যন্ত তার নিচের উপাদানগুলো বদলায় না। তাই প্রতিটি উচ্চতায় সর্বনিম্ন মানটি স্থায়ীভাবে জানা যায়।",
        en: "**Spot the LIFO invariant:** Because items leave in reverse arrival order, the minimum of the prefix ending at depth `k` never changes while depth `k` exists.",
      },
      {
        bn: "**দুই স্ট্যাক পদ্ধতি:** একটি `auxMin` স্ট্যাকে কেবল তখনই মান পুশ করো যখন সেটি বর্তমান সর্বনিম্নের সমান বা ছোট (`<=`)। পপ করার সময় সমান হলে `auxMin` থেকেও পপ করো।",
        en: "**Two-stack compression:** Push onto an auxiliary min stack only when `val <= currentMin`, and pop both stacks when the popped value matches the min top.",
      },
      {
        bn: "**সিঙ্গেল ফ্রেম অপ্টিমাইজেশন:** একক স্ট্যাকে `(val, runningMin)` জোড়া রাখলে একটি কনটিগুয়াস মেমরি বাফারেই সব অপারেশন নিশ্চয়তার সাথে `O(1)` হয় ও ক্যাশ লোকালিটি বাড়ে।",
        en: "**Single paired-frame stack:** Packing `(val, runningMin)` into one stack guarantees `O(1)` worst-case time across every operation with a single contiguous allocation.",
      },
    ],
    approaches: [
      {
        id: "linear-scan-min",
        label: { bn: "একক স্ট্যাক + লিনিয়ার স্ক্যান", en: "Single Stack + Linear Scan" },
        badge: "Brute Force",
        intuition: {
          bn: "সাধারণ স্ট্যাকে শুধু মানগুলো রাখো এবং `getMin` কল হলেই পুরো অ্যারে ঘুরে সর্বনিম্ন মান বের করো।",
          en: "Keep a plain stack of values and scan the entire stack whenever `getMin` is requested.",
        },
        steps: [
          { bn: "`push` হলে অ্যারের শেষে মান যোগ করে আউটপুটে `null` দাও।", en: "On `push`, append `val` and record `null`." },
          { bn: "`pop` হলে শেষ উপাদান মুছে `null` দাও; `top` হলে শেষ উপাদান রিটার্ন করো।", en: "On `pop`, remove the last element and record `null`; on `top`, record the last element." },
          { bn: "`getMin` হলে পুরো স্ট্যাক লুপ করে সর্বনিম্ন মান বের করে আউটপুটে দাও।", en: "On `getMin`, iterate through all active elements to find and record the minimum." },
        ],
        timeComplexity: "O(n) per getMin",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "সর্বোচ্চ `q` অপারেশনের মধ্যে অনেকগুলো `getMin` থাকলে মোট সময় `O(q * n)` পর্যন্ত যেতে পারে।",
          en: "Repeated `getMin` calls on a growing stack degrade total runtime to `O(q * n)`.",
        },
        spaceExplain: {
          bn: "কেবল মূল স্ট্যাকের উপাদানগুলোই মেমরিতে থাকে।",
          en: "Stores only the pushed values without extra tracking metadata.",
        },
        pros: {
          bn: "অত্যন্ত সহজ এবং প্রতি উপাদানে অতিরিক্ত কোনো মেমরি খরচ নেই।",
          en: "Minimal implementation with zero per-element metadata overhead.",
        },
        cons: {
          bn: "`getMin` বারবার কল হলে বড় ইনপুটে মারাত্মক ধীর হয়ে যায়।",
          en: "Fails performance expectations under frequent `getMin` workloads.",
        },
        code: {
          js: `function runMinStack(ops, values) {
  const stack = [];
  const out = [];
  for (let i = 0; i < ops.length; i++) {
    const op = ops[i];
    if (op === "push") {
      stack.push(values[i]);
      out.push(null);
    } else if (op === "pop") {
      stack.pop();
      out.push(null);
    } else if (op === "top") {
      out.push(stack[stack.length - 1]);
    } else {
      let minVal = stack[0];
      for (let j = 1; j < stack.length; j++) {
        if (stack[j] < minVal) minVal = stack[j];
      }
      out.push(minVal);
    }
  }
  return out;
}`,
          csharp: `using System.Collections.Generic;

public class Solution {
    public int?[] RunMinStack(string[] ops, int?[] values) {
        var stack = new List<int>();
        var outRes = new int?[ops.Length];
        for (int i = 0; i < ops.Length; i++) {
            switch (ops[i]) {
                case "push":
                    stack.Add(values[i]!.Value);
                    break;
                case "pop":
                    stack.RemoveAt(stack.Count - 1);
                    break;
                case "top":
                    outRes[i] = stack[^1];
                    break;
                default:
                    int minVal = stack[0];
                    for (int j = 1; j < stack.Count; j++) {
                        if (stack[j] < minVal) minVal = stack[j];
                    }
                    outRes[i] = minVal;
                    break;
            }
        }
        return outRes;
    }
}`,
          c: `#include <stdlib.h>
#include <string.h>

typedef struct { int hasVal; int val; } OptInt;

OptInt* runMinStack(const char** ops, const int* values, int n, int* returnSize) {
    int* stack = (int*)malloc(n * sizeof(int));
    OptInt* out = (OptInt*)calloc(n, sizeof(OptInt));
    int top = 0;
    for (int i = 0; i < n; i++) {
        if (strcmp(ops[i], "push") == 0) {
            stack[top++] = values[i];
        } else if (strcmp(ops[i], "pop") == 0) {
            top--;
        } else if (strcmp(ops[i], "top") == 0) {
            out[i].hasVal = 1;
            out[i].val = stack[top - 1];
        } else {
            int minVal = stack[0];
            for (int j = 1; j < top; j++) {
                if (stack[j] < minVal) minVal = stack[j];
            }
            out[i].hasVal = 1;
            out[i].val = minVal;
        }
    }
    free(stack);
    *returnSize = n;
    return out;
}`,
          rust: `pub fn run_min_stack(ops: &[&str], values: &[Option<i32>]) -> Vec<Option<i32>> {
    let mut stack: Vec<i32> = Vec::with_capacity(ops.len());
    let mut out: Vec<Option<i32>> = Vec::with_capacity(ops.len());
    for (op, val) in ops.iter().zip(values.iter()) {
        match *op {
            "push" => {
                stack.push(val.unwrap());
                out.push(None);
            }
            "pop" => {
                stack.pop();
                out.push(None);
            }
            "top" => out.push(stack.last().copied()),
            _ => out.push(stack.iter().copied().min()),
        }
    }
    out
}`,
        },
      },
      {
        id: "two-stack-min",
        label: { bn: "সহায়ক মিন-স্ট্যাক (Two Stacks)", en: "Auxiliary Min Stack" },
        badge: "Better",
        intuition: {
          bn: "একটি মূল স্ট্যাক ও একটি আলাদা `mins` স্ট্যাক রাখো। কেবল বর্তমান সর্বনিম্নের সমান বা ছোট মান এলেই `mins`-এ পুশ করো।",
          en: "Maintain a main stack plus a compact `mins` stack that records only new or tied minimum values.",
        },
        steps: [
          { bn: "`push(x)` হলে মূল স্ট্যাকে `x` রাখো এবং `mins` খালি বা `x <= mins.top()` হলে `mins`-এও `x` রাখো।", en: "On `push(x)`, push `x` to `main`; also push to `mins` if `mins` is empty or `x <= mins.top()`." },
          { bn: "`pop()` হলে মূল স্ট্যাক থেকে পপ করা মান `mins.top()`-এর সমান হলে `mins` থেকেও পপ করো।", en: "On `pop()`, pop from `main`; if the removed value equals `mins.top()`, pop `mins` too." },
          { bn: "`top()` রিটার্ন করে `main.top()` এবং `getMin()` রিটার্ন করে `mins.top()`।", en: "Return `main.top()` for `top` and `mins.top()` for `getMin`." },
        ],
        timeComplexity: "O(1) per op",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "চারটি অপারেশনের প্রতিটিই স্থির `O(1)` সময়ে সম্পন্ন হয়।",
          en: "All four operations execute in worst-case `O(1)` amortized time.",
        },
        spaceExplain: {
          bn: "ক্রমবর্ধমান ইনপুটে `mins` স্ট্যাক প্রায় `O(1)` থাকে, কিন্তু অধঃক্রমে `O(n)` হয়।",
          en: "Saves space on ascending inputs, though worst-case descending pushes still use `O(n)` extra entries.",
        },
        pros: {
          bn: "বেশিরভাগ বাস্তব ডেটায় অতিরিক্ত মেমরি ব্যবহার অনেক কম হয়।",
          en: "Often uses far less memory than storing a minimum per element.",
        },
        cons: {
          bn: "দুটি আলাদা বাফার মেইনটেইন করতে হয় এবং `<=` শর্ত ভুল করলে ডুপ্লিকেটে বাগ আসে।",
          en: "Requires syncing two stacks; forgetting `<=` silently breaks duplicate minimums.",
        },
        code: {
          js: `function runMinStack(ops, values) {
  const main = [];
  const mins = [];
  const out = [];
  for (let i = 0; i < ops.length; i++) {
    const op = ops[i];
    if (op === "push") {
      const val = values[i];
      main.push(val);
      if (mins.length === 0 || val <= mins[mins.length - 1]) {
        mins.push(val);
      }
      out.push(null);
    } else if (op === "pop") {
      const removed = main.pop();
      if (removed === mins[mins.length - 1]) {
        mins.pop();
      }
      out.push(null);
    } else if (op === "top") {
      out.push(main[main.length - 1]);
    } else {
      out.push(mins[mins.length - 1]);
    }
  }
  return out;
}`,
          csharp: `using System.Collections.Generic;

public class Solution {
    public int?[] RunMinStack(string[] ops, int?[] values) {
        var main = new Stack<int>();
        var mins = new Stack<int>();
        var outRes = new int?[ops.Length];
        for (int i = 0; i < ops.Length; i++) {
            switch (ops[i]) {
                case "push":
                    int val = values[i]!.Value;
                    main.Push(val);
                    if (mins.Count == 0 || val <= mins.Peek()) mins.Push(val);
                    break;
                case "pop":
                    if (main.Pop() == mins.Peek()) mins.Pop();
                    break;
                case "top":
                    outRes[i] = main.Peek();
                    break;
                default:
                    outRes[i] = mins.Peek();
                    break;
            }
        }
        return outRes;
    }
}`,
          c: `#include <stdlib.h>
#include <string.h>

typedef struct { int hasVal; int val; } OptInt;

OptInt* runMinStack(const char** ops, const int* values, int n, int* returnSize) {
    int* mainSt = (int*)malloc(n * sizeof(int));
    int* minSt = (int*)malloc(n * sizeof(int));
    OptInt* out = (OptInt*)calloc(n, sizeof(OptInt));
    int mTop = 0, minTop = 0;
    for (int i = 0; i < n; i++) {
        if (strcmp(ops[i], "push") == 0) {
            int val = values[i];
            mainSt[mTop++] = val;
            if (minTop == 0 || val <= minSt[minTop - 1]) {
                minSt[minTop++] = val;
            }
        } else if (strcmp(ops[i], "pop") == 0) {
            int removed = mainSt[--mTop];
            if (removed == minSt[minTop - 1]) minTop--;
        } else if (strcmp(ops[i], "top") == 0) {
            out[i].hasVal = 1;
            out[i].val = mainSt[mTop - 1];
        } else {
            out[i].hasVal = 1;
            out[i].val = minSt[minTop - 1];
        }
    }
    free(mainSt);
    free(minSt);
    *returnSize = n;
    return out;
}`,
          rust: `pub fn run_min_stack(ops: &[&str], values: &[Option<i32>]) -> Vec<Option<i32>> {
    let mut main: Vec<i32> = Vec::with_capacity(ops.len());
    let mut mins: Vec<i32> = Vec::with_capacity(ops.len());
    let mut out: Vec<Option<i32>> = Vec::with_capacity(ops.len());
    for (op, val) in ops.iter().zip(values.iter()) {
        match *op {
            "push" => {
                let x = val.unwrap();
                main.push(x);
                if mins.last().is_none_or(|&m| x <= m) {
                    mins.push(x);
                }
                out.push(None);
            }
            "pop" => {
                if let Some(removed) = main.pop() {
                    if mins.last() == Some(&removed) {
                        mins.pop();
                    }
                }
                out.push(None);
            }
            "top" => out.push(main.last().copied()),
            _ => out.push(mins.last().copied()),
        }
    }
    out
}`,
        },
      },
      {
        id: "paired-frame-stack",
        label: { bn: "একক ফ্রেম স্ট্যাক (value, min)", en: "Single Paired-Frame Stack" },
        badge: "Optimal",
        intuition: {
          bn: "একটি স্ট্যাকের প্রতিটি নোডে `(value, minSoFar)` জোড়া সংরক্ষণ করো—ফলে ডুপ্লিকেট বা সিঙ্ক বাগের কোনো সুযোগই থাকে না।",
          en: "Store `(value, minSoFar)` directly in each stack frame so every depth is completely self-describing.",
        },
        steps: [
          { bn: "`push(x)` হলে `curMin = stack.empty ? x : Math.min(x, stack.top.min)` হিসাব করে `[x, curMin]` পুশ করো।", en: "On `push(x)`, compute `curMin = stack.empty ? x : min(x, stack.top.min)` and push `(x, curMin)`." },
          { bn: "`pop()` হলে সরাসরি শীর্ষ ফ্রেম পপ করো—কোনো তুলনা লাগে না।", en: "On `pop()`, simply pop the top frame without any comparisons." },
          { bn: "`top()` রিটার্ন করে `frame.val` এবং `getMin()` রিটার্ন করে `frame.min`।", en: "Return `frame.val` for `top` and `frame.min` for `getMin`." },
        ],
        timeComplexity: "O(1) per op",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "কোনো ওভারফ্লো-ঝুঁকি ছাড়াই প্রতিটি অপারেশন একক অ্যারে অ্যাক্সেসে `O(1)` সময়ে চলে।",
          en: "Every operation executes in strict `O(1)` time with zero overflow tricks.",
        },
        spaceExplain: {
          bn: "প্রতিটি সক্রিয় উপাদানের জন্য ঠিক একটি `(value, minSoFar)` জোড়া রাখা হয়।",
          en: "Uses exactly one `(value, minSoFar)` pair per active element in a single allocation.",
        },
        pros: {
          bn: "ডুপ্লিকেট-নিরাপদ, ওভারফ্লো-মুক্ত, একটি বাফারেই ক্যাশ-বান্ধব এবং পড়া ও রক্ষণাবেক্ষণ সবচেয়ে সহজ।",
          en: "Duplicate-proof, overflow-free, cache-friendly single allocation, and easiest to maintain.",
        },
        cons: {
          bn: "সর্বদা প্রতি উপাদানে দুটি মান সংরক্ষণ করে।",
          en: "Always stores two numbers per pushed item even when values strictly increase.",
        },
        code: {
          js: `function runMinStack(ops, values) {
  const stack = [];
  const out = [];
  for (let i = 0; i < ops.length; i++) {
    const op = ops[i];
    if (op === "push") {
      const val = values[i];
      const minSoFar = stack.length === 0 ? val : Math.min(val, stack[stack.length - 1][1]);
      stack.push([val, minSoFar]);
      out.push(null);
    } else if (op === "pop") {
      stack.pop();
      out.push(null);
    } else if (op === "top") {
      out.push(stack[stack.length - 1][0]);
    } else {
      out.push(stack[stack.length - 1][1]);
    }
  }
  return out;
}`,
          csharp: `using System;

public class Solution {
    public int?[] RunMinStack(string[] ops, int?[] values) {
        var stack = new (int Val, int Min)[ops.Length];
        int top = 0;
        var outRes = new int?[ops.Length];
        for (int i = 0; i < ops.Length; i++) {
            switch (ops[i]) {
                case "push":
                    int val = values[i]!.Value;
                    int minSoFar = top == 0 ? val : Math.Min(val, stack[top - 1].Min);
                    stack[top++] = (val, minSoFar);
                    break;
                case "pop":
                    top--;
                    break;
                case "top":
                    outRes[i] = stack[top - 1].Val;
                    break;
                default:
                    outRes[i] = stack[top - 1].Min;
                    break;
            }
        }
        return outRes;
    }
}`,
          c: `#include <stdlib.h>
#include <string.h>

typedef struct { int val; int minSoFar; } Frame;
typedef struct { int hasVal; int val; } OptInt;

OptInt* runMinStack(const char** ops, const int* values, int n, int* returnSize) {
    Frame* stack = (Frame*)malloc(n * sizeof(Frame));
    OptInt* out = (OptInt*)calloc(n, sizeof(OptInt));
    int top = 0;
    for (int i = 0; i < n; i++) {
        if (strcmp(ops[i], "push") == 0) {
            int val = values[i];
            int minSoFar = (top == 0 || val < stack[top - 1].minSoFar)
                ? val
                : stack[top - 1].minSoFar;
            stack[top].val = val;
            stack[top].minSoFar = minSoFar;
            top++;
        } else if (strcmp(ops[i], "pop") == 0) {
            top--;
        } else if (strcmp(ops[i], "top") == 0) {
            out[i].hasVal = 1;
            out[i].val = stack[top - 1].val;
        } else {
            out[i].hasVal = 1;
            out[i].val = stack[top - 1].minSoFar;
        }
    }
    free(stack);
    *returnSize = n;
    return out;
}`,
          rust: `pub fn run_min_stack(ops: &[&str], values: &[Option<i32>]) -> Vec<Option<i32>> {
    let mut stack: Vec<(i32, i32)> = Vec::with_capacity(ops.len());
    let mut out: Vec<Option<i32>> = Vec::with_capacity(ops.len());
    for (op, val) in ops.iter().zip(values.iter()) {
        match *op {
            "push" => {
                let x = val.unwrap();
                let min_so_far = match stack.last() {
                    Some(&(_, prev_min)) => x.min(prev_min),
                    None => x,
                };
                stack.push((x, min_so_far));
                out.push(None);
            }
            "pop" => {
                stack.pop();
                out.push(None);
            }
            "top" => out.push(stack.last().map(|&(v, _)| v)),
            _ => out.push(stack.last().map(|&(_, m)| m)),
        }
    }
    out
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "ইন্টারভিউ ও প্রোডাকশন কোডে **Single Paired-Frame Stack** সবচেয়ে পরিচ্ছন্ন ও নিরাপদ—একটি বাফারেই সব অপারেশন `O(1)` এবং কোনো ডুপ্লিকেট বা ওভারফ্লো বাগ হয় না। খুব বড় ক্রমবর্ধমান স্ট্রিমে মেমরি বাঁচাতে Auxiliary Min Stack বেছে নেওয়া যায়।",
        en: "Use **Single Paired-Frame Stack** for clean, bug-free production and interview code with single-allocation `O(1)` operations. Switch to **Auxiliary Min Stack** only if minimizing memory on mostly ascending streams matters.",
      },
      rows: [
        {
          label: "Single Stack + Linear Scan",
          time: "O(n) / getMin",
          space: "O(n)",
          bestWhen: { bn: "খুবই কম `getMin` কল ও ক্ষুদ্র স্ট্যাক", en: "Rare `getMin` calls on tiny stacks" },
          verdict: { bn: "বেসলাইন মাত্র", en: "Baseline only" },
        },
        {
          label: "Auxiliary Min Stack",
          time: "O(1) / op",
          space: "O(n)",
          bestWhen: { bn: "বেশিরভাগ মান বাড়তে থাকলে", en: "Mostly ascending push streams" },
          verdict: { bn: "ভালো বিকল্প", en: "Good alternative" },
        },
        {
          label: "Single Paired-Frame Stack",
          time: "O(1) / op",
          space: "O(n)",
          bestWhen: { bn: "সব ধরনের প্রোডাকশন ও ইন্টারভিউ", en: "General production & interviews" },
          verdict: { bn: "প্রস্তাবিত সেরা", en: "Recommended optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "**ডুপ্লিকেট মিনিমাম মিস করা:** Two-Stack পদ্ধতিতে `val < mins.top()` লিখলে একই সর্বনিম্ন দুবার পুশ করার পর একটি পপ করলেই ভুল সর্বনিম্ন আসে—অবশ্যই `<=` ব্যবহার করতে হবে।",
        en: "**Duplicate minimum bug:** In the two-stack approach, using `<` instead of `<=` discards a tied minimum prematurely on pop.",
      },
      {
        bn: "**ডিফারেন্স এনকোডিংয়ে ওভারফ্লো:** `2 * x - min` কৌশল ব্যবহার করলে C/C#/Rust-এ ৩২-বিট সীমা পেরিয়ে ওভারফ্লো হতে পারে; তাই `(val, min)` ফ্রেম অনেক নিরাপদ।",
        en: "**Overflow in encoding tricks:** Clever `2 * x - min` difference encodings easily overflow 32-bit integers; paired frames avoid that hazard entirely.",
      },
      {
        bn: "**`0` কে `null` ধরে ফেলা:** JS-এ `if (values[i])` লিখলে `0` ফলসি হয়ে বাদ পড়ে যায়—সর্বদা `op === \"push\"` চেক করো।",
        en: "**Falsy zero bug:** Checking `if (values[i])` skips `0`; branch strictly on `op === \"push\"`.",
      },
    ],
    entryFn: "runMinStack",
    starterCode: {
      js: `function runMinStack(ops, values) {
  // Execute "push", "pop", "top", "getMin" and return output array
  
}`,
      csharp: `public class Solution {
    public int?[] RunMinStack(string[] ops, int?[] values) {
        return new int?[ops.Length];
    }
}`,
      c: `#include <stdlib.h>

typedef struct { int hasVal; int val; } OptInt;

OptInt* runMinStack(const char** ops, const int* values, int n, int* returnSize) {
    *returnSize = n;
    return (OptInt*)calloc(n, sizeof(OptInt));
}`,
      rust: `pub fn run_min_stack(ops: &[&str], values: &[Option<i32>]) -> Vec<Option<i32>> {
    vec![None; ops.len()]
}`,
    },
    testCases: [
      {
        id: "ms-1",
        inputDisplay: 'ops = ["push","push","push","getMin","pop","top","getMin"], values = [-2,0,-3,null,null,null,null]',
        argsJson: '[["push","push","push","getMin","pop","top","getMin"], [-2,0,-3,null,null,null,null]]',
        expectedJson: "[null,null,null,-3,null,0,-2]",
        explanation: {
          bn: "মৌলিক পুশ, পপ ও মিনিমাম পুনরুদ্ধার পরীক্ষা।",
          en: "Classic push, pop, and previous minimum restoration check.",
        },
      },
      {
        id: "ms-2",
        inputDisplay: 'ops = ["push","push","getMin","pop","getMin","top"], values = [4,4,null,null,null,null]',
        argsJson: '[["push","push","getMin","pop","getMin","top"], [4,4,null,null,null,null]]',
        expectedJson: "[null,null,4,null,4,4]",
        explanation: {
          bn: "ডুপ্লিকেট সর্বনিম্ন মান সঠিকভাবে সংরক্ষিত থাকতে হবে।",
          en: "Verifies duplicate minimums survive popping one copy.",
        },
      },
      {
        id: "ms-3",
        inputDisplay: 'ops = ["push","push","push","pop","pop","getMin","top"], values = [10,5,1,null,null,null,null]',
        argsJson: '[["push","push","push","pop","pop","getMin","top"], [10,5,1,null,null,null,null]]',
        expectedJson: "[null,null,null,null,null,10,10]",
        explanation: {
          bn: "অধঃক্রমে পুশ করার পর একাধিক পপে প্রথম মিনিমামে ফিরে আসা।",
          en: "Unwinds multiple descending pushes back to the original minimum.",
        },
      },
      {
        id: "ms-4",
        inputDisplay: 'ops = ["push","top","getMin","push","getMin","pop","push","getMin"], values = [0,null,null,-10,null,null,5,null]',
        argsJson: '[["push","top","getMin","push","getMin","pop","push","getMin"], [0,null,null,-10,null,null,5,null]]',
        expectedJson: "[null,0,0,null,-10,null,null,0]",
        explanation: {
          bn: "`0` এবং ঋণাত্মক মানের মিশ্রণ যাচাই করে।",
          en: "Tests falsy `0` mixed with negative and positive pushes.",
        },
      },
      {
        id: "ms-5",
        inputDisplay: 'ops = ["push","getMin","pop","push","getMin","top"], values = [7,null,null,-9,null,null]',
        argsJson: '[["push","getMin","pop","push","getMin","top"], [7,null,null,-9,null,null]]',
        expectedJson: "[null,7,null,null,-9,-9]",
        explanation: {
          bn: "স্ট্যাক সম্পূর্ণ খালি হয়ে আবার নতুন মান দিয়ে শুরু হওয়া।",
          en: "Confirms clean reset when stack empties and receives new pushes.",
        },
      },
    ],
    relatedLessonSlug: "stack-vs-heap",
  },

  // =========================================================================
  // #26 next-warmer-sensor (Stack - Monotonic)
  // =========================================================================
  {
    slug: "next-warmer-sensor",
    number: 26,
    patternId: "stack",
    difficulty: "Medium",
    rating: 1250,
    title: {
      bn: "পরবর্তী উষ্ণ সেন্সর",
      en: "Next Warmer Sensor",
    },
    summary: {
      bn: "প্রতিটি দিনের তাপমাত্রা রিডিং দেখে বের করো আর কত দিন অপেক্ষা করলে কঠোরভাবে বেশি তাপমাত্রা পাওয়া যাবে।",
      en: "For each sensor reading, compute how many days until a strictly warmer temperature appears.",
    },
    statement: [
      {
        bn: "একটি পূর্ণসংখ্যার অ্যারে `temps` দেওয়া আছে, যেখানে `temps[i]` হলো `i`-তম দিনের সেন্সর তাপমাত্রা। একই দৈর্ঘ্যের একটি অ্যারে `res` রিটার্ন করো যেখানে `res[i]` হলো `i`-তম দিনের পর প্রথম **কঠোরভাবে বড়** (`temps[j] > temps[i]`) তাপমাত্রা আসতে কত দিন অপেক্ষা করতে হবে (`j - i`)।",
        en: "Given an integer array `temps` where `temps[i]` is the temperature reading on day `i`, return an array `res` of the same length where `res[i]` is the number of days to wait (`j - i`) until a **strictly warmer** reading (`temps[j] > temps[i]`).",
      },
      {
        bn: "ভবিষ্যতে কোনো দিনই যদি বর্তমান দিনের চেয়ে বেশি তাপমাত্রা না থাকে, তাহলে `res[i] = 0` হবে।",
        en: "If no future day is strictly warmer than day `i`, set `res[i] = 0`.",
      },
    ],
    examples: [
      {
        input: "temps = [73, 74, 75, 71, 69, 72, 76, 73]",
        output: "[1, 1, 4, 2, 1, 1, 0, 0]",
        explanation: {
          bn: "দিন `2` (`75`)-এর পর প্রথম উষ্ণ দিন হলো দিন `6` (`76`), তাই অপেক্ষা `6 - 2 = 4` দিন। দিন `6` ও `7`-এর পর আর বেশি তাপমাত্রা নেই, তাই `0`।",
          en: "Day `2` (`75`) waits `4` days until day `6` (`76`). Days `6` and `7` have no warmer future reading, so both are `0`.",
        },
      },
      {
        input: "temps = [22, 22, 22, 23]",
        output: "[3, 2, 1, 0]",
        explanation: {
          bn: "সমান তাপমাত্রাকে উষ্ণ ধরা হয় না; তাই প্রথম তিনটি দিনই দিন `3` (`23`)-এর জন্য অপেক্ষা করে।",
          en: "Equal readings do not count as warmer, so the first three days all wait for day `3` (`23`).",
        },
      },
    ],
    constraints: [
      "1 <= temps.length <= 10^5",
      "-100 <= temps[i] <= 200",
    ],
    hints: [
      {
        bn: "যখন কোনো দিনের তাপমাত্রা আগের অসমাধানকৃত দিনগুলোর চেয়ে বেশি হয়, তখন এক ধাপে সেই সব অপেক্ষমাণ দিনের উত্তর নির্ধারিত হয়ে যায়।",
        en: "Whenever a warmer reading arrives, it immediately resolves earlier cooler days still waiting for an answer.",
      },
      {
        bn: "একটি স্ট্যাকে মানের বদলে **সূচক (index)** রাখো যেন তাপমাত্রাগুলো অধঃক্রমে (monotonically decreasing) সাজানো থাকে।",
        en: "Store **indices** (not raw values) in a stack kept in monotonically non-increasing temperature order.",
      },
      {
        bn: "প্রতিটি সূচক স্ট্যাকে ঠিক একবার পুশ হয় এবং সর্বোচ্চ একবার পপ হয়—তাই নেস্টেড `while` লুপ থাকলেও মোট সময় `O(n)`।",
        en: "Each index is pushed once and popped at most once, keeping total runtime `O(n)` despite the inner `while` loop.",
      },
    ],
    breakdown: [
      {
        bn: "**সরাসরি পদ্ধতি:** প্রতিটি `i` থেকে ডানদিকে `j = i + 1..n-1` স্ক্যান করে প্রথম `temps[j] > temps[i]` খুঁজো। এটি সহজ, কিন্তু অধঃক্রমে `O(n^2)`।",
        en: "**Baseline scan:** From each index `i`, scan right until `temps[j] > temps[i]`. Simple and exact, yet `O(n^2)` on falling temperatures.",
      },
      {
        bn: "**জাম্প স্কিপ কৌশল:** ডান থেকে বামে এসে `res[i + days]`-এর মাধ্যমে ইতোমধ্যেই জানা শীতল অংশগুলো এক লাফে এড়িয়ে যাওয়া যায়—অতিরিক্ত স্ট্যাক ছাড়াই!",
        en: "**Right-to-left jump skipping:** Sweeping right-to-left lets you jump over already-solved cooler valleys using `res[i + days]`, avoiding an explicit stack.",
      },
      {
        bn: "**মনোটোনিক স্ট্যাক (সবচেয়ে সাধারণ প্যাটার্ন):** অপেক্ষমাণ দিনগুলোর সূচক স্ট্যাকে রাখো। নতুন উষ্ণ দিন এলেই স্ট্যাকের শীর্ষে থাকা সব ছোট তাপমাত্রা পপ করে `i - prevIdx` বসিয়ে দাও।",
        en: "**Monotonic stack (core pattern):** Hold unresolved indices in non-increasing temperature order. Pop every cooler index when `temps[i]` arrives and set `res[prevIdx] = i - prevIdx`.",
      },
    ],
    approaches: [
      {
        id: "nested-forward-scan",
        label: { bn: "নেস্টেড ফরোয়ার্ড স্ক্যান", en: "Nested Forward Scan" },
        badge: "Brute Force",
        intuition: {
          bn: "প্রতিটি দিনের জন্য পরের দিনগুলো একে একে পরীক্ষা করে প্রথম বেশি তাপমাত্রার দূরত্ব বের করো।",
          en: "For each day, scan forward day by day until finding the first strictly warmer reading.",
        },
        steps: [
          { bn: "`res` অ্যারে `0` দিয়ে পূর্ণ করো।", en: "Initialize `res` with zeros." },
          { bn: "প্রতিটি `i` থেকে `j = i + 1` শুরু করে প্রথম `temps[j] > temps[i]` পেলে `res[i] = j - i` বসিয়ে থামো।", en: "For each `i`, scan `j` forward and set `res[i] = j - i` on the first warmer day, then break." },
        ],
        timeComplexity: "O(n^2)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "অধঃক্রমের অ্যারেতে প্রতিটি উপাদানের জন্য শেষ পর্যন্ত স্ক্যান করতে হয়।",
          en: "Strictly decreasing inputs scan to the end for every index, yielding `n(n-1)/2` checks.",
        },
        spaceExplain: {
          bn: "আউটপুট অ্যারে বাদে কোনো অতিরিক্ত মেমরি লাগে না।",
          en: "Uses constant extra memory excluding the output array.",
        },
        pros: {
          bn: "সহজবোধ্য এবং কোনো স্ট্যাক বা সহায়ক বাফার লাগে না।",
          en: "Straightforward logic with zero auxiliary allocations.",
        },
        cons: {
          bn: "`n = 10^5` হলে টাইমআউট করবে।",
          en: "Too slow for large sensor streams near `10^5` readings.",
        },
        code: {
          js: `function nextWarmerDays(temps) {
  const n = temps.length;
  const res = new Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (temps[j] > temps[i]) {
        res[i] = j - i;
        break;
      }
    }
  }
  return res;
}`,
          csharp: `public class Solution {
    public int[] NextWarmerDays(int[] temps) {
        int n = temps.Length;
        var res = new int[n];
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                if (temps[j] > temps[i]) {
                    res[i] = j - i;
                    break;
                }
            }
        }
        return res;
    }
}`,
          c: `#include <stdlib.h>

int* nextWarmerDays(const int* temps, int n, int* returnSize) {
    int* res = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (temps[j] > temps[i]) {
                res[i] = j - i;
                break;
            }
        }
    }
    *returnSize = n;
    return res;
}`,
          rust: `pub fn next_warmer_days(temps: &[i32]) -> Vec<usize> {
    let n = temps.len();
    let mut res = vec![0; n];
    for i in 0..n {
        for j in (i + 1)..n {
            if temps[j] > temps[i] {
                res[i] = j - i;
                break;
            }
        }
    }
    res
}`,
        },
      },
      {
        id: "right-to-left-jump",
        label: { bn: "ডান-থেকে-বাম জাম্প স্কিপ", en: "Right-to-Left Jump Skip" },
        badge: "Better",
        intuition: {
          bn: "ডানদিকের উত্তর আগে জানা থাকলে, শীতল দিনগুলোতে একে একে না গিয়ে সরাসরি `res[i + days]` ধাপ লাফিয়ে পরের প্রার্থীতে যাও।",
          en: "Process right to left and reuse computed wait distances to jump straight past cooler readings.",
        },
        steps: [
          { bn: "`hottest = -Infinity` রেখে `i = n - 1` থেকে `0` পর্যন্ত উল্টো লুপ চালাও।", en: "Track `hottest` while iterating `i` from `n - 1` down to `0`." },
          { bn: "`temps[i] >= hottest` হলে ভবিষ্যতে আর উষ্ণ দিন নেই—`hottest` আপডেট করে `res[i] = 0` রাখো।", en: "If `temps[i] >= hottest`, update `hottest` and leave `res[i] = 0`." },
          { bn: "নয়তো `days = 1` ধরে যতক্ষণ `temps[i + days] <= temps[i]`, ততক্ষণ `days += res[i + days]` করো।", en: "Otherwise start `days = 1` and jump `days += res[i + days]` while `temps[i + days] <= temps[i]`." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "প্রতিটি লাফ মাঝের দিনগুলোকে স্থায়ীভাবে এড়িয়ে যায়, ফলে মোট কাজ অ্যামরটাইজড `O(n)`।",
          en: "Each jump permanently skips dominated days, achieving amortized `O(n)` runtime.",
        },
        spaceExplain: {
          bn: "স্ট্যাক লাগে না; কেবল আউটপুট অ্যারে ও কয়েকটি ভেরিয়েবল যথেষ্ট।",
          en: "Zero extra stack space beyond the returned result array.",
        },
        pros: {
          bn: "একই সাথে লিনিয়ার টাইম ও `O(1)` অতিরিক্ত মেমরি।",
          en: "Combines linear time with `O(1)` auxiliary space.",
        },
        cons: {
          bn: "স্ট্যাক প্যাটার্নের তুলনায় অন্যান্য \"next greater\" সমস্যায় রূপান্তর করা একটু কম স্বজ্ঞাত।",
          en: "Slightly less generalizable than the monotonic stack template for other problems.",
        },
        code: {
          js: `function nextWarmerDays(temps) {
  const n = temps.length;
  const res = new Array(n).fill(0);
  let hottest = -Infinity;
  for (let i = n - 1; i >= 0; i--) {
    const cur = temps[i];
    if (cur >= hottest) {
      hottest = cur;
      continue;
    }
    let days = 1;
    while (temps[i + days] <= cur) {
      days += res[i + days];
    }
    res[i] = days;
  }
  return res;
}`,
          csharp: `public class Solution {
    public int[] NextWarmerDays(int[] temps) {
        int n = temps.Length;
        var res = new int[n];
        int hottest = int.MinValue;
        for (int i = n - 1; i >= 0; i--) {
            int cur = temps[i];
            if (cur >= hottest) {
                hottest = cur;
                continue;
            }
            int days = 1;
            while (temps[i + days] <= cur) {
                days += res[i + days];
            }
            res[i] = days;
        }
        return res;
    }
}`,
          c: `#include <limits.h>
#include <stdlib.h>

int* nextWarmerDays(const int* temps, int n, int* returnSize) {
    int* res = (int*)calloc(n, sizeof(int));
    int hottest = INT_MIN;
    for (int i = n - 1; i >= 0; i--) {
        int cur = temps[i];
        if (cur >= hottest) {
            hottest = cur;
            continue;
        }
        int days = 1;
        while (temps[i + days] <= cur) {
            days += res[i + days];
        }
        res[i] = days;
    }
    *returnSize = n;
    return res;
}`,
          rust: `pub fn next_warmer_days(temps: &[i32]) -> Vec<usize> {
    let n = temps.len();
    let mut res = vec![0; n];
    let mut hottest = i32::MIN;
    for i in (0..n).rev() {
        let cur = temps[i];
        if cur >= hottest {
            hottest = cur;
            continue;
        }
        let mut days = 1;
        while temps[i + days] <= cur {
            days += res[i + days];
        }
        res[i] = days;
    }
    res
}`,
        },
      },
      {
        id: "monotonic-stack",
        label: { bn: "মনোটোনিক ডিক্রিজিং স্ট্যাক", en: "Monotonic Decreasing Stack" },
        badge: "Optimal",
        intuition: {
          bn: "যেসব দিনের উষ্ণতর দিন এখনও পাওয়া যায়নি তাদের সূচক স্ট্যাকে সাজিয়ে রাখো। বড় মান এলেই স্ট্যাক থেকে ছোটগুলো পপ করে দূরত্ব বসিয়ে দাও।",
          en: "Keep unresolved indices in a stack ordered from warmest (bottom) to coolest (top); pop every cooler day as soon as a warmer reading arrives.",
        },
        steps: [
          { bn: "খালি স্ট্যাক `pending` এবং `0`-ভরা `res` অ্যারে বানাও।", en: "Create an empty index stack `pending` and a zero-initialized `res` array." },
          { bn: "`i = 0..n-1` ঘুরে যতক্ষণ `pending` খালি নয় ও `temps[i] > temps[pending.top()]`, ততক্ষণ `prev = pending.pop()` করে `res[prev] = i - prev` সেট করো।", en: "For each `i`, while `pending` is non-empty and `temps[i] > temps[pending.top()]`, pop `prev` and set `res[prev] = i - prev`." },
          { bn: "শেষে বর্তমান সূচক `i` স্ট্যাকে পুশ করো।", en: "Push the current index `i` onto `pending`." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "প্রতিটি সূচক ঠিক একবার পুশ ও সর্বোচ্চ একবার পপ হয়—সর্বোচ্চ `2n` স্ট্যাক অপারেশন।",
          en: "Each index enters and leaves the stack at most once, guaranteeing at most `2n` stack operations.",
        },
        spaceExplain: {
          bn: "সব তাপমাত্রা অধঃক্রমে থাকলে পুরো `n` সূচক স্ট্যাকে জমা হতে পারে।",
          en: "A strictly decreasing sequence holds up to `n` indices on the stack.",
        },
        pros: {
          bn: "স্ট্রিমিং ডেটায় এক পাসে কাজ করে এবং সব \"Next Greater Element\" সমস্যার সার্বজনীন টেমপ্লেট।",
          en: "Single forward pass suitable for streaming inputs and reusable across all next-greater problems.",
        },
        cons: {
          bn: "`O(n)` সহায়ক স্ট্যাক মেমরি প্রয়োজন।",
          en: "Requires `O(n)` auxiliary memory for the index stack.",
        },
        code: {
          js: `function nextWarmerDays(temps) {
  const n = temps.length;
  const res = new Array(n).fill(0);
  const stack = [];
  for (let i = 0; i < n; i++) {
    while (stack.length > 0 && temps[i] > temps[stack[stack.length - 1]]) {
      const prev = stack.pop();
      res[prev] = i - prev;
    }
    stack.push(i);
  }
  return res;
}`,
          csharp: `using System.Collections.Generic;

public class Solution {
    public int[] NextWarmerDays(int[] temps) {
        int n = temps.Length;
        var res = new int[n];
        var stack = new Stack<int>();
        for (int i = 0; i < n; i++) {
            while (stack.Count > 0 && temps[i] > temps[stack.Peek()]) {
                int prev = stack.Pop();
                res[prev] = i - prev;
            }
            stack.Push(i);
        }
        return res;
    }
}`,
          c: `#include <stdlib.h>

int* nextWarmerDays(const int* temps, int n, int* returnSize) {
    int* res = (int*)calloc(n, sizeof(int));
    int* stack = (int*)malloc(n * sizeof(int));
    int top = 0;
    for (int i = 0; i < n; i++) {
        while (top > 0 && temps[i] > temps[stack[top - 1]]) {
            int prev = stack[--top];
            res[prev] = i - prev;
        }
        stack[top++] = i;
    }
    free(stack);
    *returnSize = n;
    return res;
}`,
          rust: `pub fn next_warmer_days(temps: &[i32]) -> Vec<usize> {
    let n = temps.len();
    let mut res = vec![0; n];
    let mut stack: Vec<usize> = Vec::with_capacity(n);
    for i in 0..n {
        while let Some(&prev) = stack.last() {
            if temps[i] > temps[prev] {
                stack.pop();
                res[prev] = i - prev;
            } else {
                break;
            }
        }
        stack.push(i);
    }
    res
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "**Monotonic Decreasing Stack** হলো এই প্যাটার্নের সবচেয়ে গুরুত্বপূর্ণ এবং এক-পাস `O(n)` সমাধান। তবে মেমরি সীমিত হলে ও পুরো অ্যারে আগে থেকে জানা থাকলে **Right-to-Left Jump Skip** `O(1)` অতিরিক্ত মেমরিতে দারুণ কাজ করে।",
        en: "Master the **Monotonic Decreasing Stack** as the universal single-pass `O(n)` template. When memory is tightly capped and random access is available, **Right-to-Left Jump Skip** achieves `O(n)` time with `O(1)` extra space.",
      },
      rows: [
        {
          label: "Nested Forward Scan",
          time: "O(n^2)",
          space: "O(1)",
          bestWhen: { bn: "খুব ছোট ইনপুট (n < 100)", en: "Tiny inputs (n < 100)" },
          verdict: { bn: "কেবল বেসলাইন", en: "Baseline only" },
        },
        {
          label: "Right-to-Left Jump Skip",
          time: "O(n)",
          space: "O(1)",
          bestWhen: { bn: "মেমরি অত্যন্ত সীমিত হলে", en: "Strict memory budgets" },
          verdict: { bn: "দুর্দান্ত বিকল্প", en: "Great space-saver" },
        },
        {
          label: "Monotonic Decreasing Stack",
          time: "O(n)",
          space: "O(n)",
          bestWhen: { bn: "স্ট্রিমিং ও ইন্টারভিউ প্যাটার্ন", en: "Streams & standard interviews" },
          verdict: { bn: "প্রস্তাবিত সেরা", en: "Recommended optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "**তাপমাত্রার মান স্ট্যাকে রাখা:** দূরত্ব `i - prev` হিসাব করতে সূচক (`index`) প্রয়োজন, শুধু তাপমাত্রার মান রাখলে অবস্থান হারিয়ে যাবে।",
        en: "**Pushing values instead of indices:** You need `i - prev` to compute wait days; store indices in the stack, not raw temperatures.",
      },
      {
        bn: "**`>=` বনাম `>` ভুল:** প্রশ্নটি কঠোরভাবে উষ্ণ (`>`) দিন চায়—`>=` ব্যবহার করলে সমান তাপমাত্রার দিনে ভুল উত্তর চলে আসবে।",
        en: "**Strict comparison trap:** Equal temperatures are not warmer; using `>=` instead of `>` resolves waiting days too early.",
      },
      {
        bn: "**জাম্প স্কিপে সীমা ছাড়ানো:** `hottest` চেক না করে `while` চালালে কখনো উষ্ণতর দিন না থাকলে ইনফিনিট লুপ বা আউট-অফ-বাউন্ডস হতে পারে।",
        en: "**Missing hottest guard:** In jump-skip mode, skipping the `cur >= hottest` check can jump past the end or loop infinitely when `res[j] === 0`.",
      },
    ],
    entryFn: "nextWarmerDays",
    starterCode: {
      js: `function nextWarmerDays(temps) {
  // Return array of wait days until a strictly warmer temperature (0 if none)
  
}`,
      csharp: `public class Solution {
    public int[] NextWarmerDays(int[] temps) {
        return new int[temps.Length];
    }
}`,
      c: `#include <stdlib.h>

int* nextWarmerDays(const int* temps, int n, int* returnSize) {
    *returnSize = n;
    return (int*)calloc(n, sizeof(int));
}`,
      rust: `pub fn next_warmer_days(temps: &[i32]) -> Vec<usize> {
    vec![0; temps.len()]
}`,
    },
    testCases: [
      {
        id: "nw-1",
        inputDisplay: "temps = [73, 74, 75, 71, 69, 72, 76, 73]",
        argsJson: "[[73, 74, 75, 71, 69, 72, 76, 73]]",
        expectedJson: "[1, 1, 4, 2, 1, 1, 0, 0]",
        explanation: {
          bn: "উত্থান-পতনসহ আদর্শ তাপমাত্রার ধারা।",
          en: "Standard mixed curve with dips and a late peak.",
        },
      },
      {
        id: "nw-2",
        inputDisplay: "temps = [40, 35, 30, 25]",
        argsJson: "[[40, 35, 30, 25]]",
        expectedJson: "[0, 0, 0, 0]",
        explanation: {
          bn: "টানা কমতে থাকা তাপমাত্রায় কোনো উষ্ণতর দিন নেই।",
          en: "Strictly decreasing temps leave every entry at `0`.",
        },
      },
      {
        id: "nw-3",
        inputDisplay: "temps = [10, 20, 30, 40]",
        argsJson: "[[10, 20, 30, 40]]",
        expectedJson: "[1, 1, 1, 0]",
        explanation: {
          bn: "প্রতিটি দিনেই ঠিক পরের দিন বেশি উষ্ণ।",
          en: "Each reading except the last resolves immediately on the next day.",
        },
      },
      {
        id: "nw-4",
        inputDisplay: "temps = [22, 22, 22, 23]",
        argsJson: "[[22, 22, 22, 23]]",
        expectedJson: "[3, 2, 1, 0]",
        explanation: {
          bn: "সমান তাপমাত্রা উষ্ণ হিসেবে গণ্য হয় না।",
          en: "Plateaus require waiting for a strictly higher reading.",
        },
      },
      {
        id: "nw-5",
        inputDisplay: "temps = [18]",
        argsJson: "[[18]]",
        expectedJson: "[0]",
        explanation: {
          bn: "একক রিডিংয়ের কোনো ভবিষ্যৎ দিন নেই।",
          en: "A single reading always yields `[0]`.",
        },
      },
    ],
    relatedLessonSlug: "csharp-collections-namespaces",
  },

  // =========================================================================
  // #27 rotated-array-minimum (Binary Search)
  // =========================================================================
  {
    slug: "rotated-array-minimum",
    number: 27,
    patternId: "binary-search",
    difficulty: "Medium",
    rating: 1250,
    title: {
      bn: "রোটেটেড অ্যারের সর্বনিম্ন মান",
      en: "Rotated Array Minimum",
    },
    summary: {
      bn: "স্বতন্ত্র সংখ্যার একটি ঘোরানো (rotated) সর্টেড অ্যারে থেকে `O(log n)` সময়ে সর্বনিম্ন মান খুঁজে বের করো।",
      en: "Find the minimum value in a rotated sorted array of distinct integers in `O(log n)` time.",
    },
    statement: [
      {
        bn: "ছোট থেকে বড় ক্রমে সাজানো এবং **স্বতন্ত্র (distinct)** পূর্ণসংখ্যার একটি অ্যারে `nums`-কে অজানা সংখ্যকবার ডানে ঘোরানো (rotate) হয়েছে। উদাহরণস্বরূপ `[0,1,2,4,5,6,7]` ঘুরে `[4,5,6,7,0,1,2]` হতে পারে।",
        en: "An ascending sorted array of **distinct** integers `nums` has been rotated right an unknown number of times. For example, `[0,1,2,4,5,6,7]` might become `[4,5,6,7,0,1,2]`.",
      },
      {
        bn: "অ্যারেটির **সর্বনিম্ন মানটি** রিটার্ন করো। লক্ষ্য হলো `O(n)` স্ক্যানের বদলে `O(log n)` সময়ে সমাধান করা।",
        en: "Return the **minimum value** in `nums`. Your optimal solution must run in `O(log n)` time.",
      },
    ],
    examples: [
      {
        input: "nums = [4, 5, 6, 7, 0, 1, 2]",
        output: "0",
        explanation: {
          bn: "মূল অ্যারেটি `4` বার ঘুরেছে; পিভট পয়েন্ট সূচক `4`-এ মান `0`।",
          en: "The sorted array was rotated 4 times; the smallest element is `0` at index `4`.",
        },
      },
      {
        input: "nums = [3, 4, 5, -5, -2, -1]",
        output: "-5",
        explanation: {
          bn: "সবচেয়ে ছোট মানটি ঋণাত্মক `-5`, যা ঘোরানোর পিভটে অবস্থান করছে।",
          en: "The pivot drops to `-5`, which is the global minimum.",
        },
      },
    ],
    constraints: [
      "1 <= nums.length <= 10^5",
      "-10^9 <= nums[i] <= 10^9",
      "All elements in nums are distinct.",
      "nums is sorted ascending and rotated between 0 and n - 1 times.",
    ],
    hints: [
      {
        bn: "রোটেটেড অ্যারে দুটি সর্টেড অংশে বিভক্ত: বাম অংশের সব মান ডান অংশের সব মানের চেয়ে বড়।",
        en: "A rotated sorted array splits into two ascending halves where every left-half element exceeds every right-half element.",
      },
      {
        bn: "`nums[mid]`-কে ডান প্রান্ত `nums[right]`-এর সাথে তুলনা করো: `nums[mid] > nums[right]` হলে সর্বনিম্ন মান অবশ্যই `mid`-এর ডানে আছে।",
        en: "Compare `nums[mid]` against `nums[right]`: if `nums[mid] > nums[right]`, the drop (minimum) must lie strictly to the right of `mid`.",
      },
      {
        bn: "`nums[mid] <= nums[right]` হলে `mid` নিজেই সর্বনিম্ন হতে পারে, তাই `right = mid - 1` না করে `right = mid` করো।",
        en: "When `nums[mid] <= nums[right]`, `mid` itself could be the minimum, so shrink via `right = mid` (not `mid - 1`).",
      },
    ],
    breakdown: [
      {
        bn: "**সহজ স্ক্যান:** পুরো অ্যারে ঘুরে সর্বনিম্ন মান বের করা `O(n)`—এতে সর্টেড ধর্মটি কাজে লাগানো হয় না।",
        en: "**Plain scan:** Checking every element takes `O(n)` and ignores the sorted structure.",
      },
      {
        bn: "**প্রথম পতন শনাক্তকরণ:** যেহেতু অ্যারেটি সর্টেড ছিল, প্রথম যে সূচকে `nums[i] < nums[i - 1]` পাওয়া যায় সেটিই সর্বনিম্ন। তবে এটিও ওয়ার্স্ট-কেসে `O(n)`।",
        en: "**First-drop shortcut:** Scanning for the first `nums[i] < nums[i - 1]` exits early on average, yet remains `O(n)` worst-case.",
      },
      {
        bn: "**বাইনারি সার্চ ইনভ্যারিয়েন্ট:** `[left, right]` পরিসরে সর্বনিম্ন মান সর্বদা বর্তমান। `nums[mid] > nums[right]` হলে বাম অর্ধেক বাদ (`left = mid + 1`), নয়তো ডান অর্ধেক সংকুচিত করো (`right = mid`) যতক্ষণ `left === right`।",
        en: "**Binary search invariant:** Maintain the minimum inside `[left, right]`. If `nums[mid] > nums[right]`, move `left = mid + 1`; otherwise pull `right = mid` until `left === right`.",
      },
    ],
    approaches: [
      {
        id: "linear-scan-min",
        label: { bn: "সম্পূর্ণ লিনিয়ার স্ক্যান", en: "Linear Scan" },
        badge: "Brute Force",
        intuition: {
          bn: "সব উপাদান একে একে দেখে সবচেয়ে ছোট মানটি ধরে রাখো।",
          en: "Inspect every element from left to right and track the smallest value seen.",
        },
        steps: [
          { bn: "`best = nums[0]` ধরে `i = 1..n-1` লুপ চালাও।", en: "Initialize `best = nums[0]` and iterate `i` from `1` to `n - 1`." },
          { bn: "`nums[i] < best` হলে `best` আপডেট করো।", en: "Update `best` whenever `nums[i] < best`." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "সর্বদা সব `n` টি উপাদান পরীক্ষা করে।",
          en: "Always examines all `n` elements regardless of rotation.",
        },
        spaceExplain: {
          bn: "মাত্র একটি ভেরিয়েবল লাগে।",
          en: "Tracks only a single scalar variable.",
        },
        pros: {
          bn: "ডুপ্লিকেট বা আনসর্টেড অ্যারেতেও কাজ করে।",
          en: "Works even if the array is unsorted or contains duplicates.",
        },
        cons: {
          bn: "প্রশ্নের `O(log n)` চাহিদা পূরণ করে না।",
          en: "Misses the required `O(log n)` runtime bound.",
        },
        code: {
          js: `function findRotatedMin(nums) {
  let best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] < best) best = nums[i];
  }
  return best;
}`,
          csharp: `public class Solution {
    public int FindRotatedMin(int[] nums) {
        int best = nums[0];
        for (int i = 1; i < nums.Length; i++) {
            if (nums[i] < best) best = nums[i];
        }
        return best;
    }
}`,
          c: `int findRotatedMin(const int* nums, int n) {
    int best = nums[0];
    for (int i = 1; i < n; i++) {
        if (nums[i] < best) best = nums[i];
    }
    return best;
}`,
          rust: `pub fn find_rotated_min(nums: &[i32]) -> i32 {
    let mut best = nums[0];
    for &x in &nums[1..] {
        if x < best {
            best = x;
        }
    }
    best
}`,
        },
      },
      {
        id: "first-drop-scan",
        label: { bn: "প্রথম পতন (Early-Exit) স্ক্যান", en: "First-Drop Early Exit" },
        badge: "Better",
        intuition: {
          bn: "সর্টেড অ্যারেতে মান কমতে দেখা মানেই পিভট পেয়ে গেছি—সাথে সাথে রিটার্ন করো।",
          en: "In a rotated ascending array, the very first downward step must be the global minimum.",
        },
        steps: [
          { bn: "`i = 1..n-1` লুপে `nums[i] < nums[i - 1]` পরীক্ষা করো।", en: "Scan `i` from `1` to `n - 1` checking `nums[i] < nums[i - 1]`." },
          { bn: "শর্ত সত্য হলে `nums[i]` রিটার্ন করো; লুপ শেষ হলে অ্যারে ঘোরেনি তাই `nums[0]` রিটার্ন করো।", en: "Return `nums[i]` on the first drop; otherwise return `nums[0]`." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "গড়ে আগেভাগে থামলেও পিভট শেষে থাকলে `n - 1` ধাপ লাগে।",
          en: "Exits early when rotated near the front, but still takes `O(n)` when unrotated or rotated near the end.",
        },
        spaceExplain: {
          bn: "কোনো অতিরিক্ত মেমরি লাগে না।",
          en: "Constant extra memory.",
        },
        pros: {
          bn: "সাধারণ লিনিয়ার স্ক্যানের চেয়ে বাস্তবে দ্রুত থামে।",
          en: "Terminates immediately upon crossing the pivot.",
        },
        cons: {
          bn: "ওয়ার্স্ট-কেসে এখনও `O(n)`।",
          en: "Still `O(n)` in the worst case.",
        },
        code: {
          js: `function findRotatedMin(nums) {
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] < nums[i - 1]) {
      return nums[i];
    }
  }
  return nums[0];
}`,
          csharp: `public class Solution {
    public int FindRotatedMin(int[] nums) {
        for (int i = 1; i < nums.Length; i++) {
            if (nums[i] < nums[i - 1]) return nums[i];
        }
        return nums[0];
    }
}`,
          c: `int findRotatedMin(const int* nums, int n) {
    for (int i = 1; i < n; i++) {
        if (nums[i] < nums[i - 1]) return nums[i];
    }
    return nums[0];
}`,
          rust: `pub fn find_rotated_min(nums: &[i32]) -> i32 {
    for i in 1..nums.len() {
        if nums[i] < nums[i - 1] {
            return nums[i];
        }
    }
    nums[0]
}`,
        },
      },
      {
        id: "binary-search-right",
        label: { bn: "বাইনারি সার্চ (ডান প্রান্ত তুলনা)", en: "Binary Search vs Right Bound" },
        badge: "Optimal",
        intuition: {
          bn: "`nums[mid]`-এর সাথে `nums[right]` তুলনা করলেই নিশ্চিত জানা যায় পিভট কোন অর্ধেকে লুকিয়ে আছে।",
          en: "Comparing `nums[mid]` against `nums[right]` always reveals which half contains the rotation pivot.",
        },
        steps: [
          { bn: "`left = 0`, `right = n - 1` ধরে `while (left < right)` লুপ চালাও।", en: "Initialize `left = 0`, `right = n - 1`, and loop while `left < right`." },
          { bn: "`mid = left + ((right - left) >> 1)` হিসাব করো।", en: "Compute overflow-safe `mid = left + Math.floor((right - left) / 2)`." },
          { bn: "`nums[mid] > nums[right]` হলে `left = mid + 1`; নাহলে `right = mid`।", en: "If `nums[mid] > nums[right]`, set `left = mid + 1`; otherwise set `right = mid`." },
          { bn: "লুপ শেষে `left === right` হবে—`nums[left]` রিটার্ন করো।", en: "When the loop terminates, return `nums[left]`." },
        ],
        timeComplexity: "O(log n)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "প্রতিটি ধাপে অনুসন্ধান পরিসর অর্ধেক হয়ে যায়।",
          en: "Halves the candidate range on every iteration.",
        },
        spaceExplain: {
          bn: "কেবল তিনটি সূচক ভেরিয়েবল ব্যবহৃত হয়।",
          en: "Uses only three index variables.",
        },
        pros: {
          bn: "ন-রোটেটেড ও রোটেটেড উভয় ক্ষেত্রেই একদম নিখুঁত `O(log n)` এবং ওভারফ্লো-নিরাপদ।",
          en: "Handles both rotated and unrotated arrays uniformly in guaranteed `O(log n)` time.",
        },
        cons: {
          bn: "ডুপ্লিকেট মান থাকলে (`nums[mid] === nums[right]`) বাড়তি হ্যান্ডলিং লাগে।",
          en: "Requires an extra shrink rule when duplicate values are allowed.",
        },
        code: {
          js: `function findRotatedMin(nums) {
  let left = 0;
  let right = nums.length - 1;
  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);
    if (nums[mid] > nums[right]) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }
  return nums[left];
}`,
          csharp: `public class Solution {
    public int FindRotatedMin(int[] nums) {
        int left = 0, right = nums.Length - 1;
        while (left < right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] > nums[right]) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }
        return nums[left];
    }
}`,
          c: `int findRotatedMin(const int* nums, int n) {
    int left = 0, right = n - 1;
    while (left < right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] > nums[right]) {
            left = mid + 1;
        } else {
            right = mid;
        }
    }
    return nums[left];
}`,
          rust: `pub fn find_rotated_min(nums: &[i32]) -> i32 {
    let (mut left, mut right) = (0usize, nums.len() - 1);
    while left < right {
        let mid = left + (right - left) / 2;
        if nums[mid] > nums[right] {
            left = mid + 1;
        } else {
            right = mid;
        }
    }
    nums[left]
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "**Binary Search vs Right Bound** একমাত্র `O(log n)` সমাধান। `nums[left]`-এর সাথে তুলনা করার চেয়ে `nums[right]`-এর সাথে তুলনা করলে অ-রোটেটেড অ্যারে আলাদা করে চেক করার ঝামেলা থাকে না।",
        en: "**Binary Search vs Right Bound** delivers the required `O(log n)` runtime cleanly. Comparing against `nums[right]` avoids a separate special case for unrotated arrays.",
      },
      rows: [
        {
          label: "Linear Scan",
          time: "O(n)",
          space: "O(1)",
          bestWhen: { bn: "অ্যারে সর্টেড না হলে বা খুব ছোট হলে", en: "Unsorted or tiny arrays" },
          verdict: { bn: "বেসলাইন", en: "Baseline" },
        },
        {
          label: "First-Drop Early Exit",
          time: "O(n)",
          space: "O(1)",
          bestWhen: { bn: "পিভট শুরুর দিকে থাকলে", en: "Pivot near index 0" },
          verdict: { bn: "মাঝারি", en: "Sub-optimal worst case" },
        },
        {
          label: "Binary Search vs Right Bound",
          time: "O(log n)",
          space: "O(1)",
          bestWhen: { bn: "সব স্বতন্ত্র রোটেটেড অ্যারে", en: "All distinct rotated arrays" },
          verdict: { bn: "প্রস্তাবিত সেরা", en: "Recommended optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "**`right = mid - 1` করা:** `nums[mid] <= nums[right]` হলে `mid` নিজেই সর্বনিম্ন হতে পারে; `mid - 1` করলে আসল উত্তরটি বাদ পড়ে যাবে।",
        en: "**Skipping `mid` with `right = mid - 1`:** When `nums[mid] <= nums[right]`, `mid` could be the exact minimum—always assign `right = mid`.",
      },
      {
        bn: "**`while (left <= right)` ইনফিনিট লুপ:** `right = mid` রাখার সময় `<=` ব্যবহার করলে `left === right` অবস্থায় লুপ কখনোই থামবে না।",
        en: "**Infinite loop with `<=`:** Combining `right = mid` with `while (left <= right)` loops forever once `left === right`.",
      },
      {
        bn: "**`nums[left]`-এর সাথে ভুল তুলনা:** অ্যারে ঘোরানো না থাকলে `[1,2,3,4,5]`-এ `nums[mid] > nums[left]` দেখে ডানে চলে গেলে ভুল উত্তর আসবে।",
        en: "**Comparing to `nums[left]` carelessly:** On unrotated arrays like `[1,2,3,4,5]`, checking `nums[mid] > nums[left]` sends the search away from the true minimum.",
      },
    ],
    entryFn: "findRotatedMin",
    starterCode: {
      js: `function findRotatedMin(nums) {
  // Return the minimum value in rotated sorted array nums in O(log n)
  
}`,
      csharp: `public class Solution {
    public int FindRotatedMin(int[] nums) {
        return 0;
    }
}`,
      c: `int findRotatedMin(const int* nums, int n) {
    return 0;
}`,
      rust: `pub fn find_rotated_min(nums: &[i32]) -> i32 {
    0
}`,
    },
    testCases: [
      {
        id: "rm-1",
        inputDisplay: "nums = [4, 5, 6, 7, 0, 1, 2]",
        argsJson: "[[4, 5, 6, 7, 0, 1, 2]]",
        expectedJson: "0",
        explanation: {
          bn: "মাঝামাঝি পিভটযুক্ত সাধারণ রোটেটেড অ্যারে।",
          en: "Standard rotated array with pivot past the midpoint.",
        },
      },
      {
        id: "rm-2",
        inputDisplay: "nums = [1, 2, 3, 4, 5]",
        argsJson: "[[1, 2, 3, 4, 5]]",
        expectedJson: "1",
        explanation: {
          bn: "শূন্যবার ঘোরানো (পূর্ণ সর্টেড) অ্যারে।",
          en: "Unrotated sorted array where minimum stays at index `0`.",
        },
      },
      {
        id: "rm-3",
        inputDisplay: "nums = [42]",
        argsJson: "[[42]]",
        expectedJson: "42",
        explanation: {
          bn: "একক উপাদানের এজ কেস।",
          en: "Single-element array edge case.",
        },
      },
      {
        id: "rm-4",
        inputDisplay: "nums = [3, 4, 5, -5, -2, -1]",
        argsJson: "[[3, 4, 5, -5, -2, -1]]",
        expectedJson: "-5",
        explanation: {
          bn: "ঋণাত্মক সংখ্যার পিভট।",
          en: "Negative minimum right at the pivot drop.",
        },
      },
      {
        id: "rm-5",
        inputDisplay: "nums = [2, 1]",
        argsJson: "[[2, 1]]",
        expectedJson: "1",
        explanation: {
          bn: "দুটি উপাদান ঘোরানো অবস্থায়।",
          en: "Two-element rotated array where `mid === left`.",
        },
      },
    ],
    relatedLessonSlug: "problem-solving-big-o",
  },

  // =========================================================================
  // #28 min-batch-drain-rate (Binary Search on Answer)
  // =========================================================================
  {
    slug: "min-batch-drain-rate",
    number: 28,
    patternId: "binary-search",
    difficulty: "Medium",
    rating: 1400,
    title: {
      bn: "ন্যূনতম ব্যাচ ড্রেন রেট",
      en: "Min Batch Drain Rate",
    },
    summary: {
      bn: "`hours` ঘণ্টার মধ্যে সবগুলো লোড খালি করতে প্রতি ঘণ্টায় সর্বনিম্ন পূর্ণসংখ্যা ড্রেন রেট `k` কত হবে তা বাইনারি সার্চ করে বের করো।",
      en: "Find the smallest integer hourly drain rate `k >= 1` required to clear every load within `hours`.",
    },
    statement: [
      {
        bn: "তোমাকে একটি ধনাত্মক পূর্ণসংখ্যার অ্যারে `loads` (প্রতিটি কিউয়ে কাজের পরিমাণ) এবং একটি সময়সীমা `hours` (`hours >= loads.length`) দেওয়া আছে। প্রতি ঘণ্টায় তুমি **একটি** কিউ বেছে নিয়ে সর্বোচ্চ `k` একক কাজ প্রক্রিয়া করতে পারো।",
        en: "You are given an array of positive integer queue sizes `loads` and a deadline `hours` (`hours >= loads.length`). Each hour you choose **one** queue and drain up to `k` units of work from it.",
      },
      {
        bn: "কোনো কিউয়ে `k`-এর কম কাজ থাকলে সেই ঘণ্টায় সেটিই সম্পূর্ণ শেষ হয় এবং বাকি ক্ষমতা পরের কিউয়ে স্থানান্তর হয় না—অর্থাৎ `load` শেষ করতে `ceil(load / k)` ঘণ্টা লাগে।",
        en: "Unused capacity within an hour cannot roll over to another queue, so draining a queue of size `load` takes `ceil(load / k)` hours.",
      },
      {
        bn: "মোট সময় `sum(ceil(load / k)) <= hours` শর্ত পূরণ করে এমন **সর্বনিম্ন পূর্ণসংখ্যা** `k >= 1` রিটার্ন করো।",
        en: "Return the **minimum integer** `k >= 1` such that `sum(ceil(load / k)) <= hours`.",
      },
    ],
    examples: [
      {
        input: "loads = [3, 6, 7, 11], hours = 8",
        output: "4",
        explanation: {
          bn: "`k = 4` হলে সময় লাগে `ceil(3/4)+ceil(6/4)+ceil(7/4)+ceil(11/4) = 1+2+2+3 = 8` ঘণ্টা। `k = 3` হলে লাগে `1+2+3+4 = 10 > 8`।",
          en: "At `k = 4`, total hours are `1 + 2 + 2 + 3 = 8 <= 8`. At `k = 3`, it takes `1 + 2 + 3 + 4 = 10 > 8`.",
        },
      },
      {
        input: "loads = [30, 11, 23, 4, 20], hours = 5",
        output: "30",
        explanation: {
          bn: "মাত্র ৫টি কিউ ও ৫ ঘণ্টা, তাই প্রতি কিউ ১ ঘণ্টায় শেষ করতে `k` অবশ্যই সর্বোচ্চ লোড `30`-এর সমান হতে হবে।",
          en: "With 5 queues and 5 hours, every queue must finish in 1 hour, forcing `k = max(loads) = 30`.",
        },
      },
    ],
    constraints: [
      "1 <= loads.length <= 10^4",
      "1 <= loads[i] <= 10^9",
      "loads.length <= hours <= 10^9",
    ],
    hints: [
      {
        bn: "যদি `k` রেটে সব কাজ শেষ করা যায়, তবে `k`-এর চেয়ে বড় যেকোনো রেটেও অবশ্যই শেষ করা যাবে—এটাই মনোটোনিক বৈশিষ্ট্য!",
        en: "Feasibility is monotonic: if rate `k` finishes on time, every rate greater than `k` also finishes on time.",
      },
      {
        bn: "উত্তরের সীমা কত? সর্বোচ্চ রেট কখনোই `max(loads)`-এর বেশি হওয়ার দরকার নেই; আর সর্বনিম্ন সীমা `ceil(sum(loads) / hours)` (ন্যূনতম `1`)।",
        en: "Bound the answer tightly: `low = max(1, ceil(sum(loads) / hours))` and `high = max(loads)`.",
      },
      {
        bn: "পূর্ণসংখ্যা ভাগে ফ্লোটিং-পয়েন্ট এরর এড়াতে `ceil(load / k)` লিখো `Math.floor((load + k - 1) / k)` অথবা C/C#/Rust-এ `(load - 1) / k + 1`।",
        en: "Avoid floating-point precision drift in ceiling division by computing `floor((load + k - 1) / k)` with integer arithmetic.",
      },
    ],
    breakdown: [
      {
        bn: "**ফিজিবিলিটি ফাংশন:** একটি নির্দিষ্ট `k`-এর জন্য `canFinish(k)` কেবল একটি `O(n)` লুপ চালিয়ে যাচাই করে `sum(ceil(load / k)) <= hours` কি না।",
        en: "**Define the predicate:** For any candidate rate `k`, a linear `O(n)` pass checks whether `sum(ceil(load / k)) <= hours`.",
      },
      {
        bn: "**ব্রুট ফোর্স:** `k = 1, 2, 3...` একে একে চেষ্টা করো। প্রথম যে `k` বৈধ হয় সেটিই উত্তর, কিন্তু `max(loads) = 10^9` হলে এটি অসম্ভব ধীর।",
        en: "**Linear probe:** Try `k = 1, 2, ...` until `canFinish(k)` turns true. Accurate on tiny loads, yet intractable up to `10^9`.",
      },
      {
        bn: "**উত্তরের ওপর বাইনারি সার্চ:** `low = ceil(sum / hours)` থেকে `high = max(loads)` পরিসরে বাইনারি সার্চ চালাও। `mid` বৈধ হলে আরও ছোট মান খুঁজতে `high = mid`, নয়তো `low = mid + 1`।",
        en: "**Binary search on answer:** Search `[low, high]` for the first `true` value of `canFinish`. Shrink right (`high = mid`) when feasible, else advance left (`low = mid + 1`).",
      },
    ],
    approaches: [
      {
        id: "linear-rate-search",
        label: { bn: "১ থেকে লিনিয়ার রেট সার্চ", en: "Linear Rate Probe from 1" },
        badge: "Brute Force",
        intuition: {
          bn: "`k = 1` থেকে শুরু করে প্রতিটি পূর্ণসংখ্যা পরীক্ষা করো যতক্ষণ না সব লোড `hours`-এর মধ্যে শেষ হয়।",
          en: "Test integer rates starting at `k = 1` and return the very first rate that meets the deadline.",
        },
        steps: [
          { bn: "`maxLoad = max(loads)` বের করো।", en: "Find `maxLoad = max(loads)`." },
          { bn: "`k = 1` থেকে `maxLoad` পর্যন্ত প্রতিটি রেটের জন্য `totalHours` যোগ করো।", en: "For `k` from `1` to `maxLoad`, sum `ceil(load / k)` across all loads." },
          { bn: "`totalHours <= hours` হলে সাথে সাথে `k` রিটার্ন করো।", en: "Return the first `k` where `totalHours <= hours`." },
        ],
        timeComplexity: "O(n * M)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "যেখানে `M = max(loads)`—বড় লোডে প্রায় `n * M` অপারেশন লাগে।",
          en: "Where `M = max(loads)`, making large load values prohibitively slow.",
        },
        spaceExplain: {
          bn: "কোনো অতিরিক্ত অ্যারে লাগে না।",
          en: "Uses constant extra memory.",
        },
        pros: {
          bn: "বাইনারি সার্চের বাউন্ডারি ভুলের ভয় নেই—লজিক যাচাইয়ের জন্য দারুণ বেসলাইন।",
          en: "Trivial reference implementation ideal for verifying small cases.",
        },
        cons: {
          bn: "`M = 10^9` হলে সরাসরি টাইমআউট করবে।",
          en: "Times out immediately when loads grow large.",
        },
        code: {
          js: `function minDrainRate(loads, hours) {
  let maxLoad = 0;
  for (const load of loads) {
    if (load > maxLoad) maxLoad = load;
  }
  for (let k = 1; k <= maxLoad; k++) {
    let needed = 0;
    for (const load of loads) {
      needed += Math.floor((load + k - 1) / k);
      if (needed > hours) break;
    }
    if (needed <= hours) return k;
  }
  return maxLoad;
}`,
          csharp: `public class Solution {
    public int MinDrainRate(int[] loads, long hours) {
        int maxLoad = 0;
        foreach (int load in loads) {
            if (load > maxLoad) maxLoad = load;
        }
        for (int k = 1; k <= maxLoad; k++) {
            long needed = 0;
            foreach (int load in loads) {
                needed += ((long)load + k - 1) / k;
                if (needed > hours) break;
            }
            if (needed <= hours) return k;
        }
        return maxLoad;
    }
}`,
          c: `int minDrainRate(const int* loads, int n, long long hours) {
    int maxLoad = 0;
    for (int i = 0; i < n; i++) {
        if (loads[i] > maxLoad) maxLoad = loads[i];
    }
    for (int k = 1; k <= maxLoad; k++) {
        long long needed = 0;
        for (int i = 0; i < n; i++) {
            needed += ((long long)loads[i] + k - 1) / k;
            if (needed > hours) break;
        }
        if (needed <= hours) return k;
    }
    return maxLoad;
}`,
          rust: `pub fn min_drain_rate(loads: &[i64], hours: i64) -> i64 {
    let max_load = *loads.iter().max().unwrap();
    for k in 1..=max_load {
        let mut needed = 0i64;
        for &load in loads {
            needed += (load + k - 1) / k;
            if needed > hours {
                break;
            }
        }
        if needed <= hours {
            return k;
        }
    }
    max_load
}`,
        },
      },
      {
        id: "lower-bound-linear",
        label: { bn: "লোয়ার-বাউন্ড থেকে লিনিয়ার সার্চ", en: "Lower-Bound Linear Search" },
        badge: "Better",
        intuition: {
          bn: "মোট কাজ `sum(loads)` করতে অন্তত `ceil(sum / hours)` রেট লাগবেই; তাই `1`-এর বদলে সরাসরি এই সীমা থেকে শুরু করো।",
          en: "Skip impossible slow rates by starting from the theoretical minimum `ceil(sum(loads) / hours)`.",
        },
        steps: [
          { bn: "`total = sum(loads)` ও `maxLoad = max(loads)` বের করো।", en: "Compute `total = sum(loads)` and `maxLoad = max(loads)`." },
          { bn: "`start = Math.max(1, Math.ceil(total / hours))` সেট করো।", en: "Set `start = max(1, ceil(total / hours))`." },
          { bn: "`k = start` থেকে `maxLoad` পর্যন্ত প্রথম বৈধ `k` রিটার্ন করো।", en: "Probe `k` from `start` upward until total hours are at most `hours`." },
        ],
        timeComplexity: "O(n * (M - lb))",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "লোয়ার-বাউন্ড নিখুঁত হলে দ্রুত মেলে, কিন্তু লোডগুলো অসম হলে এখনও `O(n * M)` হতে পারে।",
          en: "Fast when queues are balanced, yet skewed loads still leave a huge linear gap.",
        },
        spaceExplain: {
          bn: "মাত্র কয়েকটি স্কেলার ভেরিয়েবল লাগে।",
          en: "Constant extra space.",
        },
        pros: {
          bn: "গাণিতিক লোয়ার-বাউন্ড ধারণাটি কাজে লাগিয়ে অসংখ্য অসম্ভব প্রার্থী বাদ দেয়।",
          en: "Demonstrates a useful mathematical lower bound that prunes invalid slow rates.",
        },
        cons: {
          bn: "বড় অসম লোডে ওয়ার্স্ট-কেস এখনও অনেক ধীর।",
          en: "Still fails worst-case large-input constraints.",
        },
        code: {
          js: `function minDrainRate(loads, hours) {
  let total = 0;
  let maxLoad = 0;
  for (const load of loads) {
    total += load;
    if (load > maxLoad) maxLoad = load;
  }
  const start = Math.max(1, Math.floor((total + hours - 1) / hours));
  for (let k = start; k <= maxLoad; k++) {
    let needed = 0;
    for (const load of loads) {
      needed += Math.floor((load + k - 1) / k);
      if (needed > hours) break;
    }
    if (needed <= hours) return k;
  }
  return maxLoad;
}`,
          csharp: `using System;

public class Solution {
    public int MinDrainRate(int[] loads, long hours) {
        long total = 0;
        int maxLoad = 0;
        foreach (int load in loads) {
            total += load;
            if (load > maxLoad) maxLoad = load;
        }
        int start = (int)Math.Max(1, (total + hours - 1) / hours);
        for (int k = start; k <= maxLoad; k++) {
            long needed = 0;
            foreach (int load in loads) {
                needed += ((long)load + k - 1) / k;
                if (needed > hours) break;
            }
            if (needed <= hours) return k;
        }
        return maxLoad;
    }
}`,
          c: `int minDrainRate(const int* loads, int n, long long hours) {
    long long total = 0;
    int maxLoad = 0;
    for (int i = 0; i < n; i++) {
        total += loads[i];
        if (loads[i] > maxLoad) maxLoad = loads[i];
    }
    long long start = (total + hours - 1) / hours;
    if (start < 1) start = 1;
    for (int k = (int)start; k <= maxLoad; k++) {
        long long needed = 0;
        for (int i = 0; i < n; i++) {
            needed += ((long long)loads[i] + k - 1) / k;
            if (needed > hours) break;
        }
        if (needed <= hours) return k;
    }
    return maxLoad;
}`,
          rust: `pub fn min_drain_rate(loads: &[i64], hours: i64) -> i64 {
    let mut total = 0i128;
    let mut max_load = 0i64;
    for &load in loads {
        total += load as i128;
        if load > max_load {
            max_load = load;
        }
    }
    let start = ((total + hours as i128 - 1) / hours as i128).max(1) as i64;
    for k in start..=max_load {
        let mut needed = 0i64;
        for &load in loads {
            needed += (load + k - 1) / k;
            if needed > hours {
                break;
            }
        }
        if needed <= hours {
            return k;
        }
    }
    max_load
}`,
        },
      },
      {
        id: "binary-search-answer",
        label: { bn: "উত্তরের ওপর বাইনারি সার্চ", en: "Binary Search on Answer" },
        badge: "Optimal",
        intuition: {
          bn: "রেট যত বাড়ে প্রয়োজনীয় সময় তত কমে—এই মনোটোনিক সম্পর্কের ওপর বাইনারি সার্চ চালিয়ে মাত্র `log2(maxLoad)` ধাপে সঠিক সর্বনিম্ন `k` বের করো।",
          en: "Total drain time decreases monotonically as `k` increases, allowing binary search over `[low, high]` to pinpoint the smallest valid `k`.",
        },
        steps: [
          { bn: "`low = max(1, floor((total + hours - 1) / hours))` এবং `high = max(loads)` নির্ধারণ করো।", en: "Set `low = max(1, ceil(total / hours))` and `high = max(loads)`." },
          { bn: "`while (low < high)` লুপে `mid = low + floor((high - low) / 2)` নাও।", en: "While `low < high`, test `mid = low + floor((high - low) / 2)`." },
          { bn: "`mid` রেটে `needed <= hours` হলে `high = mid`, নাহলে `low = mid + 1` করো।", en: "If `needed <= hours`, tighten `high = mid`; else raise `low = mid + 1`." },
          { bn: "লুপ শেষে `low` রিটার্ন করো।", en: "Return `low` when the bounds converge." },
        ],
        timeComplexity: "O(n log M)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "`M = max(loads) = 10^9` হলেও বাইনারি সার্চে মাত্র `~30` টি ইটারেশন লাগে!",
          en: "Even when `M = 10^9`, binary search evaluates at most `~30` candidate rates.",
        },
        spaceExplain: {
          bn: "কোনো সহায়ক ডেটা স্ট্রাকচার লাগে না।",
          en: "Constant extra memory.",
        },
        pros: {
          bn: "বৃহৎ রেঞ্জ (`10^9`) ও বড় অ্যারে—উভয়েই অত্যন্ত দ্রুত ও নির্ভুল।",
          en: "Scales effortlessly to `10^9` capacities with zero floating-point risk.",
        },
        cons: {
          bn: "C/C#/Rust-এ `total + hours - 1` হিসাব করার সময় ৬৪-বিট/১২৮-বিট ইন্টিজার সতর্কতা দরকার।",
          en: "Requires careful integer widening when summing large loads to avoid overflow.",
        },
        code: {
          js: `function minDrainRate(loads, hours) {
  let total = 0;
  let maxLoad = 0;
  for (const load of loads) {
    total += load;
    if (load > maxLoad) maxLoad = load;
  }
  let low = Math.max(1, Math.floor((total + hours - 1) / hours));
  let high = maxLoad;
  while (low < high) {
    const mid = low + Math.floor((high - low) / 2);
    let needed = 0;
    for (const load of loads) {
      needed += Math.floor((load + mid - 1) / mid);
      if (needed > hours) break;
    }
    if (needed <= hours) {
      high = mid;
    } else {
      low = mid + 1;
    }
  }
  return low;
}`,
          csharp: `using System;

public class Solution {
    public int MinDrainRate(int[] loads, long hours) {
        long total = 0;
        int maxLoad = 0;
        foreach (int load in loads) {
            total += load;
            if (load > maxLoad) maxLoad = load;
        }
        int low = (int)Math.Max(1, (total + hours - 1) / hours);
        int high = maxLoad;
        while (low < high) {
            int mid = low + (high - low) / 2;
            long needed = 0;
            foreach (int load in loads) {
                needed += ((long)load + mid - 1) / mid;
                if (needed > hours) break;
            }
            if (needed <= hours) {
                high = mid;
            } else {
                low = mid + 1;
            }
        }
        return low;
    }
}`,
          c: `int minDrainRate(const int* loads, int n, long long hours) {
    long long total = 0;
    int maxLoad = 0;
    for (int i = 0; i < n; i++) {
        total += loads[i];
        if (loads[i] > maxLoad) maxLoad = loads[i];
    }
    int low = (int)((total + hours - 1) / hours);
    if (low < 1) low = 1;
    int high = maxLoad;
    while (low < high) {
        int mid = low + (high - low) / 2;
        long long needed = 0;
        for (int i = 0; i < n; i++) {
            needed += ((long long)loads[i] + mid - 1) / mid;
            if (needed > hours) break;
        }
        if (needed <= hours) {
            high = mid;
        } else {
            low = mid + 1;
        }
    }
    return low;
}`,
          rust: `pub fn min_drain_rate(loads: &[i64], hours: i64) -> i64 {
    let mut total = 0i128;
    let mut max_load = 0i64;
    for &load in loads {
        total += load as i128;
        if load > max_load {
            max_load = load;
        }
    }
    let mut low = ((total + hours as i128 - 1) / hours as i128).max(1) as i64;
    let mut high = max_load;
    while low < high {
        let mid = low + (high - low) / 2;
        let mut needed = 0i64;
        for &load in loads {
            needed += (load + mid - 1) / mid;
            if needed > hours {
                break;
            }
        }
        if needed <= hours {
            high = mid;
        } else {
            low = mid + 1;
        }
    }
    low
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "**Binary Search on Answer** হলো এই জাতীয় সব \"minimize the maximum / rate\" সমস্যার সেরা অস্ত্র। Tight lower bound (`ceil(sum/hours)`) দিলে আরও কয়েকটি ধাপ বাঁচে।",
        en: "**Binary Search on Answer** is the definitive pattern for monotonic feasibility problems, cutting `10^9` rate ranges down to ~30 checks.",
      },
      rows: [
        {
          label: "Linear Rate Probe from 1",
          time: "O(n * M)",
          space: "O(1)",
          bestWhen: { bn: "খুব ছোট লোড (M < 50)", en: "Tiny loads (M < 50)" },
          verdict: { bn: "বেসলাইন মাত্র", en: "Baseline only" },
        },
        {
          label: "Lower-Bound Linear Search",
          time: "O(n * (M - lb))",
          space: "O(1)",
          bestWhen: { bn: "প্রায় সমান আকারের লোড", en: "Nearly uniform loads" },
          verdict: { bn: "মাঝারি উন্নতি", en: "Partial speedup" },
        },
        {
          label: "Binary Search on Answer",
          time: "O(n log M)",
          space: "O(1)",
          bestWhen: { bn: "সব বড় ডেটাসেট ও ইন্টারভিউ", en: "All large ranges & interviews" },
          verdict: { bn: "প্রস্তাবিত সেরা", en: "Recommended optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "**`low = 0` দিয়ে শুরু করা:** `mid = 0` হলে শূন্য দিয়ে ভাগ (`NaN` / `Infinity` / ক্র্যাশ) ঘটে যাবে—সর্বদা `low >= 1` নিশ্চিত করো।",
        en: "**Starting `low = 0`:** Testing `mid = 0` triggers division by zero; always clamp `low >= 1`.",
      },
      {
        bn: "**সিলিং ডিভিশন ভুল:** `Math.floor(load / mid)` লিখলে ভগ্নাংশ ঘণ্টা বাদ পড়ে যায়; সর্বদা `Math.floor((load + mid - 1) / mid)` ব্যবহার করো।",
        en: "**Truncated division:** Using `floor(load / mid)` ignores partial final hours; compute integer ceiling via `(load + mid - 1) / mid`.",
      },
      {
        bn: "**ইন্টিজার ওভারফ্লো:** C/C#/Rust-এ `loads[i] + mid - 1` এবং `needed` যোগফল ৩২-বিট সীমা ছাড়িয়ে যেতে পারে—`long`/`i64` ব্যবহার করো।",
        en: "**32-bit overflow:** Both `load + mid - 1` and accumulated hours can overflow `int`; widen arithmetic to 64-bit.",
      },
    ],
    entryFn: "minDrainRate",
    starterCode: {
      js: `function minDrainRate(loads, hours) {
  // Return minimum integer k >= 1 so sum(ceil(load / k)) <= hours
  
}`,
      csharp: `public class Solution {
    public int MinDrainRate(int[] loads, long hours) {
        return 1;
    }
}`,
      c: `int minDrainRate(const int* loads, int n, long long hours) {
    return 1;
}`,
      rust: `pub fn min_drain_rate(loads: &[i64], hours: i64) -> i64 {
    1
}`,
    },
    testCases: [
      {
        id: "md-1",
        inputDisplay: "loads = [3, 6, 7, 11], hours = 8",
        argsJson: "[[3, 6, 7, 11], 8]",
        expectedJson: "4",
        explanation: {
          bn: "`k = 4` রেটে ঠিক `8` ঘণ্টা লাগে; `3`-এ `10` ঘণ্টা।",
          en: "`k = 4` takes exactly `8` hours; `k = 3` takes `10`.",
        },
      },
      {
        id: "md-2",
        inputDisplay: "loads = [30, 11, 23, 4, 20], hours = 5",
        argsJson: "[[30, 11, 23, 4, 20], 5]",
        expectedJson: "30",
        explanation: {
          bn: "সময়সীমা কিউ সংখ্যার সমান হলে উত্তর `max(loads)`।",
          en: "When `hours === loads.length`, the answer must equal `max(loads)`.",
        },
      },
      {
        id: "md-3",
        inputDisplay: "loads = [30, 11, 23, 4, 20], hours = 6",
        argsJson: "[[30, 11, 23, 4, 20], 6]",
        expectedJson: "23",
        explanation: {
          bn: "এক ঘণ্টা বাড়তি পেলে শুধু `30` দুটি ঘণ্টা নেয়, বাকিগুলো ১ ঘণ্টা।",
          en: "One extra hour allows splitting `30` into 2 hours while others finish in 1.",
        },
      },
      {
        id: "md-4",
        inputDisplay: "loads = [100], hours = 10",
        argsJson: "[[100], 10]",
        expectedJson: "10",
        explanation: {
          bn: "একক লোড সমান ভাগে শেষ হয়।",
          en: "Single queue divides evenly at `k = 10`.",
        },
      },
      {
        id: "md-5",
        inputDisplay: "loads = [5, 5, 5], hours = 100",
        argsJson: "[[5, 5, 5], 100]",
        expectedJson: "1",
        explanation: {
          bn: "প্রচুর সময় থাকায় সর্বনিম্ন বৈধ রেট `1`।",
          en: "Generous deadline allows the minimum positive rate `k = 1`.",
        },
      },
    ],
    relatedLessonSlug: "problem-solving-big-o",
  },

  // =========================================================================
  // #29 merge-sorted-chains (Linked List)
  // =========================================================================
  {
    slug: "merge-sorted-chains",
    number: 29,
    patternId: "linked-list",
    difficulty: "Easy",
    rating: 950,
    title: {
      bn: "সর্টেড চেইন মার্জ",
      en: "Merge Sorted Chains",
    },
    summary: {
      bn: "দুটি সর্টেড সিঙ্গলি লিংকড লিস্টের পয়েন্টারগুলো ডামি হেড ব্যবহার করে ইন-প্লেস `O(1)` অতিরিক্ত মেমরিতে একত্রিত করো।",
      en: "Splice two ascending singly linked lists together in-place using a dummy head and `O(1)` extra space.",
    },
    statement: [
      {
        bn: "ছোট থেকে বড় ক্রমে সাজানো দুটি পূর্ণসংখ্যার অ্যারে `a` এবং `b` দেওয়া আছে। তোমার সমাধানে এগুলো দিয়ে দুটি প্রকৃত `ListNode` (`{ val, next }`) লিংকড লিস্ট চেইন তৈরি করতে হবে।",
        en: "You are given two ascending integer arrays `a` and `b`. Inside your solution, build two real `ListNode` (`{ val, next }`) singly linked list chains from them.",
      },
      {
        bn: "এরপর কোনো নতুন মানের নোড তৈরি না করেই বিদ্যমান নোডের `next` পয়েন্টারগুলো ঘুরিয়ে দুটি চেইনকে একটি সর্টেড চেইনে মার্জ করো এবং শেষে সেটিকে অ্যারে হিসেবে রিটার্ন করো।",
        en: "Merge the two chains into one ascending chain by rewiring `next` pointers (without allocating new data nodes), then serialize the merged chain back into an array.",
      },
      {
        bn: "C#, C ও Rust সমাধানগুলোতে সরাসরি `ListNode*` / `Option<Box<ListNode>>` পয়েন্টার মার্জ দেখানো হয়েছে।",
        en: "The C#, C, and Rust implementations operate directly on native `ListNode` pointers and owned nodes.",
      },
    ],
    examples: [
      {
        input: "a = [1, 3, 5], b = [2, 4, 6]",
        output: "[1, 2, 3, 4, 5, 6]",
        explanation: {
          bn: "প্রতিটি ধাপে দুই হেডের মধ্যে ছোট নোডটি `tail.next`-এ যুক্ত করে এগিয়ে যাওয়া হয়।",
          en: "At each step, attach the smaller head node to `tail.next` and advance that list.",
        },
      },
      {
        input: "a = [], b = [0, 7]",
        output: "[0, 7]",
        explanation: {
          bn: "একটি চেইন খালি হলে অপর পুরো চেইনটি সরাসরি লেগে যায়।",
          en: "When one list is empty, attach the remaining non-empty chain directly.",
        },
      },
    ],
    constraints: [
      "0 <= a.length, b.length <= 10^3",
      "-10^9 <= a[i], b[i] <= 10^9",
      "Both a and b are sorted in non-decreasing order.",
    ],
    hints: [
      {
        bn: "প্রথম নোড (head) নির্ধারণ করতে আলাদা `if/else` লেখার ঝামেলা এড়াতে একটি অস্থায়ী `dummy` নোড ব্যবহার করো।",
        en: "Use a temporary `dummy` sentinel node to eliminate special-case code for selecting the merged head.",
      },
      {
        bn: "লুপ শেষে একটি লিস্টে নোড বাকি থাকতে পারে—বাকি অংশটি এক লাইনে `tail.next = l1 || l2` দিয়ে জুড়ে দাও।",
        en: "Once either list hits `null`, splice the remaining tail of the other list in `O(1)` time.",
      },
      {
        bn: "মার্জ করা চেইনের প্রকৃত মাথাটি সর্বদা `dummy.next`-এ পাওয়া যায়।",
        en: "The true head of the merged list is always `dummy.next`.",
      },
    ],
    breakdown: [
      {
        bn: "**সহজ পদ্ধতি (Sort):** সব মান একটি অ্যারেতে তুলে সর্ট করলে কাজ হয়, কিন্তু `O((m+n) log(m+n))` সময় লাগে এবং আগে থেকেই সর্টেড বৈশিষ্ট্য নষ্ট হয়।",
        en: "**Sort baseline:** Gathering all values and sorting takes `O((m+n) log(m+n))` and ignores that both chains are already sorted.",
      },
      {
        bn: "**রিকার্সিভ মার্জ:** ছোট হেড বেছে বাকি দুটির মার্জ ফলাফল `head.next`-এ বসাও। কোড সংক্ষিপ্ত হলেও কল স্ট্যাক `O(m+n)` নেয়।",
        en: "**Recursive splice:** Pick the smaller head and recurse on the remainder. Clean and `O(m+n)` time, yet burns `O(m+n)` call-stack space.",
      },
      {
        bn: "**ইটারেটিভ ডামি হেড (অপ্টিমাল):** `dummy` ও `tail` পয়েন্টার রেখে লুপ চালিয়ে ছোট নোডটি `tail.next`-এ জুড়ে দাও—ফলে `O(m+n)` সময় ও মাত্র `O(1)` অতিরিক্ত মেমরি লাগে।",
        en: "**Iterative dummy-head merge:** Track a `tail` pointer off a stack-local `dummy` node, rewiring the smaller head each step in `O(m+n)` time and `O(1)` extra space.",
      },
    ],
    approaches: [
      {
        id: "collect-and-sort",
        label: { bn: "সংগ্রহ করে সর্ট", en: "Collect & Sort" },
        badge: "Brute Force",
        intuition: {
          bn: "দুটি চেইন ট্রাভার্স করে সব মান তুলে একসাথে সর্ট করে নতুন চেইন বানাও।",
          en: "Extract values from both chains, sort the combined list, and rebuild a fresh chain.",
        },
        steps: [
          { bn: "দুটি চেইন ঘুরে সব মান `vals` অ্যারেতে জমা করো।", en: "Traverse both lists and push all node values into `vals`." },
          { bn: "`vals` ছোট থেকে বড় সাজিয়ে একটি নতুন `ListNode` চেইন তৈরি ও রিটার্ন করো।", en: "Sort `vals` ascending, rebuild a chain, and serialize the result." },
        ],
        timeComplexity: "O((m+n) log(m+n))",
        spaceComplexity: "O(m+n)",
        timeExplain: {
          bn: "সর্টিং ধাপটি পুরো রানটাইম নির্ধারণ করে।",
          en: "Sorting dominates runtime even though inputs are already ordered.",
        },
        spaceExplain: {
          bn: "অতিরিক্ত অ্যারে ও নতুন নোড তৈরি করতে `O(m+n)` মেমরি লাগে।",
          en: "Allocates an auxiliary array and brand-new nodes for every element.",
        },
        pros: {
          bn: "ইনপুট আনসর্টেড হলেও সঠিক উত্তর দেয়।",
          en: "Works even if input lists arrive unsorted.",
        },
        cons: {
          bn: "অপ্রয়োজনীয় সর্টিং এবং অতিরিক্ত হিপ অ্যালোকেশন করে।",
          en: "Wastes CPU sorting pre-sorted data and duplicates node memory.",
        },
        code: {
          js: `function ListNode(val, next = null) {
  this.val = val;
  this.next = next;
}

function buildChain(arr) {
  const dummy = new ListNode(0);
  let tail = dummy;
  for (const v of arr) {
    tail.next = new ListNode(v);
    tail = tail.next;
  }
  return dummy.next;
}

function mergeSortedChains(a, b) {
  let l1 = buildChain(a);
  let l2 = buildChain(b);
  const vals = [];
  while (l1) {
    vals.push(l1.val);
    l1 = l1.next;
  }
  while (l2) {
    vals.push(l2.val);
    l2 = l2.next;
  }
  vals.sort((x, y) => x - y);
  let merged = buildChain(vals);
  const out = [];
  while (merged) {
    out.push(merged.val);
    merged = merged.next;
  }
  return out;
}`,
          csharp: `using System.Collections.Generic;

public class ListNode {
    public int Val;
    public ListNode? Next;
    public ListNode(int val = 0, ListNode? next = null) { Val = val; Next = next; }
}

public class Solution {
    public ListNode? MergeTwoLists(ListNode? l1, ListNode? l2) {
        var vals = new List<int>();
        for (var cur = l1; cur != null; cur = cur.Next) vals.Add(cur.Val);
        for (var cur = l2; cur != null; cur = cur.Next) vals.Add(cur.Val);
        vals.Sort();
        var dummy = new ListNode();
        var tail = dummy;
        foreach (int v in vals) {
            tail.Next = new ListNode(v);
            tail = tail.Next;
        }
        return dummy.Next;
    }
}`,
          c: `#include <stdint.h>
#include <stdlib.h>

typedef struct ListNode {
    int val;
    struct ListNode* next;
} ListNode;

static int cmpInt(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

ListNode* mergeTwoLists(ListNode* l1, ListNode* l2) {
    int cap = 16, len = 0;
    int* vals = (int*)malloc(cap * sizeof(int));
    for (ListNode* cur = l1; cur; cur = cur->next) {
        if (len == cap) { cap *= 2; vals = (int*)realloc(vals, cap * sizeof(int)); }
        vals[len++] = cur->val;
    }
    for (ListNode* cur = l2; cur; cur = cur->next) {
        if (len == cap) { cap *= 2; vals = (int*)realloc(vals, cap * sizeof(int)); }
        vals[len++] = cur->val;
    }
    qsort(vals, len, sizeof(int), cmpInt);
    ListNode dummy = {0, NULL};
    ListNode* tail = &dummy;
    for (int i = 0; i < len; i++) {
        ListNode* node = (ListNode*)malloc(sizeof(ListNode));
        node->val = vals[i];
        node->next = NULL;
        tail->next = node;
        tail = node;
    }
    free(vals);
    return dummy.next;
}`,
          rust: `#[derive(PartialEq, Eq, Clone, Debug)]
pub struct ListNode {
    pub val: i32,
    pub next: Option<Box<ListNode>>,
}

pub fn merge_two_lists(
    mut l1: Option<Box<ListNode>>,
    mut l2: Option<Box<ListNode>>,
) -> Option<Box<ListNode>> {
    let mut vals = Vec::new();
    while let Some(node) = l1 {
        vals.push(node.val);
        l1 = node.next;
    }
    while let Some(node) = l2 {
        vals.push(node.val);
        l2 = node.next;
    }
    vals.sort_unstable();
    let mut head = None;
    for v in vals.into_iter().rev() {
        head = Some(Box::new(ListNode { val: v, next: head }));
    }
    head
}`,
        },
      },
      {
        id: "recursive-pointer-merge",
        label: { bn: "রিকার্সিভ পয়েন্টার মার্জ", en: "Recursive Pointer Merge" },
        badge: "Better",
        intuition: {
          bn: "দুই হেডের মধ্যে ছোটটিকে রেখে তার `next` হিসেবে বাকি দুটি চেইনের মার্জ ফলাফল জুড়ে দাও।",
          en: "Keep the smaller head node and recursively merge its tail with the other list.",
        },
        steps: [
          { bn: "বেস কেস: `l1` খালি হলে `l2`, আর `l2` খালি হলে `l1` রিটার্ন করো।", en: "Base case: if either list is null, return the other list." },
          { bn: "`l1.val <= l2.val` হলে `l1.next = merge(l1.next, l2)` করে `l1` রিটার্ন করো।", en: "If `l1.val <= l2.val`, set `l1.next = merge(l1.next, l2)` and return `l1`." },
          { bn: "নয়তো `l2.next = merge(l1, l2.next)` করে `l2` রিটার্ন করো।", en: "Otherwise set `l2.next = merge(l1, l2.next)` and return `l2`." },
        ],
        timeComplexity: "O(m + n)",
        spaceComplexity: "O(m + n)",
        timeExplain: {
          bn: "প্রতিটি নোড ঠিক একবার করে ভিজিট ও পুনঃসংযুক্ত হয়।",
          en: "Each node from both lists is processed exactly once.",
        },
        spaceExplain: {
          bn: "রিকার্সন কল স্ট্যাক সর্বোচ্চ `m + n` গভীর হতে পারে।",
          en: "Recursion stack grows linearly with the combined list length.",
        },
        pros: {
          bn: "কোড অত্যন্ত সংক্ষিপ্ত এবং গাণিতিকভাবে সুন্দর।",
          en: "Very concise and expressive pointer recursion.",
        },
        cons: {
          bn: "অনেক লম্বা লিংকড লিস্টে স্ট্যাক ওভারফ্লো হতে পারে।",
          en: "Risks stack overflow on very long chains.",
        },
        code: {
          js: `function ListNode(val, next = null) {
  this.val = val;
  this.next = next;
}

function buildChain(arr) {
  const dummy = new ListNode(0);
  let tail = dummy;
  for (const v of arr) {
    tail.next = new ListNode(v);
    tail = tail.next;
  }
  return dummy.next;
}

function mergeNodes(l1, l2) {
  if (!l1) return l2;
  if (!l2) return l1;
  if (l1.val <= l2.val) {
    l1.next = mergeNodes(l1.next, l2);
    return l1;
  }
  l2.next = mergeNodes(l1, l2.next);
  return l2;
}

function mergeSortedChains(a, b) {
  let cur = mergeNodes(buildChain(a), buildChain(b));
  const out = [];
  while (cur) {
    out.push(cur.val);
    cur = cur.next;
  }
  return out;
}`,
          csharp: `public class ListNode {
    public int Val;
    public ListNode? Next;
    public ListNode(int val = 0, ListNode? next = null) { Val = val; Next = next; }
}

public class Solution {
    public ListNode? MergeTwoLists(ListNode? l1, ListNode? l2) {
        if (l1 == null) return l2;
        if (l2 == null) return l1;
        if (l1.Val <= l2.Val) {
            l1.Next = MergeTwoLists(l1.Next, l2);
            return l1;
        }
        l2.Next = MergeTwoLists(l1, l2.Next);
        return l2;
    }
}`,
          c: `#include <stdint.h>
#include <stdlib.h>

typedef struct ListNode {
    int val;
    struct ListNode* next;
} ListNode;

ListNode* mergeTwoLists(ListNode* l1, ListNode* l2) {
    if (!l1) return l2;
    if (!l2) return l1;
    if (l1->val <= l2->val) {
        l1->next = mergeTwoLists(l1->next, l2);
        return l1;
    }
    l2->next = mergeTwoLists(l1, l2->next);
    return l2;
}`,
          rust: `#[derive(PartialEq, Eq, Clone, Debug)]
pub struct ListNode {
    pub val: i32,
    pub next: Option<Box<ListNode>>,
}

pub fn merge_two_lists(
    l1: Option<Box<ListNode>>,
    l2: Option<Box<ListNode>>,
) -> Option<Box<ListNode>> {
    match (l1, l2) {
        (None, right) => right,
        (left, None) => left,
        (Some(mut a), Some(mut b)) => {
            if a.val <= b.val {
                a.next = merge_two_lists(a.next, Some(b));
                Some(a)
            } else {
                b.next = merge_two_lists(Some(a), b.next);
                Some(b)
            }
        }
    }
}`,
        },
      },
      {
        id: "iterative-dummy-merge",
        label: { bn: "ইটারেটিভ ডামি হেড মার্জ", en: "Iterative Dummy-Head Merge" },
        badge: "Optimal",
        intuition: {
          bn: "একটি ডামি হেড ও `tail` পয়েন্টার রেখে প্রতিটি ধাপে ছোট নোডটি ইন-প্লেস জুড়ে দাও; শেষে বাকি পুরো লেজটি এক ধাপে সংযুক্ত করো।",
          en: "Maintain a dummy sentinel and `tail` pointer, splicing the smaller node each iteration and attaching any remaining tail in one step.",
        },
        steps: [
          { bn: "`dummy = new ListNode(0)` এবং `tail = dummy` তৈরি করো।", en: "Create `dummy = new ListNode(0)` and `tail = dummy`." },
          { bn: "`while (l1 && l2)` লুপে ছোট মানের নোডটি `tail.next`-এ জুড়ে সেই লিস্ট ও `tail` এগিয়ে নাও।", en: "While both lists are non-null, link the smaller node to `tail.next`, advance that list, and advance `tail`." },
          { bn: "লুপ শেষে `tail.next = l1 || l2` করে `dummy.next` রিটার্ন করো।", en: "Attach the non-null remainder with `tail.next = l1 || l2` and return `dummy.next`." },
        ],
        timeComplexity: "O(m + n)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "এক পাসে সর্বোচ্চ `m + n` পয়েন্টার রিউয়্যার হয়।",
          en: "Linear single pass with at most `m + n` pointer reassignments.",
        },
        spaceExplain: {
          bn: "মার্জ করতে মাত্র একটি `dummy` ও একটি `tail` রেফারেন্স লাগে—কোনো কল স্ট্যাক নেই।",
          en: "Uses only constant extra stack variables while reusing existing nodes.",
        },
        pros: {
          bn: "শূন্য স্ট্যাক ওভারফ্লো ঝুঁকি, শূন্য নতুন ডেটা নোড অ্যালোকেশন এবং প্রোডাকশন-মানের পরিচ্ছন্ন কোড।",
          en: "Zero stack-overflow risk, zero extra node allocations, and optimal constant space.",
        },
        cons: {
          bn: "মূল লিস্টগুলোর `next` পয়েন্টার পরিবর্তিত হয় (ইন-প্লেস মিউটেশন)।",
          en: "Mutates the input lists' `next` pointers in place.",
        },
        code: {
          js: `function ListNode(val, next = null) {
  this.val = val;
  this.next = next;
}

function buildChain(arr) {
  const dummy = new ListNode(0);
  let tail = dummy;
  for (const v of arr) {
    tail.next = new ListNode(v);
    tail = tail.next;
  }
  return dummy.next;
}

function mergeSortedChains(a, b) {
  let l1 = buildChain(a);
  let l2 = buildChain(b);
  const dummy = new ListNode(0);
  let tail = dummy;

  while (l1 !== null && l2 !== null) {
    if (l1.val <= l2.val) {
      tail.next = l1;
      l1 = l1.next;
    } else {
      tail.next = l2;
      l2 = l2.next;
    }
    tail = tail.next;
  }
  tail.next = l1 !== null ? l1 : l2;

  const out = [];
  let cur = dummy.next;
  while (cur !== null) {
    out.push(cur.val);
    cur = cur.next;
  }
  return out;
}`,
          csharp: `public class ListNode {
    public int Val;
    public ListNode? Next;
    public ListNode(int val = 0, ListNode? next = null) { Val = val; Next = next; }
}

public class Solution {
    public ListNode? MergeTwoLists(ListNode? l1, ListNode? l2) {
        var dummy = new ListNode();
        var tail = dummy;
        while (l1 != null && l2 != null) {
            if (l1.Val <= l2.Val) {
                tail.Next = l1;
                l1 = l1.Next;
            } else {
                tail.Next = l2;
                l2 = l2.Next;
            }
            tail = tail.Next;
        }
        tail.Next = l1 ?? l2;
        return dummy.Next;
    }
}`,
          c: `#include <stdint.h>
#include <stdlib.h>

typedef struct ListNode {
    int val;
    struct ListNode* next;
} ListNode;

ListNode* mergeTwoLists(ListNode* l1, ListNode* l2) {
    ListNode dummy = {0, NULL};
    ListNode* tail = &dummy;
    while (l1 && l2) {
        if (l1->val <= l2->val) {
            tail->next = l1;
            l1 = l1->next;
        } else {
            tail->next = l2;
            l2 = l2->next;
        }
        tail = tail->next;
    }
    tail->next = l1 ? l1 : l2;
    return dummy.next;
}`,
          rust: `#[derive(PartialEq, Eq, Clone, Debug)]
pub struct ListNode {
    pub val: i32,
    pub next: Option<Box<ListNode>>,
}

pub fn merge_two_lists(
    mut l1: Option<Box<ListNode>>,
    mut l2: Option<Box<ListNode>>,
) -> Option<Box<ListNode>> {
    let mut dummy = Box::new(ListNode { val: 0, next: None });
    let mut tail = &mut dummy;
    while l1.is_some() && l2.is_some() {
        let take_l1 = l1.as_ref().unwrap().val <= l2.as_ref().unwrap().val;
        let next_node = if take_l1 {
            let mut node = l1.take().unwrap();
            l1 = node.next.take();
            node
        } else {
            let mut node = l2.take().unwrap();
            l2 = node.next.take();
            node
        };
        tail.next = Some(next_node);
        tail = tail.next.as_mut().unwrap();
    }
    tail.next = l1.or(l2);
    dummy.next
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "সর্বদা **Iterative Dummy-Head Merge** বেছে নাও—এটি স্ট্যাক ওভারফ্লো-মুক্ত, শূন্য বাড়তি নোড অ্যালোকেট করে এবং `O(m + n)` সময় ও `O(1)` অতিরিক্ত মেমরিতে কাজ করে।",
        en: "Default to **Iterative Dummy-Head Merge** for guaranteed `O(m + n)` time, `O(1)` auxiliary space, and immunity to stack overflows.",
      },
      rows: [
        {
          label: "Collect & Sort",
          time: "O((m+n) log(m+n))",
          space: "O(m + n)",
          bestWhen: { bn: "ইনপুট লিস্ট আনসর্টেড হলে", en: "When inputs are unsorted" },
          verdict: { bn: "বেসলাইন", en: "Baseline" },
        },
        {
          label: "Recursive Pointer Merge",
          time: "O(m + n)",
          space: "O(m + n)",
          bestWhen: { bn: "ছোট লিস্টে সংক্ষিপ্ত কোডের জন্য", en: "Short lists & concise style" },
          verdict: { bn: "ভালো বিকল্প", en: "Good alternative" },
        },
        {
          label: "Iterative Dummy-Head Merge",
          time: "O(m + n)",
          space: "O(1)",
          bestWhen: { bn: "সব প্রোডাকশন ও বড় চেইন", en: "Production & large chains" },
          verdict: { bn: "প্রস্তাবিত সেরা", en: "Recommended optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "**`tail` আপডেট করতে ভুলে যাওয়া:** প্রতিটি ইটারেশনে `tail = tail.next` না করলে নতুন নোডগুলো বারবার একই আগের নোডকে ওভাররাইট করবে।",
        en: "**Forgetting to advance `tail`:** Omitting `tail = tail.next` overwrites the same link on every iteration and drops nodes.",
      },
      {
        bn: "**বাকি লেজটি জুড়ে না দেওয়া:** লুপ শেষ হলে একটি চেইন খালি হয়, কিন্তু অন্যটিতে একাধিক নোড বাকি থাকতে পারে—অবশ্যই `tail.next = l1 || l2` দিতে হবে।",
        en: "**Dropping the remaining tail:** Exiting the `while` loop leaves one chain potentially non-empty; always attach `l1 ?? l2`.",
      },
      {
        bn: "**Rust-এ `next` ওনারশিপ মুভ করা:** Rust-এ `node.next.take()` দিয়ে আগে লেজ আলাদা না করলে পুরনো লিংক মুভ বা কপি করতে এরর দেয়।",
        en: "**Rust ownership move:** Call `.take()` on `l1`/`l2` and detach `node.next.take()` to rewire owned `Box<ListNode>` without cloning.",
      },
    ],
    entryFn: "mergeSortedChains",
    starterCode: {
      js: `function ListNode(val, next = null) {
  this.val = val;
  this.next = next;
}

function mergeSortedChains(a, b) {
  // Build real ListNode chains for a and b, merge in-place with dummy head, return array
  
}`,
      csharp: `public class ListNode {
    public int Val;
    public ListNode? Next;
    public ListNode(int val = 0, ListNode? next = null) { Val = val; Next = next; }
}

public class Solution {
    public ListNode? MergeTwoLists(ListNode? l1, ListNode? l2) {
        return null;
    }
}`,
      c: `#include <stdlib.h>

typedef struct ListNode {
    int val;
    struct ListNode* next;
} ListNode;

ListNode* mergeTwoLists(ListNode* l1, ListNode* l2) {
    return NULL;
}`,
      rust: `#[derive(PartialEq, Eq, Clone, Debug)]
pub struct ListNode {
    pub val: i32,
    pub next: Option<Box<ListNode>>,
}

pub fn merge_two_lists(
    l1: Option<Box<ListNode>>,
    l2: Option<Box<ListNode>>,
) -> Option<Box<ListNode>> {
    None
}`,
    },
    testCases: [
      {
        id: "mc-1",
        inputDisplay: "a = [1, 3, 5], b = [2, 4, 6]",
        argsJson: "[[1, 3, 5], [2, 4, 6]]",
        expectedJson: "[1, 2, 3, 4, 5, 6]",
        explanation: {
          bn: "একান্তরভাবে সাজানো দুটি চেইন মার্জ।",
          en: "Cleanly interleaved ascending lists.",
        },
      },
      {
        id: "mc-2",
        inputDisplay: "a = [], b = [0, 7]",
        argsJson: "[[], [0, 7]]",
        expectedJson: "[0, 7]",
        explanation: {
          bn: "প্রথম চেইন খালি।",
          en: "First chain is empty; second chain becomes the entire result.",
        },
      },
      {
        id: "mc-3",
        inputDisplay: "a = [], b = []",
        argsJson: "[[], []]",
        expectedJson: "[]",
        explanation: {
          bn: "দুটি খালি চেইনের মার্জ খালিই হয়।",
          en: "Merging two empty chains yields an empty array.",
        },
      },
      {
        id: "mc-4",
        inputDisplay: "a = [-5, 0, 2, 2], b = [-3, 2, 9]",
        argsJson: "[[-5, 0, 2, 2], [-3, 2, 9]]",
        expectedJson: "[-5, -3, 0, 2, 2, 2, 9]",
        explanation: {
          bn: "ঋণাত্মক ও ডুপ্লিকেট মানসহ মার্জ।",
          en: "Preserves all duplicates and negative ordering.",
        },
      },
      {
        id: "mc-5",
        inputDisplay: "a = [1, 2, 3], b = [10, 20]",
        argsJson: "[[1, 2, 3], [10, 20]]",
        expectedJson: "[1, 2, 3, 10, 20]",
        explanation: {
          bn: "অ-ওভারল্যাপিং চেইন, যেখানে পুরো দ্বিতীয় লেজ শেষে যুক্ত হয়।",
          en: "Non-overlapping lists exercising direct tail attachment.",
        },
      },
    ],
    relatedLessonSlug: "pointers-and-references",
  },

  // =========================================================================
  // #30 cycle-entry-check (Linked List - Floyd's Tortoise & Hare)
  // =========================================================================
  {
    slug: "cycle-entry-check",
    number: 30,
    patternId: "linked-list",
    difficulty: "Easy",
    rating: 1050,
    title: {
      bn: "সাইকেল এন্ট্রি চেক",
      en: "Cycle Entry Check",
    },
    summary: {
      bn: "ফ্লয়েডের টরটয়েজ ও হেয়ার অ্যালগরিদমে `O(1)` অতিরিক্ত মেমরিতে লিংকড লিস্টের সাইকেল শনাক্ত করে তার শুরুর `0`-ভিত্তিক সূচক রিটার্ন করো।",
      en: "Detect a cycle in a linked list and return the 0-based index where the cycle begins in `O(1)` space using Floyd's algorithm.",
    },
    statement: [
      {
        bn: "তোমাকে একটি অ্যারে `values` এবং একটি সূচক `pos` দেওয়া হয়েছে। এগুলো দিয়ে একটি প্রকৃত `ListNode` (`{ val, next }`) চেইন তৈরি করো: `pos >= 0` হলে শেষ নোডের `next` পয়েন্টারটি `pos`-তম নোডের সাথে যুক্ত হবে, আর `pos === -1` হলে চেইনটি সাইকেল-মুক্ত (`null`-এ শেষ)।",
        en: "You are given an integer array `values` and an index `pos`. Build a real `ListNode` (`{ val, next }`) chain: if `pos >= 0`, link the tail's `next` pointer to the node at 0-based index `pos`; if `pos === -1`, the chain terminates at `null`.",
      },
      {
        bn: "এখন তৈরি হওয়া চেইনটির শুধু `head` পয়েন্টার ব্যবহার করে (কোনোভাবেই `pos` প্যারামিটার পড়া যাবে না!) নির্ণয় করো সাইকেল আছে কি না। সাইকেল থাকলে সেটি যে নোডে শুরু হয়েছে তার **0-ভিত্তিক সূচক** রিটার্ন করো, আর না থাকলে `-1` রিটার্ন করো।",
        en: "Inspecting only the chain's `head` pointer (never cheating by reading `pos` during detection), return the **0-based index** of the node where the cycle begins, or `-1` if the list is acyclic.",
      },
      {
        bn: "C#, C ও Rust সমাধানগুলোতে সরাসরি `ListNode` রেফারেন্সের ওপর ফ্লয়েডের টরটয়েজ ও হেয়ার অ্যালগরিদম দেখানো হয়েছে।",
        en: "The C#, C, and Rust implementations run Floyd's Tortoise & Hare directly over native `ListNode` pointers/references.",
      },
    ],
    examples: [
      {
        input: "values = [3, 2, 0, -4], pos = 1",
        output: "1",
        explanation: {
          bn: "লেজের নোড `-4` ঘুরে সূচক `1`-এর নোড `2`-এ ফেরে; তাই সাইকেল শুরুর সূচক `1`।",
          en: "The tail node `-4` links back to node `2` at index `1`, so the cycle entry index is `1`.",
        },
      },
      {
        input: "values = [1, 2, 3, 4], pos = -1",
        output: "-1",
        explanation: {
          bn: "কোনো সাইকেল নেই, `fast` পয়েন্টার `null`-এ পৌঁছে যায়।",
          en: "No cycle exists; traversal terminates at `null`, returning `-1`.",
        },
      },
    ],
    constraints: [
      "0 <= values.length <= 10^4",
      "-10^9 <= values[i] <= 10^9",
      "pos === -1 or 0 <= pos < values.length",
      "Values may repeat; detect cycles by node identity, never by value.",
    ],
    hints: [
      {
        bn: "একই মান একাধিক নোডে থাকতে পারে—তাই `val` নয়, সর্বদা নোডের **রেফারেন্স/মেমরি ঠিকানা** তুলনা করতে হবে।",
        en: "Duplicate values are allowed, so always compare node **identity/references**, never node values.",
      },
      {
        bn: "ফ্লয়েডের ফেজ ১: `slow` এক ধাপ এবং `fast` দুই ধাপ এগোবে। সাইকেল থাকলে তারা নিশ্চিতভাবে সাইকেলের ভেতর কোথাও মিলিত হবে।",
        en: "Phase 1: move `slow` by 1 step and `fast` by 2 steps. Inside any cycle, `fast` laps `slow` and they must meet.",
      },
      {
        bn: "ফ্লয়েডের ফেজ ২: মিলনের পর একটি পয়েন্টার `head`-এ ফিরিয়ে এনে দুটিকেই সমান ১ ধাপে এগোলে যে নোডে তারা আবার মিলিত হবে, সেটিই সাইকেলের এন্ট্রি পয়েন্ট!",
        en: "Phase 2: reset one pointer to `head` and advance both by 1 step—the step count until they meet again equals the exact cycle entry index!",
      },
    ],
    breakdown: [
      {
        bn: "**ভিজিটেড ম্যাপ পদ্ধতি:** প্রতিটি দেখা নোড রেফারেন্স `node -> index` হিসেবে `Map`/`HashSet`-এ রাখো। প্রথমবার যে নোড দ্বিতীয়বার পাওয়া যাবে তার সংরক্ষিত সূচকই উত্তর (`O(n)` সময়, `O(n)` মেমরি)।",
        en: "**Visited-reference map:** Record each visited node reference with its index in a hash map. The first repeated reference yields the exact cycle entry in `O(n)` time and `O(n)` space.",
      },
      {
        bn: "**ফ্লয়েডের গণিত (কেন কাজ করে):** ধরি `head` থেকে এন্ট্রি দূরত্ব `L`, এন্ট্রি থেকে মিলনস্থল `d`, আর সাইকেলের দৈর্ঘ্য `C`। `fast` দ্বিগুণ পথ চলায় `2(L + d) = L + d + kC`, অর্থাৎ `L = kC - d`। তাই `head` ও মিলনস্থল থেকে ১ ধাপ করে এগোলে ঠিক `L` ধাপ পরই দুজন এন্ট্রিতে দেখা করবে!",
        en: "**Why Floyd's math works:** With head-to-entry distance `L`, entry-to-meeting distance `d`, and cycle length `C`, `2(L + d) = L + d + kC` implies `L = kC - d`. Walking 1 step from `head` and 1 step from the meeting point collides at the entry after exactly `L` steps.",
      },
      {
        bn: "**`0`-ভিত্তিক সূচক হিসাব:** ফেজ ২-এ `ptr = head` ও `idx = 0` ধরে যতক্ষণ `ptr !== slow`, ততক্ষণ দুজনকে এগিয়ে `idx++` করো। লুপ শেষ হলে `idx`-ই সঠিক এন্ট্রি সূচক!",
        en: "**Index recovery:** Starting `ptr = head` and `idx = 0` in Phase 2, increment `idx` alongside each single step until `ptr === slow`; `idx` is directly the 0-based entry index.",
      },
    ],
    approaches: [
      {
        id: "visited-reference-map",
        label: { bn: "ভিজিটেড রেফারেন্স ম্যাপ", en: "Visited Reference Map" },
        badge: "Brute Force",
        intuition: {
          bn: "চেইন ধরে হাঁটতে হাঁটতে প্রতিটি নোডের রেফারেন্স ও সূচক ম্যাপে রাখো; কোনো নোড আগে দেখা থাকলে সাথে সাথে তার সূচক রিটার্ন করো।",
          en: "Walk the list tracking each seen node reference and its index; the first repeat is the cycle entry.",
        },
        steps: [
          { bn: "খালি `Map` তৈরি করে `cur = head`, `idx = 0` থেকে শুরু করো।", en: "Create an empty `Map` and start at `cur = head`, `idx = 0`." },
          { bn: "`cur !== null` পর্যন্ত চেক করো `seen.has(cur)` কি না—হ্যাঁ হলে `seen.get(cur)` রিটার্ন করো।", en: "If `seen` already contains `cur`, return `seen.get(cur)`." },
          { bn: "না থাকলে `seen.set(cur, idx)` করে `cur = cur.next`, `idx++` এগোও।", en: "Otherwise record `cur -> idx` and advance `cur` and `idx`." },
          { bn: "`null` পৌঁছালে `-1` রিটার্ন করো।", en: "Return `-1` if traversal reaches `null`." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "প্রতিটি নোড সর্বোচ্চ একবার ম্যাপে যুক্ত হয় ও একটিই লুপ রিপিট শনাক্ত করে।",
          en: "Visits at most `n + 1` nodes with average `O(1)` hash lookups.",
        },
        spaceExplain: {
          bn: "সবগুলো নোড রেফারেন্স ম্যাপে রাখতে `O(n)` মেমরি লাগে।",
          en: "Stores every visited node reference in memory.",
        },
        pros: {
          bn: "যুক্তি অত্যন্ত সহজ এবং কোনো গাণিতিক প্রমাণ ছাড়াই সহজে বোঝা যায়।",
          en: "Immediately intuitive with no pointer-speed math needed.",
        },
        cons: {
          bn: "`O(n)` অতিরিক্ত মেমরি খরচ করে।",
          en: "Uses linear extra memory rather than constant space.",
        },
        code: {
          js: `function ListNode(val, next = null) {
  this.val = val;
  this.next = next;
}

function buildCyclicChain(values, pos) {
  if (values.length === 0) return null;
  const nodes = values.map((v) => new ListNode(v));
  for (let i = 0; i < nodes.length - 1; i++) {
    nodes[i].next = nodes[i + 1];
  }
  if (pos >= 0) {
    nodes[nodes.length - 1].next = nodes[pos];
  }
  return nodes[0];
}

function cycleEntryIndex(values, pos) {
  const head = buildCyclicChain(values, pos);
  const seen = new Map();
  let cur = head;
  let idx = 0;
  while (cur !== null) {
    if (seen.has(cur)) return seen.get(cur);
    seen.set(cur, idx);
    cur = cur.next;
    idx++;
  }
  return -1;
}`,
          csharp: `using System.Collections.Generic;

public class ListNode {
    public int Val;
    public ListNode? Next;
    public ListNode(int val = 0, ListNode? next = null) { Val = val; Next = next; }
}

public class Solution {
    public int CycleEntryIndex(ListNode? head) {
        var seen = new Dictionary<ListNode, int>(ReferenceEqualityComparer.Instance);
        int idx = 0;
        for (var cur = head; cur != null; cur = cur.Next) {
            if (seen.TryGetValue(cur, out int entryIdx)) return entryIdx;
            seen[cur] = idx++;
        }
        return -1;
    }
}`,
          c: `#include <stdint.h>
#include <stdlib.h>

typedef struct ListNode {
    int val;
    struct ListNode* next;
} ListNode;

typedef struct { ListNode* ptr; int idx; int used; } Entry;

static unsigned int hashPtr(ListNode* p, unsigned int cap) {
    unsigned long long x = (unsigned long long)(uintptr_t)p;
    x ^= x >> 27;
    x *= 0xbf58476d1ce4e5b9ULL;
    return (unsigned int)(x % cap);
}

int cycleEntryIndex(ListNode* head) {
    unsigned int cap = 64, size = 0;
    Entry* table = (Entry*)calloc(cap, sizeof(Entry));
    int idx = 0;
    for (ListNode* cur = head; cur; cur = cur->next) {
        if (size * 2 >= cap) {
            unsigned int oldCap = cap;
            Entry* old = table;
            cap *= 2;
            table = (Entry*)calloc(cap, sizeof(Entry));
            for (unsigned int i = 0; i < oldCap; i++) {
                if (!old[i].used) continue;
                unsigned int s = hashPtr(old[i].ptr, cap);
                while (table[s].used) s = (s + 1) % cap;
                table[s] = old[i];
            }
            free(old);
        }
        unsigned int s = hashPtr(cur, cap);
        while (table[s].used) {
            if (table[s].ptr == cur) {
                int ans = table[s].idx;
                free(table);
                return ans;
            }
            s = (s + 1) % cap;
        }
        table[s].ptr = cur;
        table[s].idx = idx++;
        table[s].used = 1;
        size++;
    }
    free(table);
    return -1;
}`,
          rust: `use std::cell::RefCell;
use std::collections::HashMap;
use std::rc::Rc;

pub struct ListNode {
    pub val: i32,
    pub next: Option<Rc<RefCell<ListNode>>>,
}

pub fn cycle_entry_index(head: Option<Rc<RefCell<ListNode>>>) -> isize {
    let mut seen: HashMap<*const RefCell<ListNode>, isize> = HashMap::new();
    let mut cur = head;
    let mut idx = 0isize;
    while let Some(node) = cur {
        let ptr = Rc::as_ptr(&node);
        if let Some(&entry_idx) = seen.get(&ptr) {
            return entry_idx;
        }
        seen.insert(ptr, idx);
        cur = node.borrow().next.clone();
        idx += 1;
    }
    -1
}`,
        },
      },
      {
        id: "floyd-tortoise-hare",
        label: { bn: "ফ্লয়েডের টরটয়েজ ও হেয়ার", en: "Floyd's Tortoise & Hare" },
        badge: "Optimal",
        intuition: {
          bn: "একটি ধীর (`1x`) ও একটি দ্রুত (`2x`) পয়েন্টার চালিয়ে সাইকেল ধরো; তারপর `head` ও মিলনবিন্দু থেকে সমান গতিতে হেঁটে সাইকেল শুরুর সূচকটি বের করো।",
          en: "Race a `1x` slow pointer against a `2x` fast pointer to confirm a cycle, then walk `head` and `slow` together to locate the exact entry index.",
        },
        steps: [
          { bn: "`slow = head`, `fast = head` রেখে যতক্ষণ `fast && fast.next`, ততক্ষণ `slow = slow.next`, `fast = fast.next.next` করো।", en: "Advance `slow` by 1 and `fast` by 2 while `fast` and `fast.next` are non-null." },
          { bn: "`slow === fast` হলে ফেজ ২ শুরু; লুপ শেষ হয়ে গেলে সাইকেল নেই, `-1` রিটার্ন করো।", en: "If `slow === fast`, break for Phase 2; otherwise return `-1`." },
          { bn: "`ptr = head`, `idx = 0` ধরে যতক্ষণ `ptr !== slow`, ততক্ষণ `ptr = ptr.next`, `slow = slow.next`, `idx++` করো।", en: "Reset `ptr = head`, `idx = 0` and advance both `ptr` and `slow` by 1 while counting `idx` until they collide." },
          { bn: "`idx` রিটার্ন করো।", en: "Return `idx` as the 0-based cycle entry index." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "ফেজ ১-এ সর্বোচ্চ `~2n` ধাপ এবং ফেজ ২-এ ঠিক `pos <= n` ধাপ লাগে।",
          en: "Phase 1 finishes within linear steps and Phase 2 walks exactly `pos` steps to the entry.",
        },
        spaceExplain: {
          bn: "কোনো হ্যাশ ম্যাপ বা সেট ছাড়াই মাত্র তিনটি পয়েন্টার ও একটি কাউন্টার লাগে।",
          en: "Requires only three pointers and a counter—strict `O(1)` extra space.",
        },
        pros: {
          bn: "সর্বোচ্চ মেমরি-দক্ষ (`O(1)` স্পেস), কোনো হ্যাশ কলিশন নেই, এবং ইন্টারভিউয়ের ক্লাসিক গোল্ড স্ট্যান্ডার্ড।",
          en: "Optimal `O(1)` auxiliary space with no hashing overhead—the classic interview gold standard.",
        },
        cons: {
          bn: "হ্যাশ ম্যাপের তুলনায় এর গাণিতিক প্রমাণটি প্রথমে একটু ভাবতে হয়।",
          en: "The Phase 2 reset proof is less obvious than storing visited references.",
        },
        code: {
          js: `function ListNode(val, next = null) {
  this.val = val;
  this.next = next;
}

function buildCyclicChain(values, pos) {
  if (values.length === 0) return null;
  const nodes = values.map((v) => new ListNode(v));
  for (let i = 0; i < nodes.length - 1; i++) {
    nodes[i].next = nodes[i + 1];
  }
  if (pos >= 0) {
    nodes[nodes.length - 1].next = nodes[pos];
  }
  return nodes[0];
}

function cycleEntryIndex(values, pos) {
  const head = buildCyclicChain(values, pos);
  let slow = head;
  let fast = head;
  let met = false;

  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) {
      met = true;
      break;
    }
  }
  if (!met) return -1;

  let entry = head;
  let idx = 0;
  while (entry !== slow) {
    entry = entry.next;
    slow = slow.next;
    idx++;
  }
  return idx;
}`,
          csharp: `public class ListNode {
    public int Val;
    public ListNode? Next;
    public ListNode(int val = 0, ListNode? next = null) { Val = val; Next = next; }
}

public class Solution {
    public int CycleEntryIndex(ListNode? head) {
        ListNode? slow = head, fast = head;
        while (fast != null && fast.Next != null) {
            slow = slow!.Next;
            fast = fast.Next.Next;
            if (ReferenceEquals(slow, fast)) {
                ListNode? entry = head;
                int idx = 0;
                while (!ReferenceEquals(entry, slow)) {
                    entry = entry!.Next;
                    slow = slow!.Next;
                    idx++;
                }
                return idx;
            }
        }
        return -1;
    }
}`,
          c: `#include <stddef.h>

typedef struct ListNode {
    int val;
    struct ListNode* next;
} ListNode;

int cycleEntryIndex(ListNode* head) {
    ListNode* slow = head;
    ListNode* fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) {
            ListNode* entry = head;
            int idx = 0;
            while (entry != slow) {
                entry = entry->next;
                slow = slow->next;
                idx++;
            }
            return idx;
        }
    }
    return -1;
}`,
          rust: `use std::cell::RefCell;
use std::rc::Rc;

pub struct ListNode {
    pub val: i32,
    pub next: Option<Rc<RefCell<ListNode>>>,
}

pub fn cycle_entry_index(head: Option<Rc<RefCell<ListNode>>>) -> isize {
    let mut slow = head.clone();
    let mut fast = head.clone();
    while let Some(f) = fast {
        let f_next = f.borrow().next.clone();
        let Some(f1) = f_next else { return -1; };
        let f2 = f1.borrow().next.clone();
        let s1 = slow.unwrap().borrow().next.clone();
        slow = s1;
        fast = f2;
        if let (Some(s), Some(fn_node)) = (&slow, &fast) {
            if Rc::ptr_eq(s, fn_node) {
                let mut entry = head.clone();
                let mut idx = 0isize;
                while let (Some(e), Some(sl)) = (&entry, &slow) {
                    if Rc::ptr_eq(e, sl) {
                        return idx;
                    }
                    let next_e = e.borrow().next.clone();
                    let next_s = sl.borrow().next.clone();
                    entry = next_e;
                    slow = next_s;
                    idx += 1;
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
        bn: "**Floyd's Tortoise & Hare** `O(n)` সময়ের সাথে `O(1)` অতিরিক্ত মেমরি দেয়, তাই এটিই স্পষ্টভাবে সেরা সমাধান। কেবল ডিবাগিং বা প্রোটোটাইপিংয়ে সরলতার জন্য Visited Map কাজে লাগে।",
        en: "**Floyd's Tortoise & Hare** strictly dominates on memory (`O(1)` vs `O(n)`) while keeping linear runtime.",
      },
      rows: [
        {
          label: "Visited Reference Map",
          time: "O(n)",
          space: "O(n)",
          bestWhen: { bn: "মেমরির সীমা না থাকলে দ্রুত বোঝার জন্য", en: "Quick prototype when memory is free" },
          verdict: { bn: "ভালো বেসলাইন", en: "Good baseline" },
        },
        {
          label: "Floyd's Tortoise & Hare",
          time: "O(n)",
          space: "O(1)",
          bestWhen: { bn: "প্রোডাকশন, এমবেডেড ও ইন্টারভিউ", en: "Production & interviews" },
          verdict: { bn: "প্রস্তাবিত সেরা", en: "Recommended optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "**`fast.next.next` নাল ক্র্যাশ:** লুপের শর্তে `fast && fast.next` দুটোই পরীক্ষা না করলে অ্যাসাইক্লিক লিস্টে `TypeError`/সেগফল্ট হবে।",
        en: "**Null dereference on `fast.next.next`:** Always guard the loop with both `fast !== null && fast.next !== null`.",
      },
      {
        bn: "**মিলনস্থলকেই এন্ট্রি ভাবা:** `slow === fast` হওয়া বিন্দুটি সাইকেলের ভেতরের যেকোনো নোড—এন্ট্রি পয়েন্ট পেতে অবশ্যই ফেজ ২ চালাতে হবে।",
        en: "**Confusing meeting point with entry:** The Phase 1 collision node is rarely the cycle start; Phase 2 is mandatory.",
      },
      {
        bn: "**এক-নোডের সেল্ফ-লুপ বা `pos === 0`:** প্রথম `while` লুপের আগে `slow === fast` চেক করলে শুরুতেই ভুয়া ম্যাচ হবে; আগে এগিয়ে নিয়ে তারপর তুলনা করো।",
        en: "**Premature match at `head`:** Advance `slow` and `fast` before comparing `slow === fast`, otherwise the start state triggers a false match.",
      },
    ],
    entryFn: "cycleEntryIndex",
    starterCode: {
      js: `function ListNode(val, next = null) {
  this.val = val;
  this.next = next;
}

function cycleEntryIndex(values, pos) {
  // Build real ListNode chain from (values, pos), run Floyd's algorithm, return 0-based entry index or -1
  
}`,
      csharp: `public class ListNode {
    public int Val;
    public ListNode? Next;
    public ListNode(int val = 0, ListNode? next = null) { Val = val; Next = next; }
}

public class Solution {
    public int CycleEntryIndex(ListNode? head) {
        return -1;
    }
}`,
      c: `#include <stddef.h>

typedef struct ListNode {
    int val;
    struct ListNode* next;
} ListNode;

int cycleEntryIndex(ListNode* head) {
    return -1;
}`,
      rust: `use std::cell::RefCell;
use std::rc::Rc;

pub struct ListNode {
    pub val: i32,
    pub next: Option<Rc<RefCell<ListNode>>>,
}

pub fn cycle_entry_index(head: Option<Rc<RefCell<ListNode>>>) -> isize {
    -1
}`,
    },
    testCases: [
      {
        id: "ce-1",
        inputDisplay: "values = [3, 2, 0, -4], pos = 1",
        argsJson: "[[3, 2, 0, -4], 1]",
        expectedJson: "1",
        explanation: {
          bn: "লেজ ঘুরে সূচক `1` (`2`)-এ যুক্ত হয়েছে।",
          en: "Tail wraps back to index `1` (`2`).",
        },
      },
      {
        id: "ce-2",
        inputDisplay: "values = [1, 2], pos = 0",
        argsJson: "[[1, 2], 0]",
        expectedJson: "0",
        explanation: {
          bn: "পুরো চেইনটিই একটি সাইকেল, এন্ট্রি `0`।",
          en: "Full-list cycle starting at head index `0`.",
        },
      },
      {
        id: "ce-3",
        inputDisplay: "values = [1, 2, 3, 4], pos = -1",
        argsJson: "[[1, 2, 3, 4], -1]",
        expectedJson: "-1",
        explanation: {
          bn: "সাইকেল-মুক্ত চেইনে `-1`।",
          en: "Acyclic chain terminates cleanly and returns `-1`.",
        },
      },
      {
        id: "ce-4",
        inputDisplay: "values = [7], pos = 0",
        argsJson: "[[7], 0]",
        expectedJson: "0",
        explanation: {
          bn: "একটি মাত্র নোড নিজের সাথেই সাইকেল তৈরি করেছে।",
          en: "Single-node self-loop returns entry index `0`.",
        },
      },
      {
        id: "ce-5",
        inputDisplay: "values = [], pos = -1",
        argsJson: "[[], -1]",
        expectedJson: "-1",
        explanation: {
          bn: "খালি চেইনে কোনো সাইকেল নেই।",
          en: "Empty list edge case returns `-1`.",
        },
      },
    ],
    relatedLessonSlug: "pointers-and-references",
  },
];
