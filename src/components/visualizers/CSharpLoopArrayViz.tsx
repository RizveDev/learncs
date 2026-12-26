"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, RotateCcw, Bug, CheckCircle2, AlertTriangle } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { RichText } from "@/components/RichText";

type LoopMode = "for" | "foreach";

const SCORES = [72, 85, 91, 64, 88];

function computeStatsUpTo(index: number) {
  const safeEnd = Math.min(index, SCORES.length - 1);
  let sum = 0;
  let max = SCORES[0];
  for (let k = 0; k <= safeEnd; k++) {
    sum += SCORES[k];
    if (SCORES[k] > max) max = SCORES[k];
  }
  const avg = (sum / (safeEnd + 1)).toFixed(1);
  return { sum, max, avg, count: safeEnd + 1 };
}

export function CSharpLoopArrayViz() {
  const { lang } = useApp();
  const [loopMode, setLoopMode] = useState<LoopMode>("for");
  const [index, setIndex] = useState(0);
  const [bugEnabled, setBugEnabled] = useState(false);

  const maxIndex = loopMode === "for" && bugEnabled ? SCORES.length : SCORES.length - 1;
  const clampedIdx = Math.min(index, maxIndex);
  const isOutOfBounds = loopMode === "for" && bugEnabled && clampedIdx === SCORES.length;

  const stats = computeStatsUpTo(isOutOfBounds ? SCORES.length - 1 : clampedIdx);
  const activeValue = isOutOfBounds ? null : SCORES[clampedIdx];

  const handleToggleBug = () => {
    const next = !bugEnabled;
    setBugEnabled(next);
    if (next) {
      setLoopMode("for");
      setIndex(SCORES.length);
    } else if (index >= SCORES.length) {
      setIndex(SCORES.length - 1);
    }
  };

  const handleSwitchMode = (mode: LoopMode) => {
    setLoopMode(mode);
    if (mode === "foreach" && index >= SCORES.length) {
      setIndex(SCORES.length - 1);
    }
  };

  const handleReset = () => {
    setIndex(0);
  };

  return (
    <div className="space-y-4">
      {/* Header controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5 text-xs font-semibold">
          {(["for", "foreach"] as LoopMode[]).map((mode) => (
            <button
              type="button"
              key={mode}
              onClick={() => handleSwitchMode(mode)}
              className={`rounded-md px-3 py-1 font-mono-code transition cursor-pointer ${
                loopMode === mode
                  ? "bg-blue-600 text-white"
                  : "text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={handleToggleBug}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
              bugEnabled && loopMode === "for"
                ? "border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300"
                : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]"
            }`}
          >
            <Bug className="h-3.5 w-3.5" />
            <span>
              {lang === "bn" ? "Test <= scores.Length bug" : "Test <= scores.Length bug"}
            </span>
          </button>

          <div className="inline-flex items-center gap-1">
            <button
              type="button"
              aria-label={lang === "bn" ? "আগের ধাপ" : "Previous step"}
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
              disabled={clampedIdx === 0}
              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1.5 text-[var(--text)] disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="min-w-[54px] text-center font-mono-code text-xs font-bold">
              i = {clampedIdx}
            </span>
            <button
              type="button"
              aria-label={lang === "bn" ? "পরের ধাপ" : "Next step"}
              onClick={() => setIndex((i) => Math.min(maxIndex, i + 1))}
              disabled={clampedIdx === maxIndex}
              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1.5 text-[var(--text)] disabled:opacity-40 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label={lang === "bn" ? "রিসেট" : "Reset"}
              onClick={handleReset}
              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1.5 text-[var(--text)] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Live code strip */}
      <pre className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 font-mono-code text-xs leading-relaxed text-[var(--text)]">
        {loopMode === "for" ? (
          <>
            <span className="text-[var(--text-muted)]">int[] scores = {"{ 72, 85, 91, 64, 88 }"};</span>
            {"\n"}
            <span>for (int i = 0; i </span>
            <span
              className={`rounded px-1 font-bold ${
                bugEnabled
                  ? "bg-rose-500/20 text-rose-700 dark:text-rose-300"
                  : "bg-emerald-500/20 text-emerald-700 dark:text-emerald-300"
              }`}
            >
              {bugEnabled ? "<= scores.Length" : "< scores.Length"}
            </span>
            <span>; i++)</span>
            {"\n"}
            <span className={isOutOfBounds ? "text-rose-600 dark:text-rose-400 font-bold" : ""}>
              {"  "}sum += scores[i]; max = Math.Max(max, scores[i]);
              {isOutOfBounds ? "  // <-- CRASH! i == 5" : `  // i == ${clampedIdx}, val == ${activeValue}`}
            </span>
          </>
        ) : (
          <>
            <span className="text-[var(--text-muted)]">int[] scores = {"{ 72, 85, 91, 64, 88 }"};</span>
            {"\n"}
            <span className="font-bold text-blue-600 dark:text-blue-400">
              foreach (int score in scores)
            </span>
            {"\n"}
            <span>
              {"  "}sum += score; max = Math.Max(max, score);{"  "}
              <span className="text-[var(--text-muted)]">
                {`// current score == ${activeValue}`}
              </span>
            </span>
          </>
        )}
      </pre>

      {/* Array cells */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)] p-4 space-y-4">
        <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
          <span className="font-mono-code font-semibold">
            scores.Length == {SCORES.length}
          </span>
          <span>
            {lang === "bn" ? "যেকোনো ঘরে ক্লিক করেও যেতে পারো" : "Click any cell to jump directly"}
          </span>
        </div>

        <div className="overflow-x-auto pb-1">
          <div
            className={`grid gap-2.5 ${
              loopMode === "for" && bugEnabled
                ? "min-w-[540px] grid-cols-6"
                : "min-w-[440px] grid-cols-5"
            }`}
          >
            {SCORES.map((val, idx) => {
              const isActive = !isOutOfBounds && idx === clampedIdx;
              const isVisited = idx < clampedIdx || isOutOfBounds;
              return (
                <motion.button
                  type="button"
                  key={idx}
                  onClick={() => setIndex(idx)}
                  animate={{
                    scale: isActive ? 1.04 : 1,
                    y: isActive ? -3 : 0,
                  }}
                  transition={{ type: "spring", stiffness: 320, damping: 22 }}
                  className={`relative rounded-xl border-2 p-3 text-center transition-colors cursor-pointer ${
                    isActive
                      ? "border-blue-500 bg-blue-500/15 shadow-md"
                      : isVisited
                      ? "border-emerald-500/50 bg-emerald-500/10"
                      : "border-[var(--border)] bg-[var(--surface)] hover:border-blue-500/40"
                  }`}
                >
                  <div className="font-mono-code text-[10px] font-bold text-[var(--text-muted)]">
                    [{idx}]
                  </div>
                  <div
                    className={`mt-1 font-mono-code text-xl font-extrabold ${
                      isActive
                        ? "text-blue-700 dark:text-blue-300"
                        : isVisited
                        ? "text-emerald-700 dark:text-emerald-300"
                        : "text-[var(--text)]"
                    }`}
                  >
                    {val}
                  </div>
                  <div className="mt-1 text-[10px] font-semibold">
                    {isActive ? (
                      <span className="rounded-full bg-blue-600 px-2 py-0.5 text-white">
                        {loopMode === "for" ? `i=${idx}` : "score"}
                      </span>
                    ) : isVisited ? (
                      <span className="text-emerald-700 dark:text-emerald-300">✓</span>
                    ) : (
                      <span className="text-[var(--text-muted)]">&nbsp;</span>
                    )}
                  </div>
                </motion.button>
              );
            })}

            {/* Ghost cell [5] when <= bug is enabled */}
            {loopMode === "for" && bugEnabled && (
              <motion.button
                type="button"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{
                  opacity: 1,
                  scale: isOutOfBounds ? 1.05 : 1,
                  y: isOutOfBounds ? -3 : 0,
                }}
                onClick={() => setIndex(SCORES.length)}
                className={`rounded-xl border-2 border-dashed p-3 text-center transition-colors cursor-pointer ${
                  isOutOfBounds
                    ? "border-rose-500 bg-rose-500/20 shadow-md"
                    : "border-rose-500/50 bg-rose-500/5 hover:bg-rose-500/10"
                }`}
              >
                <div className="font-mono-code text-[10px] font-bold text-rose-600 dark:text-rose-400">
                  [5] OOB
                </div>
                <div className="mt-1 font-mono-code text-xl font-extrabold text-rose-600 dark:text-rose-400">
                  ???
                </div>
                <div className="mt-1 text-[10px] font-bold">
                  <span className="rounded-full bg-rose-600 px-2 py-0.5 text-white">
                    {isOutOfBounds ? "BOOM!" : "step i=5"}
                  </span>
                </div>
              </motion.button>
            )}
          </div>
        </div>

        {/* Running accumulators */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 text-center">
            <div className="text-[10px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
              {loopMode === "for" ? "Index i" : "Iteration"}
            </div>
            <div
              className={`mt-0.5 font-mono-code text-lg font-extrabold ${
                isOutOfBounds ? "text-rose-600 dark:text-rose-400" : "text-blue-600 dark:text-blue-400"
              }`}
            >
              {isOutOfBounds ? "5 (OOB)" : clampedIdx}
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 text-center">
            <div className="text-[10px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
              {lang === "bn" ? "চলমান sum" : "Running sum"}
            </div>
            <div className="mt-0.5 font-mono-code text-lg font-extrabold text-emerald-600 dark:text-emerald-400">
              {stats.sum}
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 text-center">
            <div className="text-[10px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
              {lang === "bn" ? "চলমান max" : "Running max"}
            </div>
            <div className="mt-0.5 font-mono-code text-lg font-extrabold text-violet-600 dark:text-violet-400">
              {stats.max}
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 text-center">
            <div className="text-[10px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
              {lang === "bn" ? "গড় (avg)" : "Avg so far"}
            </div>
            <div className="mt-0.5 font-mono-code text-lg font-extrabold text-amber-600 dark:text-amber-400">
              {stats.avg}
            </div>
          </div>
        </div>
      </div>

      {/* Status / Exception callout */}
      <AnimatePresence mode="wait">
        {isOutOfBounds ? (
          <motion.div
            key="oob-error"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            className="flex items-start gap-2.5 rounded-xl border-2 border-rose-500/70 bg-rose-500/15 px-4 py-3 text-xs text-rose-900 dark:text-rose-100"
          >
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
            <div className="space-y-1">
              <div className="font-mono-code font-bold text-rose-700 dark:text-rose-300">
                System.IndexOutOfRangeException: Index was outside the bounds of the array.
              </div>
              <p className="leading-relaxed">
                <RichText
                  text={
                    lang === "bn"
                      ? "অ্যারের বৈধ ইনডেক্স **`0` থেকে `4`** পর্যন্ত (`scores.Length - 1`)। **`i <= scores.Length`** লেখায় লুপ `i = 5`-এ ঢুকে পড়ল এবং CLR সাথে সাথে বাউন্ডারি চেক করে ক্র্যাশ করাল! সবসময় `i < scores.Length` ব্যবহার করো।"
                      : "Valid indices are **`0` through `4`** (`scores.Length - 1`). Writing **`i <= scores.Length`** let the loop hit `i = 5`, triggering a CLR bounds check crash! Always use `i < scores.Length`."
                  }
                />
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={`ok-${loopMode}-${clampedIdx}`}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.14 }}
            className="flex items-start gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-950 dark:text-emerald-100"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <p className="leading-relaxed">
              <RichText
                text={
                  loopMode === "foreach"
                    ? lang === "bn"
                      ? `\`foreach\` নিজেই নিরাপদভাবে প্রতিটি ঘর পড়ে: বর্তমান মান **\`${activeValue}\`** → মোট \`sum = ${stats.sum}\`, সর্বোচ্চ \`max = ${stats.max}\`। ম্যানুয়াল ইনডেক্স না থাকায় **\`IndexOutOfRangeException\`** অসম্ভব!`
                      : `\`foreach\` visits each element safely: current value **\`${activeValue}\`** → running \`sum = ${stats.sum}\`, \`max = ${stats.max}\`. Without manual indices, **\`IndexOutOfRangeException\`** cannot happen!`
                    : lang === "bn"
                    ? `ধাপ \`i = ${clampedIdx}\`: \`scores[${clampedIdx}]\` = **\`${activeValue}\`**। \`sum\` বেড়ে হলো **\`${stats.sum}\`**, আর \`max\` = **\`${stats.max}\`**${clampedIdx === SCORES.length - 1 ? " — লুপের শেষ বৈধ ঘর!" : "।"}`
                    : `Step \`i = ${clampedIdx}\`: \`scores[${clampedIdx}]\` = **\`${activeValue}\`** → \`sum\` is now **\`${stats.sum}\`**, \`max\` = **\`${stats.max}\`**${clampedIdx === SCORES.length - 1 ? " — last valid index!" : "."}`
                }
              />
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
