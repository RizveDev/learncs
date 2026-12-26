"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, Cpu } from "lucide-react";
import { useApp } from "@/context/AppContext";

interface ComplexityRow {
  id: string;
  label: string;
  name: { bn: string; en: string };
  ops: (n: number) => number;
  barClass: string;
  textClass: string;
  stroke: string;
  example: { bn: string; en: string };
}

const ROWS: ComplexityRow[] = [
  {
    id: "o1",
    label: "O(1)",
    name: { bn: "কনস্ট্যান্ট", en: "Constant" },
    ops: () => 1,
    barClass: "bg-emerald-500",
    textClass: "text-emerald-600 dark:text-emerald-400",
    stroke: "#10b981",
    example: { bn: "Array ইনডেক্স / Hash Lookup", en: "Array index / Hash lookup" },
  },
  {
    id: "ologn",
    label: "O(log n)",
    name: { bn: "লগারিদমিক", en: "Logarithmic" },
    ops: (n) => Math.max(1, Math.ceil(Math.log2(n))),
    barClass: "bg-cyan-500",
    textClass: "text-cyan-600 dark:text-cyan-400",
    stroke: "#06b6d4",
    example: { bn: "Binary Search / B-Tree Seek", en: "Binary Search / B-Tree seek" },
  },
  {
    id: "on",
    label: "O(n)",
    name: { bn: "লিনিয়ার", en: "Linear" },
    ops: (n) => n,
    barClass: "bg-blue-500",
    textClass: "text-blue-600 dark:text-blue-400",
    stroke: "#3b82f6",
    example: { bn: "একবার লুপ / Table Scan", en: "Single pass / Table scan" },
  },
  {
    id: "onlogn",
    label: "O(n log n)",
    name: { bn: "লিনিয়ারিদমিক", en: "Linearithmic" },
    ops: (n) => Math.round(n * Math.log2(n)),
    barClass: "bg-amber-500",
    textClass: "text-amber-600 dark:text-amber-400",
    stroke: "#f59e0b",
    example: { bn: "MergeSort / TimSort / QuickSort", en: "MergeSort / TimSort / QuickSort" },
  },
  {
    id: "on2",
    label: "O(n²)",
    name: { bn: "কোয়াড্রাটিক", en: "Quadratic" },
    ops: (n) => n * n,
    barClass: "bg-rose-500",
    textClass: "text-rose-600 dark:text-rose-400",
    stroke: "#f43f5e",
    example: { bn: "নেস্টেড লুপ (for ভেতরে for)", en: "Nested loops (for inside for)" },
  },
];

function formatTime(ops: number): string {
  // Assumes 1,000,000 ops/sec (1 µs per op)
  if (ops < 1000) return `${ops} µs`;
  const ms = ops / 1000;
  if (ms < 1000) return `${ms < 10 ? ms.toFixed(1) : Math.round(ms)} ms`;
  return `${(ms / 1000).toFixed(2)} s`;
}

