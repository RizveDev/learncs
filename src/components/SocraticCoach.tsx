"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  Loader2,
  RotateCcw,
  Sparkles,
  X,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import {
  buildSocraticStep,
  type SocraticContextType,
  type SocraticReply,
} from "@/lib/socratic-engine";

interface SocraticCoachProps {
  contextType: SocraticContextType;
  contextTitle: string;
  contextSummary?: string;
}

export function SocraticCoach({
  contextType,
  contextTitle,
  contextSummary = "",
}: SocraticCoachProps) {
  const { lang } = useApp();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [thought, setThought] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<
    { step: number; thought: string; reply: SocraticReply }[]
  >([]);
  const [currentReply, setCurrentReply] = useState<SocraticReply>(() =>
    buildSocraticStep({
      contextType,
      contextTitle,
      contextSummary,
      step: 1,
      lang,
    }),
  );

  const handleReset = () => {
    setStep(1);
    setThought("");
    setHistory([]);
    setCurrentReply(
      buildSocraticStep({
        contextType,
        contextTitle,
        contextSummary,
        step: 1,
        lang,
      }),
    );
  };

  const handleAdvance = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextStep = Math.min(4, step + 1);
    setLoading(true);
    try {
      const res = await fetch("/api/socratic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contextType,
          contextTitle,
          contextSummary,
          step: nextStep,
          userThought: thought.trim(),
          lang,
        }),
      });
      const reply: SocraticReply = res.ok
        ? await res.json()
        : buildSocraticStep({
            contextType,
            contextTitle,
            contextSummary,
            step: nextStep,
            userThought: thought.trim(),
            lang,
          });

      setHistory((prev) => [
        ...prev,
        { step, thought: thought.trim(), reply: currentReply },
      ]);
      setStep(nextStep);
      setCurrentReply(reply);
      setThought("");
    } catch {
      const fallback = buildSocraticStep({
        contextType,
        contextTitle,
        contextSummary,
        step: nextStep,
        userThought: thought.trim(),
        lang,
      });
      setHistory((prev) => [
        ...prev,
        { step, thought: thought.trim(), reply: currentReply },
      ]);
      setStep(nextStep);
      setCurrentReply(fallback);
      setThought("");
    } finally {
      setLoading(false);
    }
  };

  const completed = history.length >= 4;

  return (
    <>
      {/* Calm Floating Trigger Button */}
      <button
        type="button"
        onClick={() => {
          setCurrentReply((prev) =>
            prev.mode === "guided-local"
              ? buildSocraticStep({
                  contextType,
                  contextTitle,
                  contextSummary,
                  step,
                  lang,
                })
              : prev,
          );
          setOpen(true);
        }}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-[var(--brand)]/40 bg-[var(--brand)] px-4 py-2.5 text-xs font-bold text-[var(--on-brand)] shadow-lg transition hover:scale-[1.03] hover:bg-[var(--brand-hover)] cursor-pointer print:hidden"
        aria-label={lang === "bn" ? "Socratic Coach খোলো" : "Open Socratic Coach"}
      >
        <Brain className="h-4 w-4" />
        <span>{lang === "bn" ? "Socratic কোচ" : "Socratic Coach"}</span>
      </button>

      {/* Slide-Over Drawer */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/35 backdrop-blur-[1px] print:hidden"
          onClick={() => setOpen(false)}
        >
          <aside
            className="flex h-full w-full max-w-md flex-col border-l border-[var(--border)] bg-[var(--surface)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            aria-label="Socratic Study Assistant"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b border-[var(--border)] px-5 py-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--brand)]/15 text-[var(--brand)]">
                    <Sparkles className="h-4 w-4" />
                  </span>
                  <h2 className="text-sm font-extrabold text-[var(--text)]">
                    {lang === "bn" ? "Socratic স্টাডি কোচ" : "Socratic Study Coach"}
                  </h2>
                </div>
                <p className="text-[11px] text-[var(--text-muted)]">
                  {lang === "bn"
                    ? "সরাসরি উত্তর নয় — ৪টি প্রশ্নের মাধ্যমে নিজেই সমাধান খুঁজে বের করো।"
                    : "No spoilers — 4 guiding questions to build real engineering intuition."}
                </p>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleReset}
                  title={lang === "bn" ? "আবার শুরু করো" : "Restart"}
                  className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--surface-alt)] hover:text-[var(--text)] cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close"
                  className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--surface-alt)] hover:text-[var(--text)] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Progress Bar (Zeigarnik Effect) */}
            <div className="border-b border-[var(--border)] bg-[var(--surface-alt)] px-5 py-2.5">
              <div className="flex items-center justify-between text-[11px] font-bold">
                <span className="text-[var(--brand)]">{currentReply.phaseLabel}</span>
                <span className="font-mono-code text-[var(--text-muted)]">
                  {currentReply.mode === "live-ai" ? "Live AI Socratic" : "Guided Local"}
                </span>
              </div>
              <div className="mt-1.5 grid grid-cols-4 gap-1.5">
                {[1, 2, 3, 4].map((n) => (
                  <div
                    key={n}
                    className={`h-1.5 rounded-full transition ${
                      n <= step ? "bg-[var(--brand)]" : "bg-[var(--border)]"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
              {/* Context Pill */}
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-[11px] text-[var(--text-muted)]">
                <span className="font-bold uppercase text-[var(--brand)]">
                  {contextType === "war-room" ? "War-Room" : "Lesson"}:
                </span>{" "}
                <span className="font-semibold text-[var(--text)]">{contextTitle}</span>
              </div>

              {/* Previous Steps */}
              {history.map((item, idx) => (
                <div
                  key={idx}
                  className="space-y-1.5 rounded-xl border border-[var(--border)]/70 bg-[var(--surface-alt)]/50 p-3 text-xs"
                >
                  <p className="font-bold text-[var(--text-muted)]">
                    {item.reply.phaseLabel}
                  </p>
                  {item.thought && (
                    <p className="rounded-lg bg-[var(--surface)] px-2.5 py-1.5 text-[var(--text)]">
                      {item.thought}
                    </p>
                  )}
                </div>
              ))}

              {/* Current Guiding Card */}
              <div className="space-y-2.5 rounded-2xl border border-[var(--brand)]/35 bg-[var(--brand)]/5 p-4">
                <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                  {currentReply.feedback}
                </p>
                <p className="text-sm font-bold leading-relaxed text-[var(--text)]">
                  {currentReply.question}
                </p>
                <p className="text-[11px] font-medium text-[var(--brand)]">
                  💡 {currentReply.microTip}
                </p>
              </div>

              {completed && (
                <div className="flex items-start gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3 text-xs text-emerald-800 dark:text-emerald-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    {lang === "bn"
                      ? "দারুণ! ৪টি ধাপ শেষ করেছ। এখন মূল সমাধান/ব্যাখ্যার সাথে নিজের ধারণা মিলিয়ে দেখো।"
                      : "Awesome! You completed all 4 Socratic steps. Now compare your reasoning with the official explanation."}
                  </span>
                </div>
              )}
            </div>

            {/* Input Footer (Generation Effect) */}
            <form
              onSubmit={handleAdvance}
              className="space-y-2 border-t border-[var(--border)] bg-[var(--surface)] px-5 py-4"
            >
              <label className="text-[11px] font-bold text-[var(--text-muted)]">
                {lang === "bn"
                  ? "তোমার ধারণা বা অনুমান লেখো (ঐচ্ছিক কিন্তু কার্যকর):"
                  : "Write your thought or hypothesis (Generation Effect):"}
              </label>
              <textarea
                rows={2}
                value={thought}
                onChange={(e) => setThought(e.target.value)}
                placeholder={
                  lang === "bn"
                    ? "আমি মনে করি সমস্যাটি হচ্ছে..."
                    : "I think the root cause / core idea is..."
                }
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2 text-xs outline-none focus:border-[var(--brand)]"
              />
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-[11px] font-semibold text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
                >
                  {lang === "bn" ? "রিসেট" : "Reset"}
                </button>
                {step < 4 ? (
                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--brand)] px-4 py-2 text-xs font-bold text-[var(--on-brand)] hover:bg-[var(--brand-hover)] disabled:opacity-60 cursor-pointer"
                  >
                    {loading ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <>
                        <span>
                          {lang === "bn" ? `পরবর্তী প্রশ্ন (${step + 1}/4)` : `Next Question (${step + 1}/4)`}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>{lang === "bn" ? "সম্পন্ন" : "Done"}</span>
                  </button>
                )}
              </div>
            </form>
          </aside>
        </div>
      )}
    </>
  );
}
