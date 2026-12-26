"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, AlertTriangle, Cpu, Box, Layers } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { RichText } from "@/components/RichText";

type VarKey = "age" | "price" | "tax" | "ok" | "name";
type ParseMode = "tryparse-ok" | "parse-fail";

interface VarSpec {
  key: VarKey;
  declaration: string;
  varName: string;
  typeName: string;
  clrType: string;
  valueDisplay: string;
  sizeLabel: string;
  byteCount: number;
  location: "stack" | "heap";
  heapAddress?: string;
  heapValue?: string;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  desc: { bn: string; en: string };
  castNote: { bn: string; en: string };
}

const VARS: VarSpec[] = [
  {
    key: "age",
    declaration: "int age = 25;",
    varName: "age",
    typeName: "int",
    clrType: "System.Int32",
    valueDisplay: "25",
    sizeLabel: "4B",
    byteCount: 4,
    location: "stack",
    accentBg: "bg-blue-500/15",
    accentBorder: "border-blue-500",
    accentText: "text-blue-700 dark:text-blue-300",
    desc: {
      bn: "**Value Type** — `25` মানটি সরাসরি Stack-এর ৪ বাইট (৩২ বিট) বাক্সে জমা থাকে। কোনো Heap বরাদ্দ নেই!",
      en: "**Value Type** — `25` is stored directly inside a 4-byte (32-bit) Stack slot. Zero Heap allocation!",
    },
    castNote: {
      bn: "Implicit widening: `int → double` নিরাপদ (`25` → `25.0`), কোনো ডেটা হারায় না।",
      en: "Implicit widening: `int → double` is safe (`25` → `25.0`) with zero data loss.",
    },
  },
  {
    key: "price",
    declaration: "double price = 19.99;",
    varName: "price",
    typeName: "double",
    clrType: "System.Double",
    valueDisplay: "19.99",
    sizeLabel: "8B",
    byteCount: 8,
    location: "stack",
    accentBg: "bg-cyan-500/15",
    accentBorder: "border-cyan-500",
    accentText: "text-cyan-700 dark:text-cyan-300",
    desc: {
      bn: "**Value Type (IEEE 754 binary floating-point)** — Stack-এ ৮ বাইট নেয়। বৈজ্ঞানিক হিসাবের জন্য দ্রুত, কিন্তু টাকার হিসাবে `0.1 + 0.2 != 0.3` হতে পারে!",
      en: "**Value Type (IEEE 754 binary float)** — takes 8 bytes on Stack. Fast for physics/math, but avoid for money (`0.1 + 0.2 != 0.3`).",
    },
    castNote: {
      bn: "Explicit narrowing: `(int)19.99` করলে দশমিক কেটে **`19`** হয় (round হয় না, truncate হয়!)।",
      en: "Explicit narrowing: `(int)19.99` truncates the fraction to **`19`** (does not round!).",
    },
  },
  {
    key: "tax",
    declaration: "decimal tax = 2.50m;",
    varName: "tax",
    typeName: "decimal",
    clrType: "System.Decimal",
    valueDisplay: "2.50",
    sizeLabel: "16B",
    byteCount: 16,
    location: "stack",
    accentBg: "bg-emerald-500/15",
    accentBorder: "border-emerald-500",
    accentText: "text-emerald-700 dark:text-emerald-300",
    desc: {
      bn: "**Value Type (Base-10 exact)** — Stack-এ ১৬ বাইট (১২৮ বিট) জায়গা নেয়। শেষে `m` suffix দিতে হয়; ব্যাংকিং ও বিলিং-এর জন্য সেরা পছন্দ!",
      en: "**Value Type (Base-10 exact)** — occupies 16 bytes (128-bit) on Stack. Requires the `m` suffix; ideal for money and billing!",
    },
    castNote: {
      bn: "`double` আর `decimal` সরাসরি মিশিয়ে যোগ করা যায় না — Compiler error! Explicit cast `(decimal)price` লাগবে।",
      en: "You cannot mix `double` and `decimal` directly — compiler error! Use an explicit cast like `(decimal)price`.",
    },
  },
  {
    key: "ok",
    declaration: "bool ok = true;",
    varName: "ok",
    typeName: "bool",
    clrType: "System.Boolean",
    valueDisplay: "true",
    sizeLabel: "1B",
    byteCount: 1,
    location: "stack",
    accentBg: "bg-violet-500/15",
    accentBorder: "border-violet-500",
    accentText: "text-violet-700 dark:text-violet-300",
    desc: {
      bn: "**Value Type** — Stack-এ মাত্র ১ বাইট নেয় (`true` অথবা `false`)। C#-এ `int` দিয়ে `if (1)` লেখা নিষিদ্ধ — কঠোরভাবে `bool` চাই!",
      en: "**Value Type** — takes 1 byte on Stack (`true` or `false`). Unlike C, C# forbids `if (1)`; conditions must strictly be `bool`.",
    },
    castNote: {
      bn: "C#-এ `bool` থেকে `int` বা উল্টোটায় cast করা যায় না — টাইপ সেফটি রক্ষার জন্য `Convert.ToInt32(ok)` বা ternary লাগবে।",
      en: "C# forbids casting `bool` to `int` directly. Use `Convert.ToInt32(ok)` or a ternary expression `ok ? 1 : 0`.",
    },
  },
  {
    key: "name",
    declaration: 'string name = "Rahim";',
    varName: "name",
    typeName: "string",
    clrType: "System.String",
    valueDisplay: "0x7F10",
    sizeLabel: "ref -> Heap",
    byteCount: 8,
    location: "heap",
    heapAddress: "0x7F10",
    heapValue: '"Rahim" (5 chars, UTF-16)',
    accentBg: "bg-amber-500/15",
    accentBorder: "border-amber-500",
    accentText: "text-amber-700 dark:text-amber-300",
    desc: {
      bn: "**Reference Type (immutable)** — Stack-এ থাকে কেবল ৮ বাইটের একটি ঠিকানা (`0x7F10`), আর আসল `\"Rahim\"` লেখাটি থাকে **Managed Heap**-এ!",
      en: "**Reference Type (immutable)** — Stack stores only an 8-byte reference (`0x7F10`), while the actual `\"Rahim\"` text lives on the **Managed Heap**!",
    },
    castNote: {
      bn: "`string` অপরিবর্তনীয় (immutable): `name += \"!\"` করলে পুরোনো ব্লক বদলায় না, Heap-এ **নতুন** string তৈরি হয়।",
      en: "`string` is immutable: `name += \"!\"` does not edit the old block — it allocates a **new** string on the Heap.",
    },
  },
];

