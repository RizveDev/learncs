"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BarChart3,
  Blocks,
  BookOpen,
  Brain,
  Briefcase,
  CheckCircle2,
  Clock,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Database,
  ExternalLink,
  FileText,
  FolderGit2,
  Gamepad2,
  Globe2,
  Layers,
  LineChart,
  Megaphone,
  Monitor,
  Network,
  PenTool,
  Search,
  Server,
  ShieldAlert,
  Smartphone,
  Sparkles,
  Target,
  Users,
  Workflow,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { ALL_LESSONS } from "@/data/lessons";
import { PORTFOLIO_PROJECTS } from "@/data/projects";
import { LADDER_META_BY_ID } from "@/data/roles/ladderMeta";
import type { LessonStatus, RoleItem } from "@/types/content";
import { RichText } from "./RichText";

type RoleTab = "roadmap" | "projects" | "rubric";

const ACCENT_MAP: Record<string, { badge: string; bar: string; iconBg: string; panel: string }> = {
  violet: { badge: "bg-violet-500/15 text-violet-700 dark:text-violet-300", bar: "bg-violet-500", iconBg: "bg-violet-500/15 text-violet-600 dark:text-violet-400", panel: "border-violet-500/30 bg-violet-500/5" },
  emerald: { badge: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300", bar: "bg-emerald-500", iconBg: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400", panel: "border-emerald-500/30 bg-emerald-500/5" },
  rose: { badge: "bg-rose-500/15 text-rose-700 dark:text-rose-300", bar: "bg-rose-500", iconBg: "bg-rose-500/15 text-rose-600 dark:text-rose-400", panel: "border-rose-500/30 bg-rose-500/5" },
  cyan: { badge: "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300", bar: "bg-cyan-500", iconBg: "bg-cyan-500/15 text-cyan-600 dark:text-cyan-400", panel: "border-cyan-500/30 bg-cyan-500/5" },
  amber: { badge: "bg-amber-500/15 text-amber-800 dark:text-amber-300", bar: "bg-amber-500", iconBg: "bg-amber-500/15 text-amber-700 dark:text-amber-400", panel: "border-amber-500/30 bg-amber-500/5" },
  blue: { badge: "bg-blue-500/15 text-blue-700 dark:text-blue-300", bar: "bg-blue-500", iconBg: "bg-blue-500/15 text-blue-600 dark:text-blue-400", panel: "border-blue-500/30 bg-blue-500/5" },
  fuchsia: { badge: "bg-fuchsia-500/15 text-fuchsia-700 dark:text-fuchsia-300", bar: "bg-fuchsia-500", iconBg: "bg-fuchsia-500/15 text-fuchsia-600 dark:text-fuchsia-400", panel: "border-fuchsia-500/30 bg-fuchsia-500/5" },
  teal: { badge: "bg-teal-500/15 text-teal-700 dark:text-teal-300", bar: "bg-teal-500", iconBg: "bg-teal-500/15 text-teal-600 dark:text-teal-400", panel: "border-teal-500/30 bg-teal-500/5" },
  indigo: { badge: "bg-indigo-500/15 text-indigo-700 dark:text-indigo-300", bar: "bg-indigo-500", iconBg: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-400", panel: "border-indigo-500/30 bg-indigo-500/5" },
  slate: { badge: "bg-slate-500/15 text-slate-700 dark:text-slate-300", bar: "bg-slate-500", iconBg: "bg-slate-500/15 text-slate-600 dark:text-slate-400", panel: "border-slate-500/30 bg-slate-500/5" },
};

const PRIORITY_STYLE = {
  core: { cls: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30", bn: "মূল (Core)", en: "CORE" },
  recommended: { cls: "bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30", bn: "প্রস্তাবিত", en: "RECOMMENDED" },
  optional: { cls: "bg-slate-500/15 text-slate-700 dark:text-slate-300 border-slate-500/30", bn: "ঐচ্ছিক", en: "OPTIONAL" },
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
    case "Monitor": return Monitor;
    case "Smartphone": return Smartphone;
    case "Gamepad2": return Gamepad2;
    case "Blocks": return Blocks;
    case "Sparkles": return Sparkles;
    case "LineChart": return LineChart;
    case "Database": return Database;
    case "BarChart3": return BarChart3;
    case "Cloud": return Cloud;
    case "CheckCircle2": return CheckCircle2;
    case "Users": return Users;
    case "Target": return Target;
    case "PenTool": return PenTool;
    case "Search": return Search;
    case "FileText": return FileText;
    case "Megaphone": return Megaphone;
    case "Globe2": return Globe2;
    case "Code2": return Code2;
    default: return Briefcase;
  }
}

export function RoleDetailClient({ role }: { role: RoleItem }) {
  const { lang, lessonStatus, setLessonStatusValue, projectChecklist, mounted } = useApp();
  const [activeTab, setActiveTab] = useState<RoleTab>("roadmap");

  const st = ACCENT_MAP[role.accent] ?? ACCENT_MAP.emerald;
  const Icon = getRoleIcon(role.icon);

  const uniqueLessonSlugs = Array.from(
    new Set(role.levels.flatMap((lvl) => lvl.items.map((it) => it.lessonSlug).filter(Boolean) as string[])),
  );
  const doneCount = mounted ? uniqueLessonSlugs.filter((s) => lessonStatus[s] === "done").length : 0;
  const learningCount = mounted ? uniqueLessonSlugs.filter((s) => lessonStatus[s] === "learning").length : 0;
  const skipCount = mounted ? uniqueLessonSlugs.filter((s) => lessonStatus[s] === "skip").length : 0;
  const pct = uniqueLessonSlugs.length > 0 ? Math.round((doneCount / uniqueLessonSlugs.length) * 100) : 0;

  const roleProjects = useMemo(() => {
    const slugSet = new Set<string>();
    for (const lvl of role.levels) {
      for (const it of lvl.items) {
        if (it.projectSlug) slugSet.add(it.projectSlug);
      }
    }
    return PORTFOLIO_PROJECTS.filter(
      (p) => slugSet.has(p.slug) || p.roleSlugs?.includes(role.slug),
    );
  }, [role]);

  return (
    <div className="mx-auto w-full max-w-full space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href="/roles"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--text-muted)] hover:text-emerald-600 dark:hover:text-emerald-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        {lang === "bn" ? "সব জব রোলে ফিরে যাও" : "Back to all roles"}
      </Link>

      {/* Role Header */}
      <header className="space-y-4 border-b border-[var(--border)] pb-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${st.iconBg}`}>
            <Icon className="h-6 w-6" />
          </span>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-bold ${st.badge}`}>
                {role.category}
              </span>
              <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono-code text-[10.5px] font-bold text-emerald-700 dark:text-emerald-300">
                {role.levels.length} {lang === "bn" ? "ধাপের ল্যাডার" : "LEVEL LADDER"}
              </span>
              {role.roadmapRef && (
                <a
                  href={role.roadmapRef}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-0.5 text-[10.5px] font-semibold text-[var(--text-muted)] hover:text-[var(--text)]"
                >
                  roadmap.sh <ExternalLink className="h-2.5 w-2.5" />
                </a>
              )}
            </div>
            <h1 className="text-2xl font-bold sm:text-4xl">{role.title[lang]}</h1>
          </div>
        </div>

        <p className="max-w-3xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
          <RichText text={role.tagline[lang]} />
        </p>

        {role.nativeStack && role.nativeStack.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {role.nativeStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-0.5 font-mono-code text-[11px] font-semibold text-[var(--text)]"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* Progress Bar */}
        {uniqueLessonSlugs.length > 0 && (
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                {lang === "bn" ? "লাইভ লেসন অগ্রগতি" : "Live Lesson Progress"}
              </span>
              <span className="font-mono-code text-emerald-600 dark:text-emerald-400">
                {doneCount}/{uniqueLessonSlugs.length} ({pct}%)
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-[var(--surface-alt)]">
              <div className={`h-full rounded-full ${st.bar} transition-all`} style={{ width: `${pct}%` }} />
            </div>
            <div className="flex flex-wrap gap-4 text-[11px] font-semibold text-[var(--text-muted)]">
              <span className="text-emerald-600 dark:text-emerald-400">
                {lang === "bn" ? `সম্পন্ন: ${doneCount}` : `Done: ${doneCount}`}
              </span>
              <span className="text-amber-600 dark:text-amber-400">
                {lang === "bn" ? `পড়ছি: ${learningCount}` : `Learning: ${learningCount}`}
              </span>
              <span>{lang === "bn" ? `স্কিপ: ${skipCount}` : `Skipped: ${skipCount}`}</span>
            </div>
          </div>
        )}

        {/* 3 Role Tabs: Roadmap | Projects | Ladder Rubric */}
        <div className="flex flex-wrap gap-2 pt-1" role="tablist">
          {(
            [
              { id: "roadmap", icon: Layers, bn: `রোডম্যাপ (${role.levels.length})`, en: `Roadmap (${role.levels.length})` },
              { id: "projects", icon: FolderGit2, bn: `প্রজেক্ট (${roleProjects.length})`, en: `Projects (${roleProjects.length})` },
              { id: "rubric", icon: Award, bn: "ল্যাডার রুব্রিক", en: "Ladder Rubric" },
            ] as const
          ).map((t) => {
            const TabIcon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(t.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold transition cursor-pointer ${
                  active
                    ? "border-emerald-600 bg-emerald-600 text-white"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-emerald-500/60 hover:text-[var(--text)]"
                }`}
              >
                <TabIcon className="h-3.5 w-3.5" />
                <span>{t[lang]}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* What a Top-Level [Role] Actually Does */}
      <section className={`rounded-2xl border p-5 space-y-2 ${st.panel}`}>
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
          <Sparkles className="h-4 w-4" />
          {lang === "bn"
            ? `একজন টপ-লেভেল ${role.shortTitle.bn} আসলে কী করেন?`
            : `What a Principal / Distinguished ${role.shortTitle.en} Does`}
        </div>
        <p className="text-sm leading-relaxed sm:text-[15px]">
          <RichText text={role.whatTopLevelDoes[lang]} />
        </p>
      </section>

      {/* TAB 1: ROADMAP */}
      {activeTab === "roadmap" && (
        <div className="space-y-8">
          {role.levels.map((level, lvlIdx) => {
            const meta = LADDER_META_BY_ID[level.id];
            const lvlLessons = level.items.map((it) => it.lessonSlug).filter(Boolean) as string[];
            const lvlDone = mounted ? lvlLessons.filter((s) => lessonStatus[s] === "done").length : 0;

            return (
              <section key={level.id} className="space-y-3">
                <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[var(--border)] pb-2.5">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`rounded-full border px-2 py-0.5 font-mono-code text-[10px] font-bold ${meta?.badgeCls ?? "bg-[var(--surface-alt)]"}`}>
                        STEP {lvlIdx + 1} · {meta?.code ?? level.id.toUpperCase()}
                      </span>
                      {level.scope && (
                        <span className="text-[11px] font-medium text-[var(--text-muted)]">
                          {level.scope[lang]}
                        </span>
                      )}
                    </div>
                    <h2 className="text-xl font-bold">{level.label[lang]}</h2>
                    <p className="text-xs text-[var(--text-muted)] sm:text-sm">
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
                    const isProject = Boolean(item.projectSlug);
                    const isPlanned = Boolean(item.isPlanned) || (!isLesson && !isProject);
                    const lesson = item.lessonSlug ? ALL_LESSONS.find((l) => l.slug === item.lessonSlug) : undefined;
                    const project = item.projectSlug ? PORTFOLIO_PROJECTS.find((p) => p.slug === item.projectSlug) : undefined;
                    const status = mounted && item.lessonSlug ? lessonStatus[item.lessonSlug] : undefined;
                    const projDoneSteps = mounted && project ? (projectChecklist[project.slug] ?? []).length : 0;

                    return (
                      <div
                        key={`${level.id}-${idx}`}
                        className={`flex flex-col gap-3 rounded-2xl border bg-[var(--surface)] p-4 transition sm:flex-row sm:items-center sm:justify-between ${
                          status === "done"
                            ? "border-emerald-500/50 bg-emerald-500/5"
                            : isPlanned
                              ? "border-dashed border-[var(--border)] opacity-90"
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
                                <BookOpen className="h-2.5 w-2.5" /> {lang === "bn" ? "লাইভ লেসন" : "Live Lesson"}
                              </span>
                            ) : isProject ? (
                              <span className="inline-flex items-center gap-1 rounded-full bg-violet-500/15 px-2 py-0.5 text-[10px] font-bold text-violet-700 dark:text-violet-300">
                                <FolderGit2 className="h-2.5 w-2.5" /> {lang === "bn" ? "গাইডেড প্রজেক্ট" : "Guided Project"}
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/12 px-2 py-0.5 text-[10px] font-bold text-amber-800 dark:text-amber-300">
                                {lang === "bn" ? `সিলেবাস · ওয়েভ ${role.waveNumber ?? 1}` : `Syllabus · Wave ${role.waveNumber ?? 1}`}
                              </span>
                            )}
                            {lesson && (
                              <span className="inline-flex items-center gap-1 text-[10px] text-[var(--text-muted)]">
                                <Clock className="h-2.5 w-2.5" /> {lesson.readMinutes}m
                              </span>
                            )}
                            {project && (
                              <span className="text-[10px] text-[var(--text-muted)]">
                                {project.level ?? project.tier} · {project.estimatedHours}
                              </span>
                            )}
                          </div>

                          {isLesson ? (
                            <Link
                              href={`/lessons/${item.lessonSlug}`}
                              className="group inline-flex items-center gap-2 text-sm font-bold hover:text-emerald-600 dark:hover:text-emerald-400"
                            >
                              <RichText text={item.title[lang]} />
                              <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5" />
                            </Link>
                          ) : isProject && project ? (
                            <Link
                              href={`/projects/${project.slug}`}
                              className="group inline-flex items-center gap-2 text-sm font-bold hover:text-emerald-600 dark:hover:text-emerald-400"
                            >
                              <RichText text={item.title[lang]} />
                              <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5" />
                            </Link>
                          ) : (
                            <div className="text-sm font-semibold text-[var(--text)]">
                              <RichText text={item.title[lang]} />
                            </div>
                          )}
                        </div>

                        {item.lessonSlug ? (
                          <div className="flex shrink-0 items-center gap-1.5">
                            {(["learning", "done", "skip"] as LessonStatus[]).map((v) => {
                              const active = status === v;
                              const label =
                                v === "learning" ? (lang === "bn" ? "পড়ছি" : "Learning")
                                  : v === "done" ? (lang === "bn" ? "সম্পন্ন" : "Done")
                                    : lang === "bn" ? "স্কিপ" : "Skip";
                              return (
                                <button
                                  key={v}
                                  type="button"
                                  onClick={() => setLessonStatusValue(item.lessonSlug!, active ? null : v)}
                                  className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                                    active
                                      ? v === "done" ? "border-emerald-500 bg-emerald-500 text-white"
                                        : v === "learning" ? "border-amber-500 bg-amber-500 text-white"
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
                            href={`/projects/${project.slug}`}
                            className="shrink-0 rounded-lg border border-violet-500/35 bg-violet-500/10 px-3 py-1.5 text-[11px] font-bold text-violet-700 hover:bg-violet-500/20 dark:text-violet-300"
                          >
                            {projDoneSteps}/{project.deliverables.length} {lang === "bn" ? "ওয়ার্কস্পেস →" : "Workspace →"}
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
      )}

      {/* TAB 2: PROJECTS */}
      {activeTab === "projects" && (
        <section className="space-y-4">
          {roleProjects.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2">
              {roleProjects.map((proj) => {
                const doneSteps = mounted ? (projectChecklist[proj.slug] ?? []).length : 0;
                return (
                  <Link
                    key={proj.slug}
                    href={`/projects/${proj.slug}`}
                    className="group flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition hover:-translate-y-0.5 hover:border-emerald-500/60"
                  >
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                          {proj.level ?? proj.tier}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
                          <Clock className="h-3.5 w-3.5" /> {proj.estimatedHours}
                        </span>
                      </div>
                      <h3 className="text-base font-bold group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                        {proj.title[lang]}
                      </h3>
                      <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                        <RichText text={proj.tagline[lang]} />
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {proj.skills.slice(0, 4).map((s) => (
                          <span key={s} className="rounded bg-[var(--surface-alt)] px-2 py-0.5 font-mono-code text-[10px]">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      <span>{doneSteps} {lang === "bn" ? "টাস্ক সম্পন্ন" : "tasks checked"}</span>
                      <span className="inline-flex items-center gap-1">
                        {lang === "bn" ? "গাইড খোলো" : "Open Guide"} <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-[var(--border)] p-10 text-center text-sm text-[var(--text-muted)]">
              {lang === "bn" ? "এই রোলের জন্য প্রজেক্ট তালিকা শীঘ্রই আসছে।" : "More guided projects coming soon for this role."}
            </div>
          )}
        </section>
      )}

      {/* TAB 3: LADDER RUBRIC */}
      {activeTab === "rubric" && (
        <section className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {role.levels.map((level, idx) => {
              const meta = LADDER_META_BY_ID[level.id];
              return (
                <div key={level.id} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`rounded-full border px-2.5 py-0.5 font-mono-code text-[10.5px] font-bold ${meta?.badgeCls ?? ""}`}>
                      0{idx + 1} · {meta?.code ?? level.id}
                    </span>
                  </div>
                  <h3 className="text-base font-bold">{level.label[lang]}</h3>
                  {level.scope && (
                    <div className="text-xs">
                      <strong className="text-[var(--text)]">{lang === "bn" ? "স্কোপ: " : "Scope: "}</strong>
                      <span className="text-[var(--text-muted)]">{level.scope[lang]}</span>
                    </div>
                  )}
                  {level.autonomy && (
                    <div className="text-xs">
                      <strong className="text-[var(--text)]">{lang === "bn" ? "স্বাধীনতা: " : "Autonomy: "}</strong>
                      <span className="text-[var(--text-muted)]">{level.autonomy[lang]}</span>
                    </div>
                  )}
                  {level.impactRubric && level.impactRubric.length > 0 && (
                    <div className="space-y-1.5 border-t border-[var(--border)] pt-2.5">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                        {lang === "bn" ? "ইমপ্যাক্ট রুব্রিক:" : "Impact Rubric:"}
                      </div>
                      <ul className="space-y-1 text-xs text-[var(--text-muted)]">
                        {level.impactRubric.map((r, rIdx) => (
                          <li key={rIdx} className="flex items-start gap-1.5">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                            <span>{r[lang]}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
