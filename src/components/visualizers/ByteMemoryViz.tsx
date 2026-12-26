"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { useApp } from "@/context/AppContext";
import { RichText } from "@/components/RichText";

type DataTypeKey = "char" | "int32" | "ptr64";

const DATA_TYPES: Record<
  DataTypeKey,
  { label: string; size: number; value: string; beBytes: string[]; color: string; desc: { bn: string; en: string } }
> = {
  char: {
    label: "char 'A'",
    size: 1,
    value: "65 (0x41)",
    beBytes: ["41"],
    color: "bg-emerald-500/20 border-emerald-500 text-emerald-700 dark:text-emerald-300",
    desc: {
      bn: "একটি char ঠিক ১ বাইট (৮ বিট) জায়গা নেয় — তাই Little ও Big Endian-এ দেখতে একই!",
      en: "A char occupies 1 single byte (8 bits), so byte order makes no difference.",
    },
  },
  int32: {
    label: "int32 0x12345678",
    size: 4,
    value: "0x12345678",
    beBytes: ["12", "34", "56", "78"],
    color: "bg-blue-500/20 border-blue-500 text-blue-700 dark:text-blue-300",
    desc: {
      bn: "৪ বাইটের সংখ্যাটি Little-Endian-এ উল্টো (`78 56 34 12`) বসে, আর Big-Endian-এ সোজা (`12 34 56 78`)!",
      en: "Little-Endian reverses the bytes (`78 56 34 12`), while Big-Endian preserves human order (`12 34 56 78`).",
    },
  },
  ptr64: {
    label: "64-bit pointer",
    size: 8,
    value: "0x00007FFDC010",
    beBytes: ["00", "00", "7F", "FD", "C0", "10", "00", "20"],
    color: "bg-violet-500/20 border-violet-500 text-violet-700 dark:text-violet-300",
    desc: {
      bn: "৬৪-বিট মেশিনে একটি pointer নিজেই ৮ বাইট জায়গা নেয় — এর ভেতরে ডেটা নয়, আরেকটি ঠিকানা থাকে!",
      en: "On a 64-bit CPU, a pointer itself takes 8 bytes — holding an address instead of the data itself.",
    },
  },
};

export function ByteMemoryViz() {
  const { lang } = useApp();
  const [dtype, setDtype] = useState<DataTypeKey>("int32");
  const [endian, setEndian] = useState<"little" | "big">("little");
  const [startIdx, setStartIdx] = useState(2);

  const info = DATA_TYPES[dtype];
  const orderedBytes = endian === "little" ? [...info.beBytes].reverse() : info.beBytes;
  const maxStart = 12 - info.size;
  const clampedStart = Math.min(startIdx, maxStart);

  return (
    <div className="space-y-5">
      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(Object.keys(DATA_TYPES) as DataTypeKey[]).map((k) => (
            <button
              key={k}
              onClick={() => setDtype(k)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                dtype === k
                  ? "border-emerald-500 bg-emerald-500 text-white shadow-sm"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              {DATA_TYPES[k].label} ({DATA_TYPES[k].size}B)
            </button>
          ))}
        </div>

        <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5 text-xs font-semibold">
          {(["little", "big"] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => setEndian(mode)}
              className={`rounded-md px-3 py-1 transition cursor-pointer ${
                endian === mode
                  ? "bg-blue-600 text-white"
                  : "text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              {mode === "little" ? "Little-Endian (x86/ARM)" : "Big-Endian (Network)"}
            </button>
          ))}
        </div>
      </div>

      {/* Byte grid */}
      <div className="overflow-x-auto pb-2">
        <div className="grid min-w-[600px] grid-cols-12 gap-2">
          {Array.from({ length: 12 }).map((_, i) => {
            const addr = `0x${(0x1000 + i).toString(16).toUpperCase()}`;
            const offset = i - clampedStart;
            const active = offset >= 0 && offset < info.size;
            const byteVal = active ? orderedBytes[offset] : "00";
            const isBase = offset === 0;

            return (
              <motion.button
                key={i}
                layout
                onClick={() => setStartIdx(Math.min(i, maxStart))}
                whileHover={{ y: -2 }}
                className={`relative flex flex-col items-center rounded-xl border-2 p-2.5 text-center transition cursor-pointer ${
                  active ? info.color : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] opacity-60"
                }`}
              >
                {isBase && (
                  <span className="absolute -top-2.5 rounded-full bg-emerald-600 px-1.5 py-0.5 text-[9px] font-bold text-white">
                    {lang === "bn" ? "শুরু" : "BASE"}
                  </span>
                )}
                <span className="font-mono-code text-[10px] opacity-75">{addr}</span>
                <span className="mt-1 font-mono-code text-base font-bold">{byteVal}</span>
                <span className="mt-0.5 text-[9px] opacity-70">{active ? `+${offset}` : "free"}</span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Readout */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5 text-sm">
        <div className="space-y-1">
          <p className="font-semibold">
            {lang === "bn" ? "বেস অ্যাড্রেস (&var):" : "Base Address (&var):"}{" "}
            <code className="rounded bg-[var(--surface-alt)] px-1.5 py-0.5 font-mono-code text-emerald-600 dark:text-emerald-400">
              0x{(0x1000 + clampedStart).toString(16).toUpperCase()}
            </code>{" "}
            <span className="text-xs text-[var(--text-muted)]">
              ({info.size} {lang === "bn" ? "বাইট" : info.size === 1 ? "byte" : "bytes"})
            </span>
          </p>
          <p className="text-xs text-[var(--text-muted)]"><RichText text={info.desc[lang]} /></p>
        </div>
        <span className="text-xs text-[var(--text-muted)]">
          {lang === "bn" ? "যেকোনো বাক্সে ক্লিক করে ঠিকানা সরাও" : "Click any slot to relocate the variable"}
        </span>
      </div>
    </div>
  );
}
