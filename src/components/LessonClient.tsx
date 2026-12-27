"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ChevronRight,
  Clock,
  ExternalLink,
  Lightbulb,
  Sparkles,
  Scale,
  HelpCircle,
  Eye,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { resolveCourseContext } from "@/data/courses";
import { getLessonBySlug } from "@/data/lessons";
import { getRolesForLesson } from "@/data/roles";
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

export function LessonClient({
  lesson,
  prev,
  next,
}: {
  lesson: LessonData;
  prev: LessonData | null;
  next: LessonData | null;
}) {
  const { lang, lessonStatus, setLessonStatusValue, mounted } = useApp();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [revealPuzzle, setRevealPuzzle] = useState(false);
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

  const handleCompleteAndNext = () => {
    setLessonStatusValue(lesson.slug, "done");
    if (ctx) {
      if (courseNextSlug) {
        router.push(`/lessons/${courseNextSlug}?course=${ctx.course.slug}`);
      } else {
        router.push(`/courses/${ctx.course.slug}`);
      }
      return;
    }
    if (next) {
      router.push(`/lessons/${next.slug}`);
    } else {
      router.push("/courses");
    }
  };

  const statusBtn = (val: LessonStatus, labelBn: string, labelEn: string, activeCls: string) => (
    <button
      type="button"
      onClick={() => setLessonStatusValue(lesson.slug, status === val ? null : val)}
      className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
        status === val
          ? activeCls
          : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text)] hover:border-emerald-500/60"
      }`}
    >
      {lang === "bn" ? labelBn : labelEn}
    </button>
  );

  const RoleStrip =
    usedInRoles.length > 0 ? (
      <div className="flex flex-wrap items-center gap-1.5 pt-1">
        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[var(--text-muted)]">
          <Briefcase className="h-3.5 w-3.5 text-emerald-500" />
          {lang === "bn" ? "যে জব রোলে কাজে লাগে:" : "Used in Job Roles:"}
        </span>
        {usedInRoles.map((role) => (
          <Link
            key={role.slug}
            href={role.status === "live" ? `/roles/${role.slug}` : "/roles"}
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-0.5 text-[11px] font-semibold transition hover:border-emerald-500 hover:text-emerald-600 dark:hover:text-emerald-400"
          >
            {role.shortTitle[lang]}
          </Link>
        ))}
      </div>
    ) : null;

  return (
    <div className="mx-auto flex max-w-6xl gap-8 px-4 py-8 sm:px-8 sm:py-10">
    <article className="min-w-0 flex-1 max-w-4xl space-y-10">
      {ctx && (
        <nav
          aria-label={lang === "bn" ? "কোর্স ব্রেডক্রাম্ব" : "Course Breadcrumb"}
          className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--text-muted)]"
        >
          <Link
            href="/courses"
            className="font-semibold transition hover:text-emerald-600 dark:hover:text-emerald-400"
          >
            {lang === "bn" ? "কোর্সসমূহ" : "Courses"}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-60" />
          <Link
            href={`/courses/${ctx.course.slug}`}
            className="font-semibold transition hover:text-emerald-600 dark:hover:text-emerald-400"
          >
            {ctx.course.title[lang]}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-60" />
          <span className="truncate font-medium text-[var(--text)]">
            <span className="font-mono-code text-[11px] text-emerald-600 dark:text-emerald-400">
              {ctx.module.badge}
            </span>
            {": "}
            {ctx.module.title[lang]}
          </span>
          <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-60" />
          <span className="rounded-full bg-[var(--surface-alt)] px-2 py-0.5 font-mono-code text-[11px] font-bold text-[var(--text)]">
            {lang === "bn"
              ? `লেসন ${ctx.lessonIndexInCourse + 1} / ${ctx.totalLessonsInCourse}`
              : `Lesson ${ctx.lessonIndexInCourse + 1} of ${ctx.totalLessonsInCourse}`}
          </span>
        </nav>
      )}

      <header className="space-y-4 border-b border-[var(--border)] pb-7">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono-code text-emerald-700 dark:text-emerald-300">
            TRACK 0{lesson.stageId} · #{lesson.order}
          </span>
          <span className="rounded-full bg-[var(--surface-alt)] px-2.5 py-0.5 text-[var(--text-muted)]">
            {lesson.difficulty}
          </span>
          <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
            <Clock className="h-3.5 w-3.5" /> {lesson.readMinutes} {lang === "bn" ? "মিনিট" : "min"}
          </span>
          {deep ? (
            <span className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-0.5 font-mono-code text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
              {lang === "bn" ? "★ Deep Chapter (Zero → Pro)" : "★ Deep Chapter (Zero → Pro)"}
            </span>
          ) : (
            <span className="rounded-full border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--text-muted)]">
              {lang === "bn" ? "Quick Overview · Deep Chapter শীঘ্রই আসছে" : "Quick Overview · Deep Chapter Coming Soon"}
            </span>
          )}
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          <RichText text={lesson.title[lang]} />
        </h1>
        <p className="max-w-[68ch] text-base leading-[1.75] text-[var(--text-muted)] sm:text-[17px]">
          <RichText text={lesson.summary[lang]} />
        </p>

        {RoleStrip}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="text-xs text-[var(--text-muted)]">
            <strong>{lang === "bn" ? "পূর্বশর্ত:" : "Prerequisites:"}</strong>{" "}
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
                    <Link href={prereqHref} className="font-semibold text-emerald-600 hover:underline dark:text-emerald-400">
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
      </header>

      {deep && <PrimerBox primer={deep.primer} />}

      <section className="rounded-2xl border border-blue-500/30 bg-blue-500/[0.05] p-5 sm:p-6">
        <div className="mb-2 flex items-center gap-2 font-mono-code text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          <Lightbulb className="h-4 w-4" />
          {lang === "bn" ? "কেন এটি জরুরি?" : "Why This Matters"}
        </div>
        <p className="max-w-[68ch] text-sm leading-[1.75] sm:text-[15px]">
          <RichText text={lesson.whyItMatters[lang]} />
        </p>
      </section>

      <section className="max-w-[68ch] space-y-3.5">
        <h2 className="text-xl font-bold sm:text-2xl">
          <RichText text={lesson.mentalModel.heading[lang]} />
        </h2>
        {lesson.mentalModel.paragraphs.map((p, idx) => (
          <p key={idx} className="text-[15px] leading-[1.75] text-[var(--text-muted)] sm:text-base">
            <RichText text={p[lang]} />
          </p>
        ))}
        <div className="rounded-xl border-l-4 border-emerald-500 bg-[var(--surface-alt)] px-4 py-3 text-sm font-medium leading-[1.75]">
          <RichText text={lesson.mentalModel.analogy[lang]} />
        </div>
      </section>

      {deep && <NaiveExampleSection data={deep.naiveExample} />}
      {deep && <MicroStepsSection steps={deep.microSteps} warning={deep.symbolWarning} />}

      {/* samwho.dev-style Predict Before Stepping Puzzle */}
      {lesson.predictPuzzle && (
        <section className="rounded-2xl border border-amber-500/35 bg-amber-500/[0.05] p-5 sm:p-6 space-y-3.5">
          <div className="flex items-center gap-2 font-mono-code text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            <HelpCircle className="h-4 w-4" />
            {lang === "bn" ? "ভিজ্যুয়ালাইজার দেখার আগে অনুমান করো!" : "Predict Before Stepping"}
          </div>
          <p className="max-w-[68ch] text-sm font-medium leading-[1.75] sm:text-[15px]">
            <RichText text={lesson.predictPuzzle.prompt[lang]} />
          </p>
          {revealPuzzle ? (
            <div className="max-w-[68ch] rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3.5 text-sm font-medium leading-[1.75] text-emerald-800 dark:text-emerald-200">
              <RichText text={lesson.predictPuzzle.answer[lang]} />
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setRevealPuzzle(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-amber-700 cursor-pointer"
            >
              <Eye className="h-3.5 w-3.5" />
              {lang === "bn" ? "উত্তর দেখো" : "Reveal Answer"}
            </button>
          )}
        </section>
      )}

      <section id="sec-viz" className="scroll-mt-28 space-y-3.5">
        <div className="flex flex-wrap items-center gap-2.5">
          {deep && <LevelPill level="core" text="02 · VISUALIZE" />}
          <Sparkles className="h-5 w-5 text-emerald-500" />
          <h2 className="text-xl font-bold">
            {lang === "bn" ? "ইন্টারেক্টিভ ভিজ্যুয়ালাইজার" : "Interactive Visualizer"}
          </h2>
        </div>
        <p className="max-w-[68ch] text-sm leading-[1.75] text-[var(--text-muted)]">
          <RichText text={lesson.visualizerIntro[lang]} />
        </p>
        <div className="viz-grid rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)]/60 p-4 sm:p-6 shadow-inner">
          <VisualizerRegistry id={lesson.visualizerId} />
        </div>
        {deep?.expressionInspector && <ExpressionInspector items={deep.expressionInspector} />}
      </section>

      <section id="sec-code" className="scroll-mt-28 space-y-3.5">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2.5">
            {deep && <LevelPill level="core" text="03 · WALKTHROUGH" />}
            <h2 className="text-xl font-bold">
              {deep?.walkthroughTitle ? (
                <RichText text={deep.walkthroughTitle[lang]} />
              ) : lesson.codeMode === "csharp-only" ? (
                lang === "bn" ? "হাতে-কলমে C# / .NET" : "Hands-On C# / .NET"
              ) : lesson.codeMode === "c-only" ? (
                lang === "bn" ? "হাতে-কলমে C" : "Hands-On C"
              ) : lesson.codeMode === "rust-only" ? (
                lang === "bn" ? "হাতে-কলমে Rust" : "Hands-On Rust"
              ) : lang === "bn" ? (
                "হাতে-কলমে ৩টি ভাষায় (C | Rust | C#)"
              ) : (
                "Hands-On in 3 Languages (C | Rust | C#)"
              )}
            </h2>
          </div>
          <p className="max-w-[68ch] text-sm leading-[1.75] text-[var(--text-muted)]">
            <RichText text={lesson.codeExample.description[lang]} />
          </p>
        </div>
        <CodeTabs example={lesson.codeExample} mode={lesson.codeMode} />
      </section>

      {lesson.tradeoffs.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <Scale className="h-5 w-5 text-violet-500" />
            <h2 className="text-xl font-bold">
              {lang === "bn" ? "তুলনা ও ট্রেড-অফ" : "Comparison & Trade-offs"}
            </h2>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
            <table className="w-full min-w-[560px] text-left text-xs sm:text-sm">
              <thead className="border-b border-[var(--border)] bg-[var(--surface-alt)]">
                <tr>
                  <th className="p-3 font-bold">{lang === "bn" ? "বৈশিষ্ট্য" : "Dimension"}</th>
                  <th className="p-3 font-bold text-rose-600 dark:text-rose-400">C (Manual)</th>
                  <th className="p-3 font-bold text-emerald-600 dark:text-emerald-400">Rust (Ownership)</th>
                  <th className="p-3 font-bold text-blue-600 dark:text-blue-400">C# (Managed GC)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {lesson.tradeoffs.map((row, idx) => (
                  <tr key={idx}>
                    <td className="p-3 font-semibold"><RichText text={row.label[lang]} /></td>
                    <td className="p-3 text-[var(--text-muted)]"><RichText text={row.c[lang]} /></td>
                    <td className="p-3 text-[var(--text-muted)]"><RichText text={row.rust[lang]} /></td>
                    <td className="p-3 text-[var(--text-muted)]"><RichText text={row.csharp[lang]} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {deep && <TrapsSection traps={deep.traps} />}
      {deep && <AdvancedDiveSection dive={deep.advancedDive} />}
      {deep?.practicePrompt && <PracticePromptBox prompt={deep.practicePrompt} />}

      <section className="space-y-3">
        <h2 className="text-xl font-bold">{lang === "bn" ? "মূল সারকথা" : "Key Takeaways"}</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {lesson.keyTakeaways.map((kt, idx) => (
            <div key={idx} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
              <h3 className="text-sm font-bold text-emerald-600 dark:text-emerald-400"><RichText text={kt.title[lang]} /></h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]"><RichText text={kt.detail[lang]} /></p>
            </div>
          ))}
        </div>
      </section>

      <section id="sec-quiz" className="scroll-mt-28 space-y-3">
        <h2 className="text-xl font-bold">
          {lang === "bn" ? "নিজেকে যাচাই করো (কুইজ)" : "Knowledge Check"}
          {lesson.quiz.length > 1 && (
            <span className="ml-2 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono-code text-xs font-bold text-emerald-600 dark:text-emerald-400">
              {lesson.quiz.length} Qs
            </span>
          )}
        </h2>
        <QuizCard lessonSlug={lesson.slug} questions={lesson.quiz} />
      </section>

      <section className="space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <div className="flex items-center gap-2 text-sm font-bold">
          <BookOpen className="h-4 w-4 text-emerald-500" />
          {lang === "bn" ? "আরও গভীরভাবে পড়তে (Recommended Reading)" : "Further Reading"}
        </div>
        <ul className="space-y-2 text-xs sm:text-sm">
          {lesson.furtherReading.map((ref, idx) => (
            <li key={idx} className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-semibold"><RichText text={ref.title} /></span>{" "}
                <span className="text-[var(--text-muted)]">
                  — {ref.author} (<RichText text={ref.section[lang]} />)
                </span>
                {ref.isFree && (
                  <span className="ml-2 rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                    FREE
                  </span>
                )}
              </div>
              {ref.url && (
                <a href={ref.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400">
                  Open <ExternalLink className="h-3 w-3" />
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

      {RoleStrip && (
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
          {RoleStrip}
        </section>
      )}

      <nav
        aria-label={lang === "bn" ? "কোর্স অ্যাকশন বার" : "Course Action Bar"}
        className="sticky bottom-0 z-20 -mx-4 sm:-mx-8 border-t border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur px-3 py-2.5 sm:px-8 sm:py-3"
      >
        <div className="flex flex-nowrap items-center justify-between gap-2 sm:gap-3">
          {prevHref && resolvedPrev ? (
            <Link
              href={prevHref}
              title={resolvedPrev.shortTitle[lang]}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-2 sm:px-3.5 text-xs sm:text-sm font-semibold text-[var(--text)] transition hover:border-emerald-500 whitespace-nowrap"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" />
              <span className="sm:hidden">{lang === "bn" ? "পূর্ব" : "Prev"}</span>
              <span className="hidden sm:inline">{lang === "bn" ? "পূর্ববর্তী" : "Previous"}</span>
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
                  ? "সম্পন্ন হিসেবে চিহ্নিত করো"
                  : "Mark as Completed"
            }
            title={
              status === "done"
                ? lang === "bn"
                  ? "সম্পন্ন"
                  : "Completed"
                : lang === "bn"
                  ? "সম্পন্ন হিসেবে চিহ্নিত করো"
                  : "Mark as Completed"
            }
            onClick={() =>
              setLessonStatusValue(lesson.slug, status === "done" ? null : "done")
            }
            className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border px-3 py-2 sm:px-3.5 text-xs sm:text-sm font-bold transition cursor-pointer whitespace-nowrap ${
              status === "done"
                ? "border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text)] hover:border-emerald-500"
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
                  ? "সম্পন্ন হিসেবে চিহ্নিত করো"
                  : "Mark as Completed"}
            </span>
          </button>

          <button
            type="button"
            onClick={handleCompleteAndNext}
            title={resolvedNext ? resolvedNext.shortTitle[lang] : undefined}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 sm:px-4 text-xs sm:text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700 cursor-pointer whitespace-nowrap"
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
                    ? "সম্পন্ন ও পরের লেসন"
                    : "Complete & Next"
                  : lang === "bn"
                    ? "কোর্স শেষ করো"
                    : "Finish Course"
                : next
                  ? lang === "bn"
                    ? "সম্পন্ন ও পরের লেসন"
                    : "Complete & Next"
                  : lang === "bn"
                    ? "সব কোর্স দেখো"
                    : "Browse Courses"}
            </span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>
        </div>
      </nav>
    </article>
    <OnThisPageToc hasDeep={Boolean(deep)} codeMode={lesson.codeMode} />
    </div>
  );
}
