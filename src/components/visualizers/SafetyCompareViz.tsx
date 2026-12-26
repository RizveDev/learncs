"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ShieldAlert, ShieldCheck, Sparkles, ChevronRight, RotateCcw } from "lucide-react";
import { useApp } from "@/context/AppContext";

const PHASES = [
  {
    title: { bn: "ধাপ ১: অবজেক্ট তৈরি", en: "Step 1: Allocate Data" },
    c: { status: "ok", text: { bn: "Stack-এ local = 99 তৈরি হলো", en: "local = 99 created on stack" } },
    csharp: { status: "ok", text: { bn: "Heap-এ Holder(99) তৈরি হলো", en: "Holder(99) allocated on GC heap" } },
    rust: { status: "ok", text: { bn: "local = 99 তৈরি (owner = fn)", en: "local = 99 created (owner = fn)" } },
  },
  {
    title: { bn: "ধাপ ২: ফাংশন থেকে রেফারেন্স রিটার্ন", en: "Step 2: Try Returning Reference" },
    c: { status: "warn", text: { bn: "কম্পাইল হলো! &local পয়েন্টার বাইরে গেল", en: "Compiled! Raw &local escaped frame" } },
    csharp: { status: "ok", text: { bn: "reference ফেরত গেল (GC ট্র্যাক করছে)", en: "Object ref returned (tracked by GC)" } },
    rust: { status: "blocked", text: { bn: "ERROR[E0515]! কম্পাইলার আটকে দিল!", en: "ERROR[E0515]! Blocked at compile time!" } },
  },
  {
    title: { bn: "ধাপ ৩: মূল ফাংশন শেষ হওয়ার পর পড়া", en: "Step 3: Read After Function Returns" },
    c: { status: "crash", text: { bn: "💥 Dangling Pointer! Garbage / Crash / Security Hole", en: "💥 Dangling Pointer! Garbage / Crash / Exploit" } },
    csharp: { status: "ok", text: { bn: "✅ নিরাপদ (মান = 99) — GC এখনো মুছেনি", en: "✅ Safe (value = 99) — kept alive by GC" } },
    rust: { status: "blocked", text: { bn: "🛡️ রানই হতে পারেনি — শূন্য বাগ, শূন্য GC!", en: "🛡️ Never shipped — zero bug, zero GC!" } },
  },
];

export function SafetyCompareViz() {
  const { lang } = useApp();
  const [phase, setPhase] = useState(0);
  const current = PHASES[phase];

  const badge = (status: string) => {
    if (status === "crash") return "border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300";
    if (status === "warn") return "border-amber-500 bg-amber-500/15 text-amber-700 dark:text-amber-300";
    if (status === "blocked") return "border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300";
    return "border-blue-500/40 bg-blue-500/10 text-blue-700 dark:text-blue-300";
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {PHASES.map((p, idx) => (
            <button
              key={idx}
              onClick={() => setPhase(idx)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                phase === idx
                  ? "border-emerald-500 bg-emerald-500 text-white"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]"
              }`}
            >
              {p.title[lang]}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setPhase((p) => (p + 1) % PHASES.length)}
            className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
          >
            {lang === "bn" ? "পরের ধাপ" : "Next"} <ChevronRight className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => setPhase(0)}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1.5 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* 3 lanes */}
      <div className="grid gap-3 md:grid-cols-3">
        {[
          { key: "c", name: "C (Manual)", icon: ShieldAlert, data: current.c, sub: "No GC · No Borrow Checker" },
          { key: "csharp", name: "C# (Tracing GC)", icon: Sparkles, data: current.csharp, sub: "Runtime Garbage Collector" },
          { key: "rust", name: "Rust (Ownership)", icon: ShieldCheck, data: current.rust, sub: "Compile-time Proof · No GC" },
        ].map((lane) => {
          const Icon = lane.icon;
          return (
            <motion.div
              key={`${lane.key}-${phase}`}
              initial={{ opacity: 0.6, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`flex flex-col rounded-2xl border-2 p-4 ${badge(lane.data.status)}`}
            >
              <div className="flex items-center gap-2 font-bold">
                <Icon className="h-4 w-4 shrink-0" />
                <span>{lane.name}</span>
              </div>
              <div className="mt-0.5 text-[10px] opacity-75">{lane.sub}</div>
              <div className="mt-4 rounded-xl bg-[var(--surface)]/80 p-3 text-sm font-semibold text-[var(--text)]">
                {lane.data.text[lang]}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
