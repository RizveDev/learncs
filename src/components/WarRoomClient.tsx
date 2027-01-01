"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Copy,
  FileText,
  Flame,
  Lock,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Terminal,
  Wrench,
  XCircle,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getLessonBySlug } from "@/data/lessons";
import {
  WAR_ROOM_SCENARIOS,
  type WarRoomMetric,
  type WarRoomScenario,
  type WarRoomSeverity,
} from "@/data/warRoom";
import { RichText } from "./RichText";
import { SocraticCoach } from "./SocraticCoach";

type TelemetryTab = "metrics" | "logs" | "trace";

interface StageProgress {
  wrongIndices: number[];
  resolved: boolean;
  revealed: boolean;
  firstTryCorrect: boolean | null;
}

const INITIAL_STAGE_STATE: StageProgress = {
  wrongIndices: [],
  resolved: false,
  revealed: false,
  firstTryCorrect: null,
};

function getSeverityStyle(severity: WarRoomSeverity): {
  pill: string;
  dot: string;
  banner: string;
  icon: string;
} {
  if (severity === "SEV-0") {
    return {
      pill: "bg-rose-600/15 text-rose-700 dark:text-rose-300 border-rose-500/40",
      dot: "bg-rose-500",
      banner: "border-rose-500/35 bg-rose-500/8 dark:bg-rose-500/10",
      icon: "text-rose-600 dark:text-rose-400",
    };
  }
  if (severity === "SEV-1") {
    return {
      pill: "bg-orange-500/15 text-orange-700 dark:text-orange-300 border-orange-500/35",
      dot: "bg-orange-500",
      banner: "border-orange-500/35 bg-orange-500/8 dark:bg-orange-500/10",
      icon: "text-orange-600 dark:text-orange-400",
    };
  }
  return {
    pill: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/35",
    dot: "bg-amber-500",
    banner: "border-amber-500/35 bg-amber-500/8 dark:bg-amber-500/10",
    icon: "text-amber-600 dark:text-amber-400",
  };
}

function getMetricBadgeClass(status: WarRoomMetric["status"]): string {
  if (status === "critical") {
    return "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30";
  }
  if (status === "warn") {
    return "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30";
  }
  return "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30";
}

function getMetricStatusLabel(status: WarRoomMetric["status"]): string {
  if (status === "critical") return "CRITICAL";
  if (status === "warn") return "WARN";
  return "NOMINAL";
}

const OPTION_LETTERS = ["A", "B", "C", "D"] as const;

