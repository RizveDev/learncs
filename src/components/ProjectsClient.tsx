"use client";

import React from "react";
import { CheckSquare, Square, Clock, Shield, Briefcase, Link as LinkIcon } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { PORTFOLIO_PROJECTS } from "@/data/projects";
import { RichText } from "./RichText";

export function ProjectsClient() {
  const { lang, projectChecklist, projectLinks, toggleProjectStep, setProjectLink, mounted } = useApp();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8 space-y-8">
      <header className="space-y-2 border-b border-[var(--border)] pb-6">
        <span className="font-mono-code text-xs font-bold text-violet-600 dark:text-violet-400">
          HIRE-WITHOUT-EXPERIENCE PORTFOLIO
        </span>
        <h1 className="text-3xl font-extrabold sm:text-4xl">
          {lang === "bn" ? "জব-রেডি পোর্টফোলিও প্রজেক্ট ব্লুপ্রিন্ট" : "Job-Ready Portfolio Blueprints"}
        </h1>
        <p className="max-w-3xl text-sm text-[var(--text-muted)]">
          <RichText text={lang === "bn"
            ? `চাকরির অভিজ্ঞতা না থাকলেও নিয়োগকর্তারা **বাস্তব প্রমাণ** খোঁজে! নিচের ${PORTFOLIO_PROJECTS.length}টি প্রজেক্ট বানিয়ে তোমার GitHub লিংক যুক্ত করো — সেটি তোমার পাবলিক প্রোফাইলে (\`/u/username\`) স্বয়ংক্রিয়ভাবে দেখাবে!`
            : `Employers hire proof, not buzzwords. Build these ${PORTFOLIO_PROJECTS.length} portfolio labs, attach your GitHub URLs, and showcase them on your public \`/u/username\` profile.`} />
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        {PORTFOLIO_PROJECTS.map((proj) => {
          const doneList = mounted ? projectChecklist[proj.slug] ?? [] : [];
          const pct = Math.round((doneList.length / proj.deliverables.length) * 100);
          const url = mounted ? projectLinks[proj.slug] ?? "" : "";

          return (
            <section key={proj.slug} className="flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                    proj.tier === "Apprentice"
                      ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                      : proj.tier === "Practitioner"
                      ? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                      : "bg-rose-500/15 text-rose-700 dark:text-rose-300"
                  }`}>
                    {proj.tier}
                  </span>
                  {proj.owaspTags?.map((tag) => (
                    <span key={tag} className="inline-flex items-center gap-0.5 rounded bg-fuchsia-500/15 px-1.5 py-0.5 font-mono-code text-[9px] font-bold text-fuchsia-700 dark:text-fuchsia-300">
                      <Shield className="h-2.5 w-2.5" /> {tag}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
                  <Clock className="h-3.5 w-3.5" /> {proj.estimatedHours}
                </span>
              </div>

              <div>
                <h2 className="text-lg font-extrabold">{proj.title[lang]}</h2>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                  <RichText text={proj.tagline[lang]} />
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {proj.skills.map((s) => (
                  <span key={s} className="rounded-md border border-[var(--border)] bg-[var(--surface-alt)] px-2 py-0.5 font-mono-code text-[10px] font-semibold">
                    {s}
                  </span>
                ))}
              </div>

              {/* Progress bar */}
              <div>
                <div className="flex justify-between text-[11px] font-bold">
                  <span>{lang === "bn" ? "ডেলিভারেবল চেকলিস্ট" : "Deliverables"}</span>
                  <span className="font-mono-code text-emerald-600 dark:text-emerald-400">{doneList.length}/{proj.deliverables.length} ({pct}%)</span>
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[var(--surface-alt)]">
                  <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${pct}%` }} />
                </div>
              </div>

              <ul className="space-y-2">
                {proj.deliverables.map((d, idx) => {
                  const key = `step-${idx}`;
                  const checked = doneList.includes(key);
                  return (
                    <li key={key}>
                      <button
                        onClick={() => toggleProjectStep(proj.slug, key)}
                        className="flex w-full items-start gap-2.5 rounded-lg px-2 py-1.5 text-left text-xs transition hover:bg-[var(--surface-alt)] cursor-pointer"
                      >
                        {checked ? (
                          <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        ) : (
                          <Square className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                        )}
                        <span className={checked ? "line-through opacity-70" : ""}><RichText text={d[lang]} /></span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="rounded-xl border border-blue-500/30 bg-blue-500/5 p-3 text-xs leading-relaxed">
                <span className="inline-flex items-center gap-1 font-bold text-blue-600 dark:text-blue-400">
                  <Briefcase className="h-3.5 w-3.5" /> {lang === "bn" ? "ইন্টারভিউ পিচ:" : "Interview Pitch:"}
                </span>{" "}
                <RichText text={proj.interviewPitch[lang]} />
              </div>

              <div className="mt-auto flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2">
                <LinkIcon className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
                <input
                  value={url}
                  onChange={(e) => setProjectLink(proj.slug, e.target.value)}
                  placeholder="https://github.com/you/repo-name"
                  className="w-full bg-transparent font-mono-code text-xs outline-none placeholder:text-[var(--text-muted)]"
                />
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
