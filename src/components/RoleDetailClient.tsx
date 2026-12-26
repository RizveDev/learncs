"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  Brain,
  CheckCircle2,
  Clock,
  Compass,
  Cpu,
  FolderGit2,
  Layers,
  Network,
  Server,
  ShieldAlert,
  Sparkles,
  Workflow,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { ALL_LESSONS } from "@/data/lessons";
import { PORTFOLIO_PROJECTS } from "@/data/projects";
import type { LessonStatus, RoleItem } from "@/types/content";
import { RichText } from "./RichText";

const ACCENT_MAP: Record<string, { badge: string; bar: string; iconBg: string; panel: string }> = {
  violet: { badge: "bg-violet-500/15 text-violet-700 dark:text-violet-300", bar: "bg-violet-500", iconBg: "bg-violet-500/15 text-violet-600 dark:text-violet-400", panel: "border-violet-500/30 bg-violet-500/5" },
  emerald: { badge: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300", bar: "bg-emerald-500", iconBg: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400", panel: "border-emerald-500/30 bg-emerald-500/5" },
  rose: { badge: "bg-rose-500/15 text-rose-700 dark:text-rose-300", bar: "bg-rose-500", iconBg: "bg-rose-500/15 text-rose-600 dark:text-rose-400", panel: "border-rose-500/30 bg-rose-500/5" },
  cyan: { badge: "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300", bar: "bg-cyan-500", iconBg: "bg-cyan-500/15 text-cyan-600 dark:text-cyan-400", panel: "border-cyan-500/30 bg-cyan-500/5" },
  amber: { badge: "bg-amber-500/15 text-amber-700 dark:text-amber-300", bar: "bg-amber-500", iconBg: "bg-amber-500/15 text-amber-600 dark:text-amber-400", panel: "border-amber-500/30 bg-amber-500/5" },
  blue: { badge: "bg-blue-500/15 text-blue-700 dark:text-blue-300", bar: "bg-blue-500", iconBg: "bg-blue-500/15 text-blue-600 dark:text-blue-400", panel: "border-blue-500/30 bg-blue-500/5" },
  fuchsia: { badge: "bg-fuchsia-500/15 text-fuchsia-700 dark:text-fuchsia-300", bar: "bg-fuchsia-500", iconBg: "bg-fuchsia-500/15 text-fuchsia-600 dark:text-fuchsia-400", panel: "border-fuchsia-500/30 bg-fuchsia-500/5" },
  slate: { badge: "bg-slate-500/15 text-slate-700 dark:text-slate-300", bar: "bg-slate-500", iconBg: "bg-slate-500/15 text-slate-600 dark:text-slate-400", panel: "border-slate-500/30 bg-slate-500/5" },
};

const PRIORITY_STYLE = {
  core: {
    cls: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
    bn: "মূল (Core)",
    en: "CORE",
  },
  recommended: {
    cls: "bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30",
    bn: "প্রস্তাবিত",
    en: "RECOMMENDED",
  },
  optional: {
    cls: "bg-slate-500/15 text-slate-700 dark:text-slate-300 border-slate-500/30",
    bn: "ঐচ্ছিক",
    en: "OPTIONAL",
  },
};

function getRoleIcon(icon: string) {
  switch (icon) {
    case "Server": return Server;
    case "Cpu": return Cpu;
    case "ShieldAlert": return ShieldAlert;
    case "Network": return Network;
    case "Compass": return Compass;
    case "Layers": return Layers;
    case "Brain": return Brain;
    case "Workflow": return Workflow;
    default: return Briefcase;
  }
}

