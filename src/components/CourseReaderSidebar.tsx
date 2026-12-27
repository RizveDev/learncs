"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Layers,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import {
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

  const slug = useMemo(() => {
    if (!pathname.startsWith("/lessons/")) return "";
    const raw = pathname.slice("/lessons/".length).split("/")[0] ?? "";
    try {
      return decodeURIComponent(raw);
    } catch {
      return raw;
    }
  }, [pathname]);

  const courseParam = searchParams.get("course");
  const ctx = useMemo(
    () => (slug ? resolveCourseContext(slug, courseParam) : null),
    [slug, courseParam],
  );

  // Track user expand/collapse overrides scoped to the current (course, active module)
  // so navigating to a different module automatically opens the new active module.
  const [moduleOverrides, setModuleOverrides] = useState<Record<string, boolean>>({});

  if (!ctx) {
    return (
      <div className="flex h-full flex-col justify-between p-4">
        <div className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-4">
          <div className="flex items-center gap-2 text-xs font-bold text-[var(--text)]">
            <BookOpen className="h-4 w-4 text-emerald-500" />
            <span>{lang === "bn" ? "কোর্স আউটলাইন" : "Course Outline"}</span>
          </div>
          <p className="text-xs leading-relaxed text-[var(--text-muted)]">
            {lang === "bn"
              ? "এই লেসনটির জন্য কোর্স সিলেবাস পাওয়া যায়নি। সব কোর্স দেখতে নিচের লিংকে যাও।"
              : "No course syllabus was matched for this lesson. Browse all courses below."}
          </p>
          <Link
            href="/courses"
            onClick={() => onNavigate?.()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-emerald-700"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{lang === "bn" ? "সব কোর্স দেখো" : "Browse Courses"}</span>
          </Link>
        </div>
      </div>
    );
  }

  const courseSlugs = getCourseLessonSlugs(ctx.course);
  const doneCount = mounted
    ? courseSlugs.filter((s) => lessonStatus[s] === "done").length
    : 0;
  const pct =
    ctx.totalLessonsInCourse > 0
      ? Math.round((doneCount / ctx.totalLessonsInCourse) * 100)
      : 0;

  const scopePrefix = `${ctx.course.slug}:${ctx.module.id}`;

  const isModuleOpen = (moduleId: string) => {
    const key = `${scopePrefix}:${moduleId}`;
    if (key in moduleOverrides) {
      return moduleOverrides[key];
    }
    return moduleId === ctx.module.id;
  };

  const toggleModule = (moduleId: string) => {
    const key = `${scopePrefix}:${moduleId}`;
    const currentlyOpen = isModuleOpen(moduleId);
    setModuleOverrides((prev) => ({
      ...prev,
      [key]: !currentlyOpen,
    }));
  };

  return (
    <div className="flex h-full flex-col">
      {/* Top Course Header & Progress */}
      <div className="border-b border-[var(--border)] p-3 space-y-3">
        <Link
          href={`/courses/${ctx.course.slug}`}
          onClick={() => onNavigate?.()}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-muted)] transition hover:text-emerald-600 dark:hover:text-emerald-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{lang === "bn" ? "কোর্সে ফিরে যাও" : "Back to Course"}</span>
        </Link>

        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-3 space-y-2">
          <div className="text-xs font-extrabold leading-snug text-[var(--text)]">
            {ctx.course.title[lang]}
          </div>

          <div className="flex items-center justify-between text-[11px] font-semibold">
            <span className="text-[var(--text-muted)]">
              {lang === "bn" ? "কোর্স অগ্রগতি" : "Course Progress"}
            </span>
            <span className="font-mono-code text-emerald-600 dark:text-emerald-400">
              {doneCount}/{ctx.totalLessonsInCourse} · {pct}%
            </span>
          </div>

          <div className="h-1.5 overflow-hidden rounded-full bg-[var(--border)]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {/* Shared Lesson Course Switcher */}
        {ctx.allCoursesForLesson.length > 1 && (
          <div className="space-y-1">
            <label
              htmlFor="course-context-switcher"
              className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]"
            >
              <Layers className="h-3 w-3 text-emerald-500" />
              <span>
                {lang === "bn"
                  ? `কোর্স পরিবর্তন (${ctx.allCoursesForLesson.length})`
                  : `Switch Course (${ctx.allCoursesForLesson.length})`}
              </span>
            </label>
            <select
              id="course-context-switcher"
              value={ctx.course.slug}
              onChange={(e) => {
                const nextCourse = e.target.value;
                router.replace(`/lessons/${slug}?course=${nextCourse}`);
              }}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text)] outline-none transition focus:border-emerald-500 cursor-pointer"
            >
              {ctx.allCoursesForLesson.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.shortTitle} — {c.title[lang]}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Collapsible Module Outline */}
      <nav
        aria-label={lang === "bn" ? "কোর্স সিলেবাস" : "Course Syllabus"}
        className="flex-1 space-y-2 overflow-y-auto px-2.5 py-3 pb-8"
      >
        {ctx.course.modules.map((mod) => {
          const open = isModuleOpen(mod.id);
          const containsActive = mod.id === ctx.module.id;
          const modDoneCount = mounted
            ? mod.lessonSlugs.filter((s) => lessonStatus[s] === "done").length
            : 0;
          const modTotal = mod.lessonSlugs.length;

          return (
            <div
              key={mod.id}
              className={`rounded-xl border transition ${
                containsActive
                  ? "border-emerald-500/35 bg-[var(--surface-alt)]/50"
                  : "border-[var(--border)]/70 bg-transparent"
              }`}
            >
              <button
                type="button"
                onClick={() => toggleModule(mod.id)}
                aria-expanded={open}
                className="flex w-full items-start gap-2 px-2.5 py-2 text-left transition hover:bg-[var(--surface-alt)]/80 rounded-xl cursor-pointer"
              >
                <span className="mt-0.5 shrink-0 text-[var(--text-muted)]">
                  {open ? (
                    <ChevronDown className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronRight className="h-3.5 w-3.5" />
                  )}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="font-mono-code text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      M{mod.order}
                    </span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 font-mono-code text-[10px] font-bold ${
                        modDoneCount === modTotal && modTotal > 0
                          ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                          : "bg-[var(--surface-alt)] text-[var(--text-muted)]"
                      }`}
                    >
                      {modDoneCount}/{modTotal}
                    </span>
                  </div>
                  <div className="mt-0.5 text-xs font-bold leading-snug text-[var(--text)]">
                    {mod.title[lang]}
                  </div>
                </div>
              </button>

              {open && (
                <ul className="space-y-0.5 px-1.5 pb-2 pt-0.5">
                  {mod.lessonSlugs.map((itemSlug) => {
                    const lesson = getLessonBySlug(itemSlug);
                    if (!lesson) return null;
                    const active = itemSlug === slug;
                    const st = mounted ? lessonStatus[itemSlug] : undefined;

                    return (
                      <li key={itemSlug}>
                        <Link
                          href={`/lessons/${itemSlug}?course=${ctx.course.slug}`}
                          onClick={() => onNavigate?.()}
                          className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs font-medium transition ${
                            active
                              ? "bg-emerald-600 text-white shadow-sm"
                              : "text-[var(--text-muted)] hover:bg-[var(--surface-alt)] hover:text-[var(--text)]"
                          }`}
                        >
                          {st === "done" ? (
                            <CheckCircle2
                              className={`h-3.5 w-3.5 shrink-0 ${
                                active ? "text-white" : "text-emerald-500"
                              }`}
                            />
                          ) : st === "learning" ? (
                            <span
                              className={`h-2 w-2 shrink-0 rounded-full ${
                                active ? "bg-amber-200" : "bg-amber-400"
                              }`}
                            />
                          ) : (
                            <span
                              className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                                active ? "bg-white/70" : "bg-[var(--border)]"
                              }`}
                            />
                          )}
                          <span className="truncate">
                            <RichText text={lesson.shortTitle[lang]} />
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </nav>
    </div>
  );
}
