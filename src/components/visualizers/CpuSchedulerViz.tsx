"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Timer,
  Gauge,
  Lightbulb,
  Minus,
  Plus,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { RichText } from "@/components/RichText";

type AlgoId = "FIFO" | "SJF" | "STCF" | "RR";
type ColorKey = "blue" | "emerald" | "amber" | "violet";

interface JobInput {
  id: string;
  arrival: number;
  burst: number;
  colorKey: ColorKey;
}

interface PresetDef {
  id: "convoy" | "short-arrival" | "interactive";
  label: { bn: string; en: string };
  summary: { bn: string; en: string };
  jobs: JobInput[];
}

interface GanttSegment {
  jobId: string | "IDLE";
  start: number;
  end: number;
  colorKey?: ColorKey;
}

interface JobMetrics {
  id: string;
  colorKey: ColorKey;
  arrival: number;
  burst: number;
  firstRun: number;
  completion: number;
  turnaround: number;
  response: number;
}

interface ScheduleResult {
  segments: GanttSegment[];
  metrics: JobMetrics[];
  avgTurnaround: number;
  avgResponse: number;
  totalTime: number;
  contextSwitches: number;
}

const JOB_COLORS: Record<
  ColorKey,
  { block: string; badge: string; dot: string }
> = {
  blue: {
    block: "border-blue-500/60 bg-blue-500/20 text-blue-800 dark:bg-blue-500/25 dark:text-blue-200",
    badge: "bg-blue-500/15 text-blue-700 dark:text-blue-300",
    dot: "bg-blue-500",
  },
  emerald: {
    block: "border-emerald-500/60 bg-emerald-500/20 text-emerald-800 dark:bg-emerald-500/25 dark:text-emerald-200",
    badge: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
    dot: "bg-emerald-500",
  },
  amber: {
    block: "border-amber-500/60 bg-amber-500/20 text-amber-800 dark:bg-amber-500/25 dark:text-amber-200",
    badge: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
    dot: "bg-amber-500",
  },
  violet: {
    block: "border-violet-500/60 bg-violet-500/20 text-violet-800 dark:bg-violet-500/25 dark:text-violet-200",
    badge: "bg-violet-500/15 text-violet-700 dark:text-violet-300",
    dot: "bg-violet-500",
  },
};

const PRESETS: PresetDef[] = [
  {
    id: "convoy",
    label: { bn: "Convoy Effect [A:24, B:3, C:3]", en: "Convoy Effect [A:24, B:3, C:3]" },
    summary: {
      bn: "FIFO-তে বড় কাজ A আগে ঢুকলে ছোট B ও C পেছনে আটকে থাকে।",
      en: "In FIFO, heavy job A arriving first traps short jobs B and C behind it.",
    },
    jobs: [
      { id: "A", arrival: 0, burst: 24, colorKey: "blue" },
      { id: "B", arrival: 0, burst: 3, colorKey: "emerald" },
      { id: "C", arrival: 0, burst: 3, colorKey: "amber" },
    ],
  },
  {
    id: "short-arrival",
    label: { bn: "Short Job Arrival [A:10@0, B:2@2, C:3@3]", en: "Short Job Arrival [A:10@0, B:2@2, C:3@3]" },
    summary: {
      bn: "Non-preemptive SJF চলমান A-কে থামাতে পারে না, কিন্তু STCF সাথে সাথে preemption করে!",
      en: "Non-preemptive SJF cannot stop running A, whereas STCF preempts immediately!",
    },
    jobs: [
      { id: "A", arrival: 0, burst: 10, colorKey: "blue" },
      { id: "B", arrival: 2, burst: 2, colorKey: "emerald" },
      { id: "C", arrival: 3, burst: 3, colorKey: "amber" },
    ],
  },
  {
    id: "interactive",
    label: { bn: "Interactive Mix [4 Jobs]", en: "Interactive Mix [4 Jobs]" },
    summary: {
      bn: "একাধিক কাজ একের পর এক এলে Round Robin সব ব্যবহারকারীকে দ্রুত সাড়া দেয়।",
      en: "Staggered arrivals highlight how Round Robin keeps response time snappy for all jobs.",
    },
    jobs: [
      { id: "A", arrival: 0, burst: 8, colorKey: "blue" },
      { id: "B", arrival: 1, burst: 4, colorKey: "emerald" },
      { id: "C", arrival: 2, burst: 5, colorKey: "amber" },
      { id: "D", arrival: 3, burst: 3, colorKey: "violet" },
    ],
  },
];

