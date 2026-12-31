"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Copy,
  FileCode2,
  GitBranch,
  Layers,
  Lock,
  MessageSquareWarning,
  Scale,
  ShieldCheck,
  Sparkles,
  XCircle,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { ADR_LABS, type AdrLabItem } from "@/data/adrLabs";
import { getLessonBySlug } from "@/data/lessons";
import { RichText } from "./RichText";

const OPTION_LETTERS = ["A", "B", "C", "D"] as const;

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

function formatNum(value: number, lang: "bn" | "en"): string {
  if (lang === "en") return String(value);
  return String(value).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}

function getDomainAccentClass(domain: string): string {
  if (domain === "Distributed Systems") {
    return "border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-300";
  }
  if (domain === "Storage Internals") {
    return "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300";
  }
  if (domain === "Backend Architecture") {
    return "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300";
  }
  return "border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300";
}

export function AdrReviewClient({ lab }: { lab: AdrLabItem }) {
  const { lang, mounted, completedAdrs, markAdrComplete } = useApp();

  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [pushbackAnswers, setPushbackAnswers] = useState<Record<number, number>>({});
  const [copied, setCopied] = useState(false);
  const [forceShowDoc, setForceShowDoc] = useState(false);
  const markedRef = useRef(false);

  const isAlreadyCompleted = mounted && completedAdrs.includes(lab.slug);
  const step1Done = selectedOption !== null;
  const answeredPushbacksCount = lab.pushbacks.filter(
    (_, idx) => pushbackAnswers[idx] !== undefined
  ).length;
  const correctPushbacksCount = lab.pushbacks.filter(
    (pb, idx) => pushbackAnswers[idx] === pb.correctIndex
  ).length;
  const step2Done = answeredPushbacksCount === lab.pushbacks.length;
  const step3Unlocked = (step1Done && step2Done) || forceShowDoc;

  const relatedLesson = useMemo(
    () => getLessonBySlug(lab.relatedLessonSlug),
    [lab.relatedLessonSlug]
  );

  const nextAdr = useMemo(() => {
    const idx = ADR_LABS.findIndex((item) => item.slug === lab.slug);
    if (idx === -1 || ADR_LABS.length <= 1) return null;
    return ADR_LABS[(idx + 1) % ADR_LABS.length];
  }, [lab.slug]);

  const markdownFilename = useMemo(
    () => `docs/adr/${lab.code.toLowerCase()}-${lab.slug.replace(/^adr-/, "")}.md`,
    [lab.code, lab.slug]
  );

  useEffect(() => {
    if (step1Done && step2Done && !markedRef.current) {
      markedRef.current = true;
      markAdrComplete(lab.slug);
    }
  }, [step1Done, step2Done, lab.slug, markAdrComplete]);

  const handleCopyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(lab.adrMarkdown);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = lab.adrMarkdown;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleSelectPushback = (pushbackIdx: number, optIdx: number) => {
    setPushbackAnswers((prev) => ({ ...prev, [pushbackIdx]: optIdx }));
  };

  const pickedRecommended = selectedOption === lab.recommendedIndex;

  return (
    <div className="mx-auto w-full max-w-full px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium text-[var(--text-muted)]"
      >
        <Link
          href="/practice"
          className="transition hover:text-[var(--text)]"
        >
          {lang === "bn" ? "প্র্যাকটিস" : "Practice"}
        </Link>
        <ChevronRight className="h-3.5 w-3.5 opacity-60" />
        <Link
          href="/practice?mode=principal"
          className="transition hover:text-[var(--text)]"
        >
          {lang === "bn" ? "প্রিন্সিপাল ADR রিভিউ" : "Principal ADR Reviews"}
        </Link>
        <ChevronRight className="h-3.5 w-3.5 opacity-60" />
        <span className="rounded-md border border-[var(--border)] bg-[var(--surface-alt)] px-2 py-0.5 font-mono-code font-semibold text-[var(--text)]">
          {lab.code}
        </span>
      </nav>

      {/* Hero Header Card */}
      <section className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm sm:p-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-1 font-mono-code text-xs font-bold text-[var(--text)]">
              <GitBranch className="h-3.5 w-3.5 text-[var(--brand)]" />
              {lab.code}
            </span>
            <span
              className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${getDomainAccentClass(
                lab.domain
              )}`}
            >
              {lab.domain}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1 text-xs font-medium text-[var(--text-muted)]">
              <Clock className="h-3.5 w-3.5" />
              {formatNum(lab.estimatedMinutes, lang)}{" "}
              {lang === "bn" ? "মিনিট" : "min"}
            </span>
          </div>

          {isAlreadyCompleted ? (
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {lang === "bn" ? "ADR অনুমোদিত" : "ADR Approved"}
              </span>
              {!step3Unlocked && (
                <button
                  type="button"
                  onClick={() => setForceShowDoc(true)}
                  className="rounded-full border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-1 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--brand)] cursor-pointer"
                >
                  {lang === "bn" ? "Markdown দেখো" : "View Markdown"}
                </button>
              )}
            </div>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-700 dark:text-amber-300">
              <Scale className="h-3.5 w-3.5" />
              {lang === "bn" ? "স্টাফ ডিজাইন রিভিউ" : "Staff Design Review"}
            </span>
          )}
        </div>

        <h1 className="text-2xl font-extrabold tracking-tight text-[var(--text)] sm:text-3xl">
          {lab.title[lang]}
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
          <RichText text={lab.context[lang]} />
        </p>

        {/* Hard Constraints Grid */}
        <div className="mt-6">
          <div className="mb-2.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
            <Layers className="h-3.5 w-3.5 text-[var(--brand)]" />
            {lang === "bn"
              ? "হার্ড প্রোডাকশন কনস্ট্রেইন্টস (Non-Negotiable)"
              : "Hard Production Constraints (Non-Negotiable)"}
          </div>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
            {lab.constraints.map((c, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-3.5 py-3"
              >
                <div className="text-[11px] font-medium text-[var(--text-muted)]">
                  {c.label[lang]}
                </div>
                <div className="mt-1 font-mono-code text-xs font-bold text-[var(--text)] sm:text-[13px]">
                  {c.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3-Step Review Stepper */}
        <div className="mt-6 grid grid-cols-1 gap-2 border-t border-[var(--border)] pt-5 sm:grid-cols-3">
          <div
            className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs font-semibold ${
              step1Done
                ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                : "border-[var(--brand)]/40 bg-[var(--surface-alt)] text-[var(--text)]"
            }`}
          >
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--surface)] font-mono-code text-[11px] font-bold border border-[var(--border)]">
              {step1Done ? <Check className="h-3 w-3 text-emerald-500" /> : "1"}
            </span>
            <span>
              {lang === "bn"
                ? "ধাপ ১: আর্কিটেকচার নির্বাচন"
                : "Step 1: Choose Architecture"}
            </span>
          </div>

          <div
            className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs font-semibold ${
              step2Done
                ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                : step1Done
                  ? "border-blue-500/40 bg-blue-500/10 text-blue-700 dark:text-blue-300"
                  : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)]"
            }`}
          >
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--surface)] font-mono-code text-[11px] font-bold border border-[var(--border)]">
              {step2Done ? <Check className="h-3 w-3 text-emerald-500" /> : "2"}
            </span>
            <span>
              {lang === "bn"
                ? `ধাপ ২: স্টাফ পুশব্যাক (${formatNum(answeredPushbacksCount, lang)}/${formatNum(lab.pushbacks.length, lang)})`
                : `Step 2: Staff Pushback (${answeredPushbacksCount}/${lab.pushbacks.length})`}
            </span>
          </div>

          <div
            className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs font-semibold ${
              step3Unlocked
                ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text-muted)]"
            }`}
          >
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--surface)] font-mono-code text-[11px] font-bold border border-[var(--border)]">
              {step3Unlocked ? (
                <Check className="h-3 w-3 text-emerald-500" />
              ) : (
                <Lock className="h-3 w-3 opacity-70" />
              )}
            </span>
            <span>
              {lang === "bn"
                ? "ধাপ ৩: প্রোডাকশন ADR ডকুমেন্ট"
                : "Step 3: Production ADR Doc"}
            </span>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* STEP 1: CHOOSE YOUR ARCHITECTURE                                  */}
      {/* ================================================================= */}
      <section className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm sm:p-8">
        <div className="mb-2 flex items-center gap-2">
          <span className="rounded-md bg-emerald-500/15 px-2.5 py-0.5 font-mono-code text-xs font-bold text-emerald-700 dark:text-emerald-300">
            {lang === "bn" ? "ধাপ ১" : "STEP 1"}
          </span>
          <h2 className="text-lg font-extrabold text-[var(--text)] sm:text-xl">
            {lang === "bn"
              ? "তোমার আর্কিটেকচার নির্বাচন করো"
              : "Choose Your Architecture"}
          </h2>
        </div>

        <p className="mb-5 text-sm leading-relaxed text-[var(--text-muted)]">
          <RichText text={lab.decisionPrompt[lang]} />
        </p>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {lab.options.map((opt, idx) => {
            const isPicked = selectedOption === idx;
            const isRecommended = idx === lab.recommendedIndex;
            const letter = OPTION_LETTERS[idx] ?? String(idx + 1);

            let cardBorderClass =
              "border-[var(--border)] bg-[var(--surface-alt)]/60 hover:border-[var(--brand)]/60";
            if (step1Done) {
              if (isRecommended) {
                cardBorderClass =
                  "border-emerald-500 bg-emerald-500/10 ring-1 ring-emerald-500/30";
              } else if (isPicked) {
                cardBorderClass =
                  "border-amber-500 bg-amber-500/10 ring-1 ring-amber-500/30";
              } else {
                cardBorderClass =
                  "border-[var(--border)] bg-[var(--surface-alt)]/40 opacity-80";
              }
            }

            return (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedOption(idx)}
                className={`group flex flex-col justify-between rounded-2xl border-2 p-5 text-left transition cursor-pointer ${cardBorderClass}`}
              >
                <div>
                  <div className="mb-2.5 flex items-start justify-between gap-2">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] font-mono-code text-xs font-extrabold text-[var(--text)]">
                      {letter}
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {step1Done && isRecommended && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                          <CheckCircle2 className="h-3 w-3" />
                          {lang === "bn"
                            ? "প্রিন্সিপাল রিকমেন্ডেড"
                            : "Principal Recommended"}
                        </span>
                      )}
                      {step1Done && isPicked && !isRecommended && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 px-2.5 py-0.5 text-[11px] font-bold text-amber-800 dark:text-amber-300">
                          {lang === "bn" ? "তোমার পছন্দ" : "Your Pick"}
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="text-sm font-bold leading-snug text-[var(--text)] sm:text-base">
                    {opt.title[lang]}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
                    <RichText text={opt.summary[lang]} />
                  </p>
                </div>

                <div className="mt-4 space-y-2 border-t border-[var(--border)]/80 pt-3.5 text-xs">
                  <div className="rounded-lg bg-emerald-500/10 px-3 py-2 text-emerald-800 dark:text-emerald-200">
                    <span className="font-bold">
                      {lang === "bn" ? "+ সুবিধা: " : "+ Pros: "}
                    </span>
                    <RichText text={opt.pros[lang]} />
                  </div>
                  <div className="rounded-lg bg-rose-500/10 px-3 py-2 text-rose-800 dark:text-rose-200">
                    <span className="font-bold">
                      {lang === "bn" ? "− সীমাবদ্ধতা: " : "− Cons: "}
                    </span>
                    <RichText text={opt.cons[lang]} />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Instant Principal Rationale */}
        {step1Done && (
          <div
            className={`mt-6 rounded-2xl border p-5 ${
              pickedRecommended
                ? "border-emerald-500/40 bg-emerald-500/10"
                : "border-amber-500/40 bg-amber-500/10"
            }`}
          >
            <div className="mb-2 flex items-center gap-2 text-sm font-extrabold text-[var(--text)]">
              <Sparkles
                className={`h-4 w-4 ${
                  pickedRecommended ? "text-emerald-500" : "text-amber-500"
                }`}
              />
              {pickedRecommended
                ? lang === "bn"
                  ? "সঠিক স্টাফ কল! প্রিন্সিপাল র‍্যাশনাল:"
                  : "Strong Staff Call! Principal Decision Rationale:"
                : lang === "bn"
                  ? `ট্রেড-অফ তুলনা — প্রিন্সিপাল রিভিউ অপশন ${OPTION_LETTERS[lab.recommendedIndex]} সুপারিশ করে:`
                  : `Trade-Off Comparison — Principal Review Recommends Option ${OPTION_LETTERS[lab.recommendedIndex]}:`}
            </div>
            <p className="text-xs leading-relaxed text-[var(--text)] sm:text-sm">
              <RichText text={lab.decisionRationale[lang]} />
            </p>
          </div>
        )}
      </section>

      {/* ================================================================= */}
      {/* STEP 2: DEFEND AGAINST STAFF PUSHBACK (2 CHALLENGES)              */}
      {/* ================================================================= */}
      <section className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm sm:p-8">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-blue-500/15 px-2.5 py-0.5 font-mono-code text-xs font-bold text-blue-700 dark:text-blue-300">
              {lang === "bn" ? "ধাপ ২" : "STEP 2"}
            </span>
            <h2 className="text-lg font-extrabold text-[var(--text)] sm:text-xl">
              {lang === "bn"
                ? "স্টাফ পুশব্যাকের জবাব দাও (২টি চ্যালেঞ্জ)"
                : "Defend Against Staff Pushback (2 Challenges)"}
            </h2>
          </div>
          {step2Done && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-3 py-1 font-mono-code text-xs font-bold text-emerald-700 dark:text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              {lang === "bn"
                ? `ডিফেন্স স্কোর: ${formatNum(correctPushbacksCount, lang)}/${formatNum(lab.pushbacks.length, lang)}`
                : `Defense Score: ${correctPushbacksCount}/${lab.pushbacks.length}`}
            </span>
          )}
        </div>

        <p className="mb-5 text-sm text-[var(--text-muted)]">
          {lang === "bn"
            ? "বাস্তব ডিজাইন রিভিউ মিটিংয়ে সিনিয়র পিয়াররা তোমার প্রোপোজালের সবচেয়ে কঠিন এজ-কেসগুলো ধরে প্রশ্ন করবে। প্রতিটি চ্যালেঞ্জের সেরা আর্কিটেকচারাল ডিফেন্স বেছে নাও।"
            : "In a real design review, Principal peers probe the nastiest failure modes of your proposal. Pick the soundest architectural defense for both pushbacks."}
        </p>

        <div className="space-y-6">
          {lab.pushbacks.map((pb, pbIdx) => {
            const picked = pushbackAnswers[pbIdx];
            const answered = picked !== undefined;
            const isCorrect = picked === pb.correctIndex;

            return (
              <div
                key={pbIdx}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)]/55 p-5"
              >
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/15 px-2.5 py-0.5 text-xs font-bold text-violet-700 dark:text-violet-300">
                    <MessageSquareWarning className="h-3.5 w-3.5" />
                    {lang === "bn"
                      ? `পুশব্যাক #${formatNum(pbIdx + 1, lang)}`
                      : `Pushback #${pbIdx + 1}`}
                  </span>
                  <span className="text-xs font-semibold text-[var(--text-muted)]">
                    {pb.reviewerRole[lang]}
                  </span>
                </div>

                <h3 className="mb-4 text-sm font-bold leading-relaxed text-[var(--text)] sm:text-base">
                  <RichText text={pb.question[lang]} />
                </h3>

                <div className="space-y-2.5">
                  {pb.options.map((opt, optIdx) => {
                    const letter = OPTION_LETTERS[optIdx] ?? String(optIdx + 1);
                    let btnClass =
                      "border-[var(--border)] bg-[var(--surface)] hover:border-blue-500/60 text-[var(--text)]";
                    if (answered) {
                      if (optIdx === pb.correctIndex) {
                        btnClass =
                          "border-emerald-500 bg-emerald-500/15 text-emerald-900 dark:text-emerald-200";
                      } else if (optIdx === picked) {
                        btnClass =
                          "border-rose-500 bg-rose-500/15 text-rose-900 dark:text-rose-200";
                      } else {
                        btnClass =
                          "border-[var(--border)] bg-[var(--surface)] opacity-65 text-[var(--text-muted)]";
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => handleSelectPushback(pbIdx, optIdx)}
                        className={`flex w-full items-start justify-between gap-3 rounded-xl border-2 px-4 py-3 text-left text-xs font-medium leading-relaxed transition sm:text-sm cursor-pointer ${btnClass}`}
                      >
                        <div className="flex items-start gap-2.5">
                          <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border border-[var(--border)] bg-[var(--surface-alt)] font-mono-code text-[11px] font-bold text-[var(--text)]">
                            {letter}
                          </span>
                          <span>
                            <RichText text={opt[lang]} />
                          </span>
                        </div>
                        {answered && optIdx === pb.correctIndex && (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        )}
                        {answered &&
                          optIdx === picked &&
                          optIdx !== pb.correctIndex && (
                            <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                          )}
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <div
                    className={`mt-4 rounded-xl border p-4 text-xs leading-relaxed sm:text-sm ${
                      isCorrect
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200"
                        : "border-amber-500/30 bg-amber-500/10 text-amber-900 dark:text-amber-200"
                    }`}
                  >
                    <div className="mb-1 font-bold">
                      {isCorrect
                        ? lang === "bn"
                          ? "মজবুত আর্কিটেকচারাল ডিফেন্স!"
                          : "Solid Architectural Defense!"
                        : lang === "bn"
                          ? "রিভিউয়ারের পাল্টা যুক্তি (সঠিক ডিফেন্স দেখো):"
                          : "Reviewer Counter-Argument (Why the winning defense holds):"}
                    </div>
                    <RichText text={pb.explanation[lang]} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ================================================================= */}
      {/* STEP 3: COPYABLE PRODUCTION MARKDOWN ADR DOCUMENT                 */}
      {/* ================================================================= */}
      <section className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm sm:p-8">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-violet-500/15 px-2.5 py-0.5 font-mono-code text-xs font-bold text-violet-700 dark:text-violet-300">
              {lang === "bn" ? "ধাপ ৩" : "STEP 3"}
            </span>
            <h2 className="text-lg font-extrabold text-[var(--text)] sm:text-xl">
              {lang === "bn"
                ? "প্রোডাকশন-রেডি Markdown ADR ডকুমেন্ট"
                : "Production-Ready Markdown ADR Document"}
            </h2>
          </div>

          {step3Unlocked && (
            <button
              type="button"
              onClick={handleCopyMarkdown}
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-500 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" />
                  {lang === "bn" ? "Markdown কপি হয়েছে!" : "Copied Markdown!"}
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  {lang === "bn" ? "Copy Markdown" : "Copy Markdown"}
                </>
              )}
            </button>
          )}
        </div>

        {!step3Unlocked ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface-alt)]/50 px-6 py-10 text-center">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)]">
              <Lock className="h-5 w-5 text-[var(--text-muted)]" />
            </div>
            <h3 className="text-sm font-bold text-[var(--text)] sm:text-base">
              {lang === "bn"
                ? "ধাপ ১ ও ২টি পুশব্যাক সম্পূর্ণ করলে কপি-রেডি ADR আনলক হবে"
                : "Complete Step 1 & Both Pushbacks to Unlock Your Copyable ADR"}
            </h3>
            <p className="mt-1.5 max-w-md text-xs text-[var(--text-muted)]">
              {lang === "bn"
                ? `বর্তমান অগ্রগতি: আর্কিটেকচার নির্বাচন (${step1Done ? "১/১" : "০/১"}) · পুশব্যাক (${formatNum(answeredPushbacksCount, lang)}/${formatNum(lab.pushbacks.length, lang)})`
                : `Progress: Architecture Choice (${step1Done ? "1/1" : "0/1"}) · Pushbacks (${answeredPushbacksCount}/${lab.pushbacks.length})`}
            </p>
          </div>
        ) : (
          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs font-semibold text-emerald-800 dark:text-emerald-200">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                <span>
                  {lang === "bn"
                    ? `${lab.code} ডিজাইন রিভিউ সম্পন্ন ও তোমার প্রোফাইলে সেভ হয়েছে! নিচের টেমপ্লেট সরাসরি তোমার প্রোজেক্টের docs/adr/ ফোল্ডারে কপি করতে পারো।`
                    : `${lab.code} Design Review completed and saved to your profile! Copy the production ADR template below straight into your repository's docs/adr/ directory.`}
                </span>
              </div>
            </div>

            {/* Code Document Frame */}
            <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)]">
              <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface)] px-4 py-2.5">
                <div className="flex items-center gap-2 font-mono-code text-xs font-semibold text-[var(--text-muted)]">
                  <FileCode2 className="h-4 w-4 text-[var(--brand)]" />
                  <span>{markdownFilename}</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyMarkdown}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-1 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--brand)] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      {lang === "bn" ? "কপি হয়েছে" : "Copied"}
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      {lang === "bn" ? "কপি" : "Copy"}
                    </>
                  )}
                </button>
              </div>
              <pre className="max-h-[460px] overflow-auto p-5 font-mono-code text-xs leading-relaxed text-[var(--text)] whitespace-pre-wrap break-words">
                {lab.adrMarkdown}
              </pre>
            </div>

            {/* Related Deep-Dive Lesson & Next Steps */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Link
                href={`/lessons/${lab.relatedLessonSlug}`}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)]/70 p-4 transition hover:border-[var(--brand)]"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                    <BookOpen className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                      {lang === "bn"
                        ? "সম্পর্কিত ডিপ-ডাইভ লেসন"
                        : "Related Deep-Dive Lesson"}
                    </div>
                    <div className="mt-0.5 text-sm font-bold text-[var(--text)] group-hover:text-[var(--brand)]">
                      {relatedLesson
                        ? relatedLesson.shortTitle[lang]
                        : lab.relatedLessonSlug}
                    </div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition group-hover:translate-x-0.5 group-hover:text-[var(--brand)]" />
              </Link>

              <Link
                href="/practice?mode=principal"
                className="group flex items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-alt)]/70 p-4 transition hover:border-blue-500/60"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/15 text-blue-600 dark:text-blue-400">
                    <ArrowLeft className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                      {lang === "bn" ? "প্র্যাকটিস হাব" : "Practice Hub"}
                    </div>
                    <div className="mt-0.5 text-sm font-bold text-[var(--text)] group-hover:text-blue-500">
                      {lang === "bn"
                        ? "প্রিন্সিপাল War-Room ও ADR-এ ফিরে যাও"
                        : "Back to Principal War-Room & ADR"}
                    </div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition group-hover:translate-x-0.5 group-hover:text-blue-500" />
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* Bottom Quick Navigation */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/practice?mode=principal"
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--brand)]"
        >
          <ArrowLeft className="h-4 w-4" />
          {lang === "bn"
            ? "সব প্রিন্সিপাল ADR রিভিউ"
            : "All Principal ADR Reviews"}
        </Link>

        {nextAdr && (
          <Link
            href={`/adr/${nextAdr.slug}`}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--brand)]"
          >
            <span>
              {lang === "bn" ? "পরবর্তী:" : "Next:"} {nextAdr.code}
            </span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>
    </div>
  );
}
