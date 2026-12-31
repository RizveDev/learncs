"use client";

import React, { useState } from "react";
import { Check, RefreshCw, Sparkles } from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { PracticeLoopStep } from "@/types/content";

const LOOP_STEPS: {
  id: PracticeLoopStep;
  num: string;
  bn: string;
  en: string;
  cueBn: string;
  cueEn: string;
}[] = [
  {
    id: "build",
    num: "1",
    bn: "বানাও",
    en: "Build",
    cueBn: "খালি এডিটর থেকে শুরু করো — কপি-পেস্ট নয়, নিজের হাত দিয়ে প্রথম লাইন লেখো।",
    cueEn: "Start from a blank editor — typing it yourself trains producing, not recognizing.",
  },
  {
    id: "stuck",
    num: "2",
    bn: "আটকাও",
    en: "Get Stuck",
    cueBn: "আটকে যাওয়া মানেই ব্যর্থতা নয় — ঠিক এই মুহূর্তেই ব্রেইনে নতুন নিউরাল পাথ তৈরি হচ্ছে।",
    cueEn: "Getting stuck is the signal that real learning has started. Stay with it 3 minutes.",
  },
  {
    id: "investigate",
    num: "3",
    bn: "তদন্ত করো",
    en: "Investigate",
    cueBn: "এরর মেসেজ শান্তভাবে পড়ো, ভেরিয়েবল প্রিন্ট করো — কী আশা করেছিলে আর কী হলো?",
    cueEn: "Read the error line by line. Compare what you expected vs what actually happened.",
  },
  {
    id: "fix",
    num: "4",
    bn: "ঠিক করো",
    en: "Fix It",
    cueBn: "একবারে শুধু একটা ছোট পরিবর্তন করো এবং টেস্ট করো — অনুমান নয়, প্রমাণ।",
    cueEn: "Change one small thing at a time and re-run — evidence beats guessing.",
  },
  {
    id: "rebuild",
    num: "5",
    bn: "না দেখে আবার",
    en: "Rebuild",
    cueBn: "এবার সব বন্ধ করে নিজের মাথা থেকে আবার লেখো — এটাই আসল স্কিলের পরীক্ষা।",
    cueEn: "Close the reference and rewrite it from memory — this cements recall.",
  },
  {
    id: "vary",
    num: "6",
    bn: "বদলাও",
    en: "Vary",
    cueBn: "নতুন শর্ত যোগ করো বা ভিন্নভাবে সমাধান করো — প্রতিটা রেপে মাথা খাটাও!",
    cueEn: "Add a twist or tighter constraint — every rep should force fresh thinking.",
  },
];

export function PracticeLoopBar({
  itemKey,
  compact = false,
}: {
  itemKey: string;
  compact?: boolean;
}) {
  const { lang, practiceLoopLog, togglePracticeLoopStep, mounted } = useApp();
  const [activeCue, setActiveCue] = useState<PracticeLoopStep | null>(null);

  const completed = mounted ? practiceLoopLog[itemKey] ?? [] : [];
  const count = completed.length;
  const allDone = count === LOOP_STEPS.length;

  const cueStep = activeCue
    ? LOOP_STEPS.find((s) => s.id === activeCue)
    : LOOP_STEPS.find((s) => !completed.includes(s.id)) ?? LOOP_STEPS[5];

  return (
    <div
      className={`rounded-xl border border-[var(--tp-table-border)] bg-[var(--tp-cream)] ${
        compact ? "p-3" : "p-4"
      } space-y-2.5`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-[12px] font-bold text-[var(--text)]">
          <RefreshCw className="h-3.5 w-3.5 text-[var(--brand)]" />
          <span>
            {lang === "bn"
              ? "৬-ধাপের প্র্যাকটিস লুপ (Blind Copy নয়)"
              : "6-Step Practice Loop (No Blind Copying)"}
          </span>
        </div>
        <span
          className={`rounded-full px-2.5 py-0.5 font-mono-code text-[11px] font-bold ${
            allDone
              ? "bg-[var(--brand)] text-[var(--on-brand)]"
              : "bg-[var(--brand-soft)] text-[var(--brand)] dark:bg-[#1d311f] dark:text-[var(--brand)]"
          }`}
        >
          {count}/6 {lang === "bn" ? "রেপ" : "reps"}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-6">
        {LOOP_STEPS.map((step) => {
          const done = completed.includes(step.id);
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => {
                togglePracticeLoopStep(itemKey, step.id);
                setActiveCue(step.id);
              }}
              aria-pressed={done}
              className={`flex items-center justify-center gap-1 rounded-lg border px-2 py-2 text-[11.5px] font-semibold transition cursor-pointer ${
                done
                  ? "border-[var(--brand)] bg-[var(--brand)] text-[var(--on-brand)] shadow-xs"
                  : "border-[var(--tp-table-border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--brand)]"
              }`}
            >
              {done ? (
                <Check className="h-3 w-3 shrink-0" />
              ) : (
                <span className="font-mono-code text-[10px] opacity-65">{step.num}.</span>
              )}
              <span className="truncate">{step[lang]}</span>
            </button>
          );
        })}
      </div>

      {cueStep && (
        <p className="flex items-start gap-1.5 text-[12px] leading-relaxed text-[var(--text-muted)]">
          <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--brand)]" />
          <span>
            <strong className="text-[var(--text)]">{cueStep[lang]}:</strong>{" "}
            {lang === "bn" ? cueStep.cueBn : cueStep.cueEn}
          </span>
        </p>
      )}
    </div>
  );
}
