"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  FolderGit2,
  Search,
  Shield,
  X,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { PORTFOLIO_PROJECTS } from "@/data/projects";
import type { ProjectLevel } from "@/types/content";
import { RichText } from "./RichText";

const LEVELS: (ProjectLevel | "All")[] = ["All", "Beginner", "Intermediate", "Advanced", "Staff+"];

const LEVEL_BADGE_CLS: Record<string, string> = {
  Beginner: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  Intermediate: "bg-sky-500/15 text-sky-700 dark:text-sky-300",
  Advanced: "bg-amber-500/15 text-amber-800 dark:text-amber-300",
  "Staff+": "bg-rose-500/15 text-rose-700 dark:text-rose-300",
};

export function ProjectsClient() {
  const { lang, projectChecklist, projectLinks, mounted } = useApp();
  const [levelFilter, setLevelFilter] = useState<ProjectLevel | "All">("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PORTFOLIO_PROJECTS.filter((p) => {
      const lvl = p.level ?? (p.tier === "Apprentice" ? "Beginner" : p.tier === "Practitioner" ? "Intermediate" : "Advanced");
      if (levelFilter !== "All" && lvl !== levelFilter) return false;
      if (q) {
        const hay = [p.slug, p.title.bn, p.title.en, p.tagline.bn, p.tagline.en, ...p.skills, ...(p.roleSlugs ?? [])]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [levelFilter, query]);

  return (
    <div className="mx-auto max-w-[1360px] space-y-8 px-4 py-8 sm:px-8">
      <header className="space-y-4 border-b border-[var(--border)] pb-6">
        <span className="inline-flex items-center gap-1.5 font-mono-code text-xs font-bold text-violet-600 dark:text-violet-400">
          <FolderGit2 className="h-3.5 w-3.5" />
          GUIDED REAL-WORLD PROJECT WORKSPACES
        </span>
        <h1 className="text-3xl font-bold sm:text-4xl">
          {lang === "bn"
            ? `${PORTFOLIO_PROJECTS.length}টি গাইডেড রিয়েল-ওয়ার্ল্ড প্রজেক্ট`
            : `${PORTFOLIO_PROJECTS.length} Guided Real-World Projects`}
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-[15.5px]">
          <RichText
            text={
              lang === "bn"
                ? "প্রতিটি প্রজেক্টে আছে আলাদা **Interactive Workspace** — মাইলস্টোন-বাই-মাইলস্টোন গাইড, আর্কিটেকচার ব্লুপ্রিন্ট, কোড স্কেলেটন, হিন্ট ও ইন্টারভিউ ডিফেন্স রুব্রিক। বানিয়ে GitHub লিংক যুক্ত করো!"
                : "Every project opens a full **Interactive Guided Workspace** with milestone checklists, architecture blueprints, code skeletons, progressive hints & interview defense rubrics."
            }
          />
        </p>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={lang === "bn" ? "প্রজেক্ট বা স্কিল খুঁজো..." : "Search projects or tech..."}
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] py-2 pl-10 pr-9 text-sm outline-none focus:border-emerald-500"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {LEVELS.map((lvl) => {
              const active = levelFilter === lvl;
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevelFilter(lvl)}
                  className={`rounded-full border px-3.5 py-1 text-xs font-bold transition cursor-pointer ${
                    active
                      ? "border-emerald-600 bg-emerald-600 text-white"
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-emerald-500/60"
                  }`}
                >
                  {lvl}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((proj) => {
          const doneList = mounted ? projectChecklist[proj.slug] ?? [] : [];
          const totalItems =
            proj.deliverables.length +
            (proj.milestones?.reduce((s, m) => s + m.tasks.length, 0) ?? 0);
          const pct = totalItems > 0 ? Math.min(100, Math.round((doneList.length / totalItems) * 100)) : 0;
          const level = proj.level ?? (proj.tier === "Apprentice" ? "Beginner" : proj.tier === "Practitioner" ? "Intermediate" : "Advanced");
          const hasLink = mounted && Boolean(projectLinks[proj.slug]);

          return (
            <Link
              key={proj.slug}
              href={`/projects/${proj.slug}`}
              className="group flex h-full flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition hover:-translate-y-0.5 hover:border-emerald-500/60"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-bold ${LEVEL_BADGE_CLS[level] ?? LEVEL_BADGE_CLS.Intermediate}`}>
                      {level}
                    </span>
                    {proj.owaspTags?.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-0.5 rounded bg-fuchsia-500/15 px-1.5 py-0.5 font-mono-code text-[9.5px] font-bold text-fuchsia-700 dark:text-fuchsia-300"
                      >
                        <Shield className="h-2.5 w-2.5" /> {tag}
                      </span>
                    ))}
                    {hasLink && (
                      <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                        GitHub ✓
                      </span>
                    )}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
                    <Clock className="h-3.5 w-3.5" /> {proj.estimatedHours}
                  </span>
                </div>

                <div>
                  <h2 className="text-base font-bold leading-snug group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                    {proj.title[lang]}
                  </h2>
                  <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-[var(--text-muted)]">
                    <RichText text={proj.tagline[lang]} />
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {proj.skills.slice(0, 4).map((s) => (
                    <span
                      key={s}
                      className="rounded-md border border-[var(--border)] bg-[var(--surface-alt)] px-2 py-0.5 font-mono-code text-[10.5px] font-medium text-[var(--text-muted)]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 space-y-2 border-t border-[var(--border)] pt-3.5">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="font-mono-code text-[var(--text-muted)]">
                    {doneList.length}/{totalItems} ({pct}%)
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-emerald-600 dark:text-emerald-400">
                    {lang === "bn" ? "ওয়ার্কস্পেস" : "Open Guide"}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-[var(--surface-alt)]">
                  <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${pct}%` }} />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
