"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { javascript } from "@codemirror/lang-javascript";
import { cpp } from "@codemirror/lang-cpp";
import { rust } from "@codemirror/lang-rust";
import { oneDark } from "@codemirror/theme-one-dark";
import { Highlight, themes } from "prism-react-renderer";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Code2,
  Copy,
  FileText,
  FlaskConical,
  Layers,
  Lightbulb,
  Loader2,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Scale,
  Send,
  Server,
  ShieldAlert,
  Shuffle,
  StickyNote,
  Terminal,
  XCircle,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { ALL_PROBLEMS } from "@/data/problems";
import { DSA_PATTERNS } from "@/data/problems/patterns";
import { runJsTests, type JudgeRunResponse } from "@/lib/jsRunner";
import type {
  DsaProblem,
  ProblemApproach,
  ProblemDifficulty,
  ProblemLang,
} from "@/types/content";
import { RichText } from "./RichText";
import { PracticeLoopBar } from "./PracticeLoopBar";
import { AiTeacherPromptCard } from "./AiTeacherPromptCard";

type LeftTab = "description" | "study" | "complexity" | "pitfalls" | "notes";
type DrawerTab = "cases" | "result";
type MobilePane = "left" | "editor" | "tests";

interface JudgeCapabilities {
  localCompiler: boolean;
  judge0: boolean;
  availableLangs: ProblemLang[];
}

interface RemoteJudgeResult {
  ok: boolean;
  mode?: "local" | "judge0";
  status?: string;
  stdout?: string;
  stderr?: string;
  compileOutput?: string;
  timeMs?: number;
  exitCode?: number | null;
  error?: string;
  message?: { bn: string; en: string };
}

const CodeMirror = dynamic(() => import("@uiw/react-codemirror"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-[var(--surface-alt)] font-mono-code text-xs text-[var(--text-muted)]">
      Loading IDE editor...
    </div>
  ),
});

const REMOTE_JUDGE_TIMEOUT_MS = 30000;

const LANG_META: { id: ProblemLang; label: string; short: string; prism: string }[] = [
  { id: "js", label: "JavaScript", short: "JS", prism: "javascript" },
  { id: "csharp", label: "C#", short: "C#", prism: "csharp" },
  { id: "c", label: "C", short: "C", prism: "c" },
  { id: "rust", label: "Rust", short: "Rust", prism: "rust" },
];

const PATTERN_MAP = new Map(DSA_PATTERNS.map((p) => [p.id, p]));

function getDiffLabel(diff: ProblemDifficulty, lang: "bn" | "en"): string {
  if (lang === "en") return diff;
  if (diff === "Easy") return "সহজ";
  if (diff === "Medium") return "মাঝারি";
  return "কঠিন";
}

function getApproachBadgeLabel(badge: ProblemApproach["badge"], lang: "bn" | "en"): string {
  if (lang === "en") return badge;
  if (badge === "Optimal") return "অপ্টিমাল";
  if (badge === "Better") return "উন্নত";
  return "ব্রুট ফোর্স";
}

function getDiffBadgeClass(diff: ProblemDifficulty): string {
  if (diff === "Easy") {
    return "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30";
  }
  if (diff === "Medium") {
    return "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30";
  }
  return "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30";
}

function getRatingBadgeClass(rating: number): string {
  if (rating < 1000) return "bg-slate-500/15 text-slate-700 dark:text-slate-300 border-slate-500/30";
  if (rating < 1200) return "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30";
  if (rating < 1400) return "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/30";
  if (rating < 1600) return "bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30";
  if (rating < 1900) return "bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30";
  return "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30";
}

