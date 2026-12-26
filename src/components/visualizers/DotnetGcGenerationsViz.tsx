"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Cpu,
  HardDrive,
  Pin,
  Plus,
  Recycle,
  AlertTriangle,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  Layers,
  Anchor,
  Trash2,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { RichText } from "@/components/RichText";

type HeapSegment = "gen0" | "gen1" | "gen2" | "loh" | "poh";
type ObjKind = "dto" | "cache" | "loh-buffer" | "pinned";

interface HeapObject {
  id: number;
  label: string;
  sizeLabel: string;
  sizeKb: number;
  kind: ObjKind;
  segment: HeapSegment;
  rooted: boolean;
  survivedCount: number;
}

interface GcState {
  nextId: number;
  objects: HeapObject[];
  gen0Collections: number;
  gen2Pauses: number;
  lohAllocations: number;
  lastAction: "idle" | "alloc" | "gen0-gc" | "gen2-gc" | "toggle-root";
  lastPauseWarning: { bn: string; en: string } | null;
  callout: { bn: string; en: string };
}

const INITIAL_CALLOUT = {
  bn: "নিচের বাটন দিয়ে অবজেক্ট অ্যালোকেট করো এবং **`Trigger Gen 0 GC`** বনাম **`Trigger Full Gen 2 GC`** চালিয়ে দেখো কীভাবে .NET GC স্বল্পস্থায়ী DTO মুছে দেয়, রুট করা ক্যাশকে `Gen 0 → Gen 1 → Gen 2`-এ প্রোমোট করে, আর `>= 85,000 B` বাফারকে সরাসরি **LOH**-এ পাঠায়!",
  en: "Allocate objects below and compare **`Trigger Gen 0 GC`** vs **`Trigger Full Gen 2 GC`** — watch .NET sweep ephemeral DTOs, promote rooted caches (`Gen 0 → Gen 1 → Gen 2`), and route `>= 85,000 B` buffers straight into the **LOH**!",
};

function createInitialState(): GcState {
  return {
    nextId: 2,
    objects: [
      {
        id: 1,
        label: "KestrelRxBuf",
        sizeLabel: "4 KB",
        sizeKb: 4,
        kind: "pinned",
        segment: "poh",
        rooted: true,
        survivedCount: 0,
      },
    ],
    gen0Collections: 0,
    gen2Pauses: 0,
    lohAllocations: 0,
    lastAction: "idle",
    lastPauseWarning: null,
    callout: INITIAL_CALLOUT,
  };
}

