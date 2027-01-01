"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookMarked,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Clock,
  Code2,
  FolderGit2,
  Search,
  ShieldCheck,
  Sparkles,
  Terminal,
  Video,
  X,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { DSA_LESSON_PRACTICE_MAP } from "@/data/dsaPracticeMap";
import {
  formatCourseDuration,
  getCourseLessonSlugs,
  getCourseStats,
  getResumeLessonSlug,
} from "@/data/courses";
import { ALL_LESSONS } from "@/data/lessons";
import { PORTFOLIO_PROJECTS } from "@/data/projects";
import { getMicroBuildsForCourse, MICRO_BUILDS } from "@/data/microBuilds";
import type {
  CourseDef,
  CourseLevel,
  CourseModule,
  Lang,
  LessonData,
} from "@/types/content";
import { RichText } from "./RichText";
import { RightRailBanners } from "./RightRailBanners";

const LESSON_MAP = new Map<string, LessonData>(
  ALL_LESSONS.map((lesson) => [lesson.slug, lesson]),
);

const LEVEL_BADGE_CLS: Record<CourseLevel, string> = {
  "Zero → Top 1%":
    "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300",
  Beginner: "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300",
  Intermediate: "bg-amber-500/12 text-amber-700 dark:text-amber-300",
  Advanced: "bg-violet-500/12 text-violet-700 dark:text-violet-300",
};

const TIER_PILL_CLS: Record<string, string> = {
  Apprentice: "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300",
  Practitioner: "bg-amber-500/12 text-amber-700 dark:text-amber-300",
  Expert: "bg-violet-500/12 text-violet-700 dark:text-violet-300",
};

function localizeCourseLevel(level: CourseLevel, lang: Lang): string {
  if (lang === "en") return level;
  switch (level) {
    case "Zero → Top 1%":
      return "শূন্য → টপ ১%";
    case "Beginner":
      return "বিগিনার";
    case "Intermediate":
      return "ইন্টারমিডিয়েট";
    case "Advanced":
      return "অ্যাডভান্সড";
    default:
      return level;
  }
}

function localizeProjectTier(tier: string, lang: Lang): string {
  if (lang === "en") return tier;
  switch (tier) {
    case "Apprentice":
      return "শিক্ষানবিশ";
    case "Practitioner":
      return "প্র্যাকটিশনার";
    case "Expert":
      return "এক্সপার্ট";
    default:
      return tier;
  }
}

function localizeModuleBadge(mod: CourseModule, lang: Lang): string {
  if (lang === "en") return mod.badge;
  if (/^L\d/i.test(mod.badge)) {
    const levelLabelMap: Record<string, string> = {
      "L0–L1": "শুরু",
      "L2": "মূল ভিত্তি",
      "L3": "বিল্ডার / জুনিয়র",
      "L4": "প্র্যাকটিক্যাল / মিড",
      "L5": "প্রোডাকশন / সিনিয়র",
      "L6–L7": "স্কেল / স্টাফ",
      "L8–L9+": "প্রিন্সিপাল / ফেলো",
    };
    const [lvl] = mod.badge.split("·").map((s) => s.trim());
    return levelLabelMap[lvl] ? `${lvl} · ${levelLabelMap[lvl]}` : mod.badge;
  }
  const tierMatch = mod.badge.match(/TIER\s+(\d+)/i);
  if (tierMatch) {
    const tierNum = Number(tierMatch[1]);
    const tierDesc: Record<number, string> = {
      0: "শুরু",
      1: "মূল ভিত্তি",
      2: "মধ্যম স্তর",
      3: "সিস্টেমস ও প্র্যাকটিক্যাল",
      4: "টপ ১% মাস্টারি",
    };
    const suffix = tierDesc[tierNum] ? ` · ${tierDesc[tierNum]}` : "";
    return `টিয়ার ${tierNum}${suffix}`;
  }
  return `মডিউল ${mod.order}`;
}

interface CourseOverviewClientProps {
  course: CourseDef;
}

