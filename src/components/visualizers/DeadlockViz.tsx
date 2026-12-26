"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Lock, AlertOctagon, CheckCircle2 } from "lucide-react";
import { useApp } from "@/context/AppContext";

export function DeadlockViz() {
  const { lang } = useApp();
  const [fixed, setFixed] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setFixed(false)}
          className={`rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
            !fixed ? "border-rose-600 bg-rose-600 text-white" : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]"
          }`}
        >
          {lang === "bn" ? "Deadlock (T1: A→B, T2: B→A)" : "Deadlock (T1: A→B, T2: B→A)"}
        </button>
        <button
          onClick={() => setFixed(true)}
          className={`rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
            fixed ? "border-emerald-600 bg-emerald-600 text-white" : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]"
          }`}
        >
          {lang === "bn" ? "Fixed (সবাই A → B অর্ডারে!)" : "Fixed (Global Order A → B!)"}
        </button>
      </div>

      <motion.div
        key={String(fixed)}
        initial={{ opacity: 0.7 }}
        animate={{ opacity: 1 }}
        className={`rounded-2xl border-2 p-5 ${
          fixed
            ? "border-emerald-500/60 bg-emerald-500/5"
            : "border-rose-500/60 bg-rose-500/5"
        }`}
      >
        <div className="grid items-center gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-center">
            <div className="text-xs font-bold text-blue-600 dark:text-blue-400">Thread 1</div>
            <div className="mt-2 inline-flex items-center gap-1 rounded bg-blue-500/15 px-2 py-1 font-mono-code text-xs font-semibold">
              <Lock className="h-3 w-3" /> {fixed ? "1. locks A → 2. locks B → done" : "holds Lock A"}
            </div>
            {!fixed && (
              <div className="mt-2 text-xs font-semibold text-rose-600 dark:text-rose-400">
                {lang === "bn" ? "⏳ অপেক্ষায়: Lock B" : "⏳ waiting for: Lock B"}
              </div>
            )}
          </div>

          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-center">
            <div className="text-xs font-bold text-violet-600 dark:text-violet-400">Thread 2</div>
            <div className="mt-2 inline-flex items-center gap-1 rounded bg-violet-500/15 px-2 py-1 font-mono-code text-xs font-semibold">
              <Lock className="h-3 w-3" /> {fixed ? "waits A → locks A → B → done" : "holds Lock B"}
            </div>
            {!fixed && (
              <div className="mt-2 text-xs font-semibold text-rose-600 dark:text-rose-400">
                {lang === "bn" ? "⏳ অপেক্ষায়: Lock A" : "⏳ waiting for: Lock A"}
              </div>
            )}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-[var(--surface)] px-4 py-3 text-sm font-bold">
          {fixed ? (
            <>
              <CheckCircle2 className="h-5 w-5 text-emerald-500" />
              <span className="text-emerald-700 dark:text-emerald-300">
                {lang === "bn"
                  ? "কোনো চক্র (Cycle) নেই! T1 শেষ করে A ছাড়লেই T2 সুন্দরভাবে শেষ করে।"
                  : "No cycle! Once T1 finishes and releases A, T2 acquires A → B cleanly."}
              </span>
            </>
          ) : (
            <>
              <AlertOctagon className="h-5 w-5 text-rose-500" />
              <span className="text-rose-700 dark:text-rose-300">
                {lang === "bn"
                  ? "চিরতরে ফ্রিজ! T1 → B → T2 → A → T1 (Circular Wait Deadlock)"
                  : "Frozen forever! T1 → B → T2 → A → T1 (Circular Wait Deadlock)"}
              </span>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}