const ALGO_OPTIONS: { id: AlgoId; label: string; hint: { bn: string; en: string } }[] = [
  { id: "FIFO", label: "FIFO", hint: { bn: "Non-preemptive", en: "Non-preemptive" } },
  { id: "SJF", label: "SJF", hint: { bn: "Non-preemptive", en: "Non-preemptive" } },
  { id: "STCF", label: "STCF", hint: { bn: "Preemptive", en: "Preemptive" } },
  { id: "RR", label: "Round Robin", hint: { bn: "Time Slice", en: "Time Slice" } },
];

function pushSegment(segments: GanttSegment[], seg: GanttSegment) {
  const prev = segments[segments.length - 1];
  if (prev && prev.jobId === seg.jobId && prev.end === seg.start) {
    prev.end = seg.end;
  } else {
    segments.push({ ...seg });
  }
}

function finalizeResult(
  jobs: JobInput[],
  segments: GanttSegment[],
  firstRunMap: Map<string, number>,
  completionMap: Map<string, number>
): ScheduleResult {
  const metrics: JobMetrics[] = jobs.map((j) => {
    const firstRun = firstRunMap.get(j.id) ?? j.arrival;
    const completion = completionMap.get(j.id) ?? j.arrival + j.burst;
    return {
      id: j.id,
      colorKey: j.colorKey,
      arrival: j.arrival,
      burst: j.burst,
      firstRun,
      completion,
      turnaround: completion - j.arrival,
      response: firstRun - j.arrival,
    };
  });

  const avgTurnaround =
    metrics.reduce((acc, m) => acc + m.turnaround, 0) / Math.max(1, metrics.length);
  const avgResponse =
    metrics.reduce((acc, m) => acc + m.response, 0) / Math.max(1, metrics.length);
  const totalTime = segments.length > 0 ? segments[segments.length - 1].end : 0;

  let contextSwitches = 0;
  let lastJob: string | null = null;
  for (const s of segments) {
    if (s.jobId === "IDLE") continue;
    if (lastJob !== null && lastJob !== s.jobId) {
      contextSwitches += 1;
    }
    lastJob = s.jobId;
  }

  return {
    segments,
    metrics,
    avgTurnaround,
    avgResponse,
    totalTime,
    contextSwitches,
  };
}

