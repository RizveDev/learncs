"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDown,
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Cpu,
  RotateCcw,
  ShieldAlert,
  Terminal,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { RichText } from "@/components/RichText";

interface MemoryCell {
  index: number;
  addr: string;
  charDisplay: string;
  hex: string;
  byteVal: number;
  inBuf: boolean;
  isNullTerminator: boolean;
  label: { bn: string; en: string };
}

function buildCells(missingNull: boolean): MemoryCell[] {
  return [
    {
      index: 0,
      addr: "0x1000",
      charDisplay: "'H'",
      hex: "0x48",
      byteVal: 0x48,
      inBuf: true,
      isNullTerminator: false,
      label: { bn: "buf[0]", en: "buf[0]" },
    },
    {
      index: 1,
      addr: "0x1001",
      charDisplay: "'E'",
      hex: "0x45",
      byteVal: 0x45,
      inBuf: true,
      isNullTerminator: false,
      label: { bn: "buf[1]", en: "buf[1]" },
    },
    {
      index: 2,
      addr: "0x1002",
      charDisplay: "'L'",
      hex: "0x4C",
      byteVal: 0x4c,
      inBuf: true,
      isNullTerminator: false,
      label: { bn: "buf[2]", en: "buf[2]" },
    },
    {
      index: 3,
      addr: "0x1003",
      charDisplay: "'L'",
      hex: "0x4C",
      byteVal: 0x4c,
      inBuf: true,
      isNullTerminator: false,
      label: { bn: "buf[3]", en: "buf[3]" },
    },
    {
      index: 4,
      addr: "0x1004",
      charDisplay: "'O'",
      hex: "0x4F",
      byteVal: 0x4f,
      inBuf: true,
      isNullTerminator: false,
      label: { bn: "buf[4]", en: "buf[4]" },
    },
    missingNull
      ? {
          index: 5,
          addr: "0x1005",
          charDisplay: "'!'",
          hex: "0x21",
          byteVal: 0x21,
          inBuf: true,
          isNullTerminator: false,
          label: { bn: "buf[5] (কোনো '\\0' নেই!)", en: "buf[5] (No '\\0'!)" },
        }
      : {
          index: 5,
          addr: "0x1005",
          charDisplay: "'\\0'",
          hex: "0x00",
          byteVal: 0x00,
          inBuf: true,
          isNullTerminator: true,
          label: { bn: "buf[5] (NUL)", en: "buf[5] (NUL)" },
        },
    {
      index: 6,
      addr: "0x1006",
      charDisplay: "DEL",
      hex: "0x7F",
      byteVal: 0x7f,
      inBuf: false,
      isNullTerminator: false,
      label: { bn: "Stack (অজানা)", en: "Stack (other)" },
    },
    {
      index: 7,
      addr: "0x1007",
      charDisplay: "'*'",
      hex: "0x2A",
      byteVal: 0x2a,
      inBuf: false,
      isNullTerminator: false,
      label: { bn: "Stack (গোপন বাইট)", en: "Stack (secret)" },
    },
    {
      index: 8,
      addr: "0x1008",
      charDisplay: "'\\0'",
      hex: "0x00",
      byteVal: 0x00,
      inBuf: false,
      isNullTerminator: true,
      label: { bn: "Stack (আকস্মিক 0)", en: "Stack (stray 0)" },
    },
  ];
}

