"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  Brain,
  CheckCircle2,
  Coffee,
  Hammer,
  RefreshCw,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { DailyMinGoal } from "@/types/content";

const MIN_GOALS: { id: DailyMinGoal; bn: string; en: string; subBn: string; subEn: string }[] = [
  {
    id: "1-bug",
    bn: "১টি বাগ ফিক্স",
    en: "1 Bug Fix",
    subBn: "যেকোনো ১টি এরর বুঝে ঠিক করো",
    subEn: "Diagnose & fix just 1 error",
  },
  {
    id: "1-function",
    bn: "১টি ফাংশন",
    en: "1 Function",
    subBn: "খালি এডিটরে নিজে ১টি ফাংশন লেখো",
    subEn: "Write 1 small function cold",
  },
  {
    id: "10-min",
    bn: "১০ মিনিট ফোকাস",
    en: "10 Min Focus",
    subBn: "১টি প্রবলেমে শান্তভাবে ১০ মিনিট থাকো",
    subEn: "Stay stuck on 1 problem for 10m",
  },
];

const IDENTITY_LINES = [
  {
    bn: "বড় প্রোগ্রামারদের সিক্রেট কোনো ম্যাজিক নয় — খারাপ কোড লিখে, আটকে গিয়ে, পরের দিন আবার ফিরে আসা।",
    en: "Great programmers don't know every answer — they get stuck, investigate, and show up again tomorrow.",
  },
  {
    bn: "অজানা প্রবলেম সামনে এলে টিউটোরিয়াল-ফ্যান মনে করার চেষ্টা করে; বিল্ডার জানে কীভাবে তদন্ত শুরু করতে হয়।",
    en: "Tutorial-watchers try to remember who solved it. Builders know how to figure it out.",
  },
  {
    bn: "আজকের টার্গেট খুব ছোট রাখো — লক্ষ্য শুধু কাল আবার ফিরে আসাটা সহজ রাখা।",
    en: "Keep today ridiculously small so coming back tomorrow feels effortless.",
  },
  {
    bn: "একই এরর ৫০ বার দেখলেই ২০ মিনিটের কাজ ২ সেকেন্ডে হয়ে যায় — এরর থেকে পালিও না।",
    en: "Seeing the same error 50 times turns 20 minutes into 2 seconds. Stay with the error.",
  },
];

