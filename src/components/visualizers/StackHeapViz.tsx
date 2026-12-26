"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { RichText } from "@/components/RichText";

interface TraceStep {
  caption: { bn: string; en: string };
  stack: string[];
  heap: string[];
  leaked?: boolean;
}

const TRACE: TraceStep[] = [
  {
    caption: { bn: "১. প্রোগ্রাম চালু: `main()` স্ট্যাক ফ্রেম বসল (Text/Data/BSS আগেই লোড)।", en: "1. Program starts: `main()` frame pushed (Text/Data/BSS loaded)." },
    stack: ["main() { p = ? }"],
    heap: [],
  },
  {
    caption: { bn: "২. `int *p = malloc(16)` — Heap-এ নতুন ব্লক তৈরি হলো, আর `p` Stack-এ তার ঠিকানা ধরল।", en: "2. `malloc(16)` reserves a Heap block; `p` on Stack stores its address." },
    stack: ["main() { p → 0x5000 }"],
    heap: ["0x5000 [16B: active]"],
  },
  {
    caption: { bn: "৩. `helper(42)` কল হলো — Stack নিচের দিকে বাড়ল (নতুন ফ্রেম যোগ হলো)।", en: "3. Calling `helper(42)` pushes a new frame — Stack grows downward." },
    stack: ["main() { p → 0x5000 }", "helper() { n = 42 }"],
    heap: ["0x5000 [16B: active]"],
  },
  {
    caption: { bn: "৪. `helper()` রিটার্ন করল — তার Stack ফ্রেম সাথে সাথে মুছে গেল, কিন্তু Heap ব্লকটি টিকে আছে!", en: "4. `helper()` returns — its Stack frame pops instantly, Heap stays alive!" },
    stack: ["main() { p → 0x5000 }"],
    heap: ["0x5000 [16B: active]"],
  },
  {
    caption: { bn: "৫. `free(p)` কল করা হলো — Heap-এর ব্লকটি নিরাপদভাবে ফ্রি-লিস্টে ফিরে গেল!", en: "5. `free(p)` returns the Heap block cleanly to the allocator free list!" },
    stack: ["main() { p = NULL }"],
    heap: ["0x5000 [freed]"],
  },
];

export function StackHeapViz() {
  const { lang } = useApp();
  const [step, setStep] = useState(0);
  const st = TRACE[step];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-[var(--text-muted)]">
          {lang === "bn" ? "প্রসেস মেমোরি লাইফসাইকেল স্টেপার" : "Process Memory Lifecycle Stepper"}
        </span>
        <div className="flex items-center gap-1.5">
          <button
            aria-label="Previous step"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1.5 disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="min-w-[56px] text-center font-mono-code text-xs font-semibold">
            {step + 1} / {TRACE.length}
          </span>
          <button
            aria-label="Next step"
            onClick={() => setStep((s) => Math.min(TRACE.length - 1, s + 1))}
            disabled={step === TRACE.length - 1}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1.5 disabled:opacity-40 cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <button
            aria-label="Reset"
            onClick={() => setStep(0)}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1.5 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Vertical classic memory layout */}
      <div className="mx-auto max-w-xl overflow-hidden rounded-2xl border-2 border-[var(--border)] bg-[var(--surface)] text-xs">
        <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface-alt)] px-4 py-1.5 font-mono-code text-[10px] text-[var(--text-muted)]">
          <span>HIGH ADDRESS</span>
          <span>args / env</span>
        </div>

        {/* Stack */}
        <div className="border-b border-[var(--border)] bg-blue-500/5 p-3">
          <div className="mb-2 flex items-center justify-between font-bold text-blue-600 dark:text-blue-400">
            <span>STACK (grows ↓)</span>
            <span className="font-mono-code text-[10px]">O(1) LIFO</span>
          </div>
          <div className="space-y-1.5">
            {st.stack.map((frame) => (
              <motion.div
                key={frame}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-lg border border-blue-500/40 bg-blue-500/15 px-3 py-2 font-mono-code font-semibold"
              >
                {frame}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Free virtual gap */}
        <div className="border-b border-dashed border-[var(--border)] py-3 text-center font-mono-code text-[10px] text-[var(--text-muted)]">
          ↕ unmapped virtual address gap ↕
        </div>

        {/* Heap */}
        <div className="border-b border-[var(--border)] bg-amber-500/5 p-3">
          <div className="mb-2 flex items-center justify-between font-bold text-amber-600 dark:text-amber-400">
            <span>HEAP (grows ↑)</span>
            <span className="font-mono-code text-[10px]">malloc / Box / new</span>
          </div>
          {st.heap.length === 0 ? (
            <div className="rounded-lg border border-dashed border-[var(--border)] px-3 py-2 text-center text-[var(--text-muted)]">
              (empty)
            </div>
          ) : (
            <div className="space-y-1.5">
              {st.heap.map((blk) => (
                <motion.div
                  key={blk}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`rounded-lg border px-3 py-2 font-mono-code font-semibold ${
                    blk.includes("freed")
                      ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                      : "border-amber-500/50 bg-amber-500/15 text-amber-700 dark:text-amber-300"
                  }`}
                >
                  {blk}
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Static segments */}
        <div className="grid grid-cols-3 divide-x divide-[var(--border)] bg-[var(--surface-alt)] text-center font-mono-code text-[10px]">
          <div className="p-2">
            <div className="font-bold">BSS</div>
            <div className="text-[var(--text-muted)]">zeroed globals</div>
          </div>
          <div className="p-2">
            <div className="font-bold">DATA</div>
            <div className="text-[var(--text-muted)]">init globals</div>
          </div>
          <div className="p-2">
            <div className="font-bold">TEXT (RO)</div>
            <div className="text-[var(--text-muted)]">LOW ADDR</div>
          </div>
        </div>
      </div>

      <p className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm font-medium">
        <RichText text={st.caption[lang]} />
      </p>
    </div>
  );
}
