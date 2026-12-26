"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Lock,
  Unlock,
  PlusCircle,
  MinusCircle,
  Zap,
  RotateCcw,
  ShieldCheck,
  Bug,
  Layers,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { RichText } from "@/components/RichText";

type SyncMode = "cv" | "sem";
type GuardMode = "while" | "if";

interface LogEntry {
  id: number;
  kind: "info" | "ok" | "sleep" | "wake" | "bug";
  text: { bn: string; en: string };
}

const MAX_BUFFER = 4;

export function CvSemaphoreLabViz() {
  const { lang } = useApp();
  const [mode, setMode] = useState<SyncMode>("cv");
  const [guard, setGuard] = useState<GuardMode>("while");
  const [buffer, setBuffer] = useState<(string | null)[]>([null, null, null, null]);
  const [nextItemId, setNextItemId] = useState<number>(1);
  const [producerWaiters, setProducerWaiters] = useState<string[]>([]);
  const [consumerWaiters, setConsumerWaiters] = useState<string[]>([]);
  const [readyNote, setReadyNote] = useState<string | null>(null);
  const [mutexOwner, setMutexOwner] = useState<string | null>(null);
  const [nextProdNum, setNextProdNum] = useState<number>(1);
  const [nextConsNum, setNextConsNum] = useState<number>(1);
  const [corruptedSlot, setCorruptedSlot] = useState<number | null>(null);
  const [bugCount, setBugCount] = useState<number>(0);
  const [nextLogId, setNextLogId] = useState<number>(2);
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: 1,
      kind: "info",
      text: {
        bn: "বাফার খালি (`0/4`)! **`Consume Item`** ক্লিক করে `C1`-কে ঘুমে পাঠাও, তারপর **`if` (Buggy)** মোডে **`Trigger Spurious Wakeup`** চাপলেই Underflow বাগ দেখবে!",
        en: "Buffer is empty (`0/4`)! Click **`Consume Item`** to park `C1`, then switch to **`if` (Buggy)** and click **`Trigger Spurious Wakeup`** to see underflow!",
      },
    },
  ]);

  const filledCount = buffer.filter((s) => s !== null).length;
  const emptyCount = MAX_BUFFER - filledCount;

  const pushLog = (kind: LogEntry["kind"], bn: string, en: string) => {
    setNextLogId((id) => id + 1);
    setLogs((prev) => [{ id: nextLogId, kind, text: { bn, en } }, ...prev].slice(0, 6));
  };

  const resetLab = (nextMode?: SyncMode) => {
    const activeMode = nextMode ?? mode;
    if (nextMode) setMode(nextMode);
    setBuffer([null, null, null, null]);
    setNextItemId(1);
    setProducerWaiters([]);
    setConsumerWaiters([]);
    setReadyNote(null);
    setMutexOwner(null);
    setNextProdNum(1);
    setNextConsNum(1);
    setCorruptedSlot(null);
    setBugCount(0);
    setNextLogId(2);
    setLogs([
      {
        id: 1,
        kind: "info",
        text:
          activeMode === "cv"
            ? {
                bn: "CV মোড চালু (`mutex` + `empty_cv` + `fill_cv`)। বাফার খালি (`0/4`)—Produce/Consume করে দেখো!",
                en: "CV mode active (`mutex` + `empty_cv` + `fill_cv`). Buffer empty (`0/4`)—try Produce/Consume!",
              }
            : {
                bn: "Semaphore মোড চালু (`empty=4`, `full=0`, `mutex=1`)। লক্ষ্য করো: `sem_wait(&empty/&full)` সবসময় `sem_wait(&mutex)`-এর আগে!",
                en: "Semaphore mode active (`empty=4`, `full=0`, `mutex=1`). Notice `sem_wait(&empty/&full)` always runs before `sem_wait(&mutex)`!",
              },
      },
    ]);
  };

  const handleProduce = () => {
    setCorruptedSlot(null);
    const pName = `P${nextProdNum}`;

    if (filledCount >= MAX_BUFFER) {
      if (producerWaiters.length >= 3) {
        pushLog(
          "sleep",
          `বাফার পূর্ণ (\`4/4\`)! ইতিমধ্যেই ৩টি Producer ঘুমন্ত—আগে \`Consume Item\` ক্লিক করো।`,
          `Buffer full (\`4/4\`)! 3 Producers are already blocked—click \`Consume Item\` first.`
        );
        return;
      }
      setProducerWaiters((prev) => [...prev, pName]);
      setNextProdNum((n) => n + 1);
      setMutexOwner(null);
      if (mode === "cv") {
        pushLog(
          "sleep",
          `\`${pName}\` \`mutex\` লক ধরে দেখল \`count == 4\`! তাই \`cond_wait(&empty_cv, &mutex)\` কল করে **\`mutex\` ছেড়ে ঘুমিয়ে পড়ল**।`,
          `\`${pName}\` acquired \`mutex\`, saw \`count == 4\`, so \`cond_wait(&empty_cv, &mutex)\` **released \`mutex\` and slept**.`
        );
      } else {
        pushLog(
          "sleep",
          `\`${pName}\` \`sem_wait(&empty)\` কল করল—কিন্তু \`empty == 0\`! তাই সে \`mutex\` নেওয়ার আগেই **ব্লক** হয়ে গেল (ডেডলক এড়াতে)।`,
          `\`${pName}\` called \`sem_wait(&empty)\`—but \`empty == 0\`, so it **blocked before taking \`mutex\`** (preventing deadlock).`
        );
      }
      return;
    }

    const freeIdx = buffer.findIndex((s) => s === null);
    const item = `#${nextItemId}`;
    const nextBuf = [...buffer];
    nextBuf[freeIdx] = item;
    setBuffer(nextBuf);
    setNextItemId((id) => id + 1);
    setNextProdNum((n) => n + 1);
    setMutexOwner(null);

    if (consumerWaiters.length > 0) {
      const woken = consumerWaiters[0];
      setConsumerWaiters((prev) => prev.slice(1));
      setReadyNote(woken);
      if (mode === "cv") {
        pushLog(
          "wake",
          `\`${pName}\` স্লট \`[${freeIdx}]\`-তে **\`${item}\`** রাখল ও \`cond_signal(&fill_cv)\` দিল → ঘুমন্ত **\`${woken}\`** জেগে READY হলো (Mesa: \`${woken}\` আবার লক নিয়ে চেক করবে)।`,
          `\`${pName}\` put **\`${item}\`** in slot \`[${freeIdx}]\` and called \`cond_signal(&fill_cv)\` → **\`${woken}\`** moved to READY (Mesa semantics).`
        );
      } else {
        pushLog(
          "wake",
          `\`${pName}\` স্লট \`[${freeIdx}]\`-তে **\`${item}\`** রেখে \`sem_post(&full)\` কল করল → **\`${woken}\`** আনব্লক হয়ে READY হলো!`,
          `\`${pName}\` put **\`${item}\`** in slot \`[${freeIdx}]\` and called \`sem_post(&full)\` → **\`${woken}\`** unblocked to READY!`
        );
      }
    } else {
      setReadyNote(null);
      pushLog(
        "ok",
        `\`${pName}\` স্লট \`[${freeIdx}]\`-তে **\`${item}\`** রাখল (\`count: ${filledCount} → ${filledCount + 1}\`)।`,
        `\`${pName}\` produced **\`${item}\`** into slot \`[${freeIdx}]\` (\`count: ${filledCount} → ${filledCount + 1}\`).`
      );
    }
  };

  const handleConsume = () => {
    setCorruptedSlot(null);
    const cName = readyNote ?? `C${nextConsNum}`;

    if (filledCount <= 0) {
      if (consumerWaiters.length >= 3) {
        pushLog(
          "sleep",
          `বাফার খালি (\`0/4\`)! ইতিমধ্যেই ৩টি Consumer ঘুমন্ত—আগে \`Produce Item\` ক্লিক করো।`,
          `Buffer empty (\`0/4\`)! 3 Consumers are already blocked—click \`Produce Item\` first.`
        );
        return;
      }
      setConsumerWaiters((prev) => [...prev, cName]);
      if (readyNote) setReadyNote(null);
      else setNextConsNum((n) => n + 1);
      setMutexOwner(null);
      if (mode === "cv") {
        pushLog(
          "sleep",
          `\`${cName}\` \`mutex\` লক ধরে দেখল \`count == 0\`! তাই \`cond_wait(&fill_cv, &mutex)\` কল করে **\`mutex\` ছেড়ে ঘুমিয়ে পড়ল**।`,
          `\`${cName}\` acquired \`mutex\`, saw \`count == 0\`, so \`cond_wait(&fill_cv, &mutex)\` **released \`mutex\` and slept**.`
        );
      } else {
        pushLog(
          "sleep",
          `\`${cName}\` \`sem_wait(&full)\` কল করল—কিন্তু \`full == 0\`! তাই সে \`mutex\` নেওয়ার আগেই **ব্লক** হলো।`,
          `\`${cName}\` called \`sem_wait(&full)\`—but \`full == 0\`, so it **blocked before taking \`mutex\`**.`
        );
      }
      return;
    }

    const usedIdx = buffer.findIndex((s) => s !== null);
    const taken = buffer[usedIdx];
    const nextBuf = [...buffer];
    nextBuf[usedIdx] = null;
    setBuffer(nextBuf);
    if (readyNote) setReadyNote(null);
    else setNextConsNum((n) => n + 1);
    setMutexOwner(null);

    if (producerWaiters.length > 0) {
      const woken = producerWaiters[0];
      setProducerWaiters((prev) => prev.slice(1));
      pushLog(
        "wake",
        `\`${cName}\` স্লট \`[${usedIdx}]\` থেকে **\`${taken}\`** নিল ও ${mode === "cv" ? "`cond_signal(&empty_cv)`" : "`sem_post(&empty)`"} দিল → ঘুমন্ত **\`${woken}\`** জেগে READY হলো!`,
        `\`${cName}\` consumed **\`${taken}\`** from slot \`[${usedIdx}]\` and signaled ${mode === "cv" ? "`empty_cv`" : "`empty`"} → **\`${woken}\`** woke to READY!`
      );
    } else {
      pushLog(
        "ok",
        `\`${cName}\` স্লট \`[${usedIdx}]\` থেকে **\`${taken}\`** নিল (\`count: ${filledCount} → ${filledCount - 1}\`)।`,
        `\`${cName}\` consumed **\`${taken}\`** from slot \`[${usedIdx}]\` (\`count: ${filledCount} → ${filledCount - 1}\`).`
      );
    }
  };

  const handleSpuriousWakeup = () => {
    setCorruptedSlot(null);

    if (mode === "sem") {
      pushLog(
        "info",
        `Semaphore মোডে \`sem_wait()\` কাউন্টার-ভিত্তিক! আসল \`sem_post()\` ছাড়া POSIX \`sem_wait()\` স্পুরিয়াসলি আনব্লক হয় না। **Condition Variables** ট্যাবে গিয়ে **\`if\` (Buggy)** মোডে Spurious Wakeup টেস্ট করো!`,
        `In Semaphore mode, \`sem_wait()\` tracks a real resource count—it doesn't wake spuriously without a matching \`sem_post()\`. Switch to **Condition Variables** + **\`if\` (Buggy)** to test spurious wakeups!`
      );
      return;
    }

    if (consumerWaiters.length > 0 && filledCount === 0) {
      const victim = consumerWaiters[0];
      if (guard === "while") {
        setMutexOwner(null);
        pushLog(
          "ok",
          `Spurious Wakeup! **\`${victim}\`** হঠাৎ জেগে উঠল—\`mutex\` নিয়ে **\`while (count == 0)\`** আবার চেক করল, দেখল বাফার এখনো খালি, তাই আবার \`mutex\` ছেড়ে নিরাপদে \`fill_cv\`-তে ঘুমিয়ে পড়ল। কোনো বাগ নেই!`,
          `Spurious wakeup! **\`${victim}\`** woke unexpectedly—re-acquired \`mutex\`, re-checked **\`while (count == 0)\`**, saw it's still empty, released \`mutex\`, and slept again. Zero corruption!`
        );
      } else {
        setConsumerWaiters((prev) => prev.slice(1));
        setCorruptedSlot(0);
        setBugCount((c) => c + 1);
        setMutexOwner(null);
        pushLog(
          "bug",
          `**BUG! UNDERFLOW!** \`${victim}\` **\`if (count == 0)\`** ব্যবহার করেছিল—তাই ঘুম থেকে জেগে আর চেক না করেই খালি স্লট \`[0]\` থেকে **আবর্জনা ডেটা (garbage)** পড়ে ফেলল!`,
          `**BUG! UNDERFLOW!** \`${victim}\` used **\`if (count == 0)\`**—waking spuriously skipped the re-check and read **garbage from empty slot \`[0]\`**!`
        );
      }
      return;
    }

    if (producerWaiters.length > 0 && filledCount === MAX_BUFFER) {
      const victim = producerWaiters[0];
      if (guard === "while") {
        setMutexOwner(null);
        pushLog(
          "ok",
          `Spurious Wakeup! **\`${victim}\`** হঠাৎ জেগে উঠল—\`mutex\` নিয়ে **\`while (count == 4)\`** আবার চেক করল, দেখল বাফার এখনো পূর্ণ, তাই \`mutex\` ছেড়ে নিরাপদে আবার \`empty_cv\`-তে ঘুমিয়ে পড়ল।`,
          `Spurious wakeup! **\`${victim}\`** woke unexpectedly—re-acquired \`mutex\`, caught **\`while (count == 4)\`** still full, released \`mutex\`, and safely went back to sleep.`
        );
      } else {
        setProducerWaiters((prev) => prev.slice(1));
        setCorruptedSlot(0);
        setBugCount((c) => c + 1);
        const nextBuf = [...buffer];
        nextBuf[0] = "OVERWR!";
        setBuffer(nextBuf);
        setMutexOwner(null);
        pushLog(
          "bug",
          `**BUG! OVERFLOW!** \`${victim}\` **\`if (count == 4)\`** ব্যবহার করায় রি-চেক করেনি এবং পূর্ণ বাফারের স্লট \`[0]\` **ওভাররাইট** করে ডেটা নষ্ট করে দিল!`,
          `**BUG! OVERFLOW!** \`${victim}\` used **\`if (count == 4)\`**—skipping the re-check **overwrote live data in slot \`[0]\`**!`
        );
      }
      return;
    }

    pushLog(
      "info",
      filledCount === 0
        ? "এখন কোনো থ্রেড ঘুমন্ত নেই! প্রথমে **`Consume Item`** চাপো যাতে `C1` খালি বাফারে ঘুমিয়ে পড়ে, তারপর **`Trigger Spurious Wakeup`** চাপো!"
        : "এখন কোনো থ্রেড ঘুমন্ত নেই! বাফার পূর্ণ (৪ বার `Produce Item`) করে আরেকটি Producer-কে ঘুমে পাঠাও, অথবা খালি করে Consumer-কে ঘুমে পাঠাও।",
      filledCount === 0
        ? "No thread is sleeping yet! Click **`Consume Item`** first to park `C1` on the empty buffer, then click **`Trigger Spurious Wakeup`**!"
        : "No thread is sleeping yet! Fill the buffer (4× `Produce Item`) and park a Producer, or drain it and park a Consumer first."
    );
  };

  return (
    <div className="space-y-4">
      {/* Mode + Guard Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-1">
          <button
            type="button"
            onClick={() => resetLab("cv")}
            className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              mode === "cv"
                ? "bg-[var(--surface)] text-blue-700 shadow-sm dark:text-blue-300"
                : "text-[var(--text-muted)] hover:text-[var(--text)]"
            }`}
          >
            {lang === "bn" ? "Condition Variables" : "Condition Variables"}
          </button>
          <button
            type="button"
            onClick={() => resetLab("sem")}
            className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              mode === "sem"
                ? "bg-[var(--surface)] text-violet-700 shadow-sm dark:text-violet-300"
                : "text-[var(--text-muted)] hover:text-[var(--text)]"
            }`}
          >
            {lang === "bn" ? "Semaphores" : "Semaphores"}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-1">
            <button
              type="button"
              onClick={() => setGuard("while")}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                guard === "while"
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "text-[var(--text-muted)]"
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              while (Safe Mesa)
            </button>
            <button
              type="button"
              onClick={() => setGuard("if")}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                guard === "if"
                  ? "bg-rose-600 text-white shadow-sm"
                  : "text-[var(--text-muted)]"
              }`}
            >
              <Bug className="h-3.5 w-3.5" />
              if (Buggy)
            </button>
          </div>

          <button
            type="button"
            onClick={() => resetLab()}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text)]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
        <button
          type="button"
          onClick={handleProduce}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-blue-500/50 bg-blue-500/15 px-3 py-1.5 text-xs font-bold text-blue-700 hover:bg-blue-500/25 dark:text-blue-300"
        >
          <PlusCircle className="h-3.5 w-3.5" />
          Produce Item
        </button>
        <button
          type="button"
          onClick={handleConsume}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-emerald-500/50 bg-emerald-500/15 px-3 py-1.5 text-xs font-bold text-emerald-700 hover:bg-emerald-500/25 dark:text-emerald-300"
        >
          <MinusCircle className="h-3.5 w-3.5" />
          Consume Item
        </button>
        <button
          type="button"
          onClick={handleSpuriousWakeup}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-amber-500/50 bg-amber-500/15 px-3 py-1.5 text-xs font-bold text-amber-800 hover:bg-amber-500/25 dark:text-amber-300"
        >
          <Zap className="h-3.5 w-3.5" />
          Trigger Spurious Wakeup
        </button>

        {bugCount > 0 && (
          <span className="ml-auto rounded-md border border-rose-500/50 bg-rose-500/15 px-2 py-1 font-mono-code text-[11px] font-bold text-rose-700 dark:text-rose-300">
            Corruptions: {bugCount}
          </span>
        )}
      </div>

      {/* Live Sync Primitive Counters */}
      <div className="flex flex-wrap items-center gap-2 font-mono-code text-[11px]">
        <span className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-bold">
          {mutexOwner ? (
            <Lock className="h-3 w-3 text-amber-500" />
          ) : (
            <Unlock className="h-3 w-3 text-emerald-500" />
          )}
          mutex: {mode === "sem" ? (mutexOwner ? "0 (locked)" : "1 (free)") : mutexOwner ? mutexOwner : "UNLOCKED"}
        </span>

        {mode === "cv" ? (
          <>
            <span className="rounded-lg border border-blue-500/30 bg-blue-500/10 px-2.5 py-1 font-bold text-blue-700 dark:text-blue-300">
              count = {filledCount} / {MAX_BUFFER}
            </span>
            <span className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 font-bold text-amber-700 dark:text-amber-300">
              empty_cv waiters: {producerWaiters.length}
            </span>
            <span className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-bold text-emerald-700 dark:text-emerald-300">
              fill_cv waiters: {consumerWaiters.length}
            </span>
          </>
        ) : (
          <>
            <span className="rounded-lg border border-blue-500/30 bg-blue-500/10 px-2.5 py-1 font-bold text-blue-700 dark:text-blue-300">
              sem empty = {emptyCount}
            </span>
            <span className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-bold text-emerald-700 dark:text-emerald-300">
              sem full = {filledCount}
            </span>
          </>
        )}

        {readyNote && (
          <span className="rounded-lg border border-teal-500/40 bg-teal-500/15 px-2.5 py-1 font-bold text-teal-700 dark:text-teal-300">
            READY: {readyNote}
          </span>
        )}
      </div>

      {/* Main Arena: Producers | Bounded Buffer | Consumers */}
      <div className="grid gap-3 md:grid-cols-4">
        {/* Producer Wait Queue */}
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3">
          <div className="mb-2 text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            {mode === "cv" ? "Sleeping on empty_cv" : "Blocked on sem empty"}
          </div>
          <div className="flex min-h-[56px] flex-wrap content-start gap-1.5">
            {producerWaiters.length === 0 ? (
              <span className="text-[11px] text-[var(--text-muted)]">
                {lang === "bn" ? "(কেউ ঘুমন্ত নেই)" : "(none waiting)"}
              </span>
            ) : (
              producerWaiters.map((p) => (
                <motion.span
                  key={p}
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="rounded-lg border border-blue-500/50 bg-blue-500/15 px-2.5 py-1 font-mono-code text-xs font-bold text-blue-700 dark:text-blue-300"
                >
                  {p} 💤
                </motion.span>
              ))
            )}
          </div>
        </div>

        {/* Bounded Buffer (4 Slots) */}
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)]/50 p-3 md:col-span-2">
          <div className="mb-2 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
            <span className="flex items-center gap-1">
              <Layers className="h-3.5 w-3.5" />
              Bounded Buffer (size = {MAX_BUFFER})
            </span>
            <span className="font-mono-code">{filledCount}/{MAX_BUFFER} used</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {buffer.map((val, idx) => {
              const isCorrupt = corruptedSlot === idx;
              return (
                <motion.div
                  key={`slot-${idx}`}
                  animate={isCorrupt ? { x: [-4, 4, -3, 3, 0] } : { scale: 1 }}
                  transition={{ duration: 0.35 }}
                  className={`flex h-16 flex-col items-center justify-center rounded-xl border-2 font-mono-code text-xs font-extrabold transition ${
                    isCorrupt
                      ? "border-rose-500 bg-rose-500/20 text-rose-700 dark:text-rose-200"
                      : val !== null
                        ? "border-emerald-500/60 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                        : "border-dashed border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]"
                  }`}
                >
                  <span className="text-[9px] font-medium opacity-70">[{idx}]</span>
                  <span>{isCorrupt && val === null ? "BAD!" : val ?? "empty"}</span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Consumer Wait Queue */}
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3">
          <div className="mb-2 text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            {mode === "cv" ? "Sleeping on fill_cv" : "Blocked on sem full"}
          </div>
          <div className="flex min-h-[56px] flex-wrap content-start gap-1.5">
            {consumerWaiters.length === 0 ? (
              <span className="text-[11px] text-[var(--text-muted)]">
                {lang === "bn" ? "(কেউ ঘুমন্ত নেই)" : "(none waiting)"}
              </span>
            ) : (
              consumerWaiters.map((c) => (
                <motion.span
                  key={c}
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="rounded-lg border border-emerald-500/50 bg-emerald-500/15 px-2.5 py-1 font-mono-code text-xs font-bold text-emerald-700 dark:text-emerald-300"
                >
                  {c} 💤
                </motion.span>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Mini Guard Pseudocode Comparison */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 font-mono-code text-[11px]">
        {mode === "cv" ? (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-[var(--text-muted)]">{"// Consumer guard:  "}</span>
              <span
                className={
                  guard === "while"
                    ? "font-bold text-emerald-600 dark:text-emerald-400"
                    : "font-bold text-rose-600 dark:text-rose-400"
                }
              >
                {guard === "while" ? "while" : "if"}
              </span>
              <span>{" (count == 0) pthread_cond_wait(&fill_cv, &mutex);"}</span>
            </div>
            <span className="text-[10px] font-semibold text-[var(--text-muted)]">
              {guard === "while"
                ? lang === "bn"
                  ? "✓ Mesa safe"
                  : "✓ Mesa safe"
                : lang === "bn"
                  ? "✗ Spurious wakeup bug!"
                  : "✗ Spurious wakeup bug!"}
            </span>
          </div>
        ) : (
          <div className="text-[var(--text-muted)]">
            <span className="font-bold text-violet-600 dark:text-violet-400">sem_wait(&amp;empty);</span>{" "}
            <span>sem_wait(&amp;mutex); put(); sem_post(&amp;mutex);</span>{" "}
            <span className="font-bold text-emerald-600 dark:text-emerald-400">sem_post(&amp;full);</span>
          </div>
        )}
      </div>

      {/* Bilingual Event Log */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3">
        <div className="mb-2 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
          {lang === "bn" ? "লাইভ ইভেন্ট লগ" : "Live Event Log"}
        </div>
        <div className="space-y-1.5">
          <AnimatePresence initial={false}>
            {logs.map((entry) => {
              const cls =
                entry.kind === "bug"
                  ? "border-rose-500/50 bg-rose-500/10 text-rose-800 dark:text-rose-200"
                  : entry.kind === "wake"
                    ? "border-teal-500/40 bg-teal-500/10"
                    : entry.kind === "sleep"
                      ? "border-amber-500/40 bg-amber-500/10"
                      : entry.kind === "ok"
                        ? "border-emerald-500/35 bg-emerald-500/5"
                        : "border-[var(--border)] bg-[var(--surface-alt)]/50";
              return (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`rounded-lg border px-3 py-2 text-xs leading-relaxed ${cls}`}
                >
                  <RichText text={entry.text[lang]} />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
