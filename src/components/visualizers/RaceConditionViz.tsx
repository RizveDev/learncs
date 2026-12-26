"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { useApp } from "@/context/AppContext";

interface RaceStep {
  t1: string;
  t2: string;
  ram: number;
  note: { bn: string; en: string };
}

const BUGGY: RaceStep[] = [
  { t1: "idle", t2: "idle", ram: 0, note: { bn: "শুরু: RAM-এ counter = 0", en: "Start: counter in RAM = 0" } },
  { t1: "LOAD 0 → reg=0", t2: "idle", ram: 0, note: { bn: "Thread 1 RAM থেকে 0 পড়ল (context switch ঘটে গেল!)", en: "Thread 1 LOADS 0 (preempted before storing!)" } },
  { t1: "paused (reg=0)", t2: "LOAD 0 → reg=0", ram: 0, note: { bn: "Thread 2-ও পুরনো 0 পড়ে ফেলল!", en: "Thread 2 also LOADS the stale 0!" } },
  { t1: "paused (reg=0)", t2: "ADD → 1, STORE 1", ram: 1, note: { bn: "Thread 2 যোগ করে RAM-এ 1 লিখল।", en: "Thread 2 ADDS 1 and STORES 1." } },
  { t1: "ADD → 1, STORE 1", t2: "done", ram: 1, note: { bn: "💥 Thread 1 পুরনো 0+1 = 1 ওভাররাইট করল! Lost Update! (হওয়া উচিত ছিল 2!)", en: "💥 Thread 1 overwrites RAM with 0+1 = 1! Lost Update! (Expected 2!)" } },
];

const FIXED: RaceStep[] = [
  { t1: "idle", t2: "idle", ram: 0, note: { bn: "শুরু: RAM-এ Atomic counter = 0", en: "Start: Atomic counter in RAM = 0" } },
  { t1: "ATOMIC INC (0→1)", t2: "waiting (HW lock)", ram: 1, note: { bn: "Thread 1 অবিভাজ্য (indivisible) ধাপে 0 → 1 করল!", en: "Thread 1 completes atomic LOAD+ADD+STORE (0 → 1)!" } },
  { t1: "done", t2: "ATOMIC INC (1→2)", ram: 2, note: { bn: "✅ Thread 2 নতুন 1 পড়ে 1 → 2 করল! সঠিক ফলাফল = 2!", en: "✅ Thread 2 sees 1 and atomically updates to 2! Exact!" } },
];

export function RaceConditionViz() {
  const { lang } = useApp();
  const [mode, setMode] = useState<"buggy" | "fixed">("buggy");
  const [step, setStep] = useState(0);

  const list = mode === "buggy" ? BUGGY : FIXED;
  const st = list[step];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5 text-xs font-semibold">
          <button
            onClick={() => { setMode("buggy"); setStep(0); }}
            className={`rounded-md px-3 py-1.5 cursor-pointer ${mode === "buggy" ? "bg-rose-600 text-white" : "text-[var(--text-muted)]"}`}
          >
            {lang === "bn" ? "Buggy (counter++)" : "Buggy (counter++)"}
          </button>
          <button
            onClick={() => { setMode("fixed"); setStep(0); }}
            className={`rounded-md px-3 py-1.5 cursor-pointer ${mode === "fixed" ? "bg-emerald-600 text-white" : "text-[var(--text-muted)]"}`}
          >
            {lang === "bn" ? "Fixed (Atomic / Mutex)" : "Fixed (Atomic / Mutex)"}
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button aria-label="Previous step" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1.5 disabled:opacity-40 cursor-pointer">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="min-w-[56px] text-center font-mono-code text-xs font-semibold">{step + 1} / {list.length}</span>
          <button aria-label="Next step" onClick={() => setStep((s) => Math.min(list.length - 1, s + 1))} disabled={step === list.length - 1} className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1.5 disabled:opacity-40 cursor-pointer">
            <ChevronRight className="h-4 w-4" />
          </button>
          <button aria-label="Reset" onClick={() => setStep(0)} className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1.5 cursor-pointer">
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <div className="rounded-xl border border-blue-500/40 bg-blue-500/10 p-4 text-center">
          <div className="text-xs font-bold text-blue-600 dark:text-blue-400">Thread 1</div>
          <div className="mt-2 font-mono-code text-xs font-semibold">{st.t1}</div>
        </div>

        <motion.div
          key={`ram-${mode}-${st.ram}`}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          className={`rounded-xl border-2 p-4 text-center ${
            step === list.length - 1 && mode === "buggy"
              ? "border-rose-500 bg-rose-500/15"
              : step === list.length - 1 && mode === "fixed"
              ? "border-emerald-500 bg-emerald-500/15"
              : "border-[var(--border)] bg-[var(--surface)]"
          }`}
        >
          <div className="text-[10px] font-bold uppercase text-[var(--text-muted)]">Shared RAM: counter</div>
          <div className="mt-1 font-mono-code text-3xl font-extrabold">{st.ram}</div>
          <div className="text-[10px] text-[var(--text-muted)]">expected: 2</div>
        </motion.div>

        <div className="rounded-xl border border-violet-500/40 bg-violet-500/10 p-4 text-center">
          <div className="text-xs font-bold text-violet-600 dark:text-violet-400">Thread 2</div>
          <div className="mt-2 font-mono-code text-xs font-semibold">{st.t2}</div>
        </div>
      </div>

      <p className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm font-medium">
        {st.note[lang]}
      </p>
    </div>
  );
}