export function CSharpVarsBoxesViz() {
  const { lang } = useApp();
  const [selected, setSelected] = useState<VarKey>("age");
  const [parseMode, setParseMode] = useState<ParseMode>("tryparse-ok");

  const active = VARS.find((v) => v.key === selected) ?? VARS[0];
  const isHeap = active.location === "heap";

  return (
    <div className="space-y-5">
      {/* Variable declaration buttons */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
            {lang === "bn"
              ? "১. একটি ভেরিয়েবল নির্বাচন করে Stack / Heap দেখো"
              : "1. Pick a variable to inspect its Stack / Heap slot"}
          </span>
          <span className="font-mono-code text-[10px] text-[var(--text-muted)]">
            64-bit CLR
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {VARS.map((v) => {
            const isActive = v.key === selected;
            return (
              <button
                type="button"
                key={v.key}
                onClick={() => setSelected(v.key)}
                className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  isActive
                    ? `${v.accentBorder} ${v.accentBg} ${v.accentText} shadow-sm`
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                <span className="font-mono-code">{v.declaration}</span>
                <span
                  className={`rounded px-1.5 py-0.5 font-mono-code text-[10px] font-bold ${
                    isActive
                      ? "bg-[var(--surface)]/80"
                      : "bg-[var(--surface-alt)] text-[var(--text-muted)]"
                  }`}
                >
                  {v.sizeLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Stack vs Managed Heap visualization */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)] p-4">
        <div className="grid grid-cols-1 items-center gap-3 md:grid-cols-[1fr_auto_1fr]">
          {/* Stack Box */}
          <div className="rounded-xl border-2 border-blue-500/40 bg-[var(--surface)] p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-blue-700 dark:text-blue-300">
                <Layers className="h-4 w-4" />
                <span>{lang === "bn" ? "STACK (ফাস্ট ফ্রেম)" : "STACK (Fast Frame)"}</span>
              </div>
              <span className="rounded-full bg-blue-500/15 px-2 py-0.5 font-mono-code text-[10px] font-bold text-blue-700 dark:text-blue-300">
                {active.sizeLabel}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active.key}
                initial={{ opacity: 0, y: 6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.98 }}
                transition={{ duration: 0.18 }}
                className={`rounded-xl border-2 ${active.accentBorder} ${active.accentBg} p-3 space-y-2`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono-code">
                  <span className={`font-bold ${active.accentText}`}>
                    {active.typeName} {active.varName}
                  </span>
                  <span className="text-[var(--text-muted)]">{active.clrType}</span>
                </div>

                <div className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 font-mono-code">
                  <span className="text-xs text-[var(--text-muted)]">
                    {isHeap ? "ref:" : "val:"}
                  </span>
                  <span className={`text-sm font-bold ${active.accentText}`}>
                    {active.valueDisplay}
                  </span>
                </div>

                {/* Byte-size proportion bar (max 16B) */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[10px] text-[var(--text-muted)]">
                    <span>{lang === "bn" ? "Stack-এ দখলকৃত সাইজ" : "Stack footprint"}</span>
                    <span className="font-mono-code font-semibold">
                      {active.byteCount}B / 16B
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--surface)]">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(active.byteCount / 16) * 100}%` }}
                      transition={{ type: "spring", stiffness: 260, damping: 24 }}
                      className={`h-full rounded-full ${
                        isHeap ? "bg-amber-500" : "bg-blue-500"
                      }`}
                    />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Reference Arrow Connector */}
          <div className="flex flex-col items-center justify-center gap-1 py-1 md:px-2">
            <motion.div
              animate={{
                opacity: isHeap ? 1 : 0.25,
                scale: isHeap ? 1 : 0.92,
              }}
              transition={{ duration: 0.2 }}
              className="flex flex-col items-center gap-1"
            >
              <span
                className={`rounded-full px-2 py-0.5 font-mono-code text-[10px] font-bold ${
                  isHeap
                    ? "bg-amber-500/20 text-amber-700 dark:text-amber-300"
                    : "bg-[var(--surface)] text-[var(--text-muted)]"
                }`}
              >
                {isHeap ? "ref -> Heap" : lang === "bn" ? "কোনো পয়েন্টার নেই" : "no pointer"}
              </span>
              <ArrowRight
                className={`h-6 w-6 rotate-90 md:rotate-0 ${
                  isHeap ? "text-amber-500" : "text-[var(--text-muted)]"
                }`}
              />
            </motion.div>
          </div>

          {/* Managed Heap Box */}
          <div
            className={`rounded-xl border-2 p-4 space-y-3 transition-colors ${
              isHeap
                ? "border-amber-500/60 bg-[var(--surface)]"
                : "border-dashed border-[var(--border)] bg-[var(--surface)]/60"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div
                className={`flex items-center gap-1.5 text-xs font-bold ${
                  isHeap ? "text-amber-700 dark:text-amber-300" : "text-[var(--text-muted)]"
                }`}
              >
                <Box className="h-4 w-4" />
                <span>{lang === "bn" ? "MANAGED HEAP (GC)" : "MANAGED HEAP (GC)"}</span>
              </div>
              <span className="font-mono-code text-[10px] text-[var(--text-muted)]">
                {isHeap ? active.heapAddress : "idle"}
              </span>
            </div>

            <AnimatePresence mode="wait">
              {isHeap ? (
                <motion.div
                  key="heap-string"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -6 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-xl border-2 border-amber-500 bg-amber-500/15 p-3 space-y-2"
                >
                  <div className="flex items-center justify-between font-mono-code text-[11px]">
                    <span className="font-bold text-amber-700 dark:text-amber-300">
                      Object @ {active.heapAddress}
                    </span>
                    <span className="rounded bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-bold text-amber-800 dark:text-amber-200">
                      immutable
                    </span>
                  </div>
                  <div className="rounded-lg border border-amber-500/40 bg-[var(--surface)] px-3 py-2 font-mono-code text-sm font-bold text-amber-700 dark:text-amber-300">
                    {active.heapValue}
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)]">
                    <RichText
                      text={
                        lang === "bn"
                          ? "GC (Garbage Collector) যখন আর কোনো রেফারেন্স থাকবে না তখন এই ব্লক পরিষ্কার করবে।"
                          : "GC reclaims this block once no references point to `0x7F10`."
                      }
                    />
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="heap-empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex min-h-[108px] flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border)] px-3 py-4 text-center text-xs text-[var(--text-muted)]"
                >
                  <Cpu className="mb-1.5 h-5 w-5 opacity-50" />
                  <p>
                    <RichText
                      text={
                        lang === "bn"
                          ? `\`${active.typeName}\` সরাসরি Stack-এ থাকে — Heap ব্যবহার হয়নি (0B allocated)।`
                          : `\`${active.typeName}\` lives directly on the Stack — 0 bytes allocated on Heap.`
                      }
                    />
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Explanation + Casting note */}
        <div className="mt-3 grid gap-2 md:grid-cols-2">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--text)]">
            <RichText text={active.desc[lang]} />
          </div>
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--text-muted)]">
            <span className="mr-1.5 font-bold text-[var(--text)]">
              {lang === "bn" ? "কাস্টিং নোট:" : "Casting note:"}
            </span>
            <RichText text={active.castNote[lang]} />
          </div>
        </div>
      </div>

      {/* Safe TryParse vs Failing Parse Demo */}
      <div className="space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
            {lang === "bn"
              ? "২. নিরাপদ কনভার্সন: int.TryParse বনাম int.Parse"
              : "2. Safe Conversion: int.TryParse vs int.Parse"}
          </span>

          <div className="inline-flex flex-wrap rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setParseMode("tryparse-ok")}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 transition cursor-pointer ${
                parseMode === "tryparse-ok"
                  ? "bg-emerald-600 text-white"
                  : "text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span className="font-mono-code">TryParse(&quot;42&quot;)</span>
            </button>
            <button
              type="button"
              onClick={() => setParseMode("parse-fail")}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 transition cursor-pointer ${
                parseMode === "parse-fail"
                  ? "bg-rose-600 text-white"
                  : "text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              <AlertTriangle className="h-3.5 w-3.5" />
              <span className="font-mono-code">Parse(&quot;abc&quot;)</span>
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {parseMode === "tryparse-ok" ? (
            <motion.div
              key="tryparse-ok"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="rounded-xl border-2 border-emerald-500/50 bg-emerald-500/10 p-3.5 space-y-2"
            >
              <pre className="overflow-x-auto rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 font-mono-code text-xs text-[var(--text)]">
{`bool ok = int.TryParse("42", out int n);
// ok == true, n == 42 (no exception thrown!)`}
              </pre>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-0.5 font-mono-code font-bold text-white">
                  <CheckCircle2 className="h-3 w-3" /> ok = true
                </span>
                <span className="rounded-full border border-emerald-500/40 bg-[var(--surface)] px-2.5 py-0.5 font-mono-code font-bold text-emerald-700 dark:text-emerald-300">
                  n = 42 (4B int)
                </span>
                <span className="text-emerald-900 dark:text-emerald-100">
                  <RichText
                    text={
                      lang === "bn"
                        ? "ইউজার ভুল ইনপুট (`\"abc\"`) দিলেও `TryParse` ক্র্যাশ করে না — শুধু `false` ও `n = 0` রিটার্ন করে!"
                        : "Even on bad input (`\"abc\"`), `TryParse` never crashes — it safely returns `false` and `n = 0`!"
                    }
                  />
                </span>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="parse-fail"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="rounded-xl border-2 border-rose-500/60 bg-rose-500/10 p-3.5 space-y-2"
            >
              <pre className="overflow-x-auto rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 font-mono-code text-xs text-[var(--text)]">
{`int n = int.Parse("abc");
// Unhandled exception. System.FormatException`}
              </pre>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="inline-flex items-center gap-1 rounded-full bg-rose-600 px-2.5 py-0.5 font-mono-code font-bold text-white">
                  <AlertTriangle className="h-3 w-3" /> FormatException
                </span>
                <span className="text-rose-900 dark:text-rose-100">
                  <RichText
                    text={
                      lang === "bn"
                        ? "রানটাইমে ক্র্যাশ! `\"abc\"` সংখ্যা নয় বলে `int.Parse` সরাসরি **`FormatException`** ছুড়ে প্রোগ্রাম থামিয়ে দেয়। ইউজার ইনপুটে সবসময় `int.TryParse` ব্যবহার করো!"
                        : "Runtime crash! Because `\"abc\"` is not a valid integer, `int.Parse` throws **`FormatException`**. Always prefer `int.TryParse` for untrusted input!"
                    }
                  />
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
