"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Cpu,
  ShieldCheck,
  Network,
  Layers,
  Code2,
  Brain,
  Lock,
  Sparkles,
  CheckCircle2,
  Server,
  ShieldAlert,
  Compass,
  Workflow,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { ROLES } from "@/data/roles";
import type { RoleItem } from "@/types/content";
import { RichText } from "./RichText";

const ACCENT_STYLES: Record<string, { badge: string; bar: string; borderHover: string; iconBg: string }> = {
  emerald: {
    badge: "border border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-200",
    bar: "bg-emerald-500",
    borderHover: "hover:border-emerald-500/70",
    iconBg: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  },
  blue: {
    badge: "border border-blue-200 bg-blue-50 text-blue-800 dark:border-blue-400/30 dark:bg-blue-500/15 dark:text-blue-200",
    bar: "bg-blue-500",
    borderHover: "hover:border-blue-500/70",
    iconBg: "bg-blue-500/15 text-blue-700 dark:text-blue-300",
  },
  cyan: {
    badge: "border border-cyan-200 bg-cyan-50 text-cyan-800 dark:border-cyan-400/30 dark:bg-cyan-500/15 dark:text-cyan-200",
    bar: "bg-cyan-500",
    borderHover: "hover:border-cyan-500/70",
    iconBg: "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300",
  },
  violet: {
    badge: "border border-violet-200 bg-violet-50 text-violet-800 dark:border-violet-400/30 dark:bg-violet-500/15 dark:text-violet-200",
    bar: "bg-violet-500",
    borderHover: "hover:border-violet-500/70",
    iconBg: "bg-violet-500/15 text-violet-700 dark:text-violet-300",
  },
  amber: {
    badge: "border border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-400/30 dark:bg-amber-500/15 dark:text-amber-200",
    bar: "bg-amber-500",
    borderHover: "hover:border-amber-500/70",
    iconBg: "bg-amber-500/15 text-amber-800 dark:text-amber-300",
  },
  rose: {
    badge: "border border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-400/30 dark:bg-rose-500/15 dark:text-rose-200",
    bar: "bg-rose-500",
    borderHover: "hover:border-rose-500/70",
    iconBg: "bg-rose-500/15 text-rose-700 dark:text-rose-300",
  },
  fuchsia: {
    badge: "border border-fuchsia-200 bg-fuchsia-50 text-fuchsia-800 dark:border-fuchsia-400/30 dark:bg-fuchsia-500/15 dark:text-fuchsia-200",
    bar: "bg-fuchsia-500",
    borderHover: "hover:border-fuchsia-500/70",
    iconBg: "bg-fuchsia-500/15 text-fuchsia-700 dark:text-fuchsia-300",
  },
  teal: {
    badge: "border border-teal-200 bg-teal-50 text-teal-800 dark:border-teal-400/30 dark:bg-teal-500/15 dark:text-teal-200",
    bar: "bg-teal-500",
    borderHover: "hover:border-teal-500/70",
    iconBg: "bg-teal-500/15 text-teal-700 dark:text-teal-300",
  },
  indigo: {
    badge: "border border-indigo-200 bg-indigo-50 text-indigo-800 dark:border-indigo-400/30 dark:bg-indigo-500/15 dark:text-indigo-200",
    bar: "bg-indigo-500",
    borderHover: "hover:border-indigo-500/70",
    iconBg: "bg-indigo-500/15 text-indigo-700 dark:text-indigo-300",
  },
  slate: {
    badge: "border border-slate-300 bg-slate-100 text-slate-800 dark:border-slate-500/40 dark:bg-slate-500/20 dark:text-slate-200",
    bar: "bg-slate-500",
    borderHover: "hover:border-slate-500/70",
    iconBg: "bg-slate-500/15 text-slate-700 dark:text-slate-300",
  },
};

const CATEGORY_BADGE_STYLES: Record<string, string> = {
  Engineering:
    "border border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-200",
  Security:
    "border border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-400/30 dark:bg-rose-500/15 dark:text-rose-200",
  Architecture:
    "border border-indigo-200 bg-indigo-50 text-indigo-800 dark:border-indigo-400/30 dark:bg-indigo-500/15 dark:text-indigo-200",
  "AI & Cloud":
    "border border-violet-200 bg-violet-50 text-violet-800 dark:border-violet-400/30 dark:bg-violet-500/15 dark:text-violet-200",
};

