"use client";

import React from "react";
import Link from "next/link";
import { Award, CheckCircle2, ExternalLink, Flame, ShieldCheck, FolderGit2 } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { STAGES } from "@/data/curriculum";
import { ALL_LESSONS } from "@/data/lessons";
import { EXERCISES } from "@/data/exercises";
import { PORTFOLIO_PROJECTS } from "@/data/projects";

export function ProfileClient({ username }: { username: string }) {
  const {
    lang,
    profile,
    lessonStatus,
    solvedExercises,
    mysterySolved,
    projectChecklist,
    projectLinks,
    currentStreak,
    mounted,
  } = useApp();

  const isLocalOwner = username === "guest" || username === profile.username;
  const displayName = isLocalOwner ? profile.displayName : username;
  const role = isLocalOwner ? profile.targetRole : "Systems & AI Security Learner";
  const bio = isLocalOwner ? profile.bio : "Public skill profile on LearnCS.";
  const doneLessons = mounted ? Object.values(lessonStatus).filter((v) => v === "done").length : 0;
  const verificationId = `LCS-${username.slice(0, 6).toUpperCase()}-${doneLessons}${mounted ? solvedExercises.length : 0}`;

  return (
    <div className="mx-auto w-full max-w-full px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      {/* Header Card */}
      <section className="viz-grid rounded-3xl border-2 border-emerald-500/40 bg-[var(--surface)] p-6 sm:p-8 shadow-sm space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono-code text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" /> VERIFIED ID: {verificationId}
            </span>
            <h1 className="mt-2 text-3xl font-extrabold">{displayName}</h1>
            <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">{role}</p>
            <p className="mt-2 max-w-xl text-sm text-[var(--text-muted)]">{bio}</p>
          </div>
          <button
            onClick={() => window.print()}
            className="rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-4 py-2 text-xs font-bold hover:border-emerald-500 cursor-pointer print:hidden"
          >
            {lang === "bn" ? "প্রিন্ট / PDF সেভ" : "Print / Save PDF"}
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4 font-mono-code">
          <div className="rounded-xl bg-[var(--surface-alt)] p-3 text-center">
            <div className="text-xl font-extrabold text-emerald-500">{doneLessons}/{ALL_LESSONS.length}</div>
            <div className="text-[10px] text-[var(--text-muted)] font-sans">Lessons Done</div>
          </div>
          <div className="rounded-xl bg-[var(--surface-alt)] p-3 text-center">
            <div className="text-xl font-extrabold text-amber-500">{mounted ? solvedExercises.length : 0}/{EXERCISES.length}</div>
            <div className="text-[10px] text-[var(--text-muted)] font-sans">Exercises Solved</div>
          </div>
          <div className="rounded-xl bg-[var(--surface-alt)] p-3 text-center">
            <div className="text-xl font-extrabold text-fuchsia-500">{mounted ? mysterySolved.length : 0}</div>
            <div className="text-[10px] text-[var(--text-muted)] font-sans">Mystery Triage</div>
          </div>
          <div className="rounded-xl bg-[var(--surface-alt)] p-3 text-center">
            <div className="inline-flex items-center gap-1 text-xl font-extrabold text-rose-500">
              <Flame className="h-4 w-4" /> {mounted ? currentStreak : 0}d
            </div>
            <div className="text-[10px] text-[var(--text-muted)] font-sans">Active Streak</div>
          </div>
        </div>
      </section>

      {/* Track Bars */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-4">
        <div className="flex items-center gap-2 font-bold">
          <Award className="h-5 w-5 text-emerald-500" />
          {lang === "bn" ? "ট্র্যাক অনুযায়ী দক্ষতা প্রমাণ" : "Track Mastery Breakdown"}
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {STAGES.filter((s) => s.status === "live").map((s) => {
            const done = mounted ? s.lessonSlugs.filter((slug) => lessonStatus[slug] === "done").length : 0;
            const total = s.lessonSlugs.length;
            const pct = total ? Math.round((done / total) * 100) : 0;
            return (
              <div key={s.id} className="rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-3">
                <div className="flex justify-between text-xs font-bold">
                  <span className="truncate">{s.title[lang]}</span>
                  <span className="font-mono-code text-emerald-500">{pct}%</span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[var(--border)]">
                  <div className="h-full rounded-full bg-emerald-500" style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Portfolio Projects */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-3">
        <div className="flex items-center gap-2 font-bold">
          <FolderGit2 className="h-5 w-5 text-violet-500" />
          {lang === "bn" ? "পোর্টফোলিও প্রজেক্ট ও GitHub প্রমাণ" : "Portfolio Projects"}
        </div>
        <div className="space-y-2">
          {PORTFOLIO_PROJECTS.map((p) => {
            const done = mounted ? projectChecklist[p.slug]?.length ?? 0 : 0;
            const link = mounted ? projectLinks[p.slug] : "";
            return (
              <div key={p.slug} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-4 py-3 text-xs">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className={`h-4 w-4 ${done === p.deliverables.length ? "text-emerald-500" : "text-[var(--text-muted)] opacity-40"}`} />
                  <span className="font-bold">{p.title[lang]}</span>
                  <span className="font-mono-code text-[var(--text-muted)]">({done}/{p.deliverables.length})</span>
                </div>
                {link ? (
                  <a href={link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:underline dark:text-blue-400">
                    GitHub <ExternalLink className="h-3 w-3" />
                  </a>
                ) : (
                  <Link href="/projects" className="text-[var(--text-muted)] hover:text-emerald-500">
                    {lang === "bn" ? "লিংক যোগ করো" : "Add link"}
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
