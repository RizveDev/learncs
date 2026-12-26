"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Scissors,
  Layers,
  Zap,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  HardDrive,
  ArrowDown,
  Code2,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { RichText } from "@/components/RichText";

type ParserMode = "classic" | "span";

interface CsvToken {
  id: number;
  name: string;
  fieldLabel: { bn: string; en: string };
  value: string;
  offset: number;
  length: number;
  heapBytes: number;
  color: {
    ring: string;
    bg: string;
    badge: string;
    cell: string;
  };
}

const RAW_CSV = "ORD-2026,450.00,PAID";
const CHARS = Array.from(RAW_CSV);

// 4 Heap Allocations in Classic mode: string[] (48 B) + 3 new Heap string copies (48 + 48 + 40 B) = 184 B
const STRING_ARRAY_BYTES = 48;

const TOKENS: CsvToken[] = [
  {
    id: 0,
    name: "orderId",
    fieldLabel: { bn: "টোকেন #1 (Order ID)", en: "Token #1 (Order ID)" },
    value: "ORD-2026",
    offset: 0,
    length: 8,
    heapBytes: 48,
    color: {
      ring: "border-sky-500",
      bg: "bg-sky-500/15",
      badge: "bg-sky-600 text-white",
      cell: "border-sky-500 bg-sky-500/20 text-sky-900 dark:text-sky-100",
    },
  },
  {
    id: 1,
    name: "amount",
    fieldLabel: { bn: "টোকেন #2 (Amount)", en: "Token #2 (Amount)" },
    value: "450.00",
    offset: 9,
    length: 6,
    heapBytes: 48,
    color: {
      ring: "border-emerald-500",
      bg: "bg-emerald-500/15",
      badge: "bg-emerald-600 text-white",
      cell: "border-emerald-500 bg-emerald-500/20 text-emerald-900 dark:text-emerald-100",
    },
  },
  {
    id: 2,
    name: "status",
    fieldLabel: { bn: "টোকেন #3 (Status)", en: "Token #3 (Status)" },
    value: "PAID",
    offset: 16,
    length: 4,
    heapBytes: 40,
    color: {
      ring: "border-violet-500",
      bg: "bg-violet-500/15",
      badge: "bg-violet-600 text-white",
      cell: "border-violet-500 bg-violet-500/20 text-violet-900 dark:text-violet-100",
    },
  },
];

const CLASSIC_TOTAL_BYTES =
  STRING_ARRAY_BYTES + TOKENS.reduce((acc, t) => acc + t.heapBytes, 0); // 184 B