function getRoleIcon(icon: string) {
  const k = icon.toLowerCase();
  if (k === "shieldalert" || k.includes("sec")) return ShieldAlert;
  if (k === "compass" || k.includes("arch")) return Compass;
  if (k === "workflow" || k.includes("devsec")) return Workflow;
  if (k === "cpu" || k.includes("chip")) return Cpu;
  if (k === "shield") return ShieldCheck;
  if (k === "network" || k.includes("cloud") || k.includes("globe")) return Network;
  if (k === "layers") return Layers;
  if (k === "brain" || k.includes("ai") || k.includes("ml")) return Brain;
  if (k === "lock") return Lock;
  if (k === "server" || k.includes("dotnet") || k.includes("backend")) return Server;
  if (k === "code2" || k.includes("full")) return Code2;
  return Briefcase;
}

function getRoleLessonSlugs(role: RoleItem): string[] {
  const set = new Set<string>();
  role.levels.forEach((lvl) => {
    lvl.items.forEach((it) => {
      if (it.lessonSlug) set.add(it.lessonSlug);
    });
  });
  return Array.from(set);
}

const CATEGORIES = ["All", "Engineering", "Security", "Architecture", "AI & Cloud"] as const;

export function RolesClient() {
  const { lang, lessonStatus, mounted } = useApp();
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [statusFilter, setStatusFilter] = useState<"all" | "live" | "planned">("all");

  const filtered = ROLES.filter((r) => {
    if (category !== "All" && r.category !== category) return false;
    if (statusFilter !== "all" && r.status !== statusFilter) return false;
    return true;
  });

  const liveCount = ROLES.filter((r) => r.status === "live").length;
  const plannedCount = ROLES.filter((r) => r.status === "planned").length;

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-8">
      <header className="space-y-3 border-b border-[var(--border)] pb-6">
        <span className="inline-flex items-center gap-1.5 font-mono-code text-xs font-bold text-emerald-700 dark:text-emerald-400">
          <Briefcase className="h-3.5 w-3.5" />
          {lang === "bn" ? "জব-রোল ভিত্তিক রোডম্যাপ" : "CAREER PATH ROADMAPS"}
        </span>
        <h1 className="text-3xl font-extrabold text-[var(--text)] sm:text-4xl">
          {lang === "bn"
            ? `${liveCount}টি লাইভ + ${plannedCount}টি আসন্ন টেক ক্যারিয়ার রোডম্যাপ`
            : `${liveCount} Live + ${plannedCount} Planned Tech Career Roadmaps`}
        </h1>
        <p className="max-w-3xl text-sm text-[var(--text-muted)]">
          <RichText
            text={
              lang === "bn"
                ? "যেকোনো একটি জব রোল বেছে নাও — জুনিয়র থেকে স্টাফ/আর্কিটেক্ট লেভেল পর্যন্ত প্রতিটি লেসন, প্রজেক্ট এবং অগ্রগতি ট্র্যাক করো। যেকোনো লেসনের স্ট্যাটাস সব রোলে একসাথে সিঙ্ক হয়!"
                : "Pick a target career role and follow a structured **Junior → Mid → Senior → Staff/Architect** path. Lesson completion syncs automatically across every role!"
            }
          />
        </p>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Role categories">
            {CATEGORIES.map((cat) => {
              const selected = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setCategory(cat)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                    selected
                      ? "border-emerald-700 bg-emerald-700 text-white shadow-sm dark:border-emerald-400/50 dark:bg-emerald-500/20 dark:text-emerald-200"
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-emerald-500/70 hover:bg-[var(--surface-alt)]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div
            className="flex items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-1"
            role="group"
            aria-label="Role status filter"
          >
            {(["all", "live", "planned"] as const).map((st) => {
              const selected = statusFilter === st;
              return (
                <button
                  key={st}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setStatusFilter(st)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-bold capitalize transition cursor-pointer ${
                    selected
                      ? "bg-[var(--surface)] text-emerald-700 shadow-sm ring-1 ring-[var(--border)] dark:text-emerald-300"
                      : "text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {st === "all"
                    ? lang === "bn" ? "সব" : "All"
                    : st === "live"
                    ? lang === "bn" ? "লাইভ" : "Live"
                    : lang === "bn" ? "শীঘ্রই" : "Planned"}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((role) => {
          const style = ACCENT_STYLES[role.accent] ?? ACCENT_STYLES.emerald;
          const categoryBadge = CATEGORY_BADGE_STYLES[role.category] ?? style.badge;
          const Icon = getRoleIcon(role.icon);
          const slugs = getRoleLessonSlugs(role);
          const doneCount = mounted ? slugs.filter((s) => lessonStatus[s] === "done").length : 0;
          const learningCount = mounted ? slugs.filter((s) => lessonStatus[s] === "learning").length : 0;
          const pct = slugs.length > 0 ? Math.round((doneCount / slugs.length) * 100) : 0;
          const isLive = role.status === "live";

          const cardBody = (
            <div
              className={`group flex h-full flex-col justify-between rounded-2xl border bg-[var(--surface)] p-5 shadow-sm transition ${
                isLive
                  ? `border-[var(--border)] hover:-translate-y-0.5 ${style.borderHover}`
                  : "border-dashed border-[var(--border)] opacity-90"
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${style.iconBg}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${categoryBadge}`}>
                      {role.category}
                    </span>
                    {isLive ? (
                      <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono-code text-[10px] font-bold text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-500/20 dark:text-emerald-200">
                        LIVE
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-0.5 rounded-full border border-amber-300 bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-900 dark:border-amber-400/35 dark:bg-amber-500/20 dark:text-amber-200">
                        <Sparkles className="h-2.5 w-2.5" /> {lang === "bn" ? "শীঘ্রই" : "SOON"}
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <h2 className="text-lg font-extrabold leading-snug text-[var(--text)] transition group-hover:text-emerald-700 dark:group-hover:text-emerald-400">
                    {role.title[lang]}
                  </h2>
                  <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-[var(--text-muted)]">
                    <RichText text={role.tagline[lang]} />
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-2 border-t border-[var(--border)] pt-3">
                {isLive ? (
                  <>
                    <div className="flex items-center justify-between text-[11px] font-semibold">
                      <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                        {doneCount}/{slugs.length} {lang === "bn" ? "লেসন" : "lessons"}
                        {learningCount > 0 && (
                          <span className="text-amber-800 dark:text-amber-300">
                            · {learningCount} {lang === "bn" ? "চলছে" : "active"}
                          </span>
                        )}
                      </span>
                      <span className="font-mono-code text-emerald-700 dark:text-emerald-400">{pct}%</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-[var(--surface-alt)] ring-1 ring-inset ring-[var(--border)]">
                      <div className={`h-full rounded-full ${style.bar} transition-all duration-300`} style={{ width: `${pct}%` }} />
                    </div>
                    <div className="flex items-center justify-between pt-1 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                      <span>{role.levels.length} {lang === "bn" ? "লেভেল" : "levels"}</span>
                      <span className="inline-flex items-center gap-1 transition-transform group-hover:translate-x-0.5">
                        {lang === "bn" ? "রোডম্যাপ খোলো" : "Open Roadmap"} <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="text-[11px] font-medium text-[var(--text-muted)]">
                    {lang === "bn"
                      ? "পরবর্তী ভার্সনে এই রোলটির পূর্ণাঙ্গ লেসন ও ল্যাব যুক্ত হবে।"
                      : "Full level-by-level curriculum and labs planned for an upcoming release."}
                  </div>
                )}
              </div>
            </div>
          );

          return isLive ? (
            <Link key={role.slug} href={`/roles/${role.slug}`} className="block h-full">
              {cardBody}
            </Link>
          ) : (
            <div key={role.slug} className="h-full">
              {cardBody}
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-2xl border border-dashed border-[var(--border)] p-10 text-center text-sm text-[var(--text-muted)]">
          {lang === "bn" ? "এই ফিল্টারে কোনো রোল পাওয়া যায়নি।" : "No roles match the selected filters."}
        </div>
      )}
    </div>
  );
}
