"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Clock,
  Code2,
  Cpu,
  FolderGit2,
  GraduationCap,
  HelpCircle,
  Layers,
  Play,
  Search,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import {
  formatCourseDuration,
  getCourseLessonSlugs,
  getCourseStats,
  getResumeLessonSlug,
} from "@/data/courses";
import { ALL_LESSONS } from "@/data/lessons";
import { PORTFOLIO_PROJECTS } from "@/data/projects";
import type { CourseDef, CourseLevel, CourseModule, Lang, LessonData } from "@/types/content";
import { RichText } from "./RichText";

const LESSON_MAP = new Map<string, LessonData>(
  ALL_LESSONS.map((lesson) => [lesson.slug, lesson]),
);

const LEVEL_BADGE_CLS: Record<CourseLevel, string> = {
  "Zero → Top 1%":
    "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
  Beginner:
    "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
  Intermediate:
    "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
  Advanced:
    "bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30",
};

const TIER_PILL_CLS: Record<string, string> = {
  Apprentice: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  Practitioner: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
  Expert: "bg-violet-500/15 text-violet-700 dark:text-violet-300",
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

  const isCompleted = allCourseSlugs.length > 0 && doneCount === allCourseSlugs.length;
  const isStarted = doneCount > 0 || hasLearning;

  const resumeSlug = useMemo(
    () => getResumeLessonSlug(course, effectiveStatus) ?? allCourseSlugs[0] ?? "",
    [course, effectiveStatus, allCourseSlugs],
  );
  const resumeLesson = LESSON_MAP.get(resumeSlug);

  const defaultExpandedModuleId = useMemo(() => {
    const found = course.modules.find((m) => m.lessonSlugs.includes(resumeSlug));
    return found?.id ?? course.modules[0]?.id ?? "";
  }, [course.modules, resumeSlug]);

  // Track user-toggled module expansion; null means "follow defaultExpandedModuleId"
  const [expandedIds, setExpandedIds] = useState<Set<string> | null>(null);
  const [syllabusQuery, setSyllabusQuery] = useState("");

  const activeExpandedIds = useMemo(() => {
    if (expandedIds !== null) return expandedIds;
    return defaultExpandedModuleId ? new Set([defaultExpandedModuleId]) : new Set<string>();
  }, [expandedIds, defaultExpandedModuleId]);

  const allExpanded =
    course.modules.length > 0 &&
    course.modules.every((m) => activeExpandedIds.has(m.id));

  const toggleModule = (modId: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev ?? (defaultExpandedModuleId ? [defaultExpandedModuleId] : []));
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
            (item): item is { lesson: LessonData; number: string } => item !== null,
          );

        const modMinutes = lessons.reduce((acc, item) => acc + item.lesson.readMinutes, 0);
        const modDone = lessons.filter(
          (item) => effectiveStatus[item.lesson.slug] === "done",
        ).length;

        if (!q) {
          return { mod, lessons, totalLessons: lessons.length, modMinutes, modDone };
        }

        const modHay = `${mod.badge} ${mod.title.bn} ${mod.title.en} ${mod.subtitle.bn} ${mod.subtitle.en} ${mod.books ?? ""}`.toLowerCase();
        if (modHay.includes(q)) {
          return { mod, lessons, totalLessons: lessons.length, modMinutes, modDone };
        }

        const matchingLessons = lessons.filter(({ lesson }) => {
          const lHay = `${lesson.slug} ${lesson.title.bn} ${lesson.title.en} ${lesson.shortTitle.bn} ${lesson.shortTitle.en} ${lesson.summary.bn} ${lesson.summary.en}`.toLowerCase();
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
    "bg-[var(--surface-alt)] text-[var(--text-muted)] border-[var(--border)]";

  return (
    <div className="mx-auto max-w-6xl px-4 py-5 sm:px-8 sm:py-8 space-y-7 sm:space-y-8">
      {/* Educative-style Hero Section */}
      <section className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm sm:p-8">
        {/* Breadcrumb */}
        <nav
          aria-label={lang === "bn" ? "ব্রেডক্রাম্ব" : "Breadcrumb"}
          className="mb-3 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[var(--text-muted)] sm:mb-4"
        >
          <Link
            href="/courses"
            className="transition hover:text-emerald-600 dark:hover:text-emerald-400"
          >
            {lang === "bn" ? "কোর্স ক্যাটালগ" : "Courses"}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 opacity-60" />
          <span className="text-[var(--text)]">
            {lang === "bn" ? course.title.bn : course.shortTitle}
          </span>
        </nav>

        <div className="grid gap-4 sm:gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left: Course Info & Responsive KPI Strip */}
          <div className="space-y-3 sm:space-y-4 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded bg-teal-500/15 px-2 py-0.5 font-mono-code text-[10px] font-bold tracking-wider text-teal-700 dark:text-teal-300">
                <GraduationCap className="h-3 w-3" />
                {lang === "bn" ? "ইন্টারঅ্যাক্টিভ কোর্স" : "INTERACTIVE COURSE"}
              </span>
              <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono-code text-[10px] font-bold tracking-wider text-emerald-700 dark:text-emerald-300">
                {lang === "bn" ? "ফ্রি" : "FREE"}
              </span>
              <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${levelCls}`}>
                {localizeCourseLevel(course.level, lang)}
              </span>
            </div>

            <h1 className="text-xl font-extrabold tracking-tight sm:text-4xl">
              <RichText text={course.title[lang]} />
            </h1>

            <p className="text-xs leading-relaxed text-[var(--text-muted)] sm:text-base">
              <RichText text={course.description[lang]} />
            </p>

            {/* Responsive KPI Strip: Compact inline pill strip on mobile (zero 2+2+1 orphan), 5-col grid on sm+ */}
            <div className="flex flex-wrap gap-1.5 pt-1 sm:grid sm:grid-cols-5 sm:gap-2.5 sm:pt-2">
              <div className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1.5 sm:flex sm:flex-col sm:items-start sm:gap-1 sm:rounded-xl sm:px-3 sm:py-2.5">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--text-muted)] sm:text-[10px] sm:font-bold sm:uppercase sm:tracking-wider">
                  <Layers className="h-3.5 w-3.5 text-teal-500" />
                  <span className="hidden sm:inline">{lang === "bn" ? "মডিউল" : "Modules"}</span>
                </span>
                <span className="font-mono-code text-xs font-extrabold text-[var(--text)] sm:text-base">
                  {stats.moduleCount}
                  <span className="ml-1 font-sans text-[11px] font-semibold text-[var(--text-muted)] sm:hidden">
                    {lang === "bn" ? "মডিউল" : "Modules"}
                  </span>
                </span>
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1.5 sm:flex sm:flex-col sm:items-start sm:gap-1 sm:rounded-xl sm:px-3 sm:py-2.5">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--text-muted)] sm:text-[10px] sm:font-bold sm:uppercase sm:tracking-wider">
                  <BookOpen className="h-3.5 w-3.5 text-emerald-500" />
                  <span className="hidden sm:inline">{lang === "bn" ? "লেসন" : "Lessons"}</span>
                </span>
                <span className="font-mono-code text-xs font-extrabold text-[var(--text)] sm:text-base">
                  {stats.lessonCount}
                  <span className="ml-1 font-sans text-[11px] font-semibold text-[var(--text-muted)] sm:hidden">
                    {lang === "bn" ? "লেসন" : "Lessons"}
                  </span>
                </span>
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1.5 sm:flex sm:flex-col sm:items-start sm:gap-1 sm:rounded-xl sm:px-3 sm:py-2.5">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--text-muted)] sm:text-[10px] sm:font-bold sm:uppercase sm:tracking-wider">
                  <Clock className="h-3.5 w-3.5 text-cyan-500" />
                  <span className="hidden sm:inline">{lang === "bn" ? "সময়" : "Est. Time"}</span>
                </span>
                <span className="font-mono-code text-xs font-extrabold text-[var(--text)] sm:text-base">
                  {formatCourseDuration(stats.totalMinutes, lang)}
                </span>
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1.5 sm:flex sm:flex-col sm:items-start sm:gap-1 sm:rounded-xl sm:px-3 sm:py-2.5">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--text-muted)] sm:text-[10px] sm:font-bold sm:uppercase sm:tracking-wider">
                  <Cpu className="h-3.5 w-3.5 text-violet-500" />
                  <span className="hidden sm:inline">
                    {lang === "bn" ? "ভিজ্যুয়ালাইজার" : "Visualizers"}
                  </span>
                </span>
                <span className="font-mono-code text-xs font-extrabold text-[var(--text)] sm:text-base">
                  {stats.visualizerCount}
                  <span className="ml-1 font-sans text-[11px] font-semibold text-[var(--text-muted)] sm:hidden">
                    {lang === "bn" ? "ভিজ্যুয়ালাইজার" : "Viz"}
                  </span>
                </span>
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1.5 sm:flex sm:flex-col sm:items-start sm:gap-1 sm:rounded-xl sm:px-3 sm:py-2.5">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--text-muted)] sm:text-[10px] sm:font-bold sm:uppercase sm:tracking-wider">
                  <HelpCircle className="h-3.5 w-3.5 text-amber-500" />
                  <span className="hidden sm:inline">{lang === "bn" ? "কুইজ" : "Quizzes"}</span>
                </span>
                <span className="font-mono-code text-xs font-extrabold text-[var(--text)] sm:text-base">
                  {stats.quizCount}
                  <span className="ml-1 font-sans text-[11px] font-semibold text-[var(--text-muted)] sm:hidden">
                    {lang === "bn" ? "কুইজ" : "Quizzes"}
                  </span>
                </span>
              </div>
            </div>
          </div>

          {/* Right: Progress & Start/Continue Card */}
          <div className="rounded-2xl border border-emerald-500/30 bg-[var(--surface-alt)] p-4 sm:p-5 lg:col-span-4 space-y-3 sm:space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[var(--text-muted)]">
                {lang === "bn" ? "তোমার অগ্রগতি" : "Your Progress"}
              </span>
              <span className="font-mono-code text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
                {doneCount}/{allCourseSlugs.length} · {pct}%
              </span>
            </div>

            <div className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--surface)]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>

            <p className="text-xs leading-relaxed text-[var(--text-muted)]">
              {isCompleted
                ? lang === "bn"
                  ? "অভিনন্দন! এই কোর্সের সব লেসন সম্পন্ন হয়েছে। যেকোনো লেসন আবার রিভিউ করতে পারো।"
                  : "Congratulations! You've completed every lesson in this course. Revisit any lesson anytime."
                : isStarted
                ? lang === "bn"
                  ? `আরও ${allCourseSlugs.length - doneCount}টি লেসন বাকি আছে। যেখান থেকে থেমেছিলে সেখান থেকেই শুরু করো।`
                  : `${allCourseSlugs.length - doneCount} lessons remaining. Pick up right where you left off.`
                : lang === "bn"
                ? "ভিডিও স্ক্রাবিং ছাড়াই সরাসরি প্রথম ইন্টারঅ্যাক্টিভ লেসন দিয়ে শুরু করো।"
                : "Jump straight into the first interactive lesson with live visualizers and quizzes."}
            </p>

            {resumeSlug && (
              <Link
                href={`/lessons/${resumeSlug}?course=${course.slug}`}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-center text-sm font-extrabold text-white shadow-sm transition hover:bg-emerald-500"
              >
                <Play className="h-4 w-4 shrink-0 fill-current" />
                <span className="truncate">
                  {isCompleted
                    ? lang === "bn"
                      ? "কোর্স রিভিউ করো"
                      : "Review Course"
                    : isStarted && resumeLesson
                    ? lang === "bn"
                      ? `চালিয়ে যাও: ${resumeLesson.shortTitle.bn}`
                      : `Continue: ${resumeLesson.shortTitle.en}`
                    : lang === "bn"
                    ? "কোর্স শুরু করো"
                    : "Start Course"}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
            )}

            <div className="flex items-center justify-between border-t border-[var(--border)] pt-3 text-[11px] font-semibold text-[var(--text-muted)]">
              <span>{lang === "bn" ? "ডিপ চ্যাপ্টার" : "Deep Chapters"}</span>
              <span className="font-mono-code font-bold text-[var(--text)]">
                {stats.deepCount}/{stats.lessonCount}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* What You'll Learn & Prerequisites (2-col grid) */}
      <section className="grid gap-5 lg:grid-cols-12">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 lg:col-span-7 space-y-4">
          <h2 className="flex items-center gap-2 text-lg font-extrabold">
            <Sparkles className="h-4 w-4 text-emerald-500" />
            {lang === "bn" ? "এই কোর্সে যা শিখবে" : "What You'll Learn"}
          </h2>
          <ul className="space-y-3">
            {course.outcomes.map((outcome, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text)]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <span>
                  <RichText text={outcome[lang]} />
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col justify-between gap-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 lg:col-span-5">
          <div className="space-y-2.5">
            <h2 className="flex items-center gap-2 text-lg font-extrabold">
              <BookMarked className="h-4 w-4 text-cyan-500" />
              {lang === "bn" ? "পূর্বশর্ত" : "Prerequisites"}
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-muted)]">
              <RichText text={course.prerequisites[lang]} />
            </p>
          </div>

          {sourceBooks.length > 0 && (
            <div className="space-y-2.5 border-t border-[var(--border)] pt-4">
              <h3 className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                {lang === "bn" ? "রেফারেন্স ও মূল বইসমূহ" : "Source Books & References"}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {sourceBooks.map((book) => (
                  <span
                    key={book}
                    className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1 font-mono-code text-[11px] font-semibold text-[var(--text)]"
                  >
                    <BookOpen className="h-3 w-3 text-teal-500" />
                    {book}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Course Contents / Syllabus Accordion (Educative signature UX) */}
      <section className="space-y-4">
        <div className="flex flex-col gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-extrabold">
              {lang === "bn" ? "কোর্স সিলেবাস" : "Course Contents"}
            </h2>
            <p className="mt-0.5 font-mono-code text-xs font-semibold text-[var(--text-muted)]">
              {stats.moduleCount}{" "}
              {lang === "bn" ? "মডিউল" : stats.moduleCount === 1 ? "Module" : "Modules"} ·{" "}
              {stats.lessonCount}{" "}
              {lang === "bn" ? "লেসন" : stats.lessonCount === 1 ? "Lesson" : "Lessons"} ·{" "}
              {formatCourseDuration(stats.totalMinutes, lang)}
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            {/* Inline Syllabus Search */}
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="text"
                value={syllabusQuery}
                onChange={(e) => setSyllabusQuery(e.target.value)}
                placeholder={
                  lang === "bn" ? "সিলেবাসে লেসন খুঁজো..." : "Filter syllabus..."
                }
                aria-label={lang === "bn" ? "সিলেবাস ফিল্টার" : "Filter syllabus"}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] py-2 pl-8 pr-8 text-xs text-[var(--text)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-emerald-500 sm:w-56"
              />
              {syllabusQuery && (
                <button
                  type="button"
                  onClick={() => setSyllabusQuery("")}
                  aria-label={lang === "bn" ? "ফিল্টার মুছো" : "Clear filter"}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Expand All / Collapse All */}
            <button
              type="button"
              onClick={toggleExpandAll}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3.5 py-2 text-xs font-bold text-[var(--text)] transition hover:border-emerald-500/60 hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer"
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

        {/* Collapsible Module Cards */}
        {filteredModules.length > 0 ? (
          <div className="space-y-3">
            {filteredModules.map(({ mod, lessons, totalLessons, modMinutes, modDone }) => {
              const isSearching = syllabusQuery.trim().length > 0;
              const isOpen = isSearching || activeExpandedIds.has(mod.id);
              const modPct =
                totalLessons > 0 ? Math.round((modDone / totalLessons) * 100) : 0;
              const modNum = String(mod.order).padStart(2, "0");

              return (
                <div
                  key={mod.id}
                  className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm transition"
                >
                  {/* Module Header Button */}
                  <button
                    type="button"
                    onClick={() => toggleModule(mod.id)}
                    aria-expanded={isOpen}
                    className="flex w-full flex-col gap-3 p-5 text-left transition hover:bg-[var(--surface-alt)]/50 sm:flex-row sm:items-center sm:justify-between cursor-pointer"
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 font-mono-code text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                        {modNum}
                      </span>

                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono-code text-[10px] font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
                            {localizeModuleBadge(mod, lang)}
                          </span>
                          {mod.books && (
                            <span className="rounded bg-[var(--surface-alt)] px-1.5 py-0.5 font-mono-code text-[10px] font-semibold text-[var(--text-muted)]">
                              {mod.books}
                            </span>
                          )}
                        </div>
                        <h3 className="text-base font-extrabold text-[var(--text)]">
                          <RichText text={mod.title[lang]} />
                        </h3>
                        <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                          <RichText text={mod.subtitle[lang]} />
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center justify-between gap-4 pl-11 sm:justify-end sm:pl-0">
                      <div className="space-y-1 sm:w-32 sm:text-right">
                        <div className="flex items-center gap-2 sm:justify-end">
                          <span
                            className={`rounded-full px-2 py-0.5 font-mono-code text-[10px] font-bold ${
                              modDone === totalLessons && totalLessons > 0
                                ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                                : "bg-[var(--surface-alt)] text-[var(--text-muted)]"
                            }`}
                          >
                            {modDone}/{totalLessons} {lang === "bn" ? "সম্পন্ন" : "done"}
                          </span>
                          <span className="font-mono-code text-[11px] font-semibold text-[var(--text-muted)]">
                            {formatCourseDuration(modMinutes, lang)}
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-alt)]">
                          <div
                            className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                            style={{ width: `${modPct}%` }}
                          />
                        </div>
                      </div>

                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[var(--text-muted)] transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </div>
                  </button>

                  {/* Expanded Lesson Rows */}
                  {isOpen && (
                    <div className="divide-y divide-[var(--border)] border-t border-[var(--border)] bg-[var(--surface-alt)]/30">
                      {lessons.map(({ lesson, number }) => {
                        const st = effectiveStatus[lesson.slug];
                        const isResume = lesson.slug === resumeSlug && !isCompleted;

                        return (
                          <Link
                            key={lesson.slug}
                            href={`/lessons/${lesson.slug}?course=${course.slug}`}
                            className={`group flex flex-col gap-2.5 px-5 py-3.5 transition hover:bg-[var(--surface-alt)] sm:flex-row sm:items-center sm:justify-between ${
                              isResume ? "bg-emerald-500/[0.04]" : ""
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              {/* Status Icon */}
                              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                                {st === "done" ? (
                                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                                ) : st === "learning" ? (
                                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500 ring-4 ring-amber-500/20" />
                                ) : (
                                  <Circle className="h-4 w-4 text-[var(--text-muted)]/45" />
                                )}
                              </span>

                              <div className="space-y-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="font-mono-code text-[11px] font-bold text-[var(--text-muted)]">
                                    {number}
                                  </span>
                                  <span className="text-sm font-bold text-[var(--text)] transition-colors group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                                    <RichText text={lesson.title[lang]} />
                                  </span>
                                  {isResume && isStarted && (
                                    <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono-code text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                                      {lang === "bn" ? "পরবর্তী" : "UP NEXT"}
                                    </span>
                                  )}
                                </div>

                                {/* Educative-style Micro-badges */}
                                <div className="flex flex-wrap items-center gap-1.5">
                                  {lesson.deepChapter && (
                                    <span className="rounded bg-violet-500/15 px-1.5 py-0.5 font-mono-code text-[10px] font-bold text-violet-700 dark:text-violet-300">
                                      {lang === "bn" ? "ডিপ" : "Deep"}
                                    </span>
                                  )}
                                  <span className="rounded bg-cyan-500/15 px-1.5 py-0.5 font-mono-code text-[10px] font-bold text-cyan-700 dark:text-cyan-300">
                                    {lang === "bn" ? "ভিজ্যুয়ালাইজার" : "Visualizer"}
                                  </span>
                                  {lesson.quiz.length > 0 && (
                                    <span className="rounded bg-amber-500/15 px-1.5 py-0.5 font-mono-code text-[10px] font-bold text-amber-700 dark:text-amber-300">
                                      {lang === "bn"
                                        ? `${lesson.quiz.length} কুইজ`
                                        : `${lesson.quiz.length} Qs`}
                                    </span>
                                  )}
                                  {lesson.deepChapter?.practicePrompt && (
                                    <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono-code text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                                      {lang === "bn" ? "প্র্যাকটিস" : "Practice"}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>

                            <div className="flex shrink-0 items-center justify-end gap-3 pl-8 sm:pl-0">
                              <span className="inline-flex items-center gap-1 font-mono-code text-xs font-semibold text-[var(--text-muted)]">
                                <Clock className="h-3 w-3" />
                                {lang === "bn"
                                  ? `${lesson.readMinutes} মি.`
                                  : `${lesson.readMinutes}m`}
                              </span>
                              <ArrowRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-emerald-500" />
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface)]/60 p-10 text-center text-sm text-[var(--text-muted)]">
            {lang === "bn"
              ? "এই সার্চে সিলেবাসের কোনো লেসন পাওয়া যায়নি।"
              : "No lessons in this syllabus match your search."}
          </div>
        )}
      </section>

      {/* Related Hands-On Projects & Practice */}
      <section className="space-y-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="flex items-center gap-2 text-xl font-extrabold">
              <FolderGit2 className="h-5 w-5 text-violet-500" />
              {lang === "bn"
                ? "হাতে-কলমে প্রজেক্ট ও প্র্যাকটিস"
                : "Related Hands-On Projects & Practice"}
            </h2>
            <p className="text-xs text-[var(--text-muted)]">
              {lang === "bn"
                ? "শুধু পড়া নয় — এই কোর্সের জ্ঞান বাস্তব প্রজেক্ট ও ইন্টারঅ্যাক্টিভ প্র্যাকটিসে প্রয়োগ করো।"
                : "Turn course concepts into portfolio-ready systems projects and interactive drills."}
            </p>
          </div>
          <Link
            href="/practice"
            className="inline-flex items-center gap-1.5 self-start rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2 text-xs font-bold text-emerald-700 transition hover:bg-emerald-500/20 dark:text-emerald-300"
          >
            <Terminal className="h-3.5 w-3.5" />
            {lang === "bn" ? "প্র্যাকটিস হাবে যাও" : "Open Practice Hub"}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {relatedProjects.length > 0 && (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {relatedProjects.map((project) => (
              <Link
                key={project.slug}
                href="/projects"
                className="group flex h-full flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-500/60"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        TIER_PILL_CLS[project.tier] ??
                        "bg-[var(--surface-alt)] text-[var(--text-muted)]"
                      }`}
                    >
                      {localizeProjectTier(project.tier, lang)}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono-code text-[11px] font-semibold text-[var(--text-muted)]">
                      <Clock className="h-3 w-3" />
                      {project.estimatedHours}
                    </span>
                  </div>

                  <h3 className="text-sm font-extrabold leading-snug text-[var(--text)] group-hover:text-violet-600 dark:group-hover:text-violet-400">
                    <RichText text={project.title[lang]} />
                  </h3>

                  <p className="line-clamp-2 text-xs leading-relaxed text-[var(--text-muted)]">
                    <RichText text={project.tagline[lang]} />
                  </p>
                </div>

                <div className="mt-4 space-y-2.5 border-t border-[var(--border)] pt-3">
                  <div className="flex flex-wrap gap-1">
                    {project.skills.slice(0, 4).map((skill) => (
                      <span
                        key={skill}
                        className="rounded bg-[var(--surface-alt)] px-1.5 py-0.5 font-mono-code text-[10px] font-semibold text-[var(--text-muted)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-xs font-bold text-violet-600 dark:text-violet-400">
                    <span className="inline-flex items-center gap-1 font-mono-code text-[10px] text-[var(--text-muted)]">
                      <Code2 className="h-3 w-3" />
                      {lang === "bn" ? "পোর্টফোলিও ল্যাব" : "PORTFOLIO LAB"}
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
    </div>
  );
}
