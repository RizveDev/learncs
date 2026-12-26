"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import { useApp } from "@/context/AppContext";

export function VirtualMemoryViz() {
  const { lang } = useApp();
  const [selected, setSelected] = useState<"A" | "B">("A");

  return (
    <div className="space-y-4">
      <div className="grid items-center gap-4 md:grid-cols-3">
        {/* Process A */}
        <button
          onClick={() => setSelected("A")}
          className={`rounded-2xl border-2 p-4 text-left transition cursor-pointer ${
            selected === "A"
              ? "border-blue-500 bg-blue-500/10 shadow-md"
              : "border-[var(--border)] bg-[var(--surface)] opacity-80"
          }`}
        >
          <div className="text-xs font-bold uppercase text-blue-600 dark:text-blue-400">
            Process A (PID 101)
          </div>
          <div className="mt-3 space-y-2 font-mono-code text-xs">
            <div className="flex justify-between rounded-lg border border-blue-500/40 bg-[var(--surface)] px-3 py-2 font-bold">
              <span>0x1000</span>
              <span className="text-blue-600 dark:text-blue-400">val = 42</span>
            </div>
            <div className="flex justify-between rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-1.5 text-[var(--text-muted)]">
              <span>0x2000</span>
              <span>stack</span>
            </div>
          </div>
        </button>

        {/* MMU Translator */}
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-emerald-500/60 bg-emerald-500/5 p-4 text-center">
          <Lock className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
          <div className="mt-1 text-xs font-bold">OS Page Table + CPU MMU</div>
          <div className="mt-2 font-mono-code text-[11px] text-[var(--text-muted)]">
            {selected === "A" ? "PID 101: 0x1000 → Frame #7" : "PID 205: 0x1000 → Frame #19"}
          </div>
        </div>

        {/* Process B */}
        <button
          onClick={() => setSelected("B")}
          className={`rounded-2xl border-2 p-4 text-left transition cursor-pointer ${
            selected === "B"
              ? "border-violet-500 bg-violet-500/10 shadow-md"
              : "border-[var(--border)] bg-[var(--surface)] opacity-80"
          }`}
        >
          <div className="text-xs font-bold uppercase text-violet-600 dark:text-violet-400">
            Process B (PID 205)
          </div>
          <div className="mt-3 space-y-2 font-mono-code text-xs">
            <div className="flex justify-between rounded-lg border border-violet-500/40 bg-[var(--surface)] px-3 py-2 font-bold">
              <span>0x1000</span>
              <span className="text-violet-600 dark:text-violet-400">val = 999</span>
            </div>
            <div className="flex justify-between rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-1.5 text-[var(--text-muted)]">
              <span>0x2000</span>
              <span>stack</span>
            </div>
          </div>
        </button>
      </div>

      {/* Physical RAM */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
        <div className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
          {lang === "bn" ? "আসল Physical RAM (ফ্রেমসমূহ)" : "Physical DRAM Frames"}
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 font-mono-code text-xs">
          {[
            { id: 3, owner: "OS Kernel", active: false, color: "" },
            { id: 7, owner: "Proc A (42)", active: selected === "A", color: "border-blue-500 bg-blue-500/20 text-blue-700 dark:text-blue-300" },
            { id: 12, owner: "free", active: false, color: "" },
            { id: 19, owner: "Proc B (999)", active: selected === "B", color: "border-violet-500 bg-violet-500/20 text-violet-700 dark:text-violet-300" },
          ].map((f) => (
            <motion.div
              key={f.id}
              animate={{ scale: f.active ? 1.04 : 1 }}
              className={`rounded-xl border-2 p-3 text-center transition ${
                f.active ? f.color : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)]"
              }`}
            >
              <div className="text-[10px] opacity-75">Frame #{f.id}</div>
              <div className="mt-1 font-bold">{f.owner}</div>
            </motion.div>
          ))}
        </div>
      </div>

      <p className="text-xs text-[var(--text-muted)]">
        {lang === "bn"
          ? "দেখো: দুটি প্রসেসই ঠিক একই Virtual Address `0x1000` ব্যবহার করছে, কিন্তু ফিজিক্যাল RAM-এ তারা সম্পূর্ণ আলাদা ও সুরক্ষিত!"
          : "Both processes use the identical virtual address `0x1000`, yet they reside in completely separate, protected physical RAM frames."}
      </p>
    </div>
  );
}
