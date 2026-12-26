"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { useApp } from "@/context/AppContext";

interface StepState {
  label: { bn: string; en: string };
  callerA: number;
  callerB: number;
  fnA: string;
  fnB: string;
  temp: string;
  activeLine: number;
  arrowActive: boolean;
}

const VALUE_STEPS: StepState[] = [
  {
    label: { bn: "শুরু: main()-এ a=5, b=9", en: "Start: main() holds a=5, b=9" },
    callerA: 5, callerB: 9, fnA: "—", fnB: "—", temp: "—", activeLine: 0, arrowActive: false,
  },
  {
    label: { bn: "কপি পাঠানো হলো: ফাংশনের a, b আলাদা বাক্স!", en: "Copies created: swap() gets brand new boxes!" },
    callerA: 5, callerB: 9, fnA: "5 (copy)", fnB: "9 (copy)", temp: "—", activeLine: 1, arrowActive: false,
  },
  {
    label: { bn: "temp = a (কপি থেকে 5 রাখা হলো)", en: "temp = a (reads copy 5)" },
    callerA: 5, callerB: 9, fnA: "5 (copy)", fnB: "9 (copy)", temp: "5", activeLine: 2, arrowActive: false,
  },
  {
    label: { bn: "a = b; b = temp (শুধু কপিই বদলাল!)", en: "a = b; b = temp (only the copies swapped!)" },
    callerA: 5, callerB: 9, fnA: "9 (copy)", fnB: "5 (copy)", temp: "5", activeLine: 3, arrowActive: false,
  },
  {
    label: { bn: "ফাংশন শেষ! main()-এ a=5, b=9 অপরিবর্তিত!", en: "Returned! main() is still a=5, b=9 (unchanged!)" },
    callerA: 5, callerB: 9, fnA: "popped", fnB: "popped", temp: "popped", activeLine: 4, arrowActive: false,
  },
];

const REF_STEPS: StepState[] = [
  {
    label: { bn: "শুরু: main()-এ a=5 (0x100), b=9 (0x104)", en: "Start: main() holds a=5 (0x100), b=9 (0x104)" },
    callerA: 5, callerB: 9, fnA: "—", fnB: "—", temp: "—", activeLine: 0, arrowActive: false,
  },
  {
    label: { bn: "ঠিকানা পাঠানো হলো: pA → 0x100, pB → 0x104", en: "Addresses passed: pA → 0x100, pB → 0x104" },
    callerA: 5, callerB: 9, fnA: "0x100", fnB: "0x104", temp: "—", activeLine: 1, arrowActive: true,
  },
  {
    label: { bn: "temp = *pA (ঠিকানায় গিয়ে আসল 5 পড়া হলো)", en: "temp = *pA (follows pointer to read 5)" },
    callerA: 5, callerB: 9, fnA: "0x100", fnB: "0x104", temp: "5", activeLine: 2, arrowActive: true,
  },
  {
    label: { bn: "*pA = *pB; *pB = temp (আসল মেমোরি বদলে গেল!)", en: "*pA = *pB; *pB = temp (mutates real memory!)" },
    callerA: 9, callerB: 5, fnA: "0x100", fnB: "0x104", temp: "5", activeLine: 3, arrowActive: true,
  },
  {
    label: { bn: "ফাংশন শেষ! main()-এ এখন a=9, b=5!", en: "Returned! main() now holds a=9, b=5!" },
    callerA: 9, callerB: 5, fnA: "popped", fnB: "popped", temp: "popped", activeLine: 4, arrowActive: false,
  },
];

