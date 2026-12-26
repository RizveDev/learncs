"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Zap,
  Layers,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  Repeat2,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { RichText } from "@/components/RichText";

type LinqMode = "deferred" | "eager" | "multi-enum";

const SOURCE = [5, 14, 8, 22, 19, 30] as const;

interface PipelineStep {
  label: { bn: string; en: string };
  activeSourceIdx: number | null;
  activeStage: "none" | "source" | "where" | "select" | "take" | "done" | "pass1" | "pass2";
  touchedIndices: number[];
  rejectedIndices: number[];
  passedIndices: number[];
  skippedIndices: number[];
  itemsTouched: number;
  intermediateLists: number;
  sourceRuns: number;
  whereList: number[] | null;
  selectList: number[] | null;
  output: number[];
  activeTransform?: { input: number; passedWhere: boolean; mapped?: number };
  callout: { bn: string; en: string };
  severity: "info" | "success" | "warning" | "danger";
}

const DEFERRED_STEPS: PipelineStep[] = [
  {
    label: { bn: "কোয়েরি তৈরি (এখনো চলেনি!)", en: "Query Defined (Nothing Runs Yet!)" },
    activeSourceIdx: null,
    activeStage: "none",
    touchedIndices: [],
    rejectedIndices: [],
    passedIndices: [],
    skippedIndices: [],
    itemsTouched: 0,
    intermediateLists: 0,
    sourceRuns: 0,
    whereList: null,
    selectList: null,
    output: [],
    callout: {
      bn: "LINQ **Deferred Execution** মানে `Where`, `Select`, `Take` শুধু একটি পাইপলাইন রেসিপি বানিয়ে রাখে — `foreach` বা `.ToList()` না ডাকা পর্যন্ত **একটি আইটেমও পড়া হয় না** (`Items Touched = 0`)!",
      en: "With **Deferred Execution**, `Where`, `Select`, and `Take` only build a lazy pipeline recipe — **zero items are read** until `foreach` or `.ToList()` starts pulling (`Items Touched = 0`)!",
    },
    severity: "info",
  },
  {
    label: { bn: "Pull #1: 5 → Where ব্যর্থ", en: "Pull #1: 5 → Filtered Out" },
    activeSourceIdx: 0,
    activeStage: "where",
    touchedIndices: [0],
    rejectedIndices: [0],
    passedIndices: [],
    skippedIndices: [],
    itemsTouched: 1,
    intermediateLists: 0,
    sourceRuns: 1,
    whereList: null,
    selectList: null,
    output: [],
    activeTransform: { input: 5, passedWhere: false },
    callout: {
      bn: "`Take(2)` প্রথম মান চায় → `Source` থেকে **`5`** টেনে আনে → `Where(5 > 10)` হলো **`false`**! তাই `Select` চললই না এবং কোনো অন্তর্বর্তী লিস্টও তৈরি হলো না।",
      en: "`Take(2)` pulls the first item → `Source` yields **`5`** → `Where(5 > 10)` is **`false`**. `Select` never even runs for `5`, with zero intermediate list allocations.",
    },
    severity: "info",
  },
  {
    label: { bn: "Pull #2: 14 → 28 (Take 1/2)", en: "Pull #2: 14 → 28 (Take 1/2)" },
    activeSourceIdx: 1,
    activeStage: "take",
    touchedIndices: [0, 1],
    rejectedIndices: [0],
    passedIndices: [1],
    skippedIndices: [],
    itemsTouched: 2,
    intermediateLists: 0,
    sourceRuns: 1,
    whereList: null,
    selectList: null,
    output: [28],
    activeTransform: { input: 14, passedWhere: true, mapped: 28 },
    callout: {
      bn: "`Source` থেকে **`14`** এল → `Where(14 > 10)` **`true`** → `Select(14 * 2)` = **`28`** → `Take(2)` সাথে সাথেই **`28`** আউটপুটে দিল (`1/2`)! পুরো পাইপলাইন এক এক আইটেম করে স্ট্রিম হচ্ছে।",
      en: "`Source` yields **`14`** → `Where(14 > 10)` is **`true`** → `Select(14 * 2)` produces **`28`** → `Take(2)` emits **`28`** immediately (`1/2`) without buffering!",
    },
    severity: "info",
  },
  {
    label: { bn: "Pull #3: 8 → Where ব্যর্থ", en: "Pull #3: 8 → Filtered Out" },
    activeSourceIdx: 2,
    activeStage: "where",
    touchedIndices: [0, 1, 2],
    rejectedIndices: [0, 2],
    passedIndices: [1],
    skippedIndices: [],
    itemsTouched: 3,
    intermediateLists: 0,
    sourceRuns: 1,
    whereList: null,
    selectList: null,
    output: [28],
    activeTransform: { input: 8, passedWhere: false },
    callout: {
      bn: "`Take(2)` দ্বিতীয় মান খুঁজছে → `Source` থেকে **`8`** এল → `Where(8 > 10)` হলো **`false`**! বাদ পড়ে গেল, পরের মান টানবে।",
      en: "`Take(2)` asks for its 2nd item → `Source` yields **`8`** → `Where(8 > 10)` is **`false`**, so it is skipped immediately.",
    },
    severity: "info",
  },
  {
    label: { bn: "Pull #4: 22 → 44 (Take 2/2)", en: "Pull #4: 22 → 44 (Take 2/2)" },
    activeSourceIdx: 3,
    activeStage: "take",
    touchedIndices: [0, 1, 2, 3],
    rejectedIndices: [0, 2],
    passedIndices: [1, 3],
    skippedIndices: [],
    itemsTouched: 4,
    intermediateLists: 0,
    sourceRuns: 1,
    whereList: null,
    selectList: null,
    output: [28, 44],
    activeTransform: { input: 22, passedWhere: true, mapped: 44 },
    callout: {
      bn: "`Source` থেকে **`22`** এল → `Where(22 > 10)` **`true`** → `Select(22 * 2)` = **`44`** → `Take(2)`-এর ২টি আইটেম পূর্ণ হয়ে গেল: **`[28, 44]`**!",
      en: "`Source` yields **`22`** → `Where(22 > 10)` is **`true`** → `Select(22 * 2)` gives **`44`** → `Take(2)` now has both items: **`[28, 44]`**!",
    },
    severity: "success",
  },
  {
    label: { bn: "Short-Circuit! 19 ও 30 কখনোই ছোঁয়নি", en: "Short-Circuit! 19 & 30 Untouched" },
    activeSourceIdx: null,
    activeStage: "done",
    touchedIndices: [0, 1, 2, 3],
    rejectedIndices: [0, 2],
    passedIndices: [1, 3],
    skippedIndices: [4, 5],
    itemsTouched: 4,
    intermediateLists: 0,
    sourceRuns: 1,
    whereList: null,
    selectList: null,
    output: [28, 44],
    callout: {
      bn: "**জাদুটা দেখো!** `Take(2)` থেমে যাওয়ায় **`19` ও `30` কখনোই পড়া হয়নি!** মোট **Items Touched = `4`**, আর **Intermediate Allocations = `0` lists**! ১০ লক্ষ রেকর্ডের ক্ষেত্রেও `Take(2)` একইভাবে প্রথম ম্যাচগুলো পেয়েই থেমে যায়।",
      en: "**Short-circuit win!** Because `Take(2)` stops calling `MoveNext()`, **`19` and `30` are never touched**. Total: **`4` items touched**, **`0` intermediate lists allocated**!",
    },
    severity: "success",
  },
];