export function CPointerStringViz() {
  const { lang } = useApp();
  const [pointerIdx, setPointerIdx] = useState<number>(0);
  const [missingNull, setMissingNull] = useState<boolean>(false);

  const cells = buildCells(missingNull);
  const activeCell = cells[pointerIdx];
  const strlenStopIdx = cells.findIndex((c) => c.byteVal === 0x00);
  const strlenResult = strlenStopIdx === -1 ? cells.length : strlenStopIdx;
  const isOverRead = missingNull;
  const isPointerOob = !activeCell.inBuf;

  const handleStepForward = () => {
    setPointerIdx((idx) => Math.min(cells.length - 1, idx + 1));
  };

  const handleStepBack = () => {
    setPointerIdx((idx) => Math.max(0, idx - 1));
  };

  const handleReset = () => {
    setPointerIdx(0);
    setMissingNull(false);
  };

  const handleToggleTrap = () => {
    setMissingNull((prev) => {
      const next = !prev;
      if (next && pointerIdx < 5) {
        setPointerIdx(6);
      } else if (!next && pointerIdx > 5) {
        setPointerIdx(5);
      }
      return next;
    });
  };

  const getCalloutText = (): string => {
    if (missingNull) {
      if (isPointerOob) {
        return lang === "bn"
          ? `**বাফার ওভার-রিড (Undefined Behavior)!** \`buf[5]\`-এ \`'\\0'\` (\`0x00\`) না থাকায় \`p\` (\`${activeCell.addr}\`) এবং \`strlen(buf)\` \`buf[6]\`-এর সীমানা পেরিয়ে পাশের স্ট্যাক মেমোরি (\`0x1006..0x1008\`) পড়ে ফেলছে! এখানে \`strlen(buf)\` **\`${strlenResult}\`** রিটার্ন করছে — বাস্তবে এটি **স্ট্যাক ডেটা লিক (Heartbleed-ধরনের বাগ)** বা **Segfault** ঘটায়!`
          : `**Buffer Over-Read (Undefined Behavior)!** Because \`buf[5]\` lacks \`'\\0'\` (\`0x00\`), both \`p\` (\`${activeCell.addr}\`) and \`strlen(buf)\` march right past \`buf[6]\` into adjacent stack memory (\`0x1006..0x1008\`)! \`strlen(buf)\` returns **\`${strlenResult}\`** instead of \`5\` — leaking stack bytes or causing a **Segfault**!`;
      }
      return lang === "bn"
        ? `**সতর্কতা — \`'\\0'\` অনুপস্থিত!** \`buf[5]\`-এ \`0x00\`-এর বদলে \`'!' (0x21)\` আছে। ফলে \`strlen(buf)\` \`0x1005\`-এ না থেমে পাশের স্ট্যাক বাইট \`0x1006 (0x7F)\` ও \`0x1007 (0x2A)\` পড়ে **\`${strlenResult}\`** পর্যন্ত চলে গেছে! \`p++\` চেপে নিজেই ওভার-রিড দেখো।`
        : `**Warning — Missing \`'\\0'\`!** \`buf[5]\` holds \`'!' (0x21)\` instead of \`0x00\`. As a result, \`strlen(buf)\` never stops at \`0x1005\` and scans adjacent stack bytes \`0x1006 (0x7F)\` and \`0x1007 (0x2A)\`, returning **\`${strlenResult}\`**! Click \`p++\` to step into the over-read.`;
    }

    if (isPointerOob) {
      return lang === "bn"
        ? `**আউট-অফ-বাউন্ডস পয়েন্টার (\`${activeCell.addr}\`)!** যদিও \`strlen(buf)\` নিরাপদে \`0x1005\`-এর \`'\\0'\`-এ থেমে **\`5\`** দিয়েছে, তবুও \`p\` এখন \`buf\` অ্যারের বাইরে (\`p - buf = ${pointerIdx} >= 6\`) নির্দেশ করছে — C-তে এটি ডিরেফারেন্স (\`*p\`) করা **Undefined Behavior (UB)**!`
        : `**Out-of-Bounds Pointer (\`${activeCell.addr}\`)!** Even though \`strlen(buf)\` safely stopped at \`'\\0'\` (\`0x1005\`) returning **\`5\`**, manually advancing \`p\` to \`p - buf = ${pointerIdx} >= 6\` points outside \`buf[6]\` — dereferencing \`*p\` here is **Undefined Behavior (UB)** in C!`;
    }

    if (activeCell.isNullTerminator) {
      return lang === "bn"
        ? `**\`'\\0'\` Null Terminator (\`0x1005\`, \`0x00\`)!** C স্ট্রিং দৈর্ঘ্য আলাদা করে সংরক্ষণ করে না; \`strlen(buf)\` \`0x1000\` থেকে শুরু করে এই \`0x00\` বাইট পাওয়া মাত্র থেমে যায় এবং **\`p - buf = 5\`** রিটার্ন করে।`
        : `**\`'\\0'\` Null Terminator (\`0x1005\`, \`0x00\`)!** C strings do not store a length header; \`strlen(buf)\` walks from \`0x1000\` until it hits this \`0x00\` byte and returns **\`p - buf = 5\`**.`;
    }

    return lang === "bn"
      ? `**পয়েন্টার অ্যারিথমেটিক:** \`p = buf + ${pointerIdx}\` → ঠিকানা **\`${activeCell.addr}\`** (কারণ \`sizeof(char) == 1 byte\`)। ডিরেফারেন্স \`*p\` দিচ্ছে **\`${activeCell.charDisplay}\`** (\`${activeCell.hex}\`), আর \`p - buf = ${pointerIdx}\`।`
      : `**Pointer Arithmetic:** \`p = buf + ${pointerIdx}\` → address **\`${activeCell.addr}\`** (because \`sizeof(char) == 1 byte\`). Dereferencing \`*p\` reads **\`${activeCell.charDisplay}\`** (\`${activeCell.hex}\`), with offset \`p - buf = ${pointerIdx}\`.`;
  };

  return (
    <div className="space-y-4">
      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)] p-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleStepBack}
            disabled={pointerIdx === 0}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono-code text-xs font-bold text-[var(--text)] hover:border-emerald-500/60 disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>{lang === "bn" ? "p-- (পিছনে)" : "p-- (Step Back)"}</span>
          </button>

          <button
            type="button"
            onClick={handleStepForward}
            disabled={pointerIdx === cells.length - 1}
            className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 font-mono-code text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            <span>{lang === "bn" ? "p++ (সামনে)" : "p++ (Step Forward)"}</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={handleToggleTrap}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
              missingNull
                ? "border-rose-500 bg-rose-600 text-white shadow-sm"
                : "border-rose-500/45 bg-rose-500/10 text-rose-700 dark:text-rose-300 hover:bg-rose-500/20"
            }`}
          >
            <ShieldAlert className="h-3.5 w-3.5" />
            <span>
              {lang === "bn"
                ? "Missing '\\0' বাফার ওভার-রিড ট্র্যাপ"
                : "Missing '\\0' Buffer Over-Read Trap"}
            </span>
          </button>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text)] transition-colors cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>{lang === "bn" ? "Reset" : "Reset"}</span>
        </button>
      </div>

      {/* UB / Memory Leak Warning Banner when trap is enabled */}
      <AnimatePresence>
        {isOverRead && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="flex items-start gap-2.5 rounded-xl border-2 border-rose-500/70 bg-rose-500/15 px-4 py-2.5 text-xs font-bold text-rose-900 dark:text-rose-100"
          >
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
            <span>
              <RichText
                text={
                  lang === "bn"
                    ? `**UB / MEMORY LEAK WARNING:** \`buf[5]\`-এ \`'\\0'\` না থাকায় \`strlen(buf)\` **\`0x1006..0x1007\`** স্ট্যাক মেমোরিতে ওভার-রিড করে \`${strlenResult}\` রিটার্ন করছে!`
                    : `**UB / MEMORY LEAK WARNING:** Without \`'\\0'\` at \`buf[5]\`, \`strlen(buf)\` over-reads adjacent stack bytes **\`0x1006..0x1007\`** and reports \`${strlenResult}\`!`
                }
              />
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Live Telemetry Metrics */}
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        <div className="rounded-xl border border-emerald-500/35 bg-[var(--surface)] p-3 text-center">
          <div className="font-mono-code text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-300">
            {lang === "bn" ? "পয়েন্টার p" : "Pointer p"}
          </div>
          <div className="mt-1 font-mono-code text-lg font-extrabold text-emerald-600 dark:text-emerald-400">
            {activeCell.addr}
          </div>
        </div>

        <div
          className={`rounded-xl border bg-[var(--surface)] p-3 text-center ${
            isPointerOob ? "border-rose-500/60" : "border-sky-500/35"
          }`}
        >
          <div className="font-mono-code text-[10px] font-bold uppercase text-sky-700 dark:text-sky-300">
            {lang === "bn" ? "মান *p (Char · Hex)" : "Dereference *p"}
          </div>
          <div
            className={`mt-1 font-mono-code text-lg font-extrabold ${
              isPointerOob
                ? "text-rose-600 dark:text-rose-400"
                : "text-sky-600 dark:text-sky-400"
            }`}
          >
            {activeCell.charDisplay}{" "}
            <span className="text-xs opacity-80">({activeCell.hex})</span>
          </div>
        </div>

        <div className="rounded-xl border border-violet-500/35 bg-[var(--surface)] p-3 text-center">
          <div className="font-mono-code text-[10px] font-bold uppercase text-violet-700 dark:text-violet-300">
            {lang === "bn" ? "অফসেট (p - buf)" : "Offset (p - buf)"}
          </div>
          <div className="mt-1 font-mono-code text-lg font-extrabold text-violet-600 dark:text-violet-400">
            +{pointerIdx}
          </div>
        </div>

        <div
          className={`rounded-xl border p-3 text-center ${
            isOverRead
              ? "border-rose-500 bg-rose-500/10"
              : "border-emerald-500/40 bg-emerald-500/[0.06]"
          }`}
        >
          <div
            className={`font-mono-code text-[10px] font-bold uppercase ${
              isOverRead
                ? "text-rose-700 dark:text-rose-300"
                : "text-emerald-700 dark:text-emerald-300"
            }`}
          >
            strlen(buf)
          </div>
          <div
            className={`mt-1 font-mono-code text-lg font-extrabold ${
              isOverRead
                ? "text-rose-600 dark:text-rose-400"
                : "text-emerald-600 dark:text-emerald-400"
            }`}
          >
            {strlenResult}{" "}
            <span className="text-[11px] font-bold">
              {isOverRead ? "(UB!)" : "(OK)"}
            </span>
          </div>
        </div>
      </div>

      {/* Memory Strip */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
            <Cpu className="h-4 w-4 text-emerald-500" />
            <span>
              {lang === "bn"
                ? "স্ট্যাক মেমোরি লেআউট: char buf[6] (0x1000..0x1005) + পাশের স্ট্যাক (0x1006..0x1008)"
                : "Stack Memory Layout: char buf[6] (0x1000..0x1005) + Adjacent Stack (0x1006..0x1008)"}
            </span>
          </div>
          <div className="flex items-center gap-3 text-[10px] font-semibold text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500/40 border border-emerald-500" />
              buf[0..5]
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-sm bg-rose-500/30 border border-dashed border-rose-500" />
              {lang === "bn" ? "পাশের স্ট্যাক (OOB)" : "Adjacent Stack (OOB)"}
            </span>
          </div>
        </div>

        {/* Cells Grid */}
        <div className="overflow-x-auto pb-1">
          <div className="grid min-w-[640px] grid-cols-9 gap-1.5">
            {cells.map((cell) => {
              const isActive = cell.index === pointerIdx;
              const isScannedByStrlen = cell.index < strlenResult;
              const isOverReadByte = isOverRead && !cell.inBuf && cell.index < strlenResult;

              const cellClass = isOverReadByte
                ? "border-2 border-dashed border-rose-500 bg-rose-500/20 text-rose-950 dark:text-rose-100"
                : !cell.inBuf
                ? isActive
                  ? "border-2 border-dashed border-rose-500 bg-rose-500/15 text-rose-950 dark:text-rose-100"
                  : "border border-dashed border-amber-500/60 bg-amber-500/[0.06] text-[var(--text-muted)]"
                : cell.isNullTerminator
                ? isActive
                  ? "border-2 border-sky-500 bg-sky-500/20 text-sky-950 dark:text-sky-100"
                  : "border border-sky-500/60 bg-sky-500/10 text-sky-900 dark:text-sky-200"
                : isActive
                ? "border-2 border-emerald-500 bg-emerald-500/20 text-emerald-950 dark:text-emerald-100"
                : isOverRead && cell.index === 5
                ? "border-2 border-rose-500 bg-rose-500/15 text-rose-900 dark:text-rose-100"
                : "border border-[var(--border)] bg-[var(--surface)] text-[var(--text)]";

              return (
                <div key={cell.addr} className="flex flex-col items-center">
                  {/* Animated Pointer Arrow Slot */}
                  <div className="mb-1 flex h-8 items-end justify-center">
                    {isActive ? (
                      <motion.div
                        layoutId="c-ptr-arrow"
                        transition={{ type: "spring", stiffness: 420, damping: 30 }}
                        className={`flex flex-col items-center font-mono-code text-[10px] font-extrabold ${
                          isPointerOob || (isOverRead && cell.index === 5)
                            ? "text-rose-600 dark:text-rose-400"
                            : "text-emerald-600 dark:text-emerald-400"
                        }`}
                      >
                        <span className="rounded bg-[var(--surface)] px-1.5 py-0.5 shadow-sm border border-current/40">
                          p
                        </span>
                        <ArrowDown className="h-3.5 w-3.5" />
                      </motion.div>
                    ) : (
                      <span className="text-[9px] font-mono-code text-[var(--text-muted)] opacity-60">
                        {cell.index === 0 ? "buf" : ""}
                      </span>
                    )}
                  </div>

                  {/* Clickable Memory Cell */}
                  <motion.button
                    type="button"
                    onClick={() => setPointerIdx(cell.index)}
                    animate={{ y: isActive ? -2 : 0 }}
                    transition={{ duration: 0.14 }}
                    className={`flex w-full flex-col items-center rounded-xl px-1.5 py-2 font-mono-code transition-colors cursor-pointer ${cellClass}`}
                  >
                    <span className="text-[9px] font-semibold opacity-75">
                      {cell.addr}
                    </span>
                    <span className="mt-1 text-sm font-extrabold">
                      {cell.charDisplay}
                    </span>
                    <span className="mt-0.5 rounded bg-[var(--surface)]/80 px-1 py-0.5 text-[10px] font-bold">
                      {cell.hex}
                    </span>
                    <span className="mt-1 text-[9px] font-semibold opacity-80">
                      {cell.inBuf ? `[${cell.index}]` : "OOB"}
                    </span>
                  </motion.button>

                  {/* strlen scan progress bar under cell */}
                  <div className="mt-1.5 h-1.5 w-full rounded-full overflow-hidden bg-[var(--border)]/50">
                    {isScannedByStrlen && (
                      <div
                        className={`h-full w-full ${
                          isOverReadByte || (isOverRead && cell.index === 5)
                            ? "bg-rose-500"
                            : "bg-emerald-500"
                        }`}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Live C Code Preview */}
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 space-y-1.5">
          <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1">
              <Code2 className="h-3.5 w-3.5 text-emerald-500" />
              C Pointer &amp; String Trace
            </span>
            <span className="inline-flex items-center gap-1 font-mono-code">
              <Terminal className="h-3 w-3" />
              {activeCell.label[lang]}
            </span>
          </div>
          <pre className="overflow-x-auto font-mono-code text-[11px] leading-relaxed text-[var(--text)]">
            {missingNull
              ? `char buf[6] = {'H','E','L','L','O','!'}; // BUG: missing '\\0' terminator!\nchar *p = buf + ${pointerIdx}; // ${activeCell.addr}, *p == ${activeCell.hex} (${activeCell.charDisplay})\nsize_t n = strlen(buf); // UB! Scans into 0x1006..0x1007 => returns ${strlenResult}`
              : `char buf[6] = "HELLO"; // 6 bytes: 'H','E','L','L','O','\\0' (0x1000..0x1005)\nchar *p = buf + ${pointerIdx}; // ${activeCell.addr}, *p == ${activeCell.hex} (${activeCell.charDisplay}), p - buf == ${pointerIdx}\nsize_t n = strlen(buf); // Stops at 0x1005 ('\\0') => returns ${strlenResult}`}
          </pre>
        </div>
      </div>

      {/* Explanatory Callout */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${missingNull}-${pointerIdx}`}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.16 }}
          className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs leading-relaxed ${
            isOverRead || isPointerOob
              ? "border-rose-500/50 bg-rose-500/10 text-rose-950 dark:text-rose-100"
              : "border-emerald-500/45 bg-emerald-500/10 text-emerald-950 dark:text-emerald-100"
          }`}
        >
          {isOverRead || isPointerOob ? (
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
          ) : (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
          )}
          <p>
            <RichText text={getCalloutText()} />
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
