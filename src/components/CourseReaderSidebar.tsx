"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Home,
  Layers,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import {
  getCourseBySlug,
  getCourseLessonSlugs,
  resolveCourseContext,
} from "@/data/courses";
import { getLessonBySlug } from "@/data/lessons";
import { RichText } from "./RichText";

export function CourseReaderSidebar({
  onNavigate,
}: {
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const { lang, lessonStatus, mounted } = useApp();

  const routeInfo = useMemo(() => {
    if (pathname.startsWith("/courses/") && pathname !== "/courses/") {
      const raw = pathname.slice("/courses/".length).split("/")[0] ?? "";
      let decoded = raw;
      try {
        decoded = decodeURIComponent(raw);
      } catch {}
      return { kind: "course" as const, slug: decoded };
    }
    if (pathname.startsWith("/lessons/")) {
      const raw = pathname.slice("/lessons/".length).split("/")[0] ?? "";
      let decoded = raw;
      try {
        decoded = decodeURIComponent(raw);
      } catch {}
      return { kind: "lesson" as const, slug: decoded };
    }
    return { kind: "none" as const, slug: "" };
  }, [pathname]);

  const courseParam = searchParams.get("course");

  const lessonCtx = useMemo(
    () =>
      routeInfo.kind === "lesson" && routeInfo.slug
        ? resolveCourseContext(routeInfo.slug, courseParam)
        : null,
    [routeInfo, courseParam],
  );

  const course = useMemo(() => {
    if (routeInfo.kind === "course" && routeInfo.slug) {
      return getCourseBySlug(routeInfo.slug) ?? null;
    }
    return lessonCtx?.course ?? null;
  }, [routeInfo, lessonCtx]);

  const isOverviewActive = routeInfo.kind === "course";
  const activeLessonSlug = routeInfo.kind === "lesson" ? routeInfo.slug : "";
  const allCoursesForLesson = lessonCtx?.allCoursesForLesson ?? [];

  // Only the active/first module expanded by default (reduces 37-lesson overwhelm).
  // Track explicit collapse/expand overrides keyed by course:module.
  const [moduleOverrides, setModuleOverrides] = useState<Record<string, boolean>>({});
  const activeLinkRef = useRef<HTMLAnchorElement | null>(null);

  const activeModuleId = useMemo(() => {
    if (activeLessonSlug) {
      const hit = course?.modules.find((m) => m.lessonSlugs.includes(activeLessonSlug));
      if (hit) return hit.id;
    }
    return course?.modules[0]?.id ?? "";
  }, [course, activeLessonSlug]);

  useEffect(() => {
    if (activeLinkRef.current) {
      activeLinkRef.current.scrollIntoView({ block: "nearest" });
    }
  }, [routeInfo.kind, routeInfo.slug, course?.slug]);

  if (!course) {
    return (
      <div className="flex h-full flex-col bg-[var(--surface)] px-4 py-5 text-[var(--text)]">
        <div className="flex items-center gap-2 text-[14px] font-bold text-[var(--text)]">
          <BookOpen className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          <span>{lang === "bn" ? "কোর্স আউটলাইন" : "Course Outline"}</span>
        </div>
        <p className="mt-2 text-[13px] leading-relaxed text-[var(--text-muted)]">
          {lang === "bn"
            ? "এই পেজের জন্য কোর্স সিলেবাস পাওয়া যায়নি। সব কোর্স দেখতে নিচের লিংকে যাও।"
            : "No course syllabus was matched for this page. Browse all courses below."}
        </p>
        <Link
          href="/courses"
          onClick={() => onNavigate?.()}
          className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-md bg-emerald-700 px-3 py-1.5 text-[13px] font-semibold text-white transition hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{lang === "bn" ? "সব কোর্স" : "All Courses"}</span>
        </Link>
      </div>
    );
  }

  const courseSlugs = getCourseLessonSlugs(course);
  const doneCount = mounted
    ? courseSlugs.filter((s) => lessonStatus[s] === "done").length
    : 0;
  const totalCount = courseSlugs.length;
  const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  const isModuleOpen = (moduleId: string) => {
    const key = `${course.slug}:${moduleId}`;
    return key in moduleOverrides ? moduleOverrides[key] : moduleId === activeModuleId;
  };

  const toggleModule = (moduleId: string) => {
    const key = `${course.slug}:${moduleId}`;
    setModuleOverrides((prev) => ({
      ...prev,
      [key]: !(key in prev ? prev[key] : moduleId === activeModuleId),
    }));
  };

  return (
    <div className="flex h-full w-full flex-col bg-[var(--surface)] text-[var(--text)]">
      {/* Compact Flat Header */}
      <div className="shrink-0 border-b border-[var(--border)] px-3.5 pb-3 pt-3">
        <Link
          href="/courses"
          onClick={() => onNavigate?.()}
          className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[var(--text-muted)] transition hover:text-emerald-700 dark:hover:text-emerald-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{lang === "bn" ? "সব কোর্স" : "All Courses"}</span>
        </Link>

        <div className="mt-2 text-[14px] font-bold leading-snug text-[var(--text)]">
          {course.title[lang]}
        </div>

        <div className="mt-2.5 flex items-center gap-2">
          <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-[var(--surface-alt)]">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
          <span className="shrink-0 font-mono-code text-[11px] font-medium text-[var(--text-muted)]">
            {doneCount}/{totalCount} · {pct}%
          </span>
        </div>

        {allCoursesForLesson.length > 1 && activeLessonSlug && (
          <div className="mt-2.5">
            <label
              htmlFor="course-context-switcher"
              className="mb-1 flex items-center gap-1 text-[11px] font-semibold text-[var(--text-muted)]"
            >
              <Layers className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
              <span>
                {lang === "bn"
                  ? `কোর্স পরিবর্তন (${allCoursesForLesson.length})`
                  : `Switch Course (${allCoursesForLesson.length})`}
              </span>
            </label>
            <select
              id="course-context-switcher"
              value={course.slug}
              onChange={(e) => {
                router.replace(`/lessons/${activeLessonSlug}?course=${e.target.value}`);
              }}
              className="w-full rounded-md border border-[var(--border)] bg-[var(--surface-alt)] px-2 py-1 text-[12.5px] font-medium text-[var(--text)] outline-none transition hover:border-emerald-500/60 focus:border-emerald-500 cursor-pointer"
            >
              {allCoursesForLesson.map((c) => (
                <option
                  key={c.slug}
                  value={c.slug}
                  className="bg-[var(--surface)] text-[var(--text)]"
                >
                  {c.shortTitle} — {c.title[lang]}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Flat W3Schools-style Navigation List */}
      <nav
        aria-label={lang === "bn" ? "কোর্স সিলেবাস" : "Course Syllabus"}
        className="sidebar-flat-scroll flex-1 overflow-y-auto py-2 pb-10"
      >
        {/* Course Overview Item */}
        <Link
          ref={isOverviewActive ? activeLinkRef : undefined}
          href={`/courses/${course.slug}`}
          onClick={() => onNavigate?.()}
          aria-current={isOverviewActive ? "page" : undefined}
          className={`flex items-center gap-2 rounded-r-md border-l-[3px] px-3 py-1.5 text-[13.5px] leading-snug transition mr-2 ${
            isOverviewActive
              ? "border-emerald-500 bg-emerald-500/10 font-semibold text-emerald-700 dark:text-emerald-300"
              : "border-transparent text-[var(--text-muted)] hover:bg-[var(--surface-alt)] hover:text-[var(--text)]"
          }`}
        >
          <Home className="h-3.5 w-3.5 shrink-0 opacity-80" />
          <span className="truncate">
            {lang === "bn" ? "কোর্স ওভারভিউ" : "Course Overview"}
          </span>
        </Link>

        {/* Flat Module Sections — Authentic TutorialsPoint Dark Section Headers */}
        <div className="mt-2 space-y-2">
          {course.modules.map((mod) => {
            const open = isModuleOpen(mod.id);
            const modDoneCount = mounted
              ? mod.lessonSlugs.filter((s) => lessonStatus[s] === "done").length
              : 0;
            const modTotal = mod.lessonSlugs.length;

            return (
              <section key={mod.id}>
                <button
                  type="button"
                  onClick={() => toggleModule(mod.id)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-2 bg-[#202124] px-3 py-2 text-left text-white transition hover:bg-[#2c2e33] cursor-pointer"
                >
                  <span
                    className={`flex min-w-0 items-center gap-1.5 ${
                      lang === "bn"
                        ? "text-[12.5px] font-bold leading-snug"
                        : "text-[11px] font-bold uppercase tracking-wider leading-tight"
                    }`}
                  >
                    {open ? (
                      <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[var(--brand)]" />
                    ) : (
                      <ChevronRight className="h-3.5 w-3.5 shrink-0 text-white/70" />
                    )}
                    <span className="truncate">{mod.title[lang]}</span>
                  </span>
                  <span className="shrink-0 font-mono-code text-[10.5px] font-semibold text-white/75">
                    {modDoneCount}/{modTotal}
                  </span>
                </button>

                {open && (
                  <ul className="divide-y divide-[var(--border)]/60">
                    {mod.lessonSlugs.map((itemSlug) => {
                      const lesson = getLessonBySlug(itemSlug);
                      if (!lesson) return null;
                      const active = itemSlug === activeLessonSlug;
                      const st = mounted ? lessonStatus[itemSlug] : undefined;

                      return (
                        <li key={itemSlug}>
                          <Link
                            ref={active ? activeLinkRef : undefined}
                            href={`/lessons/${itemSlug}?course=${course.slug}`}
                            onClick={() => onNavigate?.()}
                            aria-current={active ? "page" : undefined}
                            className={`flex items-center justify-between gap-2 border-l-[3px] px-3.5 py-2 text-[13.5px] leading-snug transition ${
                              active
                                ? "border-[var(--brand)] bg-[var(--brand-soft)] font-semibold text-[#1a1a1a] dark:bg-[#1d311f] dark:text-[#b7e8bd]"
                                : "border-transparent text-[var(--text-muted)] hover:bg-[var(--surface-alt)] hover:text-[var(--brand)]"
                            }`}
                          >
                            <span className="truncate">
                              <RichText text={lesson.shortTitle[lang]} />
                            </span>
                            {st === "done" ? (
                              <CheckCircle2
                                className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                                aria-label={lang === "bn" ? "সম্পন্ন" : "Completed"}
                              />
                            ) : st === "learning" ? (
                              <span
                                className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500 dark:bg-amber-400"
                                aria-label={lang === "bn" ? "চলমান" : "In progress"}
                              />
                            ) : null}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </section>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
