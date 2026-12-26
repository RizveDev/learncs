"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Layers,
  Sparkles,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { RichText } from "@/components/RichText";

type PolicyId = "FIFO" | "LRU" | "OPT" | "CLOCK";

interface RefPreset {
  id: "belady" | "locality" | "scan";
  label: { bn: string; en: string };
  note: { bn: string; en: string };
  refs: number[];
}

interface FrameSnapshot {
  page: number;
  frames: (number | null)[];
  useBits: (0 | 1)[];
  clockHand: number;
  prevClockHand: number;
  isHit: boolean;
  hitSlot: number | null;
  targetSlot: number;
  evictedPage: number | null;
  clearedPages: number[];
}

interface PolicyResult {
  policy: PolicyId;
  steps: FrameSnapshot[];
  faults: number;
  hits: number;
  hitRate: number;
}

const PRESETS: RefPreset[] = [
  {
    id: "belady",
    label: { bn: "Belady's Anomaly", en: "Belady's Anomaly" },
    note: {
      bn: "FIFO-তে ফ্রেম ৩ → ৪ করলে Fault ৯ থেকে বেড়ে ১০ হয়!",
      en: "With FIFO, increasing frames 3 → 4 makes faults jump 9 → 10!",
    },
    refs: [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5],
  },
  {
    id: "locality",
    label: { bn: "Locality Loop", en: "Locality Loop" },
    note: {
      bn: "বারবার ব্যবহৃত হট সেটে LRU ও OPT, FIFO-কে সহজে হারায়।",
      en: "On a hot working set, LRU and OPT consistently beat FIFO.",
    },
    refs: [1, 2, 3, 2, 1, 2, 3, 4, 1, 2, 3, 2],
  },
  {
    id: "scan",
    label: { bn: "Sequential Scan", en: "Sequential Scan" },
    note: {
      bn: "ক্যাশের চেয়ে বড় লুপ হলে FIFO/LRU/Clock সবকটিই Thrash করে!",
      en: "A cyclic scan larger than RAM makes FIFO/LRU/Clock thrash!",
    },
    refs: [1, 2, 3, 4, 5, 6, 1, 2, 3, 4, 5, 6],
  },
];

const POLICIES: { id: PolicyId; label: string; tag: { bn: string; en: string } }[] = [
  { id: "FIFO", label: "FIFO", tag: { bn: "পুরোনো আগে", en: "Oldest in" } },
  { id: "LRU", label: "LRU", tag: { bn: "কম ব্যবহৃত", en: "Least recent" } },
  { id: "OPT", label: "OPT", tag: { bn: "আদর্শ ভবিষ্যৎ", en: "Belady optimal" } },
  { id: "CLOCK", label: "Clock", tag: { bn: "Second-Chance", en: "Second-Chance" } },
];

