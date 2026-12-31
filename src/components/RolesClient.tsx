"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Blocks,
  Brain,
  Briefcase,
  CheckCircle2,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Database,
  FileText,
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
  X,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { ROLES } from "@/data/roles";
import { ROLE_CATEGORIES } from "@/data/roles/ladderMeta";
import type { RoleCategory, RoleItem } from "@/types/content";
import { RichText } from "./RichText";

const ACCENT_STYLES: Record<string, { bar: string; borderHover: string; iconBg: string }> = {
  emerald: { bar: "bg-emerald-500", borderHover: "hover:border-emerald-500/70", iconBg: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" },
  blue: { bar: "bg-blue-500", borderHover: "hover:border-blue-500/70", iconBg: "bg-blue-500/15 text-blue-700 dark:text-blue-300" },
  cyan: { bar: "bg-cyan-500", borderHover: "hover:border-cyan-500/70", iconBg: "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300" },
  violet: { bar: "bg-violet-500", borderHover: "hover:border-violet-500/70", iconBg: "bg-violet-500/15 text-violet-700 dark:text-violet-300" },
  amber: { bar: "bg-amber-500", borderHover: "hover:border-amber-500/70", iconBg: "bg-amber-500/15 text-amber-800 dark:text-amber-300" },
  rose: { bar: "bg-rose-500", borderHover: "hover:border-rose-500/70", iconBg: "bg-rose-500/15 text-rose-700 dark:text-rose-300" },
  fuchsia: { bar: "bg-fuchsia-500", borderHover: "hover:border-fuchsia-500/70", iconBg: "bg-fuchsia-500/15 text-fuchsia-700 dark:text-fuchsia-300" },
  teal: { bar: "bg-teal-500", borderHover: "hover:border-teal-500/70", iconBg: "bg-teal-500/15 text-teal-700 dark:text-teal-300" },
  indigo: { bar: "bg-indigo-500", borderHover: "hover:border-indigo-500/70", iconBg: "bg-indigo-500/15 text-indigo-700 dark:text-indigo-300" },
  slate: { bar: "bg-slate-500", borderHover: "hover:border-slate-500/70", iconBg: "bg-slate-500/15 text-slate-700 dark:text-slate-300" },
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

function getRoleLessonSlugs(role: RoleItem): string[] {
  const set = new Set<string>();
  role.levels.forEach((lvl) => {
    lvl.items.forEach((it) => {
      if (it.lessonSlug) set.add(it.lessonSlug);
    });
  });
  return Array.from(set);
}

export function RolesClient() {
  const { lang, lessonStatus, mounted } = useApp();
  const [category, setCategory] = useState<RoleCategory | "All">("All");
  const [query, setQuery] = useState("");

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const r of ROLES) {
      map[r.category] = (map[r.category] ?? 0) + 1;
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ROLES.filter((r) => {
      if (category !== "All" && r.category !== category) return false;
      if (q) {
        const hay = [
          r.slug,
          r.title.bn,
          r.title.en,
          r.tagline.bn,
          r.tagline.en,
          r.category,
          ...(r.nativeStack ?? []),
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [category, query]);

  return (
    <div className="w-full pb-14">
      <header
        className="w-full border-b border-[var(--tp-sage-border)] px-4 py-10 text-center sm:px-6"
        style={{
          background:
            "linear-gradient(135deg, var(--tp-mint-from) 0%, var(--tp-mint-via) 45%, var(--tp-mint-to) 100%)",
        }}
      >
        <div className="mx-auto w-full max-w-full px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--brand)]/15 px-3 py-1 font-mono-code text-xs font-bold text-[var(--brand)] dark:text-[var(--brand)]">
              <Briefcase className="h-3.5 w-3.5" />
              {lang === "bn" ? "গ্লোবাল CS ক্যারিয়ার রোডম্যাপ" : "GLOBAL CS CAREER ROADMAPS"}
            </span>
            <span className="rounded-full border border-[var(--tp-sage-border)] bg-[var(--surface)] px-3 py-1 font-mono-code text-xs font-semibold text-[var(--text-muted)]">
              {lang === "bn" ? "৭-ধাপের ল্যাডার: Zero → Fellow" : "7-Level Ladder: Zero → Fellow"}
            </span>
          </div>

          <h1 className="text-3xl font-extrabold text-[var(--text)] sm:text-[36px]">
            {lang === "bn"
              ? `${ROLES.length}টি গ্লোবাল টেক ক্যারিয়ার রোডম্যাপ`
              : `${ROLES.length} Global Tech Career Roadmaps`}
          </h1>
          <p className="mx-auto max-w-3xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-[15.5px]">
            <RichText
              text={
                lang === "bn"
                  ? "সম্পূর্ণ **৩১টি roadmap.sh ক্যারিয়ার রোল** এবং বিশেষায়িত সিস্টেমস/ডটনেট ট্র্যাকসহ — প্রতিটি রোল **Absolute Zero → Junior → Mid → Senior → Staff → Principal → Distinguished/Fellow** এই ৭-ধাপের রুব্রিক, Role-Native টেক-স্ট্যাক ও গাইডেড প্রজেক্টসহ সাজানো।"
                  : "Covers **all 31 roadmap.sh career roles** plus dedicated Systems/.NET tracks — each structured across the **Absolute Zero → Junior → Mid → Senior → Staff → Principal → Distinguished/Fellow** 7-level ladder with Role-Native stacks and guided projects."
              }
            />
          </p>

          {/* Rounded-24px Pill Search */}
          <div className="relative mx-auto max-w-[640px]">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === "bn"
                  ? "রোল বা স্কিল খুঁজো (Frontend, AI, Rust, Kubernetes, PM, SEO)..."
                  : "Search roles or skills (Frontend, AI, Rust, Kubernetes, PM, SEO)..."
              }
              aria-label="Search career roles"
              className="h-[48px] w-full rounded-[24px] border border-[#dfe1e5] bg-[var(--surface)] pl-11 pr-10 text-sm text-[var(--text)] shadow-[0_1px_6px_rgba(32,33,36,0.08)] outline-none transition focus:border-[var(--brand)] dark:border-[var(--border)]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded p-1 text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* 6 Global Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => setCategory("All")}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                category === "All"
                  ? "border-[var(--brand)] bg-[var(--brand)] text-[var(--on-brand)]"
                  : "border-[var(--tp-sage-border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--brand)]"
              }`}
            >
              <span>{lang === "bn" ? "সব রোল" : "All Roles"}</span>
              <span className="font-mono-code opacity-80">{ROLES.length}</span>
            </button>

            {ROLE_CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                    active
                      ? "border-[var(--brand)] bg-[var(--brand)] text-[var(--on-brand)]"
                      : "border-[var(--tp-sage-border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--brand)]"
                  }`}
                >
                  <span>{cat.label[lang]}</span>
                  <span className="font-mono-code opacity-80">{categoryCounts[cat.id] ?? 0}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Grid */}
      <div className="mx-auto w-full max-w-full px-4 pt-9 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((role) => {
          const st = ACCENT_STYLES[role.accent] ?? ACCENT_STYLES.emerald;
          const Icon = getRoleIcon(role.icon);
          const slugs = getRoleLessonSlugs(role);
          const doneCount = mounted ? slugs.filter((s) => lessonStatus[s] === "done").length : 0;
          const pct = slugs.length > 0 ? Math.round((doneCount / slugs.length) * 100) : 0;
          const statusLabel =
            role.deepContentStatus === "live"
              ? { bn: "ডিপ লাইভ", en: "Deep Live", cls: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" }
              : role.deepContentStatus === "partial"
                ? { bn: `আংশিক লাইভ · W${role.waveNumber ?? 1}`, en: `Partial · W${role.waveNumber ?? 1}`, cls: "bg-sky-500/15 text-sky-700 dark:text-sky-300" }
                : { bn: `ব্লুপ্রিন্ট · W${role.waveNumber ?? 1}`, en: `Blueprint · W${role.waveNumber ?? 1}`, cls: "bg-amber-500/15 text-amber-800 dark:text-amber-300" };

          return (
            <Link
              key={role.slug}
              href={`/roles/${role.slug}`}
              className={`group flex h-full flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition hover:-translate-y-0.5 ${st.borderHover}`}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <span className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${st.iconBg}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="flex flex-wrap items-center justify-end gap-1.5">
                    <span className={`rounded-full px-2 py-0.5 font-mono-code text-[10.5px] font-bold ${statusLabel.cls}`}>
                      {statusLabel[lang]}
                    </span>
                    <span className="rounded-full bg-[var(--surface-alt)] px-2 py-0.5 font-mono-code text-[10.5px] font-semibold text-[var(--text-muted)]">
                      {role.levels.length}L
                    </span>
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-semibold text-[var(--text-muted)]">
                    {role.category}
                  </div>
                  <h2 className="mt-0.5 text-base font-bold text-[var(--text)] transition-colors group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                    {role.title[lang]}
                  </h2>
                  <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-[var(--text-muted)]">
                    <RichText text={role.tagline[lang]} />
                  </p>
                </div>

                {role.nativeStack && role.nativeStack.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {role.nativeStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[var(--border)] bg-[var(--surface-alt)] px-2 py-0.5 font-mono-code text-[10.5px] font-medium text-[var(--text-muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-5 space-y-2 border-t border-[var(--border)] pt-3.5">
                {slugs.length > 0 ? (
                  <>
                    <div className="flex items-center justify-between text-xs font-medium">
                      <span className="text-[var(--text-muted)]">
                        {doneCount}/{slugs.length} {lang === "bn" ? "লাইভ লেসন" : "live lessons"}
                      </span>
                      <span className="font-mono-code font-bold text-emerald-600 dark:text-emerald-400">
                        {pct}%
                      </span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-[var(--surface-alt)]">
                      <div className={`h-full rounded-full ${st.bar}`} style={{ width: `${pct}%` }} />
                    </div>
                  </>
                ) : (
                  <div className="flex items-center justify-between text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    <span>{lang === "bn" ? "৭-ধাপের রোডম্যাপ ও প্রজেক্ট" : "7-Level Roadmap & Projects"}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                )}
              </div>
            </Link>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-2xl border border-dashed border-[var(--border)] p-12 text-center text-sm text-[var(--text-muted)]">
          {lang === "bn" ? "কোনো রোল পাওয়া যায়নি।" : "No roles match your search."}
        </div>
      )}
      </div>
    </div>
  );
}