export function DotnetGcGenerationsViz() {
  const { lang } = useApp();
  const [state, setState] = useState<GcState>(createInitialState);

  const handleAllocShortLived = () => {
    setState((prev) => {
      const id = prev.nextId;
      const obj: HeapObject = {
        id,
        label: `OrderDto#${id}`,
        sizeLabel: "128 B",
        sizeKb: 0.128,
        kind: "dto",
        segment: "gen0",
        rooted: false,
        survivedCount: 0,
      };
      return {
        ...prev,
        nextId: id + 1,
        objects: [...prev.objects, obj],
        lastAction: "alloc",
        lastPauseWarning: null,
        callout: {
          bn: `**\`${obj.label} (128 B)\` Gen 0-এ অ্যালোকেট হয়েছে!** এটি স্বল্পস্থায়ী (ephemeral) রিকোয়েস্ট DTO — রিকোয়েস্ট শেষেই এর কোনো GC Root নেই, তাই পরের **Gen 0 GC**-তেই শূন্য প্রমোশন খরচে মুছে যাবে।`,
          en: `**Allocated \`${obj.label} (128 B)\` in Gen 0!** As a short-lived request DTO with no lasting GC root, the very next **Gen 0 GC** will sweep it cheaply without promoting it.`,
        },
      };
    });
  };

  const handleAllocLongLived = () => {
    setState((prev) => {
      const id = prev.nextId;
      const obj: HeapObject = {
        id,
        label: `CacheEntry#${id}`,
        sizeLabel: "2 KB",
        sizeKb: 2,
        kind: "cache",
        segment: "gen0",
        rooted: true,
        survivedCount: 0,
      };
      return {
        ...prev,
        nextId: id + 1,
        objects: [...prev.objects, obj],
        lastAction: "alloc",
        lastPauseWarning: null,
        callout: {
          bn: `**\`${obj.label} (2 KB)\` রুটসহ (Rooted) Gen 0-এ অ্যালোকেট হয়েছে!** স্ট্যাটিক/ক্যাশ ডিকশনারি থেকে রেফারেন্স থাকায় এটি Gen 0 GC-তে বেঁচে গিয়ে ধাপে ধাপে **\`Gen 0 → Gen 1 → Gen 2\`**-এ প্রোমোট হবে। (পরে যেকোনো সময় ক্লিক করে Root সরিয়ে Evict করতে পারো!)`,
          en: `**Allocated rooted \`${obj.label} (2 KB)\` in Gen 0!** Because a static cache holds a GC root to it, it survives GC cycles and promotes **\`Gen 0 → Gen 1 → Gen 2\`**. (Click any card later to drop its root!)`,
        },
      };
    });
  };

  const handleAllocLoh = () => {
    setState((prev) => {
      const id = prev.nextId;
      const obj: HeapObject = {
        id,
        label: `PayloadBuf#${id}`,
        sizeLabel: "128 KB",
        sizeKb: 128,
        kind: "loh-buffer",
        segment: "loh",
        rooted: false,
        survivedCount: 0,
      };
      return {
        ...prev,
        nextId: id + 1,
        objects: [...prev.objects, obj],
        lohAllocations: prev.lohAllocations + 1,
        lastAction: "alloc",
        lastPauseWarning: null,
        callout: {
          bn: `**\`${obj.label} (128 KB >= 85,000 B)\` সরাসরি LOH-এ গেছে!** এটি Gen 0 ও Gen 1 সম্পূর্ণ বাইপাস করেছে। মনে রাখবে: **Gen 0 GC কখনোই LOH ক্লিন করে না** — এটি সরাতে ব্যয়বহুল **Full Gen 2 GC** লাগে (তাই প্রোডাকশনে \`ArrayPool<byte>.Shared\` ব্যবহার করো)!`,
          en: `**\`${obj.label} (128 KB >= 85,000 B)\` landed straight in the LOH!** It bypassed Gen 0 and Gen 1 completely. Remember: **Gen 0 GC never sweeps LOH** — only a costly **Full Gen 2 GC** reclaims dead LOH buffers (use \`ArrayPool<byte>.Shared\` in hot paths!).`,
        },
      };
    });
  };

  const handleToggleRoot = (objId: number) => {
    setState((prev) => {
      const target = prev.objects.find((o) => o.id === objId);
      if (!target || target.kind === "pinned") return prev;
      const nextRooted = !target.rooted;
      return {
        ...prev,
        objects: prev.objects.map((o) =>
          o.id === objId ? { ...o, rooted: nextRooted } : o
        ),
        lastAction: "toggle-root",
        lastPauseWarning: null,
        callout: nextRooted
          ? {
              bn: `**\`${target.label}\`-এ GC Root যুক্ত করা হয়েছে (` + "`Rooted`" + `)!** পরবর্তী GC সাইকেলে এটি জীবিত হিসেবে টিকে থাকবে।`,
              en: `**Re-attached GC Root to \`${target.label}\` (` + "`Rooted`" + `)!** It will now survive the next GC cycle.`,
            }
          : {
              bn: `**\`${target.label}\`-এর GC Root সরানো হয়েছে (` + "`Unreachable`" + `)!** ${
                target.segment === "gen2" || target.segment === "loh"
                  ? "এটি `Gen 2` / `LOH`-এ থাকায় Gen 0 GC একে স্পর্শ করবে না — সরাতে **`Trigger Full Gen 2 GC`** চালাও!"
                  : "পরবর্তী **`Trigger Gen 0 GC`** চালালেই এটি সুইপ হয়ে মেমোরি মুক্ত করবে।"
              }`,
              en: `**Dropped GC Root on \`${target.label}\` (` + "`Unreachable`" + `)!** ${
                target.segment === "gen2" || target.segment === "loh"
                  ? "Because it resides in `Gen 2` / `LOH`, Gen 0 GC skips it — run **`Trigger Full Gen 2 GC`** to reclaim it!"
                  : "The next **`Trigger Gen 0 GC`** will sweep and reclaim it immediately."
              }`,
            },
      };
    });
  };

  const handleTriggerGen0Gc = () => {
    setState((prev) => {
      let sweptCount = 0;
      let promotedToGen1 = 0;
      let promotedToGen2 = 0;
      const nextObjects: HeapObject[] = [];

      for (const obj of prev.objects) {
        if (obj.segment === "gen0") {
          if (!obj.rooted) {
            sweptCount += 1;
          } else {
            promotedToGen1 += 1;
            nextObjects.push({
              ...obj,
              segment: "gen1",
              survivedCount: obj.survivedCount + 1,
            });
          }
        } else if (obj.segment === "gen1") {
          if (!obj.rooted) {
            sweptCount += 1;
          } else {
            promotedToGen2 += 1;
            nextObjects.push({
              ...obj,
              segment: "gen2",
              survivedCount: obj.survivedCount + 1,
            });
          }
        } else {
          // Gen 2, LOH, POH untouched by ephemeral Gen 0 GC
          nextObjects.push(obj);
        }
      }

      const deadLohOrGen2 = nextObjects.filter(
        (o) => (o.segment === "gen2" || o.segment === "loh") && !o.rooted
      ).length;

      return {
        ...prev,
        objects: nextObjects,
        gen0Collections: prev.gen0Collections + 1,
        lastAction: "gen0-gc",
        lastPauseWarning: null,
        callout: {
          bn: `**Gen 0 GC সম্পন্ন (~0.5ms দ্রুত পজ + SOH Compacted)!** মুছেছে: **${sweptCount}**, \`Gen 0 → Gen 1\` প্রোমোট: **${promotedToGen1}**, \`Gen 1 → Gen 2\` প্রোমোট: **${promotedToGen2}**।${
            deadLohOrGen2 > 0
              ? ` লক্ষ করো: **${deadLohOrGen2}টি অপ্রয়োজনীয় Gen 2/LOH অবজেক্ট এখনো জমে আছে** — এগুলো সরাতে **Full Gen 2 GC** লাগবে!`
              : " POH-এর পিন করা বাফার নড়চড়া না করেই SOH নিরাপদে কমপ্যাক্ট হয়েছে!"
          }`,
          en: `**Gen 0 GC completed (~0.5ms pause + SOH Compacted)!** Swept: **${sweptCount}**, promoted \`Gen 0 → Gen 1\`: **${promotedToGen1}**, promoted \`Gen 1 → Gen 2\`: **${promotedToGen2}**.${
            deadLohOrGen2 > 0
              ? ` Notice: **${deadLohOrGen2} unreachable Gen 2 / LOH object(s) stayed behind** — only a **Full Gen 2 GC** reclaims them!`
              : " SOH compacted cleanly while pinned POH buffers remained immovable!"
          }`,
        },
      };
    });
  };

  const handleTriggerFullGen2Gc = () => {
    setState((prev) => {
      let sweptSoh = 0;
      let sweptLoh = 0;
      let promoted = 0;
      const nextObjects: HeapObject[] = [];

      for (const obj of prev.objects) {
        if (obj.segment === "poh") {
          nextObjects.push(obj);
          continue;
        }
        if (!obj.rooted) {
          if (obj.segment === "loh") sweptLoh += 1;
          else sweptSoh += 1;
        } else {
          if (obj.segment === "gen0" || obj.segment === "gen1") {
            promoted += 1;
            nextObjects.push({
              ...obj,
              segment: "gen2",
              survivedCount: obj.survivedCount + 1,
            });
          } else {
            nextObjects.push(obj);
          }
        }
      }

      const estimatedPauseMs = Math.max(
        35,
        Math.min(240, 30 + prev.objects.length * 14 + sweptLoh * 28)
      );

      return {
        ...prev,
        objects: nextObjects,
        gen2Pauses: prev.gen2Pauses + 1,
        lastAction: "gen2-gc",
        lastPauseWarning: {
          bn: `STOP-THE-WORLD FULL GEN 2 GC PAUSE (~${estimatedPauseMs} ms)! সব ম্যানেজড থ্রেড সাময়িকভাবে স্থগিত করে Gen 0 + Gen 1 + Gen 2 + LOH স্ক্যান ও সুইপ করা হয়েছে।`,
          en: `STOP-THE-WORLD FULL GEN 2 GC PAUSE (~${estimatedPauseMs} ms)! Managed threads suspended to mark & sweep Gen 0 + Gen 1 + Gen 2 + LOH.`,
        },
        callout: {
          bn: `**Full Gen 2 GC সম্পন্ন!** SOH থেকে **${sweptSoh}টি** ও LOH থেকে **${sweptLoh}টি** Unreachable অবজেক্ট মুক্ত হয়েছে (${promoted}টি রুট করা অবজেক্ট Gen 2-এ প্রোমোট হয়েছে)। প্রোডাকশনে ঘন ঘন LOH অ্যালোকেশন এড়ালে এই দীর্ঘ STW পজ কমানো যায়!`,
          en: `**Full Gen 2 GC completed!** Reclaimed **${sweptSoh}** unreachable SOH object(s) and **${sweptLoh}** dead LOH buffer(s) (${promoted} surviving rooted item(s) promoted to Gen 2). Avoiding frequent LOH allocations keeps these long STW pauses rare!`,
        },
      };
    });
  };

  const handleReset = () => {
    setState(createInitialState());
  };

  const gen0 = state.objects.filter((o) => o.segment === "gen0");
  const gen1 = state.objects.filter((o) => o.segment === "gen1");
  const gen2 = state.objects.filter((o) => o.segment === "gen2");
  const loh = state.objects.filter((o) => o.segment === "loh");
  const poh = state.objects.filter((o) => o.segment === "poh");

  const renderChip = (obj: HeapObject) => {
    const isPinned = obj.kind === "pinned";
    const chipStyle = isPinned
      ? "border-cyan-500/60 bg-cyan-500/15 text-cyan-900 dark:text-cyan-200 cursor-default"
      : obj.rooted
      ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-950 dark:text-emerald-100 hover:border-amber-500 cursor-pointer"
      : "border-dashed border-rose-500/70 bg-rose-500/10 text-rose-900 dark:text-rose-200 hover:border-emerald-500 cursor-pointer";

    return (
      <motion.button
        key={obj.id}
        type="button"
        layout
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.75 }}
        transition={{ duration: 0.18 }}
        onClick={() => handleToggleRoot(obj.id)}
        title={
          isPinned
            ? lang === "bn"
              ? "POH পিনড বাফার (কমপ্যাক্ট হয় না)"
              : "POH pinned buffer (never moved)"
            : lang === "bn"
            ? "GC Root টগল করতে ক্লিক করো (Rooted ↔ Unreachable)"
            : "Click to toggle GC Root (Rooted ↔ Unreachable)"
        }
        className={`flex items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-left font-mono-code text-[11px] font-semibold transition-colors ${chipStyle}`}
      >
        <span className="inline-flex items-center gap-1.5 truncate">
          {isPinned ? (
            <Pin className="h-3 w-3 shrink-0 text-cyan-600 dark:text-cyan-400" />
          ) : obj.rooted ? (
            <Anchor className="h-3 w-3 shrink-0 text-emerald-600 dark:text-emerald-400" />
          ) : (
            <Trash2 className="h-3 w-3 shrink-0 text-rose-600 dark:text-rose-400" />
          )}
          <span className="truncate">{obj.label}</span>
        </span>
        <span className="shrink-0 rounded bg-[var(--surface)]/80 px-1.5 py-0.5 text-[10px] font-bold">
          {obj.sizeLabel}
        </span>
      </motion.button>
    );
  };

  return (
    <div className="space-y-4">
      {/* Control Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)] p-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleAllocShortLived}
            className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-sky-700 transition-colors cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>
              {lang === "bn"
                ? "Allocate Short-Lived (Gen 0)"
                : "Allocate Short-Lived (Gen 0)"}
            </span>
          </button>

          <button
            type="button"
            onClick={handleAllocLongLived}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 transition-colors cursor-pointer"
          >
            <Anchor className="h-3.5 w-3.5" />
            <span>
              {lang === "bn"
                ? "Allocate Long-Lived Cache"
                : "Allocate Long-Lived Cache"}
            </span>
          </button>

          <button
            type="button"
            onClick={handleAllocLoh}
            className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-amber-700 transition-colors cursor-pointer"
          >
            <HardDrive className="h-3.5 w-3.5" />
            <span>
              {lang === "bn"
                ? "Allocate 128 KB Buffer (LOH!)"
                : "Allocate 128 KB Buffer (LOH!)"}
            </span>
          </button>

          <button
            type="button"
            onClick={handleTriggerGen0Gc}
            className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-violet-700 transition-colors cursor-pointer"
          >
            <Recycle className="h-3.5 w-3.5" />
            <span>{lang === "bn" ? "Trigger Gen 0 GC" : "Trigger Gen 0 GC"}</span>
          </button>

          <button
            type="button"
            onClick={handleTriggerFullGen2Gc}
            className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-700 transition-colors cursor-pointer"
          >
            <AlertTriangle className="h-3.5 w-3.5" />
            <span>
              {lang === "bn" ? "Trigger Full Gen 2 GC" : "Trigger Full Gen 2 GC"}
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

      {/* Full Gen 2 STW Pause Warning Banner */}
      <AnimatePresence>
        {state.lastPauseWarning && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="flex items-start gap-2.5 rounded-xl border-2 border-rose-500/70 bg-rose-500/15 px-4 py-2.5 text-xs font-bold text-rose-900 dark:text-rose-100"
          >
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
            <span>{state.lastPauseWarning[lang]}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Live Counters */}
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        <div className="rounded-xl border border-violet-500/35 bg-[var(--surface)] p-3 text-center">
          <div className="font-mono-code text-[10px] font-bold uppercase text-violet-700 dark:text-violet-300">
            {lang === "bn" ? "Gen 0 Collections" : "Gen 0 Collections"}
          </div>
          <div className="mt-1 font-mono-code text-xl font-extrabold text-violet-600 dark:text-violet-400">
            {state.gen0Collections}
          </div>
        </div>

        <div className="rounded-xl border border-rose-500/35 bg-[var(--surface)] p-3 text-center">
          <div className="font-mono-code text-[10px] font-bold uppercase text-rose-700 dark:text-rose-300">
            {lang === "bn" ? "Gen 2 (Full) Pauses" : "Gen 2 (Full) Pauses"}
          </div>
          <div className="mt-1 font-mono-code text-xl font-extrabold text-rose-600 dark:text-rose-400">
            {state.gen2Pauses}
          </div>
        </div>

        <div className="rounded-xl border border-amber-500/35 bg-[var(--surface)] p-3 text-center">
          <div className="font-mono-code text-[10px] font-bold uppercase text-amber-700 dark:text-amber-300">
            {lang === "bn" ? "LOH Allocations" : "LOH Allocations"}
          </div>
          <div className="mt-1 font-mono-code text-xl font-extrabold text-amber-600 dark:text-amber-400">
            {state.lohAllocations}
          </div>
        </div>

        <div className="rounded-xl border border-emerald-500/35 bg-[var(--surface)] p-3 text-center">
          <div className="font-mono-code text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-300">
            {lang === "bn" ? "Surviving Heap Objects" : "Surviving Heap Objects"}
          </div>
          <div className="mt-1 font-mono-code text-xl font-extrabold text-emerald-600 dark:text-emerald-400">
            {state.objects.length}
          </div>
        </div>
      </div>

      {/* Managed Heap Segments Layout: SOH (Gen 0/1/2) + LOH + POH */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)] p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
            <Cpu className="h-4 w-4 text-violet-500" />
            <span>
              {lang === "bn"
                ? ".NET ম্যানেজড হিপ: SOH (Gen 0/1/2) + LOH + POH"
                : ".NET Managed Heap: SOH (Gen 0/1/2) + LOH + POH"}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[10px] font-semibold text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1">
              <Anchor className="h-3 w-3 text-emerald-500" />
              {lang === "bn" ? "Rooted (বেঁচে থাকে)" : "Rooted (Survives)"}
            </span>
            <span className="inline-flex items-center gap-1">
              <Trash2 className="h-3 w-3 text-rose-500" />
              {lang === "bn" ? "Unreachable (সুইপযোগ্য)" : "Unreachable (Dead)"}
            </span>
            <span className="inline-flex items-center gap-1">
              <Pin className="h-3 w-3 text-cyan-500" />
              {lang === "bn" ? "Pinned (POH)" : "Pinned (POH)"}
            </span>
          </div>
        </div>

        {/* SOH Container: Gen 0, Gen 1, Gen 2 */}
        <div className="rounded-xl border border-violet-500/35 bg-[var(--surface)] p-3.5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-violet-700 dark:text-violet-300">
              <Layers className="h-3.5 w-3.5" />
              {lang === "bn"
                ? "SOH — Small Object Heap (< 85,000 B · Compacting)"
                : "SOH — Small Object Heap (< 85,000 B · Compacting)"}
            </span>
            <span className="font-mono-code text-[10px] text-[var(--text-muted)]">
              {lang === "bn"
                ? "যেকোনো কার্ডে ক্লিক করে GC Root টগল করো"
                : "Click any object card to toggle GC Root"}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {/* Gen 0 */}
            <div className="rounded-xl border border-sky-500/40 bg-sky-500/[0.05] p-3 space-y-2 min-h-[128px]">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-sky-600 px-2 py-0.5 font-mono-code text-[10px] font-bold text-white">
                  Gen 0 · Ephemeral
                </span>
                <span className="font-mono-code text-[10px] font-bold text-sky-700 dark:text-sky-300">
                  {gen0.length} obj
                </span>
              </div>
              <div className="flex flex-col gap-1.5">
                <AnimatePresence mode="popLayout">
                  {gen0.length === 0 ? (
                    <div className="rounded-lg border border-dashed border-[var(--border)] py-5 text-center text-[11px] text-[var(--text-muted)]">
                      {lang === "bn" ? "খালি (নতুন অবজেক্ট এখানে আসে)" : "Empty (new objects land here)"}
                    </div>
                  ) : (
                    gen0.map(renderChip)
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Gen 1 */}
            <div className="rounded-xl border border-indigo-500/40 bg-indigo-500/[0.05] p-3 space-y-2 min-h-[128px]">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-indigo-600 px-2 py-0.5 font-mono-code text-[10px] font-bold text-white">
                  Gen 1 · Buffer
                </span>
                <span className="font-mono-code text-[10px] font-bold text-indigo-700 dark:text-indigo-300">
                  {gen1.length} obj
                </span>
              </div>
              <div className="flex flex-col gap-1.5">
                <AnimatePresence mode="popLayout">
                  {gen1.length === 0 ? (
                    <div className="rounded-lg border border-dashed border-[var(--border)] py-5 text-center text-[11px] text-[var(--text-muted)]">
                      {lang === "bn" ? "Gen 0 থেকে বেঁচে এলে এখানে" : "Gen 0 survivors promote here"}
                    </div>
                  ) : (
                    gen1.map(renderChip)
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Gen 2 */}
            <div className="rounded-xl border border-purple-500/40 bg-purple-500/[0.05] p-3 space-y-2 min-h-[128px]">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-purple-600 px-2 py-0.5 font-mono-code text-[10px] font-bold text-white">
                  Gen 2 · Long-Lived
                </span>
                <span className="font-mono-code text-[10px] font-bold text-purple-700 dark:text-purple-300">
                  {gen2.length} obj
                </span>
              </div>
              <div className="flex flex-col gap-1.5">
                <AnimatePresence mode="popLayout">
                  {gen2.length === 0 ? (
                    <div className="rounded-lg border border-dashed border-[var(--border)] py-5 text-center text-[11px] text-[var(--text-muted)]">
                      {lang === "bn" ? "দীর্ঘস্থায়ী ক্যাশ ও সিঙ্গেলটন" : "Long-lived caches & singletons"}
                    </div>
                  ) : (
                    gen2.map(renderChip)
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* LOH + POH Side-by-Side */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {/* LOH */}
          <div className="rounded-xl border border-amber-500/45 bg-amber-500/[0.06] p-3.5 space-y-2.5 min-h-[124px]">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-600 px-2.5 py-0.5 font-mono-code text-[10px] font-bold text-white">
                <HardDrive className="h-3 w-3" />
                LOH (&gt;= 85,000 B)
              </span>
              <span className="font-mono-code text-[10px] font-bold text-amber-800 dark:text-amber-300">
                {lang === "bn"
                  ? `শুধু Gen 2 GC-তে ক্লিন · ${loh.length} obj`
                  : `Swept on Gen 2 GC only · ${loh.length} obj`}
              </span>
            </div>
            <div className="flex flex-col gap-1.5">
              <AnimatePresence mode="popLayout">
                {loh.length === 0 ? (
                  <div className="rounded-lg border border-dashed border-amber-500/40 py-4 text-center text-[11px] text-[var(--text-muted)]">
                    {lang === "bn"
                      ? "128 KB বাফার অ্যালোকেট করলে Gen 0 এড়িয়ে সরাসরি LOH-এ বসবে!"
                      : "Allocate a 128 KB buffer — it skips Gen 0 and lands straight in LOH!"}
                  </div>
                ) : (
                  loh.map(renderChip)
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* POH */}
          <div className="rounded-xl border border-cyan-500/45 bg-cyan-500/[0.06] p-3.5 space-y-2.5 min-h-[124px]">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-600 px-2.5 py-0.5 font-mono-code text-[10px] font-bold text-white">
                <Pin className="h-3 w-3" />
                POH (Pinned Object Heap)
              </span>
              <span className="font-mono-code text-[10px] font-bold text-cyan-800 dark:text-cyan-300">
                {lang === "bn" ? "কমপ্যাক্ট হয় না (Zero SOH Pinning)" : "Non-moving (Zero SOH fragmentation)"}
              </span>
            </div>
            <div className="flex flex-col gap-1.5">
              {poh.map(renderChip)}
            </div>
            <p className="text-[11px] leading-relaxed text-[var(--text-muted)]">
              <RichText
                text={
                  lang === "bn"
                    ? "`.NET 5+`-এ `GC.AllocateArray<byte>(..., pinned: true)` নেটিভ I/O বাফারকে আলাদা **POH**-এ রাখে, ফলে SOH কমপ্যাকশন ব্লক হয় না।"
                    : "In `.NET 5+`, `GC.AllocateArray<byte>(..., pinned: true)` isolates native I/O buffers in **POH** so SOH compaction never fragments."
                }
              />
            </p>
          </div>
        </div>
      </div>

      {/* Explanatory Callout */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${state.nextId}-${state.gen0Collections}-${state.gen2Pauses}-${state.lastAction}`}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.16 }}
          className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs leading-relaxed ${
            state.lastAction === "gen2-gc"
              ? "border-rose-500/50 bg-rose-500/10 text-rose-950 dark:text-rose-100"
              : state.lastAction === "gen0-gc"
              ? "border-violet-500/50 bg-violet-500/10 text-violet-950 dark:text-violet-100"
              : "border-emerald-500/45 bg-emerald-500/10 text-emerald-950 dark:text-emerald-100"
          }`}
        >
          {state.lastAction === "gen2-gc" ? (
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
          ) : state.lastAction === "gen0-gc" ? (
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400" />
          ) : (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
          )}
          <p>
            <RichText text={state.callout[lang]} />
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
