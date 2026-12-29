"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  GraduationCap,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import {
  COURSE_GROUPS,
  COURSES,
  formatCourseDuration,
  getCourseLessonSlugs,
  getCourseStats,
} from "@/data/courses";
import { ALL_LESSONS } from "@/data/lessons";
import type { CourseDef, CourseGroup, CourseLevel, LessonData } from "@/types/content";
import { RichText } from "./RichText";

type StatusFilter = "all" | "in-progress" | "completed" | "not-started";
type LevelFilter = "all" | "Zero → Top 1%" | "Intermediate" | "Advanced";

const LESSON_MAP = new Map<string, LessonData>(
  ALL_LESSONS.map((lesson) => [lesson.slug, lesson]),
);

const LEVEL_OPTIONS: { value: LevelFilter; bn: string; en: string }[] = [
  { value: "all", bn: "সব লেভেল", en: "All Levels" },
  { value: "Zero → Top 1%", bn: "শূন্য → টপ ১%", en: "Zero → Top 1%" },
  { value: "Intermediate", bn: "ইন্টারমিডিয়েট", en: "Intermediate" },
  { value: "Advanced", bn: "অ্যাডভান্সড", en: "Advanced" },
];

const STATUS_OPTIONS: { value: StatusFilter; bn: string; en: string }[] = [
  { value: "all", bn: "সব স্ট্যাটাস", en: "All Status" },
  { value: "in-progress", bn: "চলমান", en: "In Progress" },
  { value: "completed", bn: "সম্পন্ন", en: "Completed" },
  { value: "not-started", bn: "শুরু হয়নি", en: "Not Started" },
];