export function BigOViz() {
  const { lang } = useApp();
  const [n, setN] = useState(200);
  const [scale, setScale] = useState<"log" | "linear">("log");

  const maxLinear = n * n;
  const maxLog = Math.log10(maxLinear + 1);

  const nLogN = Math.round(n * Math.log2(n));
  const nSq = n * n;
  const ratio = Math.round(nSq / Math.max(1, nLogN));

  const getWidthPct = (val: number) => {
    if (scale === "linear") {
      return Math.max(1.5, (val / maxLinear) * 100);
    }
    return Math.max(2, (Math.log10(val + 1) / maxLog) * 100);
  };

  // Build SVG polyline points (normalized to 280x96 log chart)
  const buildPoints = (fn: (x: number) => number) => {
    const samples = 24;
    const pts: string[] = [];
    const maxY = Math.log10(n * n + 1);
    for (let i = 0; i <= samples; i++) {
      const curN = Math.max(2, (i / samples) * n);
      const x = 10 + (i / samples) * 260;
      const yNorm = Math.log10(fn(curN) + 1) / Math.max(1, maxY);
      const y = 86 - yNorm * 76;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(" ");
  };

  const insight =
    n < 50
      ? {
          bn: `ছোট ইনপুট (n = ${n})-এ O(n²) এবং O(n log n)-এর পার্থক্য চোখে পড়ে না (${nSq.toLocaleString()} vs ${nLogN.toLocaleString()} ops)। তাই ছোট অ্যারেতে সরল কোডই জিতে!`,
          en: `At small n = ${n}, O(n²) (${nSq.toLocaleString()}) and O(n log n) (${nLogN.toLocaleString()}) are both tiny — simple readable code wins here.`,
        }
      : n < 400
      ? {
          bn: `n = ${n}-এ নেস্টেড লুপ O(n²) ইতিমধ্যে O(n log n)-এর চেয়ে ${ratio}× বেশি কাজ করছে (${nSq.toLocaleString()} ops)! HashSet বা Sort দিয়ে নামিয়ে আনা জরুরি।`,
          en: `At n = ${n}, O(n²) is already ${ratio}× slower than O(n log n) (${nSq.toLocaleString()} ops). Switching to a HashSet or sorting starts paying off massively.`,
        }
      : {
          bn: `সতর্কতা! n = ${n}-এ O(n²) করছে ${nSq.toLocaleString()} অপারেশন — যা O(n log n)-এর চেয়ে ${ratio}× বেশি! প্রোডাকশনে n = 100,000 হলে O(n²) সার্ভারকে সম্পূর্ণ হ্যাং করে দেবে।`,
          en: `Danger zone! At n = ${n}, O(n²) takes ${nSq.toLocaleString()} ops — ${ratio}× more than O(n log n)! At n = 100,000 in production, O(n²) will freeze your service.`,
        };

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)] p-4">
        <div className="flex-1 min-w-[200px] space-y-1.5">
          <div className="flex items-center justify-between text-xs font-bold">
            <label htmlFor="big-o-slider">
              {lang === "bn" ? "ইনপুট সাইজ (n)" : "Input Size (n)"}
            </label>
            <span className="rounded bg-blue-600 px-2 py-0.5 font-mono-code text-white">
              n = {n}
            </span>
          </div>
          <input
            id="big-o-slider"
            type="range"
            min={10}
            max={1000}
            step={10}
            value={n}
            onChange={(e) => setN(Number(e.target.value))}
            className="w-full accent-blue-600 cursor-pointer"
          />
          <div className="flex flex-wrap gap-1.5">
            {[10, 50, 100, 500, 1000].map((preset) => (
              <button
                type="button"
                key={preset}
                onClick={() => setN(preset)}
                className={`rounded-md px-2 py-0.5 font-mono-code text-[11px] font-semibold cursor-pointer border transition-colors ${
                  n === preset
                    ? "border-blue-500 bg-blue-500/15 text-blue-700 dark:text-blue-300"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]"
                }`}
              >
                {preset}
              </button>
            ))}
          </div>
        </div>

        <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setScale("log")}
            className={`rounded-md px-3 py-1.5 cursor-pointer ${
              scale === "log" ? "bg-indigo-600 text-white" : "text-[var(--text-muted)]"
            }`}
          >
            {lang === "bn" ? "Log স্কেল" : "Log Scale"}
          </button>
          <button
            type="button"
            onClick={() => setScale("linear")}
            className={`rounded-md px-3 py-1.5 cursor-pointer ${
              scale === "linear" ? "bg-rose-600 text-white" : "text-[var(--text-muted)]"
            }`}
          >
            {lang === "bn" ? "Linear স্কেল" : "Linear Scale"}
          </button>
        </div>
      </div>

      {/* Live Bars + Mini SVG Growth Curve */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-2.5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="flex items-center justify-between text-[11px] font-bold text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <TrendingUp className="h-3.5 w-3.5 text-blue-500" />
              {lang === "bn"
                ? `অপারেশন সংখ্যা (${scale === "log" ? "Log" : "Linear"} ভিউ)`
                : `Operation Count (${scale === "log" ? "Log" : "Linear"} View)`}
            </span>
            <span className="inline-flex items-center gap-1">
              <Cpu className="h-3.5 w-3.5" /> 1 op = 1 µs
            </span>
          </div>

          <div className="space-y-3">
            {ROWS.map((row) => {
              const count = row.ops(n);
              const width = getWidthPct(count);
              return (
                <div key={row.id} className="space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className={`font-mono-code font-extrabold ${row.textClass}`}>
                        {row.label}
                      </span>
                      <span className="text-[11px] text-[var(--text-muted)]">
                        {row.name[lang]} • {row.example[lang]}
                      </span>
                    </div>
                    <div className="font-mono-code font-bold text-[var(--text)]">
                      {count.toLocaleString()} ops{" "}
                      <span className="text-[11px] font-normal text-[var(--text-muted)]">
                        ({formatTime(count)})
                      </span>
                    </div>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full bg-[var(--surface-alt)]">
                    <motion.div
                      animate={{ width: `${width}%` }}
                      transition={{ type: "spring", stiffness: 200, damping: 26 }}
                      className={`h-full rounded-full ${row.barClass}`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* SVG Log Growth Curve */}
        <div className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <div className="text-[11px] font-bold text-[var(--text-muted)]">
            {lang === "bn" ? "গ্রোথ কার্ভ (0 → n)" : "Growth Curve (0 → n)"}
          </div>
          <svg
            viewBox="0 0 280 100"
            className="my-2 h-32 w-full"
            role="img"
            aria-label="Big-O growth curve comparison"
          >
            <line x1="10" y1="86" x2="270" y2="86" stroke="currentColor" strokeOpacity="0.2" />
            <line x1="10" y1="10" x2="10" y2="86" stroke="currentColor" strokeOpacity="0.2" />
            {ROWS.map((row) => (
              <polyline
                key={row.id}
                fill="none"
                stroke={row.stroke}
                strokeWidth="2.5"
                strokeLinecap="round"
                points={buildPoints(row.ops)}
              />
            ))}
          </svg>
          <div className="flex flex-wrap gap-x-3 gap-y-1 text-[10px] font-mono-code font-bold">
            {ROWS.map((row) => (
              <span key={row.id} className={row.textClass}>
                ● {row.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Insight Callout */}
      <div
        className={`rounded-xl border px-4 py-3 text-xs leading-relaxed font-medium ${
          n >= 400
            ? "border-rose-500/50 bg-rose-500/10 text-rose-800 dark:text-rose-200"
            : n >= 50
            ? "border-amber-500/50 bg-amber-500/10 text-amber-800 dark:text-amber-200"
            : "border-emerald-500/50 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200"
        }`}
      >
        {insight[lang]}
      </div>
    </div>
  );
}