function getApproachBadgeClass(badge: ProblemApproach["badge"]): string {
  if (badge === "Optimal") {
    return "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30";
  }
  if (badge === "Better") {
    return "bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30";
  }
  return "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30";
}

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function ProblemSolverClient({
  problem,
  prev,
  next,
}: {
  problem: DsaProblem;
  prev: DsaProblem | null;
  next: DsaProblem | null;
}) {
  const router = useRouter();
  const {
    lang,
    theme,
    mounted,
    solvedProblems,
    bookmarkedProblems,
    problemNotes,
    toggleProblemSolved,
    toggleProblemBookmark,
    saveProblemNote,
    recordActiveRep,
  } = useApp();

  // Pane tabs
  const [leftTab, setLeftTab] = useState<LeftTab>("description");
  const [drawerTab, setDrawerTab] = useState<DrawerTab>("cases");
  const [mobilePane, setMobilePane] = useState<MobilePane>("left");
  const [rebuildMode, setRebuildMode] = useState(false);
  const [rebuildDoneMsg, setRebuildDoneMsg] = useState(false);
  const [pendingLoad, setPendingLoad] = useState<{ lang: ProblemLang; code: string } | null>(null);

  // Resizable split panes (desktop)
  const workspaceRef = useRef<HTMLDivElement | null>(null);
  const rightPaneRef = useRef<HTMLDivElement | null>(null);
  const [leftPct, setLeftPct] = useState(50);
  const [editorPct, setEditorPct] = useState(62);
  const [dragging, setDragging] = useState<"vertical" | "horizontal" | null>(null);

  // Hints & Study accordion state
  const [openHints, setOpenHints] = useState<Record<number, boolean>>({});
  const [openApproaches, setOpenApproaches] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    problem.approaches.forEach((a, idx) => {
      initial[a.id] = a.badge === "Optimal" || idx === problem.approaches.length - 1;
    });
    return initial;
  });
  const [studyLangs, setStudyLangs] = useState<Record<string, ProblemLang>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Code editor state
  const [editorLang, setEditorLang] = useState<ProblemLang>("js");
  const [codeByLang, setCodeByLang] = useState<Record<ProblemLang, string>>(() => ({
    js: problem.starterCode.js,
    csharp: problem.starterCode.csharp,
    c: problem.starterCode.c,
    rust: problem.starterCode.rust,
  }));
  const [editorFullscreen, setEditorFullscreen] = useState(false);
  const [customStdin, setCustomStdin] = useState("");

  // Judge capabilities & execution state
  const [capabilities, setCapabilities] = useState<JudgeCapabilities>({
    localCompiler: false,
    judge0: false,
    availableLangs: ["js"],
  });
  const [running, setRunning] = useState(false);
  const [jsResult, setJsResult] = useState<JudgeRunResponse | null>(null);
  const [remoteResult, setRemoteResult] = useState<RemoteJudgeResult | null>(null);
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);

  // Stopwatch timer
  const [elapsed, setElapsed] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);

  // Notes auto-save debounce feedback
  const [noteSavedFlash, setNoteSavedFlash] = useState(false);
  const savedNoteValue = mounted ? problemNotes[problem.slug] ?? "" : "";

  const isSolved = mounted && solvedProblems.includes(problem.slug);
  const isSaved = mounted && bookmarkedProblems.includes(problem.slug);
  const patternMeta = PATTERN_MAP.get(problem.patternId);

  const currentCode = codeByLang[editorLang];
  const lineCount = useMemo(() => Math.max(1, currentCode.split("\n").length), [currentCode]);
  const editorExtensions = useMemo(() => {
    if (editorLang === "js") return [javascript({ jsx: false })];
    if (editorLang === "rust") return [rust()];
    return [cpp()];
  }, [editorLang]);
  const isDarkTheme = theme === "dark";

  // Fetch /api/judge capabilities once
  useEffect(() => {
    let active = true;
    fetch("/api/judge")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: JudgeCapabilities | null) => {
        if (active && data && Array.isArray(data.availableLangs)) {
          setCapabilities(data);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  // Stopwatch interval
  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  // Resizable splitter drag handling (desktop)
  useEffect(() => {
    if (!dragging) return;
    const prevCursor = document.body.style.cursor;
    const prevSelect = document.body.style.userSelect;
    document.body.style.cursor = dragging === "vertical" ? "col-resize" : "row-resize";
    document.body.style.userSelect = "none";

    const handleMove = (e: PointerEvent) => {
      if (dragging === "vertical" && workspaceRef.current) {
        const rect = workspaceRef.current.getBoundingClientRect();
        if (rect.width > 0) {
          const pct = ((e.clientX - rect.left) / rect.width) * 100;
          setLeftPct(Math.min(72, Math.max(28, pct)));
        }
      } else if (dragging === "horizontal" && rightPaneRef.current) {
        const rect = rightPaneRef.current.getBoundingClientRect();
        if (rect.height > 0) {
          const pct = ((e.clientY - rect.top) / rect.height) * 100;
          setEditorPct(Math.min(82, Math.max(24, pct)));
        }
      }
    };

    const handleUp = () => setDragging(null);

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleUp);
    window.addEventListener("pointercancel", handleUp);
    return () => {
      document.body.style.cursor = prevCursor;
      document.body.style.userSelect = prevSelect;
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
      window.removeEventListener("pointercancel", handleUp);
    };
  }, [dragging]);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prevId) => (prevId === id ? null : prevId)), 1500);
    } catch {}
  };

  const handleResetStarter = () => {
    setCodeByLang((prevMap) => ({
      ...prevMap,
      [editorLang]: problem.starterCode[editorLang],
    }));
  };

  const handleLoadIntoEditor = (targetLang: ProblemLang, code: string, bypassGuard = false) => {
    if (!bypassGuard) {
      setPendingLoad({ lang: targetLang, code });
      return;
    }
    setPendingLoad(null);
    setEditorLang(targetLang);
    setCodeByLang((prevMap) => ({ ...prevMap, [targetLang]: code }));
    setMobilePane("editor");
  };

  const handleStartRebuild = () => {
    setRebuildMode(true);
    setRebuildDoneMsg(false);
    setCodeByLang((prevMap) => ({
      ...prevMap,
      [editorLang]: problem.starterCode[editorLang],
    }));
    setLeftTab("description");
    setElapsed(0);
    setTimerRunning(true);
    setMobilePane("editor");
  };

  const handleRandomProblem = () => {
    const others = ALL_PROBLEMS.filter((p) => p.slug !== problem.slug);
    const unsolved = others.filter((p) => !(mounted && solvedProblems.includes(p.slug)));
    const pool = unsolved.length > 0 ? unsolved : others;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (pick) router.push(`/practice/${pick.slug}`);
  };

  const handleRunTests = async () => {
    if (editorFullscreen) {
      setEditorFullscreen(false);
    }
    setRunning(true);
    setDrawerTab("result");
    setMobilePane("tests");
    if (editorLang === "js") {
      setRemoteResult(null);
      try {
        const res = await runJsTests(codeByLang.js, problem.entryFn, problem.testCases, 2000);
        setJsResult(res);
        if (res.fatalError) {
          setDrawerTab("result");
          setMobilePane("tests");
        }
        if (res.ok && res.totalCount > 0 && res.passedCount === res.totalCount) {
          toggleProblemSolved(problem.slug, true);
          if (rebuildMode) {
            recordActiveRep("rebuild");
            setRebuildMode(false);
            setRebuildDoneMsg(true);
          } else {
            recordActiveRep("build");
          }
        }
      } catch (err) {
        setDrawerTab("result");
        setMobilePane("tests");
        setJsResult({
          ok: false,
          results: [],
          passedCount: 0,
          totalCount: problem.testCases.length,
          fatalError: err instanceof Error ? err.message : String(err),
        });
      } finally {
        setRunning(false);
      }
    } else {
      setJsResult(null);
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), REMOTE_JUDGE_TIMEOUT_MS);
      try {
        const response = await fetch("/api/judge", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            lang: editorLang,
            code: codeByLang[editorLang],
            stdin: customStdin,
          }),
        });
        const data = (await response.json()) as RemoteJudgeResult;
        setDrawerTab("result");
        setMobilePane("tests");
        if (!response.ok) {
          setRemoteResult({
            ok: false,
            status: data.status,
            error: data.error ?? `HTTP ${response.status}`,
            message: data.message,
            stderr: data.stderr,
            compileOutput: data.compileOutput,
          });
        } else {
          setRemoteResult({ ...data, ok: data.ok !== false });
        }
      } catch (err) {
        const isAbort = err instanceof Error && err.name === "AbortError";
        setDrawerTab("result");
        setMobilePane("tests");
        setRemoteResult({
          ok: false,
          status: isAbort ? "Request Timeout" : "Network Error",
          error: isAbort
            ? `Compiler request timed out after ${REMOTE_JUDGE_TIMEOUT_MS / 1000}s.`
            : err instanceof Error
              ? err.message
              : "Network error calling /api/judge",
        });
      } finally {
        window.clearTimeout(timeoutId);
        setRunning(false);
      }
    }
  };

  const handleNoteChange = (val: string) => {
    saveProblemNote(problem.slug, val);
    setNoteSavedFlash(true);
    setTimeout(() => setNoteSavedFlash(false), 1200);
  };

  const renderJudgeBadge = () => {
    if (editorLang === "js") {
      return (
        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          {lang === "bn" ? "ব্রাউজার স্যান্ডবক্স" : "Browser Sandbox"}
        </span>
      );
    }
    if (capabilities.judge0) {
      return (
        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
          <Server className="h-3 w-3" />
          {lang === "bn" ? "Judge0 ক্লাউড" : "Judge0 Cloud"}
        </span>
      );
    }
    if (capabilities.localCompiler) {
      return (
        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
          <Terminal className="h-3 w-3" />
          {lang === "bn" ? "লোকাল কম্পাইলার" : "Local Compiler"}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/15 px-2 py-0.5 text-[10px] font-bold text-amber-700 dark:text-amber-300">
        <ShieldAlert className="h-3 w-3" />
        {lang === "bn" ? "API নিষ্ক্রিয়" : "API Disabled"}
      </span>
    );
  };

  const leftTabs: { id: LeftTab; icon: React.ElementType; bn: string; en: string }[] = [
    { id: "description", icon: FileText, bn: "বিবরণ", en: "Description" },
    { id: "study", icon: Lightbulb, bn: "স্টাডি", en: "Study" },
    { id: "complexity", icon: Scale, bn: "কমপ্লেক্সিটি", en: "Complexity" },
    { id: "pitfalls", icon: AlertTriangle, bn: "ফাঁদ", en: "Pitfalls" },
    { id: "notes", icon: StickyNote, bn: "নোট", en: "Notes" },
  ];

  const activeSample = problem.testCases[activeCaseIdx] ?? problem.testCases[0];

  return (
    <div className="flex flex-col bg-[var(--bg)] lg:h-[calc(100vh-3.5rem)] lg:overflow-hidden">
      {/* =========================================
          TOP SOLVER BAR (Compact 40px-44px LeetCode Chrome)
         ========================================= */}
      <header className="flex min-h-[42px] flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 sm:px-3 lg:h-11 lg:flex-nowrap lg:py-0 shrink-0">
        {/* Left: Back + Prev/Next/Random + Problem Title */}
        <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
          <Link
            href="/practice"
            title={lang === "bn" ? "অ্যারেনায় ফিরে যাও" : "Back to Arena"}
            aria-label={lang === "bn" ? "অ্যারেনায় ফিরে যাও" : "Back to Arena"}
            className="inline-flex h-7 items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface-alt)] px-2 text-xs font-semibold text-[var(--text-muted)] transition hover:border-emerald-500/40 hover:text-[var(--text)] shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden md:inline">{lang === "bn" ? "অ্যারেনা" : "Arena"}</span>
          </Link>

          <div className="inline-flex h-7 items-center rounded-md border border-[var(--border)] bg-[var(--surface-alt)] shrink-0">
            {prev ? (
              <Link
                href={`/practice/${prev.slug}`}
                title={`#${prev.number} ${prev.title[lang]}`}
                aria-label={lang === "bn" ? "পূর্ববর্তী প্রবলেম" : "Previous problem"}
                className="flex h-full items-center px-1.5 text-[var(--text-muted)] transition hover:text-[var(--text)]"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </Link>
            ) : (
              <span className="flex h-full items-center px-1.5 text-[var(--text-muted)]/30">
                <ChevronLeft className="h-3.5 w-3.5" />
              </span>
            )}
            <span className="h-3.5 w-px bg-[var(--border)]" />
            {next ? (
              <Link
                href={`/practice/${next.slug}`}
                title={`#${next.number} ${next.title[lang]}`}
                aria-label={lang === "bn" ? "পরবর্তী প্রবলেম" : "Next problem"}
                className="flex h-full items-center px-1.5 text-[var(--text-muted)] transition hover:text-[var(--text)]"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            ) : (
              <span className="flex h-full items-center px-1.5 text-[var(--text-muted)]/30">
                <ChevronRight className="h-3.5 w-3.5" />
              </span>
            )}
            <span className="h-3.5 w-px bg-[var(--border)]" />
            <button
              onClick={handleRandomProblem}
              title={lang === "bn" ? "র‍্যান্ডম প্রবলেম" : "Random problem"}
              aria-label={lang === "bn" ? "র‍্যান্ডম প্রবলেম" : "Random problem"}
              className="flex h-full items-center px-1.5 text-[var(--text-muted)] transition hover:text-emerald-500 cursor-pointer"
            >
              <Shuffle className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
            <h1 className="truncate text-[14px] sm:text-[15px] font-bold leading-snug text-[var(--text)]">
              <span className="mr-1 font-mono-code text-[13px] font-semibold text-[var(--text-muted)]">
                {problem.number}.
              </span>
              <RichText text={problem.title[lang]} />
            </h1>
            <span
              className={`hidden sm:inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold leading-none ${getDiffBadgeClass(
                problem.difficulty
              )}`}
            >
              {getDiffLabel(problem.difficulty, lang)}
            </span>
            <span
              className={`hidden md:inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 font-mono-code text-[11px] font-semibold leading-none ${getRatingBadgeClass(
                problem.rating
              )}`}
            >
              {problem.rating}
            </span>
          </div>
        </div>

        {/* Right: Stopwatch + Bookmark + Mark Solved + Run Tests + Submit */}
        <div className="flex items-center gap-1.5 shrink-0">
          {/* Stopwatch */}
          <div className="hidden xl:inline-flex h-7 items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface-alt)] px-2 font-mono-code text-[11px] font-semibold text-[var(--text-muted)]">
            <Clock className="h-3 w-3 text-emerald-500" />
            <span className="w-10 text-center text-[var(--text)]">{formatTimer(elapsed)}</span>
            <button
              onClick={() => setTimerRunning((r) => !r)}
              aria-label={
                lang === "bn"
                  ? timerRunning
                    ? "টাইমার থামাও"
                    : "টাইমার শুরু"
                  : timerRunning
                  ? "Pause timer"
                  : "Start timer"
              }
              className="rounded p-0.5 hover:bg-[var(--surface)] hover:text-[var(--text)] cursor-pointer"
            >
              {timerRunning ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            </button>
            <button
              onClick={() => {
                setTimerRunning(false);
                setElapsed(0);
              }}
              aria-label={lang === "bn" ? "টাইমার রিসেট" : "Reset timer"}
              className="rounded p-0.5 hover:bg-[var(--surface)] hover:text-[var(--text)] cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
            </button>
          </div>

          <button
            onClick={() => toggleProblemBookmark(problem.slug)}
            title={
              lang === "bn"
                ? isSaved
                  ? "বুকমার্ক সরাও"
                  : "বুকমার্ক"
                : isSaved
                ? "Remove bookmark"
                : "Bookmark problem"
            }
            aria-label={
              lang === "bn"
                ? isSaved
                  ? "বুকমার্ক সরাও"
                  : "বুকমার্ক"
                : isSaved
                ? "Remove bookmark"
                : "Bookmark problem"
            }
            className={`inline-flex h-7 w-7 items-center justify-center rounded-md border transition cursor-pointer ${
              isSaved
                ? "border-amber-500/50 bg-amber-500/15 text-amber-700 dark:text-amber-300"
                : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)] hover:text-[var(--text)]"
            }`}
          >
            <Bookmark className={`h-3.5 w-3.5 ${isSaved ? "fill-amber-400 text-amber-500" : ""}`} />
          </button>

          <button
            onClick={() => toggleProblemSolved(problem.slug)}
            title={
              isSolved
                ? lang === "bn"
                  ? "সমাধানকৃত (আনমার্ক করতে ক্লিক করো)"
                  : "Solved (click to unmark)"
                : lang === "bn"
                ? "সমাধানকৃত হিসেবে চিহ্নিত করো"
                : "Mark as solved"
            }
            aria-label={
              isSolved
                ? lang === "bn"
                  ? "সমাধানকৃত"
                  : "Solved"
                : lang === "bn"
                ? "সমাধান চিহ্নিত করো"
                : "Mark solved"
            }
            className={`inline-flex h-7 items-center gap-1 rounded-md border px-2 text-xs font-semibold transition cursor-pointer ${
              isSolved
                ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)] hover:border-emerald-500/50 hover:text-[var(--text)]"
            }`}
          >
            <CheckCircle2 className={`h-3.5 w-3.5 ${isSolved ? "text-emerald-500" : ""}`} />
            <span className="hidden lg:inline">
              {isSolved ? (lang === "bn" ? "সমাধানকৃত" : "Solved") : lang === "bn" ? "মার্ক" : "Mark"}
            </span>
          </button>

          <button
            type="button"
            onClick={handleStartRebuild}
            title={
              lang === "bn"
                ? "এডিটর খালি করে নিজের মাথা থেকে আবার লেখো"
                : "Clear editor and rebuild from memory"
            }
            className={`hidden sm:inline-flex h-7 items-center gap-1 rounded-md border px-2 text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
              rebuildMode
                ? "border-[var(--brand)] bg-[var(--brand)] text-[var(--on-brand)]"
                : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)] hover:border-[var(--brand)] hover:text-[var(--text)]"
            }`}
          >
            <RotateCcw className="h-3 w-3" />
            <span>{lang === "bn" ? "রি-বিল্ড" : "Rebuild"}</span>
          </button>

          <button
            onClick={handleRunTests}
            disabled={running}
            className="inline-flex h-7 items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 text-xs font-semibold text-[var(--text)] transition hover:border-emerald-500/60 hover:text-emerald-600 dark:hover:text-emerald-400 disabled:opacity-60 cursor-pointer whitespace-nowrap"
          >
            {running ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Play className="h-3.5 w-3.5" />}
            <span>
              {running
                ? lang === "bn"
                  ? "চলছে..."
                  : "Running..."
                : lang === "bn"
                ? "রান"
                : "Run Tests"}
            </span>
          </button>

          <button
            onClick={handleRunTests}
            disabled={running}
            className="inline-flex h-7 items-center gap-1.5 rounded-md bg-emerald-600 px-3 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-700 disabled:opacity-60 cursor-pointer whitespace-nowrap"
          >
            {running ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3 w-3" />}
            <span>
              {lang === "bn" ? "সাবমিট" : "Submit"}
            </span>
          </button>
        </div>
      </header>

      {/* Mobile Pane Switcher */}
      <div className="flex border-b border-[var(--border)] bg-[var(--surface-alt)] p-1 lg:hidden">
        {(
          [
            { id: "left", label: lang === "bn" ? "প্রবলেম ও স্টাডি" : "Problem", icon: BookOpen },
            { id: "editor", label: lang === "bn" ? "কোড এডিটর" : "Editor", icon: Code2 },
            { id: "tests", label: lang === "bn" ? "টেস্ট / আউটপুট" : "Tests", icon: FlaskConical },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setMobilePane(tab.id)}
              className={`flex flex-1 items-center justify-center gap-1.5 rounded-md py-1.5 text-xs font-semibold transition cursor-pointer ${
                mobilePane === tab.id
                  ? "bg-[var(--surface)] text-emerald-600 dark:text-emerald-400 shadow-sm"
                  : "text-[var(--text-muted)]"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* =========================================
          LEETCODE EDGE-TO-EDGE SPLIT WORKSPACE (6px-8px Gutter)
         ========================================= */}
      <div
        ref={workspaceRef}
        style={{ "--left-pct": `${leftPct}%` } as React.CSSProperties}
        className="flex flex-1 min-h-0 flex-col gap-1.5 bg-[var(--bg)] p-1.5 sm:p-2 lg:flex-row lg:gap-0"
      >
        {/* LEFT PANE: Study / Problem */}
        <section
          className={`flex min-h-0 min-w-0 flex-col overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] lg:shrink-0 lg:grow-0 lg:basis-[var(--left-pct)] ${
            mobilePane === "left" ? "flex flex-1" : "hidden lg:flex"
          }`}
        >
          {/* Left Tab Bar (Crisp 36px) */}
          <div className="flex h-9 items-center gap-0.5 overflow-x-auto border-b border-[var(--border)] bg-[var(--surface-alt)] px-1.5 shrink-0">
            {leftTabs.map((t) => {
              const Icon = t.icon;
              const active = leftTab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setLeftTab(t.id)}
                  className={`relative inline-flex h-full shrink-0 items-center gap-1.5 px-2.5 text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
                    active
                      ? "text-emerald-600 dark:text-emerald-400 after:absolute after:inset-x-1.5 after:bottom-0 after:h-[2px] after:rounded-full after:bg-emerald-500"
                      : "text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span>{t[lang]}</span>
                </button>
              );
            })}
          </div>

          {/* Left Content Scroll Area */}
          <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-5 space-y-5">
            {/* TAB 1: DESCRIPTION */}
            {leftTab === "description" && (
              <>
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${getDiffBadgeClass(problem.difficulty)}`}>
                    {getDiffLabel(problem.difficulty, lang)}
                  </span>
                  <span className={`rounded-full border px-2.5 py-0.5 font-mono-code text-[11px] font-semibold ${getRatingBadgeClass(problem.rating)}`}>
                    {lang === "bn" ? `রেটিং ${problem.rating}` : `Rating ${problem.rating}`}
                  </span>
                  {patternMeta && (
                    <span className="rounded-full border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-muted)]">
                      {patternMeta.order}. {patternMeta.title[lang]}
                    </span>
                  )}
                  {problem.frequency && (
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
                        problem.frequency === "Very High"
                          ? "border-rose-500/30 bg-rose-500/12 text-rose-700 dark:text-rose-300"
                          : "border-sky-500/30 bg-sky-500/12 text-sky-700 dark:text-sky-300"
                      }`}
                    >
                      {problem.frequency} {lang === "bn" ? "ফ্রিকোয়েন্সি" : "Frequency"}
                    </span>
                  )}
                  {problem.tpNumber && (
                    <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 font-mono-code text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
                      TP {problem.tpNumber}
                    </span>
                  )}
                </div>

                {/* Study Sheets, Asked-in Companies & Topics */}
                {(problem.companyTags?.length || problem.sheets?.length || problem.topics?.length) ? (
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-alt)]/50 p-3 space-y-2.5 text-[11px]">
                    {problem.companyTags && problem.companyTags.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-bold text-[var(--text-muted)] mr-1">
                          {lang === "bn" ? "কোম্পানিতে জিজ্ঞাসিত:" : "Asked in:"}
                        </span>
                        {problem.companyTags.map((co) => (
                          <span
                            key={co}
                            className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-semibold text-[var(--text)]"
                          >
                            {co}
                          </span>
                        ))}
                      </div>
                    )}
                    {problem.sheets && problem.sheets.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-bold text-[var(--text-muted)] mr-1">
                          {lang === "bn" ? "স্টাডি শিট:" : "Sheets:"}
                        </span>
                        {problem.sheets.map((sh) => (
                          <span
                            key={sh}
                            className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-bold text-emerald-700 dark:text-emerald-300"
                          >
                            {sh}
                          </span>
                        ))}
                      </div>
                    )}
                    {problem.topics && problem.topics.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-bold text-[var(--text-muted)] mr-1">
                          {lang === "bn" ? "টপিক:" : "Topics:"}
                        </span>
                        {problem.topics.map((tp) => (
                          <span
                            key={tp}
                            className="rounded-md border border-sky-500/25 bg-sky-500/10 px-2 py-0.5 font-medium text-sky-700 dark:text-sky-300"
                          >
                            {tp}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ) : null}

                <p className="rounded-lg border border-emerald-500/25 bg-emerald-500/[0.06] px-4 py-3 text-[15px] sm:text-[15.5px] font-medium leading-[1.78] text-[var(--text)]">
                  <RichText text={problem.summary[lang]} />
                </p>

                {/* Statement paragraphs */}
                <div className="space-y-3.5 text-[15px] sm:text-[15.5px] leading-[1.78] text-[var(--text)]">
                  {problem.statement.map((para, i) => (
                    <p key={i}>
                      <RichText text={para[lang]} />
                    </p>
                  ))}
                </div>

                {/* Examples */}
                <div className="space-y-3">
                  <h2
                    className={`font-bold text-[var(--text-muted)] ${
                      lang === "en" ? "text-xs uppercase tracking-wider" : "text-[13px]"
                    }`}
                  >
                    {lang === "bn" ? "উদাহরণসমূহ" : "Examples"}
                  </h2>
                  {problem.examples.map((ex, i) => (
                    <div
                      key={i}
                      className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-3.5 space-y-1.5 text-[13px]"
                    >
                      <div className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                        {lang === "bn" ? `উদাহরণ ${i + 1}` : `Example ${i + 1}`}
                      </div>
                      <div className="font-mono-code text-xs break-all">
                        <span className="font-semibold text-[var(--text-muted)]">
                          {lang === "bn" ? "ইনপুট: " : "Input: "}
                        </span>
                        <span className="text-[var(--text)]">{ex.input}</span>
                      </div>
                      <div className="font-mono-code text-xs break-all">
                        <span className="font-semibold text-[var(--text-muted)]">
                          {lang === "bn" ? "আউটপুট: " : "Output: "}
                        </span>
                        <span className="text-emerald-600 dark:text-emerald-400 font-bold">{ex.output}</span>
                      </div>
                      <div className="pt-1 text-[13.5px] leading-[1.72] text-[var(--text-muted)]">
                        <span className="font-semibold text-[var(--text)]">
                          {lang === "bn" ? "ব্যাখ্যা: " : "Explanation: "}
                        </span>
                        <RichText text={ex.explanation[lang]} />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Constraints */}
                <div className="space-y-2">
                  <h2
                    className={`font-bold text-[var(--text-muted)] ${
                      lang === "en" ? "text-xs uppercase tracking-wider" : "text-[13px]"
                    }`}
                  >
                    {lang === "bn" ? "সীমাবদ্ধতা" : "Constraints"}
                  </h2>
                  <ul className="list-disc space-y-1 pl-5 text-xs font-mono-code leading-relaxed text-[var(--text-muted)]">
                    {problem.constraints.map((c, i) => (
                      <li key={i}>{c}</li>
                    ))}
                  </ul>
                </div>

                {/* Collapsible Hints */}
                {problem.hints.length > 0 && (
                  <div className="space-y-2">
                    <h2
                      className={`font-bold text-[var(--text-muted)] ${
                        lang === "en" ? "text-xs uppercase tracking-wider" : "text-[13px]"
                      }`}
                    >
                      {lang === "bn" ? "ধাপে ধাপে হিন্টস" : "Hints"}
                    </h2>
                    {problem.hints.map((hint, idx) => {
                      const open = Boolean(openHints[idx]);
                      return (
                        <div
                          key={idx}
                          className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface-alt)]/70"
                        >
                          <button
                            onClick={() => setOpenHints((p) => ({ ...p, [idx]: !p[idx] }))}
                            className="flex w-full items-center justify-between px-3.5 py-2.5 text-[13px] font-semibold text-[var(--text)] cursor-pointer hover:bg-[var(--surface-alt)]"
                          >
                            <span className="inline-flex items-center gap-1.5">
                              <Lightbulb className="h-3.5 w-3.5 text-amber-500" />
                              {lang === "bn" ? `হিন্ট ${idx + 1}` : `Hint ${idx + 1}`}
                            </span>
                            <ChevronDown
                              className={`h-4 w-4 text-[var(--text-muted)] transition-transform ${
                                open ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                          {open && (
                            <div className="border-t border-[var(--border)] px-3.5 py-3 text-[14.5px] leading-[1.76] text-[var(--text-muted)]">
                              <RichText text={hint[lang]} />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* 6-Step Practice Loop & AI Socratic Teacher */}
                {rebuildMode && (
                  <div className="rounded-lg border border-[var(--brand)]/40 bg-[var(--brand-soft)] px-3.5 py-2.5 text-[12.5px] font-semibold text-[var(--brand)] dark:bg-[#1d311f] dark:text-[var(--brand)]">
                    {lang === "bn"
                      ? "Rebuild from Memory মোড চালু! স্টাডি ট্যাব না দেখে নিজের মাথা থেকে লিখে সব টেস্ট পাস করো।"
                      : "Rebuild from Memory active! Write cold from your head without peeking at Study."}
                  </div>
                )}
                {rebuildDoneMsg && (
                  <div className="rounded-lg border border-[var(--brand)] bg-[var(--brand)]/12 px-3.5 py-2.5 text-[12.5px] font-bold text-[var(--brand)] dark:text-[var(--brand)]">
                    {lang === "bn"
                      ? "অসাধারণ! না দেখে রি-বিল্ড সম্পন্ন (+1 Rebuild Rep)।"
                      : "Awesome! Cold rebuild verified (+1 Rebuild Rep)."}
                  </div>
                )}

                <PracticeLoopBar itemKey={`problem:${problem.slug}`} compact />

                <AiTeacherPromptCard
                  topicTitle={problem.title[lang]}
                  langLabel={editorLang.toUpperCase()}
                  customSeedPrompt={`Function signature: ${problem.entryFn}. Do not solve the problem directly.`}
                />

                {/* Related Lesson Link */}
                {problem.relatedLessonSlug && (
                  <div className="rounded-lg border border-blue-500/30 bg-blue-500/[0.06] p-3.5 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-[13.5px] font-semibold text-[var(--text)]">
                      <BookOpen className="h-4 w-4 text-blue-500 shrink-0" />
                      <span>
                        {lang === "bn"
                          ? "এই প্যাটার্নের মূল থিওরি পড়তে চাও?"
                          : "Want the deep theory behind this pattern?"}
                      </span>
                    </div>
                    <Link
                      href={`/lessons/${problem.relatedLessonSlug}`}
                      className="inline-flex items-center gap-1 rounded-md bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
                    >
                      <span>{lang === "bn" ? "লেসন পড়ো" : "Read Lesson"}</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                )}
              </>
            )}

            {/* TAB 2: STUDY & APPROACHES */}
            {leftTab === "study" && (
              <div className="space-y-5">
                {/* Step-by-step breakdown */}
                <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/[0.05] p-4 space-y-3">
                  <div className="flex items-center gap-2 text-[15px] font-bold text-[var(--text)]">
                    <Layers className="h-4 w-4 text-emerald-500" />
                    <span>
                      {lang === "bn"
                        ? "কীভাবে ভেঙে ভাববে (ধাপে ধাপে)"
                        : "How to Break Down the Problem"}
                    </span>
                  </div>
                  <ol className="space-y-2.5">
                    {problem.breakdown.map((step, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-[15px] leading-[1.78]">
                        <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 font-mono-code text-[10px] font-bold text-white">
                          {i + 1}
                        </span>
                        <span className="text-[var(--text)]">
                          <RichText text={step[lang]} />
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Expandable Approach Cards */}
                <div className="space-y-3">
                  <h2
                    className={`font-bold text-[var(--text-muted)] ${
                      lang === "en" ? "text-xs uppercase tracking-wider" : "text-[13px]"
                    }`}
                  >
                    {lang === "bn"
                      ? `সমাধানের ধাপগুলো (${problem.approaches.length}টি অ্যাপ্রোচ)`
                      : `Progressive Approaches (${problem.approaches.length})`}
                  </h2>

                  {problem.approaches.map((app) => {
                    const isOpen = Boolean(openApproaches[app.id]);
                    const activeCodeLang: ProblemLang = studyLangs[app.id] ?? editorLang;
                    const activePrism = LANG_META.find((m) => m.id === activeCodeLang)?.prism ?? "javascript";
                    const codeText = app.code[activeCodeLang];
                    const copyKey = `${app.id}-${activeCodeLang}`;

                    return (
                      <div
                        key={app.id}
                        className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface-alt)]/40"
                      >
                        {/* Header */}
                        <button
                          onClick={() =>
                            setOpenApproaches((prevMap) => ({
                              ...prevMap,
                              [app.id]: !prevMap[app.id],
                            }))
                          }
                          className="flex w-full flex-wrap items-center justify-between gap-2 px-4 py-3 text-left hover:bg-[var(--surface-alt)] cursor-pointer"
                        >
                          <div className="flex flex-wrap items-center gap-2">
                            <span className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${getApproachBadgeClass(app.badge)}`}>
                              {getApproachBadgeLabel(app.badge, lang)}
                            </span>
                            <span className="text-[15px] font-bold text-[var(--text)]">
                              <RichText text={app.label[lang]} />
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="rounded border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono-code text-[11px] font-semibold text-[var(--text-muted)]">
                              T: {app.timeComplexity}
                            </span>
                            <span className="rounded border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono-code text-[11px] font-semibold text-[var(--text-muted)]">
                              S: {app.spaceComplexity}
                            </span>
                            <ChevronDown
                              className={`h-4 w-4 text-[var(--text-muted)] transition-transform ${
                                isOpen ? "rotate-180" : ""
                              }`}
                            />
                          </div>
                        </button>

                        {/* Body */}
                        {isOpen && (
                          <div className="border-t border-[var(--border)] bg-[var(--surface)] p-4 space-y-4">
                            <div className="space-y-1">
                              <div
                                className={`font-bold text-emerald-600 dark:text-emerald-400 ${
                                  lang === "en" ? "text-[11px] uppercase tracking-wider" : "text-[13px]"
                                }`}
                              >
                                {lang === "bn" ? "মূল আইডিয়া" : "Intuition"}
                              </div>
                              <p className="text-[15px] leading-[1.78] text-[var(--text)]">
                                <RichText text={app.intuition[lang]} />
                              </p>
                            </div>

                            <div className="space-y-1.5">
                              <div
                                className={`font-bold text-[var(--text-muted)] ${
                                  lang === "en" ? "text-[11px] uppercase tracking-wider" : "text-[13px]"
                                }`}
                              >
                                {lang === "bn" ? "অ্যালগরিদম ধাপ" : "Algorithm Steps"}
                              </div>
                              <ol className="list-decimal space-y-1.5 pl-5 text-[14.5px] sm:text-[15px] leading-[1.76] text-[var(--text-muted)]">
                                {app.steps.map((st, idx) => (
                                  <li key={idx}>
                                    <RichText text={st[lang]} />
                                  </li>
                                ))}
                              </ol>
                            </div>

                            {/* Complexity explanations */}
                            <div className="grid gap-2 sm:grid-cols-2">
                              <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-3 space-y-1">
                                <div className="font-mono-code text-xs font-bold text-emerald-600 dark:text-emerald-400">
                                  {lang === "bn" ? "সময়:" : "Time:"} {app.timeComplexity}
                                </div>
                                <p className="text-[13.5px] leading-[1.7] text-[var(--text-muted)]">
                                  <RichText text={app.timeExplain[lang]} />
                                </p>
                              </div>
                              <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-3 space-y-1">
                                <div className="font-mono-code text-xs font-bold text-blue-600 dark:text-blue-400">
                                  {lang === "bn" ? "স্পেস:" : "Space:"} {app.spaceComplexity}
                                </div>
                                <p className="text-[13.5px] leading-[1.7] text-[var(--text-muted)]">
                                  <RichText text={app.spaceExplain[lang]} />
                                </p>
                              </div>
                            </div>

                            {/* Pros & Cons */}
                            <div className="grid gap-2 sm:grid-cols-2 text-[13.5px] leading-[1.72]">
                              <div className="rounded-lg border border-emerald-500/25 bg-emerald-500/[0.06] p-3">
                                <span className="font-bold text-emerald-700 dark:text-emerald-300">
                                  {lang === "bn" ? "সুবিধা: " : "Pros: "}
                                </span>
                                <RichText text={app.pros[lang]} />
                              </div>
                              <div className="rounded-lg border border-rose-500/25 bg-rose-500/[0.06] p-3">
                                <span className="font-bold text-rose-700 dark:text-rose-300">
                                  {lang === "bn" ? "সীমাবদ্ধতা: " : "Cons: "}
                                </span>
                                <RichText text={app.cons[lang]} />
                              </div>
                            </div>

                            {/* Multi-lang Prism Code Tabs */}
                            <div className="overflow-hidden rounded-lg border border-[var(--border)]">
                              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1.5">
                                <div className="flex items-center gap-1">
                                  {LANG_META.map((m) => (
                                    <button
                                      key={m.id}
                                      onClick={() =>
                                        setStudyLangs((prevMap) => ({ ...prevMap, [app.id]: m.id }))
                                      }
                                      className={`rounded-md px-2 py-1 text-[11px] font-semibold transition cursor-pointer ${
                                        activeCodeLang === m.id
                                          ? "bg-emerald-600 text-white"
                                          : "text-[var(--text-muted)] hover:bg-[var(--surface)] hover:text-[var(--text)]"
                                      }`}
                                    >
                                      {m.short}
                                    </button>
                                  ))}
                                </div>

                                <div className="flex items-center gap-1.5">
                                  <button
                                    onClick={() => handleCopy(copyKey, codeText)}
                                    aria-label={lang === "bn" ? "কোড কপি করো" : "Copy code"}
                                    className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-1 text-[11px] font-semibold text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
                                  >
                                    {copiedId === copyKey ? (
                                      <Check className="h-3 w-3 text-emerald-500" />
                                    ) : (
                                      <Copy className="h-3 w-3" />
                                    )}
                                    <span>
                                      {copiedId === copyKey
                                        ? lang === "bn"
                                          ? "কপি হয়েছে"
                                          : "Copied"
                                        : lang === "bn"
                                        ? "কপি"
                                        : "Copy"}
                                    </span>
                                  </button>
                                  <button
                                    onClick={() => handleLoadIntoEditor(activeCodeLang, codeText)}
                                    className="inline-flex items-center gap-1 rounded-md bg-emerald-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-emerald-700 cursor-pointer"
                                  >
                                    <Code2 className="h-3 w-3" />
                                    <span>{lang === "bn" ? "এডিটরে লোড" : "Load into Editor"}</span>
                                  </button>
                                </div>
                              </div>

                              {pendingLoad && (
                                <div className="border-b border-amber-500/30 bg-amber-500/10 px-3.5 py-2.5 text-[12px] text-amber-900 dark:text-amber-200 flex flex-wrap items-center justify-between gap-2">
                                  <span>
                                    {lang === "bn"
                                      ? "কপি-লোড করলে তোমার নয়, ব্রাউজারের প্র্যাকটিস হবে! আগে হিন্ট ১ দেখে নিজে চেষ্টা করবে?"
                                      : "Loading full code skips the mental rep. Try Hint 1 first?"}
                                  </span>
                                  <div className="flex items-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setPendingLoad(null);
                                        setLeftTab("description");
                                        setOpenHints((p) => ({ ...p, 0: true }));
                                      }}
                                      className="rounded bg-[var(--brand)] px-2.5 py-1 text-[11px] font-bold text-[var(--on-brand)] cursor-pointer"
                                    >
                                      {lang === "bn" ? "হিন্ট ১ দেখো" : "Read Hint 1"}
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleLoadIntoEditor(pendingLoad.lang, pendingLoad.code, true)}
                                      className="underline text-[11px] font-semibold cursor-pointer"
                                    >
                                      {lang === "bn" ? "তবু লোড করো" : "Load Anyway"}
                                    </button>
                                  </div>
                                </div>
                              )}

                              <div className="overflow-x-auto bg-[#1e1e1e] dark:bg-[#1a1a1a] text-xs">
                                <Highlight
                                  theme={theme === "dark" ? themes.nightOwl : themes.vsDark}
                                  code={codeText}
                                  language={activePrism}
                                >
                                  {({ style, tokens, getLineProps, getTokenProps }) => (
                                    <pre
                                      style={{ ...style, backgroundColor: "transparent" }}
                                      className="m-0 p-3.5 leading-relaxed font-mono-code"
                                    >
                                      {tokens.map((line, i) => (
                                        <div key={i} {...getLineProps({ line })} className="table-row">
                                          <span className="table-cell select-none pr-3 text-right text-slate-500 opacity-60">
                                            {i + 1}
                                          </span>
                                          <span className="table-cell">
                                            {line.map((token, key) => (
                                              <span key={key} {...getTokenProps({ token })} />
                                            ))}
                                          </span>
                                        </div>
                                      ))}
                                    </pre>
                                  )}
                                </Highlight>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB 3: COMPLEXITY & BEST CHOICE */}
            {leftTab === "complexity" && (
              <div className="space-y-4">
                <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/[0.06] p-4 space-y-2">
                  <div className="flex items-center gap-2 text-[15px] font-bold text-[var(--text)]">
                    <Scale className="h-4 w-4 text-emerald-500" />
                    <span>
                      {lang === "bn"
                        ? "কীভাবে সেরা সমাধান বেছে নেবে?"
                        : "How to Choose the Best Solution"}
                    </span>
                  </div>
                  <p className="text-[15px] leading-[1.78] text-[var(--text)]">
                    <RichText text={problem.bestSolutionGuide.summary[lang]} />
                  </p>
                </div>

                <div className="overflow-x-auto rounded-lg border border-[var(--border)] bg-[var(--surface)]">
                  <table className="w-full min-w-[540px] border-collapse text-left text-[13px]">
                    <thead>
                      <tr className="border-b border-[var(--border)] bg-[var(--surface-alt)] text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                        <th className="px-3 py-2.5">{lang === "bn" ? "অ্যাপ্রোচ" : "Approach"}</th>
                        <th className="px-3 py-2.5">{lang === "bn" ? "সময়" : "Time"}</th>
                        <th className="px-3 py-2.5">{lang === "bn" ? "স্পেস" : "Space"}</th>
                        <th className="px-3 py-2.5">{lang === "bn" ? "কখন সেরা" : "Best When"}</th>
                        <th className="px-3 py-2.5">{lang === "bn" ? "সিদ্ধান্ত" : "Verdict"}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border)]">
                      {problem.bestSolutionGuide.rows.map((row, idx) => (
                        <tr key={idx} className="hover:bg-[var(--surface-alt)]/50">
                          <td className="px-3 py-3 font-bold text-[var(--text)]">{row.label}</td>
                          <td className="px-3 py-3 font-mono-code text-xs font-bold text-emerald-600 dark:text-emerald-400">
                            {row.time}
                          </td>
                          <td className="px-3 py-3 font-mono-code text-xs font-bold text-blue-600 dark:text-blue-400">
                            {row.space}
                          </td>
                          <td className="px-3 py-3 text-[var(--text-muted)] leading-[1.7]">
                            <RichText text={row.bestWhen[lang]} />
                          </td>
                          <td className="px-3 py-3 text-[var(--text)] leading-[1.7]">
                            <RichText text={row.verdict[lang]} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TAB 4: PITFALLS */}
            {leftTab === "pitfalls" && (
              <div className="space-y-3">
                <h2
                  className={`font-bold text-[var(--text-muted)] ${
                    lang === "en" ? "text-xs uppercase tracking-wider" : "text-[13px]"
                  }`}
                >
                  {lang === "bn"
                    ? "সাধারণ ভুল ও এজ-কেস ফাঁদ"
                    : "Common Pitfalls & Edge Cases"}
                </h2>
                {problem.pitfalls.map((pitfall, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 rounded-lg border border-amber-500/30 bg-amber-500/[0.06] p-3.5 text-[15px] leading-[1.78]"
                  >
                    <AlertTriangle className="mt-1 h-4 w-4 shrink-0 text-amber-500" />
                    <span className="text-[var(--text)]">
                      <RichText text={pitfall[lang]} />
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* TAB 5: NOTES */}
            {leftTab === "notes" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2
                    className={`font-bold text-[var(--text-muted)] ${
                      lang === "en" ? "text-xs uppercase tracking-wider" : "text-[13px]"
                    }`}
                  >
                    {lang === "bn" ? "তোমার ব্যক্তিগত নোট" : "Personal Notes"}
                  </h2>
                  <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                    {noteSavedFlash
                      ? lang === "bn"
                        ? "অটো-সেভ হয়েছে ✓"
                        : "Auto-saved ✓"
                      : lang === "bn"
                      ? "localStorage-এ সংরক্ষিত"
                      : "Stored locally"}
                  </span>
                </div>
                <textarea
                  value={savedNoteValue}
                  onChange={(e) => handleNoteChange(e.target.value)}
                  rows={14}
                  placeholder={
                    lang === "bn"
                      ? "মূল আইডিয়া, ভুল হওয়ার জায়গা, বা ইন্টারভিউতে বলার মতো পয়েন্ট লিখে রাখো..."
                      : "Jot down your mental model, edge cases you missed, or interview talking points..."
                  }
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-4 text-[15px] leading-[1.78] text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-emerald-500 focus:outline-none"
                />
              </div>
            )}
          </div>
        </section>

        {/* VERTICAL SPLITTER GRAB PILL (Desktop) */}
        <div
          role="separator"
          aria-orientation="vertical"
          aria-label={lang === "bn" ? "প্যান সাইজ পরিবর্তন করো" : "Resize panes"}
          tabIndex={0}
          onPointerDown={(e) => {
            e.preventDefault();
            setDragging("vertical");
          }}
          onDoubleClick={() => setLeftPct(50)}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") setLeftPct((p) => Math.max(28, p - 2));
            if (e.key === "ArrowRight") setLeftPct((p) => Math.min(72, p + 2));
          }}
          className="hidden lg:flex w-2 shrink-0 cursor-col-resize items-center justify-center group select-none focus:outline-none"
        >
          <span
            className={`h-10 w-1 rounded-full transition-colors ${
              dragging === "vertical"
                ? "bg-emerald-500"
                : "bg-[var(--border)] group-hover:bg-emerald-500/70 group-focus-visible:bg-emerald-500"
            }`}
          />
        </div>

        {/* RIGHT PANE: Editor (Top) + Horizontal Splitter + Test Drawer (Bottom) */}
        <section
          ref={rightPaneRef}
          style={{ "--editor-pct": `${editorPct}%` } as React.CSSProperties}
          className={`flex min-h-0 min-w-0 flex-1 flex-col gap-1.5 lg:gap-0 ${
            mobilePane === "editor" || mobilePane === "tests" ? "flex" : "hidden lg:flex"
          }`}
        >
          {/* TOP-RIGHT: CODE EDITOR */}
          <div
            className={`flex min-h-0 min-w-0 flex-col overflow-hidden ${
              isDarkTheme ? "bg-[#262626] text-[#eff1f6]" : "bg-white text-slate-900"
            } ${
              editorFullscreen
                ? "fixed inset-0 z-50 rounded-none border-0"
                : mobilePane === "tests"
                ? "hidden rounded-lg border border-[var(--border)] lg:flex lg:shrink-0 lg:grow-0 lg:basis-[var(--editor-pct)]"
                : "flex flex-1 rounded-lg border border-[var(--border)] lg:shrink-0 lg:grow-0 lg:basis-[var(--editor-pct)]"
            }`}
          >
            {/* Editor Tab Bar (Crisp 36px) */}
            <div
              className={`flex min-h-9 flex-wrap items-center justify-between gap-2 border-b px-2.5 py-1 lg:h-9 lg:flex-nowrap lg:py-0 shrink-0 ${
                isDarkTheme
                  ? "border-[#3d3d3d] bg-[#333333]"
                  : "border-[var(--border)] bg-[var(--surface-alt)]"
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="relative inline-flex h-full items-center gap-1.5 px-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400 shrink-0">
                  <Code2 className="h-3.5 w-3.5" />
                  <span>{lang === "bn" ? "কোড" : "Code"}</span>
                </span>

                <span
                  className={`h-3.5 w-px shrink-0 ${
                    isDarkTheme ? "bg-[#4a4a4a]" : "bg-[var(--border)]"
                  }`}
                />

                <div
                  className={`inline-flex items-center rounded-md border p-0.5 shrink-0 ${
                    isDarkTheme
                      ? "border-[#454545] bg-[#282828]"
                      : "border-[var(--border)] bg-[var(--surface)]"
                  }`}
                >
                  {LANG_META.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setEditorLang(m.id)}
                      title={m.label}
                      aria-label={m.label}
                      className={`rounded px-2 py-0.5 text-[11px] font-semibold transition cursor-pointer ${
                        editorLang === m.id
                          ? "bg-emerald-600 text-white"
                          : isDarkTheme
                          ? "text-slate-400 hover:text-white"
                          : "text-[var(--text-muted)] hover:text-[var(--text)]"
                      }`}
                    >
                      {m.id === "js" ? (
                        <>
                          <span className="hidden 2xl:inline">JavaScript</span>
                          <span className="2xl:hidden">JS</span>
                        </>
                      ) : (
                        m.short
                      )}
                    </button>
                  ))}
                </div>
                <div className="hidden sm:inline-flex shrink-0">{renderJudgeBadge()}</div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={handleResetStarter}
                  title={lang === "bn" ? "স্টার্টার কোড রিসেট" : "Reset starter code"}
                  aria-label={lang === "bn" ? "স্টার্টার কোড রিসেট" : "Reset starter code"}
                  className={`inline-flex h-6 items-center gap-1 rounded border px-1.5 text-[11px] font-semibold transition cursor-pointer ${
                    isDarkTheme
                      ? "border-slate-700 bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white"
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  <RotateCcw className="h-3 w-3" />
                </button>
                <button
                  onClick={() => handleCopy("editor", currentCode)}
                  title={lang === "bn" ? "কোড কপি করো" : "Copy code"}
                  aria-label={lang === "bn" ? "কোড কপি করো" : "Copy code"}
                  className={`inline-flex h-6 items-center gap-1 rounded border px-1.5 text-[11px] font-semibold transition cursor-pointer ${
                    isDarkTheme
                      ? "border-slate-700 bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white"
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {copiedId === "editor" ? (
                    <Check className="h-3 w-3 text-emerald-400" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                </button>
                <button
                  onClick={() => setEditorFullscreen((f) => !f)}
                  title={
                    lang === "bn"
                      ? editorFullscreen
                        ? "ফুলস্ক্রিন বন্ধ করো"
                        : "ফুলস্ক্রিন এডিটর"
                      : editorFullscreen
                      ? "Exit fullscreen"
                      : "Fullscreen editor"
                  }
                  aria-label={
                    lang === "bn"
                      ? editorFullscreen
                        ? "ফুলস্ক্রিন বন্ধ করো"
                        : "ফুলস্ক্রিন এডিটর"
                      : editorFullscreen
                      ? "Exit fullscreen"
                      : "Fullscreen editor"
                  }
                  className={`inline-flex h-6 items-center gap-1 rounded border px-1.5 text-[11px] font-semibold transition cursor-pointer ${
                    isDarkTheme
                      ? "border-slate-700 bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white"
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {editorFullscreen ? (
                    <Minimize2 className="h-3 w-3" />
                  ) : (
                    <Maximize2 className="h-3 w-3" />
                  )}
                </button>
                {editorFullscreen && (
                  <button
                    onClick={handleRunTests}
                    disabled={running}
                    className="inline-flex h-6 items-center gap-1 rounded bg-emerald-600 px-2.5 text-[11px] font-semibold text-white hover:bg-emerald-700 cursor-pointer"
                  >
                    <Play className="h-3 w-3" />
                    <span>{lang === "bn" ? "চালাও" : "Run"}</span>
                  </button>
                )}
              </div>
            </div>

            {/* CodeMirror 6 IDE Surface (100% seamless pane fill) */}
            <div className="relative flex min-h-[260px] flex-1 flex-col overflow-auto lg:min-h-0">
              <CodeMirror
                value={currentCode}
                height="100%"
                theme={isDarkTheme ? oneDark : "light"}
                extensions={editorExtensions}
                indentWithTab={true}
                basicSetup={{
                  lineNumbers: true,
                  foldGutter: false,
                  autocompletion: true,
                  bracketMatching: true,
                  closeBrackets: true,
                  indentOnInput: true,
                }}
                onChange={(value) =>
                  setCodeByLang((prevMap) => ({ ...prevMap, [editorLang]: value }))
                }
                className={`flex h-full min-h-full w-full flex-1 flex-col text-[13px] [&_.cm-editor]:h-full [&_.cm-editor]:min-h-full [&_.cm-scroller]:h-full [&_.cm-scroller]:overflow-auto [&_.cm-scroller]:font-mono-code [&_.cm-content]:min-h-full ${
                  isDarkTheme
                    ? "[&_.cm-editor]:!bg-[#262626] [&_.cm-gutters]:!bg-[#262626] [&_.cm-gutters]:!border-[#333333] [&_.cm-activeLine]:!bg-[#303030] [&_.cm-activeLineGutter]:!bg-[#303030]"
                    : ""
                }`}
              />
            </div>

            {/* Subtle footer status bar */}
            <div
              className={`flex items-center justify-between gap-2 border-t px-3 py-1 text-[10px] font-mono-code shrink-0 ${
                isDarkTheme
                  ? "border-[#3d3d3d] bg-[#282828] text-[#9fa3a8]"
                  : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)]"
              }`}
            >
              <span className="truncate">
                {editorLang === "js"
                  ? `Entry: ${problem.entryFn}(...) · CodeMirror 6 · Timeout 2s`
                  : `Compiler API: /api/judge (${editorLang}) · CodeMirror 6 · Run timeout 3s`}
              </span>
              <span className="shrink-0">{lang === "bn" ? `${lineCount} লাইন` : `${lineCount} lines`}</span>
            </div>
          </div>

          {/* HORIZONTAL SPLITTER GRAB PILL (Desktop) */}
          <div
            role="separator"
            aria-orientation="horizontal"
            aria-label={lang === "bn" ? "এডিটর ও টেস্ট প্যান সাইজ পরিবর্তন করো" : "Resize editor and test panel"}
            tabIndex={0}
            onPointerDown={(e) => {
              e.preventDefault();
              setDragging("horizontal");
            }}
            onDoubleClick={() => setEditorPct(62)}
            onKeyDown={(e) => {
              if (e.key === "ArrowUp") setEditorPct((p) => Math.max(24, p - 2));
              if (e.key === "ArrowDown") setEditorPct((p) => Math.min(82, p + 2));
            }}
            className="hidden lg:flex h-2 shrink-0 cursor-row-resize items-center justify-center group select-none focus:outline-none"
          >
            <span
              className={`h-1 w-10 rounded-full transition-colors ${
                dragging === "horizontal"
                  ? "bg-emerald-500"
                  : "bg-[var(--border)] group-hover:bg-emerald-500/70 group-focus-visible:bg-emerald-500"
              }`}
            />
          </div>

          {/* BOTTOM-RIGHT: TESTCASE / TEST RESULT DRAWER */}
          <div
            className={`flex min-h-[260px] flex-1 flex-col overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] lg:min-h-0 ${
              mobilePane === "editor" ? "hidden lg:flex" : "flex"
            }`}
          >
            {/* Drawer Tab Header (Crisp 36px) */}
            <div className="flex h-9 items-center justify-between border-b border-[var(--border)] bg-[var(--surface-alt)] px-1.5 shrink-0">
              <div className="flex h-full items-center gap-0.5">
                <button
                  onClick={() => setDrawerTab("cases")}
                  className={`relative inline-flex h-full items-center gap-1.5 px-2.5 text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
                    drawerTab === "cases"
                      ? "text-emerald-600 dark:text-emerald-400 after:absolute after:inset-x-1.5 after:bottom-0 after:h-[2px] after:rounded-full after:bg-emerald-500"
                      : "text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  <FlaskConical className="h-3.5 w-3.5 shrink-0" />
                  <span>
                    {lang === "bn"
                      ? `টেস্টকেস (${problem.testCases.length})`
                      : `Testcase (${problem.testCases.length})`}
                  </span>
                </button>
                <button
                  onClick={() => setDrawerTab("result")}
                  className={`relative inline-flex h-full items-center gap-1.5 px-2.5 text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
                    drawerTab === "result"
                      ? "text-emerald-600 dark:text-emerald-400 after:absolute after:inset-x-1.5 after:bottom-0 after:h-[2px] after:rounded-full after:bg-emerald-500"
                      : "text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  <Terminal className="h-3.5 w-3.5 shrink-0" />
                  <span>{lang === "bn" ? "ফলাফল" : "Test Result"}</span>
                  {jsResult && (
                    <span
                      className={`rounded px-1.5 py-0.5 font-mono-code text-[10px] leading-none ${
                        jsResult.ok
                          ? "bg-emerald-500/20 text-emerald-700 dark:text-emerald-300"
                          : "bg-rose-500/20 text-rose-700 dark:text-rose-300"
                      }`}
                    >
                      {jsResult.passedCount}/{jsResult.totalCount}
                    </span>
                  )}
                </button>
              </div>
              {running && (
                <span className="inline-flex items-center gap-1 pr-1.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                  <Loader2 className="h-3 w-3 animate-spin" />
                  <span className="hidden sm:inline">
                    {editorLang === "js"
                      ? lang === "bn"
                        ? "চলছে..."
                        : "Executing..."
                      : lang === "bn"
                      ? "কম্পাইল ও রান হচ্ছে..."
                      : "Compiling..."}
                  </span>
                </span>
              )}
            </div>

            {/* Drawer Body */}
            <div className="flex-1 min-h-0 overflow-y-auto p-3.5 space-y-3 text-xs">
              {drawerTab === "cases" && (
                <>
                  {editorLang === "js" ? (
                    <>
                      <div className="flex flex-wrap gap-1.5">
                        {problem.testCases.map((tc, idx) => (
                          <button
                            key={tc.id}
                            onClick={() => setActiveCaseIdx(idx)}
                            className={`rounded-lg border px-2.5 py-1 font-mono-code text-[11px] font-bold transition cursor-pointer ${
                              activeCaseIdx === idx
                                ? "border-emerald-500 bg-emerald-600 text-white"
                                : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)] hover:text-[var(--text)]"
                            }`}
                          >
                            {lang === "bn" ? `কেস ${idx + 1}` : `Case ${idx + 1}`}
                          </button>
                        ))}
                      </div>

                      {activeSample && (
                        <div className="space-y-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-3">
                          <div>
                            <div className="text-[10px] font-bold uppercase text-[var(--text-muted)]">
                              {lang === "bn" ? "ইনপুট" : "Input"}
                            </div>
                            <pre className="mt-1 overflow-x-auto rounded-lg bg-[var(--surface)] p-2 font-mono-code text-[11px] border border-[var(--border)]">
                              {activeSample.inputDisplay}
                            </pre>
                          </div>
                          <div>
                            <div className="text-[10px] font-bold uppercase text-[var(--text-muted)]">
                              {lang === "bn" ? "প্রত্যাশিত আউটপুট" : "Expected Output"}
                            </div>
                            <pre className="mt-1 overflow-x-auto rounded-lg bg-[var(--surface)] p-2 font-mono-code text-[11px] font-bold text-emerald-600 dark:text-emerald-400 border border-[var(--border)]">
                              {activeSample.expectedJson}
                            </pre>
                          </div>
                          {activeSample.explanation && (
                            <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
                              <RichText text={activeSample.explanation[lang]} />
                            </p>
                          )}
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="space-y-2">
                      <label className="block text-[11px] font-bold text-[var(--text-muted)]">
                        {lang === "bn"
                          ? `কাস্টম stdin (${editorLang.toUpperCase()} কম্পাইলার API-এর জন্য)`
                          : `Custom stdin (for ${editorLang.toUpperCase()} compiler API)`}
                      </label>
                      <textarea
                        value={customStdin}
                        onChange={(e) => setCustomStdin(e.target.value)}
                        rows={4}
                        placeholder={lang === "bn" ? "ঐচ্ছিক stdin..." : "Optional stdin..."}
                        className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-2.5 font-mono-code text-xs text-[var(--text)] focus:border-emerald-500 focus:outline-none"
                      />
                    </div>
                  )}
                </>
              )}

              {drawerTab === "result" && (
                <>
                  {running && (
                    <div className="flex items-center gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/[0.08] p-4 font-semibold text-emerald-700 dark:text-emerald-300">
                      <Loader2 className="h-4 w-4 animate-spin shrink-0" />
                      <span>
                        {editorLang === "js"
                          ? lang === "bn"
                            ? "ব্রাউজার স্যান্ডবক্সে টেস্ট কেস চলছে..."
                            : "Running test cases in Browser Sandbox..."
                          : lang === "bn"
                          ? `${editorLang.toUpperCase()} কোড কম্পাইল ও রান হচ্ছে... (Compiling & Running...)`
                          : `Compiling & Running ${editorLang.toUpperCase()} code...`}
                      </span>
                    </div>
                  )}

                  {!running && !jsResult && !remoteResult && (
                    <div className="rounded-xl border border-dashed border-[var(--border)] bg-[var(--surface-alt)]/50 p-6 text-center text-[var(--text-muted)]">
                      {lang === "bn"
                        ? "ফলাফল দেখতে উপরের 'টেস্ট চালাও' বাটনে ক্লিক করো।"
                        : "Click Run Tests above to execute your code and inspect output."}
                    </div>
                  )}

                  {/* JS Sandbox Output */}
                  {!running && jsResult && (
                    <div className="space-y-3">
                      <div
                        className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border p-3 font-bold ${
                          jsResult.ok
                            ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                            : "border-rose-500/40 bg-rose-500/15 text-rose-700 dark:text-rose-300"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          {jsResult.ok ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                          ) : (
                            <XCircle className="h-4 w-4 text-rose-500" />
                          )}
                          <span>
                            {jsResult.ok
                              ? lang === "bn"
                                ? "সব টেস্ট পাস! প্রবলেমটি সমাধানকৃত হিসেবে চিহ্নিত হয়েছে 🎉"
                                : "Accepted! All test cases passed 🎉"
                              : jsResult.fatalError
                              ? lang === "bn"
                                ? "রানটাইম বা এন্ট্রি ফাংশন ত্রুটি"
                                : "Execution / Entry Function Error"
                              : lang === "bn"
                              ? `${jsResult.passedCount} / ${jsResult.totalCount} টেস্ট পাস করেছে`
                              : `${jsResult.passedCount} / ${jsResult.totalCount} Test Cases Passed`}
                          </span>
                        </div>
                        <span className="font-mono-code text-[11px]">
                          {jsResult.passedCount}/{jsResult.totalCount}
                        </span>
                      </div>

                      {jsResult.fatalError && (
                        <div
                          role="alert"
                          className="rounded-xl border-2 border-rose-500/60 bg-rose-500/10 dark:bg-rose-950/40 p-3.5 space-y-2.5 shadow-sm"
                        >
                          <div className="flex items-center gap-2 text-xs font-bold text-rose-700 dark:text-rose-300">
                            <AlertTriangle className="h-4 w-4 shrink-0 text-rose-500" />
                            <span>
                              {lang === "bn"
                                ? "ডায়াগনস্টিক এরর — কোড চালানো যায়নি"
                                : "Diagnostic Error — Could Not Execute Tests"}
                            </span>
                          </div>
                          <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-lg border border-rose-500/35 bg-[#1e1e1e] p-3 font-mono-code text-xs leading-relaxed text-rose-300">
                            {jsResult.fatalError}
                          </pre>
                          <div className="flex flex-wrap items-center gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-[11px] font-semibold text-rose-800 dark:text-rose-200">
                            <span>
                              {lang === "bn" ? "সমাধানের ইঙ্গিত:" : "Hint:"}
                            </span>
                            <code className="rounded bg-rose-500/20 px-1.5 py-0.5 font-mono-code font-bold text-rose-900 dark:text-rose-100">
                              {`Expected entry function: ${problem.entryFn}(...)`}
                            </code>
                          </div>
                        </div>
                      )}

                      <div className="space-y-2">
                        {jsResult.results.map((r, idx) => (
                          <div
                            key={r.id}
                            className={`rounded-xl border p-3 space-y-1.5 ${
                              r.passed
                                ? "border-emerald-500/30 bg-emerald-500/[0.05]"
                                : "border-rose-500/35 bg-rose-500/[0.06]"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="inline-flex items-center gap-1.5 font-mono-code font-bold">
                                {r.passed ? (
                                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                                ) : (
                                  <XCircle className="h-3.5 w-3.5 text-rose-500" />
                                )}
                                {lang === "bn"
                                  ? `কেস ${idx + 1}: ${r.passed ? "পাস" : "ফেইল"}`
                                  : `Case ${idx + 1}: ${r.passed ? "PASS" : "FAIL"}`}
                              </span>
                              <span className="font-mono-code text-[10px] text-[var(--text-muted)]">
                                {r.runtimeMs.toFixed(1)} ms
                              </span>
                            </div>

                            <div className="grid gap-1.5 font-mono-code text-[11px]">
                              <div className="truncate text-[var(--text-muted)]">
                                <strong className="text-[var(--text)]">
                                  {lang === "bn" ? "ইনপুট:" : "Input:"}
                                </strong>{" "}
                                {r.inputDisplay}
                              </div>
                              <div>
                                <strong className="text-[var(--text)]">
                                  {lang === "bn" ? "প্রত্যাশিত:" : "Expected:"}
                                </strong>{" "}
                                <span className="text-emerald-600 dark:text-emerald-400">{r.expected}</span>
                              </div>
                              <div>
                                <strong className="text-[var(--text)]">
                                  {lang === "bn" ? "প্রাপ্ত:" : "Actual:"}
                                </strong>{" "}
                                <span className={r.passed ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}>
                                  {r.actual}
                                </span>
                              </div>
                            </div>

                            {r.stdout && (
                              <pre className="overflow-x-auto rounded-lg bg-[#1e1e1e] p-2 font-mono-code text-[10px] text-slate-200">
                                {`stdout:\n${r.stdout}`}
                              </pre>
                            )}
                            {r.error && (
                              <pre className="overflow-x-auto rounded-lg bg-[#1e1e1e] p-2 font-mono-code text-[10px] text-rose-300">
                                {r.error}
                              </pre>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Remote / Local Compiler API Output */}
                  {!running && remoteResult && (
                    <div className="space-y-3">
                      <div
                        role={remoteResult.ok ? undefined : "alert"}
                        className={`rounded-xl border p-3 ${
                          remoteResult.ok
                            ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                            : remoteResult.error === "remote-judge-disabled"
                            ? "border-amber-500/40 bg-amber-500/15 text-amber-800 dark:text-amber-200"
                            : "border-rose-500/40 bg-rose-500/15 text-rose-700 dark:text-rose-300"
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 font-bold">
                          <span className="inline-flex items-center gap-1.5">
                            {remoteResult.ok ? (
                              <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                            ) : remoteResult.error === "remote-judge-disabled" ? (
                              <ShieldAlert className="h-4 w-4 text-amber-500 shrink-0" />
                            ) : (
                              <XCircle className="h-4 w-4 text-rose-500 shrink-0" />
                            )}
                            <span>
                              {remoteResult.ok
                                ? remoteResult.status ?? "Accepted"
                                : remoteResult.error === "remote-judge-disabled"
                                ? lang === "bn"
                                  ? "রিমোট কম্পাইলার API নিষ্ক্রিয় আছে"
                                  : "Remote Compiler API Disabled"
                                : remoteResult.status ?? remoteResult.error ?? "Execution Failed"}
                            </span>
                          </span>
                          {(remoteResult.timeMs !== undefined || (remoteResult.exitCode !== undefined && remoteResult.exitCode !== null)) && (
                            <span className="font-mono-code text-[10px] opacity-85">
                              {remoteResult.timeMs !== undefined ? `${remoteResult.timeMs} ms` : ""}
                              {remoteResult.timeMs !== undefined && remoteResult.exitCode !== undefined && remoteResult.exitCode !== null ? " · " : ""}
                              {remoteResult.exitCode !== undefined && remoteResult.exitCode !== null ? `exit ${remoteResult.exitCode}` : ""}
                            </span>
                          )}
                        </div>
                        {remoteResult.message && (
                          <p className="mt-1 text-xs leading-relaxed">
                            <RichText text={remoteResult.message[lang]} />
                          </p>
                        )}
                      </div>

                      {remoteResult.compileOutput && (
                        <pre className="overflow-x-auto rounded-xl bg-[#1e1e1e] p-3 font-mono-code text-[11px] text-amber-300">
                          {`compile:\n${remoteResult.compileOutput}`}
                        </pre>
                      )}
                      {remoteResult.stdout && (
                        <pre className="overflow-x-auto rounded-xl bg-[#1e1e1e] p-3 font-mono-code text-[11px] text-emerald-300">
                          {`stdout:\n${remoteResult.stdout}`}
                        </pre>
                      )}
                      {remoteResult.stderr && (
                        <pre className="overflow-x-auto rounded-xl bg-[#1e1e1e] p-3 font-mono-code text-[11px] text-rose-300">
                          {`stderr:\n${remoteResult.stderr}`}
                        </pre>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