function computeSchedule(jobs: JobInput[], algo: AlgoId, quantum: number): ScheduleResult {
  const sorted = [...jobs].sort((a, b) => a.arrival - b.arrival || a.id.localeCompare(b.id));
  const segments: GanttSegment[] = [];
  const firstRunMap = new Map<string, number>();
  const completionMap = new Map<string, number>();

  if (algo === "FIFO") {
    let t = 0;
    for (const job of sorted) {
      if (t < job.arrival) {
        pushSegment(segments, { jobId: "IDLE", start: t, end: job.arrival });
        t = job.arrival;
      }
      firstRunMap.set(job.id, t);
      const end = t + job.burst;
      pushSegment(segments, { jobId: job.id, start: t, end, colorKey: job.colorKey });
      completionMap.set(job.id, end);
      t = end;
    }
    return finalizeResult(jobs, segments, firstRunMap, completionMap);
  }

  if (algo === "SJF") {
    const remaining = [...sorted];
    let t = 0;
    while (remaining.length > 0) {
      const arrived = remaining.filter((j) => j.arrival <= t);
      if (arrived.length === 0) {
        const nextArrival = Math.min(...remaining.map((j) => j.arrival));
        pushSegment(segments, { jobId: "IDLE", start: t, end: nextArrival });
        t = nextArrival;
        continue;
      }
      arrived.sort((a, b) => a.burst - b.burst || a.arrival - b.arrival || a.id.localeCompare(b.id));
      const pick = arrived[0];
      const remIdx = remaining.findIndex((j) => j.id === pick.id);
      remaining.splice(remIdx, 1);

      firstRunMap.set(pick.id, t);
      const end = t + pick.burst;
      pushSegment(segments, { jobId: pick.id, start: t, end, colorKey: pick.colorKey });
      completionMap.set(pick.id, end);
      t = end;
    }
    return finalizeResult(jobs, segments, firstRunMap, completionMap);
  }

  if (algo === "STCF") {
    const remMap = new Map<string, number>(sorted.map((j) => [j.id, j.burst]));
    let t = 0;
    let done = 0;
    while (done < sorted.length) {
      const arrived = sorted.filter((j) => j.arrival <= t && (remMap.get(j.id) ?? 0) > 0);
      if (arrived.length === 0) {
        pushSegment(segments, { jobId: "IDLE", start: t, end: t + 1 });
        t += 1;
        continue;
      }
      arrived.sort((a, b) => {
        const ra = remMap.get(a.id) ?? 0;
        const rb = remMap.get(b.id) ?? 0;
        return ra - rb || a.arrival - b.arrival || a.id.localeCompare(b.id);
      });
      const pick = arrived[0];
      if (!firstRunMap.has(pick.id)) {
        firstRunMap.set(pick.id, t);
      }
      pushSegment(segments, { jobId: pick.id, start: t, end: t + 1, colorKey: pick.colorKey });
      const left = (remMap.get(pick.id) ?? 0) - 1;
      remMap.set(pick.id, left);
      t += 1;
      if (left === 0) {
        completionMap.set(pick.id, t);
        done += 1;
      }
    }
    return finalizeResult(jobs, segments, firstRunMap, completionMap);
  }

  // Round Robin
  const q = Math.max(1, Math.min(6, quantum));
  const remMap = new Map<string, number>(sorted.map((j) => [j.id, j.burst]));
  const pending = [...sorted];
  const readyQueue: JobInput[] = [];
  let t = 0;

  const enqueueArrivals = (upTo: number) => {
    while (pending.length > 0 && pending[0].arrival <= upTo) {
      const next = pending.shift();
      if (next) readyQueue.push(next);
    }
  };

  enqueueArrivals(0);
  while (readyQueue.length > 0 || pending.length > 0) {
    if (readyQueue.length === 0) {
      const nextArrival = pending[0].arrival;
      pushSegment(segments, { jobId: "IDLE", start: t, end: nextArrival });
      t = nextArrival;
      enqueueArrivals(t);
      continue;
    }

    const current = readyQueue.shift();
    if (!current) continue;
    const rem = remMap.get(current.id) ?? 0;
    const slice = Math.min(q, rem);

    if (!firstRunMap.has(current.id)) {
      firstRunMap.set(current.id, t);
    }
    pushSegment(segments, {
      jobId: current.id,
      start: t,
      end: t + slice,
      colorKey: current.colorKey,
    });
    t += slice;
    const left = rem - slice;
    remMap.set(current.id, left);

    enqueueArrivals(t);
    if (left > 0) {
      readyQueue.push(current);
    } else {
      completionMap.set(current.id, t);
    }
  }

  return finalizeResult(jobs, segments, firstRunMap, completionMap);
}

function fmtNum(n: number): string {
  return Number.isInteger(n) ? String(n) : n.toFixed(2);
}

