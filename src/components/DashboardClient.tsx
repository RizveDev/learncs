"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  Flame,
  Trophy,
  BookOpen,
  FolderGit2,
  Shuffle,
  Download,
  Upload,
  UserCircle2,
  ArrowRight,
  CloudOff,
  CheckCircle2,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { ALL_LESSONS } from "@/data/lessons";
import { EXERCISES } from "@/data/exercises";
import { PORTFOLIO_PROJECTS } from "@/data/projects";
import { RichText } from "./RichText";

export function DashboardClient() {
  const {
    lang,
    completedLessons,
    solvedExercises,
    mysterySolved,
    projectChecklist,
    activityLog,
    currentStreak,
    bestStreak,
    profile,
    user,
    authEnabled,
    exportProgressJson,
    importProgressJson,
    mounted,
  } = useApp();

  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState("");

  const tiers = ["Apprentice", "Practitioner", "Expert"] as const;
  const tierStats = tiers.map((t) => {
    const total = EXERCISES.filter((e) => e.tier === t).length;
    const solved = mounted ? EXERCISES.filter((e) => e.tier === t && solvedExercises.includes(e.id)).length : 0;
    return { tier: t, total, solved };
  });

  const completedProjects = mounted
    ? PORTFOLIO_PROJECTS.filter((p) => (projectChecklist[p.slug]?.length ?? 0) >= p.deliverables.length).length
    : 0;

  const nextLesson = ALL_LESSONS.find((l) => !completedLessons.includes(l.slug)) ?? ALL_LESSONS[0];
  const overallPct = EXERCISES.length > 0 ? Math.round((solvedExercises.length / EXERCISES.length) * 100) : 0;
  const ringCirc = 2 * Math.PI * 50;
  const ringDash = mounted ? (overallPct / 100) * ringCirc : 0;

  // Build last 42 days (6 weeks) heatmap
  const days = Array.from({ length: 42 }).map((_, idx) => {
    const d = new Date();
    d.setDate(d.getDate() - (41 - idx));
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    return { key, count: mounted ? activityLog[key] ?? 0 : 0 };
  });

  const handleExport = () => {
    const blob = new Blob([exportProgressJson()], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `syslearn-progress-${profile.username}.json`;
    a.click();
    setMsg(lang === "bn" ? "ব্যাকআপ ডাউনলোড হয়েছে!" : "Backup downloaded!");
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    f.text().then((raw) => {
      const ok = importProgressJson(raw);
      setMsg(ok ? (lang === "bn" ? "প্রগ্রেস রিস্টোর সফল!" : "Progress restored!") : (lang === "bn" ? "ভুল JSON ফাইল।" : "Invalid JSON file."));
    });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8 space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-6">
        <div>
          <span className="font-mono-code text-xs font-bold text-emerald-600 dark:text-emerald-400">
            LEARNER DASHBOARD
          </span>
          <h1 className="mt-1 text-3xl font-extrabold">
            {lang === "bn" ? `স্বাগতম, ${profile.displayName}` : `Welcome, ${profile.displayName}`}
          </h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">{profile.targetRole}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link href={`/u/${profile.username}`} className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-bold hover:border-emerald-500">
            <UserCircle2 className="h-4 w-4 text-emerald-500" />
            {lang === "bn" ? "পাবলিক প্রোফাইল দেখো" : "Public Skill Profile"}
          </Link>
          <Link href="/practice?mode=mystery" className="inline-flex items-center gap-1.5 rounded-xl bg-fuchsia-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-fuchsia-700">
            <Shuffle className="h-4 w-4" />
            {lang === "bn" ? "Mystery Challenge" : "Mystery Challenge"}
          </Link>
        </div>
      </div>

      {/* Sync Banner */}
      {!user && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-xs sm:text-sm">
          <div className="flex items-center gap-2.5">
            <CloudOff className="h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
            <span>
              <RichText text={authEnabled
                ? lang === "bn" ? "তুমি Guest মোডে আছো। সব ডিভাইসে প্রগ্রেস সেভ রাখতে সাইন ইন করো!" : "Running in Guest Mode. Sign in to sync across devices!"
                : lang === "bn" ? "Guest Mode সক্রিয় (localStorage)। চাইলে নিচে JSON ব্যাকআপ নাও বা Supabase `.env` বসিয়ে ক্লাউড অ্যাকাউন্ট চালু করো।" : "Guest Mode active (localStorage). Export JSON anytime or configure Supabase `.env` for cloud sync."} />
            </span>
          </div>
          <Link href="/auth" className="rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-bold text-white">
            {lang === "bn" ? "অ্যাকাউন্ট / সিঙ্ক" : "Account & Sync"}
          </Link>
        </div>
      )}

      {/* Top KPI Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: BookOpen, color: "text-emerald-500", label: { bn: "সম্পন্ন লেসন", en: "Lessons Done" }, val: `${mounted ? completedLessons.length : 0} / ${ALL_LESSONS.length}` },
          { icon: Trophy, color: "text-amber-500", label: { bn: "সমাধানকৃত এক্সারসাইজ", en: "Exercises Solved" }, val: `${mounted ? solvedExercises.length : 0} / ${EXERCISES.length}` },
          { icon: Flame, color: "text-rose-500", label: { bn: "বর্তমান / সেরা স্ট্রিক", en: "Current / Best Streak" }, val: `${mounted ? currentStreak : 0}d / ${mounted ? bestStreak : 0}d` },
          { icon: FolderGit2, color: "text-violet-500", label: { bn: "পোর্টফোলিও প্রজেক্ট", en: "Projects Completed" }, val: `${completedProjects} / ${PORTFOLIO_PROJECTS.length}` },
        ].map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <div key={i} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[var(--text-muted)]">{kpi.label[lang]}</span>
                <Icon className={`h-5 w-5 ${kpi.color}`} />
              </div>
              <div className="mt-2 font-mono-code text-2xl font-extrabold">{kpi.val}</div>
            </div>
          );
        })}
      </div>

      {/* Radial Progress Ring + Streak Calendar */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm">
          <h2 className="text-lg font-bold">{lang === "bn" ? "এক্সারসাইজ প্রগ্রেস (টায়ার অনুযায়ী)" : "Exercise Progress by Tier"}</h2>
          <div className="mt-5 flex flex-wrap items-center gap-6">
            <svg width="128" height="128" viewBox="0 0 128 128" className="shrink-0">
              <circle cx="64" cy="64" r="50" fill="none" stroke="currentColor" strokeWidth="12" className="text-[var(--surface-alt)]" />
              <circle
                cx="64"
                cy="64"
                r="50"
                fill="none"
                stroke="#10b981"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={`${ringDash} ${ringCirc}`}
                transform="rotate(-90 64 64)"
              />
              <text x="64" y="62" textAnchor="middle" className="fill-current font-mono-code text-2xl font-extrabold">
                {mounted ? overallPct : 0}%
              </text>
              <text x="64" y="80" textAnchor="middle" className="fill-slate-400 text-[10px] font-bold">
                SOLVED
              </text>
            </svg>

            <div className="flex-1 space-y-3 min-w-[200px]">
              {tierStats.map((ts) => {
                const color = ts.tier === "Apprentice" ? "bg-emerald-500" : ts.tier === "Practitioner" ? "bg-amber-500" : "bg-rose-500";
                const p = ts.total ? Math.round((ts.solved / ts.total) * 100) : 0;
                return (
                  <div key={ts.tier}>
                    <div className="flex justify-between text-xs font-bold">
                      <span>{ts.tier}</span>
                      <span className="font-mono-code text-[var(--text-muted)]">{ts.solved}/{ts.total}</span>
                    </div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-[var(--surface-alt)]">
                      <div className={`h-full rounded-full ${color}`} style={{ width: `${p}%` }} />
                    </div>
                  </div>
                );
              })}
              <div className="pt-1 text-xs font-semibold text-fuchsia-600 dark:text-fuchsia-400">
                Mystery Triage Solved: {mounted ? mysterySolved.length : 0}
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-bold">{lang === "bn" ? "ডেইলি স্ট্রিক ক্যালেন্ডার (৪২ দিন)" : "Daily Activity Heatmap (42 Days)"}</h2>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              {lang === "bn" ? "প্রতিদিন অন্তত ১টি লেসন বা এক্সারসাইজ করে স্ট্রিক ধরে রাখো!" : "Complete one lesson or exercise a day to keep your streak alive."}
            </p>
            <div className="mt-4 grid grid-cols-14 gap-1.5">
              {days.map((d) => (
                <div
                  key={d.key}
                  title={`${d.key}: ${d.count} actions`}
                  className={`aspect-square rounded-sm transition ${
                    d.count === 0
                      ? "bg-[var(--surface-alt)]"
                      : d.count === 1
                      ? "bg-emerald-500/40"
                      : d.count < 4
                      ? "bg-emerald-500/75"
                      : "bg-emerald-500"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-4">
            <div className="flex gap-2">
              <button onClick={handleExport} className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-1.5 text-xs font-bold cursor-pointer">
                <Download className="h-3.5 w-3.5" /> Export JSON
              </button>
              <button onClick={() => fileRef.current?.click()} className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-1.5 text-xs font-bold cursor-pointer">
                <Upload className="h-3.5 w-3.5" /> Import JSON
              </button>
              <input ref={fileRef} type="file" accept=".json" onChange={handleImport} className="hidden" />
            </div>
            {msg && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-500">
                <CheckCircle2 className="h-3.5 w-3.5" /> {msg}
              </span>
            )}
          </div>
        </section>
      </div>

      {/* Continue Learning */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-6">
        <div>
          <span className="font-mono-code text-xs font-bold text-emerald-700 dark:text-emerald-300">
            {lang === "bn" ? "এখান থেকে চালিয়ে যাও" : "CONTINUE LEARNING"}
          </span>
          <h3 className="mt-1 text-xl font-extrabold">{nextLesson.title[lang]}</h3>
          <p className="mt-1 text-xs text-[var(--text-muted)]">{nextLesson.summary[lang]}</p>
        </div>
        <Link href={`/lessons/${nextLesson.slug}`} className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700">
          {lang === "bn" ? "চালিয়ে যাও" : "Resume Lesson"} <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}
