"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Hammer,
  Repeat,
  ShieldCheck,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { MICRO_BUILDS } from "@/data/microBuilds";
import type { MicroBuildSpec } from "@/types/content";
import { PracticeLoopBar } from "./PracticeLoopBar";
import { AiTeacherPromptCard } from "./AiTeacherPromptCard";
import { RichText } from "./RichText";

const TRACK_BADGE: Record<MicroBuildSpec["track"], string> = {
  c: "bg-slate-600/15 text-slate-700 dark:text-slate-300",
  rust: "bg-orange-500/15 text-orange-700 dark:text-orange-300",
  csharp: "bg-violet-500/15 text-violet-700 dark:text-violet-300",
  js: "bg-amber-500/15 text-amber-800 dark:text-amber-300",
  python: "bg-sky-500/15 text-sky-700 dark:text-sky-300",
  sql: "bg-indigo-500/15 text-indigo-700 dark:text-indigo-300",
  backend: "bg-[var(--brand)]/15 text-[var(--brand)] dark:text-[var(--brand)]",
};

export function MicroBuildsClient({ filterTrack }: { filterTrack?: string }) {
  const { lang, microBuildsDone, toggleMicroBuildDone, mounted } = useApp();
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const [track, setTrack] = useState<string>(filterTrack ?? "all");

  const visible =
    track === "all" ? MICRO_BUILDS : MICRO_BUILDS.filter((m) => m.track === track);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--tp-cream-border)] bg-[var(--tp-cream)] p-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[var(--brand)] dark:text-[var(--brand)]">
            <Hammer className="h-3.5 w-3.5" />
            <span>
              {lang === "bn"
                ? "১৫–৪৫ মিনিটের ছোট ও Boring Starter প্রজেক্ট"
                : "15–45 Min Boring Starter Builds"}
            </span>
          </div>
          <p className="max-w-2xl text-[13.5px] text-[var(--text-muted)]">
            {lang === "bn"
              ? "টিউটোরিয়াল দেখা কমিয়ে আজই খালি এডিটরে ছোট কিছু বানাও। আটকে যাও → এরর বোঝো → ঠিক করো → না দেখে আবার বানাও → নতুন শর্ত দাও!"
              : "Watch fewer tutorials. Ship small, boring projects from a blank editor to build real problem-solving instincts."}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {["all", "c", "rust", "csharp", "js", "python", "sql", "backend"].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTrack(t)}
              className={`rounded-full border px-3 py-1 text-[11.5px] font-bold uppercase transition cursor-pointer ${
                track === t
                  ? "border-[var(--brand)] bg-[var(--brand)] text-[var(--on-brand)]"
                  : "border-[var(--tp-table-border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--brand)]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
        {visible.map((mb) => {
          const isOpen = openSlug === mb.slug;
          const isDone = mounted && microBuildsDone.includes(mb.slug);

          return (
            <article
              key={mb.slug}
              className={`overflow-hidden rounded-2xl border bg-[var(--surface)] transition ${
                isDone
                  ? "border-[var(--brand)]/60 shadow-[0_2px_12px_rgba(64,169,68,0.12)]"
                  : "border-[var(--tp-sage-border)] hover:border-[var(--brand)]/70"
              }`}
            >
              <div className="p-5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className={`rounded-md px-2 py-0.5 font-mono-code text-[10.5px] font-bold uppercase ${TRACK_BADGE[mb.track]}`}>
                      {mb.track}
                    </span>
                    <span className="rounded-md bg-[var(--surface-alt)] px-2 py-0.5 text-[10.5px] font-semibold text-[var(--text-muted)]">
                      {mb.level}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[var(--text-muted)]">
                      <Clock className="h-3 w-3 text-[var(--brand)]" />
                      {mb.estimatedMinutes} {lang === "bn" ? "মিনিট" : "min"}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleMicroBuildDone(mb.slug)}
                    className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                      isDone
                        ? "border-[var(--brand)] bg-[var(--brand)] text-[var(--on-brand)]"
                        : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)] hover:border-[var(--brand)] hover:text-[var(--brand)]"
                    }`}
                  >
                    <CheckCircle2 className="h-3 w-3" />
                    <span>{isDone ? (lang === "bn" ? "সম্পন্ন" : "Built ✓") : lang === "bn" ? "মার্ক" : "Mark"}</span>
                  </button>
                </div>

                <div>
                  <h3 className="text-[16.5px] font-bold text-[var(--text)]">
                    <RichText text={mb.title[lang]} />
                  </h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-[var(--text-muted)]">
                    <RichText text={mb.boringGoal[lang]} />
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setOpenSlug(isOpen ? null : mb.slug)}
                    aria-expanded={isOpen}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand)] px-3.5 py-1.5 text-[12.5px] font-bold text-[var(--on-brand)] transition hover:bg-[var(--brand-hover)] cursor-pointer"
                  >
                    <span>
                      {isOpen
                        ? lang === "bn"
                          ? "ওয়ার্কস্পেস বন্ধ করো"
                          : "Hide Build Guide"
                        : lang === "bn"
                          ? "৬-ধাপের বিল্ড গাইড"
                          : "Open 6-Step Guide"}
                    </span>
                    {isOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                  </button>

                  <Link
                    href={`/courses/${mb.courseSlug}`}
                    className="text-[12px] font-semibold text-[var(--brand)] hover:underline"
                  >
                    {lang === "bn" ? "সংশ্লিষ্ট কোর্স →" : "Related course →"}
                  </Link>
                </div>
              </div>

              {isOpen && (
                <div className="space-y-4 border-t border-[var(--border)] bg-[var(--bg)]/60 p-5">
                  <PracticeLoopBar itemKey={`micro:${mb.slug}`} compact />

                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-[12px] font-bold text-[var(--text)]">
                      <ShieldCheck className="h-3.5 w-3.5 text-[var(--brand)]" />
                      {lang === "bn" ? "ইচ্ছাকৃত শর্ত (No Tutorial Shortcuts):" : "Constraints (Force Real Thinking):"}
                    </div>
                    <ul className="list-disc space-y-1 pl-5 text-[12.5px] text-[var(--text-muted)]">
                      {mb.constraints.map((c, i) => (
                        <li key={i}><RichText text={c[lang]} /></li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2 rounded-lg border border-rose-500/25 bg-rose-500/[0.04] p-3.5">
                    <div className="flex items-center gap-1.5 text-[12px] font-bold text-rose-700 dark:text-rose-300">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      {lang === "bn" ? "যে এররগুলো তুমি ফেস করবে (প্যাটার্ন চেনো!):" : "Errors You'll Hit (Build Pattern Recognition!):"}
                    </div>
                    <ul className="list-disc space-y-1 pl-5 text-[12.5px] text-[var(--text-muted)]">
                      {mb.stuckScenarios.map((s, i) => (
                        <li key={i}><RichText text={s[lang]} /></li>
                      ))}
                    </ul>
                  </div>

                  <AiTeacherPromptCard
                    topicTitle={mb.title[lang]}
                    langLabel={mb.track.toUpperCase()}
                    customSeedPrompt={mb.aiTeacherPrompt.en}
                  />

                  <div className="space-y-1.5 rounded-lg border border-[var(--tp-table-border)] bg-[var(--tp-cream)] p-3.5">
                    <div className="flex items-center gap-1.5 text-[12px] font-bold text-[var(--text)]">
                      <Repeat className="h-3.5 w-3.5 text-[var(--brand)]" />
                      {lang === "bn" ? "৬. Change & Vary টুইস্ট:" : "6. Change & Vary Twists:"}
                    </div>
                    <ul className="space-y-1 text-[12.5px] text-[var(--text-muted)]">
                      {mb.variations.map((v, i) => (
                        <li key={i}>
                          <strong className="text-[var(--text)]"><RichText text={v.title[lang]} />:</strong>{" "}
                          <RichText text={v.twist[lang]} />
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-1.5">
                    <div className="text-[12px] font-bold text-[var(--text)]">
                      {lang === "bn" ? "ভেরিফিকেশন চেকলিস্ট:" : "Self-Check Before Done:"}
                    </div>
                    <ul className="space-y-1 text-[12.5px] text-[var(--text-muted)]">
                      {mb.verificationChecklist.map((vc, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--brand)]" />
                          <span><RichText text={vc[lang]} /></span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