export function CourseOverviewClient({ course }: CourseOverviewClientProps) {
  const { lang, lessonStatus, mounted } = useApp();

  const stats = useMemo(() => getCourseStats(course), [course]);
  const allCourseSlugs = useMemo(() => getCourseLessonSlugs(course), [course]);

  const effectiveStatus = useMemo(
    () => (mounted ? lessonStatus : {}),
    [mounted, lessonStatus],
  );

  const doneCount = useMemo(
    () => allCourseSlugs.filter((s) => effectiveStatus[s] === "done").length,
    [allCourseSlugs, effectiveStatus],
  );

  const hasLearning = useMemo(
    () => allCourseSlugs.some((s) => effectiveStatus[s] === "learning"),
    [allCourseSlugs, effectiveStatus],
  );

  const pct =
    allCourseSlugs.length > 0
      ? Math.round((doneCount / allCourseSlugs.length) * 100)
      : 0;

  const isCompleted =
    allCourseSlugs.length > 0 && doneCount === allCourseSlugs.length;
  const isStarted = doneCount > 0 || hasLearning;

  const resumeSlug = useMemo(
    () =>
      getResumeLessonSlug(course, effectiveStatus) ?? allCourseSlugs[0] ?? "",
    [course, effectiveStatus, allCourseSlugs],
  );
  const resumeLesson = LESSON_MAP.get(resumeSlug);

  // Track user-toggled module expansion; null means ONLY active/first unfinished module expanded by default (reduces overwhelm!)
  const [expandedIds, setExpandedIds] = useState<Set<string> | null>(null);
  const [syllabusQuery, setSyllabusQuery] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const applyHashTarget = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (!hash) return;
      const targetMod = course.modules.find((m) => m.id === hash);
      if (!targetMod) return;
      setExpandedIds(new Set([targetMod.id]));
      const el = document.getElementById(hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
    const timerId = window.setTimeout(applyHashTarget, 60);
    window.addEventListener("hashchange", applyHashTarget);
    return () => {
      if (timerId !== undefined) window.clearTimeout(timerId);
      window.removeEventListener("hashchange", applyHashTarget);
    };
  }, [course.modules]);

  const defaultExpandedId = useMemo(() => {
    const activeMod = course.modules.find((m) =>
      m.lessonSlugs.includes(resumeSlug),
    );
    return activeMod?.id ?? course.modules[0]?.id ?? "";
  }, [course.modules, resumeSlug]);

  const activeExpandedIds = useMemo(() => {
    if (expandedIds !== null) return expandedIds;
    return defaultExpandedId ? new Set([defaultExpandedId]) : new Set<string>();
  }, [expandedIds, defaultExpandedId]);

  const courseMicroBuilds = useMemo(
    () => getMicroBuildsForCourse(course.slug),
    [course.slug],
  );

  const allExpanded =
    course.modules.length > 0 &&
    course.modules.every((m) => activeExpandedIds.has(m.id));

  const toggleModule = (modId: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev ?? (defaultExpandedId ? [defaultExpandedId] : []));
      if (next.has(modId)) next.delete(modId);
      else next.add(modId);
      return next;
    });
  };

  const toggleExpandAll = () => {
    if (allExpanded) {
      setExpandedIds(new Set());
    } else {
      setExpandedIds(new Set(course.modules.map((m) => m.id)));
    }
  };

  // Distinct source books collected from course modules
  const sourceBooks = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    for (const mod of course.modules) {
      if (!mod.books) continue;
      const parts = mod.books
        .split(/[·•;|]+/)
        .map((s) => s.trim())
        .filter(Boolean);
      for (const part of parts) {
        const key = part.toLowerCase();
        if (!seen.has(key)) {
          seen.add(key);
          list.push(part);
        }
      }
    }
    return list;
  }, [course.modules]);

  // Filtered modules for inline syllabus search
  const filteredModules = useMemo(() => {
    const q = syllabusQuery.trim().toLowerCase();
    return course.modules
      .map((mod) => {
        const lessons = mod.lessonSlugs
          .map((slug, idx) => {
            const data = LESSON_MAP.get(slug);
            return data ? { lesson: data, number: `${mod.order}.${idx + 1}` } : null;
          })
          .filter(
            (item): item is { lesson: LessonData; number: string } =>
              item !== null,
          );

        const modMinutes = lessons.reduce(
          (acc, item) => acc + item.lesson.readMinutes,
          0,
        );
        const modDone = lessons.filter(
          (item) => effectiveStatus[item.lesson.slug] === "done",
        ).length;

        if (!q) {
          return {
            mod,
            lessons,
            totalLessons: lessons.length,
            modMinutes,
            modDone,
          };
        }

        const modHay =
          `${mod.badge} ${mod.title.bn} ${mod.title.en} ${mod.subtitle.bn} ${mod.subtitle.en} ${mod.books ?? ""}`.toLowerCase();
        if (modHay.includes(q)) {
          return {
            mod,
            lessons,
            totalLessons: lessons.length,
            modMinutes,
            modDone,
          };
        }

        const matchingLessons = lessons.filter(({ lesson }) => {
          const lHay =
            `${lesson.slug} ${lesson.title.bn} ${lesson.title.en} ${lesson.shortTitle.bn} ${lesson.shortTitle.en} ${lesson.summary.bn} ${lesson.summary.en}`.toLowerCase();
          return lHay.includes(q);
        });

        if (matchingLessons.length === 0) return null;
        return {
          mod,
          lessons: matchingLessons,
          totalLessons: lessons.length,
          modMinutes,
          modDone,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
  }, [course.modules, syllabusQuery, effectiveStatus]);

  const relatedProjects = useMemo(
    () =>
      course.relatedProjectSlugs
        .map((slug) => PORTFOLIO_PROJECTS.find((p) => p.slug === slug))
        .filter((p): p is NonNullable<typeof p> => Boolean(p)),
    [course.relatedProjectSlugs],
  );

  const levelCls =
    LEVEL_BADGE_CLS[course.level] ??
    "bg-[var(--surface-alt)] text-[var(--text-muted)]";

  return (
    <div className="w-full max-w-full px-4 py-8 sm:px-6 lg:px-10">
      <div className="grid grid-cols-1 gap-8 xl:grid-cols-[minmax(0,1fr)_280px] xl:items-start">
        <div className="min-w-0 space-y-10">
      {/* Calm Editorial Hero (Zero nested stat-card clutter) */}
      <header className="space-y-5">
        <nav
          aria-label={lang === "bn" ? "ব্রেডক্রাম্ব" : "Breadcrumb"}
          className="flex flex-wrap items-center gap-1.5 text-[13px] text-[var(--text-muted)]"
        >
          <Link
            href="/courses"
            className="font-medium transition hover:text-emerald-600 dark:hover:text-emerald-400"
          >
            {lang === "bn" ? "কোর্সসমূহ" : "Courses"}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 opacity-60" />
          <span className="font-medium text-[var(--text)]">
            {lang === "bn" ? course.title.bn : course.shortTitle}
          </span>
        </nav>

        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-emerald-500/12 px-2.5 py-0.5 text-[12px] font-semibold text-emerald-700 dark:text-emerald-300">
            {lang === "bn" ? "ফ্রি ইন্টারঅ্যাক্টিভ কোর্স" : "Free Interactive Course"}
          </span>
          <span className={`rounded-md px-2.5 py-0.5 text-[12px] font-semibold ${levelCls}`}>
            {localizeCourseLevel(course.level, lang)}
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-bold leading-snug text-[var(--text)]">
          <RichText text={course.title[lang]} />
        </h1>

        <p className="max-w-[68ch] text-[16px] leading-[1.8] text-[var(--text-muted)]">
          <RichText text={course.description[lang]} />
        </p>

        {/* Single Clean Inline Metadata Strip (regular font for Bengali) */}
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[14px] text-[var(--text-muted)]">
          <span className="font-semibold text-[var(--text)]">
            {stats.moduleCount}{" "}
            {lang === "bn" ? "মডিউল" : stats.moduleCount === 1 ? "Module" : "Modules"}
          </span>
          <span aria-hidden="true" className="opacity-40">·</span>
          <span className="font-semibold text-[var(--text)]">
            {stats.lessonCount}{" "}
            {lang === "bn" ? "লেসন" : stats.lessonCount === 1 ? "Lesson" : "Lessons"}
          </span>
          <span aria-hidden="true" className="opacity-40">·</span>
          <span>{formatCourseDuration(stats.totalMinutes, lang)}</span>
          <span aria-hidden="true" className="opacity-40">·</span>
          <span>
            {stats.visualizerCount}{" "}
            {lang === "bn"
              ? "ভিজ্যুয়ালাইজার"
              : stats.visualizerCount === 1
                ? "Visualizer"
                : "Visualizers"}
          </span>
          <span aria-hidden="true" className="opacity-40">·</span>
          <span>
            {stats.quizCount}{" "}
            {lang === "bn" ? "কুইজ" : stats.quizCount === 1 ? "Quiz" : "Quizzes"}
          </span>
          {stats.deepCount > 0 && (
            <>
              <span aria-hidden="true" className="opacity-40">·</span>
              <span>
                {stats.deepCount}/{stats.lessonCount}{" "}
                {lang === "bn" ? "ডিপ চ্যাপ্টার" : "Deep Chapters"}
              </span>
            </>
          )}
        </div>

        {/* Slim Progress Bar + Primary CTA */}
        <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:gap-6">
          {resumeSlug && (
            <Link
              href={`/lessons/${resumeSlug}?course=${course.slug}`}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-[15px] font-semibold text-white transition hover:bg-emerald-500"
            >
              <span className="truncate max-w-[260px] sm:max-w-none">
                {isCompleted
                  ? lang === "bn"
                    ? "কোর্স রিভিউ করো »"
                    : "Review Course »"
                  : isStarted && resumeLesson
                    ? lang === "bn"
                      ? `চালিয়ে যাও: ${resumeLesson.shortTitle.bn} »`
                      : `Continue: ${resumeLesson.shortTitle.en} »`
                    : lang === "bn"
                      ? "শেখা শুরু করো »"
                      : "Start Learning »"}
              </span>
            </Link>
          )}

          <div className="flex flex-1 max-w-sm items-center gap-3">
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--surface-alt)]">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="shrink-0 text-[13px] font-semibold tabular-nums text-[var(--text-muted)]">
              {doneCount}/{allCourseSlugs.length} ({pct}%)
            </span>
          </div>
        </div>
      </header>

      <hr className="border-[var(--border)]" />

      {/* What You'll Learn (Clean subtle surface wash, zero double borders) */}
      <section className="space-y-5">
        <div className="rounded-xl bg-[var(--surface-alt)]/55 p-6 sm:p-7 space-y-4">
          <h2 className="flex items-center gap-2 text-[22px] sm:text-[24px] font-bold leading-snug text-[var(--text)]">
            <Sparkles className="h-5 w-5 text-emerald-500 shrink-0" />
            {lang === "bn" ? "এই কোর্সে যা শিখবে" : "What You'll Learn"}
          </h2>
          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {course.outcomes.map((outcome, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-[15px] leading-[1.7] text-[var(--text)]"
              >
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-500" />
                <span>
                  <RichText text={outcome[lang]} />
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Compact Prerequisites & Source Books note */}
        <div className="flex flex-col gap-4 px-1 md:flex-row md:items-start md:justify-between md:gap-10">
          <div className="space-y-1 max-w-[60ch]">
            <h3 className="flex items-center gap-1.5 text-[14px] font-semibold text-[var(--text)]">
              <BookMarked className="h-4 w-4 text-cyan-500 shrink-0" />
              {lang === "bn" ? "পূর্বশর্ত" : "Prerequisites"}
            </h3>
            <p className="text-[14.5px] leading-[1.75] text-[var(--text-muted)]">
              <RichText text={course.prerequisites[lang]} />
            </p>
          </div>

          {sourceBooks.length > 0 && (
            <div className="space-y-2 md:max-w-[42ch]">
              <h3 className="text-[14px] font-semibold text-[var(--text)]">
                {lang === "bn" ? "রেফারেন্স বইসমূহ" : "Source Books"}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {sourceBooks.map((book) => (
                  <span
                    key={book}
                    className="inline-flex items-center gap-1.5 rounded-md bg-[var(--surface-alt)] px-2.5 py-1 text-[12.5px] font-medium text-[var(--text-muted)]"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-teal-500 shrink-0" />
                    {book}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <hr className="border-[var(--border)]" />

      {/* Build-First Micro-Build Strip (Anti-Tutorial-Hell Entry) */}
      {courseMicroBuilds.length > 0 && (
        <section className="rounded-2xl border border-[var(--brand)]/35 bg-[var(--tp-cream)] p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[11.5px] font-extrabold uppercase tracking-wider text-[var(--brand)] dark:text-[var(--brand)]">
                {lang === "bn"
                  ? "টিউটোরিয়াল দেখার আগে — ছোট কিছু বানাও!"
                  : "START BUILDING FIRST · 15–45 MIN REPS"}
              </div>
              <h2 className="mt-0.5 text-[18px] font-bold text-[var(--text)]">
                {lang === "bn"
                  ? "এই কোর্সের Boring Starter Micro-Builds"
                  : "Recommended Boring Starter Builds for This Track"}
              </h2>
            </div>
            <Link
              href="/projects?view=micro"
              className="rounded-full bg-[var(--brand)] px-3.5 py-1.5 text-xs font-bold text-[var(--on-brand)] transition hover:bg-[var(--brand-hover)]"
            >
              {lang === "bn" ? `সব ${MICRO_BUILDS.length}টি দেখো →` : `See all ${MICRO_BUILDS.length} →`}
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {courseMicroBuilds.map((mb) => (
              <Link
                key={mb.slug}
                href="/projects?view=micro"
                className="group rounded-xl border border-[var(--tp-table-border)] bg-[var(--surface)] p-4 transition hover:-translate-y-0.5 hover:border-[var(--brand)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-code text-[10.5px] font-bold uppercase text-[var(--brand)]">
                    {mb.estimatedMinutes} {lang === "bn" ? "মিনিট" : "min"} · {mb.level}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-[var(--text-muted)] group-hover:text-[var(--brand)]" />
                </div>
                <div className="mt-1.5 text-[14.5px] font-bold text-[var(--text)]">
                  <RichText text={mb.title[lang]} />
                </div>
                <p className="mt-1 line-clamp-2 text-[12.5px] text-[var(--text-muted)]">
                  <RichText text={mb.boringGoal[lang]} />
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Flat W3Schools-Style Organized Curriculum List */}
      <section className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-[22px] sm:text-[24px] font-bold leading-snug text-[var(--text)]">
              {lang === "bn" ? "কোর্স সিলেবাস" : "Course Syllabus"}
            </h2>
            <p className="mt-1 text-[14px] text-[var(--text-muted)]">
              {stats.moduleCount}{" "}
              {lang === "bn" ? "মডিউল" : stats.moduleCount === 1 ? "module" : "modules"} ·{" "}
              {stats.lessonCount}{" "}
              {lang === "bn" ? "লেসন" : stats.lessonCount === 1 ? "lesson" : "lessons"} ·{" "}
              {formatCourseDuration(stats.totalMinutes, lang)}
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="text"
                value={syllabusQuery}
                onChange={(e) => setSyllabusQuery(e.target.value)}
                placeholder={
                  lang === "bn" ? "সিলেবাসে লেসন খুঁজো..." : "Filter syllabus..."
                }
                aria-label={lang === "bn" ? "সিলেবাস ফিল্টার" : "Filter syllabus"}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] py-2 pl-9 pr-8 text-[13.5px] text-[var(--text)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-emerald-500 sm:w-60"
              />
              {syllabusQuery && (
                <button
                  type="button"
                  onClick={() => setSyllabusQuery("")}
                  aria-label={lang === "bn" ? "ফিল্টার মুছো" : "Clear filter"}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={toggleExpandAll}
              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-[13px] font-semibold text-[var(--text)] transition hover:border-emerald-500/60 hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer whitespace-nowrap"
            >
              {allExpanded
                ? lang === "bn"
                  ? "সব গুটিয়ে রাখো"
                  : "Collapse All"
                : lang === "bn"
                  ? "সব খুলে দেখো"
                  : "Expand All"}
            </button>
          </div>
        </div>

        {/* Flat Module Sections (NO card-inside-card boxes) */}
        {filteredModules.length > 0 ? (
          <div className="space-y-8">
            {filteredModules.map(({ mod, lessons, totalLessons, modMinutes, modDone }) => {
              const isSearching = syllabusQuery.trim().length > 0;
              const isOpen = isSearching || activeExpandedIds.has(mod.id);
              const modPct =
                totalLessons > 0 ? Math.round((modDone / totalLessons) * 100) : 0;
              const modNum = String(mod.order).padStart(2, "0");

              return (
                <div key={mod.id} id={mod.id} className="space-y-0 scroll-mt-24">
                  {/* Flat border-bottom module header */}
                  <button
                    type="button"
                    onClick={() => toggleModule(mod.id)}
                    aria-expanded={isOpen}
                    className="group flex w-full flex-col gap-2 border-b border-[var(--border)] pb-3 text-left transition hover:border-emerald-500/50 sm:flex-row sm:items-end sm:justify-between cursor-pointer"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-[12.5px] font-medium text-[var(--text-muted)]">
                        <span className="font-mono-code font-semibold text-emerald-600 dark:text-emerald-400">
                          {modNum}
                        </span>
                        <span aria-hidden="true" className="opacity-40">·</span>
                        <span>{localizeModuleBadge(mod, lang)}</span>
                        {mod.books && (
                          <>
                            <span aria-hidden="true" className="opacity-40">·</span>
                            <span className="truncate">{mod.books}</span>
                          </>
                        )}
                      </div>
                      <h3 className="text-[18px] sm:text-[19px] font-semibold leading-snug text-[var(--text)] group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                        <RichText text={mod.title[lang]} />
                      </h3>
                      <p className="text-[14px] leading-relaxed text-[var(--text-muted)]">
                        <RichText text={mod.subtitle[lang]} />
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-3.5 pt-1 sm:pt-0">
                      <div className="flex items-center gap-2.5 text-[12.5px] text-[var(--text-muted)] tabular-nums">
                        <span
                          className={
                            modDone === totalLessons && totalLessons > 0
                              ? "font-semibold text-emerald-600 dark:text-emerald-400"
                              : ""
                          }
                        >
                          {modDone}/{totalLessons}
                        </span>
                        <div className="hidden sm:block h-1.5 w-16 overflow-hidden rounded-full bg-[var(--surface-alt)]">
                          <div
                            className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                            style={{ width: `${modPct}%` }}
                          />
                        </div>
                        <span>{formatCourseDuration(modMinutes, lang)}</span>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </div>
                  </button>

                  {/* Flat Single-Row Lesson List */}
                  {isOpen && (
                    <div className="divide-y divide-[var(--border)]/60">
                      {lessons.map(({ lesson, number }) => {
                        const st = effectiveStatus[lesson.slug];
                        const isResume = lesson.slug === resumeSlug && !isCompleted;

                        return (
                          <Link
                            key={lesson.slug}
                            href={`/lessons/${lesson.slug}?course=${course.slug}`}
                            className={`group flex items-center justify-between gap-4 rounded-md px-2.5 py-2.5 sm:px-3 transition hover:bg-[var(--surface-alt)]/75 ${
                              isResume && isStarted
                                ? "bg-emerald-500/[0.06]"
                                : ""
                            }`}
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              <span className="flex h-4 w-4 shrink-0 items-center justify-center">
                                {st === "done" ? (
                                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                                ) : st === "learning" ? (
                                  <span className="h-2 w-2 rounded-full bg-amber-500 ring-4 ring-amber-500/20" />
                                ) : (
                                  <Circle className="h-3.5 w-3.5 text-[var(--text-muted)]/40" />
                                )}
                              </span>

                              <span className="w-7 shrink-0 font-mono-code text-[12.5px] tabular-nums text-[var(--text-muted)]">
                                {number}
                              </span>

                              <span className="truncate text-[14.5px] font-medium text-[var(--text)] transition-colors group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                                <RichText text={lesson.title[lang]} />
                              </span>

                              {isResume && isStarted && (
                                <span className="hidden sm:inline-flex shrink-0 rounded bg-emerald-500/15 px-1.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                                  {lang === "bn" ? "পরবর্তী" : "Next"}
                                </span>
                              )}
                            </div>

                            <div className="flex shrink-0 items-center gap-2.5 text-[12.5px] text-[var(--text-muted)]">
                              <div className="hidden md:flex items-center gap-1.5">
                                {lesson.deepChapter && (
                                  <span className="rounded bg-violet-500/10 px-1.5 py-0.5 text-[11.5px] font-medium text-violet-700 dark:text-violet-300">
                                    {lang === "bn" ? "ডিপ" : "Deep"}
                                  </span>
                                )}
                                <span className="rounded bg-cyan-500/10 px-1.5 py-0.5 text-[11.5px] font-medium text-cyan-700 dark:text-cyan-300">
                                  {lang === "bn" ? "ভিজ্যুয়াল" : "Viz"}
                                </span>
                                {lesson.quiz.length > 0 && (
                                  <span className="rounded bg-amber-500/10 px-1.5 py-0.5 text-[11.5px] font-medium text-amber-700 dark:text-amber-300 tabular-nums">
                                    {lang === "bn"
                                      ? `${lesson.quiz.length} কুইজ`
                                      : `${lesson.quiz.length} Qs`}
                                  </span>
                                )}
                              </div>

                              <span className="inline-flex w-14 items-center justify-end gap-1 tabular-nums">
                                <Clock className="h-3 w-3 opacity-70" />
                                {lang === "bn"
                                  ? `${lesson.readMinutes} মি.`
                                  : `${lesson.readMinutes}m`}
                              </span>
                            </div>
                          </Link>
                        );
                      })}

                      {mod.plannedLessons?.map((pl, pIdx) => (
                        <div
                          key={`${mod.id}-planned-${pIdx}`}
                          className="flex items-center justify-between gap-4 rounded-md border border-dashed border-[var(--border)]/70 px-2.5 py-2.5 sm:px-3 opacity-85"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <Circle className="h-3.5 w-3.5 shrink-0 text-amber-500/70" />
                            <span className="truncate text-[14px] font-medium text-[var(--text)]">
                              <RichText text={pl.title[lang]} />
                            </span>
                          </div>
                          <span className="shrink-0 rounded bg-amber-500/12 px-2 py-0.5 font-mono-code text-[10.5px] font-bold text-amber-800 dark:text-amber-300">
                            {lang === "bn" ? `ওয়েভ ${course.waveNumber ?? 1}` : `Wave ${course.waveNumber ?? 1}`}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-[var(--border)] bg-[var(--surface-alt)]/40 p-10 text-center text-[15px] text-[var(--text-muted)]">
            {lang === "bn"
              ? "এই সার্চে সিলেবাসের কোনো লেসন পাওয়া যায়নি।"
              : "No lessons in this syllabus match your search."}
          </div>
        )}
      </section>

      <hr className="border-[var(--border)]" />

      {course.slug === "dsa-problem-solving" && (
        <section className="space-y-4">
          <div className="space-y-1">
            <h2 className="flex items-center gap-2 text-[22px] sm:text-[24px] font-bold leading-snug text-[var(--text)]">
              <Code2 className="h-5 w-5 text-emerald-500 shrink-0" />
              {lang === "bn"
                ? "টপিক-ভিত্তিক প্র্যাকটিস প্রবলেম লিস্ট (LeetCode স্টাইল)"
                : "Topic-Wise Practice Problem List (LeetCode Style)"}
            </h2>
            <p className="text-[14px] text-[var(--text-muted)]">
              {lang === "bn"
                ? "প্রতিটি DSA লেসনের সাথে ম্যাপ করা লাইভ অ্যারেনা প্যাটার্ন — ক্লিক করে সরাসরি প্রবলেম সমাধান করো।"
                : "Jump straight from any DSA lesson to its matched Practice Arena problem pattern."}
            </p>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {course.modules
              .flatMap((m) => m.lessonSlugs)
              .filter((slug) => DSA_LESSON_PRACTICE_MAP[slug])
              .map((slug) => {
                const lesson = LESSON_MAP.get(slug);
                const links = DSA_LESSON_PRACTICE_MAP[slug];
                return (
                  <div
                    key={`dsa-prac-${slug}`}
                    className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 space-y-2.5"
                  >
                    <Link
                      href={`/lessons/${slug}?course=${course.slug}`}
                      className="block text-[14.5px] font-semibold text-[var(--text)] hover:text-emerald-600 dark:hover:text-emerald-400"
                    >
                      {lesson ? lesson.shortTitle[lang] : slug}
                    </Link>
                    <div className="flex flex-wrap gap-1.5">
                      {links.map((lk) => (
                        <Link
                          key={`${slug}-${lk.patternId}`}
                          href={`/practice?pattern=${lk.patternId}`}
                          className="rounded-md border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1 text-[12px] font-semibold text-emerald-700 transition hover:bg-emerald-500/20 dark:text-emerald-300"
                        >
                          {lk.label[lang]} →
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              })}
          </div>
        </section>
      )}

      {/* Related Hands-On Projects & Practice */}
      <section className="space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <h2 className="flex items-center gap-2 text-[22px] sm:text-[24px] font-bold leading-snug text-[var(--text)]">
              <FolderGit2 className="h-5 w-5 text-violet-500 shrink-0" />
              {lang === "bn"
                ? "হাতে-কলমে প্রজেক্ট ও প্র্যাকটিস"
                : "Related Projects & Practice"}
            </h2>
            <p className="text-[14.5px] text-[var(--text-muted)]">
              {lang === "bn"
                ? "শুধু পড়া নয় — এই কোর্সের জ্ঞান বাস্তব প্রজেক্ট ও ইন্টারঅ্যাক্টিভ প্র্যাকটিসে প্রয়োগ করো।"
                : "Apply course concepts in portfolio-ready systems projects and interactive drills."}
            </p>
          </div>
          <Link
            href="/practice"
            className="inline-flex items-center gap-1.5 self-start rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2 text-[13.5px] font-semibold text-emerald-700 transition hover:bg-emerald-500/20 dark:text-emerald-300"
          >
            <Terminal className="h-4 w-4" />
            {lang === "bn" ? "প্র্যাকটিস হাবে যাও" : "Open Practice Hub"}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {relatedProjects.length > 0 && (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {relatedProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group flex h-full flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 transition hover:border-violet-500/60"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-md px-2 py-0.5 text-[12px] font-semibold ${
                        TIER_PILL_CLS[project.tier] ??
                        "bg-[var(--surface-alt)] text-[var(--text-muted)]"
                      }`}
                    >
                      {localizeProjectTier(project.tier, lang)}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[var(--text-muted)] tabular-nums">
                      <Clock className="h-3.5 w-3.5" />
                      {project.estimatedHours}
                    </span>
                  </div>

                  <h3 className="text-[16px] font-semibold leading-snug text-[var(--text)] group-hover:text-violet-600 dark:group-hover:text-violet-400">
                    <RichText text={project.title[lang]} />
                  </h3>

                  <p className="line-clamp-2 text-[13.5px] leading-[1.65] text-[var(--text-muted)]">
                    <RichText text={project.tagline[lang]} />
                  </p>
                </div>

                <div className="mt-4 space-y-3 border-t border-[var(--border)] pt-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.skills.slice(0, 4).map((skill) => (
                      <span
                        key={skill}
                        className="rounded bg-[var(--surface-alt)] px-1.5 py-0.5 font-mono-code text-[11px] font-medium text-[var(--text-muted)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-[13px] font-semibold text-violet-600 dark:text-violet-400">
                    <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[var(--text-muted)]">
                      <Code2 className="h-3.5 w-3.5" />
                      {lang === "bn" ? "পোর্টফোলিও ল্যাব" : "Portfolio Lab"}
                    </span>
                    <span className="inline-flex items-center gap-1 transition-transform group-hover:translate-x-0.5">
                      {lang === "bn" ? "প্রজেক্ট দেখো" : "View Project"}{" "}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <hr className="border-[var(--border)]" />

      {/* Course Certification & Final Exam Section */}
      <section
        id="course-certification"
        className="rounded-2xl border border-[var(--brand)]/35 bg-gradient-to-br from-[var(--brand)]/[0.06] via-[var(--surface)] to-[var(--surface-alt)] p-6 sm:p-7 space-y-6"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--brand)]/12 px-3 py-1 text-xs font-bold text-[var(--brand)]">
              <Award className="h-3.5 w-3.5" />
              {lang === "bn"
                ? "কোর্স সার্টিফিকেশন ও ফাইনাল এক্সাম"
                : "COURSE CERTIFICATION & FINAL EXAM"}
            </div>
            <h2 className="text-[22px] sm:text-[24px] font-bold leading-snug text-[var(--text)]">
              {lang === "bn"
                ? "তোমার দক্ষতা প্রমাণ করো — ভেরিফায়েড সার্টিফিকেট অর্জন করো"
                : "Prove Your Mastery — Earn a Verified Certificate"}
            </h2>
            <p className="text-[14.5px] leading-relaxed text-[var(--text-muted)]">
              {lang === "bn"
                ? "কোর্সের অন্তত ৮০% লেসন সম্পন্ন করে সার্ভার-ভেরিফায়েড অনলাইন এক্সাম দাও (১০০% ফ্রি), অথবা সিনিয়র ইঞ্জিনিয়ারের সাথে লাইভ জুম টেকনিক্যাল ইন্টারভিউ দিয়ে অর্জন করো প্রিমিয়াম গোল্ড সিল।"
                : "Complete at least 80% of lessons to take our free server-verified online exam, or book a live Zoom technical interview for the Gold Seal credential."}
            </p>
          </div>

          <div className="shrink-0 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-left sm:text-right space-y-1">
            <div className="text-xs font-semibold text-[var(--text-muted)]">
              {lang === "bn" ? "বর্তমান অগ্রগতি" : "Your Progress"}
            </div>
            <div className="font-mono-code text-xl font-bold tabular-nums text-[var(--text)]">
              {pct}%{" "}
              <span className="text-xs font-medium text-[var(--text-muted)]">
                ({doneCount}/{allCourseSlugs.length})
              </span>
            </div>
            <div className="text-[11.5px] font-semibold text-emerald-700 dark:text-emerald-400">
              {pct >= 80
                ? lang === "bn"
                  ? "এক্সাম আনলক হয়েছে ✓"
                  : "Exam Unlocked ✓"
                : lang === "bn"
                  ? "৮০% হলে অফিশিয়াল আনলক"
                  : "80% required to unlock"}
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1.5">
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--surface-alt)]">
            <div
              className="h-full rounded-full bg-[var(--brand)] transition-all duration-300"
              style={{ width: `${Math.min(100, pct)}%` }}
            />
          </div>
        </div>

        {/* Two-Tier Certification Cards */}
        <div className="grid gap-4 md:grid-cols-2">
          {/* Tier 1: Free Verified Online Exam */}
          <div className="flex flex-col justify-between gap-4 rounded-xl border border-[var(--brand)]/35 bg-[var(--surface)] p-5">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--brand)]">
                <ShieldCheck className="h-4 w-4" />
                {lang === "bn" ? "টিয়ার ১ · ১০০% ফ্রি" : "TIER 1 · 100% FREE"}
              </div>
              <h3 className="text-[17px] font-bold text-[var(--text)]">
                {lang === "bn"
                  ? "ফ্রি ভেরিফায়েড অনলাইন এক্সাম"
                  : "Free Verified Online Exam"}
              </h3>
              <p className="text-[13.5px] leading-relaxed text-[var(--text-muted)]">
                {lang === "bn"
                  ? "৩৫টি র‍্যান্ডম অ-পুনরাবৃত্ত MCQ · ৭৫% পাস মার্ক · ইনস্ট্যান্ট QR ভেরিফিকেশন (/verify), প্রিন্টেবল PDF, LinkedIn ও Open Badges 3.0।"
                  : "35 randomized non-repeating MCQs · 75% pass threshold · instant QR verification (/verify), printable PDF, LinkedIn & Open Badges 3.0."}
              </p>
            </div>
            <Link
              href={`/courses/${course.slug}/exam`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--brand)] px-4 py-2.5 text-[14px] font-semibold text-[var(--on-brand)] transition hover:bg-[var(--brand-hover)]"
            >
              <Award className="h-4 w-4" />
              <span>
                {lang === "bn" ? "ফাইনাল এক্সাম দাও" : "Take Free Final Exam"}
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Tier 2: Paid Live Zoom Interview Gold Certificate */}
          <div className="flex flex-col justify-between gap-4 rounded-xl border border-amber-500/45 bg-gradient-to-br from-amber-500/[0.08] via-[var(--surface)] to-amber-500/[0.03] p-5">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 dark:text-amber-300">
                <Sparkles className="h-4 w-4" />
                {lang === "bn"
                  ? "টিয়ার ২ · প্রো গোল্ড সিল"
                  : "TIER 2 · PRO GOLD SEAL"}
              </div>
              <h3 className="text-[17px] font-bold text-[var(--text)]">
                {lang === "bn"
                  ? "পেইড লাইভ জুম ইন্টারভিউ গোল্ড সার্টিফিকেট"
                  : "Paid Live Zoom Interview Gold Certificate"}
              </h3>
              <p className="text-[13.5px] leading-relaxed text-[var(--text-muted)]">
                {lang === "bn"
                  ? "লাইভ জুম টেকনিক্যাল ইন্টারভিউ + প্রোক্টরড অ্যাসেসমেন্ট → গোল্ড সিল সার্টিফিকেট, ইন্টারভিউয়ারের অফিসিয়াল রিভিউ নোট ও প্রো ব্যাজ।"
                  : "Live 1-on-1 Zoom technical interview + proctored exam → Gold Seal credential with verified interviewer notes & pro badge."}
              </p>
            </div>
            <Link
              href={`/mentorship?plan=live-interview-cert&course=${encodeURIComponent(course.slug)}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-amber-600 px-4 py-2.5 text-[14px] font-semibold text-white transition hover:bg-amber-500 dark:bg-amber-500 dark:text-slate-950"
            >
              <Video className="h-4 w-4" />
              <span>
                {lang === "bn"
                  ? "লাইভ জুম গোল্ড সিল বুক করো"
                  : "Book Live Zoom Gold Seal"}
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
        </div>

        {/* W3Schools-Style Sticky Right-Rail Banners */}
        <aside className="xl:sticky xl:top-[78px]">
          <RightRailBanners
            courseSlug={course.slug}
            placement="course_right_rail"
          />
        </aside>
      </div>
    </div>
  );
}
