"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FolderOpen,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import {
  COURSE_GROUPS,
  COURSES,
  getCourseLessonSlugs,
} from "@/data/courses";
import { ALL_LESSONS } from "@/data/lessons";
import type { CourseDef, CourseGroup, LessonData } from "@/types/content";
import { CourseBrandIcon } from "./CourseBrandIcon";

type AvailabilityFilter = "all" | "live" | "blueprint";

const LESSON_MAP = new Map<string, LessonData>(
  ALL_LESSONS.map((lesson) => [lesson.slug, lesson]),
);

const TRENDING_SLUGS = [
  "backend-engineering-polyglot",
  "devops-cloud-kubernetes",
  "postgresql-internals-dba",
  "c",
  "rust",
  "csharp-dotnet",
];

function buildCourseSearchHaystack(course: CourseDef): string {
  const parts: string[] = [
    course.slug,
    course.shortTitle,
    course.title.bn,
    course.title.en,
    course.tagline.bn,
    course.tagline.en,
    ...(course.nativeStack ?? []),
  ];
  for (const mod of course.modules) {
    parts.push(mod.badge, mod.title.bn, mod.title.en);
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
    for (const pl of mod.plannedLessons ?? []) {
      parts.push(pl.title.bn, pl.title.en);
    }
  }
  return parts.join(" ").toLowerCase();
}

const COURSE_SEARCH_INDEX = new Map<string, string>(
  COURSES.map((course) => [course.slug, buildCourseSearchHaystack(course)]),
);