function simulatePolicy(
  refs: number[],
  frameCount: number,
  policy: PolicyId
): PolicyResult {
  const frames: (number | null)[] = Array.from({ length: frameCount }, () => null);
  const useBits: (0 | 1)[] = Array.from({ length: frameCount }, () => 0);
  const loadedAt: number[] = Array.from({ length: frameCount }, () => -1);
  const lastUsed: number[] = Array.from({ length: frameCount }, () => -1);
  let clockHand = 0;
  let hits = 0;
  let faults = 0;
  const steps: FrameSnapshot[] = [];

  for (let i = 0; i < refs.length; i += 1) {
    const page = refs[i];
    const prevClockHand = clockHand;
    const hitIdx = frames.indexOf(page);

    if (hitIdx !== -1) {
      hits += 1;
      lastUsed[hitIdx] = i;
      useBits[hitIdx] = 1;
      steps.push({
        page,
        frames: [...frames],
        useBits: [...useBits],
        clockHand,
        prevClockHand,
        isHit: true,
        hitSlot: hitIdx,
        targetSlot: hitIdx,
        evictedPage: null,
        clearedPages: [],
      });
      continue;
    }

    faults += 1;
    const clearedPages: number[] = [];
    let targetSlot = frames.indexOf(null);
    let evictedPage: number | null = null;

    if (policy === "CLOCK") {
      while (frames[clockHand] !== null && useBits[clockHand] === 1) {
        const p = frames[clockHand];
        if (p !== null) clearedPages.push(p);
        useBits[clockHand] = 0;
        clockHand = (clockHand + 1) % frameCount;
      }
      targetSlot = clockHand;
      evictedPage = frames[targetSlot];
      frames[targetSlot] = page;
      useBits[targetSlot] = 1;
      loadedAt[targetSlot] = i;
      lastUsed[targetSlot] = i;
      clockHand = (targetSlot + 1) % frameCount;
    } else if (targetSlot !== -1) {
      frames[targetSlot] = page;
      useBits[targetSlot] = 1;
      loadedAt[targetSlot] = i;
      lastUsed[targetSlot] = i;
      clockHand = (targetSlot + 1) % frameCount;
    } else {
      let victim = 0;
      if (policy === "FIFO") {
        for (let s = 1; s < frameCount; s += 1) {
          if (loadedAt[s] < loadedAt[victim]) victim = s;
        }
      } else if (policy === "LRU") {
        for (let s = 1; s < frameCount; s += 1) {
          if (lastUsed[s] < lastUsed[victim]) victim = s;
        }
      } else {
        // OPT: farthest next use
        let farthestDist = -1;
        for (let s = 0; s < frameCount; s += 1) {
          const resident = frames[s];
          let nextUse = Infinity;
          for (let k = i + 1; k < refs.length; k += 1) {
            if (refs[k] === resident) {
              nextUse = k;
              break;
            }
          }
          if (
            nextUse > farthestDist ||
            (nextUse === farthestDist && loadedAt[s] < loadedAt[victim])
          ) {
            farthestDist = nextUse;
            victim = s;
          }
        }
      }

      targetSlot = victim;
      evictedPage = frames[victim];
      frames[victim] = page;
      useBits[victim] = 1;
      loadedAt[victim] = i;
      lastUsed[victim] = i;
    }

    steps.push({
      page,
      frames: [...frames],
      useBits: [...useBits],
      clockHand,
      prevClockHand,
      isHit: false,
      hitSlot: null,
      targetSlot,
      evictedPage,
      clearedPages,
    });
  }

  return {
    policy,
    steps,
    faults,
    hits,
    hitRate: refs.length > 0 ? (hits / refs.length) * 100 : 0,
  };
}