export function CpuSchedulerViz() {
  const { lang } = useApp();
  const [presetId, setPresetId] = useState<PresetDef["id"]>("convoy");
  const [jobs, setJobs] = useState<JobInput[]>(() =>
    PRESETS[0].jobs.map((j) => ({ ...j }))
  );
  const [algo, setAlgo] = useState<AlgoId>("FIFO");
  const [quantum, setQuantum] = useState<number>(2);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [cursorTime, setCursorTime] = useState<number>(30);

  const allResults = useMemo(
    () => ({
      FIFO: computeSchedule(jobs, "FIFO", quantum),
      SJF: computeSchedule(jobs, "SJF", quantum),
      STCF: computeSchedule(jobs, "STCF", quantum),
      RR: computeSchedule(jobs, "RR", quantum),
    }),
    [jobs, quantum]
  );

  const activeResult = allResults[algo];
  const totalTime = activeResult.totalTime;
  const clampedCursor = Math.min(cursorTime, totalTime);

  useEffect(() => {
    if (!isPlaying) return;
    if (clampedCursor >= totalTime) {
      const stopId = window.setTimeout(() => setIsPlaying(false), 0);
      return () => window.clearTimeout(stopId);
    }
    const tickId = window.setTimeout(() => {
      setCursorTime((prev) => Math.min(totalTime, prev + 1));
    }, 260);
    return () => window.clearTimeout(tickId);
  }, [isPlaying, clampedCursor, totalTime]);

  const applyPreset = (preset: PresetDef) => {
    const freshJobs = preset.jobs.map((j) => ({ ...j }));
    setPresetId(preset.id);
    setJobs(freshJobs);
    setIsPlaying(false);
    const nextRes = computeSchedule(freshJobs, algo, quantum);
    setCursorTime(nextRes.totalTime);
  };

  const resetCurrentPreset = () => {
    const found = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];
    applyPreset(found);
  };

  const updateJob = (jobId: string, field: "arrival" | "burst", delta: number) => {
    const updated = jobs.map((j) => {
      if (j.id !== jobId) return j;
      if (field === "arrival") {
        return { ...j, arrival: Math.max(0, Math.min(15, j.arrival + delta)) };
      }
      return { ...j, burst: Math.max(1, Math.min(30, j.burst + delta)) };
    });
    const nextRes = computeSchedule(updated, algo, quantum);
    setJobs(updated);
    setCursorTime(nextRes.totalTime);
    setIsPlaying(false);
  };

  const handleSelectAlgo = (nextAlgo: AlgoId) => {
    setAlgo(nextAlgo);
    setIsPlaying(false);
    setCursorTime(allResults[nextAlgo].totalTime);
  };

  const handlePlayToggle = () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (clampedCursor >= totalTime) {
      setCursorTime(0);
    }
    setIsPlaying(true);
  };

  /* Active running job at cursorTime (interval [cursorTime - 1, cursorTime) or [cursorTime, cursorTime + 1)) */
  const currentRunningSeg = useMemo(() => {
    if (totalTime === 0) return null;
    if (clampedCursor === 0) {
      return activeResult.segments[0] ?? null;
    }
    const probe = clampedCursor === totalTime ? totalTime - 0.01 : clampedCursor;
    return (
      activeResult.segments.find((s) => probe >= s.start && probe < s.end) ??
      activeResult.segments[activeResult.segments.length - 1] ??
      null
    );
  }, [activeResult.segments, clampedCursor, totalTime]);

  /* Smart tick labels to prevent overlap */
  const tickValues = useMemo(() => {
    const raw = new Set<number>([0, totalTime]);
    for (const s of activeResult.segments) {
      raw.add(s.start);
      raw.add(s.end);
    }
    const sorted = Array.from(raw).sort((a, b) => a - b);
    const minChartPx = Math.max(totalTime * 22, 560);
    const filtered: number[] = [];
    for (const val of sorted) {
      if (val === 0 || val === totalTime) {
        filtered.push(val);
        continue;
      }
      const last = filtered[filtered.length - 1];
      const gapPx = ((val - last) / Math.max(1, totalTime)) * minChartPx;
      const tailPx = ((totalTime - val) / Math.max(1, totalTime)) * minChartPx;
      if (gapPx >= 24 && tailPx >= 24) {
        filtered.push(val);
      }
    }
    return filtered;
  }, [activeResult.segments, totalTime]);

  const maxAvgTurnaround = Math.max(
    ...Object.values(allResults).map((r) => r.avgTurnaround),
    1
  );
  const maxAvgResponse = Math.max(
    ...Object.values(allResults).map((r) => r.avgResponse),
    1
  );

  const activePreset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];
  const rrRes = allResults.RR;
  const fifoRes = allResults.FIFO;

  return (
    <div className="space-y-4">
      {/* Presets */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => applyPreset(p)}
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
        <button
          type="button"
          onClick={resetCurrentPreset}
          className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text-muted)] transition hover:text-[var(--text)]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>

      {/* Editable Workload Strip */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--text-muted)]">
          <span className="font-bold uppercase tracking-wider">
            {lang === "bn" ? "কাজের তালিকা (Burst ও Arrival এডিট করো)" : "Workload (Tweak Arrival & Burst)"}
          </span>
          <span>{activePreset.summary[lang]}</span>
        </div>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {jobs.map((job) => {
            const c = JOB_COLORS[job.colorKey];
            return (
              <div
                key={job.id}
                className="flex flex-col gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)]/50 p-2.5 text-xs"
              >
                <div className="flex items-center gap-2 font-bold">
                  <span className={`h-2.5 w-2.5 rounded-full ${c.dot}`} />
                  <span className="font-mono-code">Job {job.id}</span>
                </div>
                <div className="flex items-center justify-between gap-2 font-mono-code text-[11px]">
                  <span className="text-[var(--text-muted)]">Arr</span>
                  <div className="inline-flex items-center gap-1">
                    <button
                      type="button"
                      aria-label={`Decrease arrival for ${job.id}`}
                      onClick={() => updateJob(job.id, "arrival", -1)}
                      disabled={job.arrival <= 0}
                      className="cursor-pointer rounded border border-[var(--border)] bg-[var(--surface)] p-0.5 disabled:opacity-35"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="min-w-[20px] text-center font-bold">{job.arrival}</span>
                    <button
                      type="button"
                      aria-label={`Increase arrival for ${job.id}`}
                      onClick={() => updateJob(job.id, "arrival", 1)}
                      disabled={job.arrival >= 15}
                      className="cursor-pointer rounded border border-[var(--border)] bg-[var(--surface)] p-0.5 disabled:opacity-35"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-2 font-mono-code text-[11px]">
                  <span className="text-[var(--text-muted)]">Burst</span>
                  <div className="inline-flex items-center gap-1">
                    <button
                      type="button"
                      aria-label={`Decrease burst for ${job.id}`}
                      onClick={() => updateJob(job.id, "burst", -1)}
                      disabled={job.burst <= 1}
                      className="cursor-pointer rounded border border-[var(--border)] bg-[var(--surface)] p-0.5 disabled:opacity-35"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="min-w-[20px] text-center font-bold">{job.burst}</span>
                    <button
                      type="button"
                      aria-label={`Increase burst for ${job.id}`}
                      onClick={() => updateJob(job.id, "burst", 1)}
                      disabled={job.burst >= 30}
                      className="cursor-pointer rounded border border-[var(--border)] bg-[var(--surface)] p-0.5 disabled:opacity-35"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Algorithm Selector + RR Quantum Slider */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
        <div className="flex flex-wrap gap-1.5">
          {ALGO_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleSelectAlgo(opt.id)}
              className={`cursor-pointer rounded-lg border px-3 py-1.5 text-left text-xs font-bold transition ${
                algo === opt.id
                  ? "border-blue-600 bg-blue-600 text-white shadow-sm"
                  : "border-[var(--border)] bg-[var(--surface-alt)]/60 text-[var(--text)] hover:border-blue-500/50"
              }`}
            >
              <span>{opt.label}</span>
              <span className={`ml-1.5 text-[10px] font-medium ${algo === opt.id ? "opacity-85" : "text-[var(--text-muted)]"}`}>
                {opt.hint[lang]}
              </span>
            </button>
          ))}
        </div>

        <div
          className={`flex items-center gap-2.5 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)]/50 px-3 py-1.5 transition ${
            algo === "RR" ? "opacity-100" : "opacity-55"
          }`}
        >
          <label htmlFor="rr-quantum" className="font-mono-code text-[11px] font-bold whitespace-nowrap">
            RR Quantum: <span className="text-blue-600 dark:text-blue-400">{quantum}</span>
          </label>
          <input
            id="rr-quantum"
            type="range"
            min={1}
            max={6}
            step={1}
            value={quantum}
            onChange={(e) => {
              const q = Number(e.target.value);
              setQuantum(q);
              setIsPlaying(false);
              const nextRes = computeSchedule(jobs, algo, q);
              setCursorTime(nextRes.totalTime);
            }}
            className="h-1.5 w-24 cursor-pointer accent-blue-600"
          />
        </div>
      </div>

      {/* Gantt Chart Timeline */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Gantt Chart — {algo === "RR" ? `Round Robin (q=${quantum})` : algo}
            </span>
            <span className="rounded-md bg-[var(--surface-alt)] px-2 py-0.5 font-mono-code text-[11px] font-bold">
              t = {clampedCursor} / {totalTime}
            </span>
            {currentRunningSeg && (
              <span
                className={`rounded-md px-2 py-0.5 font-mono-code text-[11px] font-bold ${
                  currentRunningSeg.jobId === "IDLE"
                    ? "bg-slate-500/15 text-slate-600 dark:text-slate-300"
                    : currentRunningSeg.colorKey
                      ? JOB_COLORS[currentRunningSeg.colorKey].badge
                      : ""
                }`}
              >
                {currentRunningSeg.jobId === "IDLE"
                  ? "CPU: IDLE"
                  : `CPU: Job ${currentRunningSeg.jobId}`}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Play or pause timeline"
              onClick={handlePlayToggle}
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-emerald-500/50 bg-emerald-500/15 px-2.5 py-1 text-xs font-bold text-emerald-700 hover:bg-emerald-500/25 dark:text-emerald-300"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {isPlaying ? (lang === "bn" ? "বিরতি" : "Pause") : lang === "bn" ? "চালাও" : "Play"}
            </button>
            <button
              type="button"
              aria-label="Step backward"
              disabled={clampedCursor <= 0}
              onClick={() => {
                setIsPlaying(false);
                setCursorTime((c) => Math.max(0, c - 1));
              }}
              className="cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-1 disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Step forward"
              disabled={clampedCursor >= totalTime}
              onClick={() => {
                setIsPlaying(false);
                setCursorTime((c) => Math.min(totalTime, c + 1));
              }}
              className="cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-1 disabled:opacity-35"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto pb-2">
          <div style={{ minWidth: `${Math.max(totalTime * 22, 560)}px` }}>
            {/* Bar container */}
            <div className="relative flex h-14 w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-alt)]/60">
              {activeResult.segments.map((seg, idx) => {
                const widthPct = ((seg.end - seg.start) / Math.max(1, totalTime)) * 100;
                const isPastOrCurrent =
                  (!isPlaying && clampedCursor === 0) || seg.start < clampedCursor;
                const isCurrent =
                  clampedCursor > 0 &&
                  (clampedCursor === totalTime
                    ? seg === currentRunningSeg
                    : clampedCursor > seg.start && clampedCursor <= seg.end);
                const duration = seg.end - seg.start;

                return (
                  <div
                    key={`${seg.jobId}-${seg.start}-${idx}`}
                    title={`${seg.jobId}: [${seg.start}, ${seg.end}] (dur ${duration})`}
                    style={{ width: `${widthPct}%` }}
                    className={`flex h-full flex-col items-center justify-center border-r font-mono-code text-xs font-bold transition-opacity last:border-r-0 ${
                      seg.jobId === "IDLE"
                        ? "border-dashed border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)]"
                        : seg.colorKey
                          ? JOB_COLORS[seg.colorKey].block
                          : ""
                    } ${isPastOrCurrent ? "opacity-100" : "opacity-30"} ${
                      isCurrent && isPlaying ? "ring-2 ring-inset ring-emerald-500" : ""
                    }`}
                  >
                    <span>{seg.jobId === "IDLE" ? "IDLE" : seg.jobId}</span>
                    {widthPct >= 6 && (
                      <span className="text-[9px] font-medium opacity-75">
                        {duration}u
                      </span>
                    )}
                  </div>
                );
              })}

              {/* Highlight Cursor Line */}
              <motion.div
                animate={{ left: `${(clampedCursor / Math.max(1, totalTime)) * 100}%` }}
                transition={{ duration: isPlaying ? 0.22 : 0.12, ease: "linear" }}
                className="pointer-events-none absolute top-0 bottom-0 z-10 w-0.5 -translate-x-1/2 bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.8)]"
              />
            </div>

            {/* Time ticks */}
            <div className="relative mt-1.5 h-5 w-full font-mono-code text-[10px] text-[var(--text-muted)]">
              {tickValues.map((tv) => {
                const leftPct = (tv / Math.max(1, totalTime)) * 100;
                const align =
                  tv === 0
                    ? "translate-x-0"
                    : tv === totalTime
                      ? "-translate-x-full"
                      : "-translate-x-1/2";
                return (
                  <span
                    key={tv}
                    style={{ left: `${leftPct}%` }}
                    className={`absolute top-0 ${align} flex flex-col items-center`}
                  >
                    <span className="h-1 w-px bg-[var(--border)]" />
                    <span>{tv}</span>
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Live Metrics Table + Summary Cards */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)] lg:col-span-2">
          <table className="w-full text-left font-mono-code text-xs">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--surface-alt)] text-[10px] uppercase text-[var(--text-muted)]">
                <th className="px-3 py-2">Job</th>
                <th className="px-2 py-2 text-right">Arr</th>
                <th className="px-2 py-2 text-right">Burst</th>
                <th className="px-2 py-2 text-right">First</th>
                <th className="px-2 py-2 text-right">Done</th>
                <th className="px-2 py-2 text-right">Turnaround</th>
                <th className="px-3 py-2 text-right">Response</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]/60">
              {activeResult.metrics.map((m) => (
                <tr key={m.id}>
                  <td className="px-3 py-2 font-bold">
                    <span className="inline-flex items-center gap-1.5">
                      <span className={`h-2 w-2 rounded-full ${JOB_COLORS[m.colorKey].dot}`} />
                      {m.id}
                    </span>
                  </td>
                  <td className="px-2 py-2 text-right text-[var(--text-muted)]">{m.arrival}</td>
                  <td className="px-2 py-2 text-right text-[var(--text-muted)]">{m.burst}</td>
                  <td className="px-2 py-2 text-right">{m.firstRun}</td>
                  <td className="px-2 py-2 text-right">{m.completion}</td>
                  <td className="px-2 py-2 text-right font-bold text-blue-600 dark:text-blue-400">
                    {m.turnaround}
                  </td>
                  <td className="px-3 py-2 text-right font-bold text-emerald-600 dark:text-emerald-400">
                    {m.response}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="flex flex-wrap justify-between gap-2 border-t border-[var(--border)] bg-[var(--surface-alt)]/40 px-3 py-2 font-mono-code text-[10px] text-[var(--text-muted)]">
            <span>Turnaround = T_completion − T_arrival</span>
            <span>Response = T_firstRun − T_arrival</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
          <div className="rounded-2xl border border-blue-500/30 bg-blue-500/5 p-3">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-blue-700 dark:text-blue-300">
              <Timer className="h-3.5 w-3.5" />
              {lang === "bn" ? "গড় Turnaround" : "Avg Turnaround"}
            </div>
            <div className="mt-1 font-mono-code text-2xl font-extrabold text-[var(--text)]">
              {fmtNum(activeResult.avgTurnaround)}
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-3">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
              <Gauge className="h-3.5 w-3.5" />
              {lang === "bn" ? "গড় Response" : "Avg Response"}
            </div>
            <div className="mt-1 flex items-baseline justify-between gap-2">
              <span className="font-mono-code text-2xl font-extrabold text-[var(--text)]">
                {fmtNum(activeResult.avgResponse)}
              </span>
              <span className="rounded bg-[var(--surface)] px-1.5 py-0.5 font-mono-code text-[10px] font-semibold text-[var(--text-muted)]">
                {activeResult.contextSwitches} switches
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Side-by-Side Comparison Bar */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold uppercase tracking-wider text-[var(--text-muted)]">
            {lang === "bn"
              ? "৪টি অ্যালগরিদমের পাশাপাশি তুলনা (কম = ভালো)"
              : "Side-by-Side Algorithm Comparison (lower is better)"}
          </span>
          <div className="flex items-center gap-3 text-[11px] font-semibold">
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-sm bg-blue-500" />
              Turnaround
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" />
              Response
            </span>
          </div>
        </div>

        <div className="space-y-3">
          {ALGO_OPTIONS.map((opt) => {
            const res = allResults[opt.id];
            const isSelected = opt.id === algo;
            const ttPct = Math.max(4, (res.avgTurnaround / maxAvgTurnaround) * 100);
            const rtPct = Math.max(4, (res.avgResponse / maxAvgResponse) * 100);

            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleSelectAlgo(opt.id)}
                className={`block w-full cursor-pointer rounded-xl border p-2.5 text-left transition ${
                  isSelected
                    ? "border-blue-500/60 bg-blue-500/5"
                    : "border-[var(--border)] bg-[var(--surface-alt)]/30 hover:border-[var(--text-muted)]/40"
                }`}
              >
                <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono-code font-bold text-[var(--text)]">
                    {opt.id === "RR" ? `RR (q=${quantum})` : opt.label}
                  </span>
                  <span className="font-mono-code text-[10px] text-[var(--text-muted)]">
                    {res.contextSwitches} ctx-sw
                  </span>
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--surface-alt)]">
                      <motion.div
                        initial={false}
                        animate={{ width: `${ttPct}%` }}
                        transition={{ duration: 0.25 }}
                        className="h-full rounded-full bg-blue-500"
                      />
                    </div>
                    <span className="w-10 text-right font-mono-code text-[11px] font-bold text-blue-600 dark:text-blue-400">
                      {fmtNum(res.avgTurnaround)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--surface-alt)]">
                      <motion.div
                        initial={false}
                        animate={{ width: `${rtPct}%` }}
                        transition={{ duration: 0.25 }}
                        className="h-full rounded-full bg-emerald-500"
                      />
                    </div>
                    <span className="w-10 text-right font-mono-code text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                      {fmtNum(res.avgResponse)}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* OSTEP Ch. 7 Bilingual Takeaway */}
      <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/5 px-4 py-3 text-xs leading-relaxed sm:text-sm">
        <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
        <p>
          <RichText
            text={
              rrRes.avgResponse < fifoRes.avgResponse
                ? lang === "bn"
                  ? `**OSTEP Ch. 7 Trade-off:** বর্তমান ওয়ার্কলোডে **Round Robin (q=${quantum})**-এর গড় Response Time **${fmtNum(rrRes.avgResponse)}**, যেখানে FIFO-র **${fmtNum(fifoRes.avgResponse)}**—কারণ RR কাউকে লম্বা লাইনে আটকে রাখে না, ছোট টাইম-স্লাইসে সবাইকে দ্রুত প্রথম সুযোগ দেয়! তবে এর মূল্য হলো **${rrRes.contextSwitches}টি context switch** ও সাধারণত বেশি Turnaround (**${fmtNum(rrRes.avgTurnaround)}** বনাম STCF-এর **${fmtNum(allResults.STCF.avgTurnaround)}**)।`
                  : `**OSTEP Ch. 7 Trade-off:** On this workload, **Round Robin (q=${quantum})** cuts avg Response Time to **${fmtNum(rrRes.avgResponse)}** vs FIFO's **${fmtNum(fifoRes.avgResponse)}** because time slicing lets every job start quickly without waiting behind a convoy. The price is **${rrRes.contextSwitches} context switches** and higher Turnaround (**${fmtNum(rrRes.avgTurnaround)}** vs STCF's **${fmtNum(allResults.STCF.avgTurnaround)}**).`
                : lang === "bn"
                  ? `**OSTEP Ch. 7 Trade-off:** এই ওয়ার্কলোডে **Round Robin (q=${quantum})** ও **FIFO**-র গড় Response Time প্রায় সমান (**${fmtNum(rrRes.avgResponse)}** বনাম **${fmtNum(fifoRes.avgResponse)}**), কারণ Quantum যথেষ্ট বড় অথবা কাজগুলো আলাদা সময়ে এসেছে। কিন্তু ছোট Quantum ও লম্বা প্রথম কাজ দিলে RR দ্রুত Response-এ FIFO-কে হারায়—যদিও তখন **${rrRes.contextSwitches}টি context switch** ও Turnaround বেড়ে যায়।`
                  : `**OSTEP Ch. 7 Trade-off:** With this workload, **Round Robin (q=${quantum})** and **FIFO** have similar avg Response Time (**${fmtNum(rrRes.avgResponse)}** vs **${fmtNum(fifoRes.avgResponse)}**) because arrivals are staggered or the quantum is large. Shrink the quantum or add a long job first to see RR beat FIFO on Response Time at the cost of extra context switches (**${rrRes.contextSwitches}**) and Turnaround.`
            }
          />
        </p>
      </div>
    </div>
  );
}
