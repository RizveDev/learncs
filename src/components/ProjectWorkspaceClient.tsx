"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Briefcase,
  Check,
  CheckCircle2,
  CheckSquare,
  Clock,
  Code2,
  Copy,
  FolderTree,
  GitBranch,
  Lightbulb,
  Link as LinkIcon,
  Shield,
  Square,
  Target,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getRolesForProject } from "@/data/roles";
import type { PortfolioProject } from "@/types/content";
import { RichText } from "./RichText";

const LEVEL_BADGE_CLS: Record<string, string> = {
  Beginner: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
  Intermediate: "bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30",
  Advanced: "bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30",
  "Staff+": "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30",
};

export function ProjectWorkspaceClient({ project }: { project: PortfolioProject }) {
  const {
    lang,
    projectChecklist,
    projectLinks,
    toggleProjectStep,
    setProjectLink,
    mounted,
  } = useApp();

  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const doneList = mounted ? projectChecklist[project.slug] ?? [] : [];
  const milestones = project.milestones ?? [];
  const totalCheckItems =
    project.deliverables.length +
    milestones.reduce((sum, m) => sum + m.tasks.length, 0);
  const completedCount = doneList.length;
  const pct =
    totalCheckItems > 0 ? Math.min(100, Math.round((completedCount / totalCheckItems) * 100)) : 0;
  const url = mounted ? projectLinks[project.slug] ?? "" : "";

  const relatedRoles = getRolesForProject(project.slug);
  const level = project.level ?? (project.tier === "Apprentice" ? "Beginner" : project.tier === "Practitioner" ? "Intermediate" : "Advanced");
  const levelCls = LEVEL_BADGE_CLS[level] ?? LEVEL_BADGE_CLS.Intermediate;

  const handleCopy = (id: string, text: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedId(id);
    setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1500);
  };

  return (
    <div className="mx-auto w-full max-w-full space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--text-muted)] transition hover:text-emerald-600 dark:hover:text-emerald-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        {lang === "bn" ? "সব প্রজেক্টে ফিরে যাও" : "Back to all projects"}
      </Link>

      {/* Header */}
      <header className="space-y-4 border-b border-[var(--border)] pb-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${levelCls}`}>
            {level}
          </span>
          <span className="rounded-full bg-[var(--surface-alt)] px-2.5 py-0.5 font-mono-code text-[11px] font-semibold text-[var(--text-muted)]">
            {project.tier}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-muted)]">
            <Clock className="h-3.5 w-3.5" />
            {project.estimatedHours}
          </span>
          {project.owaspTags?.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-0.5 rounded bg-fuchsia-500/15 px-1.5 py-0.5 font-mono-code text-[10px] font-bold text-fuchsia-700 dark:text-fuchsia-300"
            >
              <Shield className="h-2.5 w-2.5" />
              {tag}
            </span>
          ))}
        </div>

        <h1 className="text-2xl font-bold leading-snug text-[var(--text)] sm:text-4xl">
          {project.title[lang]}
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-[15.5px]">
          <RichText text={project.tagline[lang]} />
        </p>

        <div className="flex flex-wrap gap-1.5">
          {project.skills.map((s) => (
            <span
              key={s}
              className="rounded-md border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-0.5 font-mono-code text-[11px] font-semibold text-[var(--text)]"
            >
              {s}
            </span>
          ))}
        </div>

        {relatedRoles.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs font-semibold text-[var(--text-muted)]">
              {lang === "bn" ? "সংশ্লিষ্ট রোল:" : "Related Roles:"}
            </span>
            {relatedRoles.map((r) => (
              <Link
                key={r.slug}
                href={`/roles/${r.slug}`}
                className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-500/20 dark:text-emerald-300"
              >
                {r.shortTitle[lang]}
              </Link>
            ))}
          </div>
        )}

        {/* Live Progress */}
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              {lang === "bn" ? "প্রজেক্ট প্রগ্রেস" : "Build Progress"}
            </span>
            <span className="font-mono-code text-emerald-600 dark:text-emerald-400">
              {completedCount}/{totalCheckItems} ({pct}%)
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-[var(--surface-alt)]">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </header>

      {/* Architecture Blueprint & Repo Structure */}
      {(project.architectureDiagram || (project.repoStructure && project.repoStructure.length > 0)) && (
        <section className="grid gap-5 md:grid-cols-2">
          {project.repoStructure && project.repoStructure.length > 0 && (
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3">
              <h2 className="inline-flex items-center gap-2 text-sm font-bold">
                <FolderTree className="h-4 w-4 text-emerald-500" />
                {lang === "bn" ? "প্রস্তাবিত রেপো স্ট্রাকচার" : "Suggested Repo Structure"}
              </h2>
              <pre className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[#1e1e1e] p-3.5 font-mono-code text-xs leading-relaxed text-[#eff1f6]">
                {project.repoStructure.join("\n")}
              </pre>
            </div>
          )}

          {project.architectureDiagram && (
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3">
              <h2 className="inline-flex items-center gap-2 text-sm font-bold">
                <GitBranch className="h-4 w-4 text-cyan-500" />
                {lang === "bn" ? "সিস্টেম ফ্লো ব্লুপ্রিন্ট" : "Architecture Flow Blueprint"}
              </h2>
              <pre className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[#1e1e1e] p-3.5 font-mono-code text-xs leading-relaxed text-emerald-300">
                {project.architectureDiagram}
              </pre>
            </div>
          )}
        </section>
      )}

      {/* Milestone-by-Milestone Guided Build */}
      {milestones.length > 0 && (
        <section className="space-y-4">
          <div className="space-y-1">
            <h2 className="text-xl font-bold">
              {lang === "bn"
                ? "মাইলস্টোন-বাই-মাইলস্টোন গাইডেড বিল্ড"
                : "Milestone-by-Milestone Guided Build"}
            </h2>
            <p className="text-sm text-[var(--text-muted)]">
              {lang === "bn"
                ? "প্রতিটি ধাপ শেষ করে টিক দাও — প্রগ্রেস ব্রাউজার ও ক্লাউডে অটো-সেভ থাকবে।"
                : "Check off tasks as you build — progress saves automatically across sessions."}
            </p>
          </div>

          <div className="space-y-4">
            {milestones.map((m) => (
              <div
                key={m.id}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-4"
              >
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-2">
                    <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono-code text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                      M{m.order}
                    </span>
                    <h3 className="text-base font-bold">{m.title[lang]}</h3>
                  </div>
                  <p className="text-sm text-[var(--text-muted)]">
                    <RichText text={m.goal[lang]} />
                  </p>
                </div>

                <ul className="space-y-1.5">
                  {m.tasks.map((task, idx) => {
                    const key = `${m.id}-t-${idx}`;
                    const checked = doneList.includes(key);
                    return (
                      <li key={key}>
                        <button
                          type="button"
                          onClick={() => toggleProjectStep(project.slug, key)}
                          className="flex w-full items-start gap-2.5 rounded-lg px-2 py-1.5 text-left text-sm transition hover:bg-[var(--surface-alt)] cursor-pointer"
                        >
                          {checked ? (
                            <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                          ) : (
                            <Square className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                          )}
                          <span className={checked ? "line-through opacity-70" : ""}>
                            <RichText text={task[lang]} />
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>

                {m.codeSkeleton && (
                  <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[#1e1e1e]">
                    <div className="flex items-center justify-between border-b border-white/10 bg-[#282828] px-3 py-1.5">
                      <span className="inline-flex items-center gap-1.5 font-mono-code text-xs text-[#eff1f6]">
                        <Code2 className="h-3.5 w-3.5 text-emerald-400" />
                        {m.codeSkeleton.filename}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(m.id, m.codeSkeleton!.code)}
                        className="inline-flex items-center gap-1 rounded bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-white transition hover:bg-white/20 cursor-pointer"
                      >
                        {copiedId === m.id ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                        {copiedId === m.id ? "Copied" : "Copy"}
                      </button>
                    </div>
                    <pre className="overflow-x-auto p-3.5 font-mono-code text-xs leading-relaxed text-[#eff1f6]">
                      {m.codeSkeleton.code}
                    </pre>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/5 px-3.5 py-2.5 text-xs">
                  <span className="inline-flex items-start gap-1.5">
                    <Target className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    <span>
                      <strong className="text-emerald-700 dark:text-emerald-300">
                        {lang === "bn" ? "ভেরিফিকেশন:" : "Verification:"}
                      </strong>{" "}
                      <RichText text={m.verification[lang]} />
                    </span>
                  </span>

                  {m.hint && (
                    <button
                      type="button"
                      onClick={() =>
                        setOpenHints((prev) => ({ ...prev, [m.id]: !prev[m.id] }))
                      }
                      className="inline-flex items-center gap-1 rounded-md border border-amber-500/35 bg-amber-500/10 px-2.5 py-1 text-[11px] font-bold text-amber-800 transition hover:bg-amber-500/20 dark:text-amber-300 cursor-pointer"
                    >
                      <Lightbulb className="h-3 w-3" />
                      {openHints[m.id]
                        ? lang === "bn"
                          ? "হিন্ট লুকাও"
                          : "Hide Hint"
                        : lang === "bn"
                          ? "হিন্ট দেখো"
                          : "Show Hint"}
                    </button>
                  )}
                </div>

                {m.hint && openHints[m.id] && (
                  <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs leading-relaxed">
                    <RichText text={m.hint[lang]} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Deliverables Checklist */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-bold">
            {lang === "bn" ? "মূল ডেলিভারেবল চেকলিস্ট" : "Core Deliverables Checklist"}
          </h2>
          <span className="font-mono-code text-xs font-bold text-emerald-600 dark:text-emerald-400">
            {project.deliverables.filter((_, i) => doneList.includes(`step-${i}`)).length}/
            {project.deliverables.length}
          </span>
        </div>

        <ul className="space-y-2">
          {project.deliverables.map((d, idx) => {
            const key = `step-${idx}`;
            const checked = doneList.includes(key);
            return (
              <li key={key}>
                <button
                  type="button"
                  onClick={() => toggleProjectStep(project.slug, key)}
                  className="flex w-full items-start gap-2.5 rounded-lg px-2 py-1.5 text-left text-sm transition hover:bg-[var(--surface-alt)] cursor-pointer"
                >
                  {checked ? (
                    <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  ) : (
                    <Square className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                  )}
                  <span className={checked ? "line-through opacity-70" : ""}>
                    <RichText text={d[lang]} />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="space-y-1.5 pt-2">
          <label
            htmlFor="project-github-url"
            className="text-xs font-semibold text-[var(--text-muted)]"
          >
            {lang === "bn"
              ? "তোমার GitHub রিপো লিংক (পাবলিক প্রোফাইলে দেখাবে)"
              : "Your GitHub Repo URL (displayed on your public profile)"}
          </label>
          <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2.5">
            <LinkIcon className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
            <input
              id="project-github-url"
              value={url}
              onChange={(e) => setProjectLink(project.slug, e.target.value)}
              placeholder="https://github.com/you/repo-name"
              className="w-full bg-transparent font-mono-code text-xs outline-none placeholder:text-[var(--text-muted)]"
            />
          </div>
        </div>
      </section>

      {/* Interview Pitch & Principal Rubric */}
      <section className="rounded-2xl border border-blue-500/30 bg-blue-500/5 p-6 space-y-4">
        <div className="inline-flex items-center gap-2 text-sm font-bold text-blue-700 dark:text-blue-300">
          <Briefcase className="h-4 w-4" />
          {lang === "bn" ? "ইন্টারভিউ পিচ ও ডিফেন্স রুব্রিক" : "Interview Pitch & Defense Rubric"}
        </div>
        <p className="text-sm leading-relaxed">
          <RichText text={project.interviewPitch[lang]} />
        </p>

        {project.rubric && project.rubric.length > 0 && (
          <ul className="space-y-1.5 border-t border-blue-500/20 pt-3 text-sm">
            {project.rubric.map((q, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-1 font-mono-code text-xs font-bold text-blue-500">
                  Q{idx + 1}.
                </span>
                <span>
                  <RichText text={q[lang]} />
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
