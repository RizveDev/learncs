"use client";

import React, { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Clock,
  Layers,
  Search,
  Sparkles,
  Tag,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import {
  C_LEGACY_TIER_MAP,
  C_TIERS,
  RUST_LEGACY_TIER_MAP,
  RUST_TIERS,
  type CurriculumTierMeta,
} from "@/data/cRustSyllabus";
import { CSHARP_LEGACY_TIER_MAP, CSHARP_TIERS } from "@/data/csharpSyllabus";
import {
  OS_LEGACY_TIER_MAP,
  OS_TIERS,
  SYSTEMS_LEGACY_TIER_MAP,
  SYSTEMS_TIERS,
} from "@/data/osSystemsSyllabus";
import { ALL_LESSONS } from "@/data/lessons";
import { getRolesForLesson } from "@/data/roles";
import { TOPIC_CATEGORIES } from "@/data/topics";
import type { BiText, LessonData, PlannedTopicCard } from "@/types/content";
import { RichText } from "./RichText";

const DIFF_CLS: Record<string, string> = {
  Beginner: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  Apprentice: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  Intermediate: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
  Practitioner: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
  Advanced: "bg-rose-500/15 text-rose-700 dark:text-rose-300",
  Expert: "bg-rose-500/15 text-rose-700 dark:text-rose-300",
};

const TIER_ACCENT: Record<number, { ring: string; badge: string; bar: string }> = {
  0: {
    ring: "border-emerald-500/35 bg-emerald-500/[0.04]",
    badge: "bg-emerald-600 text-white",
    bar: "bg-emerald-500",
  },
  1: {
    ring: "border-cyan-500/35 bg-cyan-500/[0.04]",
    badge: "bg-cyan-600 text-white",
    bar: "bg-cyan-500",
  },
  2: {
    ring: "border-blue-500/35 bg-blue-500/[0.04]",
    badge: "bg-blue-600 text-white",
    bar: "bg-blue-500",
  },
  3: {
    ring: "border-violet-500/35 bg-violet-500/[0.04]",
    badge: "bg-violet-600 text-white",
    bar: "bg-violet-500",
  },
  4: {
    ring: "border-amber-500/40 bg-amber-500/[0.04]",
    badge: "bg-amber-600 text-white",
    bar: "bg-amber-500",
  },
};

type SteppedTrackId =
  | "csharp-dotnet"
  | "c"
  | "rust"
  | "os-memory"
  | "systems-internals";

interface SteppedTrackConfig {
  tiers: CurriculumTierMeta[];
  resolveTier: (lesson: LessonData) => 0 | 1 | 2 | 3 | 4 | 5 | 6;
  headerBadge: BiText;
  searchPlaceholder: BiText;
  emptyMsg: BiText;
  batchPillCls: string;
}

const STEPPED_TRACKS: Record<SteppedTrackId, SteppedTrackConfig> = {
  "csharp-dotnet": {
    tiers: CSHARP_TIERS,
    resolveTier: (lesson) =>
      lesson.csharpCurriculumTier ?? CSHARP_LEGACY_TIER_MAP[lesson.slug] ?? 4,
    headerBadge: {
      bn: "ZERO → TOP 1% C# ও .NET স্টেপড সিলেবাস",
      en: "ZERO → TOP 1% C# & .NET STEPPED SYLLABUS",
    },
    searchPlaceholder: {
      bn: "C# / .NET টপিক খুঁজো (যেমন: loop, OOP, LINQ, GC, DI)...",
      en: "Filter C# / .NET syllabus (e.g., loop, OOP, LINQ, GC, DI)...",
    },
    emptyMsg: {
      bn: "এই ফিল্টারে কোনো C# / .NET টপিক পাওয়া যায়নি।",
      en: "No C# / .NET topics match the current filter.",
    },
    batchPillCls: "bg-violet-500/10 text-violet-700 dark:text-violet-300",
  },
  c: {
    tiers: C_TIERS,
    resolveTier: (lesson) =>
      lesson.cCurriculumTier ?? C_LEGACY_TIER_MAP[lesson.slug] ?? 4,
    headerBadge: {
      bn: "ZERO → TOP 1% C সিস্টেমস স্টেপড সিলেবাস",
      en: "ZERO → TOP 1% C SYSTEMS STEPPED SYLLABUS",
    },
    searchPlaceholder: {
      bn: "C সিলেবাস ফিল্টার করো (যেমন: pointer, struct, malloc, POSIX, ASan)...",
      en: "Filter C syllabus (e.g., pointer, struct, malloc, POSIX, ASan)...",
    },
    emptyMsg: {
      bn: "এই ফিল্টারে কোনো C টপিক পাওয়া যায়নি।",
      en: "No C topics match the current filter.",
    },
    batchPillCls: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  },
  rust: {
    tiers: RUST_TIERS,
    resolveTier: (lesson) =>
      lesson.rustCurriculumTier ?? RUST_LEGACY_TIER_MAP[lesson.slug] ?? 4,
    headerBadge: {
      bn: "ZERO → TOP 1% RUST স্টেপড সিলেবাস",
      en: "ZERO → TOP 1% RUST STEPPED SYLLABUS",
    },
    searchPlaceholder: {
      bn: "Rust সিলেবাস ফিল্টার করো (যেমন: cargo, ownership, Result, trait, tokio)...",
      en: "Filter Rust syllabus (e.g., cargo, ownership, Result, trait, tokio)...",
    },
    emptyMsg: {
      bn: "এই ফিল্টারে কোনো Rust টপিক পাওয়া যায়নি।",
      en: "No Rust topics match the current filter.",
    },
    batchPillCls: "bg-amber-500/10 text-amber-700 dark:text-amber-300",
  },
  "os-memory": {
    tiers: OS_TIERS,
    resolveTier: (lesson) =>
      lesson.osCurriculumTier ?? OS_LEGACY_TIER_MAP[lesson.slug] ?? 4,
    headerBadge: {
      bn: "OSTEP ZERO → TOP 1% OS ও মেমোরি স্টেপড সিলেবাস",
      en: "OSTEP ZERO → TOP 1% OS & MEMORY STEPPED SYLLABUS",
    },
    searchPlaceholder: {
      bn: "OS সিলেবাস ফিল্টার করো (যেমন: fork, scheduling, virtual memory, paging, deadlock)...",
      en: "Filter OS syllabus (e.g., fork, scheduling, virtual memory, paging, deadlock)...",
    },
    emptyMsg: {
      bn: "এই ফিল্টারে কোনো OS ও মেমোরি টপিক পাওয়া যায়নি।",
      en: "No OS & Memory topics match the current filter.",
    },
    batchPillCls: "bg-teal-500/10 text-teal-700 dark:text-teal-300",
  },
  "systems-internals": {
    tiers: SYSTEMS_TIERS,
    resolveTier: (lesson) =>
      lesson.systemsCurriculumTier ?? SYSTEMS_LEGACY_TIER_MAP[lesson.slug] ?? 3,
    headerBadge: {
      bn: "মেশিন → লিংকার সিস্টেমস ইন্টারনালস স্টেপড সিলেবাস",
      en: "MACHINE → LINKER SYSTEMS INTERNALS STEPPED SYLLABUS",
    },
    searchPlaceholder: {
      bn: "সিস্টেমস টপিক ফিল্টার করো (যেমন: assembler, linker, ABI, CMake)...",
      en: "Filter systems topics (e.g., assembler, linker, ABI, CMake)...",
    },
    emptyMsg: {
      bn: "এই ফিল্টারে কোনো সিস্টেমস ইন্টারনালস টপিক পাওয়া যায়নি।",
      en: "No Systems Internals topics match the current filter.",
    },
    batchPillCls: "bg-amber-500/10 text-amber-700 dark:text-amber-300",
  },
};

function getSteppedTrackConfig(catId: string): SteppedTrackConfig | null {
  if (Object.prototype.hasOwnProperty.call(STEPPED_TRACKS, catId)) {
    return STEPPED_TRACKS[catId as SteppedTrackId];
  }
  return null;
}

function TopicsInner() {
  const { lang, lessonStatus, mounted } = useApp();
  const searchParams = useSearchParams();
  const router = useRouter();
  const rawCat = searchParams.get("cat") ?? "all";
  const activeCatId = TOPIC_CATEGORIES.some((c) => c.id === rawCat) ? rawCat : "all";
  const activeCat = TOPIC_CATEGORIES.find((c) => c.id === activeCatId);

  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "done" | "learning" | "todo">("all");

  const selectCategory = (catId: string) => {
    if (catId === "all") router.push("/topics", { scroll: false });
    else router.push(`/topics?cat=${catId}`, { scroll: false });
  };

  const lessons = useMemo(() => {
    const base = activeCat
      ? activeCat.lessonSlugs
          .map((slug) => ALL_LESSONS.find((l) => l.slug === slug))
          .filter((l): l is NonNullable<typeof l> => Boolean(l))
      : ALL_LESSONS;

    const q = query.trim().toLowerCase();
    return base.filter((lesson) => {
      if (q) {
        const hay = `${lesson.title.bn} ${lesson.title.en} ${lesson.summary.bn} ${lesson.summary.en} ${lesson.slug}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (statusFilter !== "all" && mounted) {
        const st = lessonStatus[lesson.slug];
        if (statusFilter === "done" && st !== "done") return false;
        if (statusFilter === "learning" && st !== "learning") return false;
        if (statusFilter === "todo" && st === "done") return false;
      }
      return true;
    });
  }, [activeCat, query, statusFilter, lessonStatus, mounted]);

  const steppedConfig = getSteppedTrackConfig(activeCatId);

  const filteredPlanned = useMemo(() => {
    if (!activeCat?.plannedItems || !steppedConfig) return [];
    if (statusFilter === "done" || statusFilter === "learning") return [];
    const q = query.trim().toLowerCase();
    if (!q) return activeCat.plannedItems;
    return activeCat.plannedItems.filter((item) => {
      const hay = `${item.title.bn} ${item.title.en} ${item.summary.bn} ${item.summary.en} ${item.sourceRef} ${item.estimatedBatch}`.toLowerCase();
      return hay.includes(q);
    });
  }, [activeCat, steppedConfig, query, statusFilter]);

  const totalInScope = activeCat ? activeCat.lessonSlugs.length : ALL_LESSONS.length;
  const doneInScope = mounted
    ? (activeCat ? activeCat.lessonSlugs : ALL_LESSONS.map((l) => l.slug)).filter(
        (s) => lessonStatus[s] === "done"
      ).length
    : 0;
  const pct = totalInScope > 0 ? Math.round((doneInScope / totalInScope) * 100) : 0;

  const renderLessonCard = (lesson: LessonData) => {
    const st = mounted ? lessonStatus[lesson.slug] : undefined;
    const roles = getRolesForLesson(lesson.slug).slice(0, 2);
    const cats = TOPIC_CATEGORIES.filter((c) => c.lessonSlugs.includes(lesson.slug)).slice(0, 2);
    const diffCls = DIFF_CLS[lesson.difficulty] ?? "bg-[var(--surface-alt)] text-[var(--text-muted)]";

    return (
      <Link
        key={lesson.slug}
        href={`/lessons/${lesson.slug}`}
        className={`group flex h-full flex-col justify-between rounded-2xl border bg-[var(--surface)] p-5 shadow-sm transition hover:-translate-y-0.5 ${
          st === "done"
            ? "border-emerald-500/50 bg-emerald-500/[0.03]"
            : "border-[var(--border)] hover:border-emerald-500/70"
        }`}
      >
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${diffCls}`}>
                {lesson.difficulty}
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[var(--text-muted)]">
                <Clock className="h-3 w-3" /> {lesson.readMinutes}m
              </span>
              {lesson.codeMode === "csharp-only" && (
                <span className="rounded-full bg-violet-500/15 px-2 py-0.5 font-mono-code text-[10px] font-bold text-violet-700 dark:text-violet-300">
                  C# / .NET
                </span>
              )}
              {lesson.codeMode === "c-only" && (
                <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono-code text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                  C (Manual)
                </span>
              )}
              {lesson.codeMode === "rust-only" && (
                <span className="rounded-full bg-amber-500/15 px-2 py-0.5 font-mono-code text-[10px] font-bold text-amber-700 dark:text-amber-300">
                  Rust
                </span>
              )}
            </div>
            {st === "done" ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="h-3 w-3" /> {lang === "bn" ? "সম্পন্ন" : "Done"}
              </span>
            ) : st === "learning" ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-bold text-amber-700 dark:text-amber-300">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500" /> {lang === "bn" ? "পড়ছি" : "Active"}
              </span>
            ) : null}
          </div>

          <h2 className="text-base font-extrabold leading-snug group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
            <RichText text={lesson.title[lang]} />
          </h2>
          <p className="text-xs leading-relaxed text-[var(--text-muted)] line-clamp-3">
            <RichText text={lesson.summary[lang]} />
          </p>
        </div>

        <div className="mt-4 space-y-2.5 border-t border-[var(--border)] pt-3">
          <div className="flex flex-wrap items-center gap-1">
            {cats.map((c) => (
              <span
                key={c.id}
                className="inline-flex items-center gap-1 rounded bg-[var(--surface-alt)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--text-muted)]"
              >
                <Tag className="h-2.5 w-2.5" /> {c.shortLabel}
              </span>
            ))}
            {roles.map((r) => (
              <span
                key={r.slug}
                className="inline-flex items-center gap-1 rounded bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300"
              >
                <Briefcase className="h-2.5 w-2.5" /> {r.shortTitle[lang]}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between text-xs font-bold text-emerald-600 dark:text-emerald-400">
            <span className="font-mono-code text-[10px] text-[var(--text-muted)]">
              {lesson.deepChapter ? "★ DEEP CHAPTER" : `TRACK 0${lesson.stageId}`}
            </span>
            <span className="inline-flex items-center gap-1 transition-transform group-hover:translate-x-0.5">
              {lang === "bn" ? "লেসন পড়ো" : "Open Lesson"} <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </Link>
    );
  };

  const renderPlannedCard = (item: PlannedTopicCard) => (
    <div
      key={item.id}
      className="flex h-full flex-col justify-between rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface)]/65 p-5 opacity-90"
    >
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface-alt)] px-2 py-0.5 font-mono-code text-[10px] font-bold uppercase tracking-wide text-[var(--text-muted)]">
            <Sparkles className="h-2.5 w-2.5 text-amber-500" />
            {lang === "bn" ? "Planned · শীঘ্রই আসছে" : "Planned · Coming Next"}
          </span>
          <span
            className={`rounded-full px-2 py-0.5 font-mono-code text-[10px] font-bold ${
              steppedConfig?.batchPillCls ?? "bg-violet-500/10 text-violet-700 dark:text-violet-300"
            }`}
          >
            {item.estimatedBatch}
          </span>
        </div>

        <h3 className="text-sm font-extrabold leading-snug text-[var(--text)]">
          <RichText text={item.title[lang]} />
        </h3>
        <p className="text-xs leading-relaxed text-[var(--text-muted)]">
          <RichText text={item.summary[lang]} />
        </p>
      </div>

      <div className="mt-4 border-t border-dashed border-[var(--border)] pt-2.5 text-[10px] font-semibold text-[var(--text-muted)]">
        <span className="font-mono-code">{item.sourceRef}</span>
      </div>
    </div>
  );

  return (
    <div className="mx-auto w-full max-w-full px-4 py-8 sm:px-6 lg:px-8 space-y-7">
      <header className="space-y-3 border-b border-[var(--border)] pb-6">
        <span className="inline-flex items-center gap-1.5 font-mono-code text-xs font-bold text-cyan-600 dark:text-cyan-400">
          <BookOpen className="h-3.5 w-3.5" />
          {steppedConfig
            ? steppedConfig.headerBadge[lang]
            : lang === "bn"
            ? "W3SCHOOLS-স্টাইল টপিক ও ভাষা লাইব্রেরি"
            : "STANDALONE TOPIC & LANGUAGE LIBRARY"}
        </span>
        <h1 className="text-3xl font-extrabold sm:text-4xl">
          {activeCat
            ? activeCat.label[lang]
            : lang === "bn"
            ? `সব ভাষা ও কম্পিউটার সায়েন্স টপিক (${ALL_LESSONS.length}টি লেসন)`
            : `All Languages & CS Topics (${ALL_LESSONS.length} Lessons)`}
        </h1>
        <p className="max-w-3xl text-sm text-[var(--text-muted)]">
          <RichText
            text={
              activeCat
                ? activeCat.description[lang]
                : lang === "bn"
                ? "কোনো নির্দিষ্ট রোল ছাড়াই যেকোনো ভাষা বা টপিক সরাসরি বেছে নিয়ে শিখতে পারো — প্রতিটি লেসনের অগ্রগতি স্বয়ংক্রিয়ভাবে সব জব রোলে যুক্ত হয়!"
                : "Learn freely by language or subject without locking into a single career track. Every lesson you finish updates your matching job role roadmaps automatically!"
            }
          />
        </p>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2">
          <button
            onClick={() => selectCategory("all")}
            className={`rounded-full border px-3 py-1 text-xs font-bold transition cursor-pointer ${
              activeCatId === "all"
                ? "border-emerald-500 bg-emerald-600 text-white"
                : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-emerald-500/60 hover:text-[var(--text)]"
            }`}
          >
            {lang === "bn" ? `সব (${ALL_LESSONS.length})` : `All (${ALL_LESSONS.length})`}
          </button>
          {TOPIC_CATEGORIES.map((cat) => {
            const active = activeCatId === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => selectCategory(cat.id)}
                className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-bold transition cursor-pointer ${
                  active
                    ? "border-cyan-500 bg-cyan-600 text-white"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-cyan-500/60 hover:text-[var(--text)]"
                }`}
              >
                <span>{cat.shortLabel}</span>
                <span className={`font-mono-code text-[10px] ${active ? "text-cyan-100" : "opacity-70"}`}>
                  {cat.lessonSlugs.length}
                </span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Toolbar: Search + Progress + Status */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2">
          <Search className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              steppedConfig
                ? steppedConfig.searchPlaceholder[lang]
                : lang === "bn"
                ? "টপিক ফিল্টার করো (যেমন: pointer, SQL, DI, BFS)..."
                : "Filter lessons (e.g., pointer, SQL, DI, BFS)..."
            }
            className="w-full bg-transparent text-xs sm:text-sm outline-none placeholder:text-[var(--text-muted)]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-1">
            {(["all", "done", "learning", "todo"] as const).map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`rounded-lg px-2 py-1 text-[11px] font-bold transition cursor-pointer ${
                  statusFilter === s
                    ? "bg-[var(--surface)] text-emerald-600 shadow-sm dark:text-emerald-400"
                    : "text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                {s === "all"
                  ? lang === "bn" ? "সব" : "All"
                  : s === "done"
                  ? lang === "bn" ? "সম্পন্ন" : "Done"
                  : s === "learning"
                  ? lang === "bn" ? "পড়ছি" : "Active"
                  : lang === "bn" ? "বাকি" : "Todo"}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs font-bold">
            <span className="font-mono-code text-emerald-600 dark:text-emerald-400">
              {doneInScope}/{totalInScope} ({pct}%)
            </span>
            {steppedConfig && activeCat?.plannedItems && (
              activeCat.plannedItems.length === 0 ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-0.5 font-mono-code text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                  <Sparkles className="h-3 w-3" />
                  {lang === "bn"
                    ? `${totalInScope}/${totalInScope} সম্পূর্ণ লাইভ!`
                    : `All ${totalInScope} ${activeCat.shortLabel} lessons live!`}
                </span>
              ) : (
                <span className="rounded-full border border-[var(--border)] bg-[var(--surface-alt)] px-2 py-0.5 font-mono-code text-[10px] text-[var(--text-muted)]">
                  +{activeCat.plannedItems.length} {lang === "bn" ? "Planned" : "Planned"}
                </span>
              )
            )}
          </div>
        </div>
      </div>

      {/* Content Area: Stepped Syllabus for C# & .NET / C / Rust vs Flat Grid for Others */}
      {steppedConfig ? (
        <div className="space-y-8">
          {steppedConfig.tiers.map((tierMeta) => {
            const tierLive = lessons.filter((l) => steppedConfig.resolveTier(l) === tierMeta.tier);
            const tierPlanned = filteredPlanned.filter((p) => p.tier === tierMeta.tier);
            if (tierLive.length === 0 && tierPlanned.length === 0) return null;

            const allTierLiveSlugs = (activeCat?.lessonSlugs ?? []).filter((slug) => {
              const found = ALL_LESSONS.find((l) => l.slug === slug);
              return found ? steppedConfig.resolveTier(found) === tierMeta.tier : false;
            });
            const tierDoneCount = mounted
              ? allTierLiveSlugs.filter((s) => lessonStatus[s] === "done").length
              : 0;
            const tierPct =
              allTierLiveSlugs.length > 0
                ? Math.round((tierDoneCount / allTierLiveSlugs.length) * 100)
                : 0;
            const accent = TIER_ACCENT[tierMeta.tier] ?? TIER_ACCENT[0];

            return (
              <section key={tierMeta.tier} className="space-y-4">
                <div className={`rounded-2xl border p-4 sm:p-5 ${accent.ring}`}>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono-code text-[10px] font-bold tracking-wider ${accent.badge}`}>
                          <Layers className="h-3 w-3" />
                          {tierMeta.badge}
                        </span>
                        <span className="font-mono-code text-[10px] font-semibold text-[var(--text-muted)]">
                          {tierLive.length} {lang === "bn" ? "টি লাইভ" : "Live"}
                          {tierPlanned.length > 0 && ` · ${tierPlanned.length} ${lang === "bn" ? "টি Planned" : "Planned"}`}
                        </span>
                      </div>
                      <h2 className="text-lg font-extrabold sm:text-xl">
                        <RichText text={tierMeta.title[lang]} />
                      </h2>
                      <p className="text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
                        <RichText text={tierMeta.subtitle[lang]} />
                      </p>
                      <p className="font-mono-code text-[10px] font-semibold text-[var(--text-muted)]">
                        {lang === "bn" ? "রেফারেন্স অনুপ্রেরণা: " : "Inspired by: "}
                        {tierMeta.books}
                      </p>
                    </div>

                    {allTierLiveSlugs.length > 0 && (
                      <div className="shrink-0 space-y-1 sm:w-36 sm:text-right">
                        <span className="font-mono-code text-xs font-bold text-[var(--text)]">
                          {tierDoneCount}/{allTierLiveSlugs.length} {lang === "bn" ? "সম্পন্ন" : "done"}
                        </span>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface)]">
                          <div
                            className={`h-full rounded-full transition-all ${accent.bar}`}
                            style={{ width: `${tierPct}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {tierLive.map(renderLessonCard)}
                  {tierPlanned.map(renderPlannedCard)}
                </div>
              </section>
            );
          })}

          {lessons.length === 0 && filteredPlanned.length === 0 && (
            <div className="rounded-2xl border border-dashed border-[var(--border)] p-10 text-center text-sm text-[var(--text-muted)]">
              {steppedConfig.emptyMsg[lang]}
            </div>
          )}
        </div>
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {lessons.map(renderLessonCard)}
          </div>

          {lessons.length === 0 && (
            <div className="rounded-2xl border border-dashed border-[var(--border)] p-10 text-center text-sm text-[var(--text-muted)]">
              {lang === "bn" ? "এই ফিল্টারে কোনো লেসন পাওয়া যায়নি।" : "No lessons match the current filter."}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export function TopicsClient() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto w-full max-w-full px-4 py-12 sm:px-6 lg:px-8 text-sm text-[var(--text-muted)]">
          Loading topics…
        </div>
      }
    >
      <TopicsInner />
    </Suspense>
  );
}