function localizeCourseLevel(level: CourseLevel, lang: "bn" | "en"): string {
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

const LEVEL_BADGE_CLS: Record<CourseLevel, string> = {
  "Zero → Top 1%":
    "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
  Beginner:
    "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
  Intermediate:
    "bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/30",
  Advanced:
    "bg-violet-500/12 text-violet-700 dark:text-violet-300 border-violet-500/30",
};

interface AccentStyle {
  topBar: string;
  hoverBorder: string;
  progressBar: string;
  ctaText: string;
}

const ACCENT_STYLES: Record<string, AccentStyle> = {
  violet: {
    topBar: "from-violet-500 to-indigo-500",
    hoverBorder: "hover:border-violet-500/55 hover:shadow-[0_12px_32px_-12px_rgba(139,92,246,0.2)]",
    progressBar: "bg-violet-500",
    ctaText: "text-violet-600 dark:text-violet-400",
  },
  emerald: {
    topBar: "from-emerald-500 to-teal-500",
    hoverBorder: "hover:border-emerald-500/55 hover:shadow-[0_12px_32px_-12px_rgba(16,185,129,0.22)]",
    progressBar: "bg-emerald-500",
    ctaText: "text-emerald-600 dark:text-emerald-400",
  },
  amber: {
    topBar: "from-amber-500 to-orange-500",
    hoverBorder: "hover:border-amber-500/55 hover:shadow-[0_12px_32px_-12px_rgba(245,158,11,0.2)]",
    progressBar: "bg-amber-500",
    ctaText: "text-amber-600 dark:text-amber-400",
  },
  teal: {
    topBar: "from-teal-500 to-cyan-500",
    hoverBorder: "hover:border-teal-500/55 hover:shadow-[0_12px_32px_-12px_rgba(20,184,166,0.2)]",
    progressBar: "bg-teal-500",
    ctaText: "text-teal-600 dark:text-teal-400",
  },
  cyan: {
    topBar: "from-cyan-500 to-sky-500",
    hoverBorder: "hover:border-cyan-500/55 hover:shadow-[0_12px_32px_-12px_rgba(6,182,212,0.2)]",
    progressBar: "bg-cyan-500",
    ctaText: "text-cyan-600 dark:text-cyan-400",
  },
  blue: {
    topBar: "from-blue-500 to-indigo-500",
    hoverBorder: "hover:border-blue-500/55 hover:shadow-[0_12px_32px_-12px_rgba(59,130,246,0.2)]",
    progressBar: "bg-blue-500",
    ctaText: "text-blue-600 dark:text-blue-400",
  },
  indigo: {
    topBar: "from-indigo-500 to-violet-500",
    hoverBorder: "hover:border-indigo-500/55 hover:shadow-[0_12px_32px_-12px_rgba(99,102,241,0.2)]",
    progressBar: "bg-indigo-500",
    ctaText: "text-indigo-600 dark:text-indigo-400",
  },
  sky: {
    topBar: "from-sky-500 to-cyan-500",
    hoverBorder: "hover:border-sky-500/55 hover:shadow-[0_12px_32px_-12px_rgba(14,165,233,0.2)]",
    progressBar: "bg-sky-500",
    ctaText: "text-sky-600 dark:text-sky-400",
  },
  rose: {
    topBar: "from-rose-500 to-pink-500",
    hoverBorder: "hover:border-rose-500/55 hover:shadow-[0_12px_32px_-12px_rgba(244,63,94,0.2)]",
    progressBar: "bg-rose-500",
    ctaText: "text-rose-600 dark:text-rose-400",
  },
  slate: {
    topBar: "from-slate-500 to-zinc-500",
    hoverBorder: "hover:border-slate-500/55 hover:shadow-[0_12px_32px_-12px_rgba(100,116,139,0.2)]",
    progressBar: "bg-slate-500",
    ctaText: "text-emerald-600 dark:text-emerald-400",
  },
};

function buildCourseSearchHaystack(course: CourseDef): string {
  const parts: string[] = [
    course.slug,
    course.shortTitle,
    course.title.bn,
    course.title.en,
    course.tagline.bn,
    course.tagline.en,
    course.description.bn,
    course.description.en,
  ];
  for (const mod of course.modules) {
    parts.push(mod.badge, mod.title.bn, mod.title.en, mod.subtitle.bn, mod.subtitle.en);
    if (mod.books) parts.push(mod.books);
    for (const slug of mod.lessonSlugs) {
      const lesson = LESSON_MAP.get(slug);
      if (lesson) {
        parts.push(
          lesson.slug,
          lesson.title.bn,
          lesson.title.en,
          lesson.shortTitle.bn,
          lesson.shortTitle.en,
        );
      }
    }
  }
  return parts.join(" ").toLowerCase();
}

const COURSE_SEARCH_INDEX = new Map<string, string>(
  COURSES.map((course) => [course.slug, buildCourseSearchHaystack(course)]),
);

const COURSE_STATS_INDEX = new Map(
  COURSES.map((course) => [course.slug, getCourseStats(course)]),
);

export function CoursesCatalogClient() {
  const { lang, lessonStatus, mounted } = useApp();
  const searchParams = useSearchParams();
  const initialGroupParam = searchParams.get("group");
  const validInitialGroup: CourseGroup | "all" = COURSE_GROUPS.some(
    (g) => g.id === initialGroupParam,
  )
    ? (initialGroupParam as CourseGroup)
    : "all";

  const [selectedGroup, setSelectedGroup] = useState<CourseGroup | "all">(validInitialGroup);
  const [levelFilter, setLevelFilter] = useState<LevelFilter>("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [query, setQuery] = useState("");

  const groupCounts = useMemo(() => {
    const counts: Record<CourseGroup, number> = {
      languages: 0,
      "systems-os": 0,
      "architecture-data": 0,
      "security-ai": 0,
      "web-mobile": 0,
      "cloud-devops": 0,
      "ai-data": 0,
      specialized: 0,
      "product-leadership": 0,
    };
    for (const c of COURSES) {
      counts[c.group] += 1;
    }
    return counts;
  }, []);

  const courseProgressMap = useMemo(() => {
    const map = new Map<
      string,
      { done: number; total: number; pct: number; hasLearning: boolean; status: Exclude<StatusFilter, "all"> }
    >();
    for (const course of COURSES) {
      const slugs = getCourseLessonSlugs(course);
      const total = slugs.length;
      if (!mounted) {
        map.set(course.slug, {
          done: 0,
          total,
          pct: 0,
          hasLearning: false,
          status: "not-started",
        });
        continue;
      }
      let done = 0;
      let hasLearning = false;
      for (const s of slugs) {
        const st = lessonStatus[s];
        if (st === "done") done += 1;
        else if (st === "learning") hasLearning = true;
      }
      const pct = total > 0 ? Math.round((done / total) * 100) : 0;
      let status: Exclude<StatusFilter, "all"> = "not-started";
      if (total > 0 && done === total) status = "completed";
      else if (done > 0 || hasLearning) status = "in-progress";

      map.set(course.slug, { done, total, pct, hasLearning, status });
    }
    return map;
  }, [lessonStatus, mounted]);

  const filteredCourses = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COURSES.filter((course) => {
      if (selectedGroup !== "all" && course.group !== selectedGroup) return false;
      if (levelFilter !== "all" && course.level !== levelFilter) return false;
      if (statusFilter !== "all") {
        const prog = courseProgressMap.get(course.slug);
        if (!prog || prog.status !== statusFilter) return false;
      }
      if (q) {
        const hay = COURSE_SEARCH_INDEX.get(course.slug) ?? "";
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [selectedGroup, levelFilter, statusFilter, query, courseProgressMap]);

  const hasActiveFilters =
    selectedGroup !== "all" ||
    levelFilter !== "all" ||
    statusFilter !== "all" ||
    query.trim().length > 0;

  const resetFilters = () => {
    setSelectedGroup("all");
    setLevelFilter("all");
    setStatusFilter("all");
    setQuery("");
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Full-width subtle Aurora Header */}
      <header className="hero-aurora border-b border-[var(--border)]">
        <div className="mx-auto max-w-[1360px] space-y-6 px-5 py-10 sm:px-8 lg:px-10 lg:py-12">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/[0.08] px-3 py-1 text-[12.5px] font-semibold text-emerald-700 dark:text-emerald-300">
                  <GraduationCap className="h-3.5 w-3.5" />
                  {lang === "bn" ? "১০০% ফ্রি ইন্টারঅ্যাক্টিভ কোর্স" : "100% Free Interactive Courses"}
                </span>
                <span className="font-mono-code text-[12.5px] font-medium text-[var(--text-muted)]">
                  {lang === "bn"
                    ? `${COURSES.length}টি কোর্স · ${ALL_LESSONS.length}টি লেসন`
                    : `${COURSES.length} Courses · ${ALL_LESSONS.length} Interactive Lessons`}
                </span>
              </div>

              <h1 className="text-3xl font-bold leading-[1.28] text-[var(--text)] sm:text-4xl">
                {lang === "bn"
                  ? "হাতে-কলমে কম্পিউটার সায়েন্স ও সিস্টেমস কোর্স"
                  : "Hands-On CS & Systems Engineering Courses"}
              </h1>
              <p className="max-w-3xl text-[15.5px] leading-[1.8] text-[var(--text-muted)]">
                {lang === "bn"
                  ? "মডিউল-ভিত্তিক সিলেবাস, লাইভ ভিজ্যুয়ালাইজার, কুইজ ও C / Rust / C# কোড তুলনাসহ প্রতিটি বিষয় একদম শূন্য থেকে প্রোডাকশন-লেভেল পর্যন্ত শেখো — নিজের গতিতে।"
                  : "Structured module-by-module courses with interactive visualizers, quizzes, and real C / Rust / C# code comparisons — learn faster at your own pace without scrubbing through videos."}
              </p>
            </div>
          </div>

          {/* Prominent Search Input */}
          <div className="relative max-w-2xl">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === "bn"
                  ? "কোর্স, মডিউল বা লেসন খুঁজো (Rust, OSTEP, Paging, LINQ, SQL, OWASP)..."
                  : "Search courses, modules, or lessons (Rust, OSTEP, Paging, LINQ, SQL, OWASP)..."
              }
              aria-label={lang === "bn" ? "কোর্স খুঁজো" : "Search courses"}
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)]/95 py-3.5 pl-11 pr-11 text-[15px] text-[var(--text)] shadow-sm outline-none transition placeholder:text-[var(--text-muted)] focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label={lang === "bn" ? "সার্চ মুছো" : "Clear search"}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-[var(--text-muted)] transition hover:bg-[var(--surface-alt)] hover:text-[var(--text)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 pt-1" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={selectedGroup === "all"}
              onClick={() => setSelectedGroup("all")}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[13px] font-semibold transition cursor-pointer ${
                selectedGroup === "all"
                  ? "border-emerald-600 bg-emerald-600 text-white shadow-sm"
                  : "border-[var(--border)] bg-[var(--surface)]/90 text-[var(--text)] hover:border-emerald-500/55 hover:bg-[var(--surface-alt)]"
              }`}
            >
              <span>{lang === "bn" ? "সব কোর্স" : "All Courses"}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 font-mono-code text-[11px] ${
                  selectedGroup === "all"
                    ? "bg-white/20 text-white"
                    : "bg-[var(--surface-alt)] text-[var(--text-muted)]"
                }`}
              >
                {COURSES.length}
              </span>
            </button>

            {COURSE_GROUPS.map((group) => {
              const active = selectedGroup === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedGroup(group.id)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[13px] font-semibold transition cursor-pointer ${
                    active
                      ? "border-teal-600 bg-teal-600 text-white shadow-sm"
                      : "border-[var(--border)] bg-[var(--surface)]/90 text-[var(--text)] hover:border-teal-500/55 hover:bg-[var(--surface-alt)]"
                  }`}
                >
                  <span>{group.label[lang]}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 font-mono-code text-[11px] ${
                      active
                        ? "bg-white/20 text-white"
                        : "bg-[var(--surface-alt)] text-[var(--text-muted)]"
                    }`}
                  >
                    {groupCounts[group.id]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Content Canvas */}
      <div className="mx-auto max-w-[1360px] space-y-7 px-5 pt-8 sm:px-8 lg:px-10">
        {/* Level + Status Pills Bar */}
        <div className="flex flex-col gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-[12px] font-semibold text-[var(--text-muted)]">
                {lang === "bn" ? "লেভেল:" : "Level:"}
              </span>
              {LEVEL_OPTIONS.map((opt) => {
                const active = levelFilter === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setLevelFilter(opt.value)}
                    className={`rounded-lg border px-3 py-1 text-[12.5px] font-semibold transition cursor-pointer ${
                      active
                        ? "border-emerald-600 bg-emerald-600 text-white shadow-xs"
                        : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text)] hover:border-emerald-500/55 hover:bg-[var(--surface)]"
                    }`}
                  >
                    {lang === "bn" ? opt.bn : opt.en}
                  </button>
                );
              })}
            </div>

            <span className="hidden h-4 w-px bg-[var(--border)] sm:inline-block" />

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-[12px] font-semibold text-[var(--text-muted)]">
                {lang === "bn" ? "স্ট্যাটাস:" : "Status:"}
              </span>
              {STATUS_OPTIONS.map((opt) => {
                const active = statusFilter === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setStatusFilter(opt.value)}
                    className={`rounded-lg border px-3 py-1 text-[12.5px] font-semibold transition cursor-pointer ${
                      active
                        ? "border-teal-600 bg-teal-600 text-white shadow-xs"
                        : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text)] hover:border-teal-500/55 hover:bg-[var(--surface)]"
                    }`}
                  >
                    {lang === "bn" ? opt.bn : opt.en}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <span className="font-mono-code text-[12.5px] font-medium text-[var(--text-muted)]">
              {lang === "bn"
                ? `${filteredCourses.length} / ${COURSES.length}টি কোর্স`
                : `Showing ${filteredCourses.length} of ${COURSES.length}`}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-1 text-[12.5px] font-semibold text-[var(--text-muted)] transition hover:border-emerald-500/50 hover:text-[var(--text)] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {lang === "bn" ? "রিসেট" : "Reset"}
              </button>
            )}
          </div>
        </div>

        {/* Airy 3-Column Course Grid */}
        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredCourses.map((course) => {
              const stats = COURSE_STATS_INDEX.get(course.slug) ?? getCourseStats(course);
              const prog = courseProgressMap.get(course.slug) ?? {
                done: 0,
                total: stats.lessonCount,
                pct: 0,
                hasLearning: false,
                status: "not-started" as const,
              };
              const accent = ACCENT_STYLES[course.accent] ?? ACCENT_STYLES.emerald;
              const levelCls =
                LEVEL_BADGE_CLS[course.level] ??
                "bg-[var(--surface-alt)] text-[var(--text-muted)] border-[var(--border)]";

              const ctaLabel =
                prog.status === "completed"
                  ? lang === "bn"
                    ? "রিভিউ করো »"
                    : "Review Course »"
                  : prog.status === "in-progress"
                  ? lang === "bn"
                    ? "চালিয়ে যাও »"
                    : "Continue »"
                  : "Start Course »";

              const durationLabel = formatCourseDuration(stats.totalMinutes, lang);
              const metadataLine =
                stats.plannedLessonCount > 0 && stats.lessonCount === 0
                  ? lang === "bn"
                    ? `${stats.moduleCount} মডিউল · ${stats.plannedLessonCount} টপিক (ব্লুপ্রিন্ট)`
                    : `${stats.moduleCount} Modules · ${stats.plannedLessonCount} Planned Topics`
                  : stats.plannedLessonCount > 0
                    ? lang === "bn"
                      ? `${stats.moduleCount} মডিউল · ${stats.lessonCount} লাইভ + ${stats.plannedLessonCount} আসছে`
                      : `${stats.moduleCount} Modules · ${stats.lessonCount} Live + ${stats.plannedLessonCount} Planned`
                    : lang === "bn"
                      ? `${stats.moduleCount} মডিউল · ${stats.lessonCount} লেসন · ${durationLabel}`
                      : `${stats.moduleCount} ${stats.moduleCount === 1 ? "Module" : "Modules"} · ${stats.lessonCount} ${stats.lessonCount === 1 ? "Lesson" : "Lessons"} · ${durationLabel}`;

              return (
                <Link
                  key={course.slug}
                  href={`/courses/${course.slug}`}
                  className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border bg-[var(--surface)] transition duration-200 hover:-translate-y-0.5 ${
                    prog.status === "completed"
                      ? "border-emerald-500/50 bg-emerald-500/[0.02]"
                      : `border-[var(--border)] ${accent.hoverBorder}`
                  }`}
                >
                  {/* Slim subtle top accent hairline */}
                  <div className={`h-[2px] w-full bg-gradient-to-r ${accent.topBar} opacity-80`} />

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[12px] font-semibold ${levelCls}`}
                        >
                          {localizeCourseLevel(course.level, lang)}
                        </span>

                        {course.contentStatus === "blueprint" ? (
                          <span className="rounded-full bg-amber-500/15 px-2 py-0.5 font-mono-code text-[11px] font-bold text-amber-800 dark:text-amber-300">
                            {lang === "bn" ? `ব্লুপ্রিন্ট · W${course.waveNumber ?? 1}` : `Blueprint · W${course.waveNumber ?? 1}`}
                          </span>
                        ) : (
                          <span className="font-mono-code text-[12px] font-medium text-[var(--text-muted)]">
                            {lang === "bn" ? `${stats.quizCount}টি কুইজ` : `${stats.quizCount} Quizzes`}
                          </span>
                        )}
                      </div>

                      <div className="space-y-2">
                        <h2 className="text-[17px] font-bold leading-[1.4] text-[var(--text)] transition-colors group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                          <RichText text={course.title[lang]} />
                        </h2>
                        <p className="line-clamp-2 text-[14.5px] leading-[1.72] text-[var(--text-muted)]">
                          <RichText text={course.description[lang]} />
                        </p>
                      </div>

                      <p className="font-mono-code text-[12.5px] font-medium text-[var(--text-muted)]">
                        {metadataLine}
                      </p>
                    </div>

                    <div className="mt-6 space-y-3 border-t border-[var(--border)] pt-4">
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-alt)]">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            prog.status === "completed" ? "bg-emerald-500" : accent.progressBar
                          }`}
                          style={{ width: `${prog.pct}%` }}
                        />
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono-code text-[12.5px] font-medium text-[var(--text-muted)]">
                          {prog.status === "completed" && (
                            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                          )}
                          {prog.done}/{prog.total} · {prog.pct}%
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 text-[13.5px] font-semibold transition-transform group-hover:translate-x-0.5 ${accent.ctaText}`}
                        >
                          {ctaLabel}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface)]/60 p-14 text-center">
            <p className="text-[15px] font-medium text-[var(--text-muted)]">
              {lang === "bn"
                ? "এই সার্চ বা ফিল্টারে কোনো কোর্স পাওয়া যায়নি।"
                : "No courses match your current search or filters."}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2.5 text-[14px] font-semibold text-white shadow-sm transition hover:bg-emerald-500 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              {lang === "bn" ? "সব ফিল্টার রিসেট করো" : "Reset all filters"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