export function PageReplacementViz() {
  const { lang } = useApp();
  const [presetId, setPresetId] = useState<RefPreset["id"]>("belady");
  const [frameCount, setFrameCount] = useState<number>(3);
  const [policy, setPolicy] = useState<PolicyId>("FIFO");
  const [activeStep, setActiveStep] = useState<number>(11);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const preset = useMemo(
    () => PRESETS.find((p) => p.id === presetId) ?? PRESETS[0],
    [presetId]
  );

  const allPolicies = useMemo(
    () => ({
      FIFO: simulatePolicy(preset.refs, frameCount, "FIFO"),
      LRU: simulatePolicy(preset.refs, frameCount, "LRU"),
      OPT: simulatePolicy(preset.refs, frameCount, "OPT"),
      CLOCK: simulatePolicy(preset.refs, frameCount, "CLOCK"),
    }),
    [preset.refs, frameCount]
  );

  const fifo3 = useMemo(() => simulatePolicy(preset.refs, 3, "FIFO"), [preset.refs]);
  const fifo4 = useMemo(() => simulatePolicy(preset.refs, 4, "FIFO"), [preset.refs]);
  const hasBelady3to4 = fifo4.faults > fifo3.faults;

  const activeResult = allPolicies[policy];
  const maxStep = Math.max(0, activeResult.steps.length - 1);
  const clampedStep = Math.min(activeStep, maxStep);
  const currentSnap = activeResult.steps[clampedStep];

  const statsUpToStep = useMemo(() => {
    let h = 0;
    let f = 0;
    for (let i = 0; i <= clampedStep; i += 1) {
      if (activeResult.steps[i]?.isHit) h += 1;
      else f += 1;
    }
    const total = h + f;
    return { hits: h, faults: f, hitRate: total > 0 ? (h / total) * 100 : 0 };
  }, [activeResult.steps, clampedStep]);

  useEffect(() => {
    if (!isPlaying) return;
    if (clampedStep >= maxStep) {
      const stopId = window.setTimeout(() => setIsPlaying(false), 0);
      return () => window.clearTimeout(stopId);
    }
    const tickId = window.setTimeout(() => {
      setActiveStep((prev) => Math.min(maxStep, prev + 1));
    }, 520);
    return () => window.clearTimeout(tickId);
  }, [isPlaying, clampedStep, maxStep]);

  const handlePresetChange = (id: RefPreset["id"]) => {
    setPresetId(id);
    setIsPlaying(false);
    setActiveStep(0);
  };

  const handleFrameChange = (n: number) => {
    setFrameCount(n);
    setIsPlaying(false);
    setActiveStep(activeResult.steps.length - 1);
  };

  const handlePlayToggle = () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (clampedStep >= maxStep) {
      setActiveStep(0);
    }
    setIsPlaying(true);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setActiveStep(0);
  };

  const stepExplanation = useMemo(() => {
    if (!currentSnap) return "";
    const stepNum = clampedStep + 1;
    const p = currentSnap.page;

    if (currentSnap.isHit) {
      if (policy === "CLOCK") {
        return lang === "bn"
          ? `ধাপ ${stepNum}: পেজ **\`P${p}\`** আগে থেকেই Frame \`#${currentSnap.hitSlot}\`-এ আছে (**HIT**)! Clock নীতিতে এর Use-bit \`R=1\` সেট হলো (একটি অতিরিক্ত সুযোগ/second chance)।`
          : `Step ${stepNum}: Page **\`P${p}\`** is already in Frame \`#${currentSnap.hitSlot}\` (**HIT**)! Clock sets its use-bit to \`R=1\` (granting a second chance).`;
      }
      return lang === "bn"
        ? `ধাপ ${stepNum}: পেজ **\`P${p}\`** Frame \`#${currentSnap.hitSlot}\`-এ পাওয়া গেছে (**HIT**)! কোনো ডিস্ক I/O লাগেনি।`
        : `Step ${stepNum}: Page **\`P${p}\`** found in Frame \`#${currentSnap.hitSlot}\` (**HIT**)! Zero disk swap needed.`;
    }

    if (currentSnap.evictedPage === null) {
      return lang === "bn"
        ? `ধাপ ${stepNum}: পেজ **\`P${p}\`** ফ্রেমে নেই (**Cold MISS**)। খালি Frame \`#${currentSnap.targetSlot}\`-এ লোড করা হলো।`
        : `Step ${stepNum}: Page **\`P${p}\`** is missing (**Cold MISS**). Loaded into free Frame \`#${currentSnap.targetSlot}\`.`;
    }

    if (policy === "CLOCK") {
      const clearedText =
        currentSnap.clearedPages.length > 0
          ? lang === "bn"
            ? ` ঘড়ির কাঁটা স্ক্যান করে ${currentSnap.clearedPages.map((x) => `\`P${x}\``).join(", ")}-এর \`R: 1→0\` করল।`
            : ` The clock hand cleared \`R: 1→0\` on ${currentSnap.clearedPages.map((x) => `\`P${x}\``).join(", ")}.`
          : "";
      return lang === "bn"
        ? `ধাপ ${stepNum}: **Page Fault**!${clearedText} \`R=0\` পাওয়া Frame \`#${currentSnap.targetSlot}\` থেকে **\`P${currentSnap.evictedPage}\`** বাদ দিয়ে **\`P${p}\`** লোড হলো (\`R=1\`, হাত → Frame \`#${currentSnap.clockHand}\`)।`
        : `Step ${stepNum}: **Page Fault**!${clearedText} Evicted **\`P${currentSnap.evictedPage}\`** (\`R=0\`) from Frame \`#${currentSnap.targetSlot}\` and loaded **\`P${p}\`** (\`R=1\`, hand → Frame \`#${currentSnap.clockHand}\`).`;
    }

    const reason =
      policy === "FIFO"
        ? lang === "bn"
          ? "সবার আগে ঢুকেছিল"
          : "was loaded earliest"
        : policy === "LRU"
          ? lang === "bn"
            ? "সবচেয়ে বেশি সময় অব্যবহৃত ছিল"
            : "was least recently used"
          : lang === "bn"
            ? "ভবিষ্যতে সবচেয়ে দেরিতে (বা কখনো না) লাগবে"
            : "is needed farthest in the future (or never)";

    return lang === "bn"
      ? `ধাপ ${stepNum}: **Page Fault (EVICT)**! Frame \`#${currentSnap.targetSlot}\` থেকে **\`P${currentSnap.evictedPage}\`** বাদ গেল (কারণ এটি ${reason}) এবং **\`P${p}\`** লোড করা হলো।`
      : `Step ${stepNum}: **Page Fault (EVICT)**! Evicted **\`P${currentSnap.evictedPage}\`** from Frame \`#${currentSnap.targetSlot}\` (${reason}) and loaded **\`P${p}\`**.`;
  }, [clampedStep, currentSnap, lang, policy]);

  const maxPolicyFaults = Math.max(
    ...Object.values(allPolicies).map((r) => r.faults),
    1
  );

  return (
    <div className="space-y-4">
      {/* Presets + Frame Count */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => handlePresetChange(p.id)}
              className={`cursor-pointer rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                presetId === p.id
                  ? "border-emerald-600 bg-emerald-600 text-white shadow-sm"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              {p.label[lang]}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <span className="text-[11px] font-bold text-[var(--text-muted)]">
            {lang === "bn" ? "ফ্রেম:" : "Frames:"}
          </span>
          {[2, 3, 4, 5].map((cnt) => (
            <button
              key={cnt}
              type="button"
              onClick={() => handleFrameChange(cnt)}
              className={`h-7 w-7 cursor-pointer rounded-lg border font-mono-code text-xs font-bold transition ${
                frameCount === cnt
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              {cnt}
            </button>
          ))}
        </div>
      </div>

      {/* Algorithm Selector + Playback */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
        <div className="flex flex-wrap gap-1.5">
          {POLICIES.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setPolicy(p.id);
                setIsPlaying(false);
              }}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                policy === p.id
                  ? "border-blue-600 bg-blue-600 text-white shadow-sm"
                  : "border-[var(--border)] bg-[var(--surface-alt)]/60 text-[var(--text)] hover:border-blue-500/50"
              }`}
            >
              {p.id === "CLOCK" && <Clock className="h-3.5 w-3.5" />}
              <span>{p.label}</span>
              <span className={`hidden text-[10px] font-medium sm:inline ${policy === p.id ? "opacity-85" : "text-[var(--text-muted)]"}`}>
                {p.tag[lang]}
              </span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handlePlayToggle}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-emerald-500/50 bg-emerald-500/15 px-2.5 py-1.5 text-xs font-bold text-emerald-700 hover:bg-emerald-500/25 dark:text-emerald-300"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {isPlaying ? (lang === "bn" ? "বিরতি" : "Pause") : lang === "bn" ? "চালাও" : "Play"}
          </button>
          <button
            type="button"
            aria-label="Previous step"
            disabled={clampedStep <= 0}
            onClick={() => {
              setIsPlaying(false);
              setActiveStep((s) => Math.max(0, s - 1));
            }}
            className="cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-1.5 disabled:opacity-35"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="min-w-[46px] text-center font-mono-code text-xs font-bold">
            {clampedStep + 1}/{preset.refs.length}
          </span>
          <button
            type="button"
            aria-label="Next step"
            disabled={clampedStep >= maxStep}
            onClick={() => {
              setIsPlaying(false);
              setActiveStep((s) => Math.min(maxStep, s + 1));
            }}
            className="cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-1.5 disabled:opacity-35"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Reset"
            onClick={handleReset}
            className="cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-1.5"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Belady's Anomaly Callout */}
      {hasBelady3to4 && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-500/45 bg-amber-500/10 px-3.5 py-2.5 text-xs">
          <div className="flex items-center gap-2 font-semibold text-amber-800 dark:text-amber-200">
            <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
            <span>
              {lang === "bn"
                ? `Belady's Anomaly ধরা পড়েছে! FIFO-তে ৩ ফ্রেম = ${fifo3.faults} Fault → ৪ ফ্রেম = ${fifo4.faults} Fault (+${fifo4.faults - fifo3.faults} বেশি!)`
                : `Belady's Anomaly detected! FIFO: 3 frames = ${fifo3.faults} faults → 4 frames = ${fifo4.faults} faults (+${fifo4.faults - fifo3.faults} worse!)`}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            {[3, 4].map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => {
                  setPolicy("FIFO");
                  setFrameCount(f);
                  setActiveStep(preset.refs.length - 1);
                  setIsPlaying(false);
                }}
                className={`cursor-pointer rounded border px-2 py-0.5 font-mono-code text-[10px] font-bold transition ${
                  policy === "FIFO" && frameCount === f
                    ? "border-amber-600 bg-amber-600 text-white"
                    : "border-amber-500/50 bg-[var(--surface)] text-amber-700 dark:text-amber-300"
                }`}
              >
                FIFO {f}f ({f === 3 ? fifo3.faults : fifo4.faults})
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Reference Strip & Frame Table */}
      <div className="overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--text-muted)]">
          <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider">
            <Layers className="h-3.5 w-3.5" />
            {preset.note[lang]}
          </span>
          <div className="flex items-center gap-3 font-mono-code font-bold">
            <span className="text-emerald-600 dark:text-emerald-400">
              Hits: {statsUpToStep.hits} ({statsUpToStep.hitRate.toFixed(0)}%)
            </span>
            <span className="text-rose-600 dark:text-rose-400">
              Faults: {statsUpToStep.faults}
            </span>
          </div>
        </div>

        <table className="w-full min-w-[600px] border-separate border-spacing-1 text-center font-mono-code text-xs">
          <thead>
            <tr>
              <th className="w-16 rounded-md bg-[var(--surface-alt)] px-2 py-1.5 text-left text-[10px] font-bold text-[var(--text-muted)]">
                Ref
              </th>
              {activeResult.steps.map((s, idx) => {
                const isSelected = idx === clampedStep;
                const isPast = idx <= clampedStep;
                return (
                  <th key={`ref-${idx}`} className="p-0">
                    <button
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        setActiveStep(idx);
                      }}
                      className={`w-full cursor-pointer rounded-md border px-1.5 py-1.5 text-xs font-extrabold transition ${
                        isSelected
                          ? "border-blue-600 bg-blue-600 text-white shadow-sm"
                          : isPast
                            ? "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text)]"
                            : "border-transparent bg-[var(--surface-alt)]/40 text-[var(--text-muted)] opacity-55"
                      }`}
                    >
                      {s.page}
                    </button>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: frameCount }, (_, slotIdx) => (
              <tr key={`slot-${slotIdx}`}>
                <td className="rounded-md bg-[var(--surface-alt)]/60 px-2 py-1.5 text-left text-[10px] font-bold text-[var(--text-muted)]">
                  F{slotIdx}
                </td>
                {activeResult.steps.map((s, stepIdx) => {
                  const val = s.frames[slotIdx];
                  const isActiveCol = stepIdx === clampedStep;
                  const isPast = stepIdx <= clampedStep;
                  const isHitCell = s.isHit && s.hitSlot === slotIdx;
                  const isReplacedCell = !s.isHit && s.targetSlot === slotIdx;
                  const isEvict = isReplacedCell && s.evictedPage !== null;
                  const isHandHere = policy === "CLOCK" && s.clockHand === slotIdx;

                  let cellClass = "border-[var(--border)]/60 bg-[var(--surface-alt)]/30 text-[var(--text-muted)]";
                  if (isPast && val !== null) {
                    if (isHitCell) {
                      cellClass = "border-emerald-500/60 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-bold";
                    } else if (isEvict) {
                      cellClass = "border-rose-500/60 bg-rose-500/15 text-rose-700 dark:text-rose-300 font-bold";
                    } else if (isReplacedCell) {
                      cellClass = "border-amber-500/60 bg-amber-500/15 text-amber-700 dark:text-amber-300 font-bold";
                    } else {
                      cellClass = "border-[var(--border)] bg-[var(--surface)] text-[var(--text)]";
                    }
                  }

                  return (
                    <td
                      key={`c-${stepIdx}-${slotIdx}`}
                      onClick={() => {
                        setIsPlaying(false);
                        setActiveStep(stepIdx);
                      }}
                      className={`cursor-pointer rounded-md border px-1 py-1.5 transition ${cellClass} ${
                        isActiveCol ? "ring-2 ring-blue-500/70" : ""
                      } ${!isPast ? "opacity-30" : "opacity-100"}`}
                    >
                      <div className="flex flex-col items-center leading-tight">
                        <span>{val === null ? "·" : val}</span>
                        {policy === "CLOCK" && val !== null && (
                          <span className="mt-0.5 flex items-center gap-0.5 text-[8px] font-bold opacity-80">
                            {isHandHere && <span className="text-blue-600 dark:text-blue-400">▸</span>}
                            <span
                              className={
                                s.useBits[slotIdx] === 1
                                  ? "text-emerald-600 dark:text-emerald-400"
                                  : "text-[var(--text-muted)]"
                              }
                            >
                              R{s.useBits[slotIdx]}
                            </span>
                          </span>
                        )}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}

            {/* Status row */}
            <tr>
              <td className="rounded-md bg-[var(--surface-alt)] px-2 py-1 text-left text-[10px] font-bold text-[var(--text-muted)]">
                Status
              </td>
              {activeResult.steps.map((s, idx) => {
                const isPast = idx <= clampedStep;
                return (
                  <td
                    key={`st-${idx}`}
                    className={`rounded-md py-1 text-[10px] font-extrabold ${
                      !isPast
                        ? "opacity-25"
                        : s.isHit
                          ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                          : s.evictedPage !== null
                            ? "bg-rose-500/15 text-rose-700 dark:text-rose-300"
                            : "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                    }`}
                  >
                    {s.isHit ? "HIT" : s.evictedPage !== null ? `E:${s.evictedPage}` : "MISS"}
                  </td>
                );
              })}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Active Step Explanation */}
      <motion.div
        key={`${policy}-${frameCount}-${presetId}-${clampedStep}`}
        initial={{ opacity: 0.65, y: 3 }}
        animate={{ opacity: 1, y: 0 }}
        className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs leading-relaxed sm:text-sm ${
          currentSnap?.isHit
            ? "border-emerald-500/40 bg-emerald-500/5"
            : "border-rose-500/35 bg-rose-500/5"
        }`}
      >
        {currentSnap?.isHit ? (
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
        ) : (
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
        )}
        <p>
          <RichText text={stepExplanation} />
        </p>
      </motion.div>

      {/* Side-by-Side Comparison Bar */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold uppercase tracking-wider text-[var(--text-muted)]">
            {lang === "bn"
              ? `৪টি নীতির তুলনা (${frameCount} ফ্রেম — Fault কম = ভালো)`
              : `4-Policy Comparison (${frameCount} Frames — fewer faults is better)`}
          </span>
          <span className="font-mono-code text-[10px] text-[var(--text-muted)]">
            Total Refs: {preset.refs.length}
          </span>
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          {POLICIES.map((p) => {
            const res = allPolicies[p.id];
            const isSelected = p.id === policy;
            const widthPct = Math.max(8, (res.faults / maxPolicyFaults) * 100);
            const isBest =
              res.faults === Math.min(...Object.values(allPolicies).map((r) => r.faults));

            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setPolicy(p.id);
                  setIsPlaying(false);
                }}
                className={`cursor-pointer rounded-xl border p-2.5 text-left transition ${
                  isSelected
                    ? "border-blue-500/60 bg-blue-500/5"
                    : "border-[var(--border)] bg-[var(--surface-alt)]/30 hover:border-[var(--text-muted)]/40"
                }`}
              >
                <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono-code font-bold text-[var(--text)]">
                    {p.label}
                    {isBest && (
                      <span className="ml-1.5 rounded bg-emerald-500/20 px-1.5 py-0.5 text-[9px] text-emerald-700 dark:text-emerald-300">
                        BEST
                      </span>
                    )}
                  </span>
                  <span className="font-mono-code text-[11px] font-bold">
                    <span className="text-rose-600 dark:text-rose-400">{res.faults}F</span>
                    <span className="mx-1 text-[var(--text-muted)]">/</span>
                    <span className="text-emerald-600 dark:text-emerald-400">
                      {res.hitRate.toFixed(0)}% hit
                    </span>
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--surface-alt)]">
                  <motion.div
                    initial={false}
                    animate={{ width: `${widthPct}%` }}
                    transition={{ duration: 0.25 }}
                    className={`h-full rounded-full ${
                      isBest ? "bg-emerald-500" : p.id === "FIFO" ? "bg-amber-500" : "bg-blue-500"
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