export function RoleDetailClient({ role }: { role: RoleItem }) {
  const { lang, lessonStatus, setLessonStatusValue, projectChecklist, mounted } = useApp();
  const st = ACCENT_MAP[role.accent] ?? ACCENT_MAP.emerald;
  const Icon = getRoleIcon(role.icon);

  const uniqueLessonSlugs = Array.from(
    new Set(role.levels.flatMap((lvl) => lvl.items.map((it) => it.lessonSlug).filter(Boolean) as string[]))
  );
  const doneCount = mounted ? uniqueLessonSlugs.filter((s) => lessonStatus[s] === "done").length : 0;
  const learningCount = mounted ? uniqueLessonSlugs.filter((s) => lessonStatus[s] === "learning").length : 0;
  const skipCount = mounted ? uniqueLessonSlugs.filter((s) => lessonStatus[s] === "skip").length : 0;
  const pct = uniqueLessonSlugs.length > 0 ? Math.round((doneCount / uniqueLessonSlugs.length) * 100) : 0;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-8 space-y-8">
      <Link
        href="/roles"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--text-muted)] hover:text-emerald-600 dark:hover:text-emerald-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        {lang === "bn" ? "সব জব রোলে ফিরে যাও" : "Back to all roles"}
      </Link>

      {/* Role Header */}
      <header className="space-y-4 border-b border-[var(--border)] pb-7">
        <div className="flex flex-wrap items-center gap-3">
          <span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${st.iconBg}`}>
            <Icon className="h-6 w-6" />
          </span>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${st.badge}`}>
                {role.category}
              </span>
              <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono-code text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                {role.levels.length} {lang === "bn" ? "লেভেল" : "LEVELS"}
              </span>
            </div>
            <h1 className="text-2xl font-extrabold sm:text-4xl">{role.title[lang]}</h1>
          </div>
        </div>

        <p className="max-w-3xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
          <RichText text={role.tagline[lang]} />
        </p>

        {/* Live Overall Progress Bar */}
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              {lang === "bn" ? "সামগ্রিক রোডম্যাপ অগ্রগতি" : "Overall Roadmap Progress"}
            </span>
            <span className="font-mono-code text-emerald-600 dark:text-emerald-400">
              {doneCount}/{uniqueLessonSlugs.length} {lang === "bn" ? "সম্পন্ন" : "done"} ({pct}%)
            </span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-[var(--surface-alt)]">
            <div className={`h-full rounded-full ${st.bar} transition-all duration-300`} style={{ width: `${pct}%` }} />
          </div>
          <div className="flex flex-wrap gap-4 text-[11px] font-semibold text-[var(--text-muted)]">
            <span className="text-emerald-600 dark:text-emerald-400">
              {lang === "bn" ? `সম্পন্ন: ${doneCount}` : `Done: ${doneCount}`}
            </span>
            <span className="text-amber-600 dark:text-amber-400">
              {lang === "bn" ? `পড়ছি: ${learningCount}` : `Learning: ${learningCount}`}
            </span>
            <span>
              {lang === "bn" ? `স্কিপ: ${skipCount}` : `Skipped: ${skipCount}`}
            </span>
          </div>
        </div>
      </header>

      {/* What a Top-Level [Role] Actually Does */}
      <section className={`rounded-2xl border p-5 sm:p-6 space-y-2 ${st.panel}`}>
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
          <Sparkles className="h-4 w-4" />
          {lang === "bn"
            ? `একজন টপ-লেভেল ${role.shortTitle.bn} আসলে কী করেন?`
            : `What a Top-Level ${role.shortTitle.en} Actually Does`}
        </div>
        <p className="text-sm leading-relaxed sm:text-[15px]">
          <RichText text={role.whatTopLevelDoes[lang]} />
        </p>
      </section>

      {/* Level-by-Level Progression */}
      <div className="space-y-8">
        {role.levels.map((level, lvlIdx) => {
          const lvlLessons = level.items.map((it) => it.lessonSlug).filter(Boolean) as string[];
          const lvlDone = mounted ? lvlLessons.filter((s) => lessonStatus[s] === "done").length : 0;

          return (
            <section key={level.id} className="space-y-3">
              <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[var(--border)] pb-2.5">
                <div>
                  <span className="font-mono-code text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    LEVEL 0{lvlIdx + 1} · {level.id.toUpperCase()}
                  </span>
                  <h2 className="text-xl font-extrabold">{level.label[lang]}</h2>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                    <RichText text={level.description[lang]} />
                  </p>
                </div>
                {lvlLessons.length > 0 && (
                  <span className="rounded-full bg-[var(--surface-alt)] px-2.5 py-1 font-mono-code text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    {lvlDone}/{lvlLessons.length}
                  </span>
                )}
              </div>

              <div className="space-y-2.5">
                {level.items.map((item, idx) => {
                  const pStyle = PRIORITY_STYLE[item.priority];
                  const isLesson = Boolean(item.lessonSlug);
                  const lesson = item.lessonSlug
                    ? ALL_LESSONS.find((l) => l.slug === item.lessonSlug)
                    : undefined;
                  const project = item.projectSlug
                    ? PORTFOLIO_PROJECTS.find((p) => p.slug === item.projectSlug)
                    : undefined;
                  const status = mounted && item.lessonSlug ? lessonStatus[item.lessonSlug] : undefined;
                  const projDoneSteps = mounted && project ? (projectChecklist[project.slug] ?? []).length : 0;

                  const href = item.lessonSlug ? `/lessons/${item.lessonSlug}` : "/projects";

                  return (
                    <div
                      key={`${level.id}-${idx}`}
                      className={`flex flex-col gap-3 rounded-2xl border bg-[var(--surface)] p-4 transition sm:flex-row sm:items-center sm:justify-between ${
                        status === "done"
                          ? "border-emerald-500/50 bg-emerald-500/5"
                          : "border-[var(--border)] hover:border-emerald-500/50"
                      }`}
                    >
                      <div className="min-w-0 flex-1 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono-code text-[9px] font-bold ${pStyle.cls}`}>
                            {pStyle[lang]}
                          </span>
                          {isLesson ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--surface-alt)] px-2 py-0.5 text-[10px] font-semibold text-[var(--text-muted)]">
                              <BookOpen className="h-2.5 w-2.5" /> {lang === "bn" ? "লেসন" : "Lesson"}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-full bg-violet-500/15 px-2 py-0.5 text-[10px] font-bold text-violet-700 dark:text-violet-300">
                              <FolderGit2 className="h-2.5 w-2.5" /> {lang === "bn" ? "পোর্টফোলিও প্রজেক্ট" : "Portfolio Project"}
                            </span>
                          )}
                          {lesson && (
                            <span className="inline-flex items-center gap-1 text-[10px] text-[var(--text-muted)]">
                              <Clock className="h-2.5 w-2.5" /> {lesson.readMinutes}m · {lesson.difficulty}
                            </span>
                          )}
                          {project && (
                            <span className="text-[10px] text-[var(--text-muted)]">
                              {project.tier} · {project.estimatedHours}
                            </span>
                          )}
                        </div>

                        <Link href={href} className="group inline-flex items-center gap-2 font-bold text-sm hover:text-emerald-600 dark:hover:text-emerald-400">
                          <RichText text={item.title[lang]} />
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5" />
                        </Link>
                      </div>

                      {/* Right controls */}
                      {item.lessonSlug ? (
                        <div className="flex shrink-0 items-center gap-1.5">
                          {(["learning", "done", "skip"] as LessonStatus[]).map((v) => {
                            const active = status === v;
                            const label =
                              v === "learning"
                                ? lang === "bn" ? "পড়ছি" : "Learning"
                                : v === "done"
                                ? lang === "bn" ? "সম্পন্ন" : "Done"
                                : lang === "bn" ? "স্কিপ" : "Skip";
                            return (
                              <button
                                key={v}
                                onClick={() => setLessonStatusValue(item.lessonSlug!, active ? null : v)}
                                className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                                  active
                                    ? v === "done"
                                      ? "border-emerald-500 bg-emerald-500 text-white"
                                      : v === "learning"
                                      ? "border-amber-500 bg-amber-500 text-white"
                                      : "border-slate-500 bg-slate-600 text-white"
                                    : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)] hover:text-[var(--text)]"
                                }`}
                              >
                                {label}
                              </button>
                            );
                          })}
                        </div>
                      ) : project ? (
                        <Link
                          href="/projects"
                          className="shrink-0 rounded-lg border border-violet-500/35 bg-violet-500/10 px-3 py-1.5 text-[11px] font-bold text-violet-700 hover:bg-violet-500/20 dark:text-violet-300"
                        >
                          {projDoneSteps}/{project.deliverables.length} {lang === "bn" ? "ডেলিভারেবল →" : "steps →"}
                        </Link>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