export function PointerSwapViz() {
  const { lang } = useApp();
  const [mode, setMode] = useState<"value" | "ref">("ref");
  const [step, setStep] = useState(0);

  const steps = mode === "value" ? VALUE_STEPS : REF_STEPS;
  const st = steps[step];

  const switchMode = (m: "value" | "ref") => {
    setMode(m);
    setStep(0);
  };

  return (
    <div className="space-y-4">
      {/* Mode toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5 text-xs font-semibold">
          <button
            onClick={() => switchMode("value")}
            className={`rounded-md px-3 py-1.5 transition cursor-pointer ${
              mode === "value" ? "bg-rose-600 text-white" : "text-[var(--text-muted)]"
            }`}
          >
            {lang === "bn" ? "By Value (কপি — ব্যর্থ)" : "By Value (Copy — Fails)"}
          </button>
          <button
            onClick={() => switchMode("ref")}
            className={`rounded-md px-3 py-1.5 transition cursor-pointer ${
              mode === "ref" ? "bg-emerald-600 text-white" : "text-[var(--text-muted)]"
            }`}
          >
            {lang === "bn" ? "By Pointer / &mut / ref" : "By Pointer / &mut / ref"}
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1.5 disabled:opacity-40 cursor-pointer"
            aria-label="Previous step"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="min-w-[60px] text-center font-mono-code text-xs font-semibold">
            {step + 1} / {steps.length}
          </span>
          <button
            onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))}
            disabled={step === steps.length - 1}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1.5 disabled:opacity-40 cursor-pointer"
            aria-label="Next step"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <button
            onClick={() => setStep(0)}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1.5 cursor-pointer"
            aria-label="Reset"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Frames diagram */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="mb-3 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
            <span>Stack Frame: main()</span>
            <span className="rounded bg-blue-500/15 px-2 py-0.5 text-blue-600 dark:text-blue-400">Caller</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <motion.div
              key={`a-${st.callerA}`}
              initial={{ scale: 1.08 }}
              animate={{ scale: 1 }}
              className="rounded-xl border-2 border-blue-500/50 bg-blue-500/10 p-3 text-center"
            >
              <div className="font-mono-code text-[10px] text-[var(--text-muted)]">0x100 · int a</div>
              <div className="mt-1 font-mono-code text-2xl font-bold text-blue-600 dark:text-blue-400">
                {st.callerA}
              </div>
            </motion.div>
            <motion.div
              key={`b-${st.callerB}`}
              initial={{ scale: 1.08 }}
              animate={{ scale: 1 }}
              className="rounded-xl border-2 border-violet-500/50 bg-violet-500/10 p-3 text-center"
            >
              <div className="font-mono-code text-[10px] text-[var(--text-muted)]">0x104 · int b</div>
              <div className="mt-1 font-mono-code text-2xl font-bold text-violet-600 dark:text-violet-400">
                {st.callerB}
              </div>
            </motion.div>
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="mb-3 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
            <span>Stack Frame: swap()</span>
            <span
              className={`rounded px-2 py-0.5 ${
                mode === "ref"
                  ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                  : "bg-rose-500/15 text-rose-600 dark:text-rose-400"
              }`}
            >
              {mode === "ref" ? "Indirection" : "Copies"}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { name: mode === "ref" ? "pA" : "a", val: st.fnA },
              { name: mode === "ref" ? "pB" : "b", val: st.fnB },
              { name: "temp", val: st.temp },
            ].map((slot) => (
              <div
                key={slot.name}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-2.5 text-center"
              >
                <div className="font-mono-code text-[10px] text-[var(--text-muted)]">{slot.name}</div>
                <div className="mt-1 font-mono-code text-xs font-bold">{slot.val}</div>
                {st.arrowActive && slot.name !== "temp" && (
                  <div className="mt-1 text-[9px] font-semibold text-emerald-600 dark:text-emerald-400">
                    ← points to {slot.name === "pA" ? "main.a" : "main.b"}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Step caption */}
      <motion.div
        key={`${mode}-${step}`}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        className={`rounded-xl border px-4 py-3 text-sm font-medium ${
          step === steps.length - 1
            ? mode === "ref"
              ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
              : "border-rose-500/50 bg-rose-500/10 text-rose-700 dark:text-rose-300"
            : "border-[var(--border)] bg-[var(--surface)]"
        }`}
      >
        {st.label[lang]}
      </motion.div>
    </div>
  );
}