const EAGER_STEPS: PipelineStep[] = [
  {
    label: { bn: "Eager পাইপলাইন শুরু", en: "Eager Pipeline Ready" },
    activeSourceIdx: null,
    activeStage: "none",
    touchedIndices: [],
    rejectedIndices: [],
    passedIndices: [],
    skippedIndices: [],
    itemsTouched: 0,
    intermediateLists: 0,
    sourceRuns: 0,
    whereList: null,
    selectList: null,
    output: [],
    callout: {
      bn: "অনেক বিগিনার প্রতিটি ধাপের পর **`.ToList()`** লিখে ফেলে: `nums.Where(...).ToList().Select(...).ToList().Take(2)`। ধাপে ধাপে দেখো এতে কতটা অপ্রয়োজনীয় কাজ ও মেমোরি অ্যালোকেশন হয়!",
      en: "A common anti-pattern calls **`.ToList()`** after every operator: `nums.Where(...).ToList().Select(...).ToList().Take(2)`. Step forward to see the wasted work and heap allocations!",
    },
    severity: "info",
  },
  {
    label: { bn: "Step 1: Where(...).ToList() → List #1", en: "Step 1: Where(...).ToList() → List #1" },
    activeSourceIdx: null,
    activeStage: "where",
    touchedIndices: [0, 1, 2, 3, 4, 5],
    rejectedIndices: [0, 2],
    passedIndices: [1, 3, 4, 5],
    skippedIndices: [],
    itemsTouched: 6,
    intermediateLists: 1,
    sourceRuns: 1,
    whereList: [14, 22, 19, 30],
    selectList: null,
    output: [],
    callout: {
      bn: "প্রথম `.ToList()` পুরো **৬টি আইটেমই** স্ক্যান করতে বাধ্য করল (`19` ও `30` সহ!) এবং Managed Heap-এ **Intermediate List #1 (`[14, 22, 19, 30]`)** অ্যালোকেট করল!",
      en: "The first `.ToList()` forces a full scan of **all 6 items** (including `19` and `30`!) and allocates **Intermediate List #1 (`[14, 22, 19, 30]`)** on the Managed Heap!",
    },
    severity: "warning",
  },
  {
    label: { bn: "Step 2: Select(...).ToList() → List #2", en: "Step 2: Select(...).ToList() → List #2" },
    activeSourceIdx: null,
    activeStage: "select",
    touchedIndices: [0, 1, 2, 3, 4, 5],
    rejectedIndices: [0, 2],
    passedIndices: [1, 3, 4, 5],
    skippedIndices: [],
    itemsTouched: 6,
    intermediateLists: 2,
    sourceRuns: 1,
    whereList: [14, 22, 19, 30],
    selectList: [28, 44, 38, 60],
    output: [],
    callout: {
      bn: "দ্বিতীয় `.ToList()` চারটি আইটেমই গুণ করে **Intermediate List #2 (`[28, 44, 38, 60]`)** অ্যালোকেট করল — অথচ আমাদের দরকার ছিল মাত্র প্রথম ২টি!",
      en: "The second `.ToList()` maps all 4 elements and allocates **Intermediate List #2 (`[28, 44, 38, 60]`)** on the Heap — even though we only ever wanted 2 items!",
    },
    severity: "warning",
  },
  {
    label: { bn: "Step 3: Take(2) → বাকিগুলো অপচয়!", en: "Step 3: Take(2) → Wasted Work & GC!" },
    activeSourceIdx: null,
    activeStage: "done",
    touchedIndices: [0, 1, 2, 3, 4, 5],
    rejectedIndices: [0, 2],
    passedIndices: [1, 3, 4, 5],
    skippedIndices: [],
    itemsTouched: 6,
    intermediateLists: 2,
    sourceRuns: 1,
    whereList: [14, 22, 19, 30],
    selectList: [28, 44, 38, 60],
    output: [28, 44],
    callout: {
      bn: "একই আউটপুট **`[28, 44]`**, কিন্তু Eager `.ToList()`-এর কারণে **সব `6`টি আইটেম ছোঁয়া হলো** এবং **`2`টি অপ্রয়োজনীয় অন্তর্বর্তী লিস্ট** GC-এর ঘাড়ে চাপল (`38` ও `60` বানিয়ে ফেলেই দিল)!",
      en: "Same final answer **`[28, 44]`**, but eager `.ToList()` touched **all `6` items**, allocated **`2` throwaway intermediate lists** for the GC, and computed `38` & `60` only to discard them!",
    },
    severity: "danger",
  },
];

