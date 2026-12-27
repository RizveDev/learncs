"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Brain,
  CheckCircle2,
  Clock,
  Code2,
  Compass,
  Cpu,
  FlaskConical,
  FolderGit2,
  Globe2,
  Layers,
  LayoutDashboard,
  Network,
  Scale,
  Server,
  ShieldAlert,
  Sparkles,
  Workflow,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { ALL_LESSONS } from "@/data/lessons";
import { EXERCISES } from "@/data/exercises";
import { PORTFOLIO_PROJECTS } from "@/data/projects";
import { ROLES } from "@/data/roles";
import {
  COURSES,
  formatCourseDuration,
  getCourseLessonSlugs,
  getCourseStats,
} from "@/data/courses";
import type { RoleItem } from "@/types/content";
import { RichText } from "./RichText";
import { HeroSideDecor, PageSideRails } from "./HomeSideDecor";

const ROLE_ACCENT: Record<string, { iconBg: string; bar: string; hover: string }> = {
  violet: { iconBg: "bg-violet-500/15 text-violet-600 dark:text-violet-400", bar: "bg-violet-500", hover: "hover:border-violet-500/70" },
  emerald: { iconBg: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400", bar: "bg-emerald-500", hover: "hover:border-emerald-500/70" },
  rose: { iconBg: "bg-rose-500/15 text-rose-600 dark:text-rose-400", bar: "bg-rose-500", hover: "hover:border-rose-500/70" },
  cyan: { iconBg: "bg-cyan-500/15 text-cyan-600 dark:text-cyan-400", bar: "bg-cyan-500", hover: "hover:border-cyan-500/70" },
  amber: { iconBg: "bg-amber-500/15 text-amber-600 dark:text-amber-400", bar: "bg-amber-500", hover: "hover:border-amber-500/70" },
  blue: { iconBg: "bg-blue-500/15 text-blue-600 dark:text-blue-400", bar: "bg-blue-500", hover: "hover:border-blue-500/70" },
  fuchsia: { iconBg: "bg-fuchsia-500/15 text-fuchsia-600 dark:text-fuchsia-400", bar: "bg-fuchsia-500", hover: "hover:border-fuchsia-500/70" },
  slate: { iconBg: "bg-slate-500/15 text-slate-600 dark:text-slate-400", bar: "bg-slate-500", hover: "hover:border-slate-500/70" },
};

const TOPIC_ACCENT: Record<string, { badge: string; hover: string; dot: string; bar: string }> = {
  violet: { badge: "bg-violet-500/15 text-violet-700 dark:text-violet-300", hover: "hover:border-violet-500/70", dot: "bg-violet-500", bar: "bg-violet-500" },
  emerald: { badge: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300", hover: "hover:border-emerald-500/70", dot: "bg-emerald-500", bar: "bg-emerald-500" },
  amber: { badge: "bg-amber-500/15 text-amber-700 dark:text-amber-300", hover: "hover:border-amber-500/70", dot: "bg-amber-500", bar: "bg-amber-500" },
  blue: { badge: "bg-blue-500/15 text-blue-700 dark:text-blue-300", hover: "hover:border-blue-500/70", dot: "bg-blue-500", bar: "bg-blue-500" },
  teal: { badge: "bg-teal-500/15 text-teal-700 dark:text-teal-300", hover: "hover:border-teal-500/70", dot: "bg-teal-500", bar: "bg-teal-500" },
  cyan: { badge: "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300", hover: "hover:border-cyan-500/70", dot: "bg-cyan-500", bar: "bg-cyan-500" },
  indigo: { badge: "bg-indigo-500/15 text-indigo-700 dark:text-indigo-300", hover: "hover:border-indigo-500/70", dot: "bg-indigo-500", bar: "bg-indigo-500" },
  sky: { badge: "bg-sky-500/15 text-sky-700 dark:text-sky-300", hover: "hover:border-sky-500/70", dot: "bg-sky-500", bar: "bg-sky-500" },
  slate: { badge: "bg-slate-500/15 text-slate-700 dark:text-slate-300", hover: "hover:border-slate-500/70", dot: "bg-slate-500", bar: "bg-slate-500" },
  rose: { badge: "bg-rose-500/15 text-rose-700 dark:text-rose-300", hover: "hover:border-rose-500/70", dot: "bg-rose-500", bar: "bg-rose-500" },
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

function uniqueLessonSlugs(role: RoleItem): string[] {
  const s = new Set<string>();
  role.levels.forEach((l) => l.items.forEach((it) => { if (it.lessonSlug) s.add(it.lessonSlug); }));
  return Array.from(s);
}

export function HomeClient() {
  const { lang, lessonStatus, mounted } = useApp();
  const liveRoles = ROLES.filter((r) => r.status === "live").length;
  const plannedRoles = ROLES.filter((r) => r.status === "planned").length;

  return (
    <div className="relative overflow-x-clip space-y-16 pb-20">
      {/* Universal Hero */}
      <section className="relative overflow-x-clip viz-grid border-b border-[var(--border)] bg-gradient-to-b from-emerald-500/6 via-transparent to-transparent">
        <HeroSideDecor />
        <div className="relative z-10 mx-auto max-w-6xl px-4 py-14 sm:px-8 sm:py-20 text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300"
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            {lang === "bn"
              ? `ইন্টারেক্টিভ CS ও সিস্টেমস প্ল্যাটফর্ম · ${COURSES.length}টি কোর্স · ${ALL_LESSONS.length}টি লেসন`
              : `Interactive CS & Systems Platform · ${COURSES.length} Courses · ${ALL_LESSONS.length} Lessons`}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mx-auto max-w-4xl text-balance text-3xl font-extrabold tracking-tight sm:text-5xl leading-[1.18]"
          >
            {lang === "bn" ? (
              <>
                তোমার পছন্দের টেক ক্যারিয়ার বেছে নাও —{" "}
                <span className="bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
                  অথবা নিজের মতো করে যেকোনো ভাষা ও টপিক শেখো
                </span>
              </>
            ) : (
              <>
                Pick your tech career path —{" "}
                <span className="bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
                  or master any language &amp; topic freely
                </span>
              </>
            )}
          </motion.h1>

          <p className="mx-auto max-w-[58ch] text-balance text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            {lang === "bn"
              ? "বাইট ও পয়েন্টার থেকে .NET API, SQL টিউনিং, Big-O/গ্রাফ, সিস্টেম আর্কিটেকচার এবং AI সিকিউরিটি — ইন্টার‍্যাক্টিভ ভিজ্যুয়ালাইজার ও C/Rust/C# কোডসহ বাংলা ও English-এ!"
              : "From bare bytes and pointers to .NET APIs, SQL tuning, Big-O/Graphs, System Architecture, and AI Security — with interactive visualizers and C/Rust/C# code side by side."}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/roles"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/25 transition hover:bg-emerald-700"
            >
              <Briefcase className="h-4 w-4" />
              {lang === "bn" ? "জব রোল রোডম্যাপ" : "Explore Roles"} <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-bold text-[var(--text)] shadow-sm transition hover:border-emerald-500/70 hover:bg-[var(--surface-alt)]"
            >
              <BookOpen className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              {lang === "bn" ? "কোর্স ক্যাটালগ দেখো" : "Explore Courses"}
            </Link>
            <Link
              href="/practice"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-bold text-[var(--text)] shadow-sm transition hover:border-teal-500/70 hover:bg-[var(--surface-alt)]"
            >
              <FlaskConical className="h-4 w-4 text-teal-600 dark:text-teal-400" />
              {lang === "bn" ? "প্র্যাকটিস ল্যাব" : "Practice Lab"}
            </Link>
          </div>
        </div>
      </section>

      {/* Main Homepage Sections with Flanking Tech & Coding Side Rails */}
      <div className="relative space-y-16">
        <PageSideRails />

        {/* Primary Section 1: Job Role Roadmaps */}
        <section className="relative z-10 mx-auto max-w-6xl px-4 sm:px-8 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono-code text-xs font-bold text-emerald-600 dark:text-emerald-400">
              <Briefcase className="h-4 w-4" />
              {lang === "bn" ? "সেকশন ১ · ক্যারিয়ার পাথ" : "SECTION 1 · CAREER PATHS"}
            </div>
            <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl">
              {lang === "bn"
                ? `জব রোল রোডম্যাপ (${liveRoles}টি লাইভ + ${plannedRoles}টি আসছে)`
                : `Job Role Roadmaps (${liveRoles} Live + ${plannedRoles} Planned)`}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[var(--text-muted)]">
              {lang === "bn"
                ? "প্রতিটি রোলে Junior → Mid → Senior → Staff/Architect ধাপ ও লাইভ অগ্রগতি।"
                : "Follow structured Junior → Mid → Senior → Staff/Architect progression with live progress."}
            </p>
          </div>
          <Link href="/roles" className="text-sm font-bold text-emerald-600 hover:underline dark:text-emerald-400">
            {lang === "bn" ? "সব রোল ফিল্টার করো →" : "Filter all roles →"}
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ROLES.map((role) => {
            const st = ROLE_ACCENT[role.accent] ?? ROLE_ACCENT.emerald;
            const Icon = getRoleIcon(role.icon);
            const slugs = uniqueLessonSlugs(role);
            const doneCount = mounted ? slugs.filter((s) => lessonStatus[s] === "done").length : 0;
            const pct = slugs.length > 0 ? Math.round((doneCount / slugs.length) * 100) : 0;
            const isLive = role.status === "live";

            const card = (
              <div
                className={`group flex h-full flex-col justify-between rounded-2xl border bg-[var(--surface)] p-4 shadow-sm transition ${
                  isLive ? `border-[var(--border)] hover:-translate-y-0.5 ${st.hover}` : "border-dashed border-[var(--border)] opacity-85"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${st.iconBg}`}>
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    {isLive ? (
                      <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono-code text-[9px] font-bold text-emerald-700 dark:text-emerald-300">
                        LIVE
                      </span>
                    ) : (
                      <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[9px] font-bold text-amber-600 dark:text-amber-400">
                        {lang === "bn" ? "শীঘ্রই" : "SOON"}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 text-sm font-extrabold leading-snug group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                    <RichText text={role.title[lang]} />
                  </h3>
                  <p className="mt-1 text-[11px] leading-relaxed text-[var(--text-muted)] line-clamp-2">
                    <RichText text={role.tagline[lang]} />
                  </p>
                </div>

                {isLive ? (
                  <div className="mt-4 space-y-1.5 border-t border-[var(--border)] pt-2.5">
                    <div className="flex items-center justify-between text-[11px] font-semibold">
                      <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
                        <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                        {doneCount}/{slugs.length}
                      </span>
                      <span className="font-mono-code text-emerald-600 dark:text-emerald-400">{pct}%</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-[var(--surface-alt)]">
                      <div className={`h-full rounded-full ${st.bar} transition-all duration-300`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                ) : (
                  <div className="mt-4 border-t border-[var(--border)] pt-2.5 text-[10px] font-bold text-amber-600 dark:text-amber-400">
                    {lang === "bn" ? "প্রিভিউ লেসন দেখো →" : "Preview planned path →"}
                  </div>
                )}
              </div>
            );

            return (
              <Link key={role.slug} href={isLive ? `/roles/${role.slug}` : "/roles"} className="block h-full">
                {card}
              </Link>
            );
          })}
        </div>
      </section>

      {/* Primary Section 2: Structured Interactive Courses */}
      <section className="relative z-10 mx-auto max-w-6xl px-4 sm:px-8 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono-code text-xs font-bold text-cyan-600 dark:text-cyan-400">
              <Code2 className="h-4 w-4" />
              {lang === "bn" ? "সেকশন ২ · স্ট্রাকচার্ড কোর্স ক্যাটালগ" : "SECTION 2 · INTERACTIVE COURSES"}
            </div>
            <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl">
              {lang === "bn"
                ? `ইন্টারেক্টিভ কোর্সসমূহ (${COURSES.length}টি কোর্স)`
                : `Structured Interactive Courses (${COURSES.length} Courses)`}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[var(--text-muted)]">
              {lang === "bn"
                ? "মডিউল-ভিত্তিক সিলেবাস, ইন্টারেক্টিভ ভিজ্যুয়ালাইজার, কুইজ ও লাইভ অগ্রগতিসহ যেকোনো কোর্স শুরু করো।"
                : "Module-by-module syllabi with interactive visualizers, quizzes, and live progress tracking."}
            </p>
          </div>
          <Link href="/courses" className="text-sm font-bold text-cyan-600 hover:underline dark:text-cyan-400">
            {lang === "bn" ? "সব কোর্স দেখো →" : "Explore all courses →"}
          </Link>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {COURSES.map((course) => {
            const st = TOPIC_ACCENT[course.accent] ?? TOPIC_ACCENT.emerald;
            const slugs = getCourseLessonSlugs(course);
            const stats = getCourseStats(course);
            const doneCount = mounted ? slugs.filter((s) => lessonStatus[s] === "done").length : 0;
            const total = slugs.length;
            const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;
            return (
              <Link
                key={course.slug}
                href={`/courses/${course.slug}`}
                className={`group flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm transition hover:-translate-y-0.5 ${st.hover}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-bold ${st.badge}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${st.dot}`} />
                      {course.level}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono-code text-[10px] font-semibold text-[var(--text-muted)]">
                      <Clock className="h-3 w-3" />
                      {formatCourseDuration(stats.totalMinutes, lang)}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-sm font-extrabold leading-snug group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                    <RichText text={course.title[lang]} />
                  </h3>
                  <p className="mt-1 text-[11px] leading-relaxed text-[var(--text-muted)] line-clamp-2">
                    <RichText text={course.tagline[lang]} />
                  </p>
                </div>

                <div className="mt-3 space-y-2 border-t border-[var(--border)] pt-2.5">
                  <div className="flex items-center justify-between text-[10px] font-mono-code font-semibold text-[var(--text-muted)]">
                    <span>
                      {stats.moduleCount}M · {stats.lessonCount}L · {stats.quizCount}Q
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-emerald-500" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px] font-semibold">
                      <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
                        <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                        {doneCount}/{total}
                      </span>
                      <span className="font-mono-code text-emerald-600 dark:text-emerald-400">
                        {pct}%
                      </span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-[var(--surface-alt)]">
                      <div
                        className={`h-full rounded-full ${st.bar} transition-all duration-300`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Side-by-Side Explainer Card: .NET Top-Level Engineer vs System Architect */}
      <section className="relative z-10 mx-auto max-w-6xl px-4 sm:px-8 space-y-5">
        <div className="text-center space-y-1.5">
          <div className="inline-flex items-center gap-1.5 font-mono-code text-xs font-bold text-amber-600 dark:text-amber-400">
            <Scale className="h-4 w-4" />
            {lang === "bn" ? "সহজ তুলনা" : "ROLE CLARITY"}
          </div>
          <h2 className="text-2xl font-extrabold sm:text-3xl">
            {lang === "bn"
              ? ".NET টপ-লেভেল ইঞ্জিনিয়ার বনাম সিস্টেম আর্কিটেক্ট"
              : ".NET Top-Level Engineer vs System Architect"}
          </h2>
          <p className="mx-auto max-w-2xl text-xs sm:text-sm text-[var(--text-muted)]">
            {lang === "bn"
              ? "অনেকেই এই দুই রোলের পার্থক্য নিয়ে দ্বিধায় থাকেন — সহজ ভাষায় জেনে নাও দুজন আসলে কী করেন।"
              : "A common question for growing developers: what separates deep specialist mastery from architecture ownership?"}
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-violet-500/35 bg-violet-500/5 p-6 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/20 text-violet-600 dark:text-violet-300">
                  <Server className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-extrabold">
                    {lang === "bn" ? ".NET টপ-লেভেল ইঞ্জিনিয়ার" : ".NET Top-Level Engineer"}
                  </h3>
                  <span className="font-mono-code text-[10px] font-bold text-violet-600 dark:text-violet-400">
                    {lang === "bn" ? "গভীর স্পেশালিস্ট (Depth)" : "DEEP SPECIALIST (DEPTH)"}
                  </span>
                </div>
              </div>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-muted)]">
              <RichText
                text={
                  lang === "bn"
                    ? "একটি নির্দিষ্ট রেসিং কারের **মাস্টার ইঞ্জিন মেকানিক**। তিনি C#/.NET দিয়ে একটি সার্ভিসকে সর্বোচ্চ দ্রুত, নিরাপদ ও নির্ভুলভাবে বানান এবং টিউন করেন।"
                    : "The **master engine builder** for one high-performance service. They tune C#/.NET internals until a single backend runs blazingly fast and rock-solid."
                }
              />
            </p>
            <ul className="space-y-1.5 text-xs sm:text-[13px]">
              {(lang === "bn"
                ? [
                    "CLR মেমোরি, GC প্রেসার ও `struct`/`class` অপটিমাইজেশন",
                    "ASP.NET Core middleware ও DI captive dependency সমাধান",
                    "EF Core, SQL ইনডেক্স টিউনিং ও N+1 কোয়েরি নির্মূল",
                    "থ্রেড-সেফ কনকারেন্সি, async/await ও OWASP API ডিফেন্স",
                  ]
                : [
                    "CLR memory, GC pressure & `struct`/`class` allocation tuning",
                    "ASP.NET Core middleware & preventing DI captive dependencies",
                    "EF Core, SQL index tuning & killing N+1 queries",
                    "Thread-safe concurrency, async/await & OWASP API hardening",
                  ]
              ).map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-500" />
                  <span><RichText text={item} /></span>
                </li>
              ))}
            </ul>
            <Link
              href="/roles/dotnet-backend-developer"
              className="inline-flex items-center gap-1.5 pt-1 text-xs font-bold text-violet-600 hover:underline dark:text-violet-400"
            >
              {lang === "bn" ? ".NET রোডম্যাপ দেখো" : "Open .NET Roadmap"} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="rounded-2xl border border-amber-500/35 bg-amber-500/5 p-6 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-300">
                  <Compass className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-extrabold">
                    {lang === "bn" ? "সিস্টেম আর্কিটেক্ট" : "System Architect"}
                  </h3>
                  <span className="font-mono-code text-[10px] font-bold text-amber-600 dark:text-amber-400">
                    {lang === "bn" ? "সমগ্র সিস্টেমের ডিজাইনার (Breadth + Trade-offs)" : "BIG-PICTURE DESIGNER (TRADE-OFFS)"}
                  </span>
                </div>
              </div>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-muted)]">
              <RichText
                text={
                  lang === "bn"
                    ? "পুরো **হাইওয়ে ও ট্রাফিক নেটওয়ার্কের ডিজাইনার**। তিনি ঠিক করেন একাধিক সার্ভিস, ডেটাবেস, সিকিউরিটি বাউন্ডারি ও টিম কীভাবে বছরের পর বছর একসাথে স্কেল করবে।"
                    : "The **highway network designer**. They decide how multiple services, databases, security boundaries, and teams evolve together over 3–5 years."
                }
              />
            </p>
            <ul className="space-y-1.5 text-xs sm:text-[13px]">
              {(lang === "bn"
                ? [
                    "DDD Bounded Context দিয়ে পরিষ্কার সার্ভিস ও টিম বাউন্ডারি নির্ধারণ",
                    "স্টোরেজ ও ডিস্ট্রিবিউটেড ট্রেড-অফ (B-Tree বনাম LSM, CAP/PACELC)",
                    "ফেইলিউর আইসোলেশন, ব্যাকপ্রেশার ও Zero Trust বাউন্ডারি ডিজাইন",
                    "সিম্পলিসিটি ধরে রেখে দীর্ঘমেয়াদি মেইনটেন্যান্স খরচ কমানো",
                  ]
                : [
                    "DDD Bounded Contexts for clean service & team boundaries",
                    "Storage & distributed trade-offs (B-Tree vs LSM, CAP/PACELC)",
                    "Failure isolation, backpressure & Zero Trust security boundaries",
                    "Balancing simplicity vs flexibility to cut maintenance cost",
                  ]
              ).map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
                  <span><RichText text={item} /></span>
                </li>
              ))}
            </ul>
            <Link
              href="/roles/system-architect"
              className="inline-flex items-center gap-1.5 pt-1 text-xs font-bold text-amber-600 hover:underline dark:text-amber-400"
            >
              {lang === "bn" ? "System Architect রোডম্যাপ দেখো" : "Open Architect Roadmap"} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Clean Quick Links Strip: Practice, Projects, Dashboard */}
      <section className="relative z-10 mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              href: "/practice",
              icon: FlaskConical,
              title: { bn: `${EXERCISES.length}টি প্র্যাকটিস চ্যালেঞ্জ`, en: `${EXERCISES.length} Practice Challenges` },
              desc: { bn: "Mystery Triage মোডে আসল ডিবাগিং ও সিকিউরিটি চিন্তা।", en: "Train real debugging instincts in Mystery Triage mode." },
            },
            {
              href: "/projects",
              icon: FolderGit2,
              title: { bn: `${PORTFOLIO_PROJECTS.length}টি পোর্টফোলিও ব্লুপ্রিন্ট`, en: `${PORTFOLIO_PROJECTS.length} Portfolio Blueprints` },
              desc: { bn: "অভিজ্ঞতা ছাড়াই দক্ষতা প্রমাণের GitHub প্রজেক্ট।", en: "Shippable proof-of-work projects with checklists." },
            },
            {
              href: "/dashboard",
              icon: LayoutDashboard,
              title: { bn: "পার্সোনাল ড্যাশবোর্ড", en: "Personal Dashboard" },
              desc: { bn: "স্ট্রিক, অগ্রগতি, ব্যাকআপ এবং শেয়ারযোগ্য প্রোফাইল।", en: "Track streaks, progress, JSON backup & public profile." },
            },
            {
              href: "/roadmap",
              icon: Globe2,
              title: { bn: "ইন্টারেক্টিভ প্রিরিকুইজিট ম্যাপ", en: "Interactive Prerequisite Map" },
              desc: {
                bn: "বাংলা ও English-এ Cloud Progress Sync এবং ধাপে ধাপে শেখার ভিজ্যুয়াল ম্যাপ।",
                en: "Cloud Progress Sync across devices + interactive topic prerequisite map.",
              },
            },
          ].map((f, i) => {
            const Icon = f.icon;
            return (
              <Link
                key={i}
                href={f.href}
                className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-500/70"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-3 flex items-center justify-between text-sm font-bold group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                  <span>{f.title[lang]}</span>
                  <ArrowRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5" />
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                  <RichText text={f.desc[lang]} />
                </p>
              </Link>
            );
          })}
        </div>
      </section>
      </div>
    </div>
  );
}