export function BuilderMindsetCard() {
  const {
    lang,
    dailyMinGoal,
    setDailyMinGoal,
    implementationIntention,
    setImplementationIntention,
    restDaysUsed,
    toggleRestDayToday,
    activeRepsLog,
    microBuildsDone,
    completedLessons,
    activityLog,
    builderDayNumber,
    mounted,
  } = useApp();

  const todayKey = useMemo(() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
      d.getDate(),
    ).padStart(2, "0")}`;
  }, []);

  const isRestToday = mounted && restDaysUsed.includes(todayKey);

  const weekRestCount = useMemo(() => {
    if (!mounted) return 0;
    const cutoff = Date.now() - 7 * 86400000;
    return restDaysUsed.filter((iso) => new Date(`${iso}T00:00:00`).getTime() >= cutoff).length;
  }, [mounted, restDaysUsed]);

  const totals = useMemo(() => {
    if (!mounted) return { builds: 0, errors: 0, rebuilds: 0, variations: 0 };
    return Object.values(activeRepsLog).reduce(
      (acc, cur) => ({
        builds: acc.builds + (cur.builds ?? 0),
        errors: acc.errors + (cur.errorsDiagnosed ?? 0),
        rebuilds: acc.rebuilds + (cur.rebuilds ?? 0),
        variations: acc.variations + (cur.variations ?? 0),
      }),
      { builds: 0, errors: 0, rebuilds: 0, variations: 0 },
    );
  }, [mounted, activeRepsLog]);

  const hundredDays = useMemo(() => {
    const list: { key: string; kind: "rep" | "read" | "rest" | "empty" }[] = [];
    for (let i = 99; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
        d.getDate(),
      ).padStart(2, "0")}`;
      if (!mounted) {
        list.push({ key, kind: "empty" });
        continue;
      }
      const rep = activeRepsLog[key];
      const hasRep =
        rep && rep.builds + rep.errorsDiagnosed + rep.rebuilds + rep.variations > 0;
      if (hasRep) list.push({ key, kind: "rep" });
      else if (restDaysUsed.includes(key)) list.push({ key, kind: "rest" });
      else if ((activityLog[key] ?? 0) > 0) list.push({ key, kind: "read" });
      else list.push({ key, kind: "empty" });
    }
    return list;
  }, [mounted, activeRepsLog, restDaysUsed, activityLog]);

  const identityLine = IDENTITY_LINES[(builderDayNumber - 1) % IDENTITY_LINES.length];
  const dayCapped = Math.min(100, builderDayNumber);

  return (
    <section className="rounded-2xl border border-[var(--brand)]/35 bg-[var(--tp-cream)] p-5 shadow-[0_2px_12px_rgba(0,0,0,0.04)] sm:p-6 space-y-5">
      {/* Header: 100-Day Builder Identity */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--brand)] px-3 py-0.5 font-mono-code text-[11px] font-extrabold text-[var(--on-brand)]">
              <Sparkles className="h-3 w-3" />
              DAY {dayCapped} / 100 BUILDER
            </span>
            <span className="text-[11.5px] font-semibold text-[var(--brand)] dark:text-[var(--brand)]">
              {lang === "bn" ? "Active Reps > Passive Reading" : "Active Reps > Passive Reading"}
            </span>
          </div>
          <h2 className="text-lg font-extrabold text-[var(--text)] sm:text-xl">
            {identityLine[lang]}
          </h2>
        </div>

        <button
          type="button"
          onClick={toggleRestDayToday}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
            isRestToday
              ? "border-amber-500 bg-amber-500/15 text-amber-800 dark:text-amber-300"
              : "border-[var(--tp-table-border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-amber-500 hover:text-amber-700"
          }`}
        >
          <Coffee className="h-3.5 w-3.5" />
          <span>
            {isRestToday
              ? lang === "bn"
                ? "আজ রেস্ট ডে নেওয়া হয়েছে ✓"
                : "Rest Day Active ✓"
              : lang === "bn"
                ? `খুব ক্লান্ত? রেস্ট ডে নাও (${weekRestCount}/2 সপ্তাহে)`
                : `Tired? Rest Day Shield (${weekRestCount}/2 wk)`}
          </span>
        </button>
      </div>

      {/* Ridiculously Small Daily Minimum Selector */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-[1.2fr_1fr]">
        <div className="space-y-2">
          <div className="text-[12px] font-bold text-[var(--text)]">
            {lang === "bn"
              ? "আজকের সবচেয়ে ছোট টার্গেট (যাতে কুইট না করো):"
              : "Today's Ridiculously Small Minimum:"}
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {MIN_GOALS.map((g) => {
              const active = dailyMinGoal === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setDailyMinGoal(g.id)}
                  className={`rounded-xl border px-3 py-2.5 text-left transition cursor-pointer ${
                    active
                      ? "border-[var(--brand)] bg-[var(--brand)] text-[var(--on-brand)] shadow-xs"
                      : "border-[var(--tp-table-border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--brand)]"
                  }`}
                >
                  <div className="text-[12.5px] font-bold">{g[lang]}</div>
                  <div
                    className={`mt-0.5 text-[11px] leading-snug ${
                      active ? "text-white/90" : "text-[var(--text-muted)]"
                    }`}
                  >
                    {lang === "bn" ? g.subBn : g.subEn}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Optional Implementation Intention */}
        <div className="space-y-2">
          <label
            htmlFor="impl-intention"
            className="block text-[12px] font-bold text-[var(--text)]"
          >
            {lang === "bn"
              ? "আমার প্রতিদিনের ট্রিগার (When X → I will Y):"
              : "My Daily Trigger (When X → I will Y):"}
          </label>
          <input
            id="impl-intention"
            type="text"
            value={implementationIntention}
            onChange={(e) => setImplementationIntention(e.target.value)}
            placeholder={
              lang === "bn"
                ? "যেমন: রাতের খাবারের পর → ১টা বাগ ফিক্স / ১০ মিনিট"
                : "e.g. After morning tea → 10 min on 1 bug"
            }
            className="w-full rounded-xl border border-[var(--tp-table-border)] bg-[var(--surface)] px-3.5 py-3 text-[13px] text-[var(--text)] outline-none focus:border-[var(--brand)]"
          />
        </div>
      </div>

      {/* Active Reps vs Passive Reading Split */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
        <div className="rounded-xl border border-[var(--tp-table-border)] bg-[var(--surface)] p-3">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--text-muted)]">
            <Hammer className="h-3.5 w-3.5 text-[var(--brand)]" />
            {lang === "bn" ? "বিল্ড রেপ" : "Build Reps"}
          </div>
          <div className="mt-1 text-xl font-extrabold text-[var(--text)]">
            {totals.builds} <span className="text-[11px] font-medium text-[var(--brand)]">({microBuildsDone.length}/12)</span>
          </div>
        </div>

        <div className="rounded-xl border border-[var(--tp-table-border)] bg-[var(--surface)] p-3">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--text-muted)]">
            <ShieldAlert className="h-3.5 w-3.5 text-rose-500" />
            {lang === "bn" ? "এরর শনাক্ত" : "Errors Diagnosed"}
          </div>
          <div className="mt-1 text-xl font-extrabold text-[var(--text)]">{totals.errors}</div>
        </div>

        <div className="rounded-xl border border-[var(--tp-table-border)] bg-[var(--surface)] p-3">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--text-muted)]">
            <RefreshCw className="h-3.5 w-3.5 text-amber-500" />
            {lang === "bn" ? "না দেখে রি-বিল্ড" : "Cold Rebuilds"}
          </div>
          <div className="mt-1 text-xl font-extrabold text-[var(--text)]">{totals.rebuilds}</div>
        </div>

        <div className="rounded-xl border border-[var(--tp-table-border)] bg-[var(--surface)] p-3">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--text-muted)]">
            <Brain className="h-3.5 w-3.5 text-violet-500" />
            {lang === "bn" ? "ভেরিয়েশন টুইস্ট" : "Vary Reps"}
          </div>
          <div className="mt-1 text-xl font-extrabold text-[var(--text)]">{totals.variations}</div>
        </div>

        <div className="col-span-2 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-3 sm:col-span-1">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--text-muted)]">
            <CheckCircle2 className="h-3.5 w-3.5 text-slate-400" />
            {lang === "bn" ? "পড়া লেসন (Passive)" : "Lessons Read"}
          </div>
          <div className="mt-1 text-xl font-extrabold text-[var(--text-muted)]">
            {mounted ? completedLessons.length : 0}
          </div>
        </div>
      </div>

      {/* 100-Day Heatmap Strip */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11.5px] font-semibold text-[var(--text-muted)]">
          <span>{lang === "bn" ? "১০০-দিনের Builder Consistency ম্যাপ" : "100-Day Builder Consistency Grid"}</span>
          <div className="flex items-center gap-3 text-[11px]">
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-xs bg-[var(--brand)]" />
              {lang === "bn" ? "Active Rep" : "Active Rep"}
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-xs bg-sky-400/70" />
              {lang === "bn" ? "পড়া" : "Read"}
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-xs bg-amber-400/80" />
              {lang === "bn" ? "রেস্ট" : "Rest"}
            </span>
          </div>
        </div>
        <div className="grid grid-cols-[repeat(20,minmax(0,1fr))] gap-1 sm:grid-cols-[repeat(25,minmax(0,1fr))] lg:grid-cols-[repeat(50,minmax(0,1fr))]">
          {hundredDays.map((cell) => (
            <div
              key={cell.key}
              title={`${cell.key} · ${cell.kind}`}
              className={`h-3 rounded-[3px] ${
                cell.kind === "rep"
                  ? "bg-[var(--brand)]"
                  : cell.kind === "read"
                    ? "bg-sky-400/70"
                    : cell.kind === "rest"
                      ? "bg-amber-400/80"
                      : "bg-black/[0.06] dark:bg-white/[0.07]"
              }`}
            />
          ))}
        </div>
        <div className="pt-1 flex justify-end">
          <Link
            href="/projects?view=micro"
            className="text-xs font-bold text-[var(--brand)] hover:underline"
          >
            {lang === "bn"
              ? "আজই একটি ২০-মিনিটের Boring Starter বানাও →"
              : "Ship a 20-min Boring Starter today →"}
          </Link>
        </div>
      </div>
    </section>
  );
}