function stripInlineMarkdown(s: string): string {
  return s.replace(/`/g, "").replace(/\*\*/g, "");
}

export function CoursesCatalogClient() {
  const { lang, lessonStatus, mounted } = useApp();
  const searchParams = useSearchParams();
  const initialGroupParam = searchParams.get("group");
  const validInitialGroup: CourseGroup | "all" = COURSE_GROUPS.some(
    (g) => g.id === initialGroupParam,
  )
    ? (initialGroupParam as CourseGroup)
    : "all";

  const initialQueryParam = searchParams.get("q") ?? "";
  const [selectedGroup, setSelectedGroup] = useState<CourseGroup | "all">(validInitialGroup);
  const [availability, setAvailability] = useState<AvailabilityFilter>("all");
  const [query, setQuery] = useState(initialQueryParam);

  const liveTotal = useMemo(
    () => COURSES.filter((c) => c.contentStatus !== "blueprint").length,
    [],
  );
  const blueprintTotal = COURSES.length - liveTotal;

  const progressByCourse = useMemo(() => {
    const map = new Map<string, { done: number; total: number }>();
    for (const course of COURSES) {
      const slugs = getCourseLessonSlugs(course);
      const done = mounted
        ? slugs.filter((s) => lessonStatus[s] === "done").length
        : 0;
      map.set(course.slug, { done, total: slugs.length });
    }
    return map;
  }, [lessonStatus, mounted]);

  const groupLabelMap = useMemo(
    () => new Map<CourseGroup, { bn: string; en: string }>(COURSE_GROUPS.map((g) => [g.id, g.label])),
    [],
  );

  const trendingCourses = useMemo(() => {
    const bySlug = new Map(COURSES.map((c) => [c.slug, c]));
    return TRENDING_SLUGS.map((s) => bySlug.get(s)).filter((c): c is CourseDef => Boolean(c));
  }, []);

  const visibleCourses = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COURSES.filter((course) => {
      if (selectedGroup !== "all" && course.group !== selectedGroup) return false;
      const isBlueprint = course.contentStatus === "blueprint";
      if (availability === "live" && isBlueprint) return false;
      if (availability === "blueprint" && !isBlueprint) return false;
      if (q) {
        const hay = COURSE_SEARCH_INDEX.get(course.slug) ?? "";
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [selectedGroup, availability, query]);

  const hasActiveFilters =
    selectedGroup !== "all" || availability !== "all" || query.trim().length > 0;

  const resetFilters = () => {
    setSelectedGroup("all");
    setAvailability("all");
    setQuery("");
  };

  return (
    <div className="w-full pb-14">
      {/* 1. Authentic TutorialsPoint /tutorialslibrary.htm Mint-Tinted Hero */}
      <section
        className="w-full border-b border-[var(--tp-sage-border)] px-4 py-11 text-center sm:px-6"
        style={{
          background:
            "linear-gradient(135deg, var(--tp-mint-from) 0%, var(--tp-mint-via) 45%, var(--tp-mint-to) 100%)",
        }}
      >
        <div className="mx-auto max-w-3xl space-y-4">
          <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text)] sm:text-[36px]">
            {lang === "bn" ? (
              <>
                টিউটোরিয়াল ও <span className="text-[var(--brand)]">কোর্স লাইব্রেরি</span>
              </>
            ) : (
              <>
                Tutorials <span className="text-[var(--brand)]">Library</span>
              </>
            )}
          </h1>
          <p className="text-[15.5px] text-[var(--text-muted)]">
            {lang === "bn"
              ? "সহজ বাংলা ও ইংরেজিতে কম্পিউটার সায়েন্স, ব্যাকএন্ড, ডেটাবেস, DevOps ও সিকিউরিটি শেখার সম্পূর্ণ লাইব্রেরি।"
              : "Structured, zero-gap Computer Science, Systems, Backend, DB & DevOps courses."}
          </p>

          {/* 3 Metric Chips */}
          <div className="flex flex-wrap items-center justify-center gap-6 pt-1 text-[13.5px] text-[var(--text)]">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <BookOpen className="h-4 w-4 text-[var(--brand)]" />
              <strong>{COURSES.length}</strong> {lang === "bn" ? "কোর্স" : "Courses"}
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <FolderOpen className="h-4 w-4 text-[var(--brand)]" />
              <strong>{COURSE_GROUPS.length}</strong> {lang === "bn" ? "ক্যাটাগরি" : "Categories"}
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Sparkles className="h-4 w-4 text-[var(--brand)]" />
              <strong>{liveTotal}</strong> {lang === "bn" ? "লাইভ ট্র্যাক" : "Live Tracks"}
            </span>
          </div>

          {/* 50px Tall Rounded-24px Pill Search Bar */}
          <div className="relative mx-auto mt-3 max-w-[680px]">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === "bn"
                  ? "কোর্স বা লেসন খুঁজো (C, Rust, Backend, K8s, PostgreSQL)..."
                  : "Search tutorials (C, Rust, Backend, K8s, PostgreSQL)..."
              }
              aria-label={lang === "bn" ? "কোর্স খুঁজো" : "Search courses"}
              className="h-[50px] w-full rounded-[24px] border border-[#dfe1e5] bg-[var(--surface)] pl-11 pr-11 text-[15px] text-[var(--text)] shadow-[0_1px_6px_rgba(32,33,36,0.08)] outline-none transition focus:border-[var(--brand)] focus:shadow-[0_1px_8px_rgba(32,33,36,0.16)] dark:border-[var(--border)]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label={lang === "bn" ? "সার্চ মুছো" : "Clear search"}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-full space-y-10 px-4 pt-9 sm:px-6 lg:px-8">
        {/* 2. Trending Courses Grid with #1..#6 Rank Tags (.tl-trending-grid) */}
        {!hasActiveFilters && (
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <h2 className="shrink-0 text-[22px] font-bold text-[var(--text)]">
                {lang === "bn" ? "ট্রেন্ডিং কোর্সসমূহ" : "Trending Tutorials"}
              </h2>
              <span className="shrink-0 rounded-full bg-[var(--brand)] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-white">
                {lang === "bn" ? "জনপ্রিয়" : "Popular"}
              </span>
              <span className="h-px flex-1 bg-[var(--tp-sage-border)]" aria-hidden="true" />
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
              {trendingCourses.map((course, idx) => (
                <Link
                  key={course.slug}
                  href={`/courses/${course.slug}`}
                  className="group relative flex items-center gap-3 rounded-xl border border-[var(--tp-sage-border)] bg-[var(--surface)] px-4 py-3.5 transition hover:-translate-y-0.5 hover:border-[var(--brand)] hover:shadow-[0_8px_30px_rgba(64,169,68,0.12)]"
                >
                  <span className="absolute right-2.5 top-2 font-mono-code text-[10.5px] font-extrabold text-[var(--brand)]/75">
                    #{idx + 1}
                  </span>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center">
                    <CourseBrandIcon slug={course.slug} />
                  </div>
                  <div className="min-w-0 pr-4">
                    <div className="truncate text-[13.5px] font-bold text-[var(--text)]">
                      {course.shortTitle}
                    </div>
                    <div className="truncate text-[11.5px] text-[var(--text-muted)]">
                      {groupLabelMap.get(course.group)?.[lang]}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* 3. Browse All Courses — TutorialsPoint .proto6-layout Emerald Sidebar + Grid */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-1 items-center gap-3">
              <h2 className="shrink-0 text-[22px] font-bold text-[var(--text)]">
                {lang === "bn" ? "সব কোর্স ব্রাউজ করো" : "Browse All Tutorials"}
              </h2>
              <span className="hidden h-px flex-1 bg-[var(--tp-sage-border)] sm:block" aria-hidden="true" />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: "all", bn: `সব (${COURSES.length})`, en: `All (${COURSES.length})` },
                  { id: "live", bn: `লাইভ (${liveTotal})`, en: `Live (${liveTotal})` },
                  { id: "blueprint", bn: `ব্লুপ্রিন্ট (${blueprintTotal})`, en: `Blueprint (${blueprintTotal})` },
                ] as { id: AvailabilityFilter; bn: string; en: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setAvailability(opt.id)}
                  className={`rounded-full border px-3.5 py-1 text-xs font-bold transition cursor-pointer ${
                    availability === opt.id
                      ? "border-[var(--brand)] bg-[var(--brand)] text-[var(--on-brand)]"
                      : "border-[var(--tp-sage-border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--brand)]"
                  }`}
                >
                  {opt[lang]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-7 lg:grid-cols-[300px_1fr]">
            {/* Left Emerald Gradient Category Sidebar */}
            <aside className="h-fit rounded-[20px] bg-gradient-to-b from-[var(--brand-deep)] to-[#146c43] p-5 text-white shadow-md">
              <h3 className="text-[20px] font-extrabold">
                {lang === "bn" ? "ক্যাটাগরি" : "Categories"}
              </h3>
              <p className="mt-1 text-[12.5px] text-white/90">
                {lang === "bn"
                  ? "বিষয় ধরে ফিল্টার করো"
                  : "Filter tutorials by discipline"}
              </p>

              <div className="mt-4 space-y-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedGroup("all")}
                  className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-[13px] font-semibold transition cursor-pointer ${
                    selectedGroup === "all" ? "bg-white/28 shadow-xs" : "bg-white/10 hover:bg-white/20"
                  }`}
                >
                  <span>{lang === "bn" ? "সব ক্যাটাগরি" : "All Categories"}</span>
                  <span className="rounded-[10px] bg-white/20 px-2 py-0.5 font-mono-code text-[11px]">
                    {COURSES.length}
                  </span>
                </button>

                {COURSE_GROUPS.map((group) => {
                  const count = COURSES.filter((c) => c.group === group.id).length;
                  const active = selectedGroup === group.id;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      onClick={() => setSelectedGroup(group.id)}
                      className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-[13px] font-medium transition cursor-pointer ${
                        active ? "bg-white/28 font-semibold shadow-xs" : "bg-white/10 hover:bg-white/20"
                      }`}
                    >
                      <span className="truncate">{group.label[lang]}</span>
                      <span className="ml-2 shrink-0 rounded-[10px] bg-white/20 px-2 py-0.5 font-mono-code text-[11px]">
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Right Course Grid */}
            <div>
              {visibleCourses.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-[var(--tp-sage-border)] bg-[var(--surface)] px-6 py-16 text-center">
                  <p className="text-sm font-semibold text-[var(--text)]">
                    {lang === "bn"
                      ? "এই ফিল্টারে কোনো কোর্স পাওয়া যায়নি।"
                      : "No courses match your search."}
                  </p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-4 py-2 text-xs font-bold text-[var(--on-brand)] transition hover:bg-[var(--brand-hover)] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    {lang === "bn" ? "ফিল্টার রিসেট করো" : "Reset filters"}
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
                  {visibleCourses.map((course) => {
                    const isBlueprint = course.contentStatus === "blueprint";
                    const prog = progressByCourse.get(course.slug);
                    const isComplete = Boolean(
                      mounted && prog && prog.total > 0 && prog.done === prog.total,
                    );

                    return (
                      <Link
                        key={course.slug}
                        href={`/courses/${course.slug}`}
                        className="group relative flex flex-col items-center rounded-2xl border border-[var(--tp-sage-border)] bg-[var(--surface)] px-5 pb-6 pt-7 text-center transition hover:-translate-y-0.5 hover:border-[var(--brand)] hover:shadow-[0_8px_30px_rgba(64,169,68,0.12)]"
                      >
                        {isBlueprint ? (
                          <span className="absolute right-3 top-3 rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-700 dark:text-amber-300">
                            {lang === "bn" ? "প্ল্যান" : "SOON"}
                          </span>
                        ) : isComplete ? (
                          <CheckCircle2
                            className="absolute right-3 top-3 h-4 w-4 text-[var(--brand)]"
                            aria-label={lang === "bn" ? "সম্পন্ন" : "Completed"}
                          />
                        ) : mounted && prog && prog.done > 0 ? (
                          <span className="absolute right-3 top-3 font-mono-code text-[10px] font-bold text-[var(--brand)]">
                            {prog.done}/{prog.total}
                          </span>
                        ) : null}

                        <div className="flex h-12 w-12 items-center justify-center transition-transform group-hover:scale-105">
                          <CourseBrandIcon slug={course.slug} />
                        </div>

                        <h3 className="mt-3.5 text-[16px] font-bold leading-snug text-[var(--text)]">
                          {course.shortTitle}
                        </h3>

                        <p className="mt-1.5 line-clamp-2 text-[12.5px] leading-relaxed text-[var(--text-muted)]">
                          {stripInlineMarkdown(course.title[lang])}
                        </p>
                      </Link>
                    );
                  })}
                </div>
              )}

              {/* Subtle Footer Count Bar */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--tp-sage-border)] pt-5 text-xs text-[var(--text-muted)]">
                <div className="flex items-center gap-3">
                  <span>
                    {lang === "bn"
                      ? `দেখানো হচ্ছে ${visibleCourses.length} / ${COURSES.length}টি কোর্স`
                      : `Showing ${visibleCourses.length} of ${COURSES.length} courses`}
                  </span>
                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="font-bold text-[var(--brand)] hover:underline cursor-pointer"
                    >
                      {lang === "bn" ? "ফিল্টার মুছো" : "Clear filters"}
                    </button>
                  )}
                </div>
                <Link
                  href="/roles"
                  className="inline-flex items-center gap-1.5 font-bold text-[var(--text)] hover:text-[var(--brand)]"
                >
                  <span>
                    {lang === "bn"
                      ? "ক্যারিয়ার রোল রোডম্যাপ দেখো"
                      : "Explore Career Role Roadmaps"}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