export function WarRoomClient({ scenario }: { scenario: WarRoomScenario }) {
  const { lang, mounted, completedWarRooms, markWarRoomComplete } = useApp();

  const [telemetryTab, setTelemetryTab] = useState<TelemetryTab>("metrics");
  const [copiedTarget, setCopiedTarget] = useState<"logs" | "trace" | null>(null);
  const [stageState, setStageState] = useState<[StageProgress, StageProgress, StageProgress]>([
    { ...INITIAL_STAGE_STATE },
    { ...INITIAL_STAGE_STATE },
    { ...INITIAL_STAGE_STATE },
  ]);

  const markedRef = useRef(false);

  const sevStyle = getSeverityStyle(scenario.severity);
  const relatedLesson = useMemo(
    () => getLessonBySlug(scenario.relatedLessonSlug),
    [scenario.relatedLessonSlug]
  );

  const nextScenario = useMemo(() => {
    const idx = WAR_ROOM_SCENARIOS.findIndex((item) => item.slug === scenario.slug);
    if (idx === -1) return WAR_ROOM_SCENARIOS[0];
    return WAR_ROOM_SCENARIOS[(idx + 1) % WAR_ROOM_SCENARIOS.length];
  }, [scenario.slug]);

  const allResolved = stageState.every((s) => s.resolved);
  const resolvedCount = stageState.filter((s) => s.resolved).length;
  const firstTryScore = stageState.filter((s) => s.firstTryCorrect === true).length;
  const isAlreadyCompleted = mounted && completedWarRooms.includes(scenario.slug);

  const handleCopy = (target: "logs" | "trace", content: string) => {
    if (typeof navigator === "undefined" || !navigator.clipboard) return;
    void navigator.clipboard.writeText(content).then(() => {
      setCopiedTarget(target);
      window.setTimeout(() => {
        setCopiedTarget((prev) => (prev === target ? null : prev));
      }, 1800);
    });
  };

  const triggerCompleteIfFinished = (nextTuple: [StageProgress, StageProgress, StageProgress]) => {
    if (nextTuple.every((s) => s.resolved) && !markedRef.current) {
      markedRef.current = true;
      markWarRoomComplete(scenario.slug);
    }
  };

  const handleSelectOption = (stageIdx: 0 | 1 | 2, optionIdx: number) => {
    const stage = scenario.stages[stageIdx];
    const current = stageState[stageIdx];
    if (current.resolved) return;

    const isCorrect = optionIdx === stage.correctIndex;
    const isFirstAttempt = current.firstTryCorrect === null;

    const updatedStage: StageProgress = isCorrect
      ? {
          ...current,
          resolved: true,
          firstTryCorrect: isFirstAttempt ? true : current.firstTryCorrect,
        }
      : {
          ...current,
          wrongIndices: current.wrongIndices.includes(optionIdx)
            ? current.wrongIndices
            : [...current.wrongIndices, optionIdx],
          firstTryCorrect: isFirstAttempt ? false : current.firstTryCorrect,
        };

    const nextTuple: [StageProgress, StageProgress, StageProgress] = [
      stageIdx === 0 ? updatedStage : stageState[0],
      stageIdx === 1 ? updatedStage : stageState[1],
      stageIdx === 2 ? updatedStage : stageState[2],
    ];
    setStageState(nextTuple);
    triggerCompleteIfFinished(nextTuple);
  };

  const handleRevealStage = (stageIdx: 0 | 1 | 2) => {
    const current = stageState[stageIdx];
    if (current.resolved) return;

    const updatedStage: StageProgress = {
      ...current,
      resolved: true,
      revealed: true,
      firstTryCorrect: current.firstTryCorrect ?? false,
    };

    const nextTuple: [StageProgress, StageProgress, StageProgress] = [
      stageIdx === 0 ? updatedStage : stageState[0],
      stageIdx === 1 ? updatedStage : stageState[1],
      stageIdx === 2 ? updatedStage : stageState[2],
    ];
    setStageState(nextTuple);
    triggerCompleteIfFinished(nextTuple);
  };

  const handleReset = () => {
    markedRef.current = false;
    setStageState([
      { ...INITIAL_STAGE_STATE },
      { ...INITIAL_STAGE_STATE },
      { ...INITIAL_STAGE_STATE },
    ]);
  };

  return (
    <div className="mx-auto w-full max-w-full px-4 py-7 sm:px-6 lg:px-8 space-y-7">
      {/* Breadcrumb + Top Back Nav */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--text-muted)]"
      >
        <ol className="flex flex-wrap items-center gap-1.5 font-medium">
          <li>
            <Link
              href="/practice"
              className="hover:text-[var(--text)] transition-colors"
            >
              {lang === "bn" ? "প্র্যাকটিস" : "Practice"}
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="h-3.5 w-3.5 opacity-60" />
          </li>
          <li>
            <Link
              href="/practice?mode=principal"
              className="hover:text-[var(--text)] transition-colors"
            >
              {lang === "bn" ? "প্রিন্সিপাল War-Room" : "Principal War-Room"}
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="h-3.5 w-3.5 opacity-60" />
          </li>
          <li className="font-mono-code font-bold text-[var(--text)]">{scenario.code}</li>
        </ol>

        <Link
          href="/practice?mode=principal"
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-semibold text-[var(--text)] hover:border-emerald-500/40 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {lang === "bn" ? "সব War-Room" : "All War-Rooms"}
        </Link>
      </nav>

      {/* Incident Header Card */}
      <header className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1 font-mono-code text-xs font-bold text-[var(--text)]">
            <AlertOctagon className="h-3.5 w-3.5 text-rose-500" />
            {scenario.code}
          </span>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono-code text-xs font-bold tracking-wide ${sevStyle.pill}`}
          >
            <span className={`h-2 w-2 rounded-full ${sevStyle.dot}`} />
            {scenario.severity}
          </span>

          <span className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-0.5 text-xs font-semibold text-[var(--text-muted)]">
            {scenario.domain}
          </span>

          <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-muted)]">
            <Clock className="h-3.5 w-3.5" />
            {scenario.estimatedMinutes} {lang === "bn" ? "মিনিট" : "min"}
          </span>

          {(isAlreadyCompleted || allResolved) && (
            <span className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-3 py-0.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {lang === "bn" ? "সমাধান সম্পন্ন" : "Incident Resolved"}
            </span>
          )}
        </div>

        <div className="space-y-2.5">
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[var(--text)] leading-snug">
            <RichText text={scenario.title[lang]} />
          </h1>
          <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--text-muted)]">
            <RichText text={scenario.alertSummary[lang]} />
          </p>
        </div>

        {/* Blast Radius Banner */}
        <div
          className={`flex items-start gap-3 rounded-xl border p-3.5 sm:p-4 ${sevStyle.banner}`}
        >
          <Flame className={`h-5 w-5 shrink-0 mt-0.5 ${sevStyle.icon}`} />
          <div className="space-y-0.5 text-xs sm:text-sm leading-relaxed text-[var(--text)]">
            <div className="font-mono-code text-[11px] font-bold uppercase tracking-wider opacity-80">
              {lang === "bn" ? "সক্রিয় ব্লাস্ট রেডিয়াস" : "Active Blast Radius"}
            </div>
            <div>
              <RichText text={scenario.blastRadius[lang]} />
            </div>
          </div>
        </div>
      </header>

      {/* Live Telemetry Console */}
      <section
        aria-label="Live Telemetry Console"
        className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden shadow-sm"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface-alt)] px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-2.5 w-2.5 rounded-full bg-rose-500 animate-pulse" />
            <span className="font-mono-code text-xs font-bold uppercase tracking-wider text-[var(--text)]">
              {lang === "bn" ? "লাইভ টেলিমেট্রি কনসোল" : "Live Telemetry Console"}
            </span>
            <span className="hidden sm:inline-block font-mono-code text-[11px] text-[var(--text-muted)]">
              · {scenario.code}
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Telemetry views"
            className="inline-flex items-center rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={telemetryTab === "metrics"}
              onClick={() => setTelemetryTab("metrics")}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                telemetryTab === "metrics"
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              <Activity className="h-3.5 w-3.5" />
              {lang === "bn" ? "মেট্রিক্স" : "Metrics"}
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={telemetryTab === "logs"}
              onClick={() => setTelemetryTab("logs")}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                telemetryTab === "logs"
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              <Terminal className="h-3.5 w-3.5" />
              {lang === "bn" ? "লগস" : "Logs"}
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={telemetryTab === "trace"}
              onClick={() => setTelemetryTab("trace")}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                telemetryTab === "trace"
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              {lang === "bn" ? "ট্রেস / SQL" : "Trace / SQL"}
            </button>
          </div>
        </div>

        {/* Tab Body */}
        <div className="p-4 sm:p-5">
          {telemetryTab === "metrics" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {scenario.telemetry.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface-alt)]/60 p-3.5 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-medium text-[var(--text-muted)] leading-snug">
                      {metric.label}
                    </span>
                    <span
                      className={`shrink-0 rounded-md border px-1.5 py-0.5 font-mono-code text-[10px] font-bold tracking-wider ${getMetricBadgeClass(
                        metric.status
                      )}`}
                    >
                      {getMetricStatusLabel(metric.status)}
                    </span>
                  </div>
                  <div className="font-mono-code text-lg font-extrabold tracking-tight text-[var(--text)]">
                    {metric.value}
                  </div>
                  <div className="font-mono-code text-[11px] text-[var(--text-muted)]">
                    {metric.delta}
                  </div>
                </div>
              ))}
            </div>
          )}

          {telemetryTab === "logs" && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-code text-xs text-[var(--text-muted)]">
                  prod-telemetry.log
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy("logs", scenario.telemetry.logs)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1 text-xs font-semibold text-[var(--text)] hover:border-emerald-500/40 transition-colors cursor-pointer"
                >
                  {copiedTarget === "logs" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      {lang === "bn" ? "কপি হয়েছে" : "Copied"}
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      {lang === "bn" ? "কপি লগ" : "Copy Logs"}
                    </>
                  )}
                </button>
              </div>
              <pre className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono-code text-xs leading-relaxed text-slate-100">
                <code>{scenario.telemetry.logs}</code>
              </pre>
            </div>
          )}

          {telemetryTab === "trace" && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-code text-xs text-[var(--text-muted)]">
                  incident-trace.txt
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy("trace", scenario.telemetry.trace)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1 text-xs font-semibold text-[var(--text)] hover:border-emerald-500/40 transition-colors cursor-pointer"
                >
                  {copiedTarget === "trace" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      {lang === "bn" ? "কপি হয়েছে" : "Copied"}
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      {lang === "bn" ? "কপি ট্রেস" : "Copy Trace"}
                    </>
                  )}
                </button>
              </div>
              <pre className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono-code text-xs leading-relaxed text-emerald-100">
                <code>{scenario.telemetry.trace}</code>
              </pre>
            </div>
          )}
        </div>
      </section>

      {/* 3-Stage Incident Command Stepper */}
      <section aria-label="3-Stage Incident Decision Console" className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Wrench className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            <h2 className="text-lg font-extrabold tracking-tight text-[var(--text)]">
              {lang === "bn"
                ? "ইনসিডেন্ট কমান্ড কনসোল (৩ ধাপ)"
                : "Incident Command Console (3 Stages)"}
            </h2>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-muted)]">
            <span className="font-mono-code">
              {resolvedCount}/3 {lang === "bn" ? "ধাপ সম্পন্ন" : "Stages Resolved"}
            </span>
            {resolvedCount > 0 && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text)] hover:border-emerald-500/40 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                {lang === "bn" ? "আবার খেলো" : "Reset"}
              </button>
            )}
          </div>
        </div>

        {/* Progress Bar Pills */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {scenario.stages.map((stage, idx) => {
            const st = stageState[idx];
            const unlocked = idx === 0 || stageState[idx - 1].resolved;
            return (
              <div
                key={stage.id}
                className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-colors ${
                  st.resolved
                    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                    : unlocked
                      ? "border-blue-500/40 bg-blue-500/10 text-blue-700 dark:text-blue-300"
                      : "border-[var(--border)] bg-[var(--surface-alt)]/50 text-[var(--text-muted)] opacity-70"
                }`}
              >
                {st.resolved ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                ) : unlocked ? (
                  <Sparkles className="h-4 w-4 shrink-0 text-blue-500" />
                ) : (
                  <Lock className="h-3.5 w-3.5 shrink-0" />
                )}
                <span className="truncate">{stage.phaseLabel[lang]}</span>
              </div>
            );
          })}
        </div>

        {/* Stages Stack */}
        <div className="space-y-5">
          {scenario.stages.map((stage, rawIdx) => {
            const idx = rawIdx as 0 | 1 | 2;
            const st = stageState[idx];
            const unlocked = idx === 0 || stageState[idx - 1].resolved;

            if (!unlocked) {
              return (
                <div
                  key={stage.id}
                  className="rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface-alt)]/40 p-5 flex items-center justify-between gap-3 text-sm text-[var(--text-muted)]"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)]">
                      <Lock className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="font-bold text-[var(--text)]/70">
                        {stage.phaseLabel[lang]}
                      </div>
                      <div className="text-xs">
                        {lang === "bn"
                          ? `আগের ধাপ (${idx}) সমাধান করলে এই ধাপ আনলক হবে।`
                          : `Complete Stage ${idx} to unlock this command phase.`}
                      </div>
                    </div>
                  </div>
                </div>
              );
            }

            const hasWrongAttempt = st.wrongIndices.length > 0;

            return (
              <div
                key={stage.id}
                className={`rounded-2xl border bg-[var(--surface)] p-5 sm:p-6 shadow-sm space-y-4 transition-colors ${
                  st.resolved ? "border-emerald-500/35" : "border-[var(--border)]"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono-code text-[11px] font-bold uppercase tracking-wider ${
                      st.resolved
                        ? "border-emerald-500/35 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                        : "border-blue-500/35 bg-blue-500/15 text-blue-700 dark:text-blue-300"
                    }`}
                  >
                    {st.resolved ? (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    ) : (
                      <ShieldAlert className="h-3.5 w-3.5" />
                    )}
                    {stage.phaseLabel[lang]}
                  </span>

                  {st.resolved && (
                    <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                      {st.firstTryCorrect
                        ? lang === "bn"
                          ? "প্রথম চেষ্টায় প্রিন্সিপাল কল ✓"
                          : "First-Try Principal Call ✓"
                        : st.revealed
                          ? lang === "bn"
                            ? "প্রিন্সিপাল সমাধান দেখা হয়েছে"
                            : "Principal Call Reviewed"
                          : lang === "bn"
                            ? "রিকভার করা হয়েছে ✓"
                            : "Recovered ✓"}
                    </span>
                  )}
                </div>

                <p className="text-sm sm:text-base font-bold text-[var(--text)] leading-relaxed">
                  <RichText text={stage.prompt[lang]} />
                </p>

                {/* Options */}
                <div className="space-y-2.5">
                  {stage.options.map((option, optIdx) => {
                    const isCorrectOpt = optIdx === stage.correctIndex;
                    const wasPickedWrong = st.wrongIndices.includes(optIdx);

                    let cardCls =
                      "border-[var(--border)] bg-[var(--surface-alt)]/40 hover:border-emerald-500/45 hover:bg-[var(--surface-alt)] text-[var(--text)]";
                    if (st.resolved && isCorrectOpt) {
                      cardCls =
                        "border-emerald-500/60 bg-emerald-500/10 text-[var(--text)] ring-1 ring-emerald-500/30";
                    } else if (wasPickedWrong) {
                      cardCls =
                        "border-rose-500/50 bg-rose-500/10 text-[var(--text)] opacity-90";
                    } else if (st.resolved) {
                      cardCls =
                        "border-[var(--border)] bg-[var(--surface-alt)]/25 text-[var(--text-muted)] opacity-60";
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={st.resolved || wasPickedWrong}
                        onClick={() => handleSelectOption(idx, optIdx)}
                        className={`w-full text-left rounded-xl border p-3.5 sm:p-4 transition-all flex items-start gap-3 ${cardCls} ${
                          st.resolved || wasPickedWrong ? "cursor-default" : "cursor-pointer"
                        }`}
                      >
                        <span
                          className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border font-mono-code text-xs font-bold ${
                            st.resolved && isCorrectOpt
                              ? "border-emerald-500 bg-emerald-600 text-white"
                              : wasPickedWrong
                                ? "border-rose-500 bg-rose-600 text-white"
                                : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]"
                          }`}
                        >
                          {OPTION_LETTERS[optIdx]}
                        </span>

                        <span className="flex-1 text-xs sm:text-sm leading-relaxed">
                          <RichText text={option[lang]} />
                        </span>

                        {st.resolved && isCorrectOpt && (
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500 mt-0.5" />
                        )}
                        {wasPickedWrong && (
                          <XCircle className="h-5 w-5 shrink-0 text-rose-500 mt-0.5" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Wrong Consequence Callout */}
                {hasWrongAttempt && !st.resolved && (
                  <div className="rounded-xl border border-rose-500/35 bg-rose-500/10 p-4 space-y-3">
                    <div className="flex items-start gap-2.5">
                      <AlertTriangle className="h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400 mt-0.5" />
                      <div className="space-y-1 text-xs sm:text-sm leading-relaxed text-[var(--text)]">
                        <div className="font-bold text-rose-700 dark:text-rose-300">
                          {lang === "bn"
                            ? "প্রোডাকশন ইম্প্যাক্ট (ভুল সিদ্ধান্তের পরিণতি)"
                            : "Production Consequence (Why That Call Backfired)"}
                        </div>
                        <div>
                          <RichText text={stage.wrongConsequence[lang]} />
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <span className="text-xs text-[var(--text-muted)]">
                        {lang === "bn"
                          ? "টেলিমেট্রি আবার দেখে সঠিক প্রিন্সিপাল সিদ্ধান্তটি বেছে নাও:"
                          : "Re-check telemetry and pick another decision, or reveal the Principal call:"}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRevealStage(idx)}
                        className="inline-flex items-center gap-1 rounded-lg border border-rose-500/35 bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text)] hover:border-emerald-500/45 transition-colors cursor-pointer"
                      >
                        {lang === "bn" ? "সঠিক সিদ্ধান্ত দেখো ও এগোও" : "Reveal Principal Call & Continue"}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Principal Explanation once Resolved */}
                {st.resolved && (
                  <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4 flex items-start gap-3">
                    <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5" />
                    <div className="space-y-1 text-xs sm:text-sm leading-relaxed text-[var(--text)]">
                      <div className="font-bold text-emerald-700 dark:text-emerald-300">
                        {lang === "bn"
                          ? "প্রিন্সিপাল ইঞ্জিনিয়ারিং বিশ্লেষণ"
                          : "Principal Engineering Analysis"}
                      </div>
                      <div>
                        <RichText text={stage.explanation[lang]} />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Blameless Postmortem & Action Items (Unlocked after Stage 3) */}
      {allResolved && (
        <section
          aria-label="Blameless Postmortem"
          className="rounded-2xl border-2 border-emerald-500/40 bg-[var(--surface)] p-5 sm:p-7 shadow-md space-y-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-3 py-0.5 font-mono-code text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                {lang === "bn"
                  ? "ব্লেমলেস পোস্টমর্টেম আনলক হয়েছে"
                  : "Blameless Postmortem Unlocked"}
              </div>
              <h2 className="text-xl font-extrabold tracking-tight text-[var(--text)]">
                {scenario.code} ·{" "}
                {lang === "bn"
                  ? "ইনসিডেন্ট ডিব্রিফ ও অ্যাকশন আইটেম"
                  : "Incident Debrief & Action Items"}
              </h2>
            </div>

            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-4 py-2.5 text-right">
              <div className="font-mono-code text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                {lang === "bn" ? "ফার্স্ট-ট্রাই একুরেসি" : "First-Try Accuracy"}
              </div>
              <div className="font-mono-code text-lg font-extrabold text-emerald-600 dark:text-emerald-400">
                {firstTryScore} / 3
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="space-y-1.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              {lang === "bn" ? "এক্সিকিউটিভ সামারি" : "Executive Summary"}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--text)]">
              <RichText text={scenario.postmortem.summary[lang]} />
            </p>
          </div>

          {/* Action Items */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              {lang === "bn"
                ? "প্রোডাকশন অ্যাকশন আইটেম (P0/P1)"
                : "Production Action Items (P0/P1)"}
            </h3>
            <ul className="space-y-2">
              {scenario.postmortem.actionItems.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)]/50 px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed text-[var(--text)]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500 mt-0.5" />
                  <span>
                    <RichText text={item[lang]} />
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Principal Takeaway */}
          <div className="rounded-xl border border-violet-500/35 bg-violet-500/10 p-4 space-y-1">
            <div className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-violet-700 dark:text-violet-300">
              {lang === "bn" ? "প্রিন্সিপাল টেকঅ্যাওয়ে" : "Principal Takeaway"}
            </div>
            <p className="text-sm font-semibold leading-relaxed text-[var(--text)]">
              <RichText text={scenario.postmortem.principalTakeaway[lang]} />
            </p>
          </div>

          {/* Deep-Dive Lesson + Navigation CTAs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <Link
              href={`/lessons/${scenario.relatedLessonSlug}`}
              className="group flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)]/60 p-4 hover:border-emerald-500/50 transition-colors"
            >
              <div className="flex items-start gap-3 min-w-0">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                  <BookOpen className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    {lang === "bn" ? "রিলেটেড ডিপ-ডাইভ লেসন" : "Related Deep-Dive Lesson"}
                  </div>
                  <div className="text-sm font-bold text-[var(--text)] truncate group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                    {relatedLesson ? relatedLesson.title[lang] : scenario.relatedLessonSlug}
                  </div>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] group-hover:translate-x-0.5 group-hover:text-emerald-500 transition-all" />
            </Link>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2.5">
              <Link
                href="/war-room"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-xs sm:text-sm font-bold text-[var(--text)] hover:border-emerald-500/45 transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                {lang === "bn" ? "War-Room হাব" : "Back to War-Rooms"}
              </Link>

              {nextScenario && nextScenario.slug !== scenario.slug && (
                <Link
                  href={`/war-room/${nextScenario.slug}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-3 text-xs sm:text-sm font-bold text-white shadow-xs transition-colors"
                >
                  {lang === "bn" ? `পরবর্তী: ${nextScenario.code}` : `Next: ${nextScenario.code}`}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          </div>
        </section>
      )}

      <SocraticCoach
        contextType="war-room"
        contextTitle={scenario.title[lang]}
        contextSummary={scenario.alertSummary[lang]}
      />
    </div>
  );
}
