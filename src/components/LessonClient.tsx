"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Eye,
  HelpCircle,
  Lightbulb,
  Scale,
  Sparkles,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { resolveCourseContext } from "@/data/courses";
import { getLessonBySlug } from "@/data/lessons";
import { getRolesForLesson } from "@/data/roles";
import { DSA_LESSON_PRACTICE_MAP } from "@/data/dsaPracticeMap";
import type { LessonData, LessonStatus } from "@/types/content";
import { VisualizerRegistry } from "./visualizers/VisualizerRegistry";
import { CodeTabs } from "./CodeTabs";
import { QuizCard } from "./QuizCard";
import { RichText } from "./RichText";
import {
  AdvancedDiveSection,
  ExpressionInspector,
  LevelPill,
  MicroStepsSection,
  NaiveExampleSection,
  NextBridgeCard,
  OnThisPageToc,
  PracticePromptBox,
  PrimerBox,
  TrapsSection,
} from "./DeepChapterSections";
import { RightRailBanners } from "./RightRailBanners";
import { SocraticCoach } from "./SocraticCoach";

const READER_SCALES = [0.95, 1, 1.1, 1.2] as const;

const BN_FONT_OPTIONS: Array<{
  id: "noto" | "anek" | "hind";
  label: string;
}> = [
  { id: "noto", label: "Noto Sans" },
  { id: "anek", label: "Anek Bangla" },
  { id: "hind", label: "Hind Siliguri" },
];

