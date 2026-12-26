import type { DsaProblem } from "@/types/content";

export const BATCH2_GROUP_F_PROBLEMS: DsaProblem[] = [
  {
    slug: "insert-scheduled-window",
    number: 49,
    patternId: "intervals",
    difficulty: "Medium",
    rating: 1250,
    title: {
      bn: "নির্ধারিত সময়-উইন্ডো সংযোজন",
      en: "Insert Scheduled Window",
    },
    summary: {
      bn: "সাজানো ও ওভারল্যাপমুক্ত সময়ের তালিকায় একটি নতুন উইন্ডো বসিয়ে সব ওভারল্যাপ একীভূত করুন `O(n)` সময়ে।",
      en: "Insert a new interval into a sorted list of non-overlapping intervals and merge all overlaps in `O(n)` time.",
    },
    statement: [
      {
        bn: "একটি মেইনটেন্যান্স শিডিউলে শুরুর সময় অনুসারে সাজানো এবং পরস্পর ওভারল্যাপমুক্ত ক্লোজড ইন্টারভাল তালিকা `intervals` (`[start, end]`) দেওয়া আছে। আপনাকে একটি নতুন ইন্টারভাল `newInterval = [newStart, newEnd]` যোগ করতে হবে।",
        en: "You are given an array `intervals` of non-overlapping closed intervals `[start, end]` sorted in ascending order by `start`, plus a single interval `newInterval = [newStart, newEnd]`.",
      },
      {
        bn: "`newInterval` যুক্ত করার পর তালিকাটি যেন শুরুর সময় অনুসারে সাজানো এবং ওভারল্যাপমুক্ত থাকে। প্রান্ত স্পর্শ করলেও (যেমন `[1, 3]` এবং `[3, 5]`) সেগুলোকে ওভারল্যাপিং ধরে `[1, 5]` হিসেবে একীভূত করুন। ইনপুট অ্যারে অপরিবর্তিত রেখে নতুন তালিকা রিটার্ন করুন।",
        en: "Insert `newInterval` and merge any overlapping intervals so the returned array remains sorted and non-overlapping. Touching endpoints (such as `[1, 3]` and `[3, 5]`) count as overlapping and merge into `[1, 5]`. Return a new array without mutating the caller's input.",
      },
    ],
    examples: [
      {
        input: "intervals = [[1,3],[6,9]], newInterval = [2,5]",
        output: "[[1,5],[6,9]]",
        explanation: {
          bn: "`[2,5]` ইন্টারভালটি `[1,3]` এর সাথে ওভারল্যাপ করে, তাই দুটি মিলে `[1,5]` হয়। `[6,9]` আলাদা থাকে।",
          en: "`[2,5]` overlaps `[1,3]`, merging into `[1,5]`, while `[6,9]` remains untouched.",
        },
      },
      {
        input: "intervals = [[1,2],[3,5],[6,7],[8,10],[12,16]], newInterval = [4,8]",
        output: "[[1,2],[3,10],[12,16]]",
        explanation: {
          bn: "`[4,8]` একসাথে `[3,5]`, `[6,7]` এবং `[8,10]` এর সাথে যুক্ত হয়ে `[3,10]` তৈরি করে।",
          en: "`[4,8]` bridges `[3,5]`, `[6,7]`, and `[8,10]`, collapsing them into `[3,10]`.",
        },
      },
    ],
    constraints: [
      "0 <= intervals.length <= 10^4",
      "intervals[i].length == 2, newInterval.length == 2",
      "0 <= start <= end <= 10^5",
      "intervals is sorted by start ascending and strictly non-overlapping",
    ],
    hints: [
      {
        bn: "তালিকাটি আগেই সাজানো! তাই পুরো তালিকা আবার সর্ট করার প্রয়োজন নেই।",
        en: "Because `intervals` is already sorted and disjoint, you do not need to re-sort it.",
      },
      {
        bn: "তিনটি পরিষ্কার ধাপে ভাবুন: (১) `newStart` এর আগেই শেষ হয় এমন উইন্ডো, (২) ওভারল্যাপ করা উইন্ডো, (৩) `newEnd` এর পরে শুরু হয় এমন উইন্ডো।",
        en: "Split the single pass into 3 clean phases: strictly before, overlapping with `newInterval`, and strictly after.",
      },
      {
        bn: "দুটি ক্লোজড ইন্টারভাল ওভারল্যাপ করে না কেবল তখনই যখন একটির `end` অপরটির `start` থেকে ছোট (`end < newStart` অথবা `start > newEnd`)।",
        en: "An interval overlaps `[newStart, newEnd]` whenever `interval[1] >= newStart` and `interval[0] <= newEnd`.",
      },
    ],
    breakdown: [
      {
        bn: "একটি ফলাফল অ্যারে `res` এবং সূচক `i = 0`, আর `start = newInterval[0]`, `end = newInterval[1]` নিন।",
        en: "Initialize `res = []`, index `i = 0`, and working bounds `start = newInterval[0]`, `end = newInterval[1]`.",
      },
      {
        bn: "ফেজ ১: যতক্ষণ `intervals[i][1] < start`, কপি করে `res`-এ পুশ করুন।",
        en: "Phase 1: While `intervals[i][1] < start`, push a copy `[intervals[i][0], intervals[i][1]]` to `res`.",
      },
      {
        bn: "ফেজ ২: যতক্ষণ `intervals[i][0] <= end`, `start = min(start, intervals[i][0])` ও `end = max(end, intervals[i][1])` আপডেট করুন। লুপ শেষে `[start, end]` পুশ করুন।",
        en: "Phase 2: While `intervals[i][0] <= end`, expand `start` and `end`. After the loop, push `[start, end]`.",
      },
      {
        bn: "ফেজ ৩: বাকি সব ইন্টারভাল অপরিবর্তিত কপি করে `res`-এ পুশ করুন।",
        en: "Phase 3: Push copies of all remaining intervals to `res` and return it.",
      },
    ],
    approaches: [
      {
        id: "brute-append-sort",
        label: {
          bn: "যোগ করে সর্ট ও মার্জ",
          en: "Append, Sort, and Merge",
        },
        badge: "Brute Force",
        intuition: {
          bn: "`newInterval` সহ সব ইন্টারভাল একসাথে নিয়ে শুরুর সময় অনুসারে সর্ট করি, তারপর সাধারণ Merge Intervals অ্যালগরিদম চালাই।",
          en: "Combine all intervals with `newInterval`, sort by start time, and run a standard merge pass.",
        },
        steps: [
          { bn: "`intervals` এর সব উপাদানের কপি ও `newInterval` নিয়ে একটি অ্যারে বানান।", en: "Copy all intervals plus `newInterval` into one list." },
          { bn: "শুরুর সময় `a[0] - b[0]` অনুসারে সর্ট করুন।", en: "Sort ascending by start time (tie-break by end)." },
          { bn: "পাশাপাশি ইন্টারভাল `cur[0] <= last[1]` হলে `last[1] = max(last[1], cur[1])` করে মার্জ করুন।", en: "Merge consecutive pairs while `cur[0] <= last[1]`." },
        ],
        timeComplexity: "O(n log n)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "পুরো তালিকা আবার সর্ট করার কারণে `O(n log n)` সময় লাগে।",
          en: "Sorting dominates the runtime despite input already being sorted.",
        },
        spaceExplain: {
          bn: "কপি ও ফলাফল অ্যারের জন্য `O(n)` মেমরি লাগে।",
          en: "Stores copied intervals and merged output.",
        },
        pros: {
          bn: "অগোছালো ইনপুটেও কাজ করে এবং লিখতে খুব সহজ।",
          en: "Works even if input were unsorted and reuses Merge Intervals logic.",
        },
        cons: {
          bn: "আগেই সাজানো থাকার সুবিধা কাজে লাগায় না।",
          en: "Wastes `O(n log n)` time ignoring the sorted precondition.",
        },
        code: {
          js: `function insertWindow(intervals, newInterval) {
  const all = intervals.map(([s, e]) => [s, e]);
  all.push([newInterval[0], newInterval[1]]);
  all.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const res = [];
  for (const [s, e] of all) {
    if (res.length === 0 || s > res[res.length - 1][1]) {
      res.push([s, e]);
    } else {
      res[res.length - 1][1] = Math.max(res[res.length - 1][1], e);
    }
  }
  return res;
}`,
          csharp: `using System;
using System.Collections.Generic;

public int[][] InsertWindow(int[][] intervals, int[] newInterval) {
    var all = new List<int[]>(intervals.Length + 1);
    foreach (var iv in intervals) all.Add(new[] { iv[0], iv[1] });
    all.Add(new[] { newInterval[0], newInterval[1] });
    all.Sort((a, b) => a[0] != b[0] ? a[0].CompareTo(b[0]) : a[1].CompareTo(b[1]));

    var res = new List<int[]>();
    foreach (var iv in all) {
        if (res.Count == 0 || iv[0] > res[^1][1]) {
            res.Add(iv);
        } else {
            res[^1][1] = Math.Max(res[^1][1], iv[1]);
        }
    }
    return res.ToArray();
}`,
          c: `#include <stdlib.h>

typedef struct { int start; int end; } Interval;

static int cmpInterval(const void *a, const void *b) {
    const Interval *x = (const Interval *)a;
    const Interval *y = (const Interval *)b;
    if (x->start != y->start) return (x->start > y->start) - (x->start < y->start);
    return (x->end > y->end) - (x->end < y->end);
}

Interval *insertWindow(const Interval *intervals, int n, Interval newIv, int *outLen) {
    Interval *all = malloc((size_t)(n + 1) * sizeof(Interval));
    for (int i = 0; i < n; i++) all[i] = intervals[i];
    all[n] = newIv;
    qsort(all, (size_t)(n + 1), sizeof(Interval), cmpInterval);

    Interval *res = malloc((size_t)(n + 1) * sizeof(Interval));
    int m = 0;
    for (int i = 0; i <= n; i++) {
        if (m == 0 || all[i].start > res[m - 1].end) {
            res[m++] = all[i];
        } else if (all[i].end > res[m - 1].end) {
            res[m - 1].end = all[i].end;
        }
    }
    free(all);
    *outLen = m;
    return res;
}`,
          rust: `pub fn insert_window(intervals: &[[i32; 2]], new_interval: [i32; 2]) -> Vec<[i32; 2]> {
    let mut all = intervals.to_vec();
    all.push(new_interval);
    all.sort_unstable_by_key(|iv| (iv[0], iv[1]));

    let mut res: Vec<[i32; 2]> = Vec::new();
    for iv in all {
        if let Some(last) = res.last_mut() {
            if iv[0] <= last[1] {
                last[1] = last[1].max(iv[1]);
                continue;
            }
        }
        res.push(iv);
    }
    res
}`,
        },
      },
      {
        id: "better-binary-locate",
        label: {
          bn: "বাইনারি সার্চে ওভারল্যাপ শুরু খোঁজা",
          en: "Binary Search Start + Merge",
        },
        badge: "Better",
        intuition: {
          bn: "বাইনারি সার্চ দিয়ে `end >= newStart` এমন প্রথম ইন্টারভাল খুঁজে বের করে সেখান থেকে মার্জ শুরু করি। আউটপুট কপি করতে তবুও `O(n)` লাগে।",
          en: "Use binary search to locate the first interval ending at or after `newStart`, copy earlier items in a slice, merge overlaps, and append the tail.",
        },
        steps: [
          { bn: "লোয়ার বাউন্ড বাইনারি সার্চে প্রথম `idx` খুঁজুন যেখানে `intervals[idx][1] >= newStart`।", en: "Binary search the smallest `idx` with `intervals[idx][1] >= newStart`." },
          { bn: "`0..idx-1` সরাসরি ফলাফলে কপি করুন।", en: "Copy `intervals[0..idx]` into `res`." },
          { bn: "`idx` থেকে ওভারল্যাপ মার্জ করে `[start, end]` পুশ করুন এবং বাকি অংশ যোগ করুন।", en: "Merge overlapping intervals starting at `idx`, push merged window, then copy the rest." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "সার্চ `O(log n)` হলেও ফলাফল অ্যারে বানাতে `O(n)` সময় লাগে।",
          en: "Binary search takes `O(log n)`, while building the output array takes `O(n)`.",
        },
        spaceExplain: {
          bn: "নতুন আউটপুট তালিকার জন্য `O(n)` মেমরি।",
          en: "Linear space for the returned array.",
        },
        pros: {
          bn: "সাজানো বৈশিষ্ট্যের ওপর বাইনারি সার্চের ব্যবহার ভালোভাবে প্রদর্শিত হয়।",
          en: "Demonstrates lower-bound search on sorted disjoint intervals.",
        },
        cons: {
          bn: "সাধারণ ৩-ফেজ স্ক্যানের চেয়ে কোড সামান্য দীর্ঘ এবং অ্যাসিম্পটোটিক গতি একই।",
          en: "Slightly more code than the 3-phase scan with the same asymptotic bound.",
        },
        code: {
          js: `function insertWindow(intervals, newInterval) {
  const n = intervals.length;
  let [start, end] = newInterval;
  let lo = 0;
  let hi = n;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (intervals[mid][1] < start) lo = mid + 1;
    else hi = mid;
  }

  const res = [];
  for (let i = 0; i < lo; i++) {
    res.push([intervals[i][0], intervals[i][1]]);
  }
  let i = lo;
  while (i < n && intervals[i][0] <= end) {
    start = Math.min(start, intervals[i][0]);
    end = Math.max(end, intervals[i][1]);
    i++;
  }
  res.push([start, end]);
  while (i < n) {
    res.push([intervals[i][0], intervals[i][1]]);
    i++;
  }
  return res;
}`,
          csharp: `using System;
using System.Collections.Generic;

public int[][] InsertWindow(int[][] intervals, int[] newInterval) {
    int n = intervals.Length;
    int start = newInterval[0], end = newInterval[1];
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (intervals[mid][1] < start) lo = mid + 1;
        else hi = mid;
    }

    var res = new List<int[]>(n + 1);
    for (int j = 0; j < lo; j++) {
        res.Add(new[] { intervals[j][0], intervals[j][1] });
    }
    int i = lo;
    while (i < n && intervals[i][0] <= end) {
        start = Math.Min(start, intervals[i][0]);
        end = Math.Max(end, intervals[i][1]);
        i++;
    }
    res.Add(new[] { start, end });
    while (i < n) {
        res.Add(new[] { intervals[i][0], intervals[i][1] });
        i++;
    }
    return res.ToArray();
}`,
          c: `#include <stdlib.h>

typedef struct { int start; int end; } Interval;

Interval *insertWindow(const Interval *intervals, int n, Interval newIv, int *outLen) {
    int start = newIv.start, end = newIv.end;
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (intervals[mid].end < start) lo = mid + 1;
        else hi = mid;
    }

    Interval *res = malloc((size_t)(n + 1) * sizeof(Interval));
    int m = 0;
    for (int j = 0; j < lo; j++) res[m++] = intervals[j];

    int i = lo;
    while (i < n && intervals[i].start <= end) {
        if (intervals[i].start < start) start = intervals[i].start;
        if (intervals[i].end > end) end = intervals[i].end;
        i++;
    }
    res[m++] = (Interval){ start, end };
    while (i < n) res[m++] = intervals[i++];
    *outLen = m;
    return res;
}`,
          rust: `pub fn insert_window(intervals: &[[i32; 2]], new_interval: [i32; 2]) -> Vec<[i32; 2]> {
    let mut start = new_interval[0];
    let mut end = new_interval[1];
    let mut lo = 0;
    let mut hi = intervals.len();
    while lo < hi {
        let mid = lo + (hi - lo) / 2;
        if intervals[mid][1] < start {
            lo = mid + 1;
        } else {
            hi = mid;
        }
    }

    let mut res = Vec::with_capacity(intervals.len() + 1);
    res.extend_from_slice(&intervals[..lo]);

    let mut i = lo;
    while i < intervals.len() && intervals[i][0] <= end {
        start = start.min(intervals[i][0]);
        end = end.max(intervals[i][1]);
        i += 1;
    }
    res.push([start, end]);
    res.extend_from_slice(&intervals[i..]);
    res
}`,
        },
      },
      {
        id: "optimal-three-phase",
        label: {
          bn: "৩-ফেজ লিনিয়ার স্ক্যান",
          en: "3-Phase Linear Scan",
        },
        badge: "Optimal",
        intuition: {
          bn: "ইনপুট একবার বাম থেকে ডানে দেখেই তিনটি সহজ লুপে আগে, ওভারল্যাপিং ও পরের ইন্টারভালগুলো আলাদা করি।",
          en: "Make one clean left-to-right sweep with three tight loops: strictly before, overlapping merge, and strictly after.",
        },
        steps: [
          { bn: "যতক্ষণ `intervals[i][1] < start`, সরাসরি ফলাফলে কপি করুন।", en: "Copy intervals ending strictly before `start`." },
          { bn: "যতক্ষণ `intervals[i][0] <= end`, `start`/`end` প্রসারিত করুন এবং শেষে `[start, end]` পুশ করুন।", en: "Absorb every overlapping interval into `[start, end]`, then append it." },
          { bn: "বাকি সব ইন্টারভাল ফলাফলে কপি করে রিটার্ন করুন।", en: "Copy remaining tail intervals and return." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "প্রতিটি ইন্টারভাল ঠিক একবার প্রসেস করা হয়।",
          en: "Each interval is visited exactly once across all three loops.",
        },
        spaceExplain: {
          bn: "কেবল আউটপুট অ্যারে বাদে কোনো অতিরিক্ত মেমরি লাগে না।",
          en: "Only the output array is allocated (`O(1)` auxiliary space).",
        },
        pros: {
          bn: "সর্বোচ্চ সরল, বাগমুক্ত এবং ইন্টারভিউয়ের জন্য আদর্শ সমাধান।",
          en: "Minimal branching, zero mutation of input, crystal-clear logic.",
        },
        cons: {
          bn: "ইনপুট সাজানো না থাকলে কাজ করে না।",
          en: "Requires the input list to already be sorted and non-overlapping.",
        },
        code: {
          js: `function insertWindow(intervals, newInterval) {
  const res = [];
  let [start, end] = newInterval;
  let i = 0;
  const n = intervals.length;

  while (i < n && intervals[i][1] < start) {
    res.push([intervals[i][0], intervals[i][1]]);
    i++;
  }
  while (i < n && intervals[i][0] <= end) {
    start = Math.min(start, intervals[i][0]);
    end = Math.max(end, intervals[i][1]);
    i++;
  }
  res.push([start, end]);
  while (i < n) {
    res.push([intervals[i][0], intervals[i][1]]);
    i++;
  }
  return res;
}`,
          csharp: `using System;
using System.Collections.Generic;

public int[][] InsertWindow(int[][] intervals, int[] newInterval) {
    var res = new List<int[]>(intervals.Length + 1);
    int start = newInterval[0], end = newInterval[1];
    int i = 0, n = intervals.Length;

    while (i < n && intervals[i][1] < start) {
        res.Add(new[] { intervals[i][0], intervals[i][1] });
        i++;
    }
    while (i < n && intervals[i][0] <= end) {
        start = Math.Min(start, intervals[i][0]);
        end = Math.Max(end, intervals[i][1]);
        i++;
    }
    res.Add(new[] { start, end });
    while (i < n) {
        res.Add(new[] { intervals[i][0], intervals[i][1] });
        i++;
    }
    return res.ToArray();
}`,
          c: `#include <stdlib.h>

typedef struct { int start; int end; } Interval;

Interval *insertWindow(const Interval *intervals, int n, Interval newIv, int *outLen) {
    Interval *res = malloc((size_t)(n + 1) * sizeof(Interval));
    int start = newIv.start, end = newIv.end;
    int i = 0, m = 0;

    while (i < n && intervals[i].end < start) {
        res[m++] = intervals[i++];
    }
    while (i < n && intervals[i].start <= end) {
        if (intervals[i].start < start) start = intervals[i].start;
        if (intervals[i].end > end) end = intervals[i].end;
        i++;
    }
    res[m++] = (Interval){ start, end };
    while (i < n) {
        res[m++] = intervals[i++];
    }
    *outLen = m;
    return res;
}`,
          rust: `pub fn insert_window(intervals: &[[i32; 2]], new_interval: [i32; 2]) -> Vec<[i32; 2]> {
    let mut res = Vec::with_capacity(intervals.len() + 1);
    let mut start = new_interval[0];
    let mut end = new_interval[1];
    let mut i = 0;

    while i < intervals.len() && intervals[i][1] < start {
        res.push(intervals[i]);
        i += 1;
    }
    while i < intervals.len() && intervals[i][0] <= end {
        start = start.min(intervals[i][0]);
        end = end.max(intervals[i][1]);
        i += 1;
    }
    res.push([start, end]);
    while i < intervals.len() {
        res.push(intervals[i]);
        i += 1;
    }
    res
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "ইনপুট আগেই সাজানো থাকায় ৩-ফেজ `O(n)` লিনিয়ার স্ক্যান হলো সবচেয়ে পরিচ্ছন্ন ও দ্রুততম সমাধান।",
        en: "The 3-phase `O(n)` linear scan exploits the sorted invariant directly with minimal code and optimal speed.",
      },
      rows: [
        {
          label: "Append + Sort + Merge",
          time: "O(n log n)",
          space: "O(n)",
          bestWhen: { bn: "ইনপুট সাজানো না থাকলে", en: "Input is unsorted" },
          verdict: { bn: "অতিরিক্ত সর্টিং", en: "Redundant sort" },
        },
        {
          label: "Binary Search + Merge",
          time: "O(n)",
          space: "O(n)",
          bestWhen: { bn: "ইন-প্লেস স্ট্রাকচারে খুঁজতে", en: "Practice lower-bound search" },
          verdict: { bn: "ভালো", en: "Good" },
        },
        {
          label: "3-Phase Linear Scan",
          time: "O(n)",
          space: "O(n)",
          bestWhen: { bn: "সাজানো ও ওভারল্যাপমুক্ত তালিকা", en: "Sorted disjoint intervals" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "স্পর্শকাতর প্রান্তে ভুল শর্ত (`<` বনাম `<=`): `[1,3]` আর `[3,5]` মার্জ করার জন্য ফেজ ২-এ `intervals[i][0] <= end` ব্যবহার করতে হবে।",
        en: "Using `<` instead of `<=` in Phase 2 fails to merge touching intervals like `[1,3]` and `[3,5]`.",
      },
      {
        bn: "ফেজ ২ শেষে `[start, end]` পুশ করতে ভুলে যাওয়া — `intervals` ফাঁকা হলেও `newInterval` অবশ্যই আউটপুটে থাকবে।",
        en: "Forgetting to push `[start, end]` after Phase 2 drops `newInterval` when `intervals` is empty or strictly after it.",
      },
    ],
    entryFn: "insertWindow",
    starterCode: {
      js: `function insertWindow(intervals, newInterval) {
  // Insert newInterval into sorted non-overlapping intervals and merge overlaps
  return [];
}`,
      csharp: `public class Solution {
    public int[][] InsertWindow(int[][] intervals, int[] newInterval) {
        return new int[0][];
    }
}`,
      c: `typedef struct { int start; int end; } Interval;

Interval *insertWindow(const Interval *intervals, int n, Interval newIv, int *outLen) {
    *outLen = 0;
    return 0;
}`,
      rust: `pub fn insert_window(intervals: &[[i32; 2]], new_interval: [i32; 2]) -> Vec<[i32; 2]> {
    Vec::new()
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: "[[1,3],[6,9]], [2,5]",
        argsJson: "[[[1,3],[6,9]],[2,5]]",
        expectedJson: "[[1,5],[6,9]]",
      },
      {
        id: "t2",
        inputDisplay: "[[1,2],[3,5],[6,7],[8,10],[12,16]], [4,8]",
        argsJson: "[[[1,2],[3,5],[6,7],[8,10],[12,16]],[4,8]]",
        expectedJson: "[[1,2],[3,10],[12,16]]",
      },
      {
        id: "t3",
        inputDisplay: "[], [5,7]",
        argsJson: "[[],[5,7]]",
        expectedJson: "[[5,7]]",
        explanation: { bn: "ফাঁকা তালিকায় সরাসরি নতুন উইন্ডো বসবে।", en: "Empty list returns only the new interval." },
      },
      {
        id: "t4",
        inputDisplay: "[[5,8],[10,12]], [1,3]",
        argsJson: "[[[5,8],[10,12]],[1,3]]",
        expectedJson: "[[1,3],[5,8],[10,12]]",
        explanation: { bn: "সব ইন্টারভালের আগে যুক্ত হয়।", en: "Inserted completely before all existing windows." },
      },
      {
        id: "t5",
        inputDisplay: "[[1,3],[4,5]], [3,4]",
        argsJson: "[[[1,3],[4,5]],[3,4]]",
        expectedJson: "[[1,5]]",
        explanation: { bn: "স্পর্শকাতর প্রান্তে দুটি উইন্ডো একীভূত হয়।", en: "Touching endpoints bridge both windows into `[1,5]`." },
      },
    ],
    relatedLessonSlug: "problem-solving-big-o",
  },
  {
    slug: "min-overlap-removals",
    number: 50,
    patternId: "intervals",
    difficulty: "Medium",
    rating: 1350,
    title: {
      bn: "ন্যূনতম ওভারল্যাপ অপসারণ",
      en: "Minimum Overlap Removals",
    },
    summary: {
      bn: "বাকি ইন্টারভালগুলোকে সম্পূর্ণ ওভারল্যাপমুক্ত রাখতে সর্বনিম্ন কতটি ইন্টারভাল বাদ দিতে হবে তা নির্ণয় করুন।",
      en: "Find the minimum number of intervals to remove so that all remaining intervals are non-overlapping.",
    },
    statement: [
      {
        bn: "একটি বুকিং সিস্টেমে `intervals` অ্যারেতে প্রতিটি ইন্টারভাল `[start, end]` আকারে দেওয়া আছে (যেখানে `start < end`)।",
        en: "Given an array `intervals` where each element is `[start, end]` with `start < end`.",
      },
      {
        bn: "বাকি সব ইন্টারভাল যেন পরস্পরের সাথে ওভারল্যাপ না করে তার জন্য সর্বনিম্ন কতটি ইন্টারভাল বাদ দিতে হবে তা রিটার্ন করুন। মনে রাখবেন: শুধু প্রান্ত স্পর্শ করলে (যেমন `[1, 2]` এবং `[2, 3]`) সেগুলোকে ওভারল্যাপিং ধরা **হবে না**।",
        en: "Return the minimum number of intervals to remove so the rest do not overlap. Intervals that only touch at an endpoint (like `[1, 2]` and `[2, 3]`) are **not** overlapping.",
      },
    ],
    examples: [
      {
        input: "intervals = [[1,2],[2,3],[3,4],[1,3]]",
        output: "1",
        explanation: {
          bn: "শুধু `[1,3]` বাদ দিলেই বাকি তিনটি `[1,2], [2,3], [3,4]` পরস্পর ওভারল্যাপমুক্ত থাকে।",
          en: "Removing `[1,3]` leaves `[1,2]`, `[2,3]`, and `[3,4]`, which only touch at endpoints.",
        },
      },
      {
        input: "intervals = [[1,2],[1,2],[1,2]]",
        output: "2",
        explanation: {
          bn: "একটি রেখে বাকি ২টি `[1,2]` বাদ দিতে হবে।",
          en: "Keep one `[1,2]` and remove the other two.",
        },
      },
    ],
    constraints: [
      "0 <= intervals.length <= 10^5",
      "intervals[i].length == 2",
      "-10^5 <= start < end <= 10^5",
    ],
    hints: [
      {
        bn: "ন্যূনতম ইন্টারভাল বাদ দেওয়া মানে হলো সর্বোচ্চ সংখ্যক ওভারল্যাপমুক্ত ইন্টারভাল রাখা (`n - maxKept`)।",
        en: "Minimizing removals is identical to maximizing the count of mutually non-overlapping intervals (`n - maxKept`).",
      },
      {
        bn: "সবচেয়ে তাড়াতাড়ি শেষ হয় (`end` ছোট) এমন ইন্টারভাল রাখলে পরের ইন্টারভালগুলোর জন্য সবচেয়ে বেশি জায়গা খালি থাকে।",
        en: "Always picking the compatible interval that finishes earliest leaves maximum room for the future.",
      },
      {
        bn: "শেষের সময় অনুসারে সাজিয়ে `start >= prevEnd` হলে ইন্টারভালটি রাখুন এবং `prevEnd = end` করুন।",
        en: "Sort by end time ascending; keep whenever `start >= prevEnd` and update `prevEnd = end`.",
      },
    ],
    breakdown: [
      {
        bn: "`intervals.length <= 1` হলে কোনো ওভারল্যাপ অসম্ভব, তাই উত্তর `0`।",
        en: "If `intervals.length <= 1`, return `0` immediately.",
      },
      {
        bn: "ইন্টারভালগুলোর কপি বানিয়ে `end` এর ঊর্ধ্বক্রমে সর্ট করুন।",
        en: "Copy and sort intervals in ascending order of end time.",
      },
      {
        bn: "প্রথম ইন্টারভালটি বেছে নিন (`kept = 1`, `prevEnd = sorted[0][1]`) এবং বাকিগুলোতে `start >= prevEnd` হলে `kept++` ও `prevEnd = end` আপডেট করুন।",
        en: "Select the first interval (`kept = 1`, `prevEnd = sorted[0][1]`). For each subsequent interval with `start >= prevEnd`, increment `kept` and advance `prevEnd`.",
      },
      {
        bn: "শেষে `n - kept` রিটার্ন করুন।",
        en: "Return `intervals.length - kept`.",
      },
    ],
    approaches: [
      {
        id: "brute-backtrack",
        label: {
          bn: "সাবসেট সার্চ (Brute Force)",
          en: "Recursive Subset Search",
        },
        badge: "Brute Force",
        intuition: {
          bn: "শুরুর সময় অনুসারে সাজিয়ে প্রতিটি ইন্টারভালের জন্য দুটি সিদ্ধান্ত নিই: বাদ দেওয়া অথবা (আগেরটির সাথে না মিললে) রাখা।",
          en: "Sort by start time, then recursively branch between skipping or taking each non-overlapping interval.",
        },
        steps: [
          { bn: "ইন্টারভালগুলো `start` অনুসারে সাজান।", en: "Sort intervals by start time ascending." },
          { bn: "প্রতি সূচকে বর্তমানটি নেওয়া সম্ভব (`start >= prevEnd`) হলে দুটি শাখার সর্বোচ্চ মান খুঁজুন।", en: "At index `i`, take the max of skipping `i` or taking `i` (when compatible)." },
          { bn: "`n - maxKept` রিটার্ন করুন।", en: "Return `n - maxKept`." },
        ],
        timeComplexity: "O(2^n)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "প্রতিটি ইন্টারভালের জন্য রাখব/বাদ দেব দুটি শাখা তৈরি হয়।",
          en: "Explores up to two recursive branches per interval.",
        },
        spaceExplain: {
          bn: "সর্বোচ্চ কল-স্ট্যাক গভীরতা `n`।",
          en: "Recursion depth is linear in `n`.",
        },
        pros: {
          bn: "সর্বোচ্চ সঠিকতার নিশ্চয়তা বোঝাতে সহায়ক।",
          en: "Directly enumerates valid non-overlapping subsets.",
        },
        cons: {
          bn: "বড় ইনপুটে এক্সপোনেনশিয়াল সময়ের কারণে টাইমআউট হয়।",
          en: "Exponential blow-up makes it unusable beyond tiny inputs.",
        },
        code: {
          js: `function minOverlapRemovals(intervals) {
  const n = intervals.length;
  if (n <= 1) return 0;
  const sorted = intervals.map(([s, e]) => [s, e]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  function maxKeep(i, prevEnd) {
    if (i === n) return 0;
    let best = maxKeep(i + 1, prevEnd);
    if (sorted[i][0] >= prevEnd) {
      best = Math.max(best, 1 + maxKeep(i + 1, sorted[i][1]));
    }
    return best;
  }
  return n - maxKeep(0, -Infinity);
}`,
          csharp: `using System;
using System.Linq;

public int MinOverlapRemovals(int[][] intervals) {
    int n = intervals.Length;
    if (n <= 1) return 0;
    var sorted = intervals.OrderBy(iv => iv[0]).ThenBy(iv => iv[1]).ToArray();

    int MaxKeep(int i, int prevEnd) {
        if (i == n) return 0;
        int best = MaxKeep(i + 1, prevEnd);
        if (sorted[i][0] >= prevEnd) {
            best = Math.Max(best, 1 + MaxKeep(i + 1, sorted[i][1]));
        }
        return best;
    }
    return n - MaxKeep(0, int.MinValue);
}`,
          c: `#include <limits.h>
#include <stdlib.h>

typedef struct { int start; int end; } Interval;

static int cmpStart(const void *a, const void *b) {
    const Interval *x = (const Interval *)a;
    const Interval *y = (const Interval *)b;
    if (x->start != y->start) return (x->start > y->start) - (x->start < y->start);
    return (x->end > y->end) - (x->end < y->end);
}

static int maxKeep(const Interval *arr, int n, int i, int prevEnd) {
    if (i == n) return 0;
    int best = maxKeep(arr, n, i + 1, prevEnd);
    if (arr[i].start >= prevEnd) {
        int take = 1 + maxKeep(arr, n, i + 1, arr[i].end);
        if (take > best) best = take;
    }
    return best;
}

int minOverlapRemovals(const Interval *intervals, int n) {
    if (n <= 1) return 0;
    Interval *arr = malloc((size_t)n * sizeof(Interval));
    for (int i = 0; i < n; i++) arr[i] = intervals[i];
    qsort(arr, (size_t)n, sizeof(Interval), cmpStart);
    int ans = n - maxKeep(arr, n, 0, INT_MIN);
    free(arr);
    return ans;
}`,
          rust: `pub fn min_overlap_removals(intervals: &[[i32; 2]]) -> i32 {
    let n = intervals.len();
    if n <= 1 { return 0; }
    let mut sorted = intervals.to_vec();
    sorted.sort_unstable_by_key(|iv| (iv[0], iv[1]));

    fn max_keep(arr: &[[i32; 2]], i: usize, prev_end: i32) -> i32 {
        if i == arr.len() { return 0; }
        let mut best = max_keep(arr, i + 1, prev_end);
        if arr[i][0] >= prev_end {
            best = best.max(1 + max_keep(arr, i + 1, arr[i][1]));
        }
        best
    }
    n as i32 - max_keep(&sorted, 0, i32::MIN)
}`,
        },
      },
      {
        id: "better-dp",
        label: {
          bn: "LIS-ধাঁচের ডাইনামিক প্রোগ্রামিং",
          en: "LIS-Style Dynamic Programming",
        },
        badge: "Better",
        intuition: {
          bn: "প্রতিটি ইন্টারভাল `i` পর্যন্ত শেষ হওয়া দীর্ঘতম ওভারল্যাপমুক্ত শৃঙ্খল `dp[i]` বের করি।",
          en: "Compute `dp[i]` as the maximum number of non-overlapping intervals ending with interval `i` after sorting by start time.",
        },
        steps: [
          { bn: "শুরুর সময় অনুসারে সর্ট করে `dp` অ্যারে সব `1` দিয়ে শুরু করুন।", en: "Sort by start time and initialize `dp[i] = 1`." },
          { bn: "প্রতিটি `j < i` এর জন্য `sorted[j][1] <= sorted[i][0]` হলে `dp[i] = max(dp[i], dp[j] + 1)`।", en: "For each `j < i` with `sorted[j][1] <= sorted[i][0]`, relax `dp[i]`." },
          { bn: "`n - max(dp)` রিটার্ন করুন।", en: "Return `n - max(dp)`." },
        ],
        timeComplexity: "O(n^2)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "নেস্টেড লুপে প্রতিটি জোড়া `(j, i)` পরীক্ষা হয়।",
          en: "Double loop checks all earlier compatible intervals.",
        },
        spaceExplain: {
          bn: "সর্টেড কপি ও `dp` অ্যারের জন্য `O(n)` মেমরি।",
          en: "Linear array storage for `dp` and sorted copy.",
        },
        pros: {
          bn: "ওজনযুক্ত ইন্টারভাল শিডিউলিং সমস্যায়ও এই পদ্ধতি প্রসারিত করা যায়।",
          en: "Generalizes cleanly to weighted interval scheduling.",
        },
        cons: {
          bn: "`n = 10^5` হলে `O(n^2)` টাইমআউট করবে।",
          en: "Too slow for large `n` when intervals are unweighted.",
        },
        code: {
          js: `function minOverlapRemovals(intervals) {
  const n = intervals.length;
  if (n <= 1) return 0;
  const sorted = intervals.map(([s, e]) => [s, e]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const dp = new Array(n).fill(1);
  let maxKeep = 1;
  for (let i = 1; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (sorted[j][1] <= sorted[i][0]) {
        dp[i] = Math.max(dp[i], dp[j] + 1);
      }
    }
    maxKeep = Math.max(maxKeep, dp[i]);
  }
  return n - maxKeep;
}`,
          csharp: `using System;
using System.Linq;

public int MinOverlapRemovals(int[][] intervals) {
    int n = intervals.Length;
    if (n <= 1) return 0;
    var sorted = intervals.OrderBy(iv => iv[0]).ThenBy(iv => iv[1]).ToArray();
    var dp = new int[n];
    int maxKeep = 1;
    for (int i = 0; i < n; i++) {
        dp[i] = 1;
        for (int j = 0; j < i; j++) {
            if (sorted[j][1] <= sorted[i][0]) {
                dp[i] = Math.Max(dp[i], dp[j] + 1);
            }
        }
        maxKeep = Math.Max(maxKeep, dp[i]);
    }
    return n - maxKeep;
}`,
          c: `#include <stdlib.h>

typedef struct { int start; int end; } Interval;

static int cmpStart(const void *a, const void *b) {
    const Interval *x = (const Interval *)a;
    const Interval *y = (const Interval *)b;
    if (x->start != y->start) return (x->start > y->start) - (x->start < y->start);
    return (x->end > y->end) - (x->end < y->end);
}

int minOverlapRemovals(const Interval *intervals, int n) {
    if (n <= 1) return 0;
    Interval *arr = malloc((size_t)n * sizeof(Interval));
    int *dp = malloc((size_t)n * sizeof(int));
    for (int i = 0; i < n; i++) arr[i] = intervals[i];
    qsort(arr, (size_t)n, sizeof(Interval), cmpStart);

    int maxKeep = 1;
    for (int i = 0; i < n; i++) {
        dp[i] = 1;
        for (int j = 0; j < i; j++) {
            if (arr[j].end <= arr[i].start && dp[j] + 1 > dp[i]) {
                dp[i] = dp[j] + 1;
            }
        }
        if (dp[i] > maxKeep) maxKeep = dp[i];
    }
    free(arr);
    free(dp);
    return n - maxKeep;
}`,
          rust: `pub fn min_overlap_removals(intervals: &[[i32; 2]]) -> i32 {
    let n = intervals.len();
    if n <= 1 { return 0; }
    let mut sorted = intervals.to_vec();
    sorted.sort_unstable_by_key(|iv| (iv[0], iv[1]));
    let mut dp = vec![1; n];
    let mut max_keep = 1;
    for i in 1..n {
        for j in 0..i {
            if sorted[j][1] <= sorted[i][0] {
                dp[i] = dp[i].max(dp[j] + 1);
            }
        }
        max_keep = max_keep.max(dp[i]);
    }
    n as i32 - max_keep
}`,
        },
      },
      {
        id: "optimal-greedy-end",
        label: {
          bn: "শেষ সময় অনুসারে গ্রিডি নির্বাচন",
          en: "Greedy by Earliest End Time",
        },
        badge: "Optimal",
        intuition: {
          bn: "অ্যাক্টিভিটি সিলেকশন নীতি: সবচেয়ে আগে শেষ হওয়া ইন্টারভালটি রাখলে বাকি সময়ের জন্য সর্বোচ্চ জায়গা অবশিষ্ট থাকে।",
          en: "Classic activity selection: greedily keeping the compatible interval with the earliest end time always leaves maximum remaining timeline.",
        },
        steps: [
          { bn: "ইন্টারভালগুলোর কপি বানিয়ে `end` এর ঊর্ধ্বক্রমে সর্ট করুন।", en: "Sort a copy ascending by `end` time." },
          { bn: "`kept = 1`, `prevEnd = sorted[0][1]` সেট করুন।", en: "Initialize `kept = 1` and `prevEnd = sorted[0][1]`." },
          { bn: "`i = 1..n-1`: `sorted[i][0] >= prevEnd` হলে `kept++` ও `prevEnd = sorted[i][1]`। শেষে `n - kept` রিটার্ন করুন।", en: "For each later interval starting at or after `prevEnd`, increment `kept` and update `prevEnd`. Return `n - kept`." },
        ],
        timeComplexity: "O(n log n)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "সর্টিংয়ে `O(n log n)` এবং পরবর্তী স্ক্যানে `O(n)` সময় লাগে।",
          en: "Dominated by the single sort; the greedy sweep is linear.",
        },
        spaceExplain: {
          bn: "ইনপুট অপরিবর্তিত রাখতে একটি কপি/সর্ট বাফারের জন্য `O(n)` (ইন-প্লেস সর্ট করলে `O(1)` অতিরিক্ত লজিক মেমরি)।",
          en: "Uses `O(n)` to keep the input unmutated (sorting in-place lowers auxiliary space to sort stack).",
        },
        pros: {
          bn: "দ্রুততম, গাণিতিকভাবে প্রমাণিত গ্রিডি সমাধান।",
          en: "Optimal time, proven correct by exchange argument, and concise.",
        },
        cons: {
          bn: "ইন্টারভালের ওজন আলাদা হলে (Weighted Interval Scheduling) এই গ্রিডি কাজ করে না।",
          en: "Fails if intervals have arbitrary weights/profits.",
        },
        code: {
          js: `function minOverlapRemovals(intervals) {
  const n = intervals.length;
  if (n <= 1) return 0;
  const sorted = intervals.map(([s, e]) => [s, e]).sort((a, b) => a[1] - b[1]);
  let kept = 1;
  let prevEnd = sorted[0][1];
  for (let i = 1; i < n; i++) {
    if (sorted[i][0] >= prevEnd) {
      kept++;
      prevEnd = sorted[i][1];
    }
  }
  return n - kept;
}`,
          csharp: `using System;
using System.Linq;

public int MinOverlapRemovals(int[][] intervals) {
    int n = intervals.Length;
    if (n <= 1) return 0;
    var sorted = intervals.OrderBy(iv => iv[1]).ToArray();
    int kept = 1;
    int prevEnd = sorted[0][1];
    for (int i = 1; i < n; i++) {
        if (sorted[i][0] >= prevEnd) {
            kept++;
            prevEnd = sorted[i][1];
        }
    }
    return n - kept;
}`,
          c: `#include <stdlib.h>

typedef struct { int start; int end; } Interval;

static int cmpEnd(const void *a, const void *b) {
    const Interval *x = (const Interval *)a;
    const Interval *y = (const Interval *)b;
    return (x->end > y->end) - (x->end < y->end);
}

int minOverlapRemovals(const Interval *intervals, int n) {
    if (n <= 1) return 0;
    Interval *arr = malloc((size_t)n * sizeof(Interval));
    for (int i = 0; i < n; i++) arr[i] = intervals[i];
    qsort(arr, (size_t)n, sizeof(Interval), cmpEnd);

    int kept = 1;
    int prevEnd = arr[0].end;
    for (int i = 1; i < n; i++) {
        if (arr[i].start >= prevEnd) {
            kept++;
            prevEnd = arr[i].end;
        }
    }
    free(arr);
    return n - kept;
}`,
          rust: `pub fn min_overlap_removals(intervals: &[[i32; 2]]) -> i32 {
    let n = intervals.len();
    if n <= 1 { return 0; }
    let mut sorted = intervals.to_vec();
    sorted.sort_unstable_by_key(|iv| iv[1]);

    let mut kept = 1;
    let mut prev_end = sorted[0][1];
    for iv in sorted.iter().skip(1) {
        if iv[0] >= prev_end {
            kept += 1;
            prev_end = iv[1];
        }
    }
    n as i32 - kept
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "সব ইন্টারভালের গুরুত্ব সমান হওয়ায় `end` সময় অনুসারে সর্ট করে গ্রিডি নির্বাচন করাই সর্বোত্তম `O(n log n)` কৌশল।",
        en: "Sorting by earliest end time and greedily selecting non-overlapping intervals gives the optimal `O(n log n)` answer.",
      },
      rows: [
        {
          label: "Recursive Subset Search",
          time: "O(2^n)",
          space: "O(n)",
          bestWhen: { bn: "সাবসেট ধারণা যাচাই", en: "Understanding brute space" },
          verdict: { bn: "অদক্ষ", en: "Too slow" },
        },
        {
          label: "LIS-Style DP",
          time: "O(n^2)",
          space: "O(n)",
          bestWhen: { bn: "ওজনযুক্ত ইন্টারভালে", en: "If weights are added" },
          verdict: { bn: "ধীর", en: "Suboptimal" },
        },
        {
          label: "Greedy by End Time",
          time: "O(n log n)",
          space: "O(n)",
          bestWhen: { bn: "ওজনহীন সব কেসে", en: "Standard unweighted case" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "ভুলে `start` অনুসারে সর্ট করে গ্রিডি চালানো: `[1,100]` শুরুতে থাকলে সেটি রেখে অনেকগুলো ছোট ইন্টারভাল হারাতে হতে পারে।",
        en: "Sorting by `start` and greedily taking the first interval fails on `[1,100], [2,3], [3,4]`.",
      },
      {
        bn: "স্পর্শকাতর প্রান্তে `>` ব্যবহার করা: `[1,2]` ও `[2,3]` ওভারল্যাপ করে না, তাই `start >= prevEnd` হতে হবে।",
        en: "Using `start > prevEnd` incorrectly counts touching intervals like `[1,2]` and `[2,3]` as overlapping.",
      },
    ],
    entryFn: "minOverlapRemovals",
    starterCode: {
      js: `function minOverlapRemovals(intervals) {
  // Return minimum removals so remaining intervals do not overlap
  return 0;
}`,
      csharp: `public class Solution {
    public int MinOverlapRemovals(int[][] intervals) {
        return 0;
    }
}`,
      c: `typedef struct { int start; int end; } Interval;

int minOverlapRemovals(const Interval *intervals, int n) {
    return 0;
}`,
      rust: `pub fn min_overlap_removals(intervals: &[[i32; 2]]) -> i32 {
    0
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: "[[1,2],[2,3],[3,4],[1,3]]",
        argsJson: "[[[1,2],[2,3],[3,4],[1,3]]]",
        expectedJson: "1",
      },
      {
        id: "t2",
        inputDisplay: "[[1,2],[1,2],[1,2]]",
        argsJson: "[[[1,2],[1,2],[1,2]]]",
        expectedJson: "2",
      },
      {
        id: "t3",
        inputDisplay: "[[1,2],[2,3],[3,4]]",
        argsJson: "[[[1,2],[2,3],[3,4]]]",
        expectedJson: "0",
        explanation: { bn: "স্পর্শকাতর প্রান্ত ওভারল্যাপ নয়।", en: "Touching intervals do not overlap." },
      },
      {
        id: "t4",
        inputDisplay: "[[1,10],[2,3],[3,4],[4,5]]",
        argsJson: "[[[1,10],[2,3],[3,4],[4,5]]]",
        expectedJson: "1",
        explanation: { bn: "লম্বা `[1,10]` বাদ দিলেই ৩টি ছোট ইন্টারভাল থাকে।", en: "Dropping `[1,10]` preserves all 3 shorter intervals." },
      },
      {
        id: "t5",
        inputDisplay: "[]",
        argsJson: "[[]]",
        expectedJson: "0",
      },
    ],
    relatedLessonSlug: "problem-solving-big-o",
  },
  {
    slug: "rotate-grid-90",
    number: 51,
    patternId: "math-geometry",
    difficulty: "Medium",
    rating: 1300,
    title: {
      bn: "গ্রিড ৯০° ঘড়ির কাঁটার দিকে ঘোরানো",
      en: "Rotate Grid 90° Clockwise",
    },
    summary: {
      bn: "একটি `n x n` বর্গাকার ম্যাট্রিক্সকে ৯০° ঘড়ির কাঁটার দিকে ঘুরিয়ে রিটার্ন করুন — সর্বোত্তম সমাধানে ট্রান্সপোজ + রো রিভার্স ইন-প্লেস!",
      en: "Rotate an `n x n` square matrix 90° clockwise using in-place transpose and row reversal.",
    },
    statement: [
      {
        bn: "একটি `n x n` বর্গাকার ২ডি অ্যারে `matrix` দেওয়া আছে। পুরো গ্রিডটিকে ঘড়ির কাঁটার দিকে **৯০ ডিগ্রি** ঘোরান এবং ঘোরানো ম্যাট্রিক্সটি রিটার্ন করুন।",
        en: "Given an `n x n` square 2D matrix `matrix`, rotate it **90 degrees clockwise** and return the resulting matrix.",
      },
      {
        bn: "অতিরিক্ত ম্যাট্রিক্স বানিয়ে শুরু করতে পারেন, তবে সর্বোত্তম সমাধানটি হবে ইন-প্লেস (`O(1)` অতিরিক্ত মেমরি) ট্রান্সপোজ ও প্রতিটি সারি রিভার্স করার মাধ্যমে।",
        en: "You can start with an auxiliary matrix, then optimize to an in-place `O(1)` extra-space algorithm using transpose followed by reversing each row.",
      },
    ],
    examples: [
      {
        input: "matrix = [[1,2,3],[4,5,6],[7,8,9]]",
        output: "[[7,4,1],[8,5,2],[9,6,3]]",
        explanation: {
          bn: "ট্রান্সপোজ করলে হয় `[[1,4,7],[2,5,8],[3,6,9]]`, তারপর প্রতিটি সারি উল্টালে হয় `[[7,4,1],[8,5,2],[9,6,3]]`।",
          en: "Transposing yields `[[1,4,7],[2,5,8],[3,6,9]]`; reversing each row produces `[[7,4,1],[8,5,2],[9,6,3]]`.",
        },
      },
      {
        input: "matrix = [[1,2],[3,4]]",
        output: "[[3,1],[4,2]]",
        explanation: {
          bn: "উপরের সারি `[1,2]` ডান কলাম হয় এবং নিচের সারি `[3,4]` বাম কলাম হয়।",
          en: "The top row becomes the rightmost column and the bottom row becomes the leftmost column.",
        },
      },
    ],
    constraints: [
      "1 <= n <= 200",
      "matrix.length == n && matrix[i].length == n",
      "-1000 <= matrix[i][j] <= 1000",
    ],
    hints: [
      {
        bn: "৯০° ঘড়ির কাঁটার দিকে ঘোরানো মানে `(r, c)` অবস্থান যায় `(c, n - 1 - r)` অবস্থানে।",
        en: "A 90° clockwise rotation maps element `(r, c)` to `(c, n - 1 - r)`.",
      },
      {
        bn: "এই রূপান্তরটিকে দুটি সহজ ধাপে ভাঙা যায়: `(r, c) -> (c, r)` (ট্রান্সপোজ), তারপর `(c, r) -> (c, n - 1 - r)` (সারি রিভার্স)।",
        en: "Factor `(r, c) -> (c, n - 1 - r)` into transpose `(r, c) -> (c, r)` plus row reverse `(c, r) -> (c, n - 1 - r)`.",
      },
      {
        bn: "ট্রান্সপোজ করার সময় কেবল কর্ণের উপরের ত্রিভুজে (`c = r + 1..n-1`) সোয়াপ করুন, নইলে দুবার সোয়াপ হয়ে আগের অবস্থায় ফিরে যাবে!",
        en: "When transposing, iterate only `c > r`; swapping the full grid swaps every pair twice and cancels out.",
      },
    ],
    breakdown: [
      {
        bn: "ম্যাট্রিক্সের আকার `n = matrix.length` বের করুন।",
        en: "Read the dimension `n = matrix.length`.",
      },
      {
        bn: "ধাপ ১ (ট্রান্সপোজ): প্রতিটি `r` এর জন্য `c = r + 1` থেকে `n - 1` পর্যন্ত `matrix[r][c]` ও `matrix[c][r]` সোয়াপ করুন।",
        en: "Step 1 (Transpose): For `0 <= r < n` and `r < c < n`, swap `matrix[r][c]` with `matrix[c][r]`.",
      },
      {
        bn: "ধাপ ২ (সারি রিভার্স): প্রতিটি সারিতে দুই পয়েন্টার `left = 0`, `right = n - 1` দিয়ে উপাদান সোয়াপ করে উল্টে দিন।",
        en: "Step 2 (Reverse rows): Reverse each row in-place with left/right pointers.",
      },
    ],
    approaches: [
      {
        id: "brute-extra-matrix",
        label: {
          bn: "নতুন ম্যাট্রিক্সে ম্যাপিং",
          en: "Extra Matrix Coordinate Mapping",
        },
        badge: "Brute Force",
        intuition: {
          bn: "একটি নতুন `n x n` ম্যাট্রিক্স তৈরি করে সরাসরি `res[c][n - 1 - r] = matrix[r][c]` সূত্রে মান বসাই।",
          en: "Allocate a fresh `n x n` grid and copy every cell to its exact rotated coordinate `(c, n - 1 - r)`.",
        },
        steps: [
          { bn: "নতুন `n x n` অ্যারে `res` তৈরি করুন।", en: "Allocate an `n x n` matrix `res`." },
          { bn: "প্রতিটি `(r, c)` এর জন্য `res[c][n - 1 - r] = matrix[r][c]`।", en: "Assign `res[c][n - 1 - r] = matrix[r][c]`." },
          { bn: "`res` রিটার্ন করুন।", en: "Return `res`." },
        ],
        timeComplexity: "O(n^2)",
        spaceComplexity: "O(n^2)",
        timeExplain: {
          bn: "প্রতিটি সেল একবার পড়া ও একবার লেখা হয়।",
          en: "Every cell is read and written once.",
        },
        spaceExplain: {
          bn: "সম্পূর্ণ নতুন `n x n` ম্যাট্রিক্স বরাদ্দ করতে হয়।",
          en: "Requires an extra `n x n` grid.",
        },
        pros: {
          bn: "এক নজরেই সূত্র স্পষ্ট এবং মূল ম্যাট্রিক্স অপরিবর্তিত থাকে।",
          en: "Super readable formula and leaves the input matrix unchanged.",
        },
        cons: {
          bn: "অতিরিক্ত `O(n^2)` মেমরি খরচ করে।",
          en: "Uses quadratic extra memory.",
        },
        code: {
          js: `function rotateGrid90(matrix) {
  const n = matrix.length;
  const res = Array.from({ length: n }, () => new Array(n));
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      res[c][n - 1 - r] = matrix[r][c];
    }
  }
  return res;
}`,
          csharp: `public int[][] RotateGrid90(int[][] matrix) {
    int n = matrix.Length;
    var res = new int[n][];
    for (int r = 0; r < n; r++) res[r] = new int[n];
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < n; c++) {
            res[c][n - 1 - r] = matrix[r][c];
        }
    }
    return res;
}`,
          c: `#include <stdlib.h>

int **rotateGrid90Copy(int **matrix, int n) {
    int **res = malloc((size_t)n * sizeof(int *));
    for (int r = 0; r < n; r++) {
        res[r] = malloc((size_t)n * sizeof(int));
    }
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < n; c++) {
            res[c][n - 1 - r] = matrix[r][c];
        }
    }
    return res;
}`,
          rust: `pub fn rotate_grid_90(matrix: &[Vec<i32>]) -> Vec<Vec<i32>> {
    let n = matrix.len();
    let mut res = vec![vec![0; n]; n];
    for r in 0..n {
        for c in 0..n {
            res[c][n - 1 - r] = matrix[r][c];
        }
    }
    res
}`,
        },
      },
      {
        id: "better-layer-ring",
        label: {
          bn: "স্তরভিত্তিক ৪-পথে ইন-প্লেস রোটেশন",
          en: "Layer-by-Layer 4-Way Swap",
        },
        badge: "Better",
        intuition: {
          bn: "বাইরের বর্ডার থেকে ভিতরের স্তরে গিয়ে প্রতি ৪টি সংশ্লিষ্ট সেলকে এক চক্রে ঘোরাই।",
          en: "Peel the matrix into concentric rings and cycle 4 corresponding cells at a time.",
        },
        steps: [
          { bn: "`top = 0`, `bottom = n - 1` ধরে প্রতিটি রিংয়ের জন্য `i = 0..bottom-top-1` ঘুরুন।", en: "Iterate ring bounds `l = 0, r = n - 1` and offset `i` across the top edge." },
          { bn: "টপ-লেফট সংরক্ষণ করে নিচ->বাম->টপ->ডান ক্রমে ৪টি মান ঘোরান।", en: "Save top-left and perform a 4-way cyclic shift in-place." },
          { bn: "`l++`, `r--` করে ভিতরের স্তরে যান।", en: "Shrink bounds inward until `l >= r`." },
        ],
        timeComplexity: "O(n^2)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "প্রতিটি সেল ঠিক একবার ৪-পথে সোয়াপ হয়।",
          en: "Each cell participates in one 4-way rotation.",
        },
        spaceExplain: {
          bn: "মাত্র একটি টেম্পোরারি ভ্যারিয়েবল লাগে।",
          en: "Uses only a single temporary scalar.",
        },
        pros: {
          bn: "এক পাসে `O(1)` স্পেসে কাজ সম্পন্ন হয়।",
          en: "True single-pass `O(1)` auxiliary space.",
        },
        cons: {
          bn: "সূচকের হিসাব একটু জটিল — ভুল হওয়া সহজ।",
          en: "Index arithmetic is more error-prone under interview pressure.",
        },
        code: {
          js: `function rotateGrid90(matrix) {
  let left = 0;
  let right = matrix.length - 1;
  while (left < right) {
    for (let i = 0; i < right - left; i++) {
      const top = left;
      const bottom = right;
      const topLeft = matrix[top][left + i];
      matrix[top][left + i] = matrix[bottom - i][left];
      matrix[bottom - i][left] = matrix[bottom][right - i];
      matrix[bottom][right - i] = matrix[top + i][right];
      matrix[top + i][right] = topLeft;
    }
    left++;
    right--;
  }
  return matrix;
}`,
          csharp: `public int[][] RotateGrid90(int[][] matrix) {
    int left = 0, right = matrix.Length - 1;
    while (left < right) {
        for (int i = 0; i < right - left; i++) {
            int top = left, bottom = right;
            int topLeft = matrix[top][left + i];
            matrix[top][left + i] = matrix[bottom - i][left];
            matrix[bottom - i][left] = matrix[bottom][right - i];
            matrix[bottom][right - i] = matrix[top + i][right];
            matrix[top + i][right] = topLeft;
        }
        left++;
        right--;
    }
    return matrix;
}`,
          c: `void rotateGrid90(int **matrix, int n) {
    int left = 0, right = n - 1;
    while (left < right) {
        for (int i = 0; i < right - left; i++) {
            int top = left, bottom = right;
            int topLeft = matrix[top][left + i];
            matrix[top][left + i] = matrix[bottom - i][left];
            matrix[bottom - i][left] = matrix[bottom][right - i];
            matrix[bottom][right - i] = matrix[top + i][right];
            matrix[top + i][right] = topLeft;
        }
        left++;
        right--;
    }
}`,
          rust: `pub fn rotate_grid_90(matrix: &mut [Vec<i32>]) -> Vec<Vec<i32>> {
    let mut left = 0;
    let mut right = matrix.len().saturating_sub(1);
    while left < right {
        for i in 0..(right - left) {
            let (top, bottom) = (left, right);
            let top_left = matrix[top][left + i];
            matrix[top][left + i] = matrix[bottom - i][left];
            matrix[bottom - i][left] = matrix[bottom][right - i];
            matrix[bottom][right - i] = matrix[top + i][right];
            matrix[top + i][right] = top_left;
        }
        left += 1;
        right -= 1;
    }
    matrix.to_vec()
}`,
        },
      },
      {
        id: "optimal-transpose-reverse",
        label: {
          bn: "ট্রান্সপোজ + সারি রিভার্স (ইন-প্লেস)",
          en: "In-Place Transpose + Reverse Rows",
        },
        badge: "Optimal",
        intuition: {
          bn: "দুটি অত্যন্ত সরল ও ক্যাশ-বান্ধব ইন-প্লেস অপারেশন: প্রথমে প্রধান কর্ণ বরাবর ট্রান্সপোজ, তারপর প্রতিটি সারি উল্টে দেওয়া।",
          en: "Decompose the 90° rotation into two intuitive, cache-friendly in-place steps: transpose, then reverse every row.",
        },
        steps: [
          { bn: "`r = 0..n-1`, `c = r+1..n-1`: `matrix[r][c]` ও `matrix[c][r]` সোয়াপ করুন।", en: "Transpose across the main diagonal (`c > r`)." },
          { bn: "প্রতিটি সারি `r = 0..n-1` ইন-প্লেস রিভার্স করুন।", en: "Reverse each row in-place." },
          { bn: "ঘোরানো `matrix` রিটার্ন করুন।", en: "Return the rotated matrix." },
        ],
        timeComplexity: "O(n^2)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "দুটি সহজ নেস্টেড পাসে `O(n^2)` অপারেশন।",
          en: "Two simple quadratic sweeps with low constant factor.",
        },
        spaceExplain: {
          bn: "কোনো অতিরিক্ত অ্যারে বা রিকার্সন নেই।",
          en: "Strict `O(1)` auxiliary space.",
        },
        pros: {
          bn: "কোড অত্যন্ত সংক্ষিপ্ত, সহজে মনে রাখা যায় এবং ভুল হওয়ার ঝুঁকি কম।",
          en: "Cleanest, easiest to derive and verify without index bugs.",
        },
        cons: {
          bn: "ম্যাট্রিক্সটি ইন-প্লেস পরিবর্তন করে (অপরিবর্তিত কপি চাইলে আগে ক্লোন করতে হবে)।",
          en: "Mutates the input matrix in-place.",
        },
        code: {
          js: `function rotateGrid90(matrix) {
  const n = matrix.length;
  for (let r = 0; r < n; r++) {
    for (let c = r + 1; c < n; c++) {
      const tmp = matrix[r][c];
      matrix[r][c] = matrix[c][r];
      matrix[c][r] = tmp;
    }
  }
  for (let r = 0; r < n; r++) {
    let left = 0;
    let right = n - 1;
    while (left < right) {
      const tmp = matrix[r][left];
      matrix[r][left] = matrix[r][right];
      matrix[r][right] = tmp;
      left++;
      right--;
    }
  }
  return matrix;
}`,
          csharp: `public int[][] RotateGrid90(int[][] matrix) {
    int n = matrix.Length;
    for (int r = 0; r < n; r++) {
        for (int c = r + 1; c < n; c++) {
            (matrix[r][c], matrix[c][r]) = (matrix[c][r], matrix[r][c]);
        }
    }
    for (int r = 0; r < n; r++) {
        int left = 0, right = n - 1;
        while (left < right) {
            (matrix[r][left], matrix[r][right]) = (matrix[r][right], matrix[r][left]);
            left++;
            right--;
        }
    }
    return matrix;
}`,
          c: `void rotateGrid90(int **matrix, int n) {
    for (int r = 0; r < n; r++) {
        for (int c = r + 1; c < n; c++) {
            int tmp = matrix[r][c];
            matrix[r][c] = matrix[c][r];
            matrix[c][r] = tmp;
        }
    }
    for (int r = 0; r < n; r++) {
        int left = 0, right = n - 1;
        while (left < right) {
            int tmp = matrix[r][left];
            matrix[r][left] = matrix[r][right];
            matrix[r][right] = tmp;
            left++;
            right--;
        }
    }
}`,
          rust: `pub fn rotate_grid_90(matrix: &mut [Vec<i32>]) -> Vec<Vec<i32>> {
    let n = matrix.len();
    for r in 0..n {
        for c in (r + 1)..n {
            let tmp = matrix[r][c];
            matrix[r][c] = matrix[c][r];
            matrix[c][r] = tmp;
        }
    }
    for row in matrix.iter_mut() {
        row.reverse();
    }
    matrix.to_vec()
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "ইন-প্লেস ট্রান্সপোজ ও সারি রিভার্স হলো `O(1)` স্পেসে সবচেয়ে সহজ, পরিষ্কার ও বাগ-প্রতিরোধী উপায়।",
        en: "In-place transpose followed by row reversal hits `O(n^2)` time and `O(1)` space with minimal bug surface.",
      },
      rows: [
        {
          label: "Extra Matrix Copy",
          time: "O(n^2)",
          space: "O(n^2)",
          bestWhen: { bn: "ইনপুট অপরিবর্তিত রাখতে", en: "Immutability required" },
          verdict: { bn: "বেশি মেমরি", en: "Extra memory" },
        },
        {
          label: "4-Way Layer Swap",
          time: "O(n^2)",
          space: "O(1)",
          bestWhen: { bn: "এক পাসে সোয়াপ করতে", en: "Strict single pass" },
          verdict: { bn: "ভালো", en: "Good" },
        },
        {
          label: "Transpose + Reverse",
          time: "O(n^2)",
          space: "O(1)",
          bestWhen: { bn: "পরিষ্কার ও দ্রুত ইন-প্লেস", en: "Cleanest in-place" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "ট্রান্সপোজে `c = 0` থেকে শুরু করলে প্রতিটি জোড়া দুবার সোয়াপ হয়ে ম্যাট্রিক্স অপরিবর্তিত থাকবে; অবশ্যই `c = r + 1` থেকে শুরু করুন।",
        en: "Starting the inner transpose loop at `c = 0` swaps every off-diagonal pair twice, undoing the transpose.",
      },
      {
        bn: "ঘড়ির কাঁটার **বিপরীত** (৯০° CCW) ঘোরাতে চাইলে সারি রিভার্সের বদলে **কলাম** রিভার্স করতে হয় (বা আগে সারি রিভার্স তারপর ট্রান্সপোজ)।",
        en: "Reversing columns instead of rows after transpose rotates counter-clockwise rather than clockwise.",
      },
    ],
    entryFn: "rotateGrid90",
    starterCode: {
      js: `function rotateGrid90(matrix) {
  // Rotate the n x n matrix 90 degrees clockwise and return it
  return matrix;
}`,
      csharp: `public class Solution {
    public int[][] RotateGrid90(int[][] matrix) {
        return matrix;
    }
}`,
      c: `void rotateGrid90(int **matrix, int n) {
    // Rotate n x n matrix 90 degrees clockwise in-place
}`,
      rust: `pub fn rotate_grid_90(matrix: &mut [Vec<i32>]) -> Vec<Vec<i32>> {
    matrix.to_vec()
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: "[[1,2,3],[4,5,6],[7,8,9]]",
        argsJson: "[[[1,2,3],[4,5,6],[7,8,9]]]",
        expectedJson: "[[7,4,1],[8,5,2],[9,6,3]]",
      },
      {
        id: "t2",
        inputDisplay: "[[5,1,9,11],[2,4,8,10],[13,3,6,7],[15,14,12,16]]",
        argsJson: "[[[5,1,9,11],[2,4,8,10],[13,3,6,7],[15,14,12,16]]]",
        expectedJson: "[[15,13,2,5],[14,3,4,1],[12,6,8,9],[16,7,10,11]]",
      },
      {
        id: "t3",
        inputDisplay: "[[42]]",
        argsJson: "[[[42]]]",
        expectedJson: "[[42]]",
        explanation: { bn: "`1x1` ম্যাট্রিক্স ঘোরালেও একই থাকে।", en: "A 1x1 matrix is unchanged." },
      },
      {
        id: "t4",
        inputDisplay: "[[1,2],[3,4]]",
        argsJson: "[[[1,2],[3,4]]]",
        expectedJson: "[[3,1],[4,2]]",
      },
      {
        id: "t5",
        inputDisplay: "[[-1,0],[2,-3]]",
        argsJson: "[[[-1,0],[2,-3]]]",
        expectedJson: "[[2,-1],[-3,0]]",
      },
    ],
    relatedLessonSlug: "csharp-loops-arrays",
  },
  {
    slug: "fast-binary-exp",
    number: 52,
    patternId: "math-geometry",
    difficulty: "Medium",
    rating: 1350,
    title: {
      bn: "দ্রুত বাইনারি ঘাত ও মডুলো",
      en: "Fast Binary Exponentiation",
    },
    summary: {
      bn: "`BigInt` বাইনারি এক্সপোনেনশিয়েশন ব্যবহার করে `O(log exp)` সময়ে `(base^exp) % mod` নির্ণয় করুন।",
      en: "Compute `(base^exp) % mod` in `O(log exp)` time without overflow using `BigInt` binary exponentiation.",
    },
    statement: [
      {
        bn: "তিনটি পূর্ণসংখ্যা `base`, `exp` (অ-ঋণাত্মক) এবং `mod` (`mod >= 1`) দেওয়া আছে। আপনাকে `(base^exp) % mod` এর সঠিক মান সাধারণ JavaScript `number` হিসেবে রিটার্ন করতে হবে।",
        en: "Given three integers `base`, non-negative `exp`, and `mod >= 1`, compute `(base^exp) % mod` exactly and return it as a plain JavaScript `number`.",
      },
      {
        bn: "JavaScript-এর সাধারণ `number` (IEEE-754 float64) কেবল `2^53 - 1` পর্যন্ত নির্ভুল গুণ করতে পারে, তাই `(10^9) * (10^9) = 10^18` গুণ করার সময় নির্ভুলতা নষ্ট হয়! এজন্য JS-এ **`BigInt`** (এবং C#/C-তে 64-bit, Rust-এ `u128`) ব্যবহার করে ধাপে ধাপে মডুলো নিন। (`0^0` এর মান প্রচলিতভাবে `1`, তাই `(0^0) % mod = 1 % mod`।)",
        en: "Standard JS numbers lose precision above `2^53 - 1`, so multiplying two values near `10^9` corrupts results. Use **`BigInt`** in JS (returning `Number(result)`), `long`/`uint64_t` in C#/C, and `u128` in Rust to keep modular multiplication exact. Use the convention `0^0 = 1` so `(0^0) % mod = 1 % mod`.",
      },
    ],
    examples: [
      {
        input: "base = 2, exp = 10, mod = 1000",
        output: "24",
        explanation: {
          bn: "`2^10 = 1024`, এবং `1024 % 1000 = 24`।",
          en: "`2^10 = 1024`, and `1024 % 1000 = 24`.",
        },
      },
      {
        input: "base = 123456789, exp = 100000, mod = 1000000007",
        output: "664774002",
        explanation: {
          bn: "বাইনারি এক্সপোনেনশিয়েশন ও `BigInt` মডুলার গুণনে নির্ভুলভাবে মাত্র ~১৭ ধাপে উত্তর পাওয়া যায়।",
          en: "Binary exponentiation with `BigInt` avoids `float64` overflow and finishes in ~17 squaring steps.",
        },
      },
    ],
    constraints: [
      "0 <= base <= 10^9",
      "0 <= exp <= 10^15",
      "1 <= mod <= 10^9",
      "Output fits safely below 2^53 - 1",
    ],
    hints: [
      {
        bn: "যদি `mod === 1` হয় তবে যেকোনো সংখ্যার ভাগশেষ `0` — শুরুতেই সেটি রিটার্ন করুন।",
        en: "Handle `mod === 1` immediately by returning `0` (even when `exp === 0`).",
      },
      {
        bn: "`exp`-এর বাইনারি বিটগুলো দেখুন: বর্তমান বিট `1` হলে `result = (result * base) % mod`, আর প্রতি ধাপে `base = (base * base) % mod` ও `exp >>= 1`।",
        en: "Walk the bits of `exp`: whenever the lowest bit is `1`, multiply `result` by `base` mod `mod`; always square `base` mod `mod` and shift `exp` right.",
      },
      {
        bn: "JavaScript-এ `Number(result)` দিয়ে সাধারণ `number` রিটার্ন করতে ভুলবেন না — `BigInt` সরাসরি `===` পরীক্ষায় মিলবে না।",
        en: "Convert the final `BigInt` back via `Number(result)` so strict equality matches a plain JS `number`.",
      },
    ],
    breakdown: [
      {
        bn: "`const m = BigInt(mod)` নিয়ে `if (m === 1n) return 0;` চেক করুন।",
        en: "Convert `base`, `exp`, and `mod` to `BigInt`; return `0` if `m === 1n`.",
      },
      {
        bn: "`result = 1n` এবং `cur = BigInt(base) % m` ধরে `e > 0n` লুপ চালান।",
        en: "Initialize `result = 1n`, `cur = BigInt(base) % m`, and loop while `e > 0n`.",
      },
      {
        bn: "`if (e & 1n) result = (result * cur) % m;`, এরপর `cur = (cur * cur) % m; e >>= 1n;`।",
        en: "If `e` is odd, multiply `result` by `cur` mod `m`; square `cur` mod `m` and halve `e`.",
      },
      {
        bn: "`return Number(result);` দিয়ে শেষ করুন।",
        en: "Return `Number(result)`.",
      },
    ],
    approaches: [
      {
        id: "brute-linear-mul",
        label: {
          bn: "সরাসরি বারবার গুণ (Brute Force)",
          en: "Repeated Multiplication",
        },
        badge: "Brute Force",
        intuition: {
          bn: "`exp` বার `result = (result * base) % mod` চালিয়ে উত্তর বের করি।",
          en: "Multiply `result` by `base` modulo `mod` exactly `exp` times in a loop.",
        },
        steps: [
          { bn: "`mod === 1` হলে `0` রিটার্ন করুন।", en: "Return `0` if `mod === 1`." },
          { bn: "`exp` বার `result = (result * b) % m` আপডেট করুন।", en: "Loop `exp` times updating `result = (result * b) % m`." },
          { bn: "`Number(result)` রিটার্ন করুন।", en: "Return `Number(result)`." },
        ],
        timeComplexity: "O(exp)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "`exp` এর মান যত বড় হবে লুপ তত বেশি চলবে।",
          en: "Linear in the numerical value of `exp` (exponential in its bit length).",
        },
        spaceExplain: {
          bn: "মাত্র কয়েকটি স্কেলার ভ্যারিয়েবল লাগে।",
          en: "Constant extra space.",
        },
        pros: {
          bn: "মডুলার গুণের মৌলিক ধারণা সহজে বোঝায়।",
          en: "Trivial to verify for small exponents.",
        },
        cons: {
          bn: "`exp = 10^9` বা `10^15` হলে সম্পূর্ণ অচল (টাইমআউট)।",
          en: "Completely infeasible for cryptographic or large exponents.",
        },
        code: {
          js: `function fastModPow(base, exp, mod) {
  const m = BigInt(mod);
  if (m === 1n) return 0;
  const b = BigInt(base) % m;
  let result = 1n;
  for (let i = 0; i < exp; i++) {
    result = (result * b) % m;
  }
  return Number(result);
}`,
          csharp: `public long FastModPow(long baseVal, long exp, long mod) {
    if (mod == 1) return 0;
    long b = ((baseVal % mod) + mod) % mod;
    long result = 1;
    for (long i = 0; i < exp; i++) {
        result = (result * b) % mod;
    }
    return result;
}`,
          c: `#include <stdint.h>

int64_t fastModPow(int64_t base, int64_t exp, int64_t mod) {
    if (mod == 1) return 0;
    uint64_t m = (uint64_t)mod;
    uint64_t b = (uint64_t)(((base % mod) + mod) % mod);
    uint64_t result = 1;
    for (int64_t i = 0; i < exp; i++) {
        result = (result * b) % m;
    }
    return (int64_t)result;
}`,
          rust: `pub fn fast_mod_pow(base: i64, exp: u64, mod_val: i64) -> i64 {
    if mod_val == 1 { return 0; }
    let m = mod_val as u128;
    let b = ((base.rem_euclid(mod_val)) as u128) % m;
    let mut result: u128 = 1;
    for _ in 0..exp {
        result = (result * b) % m;
    }
    result as i64
}`,
        },
      },
      {
        id: "better-recursive-pow",
        label: {
          bn: "রিকার্সিভ বাইনারি এক্সপোনেনশিয়েশন",
          en: "Recursive Binary Exponentiation",
        },
        badge: "Better",
        intuition: {
          bn: "`b^e = (b^(e/2))^2` সূত্র ব্যবহার করে প্রতিটি কলে সূচককে অর্ধেক করে ফেলি।",
          en: "Halve the exponent recursively via `b^e = (b^(e/2))^2`, multiplying by an extra `b` when `e` is odd.",
        },
        steps: [
          { bn: "বেস কেস: `e === 0n` হলে `1n` রিটার্ন করুন।", en: "Base case: return `1n` when `e === 0n`." },
          { bn: "`half = pow(b, e >> 1n)` এবং `sq = (half * half) % m` হিসাব করুন।", en: "Compute `half = pow(b, e >> 1n)` and square modulo `m`." },
          { bn: "`e` বিজোড় হলে `(sq * b) % m`, অন্যথায় `sq` রিটার্ন করুন।", en: "Multiply by `b` mod `m` when `e` is odd." },
        ],
        timeComplexity: "O(log exp)",
        spaceComplexity: "O(log exp)",
        timeExplain: {
          bn: "প্রতিটি ধাপে `exp` অর্ধেক হয়।",
          en: "Exponent shrinks by half on every recursive call.",
        },
        spaceExplain: {
          bn: "কল-স্ট্যাকের গভীরতা `O(log exp)`।",
          en: "Call stack depth is logarithmic in `exp`.",
        },
        pros: {
          bn: "ডিভাইড-অ্যান্ড-কনকার গাণিতিক রূপ খুব পরিষ্কার।",
          en: "Elegant divide-and-conquer formulation.",
        },
        cons: {
          bn: "অপ্রয়োজনীয় রিকার্সন স্ট্যাক ব্যবহার করে।",
          en: "Uses `O(log exp)` stack frames compared to iterative `O(1)`.",
        },
        code: {
          js: `function fastModPow(base, exp, mod) {
  const m = BigInt(mod);
  if (m === 1n) return 0;
  const b = BigInt(base) % m;
  function powRec(e) {
    if (e === 0n) return 1n;
    const half = powRec(e >> 1n);
    const sq = (half * half) % m;
    return (e & 1n) === 1n ? (sq * b) % m : sq;
  }
  return Number(powRec(BigInt(exp)));
}`,
          csharp: `public long FastModPow(long baseVal, long exp, long mod) {
    if (mod == 1) return 0;
    long b = ((baseVal % mod) + mod) % mod;
    long PowRec(long e) {
        if (e == 0) return 1;
        long half = PowRec(e >> 1);
        long sq = (half * half) % mod;
        return (e & 1) == 1 ? (sq * b) % mod : sq;
    }
    return PowRec(exp);
}`,
          c: `#include <stdint.h>

static uint64_t powRec(uint64_t b, uint64_t e, uint64_t m) {
    if (e == 0) return 1;
    uint64_t half = powRec(b, e >> 1, m);
    uint64_t sq = (half * half) % m;
    return (e & 1ULL) ? (sq * b) % m : sq;
}

int64_t fastModPow(int64_t base, int64_t exp, int64_t mod) {
    if (mod == 1) return 0;
    uint64_t m = (uint64_t)mod;
    uint64_t b = (uint64_t)(((base % mod) + mod) % mod);
    return (int64_t)powRec(b, (uint64_t)exp, m);
}`,
          rust: `pub fn fast_mod_pow(base: i64, exp: u64, mod_val: i64) -> i64 {
    if mod_val == 1 { return 0; }
    let m = mod_val as u128;
    let b = ((base.rem_euclid(mod_val)) as u128) % m;
    fn pow_rec(b: u128, e: u64, m: u128) -> u128 {
        if e == 0 { return 1; }
        let half = pow_rec(b, e >> 1, m);
        let sq = (half * half) % m;
        if (e & 1) == 1 { (sq * b) % m } else { sq }
    }
    pow_rec(b, exp, m) as i64
}`,
        },
      },
      {
        id: "optimal-iterative-pow",
        label: {
          bn: "ইটারেটিভ বাইনারি এক্সপোনেনশিয়েশন",
          en: "Iterative Binary Exponentiation",
        },
        badge: "Optimal",
        intuition: {
          bn: "`exp`-এর বাইনারি রিপ্রেজেন্টেশন ধরে লুপ চালিয়ে `O(log exp)` সময়ে ও `O(1)` স্পেসে নিখুঁত উত্তর বের করি।",
          en: "Scan bits of `exp` iteratively from LSB to MSB, squaring the base and multiplying into `result` whenever the current bit is `1`.",
        },
        steps: [
          { bn: "`m === 1n` হলে `0` রিটার্ন করুন; নইলে `cur = BigInt(base) % m`, `e = BigInt(exp)`, `res = 1n`।", en: "Guard `m === 1n`, then set `cur = BigInt(base) % m`, `e = BigInt(exp)`, `res = 1n`." },
          { bn: "`while (e > 0n)`: বিজোড় হলে `res = (res * cur) % m`, তারপর `cur = (cur * cur) % m` ও `e >>= 1n`।", en: "While `e > 0n`, accumulate when `e & 1n`, square `cur` mod `m`, and shift `e` right." },
          { bn: "`Number(res)` রিটার্ন করুন।", en: "Return `Number(res)`." },
        ],
        timeComplexity: "O(log exp)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "`exp = 10^15` হলেও সর্বোচ্চ মাত্র ৫০টি ইটারেশন লাগে।",
          en: "At most 50 loop iterations even for `exp = 10^15`.",
        },
        spaceExplain: {
          bn: "কোনো কল-স্ট্যাক বা অতিরিক্ত মেমরি নেই।",
          en: "Strict constant memory footprint.",
        },
        pros: {
          bn: "ক্রিপ্টোগ্রাফি, প্রতিযোগিতামূলক প্রোগ্রামিং ও প্রোডাকশনের মানক সমাধান।",
          en: "Fast, overflow-safe, stack-free, industry-standard implementation.",
        },
        cons: {
          bn: "`mod` যদি `2^62` এর কাছাকাছি হয় তবে C#/C-তেও 128-bit গুণন দরকার পড়বে (Rust-এ `u128` ইতিমধ্যেই তা সামলায়)।",
          en: "For moduli near `2^62`, C#/C also need 128-bit intermediate multiplication.",
        },
        code: {
          js: `function fastModPow(base, exp, mod) {
  const m = BigInt(mod);
  if (m === 1n) return 0;
  let cur = BigInt(base) % m;
  let e = BigInt(exp);
  let res = 1n;
  while (e > 0n) {
    if ((e & 1n) === 1n) {
      res = (res * cur) % m;
    }
    cur = (cur * cur) % m;
    e >>= 1n;
  }
  return Number(res);
}`,
          csharp: `public long FastModPow(long baseVal, long exp, long mod) {
    if (mod == 1) return 0;
    long cur = ((baseVal % mod) + mod) % mod;
    long e = exp;
    long res = 1;
    while (e > 0) {
        if ((e & 1) == 1) {
            res = (res * cur) % mod;
        }
        cur = (cur * cur) % mod;
        e >>= 1;
    }
    return res;
}`,
          c: `#include <stdint.h>

int64_t fastModPow(int64_t base, int64_t exp, int64_t mod) {
    if (mod == 1) return 0;
    uint64_t m = (uint64_t)mod;
    uint64_t cur = (uint64_t)(((base % mod) + mod) % mod);
    uint64_t e = (uint64_t)exp;
    uint64_t res = 1;
    while (e > 0) {
        if (e & 1ULL) {
            res = (res * cur) % m;
        }
        cur = (cur * cur) % m;
        e >>= 1;
    }
    return (int64_t)res;
}`,
          rust: `pub fn fast_mod_pow(base: i64, exp: u64, mod_val: i64) -> i64 {
    if mod_val == 1 { return 0; }
    let m = mod_val as u128;
    let mut cur = ((base.rem_euclid(mod_val)) as u128) % m;
    let mut e = exp;
    let mut res: u128 = 1;
    while e > 0 {
        if (e & 1) == 1 {
            res = (res * cur) % m;
        }
        cur = (cur * cur) % m;
        e >>= 1;
    }
    res as i64
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "ইটারেটিভ বাইনারি এক্সপোনেনশিয়েশন (`BigInt`/`int64`/`u128`) হলো সবচেয়ে দ্রুত ও নিরাপদ সমাধান।",
        en: "Iterative binary exponentiation using overflow-safe integer width achieves `O(log exp)` time and `O(1)` space.",
      },
      rows: [
        {
          label: "Repeated Multiply",
          time: "O(exp)",
          space: "O(1)",
          bestWhen: { bn: "অতি ক্ষুদ্র `exp`", en: "Tiny exponents" },
          verdict: { bn: "অত্যন্ত ধীর", en: "Too slow" },
        },
        {
          label: "Recursive ModPow",
          time: "O(log exp)",
          space: "O(log exp)",
          bestWhen: { bn: "রিকার্সন অনুশীলন", en: "Teaching divide-and-conquer" },
          verdict: { bn: "ভালো", en: "Good" },
        },
        {
          label: "Iterative ModPow",
          time: "O(log exp)",
          space: "O(1)",
          bestWhen: { bn: "যেকোনো বড় `exp` ও `mod`", en: "All production inputs" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "JS-এ সাধারণ `number` দিয়ে `(a * b) % 1000000007` করলে `a * b` প্রায় `10^18` হওয়ায় float64 প্রিসিশন নষ্ট হয় — অবশ্যই `BigInt` ব্যবহার করুন।",
        en: "Multiplying numbers near `10^9` with plain JS `number` exceeds `2^53 - 1` and silently rounds low bits.",
      },
      {
        bn: "`mod === 1` হলে লুপ শুরুর আগেই `0` রিটার্ন না করলে `exp === 0` কেসে ভুল করে `1` রিটার্ন হয়!",
        en: "Forgetting the `mod === 1` check returns `1` instead of `0` when `exp === 0`.",
      },
    ],
    entryFn: "fastModPow",
    starterCode: {
      js: `function fastModPow(base, exp, mod) {
  // Use BigInt binary exponentiation and return Number(result)
  return 0;
}`,
      csharp: `public class Solution {
    public long FastModPow(long baseVal, long exp, long mod) {
        return 0;
    }
}`,
      c: `#include <stdint.h>

int64_t fastModPow(int64_t base, int64_t exp, int64_t mod) {
    return 0;
}`,
      rust: `pub fn fast_mod_pow(base: i64, exp: u64, mod_val: i64) -> i64 {
    0
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: "2, 10, 1000",
        argsJson: "[2,10,1000]",
        expectedJson: "24",
      },
      {
        id: "t2",
        inputDisplay: "3, 0, 7",
        argsJson: "[3,0,7]",
        expectedJson: "1",
        explanation: { bn: "যেকোনো সংখ্যার সূচক 0 হলে ফলাফল `1 % mod`।", en: "Any base to exponent 0 equals `1 % mod`." },
      },
      {
        id: "t3",
        inputDisplay: "7, 13, 1",
        argsJson: "[7,13,1]",
        expectedJson: "0",
        explanation: { bn: "`mod = 1` হলে ভাগশেষ সর্বদা `0`।", en: "Modulo 1 always yields `0`." },
      },
      {
        id: "t4",
        inputDisplay: "0, 0, 13",
        argsJson: "[0,0,13]",
        expectedJson: "1",
        explanation: { bn: "`0^0 = 1` নিয়ম অনুযায়ী `1 % 13 = 1`।", en: "By convention `0^0 = 1`, so `1 % 13 = 1`." },
      },
      {
        id: "t5",
        inputDisplay: "123456789, 100000, 1000000007",
        argsJson: "[123456789,100000,1000000007]",
        expectedJson: "664774002",
        explanation: { bn: "বড় মডুলার গুণনে `BigInt` অপরিহার্য।", en: "Tests overflow-safe multiplication above `2^53`." },
      },
    ],
    relatedLessonSlug: "problem-solving-big-o",
  },
  {
    slug: "count-active-bits",
    number: 53,
    patternId: "bit-manipulation",
    difficulty: "Easy",
    rating: 850,
    title: {
      bn: "সক্রিয় বিট গণনা (হ্যামিং ওয়েট)",
      en: "Count Active Bits",
    },
    summary: {
      bn: "একটি ৩২-বিট আনসাইনড পূর্ণসংখ্যার বাইনারি রূপে কয়টি `1` বিট আছে তা ব্রায়ান কার্নিহান ট্রিকে `O(k)` ধাপে গণনা করুন।",
      en: "Count the number of set `1`-bits in an unsigned 32-bit integer using Kernighan's `n &= (n - 1)` trick.",
    },
    statement: [
      {
        bn: "একটি অ-ঋণাত্মক ৩২-বিট আনসাইনড পূর্ণসংখ্যা `n` (`0 <= n <= 2^32 - 1`) দেওয়া আছে।",
        en: "Given an unsigned non-negative 32-bit integer `n` (`0 <= n <= 2^32 - 1`).",
      },
      {
        bn: "`n`-এর বাইনারি রিপ্রেজেন্টেশনে মোট কতটি সক্রিয় (`1`) বিট আছে তা রিটার্ন করুন (হ্যামিং ওয়েট / popcount)।",
        en: "Return the total number of `1`-bits in the binary representation of `n` (its Hamming weight / population count).",
      },
    ],
    examples: [
      {
        input: "n = 11",
        output: "3",
        explanation: {
          bn: "`11` এর বাইনারি রূপ `1011`, যাতে মোট ৩টি `1` বিট আছে।",
          en: "`11` in binary is `1011`, which has three `1`-bits.",
        },
      },
      {
        input: "n = 4294967295",
        output: "32",
        explanation: {
          bn: "`4294967295 = 0xFFFFFFFF`, যার সবগুলো ৩২টি বিটই `1`।",
          en: "`4294967295` (`0xFFFFFFFF`) has all 32 bits set to `1`.",
        },
      },
    ],
    constraints: [
      "0 <= n <= 4294967295 (2^32 - 1)",
    ],
    hints: [
      {
        bn: "JavaScript-এ বিটওয়াইজ অপারেশন ডিফল্টভাবে signed 32-bit ব্যবহার করে — তাই `x = n >>> 0` ও আনসাইনড শিফট `>>>=` ব্যবহার করুন।",
        en: "JS bitwise operators default to signed 32-bit ints; normalize with `n >>> 0` and use unsigned shift `>>>=`.",
      },
      {
        bn: "`x & (x - 1)` করলে `x`-এর সবচেয়ে ডানের সক্রিয় (`1`) বিটটি সরাসরি `0` হয়ে যায়!",
        en: "Computing `x & (x - 1)` clears the lowest set `1`-bit in a single operation.",
      },
    ],
    breakdown: [
      {
        bn: "`let x = n >>> 0;` এবং `let count = 0;` নিন।",
        en: "Normalize `let x = n >>> 0` and initialize `count = 0`.",
      },
      {
        bn: "যতক্ষণ `x !== 0`, `x = (x & (x - 1)) >>> 0;` চালিয়ে `count++` করুন।",
        en: "While `x !== 0`, clear the lowest set bit with `x = (x & (x - 1)) >>> 0` and increment `count`.",
      },
      {
        bn: "`count` রিটার্ন করুন।",
        en: "Return `count`.",
      },
    ],
    approaches: [
      {
        id: "brute-bit-string",
        label: {
          bn: "বাইনারি স্ট্রিংয়ে রূপান্তর ও গণনা",
          en: "Binary String Conversion",
        },
        badge: "Brute Force",
        intuition: {
          bn: "সংখ্যাটিকে বেস-২ স্ট্রিংয়ে রূপান্তর করে প্রতিটি অক্ষর `'1'` কি না তা গুনে নিই।",
          en: "Format `n` as a binary string and count every `'1'` character.",
        },
        steps: [
          { bn: "`(n >>> 0).toString(2)` দিয়ে বাইনারি স্ট্রিং তৈরি করুন।", en: "Convert `n >>> 0` to a base-2 string." },
          { bn: "প্রতিটি অক্ষর স্ক্যান করে `'1'` হলে `count++` করুন।", en: "Count occurrences of `'1'`." },
        ],
        timeComplexity: "O(32)",
        spaceComplexity: "O(32)",
        timeExplain: {
          bn: "সর্বোচ্চ ৩২টি অক্ষর স্ক্যান করতে হয়।",
          en: "At most 32 characters for a 32-bit unsigned integer.",
        },
        spaceExplain: {
          bn: "বাইনারি স্ট্রিং বাফারের জন্য অতিরিক্ত জায়গা লাগে।",
          en: "Allocates a temporary string buffer of up to 32 chars.",
        },
        pros: {
          bn: "বিগিনারদের জন্য অত্যন্ত সহজবোধ্য।",
          en: "Immediately intuitive for beginners.",
        },
        cons: {
          bn: "অপ্রয়োজনীয় হিপ/স্ট্রিং অ্যালোকেশন ঘটায়।",
          en: "Performs needless formatting and string allocation.",
        },
        code: {
          js: `function countActiveBits(n) {
  const bits = (n >>> 0).toString(2);
  let count = 0;
  for (let i = 0; i < bits.length; i++) {
    if (bits[i] === "1") count++;
  }
  return count;
}`,
          csharp: `using System;

public int CountActiveBits(uint n) {
    string bits = Convert.ToString(n, 2);
    int count = 0;
    foreach (char ch in bits) {
        if (ch == '1') count++;
    }
    return count;
}`,
          c: `#include <stdint.h>

int countActiveBits(uint32_t n) {
    char bits[33];
    for (int i = 0; i < 32; i++) {
        bits[i] = ((n >> (31 - i)) & 1U) ? '1' : '0';
    }
    bits[32] = '\\0';
    int count = 0;
    for (int i = 0; i < 32; i++) {
        if (bits[i] == '1') count++;
    }
    return count;
}`,
          rust: `pub fn count_active_bits(n: u32) -> i32 {
    let bits = format!("{:b}", n);
    bits.bytes().filter(|&b| b == b'1').count() as i32
}`,
        },
      },
      {
        id: "better-shift-scan",
        label: {
          bn: "বিট শিফট ও মাস্ক স্ক্যান",
          en: "Shift and Mask Loop",
        },
        badge: "Better",
        intuition: {
          bn: "`x & 1` দিয়ে সবচেয়ে ডানের বিট পরীক্ষা করে আনসাইনড ডান-শিফট (`>>>= 1`) দিয়ে সব বিট দেখি।",
          en: "Test the least-significant bit with `x & 1` and shift right unsigned until `x` becomes zero.",
        },
        steps: [
          { bn: "`x = n >>> 0`, `count = 0` নিন।", en: "Start with `x = n >>> 0` and `count = 0`." },
          { bn: "যতক্ষণ `x !== 0`: `count += x & 1; x >>>= 1;`।", en: "Loop while `x !== 0`, adding `x & 1` and shifting right." },
        ],
        timeComplexity: "O(32)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "সর্বোচ্চ বিটের অবস্থান পর্যন্ত প্রতি বিটে একবার লুপ চলে।",
          en: "Loops once per bit up to the highest set bit.",
        },
        spaceExplain: {
          bn: "কোনো স্ট্রিং বা অতিরিক্ত মেমরি নেই।",
          en: "Zero allocations, pure register ops.",
        },
        pros: {
          bn: "সহজ, শূন্য অ্যালোকেশন এবং সম্পূর্ণ আনসাইনড-নিরাপদ।",
          en: "Simple, allocation-free, and safe for the full `u32` range.",
        },
        cons: {
          bn: "মাঝখানের `0` বিটগুলোর জন্যও লুপ ঘোরে।",
          en: "Still iterates across every zero bit below the MSB.",
        },
        code: {
          js: `function countActiveBits(n) {
  let x = n >>> 0;
  let count = 0;
  while (x !== 0) {
    count += x & 1;
    x >>>= 1;
  }
  return count;
}`,
          csharp: `public int CountActiveBits(uint n) {
    int count = 0;
    while (n != 0) {
        count += (int)(n & 1u);
        n >>= 1;
    }
    return count;
}`,
          c: `#include <stdint.h>

int countActiveBits(uint32_t n) {
    int count = 0;
    while (n != 0) {
        count += (int)(n & 1U);
        n >>= 1;
    }
    return count;
}`,
          rust: `pub fn count_active_bits(mut n: u32) -> i32 {
    let mut count = 0;
    while n != 0 {
        count += (n & 1) as i32;
        n >>= 1;
    }
    count
}`,
        },
      },
      {
        id: "optimal-kernighan",
        label: {
          bn: "ব্রায়ান কার্নিহান অ্যালগরিদম",
          en: "Brian Kernighan's Bit Clearing",
        },
        badge: "Optimal",
        intuition: {
          bn: "`x & (x - 1)` প্রতিবার সবচেয়ে ডানের সক্রিয় `1` বিটটি মুছে দেয় — তাই লুপ কেবল ঠিক `k` বার চলে (যেখানে `k` = সক্রিয় বিটের সংখ্যা)! যেমন `10000000` (128) এর জন্য মাত্র ১ ধাপ!",
          en: "Each `x &= (x - 1)` clears the lowest set bit directly, so the loop executes exactly `k` times where `k` is the number of `1`-bits.",
        },
        steps: [
          { bn: "`x = n >>> 0`, `count = 0` সেট করুন।", en: "Initialize `x = n >>> 0`, `count = 0`." },
          { bn: "`while (x !== 0)`: `x = (x & (x - 1)) >>> 0; count++;`।", en: "Clear lowest set bit each iteration and increment `count`." },
          { bn: "`count` রিটার্ন করুন।", en: "Return `count`." },
        ],
        timeComplexity: "O(k)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "সর্বোচ্চ ৩২ ধাপ, এবং স্পার্স সংখ্যায় (`128`) মাত্র ১টি ধাপ!",
          en: "Runs in exact popcount `k` iterations (at most 32).",
        },
        spaceExplain: {
          bn: "কেবল দুটি রেজিস্টার ভ্যারিয়েবল লাগে।",
          en: "Constant register-only memory.",
        },
        pros: {
          bn: "স্পার্স বিটমাস্কে অত্যন্ত দ্রুত এবং জনপ্রিয় ইন্টারভিউ ট্রিক।",
          en: "Classic, optimal iterative algorithm with zero wasted zero-bit steps.",
        },
        cons: {
          bn: "সব বিট `1` হলে (`0xFFFFFFFF`) ৩২ বারই চলবে (হার্ডওয়্যার `POPCNT` ইনস্ট্রাকশন `O(1)` দিতে পারে)।",
          en: "Still takes 32 steps when all bits are set.",
        },
        code: {
          js: `function countActiveBits(n) {
  let x = n >>> 0;
  let count = 0;
  while (x !== 0) {
    x = (x & (x - 1)) >>> 0;
    count++;
  }
  return count;
}`,
          csharp: `public int CountActiveBits(uint n) {
    int count = 0;
    while (n != 0) {
        n &= n - 1;
        count++;
    }
    return count;
}`,
          c: `#include <stdint.h>

int countActiveBits(uint32_t n) {
    int count = 0;
    while (n != 0) {
        n &= (n - 1U);
        count++;
    }
    return count;
}`,
          rust: `pub fn count_active_bits(mut n: u32) -> i32 {
    let mut count = 0;
    while n != 0 {
        n &= n - 1;
        count += 1;
    }
    count
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "ব্রায়ান কার্নিহানের `n &= (n - 1)` ট্রিক শূন্য-বিটগুলো এড়িয়ে ঠিক সক্রিয় বিটের সংখ্যা `k` ধাপেই উত্তর দেয়।",
        en: "Brian Kernighan's `n &= (n - 1)` loop skips all zero bits and finishes in `O(k)` time and `O(1)` space.",
      },
      rows: [
        {
          label: "Binary String",
          time: "O(32)",
          space: "O(32)",
          bestWhen: { bn: "প্রাথমিক ধারণা বোঝা", en: "Quick readable baseline" },
          verdict: { bn: "অতিরিক্ত মেমরি", en: "Allocates string" },
        },
        {
          label: "Shift & Mask",
          time: "O(32)",
          space: "O(1)",
          bestWhen: { bn: "সহজ বিট স্ক্যান", en: "Simple bit loop" },
          verdict: { bn: "ভালো", en: "Good" },
        },
        {
          label: "Kernighan Trick",
          time: "O(k)",
          space: "O(1)",
          bestWhen: { bn: "সব ক্ষেত্রেই, বিশেষত স্পার্স বিটে", en: "Optimal iterative popcount" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "JS-এ `n = 4294967295` (`0xFFFFFFFF`) এর ক্ষেত্রে `>>` (signed shift) করলে `-1` অসীম লুপে আটকে যাবে! সবসময় আনসাইনড `>>>` ব্যবহার করুন।",
        en: "Using signed right shift `>>` on `0xFFFFFFFF` (`-1` in signed 32-bit) causes an infinite loop in JS; always use `>>>`.",
      },
      {
        bn: "ইনপুট `0` হলে লুপ যেন শূন্যবার ঘুরে `0` রিটার্ন করে।",
        en: "Verify `n = 0` skips the loop and returns `0` cleanly.",
      },
    ],
    entryFn: "countActiveBits",
    starterCode: {
      js: `function countActiveBits(n) {
  // Count set 1-bits in unsigned 32-bit integer n
  return 0;
}`,
      csharp: `public class Solution {
    public int CountActiveBits(uint n) {
        return 0;
    }
}`,
      c: `#include <stdint.h>

int countActiveBits(uint32_t n) {
    return 0;
}`,
      rust: `pub fn count_active_bits(n: u32) -> i32 {
    0
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: "11",
        argsJson: "[11]",
        expectedJson: "3",
      },
      {
        id: "t2",
        inputDisplay: "0",
        argsJson: "[0]",
        expectedJson: "0",
      },
      {
        id: "t3",
        inputDisplay: "128",
        argsJson: "[128]",
        expectedJson: "1",
        explanation: { bn: "`10000000` — মাত্র ১টি সক্রিয় বিট।", en: "Power of two has a single set bit." },
      },
      {
        id: "t4",
        inputDisplay: "4294967295",
        argsJson: "[4294967295]",
        expectedJson: "32",
        explanation: { bn: "সর্বোচ্চ ৩২-বিট আনসাইনড পূর্ণসংখ্যা `0xFFFFFFFF`।", en: "Maximum unsigned 32-bit value has all 32 bits set." },
      },
      {
        id: "t5",
        inputDisplay: "2863311530",
        argsJson: "[2863311530]",
        expectedJson: "16",
        explanation: { bn: "`0xAAAAAAAA` — এক ঘর পরপর বিট চালু।", en: "Alternating bit pattern `0xAAAAAAAA` has 16 set bits." },
      },
    ],
    relatedLessonSlug: "bytes-and-addresses",
  },
  {
    slug: "missing-sequence-number",
    number: 54,
    patternId: "bit-manipulation",
    difficulty: "Easy",
    rating: 900,
    title: {
      bn: "অনুপস্থিত ক্রমিক সংখ্যা",
      en: "Missing Sequence Number",
    },
    summary: {
      bn: "`[0..n]` রেঞ্জের `n`টি ভিন্ন সংখ্যার অ্যারে থেকে একমাত্র হারিয়ে যাওয়া সংখ্যাটি XOR দিয়ে `O(n)` সময় ও `O(1)` স্পেসে বের করুন।",
      en: "Find the single missing number from `n` distinct values in `[0..n]` using `O(n)` time and `O(1)` space XOR cancellation.",
    },
    statement: [
      {
        bn: "`n` দৈর্ঘ্যের একটি অ্যারে `nums` দেওয়া আছে, যাতে `[0, n]` সীমার মধ্যে থাকা `n`টি **অনন্য** পূর্ণসংখ্যা রয়েছে।",
        en: "You are given an array `nums` containing `n` **distinct** integers drawn from the range `[0, n]`.",
      },
      {
        bn: "এই সীমার যে একমাত্র সংখ্যাটি অ্যারেতে নেই, সেটি রিটার্ন করুন। সর্বোত্তম সমাধানে কোনো অতিরিক্ত মেমরি বা যোগফল ওভারফ্লো ছাড়াই XOR ব্যবহার করুন।",
        en: "Return the single number in `[0, n]` that is missing from `nums`. Solve it optimally in `O(n)` time and `O(1)` space without overflow using XOR.",
      },
    ],
    examples: [
      {
        input: "nums = [3,0,1]",
        output: "2",
        explanation: {
          bn: "`n = 3`, তাই সম্পূর্ণ রেঞ্জ `[0, 1, 2, 3]`। এখানে `2` অনুপস্থিত।",
          en: "For `n = 3`, the full range is `[0, 1, 2, 3]`; only `2` is missing.",
        },
      },
      {
        input: "nums = [0,1]",
        output: "2",
        explanation: {
          bn: "`n = 2`, তাই সম্পূর্ণ রেঞ্জ `[0, 1, 2]`। এখানে `2` অনুপস্থিত।",
          en: "For `n = 2`, both `0` and `1` appear, so `2` is missing.",
        },
      },
    ],
    constraints: [
      "1 <= nums.length <= 10^5",
      "0 <= nums[i] <= nums.length",
      "All elements in nums are distinct",
    ],
    hints: [
      {
        bn: "XOR-এর দুটি জাদুকরী ধর্ম: `a ^ a = 0` এবং `a ^ 0 = a` (এবং ক্রমের ওপর নির্ভর করে না)।",
        en: "XOR satisfies `a ^ a = 0`, `a ^ 0 = a`, and is both commutative and associative.",
      },
      {
        bn: "পুরো রেঞ্জ `0..n` এর সব সংখ্যা এবং `nums` এর সব উপাদান একসাথে XOR করলে প্রতিটি উপস্থিত সংখ্যা জোড়া মিলে `0` হয়ে যাবে!",
        en: "XORing all indices `0..n` together with all elements of `nums` cancels every present number in pairs.",
      },
    ],
    breakdown: [
      {
        bn: "`let xor = nums.length;` দিয়ে শুরু করুন (যাতে `n` সূচকটি আগেই অন্তর্ভুক্ত থাকে)।",
        en: "Initialize `xor = nums.length` so index `n` is included.",
      },
      {
        bn: "`i = 0..n-1` লুপে `xor ^= i ^ nums[i];` চালান।",
        en: "For each `i` from `0` to `n - 1`, update `xor ^= i ^ nums[i]`.",
      },
      {
        bn: "শেষে যা বাকি থাকবে তাই অনুপস্থিত সংখ্যা — `return xor;`।",
        en: "Return `xor`.",
      },
    ],
    approaches: [
      {
        id: "brute-sort-scan",
        label: {
          bn: "সর্ট করে সূচক মিলিয়ে দেখা",
          en: "Sort and Compare Indices",
        },
        badge: "Brute Force",
        intuition: {
          bn: "অ্যারেটির কপি সর্ট করলে প্রতিটি সংখ্যা তার নিজের ইনডেক্সে বসার কথা; যেখানে প্রথম অমিল হবে সেটাই অনুপস্থিত।",
          en: "Sort a copy ascending; the first index where `sorted[i] !== i` is the missing number (otherwise `n`).",
        },
        steps: [
          { bn: "`nums`-এর কপি ঊর্ধ্বক্রমে সর্ট করুন।", en: "Copy and sort `nums` ascending." },
          { bn: "যেখানে `sorted[i] !== i`, সেটি রিটার্ন করুন।", en: "Return the first `i` with `sorted[i] !== i`." },
          { bn: "সব মিলে গেলে `nums.length` রিটার্ন করুন।", en: "Otherwise return `nums.length`." },
        ],
        timeComplexity: "O(n log n)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "সর্টিংয়ের কারণে `O(n log n)` সময় লাগে।",
          en: "Dominated by sorting the array.",
        },
        spaceExplain: {
          bn: "ইনপুট অপরিবর্তিত রাখতে কপি অ্যারের জন্য `O(n)` মেমরি।",
          en: "Copies the input array before sorting.",
        },
        pros: {
          bn: "অত্যন্ত সহজ ও স্বজ্ঞাত।",
          en: "Easy to understand at a glance.",
        },
        cons: {
          bn: "লিনিয়ার সময়ে সমাধান সম্ভব হওয়া সত্ত্বেও সর্ট করে ধীর হয়।",
          en: "Unnecessarily pays `O(n log n)` time and `O(n)` memory.",
        },
        code: {
          js: `function findMissingNumber(nums) {
  const sorted = [...nums].sort((a, b) => a - b);
  for (let i = 0; i < sorted.length; i++) {
    if (sorted[i] !== i) return i;
  }
  return sorted.length;
}`,
          csharp: `using System;

public int FindMissingNumber(int[] nums) {
    var copy = (int[])nums.Clone();
    Array.Sort(copy);
    for (int i = 0; i < copy.Length; i++) {
        if (copy[i] != i) return i;
    }
    return copy.Length;
}`,
          c: `#include <stdlib.h>

static int cmpInt(const void *a, const void *b) {
    int x = *(const int *)a;
    int y = *(const int *)b;
    return (x > y) - (x < y);
}

int findMissingNumber(const int *nums, int n) {
    int *copy = malloc((size_t)n * sizeof(int));
    for (int i = 0; i < n; i++) copy[i] = nums[i];
    qsort(copy, (size_t)n, sizeof(int), cmpInt);
    int ans = n;
    for (int i = 0; i < n; i++) {
        if (copy[i] != i) {
            ans = i;
            break;
        }
    }
    free(copy);
    return ans;
}`,
          rust: `pub fn find_missing_number(nums: &[i32]) -> i32 {
    let mut copy = nums.to_vec();
    copy.sort_unstable();
    for (i, &val) in copy.iter().enumerate() {
        if val != i as i32 {
            return i as i32;
        }
    }
    copy.len() as i32
}`,
        },
      },
      {
        id: "better-hash-set",
        label: {
          bn: "হ্যাশ সেট দিয়ে খোঁজা",
          en: "Hash Set Lookup",
        },
        badge: "Better",
        intuition: {
          bn: "সব উপাদান একটি `Set`-এ রেখে `0` থেকে `n` পর্যন্ত চেক করি কোন সংখ্যাটি নেই।",
          en: "Store all values in a hash set and scan `0..n` for the missing entry.",
        },
        steps: [
          { bn: "`nums`-এর সব মান নিয়ে একটি `Set` বানান।", en: "Insert every value of `nums` into a set." },
          { bn: "`0..n` স্ক্যান করে যে সংখ্যাটি সেটে নেই তা রিটার্ন করুন।", en: "Return the first integer in `0..n` absent from the set." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(n)",
        timeExplain: {
          bn: "সেট তৈরি ও খোঁজা উভয়ই গড় `O(n)`।",
          en: "Linear time for insertion and membership checks.",
        },
        spaceExplain: {
          bn: "`n`টি সংখ্যা সেটে জমা রাখতে `O(n)` মেমরি লাগে।",
          en: "Requires `O(n)` memory for the set.",
        },
        pros: {
          bn: "সহজেই একাধিক অনুপস্থিত সংখ্যা খোঁজার কাজেও বাড়ানো যায়।",
          en: "Generalizes cleanly if multiple numbers are missing.",
        },
        cons: {
          bn: "অতিরিক্ত `O(n)` মেমরি নেয়।",
          en: "Uses linear extra space instead of `O(1)`.",
        },
        code: {
          js: `function findMissingNumber(nums) {
  const seen = new Set(nums);
  for (let i = 0; i <= nums.length; i++) {
    if (!seen.has(i)) return i;
  }
  return -1;
}`,
          csharp: `using System.Collections.Generic;

public int FindMissingNumber(int[] nums) {
    var seen = new HashSet<int>(nums);
    for (int i = 0; i <= nums.Length; i++) {
        if (!seen.Contains(i)) return i;
    }
    return -1;
}`,
          c: `#include <stdlib.h>

int findMissingNumber(const int *nums, int n) {
    unsigned char *seen = calloc((size_t)(n + 1), 1);
    for (int i = 0; i < n; i++) {
        seen[nums[i]] = 1;
    }
    int ans = -1;
    for (int i = 0; i <= n; i++) {
        if (!seen[i]) {
            ans = i;
            break;
        }
    }
    free(seen);
    return ans;
}`,
          rust: `use std::collections::HashSet;

pub fn find_missing_number(nums: &[i32]) -> i32 {
    let seen: HashSet<i32> = nums.iter().copied().collect();
    for i in 0..=(nums.len() as i32) {
        if !seen.contains(&i) {
            return i;
        }
    }
    -1
}`,
        },
      },
      {
        id: "optimal-xor",
        label: {
          bn: "XOR ক্যান্সেলেশন (ওভারফ্লো-মুক্ত)",
          en: "XOR Cancellation",
        },
        badge: "Optimal",
        intuition: {
          bn: "`0..n` সব সূচক ও `nums`-এর সব মান একসাথে XOR করলে উপস্থিত প্রতিটি সংখ্যা নিজেকে কেটে `0` করে দেয় — পড়ে থাকে শুধু অনুপস্থিত সংখ্যাটি!",
          en: "XOR every index `0..n` with every array value. Identical pairs cancel (`a ^ a = 0`), leaving only the missing value with zero overflow risk.",
        },
        steps: [
          { bn: "`xor = nums.length` নিয়ে শুরু করুন।", en: "Start with `xor = nums.length`." },
          { bn: "`i = 0..n-1`: `xor ^= i ^ nums[i]`।", en: "Accumulate `xor ^= i ^ nums[i]` for every index." },
          { bn: "`xor` রিটার্ন করুন।", en: "Return `xor`." },
        ],
        timeComplexity: "O(n)",
        spaceComplexity: "O(1)",
        timeExplain: {
          bn: "একটি একক লিনিয়ার লুপে সমাধান হয়।",
          en: "Single linear pass over `nums`.",
        },
        spaceExplain: {
          bn: "মাত্র একটি পূর্ণসংখ্যা ভ্যারিয়েবল লাগে।",
          en: "Uses only one integer accumulator.",
        },
        pros: {
          bn: "গসের যোগফল সূত্রের (`n*(n+1)/2`) মতো কোনো ইন্টিজার ওভারফ্লোর ঝুঁকি নেই!",
          en: "Unlike Gauss's sum `n*(n+1)/2`, XOR can never overflow 32-bit integers.",
        },
        cons: {
          bn: "ঠিক একটি সংখ্যা অনুপস্থিত থাকলেই সরাসরি কাজ করে।",
          en: "Directly applies when exactly one number is missing.",
        },
        code: {
          js: `function findMissingNumber(nums) {
  let xor = nums.length;
  for (let i = 0; i < nums.length; i++) {
    xor ^= i ^ nums[i];
  }
  return xor;
}`,
          csharp: `public int FindMissingNumber(int[] nums) {
    int xor = nums.Length;
    for (int i = 0; i < nums.Length; i++) {
        xor ^= i ^ nums[i];
    }
    return xor;
}`,
          c: `int findMissingNumber(const int *nums, int n) {
    int xorVal = n;
    for (int i = 0; i < n; i++) {
        xorVal ^= i ^ nums[i];
    }
    return xorVal;
}`,
          rust: `pub fn find_missing_number(nums: &[i32]) -> i32 {
    let mut xor_val = nums.len() as i32;
    for (i, &val) in nums.iter().enumerate() {
        xor_val ^= (i as i32) ^ val;
    }
    xor_val
}`,
        },
      },
    ],
    bestSolutionGuide: {
      summary: {
        bn: "XOR পদ্ধতিটি `O(n)` সময়, `O(1)` স্পেস এবং সম্পূর্ণ ওভারফ্লো-মুক্ত হওয়ায় সবচেয়ে নির্ভরযোগ্য সর্বোত্তম সমাধান।",
        en: "XOR cancellation solves the problem in one pass, constant space, and zero risk of arithmetic overflow.",
      },
      rows: [
        {
          label: "Sort & Scan",
          time: "O(n log n)",
          space: "O(n)",
          bestWhen: { bn: "সহজ প্রাথমিক চেষ্টা", en: "Simple baseline" },
          verdict: { bn: "ধীর", en: "Suboptimal" },
        },
        {
          label: "Hash Set",
          time: "O(n)",
          space: "O(n)",
          bestWhen: { bn: "একাধিক সংখ্যা হারালে", en: "Multiple missing values" },
          verdict: { bn: "ভালো", en: "Good" },
        },
        {
          label: "XOR Cancellation",
          time: "O(n)",
          space: "O(1)",
          bestWhen: { bn: "একটি অনুপস্থিত সংখ্যা", en: "Single missing value" },
          verdict: { bn: "সর্বোত্তম", en: "Optimal" },
        },
      ],
    },
    pitfalls: [
      {
        bn: "লুপে `i` শুধু `0` থেকে `n - 1` পর্যন্ত ঘোরে, তাই শুরুতে `xor = nums.length` না ধরলে `n` বাদ পড়ে যাবে!",
        en: "Forgetting to initialize `xor = nums.length` omits `n` from the XOR range.",
      },
      {
        bn: "C/C# এ গসের সূত্র `n * (n + 1) / 2` বড় `n`-এ `int32` ওভারফ্লো করতে পারে — XOR কখনো ওভারফ্লো করে না।",
        en: "In 32-bit C/C#, `n * (n + 1) / 2` overflows for large `n` (above `65535`), whereas XOR never overflows.",
      },
    ],
    entryFn: "findMissingNumber",
    starterCode: {
      js: `function findMissingNumber(nums) {
  // Find the single missing number in [0..nums.length] using O(1) space XOR
  return 0;
}`,
      csharp: `public class Solution {
    public int FindMissingNumber(int[] nums) {
        return 0;
    }
}`,
      c: `int findMissingNumber(const int *nums, int n) {
    return 0;
}`,
      rust: `pub fn find_missing_number(nums: &[i32]) -> i32 {
    0
}`,
    },
    testCases: [
      {
        id: "t1",
        inputDisplay: "[3,0,1]",
        argsJson: "[[3,0,1]]",
        expectedJson: "2",
      },
      {
        id: "t2",
        inputDisplay: "[0,1]",
        argsJson: "[[0,1]]",
        expectedJson: "2",
        explanation: { bn: "সর্বোচ্চ মান `n = 2` অনুপস্থিত।", en: "Upper boundary `n` is missing." },
      },
      {
        id: "t3",
        inputDisplay: "[9,6,4,2,3,5,7,0,1]",
        argsJson: "[[9,6,4,2,3,5,7,0,1]]",
        expectedJson: "8",
      },
      {
        id: "t4",
        inputDisplay: "[1]",
        argsJson: "[[1]]",
        expectedJson: "0",
        explanation: { bn: "সর্বনিম্ন মান `0` অনুপস্থিত।", en: "Lower boundary `0` is missing." },
      },
      {
        id: "t5",
        inputDisplay: "[0]",
        argsJson: "[[0]]",
        expectedJson: "1",
      },
    ],
    relatedLessonSlug: "bytes-and-addresses",
  },
];