const MULTI_ENUM_STEPS: PipelineStep[] = [
  {
    label: { bn: "কোয়েরি ভ্যারিয়েবল (Materialize হয়নি)", en: "Deferred Query Stored (Not Materialized)" },
    activeSourceIdx: null,
    activeStage: "none",
    touchedIndices: [],
    rejectedIndices: [],
    passedIndices: [],
    skippedIndices: [],
    itemsTouched: 0,
    intermediateLists: 0,
    sourceRuns: 0,
    whereList: null,
    selectList: null,
    output: [],
    callout: {
      bn: "ধরো তুমি লিখলে `IEnumerable<int> query = nums.Where(x => x > 10).Select(x => x * 2);` — এরপর `query.Count()` আর `foreach (var v in query)` দুটোই চালালে! দেখো কী ঘটে!",
      en: "Suppose you store `IEnumerable<int> query = nums.Where(x => x > 10).Select(x => x * 2);` and then call BOTH `query.Count()` and `foreach (var v in query)`. Step forward to see the trap!",
    },
    severity: "info",
  },
  {
    label: { bn: "Pass #1: query.Count() পুরো সোর্স চালাল!", en: "Pass #1: query.Count() Runs Source!" },
    activeSourceIdx: null,
    activeStage: "pass1",
    touchedIndices: [0, 1, 2, 3, 4, 5],
    rejectedIndices: [0, 2],
    passedIndices: [1, 3, 4, 5],
    skippedIndices: [],
    itemsTouched: 6,
    intermediateLists: 0,
    sourceRuns: 1,
    whereList: null,
    selectList: null,
    output: [],
    callout: {
      bn: "**Pass #1 (`query.Count()`)**: `Count()` জানতে পুরো `SOURCE` (৬টি আইটেম) প্রথমবার স্ক্যান হলো এবং `4` রিটার্ন করল — কিন্তু কোনো রেজাল্ট সেভ করে রাখেনি!",
      en: "**Pass #1 (`query.Count()`)**: Iterates all **6 source items** to count `4` matches, then throws away the computed values because `IEnumerable<T>` caches nothing!",
    },
    severity: "warning",
  },
  {
    label: { bn: "Pass #2: foreach আবার পুরো সোর্স চালাল!!", en: "Pass #2: foreach Re-Runs Source!!" },
    activeSourceIdx: null,
    activeStage: "pass2",
    touchedIndices: [0, 1, 2, 3, 4, 5],
    rejectedIndices: [0, 2],
    passedIndices: [1, 3, 4, 5],
    skippedIndices: [],
    itemsTouched: 12,
    intermediateLists: 0,
    sourceRuns: 2,
    whereList: null,
    selectList: null,
    output: [28, 44, 38, 60],
    callout: {
      bn: "**⚠️ Multiple Enumeration Trap!** `foreach (var v in query)` চালাতেই পুরো `Where` + `Select` পাইপলাইন **দ্বিতীয়বার** প্রথম থেকে চলল! মোট **Items Touched = `12` (`6 × 2`)**, **Source Runs = `2x`**!",
      en: "**⚠️ Multiple Enumeration Trap!** Starting `foreach (var v in query)` re-executes the entire `Where` + `Select` pipeline **a SECOND time**! Total: **`12` items touched (`6 × 2`)**, **Source Runs = `2x`**!",
    },
    severity: "danger",
  },
  {
    label: { bn: "সমাধান: একবার `.ToList()` করে রিইউজ করো", en: "Fix: Materialize Once With `.ToList()`" },
    activeSourceIdx: null,
    activeStage: "done",
    touchedIndices: [0, 1, 2, 3, 4, 5],
    rejectedIndices: [0, 2],
    passedIndices: [1, 3, 4, 5],
    skippedIndices: [],
    itemsTouched: 12,
    intermediateLists: 0,
    sourceRuns: 2,
    whereList: null,
    selectList: null,
    output: [28, 44, 38, 60],
    callout: {
      bn: "সোর্স যদি Database বা HTTP API হতো, তবে একই কোয়েরি **দুইবার** হিট হতো (এবং দুইবারে আলাদা ডেটাও আসতে পারত)! সমাধান: একই রেজাল্ট ২+ বার ব্যবহার করলে **একবার** `var items = query.ToList();` করে `items.Count` ও `foreach` চালাও।",
      en: "If the source were a database or API, you just queried it **TWICE** (even risking inconsistent snapshots)! Fix: when consuming a sequence multiple times, materialize **once** via `var items = query.ToList();`, then use `items.Count` and `foreach`.",
    },
    severity: "danger",
  },
];

