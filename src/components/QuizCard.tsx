"use client";

import React, { useState } from "react";
import { CheckCircle2, XCircle, Trophy, RotateCcw } from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { QuizQuestion } from "@/types/content";
import { RichText } from "./RichText";

export function QuizCard({
  lessonSlug,
  questions,
}: {
  lessonSlug: string;
  questions: QuizQuestion[];
}) {
  const { lang, markLessonComplete, recordQuizResult } = useApp();
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const handleSelect = (q: QuizQuestion, idx: number) => {
    const next = { ...answers, [q.id]: idx };
    setAnswers(next);
    recordQuizResult(q, lessonSlug, idx === q.correctIndex);
    const allCorrect = questions.every((item) => next[item.id] === item.correctIndex);
    if (allCorrect) markLessonComplete(lessonSlug);
  };

  return (
    <div className="space-y-4">
      {questions.map((q, qi) => {
        const picked = answers[q.id];
        const answered = picked !== undefined;
        const isCorrect = picked === q.correctIndex;

        return (
          <div
            key={q.id}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm"
          >
            <div className="mb-3 flex items-start gap-2">
              <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono-code text-xs font-bold text-emerald-600 dark:text-emerald-400">
                Q{qi + 1}
              </span>
              <h4 className="text-sm font-bold leading-snug sm:text-base"><RichText text={q.question[lang]} /></h4>
            </div>

            <div className="space-y-2">
              {q.options.map((opt, idx) => {
                let cls = "border-[var(--border)] bg-[var(--surface-alt)] hover:border-emerald-500/60";
                if (answered) {
                  if (idx === q.correctIndex) {
                    cls = "border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200";
                  } else if (idx === picked) {
                    cls = "border-rose-500 bg-rose-500/15 text-rose-800 dark:text-rose-200";
                  } else {
                    cls = "border-[var(--border)] bg-[var(--surface-alt)] opacity-60";
                  }
                }
                return (
                  <button
                    key={idx}
                    onClick={() => handleSelect(q, idx)}
                    className={`flex w-full items-center justify-between gap-2 rounded-xl border-2 px-4 py-2.5 text-left text-sm font-medium transition cursor-pointer ${cls}`}
                  >
                    <span><RichText text={opt[lang]} /></span>
                    {answered && idx === q.correctIndex && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />}
                    {answered && idx === picked && idx !== q.correctIndex && <XCircle className="h-4 w-4 shrink-0 text-rose-500" />}
                  </button>
                );
              })}
            </div>

            {answered && (
              <div className="mt-3 space-y-2">
                <div
                  className={`flex items-start gap-2 rounded-xl p-3 text-xs font-medium leading-relaxed ${
                    isCorrect
                      ? "bg-emerald-500/10 text-emerald-800 dark:text-emerald-200"
                      : "bg-amber-500/10 text-amber-800 dark:text-amber-200"
                  }`}
                >
                  {isCorrect ? <Trophy className="mt-0.5 h-4 w-4 shrink-0" /> : null}
                  <span><RichText text={q.explanation[lang]} /></span>
                </div>
                {!isCorrect && (
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-[11px] font-semibold text-violet-700 dark:text-violet-300">
                    <RotateCcw className="h-3 w-3 shrink-0" />
                    <span>
                      {lang === "bn"
                        ? "Spaced Repetition রিভিউ কিউতে যুক্ত হয়েছে"
                        : "Added to Spaced Repetition review queue"}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
