"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Sparkles, X, FlaskConical } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { STAGES } from "@/data/curriculum";
import { getCourseBySlug } from "@/data/courses";
import { ALL_LESSONS } from "@/data/lessons";
import { EXERCISES } from "@/data/exercises";
import type { LessonStatus, StageInfo } from "@/types/content";
import { RichText } from "./RichText";

const STAGE_COURSE_SLUG: Record<number, string> = {
  1: "c",
  2: "os-memory",
  3: "networking",
  4: "databases-sql",
  5: "system-design",
  6: "system-design",
  7: "cybersecurity-ai",
  8: "cybersecurity-ai",
  9: "backend-engineering-polyglot",
  10: "devops-cloud-kubernetes",
  11: "postgresql-internals-dba",
};

export function RoadmapClient() {
  const { lang, lessonStatus, setLessonStatusValue, solvedExercises, mounted } = useApp();
  const [selectedStage, setSelectedStage] = useState<StageInfo | null>(null);

  // Close drawer on Escape key and lock background scroll on mobile while open
  useEffect(() => {
    if (!selectedStage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedStage(null);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedStage]);

  const stageProgress = (stage: StageInfo) => {
    const total = stage.lessonSlugs.length;
    if (total === 0) return { done: 0, total: 0, pct: 0 };
    const done = mounted ? stage.lessonSlugs.filter((s) => lessonStatus[s] === "done").length : 0;
    return { done, total, pct: Math.round((done / total) * 100) };
  };

  const renderNode = (stage: StageInfo) => {
    const p = stageProgress(stage);
    const active = selectedStage?.id === stage.id;
    return (
      <button
        key={stage.id}
        type="button"
        onClick={() => setSelectedStage(stage)}
        aria-haspopup="dialog"
        aria-expanded={active}
        className={`group flex w-full flex-col rounded-2xl border-2 p-4 text-left text-[var(--text)] transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
          active
            ? "border-emerald-500 bg-emerald-500/10 shadow-lg"
            : stage.status === "live"
              ? "border-[var(--border)] bg-[var(--surface)] hover:border-emerald-500/70"
              : "border-dashed border-[var(--border)] bg-[var(--surface-alt)]/50 opacity-85 hover:opacity-100"
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono-code text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
            {stage.code}
          </span>
          {stage.status === "live" ? (
            <span className="font-mono-code text-[10px] font-bold text-[var(--text-muted)]">
              {p.done}/{p.total}
            </span>
          ) : (
            <span className="inline-flex items-center gap-0.5 rounded-full bg-amber-500/15 px-1.5 py-0.5 text-[9px] font-bold text-amber-600 dark:text-amber-400">
              <Sparkles className="h-2.5 w-2.5" /> SOON
            </span>
          )}
        </div>
        <div className="mt-1.5 text-sm font-extrabold leading-snug text-[var(--text)]">
          {stage.title[lang]}
        </div>
        <p className="mt-1 text-[11px] leading-relaxed text-[var(--text-muted)] line-clamp-2">
          {stage.subtitle[lang]}
        </p>

        {stage.status === "live" && (
          <div className="mt-3 flex items-center gap-2">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--surface-alt)]">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all"
                style={{ width: `${p.pct}%` }}
              />
            </div>
            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-emerald-500" />
          </div>
        )}
      </button>
    );
  };

  const selectedCourseSlug = selectedStage ? STAGE_COURSE_SLUG[selectedStage.id] : undefined;
  const selectedCourse = selectedCourseSlug ? getCourseBySlug(selectedCourseSlug) : undefined;
  const selectedStageStats = selectedStage ? stageProgress(selectedStage) : null;
  const relatedExercises = selectedStage
    ? EXERCISES.filter((e) => e.trackId === selectedStage.id)
    : [];

  return (
    <>
      <div className="mx-auto w-full max-w-full px-4 py-8 sm:px-6 lg:px-8 space-y-8 text-[var(--text)]">
        <header className="space-y-2 border-b border-[var(--border)] pb-6">
          <span className="font-mono-code text-xs font-bold text-emerald-600 dark:text-emerald-400">
            INTERACTIVE PREREQUISITE DAG
          </span>
          <h1 className="text-3xl font-extrabold sm:text-4xl text-[var(--text)]">
            {lang === "bn"
              ? "১১-ট্র্যাকের মাস্টার রোডম্যাপ (Zero → Top 1%)"
              : "11-Track Master Roadmap (Zero → Top 1%)"}
          </h1>
          <p className="max-w-3xl text-sm text-[var(--text-muted)]">
            <RichText
              text={
                lang === "bn"
                  ? "যেকোনো ট্র্যাক নোডে ক্লিক করো → ডানপাশের Drawer খুলে লেসন, প্র্যাকটিস ও `Learning / Done / Skip` স্ট্যাটাস আপডেট করো!"
                  : "Click any track node to open its slide-over drawer with lessons, exercises, and `Learning / Done / Skip` status pills."
              }
            />
          </p>
        </header>

        {/* Layered DAG Grid with visual dependency connectors */}
        <div className="viz-grid space-y-6 rounded-3xl border border-[var(--border)] bg-[var(--surface-alt)]/40 p-5 sm:p-8">
          {/* Layer 0: Track 1 */}
          <div className="mx-auto max-w-md">{renderNode(STAGES[0])}</div>
          <div className="text-center font-mono-code text-xs text-emerald-500">↓</div>

          {/* Layer 1: Track 2 */}
          <div className="mx-auto max-w-md">{renderNode(STAGES[1])}</div>
          <div className="text-center font-mono-code text-xs text-emerald-500">
            ↙ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ↓ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ↘
          </div>

          {/* Layer 2: Tracks 3, 4, 5 */}
          <div className="grid gap-4 md:grid-cols-3">
            {renderNode(STAGES[2])}
            {renderNode(STAGES[3])}
            {renderNode(STAGES[4])}
          </div>
          <div className="text-center font-mono-code text-xs text-emerald-500">
            ↓ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ↘ ↓ ↙ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ↓
          </div>

          {/* Layer 3: Tracks 7, 8, 6 */}
          <div className="grid gap-4 md:grid-cols-3">
            {renderNode(STAGES[6])}
            {renderNode(STAGES[7])}
            {renderNode(STAGES[5])}
          </div>
          {STAGES[8] && (
            <>
              <div className="text-center font-mono-code text-xs text-emerald-500">
                ↙ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ↓ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ↘
              </div>
              {/* Layer 4: Tracks 10, 9, 11 */}
              <div className="grid gap-4 md:grid-cols-3">
                {STAGES[9] ? renderNode(STAGES[9]) : <div />}
                {renderNode(STAGES[8])}
                {STAGES[10] ? renderNode(STAGES[10]) : <div />}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Slide-over Drawer (rendered outside space-y container so fixed inset-0 has zero margin offset) */}
      {selectedStage && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm"
          onClick={() => setSelectedStage(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="roadmap-drawer-title"
            className="flex h-full w-full max-w-md flex-col border-l border-[var(--border)] bg-[var(--surface)] text-[var(--text)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-[var(--border)] p-5">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-mono-code text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    {selectedStage.code}
                  </span>
                  {selectedStageStats && selectedStageStats.total > 0 && (
                    <span className="rounded-full border border-[var(--border)] bg-[var(--surface-alt)] px-2 py-0.5 font-mono-code text-[10px] font-bold text-[var(--text-muted)]">
                      {selectedStageStats.done}/{selectedStageStats.total} ({selectedStageStats.pct}%)
                    </span>
                  )}
                </div>
                <h2 id="roadmap-drawer-title" className="mt-1 text-xl font-extrabold text-[var(--text)]">
                  {selectedStage.title[lang]}
                </h2>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  {selectedStage.subtitle[lang]}
                </p>

                {selectedCourse && (
                  <Link
                    href={`/courses/${selectedCourse.slug}`}
                    onClick={() => setSelectedStage(null)}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-emerald-700"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    {lang === "bn"
                      ? `পূর্ণ কোর্স খুলো (${selectedCourse.shortTitle}) →`
                      : `Open Full Course (${selectedCourse.shortTitle}) →`}
                  </Link>
                )}
              </div>
              <button
                type="button"
                onClick={() => setSelectedStage(null)}
                aria-label="Close drawer"
                className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-1.5 text-[var(--text-muted)] transition hover:border-emerald-500/60 hover:text-[var(--text)] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              {selectedStage.status === "live" ? (
                <div className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    {lang === "bn"
                      ? `ইন্টারেক্টিভ লেসন (${selectedStage.lessonSlugs.length})`
                      : `Interactive Lessons (${selectedStage.lessonSlugs.length})`}
                  </h3>
                  {selectedStage.lessonSlugs.map((slug) => {
                    const l = ALL_LESSONS.find((x) => x.slug === slug);
                    if (!l) return null;
                    const st = mounted ? lessonStatus[slug] : undefined;
                    return (
                      <div
                        key={slug}
                        className="rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-3.5 space-y-2.5"
                      >
                        <Link
                          href={`/lessons/${slug}`}
                          onClick={() => setSelectedStage(null)}
                          className="flex items-start justify-between gap-2 group"
                        >
                          <div className="min-w-0">
                            <div className="text-sm font-bold text-[var(--text)] group-hover:text-emerald-500">
                              <RichText text={l.title[lang]} />
                            </div>
                            <p className="mt-0.5 text-[11px] text-[var(--text-muted)] line-clamp-2">
                              <RichText text={l.summary[lang]} />
                            </p>
                          </div>
                          <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500 transition-transform group-hover:translate-x-0.5" />
                        </Link>
                        <div className="flex flex-wrap gap-1.5">
                          {(["learning", "done", "skip"] as LessonStatus[]).map((v) => (
                            <button
                              key={v}
                              type="button"
                              onClick={() => setLessonStatusValue(slug, st === v ? null : v)}
                              className={`rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase transition cursor-pointer ${
                                st === v
                                  ? v === "done"
                                    ? "border-emerald-500 bg-emerald-600 text-white"
                                    : v === "learning"
                                      ? "border-amber-500 bg-amber-600 text-white"
                                      : "border-slate-500 bg-slate-600 text-white"
                                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-emerald-500/60 hover:text-[var(--text)]"
                              }`}
                            >
                              {v}
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-amber-500">
                    {lang === "bn" ? "পরিকল্পিত টপিক" : "Planned Topics"}
                  </h3>
                  {(selectedStage.plannedLessons || []).map((pl, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-dashed border-[var(--border)] bg-[var(--surface-alt)] p-3"
                    >
                      <div className="text-sm font-bold text-[var(--text)]">{pl.title[lang]}</div>
                      <p className="text-xs text-[var(--text-muted)]">{pl.summary[lang]}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Related exercises */}
              {relatedExercises.length > 0 && (
                <div className="space-y-2">
                  <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    <FlaskConical className="h-3.5 w-3.5" />
                    {lang === "bn" ? "প্র্যাকটিস চ্যালেঞ্জ" : "Related Exercises"}
                  </h3>
                  {relatedExercises.map((ex) => (
                    <Link
                      key={ex.id}
                      href="/practice"
                      onClick={() => setSelectedStage(null)}
                      className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs text-[var(--text)] transition hover:border-emerald-500"
                    >
                      <span className="font-semibold">{ex.title[lang]}</span>
                      {mounted && solvedExercises.includes(ex.id) ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                      ) : (
                        <span className="shrink-0 font-mono-code text-[10px] font-bold text-amber-500">
                          {ex.tier}
                        </span>
                      )}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {selectedCourse && (
              <div className="border-t border-[var(--border)] bg-[var(--surface-alt)]/60 p-4">
                <Link
                  href={`/courses/${selectedCourse.slug}`}
                  onClick={() => setSelectedStage(null)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-500/50 bg-[var(--surface)] px-4 py-2.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 transition hover:bg-emerald-500/10"
                >
                  {lang === "bn" ? "পূর্ণ কোর্স ও মডিউল দেখো" : "Open Full Course →"}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
