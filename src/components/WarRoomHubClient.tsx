"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Brain,
  Clock,
  Flame,
  ShieldAlert,
  Terminal,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { WAR_ROOM_SCENARIOS, type WarRoomSeverity } from "@/data/warRoom";

export function WarRoomHubClient() {
  const { lang } = useApp();
  const [severityFilter, setSeverityFilter] = useState<"ALL" | WarRoomSeverity>("ALL");

  const filtered = useMemo(() => {
    if (severityFilter === "ALL") return WAR_ROOM_SCENARIOS;
    return WAR_ROOM_SCENARIOS.filter((s) => s.severity === severityFilter);
  }, [severityFilter]);

  return (
    <div className="mx-auto w-full max-w-6xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
      {/* Hero — Productive Failure Framing */}
      <section className="rounded-3xl border border-rose-500/30 bg-gradient-to-br from-[#1f1215] via-[#2b151a] to-[#0f172a] p-8 text-white sm:p-12">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/20 px-3 py-1 font-mono-code text-xs font-bold uppercase tracking-wide text-rose-200">
          <ShieldAlert className="h-3.5 w-3.5" />
          KarmoLabs War-Room · Productive Failure Lab
        </span>
        <h1 className="mt-4 max-w-3xl text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
          {lang === "bn"
            ? "ChatGPT-তে উত্তর খোঁজার আগে এখানে ভাঙা সিস্টেম ঠিক করুন"
            : "Debug Real Production Outages Before Looking Up Answers"}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
          {lang === "bn"
            ? "লার্নিং সায়েন্স (Productive Failure) বলছে: আগে নিজে লগ ও মেট্রিক দেখে আটকে গেলে এবং Socratic প্রশ্নের উত্তর দিলে আসল ইঞ্জিনিয়ারিং জাজমেন্ট ১০ গুণ দ্রুত গড়ে ওঠে।"
            : "Cognitive science (Productive Failure) shows that diagnosing real failures with logs and Socratic questioning builds far deeper engineering judgment than passive reading."}
        </p>

        {/* 3-Step Debugging Loop */}
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-white/5 p-3.5 text-xs">
            <p className="inline-flex items-center gap-1.5 font-bold text-rose-200">
              <Activity className="h-3.5 w-3.5" /> 1. Observe Telemetry
            </p>
            <p className="mt-1 text-white/75">
              {lang === "bn" ? "মেট্রিক, লগ ও ট্রেস আগে খুঁটিয়ে দেখো।" : "Inspect metrics, logs, and traces first."}
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-3.5 text-xs">
            <p className="inline-flex items-center gap-1.5 font-bold text-amber-200">
              <Brain className="h-3.5 w-3.5" /> 2. Socratic Hypothesis
            </p>
            <p className="mt-1 text-white/75">
              {lang === "bn" ? "Socratic কোচের প্রশ্ন ধরে মূল কারণ অনুমান করো।" : "Use Socratic Coach to pressure-test hypotheses."}
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-3.5 text-xs">
            <p className="inline-flex items-center gap-1.5 font-bold text-emerald-200">
              <Terminal className="h-3.5 w-3.5" /> 3. Mitigate & Postmortem
            </p>
            <p className="mt-1 text-white/75">
              {lang === "bn" ? "নিরাপদ ফিক্স বেছে পোস্টমর্টেম অ্যাকশন শেখো।" : "Choose safe mitigation and review postmortem."}
            </p>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-extrabold text-[var(--text)]">
          {lang === "bn"
            ? `সব আউটেজ সিনারিও (${filtered.length})`
            : `All Incident Scenarios (${filtered.length})`}
        </h2>
        <div className="flex flex-wrap gap-2">
          {(["ALL", "SEV-0", "SEV-1", "SEV-2"] as const).map((sev) => (
            <button
              key={sev}
              type="button"
              onClick={() => setSeverityFilter(sev)}
              className={`rounded-lg border px-3 py-1.5 font-mono-code text-xs font-bold transition cursor-pointer ${
                severityFilter === sev
                  ? "border-[var(--brand)] bg-[var(--brand)] text-[var(--on-brand)]"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--brand)]"
              }`}
            >
              {sev}
            </button>
          ))}
        </div>
      </div>

      {/* Scenario Cards */}
      <div className="grid gap-5 md:grid-cols-2">
        {filtered.map((s) => (
          <Link
            key={s.slug}
            href={`/war-room/${s.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm transition hover:border-rose-500/60"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                <span className="inline-flex items-center gap-1 rounded-full border border-rose-500/35 bg-rose-500/12 px-2.5 py-0.5 font-mono-code text-rose-700 dark:text-rose-300">
                  <Flame className="h-3 w-3" /> {s.code} · {s.severity}
                </span>
                <span className="rounded bg-[var(--surface-alt)] px-2 py-0.5 text-[var(--text-muted)]">
                  {s.domain}
                </span>
                <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
                  <Clock className="h-3 w-3" /> {s.estimatedMinutes} min
                </span>
              </div>
              <h3 className="text-lg font-bold leading-snug text-[var(--text)] group-hover:text-rose-600 dark:group-hover:text-rose-400">
                {s.title[lang]}
              </h3>
              <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                {s.alertSummary[lang]}
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-3 text-xs font-bold text-[var(--brand)]">
              <span>{lang === "bn" ? "ওয়ার-রুমে প্রবেশ করো" : "Enter War-Room"}</span>
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