export function LessonClient({
  lesson,
  prev,
  next,
}: {
  lesson: LessonData;
  prev: LessonData | null;
  next: LessonData | null;
}) {
  const {
    lang,
    lessonStatus,
    setLessonStatusValue,
    mounted,
    bnFont,
    setBnFont,
    readerScale,
    setReaderScale,
  } = useApp();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [revealPuzzle, setRevealPuzzle] = useState(false);
  const [prefsOpen, setPrefsOpen] = useState(false);
  const prefsRef = useRef<HTMLDivElement>(null);

  const status = mounted ? lessonStatus[lesson.slug] : undefined;
  const usedInRoles = getRolesForLesson(lesson.slug);
  const deep = lesson.deepChapter;

  const courseParam = searchParams.get("course");
  const ctx = useMemo(
    () => resolveCourseContext(lesson.slug, courseParam),
    [lesson.slug, courseParam],
  );
  const sameCourseSlugs = useMemo(
    () => new Set(ctx ? ctx.course.modules.flatMap((m) => m.lessonSlugs) : []),
    [ctx],
  );

  const coursePrevSlug = ctx?.prevSlug ?? null;
  const courseNextSlug = ctx?.nextSlug ?? null;
  const resolvedPrev = useMemo(() => {
    if (ctx) {
      return coursePrevSlug ? getLessonBySlug(coursePrevSlug) ?? null : null;
    }
    return prev;
  }, [ctx, coursePrevSlug, prev]);
  const resolvedNext = useMemo(() => {
    if (ctx) {
      return courseNextSlug ? getLessonBySlug(courseNextSlug) ?? null : null;
    }
    return next;
  }, [ctx, courseNextSlug, next]);

  const prevHref = ctx
    ? coursePrevSlug
      ? `/lessons/${coursePrevSlug}?course=${ctx.course.slug}`
      : null
    : prev
      ? `/lessons/${prev.slug}`
      : null;

  const nextHref = ctx
    ? courseNextSlug
      ? `/lessons/${courseNextSlug}?course=${ctx.course.slug}`
      : `/courses/${ctx.course.slug}`
    : next
      ? `/lessons/${next.slug}`
      : "/courses";

  // Close Reading Preferences popover on outside click / Escape
  useEffect(() => {
    if (!prefsOpen) return;
    const handleClick = (e: MouseEvent) => {
      if (prefsRef.current && !prefsRef.current.contains(e.target as Node)) {
        setPrefsOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPrefsOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [prefsOpen]);

  const scaleIdx = READER_SCALES.findIndex((s) => Math.abs(s - readerScale) < 0.01);
  const currentScaleIdx = scaleIdx === -1 ? 1 : scaleIdx;
  const scalePct = Math.round(readerScale * 100);

  const handleDecreaseScale = () => {
    if (currentScaleIdx > 0) setReaderScale(READER_SCALES[currentScaleIdx - 1]);
  };
  const handleIncreaseScale = () => {
    if (currentScaleIdx < READER_SCALES.length - 1) {
      setReaderScale(READER_SCALES[currentScaleIdx + 1]);
    }
  };

  const handleCompleteAndNext = () => {
    setLessonStatusValue(lesson.slug, "done");
    router.push(nextHref);
  };

  const statusBtn = (
    val: LessonStatus,
    labelBn: string,
    labelEn: string,
    activeCls: string,
  ) => (
    <button
      type="button"
      onClick={() => setLessonStatusValue(lesson.slug, status === val ? null : val)}
      className={`rounded-md border px-2.5 py-1 text-[12.5px] font-medium transition cursor-pointer ${
        status === val
          ? activeCls
          : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-emerald-500/60 hover:text-[var(--text)]"
      }`}
    >
      {lang === "bn" ? labelBn : labelEn}
    </button>
  );

  const RoleStrip =
    usedInRoles.length > 0 ? (
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[var(--text-muted)]">
          <Briefcase className="h-3.5 w-3.5 text-emerald-500" />
          {lang === "bn" ? "যে জব রোলে কাজে লাগে:" : "Used in Job Roles:"}
        </span>
        {usedInRoles.map((role) => (
          <Link
            key={role.slug}
            href={role.status === "live" ? `/roles/${role.slug}` : "/roles"}
            className="inline-flex items-center rounded-md border border-[var(--border)] bg-[var(--surface-alt)]/60 px-2.5 py-0.5 text-[12.5px] font-medium transition hover:border-emerald-500 hover:text-emerald-600 dark:hover:text-emerald-400"
          >
            {role.shortTitle[lang]}
          </Link>
        ))}
      </div>
    ) : null;

  return (
    <div className="flex w-full justify-center gap-8 xl:gap-12 px-5 py-7 sm:px-8 lg:px-10">
      <article className="min-w-0 flex-1 max-w-[780px] space-y-8">
        {/* Clean Single-Line Breadcrumb + Aa Reading Preferences Popover */}
        <div className="flex items-center justify-between gap-3">
          <nav
            aria-label={lang === "bn" ? "কোর্স ব্রেডক্রাম্ব" : "Course Breadcrumb"}
            className="flex min-w-0 items-center gap-1.5 text-[13px] text-[var(--text-muted)] overflow-hidden"
          >
            <Link
              href="/courses"
              className="shrink-0 font-medium transition hover:text-emerald-600 dark:hover:text-emerald-400"
            >
              {lang === "bn" ? "কোর্সসমূহ" : "Courses"}
            </Link>
            {ctx ? (
              <>
                <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-60" />
                <Link
                  href={`/courses/${ctx.course.slug}`}
                  className="truncate font-medium transition hover:text-emerald-600 dark:hover:text-emerald-400"
                >
                  {lang === "bn" ? ctx.course.title.bn : ctx.course.shortTitle}
                </Link>
                <ChevronRight className="hidden sm:block h-3.5 w-3.5 shrink-0 opacity-60" />
                <span className="hidden sm:inline shrink-0 tabular-nums text-[var(--text)] font-medium">
                  {lang === "bn"
                    ? `${ctx.lessonIndexInCourse + 1}/${ctx.totalLessonsInCourse}`
                    : `${ctx.lessonIndexInCourse + 1}/${ctx.totalLessonsInCourse}`}
                </span>
              </>
            ) : (
              <>
                <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-60" />
                <span className="truncate font-medium text-[var(--text)]">
                  {lesson.shortTitle[lang]}
                </span>
              </>
            )}
          </nav>

          {/* Compact Aa Reading Preferences Popover */}
          <div ref={prefsRef} className="relative shrink-0">
            <button
              type="button"
              onClick={() => setPrefsOpen((v) => !v)}
              aria-expanded={prefsOpen}
              aria-label={lang === "bn" ? "পড়ার পছন্দসমূহ" : "Reading preferences"}
              className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-[13px] font-semibold transition cursor-pointer ${
                prefsOpen
                  ? "border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-emerald-500/60 hover:text-[var(--text)]"
              }`}
            >
              <span>Aa</span>
            </button>

            {prefsOpen && (
              <div className="absolute right-0 top-full z-40 mt-2 w-60 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5 shadow-lg space-y-3.5">
                <div className="space-y-1.5">
                  <div className="text-[12px] font-semibold text-[var(--text-muted)]">
                    {lang === "bn" ? "বাংলা ফন্ট" : "Bengali Font"}
                  </div>
                  <div className="grid grid-cols-1 gap-1">
                    {BN_FONT_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setBnFont(opt.id)}
                        className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 text-[13px] font-medium transition cursor-pointer ${
                          bnFont === opt.id
                            ? "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300"
                            : "text-[var(--text)] hover:bg-[var(--surface-alt)]"
                        }`}
                      >
                        <span>{opt.label}</span>
                        {bnFont === opt.id && (
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="border-t border-[var(--border)] pt-3 space-y-1.5">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="font-semibold text-[var(--text-muted)]">
                      {lang === "bn" ? "লেখার আকার" : "Text Size"}
                    </span>
                    <span className="font-mono-code font-semibold text-[var(--text)]">
                      {scalePct}%
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    <button
                      type="button"
                      onClick={handleDecreaseScale}
                      disabled={currentScaleIdx === 0}
                      className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] py-1.5 text-[13px] font-semibold text-[var(--text)] transition hover:border-emerald-500 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                    >
                      A-
                    </button>
                    <button
                      type="button"
                      onClick={() => setReaderScale(1)}
                      className={`rounded-lg border py-1.5 text-[12.5px] font-semibold transition cursor-pointer ${
                        scalePct === 100
                          ? "border-emerald-500 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300"
                          : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text)] hover:border-emerald-500"
                      }`}
                    >
                      100%
                    </button>
                    <button
                      type="button"
                      onClick={handleIncreaseScale}
                      disabled={currentScaleIdx === READER_SCALES.length - 1}
                      className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] py-1.5 text-[13px] font-semibold text-[var(--text)] transition hover:border-emerald-500 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                    >
                      A+
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Lesson Header + W3Schools Top Prev/Next Bar */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-[12.5px] font-medium">
            <span className="rounded-md bg-emerald-500/12 px-2 py-0.5 font-mono-code font-semibold text-emerald-700 dark:text-emerald-300">
              TRACK 0{lesson.stageId} · #{lesson.order}
            </span>
            <span className="rounded-md bg-[var(--surface-alt)] px-2 py-0.5 text-[var(--text-muted)]">
              {lesson.difficulty}
            </span>
            <span className="inline-flex items-center gap-1 text-[var(--text-muted)] tabular-nums">
              <Clock className="h-3.5 w-3.5" />
              {lesson.readMinutes} {lang === "bn" ? "মিনিট" : "min"}
            </span>
            {deep ? (
              <span className="rounded-md bg-violet-500/12 px-2 py-0.5 font-semibold text-violet-700 dark:text-violet-300">
                {lang === "bn" ? "ডিপ চ্যাপ্টার" : "Deep Chapter"}
              </span>
            ) : (
              <span className="rounded-md bg-[var(--surface-alt)] px-2 py-0.5 text-[var(--text-muted)]">
                {lang === "bn" ? "কুইক ওভারভিউ" : "Quick Overview"}
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-[34px] font-bold leading-snug text-[var(--text)]">
            <RichText text={lesson.title[lang]} />
          </h1>

          {/* W3Schools-Signature Top Previous & Next Bar */}
          <div className="flex items-center justify-between gap-3 pt-1">
            {prevHref && resolvedPrev ? (
              <Link
                href={prevHref}
                title={resolvedPrev.shortTitle[lang]}
                className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-[14px] font-semibold text-[var(--text)] transition hover:border-emerald-500/70 hover:text-emerald-600 dark:hover:text-emerald-400"
              >
                <ChevronLeft className="h-4 w-4 shrink-0" />
                <span>{lang === "bn" ? "পূর্ববর্তী" : "Previous"}</span>
              </Link>
            ) : (
              <span />
            )}

            <Link
              href={nextHref}
              title={resolvedNext ? resolvedNext.shortTitle[lang] : undefined}
              className="inline-flex items-center gap-1 rounded-md bg-emerald-600 px-4 py-1.5 text-[14px] font-semibold text-white transition hover:bg-emerald-500"
            >
              <span>
                {ctx && !courseNextSlug
                  ? lang === "bn"
                    ? "কোর্স হোম"
                    : "Course Home"
                  : lang === "bn"
                    ? "পরবর্তী"
                    : "Next"}
              </span>
              <ChevronRight className="h-4 w-4 shrink-0" />
            </Link>
          </div>

          <hr className="border-[var(--border)]" />

          <p className="text-[calc(16.5px*var(--reader-scale))] leading-[1.82] text-[var(--text-muted)]">
            <RichText text={lesson.summary[lang]} />
          </p>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="text-[13.5px] text-[var(--text-muted)]">
              <strong className="font-semibold text-[var(--text)]">
                {lang === "bn" ? "পূর্বশর্ত:" : "Prerequisites:"}
              </strong>{" "}
              {lesson.prerequisites.length === 0 ? (
                <span>{lang === "bn" ? "নেই (শুরু থেকে)" : "None (start here)"}</span>
              ) : (
                lesson.prerequisites.map((p, idx) => {
                  const prereqLabel = getLessonBySlug(p)?.shortTitle[lang] ?? p;
                  const prereqHref =
                    ctx && sameCourseSlugs.has(p)
                      ? `/lessons/${p}?course=${ctx.course.slug}`
                      : `/lessons/${p}`;
                  return (
                    <React.Fragment key={p}>
                      <Link
                        href={prereqHref}
                        className="font-medium text-emerald-600 hover:underline dark:text-emerald-400"
                      >
                        {prereqLabel}
                      </Link>
                      {idx < lesson.prerequisites.length - 1 ? ", " : ""}
                    </React.Fragment>
                  );
                })
              )}
            </div>

            <div className="flex items-center gap-1.5">
              {statusBtn("learning", "পড়ছি", "Learning", "border-amber-500 bg-amber-500 text-white")}
              {statusBtn("done", "সম্পন্ন ✓", "Done ✓", "border-emerald-500 bg-emerald-500 text-white")}
              {statusBtn("skip", "স্কিপ", "Skip", "border-slate-500 bg-slate-600 text-white")}
            </div>
          </div>

          {RoleStrip}
        </header>

        {deep && <PrimerBox primer={deep.primer} />}

        <section className="rounded-xl border-l-4 border-blue-500 bg-blue-500/[0.05] px-5 py-4 space-y-2">
          <div className="flex items-center gap-2 text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            <Lightbulb className="h-4 w-4 shrink-0" />
            {lang === "bn" ? "কেন এটি জরুরি?" : "Why This Matters"}
          </div>
          <p className="text-[calc(16.5px*var(--reader-scale))] leading-[1.82] text-[var(--text)]">
            <RichText text={lesson.whyItMatters[lang]} />
          </p>
        </section>

        <hr className="border-[var(--border)]/70" />

        <section className="space-y-4">
          <h2 className="text-[22px] sm:text-[24px] font-bold leading-snug text-[var(--text)]">
            <RichText text={lesson.mentalModel.heading[lang]} />
          </h2>
          {lesson.mentalModel.paragraphs.map((p, idx) => (
            <p
              key={idx}
              className="text-[calc(16.5px*var(--reader-scale))] leading-[1.82] text-[var(--text-muted)]"
            >
              <RichText text={p[lang]} />
            </p>
          ))}
          <div className="rounded-r-xl border-l-4 border-emerald-500 bg-[var(--surface-alt)]/70 px-5 py-3.5 text-[calc(16px*var(--reader-scale))] font-medium leading-[1.8] text-[var(--text)]">
            <RichText text={lesson.mentalModel.analogy[lang]} />
          </div>
        </section>

        {deep && (
          <>
            <hr className="border-[var(--border)]/70" />
            <NaiveExampleSection data={deep.naiveExample} />
          </>
        )}

        {deep && (
          <>
            <hr className="border-[var(--border)]/70" />
            <MicroStepsSection steps={deep.microSteps} warning={deep.symbolWarning} />
          </>
        )}

        {/* Predict Before Stepping Puzzle */}
        {lesson.predictPuzzle && (
          <>
            <hr className="border-[var(--border)]/70" />
            <section className="rounded-xl border border-amber-500/35 bg-amber-500/[0.05] p-5 sm:p-6 space-y-3.5">
              <div className="flex items-center gap-2 text-[13px] font-semibold text-amber-700 dark:text-amber-400">
                <HelpCircle className="h-4 w-4 shrink-0" />
                {lang === "bn" ? "ভিজ্যুয়ালাইজার দেখার আগে অনুমান করো" : "Predict Before Stepping"}
              </div>
              <p className="text-[calc(16.5px*var(--reader-scale))] font-medium leading-[1.82] text-[var(--text)]">
                <RichText text={lesson.predictPuzzle.prompt[lang]} />
              </p>
              {revealPuzzle ? (
                <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-4 text-[calc(15.5px*var(--reader-scale))] font-medium leading-[1.8] text-emerald-800 dark:text-emerald-200">
                  <RichText text={lesson.predictPuzzle.answer[lang]} />
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setRevealPuzzle(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-3.5 py-2 text-[13.5px] font-semibold text-white transition hover:bg-amber-700 cursor-pointer"
                >
                  <Eye className="h-4 w-4" />
                  {lang === "bn" ? "উত্তর দেখো" : "Reveal Answer"}
                </button>
              )}
            </section>
          </>
        )}

        <hr className="border-[var(--border)]/70" />

        <section id="sec-viz" className="scroll-mt-24 space-y-4">
          <div className="space-y-1.5">
            {deep && <LevelPill level="core" text="02 · VISUALIZE" />}
            <h2 className="flex items-center gap-2 text-[22px] sm:text-[24px] font-bold leading-snug text-[var(--text)]">
              <Sparkles className="h-5 w-5 text-emerald-500 shrink-0" />
              {lang === "bn" ? "ইন্টারেক্টিভ ভিজ্যুয়ালাইজার" : "Interactive Visualizer"}
            </h2>
          </div>
          <p className="text-[calc(16.5px*var(--reader-scale))] leading-[1.82] text-[var(--text-muted)]">
            <RichText text={lesson.visualizerIntro[lang]} />
          </p>
          <div className="viz-grid rounded-xl border border-[var(--border)] bg-[var(--surface-alt)]/50 p-4 sm:p-6">
            <VisualizerRegistry id={lesson.visualizerId} />
          </div>
          {deep?.expressionInspector && (
            <ExpressionInspector items={deep.expressionInspector} />
          )}
        </section>

        <hr className="border-[var(--border)]/70" />

        <section id="sec-code" className="scroll-mt-24 space-y-4">
          <div className="space-y-1.5">
            {deep && <LevelPill level="core" text="03 · WALKTHROUGH" />}
            <h2 className="text-[22px] sm:text-[24px] font-bold leading-snug text-[var(--text)]">
              {deep?.walkthroughTitle ? (
                <RichText text={deep.walkthroughTitle[lang]} />
              ) : lesson.codeMode === "csharp-only" ? (
                lang === "bn" ? "হাতে-কলমে C# / .NET" : "Hands-On C# / .NET"
              ) : lesson.codeMode === "c-only" ? (
                lang === "bn" ? "হাতে-কলমে C" : "Hands-On C"
              ) : lesson.codeMode === "rust-only" ? (
                lang === "bn" ? "হাতে-কলমে Rust" : "Hands-On Rust"
              ) : lesson.codeMode === "polyglot-backend" ? (
                lang === "bn" ? (
                  "হাতে-কলমে ৩টি ব্যাকএন্ড ভাষায় (Python | Go | Node.js)"
                ) : (
                  "Hands-On in 3 Backend Languages (Python | Go | Node.js)"
                )
              ) : lesson.codeMode === "devops-sre" ? (
                lang === "bn" ? (
                  "হাতে-কলমে DevOps স্ট্যাক (Bash | YAML | Docker/HCL)"
                ) : (
                  "Hands-On DevOps Stack (Bash | YAML | Docker/HCL)"
                )
              ) : lesson.codeMode === "postgres-dba" ? (
                lang === "bn" ? (
                  "হাতে-কলমে PostgreSQL 18/19 SQL"
                ) : (
                  "Hands-On PostgreSQL 18/19 SQL"
                )
              ) : lang === "bn" ? (
                "হাতে-কলমে ৩টি ভাষায় (C | Rust | C#)"
              ) : (
                "Hands-On in 3 Languages (C | Rust | C#)"
              )}
            </h2>
            <p className="text-[calc(16.5px*var(--reader-scale))] leading-[1.82] text-[var(--text-muted)]">
              <RichText text={lesson.codeExample.description[lang]} />
            </p>
          </div>
          <CodeTabs example={lesson.codeExample} mode={lesson.codeMode} />
        </section>

        {lesson.tradeoffs.length > 0 && (
          <>
            <hr className="border-[var(--border)]/70" />
            <section className="space-y-4">
              <h2 className="flex items-center gap-2 text-[22px] sm:text-[24px] font-bold leading-snug text-[var(--text)]">
                <Scale className="h-5 w-5 text-violet-500 shrink-0" />
                {lang === "bn" ? "তুলনা ও ট্রেড-অফ" : "Comparison & Trade-offs"}
              </h2>
              <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--surface)]">
                <table className="w-full min-w-[560px] text-left text-[14px]">
                  <thead className="border-b border-[var(--border)] bg-[var(--surface-alt)]">
                    <tr>
                      <th className="p-3 font-semibold">{lang === "bn" ? "বৈশিষ্ট্য" : "Dimension"}</th>
                      <th className="p-3 font-semibold text-rose-600 dark:text-rose-400">
                        {lesson.tradeoffColumns?.[0] ??
                          (lesson.codeMode === "polyglot-backend"
                            ? "Python (FastAPI)"
                            : lesson.codeMode === "devops-sre"
                              ? "Linux / Bash"
                              : lesson.codeMode === "postgres-dba"
                                ? "Option A"
                                : "C (Manual)")}
                      </th>
                      <th className="p-3 font-semibold text-emerald-600 dark:text-emerald-400">
                        {lesson.tradeoffColumns?.[1] ??
                          (lesson.codeMode === "polyglot-backend"
                            ? "Go (net/http · gRPC)"
                            : lesson.codeMode === "devops-sre"
                              ? "Kubernetes / YAML"
                              : lesson.codeMode === "postgres-dba"
                                ? "Option B"
                                : "Rust (Ownership)")}
                      </th>
                      <th className="p-3 font-semibold text-blue-600 dark:text-blue-400">
                        {lesson.tradeoffColumns?.[2] ??
                          (lesson.codeMode === "polyglot-backend"
                            ? "Node.js (TypeScript)"
                            : lesson.codeMode === "devops-sre"
                              ? "Docker / Terraform"
                              : lesson.codeMode === "postgres-dba"
                                ? "Option C"
                                : "C# (Managed GC)")}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border)]">
                    {lesson.tradeoffs.map((row, idx) => (
                      <tr key={idx}>
                        <td className="p-3 font-semibold text-[var(--text)]">
                          <RichText text={row.label[lang]} />
                        </td>
                        <td className="p-3 leading-[1.65] text-[var(--text-muted)]">
                          <RichText text={row.c[lang]} />
                        </td>
                        <td className="p-3 leading-[1.65] text-[var(--text-muted)]">
                          <RichText text={row.rust[lang]} />
                        </td>
                        <td className="p-3 leading-[1.65] text-[var(--text-muted)]">
                          <RichText text={row.csharp[lang]} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}

        {deep && (
          <>
            <hr className="border-[var(--border)]/70" />
            <TrapsSection traps={deep.traps} />
          </>
        )}

        {deep && <AdvancedDiveSection dive={deep.advancedDive} />}
        {deep?.practicePrompt && (
          <PracticePromptBox
            prompt={deep.practicePrompt}
            practiceKey={lesson.slug}
            contextTitle={lesson.title[lang]}
          />
        )}

        {DSA_LESSON_PRACTICE_MAP[lesson.slug] && (
          <section className="rounded-xl border border-emerald-500/35 bg-emerald-500/5 p-5 space-y-3">
            <h3 className="text-[17px] font-bold text-[var(--text)]">
              {lang === "bn"
                ? "এই টপিকের প্র্যাকটিস প্রবলেম (LeetCode স্টাইল)"
                : "Topic-Wise Practice Problems (LeetCode Style)"}
            </h3>
            <p className="text-[13.5px] text-[var(--text-muted)]">
              {lang === "bn"
                ? "পড়া শেষ? এবার নিচের প্যাটার্নগুলোতে ক্লিক করে `/practice` অ্যারেনায় লাইভ কোড ও টেস্ট চালাও:"
                : "Turn understanding into skill — solve curated problems in the live Practice Arena:"}
            </p>
            <div className="flex flex-wrap gap-2">
              {DSA_LESSON_PRACTICE_MAP[lesson.slug].map((item) => (
                <Link
                  key={item.patternId}
                  href={`/practice?pattern=${item.patternId}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-[var(--surface)] px-3 py-2 text-[13px] font-semibold text-emerald-700 transition hover:bg-emerald-500/15 dark:text-emerald-300"
                >
                  <span>{item.label[lang]}</span>
                  <span className="text-[11.5px] font-normal text-[var(--text-muted)]">
                    · {item.hint[lang]}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        <hr className="border-[var(--border)]/70" />

        <section className="space-y-4">
          <h2 className="text-[22px] sm:text-[24px] font-bold leading-snug text-[var(--text)]">
            {lang === "bn" ? "মূল সারকথা" : "Key Takeaways"}
          </h2>
          <div className="grid gap-3.5 sm:grid-cols-2">
            {lesson.keyTakeaways.map((kt, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5"
              >
                <h3 className="text-[17px] sm:text-[18px] font-semibold leading-snug text-emerald-700 dark:text-emerald-400">
                  <RichText text={kt.title[lang]} />
                </h3>
                <p className="mt-1.5 text-[calc(15px*var(--reader-scale))] leading-[1.75] text-[var(--text-muted)]">
                  <RichText text={kt.detail[lang]} />
                </p>
              </div>
            ))}
          </div>
        </section>

        <hr className="border-[var(--border)]/70" />

        <section id="sec-quiz" className="scroll-mt-24 space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="text-[22px] sm:text-[24px] font-bold leading-snug text-[var(--text)]">
              {lang === "bn" ? "নিজেকে যাচাই করো (কুইজ)" : "Knowledge Check"}
            </h2>
            {lesson.quiz.length > 1 && (
              <span className="rounded-md bg-emerald-500/12 px-2 py-0.5 text-[12.5px] font-semibold tabular-nums text-emerald-700 dark:text-emerald-300">
                {lesson.quiz.length} {lang === "bn" ? "প্রশ্ন" : "Qs"}
              </span>
            )}
          </div>
          <QuizCard lessonSlug={lesson.slug} questions={lesson.quiz} />
        </section>

        <section className="space-y-3 rounded-xl bg-[var(--surface-alt)]/55 p-5 sm:p-6">
          <h3 className="flex items-center gap-2 text-[17px] sm:text-[18px] font-semibold text-[var(--text)]">
            <BookOpen className="h-4 w-4 text-emerald-500 shrink-0" />
            {lang === "bn" ? "আরও পড়তে (Recommended Reading)" : "Further Reading"}
          </h3>
          <ul className="space-y-2.5 text-[14.5px] leading-[1.7]">
            {lesson.furtherReading.map((ref, idx) => (
              <li
                key={idx}
                className="flex flex-wrap items-center justify-between gap-2"
              >
                <div>
                  <span className="font-semibold text-[var(--text)]">
                    <RichText text={ref.title} />
                  </span>{" "}
                  <span className="text-[var(--text-muted)]">
                    — {ref.author} (<RichText text={ref.section[lang]} />)
                  </span>
                  {ref.isFree && (
                    <span className="ml-2 rounded bg-emerald-500/12 px-1.5 py-0.5 font-mono-code text-[10.5px] font-semibold text-emerald-700 dark:text-emerald-300">
                      FREE
                    </span>
                  )}
                </div>
                {ref.url && (
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[13px] font-semibold text-blue-600 hover:underline dark:text-blue-400"
                  >
                    Open <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </li>
            ))}
          </ul>
        </section>

        {deep && (
          <NextBridgeCard
            text={deep.nextBridge.text}
            nextSlug={deep.nextBridge.nextSlug}
            nextTitle={deep.nextBridge.nextTitle}
          />
        )}

        {/* Sleek Single-Row 52px Sticky Bottom Bar — TutorialsPoint Dashed Divider */}
        <nav
          aria-label={lang === "bn" ? "কোর্স অ্যাকশন বার" : "Course Action Bar"}
          className="sticky bottom-0 z-20 flex h-[54px] items-center justify-between gap-2 border-t border-dashed border-[var(--border)] bg-[var(--surface)]/95 px-2 sm:px-3 backdrop-blur"
        >
          {prevHref && resolvedPrev ? (
            <Link
              href={prevHref}
              title={resolvedPrev.shortTitle[lang]}
              className="inline-flex h-9 shrink-0 items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 text-[13.5px] font-semibold text-[var(--text)] transition hover:border-emerald-500 whitespace-nowrap"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" />
              <span>{lang === "bn" ? "পূর্ববর্তী" : "Previous"}</span>
            </Link>
          ) : (
            <div className="w-1 shrink-0" />
          )}

          <button
            type="button"
            aria-label={
              status === "done"
                ? lang === "bn"
                  ? "সম্পন্ন"
                  : "Completed"
                : lang === "bn"
                  ? "সম্পন্ন চিহ্নিত করো"
                  : "Mark Complete"
            }
            onClick={() =>
              setLessonStatusValue(lesson.slug, status === "done" ? null : "done")
            }
            className={`inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg border px-3 text-[13px] font-semibold transition cursor-pointer whitespace-nowrap ${
              status === "done"
                ? "border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                : "border-[var(--border)] bg-[var(--surface-alt)]/70 text-[var(--text)] hover:border-emerald-500"
            }`}
          >
            <CheckCircle2
              className={`h-4 w-4 shrink-0 ${
                status === "done" ? "text-emerald-500" : "text-[var(--text-muted)]"
              }`}
            />
            <span className="hidden sm:inline">
              {status === "done"
                ? lang === "bn"
                  ? "সম্পন্ন ✓"
                  : "Completed ✓"
                : lang === "bn"
                  ? "সম্পন্ন চিহ্নিত করো"
                  : "Mark Complete"}
            </span>
          </button>

          <button
            type="button"
            onClick={handleCompleteAndNext}
            title={resolvedNext ? resolvedNext.shortTitle[lang] : undefined}
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg bg-[var(--brand)] px-4 text-[13.5px] font-semibold text-[var(--on-brand)] transition hover:bg-[var(--brand-hover)] cursor-pointer whitespace-nowrap"
          >
            <span className="sm:hidden">
              {ctx
                ? courseNextSlug
                  ? lang === "bn"
                    ? "পরবর্তী"
                    : "Next"
                  : lang === "bn"
                    ? "শেষ"
                    : "Finish"
                : next
                  ? lang === "bn"
                    ? "পরবর্তী"
                    : "Next"
                  : lang === "bn"
                    ? "কোর্স"
                    : "Courses"}
            </span>
            <span className="hidden sm:inline">
              {ctx
                ? courseNextSlug
                  ? lang === "bn"
                    ? "সম্পন্ন ও পরবর্তী"
                    : "Complete & Next"
                  : lang === "bn"
                    ? "কোর্স শেষ করো"
                    : "Finish Course"
                : next
                  ? lang === "bn"
                    ? "সম্পন্ন ও পরবর্তী"
                    : "Complete & Next"
                  : lang === "bn"
                    ? "সব কোর্স দেখো"
                    : "Browse Courses"}
            </span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>
        </nav>
      </article>

      <div className="sticky top-[78px] hidden w-56 shrink-0 self-start xl:flex xl:flex-col gap-6 max-h-[calc(100vh-92px)] overflow-y-auto sidebar-flat-scroll pb-6">
        <div className="[&>aside]:static [&>aside]:w-full">
          <OnThisPageToc hasDeep={Boolean(deep)} codeMode={lesson.codeMode} />
        </div>
        <RightRailBanners
          courseSlug={ctx?.course.slug}
          compact
          placement="lesson_right_rail"
        />
      </div>

      <SocraticCoach
        contextType="lesson"
        contextTitle={lesson.title[lang]}
        contextSummary={lesson.summary[lang]}
      />
    </div>
  );
}