export function DotnetSpanSliceViz() {
  const { lang } = useApp();
  const [mode, setMode] = useState<ParserMode>("span");
  const [selectedId, setSelectedId] = useState<number>(0);

  const activeToken = TOKENS[selectedId];
  const isSpan = mode === "span";

  return (
    <div className="space-y-4">
      {/* Mode Toggle Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)] p-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setMode("classic")}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
              !isSpan
                ? "border-rose-500 bg-rose-600 text-white shadow-sm"
                : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-rose-500/60 hover:text-[var(--text)]"
            }`}
          >
            <AlertTriangle className="h-3.5 w-3.5" />
            <span>
              {lang === "bn"
                ? "Classic Substring + Split (Allocating)"
                : "Classic Substring + Split (Allocating)"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMode("span")}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
              isSpan
                ? "border-emerald-500 bg-emerald-600 text-white shadow-sm"
                : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-emerald-500/60 hover:text-[var(--text)]"
            }`}
          >
            <Zap className="h-3.5 w-3.5" />
            <span>
              {lang === "bn"
                ? "ReadOnlySpan<char>.Slice (Zero-Alloc!)"
                : "ReadOnlySpan<char>.Slice (Zero-Alloc!)"}
            </span>
          </button>
        </div>

        <div className="flex items-center gap-2 font-mono-code text-[11px] font-bold">
          <span
            className={`rounded-full px-2.5 py-0.5 ${
              isSpan
                ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                : "bg-rose-500/15 text-rose-700 dark:text-rose-300"
            }`}
          >
            {isSpan
              ? lang === "bn"
                ? "0 Heap Allocs · 0 B GC চাপ"
                : "0 Heap Allocations · 0 B GC Pressure"
              : lang === "bn"
              ? `4 Heap Allocs · ${CLASSIC_TOTAL_BYTES} B`
              : `4 Heap Allocations · ${CLASSIC_TOTAL_BYTES} B`}
          </span>
        </div>
      </div>

      {/* Original Buffer & Clickable Token Selector */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)] p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
            <Scissors className="h-4 w-4 text-emerald-500" />
            <span>
              {lang === "bn"
                ? `মূল বাফার (Original Char Array · 20 chars) — টোকেন ক্লিক করো`
                : `Original Char Buffer (20 UTF-16 chars) — Click a Token`}
            </span>
          </div>
          <span className="font-mono-code text-[11px] font-semibold text-[var(--text-muted)]">
            Slice: [{activeToken.offset}..{activeToken.offset + activeToken.length}] (offset={activeToken.offset}, len={activeToken.length})
          </span>
        </div>

        {/* Token Picker Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {TOKENS.map((tok) => {
            const active = tok.id === selectedId;
            return (
              <button
                key={tok.id}
                type="button"
                onClick={() => setSelectedId(tok.id)}
                className={`inline-flex items-center gap-2 rounded-xl border-2 px-3 py-1.5 font-mono-code text-xs font-bold transition-all cursor-pointer ${
                  active
                    ? `${tok.color.ring} ${tok.color.bg} text-[var(--text)] shadow-sm`
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--text-muted)]"
                }`}
              >
                <span className={`rounded px-1.5 py-0.5 text-[10px] ${tok.color.badge}`}>
                  [{tok.offset}, {tok.length}]
                </span>
                <span>&quot;{tok.value}&quot;</span>
              </button>
            );
          })}
        </div>

        {/* Character Array Grid */}
        <div className="overflow-x-auto pb-1">
          <div className="inline-flex min-w-full gap-1">
            {CHARS.map((ch, idx) => {
              const inActiveSlice =
                idx >= activeToken.offset &&
                idx < activeToken.offset + activeToken.length;
              const isStart = idx === activeToken.offset;
              const isComma = ch === ",";

              return (
                <motion.div
                  key={`${idx}-${ch}`}
                  animate={{
                    y: inActiveSlice ? -3 : 0,
                    scale: inActiveSlice ? 1.04 : 1,
                  }}
                  transition={{ duration: 0.16 }}
                  className={`flex min-w-[30px] flex-1 flex-col items-center rounded-lg border py-1.5 font-mono-code transition-colors ${
                    inActiveSlice
                      ? activeToken.color.cell
                      : isComma
                      ? "border-dashed border-[var(--border)] bg-[var(--surface)]/50 text-[var(--text-muted)] opacity-60"
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]"
                  }`}
                >
                  <span className="text-[9px] font-semibold opacity-70">{idx}</span>
                  <span className="text-xs font-extrabold">{ch}</span>
                  <span className="h-3 text-[9px] font-bold">
                    {isStart ? "▲ptr" : ""}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Stack vs Managed Heap Side-by-Side Comparison */}
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          {/* STACK Panel */}
          <div className="rounded-xl border border-sky-500/40 bg-[var(--surface)] p-3.5 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-sky-700 dark:text-sky-300">
                <Cpu className="h-4 w-4" />
                {lang === "bn" ? "STACK ফ্রেম (O(1) · Zero GC)" : "STACK Frame (O(1) · Zero GC)"}
              </span>
              <span className="rounded-full bg-sky-500/15 px-2 py-0.5 font-mono-code text-[10px] font-bold text-sky-700 dark:text-sky-300">
                {isSpan ? "3 × 16 B = 48 B Stack" : "1 × 8 B ref"}
              </span>
            </div>

            <AnimatePresence mode="wait">
              {isSpan ? (
                <motion.div
                  key="stack-span"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="space-y-2"
                >
                  {TOKENS.map((tok) => {
                    const active = tok.id === selectedId;
                    return (
                      <button
                        key={tok.id}
                        type="button"
                        onClick={() => setSelectedId(tok.id)}
                        className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left font-mono-code text-[11px] transition-all cursor-pointer ${
                          active
                            ? `${tok.color.ring} ${tok.color.bg} font-bold`
                            : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)]"
                        }`}
                      >
                        <span>
                          ReadOnlySpan&lt;char&gt; <strong>{tok.name}</strong>
                        </span>
                        <span className="rounded bg-[var(--surface)] px-1.5 py-0.5 text-[10px]">
                          {`{ ptr: &buf[${tok.offset}], len: ${tok.length} }`} (16 B)
                        </span>
                      </button>
                    );
                  })}
                </motion.div>
              ) : (
                <motion.div
                  key="stack-classic"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="space-y-2"
                >
                  <div className="rounded-lg border border-amber-500/50 bg-amber-500/10 px-3 py-2 font-mono-code text-[11px] font-semibold">
                    string[] parts → 0x7F2A_0100 (Heap Ref · 8 B)
                  </div>
                  <div className="flex items-center justify-center py-1 text-rose-600 dark:text-rose-400">
                    <ArrowDown className="h-4 w-4" />
                  </div>
                  <p className="text-[11px] leading-relaxed text-[var(--text-muted)]">
                    <RichText
                      text={
                        lang === "bn"
                          ? "`Split(',')` প্রতিটি টোকেনের অক্ষর কপি করে হিপে নতুন `string` ও `string[]` বানায় — স্ট্যাকে শুধু অ্যারের রেফারেন্স থাকে!"
                          : "`Split(',')` copies characters into brand-new heap `string` objects plus a `string[]` array — the stack only holds the array reference!"
                      }
                    />
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* MANAGED HEAP Panel */}
          <div
            className={`rounded-xl border p-3.5 space-y-2.5 ${
              isSpan
                ? "border-emerald-500/45 bg-emerald-500/[0.04]"
                : "border-rose-500/50 bg-rose-500/[0.05]"
            }`}
          >
            <div className="flex items-center justify-between">
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-extrabold ${
                  isSpan
                    ? "text-emerald-700 dark:text-emerald-300"
                    : "text-rose-700 dark:text-rose-300"
                }`}
              >
                <HardDrive className="h-4 w-4" />
                {lang === "bn" ? "MANAGED HEAP (GC চাপ)" : "MANAGED HEAP (GC Pressure)"}
              </span>
              <span
                className={`rounded-full px-2 py-0.5 font-mono-code text-[10px] font-bold ${
                  isSpan
                    ? "bg-emerald-600 text-white"
                    : "bg-rose-600 text-white"
                }`}
              >
                {isSpan ? "0 Allocs · 0 B" : `4 Allocs · ${CLASSIC_TOTAL_BYTES} B`}
              </span>
            </div>

            <AnimatePresence mode="wait">
              {isSpan ? (
                <motion.div
                  key="heap-span"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="flex flex-col items-center justify-center rounded-xl border border-dashed border-emerald-500/50 bg-[var(--surface)] px-4 py-6 text-center space-y-1.5"
                >
                  <CheckCircle2 className="h-6 w-6 text-emerald-500" />
                  <div className="font-mono-code text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                    0 Heap Allocations · 0 B GC Pressure!
                  </div>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    <RichText
                      text={
                        lang === "bn"
                          ? "`ReadOnlySpan<char>` একটি `ref struct` — এটি কখনোই হিপে বক্স হয় না; সরাসরি মূল বাফারের `&buf[offset]` ও `length` দেখিয়ে দেয়।"
                          : "`ReadOnlySpan<char>` is a `ref struct` — it cannot box onto the heap and simply points straight into `&buf[offset]` with `length`."
                      }
                    />
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="heap-classic"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="space-y-1.5"
                >
                  <div className="flex items-center justify-between rounded-lg border border-rose-500/45 bg-[var(--surface)] px-2.5 py-1.5 font-mono-code text-[11px]">
                    <span className="font-bold text-rose-700 dark:text-rose-300">
                      Alloc #1: string[3] array
                    </span>
                    <span className="rounded bg-rose-500/15 px-1.5 py-0.5 text-[10px] font-bold text-rose-700 dark:text-rose-300">
                      {STRING_ARRAY_BYTES} B
                    </span>
                  </div>
                  {TOKENS.map((tok, i) => {
                    const active = tok.id === selectedId;
                    return (
                      <button
                        key={tok.id}
                        type="button"
                        onClick={() => setSelectedId(tok.id)}
                        className={`flex w-full items-center justify-between rounded-lg border px-2.5 py-1.5 font-mono-code text-[11px] transition-all cursor-pointer ${
                          active
                            ? `${tok.color.ring} ${tok.color.bg} font-bold`
                            : "border-rose-500/35 bg-[var(--surface)] text-[var(--text)]"
                        }`}
                      >
                        <span>
                          Alloc #{i + 2}: new string(&quot;{tok.value}&quot;)
                        </span>
                        <span className="rounded bg-rose-500/15 px-1.5 py-0.5 text-[10px] font-bold text-rose-700 dark:text-rose-300">
                          {tok.heapBytes} B
                        </span>
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Live C# Code Preview */}
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 space-y-1.5">
          <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1">
              <Code2 className="h-3.5 w-3.5 text-violet-500" />
              {isSpan
                ? "C# Zero-Alloc Span<char> Slice"
                : "C# Classic Split / Substring (Allocating)"}
            </span>
            <span className="font-mono-code">
              {activeToken.fieldLabel[lang]}
            </span>
          </div>
          <pre className="overflow-x-auto font-mono-code text-[11px] leading-relaxed text-[var(--text)]">
            {isSpan
              ? `ReadOnlySpan<char> line = "${RAW_CSV}".AsSpan();\nReadOnlySpan<char> ${activeToken.name} = line.Slice(${activeToken.offset}, ${activeToken.length}); // "${activeToken.value}" — 0 B heap!`
              : `string[] parts = "${RAW_CSV}".Split(','); // Allocates string[] + 3 strings (184 B)\nstring ${activeToken.name} = parts[${activeToken.id}]; // "${activeToken.value}" — copied on Gen 0 heap!`}
          </pre>
        </div>
      </div>

      {/* Explanatory Callout */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${mode}-${selectedId}`}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.16 }}
          className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs leading-relaxed ${
            isSpan
              ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-950 dark:text-emerald-100"
              : "border-rose-500/50 bg-rose-500/10 text-rose-950 dark:text-rose-100"
          }`}
        >
          {isSpan ? (
            <Layers className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
          ) : (
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
          )}
          <p>
            <RichText
              text={
                isSpan
                  ? lang === "bn"
                    ? `**\`${activeToken.name} = line.Slice(${activeToken.offset}, ${activeToken.length})\` → \`"${activeToken.value}"\` (0 B হিপ)!** স্ট্যাকে মাত্র **16-byte** \`{ ptr: &buf[${activeToken.offset}], len: ${activeToken.length} }\` ভিউ তৈরি হয়েছে — কোনো অক্ষর কপি হয়নি, তাই **১ মিলিয়ন CSV লাইন** পার্স করলেও Gen 0 GC-তে চাপ **০ বাইট**!`
                    : `**\`${activeToken.name} = line.Slice(${activeToken.offset}, ${activeToken.length})\` → \`"${activeToken.value}"\` (0 B heap)!** Only a **16-byte** stack view \`{ ptr: &buf[${activeToken.offset}], len: ${activeToken.length} }\` is created — parsing **1M CSV lines** produces **0 bytes** of Gen 0 GC pressure!`
                  : lang === "bn"
                  ? `**\`Split(',')\` / \`Substring(${activeToken.offset}, ${activeToken.length})\` → \`"${activeToken.value}"\` (${activeToken.heapBytes} B কপি)!** প্রতি লাইনে **৪টি হিপ অ্যালোকেশন (${CLASSIC_TOTAL_BYTES} B)** হয় — **১ মিলিয়ন CSV লাইনে** প্রায় **~184 MB** অপ্রয়োজনীয় Gen 0 গার্বেজ তৈরি হয়ে ঘন ঘন GC পজ ডেকে আনে!`
                  : `**\`Split(',')\` / \`Substring(${activeToken.offset}, ${activeToken.length})\` → \`"${activeToken.value}"\` (${activeToken.heapBytes} B copy)!** Every line creates **4 heap allocations (${CLASSIC_TOTAL_BYTES} B)** — across **1M CSV lines**, that's **~184 MB** of avoidable Gen 0 garbage triggering constant GC cycles!`
              }
            />
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