export function CSharpLinqPipelineViz() {
  const { lang } = useApp();
  const [mode, setMode] = useState<LinqMode>("deferred");
  const [stepIdx, setStepIdx] = useState(0);

  const steps =
    mode === "deferred"
      ? DEFERRED_STEPS
      : mode === "eager"
      ? EAGER_STEPS
      : MULTI_ENUM_STEPS;

  const clampedStep = Math.min(stepIdx, steps.length - 1);
  const current = steps[clampedStep];

  const handleModeChange = (nextMode: LinqMode) => {
    setMode(nextMode);
    setStepIdx(0);
  };

  return (
    <div className="space-y-4">
      {/* Top toolbar: Mode switcher + step controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5 text-xs font-semibold">
          {(
            [
              {
                id: "deferred",
                bn: "Deferred (Lazy yield pull)",
                en: "Deferred (Lazy yield pull)",
                icon: Zap,
                activeCls: "bg-emerald-600 text-white",
              },
              {
                id: "eager",
                bn: "Eager (.ToList() per step)",
                en: "Eager (.ToList() per step)",
                icon: Layers,
                activeCls: "bg-amber-600 text-white",
              },
              {
                id: "multi-enum",
                bn: "Multiple Enumeration Trap",
                en: "Multiple Enumeration Trap",
                icon: Repeat2,
                activeCls: "bg-rose-600 text-white",
              },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleModeChange(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 transition cursor-pointer ${
                  active
                    ? tab.activeCls
                    : "text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{lang === "bn" ? tab.bn : tab.en}</span>
              </button>
            );
          })}
        </div>

        <div className="inline-flex items-center gap-1">
          <button
            type="button"
            aria-label={lang === "bn" ? "আগের ধাপ" : "Previous step"}
            onClick={() => setStepIdx((s) => Math.max(0, s - 1))}
            disabled={clampedStep === 0}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text)] disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>{lang === "bn" ? "Prev" : "Prev"}</span>
          </button>
          <span className="min-w-[54px] text-center font-mono-code text-xs font-bold text-[var(--text)]">
            {clampedStep + 1}/{steps.length}
          </span>
          <button
            type="button"
            aria-label={lang === "bn" ? "পরের ধাপ" : "Next step"}
            onClick={() => setStepIdx((s) => Math.min(steps.length - 1, s + 1))}
            disabled={clampedStep === steps.length - 1}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text)] disabled:opacity-40 cursor-pointer"
          >
            <span>{lang === "bn" ? "Next" : "Next"}</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            aria-label={lang === "bn" ? "রিসেট" : "Reset"}
            onClick={() => setStepIdx(0)}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1.5 text-[var(--text)] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Live C# code preview */}
      <pre className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 font-mono-code text-xs leading-relaxed text-[var(--text)]">
        <span className="text-[var(--text-muted)]">int[] nums = [5, 14, 8, 22, 19, 30];</span>
        {"\n"}
        {mode === "deferred" && (
          <>
            <span className={clampedStep === 0 ? "rounded bg-blue-500/15 px-1 font-bold text-blue-700 dark:text-blue-300" : ""}>
              var query = nums.Where(x =&gt; x &gt; 10).Select(x =&gt; x * 2).Take(2);
            </span>
            {"\n"}
            <span className={clampedStep > 0 ? "rounded bg-emerald-500/15 px-1 font-bold text-emerald-700 dark:text-emerald-300" : "text-[var(--text-muted)]"}>
              foreach (var n in query) Console.WriteLine(n);{"  "}
              {clampedStep === 0 ? "// Not started yet" : `// Pulled ${current.itemsTouched}/6 items`}
            </span>
          </>
        )}
        {mode === "eager" && (
          <>
            <span>var result = nums</span>
            {"\n"}
            <span className={clampedStep === 1 ? "rounded bg-amber-500/20 px-1 font-bold text-amber-700 dark:text-amber-300" : ""}>
              {"  "}.Where(x =&gt; x &gt; 10).ToList(){"  // Allocates List #1 (4 items)"}
            </span>
            {"\n"}
            <span className={clampedStep === 2 ? "rounded bg-amber-500/20 px-1 font-bold text-amber-700 dark:text-amber-300" : ""}>
              {"  "}.Select(x =&gt; x * 2).ToList(){"  // Allocates List #2 (4 items)"}
            </span>
            {"\n"}
            <span className={clampedStep === 3 ? "rounded bg-rose-500/20 px-1 font-bold text-rose-700 dark:text-rose-300" : ""}>
              {"  "}.Take(2);{"  // Keeps 2, throws away 38 & 60!"}
            </span>
          </>
        )}
        {mode === "multi-enum" && (
          <>
            <span className={clampedStep === 0 ? "rounded bg-blue-500/15 px-1 font-bold text-blue-700 dark:text-blue-300" : ""}>
              IEnumerable&lt;int&gt; query = nums.Where(x =&gt; x &gt; 10).Select(x =&gt; x * 2);
            </span>
            {"\n"}
            <span className={clampedStep === 1 ? "rounded bg-amber-500/20 px-1 font-bold text-amber-700 dark:text-amber-300" : ""}>
              int total = query.Count();{"          // Pass #1: scans all 6 items!"}
            </span>
            {"\n"}
            <span className={clampedStep >= 2 ? "rounded bg-rose-500/20 px-1 font-bold text-rose-700 dark:text-rose-300" : ""}>
              foreach (var n in query) Print(n);{"  // Pass #2: re-scans all 6 items!"}
            </span>
          </>
        )}
      </pre>

      {/* Main visual pipeline box */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)] p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-[var(--text)]">
            {lang === "bn" ? current.label.bn : current.label.en}
          </span>
          <span className="font-mono-code text-[11px] font-semibold text-[var(--text-muted)]">
            {mode === "multi-enum"
              ? "Source → Where → Select → Count() + foreach"
              : "Source → Where(x > 10) → Select(x * 2) → Take(2)"}
          </span>
        </div>

        {/* Source array items */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wide text-[var(--text-muted)]">
            <span>Source: int[] nums</span>
            {mode === "multi-enum" && current.sourceRuns > 0 && (
              <span
                className={`rounded-full px-2 py-0.5 font-mono-code text-[10px] font-bold ${
                  current.sourceRuns >= 2
                    ? "bg-rose-500/20 text-rose-700 dark:text-rose-300"
                    : "bg-amber-500/20 text-amber-700 dark:text-amber-300"
                }`}
              >
                {lang === "bn"
                  ? `সোর্স চলেছে: ${current.sourceRuns} বার`
                  : `Source Executed: ${current.sourceRuns}x`}
              </span>
            )}
          </div>

          <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
            {SOURCE.map((val, idx) => {
              const isActive = current.activeSourceIdx === idx;
              const isPassed = current.passedIndices.includes(idx);
              const isRejected = current.rejectedIndices.includes(idx);
              const isSkipped = current.skippedIndices.includes(idx);

              return (
                <motion.div
                  key={idx}
                  animate={{
                    scale: isActive ? 1.06 : 1,
                    y: isActive ? -3 : 0,
                  }}
                  transition={{ type: "spring", stiffness: 320, damping: 22 }}
                  className={`rounded-xl border-2 p-2.5 text-center transition-colors ${
                    isActive
                      ? "border-blue-500 bg-blue-500/15 shadow-md"
                      : isPassed
                      ? mode === "multi-enum" && current.sourceRuns >= 2
                        ? "border-rose-500/60 bg-rose-500/10"
                        : "border-emerald-500/60 bg-emerald-500/10"
                      : isRejected
                      ? "border-rose-400/50 bg-rose-500/5 opacity-75"
                      : isSkipped
                      ? "border-dashed border-emerald-500/40 bg-[var(--surface)]/60 opacity-65"
                      : "border-[var(--border)] bg-[var(--surface)]"
                  }`}
                >
                  <div className="font-mono-code text-[10px] text-[var(--text-muted)]">
                    [{idx}]
                  </div>
                  <div
                    className={`font-mono-code text-lg font-extrabold ${
                      isActive
                        ? "text-blue-700 dark:text-blue-300"
                        : isPassed
                        ? "text-emerald-700 dark:text-emerald-300"
                        : isRejected
                        ? "text-rose-600 dark:text-rose-400 line-through"
                        : "text-[var(--text)]"
                    }`}
                  >
                    {val}
                  </div>
                  <div className="mt-1 text-[10px] font-bold">
                    {isActive ? (
                      <span className="rounded-full bg-blue-600 px-1.5 py-0.5 text-white">
                        pulling
                      </span>
                    ) : isPassed ? (
                      <span className="text-emerald-700 dark:text-emerald-300">
                        {mode === "multi-enum" && current.sourceRuns >= 2 ? "2× read!" : "✓ pass"}
                      </span>
                    ) : isRejected ? (
                      <span className="text-rose-600 dark:text-rose-400">✗ &le;10</span>
                    ) : isSkipped ? (
                      <span className="text-emerald-600 dark:text-emerald-400">
                        {lang === "bn" ? "বাইপাস!" : "skipped!"}
                      </span>
                    ) : (
                      <span className="text-[var(--text-muted)]">idle</span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Pipeline stages flow */}
        <div className="grid grid-cols-1 gap-2.5 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-stretch">
          {/* Stage 1: Where */}
          <div
            className={`rounded-xl border p-3 space-y-2 transition-colors ${
              current.activeStage === "where" || current.activeStage === "pass1"
                ? "border-blue-500 bg-blue-500/10"
                : "border-[var(--border)] bg-[var(--surface)]"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono-code text-xs font-extrabold text-blue-700 dark:text-blue-300">
                1. Where(x &gt; 10)
              </span>
              {mode === "eager" && (
                <span className="rounded bg-amber-500/20 px-1.5 py-0.5 font-mono-code text-[10px] font-bold text-amber-700 dark:text-amber-300">
                  .ToList()
                </span>
              )}
            </div>

            {current.whereList ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-lg border border-amber-500/60 bg-amber-500/10 px-2.5 py-2 font-mono-code text-xs"
              >
                <div className="text-[10px] font-bold text-amber-700 dark:text-amber-300">
                  Heap List #1 (alloc!)
                </div>
                <div className="font-bold text-[var(--text)]">
                  [{current.whereList.join(", ")}]
                </div>
              </motion.div>
            ) : current.activeTransform ? (
              <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-2 font-mono-code text-xs">
                {current.activeTransform.input} &gt; 10 →{" "}
                <span
                  className={
                    current.activeTransform.passedWhere
                      ? "font-bold text-emerald-600 dark:text-emerald-400"
                      : "font-bold text-rose-600 dark:text-rose-400"
                  }
                >
                  {String(current.activeTransform.passedWhere)}
                </span>
              </div>
            ) : (
              <div className="text-[11px] text-[var(--text-muted)]">
                {mode === "deferred"
                  ? lang === "bn"
                    ? "কোনো বাফার নেই — ১টি করে যাচাই করে"
                    : "No buffer — checks 1 item on demand"
                  : mode === "multi-enum"
                  ? lang === "bn"
                    ? current.sourceRuns >= 2
                      ? "Pass #1 ও #2 — ২ বারই ফিল্টার চলল!"
                      : "প্রতিবার ইনিউমারেটে পুনরায় চলে"
                    : current.sourceRuns >= 2
                    ? "Executed TWICE (Pass #1 & #2)!"
                    : "Re-runs on every enumeration"
                  : lang === "bn"
                  ? "অপেক্ষায় আছে..."
                  : "Waiting to run..."}
              </div>
            )}
          </div>

          <div className="hidden items-center justify-center md:flex">
            <ArrowRight className="h-4 w-4 text-[var(--text-muted)]" />
          </div>

          {/* Stage 2: Select */}
          <div
            className={`rounded-xl border p-3 space-y-2 transition-colors ${
              current.activeStage === "select" ||
              current.activeStage === "pass2" ||
              (current.activeTransform?.passedWhere && mode === "deferred")
                ? "border-violet-500 bg-violet-500/10"
                : "border-[var(--border)] bg-[var(--surface)]"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono-code text-xs font-extrabold text-violet-700 dark:text-violet-300">
                2. Select(x * 2)
              </span>
              {mode === "eager" && (
                <span className="rounded bg-amber-500/20 px-1.5 py-0.5 font-mono-code text-[10px] font-bold text-amber-700 dark:text-amber-300">
                  .ToList()
                </span>
              )}
            </div>

            {current.selectList ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-lg border border-amber-500/60 bg-amber-500/10 px-2.5 py-2 font-mono-code text-xs"
              >
                <div className="text-[10px] font-bold text-amber-700 dark:text-amber-300">
                  Heap List #2 (alloc!)
                </div>
                <div className="font-bold text-[var(--text)]">
                  [{current.selectList.join(", ")}]
                </div>
              </motion.div>
            ) : current.activeTransform?.passedWhere ? (
              <div className="rounded-lg border border-violet-500/40 bg-violet-500/10 px-2.5 py-2 font-mono-code text-xs font-bold text-violet-700 dark:text-violet-300">
                {current.activeTransform.input} * 2 = {current.activeTransform.mapped}
              </div>
            ) : (
              <div className="text-[11px] text-[var(--text-muted)]">
                {current.activeTransform && !current.activeTransform.passedWhere
                  ? lang === "bn"
                    ? "কল হয়নি (Where বাদ দিয়েছে)"
                    : "Not called (rejected by Where)"
                  : lang === "bn"
                  ? "পাস হওয়া মানগুলোকে × 2 করে"
                  : "Projects passing items × 2"}
              </div>
            )}
          </div>

          <div className="hidden items-center justify-center md:flex">
            <ArrowRight className="h-4 w-4 text-[var(--text-muted)]" />
          </div>

          {/* Stage 3: Take(2) or Consumer */}
          <div
            className={`rounded-xl border p-3 space-y-2 transition-colors ${
              current.activeStage === "take" || current.activeStage === "done"
                ? "border-emerald-500 bg-emerald-500/10"
                : "border-[var(--border)] bg-[var(--surface)]"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono-code text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                {mode === "multi-enum" ? "3. Consumers (2×)" : "3. Take(2)"}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {current.output.length === 0 ? (
                <span className="font-mono-code text-xs text-[var(--text-muted)]">
                  {mode === "multi-enum" && current.sourceRuns === 1
                    ? "Count() => 4"
                    : "[]"}
                </span>
              ) : (
                current.output.map((val, idx) => (
                  <motion.span
                    key={`${val}-${idx}`}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="rounded-lg border border-emerald-500/50 bg-emerald-500/15 px-2.5 py-1 font-mono-code text-xs font-extrabold text-emerald-700 dark:text-emerald-300"
                  >
                    {val}
                  </motion.span>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Counters strip */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 text-center">
            <div className="text-[10px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
              {lang === "bn" ? "Items Touched" : "Items Touched"}
            </div>
            <div
              className={`mt-0.5 font-mono-code text-lg font-extrabold ${
                current.itemsTouched > 6
                  ? "text-rose-600 dark:text-rose-400"
                  : current.itemsTouched === 6 && mode === "eager"
                  ? "text-amber-600 dark:text-amber-400"
                  : "text-emerald-600 dark:text-emerald-400"
              }`}
            >
              {current.itemsTouched}
              <span className="text-xs font-semibold text-[var(--text-muted)]">
                {mode === "multi-enum" ? " / 6" : " / 6"}
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 text-center">
            <div className="text-[10px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
              {lang === "bn" ? "Intermediate Allocations" : "Intermediate Allocations"}
            </div>
            <div
              className={`mt-0.5 font-mono-code text-lg font-extrabold ${
                current.intermediateLists > 0
                  ? "text-rose-600 dark:text-rose-400"
                  : "text-emerald-600 dark:text-emerald-400"
              }`}
            >
              {current.intermediateLists}{" "}
              <span className="text-xs font-semibold text-[var(--text-muted)]">
                {current.intermediateLists === 1 ? "list" : "lists"}
              </span>
            </div>
          </div>

          <div className="col-span-2 sm:col-span-1 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 text-center">
            <div className="text-[10px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
              {lang === "bn" ? "Source Executions" : "Source Executions"}
            </div>
            <div
              className={`mt-0.5 font-mono-code text-lg font-extrabold ${
                current.sourceRuns >= 2
                  ? "text-rose-600 dark:text-rose-400"
                  : "text-blue-600 dark:text-blue-400"
              }`}
            >
              {current.sourceRuns}×
            </div>
          </div>
        </div>
      </div>

      {/* Explanatory Callout */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${mode}-${clampedStep}`}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.16 }}
          className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs leading-relaxed ${
            current.severity === "danger"
              ? "border-rose-500/60 bg-rose-500/12 text-rose-950 dark:text-rose-100"
              : current.severity === "warning"
              ? "border-amber-500/60 bg-amber-500/12 text-amber-950 dark:text-amber-100"
              : current.severity === "success"
              ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-950 dark:text-emerald-100"
              : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"
          }`}
        >
          {current.severity === "danger" || current.severity === "warning" ? (
            <AlertTriangle
              className={`mt-0.5 h-4 w-4 shrink-0 ${
                current.severity === "danger"
                  ? "text-rose-600 dark:text-rose-400"
                  : "text-amber-600 dark:text-amber-400"
              }`}
            />
          ) : (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
          )}
          <p>
            <RichText text={lang === "bn" ? current.callout.bn : current.callout.en} />
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
