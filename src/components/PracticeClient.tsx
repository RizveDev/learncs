"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ArrowUpDown,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Code2,
  EyeOff,
  Filter,
  FlaskConical,
  LayoutList,
  Search,
  Shuffle,
  Sparkles,
  Table2,
  Trophy,
  X,
  XCircle,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { EXERCISES } from "@/data/exercises";
import { ALL_PROBLEMS } from "@/data/problems";
import { DSA_PATTERNS, PLANNED_PROBLEMS } from "@/data/problems/patterns";
import type {
  DsaProblem,
  ExerciseItem,
  ProblemDifficulty,
  ProblemPatternId,
  SkillTier,
} from "@/types/content";
import { RichText } from "./RichText";

type TopMode = "arena" | "triage";
type ArenaView = "accordion" | "table";
type StatusFilter = "ALL" | "SOLVED" | "TODO" | "SAVED";
type RatingRange = "ALL" | "800-1000" | "1001-1400" | "1401-2200";
type SortBy = "rating-asc" | "rating-desc" | "number" | "difficulty" | "pattern" | "status";

const DIFF_ORDER: Record<ProblemDifficulty, number> = {
  Easy: 1,
  Medium: 2,
  Hard: 3,
};

const PATTERN_MAP = new Map(DSA_PATTERNS.map((p) => [p.id, p]));

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

function toBengaliDigits(value: number): string {
  return String(value).replace(/\d/g, (digit) => BN_DIGITS[Number(digit)]);
}

function getDiffLabel(diff: ProblemDifficulty, lang: "bn" | "en"): string {
  if (lang === "en") return diff;
  if (diff === "Easy") return "সহজ";
  if (diff === "Medium") return "মাঝারি";
  return "কঠিন";
}

function getDiffBadgeClass(diff: ProblemDifficulty): string {
  if (diff === "Easy") {
    return "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/25";
  }
  if (diff === "Medium") {
    return "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/25";
  }
  return "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/25";
}

function getRatingBadgeClass(rating: number): string {
  if (rating < 1000) {
    return "bg-slate-500/15 text-slate-700 dark:text-slate-300 border-slate-500/30";
  }
  if (rating < 1200) {
    return "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30";
  }
  if (rating < 1400) {
    return "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/30";
  }
  if (rating < 1600) {
    return "bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30";
  }
  if (rating < 1900) {
    return "bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30";
  }
  return "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30";
}

function getOptimalComplexity(problem: DsaProblem): { time: string; space: string } {
  const optimal =
    problem.approaches.find((a) => a.badge === "Optimal") ??
    problem.approaches[problem.approaches.length - 1];
  return {
    time: optimal?.timeComplexity ?? "-",
    space: optimal?.spaceComplexity ?? "-",
  };
}

function matchesRatingRange(rating: number, range: RatingRange): boolean {
  if (range === "ALL") return true;
  if (range === "800-1000") return rating >= 800 && rating <= 1000;
  if (range === "1001-1400") return rating >= 1001 && rating <= 1400;
  return rating >= 1401 && rating <= 2200;
}

export function PracticeClient() {
  const router = useRouter();
  const {
    lang,
    mounted,
    solvedExercises,
    recordExerciseSolved,
    solvedProblems,
    bookmarkedProblems,
    toggleProblemSolved,
    toggleProblemBookmark,
  } = useApp();

  // Top mode switcher
  const [mode, setMode] = useState<TopMode>("arena");

  // Arena view & filter state
  const [view, setView] = useState<ArenaView>("accordion");
  const [search, setSearch] = useState("");
  const [patternFilter, setPatternFilter] = useState<"ALL" | ProblemPatternId>("ALL");
  const [diffFilter, setDiffFilter] = useState<"ALL" | ProblemDifficulty>("ALL");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");
  const [ratingRange, setRatingRange] = useState<RatingRange>("ALL");
  const [sortBy, setSortBy] = useState<SortBy>("rating-asc");
  const [expandedPatterns, setExpandedPatterns] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    DSA_PATTERNS.forEach((p, idx) => {
      initial[p.id] = idx < 4;
    });
    return initial;
  });

  // Systems Triage (existing 16 MCQs) state
  const [tierFilter, setTierFilter] = useState<"ALL" | SkillTier>("ALL");
  const [mysteryMode, setMysteryMode] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);

  // Derived Arena stats
  const totalLive = ALL_PROBLEMS.length;
  const solvedCount = mounted ? solvedProblems.filter((s) => ALL_PROBLEMS.some((p) => p.slug === s)).length : 0;
  const savedCount = mounted ? bookmarkedProblems.filter((s) => ALL_PROBLEMS.some((p) => p.slug === s)).length : 0;
  const solvedPct = totalLive > 0 ? Math.round((solvedCount / totalLive) * 100) : 0;

  const diffStats = useMemo(() => {
    const counts: Record<ProblemDifficulty, { done: number; total: number }> = {
      Easy: { done: 0, total: 0 },
      Medium: { done: 0, total: 0 },
      Hard: { done: 0, total: 0 },
    };
    ALL_PROBLEMS.forEach((p) => {
      counts[p.difficulty].total += 1;
      if (mounted && solvedProblems.includes(p.slug)) {
        counts[p.difficulty].done += 1;
      }
    });
    return counts;
  }, [mounted, solvedProblems]);

  const hasActiveFilters =
    search.trim() !== "" ||
    patternFilter !== "ALL" ||
    diffFilter !== "ALL" ||
    statusFilter !== "ALL" ||
    ratingRange !== "ALL";

  const clearFilters = () => {
    setSearch("");
    setPatternFilter("ALL");
    setDiffFilter("ALL");
    setStatusFilter("ALL");
    setRatingRange("ALL");
  };

  // Filtered & sorted live problems
  const filteredProblems = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = ALL_PROBLEMS.filter((p) => {
      if (patternFilter !== "ALL" && p.patternId !== patternFilter) return false;
      if (diffFilter !== "ALL" && p.difficulty !== diffFilter) return false;
      if (!matchesRatingRange(p.rating, ratingRange)) return false;

      const isSolved = mounted && solvedProblems.includes(p.slug);
      const isSaved = mounted && bookmarkedProblems.includes(p.slug);
      if (statusFilter === "SOLVED" && !isSolved) return false;
      if (statusFilter === "TODO" && isSolved) return false;
      if (statusFilter === "SAVED" && !isSaved) return false;

      if (q) {
        const pat = PATTERN_MAP.get(p.patternId);
        const hay = `${p.number} ${p.slug} ${p.title.en} ${p.title.bn} ${p.rating} ${p.difficulty} ${pat?.title.en ?? ""} ${pat?.title.bn ?? ""} ${pat?.shortTitle ?? ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list].sort((a, b) => {
      if (sortBy === "rating-asc") return a.rating - b.rating || a.number - b.number;
      if (sortBy === "rating-desc") return b.rating - a.rating || a.number - b.number;
      if (sortBy === "number") return a.number - b.number;
      if (sortBy === "difficulty") return DIFF_ORDER[a.difficulty] - DIFF_ORDER[b.difficulty] || a.rating - b.rating;
      if (sortBy === "pattern") {
        const pa = PATTERN_MAP.get(a.patternId)?.order ?? 99;
        const pb = PATTERN_MAP.get(b.patternId)?.order ?? 99;
        return pa - pb || a.rating - b.rating;
      }
      const sa = mounted && solvedProblems.includes(a.slug) ? 1 : 0;
      const sb = mounted && solvedProblems.includes(b.slug) ? 1 : 0;
      return sa - sb || a.rating - b.rating;
    });

    return sorted;
  }, [search, patternFilter, diffFilter, statusFilter, ratingRange, sortBy, mounted, solvedProblems, bookmarkedProblems]);

  // Filtered planned problems (shown inside Accordion when not filtering for Solved/Saved)
  const filteredPlanned = useMemo(() => {
    if (statusFilter === "SOLVED" || statusFilter === "SAVED") return [];
    const q = search.trim().toLowerCase();
    return PLANNED_PROBLEMS.filter((item) => {
      if (patternFilter !== "ALL" && item.patternId !== patternFilter) return false;
      if (diffFilter !== "ALL" && item.difficulty !== diffFilter) return false;
      if (!matchesRatingRange(item.rating, ratingRange)) return false;
      if (q) {
        const pat = PATTERN_MAP.get(item.patternId);
        const hay = `${item.title.en} ${item.title.bn} ${item.rating} ${item.difficulty} ${pat?.title.en ?? ""} ${pat?.title.bn ?? ""} ${pat?.shortTitle ?? ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [search, patternFilter, diffFilter, statusFilter, ratingRange]);

  const handleRandomUnsolvedProblem = () => {
    const unsolved = ALL_PROBLEMS.filter((p) => !(mounted && solvedProblems.includes(p.slug)));
    const pool = unsolved.length > 0 ? unsolved : ALL_PROBLEMS;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (pick) router.push(`/practice/${pick.slug}`);
  };

  const togglePatternExpand = (id: string) => {
    setExpandedPatterns((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandAllPatterns = () => {
    const next: Record<string, boolean> = {};
    DSA_PATTERNS.forEach((p) => {
      next[p.id] = true;
    });
    setExpandedPatterns(next);
  };

  const collapseAllPatterns = () => {
    setExpandedPatterns({});
  };

  // Systems Triage derived state
  const mysteryPool = useMemo(() => EXERCISES.filter((e) => Boolean(e.mysteryHint)), []);
  const filteredExercises = useMemo(() => {
    const base = mysteryMode ? mysteryPool : EXERCISES;
    return base.filter((e) => tierFilter === "ALL" || e.tier === tierFilter);
  }, [mysteryMode, mysteryPool, tierFilter]);

  const activeEx: ExerciseItem | undefined =
    filteredExercises.find((e) => e.id === activeId) ?? filteredExercises[0];

  const pickRandomExercise = () => {
    const pool = filteredExercises.filter((e) => !solvedExercises.includes(e.id));
    const list = pool.length ? pool : filteredExercises;
    const rand = list[Math.floor(Math.random() * list.length)];
    if (rand) {
      setActiveId(rand.id);
      setSelectedOpt(null);
    }
  };

  const handleTriageAnswer = (idx: number) => {
    if (!activeEx) return;
    setSelectedOpt(idx);
    if (idx === activeEx.correctIndex) {
      recordExerciseSolved(activeEx.id, activeEx.tier, mysteryMode);
    }
  };

  const tierColor = (t: SkillTier) =>
    t === "Apprentice"
      ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
      : t === "Practitioner"
      ? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
      : "bg-rose-500/15 text-rose-700 dark:text-rose-300";

  return (
    <div
      className={`mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8 space-y-6 transition-opacity duration-150 ${
        mounted ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Top Header + Mode Switcher */}
      <header className="flex flex-col gap-5 border-b border-[var(--border)] pb-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="font-mono-code text-xs font-bold tracking-wider text-emerald-600 dark:text-emerald-400">
              {mode === "arena"
                ? lang === "bn"
                  ? "প্রবলেম সলভিং অ্যারেনা · ১৮টি DSA প্যাটার্ন"
                  : "PROBLEM SOLVING ARENA · 18 DSA PATTERNS"
                : lang === "bn"
                ? "প্র্যাকটিস ও ট্রায়াজ ল্যাব"
                : "PRACTICE & TRIAGE LABS"}
            </span>
            <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight">
              {mode === "arena"
                ? lang === "bn"
                  ? "প্রবলেম সলভিং অ্যারেনা ও স্টাডি ল্যাব"
                  : "Problem Solving Arena & Study Lab"
                : lang === "bn"
                ? "এক্সারসাইজ হাব ও মিস্ট্রি চ্যালেঞ্জ"
                : "Practice Hub & Mystery Triage"}
            </h1>
            <p className="mt-1.5 text-sm text-[var(--text-muted)] leading-relaxed">
              {mode === "arena"
                ? lang === "bn"
                  ? "১৮টি মূল DSA প্যাটার্ন, Codeforces-স্টাইল রেটিং (800–2200), ব্রুট ফোর্স → অপ্টিমাল গভীর এডিটোরিয়াল এবং ব্রাউজার JS স্যান্ডবক্স রানার।"
                  : "Master 18 core DSA patterns with Codeforces-style ratings (800–2200), Brute Force → Optimal study guides, and an instant browser JS sandbox."
                : lang === "bn"
                ? "অ্যাপ্রেন্টিস / প্র্যাকটিশনার / এক্সপার্ট লেভেলে বাস্তব বাগ, কনকারেন্সি ও AI সিকিউরিটি সমস্যা সমাধান করো।"
                : "Train across Apprentice, Practitioner, and Expert debugging, systems, and AI-security triage cases."}
            </p>
          </div>

          {/* Primary Top Mode Switcher */}
          <div
            role="tablist"
            aria-label={lang === "bn" ? "প্র্যাকটিস মোড" : "Practice mode"}
            className="inline-flex rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)] p-1 shadow-sm"
          >
            <button
              role="tab"
              aria-selected={mode === "arena"}
              onClick={() => setMode("arena")}
              className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                mode === "arena"
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              <Code2 className="h-4 w-4" />
              <span>
                {lang === "bn"
                  ? `প্রবলেম সলভিং অ্যারেনা (${totalLive} লাইভ)`
                  : `Problem Solving Arena (${totalLive} Live)`}
              </span>
            </button>
            <button
              role="tab"
              aria-selected={mode === "triage"}
              onClick={() => setMode("triage")}
              className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                mode === "triage"
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              <FlaskConical className="h-4 w-4" />
              <span>
                {lang === "bn"
                  ? `সিস্টেমস ট্রায়াজ (${EXERCISES.length})`
                  : `Systems Triage (${EXERCISES.length})`}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* =======================================================
          MODE 1: PROBLEM SOLVING ARENA
         ======================================================= */}
      {mode === "arena" && (
        <div className="space-y-5">
          {/* Arena Dashboard Strip */}
          <section className="grid gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm lg:grid-cols-12 lg:items-center">
            {/* Progress block */}
            <div className="lg:col-span-4 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-[var(--text-muted)]">
                  {lang === "bn" ? "মোট সমাধান অগ্রগতি" : "Arena Progress"}
                </span>
                <span className="font-mono-code text-emerald-600 dark:text-emerald-400">
                  {solvedCount} / {totalLive} ({solvedPct}%)
                </span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-[var(--surface-alt)] border border-[var(--border)]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-300"
                  style={{ width: `${solvedPct}%` }}
                />
              </div>
              {PLANNED_PROBLEMS.length === 0 ? (
                <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                  <Sparkles className="h-3 w-3 shrink-0 text-emerald-500" />
                  <span>
                    {lang === "bn"
                      ? `${toBengaliDigits(DSA_PATTERNS.length)}টি প্যাটার্ন · ${toBengaliDigits(totalLive)}/${toBengaliDigits(totalLive)} সম্পূর্ণ লাইভ!`
                      : `${DSA_PATTERNS.length} patterns · All ${totalLive} problems live!`}
                  </span>
                </div>
              ) : (
                <p className="text-[11px] text-[var(--text-muted)]">
                  {lang === "bn"
                    ? `${DSA_PATTERNS.length}টি প্যাটার্ন · ${PLANNED_PROBLEMS.length}টি রোডম্যাপে পরিকল্পিত`
                    : `${DSA_PATTERNS.length} patterns · ${PLANNED_PROBLEMS.length} planned next`}
                </p>
              )}
            </div>

            {/* Difficulty & Bookmark pills */}
            <div className="flex flex-wrap items-center gap-2 lg:col-span-5 lg:justify-center">
              {(["Easy", "Medium", "Hard"] as ProblemDifficulty[]).map((diff) => (
                <button
                  key={diff}
                  onClick={() => setDiffFilter(diffFilter === diff ? "ALL" : diff)}
                  aria-label={
                    lang === "bn"
                      ? `${getDiffLabel(diff, lang)} ফিল্টার (${diffStats[diff].done}/${diffStats[diff].total})`
                      : `Filter ${diff} (${diffStats[diff].done}/${diffStats[diff].total})`
                  }
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                    getDiffBadgeClass(diff)
                  } ${diffFilter === diff ? "ring-2 ring-emerald-500/50" : "hover:opacity-90"}`}
                >
                  <span>{getDiffLabel(diff, lang)}</span>
                  <span className="font-mono-code opacity-85">
                    {diffStats[diff].done}/{diffStats[diff].total}
                  </span>
                </button>
              ))}

              <button
                onClick={() => setStatusFilter(statusFilter === "SAVED" ? "ALL" : "SAVED")}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                  statusFilter === "SAVED"
                    ? "border-amber-500 bg-amber-500/20 text-amber-700 dark:text-amber-300"
                    : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                <Bookmark className={`h-3.5 w-3.5 ${savedCount > 0 ? "fill-amber-400 text-amber-500" : ""}`} />
                <span className="font-mono-code">{savedCount}</span>
                <span>{lang === "bn" ? "সেভড" : "Saved"}</span>
              </button>
            </div>

            {/* Random CTA + View Toggle */}
            <div className="flex flex-wrap items-center gap-2 lg:col-span-3 lg:justify-end">
              <button
                onClick={handleRandomUnsolvedProblem}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700 cursor-pointer"
              >
                <Shuffle className="h-3.5 w-3.5" />
                <span>{lang === "bn" ? "র‍্যান্ডম আনসলভড" : "Random Unsolved"}</span>
              </button>

              <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-0.5">
                <button
                  onClick={() => setView("accordion")}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition cursor-pointer ${
                    view === "accordion"
                      ? "bg-[var(--surface)] text-emerald-600 dark:text-emerald-400 shadow-sm"
                      : "text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                  title={lang === "bn" ? "প্যাটার্ন অ্যাকর্ডিয়ন" : "Pattern Accordion"}
                  aria-label={lang === "bn" ? "প্যাটার্ন অ্যাকর্ডিয়ন ভিউ" : "Pattern Accordion view"}
                >
                  <LayoutList className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{lang === "bn" ? "প্যাটার্ন" : "Patterns"}</span>
                </button>
                <button
                  onClick={() => setView("table")}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition cursor-pointer ${
                    view === "table"
                      ? "bg-[var(--surface)] text-emerald-600 dark:text-emerald-400 shadow-sm"
                      : "text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                  title={lang === "bn" ? "ফ্ল্যাট টেবিল" : "Flat Table"}
                  aria-label={lang === "bn" ? "ফ্ল্যাট টেবিল ভিউ" : "Flat Table view"}
                >
                  <Table2 className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{lang === "bn" ? "টেবিল" : "Table"}</span>
                </button>
              </div>
            </div>
          </section>

          {/* Filter & Sort Toolbar */}
          <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 space-y-3 shadow-sm">
            <div className="grid gap-3 md:grid-cols-12">
              {/* Search */}
              <div className="relative md:col-span-4">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  aria-label={lang === "bn" ? "প্রবলেম খুঁজো" : "Search problems"}
                  placeholder={lang === "bn" ? "শিরোনাম, প্যাটার্ন, নম্বর বা রেটিং খুঁজো..." : "Search title, pattern, slug, or rating..."}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] py-2 pl-9 pr-8 text-xs font-medium text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-emerald-500 focus:outline-none"
                />
                {search && (
                  <button
                    onClick={() => setSearch("")}
                    aria-label={lang === "bn" ? "সার্চ মুছো" : "Clear search"}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* Pattern dropdown */}
              <div className="md:col-span-3">
                <select
                  aria-label={lang === "bn" ? "প্যাটার্ন অনুযায়ী ফিল্টার" : "Filter by pattern"}
                  value={patternFilter}
                  onChange={(e) => setPatternFilter(e.target.value as "ALL" | ProblemPatternId)}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs font-semibold text-[var(--text)] focus:border-emerald-500 focus:outline-none cursor-pointer"
                >
                  <option value="ALL">
                    {lang === "bn" ? `সব প্যাটার্ন (${DSA_PATTERNS.length})` : `All Patterns (${DSA_PATTERNS.length})`}
                  </option>
                  {DSA_PATTERNS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.order}. {p.title[lang]}
                    </option>
                  ))}
                </select>
              </div>

              {/* Rating range */}
              <div className="md:col-span-2">
                <select
                  aria-label={lang === "bn" ? "রেটিং রেঞ্জ অনুযায়ী ফিল্টার" : "Filter by rating range"}
                  value={ratingRange}
                  onChange={(e) => setRatingRange(e.target.value as RatingRange)}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs font-semibold text-[var(--text)] focus:border-emerald-500 focus:outline-none cursor-pointer"
                >
                  <option value="ALL">{lang === "bn" ? "সব রেটিং" : "All Ratings"}</option>
                  <option value="800-1000">800–1000</option>
                  <option value="1001-1400">1001–1400</option>
                  <option value="1401-2200">1401–2200</option>
                </select>
              </div>

              {/* Sort dropdown */}
              <div className="relative md:col-span-3">
                <ArrowUpDown className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
                <select
                  aria-label={lang === "bn" ? "প্রবলেম সর্ট করো" : "Sort problems"}
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortBy)}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] py-2 pl-8 pr-3 text-xs font-semibold text-[var(--text)] focus:border-emerald-500 focus:outline-none cursor-pointer"
                >
                  <option value="rating-asc">{lang === "bn" ? "সর্ট: রেটিং ↑ (সহজ → কঠিন)" : "Sort: Rating ↑"}</option>
                  <option value="rating-desc">{lang === "bn" ? "সর্ট: রেটিং ↓ (কঠিন → সহজ)" : "Sort: Rating ↓"}</option>
                  <option value="number">{lang === "bn" ? "সর্ট: নম্বর (#)" : "Sort: # Number"}</option>
                  <option value="difficulty">{lang === "bn" ? "সর্ট: কঠিনতা" : "Sort: Difficulty"}</option>
                  <option value="pattern">{lang === "bn" ? "সর্ট: প্যাটার্ন" : "Sort: Pattern"}</option>
                  <option value="status">{lang === "bn" ? "সর্ট: অবস্থা" : "Sort: Status"}</option>
                </select>
              </div>
            </div>

            {/* Quick status/difficulty pills + meta row */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                <Filter className="mr-1 h-3.5 w-3.5 text-[var(--text-muted)]" />
                {(["ALL", "SOLVED", "TODO", "SAVED"] as StatusFilter[]).map((st) => (
                  <button
                    key={st}
                    onClick={() => setStatusFilter(st)}
                    className={`rounded-lg border px-2.5 py-1 font-bold transition cursor-pointer ${
                      statusFilter === st
                        ? "border-emerald-500 bg-emerald-600 text-white"
                        : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)] hover:text-[var(--text)]"
                    }`}
                  >
                    {st === "ALL"
                      ? lang === "bn"
                        ? "সব"
                        : "All"
                      : st === "SOLVED"
                      ? lang === "bn"
                        ? "সমাধানকৃত"
                        : "Solved"
                      : st === "TODO"
                      ? lang === "bn"
                        ? "বাকি আছে"
                        : "Todo"
                      : lang === "bn"
                      ? "সেভড"
                      : "Saved"}
                  </button>
                ))}

                <span className="mx-1 h-3.5 w-px bg-[var(--border)]" />

                {(["ALL", "Easy", "Medium", "Hard"] as const).map((df) => (
                  <button
                    key={df}
                    onClick={() => setDiffFilter(df)}
                    className={`rounded-lg border px-2.5 py-1 font-bold transition cursor-pointer ${
                      diffFilter === df
                        ? "border-emerald-500 bg-emerald-600 text-white"
                        : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)] hover:text-[var(--text)]"
                    }`}
                  >
                    {df === "ALL" ? (lang === "bn" ? "সব লেভেল" : "All Diff") : getDiffLabel(df, lang)}
                  </button>
                ))}

                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="ml-1 inline-flex items-center gap-1 rounded-lg px-2 py-1 font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                  >
                    <X className="h-3 w-3" />
                    {lang === "bn" ? "রিসেট" : "Reset"}
                  </button>
                )}
              </div>

              <div className="flex items-center gap-3 text-[11px] font-semibold text-[var(--text-muted)]">
                <span className="font-mono-code">
                  {filteredProblems.length} / {totalLive} {lang === "bn" ? "লাইভ" : "live"}
                </span>
                {view === "accordion" && (
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={expandAllPatterns}
                      className="text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
                    >
                      {lang === "bn" ? "সব খোলো" : "Expand all"}
                    </button>
                    <span>·</span>
                    <button
                      onClick={collapseAllPatterns}
                      className="hover:text-[var(--text)] hover:underline cursor-pointer"
                    >
                      {lang === "bn" ? "বন্ধ করো" : "Collapse"}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* FLAT TABLE VIEW */}
          {view === "table" && (
            <section className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[820px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[var(--border)] bg-[var(--surface-alt)] text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                      <th className="w-12 px-3 py-3 text-center">{lang === "bn" ? "অবস্থা" : "Status"}</th>
                      <th className="w-12 px-2 py-3 text-center">{lang === "bn" ? "সেভ" : "Save"}</th>
                      <th className="w-12 px-2 py-3">#</th>
                      <th className="px-3 py-3">{lang === "bn" ? "প্রবলেম" : "Problem"}</th>
                      <th className="px-3 py-3">{lang === "bn" ? "প্যাটার্ন" : "Pattern"}</th>
                      <th className="w-24 px-3 py-3">{lang === "bn" ? "কঠিনতা" : "Difficulty"}</th>
                      <th className="w-24 px-3 py-3">{lang === "bn" ? "রেটিং" : "Rating"}</th>
                      <th className="w-36 px-3 py-3">{lang === "bn" ? "অপ্টিমাল (T/S)" : "Optimal (T/S)"}</th>
                      <th className="w-24 px-3 py-3 text-right">{lang === "bn" ? "কাজ" : "Action"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border)]">
                    {filteredProblems.map((problem) => {
                      const isSolved = mounted && solvedProblems.includes(problem.slug);
                      const isSaved = mounted && bookmarkedProblems.includes(problem.slug);
                      const pat = PATTERN_MAP.get(problem.patternId);
                      const opt = getOptimalComplexity(problem);
                      return (
                        <tr
                          key={problem.slug}
                          className="transition hover:bg-[var(--surface-alt)]/60"
                        >
                          <td className="px-3 py-3 text-center">
                            <button
                              onClick={() => toggleProblemSolved(problem.slug)}
                              aria-label={
                                lang === "bn"
                                  ? isSolved
                                    ? `${problem.title.bn} অসমাধানকৃত চিহ্নিত করো`
                                    : `${problem.title.bn} সমাধানকৃত চিহ্নিত করো`
                                  : isSolved
                                  ? `Mark ${problem.title.en} unsolved`
                                  : `Mark ${problem.title.en} solved`
                              }
                              className="inline-flex cursor-pointer"
                            >
                              {isSolved ? (
                                <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500" />
                              ) : (
                                <Circle className="h-4.5 w-4.5 text-[var(--text-muted)]/50 hover:text-emerald-500" />
                              )}
                            </button>
                          </td>
                          <td className="px-2 py-3 text-center">
                            <button
                              onClick={() => toggleProblemBookmark(problem.slug)}
                              aria-label={
                                lang === "bn"
                                  ? isSaved
                                    ? `${problem.title.bn} বুকমার্ক সরাও`
                                    : `${problem.title.bn} বুকমার্ক করো`
                                  : isSaved
                                  ? `Remove bookmark for ${problem.title.en}`
                                  : `Bookmark ${problem.title.en}`
                              }
                              className="inline-flex cursor-pointer"
                            >
                              <Bookmark
                                className={`h-4 w-4 transition ${
                                  isSaved
                                    ? "fill-amber-400 text-amber-500"
                                    : "text-[var(--text-muted)]/50 hover:text-amber-500"
                                }`}
                              />
                            </button>
                          </td>
                          <td className="px-2 py-3 font-mono-code font-bold text-[var(--text-muted)]">
                            {problem.number}
                          </td>
                          <td className="px-3 py-3">
                            <Link
                              href={`/practice/${problem.slug}`}
                              className="inline-block font-bold text-[var(--text)] transition hover:text-emerald-600 dark:hover:text-emerald-400"
                            >
                              <RichText text={problem.title[lang]} />
                            </Link>
                            <p className="mt-0.5 line-clamp-1 text-[11px] text-[var(--text-muted)]">
                              <RichText text={problem.summary[lang]} />
                            </p>
                          </td>
                          <td className="px-3 py-3">
                            <span className="inline-flex rounded-md border border-[var(--border)] bg-[var(--surface-alt)] px-2 py-0.5 text-[11px] font-semibold text-[var(--text-muted)] whitespace-nowrap">
                              {lang === "bn"
                                ? pat?.title.bn ?? problem.patternId
                                : pat?.shortTitle ?? problem.patternId}
                            </span>
                          </td>
                          <td className="px-3 py-3">
                            <span className={`inline-flex rounded-md border px-2 py-0.5 text-[11px] font-bold ${getDiffBadgeClass(problem.difficulty)}`}>
                              {getDiffLabel(problem.difficulty, lang)}
                            </span>
                          </td>
                          <td className="px-3 py-3">
                            <span className={`inline-flex rounded-md border px-2 py-0.5 font-mono-code text-[11px] font-bold ${getRatingBadgeClass(problem.rating)}`}>
                              {problem.rating}
                            </span>
                          </td>
                          <td className="px-3 py-3 font-mono-code text-[11px] text-[var(--text-muted)] whitespace-nowrap">
                            {opt.time} <span className="opacity-50">/</span> {opt.space}
                          </td>
                          <td className="px-3 py-3 text-right">
                            <Link
                              href={`/practice/${problem.slug}`}
                              aria-label={
                                lang === "bn"
                                  ? `সমাধান: ${problem.title.bn}`
                                  : `Solve: ${problem.title.en}`
                              }
                              className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1.5 text-[11px] font-bold text-white transition hover:bg-emerald-700 whitespace-nowrap"
                            >
                              <span>{lang === "bn" ? "সমাধান" : "Solve"}</span>
                              <ArrowRight className="h-3 w-3" />
                            </Link>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {filteredProblems.length === 0 && (
                <div className="p-10 text-center space-y-2">
                  <p className="text-sm font-bold text-[var(--text)]">
                    {lang === "bn" ? "ফিল্টারের সাথে কোনো লাইভ প্রবলেম মেলেনি।" : "No live problems match your current filters."}
                  </p>
                  <button
                    onClick={clearFilters}
                    className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
                  >
                    {lang === "bn" ? "সব ফিল্টার রিসেট করো" : "Clear all filters"}
                  </button>
                </div>
              )}
            </section>
          )}

          {/* PATTERN ACCORDION VIEW */}
          {view === "accordion" && (
            <section className="space-y-3">
              {DSA_PATTERNS.map((pattern) => {
                const liveInPattern = filteredProblems.filter((p) => p.patternId === pattern.id);
                const plannedInPattern = filteredPlanned.filter((p) => p.patternId === pattern.id);
                const totalPatternLive = ALL_PROBLEMS.filter((p) => p.patternId === pattern.id);
                const doneInPattern = mounted
                  ? totalPatternLive.filter((p) => solvedProblems.includes(p.slug)).length
                  : 0;

                if (hasActiveFilters && liveInPattern.length === 0 && plannedInPattern.length === 0) {
                  return null;
                }

                const isOpen = hasActiveFilters ? true : Boolean(expandedPatterns[pattern.id]);
                const pct =
                  totalPatternLive.length > 0
                    ? Math.round((doneInPattern / totalPatternLive.length) * 100)
                    : 0;

                return (
                  <div
                    key={pattern.id}
                    className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm transition"
                  >
                    {/* Accordion Header */}
                    <button
                      onClick={() => togglePatternExpand(pattern.id)}
                      className="flex w-full flex-wrap items-center justify-between gap-3 px-4 py-3.5 text-left transition hover:bg-[var(--surface-alt)]/60 cursor-pointer"
                    >
                      <div className="flex min-w-0 flex-1 items-start gap-3">
                        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] font-mono-code text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
                          {pattern.order}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h2 className="text-sm sm:text-base font-extrabold text-[var(--text)]">
                              <RichText text={pattern.title[lang]} />
                            </h2>
                            <span className="rounded-md bg-[var(--surface-alt)] px-1.5 py-0.5 font-mono-code text-[10px] font-bold text-[var(--text-muted)] border border-[var(--border)]">
                              {lang === "bn"
                                ? `${toBengaliDigits(totalPatternLive.length)}টি লাইভ${plannedInPattern.length > 0 ? ` · ${toBengaliDigits(plannedInPattern.length)}টি পরিকল্পিত` : ""}`
                                : `${totalPatternLive.length} live${plannedInPattern.length > 0 ? ` · ${plannedInPattern.length} planned` : ""}`}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-[var(--text-muted)] line-clamp-1">
                            <RichText text={pattern.whenToUse[lang]} />
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <div className="hidden sm:flex items-center gap-2">
                          <div className="h-2 w-20 overflow-hidden rounded-full bg-[var(--surface-alt)] border border-[var(--border)]">
                            <div
                              className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <span className="font-mono-code text-xs font-bold text-emerald-600 dark:text-emerald-400">
                            {doneInPattern}/{totalPatternLive.length}
                          </span>
                        </div>
                        {isOpen ? (
                          <ChevronDown className="h-4.5 w-4.5 text-[var(--text-muted)]" />
                        ) : (
                          <ChevronRight className="h-4.5 w-4.5 text-[var(--text-muted)]" />
                        )}
                      </div>
                    </button>

                    {/* Accordion Body */}
                    {isOpen && (
                      <div className="border-t border-[var(--border)] bg-[var(--surface-alt)]/30 p-3 space-y-2">
                        {pattern.prerequisites.length > 0 && (
                          <div className="flex flex-wrap items-center gap-1.5 px-1 pb-1 text-[11px] text-[var(--text-muted)]">
                            <span className="font-semibold">
                              {lang === "bn" ? "পূর্বশর্ত:" : "Prerequisites:"}
                            </span>
                            {pattern.prerequisites.map((pre) => {
                              const preMeta = PATTERN_MAP.get(pre);
                              return (
                                <span
                                  key={pre}
                                  className="rounded border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 text-[10px] font-medium"
                                >
                                  {preMeta ? preMeta.title[lang] : pre}
                                </span>
                              );
                            })}
                          </div>
                        )}

                        {/* Live Problem Rows */}
                        {liveInPattern.map((problem) => {
                          const isSolved = mounted && solvedProblems.includes(problem.slug);
                          const isSaved = mounted && bookmarkedProblems.includes(problem.slug);
                          const opt = getOptimalComplexity(problem);
                          return (
                            <div
                              key={problem.slug}
                              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 transition hover:border-emerald-500/50"
                            >
                              <div className="flex min-w-0 flex-1 items-center gap-2.5">
                                <button
                                  onClick={() => toggleProblemSolved(problem.slug)}
                                  aria-label={
                                    lang === "bn"
                                      ? isSolved
                                        ? `${problem.title.bn} অসমাধানকৃত চিহ্নিত করো`
                                        : `${problem.title.bn} সমাধানকৃত চিহ্নিত করো`
                                      : isSolved
                                      ? `Mark ${problem.title.en} unsolved`
                                      : `Mark ${problem.title.en} solved`
                                  }
                                  className="shrink-0 cursor-pointer"
                                >
                                  {isSolved ? (
                                    <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500" />
                                  ) : (
                                    <Circle className="h-4.5 w-4.5 text-[var(--text-muted)]/50 hover:text-emerald-500" />
                                  )}
                                </button>
                                <button
                                  onClick={() => toggleProblemBookmark(problem.slug)}
                                  aria-label={
                                    lang === "bn"
                                      ? isSaved
                                        ? `${problem.title.bn} বুকমার্ক সরাও`
                                        : `${problem.title.bn} বুকমার্ক করো`
                                      : isSaved
                                      ? `Remove bookmark for ${problem.title.en}`
                                      : `Bookmark ${problem.title.en}`
                                  }
                                  className="shrink-0 cursor-pointer"
                                >
                                  <Bookmark
                                    className={`h-4 w-4 ${
                                      isSaved
                                        ? "fill-amber-400 text-amber-500"
                                        : "text-[var(--text-muted)]/50 hover:text-amber-500"
                                    }`}
                                  />
                                </button>
                                <span className="font-mono-code text-xs font-bold text-[var(--text-muted)]">
                                  #{problem.number}
                                </span>
                                <Link
                                  href={`/practice/${problem.slug}`}
                                  className="min-w-0 flex-1 truncate text-sm font-bold text-[var(--text)] hover:text-emerald-600 dark:hover:text-emerald-400"
                                >
                                  <RichText text={problem.title[lang]} />
                                </Link>
                              </div>

                              <div className="flex flex-wrap items-center gap-2">
                                <span className="hidden md:inline font-mono-code text-[11px] text-[var(--text-muted)]">
                                  {opt.time} / {opt.space}
                                </span>
                                <span className={`rounded-md border px-2 py-0.5 text-[10px] font-bold ${getDiffBadgeClass(problem.difficulty)}`}>
                                  {getDiffLabel(problem.difficulty, lang)}
                                </span>
                                <span className={`rounded-md border px-2 py-0.5 font-mono-code text-[10px] font-bold ${getRatingBadgeClass(problem.rating)}`}>
                                  {problem.rating}
                                </span>
                                <Link
                                  href={`/practice/${problem.slug}`}
                                  aria-label={
                                    lang === "bn"
                                      ? `সমাধান: ${problem.title.bn}`
                                      : `Solve: ${problem.title.en}`
                                  }
                                  className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white transition hover:bg-emerald-700"
                                >
                                  <span>{lang === "bn" ? "সমাধান" : "Solve"}</span>
                                  <ArrowRight className="h-3 w-3" />
                                </Link>
                              </div>
                            </div>
                          );
                        })}

                        {/* Subtle Dashed Planned Cards */}
                        {plannedInPattern.map((item) => (
                          <div
                            key={item.id}
                            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-dashed border-[var(--border)] bg-[var(--surface)]/50 px-3.5 py-2 opacity-75"
                          >
                            <div className="flex min-w-0 flex-1 items-center gap-2.5">
                              <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-500/80" />
                              <span className="truncate text-xs font-semibold text-[var(--text-muted)]">
                                <RichText text={item.title[lang]} />
                              </span>
                              <span className="hidden sm:inline-flex rounded border border-amber-500/30 bg-amber-500/10 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                                {lang === "bn" ? "পরিকল্পিত · শীঘ্রই" : "Planned · Coming Next"}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="hidden md:inline font-mono-code text-[10px] text-[var(--text-muted)]">
                                {item.targetComplexity}
                              </span>
                              <span className={`rounded-md border px-1.5 py-0.5 text-[10px] font-bold opacity-80 ${getDiffBadgeClass(item.difficulty)}`}>
                                {getDiffLabel(item.difficulty, lang)}
                              </span>
                              <span className="rounded-md border border-[var(--border)] bg-[var(--surface-alt)] px-1.5 py-0.5 font-mono-code text-[10px] font-bold text-[var(--text-muted)]">
                                {item.rating}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {hasActiveFilters && filteredProblems.length === 0 && filteredPlanned.length === 0 && (
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-10 text-center space-y-2">
                  <p className="text-sm font-bold text-[var(--text)]">
                    {lang === "bn" ? "ফিল্টারের সাথে কোনো প্রবলেম মেলেনি।" : "No problems match your current filters."}
                  </p>
                  <button
                    onClick={clearFilters}
                    className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
                  >
                    {lang === "bn" ? "সব ফিল্টার রিসেট করো" : "Clear all filters"}
                  </button>
                </div>
              )}
            </section>
          )}
        </div>
      )}

      {/* =======================================================
          MODE 2: SYSTEMS TRIAGE (16 EXISTING MCQs PRESERVED)
         ======================================================= */}
      {mode === "triage" && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <Filter className="h-3.5 w-3.5 text-[var(--text-muted)]" />
              {(["ALL", "Apprentice", "Practitioner", "Expert"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => {
                    setTierFilter(t);
                    setSelectedOpt(null);
                  }}
                  className={`rounded-lg border px-3 py-1 font-bold cursor-pointer ${
                    tierFilter === t
                      ? "border-emerald-500 bg-emerald-500 text-white"
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]"
                  }`}
                >
                  {t}
                </button>
              ))}
              <span className="ml-2 font-mono-code font-bold text-emerald-600 dark:text-emerald-400">
                {mounted ? solvedExercises.length : 0} / {EXERCISES.length} {lang === "bn" ? "সমাধানকৃত" : "Solved"}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => {
                  setMysteryMode((m) => !m);
                  setSelectedOpt(null);
                  setActiveId(null);
                }}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                  mysteryMode
                    ? "border-fuchsia-500 bg-fuchsia-600 text-white shadow"
                    : "border-[var(--border)] bg-[var(--surface)] hover:border-fuchsia-500"
                }`}
              >
                <EyeOff className="h-4 w-4" />
                {mysteryMode
                  ? lang === "bn"
                    ? "মিস্ট্রি মোড: চালু"
                    : "Mystery Mode: ON"
                  : lang === "bn"
                  ? "মিস্ট্রি ট্রায়াজ মোড"
                  : "Mystery Triage Mode"}
              </button>

              <button
                onClick={pickRandomExercise}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
              >
                <Shuffle className="h-4 w-4" />
                {lang === "bn" ? "র‍্যান্ডম আনসলভড" : "Random Unsolved"}
              </button>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-5 max-h-[600px] overflow-y-auto pr-1">
              {filteredExercises.map((ex, idx) => {
                const solved = mounted && solvedExercises.includes(ex.id);
                const selected = activeEx?.id === ex.id;
                return (
                  <button
                    key={ex.id}
                    onClick={() => {
                      setActiveId(ex.id);
                      setSelectedOpt(null);
                    }}
                    className={`flex w-full items-start justify-between gap-2 rounded-xl border p-3.5 text-left transition cursor-pointer ${
                      selected
                        ? "border-emerald-500 bg-emerald-500/10"
                        : "border-[var(--border)] bg-[var(--surface)] hover:border-emerald-500/50"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className={`rounded px-1.5 py-0.5 text-[9px] font-bold ${tierColor(ex.tier)}`}>
                          {ex.tier}
                        </span>
                        <span className="text-[10px] font-mono-code text-[var(--text-muted)]">
                          {mysteryMode ? `MYSTERY #${idx + 1}` : ex.category}
                        </span>
                      </div>
                      <div className="mt-1 text-sm font-bold truncate">
                        {mysteryMode && !solved
                          ? lang === "bn"
                            ? `অজানা কেস #${idx + 1}`
                            : `Unknown Case #${idx + 1}`
                          : ex.title[lang]}
                      </div>
                    </div>
                    {solved && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />}
                  </button>
                );
              })}
            </div>

            {activeEx && (
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${tierColor(activeEx.tier)}`}>
                      {activeEx.tier}
                    </span>
                    <span className="rounded-full bg-[var(--surface-alt)] px-2.5 py-0.5 font-mono-code text-[10px] font-bold text-[var(--text-muted)]">
                      {mysteryMode && selectedOpt !== activeEx.correctIndex ? "??? HIDDEN CLASS" : activeEx.category}
                    </span>
                  </div>
                  <span className="font-mono-code text-xs font-bold text-amber-500">+{activeEx.xp} XP</span>
                </div>

                <h2 className="text-xl font-extrabold">
                  {mysteryMode && selectedOpt !== activeEx.correctIndex
                    ? lang === "bn"
                      ? "রহস্যময় প্রোডাকশন ইনসিডেন্ট!"
                      : "Mystery Production Incident!"
                    : activeEx.title[lang]}
                </h2>

                {mysteryMode && activeEx.mysteryHint && (
                  <div className="rounded-xl border border-fuchsia-500/40 bg-fuchsia-500/10 p-3 text-xs font-medium text-fuchsia-700 dark:text-fuchsia-300">
                    🔍 <strong>{lang === "bn" ? "ক্লু:" : "Symptom:"}</strong>{" "}
                    <RichText text={activeEx.mysteryHint[lang]} />
                  </div>
                )}

                <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                  <RichText text={activeEx.scenario[lang]} />
                </p>

                {activeEx.codeSnippet && (
                  <pre className="overflow-x-auto rounded-xl bg-[#0f172a] p-4 font-mono-code text-xs text-slate-200 border border-[var(--border)]">
                    <code>{activeEx.codeSnippet}</code>
                  </pre>
                )}

                <div className="space-y-2.5">
                  {activeEx.options.map((opt, idx) => {
                    const answered = selectedOpt !== null;
                    let cls = "border-[var(--border)] bg-[var(--surface-alt)] hover:border-emerald-500/60";
                    if (answered) {
                      if (idx === activeEx.correctIndex)
                        cls = "border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200";
                      else if (idx === selectedOpt)
                        cls = "border-rose-500 bg-rose-500/15 text-rose-800 dark:text-rose-200";
                      else cls = "border-[var(--border)] bg-[var(--surface-alt)] opacity-55";
                    }
                    return (
                      <button
                        key={idx}
                        onClick={() => handleTriageAnswer(idx)}
                        className={`flex w-full items-center justify-between gap-2 rounded-xl border-2 px-4 py-3 text-left text-sm font-medium transition cursor-pointer ${cls}`}
                      >
                        <span>
                          <RichText text={opt[lang]} />
                        </span>
                        {answered && idx === activeEx.correctIndex && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                        )}
                        {answered && idx === selectedOpt && idx !== activeEx.correctIndex && (
                          <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {selectedOpt !== null && (
                  <div
                    className={`flex items-start gap-2 rounded-xl p-4 text-xs leading-relaxed font-medium ${
                      selectedOpt === activeEx.correctIndex
                        ? "bg-emerald-500/15 text-emerald-800 dark:text-emerald-200"
                        : "bg-amber-500/15 text-amber-800 dark:text-amber-200"
                    }`}
                  >
                    {selectedOpt === activeEx.correctIndex && <Trophy className="mt-0.5 h-4 w-4 shrink-0" />}
                    <span>
                      {mysteryMode && selectedOpt === activeEx.correctIndex ? (
                        <strong className="mr-1">[{activeEx.category}]</strong>
                      ) : null}
                      <RichText text={activeEx.explanation[lang]} />
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
